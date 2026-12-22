/** K-131: Groot, groter: groeit alles mee? (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-a.js, mode 'groeit'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-131', slug: 'does-everything-grow-along-dutch', exerciseType: 'comparing-sizes',
  i18n: { en: { title: "Big, Bigger: Does Everything Grow Along? (Dutch)", instruction: "Small, middle or big: circle what fits the animal." }, nl: { title: "Groot, groter: groeit alles mee?", instruction: "Klein, middelste of groot: omcirkel wat bij het dier past." } },
  skillSentence: { nl: { full: "Bedenken wat er mee verandert als iemand of iets groter wordt.", short: "Bedenken wat er mee verandert als iemand of iets groter wordt." } },
}, require('../_shared/native/_nl-math-gaps-a.js').PAGES['K-131']);
