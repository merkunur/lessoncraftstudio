/** G3-114: Liter, kilo, benzine: je hoort ie en schrijft i (Batch nl-lit-3, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-3-new.js mode 'iwoord'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-3-new.js');
module.exports = makeType({
  id: 'G3-114', slug: 'i-that-sounds-like-ie-dutch', mode: 'iwoord', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Liter, Kilo, Benzine: i That Sounds Like ie (Dutch)", instruction: "Say the word, look closely and write it with an i." }, nl: { title: "Liter, kilo, benzine: je hoort ie en schrijft i", instruction: "Schrijf je i of ie? Vul in en doe daarna het dictee." } },
  skillSentence: { nl: { full: "In liter, kilo en benzine hoor je ie, maar je schrijft i. Het kind prent de woorden in, vergelijkt ze met dieren en muziek en doet een dictee.", short: "Woorden met een i die klinkt als ie onthouden." } },
});
