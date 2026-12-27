#!/usr/bin/env node
/**
 * Status line of Claude Code (~/.claude/settings.json → statusLine): shows how much of the weekly limit is used and
 * writes the same number to ~/.claude/lcs-usage.json, where scripts/daily/usage-pace.js reads it.
 * Claude Code sends a JSON on stdin; rate_limits is there only for subscribers and after the first answer. Without it: prints nothing.
 */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const OUT = process.env.LCS_USAGE_FILE || path.join(os.homedir(), '.claude', 'lcs-usage.json');
let s = '';
process.stdin.on('data', (d) => { s += d; });
process.stdin.on('end', () => {
  let j; try { j = JSON.parse(s); } catch (e) { return; }
  const w = j.rate_limits && j.rate_limits.seven_day;
  if (!w || typeof w.used_percentage !== 'number') return;
  const five = j.rate_limits.five_hour;
  const rec = { at: new Date().toISOString(), weekUsed: w.used_percentage, weekResetsAt: w.resets_at || null, fiveHourUsed: five && typeof five.used_percentage === 'number' ? five.used_percentage : null };
  try { const t = OUT + '.' + process.pid; fs.writeFileSync(t, JSON.stringify(rec)); fs.renameSync(t, OUT); } catch (e) { /* the line is still shown */ }
  console.log(`Week: ${Math.round(w.used_percentage)} % used, ${Math.round(100 - w.used_percentage)} % left`);
});
