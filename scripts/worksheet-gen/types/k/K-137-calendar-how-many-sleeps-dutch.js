/** K-137: De kalender: hoeveel nachtjes slapen? (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-b.js, mode 'kalender'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-137', slug: 'calendar-how-many-sleeps-dutch', exerciseType: 'calendar',
  i18n: { en: { title: "The Calendar: How Many More Sleeps? (Dutch)", instruction: "Find the picture on the calendar. Which date? How many sleeps?" }, nl: { title: "De kalender: hoeveel nachtjes slapen?", instruction: "Zoek het plaatje op de kalender. Welke datum? Hoeveel nachtjes?" } },
  skillSentence: { nl: { full: "Op een week- en maandkalender dagen en data opzoeken en nachtjes aftellen.", short: "Op een week- en maandkalender dagen en data opzoeken en nachtjes aftellen." } },
}, require('../_shared/native/_nl-math-gaps-b.js').PAGES['K-137']);
