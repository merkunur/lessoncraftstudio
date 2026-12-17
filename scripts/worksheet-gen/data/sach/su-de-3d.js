/**
 * su-de-3d.js — Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): the pages of the engine
 * types/_shared/su-de-3d.js, one entry per mode (title for the teacher's page, parts per level, Wissen, So geht es,
 * Sicherheit), from four files by NEEDS row: p1 (twins G3-863 … G3-866, de-su-26 … 31), p2 (de-su-43 … 51),
 * p3 (de-su-53 … 62), p4 (de-su-63 … 72). The Lehrplan line of every page names Land and Lernbereich in words.
 */
'use strict';
const { LN } = require('./su-de-3d-banks.js');
const TYPES = {};
for (const f of ['./su-de-3d-p1.js', './su-de-3d-p2.js', './su-de-3d-p3.js', './su-de-3d-p4.js']) {
  let m; try { m = require(f); } catch (e) { if (e.code === 'MODULE_NOT_FOUND' && String(e.message).includes(f.slice(2))) continue; throw e; }
  for (const [k, v] of Object.entries(m.TYPES)) {
    if (TYPES[k]) throw new Error('su-de-3d: mode twice ' + k);
    if (v.lpKey && !v.lp) v.lp = LN(v.lpKey).replace(/^Lehrplanbezug:\s*/, '');
    TYPES[k] = v;
  }
}
module.exports = { TYPES };
