// Pedala Fuga — o "cérebro" do jogo: liga tudo, controla as telas e roda o laço de cada quadro.
import * as THREE from 'three';
import './style.css';
import { LANES, JUMP_V, SPRING_V, GRAVITY, SPEED_START, SPEED_MAX, DUCK_TIME, LAT_SPEED, STAND_H, DUCK_H, COIN_POINTS } from './config.js';
import { makeAtlas } from './textures.js';
import { makeSky } from './scenery.js';
import { World } from './world.js';
import { Cyclist } from './cyclist.js';
import { Fiscal } from './fiscal.js';
import { setupInput } from './input.js';
import { UI } from './ui.js';
import { ICON } from './icons.js';
import { save, persist } from './save.js';
import { audio } from './audio.js';
import { Shop } from './shop.js';
import { Particles } from './particles.js';

const FEATURES = { powers: true, shop: true };

// ---------- 3D básico ----------
const app = document.getElementById('app');
const canvas = document.getElementById('game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
let maxDPR = Math.min(window.devicePixelRatio || 1, 1.75);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd6eefc, 75, 205);
const camera = new THREE.PerspectiveCamera(65, 9 / 16, 0.1, 700);
scene.add(new THREE.HemisphereLight(0xeaf5ff, 0x8c7a5c, 1.35));
const sun = new THREE.DirectionalLight(0xfff0d2, 2.2);
sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 13, bottom: -13, near: 1, far: 60 });
sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);
const sky = makeSky(); scene.add(sky);

const texMat = new THREE.MeshLambertMaterial({ map: makeAtlas() });
const world = new World(scene, texMat);
world.powersOn = FEATURES.powers;
world.warmup();
const cyc = new Cyclist(); scene.add(cyc.root);
const fiscal = new Fiscal(); scene.add(fiscal.root);
const fx = new Particles(scene);
const shield = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, 1), new THREE.MeshBasicMaterial({ color: 0x7fb8ff, transparent: true, opacity: 0.18, depthWrite: false, blending: THREE.AdditiveBlending }));
shield.scale.set(0.8, 1, 1.1); shield.position.y = 0.95; cyc.root.add(shield); shield.visible = false;

// ---------- estado ----------
const G = { state: 'menu', t: 0, speed: 0, coins: 0, score: 0, diff: 0, shake: 0, time: 0, camBlend: 1, dieT: 0, reason: '', tuto: 0 };
const P = { lane: 1, prevLane: 1, x: 0, y: 0, vy: 0, grounded: true, duck: 0, s: 0, h: STAND_H, coyote: 0, invul: 0, bumpCd: 0, pitch: 0, vx: 0 };
const F = { gap: 45, warn: 0, x: 0 };
const PW = { turbo: 0, mola: 0, capacete: false };
const PW_TIME = { turbo: 7, mola: 10 };
const cam = { x: 0, y: 4, menuPos: new THREE.Vector3(), menuLook: new THREE.Vector3() };

// ---------- telas ----------
const shop = new Shop(cyc, save, persist, () => ui);
const ui = new UI(document.getElementById('ui'), {
  click: () => { audio.unlock(); audio.play('click'); },
  play: () => startRun(),
  pause: () => pauseGame(),
  resume: () => resumeGame(),
  home: () => goMenu(),
  shop: () => openShop(),
  shopBack: () => closeShop(),
  shopTab: t => shop.tab(t),
  toggleSound: () => { save.som = !save.som; persist(); audio.setMuted(!save.som); ui.sound(save.som, ICON); },
});
shop.mount(ui);
if (!FEATURES.shop) for (const id of ['btnShop', 'btnShop2']) ui.$(id).classList.add('hidden');
ui.sound(save.som, ICON); audio.setMuted(!save.som);
let shopFrom = 'menu';

function goMenu() {
  G.state = 'menu'; ui.show('menu'); ui.menuStats(save.recorde, save.moedas);
  world.reset(); resetPlayer(); cyc.reset(); F.gap = 45; G.camBlend = 1; G.shake = 0;
  audio.music('menu');
}
function openShop() { shopFrom = G.state; G.state = 'shop'; ui.show('shop'); shop.render(); }
function closeShop() {
  if (shopFrom === 'over') { G.state = 'over'; ui.show('over'); }
  else goMenu();
}
function resetPlayer() {
  Object.assign(P, { lane: 1, prevLane: 1, x: 0, y: 0, vy: 0, grounded: true, duck: 0, s: 0, h: STAND_H, coyote: 0, invul: 0, bumpCd: 0, pitch: 0, vx: 0 });
  PW.turbo = 0; PW.mola = 0; PW.capacete = false; ui.power(null);
}
function startRun() {
  audio.unlock();
  const fromMenu = G.state === 'menu';
  world.reset(); resetPlayer(); cyc.reset(); fx.clear();
  G.t = 0; G.coins = 0; G.score = 0; G.speed = SPEED_START; G.shake = 0;
  G.camBlend = fromMenu ? 0 : 1;
  F.gap = 2.8; F.warn = 0; F.x = 0;
  save.partidas++; persist();
  G.tuto = save.partidas <= 3 ? 5 : 0; ui.tuto(G.tuto > 0);
  G.state = 'playing'; ui.show('playing'); ui.hud(0, 0);
  audio.play('whistle'); audio.music('game');
}
function pauseGame() { if (G.state !== 'playing') return; G.state = 'paused'; ui.show('paused'); audio.music('pause'); }
function resumeGame() { if (G.state !== 'paused') return; G.state = 'playing'; ui.show('playing'); audio.music('game'); }
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseGame(); });

