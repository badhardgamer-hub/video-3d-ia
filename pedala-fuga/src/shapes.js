// Formas dos obstáculos e objetos (vagão, rampa, ônibus, barreira, placa, cone, power-ups).
import * as THREE from 'three';
import { wedge, shade } from './geo.js';

export const TRAIN_H = 2.85, BUS_H = 3.08, CAR_LEN = 10, RAMP_LEN = 7.5, BUS_LEN = 9.5;
const TRAINS = [
  { body: 0xdfe5ea, stripe: 0xe63946, win: 0x24324a },
  { body: 0x2b7bd6, stripe: 0xffd23f, win: 0x1b2236 },
  { body: 0xf2b705, stripe: 0x2a2a2a, win: 0x26303d },
  { body: 0x3fae6a, stripe: 0xffffff, win: 0x1d2b2a },
];
export const TRAIN_VARIANTS = TRAINS.length;
export const BUS_COLORS = [0x2ea44f, 0xf2a900, 0x1f6fd1, 0xe4572e];

export function trainCar(b, v, front) {
  const c = TRAINS[v], L = CAR_LEN - 0.3, z0 = -0.15, zc = z0 - L / 2;
  b.box(1.8, 0.35, L - 0.6, 0x2b2b30, 0, 0.12, zc);
  for (const zz of [z0 - 1.3, z0 - 2.3, z0 - L + 1.3, z0 - L + 2.3])
    for (const xx of [-0.8, 0.8]) b.add(new THREE.CylinderGeometry(0.3, 0.3, 0.16, 10), 0x222428, xx, 0.32, zz, 0, 0, Math.PI / 2);
  b.box(2.1, 2.25, L, c.body, 0, 0.47, zc);
  b.box(2.13, 0.26, L - 0.1, c.stripe, 0, 0.95, zc);
  b.box(2.14, 0.62, L - 0.9, c.win, 0, 1.5, zc);
  for (let k = 0; k < 6; k++) b.box(2.16, 0.62, 0.18, c.body, 0, 1.5, z0 - 0.9 - k * (L - 1.8) / 5);
  for (const f of [0.3, 0.7]) {
    b.box(2.15, 1.95, 1.2, shade(c.body, 0.78), 0, 0.5, z0 - L * f);
    b.box(2.17, 0.75, 0.45, c.win, 0, 1.45, z0 - L * f - 0.26);
    b.box(2.17, 0.75, 0.45, c.win, 0, 1.45, z0 - L * f + 0.26);
  }
  b.box(1.95, 0.13, L - 0.2, 0xb7bec6, 0, 2.72, zc);
  if (front) {
    b.box(1.7, 0.85, 0.06, 0x1b2236, 0, 1.45, z0 + 0.02);
    b.box(0.32, 0.16, 0.06, 0xfff3b0, -0.65, 0.78, z0 + 0.02);
    b.box(0.32, 0.16, 0.06, 0xfff3b0, 0.65, 0.78, z0 + 0.02);
    b.box(0.9, 0.22, 0.06, 0xff9f1c, 0, 2.4, z0 + 0.02);
    b.box(2.1, 0.25, 0.25, 0x2b2b30, 0, 0.28, z0 + 0.05);
  }
}

export function ramp(b) {
  b.add(wedge(2.0, TRAIN_H, RAMP_LEN), 0xe0a81e);
  const ang = Math.atan2(TRAIN_H, RAMP_LEN), n = 7;
  for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; b.boxC(2.02, 0.04, 0.2, 0x7a5810, 0, t * TRAIN_H + 0.01, -t * RAMP_LEN, ang, 0, 0); }
  for (const s of [-1, 1]) b.add(wedge(0.1, TRAIN_H + 0.12, RAMP_LEN), 0x5c5f66, s * 1.02, 0, 0);
}

