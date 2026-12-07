/** G3-668 — Der Fehlerdetektiv: meinen Text prüfen (Batch DE-3a, Daily Teaching System Stage F-3, 2026-12-07; line de-3-241; German only). lit-de-3a.js mode 'fehlerdetektiv'. */
'use strict';
const { makeLitDe3aType } = require('../_shared/lit-de-3a.js');
module.exports = makeLitDe3aType({
  id: "G3-668", slug: "the-error-detective-checking-my-text", mode: "fehlerdetektiv", exerciseType: "spelling-rules",
  i18n: { en: { title: "The Error Detective: Checking My Text (German)", instruction: "Check the text with the checklist. The text has ten mistakes. Write the right word above each one and the number of the step next to it." } },
});
