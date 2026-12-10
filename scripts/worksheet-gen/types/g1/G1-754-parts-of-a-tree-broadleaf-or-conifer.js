/** G1-754 — Der Baum: Teile, Laubbaum und Nadelbaum (Batch SU-1, German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-08; lesson de-su-1-009; German only). su-de-1.js mode 'baum'. */
'use strict';
const { makeSuDe1Type } = require('../_shared/su-de-1.js');
module.exports = makeSuDe1Type({
  id: "G1-754", slug: "parts-of-a-tree-broadleaf-or-conifer", mode: "baum", exerciseType: "plants",
  i18n: { en: { title: "Parts of a Tree: Broadleaf or Conifer (German)", instruction: "Write the words next to the numbers. Then check: broadleaf tree or conifer?" } },
});
// NOSO-1 (2026-12-09): a Swedish build prints the Swedish NO/SO page of lesson sv-no-1-014 (noso-sv-1.js mode 'trad'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').withSwedish(module.exports, "trad");
