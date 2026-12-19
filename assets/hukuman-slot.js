// eOuting ITU — makluman Hukuman Slot (eSlot, 19 Dis 2026).
// Pelatih yang dikenakan hukuman slot: tanda amaran pada nama sendiri, banner di atas borang
// permohonan, dan jenis outing (selain Kecemasan / Cuti Semester) dikelabukan bila slot dalam 7 hari.
// Server (GAS submitRequest) juga menolak permohonan pada hujung minggu slot.
// Fail berasingan: membungkus fungsi render asal tanpa mengubah logik app.js.
(function () {
  "use strict";

  const ALLOWED = ["KECEMASAN", "CUTI_SEMESTER"];
  const ESLOT_URL = "https://itumelaka.github.io/eslotitu/";
  const state = { key: "", data: null, loading: false };

  const esc = (value) => String(value === undefined || value === null ? "" : value).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  function session() {
    try { return typeof currentSession !== "undefined" ? currentSession : null; } catch (e) { return null; }
  }

  function live() {
    try { return typeof isLiveMode !== "undefined" && isLiveMode; } catch (e) { return false; }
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

  function daysBetween(a, b) {
    return Math.round((new Date(`${b}T12:00:00`) - new Date(`${a}T12:00:00`)) / 86400000);
  }

  function creds() {
    return {
      student_id: typeof getCurrentStudentId === "function" ? getCurrentStudentId() : "",
      no_matrik: typeof getCurrentStudentNoMatrik === "function" ? getCurrentStudentNoMatrik() : ""
    };
  }

  function injectStyle() {
    if (document.getElementById("hukumanSlotStyle")) return;
    const style = document.createElement("style");
    style.id = "hukumanSlotStyle";
    style.textContent = `
      .hslot-tag{display:inline-block;margin-left:8px;padding:3px 10px;border-radius:999px;background:#b8323d;color:#fff !important;
        -webkit-text-fill-color:#fff !important;font-size:.72rem;font-weight:800;vertical-align:middle;letter-spacing:.2px}
      .hslot-banner{margin:0 0 14px;padding:14px 16px;border-radius:16px;background:#fff5f5;border:2px solid #b8323d;color:#7a1f27}
      .hslot-banner h3{margin:0 0 6px;font-size:1.05rem;color:#b8323d}
      .hslot-banner p{margin:4px 0;font-size:.92rem}
      .hslot-banner a{display:inline-block;margin-top:6px;padding:8px 14px;border-radius:12px;background:#152e40;color:#ceff52;font-weight:800;text-decoration:none}
    `;
    document.head.appendChild(style);
  }

  async function load(force) {
    const c = creds();
    const key = `${c.student_id}|${c.no_matrik}`;
    if (!c.student_id || !c.no_matrik) return;
    if (!force && state.key === key && (state.data || state.loading)) return;
    state.key = key;
    state.loading = true;
    try {
      state.data = await apiPost("getHukumanSlotStatus", c);
    } catch (error) {
      state.data = { sedang_hukuman: false };
    } finally {
      state.loading = false;
    }
    apply();
  }

  function apply() {
    const s = session();
    const data = state.data;
    const active = Boolean(s && s.role === "student" && data && data.sedang_hukuman);
    const weekends = active ? (data.hujung_minggu_disekat || []) : [];
    const today = todayKey();
    const soon = weekends.some((w) => daysBetween(today, w[0]) <= 7 && w[1] >= today);

    const nameEl = document.getElementById("loggedStudentName");
    if (nameEl) {
      let tag = document.getElementById("hukumanSlotTag");
      if (active && !tag) {
        tag = document.createElement("span");
        tag.id = "hukumanSlotTag";
        tag.className = "hslot-tag";
        tag.textContent = "⚠️ HUKUMAN SLOT";
        nameEl.insertAdjacentElement("afterend", tag);
      }
      if (tag) tag.hidden = !active;
    }

    const form = document.getElementById("requestForm");
    let banner = document.getElementById("hukumanSlotBanner");
    if (!banner && form && form.parentNode) {
      banner = document.createElement("div");
      banner.id = "hukumanSlotBanner";
      banner.className = "hslot-banner";
      banner.hidden = true;
      form.parentNode.insertBefore(banner, form);
    }
    if (banner) {
      banner.hidden = !active;
      banner.innerHTML = active ? `
        <h3>⚠️ Anda dikenakan Hukuman Slot di reban</h3>
        <p>Outing <strong>tidak dibenarkan</strong> pada hujung minggu berikut:</p>
        <p><strong>${weekends.map((w) => `${esc(fmtDate(w[0]))} (Sabtu) – ${esc(fmtDate(w[1]))} (Ahad)`).join("<br>")}</strong></p>
        <p>Baki slot: <strong>${Number(data.baki || 0)}</strong>. Kecemasan dan Cuti Semester masih boleh dimohon.</p>
        <p>Lapor diri di Unit Biosekuriti melalui eSlot pada hari slot.</p>
        <a href="${ESLOT_URL}" target="_blank" rel="noopener">Buka eSlot →</a>` : "";
    }

    const select = document.getElementById("requestTypeSelect");
    if (!select) return;
    if (!select.dataset.hslotBound) {
      select.dataset.hslotBound = "1";
      ["focus", "pointerdown"].forEach((ev) => select.addEventListener(ev, () => { try { apply(); } catch (e) { /* abaikan */ } }));
    }
    Array.from(select.options).forEach((option) => {
      const code = String(option.value || "").toUpperCase();
      const restricted = active && soon && ALLOWED.indexOf(code) === -1;
      if (restricted) {
        option.disabled = true;
        option.dataset.hslot = "1";
        if (!/🐔/.test(option.textContent)) option.textContent = `🐔 ${option.textContent} (hukuman slot)`;
      } else if (option.dataset.hslot) {
        delete option.dataset.hslot;
        option.textContent = option.textContent.replace(/^🐔 /, "").replace(/ \(hukuman slot\)$/, "");
        if (!/⛔/.test(option.textContent)) option.disabled = false;
      }
    });
    if (active && soon && select.selectedOptions[0] && select.selectedOptions[0].disabled) {
      const firstAllowed = Array.from(select.options).find((o) => !o.disabled);
      if (firstAllowed) {
        select.value = firstAllowed.value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
  }

  function wrap(name, after) {
    const original = window[name];
    if (typeof original !== "function") return;
    window[name] = function () {
      const result = original.apply(this, arguments);
      try { after(); } catch (error) { /* modul Hukuman Slot tidak boleh mengganggu UI asal */ }
      return result;
    };
  }

  function afterStudentRender() {
    const s = session();
    if (!s || s.role !== "student" || !live()) {
      ["hukumanSlotBanner", "hukumanSlotTag"].forEach((id) => { const el = document.getElementById(id); if (el) el.hidden = true; });
      return;
    }
    const c = creds();
    if (state.key !== `${c.student_id}|${c.no_matrik}`) state.data = null;
    if (state.data) apply(); else load(false);
  }

  injectStyle();
  wrap("renderStudent", afterStudentRender);
  wrap("renderStudentOutingTypesV200", () => { if (state.data) apply(); });
})();
