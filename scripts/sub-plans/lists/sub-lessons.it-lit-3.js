/** Italian substitute lessons, italiano, classe terza: the three lessons for any day (it-units-lit-3). The weeks name their sheets themselves (sub-pool.it-lit-3.js); late: 4 = after italiano of class 2 (late: 2), which is live and keeps its pages, and after matematica of class 3. */
'use strict';
module.exports = { LESSONS: { literacy: require('./sub-pool.it-lit-3.js').LESSONS }, typeCap: 10, capClosing: 12, capLowerG3: (g, s, e) => (e.kind === 'morning' ? 10 : 0), late: 4 };
