// Partículas (brilho das moedas, poeira da batida, fogo do Turbo) em uma única malha reaproveitada.
import * as THREE from 'three';

export class Particles {
  constructor(scene, max = 260) {
    this.mesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.1, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }), max);
    this.mesh.frustumCulled = false; this.mesh.count = 0; scene.add(this.mesh);
    this.max = max; this.list = []; this.c = new THREE.Color();
    this.m = new THREE.Matrix4(); this.p = new THREE.Vector3(); this.q = new THREE.Quaternion(); this.s = new THREE.Vector3(); this.e = new THREE.Euler();
    this.mesh.setColorAt(0, this.c.set(0xffffff));
  }
  add(x, y, z, vx, vy, vz, life, size, color, grav = 0) {
    if (this.list.length >= this.max) this.list.shift();
    this.list.push({ x, y, z, vx, vy, vz, life, max: life, size, color, grav, rot: Math.random() * 6 });
  }
  sparkle(x, y, z) {
    for (let i = 0; i < 7; i++) {
      const a = Math.random() * Math.PI * 2;
      this.add(x, y, z, Math.cos(a) * 2.5, 2 + Math.random() * 3, Math.sin(a) * 2.5 - 4, 0.45, 1.3, i % 2 ? 0xffe14d : 0xffffff, 6);
    }
  }
  burst(x, y, z, color, n = 14) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 4;
      this.add(x, y, z, Math.cos(a) * sp, Math.random() * 5 + 1, Math.sin(a) * sp, 0.7, 1.8, i % 3 ? color : 0xffffff, 9);
    }
  }
  trail(x, y, z) {
    this.add(x, y, z, (Math.random() - 0.5) * 0.8, Math.random() * 0.8, 8 + Math.random() * 4, 0.35, 1.6, Math.random() < 0.5 ? 0xff7a00 : 0xffd23f, -2);
  }
  clear() { this.list.length = 0; this.mesh.count = 0; }
  update(dt) {
    const L = this.list;
    for (let i = L.length - 1; i >= 0; i--) {
      const p = L[i]; p.life -= dt;
      if (p.life <= 0) { L.splice(i, 1); continue; }
      p.vy -= p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.rot += dt * 8;
    }
    for (let i = 0; i < L.length; i++) {
      const p = L[i], k = p.size * Math.max(0.15, p.life / p.max);
      this.e.set(p.rot, p.rot * 0.7, 0); this.q.setFromEuler(this.e);
      this.m.compose(this.p.set(p.x, p.y, p.z), this.q, this.s.set(k, k, k));
      this.mesh.setMatrixAt(i, this.m); this.mesh.setColorAt(i, this.c.set(p.color));
    }
    this.mesh.count = L.length;
    this.mesh.instanceMatrix.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}
