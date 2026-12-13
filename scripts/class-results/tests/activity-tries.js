#!/usr/bin/env node
/**
 * Every live activity gives marks in class results (PART-9-DESIGN §11), read from its code:
 *
 *   node scripts/class-results/tests/activity-tries.js            the check
 *   node scripts/class-results/tests/activity-tries.js --poison   five planted faults, each must be caught
 *
 * The live activities = every row of the manifests the site reads (MANIFEST_FILES in frontend/lib/activities.ts); an
 * activity's code = every script its page (`mini tools/<tool>.html`) loads, except the shell and the picture loader.
 * Each activity must be ONE of:
 *   shell-judged — it never presses the shell's Check itself and never hides it until it has judged the task solved,
 *                  so every Check is the child's own press and the shell judges it; it must NOT also say task:try
 *                  (class mode would count a wrong try twice);
 *   follows the contract — it judges its tries itself and says each one: api.track('task:try', { ok: false }) and
 *                  api.track('task:try', { ok: true }) both appear in its code, and every place where it presses the
 *                  shell's Check is preceded (within the same few lines) by its try report — `_tries()` or a
 *                  task:try call — so the right try is said BEFORE the press. An activity with the _tries hook must
 *                  call it first thing in its _paint.
 * Anything else gives "Finished" with no number for every child, and fails this check.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const MT = path.join(REPO, 'mini tools');
const POISON = process.argv.includes('--poison');

const PRESS = /document\.querySelector\((['"])\.lcs-activity-check\1\)[\s\S]{0,240}?\.click\(\)/g;
const HIDE = /\.lcs-activity-check\s*\{[^}]*display\s*:\s*none/;
const SAYS_WRONG = /\.track\(\s*(['"])task:try\1\s*,\s*\{\s*ok\s*:\s*false\s*\}\s*\)/;
const SAYS_RIGHT = /\.track\(\s*(['"])task:try\1\s*,\s*\{\s*ok\s*:\s*true\s*\}\s*\)/;
const SAYS_ANY = /(['"])task:try\1/;
const REPORT_BEFORE = /_tries\(\)|(['"])task:try\1/;

/** { tool: { scripts: [name], files: { name: text } } } for every live activity */
function liveActivities() {
  const src = fs.readFileSync(path.join(REPO, 'frontend', 'lib', 'activities.ts'), 'utf8');
  const a = src.indexOf('const MANIFEST_FILES = [');
  if (a < 0) throw new Error('MANIFEST_FILES is gone from frontend/lib/activities.ts');
  const manifests = [...src.slice(a, src.indexOf('];', a)).matchAll(/'([^']+\.json)'/g)].map((m) => m[1]);
  const out = {};
  for (const f of manifests) {
    const p = path.join(MT, f);
    if (!fs.existsSync(p)) continue;   // listed but not on disk: the site serves nothing from it either
    for (const r of JSON.parse(fs.readFileSync(p, 'utf8'))) {
      if (out[r.tool]) continue;
      const html = fs.readFileSync(path.join(MT, r.tool + '.html'), 'utf8');
      const scripts = [...html.matchAll(/<script[^>]*src="\/mini-tools\/([^"?]+)/g)].map((m) => m[1]).filter((s) => !/^lcs-(shell|pictures)\.js$/.test(s));
      const files = {};
      for (const s of scripts) files[s] = fs.readFileSync(path.join(MT, s), 'utf8');
      files[r.tool + '.html'] = html;
      out[r.tool] = { files };
    }
  }
  return out;
}

/** the faults of one activity ([] = it gives marks) */
function faultsOf(tool, files) {
  const all = Object.values(files).join('\n');
  const presses = [];
  for (const [name, text] of Object.entries(files)) for (const m of text.matchAll(PRESS)) presses.push({ name, text, at: m.index });
  const hides = HIDE.test(all);
  if (!presses.length && !hides) return SAYS_ANY.test(all) ? [tool + ': the shell judges its Checks, yet it also says task:try (a wrong try would count twice)'] : [];
  const out = [];
  if (!SAYS_WRONG.test(all)) out.push(tool + ': judges its own tries but never says a wrong one (api.track(\'task:try\', { ok: false }))');
  if (!SAYS_RIGHT.test(all)) out.push(tool + ': judges its own tries but never says the right one (api.track(\'task:try\', { ok: true }))');
  for (const p of presses) {
    const before = p.text.slice(Math.max(0, p.at - 700), p.at);
    if (!REPORT_BEFORE.test(before)) out.push(tool + ': ' + p.name + ' presses the shell\'s Check (line ' + (p.text.slice(0, p.at).split('\n').length) + ') without saying the try first');
  }
  for (const [name, text] of Object.entries(files)) {
    if (!/\b_tries\s*:\s*function/.test(text)) continue;
    if (!/\b_paint\s*:\s*function\s*\([^)]*\)\s*\{\s*this\._tries\(\);/.test(text)) out.push(tool + ': ' + name + ' has the _tries hook but its _paint does not call it first');
  }
  return out;
}

