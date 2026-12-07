// Som 100% gerado por código (Web Audio): efeitos curtos e uma música com batida brasileira.
let ctx = null, master, sfxBus, musicBus, noiseBuf, muted = false;
let wantMusic = null, curMusic = null, timer = null, nextT = 0, stepN = 0;

function init() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = muted ? 0 : 0.9;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
  master.connect(comp); comp.connect(ctx.destination);
  sfxBus = ctx.createGain(); sfxBus.gain.value = 0.8; sfxBus.connect(master);
  musicBus = ctx.createGain(); musicBus.gain.value = 0.32; musicBus.connect(master);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return true;
}

function env(g, t, a, dur, vol) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
}
function tone(type, f0, f1, t, dur, vol, dest = sfxBus, a = 0.005) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  env(g, t, a, dur, vol); o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.02);
  return o;
}
function noise(t, dur, vol, ftype, f0, f1 = f0, Q = 1, dest = sfxBus) {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noiseBuf; s.loop = true; f.type = ftype; f.Q.value = Q;
  f.frequency.setValueAtTime(f0, t); if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  env(g, t, 0.004, dur, vol); s.connect(f); f.connect(g); g.connect(dest);
  s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
}
function whistle(t, dur, vol = 0.12) {
  const o = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain(), g = ctx.createGain();
  o.type = 'sine'; o.frequency.value = 2350; lfo.frequency.value = 28; lg.gain.value = 140;
  lfo.connect(lg); lg.connect(o.frequency);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.setValueAtTime(vol, t + dur - 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(sfxBus); o.start(t); lfo.start(t); o.stop(t + dur + 0.02); lfo.stop(t + dur + 0.02);
}
const arp = (t, notes, step, type = 'triangle', vol = 0.13, dur = 0.14) => notes.forEach((f, i) => tone(type, f, f, t + i * step, dur, vol));

const SFX = {
  coin: t => { tone('square', 1046, 1046, t, 0.05, 0.05); tone('triangle', 1568, 1568, t + 0.045, 0.16, 0.1); },
  jump: t => { tone('square', 260, 620, t, 0.14, 0.06); noise(t, 0.12, 0.05, 'bandpass', 900, 2500, 2); },
  spring: t => { const o = tone('sine', 170, 700, t, 0.35, 0.2); const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = 22; lg.gain.value = 60; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + 0.36); },
  duck: t => noise(t, 0.2, 0.09, 'lowpass', 2400, 300, 1),
  swish: t => noise(t, 0.11, 0.06, 'bandpass', 1400, 3200, 3),
  land: t => { noise(t, 0.07, 0.07, 'lowpass', 700, 300); tone('sine', 120, 60, t, 0.09, 0.12); },
  bump: t => { tone('square', 170, 60, t, 0.2, 0.12); noise(t, 0.16, 0.14, 'lowpass', 1500, 300); },
  crash: t => { noise(t, 0.55, 0.32, 'lowpass', 3500, 150); tone('sawtooth', 210, 40, t, 0.5, 0.14); tone('square', 900, 300, t + 0.05, 0.12, 0.05); },
  caught: t => { whistle(t, 0.5, 0.13); noise(t + 0.05, 0.4, 0.2, 'lowpass', 2500, 200); tone('sawtooth', 180, 50, t + 0.05, 0.4, 0.1); },
  whistle: t => { whistle(t, 0.16); whistle(t + 0.22, 0.32); },
  power: t => arp(t, [523, 659, 784, 1046, 1318], 0.055, 'triangle', 0.13, 0.16),
  helmet: t => { tone('square', 880, 860, t, 0.25, 0.07); tone('square', 1320, 1290, t, 0.35, 0.05); noise(t, 0.1, 0.1, 'highpass', 4000); },
  smash: t => { noise(t, 0.22, 0.18, 'bandpass', 1800, 400, 1.5); tone('square', 300, 90, t, 0.15, 0.08); },
  click: t => tone('sine', 620, 940, t, 0.06, 0.12),
  buy: t => arp(t, [784, 988, 1318, 1568], 0.06, 'square', 0.06, 0.12),
  nope: t => { tone('square', 220, 220, t, 0.1, 0.07); tone('square', 160, 160, t + 0.11, 0.16, 0.07); },
  over: t => arp(t, [659, 523, 392, 330], 0.16, 'triangle', 0.13, 0.22),
  record: t => arp(t, [523, 659, 784, 1046, 784, 1046, 1318], 0.09, 'square', 0.06, 0.16),
};

