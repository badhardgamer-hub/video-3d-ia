// O ciclista e a bicicleta, com pedalada, inclinação, pulo, abaixar e queda.
import * as THREE from 'three';
import { Builder } from './geo.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0), _d = V(0, 0, 0);
const unitCyl = new THREE.CylinderGeometry(1, 1, 1, 7);
const BB = V(0, 0.33, 0.04), CRANK = 0.17, GRIP_Y = 0.98, GRIP_Z = -0.43;

function placeLimb(m, a, b) {
  _d.subVectors(b, a); const len = _d.length() || 0.001;
  m.position.addVectors(a, b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(UP, _d.divideScalar(len));
  m.scale.set(m.userData.r, len, m.userData.r);
}
// "joelho/cotovelo" a partir de dois pontos (cinemática inversa simples no plano lateral)
function ik(out, a, b, l1, l2, bend) {
  _d.subVectors(b, a); let d = Math.hypot(_d.y, _d.z);
  d = Math.min(Math.max(d, Math.abs(l1 - l2) + 1e-3), l1 + l2 - 1e-3);
  const base = Math.atan2(_d.z, _d.y), ang = base + bend * Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
  out.set((a.x + b.x) / 2, a.y + l1 * Math.cos(ang), a.z + l1 * Math.sin(ang));
}

export class Cyclist {
  constructor() {
    this.root = new THREE.Group();
    this.tilt = new THREE.Group(); this.root.add(this.tilt);
    const lam = c => new THREE.MeshLambertMaterial({ color: c, flatShading: true });
    this.frameMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, color: 0xe63946 });
    this.vcMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    this.shirtMat = lam(0xffd23f); this.helmetMat = lam(0x2b7bd6); this.packMat = lam(0xff7a00);
    this.skinMat = lam(0xc68642); this.shortsMat = lam(0x26304a); this.shoeMat = lam(0x1d1d22);

    const W = 0xffffff, D = 0x2a2a2e, M = 0xb9bec4;
    const R = V(0, 0.36, 0.52), F = V(0, 0.36, -0.52), ST = V(0, 0.9, 0.2), HT = V(0, 0.88, -0.36), HB = V(0, 0.66, -0.42);
    const b = new Builder();
    b.tube(BB, ST, 0.036, W).tube(V(0, 0.86, 0.19), HT, 0.034, W).tube(BB, HB, 0.042, W).tube(HB, HT, 0.046, W);
    for (const s of [-1, 1]) {
      b.tube(V(s * 0.03, 0.33, 0.04), V(s * 0.065, 0.36, 0.52), 0.02, W);
      b.tube(V(s * 0.03, 0.86, 0.19), V(s * 0.065, 0.36, 0.52), 0.018, W);
      b.tube(V(s * 0.02, 0.66, -0.42), V(s * 0.06, 0.36, -0.52), 0.024, W);
    }
    b.tube(ST, V(0, 0.98, 0.23), 0.022, M);
    b.boxC(0.15, 0.06, 0.28, D, 0, 1.0, 0.24);
    b.tube(HT, V(0, 0.98, -0.42), 0.025, D);
    b.tube(V(-0.3, 0.98, -0.43), V(0.3, 0.98, -0.43), 0.021, D);
    b.add(new THREE.TorusGeometry(0.1, 0.014, 4, 14), M, 0.07, 0.33, 0.04, 0, Math.PI / 2, 0);
    // para-lamas
    b.add(new THREE.TorusGeometry(0.37, 0.03, 3, 10, Math.PI * 0.6), W, 0, 0.36, 0.52, 0, Math.PI / 2, Math.PI * 0.25);
    this.frame = new THREE.Mesh(b.build(), this.frameMat); this.frame.castShadow = true; this.tilt.add(this.frame);

    const wb = new Builder();
    wb.add(new THREE.TorusGeometry(0.325, 0.045, 6, 18), 0x1d1d20, 0, 0, 0, 0, Math.PI / 2, 0);
    wb.add(new THREE.TorusGeometry(0.285, 0.016, 4, 18), M, 0, 0, 0, 0, Math.PI / 2, 0);
    for (let k = 0; k < 4; k++) wb.boxC(0.012, 0.57, 0.012, M, 0, 0, 0, k * Math.PI / 4, 0, 0);
    wb.add(new THREE.CylinderGeometry(0.04, 0.04, 0.1, 8), D, 0, 0, 0, 0, 0, Math.PI / 2);
    const wg = wb.build();
    this.wheels = [R, F].map(p => { const m = new THREE.Mesh(wg, this.vcMat); m.position.copy(p); m.castShadow = true; this.tilt.add(m); return m; });

    const cb = new Builder();
    cb.boxC(0.03, CRANK, 0.035, D, 0.1, CRANK / 2, 0); cb.boxC(0.03, CRANK, 0.035, D, -0.1, -CRANK / 2, 0);
    cb.boxC(0.1, 0.025, 0.07, D, 0.16, CRANK, 0); cb.boxC(0.1, 0.025, 0.07, D, -0.16, -CRANK, 0);
    this.crank = new THREE.Mesh(cb.build(), this.vcMat); this.crank.position.copy(BB); this.tilt.add(this.crank);

    // corpo
    this.torso = new THREE.Group(); this.tilt.add(this.torso);
    const tm = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.56, 0.26), this.shirtMat); tm.position.y = 0.3; tm.castShadow = true; this.torso.add(tm);
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.38, 0.18), this.packMat); pack.position.set(0, 0.34, 0.21); pack.castShadow = true; this.torso.add(pack);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 6), this.skinMat); neck.position.y = 0.62; this.torso.add(neck);
    this.head = new THREE.Group(); this.head.position.y = 0.74; this.torso.add(this.head);
    const hm = new THREE.Mesh(new THREE.IcosahedronGeometry(0.15, 1), this.skinMat); hm.castShadow = true; this.head.add(hm);
    const helm = new THREE.Mesh(new THREE.SphereGeometry(0.172, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55), this.helmetMat);
    helm.scale.set(1, 0.95, 1.18); helm.position.y = 0.025; helm.castShadow = true; this.head.add(helm);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.03, 0.1), this.helmetMat); visor.position.set(0, 0.06, -0.2); this.head.add(visor);

    const limb = (mat, r) => { const m = new THREE.Mesh(unitCyl, mat); m.userData.r = r; m.castShadow = true; this.tilt.add(m); return m; };
    this.legs = [1, -1].map(side => ({
      side, thigh: limb(this.shortsMat, 0.075), shin: limb(this.skinMat, 0.055),
      shoe: (() => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.24), this.shoeMat); this.tilt.add(s); return s; })(),
      upper: limb(this.shirtMat, 0.052), fore: limb(this.skinMat, 0.043),
      hand: (() => { const h = new THREE.Mesh(new THREE.IcosahedronGeometry(0.05, 0), this.skinMat); this.tilt.add(h); return h; })(),
    }));
    this._v = { hip: V(), hipJ: V(), foot: V(), knee: V(), sh: V(), grip: V(), elb: V() };
    this.wa = 0; this.ca = 0; this.d = 0; this.crashT = 0;
    this.update(0, { speed: 0, duck: 0, vx: 0, pitch: 0, air: false });
  }

  setColors({ bike, shirt, helmet, pack }) {
    if (bike != null) this.frameMat.color.set(bike);
    if (shirt != null) this.shirtMat.color.set(shirt);
    if (helmet != null) this.helmetMat.color.set(helmet);
    if (pack != null) this.packMat.color.set(pack);
  }

  reset() { this.tilt.rotation.set(0, 0, 0); this.tilt.position.set(0, 0, 0); this.d = 0; this.crashT = 0; }

  // o = { speed, duck(0/1), vx, pitch, air, crash }
  update(dt, o) {
    const v = this._v;
    this.wa -= o.speed * dt / 0.36 * (o.air ? 1.8 : 1);
    for (const w of this.wheels) w.rotation.x = this.wa;
    this.ca += o.speed * dt / 0.36 * (o.air ? 0.25 : 0.5);
    this.crank.rotation.x = -this.ca;
    this.d += (o.duck - this.d) * Math.min(1, dt * 14);
    const d = this.d, lean = -0.5 - 0.82 * d;
    const hip = v.hip.set(0, 1.02 - 0.12 * d + Math.sin(this.ca * 2) * 0.008 * (o.speed > 0 ? 1 : 0), 0.2 - 0.08 * d);
    this.torso.position.copy(hip);
    this.torso.rotation.set(lean, 0, Math.sin(this.ca) * 0.05 * (o.speed > 0 ? 1 : 0));
    this.head.rotation.x = -lean * 0.75;
    const cs = Math.cos(lean), sn = Math.sin(lean);
    for (const L of this.legs) {
      const s = L.side, ang = this.ca + (s > 0 ? 0 : Math.PI);
      v.foot.set(s * 0.15, BB.y + CRANK * Math.cos(ang), BB.z - CRANK * Math.sin(ang));
      v.hipJ.set(s * 0.1, hip.y - 0.02, hip.z);
      ik(v.knee, v.hipJ, v.foot, 0.46, 0.44, 1); v.knee.x = s * 0.14;
      placeLimb(L.thigh, v.hipJ, v.knee); placeLimb(L.shin, v.knee, v.foot);
      L.shoe.position.set(v.foot.x, v.foot.y + 0.04, v.foot.z - 0.03);
      v.sh.set(s * 0.21, hip.y + 0.5 * cs, hip.z + 0.5 * sn);
      v.grip.set(s * 0.26, GRIP_Y, GRIP_Z);
      ik(v.elb, v.sh, v.grip, 0.31, 0.3, -1); v.elb.x = s * 0.28;
      placeLimb(L.upper, v.sh, v.elb); placeLimb(L.fore, v.elb, v.grip); L.hand.position.copy(v.grip);
    }
    if (o.crash) {
      this.crashT += dt;
      const k = Math.min(1, this.crashT * 3.5);
      this.tilt.rotation.z = 1.45 * k; this.tilt.rotation.x = -0.2 * k; this.tilt.position.x = -0.5 * k;
      return;
    }
    const tz = Math.max(-0.4, Math.min(0.4, -o.vx * 0.045));
    this.tilt.rotation.z += (tz - this.tilt.rotation.z) * Math.min(1, dt * 10);
    this.tilt.rotation.y = this.tilt.rotation.z * 0.4;
    this.tilt.rotation.x += (o.pitch - this.tilt.rotation.x) * Math.min(1, dt * 10);
  }
}