function run(acts) {
  const counts = { shell: 0, contract: 0 }, faults = [];
  for (const [tool, a] of Object.entries(acts)) {
    const f = faultsOf(tool, a.files);
    faults.push(...f);
    const all = Object.values(a.files).join('\n');
    if (!f.length) { if (PRESS.test(all) || HIDE.test(all)) counts.contract++; else counts.shell++; }
    PRESS.lastIndex = 0;
  }
  return { counts, faults, total: Object.keys(acts).length };
}

const acts = liveActivities();
if (!POISON) {
  const r = run(acts);
  for (const f of r.faults) console.log('FAIL  ' + f);
  console.log(`activity-tries: ${r.total} live activities — ${r.counts.shell} shell-judged, ${r.counts.contract} follow the contract, ${r.total - r.counts.shell - r.counts.contract} give "Finished" only` + (r.faults.length ? ` · ${r.faults.length} faults` : ' · every activity gives marks'));
  process.exit(r.faults.length ? 1 : 0);
}

/* --poison: five planted faults, in memory only (the files on disk are never touched) */
const clone = () => JSON.parse(JSON.stringify(acts));
const pickBy = (pred) => Object.keys(acts).find((t) => pred(acts[t].files));
const own = (t) => t + '.js' in acts[t].files ? t + '.js' : Object.keys(acts[t].files).find((n) => /-activity\.js$/.test(n));
const hook = pickBy((fs_) => Object.values(fs_).some((x) => /_tries\s*:\s*function/.test(x)));
const resolve = pickBy((fs_) => Object.values(fs_).some((x) => /_resolve\s*:\s*function/.test(x) && /task:try/.test(x)));
const shell = pickBy((fs_) => { const all = Object.values(fs_).join('\n'); PRESS.lastIndex = 0; const p = PRESS.test(all); PRESS.lastIndex = 0; return !p && !HIDE.test(all); });
const plants = [
  ['the wrong try is never said (a hook activity)', hook, (s) => s.replace(/api\.track\('task:try', \{ ok: false \}\);/g, '')],
  ['the right try is never said (a _resolve activity)', resolve, (s) => s.replace(/\.track\('task:try', \{ ok: true \}\);/g, '.track(\'solved\');')],
  ['the Check is pressed before the try is said', hook, (s) => s.replace(/(this|self)\._tries\(\); ((?:this|self)\._(?:\w+ = (?:this|self)\.)?later\()/g, '$2')],
  ['_paint no longer says the tries', hook, (s) => s.replace(/(_paint\s*:\s*function\s*\([^)]*\)\s*\{) this\._tries\(\);/, '$1')],
  ['a shell-judged activity also says task:try', shell, (s) => s + "\n;(function () { var x = { api: { track: function () {} } }; x.api.track('task:try', { ok: false }); })();\n"],
];
let caught = 0;
for (const [name, tool, mutate] of plants) {
  if (!tool) { console.log('FAIL  no activity to plant "' + name + '" in'); continue; }
  const c = clone(), file = own(tool), before = c[tool].files[file];
  c[tool].files[file] = mutate(before);
  if (c[tool].files[file] === before) { console.log('FAIL  the plant "' + name + '" changed nothing in ' + file); continue; }
  const r = run(c);
  const hit = r.faults.some((f) => f.startsWith(tool + ':'));
  console.log((hit ? 'ok    caught: ' : 'FAIL  NOT caught: ') + name + ' (' + tool + ')');
  if (hit) caught++;
}
console.log(caught === plants.length ? 'poison caught' : 'the poison did NOT fail the run');
process.exit(caught === plants.length ? 0 : 1);
