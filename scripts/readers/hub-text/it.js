'use strict';
/**
 * DRAFT, native pass owed (2026-12-28). The Italian texts of the reader hubs (scripts/readers/build-hubs.js, TEXT[locale]): meta titles
 * (≤ 60) and descriptions (110 to 160), read when scope.it.js and gate.it.js exist. The reader team sets the wording to its scope: which
 * stages are told by letters and which by syllables, EXAMPLE (the key word of each "spelling:sound" of the scope), and `grades`
 * (0 = the last year before school). The address words are tappa-<n> and livello-<letter> (also in scripts/readers/gate-hubs.js).
 */
const LEVELS = new Proxy({}, { get: (_, k) => require('../gate.it.js').LEVELS[k] });
const list = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);
const NAMES = {"0":"infanzia","1":"classe prima","2":"classe seconda","3":"classe terza"};
const klass = ([a, b] = [1, 1]) => (a === b ? NAMES[a] : `${NAMES[a]} e ${NAMES[b]}`);
/** single letters or syllables become a list; a stage named in words keeps its name */
const skill = (st) => { const xs = st.name.split(/\s+/); return xs.every((x) => [...x].length <= 2) ? list(xs) : st.name; };
const EXAMPLE = {};
const ABOUT = {
  "A": "una frase breve per pagina, un modello che si ripete e una figura chiara",
  "B": "frasi brevi e un modello che cambia, spesso nell’ultima pagina",
  "C": "piccole storie e libri di scoperta, molte pagine con due frasi",
  "D": "storie e libri di scoperta con due frasi per pagina e meno aiuto dalla figura",
  "E": "storie e libri di scoperta con due frasi e fino a dodici parole per pagina",
  "F": "storie più lunghe, fino a tre frasi per pagina",
  "G": "libri di sette pagine con dialoghi, fino a tre frasi per pagina",
  "H": "libri di sette pagine con storie più lunghe",
  "I": "libri di sette pagine con testi più lunghi e più parole nuove"
};
const first = (texts, max) => texts.find((t) => t.length <= max) || texts[texts.length - 1];
module.exports = {
  setSlug: (n) => `tappa-${n}`,
  levelSlug: (l) => `livello-${l.toLowerCase()}`,
  skillOf: (st) => ({ skill: skill(st), sounds: skill(st) }),
  checkSkill: false,
  soundExample: (spelling, sound) => EXAMPLE[spelling + ':' + sound],
  setTitle: (n, sk) => first([`Libretti da stampare, tappa ${n}: ${sk.skill}`, `Libretti, tappa ${n}: ${sk.skill}`], 60),
  setDescription: (st, sk) => {
    const head = `Libretti da stampare per ${klass(st.grades)}, tappa ${st.n}: ${sk.skill}.`;
    const hearts = st.heart && st.heart.length ? [`Parole da leggere intere: ${list(st.heart)}.`, ''] : [''];
    const tails = ["Ogni libretto si piega da un foglio e ha domande di cui parlare dopo la lettura.","Ogni libretto si piega da un foglio, con domande sul testo."];
    const all = hearts.flatMap((h) => tails.map((t) => [head, h, t].filter(Boolean).join(' ')));
    return first(all, 160);
  },
  noteLine: /^Novità della tappa \d+: .*?\.(?=\s|$)/,
  levelTitle: (level) => first([`Libretti illustrati da stampare, livello ${level} | ${klass(LEVELS[level].grades)}`, `Libretti illustrati, livello ${level} | ${klass(LEVELS[level].grades)}`], 60),
  levelDescription: (level) => `Libretti illustrati da stampare, livello ${level}: ${ABOUT[level]}. Per esercitare la lettura in ${klass(LEVELS[level].grades)}.`,
  notLetter: /[^a-zàèéìòù' -]+/g,
  index: {
    metaTitle: "Libretti da stampare per imparare a leggere, classe prima",
    metaDescription: "Libretti da stampare per i bambini che imparano a leggere: tappa per tappa, dalle vocali alle sillabe, e libretti illustrati su più livelli. Da piegare.",
  },
};
