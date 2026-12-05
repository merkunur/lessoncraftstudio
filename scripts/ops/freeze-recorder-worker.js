/**
 * freeze-recorder-worker.js — the watcher thread of freeze-recorder.js (read that file first).
 *
 * Watches the main thread's heartbeat. When it stops for longer than stallMs, starts the V8
 * profiler ON THE MAIN THREAD through an inspector session (the command reaches a busy
 * JavaScript thread through a V8 interrupt), and when the heartbeat returns (or after 60 s)
 * stops it and writes:
 *   <ts>.cpuprofile  — open in Chrome DevTools > Performance, or VS Code
 *   <ts>.txt         — the stall length, the requests that were running, the heaviest
 *                      functions by self time and the heaviest call paths, with file:line
 * At most one profile per 5 minutes; the newest `keep` pairs are kept.
 */
'use strict';
const { workerData, parentPort } = require('worker_threads');
const fs = require('fs');
const path = require('path');
const { Session } = require('inspector');

const hb = new Float64Array(workerData.sab);
const DIR = workerData.dir;
const STALL_MS = workerData.stallMs;
const KEEP = workerData.keep;
const COOLDOWN_MS = Number(process.env.LCS_FREEZE_COOLDOWN_MS || 5 * 60 * 1000);
const MAX_PROFILE_MS = 60 * 1000;
const LOG = path.join(DIR, 'freeze.log');
const line = (s) => { try { fs.appendFileSync(LOG, new Date().toISOString() + ' watcher ' + s + '\n'); } catch (_) {} };

const inflight = new Map();   // id -> { m, u, t }, kept from the main thread's start/end messages
parentPort.on('message', (msg) => {
  if (!msg) return;
  if (msg.start) { inflight.set(msg.start, { m: msg.m, u: msg.u, t: msg.t }); if (inflight.size > 500) inflight.delete(inflight.keys().next().value); }
  else if (msg.end) inflight.delete(msg.end);
});
const snapshot = (now) => [...inflight.values()].slice(-60).map((r) => ({ m: r.m, u: r.u, ageMs: now - r.t }));

const session = new Session();
let connected = false;
try { session.connectToMainThread(); connected = true; } catch (e) { line('no inspector session: ' + e.message); }
const post = (method, params) => new Promise((resolve, reject) => {
  session.post(method, params || {}, (err, res) => (err ? reject(err) : resolve(res)));
});

let profiling = false;
let stallStart = 0;
let lastProfileAt = 0;
let inflightAtStall = [];

async function startProfile(now) {
  profiling = true;
  stallStart = hb[0];
  inflightAtStall = snapshot(now);
  line('STALL main thread silent ' + (now - hb[0]) + ' ms; starting profiler; in flight ' + inflightAtStall.length);
  try {
    await post('Profiler.enable');
    await post('Profiler.setSamplingInterval', { interval: 1000 });
    await post('Profiler.start');
  } catch (e) {
    line('profiler start failed: ' + e.message);
    profiling = false;
  }
}

function summarize(profile) {
  const nodes = new Map(profile.nodes.map((n) => [n.id, n]));
  const parent = new Map();
  for (const n of profile.nodes) for (const c of n.children || []) parent.set(c, n.id);
  const hits = new Map();
  for (const s of profile.samples || []) hits.set(s, (hits.get(s) || 0) + 1);
  const total = (profile.samples || []).length || 1;
  const name = (n) => {
    const cf = n.callFrame;
    const fn = cf.functionName || '(anonymous)';
    const url = cf.url ? cf.url.replace(/^file:\/\//, '').replace(/.*\/releases\/[^/]+\//, '') : '';
    return url ? fn + ' ' + url + ':' + (cf.lineNumber + 1) : fn;
  };
  // self time per function
  const self = new Map();
  for (const [id, h] of hits) {
    const k = name(nodes.get(id));
    self.set(k, (self.get(k) || 0) + h);
  }
  // heaviest stacks (leaf + 7 callers)
  const stacks = new Map();
  for (const [id, h] of hits) {
    const parts = [];
    let cur = id;
    while (cur != null && parts.length < 8) {
      const n = nodes.get(cur);
      if (n.callFrame.functionName !== '(root)') parts.push(name(n));
      cur = parent.get(cur);
    }
    const k = parts.join('\n      <- ');
    stacks.set(k, (stacks.get(k) || 0) + h);
  }
  const pct = (h) => ((100 * h) / total).toFixed(1).padStart(5) + '%';
  const top = (m, n) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
  return [
    'samples: ' + total + ' (1 ms each)',
    '',
    'HEAVIEST FUNCTIONS (self time)',
    ...top(self, 25).map(([k, h]) => pct(h) + '  ' + k),
    '',
    'HEAVIEST CALL PATHS',
    ...top(stacks, 8).map(([k, h]) => pct(h) + '  ' + k + '\n'),
  ].join('\n');
}

function prune() {
  try {
    const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.cpuprofile')).sort();
    for (const f of files.slice(0, Math.max(0, files.length - KEEP))) {
      fs.rmSync(path.join(DIR, f), { force: true });
      fs.rmSync(path.join(DIR, f.replace('.cpuprofile', '.txt')), { force: true });
    }
  } catch (_) {}
}

async function stopProfile(now, reason) {
  profiling = false;
  lastProfileAt = now;
  const stallMs = now - stallStart;
  let res;
  try { res = await post('Profiler.stop'); await post('Profiler.disable'); } catch (e) { line('profiler stop failed: ' + e.message); return; }
  const ts = new Date(stallStart).toISOString().replace(/[:.]/g, '-');
  const base = path.join(DIR, 'freeze-' + ts);
  try {
    fs.writeFileSync(base + '.cpuprofile', JSON.stringify(res.profile));
    const reqs = inflightAtStall.length
      ? inflightAtStall.map((r) => '  ' + r.m + ' ' + r.u + '  (open ' + r.ageMs + ' ms when the freeze was noticed)').join('\n')
      : '  (none)';
    fs.writeFileSync(base + '.txt', [
      'freeze at ' + new Date(stallStart).toISOString() + ', main thread silent about ' + stallMs + ' ms (' + reason + ')',
      'pid ' + process.pid,
      '',
      'REQUESTS RUNNING JUST BEFORE THE FREEZE',
      reqs,
      '',
      summarize(res.profile),
    ].join('\n'));
    line('profile written ' + path.basename(base) + ' (' + stallMs + ' ms, ' + reason + ')');
  } catch (e) {
    line('write failed: ' + e.message);
  }
  prune();
}

if (connected) {
  setInterval(() => {
    const now = Date.now();
    const silent = now - hb[0];
    if (!profiling) {
      if (silent > STALL_MS && now - lastProfileAt > COOLDOWN_MS) startProfile(now);
    } else if (silent < 500) {
      stopProfile(now, 'heartbeat back');
    } else if (now - stallStart > MAX_PROFILE_MS) {
      stopProfile(now, 'still frozen after 60 s');
    }
  }, 250);
}
