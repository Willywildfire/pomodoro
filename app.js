const display = document.getElementById("timer-display");
const progressFill = document.getElementById("progress-fill");
const btnIniciar = document.getElementById("btn-iniciar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnSaltar = document.getElementById("btn-saltar");
const btnAplicar = document.getElementById("btn-aplicar");
const btnHoguera = document.getElementById("btn-hoguera");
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

// Elements del selector de personatge
const btnCharCanela = document.getElementById("btn-char-canela");
const btnCharBella = document.getElementById("btn-char-bella");
const svgCanela = document.getElementById("svg-canela");
const svgBella = document.getElementById("svg-bella");

let modo = "estudio"; // "estudio" | "descanso"
let minEstudio = 25;
let minDescanso = 5;
let bloqueNum = 1;
let materia = "Anatomía";
let segonsTotals = minEstudio * 60;
let segonsRestants = segonsTotals;
let intervalId = null;
let typingInterval = null;

// Temps acumulat avui (guardat per data)
const todayKey = "pomodoro_cozy_" + new Date().toISOString().slice(0, 10);
let minutsEstudiatsAvui = Number(localStorage.getItem(todayKey) || 0);

// Configuració de personalitats i diàlegs per personatge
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
    iniciEstudi: (mat) => `¡Empezamos con ${mat}! Yo me quedo aquí tomando apuntes contigo. ✏️🍃`,
    iniciDescans: "¡A descansar! Aprovecha estos minutos para desconectar un ratito. 🍵",
    pausa: "Temporizador en pausa. Aquí te espero sin prisa hasta que vuelvas. ☕",
    blocCompletat: (mins) => `¡Bloque completado! Has estudiado ${mins} min seguidos. ¡Tómate un respiro merecido! 🍵✨`,
    descansAcabat: (num, mat) => `¡Descanso terminado! Volvemos a por el Bloque ${num} de ${mat}. ¡Tú puedes! 🍃`,
    llestEstudi: (num, mat) => `Listos para el Bloque ${num} de ${mat}. ¡Dale a Iniciar cuando quieras! ✏️`,
    llestDescans: "Modo descanso activado. Estira los hombros y descansa la vista unos minutos. 🌙",
    novaMateria: (mat) => `¡Apuntado! Preparamos la mesa para estudiar ${mat}. 📖`,
    hogueraOn: "🔥 Modo Hoguera activado: he encendido la lamparita para una sesión súper acogedora.",
    hogueraOff: "☀️ ¡De vuelta a la luz del día! Qué bien entra la claridad por la ventana."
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
    iniciEstudi: (mat) => `¡Guau! ¡A por ${mat}! Me pongo súper concentrada a tomar notas con mis patitas. 🐾✏️`,
    iniciDescans: "¡Hora de estirar las patitas! Descansa la vista un ratito, te lo has ganado. 🦴💤",
    pausa: "Pausa activada. Me quedo aquí haciéndote compañía hasta que quieras seguir. 🐶💕",
    blocCompletat: (mins) => `¡Guau, guau! ¡${mins} min seguidos completados! ¡Qué orgullo, hora de descansar! 🐾🎉`,
    descansAcabat: (num, mat) => `¡Se acabó la siestecita! Vamos a por el Bloque ${num} de ${mat}. ¡Ánimo! 🐶✨`,
    llestEstudi: (num, mat) => `¡Lista para el Bloque ${num} de ${mat}! Pulsa Iniciar cuando quieras. 🐾📖`,
    llestDescans: "Modo descanso puesto. Estira un poco la espalda y tómate un respiro. 🌙🐾",
    novaMateria: (mat) => `¡Guau! Apuntado en mi libreta: toca estudiar ${mat}. 🎀📖`,
    hogueraOn: "🔥 ¡Modo Hoguera! Qué calentito se está aquí con la lamparita encendida. 🐶✨",
    hogueraOff: "☀️ ¡Qué solecito más agradable entra por la ventana! Seguimos con energía. 🐾"
  }
};

let personatgeActual = localStorage.getItem("pomodoro_cozy_character") || "canela";
if (!PERSONATGES[personatgeActual]) personatgeActual = "canela";
let fraseIdx = 0;

// Efecte de so suau amb Web Audio API
function playCozyChime(type = "start") {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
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
  } catch (e) {
    // Silenci si el navegador bloqueja l'àudio automàtic
  }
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

  // Actualitzar botons de la barra superior
  btnCharCanela.classList.toggle("active", personatgeActual === "canela");
  btnCharBella.classList.toggle("active", personatgeActual === "bella");

  // Mostrar l'SVG corresponent amb animació
  svgCanela.classList.toggle("hidden", personatgeActual !== "canela");
  svgBella.classList.toggle("hidden", personatgeActual !== "bella");

  const activeSvg = personatgeActual === "canela" ? svgCanela : svgBella;
  activeSvg.classList.remove("active-pop");
  void activeSvg.offsetWidth; // Reinicia l'animació CSS
  activeSvg.classList.add("active-pop");

  // Actualitzar l'etiqueta i estil del quadre de diàleg
  dialegNom.textContent = data.etiqueta;
  dialegNom.classList.toggle("badge-bella", data.isBella);
  dialegBox.classList.toggle("tema-bella", data.isBella);

  if (ambSo) playCozyChime("switch");
  escriureDialeg(data.salutacioCanvi);
}

