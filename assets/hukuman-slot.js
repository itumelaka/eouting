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
      .hslot-ticker{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:10px 12px;border-radius:18px;overflow:hidden;
        background:linear-gradient(160deg,rgba(255,255,255,.14),rgba(255,255,255,.06));border:1px solid rgba(206,255,82,.45);
        box-shadow:0 18px 44px rgba(0,0,0,.25);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}
      .hslot-ticker[hidden]{display:none}
      .app-workspace .hslot-ticker{background:#152e40;border-color:#ceff52}
      .hslot-ticker-label{flex:0 0 auto;padding:6px 10px;border-radius:999px;background:#ceff52;color:#152e40 !important;
        -webkit-text-fill-color:#152e40 !important;font-size:.78rem;font-weight:900;letter-spacing:.3px}
      .hslot-ticker-viewport{flex:1;overflow:hidden;white-space:nowrap;mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent)}
      .hslot-ticker-track{display:inline-block;padding-left:100%;white-space:nowrap;animation:hslotTicker var(--dur,30s) linear infinite;
        color:#fbf6f0 !important;-webkit-text-fill-color:#fbf6f0 !important;font-weight:700;font-size:.95rem}
      .hslot-ticker-track b{color:#ceff52 !important;-webkit-text-fill-color:#ceff52 !important}
      .hslot-ticker-track .sep{margin:0 14px;opacity:.5}
      .hslot-ticker:hover .hslot-ticker-track{animation-play-state:paused}
      html body #accessScreen .hslot-ticker .hslot-ticker-track,html body #appWorkspace .hslot-ticker .hslot-ticker-track,html body .hslot-ticker .hslot-ticker-track{animation:hslotTicker var(--dur,30s) linear infinite !important}
      html body #accessScreen .hslot-ticker:hover .hslot-ticker-track,html body #appWorkspace .hslot-ticker:hover .hslot-ticker-track{animation-play-state:paused !important}
      @keyframes hslotTicker{from{transform:translateX(0)}to{transform:translateX(-100%)}}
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
    const today = todayKey();
    // v1.2.0 eSlot: tarikh_disekat (tarikh bebas). Serasi dengan GAS lama: hujung_minggu_disekat [[Sabtu, Ahad]].
    const blocked = active ? (data.tarikh_disekat || [].concat(...(data.hujung_minggu_disekat || []))).filter((d) => d >= today) : [];
    // Pilihan jenis outing hanya dikunci pada hari yang disekat; tarikh lain disemak oleh server ikut tarikh permohonan.
    const soon = blocked.indexOf(today) !== -1;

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
        <h3>⚠️ Anda dikenakan Hukuman</h3>
        <p>Outing <strong>tidak dibenarkan</strong> pada tarikh berikut:</p>
        <p><strong>${blocked.map((d) => esc(fmtDay(d))).join("<br>")}</strong></p>
        <p>Baki slot bertugas: <strong>${Number(data.baki || 0)}</strong>. Kecemasan dan Cuti Semester masih boleh dimohon.</p>
        <p>Lapor diri melalui eSlot pada hari slot. Tugas dan tempat lapor dipaparkan dalam eSlot.</p>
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


  // ---------- Pengumuman bergerak: pelatih hukuman slot hujung minggu ini (data awam eSlot) ----------
  const HARI = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
  const BULAN = ["Jan", "Feb", "Mac", "Apr", "Mei", "Jun", "Jul", "Ogos", "Sep", "Okt", "Nov", "Dis"];
  function fmtDay(key) {
    const m = String(key || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return key || "";
    const d = new Date(`${m[1]}-${m[2]}-${m[3]}T12:00:00+08:00`);
    return `${HARI[d.getDay()]} ${Number(m[3])} ${BULAN[Number(m[2]) - 1]}`;
  }

  function ensureTicker(id, anchor, before) {
    let box = document.getElementById(id);
    if (box || !anchor || !anchor.parentNode) return box;
    box = document.createElement("section");
    box.id = id;
    box.className = "hslot-ticker";
    box.hidden = true;
    box.setAttribute("aria-label", "Pengumuman hukuman 7 hari ini");
    box.innerHTML = `<strong class="hslot-ticker-label">🐔 HUKUMAN 7 HARI</strong><div class="hslot-ticker-viewport"><div class="hslot-ticker-track"></div></div>`;
    if (before) anchor.parentNode.insertBefore(box, anchor);
    else anchor.parentNode.insertBefore(box, anchor.nextSibling);
    return box;
  }

  async function loadTicker() {
    const access = document.querySelector("#accessScreen .access-heading");
    const tabs = document.querySelector("#appWorkspace .tabs");
    const boxes = [ensureTicker("hslotTickerPublic", access, false), ensureTicker("hslotTickerApp", tabs, true)].filter(Boolean);
    if (!boxes.length) return;
    let data = null;
    try {
      const url = (typeof getGasWebAppUrlV200 === "function" ? getGasWebAppUrlV200() : "") ||
        (typeof GAS_WEB_APP_URL !== "undefined" ? GAS_WEB_APP_URL : "");
      if (!url || /workers\.dev/.test(url)) return;
      const res = await fetch(`${url}?action=getHukumanTicker`, { cache: "no-store" });
      const json = await res.json();
      data = json && json.ok ? json.data : null;
    } catch (error) {
      data = null;
    }
    const list = (data && data.senarai) || [];
    const wk = (data && data.julat_papar && data.julat_papar.length) ? data.julat_papar : ((data && data.hujung_minggu) || []);
    const html = list.length ? wk.map((d) => {
      const rows = list.filter((r) => r.tarikh === d);
      return rows.length ? `<b>${esc(fmtDay(d))}:</b> ${rows.map((r) => `${esc(r.nama)} (${esc(r.kelas)})${r.jenis === "SEKAT_OUTING" ? " 🚫" : ""}`).join(", ")}` : "";
    }).filter(Boolean).concat(["Pelatih di atas tidak dibenarkan outing pada tarikh tersebut (🚫 = sekat outing)"]).join('<span class="sep">•</span>') : "";
    boxes.forEach((box) => {
      box.hidden = !list.length;
      const track = box.querySelector(".hslot-ticker-track");
      if (track && html) {
        track.innerHTML = html;
        track.style.setProperty("--dur", `${Math.max(18, Math.round(track.textContent.length * 0.22))}s`);
      }
    });
  }

  injectStyle();
  loadTicker();
  setInterval(loadTicker, 5 * 60 * 1000);
  wrap("renderStudent", afterStudentRender);
  wrap("renderStudentOutingTypesV200", () => { if (state.data) apply(); });
})();
