'use strict';
/**
 * The Italian reading scope (Daily Teaching System, Part 8): the order in which classe prima meets the letters and the ways a syllable is
 * built, in STAGES (on the page: "Tappa"). A libretto of tappa N uses only the letters, the spellings, the kinds of syllable and the word
 * lengths of tappe 1 to N, and the few words the class knows by sight (`heart`, on the page "Parole da riconoscere").
 *
 * What it rests on (opened on the web 2026-12-28; addresses in stage-p/it/rdr1/SOURCES.md):
 *   - Indicazioni nazionali 2025 (D.M. 221 of 9 December 2025, in force for classe prima from 2026/27), italiano, goals at the end of classe
 *     terza: "Saper leggere i caratteri tipografici usati nei libri di testo e di lettura"; "conoscere i fonemi e grafemi difficili";
 *     the accent of è, the h of ho; "utilizzare la divisione in sillabe"; the 26 letters with J, K, W, X, Y
 *     (frontend/content/curricula/it/framework.json, ITA25.1 to ITA25.7). No order of letters is named; nor was one in the Indicazioni of 2012.
 *   - Ministero dell'Istruzione, Linee guida per il diritto allo studio degli alunni con DSA (2011, D.M. 5669), 4.2 Scuola primaria, p. 15,
 *     quoted by the Associazione Italiana Dislessia (27 March 2025): "qualunque metodo si adotti, sarebbe auspicabile iniziare con lo stampato
 *     maiuscolo, la forma di scrittura percettivamente più semplice"; and p. 11: the syllable has "un legame naturale con la produzione verbale".
 *   - Three yearly plans for classe prima, looked at for what they SHARE, none copied or named on a page: vowels first; then the consonants
 *     that make many two-syllable words, M and L early, about two a week; T, D, B, Z, V, F in the late autumn; from January the hard and soft
 *     sounds of C and G, then gn, gli, sc, qu, cu, cqu, the double consonants, the other spellings, J K W X Y last.
 *
 * The order here. After the five vowels (1) the consonants a child can hold (mmm, lll, sss, nnn, rrr, vvv, fff), so that two sounds glide into a
 * syllable; each is met with all five vowels (ma me mi mo mu). Every tappa has two letters, one of them met before in few words, so every
 * tappa gives sentences. Kept apart: M (2) from N (3), T (5) from D (6), V (4) from F (6), P (5) and D (6) from B (7), S (3) from Z (7). Then the syllable grows: 8 a consonant closes it (al-to, con, per), 9 and 10 the two sounds of c and g,
 * 11 and 12 the spellings with two and three letters, 13 le doppie (pal-la: heard, not only seen), 14 two or three consonants in front of the vowel
 * (tre, pa-sta, stra-da), 15 the signs that change a word without a sound of their own (h of ho, the accent of città, the apostrophe of l’ape), 16
 * the letters that came with words of other languages, 17 words of five syllables and more.
 *
 * STAMPATO MAIUSCOLO (`caps`): the libretti of tappe 1 to 7 print in capitals, from September to Christmas, because that is the letter the class
 * reads and writes then; from tappa 8 (January) in stampato minuscolo. The books hold ordinary Italian; the engine prints the capitals
 * (gate.it.js `caps`, types/_shared/reader-book.js). Tappa 8 brings no new letter on purpose: the new thing is the small print.
 *
 * STRESS. Italian does not write the stress inside a word, but most words have it on the last syllable but one (piane), so a child who reads
 * ta-vo-lo syllable by syllable first says tavólo. Words with the stress further back (sdrucciole: tavolo, sabato) wait for tappa 10; in
 * words.it.js they carry an accent on the stressed vowel ('tàvolo'), which no page prints. Words of four syllables wait for tappa 10 too, of
 * three for tappa 3.
 *
 * Codes the checker finds in a word: closed (a consonant ends the syllable); c-dura (ca co cu chi che, ga go gu ghi ghe); c-dolce (ce ci cia, ge gi
 * gia); gn, gli, sc (sce sci scia); qu, cu (cuo cuo-re), cqu; doppia; gruppo (two or three consonants before a vowel); h, accento, apostrofo;
 * straniera (j k w x y, or a word that ends in a consonant other than n, l, r); sdrucciola; and the number of syllables (`length`).
 * `heart`: words of the first sentences that the class reads by sight until their spelling is taught; each leaves the list then.
 * `lines`: how the companion page shows what is new. Grades: 1 = classe prima (tappe 1 to 14 September to May), 15 and 16 at the end of classe
 * prima or the start of classe seconda, 17 classe seconda.
 */
