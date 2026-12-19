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
const hoyGoalTargetEl = document.getElementById("hoy-goal-target");
const hoyMiniBarFillEl = document.getElementById("hoy-mini-bar-fill");
const pillHoy = document.getElementById("pill-hoy");

// Elementos del modal de Estadísticas, Objetivo Diario y Ratxa ([S])
const statsModalOverlay = document.getElementById("stats-modal-overlay");
const btnCloseStats = document.getElementById("btn-close-stats");
const statsTitleText = document.getElementById("stats-title-text");
const statsGoalTitleEl = document.getElementById("stats-goal-title");
const statsGoalPillEl = document.getElementById("stats-goal-pill");
const statsGoalFillEl = document.getElementById("stats-goal-fill");
const statsGoalChips = document.querySelectorAll(".stats-goal-chip");
const statsKpiTodayEl = document.getElementById("stats-kpi-today");
const statsKpiTodayLabelEl = document.getElementById("stats-kpi-today-label");
const statsKpiStreakEl = document.getElementById("stats-kpi-streak");
const statsKpiStreakLabelEl = document.getElementById("stats-kpi-streak-label");
const statsKpiTotalEl = document.getElementById("stats-kpi-total");
const statsKpiTotalLabelEl = document.getElementById("stats-kpi-total-label");
const statsChartTitleEl = document.getElementById("stats-chart-title");
const statsBarsGridEl = document.getElementById("stats-bars-grid");
const statsBackupTitleEl = document.getElementById("stats-backup-title");
const btnFullExport = document.getElementById("btn-full-export");
const btnFullImport = document.getElementById("btn-full-import");
const fullImportFilenameEl = document.getElementById("full-import-filename");
const fullImportFile = document.getElementById("full-import-file");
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
const plannerSummaryEl = document.getElementById("planner-summary");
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
const btnMuteAll = document.getElementById("btn-mute-all");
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
    muteAllOff: "🔇 Silenciar tot",
    muteAllOn: "🔇 Tot silenciat",
    muteAllTip: "Aturar tots els sons (ambient, música i avisos)",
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
    newNameLabel: "Tema (opcional)",
    newNamePlaceholder: "Ex. Tema 1",
    cancel: "Cancel·lar",
    saveBlock: "✓ Afegir a la cua",
    moveUpTip: "Pujar bloc",
    moveDownTip: "Baixar bloc",
    editBlockTip: "Canviar el nom del bloc",
    deleteBlockTip: "Eliminar bloc",
    plannerPendingSummary: (durStr, endClock) => `Pendent: ${durStr} · Fi ~${endClock}`,
    plannerAllDoneSummary: "✓ Sessió completada",
    hoyStatsTip: "Clic o [S] per veure estadístiques i objectiu diari",
    statsModalTitle: "Progrés i Estadístiques",
    statsGoalTitle: (h) => `Objectiu diari d'estudi: ${h}h`,
    statsKpiTodayLabel: "Estudiat avui",
    statsKpiStreakLabel: "Ratxa activa",
    statsStreakDays: (d) => (d === 1 ? "1 dia" : `${d} dies`),
    statsKpiTotalLabel: "Total històric",
    statsChartTitle: "📅 Últims 7 dies d'estudi",
    statsBackupTitle: "Còpia completa (calendari, blocs i hores):",
    statsExportBtn: "↓ Exportar",
    statsImportBtn: "↑ Restaurar",
    statsNoFile: "Cap arxiu seleccionat",
    fullBackupOk: "💾 Còpia de seguretat completa descarregada!",
    fullRestoreOk: "✅ Còpia completa restaurada! S'han carregat calendari, blocs i estadístiques. ✨",
    fullRestoreErr: "⚠️ Aquest arxiu .json no té un format de còpia vàlid.",
    itemStudy: "estudi",
    itemBreak: "descans",
    blockSavedStudy: (doneMins, remClock) => (doneMins > 0 ? `${doneMins}m fets · queden ${remClock}` : `En curs · queden ${remClock}`),
    blockSavedBreak: (remClock) => `En descans · queden ${remClock}`,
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
    calViewMonth: "🗓️ Mensual",
    calViewWeek: "📋 Setmanal",
    calWeekRangeSameMonth: (d1, d2, mName, y) => `Setmana del ${d1} al ${d2} de ${mName.toLowerCase()} de ${y}`,
    calWeekRangeDiffMonth: (d1, m1, d2, m2, y) => `Setmana del ${d1} de ${m1.toLowerCase()} al ${d2} de ${m2.toLowerCase()} de ${y}`,
    calWeekEmptyCol: "Res apuntat",
    calWeekColAdd: "+ Afegir",
    calWeekTaskPlaceholder: (dayLabel) => `Afegir tasca per a ${dayLabel}...`,
    calWeekEditNoteBtn: "📝 Editar nota",
    calPromptDayNote: (dayLabel) => `Nota per a ${dayLabel}:`,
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
    muteAllOff: "🔇 Silenciar todo",
    muteAllOn: "🔇 Todo silenciado",
    muteAllTip: "Parar todos los sonidos (ambiente, música y avisos)",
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
    newNameLabel: "Tema (opcional)",
    newNamePlaceholder: "Ej. Tema 1",
    cancel: "Cancelar",
    saveBlock: "✓ Añadir a la cola",
    moveUpTip: "Subir bloque",
    moveDownTip: "Bajar bloque",
    editBlockTip: "Cambiar nombre del bloque",
    deleteBlockTip: "Eliminar bloque",
    plannerPendingSummary: (durStr, endClock) => `Pendiente: ${durStr} · Fin ~${endClock}`,
    plannerAllDoneSummary: "✓ Sesión completada",
    hoyStatsTip: "Clic o [S] para ver estadísticas y objetivo diario",
    statsModalTitle: "Progreso y Estadísticas",
    statsGoalTitle: (h) => `Objetivo diario de estudio: ${h}h`,
    statsKpiTodayLabel: "Estudiado hoy",
    statsKpiStreakLabel: "Racha activa",
    statsStreakDays: (d) => (d === 1 ? "1 día" : `${d} días`),
    statsKpiTotalLabel: "Total histórico",
    statsChartTitle: "📅 Últimos 7 días de estudio",
    statsBackupTitle: "Copia completa (calendario, bloques y horas):",
    statsExportBtn: "↓ Exportar",
    statsImportBtn: "↑ Restaurar",
    statsNoFile: "Ningún archivo seleccionado",
    fullBackupOk: "💾 ¡Copia de seguridad completa descargada!",
    fullRestoreOk: "✅ ¡Copia completa restaurada! Se han cargado calendario, bloques y estadísticas. ✨",
    fullRestoreErr: "⚠️ Este archivo .json no tiene un formato de copia válido.",
    itemStudy: "estudio",
    itemBreak: "descanso",
    blockSavedStudy: (doneMins, remClock) => (doneMins > 0 ? `${doneMins}m hechos · quedan ${remClock}` : `En curso · quedan ${remClock}`),
    blockSavedBreak: (remClock) => `En descanso · quedan ${remClock}`,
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
    calViewMonth: "🗓️ Mensual",
    calViewWeek: "📋 Semanal",
    calWeekRangeSameMonth: (d1, d2, mName, y) => `Semana del ${d1} al ${d2} de ${mName.toLowerCase()} de ${y}`,
    calWeekRangeDiffMonth: (d1, m1, d2, m2, y) => `Semana del ${d1} de ${m1.toLowerCase()} al ${d2} de ${m2.toLowerCase()} de ${y}`,
    calWeekEmptyCol: "Nada apuntado",
    calWeekColAdd: "+ Añadir",
    calWeekTaskPlaceholder: (dayLabel) => `Añadir tarea para ${dayLabel}...`,
    calWeekEditNoteBtn: "📝 Editar nota",
    calPromptDayNote: (dayLabel) => `Nota para ${dayLabel}:`,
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

function formatElapsedShort(secVal) {
  const total = Math.max(0, Math.floor(secVal));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  if (mins === 0) return `${secs} s`;
  if (secs === 0) return `${mins} min`;
  return `${mins} min ${secs} s`;
}

function clearBlockSavedProgress(blk) {
  if (!blk || typeof blk !== "object") return;
  delete blk.savedMode;
  delete blk.savedRemainingSec;
  delete blk.savedTotalSec;
}

function hasSavedBlockProgress(blk) {
  if (!blk || blk.done) return false;
  if (typeof blk.savedRemainingSec !== "number" || blk.savedRemainingSec <= 0) return false;
  const mode = blk.savedMode === "descanso" ? "descanso" : "estudio";
  const total =
    typeof blk.savedTotalSec === "number" && blk.savedTotalSec > 0
      ? blk.savedTotalSec
      : (mode === "estudio" ? blk.studyMin : blk.breakMin) * 60;
  return mode === "descanso"
    ? blk.savedRemainingSec <= total
    : blk.savedRemainingSec < total;
}

function saveCurrentBlockProgress() {
  const blk = getCurrentBlock();
  if (!blk || blk.done) return;
  if (isRunning) {
    syncTimerWithClock();
  }
  const rem = Math.max(0, Math.floor(segonsRestants));
  const tot = Math.max(1, Math.floor(segonsTotals));
  if (modo === "descanso" && rem > 0) {
    blk.savedMode = "descanso";
    blk.savedRemainingSec = Math.min(tot, rem);
    blk.savedTotalSec = tot;
  } else if (modo === "estudio" && rem > 0 && rem < tot) {
    blk.savedMode = "estudio";
    blk.savedRemainingSec = rem;
    blk.savedTotalSec = tot;
  } else {
    clearBlockSavedProgress(blk);
  }
}

