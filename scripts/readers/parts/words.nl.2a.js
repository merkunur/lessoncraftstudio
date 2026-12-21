'use strict';
/** Words of batch 2a (picture readers, niveau A to E), grouped by the stap at which each becomes readable; gate.nl.js computes that stap. */
module.exports = {
  WORDS: [
    // stap 3 tot 9
    'koop', 'kas', 'zat', 'kies', 'lam', 'tot', 'vol', 'deel', 'tel', 'dus', 'woef', 'tuut',
    // stap 10
    'knip', 'plak', 'belt', 'krijgt', 'piept', 'ons', 'huilt', 'proef', 'graaft', 'kwijt', 'blijf', 'krak', 'kwaak', 'golf', 'klapt', 'ruikt', 'durf', 'poets', 'breit', 'iets', 'niets',
    'sterk', 'tilt', 'zwaar', 'vriest', 'legt', 'pikt', 'graat', 'telt', 'stoom', 'pluk', 'kookt', 'neemt', 'taart',
    // stap 11
    'schijn', 'schijnt', 'vangt', 'struik', 'kerst', 'ting',
    // stap 12
    'baard', 'grond',
    // stap 13
    'leer',
    // stap 15
    'optilt', 'muggen', 'schoenen', 'tandarts', 'elke', 'klitten', 'dikke', 'rijden', 'groene', 'appelmoes', 'worden',
  ],
  // Flits is a tortoise; Afrika and the two feast days are here only for their capital (a new word of a picture reader, never a word to sound out)
  NAMES: ['Flits', 'Afrika', 'Koningsdag', 'Suikerfeest'],
  PARSES: { afrika: 'a:aa f:f r:r i:ie k:k a:aa', koningsdag: 'k:k o:oo n:n i:i ng:ng s:s d:d a:a g:g' },
  JOIN: { optilt: 'op|tilt', tandarts: 'tand|arts', appelmoes: 'appel|moes', suikerfeest: 'suiker|feest' },
};
