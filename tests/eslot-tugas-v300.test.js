// eSlot: tugas hukuman slot ditentukan oleh HEP bagi setiap pelatih.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../gas/Code.gs"), "utf8");
const BIOSEKURITI = { lat: 2.3855556, lng: 102.0868333 };
const DALAM_ITU = { lat: 2.3838333, lng: 102.0891111 };
const LUAR = { lat: 2.40, lng: 102.10 };

function runtime(today = "2026-12-26", hm = "08:00", legacyHeaders = false) {
  const telegram = [], audit = [];
  const context = {
    console, telegram, audit,
    LockService: { getScriptLock: () => ({ tryLock: () => true, waitLock() {}, releaseLock() {} }) },
    Utilities: { formatDate: (d, tz, f) => f === "HH:mm" ? hm : f.startsWith("yyyyMMddHHmmss") ? "20261223120000" : d.toISOString().slice(0, 10), getUuid: () => "u" }
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  const headers = vm.runInContext("HUKUMAN_HEADERS", context);
  const grid = [legacyHeaders ? headers.filter((h) => h !== "tugas") : headers.slice()];
  const sheet = {
    grid,
    getLastRow: () => grid.length, getLastColumn: () => grid[0].length,
    getDataRange: () => ({ getValues: () => grid.map((r) => grid[0].map((_, i) => r[i] === undefined ? "" : r[i])) }),
    appendRow: (row) => grid.push(row.slice()),
    getRange: (r, c, rows = 1, cols = 1) => ({
      getValues: () => Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => (grid[r - 1 + i] || [])[c - 1 + j] ?? "")),
      setValues: (v) => v.forEach((row, i) => row.forEach((x, j) => { (grid[r - 1 + i] ||= [])[c - 1 + j] = x; })),
      setValue: (v) => { grid[r - 1][c - 1] = v; }, clearContent: () => { grid[r - 1][c - 1] = ""; }
    })
  };
  const students = [["student_id", "no_matrik", "nama", "kelas", "status"], ["S1", "M1", "ALI", "A3", "AKTIF"], ["S2", "M2", "ABU", "A3", "AKTIF"]];
  const studentSheet = { getLastRow: () => 3, getLastColumn: () => 5, getDataRange: () => ({ getValues: () => students }) };
  Object.assign(context, {
    getSheet_: (name) => name === "HUKUMAN_SLOT" ? sheet : studentSheet,
    hukumanToday_: () => today, hukumanNowHm_: () => hm, now_: () => today + " " + hm + ":00",
    isActive_: () => true,
    validateHukumanStaff_: (p) => ({ role: p.role === "hep" ? "HEP" : "Warden", name: "X", canAssign: p.role === "hep" }),
    requireLiLuarStudent_: (p) => ({ student_id: p.student_id, nama: "ALI" }),
    decodeLiLuarSelfie_: () => ({ bytes: [], mimeType: "image/jpeg" }),
    saveHukumanSelfie_: () => ({ file: { getId: () => "F" }, blob: {} }),
    sendTelegramMessage_: (m) => { telegram.push(m); return true; },
    sendTelegramPhoto_: (b, m) => { telegram.push(m); return { ok: true }; },
    appendAuditLog: (...a) => audit.push(a)
  });
  const act = (tahap, extra) => context.hukumanStudentAction({ student_id: "S1", tahap, accuracy: 10, ...BIOSEKURITI, ...extra });
  const rows = () => context.readHukumanRecords_();
  const create = (extra) => context.createHukumanSlot({ role: "hep", student_ids: ["S1"], tarikh: ["2026-12-26"], sebab: "Ponteng", ...extra });
  return { context, act, rows, create, telegram, audit, grid };
}

test("rekod lama tanpa kolum tugas kekal bertugas di reban dan kolum ditambah di hujung", () => {
  const r = runtime(undefined, undefined, true);
  const row = r.grid[0].map(() => "");
  row[r.grid[0].indexOf("slot_id")] = "L1"; row[r.grid[0].indexOf("student_id")] = "S1"; row[r.grid[0].indexOf("tarikh")] = "2026-12-26"; row[r.grid[0].indexOf("status")] = "DIJADUALKAN";
  const before = r.grid[0].slice();
  r.grid.push(row);
  const rec = r.rows()[0];
  assert.equal(rec.tugas, "Bertugas di reban");
  assert.equal(rec.tugas_reban, true);
  assert.deepEqual(r.grid[0].slice(0, before.length), before);
  assert.equal(r.grid[0].at(-1), "tugas");
});

