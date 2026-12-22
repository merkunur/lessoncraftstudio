/** K-110: De dagplanning: wat doen we vandaag? (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-c.js, mode 'dagplan'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-110', slug: 'day-planner-dutch', exerciseType: 'graphing-data',
  i18n: { en: { title: "The Day Plan: What Are We Doing Today? (Dutch)", instruction: "Follow the arrow: what comes before or after? Circle." }, nl: { title: "De dagplanning: wat doen we vandaag?", instruction: "Volg de pijl: wat komt ervoor of erna? Omcirkel." } },
  skillSentence: { nl: { full: "Op een dag- en weekplanning aflezen wat eerst komt, wat daarna en wanneer.", short: "Op een dag- en weekplanning aflezen wat eerst komt, wat daarna en wanneer." } },
}, require('../_shared/native/_nl-math-gaps-c.js').PAGES['K-110']);
