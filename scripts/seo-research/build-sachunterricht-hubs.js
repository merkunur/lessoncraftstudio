#!/usr/bin/env node
/**
 * build-sachunterricht-hubs.js — the German Sachunterricht Level Set HUB pages (2026-12-08).
 *
 * The ~650 published German Sachunterricht worksheets (Level Sets yfi yfk yfj yfl yfm yfn, the six
 * scripts/worksheet-gen/tools/level-set/year-su-de*.config.js) are noindex. These hubs are their
 * indexable entry pages at /de/worksheets/<slug>: one per topic German teachers search
 * (docs/SEO/level-set-demand/harvest.de.sachunterricht.json), each listing up to 24 of the decks.
 *
 * Unlike the wave-1 hubs (build-level-set-hubs.js: one exercise TYPE x one theme, decks matched by
 * title words), a Sachunterricht topic is taught by pages of several types, so a hub here is a
 * SUBJECT hub: { subject: 'science', types: [...], topic: 'sachunterricht:<key>' } with no `type`,
 * and its decks are chosen by FACE (the worksheet type id in the deck slug), never by title words —
 * the faces of each hub are listed by hand in docs/SEO/level-set-demand/sachunterricht-hubs.json.
 * The renderer (render-landing-html.js renderHub) keys on `subject` for the breadcrumb, eyebrow and
 * sibling links; the wave-1 hubs never see a subject hub as a sibling (no `type`, prefixed topic).
 *
 * MERGE into frontend/content/seo-landing-hubs/de.json, never clobber: every hub without `subject`
 * is left exactly as it is, in place; a subject hub that already exists (same topic) keeps its
 * slug, its authored copy and its `exclude` list; only `decks`, `types`, `phrases` and `demand`
 * are recomputed. Refuses to write when a hub has < 6 decks, a face is not one of the six configs',
 * a listed deck is indexable, a phrase is not a real autocomplete answer of the harvest, or a slug
 * is not url-safe or collides with a landing or another hub.
 *
 * Deck titles: the DB title of a Level Set deck is its type title only (every copy shares it), so a
 * card reads "<title> — Set <n>", n = the copy number at the end of the slug (as the deck page's
 * own <title> does).
 *
 * Usage: node scripts/seo-research/build-sachunterricht-hubs.js --decks=<decks.tsv> [--dry-run]
 *        (decks.tsv: the deck inventory export build-level-set-demand-report.js reads)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { loadDecks } = require('./build-level-set-demand-report');
const { pick, levelOf, isBw, LEVEL_ORDER } = require('./build-level-set-hubs');

const ROOT = path.resolve(__dirname, '..', '..');
const SPEC = path.join(ROOT, 'docs', 'SEO', 'level-set-demand', 'sachunterricht-hubs.json');
const HARVEST = path.join(ROOT, 'docs', 'SEO', 'level-set-demand', 'harvest.de.sachunterricht.json');
const HUBS = path.join(ROOT, 'frontend', 'content', 'seo-landing-hubs', 'de.json');
const LANDINGS = path.join(ROOT, 'frontend', 'content', 'seo-landing', 'de.json');
const LS = path.join(ROOT, 'scripts', 'worksheet-gen', 'tools', 'level-set');
const CONFIGS = ['year-su-de1', 'year-su-de1b', 'year-su-de2', 'year-su-de2b', 'year-su-de3', 'year-su-de3b'];
const MIN_DECKS = 6, MAX_DECKS = 24, SUBJECT = 'science';
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith(`--${k}=`)); return a ? a.split('=').slice(1).join('=') : d; };

/** 'G1-751' -> 'g1751' (the face code as it sits in a deck slug) */
const faceCode = (id) => id.toLowerCase().replace('-', '');
/** A face publishes its first core page bare (…-g3726) and every other copy numbered (…-g3726-2 …);
 *  the bare page is Set 1 and the only Mittel page of some faces, so it must not be dropped. */
const faceOfSlug = (slug) => { const m = slug.match(/-([kg]\d{3,4})(?:-\d+)?$/); return m ? m[1] : null; };
const copyOfSlug = (slug) => { const m = slug.match(/-[kg]\d{3,4}-(\d+)$/); return m ? Number(m[1]) : 1; };

/** A grade hub lists one or two decks of each of its many faces; plain round-robin would take every
 *  face's EASY deck first and show a whole page of level 1. Here face i starts at level i mod 3
 *  (easy / core / hard, the next one when that level has no deck), so the page shows all three. */
