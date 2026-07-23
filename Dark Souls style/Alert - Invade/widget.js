"use strict";

const CONFIG = {
  duration: 6000,
  textTemplate: "L'esprit sombre {name} vous a envahi !",
  demoOnLoad: false,
  demoName: "Jeanivre",

  /*
    SON
    ---
    Aperçu local :
      place un fichier nommé follow-sound.mp3 à côté de preview.html
      puis garde : soundUrl: "follow-sound.mp3"

    Streamlabs :
      remplace la valeur par l'URL directe de ton fichier audio.
      Exemple : soundUrl: "https://.../mon-son.mp3"

    Laisse une chaîne vide pour désactiver le son.
  */
  soundUrl: "follow-sound.mp3",
  soundVolume: 0.65,
  soundDelayMs: 0,
};

const root = document.getElementById("invasion-alert");
const textElement = document.getElementById("banner-text");
const soundElement = document.getElementById("follow-sound");

const queue = [];
let isRunning = false;
let soundTimer = null;

root.style.setProperty("--duration", `${CONFIG.duration}ms`);

function sanitiseName(name) {
  const value = String(name || "").trim();
  return value || "Un voyageur";
}

function formatTemplate(template, name) {
  return template.split("{name}").join(name);
}

function setText(name) {
  const cleanName = sanitiseName(name);
  const finalText = formatTemplate(CONFIG.textTemplate, cleanName);

  textElement.textContent = finalText;
  textElement.classList.toggle("is-long", finalText.length > 44);
}

function configureSound() {
  if (!CONFIG.soundUrl) {
    soundElement.removeAttribute("src");
    return;
  }

  soundElement.src = CONFIG.soundUrl;
  soundElement.volume = Math.max(0, Math.min(1, CONFIG.soundVolume));
  soundElement.load();
}

function stopSound() {
  if (soundTimer !== null) {
    window.clearTimeout(soundTimer);
    soundTimer = null;
  }

  soundElement.pause();

  try {
    soundElement.currentTime = 0;
  } catch (_) {
    // Le fichier n'est peut-être pas encore chargé.
  }
}

function playSound() {
  if (!CONFIG.soundUrl) return;

  stopSound();

  soundTimer = window.setTimeout(() => {
    soundTimer = null;

    soundElement.volume = Math.max(0, Math.min(1, CONFIG.soundVolume));

    try {
      soundElement.currentTime = 0;
    } catch (_) {}

    const playback = soundElement.play();

    if (playback && typeof playback.catch === "function") {
      playback.catch((error) => {
        console.warn(
          "Le son de follow n'a pas pu être lancé. Vérifie l'URL, le format et le routage audio de la source.",
          error
        );
      });
    }
  }, Math.max(0, CONFIG.soundDelayMs));
}

function sleep(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function showAlert(name) {
  setText(name);

  root.classList.remove("is-active");
  void root.offsetWidth;

  root.classList.add("is-active");
  root.setAttribute("aria-hidden", "false");
  playSound();

  await sleep(CONFIG.duration);

  root.classList.remove("is-active");
  root.setAttribute("aria-hidden", "true");
}

async function runQueue() {
  if (isRunning) return;
  isRunning = true;

  while (queue.length > 0) {
    const next = queue.shift();
    await showAlert(next);
    await sleep(220);
  }

  isRunning = false;
}

function enqueueFollow(name) {
  queue.push(sanitiseName(name));
  runQueue();
}

document.addEventListener("onEventReceived", (event) => {
  const detail = event && event.detail ? event.detail : {};

  if (detail.type !== "follow") return;

  const followerName =
    detail.name ||
    detail.from ||
    (detail.payload && (detail.payload.name || detail.payload.from));

  enqueueFollow(followerName);
});

window.testInvasionFollow = (name = CONFIG.demoName) => {
  enqueueFollow(name);
};

window.addEventListener("load", () => {
  configureSound();

  const query = new URLSearchParams(window.location.search);

  if (CONFIG.demoOnLoad || query.get("preview") === "1") {
    window.setTimeout(() => enqueueFollow(CONFIG.demoName), 700);
  }
});
