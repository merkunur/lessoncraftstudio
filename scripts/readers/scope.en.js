'use strict';
/**
 * The English reading scope of the readers (Daily Teaching System, Part 8.1): the order in which a US classroom that
 * teaches synthetic phonics introduces letter-sound correspondences, in SETS. A decodable book of set N uses only
 * the correspondences of sets 1 to N and the irregular words taught up to N.
 *
 * A correspondence is written "spelling:sound". Sounds are plain codes (ae = the a of cat, ih = pin, aa = hot,
 * uh = sun, eh = bed; sh, ch, th = thin, dh = this, ng = sing; ks = the x of box, kw = the qu of quit). The codes are
 * for the gate, not for teachers: a teacher page names the spelling.
 *
 * `blends`: from that set on a word may hold two consonant letters side by side that each say their own sound
 * (frog, jump). Before it a word is VC or CVC; a digraph is one sound, and x and qu count as one unit, as every
 * program treats them.
 * `heart`: the irregular words taught with the set (read as wholes; US classrooms call them "heart words"). A word
 * leaves the heart list of the gate by itself once all its correspondences are taught ("is" from set 5 on).
 * `gloss`: a heart word that is spelled like another word says which one it is (live: we live here, not a live show).
 * `final`: a correspondence that is only ever read at the END of a word (-ce, -ge, consonant -le); the default parser
 * never uses it, so every word with it has its parse written in words.en.js.
 *
 * The order follows the sequence most US structured-literacy programs share. One early-reading reviewer read it on
 * 2026-11-13 and asked for: two sets where one held two new vowels (b u r l, then e), two where one held twelve
 * correspondences (j w v y x z qu, then the doubled letters), "no" and "go" a set after short o, the pronouns he, she,
 * we, me, be before the digraphs, "do" with "to", "have" where v is taught.
 *
 * Sets 11 to 34 (grades 1 to 3; written 2026-12-13, re-sequenced the same day after a US early-reading review): the
 * order the published US structured-literacy sequences share after silent e (UFLI Foundations, Wilson Fundations
 * levels 1-3, the Reading League's scope and sequence) and the Common Core foundational skills (RF.1.3, RF.2.3,
 * RF.3.3):
 *   11-14  grade 1, right after silent e: the endings -s/-es, -ed (three sounds), -ing, and two-syllable words
 *          (closed syllables, compound words, y as in happy), so that every book from here on can be told in the past
 *          tense and with plurals (RF.1.3e, RF.1.3f, L.1.1c);
 *   15-18  the long-vowel teams (ai/ay, ee/ea, oa/ow/oe, igh/ie/y);
 *   19-21  the r-controlled vowels (ar; or/ore; er/ir/ur);
 *   22-25  the other vowel teams and the diphthongs (oo/ew/ue, ou/ow, oi/oy, aw/au/all);
 *   26-34  grades 2 and 3: soft c and g with -dge and -tch, the silent letters kn/wr/mb, consonant -le, air/are/ear/eer,
 *          ea as in bread, contractions, the prefixes un- and re-, the suffixes -ful, -less, -ly, -er, -est, and -tion.
 * Every heart word stays with the spelling it contrasts (eight/ai, great/ea, shoe/oe, early/ear, break/bread).
 *
 * New sound codes from set 11 on (the codes of sets 1 to 10 keep their meaning; ey = long a, iy = long e,
 * ow = long o, ay = long i, yuw = the u of cute):
 *   ar  the vowel of car          or  the vowel of for, more      er  the vowel of her, bird, fur
 *   uw  the vowel of moon, new, blue                              uu  the vowel of book
 *   ou  the vowel of out, cow     oy  the vowel of coin, boy      aw  the vowel of saw, haul, ball
 *   air the vowel of hair, care, bear                             eer the vowel of deer, hear
 *   ul  the last syllable of little (consonant -le)               shun the last syllable of action (-tion)
 * A spelling the scope teaches twice (ow: snow, then cow; oo: moon and book; y: yes, my, happy; a: cat, ball; c: cat,
 * city; g: go, gem; ea: eat, bread; ear: hear, bear) is read with its first sound by default; every word that uses the
 * other sound has its parse written in words.en.js PARSES.
 * `endings`: the set teaches an ending (-s/-es, -ed, -ing) on words of the list; the gate reads the ending by rule
 * (gate.js F6), so the set adds no correspondence (the ending -s itself is read from set 2 on; set 11 names it with -es).
 * `syllables`: from that set on a word may hold two vowel sounds.
 * `units`: letter groups the set teaches as ONE unit, as patterns (^ = at the start of a word, $ = at the end; a
 * bracketed part is the unit): every word of the list that holds the pattern reads it as one unit (gate.js L5).
 * `soft`: a letter that says another sound before e, i or y (c says /s/ in city): a parse that gives it its first sound
 * there is refused (gate.js L6).
 * `contractions`: the set teaches contractions (can't, it's): the list of them is words.en.js CONTRACTIONS (gate.js F8).
 * `prefixes`, `suffixes`: the set teaches these on words of the list (unpack, refill; helpful, sadly, faster): gate.js F8.
 * `page`: what a page of a decodable book of the set holds (default: 2 to 14 words; from set 5 on two sentences).
 * `warm`: the warm-up words of a set that teaches an ending (its own words are inflected forms, not words of the list).
 * `grades`: the grades the set is taught in (0 = kindergarten), for the hub pages and the grade of each book (the first
 * of the two); sets 1 to 10 are the pilot's kindergarten and grade 1 and name none.
 */
