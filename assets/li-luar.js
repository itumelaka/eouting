// eOuting ITU — Modul LI Luar (pelajar ITU menjalani LI di luar, tinggal di asrama ITU).
// Fail berasingan: membungkus renderStudent / renderWarden / renderAdminStudentsV200
// tanpa mengubah logik asal app.js.
(function () {
  "use strict";

  const state = {
    studentKey: "",
    studentStatus: null,
    studentLoading: false,
    busy: false,
    monitoring: null,
    monitoringAt: 0,
    monitoringLoading: false,
    adminStudents: null,
    adminLoading: false
  };

  const esc = (value) => (typeof escapeHtml === "function"
    ? escapeHtml(value)
    : String(value === undefined || value === null ? "" : value).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c])));

  function session() {
    try { return typeof currentSession !== "undefined" ? currentSession : null; } catch (e) { return null; }
  }

  function live() {
    try { return typeof isLiveMode !== "undefined" && isLiveMode; } catch (e) { return false; }
  }

  function fmtTime(text) {
    const value = String(text || "");
    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
    if (!match) return value || "-";
    let hour = Number(match[4]);
    const ampm = hour >= 12 ? "ptg" : "pg";
    if (hour === 0) hour = 12; else if (hour > 12) hour -= 12;
    return `${match[3]}/${match[2]} ${hour}:${match[5]} ${ampm}`;
  }

  function toast(ok, message, title) {
    try {
      if (ok) showSuccess(message, title || "LI Luar"); else showError(message, title || "LI Luar");
    } catch (e) { /* abaikan */ }
  }

  // 18 Dis 2026: popup besar tengah skrin untuk pelajar (ituAlert); fallback toast kecil jika dialog.js tiada.
  function popup(ok, message, title) {
    try {
      if (typeof window.ituAlert === "function") {
        window.ituAlert(message, ok
          ? { title: title || "Berjaya", tone: "green", icon: "✓", okText: "OK" }
          : { title: title || "Tidak Berjaya", tone: "red", icon: "!", okText: "Faham" });
        return;
      }
      if (ok) showSuccess(message, title || "LI Luar"); else showError(message, title || "LI Luar");
    } catch (e) { /* abaikan */ }
  }

  function loading(text, sub, icon) {
    try { if (window.ituLoading) window.ituLoading.show(text, sub, icon); } catch (e) { /* abaikan */ }
  }

  function stopLoading() {
    try { if (window.ituLoading) window.ituLoading.hide(); } catch (e) { /* abaikan */ }
  }

  const ITU_POINT = { lat: 2.3838333, lng: 102.0891111 };
  const RADIUS_M = 100;
  const MAX_ACCURACY_M = 100;

  function distanceM(a, b) {
    const rad = Math.PI / 180;
    const dLat = (b.lat - a.lat) * rad;
    const dLng = (b.lng - a.lng) * rad;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
    return Math.round(6371000 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h)));
  }

  function getGps() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Telefon ini tidak menyokong GPS dalam pelayar."));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: pos.coords.accuracy }),
        (err) => {
          if (err && err.code === 1) {
            reject(new Error("Akses lokasi ditolak. Hidupkan Location dan benarkan lokasi untuk pelayar (iPhone: Tetapan > Privasi > Perkhidmatan Lokasi > Safari/Chrome > Semasa Guna App. Android: hidupkan Location, dalam Chrome tekan ikon di kiri alamat > Kebenaran > Lokasi > Benarkan, dan hidupkan Gunakan lokasi tepat di Tetapan > Apl > Chrome > Kebenaran > Lokasi)."));
          } else if (err && err.code === 3) {
            reject(new Error("GPS lambat mendapatkan lokasi. Sila ke kawasan terbuka dan cuba lagi."));
          } else {
            reject(new Error("Lokasi GPS tidak dapat dikesan. Pastikan Location dihidupkan dan cuba lagi."));
          }
        },
        { enableHighAccuracy: true, timeout: 25000, maximumAge: 0 }
      );
    });
  }

  function mapLink(url, label) {
    return url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${label}</a>` : "";
  }

  function injectStyle() {
    if (document.getElementById("liLuarStyle")) return;
    const style = document.createElement("style");
    style.id = "liLuarStyle";
    style.textContent = `
      .li-luar-card{margin:0 0 16px;padding:16px;border-radius:18px;background:rgba(255,255,255,.92);
        border:2px solid #2e7d32;box-shadow:0 6px 18px rgba(0,0,0,.06)}
      .li-luar-card h2,.li-luar-card h3{margin:0 0 4px;font-size:1.15rem}
      .li-luar-card p{margin:4px 0}
      .li-luar-status{display:inline-block;margin:8px 0;padding:6px 12px;border-radius:999px;font-weight:700}
      .li-luar-status.in{background:#e8f5e9;color:#1b5e20}.li-luar-status.out{background:#fff3e0;color:#e65100}
      .li-luar-actions{display:grid;gap:10px;margin-top:10px}
      .li-luar-btn{width:100%;padding:14px;border:0;border-radius:14px;font-size:1.05rem;font-weight:700;cursor:pointer;color:#fff}
      .li-luar-btn.out{background:#e65100}.li-luar-btn.arrive{background:#1565c0}.li-luar-btn.in{background:#2e7d32}
      .li-luar-btn[disabled]{opacity:.55;cursor:wait}
      .li-luar-input{width:100%;padding:10px;border:1px solid #c8d6c9;border-radius:10px;font-size:1rem;box-sizing:border-box}
      .li-luar-msg{font-size:.9rem;color:#555;min-height:1.2em}
      .li-luar-table{width:100%;border-collapse:collapse;font-size:.9rem;margin-top:8px}
      .li-luar-table th,.li-luar-table td{padding:7px 6px;border-bottom:1px solid #e3e9e3;text-align:left;vertical-align:top}
      .li-luar-row-late td{background:#ffebee;color:#b71c1c;font-weight:600}
      .li-luar-small{font-size:.8rem;color:#666}
      .li-luar-label{display:block;margin:6px 0 4px;font-size:.85rem;font-weight:600;color:#444}
      .li-luar-mini{padding:6px 10px;border-radius:10px;border:1px solid #2e7d32;background:#fff;color:#2e7d32;cursor:pointer;font-weight:600}
      .li-luar-toolbar{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
      .li-luar-scroll{overflow-x:auto}
    `;
    document.head.appendChild(style);
  }

  // ---------------- Pelajar ----------------
  function studentCreds() {
    return {
      student_id: typeof getCurrentStudentId === "function" ? getCurrentStudentId() : "",
      no_matrik: typeof getCurrentStudentNoMatrik === "function" ? getCurrentStudentNoMatrik() : ""
    };
  }

  function ensureStudentCard() {
    let card = document.getElementById("liLuarStudentCard");
    if (card) return card;
    const anchor = document.querySelector(".student-current-status-section");
    if (!anchor || !anchor.parentNode) return null;
    card = document.createElement("section");
    card.id = "liLuarStudentCard";
    card.className = "li-luar-card";
    card.hidden = true;
    anchor.parentNode.insertBefore(card, anchor);
    return card;
  }

  async function loadStudentStatus(force) {
    const creds = studentCreds();
    const key = `${creds.student_id}|${creds.no_matrik}`;
    if (!creds.student_id || !creds.no_matrik) return;
    if (!force && state.studentKey === key && (state.studentStatus || state.studentLoading)) return;
    state.studentKey = key;
    state.studentLoading = true;
    try {
      state.studentStatus = await apiPost("getLiLuarStatus", creds);
    } catch (error) {
      state.studentStatus = { eligible: false };
    } finally {
      state.studentLoading = false;
    }
    paintStudentCard();
  }

  function paintStudentCard() {
    const card = ensureStudentCard();
    if (!card) return;
    const s = session();
    const data = state.studentStatus;
    if (!s || s.role !== "student" || !data || !data.eligible) {
      card.hidden = true;
      card.innerHTML = "";
      return;
    }
    const open = data.open_log;
    const isOut = Boolean(open);
    const arrived = open && String(open.status).toUpperCase() === "SAMPAI_LI";
    const tempat = (open && open.tempat_li) || data.tempat_li || "";
    let body = "";
    if (!isOut) {
      body = `
        <label class="li-luar-label" for="liLuarTempat">Tempat LI</label>
        <input id="liLuarTempat" class="li-luar-input" maxlength="120" placeholder="Contoh: Ladang ABC, Alor Gajah" value="${esc(tempat)}">
        <div class="li-luar-actions">
          <button type="button" class="li-luar-btn out" data-li-luar-stage="KELUAR">🚪 Check Out (Keluar Asrama) + Selfie</button>
        </div>`;
    } else {
      body = `
        <p>Tempat LI: <strong>${esc(tempat || "-")}</strong></p>
        <p class="li-luar-small">Keluar: ${esc(fmtTime(open.masa_keluar))}${arrived ? ` • Sampai LI: ${esc(fmtTime(open.masa_sampai_li))}` : ""}</p>
        <div class="li-luar-actions">
          ${arrived ? "" : `<button type="button" class="li-luar-btn arrive" data-li-luar-stage="SAMPAI">📍 Sampai Tempat L.I. + Selfie</button>`}
          <button type="button" class="li-luar-btn in" data-li-luar-stage="MASUK">🏠 Check In (Masuk Asrama) + Selfie</button>
        </div>`;
    }
    card.hidden = false;
    card.innerHTML = `
      <h2>🏭 Keluar L.I.</h2>
      <p class="li-luar-small">Untuk pelajar ITU yang menjalani Latihan Industri di luar dan tinggal di asrama ITU.</p>
      <p class="li-luar-small">📍 Check Out &amp; Check In mesti di kawasan parking motor ITU (dalam ${RADIUS_M} m). Hidupkan Location (GPS).</p>
      <span class="li-luar-status ${isOut ? "out" : "in"}">${isOut ? (arrived ? "🏭 DI TEMPAT L.I." : "🚶 DALAM PERJALANAN / DI LUAR") : "🏠 DI ASRAMA"}</span>
      ${body}
      <input type="file" accept="image/*" capture="user" id="liLuarSelfieInput" hidden>
      <p class="li-luar-msg" id="liLuarMsg" aria-live="polite"></p>`;
    card.querySelectorAll("[data-li-luar-stage]").forEach((button) => {
      button.addEventListener("click", () => startStudentStage(button.dataset.liLuarStage));
    });
  }

  function startStudentStage(stage) {
    if (state.busy) return;
    const input = document.getElementById("liLuarSelfieInput");
    const msg = document.getElementById("liLuarMsg");
    if (stage === "KELUAR") {
      const tempatInput = document.getElementById("liLuarTempat");
      if (!tempatInput || !tempatInput.value.trim()) {
        if (msg) msg.textContent = "Sila isi nama tempat LI dahulu.";
        if (tempatInput) tempatInput.focus();
        return;
      }
    }
    if (!input) return;
    input.value = "";
    input.onchange = () => {
      const file = input.files && input.files[0];
      if (file) submitStudentStage(stage, file);
    };
    if (msg) msg.textContent = "Ambil selfie anda...";
    input.click();
  }

  async function submitStudentStage(stage, file) {
    const labels = { KELUAR: "Check Out", SAMPAI: "Sampai Tempat L.I.", MASUK: "Check In" };
    const msg = document.getElementById("liLuarMsg");
    const card = document.getElementById("liLuarStudentCard");
    const tempatInput = document.getElementById("liLuarTempat");
    const tempat = tempatInput ? tempatInput.value.trim() : "";
    state.busy = true;
    if (card) card.querySelectorAll("button").forEach((b) => { b.disabled = true; });
    if (msg) msg.textContent = "Memproses...";
    const actions = { KELUAR: "liLuarCheckOut", SAMPAI: "liLuarArrive", MASUK: "liLuarCheckIn" };
    try {
      if (msg) msg.textContent = "📍 Mendapatkan lokasi GPS... tunggu sebentar.";
      loading("Mendapatkan lokasi GPS...", "Tunggu sebentar. Pastikan Location dihidupkan.", "📍");
      const gps = await getGps();
      if (gps.accuracy > MAX_ACCURACY_M) {
        throw new Error(`Isyarat GPS lemah (ketepatan ${Math.round(gps.accuracy)} m). Sila ke kawasan terbuka dan cuba lagi.`);
      }
      if (stage !== "SAMPAI") {
        const jarak = distanceM(gps, ITU_POINT);
        if (jarak > RADIUS_M) {
          throw new Error(`Anda berada kira-kira ${jarak} m dari kawasan parking ITU. ${labels[stage]} hanya dibenarkan dalam ${RADIUS_M} m.`);
        }
      }
      if (msg) msg.textContent = "Menghantar selfie & lokasi... jangan tutup aplikasi.";
      loading("Menghantar selfie & lokasi...", "Jangan tutup aplikasi.", "📤");
      const compressed = await compressReturnSelfie(file);
      const payload = Object.assign(studentCreds(), {
        image_base64: compressed.base64,
        mime_type: compressed.mimeType,
        lat: gps.lat,
        lng: gps.lng,
        accuracy: gps.accuracy
      });
      if (stage === "KELUAR") payload.tempat_li = tempat;
      const result = await apiPost(actions[stage], payload);
      state.studentStatus = Object.assign({}, state.studentStatus || { eligible: true }, {
        eligible: true,
        open_log: result.open_log || null,
        tempat_li: stage === "KELUAR" ? tempat : (state.studentStatus && state.studentStatus.tempat_li) || tempat
      });
      paintStudentCard();
      stopLoading();
      popup(true, `${labels[stage]} berjaya direkod.`, labels[stage]);
    } catch (error) {
      stopLoading();
      if (msg) msg.textContent = (error && error.message) || "Gagal dihantar. Sila cuba lagi.";
      popup(false, (error && error.message) || "Gagal dihantar. Sila cuba lagi.", `${labels[stage]} Tidak Berjaya`);
      if (card) card.querySelectorAll("button").forEach((b) => { b.disabled = false; });
      loadStudentStatus(true);
    } finally {
      stopLoading();
      state.busy = false;
    }
  }

  // ---------------- Warden / HEP / Admin pemantauan ----------------
  function staffPayload() {
    const s = session();
    if (!s) return null;
    if (s.role === "admin") return Object.assign({ role: "admin" }, buildAdminCredentialPayloadV200());
    if (s.role === "warden") return buildTodayRecordsAccessPayload();
    return null;
  }

  function ensureWardenCard() {
    let card = document.getElementById("liLuarWardenCard");
    if (card) return card;
    const list = document.getElementById("wardenList");
    if (!list || !list.parentNode) return null;
    const panel = document.getElementById("warden");
    const roster = panel && panel.querySelector(".current-hostel-roster");
    card = document.createElement("section");
    card.id = "liLuarWardenCard";
    card.className = "li-luar-card";
    card.hidden = true;
    if (roster && roster.parentNode) {
      roster.parentNode.insertBefore(card, roster.nextSibling);
    } else {
      list.parentNode.insertBefore(card, list);
    }
    return card;
  }

  async function loadMonitoring(force) {
    if (state.monitoringLoading) return;
    if (!force && state.monitoring && Date.now() - state.monitoringAt < 60000) return;
    let payload;
    try { payload = staffPayload(); } catch (e) { return; }
    if (!payload) return;
    state.monitoringLoading = true;
    try {
      state.monitoring = await apiPost("getLiLuarMonitoring", payload);
      state.monitoringAt = Date.now();
    } catch (error) {
      state.monitoring = { error: (error && error.message) || "Gagal memuat data LI Luar." };
      state.monitoringAt = Date.now();
    } finally {
      state.monitoringLoading = false;
    }
    paintMonitoring();
  }

  function monitoringHtml(data) {
    if (!data) return `<p class="li-luar-small">Memuatkan...</p>`;
    if (data.error) return `<p class="li-luar-small">${esc(data.error)}</p>`;
    const roster = Array.isArray(data.roster) ? data.roster : [];
    if (!roster.length) return `<p class="li-luar-small">Tiada pelajar didaftarkan sebagai LI Luar.</p>`;
    const outCount = roster.filter((r) => r.di_luar).length;
    const rows = roster.map((r) => {
      const log = r.log_semasa || {};
      const status = r.di_luar
        ? (String(log.status).toUpperCase() === "SAMPAI_LI" ? "🏭 Di tempat LI" : "🚶 Di luar")
        : "🏠 Di asrama";
      const selfie = `${log.ada_selfie_keluar ? "✅" : "▫️"}${log.ada_selfie_sampai_li ? "✅" : "▫️"}${log.ada_selfie_masuk ? "✅" : "▫️"}`;
      return `<tr class="${r.lewat_tengah_malam ? "li-luar-row-late" : ""}">
        <td>${esc(r.nama)}<br><span class="li-luar-small">${esc(r.kelas)} • ${esc(r.tempat_li || log.tempat_li || "-")}</span></td>
        <td>${status}${r.lewat_tengah_malam ? "<br>⚠️ Lepas 12 malam" : ""}</td>
        <td class="li-luar-small">Keluar: ${esc(fmtTime(log.masa_keluar))} ${mapLink(log.peta_keluar, "📍")}<br>Sampai: ${esc(fmtTime(log.masa_sampai_li))} ${mapLink(log.peta_sampai_li, "📍")}<br>Masuk: ${esc(fmtTime(log.masa_masuk))} ${mapLink(log.peta_masuk, "📍")}</td>
        <td class="li-luar-small" title="Selfie keluar / sampai LI / masuk">${selfie}</td>
        <td>${r.di_luar ? `<button type="button" class="li-luar-mini" data-li-luar-close="${esc(r.student_id)}" data-li-luar-name="${esc(r.nama)}">Tutup</button>` : ""}</td>
      </tr>`;
    }).join("");
    return `
      <p class="li-luar-small">${roster.length} pelajar • ${outCount} di luar • kemas kini ${esc(fmtTime(data.generated_at))}</p>
      <div class="li-luar-scroll"><table class="li-luar-table">
        <thead><tr><th>Nama</th><th>Status</th><th>Masa (rekod terkini)</th><th>Selfie</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>`;
  }

  function bindMonitoring(card) {
    const refresh = card.querySelector("[data-li-luar-refresh]");
    if (refresh) refresh.addEventListener("click", () => loadMonitoring(true));
    card.querySelectorAll("[data-li-luar-close]").forEach((button) => {
      button.addEventListener("click", () => closeLog(button.dataset.liLuarClose, button.dataset.liLuarName));
    });
  }

  async function closeLog(studentId, name) {
    const note = typeof window.ituPrompt === "function"
      ? await window.ituPrompt(`TUTUP REKOD LI LUAR\nTutup rekod ${name || ""} (lupa Check In)?\nCatatan (pilihan):`, "Lupa Check In", { okText: "Tutup Rekod", tone: "red" })
      : window.prompt(`Tutup rekod LI Luar ${name || ""} (lupa Check In)?\nCatatan (pilihan):`, "Lupa Check In");
    if (note === null) return;
    try {
      await apiPost("closeLiLuarByWarden", Object.assign(staffPayload(), { student_id: studentId, catatan: note }));
      toast(true, "Rekod ditutup.");
    } catch (error) {
      toast(false, (error && error.message) || "Gagal menutup rekod.");
    }
    loadMonitoring(true);
  }

  function paintMonitoring() {
    const s = session();
    const notReady = Boolean(state.monitoring && state.monitoring.error && /unknown action/i.test(state.monitoring.error));
    const wardenCard = document.getElementById("liLuarWardenCard");
    if (wardenCard && notReady) wardenCard.hidden = true;
    if (wardenCard && s && s.role === "warden" && !notReady) {
      wardenCard.hidden = false;
      wardenCard.innerHTML = `
        <div class="li-luar-toolbar"><h3>🏭 Pemantauan LI Luar</h3>
          <button type="button" class="li-luar-mini" data-li-luar-refresh>Refresh</button></div>
        ${monitoringHtml(state.monitoring)}`;
      bindMonitoring(wardenCard);
    }
    const adminMon = document.getElementById("liLuarAdminMonitoring");
    if (adminMon && s && s.role === "admin") {
      adminMon.innerHTML = `
        <div class="li-luar-toolbar"><h3>🏭 Pemantauan LI Luar</h3>
          <button type="button" class="li-luar-mini" data-li-luar-refresh>Refresh</button></div>
        ${monitoringHtml(state.monitoring)}`;
      bindMonitoring(adminMon);
    }
  }

  // ---------------- Admin: daftar pelajar LI Luar ----------------
  function ensureAdminCard() {
    let card = document.getElementById("liLuarAdminCard");
    if (card) return card;
    const panel = document.getElementById("adminStudentPeoplePanel");
    if (!panel) return null;
    card = document.createElement("section");
    card.id = "liLuarAdminCard";
    card.className = "li-luar-card";
    card.innerHTML = `
      <details id="liLuarAdminDetails">
        <summary><strong>🏭 Pelajar LI Luar (guna asrama ITU)</strong> — tetapkan nama &amp; pantau</summary>
        <div id="liLuarAdminMonitoring" style="margin-top:10px"></div>
        <h3 style="margin-top:14px">Senarai Pelajar</h3>
        <p class="li-luar-small">Tandakan pelajar ITU yang menjalani LI di luar tetapi masih tinggal di asrama.</p>
        <input type="search" class="li-luar-input" id="liLuarAdminSearch" placeholder="Cari nama / kelas">
        <div id="liLuarAdminList" style="margin-top:8px"></div>
      </details>`;
    panel.insertBefore(card, panel.firstChild);
    card.querySelector("#liLuarAdminDetails").addEventListener("toggle", (event) => {
      if (event.target.open) {
        loadAdminStudents(false);
        loadMonitoring(false);
      }
    });
    card.querySelector("#liLuarAdminSearch").addEventListener("input", paintAdminList);
    return card;
  }

  async function loadAdminStudents(force) {
    if (state.adminLoading || (!force && state.adminStudents)) { paintAdminList(); return; }
    state.adminLoading = true;
    try {
      state.adminStudents = await apiPost("getLiLuarAdminStudents", buildAdminCredentialPayloadV200());
    } catch (error) {
      state.adminStudents = { error: (error && error.message) || "Gagal memuat senarai pelajar." };
    } finally {
      state.adminLoading = false;
    }
    paintAdminList();
  }

  function paintAdminList() {
    const box = document.getElementById("liLuarAdminList");
    if (!box) return;
    const data = state.adminStudents;
    if (!data) { box.innerHTML = `<p class="li-luar-small">Memuatkan...</p>`; return; }
    if (data.error) { box.innerHTML = `<p class="li-luar-small">${esc(data.error)}</p>`; return; }
    const searchEl = document.getElementById("liLuarAdminSearch");
    const q = String(searchEl && searchEl.value || "").trim().toLowerCase();
    const rows = data.filter((r) => !q || `${r.nama} ${r.kelas}`.toLowerCase().includes(q));
    box.innerHTML = rows.length ? `<div class="li-luar-scroll"><table class="li-luar-table">
      <thead><tr><th>LI Luar</th><th>Nama</th><th>Kelas</th><th>Tempat LI</th></tr></thead>
      <tbody>${rows.map((r) => `<tr>
        <td><input type="checkbox" data-li-luar-toggle="${esc(r.student_id)}" ${r.li_luar_aktif ? "checked" : ""} aria-label="LI Luar ${esc(r.nama)}"></td>
        <td>${esc(r.nama)}</td><td>${esc(r.kelas)}</td><td class="li-luar-small">${esc(r.li_luar_tempat || "-")}</td>
      </tr>`).join("")}</tbody></table></div>` : `<p class="li-luar-small">Tiada padanan.</p>`;
    box.querySelectorAll("[data-li-luar-toggle]").forEach((checkbox) => {
      checkbox.addEventListener("change", () => toggleStudent(checkbox));
    });
  }

  async function toggleStudent(checkbox) {
    const studentId = checkbox.dataset.liLuarToggle;
    const aktif = checkbox.checked;
    checkbox.disabled = true;
    try {
      await apiPost("setLiLuarStudent", Object.assign(buildAdminCredentialPayloadV200(), { student_id: studentId, aktif }));
      const row = Array.isArray(state.adminStudents) && state.adminStudents.find((r) => r.student_id === studentId);
      if (row) row.li_luar_aktif = aktif;
      toast(true, aktif ? "Pelajar didaftarkan sebagai LI Luar." : "Pelajar dikeluarkan daripada LI Luar.");
      loadMonitoring(true);
    } catch (error) {
      checkbox.checked = !aktif;
      toast(false, (error && error.message) || "Gagal mengemas kini.");
    } finally {
      checkbox.disabled = false;
    }
  }

  // ---------------- Bungkus fungsi render asal ----------------
  function wrap(name, after) {
    const original = window[name];
    if (typeof original !== "function") return;
    window[name] = function () {
      const result = original.apply(this, arguments);
      try { after(); } catch (error) { /* modul LI Luar tidak boleh mengganggu UI asal */ }
      return result;
    };
  }

  function afterStudentRender() {
    const s = session();
    if (!s || s.role !== "student" || !live()) {
      const card = document.getElementById("liLuarStudentCard");
      if (card) card.hidden = true;
      return;
    }
    ensureStudentCard();
    const creds = studentCreds();
    if (state.studentKey !== `${creds.student_id}|${creds.no_matrik}`) state.studentStatus = null;
    if (state.studentStatus) paintStudentCard(); else loadStudentStatus(false);
  }

  function afterWardenRender() {
    const s = session();
    const card = ensureWardenCard();
    if (!card) return;
    if (!s || s.role !== "warden" || !live()) { card.hidden = true; return; }
    paintMonitoring();
    loadMonitoring(false);
  }

  function afterAdminRender() {
    const s = session();
    if (!s || s.role !== "admin" || !live()) return;
    ensureAdminCard();
  }

  injectStyle();
  wrap("renderStudent", afterStudentRender);
  wrap("renderWarden", afterWardenRender);
  wrap("renderAdminStudentsV200", afterAdminRender);
})();
