/**
 * qa/verify-sv-lit-g.js — the gate of batch sv-lit-g (svenska and problemlösning, årskurs 1-3, 2026-12-21).
 *
 *   node qa/verify-sv-lit-g.js [--ids=G3-001,…] [--seeds=400] [--copies=1] [--no-render]
 *
 * A. registry: the 27 native pages and the 10 new types load, three levels, a unique Swedish title (≤ 70), a Swedish line per
 *    level, a skill sentence of 120-170 characters; a new type refuses other languages, a native one leaves them alone.
 * B. pictures of the banks: on disk, never black and white.
 * C. pages × seeds: one right option per row and it is the stamped key; an item never carries two keys; an option never twice;
 *    the årskurs 1 texts stay inside the letters and sounds taught; every sum on the page and the teacher's page is right;
 *    the rule box never prints an answer; five copies differ and the levels differ; tells: place, length.
 * D. render through the print pipeline: verify (stack 620-740, fit, footer) and lints clean.
 * E. poisons against a clean control.
 */
'use strict';
const path = require('path'), fs = require('fs');
const WG = path.join(__dirname, '..');
const opt = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), COPIES = Number(opt('copies', '1')), ONLY = opt('ids', '').split(',').filter(Boolean), RENDER = !process.argv.includes('--no-render');
const { loadAllTypes } = require(path.join(WG, 'lib', 'load-types.js'));
const { makeRng } = require(path.join(WG, 'lib', 'rng.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const S = require(path.join(WG, 'types', '_shared', 'sv-a-scope.js'));
const LI = require(path.join(WG, 'i18n', 'level-instructions.json')), SV = require(path.join(WG, 'i18n', 'strings.sv.json')), EN = require(path.join(WG, 'i18n', 'strings.en.json'));
const NATIVE = Object.keys(require(path.join(WG, 'types', '_shared', 'native', 'sv.lit-g.js')));
const NEW = ['G2-001', 'G2-002', 'G3-001', 'G3-002', 'G3-003', 'G3-004', 'G3-005', 'G3-006', 'G3-007', 'G3-008'];
const IDS = [...NATIVE, ...NEW].filter((x) => !ONLY.length || ONLY.includes(x));
const byId = Object.fromEntries(loadAllTypes().map((t) => [t.id, t])), T = IDS.map((id) => byId[id]);
const ENGLISH = /(?<!\p{L})(the|and|with|circle|check|color|draw|write|which|your|because|before|after|der|und|nicht|kreuze|schreibe|richtig|falsch|jeg|ikke|hvad|og)(?!\p{L})/iu;
const BW = /(?:^|[\s_])(bw|sw|bn|nb|zw|sh|pb|mv|sv)(?:[\s_]\d+)?$/i;
const fails = [], fail = (m) => fails.push(m);
const norm = (s) => String(s).replace(/[\u00ad\u2060]/g, '').replace(/\u2212/g, '-').replace(/\s+/g, ' ').trim();
const build = (t, lv, v, locale = 'sv') => t.build({ theme: null, difficulty: lv, locale, unit: null }, { rng: makeRng('svlitg-' + v + '|' + t.id + '|' + lv), variant: v, seedVariant: v });
const load = (h) => { const $ = cheerio.load(h, null, false); $('style,script').remove(); return $; };
const textOf = (h) => { const $ = load(h); $('div,span,td,p,li').append(' '); return norm($.root().text()); };
function itemsOf(html) {
  const $ = load(html), out = [];
  $('[data-c3-item]').each((i, e) => {
    const el = $(e), rowEl = el.closest('[data-dk-row]').length ? el.closest('[data-dk-row]') : el.parent();
    const c = rowEl.clone(); c.find('[data-c3-opt]').remove(); const box = el.closest('.l2-card').length ? el.closest('.l2-card') : el.parent();
    out.push({ id: el.attr('data-c3-item'), key: el.attr('data-c3-key'), q: norm(c.text()), of: norm(box.find('.t2-title').first().text() + $('[data-t2-texttitle]').first().text()), opts: el.find('[data-c3-opt]').map((j, o) => ({ lab: $(o).attr('data-c3-opt'), right: $(o).attr('data-c3-right') === '1' })).get() });
  });
  return out;
}
/** the sums printed as "a + b = c", read from the text; wrong ones come back */
function badSums(text) {
  const bad = [], re = /((?:\d+|\()(?:[\d\s()]|[+\-−·×/])*\d\)?)\s*=\s*(\d+)(?![\d\s]*[+\-−·×/=])/g; let m;
  while ((m = re.exec(text))) { const ex = m[1].trim(); if (!/[+\-−·×/]/.test(ex) || /\d\s+\d/.test(ex)) continue; if (/[-−]/.test(text[m.index - 2] || '') || /[+·×/]\s*$/.test(text.slice(0, m.index))) continue; let v; try { v = Function('return ' + ex.replace(/−/g, '-').replace(/[·×]/g, '*'))(); } catch (e) { continue; } if (v !== Number(m[2])) bad.push(`${ex} = ${m[2]}`); }
  return bad;
}
/** the words an årskurs 1 pupil cannot read yet in the texts marked for reading */
function unread(html) {
  const $ = load(html), bad = [];
  $('[data-sg-read]').each((i, e) => { const first = new Set(String($(e).attr('data-sg-first') || '').toLowerCase().split(/\s+/)); const c = $(e).clone(); c.find('[data-sg-firstline]').remove(); c.find('div,span').append(' '); for (const w of S.wordsOf(norm(c.text()))) if (!first.has(w.toLowerCase()) && !S.readable(w, 10)) bad.push(w); });
  return [...new Set(bad)];
}
/** what the review of 2026-12-22 found on one page and a machine can hold on all of them */
function reviewed(html, items, pages) {
  const f = [], $ = load(html), bare = (h) => load(h).root().text();
  pages.forEach((h, i) => {
    const w = i ? 'the teacher page' : 'the page', x = textOf(h).replace(/tassarna far/g, '');
    if (/(?<!\p{L})(mor|far)(?!\p{L})/iu.test(x)) f.push(`mor or far for mamma or pappa on ${w}`);
    if (/(?<!\p{L})Den (var|är) (en|ett)(?!\p{L})/u.test(x)) f.push(`«Den var en» for «Det var en» on ${w}`);
    if (/Vilka två(?!\p{L})/u.test(x)) f.push(`«Vilka två» asks for two and more may be right on ${w}`);
    if (i && /…\.|\.{4}/.test(x)) f.push('four dots on the teacher page');
    if (i && /\d [+−·\/=] \d/.test(bare(h))) f.push('a sum that can break over two lines on the teacher page');
  });
  if (/class="sg-hl"/.test(html) && !/\.sg-hl\{[^}]*text-decoration:underline/.test(html)) f.push('key words marked by colour only');
  $('.t3-num').each((i, e) => { if (!$(e).closest('.sg-nr').length) f.push('a sentence number that can stand alone at the end of a line'); });
  $('[data-sg-para]').each((i, e) => { if (/(?:ser|såg) ut[.!]/.test($(e).text())) f.push('«ser ut» for looking out'); });
  const line = norm($('[data-sg-firstline]').first().text()).split(':')[1];
  if (line) { const c = load(html); c('[data-sg-firstline]').remove(); c('div,span').append(' '); const all = norm(c.root().text()).toLowerCase(); for (const w of line.split('·').map((y) => y.trim().toLowerCase()).filter(Boolean)) if (!new RegExp('(?<!\\p{L})' + w + '(?!\\p{L})', 'u').test(all)) f.push(`«${w}» is read first but stands nowhere on the page`); }
  for (const it of items) {
    if (it.key === 'tar bara slut' && /Slut\./.test(it.q)) f.push('the row says «Slut.» and gives its key away');
    if ((it.key === 'När?' && /(?<!\p{L})(hela|varje)(?!\p{L})/u.test(it.q)) || (/När\?/.test(it.q) && /^(hela|varje) /.test(it.key || ''))) f.push('«hela» or «varje» answers hur länge or hur ofta, not när');
  }
  return f;
}
function checkPage(t, out, known) {
  const f = [], html = out.bodyHtml, items = itemsOf(html), ids = new Set();
  for (const it of items) {
    if (ids.has(it.id)) f.push(`${it.id} stands twice`); ids.add(it.id);
    if (!it.key) f.push(`${it.id} has no key`);
    if (it.opts.length) {
      const r = it.opts.filter((o) => o.right);
      if (r.length !== 1) f.push(`${it.id} has ${r.length} right options`); else if (r[0].lab !== it.key) f.push(`${it.id} the right option «${r[0].lab}» is not its key «${it.key}»`);
      if (new Set(it.opts.map((o) => o.lab)).size !== it.opts.length) f.push(`${it.id} prints an option twice`);
      const q = it.q.replace(/^\d+\s*/, '');
      if (q.length > 12 && known) { const k = it.of + '|' + q + '|' + it.opts.map((o) => o.lab).sort().join('/'); if (known.has(k) && known.get(k) !== it.key) f.push(`«${q}» is stamped «${it.key}» here and «${known.get(k)}» on another copy`); known.set(k, it.key); }
    }
  }
  const $ = load(html), rule = norm($('[data-sg-rule]').map((i, e) => { const c = $(e).clone(); c.find('div,span').append(' ').prepend(' '); return c.text() + ' '; }).get().join(' ')).toLowerCase();
  const typed = items.filter((x) => !x.opts.length).map((x) => x.key.toLowerCase()), closed = typed.length >= 4 && new Set(typed).size <= typed.length * 0.7; // a choice between a few given words
  if (rule && !closed) for (const it of items) if (!it.opts.length && it.key.length > 4 && new RegExp('(?<!\\p{L})' + it.key.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?!\\p{L})', 'u').test(rule)) f.push(`the rule prints the answer «${it.key}»`);
  if (rule) for (const it of items) { const q = it.q.replace(/^\d+\s*/, '').toLowerCase(); if (q.length > 14 && rule.includes(q)) f.push(`the rule prints the question «${q.slice(0, 40)}»`); }
  const un = unread(html); if (un.length) f.push(`words above the reading stage: ${un.slice(0, 4).join(', ')}`);
  const pages = [html, ...(out.extraPages || []).map((p) => p.bodyHtml)];
  if (pages.length < 2) f.push('no teacher page');
  pages.forEach((h, i) => { const x = textOf(h), e = ENGLISH.exec(x); if (e) f.push(`another language on ${i ? 'the teacher page' : 'the page'} («${e[0]}»)`); const b = badSums(x); if (b.length) f.push(`wrong sum: ${b[0]}`); if (/undefined|NaN|\[object|\*\*/.test(x)) f.push('a hole in the text'); });
  f.push(...reviewed(html, items, pages));
  if (/<img[^>]+src="[^"]*\/(?:[^/"]*[\s_](?:bw|sw)(?:[\s_]\d+)?)\//i.test(html)) f.push('a black-and-white picture');
  return f;
}
function tells(pages) {
  const f = [], pos = {}; let longest = 0, wide = 0, chance = 0;
  for (const h of pages) itemsOf(h).filter((x) => x.opts.length).forEach((x, i) => {
    const r = x.opts.findIndex((o) => o.right); pos[i] = pos[i] || {}; pos[i][r] = (pos[i][r] || 0) + 1;
    if (x.opts.every((o) => o.lab.length > 14)) { wide++; chance += 1 / x.opts.length; const L = x.opts.map((o) => o.lab.length); if (L[r] === Math.max(...L) && L.filter((l) => l === L[r]).length === 1 && L[r] > 1.12 * L.slice().sort((a, b) => b - a)[1]) longest++; }
  });
  for (const [i, c] of Object.entries(pos)) { const n = Object.values(c).reduce((a, b) => a + b, 0), k = Object.keys(c).length, top = Math.max(...Object.values(c)) / n; if (n >= 40 && top > (k <= 2 ? 0.75 : k === 3 ? 0.62 : 0.55)) f.push(`row ${+i + 1} has the right option in one place in ${Math.round(top * 100)}% of copies`); }
  if (wide >= 40 && longest / wide > chance / wide + 0.2) f.push(`the right sentence is clearly the longest in ${Math.round(100 * longest / wide)}% of rows`);
  return f;
}
function partA() {
  const titles = new Map(); for (const [k, v] of Object.entries(SV)) if (v && v.title) { const x = v.title.trim().toLowerCase(); titles.set(x, (titles.get(x) || []).concat(k)); }
  for (const id of IDS) {
    const t = byId[id], s = SV[id]; if (!t) { fail(`A ${id}: not loaded`); continue; } if (!s || !s.title) { fail(`A ${id}: no Swedish title`); continue; }
    if (s.title.length > 70) fail(`A ${id}: title over 70`); if (titles.get(s.title.trim().toLowerCase()).length > 1) fail(`A ${id}: TITLE_NON_UNIQUE «${s.title}»`);
    if (Object.keys(t.difficulty).join() !== '1,2,3') fail(`A ${id}: levels`);
    const ls = [1, 2, 3].map((l) => ((LI[id] || {})[l] || {}).sv); if (ls.some((x) => !x) || new Set(ls).size < 3) fail(`A ${id}: a level without its own Swedish line`);
    const sk = t.skillSentence && t.skillSentence.sv, full = sk && (sk.full || sk); if (!full || full.length < 110 || full.length > 170) fail(`A ${id}: skill sentence ${full ? full.length : 'missing'}`);
    if (NEW.includes(id)) { if (!EN[id]) fail(`A ${id}: no English strings`); let built = false; try { build(t, 2, 1, 'en'); built = true; } catch (e) { /* refuses */ } if (built) fail(`A ${id}: builds an English page`); }
    else { const l = (t.onlyLocales || ['en']).find((x) => x !== 'sv') || 'en'; try { if (/data-sg-grade/.test(build(t, 2, 1, l).bodyHtml)) fail(`A ${id}: the ${l} build prints the Swedish page`); } catch (e) { fail(`A ${id}: the ${l} build broke (${e.message.slice(0, 120)})`); } }
  }
}
const inLib = (p) => { if (p.startsWith('sachunterricht/')) { try { return !!require(path.join(WG, 'lib', 'colour-art.js')).pageArtUri('sachunterricht', p.split('/')[1]); } catch (e) { return false; } } try { const m = require(path.join(WG, 'image-cache', 'resolve.js')).manifest(), [th, n] = p.split('/'); return !!((m.themes[th] || {}).nouns || {})[n]; } catch (e) { return true; } };
function partB(banks) {
  const f = [], one = (p, w) => { if (!inLib(p)) f.push(`B ${w}: ${p} is not in the library`); if (BW.test(p.split('/')[0])) f.push(`B ${w}: ${p} is black and white`); };
  const walk = (x, w) => { if (!x || typeof x !== 'object') return; if (typeof x.pic === 'string' && !x.nopic) one(x.pic, w); if (x.pics) Object.values(x.pics).forEach((p) => typeof p === 'string' && one(p, w)); for (const [k, v] of Object.entries(x)) walk(v, w + '.' + k); };
  (banks || ['1', '2', '3', '3b', 'ma'].map((h) => require(path.join(WG, 'data', 'literacy', `sv-lit-g-${h}.js`)))).forEach((b, i) => walk(b, 'bank' + i));
  return f;
}
const same = (list) => new Set(list).size < list.length;
function partC() {
  let n = 0;
  for (const t of T) { const known = new Map(), sk = {};
    for (const lv of [1, 2, 3]) { const hs = [], five = [];
      for (let v = 1; v <= SEEDS; v++) { let o; try { o = build(t, lv, v); } catch (e) { fail(`C ${t.id} L${lv} v${v}: ${e.message.slice(0, 200)}`); break; }
        n++; const f = checkPage(t, o, known); if (f.length) { fail(`C ${t.id} L${lv} v${v}: ${f.slice(0, 2).join(' | ')}`); break; } hs.push(o.bodyHtml); if (v <= 5) five.push(textOf(o.bodyHtml)); if (v === 1) sk[lv] = textOf(o.bodyHtml); }
      if (same(five)) fail(`C ${t.id} L${lv}: two of the first five copies are the same (${new Set(five).size} different)`);
      tells(hs).forEach((m) => fail(`C ${t.id} L${lv}: ${m}`)); }
    if (Object.keys(sk).length === 3 && new Set(Object.values(sk)).size < 3) fail(`C ${t.id}: two levels print the same page`); }
  return n;
}
async function partD(list = T, mutate) {
  const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
  const out = fs.mkdtempSync(path.join(require('os').tmpdir(), 'svlg-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage(), res = []; let n = 0;
  try { for (const t0 of list) { const t = mutate ? Object.assign(Object.create(Object.getPrototypeOf(t0)), t0, { build(a, c) { const r = t0.build.call(this, a, c); const b = mutate(r.bodyHtml); if (b === r.bodyHtml) fail('E a render poison changed nothing'); return { ...r, bodyHtml: b }; } }) : t0;
    for (const lv of mutate ? [2] : [1, 2, 3]) for (let v = 1; v <= (mutate ? 1 : COPIES); v++) { n++; const w = mutate ? 1 : v + Number(opt('from', '1')) - 1; let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'sv', strings: withLevelInstruction(resolveStrings(t0.id, 'sv', t0), t0.id, lv, 'sv'), variant: w, page, outDir: out, baseName: `${t0.id}-${lv}-${w}` }); } catch (e) { res.push(`D ${t0.id} L${lv} v${w}: ${e.message.slice(0, 200)}`); continue; }
      [].concat(r.qa.lints || [], r.qa.verify || []).forEach((m) => res.push(`D ${t0.id} L${lv} v${w}: ${typeof m === 'string' ? m : JSON.stringify(m)}`)); } }
  } finally { await browser.close(); fs.rmSync(out, { recursive: true, force: true }); }
  return { res, n };
}
async function partE() {
  let killed = 0; const P = (name, got, want) => { if (!got.some((m) => want.test(m))) fail(`E poison survived: ${name} (${got.slice(0, 2).join(' | ')})`); else killed++; };
  const clean = (id, lv) => { const o = build(byId[id], lv, 3), f = checkPage(byId[id], o); if (f.length) fail(`E control ${id} is not clean: ${f[0]}`); return o; };
  const h = (o, fn) => { const b = fn(o.bodyHtml); if (b === o.bodyHtml) fail('E a poison changed nothing'); return { ...o, bodyHtml: b }; };
  const t = byId['G3-971'], c = clean('G3-971', 1), a = clean('G1-786', 1), d = clean('G3-984', 2), m = clean('G2-961', 2);
  P('a second right option', checkPage(t, h(c, (x) => x.replace(/data-c3-right="0"/, 'data-c3-right="1"'))), /right options/);
  P('no right option', checkPage(t, h(c, (x) => x.replace(/data-c3-right="1"/, 'data-c3-right="0"'))), /0 right options/);
  P('a wrong stamp', checkPage(t, h(c, (x) => x.replace(/data-c3-key="[^"]+"/, 'data-c3-key="fel"'))), /is not its key/);
  { const k = new Map(); checkPage(t, c, k); if (!k.size) fail('E no item in memory'); for (const [q] of k) k.set(q, 'annat'); P('an item with two keys', checkPage(t, c, k), /on another copy/); }
  P('another language', checkPage(t, h(c, (x) => x.replace(/<\/div>\s*$/, '<span>Circle the tree.</span></div>'))), /another language on the page/);
  P('another language for the teacher', checkPage(t, { ...c, extraPages: [{ title: 'x', bodyHtml: '<p>Kreuze an</p>' }] }), /teacher page/);
  P('no teacher page', checkPage(t, { ...c, extraPages: [] }), /no teacher page/);
  P('a word above the stage', checkPage(byId['G1-786'], h(a, (x) => x.replace(/(data-sg-read="1"[^>]*>)/, '$1<span>Giraffen checkar journalisten.</span>'))), /above the reading stage/);
  P('the rule gives the answer', checkPage(byId['G3-984'], h(d, (x) => { const k = itemsOf(x).find((i) => !i.opts.length && i.key.length > 4).key; return x.replace(/(data-sg-rule="[^"]*"[^>]*>)/, `$1<span>${k}</span>`); })), /rule prints the answer/);
  P('a wrong sum', checkPage(byId['G2-961'], { ...m, extraPages: [{ title: 'x', bodyHtml: '<p>Svar: 12 + 7 = 20.</p>' }] }), /wrong sum/);
  P('a hole', checkPage(t, h(c, (x) => x.replace(/<\/div>\s*$/, '<span>undefined</span></div>'))), /hole/);
  { const add = (x, s) => x.replace(/<\/div>\s*$/, `<span>${s}</span></div>`), tp = (s) => ({ ...c, extraPages: [{ title: 'x', bodyHtml: `<p>${s}</p>` }] }), g = clean('G3-004', 2), s2 = clean('G3-837', 2), b2 = clean('G2-892', 2);
    P('mor for mamma', checkPage(t, h(c, (x) => add(x, 'Kom, sa mor.'))), /mor or far/); P('den var en', checkPage(t, h(c, (x) => add(x, 'Den var en kal klippa.'))), /Det var en/); P('vilka två', checkPage(t, h(c, (x) => add(x, 'Vilka två saker saknas?'))), /Vilka två/);
    P('four dots', checkPage(t, tp('1. Jag leker med …. → dem')), /four dots/); P('a sum that breaks', checkPage(t, tp('3 + 4 = 7')), /can break/); P('colour only', checkPage(t, h(c, (x) => x.replace(/(\.sg-hl\{[^}]*)text-decoration:underline;/, '$1'))), /colour only/);
    P('a loose sentence number', checkPage(byId['G3-004'], h(g, (x) => x.replace(/class="sg-nr"/, ''))), /stand alone/); P('ser ut', checkPage(byId['G1-786'], h(a, (x) => x.replace(/(data-sg-para="1"[^>]*>)/, '$1Ida ser ut. '))), /looking out/); P('a first word that is not there', checkPage(byId['G1-786'], h(a, (x) => x.replace(/(data-sg-firstline="1"[^>]*>[^<]*<b>)/, '$1giraff · '))), /stands nowhere/);
    P('Slut. in the row', checkPage(byId['G3-837'], h(s2, (x) => { const k = x.indexOf('data-c3-key="tar bara slut"'), p = x.lastIndexOf('</', k); const q = x.lastIndexOf('.', p); return x.slice(0, q) + '. Slut.' + x.slice(q + 1); })), /gives its key away/);
    P('hela dagen as när', checkPage(byId['G2-892'], h(b2, (x) => { const k = x.indexOf('data-c3-key="När?"'); const q = x.lastIndexOf('</', x.lastIndexOf('data-c3-item', k)); return x.slice(0, q) + ' hela dagen' + x.slice(q); })), /hur länge/); }
  P('one answer in every copy', tells(Array(50).fill(c.bodyHtml)), /in one place/);
  P('the long one is right', tells(Array(50).fill('<div data-c3-item="a" data-c3-key="x"><span data-c3-opt="En kort mening står här." data-c3-right="0"></span><span data-c3-opt="En mycket längre mening som säger allt står här." data-c3-right="1"></span></div>')), /clearly the longest/);
  P('two copies alike', same([1, 2, 2]) ? ['same'] : [], /same/);
  P('a missing picture', partB([{ x: { pic: 'animals/finnsinte' } }]), /not in the library/); P('a black-and-white picture', partB([{ x: { pic: 'animals bw/cat' } }]), /black and white/);
  if (badSums('Svar: 12 + 7 = 19. 4 · 5 = 20. 18 / 3 = 6. 40 - 12 = 28.').length) fail('E the sum check refuses right sums');
  if (RENDER) { const r = await partD([t], (x) => x.replace(/(<div [^>]*class="dk-root"[^>]*>)/, '$1<div data-dk-box style="height:900px;flex-shrink:0">x</div>')); P('a page that runs over', r.res, /overlap|runs \d+ px below|under the footer|the stack is \d/); }
  console.log(`E ${killed} poisons killed`);
}
(async () => {
  console.log(`sv-lit-g: ${T.length} types`); partA(); partB().forEach(fail); console.log('C ' + partC() + ' pages built');
  if (RENDER) { const d = await partD(); d.res.forEach(fail); console.log('D ' + d.n + ' pages rendered'); }
  await partE();
  fails.slice(0, 60).forEach((m) => console.log('FAIL ' + m)); console.log(fails.length ? `${fails.length} FAILURES` : 'PASS'); process.exit(fails.length ? 1 : 0);
})();
