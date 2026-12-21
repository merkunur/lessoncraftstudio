'use strict';
/**
 * The Norwegian (bokmål) word list of the readers, småbøkene (Daily Teaching System, Part 8): the words a lydrett småbok may
 * use. Each word is parsed BY RULE from the scope (gate.no.js) and recorded with its stage in lexicon.no.json; a reviewer reads
 * that file once. Every form a book prints is listed as it stands (sol, sola, soler).
 *
 * The bokmål of the series is ordinary and moderate: hunkjønn with -a (sola, jenta, boka, høna, musa, gata) and the article ei
 * once it can be read, hankjønn with -en, no radical forms (not "sauane", not "kasta").
 *
 * WORDS stand in groups by the stage at which they can be read; the gate computes the stage, the group is for the reader of
 * this file. PARSES: words whose spelling does not show how they are read (a short vowel before one consonant: en, til, han;
 * o read as å: tog, sove, som; o that stays o before two consonants: ost, stort, mormor; e read as æ: er, her; a d or t that IS heard:
 * bad, panda, kastet; other silent letters: fugl, halv). STRESS: words not stressed on the first syllable (ba-NAN); the
 * number is the stressed vowel. NAMES are the children and animals of the series, one character each. CARE: words a book prints
 * only when it allows them (a second meaning, or a word some children do not know). Words with rs (først, norsk, bursdag) need
 * no entry: the gate keeps them out of the decodable books before stage 14, because rs is said as sj in most of the country.
 * WARM: the warm-up words of each stage on the companion page, in order; a book shows the first six it does not print
 * itself. Fixed on purpose: a published page must not change, so never reorder, insert or add.
 */