function loadBlockIntoTimer(blk) {
  if (hasSavedBlockProgress(blk)) {
    modo = blk.savedMode === "descanso" ? "descanso" : "estudio";
    const fallbackTot = (modo === "estudio" ? blk.studyMin : blk.breakMin) * 60;
    segonsTotals =
      typeof blk.savedTotalSec === "number" && blk.savedTotalSec > 0
        ? blk.savedTotalSec
        : fallbackTot;
    segonsRestants = Math.max(1, Math.min(segonsTotals, Math.floor(blk.savedRemainingSec)));
    return true;
  }
  clearBlockSavedProgress(blk);
  modo = "estudio";
  segonsTotals = blk.studyMin * 60;
  segonsRestants = segonsTotals;
  return false;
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

const DAILY_GOAL_KEY = "pomodoro_cozy_daily_goal_v1";
const DESKTOP_NOTE_KEY = "pomodoro_cozy_desktop_note_v1";
let dailyGoalHours = Math.max(1, Math.min(12, Number(localStorage.getItem(DAILY_GOAL_KEY)) || 4));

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
          school.credit(stepBlk, targetEnd);
          minutsEstudiatsAvui += stepBlk.studyMin;
          localStorage.setItem(todayKey, String(minutsEstudiatsAvui));
          stepBlk.done = true;
          clearBlockSavedProgress(stepBlk);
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

const MUTE_ALL_KEY = "pomodoro_cozy_mute_all_v1";
let isAllMuted = localStorage.getItem(MUTE_ALL_KEY) === "true";

let activeSoundMode = null;
let isMusicEnabled = false;

let activeAmbientNodes = [];
let activeAmbientTimers = [];
let activeMusicNodes = [];
let musicIntervalId = null;
let musicChordIndex = 0;

function getEffectiveMasterGain() {
  if (isAllMuted) return 0;
  return getSliderVolume();
}

function updateMuteAllUI() {
  const tr = t();
  if (btnMuteAll) {
    btnMuteAll.textContent = isAllMuted ? tr.muteAllOn : tr.muteAllOff;
    btnMuteAll.title = tr.muteAllTip;
    btnMuteAll.classList.toggle("active", isAllMuted);
    btnMuteAll.setAttribute("aria-pressed", String(isAllMuted));
  }
  const v = getSliderVolume();
  if (volIcon) {
    volIcon.textContent = isAllMuted || v === 0 ? "🔇" : v < 0.4 ? "🔉" : "🔊";
  }
}

function setAllMuted(muted, withDialogue = false) {
  isAllMuted = Boolean(muted);
  localStorage.setItem(MUTE_ALL_KEY, String(isAllMuted));
  updateMuteAllUI();

  if (isAllMuted) {
    if (activeSoundMode) {
      activeSoundMode = null;
      document.body.classList.remove("mode-lluvia", "mode-hoguera", "mode-alfa");
      soundBtns.forEach((btn) => btn.classList.remove("active"));
      stopAmbientSoundNodes();
    }
    if (isMusicEnabled) {
      isMusicEnabled = false;
      btnMusicToggle.classList.remove("active");
      if (musicIntervalId) {
        clearInterval(musicIntervalId);
        musicIntervalId = null;
      }
      stopCozyMusicNodes();
    }
    if (audioCtx && masterBusGain) {
      const now = audioCtx.currentTime;
      masterBusGain.gain.cancelScheduledValues(now);
      masterBusGain.gain.setValueAtTime(0, now);
    }
    updateMediaSessionMetadata();
  } else {
    if (audioCtx && masterBusGain) {
      const now = audioCtx.currentTime;
      masterBusGain.gain.cancelScheduledValues(now);
      masterBusGain.gain.setTargetAtTime(getSliderVolume(), now, 0.04);
    }
  }

  if (withDialogue) {
    if (!isAllMuted) playCozyChime("switch");
    const snapMuted = isAllMuted;
    escriureDialeg(() => (snapMuted ? getPersonaData().muteAllOnMsg : getPersonaData().muteAllOffMsg));
  }
}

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
    if (!isAllMuted && activeSoundMode) parts.push(soundNames[activeSoundMode]);
    if (!isAllMuted && isMusicEnabled) parts.push("Música");

    navigator.mediaSession.metadata = new MediaMetadata({
      title: parts.join(" · "),
      artist: "Canela & Bella · Pomodoro Cozy",
      album: "Pomodoro Cozy"
    });

    const hasAudioOrTimer = Boolean((!isAllMuted && (activeSoundMode || isMusicEnabled)) || isRunning);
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
    masterBusGain.gain.value = getEffectiveMasterGain();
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
  if (isAllMuted || getSliderVolume() <= 0) return;
  try {
    const ctx = ensureAudioGraph();
    if (!ctx) return;
    activateBackgroundAudioBridge();

    const triggerNotes = () => {
      if (isAllMuted || getSliderVolume() <= 0) return;
      const now = ctx.currentTime;
      let sequence;
      if (alertType === "toBreak") {
        sequence = [
          { freq: 659.25, t: 0.00, dur: 0.34 },
          { freq: 523.25, t: 0.14, dur: 0.34 },
          { freq: 392.00, t: 0.28, dur: 0.40 },
          { freq: 523.25, t: 0.44, dur: 0.56 },
          { freq: 659.25, t: 0.82, dur: 0.32 },
          { freq: 783.99, t: 0.98, dur: 0.68 }
        ];
      } else if (alertType === "toStudy") {
        sequence = [
          { freq: 523.25, t: 0.00, dur: 0.28 },
          { freq: 659.25, t: 0.13, dur: 0.28 },
          { freq: 783.99, t: 0.26, dur: 0.30 },
          { freq: 1046.50, t: 0.40, dur: 0.62 },
          { freq: 783.99, t: 0.72, dur: 0.25 },
          { freq: 1046.50, t: 0.88, dur: 0.68 }
        ];
      } else {
        sequence = [
          { freq: 523.25, t: 0.00, dur: 0.24 },
          { freq: 659.25, t: 0.12, dur: 0.24 },
          { freq: 783.99, t: 0.24, dur: 0.24 },
          { freq: 1046.50, t: 0.36, dur: 0.48 },
          { freq: 880.00, t: 0.66, dur: 0.26 },
          { freq: 1046.50, t: 0.84, dur: 0.78 }
        ];
      }

      const vol = Math.min(0.65, Math.max(0.06, getSliderVolume() * 0.72));
      const chimeDest = masterBusGain || finalOutputMixer || ctx.destination;

      sequence.forEach((n) => {
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(n.freq, now + n.t);

        overtone.type = "triangle";
        overtone.frequency.setValueAtTime(n.freq * 2, now + n.t);

        const overtoneGain = ctx.createGain();
        overtoneGain.gain.value = 0.16;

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
  activeAmbientTimers.forEach((id) => {
    clearInterval(id);
    clearTimeout(id);
  });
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
  }, 140);
}

function stopCozyMusicNodes() {
  const nodesToStop = [...activeMusicNodes];
  activeMusicNodes = [];
  setTimeout(() => {
    nodesToStop.forEach((node) => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch (e) {}
    });
  }, 280);
}

function createNoiseBuffer(ctx, type = "pink", durationSec = 5) {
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
  } else if (type === "white") {
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.45;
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
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.048;
      b6 = white * 0.115926;
    }
  }

  const fadeSamples = Math.floor(sampleRate * 0.22);
  for (let i = 0; i < fadeSamples; i++) {
    const ratio = i / fadeSamples;
    data[i] = data[i] * ratio + data[length - fadeSamples + i] * (1 - ratio);
  }

  return buffer;
}

// ----------------------------------------------------------------------------
// 1) LLUVIA REALISTA EN ESTÉREO (cortina de lluvia + techo cálido + gotas orgánicas)
// ----------------------------------------------------------------------------
function startLluviaSound(ctx, dest) {
  const rainBufL = createNoiseBuffer(ctx, "pink", 6);
  const rainBufR = createNoiseBuffer(ctx, "pink", 6);
  const roofBuf = createNoiseBuffer(ctx, "brown", 5);
  const dropImpulseBuf = createNoiseBuffer(ctx, "white", 1);

  const merger = ctx.createChannelMerger(2);

  // Canal Izquierdo de cortina de lluvia
  const srcL = ctx.createBufferSource();
  srcL.buffer = rainBufL;
  srcL.loop = true;

  const hpL = ctx.createBiquadFilter();
  hpL.type = "highpass";
  hpL.frequency.value = 170;

  const lpL = ctx.createBiquadFilter();
  lpL.type = "lowpass";
  lpL.frequency.value = 880;
  lpL.Q.value = 0.45;

  const gainL = ctx.createGain();
  gainL.gain.value = 0.72;

  srcL.connect(hpL);
  hpL.connect(lpL);
  lpL.connect(gainL);
  gainL.connect(merger, 0, 0);

  // Canal Derecho de cortina de lluvia (descorrelacionado para amplitud envolvente)
  const srcR = ctx.createBufferSource();
  srcR.buffer = rainBufR;
  srcR.loop = true;

  const hpR = ctx.createBiquadFilter();
  hpR.type = "highpass";
  hpR.frequency.value = 185;

  const lpR = ctx.createBiquadFilter();
  lpR.type = "lowpass";
  lpR.frequency.value = 930;
  lpR.Q.value = 0.45;

  const gainR = ctx.createGain();
  gainR.gain.value = 0.72;

  srcR.connect(hpR);
  hpR.connect(lpR);
  lpR.connect(gainR);
  gainR.connect(merger, 0, 1);

  // Capa profunda cálida de lluvia constante sobre el tejado/ventana
  const roofSrc = ctx.createBufferSource();
  roofSrc.buffer = roofBuf;
  roofSrc.loop = true;

  const roofLp = ctx.createBiquadFilter();
  roofLp.type = "lowpass";
  roofLp.frequency.value = 155;

  const roofGain = ctx.createGain();
  roofGain.gain.value = 0.42;

  roofSrc.connect(roofLp);
  roofLp.connect(roofGain);
  roofGain.connect(merger, 0, 0);
  roofGain.connect(merger, 0, 1);

  // Brisa muy lenta que hace respirar la intensidad de la lluvia de forma natural
  const breezeLfo = ctx.createOscillator();
  const breezeDepth = ctx.createGain();
  breezeLfo.type = "sine";
  breezeLfo.frequency.value = 0.065;
  breezeDepth.gain.value = 135;
  breezeLfo.connect(breezeDepth);
  breezeDepth.connect(lpL.frequency);
  breezeDepth.connect(lpR.frequency);

  merger.connect(dest);

  srcL.start();
  srcR.start();
  roofSrc.start();
  breezeLfo.start();

  activeAmbientNodes.push(
    srcL, hpL, lpL, gainL,
    srcR, hpR, lpR, gainR,
    roofSrc, roofLp, roofGain,
    breezeLfo, breezeDepth, merger
  );

  // Gotas individuales acústicas sobre cristal y hojas (impulsos filtrados, no pitidos)
  const scheduleRainDrop = () => {
    if (activeSoundMode !== "lluvia") return;
    const nextDelay = 65 + Math.random() * 240;
    const tid = setTimeout(() => {
      if (activeSoundMode !== "lluvia") return;
      try {
        const now = ctx.currentTime;
        const burst = ctx.createBufferSource();
        burst.buffer = dropImpulseBuf;

        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 1350 + Math.random() * 2150;
        bp.Q.value = 2.4 + Math.random() * 2.2;

        const dropGain = ctx.createGain();
        const peak = 0.025 + Math.random() * 0.055;
        const dur = 0.012 + Math.random() * 0.022;
        dropGain.gain.setValueAtTime(0.0001, now);
        dropGain.gain.linearRampToValueAtTime(peak, now + 0.002);
        dropGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

        const panner = typeof ctx.createStereoPanner === "function" ? ctx.createStereoPanner() : null;
        if (panner) {
          panner.pan.value = (Math.random() * 2 - 1) * 0.82;
        }

        burst.connect(bp);
        bp.connect(dropGain);
        if (panner) {
          dropGain.connect(panner);
          panner.connect(dest);
        } else {
          dropGain.connect(dest);
        }

        burst.start(now, Math.random() * 0.7, dur + 0.01);
      } catch (e) {}
      scheduleRainDrop();
    }, nextDelay);
    activeAmbientTimers.push(tid);
  };

  scheduleRainDrop();
}

