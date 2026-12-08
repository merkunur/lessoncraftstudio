#!/usr/bin/env node
/**
 * Italian exercise-type topic pages whose name starts with an article or a verb ("Il calendario", "Unisci i puntini")
 * rendered the template heading "Schede di {topic}" → "Schede di Il calendario", which is not Italian. Each gets its
 * own h1 (and title + description where the page had none) in frontend/content/topic-seo-overrides/it.json.
 * Single-axis entries: indexing is unaffected. Idempotent; --check reports drift.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'frontend', 'content', 'topic-seo-overrides', 'it.json');
const CHECK = process.argv.includes('--check');

const E = {
  'dot-to-dot': { h1: 'Unisci i puntini: schede da stampare' },
  synonyms: { h1: 'I sinonimi: schede per la primaria' },
  'color-by-number': { h1: 'Conta e colora: schede da stampare', title: 'Conta e colora – schede da colorare per bambini (PDF)', metaDescription: 'Schede conta e colora: leggi il numero, trova il colore giusto e colora il disegno. Per la scuola dell\'infanzia e la primaria, da stampare in PDF gratis.' },
  'read-and-color': { h1: 'Leggi e colora: schede da stampare', title: 'Leggi e colora – schede di lettura per la primaria (PDF)', metaDescription: 'Schede leggi e colora: leggi la parola o la frase e colora il disegno come dice il testo. Lettura e comprensione per la primaria, da stampare in PDF gratis.' },
  'number-of-the-day': { h1: 'Il numero del giorno: schede da stampare', title: 'Il numero del giorno – schede di matematica per la primaria', metaDescription: 'Schede del numero del giorno: scrivi il numero, contalo, scomponilo e rappresentalo in modi diversi. Routine di matematica per la primaria, PDF gratis.' },
  calendar: { h1: 'Il calendario: schede da stampare', title: 'Il calendario – schede su giorni, mesi e stagioni (PDF)', metaDescription: 'Schede sul calendario: giorni della settimana, mesi dell\'anno, date e domande sul calendario per la scuola primaria. Da stampare in PDF gratis.' },
  'letter-of-the-week': { h1: 'La lettera della settimana: schede', title: 'La lettera della settimana – schede per imparare l\'alfabeto', metaDescription: 'Schede per la lettera della settimana: riconosci la lettera, ricalcala, trova le parole che iniziano con il suo suono. Per infanzia e prima, PDF gratis.' },
  seasons: { h1: 'Le stagioni: schede da stampare', title: 'Le stagioni – schede per bambini da stampare (PDF)', metaDescription: 'Schede sulle stagioni: primavera, estate, autunno e inverno, il tempo, gli alberi e i vestiti di ogni stagione. Per infanzia e primaria, PDF gratis.' },
  opposites: { h1: 'I contrari: schede da stampare', title: 'I contrari – schede per bambini da stampare (PDF)', metaDescription: 'Schede sui contrari: grande e piccolo, alto e basso, pieno e vuoto. Abbina le coppie di parole e di immagini. Per infanzia e prima, da stampare in PDF gratis.' },
  'read-and-do': { h1: 'Leggi ed esegui: schede da stampare', title: 'Leggi ed esegui – schede di comprensione per la primaria', metaDescription: 'Schede leggi ed esegui: leggi la consegna e fai quello che dice, disegna, colora o segna. Comprensione delle istruzioni per la primaria, PDF gratis.' },
  'verb-forms': { h1: 'Il presente dei verbi: schede', title: 'Il presente dei verbi – schede per la primaria (PDF)', metaDescription: 'Schede sul presente indicativo: completa le frasi con la forma giusta del verbo e abbinala alla persona. Grammatica per la primaria, da stampare in PDF gratis.' },
  feelings: { h1: 'Le emozioni: schede da stampare', title: 'Le emozioni – schede per bambini da stampare (PDF)', metaDescription: 'Schede sulle emozioni: riconosci gioia, tristezza, rabbia e paura nei volti e nelle situazioni e dai un nome a ciò che provi. Infanzia e primaria, PDF gratis.' },
  'human-body': { h1: 'Il corpo umano: schede da stampare', title: 'Il corpo umano – schede per la primaria da stampare (PDF)', metaDescription: 'Schede sul corpo umano: le parti del corpo, i nomi e la loro funzione, da riconoscere e abbinare. Scienze per l\'infanzia e la primaria, PDF gratis.' },
  'five-senses': { h1: 'I cinque sensi: schede da stampare', title: 'I cinque sensi – schede per bambini da stampare (PDF)', metaDescription: 'Schede sui cinque sensi: vista, udito, olfatto, gusto e tatto. Abbina gli organi di senso alle cose che percepiamo. Per infanzia e primaria, PDF gratis.' },
  'weather-symbols': { h1: 'Il tempo atmosferico: schede', title: 'Il tempo atmosferico – schede con i simboli del meteo (PDF)', metaDescription: 'Schede sul tempo atmosferico: sole, pioggia, neve, vento e nuvole, i simboli del meteo e cosa indossare. Per infanzia e primaria, da stampare in PDF gratis.' },
  cloze: { h1: 'Completa le frasi: schede da stampare', title: 'Completa le frasi – schede per la primaria (PDF)', metaDescription: 'Schede per completare le frasi: scegli la parola che manca e scrivila nello spazio. Lettura e comprensione per la scuola primaria, da stampare in PDF gratis.' },
  'question-words': { h1: 'Le domande della frase: schede', title: 'Chi, che cosa, dove, quando – schede per la primaria', metaDescription: 'Schede sulle parole delle domande: chi, che cosa, dove, quando e perché. Abbina la domanda alla risposta giusta. Per la scuola primaria, PDF gratis.' },
  family: { h1: 'I membri della famiglia: schede', title: 'La famiglia – schede sui membri della famiglia (PDF)', metaDescription: 'Schede sulla famiglia: mamma, papà, fratelli, nonni e zii, i nomi dei membri della famiglia e l\'albero genealogico. Per infanzia e primaria, PDF gratis.' },
  plants: { h1: 'Le parti della pianta: schede', title: 'Le parti della pianta – schede per la primaria (PDF)', metaDescription: 'Schede sulle parti della pianta: radice, fusto, foglie, fiore e frutto, da riconoscere e scrivere. Scienze per la scuola primaria, da stampare in PDF gratis.' },
  'animal-life-cycles': { h1: 'Il ciclo vitale degli animali: schede', title: 'Il ciclo vitale degli animali – schede per la primaria', metaDescription: 'Schede sul ciclo vitale: dall\'uovo alla farfalla, dal girino alla rana, dal pulcino alla gallina. Metti in ordine le fasi. Scienze per la primaria, PDF gratis.' },
};

const raw = fs.readFileSync(F, 'utf8');
const doc = JSON.parse(raw);
const S = doc.singleAxis;
const bad = [];
let changed = 0;
for (const [k, v] of Object.entries(E)) {
  if (v.title && v.title.length > 60) bad.push(k + ': title ' + v.title.length);
  if (v.metaDescription && (v.metaDescription.length < 120 || v.metaDescription.length > 160)) bad.push(k + ': description ' + v.metaDescription.length);
  const cur = S[k] || {};
  const next = { ...cur };
  for (const f of ['title', 'h1', 'metaDescription']) if (v[f] && !cur[f]) next[f] = v[f];
  if (JSON.stringify(next) !== JSON.stringify(cur)) { S[k] = next; changed++; }
}
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
if (CHECK) { console.log(changed ? 'it-topic-headings: ' + changed + ' would change' : 'it-topic-headings: current'); process.exit(changed ? 1 : 0); }
fs.writeFileSync(F, JSON.stringify(doc, null, raw.match(/\n( +)"/)[1].length) + (raw.endsWith('\n') ? '\n' : ''));
console.log('it-topic-headings: ' + changed + ' entries written');
