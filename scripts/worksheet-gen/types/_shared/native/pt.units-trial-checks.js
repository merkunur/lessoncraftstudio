/**
 * pt.units-trial-checks.js: the cards of the unit checks of pt1-mat-amigos-do-10 (1º ano, March) and pt1-mat-medidas (October); pt-trial, 2026-12-30. Written in Brazilian Portuguese for
 * children who hear the question. The mistakes of the notes are the wrong choices: a pair that makes 9 or 11, the known part taken for the answer, the high pan taken for the heavier one,
 * the tall jug taken for the one that holds more, gaps that nobody minds. No card stands with the same numbers on a sheet of its unit.
 * The engine sets the places of the right answers. The parts the teacher watches: rubrics/pt.json.
 */
'use strict';
const engine = require('./_unit-checks-engine.js'), F = require('./_pt-units-trial-checks-figs.js'), { E, W, FAST, C, L } = engine.H;
// --- amigos do 10. No + and no = here: both signs are taught in the next unit of the year
const part = (whole, a, b, n) => E(`São ${whole} ao todo. Que número falta?`, '', n, '', { fig: () => `<div style="zoom:0.86">${F.bondQ(whole, a, b)}</div>` });
const tile = ([a, b]) => [() => F.domino(a, b), `a peça com ${a} e ${b}`], tiles = (q, ...l) => C(q, null, ...l.map(tile));
const under = (all, seen) => E(`São ${all} tampinhas ao todo. Quantas estão embaixo do copo?`, '', all - seen, '', { fig: () => `<div style="zoom:0.8">${F.cup(seen)}</div>` });
const ten = (n) => E(`Aqui há ${n} bolinhas. Quantas faltam para chegar a 10?`, '', 10 - n, '', { fig: () => F.frame10(n) });
const pairs = (...l) => C('Qual par forma 10?', null, ...l.map(([a, b]) => [() => F.pair(a, b), `${a} e ${b}`]));
const mid = (rows, n) => E('Que número entra no lugar do ponto de interrogação?', '', n, '', { fig: () => F.wall(rows) });
const top = (base, n) => E('Que número fica no topo da pirâmide?', '', n, '', { fig: () => F.pyramid(base) });
// --- medidas
const pic = (p, c, px = 44) => [() => F.P(p, px), c];
const cabe = (what, g, m, right) => FAST(`A marca mostra a largura ${what}. Cabe entre as paredes?`, { fig: () => F.vao(g, m) }, right, ['Sobra espaço.', 'Cabe certinho.', 'Não cabe.']);
const longer = (a, b) => L('Embaixo de cada fita há uma tira com o comprimento dela. Qual fita é mais comprida?', ...[a, b].map(([len, span, n, c]) => [() => F.fita(len, span, n), c]));
const good = [(k) => () => F.measured(k, 'oikein'), 'quadradinhos de uma ponta à outra, sem espaço'], gaps = [(k) => () => F.measured(k, 'raot'), 'quadradinhos com espaços no meio'], late = [(k) => () => F.measured(k, 'alku'), 'quadradinhos que começam depois da ponta'];
const which = (q, k, ...l) => L(q, ...l.map(([f, c]) => [f(k), c]));
const count = (q, k, n) => E(q, '', n, 'quadradinhos', { fig: () => F.frame(F.ruler(k, n)) });
const pans = (q, a, b, down, right, wrong) => C(q, () => F.scale(a, b, down), pic(...right), pic(...wrong));
const says = (what, a, b, down, ...o) => W(`${what} estão na balança. O que ela mostra?`, { col: 1, fig: () => F.scale(a, b, down) }, ...o);
const holds = (low, tall) => L('Em qual vasilha cabe mais água?', [() => F.vasilha('baixa', low), `a vasilha baixa: ${low} copos`], [() => F.vasilha('alta', tall), `a vasilha alta: ${tall} copos`]);
module.exports = engine({ loc: 'pt', name: 'units-trial', units: { 'pt1-mat-amigos-do-10': {
  'K-416': ['Olhe o desenho. Escreva o número ou circule a peça certa.',
    part(7, 5, null, 2), tiles('Qual peça de dominó tem 8 pontos ao todo?', [5, 3], [6, 3], [3, 4]),
    part(8, null, 3, 5), tiles('Qual peça de dominó tem 7 pontos ao todo?', [2, 5], [6, 2], [3, 3])],
  'K-457': ['Conte o que você vê e escreva quantas estão escondidas.',
    under(9, 5), under(7, 4),
    under(8, 4), under(9, 6)],
  'G1-106': ['Escreva o número ou circule o par certo.',
    ten(4), pairs([1, 9], [7, 2], [6, 5]),
    ten(3), pairs([4, 6], [8, 1], [3, 8])],
  'G1-266': ['Olhe os tijolos e escreva o número que falta.',
    mid([[null, 4], [4, 3, 1]], 7), top([4, 2, 2], 10),
    mid([[5, null], [2, 3, 5]], 8), top([5, 1, 2], 9)],
}, 'pt1-mat-medidas': {
  'K-164': ['Olhe as tiras de papel. Elas ajudam a comparar. Circule a resposta certa.',
    cabe('do sofá', 120, 152, 'Não cabe.'), longer([208, 128, 6, 'a fita com muitas ondas'], [166, 156, 2, 'a fita quase reta']),
    cabe('da cômoda', 150, 112, 'Sobra espaço.'), longer([196, 118, 6, 'a fita ondulada'], [158, 150, 2, 'a fita quase reta'])],
  'G1-574': ['Olhe bem os quadradinhos. Circule a medida bem feita ou escreva o número.',
    which('Qual cachecol foi bem medido?', 'huivi', good, gaps, late), count('Quantos quadradinhos mede o lápis?', 'kyna', 9),
    which('Qual lápis foi bem medido?', 'kyna', good, late, gaps), count('Quantos quadradinhos mede o cachecol?', 'huivi', 8)],
  'G1-911': ['Olhe a balança e circule a resposta certa.',
    pans('O que é mais leve, o balão ou a maçã?', 'toys/balloon', 'fruits/apple', -1, ['toys/balloon', 'o balão'], ['fruits/apple', 'a maçã']),
    says('A laranja e a banana', 'fruits/orange', 'fruits/banana', 0, 'As duas pesam o mesmo.', 'A laranja é mais pesada.', 'A banana é mais pesada.'),
    pans('O que é mais leve, o martelo ou o chapéu?', 'tools/hammer', 'clothing/hat', 1, ['clothing/hat', 'o chapéu'], ['tools/hammer', 'o martelo']),
    says('A luva e a meia', 'clothing/glove', 'accessories/sock', 0, 'As duas pesam o mesmo.', 'A luva é mais pesada.', 'A meia é mais pesada.')],
  'K-885': ['Imagine tudo cheio de água. Circule onde cabe mais.',
    C('Onde cabe mais água?', null, pic('around the house/bathtub', 'a banheira'), pic('kitchen tools/glass', 'o copo'), pic('beach/bucket', 'o balde')), holds(8, 6),
    C('Onde cabe mais água?', null, pic('around the house/sink', 'a pia'), pic('kitchen tools/spoon', 'a colher'), pic('kitchen tools/cup', 'a xícara')), holds(9, 7)],
} }, write: {
  'K-638': [['amigos-a', 'Separe 6 tampinhas em dois grupos. Ache todos os jeitos.'], ['amigos-b', 'Separe 7 lápis de cor em dois grupos. Ache todos os jeitos.']],
  'G1-675': [['medidas-a', 'Meça a carteira com palmos e a largura da porta com pés.'], ['medidas-b', 'Meça a mesa do professor com palmos e a largura do armário com pés.']],
} });
