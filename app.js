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
const dialegBox = document.getElementById("dialeg-box");
const canelaClick = document.getElementById("canela-click");
const tabEstudio = document.getElementById("tab-estudio");
const tabDescanso = document.getElementById("tab-descanso");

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

const frasesCanela = [
  "Tengo los apuntes listos y tu taza calentita. ¡Cuando quieras empezamos! 🍵",
  "Recuerda mantener la espalda recta y beber un poquito de agua. ¡Vas genial! 🍃",
  "Cada bloque completado te acerca un pasito más a dominar todo el temario. ✨",
  "Si te atascas en un concepto difícil, respira hondo y divídelo en partes pequeñas. ✏️",
  "¡Aquí sigo tomando notas a tu lado! Tú concéntrate que yo vigilo el reloj. ⏰"
];
let fraseIdx = 0;

// Efecte de so suau estil Animal Crossing amb Web Audio API (sense fitxers externs)
function playCozyChime(type = "start") {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes =
      type === "finish"
        ? [523.25, 659.25, 783.99, 1046.5] // Do-Mi-Sol-Do alegre
        : type === "start"
        ? [587.33, 880.0] // Re-La suau
        : [440.0, 392.0]; // La-Sol suau

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.11);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + i * 0.11 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.11 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.11);
      osc.stop(ctx.currentTime + i * 0.11 + 0.36);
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
        ? `¡Bloque completado! Has estudiado ${minEstudio} min seguidos. ¡Tómate un respiro merecido! 🍵✨`
        : `¡Descanso terminado! Volvemos a por el Bloque ${bloqueNum} de ${materia}. ¡Tú puedes! 🍃`
    );
  } else {
    escriureDialeg(
      modo === "estudio"
        ? `Listos para el Bloque ${bloqueNum} de ${materia}. ¡Dale a Iniciar cuando quieras! ✏️`
        : "Modo descanso activado. Estira los hombros y descansa la vista unos minutos. 🌙"
    );
  }

  actualitzarPantalla();
}

btnIniciar.addEventListener("click", () => {
  if (intervalId) {
    aturarTemporitzador();
    playCozyChime("pause");
    escriureDialeg("Temporizador en pausa. Aquí te espero sin prisa hasta que vuelvas. ☕");
    return;
  }

  playCozyChime("start");
  btnIniciar.textContent = "⏸ Pausar";
  escriureDialeg(
    modo === "estudio"
      ? `¡Empezamos con ${materia}! Yo me quedo aquí tomando apuntes contigo. ✏️🍃`
      : "¡A descansar! Aprovecha estos minutos para desconectar un ratito. 🍵"
  );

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

// Permetre editar el nom de la matèria en fer clic sobre "Bloque 1 · Anatomía"
bloqueTitulo.addEventListener("click", () => {
  const novaMateria = prompt("Nombre de la asignatura o bloque:", materia);
  if (novaMateria && novaMateria.trim()) {
    materia = novaMateria.trim();
    actualitzarBloqueLabel();
    escriureDialeg(`¡Apuntado! Preparamos la mesa para estudiar ${materia}. 📖`);
  }
});

// Botó Hoguera: canvia a il·luminació càlida de tarda/nit amb flexo encès
btnHoguera.addEventListener("click", () => {
  const actiu = document.body.classList.toggle("hoguera-mode");
  btnHoguera.classList.toggle("active", actiu);
  escriureDialeg(
    actiu
      ? "🔥 Modo Hoguera activado: he encendido la lamparita para una sesión súper acogedora."
      : "☀️ ¡De vuelta a la luz del día! Qué bien entra la claridad por la ventana."
  );
});

// Clic a la Canela o al diàleg per rotar consells
function seguentFrase() {
  fraseIdx = (fraseIdx + 1) % frasesCanela.length;
  escriureDialeg(frasesCanela[fraseIdx]);
}

dialegBox.addEventListener("click", seguentFrase);
canelaClick.addEventListener("click", seguentFrase);

// Inicialització
actualitzarTempsAvui();
actualitzarBloqueLabel();
actualitzarPantalla();