module.exports = {
  locale: 'it',
  stages: [
    { n: 1, name: 'a e i o u', grades: [1, 1], caps: true, letters: ['a', 'e', 'i', 'o', 'u'], codes: [], length: 2, heart: ['è'], lines: ['A, E, I, O, U'] },
    { n: 2, name: 'm l', grades: [1, 1], caps: true, letters: ['m', 'l'], codes: [], heart: ['il', 'mamma'], lines: ['MA ME MI MO MU', 'LA LE LI LO LU'] },
    { n: 3, name: 's n', grades: [1, 1], caps: true, letters: ['s', 'n'], codes: [], length: 3, heart: ['un', 'non', 'c’è'], lines: ['SA SE SI SO SU', 'NA NE NI NO NU'] },
    { n: 4, name: 'r v', grades: [1, 1], caps: true, letters: ['r', 'v'], codes: [], heart: ['in', 'sì'], lines: ['RA RE RI RO RU', 'VA VE VI VO VU'] },
    { n: 5, name: 'p t', grades: [1, 1], caps: true, letters: ['p', 't'], codes: [], heart: ['papà', 'con'], lines: ['PA PE PI PO PU', 'TA TE TI TO TU'] },
    { n: 6, name: 'f d', grades: [1, 1], caps: true, letters: ['f', 'd'], codes: [], heart: ['per', 'nonno'], lines: ['FA FE FI FO FU', 'DA DE DI DO DU'] },
    { n: 7, name: 'b z', grades: [1, 1], caps: true, letters: ['b', 'z'], codes: [], heart: ['nonna', 'che'], lines: ['BA BE BI BO BU', 'ZA ZE ZI ZO ZU'] },
    { n: 8, name: 'al, in, per', grades: [1, 1], letters: [], codes: ['closed'], heart: ['ha', 'più'], lines: ['sillabe chiuse:', 'al, in, per'] },
    { n: 9, name: 'ca, chi e ga, ghi', grades: [1, 1], letters: ['c', 'g'], codes: ['c-dura'], heart: ['ho'], lines: ['ca co cu chi che', 'ga go gu ghi ghe'] },
    { n: 10, name: 'ci, ce e gi, ge', grades: [1, 1], letters: [], codes: ['c-dolce', 'sdrucciola'], length: 4, heart: ['perché'], lines: ['ci ce cia cio ciu', 'gi ge gia gio giu'] },
    { n: 11, name: 'gn, gli e sc', grades: [1, 1], letters: [], codes: ['gn', 'gli', 'sc'], heart: [], lines: ['gn, gli', 'sci, sce'] },
    { n: 12, name: 'qu, cu e cqu', grades: [1, 1], letters: ['q'], codes: ['qu', 'cu', 'cqu'], heart: [], lines: ['qu, cu, cqu'] },
    { n: 13, name: 'le doppie', grades: [1, 1], letters: [], codes: ['doppia'], heart: [], lines: ['le doppie:', 'mm, tt, ll …'] },
    { n: 14, name: 'tr, st e str', grades: [1, 1], letters: [], codes: ['gruppo'], heart: [], lines: ['tr, br, gr', 'st, sp, str'] },
    { n: 15, name: 'h, accento e apostrofo', grades: [1, 2], letters: ['h'], codes: ['accento', 'apostrofo'], heart: [], lines: ['ho, hai, ha', 'città, l’ape'] },
    { n: 16, name: 'j k w x y', grades: [1, 2], letters: ['j', 'k', 'w', 'x', 'y'], codes: ['straniera'], heart: [], lines: ['j, k, w, x, y'] },
    { n: 17, name: 'parole lunghe', grades: [2, 2], letters: [], codes: [], length: 12, heart: [], lines: ['parole lunghe:', 'ar-co-ba-le-no'] },
  ],
};
