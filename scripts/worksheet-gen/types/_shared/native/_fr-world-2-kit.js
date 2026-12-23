/**
 * _fr-world-2-kit.js: the kit of the French CE1 pages of « Questionner le monde » and « Histoire, géographie, EMC » (batch
 * fr-world-2, Daily Teaching System, 2026-12-22). Layout, dealing of copies and answer stamps are those of _fr-world-1-kit.js
 * (CP); this file adds the drawings of the batch ('@name' = _fr-world-2-art*.js, 'z:' things and 'y:' scenes of the grande
 * section batch), a text with gaps, a table to fill in, and the no-break spaces of measures and dates.
 */
'use strict';
const F = require('./_fr-world-1-kit.js');
const { S, W } = F, { esc, est, N } = S, K = S.K, NB = '\u00a0';
const ART = require('./_fr-world-2-art.js');
let KK = null; const kArt = () => (KK = KK || require('./_fr-world-k-art.js'));

/* ---------------------------------------------------------------- text */
/** a title never breaks at the hyphen of « fond-il », « qu’est-ce »: a word joiner after it */
const tenir = (t) => t.replace(/([a-zéèê])-(?=(?:t-)?(?:il|elle|ils|elles|on|ce)(?![\wéèê-]))/g, '$1-\u2060').replace(/-t-(?=(?:il|elle|on))/g, '-t-\u2060');
const UN = 'cm|mm|m|km|g|kg|grammes?|V|volts?|€|euros?|°C|°|ans|an|mois|jours|heures|minutes|secondes|pattes|dents|pas|cases|points?|millions|milliards|siècles?|décennies|h|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|élèves|enfants|fois|av\\.';
const nb = (s) => F.ty(s).replace(new RegExp(`(\\d) (?=(?:${UN})(?![a-zéèû]))`, 'g'), '$1' + NB).replace(/av\. J\.-C\./g, `av.${NB}J.-C.`).replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + NB).replace(/\bLouis XIV/g, `Louis${NB}XIV`).replace(/ (?=–)/g, NB).replace(/\bvers (?=\d)/g, 'vers' + NB);
const typo = (html) => F.typo(html).replace(/>([^<>]+)</g, (m, t) => '>' + nb(t) + '<');
/** the typography of a page, its <style> left alone: inside it 'Nunito' became ’Nunito’ and the page printed Arial (2026-12-23, qa/page-fonts.js) */
const body = (h) => h.split(/(<style[\s\S]*?<\/style>)/).map((x, i) => (i % 2 ? x : typo(x))).join('');

