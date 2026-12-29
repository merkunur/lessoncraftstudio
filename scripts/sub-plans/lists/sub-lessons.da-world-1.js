/** Danish substitute lessons, natur/teknologi and historie, kristendom og samfund, 1. klasse: the three lessons for any day of a third of the year, and how the weeks are chosen (da-units-world-1). */
'use strict';
module.exports = {
  LESSONS: {
    science: {
      early: [['morning', 10, 'K:pre-writing-strokes', 'K-385'], ['science', 15, 'K:living-nonliving', 'K-201'], ['logic', 10, 'K:seasons', 'K-322'], ['closing', 10, 'K:spot-the-difference', 'K-399']],
      middle: [['morning', 10, 'K:pre-writing-strokes', 'K-245'], ['science', 15, '1:body-parts', 'G1-356'], ['logic', 10, 'K:animal-babies', 'K-205'], ['closing', 10, 'K:mazes', 'K-407']],
      late: [['morning', 10, 'K:pre-writing-strokes', 'G1-433'], ['science', 15, '1:food-groups', 'G1-207'], ['logic', 10, '1:weather', 'G1-363'], ['closing', 10, '1:mazes', 'G1-420']],
    },
    social: {
      early: [['morning', 10, 'K:pre-writing-strokes', 'K-387'], ['social', 15, 'K:transport-flying', 'K-210'], ['logic', 10, 'K:birds-eye-view', 'K-377'], ['closing', 10, 'K:ordinal-position', 'K-320']],
      middle: [['morning', 10, 'K:pre-writing-strokes', 'K-246'], ['social', 15, '1:rules-in-places', 'G1-653'], ['logic', 10, '1:picture-graphs-sort-count', 'G1-141'], ['closing', 10, 'K:mazes', 'K-413']],
      late: [['morning', 10, 'K:pre-writing-strokes', 'G1-431'], ['social', 15, '1:school-play-long-ago', 'G1-658'], ['reading', 10, '1:opposites', 'G1-336'], ['closing', 10, 'K:mazes', 'K-407']],
    },
  },
  late: true,        // the lanes of matematik and dansk are live: they keep the pages they have
  typeCap: (g, s) => (s === 'science' ? 12 : 30), capClosing: () => 5,   // the unit gate: an end-of-the-day type in at most five weeks of a class, all subjects together
};
