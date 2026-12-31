/** Level Set config of batch it-world-k (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian scuola dell'infanzia, 5 anni, scienze, tempo, persone e luoghi: 83 page types, three levels each, five copies, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'K-745 K-962 K-964 K-963 K-001 K-096 K-687 K-471 K-968 K-706 K-853 K-711 K-690 K-747 K-051 K-045 K-055 K-697 K-897 K-694 K-748 K-026 K-967 K-703 K-097 K-702 K-972 K-996 K-973 K-158 K-691 K-971 K-151 K-778 K-960 K-981 K-961 K-871 K-887 K-750 K-807 K-714 K-978 K-716 K-708 K-709 K-873 K-301 K-710 K-870 K-072 K-073 K-091 K-965 K-095 K-977 K-803 K-806 K-970 K-707 K-983 K-723 K-173 K-982 K-966 K-751 K-142 K-786 K-721 K-888 K-784 K-084 K-791 K-889 K-854 K-705 K-785 K-589 K-590 K-809 K-815 K-816 K-817'.split(' ');
module.exports = {
  prefix: 'yug',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-world-k.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian scuola dell'infanzia, 5 anni, scienze, tempo, persone e luoghi: 83 page types, three levels each, five copies, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
