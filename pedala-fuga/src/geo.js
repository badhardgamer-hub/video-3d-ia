// Ferramentas para montar modelos low-poly juntando várias formas em uma só malha (mais rápido no celular).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const matVC = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
const _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color(), _d = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

function prep(geo, keepUV) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && !(keepUV && k === 'uv')) g.deleteAttribute(k);
  return g;
}

export class Builder {
  constructor(opts = {}) { this.parts = []; this.uv = !!opts.uv; }
  addM(geo, color, matrix) {
    const g = prep(geo, this.uv); g.applyMatrix4(matrix);
    if (!this.uv) {
      _c.set(color); const n = g.attributes.position.count, a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { a[i * 3] = _c.r; a[i * 3 + 1] = _c.g; a[i * 3 + 2] = _c.b; }
      g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    }
    this.parts.push(g); return this;
  }
  add(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    _e.set(rx, ry, rz); _q.setFromEuler(_e); _m.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz));
    return this.addM(geo, color, _m);
  }
  // caixa com a base na altura y
  box(w, h, d, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { return this.add(new THREE.BoxGeometry(w, h, d), color, x, y + h / 2, z, rx, ry, rz); }
  // caixa centralizada
  boxC(w, h, d, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { return this.add(new THREE.BoxGeometry(w, h, d), color, x, y, z, rx, ry, rz); }
  // tubo entre dois pontos
  tube(a, b, r, color, seg = 6) {
    _d.subVectors(b, a); const len = _d.length(); _q.setFromUnitVectors(UP, _d.normalize());
    _p.addVectors(a, b).multiplyScalar(0.5); _m.compose(_p, _q, _s.set(r, len, r));
    return this.addM(new THREE.CylinderGeometry(1, 1, 1, seg), color, _m);
  }
  build() { const g = mergeGeometries(this.parts, false); this.parts = []; g.computeBoundingSphere(); return g; }
}

// cunha (rampa): base no chão, sobe de z=0 até z=-len
export function wedge(w, h, len) {
  const x0 = -w / 2, x1 = w / 2;
  const A = [x0, 0, 0], B = [x1, 0, 0], C = [x0, 0, -len], D = [x1, 0, -len], E = [x0, h, -len], F = [x1, h, -len];
  const tris = [A, B, F, A, F, E, A, C, D, A, D, B, C, E, F, C, F, D, A, E, C, B, D, F];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(tris.flat()), 3));
  g.computeVertexNormals(); return g;
}

export function shade(hex, f) { const c = new THREE.Color(hex); c.multiplyScalar(f); return c.getHex(); }