const P16 = { words: 16, sentences: [2, 3] };
const P18 = { words: 18, sentences: [2, 3] };
module.exports = {
  locale: 'en',
  stages: [
    { n: 1, name: 'm s a t p', gpc: ['m:m', 's:s', 'a:ae', 't:t', 'p:p'], heart: ['I', 'a', 'the'] },
    { n: 2, name: 'i n f d', gpc: ['i:ih', 'n:n', 'f:f', 'd:d'], heart: ['is', 'to'] },
    { n: 3, name: 'o c k g h', gpc: ['o:aa', 'c:k', 'k:k', 'g:g', 'h:h'], heart: ['has', 'his'] },
    { n: 4, name: 'b u r l', gpc: ['b:b', 'u:uh', 'r:r', 'l:l'], heart: ['no', 'go', 'do'] },
    { n: 5, name: 'e, s as in is', gpc: ['e:eh', 's:z'], heart: ['of', 'was', 'you'] },
    { n: 6, name: 'j w v y x z qu', gpc: ['j:j', 'w:w', 'v:v', 'y:y', 'x:ks', 'z:z', 'qu:kw'], heart: ['my', 'he', 'she', 'we', 'me', 'be', 'have'] },
    { n: 7, name: 'ck ff ll ss zz', gpc: ['ck:k', 'ff:f', 'll:l', 'ss:s', 'zz:z'], heart: ['said', 'for', 'are'] },
    { n: 8, name: 'sh ch th wh ng', gpc: ['sh:sh', 'ch:ch', 'th:th', 'th:dh', 'wh:w', 'ng:ng'], heart: ['they', 'what'] },
    { n: 9, name: 'consonant blends', gpc: ['nk:ngk'], blends: true, heart: ['one', 'from', 'come', 'some', 'here', 'there', 'were', 'your'] },
    { n: 10, name: 'silent e', gpc: ['a_e:ey', 'i_e:ay', 'o_e:ow', 'u_e:yuw', 'e_e:iy', 'ce:s', 'ge:j'], final: ['ce:s', 'ge:j'], heart: ['two', 'who', 'where', 'want', 'does', 'put'] },
    // ── grade 1, right after silent e: endings and two-syllable words (re-sequenced 2026-12-13) ──
    { n: 11, name: 'endings -s and -es', gpc: [], endings: ['s', 'es'], warm: ['boxes', 'dishes', 'wishes', 'foxes', 'inches', 'lunches', 'benches', 'glasses', 'buses', 'fixes', 'brushes', 'kisses'], heart: ['push', 'pull', 'full'], page: P16, grades: [1, 1] },
    { n: 12, name: 'ending -ed', gpc: [], endings: ['ed'], warm: ['jumped', 'camped', 'hugged', 'helped', 'fished', 'landed', 'rested', 'smelled', 'filled', 'kicked', 'hopped', 'baked'], heart: ['every', 'move', 'busy'], page: P16, grades: [1, 1] },
    { n: 13, name: 'ending -ing', gpc: [], endings: ['ing'], warm: ['jumping', 'napping', 'resting', 'fishing', 'running', 'sitting', 'hopping', 'baking', 'riding', 'smiling', 'shopping', 'singing'], heart: ['sure', 'nothing', 'learn'], page: P16, grades: [1, 1] },
    { n: 14, name: 'two-syllable words', gpc: ['y:iy'], syllables: true, heart: ['answer', 'enough', 'thought'], page: P16, grades: [1, 2] },
    // ── the long-vowel teams ──
    { n: 15, name: 'ai ay', gpc: ['ai:ey', 'ay:ey'], heart: ['again', 'says', 'any', 'eight'], page: P18, grades: [1, 1] },
    { n: 16, name: 'ee ea', gpc: ['ee:iy', 'ea:iy'], heart: ['many', 'very', 'been', 'great'], page: P18, grades: [1, 1] },
    { n: 17, name: 'oa ow oe', gpc: ['oa:ow', 'ow:ow', 'oe:ow'], heart: ['other', 'mother', 'love', 'shoe'], page: P18, grades: [1, 1] },
    { n: 18, name: 'igh ie y', gpc: ['igh:ay', 'ie:ay', 'y:ay'], heart: ['give', 'live', 'eye'], gloss: { live: 'we live here' }, page: P18, grades: [1, 1] },
    // ── the r-controlled vowels ──
    { n: 19, name: 'ar', gpc: ['ar:ar'], heart: ['father', 'water', 'warm'], page: P18, grades: [1, 2] },
    { n: 20, name: 'or ore', gpc: ['or:or', 'ore:or'], heart: ['door', 'four', 'work'], page: P18, grades: [1, 2] },
    { n: 21, name: 'er ir ur', gpc: ['er:er', 'ir:er', 'ur:er'], heart: ['once', 'only', 'pretty'], page: P18, grades: [1, 2] },
    // ── the other vowel teams and the diphthongs ──
    { n: 22, name: 'oo ew ue', gpc: ['oo:uw', 'oo:uu', 'ew:uw', 'ue:uw'], heart: ['could', 'would', 'should'], page: P18, grades: [1, 2] },
    { n: 23, name: 'ou ow', gpc: ['ou:ou', 'ow:ou', 'se:s'], final: ['se:s'], heart: ['friend', 'school', 'people'], page: P18, grades: [1, 2] },
    { n: 24, name: 'oi oy', gpc: ['oi:oy', 'oy:oy'], heart: ['because', 'done', 'gone'], page: P18, grades: [1, 2] },
    { n: 25, name: 'aw au all', gpc: ['aw:aw', 'au:aw', 'a:aw'], heart: ['walk', 'talk', 'laugh'], page: P18, grades: [1, 2] },
    // ── grades 2 and 3 ──
    { n: 26, name: 'soft c and g, dge, tch', gpc: ['c:s', 'g:j', 'dge:j', 'tch:ch'], units: ['tch', 'dge'], soft: { c: 's' }, heart: ['bought', 'brought', 'caught'], page: P18, grades: [2, 2] },
    { n: 27, name: 'kn wr mb', gpc: ['kn:n', 'wr:r', 'mb:m'], units: ['^kn', '^wr', 'mb$'], heart: ['listen', 'often', 'island'], page: P18, grades: [2, 2] },
    { n: 28, name: 'consonant -le', gpc: ['le:ul'], final: ['le:ul'], units: ['[^aeiouy](le)$'], heart: ['above', 'among', 'young'], page: P18, grades: [2, 2] },
    { n: 29, name: 'air are ear eer', gpc: ['air:air', 'are:air', 'eer:eer', 'ear:eer', 'ear:air'], heart: ['heard', 'early', 'earth'], page: P18, grades: [2, 2] },
    { n: 30, name: 'ea as in bread', gpc: ['ea:eh'], heart: ['break', 'heart', 'ocean'], page: P18, grades: [2, 2] },
    { n: 31, name: 'contractions', gpc: [], contractions: true, warm: ["can't", "isn't", "didn't", "that's", "we're", "you're", "he's", "she's"], heart: ["don't", "won't", 'whose'], page: P18, grades: [1, 2] },
    { n: 32, name: 'prefixes un- and re-', gpc: [], prefixes: ['un', 're'], warm: ['unpack', 'unlock', 'unzip', 'refill', 'retell', 'reread', 'repack', 'replant'], heart: ['question', 'against', 'built'], page: P18, grades: [2, 3] },
    { n: 33, name: 'suffixes -ful, -less, -ly, -er, -est', gpc: [], suffixes: ['ful', 'less', 'ly', 'er', 'est'], warm: ['helpful', 'thankful', 'careless', 'sadly', 'softly', 'faster', 'tallest', 'hopeful'], heart: ['beautiful', 'though', 'through'], page: P18, grades: [2, 3] },
    { n: 34, name: '-tion', gpc: ['tion:shun'], units: ['tion'], heart: ['picture', 'special', 'machine'], page: P18, grades: [3, 3] },
  ],
  /** the sounds that count as vowels (a word before the two-syllable set has exactly one) */
  vowels: ['ae', 'ih', 'aa', 'uh', 'eh', 'ey', 'ay', 'ow', 'yuw', 'iy', 'ar', 'or', 'er', 'uw', 'uu', 'ou', 'oy', 'aw', 'air', 'eer', 'ul', 'shun'],
  /** unvoiced last sounds: a plural or verb s after them says s, after every other sound z */
  unvoiced: ['p', 't', 'k', 'f', 'th', 'ks'],
  /** after these sounds English adds -es, not -s: the gate refuses a bare s there (buss, boxs) */
  sibilant: ['s', 'z', 'sh', 'ch', 'j', 'ks'],
};
