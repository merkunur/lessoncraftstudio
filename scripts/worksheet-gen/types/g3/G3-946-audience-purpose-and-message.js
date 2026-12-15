/** G3-946 — Audience, Purpose, and Message (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.9.E.iii, ELAR.3.10.A; unit g3-point-of-view-and-comparing-texts; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-946", slug: "audience-purpose-and-message", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Audience, Purpose, and Message", instruction: "Read the box and the text. Check three answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-946"));
