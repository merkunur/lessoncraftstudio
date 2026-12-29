/**
 * it.units-amici-checks.js: the cards of the unit check of it1-mat-amici-del-10 (classe prima, October; it-amici, 2026-12-29). Written in Italian for children who hear the question.
 * The mistakes of the notes are the wrong choices: the whole taken as a part (5 and 1 for 5), a pair that makes 9 or 11, the three bricks of the base added up.
 * The engine sets the places of the right answers. The part the teacher watches: rubrics/it.json.
 */
'use strict';
const engine = require('./_unit-checks-engine.js'), F = require('./_it-units-amici-checks-figs.js'), { E, C } = engine.H;
const part = (whole, a, b, n) => E(`In tutto sono ${whole}. Quale numero manca?`, '', n, '', { fig: () => `<div style="zoom:0.86">${F.bondQ(whole, a, b)}</div>` });
const tile = ([a, b]) => [() => F.domino(a, b), `la tessera con ${a} e ${b}`], tiles = (q, ...l) => C(q, null, ...l.map(tile));
const under = (all, seen) => E(`In tutto ci sono ${all} tappi. Quanti sono sotto il bicchiere?`, '', all - seen, '', { fig: () => `<div style="zoom:0.8">${F.cup(seen)}</div>` });
// no + and no = here: both signs are taught in the next unit of the year (form A is even given before this one)
const ten = (n) => E(`Qui ce ne sono ${n}. Quanti ne mancano per arrivare a 10?`, '', 10 - n, '', { fig: () => F.frame10(n) });
const pairs = (...l) => C('Quale coppia fa 10?', null, ...l.map(([a, b]) => [() => F.pair(a, b), `${a} e ${b}`]));
const mid = (rows, n) => E('Quale numero va al posto del punto di domanda?', '', n, '', { fig: () => F.wall(rows) });
const top = (base, n) => E('Quale numero va in cima alla piramide?', '', n, '', { fig: () => F.pyramid(base) });
module.exports = engine({ loc: 'it', name: 'units-amici', units: { 'it1-mat-amici-del-10': {
  'K-414': ['Guarda il disegno. Scrivi il numero o cerchia la tessera giusta.',
    part(6, 5, null, 1), tiles('Quale tessera ha 5 puntini in tutto?', [3, 2], [5, 1], [3, 3]),
    part(6, 4, null, 2), tiles('Quale tessera ha 6 puntini in tutto?', [2, 4], [6, 1], [2, 3])],
  'K-416': ['Guarda il disegno e scrivi il numero che manca.',
    under(8, 6), part(7, null, 3, 4),
    under(8, 5), part(7, null, 2, 5)],
  'G1-106': ['Scrivi il numero o cerchia la coppia giusta.',
    ten(7), pairs([4, 6], [5, 4], [3, 8]),
    ten(6), pairs([2, 8], [3, 6], [7, 4])],
  'G1-266': ['Guarda i mattoni e scrivi il numero che manca.',
    mid([[null, 4], [5, 3, 1]], 8), top([2, 3, 2], 10),
    mid([[6, null], [2, 4, 3]], 7), top([3, 2, 2], 9)],
} }, write: { 'K-638': [['amici-a', 'Dividi 6 tappi in due gruppi. Trova tutti i modi e raccontali.'], ['amici-b', 'Dividi 7 pastelli in due gruppi. Trova tutti i modi e raccontali.']] } });
