const display = document.getElementById("timer-display");
const progressFill = document.getElementById("progress-fill");
const pomodoroCard = document.getElementById("pomodoro-card");
const btnIniciar = document.getElementById("btn-iniciar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnSaltar = document.getElementById("btn-saltar");
const btnAplicar = document.getElementById("btn-aplicar");
const inputEstudio = document.getElementById("input-estudio");
const inputDescanso = document.getElementById("input-descanso");
const badgeConfig = document.getElementById("badge-config");
const bloqueTitulo = document.getElementById("bloque-titulo");
const hoyTiempoEl = document.getElementById("hoy-tiempo");
const hoyLabelEl = document.getElementById("hoy-label");
const pillHoy = document.getElementById("pill-hoy");
const dialegText = document.getElementById("dialeg-text");
const dialegNom = document.getElementById("dialeg-nom");
const dialegBox = document.getElementById("dialeg-box");
const canelaClick = document.getElementById("canela-click");
const tabEstudio = document.getElementById("tab-estudio");
const tabDescanso = document.getElementById("tab-descanso");
const presetChips = document.querySelectorAll(".preset-chip");
const bgAudioBridge = document.getElementById("bg-audio-bridge");

// Elementos de idioma
const btnLangCa = document.getElementById("btn-lang-ca");
const btnLangEs = document.getElementById("btn-lang-es");

// Elementos de aviso visual y modo continuo
const phaseAlertBanner = document.getElementById("phase-alert-banner");
const alertBannerIcon = document.getElementById("alert-banner-icon");
const alertBannerTitle = document.getElementById("alert-banner-title");
const alertBannerSub = document.getElementById("alert-banner-sub");
const alertBannerClose = document.getElementById("alert-banner-close");
const btnAutoContinue = document.getElementById("btn-auto-continue");
const btnTestAlert = document.getElementById("btn-test-alert");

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

// Etiquetas traducibles extra
const plannerTitleLabel = document.getElementById("planner-title-label");
const quickAddLabel = document.getElementById("quick-add-label");
const labelInputEstudio = document.getElementById("label-input-estudio");
const labelInputDescanso = document.getElementById("label-input-descanso");
const labelNewName = document.getElementById("label-new-name");
const labelNewStudy = document.getElementById("label-new-study");
const labelNewBreak = document.getElementById("label-new-break");
const pillVolume = document.getElementById("pill-volume");

// Selector de personaje
const btnCharCanela = document.getElementById("btn-char-canela");
const btnCharBella = document.getElementById("btn-char-bella");
const svgCanela = document.getElementById("svg-canela");
const svgBella = document.getElementById("svg-bella");

// Selector de 3 modos de sonido ambiental + música suave
const soundBtns = document.querySelectorAll(".sound-btn");
const btnSoundLluvia = document.getElementById("btn-sound-lluvia");
const btnSoundHoguera = document.getElementById("btn-sound-hoguera");
const btnSoundAlfa = document.getElementById("btn-sound-alfa");
const btnMusicToggle = document.getElementById("btn-music-toggle");
const volumeSlider = document.getElementById("sound-volume");
const volIcon = document.getElementById("vol-icon");

// ============================================================================
// SISTEMA BILINGÜE (CATALÀ 'ca' <-> CASTELLANO 'es')
// ============================================================================
const LANG_STORAGE_KEY = "pomodoro_cozy_lang_v1";
let currentLang = localStorage.getItem(LANG_STORAGE_KEY) || "ca";
if (currentLang !== "ca" && currentLang !== "es") currentLang = "ca";

const I18N = {
  ca: {
    hoyLabel: "Avui:",
    hoyTooltip: "Temps total estudiat avui",
    soundLluvia: "🌧️ Pluja",
    soundLluviaTip: "So suau de pluja a la finestra",
    soundHoguera: "🔥 Foguera",
    soundHogueraTip: "Ambient nocturn amb crepitar de foguera",
    soundAlfa: "🧠 Ones Alfa",
    soundAlfaTip: "Ones Alfa 10 Hz per a concentració profunda",
    music: "🎵 Música",
    musicTip: "Afegir acords suaus de música d'estudi",
    volumeTip: "Volum del so i la música",
    charHoverTip: "Fes clic per parlar amb la teva companya",
    dialegHoverTip: "Fes clic per veure un altre consell",
    tabEstudio: "📖 ESTUDI",
    tabDescanso: "🌙 DESCANS",
    blockWord: "Bloc",
    blockTitleTip: "Fes clic per canviar el nom del bloc actual",
    inputEstudio: "Estudi (min)",
    inputDescanso: "Descans (min)",
    aplicar: "Aplicar",
    iniciar: "▶ Iniciar",
    pausar: "⏸ Pausar",
    reiniciar: "↻ Reiniciar",
    saltar: "⏭ Saltar",
    autoOn: "🔁 Seguit: ON",
    autoOff: "⏸ Seguit: OFF",
    autoTip: "En acabar estudi passa sol a descans, i després al següent bloc sense tocar Play",
    testAlert: "🔔 Provar avís",
    testAlertTip: "Escolta i comprova l'avís de canvi de fase",
    plannerTitle: "Pla de blocs",
    addBlockBtn: "+ Afegir bloc",
    quickLabel: "Ràpid:",
    newNameLabel: "Assignatura / Tema",
    newNamePlaceholder: "Ex. Fisiologia",
    cancel: "Cancel·lar",
    saveBlock: "✓ Afegir a la cua",
    deleteBlockTip: "Eliminar bloc",
    itemStudy: "estudi",
    itemBreak: "descans",
    flashBreak: "🔔 DESCANS! · ",
    flashStudy: "🔔 A ESTUDIAR! · ",
    flashDone: "🎉 COMPLETAT! · ",
    autoOnMsg: "🔁 Mode seguit activat: en acabar estudi passaré sola a descans, i després al següent bloc sense tocar Play.",
    autoOffMsg: "⏸ Mode seguit desactivat: pausaré el rellotge en acabar cada fase fins que premis Iniciar.",
    testBannerTitle: "🌙 Exemple d'avís: Temps de descans!",
    testBannerSub: "Així t'avisaré en passar d'estudi a descans automàticament.",
    testDialogue: "🔔 Així sona i es veu l'avís quan canviem de fase!",
    allDoneTitle: "🎉 Tots els blocs completats!",
    allDoneSub: "Has acabat tota la teva sessió d'estudi planificada.",
    toBreakTitle: (m) => `🌙 Temps de descans! (${m} min)`,
    toBreakSubAuto: (name) => `Has completat "${name}". La pausa ha començat automàticament.`,
    toBreakSubManual: (name) => `Has completat "${name}". Prem Iniciar per al teu descans.`,
    toStudyTitle: (num, name) => `📖 Tornem a estudiar! Bloc ${num}: ${name}`,
    toStudySubAuto: (m) => `Bloc de ${m} min iniciat automàticament.`,
    toStudyTitleManual: (name) => `📖 Descans acabat! Següent: ${name}`,
    toStudySubManual: (m) => `Prem Iniciar per començar els teus ${m} min d'estudi.`,
    keepOneBlock: "Necessites mantenir com a mínim 1 bloc a la sessió! Pots editar-ne els minuts a dalt. ✏️",
    blockUpdated: (s, b) => `Bloc actualitzat a ${s} min estudi / ${b} min descans! 📋`,
    blockAdded: (name, sLabel, b) => `Afegit "${name}" (${sLabel} + ${b}m descans) al teu pla! 📚✨`,
    promptRename: "Nom de l'assignatura o bloc:",
    langSwitched: "Idioma canviat a català! 🍃✨"
  },
  es: {
    hoyLabel: "Hoy:",
    hoyTooltip: "Tiempo total estudiado hoy",
    soundLluvia: "🌧️ Lluvia",
    soundLluviaTip: "Sonido suave de lluvia en la ventana",
    soundHoguera: "🔥 Hoguera",
    soundHogueraTip: "Ambiente nocturno con crepitar de hoguera",
    soundAlfa: "🧠 Ondas Alfa",
    soundAlfaTip: "Ondas Alfa 10 Hz para concentración profunda",
    music: "🎵 Música",
    musicTip: "Añadir acordes suaves de música de estudio",
    volumeTip: "Volumen del sonido y la música",
    charHoverTip: "Haz clic para hablar con tu compañera",
    dialegHoverTip: "Haz clic para ver otro consejo",
    tabEstudio: "📖 ESTUDIO",
    tabDescanso: "🌙 DESCANSO",
    blockWord: "Bloque",
    blockTitleTip: "Haz clic para cambiar el nombre del bloque actual",
    inputEstudio: "Estudio (min)",
    inputDescanso: "Descanso (min)",
    aplicar: "Aplicar",
    iniciar: "▶ Iniciar",
    pausar: "⏸ Pausar",
    reiniciar: "↻ Reiniciar",
    saltar: "⏭ Saltar",
    autoOn: "🔁 Seguido: ON",
    autoOff: "⏸ Seguido: OFF",
    autoTip: "Al terminar estudio pasa solo a descanso, y luego al siguiente bloque sin tocar Play",
    testAlert: "🔔 Probar aviso",
    testAlertTip: "Escucha y comprueba el aviso de cambio de fase",
    plannerTitle: "Plan de bloques",
    addBlockBtn: "+ Añadir bloque",
    quickLabel: "Rápido:",
    newNameLabel: "Asignatura / Tema",
    newNamePlaceholder: "Ej. Fisiología",
    cancel: "Cancelar",
    saveBlock: "✓ Añadir a la cola",
    deleteBlockTip: "Eliminar bloque",
    itemStudy: "estudio",
    itemBreak: "descanso",
    flashBreak: "🔔 ¡DESCANSO! · ",
    flashStudy: "🔔 ¡A ESTUDIAR! · ",
    flashDone: "🎉 ¡COMPLETADO! · ",
    autoOnMsg: "🔁 Modo seguido activado: al acabar estudio pasaré sola a descanso, y luego al siguiente bloque sin tocar Play.",
    autoOffMsg: "⏸ Modo seguido desactivado: pausaré el reloj al acabar cada fase hasta que pulses Iniciar.",
    testBannerTitle: "🌙 Ejemplo de aviso: ¡Tiempo de descanso!",
    testBannerSub: "Así te avisaré al pasar de estudio a descanso automáticamente.",
    testDialogue: "🔔 ¡Así suena y se ve el aviso cuando cambiamos de fase!",
    allDoneTitle: "🎉 ¡Todos los bloques completados!",
    allDoneSub: "Has terminado toda tu sesión de estudio planificada.",
    toBreakTitle: (m) => `🌙 ¡Tiempo de descanso! (${m} min)`,
    toBreakSubAuto: (name) => `Has completado "${name}". La pausa ha empezado automáticamente.`,
    toBreakSubManual: (name) => `Has completado "${name}". Pulsa Iniciar para tu descanso.`,
    toStudyTitle: (num, name) => `📖 ¡Vuelta al estudio! Bloque ${num}: ${name}`,
    toStudySubAuto: (m) => `Bloque de ${m} min iniciado automáticamente.`,
    toStudyTitleManual: (name) => `📖 ¡Descanso terminado! Siguiente: ${name}`,
    toStudySubManual: (m) => `Pulsa Iniciar para comenzar tus ${m} min de estudio.`,
    keepOneBlock: "¡Necesitas mantener al menos 1 bloque en tu sesión! Puedes editar sus minutos arriba. ✏️",
    blockAdded: (name, sLabel, b) => `¡Añadido "${name}" (${sLabel} + ${b}m descanso) a tu plan! 📚✨`,
    blockUpdated: (s, b) => `¡Bloque actualizado a ${s} min estudio / ${b} min descanso! 📋`,
    promptRename: "Nombre de la asignatura o bloque:",
    langSwitched: "¡Idioma cambiado a castellano! 🍃✨"
  }
};

function t() {
  return I18N[currentLang];
}

// ============================================================================
// MODO CONTINUO (SEGUIDO SIN DARLE A PLAY)
// ============================================================================
const AUTO_CONTINUE_KEY = "pomodoro_cozy_auto_continue_v1";
let autoContinue = localStorage.getItem(AUTO_CONTINUE_KEY) !== "false";

function updateAutoContinueUI() {
  const tr = t();
  btnAutoContinue.textContent = autoContinue ? tr.autoOn : tr.autoOff;
  btnAutoContinue.title = tr.autoTip;
  btnAutoContinue.classList.toggle("off", !autoContinue);
}

btnAutoContinue.addEventListener("click", () => {
  autoContinue = !autoContinue;
  localStorage.setItem(AUTO_CONTINUE_KEY, String(autoContinue));
  updateAutoContinueUI();
  escriureDialeg(autoContinue ? t().autoOnMsg : t().autoOffMsg);
});

// ============================================================================
// ESTADO DE LA COLA DE BLOQUES DE ESTUDIO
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
  return currentLang === "ca"
    ? [
        { id: 1, name: "Anatomia", studyMin: 50, breakMin: 10, done: false },
        { id: 2, name: "Repàs profund", studyMin: 120, breakMin: 5, done: false }
      ]
    : [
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
    const defaultName = currentLang === "ca" ? "Estudi" : "Estudio";
    blocksQueue = [{ id: Date.now(), name: defaultName, studyMin: 50, breakMin: 10, done: false }];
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
let modo = "estudio";
let segonsTotals = getCurrentBlock().studyMin * 60;
let segonsRestants = segonsTotals;
let isRunning = false;
let endTimestamp = null;
let tickIntervalId = null;
let typingInterval = null;
let alertBannerTimeout = null;
let titleFlashTimeout = null;
let titleFlashPrefix = "";

const todayKey = "pomodoro_cozy_" + new Date().toISOString().slice(0, 10);
let minutsEstudiatsAvui = Number(localStorage.getItem(todayKey) || 0);

// ============================================================================
// MOTOR DE AUDIO CON PUENTE HTML5 MEDIASTREAM PARA IPAD CON PANTALLA BLOQUEADA
// ============================================================================
let audioCtx = null;
let masterBusGain = null;
let ambientBusGain = null;
let musicBusGain = null;
let finalOutputMixer = null;
let mediaStreamDest = null;
let isRoutedToMediaEl = false;
let keepAliveOsc = null;
let keepAliveGain = null;
let audioClockWatcherId = null;

let activeSoundMode = null;
let isMusicEnabled = false;

let activeAmbientNodes = [];
let activeAmbientTimers = [];
let musicIntervalId = null;
let musicChordIndex = 0;

function updateMediaSessionMetadata() {
  if (!("mediaSession" in navigator)) return;
  try {
    const blk = getCurrentBlock();
    const modeTag =
      modo === "estudio"
        ? currentLang === "ca"
          ? "Estudi"
          : "Estudio"
        : currentLang === "ca"
        ? "Descans"
        : "Descanso";

    const soundNames = {
      lluvia: currentLang === "ca" ? "Pluja" : "Lluvia",
      hoguera: currentLang === "ca" ? "Foguera" : "Hoguera",
      alfa: currentLang === "ca" ? "Ones Alfa" : "Ondas Alfa"
    };

    const parts = [`${modeTag} · ${blk.name}`];
    if (activeSoundMode) parts.push(soundNames[activeSoundMode]);
    if (isMusicEnabled) parts.push("Música");

    navigator.mediaSession.metadata = new MediaMetadata({
      title: parts.join(" · "),
      artist: "Canela & Bella · Pomodoro Cozy",
      album: "Pomodoro Cozy"
    });

    const hasAudioOrTimer = Boolean(activeSoundMode || isMusicEnabled || isRunning);
    navigator.mediaSession.playbackState = hasAudioOrTimer ? "playing" : "paused";
  } catch (e) {}
}

function setupMediaSessionHandlers() {
  if (!("mediaSession" in navigator)) return;
  try {
    navigator.mediaSession.setActionHandler("play", () => {
      activateBackgroundAudioBridge();
      if (audioCtx && audioCtx.state !== "running") {
        audioCtx.resume().catch(() => {});
      }
      if (bgAudioBridge && bgAudioBridge.paused) {
        bgAudioBridge.play().catch(() => {});
      }
      updateMediaSessionMetadata();
    });

    navigator.mediaSession.setActionHandler("pause", () => {
      if (bgAudioBridge && !bgAudioBridge.paused) {
        bgAudioBridge.pause();
      }
      if (audioCtx && audioCtx.state === "running") {
        audioCtx.suspend().catch(() => {});
      }
      if ("mediaSession" in navigator) {
        navigator.mediaSession.playbackState = "paused";
      }
    });
  } catch (e) {}
}

function ensureAudioGraph() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();

    finalOutputMixer = audioCtx.createGain();
    finalOutputMixer.gain.value = 1.0;
    finalOutputMixer.connect(audioCtx.destination);

    masterBusGain = audioCtx.createGain();
    masterBusGain.gain.value = getSliderVolume();
    masterBusGain.connect(finalOutputMixer);

    ambientBusGain = audioCtx.createGain();
    ambientBusGain.gain.value = 1.0;
    ambientBusGain.connect(masterBusGain);

    musicBusGain = audioCtx.createGain();
    musicBusGain.gain.value = 0.0001;
    musicBusGain.connect(masterBusGain);

    // Oscilador ultra-silencioso (inaudible) para que iPadOS mantenga vivo el stream
    // incluso si el temporizador corre sin sonido ambiental o entre acordes
    keepAliveOsc = audioCtx.createOscillator();
    keepAliveGain = audioCtx.createGain();
    keepAliveOsc.type = "sine";
    keepAliveOsc.frequency.value = 40;
    keepAliveGain.gain.value = 0.00001;
    keepAliveOsc.connect(keepAliveGain);
    keepAliveGain.connect(finalOutputMixer);
    keepAliveOsc.start();

    setupMediaSessionHandlers();
  }

  if (audioCtx.state === "suspended" || audioCtx.state === "interrupted") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function activateBackgroundAudioBridge() {
  const ctx = ensureAudioGraph();
  if (!ctx) return;

  if (ctx.state === "suspended" || ctx.state === "interrupted") {
    ctx.resume().catch(() => {});
  }

  if (bgAudioBridge && typeof ctx.createMediaStreamDestination === "function") {
    try {
      if (!mediaStreamDest) {
        mediaStreamDest = ctx.createMediaStreamDestination();
        finalOutputMixer.connect(mediaStreamDest);
        bgAudioBridge.srcObject = mediaStreamDest.stream;
      }

      if (bgAudioBridge.paused) {
        const playPromise = bgAudioBridge.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(() => {
              if (!isRoutedToMediaEl) {
                try {
                  finalOutputMixer.disconnect(ctx.destination);
                } catch (e) {}
                isRoutedToMediaEl = true;
              }
              updateMediaSessionMetadata();
            })
            .catch(() => {});
        }
      } else {
        updateMediaSessionMetadata();
      }
    } catch (e) {}
  }

  if (!audioClockWatcherId) {
    audioClockWatcherId = setInterval(() => {
      if (isRunning) syncTimerWithClock();
    }, 500);
  }
}

