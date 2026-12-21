/**
 * su-de-g6.js — the engine of Batch DE-G6 (German pages for the last open curriculum lines, Daily Teaching System G6,
 * 2026-12-21): the German-only Sachunterricht pages of Klasse 1-3 and the Deutsch page G2-412 (lit-de-g6.js) for the lines
 * of C:\Users\rkgen\lcs-stage-d\stage-f\vorschule-de\g6\NEEDS-g6.md, each at the grade its line names. See DESIGN.md there.
 *
 * The parts engine of SU-D (su-de-3d.js: sort, match, order, tf, ask, multi, fill, write, draw; only imported, never
 * edited) with parts of its own:
 *   psort    a sort whose rows carry a library picture             pask   a question with a picture or a drawing beside it
 *   figpick  options that are pictures or drawings (one right)      text   a reading text in a card
 *   table    a table the questions read                             custom a drawing in code with its own items
 * Every word and fact lives in data/sach/su-de-g6*.js (and data/literacy/lit-de-g6.js). The engine measures the parts and
 * spreads the rest of the body over the rows, so every page stacks to 620-740 px; three levels that are three pages; a
 * page for the teacher ("Für die Lehrkraft") with the Lösung of every closed item, what counts in the child's own part,
 * the knowledge, how to run it, the safety rule where the class experiments or goes out, and the Lehrplan line in words.
 * Gate: qa/verify-de-g6.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const S = require('./su-de-1-kit.js');
const D3 = require('./su-de-3d.js');
const GA = require('./su-de-g6-art.js');

const K = S.K, W = S.W, esc = S.esc;
const GAP = 10;
const { lines, headH } = D3;
const OWN = 'Der eigene Teil des Kindes';
const ART = Object.assign({}, D3.ART, GA);
const keyLine = (pairs) => {
  const parts = pairs.map(([a, b], i) => `${i + 1}. ${a}${/[.?!:]$/.test(a) ? ' –' : ':'} ${String(b).replace(/\s*[.;]+$/, '')}`);
  const line = parts.reduce((acc, x, i) => (i ? acc + (/[?!]$/.test(parts[i - 1]) ? ' ' : '; ') + x : x), '');
  return /[.?!]$/.test(line) ? line : line + '.';
};
const optWidth = (opts) => Math.min(W - 40, Math.max(110, Math.max(...opts.map((o) => String(o).length)) * 9.6 + 56));
/** the copy (1, 2, 3 …) of the page being built */
let COPY = 1;
const copyNo = () => COPY;
const setCopy = (n) => { COPY = Math.max(1, Number(n) || 1); };   // for the gate's harvest of the banks (a page build sets it from ctx)

