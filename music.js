const AUDIO_SRC = "./Aaj_Sajeya.mp3";

const audio = new Audio(AUDIO_SRC);
audio.loop = true;
audio.preload = "auto";

let userStopped = false;

function getBtn() {
  return document.getElementById("music-btn");
}

function syncButton(isPlaying, unavailable = false) {
  const btn = getBtn();
  if (!btn) return;
  btn.setAttribute("aria-pressed", String(isPlaying));
  btn.classList.toggle("is-muted", !isPlaying || unavailable);
  btn.dataset.state = unavailable ? "error" : isPlaying ? "playing" : "paused";
  btn.title = unavailable
    ? "Audio unavailable"
    : isPlaying
      ? "Mute music"
      : "Tap to play music";
}

function unlockOnce() {
  if (userStopped || audio.error) return;
  if (audio.paused) {
    startMusic();
  }
}

function addUnlockListeners() {
  document.addEventListener("pointerdown", unlockOnce, { passive: true });
  document.addEventListener("keydown", unlockOnce, { passive: true });
}

function removeUnlockListeners() {
  document.removeEventListener("pointerdown", unlockOnce);
  document.removeEventListener("keydown", unlockOnce);
}

async function startMusic() {
  userStopped = false;
  try {
    await audio.play();
    syncButton(true, false);
    removeUnlockListeners();
  } catch (err) {
    // Expected before a user gesture; no noisy console error needed.
    syncButton(false, false);
  }
}

function stopMusic() {
  userStopped = true;
  audio.pause();
  removeUnlockListeners();
  syncButton(false, false);
}

audio.addEventListener("error", () => {
  console.error("Audio load error:", { src: AUDIO_SRC, error: audio.error });
  syncButton(false, true);
});

audio.addEventListener("play", () => syncButton(true, false));
audio.addEventListener("pause", () => {
  if (!audio.error) syncButton(false, false);
});

function wireControls() {
  const btn = getBtn();
  if (btn && !btn.dataset.musicWired) {
    btn.dataset.musicWired = "true";
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (audio.error) {
        audio.load();
        startMusic();
        return;
      }
      if (audio.paused) {
        startMusic();
      } else {
        stopMusic();
      }
    });
  }

  // Start music when the user clicks any button on the page (unless it's #music-btn pausing).
  document.addEventListener("click", (e) => {
    const clickedBtn = e.target instanceof Element ? e.target.closest("button, [role='button'], a.btn") : null;
    if (!clickedBtn || clickedBtn.id === "music-btn") return;
    if (!userStopped && !audio.error && audio.paused) {
      startMusic();
    }
  });

  syncButton(!audio.paused, Boolean(audio.error));
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", wireControls, { once: true });
} else {
  wireControls();
}

// Do NOT call startMusic() on load; wait for user interaction.
syncButton(false, false);
addUnlockListeners();