'use strict';
/**
 * The Dutch reading scope (Daily Teaching System, Stage F): the order in which groep 3 learns the letters and
 * lettercombinaties and the kinds of words it reads with them, in STAGES (on the page: "stap"). A leesboekje of stage N
 * uses only what stages 1 to N teach and the globaalwoorden taught up to N.
 *
 * SOURCES. The officieel kader names the kinds of words and their order, not an order of letters: SLO, inhoud bij
 * kerndoel 4 (tule), groep 1-2: klanken in words, the first letters, p-e-n; groep 3-4: letters fonetisch benoemen;
 * klankzuivere words of the type km, mk and mkm (vis) without sounding out each letter; then mmkm, mkmm and mmkmm (stop,
 * kast, plant); then short words with another spelling pattern and words of more syllables. The leerlijn technisch lezen
 * groep 3-4 built on it (LOWAN, March 2026) goes on: words like klimrek; aai/ooi/oei; eer/oor/eur; words ending in -en,
 * -er, -e; verkleinwoorden; be-, ge-, ver-; uw, eeuw, ieuw; hoofdletters; -ig, -lijk, -ing; later leenwoorden and -tie.
 * There is no official or "best" letter order; every Dutch method teaches the 34 letters and lettercombinaties before or
 * soon after the kerstvakantie. The groups here are our own, built on what those methods share:
 *   - a lettercombinatie with one sound (aa, oo, ee, oe, ie, ij, ui, eu, ou, ei, au, uu) is learned as ONE letter, among the
 *     single letters and from the first weeks on: Dutch cannot tell even "maan" or "boek" without them;
 *   - the first letters give words at once (ik, maak, kaak) and have sounds that can be held (m, s, v, r, n): zoemend lezen;
 *   - what looks or sounds alike is never in the same stage, so the first is secure before the second comes: b before d (4, 5),
 *     u before uu (7, 8), aa before a (1, 4), m and n (1, 3), v and f (2, 8), s and z (2, 5), ui and eu (7, 9);
 *   - of two spellings with one sound the first is secure before the second comes: ij (6) and ei (9), ou (8) and au (9).
 *
 * THE YEAR (groep 3): stages 1-3 to the herfstvakantie, 4-6 to Sinterklaas, 7-9 by the end of January (all letters
 * known); 10-12 before the voorjaarsvakantie and in March; 13-16 to the summer; 17 in the
 * last weeks of groep 3 and the start of groep 4, 18 in groep 4. Groep 1-2 prepares (rijmen, hakken en plakken by ear, the first letters).
 *
 * CODES ("spelling:sound"; for the gate only, never shown to a teacher). A letter stands for its own sound (k:k). A single
 * vowel letter is the short vowel (a:a = kat); a:aa, e:ee, o:oo, u:uu is the long vowel written with one letter in an open
 * lettergreep (wa-ter, zo), stage 16; e:q is the doffe e (stage 15: moe-der, kle-ren, de). d:t, dt:t and b:p are read at the
 * end of a word (hond, wordt, heb), stage 12. auw:ou and ouw:ou: the w is not heard (blauw, vrouw). kk:k and the other
 * doubled consonants close the first lettergreep (bak-ker), stage 15.
 * RULES of the gate on top of the letters (gate.nl.js): two consonant sounds side by side in one lettergreep from stage 10
 * (`blends`: stop, kast, fiets), three from stage 11 (`threes`: strik, helpt); a word of two lettergrepen from stage 15
 * (`syllables`), an open first lettergreep from 16; ee, oo and eu before an r are the words with eer, oor, eur of stage 13
 * (beer, voor, deur), because the vowel sounds different there; aa, oe, ie, uu before an r are read as they are (haar, boer).
 * schr- (schrift, schrijft, schreeuw): van stap 11 te lezen, maar nooit in Even oefenen, en in een boekje alleen als de tekst voor de
 * leerkracht zegt dat je de ch bijna niet hoort (rules F10 and W1 of the gate; many people say "srift").
 *
 * `capitals`: hoofdletters come with stage 10. Until then a book prints none, not at the start of a sentence and not in a name,
 * as Dutch first texts do; its title keeps its capital only on the adult's page.
 * `heart` (globaalwoorden): the words read as a whole before (or without) reading them letter by letter. "de", "een", "het"
 * have a doffe e; "zegt" stands before its two consonants are taught. A word leaves the list by itself once its stage
 * teaches it: "de", "je", "ze", "we" from 15, "zo", "nu", "ja" from 16, "voor" and "door" from 13, "heb" from 12;
 * "een" and "het" are never read as they are spelled and stay globaalwoorden.
 */
