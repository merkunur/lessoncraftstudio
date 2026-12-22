/**
 * nl-lit-3-rijm.js: the Dutch verses of the kleuter page "Zelf rijmen: maak het versje af" (point K:finish-the-rhyme, list
 * nl-literacy-3; Batch nl-lit-3, 2026-12-22). Own verses. One row:
 *   a, b    the two lines; the last word of b is missing        s   the word a ends on (picture)      r  the rhyme (picture)
 *   n       a picture that neither rhymes nor makes sense       f   fits the sentence but does not rhyme
 * The article in b fits all three pictures, so grammar does not give the answer away.
 */
'use strict';
module.exports = {
  lang: 'nl',
  t: { choose: 'Welk plaatje rijmt?', draw: 'Teken het woord dat rijmt.', own: 'Maak zelf een rijm. Teken en zeg het.', read: 'versje' },
  own: ['huis', 'boom', 'beer', 'kat', 'bal'],
  v: [
    { a: '‘Piep!’ zegt een kleine muis.', b: 'Kom maar binnen in mijn', s: 'muis', r: 'huis', n: 'peer', f: 'tent' },
    { a: 'Buiten zit een bruine beer.', b: 'Hij eet een lekkere, zoete', s: 'beer', r: 'peer', n: 'sok', f: 'aardbei' },
    { a: 'Op het dak daar staat een haan.', b: 'Hij kijkt heel lang naar de', s: 'haan', r: 'maan', n: 'trui', f: 'zon' },
    { a: 'Oma bakt een grote koek.', b: 'Daarna leest zij in een', s: 'koek', r: 'boek', n: 'lamp', f: 'brief' },
    { a: 'Aan de lijn daar hangt een rok.', b: 'Op de grond daar ligt een', s: 'rok', r: 'sok', n: 'giraf', f: 'schoen' },
    { a: 'Op het water vaart een schip.', b: 'Op het dek daar loopt een', s: 'schip', r: 'kip', n: 'wortel', f: 'hond' },
    { a: 'In de wei daar loopt een schaap.', b: 'In de boom daar zit een', s: 'schaap', r: 'aap', n: 'auto', f: 'eekhoorn' },
    { a: 'Op mijn hoofd daar staat een hoed.', b: 'En ik sta op één', s: 'hoed', r: 'voet', n: 'bij', f: 'been' },
    { a: 'Aan de haak daar hangt een jas.', b: 'En daarnaast daar hangt een', s: 'jas', r: 'tas', n: 'wolf', f: 'sjaal' },
    { a: 'Onder mijn grote bed', b: 'ligt een mooie groene', s: 'bed', r: 'pet', n: 'zaag', f: 'sok' },
    { a: 'In de la daar ligt een tang.', b: 'Of is het soms een', s: 'tang', r: 'slang', n: 'taart', f: 'lepel' },
    { a: 'In de tuin daar bloeit een roos.', b: 'Ik doe hem in een', s: 'roos', r: 'doos', n: 'ezel', f: 'vaas' },
  ],
  title: 'Zelf rijmen: maak het versje af',
  aim: 'Het kind maakt een versje af met een woord dat rijmt en bedenkt zelf een rijm.',
  hint: { 1: 'Noem eerst samen alle plaatjes. Lees het versje twee keer en laat het laatste woord weg. Zeg daarna het versje met de hele groep.', 2: 'Bij elk versje past één plaatje wel in de zin, maar het rijmt niet. Zeg de twee woorden na elkaar: klinken ze aan het eind hetzelfde?', 3: 'Er zijn geen plaatjes om uit te kiezen. Bij het eigen rijm is elk woord goed dat rijmt, ook een grappig verzonnen woord.' },
  l: ['Luister naar het versje. Welk plaatje rijmt? Zet er een kring om.', 'Luister goed. Eén plaatje past wel, maar rijmt niet. Welk plaatje rijmt?', 'Luister naar het versje en teken het woord dat rijmt.'],
  sk: ['Een schaap in de wei, en in de boom een … Het kind luistert naar twee regels, kiest het plaatje dat rijmt en bedenkt daarna zelf een rijm.', 'Een versje afmaken met een woord dat rijmt.'],
};