// ----------------------------------------------------------------------------
// 2) HOGUERA ACOGEDORA (brasas graves + llama viva + chasquidos de madera)
// ----------------------------------------------------------------------------
function startHogueraSound(ctx, dest) {
  const hearthBuf = createNoiseBuffer(ctx, "brown", 5);
  const flameBuf = createNoiseBuffer(ctx, "pink", 5);
  const crackleBuf = createNoiseBuffer(ctx, "pink", 2);

  // Cuerpo grave y cálido del hogar
  const hearthSrc = ctx.createBufferSource();
  hearthSrc.buffer = hearthBuf;
  hearthSrc.loop = true;

  const hearthLp = ctx.createBiquadFilter();
  hearthLp.type = "lowpass";
  hearthLp.frequency.value = 145;

  const hearthGain = ctx.createGain();
  hearthGain.gain.value = 0.82;

  // Murmullo medio de la llama bailando con dos LFO asíncronos
  const flameSrc = ctx.createBufferSource();
  flameSrc.buffer = flameBuf;
  flameSrc.loop = true;

  const flameBp = ctx.createBiquadFilter();
  flameBp.type = "bandpass";
  flameBp.frequency.value = 320;
  flameBp.Q.value = 0.85;

  const flameGain = ctx.createGain();
  flameGain.gain.value = 0.44;

  const lfo1 = ctx.createOscillator();
  const lfo1Gain = ctx.createGain();
  lfo1.type = "sine";
  lfo1.frequency.value = 0.21;
  lfo1Gain.gain.value = 0.14;
  lfo1.connect(lfo1Gain);
  lfo1Gain.connect(flameGain.gain);

  const lfo2 = ctx.createOscillator();
  const lfo2Gain = ctx.createGain();
  lfo2.type = "triangle";
  lfo2.frequency.value = 0.57;
  lfo2Gain.gain.value = 0.09;
  lfo2.connect(lfo2Gain);
  lfo2Gain.connect(flameGain.gain);

  hearthSrc.connect(hearthLp);
  hearthLp.connect(hearthGain);
  hearthGain.connect(dest);

  flameSrc.connect(flameBp);
  flameBp.connect(flameGain);
  flameGain.connect(dest);

  hearthSrc.start();
  flameSrc.start();
  lfo1.start();
  lfo2.start();

  activeAmbientNodes.push(
    hearthSrc, hearthLp, hearthGain,
    flameSrc, flameBp, flameGain,
    lfo1, lfo1Gain, lfo2, lfo2Gain
  );

  // Chasquidos orgánicos de madera y brasas
  const triggerSinglePop = (delayOffset = 0) => {
    const now = ctx.currentTime + delayOffset;
    const isDeepThump = Math.random() < 0.22;

    const burst = ctx.createBufferSource();
    burst.buffer = crackleBuf;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    if (isDeepThump) {
      bp.frequency.value = 240 + Math.random() * 220;
      bp.Q.value = 2.0;
    } else {
      bp.frequency.value = 1850 + Math.random() * 2700;
      bp.Q.value = 3.2 + Math.random() * 2.8;
    }

    const g = ctx.createGain();
    const peak = isDeepThump ? 0.18 + Math.random() * 0.14 : 0.11 + Math.random() * 0.22;
    const dur = isDeepThump ? 0.045 + Math.random() * 0.03 : 0.016 + Math.random() * 0.025;

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peak, now + 0.0025);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    const panner = typeof ctx.createStereoPanner === "function" ? ctx.createStereoPanner() : null;
    if (panner) {
      panner.pan.value = (Math.random() * 2 - 1) * 0.42;
    }

    burst.connect(bp);
    bp.connect(g);
    if (panner) {
      g.connect(panner);
      panner.connect(dest);
    } else {
      g.connect(dest);
    }

    burst.start(now, Math.random() * 1.4, dur + 0.015);
  };

  const scheduleCrackle = () => {
    if (activeSoundMode !== "hoguera") return;
    const nextDelay = 85 + Math.random() * 340;
    const tid = setTimeout(() => {
      if (activeSoundMode !== "hoguera") return;
      try {
        triggerSinglePop(0);
        if (Math.random() < 0.34) {
          triggerSinglePop(0.035 + Math.random() * 0.06);
        }
      } catch (e) {}
      scheduleCrackle();
    }, nextDelay);
    activeAmbientTimers.push(tid);
  };

  scheduleCrackle();
}

// ----------------------------------------------------------------------------
// 3) ONDAS ALFA (10 Hz) CÁLIDAS Y PROFUNDAS (colchón aterciopelado + pad armónico)
// ----------------------------------------------------------------------------
function startOndasAlfaSound(ctx, dest) {
  // Colchón suave de ruido rosa filtrado para envolver sin sonar clínico ni metálico
  const velvetBuf = createNoiseBuffer(ctx, "pink", 6);
  const velvetSrc = ctx.createBufferSource();
  velvetSrc.buffer = velvetBuf;
  velvetSrc.loop = true;

  const velvetLp = ctx.createBiquadFilter();
  velvetLp.type = "lowpass";
  velvetLp.frequency.value = 250;

  const velvetGain = ctx.createGain();
  velvetGain.gain.value = 0.28;

  velvetSrc.connect(velvetLp);
  velvetLp.connect(velvetGain);
  velvetGain.connect(dest);
  velvetSrc.start();

  // Bus cálido del acorde ambiental con modulación alfa exacta a 10 Hz
  const padBus = ctx.createGain();
  padBus.gain.value = 0.24;

  const padFilter = ctx.createBiquadFilter();
  padFilter.type = "lowpass";
  padFilter.frequency.value = 350;
  padFilter.Q.value = 0.65;

  // Pulso isocrónico suave a 10.0 Hz (funciona tanto con altavoces del iPad como con auriculares)
  const alphaPulseOsc = ctx.createOscillator();
  const alphaPulseDepth = ctx.createGain();
  alphaPulseOsc.type = "sine";
  alphaPulseOsc.frequency.value = 10.0;
  alphaPulseDepth.gain.value = 0.045;
  alphaPulseOsc.connect(alphaPulseDepth);
  alphaPulseDepth.connect(padBus.gain);

  // Acorde cálido Fmaj9/C grave (C3, G3, B3, D4) con ondas triangulares suaves
  const padFreqs = [130.81, 196.00, 246.94, 293.66];
  const padOscs = padFreqs.map((freq, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = idx === 0 ? "sine" : "triangle";
    osc.frequency.value = freq;
    osc.detune.value = (idx - 1.5) * 3.5;
    g.gain.value = idx === 0 ? 0.42 : 0.22;
    osc.connect(g);
    g.connect(padFilter);
    osc.start();
    return osc;
  });

  padFilter.connect(padBus);
  padBus.connect(dest);

  // Capa binaural grave sutil (136.1 Hz Izquierda / 146.1 Hz Derecha -> diferencia exacta 10 Hz)
  const merger = ctx.createChannelMerger(2);
  const binL = ctx.createOscillator();
  const binR = ctx.createOscillator();
  binL.type = "sine";
  binR.type = "sine";
  binL.frequency.value = 136.1;
  binR.frequency.value = 146.1;

  const binGainL = ctx.createGain();
  const binGainR = ctx.createGain();
  binGainL.gain.value = 0.095;
  binGainR.gain.value = 0.095;

  binL.connect(binGainL);
  binR.connect(binGainR);
  binGainL.connect(merger, 0, 0);
  binGainR.connect(merger, 0, 1);
  merger.connect(dest);

  binL.start();
  binR.start();
  alphaPulseOsc.start();

  activeAmbientNodes.push(
    velvetSrc, velvetLp, velvetGain,
    ...padOscs, padFilter, padBus,
    alphaPulseOsc, alphaPulseDepth,
    binL, binR, binGainL, binGainR, merger
  );
}

function getPersonaData() {
  return PERSONATGES[personatgeActual][currentLang];
}

function setAmbientMode(newMode) {
  const ctx = ensureAudioGraph();
  activateBackgroundAudioBridge();

  const targetMode = activeSoundMode === newMode ? null : newMode;

  if (targetMode && isAllMuted) {
    setAllMuted(false, false);
  }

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
      ambientBusGain.gain.linearRampToValueAtTime(1.0, now + 0.65);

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
// CAPA OPCIONAL DE MÚSICA SUAVE DE ESTUDIO (Felt Piano & Cozy Lo-Fi)
// ============================================================================
const COZY_PROGRESSION = [
  { chord: [174.61, 220.00, 261.63, 329.63, 392.00], melody: [659.25, 587.33, 523.25] }, // Fmaj9
  { chord: [164.81, 196.00, 246.94, 293.66, 392.00], melody: [587.33, 493.88, 392.00] }, // Em7
  { chord: [146.83, 174.61, 220.00, 261.63, 329.63], melody: [523.25, 587.33, 659.25] }, // Dm9
  { chord: [130.81, 196.00, 246.94, 293.66, 329.63], melody: [587.33, 523.25, 493.88] }, // Cmaj9
  { chord: [110.00, 196.00, 246.94, 261.63, 329.63], melody: [659.25, 783.99, 659.25] }, // Am9
  { chord: [146.83, 220.00, 261.63, 329.63, 349.23], melody: [587.33, 523.25, 440.00] }, // Dm9
  { chord: [196.00, 246.94, 293.66, 349.23, 440.00], melody: [523.25, 587.33, 659.25] }, // G13sus4
  { chord: [130.81, 196.00, 246.94, 329.63, 392.00], melody: [523.25, 392.00, 523.25] }  // Cmaj9
];

function triggerFeltPianoNote(ctx, dest, freq, startTime, duration, peakGain, panPos = 0) {
  const fundOsc = ctx.createOscillator();
  const tineOsc = ctx.createOscillator();
  const fundGain = ctx.createGain();
  const tineGain = ctx.createGain();

  fundOsc.type = "sine";
  fundOsc.frequency.setValueAtTime(freq, startTime);

  // Armónico dulce de martillo/tine que decae rápido como un piano con sordina
  tineOsc.type = "triangle";
  tineOsc.frequency.setValueAtTime(freq * 2, startTime);

  fundGain.gain.setValueAtTime(0.0001, startTime);
  fundGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.045);
  fundGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  tineGain.gain.setValueAtTime(0.0001, startTime);
  tineGain.gain.linearRampToValueAtTime(peakGain * 0.24, startTime + 0.015);
  tineGain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(0.65, duration * 0.35));

  const panner = typeof ctx.createStereoPanner === "function" ? ctx.createStereoPanner() : null;
  if (panner) {
    panner.pan.setValueAtTime(panPos, startTime);
  }

  fundOsc.connect(fundGain);
  tineOsc.connect(tineGain);

  if (panner) {
    fundGain.connect(panner);
    tineGain.connect(panner);
    panner.connect(dest);
  } else {
    fundGain.connect(dest);
    tineGain.connect(dest);
  }

  fundOsc.start(startTime);
  tineOsc.start(startTime);
  fundOsc.stop(startTime + duration + 0.06);
  tineOsc.stop(startTime + duration + 0.06);
}

