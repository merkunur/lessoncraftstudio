/** G1-006 — A Card for a Friend and for a Feast (Finnish) (Batch fi-lit-1, Daily Teaching System, 2026-12-24; Finnish 1. luokka, the lesson fi-literacy-6). types/_shared/fi-lit-1-new.js */
'use strict';
const { makeType } = require('../_shared/fi-lit-1-new.js');

module.exports = makeType({
  id: 'G1-006', slug: 'greeting-card-finnish', exerciseType: 'picture-writing',
  i18n: { en: { title: "A Card for a Friend and for a Feast (Finnish)", instruction: "Choose a greeting and finish the card." }, fi: { title: "Kortti ystävälle ja juhlaan", instruction: "Valitse tervehdys ja kirjoita kortti valmiiksi." } },
  skillSentence: { fi: { full: "Oppilas valitsee tilanteeseen sopivan tervehdyksen, kirjoittaa korttiin viestin ja nimensä ja tietää, mitä osoitteessa pitää olla.", short: "Kirjoittaa kortti, jossa on tervehdys, viesti ja nimi." } },
});
