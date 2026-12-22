/**
 * fr.defects.js: the class of French pages whose task belongs to another year than the type's number (batch fr-defects, Daily
 * Teaching System, 2026-12-22; programmes 2024). Pages, build and gates stay the type's own.
 *  - centimes come in CE1 (the CP programme pays in whole euros): the six coin pages of the G1 row are CE1 pages;
 *  - K-368 asks the child to read the names of the shapes: CP (grande section names them aloud).
 */
'use strict';
const classOf = (age) => ({ chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fr: age } }) });
module.exports = {
  'G1-211': classOf('7-9'), 'G1-228': classOf('7-9'), 'G1-229': classOf('7-9'), 'G1-230': classOf('7-9'), 'G1-231': classOf('7-9'), 'G1-232': classOf('7-9'),
  'K-368': classOf('6-8'),
};