export function bus(b, color, x = 0, z = 0) {
  const L = BUS_LEN, z0 = z - 0.1, zc = z0 - L / 2;
  b.box(2.2, 2.55, L, color, x, 0.45, zc);
  b.box(2.22, 0.85, L - 1.6, 0x1d2633, x, 1.55, zc - 0.4);
  b.box(2.23, 0.18, L, 0xffffff, x, 1.2, zc);
  b.box(2.0, 0.08, L - 0.4, 0xdde3e8, x, 3.0, zc);
  b.box(1.9, 1.1, 0.06, 0x1d2633, x, 1.55, z0 + 0.02);
  b.box(1.6, 0.3, 0.06, 0xff9f1c, x, 2.72, z0 + 0.02);
  b.box(0.3, 0.16, 0.06, 0xfff3b0, x - 0.75, 0.8, z0 + 0.02);
  b.box(0.3, 0.16, 0.06, 0xfff3b0, x + 0.75, 0.8, z0 + 0.02);
  b.box(2.24, 0.3, 0.3, 0x2b2b30, x, 0.3, z0 + 0.05);
  for (const zz of [z0 - 1.7, z0 - L + 1.9]) for (const s of [-1, 1])
    b.add(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 12), 0x1d1d20, x + s * 1.0, 0.45, zz, 0, 0, Math.PI / 2);
}

export function barrier(b) {
  for (const s of [-1, 1]) { b.box(0.12, 1.05, 0.12, 0x666b73, s * 0.95, 0, 0); b.box(0.5, 0.08, 0.45, 0x44474d, s * 0.95, 0, 0); }
  for (const y of [0.45, 0.8]) for (let k = 0; k < 5; k++) b.box(0.38, 0.22, 0.12, k % 2 ? 0xffffff : 0xe53935, -0.76 + k * 0.38, y, 0);
}

export function highSign(b) {
  for (const s of [-1, 1]) b.box(0.14, 3.0, 0.14, 0x4a4f57, s * 1.02, 0, 0);
  b.box(2.2, 0.16, 0.16, 0x4a4f57, 0, 2.9, 0);
  b.box(2.0, 0.85, 0.1, 0xffd21f, 0, 1.55, 0);
  for (let k = 0; k < 6; k++) b.boxC(0.16, 0.8, 0.12, 0x1a1a1a, -0.85 + k * 0.34, 1.975, 0, 0, 0, 0.45);
  for (const s of [-1, 1]) b.boxC(0.1, 1.0, 0.04, 0x4a4f57, s * 0.6, 2.45, 0);
}

export function cone(b) {
  b.box(0.55, 0.06, 0.55, 0x333333);
  b.add(new THREE.ConeGeometry(0.24, 0.72, 8), 0xff6d00, 0, 0.42, 0);
  b.add(new THREE.CylinderGeometry(0.115, 0.155, 0.12, 8), 0xffffff, 0, 0.4, 0);
}

// caixinha de power-up: cor e símbolo de cada tipo
export const POWER_COLORS = { turbo: 0xff4d2e, mola: 0x2ecc71, capacete: 0x3b82f6 };
export function powerBox(b, type) {
  const c = POWER_COLORS[type];
  b.add(new THREE.OctahedronGeometry(0.62, 0), c);
  b.add(new THREE.OctahedronGeometry(0.66, 0), 0xffffff, 0, 0, 0, 0, 0, 0, 0.35, 1.05, 0.35);
  if (type === 'turbo') { b.boxC(0.16, 0.5, 0.75, 0xffe14d, 0, 0.12, 0, 0, 0, 0); b.boxC(0.16, 0.5, 0.75, 0xffe14d, 0, -0.2, 0, 0.6, 0, 0); }
  if (type === 'mola') for (let k = 0; k < 4; k++) b.add(new THREE.TorusGeometry(0.32, 0.06, 4, 10), 0xeeeeee, 0, -0.3 + k * 0.2, 0, Math.PI / 2, 0, 0);
  if (type === 'capacete') b.add(new THREE.SphereGeometry(0.42, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0xffffff, 0, -0.05, 0);
}
