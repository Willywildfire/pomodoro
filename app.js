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
    toStudyNoBreakSubAuto: (prevName, m) => `Has completat "${prevName}" (sense descans). Bloc de ${m} min iniciat automàticament.`,
    toStudyNoBreakTitleManual: (prevName, nextName) => `📖 "${prevName}" completat! Següent: ${nextName}`,
    toStudyNoBreakSubManual: (m) => `Sense descans. Prem Iniciar per començar els teus ${m} min d'estudi.`,
    keepOneBlock: "Necessites mantenir com a mínim 1 bloc a la sessió! Pots editar-ne els minuts a dalt. ✏️",
    blockUpdated: (s, b) => `Bloc actualitzat a ${s} min estudi / ${b} min descans! 📋`,
    blockAdded: (name, sLabel, b) => `Afegit "${name}" (${sLabel} + ${b}m descans) al teu pla! 📚✨`,
    promptRename: "Nom de l'assignatura o bloc:",
    langSwitched: "Idioma canviat a català! 🍃✨",
    calBtn: "Calendari",
    calBtnTip: "Obrir el calendari i apuntar coses per fer cada dia",
    calModalTitle: "Calendari i Agenda",
    calStorageText: "Guardat al dispositiu",
    calStorageTip: "Tot el que apuntis es guarda automàticament a la memòria de l'iPad",
    calExportTip: "Descarregar còpia de seguretat (.json)",
    calImportTip: "Restaurar còpia de seguretat (.json)",
    calTodayBtn: "Avui",
    calWeekdays: ["Dl", "Dt", "Dc", "Dj", "Dv", "Ds", "Dg"],
    calMonths: ["Gener", "Febrer", "Març", "Abril", "Maig", "Juny", "Juliol", "Agost", "Setembre", "Octubre", "Novembre", "Desembre"],
    calWeekdaysFull: ["Diumenge", "Dilluns", "Dimarts", "Dimecres", "Dijous", "Divendres", "Dissabte"],
    calFormatDate: (wd, d, mName, y) => `${wd}, ${d} de ${mName.toLowerCase()} de ${y}`,
    calLegStudy: "Estudi",
    calLegExam: "Examen",
    calLegPersonal: "Personal",
    calLegImportant: "Important",
    calTaskPlaceholder: "Què vols fer aquest dia? Ex. Repassar tema 3...",
    calAddTaskBtn: "+ Afegir",
    calEmptyText: "Encara no hi ha cap cosa apuntada per a aquest dia. Escriu-ne una a dalt!",
    calNoteLabel: "📝 Notes del dia",
    calNotePlaceholder: "Apunta aquí recordatoris o idees per a aquest dia...",
    calNoteSaved: "✓ Guardat",
    calNoteSaving: "Guardant...",
    calStats: (pending, done) => done > 0 ? `${pending} pendents · ${done} fetes` : `${pending} pendents`,
    calStudiedBadge: (h, m) => `⏳ ${h}h ${String(m).padStart(2, "0")}m estudiats`,
    calSendToPomoTip: "Afegir aquesta tasca als blocs d'estudi d'avui",
    calEditTaskTip: "Editar tasca",
    calDelTaskTip: "Eliminar tasca",
    calPromptEdit: "Edita el text de la tasca:",
    calSentToPomoMsg: (name) => `📅 Afegit "${name}" als teus blocs d'estudi d'avui! A per totes! ✨`,
    calBackupOk: "💾 Còpia de seguretat del calendari descarregada!",
    calRestoreOk: "✅ Còpia del calendari restaurada correctament!",
    calRestoreErr: "⚠️ Aquest arxiu no sembla una còpia vàlida del calendari.",
    timerResumedRunning: (num, name, timeStr) => `⏳ Hem continuat el rellotge on el vas deixar: Bloc ${num} · ${name} (${timeStr} restants).`,
    timerRestoredPaused: (num, name, timeStr) => `⏳ Hem recuperat el teu progrés al Bloc ${num} · ${name} (${timeStr} restants). Prem Iniciar per continuar!`,
    timerFinishedWhileClosed: (name) => `🔔 Mentre l'app estava tancada s'ha completat "${name}"! Quan vulguis seguim. ✨`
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
    toStudyNoBreakSubAuto: (prevName, m) => `Has completado "${prevName}" (sin descanso). Bloque de ${m} min iniciado automáticamente.`,
    toStudyNoBreakTitleManual: (prevName, nextName) => `📖 ¡"${prevName}" completado! Siguiente: ${nextName}`,
    toStudyNoBreakSubManual: (m) => `Sin descanso. Pulsa Iniciar para comenzar tus ${m} min de estudio.`,
    keepOneBlock: "¡Necesitas mantener al menos 1 bloque en tu sesión! Puedes editar sus minutos arriba. ✏️",
    blockAdded: (name, sLabel, b) => `¡Añadido "${name}" (${sLabel} + ${b}m descanso) a tu plan! 📚✨`,
    blockUpdated: (s, b) => `¡Bloque actualizado a ${s} min estudio / ${b} min descanso! 📋`,
    promptRename: "Nombre de la asignatura o bloque:",
    langSwitched: "¡Idioma cambiado a castellano! 🍃✨",
    calBtn: "Calendario",
    calBtnTip: "Abrir el calendario y apuntar cosas para hacer cada día",
    calModalTitle: "Calendario y Agenda",
    calStorageText: "Guardado en el dispositivo",
    calStorageTip: "Todo lo que apuntes se guarda automáticamente en la memoria del iPad",
    calExportTip: "Descargar copia de seguridad (.json)",
    calImportTip: "Restaurar copia de seguridad (.json)",
    calTodayBtn: "Hoy",
    calWeekdays: ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"],
    calMonths: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
    calWeekdaysFull: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
    calFormatDate: (wd, d, mName, y) => `${wd}, ${d} de ${mName.toLowerCase()} de ${y}`,
    calLegStudy: "Estudio",
    calLegExam: "Examen",
    calLegPersonal: "Personal",
    calLegImportant: "Importante",
    calTaskPlaceholder: "¿Qué quieres hacer este día? Ej. Repasar tema 3...",
    calAddTaskBtn: "+ Añadir",
    calEmptyText: "Aún no hay nada apuntado para este día. ¡Escribe algo arriba!",
    calNoteLabel: "📝 Notas del día",
    calNotePlaceholder: "Apunta aquí recordatorios o ideas para este día...",
    calNoteSaved: "✓ Guardado",
    calNoteSaving: "Guardando...",
    calStats: (pending, done) => done > 0 ? `${pending} pendientes · ${done} hechas` : `${pending} pendientes`,
    calStudiedBadge: (h, m) => `⏳ ${h}h ${String(m).padStart(2, "0")}m estudiados`,
    calSendToPomoTip: "Añadir esta tarea a los bloques de estudio de hoy",
    calEditTaskTip: "Editar tarea",
    calDelTaskTip: "Eliminar tarea",
    calPromptEdit: "Edita el texto de la tarea:",
    calSentToPomoMsg: (name) => `📅 ¡Añadido "${name}" a tus bloques de estudio de hoy! ¡A por todas! ✨`,
    calBackupOk: "💾 ¡Copia de seguridad del calendario descargada!",
    calRestoreOk: "✅ ¡Copia del calendario restaurada correctamente!",
    calRestoreErr: "⚠️ Este archivo no parece una copia válida del calendario.",
    timerResumedRunning: (num, name, timeStr) => `⏳ Hemos continuado el reloj donde lo dejaste: Bloque ${num} · ${name} (${timeStr} restantes).`,
    timerRestoredPaused: (num, name, timeStr) => `⏳ Hemos recuperado tu progreso en el Bloque ${num} · ${name} (${timeStr} restantes). ¡Pulsa Iniciar para continuar!`,
    timerFinishedWhileClosed: (name) => `🔔 ¡Mientras la app estaba cerrada se completó "${name}"! Cuando quieras seguimos. ✨`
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
  const snapAuto = autoContinue; escriureDialeg(() => (snapAuto ? t().autoOnMsg : t().autoOffMsg));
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

