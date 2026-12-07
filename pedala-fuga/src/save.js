// Guarda recorde, moedas, compras e preferências no próprio navegador (localStorage).
const KEY = 'pedalafuga.v1';
const DEF = { recorde: 0, moedas: 0, som: true, bike: 'vermelha', roupa: 'amarela', donos: ['vermelha', 'amarela'], partidas: 0 };
function load() {
  try { return { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
  catch { return { ...DEF }; }
}
export const save = load();
export function persist() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* sem espaço/privado */ } }
