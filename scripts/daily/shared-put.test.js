#!/usr/bin/env node
/** Test of shared-put.js in a temporary folder (the repository's files are only read):  node scripts/daily/shared-put.test.js */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const assert = require('assert');
const { spawn, spawnSync } = require('child_process');

const REPO = path.join(__dirname, '..', '..');
const TOOL = path.join(__dirname, 'shared-put.js');
const T = fs.mkdtempSync(path.join(os.tmpdir(), 'shared-put-'));
const LEDGER = path.join(T, 'ledger');
const env = { ...process.env, LCS_SHARED_ROOT: T, LCS_SHARED_LEDGER: LEDGER };
delete env.LCS_SHARED_TOKEN;
const p = (f) => path.join(T, f);
const read = (f) => JSON.parse(fs.readFileSync(p(f), 'utf8'));
let n = 0;
const frag = (o) => { const f = p('frag-' + (n++) + '.json'); fs.writeFileSync(f, JSON.stringify(o)); return f; };
const run = (args, more) => spawnSync('node', [TOOL, ...args], { env: { ...env, ...more }, encoding: 'utf8' });
const put = (batch, file, o, ...rest) => run(['--batch=' + batch, file, frag(o), ...rest]);
const good = (r) => assert.strictEqual(r.status, 0, r.stderr);
const refused = (r, file, before, re) => { assert.strictEqual(r.status, 1); assert.match(r.stderr, re); assert.strictEqual(fs.readFileSync(p(file), 'utf8'), before); };

