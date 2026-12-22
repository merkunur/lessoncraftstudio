/**
 * kit-sv-3b.js — the layout kit of Batch SV-3b (Daily Teaching System Stage F-3, 2026-12-09), Swedish årskurs 3:
 * spelling, word formation and word choice, fact texts and information search, punctuation, oral presentations and
 * conversation, texts for different readers (G3-759 … G3-784). Shared by the four factories ord-sv-3b.js, fakta-sv-3b.js,
 * tala-sv-3b.js and skriva-sv-3b.js. It imports the Batch SV-3a kit (kit-sv-3a.js: school print, labels, cards, the dash,
 * the signs) and edits nothing of it; its own parts are:
 *   pic / picBox     a library colour picture of a bank word of THIS batch (data/literacy/sv-3b.js PICS), stamped
 *                    data-svb-pic and data-s3b-src
 *   textPages        blocks (each { h, html }) laid out on pages of their own, paged by their measured height
 *   choiceRows       a closed group of options in rows (a box to tick, the option in school print)
 *   ringGroup        a closed group of options in pills, in a row (ring the right one)
 *   plainRows        writing rows with one baseline only (handwriting on plain lines)
 *   drawn signs      a wheel (hjul), six faces (glad, arg, ledsen, rädd, förvånad, trött), the keys of a keyboard (skift,
 *                    mellanslag, retur, backsteg, spara), a voice, an eye, a card with keywords
 *   makeType         the type of a page family; s3bVerifyInPage the batch's own page check, run with the Batch K and SV-B
 *                    checks
 * Nothing here reads a picture or the cache while the module loads (pictures resolve at build time).
 */
'use strict';
const K = require('./kit-sv-3a.js');
const B = require('../../data/literacy/sv-3b.js');

