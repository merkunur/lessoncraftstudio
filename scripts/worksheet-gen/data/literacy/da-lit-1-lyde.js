/**
 * da-lit-1-lyde.js: words for the Danish 1. klasse pages on sounds (Batch da-lit-1, 2026-12-28).
 *   SKIFT1  level 1 of G1-882: five sets of five [word, new word (has a picture), 'v', old sound, new sound]
 *   SKIFT   [word, new word, kind, old, new]: v = one sound changes, l = one is added, p = one is taken away
 *   KAEDE   chains: one sound changes each time
 *   HUSE    G1-184: pictures whose vowel letter says its name / another sound, by letter
 *   TO_L, TO_S   G1-184: words and sentences to read
 *   HAARD, BLOED, MIDT  G1-183: pictures with d first, soft d last, soft d in the middle
 */
'use strict';
module.exports = {
SKIFT1: [
    [['sal', 'sæl', 'v', 'a', 'æ'], ['pil', 'bil', 'v', 'p', 'b'], ['lus', 'mus', 'v', 'l', 'm'], ['sko', 'ske', 'v', 'o', 'e'], ['hat', 'kat', 'v', 'h', 'k']],
    [['mus', 'hus', 'v', 'm', 'h'], ['so', 'ko', 'v', 's', 'k'], ['sæl', 'sol', 'v', 'æ', 'o'], ['lås', 'gås', 'v', 'l', 'g'], ['bål', 'bil', 'v', 'å', 'i']],
    [['kat', 'hat', 'v', 'k', 'h'], ['mål', 'bål', 'v', 'm', 'b'], ['kø', 'sø', 'v', 'k', 's'], ['lus', 'hus', 'v', 'l', 'h'], ['sal', 'sol', 'v', 'a', 'o']],
    [['lam', 'lim', 'v', 'a', 'i'], ['så', 'tå', 'v', 's', 't'], ['ham', 'kam', 'v', 'h', 'k'], ['hus', 'mus', 'v', 'h', 'm'], ['stil', 'stol', 'v', 'i', 'o']],
    [['gås', 'lås', 'v', 'g', 'l'], ['kål', 'bål', 'v', 'k', 'b'], ['ske', 'sko', 'v', 'e', 'o'], ['to', 'ko', 'v', 't', 'k'], ['lys', 'lyn', 'v', 's', 'n']],
  ],
SKIFT: [
    ['sol', 'sal', 'v', 'o', 'a'], ['sal', 'sæl', 'v', 'a', 'æ'], ['mus', 'lus', 'v', 'm', 'l'], ['bil', 'pil', 'v', 'b', 'p'], ['gul', 'jul', 'v', 'g', 'j'], ['by', 'ny', 'v', 'b', 'n'], ['ko', 'to', 'v', 'k', 't'], ['hus', 'lus', 'v', 'h', 'l'], ['bål', 'mål', 'v', 'b', 'm'], ['kam', 'ham', 'v', 'k', 'h'], ['ske', 'sne', 'v', 'k', 'n'], ['stol', 'stil', 'v', 'o', 'i'], ['tal', 'tæl', 'v', 'a', 'æ'], ['bær', 'bor', 'v', 'æ', 'o'], ['gås', 'lås', 'v', 'g', 'l'], ['kat', 'hat', 'v', 'k', 'h'], ['får', 'hår', 'v', 'f', 'h'], ['få', 'så', 'v', 'f', 's'],
    ['is', 'ris', 'l', '', 'r'], ['ris', 'gris', 'l', '', 'g'], ['ko', 'sko', 'l', '', 's'], ['ro', 'bro', 'l', '', 'b'], ['lå', 'blå', 'l', '', 'b'], ['ø', 'sø', 'l', '', 's'], ['æg', 'læg', 'l', '', 'l'], ['tå', 'stå', 'l', '', 's'], ['ål', 'nål', 'l', '', 'n'], ['ror', 'bror', 'l', '', 'b'],
    ['sko', 'ko', 'p', 's', ''], ['gris', 'ris', 'p', 'g', ''], ['ris', 'is', 'p', 'r', ''], ['bro', 'ro', 'p', 'b', ''], ['sol', 'so', 'p', 'l', ''], ['stå', 'så', 'p', 't', ''], ['kø', 'ø', 'p', 'k', ''], ['bål', 'ål', 'p', 'b', ''], ['blå', 'lå', 'p', 'b', ''],
  ],
KAEDE: [['sol', 'sal', 'sæl'], ['mus', 'hus', 'lus'], ['ni', 'bi', 'by'], ['bil', 'bål', 'mål'], ['tå', 'gå', 'få'], ['ko', 'so', 'sø'], ['hat', 'kat', 'kan'], ['bær', 'bor', 'mor'], ['by', 'sy', 'så'], ['ham', 'kam', 'kat']],
  HUSE: {
    i: [['is', 'bil', 'kniv', 'gris', 'skib', 'lim', 'tiger', 'rive'], ['fisk', 'ring', 'nisse', 'finger', 'skinke']],
    o: [['sol', 'ko', 'sko', 'krone', 'rose', 'pose', 'stol', 'bro'], ['kop', 'sok', 'ost', 'kost', 'bold', 'klokke', 'blomst', 'tromme', 'blomme']],
    e: [['sten', 'ske', 'ben'], ['telt', 'hest', 'vest', 'pensel', 'seng']],
    y: [['fly', 'sky', 'lyn', 'myre'], ['gynge']],
  },
  /** words to read without a picture: [word, letter, says its name] */
TO_L: { i: [['fin', 1], ['bi', 1], ['stil', 1], ['pil', 1], ['skrive', 1], ['til', 0], ['fisk', 0], ['klip', 0], ['grim', 0], ['spil', 0]], o: [['stor', 1], ['mose', 1], ['kone', 1], ['bror', 1], ['folk', 0], ['kort', 0], ['kop', 0], ['ost', 0], ['hop', 0]], e: [['se', 1], ['sen', 1], ['ben', 1], ['sne', 1], ['let', 0], ['fem', 0], ['nem', 0], ['hest', 0]], y: [['by', 1], ['ny', 1], ['dyr', 1], ['sy', 1], ['kys', 0], ['dryp', 0], ['lygte', 0]], u: [['gul', 1], ['tur', 1], ['nu', 1], ['jul', 1], ['smuk', 0], ['pumpe', 0], ['sluk', 0], ['frugt', 0]] },
  /** a sentence with one word whose vowel says another sound: [sentence, that word] */
TO_S: [['Ida ser en fisk.', 'fisk'], ['Bo så en kop.', 'kop'], ['Vi så en hest.', 'hest'], ['Du ser en sok.', 'sok'], ['Ida så en blomst.', 'blomst'], ['Vi så en ost.', 'ost'], ['Bo ser en pensel.', 'pensel'], ['Du ser en bold.', 'bold'], ['Vi så en kost.', 'kost'], ['Mia ser et telt.', 'telt']],
  /** a sentence and its picture (level 2) */
TO_P: [['Min fisk er i en sø.', 'fisk'], ['Min hest er stor.', 'hest'], ['Min ost er gul.', 'ost'], ['Min kop er blå.', 'kop'], ['Vi er i et telt.', 'telt'], ['Min bold er gul.', 'bold'], ['Min vest er ny.', 'vest'], ['Jeg har en pensel.', 'pensel'], ['Der er en blomst til mor.', 'blomst'], ['Der er hul i min sok.', 'sok']],
  HAARD: ['dør', 'due', 'dukke', 'drage', 'dåse', 'delfin'], BLOED: ['brød', 'fod', 'båd', 'blad', 'grød', 'ged', 'gulerod'], MIDT: ['pude', 'rede'],
  D_LAES: ['mad', 'rød', 'bad', 'glad', 'sød', 'dyr', 'du', 'dag', 'dør', 'hvid', 'god', 'sad'], D_MIDT: ['gade', 'side', 'bade', 'pude', 'rede'],
  D_S: [['Alma spiser sit brød.', 'brød'], ['Der ligger en båd ved broen.', 'båd'], ['Min pude er rød.', 'pude'], ['Der er en fugl i sin rede.', 'rede'], ['Geden spiser et blad.', 'blad'], ['Oscar ser en dør.', 'dør'], ['Min fod er våd.', 'fod'], ['Dukken er glad.', 'dukke']],
  /** level 3: sentences with -et; every word with a soft d */
  D_ET: ['Glasset er tomt.', 'Brevet er til dig.', 'Skibet er stort.', 'Huset er gult.', 'Tæppet er nyt.', 'Skabet er grønt.'], D_ET2: ['Kassen er i skabet.', 'Katten sidder i træet.', 'Bolden er i badet.', 'Vi er i huset.', 'Nu ser jeg skibet.', 'Mia sad på gulvet.'],
  D_DIK: ['mad', 'rød', 'gade', 'side', 'pude', 'huset', 'bad', 'fod', 'træet', 'glad'],
};
