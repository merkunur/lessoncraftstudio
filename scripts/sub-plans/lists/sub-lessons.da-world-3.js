/** Danish substitute lessons, natur/teknologi and historie, kristendom og samfund, 3. klasse: the three lessons for any day of a third of the year, and how the weeks are chosen (da-units-world-3). */
'use strict';
module.exports = {
  LESSONS: {
    science: {
      early: [['morning', 10, '2:logic-grid', 'G2-319'], ['science', 15, '2:food-chains', 'G2-698'], ['logic', 10, '2:habitats-adaptations', 'G2-380'], ['closing', 10, '1:find-the-differences', 'G1-412']],
      middle: [['morning', 10, '2:describe-a-picture', 'G2-278'], ['science', 15, '3:forest-food-web', 'G3-713'], ['reading', 10, '3:migration-hibernation-dormancy', 'G3-924'], ['closing', 10, '1:read-and-follow', 'G1-242']],
      late: [['morning', 10, '1:find-the-differences', 'G1-415'], ['science', 15, '3:weather-data', 'G3-864'], ['logic', 10, '3:why-the-seasons-change', 'G3-082'], ['closing', 10, '1:mazes', 'G1-421']],
    },
    social: {
      early: [['morning', 10, '2:logic-grid', 'G2-344'], ['social', 15, '2:home-in-the-1960s', 'G2-139'], ['logic', 10, '2:cardinal-directions', 'G2-369'], ['closing', 10, '1:mazes', 'G1-422']],
      middle: [['morning', 10, '1:find-the-differences', 'G1-413'], ['social', 15, '3:stone-age', 'G3-734'], ['logic', 10, '3:timeline-thousands-of-years', 'G3-232'], ['closing', 10, '1:find-the-differences', 'G1-412']],
      late: [['morning', 10, '2:logic-grid', 'G2-345'], ['social', 15, '3:then-and-now', 'G3-626'], ['reading', 10, '3:school-act-1814', 'G3-194'], ['closing', 10, '1:mazes', 'G1-425']],
    },
  },
  late: 4,           // every other Danish lane is live or placed before this one (that of 2. klasse has 3): they choose first and keep the pages they have
  typeCap: () => 30, capClosing: () => 5, capLowerG3: () => 5,   // the unit gate: an end-of-the-day type in at most five weeks of a class, all subjects together; the calm sheets of 1. and 2. klasse bring another picture every time
};
