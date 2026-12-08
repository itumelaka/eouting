// Animasi lepas log masuk: tanda betul bila berjaya, goncang borang bila gagal. Tidak menyentuh app.js.
(function () {
  const loading = document.getElementById("authLoading");
  const title = document.getElementById("authLoadingTitle");
  const workspace = document.getElementById("appWorkspace");
  const access = document.getElementById("accessScreen");
  if (!loading || !title || !workspace || !access) return;

  function success() {
    const old = document.querySelector(".gl-done");
    if (old) old.remove();
    const overlay = document.createElement("div");
    overlay.className = "gl-done";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = '<div class="gl-done-card"><div class="gl-done-tick"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><strong>Berjaya disahkan</strong><span></span></div>';
    const name = document.getElementById("sessionName");
    const text = name ? name.textContent.trim() : "";
    overlay.querySelector("span").textContent = text && text !== "-" ? "Selamat datang, " + text : "Selamat datang";
    document.body.appendChild(overlay);
    setTimeout(function () { overlay.remove(); }, 1600);
  }

  function failed() {
    access.querySelectorAll(".access-panel").forEach(function (panel) {
      if (!panel.offsetParent) return;
      panel.classList.remove("gl-shake");
      void panel.offsetWidth;
      panel.classList.add("gl-shake");
      setTimeout(function () { panel.classList.remove("gl-shake"); }, 450);
    });
  }

  new MutationObserver(function () {
    // Sesi dipulihkan ("Memulihkan sesi...") tak perlu animasi.
    if (!loading.hidden || title.textContent !== "Sedang log masuk...") return;
    if (workspace.classList.contains("active")) success();
    else failed();
  }).observe(loading, { attributes: true, attributeFilter: ["hidden"] });
})();