/* ---------------------------------------------------------------- the parts of this batch */
const MINE = {};
/** a sort with a picture in every row: pool [{ t, k, f: { pic } }] */
MINE.psort = (p, rng) => {
  let items;
  for (let t = 0; t < 600; t++) {
    items = rng.shuffle(p.pool.slice()).slice(0, p.n);
    const ks = items.map((x) => x.k);
    if (new Set(ks).size < Math.min(p.cols.length, 2)) continue;
    if (items.length >= 5 && K.patterned(ks.map((k) => k === ks[0]))) continue;
    break;
  }
  const colW = p.colW || 132, fs = p.fig || 56, hh = 46;
  const base = fs + 14;
  return {
    rows: items.length, grow: true,
    render: (d) => ({ html: S.sortTable({ cols: p.cols, rows: items.map((x) => ({ f: x.f, text: x.t, key: x.k })), colW, rowH: base + d, figSize: fs, headH: hh, gap: 6, id: p.id }), h: hh + items.length * (base + d + 6) }),
    key: keyLine(items.map((x) => [x.t, p.cols[x.k]])), meta: items.map((x) => x.t),
  };
};
/** a question with options (exactly one right); an item may carry a picture (it.pic) or a drawing (it.svg, it.svgW x it.svgH) */
MINE.pask = (p, rng) => {
  const items = p.keepOrder ? p.items.slice(0, p.n || p.items.length) : rng.shuffle(p.items.slice()).slice(0, p.n || p.items.length);
  const built = items.map((it) => ({ ...it, opts: it.inOrder ? it.opts.slice() : rng.shuffle(it.opts.slice()) }));
  const figW = (it) => (it.svg ? it.svgW : it.pic ? (it.picS || 72) : 0);
  const figH = (it) => (it.svg ? it.svgH : it.pic ? (it.picS || 72) : 0);
  const sizes = built.map((it) => {
    const aw = figW(it) ? W - 28 - figW(it) - 16 : W - 28;
    const ow = it.optW || p.optW || optWidth(it.opts);
    const per = Math.max(1, Math.floor((aw + 14) / (ow + 14))), orow = Math.ceil(it.opts.length / per);
    return { ow, aw, h: Math.max(figH(it) ? figH(it) + 12 : 0, 16 + lines(it.q, aw - 16) * 22 + 8 + orow * 34 + (orow - 1) * 8) };
  });
  const body = (it, i) => `${S.sent(it.q, sizes[i].aw - 16)}<div data-c3-item="${p.id}${i + 1}" data-c3-key="${esc(it.right)}" style="display:flex;flex-wrap:wrap;gap:8px 14px">${it.opts.map((o) => `<div style="width:${sizes[i].ow}px;display:flex;align-items:center;gap:8px">${S.tickOpt(o, o === it.right, 24)}<span class="c3-optw" data-dk-box style="font-size:16px;line-height:20px">${esc(o)}</span></div>`).join('')}</div>`;
  const figOf = (it) => (it.svg ? `<div data-dk-box style="line-height:0;flex-shrink:0">${it.svg}</div>` : S.fig({ pic: it.pic }, it.picS || 72));
  const render = (d) => ({
    html: `<div style="display:flex;flex-direction:column;gap:6px">` + built.map((it, i) => (figW(it)
      ? K.card(`${figOf(it)}<div style="display:flex;flex-direction:column;justify-content:center;gap:8px;width:${sizes[i].aw}px">${body(it, i)}</div>`, W, sizes[i].h + d, '', 'display:flex;align-items:center;gap:16px;padding:6px 14px;')
      : K.card(body(it, i), W, sizes[i].h + d, '', 'display:flex;flex-direction:column;justify-content:center;gap:8px;padding:6px 14px;'))).join('') + '</div>',
    h: sizes.reduce((a, s) => a + s.h + d, 0) + (built.length - 1) * 6,
  });
  return { rows: built.length, grow: true, render, key: keyLine(built.map((it) => [it.keyQ || it.q, it.right])), meta: built.map((it) => it.q) };
};
/** options that are pictures or drawings: items [{ q, opts: [{ name, svg | pic }], right: name }]; the order of the
 *  options is drawn (a place balanced over the copies: the right one's place is (copy + k) mod n, shuffled around it) */
