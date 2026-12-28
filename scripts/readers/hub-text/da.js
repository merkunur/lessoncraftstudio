'use strict';
/**
 * The Danish texts of the reader hubs (scripts/readers/build-hubs.js, TEXT[locale]; 2026-12-28): names of the trin, key words,
 * meta titles (≤ 60) and descriptions (110 to 160). Teachers type "lydrette bøger", "minibøger print", "læs let bøger", "små bøger"
 * (docs/SEO/daily-system-demand/report.da.md). "Lydret" is said of trin 1 to 8, in which every letter keeps its first sound
 * (scope.da.js); from trin 9 the title names the klasse instead. Never the word for a download that costs nothing.
 */
const { LEVELS } = require('../gate.da.js');
const list = (xs) => (xs.length <= 2 ? xs.join(' og ') : `${xs.slice(0, -1).join(', ')} og ${xs[xs.length - 1]}`);
/** grades: 0 = børnehaveklassen */
const klasse = ([a, b] = [1, 1]) => (a === b ? `${a}. klasse` : `${a}. og ${b}. klasse`);
/** "s, o, l og i"; a trin named in words keeps its name */
const skill = (st) => { const xs = st.name.split(/\s+/); return xs.every((x) => [...x].length === 1) ? list(xs) : st.name; };
const LYDRET_TO = 8;
/** the key word of a spelling, by "spelling:sound" of scope.da.js */
const EXAMPLE = {
  's:s': 'sol', 'o:o': 'sol', 'l:l': 'løve', 'i:i': 'is', 'm:m': 'mor', 'r:r': 'ris', 'e:e': 'ben', 'a:a': 'kat', 'n:n': 'næse', 't:t': 'tog', 'å:å': 'ål', 'b:b': 'bil', 'v:v': 'vase', 'u:u': 'ur', 'f:f': 'fod', 'h:h': 'hus',
  'k:k': 'ko', 'd:d': 'dør', 'g:g': 'gås', 'p:p': 'pil', 'j:j': 'jul', 'ø:ø': 'høne', 'y:y': 'by', 'æ:æ': 'æble', 'e:ə': 'pige', 'e:æ': 'hest', 'o:å': 'kop', 'i:e': 'fisk', 'u:å': 'tung', 'y:ø': 'kys', 'd:ð': 'mad', 'dd:ð': 'hedder',
  't:ð': 'huset', 'ng:ng': 'seng', 'nk:ngk': 'bænk', 'hv:v': 'hval', 'hj:j': 'hjul', 'nd:n': 'hund', 'ld:l': 'ild', 'rd:r': 'jord', 'ds:s': 'plads', 'dt:t': 'godt', 'd:-': 'bedst', 'g:-': 'kage', 'lv:l': 'halv', 'ig:i': 'farlig', 'ej:aj': 'vej',
  'aj:aj': 'maj', 'øj:åj': 'fløjte', 'oj:åj': 'konvoj', 'eg:aj': 'leg', 'øg:åj': 'løg', 'og:åw': 'bog', 'av:aw': 'hav', 'ov:åw': 'skov', 'v:w': 'liv', 'g:j': 'sælge', 'sj:sj': 'sjov', 'ch:sj': 'chokolade', 'c:s': 'cykel', 'c:k': 'cacao',
  'x:ks': 'taxa', 'x:s': 'xylofon', 'z:s': 'zebra', 'w:v': 'wok', 'q:k': 'quiz', 'tion:sjon': 'station', 'sch:sj': 'schæfer', 'sh:sj': 'shorts', 'g:sj': 'giraf', 'j:sj': 'journalist',
};
/** what a niveau asks of the child (LEVELS of gate.da.js) */
const ABOUT = {
  A: 'én kort sætning på hver side, et mønster, der gentages, og et tydeligt billede',
  B: 'korte sætninger og et mønster, der skifter, ofte på sidste side',
  C: 'små fortællinger og fagbøger, mange sider med to sætninger',
  D: 'fortællinger og fagbøger med to sætninger på siden og mindre hjælp fra billedet',
  E: 'fortællinger og fagbøger med to sætninger og op til tolv ord på siden',
  F: 'længere fortællinger og fagbøger med op til tre sætninger på siden',
  G: 'bøger på syv sider med replikker og op til tre sætninger på siden',
  H: 'bøger på syv sider med længere fortællinger og fagtekster',
  I: 'bøger på syv sider med længere tekster og flere nye ord',
};
const first = (texts, max) => texts.find((t) => t.length <= max) || texts[texts.length - 1];
module.exports = {
  setSlug: (n) => `trin-${n}`,
  levelSlug: (l) => `niveau-${l.toLowerCase()}`,
  skillOf: (st) => ({ skill: skill(st), sounds: skill(st) }),
  checkSkill: false,
  soundExample: (spelling, sound) => EXAMPLE[spelling + ':' + sound],
  setTitle: (n, sk) => first([`${n <= LYDRET_TO ? 'Lydrette minibøger til print' : `Minibøger til ${n >= 15 ? '2' : '1'}. klasse`}, trin ${n}: ${sk.skill}`, `${n <= LYDRET_TO ? 'Lydrette minibøger' : 'Minibøger'}, trin ${n}: ${sk.skill}`], 60),
  setDescription: (st, sk) => {
    const head = `${st.n <= LYDRET_TO ? 'Lydrette minibøger' : 'Minibøger'} til print, ${klasse(st.grades)}, trin ${st.n}: ${sk.skill}.`;
    const hearts = st.heart.length ? [`${st.heart.length === 1 ? 'Ordbillede' : 'Ordbilleder'}: ${list(st.heart.map((w) => '»' + w + '«'))}.`, ''] : [''];
    const tails = ['Hver bog foldes af et ark papir og har spørgsmål at tale om efter læsningen.', 'Hver bog foldes af et ark papir og har spørgsmål til teksten.', 'Foldes af et ark papir, med spørgsmål til teksten.', 'Med spørgsmål til teksten.'];
    const all = hearts.flatMap((h) => tails.map((t) => [head, h, t].filter(Boolean).join(' ')));
    return all.find((x) => x.length <= 160 && x.length >= 110) || first(all, 160);
  },
  noteLine: /^Nyt på trin \d+: .*?\.(?=\s|$)/,
  levelTitle: (level) => first([`Minibøger med billeder til print, niveau ${level} | ${klasse(LEVELS[level].grades)}`, `Minibøger med billeder, niveau ${level} | ${klasse(LEVELS[level].grades)}`], 60),
  levelDescription: (level) => `Minibøger med billeder til print, niveau ${level}: ${ABOUT[level]}. Til læsetræning i ${klasse(LEVELS[level].grades)}.`,
  notLetter: /[^a-zæøåéöü' -]+/g,
  index: {
    metaTitle: 'Minibøger til print: lydrette og læs let, 0.–2. klasse',
    metaDescription: 'Lydrette minibøger trin for trin og minibøger med billeder på flere niveauer til børn, der er ved at lære at læse. Til at printe, folde og tale om bagefter.',
  },
};
