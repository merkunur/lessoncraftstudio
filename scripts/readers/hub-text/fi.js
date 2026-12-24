'use strict';
/**
 * The Finnish texts of the reader hubs (scripts/readers/build-hubs.js, TEXT[locale]): names of the vaiheet, chips, meta titles
 * (≤ 60) and descriptions (110 to 170, here ≤ 160). The books are "minikirjat": "tavutetut" (decodable, scope.fi.js) and
 * "kuvalliset" (picture readers, LEVELS of gate.fi.js). The words: stage-p/platform/TERMS.fi.md.
 */
const { LEVELS } = require('../gate.fi.js');
const list = (xs) => (xs.length <= 2 ? xs.join(' ja ') : `${xs.slice(0, -1).join(', ')} ja ${xs[xs.length - 1]}`);
const forGrade = ([a, b] = [1, 1]) => (a === b ? `${a}. luokalle` : `${a}. ja ${b}. luokalle`);
/** per vaihe: `skill` stands after "vaihe 3: " in titles and headings; `chips` are the new things of the vaihe, one chip each,
 *  a kind of syllable with a word that shows it ("kaksoiskonsonantti kuten sanassa kissa") */
const V = {
  1: { skill: 'a, i, u ja s', chips: ['a', 'i', 'u', 's'] },
  2: { skill: 'o, l ja e', chips: ['o', 'l', 'e', ['pitkä vokaali', 'siili']] },
  3: { skill: 'n ja m', chips: ['n', 'm', ['konsonantti tavun lopussa', 'on']] },
  4: { skill: 't, r ja ai, ei, oi, ui', chips: ['t', 'r', 'ai', 'ei', 'oi', 'ui'] },
  5: { skill: 'ä ja k', chips: ['ä', 'k', 'ää', 'äi'] },
  6: { skill: 'p, v ja au, ou, eu, iu', chips: ['p', 'v', 'au', 'ou', 'eu', 'iu'] },
  7: { skill: 'h, j ja ie, uo', chips: ['h', 'j', 'ie', 'uo'] },
  8: { skill: 'y, ö, d ja yö, äy, öy, öi', chips: ['y', 'ö', 'd', 'yö', 'äy', 'öy', 'öi'] },
  9: { skill: 'll, mm, nn, rr ja ss', chips: ['ll', 'mm', 'nn', 'rr', 'ss'] },
  10: { skill: 'kk, pp ja tt', chips: ['kk', 'pp', 'tt'] },
  11: { skill: 'kolmen tavun sanat', chips: [['kolme tavua', 'omena']] },
  12: { skill: 'tavuraja vokaalien välissä', chips: [['tavuraja vokaalien välissä', 'lukea']] },
  13: { skill: 'nk ja ng', chips: ['nk', 'ng'] },
  14: { skill: 'neljän tavun sanat', chips: [['neljä tavua', 'perunoita']] },
  15: { skill: 'b, f, g ja muut vieraat kirjaimet', chips: ['b', 'f', 'g', 'c', 'q', 'w', 'x', 'z', 'å', 'š', 'ž'] },
  16: { skill: 'konsonantteja peräkkäin', chips: [['konsonantteja peräkkäin', 'traktori']] },
  17: { skill: 'yhdyssanat ja pitkät sanat', chips: [['kaksi sanaa yhdessä', 'sadetakki'], ['monta tavua', 'opettajalle']] },
};
const of = (st) => { if (!V[st.n]) throw new Error('hub-text/fi.js: no text for vaihe ' + st.n); return V[st.n]; };
/** what a taso asks of the child (LEVELS of gate.fi.js) */
const ABOUT = {
  A: 'yksi lyhyt lause sivulla, toistuva lausemalli ja selkeä kuva',
  B: 'lyhyitä lauseita ja lausemalli, joka muuttuu usein viimeisellä sivulla',
  C: 'pieniä tarinoita ja tietokirjoja, useimmilla sivuilla kaksi lausetta',
  D: 'tarinoita ja tietokirjoja, kaksi lausetta sivulla ja vähemmän apua kuvasta',
  E: 'tarinoita ja tietokirjoja, kaksi hiukan pidempää lausetta sivulla',
  F: 'pidempiä tarinoita ja tietokirjoja, enintään kolme lausetta sivulla',
  G: 'seitsemän sivun kirjoja, joissa on vuoropuhelua ja kaksi tai kolme lausetta sivulla',
  H: 'seitsemän sivun kirjoja, pidempiä tarinoita ja tietokirjoja',
  I: 'seitsemän sivun kirjoja, pidempiä tekstejä ja enemmän uusia sanoja',
};
/** the words of the pictures of a book, each picture once: «kissa, kissan» is one word, shown in the form the book prints first */
const stem = (w) => w.toLowerCase().replace(/(?:ssa|ssä|sta|stä|lla|llä|lta|ltä|lle|ksi|[aä]|n|t)$/, (m, at) => (at >= 3 ? '' : m));
const pictureWords = (b) => {
  const words = [], stems = new Set();
  for (const w of (b.pics || []).flatMap((p) => p.words || [])) if (w && !stems.has(stem(w))) { stems.add(stem(w)); words.push(w); }
  return words;
};
const TAILS = ['Jokainen kirja taitellaan yhdestä arkista, ja mukana on kysymyksiä juteltavaksi.', 'Jokainen kirja taitellaan yhdestä arkista.', 'Tulosta ja taittele.'];
module.exports = {
  setSlug: (n) => `vaihe-${n}`,
  levelSlug: (l) => `taso-${l.toLowerCase()}`,
  skillOf: (st) => ({ skill: of(st).skill, sounds: of(st).skill }),
  checkSkill: false,
  // the Finnish scope names letters and kinds of syllable, not "spelling:sound" pairs
  soundsOf: (st) => of(st).chips.map((c) => (Array.isArray(c) ? { spelling: c[0], example: c[1] } : { spelling: c })),
  setTitle: (n, sk) => [`Tavutetut minikirjat, vaihe ${n}: ${sk.skill}`, `Minikirjat, vaihe ${n}: ${sk.skill}`].find((t) => t.length <= 60) || `Minikirjat, vaihe ${n}`,
  setDescription: (st, sk) => {
    const head = `Tulostettavia tavutettuja minikirjoja ${forGrade(st.grades)}, vaihe ${st.n}: ${sk.skill}.`;
    const hearts = st.heart.length ? [`${st.heart.length === 1 ? 'Tuttu sana' : 'Tutut sanat'}: ${st.heart.join(', ')}.`, ''] : [''];
    return hearts.flatMap((h) => TAILS.map((t) => [head, h, t].filter(Boolean).join(' '))).find((x) => x.length <= 160) || head;
  },
  noteLine: /^Uutta vaiheessa \d+: .*?\.(?=\s|$)/,
  levelTitle: (level) => [`Kuvalliset minikirjat ${forGrade(LEVELS[level].grades)}, taso ${level}`].find((t) => t.length <= 60) || `Kuvalliset minikirjat, taso ${level}`,
  levelDescription: (level) => {
    const head = `Tulostettavia kuvallisia minikirjoja, taso ${level}: ${ABOUT[level]}.`;
    return [`${head} Lukemisen harjoitteluun ${forGrade(LEVELS[level].grades)}.`, `${head} Lukemaan opettelevalle ${forGrade(LEVELS[level].grades)}.`, `${head} Sopii ${forGrade(LEVELS[level].grades)}.`].find((t) => t.length <= 160) || head;
  },
  pictureWords,
  notLetter: /[^a-zåäöšž' -]+/g,
  index: {
    metaTitle: 'Tulostettavat minikirjat lukemaan oppimiseen, 1.–3. luokka',
    metaDescription: 'Pieniä kirjoja lapselle, joka opettelee lukemaan: tavutettuja minikirjoja vaihe vaiheelta ja kuvallisia minikirjoja tasoittain. Tulosta, taittele ja lue.',
  },
};
