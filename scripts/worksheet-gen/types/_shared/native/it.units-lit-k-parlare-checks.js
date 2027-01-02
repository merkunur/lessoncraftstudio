/**
 * it.units-lit-k-parlare-checks.js (UI5, 2027-01-02): the cards of the observation of one unit of the 5-year-olds, «Parlo, ascolto, dico la mia» (itk-ita-parlare). A file of its own, because the places of the right
 * answers of it.units-lit-k-checks.js are set over the whole file: a unit more in it would move pictures on forms that are live. The insegnante reads every question; the child circles a sign or a picture and never
 * reads a word. {N} = the names of the pictures in the order in which they stand on the page. The part the insegnante watches: WRITE below and the rubric.
 */
'use strict';
const engine = require('./_unit-checks-engine.js'), F = require('./_it-units-lit-k-checks-figs.js');
const o = (w) => ({ h: () => F.pic(w), c: w });
/** the four signs of the sheet, in the same order on every card; the sign of the two children is a drawing of the page file */
const SEGNI = [['far ridere', 'd:doel-lachen'], ['spiegare', 'd:doel-uitleggen'], ['chiedere', 'd:doel-vragen'], ['fare pace', 'd:prl-pace']];
/** the question mark as a line: a printed «?» inside an answer would be read as its text */
const MARK = '<path d="M20.4 17 c0 -6.4 9.2 -6.4 9.2 0 c0 4.2 -4.6 4 -4.6 8.4" fill="none" stroke="#F2784B" stroke-width="3.6" stroke-linecap="round"/><circle cx="25" cy="31" r="2.2" fill="#F2784B"/>';
const perche = (s, right) => ({ q: `«${s}» Serve a far ridere, spiegare, chiedere o fare pace?`, fast: 1, right, o: SEGNI.map(([c, d]) => ({ h: () => { require('./_it-parlare-pagine.js'); return F.pic(d, 40).replace(/<text[^>]*>\?<\/text>/, MARK); }, c })) });
/** the first sentence of a tale, 'the picture that does not belong · two that do' */
const centra = (s, ws) => ({ q: `«${s}» Che cosa non c’entra: {N}?`, o: ws.split(' ').map(o) });

const units = { 'itk-ita-parlare': {
  'K-196': ['Perché lo dice? Cerchia il segno.',
    perche('Mi fai vedere come si allaccia?', 'chiedere'), perche('Oggi mi chiamo signora Polpetta e dormo nel piatto!', 'far ridere'), perche('D’autunno le foglie cadono e l’albero si riposa.', 'spiegare'), perche('Ti ho spinto. Mi dispiace tanto.', 'fare pace'),
    perche('Il mio naso è un campanello: din don, chi è?', 'far ridere'), perche('A che ora arriva il pulmino?', 'chiedere'), perche('Il tuo castello è caduto per colpa mia. Lo rifaccio con te.', 'fare pace'), perche('La colla va dietro la figura, così resta attaccata al foglio.', 'spiegare')],
  'K-194': ['Ascolta il racconto. Cerchia la figura che non c’entra.',
    centra('Abbiamo apparecchiato la tavola.', 'chitarra piatto forchetta'), centra('Abbiamo aggiustato una sedia.', 'torta martello chiodo'), centra('Nel prato abbiamo visto tanti insetti.', 'nave ape farfalla'),
    centra('Abbiamo pulito la sezione.', 'gelato scopa spugna'), centra('Abbiamo fatto una passeggiata nel bosco.', 'forno albero fungo'), centra('Ci siamo vestiti per uscire.', 'pesce giacca scarpe')] } };
const write = { 'K-929': [['sezione', 'Racconta un gioco che hai fatto in sezione. Un amico ti fa una domanda.'], ['giardino', 'Racconta un gioco che hai fatto in giardino. Un amico ti fa una domanda.']] };
const out = engine({ loc: 'it', name: 'units-lit-k-parlare', units, write });
for (const s of Object.values(out.SETS)) for (const x of Object.values(s)) for (const it of x.A.concat(x.B)) if (it.q.includes('{N}')) { const n = it.o.map((y) => y.c); it.q = it.q.replace('{N}', n.slice(0, -1).join(', ') + ' o ' + n[n.length - 1]); }
module.exports = out;
