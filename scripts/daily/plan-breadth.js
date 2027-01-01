'use strict';
// node scripts/daily/plan-breadth.js [it es pt]   Does the PLAN of a year (frontend/content/units/lists/<loc>-*.json) hold
// enough lessons for the row "Breadth like English" of status.js? That row counts only live units, so a plan that is too
// small is seen when the last unit is live. Same groups and the same 80 % as status.js. Exit 1 when a group is short.
const fs = require('fs');
const path = require('path');
const C = path.join(__dirname, '..', '..', 'frontend', 'content', 'units');
const grp = (s) => (['science', 'social', 'health', 'sachunterricht', 'noso', 'world'].includes(s) ? 'world' : s === 'ela' ? 'literacy' : s);
const band = (g) => (g === 'P' || g === 'K' ? g : '1-3');
const tally = (units) => {
  const t = {};
  for (const u of units) { const k = `${band(String(u.grade))} ${grp(u.subject)}`; t[k] = (t[k] || 0) + (u.lessons || u.points || []).length; }
  return t;
};
const en = tally(JSON.parse(fs.readFileSync(path.join(C, 'units.en.json'), 'utf8')).units);
let bad = 0;
for (const loc of process.argv.slice(2).length ? process.argv.slice(2) : ['it', 'es', 'pt']) {
  const files = fs.readdirSync(path.join(C, 'lists')).filter((f) => f.startsWith(`${loc}-`) && f.endsWith('.json'));
  const t = tally(files.flatMap((f) => JSON.parse(fs.readFileSync(path.join(C, 'lists', f), 'utf8')).units || []));
  if (!files.length) { console.log(`${loc}: no plan`); bad++; continue; }
  for (const k of Object.keys(en)) {
    const need = Math.ceil(0.8 * en[k]);
    const short = (t[k] || 0) < need;
    if (short) bad++;
    console.log(`${loc} ${k}: ${t[k] || 0} planned, ${need} needed${short ? `  SHORT by ${need - (t[k] || 0)}` : ''}`);
  }
}
process.exit(bad ? 1 : 0);
