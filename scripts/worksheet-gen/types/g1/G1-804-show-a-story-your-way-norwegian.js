/** G1-804 — Show a Story Your Way (Norwegian) (Batch no-lit-1, Daily Teaching System, 2026-12-22; Norwegian 1. trinn, the lesson no1-nor-hoytlesing#5). types/_shared/no-lit-1-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-1-new.js');

module.exports = makeType({
  id: 'G1-804', slug: 'show-a-story-your-way-norwegian', mode: 'visboka', exerciseType: 'drawing',
  i18n: { en: { title: 'Show a Story Your Way (Norwegian)', instruction: 'Choose how to show a moment of a story and plan it.' }, no: { title: 'Vis boka: tegn, lek, syng eller bygg', instruction: 'Velg hvordan du vil vise en del av fortellingen, og lag en plan.' } },
  skillSentence: { no: { full: 'velger ut en del av en fortelling og viser den ved å tegne, spille, synge, bygge eller danse', short: 'vise en fortelling på sin egen måte' } },
});
