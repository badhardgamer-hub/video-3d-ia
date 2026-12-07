// Desenha por código (sem imagens de fora) os grafites dos muros e as placas das estações.
import * as THREE from 'three';

const rnd = (a, b) => a + Math.random() * (b - a);
const FONT = '"Arial Black", "Roboto Black", Impact, "Segoe UI Black", system-ui, sans-serif';

export function makeAtlas() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024;
  const g = c.getContext('2d');
  const words = ['PEDALA', 'FUGA', 'VAI!', 'GIRO', 'RUA', 'ARTE', 'SOL', 'FLUXO'];
  const walls = ['#d9cbb4', '#b8b2a7', '#e3d3c0', '#c9c0b0', '#a9b6b9', '#d7b9a1', '#c2c9b0', '#cdbfae'];
  const pal = [['#ff3d7f', '#ffb800'], ['#00c2ff', '#7c4dff'], ['#59e04a', '#00a86b'], ['#ff7a00', '#ffe14d'],
    ['#ff4b3a', '#ff9ec4'], ['#18d4c8', '#2b6cff'], ['#c34dff', '#ff5fd2'], ['#ffd23f', '#ff6b00']];
  for (let i = 0; i < 8; i++) graffiti(g, (i % 2) * 512, Math.floor(i / 2) * 192, 512, 192, walls[i], words[i], pal[i]);
  const names = ['JACARANDÁ', 'CAJUEIRO', 'MARACUJÁ', 'BEIJA-FLOR'];
  for (let i = 0; i < 4; i++) sign(g, (i % 2) * 512, 768 + Math.floor(i / 2) * 128, 512, 128, names[i]);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return tex;
}

// devolve [u0,v0,u1,v1] de um quadro do atlas
export function atlasUV(kind, i) {
  let x, y, w, h;
  if (kind === 'graf') { x = (i % 2) * 512; y = Math.floor(i / 2) * 192; w = 512; h = 192; }
  else { x = (i % 2) * 512; y = 768 + Math.floor(i / 2) * 128; w = 512; h = 128; }
  const p = 3; x += p; y += p; w -= 2 * p; h -= 2 * p;
  return [x / 1024, 1 - (y + h) / 1024, (x + w) / 1024, 1 - y / 1024];
}

function graffiti(g, x, y, w, h, wall, word, [c1, c2]) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = wall; g.fillRect(x, y, w, h);
  // blocos do muro
  g.globalAlpha = 0.13; g.strokeStyle = '#3a2f25'; g.lineWidth = 2;
  for (let r = 0, yy = y + 24; yy < y + h; yy += 24, r++) {
    g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke();
    for (let xx = x + (r % 2) * 24; xx < x + w; xx += 48) { g.beginPath(); g.moveTo(xx, yy - 24); g.lineTo(xx, yy); g.stroke(); }
  }
  // manchas de fundo
  g.globalAlpha = 0.35; g.fillStyle = c2;
  for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(x + rnd(60, w - 60), y + rnd(50, h - 50), rnd(50, 110), rnd(30, 60), rnd(0, 3), 0, 7); g.fill(); }
  g.globalAlpha = 1;
  // letras
  let fs = 118; g.font = `900 ${fs}px ${FONT}`;
  const mw = g.measureText(word).width; if (mw > w * 0.82) { fs = Math.floor(fs * w * 0.82 / mw); g.font = `900 ${fs}px ${FONT}`; }
  g.translate(x + w / 2, y + h / 2 + 4); g.rotate(rnd(-0.08, 0.08));
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.strokeStyle = '#1a1030'; g.lineWidth = 22; g.strokeText(word, 0, 0);
  const grd = g.createLinearGradient(0, -fs / 2, 0, fs / 2); grd.addColorStop(0, c1); grd.addColorStop(1, c2);
  g.fillStyle = grd; g.fillText(word, 0, 0);
  g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.75)'; g.strokeText(word, -3, -4);
  // escorridos de tinta
  const tw = g.measureText(word).width; g.fillStyle = c2;
  for (let k = 0; k < 5; k++) { const dx = rnd(-tw / 2, tw / 2), len = rnd(12, 40); g.fillRect(dx, fs * 0.3, 6, len); g.beginPath(); g.arc(dx + 3, fs * 0.3 + len, 5, 0, 7); g.fill(); }
  // brilhos
  g.fillStyle = '#fff';
  for (let k = 0; k < 3; k++) star(g, rnd(-w / 2 + 20, w / 2 - 20), rnd(-h / 2 + 15, h / 2 - 15), rnd(8, 16));
  g.restore();
}
function star(g, x, y, r) {
  g.beginPath();
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * 0.3 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  g.closePath(); g.fill();
}
function sign(g, x, y, w, h, name) {
  g.save();
  g.fillStyle = '#ffffff'; g.fillRect(x, y, w, h);
  g.fillStyle = '#1d4fa8'; g.fillRect(x + 6, y + 6, w - 12, h - 12);
  // pictograma de trem
  g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x + 22, y + 26, 64, 66, 12); g.fill();
  g.fillStyle = '#1d4fa8'; g.fillRect(x + 32, y + 36, 44, 22); g.beginPath(); g.arc(x + 38, y + 76, 6, 0, 7); g.arc(x + 70, y + 76, 6, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = `700 24px ${FONT}`; g.fillText('ESTAÇÃO', x + 104, y + 38);
  let fs = 46; g.font = `900 ${fs}px ${FONT}`; const mw = g.measureText(name).width;
  if (mw > w - 130) { fs = Math.floor(fs * (w - 130) / mw); g.font = `900 ${fs}px ${FONT}`; }
  g.fillText(name, x + 104, y + 80);
  g.restore();
}

// texto simples numa textura (ex.: "FISCAL" nas costas do colete)
export function textTexture(text, w, h, bg, fg) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${Math.floor(h * 0.7)}px ${FONT}`;
  g.fillText(text, w / 2, h / 2 + 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
