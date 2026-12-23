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
function guard(note) {
  const calls = [];
  const log = [];
  const record = { id: "R1", status: "OUT", outAt: new Date() };
  const c = vm.createContext({
    currentSession: { role: "guard", user: { name: "G", pin: "x" } }, STATUS: { out: "OUT" }, isLiveMode: true,
    isGuardActionPending: () => false, setGuardActionPending() {}, clearGuardActionPending() {},
    findRecordById: () => record, cloneRecord: (r) => ({ ...r }), confirmDialogV247: async () => true,
    promptDialogV247: async () => note, setOperationalActionLoading: () => null, clearOperationalActionLoading() {},
    setGuardProgressV252: (t) => log.push(t ? "loading" : "hide"),
    applyGuardRecordV252: () => log.push("apply"),
    apiPost: async (action, payload) => { calls.push([action, payload]); return { request_id: "R1" }; },
    loadTodayRecords: async () => log.push("reload"), showSuccess: () => log.push("success"),
    showWarning() {}, showError() {}, showModeNotice() {}
  });
  vm.runInContext(fn(app, "confirmIn"), c);
  return { c, calls, log };
}
test("Batal pada catatan masuk tidak mengesahkan masuk", async () => {
  const g = guard(null); await g.c.confirmIn("R1"); assert.equal(g.calls.length, 0);
});
test("Teruskan tanpa catatan mengesahkan masuk dan kad dikemas kini sebelum muat semula", async () => {
  const g = guard(""); await g.c.confirmIn("R1");
  assert.equal(g.calls[0][0], "confirmIn");
  assert.deepEqual(g.log.slice(0, 5), ["loading", "apply", "hide", "success", "reload"]);
});
test("Warden: Batal tidak menghantar, OK menghantar sekali", async () => {
  for (const ok of [false, true]) {
    const calls = [];
    const c = vm.createContext({
      currentSession: { role: "warden", user: { name: "W" } }, STATUS: { approved: "A", rejected: "T" }, isLiveMode: true,
      wardenActionLocks: {}, outingRecords: [{ id: "R1", nama: "Ali", kelas: "A2", kenderaan_masuk: "Ya" }], getRecordId: (r) => r.id,
      confirmDialogV247: async (m) => { assert.match(m, /Ali/); assert.match(m, /Kenderaan masuk ITU: DIBENARKAN/); return ok; },
      setOperationalActionLoading: () => null, clearOperationalActionLoading() {}, applyAuthoritativeWardenRecordPerf01() {},
      reconcileWardenRecordsAfterActionPerf01() {}, approvalStatusLabel: () => "", showSuccess() {}, showError() {}, showModeNotice() {},
      apiPost: async (...a) => { calls.push(a); return {}; }
    });
    vm.runInContext(["liveActionButtonV252", "wardenDecisionMessageV252", "updateStatus"].map((n) => fn(app, n)).join("\n"), c);
    await c.updateStatus("R1", "A", { dataset: { approve: "R1", special: "1" } });
    assert.equal(calls.length, ok ? 1 : 0);
  }
});
test("Telefon waris mengekalkan dan memulihkan 0", () => {
  const c = vm.createContext({});
  vm.runInContext([fn(gas, "restorePhoneLeadingZero_"), fn(gas, "guardianPhoneCellValue_"), fn(gas, "normalizeGuardianPhoneForTel_"), fn(app, "guardianPhoneTextV252")].join("\n"), c);
  assert.equal(c.guardianPhoneCellValue_("0123456789"), "'0123456789");
  for (const f of [c.restorePhoneLeadingZero_, c.guardianPhoneTextV252, c.normalizeGuardianPhoneForTel_]) {
    assert.equal(f(123456789), "0123456789");
    assert.equal(f("0123456789"), "0123456789");
    assert.equal(f("60123456789"), "60123456789");
    assert.equal(f(1300888888), "1300888888");
  }
});
test("Masa keluar tersilap AM/PM ditolak", () => {
  const els = { plannedDepartureTimeInput: { value: "05:00" }, leaveDateInput: { value: "2026-12-23", disabled: false } };
  const c = vm.createContext({ els, formatExpectedReturnTime: (t) => t });
  vm.runInContext(fn(app, "plannedDepartureProblemV252"), c);
  const now = new Date("2026-12-23T08:18:00+08:00");
  assert.match(c.plannedDepartureProblemV252({ require_departure_time: true, earliest_departure_time: "17:00" }, now), /paling awal/);
  assert.match(c.plannedDepartureProblemV252({ require_departure_time: true }, now), /telah berlalu/);
  els.plannedDepartureTimeInput.value = "17:00";
  assert.equal(c.plannedDepartureProblemV252({ require_departure_time: true, earliest_departure_time: "17:00" }, now), "");
  assert.equal(c.plannedDepartureProblemV252({ require_departure_time: false }, now), "");
});
test("Telegram Cuti Krismas memaparkan tarikh dan waris; Cuti Semester tidak berganda", () => {
  const c = vm.createContext({
    REQUEST_TYPE: { emergency: "KECEMASAN", weekend: "W", overnight: "O", semester: "CUTI_SEMESTER" },
    hasCellValue_: (v) => v !== undefined && v !== null && String(v).trim() !== "",
    formatTelegramDate_: (v) => v, formatTelegramTime_: (v) => v
  });
  vm.runInContext([fn(gas, "restorePhoneLeadingZero_"), fn(gas, "telegramCustomTypeTimingLines_")].join("\n"), c);
  const record = { jenis_permohonan: "CUTI_KRISMAS", tarikh: "23/12/2026", tarikh_balik: "27/12/2026", masa_balik_dijangka: "22:00", telefon_waris: 123456789, hubungan_waris: "Ibu" };
  const text = c.telegramCustomTypeTimingLines_(record).join("\n");
  assert.match(text, /Tarikh Keluar: 23\/12\/2026\nTarikh Pulang Ke Asrama: 27\/12\/2026\n.*22:00\nTelefon Waris: 0123456789\nHubungan Waris: Ibu/);
  assert.equal(c.telegramCustomTypeTimingLines_({ ...record, jenis_permohonan: "CUTI_SEMESTER" }).length, 0);
  assert.equal(c.telegramCustomTypeTimingLines_({ jenis_permohonan: "OUTING_BIASA", tarikh: "x" }).length, 0);
});
