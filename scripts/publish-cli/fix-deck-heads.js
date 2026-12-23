'use strict';
/*
 * fix-deck-heads.js: new browser title / description (and, where given, heading) for live worksheet pages, without a new page.
 * Only the text changes: <title>, description, og:/twitter: title and description, name + description in the JSON-LD, <h1>, the
 * theme's name in captions. Address, PDF, pictures, screen exercise and every other byte stay. (2026-12-22, sv-defects-2)
 *
 *   node scripts/publish-cli/fix-deck-heads.js --loc=sv --file=HEADS.tsv [--tiles="Old word=>New word"] [--root=dir] [--out=dir] [--confirm]
 * The TSV has a first line with the column names: slug, title, description, h1 (may be empty), marks (old=>new, may be empty).
 * Without --confirm: dry run, writes <out>/plan.json. With --confirm (on the server, env of .deploy-env): backup of every head,
 * atomic write (owner and mode kept), then decks.title_hash / description_hash. A second run finds nothing to change.
 * A row is refused, never half-written: page not found or not a printable worksheet, description outside 100-170 characters,
 * title or description already used by another page of the language, old title not found in the head.
 */
const fs = require('fs'), path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const { hashTitleOrDescription } = require('./seo-reconciliation');
const arg = (n, d) => { const a = process.argv.find((x) => x.startsWith('--' + n + '=')); return a ? a.slice(n.length + 3) : d; };
const LOC = arg('loc'), FILE = arg('file'), ROOT = arg('root', '/var/www/lcs-media/decks/' + LOC), OUT = arg('out', '/tmp/deck-heads-' + LOC), CONFIRM = process.argv.includes('--confirm'), NODB = process.argv.includes('--no-db');
if (!/^[a-z]{2}$/.test(LOC || '') || !FILE) { console.error('usage: --loc=<xx> --file=<tsv>'); process.exit(2); }
const TILES = arg('tiles') ? arg('tiles').split('=>') : null;
fs.mkdirSync(OUT, { recursive: true });
const un = (s) => s.replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const psql = (sql) => execFileSync('psql', ['-h', 'localhost', '-U', 'lcs_user', 'lessoncraftstudio_prod', '-At', '-F', '\t', '-v', 'ON_ERROR_STOP=1', '-c', sql], { maxBuffer: 1 << 28 }).toString();

const lines = fs.readFileSync(FILE, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean), cols = lines[0].split('\t');
const rows = lines.slice(1).map((l) => Object.fromEntries(l.split('\t').map((v, i) => [cols[i], v])));
const byId = new Map(), tH = new Map(), dH = new Map();
if (!NODB) for (const l of psql(`select id, slug, status, coalesce(title_hash,''), coalesce(description_hash,'') from decks where language='${LOC}'`).split('\n').filter(Boolean)) {
  const [id, slug, st, th, dh] = l.split('\t'); if (st === 'published') byId.set(slug, { id, th, dh }); if (th) tH.set(th, id); if (dh) dH.set(dh, id);
}

