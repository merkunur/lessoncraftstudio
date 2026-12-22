/** Toetskaartjes die van de bladen zelf komen, met de woorden van een Nederlandse leerkracht (nakijkronde 2026-12-22): verhaaltjes met
 *  ‘ze’ en ‘hij’, mandarijnen, fruit dat je plukt en in rijen legt; hele en halve uren in woorden (1 uur, half 3); bij het inwisselen
 *  per versie een som die gewoon kan en een som die niet kan. De bladen zelf blijven zoals ze zijn. Motor en proef: _nl-check-text.js. */
'use strict';
const { verhaal, tekst, uren } = require('./_nl-check-text.js');
const out = {};
for (const id of ['K-642', 'K-643', 'G1-240', 'G1-213', 'G1-567', 'G1-568', 'G1-569', 'G1-511', 'G1-570', 'G1-571', 'G1-572', 'G2-506', 'G2-509', 'G2-510', 'G2-511', 'G2-512', 'G2-518', 'G3-372', 'G3-373', 'G3-374', 'G3-375', 'G3-376', 'G3-485', 'G3-486']) out[id] = verhaal;
for (const id of ['G1-148', 'G1-149', 'G1-233', 'G1-234']) out[id] = tekst(uren);
out['G2-513'] = tekst((h) => h, { plain: true });
module.exports = out;