function pickSpread(list, n) {
  if (list.length <= n) return list;
  const byFace = new Map();
  for (const d of list) { const k = faceOfSlug(d.slug); if (!byFace.has(k)) byFace.set(k, []); byFace.get(k).push(d); }
  const ranks = ['easy', 'core', 'hard'];
  const queues = [...byFace.values()].map((q, i) => {
    const start = ranks.findIndex((r, j) => q.some((d) => levelOf(d.slug) === ranks[(i + j) % 3]));
    const first = ranks[(i + Math.max(0, start)) % 3];
    return [...q.filter((d) => levelOf(d.slug) === first), ...q.filter((d) => levelOf(d.slug) !== first)];
  });
  const out = [];
  while (out.length < n) for (const q of queues) { if (q.length && out.length < n) out.push(q.shift()); }
  return out.sort((a, b) => LEVEL_ORDER[levelOf(a.slug)] - LEVEL_ORDER[levelOf(b.slug)] || isBw(a) - isBw(b) || a.slug.localeCompare(b.slug));
}

/** A capped topic hub (more than 24 decks) took each face's decks easy-first, so a face with many
 *  easy and core sets never reached its hard level, while the copy describes all three
 *  (review 2026-12-08: nein-sagen G3-728, woher-kommen G3-718). Each face's queue now runs
 *  easy, core, hard, easy, core, hard … before the round-robin, so every face shows every level. */
function pickTopic(list, n) {
  if (list.length <= n) return list;
  const byFace = new Map();
  for (const d of list) { const k = faceOfSlug(d.slug); if (!byFace.has(k)) byFace.set(k, []); byFace.get(k).push(d); }
  const woven = [];
  for (const q of byFace.values()) {
    const lv = ['easy', 'core', 'hard'].map((r) => q.filter((d) => levelOf(d.slug) === r));
    while (lv.some((l) => l.length)) for (const l of lv) if (l.length) woven.push(l.shift());
  }
  return pick(woven, n);
}

/** every suggestion of the harvest with its best weight (10 for the first answer … 1 for the tenth), per topic key */
function harvestIndex() {
  const H = JSON.parse(fs.readFileSync(HARVEST, 'utf8'));
  const byKey = new Map(), all = new Set();
  for (const a of Object.values(H.answers)) {
    if (!byKey.has(a.type)) byKey.set(a.type, new Map());
    const m = byKey.get(a.type);
    a.s.forEach((s, i) => { const w = 10 - Math.min(i, 9); if (!m.has(s) || m.get(s) < w) m.set(s, w); all.add(s); });
  }
  return { byKey, all };
}

function build(decksFile) {
  const spec = JSON.parse(fs.readFileSync(SPEC, 'utf8')).hubs;
  const known = new Set();
  for (const c of CONFIGS) for (const id of Object.keys(require(path.join(LS, c + '.config.js')).faces)) known.add(id);
  const { byKey, all } = harvestIndex();
  const decks = loadDecks(decksFile, 'de');
  const doc = JSON.parse(fs.readFileSync(HUBS, 'utf8'));
  const landingSlugs = new Set(JSON.parse(fs.readFileSync(LANDINGS, 'utf8')).landings.map((l) => l.slug));
  const problems = [], notes = [];
  const prevBy = new Map(doc.hubs.filter((h) => h.subject).map((h) => [h.topic, h]));
  const built = [];
  for (const s of spec) {
    const topic = `sachunterricht:${s.key}`;
    const old = prevBy.get(topic) || {};
    for (const f of s.faces) if (!known.has(f)) problems.push(`${s.key}: face ${f} is not in the six year-su-de configs`);
    const codes = new Set(s.faces.map(faceCode));
    const exclude = new Set(old.exclude || []);
    const match = decks.filter((d) => codes.has(faceOfSlug(d.slug)) && !exclude.has(d.slug));
    for (const d of match) if (d.indexable) problems.push(`${s.key}: deck ${d.slug} is indexable (a hub lists noindex decks only)`);
    for (const f of s.faces) if (!match.some((d) => faceOfSlug(d.slug) === faceCode(f))) notes.push(`${s.key}: face ${f} has no published deck`);
    match.sort((a, b) => LEVEL_ORDER[levelOf(a.slug)] - LEVEL_ORDER[levelOf(b.slug)] || a.slug.localeCompare(b.slug));
    const chosen = s.kind === 'grade' ? pickSpread(match, MAX_DECKS) : pickTopic(match, MAX_DECKS);
    for (const p of s.phrases) if (!all.has(p)) problems.push(`${s.key}: phrase "${p}" is not an autocomplete answer in the harvest`);
    const rx = s.match ? new RegExp(s.match) : null;
    const seen = new Map();
    for (const k of s.harvest) {
      if (!byKey.has(k)) { problems.push(`${s.key}: harvest key ${k} not in the harvest`); continue; }
      for (const [q, w] of byKey.get(k)) if ((!rx || rx.test(q)) && (!seen.has(q) || seen.get(q) < w)) seen.set(q, w);
    }
    const typeCount = new Map();
    for (const d of chosen) typeCount.set(d.type, (typeCount.get(d.type) || 0) + 1);
    const hub = {
      slug: old.slug || s.slug,
      subject: SUBJECT,
      types: [...typeCount.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t),
      topic, kind: s.kind,
      phrases: s.phrases,
      demand: [...seen.values()].reduce((a, b) => a + b, 0),
      faces: s.faces,
      decks: chosen.map((d) => ({ slug: d.slug, title: `${d.title} — Set ${copyOfSlug(d.slug)}`, level: levelOf(d.slug), bw: isBw(d) })),
      deckTotal: match.length,
      exclude: [...exclude],
      h1: old.h1 || '', title: old.title || '', metaDescription: old.metaDescription || '',
      p1: old.p1 || '', p2: old.p2 || '', p3: old.p3 || '',
    };
    if (hub.decks.length < MIN_DECKS) problems.push(`${s.key}: only ${hub.decks.length} decks (< ${MIN_DECKS})`);
    // a published hub keeps its slug (old.slug), so the spec's slug is checked too: it is the one a
    // fresh build (or a new language) would take
    for (const sl of new Set([s.slug, hub.slug])) {
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(sl)) problems.push(`${s.key}: slug ${sl} is not url-safe`);
      if (landingSlugs.has(sl)) problems.push(`${s.key}: slug ${sl} is a landing slug`);
    }
    built.push(hub);
  }
  const specSeen = new Set();
  for (const s of spec) { if (specSeen.has(s.slug)) problems.push(`two spec hubs share the slug ${s.slug}`); specSeen.add(s.slug); }
  // merge: wave-1 hubs untouched and in place; subject hubs in spec order after them
  const keep = doc.hubs.filter((h) => !h.subject);
  const stale = doc.hubs.filter((h) => h.subject && !built.some((b) => b.topic === h.topic));
  for (const h of stale) notes.push(`dropped subject hub ${h.slug} (no longer in the spec)`);
  doc.hubs = [...keep, ...built];
  const slugSeen = new Map();
  for (const h of doc.hubs) { if (slugSeen.has(h.slug)) problems.push(`two hubs share the slug ${h.slug}`); slugSeen.set(h.slug, true); }
  return { doc, built, problems, notes };
}

