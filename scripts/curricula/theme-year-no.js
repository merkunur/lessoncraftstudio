'use strict';
/**
 * The theme year of the barnehage, 3 to 5 years (batch no-themes-p, 2026-12-23): crosswalk-theme-year-authored.json, the
 * goals of the Rammeplan for barnehagen (RP.*, band P) that its 209 activities teach, → rows added after the point's own rows. They are
 * marked `theme`, so a lesson of another year on the same point does not show them (scripts/units/assemble.js).
 */
const fs = require('fs');
const path = require('path');
const FILE = 'crosswalk-theme-year-authored.json';

function addThemeYearRows(reg, rows, nodes, problems) {
  const f = path.join(__dirname, '..', '..', 'frontend', 'content', 'curricula', reg, FILE);
  const out = { points: 0, teaches: 0, prepares: 0 };
  if (!rows || !fs.existsSync(f)) return out;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  for (const [pid, a] of Object.entries(JSON.parse(fs.readFileSync(f, 'utf8')).points || {})) {
    const W = reg + ': ' + FILE + ': ' + pid;
    if (!rows[pid]) { problems.push(W + ' is not a teaching point'); continue; }
    if (typeof a.why !== 'string' || a.why.trim().length < 30) problems.push(W + ' has no one-line `why`');
    if (!(a.rows || []).length) { problems.push(W + ' has no row'); continue; }
    const have = new Map((rows[pid].rows || []).map((r) => [r.id, r]));
    const add = [];
    for (const r of a.rows) {
      const n = byId.get(r.id);
      if (!n || !/^RP\./.test(r.id) || n.grade !== 'P' || n.kind === 'area') { problems.push(W + ' names ' + r.id + ', which is no goal of the Rammeplan for band P'); continue; }
      if (!['teaches', 'prepares'].includes(r.rel)) { problems.push(W + ' → ' + r.id + ' has the relation "' + r.rel + '"'); continue; }
      if (add.some((x) => x.id === r.id)) { problems.push(W + ' names ' + r.id + ' twice'); continue; }
      // a goal the point only prepares for in the school-start year is taught by the play of the theme year: a second row,
      // marked `theme`, which no other year shows
      if (have.has(r.id) && (have.get(r.id).rel === 'teaches' || r.rel !== 'teaches')) continue;
      add.push({ id: r.id, rel: r.rel, grade: n.grade, theme: true });
      out[r.rel]++;
    }
    const e = rows[pid];
    if (e.none) rows[pid] = { rows: add, by: e.by, noneSchool: e.none };
    else e.rows = e.rows.concat(add);
    out.points++;
  }
  return out;
}

module.exports = { addThemeYearRows };
