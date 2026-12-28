'use strict';
/**
 * The Brazilian Portuguese texts of the reader hubs (scripts/readers/build-hubs.js, TEXT[locale]; 2026-12-28): names of the etapas, chips, meta
 * titles (≤ 60) and descriptions (110 to 160). Teachers type "livrinhos para imprimir", "livrinhos de leitura para imprimir", "textos para
 * alfabetização", "textos com sílabas simples", "leitura 1º ano" (docs/SEO/daily-system-demand/report.pt.md). The books are "livrinhos":
 * "passo a passo" (scope.pt.js) and "com figuras" (LEVELS of gate.pt.js), the words of content/readers/ui.pt.json. Every key word of a chip is
 * readable at its etapa (gate line HUB of gate.pt.js reads this file).
 */
const LEVELS = new Proxy({}, { get: (_, k) => require('../gate.pt.js').LEVELS[k] });
const list = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);
/** in a sentence: «para o 1º e o 2º ano» (a title says «1º e 2º ano») */
const paraAno = ([a, b] = [1, 1]) => (a === b ? `${a}º ano` : `${a}º e o ${b}º ano`);
const ano = ([a, b] = [1, 1]) => (a === b ? `${a}º ano` : `${a}º e ${b}º ano`);
/** per etapa: `skill` stands after "etapa 3: " in titles and headings; `chips` are the new things, one chip each, with a word that shows it */
const V = {
  1: { skill: 'as vogais', chips: ['a', 'e', 'i', 'o', 'u'] },
  2: { skill: 'sílabas com M e L', chips: [['m', 'mala'], ['l', 'lua']] },
  3: { skill: 'sílabas com P e V', chips: [['p', 'pipa'], ['v', 'vovó']] },
  4: { skill: 'sílabas com T e N', chips: [['t', 'tatu'], ['n', 'nome']] },
  5: { skill: 'sílabas com B e S', chips: [['b', 'bola'], ['s', 'sapo']] },
  6: { skill: 'sílabas com D e F', chips: [['d', 'dedo'], ['f', 'fada']] },
  7: { skill: 'sílabas com R', chips: [['r no começo', 'rua'], ['r entre vogais', 'arara']] },
  8: { skill: 'ca, co, cu e ga, go, gu', chips: [['ca', 'cama'], ['co', 'copo'], ['cu', 'cubo'], ['ga', 'gato'], ['go', 'gola'], ['gu', 'figura']] },
  9: { skill: 'sílabas com J, X e Z', chips: [['j', 'jaca'], ['x', 'peixe'], ['z', 'zero']] },
  10: { skill: 'sílabas como sol e mar', chips: [['s no fim da sílaba', 'festa'], ['l no fim', 'sol'], ['r no fim', 'porta'], ['z no fim', 'luz']] },
  11: { skill: 'sons nasais (ão, an, em)', chips: [['ão', 'pão'], ['an', 'manga'], ['em', 'bem'], ['en', 'dente']] },
  12: { skill: 'RR, SS e o S de casa', chips: [['rr', 'carro'], ['ss', 'osso'], ['s', 'casa']] },
  13: { skill: 'H, CH, NH e LH', chips: [['h', 'hora'], ['ch', 'chuva'], ['nh', 'ninho'], ['lh', 'milho']] },
  14: { skill: 'ce, ci, ç e ge, gi', chips: [['ce', 'cedo'], ['ci', 'cidade'], ['ç', 'laço'], ['ge', 'gelo'], ['gi', 'girafa']] },
  15: { skill: 'que, qui e gue, gui', chips: [['que', 'queijo'], ['qui', 'quilo'], ['gue', 'foguete'], ['gui', 'guitarra']] },
  16: { skill: 'sílabas como tra, pla e bre', chips: [['tr', 'trem'], ['br', 'zebra'], ['pl', 'planta'], ['fl', 'flor']] },
  17: { skill: 'X de táxi, K, W, Y e palavras longas', chips: [['x', 'táxi'], ['k', 'kiwi'], ['w', 'show'], ['y', 'Yasmin'], ['sc', 'piscina'], ['palavra longa', 'hipopótamo']] },
};
const of = (st) => { if (!V[st.n]) throw new Error('hub-text/pt.js: no text for etapa ' + st.n); return V[st.n]; };
/** what a nível asks of the child (LEVELS of gate.pt.js) */
const ABOUT = {
  A: 'uma frase curta por página, uma estrutura que se repete e uma figura clara',
  B: 'frases curtas e uma estrutura que muda, muitas vezes na última página',
  C: 'histórias curtas e textos informativos, muitas páginas com duas frases',
  D: 'histórias e textos informativos com duas frases por página e menos ajuda da figura',
  E: 'histórias e textos informativos com duas frases e até treze palavras por página',
  F: 'histórias e textos informativos mais longos, até três frases por página',
  G: 'sete páginas com diálogos, até três frases por página',
  H: 'sete páginas, histórias e textos informativos mais longos',
  I: 'sete páginas com textos mais longos e mais palavras novas',
};
/** the capital print letters of the first etapas and níveis (scope.pt.js caps, LEVELS caps): what a Brazilian 1º ano looks for first */
const CAPS = 'Em letra bastão.';
const fit = (texts, max, min = 0) => texts.find((t) => t.length <= max && t.length >= min) || texts.find((t) => t.length <= max) || texts[texts.length - 1];
const TAILS = ['Cada livrinho se dobra de uma folha e traz perguntas para conversar.', 'Livrinhos de uma folha, com perguntas para conversar.', 'De uma folha, com perguntas.', 'De uma folha.'];
module.exports = {
  setSlug: (n) => `etapa-${n}`,
  levelSlug: (l) => `nivel-${l.toLowerCase()}`,
  skillOf: (st) => ({ skill: of(st).skill, sounds: of(st).skill }),
  checkSkill: false,
  // the Brazilian scope names letters and kinds of syllable, not "spelling:sound" pairs
  soundsOf: (st) => of(st).chips.map((c) => (Array.isArray(c) ? { spelling: c[0], example: c[1] } : { spelling: c })),
  /** [etapa, key word] of every chip, for the gate line HUB */
  keyWords: () => Object.entries(V).flatMap(([n, v]) => v.chips.filter(Array.isArray).map((c) => [Number(n), c[1]])),
  setTitle: (n, sk) => fit([`Livrinhos para imprimir, etapa ${n}: ${sk.skill} | 1º ano`, `Livrinhos para imprimir, etapa ${n}: ${sk.skill}`, `Livrinhos, etapa ${n}: ${sk.skill}`], 60),
  setDescription: (st, sk) => {
    const head = `Textos curtos para alfabetização, ${ano(st.grades)}, etapa ${st.n}: ${sk.skill}.`;
    const hearts = st.heart.length ? [`${st.heart.length === 1 ? 'Palavra frequente' : 'Palavras frequentes'}: ${list(st.heart.map((w) => `“${w}”`))}.`, ''] : [''];
    const caps = st.n <= 9 ? [CAPS, ''] : [''];
    return fit(hearts.flatMap((h) => caps.flatMap((c) => TAILS.map((t) => [head, c, h, t].filter(Boolean).join(' ')))), 160, 110);
  },
  noteLine: /^Novo na etapa \d+: .*?\.(?=\s|$)/,
  levelTitle: (level) => fit([`Livrinhos de leitura para imprimir, nível ${level} | ${ano(LEVELS[level].grades)}`, `Livrinhos de leitura para imprimir, nível ${level}`], 60),
  levelDescription: (level) => fit([`Livrinhos com figuras para imprimir, nível ${level}: ${ABOUT[level]}. Leitura para o ${paraAno(LEVELS[level].grades)}.${LEVELS[level].caps ? ' ' + CAPS : ''}`, ...(LEVELS[level].caps ? [`Livrinhos com figuras, nível ${level}: ${ABOUT[level]}. Leitura para o ${paraAno(LEVELS[level].grades)}. ${CAPS}`] : []), `Livrinhos com figuras para imprimir, nível ${level}: ${ABOUT[level]}. Leitura para o ${paraAno(LEVELS[level].grades)}.`, `Livrinhos com figuras, nível ${level}: ${ABOUT[level]}. Leitura para o ${paraAno(LEVELS[level].grades)}.`], 160, 110),
  notLetter: /[^a-záâãàçéêíóôõú' -]+/g,
  index: {
    metaTitle: 'Livrinhos para imprimir: leitura e alfabetização, 1º ano',
    metaDescription: 'Livrinhos de leitura para imprimir e dobrar: textos curtos com sílabas simples, etapa por etapa, e livrinhos com figuras por nível, com perguntas para conversar.',
  },
};
