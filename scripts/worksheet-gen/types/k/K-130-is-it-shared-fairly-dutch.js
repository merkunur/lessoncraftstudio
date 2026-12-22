/** K-130: Is dat eerlijk verdeeld? (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-a.js, mode 'eerlijk'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-130', slug: 'is-it-shared-fairly-dutch', exerciseType: 'comparing-groups',
  i18n: { en: { title: "Is That Shared Fairly? (Dutch)", instruction: "One plate has too many. Circle that plate." }, nl: { title: "Is dat eerlijk verdeeld?", instruction: "Op één bord ligt te veel. Omcirkel dat bord." } },
  skillSentence: { nl: { full: "Samen delen zodat ieder kind evenveel krijgt, ook met een rest.", short: "Samen delen zodat ieder kind evenveel krijgt, ook met een rest." } },
}, require('../_shared/native/_nl-math-gaps-a.js').PAGES['K-130']);