function unlockAudioOnFirstGesture() {
  activateBackgroundAudioBridge();
}

["pointerdown", "touchstart", "click"].forEach((evt) => {
  window.addEventListener(evt, unlockAudioOnFirstGesture, { passive: true });
});

function getSliderVolume() {
  return Number(volumeSlider.value) / 100;
}

// ============================================================================
// SISTEMA DE AVISO SONORO, VISUAL Y NOTIFICACIÓN AL CAMBIAR DE FASE
// ============================================================================
function playTransitionChime(alertType = "toBreak") {
  try {
    const ctx = ensureAudioGraph();
    if (!ctx) return;
    activateBackgroundAudioBridge();

    const triggerNotes = () => {
      const now = ctx.currentTime;
      let sequence;
      if (alertType === "toBreak") {
        sequence = [
          { freq: 659.25, t: 0.00, dur: 0.32 },
          { freq: 523.25, t: 0.14, dur: 0.32 },
          { freq: 392.00, t: 0.28, dur: 0.38 },
          { freq: 523.25, t: 0.44, dur: 0.55 },
          { freq: 659.25, t: 0.82, dur: 0.30 },
          { freq: 783.99, t: 0.98, dur: 0.65 }
        ];
      } else if (alertType === "toStudy") {
        sequence = [
          { freq: 523.25, t: 0.00, dur: 0.26 },
          { freq: 659.25, t: 0.13, dur: 0.26 },
          { freq: 783.99, t: 0.26, dur: 0.28 },
          { freq: 1046.50, t: 0.40, dur: 0.60 },
          { freq: 783.99, t: 0.72, dur: 0.24 },
          { freq: 1046.50, t: 0.88, dur: 0.65 }
        ];
      } else {
        sequence = [
          { freq: 523.25, t: 0.00, dur: 0.22 },
          { freq: 659.25, t: 0.12, dur: 0.22 },
          { freq: 783.99, t: 0.24, dur: 0.22 },
          { freq: 1046.50, t: 0.36, dur: 0.45 },
          { freq: 880.00, t: 0.66, dur: 0.25 },
          { freq: 1046.50, t: 0.84, dur: 0.75 }
        ];
      }

      const vol = Math.max(0.2, Math.min(0.48, getSliderVolume() * 0.6));
      const chimeDest = finalOutputMixer || ctx.destination;

      sequence.forEach((n) => {
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(n.freq, now + n.t);

        overtone.type = "triangle";
        overtone.frequency.setValueAtTime(n.freq * 2, now + n.t);

        const overtoneGain = ctx.createGain();
        overtoneGain.gain.value = 0.22;

        gain.gain.setValueAtTime(0.0001, now + n.t);
        gain.gain.exponentialRampToValueAtTime(vol, now + n.t + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.dur);

        osc.connect(gain);
        overtone.connect(overtoneGain);
        overtoneGain.connect(gain);
        gain.connect(chimeDest);

        osc.start(now + n.t);
        overtone.start(now + n.t);
        osc.stop(now + n.t + n.dur + 0.03);
        overtone.stop(now + n.t + n.dur + 0.03);
      });
    };

    if (ctx.state === "running") {
      triggerNotes();
    } else {
      ctx.resume().then(triggerNotes).catch(() => {});
    }
  } catch (e) {}
}

