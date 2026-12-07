// O mundo: blocos de cenário reaproveitados, obstáculos, moedas e power-ups gerados à frente e apagados atrás.
import * as THREE from 'three';
import { Builder, matVC } from './geo.js';
import * as S from './shapes.js';
import { buildSegment, THEMES } from './scenery.js';
import { LANES, SEG_LEN, VIEW_AHEAD, JUMP_V, GRAVITY } from './config.js';

const rnd = (a, b) => a + Math.random() * (b - a), ri = (a, b) => Math.floor(rnd(a, b + 1)), pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const geoCache = new Map();
function geoFor(key) {
  let g = geoCache.get(key); if (g) return g;
  const b = new Builder();
  if (key.startsWith('carF')) S.trainCar(b, +key.slice(4), true);
  else if (key.startsWith('carM')) S.trainCar(b, +key.slice(4), false);
  else if (key === 'ramp') S.ramp(b);
  else if (key.startsWith('bus')) S.bus(b, S.BUS_COLORS[+key.slice(3)]);
  else if (key === 'barrier') S.barrier(b);
  else if (key === 'sign') S.highSign(b);
  else if (key === 'cone') S.cone(b);
  else if (key.startsWith('pw_')) S.powerBox(b, key.slice(3));
  g = b.build(); geoCache.set(key, g); return g;
}

class Coins {
  constructor(scene, max = 500) {
    const g = new THREE.CylinderGeometry(0.34, 0.34, 0.09, 14); g.rotateX(Math.PI / 2);
    this.mesh = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ color: 0xffc61a, emissive: 0x7a4a00 }), max);
    this.mesh.castShadow = true; this.mesh.frustumCulled = false; this.mesh.count = 0; scene.add(this.mesh);
    this.max = max; this.list = [];
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.p = new THREE.Vector3(); this.sc = new THREE.Vector3(1, 1, 1); this.e = new THREE.Euler();
  }
  clear() { this.list.length = 0; this.mesh.count = 0; }
  add(s, x, y) { if (this.list.length < this.max) this.list.push({ s, x, y, mag: false }); }
  update(dt, time, P, magnet, onCollect) {
    const L = this.list;
    for (let i = L.length - 1; i >= 0; i--) {
      const c = L[i], ds = c.s - P.s;
      if (ds < -6) { L[i] = L[L.length - 1]; L.pop(); continue; }
      if (magnet && ds < 16 && ds > -3) c.mag = true;
      if (c.mag) { const k = Math.min(1, dt * 11); c.x += (P.x - c.x) * k; c.y += (P.y + 1.0 - c.y) * k; c.s += (P.s + 0.3 - c.s) * k; }
      if (Math.abs(c.s - P.s) < 0.95 && Math.abs(c.x - P.x) < 0.95 && c.y > P.y - 0.3 && c.y < P.y + P.h + 0.5) {
        onCollect(c); L[i] = L[L.length - 1]; L.pop();
      }
    }
    this.e.set(0, time * 3, 0); this.q.setFromEuler(this.e);
    for (let i = 0; i < L.length; i++) {
      const c = L[i]; this.p.set(c.x, c.y + Math.sin(time * 4 + c.s * 0.3) * 0.06, -c.s);
      this.m.compose(this.p, this.q, this.sc); this.mesh.setMatrixAt(i, this.m);
    }
    this.mesh.count = L.length; this.mesh.instanceMatrix.needsUpdate = true;
  }
}

export class World {
  constructor(scene, texMat) {
    this.scene = scene; this.free = new Map(); this.obs = []; this.segs = []; this.segPool = {};
    for (const th of THEMES) {
      this.segPool[th] = [];
      for (let i = 0; i < 3; i++) { const g = buildSegment(th, texMat); g.visible = false; scene.add(g); this.segPool[th].push(g); }
    }
    this.coins = new Coins(scene);
    const gp = new THREE.Mesh(new THREE.PlaneGeometry(700, 700), new THREE.MeshLambertMaterial({ color: 0xb3a68c }));
    gp.rotation.x = -Math.PI / 2; gp.position.y = -0.25; scene.add(gp); this.groundPlane = gp;
    this.powersOn = true; this.speed = 15; this.diff = 0; this.powerTypes = ['turbo', 'mola', 'capacete'];
    this.reset();
  }

