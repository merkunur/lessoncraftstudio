/** G2-918 — Rückmeldung: Lob, Tipp und mein Schreibziel (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4rueckmeldung'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-918", slug: "feedback-praise-tip-and-my-writing-goal", mode: "c4rueckmeldung", band: "G2", exerciseType: "sorting-categories",
  i18n: { en: { title: "Feedback: Praise, Tip and My Writing Goal (German)", instruction: "Tick: praise, tip or hurtful? Read Paul’s story and tick what went well and which tip fits." } },
  skillSentence: { de: { full: "Die Kinder geben freundlich Rückmeldung mit Lob und Tipp, sagen, was an einem Text gelungen ist, und wählen ein Schreibziel.", short: "Lob, Tipp und Schreibziel." } },
});
