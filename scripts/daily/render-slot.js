#!/usr/bin/env node
/**
 * render-slot.js — at most six jobs with a browser at the same time on this PC (2x usage period, PLAN.md §0.0).
 * Twelve agents may work; whoever starts a command that opens a browser (page rendering, contact sheets, gate with
 * rendering, cli.js generate, screen checks) puts it behind this queue:
 *
 *   node scripts/daily/render-slot.js -- node scripts/worksheet-gen/qa/verify-….js --ids=…
 *
 * It waits for a free place (up to --wait=240 seconds), runs the command, gives the place back and ends with the command's own
 * exit code. Exit 75 = no place became free in time: do other work and try again; nothing was run.
 * A place whose job has died is taken over. --status shows who renders now. LCS_RENDER_SLOTS changes the number (default 6: the owner's limit; with 10 to 11 the processor stood at 100 % on 2026-12-24).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const DIR = process.env.LCS_RENDER_DIR || 'C:/Users/rkgen/lcs-stage-d/stage-p/render-slots';
const N = Number(process.env.LCS_RENDER_SLOTS || 6);
const argv = process.argv.slice(2);
const cut = argv.indexOf('--');
const own = cut < 0 ? argv : argv.slice(0, cut);
const cmd = cut < 0 ? [] : argv.slice(cut + 1);
const WAIT = Number((own.find((a) => a.startsWith('--wait=')) || '--wait=240').slice(7));
const slot = (i) => path.join(DIR, 'slot-' + i + '.json');
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
const read = (i) => { try { return JSON.parse(fs.readFileSync(slot(i), 'utf8')); } catch (e) { return null; } };

/** takes place i when it is free; 'wx' lets exactly one process create the file */
function take(i) {
  if (fs.existsSync(slot(i))) {
    const s = read(i);
    let age; try { age = Date.now() - fs.statSync(slot(i)).mtimeMs; } catch (e) { return false; }   // the holder finished in between
    if (s ? alive(s.pid) : age < 5000) return false;
    // two waiters may see the same dead job: the rename lets only one of them clear it
    const gone = slot(i) + '.' + process.pid;
    try { fs.renameSync(slot(i), gone); fs.unlinkSync(gone); } catch (e) { return false; }
  }
  try { fs.writeFileSync(slot(i), JSON.stringify({ pid: process.pid, since: new Date().toISOString(), cmd: cmd.join(' ').slice(0, 160) }), { flag: 'wx' }); return true; } catch (e) { return false; }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  fs.mkdirSync(DIR, { recursive: true });
  if (own.includes('--status')) {
    for (let i = 1; i <= N; i++) { const s = fs.existsSync(slot(i)) ? read(i) : null; console.log(i + ': ' + (s && alive(s.pid) ? s.since.slice(11, 19) + ' ' + s.cmd : 'free')); }
    return 0;
  }
  if (!cmd.length) { console.error('usage: node scripts/daily/render-slot.js [--wait=240] -- <command>'); return 2; }
  const t0 = Date.now();
  let got = 0;
  while (!got) {
    for (let i = 1; i <= N && !got; i++) if (take(i)) got = i;
    if (got) break;
    if (Date.now() - t0 > WAIT * 1000) { console.error('render-slot: all ' + N + ' places are taken; nothing was run. Do other work and try again.'); return 75; }
    await sleep(1000 + Math.random() * 1000);
  }
  const free = () => { const s = read(got); if (s && s.pid === process.pid) try { fs.unlinkSync(slot(got)); } catch (e) { /* already gone */ } };
  process.on('exit', free);
  return new Promise((done) => {
    const c = spawn(cmd[0], cmd.slice(1), { stdio: 'inherit' });
    for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => c.kill(sig));
    c.on('error', (e) => { console.error('render-slot: ' + e.message); done(127); });
    c.on('close', (code) => done(code == null ? 1 : code));
  });
}
main().then((code) => process.exit(code));
