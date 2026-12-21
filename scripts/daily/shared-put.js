#!/usr/bin/env node
/**
 * Daily Teaching System: the only way a builder writes to a JSON file that other builders write to at the same time
 * (string tables, content graph, crosswalks, taxonomy, picture lists). Several agents build in one working tree; an
 * ordinary read-change-write loses the other builder's entries.
 *
 *   node scripts/daily/shared-put.js --batch=<name> <file> <fragment.json> [--dry-run]
 *   node scripts/daily/shared-put.js --batch=<name> --exec -- node <script> [args]     (an older script that writes
 *                                                          shared files itself: runs while this tool holds the lock)
 *   node scripts/daily/shared-put.js --unlock              (after a crash: removes the lock when its owner is gone)
 *
 * The fragment has the shape of the file and holds only the batch's own entries; it is merged in, down to the leaves:
 *   { "G2-420": { "title": "…", "instruction": "…" } }                 a new entry
 *   { "articles": { "tapChoice": { "nl": "…" } } }                     a new language inside an existing entry
 *   { "points": [ { "tp": "2:new", … } ] }                             lists: new items are added at the end
 *   { "subjects": { "math": { "2": { "$after": "2:old", "$items": ["2:new"] } } } }     lists: at a place
 * A value that is already there and differs is REFUSED unless this batch wrote it (fix rounds). Nothing is written when
 * any part is refused. What each batch wrote is kept in <stage-p>/ledger/<batch>.json. The lead alone may add
 * --replace --why="…" to change an entry of someone else.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const REPO = process.env.LCS_SHARED_ROOT || path.join(__dirname, '..', '..');
const LEDGER_DIR = process.env.LCS_SHARED_LEDGER || 'C:/Users/rkgen/lcs-stage-d/stage-p/ledger';
const LOCK = path.join(LEDGER_DIR, '_shared.lock');
const WAIT_MS = Number(process.env.LCS_SHARED_WAIT_MS || 120000);
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const hash = (v) => crypto.createHash('sha1').update(JSON.stringify(v)).digest('hex');
const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const keyOf = (v) => (isObj(v) ? v.tp || v.id || v.key || JSON.stringify(v) : JSON.stringify(v));
const fail = (msg) => { const e = new Error(msg); e.expected = true; throw e; };

function lockOwner() { try { return JSON.parse(fs.readFileSync(LOCK, 'utf8')); } catch (e) { return null; } }
function alive(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } }

/** Runs fn while holding the one lock of all shared files. A child of --exec already holds it through its parent. */
function withLock(batch, fn) {
  const held = lockOwner();
  if (process.env.LCS_SHARED_TOKEN && held && held.token === process.env.LCS_SHARED_TOKEN) return fn(held.token);
  fs.mkdirSync(LEDGER_DIR, { recursive: true });
  const token = crypto.randomUUID();
  const until = Date.now() + WAIT_MS;
  for (;;) {
    try { fs.writeFileSync(LOCK, JSON.stringify({ token, pid: process.pid, batch, at: new Date().toISOString() }), { flag: 'wx' }); break; } catch (e) {
      if (!['EEXIST', 'EPERM', 'EACCES', 'EBUSY'].includes(e.code)) throw e;
      if (Date.now() > until) {
        const o = lockOwner();
        fail('the lock is still held by ' + (o ? o.batch + ' (process ' + o.pid + (alive(o.pid) ? ', running' : ', GONE: run --unlock') + ', since ' + o.at + ')' : 'an unreadable lock file: ' + LOCK));
      }
      sleep(20 + Math.floor(Math.random() * 60));
    }
  }
  try { return fn(token); } finally { retry(() => fs.unlinkSync(LOCK)); }
}

