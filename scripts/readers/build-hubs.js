#!/usr/bin/env node
/**
 * The data of the reader hubs (Daily Teaching System, Part 8.2): /en/readers, /en/readers/set-<n>,
 * /en/readers/level-<x> (and the German and Swedish hubs). The sets come from the reading scope (scope.<loc>.js), the
 * levels from the LEVELS of the language's gate (gate.js, gate.<loc>.js), in their order: no set or level is named here
 * except in the per-level and per-set wording of the meta titles and descriptions (2026-12-13).
 *
 *   node scripts/readers/build-hubs.js <live.jsonl>            writes frontend/content/readers/hubs.en.json
 *   node scripts/readers/build-hubs.js <live.jsonl> --check    exits 1 when the file on disk is not what it would write
 *   node scripts/readers/build-hubs.js <live.jsonl> --out=<p>  writes elsewhere (tests)
 *
 * Reads the books (books.en.js, never written here), the reading scope (scope.en.js) and a LIVE LIST: one JSON line
 * per published deck (`loc`, `slug`, `deck_id`, `type`, `title` …). A deck belongs to the book whose id, without its
 * hyphens, is the unit at the end of its deck_id (`…-u<unit>`); the four page types of a book are
 *
 *   K-628  the decodable mini-book (series 'first')      K-630  the picture mini-book to color (some picture books)
 *   K-629  the picture mini-book (series 'theme')        K-631  Read and Talk (every book)
 *
 * A book is on a hub only when its MINI-BOOK page is live; the version to color and Read and Talk are added when
 * they are live too. A set or level with at least MIN_BOOKS live books has a page of its own (`hasPage`); one with
 * fewer is listed on the index only. The output is deterministic (book order = the order of books.en.js; no dates,
 * no counts in any title or description, so a new book never changes a page's search identity).
 *
 * The meta titles and descriptions are written here, for US teacher searches ("decodable readers set 3", "level A
 * readers printable"); the visible prose of the pages is frontend/content/readers/ui.en.json. "Free" may stand in
 * metadata only (the site's printable landings do the same); visible text never says it (a download is metered).
 * Checked by scripts/readers/gate-hubs.js.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '..', '..');
const OUT_OF = (locale) => path.join(REPO, 'frontend', 'content', 'readers', `hubs.${locale}.json`);
const MIN_BOOKS = 3;
const COLOUR_ART = require('../worksheet-gen/data/art/colour-art.json').entries;
const ownDrawing = (p) => { const e = COLOUR_ART[p.theme + '/' + p.noun]; return Boolean(e && e.kind !== 'redraw'); };
const TYPES = { book: { first: 'K-628', theme: 'K-629' }, color: 'K-630', talk: 'K-631' };

/**
 * The skill of each set as a US teacher names it (PLAN.md: "English reader hubs are cut by phonics skill"):
 * `skill` for the title and heading, `sounds` for the meta description. buildHubs() checks that `sounds` names every
 * spelling the set teaches, so the two cannot drift from scope.en.js.
 */
