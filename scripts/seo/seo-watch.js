#!/usr/bin/env node
/**
 * The daily SEO watch (runs on the server, 05:40, run-seo-watch.sh). E-mails the operator when something keeps Google from our
 * pages, and a short report in plain words every Monday. While a fault is open, deploy.sh refuses a release (seo-lock below).
 *
 * WHY (operator, 2026-12-24). Every one of these stood open for weeks because only a person could notice it: half of Google's
 * visits on hidden copies, 44 % on PDFs the log did not record, 1,199 redirects from our own menu, an hourly job without its
 * permission, a check that wrote its warning into a log nobody reads.
 *
 * FAULTS (e-mail + release lock)                                   REPORT ONLY (Monday, never a lock: holidays move them)
 *  rules    the hourly job that renews robots.txt did not run/failed   Google's visits: share on pages for search, goal 60 %
 *  sitemap  pages for search changed by more than 3 % in a day         visitors from search engines per language, week on week
 *  pages    a page in the sitemap is closed, moved, or broken          which kinds of address outside the sitemap Google visits most
 *  links    our own pages link to a moved or missing page
 *  errors   Google got server errors (> 1 %) or missing pages (> 5 %)
 *  hidden   a new kind of address takes > 15 % of Google's visits and is not for search
 *  silent   Googlebot nearly stopped coming (pages for search: < 40 % of their two-week average)
 *
 *   node scripts/seo/seo-watch.js --self-test
 *   node scripts/seo/seo-watch.js [--day=YYYY-MM-DD] [--no-mail] [--report]
 *   node scripts/seo/seo-watch.js --backfill       once: Google's visits of the days still in the log
 *   node scripts/seo/seo-watch.js --accept-sitemap  after a planned change of the number of pages for search
 *   node scripts/seo/seo-watch.js --lock      exit 1 when a fault has been open for 2 days or more (deploy.sh)
 * State: /var/lib/lcs-seo/history.json (400 days), open.json, latest.txt (read it at the start of every session).
 */
'use strict';
const fs = require('fs'); const path = require('path'); const zlib = require('zlib'); const https = require('https'); const readline = require('readline'); const { spawnSync } = require('child_process');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; }; const has = (k) => process.argv.includes('--' + k);
const DIR = process.env.LCS_SEO_STATE_DIR || '/var/lib/lcs-seo'; const HOST = 'www.lessoncraftstudio.com'; const LOGS = '/var/log/nginx';
const LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
const LANG = { en: 'English', de: 'German', fr: 'French', es: 'Spanish', pt: 'Portuguese', it: 'Italian', nl: 'Dutch', sv: 'Swedish', da: 'Danish', no: 'Norwegian', fi: 'Finnish' };
const MONTH = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };
const readJ = (f, d) => { try { return JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); } catch { return d; } };
const writeJ = (f, v) => { fs.mkdirSync(DIR, { recursive: true }); fs.writeFileSync(path.join(DIR, f + '.new'), JSON.stringify(v, null, 1)); fs.renameSync(path.join(DIR, f + '.new'), path.join(DIR, f)); };
const LINE = /^(\S+) \S+ - \S+ \[(\d+)\/(\w+)\/(\d+):[^\]]+\] "(\S+) (\S+) [^"]*" (\d{3}) \d+ "([^"]*)" "([^"]*)"/;
const SEARCH = /^https?:\/\/([^/]*\.)?(google|bing|duckduckgo|ecosia|yahoo|qwant|yandex|startpage|brave)\./;
const BOT = /bot|crawl|spider|slurp|preview/i;

