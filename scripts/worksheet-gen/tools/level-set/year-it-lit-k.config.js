/** Level Set config of batch it-lit-k (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian scuola dell'infanzia, 5 anni, italiano: talking, listening, rhymes, stories, syllables, first sounds, books and signs: 58 page types, three levels each, five copies, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'K-922 K-923 K-930 K-932 K-086 K-924 K-903 K-914 K-933 K-910 K-187 K-170 K-537 K-538 K-186 K-742 K-941 K-940 K-942 K-926 K-904 K-541 K-911 K-912 K-111 K-915 K-917 K-736 K-523 K-921 K-169 K-909 K-935 K-928 K-121 K-944 K-113 K-943 K-083 K-535 K-908 K-916 K-883 K-905 K-925 K-918 K-744 K-951 K-947 K-927 K-118 K-907 K-879 K-937 K-906 K-122 K-881 K-880'.split(' ');
module.exports = {
  prefix: 'yua',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-lit-k.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian scuola dell'infanzia, 5 anni, italiano: talking, listening, rhymes, stories, syllables, first sounds, books and signs: 58 page types, three levels each, five copies, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
