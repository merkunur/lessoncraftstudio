/** K-135: Zwaar of licht? Wegen met een balans (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-b.js, mode 'wegen'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-135', slug: 'heavy-or-light-balance-dutch', exerciseType: 'measurement',
  i18n: { en: { title: "Heavy or Light? Weighing with a Balance (Dutch)", instruction: "Think first. Which balance is right? Circle." }, nl: { title: "Zwaar of licht? Wegen met een balans", instruction: "Denk eerst na. Welke balans klopt? Omcirkel." } },
  skillSentence: { nl: { full: "Met je handen en een balans uitzoeken wat zwaarder of lichter is.", short: "Met je handen en een balans uitzoeken wat zwaarder of lichter is." } },
}, require('../_shared/native/_nl-math-gaps-b.js').PAGES['K-135']);