module.exports = {
  locale: 'nl',
  stages: [
    { n: 1, name: 'i k m aa', grades: [1, 1], gpc: ['i:i', 'k:k', 'm:m', 'aa:aa'], heart: ['de'] },
    { n: 2, name: 's v e r', grades: [1, 1], gpc: ['s:s', 'v:v', 'e:e', 'r:r'], heart: ['een'] },
    { n: 3, name: 'oo n p t', grades: [1, 1], gpc: ['oo:oo', 'n:n', 'p:p', 't:t'], heart: ['het', 'ziet'] },
    { n: 4, name: 'ee b oe a', grades: [1, 1], gpc: ['ee:ee', 'b:b', 'oe:oe', 'a:a'], heart: ['zit', 'zegt'] },
    { n: 5, name: 'd z ie h', grades: [1, 1], gpc: ['d:d', 'z:z', 'ie:ie', 'h:h'], heart: ['heb', 'ja', 'voor'] },
    { n: 6, name: 'o l w ij', grades: [1, 1], gpc: ['o:o', 'l:l', 'w:w', 'ij:ei'], heart: ['oma', 'opa', 'zo'] },
    { n: 7, name: 'u j g ui', grades: [1, 1], gpc: ['u:u', 'j:j', 'g:g', 'ui:ui'], heart: ['je', 'ze', 'we'] },
    { n: 8, name: 'uu f ou', grades: [1, 1], gpc: ['uu:uu', 'f:f', 'ou:ou'], heart: ['nu', 'heeft'] },
    { n: 9, name: 'eu ei au', grades: [1, 1], gpc: ['eu:eu', 'ei:ei', 'au:ou'], heart: ['door', 'goed'] },
    { n: 10, name: 'stop en kast', phrase: true, grades: [1, 1], gpc: [], blends: true, capitals: true, heart: ['weer', 'me'] },
    { n: 11, name: 'sch ng nk', grades: [1, 1], gpc: ['sch:sch', 'ng:ng', 'nk:nk'], threes: true, heart: ['hond', 'kind'] },
    { n: 12, name: 'ch -d -b', grades: [1, 1], gpc: ['ch:g', 'd:t', 'dt:t', 'b:p'], heart: ['meer'] },
    { n: 13, name: 'aai ooi oei eer oor eur', grades: [1, 1], gpc: ['aai:aai', 'ooi:ooi', 'oei:oei', 'eer:eer', 'oor:oor', 'eur:eur'], heart: ['onder'] },
    { n: 14, name: 'eeuw ieuw uw auw ouw', grades: [1, 1], gpc: ['eeuw:eeuw', 'ieuw:ieuw', 'uw:uuw', 'auw:ou', 'ouw:ou'], heart: ['over'] },
    { n: 15, name: 'bakker en moeder', phrase: true, syllables: true, grades: [1, 1], gpc: ['e:q', 'bb:b', 'dd:d', 'ff:f', 'gg:g', 'kk:k', 'll:l', 'mm:m', 'nn:n', 'pp:p', 'rr:r', 'ss:s', 'tt:t'], heart: [] },
    { n: 16, name: 'bomen en water', phrase: true, syllables: true, grades: [1, 1], gpc: ['a:aa', 'e:ee', 'o:oo', 'u:uu'], heart: [] },
    { n: 17, name: 'be- ge- ver- -je -ig -lijk', syllables: true, grades: [1, 2], gpc: ['be:bq', 'ge:gq', 'ver:vqr', 'je:jq', 'ig:qg', 'lijk:lqk'], heart: [] },
    { n: 18, name: 'c x y q th', syllables: true, grades: [2, 2], gpc: ['c:k', 'c:s', 'x:ks', 'y:ie', 'y:i', 'y:j', 'qu:kw', 'th:t', 'ch:sj', 'i:ie', 'g:zj', 'tie:tsie', 'z:s'], heart: [] },
  ],
  /** the sounds that count as vowels: every lettergreep has exactly one */
  vowels: ['a', 'e', 'i', 'o', 'u', 'aa', 'ee', 'ie', 'oo', 'uu', 'oe', 'eu', 'ui', 'ou', 'ei', 'q', 'aai', 'ooi', 'oei', 'eer', 'oor', 'eur', 'eeuw', 'ieuw', 'uuw',
    'bq', 'gq', 'vqr', 'jq', 'qg', 'lqk', 'tsie'],
};
