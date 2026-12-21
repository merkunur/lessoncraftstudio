'use strict';
/**
 * Words of batch 1b (57 leesboekjes, stap 3 to 18; 2026-12-21), added to words.nl.js by parts.js. Every form a book or its warm-up
 * prints, by the stap of the book that needed it first; the gate computes the stap at which the word can be read.
 * PARSES: ze-bra (the b and r begin the second lettergreep, so the e is long); zus-je (the u of "zus" stays short); gelijk (stressed on
 * -lijk, which then says ij, not the doffe -lijk of vrolijk). Left out on purpose, because spelling and sound differ: pony, mama, papa,
 * auto, computer, camping, team.
 */
module.exports = {
  WORDS: [
    // stap 4
    'baas',
    // stap 5
    'das', 'boon',
    // stap 6
    'lees',
    // stap 10
    'krak', 'vloer', 'blijft', 'staan', 'vraag', 'speel', 'moest', 'krijgt', 'taart',
    // stap 11
    'raakt', 'iets', 'bot', 'kraan', 'spuit', 'piept',
    // stap 13
    'giet', 'eend', 'vindt', 'kwaak', 'rechts', 'stapt',
    // stap 14
    'schept', 'woont', 'vlek', 'verf',
    // stap 15
    'meel', 'stuift', 'lijkt', 'schildpad', 'neemt', 'houdt', 'plukt', 'omlaag', 'grond', 'dekbed', 'bobbel', 'voeten', 'zus', 'zachter', 'stiller', 'voorop', 'optocht', 'laarzen', 'raar', 'nou',
    // stap 16
    'apen', 'zwaait', 'terug', 'lawaai', 'buren', 'jullie', 'vraagt', 'zeggen', 'niets', 'alle', 'zebra', 'zebrapad', 'strepen', 'fietsen', 'stoppen', 'wakker', 'regent', 'dop', 'waterfles', 'zeven', 'stenen', 'legt', 'beek', 'droog', 'overkant', 'natte', 'piep', 'vogels', 'komen', 'erbij', 'laatste', 'tomaten', 'te', 'pluk', 'liggen', 'week', 'vlieger', 'knapt', 'maandag', 'schoolhek',
    // stap 17
    'geheime', 'briefje', 'geheim', 'schoolplein', 'hele', 'ijsjes', 'verstopt', 'zich', 'lekker', 'zusje', 'gesnurk', 'vogeltje', 'balkon', 'beweegt', 'doosje', 'rust', 'na', 'uurtje', 'klinkt', 'gefladder', 'gebroken', 'verdrietig', 'tekenen', 'pakken', 'stiften', 'draakje', 'gips',
    // stap 18
    'precies', 'gelijk', 'pauze', 'juicht', 'mixer', 'cijfer', 'yoga', 'pyjama', 'hun', 'rats', 'scheurt', 'typen', 'extra', 'cent', 'stoelen', 'instappen', 'handen', 'juni',
  ],
  NAMES: ['Kasper', 'Max'],
  JOIN: { overkant: 'over|kant', dekbed: 'dek|bed', schildpad: 'schild|pad', omlaag: 'om|laag', voorop: 'voor|op', optocht: 'op|tocht', erbij: 'er|bij', schoolhek: 'school|hek', schoolplein: 'school|plein', waterfles: 'water|fles', maandag: 'maan|dag', instappen: 'in|stappen' },
  STRESS: { terug: 2, lawaai: 2, tomaten: 2, geheim: 2, geheime: 2, verstopt: 2, gesnurk: 2, balkon: 2, beweegt: 2, gefladder: 2, gebroken: 2, verdrietig: 2, precies: 2, pyjama: 2 },
  PARSES: { zebra: 'z:z e:ee b:b r:r a:aa', zebrapad: 'z:z e:ee b:b r:r a:aa + p:p a:a d:t', zusje: 'z:z u:u s:s je:jq', gelijk: 'ge:gq l:l ij:ei k:k' },
};
