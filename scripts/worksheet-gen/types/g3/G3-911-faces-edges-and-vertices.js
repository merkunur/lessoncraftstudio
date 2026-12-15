/** G3-911 — Faces, Edges, and Vertices (English Texas batch TX3, Daily Teaching System, 2026-12-15; 3.6.A; unit g3-shapes-and-data; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G3-911", slug: "faces-edges-and-vertices",
  i18n: { en: { title: "Faces, Edges, and Vertices", instruction: "Name each solid and say if it has a curved surface." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-911"));
