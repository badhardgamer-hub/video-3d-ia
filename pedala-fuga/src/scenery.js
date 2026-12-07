// Cenário da cidade em blocos de 40 m: muro grafitado, estação, feira e avenida. Cada bloco vira 1-2 malhas só.
import * as THREE from 'three';
import { Builder, matVC } from './geo.js';
import { atlasUV } from './textures.js';
import { bus, BUS_COLORS } from './shapes.js';
import { SEG_LEN, LANES } from './config.js';

export const THEMES = ['muro', 'estacao', 'feira', 'avenida'];
const rnd = (a, b) => a + Math.random() * (b - a), ri = (a, b) => Math.floor(rnd(a, b + 1)), pick = a => a[Math.floor(Math.random() * a.length)];
const FACADES = [0xf4a259, 0x5b8e7d, 0xbc4b51, 0x8cb369, 0xf4e285, 0x6a8eae, 0xe07a5f, 0x81b29a, 0xf2cc8f, 0xc98bb9, 0x7fc8f8, 0xffb4a2];
const SKINS = [0x8d5524, 0xc68642, 0xe0ac69, 0xf1c27d, 0x5c3a21];
const CLOTHES = [0xe63946, 0x2a9d8f, 0xf4a261, 0x457b9d, 0xffd166, 0x9b5de5, 0x06d6a0, 0xef476f, 0x1d3557];

function texPlane(t, w, h, uv, x, y, z, ry) {
  const g = new THREE.PlaneGeometry(w, h); const a = g.attributes.uv;
  for (let i = 0; i < a.count; i++) a.setXY(i, uv[0] + a.getX(i) * (uv[2] - uv[0]), uv[1] + a.getY(i) * (uv[3] - uv[1]));
  t.add(g, 0, x, y, z, 0, ry, 0);
}

function track(b, L) {
  b.box(7.8, 0.12, L, 0x8d8273, 0, -0.12, -L / 2);
  for (const x of LANES) {
    for (let z = -0.6; z > -L; z -= 1.25) b.box(1.6, 0.07, 0.28, 0x6e4c33, x, 0, z);
    for (const s of [-1, 1]) b.box(0.09, 0.1, L, 0xa7aeb6, x + s * 0.55, 0.05, -L / 2);
  }
}

function building(b, x, z, w, d, h, side) {
  const col = pick(FACADES);
  b.box(w, h, d, col, x, 0, z);
  const fx = x - side * (w / 2 + 0.03);           // fachada virada para os trilhos
  for (let y = 2.0; y < h - 1.2; y += 2.6) b.box(0.06, 1.1, d * 0.8, 0x2b3550, fx, y, z);
  b.box(w + 0.3, 0.35, d + 0.3, 0xe9e2d0, x, h, z);
  if (Math.random() < 0.6) { // caixa d'água azul no telhado
    b.add(new THREE.CylinderGeometry(0.8, 0.8, 1.2, 10), 0x2d6cdf, x + rnd(-1, 1), h + 0.95, z + rnd(-1, 1));
    b.add(new THREE.CylinderGeometry(0.85, 0.85, 0.15, 10), 0x2459bd, x, h + 1.6, z);
  }
  if (Math.random() < 0.5) b.box(0.08, 2.2, 0.08, 0x555555, x - 1, h, z + 1);
}

function cityBack(b, L, minX, maxX) {
  for (const side of [-1, 1]) {
    let z = -rnd(0, 3);
    while (z > -L) {
      const d = rnd(6, 10), w = rnd(6, 10), h = rnd(7, 22);
      building(b, side * (minX + w / 2 + rnd(0, maxX - minX)), z - d / 2, w, d, h, side);
      z -= d + rnd(0.5, 2.5);
    }
  }
}

function person(b, x, y, z) {
  const skin = pick(SKINS), cl = pick(CLOTHES);
  b.add(new THREE.CylinderGeometry(0.12, 0.13, 0.75, 6), 0x2b2d42, x, y + 0.38, z);
  b.add(new THREE.CylinderGeometry(0.2, 0.17, 0.62, 6), cl, x, y + 1.05, z);
  b.add(new THREE.IcosahedronGeometry(0.16, 0), skin, x, y + 1.55, z);
  if (Math.random() < 0.5) b.add(new THREE.IcosahedronGeometry(0.17, 0), pick([0x1b1b1b, 0x3d2b1f, 0x6b4423]), x, y + 1.62, z + 0.03, 0, 0, 0, 1, 0.7, 1);
}

function powerLines(b, L, x) {
  for (const side of [-1, 1]) {
    for (let z = -5; z > -L; z -= 20) {
      b.box(0.22, 8.5, 0.22, 0x7a6a58, side * x, 0, z);
      b.box(1.8, 0.14, 0.14, 0x5d5045, side * x, 7.8, z);
    }
    for (const dx of [-0.7, 0, 0.7]) b.box(0.03, 0.03, L, 0x1e1e1e, side * x + dx, 7.95, -L / 2);
  }
}

