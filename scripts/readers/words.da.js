'use strict';
/**
 * The Danish word list of the readers, minibøgerne (Daily Teaching System, Part 8): the words a lydret minibog may use. Each word
 * is parsed BY RULE from the scope (gate.da.js) and recorded with its trin in lexicon.da.json; a reviewer reads that file once. Every
 * form a book prints is listed as it stands (sol, solen, sole).
 *
 * WORDS stand in groups by the trin at which they can be read; the gate computes the trin, the group is for the reader of this
 * file. LYD: the sound of the stressed vowel where the spelling can say two things (i, u, y in a closed syllable; e and o before one
 * final consonant): one line for each sound, 'i:e fisk vind …'; checked against the pronunciation lexicon (stage-p/da/rdr1/audit.js). PARSES:
 * words whose spelling no rule shows (Ida with a hard d; ligner, where nobody hears the g). STRESS: words not stressed on the first
 * syllable (ba-NAN); the number is the stressed vowel. NAMES are the children and animals of the series, one character each. CARE:
 * words a book prints only when it allows them (a second meaning, or a word some children do not know).
 * WARM: the warm-up words of each trin on the companion page, in order; a book shows the first six it does not print itself,
 * so the first six always show what is new at the trin. Fixed on purpose: a published page must not change, so never reorder,
 * insert or add.
 */
const WORDS = [
  // trin 1: s o l i
  'sol', 'is', 'i', 'so',
  // trin 2: m r e a
  'mor', 'ser', 'se', 'ler', 'le', 'ror', 'ro', 'ris', 'sal', 'lim', 'rar', 'mel', 'lam', 'mos', 'mil', 'ros', 'rim',
  // trin 3: n t å b
  'en', 'bi', 'bil', 'to', 'ti', 'ben', 'banan', 'år', 'ren', 'så', 'nål', 'bål', 'tal', 'nat', 'sål', 'ni', 'bar', 'sen', 'rat', 'bor', 'min', 'sin', 'mit', 'sit', 'tå', 'nå', 'må', 'mål', 'å',
  // trin 4: v u f h
  'hat', 'far', 'har', 'hår', 'han', 'hun', 'mus', 'hus', 'nu', 'fin', 'bus', 'tur', 'vi', 'fat', 'mur', 'vat', 'ur', 'hal', 'var', 'lur', 'får', 'sur', 'ham', 'sofa', 'tuba',
  // trin 5: k d g p
  'kat', 'ko', 'du', 'på', 'mu', 'rap', 'gås', 'gå', 'går', 'kan', 'gul', 'pil', 'kam', 'dal', 'pas', 'gab', 'pap', 'dam', 'kål', 'gal', 'din', 'kakao',
  // trin 6: j ø y æ
  'æg', 'bær', 'syr', 'ny', 'lyn', 'læ', 'ja', 'jul', 'by', 'dør', 'hæl', 'dyr', 'jo', 'rør', 'pæn', 'lys', 'bøf', 'kø', 'væk', 'næb', 'hør',
  // trin 7: to konsonanter sammen
  'frø', 'sår', 'står', 'grønt', 'skal', 'stol', 'tak', 'sne', 'klar', 'træ', 'klask', 'kvæk', 'smask', 'sten', 'stor', 'snart', 'alt', 'hans', 'smør', 'sti', 'sko', 'blå', 'gris', 'tre', 'klap', 'brun', 'glas', 'grå', 'fly', 'hals', 'salt', 'mormor', 'fars', 'svøm', 'tut', 'varm', 'krabbe', 'arme',
  // trin 8: -e, -er og -en
  'månen', 'måne', 'bierne', 'løber', 'smiler', 'bare', 'pære', 'pæren', 'råber', 'læser', 'hører', 'mere', 'gaber', 'svarer', 'haven', 'musen', 'frøen', 'viser', 'fniser', 'lærerens', 'næsen', 'laver', 'fryser', 'skålen', 'griner', 'myre', 'hele', 'spiser', 'spise', 'fisker', 'pose', 'bilen', 'gave', 'maler', 'solen', 'krone', 'hare', 'tale', 'isen', 'løve', 'fire', 'træer', 'låner', 'låne', 'koger', 'dame', 'fine', 'flyver', 'gaver', 'kører', 'sner', 'stien',
  // trin 9: e som æ, o som å
  'for', 'ost', 'henter', 'fem', 'mus', 'kom', 'seks', 'op', 'hop', 'telt', 'hest', 'kop', 'pels', 'top', 'bold', 'vest', 'sok', 'post', 'nem', 'tom', 'kort', 'fest', 'om', 'men', 'venter', 'hos', 'os', 'børn', 'blomsten',
  // trin 10: dobbelt konsonant
  'gemmer', 'kasse', 'kassen', 'katten', 'tæppe', 'klokken', 'hopper', 'otte', 'kommer', 'koppen', 'sætter', 'ægget', 'alle', 'begge', 'bytter', 'lille', 'katte', 'hoppe', 'trappe', 'bolle', 'bakke', 'mappe', 'sokker', 'hætte', 'komme', 'flotte',
  // trin 11: i som e, u som å, y som ø
  'briller', 'nisse', 'nissen', 'drikker', 'fisk', 'fisken', 'kun', 'slipper', 'kys', 'kysser', 'ligger', 'suppe', 'bukser', 'spille', 'sytten', 'dukke', 'ligge', 'smuk', 'kysse', 'til', 'vil', 'ikke', 'hul', 'kul',
  // trin 12: blødt d og -et
  'grød', 'ud', 'mudder', 'sidder', 'båd', 'båden', 'blad', 'glider', 'god', 'lyd', 'våde', 'mad', 'huset', 'rød', 'gade', 'sidde', 'brød', 'side', 'tæppet', 'fad', 'sød', 'bade', 'med', 'ned',
  // trin 13: ng og nk
  'onkel', 'onkels', 'kuffert', 'tung', 'slange', 'penge', 'kylling', 'kyllingen', 'vinger', 'gyngen', 'mange', 'længe', 'syng', 'sang', 'synger', 'sangen', 'gynger', 'lang', 'ring', 'bænk', 'seng', 'tænke', 'konge', 'tank', 'finger', 'skinke', 'drenge',
  // trin 14: stumt h, d og g
  'flag', 'bordet', 'kage', 'dag', 'hundens', 'syg', 'sofaen', 'hunden', 'hund', 'hende', 'hjælper', 'kartofler', 'finder', 'rund', 'tynd', 'hånd', 'ligner', 'mand', 'jorden', 'hvid', 'gulv', 'hjul', 'bord', 'pige', 'tand', 'lidt', 'kold', 'plads', 'uge', 'gård', 'hjem', 'sand', 'siger', 'hvem', 'hvor', 'hvad',
  // trin 15: ej, øj, av og ov
  'nej', 'hej', 'tog', 'hav', 'leg', 'øje', 'sove', 'løg', 'skov', 'brev', 'vej', 'høj', 'liv', 'ræv',
  // trin 16: sj, ch, c, x, z og w
  'zebra', 'cykel', 'taxa', 'sjov', 'chips', 'sjal', 'cirkel', 'station', 'cirkus', 'cola', 'wok', 'zone',
  // trin 17: lange ord
  'sne|mand', 'sol|skin', 'chokolade', 'bil|tur', 'fod|bold', 'is|bjørn', 'køle|skab', 'sol|brille', 'skole|taske', 'hånd|bold', 'sand|kasse', 'mel|pose',
];

