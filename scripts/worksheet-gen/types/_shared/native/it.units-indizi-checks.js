/**
 * it.units-indizi-checks.js: the cards of the unit check of it1-rag-indizi (ragionamento, classe prima, February; it-units-math-1, 2026-12-31). Written in Italian for children who hear the question.
 * Wrong choices = the mistakes of the notes: the first road that arrives, only the row looked at, the crossed-out thing taken for the child's own.
 */
'use strict';
const engine = require('./_unit-checks-engine.js'), F = require('./_it-units-math-1-checks-figs.js'), { E, W, C, L } = engine.H;
const A = { gatto: ['animals/cat', 'il gatto'], cane: ['animals/dog', 'il cane'], anatra: ['animals/duck', 'l’anatra'], maiale: ['animals/pig', 'il maiale'], coniglio: ['animals/rabbit', 'il coniglio'], palla: ['toys/ball', 'la palla'], treno: ['vehicles/train', 'il treno'], bambola: ['toys/doll', 'la bambola'], macchinina: ['toys/car', 'la macchinina'], robot: ['toys/robot', 'il robot'], aquilone: ['toys/kite', 'l’aquilone'], mela: ['fruits/apple', 'la mela'], pera: ['fruits/pear', 'la pera'], banana: ['fruits/banana', 'la banana'], limone: ['fruits/lemon', 'il limone'] };
const src = (k) => A[k][0], a = (k) => [() => F.P(src(k), 44), A[k][1]];
const diff = (x, y) => { const n = x.filter((k, i) => k !== y[i]).length; return E('Quante figure sono diverse nella fila di sotto?', '', n, '', { fig: () => F.righe(x.map(src), y.map(src)) }); };
const via = (q, ...l) => L(q, ...l.map((n) => [() => F.strada(n), `la strada di ${n} pezzi`]));
const manca = (g, ...o) => C('Quale figura manca?', () => F.griglia(g.map((k) => (k ? src(k) : null))), ...o.map(a));
const G = (p, q, r, s, hole) => [p, q, r, s, r, s, p, q, q, p, s, r, s, r, q, p].map((x, i) => (i === hole ? null : x));
const chi = (s, q, ...o) => ({ s, ...C(q, null, ...o.map(a)) });
const KEY = 'A 1  E 2  L 3  M 4  S 5', KEY2 = 'A 1  E 2  N 3  P 4  R 5', cod = (k, n, ...o) => W(`Quale parola è ${n}?`, { s: k, big: 1, col: 1 }, ...o);
module.exports = engine({ loc: 'it', name: 'units-indizi', units: { 'it1-rag-indizi': {
  'G1-413': ['Confronta le due file, una figura alla volta. Scrivi quante sono diverse.', diff(['gatto', 'mela', 'palla', 'treno', 'cane', 'pera'], ['gatto', 'mela', 'robot', 'treno', 'cane', 'banana']), diff(['bambola', 'limone', 'anatra', 'palla', 'mela', 'maiale'], ['robot', 'limone', 'coniglio', 'treno', 'mela', 'cane']), diff(['pera', 'treno', 'coniglio', 'mela', 'palla', 'gatto'], ['pera', 'robot', 'coniglio', 'limone', 'palla', 'cane']), diff(['anatra', 'aquilone', 'mela', 'cane', 'treno', 'banana'], ['maiale', 'palla', 'mela', 'gatto', 'robot', 'pera'])],
  'G1-422': ['Conta i pezzi di ogni strada, da un punto all’altro. Cerchia la strada giusta.', via('Quale strada è la più breve?', 7, 9, 11), via('Quale strada ha più pezzi?', 11, 9, 5), via('Quale strada è la più breve?', 5, 7, 9), via('Quale strada ha più pezzi?', 9, 7, 5)],
  'G1-158': ['In ogni fila, colonna e riquadro ci sono tutte e quattro le figure. Cerchia quella che manca.', manca(G('mela', 'palla', 'gatto', 'treno', 6), 'mela', 'palla', 'gatto'), manca(G('cane', 'pera', 'robot', 'anatra', 11), 'robot', 'cane', 'anatra'), manca(G('treno', 'banana', 'cane', 'bambola', 9), 'treno', 'cane', 'bambola'), manca(G('gatto', 'aquilone', 'limone', 'palla', 4), 'limone', 'gatto', 'palla')],
  'G1-349': ['Ascolta gli indizi. Barra con la matita quello che non può essere, poi cerchia.', chi('Omar non ha la palla. Non ha il treno.', 'Che cosa ha Omar?', 'bambola', 'palla', 'treno'), chi('Nadia ha la mela. Leo non ha la pera.', 'Che cosa ha Leo?', 'banana', 'mela', 'pera'), chi('Greta non ha il robot. Non ha l’aquilone.', 'Che cosa ha Greta?', 'macchinina', 'robot', 'aquilone'), chi('Elia ha il gatto. Viola non ha il cane.', 'Che cosa ha Viola?', 'coniglio', 'gatto', 'cane')],
  'G1-540': ['Usa la chiave: ogni numero è una lettera. Cerchia la parola giusta.', cod(KEY, '4 2 3 1', 'MELA', 'MALE', 'LAMA'), cod(KEY, '5 1 3 2', 'SALE', 'SALA', 'MALE'), cod(KEY2, '4 1 3 2', 'PANE', 'PENA', 'PERA'), cod(KEY2, '5 1 3 1', 'RANA', 'RAPA', 'RENA')],
} } });
