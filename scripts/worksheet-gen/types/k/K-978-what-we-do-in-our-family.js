/** K-978 — Das machen wir in unserer Familie (Batch DE-SU-A, German Vorschule Sachthemen, 2026-12-16; lesson «Das machen wir
 * in unserer Familie», dek-meine-familie). The German-only twin of K-715 (Family Traditions), whose page draws a
 * Thanksgiving dinner, a US holiday: the K-715 layout (dk-social-k.js mode 'sk-traditions') with the three family
 * celebrations a German Kita meets too (Geburtstag, Diwali, Neujahrsfest); the swap and the German texts are in
 * data/sach/su-de-k-german.js. German only. */
'use strict';
const { makeSkType } = require('../_shared/dk-social-k.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = germanTwin('K-978', () => makeSkType({
  id: 'K-978', slug: 'what-we-do-in-our-family', mode: 'sk-traditions', exerciseType: 'family',
  difficulty: {"1":{"n":2},"2":{"n":4,"size":{"h":196,"lw":176,"rw":340}},"3":{"n":4,"draw":true}},
  i18n: { en: { title: "What We Do in Our Family (German)", instruction: "Draw a line from each thing to the family picture where it belongs." } },
}));