const TIMER_STATE_KEY = "pomodoro_cozy_timer_state_v1";
let lastTimerPersistMs = 0;
let restoredDialogueResolver = null;

function formatSecondsCompact(secVal) {
  const totalSec = Math.max(0, Math.floor(secVal));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  if (mins >= 60) {
    const h = Math.floor(mins / 60);
    const remM = String(mins % 60).padStart(2, "0");
    const remS = String(secs).padStart(2, "0");
    return `${h}:${remM}:${remS}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function saveTimerState() {
  try {
    const blk = getCurrentBlock();
    const currentRemaining =
      isRunning && endTimestamp
        ? Math.max(0, Math.ceil((endTimestamp - Date.now()) / 1000))
        : Math.max(0, Math.floor(segonsRestants));
    const payload = {
      activeBlockIndex,
      activeBlockId: blk ? blk.id : null,
      modo,
      segonsTotals,
      segonsRestants: currentRemaining,
      isRunning: Boolean(isRunning && endTimestamp),
      endTimestamp: isRunning && endTimestamp ? endTimestamp : null,
      savedAt: Date.now()
    };
    localStorage.setItem(TIMER_STATE_KEY, JSON.stringify(payload));
    lastTimerPersistMs = Date.now();
  } catch (e) {}
}

function syncModeTabsVisual() {
  tabEstudio.classList.toggle("active", modo === "estudio");
  tabDescanso.classList.toggle("active", modo === "descanso");
  tabDescanso.classList.toggle("descanso-active", modo === "descanso");
  progressFill.classList.toggle("descanso", modo === "descanso");
}

function restoreTimerState() {
  try {
    const raw = localStorage.getItem(TIMER_STATE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== "object") return;

    // 1. Restaurar bloque activo (por id si existe, o por índice)
    if (saved.activeBlockId != null) {
      const foundIdx = blocksQueue.findIndex((b) => b.id === saved.activeBlockId);
      if (foundIdx !== -1) {
        activeBlockIndex = foundIdx;
      } else if (typeof saved.activeBlockIndex === "number" && saved.activeBlockIndex >= 0 && saved.activeBlockIndex < blocksQueue.length) {
        activeBlockIndex = saved.activeBlockIndex;
      }
    } else if (typeof saved.activeBlockIndex === "number" && saved.activeBlockIndex >= 0 && saved.activeBlockIndex < blocksQueue.length) {
      activeBlockIndex = saved.activeBlockIndex;
    }

    const blk = getCurrentBlock();
    modo = saved.modo === "descanso" ? "descanso" : "estudio";
    const defaultTotals = (modo === "estudio" ? blk.studyMin : blk.breakMin) * 60;
    segonsTotals = typeof saved.segonsTotals === "number" && saved.segonsTotals >= 0 ? saved.segonsTotals : defaultTotals;
    segonsRestants =
      typeof saved.segonsRestants === "number" && saved.segonsRestants >= 0
        ? Math.min(segonsTotals, saved.segonsRestants)
        : segonsTotals;

    // 2. Si el temporizador estaba en marcha cuando se cerró la app
    if (saved.isRunning && typeof saved.endTimestamp === "number") {
      let targetEnd = saved.endTimestamp;
      let remainingMs = targetEnd - Date.now();
      let finishedBlockName = null;
      let safetySteps = 0;

      while (remainingMs <= 0 && safetySteps < 50) {
        safetySteps++;
        const stepBlk = getCurrentBlock();
        if (modo === "estudio") {
          minutsEstudiatsAvui += stepBlk.studyMin;
          localStorage.setItem(todayKey, String(minutsEstudiatsAvui));
          stepBlk.done = true;
          saveBlocksQueue();
          finishedBlockName = stepBlk.name;

          if (stepBlk.breakMin === 0) {
            const nextPending = blocksQueue.findIndex((b, idx) => idx > activeBlockIndex && !b.done);
            const firstPending = blocksQueue.findIndex((b) => !b.done);
            const nextIdx = nextPending !== -1 ? nextPending : firstPending;

            if (nextIdx === -1) {
              modo = "estudio";
              const lastBlk = getCurrentBlock();
              segonsTotals = lastBlk.studyMin * 60;
              segonsRestants = segonsTotals;
              targetEnd = null;
              break;
            }

            activeBlockIndex = nextIdx;
            saveBlocksQueue();
            const nextBlk = getCurrentBlock();
            modo = "estudio";
            segonsTotals = nextBlk.studyMin * 60;
            segonsRestants = segonsTotals;

            if (!autoContinue) {
              targetEnd = null;
              break;
            }
            targetEnd += segonsTotals * 1000;
            remainingMs = targetEnd - Date.now();
          } else {
            modo = "descanso";
            segonsTotals = stepBlk.breakMin * 60;
            segonsRestants = segonsTotals;

            if (!autoContinue) {
              targetEnd = null;
              break;
            }
            targetEnd += segonsTotals * 1000;
            remainingMs = targetEnd - Date.now();
          }
        } else {
          const nextPending = blocksQueue.findIndex((b, idx) => idx > activeBlockIndex && !b.done);
          const firstPending = blocksQueue.findIndex((b) => !b.done);
          const nextIdx = nextPending !== -1 ? nextPending : firstPending;

          if (nextIdx === -1) {
            modo = "estudio";
            const lastBlk = getCurrentBlock();
            segonsTotals = lastBlk.studyMin * 60;
            segonsRestants = segonsTotals;
            targetEnd = null;
            break;
          }

          activeBlockIndex = nextIdx;
          saveBlocksQueue();
          const nextBlk = getCurrentBlock();
          modo = "estudio";
          segonsTotals = nextBlk.studyMin * 60;
          segonsRestants = segonsTotals;

          if (!autoContinue) {
            targetEnd = null;
            break;
          }
          targetEnd += segonsTotals * 1000;
          remainingMs = targetEnd - Date.now();
        }
      }

      if (targetEnd && targetEnd > Date.now()) {
        isRunning = true;
        endTimestamp = targetEnd;
        segonsRestants = Math.ceil((endTimestamp - Date.now()) / 1000);
        if (tickIntervalId) clearInterval(tickIntervalId);
        tickIntervalId = setInterval(syncTimerWithClock, 250);

        const snapNum = activeBlockIndex + 1;
        const snapName = getCurrentBlock().name;
        const snapTime = formatSecondsCompact(segonsRestants);
        restoredDialogueResolver = () => t().timerResumedRunning(snapNum, snapName, snapTime);
      } else {
        isRunning = false;
        endTimestamp = null;
        if (finishedBlockName) {
          const snapDoneName = finishedBlockName;
          restoredDialogueResolver = () => t().timerFinishedWhileClosed(snapDoneName);
        }
      }
    } else {
      // 3. Estaba pausado cuando se cerró la app: conservar el segundo exacto
      isRunning = false;
      endTimestamp = null;
      if (segonsRestants > 0 && segonsRestants < segonsTotals) {
        const snapNum = activeBlockIndex + 1;
        const snapName = blk.name;
        const snapTime = formatSecondsCompact(segonsRestants);
        restoredDialogueResolver = () => t().timerRestoredPaused(snapNum, snapName, snapTime);
      }
    }

    syncModeTabsVisual();
    saveTimerState();
  } catch (e) {}
}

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
  escriureDialeg(() => t().testDialogue);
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
    escriureDialeg(() => getPersonaData().soOff);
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

  const snapMode = targetMode; escriureDialeg(() => getPersonaData().modesSo[snapMode]);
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
    escriureDialeg(() => getPersonaData().musicaOff);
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

  escriureDialeg(() => getPersonaData().musicaOn);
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
      blocSenseDescansAuto: (num, mat, mins) => `🔔 Bloc completat (sense descans)! Ja he posat en marxa el Bloc ${num} · ${mat} (${mins} min). Seguim a tope! 🍃`,
      blocSenseDescansManual: (num, mat, mins) => `🔔 Bloc completat (sense descans)! Prem Iniciar per començar el Bloc ${num} · ${mat} (${mins} min). 🍃`,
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
      blocSenseDescansAuto: (num, mat, mins) => `🔔 ¡Bloque completado (sin descanso)! Ya he puesto en marcha el Bloque ${num} · ${mat} (${mins} min). ¡Seguimos a tope! 🍃`,
      blocSenseDescansManual: (num, mat, mins) => `🔔 ¡Bloque completado (sin descanso)! Pulsa Iniciar para empezar el Bloque ${num} · ${mat} (${mins} min). 🍃`,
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
      blocSenseDescansAuto: (num, mat, mins) => `🔔 Bup, bup! Bloc acabat (sense descans)! Ja he començat el Bloc ${num} · ${mat} (${mins} min). Ànims! 🐶✨`,
      blocSenseDescansManual: (num, mat, mins) => `🔔 Bup, bup! Bloc acabat (sense descans)! Prem Iniciar per al Bloc ${num} · ${mat} (${mins} min). 🐶✨`,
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
      blocSenseDescansAuto: (num, mat, mins) => `🔔 ¡Guau, guau! ¡Bloque terminado (sin descanso)! Ya empecé el Bloque ${num} · ${mat} (${mins} min). ¡Ánimo! 🐶✨`,
      blocSenseDescansManual: (num, mat, mins) => `🔔 ¡Guau, guau! ¡Bloque terminado (sin descanso)! Pulsa Iniciar para el Bloque ${num} · ${mat} (${mins} min). 🐶✨`,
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

let lastDialogueResolver = null;

function escriureDialeg(textOrResolver, instant = false) {
  if (typeof textOrResolver === "function") {
    lastDialogueResolver = textOrResolver;
  } else {
    lastDialogueResolver = () => String(textOrResolver ?? "");
  }

  const text = String(lastDialogueResolver() ?? "");
  if (typingInterval) {
    clearInterval(typingInterval);
    typingInterval = null;
  }

  if (instant) {
    dialegText.textContent = text;
    return;
  }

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

function retraduirDialegActual() {
  if (typeof lastDialogueResolver === "function") {
    escriureDialeg(lastDialogueResolver, false);
  } else {
    escriureDialeg(() => getPersonaData().salutacioCanvi, false);
  }
}

function seleccionarPersonatge(nouPersonatge, ambSo = true) {
  if (!PERSONATGES[nouPersonatge]) return;
  personatgeActual = nouPersonatge;
  localStorage.setItem("pomodoro_cozy_character", personatgeActual);
  if (typeof syncCalendarCharacterTheme === "function") {
    syncCalendarCharacterTheme();
  }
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
  escriureDialeg(() => getPersonaData().salutacioCanvi);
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
  if (typeof updateCalendarLanguageUI === "function") {
    updateCalendarLanguageUI();
  }
  updateMediaSessionMetadata();

  if (ambSaludo) {
    playCozyChime("switch");
    retraducirDialegActual();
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
function aturarTemporitzador(persist = true) {
  isRunning = false;
  endTimestamp = null;
  if (tickIntervalId) {
    clearInterval(tickIntervalId);
    tickIntervalId = null;
  }
  btnIniciar.textContent = t().iniciar;
  updateMediaSessionMetadata();
  if (persist) saveTimerState();
}

function arrancarIntervalReloj(carryOverMs = 0) {
  activateBackgroundAudioBridge();
  isRunning = true;
  const durationMs = Math.max(1000, segonsRestants * 1000 - Math.max(0, carryOverMs));
  endTimestamp = Date.now() + durationMs;
  btnIniciar.textContent = t().pausar;
  updateMediaSessionMetadata();
  saveTimerState();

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
      if (Date.now() - lastTimerPersistMs >= 5000) {
        saveTimerState();
      }
    }
  } else {
    const overflowMs = Math.abs(remainingMs);
    segonsRestants = 0;
    actualitzarPantalla();
    canviarModo(modo === "estudio" ? "descanso" : "estudio", true, overflowMs);
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    saveTimerState();
  } else {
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

window.addEventListener("pagehide", () => {
  saveTimerState();
});

function canviarModo(nouModo, completat = false, carryOverMs = 0) {
  aturarTemporitzador();
  const p = getPersonaData();
  const tr = t();
  const prevBlk = getCurrentBlock();
  let sessionFinishedAll = false;
  let skippedZeroBreak = false;

  if (completat) {
    if (modo === "estudio") {
      minutsEstudiatsAvui += prevBlk.studyMin;
      localStorage.setItem(todayKey, String(minutsEstudiatsAvui));
      actualitzarTempsAvui();
      prevBlk.done = true;
      saveBlocksQueue();

      if (prevBlk.breakMin === 0) {
        skippedZeroBreak = true;
        nouModo = "estudio";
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
  saveTimerState();

  if (completat) {
    if (sessionFinishedAll) {
      playTransitionChime("allDone");
      showPhaseAlertBanner("allDone", tr.allDoneTitle, tr.allDoneSub);
      escriureDialeg(() => getPersonaData().sessioCompletada());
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
        const s1 = prevBlk.studyMin, b1 = currentBlk.breakMin; escriureDialeg(() => getPersonaData().blocCompletatAuto(s1, b1));
      } else {
        showPhaseAlertBanner(
          "toBreak",
          tr.toBreakTitle(currentBlk.breakMin),
          tr.toBreakSubManual(prevBlk.name)
        );
        const s2 = prevBlk.studyMin, b2 = currentBlk.breakMin; escriureDialeg(() => getPersonaData().blocCompletatManual(s2, b2));
      }
    } else {
      playTransitionChime("toStudy");
      if (autoContinue) {
        arrancarIntervalReloj(carryOverMs);
        showPhaseAlertBanner(
          "toStudy",
          tr.toStudyTitle(activeBlockIndex + 1, currentBlk.name),
          skippedZeroBreak
            ? tr.toStudyNoBreakSubAuto(prevBlk.name, currentBlk.studyMin)
            : tr.toStudySubAuto(currentBlk.studyMin)
        );
        const n3 = activeBlockIndex + 1, m3 = currentBlk.name, s3 = currentBlk.studyMin;
        escriureDialeg(() =>
          skippedZeroBreak
            ? getPersonaData().blocSenseDescansAuto(n3, m3, s3)
            : getPersonaData().descansAcabatAuto(n3, m3, s3)
        );
      } else {
        showPhaseAlertBanner(
          "toStudy",
          skippedZeroBreak
            ? tr.toStudyNoBreakTitleManual(prevBlk.name, currentBlk.name)
            : tr.toStudyTitleManual(currentBlk.name),
          skippedZeroBreak
            ? tr.toStudyNoBreakSubManual(currentBlk.studyMin)
            : tr.toStudySubManual(currentBlk.studyMin)
        );
        const n4 = activeBlockIndex + 1, m4 = currentBlk.name, s4 = currentBlk.studyMin;
        escriureDialeg(() =>
          skippedZeroBreak
            ? getPersonaData().blocSenseDescansManual(n4, m4, s4)
            : getPersonaData().descansAcabatManual(n4, m4, s4)
        );
      }
    }
  } else {
    const snapModo1 = modo, n5 = activeBlockIndex + 1, m5 = currentBlk.name, s5 = currentBlk.studyMin, b5 = currentBlk.breakMin;
    escriureDialeg(() =>
      snapModo1 === "estudio"
        ? getPersonaData().llestEstudi(n5, m5, s5)
        : getPersonaData().llestDescans(b5)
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
  saveTimerState();
  const n6 = activeBlockIndex + 1, m6 = blk.name, s6 = blk.studyMin;
  escriureDialeg(() => getPersonaData().llestEstudi(n6, m6, s6));
}

function eliminarBloque(index) {
  if (blocksQueue.length <= 1) {
    escriureDialeg(() => t().keepOneBlock);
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
  saveTimerState();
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
    escriureDialeg(() => getPersonaData().pausa);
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
  if (segonsRestants <= 0) {
    canviarModo(modo === "estudio" ? "descanso" : "estudio", true, 0);
    return;
  }

  playCozyChime("start");
  arrancarIntervalReloj(0);

  const snapModo2 = modo, m7 = blk.name, s7 = blk.studyMin, b7 = blk.breakMin;
  escriureDialeg(() =>
    snapModo2 === "estudio"
      ? getPersonaData().iniciEstudi(m7, s7)
      : getPersonaData().iniciDescans(b7)
  );
});

btnReiniciar.addEventListener("click", () => canviarModo(modo, false));
btnSaltar.addEventListener("click", () => {
  if (modo === "estudio" && getCurrentBlock().breakMin === 0 && blocksQueue.length > 1) {
    seleccionarBloque((activeBlockIndex + 1) % blocksQueue.length);
    return;
  }
  canviarModo(modo === "estudio" ? "descanso" : "estudio", false);
});

function parseBreakMinutes(rawVal, fallback = 5) {
  if (rawVal === "" || rawVal === null || rawVal === undefined) return fallback;
  const num = Number(rawVal);
  if (Number.isNaN(num)) return fallback;
  return Math.max(0, Math.min(60, Math.floor(num)));
}

function applyTimesToActiveBlock(studyVal, breakVal) {
  const blk = getCurrentBlock();
  blk.studyMin = Math.max(1, Math.min(240, Number(studyVal) || 25));
  blk.breakMin = parseBreakMinutes(breakVal, 5);
  saveBlocksQueue();
  canviarModo(modo, false);
  const s8 = blk.studyMin, b8 = blk.breakMin; escriureDialeg(() => t().blockUpdated(s8, b8));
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
  const breakMin = parseBreakMinutes(newBlockBreakInput.value, 10);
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
  const n9 = name, s9 = formatDurationBadge(studyMin), b9 = breakMin; escriureDialeg(() => t().blockAdded(n9, s9, b9));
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
    const m10 = blk.name; escriureDialeg(() => getPersonaData().novaMateria(m10));
  }
});

function seguentFrase() {
  const consells = getPersonaData().consells;
  fraseIdx = (fraseIdx + 1) % consells.length;
  const snapIdx = fraseIdx; escriureDialeg(() => getPersonaData().consells[snapIdx]);
}

dialegBox.addEventListener("click", seguentFrase);
canelaClick.addEventListener("click", seguentFrase);

// ============================================================================
// CALENDARIO Y AGENDA DIARIA PERSISTENTE (localStorage: pomodoro_cozy_calendar_v1)
// ============================================================================
const CALENDAR_STORAGE_KEY = "pomodoro_cozy_calendar_v1";

const btnOpenCalendar = document.getElementById("btn-open-calendar");
const calBtnLabel = document.getElementById("cal-btn-label");
const calTodayBadge = document.getElementById("cal-today-badge");
const calModalOverlay = document.getElementById("calendar-modal-overlay");
const btnCloseCalendar = document.getElementById("btn-close-calendar");
const calTitleText = document.getElementById("cal-title-text");
const calStoragePill = document.getElementById("cal-storage-pill");
const calStorageText = document.getElementById("cal-storage-text");
const btnCalExport = document.getElementById("btn-cal-export");
const btnCalImport = document.getElementById("btn-cal-import");
const calImportFile = document.getElementById("cal-import-file");

const btnCalPrevMonth = document.getElementById("btn-cal-prev-month");
const btnCalNextMonth = document.getElementById("btn-cal-next-month");
const btnCalToday = document.getElementById("btn-cal-today");
const calMonthYearEl = document.getElementById("cal-month-year");
const calWeekdaysEl = document.getElementById("cal-weekdays");
const calDaysGridEl = document.getElementById("cal-days-grid");

const calLegStudy = document.getElementById("cal-leg-study");
const calLegExam = document.getElementById("cal-leg-exam");
const calLegPersonal = document.getElementById("cal-leg-personal");
const calLegImportant = document.getElementById("cal-leg-important");

const calSelectedDateLabel = document.getElementById("cal-selected-date-label");
const calDayStatsEl = document.getElementById("cal-day-stats");
const calDayStudiedBadge = document.getElementById("cal-day-studied-badge");

const calAddForm = document.getElementById("cal-add-form");
const calTaskInput = document.getElementById("cal-task-input");
const calTaskTimeInput = document.getElementById("cal-task-time");
const btnCalAddTask = document.getElementById("btn-cal-add-task");
const calCatChips = document.querySelectorAll(".cal-cat-chip");

const calTasksListEl = document.getElementById("cal-tasks-list");
const calEmptyStateEl = document.getElementById("cal-empty-state");
const calEmptyTextEl = document.getElementById("cal-empty-text");

const calNoteLabelEl = document.getElementById("cal-note-label");
const calNoteSavedStatus = document.getElementById("cal-note-saved-status");
const calDayNoteInput = document.getElementById("cal-day-note");

function toLocalDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseLocalDateKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function loadCalendarData() {
  try {
    const raw = localStorage.getItem(CALENDAR_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (e) {}
  return {};
}

let calendarData = loadCalendarData();
let selectedDateKey = toLocalDateKey(new Date());
let viewYear = new Date().getFullYear();
let viewMonth = new Date().getMonth();
let selectedTaskCat = "study";
let noteSaveTimer = null;

function saveCalendarData() {
  // Limpiar días vacíos para mantener localStorage ligero y ordenado
  Object.keys(calendarData).forEach((k) => {
    const entry = calendarData[k];
    const hasTasks = entry && Array.isArray(entry.tasks) && entry.tasks.length > 0;
    const hasNote = entry && typeof entry.note === "string" && entry.note.trim().length > 0;
    if (!hasTasks && !hasNote) {
      delete calendarData[k];
    }
  });
  try {
    localStorage.setItem(CALENDAR_STORAGE_KEY, JSON.stringify(calendarData));
  } catch (e) {}
  updateTodayCalendarBadge();
}

function getDayEntry(dateKey) {
  if (!calendarData[dateKey]) {
    calendarData[dateKey] = { tasks: [], note: "" };
  }
  if (!Array.isArray(calendarData[dateKey].tasks)) {
    calendarData[dateKey].tasks = [];
  }
  if (typeof calendarData[dateKey].note !== "string") {
    calendarData[dateKey].note = "";
  }
  return calendarData[dateKey];
}

function updateTodayCalendarBadge() {
  const todayStr = toLocalDateKey(new Date());
  const entry = calendarData[todayStr];
  const pendingCount = entry && Array.isArray(entry.tasks)
    ? entry.tasks.filter((tk) => !tk.done).length
    : 0;

  if (pendingCount > 0) {
    calTodayBadge.textContent = String(pendingCount);
    calTodayBadge.classList.remove("hidden");
  } else {
    calTodayBadge.classList.add("hidden");
  }
}

function syncCalendarCharacterTheme() {
  const isBella = personatgeActual === "bella";
  calTodayBadge.classList.toggle("bella-theme", isBella);
  document.querySelectorAll(".cal-day-cell.is-selected").forEach((cell) => {
    cell.classList.toggle("bella-theme", isBella);
  });
}

function getCategoryMeta(cat) {
  const tr = t();
  const map = {
    study: { icon: "📚", label: tr.calLegStudy, dotClass: "dot-study", badgeClass: "cat-study" },
    exam: { icon: "📝", label: tr.calLegExam, dotClass: "dot-exam", badgeClass: "cat-exam" },
    personal: { icon: "🌸", label: tr.calLegPersonal, dotClass: "dot-personal", badgeClass: "cat-personal" },
    important: { icon: "⭐", label: tr.calLegImportant, dotClass: "dot-important", badgeClass: "cat-important" }
  };
  return map[cat] || map.study;
}

function renderCalendarGrid() {
  const tr = t();
  const todayStr = toLocalDateKey(new Date());
  const isBella = personatgeActual === "bella";

  calMonthYearEl.textContent = `${tr.calMonths[viewMonth]} ${viewYear}`;
  calDaysGridEl.innerHTML = "";

  const firstOfMonth = new Date(viewYear, viewMonth, 1);
  // Lunes = 0 ... Domingo = 6
  const startOffset = (firstOfMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  for (let i = 0; i < startOffset; i++) {
    const emptyDiv = document.createElement("div");
    emptyDiv.className = "cal-day-cell empty";
    calDaysGridEl.appendChild(emptyDiv);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateObj = new Date(viewYear, viewMonth, day);
    const key = toLocalDateKey(dateObj);
    const entry = calendarData[key];
    const tasks = entry && Array.isArray(entry.tasks) ? entry.tasks : [];
    const hasNote = entry && typeof entry.note === "string" && entry.note.trim().length > 0;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cal-day-cell";
    if (key === todayStr) btn.classList.add("is-today");
    if (key === selectedDateKey) {
      btn.classList.add("is-selected");
      if (isBella) btn.classList.add("bella-theme");
    }

    const numSpan = document.createElement("span");
    numSpan.className = "cal-day-num";
    numSpan.textContent = String(day);
    btn.appendChild(numSpan);

    const dotsWrap = document.createElement("span");
    dotsWrap.className = "cal-day-dots";

    if (tasks.length > 0) {
      tasks.slice(0, 3).forEach((tk) => {
        const dot = document.createElement("i");
        const meta = getCategoryMeta(tk.cat);
        dot.className = `cal-dot ${tk.done ? "dot-done" : meta.dotClass}`;
        dotsWrap.appendChild(dot);
      });
    } else if (hasNote) {
      const dot = document.createElement("i");
      dot.className = "cal-dot dot-important";
      dotsWrap.appendChild(dot);
    }

    btn.appendChild(dotsWrap);

    btn.addEventListener("click", () => {
      selectedDateKey = key;
      renderCalendarGrid();
      renderSelectedDayPanel();
    });

    calDaysGridEl.appendChild(btn);
  }
}

function renderSelectedDayPanel() {
  const tr = t();
  const dateObj = parseLocalDateKey(selectedDateKey);
  const weekdayName = tr.calWeekdaysFull[dateObj.getDay()];
  const monthName = tr.calMonths[dateObj.getMonth()];
  calSelectedDateLabel.textContent = tr.calFormatDate(
    weekdayName,
    dateObj.getDate(),
    monthName,
    dateObj.getFullYear()
  );

  // Mostrar minutos estudiados ese día si existen en localStorage
  const studiedMins =
    selectedDateKey === todayKey.replace("pomodoro_cozy_", "")
      ? minutsEstudiatsAvui
      : Number(localStorage.getItem("pomodoro_cozy_" + selectedDateKey) || 0);

  if (studiedMins > 0) {
    const h = Math.floor(studiedMins / 60);
    const m = studiedMins % 60;
    calDayStudiedBadge.textContent = tr.calStudiedBadge(h, m);
    calDayStudiedBadge.classList.remove("hidden");
  } else {
    calDayStudiedBadge.classList.add("hidden");
  }

  const entry = getDayEntry(selectedDateKey);
  const tasks = entry.tasks;
  const pending = tasks.filter((tk) => !tk.done).length;
  const done = tasks.filter((tk) => tk.done).length;
  calDayStatsEl.textContent = tr.calStats(pending, done);

  calTasksListEl.innerHTML = "";
  if (tasks.length === 0) {
    calEmptyStateEl.classList.remove("hidden");
  } else {
    calEmptyStateEl.classList.add("hidden");
    // Ordenar: pendientes primero (respetando hora si tienen), completadas después
    const sorted = [...tasks].sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      if (a.time && b.time) return a.time.localeCompare(b.time);
      if (a.time) return -1;
      if (b.time) return 1;
      return (a.id || 0) - (b.id || 0);
    });

    sorted.forEach((tk) => {
      const meta = getCategoryMeta(tk.cat);
      const li = document.createElement("li");
      li.className = "cal-task-item" + (tk.done ? " done" : "");

      const timeHtml = tk.time
        ? `<span class="cal-task-time-pill">🕒 ${escapeHtml(tk.time)}</span>`
        : "";

      li.innerHTML = `
        <div class="cal-task-left">
          <button type="button" class="cal-check-btn" aria-label="Completar">${tk.done ? "✓" : ""}</button>
          <div class="cal-task-body">
            <div class="cal-task-meta-line">
              <span class="cal-task-badge ${meta.badgeClass}">${meta.icon} ${escapeHtml(meta.label)}</span>
              ${timeHtml}
            </div>
            <span class="cal-task-text">${escapeHtml(tk.text)}</span>
          </div>
        </div>
        <div class="cal-task-actions">
          <button type="button" class="cal-mini-action send-pomo" title="${tr.calSendToPomoTip}">▶</button>
          <button type="button" class="cal-mini-action edit" title="${tr.calEditTaskTip}">✎</button>
          <button type="button" class="cal-mini-action del" title="${tr.calDelTaskTip}">✕</button>
        </div>
      `;

      // Marcar completada / pendiente
      li.querySelector(".cal-check-btn").addEventListener("click", () => {
        tk.done = !tk.done;
        saveCalendarData();
        renderCalendarGrid();
        renderSelectedDayPanel();
        if (tk.done) playCozyChime("switch");
      });

      // Enviar tarea a la cola de bloques del temporizador Pomodoro
      li.querySelector(".send-pomo").addEventListener("click", () => {
        const cleanName = tk.text.slice(0, 32);
        blocksQueue.push({
          id: Date.now(),
          name: cleanName,
          studyMin: 50,
          breakMin: 10,
          done: false
        });
        saveBlocksQueue();
        actualitzarBloqueUI();
        playCozyChime("switch");
        const snapCalName = cleanName; escriureDialeg(() => t().calSentToPomoMsg(snapCalName));
      });

      // Editar texto de la tarea
      li.querySelector(".edit").addEventListener("click", () => {
        const updated = prompt(tr.calPromptEdit, tk.text);
        if (updated && updated.trim()) {
          tk.text = updated.trim().slice(0, 120);
          saveCalendarData();
          renderSelectedDayPanel();
        }
      });

      // Eliminar tarea
      li.querySelector(".del").addEventListener("click", () => {
        const idx = entry.tasks.findIndex((item) => item.id === tk.id);
        if (idx !== -1) {
          entry.tasks.splice(idx, 1);
          saveCalendarData();
          renderCalendarGrid();
          renderSelectedDayPanel();
        }
      });

      calTasksListEl.appendChild(li);
    });
  }

  calDayNoteInput.value = entry.note || "";
  calNoteSavedStatus.textContent = tr.calNoteSaved;
}

function updateCalendarLanguageUI() {
  const tr = t();
  calBtnLabel.textContent = tr.calBtn;
  btnOpenCalendar.title = tr.calBtnTip;
  calTitleText.textContent = tr.calModalTitle;
  calStorageText.textContent = tr.calStorageText;
  calStoragePill.title = tr.calStorageTip;
  btnCalExport.title = tr.calExportTip;
  btnCalImport.title = tr.calImportTip;
  btnCalToday.textContent = tr.calTodayBtn;

  const wdSpans = calWeekdaysEl.querySelectorAll("span");
  tr.calWeekdays.forEach((label, idx) => {
    if (wdSpans[idx]) wdSpans[idx].textContent = label;
  });

  calLegStudy.textContent = tr.calLegStudy;
  calLegExam.textContent = tr.calLegExam;
  calLegPersonal.textContent = tr.calLegPersonal;
  calLegImportant.textContent = tr.calLegImportant;

  document.querySelectorAll("[data-cat-label]").forEach((el) => {
    const key = el.getAttribute("data-cat-label");
    if (key === "study") el.textContent = tr.calLegStudy;
    if (key === "exam") el.textContent = tr.calLegExam;
    if (key === "personal") el.textContent = tr.calLegPersonal;
    if (key === "important") el.textContent = tr.calLegImportant;
  });

  calTaskInput.placeholder = tr.calTaskPlaceholder;
  btnCalAddTask.textContent = tr.calAddTaskBtn;
  calEmptyTextEl.textContent = tr.calEmptyText;
  calNoteLabelEl.textContent = tr.calNoteLabel;
  calDayNoteInput.placeholder = tr.calNotePlaceholder;
  calNoteSavedStatus.textContent = tr.calNoteSaved;

  renderCalendarGrid();
  renderSelectedDayPanel();
}

function openCalendarModal() {
  const now = new Date();
  selectedDateKey = toLocalDateKey(now);
  viewYear = now.getFullYear();
  viewMonth = now.getMonth();
  updateCalendarLanguageUI();
  syncCalendarCharacterTheme();
  calModalOverlay.classList.remove("hidden");
}

function closeCalendarModal() {
  calModalOverlay.classList.add("hidden");
}

btnOpenCalendar.addEventListener("click", openCalendarModal);
btnCloseCalendar.addEventListener("click", closeCalendarModal);

calModalOverlay.addEventListener("click", (e) => {
  if (e.target === calModalOverlay) {
    closeCalendarModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !calModalOverlay.classList.contains("hidden")) {
    closeCalendarModal();
  }
});

btnCalPrevMonth.addEventListener("click", () => {
  viewMonth -= 1;
  if (viewMonth < 0) {
    viewMonth = 11;
    viewYear -= 1;
  }
  renderCalendarGrid();
});

btnCalNextMonth.addEventListener("click", () => {
  viewMonth += 1;
  if (viewMonth > 11) {
    viewMonth = 0;
    viewYear += 1;
  }
  renderCalendarGrid();
});

btnCalToday.addEventListener("click", () => {
  const now = new Date();
  viewYear = now.getFullYear();
  viewMonth = now.getMonth();
  selectedDateKey = toLocalDateKey(now);
  renderCalendarGrid();
  renderSelectedDayPanel();
});

calCatChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    selectedTaskCat = chip.dataset.cat || "study";
    calCatChips.forEach((c) => c.classList.toggle("active", c === chip));
  });
});

calAddForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = calTaskInput.value.trim();
  if (!text) {
    calTaskInput.focus();
    return;
  }
  const timeVal = calTaskTimeInput.value || "";
  const entry = getDayEntry(selectedDateKey);
  entry.tasks.push({
    id: Date.now() + Math.floor(Math.random() * 1000),
    text,
    cat: selectedTaskCat,
    time: timeVal,
    done: false
  });
  saveCalendarData();
  calTaskInput.value = "";
  calTaskTimeInput.value = "";
  renderCalendarGrid();
  renderSelectedDayPanel();
  playCozyChime("switch");
});

calDayNoteInput.addEventListener("input", () => {
  const tr = t();
  calNoteSavedStatus.textContent = tr.calNoteSaving;
  const entry = getDayEntry(selectedDateKey);
  entry.note = calDayNoteInput.value;
  clearTimeout(noteSaveTimer);
  noteSaveTimer = setTimeout(() => {
    saveCalendarData();
    renderCalendarGrid();
    calNoteSavedStatus.textContent = tr.calNoteSaved;
  }, 220);
});

// Copia de seguridad y restauración manual opcional (.json)
btnCalExport.addEventListener("click", () => {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    calendar: calendarData
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `pomodoro-cozy-calendari-${toLocalDateKey(new Date())}.json`;
  a.click();
  URL.revokeObjectURL(url);
  escriureDialeg(() => t().calBackupOk);
});

btnCalImport.addEventListener("click", () => {
  calImportFile.click();
});

calImportFile.addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      const imported = parsed.calendar && typeof parsed.calendar === "object" ? parsed.calendar : parsed;
      if (!imported || typeof imported !== "object" || Array.isArray(imported)) {
        throw new Error("Invalid format");
      }
      calendarData = imported;
      saveCalendarData();
      renderCalendarGrid();
      renderSelectedDayPanel();
      escriureDialeg(() => t().calRestoreOk);
    } catch (err) {
      escriureDialeg(() => t().calRestoreErr);
    } finally {
      calImportFile.value = "";
    }
  };
  reader.readAsText(file);
});

// Sincronización entre pestañas si hubiera más de una abierta
window.addEventListener("storage", (e) => {
  if (e.key === CALENDAR_STORAGE_KEY) {
    calendarData = loadCalendarData();
    updateTodayCalendarBadge();
    if (!calModalOverlay.classList.contains("hidden")) {
      renderCalendarGrid();
      renderSelectedDayPanel();
    }
  }
});

// ============================================================================
// INICIALIZACIÓN GLOBAL DE LA APLICACIÓN
// ============================================================================
restoreTimerState();
actualitzarTempsAvui();
aplicarIdioma(currentLang, false);
seleccionarPersonatge(personatgeActual, false);
if (typeof restoredDialogueResolver === "function") {
  escriureDialeg(restoredDialogueResolver, false);
}
updateTodayCalendarBadge();
syncCalendarCharacterTheme();
