/**
 * _fr-world-1-kit.js: the kit of the French CP pages of « Questionner le monde » and « Histoire, géographie, EMC » (batch
 * fr-world-1, Daily Teaching System, 2026-12-22). The layout, the dealing of copies and the answer stamps are those of
 * _sv-world-1-kit.js; the page « Pour l'enseignant », the typography (’, no-break spaces) and every word are French.
 * A figure is one string: 'theme/noun' or 'su/noun' (library) · '!x' (this batch) · 'o:' things and 'k:' scenes of
 * _sv-world-k-art · 'w:' things and 'c:' scenes of _sv-world-1-art · 'P:' _sv-p-themes-art · '2:' '3:' _sv-world-2/3-art ·
 * 'f:' a family. '#2' after a scene = which child.
 */
'use strict';
const S = require('./_sv-world-1-kit.js');
const FR = require('./_fr-lit-k-kit.js');
const ME = require('./_fr-world-1-art.js');
const PT = require('./_sv-p-themes-art.js');
const MORE = { 2: require('./_sv-world-2-art.js'), 3: require('./_sv-world-3-art.js') };
const { N, K, W, DK, ART, KA, est, esc } = S;

/* ---------------------------------------------------------------- text */
const NB = '\u00a0';
const ty = (s) => FR.ty(s).replace(/(\d) (h|min|°C|km|m|kg|points?|ans|jours|heures|minutes|pattes|euros?|mai|juin|juillet|novembre|septembre)(?![a-zéè])/g, `$1${NB}$2`).replace(/ (\d)(?=\.?$)/g, `${NB}$1`);
const NOSV = [[/^STOPP!?$/, 'STOP'], [/^Hej!$/, 'Salut' + NB + '!'], [/^Orden:$/, 'Mots' + NB + ':']];
/** French typography in the text of the finished markup, never in its attributes */
const typo = (html) => html.replace(/>([^<>]+)</g, (m, t) => { let x = t; for (const [a, b] of NOSV) if (a.test(x.trim())) x = b; return '>' + ty(x) + '<'; });

/* ---------------------------------------------------------------- figures */
const cache = {};
/** laïcité: in a French public school the staff wears no religious sign, and no picture of these pages shows one as decoration.
 *  The shared cast has one adult with a headscarf: a scene that would draw her takes the next figures instead. */
