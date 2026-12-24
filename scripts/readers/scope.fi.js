'use strict';
/**
 * The Finnish reading scope (Daily Teaching System, Part 8): the order in which 1. luokka (and the first weeks of 2. luokka)
 * meets the letters and the ways a syllable is built, in STAGES (on the page: "Vaihe"). A tavutettu minikirja of stage N uses
 * only the letters, the kinds of syllable and the word lengths of stages 1 to N, and the few words read whole (`heart`).
 *
 * Finnish is nearly one letter = one sound, so letters are only half of the ladder. The other half is LENGTH and SYLLABLE: a child
 * who knows every letter still has to learn that tuli, tuuli and tulli are three words, that kis-sa keeps its s for two
 * syllables, that lu-ke-a has three syllables and kenkä no n. Every letter stage therefore also brings one new kind of syllable.
 *
 * What it rests on (all opened on the web 2026-12-24):
 *   - Perusopetuksen opetussuunnitelman perusteet 2014, suomen kieli ja kirjallisuus, vuosiluokat 1-2, "Tekstien tulkitseminen":
 *     "Opetellaan lukemaan ja harjoitellaan siinä tarvittavia käsitteitä äänne, kirjain, tavu, sana, virke …"
 *     (frontend/content/curricula/fi/framework.json). The curriculum names no order of letters.
 *   - LukiMat (Niilo Mäki Instituutti and the University of Jyväskylä), "Lukivalmiuksien opettaminen",
 *     https://www.lukimat.fi/lukeminen/tietopalvelu/lukemaan-opettaminen-1/lukivalmiuksien-opettaminen.html :
 *     vowels first, because they are easy to hear alone, and their length (short, long) is noticed early; then the voiced consonants
 *     that can be held (s, n, m, r, l); h, j, v only with vowels and in words; letters in the order of how common they are, so
 *     that words can be built as soon as possible; every new letter is joined to those already known; the length of a consonant is
 *     practised at the syllable boundary (tat-ti).
 *   - LukiMat, "Lukemaan opettamisen perusteita",
 *     https://www.lukimat.fi/lukeminen/vanhemmalle/1-2-1-lukemaan-ja-kirjoittamaan-opettamisen-periaatteet.html : the usual method is
 *     KÄTS (kirjain, äänne, tavu, sana): two sounds are glided into a syllable, then syllables into words; "Tuttuja sanoja voi
 *     tunnistaa myös kokonaisina sanahahmoina"; the same text is read several times.
 *   - Opetushallitus, Moi, opettajan opas, https://www.oph.fi/fi/oppimateriaali/moi-opettajan-opas : one open, free order of letters:
 *     A I U S N E O L R M T Ä P K J V H Y Ö D. Opetushallitus, Aasta se alkaa,
 *     https://www.oph.fi/fi/oppimateriaali/aasta-se-alkaa/kirjaimet : capital and small letters are taught together from the start.
 *   - An open school plan for 1. luokka (Ulvila, Vanhankylän koulu,
 *     https://peda.net/ulvila/peruskoulut/vanhankyl%C3%A4n-koulu/luokat/arkistoidut/l22/1-a2/otjs ): "A, I, M, S, U, O, N, E, R, Ä ja L",
 *     with them the diphthongs ai, ui, oi, ou, uo and the difference between a and aa; two-letter syllables are read first and then
 *     "lihotetaan" to three letters.
 *   - Kielitoimiston ohjepankki, "Tavutus: yleisperiaatteet", https://kielitoimistonohjepankki.fi/ohje/tavutus-yleisperiaatteet/ and its two
 *     sister pages (sanan alussa; ensitavua pidemmällä): the rules of syllables, see gate.fi.js.
 * There is no one common order: every aapinen has its own, and none is copied or named here. Shared by all the open sources: a, i,
 * u, s first, then the letters of the most common words, d late, the loan letters last.
 *
 * The order here. Kept apart: n (3) and m (3) stand together because Finnish needs both at once (on, minä); u (1) and y (8), a (1) and
 * ä (5), o (2) and ö (8), t (4) and d (8), k (5) and g (15), p (6) and b (15) are far from each other. Each stage's syllable:
 *   1 short open syllables (sa, si, su) · 2 the long vowel (saa, sii-li) · 3 a consonant that closes the syllable (on, sen, En-sio)
 *   · 4 diphthongs that end in i (ai, ei, oi, ui; äi at 5, yi and öi at 8) · 5 the letters ä and k (no new syllable) · 6 diphthongs that end in u · 7 ie and uo ·
 *   8 yö and the diphthongs that end in y · 9 and 10 the double consonant, first the ones that can be held (kis-sa), then the stops
 *   (tyt-tö) · 11 three syllables · 12 two vowels that do NOT belong together (ko-e, lu-ke-a: the partitives and the basic form of
 *   verbs) · 13 äng-äänne (kenkä, kengät) · 14 four syllables · 15 the letters of loan words · 16 consonants side by side in ONE syllable
 *   (tont-tu, trak-to-ri) · 17 compound words, and words of five syllables or more.
 *
 * Grades (`grades`, 1 = 1. luokka): stages 1 to 8 the autumn of 1. luokka (about two letters a week from mid-August, all common letters by
 * Christmas), 9 to 14 the spring, 15 and 16 late spring or the start of 2. luokka, 17 2. luokka.
 *
 * `letters`: the letters of the stage. `syllable`: codes gate.fi.js finds in a word (long, closed, dip-i, dip-u, dip-ie, dip-y, double, double-stop,
 * hiatus, nk, onset, coda); `length`: the most syllables a word may have from that stage on; `compound`: yhdyssanat from here.
 * `heart`: Finnish needs no sight words as English does: every Finnish word can be sounded out. But a child who knows eight letters
 * cannot yet read "ja", and a story without on, ja, ei and hän does not exist. So exactly four words are read whole for a while, each
 * only until its letters are taught: on (readable from stage 3), ja (7), ei (4), hän (7). After stage 6 the list is empty for good: from
 * stage 7 on every word of every book can be sounded out. On the page they stand as "Tutut sanat".
 *
 * TAVUVIIVAT (syllable hyphens), decided here (`hyphens`), printed by the engine, never typed into a book:
 *   'all'  stages 2 to 10: every word of two syllables is printed ta-lo, as all first-year books in Finland do
 *   'long' stages 11 to 14: only words of three syllables or more (o-me-na, but kissa)
 *   none   stages 15 to 17: words as everywhere else.
 * The reason: beginners put a word together from syllables, and the hyphen shows a child where kis-sa and lu-ke-a divide. But hyphens slow
 * down children who already read whole words, in 1. luokka too, and most in long words (Häikiö, Hyönä & Bertram 2015, Journal of Cognitive
 * Psychology; Häikiö, Bertram & Hyönä 2016, Reading and Writing 29, https://link.springer.com/article/10.1007/s11145-015-9584-x). So they
 * fade out along the ladder, and the companion page (Lue ja juttele) ALWAYS prints the same text without hyphens: the child reads
 * the book in syllables first and then the same text as ordinary text.
 */
