'use strict';
/**
 * The Brazilian Portuguese reading scope (Daily Teaching System, Part 8): the order in which the 1º ano do ensino fundamental meets the letters and the kinds
 * of syllable, in STAGES (on the page: "Etapa"). A livrinho of etapa N uses only the letters, the spellings, the kinds of syllable and the word lengths of
 * etapas 1 to N, and the few words the class reads as a whole (`heart`, on the page "Palavras frequentes").
 *
 * What it rests on (opened 2026-12-28; addresses in stage-p/pt/rdr1/SOURCES.md):
 *   - BNCC (frontend/content/curricula/pt/framework.json): EF01LP05, EF01LP07, EF01LP08 (letters and syllables stand for sounds, 1º ano); EF01LP11 (letters in
 *     print and cursive, capital and small, 1º ano); EF12LP01 (new words are decoded with precision, "palavras de uso frequente" read as a whole, by heart:
 *     hence the name of the `heart` words); EF02LP03 (first the regular letters f v t d p b, then c and q, final e and o), EF02LP04 (CV, V, CVC, then CCV),
 *     EF02LP05 (nasal marks: til, m, n: ONE goal, so one etapa here), EF03LP01 (c/qu, g/gu, r/rr, s/ss), EF03LP03 (lh, nh, ch). The BNCC names no order
 *     of letters; the plans of cities that were looked at name none either. The codes give the order of the DIFFICULTIES, which is kept here.
 *   - Letra bastão first: MEC/SEB and Ceale/UFMG, "Capacidades da alfabetização" (Coleção Instrumentos da Alfabetização 2, 2005), p. 46-48: studies recommend
 *     capitals of print alone in the first moments, until the child knows all letters; for independent reading they suit best, since each letter stands apart.
 *   - Brazilian classrooms begin with the vowels and their meetings (ai, eu, oi, ui) and then the "famílias silábicas".
 *
 * The order here. 1 the vowels and two vowels in one breath (ai, eu, oi). Then two letters an etapa, each with ma me mi mo mu: M L (2) can be held long; P V (3)
 * bring papai, vovó and the past tense (pulou, viu); T N (4); B and S at the start (5); D F (6); R, strong at the start and weak in the middle (7); C and G
 * before a o u (8); J X Z (9). Kept apart: P (3) from B (5), T (4) from D (6), V (3) from F (6), M (2) from N (4), S (5) from Z (9), C (8) from G only by the
 * tail. Then the syllable grows: 10 s l r z close it (as, sol, mar, luz); 11 the sounds that go through the nose (ã, ão, an, em); 12 rr, ss and the s between
 * vowels that sounds like z; 13 h without a sound and ch, nh, lh; 14 ce ci ç and ge gi; 15 que qui, gue gui, qua; 16 two consonants before the vowel (tra, bla:
 * the "encontros consonantais"); 17 x with its other sounds, sc, xc, k w y, a consonant without its vowel (pneu) and words of five syllables and more.
 *
 * LETRA BASTÃO (`caps`): the livrinhos of etapas 1 to 9 print in capitals, from February to the July holidays; from etapa 10 (August) in small print. The books
 * hold ordinary Portuguese; the engine prints the capitals, with accents and til (gate.pt.js `caps`). Etapa 10 brings no new letter: the small print is new.
 *
 * STRESS is written in Portuguese whenever a word does not follow the rule, so a letter with an accent (á â é ê í ó ô ú, à) is read from the first etapa on; the
 * til waits for etapa 11. Words of three syllables come at etapa 3, of four at etapa 9. What Brazil says in its own ways (t and d before i, the final e and o,
 * the l and the r that close a syllable) is never the task of a page: these letters are read as each region says them.
 *
 * Codes the checker finds in a word: a letter of its own; fecha (s l r z close the syllable); nasal (m, n close it); til; rr; ss; s-z (s between vowels); h, ch,
 * nh, lh; ca (c before a o u or a consonant); ce; ç; ga; ge; que; gue; grupo; x2 (x that does not sound like ch); sc (sc, sç, xc before e i); üe (the u of
 * pinguim is heard); muda (a consonant without its vowel); k (k w y and foreign words); and the number of syllables (`length`).
 * «muito» is said with a nasal vowel nobody writes, so it is never sounded out: a word read as a whole, from etapa 11 (gate line L5).
 * `heart`: words of the first sentences the class reads as a whole until their letters are taught; each leaves the list then.
 * `lines`: how the companion page shows what is new. Grades: 1 = 1º ano (etapas 1 to 15 February to November), 16 the end of the 1º ano to the 2º, 17 2º ano.
 */
