/** G2-413 — Meine Freizeitwoche: Was mache ich am Nachmittag? (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'freizeit'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G2-413", slug: "my-free-time-week-what-do-i-do-in-the-afternoon", mode: "freizeit", band: "G2", exerciseType: "healthy-habits",
  i18n: { en: { title: "My Free-Time Week: What Do I Do in the Afternoon? (German)", instruction: "Count in the table. Read the table and tick." } },
  skillSentence: { de: { full: "Die Kinder ordnen Freizeitbeschäftigungen, werten eine Freizeitwoche in einer Tabelle aus und planen eine abwechslungsreichere eigene Woche.", short: "Die eigene Freizeit abwechslungsreich gestalten." } },
});