function playCozyChordStep(ctx) {
  if (!isMusicEnabled || !musicBusGain || isAllMuted) return;
  const stepData = COZY_PROGRESSION[musicChordIndex % COZY_PROGRESSION.length];
  musicChordIndex++;

  const now = ctx.currentTime;
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 780;
  lp.Q.value = 0.55;

  // Eco estéreo suave que da sensación de habitación acogedora
  const delayL = ctx.createDelay(1.0);
  const delayR = ctx.createDelay(1.0);
  delayL.delayTime.value = 0.36;
  delayR.delayTime.value = 0.52;

  const wetGain = ctx.createGain();
  wetGain.gain.value = 0.22;

  const echoMerger = ctx.createChannelMerger(2);
  delayL.connect(echoMerger, 0, 0);
  delayR.connect(echoMerger, 0, 1);
  echoMerger.connect(wetGain);
  wetGain.connect(musicBusGain);

  lp.connect(musicBusGain);
  lp.connect(delayL);
  lp.connect(delayR);

  // Acorde arpegiado suavemente
  stepData.chord.forEach((freq, idx) => {
    const tOffset = idx * 0.075 + (Math.random() * 0.015);
    const peak = idx === 0 ? 0.062 : 0.036;
    const pan = (idx / Math.max(1, stepData.chord.length - 1) - 0.5) * 0.45;
    triggerFeltPianoNote(ctx, lp, freq, now + tOffset, 4.35, peak, pan);
  });

  // Pequeña melodía delicada en el registro agudo
  stepData.melody.forEach((mFreq, mIdx) => {
    if (mIdx === 2 && Math.random() < 0.32) return;
    const mTime = now + 1.15 + mIdx * 1.05 + (Math.random() * 0.06);
    const mPeak = 0.024 + Math.random() * 0.008;
    const mPan = (Math.random() * 2 - 1) * 0.35;
    triggerFeltPianoNote(ctx, lp, mFreq, mTime, 1.85, mPeak, mPan);
  });
}

function toggleCozyMusic() {
  const ctx = ensureAudioGraph();
  activateBackgroundAudioBridge();

  const nextMusicState = !isMusicEnabled;
  if (nextMusicState && isAllMuted) {
    setAllMuted(false, false);
  }

  isMusicEnabled = nextMusicState;
  btnMusicToggle.classList.toggle("active", isMusicEnabled);

  if (musicIntervalId) {
    clearInterval(musicIntervalId);
    musicIntervalId = null;
  }

  updateMediaSessionMetadata();

  if (!isMusicEnabled) {
    if (ctx && musicBusGain) {
      const now = ctx.currentTime;
      musicBusGain.gain.cancelScheduledValues(now);
      musicBusGain.gain.setTargetAtTime(0.0001, now, 0.25);
    }
    stopCozyMusicNodes();
    escriureDialeg(() => getPersonaData().musicaOff);
    return;
  }

  if (ctx && musicBusGain) {
    const beginMusic = () => {
      if (!isMusicEnabled) return;
      const now = ctx.currentTime;
      musicBusGain.gain.cancelScheduledValues(now);
      musicBusGain.gain.setValueAtTime(0.0001, now);
      musicBusGain.gain.linearRampToValueAtTime(0.9, now + 0.55);
      playCozyChordStep(ctx);
      musicIntervalId = setInterval(() => {
        if (isMusicEnabled && ctx.state === "running") {
          playCozyChordStep(ctx);
        }
      }, 4600);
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
  if (v > 0 && isAllMuted) {
    isAllMuted = false;
    localStorage.setItem(MUTE_ALL_KEY, "false");
  }
  updateMuteAllUI();
  if (audioCtx && masterBusGain) {
    masterBusGain.gain.setTargetAtTime(getEffectiveMasterGain(), audioCtx.currentTime, 0.05);
  }
});

if (btnMuteAll) {
  btnMuteAll.addEventListener("click", () => {
    setAllMuted(!isAllMuted, true);
  });
}

if (volIcon) {
  volIcon.addEventListener("click", () => {
    setAllMuted(!isAllMuted, true);
  });
  volIcon.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setAllMuted(!isAllMuted, true);
    }
  });
}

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
      reprendreEstudiBloc: (num, mat, fets, queden) => `Tornem al Bloc ${num} · ${mat}! Ja portaves ${fets} fets i et queden ${queden}. Quan vulguis, prem Iniciar! ✏️`,
      reprendreDescansBloc: (num, mat, queden) => `Tornem al descans del Bloc ${num} · ${mat} (et queden ${queden}). Prem Iniciar quan vulguis! 🌙`,
      llestDescans: (mins) => `Mode descans activat (${mins} min). Estira les espatlles i descansa la vista. 🌙`,
      novaMateria: (mat) => `Apuntat! Preparem la taula per estudiar ${mat}. 📖`,
      modesSo: {
        lluvia: "🌧️ Mode Pluja activat: quina pau fa sentir les gotetes caure a la finestra mentre estudies.",
        hoguera: "🔥 Mode Foguera activat: he encès la llumeta i el foc per a una sessió súper acollidora.",
        alfa: "🧠 Mode Ones Alfa (10 Hz) activat: freqüència suau ideal per a concentració profunda."
      },
      soOff: "☀️ So ambient apagat. Tornem a la llum natural del dia!",
      musicaOn: "🎵 Música suau d'estudi activada. Seguirà sonant encara que bloquegis la pantalla de l'iPad.",
      musicaOff: "🎵 Música suau pausada.",
      muteAllOnMsg: "🔇 Tot en silenci: he aturat el so ambient, la música i també els avisos sonors.",
      muteAllOffMsg: "🔊 So reactivat! Ja tornes a tenir els avisos i l'àudio disponibles."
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
      reprendreEstudiBloc: (num, mat, fets, queden) => `¡Volvemos al Bloque ${num} · ${mat}! Ya llevabas ${fets} hechos y te quedan ${queden}. ¡Cuando quieras, pulsa Iniciar! ✏️`,
      reprendreDescansBloc: (num, mat, queden) => `¡Volvemos al descanso del Bloque ${num} · ${mat} (te quedan ${queden})! Pulsa Iniciar cuando quieras. 🌙`,
      llestDescans: (mins) => `Modo descanso activado (${mins} min). Estira los hombros y descansa la vista. 🌙`,
      novaMateria: (mat) => `¡Apuntado! Preparamos la mesa para estudiar ${mat}. 📖`,
      modesSo: {
        lluvia: "🌧️ Modo Lluvia activado: qué paz da escuchar las gotitas caer en la ventana mientras estudias.",
        hoguera: "🔥 Modo Hoguera activado: he encendido la lamparita y el fuego para una sesión súper acogedora.",
        alfa: "🧠 Modo Ondas Alfa (10 Hz) activado: frecuencia suave ideal para concentración profunda."
      },
      soOff: "☀️ Sonido ambiente apagado. ¡Volvemos a la luz natural del día!",
      musicaOn: "🎵 Música suave activada. Seguirá sonando aunque bloquees la pantalla del iPad.",
      musicaOff: "🎵 Música suave pausada.",
      muteAllOnMsg: "🔇 Todo en silencio: he parado el sonido ambiente, la música y también los avisos sonoros.",
      muteAllOffMsg: "🔊 ¡Sonido reactivado! Ya vuelves a tener los avisos y el audio disponibles."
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
      reprendreEstudiBloc: (num, mat, fets, queden) => `Bup! Tornem al Bloc ${num} · ${mat}! Ja portaves ${fets} fets i et queden ${queden}. Prem Iniciar quan vulguis! 🐾📖`,
      reprendreDescansBloc: (num, mat, queden) => `Bup! Tornem al descans del Bloc ${num} · ${mat} (et queden ${queden})! Prem Iniciar quan vulguis. 🌙🐾`,
      llestDescans: (mins) => `Mode descans posat (${mins} min). Estira una mica l'esquena i pren-te un respir. 🌙🐾`,
      novaMateria: (mat) => `Bup! Apuntat a la meva llibreta: toca estudiar ${mat}. 🎀📖`,
      modesSo: {
        lluvia: "🌧️ Mode Pluja! Quin gust estar aquí dins sentint ploure amb les orellones atentes. 🐶💧",
        hoguera: "🔥 Mode Foguera! Que calentó s'està vora el foc amb la llumeta encesa. 🐾✨",
        alfa: "🧠 Ones Alfa activades! Em poso en mode màxima concentració amb tu. Tu pots! 🐶💫"
      },
      soOff: "☀️ So apagat! Quin solet més agradable entra per la finestra. 🐾",
      musicaOn: "🎵 Música acollidora encesa! Seguirà sonant encara que bloquegis la pantalla de l'iPad. 🐶🎶",
      musicaOff: "🎵 Música pausada! Segueixo aquí amb tu.",
      muteAllOnMsg: "🔇 Bup! Tot en silenci absolut: ni ambient, ni música ni campanetes d'avís fins que ho reactivis. 🐾",
      muteAllOffMsg: "🔊 Bup, bup! So reactivat! Les campanetes i la música tornen a estar a punt. 🐾"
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
      reprendreEstudiBloc: (num, mat, fets, queden) => `¡Guau! ¡Volvemos al Bloque ${num} · ${mat}! Ya llevabas ${fets} hechos y te quedan ${queden}. ¡Pulsa Iniciar cuando quieras! 🐾📖`,
      reprendreDescansBloc: (num, mat, queden) => `¡Guau! ¡Volvemos al descanso del Bloque ${num} · ${mat} (te quedan ${queden})! Pulsa Iniciar cuando quieras. 🌙🐾`,
      llestDescans: (mins) => `Modo descanso puesto (${mins} min). Estira un poco la espalda y tómate un respiro. 🌙🐾`,
      novaMateria: (mat) => `¡Guau! Apuntado en mi libreta: toca estudiar ${mat}. 🎀📖`,
      modesSo: {
        lluvia: "🌧️ ¡Modo Lluvia! Qué gustito estar aquí dentro escuchando llover con mis orejitas atentas. 🐶💧",
        hoguera: "🔥 ¡Modo Hoguera! Qué calentito se está junto al fuego con la lamparita encendida. 🐾✨",
        alfa: "🧠 ¡Ondas Alfa activadas! Me pongo en modo máxima concentración contigo. ¡Tú puedes! 🐶💫"
      },
      soOff: "☀️ ¡Sonido apagado! Qué solecito más agradable entra por la ventana. 🐾",
      musicaOn: "🎵 ¡Música acogedora encendida! Seguirá sonando aunque bloquees la pantalla del iPad. 🐶🎶",
      musicaOff: "🎵 ¡Música pausada! Sigo aquí contigo.",
      muteAllOnMsg: "🔇 ¡Guau! Todo en silencio absoluto: ni ambiente, ni música ni campanitas de aviso hasta que lo reactives. 🐾",
      muteAllOffMsg: "🔊 ¡Guau, guau! ¡Sonido reactivado! Las campanitas y la música vuelven a estar listas. 🐾"
    }
  }
};

let personatgeActual = localStorage.getItem("pomodoro_cozy_character") || "canela";
if (!PERSONATGES[personatgeActual]) personatgeActual = "canela";
let fraseIdx = 0;