const SIGNE = '#4E7F9E', signe = (fn) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].some((v) => fn(v).includes(SIGNE));
const neutre = (fn) => (v) => { for (let k = 0; k < 7; k++) { const s = fn((v || 0) + k); if (!s.includes(SIGNE)) return s; } throw new Error('fr-world-1: a religious sign in every variant'); };
function reg(kind, name, fn) { const id = `fr1-${kind}-${name}`; const at = kind.startsWith('s') ? ART.OSC : ART.OWN; if (!at[id]) at[id] = fn; return id; }
function fig(k) {
  if (!k || typeof k !== 'string') return k || null;
  if (cache[k]) return { ...cache[k] };
  const m = /^(!|o:|k:|w:|c:|P:|2:|3:|f:)?(.+?)(?:#(\d+))?$/.exec(k), [, p, n, v] = m, vv = v === undefined ? {} : { v: Number(v) }; let f;
  const from = (own, sc, tag) => (own[n] ? { own: reg('o' + tag, n, own[n]) } : sc[n] ? { osc: reg('s' + tag, n, neutre(sc[n])), ...vv } : null);
  if (!p) f = /^su\//.test(n) ? { art: n.slice(3) } : { pic: n };
  else if (p === '!') f = from(ME.OWN, ME.SC, 'm');
  else if (p === 'o:') f = KA.OBJ[n] && { obj: n };
  else if (p === 'k:') f = KA.SC[n] && (signe(KA.SC[n]) ? { osc: reg('sk', n, neutre(KA.SC[n])), ...vv } : { sc: n, ...vv });
  else if (p === 'w:') f = ART.OWN[n] && { own: n };
  else if (p === 'c:') f = ART.OSC[n] && (signe(ART.OSC[n]) ? { osc: reg('sc', n, neutre(ART.OSC[n])), ...vv } : { osc: n, ...vv });
  else if (p === 'P:') f = from(PT.OBJ, PT.SC, 'p');
  else if (p === 'f:') f = KA.FAM[n] && { osc: reg('sf', n, () => KA.R(0, 0, 160, 124, '#F4F8EE', 0, 0) + KA.R(0, 96, 160, 28, '#DCEBCB', 0, 0) + KA.FAM[n]()) };
  else f = from(MORE[p[0]].OWN, MORE[p[0]].OSC, 'x' + p[0]);
  if (!f) throw new Error('fr-world-1: no picture ' + k);
  cache[k] = f; return { ...f };
}

/* ---------------------------------------------------------------- the helper of one page */
const lines = (s) => [].concat(s || []).filter(Boolean);
/** k things for this copy, whatever they are (take() of the kit below joins lists) */
const some = (pool, k, ctx, tag) => S.take(pool.map((_, i) => i), k, ctx, tag).map((i) => pool[i]);
/** vrai / faux and oui / non: no rhythm may give the answers away (coordinator, 23 December 2026; the limits of scripts/assessments/vf-pattern.js: no row
 *  that alternates, no two blocks, no pattern that comes again). A row without a rhythm stays as S.T deals it. Four rows with one are dealt again, three of
 *  one answer and one of the other, the two copies of a pair the other way round; longer rows only change places; of rows of three, one copy in five may alternate */
const suiteMax = (r) => { let m = 0, k = 0; r.forEach((x, i) => { k = i && x === r[i - 1] ? k + 1 : 1; m = Math.max(m, k); }); return m; };
const rythme = (r) => { const n = r.length, v = r.filter(Boolean).length, tours = r.filter((x, i) => i && x !== r[i - 1]).length; if (n < 3) return false;
  return tours === n - 1 || suiteMax(r) > 3 || suiteMax(r.map((x, i) => (i % 2 ? 1 - x : x))) > (n > 6 ? 4 : n > 3 ? 3 : 2) || Math.min(v, n - v) < Math.floor(n / 3) || [1, 2, 3].some((p) => n >= 2 * p && r.every((x, i) => i < p || x === r[i - p])) || (n > 3 && tours === 1 && Math.min(v, n - v) > 1); };
function places(n, k) { const L = []; for (let b = 0; b < 1 << n; b++) { const r = Array.from({ length: n }, (_, i) => (b >> i) & 1); if (r.filter((x) => !x).length === k && !rythme(r)) L.push(r); } return L; }
function T2(pools, n, ctx, key, size = null) {
  const deal = (no) => S.T(pools, n, { ...ctx, seedVariant: no }, key, size), no = S.noOf(ctx), rows = deal(no), r = rows.map((x) => x.c), rng = (t) => S.B.makeRng(`fr1|${key}|${t}`); if (!rythme(r)) return rows;
  const range = (seat) => { const q = [0, 1].map((c) => rows.filter((x) => x.c === c)); return seat.map((c) => q[c].shift()); };
  if (n === 3) { const un = Math.floor((no - 1) / 5) * 5 + 1; for (let i = un; i < no; i++) if (rythme(deal(i).map((x) => x.c))) return range(rng('t' + no).shuffle([[r[0], r[0], r[1]], [r[1], r[0], r[0]]])[0]); return rows; }
  if (n === 4 && !size && pools.every((q) => q.length >= 3)) { const { p, half } = S.pairOf(ctx), plus = (rng('p' + p).int(0, 1) + half) % 2, seat = rng('p' + p + 's').shuffle(places(4, 3))[half].map((c) => (plus ? 1 - c : c));
    const q = pools.map((L, c) => { const a = rng(`p${p}${c}`).shuffle(L.slice()); return half ? a.reverse() : a; }); return seat.map((c) => ({ c, x: q[c].shift() })); }
  const seats = places(n, r.filter((c) => !c).length); return seats.length ? range(rng('s' + S.pairOf(ctx).p).shuffle(seats)[S.pairOf(ctx).half % seats.length]) : rows;
}
const OUI = /^(vrai|oui)$/, NON = /^(faux|non)$/;
const swKey = (p) => { p.key = p.key.replace(/\bbild (\d)/g, 'image $1').replace(/\brad (\d)/g, 'ligne $1'); return p; };
function at(id, lv, ctx) {
  let i = 0; const key = () => `fr1-${id}-${lv}-${i++}`;
  const row = (x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1], short: x[2] } : { text: x });
  const c = {
    ctx, lv, no: S.noOf(ctx), pair: S.pairOf(ctx), ty, fig, key,
    /** one of the list for this copy (the two copies of a pair get different ones) */
    un: (list) => list[(S.noOf(ctx) - 1) % list.length],
    prends: (pool, n) => some(pool, n, ctx, key()),
    melange: (list) => S.perm(list.length, ctx, key()).map((k) => list[k]),
    tri: (h, cols, pools, n, o = {}) => S.sort(h, cols.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1], key: x[2] } : x)), (cols.length === 2 && OUI.test(cols[0]) && NON.test(cols[1]) ? T2 : S.T)(pools, n, ctx, key(), o.sizes || null).map(({ c: j, x }) => ({ ...row(x), key: j })), o),
    relie: (h, pairs, n, o = {}) => { const P = pairs.map((p) => ({ l: { f: fig(p[0]), text: p[1] || '', key: p[4] || p[1] || p[5] || p[3] }, r: { f: fig(p[2]), text: p[3] || '', key: p[5] || p[3] } })); return swKey(S.match(h, ...S.board(P, n, ctx, key()), o)); },
    vf: (h, yes, no, n, o = {}) => { const P = [yes, no].map((L) => L.map((x) => (Array.isArray(x) ? [x[1], fig(x[0])] : x))), jn = !o.labels || (OUI.test(o.labels[0]) && NON.test(o.labels[1])); return S.tf(h, (jn ? T2 : S.T)(P, n, ctx, key()).map(({ c: k, x }) => (Array.isArray(x) ? [x[0], k === 0, x[1]] : [x, k === 0])), { labels: ['vrai', 'faux'], ...o }); },
    /** things of two kinds (yes, no) in a row without a rhythm */
    meler: (yes, no, n) => T2([yes, no], n, ctx, key()).map(({ x }) => x),
    q: (h, pool, n, o = {}) => S.ask(h, S.Q(pool.map(([q, a, w, f]) => ({ q, a, w, f: fig(f) })), n, ctx, key(), o.k || 0), o),
    coche: (h, yes, no, nr, nw, o = {}) => { const f = (L) => L.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })); return S.pick(h, S.mix(f(yes), f(no), nr, nw, ctx, key()), o); },
    ordre: (h, L, o = {}) => S.order(h, L.map(row), S.perm(L.length, ctx, key()), o),
    etapes: (h, L, o = {}) => S.steps(h, L.map(row), S.perm(L.length, ctx, key()), o),
    /** write the missing word; rows [fig, text, answer] */
    mots: (h, rows, n, o = {}) => { const R = (o.fixe ? rows : some(rows, n, ctx, key())).map(([f, text, ans]) => ({ f: fig(f), text, ans: ans || 'à remplir par l’enfant' })), all = [...new Set(R.map((r) => r.ans).concat(o.plus || []))], b = S.B.makeRng(key() + S.noOf(ctx)).shuffle(all.slice()); if (b.length > 1 && b.every((x, j) => R[j] && x === R[j].ans)) b.push(b.shift()); return S.fill(h, R, o.nobank ? [] : b, { bankLab: 'Mots :', ...o }); },
    lettres: (h, rows, o = {}) => S.letters(h, S.perm(rows.length, ctx, key()).slice(0, o.n || rows.length).map((k) => rows[k]).map(([text, ans, short, f]) => ({ text, ans, short, f: fig(f) })), o),
    liste: (h, items, o = {}) => S.check(h, items.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })), o),
    choix: (h, items, o = {}) => S.choose(h, items.map(([f, text]) => ({ f: fig(f), text })), o),
    dessine: (h, labs = '', o = {}) => S.draw(h, labs, o),
    ecris: (h, n = 2, start = '') => S.write(h, n, { start }),
    lis: (h, s, f, o = {}) => S.text(h, s, fig(f), o),
    regle: (s) => S.rule(s),
    /** a drawing of its own height: fn(w, px) -> inner svg markup of vb */
    grand: (h, name, vb, fn, { min, max = min, ...o }) => S.art(h, (px) => big(name, vb, fn, px), { min, max, ...o }),
    art: (h, html, o) => S.art(h, html, o),
  };
  return c;
}
/** a wide drawing of this batch: vb = [w, h] */
function big(name, vb, fn, px, w = W) { const hh = Math.floor(Math.min(px, w * vb[1] / vb[0])), ww = Math.floor(hh * vb[0] / vb[1]); return `<div style="display:flex;justify-content:center;width:${W}px"><div data-dk-box data-w1-big="${name}" style="line-height:0;border-radius:10px;overflow:hidden;width:${ww}px;height:${hh}px;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${ww}" height="${hh}" viewBox="0 0 ${vb[0]} ${vb[1]}" style="display:block" data-lcs-prim="ns-art">${fn()}</svg></div></div>`; }

