/** Danish substitute lessons, natur and fællesskab og hverdag, børnehaveklassen: the three lessons for any day of a third of the year (da-units-world-k); the sheets stand with the weeks in sub-pool.da-world-k.js. */
'use strict';
module.exports = {
  LESSONS: require('./sub-pool.da-world-k.js').LESSONS,
  late: 2,           // the lanes of dansk and matematik and those of 1. klasse are live: they choose before this one and keep the pages they have (a number: _lanes.js)
  // week 2 is August: the lost young on the meadow and not those in the snow (the easier copy goes to everyone)
  easyFor: (grade, subject, week, type) => (subject === 'social' && Number(week) === 2 && type === 'K-408' ? 'labyrintopgaver-let-k408-2$' : null),
  capClosing: 10,    // a sheet to look at or to find the way on comes back with another picture every time
};