const NAMES = ['Mia', 'Leo', 'Omar', 'Lea', 'Mis', 'Nina', 'Noa', 'Nana', 'Bo', 'Ali', 'Vera', 'Fia', 'Musa', 'Pia', 'Adam', 'Oda', 'Ida', 'Jonas', 'Maja', 'Frida', 'Alma', 'Klara', 'Malte', 'Stine', 'Sofie', 'Storm', 'Selma',
  'Ella', 'Otto', 'Emma', 'Anna', 'Viggo', 'Amir', 'Karla', 'Amina'];

const PARSES = { 'kylling': 'k:k y:y ll:l i:e ng:ng', 'kyllingen': 'k:k y:y ll:l i:e ng:ng e:ə n:n', 'dødningehånd': 'd:d ø:ø d:ð n:n i:e ng:ng e:ə + h:h å:å nd:n',
  ida: 'i:i d:d a:a', oda: 'o:o d:d a:a', adam: 'a:a d:d a:a m:m', frida: 'f:f r:r i:i d:d a:a',
  zebra: 'z:s e:e b:b r:r a:a', ligner: 'l:l i:i g:- n:n e:ə r:r', bold: 'b:b o:å l:l d:d', hende: 'h:h e:e nd:n e:ə',
};
const STRESS = { banan: 2, sofie: 2, amina: 2, amir: 2, kakao: 2, kartofler: 2, station: 2, chokolade: 3 };
const LYD = [
  'i:i is lim ris mil rim bil min sin fin din pil mis amir gris viggo ild lille mit sit hvid chips cirkel cirkus',
  'i:e fisk fisken ikke til vil nisse nissen briller drikker slipper ligger ligge spille sidder sidde vinger ring finger skinke lidt finder brille fisker skin',
  'u:u mus hus hun bus tur mur ur lur sur gul jul brun tut slut hjul mudder hund hunden hundens musa ud',
  'u:å kun suppe bukser dukke smuk gulv kuffert tung rund hul kul',
  'y:y lyn syr dyr lys lyd syg bytter kylling kyllingen',
  'y:ø kys kysser kysse sytten gyngen gynger syng synger tynd',
  'e:e en ben ren sen mel sten ser ler ned sner',
  'e:æ fem men nem hjem hvem med',
  'o:o sol mor bor mos ros stol stor bord bordet jorden god mormor fod ror',
  'o:å kom op hop kop top sok tom om for hos os wok kort hvor',
];
const CARE = ['nar', 'øl', 'pik', 'tis'];
const WARM = {
  2: ['ris', 'sal', 'mel', 'rar', 'lam', 'mos', 'lim', 'mil', 'ros', 'rim'],
  3: ['nål', 'bål', 'tal', 'ben', 'nat', 'to', 'ni', 'sål', 'bil', 'sen', 'rat', 'bor', 'bar'],
  4: ['vi', 'sur', 'fat', 'mur', 'vat', 'hal', 'ur', 'var', 'lur', 'bus', 'fin', 'hår'],
  5: ['gul', 'pil', 'kam', 'dal', 'gab', 'pas', 'pap', 'dam', 'kan', 'kål', 'gal', 'gås'],
  6: ['jul', 'by', 'dør', 'hæl', 'dyr', 'jo', 'rør', 'pæn', 'lys', 'bøf', 'kø'],
  7: ['sko', 'blå', 'gris', 'tre', 'klap', 'brun', 'glas', 'sti', 'grå', 'hals', 'fly', 'salt'],
  8: ['pose', 'løber', 'bilen', 'gave', 'maler', 'solen', 'krone', 'hare', 'tale', 'isen', 'løve', 'fire'],
  9: ['hest', 'hop', 'kop', 'telt', 'pels', 'top', 'fem', 'sok', 'vest', 'post', 'fest', 'nem'],
  10: ['katte', 'hoppe', 'trappe', 'bolle', 'bakke', 'mappe', 'sokker', 'hætte', 'komme', 'flotte'],
  11: ['suppe', 'fisk', 'kys', 'bukser', 'spille', 'sytten', 'dukke', 'ligge', 'kysse', 'smuk', 'nisse'],
  12: ['mad', 'huset', 'rød', 'gade', 'sidde', 'brød', 'side', 'tæppet', 'fad', 'sød', 'bade'],
  13: ['ring', 'bænk', 'seng', 'tænke', 'konge', 'tank', 'finger', 'skinke', 'drenge', 'lang'],
  14: ['hvid', 'mand', 'kage', 'hjul', 'bord', 'pige', 'tand', 'lidt', 'kold', 'plads', 'uge', 'gård', 'hjem', 'sand'],
  15: ['vej', 'tog', 'hav', 'øje', 'sove', 'leg', 'løg', 'skov', 'brev', 'høj', 'liv', 'ræv'],
  16: ['cykel', 'zebra', 'taxa', 'sjov', 'chips', 'sjal', 'cirkel', 'station', 'cirkus', 'cola', 'wok', 'zone'],
  17: ['snemand', 'solskin', 'chokolade', 'fodbold', 'biltur', 'isbjørn', 'køleskab', 'solbrille', 'skoletaske', 'håndbold', 'sandkasse', 'melpose'],
};
/** words whose trin the poisons prove, both ways (gate.da.js --poison): [word, trin] */
const PROVE = [['sol', 1], ['mor', 2], ['banan', 3], ['mus', 4], ['kat', 5], ['lyn', 6], ['stol', 7], ['måne', 8], ['hest', 9], ['katten', 10], ['fisk', 11], ['kys', 11], ['mudder', 12], ['kylling', 13], ['kage', 14], ['ligner', 14], ['skov', 15], ['cykel', 16], ['snemand', 17], ['chokolade', 17]];
const OWN = { WORDS, NAMES, PARSES, STRESS, LYD, CARE, WARM };
module.exports = Object.assign(require('./parts.js').withWords('da', OWN), { OWN, PROVE });