module.exports = {
  locale: 'fi',
  stages: [
    { n: 1, name: 'a i u s', grades: [1, 1], letters: ['a', 'i', 'u', 's'], syllable: [], length: 2, hyphens: 'all', heart: [] },
    { n: 2, name: 'o l e', also: 'aa, ii, uu, oo, ee', grades: [1, 1], letters: ['o', 'l', 'e'], syllable: ['long'], hyphens: 'all', heart: ['on', 'ja'] },
    { n: 3, name: 'n m', also: 'tavun lopussa: on, sen', grades: [1, 1], letters: ['n', 'm'], syllable: ['closed'], hyphens: 'all', heart: ['ei'] },
    { n: 4, name: 't r', also: 'ai, ei, oi, ui', grades: [1, 1], letters: ['t', 'r'], syllable: ['dip-i'], hyphens: 'all', heart: ['hän'] },
    { n: 5, name: 'ä k', also: 'ää, äi', grades: [1, 1], letters: ['ä', 'k'], syllable: [], hyphens: 'all', heart: [] },
    { n: 6, name: 'p v', also: 'au, ou, eu, iu', grades: [1, 1], letters: ['p', 'v'], syllable: ['dip-u'], hyphens: 'all', heart: [] },
    { n: 7, name: 'h j', also: 'ie, uo', grades: [1, 1], letters: ['h', 'j'], syllable: ['dip-ie'], hyphens: 'all', heart: [] },
    { n: 8, name: 'y ö d', also: 'yö, äy, öy, öi', grades: [1, 1], letters: ['y', 'ö', 'd'], syllable: ['dip-y'], hyphens: 'all', heart: [] },
    { n: 9, name: 'll, mm, nn, rr, ss', lines: ['ll, mm, nn,', 'rr, ss'], grades: [1, 1], letters: [], syllable: ['double'], hyphens: 'all', heart: [] },
    { n: 10, name: 'kk, pp, tt', grades: [1, 1], letters: [], syllable: ['double-stop'], hyphens: 'all', heart: [] },
    { n: 11, name: 'kolme tavua', lines: ['kolme tavua:', 'o-me-na'], grades: [1, 1], letters: [], syllable: [], length: 3, hyphens: 'long', heart: [] },
    { n: 12, name: 'tavuraja: lu-ke-a', lines: ['vokaalien välissä', 'tavuraja: lu-ke-a'], grades: [1, 1], letters: [], syllable: ['hiatus'], hyphens: 'long', heart: [] },
    { n: 13, name: 'nk ja ng', grades: [1, 1], letters: [], syllable: ['nk'], hyphens: 'long', heart: [] },
    { n: 14, name: 'neljä tavua', lines: ['neljä tavua:', 'pe-ru-noi-ta'], grades: [1, 1], letters: [], syllable: [], length: 4, hyphens: 'long', heart: [] },
    { n: 15, name: 'b f g', also: 'ja muut vieraat kirjaimet', grades: [1, 2], letters: ['b', 'f', 'g', 'c', 'q', 'w', 'x', 'z', 'å', 'š', 'ž'], syllable: [], hyphens: null, heart: [] },
    { n: 16, name: 'konsonantteja peräkkäin', lines: ['konsonantteja', 'peräkkäin:', 'tonttu, traktori'], grades: [1, 2], letters: [], syllable: ['onset', 'coda'], hyphens: null, heart: [] },
    { n: 17, name: 'yhdyssanat', also: 'ja pitkät sanat', grades: [2, 2], letters: [], syllable: [], length: 12, compound: true, hyphens: null, heart: [] },
  ],
};
