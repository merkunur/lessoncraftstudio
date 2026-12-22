/** K-136: Hoe laat is het? Hele uren op de klok (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-b.js, mode 'uren'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-136', slug: 'full-hours-clock-dutch', exerciseType: 'telling-time',
  i18n: { en: { title: "What Time Is It? Full Hours on the Clock (Dutch)", instruction: "Look at the hands. Circle the alarm clock with the same time." }, nl: { title: "Hoe laat is het? Hele uren op de klok", instruction: "Kijk naar de wijzers. Omcirkel de wekker met dezelfde tijd." } },
  skillSentence: { nl: { full: "Hele uren aflezen op een wijzerklok en op een digitale wekker.", short: "Hele uren aflezen op een wijzerklok en op een digitale wekker." } },
}, require('../_shared/native/_nl-math-gaps-b.js').PAGES['K-136']);
