/** K-985 — Sankt Martin teilt seinen Mantel: Bilder ordnen (Batch DE-KITA, German Kita Themen, Daily Teaching System, 2026-12-16; NEEDS de-p-2; German only). kita-de.js mode 'martin'. */
'use strict';
const { makeKitaDeType } = require('../_shared/kita-de.js');
module.exports = makeKitaDeType({
  id: "K-985", slug: "saint-martin-shares-his-cloak-story-order", mode: "martin", exerciseType: "story-sequencing",
  i18n: { en: { title: "Saint Martin Shares His Cloak: Story Order (German)", instruction: 'A German Kita page: an adult reads every word aloud.' } },
});
