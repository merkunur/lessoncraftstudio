/** K-108: Spiegelen: kijk met een spiegeltje (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-c.js, mode 'spiegelen'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-108', slug: 'little-mirror-dutch', exerciseType: 'symmetry',
  i18n: { en: { title: "Mirror Images: Look with a Little Mirror (Dutch)", instruction: "Is it a true mirror image? Look with the mirror. Circle the thumb." }, nl: { title: "Spiegelen: kijk met een spiegeltje", instruction: "Is het goed gespiegeld? Kijk met het spiegeltje. Omcirkel de duim." } },
  skillSentence: { nl: { full: "Ontdekken wat een spiegel laat zien en de andere helft maken.", short: "Ontdekken wat een spiegel laat zien en de andere helft maken." } },
}, require('../_shared/native/_nl-math-gaps-c.js').PAGES['K-108']);