/** the refusals, proven: each broken spec must be refused, the real spec must pass */
function poison(decksFile) {
  const real = fs.readFileSync(SPEC, 'utf8');
  const j = JSON.parse(real);
  const cases = {
    'unknown face': (s) => { s.hubs[3].faces.push('G9-999'); },
    'too few decks': (s) => { s.hubs[4].faces = ['G1-753']; },
    'invented phrase': (s) => { s.hubs[3].phrases.push('verkehrserziehung zauberwort'); },
    'landing slug': (s) => { s.hubs[3].slug = JSON.parse(fs.readFileSync(LANDINGS, 'utf8')).landings[0].slug; },
    'two hubs one slug': (s) => { s.hubs[4].slug = s.hubs[3].slug; },
    'bad slug': (s) => { s.hubs[3].slug = 'Verkehr Erziehung'; },
  };
  const out = [];
  try {
    if (build(decksFile).problems.length) out.push('CONTROL refused: ' + build(decksFile).problems.join('; '));
    for (const [name, mut] of Object.entries(cases)) {
      const s = JSON.parse(JSON.stringify(j)); mut(s);
      fs.writeFileSync(SPEC, JSON.stringify(s, null, 1) + '\n');
      if (!build(decksFile).problems.length) out.push('NOT CAUGHT: ' + name);
    }
  } finally { fs.writeFileSync(SPEC, real); }
  if (out.length) { console.error('poison FAILED:\n  ' + out.join('\n  ')); process.exit(1); }
  console.log(`poison OK: ${Object.keys(cases).length} broken specs refused, the real spec passes`);
}

function main() {
  const decksFile = arg('decks');
  if (!decksFile) { console.error('--decks=<decks.tsv> is required'); process.exit(2); }
  if (process.argv.includes('--poison')) return poison(decksFile);
  const { doc, built, problems, notes } = build(decksFile);
  for (const h of built) console.log(`  ${h.slug.padEnd(44)} decks ${String(h.decks.length).padStart(2)}/${String(h.deckTotal).padStart(3)}  demand ${String(h.demand).padStart(3)}  ${h.types.join(',')}`);
  notes.forEach((n) => console.log('  note: ' + n));
  if (problems.length) { console.error('REFUSED:\n  ' + problems.join('\n  ')); process.exit(1); }
  console.log(`de: ${built.length} Sachunterricht hubs, ${built.reduce((a, h) => a + h.decks.length, 0)} deck cards; ${doc.hubs.length} hubs in all`);
  if (process.argv.includes('--dry-run')) return;
  const text = JSON.stringify(doc, null, 1) + '\n';
  if (fs.existsSync(HUBS) && fs.readFileSync(HUBS, 'utf8') === text) { console.log('unchanged'); return; }
  fs.writeFileSync(HUBS, text);
  console.log('written', path.relative(ROOT, HUBS));
}
if (require.main === module) main();
module.exports = { build };
