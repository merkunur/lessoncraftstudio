#!/usr/bin/env node
/**
 * robots.txt = the hand-written base (frontend/public/robots.txt) + one group for Googlebot and Bingbot that closes the
 * noindex worksheet copies (Level Set and year pages, Deck.indexable = false).
 *
 * WHY (2026-12-24). 208,107 noindex copies stood beside 57,813 sitemap URLs. A noindex page is still fetched; Google's
 * crawl-budget guide says to block such URLs in robots.txt instead (https://developers.google.com/crawling/docs/crawl-budget).
 * Measured 10-24 Dec 2026 (googlebot-crawl-report.py): 89,358 of 169,048 Googlebot requests went to the copies and only
 * 20 % to sitemap URLs (26 Nov: 33 %); the `nofollow` header of 26 Nov had not stopped it. Bingbot: 31 %.
 *
 * HOW. Every copy carries its type code in the slug (…-g2337-11). Per code: Disallow the numbered pages
 * (the pattern decks, any name, -g2337-, any tail, final slash) and the bare one (`-g2337/$`); a page that IS for search under the same code gets an Allow
 * with its own language, which is one character longer than the Disallow, and the longest rule wins (RFC 9309).
 * Only the PAGE (URL ending in "/") is closed: pictures and PDFs keep their addresses open.
 * Only Googlebot and Bingbot get the rules: link previews (Facebook, WhatsApp, Classroom) must still read a shared copy.
 *
 * SAFETY. Nothing is written unless every published indexable deck and every URL of the sitemap is still allowed.
 *
 *   node scripts/seo/build-robots.js --self-test
 *   node scripts/seo/build-robots.js --decks=<file "loc|slug|t or f">  [--urls=<file, one path per line>] --out=<file>
 *   on the server, without --decks: reads the decks from the database and the sitemap from nginx.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const https = require('https');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const BASE = path.join(__dirname, '..', '..', 'frontend', 'public', 'robots.txt');
const CODE = /-([gk]\d{2,5})(?:-([a-z0-9-]+))?$/;
const MAX_BYTES = 450 * 1024; // Google reads the first 500 KiB
const MIN_URLS = 40000;

/** RFC 9309 matching: the longest matching rule wins, Allow wins a tie. */
function compile(rules) {
  return rules.map((r) => {
    const end = r.path.endsWith('$'); const body = end ? r.path.slice(0, -1) : r.path;
    return { allow: r.allow, len: r.path.length, re: new RegExp('^' + body.split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*') + (end ? '$' : '')) };
  });
}
function allowed(url, compiled) {
  let best = null;
  for (const r of compiled) if ((!best || r.len > best.len || (r.len === best.len && r.allow)) && r.re.test(url)) best = r;
  return !best || best.allow;
}
function parse(text, agent) {
  const rules = []; let cur = []; let inRules = false;
  for (const raw of text.split(/\r?\n/)) {
    const m = raw.replace(/#.*/, '').trim().match(/^([A-Za-z-]+)\s*:\s*(.*)$/); if (!m) continue;
    const k = m[1].toLowerCase();
    if (k === 'user-agent') { if (inRules) { cur = []; inRules = false; } cur.push(m[2].toLowerCase()); } else if (k === 'allow' || k === 'disallow') {
      inRules = true; if (m[2] && cur.includes(agent.toLowerCase())) rules.push({ allow: k === 'allow', path: m[2] });
    } else if (k === 'crawl-delay') inRules = true;
  }
  return rules;
}

function build(base, decks) {
  const hidden = new Map(); const open = new Map(); const put = (m, c, x) => { if (!m.has(c)) m.set(c, []); m.get(c).push(x); };
  let noCode = 0;
  for (const d of decks) { const m = d.slug.match(CODE); if (!m) { if (!d.open) noCode++; continue; } put(d.open ? open : hidden, m[1], { loc: d.loc, slug: d.slug, tail: m[2] || '' }); }
  const out = [];
  for (const c of [...hidden.keys()].sort()) {
    const h = hidden.get(c); const o = open.get(c) || [];
    if (h.some((x) => x.tail)) out.push(`Disallow: /*/decks/*-${c}-*/$`);
    for (const x of o) if (x.tail) out.push(`Allow: /${x.loc}/decks/*-${c}-${x.tail}/$`);
    const bareHidden = [...new Set(h.filter((x) => !x.tail).map((x) => x.loc))]; const bareOpen = new Set(o.filter((x) => !x.tail).map((x) => x.loc));
    if (bareHidden.length && !bareOpen.size) out.push(`Disallow: /*/decks/*-${c}/$`);
    else for (const l of bareHidden) if (!bareOpen.has(l)) out.push(`Disallow: /${l}/decks/*-${c}/$`);
  }
  // Googlebot takes only its own group: it gets every rule of *; Bingbot's base group is folded in the same way.
  const star = parse(base, '*').map((r) => `${r.allow ? 'Allow' : 'Disallow'}: ${r.path}`);
  const noBing = base.replace(/# Bingbot rate limiting\r?\nUser-agent: Bingbot[\s\S]*?Crawl-delay: \d+\r?\n/, '');
  if (noBing === base) throw new Error('the Bingbot group of the base file was not found');
  const text = noBing.trimEnd() + `\n\n# Googlebot and Bingbot: the rules of * plus the worksheet copies that are not for search.\n# Written by scripts/seo/build-robots.js; do not edit here.\nUser-agent: Googlebot\nUser-agent: Bingbot\n${star.concat([...new Set(out)]).join('\n')}\n`;
  return { text, rules: new Set(out).size, noCode };
}

/** A deck URL can only match rules carrying one of its own codes, plus the general ones: index by code, or this takes hours. */
function judge(text, agent) {
  const all = compile(parse(text, agent).map((r) => r)); const src = parse(text, agent); const by = new Map(); const general = [];
  src.forEach((r, i) => { const m = r.path.match(/-([gk]\d{2,5})(?=[-/])/); if (m) { if (!by.has(m[1])) by.set(m[1], []); by.get(m[1]).push(all[i]); } else general.push(all[i]); });
  return (u) => { const cs = new Set([...u.matchAll(/-([gk]\d{2,5})(?=[-/]|$)/g)].map((m) => m[1])); return allowed(u, general.concat(...[...cs].map((c) => by.get(c) || []))); };
}

function check(text, decks, urls) {
  const bad = []; let closed = 0; let hidden = 0;
  for (const agent of ['Googlebot', 'Bingbot']) {
    const ok = judge(text, agent);
    for (const d of decks) { const u = `/${d.loc}/decks/${d.slug}/`; const a = ok(u); if (d.open && !a) bad.push(u); if (!d.open && agent === 'Googlebot') { hidden++; if (!a) closed++; } }
    for (const u of urls) if (!ok(u)) bad.push(u);
  }
  const star = judge(text, '*'); const sample = decks.find((d) => !d.open); if (sample && !star(`/${sample.loc}/decks/${sample.slug}/`)) bad.push('link previews (*) are closed too');
  return { bad, closed, hidden };
}

function selfTest() {
  const base = fs.readFileSync(BASE, 'utf8');
  const D = (loc, slug, open) => ({ loc, slug, open });
  const decks = [D('da', 'klokken-g1148-3', true), D('da', 'klokken-let-g1148-7', false), D('de', 'uhr-g1148-3', false), D('da', 'x-g114', true), D('da', 'x-svaer-g11-2', false), D('en', 'a-b-k324', true), D('en', 'a-c-k324-12', false), D('fr', 'q-k500', false), D('en', 'sudoku-easy-toys', true)];
  const { text } = build(base, decks); const ok = judge(text, 'Googlebot'); const r = check(text, decks, ['/en/topic/animals', '/en']);
  const t = (n, c) => { if (!c) { console.error('SELF-TEST FAILED: ' + n); process.exitCode = 1; } };
  t('nothing for search is closed', r.bad.length === 0);
  t('every copy is closed', r.closed === r.hidden && r.hidden === 5);
  t('a short code does not catch a longer one', ok('/da/decks/x-g114/'));
  t('pictures and PDFs of a copy stay open', ok('/en/decks/a-c-k324-12/thumbnail.webp'));
  t('the rules of * are kept', !ok('/en/topic/animals?x=1') && !ok('/en/auth/signin'));
  t('Bingbot gets the same', !judge(text, 'Bingbot')('/en/decks/a-c-k324-12/') && parse(text, 'Yandex').length > 5);
  t('a wrong rule is caught', check(text + 'Disallow: /en/topic/\n', decks, ['/en/topic/animals']).bad.length > 0);
  if (!process.exitCode) console.log('self-test ok');
}

const get = (p) => new Promise((res, rej) => https.get({ host: '127.0.0.1', servername: 'www.lessoncraftstudio.com', rejectUnauthorized: false, path: p, headers: { Host: 'www.lessoncraftstudio.com' } }, (r) => { let b = ''; r.on('data', (x) => { b += x; }); r.on('end', () => (r.statusCode === 200 ? res(b) : rej(new Error(p + ' ' + r.statusCode)))); }).on('error', rej));
async function main() {
  let decks; let urls;
  if (arg('decks')) decks = fs.readFileSync(arg('decks'), 'utf8').trim().split(/\r?\n/).map((l) => { const [loc, slug, i] = l.split('|'); return { loc, slug, open: i === 't' }; });
  else {
    if (!process.env.DATABASE_URL) { // the hourly job runs without the site's environment
      const m = fs.readFileSync(path.join(__dirname, '..', '..', 'frontend', '.env.production'), 'utf8').match(/^DATABASE_URL=(.*)$/m);
      if (m) process.env.DATABASE_URL = m[1].trim().replace(/^["']|["']$/g, '');
    }
    const db = require('../publish-cli/db');
    decks = await db.client().$queryRawUnsafe("SELECT language AS loc, slug, indexable AS open FROM decks WHERE status = 'published'"); await db.disconnect();
  }
  if (arg('urls')) urls = fs.readFileSync(arg('urls'), 'utf8').trim().split(/\r?\n/);
  else { urls = []; for (let i = 0; i <= 10; i++) for (const m of (await get(`/sitemap/${i}.xml`)).matchAll(/<loc>https:\/\/[^/]+([^<]*)/g)) urls.push(m[1] || '/'); }
  if (urls.length < MIN_URLS || decks.length < 100000) { console.error(`cannot measure: ${urls.length} sitemap URLs, ${decks.length} decks`); process.exit(3); }
  const { text, rules, noCode } = build(fs.readFileSync(BASE, 'utf8'), decks); const r = check(text, decks, urls); const size = Buffer.byteLength(text);
  console.log(`${rules} rules, ${Math.round(size / 1024)} KB; ${r.closed} of ${r.hidden} copies closed (${noCode} without a code); ${decks.length - r.hidden} decks and ${urls.length} sitemap URLs for search checked, ${r.bad.length} closed by mistake`);
  if (r.bad.length || size > MAX_BYTES || r.closed < r.hidden * 0.9) { console.error('NOT WRITTEN. ' + r.bad.slice(0, 10).join(' ')); process.exit(1); }
  const out = arg('out'); if (out) { fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out + '.new', text); fs.renameSync(out + '.new', out); console.log('written ' + out); }
}
if (process.argv.includes('--self-test')) selfTest(); else main().catch((e) => { console.error(e.message); process.exit(3); });
