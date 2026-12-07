/** G2-657 — Gesprächsrollen: Gesprächsleitung, Zeitwächter und Regelwächter (Batch DE-2b, Daily Teaching System Stage F-3, 2026-12-07; line de-2-179; German only). lit-de-2b.js mode 'rollen'. */
'use strict';
const { makeLitDe2bType } = require('../_shared/lit-de-2b.js');
module.exports = makeLitDe2bType({
  id: "G2-657", slug: "talk-roles-leader-timekeeper-rule-keeper", mode: "rollen", exerciseType: "feelings",
  i18n: { en: { title: "Talk Roles: Leader, Timekeeper and Rule Keeper (German)", instruction: "Cut out the four role cards. In the talk circle, four children have a role and say the sentences on their card. The rule keeper makes a mark on the sheet when a child keeps a rule." } },
});
