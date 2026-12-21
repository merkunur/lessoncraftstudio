/** G3-206 — Code oder Geheimschrift? Daten schützen (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'codes'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G3-206", slug: "code-or-secret-writing-protecting-data", mode: "codes", band: "G3", exerciseType: "cryptogram",
  i18n: { en: { title: "Code or Secret Writing? Protecting Data (German)", instruction: "Tick. Decrypt with the secret key. Tick how you protect your data." } },
  skillSentence: { de: { full: "Die Kinder unterscheiden eine offene Codierung von einer Verschlüsselung mit geheimem Schlüssel und lernen, wie man persönliche Daten schützt.", short: "Codierung, Verschlüsselung und Datenschutz." } },
});
