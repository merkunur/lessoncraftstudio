/** K-962 — Unser Baum durch das Jahr (Batch DE-SU-A, German Vorschule Sachthemen, Daily Teaching System, 2026-12-16; NEEDS de-su-3; German only). su-de-k.js mode 'baum'. */
'use strict';
const { makeSuDeKType } = require('../_shared/su-de-k.js');
module.exports = makeSuDeKType({
  id: "K-962", slug: "our-tree-through-the-year", mode: "baum", exerciseType: "seasons",
  i18n: { en: { title: "Our Tree Through the Year (German)", instruction: 'A German Vorschule page: an adult reads every word aloud.' } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-962'));
