const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const app = fs.readFileSync(path.join(root, "assets/app.js"), "utf8");
const gas = fs.readFileSync(path.join(root, "gas/Code.gs"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

function fn(source, name) {
  const starts = [...source.matchAll(new RegExp(`^(?:async )?function ${name}\\(`, "gm"))];
  const start = starts[starts.length - 1].index;
  return source.slice(start, source.indexOf("\n}", start) + 2);
}

function malaysia(date, format) {
  const local = new Date(new Date(date).getTime() + 8 * 3600000);
  const iso = local.toISOString();
  return {
    "yyyy-MM-dd": iso.slice(0, 10), "HH:mm": iso.slice(11, 16), H: String(local.getUTCHours()), m: String(local.getUTCMinutes()),
    "yyyy-MM-dd HH:mm:ss": iso.slice(0, 19).replace("T", " "), "yyyy-MM-dd'T'HH:mm:ss": iso.slice(0, 19)
  }[format];
}

function loadGas(rows) {
  const calls = { updates: [], telegram: [], audit: [] };
  const context = {
    console, Date,
    Utilities: { formatDate: (date, zone, format) => malaysia(date, format), getUuid: () => "u" },
    SpreadsheetApp: { flush() {} },
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => "true", setProperty() {} }) },
    CacheService: { getScriptCache: () => ({ get: () => null, put() {}, remove() {} }) }
  };
  vm.createContext(context);
  vm.runInContext(gas, context);
  if (rows) {
    context.findActiveWarden_ = () => ({ nama_warden: "WARDEN UJIAN", warden_id: "W1" });
    context.withScriptLock_ = (callback) => callback();
    context.findRowByRequestId_ = () => ({ sheet: {}, rowNumber: 2, record: { ...rows } });
    context.updateRowByHeaders_ = (sheet, row, updates) => calls.updates.push(updates);
    context.appendAuditLog = (...args) => calls.audit.push(args);
    context.sendTelegramMessage_ = (message) => calls.telegram.push(message);
  }
  return { context, calls };
}

function loadApp() {
  const context = {
    Intl, Date, console, STATUS: { out: "Sedang Keluar" },
    REQUEST_TYPE: { normal: "OUTING_BIASA", weekend: "OUTING_HUJUNG_MINGGU", emergency: "KECEMASAN", overnight: "PULANG_BERMALAM", semester: "CUTI_SEMESTER" }
  };
  vm.createContext(context);
  vm.runInContext(["parseFlexibleDate", "getKualaLumpurParts", "normalizeTimeOnlyValue", "getExpectedReturnDate", "isAfterReturnLimit",
    "toMalaysiaDateKeyV251", "isWardenEmergencyRequest", "getWardenDeparturePriority", "escapeHtml", "hasSpecialRequestV251", "specialRequestHtmlV251"]
    .map((name) => fn(app, name)).join("\n"), context);
  return context;
}

const PENDING = {
  request_id: "R1", nama: "PELAJAR UJIAN", jenis_permohonan: "CUTI_KRISMAS", status: "MENUNGGU_KELULUSAN",
  butiran_kenderaan: "ABC 1234", permintaan_khas: "ambil barang", kenderaan_masuk: "Ya", permintaan_status: "MENUNGGU"
};

test("special request validation requires purpose and plate for vehicle entry", () => {
  const { context } = loadGas();
  assert.throws(() => context.normalizeSpecialRequestV251_({ kenderaan_masuk: "Ya", butiran_kenderaan: "ABC 1" }), /tujuan kenderaan/);
  assert.throws(() => context.normalizeSpecialRequestV251_({ kenderaan_masuk: "Ya", permintaan_khas: "ambil barang" }), /No\. plat/);
  assert.throws(() => context.normalizeSpecialRequestV251_({ permintaan_khas: "x".repeat(301) }), /300/);
  assert.equal(context.normalizeSpecialRequestV251_({ permintaan_khas: "lewat sikit" }).permintaan_status, "MENUNGGU");
  assert.equal(context.normalizeSpecialRequestV251_({ permintaan_status: "DIBENARKAN" }).permintaan_status, "");
  assert.equal(context.normalizeSpecialRequestV251_({ permintaan_khas: "x", permintaan_status: "DIBENARKAN" }).permintaan_status, "MENUNGGU",
    "pelajar tidak boleh meluluskan permintaan sendiri");
});