/* ---------------------------------------------------------------- the page */
const AVAIL = 656, HEADW = 640, GAP = { sort: 6, steps: 6, choose: 9, match: 8, order: 10, tf: 6, ask: 6, pick: 9, check: 9, fill: 7, letters: 7 };
const headH = (p) => (p.h ? est(p.h, HEADW, 18) * 23 + 7 : 0);
const PETITS = 'Lisez toutes les phrases de la page à voix haute : en ce début d’année, vos élèves montrent, cochent et écrivent, ils ne lisent pas encore seuls.';
function compose(p, lv, out) {
  const P = out.parts.filter(Boolean), fixed = P.reduce((a, q) => a + headH(q), 0) + (P.length - 1) * 10, minSum = P.reduce((a, q) => a + q.min, 0);
  if (fixed + minSum > AVAIL + 6) throw new Error(`fr-world-1: ${p.id} level ${lv} is too full: ${Math.round(fixed + minSum)} of ${AVAIL} (${P.map((q) => q.kind + ' ' + Math.round(q.min + headH(q))).join(', ')})`);
  const px = P.map((q) => q.min); let left = AVAIL - fixed - minSum;
  for (let t = 0; t < 6 && left > 2; t++) { const open = P.map((q, i) => (q.w && px[i] < q.max ? q.w : 0)), sum = open.reduce((a, b) => a + b, 0); if (!sum) break; const give = left; P.forEach((q, i) => { if (!open[i]) return; const g = Math.min(q.max - px[i], give * open[i] / sum); px[i] += g; left -= g; }); }
  let k = 0; const nums = P.map((q) => (q.h && !q.plain ? ++k : 0));
  const html = P.map((q, i) => `<div data-w1-part="${q.kind}" style="flex:${q.w || 0} 0 auto;display:flex;flex-direction:column;gap:7px">${q.h ? `<div style="display:flex;align-items:center;gap:8px;width:${W}px">${k > 1 && nums[i] ? K.num(nums[i]) : ''}${K.head(q.h, '', 'font-size:18px;line-height:22px')}</div>` : ''}<div class="w1-body"${q.attrs ? ' ' + q.attrs : ''} style="flex:1 0 auto;min-height:${Math.floor(px[i])}px;gap:${GAP[q.kind] || 6}px">${q.body(Math.floor(px[i]))}</div></div>`).join('');
  const cle = P.map((q, i) => (q.key ? `${k > 1 && nums[i] ? nums[i] + '. ' : ''}${q.key}` : '')).filter(Boolean).concat(lines(out.key)).join('\n').replace(/([^\s\u00a0\u202f]): /g, '$1 : ').replace(/’ (?=[a-zà-ÿœA-ZÀ-Þ])/g, '’');
  const parts = [{ label: 'Comment faire', text: lines(out.how).concat(p.per <= 2 && !out.muet ? [PETITS] : []).join(' ') }, ...(out.read ? [{ label: 'À lire à voix haute', text: lines(out.read).join('\n'), read: true, pre: true }] : []), ...(cle ? [{ label: 'Corrigé', text: cle, pre: true }] : []), ...(out.know ? [{ label: 'Bon à savoir', text: out.know, small: true }] : []), ...(out.safe ? [{ label: 'Attention', text: out.safe, small: true }] : [])];
  const title = (p.titleOf && p.titleOf[lv]) || p.title, t = N.K.teacherPage(title, parts);   // titleOf: a level that shows less than the title names
  return { html: typo(html), meta: { mode: p.id, level: lv, fr1: true, left: Math.round(left), ord: P.flatMap((q) => q.words || []).concat(out.words || []) }, extraPages: [{ ...t, title: ty('Pour l’enseignant : ' + title), bodyHtml: typo(t.bodyHtml || '') }] };
}
function buildPage(p, difficulty, ctx) {
  const lv = Number(difficulty) || 2; N.S.startPage(S.noOf(ctx));
  const r = p.lv(lv, at(p.id, lv, ctx)), o = Array.isArray(r) ? { parts: r } : r, pick = (k) => (o[k] !== undefined ? o[k] : Array.isArray(p[k]) && k !== 'read' ? p[k][lv - 1] : p[k]);
  const out = compose(p, lv, { ...o, how: pick('how'), know: pick('know'), safe: pick('safe'), read: pick('read') });
  return { bodyHtml: `<style>${DK.CSS}${N.S.CSS}${CSS}</style><div class="dk-root w1" data-ws-content data-dk="c3-s1-noso-w1-fr-${p.id.toLowerCase()}" data-c3-level="${lv}" lang="fr" style="justify-content:space-between;gap:10px">${out.html}</div>`, meta: out.meta, extraPages: out.extraPages };
}
const CSS = `
.w1 .c3-optw{font-size:16px;line-height:19px}
.w1 .c3-letter{width:26px;height:26px;font-size:16px;line-height:18px}
.w1-body{display:flex;flex-direction:column;min-height:0;width:${W}px}
.w1-read{box-sizing:border-box;width:${W}px;background:#FFF9EC;border:2px solid #F0E4CB;border-radius:12px;padding:8px 14px;font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;line-height:23px;color:#33302B;display:flex;align-items:center;gap:12px}
.w1-cap{font-family:'Nunito',sans-serif;font-weight:800;font-size:17px;line-height:20px;color:#33302B;text-align:center}
`;
/** no Swedish may be left on a French page */
function frVerifyInPage() { const R = document.querySelector('[data-dk^="c3-s1-noso-w1-fr-"]'); if (!R) return ['no fr-world-1 root']; const t = R.textContent, f = []; if (/[åäöÅÄÖ]/.test(t.replace(/Noël/g, ''))) f.push('a Swedish letter on the page: ' + (t.match(/.{0,12}[åäöÅÄÖ].{0,12}/) || [''])[0]); if (/\b(och|inte|rätt|bild|rad \d|Facit|Till läraren|Orden)\b/.test(t)) f.push('a Swedish word on the page'); if (/ [?!:;]/.test(t.replace(/\u00a0/g, '_'))) f.push('a plain space before ? ! : ;'); if (/'/.test(t)) f.push('a straight apostrophe');
  // every globe and map: known places on land lie inside the land shape, known places at sea do not; painted: the sea is blue, the land is not
  const PTS = { europeAfrique: [[[20, 8], [10, 25], [-4, 40], [24, 50]], [[-22, 22], [0, -10], [18, 35], [62, 8]]], ameriques: [[[-100, 44], [-58, -10], [-65, -30], [-75, 58]], [[-45, 25], [-115, 0], [-90, 25], [-80, -40]]], asieOceanie: [[[104, 36], [134, -25], [78, 22], [95, 58]], [[90, -10], [150, 20], [88, 14], [115, -45]]] }, C = { europeAfrique: [12, 18], ameriques: [-85, 8], asieOceanie: [112, 8] }, D = Math.PI / 180;
  const orth = (n, [lo, la]) => { const [a, b] = C[n], l = (lo - a) * D, p = la * D; return [500 + 500 * Math.cos(p) * Math.sin(l), 500 - 500 * (Math.cos(b * D) * Math.sin(p) - Math.sin(b * D) * Math.cos(p) * Math.cos(l))]; }, eu = ([lo, la]) => [(lo + 11) * 24 * Math.cos(48 * D), (60 - la) * 24];
  const look = (e) => { const m = (getComputedStyle(e).fill.match(/[\d.]+/g) || [0, 0, 0]).map(Number); return m[2] - m[0]; }, blue = (e) => look(e) > 25, white = (e) => /255, 255, 255/.test(getComputedStyle(e).fill);
  const test = (name, seaEl, lands, land, sea) => { const inn = ([x, y]) => lands.some((e) => { const q = e.ownerSVGElement.createSVGPoint(); q.x = x; q.y = y; return e.isPointInFill(q); });
    if (!lands.length || !seaEl) return f.push(name + ': no land or no sea'); if (land.some((q) => !inn(q))) f.push(name + ': land is not filled as land'); if (sea.some(inn)) f.push(name + ': sea is filled as land'); if (!white(seaEl) && !blue(seaEl)) f.push(name + ': the sea is not blue'); if (lands.some(blue)) f.push(name + ': land is blue'); };
  for (const s of R.querySelectorAll('[data-w1-sea]')) { const n = s.getAttribute('data-w1-sea'), L = [...s.parentNode.querySelectorAll(`[data-w1-land="${n}"]`)]; if (n === 'europe') test(n, s, L, [[2.4, 46.6], [10.2, 51], [-3.8, 40.2], [8.1, 46.8]].map(eu), [[-6.7, 46.2], [5.6, 41.2]].map(eu)); else test('globe ' + n, s, L, PTS[n][0].map((q) => orth(n, q)), PTS[n][1].map((q) => orth(n, q))); }
  for (const s of R.querySelectorAll('[data-lcs-sea]')) test('planisphere', s, [...s.ownerSVGElement.querySelectorAll('[data-lcs-land]')], [[1005, 357], [1544, 299], [1632, 660], [589, 537], [529, 160]], [[780, 330], [250, 450], [1330, 600], [900, 700]]);
  return f; }
async function verify(page) { return [].concat(await S.verify(page), await page.evaluate(frVerifyInPage)); }
module.exports = { ...S, S, ty, typo, brk: FR.brk, fig, at, big, ME, PT, compose, buildPage, verify, frVerifyInPage, levelSetWords: S.levelSetWords };
