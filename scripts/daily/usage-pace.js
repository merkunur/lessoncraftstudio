#!/usr/bin/env node
/**
 * Holiday run (docs/daily-teaching-system/HOLIDAY-RUN.md): how much of the weekly limit is left, compared with the timetable.
 *
 *   node scripts/daily/usage-pace.js              now
 *   node scripts/daily/usage-pace.js --left=50    the owner has said "50 % left"
 *
 * Source 1: the number of Claude Code itself (scripts/daily/statusline-usage.js writes ~/.claude/lcs-usage.json).
 * Source 2: this script's own count over all transcripts since the weekly reset, in the units of session-cost.js
 * (1,550 units ≈ a full week while usage counts half, 775 after 4 January 01:00; measured 2026-12-28: 152 units = 10 %).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
const readline = require('readline');
const WEEK = 1550;                                            // units of a full week at the holiday rate
const HALF_ENDS = Date.parse('2027-01-04T01:00:00+01:00');
const NOW = process.env.LCS_NOW ? Date.parse(process.env.LCS_NOW) : Date.now();
let reset = Date.parse('2026-12-27T15:00:00+01:00');
while (reset + 7 * 864e5 <= NOW) reset += 7 * 864e5;
// [Swedish time, % that should be left]; straight line between two points
const PLAN = [['2026-12-28T00:00', 90], ['2026-12-30T15:00', 54], ['2026-12-31T15:00', 40], ['2027-01-02T20:00', 5], ['2027-01-03T14:59', 0],
  ['2027-01-03T15:00', 100], ['2027-01-04T01:00', 15]].map(([t, v]) => [Date.parse(t + ':00+01:00'), v]);
const planned = (t) => { for (let i = 1; i < PLAN.length; i++) if (t <= PLAN[i][0]) { const [a, x] = PLAN[i - 1], [b, y] = PLAN[i]; return x + (y - x) * Math.max(0, (t - a) / (b - a)); } return null; };
const unitsOf = (u) => ((u.input_tokens || 0) + (u.cache_read_input_tokens || 0) * 0.1 + (u.cache_creation_input_tokens || 0) * 1.25 + (u.output_tokens || 0) * 5) / 1e6;

(async () => {
  const files = [];
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (p.endsWith('.jsonl') && fs.statSync(p).mtimeMs >= reset) files.push(p); } };
  walk(path.join(os.homedir(), '.claude', 'projects'));
  const answers = new Map();
  let i = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (i < files.length) {
      const f = files[i++];
      for await (const line of readline.createInterface({ input: fs.createReadStream(f), crlfDelay: Infinity })) {
        if (line.indexOf('"usage"') < 0 || line.indexOf('"assistant"') < 0) continue;
        let o; try { o = JSON.parse(line); } catch (e) { continue; }
        if (!o.message || !o.message.usage || !o.timestamp) continue;
        const t = Date.parse(o.timestamp);
        if (t >= reset && t <= NOW) answers.set(o.message.id || o.uuid, { t, x: unitsOf(o.message.usage), f });
      }
    }
  }));
  let units = 0, weighed = 0, hour = 0; const who = new Set();
  for (const { t, x, f } of answers.values()) { units += x; weighed += t < HALF_ENDS ? x : 2 * x; if (t > NOW - 36e5) { hour += x; who.add(f); } }
  const own = Math.max(0, 100 - weighed / WEEK * 100);
  const said = (process.argv.find((a) => a.startsWith('--left=')) || '').slice(7);
  let real = said ? Number(said) : null, from = 'said by the owner';
  if (real === null) {
    try { const j = JSON.parse(fs.readFileSync(process.env.LCS_USAGE_FILE || path.join(os.homedir(), '.claude', 'lcs-usage.json'), 'utf8'));
      const age = (NOW - Date.parse(j.at)) / 6e4;
      if (Date.parse(j.at) >= reset && age < 90) { real = 100 - j.weekUsed; from = `Claude Code, ${Math.max(0, Math.round(age))} min ago`; }
    } catch (e) { /* no file yet */ }
  }
  const left = real === null ? own : real, plan = planned(NOW);
  const swe = (t) => new Date(t).toLocaleString('sv-SE', { timeZone: 'Europe/Stockholm', dateStyle: 'short', timeStyle: 'short' });
  console.log(`${swe(NOW)}  weekly limit since ${swe(reset)}`);
  console.log(`left: ${left.toFixed(0)} % (${real === null ? 'my own count, no number from Claude Code' : from})   own count: ${own.toFixed(0)} % left, ${units.toFixed(0)} units used`);
  console.log(`last hour: ${hour.toFixed(0)} units, ${who.size} transcripts at work`);
  if (NOW >= HALF_ENDS) console.log('usage counts in full again: at most 2 agents, only build, check, publish and repair (HOLIDAY-RUN.md)');
  else if (plan !== null) { const d = left - plan; console.log(`timetable: ${plan.toFixed(0)} % should be left → ${Math.abs(d) < 4 ? 'on time' : d > 0 ? `${d.toFixed(0)} points BEHIND: more ready work side by side, within the agent limit` : `${(-d).toFixed(0)} points AHEAD: fewer agents until it fits`}`); }
  if (real !== null && weighed > 60 && Math.abs(real - own) > 8) console.log(`the two sources differ: a full week is nearer ${Math.round(weighed / (1 - real / 100))} units; correct WEEK in this file`);
})();
