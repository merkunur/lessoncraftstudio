'use strict';
/**
 * The French reading scope (Daily Teaching System, readers): the order in which a CP class in France studies the
 * correspondances graphèmes-phonèmes (CGP), in STAGES (étapes). A texte déchiffrable of stage N uses only the
 * correspondences of stages 1 to N and the mots-outils taught up to N.
 *
 * What the order rests on
 *   Programme de français du cycle 2 (BOENJS of 31 October 2024): 12 to 15 regular, frequent CGP by the end of
 *     période 1, 25 to 30 by the middle of the year, all the usual ones by the end of CP; the CE1 makes even the most
 *     complex ones automatic. By the middle of CP pupils know that final letters can be silent. The words read as a
 *     whole are kept to a minimum: children read déchiffrable texts.
 *   Conseil scientifique de l'éducation nationale, note 14 (September 2025): vowels first, and the frequent digraphs ou,
 *     on, an EARLY, not after the whole alphabet; sounds that can be held long first (f, ch, j, v, s, l, r), then the
 *     stops and the nasals; e first only at the end of a word (le, je); en after an (it has two values); syllables CV,
 *     then CVC, then CCV and CCVC.
 *   Guide « Pour enseigner la lecture et l'écriture au CP » (Ministère): regular before irregular, frequent before rare, a
 *     quick start, letters that look or sound alike apart (d stands in stage 5, b only in stage 6, both after p and t; m
 *     and n apart; ch and j apart from s and z). The CP sound cards keep the same distance: d, then b, another letter between.
 *
 * Grades: grande section only prepares (sounds, letters, the first syllables); it reads no book of this series. All
 * stages are CP; stage 18 is finished in CE1. Période 1 (September, October): stages 1 to 3. Période 2 (November,
 * December): 4 to 6. Période 3 (January, February): 7 to 10. Période 4 (March, April): 11 to 14. Période 5 (May to July):
 * 15 to 18. CE1 reads every stage again for speed.
 *
 * Codes ("spelling:sound"). `_` = the letter is not heard. Sounds: é, è (also ê, ei, ai), e (le), eu (one code for the
 * two eu: jeu, fleur; likewise one a, one o), ou, u, on, an, in, un, oi, oin, ien; j = the sound of je, gn, ks, gz, y = the
 * glide of fille and yeux. A doubled consonant (ll, tt, mm) is read as one sound and comes with its letter.
 *
 * `blends`: from that stage a word may have two consonant sounds side by side (livre, porte).
 * LETTRES MUETTES. The final e (lune, amie) is silent from stage 2. The final s, x, t, d, p, z (and c, g, b after a nasal)
 * is silent from stage 5 (chat, nous, grand, loup). As French CP books do, the books of this series print every silent
 * letter in GREY (gate.fr.js `mute`, reader-book.js), so the child sees which letter not to sound: chat, pluie, les
 * souris. The teacher's page says so. The plural verb ending -ent waits for stage 16, h for 13.
 * LIAISON. Compulsory liaisons (les amis, un ours) are avoided; where a book has one, its note explains it (rule F6).
 * Élision (l'école, d'eau) is read as one syllable with the next word and is free from the letter's stage.
 *
 * `heart` (mots-outils): the few words read as a whole before their spelling is taught, or never read as spelled.
 * "et", "est", "les", "des", "mes", "tes", "ses" stay mots-outils for good, like "pied" (the only common word with ed = é), "monsieur" and "femme"; "un" is read as spelled from stage 11, "une"
 * from 4, "dans" from 6, "elle" and "avec" from 8, "c'est" keeps its "est", "y" from 10, "chez" from 15.
 */
