const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = fs.readFileSync(path.join(__dirname, "../assets/app.js"), "utf8").replace(/\r\n/g, "\n");
function fn(name) {
  const start = source.indexOf(`function ${name}(`);
  assert.notEqual(start, -1, name);
  return source.slice(start, source.indexOf("\n}", start) + 2);
}
function load(overrides) {
  const input = (value, extra) => Object.assign({ value, disabled: false }, extra);
  const els = Object.assign({
    leaveDateInput: input("2026-12-23"), returnDateInput: input("2026-12-27"),
    expectedReturnTimeInput: input("22:00"), plannedDepartureTimeInput: input("17:00"),
    locationInput: input("Rumah"), vehicleTypeSelect: input("Dihantar keluarga"),
    vehicleDetailInput: input("TEST 1234"), guardianPhoneInput: input("0123456789"),
    guardianRelationSelect: input("Lain-lain"), emergencyNoteInput: input(""), purposeInput: input(""),
    specialRequestFields: { hidden: false }, specialRequestInput: input("Mohon kereta masuk"),
    vehicleEntryInput: { checked: true }
  }, overrides);
  const context = {
    els, REQUEST_TYPE: { semester: "CUTI_SEMESTER" }, getDayNameFromDateKeyV160: () => "Rabu",
    getSelectedStudentOutingTypeConfigV200: () => ({}), validateStudentOutingTypeConfigV200: () => ""
  };
  vm.createContext(context);
  vm.runInContext(["readSpecialRequestV251", "validateSpecialRequestV251", "validateSemesterRequestV160", "buildSemesterPayloadV160"].map(fn).join("\n"), context);
  return context;
}
test("Cuti Semester menghantar masa keluar dan Permintaan Khas", () => {
  const payload = load().buildSemesterPayloadV160({ id: "T1", no_matrik: "1" });
  assert.equal(payload.masa_keluar_dirancang, "17:00");
  assert.equal(payload.permintaan_khas, "Mohon kereta masuk");
  assert.equal(payload.kenderaan_masuk, "Ya");
  assert.equal(payload.masa_balik_dijangka, "22:00");
});
test("Masa keluar kosong apabila medan dimatikan", () => {
  const payload = load({ plannedDepartureTimeInput: { value: "17:00", disabled: true } }).buildSemesterPayloadV160({ id: "T1" });
  assert.equal(payload.masa_keluar_dirancang, "");
});
test("Kenderaan masuk tanpa no. plat ditolak", () => {
  assert.match(load({ vehicleDetailInput: { value: "" } }).validateSemesterRequestV160(), /No\. Plat/);
});
