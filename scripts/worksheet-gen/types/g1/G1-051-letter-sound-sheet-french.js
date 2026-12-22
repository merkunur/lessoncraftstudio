/** G1-051 — Fiche de son : {UNIT} (Batch fr-lit-1, Daily Teaching System, 2026-12-21; French only). fr-lit-1-son.js mode 'fiche'. */
'use strict';
const { makeSonType } = require('../_shared/fr-lit-1-son.js');
module.exports = makeSonType({
  id: 'G1-051', slug: 'letter-sound-sheet-french', mode: 'fiche', exerciseType: 'letter-of-the-week',
  i18n: { en: { title: "Sound Sheet: {UNIT} (French)", instruction: "Listen for the sound, find its letters, then write them." }, fr: { title: "Fiche de son : {UNIT}", instruction: "Écoute les sons, cherche les lettres, puis écris." } },
  skillSentence: { fr: { full: "L’enfant écoute un son, dit dans quelle syllabe il l’entend, cherche ses lettres dans trois écritures et les écrit en cursive sur les lignes Seyès.", short: "Entendre un son, voir ses lettres et les écrire en cursive." } },
});
