/** K-107: Vouwen en knippen met een vouwblaadje (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-c.js, mode 'vouwen'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-107', slug: 'fold-and-cut-dutch', exerciseType: 'geometry',
  i18n: { en: { title: "Folding and Cutting a Paper Square (Dutch)", instruction: "Cut and unfold. Which shape do you see? Circle." }, nl: { title: "Vouwen en knippen met een vouwblaadje", instruction: "Knip en vouw open. Welke vorm zie je dan? Omcirkel." } },
  skillSentence: { nl: { full: "Voorspellen welke vorm je krijgt als je het gevouwen blaadje openvouwt.", short: "Voorspellen welke vorm je krijgt als je het gevouwen blaadje openvouwt." } },
}, require('../_shared/native/_nl-math-gaps-c.js').PAGES['K-107']);
