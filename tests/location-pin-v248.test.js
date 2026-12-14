const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const gasSource = fs.readFileSync(path.join(root, "gas", "Code.gs"), "utf8");
const appSource = fs.readFileSync(path.join(root, "assets", "app.js"), "utf8");
const pinSource = fs.readFileSync(path.join(root, "assets", "lokasi-pin.js"), "utf8");
const indexSource = fs.readFileSync(path.join(root, "index.html"), "utf8");

function sourceBetween(source, start, end) {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from + start.length);
  assert.notEqual(from, -1, `missing ${start}`);
  assert.notEqual(to, -1, `missing ${end}`);
  return source.slice(from, to);
}

function loadPinHelpers() {
  const context = {};
  vm.createContext(context);
  vm.runInContext(sourceBetween(gasSource, "const LOCATION_PIN_TYPE_CODES", "// 14 Dis 2026: kolum ini ditambah automatik"), context);
  return context;
}

test("LI_KELUAR_ASRAMA requires a valid map pin and stores 6-decimal coordinates", () => {
  const context = loadPinHelpers();
  const ok = context.normalizeLocationPinV248_({ lokasi_lat: "2.3006123", lokasi_lng: 102.2152 }, "li_keluar_asrama");
  assert.equal(ok.lokasi_lat, "2.300612");
  assert.equal(ok.lokasi_lng, "102.215200");
  assert.throws(() => context.normalizeLocationPinV248_({ lokasi_lat: "", lokasi_lng: "" }, "LI_KELUAR_ASRAMA"), /Pin lokasi di peta diperlukan/);
  assert.throws(() => context.normalizeLocationPinV248_({ lokasi_lat: "abc", lokasi_lng: "1" }, "LI_KELUAR_ASRAMA"), /tidak sah/);
  assert.throws(() => context.normalizeLocationPinV248_({ lokasi_lat: "95", lokasi_lng: "1" }, "LI_KELUAR_ASRAMA"), /tidak sah/);
});

test("other outing types never store a map pin", () => {
  const context = loadPinHelpers();
  const result = context.normalizeLocationPinV248_({ lokasi_lat: "2.3", lokasi_lng: "102.2" }, "OUTING_BIASA");
  assert.equal(result.lokasi_lat, "");
  assert.equal(result.lokasi_lng, "");
});

test("Google Maps link is built only from valid stored coordinates", () => {
  const context = loadPinHelpers();
  assert.equal(
    context.locationPinMapsUrlV248_({ lokasi_lat: 2.3006, lokasi_lng: 102.2152 }),
    "https://www.google.com/maps/search/?api=1&query=2.300600,102.215200"
  );
  assert.equal(context.locationPinMapsUrlV248_({ lokasi_lat: "", lokasi_lng: "" }), "");
});

test("pin is wired into submission, readiness, warden card and Telegram; public monitoring stays without coordinates", () => {
  assert.match(gasSource, /normalizeLocationPinV248_\(submission, config\.type_code\)/);
  assert.match(gasSource, /"lokasi_lat",\s*"lokasi_lng"/);
  assert.match(gasSource, /lines\.push\("Pin Lokasi: " \+ locationPinUrl\)/);
  const publicProjection = sourceBetween(gasSource, "function getTodayRecords()", "function isNoGuardDepartureEnabled_");
  assert.doesNotMatch(publicProjection, /lokasi_lat|lokasi_lng/);
  assert.match(appSource, /LOCATION_PIN_TYPE_CODES_V248 = \["LI_KELUAR_ASRAMA"\]/);
  assert.match(appSource, /lokasi_lat: isLocationPinTypeV248\(requestType\)/);
  assert.match(appSource, /Buka di Google Maps/);
  assert.match(pinSource, /nominatim\.openstreetmap\.org\/search/);
  assert.match(indexSource, /id="locationPinField" hidden/);
  assert.ok(indexSource.indexOf("assets/lokasi-pin.js") < indexSource.indexOf("assets/app.js"));
});

test("Admin monitoring and master records show the Google Maps link; Guard card does not", () => {
  const helperSource = sourceBetween(appSource, "function locationPinLinkHtmlV249", "// Masa dirancang keluar");
  const context = { escapeHtml: (value) => String(value) };
  vm.createContext(context);
  vm.runInContext(helperSource, context);
  assert.match(context.locationPinLinkHtmlV249({ lokasi_lat: "2.3006", lokasi_lng: "102.2152" }), /google\.com\/maps\/search\/\?api=1&query=2\.300600%2C102\.215200/);
  assert.equal(context.locationPinLinkHtmlV249({ lokasi_lat: "", lokasi_lng: "" }), "");
  assert.equal(context.locationPinLinkHtmlV249({ lokasi_lat: "abc", lokasi_lng: "1" }), "");
  const monitoring = sourceBetween(appSource, "function renderAdminMonitoringV210", "async function loadAdminMasterV210");
  assert.match(monitoring, /<dt>Pin Lokasi<\/dt>/);
  const master = sourceBetween(appSource, "function renderAdminMasterV210", "admin-master-details");
  assert.ok(master.length > 0);
  assert.match(appSource, /locationPinLinkHtmlV249\(row\) \? ` · \$\{locationPinLinkHtmlV249\(row\)\}`/);
  const guardCard = sourceBetween(appSource, "function guardOperationalCard", "function ");
  assert.doesNotMatch(guardCard, /locationPinLinkHtmlV249/);
});
