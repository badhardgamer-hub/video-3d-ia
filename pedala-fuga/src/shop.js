// Loja: gastar moedas em cores de bicicleta e roupas. Tudo fica salvo no navegador.
import { ICON } from './icons.js';
import { audio } from './audio.js';

export const BIKES = [
  { id: 'vermelha', name: 'Vermelha', price: 0, color: 0xe63946 },
  { id: 'azul', name: 'Azul', price: 150, color: 0x2f6fdb },
  { id: 'limao', name: 'Verde-limão', price: 250, color: 0x7ed957 },
  { id: 'rosa', name: 'Rosa', price: 400, color: 0xff5fa2 },
  { id: 'preta', name: 'Preta', price: 600, color: 0x2b2b30 },
  { id: 'dourada', name: 'Dourada', price: 1000, color: 0xd9b23c },
];
export const ROUPAS = [
  { id: 'amarela', name: 'Amarela', price: 0, shirt: 0xffd23f, helmet: 0x2b7bd6, pack: 0xff7a00 },
  { id: 'verde', name: 'Verde', price: 200, shirt: 0x1faa59, helmet: 0xffd23f, pack: 0x1d4fa8 },
  { id: 'piscina', name: 'Piscina', price: 300, shirt: 0x29c5f6, helmet: 0xffffff, pack: 0xff4d6d },
  { id: 'neon', name: 'Laranja neon', price: 450, shirt: 0xff7a00, helmet: 0x26262b, pack: 0x2bd9c4 },
  { id: 'roxa', name: 'Roxa', price: 600, shirt: 0x8e44ec, helmet: 0xffd23f, pack: 0x26262b },
  { id: 'vermelha', name: 'Vermelha', price: 800, shirt: 0xe63946, helmet: 0xffffff, pack: 0x1d3557 },
];
const hex = n => '#' + n.toString(16).padStart(6, '0');

export class Shop {
  constructor(cyc, save, persist) { this.cyc = cyc; this.save = save; this.persist = persist; this.cur = 'bike'; }
  mount(ui) {
    this.ui = ui;
    ui.$('shopGrid').addEventListener('click', e => { const it = e.target.closest('.item'); if (it) this.choose(it.dataset.id); });
    this.apply();
  }
  owned(kind, id) { return this.save.donos.includes(kind + ':' + id) || (kind === 'bike' ? id === 'vermelha' : id === 'amarela'); }
  apply() {
    const b = BIKES.find(x => x.id === this.save.bike) || BIKES[0];
    const r = ROUPAS.find(x => x.id === this.save.roupa) || ROUPAS[0];
    this.cyc.setColors({ bike: b.color, shirt: r.shirt, helmet: r.helmet, pack: r.pack });
  }
  tab(t) { this.cur = t; this.render(); }
  choose(id) {
    const kind = this.cur, list = kind === 'bike' ? BIKES : ROUPAS, it = list.find(x => x.id === id);
    if (!it) return;
    if (!this.owned(kind, id)) {
      if (this.save.moedas < it.price) { audio.play('nope'); this.ui.toast(`Faltam ${it.price - this.save.moedas} moedas`); return; }
      this.save.moedas -= it.price; this.save.donos.push(kind + ':' + id); audio.play('buy'); this.ui.toast('Comprado!', 1.2);
    } else audio.play('click');
    if (kind === 'bike') this.save.bike = id; else this.save.roupa = id;
    this.persist(); this.apply(); this.render();
  }
  render() {
    const ui = this.ui, kind = this.cur, list = kind === 'bike' ? BIKES : ROUPAS, sel = kind === 'bike' ? this.save.bike : this.save.roupa;
    ui.$('tabBike').classList.toggle('on', kind === 'bike'); ui.$('tabRoupa').classList.toggle('on', kind === 'roupa');
    ui.$('sCoins').textContent = this.save.moedas;
    ui.$('shopGrid').innerHTML = list.map(it => {
      const own = this.owned(kind, it.id), isSel = sel === it.id;
      const sw = kind === 'bike' ? `background:${hex(it.color)}` : `background:linear-gradient(135deg, ${hex(it.shirt)} 55%, ${hex(it.helmet)} 55% 75%, ${hex(it.pack)} 75%)`;
      const foot = isSel ? '<span class="tag">USANDO</span>' : own ? '<span class="tag">USAR</span>'
        : `<span class="price">${ICON.coin}${it.price}</span>`;
      return `<button class="item${isSel ? ' sel' : ''}${!own && this.save.moedas < it.price ? ' cant' : ''}" data-id="${it.id}"><span class="sw" style="${sw}"></span><span>${it.name}</span>${foot}</button>`;
    }).join('');
  }
}