/* ---------------------------------------------------------------- figures: '@x' · 'z:x' · 'y:x' become things and scenes of the shared kit */
const done = {};
function own(tag, n, fn, scene) { const id = `fr2-${tag}-${n}`; if (!done[id + scene]) { (scene ? S.ART.OSC : S.ART.OWN)[id] = fn; done[id + scene] = 1; } return (scene ? 'c:' : 'w:') + id; }
function name(k) {
  const m = /^(@|z:|y:)([\w-]+)(#\d+)?$/.exec(k); if (!m) return k; const [, p, n, v = ''] = m;
  if (p === '@') { if (ART.OWN[n]) return own('t', n, ART.OWN[n], false); if (ART.SC[n]) return own('t', n, ART.SC[n], true) + v; throw new Error('fr-world-2: no picture ' + k); }
  const A = p === 'z:' ? kArt().OBJ : kArt().SC; if (!A[n]) throw new Error('fr-world-2: no picture ' + k);
  if (p === 'z:' && v) return own('z' + v.slice(1), n, () => A[n](+v.slice(1)), false);   // a thing of the shared kit takes no number: each state is a thing of its own (the melted ice cube, 2026-12-23)
  return own(p[0], n, A[n], p === 'y:') + v;
}
const deep = (x) => (typeof x === 'string' ? (/^(@|z:|y:)[\w-]+(#\d+)?$/.test(x) ? name(x) : x) : Array.isArray(x) ? x.map(deep) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, deep(v)])) : x);
const fig = (k) => F.fig(deep(k));

/* ---------------------------------------------------------------- parts of this batch */
const blank = (key, w, i, tag = 't') => `<span data-c3-item="${tag}${i + 1}" data-c3-key="${esc(key)}" data-fr2-gap="1" style="display:inline-block;width:${w}px;height:26px;border-bottom:2.4px solid #7C766A;margin:0 3px;vertical-align:bottom"></span>`;
/** a text with gaps: '… [mot] …'; bank: the words in a box (o.plus: words too many) */
function trous(h, text, { bank = true, plus = [], order, w = 0, size = 18, lh = 38, cw = W } = {}) {
  const L = [].concat(text), ans = [], WD = w || Math.max(86, ...[...L.join(' ').matchAll(/\[(.+?)\]/g)].map((m) => Math.round(m[1].length * 11 + 34))), gw = () => WD; let n = 0;   // every gap equally wide: the length must not tell the word
  const px = L.reduce((a, s) => a + Math.max(1, Math.ceil(s.replace(/\[(.+?)\]/g, (m, x) => 'x'.repeat(Math.ceil(gw(x) / 9.4))).length * size * 0.54 / (cw - 36))), 0) * lh + 18;
  const html = L.map((s) => `<div>${s.split(/(\[.+?\])/).map((t) => { const m = /^\[(.+?)\]$/.exec(t); if (!m) return esc(t.replace(/^ (?=[:;?!])/, NB)); ans.push(m[1]); return blank(m[1], gw(m[1]), n++); }).reduce((a, t) => { const z = /^(.*?)([^\s<>]*’)$/s.exec(a[a.length - 1] || ''); if (z && t[0] === '<') { a[a.length - 1] = z[1]; a.push(`<span style="white-space:nowrap">${z[2]}${t}</span>`); } else a.push(t); return a; }, []).join('')}</div>`).join('');   // l’ and its gap stay on one line
  const words = bank ? order([...new Set(ans.concat(plus))], ans) : [], rows = words.length ? Math.ceil(words.reduce((a, x) => a + x.length * 9.6 + 34, 60) / W) : 0, bH = rows * 38;
  return { kind: 'fill', h, min: px + bH, max: px + bH + 46, w: 1, key: ans.join(' · '), words: words.concat(ans), body: () => (rows ? `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 8px;min-height:${bH - 6}px">${K.label('Mots :')}${words.map(K.tile).join('')}</div>` : '') + `<div class="w1-read" data-dk-box style="flex:1 0 auto;background:#FFFFFF;font-size:${size}px;line-height:${lh}px;padding:4px 16px"><div style="flex:1 1 0;min-width:0">${html}</div></div>` };
}
/** a table to fill in. cols: [[head, width]]; cells: 'text' · '' (empty, free) · ['=', answer] (to write) · ['f', fig, text?] · ['o', right, label] (a tick box) */
function table(h, cols, rows, { min = 40, max = 60, head = 36, key, big = 0 } = {}) {
  const sum = cols.reduce((a, c) => a + c[1], 0), ws = cols.map((c) => Math.floor(c[1] * (W - 2) / sum)), LN = '1.6px solid #CFC6B4', ans = [];
  rows.forEach((r) => r.forEach((c, j) => { if (Array.isArray(c) && c[0] === '=') ans.push([typeof r[0] === 'string' ? r[0] : r[0][2] || r.find((x) => typeof x === 'string' && x) || '', cols[j][0], c[1]]); }));
  let n = 0; const mm = Math.max(min, ...rows.map((r) => Math.max(...r.map((c, j) => (typeof c === 'string' ? est(c, ws[j] - 16, 16) * 20 + 10 : c[0] === 'f' ? Math.max(c[2] ? est(c[2], ws[j] - 62, 16) * 20 + 8 : 0, 52) : 0)))));
  return { kind: 'table', h, min: head + rows.length * mm + 2, max: head + rows.length * Math.max(max, mm) + 2, w: rows.length, words: rows.map((r) => r.map((c) => (Array.isArray(c) ? c[2] || c[1] : c)).join('|')), key: key !== undefined ? key : [...new Set(ans.map((a) => a[0]))].map((r0) => (r0 ? r0 + ' : ' : '') + ans.filter((a) => a[0] === r0).map((a) => a[2]).join(', ')).join(' · '),
    body: (px) => { n = 0; const rh = Math.floor((px - head - 2) / rows.length);
      return `<div data-fr2-table="1" style="width:${W - 2}px;border:${LN};border-radius:10px;overflow:hidden;background:#FFFFFF;flex:1 0 auto;display:flex;flex-direction:column">` + `<div style="display:flex;flex:0 0 ${head}px;background:#F3ECDD">${cols.map((c, j) => `<div class="w1-cap" data-dk-box style="width:${ws[j]}px;box-sizing:border-box;font-size:15.5px;line-height:17px;display:flex;align-items:center;justify-content:center;padding:0 5px;${j ? 'border-left:' + LN : ''}">${esc(c[0])}</div>`).join('')}</div>` +
        rows.map((r) => `<div style="display:flex;flex:1 0 ${rh}px;border-top:${LN};box-sizing:border-box">${r.map((c, j) => { const b = `width:${ws[j]}px;box-sizing:border-box;display:flex;align-items:center;gap:6px;padding:2px 7px;${j ? 'justify-content:center;border-left:' + LN : ''}`, mid = j || rows.length === 1; if (typeof c === 'string') return `<div style="${b}"><div class="s1-sent" data-dk-box style="flex:1 1 0;min-width:0;font-size:16px;line-height:20px;${mid ? 'text-align:center' : ''}${big ? ';font-size:' + big + 'px' : ''}">${esc(c)}</div></div>`; if (c[0] === '=') return `<div style="${b}" data-c3-item="c${++n}" data-c3-key="${esc(c[1])}"></div>`; if (c[0] === 'o') return `<div style="${b}" data-c3-item="c${++n}" data-c3-key="${esc(c[1])}"><span style="width:26px;height:26px;border:2.2px solid #33302B;border-radius:6px;display:block"></span></div>`; return `<div style="${b}">${S.fig(fig(c[1]), Math.min(rh - 8, 70), 0)}${c[2] ? `<div class="s1-sent" data-dk-box style="flex:1 1 0;min-width:0;font-size:16px;line-height:20px">${esc(c[2])}</div>` : ''}</div>`; }).join('')}</div>`).join('') + '</div>'; } };
}
/** the helper of one page: that of CP, with the names of this batch's pictures, plus trous / table */
function at(id, lv, ctx, tight = 0) {
  const c = F.at(id, lv, ctx), o = { ...c };
  for (const k of ['tri', 'relie', 'vf', 'q', 'coche', 'ordre', 'etapes', 'mots', 'lettres', 'liste', 'choix', 'lis']) o[k] = (...a) => c[k](...a.map(deep));
  let i = 0; const order = (all, ans) => { const b = S.B.makeRng(`fr2-${id}-${lv}-g${i++}-${c.no}`).shuffle(all.slice()); if (b.length > 1 && b.every((x, j) => x === ans[j])) b.push(b.shift()); return b; };
  o.trous = (h, t, p = {}) => trous(h, t, { ...p, order });
  /** pictures side by side with a word under each, nothing to fill in */
  o.rang = (h, L, { min = 100, max = 150, key = '' } = {}) => { const X = L.map(([f, t]) => ({ f: fig(f), t })), cw = Math.floor((W - (X.length - 1) * 10) / X.length), tl = Math.max(...X.map((x) => S.est(x.t || '', cw - 10))); return { ...c.art(h, (px) => `<div style="display:flex;gap:10px;width:${W}px">${X.map((x) => { const sc = x.f.sc || x.f.osc, fs = Math.floor(Math.min(px - tl * 21 - 8, (cw - 8) * (sc ? 0.75 : 1))); return `<div style="width:${cw}px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px">${S.fig(x.f, fs, 0)}${x.t ? S.cap(x.t, cw - 4) : ''}</div>`; }).join('')}</div>`, { min, max, key, words: L.map((x) => x[1] || x[0]) }), plain: true }; };
  o.regle = (t) => ({ ...c.regle(t), words: [t] });
  for (const k of ['ecris', 'lis', 'choix', 'dessine']) { const f0 = o[k]; o[k] = (...a) => { const r = f0(...a); return { ...r, words: (r.words || []).concat(JSON.stringify(a.filter((x) => typeof x !== 'number'))) }; }; }
  /** sentences to number from 1: the right order is that of L */
  o.numero = (h, L, p = {}) => c.lettres(h, L.map((t, j) => [t, String(j + 1)]), p);
  // some cards with a picture, some without: the key names them all, never a letter among names
  const tri0 = o.tri; o.tri = (...a) => { const r = tri0(...a), parts = r.key.split(' · ').flatMap((x) => x.replace(/^.*?: /, '').split(', ')); return parts.some((x) => /^[a-h]$/.test(x)) && parts.some((x) => x.length > 1) ? { ...r, key: r.key.replace(/(: |, )([a-h])(?=, | · |$)/g, (z, s, l) => s + r.words['abcdefgh'.indexOf(l)]) } : r; };
  // a free answer is called so in the key
  const mots0 = o.mots; o.mots = (...a) => { const r = mots0(...a); return /…/.test(r.key || '') ? { ...r, key: r.key.split(' · ').every((x) => /…$/.test(x)) ? 'réponse libre' : r.key.replace(/…/g, 'réponse libre') } : r; };
  const ordre0 = o.ordre; o.ordre = (...a) => { const r = ordre0(...a); return { ...r, key: r.key && r.key.replace(/J\.-C(?!\.)/g, 'J.-C.') }; };
  // whole sentences in the key: no full stop before a comma
  const coche0 = o.coche; o.coche = (...a) => { const r = coche0(...a); return r.key ? { ...r, key: r.key.replace(/\., /g, ' ; ').replace(/\.$/, '') } : r; };
  /** questions in this order: the first one first */
  o.suite = (h, L, p = {}) => S.ask(h, L.flatMap(([q, a, w, f]) => S.Q([{ q: nb(q), a: nb(a), w: w.map(nb), f: f ? fig(f) : null }], 1, c.ctx, c.key(), 0)), p);
  o.table = table; o.nb = nb; o.fig = fig; o.D = ART;
  // a long list has too many orders to write them all out
  o.melange = (L) => (L.length < 7 ? c.melange(L) : S.B.makeRng(`fr2-${id}-${lv}-m${i++}-${c.no}`).shuffle(L.slice()));
  // a level that is too full asks one question less, the same number on every copy (tightOf)
  const less = { q: (n, t) => n - (t >= 1 && n > 2 ? 1 : 0) - (t >= 3 && n > 3 ? 1 : 0), vf: (n, t) => n - (t >= 2 && n > 2 ? 1 : 0) - (t >= 5 && n > 3 ? 1 : 0), relie: (n, t) => n - (t >= 4 && n > 4 ? 1 : 0) };
  const q0 = o.q, vf0 = o.vf, relie0 = o.relie;
  o.q = (h, L, n, p = {}) => q0(h, L, less.q(n, tight), p); o.vf = (h, a, b, n, p = {}) => vf0(h, a, b, less.vf(n, tight), p); o.relie = (h, L, n, p = {}) => relie0(h, L, less.relie(n, tight), p);
  return o;
}
/** the pages are built by the kit of CP with this helper */
const prep = (p, tight) => ({ ...p, lv: (lv, c0) => p.lv(lv, Object.assign(at(p.id + (p.u || ''), lv, c0.ctx, tight), { unit: p.u })) });
const TIGHT = {};
/** how much a level must give up so that every one of its first ten copies fits the page */
function tightOf(q, lv, ctx) {
  const k = `${q.id}|${q.u || ''}|${lv}`; if (TIGHT[k] !== undefined) return TIGHT[k];
  let t = 0; for (let i = 1; i <= 10; i++) for (;;) { try { F.buildPage(prep(q, t), lv, { ...ctx, seedVariant: i }); break; } catch (e) { if (!/too full/.test(e.message) || t >= 5) throw e; t++; } }
  return (TIGHT[k] = t);
}
function buildPage(p, difficulty, ctx, unit) {
  const q = p.units ? { ...p, ...p.units[unit || Object.keys(p.units)[0]], u: unit || Object.keys(p.units)[0], id: p.id, title: p.title.replace('{L}', p.units[unit || Object.keys(p.units)[0]].low) } : p, lv = Number(difficulty) || 2, r = F.buildPage(prep(q, tightOf(q, lv, ctx)), difficulty, ctx);
  const fix = (x) => ({ ...x, title: tenir(nb(x.title)), bodyHtml: typo(x.bodyHtml || '') });
  return { ...r, bodyHtml: body(r.bodyHtml), extraPages: (r.extraPages || []).map(fix) };
}
/** the register line of a new type */
const T = (slug, type, point, strand, skillEn, en) => ({ slug, type, point: point.replace(/^=/, '').includes(':') ? point.replace(/^=/, '') : '2:' + point, reuse: point.startsWith('='), strand, skillEn, en });
module.exports = { ...F, TIGHT, titre: (t) => tenir(F.brk(t)), ty: nb, typo, fig, name, deep, trous, table, at, buildPage, T, ART, verify: F.verify, levelSetWords: F.levelSetWords, frVerifyInPage: F.frVerifyInPage };
