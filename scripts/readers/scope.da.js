'use strict';
/**
 * The Danish reading scope (Daily Teaching System, Part 8): the order in which børnehaveklassen, 1. and 2. klasse meet the letters,
 * the sounds and the spellings, in STAGES (on the page: "Trin"). A lydret text of trin N uses only the correspondences of
 * trin 1 to N and the ordbilleder (words read whole) taught up to N.
 *
 * What it rests on (2026-12-28; Fælles Mål as quoted in frontend/content/curricula/da/framework.json; the emu.dk catalogue and the
 * Københavns Universitet article from search excerpts, their full texts could not be opened that day):
 *   - Fælles Mål, børnehaveklassen, Sproglig bevidsthed: the child knows "alle bogstavernes form, navn og lyd (undtagen q, w, x og z)".
 *     Dansk efter 2. klasse, Afkodning: the pupil reads "lydrette (fx to, bus og sofa) og almindelige ikke-lydrette ord på to
 *     stavelser (fx pige, komme)". No order of letters is named anywhere; schools and materials differ, so a book page says which
 *     letters its trin has, and a teacher chooses by them.
 *   - Emu.dk, inspirationskatalog "Lydligt baserede strategier": lydrette ord with a simple build first (bil), then groups of
 *     consonants (skrå), then the betingede udtaler of the vowels, then the ord that are not lydrette (kind, sund, synge).
 *   - Borstrøm, Petersen and Elbro, "Hvordan kommer børn bedst i gang med at læse?" (Københavns Universitet): the first texts need MANY
 *     lydrette ord; short and frequent is not enough: "bus er lydret, mens tog ikke overholder de mest almindelige regler".
 *   - The list of the 120 most frequent Danish words (half of all running text) for the ordbilleder.
 *   - How each word is SAID: the pronunciation lexicon of the Norwegian National Library for Danish (NST, CC0); every word of
 *     lexicon.da.json was compared with it (stage-p/da/rdr1/audit.js), because Danish spelling does not show its sounds.
 *
 * The order here. Trin 1 has sounds that can be held (sss-ooo-lll), so blending is learned first. Every trin of letters brings vowels and
 * consonants together, so it gives sentences and not only words. Kept apart: b (3) from d and p (5), m (2) from n (3), o (1) from å (3)
 * and ø (6), e (2) from æ (6), u (4) from y (6). "Lydret" is taken strictly: a letter counts only with the sound the class learns first. So os,
 * hop and kop are not trin 1 to 5 words (the o says å), fisk and vind not trin 4 (the i says e), hest waits for the e that says æ (9), mad
 * for the bløde d (12), hav for the v that says u (15). The a of kat and the a of kam count as one letter sound, and so do the
 * ø of øl and of høne: no Danish teacher teaches them as two. A final r is heard as part of the vowel (mor, far): lydret.
 * Then the patterns: two consonants side by side (7), the weak e of the endings (8), the vowels with a second sound (9, 11) with
 * dobbelt konsonant between them (10: it shows that the vowel is short), blødt d and the ending -et (12), ng and nk (13), the letters
 * nobody hears (14), the glides (15), the letters and spellings of the borrowed words (16), long and compound words (17).
 *
 * Grades (`grades`: 0 = børnehaveklassen, 1 = 1. klasse): 1 to 6 from the spring of børnehaveklassen, when all letters have been met,
 * to the autumn of 1. klasse; 7 to 14 in 1. klasse; 15 to 17 in 2. klasse.
 *
 * Codes ("spelling:sound"; only the checker reads them). A letter with its first sound stands for itself (s:s, i:i, å:å). e:æ (hest), o:å
 * (kop), i:e (fisk), u:å (tung), y:ø (kys): the second sound of the vowel. e:ə = the weak e of an ending. d:ð = blødt d, t:ð = the t of
 * -et. ng:ng, nk:ngk. "-" = not heard (h in hvid, g in kage, d in tand as nd:n). ej:aj, øj:åj, av:aw, og:åw, v:w (liv) … the glides.
 * ch:sj, sj:sj, c:s, c:k, x:ks, x:s, z:s, w:v, q:k, tion:sjon the borrowed ones. "+" in a parse is the seam of a compound (sne + mand).
 *
 * `blends`: from that trin a word may have two consonant sounds side by side. `lines`: how the companion page stacks the name.
 * `heart` (ordbilleder): read whole before their sounds are taught, or for good because the spelling does not show them: jeg, og, et, det, de,
 * at, af, mig, dig, sig, også, meget, noget, have, give, blive. The others leave the list when they can be read (på 5, skal 7, er, der, her,
 * den, for 9, ikke, til, vil 11, med 12, hvad, hvor, hvem, siger 14, hej, nej 15).
 */
