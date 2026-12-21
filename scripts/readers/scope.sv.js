'use strict';
/**
 * The Swedish reading scope (Daily Teaching System, Stage F): the order in which a Swedish förskoleklass and
 * årskurs 1 introduce the letters and their sounds (ljudningsordningen), in STAGES. A ljudningsbar text of stage N
 * uses only the correspondences of stages 1 to N and the heart words taught up to N.
 *
 * Method: the ljudningsordning that most Swedish ABC-böcker and first readers share. Swedish spelling lies close to
 * the sound, so children read by ljudning (sounding out and blending) from the first weeks. The order starts with
 * letters whose sounds can be held long (ljudas långt): the vowels and s, l, r, m, n, f, v, j, so a child can glide
 * from sound to sound without a break (sss-ooo-lll becomes sol). The stop sounds (t, k, d, g, p, b), which cannot be
 * drawn out and make blending harder, come in one at a time once blending is secure. Letters that look or sound
 * alike stand in different stages (m and n, u and n, b, d and p, e and ä, o and å, i and y), and every stage gives
 * many words that can be pictured (sol, ris, ren, mus, ko, hus, gås, bil). In the first stages the vowels are long
 * (one consonant after the vowel: sol, mat, hus); the short vowel and dubbelteckning come last.
 *
 * Grades: förskoleklassen meets stages 1 and 2 playfully (sound, shape, the first words to blend). Årskurs 1 repeats
 * them in the autumn, now with writing and their heart words, and goes on through stage 9 across the year (stages
 * 3-4 before the jullov, 5-6 after it, 7-9 in spring); it ends by HEARING long and short vowels (stage 10).
 * Årskurs 2 writes the short vowel and dubbelteckning (stages 10 and 11) in the autumn and the ng-, sj-, tj- and
 * j-ljud (stages 12 to 15) after the jullov; these stages are listed so that the texts of årskurs 2 can be checked.
 *
 * Codes ("spelling:sound"): a consonant letter stands for its own sound (s:s); c:s and z:s (cykel, zebra), x:ks,
 * w:v, q:k. A doubled vowel code is the LONG vowel (aa = the a of mat, ee = ek, ii = is, oo = the o of sol, uu = hus,
 * yy = by, åå = gå, ää = äta, öö = öra), a single code the SHORT vowel (a = katt, e = vecka, i = sill, o = ost,
 * u = buss, y = mygga, å = åtta, ä = häst, ö = mössa); o:å and o:åå are an o read as å (som, kom; sova). Two-letter
 * sounds: ng = the ng of ring, ngk = the nk of bank, ngn = the gn of regn; sj = the sj-ljud (sjö, sked, skjorta,
 * stjärna); tj = the tj-ljud (tjugo, kyrka, kjol); j = the j-ljud also when it is spelled g, gj, hj, dj or lj.
 * The codes are for a later checker and are never shown to a teacher.
 *
 * `blends`: from that stage a word may have two consonants side by side that each keep their sound, at the start
 * (sten, tre, stol, kvast) or after the vowel (Nils, häst, hand). Before two DIFFERENT consonants the vowel is short,
 * but it is spelled with the same letter and the child sounds out every letter, so there it counts as the vowel
 * already taught (the ä of häst is the ä of stage 5). What waits is the DOUBLE consonant (katt, glass, säck: stage
 * 11). Stage 10 makes the long/short contrast explicit and from then on also accepts a short vowel before one
 * consonant (han, kan, den, som, kom).
 * `soft`: a correspondence read only before a soft vowel (e, i, y, ä, ö): sk:sj, k:tj, g:j (sked, kyrka, get).
 * Before a hard vowel (a, o, u, å) sk, k and g keep their hard sounds (skola, katt, gata).
 * `heart` (hjärteord): the words read as a whole before all their sounds are introduced, or never read as they are
 * spelled: "och" (said å), "det" (the t is not heard), "jag" (the g is not heard), "är" (ä is not yet taught),
 * "de" and "dem" (said dom), "mig" and "dig" (said mej, dej), "hon" (a short o before one consonant). The site's tool
 * Hjärteord shows such a word in sound boxes with a heart over the part learned by heart. Swedish needs few heart
 * words, since most frequent words are ljudningsbara, so a stage takes two or three. A word leaves the heart list
 * once all its correspondences are taught and it is read as spelled ("är" from stage 5, "på" from stage 7, "som",
 * "kom", "hon" and "hade" from stage 10, "till" from stage 11); "och", "det", "jag", "de", "dem", "mig", "dig",
 * "med", "vad", "mycket" and "någon" are never read as spelled and stay heart words for good.
 */
module.exports = {
  locale: 'sv',
  stages: [
    { n: 1, name: 's o l a', gpc: ['s:s', 'o:oo', 'l:l', 'a:aa'], heart: ['och', 'jag'] },
    { n: 2, name: 'r i m', gpc: ['r:r', 'i:ii', 'm:m'], heart: ['är', 'det'] },
    { n: 3, name: 'n e t', gpc: ['n:n', 'e:ee', 't:t'], blends: true, heart: ['de', 'som'] },
    { n: 4, name: 'u f å', gpc: ['u:uu', 'f:f', 'å:åå'], heart: ['på', 'till'] },
    { n: 5, name: 'k ä v', gpc: ['k:k', 'ä:ää', 'v:v'], heart: ['med', 'vad'] },
    { n: 6, name: 'h j d', gpc: ['h:h', 'j:j', 'd:d'], heart: ['hon', 'mig', 'dig'] },
    { n: 7, name: 'g y p', gpc: ['g:g', 'y:yy', 'p:p'], heart: ['kom', 'hade'] },
    { n: 8, name: 'b ö', gpc: ['b:b', 'ö:öö'], heart: ['dem', 'mycket'] },
    { n: 9, name: 'c x z w q', gpc: ['c:s', 'x:ks', 'z:s', 'w:v', 'q:k'], heart: ['också', 'någon'] },
    { n: 10, name: 'korta vokaler', gpc: ['a:a', 'e:e', 'i:i', 'o:o', 'u:u', 'y:y', 'å:å', 'ä:ä', 'ö:ö', 'o:å', 'o:åå'], heart: [], grades: [2, 2] },
    { n: 11, name: 'dubbelteckning och ck', gpc: ['bb:b', 'dd:d', 'ff:f', 'gg:g', 'ck:k', 'll:l', 'mm:m', 'nn:n', 'pp:p', 'rr:r', 'ss:s', 'tt:t'], heart: [], grades: [2, 2] },
    { n: 12, name: 'ng-ljudet', gpc: ['ng:ng', 'nk:ngk', 'gn:ngn'], heart: [], grades: [2, 2] },
    { n: 13, name: 'mjuka vokaler och sj-ljudet', gpc: ['sj:sj', 'sk:sj', 'skj:sj', 'stj:sj'], soft: ['sk:sj'], heart: [], grades: [2, 2] },
    { n: 14, name: 'tj-ljudet', gpc: ['tj:tj', 'k:tj', 'kj:tj'], soft: ['k:tj'], heart: [], grades: [2, 2] },
    { n: 15, name: 'j-ljudet', gpc: ['g:j', 'gj:j', 'hj:j', 'dj:j', 'lj:j'], soft: ['g:j'], heart: [], grades: [2, 2] },
  ],
  /** the sounds that count as vowels: the nine Swedish vowels, long (doubled code) and short (single code) */
  vowels: ['aa', 'a', 'ee', 'e', 'ii', 'i', 'oo', 'o', 'uu', 'u', 'yy', 'y', 'åå', 'å', 'ää', 'ä', 'öö', 'ö'],
  /** the soft vowel letters: sk, k and g before them say sj, tj and j (stages 13 to 15) */
  softVowels: ['e', 'i', 'y', 'ä', 'ö'],
  /** the hard vowel letters: sk, k and g before them keep their hard sounds */
  hardVowels: ['a', 'o', 'u', 'å'],
};