// ---------- música ----------
const BPM = 124, S16 = 60 / BPM / 4;
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
// acordes: Dó, Lá menor, Fá, Sol
const CHORDS = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]];
const KICK = [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0];
const CLAP = [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1];
const LEAD = [0, -1, 2, -1, 1, -1, 2, 1, -1, 0, -1, 2, 1, -1, 2, -1];

function kick(t) { tone('sine', 150, 42, t, 0.14, 0.55, musicBus); }
function clap(t) { noise(t, 0.11, 0.22, 'bandpass', 1600, 1200, 1.2, musicBus); }
function shaker(t, acc) { noise(t, 0.035, acc ? 0.11 : 0.05, 'highpass', 6500, 6500, 1, musicBus); }
function bass(t, m) {
  const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  o.type = 'sawtooth'; o.frequency.value = mtof(m); f.type = 'lowpass'; f.frequency.value = 520; f.Q.value = 3;
  env(g, t, 0.008, 0.2, 0.22); o.connect(f); f.connect(g); g.connect(musicBus); o.start(t); o.stop(t + 0.22);
}
function pad(t, ch, dur) { for (const m of ch) tone('triangle', mtof(m), mtof(m), t, dur, 0.05, musicBus, 0.08); }

function schedule() {
  const ahead = ctx.currentTime + 0.15;
  while (nextT < ahead) {
    const st = stepN % 16, bar = Math.floor(stepN / 16) % 4, ch = CHORDS[bar], t = nextT;
    if (curMusic === 'game') {
      if (KICK[st]) { kick(t); bass(t, ch[0] - 24 + (st === 10 ? 7 : 0)); }
      if (CLAP[st]) clap(t);
      shaker(t, st % 4 === 2);
      const li = LEAD[st]; if (li >= 0 && Math.floor(stepN / 64) % 2 === 1) tone('triangle', mtof(ch[li] + 12), mtof(ch[li] + 12), t, 0.13, 0.07, musicBus);
      if (st === 0) pad(t, ch, S16 * 15);
    } else if (curMusic === 'menu') {
      if (st === 0) pad(t, ch, S16 * 15.5);
      if (st % 4 === 2) shaker(t, true);
      if (st === 0 || st === 6 || st === 10) bass(t, ch[0] - 24);
      const li = LEAD[(st + 4) % 16]; if (li >= 0 && st % 2 === 0) tone('sine', mtof(ch[li] + 12), mtof(ch[li] + 12), t, 0.25, 0.05, musicBus);
    }
    nextT += S16; stepN++;
  }
}
function startMusic(mode) {
  curMusic = mode;
  if (!ctx) return;
  if (mode === 'pause' || mode === 'stop') { musicBus.gain.setTargetAtTime(0, ctx.currentTime, 0.05); return; }
  musicBus.gain.setTargetAtTime(mode === 'menu' ? 0.26 : 0.32, ctx.currentTime, 0.05);
  if (!timer) { nextT = ctx.currentTime + 0.05; stepN = 0; timer = setInterval(schedule, 30); }
}

export const audio = {
  unlock() {
    if (!ctx && !init()) return;
    if (ctx.state === 'suspended') ctx.resume();
    if (wantMusic && curMusic !== wantMusic) startMusic(wantMusic);
  },
  setMuted(m) { muted = m; if (ctx) master.gain.setTargetAtTime(m ? 0 : 0.9, ctx.currentTime, 0.02); },
  play(name) { if (!ctx || muted || ctx.state !== 'running') return; const f = SFX[name]; if (f) f(ctx.currentTime + 0.005); },
  music(mode) { wantMusic = mode; if (ctx) startMusic(mode); },
};
// o navegador só libera som depois de um toque/tecla
for (const ev of ['pointerdown', 'keydown']) addEventListener(ev, () => audio.unlock(), { passive: true });