const WORDS = [
  // stage 1-2: s o l i · e r m
  'sol', 'is', 'sil', 'los', 'i', 'mor', 'ris', 'ser', 'se', 'ler', 'le', 'lese', 'leser', 'rose', 'roser', 'rir', 'sier', 'si', 'esel', 'mil', 'mer', 'ror', 'ro', 'mose',
  // stage 3: a t n (blends)
  'sola', 'mat', 'maten', 'tar', 'ta', 'tre', 'nese', 'nesa', 'stol', 'stoler', 'tomat', 'tomater', 'salt', 'lama', 'lamaen', 'ni', 'ti', 'ost', 'osten', 'stor', 'store', 'stort',
  'maler', 'male', 'sint', 'rosa', 'rare', 'rar', 'mormor', 'leter', 'lete', 'snor', 'sti', 'lite', 'liten', 'sliten', 'noe', 'noen', 'lat', 'ren', 'to', 'sitron', 'melon', 'salat', 'lister', 'telt', 'smil', 'smiler', 'isen', 'alt', 'å',
  // stage 4: å v b
  'bil', 'bilen', 'båt', 'båten', 'banan', 'blå', 'vår', 'måne', 'månen', 'våt', 'brev', 'bestemor', 'vinter', 'vinteren', 'tårer', 'lever', 'vi', 'nå', 'så', 'ål', 'robot', 'robåt', 'vase', 'venter', 'vente',
  'bare', 'bror', 'står', 'stå', 'bra', 'bål', 'tåre', 'vet', 'bor', 'bo', 'blir', 'bli', 'år', 'må', 'åtte', 'bær', 'svar', 'låner', 'låne', 'svane', 'biter', 'lav', 'borte', 'bort', 'ålen', 'snart',
  // stage 5: u f k
  'fisk', 'fisken', 'ku', 'kua', 'mus', 'musa', 'sko', 'skoen', 'skoene', 'bok', 'boka', 'skole', 'skolen', 'frukt', 'kake', 'kaker', 'kaka', 'ulv', 'kanin', 'tur', 'lue', 'lua', 'fire', 'far', 'farmor', 'farfar', 'morfar',
  'bestefar', 'baker', 'bake', 'kart', 'snur', 'ute', 'ut', 'uten', 'fin', 'fine', 'fint', 'fort', 'aker', 'ake', 'leker', 'leke', 'liker', 'smaker', 'ekorn', 'flue', 'tuter', 'suser', 'saft', 'svart', 'varm', 'varmt', 'seks',
  'får', 'fra', 'elefant', 'sulten', 'krone', 'kule', 'klar', 'tre', 'måke', 'kråke', 'kutter', 'klut', 'tua', 'maurtue', 'vinterferie', 'fat', 'full', 'flere', 'elv',
  // stage 6: d g ø
  'gris', 'grisen', 'dør', 'døra', 'due', 'gave', 'gaven', 'løve', 'gul', 'øre', 'dag', 'dagen', 'drage', 'dragen', 'snø', 'snøen', 'snør', 'bøker', 'søt', 'gate', 'gata', 'går', 'gå', 'grøt', 'grøten', 'smør', 'danser', 'danse',
  'graver', 'grave', 'løs', 'du', 'deler', 'dele', 'lager', 'lage', 'gule', 'grå', 'størst', 'først', 'gulrot', 'gulv', 'bade', 'bad', 'drar', 'dra', 'mage', 'magen', 'gutter', 'regnjakke', 'løk', 'skogen', 'skog', 'røde', 'glade', 'gode', 'støvlene',
  'våken', 'våkent', 'gevir', 'grønt',
  // stage 7: h j p
  'hest', 'hesten', 'hus', 'jul', 'jula', 'hare', 'haren', 'potet', 'bjørn', 'bjørnen', 'høne', 'høna', 'valp', 'valpen', 'hår', 'pute', 'hage', 'hagen', 'spade', 'spor', 'hale', 'halen', 'pus', 'pusen', 'papir', 'løper', 'løpe', 'løp', 'roper', 'rope',
  'mål', 'lur', 'har', 'ha', 'ja', 'på', 'spiser', 'spise', 'hører', 'prøver', 'prøve', 'spør', 'plaster', 'plask', 'pip', 'hel', 'hele', 'helt', 'henter', 'hente', 'pose', 'jente', 'jenta', 'høst', 'fjøs', 'gress', 'huske', 'husker', 'panda', 'hit', 'pølse', 'pels', 'hånda', 'bursdag',
  // stage 8: y æ
  'lys', 'by', 'byen', 'dyr', 'fly', 'pære', 'sykle', 'ny', 'nye', 'gryte', 'tyv', 'myk', 'bærer', 'bære', 'være', 'blåbær', 'blåbærtur', 'dyrlegen', 'dyrlege', 'nær', 'lærer', 'krype', 'syk', 'sår', 'trær', 'kryper', 'flyr', 'nærmere',
  // stage 9: c q w x z
  'taxi', 'taxien', 'zebra', 'zebraen', 'xylofon', 'xylofonen', 'kiwien', 'cirka', 'centimeter', 'maxitaxi', 'taxier', 'kiwi', 'tone', 'vise', 'visa', 'slår',
  // stage 10: the short vowel before one consonant, o read as å, e read as æ
  'en', 'et', 'er', 'her', 'der', 'han', 'hun', 'min', 'din', 'sin', 'til', 'vil', 'kan', 'skal', 'men', 'den', 'dem', 'ham', 'om', 'som', 'kom', 'nok', 'for', 'at', 'av', 'tog', 'over', 'sover', 'sove', 'hos',
  'rom', 'fem', 'lam', 'klem', 'tom', 'dam', 'dammen', 'frosk', 'frosken', 'post', 'torsk', 'blomst', 'blomster', 'sterk', 'norsk', 'snorker', 'vokser', 'stork', 'kort', 'hjemme', 'forbi',
  // stage 11: dobbel konsonant
  'katt', 'katten', 'ball', 'takk', 'hopp', 'hopper', 'hoppe', 'pappa', 'mamma', 'sykkel', 'nøtter', 'sokk', 'sokker', 'klokke', 'sommer', 'grønn', 'sopp', 'sopptur', 'soppkontrollen', 'finner', 'finne', 'etter', 'troll', 'trollet', 'stubbe', 'spørre', 'grått',
  'oss', 'ikke', 'alle', 'egg', 'eple', 'glass', 'hatt', 'venn', 'sitter', 'ligger', 'legger', 'henne', 'stopper', 'stoppe', 'kommer', 'komme', 'boller', 'oppi', 'opp', 'inn', 'skatt', 'skatten', 'kasse', 'kassa', 'kokk', 'pinne', 'pinnen', 'sammen',
  'tann', 'tanna', 'bamse', 'bamsen', 'bakke', 'bakken', 'bratt', 'suppe', 'suppa', 'napper', 'hurra', 'svømmer', 'nisse', 'støvler', 'ballong', 'tromme', 'trompet', 'ryggen', 'snill', 'fotball', 'friminutt', 'appelsin',
  // stage 12: ei, øy og au
  'stein', 'sau', 'sauen', 'sauer', 'øy', 'øya', 'vei', 'veien', 'nei', 'hei', 'høy', 'høyt', 'øye', 'tau', 'reise', 'leir', 'pause', 'fløyte', 'maur', 'mauren', 'ei', 'gøy', 'bein', 'rein', 'mai', 'hai',
  // stage 13: ng og nk
  'ring', 'bank', 'lang', 'slange', 'finger', 'tenke', 'tenker', 'vinke', 'mange', 'penger', 'onkel', 'vogn', 'seng', 'senga', 'konge', 'kongen', 'benk', 'benken', 'vennebenken', 'hinke', 'hinker', 'henger', 'dingler', 'ingen', 'synge', 'lenge', 'knas',
  // stage 14: sj, skj og sk
  'sjø', 'sjøen', 'ski', 'skje', 'skip', 'sjokolade', 'stasjon', 'skjorte', 'skjorta', 'sky', 'skyer', 'skyene', 'sjiraff', 'skøyter', 'skjerf', 'sjal', 'sjef', 'skinner', 'kanskje', 'skjell',
  // stage 15: kj, tj og k
  'kino', 'kylling', 'kjole', 'kjeks', 'kyss', 'kjøre', 'tjue', 'kirke', 'kjenne', 'kjøkken', 'kjøpe',
  // stage 16: gj, hj, g og hv
  'hval', 'hjul', 'geit', 'gi', 'hvit', 'hjelpe', 'hjem', 'gjemme', 'igjen', 'hvile', 'hva', 'hvem', 'hvor', 'gjør', 'gikk',
  // stage 17: stum d, g og t
  'hund', 'hunden', 'bord', 'rød', 'viktig', 'huset', 'kveld', 'regn', 'rundt', 'fugl', 'jord', 'gård', 'vannet', 'med', 'glad', 'god',
  // a d that is heard (vindu: stage 6), and the silent t of vinduet
  'vindu', 'vinduet', 'bonde', 'bonden',
];
const NAMES = ['Leo', 'Siri', 'Emil', 'Nora', 'Ali', 'Nina', 'Selma', 'Tobias', 'Vera', 'Bo', 'Karim', 'Fatima', 'Mia', 'Ida', 'Adam', 'Frida', 'Gustav', 'Pia', 'Jonas', 'Ylva', 'Lydia', 'Tyra',
  'Max', 'Zara', 'Cecilie', 'Omar', 'Ada', 'Dina', 'Emma', 'Filip', 'Laila', 'Eirik', 'Heidi', 'Samir', 'Lukas', 'Ella', 'Tiril'];