function themeMuro(b, t, L) {
  for (const side of [-1, 1]) {
    b.box(10, 0.1, L, 0x9c9488, side * 8.8, -0.1, -L / 2);
    b.box(0.4, 3.4, L, 0xcfc4b3, side * 4.6, 0, -L / 2);
    b.box(0.55, 0.15, L, 0x8f857a, side * 4.6, 3.4, -L / 2);
    for (let k = 0; k < 4; k++) {
      if (Math.random() < 0.2) continue;
      texPlane(t, 8, 3, atlasUV('graf', ri(0, 7)), side * 4.38, 1.75, -5 - k * 10 + rnd(-0.6, 0.6), side < 0 ? Math.PI / 2 : -Math.PI / 2);
    }
  }
  cityBack(b, L, 6.5, 9);
  powerLines(b, L, 4.15);
}

function themeEstacao(b, t, L) {
  const nameIdx = ri(0, 3);
  for (const side of [-1, 1]) {
    b.box(4.6, 1.0, L, 0xb9b3a8, side * 6.2, 0, -L / 2);
    b.box(0.35, 0.02, L, 0xffd21f, side * 4.25, 1.0, -L / 2);
    b.box(0.08, 0.9, L, 0x6f6a62, side * 3.92, 0.05, -L / 2);
    for (let z = -4; z > -L; z -= 8) b.box(0.35, 3.8, 0.35, 0x4f6d8f, side * 6.3, 1.0, z);
    b.box(5.8, 0.25, L, 0xe8e2d6, side * 6.5, 4.8, -L / 2);
    b.box(0.25, 0.45, L, 0xd94a3d, side * 3.65, 4.6, -L / 2);
    b.box(0.4, 4.2, L, 0xd8cfc0, side * 8.8, 1.0, -L / 2);
    for (let z = -10; z > -L; z -= 20) texPlane(t, 5, 1.25, atlasUV('sign', nameIdx), side * 8.58, 3.0, z, side < 0 ? Math.PI / 2 : -Math.PI / 2);
    texPlane(t, 3.2, 0.8, atlasUV('sign', nameIdx), side * 6.0, 3.8, -20, 0);
    b.box(0.06, 0.6, 0.06, 0x555, side * 5.0, 4.2, -20); b.box(0.06, 0.6, 0.06, 0x555, side * 7.0, 4.2, -20);
    for (let z = -6; z > -L; z -= 11) { b.box(1.6, 0.45, 0.5, 0x2f8f5b, side * 7.8, 1.0, z); b.box(1.6, 0.5, 0.08, 0x2f8f5b, side * 7.8, 1.45, z - 0.22); }
    for (let k = 0; k < 4; k++) person(b, side * rnd(5.0, 7.8), 1.0, -rnd(2, L - 2));
  }
  cityBack(b, L, 10, 12);
}

function stall(b, x, z, side) {
  b.box(2.2, 0.9, 3.0, 0x8b5a2b, x, 0, z);
  const fruits = [0xff8c00, 0xe53935, 0x7cb342, 0xffd600, 0x8e24aa];
  for (let k = 0; k < 4; k++) {
    const zz = z - 1.1 + k * 0.73, fc = pick(fruits);
    b.box(0.9, 0.25, 0.6, 0xc49a6c, x, 0.9, zz);
    for (let f = 0; f < 3; f++) b.add(new THREE.IcosahedronGeometry(0.13, 0), fc, x + rnd(-0.3, 0.3), 1.2, zz + rnd(-0.18, 0.18));
  }
  for (const dx of [-1, 1]) for (const dz of [-1, 1]) b.box(0.07, 2.6, 0.07, 0x666, x + dx * 1.05, 0, z + dz * 1.45);
  const cA = pick([0xe53935, 0x1e88e5, 0x43a047, 0xfdd835, 0xff7043]);
  for (let k = 0; k < 5; k++) b.boxC(2.6, 0.08, 0.66, k % 2 ? 0xffffff : cA, x, 2.72, z - 1.32 + k * 0.66, 0, 0, side * 0.18);
  person(b, x + side * 1.6, 0, z + rnd(-1, 1));
}

function themeFeira(b, t, L) {
  for (const side of [-1, 1]) {
    b.box(11, 0.15, L, 0xc8b89a, side * 9.3, -0.1, -L / 2);
    b.box(0.3, 0.25, L, 0x9a9184, side * 3.95, -0.1, -L / 2);
    for (let z = -4; z > -L; z -= 6.8) stall(b, side * 5.8, z, side);
    for (let k = 0; k < 3; k++) person(b, side * rnd(4.4, 4.8), 0, -rnd(2, L - 2));
    let z = -rnd(0, 2);
    while (z > -L) { // casinhas coloridas
      const d = rnd(5, 7), w = rnd(5, 7), h = rnd(3.5, 7);
      building(b, side * (9 + w / 2), z - d / 2, w, d, h, side);
      z -= d + 0.3;
    }
  }
  // bandeirinhas cruzando os trilhos
  const cols = [0xe53935, 0xfdd835, 0x1e88e5, 0x43a047, 0xff7043, 0x8e24aa];
  for (const zl of [-12, -32]) {
    b.box(9.5, 0.03, 0.03, 0x333333, 0, 7.6, zl);
    for (let x = -4.5, k = 0; x <= 4.5; x += 0.55, k++) b.add(new THREE.ConeGeometry(0.2, 0.4, 3), cols[k % cols.length], x, 7.38, zl, Math.PI, 0, 0);
  }
}

