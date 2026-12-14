/* eOuting ITU - Pin lokasi peta (OpenStreetMap + carian Nominatim, percuma) - 14 Dis 2026
 * Hanya untuk jenis LI_KELUAR_ASRAMA. Pin disimpan sebagai lat/lng; Warden buka dalam Google Maps.
 * window.ituLocationPin: { setVisible(bool), getValue() -> {lat,lng}|null, reset(), mapsUrl(lat,lng) }
 */
(function () {
  "use strict";

  const LEAFLET_JS = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
  const LEAFLET_CSS = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
  const DEFAULT_CENTER = [2.3006, 102.2152]; // sekitar Masjid Tanah, Melaka
  const state = { lat: null, lng: null, map: null, marker: null, leafletPromise: null, searching: false };

  function $(id) { return document.getElementById(id); }

  function mapsUrl(lat, lng) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(Number(lat).toFixed(6) + "," + Number(lng).toFixed(6))}`;
  }

  function loadLeaflet() {
    if (window.L) return Promise.resolve(window.L);
    if (state.leafletPromise) return state.leafletPromise;
    state.leafletPromise = new Promise(function (resolve, reject) {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = LEAFLET_CSS;
      document.head.appendChild(css);
      const script = document.createElement("script");
      script.src = LEAFLET_JS;
      script.onload = function () { resolve(window.L); };
      script.onerror = function () { state.leafletPromise = null; reject(new Error("Peta gagal dimuatkan.")); };
      document.head.appendChild(script);
    });
    return state.leafletPromise;
  }

  function setStatus(text, isError) {
    const el = $("locationPinStatus");
    if (!el) return;
    el.textContent = text || "";
    el.classList.toggle("error", Boolean(isError));
  }

  function notifyForm() {
    if (typeof window.updateStudentSubmitState === "function") {
      try { window.updateStudentSubmitState(); } catch (error) { /* abaikan */ }
    }
  }

  function setPin(lat, lng, label) {
    state.lat = Number(lat);
    state.lng = Number(lng);
    if (state.map && window.L) {
      const point = [state.lat, state.lng];
      if (!state.marker) {
        state.marker = window.L.marker(point, { draggable: true }).addTo(state.map);
        state.marker.on("dragend", function () {
          const pos = state.marker.getLatLng();
          setPin(pos.lat, pos.lng);
        });
      } else {
        state.marker.setLatLng(point);
      }
      state.map.setView(point, Math.max(state.map.getZoom(), 15));
    }
    const link = $("locationPinLink");
    if (link) {
      link.href = mapsUrl(state.lat, state.lng);
      link.hidden = false;
    }
    setStatus(`📍 Pin dipilih${label ? ": " + label : ""} (${state.lat.toFixed(5)}, ${state.lng.toFixed(5)})`);
    const locationInput = $("locationInput");
    if (label && locationInput && !locationInput.value.trim()) {
      locationInput.value = String(label).split(",").slice(0, 3).join(",").trim().slice(0, 120);
      locationInput.dispatchEvent(new Event("input", { bubbles: true }));
    }
    notifyForm();
  }

  async function ensureMap() {
    const container = $("locationPinMap");
    if (!container) return;
    try {
      const L = await loadLeaflet();
      if (!state.map) {
        // Scroll tetikus/jari atas peta mesti scroll page: zoom guna butang +/- atau cubit; di fon, satu jari = scroll page.
        state.map = L.map(container, {
          zoomControl: true,
          scrollWheelZoom: false,
          dragging: !L.Browser.mobile,
          tap: false
        }).setView(DEFAULT_CENTER, 12);
        const streetLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution: "&copy; OpenStreetMap"
        });
        // Satelit percuma (Esri World Imagery) + label jalan/tempat di atasnya.
        const satelliteLayer = L.layerGroup([
          L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
            maxZoom: 19,
            attribution: "Imej &copy; Esri"
          }),
          L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", {
            maxZoom: 19
          })
        ]);
        streetLayer.addTo(state.map);
        L.control.layers({ "Peta": streetLayer, "Satelit": satelliteLayer }, null, { position: "topright", collapsed: false }).addTo(state.map);
        state.map.on("click", function (event) { setPin(event.latlng.lat, event.latlng.lng); });
        if (state.lat !== null) setPin(state.lat, state.lng);
      }
      setTimeout(function () { state.map.invalidateSize(); }, 150);
    } catch (error) {
      setStatus("Peta gagal dimuatkan. Semak internet dan cuba lagi.", true);
    }
  }

  function escapeText(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  async function search() {
    const input = $("locationPinSearch");
    const results = $("locationPinResults");
    const query = input ? input.value.trim() : "";
    if (!query || state.searching) return;
    if (query.length < 3) { setStatus("Taip sekurang-kurangnya 3 huruf untuk carian.", true); return; }
    state.searching = true;
    setStatus("Mencari lokasi...");
    if (results) results.innerHTML = "";
    try {
      const url = "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&countrycodes=my&accept-language=ms&q=" + encodeURIComponent(query);
      const response = await fetch(url, { headers: { Accept: "application/json" } });
      const items = response.ok ? await response.json() : [];
      if (!Array.isArray(items) || !items.length) {
        setStatus("Lokasi tidak dijumpai. Cuba nama lain atau ketik terus pada peta.", true);
        return;
      }
      setStatus("Pilih lokasi yang betul:");
      if (results) {
        results.innerHTML = items.map(function (item, index) {
          return `<li><button type="button" data-pin-index="${index}">${escapeText(item.display_name)}</button></li>`;
        }).join("");
        results.querySelectorAll("[data-pin-index]").forEach(function (button) {
          button.addEventListener("click", function () {
            const item = items[Number(button.dataset.pinIndex)];
            results.innerHTML = "";
            setPin(item.lat, item.lon, item.display_name);
          });
        });
      }
    } catch (error) {
      setStatus("Carian gagal. Semak internet atau ketik terus pada peta.", true);
    } finally {
      state.searching = false;
    }
  }

  function useGps() {
    if (!navigator.geolocation) { setStatus("Peranti ini tidak menyokong GPS.", true); return; }
    setStatus("Mendapatkan lokasi GPS...");
    navigator.geolocation.getCurrentPosition(function (position) {
      setPin(position.coords.latitude, position.coords.longitude, "Lokasi semasa (GPS)");
    }, function () {
      setStatus("GPS tidak dapat diakses. Benarkan lokasi atau cari secara manual.", true);
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
  }

  function reset() {
    state.lat = null;
    state.lng = null;
    if (state.marker && state.map) { state.map.removeLayer(state.marker); }
    state.marker = null;
    const link = $("locationPinLink");
    if (link) { link.hidden = true; link.removeAttribute("href"); }
    const results = $("locationPinResults");
    if (results) results.innerHTML = "";
    const input = $("locationPinSearch");
    if (input) input.value = "";
    setStatus("Belum pilih lokasi. Cari tempat atau ketik pada peta.");
  }

  function setVisible(visible) {
    const field = $("locationPinField");
    if (!field) return;
    const wasHidden = field.hidden;
    field.hidden = !visible;
    if (!visible) { reset(); return; }
    if (wasHidden && state.lat === null) setStatus("Belum pilih lokasi. Cari tempat atau ketik pada peta.");
    ensureMap();
  }

  function getValue() {
    const field = $("locationPinField");
    if (!field || field.hidden || state.lat === null || state.lng === null) return null;
    if (!Number.isFinite(state.lat) || !Number.isFinite(state.lng)) return null;
    return { lat: state.lat.toFixed(6), lng: state.lng.toFixed(6) };
  }

  function bind() {
    const button = $("locationPinSearchButton");
    const input = $("locationPinSearch");
    const gps = $("locationPinGpsButton");
    if (button) button.addEventListener("click", search);
    if (input) input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") { event.preventDefault(); search(); }
    });
    if (gps) gps.addEventListener("click", useGps);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind);
  else bind();

  window.ituLocationPin = { setVisible: setVisible, getValue: getValue, reset: reset, mapsUrl: mapsUrl };
})();