// ---------- controles ----------
setupInput(app, {
  left: () => changeLane(-1), right: () => changeLane(1), up: jump, down: duck,
  pause: () => (G.state === 'playing' ? pauseGame() : resumeGame()),
  enter: () => { if (G.state === 'menu' || G.state === 'over') startRun(); else if (G.state === 'paused') resumeGame(); },
});
function changeLane(d) {
  if (G.state !== 'playing') return;
  const n = Math.max(0, Math.min(2, P.lane + d)); if (n === P.lane) return;
  P.prevLane = P.lane; P.lane = n; audio.play('swish');
}
function jump() {
  if (G.state !== 'playing') return;
  if (!(P.grounded || P.coyote > 0)) return;
  P.vy = PW.mola > 0 ? SPRING_V : JUMP_V; P.grounded = false; P.coyote = 0; P.duck = 0;
  audio.play(PW.mola > 0 ? 'spring' : 'jump');
  if (PW.mola > 0) fx.burst(P.x, P.y + 0.2, -P.s, 0x2ecc71, 10);
}
function duck() {
  if (G.state !== 'playing') return;
  if (!P.grounded) P.vy = Math.min(P.vy, -24);
  P.duck = DUCK_TIME; audio.play('duck');
}

// ---------- jogo ----------
function step(h) {
  const prevFront = P.s + 0.75, prevX = P.x;
  P.s += G.speed * h;
  const dx = LANES[P.lane] - P.x, m = LAT_SPEED * h;
  P.x += Math.abs(dx) < m ? dx : Math.sign(dx) * m;
  P.vx = (P.x - prevX) / h;
  const g = world.groundAt(P.x, P.s, P.y);
  if (P.grounded) {
    if (g < P.y - 0.05) { P.grounded = false; P.coyote = 0.12; P.vy = 0; } else P.y = g;
  }
  if (!P.grounded) {
    P.vy -= GRAVITY * h * (P.vy < 0 ? 1.15 : 1); P.y += P.vy * h; P.coyote -= h;
    if (P.y <= g && P.vy <= 0) { P.y = g; P.vy = 0; P.grounded = true; audio.play('land'); }
  }
  P.duck = Math.max(0, P.duck - h); P.h = P.duck > 0 ? DUCK_H : STAND_H;
  if (P.invul > 0) P.invul -= h;
  if (P.bumpCd > 0) P.bumpCd -= h;
  const hit = world.collide(P, prevFront);
  if (hit) handleHit(hit);
}