const SET_SKILL = {
  1: { skill: 'Short a', sounds: 'short a with m, s, t, and p' },
  2: { skill: 'Short i', sounds: 'short i with n, f, and d' },
  3: { skill: 'Short o', sounds: 'short o with c, k, g, and h' },
  4: { skill: 'Short u', sounds: 'short u with b, r, and l' },
  5: { skill: 'Short e', sounds: 'short e, and s that says /z/' },
  6: { skill: 'More Consonants', sounds: 'the consonants j, w, v, y, x, z, and qu' },
  // ck is two different letters, not a double letter (US teacher review 2026-11-20)
  7: { skill: 'ck and Double Letters', sounds: 'ck and the double letters ff, ll, ss, and zz (the FLOSS rule)' },
  8: { skill: 'Digraphs', sounds: 'the digraphs sh, ch, th, wh, and ng' },
  9: { skill: 'Consonant Blends', sounds: 'consonant blends and nk' },
  10: { skill: 'Silent e', sounds: 'silent e (a_e, i_e, o_e, u_e, e_e) and soft c and g (ce, ge)' },
  // grades 1 to 3 (2026-12-13, re-sequenced after the US review the same day): the names US teachers search for
  // (inflectional endings, two-syllable words, vowel teams, r-controlled vowels, diphthongs, soft c and g, silent
  // letters, consonant -le, contractions, prefixes and suffixes)
  11: { skill: 'Endings -s and -es', sounds: 'the plural and verb endings -s and -es (cats, boxes, wishes)' },
  12: { skill: 'Inflectional Ending -ed', sounds: 'the inflectional ending -ed and its three sounds (jumped, played, landed)' },
  13: { skill: 'Inflectional Ending -ing', sounds: 'the inflectional ending -ing (jumping, hopping, baking)' },
  14: { skill: 'Two-Syllable Words', sounds: 'two-syllable words (closed syllables, compound words) and y as in happy' },
  15: { skill: 'Vowel Teams ai and ay', sounds: 'the vowel teams ai and ay (long a)' },
  16: { skill: 'Vowel Teams ee and ea', sounds: 'the vowel teams ee and ea (long e)' },
  17: { skill: 'Vowel Teams oa, ow, and oe', sounds: 'the vowel teams oa, ow, and oe (long o)' },
  18: { skill: 'Long i with igh, ie, and y', sounds: 'long i spelled igh, ie, and y as in my' },
  19: { skill: 'R-Controlled Vowel ar', sounds: 'the r-controlled vowel ar' },
  20: { skill: 'R-Controlled or and ore', sounds: 'the r-controlled vowels or and ore' },
  21: { skill: 'R-Controlled er, ir, and ur', sounds: 'the r-controlled vowels er, ir, and ur' },
  22: { skill: 'oo, ew, and ue', sounds: 'oo as in moon and book, ew, and ue' },
  23: { skill: 'Diphthongs ou and ow', sounds: 'the diphthongs ou and ow as in cow, and se with a silent e as in house' },
  24: { skill: 'Diphthongs oi and oy', sounds: 'the diphthongs oi and oy' },
  25: { skill: 'aw, au, and all', sounds: 'aw, au, and a as in ball' },
  26: { skill: 'Soft c and g, -dge, and -tch', sounds: 'soft c as in city, soft g as in gem, and the endings dge and tch' },
  27: { skill: 'Silent Letters kn, wr, and mb', sounds: 'the silent letters in kn, wr, and mb (knot, write, lamb)' },
  28: { skill: 'Consonant -le Syllables', sounds: 'consonant -le syllables, le as in little and apple' },
  29: { skill: 'R-Controlled air, are, ear, and eer', sounds: 'air, are, ear as in hear and bear, and eer' },
  30: { skill: 'ea as in Bread', sounds: 'the vowel team ea as in bread (short e)' },
  31: { skill: 'Contractions', sounds: "contractions such as can't, it's, I'm, and we'll" },
  32: { skill: 'Prefixes un- and re-', sounds: 'the prefixes un- and re- (unpack, refill)' },
  33: { skill: 'Suffixes -ful, -less, -ly, -er, -est', sounds: 'the suffixes -ful, -less, -ly, -er, and -est' },
  34: { skill: 'The Suffix -tion', sounds: 'the suffix tion as in action' },
};
/** what a level asks of the child, for the meta description */
const LEVEL_ABOUT = {
  A: 'one short line on each page, a repeating sentence pattern, and one clear picture',
  B: 'short sentences and a pattern that changes, often on the last page',
  C: 'little stories and fact books, some pages with two sentences',
  // (2026-12-13) about guided reading levels D to I; G to I are longer booklets of seven pages (US review the same day)
  D: 'two short sentences a page, little stories and fact books',
  E: 'two sentences a page, more sight words, and words with endings and ai and ay',
  F: 'longer sentences, stories in order, and fact books about animals and science',
  G: 'booklets of seven pages, up to three sentences a page, dialogue and the past tense',
  H: 'booklets of seven pages with longer stories in several parts and fact books',
  I: 'booklets of seven pages, the end-of-first-grade level, with less help from the pictures',
};
const LEVEL_GRADE = { A: 'kindergarten', B: 'kindergarten', C: 'kindergarten and first grade', D: 'kindergarten and first grade', E: 'first grade', F: 'first grade', G: 'first grade', H: 'first grade', I: 'first grade' };
/** the levels the pilot's wording keeps (their titles stand as they were indexed) */
const PILOT_LEVELS = ['A', 'B', 'C'];
/** a key word for a spelling that the scope teaches twice (s, th; 2026-12-13 ow, oo, y, a): the sound it says in this set */
const SOUND_EXAMPLE = { z: 'is', th: 'thin', dh: 'this', ay: 'my', ou: 'cow', uw: 'moon', uu: 'book', aw: 'ball', iy: 'happy',
  // (2026-12-13, sets 26 to 30) by sound, or by "spelling:sound" where one sound has another key word per spelling
  s: 'city', j: 'gem', 'ear:eer': 'hear', 'ear:air': 'bear', 'ea:eh': 'bread' };
