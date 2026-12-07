/** G3-666 — Wörter in der Grundform nachschlagen (Batch DE-3a, Daily Teaching System Stage F-3, 2026-12-07; line de-3-239; German only). lit-de-3a.js mode 'grundform'. */
'use strict';
const { makeLitDe3aType } = require('../_shared/lit-de-3a.js');
module.exports = makeLitDe3aType({
  id: "G3-666", slug: "looking-up-words-in-their-base-form", mode: "grundform", exerciseType: "spelling-rules",
  i18n: { en: { title: "Looking Up Words in Their Base Form (German)", instruction: "Read the text. For each marked word, write the base form: the singular for nouns, the infinitive for verbs. Look it up, write the page and make a tick." } },
});