const PARSES = {
  // a short vowel before one consonant (stage 10)
  en: 'e:e n:n', et: 'e:e t:t', han: 'h:h a:a n:n', hun: 'h:h u:u n:n', min: 'm:m i:i n:n', din: 'd:d i:i n:n', sin: 's:s i:i n:n', til: 't:t i:i l:l', vil: 'v:v i:i l:l', kan: 'k:k a:a n:n', skal: 's:s k:k a:a l:l',
  men: 'm:m e:e n:n', den: 'd:d e:e n:n', at: 'a:a t:t', av: 'a:a v:v', hos: 'h:h o:o s:s',
  // o read as å, short and long (stage 10)
  om: 'o:å m:m', som: 's:s o:å m:m', kom: 'k:k o:å m:m', tom: 't:t o:å m:m', nok: 'n:n o:å k:k', for: 'f:f o:å r:r', tog: 't:t o:åå g:g', over: 'o:åå v:v e:e r:r', sove: 's:s o:åå v:v e:e', sover: 's:s o:åå v:v e:e r:r',
  robot: 'r:r o:å b:b o:å t:t', forbi: 'f:f o:å r:r b:b ˈi:ii',
  // e read as æ (stage 10; hvor and hvem need hv too)
  er: 'e:ææ r:r', her: 'h:h e:ææ r:r', der: 'd:d e:ææ r:r', hvor: 'hv:v o:o r:r',
  // o that stays o before two consonants: it counts at stage 1
  ost: 'o:o s:s t:t', osten: 'o:o s:s t:t e:e n:n', stort: 's:s t:t o:oo r:r t:t', fort: 'f:f o:o r:r t:t', bort: 'b:b o:o r:r t:t', borte: 'b:b o:o r:r t:t e:e',
  mormor: 'm:m o:o r:r m:m o:o r:r', morfar: 'm:m o:o r:r f:f a:a r:r', onkel: 'o:o nk:ngk e:e l:l', tromme: 't:t r:r o:o mm:m e:e', skjorte: 'skj:sj o:o r:r t:t e:e', skjorta: 'skj:sj o:o r:r t:t a:a', fotball: 'f:f o:oo t:t b:b a:a ll:l',
  // a d that is heard
  bad: 'b:b a:aa d:d', panda: 'p:p a:a n:n d:d a:a', vindu: 'v:v i:i n:n d:d u:u', vinduet: 'v:v i:i n:n d:d u:u e:e t:-', bonde: 'b:b o:o n:n d:d e:e', bonden: 'b:b o:o n:n d:d e:e n:n',
  // a vowel that stays LONG before two consonants: the t of a long adjective, r and d or n, the first half of a compound
  helt: 'h:h e:ee l:l t:t', fint: 'f:f i:ii n:n t:t', snart: 's:s n:n a:aa r:r t:t', bjørn: 'b:b j:j ø:øø r:r n:n', bjørnen: 'b:b j:j ø:øø r:r n:n e:e n:n',
  bord: 'b:b o:oo rd:r', jord: 'j:j o:oo rd:r', gård: 'g:g å:åå rd:r', gulrot: 'g:g u:uu l:l r:r o:o t:t', dyrlege: 'd:d y:yy r:r l:l e:e g:g e:e', dyrlegen: 'd:d y:yy r:r l:l e:e g:g e:e n:n',
  // a short vowel in the stressed second syllable
  igjen: 'i:i gj:j ˈe:e n:n',
  // a long vowel before a final m
  karim: 'k:k a:a r:r ˈi:ii m:m',
  // a k before i that stays k
  kiwi: 'k:k i:ii w:v i:i', kiwien: 'k:k i:ii w:v i:i e:e n:n',
  // the g of fugl is not heard
  fugl: 'f:f u:uu gl:l',
};
const STRESS = { banan: 2, tomat: 2, tomater: 2, sitron: 2, melon: 2, salat: 2, kanin: 2, elefant: 3, potet: 2, papir: 2, gevir: 2, ballong: 2, trompet: 2, appelsin: 3, hurra: 2, sjiraff: 2, stasjon: 2, sjokolade: 3, xylofon: 3, xylofonen: 3,
  centimeter: 3, friminutt: 3, cecilie: 2, tobias: 2 };
