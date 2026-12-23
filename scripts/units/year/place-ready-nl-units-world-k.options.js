'use strict';

// Dutch groep 2, natuur en techniek and mens en maatschappij (2026-12-23, batch nl-units-world-k): what a lesson hands out where the list
// alone does not say it. Every choice was made with the pages in view.
module.exports = {
  // four pictures and four signs, then the wheel; the two other pages of the type family stay for the substitute lessons
  'welk-seizoen-is': { types: ['K-322', 'K-339'], prefer: ['k322-2'], avoid: ['k322-4', 'k322-5', 'k322-6'] },
  // K-356 asks children to read the weather words: not for groep 2
  'onze-weerkaart': { types: ['K-364'] },
  'zon-wolk-regen-sneeuw': { types: ['K-365', 'K-211'] },
  'wat-trek-je-aan': { types: ['K-207'] },
  'handen-wassen-stap-voor-stap': { types: ['K-382', 'K-380'] },
  // the copies with two hamsters and no dog or cat stay out
  'huisdier-boerderijdier-of-wild-dier': { types: ['K-204', 'K-209'], prefer: ['k204-5', 'makkelijk-k204-3', 'moeilijk-k204-9'], avoid: ['natuur-sorteren-k204', 'natuur-sorteren-k204-3'] },
  // K-113 belongs whole to « wat gebeurde er »
  'blij-boos-bang-verdrietig': { types: ['K-334', 'K-332'], tool: 'feelings-check-in' },
  // K-370 asks to write numbers beside family words; one family shape only
  'wie-hoort-bij-wie': { types: ['K-714'] },
  // the calendar pages 1, 2, 6 and 11 are those of the mathematics unit « tijd »
  'de-dagen-van-de-week': { tool: 'calendar-wall', prefer: ['kalender-lezen-k137-3', 'k137-7', 'k137-12'], avoid: ['kalender-lezen-k137', 'k137-2', 'k137-5', 'k137-6', 'k137-11'] },
  'nog-hoeveel-nachtjes-slapen': { prefer: ['k137-5', 'k137-8', 'k137-13'], avoid: ['kalender-lezen-k137', 'k137-2', 'k137-4', 'k137-6', 'k137-11'] },
  // pictures in the right order of difficulty: cook, doctor, farmer, builder, fire brigade
  'wat-doet-de-bakker-wat-doet': { prefer: ['natuur-verbinden-k213-3'] },
};
