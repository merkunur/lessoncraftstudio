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
/** the typography of a page, its <style> left alone: inside it 'Nunito' became ’Nunito’ and the page printed Arial (2026-12-23, qa/page-fonts.js) */
const body = (h) => h.split(/(<style[\s\S]*?<\/style>)/).map((x, i) => (i % 2 ? x : typo(x))).join('');

/* ---------------------------------------------------------------- figures: '~x' */
const done = {}, RE = /^~([\w-]+)(#\d+)?$/;
function name(k) {
  const m = RE.exec(k); if (!m) return k; const [, n, v = ''] = m, scene = !ART.OWN[n] && !!ART.SC[n]; if (!scene && !ART.OWN[n]) throw new Error('fr-world-3: no picture ' + k);
  const id = 'fr3-' + n; if (!done[id]) { (scene ? S.ART.OSC : S.ART.OWN)[id] = scene ? ART.SC[n] : ART.OWN[n]; done[id] = 1; }
  return (scene ? 'c:' : 'w:') + id + (scene ? v : '');
}
const deep = (x) => (typeof x === 'string' ? (RE.test(x) ? name(x) : x) : Array.isArray(x) ? x.map(deep) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, deep(v)])) : x);
const fig = (k) => K2.fig(deep(k));

/* ---------------------------------------------------------------- a word or a number to write beside a text */
const NARROW = 5, wide = (t) => 4 + 1.1 * [...String(t)].reduce((a, ch) => a + (/[ iîïljI’'.,:;!|()]/.test(ch) ? NARROW : /[tfr-]/.test(ch) ? 6.5 : /[→…]/.test(ch) ? 19 : /[mwMW%]/.test(ch) ? 15 : /[A-ZÀÉÈÊÇ0-9]/.test(ch) ? 11.6 : 10.4), 0);
/** rows: [{ f, text, ans }]; a long text stands above its line, a short one beside it */
function fill3(h, rows, bank, { cols = 1, min = 58, max = 84, figMax = 78, bankLab = 'Mots :' } = {}) {
  const X = S.K, W = 675, n = Math.ceil(rows.length / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), bH = bank.length ? 40 : 0, inn = cw - 32, up = (x) => x.text && wide(x.text) > inn - (x.f ? 60 : 0) - 130, mn = Math.max(min, rows.some(up) ? 74 : 0), mx = Math.max(max, mn);
  const grow = (px) => `min-height:${px}px;flex:1 1 ${px}px`;
  return { kind: 'fill', h, min: bH + n * (mn + 7), max: bH + n * (mx + 7), w: n,
    body: (px) => { const rh = Math.floor((px - bH) / n) - 7, fs = Math.max(48, Math.min(rh - 8, figMax)); let o = bH ? `<div style="display:flex;align-items:center;justify-content:center;gap:8px;height:${bH - 6}px;flex-shrink:0">${X.label(bankLab)}${bank.map(X.tile).join('')}</div>` : '';
      for (let r = 0; r < n; r++) o += `<div style="display:flex;gap:10px;width:${W}px;${grow(rh)}">` + rows.slice(r * cols, (r + 1) * cols).map((x, i) => {
        const fw = x.f ? fs + 10 : 0, u = up(x), tw = x.text ? Math.ceil(wide(x.text)) : 0, w = u ? inn - fw : inn - fw - (tw ? tw + 10 : 0), item = `<div data-c3-item="w${r * cols + i + 1}" data-c3-key="${S.N.esc(x.ans)}">${X.writeRow(w, u ? 40 : 44)}</div>`, lab = x.text ? `<span class="s1-word" data-dk-box style="${u ? `width:${w}px;text-align:left;` : `width:${tw}px;`}font-size:17px">${S.N.esc(x.text)}</span>` : '';
        return X.card((x.f ? S.fig(x.f, fs, r + i) : '') + (u ? `<div style="display:flex;flex-direction:column;gap:1px;width:${w}px">${lab}${item}</div>` : lab + item), cw, 'auto', '', 'display:flex;align-items:center;gap:10px;padding:0 12px;'); }).join('') + '</div>';
      return o; },
    key: rows.map((x) => (x.text ? x.text + ' ' : '') + x.ans).join(' · '), words: rows.map((x) => x.ans) };
}
/* ---------------------------------------------------------------- the helper of one page */
function at(id, lv, ctx, tight = 0) {
  const c = K2.at(id, lv, ctx, tight), o = {};
  for (const k of Object.keys(c)) o[k] = typeof c[k] === 'function' && !['un', 'prends', 'melange', 'key', 'art', 'grand'].includes(k) ? (...a) => c[k](...a.map(deep)) : c[k];
  o.D = ART; o.nb = nb; o.fig = fig;
  /** steps or sizes to number never stand in the right order already */
  o.lettres = (h, rows, p = {}) => { const R = deep(rows); if (!R.every((x) => /^\d+$/.test(x[1]))) return c.lettres(deep(h), R, p); const M = c.melange(R).slice(0, p.n || R.length); if (M.every((x, j) => !j || +M[j - 1][1] <= +x[1])) M.reverse(); const r = S.letters(deep(h), M.map(([text, ans, short, f]) => ({ text, ans, short, f: fig(f) })), p); return { ...r, key: String(r.key).replace(/J\.-C(?=\s?:)/g, 'J.-C.') }; };
  o.numero = (h, L, p = {}) => o.lettres(h, L.map((x, j) => [x, String(j + 1)]), p);
  // every exercise has a heading, so every exercise has its number, on the sheet and in the key (review of 2026-12-22)
  const q1 = o.q, vf1 = o.vf; o.q = (h, L, n, p = {}) => {
    if (n === 1 && /^Coche(?: la bonne réponse)?\.$/.test(h)) h = '';
    if (n !== 1) return q1(h || 'Coche la bonne réponse.', L, n, p);
    if (h) { const r = q1(h, L, n, p); return { ...r, body: (px) => r.body(px).replace(/<span class="c3-letter"[^>]*>a<\/span>/, ''), key: String(r.key).replace(/^a /, '') }; }
    // one question alone: the question itself is the heading with the number
    const [x] = S.Q(deep(L).map(([q, a, w, f]) => ({ q, a, w, f: f ? fig(f) : null })), 1, c.ctx, c.key(), p.k || 0), stack = p.stack != null ? p.stack : x.o.reduce((a, s) => a + s.length * 8.8 + 52, 0) > 675 - 34 - (x.f ? 70 : 0), m = Math.max(p.min0 || 0, (stack ? x.o.length * 30 : 34) + 12, x.f ? 66 : 0), r = S.ask(nb(x.q), [{ ...x, q: '' }], { ...p, stack });
    return { ...r, min: m + 6, max: Math.max(m, x.f ? 96 : 0) + 12, body: (px) => r.body(px).replace(/<span class="c3-letter"[^>]*>a<\/span>/, ''), key: x.o[x.r], words: [x.q + '>' + x.o[x.r]] };
  }; o.vf = (h, a, b, n, p = {}) => vf1(h || 'Vrai ou faux ? Coche.', a, b, n, p);
  o.coche = (...x) => { const r = c.coche(...x.map(deep)); return r.key ? { ...r, key: r.key.replace(/([?!]), /g, '$1 ; ') } : r; };
  /** an empty cell is a box to write in: it is marked, so that the page check counts it as used */
  o.table = (...a) => { const r = c.table(...a.map(deep)); return { ...r, body: (px) => r.body(px).replace(/(flex:1 1 0;min-width:0;)([^"]*">)(?=<\/div>)/g, '$1align-self:stretch;$2').replace(/(data-c3-key="[^"]*">)(?=<\/div>)/g, '$1<span data-dk-box style="align-self:stretch;flex:1 1 0"></span>') }; };
  o.mots = (h, rows, n, p = {}) => { const R0 = p.fixe ? rows : c.prends(rows, n), R = R0.map((x) => ({ f: x[0] ? fig(x[0]) : '', text: nb(x[1] || ''), ans: nb(x[2] || 'à remplir par l’enfant') })), all = [...new Set(R.map((r) => r.ans).concat(p.plus || []))], b = all.length > 1 ? c.melange(all) : all; if (b.length > 1 && b.every((x, j) => R[j] && x === R[j].ans)) b.push(b.shift()); return fill3(nb(h), R, p.nobank ? [] : b, p); };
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
  /** a map (or another high drawing) with cards beside it. rows: [[text, letter]] to answer; note: lines to read */
  o.aCote = (h, n, vb, fn, { rows = [], note = [], min = 260, max = 330, mw = 400, ...p } = {}) => { const mk = rows.length ? c.melange(rows) : [];
    return { ...c.art(h, (px) => { const hh = Math.floor(Math.min(px, mw * vb[1] / vb[0])), ww = Math.floor(hh * vb[0] / vb[1]), cw = 675 - ww - 14, k = mk.length + note.length, ch = Math.floor((hh - (k - 1) * 7) / k);
      const cards = note.map((t) => `<div class="w1-read" data-dk-box style="box-sizing:border-box;width:${cw}px;flex:1 1 ${ch}px;display:flex;align-items:center;padding:4px 12px;font-size:17px;line-height:22px">${S.N.esc(nb(t))}</div>`).join('') + mk.map(([t, a], i) => S.K.card(`<div data-c3-item="b${i + 1}" data-c3-key="${S.N.esc(a)}" style="flex-shrink:0">${S.N.S.numBox(36)}</div>` + S.flexSent(nb(t)), cw, 'auto', '', `display:flex;align-items:center;gap:10px;padding:0 10px;flex:1 1 ${ch}px;`)).join('');
      return `<div style="display:flex;gap:14px;width:675px;height:${hh}px"><div data-dk-box data-w1-big="${n}" style="line-height:0;border-radius:10px;overflow:hidden;width:${ww}px;height:${hh}px;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${ww}" height="${hh}" viewBox="0 0 ${vb[0]} ${vb[1]}" style="display:block" data-lcs-prim="ns-art">${fn()}</svg></div><div style="display:flex;flex-direction:column;gap:7px;width:${cw}px;height:${hh}px">${cards}</div></div>`; }, { min, max, words: mk.map((r) => r.join('>')).concat(note), key: mk.map((r) => `${r[0]} : ${r[1]}`).join(' · '), ...p }), ...(mk.length || p.key ? {} : { plain: true }) }; };
  /** a drawn background with pictures of the library on it: items [fig, x, y, size, letter?, lx?, ly?] in the units of vb */
  o.tableau = (h, n, vb, bg, items, p = {}) => { const I = items.map((i) => [fig(i[0]), ...i.slice(1)]); return { ...c.art(h, (px) => { const hh = Math.floor(Math.min(px, 675 * vb[1] / vb[0])), k = hh / vb[1], ww = Math.floor(vb[0] * k), sv = (s, st) => `<svg xmlns="http://www.w3.org/2000/svg" width="${ww}" height="${hh}" viewBox="0 0 ${vb[0]} ${vb[1]}" style="${st}" data-lcs-prim="ns-art">${s}</svg>`; return `<div style="display:flex;justify-content:center;width:675px"><div data-dk-box data-w1-big="${n}" style="position:relative;line-height:0;border-radius:10px;overflow:hidden;width:${ww}px;height:${hh}px;flex-shrink:0">${sv(bg(), 'display:block')}${I.map(([f, x, y, s]) => `<div style="position:absolute;left:${Math.round(x * k)}px;top:${Math.round(y * k)}px;line-height:0">${S.fig(f, Math.round(s * k), 0)}</div>`).join('')}${sv(I.filter((i) => i[4]).map((i) => ART.mark(i[5] === undefined ? i[1] + 10 : i[5], i[6] === undefined ? i[2] + 10 : i[6], i[4], undefined, 0, 13)).join('') + (p.over || ''), 'position:absolute;left:0;top:0')}</div></div>`; }, { min: 200, max: 300, words: items.map((i) => i[0] + (i[4] || '')), ...p }), ...(p.key ? {} : { plain: true }) }; };
  return o;
}
/** something to read or look at is no exercise: no number; an exercise without one answer is called free in the key, with its number */
const range = (q) => { if (!q || !q.h || q.plain || q.key) return q; if (['text', 'rule'].includes(q.kind) || (q.kind === 'art') || (q.kind === 'table' && !(q.words || []).some((w) => /(^|\|)(\||$)/.test(w)))) return { ...q, plain: true }; return { ...q, key: q.kind === 'draw' ? 'dessin libre' : 'réponse libre' }; };
const prep = (p, tight) => ({ ...p, lv: (lv, c0) => { const r = p.lv(lv, Object.assign(at(p.id + (p.u || ''), lv, c0.ctx, tight), { unit: p.u, U: p })); return Array.isArray(r) ? r.map(range) : { ...r, parts: r.parts.map(range) }; } });
const TIGHT = {};
function tightOf(q, lv, ctx) {
  const k = `${q.id}|${q.u || ''}|${lv}`; if (TIGHT[k] !== undefined) return TIGHT[k];
  let t = 0; for (let i = 1; i <= 10; i++) for (;;) { try { F.buildPage(prep(q, t), lv, { ...ctx, seedVariant: i }); break; } catch (e) { if (!/too full/.test(e.message) || t >= 5) throw e; t++; } }
  return (TIGHT[k] = t);
}
/** the key read as a sentence: no full stop or comma left before a colon, pictures counted from the top */
const corrige = (s) => s.replace(/([^C])[.,](?=[\s\u00a0\u202f]*:\s)/g, '$1').replace(/\.([\s\u00a0]+)(?=(?:évaporation|fusion|condensation|solidification)(?![a-zà-ÿ]))/g, ' :$1').replace(/image 1 –/, 'de haut en bas : image 1 –');
function buildPage(p, difficulty, ctx, unit) {
  const u = p.units ? unit || Object.keys(p.units)[0] : null, q = u ? { ...p, ...p.units[u], u, id: p.id } : p, lv = Number(difficulty) || 2, r = F.buildPage(prep(q, tightOf(q, lv, ctx)), difficulty, ctx);
  const fix = (x) => ({ ...x, title: nb(x.title), bodyHtml: typo(corrige(x.bodyHtml || '')) });
  return { ...r, bodyHtml: body(r.bodyHtml), extraPages: (r.extraPages || []).map(fix) };
}
/** the title on paper: a line break after « : » or « ? », and no word cut (a printed line holds about 23 signs) */
function brk(t0) { const t = nb(t0), m = t.match(/^(.*?(?:\u00a0[:?!])) (.+)$/); if (!m) return K2.brk(t); const hold = (s) => (s.length <= 23 ? s.replace(/ /g, NB) : s.replace(/ (?=\S{1,3}$)/, NB).replace(/((?:^| )(?:de|la|le|les|un|une|des|du|et|à|au|aux|en|d’|l’|sur)) /g, '$1' + NB)); return hold(m[1]) + ' ' + hold(m[2]); }
/** the register line of a new type; '=3:x' = a teaching point that exists */
const T = (slug, type, point, strand, skillEn, en) => ({ slug, type, point: point.replace(/^=/, '').includes(':') ? point.replace(/^=/, '') : '3:' + point, reuse: point.startsWith('='), strand, skillEn, en });
/** letters for a list: { name: 'A' … } */
const ab = (L) => Object.fromEntries(L.map((k, i) => [k, 'ABCDEFGHIJ'[i]]));
const de = (n) => (/^[AEIOUÉÈÊHaeiouéèêh]/.test(n) ? 'd’' : 'de ') + n;
/** the page check of the CP kit; the one name with a foreign letter on these pages is Ötzi */
const verify = async (page) => (await F.verify(page)).filter((m) => !(/^a Swedish letter/.test(m) && /Ötzi/.test(m) && !/[åäöÅÄÖ]/.test(m.replace(/Ötzi/g, '').replace(/^a Swedish letter on the page: /, ''))));
module.exports = { ...K2, F, TIGHT, brk, ty: nb, typo, fig, name, deep, at, buildPage, T, ab, de, ART, verify, levelSetWords: F.levelSetWords, frVerifyInPage: F.frVerifyInPage };