function showPhaseAlertBanner(alertType, title, subtitle) {
  if (alertBannerTimeout) clearTimeout(alertBannerTimeout);
  const tr = t();

  phaseAlertBanner.classList.remove("alert-descanso", "alert-estudio", "alert-completado");
  if (alertType === "toBreak") {
    alertBannerIcon.textContent = "🌙";
    phaseAlertBanner.classList.add("alert-descanso");
    titleFlashPrefix = tr.flashBreak;
  } else if (alertType === "toStudy") {
    alertBannerIcon.textContent = "📖";
    phaseAlertBanner.classList.add("alert-estudio");
    titleFlashPrefix = tr.flashStudy;
  } else {
    alertBannerIcon.textContent = "🎉";
    phaseAlertBanner.classList.add("alert-completado");
    titleFlashPrefix = tr.flashDone;
  }

  alertBannerTitle.textContent = title;
  alertBannerSub.textContent = subtitle;
  phaseAlertBanner.classList.add("visible");

  pomodoroCard.classList.remove("card-alert-flash");
  void pomodoroCard.offsetWidth;
  pomodoroCard.classList.add("card-alert-flash");

  if (navigator.vibrate) {
    try {
      navigator.vibrate([220, 110, 220]);
    } catch (e) {}
  }

  if ("Notification" in window && Notification.permission === "granted") {
    try {
      const notif = new Notification(title, {
        body: subtitle,
        tag: "pomodoro-cozy-phase",
        renotify: true
      });
      setTimeout(() => notif.close(), 8000);
    } catch (e) {}
  }

  if (titleFlashTimeout) clearTimeout(titleFlashTimeout);
  titleFlashTimeout = setTimeout(() => {
    titleFlashPrefix = "";
    actualitzarPantalla();
  }, 12000);

  alertBannerTimeout = setTimeout(() => {
    phaseAlertBanner.classList.remove("visible");
  }, 14000);
}

