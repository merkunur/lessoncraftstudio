/** K-067 — Inside vs outside: circle what is INSIDE the shape. */
'use strict';
const { makePositionType } = require('../_shared/position-words.js');

module.exports = makePositionType({
  id: 'K-067', slug: 'inside-and-outside', mode: 'inside-outside', relation: 'inside',
  i18n: { en: { title: 'Inside and Outside', instruction: 'Circle every picture INSIDE the big shape.' } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-067'));