module.exports = {
  locale: 'da',
  stages: [
    { n: 1, name: 's o l i', grades: [0, 1], gpc: ['s:s', 'o:o', 'l:l', 'i:i'], heart: ['er', 'en'] },
    { n: 2, name: 'm r e a', grades: [0, 1], gpc: ['m:m', 'r:r', 'e:e', 'a:a'], heart: ['jeg', 'og', 'på'] },
    { n: 3, name: 'n t å b', grades: [0, 1], gpc: ['n:n', 't:t', 'å:å', 'b:b'], heart: ['det', 'ikke', 'har'] },
    { n: 4, name: 'v u f h', grades: [0, 1], gpc: ['v:v', 'u:u', 'f:f', 'h:h'], heart: ['et', 'til', 'der'] },
    { n: 5, name: 'k d g p', grades: [0, 1], gpc: ['k:k', 'd:d', 'g:g', 'p:p'], heart: ['her', 'siger', 'nej'] },
    { n: 6, name: 'j ø y æ', grades: [0, 1], gpc: ['j:j', 'ø:ø', 'y:y', 'æ:æ'], heart: ['de', 'vil', 'hej'] },
    { n: 7, name: 'to konsonanter sammen', lines: ['to konsonanter', 'sammen'], grades: [1, 1], gpc: [], blends: true, heart: ['hvad', 'den', 'hvor'] },
    { n: 8, name: '-e, -er og -en', lines: ['-e, -er, -en'], grades: [1, 1], gpc: ['e:ə'], heart: ['også', 'med', 'mig', 'dig'] },
    { n: 9, name: 'e som æ, o som å', lines: ['e som æ', 'o som å'], grades: [1, 1], gpc: ['e:æ', 'o:å'], heart: ['at', 'af', 'hvem'] },
    { n: 10, name: 'dobbelt konsonant', lines: ['dobbelt', 'konsonant'], grades: [1, 1], gpc: ['bb:b', 'ff:f', 'gg:g', 'kk:k', 'll:l', 'mm:m', 'nn:n', 'pp:p', 'rr:r', 'ss:s', 'tt:t'], heart: ['sig', 'ned'] },
    { n: 11, name: 'i som e, u som å, y som ø', lines: ['i som e', 'u som å', 'y som ø'], grades: [1, 1], gpc: ['i:e', 'u:å', 'y:ø'], heart: ['meget', 'noget'] },
    { n: 12, name: 'blødt d og -et', lines: ['blødt d', 'og -et'], grades: [1, 1], gpc: ['d:ð', 'dd:ð', 't:ð'], heart: ['bliver', 'have'] },
    { n: 13, name: 'ng og nk', grades: [1, 1], gpc: ['ng:ng', 'nk:ngk'], heart: ['giver', 'blive'] },
    { n: 14, name: 'stumt h, d og g', lines: ['stumt h,', 'd og g'], grades: [1, 2], gpc: ['hv:v', 'hj:j', 'nd:n', 'ld:l', 'rd:r', 'ds:s', 'dt:t', 'd:-', 'g:-', 'lv:l', 'ig:i'], heart: ['give', 'været'] },
    { n: 15, name: 'ej, øj, av og ov', lines: ['ej, øj', 'av, ov'], grades: [2, 2], gpc: ['ej:aj', 'aj:aj', 'øj:åj', 'oj:åj', 'eg:aj', 'øg:åj', 'og:åw', 'av:aw', 'ov:åw', 'v:w', 'g:j'], heart: ['selv'] },
    { n: 16, name: 'sj, ch, c, x, z og w', lines: ['sj, ch', 'c, x, z, w'], grades: [2, 2], gpc: ['sj:sj', 'ch:sj', 'c:s', 'c:k', 'x:ks', 'x:s', 'z:s', 'w:v', 'q:k', 'tion:sjon', 'sch:sj', 'sh:sj', 'g:sj', 'j:sj'], heart: [] },
    { n: 17, name: 'lange ord', grades: [2, 2], gpc: [], heart: [] },
  ],
  vowels: ['a', 'e', 'i', 'o', 'u', 'y', 'æ', 'ø', 'å', 'ə', 'aj', 'åj', 'aw', 'åw', 'sjon'],
  /** a word of four syllables or more, and a compound (its seam stands in words.da.js), waits for trin 17 */
  long: 17,
};
