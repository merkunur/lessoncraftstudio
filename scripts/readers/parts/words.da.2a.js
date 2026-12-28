'use strict';
/** Words of the Danish readers, batch 2a (rules: header of words.da.js). Compared with the NST pronunciation lexicon (stage-p/da/rdr-2a/audit.js). */
module.exports = {
  WORDS: [
    // trin 2 to 7
    'la', 'lå', 'kap', 'kørt', 'fast', 'små', 'skru', 'husk', 'træt', 'vuf', 'fint', 'pude', 'paraply', 'farmor', 'lunas', 'ked', 'hel', 'lyst', 'dyb', 'sent',
    // trin 8
    'bilens', 'biler', 'brune', 'byen', 'damen', 'deler', 'flere', 'første', 'graver', 'hiver', 'kroner', 'kære', 'lyner', 'marken', 'mørke', 'mørkt', 'nye', 'lave', 'nyser', 'næse', 'næste', 'næsten', 'prøver',
    'puster', 'puden', 'skærer', 'skoen', 'koen', 'ræven', 'sine', 'skriver', 'sneen', 'stole', 'stolen', 'store', 'stribe', 'striber', 'stuen', 'sæbe', 'time', 'tyve', 'vasker', 'være', 'æble', 'ælter', 'øen', 'åbne',
    // trin 9
    'efter', 'elsker', 'flest', 'glemt', 'orme', 'ormene', 'mormors', 'morfars', 'smelter', 'vente', 'vokser', 'vores', 'net', 'jer',
    // trin 10
    'esser', 'eller', 'bussen', 'lommen', 'glat', 'gætte', 'hellere', 'kasser', 'klassen', 'klassens', 'klokke', 'natten', 'nattens', 'oppe', 'passer', 'rammer', 'række', 'skygge', 'stopper', 'toppen', 'trappen', 'trækker', 'tæller', 'tømmer', 'velkommen',
    // trin 11
    'bump', 'bums', 'drypper', 'dufter', 'flytter', 'krummer', 'luften', 'mindre', 'ryg', 'ryster', 'skinner', 'slik', 'slippe', 'spiller', 'stykke', 'vinteren', 'vipper', 'lister',
    // trin 12
    'bad', 'leder', 'bider', 'brevet', 'både', 'græder', 'hedder', 'lavet', 'lukkede', 'målet', 'nettet', 'nød', 'nødder', 'nået', 'papiret', 'røde', 'teltet', 'træet', 'uden', 'uret',
    // trin 13
    'langt',
    // trin 14
    'anden', 'bedste', 'falder', 'hendes', 'hinanden', 'hjelm', 'hold', 'hvidt', 'lige', 'manden', 'sende', 'skynd', 'stadig', 'tænder', 'vand', 'vandet', 'vinder',
    // trin 15
    'hov', 'højt', 'nøjes', 'peger', 'regnen', 'savner', 'skoven', 'sov', 'sover', 'toget', 'trøjer', 'vogn', 'øjet', 'øjne', 'øv',
    // trin 16
    'chef', 'chefen', 'sjovt', 'taxaen', 'zebraen',
    // trin 17
    'chokolade|kagen', 'elefanten', 'elevatoren', 'fod|bold|banen', 'gule|rod', 'hånd|tasken', 'køkken|bordet', 'køle|skabet', 'lomme|lygte', 'post|kassen', 'sne|manden', 'sol|briller', 'sove|pose', 'sove|posen',
    'store|bror', 'vand|flaske', 'vand|pyt',
  ],
  NAMES: ['Freja', 'Hanna', 'Jamila', 'Zara', 'Max', 'Oscar', 'Elias', 'Turbo', 'Gerda', 'Paris'],
  PARSES: {
    orme: 'o:o r:r m:m e:ə', ormene: 'o:o r:r m:m e:ə n:n e:ə', elefanten: 'e:e l:l e:ə f:f a:a n:n t:t e:ə n:n', elevatoren: 'e:e l:l e:ə v:v a:a t:t o:å r:r e:ə n:n',
    zebraen: 'z:s e:e b:b r:r a:a e:ə n:n', freja: 'f:f r:r ej:aj a:a', ryg: 'r:r y:ø g:g', sneen: 's:s n:n e:e e:ə n:n', stadig: 's:s t:t a:a d:ð ig:i', velkommen: 'v:v e:æ l:l k:k o:å mm:m e:ə n:n',
  },
  STRESS: { paraply: 3, jamila: 2, elias: 2, paris: 2, papiret: 2, elefanten: 3, elevatoren: 3, hinanden: 2 },
  LYD: [
    'i:i fint hvidt paris',
    'i:e lister mindre skinner slik slippe spiller vinder vinteren vipper',
    'u:u bussen husk puster turbo vuf',
    'u:å bump bums dufter krummer luften lukkede',
    'y:y dyb lyst pyt skygge',
    'y:ø drypper flytter lygte ryster skynd stykke',
    'e:e flest hedder hel hendes ked sent',
    'e:æ chef chefen jer net',
    'o:o mormors morfars rod',
    'o:å vores',
  ],
};