function playCozyChime(type = "start") {
  if (isAllMuted || getSliderVolume() <= 0) return;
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

    const chimeDest = masterBusGain || finalOutputMixer || ctx.destination;

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.1);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + i * 0.1 + 0.03);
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
  if (typeof syncStatsCharacterTheme === "function") {
    syncStatsCharacterTheme();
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
  pillHoy.title = tr.hoyStatsTip;

  btnSoundLluvia.textContent = tr.soundLluvia;
  btnSoundLluvia.title = tr.soundLluviaTip;
  btnSoundHoguera.textContent = tr.soundHoguera;
  btnSoundHoguera.title = tr.soundHogueraTip;
  btnSoundAlfa.textContent = tr.soundAlfa;
  btnSoundAlfa.title = tr.soundAlfaTip;
  btnMusicToggle.textContent = tr.music;
  btnMusicToggle.title = tr.musicTip;
  updateMuteAllUI();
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
  if (typeof updateStatsLanguageUI === "function") {
    updateStatsLanguageUI();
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
function formatMinutesHm(totalMins) {
  const safeMins = Math.max(0, Math.round(totalMins));
  const h = Math.floor(safeMins / 60);
  const m = String(safeMins % 60).padStart(2, "0");
  return `${h}h ${m}m`;
}

function actualitzarTempsAvui() {
  hoyTiempoEl.textContent = formatMinutesHm(minutsEstudiatsAvui);
  if (hoyGoalTargetEl) {
    hoyGoalTargetEl.textContent = `/ ${dailyGoalHours}h`;
  }
  if (hoyMiniBarFillEl) {
    const goalMins = Math.max(60, dailyGoalHours * 60);
    const pct = Math.min(100, Math.max(0, (minutsEstudiatsAvui / goalMins) * 100));
    hoyMiniBarFillEl.style.width = `${pct.toFixed(1)}%`;
  }
  if (typeof renderStatsModal === "function" && statsModalOverlay && !statsModalOverlay.classList.contains("hidden")) {
    renderStatsModal();
  }
}

function updatePresetHighlight() {
  const blk = getCurrentBlock();
  presetChips.forEach((chip) => {
    const s = Number(chip.dataset.study);
    const b = Number(chip.dataset.break);
    chip.classList.toggle("active", s === blk.studyMin && b === blk.breakMin);
  });
}

function updatePlannerSummary() {
  if (!plannerSummaryEl) return;
  const tr = t();
  let remainingSec = 0;

  blocksQueue.forEach((blk, idx) => {
    if (blk.done) return;
    if (idx === activeBlockIndex) {
      if (modo === "estudio") {
        remainingSec += Math.max(0, Math.floor(segonsRestants)) + blk.breakMin * 60;
      } else {
        remainingSec += Math.max(0, Math.floor(segonsRestants));
      }
    } else if (hasSavedBlockProgress(blk)) {
      const savedTot =
        typeof blk.savedTotalSec === "number" && blk.savedTotalSec > 0
          ? blk.savedTotalSec
          : (blk.savedMode === "descanso" ? blk.breakMin : blk.studyMin) * 60;
      const savedRem = Math.max(0, Math.min(savedTot, Math.floor(blk.savedRemainingSec)));
      if (blk.savedMode === "descanso") {
        remainingSec += savedRem;
      } else {
        remainingSec += savedRem + blk.breakMin * 60;
      }
    } else {
      remainingSec += (blk.studyMin + blk.breakMin) * 60;
    }
  });

  if (remainingSec <= 0) {
    plannerSummaryEl.textContent = tr.plannerAllDoneSummary;
    return;
  }

  const remainingMins = Math.ceil(remainingSec / 60);
  const durStr = formatMinutesHm(remainingMins);
  const endDate = new Date(Date.now() + remainingSec * 1000);
  const endClock = `${String(endDate.getHours()).padStart(2, "0")}:${String(endDate.getMinutes()).padStart(2, "0")}`;
  plannerSummaryEl.textContent = tr.plannerPendingSummary(durStr, endClock);
}

const subjectDraft = document.getElementById('new-subject');
const subjectOf = blk => school.data().items.find(s => s.id === blk.subjectId);
function fillSubjects(select, id) {
  const ca = currentLang === 'ca';
  select.replaceChildren(new Option(ca ? 'Sense assignatura' : 'Sin asignatura', ''));
  for (const s of school.data().items) {
    if (!s.archived || s.id === id) {
      select.add(new Option(s.name + (s.archived ? (ca?' (arxivada)':' (archivada)') : ''), s.id));
    }
  }
  select.value = id || '';
  if (select.selectedIndex < 0) select.selectedIndex = 0;
  select.title = select.selectedOptions[0].text;
  select.classList.toggle('linked', !!select.value);
}

function studySubject(id) {
  const blk = getCurrentBlock();
  if (!blk.done && modo === 'estudio' && (!blk.subjectId || blk.subjectId === id)) {
    blk.subjectId = id;
    saveBlocksQueue();
    actualitzarBloqueUI();
    display.scrollIntoView({block:'nearest'});
  } else {
    addBlockForm.classList.remove('hidden');
    fillSubjects(subjectDraft, id);
    newBlockNameInput.focus();
    addBlockForm.scrollIntoView({block:'nearest'});
  }
}

function showActiveSubject() {
  const el = document.getElementById('active-subject');
  const subject = subjectOf(getCurrentBlock());
  el.hidden = !subject;
  el.textContent = subject ? '📚 ' + subject.name : '';
}

document.addEventListener('subjects-updated', () => {
  fillSubjects(subjectDraft, subjectDraft.value);
  showActiveSubject();
  renderBlocksList();
});

function actualitzarBloqueUI() {
  document.getElementById('subject-label').textContent = currentLang==='ca' ? 'Assignatura del bloc' : 'Asignatura del bloque';
  fillSubjects(subjectDraft, subjectDraft.value);
  showActiveSubject();
  const blk = getCurrentBlock();
  const tr = t();
  const totalBloques = blocksQueue.length;
  bloqueTitulo.textContent = `${tr.blockWord} ${activeBlockIndex + 1}/${totalBloques} · ${blk.name}`;
  badgeConfig.textContent = `${blk.studyMin}/${blk.breakMin} min`;
  inputEstudio.value = blk.studyMin;
  inputDescanso.value = blk.breakMin;
  updatePresetHighlight();
  renderBlocksList();
  updatePlannerSummary();
  updateMediaSessionMetadata();
}

function moverBloque(index, direction) {
  const targetIdx = index + direction;
  if (index < 0 || index >= blocksQueue.length || targetIdx < 0 || targetIdx >= blocksQueue.length) {
    return;
  }
  const temp = blocksQueue[index];
  blocksQueue[index] = blocksQueue[targetIdx];
  blocksQueue[targetIdx] = temp;

  if (activeBlockIndex === index) {
    activeBlockIndex = targetIdx;
  } else if (activeBlockIndex === targetIdx) {
    activeBlockIndex = index;
  }

  saveBlocksQueue();
  actualitzarBloqueUI();
  saveTimerState();
  playCozyChime("switch");
}

function editarNombreBloque(index) {
  if (index < 0 || index >= blocksQueue.length) return;
  const blk = blocksQueue[index];
  const novaMateria = prompt(t().promptRename, blk.name);
  if (novaMateria && novaMateria.trim()) {
    blk.name = novaMateria.trim().slice(0, 32);
    saveBlocksQueue();
    actualitzarBloqueUI();
    saveTimerState();
    if (index === activeBlockIndex) {
      const snapName = blk.name;
      escriureDialeg(() => getPersonaData().novaMateria(snapName));
    }
  }
}

function renderBlocksList() {
  const tr = t();
  blocksCountEl.textContent = String(blocksQueue.length);
  blocksListEl.innerHTML = "";

  blocksQueue.forEach((blk, idx) => {
    const isSavedPaused = idx !== activeBlockIndex && hasSavedBlockProgress(blk);
    const li = document.createElement("li");
    li.className = "block-item";
    if (idx === activeBlockIndex) li.classList.add("active");
    if (blk.done) li.classList.add("done");
    if (isSavedPaused) li.classList.add("has-saved");

    const statusIcon = blk.done ? "✅" : idx === activeBlockIndex ? "⏳" : isSavedPaused ? "⏸️" : "📖";
    const studyLabel = formatDurationBadge(blk.studyMin);
    const breakLabel = `${blk.breakMin}m`;
    let savedBadgeHtml = "";
    if (isSavedPaused) {
      const savedTot =
        typeof blk.savedTotalSec === "number" && blk.savedTotalSec > 0
          ? blk.savedTotalSec
          : (blk.savedMode === "descanso" ? blk.breakMin : blk.studyMin) * 60;
      const savedRem = Math.max(0, Math.min(savedTot, Math.floor(blk.savedRemainingSec)));
      const elapsedMins = Math.floor(Math.max(0, savedTot - savedRem) / 60);
      const remClock = formatSecondsCompact(savedRem);
      const badgeLabel =
        blk.savedMode === "descanso"
          ? tr.blockSavedBreak(remClock)
          : tr.blockSavedStudy(elapsedMins, remClock);
      savedBadgeHtml = `<span class="block-item-saved">⏸ ${escapeHtml(badgeLabel)}</span>`;
    }
    const isFirst = idx === 0;
    const isLast = idx === blocksQueue.length - 1;

    li.innerHTML = `
      <div class="block-item-main">
        <span class="block-status-icon">${statusIcon}</span>
        <div class="block-item-text">
          <span class="block-item-name">${idx + 1}. ${escapeHtml(blk.name)}</span>
          <span class="block-item-times">${studyLabel} ${tr.itemStudy} · ${breakLabel} ${tr.itemBreak}${savedBadgeHtml}</span>
        </div>
      </div>
      <div class="block-item-actions">
        <button class="block-action-btn block-up-btn" type="button" ${isFirst ? "disabled" : ""} title="${tr.moveUpTip}" aria-label="${tr.moveUpTip}">↑</button>
        <button class="block-action-btn block-down-btn" type="button" ${isLast ? "disabled" : ""} title="${tr.moveDownTip}" aria-label="${tr.moveDownTip}">↓</button>
        <button class="block-action-btn block-edit-btn" type="button" title="${tr.editBlockTip}" aria-label="${tr.editBlockTip}">✎</button>
        <button class="block-del-btn" type="button" title="${tr.deleteBlockTip}" aria-label="${tr.deleteBlockTip}">✕</button>
      </div>
    `;

    const select = document.createElement('select');
    select.className = 'block-subject';
    select.setAttribute('aria-label', (currentLang==='ca'?'Assignatura del bloc ':'Asignatura del bloque ') + (idx+1));
    fillSubjects(select, blk.subjectId);
    select.disabled = !!blk.done;
    select.onchange = () => {
      blk.subjectId = select.value;
      saveBlocksQueue();
      fillSubjects(select, blk.subjectId);
      showActiveSubject();
    };
    li.appendChild(select);
    li.addEventListener("click", (e) => {
      if (e.target.closest(".block-item-actions, select")) return;
      seleccionarBloque(idx);
    });

    li.querySelector(".block-up-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      moverBloque(idx, -1);
    });

    li.querySelector(".block-down-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      moverBloque(idx, 1);
    });

    li.querySelector(".block-edit-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      editarNombreBloque(idx);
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
  school.clock(formattedTime, modo);
  const modeIcon = modo === "estudio" ? "📖" : "🌙";
  document.title = `${titleFlashPrefix}${modeIcon} ${formattedTime} · Pomodoro Cozy`;

  const pct = segonsTotals > 0 ? ((segonsTotals - totalSec) / segonsTotals) * 100 : 0;
  progressFill.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  updatePlannerSummary();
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
      school.credit(prevBlk, Date.now() - carryOverMs);
      minutsEstudiatsAvui += prevBlk.studyMin;
      localStorage.setItem(todayKey, String(minutsEstudiatsAvui));
      actualitzarTempsAvui();
      prevBlk.done = true;
      clearBlockSavedProgress(prevBlk);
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
      clearBlockSavedProgress(prevBlk);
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
    clearBlockSavedProgress(prevBlk);
    saveBlocksQueue();
  }

  const currentBlk = getCurrentBlock();
  const switchedToSavedBlock =
    completat &&
    !sessionFinishedAll &&
    currentBlk !== prevBlk &&
    hasSavedBlockProgress(currentBlk);

  if (switchedToSavedBlock) {
    loadBlockIntoTimer(currentBlk);
  } else {
    modo = nouModo;
    segonsTotals = (modo === "estudio" ? currentBlk.studyMin : currentBlk.breakMin) * 60;
    segonsRestants = segonsTotals;
  }
  syncModeTabsVisual();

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
  const targetBlk = blocksQueue[index];

  // Si fem clic al bloc que ja està actiu i no està completat, no el reiniciem
  if (index === activeBlockIndex && !targetBlk.done) {
    return;
  }

  // Guardar els minuts/segons que portàvem al bloc actual abans de canviar
  if (activeBlockIndex !== index) {
    saveCurrentBlockProgress();
  }

  aturarTemporitzador(false);
  activeBlockIndex = index;
  targetBlk.done = false;

  // Recuperar els minuts que ja portava aquest bloc si l'havíem deixat a mitges
  const restored = loadBlockIntoTimer(targetBlk);
  syncModeTabsVisual();

  saveBlocksQueue();
  actualitzarBloqueUI();
  actualitzarPantalla();
  saveTimerState();

  const n6 = activeBlockIndex + 1;
  const m6 = targetBlk.name;
  if (restored) {
    const elapsedSec = Math.max(0, segonsTotals - segonsRestants);
    const elapsedLabel = formatElapsedShort(elapsedSec);
    const remLabel = formatSecondsCompact(segonsRestants);
    const snapModo = modo;
    escriureDialeg(() =>
      snapModo === "descanso"
        ? getPersonaData().reprendreDescansBloc(n6, m6, remLabel)
        : getPersonaData().reprendreEstudiBloc(n6, m6, elapsedLabel, remLabel)
    );
  } else {
    const s6 = targetBlk.studyMin;
    escriureDialeg(() => getPersonaData().llestEstudi(n6, m6, s6));
  }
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
    aturarTemporitzador(false);
    const blk = getCurrentBlock();
    loadBlockIntoTimer(blk);
    syncModeTabsVisual();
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

  if (modo === "estudio" && blocksQueue.every((b) => b.done)) {
    blocksQueue.forEach((b) => {
      b.done = false;
      clearBlockSavedProgress(b);
    });
    activeBlockIndex = 0;
    loadBlockIntoTimer(getCurrentBlock());
    actualitzarPantalla();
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

tabEstudio.addEventListener("click", () => {
  if (modo === "estudio") return;
  canviarModo("estudio", false);
});
tabDescanso.addEventListener("click", () => {
  if (modo === "descanso") return;
  canviarModo("descanso", false);
});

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
    subjectId: subjectDraft.value,
    studyMin,
    breakMin,
    done: false
  });
  saveBlocksQueue();
  subjectDraft.value = "";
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
const calModalCard = document.getElementById("calendar-modal-card");
const btnCloseCalendar = document.getElementById("btn-close-calendar");
const btnCalViewMonth = document.getElementById("btn-cal-view-month");
const btnCalViewWeek = document.getElementById("btn-cal-view-week");
const calMonthBodyEl = document.getElementById("cal-month-body");
const calWeekBodyEl = document.getElementById("cal-week-body");
const btnCalPrevWeek = document.getElementById("btn-cal-prev-week");
const btnCalNextWeek = document.getElementById("btn-cal-next-week");
const btnCalWeekToday = document.getElementById("btn-cal-week-today");
const calWeekRangeLabelEl = document.getElementById("cal-week-range-label");
const calWeekSummaryEl = document.getElementById("cal-week-summary");
const calWeekGridEl = document.getElementById("cal-week-grid");
const calWeekAddForm = document.getElementById("cal-week-add-form");
const calWeekTargetPill = document.getElementById("cal-week-target-pill");
const calWeekTaskInput = document.getElementById("cal-week-task-input");
const calWeekTaskTimeInput = document.getElementById("cal-week-task-time");
const btnCalWeekAdd = document.getElementById("btn-cal-week-add");
const calWeekCatChips = document.querySelectorAll(".cal-week-cat-chip");
const calWeekNotePreviewEl = document.getElementById("cal-week-note-preview");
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
let calViewMode = localStorage.getItem("pomodoro_cozy_cal_view_v1") === "week" ? "week" : "month";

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
  document.querySelectorAll(".cal-view-btn.active").forEach((btn) => {
    btn.classList.toggle("bella-theme", isBella);
  });
  document.querySelectorAll(".cal-week-col.is-selected").forEach((col) => {
    col.classList.toggle("bella-theme", isBella);
  });
}

function getWeekDatesForKey(dateKey) {
  const base = parseLocalDateKey(dateKey);
  const mondayOffset = (base.getDay() + 6) % 7;
  const monday = new Date(base.getFullYear(), base.getMonth(), base.getDate() - mondayOffset);
  const days = [];
  for (let i = 0; i < 7; i++) {
    days.push(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i));
  }
  return days;
}

