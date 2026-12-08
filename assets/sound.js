// Bunyi pendek bila tindakan berjaya, dengan butang senyap. Tidak menyentuh app.js.
(function () {
  const KEY = "eouting-sound";
  const SKIP = ["Refresh Status", "Live Mode", "Senarai Disalin"];
  const Audio = window.AudioContext || window.webkitAudioContext;
  const logout = document.getElementById("logoutButton");
  if (!Audio || !logout) return;

  let context = null;
  let muted = false;
  try { muted = localStorage.getItem(KEY) === "off"; } catch (error) {}

  // Browser hanya benarkan bunyi selepas pengguna sentuh skrin atau papan kekunci.
  function unlock() {
    try {
      if (!context) context = new Audio();
      if (context.state === "suspended") context.resume();
    } catch (error) {}
  }
  document.addEventListener("pointerdown", unlock, true);
  document.addEventListener("keydown", unlock, true);

  function chime() {
    if (muted || !context) return;
    [660, 990].forEach(function (frequency, index) {
      const start = context.currentTime + index * 0.11;
      const tone = context.createOscillator();
      const volume = context.createGain();
      tone.frequency.value = frequency;
      volume.gain.setValueAtTime(0.0001, start);
      volume.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
      volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
      tone.connect(volume);
      volume.connect(context.destination);
      tone.start(start);
      tone.stop(start + 0.24);
    });
  }

  const button = document.createElement("button");
  button.type = "button";
  button.id = "soundToggle";
  button.className = "secondary-action sound-toggle";
  function render() {
    button.textContent = muted ? "🔇" : "🔊";
    button.setAttribute("aria-label", muted ? "Hidupkan bunyi" : "Senyapkan bunyi");
    button.setAttribute("aria-pressed", String(muted));
    button.title = button.getAttribute("aria-label");
  }
  button.addEventListener("click", function () {
    muted = !muted;
    try { localStorage.setItem(KEY, muted ? "off" : "on"); } catch (error) {}
    render();
    chime();
  });
  render();
  logout.parentNode.insertBefore(button, logout);

  new MutationObserver(function (changes) {
    changes.forEach(function (change) {
      change.addedNodes.forEach(function (node) {
        if (!node.matches || !node.matches(".toast-card.success")) return;
        const title = node.querySelector("strong");
        if (!title || SKIP.indexOf(title.textContent) === -1) chime();
      });
    });
  }).observe(document.body, { childList: true, subtree: true });
})();