/** Windows refuses a rename or delete for a moment while another program reads the file. */
function retry(fn) {
  for (let i = 0; ; i++) {
    try { return fn(); } catch (e) { if (i >= 50 || !['EPERM', 'EACCES', 'EBUSY'].includes(e.code)) throw e; sleep(40); }
  }
}
function writeWhole(file, text) {
  const tmp = file + '.' + process.pid + '.tmp';
  fs.writeFileSync(tmp, text);
  try { retry(() => fs.renameSync(tmp, file)); } catch (e) { fs.unlinkSync(tmp); throw e; }
}

/** The file's own indent, line ends and last line; refuses a file that would not come back the same. */
function readShared(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const json = JSON.parse(raw);
  const crlf = raw.includes('\r\n');
  const plain = raw.replace(/\r\n/g, '\n');
  for (const indent of [2, 1, 4, 0]) {
    for (const end of ['\n', '']) {
      if (JSON.stringify(json, null, indent) + end === plain) {
        return { json, text: (o) => { const t = JSON.stringify(o, null, indent) + end; return crlf ? t.replace(/\n/g, '\r\n') : t; } };
      }
    }
  }
  return fail(file + ': its formatting would change if this tool wrote it; nothing written');
}

function merge(target, frag, own, opts) {
  const report = { added: [], changed: [], same: 0, refused: [], wrote: {} };
  const name = (p) => p.join(' › ');
  const put = (node, k, v, p) => {
    const id = JSON.stringify(p);
    if (!Object.prototype.hasOwnProperty.call(node, k)) { node[k] = v; report.added.push(name(p)); report.wrote[id] = hash(v); return; }
    if (JSON.stringify(node[k]) === JSON.stringify(v)) { report.same++; return; }
    // own = this batch wrote it AND nobody has changed it since
    if (own[id] === hash(node[k]) || opts.replace) { node[k] = v; report.changed.push(name(p)); report.wrote[id] = hash(v); return; }
    report.refused.push(name(p) + (own[id] ? ' (this batch wrote it, but someone changed it since)' : ' (exists with another value)'));
  };
  const list = (arr, items, after, p) => {
    let at = arr.length;
    if (after !== undefined) {
      const i = arr.findIndex((x) => keyOf(x) === keyOf(after) || (isObj(x) && keyOf(x) === after));
      if (i < 0) { report.refused.push(name(p) + ' (no item ' + JSON.stringify(after) + ' to add after)'); return; }
      at = i + 1;
    }
    for (const it of items) {
      const k = keyOf(it); const q = [...p, k]; const id = JSON.stringify(q);
      const i = arr.findIndex((x) => keyOf(x) === k);
      if (i < 0) { arr.splice(at++, 0, it); report.added.push(name(q)); report.wrote[id] = hash(it); continue; }
      put(arr, i, it, q);
    }
  };
  const walk = (node, f, p) => {
    for (const [k, v] of Object.entries(f)) {
      const q = [...p, k];
      if (['__proto__', 'constructor', 'prototype'].includes(k)) { report.refused.push(name(q) + ' (not a data key)'); continue; }
      const cur = Object.prototype.hasOwnProperty.call(node, k) ? node[k] : undefined;
      if (Array.isArray(cur) && isObj(v) && Array.isArray(v.$items)) list(cur, v.$items, v.$after, q);
      else if (isObj(v) && ('$items' in v || '$after' in v)) report.refused.push(name(q) + ' (no list there)');
      else if (Array.isArray(cur) && Array.isArray(v) && opts.appendAt(q)) list(cur, v, undefined, q);
      else if (isObj(cur) && isObj(v)) walk(cur, v, q);
      else if (cur === undefined && isObj(v) && Object.keys(v).length) { node[k] = {}; walk(node[k], v, q); } else put(node, k, v, q);
    }
  };
  walk(target, frag, []);
  return report;
}