function palm(b, x, z) {
  let px = x, py = 0; const lean = rnd(-0.15, 0.15);
  for (let k = 0; k < 5; k++) { b.add(new THREE.CylinderGeometry(0.2 - k * 0.02, 0.24 - k * 0.02, 1.5, 6), 0x8d6e4c, px, py + 0.75, z, 0, 0, lean); px -= lean * 1.5; py += 1.45; }
  for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; b.boxC(0.5, 0.06, 2.6, 0x2e9e4f, px + Math.sin(a) * 1.1, py - 0.25, z + Math.cos(a) * 1.1, 0.35, a, 0); }
  b.add(new THREE.IcosahedronGeometry(0.3, 0), 0x6d4c2f, px, py, z);
}

function themeAvenida(b, t, L) {
  for (const side of [-1, 1]) {
    b.box(7, 0.1, L, 0x4a4d52, side * 7.3, -0.12, -L / 2);
    for (let z = -2; z > -L; z -= 5) b.box(0.15, 0.02, 2.4, 0xffffff, side * 7.3, -0.02, z);
    b.box(4, 0.25, L, 0xcbbfa8, side * 12.8, -0.1, -L / 2);
    for (let z = -1; z > -L; z -= 2.5) b.box(0.08, 0.9, 0.08, 0x9aa0a6, side * 3.95, 0, z);
    b.box(0.06, 0.06, L, 0x9aa0a6, side * 3.95, 0.85, -L / 2);
    for (let z = -6; z > -L; z -= 12) palm(b, side * 12.5, z);
    for (let z = -12; z > -L; z -= 20) {
      b.box(0.16, 6.2, 0.16, 0x555b63, side * 4.3, 0, z);
      b.box(1.4, 0.12, 0.12, 0x555b63, side * 3.7, 6.1, z);
      b.box(0.5, 0.15, 0.3, 0xfff4c2, side * 3.15, 5.98, z);
    }
    if (Math.random() < 0.7) bus(b, pick(BUS_COLORS), side * (7.3 + rnd(-0.5, 0.5)), -rnd(5, 28));
  }
  cityBack(b, L, 15, 18);
}

export function buildSegment(theme, texMat) {
  const b = new Builder(), t = new Builder({ uv: true }), L = SEG_LEN;
  track(b, L);
  if (theme === 'muro') themeMuro(b, t, L);
  else if (theme === 'estacao') themeEstacao(b, t, L);
  else if (theme === 'feira') themeFeira(b, t, L);
  else themeAvenida(b, t, L);
  const g = new THREE.Group();
  const m1 = new THREE.Mesh(b.build(), matVC); m1.receiveShadow = true; g.add(m1);
  if (t.parts.length) { const m2 = new THREE.Mesh(t.build(), texMat); m2.receiveShadow = true; g.add(m2); }
  return g;
}

export function makeSky() {
  const grp = new THREE.Group();
  const geo = new THREE.SphereGeometry(400, 24, 14);
  const top = new THREE.Color(0x2f8cff), hor = new THREE.Color(0xd6eefc), c = new THREE.Color();
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) / 400; c.copy(hor); if (y > 0) c.lerp(top, Math.pow(y, 0.55));
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const sky = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  grp.add(sky);
  const sun = new THREE.Mesh(new THREE.CircleGeometry(16, 24), new THREE.MeshBasicMaterial({ color: 0xfff6d0, fog: false, depthWrite: false }));
  sun.position.set(140, 150, -290); sun.lookAt(0, 0, 0); grp.add(sun);
  const cb = new Builder();
  for (let k = 0; k < 9; k++) {
    const cx = rnd(-260, 260), cy = rnd(70, 140), cz = rnd(-330, -220);
    for (let p = 0; p < 5; p++) cb.add(new THREE.IcosahedronGeometry(rnd(10, 18), 0), 0xffffff, cx + rnd(-22, 22), cy + rnd(-4, 6), cz + rnd(-8, 8), 0, 0, 0, 1, 0.6, 1);
  }
  grp.add(new THREE.Mesh(cb.build(), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, transparent: true, opacity: 0.92, depthWrite: false })));
  grp.renderOrder = -10; grp.traverse(o => { o.renderOrder = -10; o.frustumCulled = false; });
  return grp;
}