function handleHit({ type, o }) {
  if (type === 'power') { world.take(o); givePower(o.ptype); return; }
  if (PW.turbo > 0) { // no Turbo você passa "voando" e derruba o que estiver na frente
    world.launch(o, Math.sign(o.x - P.x) || 1); G.shake = Math.max(G.shake, 0.2); audio.play('smash'); return;
  }
  if (P.invul > 0) return;
  if (type === 'crash') {
    if (PW.capacete) {
      PW.capacete = false; ui.power(null); P.invul = 1.6; world.launch(o, Math.sign(o.x - P.x) || 1); G.shake = 0.5; audio.play('helmet');
      ui.toast('O capacete te salvou!'); fx.burst(P.x, P.y + 1.4, -P.s, 0x3b82f6, 18); return;
    }
    return die('crash');
  }
  if (type === 'side') {
    if (P.bumpCd > 0) return;
    P.lane = P.prevLane; P.bumpCd = 0.5;
  }
  if (type === 'light') world.launch(o, Math.sign(o.x - P.x) || 1);
  bump();
}
function bump() {
  G.shake = Math.max(G.shake, 0.35); audio.play('bump');
  if (F.warn > 0) return die('caught');
  F.warn = 7; F.gap = Math.min(F.gap, 9); ui.toast('Cuidado! O fiscal está na sua cola!'); audio.play('whistle');
}
function givePower(type) {
  audio.play('power'); fx.burst(P.x, P.y + 1.2, -P.s - 0.5, 0xffffff, 20);
  if (type === 'capacete') { PW.capacete = true; ui.power('capacete', 1, ICON.capacete); ui.toast('Capacete: aguenta 1 batida!'); }
  else { PW[type] = PW_TIME[type]; ui.toast(type === 'turbo' ? 'TURBO! Ímã de moedas ligado!' : 'PNEU MOLA! Pulos altos!'); }
  if (type === 'turbo') PW.mola = 0; if (type === 'mola') PW.turbo = 0;
}
function die(reason) {
  G.state = 'dying'; G.dieT = 0; G.reason = reason; G.shake = 0.7; F.warn = 0; ui.hideToast(); ui.tuto(false);
  if (reason === 'caught') F.gap = Math.min(F.gap, 4);
  audio.play(reason === 'caught' ? 'caught' : 'crash'); audio.music('stop');
  fx.burst(P.x, P.y + 1, -P.s - 0.6, 0xffffff, 14);
}
function gameOver() {
  G.state = 'over';
  const score = Math.floor(P.s) + G.coins * COIN_POINTS;
  const newRec = score > save.recorde; if (newRec) save.recorde = score;
  save.moedas += G.coins; persist();
  ui.over({ title: G.reason === 'caught' ? 'O FISCAL TE PEGOU!' : 'BATEU!', score, coins: G.coins, dist: Math.floor(P.s), rec: save.recorde, newRec });
  ui.show('over'); audio.play(newRec ? 'record' : 'over');
}

function updatePlaying(dt) {
  G.t += dt;
  const base = SPEED_START + (SPEED_MAX - SPEED_START) * (1 - Math.exp(-G.t / 160));
  G.speed = base * (PW.turbo > 0 ? 1.4 : 1);
  G.diff = Math.min(1, P.s / 2500);
  const steps = Math.max(1, Math.ceil(G.speed * dt / 0.35)), h = dt / steps;
  for (let i = 0; i < steps && G.state === 'playing'; i++) step(h);
  // power-ups
  for (const k of ['turbo', 'mola']) if (PW[k] > 0) {
    PW[k] -= dt; ui.power(k, PW[k] / PW_TIME[k], ICON[k]);
    if (PW[k] <= 0) { PW[k] = 0; ui.power(PW.capacete ? 'capacete' : null, 1, ICON.capacete); }
  }
  if (PW.turbo > 0 && Math.random() < dt * 40) fx.trail(P.x + (Math.random() - 0.5) * 0.5, P.y + 0.4, -P.s + 0.8);
  if (G.tuto > 0) { G.tuto -= dt; if (G.tuto <= 0) ui.tuto(false); }
  F.warn = Math.max(0, F.warn - dt);
  const score = Math.floor(P.s) + G.coins * COIN_POINTS;
  ui.hud(score, G.coins);
}
function updateDying(dt) {
  G.dieT += dt;
  G.speed *= Math.exp(-dt * 7); P.s += G.speed * dt;
  if (!P.grounded || P.y > 0) {
    const g = world.groundAt(P.x, P.s, P.y);
    P.vy -= GRAVITY * dt; P.y = Math.max(g, P.y + P.vy * dt); if (P.y <= g) { P.vy = 0; P.grounded = true; }
  }
  if (G.dieT > 1.5) gameOver();
}

function onCoin(c) {
  G.coins++; audio.play('coin');
  fx.sparkle(c.x, c.y, -c.s);
}

// ---------- câmera ----------
const _look = new THREE.Vector3(), _pos = new THREE.Vector3();
function updateCamera(dt) {
  const fy = P.y * 0.62 + 3.3 - (P.duck > 0 ? 0.25 : 0);
  cam.x += (P.x * 0.65 - cam.x) * Math.min(1, dt * 7);
  cam.y += (fy - cam.y) * Math.min(1, dt * 5);
  _pos.set(cam.x, cam.y, -P.s + 6.4);
  _look.set(P.x * 0.8, P.y * 0.65 + 1.15, -P.s - 8);
  if (G.state === 'menu' || G.state === 'shop' && shopFrom === 'menu' || G.camBlend < 1) {
    const a = 2.45 + Math.sin(G.time * 0.25) * 0.35, R = G.state === 'shop' ? 3.6 : 4.4;
    cam.menuPos.set(Math.sin(a) * R, G.state === 'shop' ? 1.55 : 1.45, Math.cos(a) * R - P.s);
    cam.menuLook.set(0, G.state === 'shop' ? 0.45 : 0.85, -P.s);
    if (G.state === 'menu' || G.state === 'shop') { _pos.copy(cam.menuPos); _look.copy(cam.menuLook); cam.x = P.x * 0.65; cam.y = fy; }
    else {
      G.camBlend = Math.min(1, G.camBlend + dt / 0.9); const k = G.camBlend * G.camBlend * (3 - 2 * G.camBlend);
      _pos.lerpVectors(cam.menuPos, _pos, k); _look.lerpVectors(cam.menuLook, _look, k);
    }
  }
  if (G.shake > 0) {
    const s = G.shake * 0.6; _pos.x += (Math.random() - 0.5) * s; _pos.y += (Math.random() - 0.5) * s;
    G.shake = Math.max(0, G.shake - dt * 1.6);
  }
  camera.position.copy(_pos); camera.lookAt(_look);
  sky.position.copy(camera.position);
  sun.position.set(P.x + 4, P.y + 20, -P.s + 1); sun.target.position.set(P.x, P.y, -P.s - 4);
}