alertBannerClose.addEventListener("click", () => {
  phaseAlertBanner.classList.remove("visible");
  titleFlashPrefix = "";
  actualitzarPantalla();
});

btnTestAlert.addEventListener("click", () => {
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission().catch(() => {});
  }
  const tr = t();
  playTransitionChime("toBreak");
  showPhaseAlertBanner("toBreak", tr.testBannerTitle, tr.testBannerSub);
  escriureDialeg(tr.testDialogue);
});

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
    const ratio = i / fadeSamples;
    data[i] = data[i] * ratio + data[length - fadeSamples + i] * (1 - ratio);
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
  oscR.frequency.value = 210;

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

function getPersonaData() {
  return PERSONATGES[personatgeActual][currentLang];
}

function setAmbientMode(newMode) {
  const ctx = ensureAudioGraph();
  activateBackgroundAudioBridge();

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
  updateMediaSessionMetadata();

  const p = getPersonaData();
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
// CAPA OPCIONAL DE MÚSICA SUAVE DE ESTUDIO
// ============================================================================
const COZY_CHORDS = [
  [174.61, 220.00, 261.63, 329.63],
  [164.81, 196.00, 246.94, 293.66],
  [146.83, 174.61, 220.00, 261.63],
  [130.81, 196.00, 246.94, 329.63]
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
  activateBackgroundAudioBridge();

  isMusicEnabled = !isMusicEnabled;
  btnMusicToggle.classList.toggle("active", isMusicEnabled);

  if (musicIntervalId) {
    clearInterval(musicIntervalId);
    musicIntervalId = null;
  }

  updateMediaSessionMetadata();

  const p = getPersonaData();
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
// PERSONALIDADES Y DIÁLOGOS BILINGÜES (Canela & Bella en Català y Castellano)
// ============================================================================
const PERSONATGES = {
  canela: {
    etiqueta: "Canela 🍃",
    isBella: false,
    ca: {
      salutacioCanvi: "Hola! Ja tinc els apunts a punt i la teva tassa calentona. Quan vulguis comencem! 🍵",
      consells: [
        "Tinc els apunts a punt i la teva tassa calentona. Quan vulguis comencem! 🍵",
        "Recorda mantenir l'esquena recta i beure una mica d'aigua. Vas genial! 🍃",
        "Cada bloc completat t'apropa una miqueta més a dominar tot el temari. ✨",
        "Si t'encalles en un concepte difícil, respira fons i divideix-lo en parts petites. ✏️",
        "Aquí segueixo prenent notes al teu costat! Tu concentra't que jo vigilo el rellotge. ⏰"
      ],
      iniciEstudi: (mat, mins) => `Comencem amb ${mat} (${mins} min)! Jo em quedo aquí prenent apunts amb tu. ✏️🍃`,
      iniciDescans: (mins) => `A descansar ${mins} min! Aprofita per desconnectar una estoneta. 🍵`,
      pausa: "Temporitzador en pausa. Aquí t'espero sense pressa fins que tornis. ☕",
      blocCompletatAuto: (mins, breakMins) => `🔔 Temps de descans! Has completat ${mins} min seguits. Ja he iniciat la teva pausa de ${breakMins} min. 🍵✨`,
      blocCompletatManual: (mins, breakMins) => `🔔 Bloc completat! Has estudiat ${mins} min. Prem Iniciar quan vulguis començar els teus ${breakMins} min de descans. 🍵`,
      descansAcabatAuto: (num, mat, mins) => `🔔 Descans acabat! Ja he posat en marxa el Bloc ${num} · ${mat} (${mins} min). Tu pots! 🍃`,
      descansAcabatManual: (num, mat, mins) => `🔔 Descans acabat! Prem Iniciar per començar el Bloc ${num} · ${mat} (${mins} min). 🍃`,
      sessioCompletada: () => `🎉 Enhorabona! Has completat tots els blocs planificats de la teva sessió. Et mereixes un gran aplaudiment! ✨🍵`,
      llestEstudi: (num, mat, mins) => `A punt per al Bloc ${num} · ${mat} (${mins} min). Dóna-li a Iniciar quan vulguis! ✏️`,
      llestDescans: (mins) => `Mode descans activat (${mins} min). Estira les espatlles i descansa la vista. 🌙`,
      novaMateria: (mat) => `Apuntat! Preparem la taula per estudiar ${mat}. 📖`,
      modesSo: {
        lluvia: "🌧️ Mode Pluja activat: quina pau fa sentir les gotetes caure a la finestra mentre estudies.",
        hoguera: "🔥 Mode Foguera activat: he encès la llumeta i el foc per a una sessió súper acollidora.",
        alfa: "🧠 Mode Ones Alfa (10 Hz) activat: freqüència suau ideal per a concentració profunda."
      },
      soOff: "☀️ So ambient apagat. Tornem a la llum natural del dia!",
      musicaOn: "🎵 Música suau d'estudi activada. Seguirà sonant encara que bloquegis la pantalla de l'iPad.",
      musicaOff: "🎵 Música suau pausada."
    },
    es: {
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
      blocCompletatAuto: (mins, breakMins) => `🔔 ¡Tiempo de descanso! Has completado ${mins} min seguidos. Ya he iniciado tu pausa de ${breakMins} min. 🍵✨`,
      blocCompletatManual: (mins, breakMins) => `🔔 ¡Bloque completado! Has estudiado ${mins} min. Pulsa Iniciar cuando quieras empezar tus ${breakMins} min de descanso. 🍵`,
      descansAcabatAuto: (num, mat, mins) => `🔔 ¡Descanso terminado! Ya he puesto en marcha el Bloque ${num} · ${mat} (${mins} min). ¡Tú puedes! 🍃`,
      descansAcabatManual: (num, mat, mins) => `🔔 ¡Descanso terminado! Pulsa Iniciar para empezar el Bloque ${num} · ${mat} (${mins} min). 🍃`,
      sessioCompletada: () => `🎉 ¡Enhorabuena! Has completado todos los bloques planificados de tu sesión. ¡Te mereces un gran aplauso! ✨🍵`,
      llestEstudi: (num, mat, mins) => `Listos para el Bloque ${num} · ${mat} (${mins} min). ¡Dale a Iniciar cuando quieras! ✏️`,
      llestDescans: (mins) => `Modo descanso activado (${mins} min). Estira los hombros y descansa la vista. 🌙`,
      novaMateria: (mat) => `¡Apuntado! Preparamos la mesa para estudiar ${mat}. 📖`,
      modesSo: {
        lluvia: "🌧️ Modo Lluvia activado: qué paz da escuchar las gotitas caer en la ventana mientras estudias.",
        hoguera: "🔥 Modo Hoguera activado: he encendido la lamparita y el fuego para una sesión súper acogedora.",
        alfa: "🧠 Modo Ondas Alfa (10 Hz) activado: frecuencia suave ideal para concentración profunda."
      },
      soOff: "☀️ Sonido ambiente apagado. ¡Volvemos a la luz natural del día!",
      musicaOn: "🎵 Música suave activada. Seguirá sonando aunque bloquees la pantalla del iPad.",
      musicaOff: "🎵 Música suave pausada."
    }
  },
  bella: {
    etiqueta: "Bella 🐶",
    isBella: true,
    ca: {
      salutacioCanvi: "Bup, bup! Soc la Bella 🐾 Ja tinc les meves potetes damunt la llibreta. Estudiem juntes! 💖",
      consells: [
        "Bup! Ja tinc les meves potetes a punt als apunts. Quan vulguis comencem! 🐾",
        "Moc la cueta cada vegada que avances un tema. Ho estàs fent súper bé! 🐶✨",
        "Quan acabem aquest bloc em mereixo una llaminadura i tu un descanset ben bo. 🦴💖",
        "Aquí em quedo ben quieteta amb el meu llacet posat per donar-te molta sort. 🎀📖",
        "Respira fons, beu aigüeta i a per totes. La Bella confia un munt en tu! 🐾🌟"
      ],
      iniciEstudi: (mat, mins) => `Bup! A per ${mat} (${mins} min)! Em poso súper concentrada amb les meves potetes. 🐾✏️`,
      iniciDescans: (mins) => `Hora d'estirar les potetes ${mins} min! Descansa la vista, t'ho has guanyat. 🦴💤`,
      pausa: "Pausa activada. Em quedo aquí fent-te companyia fins que vulguis seguir. 🐶💕",
      blocCompletatAuto: (mins, breakMins) => `🔔 Bup, bup! ${mins} min completats! Ja ha començat el teu descans de ${breakMins} min automàticament. 🐾🎉`,
      blocCompletatManual: (mins, breakMins) => `🔔 Bup, bup! ${mins} min completats! Prem Iniciar per als teus ${breakMins} min de descans. 🐾🎉`,
      descansAcabatAuto: (num, mat, mins) => `🔔 S'ha acabat la migdiada! Ja he començat el Bloc ${num} · ${mat} (${mins} min). Ànims! 🐶✨`,
      descansAcabatManual: (num, mat, mins) => `🔔 S'ha acabat la migdiada! Prem Iniciar per al Bloc ${num} · ${mat} (${mins} min). 🐶✨`,
      sessioCompletada: () => `🎉 Bup, bup, bup! Has acabat tots els teus blocs d'estudi! Estic súper orgullosa de tu! 🐶💖`,
      llestEstudi: (num, mat, mins) => `A punt per al Bloc ${num} · ${mat} (${mins} min)! Prem Iniciar quan vulguis. 🐾📖`,
      llestDescans: (mins) => `Mode descans posat (${mins} min). Estira una mica l'esquena i pren-te un respir. 🌙🐾`,
      novaMateria: (mat) => `Bup! Apuntat a la meva llibreta: toca estudiar ${mat}. 🎀📖`,
      modesSo: {
        lluvia: "🌧️ Mode Pluja! Quin gust estar aquí dins sentint ploure amb les orellones atentes. 🐶💧",
        hoguera: "🔥 Mode Foguera! Que calentó s'està vora el foc amb la llumeta encesa. 🐾✨",
        alfa: "🧠 Ones Alfa activades! Em poso en mode màxima concentració amb tu. Tu pots! 🐶💫"
      },
      soOff: "☀️ So apagat! Quin solet més agradable entra per la finestra. 🐾",
      musicaOn: "🎵 Música acollidora encesa! Seguirà sonant encara que bloquegis la pantalla de l'iPad. 🐶🎶",
      musicaOff: "🎵 Música pausada! Segueixo aquí amb tu."
    },
    es: {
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
      blocCompletatAuto: (mins, breakMins) => `🔔 ¡Guau, guau! ¡${mins} min completados! Ya empezó tu descanso de ${breakMins} min automáticamente. 🐾🎉`,
      blocCompletatManual: (mins, breakMins) => `🔔 ¡Guau, guau! ¡${mins} min completados! Pulsa Iniciar para tus ${breakMins} min de descanso. 🐾🎉`,
      descansAcabatAuto: (num, mat, mins) => `🔔 ¡Se acabó la siestecita! Ya empecé el Bloque ${num} · ${mat} (${mins} min). ¡Ánimo! 🐶✨`,
      descansAcabatManual: (num, mat, mins) => `🔔 ¡Se acabó la siestecita! Pulsa Iniciar para el Bloque ${num} · ${mat} (${mins} min). 🐶✨`,
      sessioCompletada: () => `🎉 ¡Guau, guau, guau! ¡Has terminado todos tus bloques de estudio! ¡Estoy súper orgullosa de ti! 🐶💖`,
      llestEstudi: (num, mat, mins) => `¡Lista para el Bloque ${num} · ${mat} (${mins} min)! Pulsa Iniciar cuando quieras. 🐾📖`,
      llestDescans: (mins) => `Modo descanso puesto (${mins} min). Estira un poco la espalda y tómate un respiro. 🌙🐾`,
      novaMateria: (mat) => `¡Guau! Apuntado en mi libreta: toca estudiar ${mat}. 🎀📖`,
      modesSo: {
        lluvia: "🌧️ ¡Modo Lluvia! Qué gustito estar aquí dentro escuchando llover con mis orejitas atentas. 🐶💧",
        hoguera: "🔥 ¡Modo Hoguera! Qué calentito se está junto al fuego con la lamparita encendida. 🐾✨",
        alfa: "🧠 ¡Ondas Alfa activadas! Me pongo en modo máxima concentración contigo. ¡Tú puedes! 🐶💫"
      },
      soOff: "☀️ ¡Sonido apagado! Qué solecito más agradable entra por la ventana. 🐾",
      musicaOn: "🎵 ¡Música acogedora encendida! Seguirá sonando aunque bloquees la pantalla del iPad. 🐶🎶",
      musicaOff: "🎵 ¡Música pausada! Sigo aquí contigo."
    }
  }
};

let personatgeActual = localStorage.getItem("pomodoro_cozy_character") || "canela";
if (!PERSONATGES[personatgeActual]) personatgeActual = "canela";
let fraseIdx = 0;

function playCozyChime(type = "start") {
  try {
    const ctx = ensureAudioGraph();
    if (!ctx) return;
    activateBackgroundAudioBridge();

    const notes =
      type === "switch"
        ? [659.25, 880.0, 1046.5]
        : type === "start"
        ? [587.33, 880.0]
        : [440.0, 392.0];

    const chimeDest = finalOutputMixer || ctx.destination;

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.1);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + i * 0.1 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.1 + 0.34);
      osc.connect(gain);
      gain.connect(chimeDest);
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

  const charMeta = PERSONATGES[personatgeActual];
  const data = getPersonaData();

  btnCharCanela.classList.toggle("active", personatgeActual === "canela");
  btnCharBella.classList.toggle("active", personatgeActual === "bella");

  svgCanela.classList.toggle("hidden", personatgeActual !== "canela");
  svgBella.classList.toggle("hidden", personatgeActual !== "bella");

  const activeSvg = personatgeActual === "canela" ? svgCanela : svgBella;
  activeSvg.classList.remove("active-pop");
  void activeSvg.offsetWidth;
  activeSvg.classList.add("active-pop");

  dialegNom.textContent = charMeta.etiqueta;
  dialegNom.classList.toggle("badge-bella", charMeta.isBella);
  dialegBox.classList.toggle("tema-bella", charMeta.isBella);

  if (ambSo) playCozyChime("switch");
  escriureDialeg(data.salutacioCanvi);
}

// ============================================================================
// APLICAR IDIOMA A TODA LA INTERFAZ
// ============================================================================
function aplicarIdioma(nouLang, ambSaludo = false) {
  if (nouLang !== "ca" && nouLang !== "es") return;
  currentLang = nouLang;
  localStorage.setItem(LANG_STORAGE_KEY, currentLang);
  document.documentElement.lang = currentLang;

  btnLangCa.classList.toggle("active", currentLang === "ca");
  btnLangEs.classList.toggle("active", currentLang === "es");

  const tr = t();

  hoyLabelEl.textContent = tr.hoyLabel;
  pillHoy.title = tr.hoyTooltip;

  btnSoundLluvia.textContent = tr.soundLluvia;
  btnSoundLluvia.title = tr.soundLluviaTip;
  btnSoundHoguera.textContent = tr.soundHoguera;
  btnSoundHoguera.title = tr.soundHogueraTip;
  btnSoundAlfa.textContent = tr.soundAlfa;
  btnSoundAlfa.title = tr.soundAlfaTip;
  btnMusicToggle.textContent = tr.music;
  btnMusicToggle.title = tr.musicTip;
  pillVolume.title = tr.volumeTip;

  canelaClick.title = tr.charHoverTip;
  dialegBox.title = tr.dialegHoverTip;

  tabEstudio.textContent = tr.tabEstudio;
  tabDescanso.textContent = tr.tabDescanso;
  bloqueTitulo.title = tr.blockTitleTip;

  labelInputEstudio.textContent = tr.inputEstudio;
  labelInputDescanso.textContent = tr.inputDescanso;
  btnAplicar.textContent = tr.aplicar;

  btnIniciar.textContent = isRunning ? tr.pausar : tr.iniciar;
  btnReiniciar.textContent = tr.reiniciar;
  btnSaltar.textContent = tr.saltar;

  updateAutoContinueUI();
  btnTestAlert.textContent = tr.testAlert;
  btnTestAlert.title = tr.testAlertTip;

  plannerTitleLabel.textContent = tr.plannerTitle;
  btnToggleAddBlock.textContent = tr.addBlockBtn;
  quickAddLabel.textContent = tr.quickLabel;
  labelNewName.textContent = tr.newNameLabel;
  newBlockNameInput.placeholder = tr.newNamePlaceholder;
  labelNewStudy.textContent = tr.inputEstudio;
  labelNewBreak.textContent = tr.inputDescanso;
  btnCancelAddBlock.textContent = tr.cancel;
  btnSaveNewBlock.textContent = tr.saveBlock;

  actualitzarBloqueUI();
  actualitzarPantalla();
  updateMediaSessionMetadata();

  if (ambSaludo) {
    playCozyChime("switch");
    escriureDialeg(tr.langSwitched);
  }
}

btnLangCa.addEventListener("click", () => {
  if (currentLang !== "ca") aplicarIdioma("ca", true);
});

btnLangEs.addEventListener("click", () => {
  if (currentLang !== "es") aplicarIdioma("es", true);
});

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
  const tr = t();
  const totalBloques = blocksQueue.length;
  bloqueTitulo.textContent = `${tr.blockWord} ${activeBlockIndex + 1}/${totalBloques} · ${blk.name}`;
  badgeConfig.textContent = `${blk.studyMin}/${blk.breakMin} min`;
  inputEstudio.value = blk.studyMin;
  inputDescanso.value = blk.breakMin;
  updatePresetHighlight();
  renderBlocksList();
  updateMediaSessionMetadata();
}

