/**
 * tx2-common.js — what several banks of the English Texas batch TX2 share: the two pledges word for word and their note.
 */
'use strict';
/** the two pledges, word for word: 4 U.S.C. §4 and Texas Government Code §3100.101 */
const PLEDGE_US = [
  { t: 'I pledge allegiance to the Flag', pic: 'art:us-flag' },
  { t: 'of the United States of America,', pic: '4th of July/us' },
  { t: 'and to the Republic for which it stands,', pic: 'art:hand-on-heart' },
  { t: 'one Nation under God, indivisible,', pic: 'art:nation-joined' },
  { t: 'with liberty and justice for all.', pic: '4th of July/liberty' },
];
const PLEDGE_TX = [
  { t: 'Honor the Texas flag;', pic: 'art:texas-flag' },
  { t: 'I pledge allegiance to thee, Texas,', pic: 'art:texas-shape' },
  { t: 'one state under God, one and indivisible.', pic: 'art:state-joined' },
];
const PLEDGE_NOTE = 'The pledges are word for word as the law gives them: the Pledge of Allegiance (4 U.S.C. §4) and the Pledge to the Texas Flag (Texas Government Code §3100.101). Texas schools say both each school day; a student may be excused from reciting them on the written request of a parent or guardian (Texas Education Code §25.082). Never single out a child who does not recite.';

module.exports = { PLEDGE_US, PLEDGE_TX, PLEDGE_NOTE };