// ---------- tamanho da tela ----------
let baseFov = 65;
function resize() {
  const w = app.clientWidth, h = app.clientHeight;
  renderer.setPixelRatio(maxDPR); renderer.setSize(w, h, false);
  const aspect = w / h; camera.aspect = aspect;
  // mantém a mesma largura de visão em telas mais finas ou mais largas
  const hfov = 41 * Math.PI / 180;
  baseFov = camera.fov = Math.min(82, Math.max(55, 2 * Math.atan(Math.tan(hfov / 2) / aspect) * 180 / Math.PI));
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

// ---------- laço principal ----------
let last = performance.now(), fpsAcc = 0, fpsN = 0, lowT = 0;
function frame(now) {
  const rawDt = (now - last) / 1000; last = now;
  const dt = Math.min(0.05, Math.max(0, rawDt));
  G.time += dt;
  // qualidade automática: se ficar lento, diminui a resolução
  fpsAcc += rawDt; fpsN++;
  if (fpsAcc > 2) { const fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0;
    if (fps < 45 && maxDPR > 1) { lowT++; if (lowT >= 2) { maxDPR = Math.max(1, maxDPR - 0.25); resize(); lowT = 0; } } else lowT = 0; }

  if (G.state === 'playing') updatePlaying(dt);
  else if (G.state === 'dying') updateDying(dt);

  const active = G.state === 'playing' || G.state === 'dying';
  if (G.state !== 'paused') {
    world.update(dt, G.time, P.s, active ? G.speed : SPEED_START, G.diff);
    world.coins.update(G.state === 'playing' ? dt : 0, G.time, P, PW.turbo > 0, onCoin);
    cyc.update(dt, {
      speed: active ? G.speed : 0, duck: P.duck > 0 ? 1 : 0, vx: P.vx, air: !P.grounded,
      pitch: P.grounded ? 0 : Math.max(-0.15, Math.min(0.3, P.vy * 0.022)), crash: G.state === 'dying',
    });
    // fiscal
    const fTarget = G.state === 'dying' ? 1.2 : (F.warn > 0 || (active && G.t < 2.2)) ? 2.2 : 45;
    F.gap += (fTarget - F.gap) * Math.min(1, dt * (fTarget < F.gap ? 2.2 : 0.7));
    const side = P.lane === 2 ? -1 : 1; // corre um pouco de lado para não tapar o ciclista
    F.x += (P.x + side * (G.state === 'dying' ? 0.6 : 1.0) - F.x) * Math.min(1, dt * 4);
    fiscal.root.visible = active && F.gap < 30;
    fiscal.root.position.set(F.x, 0, -(P.s - F.gap));
    if (fiscal.root.visible) fiscal.update(dt, G.state === 'dying' ? 6 : G.speed, G.time);
    fx.update(dt);
  }
  cyc.root.position.set(P.x, P.y, -P.s);
  cyc.root.visible = !(P.invul > 0 && Math.floor(G.time * 14) % 2 === 0);
  shield.visible = PW.capacete && G.state === 'playing'; if (shield.visible) { shield.rotation.y += dt; shield.material.opacity = 0.14 + Math.sin(G.time * 6) * 0.05; }
  // Turbo: câmera abre um pouco para dar sensação de velocidade
  const fovT = baseFov + (PW.turbo > 0 && G.state === 'playing' ? 9 : 0);
  if (Math.abs(camera.fov - fovT) > 0.05) { camera.fov += (fovT - camera.fov) * Math.min(1, dt * 4); camera.updateProjectionMatrix(); }
  updateCamera(dt);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
goMenu();
requestAnimationFrame(frame);

// ganchos para testes automáticos
window.__pf = { renderer, G, P, F, PW, world, save, shop, ui, startRun, changeLane, jump, duck, givePower, goMenu, openShop };
