'use strict';
/**
 * The Mexican Spanish reading scope (Daily Teaching System, Part 8): the order in which primer grado of primaria meets the letters and the kinds of
 * syllable, in STAGES (on the page: "Etapa"). A minilibro of etapa N uses only the letters, the spellings, the kinds of syllable and the word lengths
 * of etapas 1 to N, and the few words the class knows by sight (`heart`, on the page "Palabras de un vistazo").
 *
 * What it rests on (opened on the web 2026-12-28; addresses in stage-p/es/rdr1/SOURCES.md):
 *   - SEP, Programa sintético de la Fase 3 (1.º and 2.º), Lenguajes, contenido 6 (frontend/content/curricula/es/framework.json): "Asocia los sonidos
 *     vocálicos con sus letras correspondientes, así como los sonidos consonánticos más significativos para ellos, o más usuales en su lengua"
 *     (F3.LEN.6.G1.4: vowels, then the usual consonants); "Comprende que cada letra tiene varias posibilidades de escritura: mayúsculas, minúsculas"
 *     (F3.LEN.6.G1.3); "Reconoce letras que pueden relacionarse con sonidos diferentes, así como sonidos equivalentes que pueden relacionarse con letras
 *     distintas" (F3.LEN.6.G2.3: c, g, b/v, s/c/z, ll/y). The programme names no order of letters.
 *   - SEP, "Múltiples lenguajes. Trazos y palabras. Primer grado" (free textbook, edition 2025): the pages of the first months are printed in letra de
 *     molde with capital AND small letters, and the child puts syllables in order (me-lón, pi-ña, man-za-na). So there is NO capitals switch here.
 *   - A plan of the year for reading in primer grado made by Mexican teachers (codiseño, 2023), looked at for the order only: vowels, m, l, p, s, t, n,
 *     r, rr, c, d, v, b, f, j, g, gue, güe, ñ, h, ll, k, qu, y, z, x, w, then dr tr, bl br, cl cr, fl fr, gl gr, pl pr. The UNICEF Mexico guide
 *     "Metodología NEM Akelius" gives the reason most plans share: first the consonants that can be said alone, each practised with the five vowels.
 *
 * The order here. After the vowels (1) two consonants an etapa, each with ma me mi mo mu: M L (2), P S (3), T N (4), so sentences exist from the second
 * etapa. Then the syllable that a consonant closes (5: el, un, sol, con): early, because no Spanish sentence lives without el, un, los, es. R with its two
 * sounds and RR (6). D and two vowels in one syllable (7: pie, rue-da, sie-te). B and V, one sound (8). From here the spellings that belong together: ca co
 * cu with que qui (9), ga go gu with gue gui (10), F CH Ñ (11), J with ge gi, one sound (12), LL and Y, one sound (13), H without a sound and Z with
 * ce ci, which in Mexico sounds like S (14). 15 two consonants before the vowel (tra, bla: las sílabas trabadas) and a consonant that closes a syllable
 * only in few words (doc-tor). 16 güe güi and X K W with the words other languages gave (kiwi, taxi, México: here x sounds like j). 17 words of five
 * syllables and more.
 *
 * STRESS is written in Spanish: the accent mark (tilde) says where the voice is strong whenever the word does not follow the rule, so an accented vowel is
 * read from the first etapa on (mamá, Lía) and no word waits because of its stress. Words of three syllables come at etapa 3, of four at etapa 9.
 *
 * Codes the checker finds in a word: a letter of its own; cerrada (n s l r m d z j close the syllable); diptongo (two vowels in one syllable, also y at the
 * end: soy); rr; ca (c before a o u or a consonant); qu; ga; gue; ch; ge; ll; ce; h; trabada; grupo (any other closing consonant, or two of them); güe;
 * and the number of syllables (`length`).
 * `heart`: words of the first sentences the class reads by sight until their letters are taught; each leaves the list then.
 * `lines`: how the companion page shows what is new. Grades: 1 = primer grado (etapas 1 to 14 September to April), 15 the end of primer grado, 16 primer to
 * segundo grado, 17 segundo grado.
 */
module.exports = {
  locale: 'es',
  stages: [
    { n: 1, name: 'a e i o u', grades: [1, 1], codes: ['a', 'e', 'i', 'o', 'u'], length: 2, heart: ['y'], lines: ['a, e, i, o, u'] },
    { n: 2, name: 'm l', grades: [1, 1], codes: ['m', 'l'], heart: ['el', 'es', 'no'], lines: ['ma me mi mo mu', 'la le li lo lu'] },
    { n: 3, name: 'p s', grades: [1, 1], codes: ['p', 's'], length: 3, heart: ['un', 'en'], lines: ['pa pe pi po pu', 'sa se si so su'] },
    { n: 4, name: 't n', grades: [1, 1], codes: ['t', 'n'], heart: ['de', 'con'], lines: ['ta te ti to tu', 'na ne ni no nu'] },
    { n: 5, name: 'el, un, sol', grades: [1, 1], codes: ['cerrada'], heart: ['que', 'qué', 'dice'], lines: ['sílabas que cierran:', 'el, un, sol, mes'] },
    { n: 6, name: 'r rr', grades: [1, 1], codes: ['r', 'rr'], heart: ['ya', 'hay', 'muy'], lines: ['ra re ri ro ru', 'rra rre rri rro rru'] },
    { n: 7, name: 'd, ie y ue', grades: [1, 1], codes: ['d', 'diptongo'], heart: ['yo'], lines: ['da de di do du', 'pie, rueda, seis'] },
    { n: 8, name: 'b v', grades: [1, 1], codes: ['b', 'v'], heart: ['niña', 'niño'], lines: ['ba be bi bo bu', 'va ve vi vo vu'] },
    { n: 9, name: 'ca, co, cu y que, qui', grades: [1, 1], codes: ['ca', 'qu'], length: 4, heart: ['hoy'], lines: ['ca co cu', 'que qui'] },
    { n: 10, name: 'ga, go, gu y gue, gui', grades: [1, 1], codes: ['ga', 'gue'], heart: ['ahora'], lines: ['ga go gu', 'gue gui'] },
    { n: 11, name: 'f, ch y ñ', grades: [1, 1], codes: ['f', 'ch', 'ñ'], heart: ['hace'], lines: ['fa fe fi fo fu', 'cha che, ña ñe'] },
    { n: 12, name: 'j y ge, gi', grades: [1, 1], codes: ['j', 'ge'], heart: [], lines: ['ja je ji jo ju', 'ge gi'] },
    { n: 13, name: 'll y', grades: [1, 1], codes: ['ll', 'y'], heart: [], lines: ['lla lle lli llo llu', 'ya ye yo yu'] },
    { n: 14, name: 'h, z y ce, ci', grades: [1, 1], codes: ['h', 'z', 'ce'], heart: [], lines: ['ha he hi ho hu', 'za zo zu, ce ci'] },
    { n: 15, name: 'sílabas trabadas', grades: [1, 1], codes: ['trabada', 'grupo'], heart: [], lines: ['sílabas trabadas:', 'tra, bra, pla, blo'] },
    { n: 16, name: 'güe, güi, x, k y w', grades: [1, 2], codes: ['güe', 'x', 'k', 'w'], heart: [], lines: ['güe güi', 'x, k, w'] },
    { n: 17, name: 'palabras largas', grades: [2, 2], codes: [], length: 12, heart: [], lines: ['palabras largas:', 're-fri-ge-ra-dor'] },
  ],
};
