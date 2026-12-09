'use strict';
/**
 * The Swedish word list of the readers, småböckerna (Daily Teaching System, Part 8.4): the words a ljudenlig småbok may
 * use. Each word is parsed BY RULE from the scope (gate.sv.js) and recorded with its stage in lexicon.sv.json; a reviewer
 * reads that file once. Every form a book prints is listed as it stands (sol, solen, solar): Swedish inflects, and the
 * definite form is its own word here (räv, räven), so no ending is added by the gate.
 *
 * Åk 1 words only. Left out on purpose: the short-vowel words before one consonant (en, han, den, men, kan, min, vem,
 * in, vän) and the words with o read as å (rosa, sova) until stage 10, where the scope teaches them; the words that
 * break the soft-k rule (kex, kemi); the g that is silent or says j inside a word (säger, roligt, morgon); ch, -tion
 * and the doubled vowel (choklad, station, zoo). The words are grouped by the stage at which they become readable
 * (scope.sv.js); a group may hold earlier words a book needs.
 *
 * PARSES: the words whose spelling does not show how they are read (a short stressed vowel before one consonant, an o
 * read as å). Their parse puts them at stage 10, where the scope teaches them; they are the heart words of the early
 * stages that become readable later (som, kom, hon, hade).
 * STRESS: the words not stressed on the first syllable (ka-NIN, ci-TRON); the number is the stressed vowel.
 * NAMES are the children and animals of the series (one character each across the books). RARE / CARE: words a book
 * prints only when it allows them.
 */
const WORDS = [
  // stage 1-2: s o l a · r i m
  'sol', 'sola', 'solar', 'sal', 'sa', 'is', 'ris', 'mor', 'mormor', 'lila', 'lim', 'rosor', 'i', 'mil', 'rimar', 'mos',
  // stage 3: n e t (blends)
  'solen', 'sten', 'stenar', 'stenen', 'tre', 'ost', 'osten', 'mat', 'maten', 'matar', 'ritar', 'rita', 'ser', 'ler',
  'tar', 'ren', 'renar', 'liten', 'lite', 'inte', 'ner', 'rosen', 'rosorna', 'isen', 'stor', 'stora', 'stort', 'stol',
  'stolen', 'nos', 'nosen', 'letar', 'leta', 'mer', 'mera', 'salt', 'smal', 'snart', 'tomat', 'tomater', 'tant',
  'sitter', 'lat', 'ritat', 'tomten', 'tent', 'stam', 'nio', 'trast', 'stolt', 'nöjd', 'sist',
  // stage 4: u f å
  'mus', 'musen', 'ful', 'fin', 'fina', 'fint', 'fot', 'foten', 'far', 'farmor', 'morfar', 'ut', 'ute', 'nu', 'så',
  'år', 'åt', 'sur', 'får', 'fåret', 'mår', 'står', 'tur', 'fru', 'frun', 'fast', 'fler', 'flera', 'fat', 'sås',
  'nosa', 'fem', 'fula', 'tuta', 'ruta', 'rutor', 'flöt', 'måla', 'målar', 'mule', 'stå', 'rå', 'åra',
  // stage 5: k ä v
  'kaka', 'kakor', 'kakorna', 'ko', 'kor', 'kon', 'kul', 'kalv', 'kalven', 'kanin', 'kaninen', 'kaniner', 'säl',
  'sälen', 'räv', 'räven', 'val', 'valen', 'väska', 'väskan', 'vi', 'var', 'vit', 'vita', 'äta', 'äter', 'åker',
  'läsa', 'läser', 'leker', 'leka', 'vilar', 'kastar', 'kvist', 'kvistar', 'mask', 'maskar', 'smakar', 'tak', 'vas',
  'vasen', 'kvast', 'kalas', 'ska', 'skola', 'skolan', 'kort', 'korv', 'kvar', 'varm', 'varma', 'när', 'är', 'kär',
  'vår', 'våren', 'vatten', 'vinter', 'snäll', 'äventyr', 'mäter', 'kör', 'skata', 'rakt', 'åka', 'vakar',
  // stage 6: h j d
  'hus', 'huset', 'hund', 'hunden', 'har', 'ha', 'ja', 'du', 'då', 'hit', 'dit', 'hos', 'hand', 'handen', 'jul',
  'julen', 'jo', 'dra', 'drar', 'där', 'här', 'hare', 'haren', 'rida', 'rider', 'huvud', 'hår', 'hav', 'havet',
  'jord', 'jamar', 'sedan', 'hela', 'hälsar', 'dansar', 'hon', 'hade', 'ljus', 'djur',
  // stage 7: g y p
  'går', 'gå', 'gata', 'gatan', 'glad', 'glada', 'gris', 'grisen', 'gul', 'gula', 'grå', 'gräs', 'gräset', 'sanden', 'gräver',
  'gräva', 'by', 'byn', 'ny', 'nya', 'påse', 'påsen', 'park', 'parken', 'paket', 'gråter', 'ropar', 'pratar', 'apa',
  'apor', 'spade', 'spaden', 'syr', 'flyga', 'flyger', 'fågel', 'fåglar', 'dyker', 'kryper', 'gav', 'dag', 'dagen',
  'tyg', 'pirat', 'post', 'prata', 'gurka', 'sopar', 'stig', 'tåg', 'fyra', 'på', 'ger', 'gömmer', 'sniglar', 'kom',
  // stage 8: b ö
  'bil', 'bilen', 'bok', 'boken', 'bo', 'bor', 'bär', 'björn', 'bröd', 'röd', 'röda', 'snö', 'snön', 'snöar', 'öga',
  'öra', 'bord', 'barn', 'båt', 'båten', 'bad', 'blå', 'bra', 'blöt', 'blöta', 'lök', 'löv', 'bita', 'bära', 'hör',
  'höra', 'över', 'söt', 'söta', 'gröt', 'grön', 'gröna', 'byta', 'tröja', 'börjar', 'akrobater', 'frön',
  // stage 9: c x z w q
  'taxi', 'cirkus', 'citron', 'sax', 'lax', 'växer', 'axel', 'zebra', 'citroner', 'saxen', 'laxen', 'lina',
  // stage 10 and 11: short vowels and doubled consonants (in the list for the heart words that become readable)
  'som', 'till',
];
const NAMES = ['Leo', 'Lisa', 'Nils', 'Mira', 'Sara', 'Elin', 'Tina', 'Selma', 'Fia', 'Tuva', 'Vera', 'Pia', 'Pias', 'Sota',
  'Max', 'Wilma', 'Ture', 'Greta', 'Felix', 'Lucia', 'Klara', 'Edvin', 'Ylva', 'Omar', 'Anton', 'Mia', 'Ida'];
// the words whose spelling does not show how they are read: a short stressed vowel before one consonant, an o read as å
const PARSES = {
  som: 's:s o:å m:m',
  kom: 'k:k o:å m:m',
  hon: 'h:h o:o n:n',
  hade: 'h:h a:a d:d e:e',
};
// the words not stressed on the first syllable: the number of the stressed vowel
const STRESS = { kanin: 2, kaninen: 2, kaniner: 2, kalas: 2, tomat: 2, tomater: 2, paket: 2, pirat: 2, citron: 2, lucia: 2, akrobater: 3 };
const RARE = ['äventyr', 'mil', 'rimar', 'tent', 'stam', 'mule', 'rå', 'åra', 'vakar', 'trast', 'mos', 'sal'];
const CARE = ['pias'];
module.exports = { WORDS, NAMES, PARSES, STRESS, RARE, CARE };