  mesh(key) {
    const arr = this.free.get(key); let m = arr && arr.pop();
    if (!m) { m = new THREE.Mesh(geoFor(key), matVC); m.castShadow = true; m.receiveShadow = true; m.userData.key = key; this.scene.add(m); }
    m.visible = true; m.rotation.set(0, 0, 0); m.position.set(0, 0, 0); m.scale.set(1, 1, 1);
    return m;
  }
  release(m) {
    m.visible = false; const k = m.userData.key;
    let arr = this.free.get(k); if (!arr) { arr = []; this.free.set(k, arr); } arr.push(m);
  }
  // cria antes os objetos mais usados para não engasgar na primeira vez que aparecem
  warmup() {
    const keys = ['ramp', 'barrier', 'sign', 'cone', 'pw_turbo', 'pw_mola', 'pw_capacete'];
    for (let v = 0; v < S.TRAIN_VARIANTS; v++) keys.push('carF' + v, 'carM' + v);
    for (let v = 0; v < S.BUS_COLORS.length; v++) keys.push('bus' + v);
    const ms = []; for (const k of keys) for (let i = 0; i < 2; i++) ms.push(this.mesh(k));
    ms.forEach(m => this.release(m));
  }

  reset() {
    for (const o of this.obs) for (const m of o.meshes) this.release(m);
    this.obs.length = 0;
    for (const sg of this.segs) { sg.g.visible = false; this.segPool[sg.theme].push(sg.g); }
    this.segs.length = 0; this.coins.clear();
    this.segEnd = -80; this.lastTheme = 'estacao'; this.themeRun = 0;
    this.nextS = 48; this.freeAt = [-1e9, -1e9, -1e9]; this.nextPower = rnd(220, 340);
    this.ensureSegments(0);
  }

  ensureSegments(dist) {
    while (this.segs.length && this.segs[0].s0 + SEG_LEN < dist - 30) {
      const sg = this.segs.shift(); sg.g.visible = false; this.segPool[sg.theme].push(sg.g);
    }
    while (this.segEnd < dist + VIEW_AHEAD + 30) {
      let th;
      if (this.segEnd >= -40 && this.segEnd < 40 && this.segPool.estacao.length) th = 'estacao';
      else {
        let tries = 0;
        do { th = (this.themeRun < 2 && Math.random() < 0.5) ? this.lastTheme : pick(THEMES); tries++; }
        while (this.segPool[th].length === 0 && tries < 30);
        if (this.segPool[th].length === 0) th = THEMES.find(t => this.segPool[t].length);
      }
      if (th === this.lastTheme) this.themeRun++; else { this.themeRun = 1; this.lastTheme = th; }
      const g = this.segPool[th].pop(); g.visible = true; g.position.z = -this.segEnd;
      this.segs.push({ g, theme: th, s0: this.segEnd }); this.segEnd += SEG_LEN;
    }
  }

  update(dt, time, dist, speed, diff) {
    this.speed = speed; this.diff = diff;
    this.ensureSegments(dist);
    while (this.nextS < dist + VIEW_AHEAD) {
      const gap = Math.max(13, speed * rnd(0.95, 1.4));
      this.spawnRow(this.nextS, gap); this.nextS += gap;
    }
    for (let i = this.obs.length - 1; i >= 0; i--) {
      const o = this.obs[i];
      if (o.s1 < dist - 14 || (o.gone)) { for (const m of o.meshes) this.release(m); this.obs.splice(i, 1); continue; }
      if (o.fly) { // objeto arremessado depois de uma batida
        const f = o.fly; f.t += dt; f.vy -= 30 * dt;
        for (const m of o.meshes) { m.position.x += f.vx * dt; m.position.y += f.vy * dt; m.position.z -= f.vz * dt; m.rotation.x += f.rx * dt; m.rotation.z += f.rz * dt; }
        if (f.t > 1.6) o.gone = true;
      }
      if (o.kind === 'power') { const m = o.meshes[0]; m.rotation.y = time * 2.5; m.position.y = 1.15 + Math.sin(time * 3) * 0.15; }
    }
    this.groundPlane.position.set(0, -0.25, -dist);
  }

