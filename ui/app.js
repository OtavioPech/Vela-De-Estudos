const state = {
  restante: 0,
  total: 0,
  porcentagem: 100,
  rodando: false,
  pausado: false,
  finalizado: false,
};

const waxLevel = document.getElementById("waxLevel");
const flameGroup = document.getElementById("flameGroup");
const flameOuter = document.getElementById("flameOuter");
const flameInner = document.getElementById("flameInner");
const flameGlowCore = document.getElementById("flameGlowCore");
const clockEl = document.getElementById("clock");
const statusEl = document.getElementById("status");
const msgEl = document.getElementById("message");
const finishSound = document.getElementById("finishSound");

const btnStart = document.getElementById("startBtn");
const btnPause = document.getElementById("pauseBtn");
const btnResume = document.getElementById("resumeBtn");
const btnReset = document.getElementById("resetBtn");
const btnAdd = document.getElementById("addBtn");
const btnRandom = document.getElementById("randomBtn");

const cfgHours = document.getElementById("cfgHours");
const cfgMinutes = document.getElementById("cfgMinutes");
const cfgSeconds = document.getElementById("cfgSeconds");
const addHours = document.getElementById("addHours");
const addMinutes = document.getElementById("addMinutes");
const addSeconds = document.getElementById("addSeconds");
const randMin = document.getElementById("randMin");
const randMax = document.getElementById("randMax");
const appCard = document.getElementById("appCard");

let flameTime = 0;
let ambientTime = 0;
let fallbackTicker = null;

function toInt(v) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
}

function hmsToSeconds(h, m, s) {
  return toInt(h) * 3600 + toInt(m) * 60 + toInt(s);
}

