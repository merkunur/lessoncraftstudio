/** G1-004 — Reading Bingo: Here and There (Finnish) (Batch fi-lit-1, Daily Teaching System, 2026-12-24; Finnish 1. luokka, the lesson fi-literacy-4). types/_shared/fi-lit-1-new.js */
'use strict';
const { makeType } = require('../_shared/fi-lit-1-new.js');

module.exports = makeType({
  id: 'G1-004', slug: 'reading-bingo-finnish', exerciseType: 'read-and-do',
  i18n: { en: { title: "Reading Bingo: Here and There (Finnish)", instruction: "Play reading bingo and write what you read." }, fi: { title: "Lukubingo: luen siellä ja täällä", instruction: "Pelaa lukubingoa ja kirjoita, mitä luit." } },
  skillSentence: { fi: { full: "Oppilas lukee joka päivä vähän eri paikoissa ja eri seurassa, merkitsee lukemisensa bingoon ja kertoo, missä lukeminen oli mukavinta.", short: "Lukea joka päivä vähän ja merkitä se bingoon." } },
});