  addObs(kind, lane, s0, len, h, hw, meshes, extra = {}) {
    const o = { kind, lane, x: LANES[lane], s0, s1: s0 + len, h, hw, meshes, hit: false, ...extra };
    this.obs.push(o); return o;
  }
  placeTrain(lane, s, cars, withRamp) {
    const x = LANES[lane]; let s0 = s;
    if (withRamp) { const m = this.mesh('ramp'); m.position.set(x, 0, -s0); this.addObs('ramp', lane, s0, S.RAMP_LEN, S.TRAIN_H, 1.0, [m]); s0 += S.RAMP_LEN; }
    const v = ri(0, S.TRAIN_VARIANTS - 1), ms = [];
    for (let i = 0; i < cars; i++) { const m = this.mesh((i === 0 ? 'carF' : 'carM') + v); m.position.set(x, 0, -(s0 + i * S.CAR_LEN)); ms.push(m); }
    const end = s0 + cars * S.CAR_LEN;
    this.addObs('block', lane, s0, cars * S.CAR_LEN, S.TRAIN_H, 1.05, ms);
    this.freeAt[lane] = Math.max(this.freeAt[lane], end + Math.max(5, this.speed * 0.7));
    return { top: s0, end };
  }
  placeBus(lane, s) {
    const m = this.mesh('bus' + ri(0, S.BUS_COLORS.length - 1)); m.position.set(LANES[lane], 0, -s);
    this.addObs('block', lane, s, S.BUS_LEN, S.BUS_H, 1.1, [m]);
    this.freeAt[lane] = Math.max(this.freeAt[lane], s + S.BUS_LEN + Math.max(5, this.speed * 0.7));
  }
  placeSoft(kind, lane, s) {
    const m = this.mesh(kind); m.position.set(LANES[lane], 0, -s);
    if (kind === 'barrier') this.addObs('barrier', lane, s - 0.2, 0.4, 1.02, 0.95, [m]);
    else if (kind === 'sign') this.addObs('sign', lane, s - 0.15, 0.3, 3.05, 1.0, [m], { bottom: 1.45 });
    else { m.rotation.y = rnd(0, 3); this.addObs('cone', lane, s - 0.3, 0.6, 0.78, 0.3, [m]); }
  }
  placePower(lane, s) {
    const type = pick(this.powerTypes);
    const m = this.mesh('pw_' + type); m.position.set(LANES[lane], 1.15, -s);
    this.addObs('power', lane, s - 0.5, 1.0, 0, 0.6, [m], { ptype: type });
  }
  softKind() { const r = Math.random(); return r < 0.4 ? 'barrier' : r < 0.72 ? 'sign' : 'cone'; }

  coinLine(lane, s, n, y = 0.9, step = 2.2) { for (let i = 0; i < n; i++) this.coins.add(s + i * step, LANES[lane], y); }
  coinArc(lane, sc) {
    const air = 2 * JUMP_V / GRAVITY, L = air * this.speed * 0.85, apex = JUMP_V * JUMP_V / (2 * GRAVITY), n = 7;
    for (let i = 0; i < n; i++) { const t = i / (n - 1); this.coins.add(sc - L / 2 + t * L, LANES[lane], 0.9 + apex * 0.92 * (1 - (2 * t - 1) ** 2)); }
  }
  coinTrain(lane, rampS, topS, end) {
    for (let s = rampS + 1; s < topS; s += 2) this.coins.add(s, LANES[lane], S.TRAIN_H * (s - rampS) / S.RAMP_LEN + 0.9);
    for (let s = topS + 1; s < end - 0.5; s += 2.2) this.coins.add(s, LANES[lane], S.TRAIN_H + 0.9);
  }

