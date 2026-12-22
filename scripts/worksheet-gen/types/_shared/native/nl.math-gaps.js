/**
 * nl.math-gaps.js: the Dutch pages (groep 1-2) of 9 worksheet types that exist in another language (batch nl-math-gaps, Daily
 * Teaching System, 2026-12-22). Page code: _nl-math-gaps-d.js. GOAL: what the child learns to do on the page.
 */
'use strict';
const K = require('./_nl-math-gaps-kit.js');
const { PAGES } = require('./_nl-math-gaps-d.js');
const GOAL = {
  'K-820': "Tot en met 20 op volgorde leggen en zeggen wat meer of minder is.",
  'K-955': "Ontdekken wat een huisnummer, buslijn, prijs of leeftijd betekent.",
  'K-956': "Lengte en omtrek netjes meten met blokjes en een touwtje.",
  'K-180': "Je eigen lijf als maat gebruiken en ontdekken waarom getallen verschillen.",
  'K-727': "Inhoud vergelijken en ordenen, en meten hoeveel bekers erin gaan.",
  'K-849': "Geld herkennen, op waarde leggen en praten over duur en goedkoop.",
  'K-958': "Met pijlen een route over een tegelveld lezen en zelf bedenken.",
  'K-823': "Een diagram met plaatjes of staven maken en ervan aflezen.",
  'K-886': "Gisteren, vandaag en morgen, de dagen en de seizoenen op volgorde zetten.",
};
module.exports = Object.fromEntries(Object.keys(GOAL).map((id) => [id, {
  build: ({ difficulty }, ctx) => K.build(PAGES[id], difficulty, ctx), verify: K.verify, levelSetWords: K.levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), nl: '5-7' }, skillSentence: { ...(spec.skillSentence || {}), nl: { full: GOAL[id], short: GOAL[id] } } }),
}]));