const tests = {
  async 'writers at the same time lose nothing'() {
    fs.writeFileSync(p('s.json'), JSON.stringify({ old: { title: 'x' } }, null, 2) + '\n');
    const W = 12; const EACH = 4;
    const codes = await Promise.all(Array.from({ length: W }, async (_, w) => {
      for (let i = 0; i < EACH; i++) {
        const c = await new Promise((ok) => spawn('node', [TOOL, '--batch=w' + w, 's.json', frag({ ['T' + w + '-' + i]: { title: 'å' + w } })], { env, stdio: 'ignore' }).on('close', ok));
        if (c) return c;
      }
      return 0;
    }));
    assert.deepStrictEqual(codes, Array(W).fill(0));
    assert.strictEqual(Object.keys(read('s.json')).length, W * EACH + 1);
    assert.deepStrictEqual(fs.readdirSync(T).filter((f) => f.endsWith('.tmp')), []);
  },
  'without the lock the same load does lose entries (the test can fail)'() {
    // two read-change-write steps that overlap, as two agents editing the file by hand do
    const a = { old: 1 }; const b = { old: 1 }; a.A = 1; b.B = 1;
    fs.writeFileSync(p('n.json'), JSON.stringify(a)); fs.writeFileSync(p('n.json'), JSON.stringify(b));
    assert.strictEqual('A' in read('n.json'), false);
  },
  'another batch\'s entry is refused and nothing of the fragment is written'() {
    fs.writeFileSync(p('r.json'), JSON.stringify({ a: { t: 1 } }, null, 1) + '\n');
    good(put('one', 'r.json', { b: { t: 1 } }));
    const before = fs.readFileSync(p('r.json'), 'utf8');
    refused(put('two', 'r.json', { new: { t: 5 }, b: { t: 2 } }), 'r.json', before, /REFUSED[\s\S]*b › t/);
    refused(put('two', 'r.json', { a: 'flat' }), 'r.json', before, /REFUSED/);
    good(put('one', 'r.json', { b: { t: 3 } }));            // its own entry: a fix round
    assert.strictEqual(read('r.json').b.t, 3);
    assert.strictEqual(run(['--batch=lead', 'r.json', frag({ b: { t: 4 } }), '--replace']).status, 1);
    good(run(['--batch=lead', 'r.json', frag({ b: { t: 4 } }), '--replace', '--why=test']));
    const after = fs.readFileSync(p('r.json'), 'utf8');
    refused(put('one', 'r.json', { b: { t: 9 } }), 'r.json', after, /someone changed it since/);
  },
  'a new language in an existing entry; the same value twice; dry run'() {
    fs.writeFileSync(p('l.json'), JSON.stringify({ art: { tap: { en: 'Tap' } } }, null, 2) + '\n');
    good(put('nl', 'l.json', { art: { tap: { nl: 'Tik' } } }));
    good(put('fr', 'l.json', { art: { tap: { nl: 'Tik', fr: 'Touche' } } }));
    good(put('da', 'l.json', { art: { tap: { da: 'Tryk' } } }, '--dry-run'));
    assert.deepStrictEqual(read('l.json').art.tap, { en: 'Tap', nl: 'Tik', fr: 'Touche' });
  },
  'lists: records by id, places by $after, a plain list is one value'() {
    fs.writeFileSync(p('o.json'), JSON.stringify({ points: [{ tp: '1:a', s: 1 }], order: ['x', 'y'], drop: ['q'] }, null, 1) + '\n');
    good(put('a', 'o.json', { points: [{ tp: '1:b', s: 1 }], order: { $after: 'x', $items: ['n1', 'n2'] } }));
    assert.deepStrictEqual(read('o.json').points.map((x) => x.tp), ['1:a', '1:b']);
    assert.deepStrictEqual(read('o.json').order, ['x', 'n1', 'n2', 'y']);
    good(put('a', 'o.json', { points: [{ tp: '1:b', s: 2 }] }));
    const before = fs.readFileSync(p('o.json'), 'utf8');
    refused(put('b', 'o.json', { points: [{ tp: '1:a', s: 9 }] }), 'o.json', before, /REFUSED/);
    refused(put('b', 'o.json', { order: { $after: 'nope', $items: ['z'] } }), 'o.json', before, /no item/);
    refused(put('b', 'o.json', { drop: ['r'] }), 'o.json', before, /REFUSED/);
  },
  'line ends stay; a file it cannot reproduce, a file outside and a wrong option are refused'() {
    fs.writeFileSync(p('c.json'), JSON.stringify({ a: { b: 1 } }, null, 2).replace(/\n/g, '\r\n') + '\r\n');
    good(put('a', 'c.json', { z: 1 }));
    assert.strictEqual(fs.readFileSync(p('c.json'), 'utf8'), '{\r\n  "a": {\r\n    "b": 1\r\n  },\r\n  "z": 1\r\n}\r\n');
    fs.writeFileSync(p('odd.json'), '{ "a":1,\n"b":  2 }\n');
    refused(put('a', 'odd.json', { z: 1 }), 'odd.json', '{ "a":1,\n"b":  2 }\n', /formatting would change/);
    assert.match(put('a', '../outside.json', { z: 1 }).stderr, /outside the repository/);
    assert.match(put('a', 'c.json', { z: 2 }, '--force').stderr, /unknown option/);
  },
  'the lock: a held one is waited for, a dead one needs --unlock, --exec passes it on'() {
    fs.writeFileSync(p('k.json'), '{\n  "a": 1\n}\n');
    const lock = path.join(LEDGER, '_shared.lock');
    const dead = spawnSync('node', ['-e', 'console.log(process.pid)'], { encoding: 'utf8' }).stdout.trim();
    fs.writeFileSync(lock, JSON.stringify({ token: 't', pid: process.pid, batch: 'test', at: 'now' }));
    const wait = { LCS_SHARED_WAIT_MS: '300' };
    assert.match(run(['--batch=a', 'k.json', frag({ b: 1 })], wait).stderr, /held by test .*running/);
    assert.strictEqual(run(['--unlock']).status, 1);
    fs.writeFileSync(lock, JSON.stringify({ token: 't', pid: Number(dead), batch: 'test', at: 'now' }));
    assert.match(run(['--batch=a', 'k.json', frag({ b: 1 })], wait).stderr, /GONE/);
    good(run(['--unlock']));
    good(run(['--batch=a', '--exec', '--', 'node', TOOL, '--batch=a', 'k.json', frag({ b: 1 })], wait));
    assert.strictEqual(run(['--batch=a', '--exec', '--', 'node', '-e', 'process.exit(3)']).status, 3);
    assert.strictEqual(read('k.json').b, 1);
    assert.strictEqual(fs.existsSync(lock), false);
  },
  'the real shared files come back byte for byte'() {
    const G = 'frontend/content/teaching-graph/'; const I = 'scripts/worksheet-gen/i18n/';
    const L = ['sv', 'fr', 'no', 'nl'];
    const files = [...L.map((l) => I + 'strings.' + l + '.json'), ...L.map((l) => I + 'skill-sentences.' + l + '.json'),
      ...L.map((l) => 'frontend/content/curricula/' + l + '/crosswalk-authored.json'), I + 'level-instructions.json', I + 'interactive-instructions.json',
      G + 'extra-points.json', G + 'type-additions.json', G + 'order.json', 'frontend/config/topics-taxonomy.json', 'scripts/worksheet-gen/data/art/colour-art.json'];
    const bad = [];
    for (const f of files) {
      if (!fs.existsSync(path.join(REPO, f))) { bad.push(f + ' is missing'); continue; }
      const raw = fs.readFileSync(path.join(REPO, f)); fs.writeFileSync(p('real.json'), raw);
      const r = put('real', 'real.json', { zzTest: 1 }, '--dry-run');
      if (r.status) bad.push(f + ': ' + r.stderr.trim());
    }
    assert.deepStrictEqual(bad, []);
  },
};

(async () => {
  let failed = 0;
  for (const [name, fn] of Object.entries(tests)) {
    try { await fn(); console.log('PASS ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n  ' + e.message.split('\n').slice(0, 12).join('\n  ')); }
  }
  fs.rmSync(T, { recursive: true, force: true });
  console.log(failed ? failed + ' failed' : 'all passed');
  process.exitCode = failed ? 1 : 0;
})();
