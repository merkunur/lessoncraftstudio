'use strict';
// Italiano (2027-01-02, UI5): one more unit for i discorsi e le parole, 5 anni, «Parlo, ascolto, dico la mia» (weeks 33 and 34); «Tante lingue, un anno insieme» goes to weeks 35 and 36. The other 13 units: place-ready-it-lit-k1.options.js.
// No PLANS here: place.js writes the unit into plan-k-literacy where it stands, so that the order of the plans on the pages stays as it is.
// Nine days of lessons and one for the end, five a week: two days where something is prepared on the first and used on the second, one where the proposal is one game and one sheet.
const D1 = { planDays: 1 }, D2 = { planDays: 2 };
module.exports = {
  lists: ['it-literacy-k'], grade: 'K', only: ['itk-ita-parlare'], before: 'itk-ita-lingue',
  UNITS: { 'itk-ita-parlare': { endDays: 1 } },
  OPT: { 'K:why-we-talk': D2, 'K:stay-on-topic': D2, 'K:keep-a-conversation-going': D1, 'K:opinions-i-hear': D1, 'K:story-reminds-me-of': D1, 'K:news-of-the-week': D2 },
};