test("Warden decides outing and special request separately", () => {
  [[true, "DIBENARKAN", /✅ DIBENARKAN/], [false, "TIDAK_DIBENARKAN", /❌ TIDAK DIBENARKAN/], [undefined, undefined, /Menunggu keputusan/]]
    .forEach(([decision, stored, telegram]) => {
      const { context, calls } = loadGas(PENDING);
      const result = context.approveRequest({ request_id: "R1", nama_warden: "W", pin: "0", permintaan_dibenarkan: decision });
      assert.equal(calls.updates[0].status, "DILULUSKAN_WARDEN");
      assert.equal(calls.updates[0].permintaan_status, stored);
      assert.equal(result.permintaan_status, stored || "MENUNGGU");
      assert.match(calls.telegram[0], telegram);
    });
});

test("requests without a special request keep their previous approval payload", () => {
  const { context, calls } = loadGas({ ...PENDING, permintaan_khas: "", kenderaan_masuk: "", permintaan_status: "" });
  context.approveRequest({ request_id: "R1", nama_warden: "W", pin: "0", permintaan_dibenarkan: true });
  assert.deepEqual(Object.keys(calls.updates[0]).sort(), ["masa_approve", "status", "warden_approve_by"]);
  assert.doesNotMatch(calls.telegram[0], /Permintaan Khas/);
});

test("late is not recorded when a custom type never collected a return date", () => {
  const { context } = loadGas();
  const at = (text) => vm.runInContext(`new Date("${text}")`, context);
  const late = (record, text) => context.determineHistoricalLateValue_(record, at(text));
  assert.equal(late({ jenis_permohonan: "CUTI_KRISMAS", masa_balik_dijangka: "22:00" }, "2026-12-27T20:00:00+08:00"), "");
  assert.equal(late({ jenis_permohonan: "CUTI_KRISMAS", tarikh_balik: "2026-12-27", masa_balik_dijangka: "22:00" }, "2026-12-27T20:00:00+08:00"), "Tidak");
  assert.equal(late({ jenis_permohonan: "CUTI_KRISMAS", tarikh_balik: "2026-12-27", masa_balik_dijangka: "22:00" }, "2026-12-27T22:01:00+08:00"), "Ya");
  assert.equal(late({ jenis_permohonan: "KLINIK", tarikh_balik: "2026-12-23" }, "2026-12-23T15:00:00+08:00"), "Tidak");
  assert.equal(late({ jenis_permohonan: "KLINIK", tarikh_balik: "2026-12-23" }, "2026-12-23T22:30:00+08:00"), "Ya");
  assert.equal(late({ jenis_permohonan: "PULANG_BERMALAM", masa_balik_dijangka: "22:00" }, "2026-12-27T20:00:00+08:00"), "Ya");
});

test("operational rows give the same urgency before and after a JSON cache round trip", () => {
  const { context } = loadGas();
  const now = vm.runInContext('new Date("2026-12-26T23:00:00+08:00")', context);
  const row = vm.runInContext(`({ status: "KELUAR", jenis_permohonan: "CUTI_KRISMAS", tarikh: new Date("2026-12-23T00:00:00+08:00"), tarikh_balik: new Date("2026-12-27T00:00:00+08:00"), masa_balik_dijangka: "22:00" })`, context);
  const cached = JSON.parse(JSON.stringify(row));
  assert.equal(context.normalizeDateKey_(cached.tarikh_balik), "2026-12-27");
  assert.deepEqual({ ...context.getOperationalUrgency_(cached, now) }, { ...context.getOperationalUrgency_(row, now) });
  assert.equal(context.getOperationalUrgency_(cached, now).state, "NORMAL");
});

