'use strict';
/**
 * The Italian texts of the reader hubs (scripts/readers/build-hubs.js, TEXT[locale]; 2026-12-28): names of the tappe, chips, meta titles
 * (≤ 60) and descriptions (110 to 160). Teachers type "letture classe prima", "letture stampato maiuscolo", "libretti da stampare",
 * "mini libri" (docs/SEO/daily-system-demand/report.it.md). The books are "libretti": "tappa per tappa" (scope.it.js) and "con le figure"
 * (LEVELS of gate.it.js), the words of content/readers/ui.it.json. Tappe 2 to 7 and livelli A and B are printed in stampato maiuscolo.
 */
const LEVELS = new Proxy({}, { get: (_, k) => require('../gate.it.js').LEVELS[k] });
const list = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);
const NAMES = { 1: 'prima', 2: 'seconda', 3: 'terza' };
const perLa = ([a, b] = [1, 1]) => (a === b ? `per la classe ${NAMES[a]}` : `per le classi ${NAMES[a]} e ${NAMES[b]}`);
const short = ([a, b] = [1, 1]) => (a === b ? `classe ${NAMES[a]}` : `classi ${NAMES[a]} e ${NAMES[b]}`);
/** per tappa: `skill` stands after "tappa 3: " in titles and headings; `chips` are the new things, one chip each, with a word that shows it */
const V = {
  1: { skill: 'le vocali', chips: ['a', 'e', 'i', 'o', 'u'] },
  2: { skill: 'sillabe con M e L', chips: [['m', 'mela'], ['l', 'luna']] },
  3: { skill: 'sillabe con S e N', chips: [['s', 'sole'], ['n', 'naso']] },
  4: { skill: 'sillabe con R e V', chips: [['r', 'rana'], ['v', 'vaso']] },
  5: { skill: 'sillabe con P e T', chips: [['p', 'pane'], ['t', 'topo']] },
  6: { skill: 'sillabe con F e D', chips: [['f', 'fata'], ['d', 'dado']] },
  7: { skill: 'sillabe con B e Z', chips: [['b', 'banana'], ['z', 'zaino']] },
  8: { skill: 'sillabe chiuse', chips: [['sillaba chiusa', 'orso']] },
  9: { skill: 'ca, chi e ga, ghi', chips: [['ca', 'casa'], ['chi', 'chiave'], ['ga', 'gatto'], ['ghi', 'ghiro']] },
  10: { skill: 'ci, ce e gi, ge', chips: [['ci', 'cibo'], ['ce', 'cena'], ['gi', 'giro'], ['ge', 'gelato']] },
  11: { skill: 'gn, gli e sc', chips: [['gn', 'ragno'], ['gli', 'foglia'], ['sc', 'pesce']] },
  12: { skill: 'qu, cu e cqu', chips: [['qu', 'quadro'], ['cu', 'cuore'], ['cqu', 'acqua']] },
  13: { skill: 'le doppie', chips: [['doppia', 'palla']] },
  14: { skill: 'tr, st e str', chips: [['tr', 'treno'], ['st', 'stella'], ['str', 'strada']] },
  15: { skill: 'h, accento e apostrofo', chips: [['h', 'ho'], ['accento', 'città'], ['apostrofo', 'l’ape']] },
  16: { skill: 'j, k, w, x e y', chips: ['j', 'k', 'w', 'x', 'y'] },
  17: { skill: 'parole lunghe', chips: [['parola lunga', 'arcobaleno']] },
};
const of = (st) => { if (!V[st.n]) throw new Error('hub-text/it.js: no text for tappa ' + st.n); return V[st.n]; };
/** what a livello asks of the child (LEVELS of gate.it.js) */
const ABOUT = {
  A: 'una frase breve per pagina, una struttura che si ripete e una figura chiara',
  B: 'frasi brevi e una struttura che cambia, spesso nell’ultima pagina',
  C: 'piccole storie e testi informativi, spesso con due frasi per pagina',
  D: 'storie e testi informativi con due frasi per pagina e meno aiuto dalla figura',
  E: 'storie e testi informativi con due frasi e fino a dodici parole per pagina',
  F: 'storie e testi informativi più lunghi, fino a tre frasi per pagina',
  G: 'libretti di sette pagine con dialoghi, fino a tre frasi per pagina',
  H: 'libretti di sette pagine, storie e testi informativi più lunghi',
  I: 'libretti di sette pagine con testi più lunghi e più parole nuove',
};
const fit = (texts, max, min = 0) => texts.find((t) => t.length <= max && t.length >= min) || texts.find((t) => t.length <= max) || texts[texts.length - 1];
const TAILS = ['Ogni libretto si piega da un foglio e ha domande di cui parlare dopo la lettura.', 'Ogni libretto si piega da un foglio e ha domande sul testo.', 'Un foglio da piegare, con domande sul testo.', 'Con domande sul testo.'];
module.exports = {
  setSlug: (n) => `tappa-${n}`,
  levelSlug: (l) => `livello-${l.toLowerCase()}`,
  skillOf: (st) => ({ skill: of(st).skill, sounds: of(st).skill }),
  checkSkill: false,
  // the Italian scope names letters and kinds of syllable, not "spelling:sound" pairs
  soundsOf: (st) => of(st).chips.map((c) => (Array.isArray(c) ? { spelling: c[0], example: c[1] } : { spelling: c })),
  setTitle: (n, sk) => fit([`Libretti da stampare, tappa ${n}: ${sk.skill} | Classe prima`, `Libretti da stampare, tappa ${n}: ${sk.skill}`, `Libretti, tappa ${n}: ${sk.skill}`], 60),
  setDescription: (st, sk) => {
    const head = `Letture facili da stampare ${perLa(st.grades)}, tappa ${st.n}: ${sk.skill}${st.caps ? ', in stampato maiuscolo' : ''}.`;
    const hearts = st.heart.length ? [`${st.heart.length === 1 ? 'Parola' : 'Parole'} da riconoscere: ${list(st.heart.map((w) => `«${w}»`))}.`, ''] : [''];
    return fit(hearts.flatMap((h) => TAILS.map((t) => [head, h, t].filter(Boolean).join(' '))), 160, 110);
  },
  noteLine: /^Novità della tappa \d+: .*?\.(?=\s|$)/,
  levelTitle: (level) => fit([`Libretti con le figure, livello ${level} | Letture ${short(LEVELS[level].grades)}`, `Libretti con le figure, livello ${level} | ${short(LEVELS[level].grades)}`], 60),
  levelDescription: (level) => fit([`Libretti con le figure da stampare, livello ${level}: ${ABOUT[level]}. Letture facili ${perLa(LEVELS[level].grades)}.`, `Libretti con le figure, livello ${level}: ${ABOUT[level]}. Letture facili ${perLa(LEVELS[level].grades)}.`], 160, 110),
  notLetter: /[^a-zàèéìòù' -]+/g,
  index: {
    metaTitle: 'Libretti da stampare: prime letture per la classe prima',
    metaDescription: 'Libretti da stampare e piegare per i bambini che imparano a leggere: letture facili tappa per tappa, dalle prime sillabe, e libretti con le figure per livello.',
  },
};
