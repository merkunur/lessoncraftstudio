/** K-983 — Meine Adresse kenne ich (Batch DE-SU-A, German Vorschule Sachthemen, 2026-12-16; lesson «Meine Adresse kenne ich»,
 * dek-unterwegs). The German-only twin of K-805 (My Safety Card: My Home Address), whose address is American (house
 * number, street, town and STATE; 911): the K-805 layout (curr-en-tx1.js) with a German entry (Straße, Hausnummer, Ort;
 * Notruf 112) in data/sach/su-de-k-banks.js, put in the factory's bank for each German build only. German only. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = germanTwin('K-983', () => makeTx1Type({
  id: 'K-983', slug: 'my-address-germany',
  i18n: { en: { title: "My Address (German)", instruction: "Listen to the box. Circle the right pictures. Fill in your card with a grown-up." } },
}));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-983'));