module.exports = {
  locale: 'pt',
  stages: [
    { n: 1, name: 'a e i o u', grades: [1, 1], caps: true, codes: ['a', 'e', 'i', 'o', 'u'], length: 2, heart: [], lines: ['A, E, I, O, U', 'AI, EI, OI, EU'] },
    { n: 2, name: 'm l', grades: [1, 1], caps: true, codes: ['m', 'l'], heart: ['não', 'um', 'mamãe'], lines: ['MA ME MI MO MU', 'LA LE LI LO LU'] },
    { n: 3, name: 'p v', grades: [1, 1], caps: true, codes: ['p', 'v'], length: 3, heart: ['com', 'de'], lines: ['PA PE PI PO PU', 'VA VE VI VO VU'] },
    { n: 4, name: 't n', grades: [1, 1], caps: true, codes: ['t', 'n'], heart: ['em', 'tem', 'do', 'da'], lines: ['TA TE TI TO TU', 'NA NE NI NO NU'] },
    { n: 5, name: 'b s', grades: [1, 1], caps: true, codes: ['b', 's'], heart: ['que', 'diz', 'sim'], lines: ['BA BE BI BO BU', 'SA SE SI SO SU'] },
    { n: 6, name: 'd f', grades: [1, 1], caps: true, codes: ['d', 'f'], heart: ['está', 'quem', 'mais'], lines: ['DA DE DI DO DU', 'FA FE FI FO FU'] },
    { n: 7, name: 'r', grades: [1, 1], caps: true, codes: ['r'], heart: ['minha', 'bem', 'quer'], lines: ['RA RE RI RO RU', 'RATO, ARARA'] },
    { n: 8, name: 'ca, co, cu e ga, go, gu', grades: [1, 1], caps: true, codes: ['ca', 'ga'], heart: ['aqui', 'dois'], lines: ['CA CO CU', 'GA GO GU'] },
    { n: 9, name: 'j x z', grades: [1, 1], caps: true, codes: ['j', 'x', 'z'], length: 4, heart: ['hoje', 'três'], lines: ['JA JE JI JO JU', 'XA XE XI XO XU', 'ZA ZE ZI ZO ZU'] },
    { n: 10, name: 'as, sol, mar', grades: [1, 1], codes: ['fecha'], heart: ['olha', 'outro', 'outra'], lines: ['sílabas fechadas:', 'as, sol, mar, luz'] },
    { n: 11, name: 'ão, an, em', grades: [1, 1], codes: ['til', 'nasal'], heart: ['você', 'muito', 'muita'], lines: ['ã, ão, ãe, õe', 'an en in on un, em'] },
    { n: 12, name: 'rr, ss e s de casa', grades: [1, 1], codes: ['rr', 'ss', 's-z'], heart: ['ninguém'], lines: ['rr, ss', 's entre vogais: casa'] },
    { n: 13, name: 'h, ch, nh e lh', grades: [1, 1], codes: ['h', 'ch', 'nh', 'lh'], heart: ['dentro'], lines: ['ho, cha, nha, lha', 'o h sozinho não tem som'] },
    { n: 14, name: 'ce, ci, ç e ge, gi', grades: [1, 1], codes: ['ce', 'ç', 'ge'], heart: ['sempre'], lines: ['ce ci, ça ço çu', 'ge gi'] },
    { n: 15, name: 'que, qui e gue, gui', grades: [1, 1], codes: ['que', 'gue'], heart: [], lines: ['que qui, qua', 'gue gui'] },
    { n: 16, name: 'encontros consonantais', grades: [1, 2], codes: ['grupo'], heart: [], lines: ['tra, bre, pri, cro', 'pla, flo, blu, cli'] },
    { n: 17, name: 'x, k, w, y e palavras longas', grades: [2, 2], codes: ['x2', 'sc', 'üe', 'muda', 'k'], length: 12, heart: [], lines: ['x de táxi e de exame', 'palavras longas: he-li-cóp-te-ro'] },
  ],
};
