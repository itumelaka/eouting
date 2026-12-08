"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const code = fs.readFileSync(path.join(__dirname, "..", "gas", "Code.gs"), "utf8");

function load() {
  const store = new Map();
  const context = {
    CacheService: { getScriptCache: () => ({
      get: (k) => (store.has(k) ? store.get(k) : null),
      put: (k, v) => store.set(k, v),
      remove: (k) => store.delete(k)
    }) }
  };
  vm.createContext(context);
  vm.runInContext(code, context);
  context.getSheet_ = () => ({});
  context.getRowsAsObjects_ = () => [{ nama_warden: "Warden Ujian", pin: "1234", status: "AKTIF" }];
  return context;
}

test("10 cubaan gagal menyekat akaun, termasuk PIN betul", () => {
  const gas = load();
  for (let i = 0; i < 10; i += 1) assert.ok(!gas.findActiveWarden_("Warden Ujian", "0000"));
  assert.throws(() => gas.findActiveWarden_("Warden Ujian", "1234"), /Terlalu banyak cubaan/);
});

test("login berjaya mengosongkan kiraan gagal", () => {
  const gas = load();
  for (let i = 0; i < 9; i += 1) gas.findActiveWarden_("Warden Ujian", "0000");
  assert.ok(gas.findActiveWarden_("Warden Ujian", "1234"));
  for (let i = 0; i < 9; i += 1) gas.findActiveWarden_("Warden Ujian", "0000");
  assert.ok(gas.findActiveWarden_("Warden Ujian", "1234"));
});

test("teks seperti formula dijadikan teks, nilai biasa kekal", () => {
  const gas = load();
  for (const bad of ["=1+1", "@SUM(A1)", "+1+cmd", "-2+3", "  =A1"]) {
    assert.strictEqual(gas.toSafeCellValue_(bad), "'" + bad);
  }
  for (const ok of ["Pasar Masjid Tanah", "0123456789", "+60123456789", "-5", ""]) {
    assert.strictEqual(gas.toSafeCellValue_(ok), ok);
  }
  assert.strictEqual(gas.toSafeCellValue_(5), 5);
});
