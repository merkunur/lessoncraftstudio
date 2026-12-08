#!/usr/bin/env node
/**
 * colour-art.js — the redrawn and new library drawings of round 10 (2026-12-06; design: livefix-1130/r10/INTEGRATION.md,
 * reader: lib/colour-art.js). The protected image library (cache/themes, cache/themes-512, cache/manifest.json, the server's
 * /var/www/lcs-media/image-library) is never written.
 *
 *   node scripts/worksheet-gen/tools/colour-art.js source [--from=<r10 dir>] [--queue=Y,Z]
 *        copies each accepted drawing <from>/art/<theme>__<noun>.svg to art-src/colour/<theme>/<noun>.svg, or to
 *        art-src/bw/<theme>/<noun>.svg when the theme is black-and-white (a name ending in " bw" or " bw <n>": line art),
 *        and lists it in docs/makers/art-accepted-<set>.json { files: { "<theme>/<noun>": { kind, vocabKey, row, accepted } } }.
 *        A drawing is accepted when its file name is the `drawing` path of a row of r10/drawings-needed-10b.json or
 *        r10/new-drawings-10b.json (never a guess; a removed row is skipped); --queue=Y also takes r10/art/QUEUE-Y.json's rows
 *        (redraws). A locked drawing is never overwritten. Then lock: tools/art-guard.js --set=colour --lock, --set=bw --lock.
 *   node scripts/worksheet-gen/tools/colour-art.js install [--only=<theme>/<noun>,…]
 *        renders every LOCKED drawing (SHA-1 checked against docs/makers/art-lock-<set>.json) into the overlay:
 *          cache/overlay/themes/<theme>/<file>      1536 px, transparent, FRAMED LIKE THE LIBRARY: the drawing's ink box
 *                                                   (alpha > 24) is scaled so its longer side is the median longer side of
 *                                                   ~20 library drawings of the same theme (else of the same kind: colour /
 *                                                   black-and-white), and centred — measured, not assumed
 *          cache/overlay/themes-512/<theme>/<file>  512 px (image-cache/derive.js settings)
 *        <file> = the library's own file name of the noun (cache/manifest.json files[0]; a new noun: <noun>@3x.webp), so the
 *        makers' relative path is the same. It measures on the overlay render what the library's derived stores measure
 *        (tools/build-art-extents.js extent, tools/build-picture-masks.js masks — colour themes, tools/hm-ink-boxes.js ink
 *        box) and writes data/art/colour-art.json; `review` and `since` of an entry already there are kept (the native read
 *        fills `review`; never written here). A stale overlay silhouette is removed (image-cache/silhouette.js cuts it again
 *        from the overlay render).
 *   node scripts/worksheet-gen/tools/colour-art.js source --page=<dir> --theme=<name> --row="<what the drawings are for>"
 *        (2026-12-08) PAGE DRAWINGS: drawings a page type draws by name (the German Sachunterricht pages, art batch A), never a
 *        library picture. Copies every <dir>/<theme>__<noun>.svg to art-src/colour/<theme>/<noun>.svg and lists it as accepted
 *        { kind: "new", vocabKey: null, page: true, row, accepted }. <theme> must NOT be a library theme (so no word-based
 *        maker, no picture rule and no theme listing can ever offer the drawing: image-cache/resolve.js only ever adds
 *        overlay nouns to themes the library has). install renders them like the others (framed on the colour themes'
 *        median) with `page: true` in their colour-art.json entry; a page reaches one only through lib/colour-art.js
 *        pageArtUri(theme, noun).
 *   node scripts/worksheet-gen/tools/colour-art.js status
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const WG = path.join(__dirname, '..');
const REPO = path.join(WG, '..', '..');
const CACHE = path.join(WG, 'cache');
const OVERLAY = path.join(CACHE, 'overlay');
const DATA = path.join(WG, 'data', 'art', 'colour-art.json');
const SETS = ['colour', 'bw'];
const LOCK = (set) => path.join(REPO, 'docs', 'makers', `art-lock-${set}.json`);
const ACCEPTED = (set) => path.join(REPO, 'docs', 'makers', `art-accepted-${set}.json`);
const SRC = (set) => path.join(WG, 'art-src', set);
const arg = (k) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : null; };
const sha1 = (b) => crypto.createHash('sha1').update(b).digest('hex');
const sha1f = (f) => sha1(fs.readFileSync(f));
const readJson = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);
const isBw = (theme) => /\sbw(\s+\d+)?$/i.test(String(theme));
const today = () => new Date().toISOString().slice(0, 10);
const rawManifest = () => JSON.parse(fs.readFileSync(path.join(CACHE, 'manifest.json'), 'utf8'));

// ── source ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
function source() {
  if (arg('page')) return sourcePage();
  const from = arg('from') || 'C:/Users/rkgen/lcs-stage-d/stage-f/livefix-1130/r10';
  const R = require('../image-cache/resolve.js');
  const raw = rawManifest().themes;
  const rows = [];
  for (const f of ['drawings-needed-10b.json', 'new-drawings-10b.json']) {
    const p = path.join(from, f);
    if (!fs.existsSync(p)) throw new Error('rows not found: ' + p);
    for (const r of JSON.parse(fs.readFileSync(p, 'utf8')).rows) rows.push({ src: f, ...r });
  }
  for (const q of String(arg('queue') || '').split(',').map((x) => x.trim()).filter(Boolean)) {
    const p = path.join(from, 'art', `QUEUE-${q}.json`);
    if (!fs.existsSync(p)) throw new Error('queue not found: ' + p);
    for (const r of JSON.parse(fs.readFileSync(p, 'utf8')).rows) rows.push({ src: `QUEUE-${q}.json`, kind: 'redraw', ...r });
  }
  const byDrawing = new Map();
  for (const r of rows) { if (!r.drawing) continue; if (!byDrawing.has(r.drawing)) byDrawing.set(r.drawing, []); byDrawing.get(r.drawing).push(r); }
  const artDir = path.join(from, 'art');
  const files = fs.readdirSync(artDir).filter((f) => f.endsWith('.svg') && f.includes('__')).sort();
  const acc = Object.fromEntries(SETS.map((s) => [s, readJson(ACCEPTED(s), { files: {} })]));
  const locks = Object.fromEntries(SETS.map((s) => [s, readJson(LOCK(s), { files: {} })]));
  const tally = { copied: 0, same: 0, lockedChanged: [], notAccepted: [], removed: [], bad: [] };
  for (const f of files) {
    const key = f.slice(0, -4).replace('__', '/');
    const rs = (byDrawing.get(key) || []).filter((r) => !r.removed);
    if (!rs.length) { ((byDrawing.get(key) || []).length ? tally.removed : tally.notAccepted).push(key); continue; }
    const kinds = new Set(rs.map((r) => r.kind));
    if (kinds.size !== 1) { tally.bad.push(key + ': rows disagree on redraw / new'); continue; }
    const kind = rs[0].kind;
    const j = key.indexOf('/'), theme = key.slice(0, j), noun = key.slice(j + 1);
    const inLib = !!(raw[theme] && raw[theme].nouns[noun]);
    if (!raw[theme]) { tally.bad.push(key + ': no such library theme'); continue; }
    if (kind === 'redraw' && !inLib) { tally.bad.push(key + ': a redraw of a drawing the library does not have'); continue; }
    if (kind === 'new' && inLib) { tally.bad.push(key + ': a new drawing whose noun the library already has'); continue; }
    let vocabKey = kind === 'redraw' ? raw[theme].nouns[noun].vocabKey : rs[0].vocabKey;
    if (kind === 'redraw' && R.RENAMED_PICTURES[theme] && R.RENAMED_PICTURES[theme][noun]) vocabKey = R.RENAMED_PICTURES[theme][noun];
    if (!vocabKey) { tally.bad.push(key + ': no vocabulary key'); continue; }
    const set = isBw(theme) ? 'bw' : 'colour';
    const dst = path.join(SRC(set), theme, noun + '.svg');
    const buf = fs.readFileSync(path.join(artDir, f));
    if (fs.existsSync(dst)) {
      if (sha1f(dst) === sha1(buf)) tally.same++;
      else if (locks[set].files[key]) { tally.lockedChanged.push(key); continue; }
      else { fs.chmodSync(dst, 0o644); fs.writeFileSync(dst, buf); tally.copied++; }
    } else { fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.writeFileSync(dst, buf); tally.copied++; }
    const prev = acc[set].files[key] || {};
    acc[set].files[key] = { kind, vocabKey, row: rs.map((r) => (r.n != null ? '#' + r.n : '') + ' ' + r.src).join(', ').trim(), accepted: prev.accepted || today() };
  }
  for (const s of SETS) {
    const sorted = Object.fromEntries(Object.entries(acc[s].files).sort(([a], [b]) => a.localeCompare(b)));
    fs.writeFileSync(ACCEPTED(s), JSON.stringify({ note: `The ${s} overlay drawings the owner accepted (round 10; tools/colour-art.js source): the redrawn and new library pictures, by library key "<theme>/<noun>". Lock them with tools/art-guard.js --set=${s} --lock.`, set: s, count: Object.keys(sorted).length, files: sorted }, null, 1) + '\n');
  }
  console.log(`source: ${tally.copied} copied, ${tally.same} already there; accepted colour ${Object.keys(acc.colour.files).length}, bw ${Object.keys(acc.bw.files).length}`);
  if (tally.notAccepted.length) console.log(`  not on any row (not accepted, left in r10/art): ${tally.notAccepted.join(', ')}`);
  if (tally.removed.length) console.log(`  on a REMOVED row only (skipped): ${tally.removed.join(', ')}`);
  if (tally.lockedChanged.length) console.log(`  CHANGED but locked (left as locked; --unlock first if deliberate): ${tally.lockedChanged.join(', ')}`);
  if (tally.bad.length) { console.log('  REFUSED:\n    ' + tally.bad.join('\n    ')); process.exitCode = 1; }
}

/** source --page=<dir> --theme=<name> --row=<note>: page drawings (never library pictures; see the head of this file) */
function sourcePage() {
  const dir = arg('page'), theme = arg('theme'), row = arg('row');
  if (!theme || !row) throw new Error('source --page needs --theme=<name> and --row="<what the drawings are for>"');
  if (!/^[a-z0-9-]+$/.test(theme)) throw new Error('a page-drawing theme is lower case letters, digits and hyphens: ' + theme);
  const raw = rawManifest().themes;
  if (Object.keys(raw).some((t) => t.toLowerCase() === theme)) throw new Error(theme + ' is a library theme: page drawings never join one');
  if (isBw(theme)) throw new Error('page drawings are colour drawings');
  const files = fs.readdirSync(dir).filter((f) => f.startsWith(theme + '__') && f.endsWith('.svg')).sort();
  if (!files.length) throw new Error('no ' + theme + '__<noun>.svg in ' + dir);
  const acc = readJson(ACCEPTED('colour'), { files: {} }), lock = readJson(LOCK('colour'), { files: {} });
  const t = { copied: 0, same: 0, locked: [], bad: [] };
  for (const f of files) {
    const noun = f.slice(theme.length + 2, -4), key = theme + '/' + noun;
    if (!/^[a-z0-9-]+$/.test(noun)) { t.bad.push(key + ': a noun is lower case letters, digits and hyphens'); continue; }
    const prev = acc.files[key];
    if (prev && !prev.page) { t.bad.push(key + ': accepted already as a library drawing'); continue; }
    const dst = path.join(SRC('colour'), theme, noun + '.svg'), buf = fs.readFileSync(path.join(dir, f));
    if (fs.existsSync(dst)) {
      if (sha1f(dst) === sha1(buf)) t.same++;
      else if (lock.files[key]) { t.locked.push(key); continue; }
      else { fs.chmodSync(dst, 0o644); fs.writeFileSync(dst, buf); t.copied++; }
    } else { fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.writeFileSync(dst, buf); t.copied++; }
    acc.files[key] = { kind: 'new', vocabKey: null, page: true, row, accepted: (prev && prev.accepted) || today() };
  }
  const sorted = Object.fromEntries(Object.entries(acc.files).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(ACCEPTED('colour'), JSON.stringify(Object.assign({}, acc, { count: Object.keys(sorted).length, files: sorted }), null, 1) + '\n');
  console.log(`source --page: ${t.copied} copied, ${t.same} already there; ${theme}: ${files.length} page drawings accepted; colour accepted ${Object.keys(sorted).length}`);
  if (t.locked.length) console.log('  CHANGED but locked (left as locked): ' + t.locked.join(', '));
  if (t.bad.length) { console.log('  REFUSED:\n    ' + t.bad.join('\n    ')); process.exitCode = 1; }
}

// ── install ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const sharp = () => require('sharp');
const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };
/** the alpha > 24 bounding box of raw RGBA pixels (tools/hm-ink-boxes.js), or null */
function inkBox(data, W, H) {
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (data[(y * W + x) * 4 + 3] > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return x1 < 0 ? null : { x0, y0, x1, y1 };
}
const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null; };
/** the library's frame for a theme: the median longer ink side (fraction of the square) of up to 20 library drawings */
const _frame = new Map();
async function frameOf(theme, raw, overlayKeys, tag) {
  const ck = theme + '|' + (tag || '');
  if (_frame.has(ck)) return _frame.get(ck);
  const pick = (t) => Object.keys(raw[t].nouns).sort().filter((n) => !overlayKeys.has(t + '/' + n) && !raw[t].nouns[n].fl).map((n) => [t, n]);
  let sample = raw[theme] ? pick(theme).slice(0, 20) : [];   // (a page drawing's theme is no library theme: the colour themes' median)
  let scope = 'theme';
  if (sample.length < 12) {
    scope = isBw(theme) ? 'black-and-white themes' : 'colour themes';
    const kin = Object.keys(raw).filter((t) => t !== theme && isBw(t) === isBw(theme)).sort();
    for (const t of kin) { for (const x of pick(t).slice(0, 2)) if (sample.length < 20) sample.push(x); if (sample.length >= 20) break; }
  }
  const longs = [], cxs = [], cys = [];
  for (const [t, n] of sample) {
    const f = path.join(CACHE, 'themes', t, raw[t].nouns[n].files[0]);
    if (!fs.existsSync(f)) continue;
    const { data, info } = await sharp()(f).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const b = inkBox(data, info.width, info.height);
    if (!b) continue;
    longs.push(Math.max(b.x1 - b.x0 + 1, b.y1 - b.y0 + 1) / Math.max(info.width, info.height));
    cxs.push((b.x0 + b.x1 + 1) / 2 / info.width); cys.push((b.y0 + b.y1 + 1) / 2 / info.height);
  }
  if (longs.length < 5) throw new Error(`frame: too few library drawings measured for ${theme} (${longs.length})`);
  const fr = { long: median(longs), cx: median(cxs), cy: median(cys), n: longs.length, scope };
  _frame.set(ck, fr);
  return fr;
}
const svgAt = (svg, px) => sharp()(svg, { density: 72 * px / 600 }).resize(px, px, { fit: 'contain', background: CLEAR });
/** the 1536 px framed render of an SVG (PNG buffer) */
async function render3x(svg, fr) {
  const R0 = 2048;
  const { data, info } = await svgAt(svg, R0).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const b = inkBox(data, info.width, info.height);
  if (!b) throw new Error('the drawing has no ink');
  const coreLong = Math.max(b.x1 - b.x0 + 1, b.y1 - b.y0 + 1);
  const k = (fr.long * 1536) / coreLong;
  const S2 = Math.max(16, Math.round(R0 * k));
  const big = await svgAt(svg, S2).png().toBuffer();
  const cx = ((b.x0 + b.x1 + 1) / 2) * (S2 / R0), cy = ((b.y0 + b.y1 + 1) / 2) * (S2 / R0);
  const left = Math.round(cx - fr.cx * 1536), top = Math.round(cy - fr.cy * 1536);
  // (two steps: sharp runs extract before extend inside one pipeline)
  const padded = await sharp()(big).extend({ top: 1536, bottom: 1536, left: 1536, right: 1536, background: CLEAR }).png().toBuffer();
  return sharp()(padded).extract({ left: left + 1536, top: top + 1536, width: 1536, height: 1536 }).png().toBuffer();
}
const hex = (bits) => { let s = ''; for (let i = 0; i < bits.length; i += 4) s += ((bits[i] << 3) | (bits[i + 1] << 2) | (bits[i + 2] << 1) | bits[i + 3]).toString(16); return s; };
/** what the library's derived stores measure, on the overlay 3x file (the tools' exact chains) */
async function measure(f, bw) {
  const platform = require('../lib/platform/index.js');
  const e = await platform.picture.extent(f);   // tools/build-art-extents.js (image-cache/silhouette.js artExtent)
  let masks = null;
  if (!bw) {   // tools/build-picture-masks.js: colour themes only
    const a = await sharp()(f).ensureAlpha().extractChannel(3).resize(24, 24, { fit: 'contain', background: { r: 0, g: 0, b: 0 } }).raw().toBuffer();
    const { data, info } = await sharp()(f).ensureAlpha().extractChannel(3).raw().toBuffer({ resolveWithObject: true });
    const i = await sharp()(data, { raw: { width: info.width, height: info.height, channels: 1 } }).trim({ background: '#000000', threshold: 8 }).resize(24, 24, { fit: 'fill' }).extractChannel(0).raw().toBuffer();
    masks = { a: hex(Array.from(a, (x) => (x > 64 ? 1 : 0))), i: hex(Array.from(i, (x) => (x > 64 ? 1 : 0))) };
  }
  // tools/hm-ink-boxes.js
  const { data, info } = await sharp()(f).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, b = inkBox(data, W, H);
  const band = Math.max(1, Math.round((b.y1 - b.y0) * 0.03)); let fs0 = W, fs1 = -1;
  for (let y = b.y1 - band; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) if (data[(y * W + x) * 4 + 3] > 24) { if (x < fs0) fs0 = x; if (x > fs1) fs1 = x; }
  const r = (v) => Math.round(v * 1000) / 1000;
  const ink = { l: r(b.x0 / W), t: r(b.y0 / H), w: r((b.x1 - b.x0 + 1) / W), h: r((b.y1 - b.y0 + 1) / H), foot: r(((fs0 + fs1) / 2) / W) };
  // transparent corners: the overlay needs no cleared background (image-cache/clear-background.js)
  const corner = [[0, 0], [W - 1, 0], [0, H - 1], [W - 1, H - 1]].every(([x, y]) => data[(y * W + x) * 4 + 3] === 0);
  return { extent: [e.widthFrac, e.leftFrac, e.heightFrac, e.topFrac], masks, ink, corner };
}