module.exports = {
  locale: 'fr',
  stages: [
    { n: 1, grades: [1, 1], period: 1, name: 'a i o u é l r', gpc: ['a:a', 'à:a', 'i:i', 'o:o', 'u:u', 'é:é', 'l:l', 'll:l', 'r:r', 'rr:r'], heart: ['et', 'est'] },
    { n: 2, grades: [1, 1], period: 1, name: 's m f e', gpc: ['s:s', 'ss:s', 'm:m', 'mm:m', 'f:f', 'ff:f', 'e:e', 'e:_'], heart: ['un', 'une'] },
    { n: 3, grades: [1, 1], period: 1, name: 'ch ou v j', gpc: ['ch:ch', 'ou:ou', 'où:ou', 'v:v', 'j:j'], heart: ['les'] },
    { n: 4, grades: [1, 1], period: 2, name: 'n p t', gpc: ['n:n', 'nn:n', 'p:p', 'pp:p', 't:t', 'tt:t'], heart: ['des'] },
    { n: 5, grades: [1, 1], period: 2, name: 'd, lettres muettes', show: ['d', 'cha(t)'], blends: true,
      gpc: ['d:d', 'dd:d', 's:_', 'x:_', 't:_', 'd:_', 'p:_', 'z:_', 'c:_', 'g:_', 'b:_', 'l:_'], heart: ['c’', 'mes', 'dans'] },
    { n: 6, grades: [1, 1], period: 2, name: 'b, on an', show: ['b', 'on  om', 'an  am'], gpc: ['b:b', 'bb:b', 'on:on', 'om:on', 'an:an', 'am:an'], heart: ['y', 'ses'] },
    { n: 7, grades: [1, 1], period: 3, name: 'c k qu g', gpc: ['c:k', 'cc:k', 'k:k', 'ck:k', 'qu:k', 'q:k', 'g:g', 'gg:g', 'gu:g'], heart: ['tes', 'avec'] },
    { n: 8, grades: [1, 1], period: 3, name: 'è ê, e = è', show: ['è  ê', 'elle  mer'], gpc: ['è:è', 'ê:è', 'ë:è', 'e:è', 'â:a', 'î:i', 'ô:o', 'û:u', 'ù:u'], heart: ['deux'] },
    { n: 9, grades: [1, 1], period: 3, name: 'oi eu œu', gpc: ['oi:oi', 'oî:oi', 'eu:eu', 'œu:eu'], heart: ['chez'] },
    { n: 10, grades: [1, 1], period: 3, name: 'z, s = z, y = i', show: ['z  rose', 'stylo'], gpc: ['z:z', 's:z', 'x:z', 'y:i'], heart: ['aussi'] },
    { n: 11, grades: [1, 1], period: 4, name: 'in ain ein un', show: ['in  im', 'ain  ein', 'un'], gpc: ['in:in', 'im:in', 'yn:in', 'ym:in', 'ain:in', 'aim:in', 'ein:in', 'un:un', 'um:un'], heart: ['fait'] },
    { n: 12, grades: [1, 1], period: 4, name: 'au eau en', show: ['au  eau', 'en  em'], gpc: ['au:o', 'eau:o', 'en:an', 'em:an'], heart: ['ces', 'ce'] },
    { n: 13, grades: [1, 1], period: 4, name: 'ai ei h', gpc: ['ai:è', 'aî:è', 'ei:è', 'h:_', 'th:t'], heart: ['pied', 'cet', 'cette'] },
    { n: 14, grades: [1, 1], period: 4, name: 'c = s, ç, g = j', show: ['ce  ci  ç', 'ge  gi'], gpc: ['c:s', 'ç:s', 'g:j', 'ge:j', 'x:s'], heart: ['monsieur', 'aujourd’hui'] },
    { n: 15, grades: [1, 1], period: 5, name: 'er ez et gn', gpc: ['er:é', 'ez:é', 'et:è', 'gn:gn'], heart: ['femme'] },
    { n: 16, grades: [1, 1], period: 5, name: 'ill ail eil, -ent', show: ['ill  ail  eil', '-ent muet'], gpc: ['ill:y', 'il:y', 'ill:iy', 'ent:_', 'ue:eu', 'œ:eu'], heart: [] },
    { n: 17, grades: [1, 1], period: 5, name: 'ien oin ph', gpc: ['ien:ien', 'en:in', 'oin:oin', 'ph:f'], heart: [] },
    { n: 18, grades: [1, 2], period: 5, name: 'y x w tion', show: ['y  x', 'w  tion'], gpc: ['y:y', 'oy:oiy', 'ay:èy', 'uy:uiy', 'x:ks', 'x:gz', 'w:ou', 'w:v', 'tion:sion', 'ï:i', 'ch:k', 'm:_', 'sc:s'], heart: [] },
  ],
  /** the sounds that count as vowels */
  vowels: ['a', 'i', 'o', 'u', 'é', 'e', 'è', 'ou', 'on', 'an', 'in', 'un', 'oi', 'eu', 'oin', 'ien', 'iy', 'oiy', 'èy', 'uiy', 'sion'],
  /** the letters before which c says s and g says j */
  softVowels: ['e', 'i', 'y', 'é', 'è', 'ê', 'ë', 'î', 'ï'],
};