function formatarTempo(segundos) {
  const total = Math.max(0, Math.floor(segundos));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function atualizarRelogio() {
  clockEl.textContent = formatarTempo(state.restante);
}

function atualizarVela(porcentagem) {
  const pct = Math.max(0, Math.min(100, porcentagem));
  state.porcentagem = pct;

  const maxY = 258;
  const minHeight = 10;
  const progress = pct / 100;
  const currentHeight = minHeight + (190 - minHeight) * progress;
  const currentY = maxY - currentHeight;

  waxLevel.setAttribute("y", currentY.toFixed(2));
  waxLevel.setAttribute("height", currentHeight.toFixed(2));
}

function animarChama() {
  flameTime += 0.045;
  const sway = Math.sin(flameTime * 1.4) * 2.2;
  const scale = 1 + Math.sin(flameTime * 2.1) * 0.04;
  const stretch = 1 + Math.cos(flameTime * 1.8) * 0.06;

  const x = 110 + sway;
  flameGroup.setAttribute("transform", `translate(${x.toFixed(2)} 46) scale(${scale.toFixed(3)} ${stretch.toFixed(3)})`);
  flameOuter.style.opacity = String(0.92 + Math.sin(flameTime * 2.4) * 0.06);
  flameInner.style.opacity = String(0.9 + Math.cos(flameTime * 2.9) * 0.07);
  flameGlowCore.style.opacity = String(0.34 + Math.sin(flameTime * 2.2) * 0.08);

  requestAnimationFrame(animarChama);
}

function atualizarAmbiente() {
  ambientTime += 0.012;
  const glow = document.querySelector(".ambient-glow");
  const strength = 0.88 + Math.sin(ambientTime) * 0.1;
  glow.style.opacity = String(strength);
  requestAnimationFrame(atualizarAmbiente);
}

function apagarChamaSuave() {
  let alpha = 1;
  function fade() {
    alpha -= 0.02;
    const v = Math.max(0, alpha);
    flameGroup.style.opacity = String(v);
    if (v > 0) requestAnimationFrame(fade);
  }
  fade();
}

function acenderChama() {
  flameGroup.style.opacity = "1";
}

function mostrarMensagemFinal() {
  msgEl.classList.remove("hidden");
  setTimeout(() => msgEl.classList.add("show"), 30);
}

function esconderMensagemFinal() {
  msgEl.classList.remove("show");
  msgEl.classList.add("hidden");
}

function atualizarStatus() {
  if (state.finalizado) {
    statusEl.textContent = "Tempo encerrado. Ótimo progresso.";
    return;
  }
  if (state.rodando && !state.pausado) {
    statusEl.textContent = "Foco ativo. A chama está com você.";
    return;
  }
  if (state.rodando && state.pausado) {
    statusEl.textContent = "Pausa tranquila. Retome quando quiser.";
    return;
  }
  statusEl.textContent = "Pronta para acender.";
}

function tocarSomFinal() {
  try {
    finishSound.currentTime = 0;
    finishSound.play();
  } catch (_) {
    // Ignora erro de autoplay no preview.
  }
}

function atualizarEstado(restante, porcentagem, rodando, pausado, finalizado) {
  state.restante = toInt(restante);
  state.rodando = Boolean(rodando);
  state.pausado = Boolean(pausado);
  state.finalizado = Boolean(finalizado);

  atualizarRelogio();
  atualizarVela(porcentagem);
  atualizarStatus();

  if (state.finalizado) {
    apagarChamaSuave();
    mostrarMensagemFinal();
    tocarSomFinal();
  } else {
    acenderChama();
    esconderMensagemFinal();
  }
}

window.atualizarEstado = atualizarEstado;
window.atualizarVela = atualizarVela;

function pyApi() {
  return window.pywebview && window.pywebview.api ? window.pywebview.api : null;
}

function iniciarFallback(total) {
  clearInterval(fallbackTicker);
  state.total = total;
  state.restante = total;
  state.rodando = true;
  state.pausado = false;
  state.finalizado = false;
  atualizarEstado(state.restante, 100, true, false, false);

  fallbackTicker = setInterval(() => {
    if (!state.rodando || state.pausado) return;
    state.restante -= 1;
    if (state.restante <= 0) {
      state.restante = 0;
      state.rodando = false;
      state.finalizado = true;
      atualizarEstado(0, 0, false, false, true);
      clearInterval(fallbackTicker);
      return;
    }
    const pct = state.total > 0 ? (state.restante / state.total) * 100 : 0;
    atualizarEstado(state.restante, pct, true, false, false);
  }, 1000);
}

async function iniciarTimer(segundos) {
  const api = pyApi();
  if (api) return api.iniciar_timer(segundos);
  iniciarFallback(segundos);
  return null;
}

async function pausarTimer() {
  const api = pyApi();
  if (api) return api.pausar_timer();
  state.pausado = true;
  atualizarEstado(state.restante, state.porcentagem, state.rodando, true, false);
  return null;
}

async function continuarTimer() {
  const api = pyApi();
  if (api) return api.continuar_timer();
  state.pausado = false;
  atualizarEstado(state.restante, state.porcentagem, state.rodando, false, false);
  return null;
}

async function resetarTimer() {
  const api = pyApi();
  if (api) return api.resetar_timer();
  clearInterval(fallbackTicker);
  state.restante = 0;
  state.total = 0;
  state.rodando = false;
  state.pausado = false;
  state.finalizado = false;
  atualizarEstado(0, 100, false, false, false);
  return null;
}

async function adicionarTempo(segundos) {
  const api = pyApi();
  if (api) return api.adicionar_cera(segundos);

  if (state.total <= 0) {
    state.total = segundos;
    state.restante = segundos;
  } else {
    state.total += segundos;
    state.restante += segundos;
  }
  const pct = state.total > 0 ? (state.restante / state.total) * 100 : 0;
  atualizarEstado(state.restante, pct, state.rodando, state.pausado, false);
  return null;
}

async function sortearTempo(minimo, maximo) {
  const api = pyApi();
  if (api) {
    const r = await api.sortear_tempo(minimo, maximo);
    return r && r.ok ? r.segundos : null;
  }

  const min = toInt(minimo);
  const max = toInt(maximo);
  if (min <= 0 || max <= 0 || min > max) return null;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function tempoPrincipalConfigurado() {
  return hmsToSeconds(cfgHours.value, cfgMinutes.value, cfgSeconds.value);
}

function tempoAdicaoConfigurado() {
  return hmsToSeconds(addHours.value, addMinutes.value, addSeconds.value);
}

btnStart.addEventListener("click", async () => {
  const segundos = tempoPrincipalConfigurado();
  if (segundos <= 0) return;
  await iniciarTimer(segundos);
});

btnPause.addEventListener("click", async () => {
  await pausarTimer();
});

btnResume.addEventListener("click", async () => {
  await continuarTimer();
});

btnReset.addEventListener("click", async () => {
  await resetarTimer();
});

btnAdd.addEventListener("click", async () => {
  const extra = tempoAdicaoConfigurado();
  if (extra <= 0) return;
  await adicionarTempo(extra);
});

btnRandom.addEventListener("click", async () => {
  const minSec = toInt(randMin.value) * 60;
  const maxSec = toInt(randMax.value) * 60;
  const sorteado = await sortearTempo(minSec, maxSec);
  if (!sorteado) return;

  const h = Math.floor(sorteado / 3600);
  const m = Math.floor((sorteado % 3600) / 60);
  const s = sorteado % 60;
  cfgHours.value = h;
  cfgMinutes.value = m;
  cfgSeconds.value = s;
});

function criarParticulas() {
  const host = document.getElementById("particles");
  for (let i = 0; i < 16; i += 1) {
    const p = document.createElement("span");
    p.className = "particle";
    p.style.left = `${20 + Math.random() * 60}%`;
    p.style.top = `${20 + Math.random() * 52}%`;
    p.style.animationDuration = `${4 + Math.random() * 5}s`;
    p.style.animationDelay = `${Math.random() * 4}s`;
    host.appendChild(p);
  }
}

function initTabs() {
  const tabs = document.querySelectorAll(".tab");
  const panels = document.querySelectorAll(".tab-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.tab).classList.add("active");
    });
  });
}

function ajustarEscalaCard() {
  const baseW = 390;
  const baseH = 740;
  const availW = window.innerWidth - 20;
  const availH = window.innerHeight - 20;
  const scale = Math.min(availW / baseW, availH / baseH);
  const safeScale = Math.max(0.68, Math.min(1.25, scale));
  appCard.style.transform = `scale(${safeScale.toFixed(4)})`;
}

(function init() {
  initTabs();
  criarParticulas();
  atualizarRelogio();
  atualizarVela(100);
  animarChama();
  atualizarAmbiente();
  ajustarEscalaCard();
  window.addEventListener("resize", ajustarEscalaCard);
})();
