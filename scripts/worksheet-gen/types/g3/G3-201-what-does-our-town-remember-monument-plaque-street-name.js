/** G3-201 — Woran erinnert unser Ort? Denkmal, Tafel, Straßenname (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'erinnerung'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G3-201", slug: "what-does-our-town-remember-monument-plaque-street-name", mode: "erinnerung", band: "G3", exerciseType: "matching",
  i18n: { en: { title: "What Does Our Town Remember? Monument, Plaque, Street Name (German)", instruction: "Connect, tick what the name remembers, and true or false." } },
  skillSentence: { de: { full: "Die Kinder lernen Formen der Erinnerung in ihrer Region kennen (Denkmal, Gedenktafel, Stolperstein, Straßenname) und sprechen über ihre Bedeutung.", short: "Historische Erinnerung in der Region." } },
});
