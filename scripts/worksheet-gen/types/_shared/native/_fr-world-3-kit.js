/**
 * _fr-world-3-kit.js: the kit of the French CE2 pages of « Questionner le monde » (sciences, histoire, géographie, EMC, EVAR; batch
 * fr-world-3, Daily Teaching System, 2026-12-22). Layout, dealing of copies and answer stamps are those of the CP and CE1 kits
 * (_fr-world-1-kit.js, _fr-world-2-kit.js); this file adds the drawings of the batch ('~name' = _fr-world-3-art*.js) and pages with units.
 */
'use strict';
const F = require('./_fr-world-1-kit.js');
const K2 = require('./_fr-world-2-kit.js');
const ART = require('./_fr-world-3-art.js');
const { S } = F, NB = '\u00a0';
const nb = (s) => K2.ty(s).replace(/\b(Louis|Charles|Jean|Philippe|Henri) (?=[IVX]+\b)/g, '$1' + NB).replace(/\b([IVX]+e) (?=siècle)/g, '$1' + NB).replace(/(\d) (?=(?:mètres|litres?|centimètres|centilitres|grammes|kilogrammes|kilomètres|respirations|battements|habitants|étages|cL|mL|L)(?![a-zéèû]))/g, '$1' + NB).replace(/((?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)) (?=\d{4})/g, '$1' + NB);
const typo = (html) => K2.typo(html).replace(/>([^<>]+)</g, (m, t) => '>' + nb(t) + '<');

/* ---------------------------------------------------------------- figures: '~x' */
const done = {}, RE = /^~([\w-]+)(#\d+)?$/;
function name(k) {
  const m = RE.exec(k); if (!m) return k; const [, n, v = ''] = m, scene = !ART.OWN[n] && !!ART.SC[n]; if (!scene && !ART.OWN[n]) throw new Error('fr-world-3: no picture ' + k);
  const id = 'fr3-' + n; if (!done[id]) { (scene ? S.ART.OSC : S.ART.OWN)[id] = scene ? ART.SC[n] : ART.OWN[n]; done[id] = 1; }
  return (scene ? 'c:' : 'w:') + id + (scene ? v : '');
}
const deep = (x) => (typeof x === 'string' ? (RE.test(x) ? name(x) : x) : Array.isArray(x) ? x.map(deep) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, deep(v)])) : x);
const fig = (k) => K2.fig(deep(k));