/** the key word of a spelling that says a second sound: by "spelling:sound" first, then by sound (a function: the language's own) */
const exampleOf = (ex, spelling, sound) => (typeof ex === 'function' ? ex(spelling, sound) : ex[`${spelling}:${sound}`] || ex[sound]);
/** "grade 1", "grades 1 and 2" (0 = kindergarten) */
const gradeWords = ([a, b]) => (a === b ? `grade ${a}` : a === 0 ? `kindergarten and grade ${b}` : `grades ${a} and ${b}`);
/** "1st", "2nd", "3rd" */
const ordinal = (n) => n + (['th', 'st', 'nd', 'rd'][n] || 'th');
// (German: a letter the scope teaches with two sounds carries a Fibel key word for each; review 2026-12-09)
const SOUND_EXAMPLE_DE = { z: 'Sofa', s: 'Haus', e: 'Esel', schwa: 'Nase', d: 'Dose', t: 'Hund', b: 'Ball', p: 'Korb', g: 'Gabel', k: 'Zug', ach: 'Dach', ich: 'Licht', f: 'Vogel', v: 'Vase', i: 'Pony', ue: 'Typ', ts: 'Cent' };
/** the German key word of a letter that has two sounds (c says k in Clown; z of s in Sofa) */
const exampleDe = (spelling, sound) => (spelling === 'c' ? { k: 'Clown', ts: 'Cent' }[sound] : SOUND_EXAMPLE_DE[sound]);

