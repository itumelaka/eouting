// eOuting ITU — Modul Laporan Admin (14 Dis 2026).
// 1) CSV bulanan ambil data penuh dari server (bukan senarai hari ini sahaja).
// 2) Rekod Master: muat turun ikut tapisan.
// 3) Statistik: cetak / PDF.
// 4-6) Tab "Laporan": Pelajar Lewat, LI Luar, Sekatan — cetak/PDF + CSV.
// Keselamatan: CSV dilindungi formula injection, BOM UTF-8, semua HTML di-escape,
// endpoint baca sahaja dengan kelayakan Admin. Tidak mengubah logik app.js.
(function () {
  "use strict";

  const MONTHS = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"];
  const state = { late: null, li: null, sekatan: null, busy: {} };

  const esc = (value) => String(value === undefined || value === null ? "" : value).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  function session() {
    try { return typeof currentSession !== "undefined" ? currentSession : null; } catch (e) { return null; }
  }
  function live() {
    try { return typeof isLiveMode !== "undefined" && isLiveMode; } catch (e) { return false; }
  }
  function isAdmin() { const s = session(); return Boolean(s && s.role === "admin" && live()); }
  function adminPayload() {
    return typeof buildAdminCredentialPayloadV200 === "function" ? buildAdminCredentialPayloadV200() : {};
  }
  function toast(ok, message) {
    try { if (ok) showSuccess(message, "Laporan"); else showError(message, "Laporan"); } catch (e) { /* abaikan */ }
  }
  function klParts() {
    const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kuala_Lumpur", year: "numeric", month: "2-digit", day: "2-digit" })
      .formatToParts(new Date()).reduce((acc, x) => { acc[x.type] = x.value; return acc; }, {});
    return { year: Number(p.year), month: Number(p.month), day: p.day, key: `${p.year}-${p.month}-${p.day}` };
  }
  function fmtDate(key) {
    const m = String(key || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? `${m[3]}/${m[2]}/${m[1]}` : (key || "-");
  }
  function fmtDateTime(text) {
    const m = String(text || "").match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
    return m ? `${m[3]}/${m[2]} ${m[4]}:${m[5]}` : (text || "-");
  }
  function minutesText(n) {
    if (n === null || n === undefined || n === "") return "-";
    const v = Number(n);
    if (!isFinite(v)) return "-";
    const h = Math.floor(v / 60);
    return h ? `${h} j ${v % 60} m` : `${v} m`;
  }

  // ---------------- Siapa lulus / tolak ----------------
  const APPROVED_STATUSES = ["DILULUSKAN_WARDEN", "KELUAR", "SELESAI"];
  function approverText(status, by, role) {
    const name = String(by || "").trim();
    if (!name) return "";
    if (name === "AUTO_CONFIG_V2") return "Lulus automatik";
    const who = `${role === "HEP" ? "HEP" : "Warden"} ${name}`;
    const code = String(status || "").trim().toUpperCase();
    if (code === "DITOLAK_WARDEN") return `Ditolak oleh ${who}`;
    if (APPROVED_STATUSES.indexOf(code) !== -1) return `Diluluskan oleh ${who}`;
    return "";
  }

  // Jejak Pergerakan: tambah nama pelulus pada lajur Status.
  function wrapTraceReport() {
    const original = window.renderAdminTraceReport;
    if (typeof original !== "function" || original.__laporan) return;
    const patched = function (data) {
      let next = data;
      try {
        if (data && Array.isArray(data.records)) {
          next = Object.assign({}, data, {
            records: data.records.map((r) => {
              const extra = approverText(r.status, r.lulus_oleh, r.lulus_peranan);
              return extra ? Object.assign({}, r, { status: `${r.status} — ${extra}` }) : r;
            })
          });
        }
      } catch (e) { next = data; }
      return original.call(this, next);
    };
    patched.__laporan = true;
    window.renderAdminTraceReport = patched;
  }

  // Rekod Master: tambah nama pelulus di bawah status.
  function decorateMasterTable() {
    const body = document.getElementById("adminMasterBody");
    let records = [];
    try { records = (adminMasterV210 && adminMasterV210.records) || []; } catch (e) { records = []; }
    if (!body || !records.length) return;
    const rows = Array.from(body.querySelectorAll("tr:not(.admin-master-details)"));
    rows.forEach((tr, i) => {
      const rec = records[i];
      const cell = tr.children[6];
      if (!rec || !cell || cell.querySelector(".laporan-approver")) return;
      const extra = approverText(rec.status, rec.warden_approve_by, rec.warden_approve_role);
      if (!extra) return;
      const small = document.createElement("small");
      small.className = "laporan-approver";
      small.style.display = "block";
      small.style.color = "#2e7d32";
      small.textContent = extra;
      cell.appendChild(small);
    });
  }

  // ---------------- Keselamatan CSV ----------------
  function safeCsv(value) {
    let text = value === null || value === undefined ? "" : String(value);
    if (/^[=+\-@\t\r]/.test(text)) text = "'" + text; // halang formula injection Excel/Sheets
    return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  }
  function downloadCsv(columns, rows, filename) {
    const header = columns.map((c) => safeCsv(c.label)).join(",");
    const body = rows.map((row) => columns.map((c) => safeCsv(typeof c.get === "function" ? c.get(row) : row[c.key])).join(","));
    const csv = "﻿" + [header].concat(body).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename.replace(/[^A-Za-z0-9._-]/g, "_");
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  // Keraskan fungsi CSV sedia ada (formula injection + BOM).
  function hardenLegacyCsv() {
    if (typeof window.csvEscapeV15 === "function") {
      window.csvEscapeV15 = safeCsv;
    }
    if (typeof window.downloadCsvV15 === "function") {
      window.downloadCsvV15 = function (csv, filename) {
        const text = String(csv || "");
        const blob = new Blob([text.charAt(0) === "﻿" ? text : "﻿" + text], { type: "text/csv;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = String(filename || "eouting.csv").replace(/[^A-Za-z0-9._-]/g, "_");
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
      };
    }
  }

  // ---------------- Cetak ----------------
  const PRINT_CSS = `
    *{box-sizing:border-box}body{font-family:Arial,Helvetica,sans-serif;color:#1b2b1b;margin:24px;font-size:12px}
    h1{font-size:18px;margin:0 0 4px}h2{font-size:14px;margin:18px 0 6px;border-bottom:2px solid #2e7d32;padding-bottom:3px}
    .meta{color:#555;margin:0 0 12px}table{width:100%;border-collapse:collapse;margin-top:6px}
    th,td{border:1px solid #c9d6c9;padding:5px 6px;text-align:left;vertical-align:top}
    th{background:#e8f5e9}tr{page-break-inside:avoid}.muted{color:#777}
    .cards{display:flex;flex-wrap:wrap;gap:8px}.cards>*{border:1px solid #c9d6c9;border-radius:8px;padding:8px 10px;min-width:120px}
    button,select,input,.stats-filter-card,.admin-report-actions,[data-no-print]{display:none!important}
    @page{size:A4;margin:12mm}`;

  function openPrint(title, bodyHtml) {
    const win = window.open("", "_blank", "noopener=no");
    if (!win) { toast(false, "Pop-up disekat. Benarkan pop-up untuk eOuting dan cuba lagi."); return; }
    const p = klParts();
    win.document.open();
    win.document.write(`<!DOCTYPE html><html lang="ms"><head><meta charset="utf-8"><title>${esc(title)}</title>
      <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:">
      <style>${PRINT_CSS}</style></head><body>
      <h1>${esc(title)}</h1><p class="meta">Institut Teknologi Unggas • eOuting ITU • Dicetak ${esc(fmtDate(p.key))}</p>
      ${bodyHtml}</body></html>`);
    win.document.close();
    setTimeout(() => { try { win.focus(); win.print(); } catch (e) { /* abaikan */ } }, 300);
  }

  // ---------------- #1 CSV bulanan dari server ----------------
  const EXPORT_COLUMNS = [
    { key: "request_id", label: "ID Permohonan" }, { key: "tarikh", label: "Tarikh" },
    { key: "jenis_permohonan", label: "Jenis" }, { key: "no_matrik", label: "No Matrik" },
    { key: "nama", label: "Nama" }, { key: "kelas", label: "Kelas" }, { key: "tujuan", label: "Tujuan" },
    { key: "lokasi", label: "Lokasi" }, { key: "status", label: "Status" }, { key: "masa_mohon", label: "Masa Mohon" },
    { key: "masa_approve", label: "Masa Lulus" }, { key: "diluluskan_oleh", label: "Diluluskan / Ditolak Oleh" },
    { key: "peranan_pelulus", label: "Peranan Pelulus" },
    { key: "masa_keluar", label: "Masa Keluar" }, { key: "masa_masuk", label: "Masa Masuk" },
    { key: "tarikh_balik", label: "Tarikh Balik" }, { key: "masa_balik_dijangka", label: "Masa Balik Dijangka" },
    { key: "lewat", label: "Lewat" }, { key: "tempoh", label: "Tempoh" }
  ];

  async function exportFromServer(filters, filename, button) {
    if (state.busy.export) return;
    state.busy.export = true;
    const original = button ? button.textContent : "";
    if (button) { button.disabled = true; button.textContent = "Menyediakan..."; }
    try {
      const result = await apiPost("exportAdminRecords", Object.assign(adminPayload(), filters));
      const rows = result && Array.isArray(result.records) ? result.records : [];
      if (!rows.length) { toast(false, "Tiada rekod untuk dimuat turun."); return; }
      downloadCsv(EXPORT_COLUMNS, rows, filename);
      toast(true, `${rows.length} rekod dimuat turun.` + (result.truncated ? ` (dihadkan daripada ${result.total})` : ""));
    } catch (error) {
      toast(false, (error && error.message) || "Gagal memuat turun laporan.");
    } finally {
      state.busy.export = false;
      if (button) { button.disabled = false; button.textContent = original; }
    }
  }

  function patchMonthlyExport() {
    const original = window.exportRecordsCsvV15;
    if (typeof original !== "function") return;
    if (original.__laporan) { rebindMonthButton(original); return; }
    const patched = function (scope) {
      if (scope !== "month") return original.apply(this, arguments);
      const p = klParts();
      const button = document.getElementById("exportMonthCsvButton");
      exportFromServer({ month: p.month, year: p.year },
        `eouting-bulanan-${p.year}-${String(p.month).padStart(2, "0")}.csv`, button);
      return undefined;
    };
    patched.__laporan = true;
    window.exportRecordsCsvV15 = patched;
    rebindMonthButton(patched);
  }

  // Butang bulanan lama memanggil fungsi asal secara terus; ganti pendengarnya.
  function rebindMonthButton(patched) {
    const monthButton = document.getElementById("exportMonthCsvButton");
    if (monthButton && !monthButton.dataset.laporan) {
      const clone = monthButton.cloneNode(true);
      clone.dataset.laporan = "1";
      clone.addEventListener("click", () => patched("month"));
      monthButton.replaceWith(clone);
    }
  }

  // ---------------- #2 Rekod Master: muat turun ikut tapisan ----------------
  function ensureMasterExportButton() {
    const actions = document.getElementById("adminReportActions");
    if (!actions || document.getElementById("laporanMasterExport")) return;
    const button = document.createElement("button");
    button.id = "laporanMasterExport";
    button.type = "button";
    button.className = "secondary-action admin-report-button";
    button.textContent = "Muat Turun Ikut Tapisan";
    button.addEventListener("click", () => {
      const val = (id) => { const el = document.getElementById(id); return el ? String(el.value || "").trim() : ""; };
      const filters = {
        search: val("adminMasterSearch").slice(0, 100), month: val("adminMasterMonth"), year: val("adminMasterYear"),
        kelas: val("adminMasterClass"), jenis_permohonan: val("adminMasterType"), status: val("adminMasterStatus")
      };
      const tag = [filters.year, filters.month, filters.kelas, filters.jenis_permohonan, filters.status].filter(Boolean).join("-") || "semua";
      exportFromServer(filters, `eouting-rekod-${tag}.csv`, button);
    });
    actions.appendChild(button);
  }

  // ---------------- #3 Statistik: cetak ----------------
  function ensureStatsPrintButton() {
    const actions = document.querySelector("#adminStatisticsPanel .stats-filter-actions");
    if (!actions || document.getElementById("laporanStatsPrint")) return;
    const button = document.createElement("button");
    button.id = "laporanStatsPrint";
    button.type = "button";
    button.className = "secondary-action";
    button.textContent = "Cetak / PDF";
    button.addEventListener("click", printStatistics);
    actions.appendChild(button);
  }

  function textOf(el) { return el ? el.textContent.replace(/\s+/g, " ").trim() : ""; }

  function printStatistics() {
    const panel = document.getElementById("adminStatisticsPanel");
    if (!panel) return;
    const monthSel = document.getElementById("statsMonthSelect");
    const yearSel = document.getElementById("statsYearSelect");
    const classSel = document.getElementById("statsClassSelect");
    const bulan = monthSel && monthSel.selectedOptions[0] ? monthSel.selectedOptions[0].textContent : "";
    const kelas = classSel && classSel.value ? classSel.value : "Semua kelas";
    const cards = Array.from(panel.querySelectorAll("#statsSummary .summary-card")).map((card) => {
      const label = textOf(card.querySelector("span"));
      const value = textOf(card.querySelector("strong"));
      return `<div><div class="muted">${esc(label)}</div><strong style="font-size:16px">${esc(value)}</strong></div>`;
    }).join("");
    const section = (title, id) => {
      const box = document.getElementById(id);
      if (!box) return "";
      const items = Array.from(box.children).map((child) => `<li>${esc(textOf(child))}</li>`).join("");
      return `<h2>${esc(title)}</h2>${items ? `<ul>${items}</ul>` : `<p class="muted">Tiada data.</p>`}`;
    };
    openPrint(`Statistik Outing — ${bulan} ${yearSel ? yearSel.value : ""}`.trim(),
      `<p class="meta">Kelas: ${esc(kelas)}</p><div class="cards">${cards || '<p class="muted">Jana statistik dahulu.</p>'}</div>
      ${section("Statistik Individu Pelajar", "statsLeaderboard")}
      ${section("Ringkasan Mengikut Kelas", "statsClassSummary")}
      ${section("Ringkasan Mengikut Jenis Outing", "statsTypeSummary")}
      ${section("Pecahan Status", "statsStatusSummary")}`);
  }

  // ---------------- Tab Laporan ----------------
  function injectStyle() {
    if (document.getElementById("laporanStyle")) return;
    const style = document.createElement("style");
    style.id = "laporanStyle";
    style.textContent = `
      .laporan-card{margin:0 0 16px;padding:16px;border-radius:18px;background:rgba(255,255,255,.92);
        border:1px solid #cfe0cf;box-shadow:0 6px 18px rgba(0,0,0,.05)}
      .laporan-card h3{margin:0 0 4px}
      .laporan-small{font-size:.82rem;color:#666}
      .laporan-filters{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;margin:10px 0}
      .laporan-filters label{display:flex;flex-direction:column;font-size:.8rem;font-weight:600;color:#444;gap:4px}
      .laporan-filters input,.laporan-filters select{padding:8px;border:1px solid #c8d6c9;border-radius:10px;font-size:.95rem;min-width:120px}
      .laporan-btn{padding:9px 14px;border-radius:10px;border:1px solid #2e7d32;background:#fff;color:#2e7d32;font-weight:700;cursor:pointer}
      .laporan-btn.primary{background:#2e7d32;color:#fff}
      .laporan-btn[disabled]{opacity:.55;cursor:wait}
      .laporan-scroll{overflow-x:auto;max-height:460px;overflow-y:auto}
      .laporan-table{width:100%;border-collapse:collapse;font-size:.88rem;margin-top:8px}
      .laporan-table th,.laporan-table td{padding:7px 6px;border-bottom:1px solid #e3e9e3;text-align:left;vertical-align:top}
      .laporan-table th{position:sticky;top:0;background:#f1f8f1}
      .laporan-bad{color:#b71c1c;font-weight:700}
      .laporan-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
    `;
    document.head.appendChild(style);
  }

  function ensureTab() {
    const nav = document.querySelector(".admin-subnav");
    const statsPanel = document.getElementById("adminStatisticsPanel");
    if (!nav || !statsPanel || document.getElementById("adminLaporanTab")) return;
    const tab = document.createElement("button");
    tab.className = "admin-subtab";
    tab.id = "adminLaporanTab";
    tab.type = "button";
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", "false");
    tab.setAttribute("aria-controls", "adminLaporanPanel");
    tab.textContent = "Laporan";
    const statsTab = document.getElementById("adminStatisticsButton");
    if (statsTab && statsTab.parentNode === nav) nav.insertBefore(tab, statsTab.nextSibling); else nav.appendChild(tab);

    const panel = document.createElement("section");
    panel.className = "admin-subpanel";
    panel.id = "adminLaporanPanel";
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", "adminLaporanTab");
    panel.hidden = true;
    panel.innerHTML = buildPanelHtml();
    statsPanel.parentNode.insertBefore(panel, statsPanel.nextSibling);
    bindPanel(panel);
    tab.addEventListener("click", showLaporanTab);
  }

  function showLaporanTab() {
    document.querySelectorAll(".admin-subnav .admin-subtab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
      const controlled = t.getAttribute("aria-controls");
      const target = controlled ? document.getElementById(controlled) : null;
      if (target) target.hidden = true; // hanya panel utama tab, bukan sub-panel dalaman
    });
    const tab = document.getElementById("adminLaporanTab");
    const panel = document.getElementById("adminLaporanPanel");
    if (tab) { tab.classList.add("active"); tab.setAttribute("aria-selected", "true"); }
    if (panel) panel.hidden = false;
    fillClassOptions();
  }

  function hideLaporanTab() {
    const tab = document.getElementById("adminLaporanTab");
    const panel = document.getElementById("adminLaporanPanel");
    if (tab) { tab.classList.remove("active"); tab.setAttribute("aria-selected", "false"); }
    if (panel) panel.hidden = true;
  }

  function monthOptions(selected) {
    return MONTHS.map((m, i) => `<option value="${i + 1}" ${i + 1 === selected ? "selected" : ""}>${m}</option>`).join("");
  }

  function buildPanelHtml() {
    const p = klParts();
    const first = `${p.year}-${String(p.month).padStart(2, "0")}-01`;
    return `
      <div class="admin-section-toolbar"><div><h3>Laporan</h3>
        <p>Laporan baca sahaja. Boleh dicetak / disimpan PDF atau dimuat turun CSV (Excel).</p></div></div>

      <section class="laporan-card" id="laporanLate">
        <h3>⏰ Pelajar Lewat</h3>
        <p class="laporan-small">Senarai pelajar yang lewat pulang mengikut bulan — asas tindakan / Sekatan.</p>
        <div class="laporan-filters">
          <label>Bulan<select data-f="month">${monthOptions(p.month)}</select></label>
          <label>Tahun<input data-f="year" type="number" min="2000" max="2200" value="${p.year}"></label>
          <label>Kelas<select data-f="kelas" class="laporan-kelas"><option value="">Semua</option></select></label>
          <button type="button" class="laporan-btn primary" data-act="late-run">Jana</button>
        </div>
        <div data-out></div>
      </section>

      <section class="laporan-card" id="laporanLi">
        <h3>🏭 LI Luar</h3>
        <p class="laporan-small">Rekod Check Out / Sampai LI / Check In pelajar LI Luar. Selfie ditunjuk sebagai ✅ / ▫️ sahaja.</p>
        <div class="laporan-filters">
          <label>Tarikh mula<input data-f="start" type="date" value="${first}"></label>
          <label>Tarikh akhir<input data-f="end" type="date" value="${p.key}"></label>
          <button type="button" class="laporan-btn primary" data-act="li-run">Jana</button>
        </div>
        <div data-out></div>
      </section>

      <section class="laporan-card" id="laporanSekatan">
        <h3>⛔ Sekatan</h3>
        <p class="laporan-small">Rekod sekatan pelajar yang bertindih dengan julat tarikh.</p>
        <div class="laporan-filters">
          <label>Tarikh mula<input data-f="start" type="date" value="${first}"></label>
          <label>Tarikh akhir<input data-f="end" type="date" value="${p.key}"></label>
          <button type="button" class="laporan-btn primary" data-act="sekatan-run">Jana</button>
        </div>
        <div data-out></div>
      </section>`;
  }

  function fillClassOptions() {
    const source = document.getElementById("adminMasterClass") || document.getElementById("statsClassSelect");
    document.querySelectorAll(".laporan-kelas").forEach((sel) => {
      if (sel.options.length > 1 || !source) return;
      const values = Array.from(source.options).map((o) => o.value).filter(Boolean);
      sel.innerHTML = `<option value="">Semua</option>` + values.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join("");
    });
  }

  function filtersOf(card) {
    const out = {};
    card.querySelectorAll("[data-f]").forEach((el) => { out[el.dataset.f] = String(el.value || "").trim(); });
    return out;
  }

  function bindPanel(panel) {
    panel.addEventListener("click", (event) => {
      const button = event.target.closest("[data-act]");
      if (!button) return;
      const act = button.dataset.act;
      if (act === "late-run") runLate(button);
      if (act === "late-csv") csvLate();
      if (act === "late-print") printLate();
      if (act === "li-run") runLi(button);
      if (act === "li-csv") csvLi();
      if (act === "li-print") printLi();
      if (act === "sekatan-run") runSekatan(button);
      if (act === "sekatan-csv") csvSekatan();
      if (act === "sekatan-print") printSekatan();
    });
  }

  async function withBusy(key, button, fn) {
    if (state.busy[key]) return;
    state.busy[key] = true;
    const original = button.textContent;
    button.disabled = true;
    button.textContent = "Memuatkan...";
    try { await fn(); } catch (error) {
      toast(false, (error && error.message) || "Gagal menjana laporan.");
    } finally {
      state.busy[key] = false;
      button.disabled = false;
      button.textContent = original;
    }
  }

  const actionsHtml = (prefix) => `<div class="laporan-actions" data-no-print>
    <button type="button" class="laporan-btn" data-act="${prefix}-print">🖨️ Cetak / PDF</button>
    <button type="button" class="laporan-btn" data-act="${prefix}-csv">⬇️ CSV (Excel)</button></div>`;

  // ---- Pelajar Lewat ----
  function lateTable(data, forPrint) {
    const list = data.students || [];
    if (!list.length) return `<p class="laporan-small">Tiada pelajar lewat untuk tempoh ini. 👍</p>`;
    const rows = list.map((s, i) => `<tr><td>${i + 1}</td><td>${esc(s.nama)}</td><td>${esc(s.kelas)}</td>
      <td class="laporan-bad">${esc(s.kali)}</td><td>${esc(minutesText(s.jumlah_minit))}</td><td>${s.belum_masuk ? esc(s.belum_masuk) : "-"}</td>
      <td class="laporan-small">${s.rekod.map((r) => `${esc(fmtDate(r.tarikh))} • ${esc(r.jenis_permohonan)} • dijangka ${esc(fmtDateTime(r.dijangka))} • masuk ${esc(fmtDateTime(r.masa_masuk))} (${esc(minutesText(r.minit_lewat))})${approverText(r.status, r.lulus_oleh, r.lulus_peranan) ? " • " + esc(approverText(r.status, r.lulus_oleh, r.lulus_peranan)) : ""}`).join("<br>")}</td></tr>`).join("");
    return `${forPrint ? "" : `<p class="laporan-small">${list.length} pelajar • dijana ${esc(fmtDateTime(data.generated_at))}</p>`}
      <div class="${forPrint ? "" : "laporan-scroll"}"><table class="laporan-table"><thead><tr><th>#</th><th>Nama</th><th>Kelas</th>
      <th>Kali Lewat</th><th>Jumlah Lewat</th><th>Belum Masuk</th><th>Butiran</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  async function runLate(button) {
    const card = document.getElementById("laporanLate");
    const f = filtersOf(card);
    await withBusy("late", button, async () => {
      state.late = await apiPost("getAdminLateReport", Object.assign(adminPayload(), { month: f.month, year: f.year, kelas: f.kelas }));
      card.querySelector("[data-out]").innerHTML = lateTable(state.late, false) + actionsHtml("late");
    });
  }
  function lateTitle() {
    const d = state.late;
    return `Laporan Pelajar Lewat — ${MONTHS[(d.month || 1) - 1]} ${d.year}${d.kelas ? " (" + d.kelas + ")" : ""}`;
  }
  function printLate() { if (state.late) openPrint(lateTitle(), lateTable(state.late, true)); }
  function csvLate() {
    if (!state.late) return;
    const rows = [];
    (state.late.students || []).forEach((s) => s.rekod.forEach((r) => rows.push(Object.assign({}, r, {
      nama: s.nama, kelas: s.kelas, no_matrik: s.no_matrik, kali: s.kali
    }))));
    downloadCsv([
      { key: "nama", label: "Nama" }, { key: "no_matrik", label: "No Matrik" }, { key: "kelas", label: "Kelas" },
      { key: "kali", label: "Jumlah Kali Lewat (bulan)" }, { key: "tarikh", label: "Tarikh" },
      { key: "jenis_permohonan", label: "Jenis" }, { key: "dijangka", label: "Masa Pulang Dijangka" },
      { key: "masa_masuk", label: "Masa Masuk" }, { key: "minit_lewat", label: "Minit Lewat" }, { key: "status", label: "Status" },
      { key: "lulus_oleh", label: "Diluluskan Oleh" }, { key: "lulus_peranan", label: "Peranan Pelulus" }
    ], rows, `eouting-lewat-${state.late.year}-${String(state.late.month).padStart(2, "0")}.csv`);
  }

  // ---- LI Luar ----
  function liHtml(data, forPrint) {
    const ring = data.ringkasan || [];
    const det = data.butiran || [];
    if (!ring.length) return `<p class="laporan-small">Tiada rekod LI Luar untuk julat ini.</p>`;
    const sumRows = ring.map((s, i) => `<tr><td>${i + 1}</td><td>${esc(s.nama)}</td><td>${esc(s.kelas)}</td><td>${esc(s.tempat_li || "-")}</td>
      <td>${esc(s.hari_keluar)}</td><td>${esc(s.sampai_li)}</td><td>${esc(s.masuk)}</td>
      <td class="${s.ditutup_warden ? "laporan-bad" : ""}">${esc(s.ditutup_warden)}</td>
      <td class="${s.lepas_tengah_malam ? "laporan-bad" : ""}">${esc(s.lepas_tengah_malam)}</td></tr>`).join("");
    const tick = (v) => (v ? "✅" : "▫️");
    const link = (url) => (url && /^https:\/\/maps\.google\.com\/\?q=-?[\d.]+,-?[\d.]+$/.test(url)
      ? (forPrint ? "📍" : `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">📍</a>`) : "");
    const detRows = det.map((r) => `<tr><td>${esc(fmtDate(r.tarikh))}</td><td>${esc(r.nama)}</td><td>${esc(r.tempat_li || "-")}</td>
      <td>${esc(fmtDateTime(r.masa_keluar))} ${tick(r.ada_selfie_keluar)} ${link(r.peta_keluar)}</td>
      <td>${esc(fmtDateTime(r.masa_sampai_li))} ${r.masa_sampai_li ? tick(r.ada_selfie_sampai_li) : ""} ${link(r.peta_sampai_li)}</td>
      <td>${esc(fmtDateTime(r.masa_masuk))} ${r.masa_masuk ? tick(r.ada_selfie_masuk) : ""} ${link(r.peta_masuk)}</td>
      <td class="laporan-small">${esc(r.status)}${r.ditutup_oleh ? "<br>" + esc(r.ditutup_oleh) : ""}</td></tr>`).join("");
    return `${forPrint ? "" : `<p class="laporan-small">${ring.length} pelajar • ${det.length} rekod${data.truncated ? " (dihadkan)" : ""}</p>`}
      <h4>Ringkasan</h4><div class="${forPrint ? "" : "laporan-scroll"}"><table class="laporan-table"><thead><tr><th>#</th><th>Nama</th><th>Kelas</th>
      <th>Tempat LI</th><th>Hari Keluar</th><th>Sampai LI</th><th>Check In</th><th>Ditutup Warden</th><th>Lepas 12 Malam</th></tr></thead>
      <tbody>${sumRows}</tbody></table></div>
      <h4>Butiran Harian</h4><div class="${forPrint ? "" : "laporan-scroll"}"><table class="laporan-table"><thead><tr><th>Tarikh</th><th>Nama</th>
      <th>Tempat LI</th><th>Keluar</th><th>Sampai LI</th><th>Masuk</th><th>Status</th></tr></thead><tbody>${detRows}</tbody></table></div>`;
  }

  async function runLi(button) {
    const card = document.getElementById("laporanLi");
    const f = filtersOf(card);
    if (!f.start || !f.end || f.end < f.start) { toast(false, "Semak julat tarikh."); return; }
    await withBusy("li", button, async () => {
      state.li = await apiPost("getLiLuarReport", Object.assign({ role: "admin" }, adminPayload(), { start: f.start, end: f.end }));
      card.querySelector("[data-out]").innerHTML = liHtml(state.li, false) + actionsHtml("li");
    });
  }
  function printLi() {
    if (!state.li) return;
    openPrint(`Laporan LI Luar — ${fmtDate(state.li.start)} hingga ${fmtDate(state.li.end)}`, liHtml(state.li, true));
  }
  function csvLi() {
    if (!state.li) return;
    const yes = (v) => (v ? "Ya" : "Tidak");
    downloadCsv([
      { key: "tarikh", label: "Tarikh" }, { key: "nama", label: "Nama" }, { key: "kelas", label: "Kelas" },
      { key: "tempat_li", label: "Tempat LI" }, { key: "status", label: "Status" },
      { key: "masa_keluar", label: "Masa Keluar" }, { get: (r) => yes(r.ada_selfie_keluar), label: "Selfie Keluar" },
      { key: "peta_keluar", label: "Lokasi Keluar" },
      { key: "masa_sampai_li", label: "Masa Sampai LI" }, { get: (r) => yes(r.ada_selfie_sampai_li), label: "Selfie Sampai LI" },
      { key: "peta_sampai_li", label: "Lokasi Sampai LI" },
      { key: "masa_masuk", label: "Masa Masuk" }, { get: (r) => yes(r.ada_selfie_masuk), label: "Selfie Masuk" },
      { key: "peta_masuk", label: "Lokasi Masuk" }, { key: "ditutup_oleh", label: "Ditutup Oleh" }, { key: "catatan", label: "Catatan" }
    ], state.li.butiran || [], `eouting-li-luar-${state.li.start}-${state.li.end}.csv`);
  }

  // ---- Sekatan ----
  function sekatanFiltered() {
    const card = document.getElementById("laporanSekatan");
    const f = filtersOf(card);
    const list = (state.sekatan && state.sekatan.sekatan) || [];
    return {
      f: f,
      rows: list.filter((r) => (!f.end || !r.tarikh_mula || r.tarikh_mula <= f.end) && (!f.start || !r.tarikh_tamat || r.tarikh_tamat >= f.start))
    };
  }
  function keadaanText(k) {
    return k === "AKTIF" ? "Aktif" : k === "AKAN_DATANG" ? "Akan datang" : k === "DITAMATKAN_AWAL" ? "Ditamatkan awal" : "Tamat";
  }
  function sekatanTable(rows) {
    if (!rows.length) return `<p class="laporan-small">Tiada rekod sekatan dalam julat ini.</p>`;
    return `<table class="laporan-table"><thead><tr><th>#</th><th>Nama</th><th>Kelas</th><th>Tempoh</th><th>Jenis Disekat</th>
      <th>Sebab</th><th>Oleh</th><th>Status</th></tr></thead><tbody>${rows.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.nama)}</td>
      <td>${esc(r.kelas)}</td><td>${esc(fmtDate(r.tarikh_mula))} – ${esc(fmtDate(r.tarikh_tamat))}</td>
      <td>${esc(r.jenis_disekat_label || "Semua outing")}</td><td>${esc(r.sebab)}</td><td>${esc(r.dikenakan_oleh)}</td>
      <td>${esc(keadaanText(r.keadaan))}${r.ditamatkan_oleh ? "<br><span class='laporan-small'>" + esc(r.ditamatkan_oleh) + "</span>" : ""}</td></tr>`).join("")}
      </tbody></table>`;
  }
  async function runSekatan(button) {
    const card = document.getElementById("laporanSekatan");
    await withBusy("sekatan", button, async () => {
      state.sekatan = await apiPost("getSekatanAdmin", adminPayload());
      const { rows } = sekatanFiltered();
      card.querySelector("[data-out]").innerHTML = `<p class="laporan-small">${rows.length} rekod</p>
        <div class="laporan-scroll">${sekatanTable(rows)}</div>` + actionsHtml("sekatan");
    });
  }
  function printSekatan() {
    if (!state.sekatan) return;
    const { f, rows } = sekatanFiltered();
    openPrint(`Laporan Sekatan Pelajar — ${fmtDate(f.start)} hingga ${fmtDate(f.end)}`, sekatanTable(rows));
  }
  function csvSekatan() {
    if (!state.sekatan) return;
    const { f, rows } = sekatanFiltered();
    downloadCsv([
      { key: "nama", label: "Nama" }, { key: "kelas", label: "Kelas" }, { key: "tarikh_mula", label: "Tarikh Mula" },
      { key: "tarikh_tamat", label: "Tarikh Tamat" }, { key: "jenis_disekat_label", label: "Jenis Disekat" },
      { key: "sebab", label: "Sebab" }, { key: "dikenakan_oleh", label: "Dikenakan Oleh" },
      { key: "masa_dikenakan", label: "Masa Dikenakan" }, { get: (r) => keadaanText(r.keadaan), label: "Status" },
      { key: "ditamatkan_oleh", label: "Ditamatkan Oleh" }, { key: "masa_ditamatkan", label: "Masa Ditamatkan" },
      { key: "catatan_tamat", label: "Catatan Tamat" }
    ], rows, `eouting-sekatan-${f.start}-${f.end}.csv`);
  }

  // ---------------- Pasang ----------------
  function wrap(name, after) {
    const original = window[name];
    if (typeof original !== "function") return;
    window[name] = function () {
      const result = original.apply(this, arguments);
      try { after(); } catch (error) { /* modul Laporan tidak boleh mengganggu UI asal */ }
      return result;
    };
  }

  function install() {
    if (!isAdmin()) return;
    injectStyle();
    ensureTab();
    ensureMasterExportButton();
    ensureStatsPrintButton();
    patchMonthlyExport();
  }

  hardenLegacyCsv();
  wrapTraceReport();
  wrap("renderAdminMasterV210", decorateMasterTable);
  wrap("setAdminSectionV200", () => { hideLaporanTab(); install(); });
  wrap("ensureCsvExportButtonsV15", () => { ensureMasterExportButton(); patchMonthlyExport(); });
  wrap("renderAdminStudentsV200", install);
  document.addEventListener("click", () => { try { install(); } catch (e) { /* abaikan */ } }, { capture: false });
})();
