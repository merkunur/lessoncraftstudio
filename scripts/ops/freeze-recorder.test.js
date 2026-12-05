#!/usr/bin/env node
/**
 * Test for freeze-recorder.js. Starts a small HTTP server in a child process with the recorder
 * loaded, then:
 *   /fast  must leave no record
 *   /block (4 s busy loop) must produce a .txt naming deliberatelyBusyLoop and the /block request
 *   /hang  (10 s timer, thread free) must produce a HANG line naming /hang
 * Controls (the assertions must be able to fail):
 *   the same server WITHOUT the recorder must produce no records at all
 *   with the stall threshold above the block length, no profile may be written
 * Exit 0 = all pass.
 */
'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');

const RECORDER = path.join(__dirname, 'freeze-recorder.js');
const SERVER_SRC = `
const http = require('http');
function deliberatelyBusyLoop(ms) { const end = Date.now() + ms; let x = 0; while (Date.now() < end) { x += Math.sqrt(x + 1); } return x; }
http.createServer((req, res) => {
  if (req.url === '/block') { deliberatelyBusyLoop(4000); return res.end('b'); }
  if (req.url === '/hang') { return setTimeout(() => res.end('h'), 10000); }
  res.end('f');
}).listen(Number(process.env.PORT), () => process.stdout.write('ready\\n'));
`;

let failures = 0;
const check = (ok, msg) => { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (!ok) failures++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const get = (port, p) => new Promise((resolve) => {
  const req = http.get({ host: '127.0.0.1', port, path: p, timeout: 20000 }, (res) => { res.resume(); res.on('end', resolve); });
  req.on('error', resolve); req.on('timeout', () => { req.destroy(); resolve(); });
});

async function runServer({ withRecorder, stallMs, port, steps }) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'freeze-test-'));
  const srv = path.join(dir, 'server.js');
  fs.writeFileSync(srv, SERVER_SRC);
  const out = path.join(dir, 'out');
  const env = { ...process.env, PORT: String(port), LCS_FREEZE_DIR: out, LCS_FREEZE_FORCE: '1',
    LCS_FREEZE_STALL_MS: String(stallMs), LCS_FREEZE_HANG_MS: '5000', LCS_FREEZE_COOLDOWN_MS: '0' };
  delete env.pm_id;
  const args = withRecorder ? ['--require', RECORDER, srv] : [srv];
  const child = spawn(process.execPath, args, { env, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((resolve) => child.stdout.on('data', (d) => { if (String(d).includes('ready')) resolve(); }));
  for (const s of steps) await get(port, s);
  await sleep(1500);
  child.kill();
  const files = fs.existsSync(out) ? fs.readdirSync(out) : [];
  const read = (f) => fs.readFileSync(path.join(out, f), 'utf8');
  const log = files.includes('freeze.log') ? read('freeze.log') : '';
  const txt = files.filter((f) => f.endsWith('.txt')).map(read).join('\n');
  if (process.env.KEEP) console.log(log + '\n----\n' + txt.slice(0, 1500));
  fs.rmSync(dir, { recursive: true, force: true });
  return { files, log, txt };
}

(async () => {
  // 1. fast request only: recorder on, nothing recorded except the start line
  let r = await runServer({ withRecorder: true, stallMs: 2000, port: 39101, steps: ['/fast', '/fast'] });
  check(/recorder on/.test(r.log), 'recorder starts inside the server');
  check(!/STALL|HANG|profile written/.test(r.log) && !r.files.some((f) => f.endsWith('.cpuprofile')), 'fast requests leave no freeze record');

  // 2. a blocked request is profiled and named
  r = await runServer({ withRecorder: true, stallMs: 1000, port: 39102, steps: ['/block'] });
  check(r.files.some((f) => f.endsWith('.cpuprofile')), 'a 4 s block writes a .cpuprofile');
  // V8 may inline the loop into the handler, so the blocking code is named by file:line
  const firstFn = (r.txt.split('HEAVIEST FUNCTIONS (self time)\n')[1] || '').split('\n')[0];
  check(/deliberatelyBusyLoop|server\.js:[34]\b/.test(firstFn) && /^\s*(9\d|8\d)\./.test(firstFn),
    'the heaviest function is the blocking code with >80% of samples (' + firstFn.trim() + ')');
  check(/GET \/block/.test(r.txt), 'the summary names the request that was running');
  check(/STALL-END main thread was blocked ~(3|4|5)\d{3} ms/.test(r.log), 'the main thread logs how long it was blocked');

  // 3. a request that waits (thread free) is logged as HANG
  r = await runServer({ withRecorder: true, stallMs: 2000, port: 39103, steps: ['/hang'] });
  check(/HANG GET \/hang open \d+ ms/.test(r.log), 'a request waiting > 5 s is logged with its URL');
  check(!r.files.some((f) => f.endsWith('.cpuprofile')), 'a waiting request does not trigger a CPU profile');

  // control A: no recorder, nothing at all
  r = await runServer({ withRecorder: false, stallMs: 1000, port: 39104, steps: ['/block', '/hang'] });
  check(r.files.length === 0, 'control: without the recorder no record exists (the assertions above can fail)');

  // control B: threshold above the block, no profile
  r = await runServer({ withRecorder: true, stallMs: 8000, port: 39105, steps: ['/block'] });
  check(!r.files.some((f) => f.endsWith('.cpuprofile')), 'control: a block shorter than the threshold writes no profile');

  console.log(failures ? `\n${failures} FAILED` : '\nALL PASS');
  process.exit(failures ? 1 : 0);
})();