function actualitzarTempsAvui() {
  const h = Math.floor(minutsEstudiatsAvui / 60);
  const m = String(minutsEstudiatsAvui % 60).padStart(2, "0");
  hoyTiempoEl.textContent = `${h}h ${m}m`;
}

function actualitzarBloqueLabel() {
  bloqueTitulo.textContent = `Bloque ${bloqueNum} · ${materia}`;
}

function actualitzarPantalla() {
  const m = String(Math.floor(segonsRestants / 60)).padStart(2, "0");
  const s = String(segonsRestants % 60).padStart(2, "0");
  display.textContent = `${m}:${s}`;
  document.title = `${m}:${s} · Pomodoro Cozy`;

  const pct = ((segonsTotals - segonsRestants) / segonsTotals) * 100;
  progressFill.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}

function aturarTemporitzador() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
  btnIniciar.textContent = "▶ Iniciar";
}

function canviarModo(nouModo, completat = false) {
  aturarTemporitzador();
  const p = PERSONATGES[personatgeActual];

  if (completat && modo === "estudio") {
    minutsEstudiatsAvui += minEstudio;
    localStorage.setItem(todayKey, String(minutsEstudiatsAvui));
    actualitzarTempsAvui();
    bloqueNum++;
    actualitzarBloqueLabel();
  }

  modo = nouModo;
  tabEstudio.classList.toggle("active", modo === "estudio");
  tabDescanso.classList.toggle("active", modo === "descanso");
  tabDescanso.classList.toggle("descanso-active", modo === "descanso");
  progressFill.classList.toggle("descanso", modo === "descanso");

  segonsTotals = (modo === "estudio" ? minEstudio : minDescanso) * 60;
  segonsRestants = segonsTotals;

  if (completat) {
    playCozyChime("finish");
    escriureDialeg(
      modo === "descanso"
        ? p.blocCompletat(minEstudio)
        : p.descansAcabat(bloqueNum, materia)
    );
  } else {
    escriureDialeg(
      modo === "estudio"
        ? p.llestEstudi(bloqueNum, materia)
        : p.llestDescans
    );
  }

  actualitzarPantalla();
}

btnIniciar.addEventListener("click", () => {
  const p = PERSONATGES[personatgeActual];

  if (intervalId) {
    aturarTemporitzador();
    playCozyChime("pause");
    escriureDialeg(p.pausa);
    return;
  }

  playCozyChime("start");
  btnIniciar.textContent = "⏸ Pausar";
  escriureDialeg(modo === "estudio" ? p.iniciEstudi(materia) : p.iniciDescans);

  intervalId = setInterval(() => {
    if (segonsRestants > 0) {
      segonsRestants--;
      actualitzarPantalla();
    } else {
      canviarModo(modo === "estudio" ? "descanso" : "estudio", true);
    }
  }, 1000);
});

btnReiniciar.addEventListener("click", () => {
  canviarModo(modo, false);
});

btnSaltar.addEventListener("click", () => {
  canviarModo(modo === "estudio" ? "descanso" : "estudio", false);
});

btnAplicar.addEventListener("click", () => {
  minEstudio = Math.max(1, Math.min(120, Number(inputEstudio.value) || 25));
  minDescanso = Math.max(1, Math.min(60, Number(inputDescanso.value) || 5));
  inputEstudio.value = minEstudio;
  inputDescanso.value = minDescanso;
  badgeConfig.textContent = `${minEstudio}/${minDescanso} min`;
  canviarModo(modo, false);
  escriureDialeg(`¡Configuración actualizada a ${minEstudio}/${minDescanso} min! 📋`);
});

tabEstudio.addEventListener("click", () => canviarModo("estudio", false));
tabDescanso.addEventListener("click", () => canviarModo("descanso", false));

// Events per canviar entre Canela i Bella
btnCharCanela.addEventListener("click", () => {
  if (personatgeActual !== "canela") seleccionarPersonatge("canela", true);
});

btnCharBella.addEventListener("click", () => {
  if (personatgeActual !== "bella") seleccionarPersonatge("bella", true);
});

// Permetre editar el nom de la matèria en fer clic sobre "Bloque 1 · Anatomía"
bloqueTitulo.addEventListener("click", () => {
  const novaMateria = prompt("Nombre de la asignatura o bloque:", materia);
  if (novaMateria && novaMateria.trim()) {
    materia = novaMateria.trim();
    actualitzarBloqueLabel();
    escriureDialeg(PERSONATGES[personatgeActual].novaMateria(materia));
  }
});

// Botó Hoguera: canvia a il·luminació càlida de tarda/nit amb flexo encès
btnHoguera.addEventListener("click", () => {
  const actiu = document.body.classList.toggle("hoguera-mode");
  btnHoguera.classList.toggle("active", actiu);
  const p = PERSONATGES[personatgeActual];
  escriureDialeg(actiu ? p.hogueraOn : p.hogueraOff);
});

// Clic al personatge o al diàleg per rotar consells
function seguentFrase() {
  const consells = PERSONATGES[personatgeActual].consells;
  fraseIdx = (fraseIdx + 1) % consells.length;
  escriureDialeg(consells[fraseIdx]);
}

dialegBox.addEventListener("click", seguentFrase);
canelaClick.addEventListener("click", seguentFrase);

// Inicialització
actualitzarTempsAvui();
actualitzarBloqueLabel();
actualitzarPantalla();
seleccionarPersonatge(personatgeActual, false);
