/** K-790 — Eine große Frage, viele Antworten (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4antworten'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "K-790", slug: "one-big-question-many-answers", mode: "c4antworten", band: "K", exerciseType: "all-about-me",
  i18n: { en: { title: "One Big Question, Many Answers (German)", instruction: "Listen, tick the answers you know and draw what you think yourself." } },
  skillSentence: { de: { full: "Die Kinder hören, wie Familien große Fragen religiös und nichtreligiös beantworten, und malen ihre eigenen Gedanken.", short: "Große Fragen, viele Antworten." } },
});
