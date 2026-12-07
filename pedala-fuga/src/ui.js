// Telas do jogo (HTML por cima do 3D): início, placar, pausa, fim de jogo e loja.
import { ICON } from './icons.js';

const T = `
<div id="hud" class="hidden">
  <div class="hud-left">
    <div class="pill score"><small>PONTOS</small><b id="score">0</b></div>
    <div class="pill coins">${ICON.coin}<b id="coins">0</b></div>
    <div id="power" class="power hidden"><span class="pw-ic" id="pwIcon"></span><span class="pw-bar"><i id="pwBar"></i></span></div>
  </div>
  <div class="hud-right">
    <button id="btnPause" class="round" aria-label="Pausar">${ICON.pause}</button>
  </div>
  <div id="toast" class="toast"></div>
  <div id="tuto" class="tuto hidden">
    <div>⇆ Deslize para os lados: trocar de faixa</div>
    <div>⇡ Para cima: pular · ⇣ Para baixo: abaixar</div>
  </div>
</div>

<div id="menu" class="screen">
  <div class="top-right"><button id="btnSom" class="round" aria-label="Som">${ICON.somOn}</button></div>
  <h1 class="logo"><span class="l1">PEDALA</span><span class="l2">FUGA</span></h1>
  <p class="tagline">Fuja do fiscal pedalando pelos trilhos!</p>
  <div class="menu-bottom">
    <div class="stats">
      <div class="pill"><small>RECORDE</small><b id="mRec">0</b></div>
      <div class="pill coins">${ICON.coin}<b id="mCoins">0</b></div>
    </div>
    <button id="btnPlay" class="btn big">JOGAR</button>
    <button id="btnShop" class="btn mid alt">LOJA</button>
    <p class="hint">Celular: deslize o dedo. Computador: setas ou W A S D.</p>
  </div>
</div>

<div id="pause" class="screen dim hidden">
  <div class="panel">
    <h2>PAUSADO</h2>
    <button id="btnResume" class="btn big">CONTINUAR</button>
    <button id="btnSom2" class="btn mid alt"><span id="somTxt">SOM: LIGADO</span></button>
    <button id="btnHome" class="btn mid alt">INÍCIO</button>
  </div>
</div>

<div id="over" class="screen dim hidden">
  <div class="panel">
    <h2 id="overTitle">O FISCAL TE PEGOU!</h2>
    <div id="newRec" class="badge hidden">NOVO RECORDE!</div>
    <div class="rows">
      <div class="row"><span>Pontos</span><b id="oScore">0</b></div>
      <div class="row"><span>Moedas</span><b id="oCoins">0</b></div>
      <div class="row"><span>Distância</span><b id="oDist">0 m</b></div>
      <div class="row"><span>Recorde</span><b id="oRec">0</b></div>
    </div>
    <button id="btnAgain" class="btn big">JOGAR DE NOVO</button>
    <div class="two">
      <button id="btnShop2" class="btn mid alt">LOJA</button>
      <button id="btnHome2" class="btn mid alt">INÍCIO</button>
    </div>
  </div>
</div>

<div id="shop" class="screen hidden">
  <div class="shop-head">
    <button id="btnShopBack" class="btn small alt">‹ VOLTAR</button>
    <div class="pill coins">${ICON.coin}<b id="sCoins">0</b></div>
  </div>
  <div class="shop-panel">
    <div class="tabs"><button id="tabBike" class="tab on">${ICON.bike} BICICLETA</button><button id="tabRoupa" class="tab">${ICON.shirt} ROUPA</button></div>
    <div id="shopGrid" class="grid"></div>
  </div>
</div>
`;

export class UI {
  constructor(root, h) {
    root.innerHTML = T;
    this.$ = id => root.querySelector('#' + id);
    this.h = h; this.last = {};
    const on = (id, fn) => this.$(id).addEventListener('click', e => { e.stopPropagation(); h.click && h.click(); fn(); });
    on('btnPlay', h.play); on('btnAgain', h.play);
    on('btnPause', h.pause); on('btnResume', h.resume);
    on('btnHome', h.home); on('btnHome2', h.home);
    on('btnShop', h.shop); on('btnShop2', h.shop); on('btnShopBack', h.shopBack);
    on('btnSom', h.toggleSound); on('btnSom2', h.toggleSound);
    on('tabBike', () => h.shopTab('bike')); on('tabRoupa', () => h.shopTab('roupa'));
    this.toastT = 0;
  }
  show(name) {
    const vis = { menu: ['menu'], playing: ['hud'], paused: ['hud', 'pause'], dying: ['hud'], over: ['over'], shop: ['shop'] }[name] || [];
    for (const id of ['menu', 'hud', 'pause', 'over', 'shop']) this.$(id).classList.toggle('hidden', !vis.includes(id));
  }
  setText(id, v) { if (this.last[id] !== v) { this.last[id] = v; this.$(id).textContent = v; } }
  hud(score, coins) { this.setText('score', String(score)); this.setText('coins', String(coins)); }
  menuStats(rec, coins) { this.setText('mRec', String(rec)); this.setText('mCoins', String(coins)); }
  power(type, frac, icon) {
    const el = this.$('power');
    if (!type) { el.classList.add('hidden'); this.last.pw = null; return; }
    el.classList.remove('hidden');
    if (this.last.pw !== type) { this.last.pw = type; this.$('pwIcon').innerHTML = icon; el.dataset.type = type; }
    this.$('pwBar').style.transform = `scaleX(${Math.max(0, Math.min(1, frac))})`;
  }
  sound(on, icons) {
    this.$('btnSom').innerHTML = on ? icons.somOn : icons.somOff;
    this.$('somTxt').textContent = on ? 'SOM: LIGADO' : 'SOM: DESLIGADO';
  }
  toast(msg, dur = 2) {
    const el = this.$('toast'); el.textContent = msg; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    clearTimeout(this.toastT); this.toastT = setTimeout(() => el.classList.remove('show'), dur * 1000);
  }
  hideToast() { clearTimeout(this.toastT); this.$('toast').classList.remove('show'); }
  tuto(show) {
    if (show && !this.tutoSet) {
      this.tutoSet = true;
      if (matchMedia('(pointer: fine)').matches && !('ontouchstart' in window))
        this.$('tuto').innerHTML = '<div>← → trocar de faixa</div><div>↑ ou espaço: pular · ↓ abaixar · P: pausar</div>';
    } this.$('tuto').classList.toggle('hidden', !show); }
  over(d) {
    this.$('overTitle').textContent = d.title;
    this.$('oScore').textContent = d.score; this.$('oCoins').textContent = d.coins;
    this.$('oDist').textContent = d.dist + ' m'; this.$('oRec').textContent = d.rec;
    this.$('newRec').classList.toggle('hidden', !d.newRec);
  }
}
