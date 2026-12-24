#!/usr/bin/env node
/**
 * The two lists behind "one search = one page" and "strengthen before adding" (CLAUDE.md, Google visibility, 2026-12-24).
 *
 *  frontend/content/seo-priority.json       { <locale>: { worksheets: [slug], topics: [{ p: path, h: heading }], activities: [slug],
 *      tools: [{ p, h }] (tools and worksheet makers; h = its heading, plus the searched words when the heading is a name) } }
 *      our pages at average position 3.5-10.5 in the Search Console export, most impressions first. The related links of every
 *      worksheet landing and the worksheet lists of the topic pages show them first.
 *  frontend/content/seo-merged-series.json  { <locale>: ["type|mode"] }
 *      series of picture-theme variants (15+ landings that differ only in the theme) in which NOT ONE page had a search visitor
 *      in the evidence. Their pages stay open for visitors, leave the sitemap and say `noindex, follow`; the topic page of the
 *      type is the page for search. A series is all or nothing: one visited page keeps the whole series.
 *      To undo: remove the line, commit, deploy.
 *
 * Evidence: --gsc=<folder of the Search Console export with Pages.csv; repeat for more folders>
 *           --log=<"count path" lines: search visits of the landings from the nginx log>   --umami=<csv "path,searchvisits,…">
 *           --headings=<json path → h1 of the topic pages>  (without it: the topic paths that still need one are printed)
 * Existing merged series are kept unless a page of theirs has a visitor now.
 */
'use strict';
const fs = require('fs'); const path = require('path');
const C = path.join(__dirname, '..', '..', 'frontend', 'content');
const all = (k) => process.argv.filter((x) => x.startsWith('--' + k + '=')).map((x) => x.split('=').slice(1).join('='));
const LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
const MIN_SERIES = 15;
const gsc = new Map();
for (const d of all('gsc')) for (const l of fs.readFileSync(path.join(d, 'Pages.csv'), 'utf8').split(/\r?\n/).slice(1)) {
  const m = l.match(/^https:\/\/www\.lessoncraftstudio\.com(\/\S*?),"?([\d,]+?)"?,"?([\d,]+?)"?,[\d.]+%,([\d.]+)/); if (m && !gsc.has(m[1])) gsc.set(m[1], { c: +m[2].replace(/,/g, ''), i: +m[3].replace(/,/g, ''), p: +m[4] });
}
const seen = new Set([...gsc.keys()]);
for (const f of all('log')) for (const l of fs.readFileSync(f, 'utf8').split('\n')) { const m = l.trim().split(' '); if (m[1]) seen.add(m[1].replace(/\/$/, '')); }
for (const f of all('umami')) for (const l of fs.readFileSync(f, 'utf8').split('\n')) { const m = l.split(','); if (+m[1] > 0) seen.add(m[0]); }
if (gsc.size < 500 || !all('log').length) { console.error('not enough evidence: a Search Console export and the nginx log are needed'); process.exit(3); }
const heads = all('headings').length ? JSON.parse(fs.readFileSync(all('headings')[0], 'utf8')) : {};
const old = fs.existsSync(path.join(C, 'seo-merged-series.json')) ? JSON.parse(fs.readFileSync(path.join(C, 'seo-merged-series.json'), 'utf8')) : {};
const priority = {}; const merged = {}; let nP = 0; let nT = 0; let nS = 0; let nM = 0; const need = [];
for (const loc of LOCALES) {
  const land = JSON.parse(fs.readFileSync(path.join(C, 'seo-landing', loc + '.json'), 'utf8')).landings; const series = new Map();
  for (const l of land) if (l.coordinate.theme && !l.coordinate.target) { const k = `${l.coordinate.type}|${l.coordinate.mode}`; if (!series.has(k)) series.set(k, []); series.get(k).push(l); }
  merged[loc] = [...series].filter(([k, v]) => (v.length >= MIN_SERIES || (old[loc] || []).includes(k)) && v.every((l) => !seen.has(`/${loc}/worksheets/${l.slug}`))).map(([k, v]) => { nS++; nM += v.length; return k; }).sort();
  const slugs = new Set(land.map((l) => l.slug));
  const near = [...gsc].filter(([u, r]) => u.startsWith(`/${loc}/`) && !/[?]|\/online$|\/$/.test(u) && r.p > 3.5 && r.p <= 10.5).sort((a, b) => b[1].i - a[1].i);
  priority[loc] = {
    worksheets: near.map(([u]) => u.split('/')).filter((s) => s[2] === 'worksheets' && s.length === 4 && slugs.has(s[3])).map((s) => s[3]),
    topics: near.map(([u]) => u).filter((u) => u.startsWith(`/${loc}/topic/`)).filter((u) => { if (heads[u]) return true; need.push(u); return false; }).map((u) => ({ p: u, h: heads[u] })),
    activities: near.map(([u]) => u.split('/')).filter((s) => s[2] === 'activities' && s.length === 4).map((s) => s[3]),
    tools: near.map(([u]) => u).filter((u) => /^\/[a-z]{2}\/(tools|worksheet-makers)\/[^/]+$/.test(u)).filter((u) => { if (heads[u]) return true; need.push(u); return false; }).map((u) => ({ p: u, h: heads[u] })),
  };
  nP += priority[loc].worksheets.length; nT += priority[loc].topics.length;
}
fs.writeFileSync(path.join(C, 'seo-priority.json'), JSON.stringify(priority, null, 1) + '\n');
fs.writeFileSync(path.join(C, 'seo-merged-series.json'), JSON.stringify(merged, null, 1) + '\n');
console.log(`to strengthen: ${nP} worksheet pages, ${nT} topic pages (${need.length} without a heading) | merged: ${nS} series, ${nM} pages`);
console.log(LOCALES.map((l) => `${l}: ${priority[l].worksheets.length}+${priority[l].topics.length}, merged series ${merged[l].length}`).join(' · '));
if (need.length) fs.writeFileSync(all('need')[0] || 'need-headings.txt', need.join('\n'));
