/* ════════════════════════════════════════════════════════════
   script.js — Cronómetro & Cuenta Regresiva
   Vanilla JS, sin dependencias externas.
   ════════════════════════════════════════════════════════════ */

'use strict';

/* ── DOM helpers ─────────────────────────────────────────── */
const $ = id => document.getElementById(id);

/* ── Tab switching ────────────────────────────────────────── */
const tabStopwatch  = $('tab-stopwatch');
const tabCountdown  = $('tab-countdown');
const panelSW       = $('panel-stopwatch');
const panelCD       = $('panel-countdown');

function activateTab(tab) {
  const isSW = tab === tabStopwatch;

  tabStopwatch.classList.toggle('active', isSW);
  tabCountdown.classList.toggle('active', !isSW);
  tabStopwatch.setAttribute('aria-selected', isSW);
  tabCountdown.setAttribute('aria-selected', !isSW);

  panelSW.classList.toggle('hidden', !isSW);
  panelCD.classList.toggle('hidden', isSW);
}

tabStopwatch.addEventListener('click', () => activateTab(tabStopwatch));
tabCountdown.addEventListener('click', () => activateTab(tabCountdown));


/* ══════════════════════════════════════════════════════════
   CRONÓMETRO
   ══════════════════════════════════════════════════════════ */

const swDisplay = $('sw-display');
const swMs      = $('sw-ms');
const swStart   = $('sw-start');
const swReset   = $('sw-reset');

let swElapsed   = 0;       // milisegundos acumulados
let swStartTime = null;    // Date.now() cuando inició el último tramo
let swRunning   = false;
let swRaf       = null;    // requestAnimationFrame handle

/* Formatea ms totales → { hh, mm, ss, ms } */
function splitTime(ms) {
  const totalSec = Math.floor(ms / 1000);
  return {
    hh:  String(Math.floor(totalSec / 3600)).padStart(2, '0'),
    mm:  String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0'),
    ss:  String(totalSec % 60).padStart(2, '0'),
    ms:  String(ms % 1000).padStart(3, '0'),
  };
}

function renderSW() {
  const t = splitTime(swElapsed);
  swDisplay.textContent = `${t.hh}:${t.mm}:${t.ss}`;
  swMs.textContent      = t.ms;
}

function swTick() {
  swElapsed = swElapsed + (Date.now() - swStartTime);
  swStartTime = Date.now();
  renderSW();
  swRaf = requestAnimationFrame(swTick);
}

swStart.addEventListener('click', () => {
  if (!swRunning) {
    // START
    swStartTime = Date.now();
    swRaf       = requestAnimationFrame(swTick);
    swRunning   = true;
    swStart.textContent = 'Stop';
    swStart.classList.replace('btn-green', 'btn-red');
  } else {
    // STOP
    cancelAnimationFrame(swRaf);
    swRunning = false;
    swStart.textContent = 'Start';
    swStart.classList.replace('btn-red', 'btn-green');
  }
});

swReset.addEventListener('click', () => {
  cancelAnimationFrame(swRaf);
  swRunning   = false;
  swElapsed   = 0;
  swStartTime = null;
  swStart.textContent = 'Start';
  swStart.classList.remove('btn-red');
  swStart.classList.add('btn-green');
  renderSW();
});

// Estado inicial
renderSW();


/* ══════════════════════════════════════════════════════════
   CUENTA REGRESIVA
   ══════════════════════════════════════════════════════════ */

const cdInputWrap    = $('cd-inputs');
const cdDisplayWrap  = $('cd-display-wrap');
const cdDisplay      = $('cd-display');
const cdMs           = $('cd-ms');
const cdAlertEl      = $('cd-alert');
const cdErrorEl      = $('cd-error');
const cdStartBtn     = $('cd-start');
const cdPauseBtn     = $('cd-pause');
const cdResetBtn     = $('cd-reset');
const cdHInput       = $('cd-h');
const cdMInput       = $('cd-m');
const cdSInput       = $('cd-s');

let cdRemaining  = 0;      // ms restantes
let cdStartTime  = null;
let cdRunning    = false;
let cdRaf        = null;
let cdFinished   = false;
let alarmCtx     = null;   // AudioContext para la alarma

