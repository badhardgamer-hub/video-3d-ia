// Controles: deslizar o dedo no celular, setas/WASD no computador.
export function setupInput(el, h) {
  let sx = 0, sy = 0, active = false, fired = false, id = null;
  el.addEventListener('pointerdown', e => {
    if (e.target.closest('button, .panel, .screen.blocking')) return;
    active = true; fired = false; sx = e.clientX; sy = e.clientY; id = e.pointerId;
  });
  el.addEventListener('pointermove', e => {
    if (!active || fired || e.pointerId !== id) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    const th = Math.max(22, Math.min(innerWidth, innerHeight) * 0.045);
    if (Math.abs(dx) < th && Math.abs(dy) < th) return;
    fired = true;
    if (Math.abs(dx) > Math.abs(dy)) (dx > 0 ? h.right : h.left)();
    else (dy > 0 ? h.down : h.up)();
  });
  const end = () => { active = false; };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    const map = { arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right', arrowup: 'up', w: 'up', ' ': 'up', arrowdown: 'down', s: 'down', p: 'pause', escape: 'pause', enter: 'enter' };
    const act = map[k]; if (!act) return;
    e.preventDefault(); if (e.repeat) return;
    h[act] && h[act]();
  });
}