/* ---------------------------------------------------------------- the helper of one page */
function at(id, lv, ctx, tight = 0) {
  const c = K2.at(id, lv, ctx, tight), o = {};
  for (const k of Object.keys(c)) o[k] = typeof c[k] === 'function' && !['un', 'prends', 'melange', 'key', 'art', 'grand'].includes(k) ? (...a) => c[k](...a.map(deep)) : c[k];
  o.D = ART; o.nb = nb; o.fig = fig;
  /** a wide drawing with nothing to answer in it */
  o.voir = (h, n, vb, fn, p) => ({ ...c.grand(h, n, vb, fn, p), plain: true });
  /** lines to write on; rep = what a good answer says, for the teacher's page */
  o.ecris = (h, n = 2, start = '', rep = '') => { const r = c.ecris(...[h, n, start].map(deep)); return rep ? { ...r, key: 'attendu : ' + nb(rep) } : r; };
  /** cards to tick that keep their order (dessin A, B, C): items [fig, text, right] */
  o.cases = (h, L, p = {}) => ({ ...S.pick(h, L.map((x) => ({ ...(x[0] ? { f: fig(x[0]) } : {}), text: x[1], right: !!x[2] })), p), words: L.map((x) => x[0] + x[1]) });
  /** a chain of pictures with arrows; hole = the place whose name is written by the child (-1: none) */
  o.chaine = (h, L, hole, p = {}) => { const n = L.length, aw = 34, w = Math.floor((675 - (n - 1) * aw) / n), arrow = `<svg xmlns="http://www.w3.org/2000/svg" width="${aw}" height="26" viewBox="0 0 34 26" style="flex-shrink:0" data-lcs-prim="ns-art"><path d="M3,13 H24" stroke="#8A3F2A" stroke-width="4" stroke-linecap="round"/><path d="M33,13 L21,5 L21,21 Z" fill="#8A3F2A"/></svg>`;
    const r = c.art(h, (px) => `<div style="display:flex;align-items:center;width:675px">${L.map((x, i) => (i ? arrow : '') + `<div style="width:${w}px;display:flex;flex-direction:column;align-items:center;gap:2px">${S.fig(fig(x[0]), Math.min(px - 52, w - 20, 110), 0)}${i === hole ? `<div data-c3-item="${p.id || 'h'}1" data-c3-key="${S.N.esc(x[1])}" style="width:${w - 6}px">${S.K.writeRows(1, w - 6, 42, 0)}</div>` : `<div class="w1-cap" data-dk-box style="height:42px;display:flex;align-items:center;text-align:center">${S.N.esc(x[1])}</div>`}</div>`).join('')}</div>`, { min: 146, max: 176, words: L.map((x) => x[1]).concat(String(hole)), key: hole < 0 ? '' : L[hole][1], ...p });
    return hole < 0 ? { ...r, plain: true } : r; };
  /** a drawn background with pictures of the library on it: items [fig, x, y, size, letter?, lx?, ly?] in the units of vb */
  o.tableau = (h, n, vb, bg, items, p = {}) => { const I = items.map((i) => [fig(i[0]), ...i.slice(1)]); return { ...c.art(h, (px) => { const hh = Math.floor(Math.min(px, 675 * vb[1] / vb[0])), k = hh / vb[1], ww = Math.floor(vb[0] * k), sv = (s, st) => `<svg xmlns="http://www.w3.org/2000/svg" width="${ww}" height="${hh}" viewBox="0 0 ${vb[0]} ${vb[1]}" style="${st}" data-lcs-prim="ns-art">${s}</svg>`; return `<div style="display:flex;justify-content:center;width:675px"><div data-dk-box data-w1-big="${n}" style="position:relative;line-height:0;border-radius:10px;overflow:hidden;width:${ww}px;height:${hh}px;flex-shrink:0">${sv(bg(), 'display:block')}${I.map(([f, x, y, s]) => `<div style="position:absolute;left:${Math.round(x * k)}px;top:${Math.round(y * k)}px;line-height:0">${S.fig(f, Math.round(s * k), 0)}</div>`).join('')}${sv(I.filter((i) => i[4]).map((i) => ART.mark(i[5] === undefined ? i[1] + 10 : i[5], i[6] === undefined ? i[2] + 10 : i[6], i[4], undefined, 0, 13)).join('') + (p.over || ''), 'position:absolute;left:0;top:0')}</div></div>`; }, { min: 200, max: 300, words: items.map((i) => i[0] + (i[4] || '')), ...p }), ...(p.key ? {} : { plain: true }) }; };
  return o;
}
const prep = (p, tight) => ({ ...p, lv: (lv, c0) => p.lv(lv, Object.assign(at(p.id + (p.u || ''), lv, c0.ctx, tight), { unit: p.u, U: p })) });
const TIGHT = {};
function tightOf(q, lv, ctx) {
  const k = `${q.id}|${q.u || ''}|${lv}`; if (TIGHT[k] !== undefined) return TIGHT[k];
  let t = 0; for (let i = 1; i <= 10; i++) for (;;) { try { F.buildPage(prep(q, t), lv, { ...ctx, seedVariant: i }); break; } catch (e) { if (!/too full/.test(e.message) || t >= 5) throw e; t++; } }
  return (TIGHT[k] = t);
}
function buildPage(p, difficulty, ctx, unit) {
  const u = p.units ? unit || Object.keys(p.units)[0] : null, q = u ? { ...p, ...p.units[u], u, id: p.id } : p, lv = Number(difficulty) || 2, r = F.buildPage(prep(q, tightOf(q, lv, ctx)), difficulty, ctx);
  const fix = (x) => ({ ...x, title: nb(x.title), bodyHtml: typo(x.bodyHtml || '') });
  return { ...r, bodyHtml: typo(r.bodyHtml), extraPages: (r.extraPages || []).map(fix) };
}
/** the title on paper: a line break after « : » or « ? », and no word cut (a printed line holds about 23 signs) */
function brk(t0) { const t = nb(t0), m = t.match(/^(.*?(?:\u00a0[:?!])) (.+)$/); if (!m) return K2.brk(t); const hold = (s) => (s.length <= 23 ? s.replace(/ /g, NB) : s.replace(/ (?=\S{1,3}$)/, NB).replace(/((?:^| )(?:de|la|le|les|un|une|des|du|et|à|au|aux|en|d’|l’|sur)) /g, '$1' + NB)); return hold(m[1]) + ' ' + hold(m[2]); }
/** the register line of a new type; '=3:x' = a teaching point that exists */
const T = (slug, type, point, strand, skillEn, en) => ({ slug, type, point: point.replace(/^=/, '').includes(':') ? point.replace(/^=/, '') : '3:' + point, reuse: point.startsWith('='), strand, skillEn, en });
/** letters for a list: { name: 'A' … } */
const ab = (L) => Object.fromEntries(L.map((k, i) => [k, 'ABCDEFGHIJ'[i]]));
const de = (n) => (/^[AEIOUÉÈÊHaeiouéèêh]/.test(n) ? 'd’' : 'de ') + n;
module.exports = { ...K2, F, TIGHT, brk, ty: nb, typo, fig, name, deep, at, buildPage, T, ab, de, ART, verify: F.verify, levelSetWords: F.levelSetWords, frVerifyInPage: F.frVerifyInPage };
