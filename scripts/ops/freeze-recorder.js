/**
 * freeze-recorder.js — records what the website's Node process is doing when it freezes.
 *
 * Why (2026-12-05): several times a day the Next server stops answering for 10-60 s and nginx
 * logs bursts of "recv() failed (104)". pm2 shows no restart and memory is fine, and nothing in
 * the logs says what the process was busy with. This file answers that.
 *
 * Loaded into the running server with NODE_OPTIONS="--require <this file>" (see
 * scripts/ops/install-freeze-recorder.sh). It never changes a response, and every part of it is
 * wrapped so a failure here can never stop the website from starting.
 *
 * It tells apart the two kinds of freeze:
 *   1. BLOCKED  — the JavaScript thread is busy (a loop, a sync file read, a huge JSON parse, GC).
 *      A watcher thread sees the heartbeat stop, starts the V8 CPU profiler on the main thread
 *      through an inspector session (connectToMainThread), and when the heartbeat comes back
 *      writes <ts>.cpuprofile + <ts>.txt (the heaviest functions with file:line, the requests
 *      that were running, and how long the stall lasted).
 *   2. WAITING  — the thread is free but requests do not finish (database pool, a fetch to
 *      ourselves through Cloudflare, a lock). The main thread logs every request older than
 *      HANG_MS with its URL and the open resource counts.
 * GC pauses over 500 ms are logged too.
 *
 * Output: /var/log/lcs-freeze/ (LCS_FREEZE_DIR overrides; the test uses a temp dir).
 */
'use strict';

(function installFreezeRecorder() {
  try {
    const wt = require('worker_threads');
    if (!wt.isMainThread) return;
    if (global.__lcsFreezeRecorder) return;
    // Only inside the website process: pm2 sets pm_id; the test sets LCS_FREEZE_FORCE.
    if (!process.env.pm_id && !process.env.LCS_FREEZE_FORCE) return;
    global.__lcsFreezeRecorder = true;

    const fs = require('fs');
    const path = require('path');
    const http = require('http');

    const DIR = process.env.LCS_FREEZE_DIR || '/var/log/lcs-freeze';
    const STALL_MS = Number(process.env.LCS_FREEZE_STALL_MS || 2000);   // heartbeat silence that counts as a freeze
    const HANG_MS = Number(process.env.LCS_FREEZE_HANG_MS || 8000);     // a request this old while the thread is free
    const KEEP_FILES = 40;
    fs.mkdirSync(DIR, { recursive: true });
    const LOG = path.join(DIR, 'freeze.log');
    // expiry (§A.14.12): the worker keeps the newest 40 profiles; the log rolls over at 20 MB
    try { if (fs.statSync(LOG).size > 20e6) fs.renameSync(LOG, LOG + '.1'); } catch (_) {}

    const line = (s) => {
      try { fs.appendFileSync(LOG, new Date().toISOString() + ' pid=' + process.pid + ' ' + s + '\n'); } catch (_) {}
    };

    // ---- heartbeat + watcher thread -----------------------------------------------------
    const sab = new SharedArrayBuffer(8);
    const hb = new Float64Array(sab);
    hb[0] = Date.now();
    const worker = new wt.Worker(path.join(__dirname, 'freeze-recorder-worker.js'), {
      workerData: { sab, dir: DIR, stallMs: STALL_MS, keep: KEEP_FILES },
      env: wt.SHARE_ENV,
      execArgv: [],          // do not load this file again inside the worker
    });
    worker.unref();
    worker.on('error', (e) => line('watcher error: ' + (e && e.message)));

    // ---- requests in flight -------------------------------------------------------------
    // Each start and end goes to the watcher at once: a request that blocks the thread the
    // moment it arrives would never appear in a periodic snapshot.
    const inflight = new Map();
    let nextId = 1;
    const origEmit = http.Server.prototype.emit;
    http.Server.prototype.emit = function (event, req, res) {
      if (event === 'request' && req && res) {
        try {
          const id = nextId++;
          const r = { m: req.method, u: String(req.url || '').slice(0, 240), t: Date.now(), logged: false };
          inflight.set(id, r);
          worker.postMessage({ start: id, m: r.m, u: r.u, t: r.t });
          let ended = false;
          const done = () => {
            if (ended) return;
            ended = true;
            inflight.delete(id);
            try { worker.postMessage({ end: id }); } catch (_) {}
          };
          res.once('close', done);
          res.once('finish', done);
        } catch (_) {}
      }
      return origEmit.apply(this, arguments);
    };

    let lastTick = Date.now();
    const beat = setInterval(() => {
      const now = Date.now();
      hb[0] = now;
      const gap = now - lastTick;
      lastTick = now;
      if (gap > STALL_MS) line('STALL-END main thread was blocked ~' + gap + ' ms; in flight now ' + inflight.size);

      // WAITING freezes: old requests while this thread is free
      for (const r of inflight.values()) {
        if (!r.logged && now - r.t > HANG_MS) {
          r.logged = true;
          let res = '';
          try {
            const counts = {};
            for (const k of process.getActiveResourcesInfo()) counts[k] = (counts[k] || 0) + 1;
            res = JSON.stringify(counts);
          } catch (_) {}
          line('HANG ' + r.m + ' ' + r.u + ' open ' + (now - r.t) + ' ms; in flight ' + inflight.size + '; resources ' + res);
        }
      }
    }, 100);
    beat.unref();

    // ---- long garbage-collection pauses ------------------------------------------------
    try {
      const { PerformanceObserver } = require('perf_hooks');
      const obs = new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          if (e.duration > 500) line('GC ' + Math.round(e.duration) + ' ms kind=' + (e.detail && e.detail.kind) +
            ' heapUsed=' + Math.round(process.memoryUsage().heapUsed / 1e6) + 'MB');
        }
      });
      obs.observe({ entryTypes: ['gc'] });
    } catch (_) {}

    line('recorder on (stall ' + STALL_MS + ' ms, hang ' + HANG_MS + ' ms)');
  } catch (e) {
    try { process.stderr.write('freeze-recorder disabled: ' + (e && e.message) + '\n'); } catch (_) {}
  }
})();
