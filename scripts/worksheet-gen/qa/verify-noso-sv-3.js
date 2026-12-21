/**
 * qa/verify-noso-sv-3.js — the gate of Batch NOSO-3 (Swedish NO and SO, åk 3, 2026-12-21).
 *
 *   node qa/verify-noso-sv-3.js [--ids=G3-215,…] [--seeds=200] [--copies=2] [--no-render]
 *
 * A. registry: every NOSO-3 type loads, has three levels, a unique Swedish title (≤ 70) and a Swedish line per level; a new
 *    type refuses other languages; a type made Swedish still builds its own language, without a Swedish page in it.
 * B. pictures of the banks: on disk, never black and white.
 * C. pages × seeds: one right option per row and it is the stamped key; one item never carries two different keys in a
 *    type (the bank contradicts itself), nor stands twice on a page; numbered cards never printed in their order; a row's
 *    right option is not the same one copy after copy; levels differ; no English; a teacher page; no open drawing slot.
 * D. render through the print pipeline: verify (stack 620-740, fit, footer) and lints clean, code drawings on the palette.
 * E. poisons against a clean control.
 * The FACTS are read by the Swedish teacher over the full text dump with every key (REVIEW-NOSO3-sv.tsv).
 */
'use strict';
const path = require('path'), fs = require('fs');
const WG = path.join(__dirname, '..');
const opt = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '200')), COPIES = Number(opt('copies', '2')), ONLY = opt('ids', '').split(',').filter(Boolean);
const { loadAllTypes } = require(path.join(WG, 'lib', 'load-types.js'));
const { makeRng } = require(path.join(WG, 'lib', 'rng.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const LI = require(path.join(WG, 'i18n', 'level-instructions.json')), SV = require(path.join(WG, 'i18n', 'strings.sv.json')), EN = require(path.join(WG, 'i18n', 'strings.en.json'));
const ENGLISH = /(?<!\p{L})(the|and|with|circle|check|color|draw|write|cut out|glue|which|your|long ago|today|because|people|nature|before|after|stuck|seeds?|distance|carpet|sandpaper|der|und|nicht|kreuze|schreibe|richtig|falsch)(?!\p{L})/iu;
const BW = /(?:^|[\s_])(bw|sw|bn|nb|zw|sh|pb|mv|sv)(?:[\s_]\d+)?$/i;
const T = loadAllTypes().filter((t) => t.noso3 && (!ONLY.length || ONLY.includes(t.id)));
const byId = Object.fromEntries(T.map((t) => [t.id, t]));
const isNew = (t) => JSON.stringify(t.onlyLocales) === '["sv"]';
const fails = [], fail = (m) => fails.push(m);
const norm = (s) => String(s).replace(/[\u00ad\u2060]/g, '').replace(/\s+/g, ' ').trim();
const build = (t, lv, v, locale = 'sv') => t.build({ theme: null, difficulty: lv, locale, unit: null }, { rng: makeRng('nos3-' + v + '|' + t.id + '|' + lv), variant: v, seedVariant: v });
const textOf = (h) => { const $ = cheerio.load(h, null, false); $('style,script').remove(); $('div,span,td,p').append(' '); return norm($.root().text()); };
function itemsOf(html) {
  const $ = cheerio.load(html, null, false); $('svg text').remove(); const out = [];
  $('[data-c3-item]').each((i, e) => {
    const el = $(e), card = el.hasClass('l2-card') ? el : (el.closest('.l2-card').length ? el.closest('.l2-card') : el);
    const c = card.clone(); c.find('[data-c3-opt]').each((j, o) => { const x = $(o); (x.parent().is('label') ? x.parent() : x).remove(); });
    const opts = el.find('[data-c3-opt]').map((j, o) => ({ lab: $(o).attr('data-c3-opt'), right: $(o).attr('data-c3-right') === '1' })).get();
    let q = norm(c.text()); for (const o of opts.slice().reverse()) if (q.endsWith(o.lab)) q = norm(q.slice(0, -o.lab.length));
    const icons = []; card.find('[data-s1-icon],[data-s1-art],img').each((j, x) => { const a = $(x).attr('data-s1-icon') || $(x).attr('data-s1-art') || (/([\w-]+)@\dx\.webp/.exec($(x).attr('src') || '') || [])[1]; if (a) icons.push(a); });
    out.push({ id: el.attr('data-c3-item'), key: el.attr('data-c3-key'), q, icons, opts });
  });
  return out;
}
/** one built page; known = the type's item → key memory */
function checkPage(t, out, known) {
  const f = [], html = out.bodyHtml, items = itemsOf(html), seen = new Set();
  for (const it of items) {
    if (it.opts.length) { const r = it.opts.filter((o) => o.right); if (r.length !== 1) f.push(`${it.id} has ${r.length} right options`); else if (r[0].lab !== it.key) f.push(`${it.id} the right option «${r[0].lab}» is not its key «${it.key}»`);
      if (new Set(it.opts.map((o) => o.lab)).size !== it.opts.length) f.push(`${it.id} prints an option twice`); }
    const ident = it.id.replace(/\d+$/, '') + '|' + it.q + ' ' + it.icons.join(' ');
    if (it.q && seen.has(ident)) f.push(`«${it.q}» twice on the page`); seen.add(ident);
    if (it.opts.length && it.q && known) { const k = it.q + '|' + it.icons.join(' ') + '|' + it.opts.map((o) => o.lab).sort().join('/'); if (known.has(k) && known.get(k) !== it.key) f.push(`«${it.q}» is stamped «${it.key}» here and «${known.get(k)}» on another copy`); known.set(k, it.key); }
  }
  const groups = {}; items.filter((x) => !x.opts.length && /^\d+$/.test(x.key || '')).forEach((x) => { const g = x.id.replace(/\d+$/, ''); (groups[g] = groups[g] || []).push(+x.key); });
  for (const [g, k] of Object.entries(groups)) if (k.length > 2 && k.every((x, i) => x === i + 1)) f.push(`the numbers of «${g}» are printed in their order`);
  const e = ENGLISH.exec(textOf(html)); if (e) f.push(`English or German on a Swedish page («${e[0]}»)`);
  if (!t.nosoSwedish && !(out.extraPages || []).length) f.push('no teacher page');
  for (const p of out.extraPages || []) { const e2 = ENGLISH.exec(textOf(p.bodyHtml)); if (e2) f.push(`English or German on the teacher page («${e2[0]}»)`); }
  if (/data-ns-slot/.test(html) && !t.nosoWaits) f.push('an open drawing slot');
  if (t.nosoWaits) f.push('the type still waits for drawings');
  if (/<img[^>]+src="[^"]*\/(?:[^/"]*[\s_](?:bw|sw)(?:[\s_]\d+)?)\//i.test(html)) f.push('a black-and-white picture');
  return f;
}
function tells(pages) {
  const f = [], pos = {};
  for (const h of pages) itemsOf(h).filter((x) => x.opts.length).forEach((x, i) => { const r = x.opts.findIndex((o) => o.right); pos[i] = pos[i] || {}; pos[i][r] = (pos[i][r] || 0) + 1; });
  for (const [i, c] of Object.entries(pos)) { const n = Object.values(c).reduce((a, b) => a + b, 0), k = Object.keys(c).length, top = Math.max(...Object.values(c)) / n; if (n >= 20 && top > (k <= 2 ? 0.8 : k === 3 ? 0.7 : 0.6)) f.push(`row ${+i + 1} has the same right option in ${Math.round(top * 100)}% of copies`); }
  return f;
}
function partA() {
  const titles = new Map(); for (const [k, v] of Object.entries(SV)) if (v && v.title) { const x = v.title.trim().toLowerCase(); titles.set(x, (titles.get(x) || []).concat(k)); }
  for (const t of T) {
    const s = SV[t.id]; if (!s || !s.title) { fail(`A ${t.id}: no Swedish title`); continue; }
    if (s.title.length > 70) fail(`A ${t.id}: title over 70`);
    if (titles.get(s.title.trim().toLowerCase()).length > 1) fail(`A ${t.id}: TITLE_NON_UNIQUE`);
    if (Object.keys(t.difficulty).join() !== '1,2,3') fail(`A ${t.id}: levels`);
    const ls = [1, 2, 3].map((l) => ((LI[t.id] || {})[l] || {}).sv); if (ls.some((x) => !x) || new Set(ls).size < 3) fail(`A ${t.id}: a level without its own Swedish line`);
    if (isNew(t)) { if (!EN[t.id]) fail(`A ${t.id}: no English strings`); try { build(t, 2, 1, 'en'); fail(`A ${t.id}: builds an English page`); } catch (e) { if (!/Swedish only/.test(e.message)) fail(`A ${t.id}: ${e.message}`); } }
    else { const l = (t.onlyLocales || ['en']).find((x) => x !== 'sv') || 'en'; try { if (/data-noso3|data-noso-sv/.test(build(t, 2, 1, l).bodyHtml)) fail(`A ${t.id}: the ${l} build prints the Swedish page`); } catch (e) { fail(`A ${t.id}: the ${l} build broke (${e.message.slice(0, 120)})`); } }
  }
}
function partB(banks) {
  const f = [];
  const file = (p) => { const [th, n] = p.split('/'); return ['themes-512', 'themes'].some((d) => ['@3x.webp', '@2x.webp', '.webp', '.png'].some((x) => fs.existsSync(path.join(WG, 'cache', d, th, n + x)))); };
  const walk = (x, w) => { if (!x || typeof x !== 'object') return; if (typeof x.pic === 'string') { if (!file(x.pic)) f.push(`B ${w}: ${x.pic} is not in the library`); if (BW.test(x.pic.split('/')[0])) f.push(`B ${w}: ${x.pic} is black and white`); } for (const [k, v] of Object.entries(x)) walk(v, w + '.' + k); };
  (banks || ['no', 'so'].map((h) => require(path.join(WG, 'data', 'noso', `noso-sv-3-${h}.js`)))).forEach((b) => walk(b, 'bank'));
  return f;
}
function partC() {
  let n = 0;
  for (const t of T) { const known = new Map(), sk = {};
    for (const lv of [1, 2, 3]) { const hs = [];
      for (let v = 1; v <= (t.nosoSwedish ? Math.min(SEEDS, 40) : SEEDS); v++) { let o; try { o = build(t, lv, v); } catch (e) { fail(`C ${t.id} L${lv} v${v}: ${e.message.slice(0, 200)}`); break; }
        n++; const f = checkPage(t, o, known); if (f.length) { fail(`C ${t.id} L${lv} v${v}: ${f.slice(0, 2).join(' | ')}`); break; } hs.push(o.bodyHtml); if (v === 1) sk[lv] = textOf(o.bodyHtml).replace(/\d+/g, '#'); }
      tells(hs).forEach((m) => fail(`C ${t.id} L${lv}: ${m}`)); }
    if (sk[1] && new Set(Object.values(sk)).size < 3) fail(`C ${t.id}: two levels print the same page`); }
  return n;
}
async function partD(list = T, mutate) {
  const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), { NS_PAL } = require(path.join(WG, 'types', '_shared', 'noso-sv-1-kit.js'));
  const out = fs.mkdtempSync(path.join(require('os').tmpdir(), 'nos3g-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage(), res = []; let n = 0;
  try { for (const t0 of list) { const t = mutate ? Object.assign(Object.create(Object.getPrototypeOf(t0)), t0, { build(a, c) { const r = t0.build.call(this, a, c); return { ...r, bodyHtml: mutate(r.bodyHtml) }; } }) : t0;
    for (const lv of [1, 2, 3]) for (let v = 1; v <= (mutate ? 1 : COPIES); v++) { n++; let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'sv', strings: withLevelInstruction(resolveStrings(t0.id, 'sv', t0), t0.id, lv, 'sv'), variant: v, page, outDir: out, baseName: `${t0.id}-${lv}-${v}` }); } catch (e) { res.push(`D ${t0.id} L${lv} v${v}: ${e.message.slice(0, 200)}`); continue; }
      const f = [].concat(r.qa.lints || [], r.qa.verify || []);
      const pal = await page.evaluate((P) => { const ok = new Set(P.map((x) => x.toUpperCase())), b = new Set(); document.querySelectorAll('svg[data-lcs-prim="ns-art"] [fill], svg[data-lcs-prim="ns-art"] [stroke]').forEach((e) => { for (const a of ['fill', 'stroke']) { const c = (e.getAttribute(a) || '').toUpperCase(); if (c.startsWith('#') && !ok.has(c)) b.add(c); } }); return [...b]; }, [...(Array.isArray(NS_PAL) ? NS_PAL : NS_PAL instanceof Set ? NS_PAL : Object.values(NS_PAL))]);
      if (pal.length) f.push(`a code drawing off its palette (${pal.join(' ')})`);
      f.forEach((m) => res.push(`D ${t0.id} L${lv} v${v}: ${m}`)); } }
  } finally { await browser.close(); fs.rmSync(out, { recursive: true, force: true }); }
  return { res, n };
}
async function partE() {
  const t = T.find((x) => !x.nosoSwedish && x.nosoMode && itemsOf(build(x, 2, 3).bodyHtml).some((i) => i.opts.length) && !checkPage(x, build(x, 2, 3)).length); if (!t) return fail('E no control page');
  const ctl = build(t, 2, 3), P = (name, got, want) => { if (!got.some((m) => want.test(m))) fail(`E poison survived: ${name} (${got.slice(0, 2).join(' | ')})`); else console.log('  killed ' + name); };
  const h = (fn) => ({ ...ctl, bodyHtml: fn(ctl.bodyHtml) });
  P('a second right option', checkPage(t, h((x) => x.replace(/data-c3-right="0"/, 'data-c3-right="1"'))), /right options/);
  P('a wrong stamp', checkPage(t, h((x) => { const k = itemsOf(x).find((i) => i.opts.length).key; return x.replace(`data-c3-key="${k}"`, 'data-c3-key="fel"'); })), /is not its key/);
  P('English on the page', checkPage(t, h((x) => x.replace(/<\/div>$/, '<span>Circle the tree.</span></div>'))), /English/);
  P('German on the teacher page', checkPage(t, { ...ctl, extraPages: [{ title: 'x', bodyHtml: '<p>Kreuze an</p>' }] }), /teacher page/);
  P('an open slot', checkPage(t, h((x) => x + '<div data-ns-slot="x">Teckning kommer: x</div>')), /open drawing slot/);
  P('no teacher page', checkPage(t, { ...ctl, extraPages: [] }), /no teacher page/);
  { const k = new Map(); checkPage(t, ctl, k); for (const [a] of k) k.set(a, 'annat'); P('an item with two keys', checkPage(t, ctl, k), /on another copy/); }
  P('one answer in every copy', tells(Array(30).fill(ctl.bodyHtml)), /same right option/);
  { const o = T.map((x) => [1, 2, 3].map((l) => [x, build(x, l, 1)])).flat().find(([, b]) => { const g = itemsOf(b.bodyHtml).filter((i) => !i.opts.length && /^\d+$/.test(i.key || '')); return g.length > 2 && new Set(g.map((i) => i.id.replace(/\d+$/, ''))).size === 1; });
    if (o) { let n = 0; P('number cards in their order', checkPage(o[0], { ...o[1], bodyHtml: o[1].bodyHtml.replace(/data-c3-key="\d+"/g, () => `data-c3-key="${++n}"`) }), /in their order/); } }
  P('a missing picture', partB([{ x: { pic: 'tree/finnsinte' } }]), /not in the library/);
  P('a black-and-white picture', partB([{ x: { pic: 'animals bw/cat' } }]), /black and white/);
  if (!process.argv.includes('--no-render')) { const r = await partD([t], (x) => x.replace(/justify-content:space-between;gap:9px">/, 'justify-content:space-between;gap:9px"><div data-dk-box style="height:900px;flex-shrink:0">x</div>')); P('a page that runs over', r.res, /./); }
}
(async () => {
  console.log(`NOSO-3: ${T.length} types`); partA(); partB().forEach(fail); console.log('C ' + partC() + ' pages built');
  if (!process.argv.includes('--no-render')) { const d = await partD(); d.res.forEach(fail); console.log('D ' + d.n + ' pages rendered'); }
  await partE();
  fails.slice(0, 60).forEach((m) => console.log('FAIL ' + m)); console.log(fails.length ? `${fails.length} FAILURES` : 'PASS'); process.exit(fails.length ? 1 : 0);
})();