test("frontend lama tanpa medan tugas masih mencipta slot reban", () => {
  const r = runtime(); r.create();
  assert.equal(r.rows()[0].tugas, "Bertugas di reban");
});

test("HEP boleh beri tugas berbeza kepada setiap pelatih", () => {
  const r = runtime();
  r.create({ student_ids: ["S1", "S2"], tugas: "Kebersihan surau", tugas_pelatih: { S2: "Kebersihan stor" } });
  assert.deepEqual(Array.from(r.rows(), (x) => [x.student_id, x.tugas]), [["S1", "Kebersihan surau"], ["S2", "Kebersihan stor"]]);
  assert.match(r.telegram[0], /ALI \(A3\) — Kebersihan surau/);
  assert.match(r.telegram[0], /ABU \(A3\) — Kebersihan stor/);
});

test("Warden kekal pantau sahaja", () => {
  const r = runtime(); r.create();
  const id = r.rows()[0].slot_id;
  assert.throws(() => r.context.createHukumanSlot({ role: "warden", student_ids: ["S2"], tarikh: ["2026-12-26"], sebab: "Ujian", tugas: "X" }), /Hanya HEP/);
  assert.throws(() => r.context.updateHukumanSlot({ role: "warden", slot_id: id, tindakan: "TUKAR_TUGAS", tugas: "X" }), /Hanya HEP/);
});

test("tugas reban: Biosekuriti 150 m dan nombor reban kekal wajib", () => {
  const r = runtime(); r.create();
  assert.throws(() => r.act("LAPOR", DALAM_ITU), /dalam 150 m/);
  r.act("LAPOR");
  assert.throws(() => r.act("BERTUGAS"), /nombor reban/);
  r.act("BERTUGAS", { reban: 3 });
  r.act("HABIS");
  assert.equal(r.rows()[0].status, "SELESAI");
  assert.equal(r.rows()[0].reban, "3");
});

test("tugas lain: lapor di kawasan ITU tanpa nombor reban", () => {
  const r = runtime(); r.create({ tugas: "Kebersihan asrama" });
  assert.throws(() => r.act("LAPOR", LUAR), /di dalam kawasan ITU/);
  assert.equal(r.rows()[0].status, "DIJADUALKAN");
  r.act("LAPOR", DALAM_ITU); r.act("BERTUGAS", DALAM_ITU); r.act("HABIS", DALAM_ITU);
  assert.equal(r.rows()[0].status, "SELESAI");
  assert.equal(r.rows()[0].reban, "");
  assert.ok(r.telegram.some((m) => /SEDANG BERTUGAS/.test(m) && /Tugas: Kebersihan asrama/.test(m)));
});

test("tukar tugas hanya sebelum mula bertugas dan direkod dalam audit", () => {
  const r = runtime(); r.create();
  const id = r.rows()[0].slot_id;
  const tukar = (tugas) => r.context.updateHukumanSlot({ role: "hep", slot_id: id, tindakan: "TUKAR_TUGAS", tugas });
  assert.throws(() => tukar("  "), /nyatakan tugas/);
  tukar("  Cuci   dewan makan ");
  assert.equal(r.rows()[0].tugas, "Cuci dewan makan");
  assert.equal(r.rows()[0].status, "DIJADUALKAN");
  const last = JSON.parse(r.audit.at(-1)[4]);
  assert.equal(last.tugas_asal, "Bertugas di reban"); assert.equal(last.tugas, "Cuci dewan makan");
  r.act("LAPOR", DALAM_ITU); r.act("BERTUGAS", DALAM_ITU);
  assert.throws(() => tukar("Lain"), /sebelum pelatih mula bertugas/);
});

test("slot ganti mewarisi tugas dan sekatan outing menyebut tugas", () => {
  const r = runtime("2026-12-26", "12:30"); r.create({ tugas: "Kebersihan surau" });
  r.context.hukumanAutoProses_();
  const [asal, ganti] = r.rows();
  assert.equal(asal.status, "TIDAK_HADIR"); assert.equal(ganti.tugas, "Kebersihan surau");
  assert.throws(() => r.context.assertNotHukumanSlot_({ student_id: "S1" }, "NORMAL", { tarikh: "2026-12-26" }), /hukuman slot \(Kebersihan surau\)/);
  assert.doesNotThrow(() => r.context.assertNotHukumanSlot_({ student_id: "S1" }, "KECEMASAN", { tarikh: "2026-12-26" }));
});

test("teks formula dalam tugas dineutralkan", () => {
  const r = runtime(); r.create({ tugas: "=IMPORTXML(1)" });
  assert.ok(r.grid[1].includes("'=IMPORTXML(1)"));
});
