/** G3-754 — Nordiska myter: Tor, Oden och Loke (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-396; Swedish only). saga-sv-3a.js mode 'myter'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/saga-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-754", slug: "norse-myths-thor-odin-and-loki", mode: "myter", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Norse Myths: Thor, Odin and Loki (Swedish)", instruction: "Read the myth. Fill in the cards on Thor, Odin and Loki: what the god can do, an object and a trait. Write what the myth explains." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-754'));