const CARE = ['lur'];
const WARM = {
  2: ['ris', 'mor', 'rose', 'lese', 'sier', 'esel', 'roser', 'mil', 'mose', 'mer'],
  3: ['tre', 'mat', 'nese', 'stol', 'tomat', 'salt', 'lama', 'ni', 'ost', 'stor', 'maler', 'sint'],
  4: ['bil', 'båt', 'banan', 'blå', 'vår', 'måne', 'våt', 'brev', 'bestemor', 'vinter', 'tårer', 'lever'],
  5: ['fisk', 'ku', 'mus', 'sko', 'bok', 'skole', 'frukt', 'kaker', 'ulv', 'kanin', 'tur', 'lue'],
  6: ['gris', 'dør', 'due', 'gave', 'løve', 'gul', 'øre', 'dag', 'drage', 'snø', 'bøker', 'søt'],
  7: ['hest', 'hus', 'jul', 'hare', 'potet', 'bjørn', 'høne', 'valp', 'hår', 'pute', 'hage', 'spade'],
  8: ['lys', 'by', 'dyr', 'fly', 'pære', 'sykle', 'ny', 'gryte', 'tyv', 'myk', 'bærer', 'trær'],
  9: ['taxi', 'zebra', 'kiwi', 'xylofon', 'cirka', 'centimeter', 'maxitaxi', 'taxier', 'taxien', 'zebraen'],
  10: ['rom', 'fem', 'frosk', 'post', 'tog', 'sover', 'blomst', 'sterk', 'sove', 'lam', 'klem', 'stork'],
  11: ['katt', 'ball', 'takk', 'hopp', 'pappa', 'mamma', 'sykkel', 'nøtter', 'sokker', 'klokke', 'sommer', 'hatt'],
  12: ['stein', 'sau', 'øy', 'vei', 'nei', 'høy', 'øye', 'tau', 'reise', 'leir', 'pause', 'fløyte'],
  13: ['ring', 'bank', 'lang', 'slange', 'finger', 'tenke', 'vinke', 'mange', 'penger', 'onkel', 'vogn', 'synge'],
  14: ['sjø', 'ski', 'skje', 'skip', 'sjokolade', 'stasjon', 'skjorte', 'sky', 'sjiraff', 'skøyter', 'skjerf', 'sjal'],
  15: ['kino', 'kylling', 'kjole', 'kjeks', 'kyss', 'kjøre', 'tjue', 'kirke', 'kjenne', 'kjøkken'],
  16: ['hval', 'hjul', 'geit', 'gi', 'hvit', 'hjelpe', 'hjem', 'gjemme', 'igjen', 'hvile'],
  17: ['hund', 'bord', 'rød', 'viktig', 'huset', 'kveld', 'regn', 'rundt', 'fugl', 'jord', 'gård', 'vannet'],
};
/** OWN: the lists of this file alone, without the parts. The pages of the first 60 books are read from OWN (gate.no.js LIVE), so
 *  this file is closed: a later batch writes its words into parts/words.no.<batch>.js and its warm-ups into the book (`warm`). */
const OWN = { WORDS, NAMES, PARSES, STRESS, CARE, WARM };
module.exports = Object.assign(require('./parts.js').withWords('no', OWN), { OWN });   // + parts/words.no.*.js
