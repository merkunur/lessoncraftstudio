/** K-774 — Whole-Body Listening at Story Time (English C3 batch T4, Daily Teaching System, 2026-12-15; line 12 P-LC 1; unit p-theme-school; American English only). curr-en-t4.js mode 'listen'. */
'use strict';
const { makeCurrEnT4Type } = require('../_shared/curr-en-t4.js');
module.exports = makeCurrEnT4Type({
  id: "K-774", slug: "whole-body-listening-at-story-time", mode: "listen", exerciseType: "feelings",
  i18n: { en: { title: "Whole-Body Listening at Story Time", instruction: "Circle each child who is listening with the whole body. After the story, color the star if you listened." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-774'));
