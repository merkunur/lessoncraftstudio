/** Level Set config of batch it-italia-13 (Daily Teaching System), written by stage-p/tools-pages/pk.js. Italian scuola primaria, classes 1 to 3, Italia, carte, storia, Stato, lavoro: 73 page types, three levels each, five copies, PDF only. PDF only, noindex, themeless: a copy = a seed. */
'use strict';
const IDS = 'G1-854 G1-660 G1-089 G1-028 G1-098 G2-034 G2-833 G2-753 G2-096 G2-618 G2-886 G2-911 G2-912 G2-625 G2-624 G2-092 G2-417 G2-752 G2-830 G2-139 G2-033 G2-901 G2-754 G2-089 G2-083 G2-822 G2-617 G2-757 G2-615 G2-835 G2-677 G2-748 G2-816 G2-813 G2-815 G3-888 G3-729 G3-616 G3-432 G3-029 G3-042 G3-414 G3-133 G3-866 G3-150 G3-205 G3-415 G3-709 G3-037 G3-621 G3-073 G3-427 G3-716 G3-429 G3-201 G3-207 G3-430 G3-623 G3-228 G1-196 G2-284 G2-288 G2-301 G2-418 G2-419 G2-420 G2-421 G2-422 G3-271 G3-272 G3-273 G2-423 G2-424'.split(' ');
module.exports = {
  prefix: 'yuj',
  themeless: true,
  interactive: false,
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-it-italia-13.js)
  seeds: 60,
  allowFewer: true,
  note: "Italian scuola primaria, classes 1 to 3, Italia, carte, storia, Stato, lavoro: 73 page types, three levels each, five copies, PDF only.",
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'it' && IDS.includes(id),
};
