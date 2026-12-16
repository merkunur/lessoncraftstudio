/** G3-952 — Writers and Artists of Our Heritage (English Texas batch TX5, Daily Teaching System, 2026-12-15; SS.3.12; unit g3-our-community-then-and-now; American English only). curr-en-tx5.js, bank data/curr-en/tx5-g3.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
module.exports = makeTx5Type({
  id: "G3-952", slug: "writers-and-artists-of-our-heritage", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Writers and Artists of Our Heritage", instruction: "Read the box. Circle who made each work." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-952"));
