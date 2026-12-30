/**
 * it-lit-23-figure.js: the pictures of Batch it-lit-23 (Italian classes seconda and terza: spelling, grammar, words, 2026-12-30): word ->
 * picture. The bank of it-lit-12 and the words that batch did not need. 'q:<id>' = drawn in types/_shared/native/_it-lit-23-disegni.js.
 * Every picture was looked at beside its word: the word is the one an Italian child says.
 */
'use strict';
const F = Object.fromEntries(Object.entries(require('./it-lit-12-figure.js')).map(([k, v]) => [k, { p: v.p }]));
for (const x of `
schiaccianoci=sachunterricht/schiaccianoci-attrezzo;bambina che gioca a calcio=activities/soccer;lama (coltello)=kitchen tools/knife;gamba=body parts/leg;computer=classroom/computer;trombone=music/trombone;saliera=sachunterricht/saliera;veliero=sachunterricht/vanha-purjelaiva;candeliere=q:candeliere;aquila=birds/eagle
vite (pianta)=sachunterricht/vite-pianta;vite (metallo)=sachunterricht/vite-metallo;piuma=easter/feather;palazzo=sachunterricht/hochhaus;riccio di castagna=sachunterricht/castagna-riccio;canna da pesca=camping/fishing_rod;pianoforte=music/piano;stivali=clothing/boots;testa fra le nuvole=q:testa fra le nuvole;mani bucate=q:mani bucate;tostapane=around the house/toaster;lavastoviglie=around the house/dishwasher;arlecchino=sachunterricht/arlecchino;befana=sachunterricht/befana;pulcinella=sachunterricht/pulcinella
`.split(/[;\n]+/).map((q) => q.trim()).filter(Boolean)) { const i = x.indexOf('='); F[x.slice(0, i)] = { p: x.slice(i + 1) }; }
module.exports = F;
