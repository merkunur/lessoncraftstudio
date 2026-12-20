/** G2-927 — Erklären mit Bildkarten: zuerst, dann, zum Schluss (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4erklaeren'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-927", slug: "explaining-with-picture-cards-first-then-finally", mode: "c4erklaeren", band: "G2", exerciseType: "story-sequencing",
  i18n: { en: { title: "Explaining with Picture Cards: First, Then, Finally (German)", instruction: "Number two sets of four picture cards and explain a sequence to a partner." } },
  skillSentence: { de: { full: "Die Kinder ordnen Bildkarten eines Ablaufs und erklären ihn mit zuerst, dann und zum Schluss so, dass ein Partner ihn nachmachen kann.", short: "Einen Ablauf in der richtigen Reihenfolge erklären." } },
});
