// eOuting ITU — Modul Sekatan Pelajar (14 Dis 2026).
// Admin menyekat pelajar daripada memohon outing / pulang bermalam untuk satu tempoh.
// Kecemasan & Cuti Semester tetap dibenarkan. Server (GAS) juga menolak permohonan.
// Fail berasingan: membungkus fungsi render asal tanpa mengubah logik app.js.
(function () {
  "use strict";

  const ALLOWED = ["KECEMASAN", "CUTI_SEMESTER"];
  const state = {
    studentKey: "",
    studentStatus: null,
    studentLoading: false,
    admin: null,
    adminLoading: false,
    selected: new Set(),
    busy: false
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

  function toast(ok, message) {
    try { if (ok) showSuccess(message, "Sekatan"); else showError(message, "Sekatan"); } catch (e) { /* abaikan */ }
  }

  function fmtDate(key) {
    const m = String(key || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? `${m[3]}/${m[2]}/${m[1]}` : (key || "-");
  }

  function todayKey() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function injectStyle() {
    if (document.getElementById("sekatanStyle")) return;
    const style = document.createElement("style");
    style.id = "sekatanStyle";
    style.textContent = `
      .sekatan-banner{margin:0 0 14px;padding:14px 16px;border-radius:16px;background:#ffebee;border:2px solid #c62828;color:#b71c1c}
      .sekatan-banner h3{margin:0 0 6px;font-size:1.05rem}
      .sekatan-banner p{margin:4px 0;font-size:.92rem}
      .sekatan-card{margin:0 0 16px;padding:16px;border-radius:18px;background:rgba(255,255,255,.92);
        border:2px solid #c62828;box-shadow:0 6px 18px rgba(0,0,0,.06)}
      .sekatan-card h3{margin:12px 0 6px}
      .sekatan-small{font-size:.82rem;color:#666}
      .sekatan-input{width:100%;padding:10px;border:1px solid #d7c8c8;border-radius:10px;font-size:1rem;box-sizing:border-box}
      .sekatan-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:8px 0}
      .sekatan-label{display:block;margin:6px 0 4px;font-size:.85rem;font-weight:600;color:#444}
      .sekatan-btn{padding:12px 14px;border:0;border-radius:12px;font-weight:700;cursor:pointer;color:#fff;background:#c62828;width:100%}
      .sekatan-btn[disabled]{opacity:.55;cursor:wait}
      .sekatan-mini{padding:6px 10px;border-radius:10px;border:1px solid #c62828;background:#fff;color:#c62828;cursor:pointer;font-weight:600}
      .sekatan-table{width:100%;border-collapse:collapse;font-size:.9rem;margin-top:8px}
      .sekatan-table th,.sekatan-table td{padding:7px 6px;border-bottom:1px solid #eee;text-align:left;vertical-align:top}
      .sekatan-scroll{overflow-x:auto;max-height:420px;overflow-y:auto}
      .sekatan-tag{display:inline-block;padding:2px 8px;border-radius:999px;font-size:.75rem;font-weight:700}
      .sekatan-tag.on{background:#ffebee;color:#b71c1c}.sekatan-tag.soon{background:#fff3e0;color:#e65100}
      .sekatan-tag.off{background:#eceff1;color:#455a64}
      .sekatan-toolbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
      .sekatan-types{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0}
      .sekatan-type{display:flex;align-items:center;gap:6px;padding:8px 12px;border:1px solid #e0c6c6;border-radius:999px;
        background:#fff;cursor:pointer;font-size:.9rem;font-weight:600}
      .sekatan-type input{width:18px;height:18px;accent-color:#c62828}
      .sekatan-modal-bg{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;
        padding:16px;background:rgba(15,30,15,.45);backdrop-filter:blur(3px);animation:sekatanFade .15s ease-out}
      .sekatan-modal{width:100%;max-width:420px;background:#fff;border-radius:20px;overflow:hidden;
        box-shadow:0 20px 50px rgba(0,0,0,.25);animation:sekatanPop .18s ease-out;color:#1f2d1f}
      .sekatan-modal-head{padding:18px 20px 12px;display:flex;gap:12px;align-items:center;border-bottom:1px solid #f0e3e3}
      .sekatan-modal-icon{flex:0 0 44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;
        font-size:1.4rem;background:#ffebee}
      .sekatan-modal-icon.ok{background:#e8f5e9}
      .sekatan-modal-head h3{margin:0;font-size:1.1rem}
      .sekatan-modal-body{padding:14px 20px;font-size:.95rem;line-height:1.5}
      .sekatan-modal-body dl{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:8px 0 0}
      .sekatan-modal-body dt{color:#666}.sekatan-modal-body dd{margin:0;font-weight:600}
      .sekatan-modal-body textarea{width:100%;margin-top:8px;padding:10px;border:1px solid #d7c8c8;border-radius:10px;
        font:inherit;box-sizing:border-box;min-height:70px;resize:vertical}
      .sekatan-modal-foot{display:flex;gap:10px;justify-content:flex-end;padding:12px 20px 18px}
      .sekatan-modal-foot button{padding:11px 18px;border-radius:12px;font-weight:700;cursor:pointer;font-size:.95rem}
      .sekatan-modal-cancel{background:#fff;border:1px solid #c8d6c9;color:#2e4d2e}
      .sekatan-modal-ok{background:#c62828;border:0;color:#fff}
      .sekatan-modal-ok.green{background:#2e7d32}
      @keyframes sekatanFade{from{opacity:0}to{opacity:1}}
      @keyframes sekatanPop{from{transform:scale(.94);opacity:0}to{transform:scale(1);opacity:1}}
    `;
    document.head.appendChild(style);
  }

  // Dialog dalam app (ganti window.confirm / window.prompt).
  // opts: { icon, tone: "red"|"green", title, html, okText, cancelText, input: { placeholder, value } }
  // Pulang: false jika batal; true (atau teks input) jika OK.
  function dialog(opts) {
    return new Promise((resolve) => {
      const bg = document.createElement("div");
      bg.className = "sekatan-modal-bg";
      bg.innerHTML = `
        <div class="sekatan-modal" role="dialog" aria-modal="true">
          <div class="sekatan-modal-head">
            <div class="sekatan-modal-icon ${opts.tone === "green" ? "ok" : ""}">${opts.icon || "⛔"}</div>
            <h3>${esc(opts.title || "Sahkan")}</h3>
          </div>
          <div class="sekatan-modal-body">${opts.html || ""}
            ${opts.input ? `<textarea maxlength="300" placeholder="${esc(opts.input.placeholder || "")}">${esc(opts.input.value || "")}</textarea>` : ""}
          </div>
          <div class="sekatan-modal-foot">
            <button type="button" class="sekatan-modal-cancel">${esc(opts.cancelText || "Batal")}</button>
            <button type="button" class="sekatan-modal-ok ${opts.tone === "green" ? "green" : ""}">${esc(opts.okText || "OK")}</button>
          </div>
        </div>`;
      const close = (value) => {
        document.removeEventListener("keydown", onKey);
        bg.remove();
        resolve(value);
      };
      const ok = () => {
        const ta = bg.querySelector("textarea");
        close(ta ? ta.value.trim() : true);
      };
      const onKey = (event) => { if (event.key === "Escape") close(false); };
      bg.querySelector(".sekatan-modal-cancel").addEventListener("click", () => close(false));
      bg.querySelector(".sekatan-modal-ok").addEventListener("click", ok);
      bg.addEventListener("click", (event) => { if (event.target === bg) close(false); });
      document.addEventListener("keydown", onKey);
      document.body.appendChild(bg);
      const focusEl = bg.querySelector("textarea") || bg.querySelector(".sekatan-modal-ok");
      if (focusEl) focusEl.focus();
    });
  }

  // ---------------- Pelajar ----------------
  function studentCreds() {
    return {
      student_id: typeof getCurrentStudentId === "function" ? getCurrentStudentId() : "",
      no_matrik: typeof getCurrentStudentNoMatrik === "function" ? getCurrentStudentNoMatrik() : ""
    };
  }

  async function loadStudentStatus(force) {
    const creds = studentCreds();
    const key = `${creds.student_id}|${creds.no_matrik}`;
    if (!creds.student_id || !creds.no_matrik) return;
    if (!force && state.studentKey === key && (state.studentStatus || state.studentLoading)) return;
    state.studentKey = key;
    state.studentLoading = true;
    try {
      state.studentStatus = await apiPost("getSekatanStatus", creds);
    } catch (error) {
      state.studentStatus = { disekat: false };
    } finally {
      state.studentLoading = false;
    }
    applyStudent();
  }

  function applyStudent() {
    const s = session();
    const data = state.studentStatus;
    const blocked = Boolean(s && s.role === "student" && data && data.disekat);
    const form = document.getElementById("requestForm");
    let banner = document.getElementById("sekatanStudentBanner");
    if (!banner && form && form.parentNode) {
      banner = document.createElement("div");
      banner.id = "sekatanStudentBanner";
      banner.className = "sekatan-banner";
      banner.hidden = true;
      form.parentNode.insertBefore(banner, form);
    }
    if (banner) {
      banner.hidden = !blocked;
      banner.innerHTML = blocked ? `
        <h3>⛔ Permohonan Outing Anda Disekat</h3>
        <p>Tempoh: <strong>${esc(fmtDate(data.tarikh_mula))}</strong> hingga <strong>${esc(fmtDate(data.tarikh_tamat))}</strong></p>
        <p>Sebab: ${esc(data.sebab || "-")}</p>
        <p>Disekat: <strong>${esc(data.jenis_disekat_label || "Semua outing")}</strong></p>
        <p>Jenis lain (termasuk <strong>Kecemasan</strong> dan <strong>Cuti Semester</strong>) masih boleh dimohon. Sila hubungi Warden.</p>` : "";
    }
    const select = document.getElementById("requestTypeSelect");
    if (!select) return;
    Array.from(select.options).forEach((option) => {
      const list = data && Array.isArray(data.jenis_disekat) ? data.jenis_disekat : [];
      const restricted = blocked && ALLOWED.indexOf(option.value) === -1 &&
        (!list.length || list.indexOf(String(option.value).toUpperCase()) !== -1);
      option.disabled = restricted;
      if (restricted && !/⛔/.test(option.textContent)) option.textContent = `⛔ ${option.textContent} (disekat)`;
      if (!restricted) option.textContent = option.textContent.replace(/^⛔ /, "").replace(/ \(disekat\)$/, "");
    });
    if (blocked && select.selectedOptions[0] && select.selectedOptions[0].disabled) {
      const firstOk = Array.from(select.options).find((o) => !o.disabled);
      if (firstOk) {
        select.value = firstOk.value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
  }

  // ---------------- Admin ----------------
  function adminPayload() {
    return typeof buildAdminCredentialPayloadV200 === "function" ? buildAdminCredentialPayloadV200() : {};
  }

  function ensureAdminCard() {
    let card = document.getElementById("sekatanAdminCard");
    if (card) return card;
    const panel = document.getElementById("adminStudentPeoplePanel");
    if (!panel) return null;
    card = document.createElement("section");
    card.id = "sekatanAdminCard";
    card.className = "sekatan-card";
    card.innerHTML = `
      <details id="sekatanAdminDetails">
        <summary><strong>⛔ Sekatan Pelajar</strong> — sekat permohonan outing &amp; pulang bermalam</summary>
        <p class="sekatan-small" style="margin-top:8px">Pilih pelajar, tempoh dan jenis outing yang disekat.
          Kecemasan &amp; Cuti Semester tetap dibenarkan. Permohonan pending sedia ada tidak diusik.</p>
        <h3>1. Pilih pelajar</h3>
        <div class="sekatan-toolbar">
          <select id="sekatanKelas" class="sekatan-input" style="max-width:180px"><option value="">Semua kelas</option></select>
          <input type="search" id="sekatanSearch" class="sekatan-input" style="flex:1;min-width:160px" placeholder="Cari nama">
          <button type="button" class="sekatan-mini" id="sekatanSelectAll">Tanda semua (tapisan)</button>
          <button type="button" class="sekatan-mini" id="sekatanClear">Kosongkan</button>
        </div>
        <div id="sekatanStudentList" class="sekatan-scroll" style="margin-top:8px"></div>
        <h3>2. Tempoh &amp; sebab</h3>
        <div class="sekatan-grid">
          <div><label class="sekatan-label" for="sekatanMula">Tarikh mula</label>
            <input type="date" id="sekatanMula" class="sekatan-input"></div>
          <div><label class="sekatan-label" for="sekatanTamat">Tarikh tamat</label>
            <input type="date" id="sekatanTamat" class="sekatan-input"></div>
        </div>
        <span class="sekatan-label">Jenis outing yang disekat</span>
        <div id="sekatanTypes" class="sekatan-types"><span class="sekatan-small">Memuatkan...</span></div>
        <p class="sekatan-small">Kecemasan &amp; Cuti Semester sentiasa dibenarkan.</p>
        <label class="sekatan-label" for="sekatanSebab">Sebab (wajib)</label>
        <input id="sekatanSebab" class="sekatan-input" maxlength="300" placeholder="Contoh: Melanggar peraturan asrama">
        <p class="sekatan-small" id="sekatanCount">0 pelajar dipilih</p>
        <button type="button" class="sekatan-btn" id="sekatanSubmit">⛔ Kenakan Sekatan</button>
        <h3>Senarai Sekatan</h3>
        <div id="sekatanList"></div>
      </details>`;
    const liCard = document.getElementById("liLuarAdminCard");
    if (liCard && liCard.parentNode === panel) panel.insertBefore(card, liCard.nextSibling);
    else panel.insertBefore(card, panel.firstChild);
    const today = todayKey();
    card.querySelector("#sekatanMula").value = today;
    card.querySelector("#sekatanAdminDetails").addEventListener("toggle", (event) => {
      if (event.target.open) loadAdmin(false);
    });
    card.querySelector("#sekatanKelas").addEventListener("change", paintStudents);
    card.querySelector("#sekatanSearch").addEventListener("input", paintStudents);
    card.querySelector("#sekatanSelectAll").addEventListener("click", () => {
      filteredStudents().filter((r) => !r.disekat).forEach((r) => state.selected.add(r.student_id));
      paintStudents();
    });
    card.querySelector("#sekatanClear").addEventListener("click", () => { state.selected.clear(); paintStudents(); });
    card.querySelector("#sekatanSubmit").addEventListener("click", submitSekatan);
    return card;
  }

  async function loadAdmin(force) {
    if (state.adminLoading) return;
    if (!force && state.admin) { paintAdmin(); return; }
    state.adminLoading = true;
    paintAdmin();
    try {
      state.admin = await apiPost("getSekatanAdmin", adminPayload());
    } catch (error) {
      state.admin = { error: (error && error.message) || "Gagal memuat data sekatan." };
    } finally {
      state.adminLoading = false;
    }
    paintAdmin();
  }

  function filteredStudents() {
    const data = state.admin;
    if (!data || !Array.isArray(data.students)) return [];
    const kelasEl = document.getElementById("sekatanKelas");
    const searchEl = document.getElementById("sekatanSearch");
    const kelas = kelasEl ? kelasEl.value : "";
    const q = String(searchEl && searchEl.value || "").trim().toLowerCase();
    return data.students.filter((r) => (!kelas || r.kelas === kelas) && (!q || r.nama.toLowerCase().includes(q)));
  }

  function paintAdmin() {
    const data = state.admin;
    const listBox = document.getElementById("sekatanList");
    const studentBox = document.getElementById("sekatanStudentList");
    if (!listBox || !studentBox) return;
    if (!data) {
      studentBox.innerHTML = listBox.innerHTML = `<p class="sekatan-small">Memuatkan...</p>`;
      return;
    }
    if (data.error) {
      studentBox.innerHTML = `<p class="sekatan-small">${esc(data.error)}</p>`;
      listBox.innerHTML = "";
      return;
    }
    const kelasEl = document.getElementById("sekatanKelas");
    if (kelasEl && kelasEl.options.length <= 1) {
      const kelasList = Array.from(new Set(data.students.map((r) => r.kelas).filter(Boolean))).sort();
      kelasEl.innerHTML = `<option value="">Semua kelas</option>` +
        kelasList.map((k) => `<option value="${esc(k)}">${esc(k)}</option>`).join("");
    }
    paintTypes();
    paintStudents();
    paintList();
  }

  function paintTypes() {
    const box = document.getElementById("sekatanTypes");
    if (!box || !state.admin || state.admin.error) return;
    if (box.dataset.ready === "1") return;
    const types = Array.isArray(state.admin.outing_types) ? state.admin.outing_types : [];
    box.innerHTML = types.length ? types.map((t) => `<label class="sekatan-type">
        <input type="checkbox" data-sekatan-type="${esc(t.type_code)}" data-sekatan-type-name="${esc(t.display_name)}" checked>
        ${esc(t.display_name)}</label>`).join("") : `<span class="sekatan-small">Tiada jenis outing.</span>`;
    box.dataset.ready = "1";
  }

  function selectedTypes() {
    return Array.from(document.querySelectorAll("[data-sekatan-type]:checked"))
      .map((el) => ({ code: el.dataset.sekatanType, name: el.dataset.sekatanTypeName }));
  }

  function paintStudents() {
    const box = document.getElementById("sekatanStudentList");
    if (!box || !state.admin || state.admin.error) return;
    const rows = filteredStudents();
    box.innerHTML = rows.length ? `<table class="sekatan-table">
      <thead><tr><th></th><th>Nama</th><th>Kelas</th><th>Status</th></tr></thead>
      <tbody>${rows.map((r) => `<tr>
        <td><input type="checkbox" data-sekatan-pick="${esc(r.student_id)}" ${state.selected.has(r.student_id) ? "checked" : ""}
          ${r.disekat ? "disabled" : ""} aria-label="Pilih ${esc(r.nama)}"></td>
        <td>${esc(r.nama)}</td><td>${esc(r.kelas)}</td>
        <td>${r.disekat ? `<span class="sekatan-tag on">Disekat hingga ${esc(fmtDate(r.tarikh_tamat))}</span>` : ""}</td>
      </tr>`).join("")}</tbody></table>` : `<p class="sekatan-small">Tiada padanan.</p>`;
    box.querySelectorAll("[data-sekatan-pick]").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (cb.checked) state.selected.add(cb.dataset.sekatanPick); else state.selected.delete(cb.dataset.sekatanPick);
        updateCount();
      });
    });
    updateCount();
  }

  function updateCount() {
    const el = document.getElementById("sekatanCount");
    if (el) el.textContent = `${state.selected.size} pelajar dipilih`;
  }

  function paintList() {
    const box = document.getElementById("sekatanList");
    if (!box || !state.admin || state.admin.error) return;
    const list = Array.isArray(state.admin.sekatan) ? state.admin.sekatan : [];
    if (!list.length) { box.innerHTML = `<p class="sekatan-small">Belum ada rekod sekatan.</p>`; return; }
    const tag = (k) => (k === "AKTIF" ? `<span class="sekatan-tag on">AKTIF</span>`
      : k === "AKAN_DATANG" ? `<span class="sekatan-tag soon">AKAN DATANG</span>`
        : `<span class="sekatan-tag off">${esc(k === "DITAMATKAN_AWAL" ? "DITAMATKAN AWAL" : "TAMAT")}</span>`);
    box.innerHTML = `<div class="sekatan-scroll"><table class="sekatan-table">
      <thead><tr><th>Nama</th><th>Tempoh</th><th>Sebab</th><th>Status</th><th></th></tr></thead>
      <tbody>${list.map((r) => `<tr>
        <td>${esc(r.nama)}<br><span class="sekatan-small">${esc(r.kelas)}</span></td>
        <td class="sekatan-small">${esc(fmtDate(r.tarikh_mula))} – ${esc(fmtDate(r.tarikh_tamat))}<br>⛔ ${esc(r.jenis_disekat_label || "Semua outing")}</td>
        <td class="sekatan-small">${esc(r.sebab)}<br>Oleh: ${esc(r.dikenakan_oleh)}</td>
        <td>${tag(r.keadaan)}</td>
        <td>${(r.keadaan === "AKTIF" || r.keadaan === "AKAN_DATANG")
          ? `<button type="button" class="sekatan-mini" data-sekatan-end="${esc(r.sekatan_id)}" data-sekatan-name="${esc(r.nama)}">Tamatkan</button>` : ""}</td>
      </tr>`).join("")}</tbody></table></div>`;
    box.querySelectorAll("[data-sekatan-end]").forEach((button) => {
      button.addEventListener("click", () => endSekatan(button.dataset.sekatanEnd, button.dataset.sekatanName));
    });
  }

  async function submitSekatan() {
    if (state.busy) return;
    const mula = document.getElementById("sekatanMula").value;
    const tamat = document.getElementById("sekatanTamat").value;
    const sebab = document.getElementById("sekatanSebab").value.trim();
    const ids = Array.from(state.selected);
    if (!ids.length) return toast(false, "Pilih sekurang-kurangnya seorang pelajar.");
    if (!mula || !tamat) return toast(false, "Isi tarikh mula dan tarikh tamat.");
    if (tamat < mula) return toast(false, "Tarikh tamat mesti selepas tarikh mula.");
    if (sebab.length < 3) return toast(false, "Sebab sekatan wajib diisi.");
    const types = selectedTypes();
    if (!types.length) return toast(false, "Pilih sekurang-kurangnya satu jenis outing untuk disekat.");
    const confirmed = await dialog({
      icon: "⛔",
      title: "Kenakan Sekatan?",
      okText: "Ya, Sekat",
      html: `<p>Pelajar ini tidak boleh memohon jenis outing di bawah dalam tempoh ini.</p>
        <dl><dt>Pelajar</dt><dd>${ids.length} orang</dd>
        <dt>Disekat</dt><dd>${esc(types.map((t) => t.name).join(", "))}</dd>
        <dt>Tempoh</dt><dd>${esc(fmtDate(mula))} – ${esc(fmtDate(tamat))}</dd>
        <dt>Sebab</dt><dd>${esc(sebab)}</dd></dl>
        <p class="sekatan-small">Kecemasan &amp; Cuti Semester tetap dibenarkan. Notifikasi Telegram akan dihantar.</p>`
    });
    if (!confirmed) return;
    const button = document.getElementById("sekatanSubmit");
    state.busy = true;
    if (button) button.disabled = true;
    try {
      const result = await apiPost("createSekatan", Object.assign(adminPayload(), {
        student_ids: ids, tarikh_mula: mula, tarikh_tamat: tamat, sebab,
        jenis_disekat: types.map((t) => t.code)
      }));
      const created = (result.created || []).length;
      const skipped = result.skipped || [];
      toast(true, `${created} pelajar disekat.` + (skipped.length ? ` ${skipped.length} dilangkau (sudah disekat/tidak aktif).` : ""));
      state.selected.clear();
      document.getElementById("sekatanSebab").value = "";
      await loadAdmin(true);
    } catch (error) {
      toast(false, (error && error.message) || "Gagal mengenakan sekatan.");
    } finally {
      state.busy = false;
      if (button) button.disabled = false;
    }
  }

  async function endSekatan(sekatanId, name) {
    const note = await dialog({
      icon: "🔓",
      tone: "green",
      title: "Tamatkan Sekatan?",
      okText: "Ya, Tamatkan",
      html: `<p>Sekatan untuk <strong>${esc(name || "pelajar ini")}</strong> akan ditamatkan sekarang. Pelajar boleh memohon outing semula.</p>`,
      input: { placeholder: "Catatan (pilihan)" }
    });
    if (note === false) return;
    try {
      await apiPost("endSekatan", Object.assign(adminPayload(), { sekatan_id: sekatanId, catatan: note }));
      toast(true, "Sekatan ditamatkan.");
    } catch (error) {
      toast(false, (error && error.message) || "Gagal menamatkan sekatan.");
    }
    loadAdmin(true);
  }

  // ---------------- Bungkus fungsi render asal ----------------
  function wrap(name, after) {
    const original = window[name];
    if (typeof original !== "function") return;
    window[name] = function () {
      const result = original.apply(this, arguments);
      try { after(); } catch (error) { /* modul Sekatan tidak boleh mengganggu UI asal */ }
      return result;
    };
  }

  function afterStudentRender() {
    const s = session();
    if (!s || s.role !== "student" || !live()) {
      const banner = document.getElementById("sekatanStudentBanner");
      if (banner) banner.hidden = true;
      return;
    }
    const creds = studentCreds();
    if (state.studentKey !== `${creds.student_id}|${creds.no_matrik}`) state.studentStatus = null;
    if (state.studentStatus) applyStudent(); else loadStudentStatus(false);
  }

  function afterAdminRender() {
    const s = session();
    if (!s || s.role !== "admin" || !live()) return;
    ensureAdminCard();
  }

  injectStyle();
  wrap("renderStudent", afterStudentRender);
  wrap("renderStudentOutingTypesV200", () => { if (state.studentStatus) applyStudent(); });
  wrap("renderAdminStudentsV200", afterAdminRender);
})();