async function install() {
  const R = require('../image-cache/resolve.js');
  const raw = rawManifest().themes;
  const only = arg('only') ? new Set(arg('only').split(',').map((x) => x.trim().toLowerCase())) : null;
  const old = readJson(DATA, { entries: {} });
  const entries = { ...(old.entries || {}) };
  const all = [];
  for (const set of SETS) {
    const lock = readJson(LOCK(set), { files: {}, meta: {} });
    for (const [key, want] of Object.entries(lock.files)) all.push({ set, key, want, meta: (lock.meta || {})[key] || {} });
  }
  if (!all.length) throw new Error('no locked drawings: tools/colour-art.js source, then tools/art-guard.js --set=colour|bw --lock');
  const overlayKeys = new Set(all.map((x) => x.key));
  const oldKeys = new Set(Object.keys(old.entries || {}));
  const retired = R.RETIRED_PICTURES, wrong = R.WRONG_PICTURES;
  let done = 0; const faults = [];
  for (const { set, key, want, meta } of all) {
    if (only && !only.has(key.toLowerCase())) continue;
    const j = key.indexOf('/'), theme = key.slice(0, j), noun = key.slice(j + 1);
    const svgF = path.join(SRC(set), theme, noun + '.svg');
    if (!fs.existsSync(svgF)) { faults.push(key + ': the locked drawing is missing'); continue; }
    const svg = fs.readFileSync(svgF);
    if (sha1(svg) !== want) { faults.push(key + ': the drawing differs from its lock (art-guard --set=' + set + ')'); continue; }
    // (2026-12-08) a page drawing (source --page): never a library theme, never a word; framed on the colour themes
    const page = !!meta.page;
    if (page && (raw[theme] || set !== 'colour' || meta.kind !== 'new' || meta.vocabKey != null)) { faults.push(key + ': a page drawing must be a new colour drawing without a word, in a theme the library lacks'); continue; }
    if (!page && !raw[theme]) { faults.push(key + ': no library theme'); continue; }
    if (isBw(theme) !== (set === 'bw')) { faults.push(key + ': a ' + set + ' drawing in a ' + (isBw(theme) ? 'black-and-white' : 'colour') + ' theme'); continue; }
    const lib = page ? null : raw[theme].nouns[noun];
    const kind = meta.kind || (lib ? 'redraw' : 'new');
    if ((kind === 'redraw') !== !!lib) { faults.push(key + ': ' + kind + ' but the library ' + (lib ? 'has' : 'lacks') + ' the noun'); continue; }
    const file = lib ? lib.files[0] : noun + '@3x.webp';
    let vocabKey = meta.vocabKey || (lib && lib.vocabKey) || null;
    if (lib && R.RENAMED_PICTURES[theme] && R.RENAMED_PICTURES[theme][noun]) vocabKey = R.RENAMED_PICTURES[theme][noun];
    // (2026-12-07) an installed drawing whose SVG is unchanged keeps its frame: a published picture never changes. The frame's
    // sample leaves redrawn library drawings out, so a later batch that redraws more of a theme would otherwise move it.
    // An entry that stores its whole frame reuses it; an older one (long only) is framed as when it was installed (the
    // sample without the drawings of THAT install, oldKeys)
    const prev0 = entries[key];
    const keep = !!(prev0 && prev0.svgSha1 === want && prev0.render && prev0.render['512']);
    const f3 = path.join(OVERLAY, 'themes', theme, file), f5 = path.join(OVERLAY, 'themes-512', theme, file);
    fs.mkdirSync(path.dirname(f3), { recursive: true }); fs.mkdirSync(path.dirname(f5), { recursive: true });
    const writeRender = async (fr0) => {
      const png = await render3x(svg, fr0);
      // (buffers, then one write each: sharp's toFile on a path it just read fails on Windows when a file is rewritten)
      const w3 = await sharp()(png).webp({ quality: 92, alphaQuality: 100 }).toBuffer();   // tools/fl-art.js installDrawn
      fs.writeFileSync(f3, w3);
      fs.writeFileSync(f5, await sharp()(w3).resize(512, 512, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 88, alphaQuality: 95 }).toBuffer());   // image-cache/derive.js
    };
    let fr;
    if (keep && prev0.frame && prev0.frame.cx != null) { fr = prev0.frame; await writeRender(fr); }
    else if (keep) {
      // an older entry (long only): the sample it was framed on left out the redrawn keys of the theme installed THEN — every
      // key of the theme now, or that set less one or two keys installed later (batches Y, R12). The candidate whose render
      // is byte-for-byte the recorded one is the frame; none → a fault, the published picture is never changed silently
      const themeOld = [...oldKeys].filter((k) => k.startsWith(theme + '/')).sort();
      const cands = [[]]; for (let a = 0; a < themeOld.length; a++) { cands.push([themeOld[a]]); for (let b = a + 1; b < themeOld.length; b++) cands.push([themeOld[a], themeOld[b]]); }
      for (const drop of cands) {
        const excl = new Set([...oldKeys].filter((k) => !drop.includes(k)));
        const c = await frameOf(theme, raw, excl, 'installed-' + drop.join('+'));
        if (prev0.frame && prev0.frame.long != null && Math.abs(c.long - prev0.frame.long) > 0.00006) continue;
        await writeRender(c);
        if (sha1f(f5) === prev0.render['512']) { fr = c; break; }
      }
      if (!fr) { faults.push(key + ': no frame reproduces its published render (left unchanged in colour-art.json)'); continue; }
    } else { fr = await frameOf(theme, raw, overlayKeys, 'now'); await writeRender(fr); }
    const m = await measure(f3, set === 'bw');
    if (!m.corner) faults.push(key + ': the render has an opaque corner (a background in the drawing?)');
    const stale = path.join(OVERLAY, 'silhouettes', theme, noun + '.png');
    if (fs.existsSync(stale)) fs.unlinkSync(stale);
    const prev = entries[key] || {};
    const restores = retired.has(key.toLowerCase()) ? 'retired' : (wrong[theme] || []).includes(noun) ? 'wrong' : undefined;
    entries[key] = {
      kind, vocabKey, set, file, ...(page ? { page: true } : {}), ...(restores ? { restores } : {}), svgSha1: want,
      render: { '3x': sha1f(f3), 512: sha1f(f5) },
      frame: { long: fr.long, cx: fr.cx, cy: fr.cy, n: fr.n, scope: fr.scope },
      derived: { extent: m.extent, masks: m.masks, ink: m.ink },
      review: prev.review || {},
      since: prev.since || today(),
    };
    done++;
  }
  // an entry whose drawing is no longer locked leaves the list (and its overlay renders)
  for (const k of Object.keys(entries)) if (!overlayKeys.has(k)) {
    const e = entries[k], j = k.indexOf('/');
    for (const d of ['themes', 'themes-512']) { const f = path.join(OVERLAY, d, k.slice(0, j), e.file); if (fs.existsSync(f)) fs.unlinkSync(f); }
    delete entries[k];
  }
  const sorted = Object.fromEntries(Object.entries(entries).sort(([a], [b]) => a.localeCompare(b)));
  fs.mkdirSync(path.dirname(DATA), { recursive: true });
  fs.writeFileSync(DATA, JSON.stringify({
    note: 'Round 10 overlay (lib/colour-art.js, tools/colour-art.js install; livefix-1130/r10/INTEGRATION.md): the redrawn and new library drawings. `review` = where the native read passed the NEW drawing ({ lang: [role | "*"] }); empty = no rule is lifted and no new drawing appears. Never write a review here by hand without the read.',
    count: Object.keys(sorted).length, entries: sorted,
  }, null, 1) + '\n');
  const byKind = {}; for (const e of Object.values(sorted)) byKind[e.kind + ' ' + e.set] = (byKind[e.kind + ' ' + e.set] || 0) + 1;
  console.log(`install: ${done} rendered into ${path.relative(REPO, OVERLAY)}; colour-art.json ${Object.keys(sorted).length} entries ${JSON.stringify(byKind)}`);
  if (faults.length) { console.log('  FAULTS:\n    ' + faults.join('\n    ')); process.exitCode = 1; }
}

function status() {
  const d = readJson(DATA, { entries: {} });
  const E = Object.entries(d.entries || {});
  const missing = E.filter(([k, e]) => ['themes', 'themes-512'].some((x) => !fs.existsSync(path.join(OVERLAY, x, k.slice(0, k.indexOf('/')), e.file))));
  console.log(`colour-art: ${E.length} entries, ${E.filter(([, e]) => Object.keys(e.review || {}).length).length} with a passed read, ${missing.length} overlay files missing`);
}

const cmd = process.argv[2];
if (require.main === module) {
  (async () => {
    if (cmd === 'source') source();
    else if (cmd === 'install') await install();
    else if (cmd === 'status') status();
    else { console.log('usage: colour-art.js source [--from=D] [--queue=Y] | source --page=D --theme=T --row=R | install [--only=k1,k2] | status'); process.exitCode = 2; }
  })().catch((e) => { console.error('colour-art: ' + (e.stack || e.message)); process.exit(1); });
}
module.exports = { isBw, inkBox, frameOf, render3x, measure };
