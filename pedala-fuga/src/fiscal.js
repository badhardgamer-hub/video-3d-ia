// O fiscal da estação que corre atrás do ciclista (colete amarelo, boné e "FISCAL" nas costas).
import * as THREE from 'three';
import { textTexture } from './textures.js';

export class Fiscal {
  constructor() {
    const lam = c => new THREE.MeshLambertMaterial({ color: c, flatShading: true });
    const navy = lam(0x1f2d55), vest = lam(0xffd400), skin = lam(0x8d5524), black = lam(0x141414), silver = lam(0xd9d9d9);
    const box = (w, h, d, m, x, y, z, parent) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = true; parent.add(o); return o; };
    this.root = new THREE.Group();
    this.body = new THREE.Group(); this.root.add(this.body);
    this.legs = []; this.knees = [];
    for (const s of [-1, 1]) {
      const hip = new THREE.Group(); hip.position.set(s * 0.13, 0.95, 0); this.body.add(hip);
      box(0.17, 0.46, 0.18, navy, 0, -0.23, 0, hip);
      const knee = new THREE.Group(); knee.position.y = -0.46; hip.add(knee);
      box(0.15, 0.45, 0.16, navy, 0, -0.22, 0, knee);
      box(0.17, 0.1, 0.28, black, 0, -0.46, -0.05, knee);
      this.legs.push(hip); this.knees.push(knee);
    }
    box(0.5, 0.62, 0.3, navy, 0, 1.28, 0, this.body);
    box(0.53, 0.42, 0.33, vest, 0, 1.22, 0, this.body);
    box(0.54, 0.05, 0.34, silver, 0, 1.08, 0, this.body);
    box(0.54, 0.05, 0.34, silver, 0, 1.4, 0, this.body);
    const label = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.13), new THREE.MeshBasicMaterial({ map: textTexture('FISCAL', 256, 80, '#ffd400', '#1f2d55') }));
    label.position.set(0, 1.25, 0.172); this.body.add(label);
    const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16, 1), skin); head.position.y = 1.76; head.castShadow = true; this.body.add(head);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 10), navy); cap.position.y = 1.88; this.body.add(cap);
    box(0.24, 0.03, 0.15, navy, 0, 1.84, -0.18, this.body);
    this.arms = [];
    for (const s of [-1, 1]) {
      const sh = new THREE.Group(); sh.position.set(s * 0.31, 1.52, 0); this.body.add(sh);
      box(0.13, 0.55, 0.14, navy, 0, -0.27, 0, sh);
      const hand = new THREE.Mesh(new THREE.IcosahedronGeometry(0.065, 0), skin); hand.position.y = -0.58; sh.add(hand);
      this.arms.push(sh);
    }
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.45, 16), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.03; this.root.add(shadow);
    this.ph = 0;
  }
  update(dt, speed, t) {
    this.ph += dt * Math.max(5, speed * 0.75);
    const s = Math.sin(this.ph);
    this.legs[0].rotation.x = s * 0.9; this.legs[1].rotation.x = -s * 0.9;
    this.knees[0].rotation.x = -Math.max(0, Math.sin(this.ph - 1)) * 1.3;
    this.knees[1].rotation.x = -Math.max(0, -Math.sin(this.ph - 1)) * 1.3;
    this.arms[0].rotation.x = -s * 0.8;
    this.arms[1].rotation.x = 2.7 + Math.sin(t * 16) * 0.2;   // braço levantado: "Ei, para aí!"
    this.body.position.y = Math.abs(Math.cos(this.ph)) * 0.07;
    this.body.rotation.x = -0.12;
  }
}