test("blank sheet headers are ignored so operational rows stay cacheable", () => {
  const { context } = loadGas();
  const values = vm.runInContext(`[["request_id","","student_id","jenis_permohonan","tarikh","status"],["R1","","S1","KHAS","2026-12-23","KELUAR"]]`, context);
  const rows = context.getRowsAsObjects_({ getDataRange: () => ({ getValues: () => values }) });
  assert.equal(Object.prototype.hasOwnProperty.call(rows[0], ""), false);
  assert.equal(context.isCachedOperationalRows_(rows), true);
});

test("past leave dates are rejected by GAS", () => {
  const { context } = loadGas();
  const now = vm.runInContext('new Date("2026-12-23T07:33:00+08:00")', context);
  const config = { type_code: "CUTI_KRISMAS", allowed_days: "RABU", fixed_return_time: "22:00", require_leave_date: true };
  context.getDayNameFromDateKey_ = () => "Rabu";
  assert.throws(() => context.validateConfigDrivenSubmissionV200_({ tarikh: "2026-12-16" }, config, now), /telah berlalu/);
  assert.equal(context.validateConfigDrivenSubmissionV200_({ tarikh: "2026-12-23" }, config, now).tarikh, "2026-12-23");
});

test("Sheets UTC dates are shown as Malaysia dates", () => {
  const context = loadApp();
  const now = new Date("2026-12-23T07:37:00+08:00");
  const tarikh = context.toMalaysiaDateKeyV251("2026-12-22T16:00:00.000Z");
  assert.equal(tarikh, "2026-12-23");
  assert.equal(context.getWardenDeparturePriority({ tarikh, earliest_departure_time: "17:00" }, now), null);
  assert.equal(context.getWardenDeparturePriority({ tarikh, earliest_departure_time: "17:00" }, new Date("2026-12-23T17:01:00+08:00")).state, "reached");
});

test("multi-day leave is overdue only after its own return date", () => {
  const context = loadApp();
  const night = new Date("2026-12-23T22:30:00+08:00");
  const late = (record, now = night) => context.isAfterReturnLimit(now, record);
  ["CUTI_KRISMAS", "CUTI_SEMESTER", "PULANG_BERMALAM"].forEach((jenis_permohonan) => {
    const record = { jenis_permohonan, tarikh_balik: "2026-12-27", masa_balik_dijangka: "22:00" };
    assert.equal(late(record), false);
    assert.equal(late(record, new Date("2026-12-27T22:01:00+08:00")), true);
  });
  assert.equal(late({ jenis_permohonan: "CUTI_KRISMAS" }), false);
  assert.equal(late({ jenis_permohonan: "OUTING_BIASA" }), true);
});

test("special request box escapes text and shows the plate with the decision", () => {
  const context = loadApp();
  const box = context.specialRequestHtmlV251({ ...PENDING, permintaan_khas: "<img src=x>", permintaan_status: "DIBENARKAN" });
  assert.match(box, /KENDERAAN MASUK ITU: DIBENARKAN[\s\S]*ABC 1234/);
  assert.doesNotMatch(box, /<img/);
  assert.match(context.specialRequestHtmlV251({ ...PENDING, permintaan_status: "TIDAK_DIBENARKAN" }), /TIDAK DIBENARKAN/);
  assert.match(context.specialRequestHtmlV251(PENDING), /BELUM DIPUTUSKAN/);
  assert.equal(context.specialRequestHtmlV251({}), "");
});

test("form stays hidden until GAS supports it and public monitoring omits it", () => {
  assert.match(html, /id="specialRequestFields" hidden/);
  assert.match(fn(app, "applySpecialRequestFieldsV251"), /special_request_enabled === true/);
  assert.doesNotMatch(fn(gas, "getTodayRecords"), /permintaan|kenderaan/);
  assert.match(fn(app, "guardOperationalCard"), /specialRequestHtmlV251/);
});
