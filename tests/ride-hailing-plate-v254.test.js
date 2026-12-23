const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = (p) => fs.readFileSync(path.join(__dirname, "..", p), "utf8").replace(/\r\n/g, "\n");
const app = read("assets/app.js");
const gas = read("gas/Code.gs");
function fn(source, name) {
  let start = source.indexOf(`async function ${name}(`);
  if (start === -1) start = source.indexOf(`function ${name}(`);
  assert.notEqual(start, -1, name);
  return source.slice(start, source.indexOf("\n}", start) + 2);
}
const row = { request_id: "R1", student_id: "S1", no_matrik: "M1", status: "DILULUSKAN_WARDEN", jenis_kenderaan: "Grab / e-hailing", kenderaan_masuk: "Ya", permintaan_status: "DIBENARKAN", butiran_kenderaan: "" };
function backend(record) {
  const calls = { updates: [], audit: [], telegram: [], cache: 0 };
  const c = vm.createContext({ console });
  vm.runInContext(gas, c);
  Object.assign(c, {
    findActiveStudent_: (id, m) => (id === "S1" && m === "M1" ? { student_id: "S1", no_matrik: "M1", nama: "ALI", kelas: "A2" } : id === "S2" ? { student_id: "S2", no_matrik: "M2", nama: "ABU" } : null),
    withScriptLock_: (cb) => cb(), findRowByRequestId_: () => ({ sheet: {}, rowNumber: 2, record }),
    updateRowByHeaders_: (s, r, u) => calls.updates.push(u), SpreadsheetApp: { flush() {} },
    invalidateOperationalRecordsCache_: () => { calls.cache += 1; },
    appendAuditLog: (...a) => calls.audit.push(a), sendTelegramMessage_: (m) => { calls.telegram.push(m); return true; }
  });
  return { c, calls };
}
const send = { request_id: "R1", student_id: "S1", no_matrik: "M1", butiran_kenderaan: " VBK 1234,  Bezza " };
test("GAS menyimpan plat Grab, audit dan Telegram sekali", () => {
  const { c, calls } = backend({ ...row });
  assert.equal(c.updateRideHailingPlate(send).butiran_kenderaan, "VBK 1234, Bezza");
  assert.equal(calls.updates.length, 1);
  assert.deepEqual(Object.keys(calls.updates[0]), ["butiran_kenderaan"]);
  assert.equal(calls.audit[0][0], "UPDATE_RIDE_HAILING_PLATE");
  assert.match(calls.telegram[0], /DIISI[\s\S]*VBK 1234, Bezza/);
  assert.equal(calls.cache, 1);
});
test("plat sama tidak ditulis semula; plat baharu ditanda DITUKAR", () => {
  const same = backend({ ...row, butiran_kenderaan: "VBK 1234, Bezza" });
  same.c.updateRideHailingPlate(send);
  assert.equal(same.calls.updates.length + same.calls.telegram.length, 0);
  const swap = backend({ ...row, butiran_kenderaan: "ABC 1" });
  swap.c.updateRideHailingPlate(send);
  assert.match(swap.calls.telegram[0], /DITUKAR/);
});
test("GAS menolak pelajar lain, status salah, tiada kelulusan dan plat tidak sah", () => {
  const no = (record, payload) => { const b = backend({ ...row, ...record }); assert.throws(() => b.c.updateRideHailingPlate({ ...send, ...payload })); assert.equal(b.calls.updates.length, 0); };
  no({}, { student_id: "S2", no_matrik: "M2" });
  no({}, { student_id: "X", no_matrik: "X" });
  for (const status of ["MENUNGGU_KELULUSAN", "KELUAR", "SELESAI", "DITOLAK_WARDEN"]) no({ status });
  no({ permintaan_status: "TIDAK_DIBENARKAN" });
  no({ kenderaan_masuk: "" });
  no({ jenis_kenderaan: "Kereta sendiri" });
  for (const butiran_kenderaan of ["", "tiada", "12345", "A1" + "x".repeat(90)]) no({}, { butiran_kenderaan });
});
test("permohonan Grab boleh dihantar tanpa plat; jenis lain masih wajib", () => {
  const { c } = backend({});
  const base = { permintaan_khas: "ambil barang", kenderaan_masuk: "Ya" };
  assert.equal(c.normalizeSpecialRequestV251_({ ...base, jenis_kenderaan: "Grab / e-hailing" }).kenderaan_masuk, "Ya");
  assert.throws(() => c.normalizeSpecialRequestV251_({ ...base, jenis_kenderaan: "Kereta sendiri" }), /plat/);
});
function front() {
  const c = vm.createContext({ STATUS: { approved: "A", out: "O" }, getRecordId: (r) => r.request_id, normalizeTimeOnlyValue: (v) => v || "", formatDisplayDate: (v) => v, formatExpectedReturnTime: (v) => v });
  vm.runInContext(["escapeHtml", "isRideHailingV254", "isVehiclePlateV254", "vehiclePlateTextV254", "canFillRidePlateV254", "ridePlateActionHtmlV254", "guardVehicleRowHtmlV253"].map((n) => fn(app, n)).join("\n"), c);
  return c;
}
test("Guard: kuning sehingga plat diisi", () => {
  const c = front();
  for (const butiran_kenderaan of ["", "tiada", "GRAB"]) assert.match(c.guardVehicleRowHtmlV253({ ...row, status: "A", butiran_kenderaan }), /guard-vehicle-waiting[\s\S]*plat belum diisi[\s\S]*app Grab/);
  const done = c.guardVehicleRowHtmlV253({ ...row, status: "A", butiran_kenderaan: "VBK 1234" });
  assert.match(done, /VBK 1234[\s\S]*✅ Dibenarkan masuk/);
  assert.doesNotMatch(done, /guard-vehicle-waiting/);
});
test("Pelajar: butang hanya selepas Grab dibenarkan dan sebelum keluar", () => {
  const c = front();
  assert.match(c.ridePlateActionHtmlV254({ ...row, status: "A" }), /Isi Plat Grab/);
  assert.match(c.ridePlateActionHtmlV254({ ...row, status: "A", butiran_kenderaan: "VBK 1" }), /Tukar Plat Grab/);
  for (const x of [{ status: "O" }, { status: "M" }, { status: "A", permintaan_status: "TIDAK_DIBENARKAN" }, { status: "A", kenderaan_masuk: "" }, { status: "A", jenis_kenderaan: "Kereta sendiri" }]) assert.equal(c.ridePlateActionHtmlV254({ ...row, ...x }), "");
});