  spawnRow(s, gap) {
    const d = this.diff;
    const open = [0, 1, 2].filter(l => this.freeAt[l] <= s);
    const maxCoins = Math.max(3, Math.floor((gap - 5) / 2.2));
    if (this.powersOn && s >= this.nextPower && open.length) {
      this.placePower(pick(open), s); this.nextPower = s + rnd(380, 600); return;
    }
    if (open.length < 3) { // há vagões/ônibus em andamento: só obstáculos "puláveis" nas faixas livres
      const lanes = shuffle(open.slice());
      const softN = lanes.length >= 2 ? (Math.random() < 0.5 + 0.3 * d ? 1 : 0) : (Math.random() < 0.35 ? 1 : 0);
      for (let i = 0; i < softN; i++) this.placeSoft(this.softKind(), lanes[i], s);
      const cl = lanes[softN]; if (cl != null && Math.random() < 0.6) this.coinLine(cl, s - 3, Math.min(ri(4, 7), maxCoins));
      return;
    }
    const r = Math.random();
    if (r < 0.24 + 0.12 * d) return this.trainRow(s, maxCoins);
    if (r < 0.40 + 0.12 * d) return this.busRow(s, maxCoins);
    return this.softRow(s, maxCoins);
  }
  trainRow(s, maxCoins) {
    const d = this.diff; let k = 1;
    if (Math.random() < 0.4 + 0.3 * d) k++;
    if (k === 2 && Math.random() < 0.1 + 0.25 * d) k++;
    const lanes = shuffle([0, 1, 2]).slice(0, k);
    const rampLane = (k === 3 || Math.random() < 0.55) ? lanes[ri(0, k - 1)] : -1;
    for (const l of lanes) {
      const ramp = l === rampLane, cars = ri(1, d > 0.4 ? 3 : 2) + (ramp ? 1 : 0);
      const t = this.placeTrain(l, s + (ramp ? 0 : rnd(0, 6)), cars, ramp);
      if (ramp && Math.random() < 0.85) this.coinTrain(l, s, t.top, t.end);
    }
    const freeL = [0, 1, 2].filter(l => !lanes.includes(l));
    if (freeL.length && Math.random() < 0.6) this.coinLine(pick(freeL), s, Math.min(ri(5, 8), maxCoins));
  }
  busRow(s, maxCoins) {
    const n = (this.diff > 0.25 && Math.random() < 0.4) ? 2 : 1, lanes = shuffle([0, 1, 2]);
    for (let i = 0; i < n; i++) this.placeBus(lanes[i], s);
    const rest = lanes.slice(n);
    if (rest.length === 2 && Math.random() < 0.5) this.placeSoft(this.softKind(), rest[0], s + rnd(0, 3));
    if (Math.random() < 0.6) this.coinLine(rest[rest.length - 1], s - 2, Math.min(ri(4, 7), maxCoins));
  }
  softRow(s, maxCoins) {
    const d = this.diff; let n = 1;
    if (Math.random() < 0.35 + 0.4 * d) n = 2;
    if (n === 2 && Math.random() < 0.15 * d) n = 3;
    const lanes = shuffle([0, 1, 2]);
    for (let i = 0; i < n; i++) {
      const kind = this.softKind(); this.placeSoft(kind, lanes[i], s);
      if (i === 0 && kind !== 'sign' && Math.random() < 0.5) this.coinArc(lanes[i], s);
    }
    if (n < 3 && Math.random() < 0.55) this.coinLine(lanes[n], s - 4, Math.min(ri(4, 7), maxCoins));
  }

  // altura do "chão" onde o ciclista está (trilho, rampa ou teto de vagão/ônibus)
  groundAt(px, s, py) {
    let g = 0;
    for (const o of this.obs) {
      if (o.kind !== 'block' && o.kind !== 'ramp') continue;
      if (s < o.s0 - 0.3 || s > o.s1 + 0.5) continue;
      if (Math.abs(px - o.x) > o.hw + 0.05) continue;
      const h = o.kind === 'ramp' ? o.h * Math.min(1, Math.max(0, (s - o.s0) / (o.s1 - o.s0))) : o.h;
      if (py >= h - 0.45) g = Math.max(g, h);
    }
    return g;
  }

  // verifica batidas. Retorna {type:'crash'|'side'|'light'|'power', o} ou null
  collide(P, prevFront) {
    const front = P.s + 0.75, back = P.s - 0.75;
    for (const o of this.obs) {
      if (o.hit || o.s0 > front || o.s1 < back) continue;
      if (Math.abs(P.x - o.x) > o.hw + 0.32) continue;
      const fromFront = prevFront < o.s0 + 0.05;
      switch (o.kind) {
        case 'block': if (P.y >= o.h - 0.4) continue; return { type: fromFront ? 'crash' : 'side', o };
        case 'ramp': { const h = o.h * Math.min(1, Math.max(0, (P.s - o.s0) / (o.s1 - o.s0))); if (P.y >= h - 0.6) continue; return { type: 'side', o }; }
        case 'barrier': if (P.y >= o.h - 0.1) continue; return { type: fromFront ? 'crash' : 'side', o };
        case 'sign': if (P.y + P.h <= o.bottom || P.y >= o.h) continue; return { type: fromFront ? 'crash' : 'side', o };
        case 'cone': if (P.y >= o.h - 0.15) continue; return { type: 'light', o };
        case 'power': if (P.y > 2.4 || P.y + P.h < 0.6) continue; return { type: 'power', o };
      }
    }
    return null;
  }

  // arremessa o objeto (cone chutado, ou obstáculo atravessado no Turbo)
  launch(o, dir = 1) {
    o.hit = true;
    o.fly = { t: 0, vx: rnd(-4, 4) + dir * 3, vy: rnd(7, 11), vz: rnd(4, 9), rx: rnd(-8, 8), rz: rnd(-8, 8) };
  }
  take(o) { o.hit = true; o.gone = true; }
}