/* Genera un beep de alarma con Web Audio API */
function playAlarm() {
  try {
    alarmCtx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [880, 1100, 880, 1100, 880]; // alternating beeps
    let time = alarmCtx.currentTime;

    notes.forEach(freq => {
      const osc  = alarmCtx.createOscillator();
      const gain = alarmCtx.createGain();
      osc.connect(gain);
      gain.connect(alarmCtx.destination);

      osc.type      = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.6, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.35);

      osc.start(time);
      osc.stop(time + 0.35);
      time += 0.38;
    });
  } catch (e) {
    // AudioContext no disponible — silencioso
  }
}

function stopAlarm() {
  if (alarmCtx) {
    try { alarmCtx.close(); } catch (_) {}
    alarmCtx = null;
  }
}

function renderCD(ms) {
  const t = splitTime(ms);
  cdDisplay.textContent = `${t.hh}:${t.mm}:${t.ss}`;
  cdMs.textContent      = t.ms;
}

function cdTick() {
  const delta = Date.now() - cdStartTime;
  cdStartTime = Date.now();
  cdRemaining = Math.max(0, cdRemaining - delta);

  renderCD(cdRemaining);

  if (cdRemaining <= 0) {
    cdFinished = true;
    cdRunning  = false;
    cancelAnimationFrame(cdRaf);
    showAlertState();
    return;
  }

  cdRaf = requestAnimationFrame(cdTick);
}

function showAlertState() {
  cdAlertEl.classList.remove('hidden');
  cdDisplayWrap.classList.add('ringing');
  cdStartBtn.disabled = true;
  cdPauseBtn.disabled = true;
  playAlarm();
}

function hideAlertState() {
  cdAlertEl.classList.add('hidden');
  cdDisplayWrap.classList.remove('ringing');
  stopAlarm();
}

/* Valida y lee los inputs → ms totales (0 si inválido) */
function readCDInputs() {
  const h = Math.max(0, parseInt(cdHInput.value, 10) || 0);
  const m = Math.max(0, Math.min(59, parseInt(cdMInput.value, 10) || 0));
  const s = Math.max(0, Math.min(59, parseInt(cdSInput.value, 10) || 0));
  return (h * 3600 + m * 60 + s) * 1000;
}

/* START */
cdStartBtn.addEventListener('click', () => {
  // Si ya terminó, reiniciar primero
  if (cdFinished) { cdResetBtn.click(); return; }

  // Primera vez o reanudando desde pausa sin display visible
  if (!cdRunning) {
    if (!cdDisplayWrap.classList.contains('hidden')) {
      // Reanudar desde pausa
    } else {
      // Primera puesta en marcha: leer inputs
      const total = readCDInputs();
      if (total === 0) {
        cdErrorEl.classList.remove('hidden');
        return;
      }
      cdErrorEl.classList.add('hidden');
      cdRemaining = total;

      // Ocultar inputs, mostrar display
      cdInputWrap.classList.add('hidden');
      cdDisplayWrap.classList.remove('hidden');
      renderCD(cdRemaining);
    }

    cdStartTime = Date.now();
    cdRunning   = true;
    cdRaf       = requestAnimationFrame(cdTick);
    cdStartBtn.textContent = 'Resume';
    cdStartBtn.disabled    = true;
    cdPauseBtn.disabled    = false;
  }
});

/* PAUSE */
cdPauseBtn.addEventListener('click', () => {
  if (!cdRunning) return;
  cancelAnimationFrame(cdRaf);
  cdRunning          = false;
  cdStartBtn.disabled = false;
  cdPauseBtn.disabled = true;
});

/* RESET */
cdResetBtn.addEventListener('click', () => {
  cancelAnimationFrame(cdRaf);
  cdRunning  = false;
  cdFinished = false;
  cdRemaining = 0;
  cdStartTime = null;

  hideAlertState();
  cdErrorEl.classList.add('hidden');

  // Volver a mostrar inputs
  cdDisplayWrap.classList.add('hidden');
  cdInputWrap.classList.remove('hidden');

  // Restaurar botones
  cdStartBtn.textContent = 'Start';
  cdStartBtn.disabled    = false;
  cdPauseBtn.disabled    = true;

  renderCD(0);
});

/* Limpiar error al editar inputs */
[cdHInput, cdMInput, cdSInput].forEach(inp => {
  inp.addEventListener('input', () => {
    cdErrorEl.classList.add('hidden');
    // Clamp al soltar el teclado
    const max = parseInt(inp.max, 10);
    if (!isNaN(max) && parseInt(inp.value, 10) > max) inp.value = max;
    if (parseInt(inp.value, 10) < 0) inp.value = 0;
  });
});