/** "K, Ä och V": the letters of a Swedish stage */
const ochList = (xs) => (xs.length <= 2 ? xs.join(' och ') : `${xs.slice(0, -1).join(', ')} och ${xs[xs.length - 1]}`);
/** the Swedish key word of a spelling the scope teaches with two sounds (c says s in cirkus; o says å in som) */
const SOUND_EXAMPLE_SV = (spelling, sound) => ({ 'c:s': 'cirkus', 'z:s': 'zebra', 'x:ks': 'sax', 'w:v': 'Wilma', 'q:k': 'quiz', 'o:å': 'som', 'o:åå': 'sova', 'o:o': 'ost', 'e:e': 'en', 'ä:ä': 'häst', 'a:a': 'katt', 'i:i': 'sill', 'u:u': 'buss', 'y:y': 'mygga', 'å:å': 'åtta', 'ö:ö': 'mössa' })[spelling + ':' + sound];
/** "E und R", "Ä, Ö und Ü": the letters of a German stage, as the scope names them */
const undList = (xs) => (xs.length <= 2 ? xs.join(' und ') : `${xs.slice(0, -1).join(', ')} und ${xs[xs.length - 1]}`);
/** the text of the hubs per language; English is the text of 2026-11-22 */
const TEXT = {
  en: {
    setSlug: (n) => `set-${n}`,
    levelSlug: (l) => `level-${l.toLowerCase()}`,
    skillOf: (st) => { const sk = SET_SKILL[st.n]; if (!sk) throw new Error(`set ${st.n} has live books and no SET_SKILL entry`); return sk; },
    checkSkill: true,
    soundExample: SOUND_EXAMPLE,
    setTitle: (n, sk) => fitTitle(`Decodable Readers Set ${n}: ${sk.skill}`, ['Printable Mini-Books', 'Mini-Books', 'Printable']),
    setDescription: (st, sk) => {
      const head = `Decodable readers to print for phonics Set ${st.n}: ${sk.sounds}.`;
      const hearts = [`Heart words ${andList(quoted(st.heart).map((q, i) => (st.gloss && st.gloss[st.heart[i]] ? `${q} (${st.gloss[st.heart[i]]})` : q)))}.`, `${NUMBER_WORDS[st.heart.length] || st.heart.length} new heart words.`];
      // a set of grades 1 to 3 names its grades (the pilot's sets: K–1)
      const tails = ['Little books that fold from one sheet, each with a Read and Talk page.', 'Little books that fold from one sheet of paper.', st.grades ? `Mini-books for ${gradeWords(st.grades)}.` : 'Mini-books for K–1.'];
      return hearts.flatMap((h) => tails.map((t) => `${head} ${h} ${t}`)).find((x) => x.length <= 165) || `${head} ${tails[2]}`;
    },
    noteLine: /^New in this book: .*?\.(?=\s|$)/,
    // the pilot's levels keep their titles; a later level is named as US teachers search for it ("guided reading level D")
    levelTitle: (level) => (PILOT_LEVELS.includes(level)
      ? fitTitle(`Picture Readers About Level ${level}`, [`Printable Mini-Books for ${level === 'C' ? 'K–1' : 'K'}`, 'Printable Mini-Books', 'Mini-Books'])
      : fitTitle(`Guided Reading Books About Level ${level}`, ['Printable Mini-Books', 'Mini-Books'])),
    levelDescription: (level) => (PILOT_LEVELS.includes(level)
      ? `Picture readers about Level ${level} to print: ${LEVEL_ABOUT[level]}. One-sheet emergent readers for ${LEVEL_GRADE[level]}.`
      : `Guided reading books about Level ${level} to print: ${LEVEL_ABOUT[level]}. Picture mini-books for ${LEVEL_GRADE[level]}.`),
    notLetter: /[^a-z' ]+/g,
    // the grades and levels named come from the books that are live (the pilot: kindergarten and 1st grade, A to C)
    index: ({ top, firstLevel, lastLevel }) => ({
      metaTitle: top > 1 ? `Free Printable Decodable Readers for Kindergarten to ${ordinal(top)} Grade` : 'Free Printable Decodable Readers for Kindergarten and 1st Grade',
      metaDescription: `Decodable readers by phonics set and picture readers about Levels ${firstLevel || 'A'} to ${lastLevel || 'C'} to print and fold. Each little book has a Read and Talk page.`,
    }),
  },
  de: {
    setSlug: (n) => `stufe-${n}`,
    levelSlug: (l) => `lesestufe-${l.toLowerCase()}`,
    // the stage's letters as the Anlauttabelle names them ("E und R"); the meta description lists its spellings
    skillOf: (st) => ({ skill: undList(st.name.split(/\s+/)), sounds: undList([...new Set(st.gpc.map((g) => g.split(':')[0]))]) }),
    checkSkill: false,
    soundExample: exampleDe,
    // ("Ä, Ö, Ü" when "Ä, Ö und Ü" leaves no room for the search words)
    setTitle: (n, sk) => [sk.skill, sk.skill.replace(' und ', ', ')].map((x) => `Lesehefte Stufe ${n}: ${x} | Erstlesehefte zum Ausdrucken`).find((t) => t.length <= 60)
      // from stage 15 on (G2a) a title the search tail does not fit takes the one for the Silbenmethode, within 65
      || (n >= 15 && [`Lesehefte Stufe ${n}: ${sk.skill} | Silbenlesen zum Ausdrucken`].find((t) => t.length <= 65))
      || fitTitle(`Lesehefte Stufe ${n}: ${sk.skill}`, ['zum Ausdrucken', 'Klasse 1']),
    setDescription: (st, sk) => {
      const head = `Lesehefte zum Ausdrucken für Stufe ${st.n} der Silbenmethode: neue Buchstaben ${sk.skill}.`;
      const hearts = st.heart.length ? [`${st.heart.length === 1 ? 'Merkwort' : 'Merkwörter'}: ${st.heart.join(', ')}.`, ''] : [''];
      const tails = ['Kleine Hefte aus einem Blatt für Klasse 1, mit Fragen zum Text.', 'Kleine Hefte aus einem Blatt für Klasse 1.', 'Für Klasse 1.'];
      return hearts.flatMap((h) => tails.map((t) => [head, h, t].filter(Boolean).join(' '))).find((x) => x.length <= 160) || `${head} ${tails[2]}`;
    },
    noteLine: /^Neu in diesem Heft: .*?\.(?=\s|$)/,
    // A to C keep their titles; from D on (G2a, 2026-12-14) the title names the Klasse a teacher searches for (LEVELS grades)
    levelTitle: (level) => (PILOT_LEVELS.includes(level)
      ? fitTitle(`Bilderlesehefte Lesestufe ${level}`, ['Erstlesehefte zum Ausdrucken', 'zum Ausdrucken', 'Klasse 1'])
      : [`Lesehefte ${klasseDe(level)} zum Ausdrucken`, `Lesetexte ${klasseDe(level)}`].map((t) => `Bilderlesehefte Lesestufe ${level} | ${t}`).find((t) => t.length <= 65)),
    levelDescription: (level) => `Bilderlesehefte der Lesestufe ${level} zum Ausdrucken: ${LEVEL_ABOUT_DE[level]}. ${PILOT_LEVELS.includes(level) ? 'Kleine Hefte' : 'Hefte'} für ${klasseDe(level)}.`,
    notLetter: /[^a-zäöüß' ]+/g,
    // the Lesestufen that are live (A–C until 2026-12-14)
    index: ({ firstLevel, lastLevel }) => ({
      metaTitle: 'Lesehefte Klasse 1 zum Ausdrucken: Erstlesehefte kostenlos',
      metaDescription: `Erstlesehefte für Klasse 1 zum Ausdrucken: Lesehefte nach der Silbenmethode, Stufe für Stufe, und Bilderlesehefte (Lesestufe ${firstLevel}–${lastLevel}), zum Falten.`,
    }),
  },
  // (2026-12-09) Swedish: "småböcker" + "ljudenliga" + "lättlästa texter för barn att skriva ut" (report.sv.md)
  sv: {
    setSlug: (n) => `steg-${n}`,
    levelSlug: (l) => `niva-${l.toLowerCase()}`,
    // a letter stage is named by its capitals ("K, Ä och V"); a stage named by its sound keeps its name in lower case
    // ("korta vokaler": it follows a colon in headings and titles)
    skillOf: (st) => {
      const letters = st.name.split(/\s+/);
      if (letters.every((x) => [...x].length === 1)) { const L = letters.map((x) => x.toUpperCase()); return { skill: ochList(L), sounds: ochList(L) }; }
      return { skill: st.name, sounds: st.name };
    },
    checkSkill: false,
    soundExample: SOUND_EXAMPLE_SV,
    // (2026-12-23) ljudenlig = every sound has its own letter: true to steg 8; from steg 9 (c, x, z, w, q), 10 (o with the å sound),
    // 11 (double letters) and 12 to 15 (ng, sj, tj, j) the books are plain småböcker
    setTitle: (n, sk) => [`${n <= 8 ? 'Ljudenliga småböcker' : 'Småböcker'} att skriva ut, steg ${n}: ${sk.skill}`, `${n <= 8 ? 'Ljudenliga småböcker' : 'Småböcker'}, steg ${n}: ${sk.skill}`].find((t) => t.length <= 60) || `Småböcker, steg ${n}: ${sk.skill}`,
    setDescription: (st, sk) => {
      const letters = /^[A-ZÅÄÖ](, | och |$)/.test(sk.skill);
      const what = letters ? (sk.skill.includes(' och ') ? 'de nya bokstäverna ' : 'den nya bokstaven ') + sk.skill : sk.skill;
      const hearts = st.heart.length ? (st.heart.length === 1 ? ` och hjärtordet ${st.heart[0]}` : ` och hjärtorden ${ochList(st.heart)}`) : '';
      const books = st.n <= 8 ? 'Ljudenliga småböcker' : 'Småböcker';
      const heads = [`${books} att skriva ut, steg ${st.n}: ${what}${hearts}.`, `${books} att skriva ut, steg ${st.n}: ${what}.`];
      const who = !st.grades ? 'förskoleklass och åk 1' : st.grades[0] === st.grades[1] ? `åk ${st.grades[0]}` : `åk ${st.grades[0]} och ${st.grades[1]}`;   // steg 10 to 15 are åk 2
      const tails = [`Varje bok viks av ett papper och har frågor till texten. För ${who}.`, `För ${who}.`];
      return heads.flatMap((h) => tails.map((t) => `${h} ${t}`)).find((x) => x.length <= 160) || `${heads[1]} ${tails[1]}`;
    },
    noteLine: /^Nytt i den här boken: .*?\.(?=\s|$)/,
    levelTitle: (level) => (PILOT_LEVELS.includes(level)
      ? fitTitle(`Småböcker med bilder, nivå ${level}`, ['lättlästa böcker att skriva ut', 'att skriva ut', 'åk 1'])
      : fitTitle(`Lättlästa böcker, nivå ${level}`, [`${arskursSv(level)} | att skriva ut`, arskursSv(level)])),
    levelDescription: (level) => `Småböcker med bilder på nivå ${level} att skriva ut: ${LEVEL_ABOUT_SV[level]}. Lättlästa texter för ${arskursSv(level)}.`,
    notLetter: /[^a-zåäöé' ]+/g,
    index: {
      metaTitle: 'Småböcker att skriva ut för förskoleklass till åk 3',
      metaDescription: 'Småböcker steg för steg, de första ljudenliga, och småböcker med bilder från nivå A och uppåt. Skriv ut, vik ihop och läs, med frågor att prata om till varje bok.',
    },
  },
};
/** a language whose texts have a file of their own: hub-text/<loc>.js (French, Dutch and Norwegian, 2026-12-21) */
function textOf(locale) {
  const own = path.join(__dirname, 'hub-text', `${locale}.js`);
  return TEXT[locale] || (fs.existsSync(own) ? require(own) : null);
}
/** what a Swedish nivå asks of the child, for the meta description */
const LEVEL_ABOUT_SV = {
  A: 'en kort rad på varje sida, ett meningsmönster som upprepas och en tydlig bild',
  B: 'korta meningar och ett mönster som ändras, ofta på sista sidan',
  C: 'korta berättelser och faktaböcker, några sidor med två meningar',
  // (2026-12-21) nivå D to I: the figures are those of LEVELS in gate.sv.js
  D: 'berättelser och faktaböcker med en eller två meningar på varje sida',
  E: 'berättelser och faktaböcker med högst tolv ord på varje sida',
  F: 'berättelser och faktaböcker med upp till tre meningar på varje sida',
  G: 'häften med sju sidor text och upp till tre meningar på varje sida',
  H: 'häften med sju sidor text och upp till fyra meningar på varje sida',
  I: 'häften med sju sidor, längre texter och fler ämnesord',
};
/** the årskurser of a Swedish nivå, from its LEVELS grades (A to C name none: förskoleklass och åk 1) */
function arskursSv(level) {
  const g = (require('./gate.sv.js').LEVELS[level] || {}).grades;
  return !g ? 'förskoleklass och åk 1' : g[0] === g[1] ? `åk ${g[0]}` : `åk ${g[0]} och ${g[1]}`;
}
/** what a German Lesestufe asks of the child, for the meta description */
const LEVEL_ABOUT_DE = {
  A: 'eine kurze Zeile je Seite, ein wiederholtes Satzmuster, ein klares Bild',
  B: 'kurze Sätze, das Satzmuster ändert sich, oft auf der letzten Seite',
  C: 'kleine Geschichten und Sachhefte, manche Seiten mit zwei Sätzen',
  // G2a (2026-12-14): D and E have books; F to I are written for the batches that follow
  D: 'Geschichten und Sachhefte, bis zu zehn Wörter je Seite, Wörter mit St und Sp',
  E: 'Geschichten und Sachhefte, bis zu zwölf Wörter je Seite, Wörter mit ß, ng und nk',
  F: 'Geschichten und Sachhefte, bis zu drei Sätze und fünf Zeilen je Seite',
  G: 'Hefte aus zwei Blättern mit sieben Seiten, bis zu drei Sätze je Seite',
  H: 'Hefte aus zwei Blättern mit sieben Seiten, bis zu vier Sätze je Seite',
  I: 'Hefte aus zwei Blättern mit sieben Seiten, längere Texte und Fremdwörter',
};
/** the Klassen of a German Lesestufe, from its LEVELS grades: Klasse 1, Klasse 1 und 2 (A to C name none: Klasse 1) */
function klasseDe(level) {
  const g = (require('./gate.de.js').LEVELS[level] || {}).grades || [1, 1];
  return g[0] === g[1] ? `Klasse ${g[0]}` : `Klasse ${g[0]} und ${g[1]}`;
}

/** the LEVELS of a language's gate, in order (gate.js for English, gate.<loc>.js where a language has its own) */
function levelsOf(locale) {
  const own = path.join(__dirname, `gate.${locale}.js`);
  return require(fs.existsSync(own) ? own : path.join(__dirname, 'gate.js')).LEVELS;
}
const spellingsBefore = (scope, n) => new Set(scope.stages.filter((s) => s.n < n).flatMap((s) => s.gpc.map((g) => g.split(':')[0])));
/** the spellings a set teaches; one the scope teaches twice (s, th) carries a key word for the sound it says here */
function soundsOf(scope, st, ex = SOUND_EXAMPLE) {
  const before = spellingsBefore(scope, st.n);
  // a stage without new letters is named by its kind of words: Dutch stap 10 "stop en kast" (2026-12-21)
  if (!st.gpc.length && st.phrase) return [{ spelling: st.name }];
  return st.gpc.map((g) => {
    const [spelling, sound] = g.split(':');
    const twice = before.has(spelling) || st.gpc.filter((x) => x.split(':')[0] === spelling).length > 1;
    const word = exampleOf(ex, spelling, sound);
    // (2026-12-21) a silent letter always carries its key word (French "t (petit)")
    return (twice || sound === '_') && word ? { spelling, example: word } : { spelling };
  }).concat((st.endings || []).map((e) => ({ spelling: `-${e}` })))
    // (2026-12-13) the prefixes, suffixes and contractions a set teaches, as US teachers write them
    .concat((st.prefixes || []).map((p) => ({ spelling: `${p}-` })), (st.suffixes || []).map((e) => ({ spelling: `-${e}` })))
    .concat(st.contractions ? [{ spelling: "n't", example: "can't" }, { spelling: "'s", example: "it's" }, { spelling: "'m", example: "I'm" }, { spelling: "'ll", example: "we'll" }] : []);
}

function fitTitle(head, tails) {
  for (const t of tails) { const s = `${head} | ${t}`; if (s.length <= 60) return s; }
  return head;
}
/** "a, b, and c" (American English: the serial comma); "a and b" */
const andList = (xs) => (xs.length <= 2 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')}, and ${xs[xs.length - 1]}`);
const NUMBER_WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
const quoted = (xs) => xs.map((x) => `"${x}"`);

/** the live decks of a language, by page type and book unit (the book id without its hyphens) */
function readLive(file, locale) {
  const byKey = new Map();
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/).filter((l) => l.trim());
  for (const [i, line] of lines.entries()) {
    let d;
    try { d = JSON.parse(line); } catch (e) { throw new Error(`${file}:${i + 1}: not JSON (${e.message})`); }
    if (d.loc !== locale) continue;
    const m = String(d.deck_id || '').match(/-u([a-z0-9]+)$/);
    if (!m || !d.slug || !d.type) throw new Error(`${file}:${i + 1}: a deck without slug, type or a unit in its deck_id`);
    const key = `${d.type}|${m[1]}`;
    if (byKey.has(key) && byKey.get(key).slug !== d.slug) throw new Error(`two live decks of ${d.type} for the book "${m[1]}": ${byKey.get(key).slug}, ${d.slug}`);
    byKey.set(key, { slug: d.slug, title: (d.title && d.title[locale]) || '' });
  }
  return byKey;
}

function buildHubs({ books, scope, live, locale = 'en', levelData = levelsOf(locale) }) {
  const T = textOf(locale);
  if (!T) throw new Error(`build-hubs: no text for the language ${locale}`);
  const unitOf = (id) => id.replace(/-/g, '');
  const units = new Map();
  for (const b of books) {
    if (units.has(unitOf(b.id))) throw new Error(`two books share the unit "${unitOf(b.id)}": ${units.get(unitOf(b.id))}, ${b.id}`);
    units.set(unitOf(b.id), b.id);
  }
  const pageOf = (type, b) => (live.get(`${type}|${unitOf(b.id)}`) || {}).slug || null;
  const booksOn = (b) => ({
    book: pageOf(TYPES.book[b.series], b),
    color: b.series === 'theme' ? pageOf(TYPES.color, b) : null,
    talk: pageOf(TYPES.talk, b),
  });

  const unused = [...live.keys()].filter((k) => !units.has(k.split('|')[1]));
  const sets = [];
  for (const st of scope.stages) {
    const own = books.filter((b) => b.series === 'first' && b.stage === st.n).map((b) => ({ b, pages: booksOn(b) })).filter((x) => x.pages.book);
    if (!own.length) continue;
    const sk = T.skillOf(st);
    if (T.checkSkill) {
    const tokens = new Set(sk.sounds.toLowerCase().split(/[^a-z_/]+/).filter(Boolean));
    const taughtBefore = spellingsBefore(scope, st.n);
    for (const g of st.gpc) {
      const [spelling, sound] = g.split(':');
      // a spelling the scope already taught with another sound (s as /z/) must be named with that sound
      const said = tokens.has(spelling) && (!taughtBefore.has(spelling) || tokens.has(`/${sound}/`) || (exampleOf(SOUND_EXAMPLE, spelling, sound) && tokens.has(exampleOf(SOUND_EXAMPLE, spelling, sound))));
      if (!said) throw new Error(`SET_SKILL[${st.n}].sounds does not name "${spelling}" (${g}) of scope.en.js`);
    }
    }
    // a language whose scope holds letters and kinds of syllable names its chips itself (hub-text/fi.js, 2026-12-24)
    const chips = (s) => (T.soundsOf ? T.soundsOf(s) : soundsOf(scope, s, T.soundExample));
    const sounds = chips(st);
    const description = T.setDescription(st, sk);
    sets.push({
      n: st.n,
      slug: T.setSlug(st.n),
      hasPage: own.length >= MIN_BOOKS,
      skill: sk.skill,
      sounds,
      // a heart word spelled like another word carries its gloss: "live (we live here)" (scope `gloss`, US review 2026-12-13)
      heart: st.heart.map((h) => (st.gloss && st.gloss[h] ? `${h} (${st.gloss[h]})` : h)),
      blends: !!st.blends,
      // the grades a set of grades 1 to 3 is taught in (the pilot's sets name none)
      ...(st.grades ? { grades: st.grades } : {}),
      // the sets before, as the set page names them ("Set 1 (m, s, a, t, p)"): their spellings, each once
      before: scope.stages.filter((s) => s.n < st.n).map((s) => ({ n: s.n, sounds: chips(s) })),
      metaTitle: T.setTitle(st.n, sk),
      metaDescription: description,
      books: own.map(({ b, pages }) => {
        const m = String(b.note || '').match(T.noteLine);
        return { id: b.id, title: b.title, line: m ? m[0] : null, pages };
      }),
    });
  }

  const levels = [];
  for (const level of Object.keys(levelData)) {
    const own = books.filter((b) => b.series === 'theme' && b.level === level).map((b) => ({ b, pages: booksOn(b) })).filter((x) => x.pages.book);
    if (!own.length) continue;
    levels.push({
      level,
      slug: T.levelSlug(level),
      hasPage: own.length >= MIN_BOOKS,
      ...(levelData[level].grades ? { grades: levelData[level].grades } : {}),
      metaTitle: T.levelTitle(level),
      metaDescription: T.levelDescription(level),
      books: own.map(({ b, pages }) => {
        // the words each picture carries, as the Read and Talk page lists them: one phrase when they stand side by
        // side in the page's text ("teddy bear", "ice cream"), else each word apart ("nest", "chicks")
        const words = [];
        // a language may name its pictures itself (hub-text/<loc>.js: French, 2026-12-23)
        if (T.pictureWords) words.push(...T.pictureWords(b));
        else for (const [i, p] of (b.pics || []).entries()) {
          const ws = p.words || [];
          // (2026-12-30) across a comma or a full stop two words are no phrase ("il mare, onda dopo onda")
          const text = String((b.pages || [])[i] || '').replace(/ \| /g, ' ').toLowerCase().split(/[.,;:!?…«»"“”„()–—]+/).map((x) => ` ${x.replace(T.notLetter, ' ')} `.replace(/\s+/g, ' ')).join('\n');
          const phrase = ws.join(' ');
          for (const w of ws.length > 1 && text.includes(` ${phrase.toLowerCase()} `) ? [phrase] : ws) if (w && !words.includes(w)) words.push(w);
        }
        // the cover picture (a picture that is in the book), for the readers room of the homepage
        // (2026-12-21) our own drawings are not served as files: such a book has no cover for that room (theme sachunterricht, and
        // since 2026-12-22 every NEW drawing inside a library theme, e.g. camping/nest; a redrawn library picture has its file)
        const cover = b.cover && b.cover.theme && b.cover.theme !== 'sachunterricht' && b.cover.noun && !ownDrawing(b.cover) ? { theme: b.cover.theme, noun: b.cover.noun } : null;
        return { id: b.id, title: b.title, pictureWords: words, newWords: b.newWords || [], pages, cover };
      }),
    });
  }

  // a language may set the spaces and apostrophes of everything a hub shows (hub-text/<loc>.js finish)
  const SHOWN = new Set(['title', 'metaTitle', 'metaDescription', 'skill', 'line', 'example', 'pictureWords', 'newWords', 'heart']);
  const show = (v, k) => (typeof v === 'string' ? (T.finish && SHOWN.has(k) ? T.finish(v) : v) : Array.isArray(v) ? v.map((x) => show(x, k)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([n, x]) => [n, show(x, n)])) : v);
  return {
    hubs: show({
      locale,
      minBooks: MIN_BOOKS,
      index: (({ metaTitle, metaDescription }) => ({ metaTitle, metaDescription }))(typeof T.index === 'function'
        ? T.index({ top: Math.max(1, ...[...sets, ...levels].map((g) => (g.grades ? g.grades[1] : 1))), firstLevel: (levels[0] || {}).level, lastLevel: (levels[levels.length - 1] || {}).level })
        : T.index),
      sets,
      levels,
    }),
    unused,
  };
}

function main() {
  const args = process.argv.slice(2);
  const liveFile = args.find((a) => !a.startsWith('--'));
  if (!liveFile) { console.error('usage: node scripts/readers/build-hubs.js <live.jsonl> --locale=<loc> [--check] [--out=<path>]'); process.exit(2); }
  // the language is always named, and a file never shrinks to nothing (2026-12-21: a run without --locale wrote 0 books over hubs.en.json)
  const locale = (args.find((a) => a.startsWith('--locale=')) || '').slice(9);
  if (!locale) { console.error('[build-hubs] name the language: --locale=<loc>'); process.exit(2); }
  const out = (args.find((a) => a.startsWith('--out=')) || '').slice(6) || OUT_OF(locale);
  const books = require(`./books.${locale}.js`);
  const scope = require(`./scope.${locale}.js`);
  const { hubs, unused } = buildHubs({ books, scope, live: readLive(liveFile, locale), locale });
  const text = `${JSON.stringify(hubs, null, 1)}\n`;
  const nBooks = hubs.sets.concat(hubs.levels).reduce((n, g) => n + g.books.length, 0);
  const pages = hubs.sets.concat(hubs.levels).filter((g) => g.hasPage).map((g) => g.slug);
  if (!nBooks) { console.error(`[build-hubs] no book of ${locale} is in ${liveFile}: nothing is written`); process.exit(1); }
  if (unused.length) console.warn(`[build-hubs] ${unused.length} live deck(s) belong to no book of books.${locale}.js: ${unused.join(', ')}`);
  if (args.includes('--check')) {
    const now = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
    if (now !== text) { console.error(`[build-hubs] ${path.relative(REPO, out)} is not up to date: run node scripts/readers/build-hubs.js ${liveFile} --locale=${locale}`); process.exit(1); }
    console.log(`[build-hubs] up to date: ${nBooks} books, pages ${pages.join(', ') || '(index only)'}`);
    return;
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, text);
  console.log(`[build-hubs] wrote ${path.relative(REPO, out)}: ${nBooks} books on the hubs; pages: index${pages.length ? `, ${pages.join(', ')}` : ''}`);
}

module.exports = { buildHubs, readLive, MIN_BOOKS, TYPES, TEXT };
if (require.main === module) main();