function renderBlocksList() {
  const tr = t();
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
          <span class="block-item-times">${studyLabel} ${tr.itemStudy} · ${breakLabel} ${tr.itemBreak}</span>
        </div>
      </div>
      <div class="block-item-actions">
        <button class="block-del-btn" type="button" title="${tr.deleteBlockTip}" aria-label="${tr.deleteBlockTip}">✕</button>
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
  const modeIcon = modo === "estudio" ? "📖" : "🌙";
  document.title = `${titleFlashPrefix}${modeIcon} ${formattedTime} · Pomodoro Cozy`;

  const pct = segonsTotals > 0 ? ((segonsTotals - totalSec) / segonsTotals) * 100 : 0;
  progressFill.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}

// ============================================================================
// CONTROL DEL TEMPORIZADOR (EXACTO EN SEGUNDO PLANO Y CONTINUO)
// ============================================================================
function aturarTemporitzador() {
  isRunning = false;
  endTimestamp = null;
  if (tickIntervalId) {
    clearInterval(tickIntervalId);
    tickIntervalId = null;
  }
  btnIniciar.textContent = t().iniciar;
  updateMediaSessionMetadata();
}

function arrancarIntervalReloj(carryOverMs = 0) {
  activateBackgroundAudioBridge();
  isRunning = true;
  const durationMs = Math.max(1000, segonsRestants * 1000 - Math.max(0, carryOverMs));
  endTimestamp = Date.now() + durationMs;
  btnIniciar.textContent = t().pausar;
  updateMediaSessionMetadata();

  if (tickIntervalId) clearInterval(tickIntervalId);
  tickIntervalId = setInterval(syncTimerWithClock, 250);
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
    const overflowMs = Math.abs(remainingMs);
    segonsRestants = 0;
    actualitzarPantalla();
    canviarModo(modo === "estudio" ? "descanso" : "estudio", true, overflowMs);
  }
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    if (isRunning) syncTimerWithClock();
    if (audioCtx && (activeSoundMode || isMusicEnabled || isRunning)) {
      if (audioCtx.state !== "running") {
        audioCtx.resume().catch(() => {});
      }
      if (bgAudioBridge && bgAudioBridge.paused && isRoutedToMediaEl) {
        bgAudioBridge.play().catch(() => {});
      }
    }
  }
});