/** the page with its new texts; null = nothing to change; throws with the reason */
function rewrite(html, r) {
  const e = html.indexOf('</head>'); if (e < 0) throw new Error('no head');
  let head = html.slice(0, e), body = html.slice(e);
  const t0 = (/<title>([\s\S]*?)<\/title>/.exec(head) || [])[1], d0 = (/<meta name="description" content="([^"]*)"/.exec(head) || [])[1];
  if (t0 == null || d0 == null) throw new Error('no title or description');
  const marks = r.marks ? [r.marks.split('=>')] : [];
  const text = (s) => { let v = un(s); if (r.title && v === un(t0)) v = r.title; else if (r.description && v === un(d0)) v = r.description; else for (const [a, b] of marks) v = v.split(a).join(b); return v; };
  head = head.replace(/<title>([\s\S]*?)<\/title>/, (m, v) => '<title>' + esc(text(v)) + '</title>')
    .replace(/(<meta (?:name|property)="(?:description|og:title|og:description|og:image:alt|twitter:title|twitter:description|twitter:image:alt)" content=")([^"]*)(")/g, (m, a, v, c) => a + esc(text(v)) + c);
  const ld = (s) => s.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, a, j, c) => {
    const o = JSON.parse(j), walk = (x, k) => (typeof x === 'string' ? (/^(https?:|\/)/.test(x) || /^(@.*|url|contentUrl|thumbnailUrl|inLanguage|teaches|educationalLevel)$/.test(k) ? x : text(x)) : Array.isArray(x) ? x.map((y) => walk(y, k)) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([q, v]) => [q, walk(v, q)])) : x);
    const n = JSON.stringify(walk(o, '')); return n === JSON.stringify(o) ? m : a + n.replace(/</g, '\\u003c') + c;
  });
  head = ld(head); body = ld(body);
  // the label screen readers hear on <main> repeats the description (2026-12-23)
  if (r.description) body = body.replace(/(<main\b[^>]*\saria-label=")([^"]*)(")/, (m, a, v, c) => a + v.split(d0).join(esc(r.description)) + c);
  if (r.h1) body = body.replace(/(<h1[^>]*>)([\s\S]*?)(<\/h1>)/, (m, a, v, c) => a + esc(r.h1) + c);
  if (TILES) { const s = body.indexOf('class="lcs-deckend-suggestions"'); if (s >= 0) body = body.slice(0, s) + body.slice(s).replace(/(class="lcs-deckend-title"[^>]*>)([^<]*)/g, (m, a, v) => a + v.split(TILES[0]).join(TILES[1])).replace(/(<img[^>]* alt=")([^"]*)(")/g, (m, a, v, c) => a + v.split(TILES[0]).join(TILES[1]) + c); }
  const out = head + body; return out === html ? null : { out, t0: un(t0), d0: un(d0) };
}
module.exports = { rewrite };

const sha = (s) => crypto.createHash('sha1').update(s).digest('hex');
const moving = { t: new Set(rows.filter((r) => r.title).map((r) => (byId.get(r.slug) || {}).id)), d: new Set(rows.filter((r) => r.description).map((r) => (byId.get(r.slug) || {}).id)) };   // pages whose own text changes too
const own = (v) => Buffer.from(v).toString();   // a cut-out string keeps its whole page in memory (20,115 pages: 4 GB)
const plan = [], refused = []; let same = 0; const nt = new Map(), nd = new Map();
for (const r of rows) {
  try {
    const real = fs.realpathSync(path.join(ROOT, r.slug)), f = path.join(real, 'deck.html'), html = fs.readFileSync(f, 'utf8');
    const man = JSON.parse(fs.readFileSync(path.join(real, 'manifest.json'), 'utf8')); if (!/^worksheet-gen/.test(String((man.generator || {}).app_version || ''))) throw new Error('not a printable worksheet');
    const x = rewrite(html, r); if (!x) { same++; continue; }
    if (r.description && ([...r.description].length < 100 || [...r.description].length > 170)) throw new Error('description ' + [...r.description].length + ' characters');
    const row = byId.get(r.slug); if (!NODB && !row) throw new Error('no published row');
    const th = r.title ? hashTitleOrDescription(r.title) : row && row.th, dh = r.description ? hashTitleOrDescription(r.description) : row && row.dh;
    if (row && r.title && tH.has(th) && tH.get(th) !== row.id && !moving.t.has(tH.get(th))) throw new Error('title used by ' + tH.get(th));
    if (row && r.description && dH.has(dh) && dH.get(dh) !== row.id && !moving.d.has(dH.get(dh))) throw new Error('description used by ' + dH.get(dh));
    if (r.title && nt.has(th)) throw new Error('title twice: ' + nt.get(th)); if (r.description && nd.has(dh)) throw new Error('description twice: ' + nd.get(dh));
    if (r.title) nt.set(th, r.slug); if (r.description) nd.set(dh, r.slug);
    plan.push({ slug: r.slug, f, r, was: sha(html), id: row && row.id, th, dh, thOld: row && row.th, dhOld: row && row.dh, t0: own(x.t0), d0: own(x.d0), t: r.title, d: r.description });
  } catch (e) { refused.push({ slug: r.slug, why: e.message }); }
}
fs.writeFileSync(path.join(OUT, 'plan.json'), JSON.stringify(plan.map(({ r, ...p }) => p), null, 1)); fs.writeFileSync(path.join(OUT, 'refused.json'), JSON.stringify(refused, null, 1));
console.log(`rows ${rows.length} | to change ${plan.length} | already right ${same} | refused ${refused.length} | ${CONFIRM ? 'writing' : 'dry run'} (${OUT})`);
for (const x of refused.slice(0, 10)) console.log('  refused ' + x.slug + ': ' + x.why);
if (CONFIRM) {
  const bak = path.join(OUT, 'backup-' + Date.now() + '.jsonl'); let n = 0;
  for (const p of plan) {   // one page at a time: 20,000 pages never sit in memory together
    const html = fs.readFileSync(p.f, 'utf8'); if (sha(html) !== p.was) { console.log('  changed meanwhile, left alone: ' + p.slug); p.id = null; continue; }
    fs.appendFileSync(bak, JSON.stringify({ slug: p.slug, f: p.f, id: p.id, thOld: p.thOld, dhOld: p.dhOld, head: html.slice(0, html.indexOf('</head>')) }) + '\n');
    const st = fs.statSync(p.f), tmp = p.f + '.head-tmp'; fs.writeFileSync(tmp, rewrite(html, p.r).out, { mode: st.mode }); try { fs.chownSync(tmp, st.uid, st.gid); } catch (_) { /* not root */ } fs.renameSync(tmp, p.f); n++;
  }
  const q = (s) => "'" + String(s).replace(/'/g, "''") + "'"; const w = plan.filter((p) => p.id && (p.th !== p.thOld || p.dh !== p.dhOld));
  // a page may take the title another page of the list gives up: that page's old hash goes first (unique per language)
  const by = new Map(w.map((p) => [p.id, p])), free = [...new Set(w.flatMap((p) => [tH.get(p.th), dH.get(p.dh)].filter((o) => o && o !== p.id && by.has(o))))];
  if (!NODB) for (let i = 0; i < free.length; i += 1000) psql(`update decks set title_hash=null, description_hash=null where id::text in (${free.slice(i, i + 1000).map(q).join(',')})`);
  if (!NODB) for (let i = 0; i < w.length; i += 500) psql(`update decks d set title_hash=v.th, description_hash=v.dh from (values ${w.slice(i, i + 500).map((p) => `(${q(p.id)},${q(p.th)},${q(p.dh)})`).join(',')}) as v(id,th,dh) where d.id::text=v.id`);
  console.log(`written ${n} pages, ${NODB ? 0 : w.length} rows; now clear the Cloudflare cache of these addresses`);
}
