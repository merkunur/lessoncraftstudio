/** Danish substitute lessons, natur/teknologi and historie, kristendom og samfund, 2. klasse: the three lessons for any day of a third of the year, and how the weeks are chosen (da-units-world-2). */
'use strict';
module.exports = {
  LESSONS: {
    science: {
      early: [['morning', 10, '1:read-and-follow', 'G1-409'], ['science', 15, '1:habitats-needs', 'G1-202'], ['logic', 10, '1:tree-parts', 'G1-754'], ['closing', 10, '1:find-the-differences', 'G1-415']],
      middle: [['morning', 10, '2:logic-grid', 'G2-319'], ['science', 15, '2:food-chains', 'G2-698'], ['reading', 10, '2:nutrients-and-healthier-choices', 'G2-803'], ['closing', 10, 'K:mazes', 'K-405']],
      late: [['morning', 10, '1:read-and-follow', 'G1-410'], ['science', 15, '2:thermometer-celsius', 'G2-902'], ['logic', 10, '2:animal-senses', 'G2-067'], ['closing', 10, '1:read-and-follow', 'G1-409']],
    },
    social: {
      early: [['morning', 10, '1:read-and-follow', 'G1-251'], ['social', 15, '1:our-town-places', 'G1-959'], ['reading', 10, '1:opposites', 'G1-336'], ['closing', 10, 'K:mazes', 'K-413']],
      middle: [['morning', 10, '1:read-and-follow', 'G1-252'], ['social', 15, '2:majority-decides-vote', 'G2-747'], ['logic', 10, '2:technology-then-now', 'G2-830'], ['closing', 10, '1:find-the-differences', 'G1-413']],
      late: [['morning', 10, '1:read-and-follow', 'G1-411'], ['social', 15, '2:home-in-the-1960s', 'G2-139'], ['logic', 10, '2:road-signs', 'G2-361'], ['closing', 10, 'K:mazes', 'K-407']],
    },
  },
  late: 3,           // every other Danish lane is live (that of 0. klasse has 2): they choose first and keep the pages they have
  typeCap: () => 30, capClosing: () => 5,   // the unit gate: an end-of-the-day type in at most five weeks of a class, all subjects together
};
