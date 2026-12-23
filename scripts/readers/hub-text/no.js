'use strict';
/**
 * The Norwegian (bokmål) texts of the reader hubs (scripts/readers/build-hubs.js, TEXT[locale]): names of the steg, key words,
 * meta titles (≤ 60) and descriptions (110 to 170, here ≤ 160). Teachers type "småbøker", "lydrette tekster", "lesetekster
 * 1. trinn" (docs/SEO/daily-system-demand/report.no.md). "Lydrett" is said of the steg in which every letter keeps its own
 * sound (1 to 8, as the hub page says); from steg 9 (c, q, w, x, z) the title names the trinn instead.
 */
const { LEVELS } = require('../gate.no.js');
const list = (xs) => (xs.length <= 2 ? xs.join(' og ') : `${xs.slice(0, -1).join(', ')} og ${xs[xs.length - 1]}`);
const trinn = ([a, b] = [1, 1]) => (a === b ? `${a}. trinn` : `${a}. og ${b}. trinn`);
/** "å, v og b"; a steg named in words keeps its name */
const skill = (st) => { const xs = st.name.split(/\s+/); return xs.every((x) => [...x].length === 1) ? list(xs) : st.name; };
/** the key word of a spelling the scope teaches with two sounds, by "spelling:sound" */
const EXAMPLE = { 'a:a': 'katt', 'e:e': 'hest', 'i:i': 'fisk', 'o:o': 'ost', 'u:u': 'buss', 'y:y': 'sykkel', 'æ:æ': 'færre', 'ø:ø': 'søppel', 'å:å': 'måtte', 'o:å': 'hopp', 'o:åå': 'sove', 'e:æ': 'verden', 'e:ææ': 'her', 'x:ks': 'taxi', 'x:s': 'xylofon', 'sk:sj': 'ski', 'k:kj': 'kino', 'g:j': 'geit', 'd:-': 'glad', 't:-': 'huset' };
/** the words of the pictures of a book, each picture once: «frosken, frosk» or «støvler, støvelen» is one word, and a word that
 *  is no picture («år», «varmere») is not listed (native reading of the texts, 2026-12-23) */
const NO_PICTURE = new Set(['år', 'varmere', 'time', 'meter', 'trøtt', 'jaktet', 'hogd', 'drypper', 'hører', 'regner']);
const stem = (w) => w.toLowerCase().replace(/^støvle(ne|r)?$|^støvelen$/, 'støvel').replace(/(ene|en|et|er|a|e)$/, (m, x, at) => (at >= 2 ? '' : m));
const pictureWords = (b) => {
  const words = [], stems = new Set();
  for (const w of (b.pics || []).flatMap((p) => p.words || [])) if (w && !NO_PICTURE.has(w) && !stems.has(stem(w))) { stems.add(stem(w)); words.push(w); }
  return words;
};
/** what a nivå asks of the child (LEVELS of gate.no.js) */
const ABOUT = {
  A: 'én kort setning på hver side, et setningsmønster som gjentas, og et tydelig bilde',
  B: 'korte setninger og et mønster som endrer seg, ofte på siste side',
  C: 'små fortellinger og faktabøker, de fleste sidene med to setninger',
  D: 'fortellinger og faktabøker med to setninger på siden og mindre hjelp fra bildet',
  E: 'fortellinger og faktabøker med to setninger og opptil tolv ord på siden',
  F: 'lengre fortellinger og faktabøker, opptil tre setninger på siden',
  G: 'bøker på sju sider med replikker, som regel to eller tre setninger på siden',
  H: 'bøker på sju sider med lengre fortellinger og faktabøker',
  I: 'bøker på sju sider med lengre tekster og flere nye ord',
};
module.exports = {
  setSlug: (n) => `steg-${n}`,
  levelSlug: (l) => `niva-${l.toLowerCase()}`,
  skillOf: (st) => ({ skill: skill(st), sounds: skill(st) }),
  checkSkill: false,
  soundExample: (spelling, sound) => EXAMPLE[spelling + ':' + sound],
  setTitle: (n, sk) => (n <= 8 ? `Lydrette småbøker til utskrift, steg ${n}: ${sk.skill}` : `Småbøker for ${n >= 14 ? '2' : '1'}. trinn, steg ${n}: ${sk.skill}`),
  setDescription: (st, sk) => {
    const head = `${st.n <= 8 ? 'Lydrette småbøker' : 'Småbøker'} til utskrift for ${trinn(st.grades)}, steg ${st.n}: ${sk.skill}.`;
    const hearts = st.heart.length ? [`Ordbilder: ${list(st.heart)}.`.replace(/^Ordbilder(?=: [^ ]+\.$)/, 'Ordbilde'), ''] : [''];
    const tails = ['Hver bok brettes av ett ark og har spørsmål å snakke om etter lesingen.', 'Hver bok brettes av ett ark, med spørsmål til teksten.'];
    return hearts.flatMap((h) => tails.map((t) => [head, h, t].filter(Boolean).join(' '))).find((x) => x.length <= 160) || `${head} ${tails[1]}`;
  },
  noteLine: /^Nytt på steg \d+: .*?\.(?=\s|$)/,
  levelTitle: (level) => [`Småbøker med bilder til utskrift, nivå ${level} | ${trinn(LEVELS[level].grades)}`].find((t) => t.length <= 60) || `Småbøker med bilder, nivå ${level} | ${trinn(LEVELS[level].grades)}`,
  levelDescription: (level) => `Småbøker med bilder til utskrift, nivå ${level}: ${ABOUT[level]}. For lesetrening på ${trinn(LEVELS[level].grades)}.`,
  pictureWords,
  notLetter: /[^a-zæøåéòôü' -]+/g,
  index: {
    metaTitle: 'Småbøker til utskrift, 1.–3. trinn: lydrette og med bilder',
    metaDescription: 'Småbøker til leseopplæringen på 1. til 3. trinn: lydrette bøker steg for steg og bøker med bilder på flere nivåer. Til å skrive ut og brette.',
  },
};