function main() {
  const argv = process.argv.slice(2);
  const cut = argv.indexOf('--');
  const own = cut < 0 ? argv : argv.slice(0, cut);
  const flag = (n) => own.includes('--' + n);
  const val = (n) => (own.find((a) => a.startsWith('--' + n + '=')) || '').slice(n.length + 3);
  const known = /^--(batch=.+|why=.+|exec|unlock|dry-run|replace)$/;
  const odd = own.filter((a) => a.startsWith('--') && !known.test(a));
  if (odd.length) fail('unknown option ' + odd.join(' '));

  if (flag('unlock')) {
    if (!fs.existsSync(LOCK)) { console.log('no lock'); return 0; }
    const o = lockOwner();
    if (o && alive(o.pid)) fail('the lock belongs to ' + o.batch + ', process ' + o.pid + ', which is still running');
    fs.unlinkSync(LOCK); console.log('removed the lock of ' + (o ? o.batch : 'an unreadable owner')); return 0;
  }
  const batch = val('batch');
  if (!/^[a-z0-9][a-z0-9-]*$/.test(batch)) fail('--batch=<name> is needed (small letters, digits, hyphens)');
  if (flag('exec')) {
    const cmd = cut < 0 ? [] : argv.slice(cut + 1);
    if (!cmd.length) fail('--exec needs -- <command>');
    return withLock(batch, (token) => {
      const r = spawnSync(cmd[0], cmd.slice(1), { stdio: 'inherit', env: { ...process.env, LCS_SHARED_TOKEN: token } });
      if (r.error) throw r.error;
      return r.status === null ? 1 : r.status;
    });
  }
  const files = own.filter((a) => !a.startsWith('--'));
  if (files.length !== 2) fail('usage: shared-put.js --batch=<name> <file> <fragment.json>');
  if (flag('replace') && !val('why')) fail('--replace needs --why="…" (the lead only)');
  const target = path.resolve(REPO, files[0]);
  const rel = path.relative(REPO, target).replace(/\\/g, '/');
  if (rel.startsWith('..') || path.isAbsolute(rel)) fail(files[0] + ' is outside the repository');
  const frag = JSON.parse(fs.readFileSync(files[1], 'utf8'));
  if (!isObj(frag) || !Object.keys(frag).length) fail('the fragment must be an object with entries');

  return withLock(batch, () => {
    const ledgerFile = path.join(LEDGER_DIR, batch + '.json');
    const ledger = fs.existsSync(ledgerFile) ? JSON.parse(fs.readFileSync(ledgerFile, 'utf8')) : { batch, files: {}, replaced: [] };
    const shared = readShared(target);
    // only a list of records with an id (points: tp) grows by plain listing; any other list is one value
    const appendAt = (p) => { let v = shared.json; for (const k of p) v = v[k]; return v.length > 0 && v.every((x) => isObj(x) && (x.tp || x.id || x.key)); };
    const r = merge(shared.json, frag, ledger.files[rel] || {}, { replace: flag('replace'), appendAt });
    if (r.refused.length) {
      fail(rel + ': REFUSED, nothing written\n' + r.refused.slice(0, 20).map((x) => '  ' + x).join('\n') + (r.refused.length > 20 ? '\n  … ' + (r.refused.length - 20) + ' more' : ''));
    }
    const line = rel + ': ' + r.added.length + ' added, ' + r.changed.length + ' changed, ' + r.same + ' already the same';
    if (flag('dry-run')) { console.log(line + ' (dry run, nothing written)'); return 0; }
    if (r.added.length + r.changed.length) {
      // the ledger first: a crash between the two leaves a claim without an entry, never an entry nobody owns
      ledger.files[rel] = { ...(ledger.files[rel] || {}), ...r.wrote };
      if (flag('replace') && r.changed.length) ledger.replaced.push({ file: rel, why: val('why'), at: new Date().toISOString(), entries: r.changed });
      writeWhole(ledgerFile, JSON.stringify(ledger, null, 1) + '\n');
      writeWhole(target, shared.text(shared.json));
    }
    console.log(line);
    return 0;
  });
}

try { process.exitCode = main(); } catch (e) { console.error(e.expected ? e.message : e.stack); process.exitCode = 1; }
