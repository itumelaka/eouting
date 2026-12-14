const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const gasSource = fs.readFileSync(path.join(root, "gas", "Code.gs"), "utf8");
const appSource = fs.readFileSync(path.join(root, "assets", "app.js"), "utf8");

function sourceBetween(source, start, end) {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from + start.length);
  assert.notEqual(from, -1, `missing ${start}`);
  assert.notEqual(to, -1, `missing ${end}`);
  return source.slice(from, to);
}

function createBackend(status, options = {}) {
  const updates = [];
  const audits = [];
  let invalidated = 0;
  const row = { request_id: "R1", nama: "Ali", no_matrik: "M1", jenis_permohonan: "PULANG_BERMALAM", status };
  const context = {
    STATUS: { pending: "MENUNGGU_KELULUSAN", approved: "DILULUSKAN_WARDEN", out: "KELUAR", done: "SELESAI", adminClosed: "DITUTUP_ADMIN" },
    SHEETS: { requests: "OUTING_REQUESTS" },
    HEADERS: { OUTING_REQUESTS: ["request_id", "status"] },
    validateAdminCredentials_: () => {
      if (options.badAdmin) throw new Error("Akses Admin tidak sah.");
      return { admin_id: "ADM1", nama_admin: "Admin" };
    },
    getSafeAdminIdentity_: () => "Admin (ADM1)",
    getSheet_: () => ({ name: "OUTING_REQUESTS" }),
    ensureHeaders_: () => {},
    findRowByRequestId_: (id) => id === "R1" ? { sheet: {}, rowNumber: 5, record: { ...row } } : null,
    determineHistoricalLateValue_: () => "Ya",
    updateRowByHeaders_: (_sheet, rowNumber, value) => updates.push({ rowNumber, value }),
    now_: () => "2026-12-15 22:30:00",
    SpreadsheetApp: { flush() {} },
    withScriptLock_: (callback) => callback(),
    invalidateOperationalRecordsCache_: () => { invalidated += 1; },
    appendAuditLog: (...args) => audits.push(args)
  };
  vm.createContext(context);
  vm.runInContext(sourceBetween(gasSource, "function closeRequestByAdmin(", "function toggleStudentStatus("), context);
  return { context, updates, audits, get invalidated() { return invalidated; } };
}

test("Admin closes a KELUAR record as DITUTUP_ADMIN with reason, late flag and audit", () => {
  const fixture = createBackend("KELUAR");
  const result = fixture.context.closeRequestByAdmin({ request_id: "R1", sebab: "  Dibuang - keputusan Lembaga Disiplin  " });
  assert.equal(fixture.updates.length, 1);
  assert.equal(fixture.updates[0].rowNumber, 5);
  assert.deepEqual({ ...fixture.updates[0].value }, {
    status: "DITUTUP_ADMIN",
    lewat: "Ya",
    sebab_tutup_admin: "Dibuang - keputusan Lembaga Disiplin",
    masa_tutup_admin: "2026-12-15 22:30:00",
    ditutup_oleh: "Admin (ADM1)"
  });
  assert.equal(result.status, "DITUTUP_ADMIN");
  assert.equal(fixture.invalidated, 1);
  assert.equal(fixture.audits.length, 1);
  assert.equal(fixture.audits[0][0], "ADMIN_CLOSE_REQUEST");
  assert.equal(fixture.audits[0][1], "R1");
  assert.match(fixture.audits[0][4], /Lembaga Disiplin/);
});

test("Admin close rejects non-KELUAR, already-closed, missing and short-reason requests without writing", () => {
  for (const status of ["MENUNGGU_KELULUSAN", "DILULUSKAN_WARDEN", "SELESAI"]) {
    const fixture = createBackend(status);
    assert.throws(() => fixture.context.closeRequestByAdmin({ request_id: "R1", sebab: "Dibuang sekolah" }), /Hanya rekod status KELUAR/);
    assert.equal(fixture.updates.length, 0);
  }
  const closed = createBackend("DITUTUP_ADMIN");
  assert.throws(() => closed.context.closeRequestByAdmin({ request_id: "R1", sebab: "Dibuang sekolah" }), /sudah ditutup/);
  const missing = createBackend("KELUAR");
  assert.throws(() => missing.context.closeRequestByAdmin({ request_id: "R9", sebab: "Dibuang sekolah" }), /tidak dijumpai/);
  const short = createBackend("KELUAR");
  assert.throws(() => short.context.closeRequestByAdmin({ request_id: "R1", sebab: "abc" }), /5 hingga 300/);
  assert.equal(short.updates.length + missing.updates.length + closed.updates.length, 0);
  const badAdmin = createBackend("KELUAR", { badAdmin: true });
  assert.throws(() => badAdmin.context.closeRequestByAdmin({ request_id: "R1", sebab: "Dibuang sekolah" }), /Akses Admin/);
  assert.equal(badAdmin.updates.length, 0);
});

test("DITUTUP_ADMIN is terminal for hostel return and routed as a POST action", () => {
  assert.match(gasSource, /adminClosed: "DITUTUP_ADMIN"/);
  assert.match(sourceBetween(gasSource, "function isOpenHostelReturnStatus_", "function isDateValueToday_"), /STATUS\.adminClosed/);
  assert.match(gasSource, /action === "closeRequestByAdmin"\) return jsonResponse\(closeRequestByAdmin\(payload\)\)/);
  assert.match(appSource, /DITUTUP_ADMIN: STATUS\.adminClosed/);
  assert.match(appSource, /data-admin-close-request/);
  assert.match(appSource, /apiPost\("closeRequestByAdmin"/);
});