function kind(p) {
  const u = p.split('?')[0]; if (p.includes('?')) return 'addresses with a ? in them';
  if (/^\/(robots\.txt|sitemap)/.test(u) || /^\/(_next|images|api|gf|image-library|design-elements)/.test(u) || /\.(js|css|webp|png|jpe?g|svg|json|ico|woff2?|mp3|xml|txt)$/.test(u)) return 'files';
  if (/\.pdf$/.test(u)) return 'PDF files'; const m = u.match(/^\/[a-z]{2}\/([a-z-]+)/); return m ? m[1] + ' pages' : 'other addresses';
}
/** One day of the log -> numbers. sm = Set of sitemap paths without a slash at the end. */
function tally(lines, day, sm) {
  const r = { bot: 0, onSitemap: 0, files: 0, status: {}, off: {}, visits: {}, missing: {} };
  for (const l of lines) {
    const bot = l.includes('Googlebot'); if (!bot && !SEARCH.test((l.match(/" \d{3} \d+ "([^"]*)"/) || [])[1] || '')) continue;
    const m = LINE.exec(l); if (!m) continue; const [, ip, d, mon, y, method, p, st, , ua] = m; if (`${y}-${MONTH[mon]}-${d}` !== day) continue;
    if (bot) {
      if (!/^(66\.249\.|192\.178\.)/.test(ip)) continue; const k = kind(p); if (k === 'files') { r.files++; continue; }
      r.bot++; const s = st[0] === '3' && st !== '304' ? '3xx' : st[0] === '5' ? '5xx' : st === '404' ? '404' : 'ok'; r.status[s] = (r.status[s] || 0) + 1;
      if (s === '404') r.missing[p] = (r.missing[p] || 0) + 1;
      if (sm.has(p.replace(/\/$/, ''))) r.onSitemap++; else r.off[k] = (r.off[k] || 0) + 1;
    } else if (!BOT.test(ua) && method === 'GET' && kind(p) !== 'files' && (st === '200' || st === '304')) { const loc = p.slice(1, 3); if (LOCALES.includes(loc)) r.visits[loc] = (r.visits[loc] || 0) + 1; }
  }
  return r;
}
/** The judge: today's numbers + earlier days -> the open faults, in plain words. Pure. */
function judge(t, history, known) {
  const F = []; const add = (key, subject, ...lines) => F.push({ key, subject, lines }); const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  if (t.rules) add('rules', 'The rules for Google are not being renewed', 'The hourly job that keeps hidden copies and PDFs away from Google did not run or failed.', t.rules);
  const prev = history.length ? history[history.length - 1] : null;
  if (prev && prev.sitemap && Math.abs(t.sitemap - prev.sitemap) > prev.sitemap * 0.03 && !(t.expected && Math.abs(t.sitemap - t.expected) <= t.expected * 0.01)) add('sitemap', `The list of pages for Google changed from ${prev.sitemap} to ${t.sitemap} in one day`, t.sitemap < prev.sitemap ? 'Pages have dropped out of the list we give Google.' : 'Many new pages are offered to Google at once. More pages of the same kind weaken the good ones.', 'If this was planned: node scripts/seo/seo-watch.js --accept-sitemap');
  if (t.badPages) add('pages', 'Pages we offer to Google are closed, moved or broken', t.badPages);
  if (t.badLinks && t.badLinks.length) add('links', `Our own pages link to ${t.badLinks.length} addresses that have moved or do not exist`, ...t.badLinks.slice(0, 8));
  const n = t.log.bot;
  if (n >= 500) {
    if (pct(t.log.status['5xx'] || 0, n) > 1) add('errors', 'Google got server errors', `${t.log.status['5xx']} of ${n} visits by Google ended in an error of our server.`);
    if (pct(t.log.status['404'] || 0, n) > 5) add('errors404', 'Google runs into missing pages', `${t.log.status['404']} of ${n} visits by Google ended on a page that does not exist.`, ...Object.keys(t.log.missing).slice(0, 5));
    for (const [k, v] of Object.entries(t.log.off)) if (pct(v, n) > 15 && !known.includes(k)) add('hidden', `Google spends ${pct(v, n)} % of its visits on ${k} that are not for search`, 'These visits are missing for the good pages. The kind of address needs a rule in scripts/seo/build-robots.js.');
  }
  // only visits to pages FOR search count: the copies closed on 24 Dec 2026 made up most of the older totals (14,209 a day) and set the alarm off by themselves
  const last = history.slice(-14).map((h) => h.log && h.log.onSitemap).filter((x) => x > 0); const mean = last.reduce((a, b) => a + b, 0) / (last.length || 1); const seen = t.log.onSitemap;
  if (last.length >= 7 && seen < mean * 0.4) add('silent', 'Google visits our pages for search far less than usual', `${seen} visits to them yesterday, normally about ${Math.round(mean)} a day.`);
  return F;
}
function report(h) {
  const w = h.slice(-7); const b = h.slice(-14, -7); const s = (a, f) => a.reduce((x, d) => x + (f(d) || 0), 0); const L = [];
  const bot = s(w, (d) => d.log.bot); const on = s(w, (d) => d.log.onSitemap); const bot0 = s(b, (d) => d.log.bot); const on0 = s(b, (d) => d.log.onSitemap);
  L.push(`Google's visits: ${bot ? Math.round((100 * on) / bot) : 0} % went to pages meant for search (goal: 60 %${bot0 ? `; the week before: ${Math.round((100 * on0) / bot0)} %` : ''}).`);
  L.push(`Pages we offer to Google: ${w.length ? w[w.length - 1].sitemap : 0}.`);
  const all = s(w, (d) => Object.values(d.log.visits).reduce((x, y) => x + y, 0)); const all0 = s(b, (d) => Object.values(d.log.visits).reduce((x, y) => x + y, 0));
  L.push(`Visitors from search engines: about ${Math.round(all / (w.length || 1))} a day${b.length === 7 ? ` (the week before: ${Math.round(all0 / 7)})` : ''}.`);
  L.push('Per language, a day: ' + LOCALES.map((l) => [l, Math.round(s(w, (d) => d.log.visits[l]) / (w.length || 1)), b.length === 7 ? Math.round(s(b, (d) => d.log.visits[l]) / 7) : null]).sort((x, y) => y[1] - x[1]).map(([l, n, o]) => `${LANG[l]} ${n}${o === null ? '' : ` (${o})`}`).join(', ') + '.');
  const off = {}; for (const d of w) for (const [k, v] of Object.entries(d.log.off)) off[k] = (off[k] || 0) + v; const top = Object.entries(off).sort((x, y) => y[1] - x[1]).slice(0, 3);
  if (top.length) L.push('Where the other visits of Google went: ' + top.map(([k, v]) => `${k} ${Math.round((100 * v) / bot)} %`).join(', ') + '.');
  return L;
}
const agent = new https.Agent({ keepAlive: true, maxSockets: 4 });
const get = (p, method = 'GET') => new Promise((res) => { const q = https.request({ agent, method, host: '127.0.0.1', servername: HOST, rejectUnauthorized: false, path: p, timeout: 60000, headers: { Host: HOST } }, (r) => { let b = ''; r.setEncoding('utf8'); r.on('data', (x) => { b += x; }); r.on('end', () => res({ s: r.statusCode, b, to: r.headers.location })); }); q.on('timeout', () => q.destroy()); q.on('error', () => res({ s: 0, b: '' })); q.end(); });
const pick = (a, n) => { const c = [...a]; const o = []; while (c.length && o.length < n) o.push(c.splice(Math.floor(Math.random() * c.length), 1)[0]); return o; };

const PAGES = +arg('pages', 6); const LINKS = +arg('links', 900); // a wide run by hand: --links-only --pages=60 --links=20000
async function measure(day) {
  const sm = new Set(); for (let i = 0; i <= 10; i++) { const r = await get(`/sitemap/${i}.xml`); if (r.s !== 200) throw new Error(`sitemap ${i} answered ${r.s}`); for (const m of r.b.matchAll(/<loc>https:\/\/[^/]+([^<]*)/g)) sm.add(m[1].replace(/\/$/, '')); }
  if (sm.size < 20000) throw new Error(`the sitemap holds only ${sm.size} pages`);
  const t = { day, sitemap: sm.size };
  const job = '/var/log/lessoncraftstudio-noindex-exempt.log'; const age = (Date.now() - fs.statSync(job).mtimeMs) / 36e5; const tail = fs.readFileSync(job, 'utf8').trim().split('\n').slice(-12); const from = tail.map((l) => l.includes('robots')).lastIndexOf(true);
  const robots = (Date.now() - fs.statSync('/var/www/lcs-media/seo/robots.txt').mtimeMs) / 36e5; const wrong = (from < 0 ? tail : tail.slice(from)).filter((l) => /* the latest run only */ /WARN|ERROR|denied|Error/.test(l));
  if (age > 3 || robots > 3 || wrong.length) t.rules = wrong[0] || `Last renewed ${Math.round(Math.max(age, robots))} hours ago.`;
  const c = spawnSync('node', [path.join(__dirname, 'check-sitemap-urls.js'), '--origin=127.0.0.1'], { encoding: 'utf8', maxBuffer: 5e7 }); if (c.status === 1) t.badPages = c.stdout.trim().split('\n').slice(-8).join(' | ').slice(0, 900);
  // links: 6 pages of every kind, every address they link to
  const by = {}; for (const u of sm) { const k = u.split('/')[2] || 'home'; (by[k] = by[k] || []).push(u); } const links = new Map();
  for (const p of [...LOCALES.flatMap((l) => ['/' + l, `/${l}/worksheets`, `/${l}/topic`]), ...Object.values(by).flatMap((a) => pick(a, PAGES))]) { const r = await get(p); for (const m of r.b.replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/<a\b[^>]*\bhref="(?:https:\/\/www\.lessoncraftstudio\.com)?(\/[^"#?]*)/g)) if (!links.has(m[1])) links.set(m[1], p); }
  t.badLinks = []; for (const [u, from] of pick(links, LINKS)) { if (/^\/(api|_next|cdn-cgi)\//.test(u)) continue; let r = await get(u, 'HEAD'); if (r.s === 405) r = await get(u); if (r.s === 0 || r.s >= 500) r = await get(u); if (r.s === 404 || r.s === 410 || r.s >= 500 || (r.s >= 300 && r.s < 400 && !/\/(auth|account|workspace)/.test(u))) t.badLinks.push(`${u} (${r.s}), linked on ${from}`); } t.linksChecked = Math.min(links.size, LINKS);
  if (has('links-only')) { console.log(`${t.linksChecked} of ${links.size} links checked, ${t.badLinks.length} faults\n` + t.badLinks.join('\n')); process.exit(0); }
  const files = fs.readdirSync(LOGS).filter((f) => /^access\.log(\.\d+(\.gz)?)?$/.test(f)).filter((f) => fs.statSync(path.join(LOGS, f)).mtimeMs >= Date.parse(day + 'T00:00:00Z')).sort((a, b) => fs.statSync(path.join(LOGS, a)).mtimeMs - fs.statSync(path.join(LOGS, b)).mtimeMs).slice(0, 2);
  const lines = []; for (const f of files) { const s = fs.createReadStream(path.join(LOGS, f)); for await (const l of readline.createInterface({ input: f.endsWith('.gz') ? s.pipe(zlib.createGunzip()) : s })) if (l.includes('Googlebot') || /google\.|bing\.|duckduckgo\.|ecosia\.|yahoo\.|qwant\.|yandex\.|startpage\.|brave\./.test(l)) lines.push(l); }
  t.log = tally(lines, day, sm); return t;
}
/** Kinds of address that already have their rule; Google needs weeks to stop visiting them. They stand in the Monday report. */
const KNOWN = ['decks pages', 'PDF files', 'worksheets pages'];

async function main() {
  const day = arg('day', new Date(Date.now() - 864e5).toISOString().slice(0, 10)); const history = readJ('history.json', []).filter((d) => d.day !== day);
  let t; let faults;
  try { t = await measure(day); t.expected = readJ('expected.json', {}).sitemap; faults = judge(t, history, KNOWN); } catch (e) { faults = [{ key: 'watch', subject: 'The daily SEO watch could not measure', lines: [e.message] }]; }
  if (t) { const h = { ...t }; delete h.badPages; h.badLinks = (t.badLinks || []).length; h.log = { ...t.log, missing: undefined }; history.push(h); writeJ('history.json', history.sort((a, b) => (a.day < b.day ? -1 : 1)).slice(-400)); }
  const open = readJ('open.json', {}); const next = {}; for (const f of faults) next[f.key] = { since: (open[f.key] || {}).since || new Date().toISOString(), subject: f.subject, lines: f.lines }; writeJ('open.json', next);
  const rep = report(history); const txt = [`SEO watch ${day}: ${faults.length ? faults.length + ' FAULT(S) OPEN' : 'no faults'}`, ...faults.map((f) => `FAULT ${f.key}: ${f.subject} :: ${f.lines.join(' | ')}`), ...rep, t ? `${t.linksChecked} links checked` : ''].join('\n'); fs.mkdirSync(DIR, { recursive: true }); fs.writeFileSync(path.join(DIR, 'latest.txt'), txt + '\n'); console.log(txt);
  if (has('no-mail')) return; const { notify, clear, sendMail } = require('../ops/notify-operator.js');
  for (const f of faults) await notify({ key: 'seo-' + f.key, subject: 'Google visibility: ' + f.subject, lines: [...f.lines, 'What to do: tell Claude "fix the SEO alert". New releases are refused after two days until it is repaired.'] });
  for (const k of Object.keys(open)) if (!next[k]) await clear('seo-' + k);
  if (has('report') || new Date().getUTCDay() === 1) await sendMail('Google visibility: the week in short', [...rep, faults.length ? `Open faults: ${faults.map((f) => f.subject).join('; ')}.` : 'No open faults. Nothing for you to do.']);
}
function lock() {
  const old = Object.values(readJ('open.json', {})).filter((f) => Date.now() - Date.parse(f.since) > 2 * 864e5); if (!old.length) { console.log('SEO watch: nothing open for two days or more'); return; }
  old.forEach((f) => console.error(`SEO FAULT OPEN SINCE ${f.since.slice(0, 10)}: ${f.subject} :: ${f.lines.join(' | ')}`)); console.error('Repair it, or for an urgent release: SEO_OVERRIDE=1'); process.exit(1);
}
function selfTest() {
  const t = (n, c) => { if (!c) { console.error('SELF-TEST FAILED: ' + n); process.exitCode = 1; } };
  const L = (p, st, ua, ref = '-', ip = '66.249.77.1') => `${ip} 1.1.1.1 - - [23/Dec/2026:00:00:12 +0000] "GET ${p} HTTP/2.0" ${st} 183 "${ref}" "${ua}" cf=x`; const G = 'Mozilla/5.0 (compatible; Googlebot/2.1)';
  const sm = new Set(['/sv/worksheets/a', '/en/decks/b']); const r = tally([L('/sv/worksheets/a', 200, G), L('/en/decks/b/', 200, G), L('/en/decks/c/c-printable.pdf', 200, G), L('/en/x', 404, G), L('/sv/worksheets/a', 200, G, '-', '9.9.9.9'), L('/sv/worksheets/a', 200, 'Firefox', 'https://www.google.se/', '5.5.5.5'), L('/sv/worksheets/a', 200, 'Firefox', 'https://example.com/?q=google.', '5.5.5.5'), L('/images/x.webp', 200, G)], '2026-12-23', sm);
  t('counts Google on and off the sitemap, not fakes', r.bot === 4 && r.onSitemap === 2 && r.off['PDF files'] === 1 && r.status['404'] === 1); t('counts people from search only', r.visits.sv === 1); t('another day is not counted', tally([L('/sv/worksheets/a', 200, G)], '2026-12-22', sm).bot === 0);
  const ok = { sitemap: 1000, log: { bot: 1000, onSitemap: 700, status: { ok: 1000 }, off: { 'decks pages': 300 }, missing: {} }, badLinks: [] }; const H = Array.from({ length: 14 }, () => ({ sitemap: 1000, log: { bot: 1000, onSitemap: 600, off: {}, visits: { sv: 10 } } })); const keys = (x, h = H) => judge(x, h, KNOWN).map((f) => f.key).join();
  t('a good day has no fault', keys(ok) === ''); t('rules', keys({ ...ok, rules: 'x' }) === 'rules'); t('sitemap', keys({ ...ok, sitemap: 900 }) === 'sitemap' && keys({ ...ok, sitemap: 1100 }) === 'sitemap' && keys({ ...ok, sitemap: 900, expected: 900 }) === ''); t('pages', keys({ ...ok, badPages: 'x' }) === 'pages'); t('links', keys({ ...ok, badLinks: ['/a (308)'] }) === 'links');
  t('errors', keys({ ...ok, log: { ...ok.log, status: { '5xx': 30 } } }) === 'errors' && keys({ ...ok, log: { ...ok.log, status: { 404: 90 } } }) === 'errors404'); t('a new kind of address', keys({ ...ok, log: { ...ok.log, off: { 'copies pages': 200 } } }) === 'hidden'); t('silence on the pages for search', keys({ ...ok, log: { ...ok.log, onSitemap: 230 } }) === 'silent' && keys({ ...ok, log: { ...ok.log, onSitemap: 250 } }) === ''); t('closed copies that stay away are no fault', keys({ ...ok, log: { ...ok.log, bot: 700, off: {} } }) === ''); t('the report reads', report(H.map((d) => d)).length >= 4);
  if (!process.exitCode) console.log('self-test ok');
}
async function backfill() {
  const sm = new Set(); for (let i = 0; i <= 10; i++) for (const m of (await get(`/sitemap/${i}.xml`)).b.matchAll(/<loc>https:\/\/[^/]+([^<]*)/g)) sm.add(m[1].replace(/\/$/, ''));
  const byDay = {}; for (const f of fs.readdirSync(LOGS).filter((x) => /^access\.log(\.\d+(\.gz)?)?$/.test(x))) { const s = fs.createReadStream(path.join(LOGS, f)); for await (const l of readline.createInterface({ input: f.endsWith('.gz') ? s.pipe(zlib.createGunzip()) : s })) { if (!l.includes('Googlebot') && !/google\.|bing\.|duckduckgo\.|ecosia\.|yahoo\.|qwant\.|yandex\.|startpage\.|brave\./.test(l)) continue; const m = l.match(/\[(\d+)\/(\w+)\/(\d+):/); if (m) { const d = `${m[3]}-${MONTH[m[2]]}-${m[1]}`; (byDay[d] = byDay[d] || []).push(l); } } }
  const today = new Date().toISOString().slice(0, 10); const have = new Set(readJ('history.json', []).map((d) => d.day)); const add = Object.keys(byDay).sort().slice(1).filter((d) => d < today && !have.has(d)).map((d) => ({ day: d, sitemap: 0, log: { ...tally(byDay[d], d, sm), missing: undefined } }));
  writeJ('history.json', [...readJ('history.json', []), ...add].sort((a, b) => (a.day < b.day ? -1 : 1))); console.log(add.map((d) => `${d.day}: Google ${d.log.bot}, on pages for search ${d.log.onSitemap}, visitors ${Object.values(d.log.visits).reduce((a, b) => a + b, 0)}`).join('\n'));
}
if (has('backfill')) backfill().then(() => process.exit(0)); else if (has('self-test')) selfTest(); else if (has('lock')) lock(); else if (has('accept-sitemap')) { (async () => { let n = 0; for (let i = 0; i <= 10; i++) n += [...(await get(`/sitemap/${i}.xml`)).b.matchAll(/<loc>/g)].length; writeJ('expected.json', { sitemap: n }); console.log('accepted: ' + n); process.exit(0); })(); } else main().then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });
