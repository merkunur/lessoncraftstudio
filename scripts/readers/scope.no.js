'use strict';
/**
 * The Norwegian (bokmål) reading scope (Daily Teaching System, Part 8): the order in which 1. and 2. trinn meet the
 * letters, the sounds and the spellings, in STAGES (trinn i leserekka; on the page: "Steg"). A lydrett text of stage N
 * uses only the correspondences of stages 1 to N and the ordbilder (words read whole) taught up to N.
 *
 * What it rests on (checked 2026-12-21):
 *   - Læreplan i norsk (LK20, NOR01), kompetansemål etter 2. trinn: "trekke bokstavlyder sammen til ord under lesing og
 *     skriving", "lese med sammenheng og forståelse". The plan names no order of letters.
 *   - Lesesenteret (the national reading centre, Universitetet i Stavanger), Språkløyper, "Eksempel på bokstavprogresjon":
 *     at least two letters a week from the end of August, all letters met before Christmas (rask bokstavprogresjon), because a
 *     child who has the sound principle is held back only by the letters still missing. Its two tests of a good order:
 *     the letters can soon be used to read and write MANY words, and letters that look or sound alike are kept apart
 *     (it names b and d).
 *   - Lesesenteret, "Aspekter ved ord som kan by på utfordringer": what makes a word hard after the letters: consonants
 *     side by side, sammensatte grafemer (one sound, several letters: gjerdet), dobbel konsonant (gul, gull), loanwords.
 *     Municipal reading plans put lydrette ord in 1. trinn and diftonger and sammensatte grafemer mainly in 2. trinn.
 *
 * The order here: stage 1 has sounds that can be held (sss-ooo-lll becomes sol), so blending is learned first. Every
 * stage brings a vowel or two with two or three consonants, so each gives sentences and not only words. Kept apart: b
 * (4) and d (6), m (2) and n (3), e (2) and æ (8), o (1) and å (4) and u (5), i (1) and y (8), p (7) and b (4). C, q, w,
 * x and z stand in few Norwegian words, mostly names and loanwords, and come last (stage 9). Then the spelling patterns,
 * from the ones a child needs in every sentence to the ones that must be remembered: the short vowel before ONE
 * consonant and the o that says å (10), dobbel konsonant (11), diftonger (12), ng and nk (13), sj-lyden (14), kj-lyden (15), j-lyden spelled gj,
 * hj, g and v-lyden spelled hv (16), the letters that are written and not heard (17).
 *
 * Grades (`grades`, 1 = 1. trinn): stages 1 to 9 the autumn of 1. trinn (to about January, with review), 10 to 13 the
 * spring of 1. trinn; 14 to 17 2. trinn, when spelling patterns are taught and practised.
 *
 * Codes ("spelling:sound"): a consonant letter stands for its own sound (s:s). A doubled vowel code is the LONG vowel
 * (aa = mat, ee = se, ii = is, oo = the o of sol, uu = hus, yy = by, æ long = ææ, øø = dør, åå = båt), a single code the
 * SHORT vowel (a = katt, i = fisk). o:å and o:åå are an o read as å (post; sove, tog), e:æ and e:ææ an e read as æ (sterk; her, er).
 * x:ks, x:s (xylofon), z:s, w:v, q:k, c:s. ngk = the nk of bank, ngn = the gn of vogn. sj = sj-lyden, kj = kj-lyden, j also
 * spelled gj, hj, lj, dj and g. "-" = the letter is not heard (t in huset, d in rød, g in viktig); eg:ei is the eg of regn.
 * Only the checker reads the codes.
 *
 * `blends`: from that stage a word may have two consonant sounds side by side (tre, stol, salt). Before two DIFFERENT
 * consonants the vowel is short but sounded letter by letter (fisk), so there it counts as the vowel already taught; an o in
 * that place usually says å (post, frosk) and waits for stage 10, unless words.no.js lists it as an o (ost, stort).
 * `lines`: a long name set on two lines on the companion page.
 * `soft`: read only before i, y (and ei, øy for sk; ei for g): sk:sj (ski, skøyter), k:kj (kino, kylling), g:j (gi, geit). Unlike
 * Swedish, stj is s-t-j (stjerne, stjele), and k, g and sk keep their hard sound before e and ø (kake, leke, gøy, elske).
 * `heart` (ordbilder, høyfrekvente ord): the words read whole before their sounds are taught, or never read as they are
 * spelled: "og" (said å), "jeg", "meg", "deg", "seg" (said jei, mei …), "det" (no t), "de" (said di). A word leaves the
 * list when it can be read as spelled ("på" from stage 7, "har" 7, "en", "er", "min" from 10, "ikke" 11, "hei" 12, "hva" 16, "med",
 * "god", "glad" 17).
 */
module.exports = {
  locale: 'no',
  stages: [
    { n: 1, name: 's o l i', grades: [1, 1], gpc: ['s:s', 'o:oo', 'l:l', 'i:ii'], heart: ['og', 'en'] },
    { n: 2, name: 'e r m', grades: [1, 1], gpc: ['e:ee', 'r:r', 'm:m'], heart: ['er', 'jeg'] },
    { n: 3, name: 'a t n', grades: [1, 1], gpc: ['a:aa', 't:t', 'n:n'], blends: true, heart: ['det', 'et', 'på'] },
    { n: 4, name: 'å v b', grades: [1, 1], gpc: ['å:åå', 'v:v', 'b:b'], heart: ['her', 'ikke'] },
    { n: 5, name: 'u f k', grades: [1, 1], gpc: ['u:uu', 'f:f', 'k:k'], heart: ['har', 'med', 'til'] },
    { n: 6, name: 'd g ø', grades: [1, 1], gpc: ['d:d', 'g:g', 'ø:øø'], heart: ['han', 'hun', 'min'] },
    { n: 7, name: 'h j p', grades: [1, 1], gpc: ['h:h', 'j:j', 'p:p'], heart: ['hva', 'vil', 'kan'] },
    { n: 8, name: 'y æ', grades: [1, 1], gpc: ['y:yy', 'æ:ææ'], heart: ['de', 'hvor', 'der'] },
    { n: 9, name: 'c q w x z', grades: [1, 1], gpc: ['c:s', 'q:k', 'w:v', 'x:ks', 'x:s', 'z:s'], heart: ['glad', 'skal', 'hei'] },
    { n: 10, name: 'kort vokal og o som å', lines: ['kort vokal', 'o som å'], grades: [1, 1], gpc: ['a:a', 'e:e', 'i:i', 'o:o', 'u:u', 'y:y', 'æ:æ', 'ø:ø', 'å:å', 'o:å', 'o:åå', 'e:æ', 'e:ææ'], heart: ['meg', 'deg'] },
    { n: 11, name: 'dobbel konsonant', grades: [1, 1], gpc: ['bb:b', 'dd:d', 'ff:f', 'gg:g', 'kk:k', 'll:l', 'mm:m', 'nn:n', 'pp:p', 'rr:r', 'ss:s', 'tt:t'], heart: ['hvem', 'god'] },
    { n: 12, name: 'ei, øy og au', grades: [1, 1], gpc: ['ei:ei', 'øy:øy', 'au:au', 'ai:ai', 'oi:oi'], heart: ['seg'] },
    { n: 13, name: 'ng og nk', grades: [1, 1], gpc: ['ng:ng', 'nk:ngk', 'gn:ngn'], heart: ['gjør'] },
    { n: 14, name: 'sj, skj og sk', grades: [2, 2], gpc: ['sj:sj', 'skj:sj', 'sk:sj'], soft: ['sk:sj'], heart: [] },
    { n: 15, name: 'kj, tj og k', grades: [2, 2], gpc: ['kj:kj', 'tj:kj', 'k:kj'], soft: ['k:kj'], heart: [] },
    { n: 16, name: 'gj, hj, g og hv', grades: [2, 2], gpc: ['gj:j', 'hj:j', 'lj:j', 'dj:j', 'g:j', 'hv:v'], soft: ['g:j'], heart: [] },
    { n: 17, name: 'stum d, g og t', grades: [2, 2], gpc: ['nd:n', 'ld:l', 'rd:r', 'd:-', 't:-', 'ig:i', 'gl:l', 'lv:l', 'dt:t', 'eg:ei', 'øg:øy'], heart: [] },
  ],
  /** the sounds that count as vowels: the nine vowels, long (doubled code) and short, and the diphthongs */
  vowels: ['aa', 'a', 'ee', 'e', 'ii', 'i', 'oo', 'o', 'uu', 'u', 'yy', 'y', 'ææ', 'æ', 'øø', 'ø', 'åå', 'å', 'ei', 'øy', 'au', 'ai', 'oi'],
  /** sk, k and g before these letters say sj, kj and j (stages 14 to 16) */
  softVowels: ['i', 'y'],
};
