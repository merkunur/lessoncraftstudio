/** K-981 — Unsere Kita von oben (Batch DE-SU-A, German Vorschule Sachthemen, 2026-12-16; lesson «Räume in unserer Kita»,
 * dek-unser-kindergarten). The German-only twin of K-812 (Places on Our School Campus: a US school with a cafeteria, a gym
 * and the school nurse's room): the K-812 layout (curr-en-tx2.js) with a German entry (the rooms of a Kita; the
 * Schlafraum in place of the nurse's room) in data/sach/su-de-k-banks.js, put in the factory's bank for each German
 * build only. German only. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = germanTwin('K-981', () => makeTx2Type({
  id: 'K-981', slug: 'our-kita-from-above',
  i18n: { en: { title: "Our Kita From Above (German)", instruction: "Look at the map of the Kita. Circle the right room." } },
}));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-981'));
