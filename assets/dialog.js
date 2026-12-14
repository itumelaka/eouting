/* eOuting ITU - Popup 3D dalam app (ganti window.confirm / window.prompt) - 14 Dis 2026
 * window.ituConfirm(message, opts) -> Promise<boolean>
 * window.ituPrompt(message, defaultValue, opts) -> Promise<string|null>
 * opts: { title, okText, cancelText, tone: "green" | "red", icon }
 */
(function () {
  "use strict";

  const STYLE_ID = "ituDialogStyle";

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
.itu-dlg-bg{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:18px;
  background:rgba(14,34,48,.6);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);perspective:1100px;
  animation:ituDlgFade .25s ease-out both}
.itu-dlg{width:min(420px,100%);max-height:88vh;overflow:auto;border-radius:22px;padding:22px 22px 18px;text-align:center;
  background:linear-gradient(160deg,#ffffff 0%,#eef2f4 100%);color:#152e40;
  box-shadow:0 30px 60px -12px rgba(0,0,0,.45),0 18px 36px -18px rgba(23,38,31,.55),inset 0 1px 0 rgba(255,255,255,.9);
  border:1px solid rgba(21,46,64,.18);transform-origin:50% 30%;transform-style:preserve-3d;
  animation:ituDlgIn .55s cubic-bezier(.2,1.25,.35,1) both}
.itu-dlg.closing{animation:ituDlgOut .22s ease-in both}
.itu-dlg-bg.closing{animation:ituDlgFadeOut .22s ease-in both}
.itu-dlg-icon{width:64px;height:64px;margin:-2px auto 12px;border-radius:50%;display:grid;place-items:center;font-size:30px;color:#fff;
  background:radial-gradient(circle at 30% 25%,#2f5a78,#152e40);color:#ceff52;box-shadow:0 10px 22px -6px rgba(21,46,64,.6),inset 0 -4px 8px rgba(0,0,0,.18);
  animation:ituDlgIcon .7s .15s cubic-bezier(.2,1.4,.4,1) both}
.itu-dlg.red .itu-dlg-icon{color:#fff;background:radial-gradient(circle at 30% 25%,#ef5350,#8e1b1b);box-shadow:0 10px 22px -6px rgba(142,27,27,.6),inset 0 -4px 8px rgba(0,0,0,.18)}
.itu-dlg h3{margin:0 0 8px;font-size:1.15rem;font-weight:800;color:#152e40;-webkit-text-fill-color:#152e40}
.itu-dlg-msg{margin:0 0 16px;font-size:.98rem;line-height:1.5;color:#33495a;-webkit-text-fill-color:#33495a;white-space:pre-line;word-break:break-word}
.itu-dlg textarea{width:100%;box-sizing:border-box;min-height:74px;margin:0 0 14px;padding:10px 12px;border-radius:12px;border:1px solid #b9d3c1;
  font:inherit;color:#17261f;-webkit-text-fill-color:#17261f;background:#fff;resize:vertical}
.itu-dlg textarea:focus{outline:none;border-color:#152e40;box-shadow:0 0 0 3px rgba(206,255,82,.45)}
.itu-dlg-foot{display:flex;gap:10px}
.itu-dlg-foot button{flex:1;min-height:46px;border-radius:14px;border:0;font:inherit;font-weight:800;cursor:pointer;
  transition:transform .12s ease,box-shadow .2s ease,filter .2s ease}
.itu-dlg-foot button:active{transform:translateY(2px) scale(.98)}
.itu-dlg-cancel{background:#e7efe9;color:#24382d;-webkit-text-fill-color:#24382d;box-shadow:inset 0 -3px 0 rgba(0,0,0,.08)}
.itu-dlg-ok{background:linear-gradient(180deg,#d8ff70,#ceff52);color:#152e40;-webkit-text-fill-color:#152e40;
  box-shadow:0 8px 16px -6px rgba(140,180,40,.7),inset 0 -3px 0 rgba(0,0,0,.12)}
.itu-dlg.red .itu-dlg-ok{background:linear-gradient(180deg,#d32f2f,#8e1b1b);color:#fff;-webkit-text-fill-color:#fff;box-shadow:0 8px 16px -6px rgba(142,27,27,.7),inset 0 -3px 0 rgba(0,0,0,.18)}
.itu-dlg-ok:hover{filter:brightness(1.08)}
@keyframes ituDlgFade{from{opacity:0}to{opacity:1}}
@keyframes ituDlgFadeOut{from{opacity:1}to{opacity:0}}
@keyframes ituDlgIn{0%{opacity:0;transform:translateY(40px) rotateX(-65deg) scale(.7)}
  60%{opacity:1;transform:translateY(-6px) rotateX(10deg) scale(1.03)}100%{opacity:1;transform:none}}
@keyframes ituDlgOut{to{opacity:0;transform:translateY(24px) rotateX(35deg) scale(.85)}}
@keyframes ituDlgIcon{0%{transform:scale(0) rotateY(-180deg)}100%{transform:scale(1) rotateY(0)}}
@media (prefers-reduced-motion:reduce){.itu-dlg,.itu-dlg-bg,.itu-dlg-icon,.itu-dlg.closing,.itu-dlg-bg.closing{animation-duration:.01s}}
`;
    document.head.appendChild(style);
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // Baris pertama huruf besar (cth "SAHKAN KELUAR") dijadikan tajuk.
  function splitTitle(message, title) {
    const text = String(message == null ? "" : message);
    if (title) return { title: title, body: text };
    const lines = text.split("\n");
    const first = lines[0].trim();
    if (lines.length > 1 && first && first === first.toUpperCase() && /[A-Z]/.test(first) && first.length <= 40) {
      return { title: first, body: lines.slice(1).join("\n").trim() };
    }
    return { title: "Sahkan", body: text };
  }

  function open(message, opts, withInput, defaultValue) {
    injectStyle();
    const options = opts || {};
    const parts = splitTitle(message, options.title);
    const tone = options.tone === "red" ? "red" : "green";
    return new Promise(function (resolve) {
      const previousFocus = document.activeElement;
      const bg = document.createElement("div");
      bg.className = "itu-dlg-bg";
      bg.innerHTML = `
        <div class="itu-dlg ${tone}" role="alertdialog" aria-modal="true" aria-labelledby="ituDlgTitle" aria-describedby="ituDlgMsg">
          <div class="itu-dlg-icon" aria-hidden="true">${esc(options.icon || (tone === "red" ? "!" : "?"))}</div>
          <h3 id="ituDlgTitle">${esc(parts.title)}</h3>
          ${parts.body ? `<p class="itu-dlg-msg" id="ituDlgMsg">${esc(parts.body)}</p>` : ""}
          ${withInput ? `<textarea maxlength="300" aria-label="${esc(parts.title)}">${esc(defaultValue || "")}</textarea>` : ""}
          <div class="itu-dlg-foot">
            <button type="button" class="itu-dlg-cancel">${esc(options.cancelText || "Batal")}</button>
            <button type="button" class="itu-dlg-ok">${esc(options.okText || "OK")}</button>
          </div>
        </div>`;
      const box = bg.querySelector(".itu-dlg");
      const textarea = bg.querySelector("textarea");
      let done = false;

      function close(value) {
        if (done) return;
        done = true;
        document.removeEventListener("keydown", onKey, true);
        bg.classList.add("closing");
        box.classList.add("closing");
        setTimeout(function () {
          bg.remove();
          if (previousFocus && typeof previousFocus.focus === "function") {
            try { previousFocus.focus({ preventScroll: true }); } catch (error) { /* abaikan */ }
          }
          resolve(value);
        }, 200);
      }
      function cancel() { close(withInput ? null : false); }
      function ok() { close(withInput ? textarea.value : true); }
      function onKey(event) {
        if (event.key === "Escape") { event.preventDefault(); cancel(); }
        else if (event.key === "Enter" && !(textarea && event.target === textarea && event.shiftKey)) {
          if (textarea && event.target === textarea) { event.preventDefault(); ok(); }
          else if (event.target && event.target.classList && event.target.classList.contains("itu-dlg-cancel")) { /* biar button batal */ }
          else { event.preventDefault(); ok(); }
        }
      }

      bg.querySelector(".itu-dlg-cancel").addEventListener("click", cancel);
      bg.querySelector(".itu-dlg-ok").addEventListener("click", ok);
      bg.addEventListener("click", function (event) { if (event.target === bg) cancel(); });
      document.addEventListener("keydown", onKey, true);
      document.body.appendChild(bg);
      const focusEl = textarea || bg.querySelector(".itu-dlg-ok");
      setTimeout(function () { if (focusEl) focusEl.focus(); }, 60);
    });
  }

  window.ituConfirm = function (message, opts) { return open(message, opts, false); };
  window.ituPrompt = function (message, defaultValue, opts) { return open(message, opts, true, defaultValue); };
})();
