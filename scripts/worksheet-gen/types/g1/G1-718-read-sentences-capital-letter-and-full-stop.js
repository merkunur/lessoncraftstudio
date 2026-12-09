/** G1-718 — Läsa meningar med stor bokstav och punkt (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-304; Swedish only). lasa-sv.js mode 'sentence'. */
'use strict';
const { makeLasaType } = require('../_shared/lasa-sv.js');
module.exports = makeLasaType({
  id: "G1-718", slug: "read-sentences-capital-letter-and-full-stop", mode: "sentence", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Read Sentences with a Capital Letter and a Full Stop (Swedish)", instruction: "Read the sentence. Circle the capital letter and the full stop. Then copy one sentence on the line." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-718'));
