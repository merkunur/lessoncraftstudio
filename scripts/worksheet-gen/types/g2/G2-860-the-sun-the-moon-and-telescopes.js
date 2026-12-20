/** G2-860 — The Sun, the Moon, and Telescopes (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.2.9.A, SCI.2.9.B; unit g2-earth-changes; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx3Type({
  id: "G2-860", slug: "the-sun-the-moon-and-telescopes",
  i18n: { en: { title: "The Sun, the Moon, and Telescopes", instruction: "Check what is true about the Sun and the Moon." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-860"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-860'));
