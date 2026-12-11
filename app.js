const display = document.getElementById("timer-display");
const progressFill = document.getElementById("progress-fill");
const btnIniciar = document.getElementById("btn-iniciar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnSaltar = document.getElementById("btn-saltar");
const btnAplicar = document.getElementById("btn-aplicar");
const inputEstudio = document.getElementById("input-estudio");
const inputDescanso = document.getElementById("input-descanso");
const badgeConfig = document.getElementById("badge-config");
const bloqueTitulo = document.getElementById("bloque-titulo");
const hoyTiempoEl = document.getElementById("hoy-tiempo");
const dialegText = document.getElementById("dialeg-text");
const dialegNom = document.getElementById("dialeg-nom");
const dialegBox = document.getElementById("dialeg-box");
const canelaClick = document.getElementById("canela-click");
const tabEstudio = document.getElementById("tab-estudio");
const tabDescanso = document.getElementById("tab-descanso");
const presetChips = document.querySelectorAll(".preset-chip");

// Elementos del planificador de bloques
const blocksCountEl = document.getElementById("blocks-count");
const blocksListEl = document.getElementById("blocks-list");
const btnToggleAddBlock = document.getElementById("btn-toggle-add-block");
const addBlockForm = document.getElementById("add-block-form");
const newBlockNameInput = document.getElementById("new-block-name");
const newBlockStudyInput = document.getElementById("new-block-study");
const newBlockBreakInput = document.getElementById("new-block-break");
const btnCancelAddBlock = document.getElementById("btn-cancel-add-block");
const btnSaveNewBlock = document.getElementById("btn-save-new-block");
const miniChips = document.querySelectorAll(".mini-chip");

// Selector de personaje
const btnCharCanela = document.getElementById("btn-char-canela");
const btnCharBella = document.getElementById("btn-char-bella");
const svgCanela = document.getElementById("svg-canela");
const svgBella = document.getElementById("svg-bella");

// Selector de 3 modos de sonido ambiental + música suave
const soundBtns = document.querySelectorAll(".sound-btn");
const btnMusicToggle = document.getElementById("btn-music-toggle");
const volumeSlider = document.getElementById("sound-volume");
const volIcon = document.getElementById("vol-icon");

// ============================================================================
// ESTADO DE LA COLA DE BLOQUES DE ESTUDIO (con persistencia en localStorage)
// ============================================================================
const BLOCKS_STORAGE_KEY = "pomodoro_cozy_blocks_v1";

function loadBlocksQueue() {
  try {
    const raw = localStorage.getItem(BLOCKS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {}
  return [
    { id: 1, name: "Anatomía", studyMin: 50, breakMin: 10, done: false },
    { id: 2, name: "Repaso profundo", studyMin: 120, breakMin: 5, done: false }
  ];
}

let blocksQueue = loadBlocksQueue();
let activeBlockIndex = Math.max(0, blocksQueue.findIndex((b) => !b.done));
if (activeBlockIndex === -1) activeBlockIndex = 0;

function saveBlocksQueue() {
  try {
    localStorage.setItem(BLOCKS_STORAGE_KEY, JSON.stringify(blocksQueue));
  } catch (e) {}
}

function getCurrentBlock() {
  if (!blocksQueue.length) {
    blocksQueue = [{ id: Date.now(), name: "Estudio", studyMin: 50, breakMin: 10, done: false }];
    activeBlockIndex = 0;
  }
  if (activeBlockIndex >= blocksQueue.length) {
    activeBlockIndex = blocksQueue.length - 1;
  }
  return blocksQueue[activeBlockIndex];
}

function formatDurationBadge(mins) {
  if (mins >= 60 && mins % 60 === 0) {
    return `${mins}m (${mins / 60}h)`;
  }
  if (mins > 60) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${mins}m (${h}h ${m}m)`;
  }
  return `${mins}m`;
}

// ============================================================================
// TEMPORIZADOR DE ALTA PRECISIÓN BASADO EN RELOJ REAL (Date.now())
// ============================================================================
let modo = "estudio"; // "estudio" | "descanso"
let segonsTotals = getCurrentBlock().studyMin * 60;
let segonsRestants = segonsTotals;
let isRunning = false;
let endTimestamp = null;
let tickIntervalId = null;
let typingInterval = null;

// Tiempo acumulado hoy
const todayKey = "pomodoro_cozy_" + new Date().toISOString().slice(0, 10);
let minutsEstudiatsAvui = Number(localStorage.getItem(todayKey) || 0);

// ============================================================================
// MOTOR DE SONIDO AMBIENTAL + MÚSICA COZY (Web Audio API 100% offline iPad)
// ============================================================================
let audioCtx = null;
let masterBusGain = null;
let ambientBusGain = null;
let musicBusGain = null;

let activeSoundMode = null; // null | "lluvia" | "hoguera" | "alfa"
let isMusicEnabled = false;

let activeAmbientNodes = [];
let activeAmbientTimers = [];
let musicIntervalId = null;
let musicChordIndex = 0;
let scheduledFinishNodes = [];

function ensureAudioGraph() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();

    masterBusGain = audioCtx.createGain();
    masterBusGain.gain.value = getSliderVolume();
    masterBusGain.connect(audioCtx.destination);

    ambientBusGain = audioCtx.createGain();
    ambientBusGain.gain.value = 1.0;
    ambientBusGain.connect(masterBusGain);

    musicBusGain = audioCtx.createGain();
    musicBusGain.gain.value = 0.0001;
    musicBusGain.connect(masterBusGain);
  }

  if (audioCtx.state === "suspended" || audioCtx.state === "interrupted") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

// Desbloqueo automático de audio en iPadOS Safari al primer toque
function unlockAudioOnFirstGesture() {
  const ctx = ensureAudioGraph();
  if (ctx && (ctx.state === "suspended" || ctx.state === "interrupted")) {
    ctx.resume().catch(() => {});
  }
}

["pointerdown", "touchstart", "click"].forEach((evt) => {
  window.addEventListener(evt, unlockAudioOnFirstGesture, { passive: true });
});

function getSliderVolume() {
  return Number(volumeSlider.value) / 100;
}

function cancelScheduledFinishChime() {
  scheduledFinishNodes.forEach((node) => {
    try {
      node.stop();
      node.disconnect();
    } catch (e) {}
  });
  scheduledFinishNodes = [];
}

function scheduleFinishChimeInSeconds(delaySeconds) {
  cancelScheduledFinishChime();
  try {
    const ctx = ensureAudioGraph();
    if (!ctx || delaySeconds <= 0) return;
    const startAt = ctx.currentTime + delaySeconds;
    const notes = [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startAt + i * 0.11);
      gain.gain.setValueAtTime(0.0001, startAt + i * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.09, startAt + i * 0.11 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + i * 0.11 + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startAt + i * 0.11);
      osc.stop(startAt + i * 0.11 + 0.38);
      scheduledFinishNodes.push(osc, gain);
    });
  } catch (e) {}
}

function stopAmbientSoundNodes() {
  activeAmbientTimers.forEach((id) => clearInterval(id));
  activeAmbientTimers = [];

  const nodesToStop = [...activeAmbientNodes];
  activeAmbientNodes = [];

  setTimeout(() => {
    nodesToStop.forEach((node) => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch (e) {}
    });
  }, 120);
}

function createNoiseBuffer(ctx, type = "pink", durationSec = 4) {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * durationSec;
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  if (type === "brown") {
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 2.8;
    }
  } else {
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
      b6 = white * 0.115926;
    }
  }

  const fadeSamples = Math.floor(sampleRate * 0.15);
  for (let i = 0; i < fadeSamples; i++) {
    const t = i / fadeSamples;
    data[i] = data[i] * t + data[length - fadeSamples + i] * (1 - t);
  }

  return buffer;
}

function startLluviaSound(ctx, dest) {
  const rainBuf = createNoiseBuffer(ctx, "pink", 5);
  const src = ctx.createBufferSource();
  src.buffer = rainBuf;
  src.loop = true;

  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 140;

  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 950;
  lp.Q.value = 0.5;

  const rainGain = ctx.createGain();
  rainGain.gain.value = 0.85;

  src.connect(hp);
  hp.connect(lp);
  lp.connect(rainGain);
  rainGain.connect(dest);
  src.start();
  activeAmbientNodes.push(src, hp, lp, rainGain);

  const dropTimer = setInterval(() => {
    if (activeSoundMode !== "lluvia") return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    const baseFreq = 900 + Math.random() * 900;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.35, now + 0.055);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.018 * Math.random(), now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + 0.07);
  }, 380);
  activeAmbientTimers.push(dropTimer);
}

function startHogueraSound(ctx, dest) {
  const fireBuf = createNoiseBuffer(ctx, "brown", 4);
  const src = ctx.createBufferSource();
  src.buffer = fireBuf;
  src.loop = true;

  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 190;

  const fireGain = ctx.createGain();
  fireGain.gain.value = 0.9;

  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = 0.35;
  lfoGain.gain.value = 0.18;
  lfo.connect(lfoGain);
  lfoGain.connect(fireGain.gain);

  src.connect(lp);
  lp.connect(fireGain);
  fireGain.connect(dest);
  src.start();
  lfo.start();
  activeAmbientNodes.push(src, lp, fireGain, lfo, lfoGain);

  const crackleBuf = createNoiseBuffer(ctx, "pink", 1);
  const crackleTimer = setInterval(() => {
    if (activeSoundMode !== "hoguera" || Math.random() > 0.62) return;
    const now = ctx.currentTime;
    const burst = ctx.createBufferSource();
    burst.buffer = crackleBuf;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1600 + Math.random() * 2200;
    bp.Q.value = 3.5;

    const g = ctx.createGain();
    const peak = 0.12 + Math.random() * 0.22;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peak, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.035 + Math.random() * 0.04);

    burst.connect(bp);
    bp.connect(g);
    g.connect(dest);
    burst.start(now, Math.random() * 0.7, 0.09);
  }, 240);
  activeAmbientTimers.push(crackleTimer);
}

function startOndasAlfaSound(ctx, dest) {
  const merger = ctx.createChannelMerger(2);

  const oscL = ctx.createOscillator();
  const oscR = ctx.createOscillator();
  oscL.type = "sine";
  oscR.type = "sine";
  oscL.frequency.value = 200;
  oscR.frequency.value = 210; // Diferencia de 10 Hz = Ondas Alfa

  const harmL = ctx.createOscillator();
  const harmR = ctx.createOscillator();
  harmL.type = "sine";
  harmR.type = "sine";
  harmL.frequency.value = 400;
  harmR.frequency.value = 410;

  const baseGainL = ctx.createGain();
  const baseGainR = ctx.createGain();
  baseGainL.gain.value = 0.24;
  baseGainR.gain.value = 0.24;

  const harmGainL = ctx.createGain();
  const harmGainR = ctx.createGain();
  harmGainL.gain.value = 0.055;
  harmGainR.gain.value = 0.055;

  const breath = ctx.createOscillator();
  const breathDepth = ctx.createGain();
  breath.frequency.value = 0.12;
  breathDepth.gain.value = 0.03;
  breath.connect(breathDepth);
  breathDepth.connect(harmGainL.gain);
  breathDepth.connect(harmGainR.gain);

  oscL.connect(baseGainL);
  oscR.connect(baseGainR);
  harmL.connect(harmGainL);
  harmR.connect(harmGainR);

  baseGainL.connect(merger, 0, 0);
  harmGainL.connect(merger, 0, 0);
  baseGainR.connect(merger, 0, 1);
  harmGainR.connect(merger, 0, 1);

  merger.connect(dest);

  oscL.start();
  oscR.start();
  harmL.start();
  harmR.start();
  breath.start();

  activeAmbientNodes.push(
    oscL, oscR, harmL, harmR, breath,
    baseGainL, baseGainR, harmGainL, harmGainR,
    breathDepth, merger
  );
}

function setAmbientMode(newMode) {
  const ctx = ensureAudioGraph();
  const targetMode = activeSoundMode === newMode ? null : newMode;
  activeSoundMode = targetMode;

  document.body.classList.remove("mode-lluvia", "mode-hoguera", "mode-alfa");
  if (targetMode) {
    document.body.classList.add(`mode-${targetMode}`);
  }

  soundBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.sound === targetMode);
  });

  stopAmbientSoundNodes();

  const p = PERSONATGES[personatgeActual];
  if (!targetMode) {
    escriureDialeg(p.soOff);
    return;
  }

  if (ctx && ambientBusGain) {
    const startNodes = () => {
      if (activeSoundMode !== targetMode) return;
      const now = ctx.currentTime;
      ambientBusGain.gain.cancelScheduledValues(now);
      ambientBusGain.gain.setValueAtTime(0.0001, now);
      ambientBusGain.gain.linearRampToValueAtTime(1.0, now + 0.55);

      if (targetMode === "lluvia") {
        startLluviaSound(ctx, ambientBusGain);
      } else if (targetMode === "hoguera") {
        startHogueraSound(ctx, ambientBusGain);
      } else if (targetMode === "alfa") {
        startOndasAlfaSound(ctx, ambientBusGain);
      }
    };

    if (ctx.state === "running") {
      startNodes();
    } else {
      ctx.resume().then(startNodes).catch(() => {});
    }
  }

  escriureDialeg(p.modesSo[targetMode]);
}

// ============================================================================
// CAPA OPCIONAL DE MÚSICA SUAVE DE ESTUDIO (Acordes cálidos estilo Animal Crossing)
// ============================================================================
const COZY_CHORDS = [
  [174.61, 220.00, 261.63, 329.63], // Fmaj7
  [164.81, 196.00, 246.94, 293.66], // Em7
  [146.83, 174.61, 220.00, 261.63], // Dm7
  [130.81, 196.00, 246.94, 329.63]  // Cmaj7
];

function playCozyChordStep(ctx) {
  if (!isMusicEnabled || !musicBusGain) return;
  const chord = COZY_CHORDS[musicChordIndex % COZY_CHORDS.length];
  musicChordIndex++;

  const now = ctx.currentTime;
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 680;
  lp.connect(musicBusGain);

  chord.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();
    osc.type = idx === 0 ? "sine" : "triangle";
    osc.frequency.setValueAtTime(freq, now + idx * 0.08);

    const peak = idx === 0 ? 0.055 : 0.032;
    noteGain.gain.setValueAtTime(0.0001, now + idx * 0.08);
    noteGain.gain.linearRampToValueAtTime(peak, now + idx * 0.08 + 0.9);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.3);

    osc.connect(noteGain);
    noteGain.connect(lp);
    osc.start(now + idx * 0.08);
    osc.stop(now + 4.4);
  });
}

function toggleCozyMusic() {
  const ctx = ensureAudioGraph();
  isMusicEnabled = !isMusicEnabled;
  btnMusicToggle.classList.toggle("active", isMusicEnabled);

  if (musicIntervalId) {
    clearInterval(musicIntervalId);
    musicIntervalId = null;
  }

  const p = PERSONATGES[personatgeActual];
  if (!isMusicEnabled) {
    if (ctx && musicBusGain) {
      const now = ctx.currentTime;
      musicBusGain.gain.cancelScheduledValues(now);
      musicBusGain.gain.setTargetAtTime(0.0001, now, 0.25);
    }
    escriureDialeg(p.musicaOff);
    return;
  }

  if (ctx && musicBusGain) {
    const beginMusic = () => {
      if (!isMusicEnabled) return;
      const now = ctx.currentTime;
      musicBusGain.gain.cancelScheduledValues(now);
      musicBusGain.gain.setValueAtTime(0.0001, now);
      musicBusGain.gain.linearRampToValueAtTime(0.85, now + 0.6);
      playCozyChordStep(ctx);
      musicIntervalId = setInterval(() => {
        if (isMusicEnabled && ctx.state === "running") {
          playCozyChordStep(ctx);
        }
      }, 4500);
    };

    if (ctx.state === "running") {
      beginMusic();
    } else {
      ctx.resume().then(beginMusic).catch(() => {});
    }
  }

  escriureDialeg(p.musicaOn);
}

volumeSlider.addEventListener("input", () => {
  const v = getSliderVolume();
  volIcon.textContent = v === 0 ? "🔇" : v < 0.4 ? "🔉" : "🔊";
  if (audioCtx && masterBusGain) {
    masterBusGain.gain.setTargetAtTime(v, audioCtx.currentTime, 0.05);
  }
});

// ============================================================================
// PERSONALIDADES Y DIÁLOGOS (Canela & Bella)
// ============================================================================
const PERSONATGES = {
  canela: {
    etiqueta: "Canela 🍃",
    isBella: false,
    salutacioCanvi: "¡Hola! Ya tengo los apuntes listos y tu taza calentita. ¡Cuando quieras empezamos! 🍵",
    consells: [
      "Tengo los apuntes listos y tu taza calentita. ¡Cuando quieras empezamos! 🍵",
      "Recuerda mantener la espalda recta y beber un poquito de agua. ¡Vas genial! 🍃",
      "Cada bloque completado te acerca un pasito más a dominar todo el temario. ✨",
      "Si te atascas en un concepto difícil, respira hondo y divídelo en partes pequeñas. ✏️",
      "¡Aquí sigo tomando notas a tu lado! Tú concéntrate que yo vigilo el reloj. ⏰"
    ],
    iniciEstudi: (mat, mins) => `¡Empezamos con ${mat} (${mins} min)! Yo me quedo aquí tomando apuntes contigo. ✏️🍃`,
    iniciDescans: (mins) => `¡A descansar ${mins} min! Aprovecha para desconectar un ratito. 🍵`,
    pausa: "Temporizador en pausa. Aquí te espero sin prisa hasta que vuelvas. ☕",
    blocCompletat: (mins, breakMins) => `¡Bloque completado! Has estudiado ${mins} min seguidos. ¡Te toca ${breakMins} min de descanso! 🍵✨`,
    descansAcabat: (num, mat, mins) => `¡Descanso terminado! Vamos a por el Bloque ${num} · ${mat} (${mins} min). ¡Tú puedes! 🍃`,
    llestEstudi: (num, mat, mins) => `Listos para el Bloque ${num} · ${mat} (${mins} min). ¡Dale a Iniciar cuando quieras! ✏️`,
    llestDescans: (mins) => `Modo descanso activado (${mins} min). Estira los hombros y descansa la vista. 🌙`,
    novaMateria: (mat) => `¡Apuntado! Preparamos la mesa para estudiar ${mat}. 📖`,
    modesSo: {
      lluvia: "🌧️ Modo Lluvia activado: qué paz da escuchar las gotitas caer en la ventana mientras estudias.",
      hoguera: "🔥 Modo Hoguera activado: he encendido la lamparita y el fuego para una sesión súper acogedora.",
      alfa: "🧠 Modo Ondas Alfa (10 Hz) activado: frecuencia suave ideal para concentración profunda."
    },
    soOff: "☀️ Sonido ambiente apagado. ¡Volvemos a la luz natural del día!",
    musicaOn: "🎵 Música suave de estudio activada. Puedes combinarla con Lluvia, Hoguera u Ondas Alfa.",
    musicaOff: "🎵 Música suave pausada."
  },
  bella: {
    etiqueta: "Bella 🐶",
    isBella: true,
    salutacioCanvi: "¡Guau, guau! Soy Bella 🐾 Ya tengo mis patitas encima de la libreta. ¡Estudiemos juntas! 💖",
    consells: [
      "¡Guau! Ya tengo mis patitas listas en los apuntes. ¡Cuando quieras empezamos! 🐾",
      "Muevo la colita cada vez que avanzas un tema. ¡Lo estás haciendo súper bien! 🐶✨",
      "Cuando acabemos este bloque me merezco una chuche y tú un descansito bien rico. 🦴💖",
      "Aquí me quedo bien quietecita con mi lacito puesto para darte mucha suerte. 🎀📖",
      "Respira hondo, bebe agüita y a por todas. ¡Bella confía un montón en ti! 🐾🌟"
    ],
    iniciEstudi: (mat, mins) => `¡Guau! ¡A por ${mat} (${mins} min)! Me pongo súper concentrada con mis patitas. 🐾✏️`,
    iniciDescans: (mins) => `¡Hora de estirar las patitas ${mins} min! Descansa la vista, te lo has ganado. 🦴💤`,
    pausa: "Pausa activada. Me quedo aquí haciéndote compañía hasta que quieras seguir. 🐶💕",
    blocCompletat: (mins, breakMins) => `¡Guau, guau! ¡${mins} min completados! ¡Disfruta tus ${breakMins} min de descanso! 🐾🎉`,
    descansAcabat: (num, mat, mins) => `¡Se acabó la siestecita! Vamos a por el Bloque ${num} · ${mat} (${mins} min). ¡Ánimo! 🐶✨`,
    llestEstudi: (num, mat, mins) => `¡Lista para el Bloque ${num} · ${mat} (${mins} min)! Pulsa Iniciar cuando quieras. 🐾📖`,
    llestDescans: (mins) => `Modo descanso puesto (${mins} min). Estira un poco la espalda y tómate un respiro. 🌙🐾`,
    novaMateria: (mat) => `¡Guau! Apuntado en mi libreta: toca estudiar ${mat}. 🎀📖`,
    modesSo: {
      lluvia: "🌧️ ¡Modo Lluvia! Qué gustito estar aquí dentro escuchando llover con mis orejitas atentas. 🐶💧",
      hoguera: "🔥 ¡Modo Hoguera! Qué calentito se está junto al fuego con la lamparita encendida. 🐾✨",
      alfa: "🧠 ¡Ondas Alfa activadas! Me pongo en modo máxima concentración contigo. ¡Tú puedes! 🐶💫"
    },
    soOff: "☀️ ¡Sonido apagado! Qué solecito más agradable entra por la ventana. 🐾",
    musicaOn: "🎵 ¡Música acogedora encendida! Combínala con Lluvia, Hoguera u Ondas Alfa cuando quieras. 🐶🎶",
    musicaOff: "🎵 ¡Música pausada! Sigo aquí contigo."
  }
};

let personatgeActual = localStorage.getItem("pomodoro_cozy_character") || "canela";
if (!PERSONATGES[personatgeActual]) personatgeActual = "canela";
let fraseIdx = 0;

function playCozyChime(type = "start") {
  try {
    const ctx = ensureAudioGraph();
    if (!ctx) return;
    const notes =
      type === "finish"
        ? [523.25, 659.25, 783.99, 1046.5]
        : type === "switch"
        ? [659.25, 880.0, 1046.5]
        : type === "start"
        ? [587.33, 880.0]
        : [440.0, 392.0];

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.1);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + i * 0.1 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.1 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.1);
      osc.stop(ctx.currentTime + i * 0.1 + 0.35);
    });
  } catch (e) {}
}

function escriureDialeg(text) {
  if (typingInterval) clearInterval(typingInterval);
  dialegText.textContent = "";
  let i = 0;
  typingInterval = setInterval(() => {
    dialegText.textContent += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(typingInterval);
      typingInterval = null;
    }
  }, 18);
}

function seleccionarPersonatge(nouPersonatge, ambSo = true) {
  if (!PERSONATGES[nouPersonatge]) return;
  personatgeActual = nouPersonatge;
  localStorage.setItem("pomodoro_cozy_character", personatgeActual);
  fraseIdx = 0;

  const data = PERSONATGES[personatgeActual];
  btnCharCanela.classList.toggle("active", personatgeActual === "canela");
  btnCharBella.classList.toggle("active", personatgeActual === "bella");

  svgCanela.classList.toggle("hidden", personatgeActual !== "canela");
  svgBella.classList.toggle("hidden", personatgeActual !== "bella");

  const activeSvg = personatgeActual === "canela" ? svgCanela : svgBella;
  activeSvg.classList.remove("active-pop");
  void activeSvg.offsetWidth;
  activeSvg.classList.add("active-pop");

  dialegNom.textContent = data.etiqueta;
  dialegNom.classList.toggle("badge-bella", data.isBella);
  dialegBox.classList.toggle("tema-bella", data.isBella);

  if (ambSo) playCozyChime("switch");
  escriureDialeg(data.salutacioCanvi);
}

// ============================================================================
// ACTUALIZACIÓN DE UI Y RENDERIZADO DE BLOQUES
// ============================================================================
function actualitzarTempsAvui() {
  const h = Math.floor(minutsEstudiatsAvui / 60);
  const m = String(minutsEstudiatsAvui % 60).padStart(2, "0");
  hoyTiempoEl.textContent = `${h}h ${m}m`;
}

function updatePresetHighlight() {
  const blk = getCurrentBlock();
  presetChips.forEach((chip) => {
    const s = Number(chip.dataset.study);
    const b = Number(chip.dataset.break);
    chip.classList.toggle("active", s === blk.studyMin && b === blk.breakMin);
  });
}

function actualitzarBloqueUI() {
  const blk = getCurrentBlock();
  const totalBloques = blocksQueue.length;
  bloqueTitulo.textContent = `Bloque ${activeBlockIndex + 1}/${totalBloques} · ${blk.name}`;
  badgeConfig.textContent = `${blk.studyMin}/${blk.breakMin} min`;
  inputEstudio.value = blk.studyMin;
  inputDescanso.value = blk.breakMin;
  updatePresetHighlight();
  renderBlocksList();
}

function renderBlocksList() {
  blocksCountEl.textContent = String(blocksQueue.length);
  blocksListEl.innerHTML = "";

  blocksQueue.forEach((blk, idx) => {
    const li = document.createElement("li");
    li.className = "block-item";
    if (idx === activeBlockIndex) li.classList.add("active");
    if (blk.done) li.classList.add("done");

    const statusIcon = blk.done ? "✅" : idx === activeBlockIndex ? "⏳" : "📖";
    const studyLabel = formatDurationBadge(blk.studyMin);
    const breakLabel = `${blk.breakMin}m`;

    li.innerHTML = `
      <div class="block-item-main">
        <span class="block-status-icon">${statusIcon}</span>
        <div class="block-item-text">
          <span class="block-item-name">${idx + 1}. ${escapeHtml(blk.name)}</span>
          <span class="block-item-times">${studyLabel} estudio · ${breakLabel} descanso</span>
        </div>
      </div>
      <div class="block-item-actions">
        <button class="block-del-btn" type="button" title="Eliminar bloque" aria-label="Eliminar bloque">✕</button>
      </div>
    `;

    li.addEventListener("click", (e) => {
      if (e.target.closest(".block-del-btn")) return;
      seleccionarBloque(idx);
    });

    li.querySelector(".block-del-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      eliminarBloque(idx);
    });

    blocksListEl.appendChild(li);
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function actualitzarPantalla() {
  const totalSec = Math.max(0, Math.floor(segonsRestants));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;

  let formattedTime;
  if (mins >= 60) {
    const h = Math.floor(mins / 60);
    const remM = String(mins % 60).padStart(2, "0");
    const remS = String(secs).padStart(2, "0");
    formattedTime = `${h}:${remM}:${remS}`;
  } else {
    formattedTime = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  display.textContent = formattedTime;
  document.title = `${formattedTime} · Pomodoro Cozy`;

  const pct = segonsTotals > 0 ? ((segonsTotals - totalSec) / segonsTotals) * 100 : 0;
  progressFill.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}

// ============================================================================
// CONTROL DEL TEMPORIZADOR (SIN DESFASE EN SEGUNDO PLANO)
// ============================================================================
function aturarTemporitzador() {
  isRunning = false;
  endTimestamp = null;
  cancelScheduledFinishChime();
  if (tickIntervalId) {
    clearInterval(tickIntervalId);
    tickIntervalId = null;
  }
  btnIniciar.textContent = "▶ Iniciar";
}

function syncTimerWithClock() {
  if (!isRunning || !endTimestamp) return;
  const remainingMs = endTimestamp - Date.now();
  if (remainingMs > 0) {
    const nextSec = Math.ceil(remainingMs / 1000);
    if (nextSec !== segonsRestants) {
      segonsRestants = nextSec;
      actualitzarPantalla();
    }
  } else {
    segonsRestants = 0;
    actualitzarPantalla();
    canviarModo(modo === "estudio" ? "descanso" : "estudio", true);
  }
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    if (isRunning) syncTimerWithClock();
    if (audioCtx && (activeSoundMode || isMusicEnabled) && audioCtx.state !== "running") {
      audioCtx.resume().catch(() => {});
    }
  }
});

window.addEventListener("focus", () => {
  if (isRunning) syncTimerWithClock();
  if (audioCtx && (activeSoundMode || isMusicEnabled) && audioCtx.state !== "running") {
    audioCtx.resume().catch(() => {});
  }
});

window.addEventListener("pageshow", () => {
  if (isRunning) syncTimerWithClock();
});

function canviarModo(nouModo, completat = false) {
  aturarTemporitzador();
  const p = PERSONATGES[personatgeActual];
  const blk = getCurrentBlock();

  if (completat) {
    if (modo === "estudio") {
      minutsEstudiatsAvui += blk.studyMin;
      localStorage.setItem(todayKey, String(minutsEstudiatsAvui));
      actualitzarTempsAvui();
      blk.done = true;
      saveBlocksQueue();
    } else {
      const nextPending = blocksQueue.findIndex((b, idx) => idx > activeBlockIndex && !b.done);
      if (nextPending !== -1) {
        activeBlockIndex = nextPending;
      } else {
        const firstPending = blocksQueue.findIndex((b) => !b.done);
        if (firstPending !== -1) {
          activeBlockIndex = firstPending;
        }
      }
      saveBlocksQueue();
    }
  }

  const currentBlk = getCurrentBlock();
  modo = nouModo;
  tabEstudio.classList.toggle("active", modo === "estudio");
  tabDescanso.classList.toggle("active", modo === "descanso");
  tabDescanso.classList.toggle("descanso-active", modo === "descanso");
  progressFill.classList.toggle("descanso", modo === "descanso");

  segonsTotals = (modo === "estudio" ? currentBlk.studyMin : currentBlk.breakMin) * 60;
  segonsRestants = segonsTotals;

  actualitzarBloqueUI();
  actualitzarPantalla();

  if (completat) {
    playCozyChime("finish");
    escriureDialeg(
      modo === "descanso"
        ? p.blocCompletat(blk.studyMin, blk.breakMin)
        : p.descansAcabat(activeBlockIndex + 1, currentBlk.name, currentBlk.studyMin)
    );
  } else {
    escriureDialeg(
      modo === "estudio"
        ? p.llestEstudi(activeBlockIndex + 1, currentBlk.name, currentBlk.studyMin)
        : p.llestDescans(currentBlk.breakMin)
    );
  }
}

function seleccionarBloque(index) {
  if (index < 0 || index >= blocksQueue.length) return;
  aturarTemporitzador();
  activeBlockIndex = index;
  blocksQueue[activeBlockIndex].done = false;
  saveBlocksQueue();

  modo = "estudio";
  tabEstudio.classList.add("active");
  tabDescanso.classList.remove("active", "descanso-active");
  progressFill.classList.remove("descanso");

  const blk = getCurrentBlock();
  segonsTotals = blk.studyMin * 60;
  segonsRestants = segonsTotals;

  actualitzarBloqueUI();
  actualitzarPantalla();
  escriureDialeg(
    PERSONATGES[personatgeActual].llestEstudi(activeBlockIndex + 1, blk.name, blk.studyMin)
  );
}

function eliminarBloque(index) {
  if (blocksQueue.length <= 1) {
    escriureDialeg("¡Necesitas mantener al menos 1 bloque en tu sesión! Puedes editar sus minutos arriba. ✏️");
    return;
  }
  const wasActive = index === activeBlockIndex;
  blocksQueue.splice(index, 1);
  if (activeBlockIndex >= blocksQueue.length) {
    activeBlockIndex = blocksQueue.length - 1;
  } else if (index < activeBlockIndex) {
    activeBlockIndex--;
  }
  saveBlocksQueue();

  if (wasActive) {
    aturarTemporitzador();
    modo = "estudio";
    tabEstudio.classList.add("active");
    tabDescanso.classList.remove("active", "descanso-active");
    progressFill.classList.remove("descanso");
    const blk = getCurrentBlock();
    segonsTotals = blk.studyMin * 60;
    segonsRestants = segonsTotals;
    actualitzarPantalla();
  }
  actualitzarBloqueUI();
}

// ============================================================================
// EVENTOS DE CONTROLES Y PLANIFICADOR
// ============================================================================
btnIniciar.addEventListener("click", () => {
  const p = PERSONATGES[personatgeActual];
  const blk = getCurrentBlock();

  if (isRunning) {
    syncTimerWithClock();
    aturarTemporitzador();
    playCozyChime("pause");
    escriureDialeg(p.pausa);
    return;
  }

  isRunning = true;
  endTimestamp = Date.now() + segonsRestants * 1000;
  playCozyChime("start");
  scheduleFinishChimeInSeconds(segonsRestants);
  btnIniciar.textContent = "⏸ Pausar";

  escriureDialeg(
    modo === "estudio"
      ? p.iniciEstudi(blk.name, blk.studyMin)
      : p.iniciDescans(blk.breakMin)
  );

  tickIntervalId = setInterval(syncTimerWithClock, 250);
});

btnReiniciar.addEventListener("click", () => canviarModo(modo, false));
btnSaltar.addEventListener("click", () => canviarModo(modo === "estudio" ? "descanso" : "estudio", false));

function applyTimesToActiveBlock(studyVal, breakVal) {
  const blk = getCurrentBlock();
  blk.studyMin = Math.max(1, Math.min(240, Number(studyVal) || 25));
  blk.breakMin = Math.max(1, Math.min(60, Number(breakVal) || 5));
  saveBlocksQueue();
  canviarModo(modo, false);
  escriureDialeg(`¡Bloque actualizado a ${blk.studyMin} min estudio / ${blk.breakMin} min descanso! 📋`);
}

btnAplicar.addEventListener("click", () => {
  applyTimesToActiveBlock(inputEstudio.value, inputDescanso.value);
});

presetChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    applyTimesToActiveBlock(chip.dataset.study, chip.dataset.break);
  });
});

tabEstudio.addEventListener("click", () => canviarModo("estudio", false));
tabDescanso.addEventListener("click", () => canviarModo("descanso", false));

// Formulario para añadir nuevos bloques a la cola
btnToggleAddBlock.addEventListener("click", () => {
  addBlockForm.classList.toggle("hidden");
  if (!addBlockForm.classList.contains("hidden")) {
    newBlockNameInput.focus();
  }
});

btnCancelAddBlock.addEventListener("click", () => {
  addBlockForm.classList.add("hidden");
});

miniChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    newBlockStudyInput.value = chip.dataset.study;
    newBlockBreakInput.value = chip.dataset.break;
  });
});

btnSaveNewBlock.addEventListener("click", () => {
  const rawName = newBlockNameInput.value.trim();
  const studyMin = Math.max(1, Math.min(240, Number(newBlockStudyInput.value) || 50));
  const breakMin = Math.max(1, Math.min(60, Number(newBlockBreakInput.value) || 10));
  const name = rawName || `Bloque ${blocksQueue.length + 1}`;

  blocksQueue.push({
    id: Date.now(),
    name,
    studyMin,
    breakMin,
    done: false
  });
  saveBlocksQueue();
  newBlockNameInput.value = "";
  addBlockForm.classList.add("hidden");
  actualitzarBloqueUI();
  escriureDialeg(`¡Añadido "${name}" (${formatDurationBadge(studyMin)} + ${breakMin}m descanso) a tu plan! 📚✨`);
});

btnCharCanela.addEventListener("click", () => {
  if (personatgeActual !== "canela") seleccionarPersonatge("canela", true);
});

btnCharBella.addEventListener("click", () => {
  if (personatgeActual !== "bella") seleccionarPersonatge("bella", true);
});

soundBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    setAmbientMode(btn.dataset.sound);
  });
});

btnMusicToggle.addEventListener("click", toggleCozyMusic);

bloqueTitulo.addEventListener("click", () => {
  const blk = getCurrentBlock();
  const novaMateria = prompt("Nombre de la asignatura o bloque:", blk.name);
  if (novaMateria && novaMateria.trim()) {
    blk.name = novaMateria.trim();
    saveBlocksQueue();
    actualitzarBloqueUI();
    escriureDialeg(PERSONATGES[personatgeActual].novaMateria(blk.name));
  }
});

function seguentFrase() {
  const consells = PERSONATGES[personatgeActual].consells;
  fraseIdx = (fraseIdx + 1) % consells.length;
  escriureDialeg(consells[fraseIdx]);
}

dialegBox.addEventListener("click", seguentFrase);
canelaClick.addEventListener("click", seguentFrase);

// Inicialización
actualitzarTempsAvui();
actualitzarBloqueUI();
actualitzarPantalla();
seleccionarPersonatge(personatgeActual, false);
