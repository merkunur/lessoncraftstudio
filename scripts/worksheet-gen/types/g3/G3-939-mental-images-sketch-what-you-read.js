/** G3-939 — Mental Images: Sketch What You Read (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.6.D; unit g3-stories-evidence-lessons-characters; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-939", slug: "mental-images-sketch-what-you-read", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Mental Images: Sketch What You Read", instruction: "Read and make a picture in your mind. Circle three answers. Then sketch it." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-939"));