function setCalendarViewMode(mode) {
  calViewMode = mode === "week" ? "week" : "month";
  try {
    localStorage.setItem("pomodoro_cozy_cal_view_v1", calViewMode);
  } catch (e) {}

  const isWeek = calViewMode === "week";
  if (btnCalViewMonth) btnCalViewMonth.classList.toggle("active", !isWeek);
  if (btnCalViewWeek) btnCalViewWeek.classList.toggle("active", isWeek);
  if (calMonthBodyEl) calMonthBodyEl.classList.toggle("hidden", isWeek);
  if (calWeekBodyEl) calWeekBodyEl.classList.toggle("hidden", !isWeek);
  if (calModalCard) calModalCard.classList.toggle("week-mode", isWeek);

  syncCalendarCharacterTheme();
  if (isWeek) {
    renderWeeklyBoard();
  } else {
    renderCalendarGrid();
    renderSelectedDayPanel();
  }
}

function renderWeeklyBoard() {
  if (!calWeekGridEl) return;
  const tr = t();
  const todayStr = toLocalDateKey(new Date());
  const isBella = personatgeActual === "bella";
  const weekDays = getWeekDatesForKey(selectedDateKey);

  const firstDay = weekDays[0];
  const lastDay = weekDays[6];
  if (firstDay.getMonth() === lastDay.getMonth() && firstDay.getFullYear() === lastDay.getFullYear()) {
    calWeekRangeLabelEl.textContent = tr.calWeekRangeSameMonth(
      firstDay.getDate(),
      lastDay.getDate(),
      tr.calMonths[lastDay.getMonth()],
      lastDay.getFullYear()
    );
  } else {
    calWeekRangeLabelEl.textContent = tr.calWeekRangeDiffMonth(
      firstDay.getDate(),
      tr.calMonths[firstDay.getMonth()],
      lastDay.getDate(),
      tr.calMonths[lastDay.getMonth()],
      lastDay.getFullYear()
    );
  }

  let totalPending = 0;
  let totalDone = 0;
  calWeekGridEl.innerHTML = "";

  weekDays.forEach((dateObj, idx) => {
    const key = toLocalDateKey(dateObj);
    const entry = calendarData[key];
    const tasks = entry && Array.isArray(entry.tasks) ? entry.tasks : [];
    const hasNote = entry && typeof entry.note === "string" && entry.note.trim().length > 0;

    tasks.forEach((tk) => {
      if (tk.done) totalDone++;
      else totalPending++;
    });

    const col = document.createElement("div");
    col.className = "cal-week-col";
    if (key === todayStr) col.classList.add("is-today");
    if (key === selectedDateKey) {
      col.classList.add("is-selected");
      if (isBella) col.classList.add("bella-theme");
    }

    const header = document.createElement("div");
    header.className = "cal-week-col-header";
    const noteBadge = hasNote ? `<span title="📝">📝</span>` : "";
    header.innerHTML = `
      <div>
        <div class="cal-week-col-dayname">${escapeHtml(tr.calWeekdays[idx])}</div>
        <div class="cal-week-col-daynum">${dateObj.getDate()}</div>
      </div>
      <div class="cal-week-col-badges">${noteBadge}</div>
    `;
    header.addEventListener("click", () => {
      selectedDateKey = key;
      viewYear = dateObj.getFullYear();
      viewMonth = dateObj.getMonth();
      renderWeeklyBoard();
      renderCalendarGrid();
      renderSelectedDayPanel();
    });
    col.appendChild(header);

    const tasksWrap = document.createElement("div");
    tasksWrap.className = "cal-week-col-tasks";

    if (tasks.length === 0) {
      const emptyCol = document.createElement("div");
      emptyCol.className = "cal-week-empty-col";
      emptyCol.textContent = tr.calWeekEmptyCol;
      emptyCol.addEventListener("click", () => {
        selectedDateKey = key;
        viewYear = dateObj.getFullYear();
        viewMonth = dateObj.getMonth();
        renderWeeklyBoard();
        if (calWeekTaskInput) calWeekTaskInput.focus();
      });
      tasksWrap.appendChild(emptyCol);
    } else {
      const sorted = [...tasks].sort((a, b) => {
        if (a.done !== b.done) return a.done ? 1 : -1;
        if (a.time && b.time) return a.time.localeCompare(b.time);
        if (a.time) return -1;
        if (b.time) return 1;
        return (a.id || 0) - (b.id || 0);
      });

      sorted.forEach((tk) => {
        const meta = getCategoryMeta(tk.cat);
        const card = document.createElement("div");
        card.className = `cal-week-task-card ${meta.badgeClass}` + (tk.done ? " done" : "");

        const timeLabel = tk.time ? `🕒 ${escapeHtml(tk.time)}` : `${meta.icon} ${escapeHtml(meta.label)}`;

        card.innerHTML = `
          <div class="cal-week-task-top">
            <button type="button" class="cal-week-check" aria-label="Completar">${tk.done ? "✓" : ""}</button>
            <span class="cal-week-task-text">${escapeHtml(tk.text)}</span>
          </div>
          <div class="cal-week-task-bottom">
            <span class="cal-week-task-tag">${timeLabel}</span>
            <div class="cal-week-task-btns">
              <button type="button" class="cal-week-mini-btn send-pomo" title="${tr.calSendToPomoTip}">▶</button>
              <button type="button" class="cal-week-mini-btn del" title="${tr.calDelTaskTip}">✕</button>
            </div>
          </div>
        `;

        card.querySelector(".cal-week-check").addEventListener("click", (ev) => {
          ev.stopPropagation();
          tk.done = !tk.done;
          saveCalendarData();
          renderWeeklyBoard();
          renderCalendarGrid();
          renderSelectedDayPanel();
          if (tk.done) playCozyChime("switch");
        });

        card.querySelector(".send-pomo").addEventListener("click", (ev) => {
          ev.stopPropagation();
          const cleanName = tk.text.slice(0, 32);
          blocksQueue.push({
            id: Date.now(),
            name: cleanName, subjectId: tk.subjectId || "",
            studyMin: 50,
            breakMin: 10,
            done: false
          });
          saveBlocksQueue();
          actualitzarBloqueUI();
          playCozyChime("switch");
          const snapCalName = cleanName;
          escriureDialeg(() => t().calSentToPomoMsg(snapCalName));
        });

        card.querySelector(".del").addEventListener("click", (ev) => {
          ev.stopPropagation();
          const dayEntry = getDayEntry(key);
          const idxDel = dayEntry.tasks.findIndex((item) => item.id === tk.id);
          if (idxDel !== -1) {
            dayEntry.tasks.splice(idxDel, 1);
            saveCalendarData();
            renderWeeklyBoard();
            renderCalendarGrid();
            renderSelectedDayPanel();
          }
        });

        tasksWrap.appendChild(card);
      });
    }

    col.appendChild(tasksWrap);

    const quickAddColBtn = document.createElement("button");
    quickAddColBtn.type = "button";
    quickAddColBtn.className = "cal-week-col-add";
    quickAddColBtn.textContent = tr.calWeekColAdd;
    quickAddColBtn.addEventListener("click", () => {
      selectedDateKey = key;
      viewYear = dateObj.getFullYear();
      viewMonth = dateObj.getMonth();
      renderWeeklyBoard();
      if (calWeekTaskInput) calWeekTaskInput.focus();
    });
    col.appendChild(quickAddColBtn);

    calWeekGridEl.appendChild(col);
  });

  calWeekSummaryEl.textContent = tr.calStats(totalPending, totalDone);

  // Actualizar barra inferior con el día seleccionado
  const selObj = parseLocalDateKey(selectedDateKey);
  const selDayShort = `${tr.calWeekdaysFull[selObj.getDay()]} ${selObj.getDate()}`;
  calWeekTargetPill.textContent = `📅 ${selDayShort}`;
  calWeekTaskInput.placeholder = tr.calWeekTaskPlaceholder(selDayShort);
  btnCalWeekAdd.textContent = tr.calAddTaskBtn;

  const selEntry = getDayEntry(selectedDateKey);
  const noteStr = (selEntry.note || "").trim();
  calWeekNotePreviewEl.classList.remove("hidden");
  calWeekNotePreviewEl.innerHTML = `
    <span>📝 <strong>${escapeHtml(selDayShort)}:</strong> ${noteStr ? escapeHtml(noteStr) : `<em>${escapeHtml(tr.calNotePlaceholder)}</em>`}</span>
    <button type="button" class="cal-week-note-edit-btn">${escapeHtml(tr.calWeekEditNoteBtn)}</button>
  `;
  calWeekNotePreviewEl.querySelector(".cal-week-note-edit-btn").addEventListener("click", () => {
    const updatedNote = prompt(tr.calPromptDayNote(selDayShort), selEntry.note || "");
    if (updatedNote !== null) {
      selEntry.note = updatedNote.slice(0, 1000);
      saveCalendarData();
      renderWeeklyBoard();
      renderCalendarGrid();
      renderSelectedDayPanel();
    }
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
          name: cleanName, subjectId: tk.subjectId || "",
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
  if (btnCalWeekToday) btnCalWeekToday.textContent = tr.calTodayBtn;
  if (btnCalViewMonth) btnCalViewMonth.textContent = tr.calViewMonth;
  if (btnCalViewWeek) btnCalViewWeek.textContent = tr.calViewWeek;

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
  renderWeeklyBoard();
}

function openCalendarModal() {
  const now = new Date();
  selectedDateKey = toLocalDateKey(now);
  viewYear = now.getFullYear();
  viewMonth = now.getMonth();
  updateCalendarLanguageUI();
  setCalendarViewMode(calViewMode);
  calModalOverlay.classList.remove("hidden");
}

if (btnCalViewMonth) {
  btnCalViewMonth.addEventListener("click", () => setCalendarViewMode("month"));
}

if (btnCalViewWeek) {
  btnCalViewWeek.addEventListener("click", () => setCalendarViewMode("week"));
}

if (btnCalPrevWeek) {
  btnCalPrevWeek.addEventListener("click", () => {
    const cur = parseLocalDateKey(selectedDateKey);
    const prev = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() - 7);
    selectedDateKey = toLocalDateKey(prev);
    viewYear = prev.getFullYear();
    viewMonth = prev.getMonth();
    renderWeeklyBoard();
    renderCalendarGrid();
    renderSelectedDayPanel();
  });
}

if (btnCalNextWeek) {
  btnCalNextWeek.addEventListener("click", () => {
    const cur = parseLocalDateKey(selectedDateKey);
    const next = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() + 7);
    selectedDateKey = toLocalDateKey(next);
    viewYear = next.getFullYear();
    viewMonth = next.getMonth();
    renderWeeklyBoard();
    renderCalendarGrid();
    renderSelectedDayPanel();
  });
}

