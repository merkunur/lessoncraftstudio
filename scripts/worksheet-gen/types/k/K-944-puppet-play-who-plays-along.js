/** K-944 — Puppet Play: Who Plays Along? (German) (Batch DE-LIT-A2, Daily Teaching System G5b, 2026-12-16; K:characters-in-a-play, German page in place of K-841; German Vorschule only). vk-de-lit2.js mode 'puppenspiel'. */
'use strict';
const { makeVkDeLit2Type } = require('../_shared/vk-de-lit2.js');
module.exports = makeVkDeLit2Type({
  id: "K-944", slug: "puppet-play-who-plays-along", mode: "puppenspiel", exerciseType: "matching",
  i18n: { en: { title: "Puppet Play: Who Plays Along? (German)", instruction: "Who says that? Color the dot under the animal." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-944'));
