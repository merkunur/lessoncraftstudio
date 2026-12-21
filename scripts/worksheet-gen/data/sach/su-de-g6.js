/**
 * su-de-g6.js — Batch DE-G6 (2026-12-21): the Sachunterricht pages of the engine types/_shared/su-de-g6.js, one entry per
 * mode (title for the teacher's page, parts per level, Wissen, So geht es, Sicherheit, Lehrplan line in words), from
 * su-de-g6-p1.js (Klasse 1-2), su-de-g6-p2.js and su-de-g6-p3.js (Klasse 3).
 */
'use strict';
const TYPES = {};
const FACTS = {};
for (const f of ['./su-de-g6-p1.js', './su-de-g6-p2.js', './su-de-g6-p3.js']) {
  let m; try { m = require(f); } catch (e) { if (e.code === 'MODULE_NOT_FOUND' && String(e.message).includes(f.slice(2))) continue; throw e; }
  for (const [k, v] of Object.entries(m.TYPES)) { if (TYPES[k]) throw new Error('su-de-g6: mode twice ' + k); TYPES[k] = v; }
  Object.assign(FACTS, m.FACTS || {});
}
module.exports = { TYPES, FACTS };