MINE.figpick = (p, rng) => {
  const items = p.items.slice(0, p.n || p.items.length);
  const built = items.map((it, k) => {
    const n = it.opts.length, at = p.fixed ? null : (COPY * 7 + k * 5 + rng.int(0, n - 1)) % n;
    const wr = rng.shuffle(it.opts.filter((o) => o.name !== it.right)); const r = it.opts.find((o) => o.name === it.right);
    if (!r) throw new Error('su-de-g6 figpick: the answer is no option');
    const opts = p.fixed ? it.opts.slice() : (wr.splice(at, 0, r), wr);
    return { ...it, opts };
  });
  const fh = (it) => Math.max(...it.opts.map((o) => (o.svg ? o.h : o.s || 72)));
  // inline: the question left (qw px), the options right, one row per item
  const qw = p.inline ? (p.qw || 250) : W - 44;
  const sizes = built.map((it) => (p.inline ? Math.max(fh(it) + 46, 16 + lines(it.q, qw) * 22) : 16 + lines(it.q, W - 44) * 22 + 8 + fh(it) + 40));
  const one = (o, right) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${o.svg ? `<div data-dk-box style="line-height:0">${o.svg}</div>` : S.fig({ pic: o.pic }, o.s || 72)}${S.tickOpt(o.name, right, 26)}</div>`;
  const render = (d) => ({
    html: `<div style="display:flex;flex-direction:column;gap:6px">` + built.map((it, i) => K.card(`${S.sent(it.q, qw)}<div data-c3-item="${p.id}${i + 1}" data-c3-key="${esc(it.right)}" style="display:flex;justify-content:space-around;align-items:flex-end;width:${p.inline ? W - 28 - qw - 16 : W - 28}px">${it.opts.map((o) => one(o, o.name === it.right)).join('')}</div>`,
      W, sizes[i] + d, '', p.inline ? 'display:flex;align-items:center;gap:16px;padding:6px 14px;' : 'display:flex;flex-direction:column;justify-content:center;gap:8px;padding:6px 14px;')).join('') + '</div>',
    h: sizes.reduce((a, s) => a + s + d, 0) + (built.length - 1) * 6,
  });
  return { rows: built.length, grow: true, render, key: keyLine(built.map((it) => [it.q, it.right])), meta: built.map((it) => it.q) };
};
/** a reading text in a card (paragraphs: an array of strings; a heading in bold) */
MINE.text = (p) => {
  const paras = [].concat(p.paras);
  const tw = W - 32, lh = 23;
  const nl = paras.reduce((a, s) => a + Math.max(1, Math.ceil((String(s).length * 8.7) / tw)), 0);
  const h = (p.head ? 28 : 0) + nl * lh + (paras.length - 1) * 6 + 22;
  const html = K.card(`${p.head ? `<div class="s1-sent" data-dk-box style="font:900 18px Nunito,sans-serif;color:#146B5E">${esc(p.head)}</div>` : ''}${paras.map((s) => `<div class="c3-text" data-dk-box data-g6-text="1" style="width:${tw}px;font-size:17px;line-height:${lh}px">${esc(s)}</div>`).join('')}`,
    W, h, '', 'display:flex;flex-direction:column;justify-content:center;gap:6px;padding:8px 16px;background:#FFFDF4;');
  return { rows: 0, grow: false, render: () => ({ html, h }), key: null, meta: [] };
};
/** a table: head [cells], rows [[cells]] */
const td = (c, st = '') => `<td style="border:1.5px solid #8A8276;padding:2px 8px;${st}">${esc(c)}</td>`;
const tableHtml = (head, rows, rowH = 36, size = 16) => `<table data-dk-box data-g6-table="1" style="border-collapse:collapse;width:${W}px;font-family:Nunito,sans-serif;font-weight:700;font-size:${size}px;color:#3A3530">` +
  `<tr style="height:${rowH}px;background:#FBF3E4">${head.map((h) => td(h, 'font-weight:800')).join('')}</tr>` + rows.map((r) => `<tr style="height:${rowH}px">${r.map((c) => td(c)).join('')}</tr>`).join('') + '</table>';
MINE.table = (p) => {
  const rh = p.rowH || 36;
  return { rows: 0, grow: false, render: () => ({ html: tableHtml(p.head, p.rows, rh, p.size || 16), h: (p.rows.length + 1) * rh + 4 }), key: null, meta: [] };
};
MINE.custom = (p, rng, lv) => {
  const out = p.make(rng, lv, ART);
  return { rows: out.rows || 0, grow: !!out.render, render: out.render || (() => ({ html: out.html, h: out.h })), key: out.key, own: out.own, meta: out.meta || [], slots: out.slots };
};
const PARTS = Object.assign({}, D3.PARTS, MINE);
// the key of a tick-all part: the D3 text joins whole sentences with commas and so prints "Modell., " and "cm.."
PARTS.multi = (p, rng, lv) => { const r = D3.PARTS.multi(p, rng, lv); if (r.key) r.key = r.key.replace(/\.,/g, ",").replace(/\.\.(?=\s|$)/g, "."); return r; };

/* ---------------------------------------------------------------- the page */
function buildPage(T, lv, rng) {
  const list = typeof T.levels === 'function' ? T.levels(lv, rng) : T.levels[lv];
  if (!list) throw new Error(`su-de-g6 ${T.mode}: no level ${lv}`);
  const built = list.map((p, i) => ({ p, n: i + 1, b: PARTS[p.kind]({ id: p.id || 'p' + (i + 1) + '-', ...p }, rng, lv) }));
  const nat = built.reduce((a, x) => a + headH(x.p.q) + x.b.render(0).h, 0) + GAP * (2 * built.length - 1);
  const target = T.target || 684;
  let d = 0, extra = 0;
  if (nat < target) {
    const rows = built.reduce((a, x) => a + (x.b.grow ? x.b.rows : 0), 0);
    d = rows ? Math.min(T.maxGrow || 40, Math.floor((target - nat) / rows)) : 0;
    extra = target - nat - d * rows;
    if (!built.some((x) => x.b.stretch)) extra = 0;
  }
  if (nat > 740) throw new Error(`su-de-g6 ${T.mode} L${lv}: the parts stack to ${nat} px (more than 740)`);
  let html = '', given = false;
  for (const x of built) {
    html += S.part(x.n, x.p.q);
    const r = x.b.stretch && !given ? (given = true, x.b.render(d, extra)) : x.b.render(x.b.grow ? d : 0);
    html += r.html;
  }
  const keys = built.filter((x) => x.b.key).map((x) => (built.length > 1 ? `Teil ${x.n}: ` : '') + x.b.key);
  const parts = [];
  if (keys.length) parts.push({ label: 'Lösung', text: keys.join(' ') });
  const owns = built.filter((x) => x.b.own).map((x) => (built.length > 1 ? `Teil ${x.n}: ` : '') + x.b.own);
  if (owns.length) parts.push({ label: OWN, text: owns.join(' ') });
  if (T.wissen) parts.push({ label: 'Das Wissen', text: typeof T.wissen === 'function' ? T.wissen(lv) : T.wissen });
  if (T.sogeht) parts.push({ label: 'So geht es', text: typeof T.sogeht === 'function' ? T.sogeht(lv) : T.sogeht });
  if (T.safe) parts.push({ label: 'Sicherheit', text: T.safe });
  if (T.lp) parts.push({ label: 'Lehrplanbezug', text: T.lp, small: true });
  const meta = {}; built.forEach((x) => { if (x.b.meta && x.b.meta.length) meta['p' + x.n] = x.b.meta; });
  const slots = built.flatMap((x) => x.b.slots || []);
  if (slots.length) meta.slots = slots;
  return { html, meta, extraPages: [K.teacherPage(T.title, parts)] };
}

/** in the page: every drawing of this batch uses only the colours of its palette */
function g6VerifyInPage(P) {
  const ok = new Set(P), f = [];
  document.querySelectorAll('svg[data-lcs-prim="ns-art"] [fill], svg[data-lcs-prim="ns-art"] [stroke]').forEach((el) => {
    for (const a of ['fill', 'stroke']) { let v = (el.getAttribute(a) || '').toUpperCase(); if (/^#[0-9A-F]{3}$/.test(v)) v = '#' + v[1] + v[1] + v[2] + v[2] + v[3] + v[3]; if (v.startsWith('#') && !ok.has(v)) f.push(`a drawing colour outside the batch palette: ${a} ${v}`); }
  });
  return f;
}

/** a type of this batch: bank = { TYPES } (one entry per mode), band K | G1 | G2 | G3 */
function makeG6Type({ id, slug, mode, band, exerciseType, i18n, skillSentence, bank }) {
  const TY = (bank || require('../../data/sach/su-de-g6.js')).TYPES;
  const T = TY[mode];
  if (!T) throw new Error('su-de-g6: unknown mode ' + mode);
  T.mode = mode;
  const t = {
    id, slug, gradeBand: band, assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    sbMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German lesson)`);
      const level = Number(lv) || 2;
      S.startPage(ctx.seedVariant || ctx.variant || 1);
      COPY = Math.max(1, Number(ctx.seedVariant || ctx.variant) || 1);
      const out = buildPage(T, level, ctx.rng);
      return {
        bodyHtml: `<style>${DK.CSS}${S.CSS}[data-dk^="c3-s1-g6-"]>*{flex-shrink:0}</style><div class="dk-root" data-ws-content data-dk="c3-s1-g6-${mode}" data-c3-level="${level}" style="justify-content:flex-start;gap:${GAP}px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        extraPages: out.extraPages,
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level', 'slots'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(S.K.c3VerifyInPage), await page.evaluate(S.s1VerifyInPage), await page.evaluate(g6VerifyInPage, GA.PAL));
    },
  };
  if (skillSentence) t.skillSentence = skillSentence;
  return t;
}

module.exports = { makeG6Type, PARTS, ART, buildPage, lines, headH, copyNo, setCopy, keyLine, tableHtml, g6VerifyInPage };
