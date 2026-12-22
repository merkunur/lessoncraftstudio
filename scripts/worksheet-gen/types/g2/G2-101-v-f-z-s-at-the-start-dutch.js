/** G2-101: Vuur of fiets, zon of sok: v, f, z en s vooraan (Batch nl-lit-2, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-2-new.js mode 'vfzs'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-2-new.js');
module.exports = makeType({
  id: 'G2-101', slug: 'v-f-z-s-at-the-start-dutch', mode: 'vfzs',
  i18n: { en: { title: "Vuur or Fiets, Zon or Sok: v, f, z and s (Dutch)", instruction: "Say the word and write the first letter: v, f, z or s." }, nl: { title: "Vuur of fiets, zon of sok: v, f, z en s vooraan", instruction: "Zeg het woord en schrijf de eerste letter: v, f, z of s. Doe daarna het dictee." } },
  skillSentence: { nl: { full: "Bij v en z trilt je keel, bij f en s niet. Het kind zegt het woord, kiest de goede letter vooraan en schrijft het woord op in een zin of dictee.", short: "Kiezen tussen v en f en tussen z en s vooraan." } },
});
