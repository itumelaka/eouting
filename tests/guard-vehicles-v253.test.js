const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = (p) => fs.readFileSync(path.join(__dirname, "..", p), "utf8").replace(/\r\n/g, "\n");
const app = read("assets/app.js");
const html = read("index.html");
function fn(name) {
  const start = app.indexOf(`function ${name}(`);
  assert.notEqual(start, -1, name);
  return app.slice(start, app.indexOf("\n}", start) + 2);
}
function load(records) {
  const c = vm.createContext({
    Intl, Date, STATUS: { approved: "Diluluskan Warden", out: "Sedang Keluar" }, outingRecords: records, guardSearchQueryV18: "",
    els: { guardVehiclesList: { innerHTML: "" }, guardVehiclesCount: { textContent: "" } },
    uniqueRecordsByRequestId: (r) => r, formatDisplayDate: (v) => String(v), formatExpectedReturnTime: (v) => v
  });
  vm.runInContext(["parseFlexibleDate", "getKualaLumpurParts", "normalizeTimeOnlyValue", "toMalaysiaDateKeyV251", "escapeHtml",
    "normalizeGuardSearchQueryV18", "guardRecordSearchValuesV18", "guardRecordMatchesSearchV18", "filterGuardRecordsBySearchV18",
    "isRideHailingV254", "isVehiclePlateV254", "vehiclePlateTextV254", "guardVehicleRecordsV253", "guardVehicleRowHtmlV253", "renderGuardVehiclesV253"].map(fn).join("\n"), c);
  return c;
}
const base = { status: "Diluluskan Warden", kenderaan_masuk: "Ya", permintaan_status: "DIBENARKAN", tarikh: "2026-12-23", nama: "ALI", kelas: "A2", butiran_kenderaan: "JXG 1393, Proton" };
const now = new Date("2026-12-23T12:00:00+08:00");
test("hanya kenderaan dibenarkan untuk hari ini disenaraikan", () => {
  const c = load([]);
  const ids = c.guardVehicleRecordsV253([
    { ...base, id: "ok" },
    { ...base, id: "iso", tarikh: "2026-12-22T16:00:00.000Z" },
    { ...base, id: "esok", tarikh: "2026-12-24" },
    { ...base, id: "semalam", tarikh: "2026-12-22" },
    { ...base, id: "ditolak", permintaan_status: "TIDAK_DIBENARKAN" },
    { ...base, id: "menunggu", permintaan_status: "MENUNGGU" },
    { ...base, id: "bukan-kenderaan", kenderaan_masuk: "" },
    { ...base, id: "batal", status: "Dibatalkan" }
  ], now).map((r) => r.id);
  assert.deepEqual([...ids], ["ok", "iso"]);
});
test("belum keluar dahulu, kemudian ikut masa dirancang", () => {
  const ids = load([]).guardVehicleRecordsV253([
    { ...base, id: "keluar", status: "Sedang Keluar", masa_keluar_dirancang: "08:00" },
    { ...base, id: "lewat", masa_keluar_dirancang: "19:00" },
    { ...base, id: "awal", masa_keluar_dirancang: "17:00" }
  ], now).map((r) => r.id);
  assert.deepEqual([...ids], ["awal", "lewat", "keluar"]);
});
test("carian no. plat mengabaikan jarak; nama masih berfungsi", () => {
  const c = load([]);
  for (const q of ["jxg1393", "JXG 1393", "1393", "ali"]) assert.equal(c.guardRecordMatchesSearchV18(base, q), true, q);
  assert.equal(c.guardRecordMatchesSearchV18(base, "WXY 1"), false);
});
test("paparan escape input pelajar dan menunjukkan keadaan kosong", () => {
  const today = new Date().toISOString();
  const c = load([{ ...base, id: "x", tarikh: today, butiran_kenderaan: "<img src=x>" }]);
  c.renderGuardVehiclesV253();
  assert.doesNotMatch(c.els.guardVehiclesList.innerHTML, /<img/);
  assert.equal(c.els.guardVehiclesCount.textContent, "1");
  c.outingRecords = []; c.renderGuardVehiclesV253();
  assert.match(c.els.guardVehiclesList.innerHTML, /Tiada kenderaan dibenarkan masuk hari ini/);
});
test("seksyen berada di atas senarai keluar", () => {
  assert.ok(html.indexOf('id="guardVehicles"') > html.indexOf('id="guardStudentSearch"'));
  assert.ok(html.indexOf('id="guardVehicles"') < html.indexOf('id="guardApprovedList"'));
});