window.addEventListener("focus", () => {
  if (isRunning) syncTimerWithClock();
  if (audioCtx && (activeSoundMode || isMusicEnabled || isRunning) && audioCtx.state !== "running") {
    audioCtx.resume().catch(() => {});
  }
});

window.addEventListener("pageshow", () => {
  if (isRunning) syncTimerWithClock();
});

function canviarModo(nouModo, completat = false, carryOverMs = 0) {
  aturarTemporitzador();
  const p = getPersonaData();
  const tr = t();
  const prevBlk = getCurrentBlock();
  let sessionFinishedAll = false;

  if (completat) {
    if (modo === "estudio") {
      minutsEstudiatsAvui += prevBlk.studyMin;
      localStorage.setItem(todayKey, String(minutsEstudiatsAvui));
      actualitzarTempsAvui();
      prevBlk.done = true;
      saveBlocksQueue();
    } else {
      const nextPending = blocksQueue.findIndex((b, idx) => idx > activeBlockIndex && !b.done);
      if (nextPending !== -1) {
        activeBlockIndex = nextPending;
      } else {
        const firstPending = blocksQueue.findIndex((b) => !b.done);
        if (firstPending !== -1) {
          activeBlockIndex = firstPending;
        } else {
          sessionFinishedAll = true;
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
    if (sessionFinishedAll) {
      playTransitionChime("allDone");
      showPhaseAlertBanner("allDone", tr.allDoneTitle, tr.allDoneSub);
      escriureDialeg(p.sessioCompletada());
      return;
    }

    if (modo === "descanso") {
      playTransitionChime("toBreak");
      if (autoContinue) {
        arrancarIntervalReloj(carryOverMs);
        showPhaseAlertBanner(
          "toBreak",
          tr.toBreakTitle(currentBlk.breakMin),
          tr.toBreakSubAuto(prevBlk.name)
        );
        escriureDialeg(p.blocCompletatAuto(prevBlk.studyMin, currentBlk.breakMin));
      } else {
        showPhaseAlertBanner(
          "toBreak",
          tr.toBreakTitle(currentBlk.breakMin),
          tr.toBreakSubManual(prevBlk.name)
        );
        escriureDialeg(p.blocCompletatManual(prevBlk.studyMin, currentBlk.breakMin));
      }
    } else {
      playTransitionChime("toStudy");
      if (autoContinue) {
        arrancarIntervalReloj(carryOverMs);
        showPhaseAlertBanner(
          "toStudy",
          tr.toStudyTitle(activeBlockIndex + 1, currentBlk.name),
          tr.toStudySubAuto(currentBlk.studyMin)
        );
        escriureDialeg(p.descansAcabatAuto(activeBlockIndex + 1, currentBlk.name, currentBlk.studyMin));
      } else {
        showPhaseAlertBanner(
          "toStudy",
          tr.toStudyTitleManual(currentBlk.name),
          tr.toStudySubManual(currentBlk.studyMin)
        );
        escriureDialeg(p.descansAcabatManual(activeBlockIndex + 1, currentBlk.name, currentBlk.studyMin));
      }
    }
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
    getPersonaData().llestEstudi(activeBlockIndex + 1, blk.name, blk.studyMin)
  );
}

function eliminarBloque(index) {
  if (blocksQueue.length <= 1) {
    escriureDialeg(t().keepOneBlock);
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
  const p = getPersonaData();

  if (isRunning) {
    syncTimerWithClock();
    aturarTemporitzador();
    playCozyChime("pause");
    escriureDialeg(p.pausa);
    return;
  }

  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission().catch(() => {});
  }

  if (blocksQueue.every((b) => b.done)) {
    blocksQueue.forEach((b) => (b.done = false));
    activeBlockIndex = 0;
    saveBlocksQueue();
    actualitzarBloqueUI();
  }

  const blk = getCurrentBlock();
  playCozyChime("start");
  arrancarIntervalReloj(0);

  escriureDialeg(
    modo === "estudio"
      ? p.iniciEstudi(blk.name, blk.studyMin)
      : p.iniciDescans(blk.breakMin)
  );
});

btnReiniciar.addEventListener("click", () => canviarModo(modo, false));
btnSaltar.addEventListener("click", () => canviarModo(modo === "estudio" ? "descanso" : "estudio", false));

function applyTimesToActiveBlock(studyVal, breakVal) {
  const blk = getCurrentBlock();
  blk.studyMin = Math.max(1, Math.min(240, Number(studyVal) || 25));
  blk.breakMin = Math.max(1, Math.min(60, Number(breakVal) || 5));
  saveBlocksQueue();
  canviarModo(modo, false);
  escriureDialeg(t().blockUpdated(blk.studyMin, blk.breakMin));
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
  const tr = t();
  const rawName = newBlockNameInput.value.trim();
  const studyMin = Math.max(1, Math.min(240, Number(newBlockStudyInput.value) || 50));
  const breakMin = Math.max(1, Math.min(60, Number(newBlockBreakInput.value) || 10));
  const name = rawName || `${tr.blockWord} ${blocksQueue.length + 1}`;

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
  escriureDialeg(tr.blockAdded(name, formatDurationBadge(studyMin), breakMin));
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
  const novaMateria = prompt(t().promptRename, blk.name);
  if (novaMateria && novaMateria.trim()) {
    blk.name = novaMateria.trim();
    saveBlocksQueue();
    actualitzarBloqueUI();
    escriureDialeg(getPersonaData().novaMateria(blk.name));
  }
});

function seguentFrase() {
  const consells = getPersonaData().consells;
  fraseIdx = (fraseIdx + 1) % consells.length;
  escriureDialeg(consells[fraseIdx]);
}

dialegBox.addEventListener("click", seguentFrase);
canelaClick.addEventListener("click", seguentFrase);

// Inicialización
actualitzarTempsAvui();
aplicarIdioma(currentLang, false);
seleccionarPersonatge(personatgeActual, false);
