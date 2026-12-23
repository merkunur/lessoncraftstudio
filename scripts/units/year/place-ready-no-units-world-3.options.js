'use strict';
// 3. trinn, naturfag with mat og helse and samfunnsfag with KRLE and trafikk (2026-12-23, batch no-units-world-3): what a lesson hands out
// where the list alone does not say it. Every choice was made with the pages in view (text of the new types, live text of the older ones).
module.exports = {
  // the third level of the harvest page (what can the class harvest near the school, when and how) is the sheet of the class's own place
  '3:sustainable-harvest': { noHard: ['G3-084'], standards: ['KM13827', 'KM14679', 'KM13819', 'KM14593'], standardsRel: { KM13819: 'prepares' } },
  'naturomradet-vart': { core: { 'G3-084': 3 }, noEasy: ['G3-084'], standards: ['KM13819', 'KM13827'], standardsRel: { KM13819: 'teaches' } },
  // the third level of the weighing page (a plan for what is collected, who weighs, and advice with a reason) belongs to the cooking lesson
  'mat-og-avfall': { core: { 'G3-227': 3 }, noEasy: ['G3-227'], standards: ['KM13618'], standardsRel: { KM13618: 'teaches' } },
  '3:weigh-food-waste': { noHard: ['G3-227'], standards: ['KM14679', 'KM13817', 'KM13618', 'KM14593'], standardsRel: { KM13618: 'prepares' } },
  '3:media-safety': { types: ['G3-882'] },
};