if (btnCalWeekToday) {
  btnCalWeekToday.addEventListener("click", () => {
    const now = new Date();
    selectedDateKey = toLocalDateKey(now);
    viewYear = now.getFullYear();
    viewMonth = now.getMonth();
    renderWeeklyBoard();
    renderCalendarGrid();
    renderSelectedDayPanel();
  });
}

if (calWeekAddForm) {
  calWeekAddForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = calWeekTaskInput.value.trim();
    if (!text) {
      calWeekTaskInput.focus();
      return;
    }
    const timeVal = calWeekTaskTimeInput.value || "";
    const entry = getDayEntry(selectedDateKey);
    entry.tasks.push({
      id: Date.now() + Math.floor(Math.random() * 1000),
      text,
      cat: selectedTaskCat,
      time: timeVal,
      done: false
    });
    saveCalendarData();
    calWeekTaskInput.value = "";
    calWeekTaskTimeInput.value = "";
    renderWeeklyBoard();
    renderCalendarGrid();
    renderSelectedDayPanel();
    playCozyChime("switch");
  });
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

// ============================================================================
// ESTADÍSTICAS, OBJETIVO DIARIO, RACHA DE ESTUDIO Y COPIA COMPLETA ([S])
// ============================================================================
function syncStatsCharacterTheme() {
  const isBella = personatgeActual === "bella";
  if (pillHoy) pillHoy.classList.toggle("bella-theme", isBella);
  if (statsGoalPillEl) statsGoalPillEl.classList.toggle("bella-theme", isBella);
  if (statsGoalFillEl) statsGoalFillEl.classList.toggle("bella-theme", isBella);
  statsGoalChips.forEach((chip) => {
    chip.classList.toggle("bella-theme", isBella && Number(chip.dataset.goalHours) === dailyGoalHours);
  });
  document.querySelectorAll(".stats-bar-fill").forEach((bar) => {
    bar.classList.toggle("bella-theme", isBella);
  });
  document.querySelectorAll(".stats-bar-col.is-today").forEach((col) => {
    col.classList.toggle("bella-theme", isBella);
  });
}

function getStudyHistoryMap() {
  const map = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      const m = k.match(/^pomodoro_cozy_(\d{4}-\d{2}-\d{2})$/);
      if (m) {
        const mins = Math.max(0, Number(localStorage.getItem(k) || 0));
        if (mins > 0) map[m[1]] = mins;
      }
    }
  } catch (e) {}

  const todayIso = todayKey.replace("pomodoro_cozy_", "");
  const todayLocal = toLocalDateKey(new Date());
  if (minutsEstudiatsAvui > 0) {
    map[todayIso] = Math.max(map[todayIso] || 0, minutsEstudiatsAvui);
    map[todayLocal] = Math.max(map[todayLocal] || 0, minutsEstudiatsAvui);
  }
  return map;
}

