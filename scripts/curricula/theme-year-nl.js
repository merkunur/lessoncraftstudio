'use strict';
/**
 * The theme year for peuters and groep 1 (batch nl-themes-p, 2026-12-23): crosswalk-theme-year-authored.json, the SLO
 * aanbodsdoelen of the pre-fase (JK.P.*) that its 227 activities teach, → rows added after the point's own rows. They are
 * marked `theme`, so a lesson of groep 2 on the same point does not show them (scripts/units/assemble.js).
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
      if (!n || !/^JK\.P\./.test(r.id) || n.kind !== 'standard') { problems.push(W + ' names ' + r.id + ', which is no aanbodsdoel of the pre-fase'); continue; }
      if (!['teaches', 'prepares'].includes(r.rel)) { problems.push(W + ' → ' + r.id + ' has the relation "' + r.rel + '"'); continue; }
      if (add.some((x) => x.id === r.id)) { problems.push(W + ' names ' + r.id + ' twice'); continue; }
      if (have.has(r.id)) continue;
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
