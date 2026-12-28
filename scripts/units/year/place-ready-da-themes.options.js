/** The theme year of ages 3 to 5 in Danish: the lists, the year plan and the months of its description (place-ready-themes.js). */
'use strict';
module.exports = {
  lists: ['da-boernehave-temaer', 'da-math-p'],
  PLAN: {
    id: 'plan-p-theme', slug: 'aarsplan-temaer-boernehaven-3-5-aar', grade: 'P', subject: 'theme',
    title: 'Temaåret i børnehaven', metaTitle: 'Årsplan for børnehaven, 3–5 år: {units} temaer uge for uge',
    metaDescription: '{units} temaer til børnehaven for børn fra 3 til 5 år, fra {from} til {to}: sprog, tal i leg, natur og bevægelse, med ark til hver uge.',
  },
  // January to December is not the order: the year starts in August, as MONTHS in the program
  FROM: ['august', 'september', 'oktober', 'november', 'december', 'januar', 'februar', 'marts', 'april', 'maj', 'juni', 'juli'],
  TO: ['august', 'september', 'oktober', 'november', 'december', 'januar', 'februar', 'marts', 'april', 'maj', 'juni', 'juli'],
};
