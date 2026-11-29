'use strict';
/**
 * The German reading scope (Daily Teaching System, Stage F): the order in which a German Klasse 1 introduces sounds,
 * letters and Buchstabengruppen, in STAGES. A reader or page of stage N uses only the correspondences of stages 1 to N
 * and the Merkwörter introduced up to N. The Klasse 1 letter lessons of design.de.literacy.json follow these stages
 * one to one (stage 1 = „Die Buchstaben M m und A a“ … stage 19 = „Seltene Buchstaben: X x, Y y, Qu qu und C c“).
 *
 * METHOD. Silbenmethode with an Anlauttabelle, the way German Silbenfibeln work: from the first letters on the
 * children swing words in Silben (Silbenbögen) and read open Silben (Ma, Li, Ro); the Anlauttabelle lets them write
 * any word lauttreu long before every letter is taught. The Buchstabenfolge puts the vowels and the long-sounding
 * consonants (Dauerlaute: m, l, s, r, n, f) first, because a Dauerlaut can be held and glided into the vowel (Mmmaaa
 * wird Ma) and so the first Silben and words can be read by synthesis from week one (Ma-ma, La-ma, O-ma, Ro-se, Na-se).
 * The plosives (t, p, k, b, g, d) follow once Silben reading is secure; then the Buchstabengruppen and Zwielaute
 * (ei, au, sch, ch, eu/äu, ie, st/sp, pf, ck, ng/nk), the Umlaute, and last the rare letters of mostly foreign words
 * (x, y, qu, c). About two letters a week; all letters by about Easter (school week 25 of 38).
 *
 * CODES. A correspondence is written "spelling:sound". Sounds are plain codes for a later checker only, never shown
 * to teachers: a = the a of Mama and of Ball (vowel LENGTH is not coded: Klasse 1 reads both; length becomes a
 * spelling question in Klasse 2), schwa = the unstressed e of Ro-se and Na-se, ae/oe/ue = ä ö ü, ai = ei,
 * au = au, oi = eu and äu, ii = the long i of ie, sch = the sch sound, ich = the ich-Laut (ich, Licht, Milch),
 * ach = the ach-Laut (Buch, Dach, Koch), ts = z, ks = x, kv = qu, ng = the ng of Ring, ngk = nk, scht/schp = st and
 * sp at the start of a word (Stern, Spinne). s:z is the voiced s before a vowel (Sonne, Rose), s:s the voiceless s at
 * the end (Haus, los).
 *
 * NOT CODED as own correspondences: doubled consonants (Son-ne, Tel-ler, Pup-pe) are read with the Silbengelenk,
 * one letter closing the first Silbe and the same letter opening the second, so they need no new rule; the
 * Dehnungs-h (Kuh, Uhr, Zahn) and the vocalised r of -er (Lei-ter) are left to Klasse 2 — reading parts of the Klasse 1
 * pages avoid Dehnungs-h words (an Anlautbild may still show one).
 *
 * `final`: a correspondence that is only ever read at the END of a word or Silbe — the Auslautverhärtung: d sounds
 * t in Hund and Rad, b sounds p in Korb, g sounds k in Zug. The default parser never uses it at the start of a Silbe.
 * Verlängern (Hund – Hun-de) is taught as a spelling strategy in Klasse 2.
 *
 * `heart`: the MERKWÖRTER of the stage — very frequent words read as a whole, on sight, before all their letters
 * are taught, so that the first sentences can be built early ("Mila ist lila.", "Die Ro-se ist ro-sa."). A word
 * leaves the heart list of the gate by itself once all its correspondences are taught ("ist" is decodable from
 * stage 6, when t comes; "der", "das" and "und" from stage 8; "die", "sie", "wie" from stage 15). This is the READING
 * sense of Merkwort. In Klasse 2 German teachers also call a word with a Merkstelle (v in Vogel, Dehnungs-h in Uhr,
 * ß, doppelte Mitlaute that cannot be heard) a Merkwort; that spelling sense is not what `heart` lists.
 */
module.exports = {
  locale: 'de',
  stages: [
    { n: 1, name: 'M A', gpc: ['m:m', 'a:a'], heart: [] },
    { n: 2, name: 'L I', gpc: ['l:l', 'i:i'], heart: ['ist'] },
    { n: 3, name: 'O S', gpc: ['o:o', 's:z', 's:s'], heart: ['und'] },
    { n: 4, name: 'E R', gpc: ['e:e', 'e:schwa', 'r:r'], heart: ['der', 'die', 'das'] },
    { n: 5, name: 'U N', gpc: ['u:u', 'n:n'], heart: ['ich'] },
    { n: 6, name: 'T Ei', gpc: ['t:t', 'ei:ai'], heart: ['nicht'] },
    { n: 7, name: 'F H', gpc: ['f:f', 'h:h'], heart: ['sie'] },
    { n: 8, name: 'W D', gpc: ['w:v', 'd:d', 'd:t'], final: ['d:t'], heart: ['wie', 'von'] },
    { n: 9, name: 'Au P', gpc: ['au:au', 'p:p'], heart: ['auch'] },
    { n: 10, name: 'K B', gpc: ['k:k', 'b:b', 'b:p'], final: ['b:p'], heart: ['zu'] },
    { n: 11, name: 'Sch G', gpc: ['sch:sch', 'g:g', 'g:k'], final: ['g:k'], heart: ['ja'] },
    { n: 12, name: 'ch Z', gpc: ['ch:ach', 'ch:ich', 'z:ts'], heart: [] },
    { n: 13, name: 'Ä Ö Ü', gpc: ['ä:ae', 'ö:oe', 'ü:ue'], heart: [] },
    { n: 14, name: 'Eu äu J', gpc: ['eu:oi', 'äu:oi', 'j:j'], heart: [] },
    { n: 15, name: 'ie V', gpc: ['ie:ii', 'v:f', 'v:v'], heart: [] },
    { n: 16, name: 'St Sp', gpc: ['st:scht', 'sp:schp'], heart: [] },
    { n: 17, name: 'Pf ck', gpc: ['pf:pf', 'ck:k'], heart: [] },
    { n: 18, name: 'ß ng nk', gpc: ['ß:s', 'ng:ng', 'nk:ngk'], heart: [] },
    { n: 19, name: 'X Y Qu C', gpc: ['x:ks', 'y:i', 'y:ue', 'qu:kv', 'c:k', 'c:ts'], heart: [] },
  ],
  /** the sounds that count as vowels: every Silbe has exactly one (a Zwielaut counts as one Silbenkönig) */
  vowels: ['a', 'e', 'schwa', 'i', 'o', 'u', 'ae', 'oe', 'ue', 'ai', 'au', 'oi', 'ii'],
};