const { SVA, SVB, W, T, C, esc, f1, svg, label, readLine, writeRows, tickBox, art, soft } = K;
const src = (p) => { const i = p.indexOf('/'); return require('../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };

const CSS = `
.s3b-key{box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:2.5px solid ${T.ink};border-radius:8px;background:#FFFFFF;box-shadow:0 3px 0 ${T.grid};flex-shrink:0}
.s3b-cell{box-sizing:border-box;border:2px solid ${T.grid};display:flex;align-items:center;justify-content:center;flex-shrink:0}
`;

/* ================================================================ pictures */
function picPath(word) {
  const p = B.PICS[word];
  if (!p) throw new Error(`sv-3b: no picture for "${word}"`);
  return p;
}
const pic = (word, px, attrs = '') => `<img class="ws-icon" data-svb-pic="${esc(word)}" data-s3b-src="${esc(picPath(word))}"${attrs ? ' ' + attrs : ''} src="${src(picPath(word))}" alt="" style="width:${px}px;height:${px}px;display:block;object-fit:contain;flex-shrink:0">`;
const picBox = (word, px, attrs = '') => `<div data-dk-box style="line-height:0;flex-shrink:0">${pic(word, px, attrs)}</div>`;

/* ================================================================ pages of their own */
/** the room an extra page gives (the extra page body, measured: 960 px tall in the A4 frame, title included) */
const PAGE_ROOM = 850;
/**
 * Blocks laid out on pages of their own: blocks [{ h, html }] are packed in order (a block never splits), each page
 * { title (with "(1 av 2)" when there are more), bodyHtml }; o.attrs on each page's root, o.gap between blocks.
 */
function textPages(title, blocks, o = {}) {
  const gap = o.gap || 10, room = o.room || PAGE_ROOM;
  const pages = []; let cur = [], h = 0;
  for (const b of blocks) { if (cur.length && h + gap + b.h > room) { pages.push(cur); cur = []; h = 0; } cur.push(b.html); h += (cur.length > 1 ? gap : 0) + b.h; }
  if (cur.length) pages.push(cur);
  return pages.map((ps, i) => ({
    title: title + (pages.length > 1 ? ` (${i + 1} av ${pages.length})` : ''),
    bodyHtml: `<style>${SVA.CSS}${SVB.CSS}${K.CSS}${CSS}</style><div data-s3b-extra="${esc(title)}" data-s3b-part="${i + 1}"${o.attrs ? ' ' + o.attrs : ''} style="display:flex;flex-direction:column;align-items:flex-start;gap:${gap}px;width:${W}px;padding-top:4px">${ps.join('')}</div>`,
  }));
}
/** the height of a paragraph of school print in a width */
const textH = (t, capH, maxW, rowGap) => { const g = rowGap == null ? Math.round(capH * 0.55) : rowGap; const n = K.linesOf(t, capH, maxW); return n * K.lineH(capH) + (n - 1) * g; };

/** a heading that wraps in a width (a long instruction line) */
const hw = (t, size = 16, w = W - 24) => label(t, size, { head: true, wrap: true, width: w, align: 'left' });

/* ================================================================ closed groups */
/** a closed group in rows: a box to tick and the option in school print; stamped data-svb-one, each option data-svb-answer */
function choiceRows(name, opts, capH, w, attrs = '') {
  return `<div data-svb-one="${esc(name)}"${attrs ? ' ' + attrs : ''} style="display:flex;flex-direction:column;align-items:flex-start;gap:4px;width:${w}px">${opts.map(([x, ok]) => `<div data-svb-answer="${ok ? 'right' : 'wrong'}" data-s3a-opt="${esc(x)}" style="display:flex;align-items:center;gap:6px">${tickBox(26)}${readLine(x, capH, { maxW: w - 36, space: Math.round(capH * 0.6), rowGap: 3 })}</div>`).join('')}</div>`;
}
/** a closed group of pills in a row: ring the right one */
const ringGroup = (name, opts, capH, attrs = '', gap = 8, maxW = W - 24) => `<div data-svb-one="${esc(name)}"${attrs ? ' ' + attrs : ''} style="display:flex;align-items:center;gap:${gap}px;flex-wrap:wrap;flex-shrink:1;max-width:${maxW}px">${opts.map(([x, ok]) => K.option(x, capH, ok)).join('')}</div>`;

/**
 * A table of rows with a closed group of tick cells on the right, one column per head (the heads printed once, at the
 * top, in school print): rows [{ left (html), right (the head that is right), item, attrs }]. Each row's cells are one
 * closed group (data-svb-one); the column order is fixed, so the answer's place follows the row's answer only.
 */
function tickTable(name, heads, rows, o = {}) {
  const colW = o.colW || 92, pad = 10, cols = heads.length * colW, leftW = W - 2 * pad - cols - 4;
  const head0 = `<div style="display:flex;align-items:flex-end;width:${W}px;padding:0 ${pad}px;box-sizing:border-box"><div style="width:${leftW}px">${o.leftHead ? label(o.leftHead, 14, { color: T.teal, align: 'left' }) : ''}</div>${heads.map((h) => `<div style="width:${colW}px;display:flex;justify-content:center">${readLine(h, o.headCap || 16, { maxW: colW - 6, justify: 'center', rowGap: 2, space: 8 })}</div>`).join('')}</div>`;
  const body = rows.map((r, i) => `<div class="s3a-soft" data-dk-box data-s3a-item="${esc(r.item)}"${r.attrs ? ' ' + r.attrs : ''} style="width:${W}px;padding:${o.rowPad == null ? 3 : o.rowPad}px ${pad}px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;flex:1 1 auto"><div style="display:flex;align-items:center"><div style="width:${leftW}px;display:flex;flex-direction:column;align-items:flex-start;gap:2px">${r.left}</div><div data-svb-one="${esc(name + ' ' + r.item)}" style="display:flex">${heads.map((h) => `<div data-svb-answer="${h === r.right ? 'right' : 'wrong'}" data-s3a-opt="${esc(h)}" style="width:${colW}px;display:flex;justify-content:center">${tickBox(28)}</div>`).join('')}</div></div>${r.below || ''}</div>`).join('');
  return `<div data-s3b-ticktable="${esc(name)}" style="display:flex;flex-direction:column;gap:${o.gap || 5}px;width:${W}px;flex:1 1 auto">${head0}${body}</div>`;
}

/* ================================================================ plain writing rows */
/** n rows with ONE baseline each (no guide lines): handwriting on plain lines */
function plainRows(n, w, rowH, attrs = '') {
  const line = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${rowH}" viewBox="0 0 ${w} ${rowH}" style="display:block" data-s3b-plain="1"><path d="M 2 ${f1(rowH * 0.84)} L ${w - 2} ${f1(rowH * 0.84)}" stroke="${T.ink}" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  return `<div data-svb-writeblock="${n}"${attrs ? ' ' + attrs : ''} style="display:flex;flex-direction:column;gap:2px;flex-shrink:0">${Array.from({ length: n }, () => `<div data-dk-box data-dk-writerow="1" data-svb-write="1" data-s3b-plainrow="1" style="line-height:0;flex-shrink:0">${line}</div>`).join('')}</div>`;
}

/* ================================================================ drawn signs (house colours) */
const S = (px, body, name, vb = 100) => svg(px, px, `<g transform="scale(${f1(px / vb)})">${body}</g>`, `data-s3b-sign="${name}"`);
const ink = `stroke="${T.ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
/** a wheel: a black tyre, a grey rim, eight spokes, a hub (hjul) */
function wheelSign(px = 80) {
  let sp = ''; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; sp += `<path d="M ${f1(50 + Math.cos(a) * 8)} ${f1(50 + Math.sin(a) * 8)} L ${f1(50 + Math.cos(a) * 33)} ${f1(50 + Math.sin(a) * 33)}" stroke="${T.ink}" stroke-width="3"/>`; }
  return S(px, `<circle cx="50" cy="50" r="44" fill="${T.ink}" ${ink}/><circle cx="50" cy="50" r="35" fill="${T.creamDeep}" ${ink}/>${sp}<circle cx="50" cy="50" r="9" fill="${T.coral}" ${ink}/>`, 'hjul');
}
/** a face for a feeling: glad, arg, ledsen, rädd, förvånad, trött */
function faceSign(kind, px = 70) {
  const eyes = { glad: `<circle cx="36" cy="42" r="5" fill="${T.ink}"/><circle cx="64" cy="42" r="5" fill="${T.ink}"/>`,
    arg: `<circle cx="36" cy="44" r="5" fill="${T.ink}"/><circle cx="64" cy="44" r="5" fill="${T.ink}"/><path d="M 24 30 L 44 38 M 76 30 L 56 38" stroke="${T.ink}" stroke-width="5" stroke-linecap="round"/>`,
    ledsen: `<circle cx="36" cy="42" r="5" fill="${T.ink}"/><circle cx="64" cy="42" r="5" fill="${T.ink}"/><path d="M 26 34 L 42 30 M 74 34 L 58 30" stroke="${T.ink}" stroke-width="4" stroke-linecap="round"/><path d="M 66 52 Q 62 60 66 64 Q 70 60 66 52 Z" fill="${C.codeBlue}" stroke="${T.ink}" stroke-width="1.5"/>`,
    rädd: `<circle cx="36" cy="42" r="8" fill="#FFFFFF" ${ink}/><circle cx="36" cy="42" r="3.5" fill="${T.ink}"/><circle cx="64" cy="42" r="8" fill="#FFFFFF" ${ink}/><circle cx="64" cy="42" r="3.5" fill="${T.ink}"/><path d="M 26 30 L 42 22 M 74 30 L 58 22" stroke="${T.ink}" stroke-width="4" stroke-linecap="round"/><path d="M 84 30 Q 80 38 84 42 Q 88 38 84 30 Z" fill="${C.codeBlue}" stroke="${T.ink}" stroke-width="1.5"/>`,
    förvånad: `<circle cx="36" cy="42" r="8" fill="#FFFFFF" ${ink}/><circle cx="36" cy="42" r="3.5" fill="${T.ink}"/><circle cx="64" cy="42" r="8" fill="#FFFFFF" ${ink}/><circle cx="64" cy="42" r="3.5" fill="${T.ink}"/><path d="M 26 24 Q 36 16 46 24 M 54 24 Q 64 16 74 24" fill="none" stroke="${T.ink}" stroke-width="4" stroke-linecap="round"/>`,
    trött: `<path d="M 28 44 Q 36 50 44 44 M 56 44 Q 64 50 72 44" fill="none" stroke="${T.ink}" stroke-width="4" stroke-linecap="round"/><path d="M 74 18 L 84 18 L 74 28 L 84 28" fill="none" stroke="${T.teal}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` };
  const mouth = { glad: `<path d="M 32 62 Q 50 80 68 62" fill="none" stroke="${T.ink}" stroke-width="5" stroke-linecap="round"/>`,
    arg: `<path d="M 34 72 Q 50 62 66 72" fill="none" stroke="${T.ink}" stroke-width="5" stroke-linecap="round"/>`,
    ledsen: `<path d="M 34 74 Q 50 62 66 74" fill="none" stroke="${T.ink}" stroke-width="5" stroke-linecap="round"/>`,
    rädd: `<path d="M 34 70 Q 40 64 46 70 Q 52 76 58 70 Q 64 64 68 70" fill="none" stroke="${T.ink}" stroke-width="4" stroke-linecap="round"/>`,
    förvånad: `<ellipse cx="50" cy="70" rx="8" ry="10" fill="${T.ink}"/>`,
    trött: `<ellipse cx="50" cy="70" rx="10" ry="7" fill="${T.ink}"/>` };
  const fill = { glad: C.codeYellow, arg: T.coralSoft, ledsen: T.tealSoft, rädd: T.white, förvånad: C.codeYellow, trött: T.creamDeep }[kind];
  if (!eyes[kind]) throw new Error('sv-3b: no face ' + kind);
  return S(px, `<circle cx="50" cy="50" r="44" fill="${fill}" ${ink}/>${eyes[kind]}${mouth[kind]}`, 'face-' + kind);
}
/** a key of a keyboard: skift (an arrow up), mellanslag (a long key), retur (an arrow down and left), backsteg (an arrow
 * left with a cross), spara (a floppy disk) */
function keySign(kind, h = 54) {
  const w = kind === 'mellanslag' ? h * 3 : kind === 'retur' || kind === 'skift' ? h * 1.6 : h;
  const cx = w / 2, cy = h / 2;
  let g = '';
  if (kind === 'skift') g = `<path d="M ${f1(cx)} ${f1(cy - 16)} L ${f1(cx + 14)} ${f1(cy)} L ${f1(cx + 6)} ${f1(cy)} L ${f1(cx + 6)} ${f1(cy + 14)} L ${f1(cx - 6)} ${f1(cy + 14)} L ${f1(cx - 6)} ${f1(cy)} L ${f1(cx - 14)} ${f1(cy)} Z" fill="none" stroke="${T.ink}" stroke-width="2.6" stroke-linejoin="round"/>`;
  else if (kind === 'retur') g = `<path d="M ${f1(cx + 16)} ${f1(cy - 14)} L ${f1(cx + 16)} ${f1(cy + 4)} L ${f1(cx - 12)} ${f1(cy + 4)}" fill="none" stroke="${T.ink}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M ${f1(cx - 4)} ${f1(cy - 4)} L ${f1(cx - 14)} ${f1(cy + 4)} L ${f1(cx - 4)} ${f1(cy + 12)}" fill="none" stroke="${T.ink}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;
  else if (kind === 'backsteg') g = `<path d="M ${f1(cx - 16)} ${f1(cy)} L ${f1(cx - 6)} ${f1(cy - 10)} L ${f1(cx + 16)} ${f1(cy - 10)} L ${f1(cx + 16)} ${f1(cy + 10)} L ${f1(cx - 6)} ${f1(cy + 10)} Z" fill="none" stroke="${T.ink}" stroke-width="2.6" stroke-linejoin="round"/><path d="M ${f1(cx)} ${f1(cy - 4)} L ${f1(cx + 8)} ${f1(cy + 4)} M ${f1(cx + 8)} ${f1(cy - 4)} L ${f1(cx)} ${f1(cy + 4)}" stroke="${T.ink}" stroke-width="2.6" stroke-linecap="round"/>`;
  else if (kind === 'spara') g = `<rect x="${f1(cx - 15)}" y="${f1(cy - 15)}" width="30" height="30" rx="3" fill="${C.codeBlue}" stroke="${T.ink}" stroke-width="2.4"/><rect x="${f1(cx - 9)}" y="${f1(cy - 15)}" width="18" height="10" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/><rect x="${f1(cx - 10)}" y="${f1(cy + 3)}" width="20" height="12" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>`;
  else if (kind !== 'mellanslag') throw new Error('sv-3b: no key ' + kind);
  return `<div class="s3b-key" data-dk-box data-s3b-key="${kind}" style="width:${f1(w)}px;height:${h}px;line-height:0">${svg(w - 5, h - 5, `<g transform="translate(-2.5 -2.5)">${g}</g>`)}</div>`;
}
/** a card with three lines (stödord) */
const cardSign = (px = 34) => S(px, `<rect x="10" y="18" width="80" height="64" rx="8" fill="#FFFFFF" ${ink}/><path d="M 22 38 L 78 38 M 22 52 L 70 52 M 22 66 L 58 66" stroke="${T.teal}" stroke-width="5" stroke-linecap="round"/>`, 'stodord');

/* ================================================================ the page check (run in the rendered page) */
function s3bVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk="sv-3b"]');
  if (!R) return ['no sv-3b root'];
  // gap boxes: big enough for a hand, one size on the page (the size never tells the answer)
  const gaps = [...R.querySelectorAll('[data-s3a-gap]')];
  const sizes = new Set(gaps.map((g) => { const r = g.getBoundingClientRect(); return Math.round(r.width) + 'x' + Math.round(r.height); }));
  gaps.forEach((g) => { const r = g.getBoundingClientRect(); if (r.width < 39.5 || r.height < 39.5) f.push(`a gap box ${Math.round(r.width)}x${Math.round(r.height)} px (at least 40 x 40)`); });
  if (sizes.size > 1) f.push(`gap boxes of ${sizes.size} sizes (${[...sizes].join(', ')})`);
  // a glue box takes every piece cut for it; a strip to cut out keeps its text 3 px inside its cut line
  const pieces = [...document.querySelectorAll('[data-s3b-piece]')].map((p) => p.getBoundingClientRect());
  if (pieces.length) R.querySelectorAll('[data-s3b-glue]').forEach((g) => { const r = g.getBoundingClientRect(); const ph = Math.max(...pieces.map((p) => p.height)), pw = Math.max(...pieces.map((p) => p.width)); if (pw > r.width + 0.5 || ph > r.height + 0.5) f.push(`a glue box ${Math.round(r.width)}x${Math.round(r.height)} px is too small for a piece ${Math.round(pw)}x${Math.round(ph)} px`); });
  document.querySelectorAll('[data-s3b-piece]').forEach((p) => { const r = p.getBoundingClientRect(); p.querySelectorAll('[data-sv-read], [data-svb-label]').forEach((e) => { const q = e.getBoundingClientRect(); if (q.left < r.left + 3 || q.right > r.right - 3 || q.top < r.top + 3 || q.bottom > r.bottom - 3) f.push('a card to cut out: its text runs onto the cut line'); }); });
  // a map: every place label inside the map
  document.querySelectorAll('[data-s3b-map]').forEach((m) => { const r = m.getBoundingClientRect(); m.querySelectorAll('[data-s3b-place]').forEach((e) => { const q = e.getBoundingClientRect(); if (q.left < r.left - 0.5 || q.right > r.right + 0.5 || q.top < r.top - 0.5 || q.bottom > r.bottom + 0.5) f.push('a place of the map runs out of the map'); }); });
  // a chart: every bar inside the chart, and the bars as tall as their numbers (one scale)
  document.querySelectorAll('[data-s3b-chart]').forEach((c) => { const bars = [...c.querySelectorAll('[data-s3b-bar]')]; const per = bars.map((b) => b.getBoundingClientRect().height / Number(b.dataset.s3bBar)); if (per.length && Math.max(...per) - Math.min(...per) > 0.5) f.push('the bars of the chart are not on one scale'); });
  // the extra pages: everything inside its page body, printed words big enough, nothing off the page
  document.querySelectorAll('[data-lcs-extra-page]').forEach((pg, i) => {
    const body = pg.querySelector('.ws-body').getBoundingClientRect(), foot = pg.querySelector('.ws-foot').getBoundingClientRect();
    let low = 0; pg.querySelectorAll('.ws-body *').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width > 0 && r.height > 0) low = Math.max(low, r.bottom); });
    if (low > foot.top + 0.5 || low > body.bottom + 0.5) f.push(`extra page ${i + 1}: the content runs ${Math.round(low - Math.min(foot.top, body.bottom))} px past its body`);
    pg.querySelectorAll('[data-sv-read]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.height < 19.5) f.push(`extra page ${i + 1}: a printed word only ${Math.round(r.height)} px high`); });
    const pr = pg.getBoundingClientRect();
    pg.querySelectorAll('[data-sv-read], [data-sv-sentence], img, [data-svb-label]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width && (r.right > pr.right + 0.5 || r.left < pr.left - 0.5)) f.push(`extra page ${i + 1}: a word or picture runs off the page`); });
    pg.querySelectorAll('[data-svb-write]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.height < 45.5) f.push(`extra page ${i + 1}: a writing row ${Math.round(r.height)} px high`); });
    pg.querySelectorAll('[data-svb-label]').forEach((e) => { const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 13.5) f.push(`extra page ${i + 1}: a label at ${fs} px`); });
  });
  // every printed word of the child's part fits the page width
  const pg = document.querySelector('.ws-page').getBoundingClientRect();
  R.querySelectorAll('[data-sv-read]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.right > pg.right + 0.5 || r.left < pg.left - 0.5) f.push('a printed word runs off the page'); });
  return f;
}

/* ================================================================ the type */
/**
 * The type of a page family: PAGES[mode](level, rng, ctx) returns { html, teach, meta, pages? } (pages: extra child pages
 * printed after the child's page, each { title, bodyHtml }). The root is a dk-root (dk-kinder.js: the stack, the empty
 * bands, every collision); the SV-B check and this batch's own check run on it.
 */
function makeType(PAGES, { id, slug, mode, i18n, exerciseType, printTitle }) {
  const stage = B.STAGE[id];
  if (stage === undefined) throw new Error('sv-3b: no stage for ' + id);
  if (!PAGES[mode]) throw new Error('sv-3b: no page mode ' + mode);
  return {
    id, slug, gradeBand: 'G3', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['sv'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    ...(printTitle ? { printTitle } : {}),
    s3bStage: stage, s3bMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'sv') throw new Error(`${id}: printed in Swedish only (no ${locale} page; the type teaches a Swedish lesson)`);
      const level = Number(lv) || 2;
      const DK = require('./dk-kinder.js');
      const r = PAGES[mode](level, ctx.rng, { id, variant: ctx.variant, stage });
      const sp = SVA.splitTeach(r.teach || []);
      const tasks = [...r.html.matchAll(/data-s3a-item="([^"]*)"/g)].map((m) => m[1]);
      const extra = [...(r.pages || []), ...(sp.off.length ? [SVA.teacherPage(sp.off)] : [])];
      const strip = r.pages && r.pages.length && sp.off.length
        ? sp.strip.map((l) => (l && l.b === 'Nästa sida, Till läraren,' ? { b: 'Sista sidan, Till läraren,', t: l.t } : l)) : sp.strip;
      return {
        bodyHtml: `<style>${DK.CSS}${SVA.CSS}${SVB.CSS}${K.CSS}${CSS}</style><div class="dk-root" data-ws-content data-dk="sv-3b" data-s3b-type="${id}" data-s3b-mode="${mode}" data-svb-grade="3" data-s3b-stage="${stage}" data-s3b-level="${level}"${r.rootAttrs ? ' ' + r.rootAttrs : ''} style="justify-content:space-between;gap:8px"><div data-s3b-child="1" style="flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:space-between;align-items:center;gap:8px">${r.html}</div>${strip.length ? K.teacher(strip) : ''}</div>`,
        ...(extra.length ? { extraPages: extra } : {}),
        meta: { mode, ...r.meta, tasks },
      };
    },
    levelSetWords(meta) { return [].concat(meta.words || [], meta.tasks || []).map(String); },
    async verify(page) { const DK = require('./dk-kinder.js'); return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(SVB.svbVerifyInPage), await page.evaluate(s3bVerifyInPage)); },
  };
}

module.exports = { ...K, CSS3B: CSS, B, hw, tickTable, src, picPath, pic, picBox, PAGE_ROOM, textPages, textH, choiceRows, ringGroup, plainRows, wheelSign, faceSign, keySign, cardSign, s3bVerifyInPage, makeType };
