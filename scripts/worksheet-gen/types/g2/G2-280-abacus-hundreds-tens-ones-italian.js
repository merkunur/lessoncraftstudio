/** G2-280: L'abaco con tre aste (Batch it-mat-2, Daily Teaching System, 2026-12-30; Italian classe seconda). Page: types/_shared/native/_it-mat-2-nuovo.js */
'use strict';
const { makeType } = require('../_shared/native/_it-mat-2-nuovo.js');

module.exports = makeType({
  id: 'G2-280', slug: 'abacus-hundreds-tens-ones-italian', exerciseType: 'base-ten',
  i18n: { en: { title: "The abacus with three rods: hundreds, tens, ones (Italian)", instruction: "Count the beads on each rod and write the number." } },
});
