/** G1-161 — Töne aus Luft: blasen, pfeifen, quietschen (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'luft'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G1-161", slug: "sounds-from-air-blowing-whistling-squeaking", mode: "luft", band: "G1", exerciseType: "science-sort",
  i18n: { en: { title: "Sounds from Air: Blowing, Whistling, Squeaking (German)", instruction: "Tick how the sound is made. Try with bottles and straws and tick." } },
  skillSentence: { de: { full: "Die Kinder erzeugen Töne mit bewegter Luft, ordnen Instrumente zu und finden heraus, welche Flasche und welcher Strohhalm am höchsten klingt.", short: "Töne mit bewegter Luft erzeugen." } },
});
