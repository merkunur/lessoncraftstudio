#!/usr/bin/env node
/**
 * Daily Teaching System: what a Claude Code session cost, measured from its transcript (PLAN.md §0 rule 10).
 *
 * Reads ~/.claude/projects/<this project>/<session>.jsonl and <session>/subagents/*.jsonl and prints, for the main
 * session and every agent: turns, median context, and cost in UNITS, where 1 unit = the price of 1 M uncached input
 * tokens (cache read ×0.1, cache write ×1.25, output ×5, plain input ×1). A transcript writes one answer on several lines
 * (one per part), each with the same usage: every answer is counted ONCE, by its id. Until 2026-12-28 each line was counted, so
 * older figures are too high (Finnish session: 2,215 instead of 764). The unit makes steps comparable with the
 * budgets in PLAN.md §0.3 whatever the price list is.
 *
 * Usage:
 *   node scripts/daily/session-cost.js                 the most recently written session
 *   node scripts/daily/session-cost.js <session-id>    one session (a prefix is enough)
 *   node scripts/daily/session-cost.js --since=<ISO>   only turns at or after this time (cost of one step)
 *   node scripts/daily/session-cost.js --list          every session with its total
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const readline = require('readline');

const PROJECT = path.join(os.homedir(), '.claude', 'projects', 'C--Users-rkgen-lessoncraftstudio');
const args = process.argv.slice(2);
const since = (args.find((a) => a.startsWith('--since=')) || '').slice(8) || null;
const sinceMs = since ? Date.parse(since) : null;
if (since && Number.isNaN(sinceMs)) { console.error('--since is not a date: ' + since); process.exit(2); }

const unitsOf = (u) => ((u.input_tokens || 0) + (u.cache_read_input_tokens || 0) * 0.1
  + (u.cache_creation_input_tokens || 0) * 1.25 + (u.output_tokens || 0) * 5) / 1e6;

async function scan(file) {
  const r = { turns: 0, units: 0, ctx: [], first: null, last: null };
  if (!fs.existsSync(file)) return r;
  const answers = new Map();
  const rl = readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity });
  for await (const line of rl) {
    if (line.indexOf('"usage"') < 0) continue;
    let o; try { o = JSON.parse(line); } catch (e) { continue; }
    const u = o.message && o.message.usage;
    if (!u) continue;
    const t = o.timestamp ? Date.parse(o.timestamp) : null;
    if (sinceMs && t && t < sinceMs) continue;
    answers.set(o.message.id || o.requestId || o.uuid || answers.size, u);   // the last line of an answer has its final usage
    if (o.timestamp) { if (!r.first) r.first = o.timestamp; r.last = o.timestamp; }
  }
  for (const u of answers.values()) {
    r.turns++;
    r.units += unitsOf(u);
    r.ctx.push((u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0));
  }
  return r;
}
const median = (a) => { if (!a.length) return 0; const b = [...a].sort((x, y) => x - y); return b[Math.floor(b.length / 2)]; };
const K = (n) => Math.round(n / 1000) + 'K';

async function session(id) {
  const main = await scan(path.join(PROJECT, id + '.jsonl'));
  const agents = [];
  const dir = path.join(PROJECT, id, 'subagents');
  if (fs.existsSync(dir)) {
    for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.jsonl'))) {
      const s = await scan(path.join(dir, f));
      if (!s.turns) continue;
      let desc = f;
      try { desc = JSON.parse(fs.readFileSync(path.join(dir, f.replace(/\.jsonl$/, '.meta.json')), 'utf8')).description || f; } catch (e) { /* no meta */ }
      agents.push({ desc, ...s });
    }
  }
  return { id, main, agents, total: main.units + agents.reduce((a, s) => a + s.units, 0) };
}

(async () => {
  if (!fs.existsSync(PROJECT)) { console.error('no transcripts at ' + PROJECT); process.exit(2); }
  const ids = fs.readdirSync(PROJECT).filter((n) => n.endsWith('.jsonl')).map((n) => n.slice(0, -6));
  if (args.includes('--list')) {
    for (const id of ids) {
      const s = await session(id);
      if (s.total < 1) continue;
      console.log(`${id.slice(0, 8)}  ${(s.main.first || '').slice(0, 10)} → ${(s.main.last || '').slice(0, 10)}  ${Math.round(s.total)} units (main ${Math.round(s.main.units)}, ${s.agents.length} agents ${Math.round(s.total - s.main.units)})`);
    }
    return;
  }
  const want = args.find((a) => !a.startsWith('--'));
  const id = want ? ids.find((n) => n.startsWith(want))
    : ids.sort((a, b) => fs.statSync(path.join(PROJECT, b + '.jsonl')).mtimeMs - fs.statSync(path.join(PROJECT, a + '.jsonl')).mtimeMs)[0];
  if (!id) { console.error('no session matches ' + want); process.exit(2); }
  const s = await session(id);
  console.log(`Session ${id}${since ? ' since ' + since : ''}`);
  console.log(`main    ${String(s.main.turns).padStart(5)} turns  median context ${K(median(s.main.ctx)).padStart(5)}  ${s.main.units.toFixed(1).padStart(7)} units`);
  for (const a of s.agents.sort((x, y) => y.units - x.units)) {
    console.log(`agent   ${String(a.turns).padStart(5)} turns  median context ${K(median(a.ctx)).padStart(5)}  ${a.units.toFixed(1).padStart(7)} units  ${a.desc}`);
  }
  console.log(`TOTAL ${s.total.toFixed(1)} units (main ${s.main.units.toFixed(1)}, ${s.agents.length} agents ${(s.total - s.main.units).toFixed(1)}). Budgets: PLAN.md §0.3.`);
})();