function computeStudyStreak(historyMap) {
  const now = new Date();
  const todayStr = toLocalDateKey(now);
  const yesterdayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const yesterdayStr = toLocalDateKey(yesterdayDate);

  let cursor = null;
  if ((historyMap[todayStr] || 0) > 0) {
    cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  } else if ((historyMap[yesterdayStr] || 0) > 0) {
    cursor = yesterdayDate;
  } else {
    return 0;
  }

  let streak = 0;
  while (cursor) {
    const key = toLocalDateKey(cursor);
    if ((historyMap[key] || 0) > 0) {
      streak++;
      cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

function computeTotalHistoricMinutes(historyMap) {
  // Deduplicar si todayIso y todayLocal coinciden o difieren por UTC
  const seen = new Set();
  let total = 0;
  Object.keys(historyMap).forEach((dateStr) => {
    if (!seen.has(dateStr)) {
      seen.add(dateStr);
      total += Math.max(0, Number(historyMap[dateStr] || 0));
    }
  });
  return total;
}

function formatCompactChartMins(mins) {
  const safe = Math.max(0, Math.round(mins));
  if (safe === 0) return "0m";
  if (safe < 60) return `${safe}m`;
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

function setDailyGoalHours(hours) {
  dailyGoalHours = Math.max(1, Math.min(12, Number(hours) || 4));
  try {
    localStorage.setItem(DAILY_GOAL_KEY, String(dailyGoalHours));
  } catch (e) {}
  actualitzarTempsAvui();
  renderStatsModal();
}

function renderStatsModal() {
  if (!statsModalOverlay) return;
  const tr = t();
  const isBella = personatgeActual === "bella";
  const historyMap = getStudyHistoryMap();
  const streakDays = computeStudyStreak(historyMap);
  const totalMins = computeTotalHistoricMinutes(historyMap);

  const goalMins = Math.max(60, dailyGoalHours * 60);
  const pct = Math.min(100, Math.round((minutsEstudiatsAvui / goalMins) * 100));
  const todayStrFormatted = formatMinutesHm(minutsEstudiatsAvui);

  if (statsGoalTitleEl) statsGoalTitleEl.textContent = tr.statsGoalTitle(dailyGoalHours);
  if (statsGoalPillEl) {
    statsGoalPillEl.textContent = `${pct}% (${todayStrFormatted} / ${dailyGoalHours}h)`;
    statsGoalPillEl.classList.toggle("bella-theme", isBella);
  }
  if (statsGoalFillEl) {
    statsGoalFillEl.style.width = `${pct}%`;
    statsGoalFillEl.classList.toggle("bella-theme", isBella);
  }

  statsGoalChips.forEach((chip) => {
    const isActive = Number(chip.dataset.goalHours) === dailyGoalHours;
    chip.classList.toggle("active", isActive);
    chip.classList.toggle("bella-theme", isBella && isActive);
  });

  if (statsKpiTodayEl) statsKpiTodayEl.textContent = todayStrFormatted;
  if (statsKpiStreakEl) statsKpiStreakEl.textContent = tr.statsStreakDays(streakDays);
  if (statsKpiTotalEl) statsKpiTotalEl.textContent = formatMinutesHm(totalMins);

  // Renderizar gráfico de barras de los últimos 7 días
  if (statsBarsGridEl) {
    statsBarsGridEl.innerHTML = "";
    const now = new Date();
    const todayLocalStr = toLocalDateKey(now);
    const days7 = [];
    let maxMins = goalMins;

    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
      const k = toLocalDateKey(d);
      const mins = historyMap[k] || 0;
      if (mins > maxMins) maxMins = mins;
      // Lunes = 0 ... Domingo = 6
      const wdIdx = (d.getDay() + 6) % 7;
      days7.push({
        key: k,
        mins,
        label: tr.calWeekdays[wdIdx],
        isToday: k === todayLocalStr
      });
    }

    days7.forEach((item) => {
      const col = document.createElement("div");
      col.className = "stats-bar-col" + (item.isToday ? " is-today" : "") + (item.isToday && isBella ? " bella-theme" : "");

      const heightPct = item.mins > 0
        ? Math.min(100, Math.max(10, Math.round((item.mins / maxMins) * 100)))
        : 0;

      col.innerHTML = `
        <span class="stats-bar-val">${escapeHtml(formatCompactChartMins(item.mins))}</span>
        <div class="stats-bar-track" title="${escapeHtml(item.key)}: ${escapeHtml(formatMinutesHm(item.mins))}">
          <div class="stats-bar-fill${isBella ? " bella-theme" : ""}" style="height: ${heightPct}%;"></div>
        </div>
        <span class="stats-bar-day">${escapeHtml(item.label)}</span>
      `;
      statsBarsGridEl.appendChild(col);
    });
  }
}

function updateStatsLanguageUI() {
  const tr = t();
  if (statsTitleText) statsTitleText.textContent = tr.statsModalTitle;
  if (statsKpiTodayLabelEl) statsKpiTodayLabelEl.textContent = tr.statsKpiTodayLabel;
  if (statsKpiStreakLabelEl) statsKpiStreakLabelEl.textContent = tr.statsKpiStreakLabel;
  if (statsKpiTotalLabelEl) statsKpiTotalLabelEl.textContent = tr.statsKpiTotalLabel;
  if (statsChartTitleEl) statsChartTitleEl.textContent = tr.statsChartTitle;
  if (statsBackupTitleEl) statsBackupTitleEl.textContent = tr.statsBackupTitle;
  if (btnFullExport) btnFullExport.textContent = tr.statsExportBtn;
  if (btnFullImport) btnFullImport.textContent = tr.statsImportBtn;
  if (fullImportFilenameEl && (!fullImportFile || !fullImportFile.files || !fullImportFile.files.length)) {
    fullImportFilenameEl.textContent = tr.statsNoFile;
  }
  renderStatsModal();
}

function openStatsModal() {
  if (!statsModalOverlay) return;
  if (calModalOverlay && !calModalOverlay.classList.contains("hidden")) {
    closeCalendarModal();
  }
  updateStatsLanguageUI();
  syncStatsCharacterTheme();
  statsModalOverlay.classList.remove("hidden");
}

function closeStatsModal() {
  if (!statsModalOverlay) return;
  statsModalOverlay.classList.add("hidden");
}

if (pillHoy) {
  pillHoy.addEventListener("click", openStatsModal);
}

if (btnCloseStats) {
  btnCloseStats.addEventListener("click", closeStatsModal);
}

if (statsModalOverlay) {
  statsModalOverlay.addEventListener("click", (e) => {
    if (e.target === statsModalOverlay) {
      closeStatsModal();
    }
  });
}

statsGoalChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    setDailyGoalHours(Number(chip.dataset.goalHours || 4));
    playCozyChime("switch");
  });
});

// Copia de seguridad completa (.json): calendario, historial de horas, bloques, objetivo diario y nota
function exportFullBackup() {
  const historyMap = getStudyHistoryMap();
  const payload = {
    version: 2,
    type: "pomodoro-cozy-full-backup",
    exportedAt: new Date().toISOString(),
    calendar: calendarData,
    studyHistory: historyMap,
    subjects: school.data(),
    blocks: blocksQueue,
    dailyGoalHours,
    desktopNote: localStorage.getItem(DESKTOP_NOTE_KEY) || "",
    preferences: {
      lang: currentLang,
      character: personatgeActual,
      autoContinue,
      calViewMode
    }
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `pomodoro-cozy-backup-${toLocalDateKey(new Date())}.json`;
  a.click();
  URL.revokeObjectURL(url);
  escriureDialeg(() => t().fullBackupOk);
}

function applyImportedBackupData(parsed) {
  if(parsed?.assignatures) throw Error("Importa des de Les meves assignatures");
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("Invalid backup object");
  }

  const isFullBackup = parsed.type === "pomodoro-cozy-full-backup" || parsed.version === 2 || parsed.studyHistory || parsed.blocks;

  if (isFullBackup && parsed.subjects) school.restore(parsed.subjects);
  // 1. Restaurar calendario
  if (parsed.calendar && typeof parsed.calendar === "object" && !Array.isArray(parsed.calendar)) {
    calendarData = parsed.calendar;
    saveCalendarData();
  } else if (!isFullBackup) {
    calendarData = parsed;
    saveCalendarData();
  }

  // 2. Restaurar historial de horas estudiadas
  if (parsed.studyHistory && typeof parsed.studyHistory === "object" && !Array.isArray(parsed.studyHistory)) {
    Object.keys(parsed.studyHistory).forEach((dateStr) => {
      if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        const mins = Math.max(0, Number(parsed.studyHistory[dateStr] || 0));
        localStorage.setItem("pomodoro_cozy_" + dateStr, String(mins));
      }
    });
    const todayIso = todayKey.replace("pomodoro_cozy_", "");
    const todayLocal = toLocalDateKey(new Date());
    minutsEstudiatsAvui = Math.max(
      Number(localStorage.getItem(todayKey) || 0),
      Number(parsed.studyHistory[todayIso] || 0),
      Number(parsed.studyHistory[todayLocal] || 0)
    );
    localStorage.setItem(todayKey, String(minutsEstudiatsAvui));
  }

  // 3. Restaurar bloques de estudio
  if (Array.isArray(parsed.blocks) && parsed.blocks.length > 0) {
    aturarTemporitzador();
    blocksQueue = parsed.blocks;
    activeBlockIndex = Math.max(0, blocksQueue.findIndex((b) => !b.done));
    if (activeBlockIndex === -1) activeBlockIndex = 0;
    saveBlocksQueue();
    const blk = getCurrentBlock();
    modo = "estudio";
    segonsTotals = blk.studyMin * 60;
    segonsRestants = segonsTotals;
    syncModeTabsVisual();
    actualitzarBloqueUI();
    actualitzarPantalla();
    saveTimerState();
  }

  // 4. Restaurar objetivo diario
  if (parsed.dailyGoalHours != null && !Number.isNaN(Number(parsed.dailyGoalHours))) {
    dailyGoalHours = Math.max(1, Math.min(12, Number(parsed.dailyGoalHours)));
    localStorage.setItem(DAILY_GOAL_KEY, String(dailyGoalHours));
  }

  // 5. Restaurar nota de escritorio si existe
  if (typeof parsed.desktopNote === "string") {
    localStorage.setItem(DESKTOP_NOTE_KEY, parsed.desktopNote);
  }

  // 6. Refrescar toda la interfaz
  actualitzarTempsAvui();
  renderCalendarGrid();
  renderSelectedDayPanel();
  renderWeeklyBoard();
  renderStatsModal();
}

if (btnFullExport) {
  btnFullExport.addEventListener("click", exportFullBackup);
}

if (btnFullImport && fullImportFile) {
  btnFullImport.addEventListener("click", () => {
    fullImportFile.click();
  });

  fullImportFile.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (fullImportFilenameEl) {
      fullImportFilenameEl.textContent = file.name;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        applyImportedBackupData(parsed);
        playCozyChime("switch");
        escriureDialeg(() => t().fullRestoreOk);
      } catch (err) {
        escriureDialeg(() => t().fullRestoreErr);
      } finally {
        fullImportFile.value = "";
      }
    };
    reader.readAsText(file);
  });
}

// ============================================================================
// ATAJOS DE TECLADO GLOBALES (Espacio, R, M, C, S, Esc)
// ============================================================================
document.addEventListener("keydown", (e) => {
  if (document.getElementById("subjects").open || e.target.closest("#library")) return;
  const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
  const isTyping =
    tag === "input" ||
    tag === "textarea" ||
    tag === "select" ||
    Boolean(e.target && e.target.isContentEditable);

  if (e.key === "Escape") {
    if (statsModalOverlay && !statsModalOverlay.classList.contains("hidden")) {
      closeStatsModal();
      return;
    }
    if (calModalOverlay && !calModalOverlay.classList.contains("hidden")) {
      closeCalendarModal();
      return;
    }
    if (addBlockForm && !addBlockForm.classList.contains("hidden")) {
      addBlockForm.classList.add("hidden");
      return;
    }
    if (phaseAlertBanner && phaseAlertBanner.classList.contains("show")) {
      phaseAlertBanner.classList.remove("show");
    }
    return;
  }

  if (isTyping || e.ctrlKey || e.metaKey || e.altKey) return;

  if (e.code === "Space" || e.key === " ") {
    e.preventDefault();
    btnIniciar.click();
    return;
  }

  const keyLower = (e.key || "").toLowerCase();
  if (keyLower === "r") {
    e.preventDefault();
    btnReiniciar.click();
  } else if (keyLower === "m") {
    e.preventDefault();
    btnMuteAll.click();
  } else if (keyLower === "c") {
    e.preventDefault();
    if (calModalOverlay && !calModalOverlay.classList.contains("hidden")) {
      closeCalendarModal();
    } else {
      openCalendarModal();
    }
  } else if (keyLower === "s") {
    e.preventDefault();
    if (statsModalOverlay && !statsModalOverlay.classList.contains("hidden")) {
      closeStatsModal();
    } else {
      openStatsModal();
    }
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

function syncCategoryChipsUI() {
  calCatChips.forEach((c) => c.classList.toggle("active", c.dataset.cat === selectedTaskCat));
  calWeekCatChips.forEach((c) => c.classList.toggle("active", c.dataset.cat === selectedTaskCat));
}

calCatChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    selectedTaskCat = chip.dataset.cat || "study";
    syncCategoryChipsUI();
  });
});

calWeekCatChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    selectedTaskCat = chip.dataset.cat || "study";
    syncCategoryChipsUI();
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
      applyImportedBackupData(parsed);
      escriureDialeg(() => (parsed.type === "pomodoro-cozy-full-backup" || parsed.version === 2) ? t().fullRestoreOk : t().calRestoreOk);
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
      renderWeeklyBoard();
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
syncStatsCharacterTheme();

// Registro del Service Worker (sw.js) para soporte 100% Offline en servidor web / GitHub Pages
if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.protocol === "http:")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
