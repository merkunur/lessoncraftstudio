/** K-757 — Who Wrote It? Who Drew It? A Storybook Cover (English C3 batch T2, Daily Teaching System, 2026-12-14; line 8 RL.K.6; unit k-reading-stories; American English only). curr-en-t2.js mode 'kcover:story'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "K-757", slug: "who-wrote-it-who-drew-it-storybooks", mode: "kcover:story", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Who Wrote It? Who Drew It? A Storybook Cover", instruction: "Look at the two covers. Who wrote the words? Who made the pictures? Circle the job of each person." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-757'));
