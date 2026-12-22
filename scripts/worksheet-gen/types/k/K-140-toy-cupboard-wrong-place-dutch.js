/** K-140: De speelgoedkast: wat staat er verkeerd? (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-c.js, mode 'kast'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-140', slug: 'toy-cupboard-wrong-place-dutch', exerciseType: 'position-words',
  i18n: { en: { title: "The Toy Cupboard: What Is in the Wrong Place? (Dutch)", instruction: "Two things have changed places. Circle both in the right cupboard." }, nl: { title: "De speelgoedkast: wat staat er verkeerd?", instruction: "Twee dingen zijn omgewisseld. Omcirkel ze allebei in de rechterkast." } },
  skillSentence: { nl: { full: "Vertellen waar iets hoort met woorden als boven, onder en naast.", short: "Vertellen waar iets hoort met woorden als boven, onder en naast." } },
}, require('../_shared/native/_nl-math-gaps-c.js').PAGES['K-140']);
