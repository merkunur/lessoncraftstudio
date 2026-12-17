/** K-956 — Richtig gemessen? Fair messen mit Klötzen (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'fairmessen'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "K-956", slug: "measured-fairly-measuring-with-blocks", mode: "fairmessen", band: "K", exerciseType: "measurement",
  i18n: { en: { title: "Measured fairly? Measuring with blocks (German)", instruction: "Tick where it was measured fairly: from the start, no gaps, nothing on top. Then count the blocks and circle how long the stick is." } },
});
