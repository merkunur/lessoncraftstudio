/** K-109: Vormen leggen: welk stuk past wel en welk niet? (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-c.js, mode 'passen'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-109', slug: 'which-piece-fits-dutch', exerciseType: 'geometry',
  i18n: { en: { title: "Shape Puzzles: Which Piece Fits and Which Does Not? (Dutch)", instruction: "Make the shadow. Which piece is left over? Circle." }, nl: { title: "Vormen leggen: welk stuk past wel en welk niet?", instruction: "Leg de schaduw. Welk stuk is over? Omcirkel." } },
  skillSentence: { nl: { full: "Uitleggen waarom een vorm in een figuur past of juist niet.", short: "Uitleggen waarom een vorm in een figuur past of juist niet." } },
}, require('../_shared/native/_nl-math-gaps-c.js').PAGES['K-109']);
