/** K-138: Hoelang duurt het? Tijd meten (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-b.js, mode 'hoelang'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-138', slug: 'how-long-does-it-take-dutch', exerciseType: 'telling-time',
  i18n: { en: { title: "How Long Does It Take? Measuring Time (Dutch)", instruction: "Count the claps. For whom does it take longer or shorter?" }, nl: { title: "Hoelang duurt het? Tijd meten", instruction: "Tel de klappen. Bij wie duurt het langer of korter?" } },
  skillSentence: { nl: { full: "Vergelijken wat lang of kort duurt met klappen en een zandloper.", short: "Vergelijken wat lang of kort duurt met klappen en een zandloper." } },
}, require('../_shared/native/_nl-math-gaps-b.js').PAGES['K-138']);
