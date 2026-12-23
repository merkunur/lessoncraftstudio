'use strict';
/* scripts/assessments/authored/nl-lit-k.js (nl-units-k, 2026-12-22): kaartjes die bij naam zijn gekozen. Eerst de laatste stap van de ladder ‘letters en klanken’ (de s en de v). Alleen woorden
 * met één medeklinker vooraan, in beide versies even moeilijk: A sok en veer, B vis en soep (step, slak en vlinder beginnen met twee). */
const set = (goed, a, b) => '^(?=[^→]*' + a + ')(?=[^→]*' + b + ').*→ ?' + goed + '$';
const P = {};
P['placement-letters-sounds|nl1-taal-eerste-letters|1:letter-sound-intro#de-letters-s-en-v'] = { type: 'G1-684', seeds: 16, instr: 'Zeg het woord. Welke klank hoor je vooraan? Zet een kring om die letter.',
  pickA: [set('s', 'm', 'k'), set('v', 'm', 'i')], pickB: [set('v', 'k', 'm'), set('s', 'v', 'i')] };
// waar zit de poes: twee kaartjes in elke versie, geen plek komt terug
P['nlk-taal-precies-zeggen|K:place-words#waar-is-de-poes-op-onder-naast'] = { type: 'K-199', pickA: ['→ ?achter de boom$', '→ ?op de tafel$'], pickB: ['→ ?onder de stoel$', '→ ?in de kist$'] };
module.exports = { P };
