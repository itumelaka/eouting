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
const row = { request_id: "R1", student_id: "S1", no_matrik: "M1", status: "DILULUSKAN_WARDEN", jenis_kenderaan: "Grab / e-hailing", kenderaan_masuk: "", permintaan_status: "", butiran_kenderaan: "" };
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
test("GAS menerima plat selepas Guard sahkan keluar", () => {
  const { c, calls } = backend({ ...row, status: "KELUAR" });
  c.updateRideHailingPlate(send);
  assert.equal(calls.updates.length, 1);
  assert.match(calls.telegram[0], /luar gate utama/);
});
test("GAS menolak pelajar lain, status salah, bukan Grab dan plat tidak sah", () => {
  const no = (record, payload) => { const b = backend({ ...row, ...record }); assert.throws(() => b.c.updateRideHailingPlate({ ...send, ...payload })); assert.equal(b.calls.updates.length, 0); };
  no({}, { student_id: "S2", no_matrik: "M2" });
  no({}, { student_id: "X", no_matrik: "X" });
  for (const status of ["MENUNGGU_KELULUSAN", "SELESAI", "DITOLAK_WARDEN"]) no({ status });
  no({ jenis_kenderaan: "Kereta sendiri" });
  for (const butiran_kenderaan of ["", "tiada", "12345", "A1" + "x".repeat(90)]) no({}, { butiran_kenderaan });
});
test("Grab tidak pernah memohon masuk ITU; jenis lain masih wajib plat", () => {
  const { c } = backend({});
  const base = { permintaan_khas: "ambil barang", kenderaan_masuk: "Ya" };
  assert.equal(c.normalizeSpecialRequestV251_({ ...base, jenis_kenderaan: "Grab / e-hailing" }).kenderaan_masuk, "");
  assert.throws(() => c.normalizeSpecialRequestV251_({ ...base, jenis_kenderaan: "Kereta sendiri" }), /plat/);
});
function front() {
  const c = vm.createContext({ STATUS: { approved: "A", out: "O" }, getRecordId: (r) => r.request_id, normalizeTimeOnlyValue: (v) => v || "", formatDisplayDate: (v) => v, formatExpectedReturnTime: (v) => v });
  vm.runInContext(["escapeHtml", "isRideHailingV254", "isVehiclePlateV254", "vehiclePlateTextV254", "canFillRidePlateV254", "ridePlateActionHtmlV254", "ridePlateInfoHtmlV255"].map((n) => fn(app, n)).join("\n"), c);
  return c;
}
test("Guard: maklumat Grab pada kad pelajar, kuning sehingga plat diisi", () => {
  const c = front();
  for (const status of ["A", "O"]) {
    for (const butiran_kenderaan of ["", "tiada", "GRAB"]) assert.match(c.ridePlateInfoHtmlV255({ ...row, status, butiran_kenderaan }), /info-missing[\s\S]*plat belum diisi[\s\S]*luar gate utama/);
    const done = c.ridePlateInfoHtmlV255({ ...row, status, butiran_kenderaan: "VBK 1234<b>" });
    assert.match(done, /VBK 1234&lt;b/);
    assert.doesNotMatch(done, /info-missing/);
  }
  assert.equal(c.ridePlateInfoHtmlV255({ ...row, status: "A", jenis_kenderaan: "Kereta sendiri" }), "");
});
test("Pelajar: butang ada selepas diluluskan dan selepas keluar", () => {
  const c = front();
  for (const status of ["A", "O"]) {
    assert.match(c.ridePlateActionHtmlV254({ ...row, status }), /Isi Plat Grab/);
    assert.match(c.ridePlateActionHtmlV254({ ...row, status, butiran_kenderaan: "VBK 1" }), /Tukar Plat Grab/);
  }
  for (const x of [{ status: "M" }, { status: "S" }, { status: "A", jenis_kenderaan: "Kereta sendiri" }]) assert.equal(c.ridePlateActionHtmlV254({ ...row, ...x }), "");
});
test("Borang: pilihan masuk ITU disembunyikan dan dikosongkan untuk Grab", () => {
  const label = { hidden: false };
  const c = vm.createContext({ els: { vehicleTypeSelect: { value: "Grab / e-hailing", dataset: {}, addEventListener() {} }, vehicleEntryInput: { checked: true, disabled: false, closest: () => label }, vehicleDetailInput: {} } });
  vm.runInContext(["isRideHailingV254", "syncRideHailingFormV254"].map((n) => fn(app, n)).join("\n"), c);
  c.syncRideHailingFormV254();
  assert.equal(label.hidden, true); assert.equal(c.els.vehicleEntryInput.checked, false);
  c.els.vehicleTypeSelect.value = "Kereta sendiri"; c.syncRideHailingFormV254();
  assert.equal(label.hidden, false);
});
test("Tolak meminta sebab: Batal tidak menolak, kosong diminta semula", async () => {
  for (const [answers, expected, asked] of [[[null], null, 1], [["", "abc", "Tarikh salah"], "Tarikh salah", 3]]) {
    const prompts = []; const calls = [];
    const c = vm.createContext({
      currentSession: { role: "warden", user: { name: "W" } }, STATUS: { approved: "A", rejected: "T" }, isLiveMode: true, wardenActionLocks: {},
      outingRecords: [{ id: "R1", nama: "ALI", kelas: "A2" }], getRecordId: (r) => r.id, liveActionButtonV252: (b) => b,
      confirmDialogV247: async () => { throw new Error("tidak patut dipanggil"); },
      promptDialogV247: async (m) => { prompts.push(m); return answers[prompts.length - 1]; },
      setOperationalActionLoading() {}, clearOperationalActionLoading() {}, applyAuthoritativeWardenRecordPerf01() {}, reconcileWardenRecordsAfterActionPerf01() {},
      approvalStatusLabel() {}, showSuccess() {}, showError() {}, showModeNotice() {}, apiPost: async (...a) => { calls.push(a); return {}; }
    });
    vm.runInContext(["askRejectionReasonV254", "updateStatus"].map((n) => fn(app, n)).join("\n"), c);
    await c.updateStatus("R1", "T", { dataset: { reject: "R1" } });
    assert.equal(prompts.length, asked);
    assert.match(prompts[0], /ALI/);
    assert.equal(calls.length, expected ? 1 : 0);
    if (expected) { assert.equal(calls[0][0], "rejectRequest"); assert.equal(calls[0][1].catatan, expected); }
  }
});
test("Telegram penolakan memaparkan sebab", () => {
  const { c } = backend({});
  const text = c.buildTelegramStatusMessage_("X", { status: "DITOLAK_WARDEN", catatan: "Tarikh salah", jenis_permohonan: "OUTING_BIASA" });
  assert.match(text, /Sebab Ditolak: Tarikh salah/);
  assert.doesNotMatch(c.buildTelegramStatusMessage_("X", { status: "SELESAI", catatan: "nota", jenis_permohonan: "OUTING_BIASA" }), /Sebab Ditolak/);
});
test("Pelajar nampak penolakan hanya jika ia permohonan terbaharu", () => {
  const c = vm.createContext({ parseFlexibleDate: (v) => new Date(v), reverseDisplayStatus: (s) => s, getRecordId: (r) => r.id, requestTypeLabel: (t) => t, formatDisplayDateTime: String });
  vm.runInContext(["escapeHtml", "latestRejectedRecordV254", "rejectedNoticeHtmlV254"].map((n) => fn(app, n)).join("\n"), c);
  const rejected = { id: "R1", rawStatus: "DITOLAK_WARDEN", masa_mohon: "2026-12-23T08:00:00Z", catatan: "<b>x</b>" };
  assert.equal(c.latestRejectedRecordV254([rejected]).id, "R1");
  assert.equal(c.latestRejectedRecordV254([rejected, { id: "R2", rawStatus: "DIBATALKAN_PELAJAR", masa_mohon: "2026-12-23T09:00:00Z" }]), null);
  assert.equal(c.latestRejectedRecordV254([]), null);
  assert.doesNotMatch(c.rejectedNoticeHtmlV254(rejected), /<b>x/);
});
