'use strict';
/*
 * screen-pictures.js (2026-12-23): the redrawn pictures of the on-screen checks.
 *   node scripts/assessments/screen-pictures.js [--root=<repo with out/check-screens>] [--registry=<colour-art.json>] [--loc=fr,no] [--write]
 *     every form in out/check-screens: a library address (/makers-assets/themes-512/…) of a picture that was redrawn becomes the
 *     address of the redrawing (/makers-assets/overlay-512/<sha>/…); prints the counts, writes only with --write
 *   … --pack=<folder>   copies every overlay drawing the forms name into <folder>/overlay-512/… (to be sent to makers-assets)
 */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const arg = (n, d) => { const a = process.argv.find((x) => x.startsWith('--' + n + '=')); return a ? a.slice(n.length + 3) : d; };
const REPO = path.join(__dirname, '..', '..');
const ROOT = path.join(arg('root', REPO), 'out', 'check-screens');
const OVER = path.join(REPO, 'scripts', 'worksheet-gen', 'cache', 'overlay', 'themes-512');
const reg = JSON.parse(fs.readFileSync(arg('registry', path.join(REPO, 'scripts', 'worksheet-gen', 'data', 'art', 'colour-art.json')), 'utf8'));
const known = new Set();   // the sha1 of every accepted 512 render
(function walk(o) { if (o && typeof o === 'object') { if (o.render && o.render['512']) known.add(String(o.render['512'])); for (const v of Object.values(o)) walk(v); } })(reg);
const sha = new Map();
const shaOf = (rest) => {
  if (!sha.has(rest)) { const f = path.join(OVER, rest); sha.set(rest, fs.existsSync(f) ? crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex') : null); }
  return sha.get(rest);
};
const locs = arg('loc') ? arg('loc').split(',') : fs.readdirSync(ROOT);
const need = new Set(); let forms = 0, changed = 0, refs = 0, notAccepted = new Set();
for (const l of locs) for (const u of fs.readdirSync(path.join(ROOT, l))) {
  const d = path.join(ROOT, l, u); if (!fs.statSync(d).isDirectory()) continue;
  for (const f of fs.readdirSync(d).filter((x) => x.endsWith('.json'))) {
    const p = path.join(d, f), t = fs.readFileSync(p, 'utf8'); forms++;
    const n = t.replace(/\/makers-assets\/themes-512\/([^"'\\)]+?@3x\.webp)/g, (m, rest) => {
      const r = decodeURIComponent(rest), s = shaOf(r); if (!s) return m;
      if (!known.has(s)) { notAccepted.add(r); return m; }
      refs++; return '/makers-assets/overlay-512/' + s.slice(0, 12) + '/' + rest;
    });
    for (const m of n.matchAll(/\/makers-assets\/overlay-512\/([0-9a-f]{12})\/([^"'\\)]+?@3x\.webp)/g)) need.add(m[1] + '|' + decodeURIComponent(m[2]));
    if (n !== t) { changed++; if (process.argv.includes('--write')) fs.writeFileSync(p, n); }
  }
}
console.log(`${forms} forms; ${changed} with a redrawn picture, ${refs} addresses${process.argv.includes('--write') ? ' written' : ''}; ${need.size} drawings needed; not accepted, left as they are: ${notAccepted.size}`);
if (notAccepted.size) console.log('  ' + [...notAccepted].slice(0, 20).join(' · '));
const out = arg('pack');
if (out) { let n = 0; for (const k of need) { const [s, r] = k.split('|'); if (String(shaOf(r)).slice(0, 12) !== s) { console.error('the drawing changed since the form was built: ' + r); process.exitCode = 1; continue; } const to = path.join(out, 'overlay-512', s, r); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(path.join(OVER, r), to); n++; } console.log(n + ' files in ' + out); }
