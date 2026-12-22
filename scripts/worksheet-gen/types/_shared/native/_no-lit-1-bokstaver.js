/**
 * _no-lit-1-bokstaver.js: the eleven letter lessons of Norwegian 1. trinn (Batch no-lit-1, Daily Teaching System, 2026-12-22):
 * ten on one engine, from «Bokstavene s, o, l og i» to «Ng og nk»; c, q, w, x and z have a page of their own below.
 *
 *   level 1  hear the sound in pictures / find the letter, big and small, among look-alikes / write it / read the first words
 *   level 2  hear where the sound sits or which sound it is / choose the word for the picture / copy words
 *   level 3  write words sound by sound in lydruter / read a sentence and choose the picture / write the words the teacher says
 *
 * The order of the letters is that of the Norwegian readers (scripts/readers/scope.no.js). READABLE BY CONSTRUCTION: a word the
 * child reads or writes has a steg no later than the lesson (ORD and BILDE carry it, frozen from the parser of the readers; the
 * gate parses every printed word again). In the lydruter a letter that comes later is printed already. What a careful teacher may
 * hear either way (rt, rd, a stum d, o said å, u said o, an unstressed e) never decides an item.
 */
'use strict';
const X = require('../no-lit-1-kit.js');
const P = require('../../../data/literacy/no-lit-1-bilder.js');
const WD = require('../../../data/literacy/no-lit-1-ord.js');
const B = require('../../../data/literacy/no-lit-1-bokstaver.js');
const TP = require('../../../primitives/trace-path.js');
const { W, T, esc } = X, H2 = (W - 10) / 2;

const ORDER = [['s', 'o', 'l', 'i'], ['e', 'r', 'm'], ['a', 't', 'n'], ['å', 'v', 'b'], ['u', 'f', 'k'], ['d', 'g', 'ø'], ['h', 'j', 'p'], ['y', 'æ'], ['c', 'q', 'w', 'x', 'z'], ['ei', 'øy', 'au'], ['ng', 'nk']];
const STEG = [1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 13];
const VOW = new Set(['i', 'e', 'o', 'a', 'u', 'å', 'ø', 'y', 'æ', 'ei', 'øy', 'au']);
const up = (g) => (g.length > 1 ? g : g.toUpperCase());
/** letters that look alike: the decoys of the spotting rows, small and big */
const LOOK = { s: 'z x c e a Z', o: 'c a e Q C D', l: 't k f j T J', i: 'j r t J T E', e: 'a c o F B H', r: 'n v t P B K', m: 'n w h N W H', a: 'e o d V H M', t: 'f l k F L J', n: 'm r h M H U', 'å': 'a o æ A Æ E', v: 'y w u Y W U', b: 'd p h P R D', u: 'n v y V Y N', f: 't l k E T P', k: 'h t x H R X', d: 'b p a O P B', g: 'p q j C O Q', 'ø': 'o å e O Q Å', h: 'n b k N M K', j: 'i g y I L T', p: 'b d q B R F', y: 'v g j V X T', 'æ': 'a e å A E Å', ei: 'ie øy eg au el', 'øy': 'yø ei øg oy au', au: 'ua ou an øy eu', ng: 'gn nk mg ny ig', nk: 'kn ng hk nh ik' };
const CLOSE = { a: ['æ', 'au'], e: ['æ', 'i', 'y', 'ø', 'ei'], i: ['y', 'e', 'ei'], o: ['u', 'å'], u: ['o', 'y', 'ø', 'øy'], 'å': ['o', 'au', 'a'], 'ø': ['y', 'u', 'æ', 'øy'], y: ['i', 'u', 'ø', 'øy'], 'æ': ['e', 'a', 'ø', 'ei', 'au'], ei: ['øy', 'au', 'ai', 'æ'], 'øy': ['ei', 'au', 'ai', 'ø'], au: ['øy', 'ei', 'æ', 'ø'], p: ['b'], b: ['p'], t: ['d'], d: ['t'], m: ['n', 'ng', 'ngk'], n: ['m', 'ng', 'ngk'], k: ['g', 'kj', 'ngk'], g: ['k', 'ng', 'ngk', 'j'], f: ['v'], v: ['f'], s: ['sj', 'kj'], j: ['kj', 'sj'], ng: ['ngk', 'n', 'm', 'g'], nk: ['ng', 'n', 'm', 'k', 'g'] };
const LONG = { aa: 'a', ee: 'e', ii: 'i', oo: 'o', uu: 'u', yy: 'y', 'ææ': 'æ', 'øø': 'ø', 'åå': 'å' };
const toks = (w) => ((P[w] && P[w].g) || (WD[w] && WD[w][0]) || '').replace(/ˈ/g, '').split(' ').filter(Boolean).map((x) => x.split(':'));
const snds = (w) => toks(w).map((x) => LONG[x[1]] || x[1]);
const parts = (w) => { const p = toks(w).map((x) => x[0]); if (!p.length) throw new Error(`no-lit-1: «${w}» has no sound row in no-lit-1-ord.js; its boxes would print empty`); return p; };
const SND = (g) => (g === 'nk' ? 'ngk' : g);
const steg = (w) => (P[w] ? P[w].n : WD[w] ? WD[w][1] : 99);
/** does a child hear sound g in w? true, false, or null when a careful teacher could say both */
function hears(w, g) {
  const TT = toks(w), S = snds(w), s = SND(g);
  if (/r[tdnsl]/.test(w) && 'rtdnsl'.includes(g) && g.length === 1) return null;           // kart, bjørn: one sound in most of the country
  if (TT.some(([sp, so]) => (so === '-' || /^(nd|ld|rd|dt)$/.test(sp)) && 'dtnlr'.includes(g))) return null;
  if (B.U_O.includes(w) && 'uoåøy'.includes(g)) return null;
  if (g === 'j' && ['ei', 'øy', 'ai'].some((x) => S.includes(x))) return null;             // the glide of ei and øy
  if (g === 's' && /^s[l]/.test(w)) return null;                                           // slange: sj-sound in many dialects
  if (g === 'i' && (S.includes('ei') || S.includes('ai'))) return null;
  if (g === 'v' && S.includes('au')) return null;
  const hit = TT.filter((x, i) => S[i] === s);
  if (hit.length) {
    if (hit.every(([sp]) => sp[0] !== g[0])) return null;                                  // tog under å
    if (g === 'e' && !TT.some(([, so]) => so === 'ee')) return null;                       // only an unstressed or a short e
    if (g === 'e' && TT.some(([, so]) => so === 'æ' || so === 'ææ')) return null;
    return true;
  }
  if (S.some((x) => (CLOSE[g] || []).includes(x))) return null;
  if (w.includes(g)) return null;                                                          // the letter is there, the sound is not
  return false;
}
/** pictures not shown yet on this page come first; what is taken is remembered */
let SEEN = new Set(), TOOK = new Set();
const take = (pool, k, v, salt, step) => { const r = [], add = (l) => { if (r.length < k) r.push(...X.deal(l.filter((w) => !r.includes(w)), k - r.length, v, salt, step === undefined ? k : step)); }; add(pool.filter((w) => !SEEN.has(w))); add(pool.filter((w) => !TOOK.has(w))); add(pool); r.forEach((w) => { SEEN.add(w); TOOK.add(w); }); return r; };
/** hj = how many groups of hjerteord the class knows before the lesson (the order of the year: 1.8, 3.6, 5.5, 10.5) */
const HJ_BEFORE = [0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3];
const lesson = (n) => (picsOf(n), { n, gr: ORDER[n - 1], known: [].concat(...ORDER.slice(0, n)), st: STEG[n - 1], hj: HJ_BEFORE[n - 1] });
const words = (L) => Object.keys(WD).filter((w) => WD[w][1] <= L.st);
const has = (w, L) => parts(w).some((x) => L.gr.includes(x) || L.gr.includes(x[0]) && x[0] === x[1]);
const fresh = (L) => words(L).filter((w) => has(w, L));
/** pictures of the lesson; d and g: no picture with a d or g that is written but not heard as d or g (fugl, hund, brød), nor elg, which many say with j */
const ALL = Object.keys(P), stum = (w) => w === 'elg' || toks(w).some(([sp, so]) => /[dg]/.test(sp) && !/^[dg]$/.test(so)); let PICS = ALL;
const picsOf = (n) => { PICS = n === 6 ? ALL.filter((w) => !stum(w)) : ALL; };
const same = (a, b) => a === b || B.LIKT.some((s) => s.includes(a) && s.includes(b));
const list = (gr) => (gr.length === 1 ? gr[0] : gr.slice(0, -1).join(', ') + ' og ' + gr[gr.length - 1]);

/* ------------------------------------------------------------------ the header: printed letters, written letters, key picture */
function header(L, size = 56) {
  const n = L.gr.length, w = Math.floor((W - (n - 1) * 8) / n), lw = n > 3 ? 0 : n > 2 ? 64 : 74;
  return X.row(L.gr.map((g) => {
    const key = B.NOKKEL[g], big = g.length === 1 ? up(g) + ' ' + g : g;
    return X.cream(X.row(`<span class="no-t" data-dk-box data-no-letter="${g}" style="font-size:${n > 3 ? 36 : n > 2 ? 34 : 40}px;line-height:52px;text-align:center">${big}</span>` + (lw ? `<div data-dk-box style="line-height:0;width:${lw}px;height:56px;background:#FFFFFF;border-radius:8px">${TP.strokeWordLane({ text: g, w: lw, h: 56, glyphH: 32, reps: 1, stack: true, align: 'center' }).svg}</div>` : '') + X.fig(P[key].p, n > 3 ? 48 : n > 2 ? 46 : size), n > 2 ? 8 : 22), w, 72, 'justify-content:center;', ` data-no-key="${key}"`);
  }).join(''), 8);
}

/* ------------------------------------------------------------------ level 1 */
/** pictures with a second name that may still decide a sound of these late lessons, once the class has named them */
const NAMED = { ei: ['geit', 'rein', 'bein', 'reir'], 'øy': ['øy', 'fløyte'], nk: ['skinke'], ng: [] };
const okPic = (w, g) => (!P[w].x || (NAMED[g] || []).includes(w)) && (toks(w).length <= 6 || w === 'papegøye' && g === 'øy');
function hearCard(L, g, rng, v, i, o) {
  const yes = PICS.filter((w) => okPic(w, g) && hears(w, g) === true), no = PICS.filter((w) => okPic(w) && toks(w).length <= 5 && hears(w, g) === false);
  const n = o.n, want = Math.min(yes.length, n === 4 ? 2 : 2 + ((v + i) % 3)), y = take(yes, n === 4 && (v + i) % 3 === 0 && yes.length > 2 ? 3 : want, v, 'j' + g);
  const nn = take(no.filter((w) => !y.some((q) => same(q, w))), n - y.length, v, 'n' + g + i, 5);
  const cells = X.unpat(rng, y.map((w) => ({ w, right: true })).concat(nn.map((w) => ({ w, right: false }))), (c) => c.right);
  X.names(cells.map((c) => c.w));
  return X.card(X.row(X.num(i) + `<span class="no-t" data-dk-box style="font-size:26px;line-height:32px;color:${T.teal};min-width:${o.w < W ? 18 : 34}px;text-align:center">${g}</span>` + X.multi(cells.map((c) => ({ html: X.fig(P[c.w].p, o.sz), text: c.w, right: c.right })), { h: o.sz + 12, minW: o.sz + (o.w < W ? 10 : 20), pad: 2, wrap: false, gap: o.w < W ? 5 : 10, style: 'flex:1 1 auto', calc: 'hoor:' + g }), o.w < W ? 6 : 10, 'width:100%'), o.w, o.sz + 20, 'padding:0 10px;');
}
const heard = (g) => PICS.filter((w) => okPic(w, g) && hears(w, g) === true);
function spotRow(L, g, rng, v, i, h) {
  const n = 10, hits = 3 + ((v + i) % 3), dec = LOOK[g].split(' ').filter((x) => x.toLowerCase() !== g);
  const right = Array.from({ length: hits }, (_, k) => (g.length > 1 ? g : (k + v) % 2 ? up(g) : g));
  const cells = X.unpat(rng, right.map((t) => ({ t, right: true })).concat(Array.from({ length: n - hits }, (_, k) => ({ t: dec[(k + v) % dec.length], right: false }))), (c) => c.right);
  return X.multi(cells.map((c) => ({ text: c.t, right: c.right })), { h, minW: 52, fs: 22, wrap: false, gap: 8, read: false, calc: 'finn:' + g, keyText: `${hits} ganger ${g.length > 1 ? g : up(g) + ' eller ' + g}`, style: `width:${W}px` });
}
const writeLane = (g, h) => (g.length > 1 ? X.letterLane(g, { h, plain: true }) : X.row(X.letterLane(up(g), { h, w: H2, reps: 5, empty: 1 }) + X.letterLane(g, { h, w: H2, reps: 5, empty: 1 }), 10));
function level1(L, rng, v) {
  const n = L.gr.length, hearable = L.gr.filter((g) => heard(g).length >= 2);
  let h = header(L); (B.VIT[L.n] || []).forEach(X.note);
  X.note('Ved bildene gjelder det lyden dere hører. Si lyden, ikke navnet på bokstaven.');
  h += X.sec('Hører du lyden i ordet? Sett ring rundt bildet.', () => (n > 3 ? X.grid(hearable.map((g, i) => hearCard(L, g, rng, v, i, { w: H2, sz: 44, n: 4 })), 2, 6) : hearable.map((g, i) => hearCard(L, g, rng, v, i, { w: W, sz: n > 2 ? 44 : 58, n: 6 })).join('')), { gap: 5 });
  h += X.sec(n > 1 && L.gr[0].length === 1 ? `Finn ${list(L.gr)}, store og små. Sett ring rundt.` : `Finn ${list(L.gr)}. Sett ring rundt.`, () => L.gr.map((g, i) => X.row(`<span class="no-t" data-dk-box style="font-size:22px;line-height:28px;color:${T.teal};width:26px;text-align:center">${g}</span>` + spotRow(L, g, rng, v, i, n > 3 ? 30 : n > 2 ? 31 : 34).replace(`width:${W}px`, `width:${W - 34}px`).replace(/min-width:52px/g, 'min-width:50px'), 8)).join(''), { gap: 5 });
  h += X.sec(`Skriv ${list(L.gr)}.`, () => L.gr.map((g) => writeLane(g, n > 3 ? 42 : n > 2 ? 44 : 60)).join(''), { gap: 3 });
  const rd = L.n === 1 ? X.rot(['sol', 'is', 'sil', 'lo', 'si'], v) : X.deal(fresh(L), 6, v, 'les');
  h += X.sec('Les ordene.', () => X.cream(rd.map((w) => X.t(w, 23)).join(''), W, 42, 'justify-content:space-around;'), { gap: 5 });
  return h;
}

/* ------------------------------------------------------------------ level 2 */
const ENDS = new Set(['l', 's', 'r', 'm', 't', 'n', 'v', 'k']);
const once = (w, g) => hears(w, g) === true && snds(w).filter((x) => x === g).length === 1 && toks(w).length <= 6 && !P[w].x;
function whereRow(L, g, rng, v, i, sz) {
  const pool = PICS.filter((w) => once(w, g)), a = pool.filter((w) => snds(w)[0] === g), z = pool.filter((w) => snds(w)[snds(w).length - 1] === g);
  const nA = a.length < 2 ? a.length : z.length < 2 ? 5 - z.length : 2 + ((v + i) % 2);
  const it = X.unpat(rng, take(a, nA, v, 'a' + g).map((w) => [w, 0]).concat(take(z, 5 - nA, v, 'z' + g).map((w) => [w, 1])), (x) => x[1] === 0);
  X.names(it.map((x) => x[0]));
  return X.card(X.row(X.num(i) + `<span class="no-t" data-dk-box style="font-size:26px;line-height:32px;color:${T.teal};width:26px;text-align:center">${g}</span>` + it.map(([w, at]) => X.col(X.fig(P[w].p, sz) + X.pick([{ html: '&nbsp;', text: 'først' }, { html: '&nbsp;', text: 'sist' }], at, { h: 30, minW: 40, pad: 2, gap: 0, calc: `plass:${w}:${g}`, cls: 'no-pos' }), 3, 'align-items:center')).join(''), 10, `justify-content:space-between;width:${W - 26}px`), W, sz + 42, 'padding:0 12px;');
}
/** the letter the word begins with, or the vowel in it: the new one or one learned before */
function whichRow(L, g, rng, v, i, sz) {
  const isV = VOW.has(g), one = (w) => snds(w).filter((x) => VOW.has(x)).length === 1;
  const ok = (w, q) => okPic(w, q) && hears(w, q) === true && (isV ? one(w) : snds(w)[0] === SND(q) || g.length > 1);
  const alt = L.known.filter((q) => q !== g && VOW.has(q) === isV && (g.length > 1 ? L.gr.includes(q) || isV : true) && (isV ? q.length > 1 || PICS.some((w) => ok(w, q)) : true) && !((CLOSE[g] || []).includes(q) && !(g.length > 1 && L.gr.includes(q))) && !((CLOSE[q] || []).includes(g) && !(g.length > 1 && L.gr.includes(q))));
  const mine = PICS.filter((w) => ok(w, g)); if (!alt.length || !mine.length) return null;
  const use = X.rot(alt.slice().reverse(), v + i).slice(0, 3), nM = Math.min(mine.length, 2 + ((v + i) % 2));
  const a = take(mine, nM, v, 'w' + g).map((w) => [w, g]), other = [];
  for (const q of use) for (const w of take(PICS.filter((x) => ok(x, q) && hears(x, g) === false || g.length > 1 && ok(x, q) && !snds(x).includes(SND(g))), 2, v, 'o' + q)) if (other.length < 6) other.push([w, q]);
  const it = X.unpat(rng, a.concat(rng.shuffle(other).slice(0, 5 - a.length)), (x) => x[1] === g); if (it.length < 4) return null;
  X.names(it.map((x) => x[0])); const pos = X.positions(rng, it.length, 2);
  return X.card(X.row(X.num(i) + it.map(([w, q], k) => { const wr = q === g ? use[k % use.length] : g, o = X.place(rng, q, [wr], pos[k]); return X.col(X.fig(P[w].p, sz) + X.pick(o.opts, o.right, { h: 32, minW: 44, pad: 4, fs: 20, gap: 6, read: false, calc: `lyd:${w}` }), 3, 'align-items:center'); }).join(''), 10, `justify-content:space-between;width:${W - 26}px`), W, sz + 42, 'padding:0 12px;');
}
const LEV = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
/** words that look like w: known letters, one letter apart, never another name of the picture */
function near(w, L, n, v, not = []) {
  const l = words(L).filter((x) => x !== w && x.length > 1 && !same(x, w) && !not.includes(x) && !(w === 'lykt' && x === 'lys')).map((x) => [x, LEV([...w], [...x]) * 10 + (x[0] === w[0] ? 0 : 3) + (X.hash(x + w + v) % 8)]).sort((a, b) => a[1] - b[1]).map((x) => x[0]), r = l.slice(0, n), big = l.find((x) => x.length >= w.length);
  if (big && n > 1 && !r.some((x) => x.length >= w.length)) r[n - 1] = big; // the right word is not the only longest one
  return r;
}
const listenRows = (L, rng, v, n, pool) => {
  const it = X.deal(pool || fresh(L), n, v, 'lytt'), pos = X.positions(rng, n, 3), said = [];
  const h = X.grid(it.map((w, i) => { const o = X.place(rng, w, near(w, L, 2, v), pos[i]); said.push(w); return X.card(X.row(X.num(i) + X.pick(o.opts, o.right, { fs: 21, h: 36, minW: 66, pad: 8, calc: 'lytt' }), 12), H2, 50, 'padding:0 12px;'); }), 2);
  X.readAloud('Si ordene', X.rows(said, ' · ')); return h;
};
const pictured = (L) => fresh(L).filter((w) => P[w] && P[w].n <= L.st && !B.U_O.includes(w));
function level2(L, rng, v) {
  const n = L.gr.length, sz = n > 3 ? 44 : n > 2 ? 48 : 60; let h = header(L);
  (B.VIT[L.n] || []).forEach(X.note);
  const cons = L.gr.filter((g) => !VOW.has(g)), vow = L.gr.filter((g) => VOW.has(g)), where = cons.filter((g) => ENDS.has(g)).slice(0, n > 3 ? 2 : 3), which = cons.filter((g) => !where.includes(g));
  if (where.length) X.note('I oppgave 1 er venstre rute «først i ordet» og høyre rute «sist i ordet».');
  if (where.length) h += X.sec('Hvor hører du lyden: først eller sist? Sett et kryss.', () => where.map((g, i) => whereRow(L, g, rng, v, i, sz)).join(''), { gap: 5 });
  if (which.length) { let b = ''; h += X.sec(which[0].length > 1 ? 'Hører du ng eller nk? Sett ring rundt.' : 'Hvilken bokstav begynner ordet med? Sett ring rundt.', () => { b = (which[0].length > 1 ? which : which).map((g, i) => whichRow(L, g, rng, v + (which[0].length > 1 ? i * 3 : 0), i, sz) || hearCard(L, g, rng, v + 7, i, { w: W, sz, n: 6 })).join(''); return b; }, { gap: 5 }); }
  if (L.n === 1) h += X.sec('Hører du lyden i ordet? Sett ring rundt bildet.', () => X.grid(vow.map((g, i) => hearCard(L, g, rng, v + 3, i, { w: H2, sz: 46, n: 4 })), 2, 6), { gap: 5 });
  else if (vow.length) h += X.sec(vow[0].length > 1 ? 'Hvilken vokallyd hører du? Sett ring rundt.' : 'Hvilken vokal hører du? Sett ring rundt.', () => vow.map((g, i) => whichRow(L, g, rng, v, i, sz) || hearCard(L, g, rng, v + 7, i, { w: W, sz, n: 6 })).join(''), { gap: 5 });
  const pw = pictured(L);
  if (pw.length >= 4) {
    const it = take(pw, 4, v, 'velg'), pos = X.positions(rng, 4, 3); X.names(it);
    h += X.sec('Les ordene. Sett ring rundt ordet til bildet.', () => X.grid(it.map((w, i) => { const o = X.place(rng, w, near(w, L, 2, v), pos[i]); return X.card(X.row(X.fig(P[w].p, 46) + X.pick(o.opts, o.right, { fs: 18, h: 34, minW: 58, pad: 7, gap: 6, calc: `bilde:${w}` }), 8), H2, 56, 'padding:0 8px;'); }), 2, 6), { gap: 5 });
  } else h += X.sec('Lytt godt. Sett ring rundt ordet du hører.', () => listenRows(L, rng, v, 2, ['sol', 'is', 'sil', 'lo', 'si']), { gap: 5 });
  const wr = L.n === 1 ? X.rot(['sol', 'is', 'sil', 'lo'], v).slice(0, 2) : X.deal(fresh(L).filter((w) => w.length > 2 && w.length < 7), n > 2 ? 1 : 2, v, 'skriv');
  h += X.sec('Les ordet, og skriv det flere ganger.', () => wr.map((w) => X.word1(w, { h: 46 })).join(''), { gap: 4 });
  return h;
}

/* ------------------------------------------------------------------ level 3 */
/** a word a child can write sound by sound: every letter says its own sound */
const lydrett = (w) => !B.U_O.includes(w) && toks(w).every(([sp, so]) => sp === (LONG[so] || so) || sp.length > 1 && sp[0] === sp[1] || sp === 'nk') && !/r[tdnsl]/.test(w);
function level3(L, rng, v) {
  const z = B.SETNING[L.n] || []; let h = header(L); (B.VIT[L.n] || []).forEach(X.note);
  const ok = (w) => toks(w).length >= 2 && toks(w).length <= (L.n === 11 ? 6 : 5) && parts(w).some((x) => L.gr.includes(x)) && lydrett(w) && P[w].p && (!P[w].x || ['is', 'ris', 'bie', 'sau', 'bein', 'rein', 'øy', 'reir'].includes(w));
  const pool = PICS.filter(ok), full = pool.filter((w) => P[w].n <= L.st), n = 6;
  const src = L.n === 1 ? pool.filter((w) => toks(w).length <= 4 && P[w].n <= 5) : full.length >= 8 ? full : full.concat(X.deal(pool.filter((w) => !full.includes(w)), 14 - full.length, 1, 'til'));
  const it = balanced(L, src, n, v); X.names(it);
  const givenOf = (w) => parts(w).map((x, i) => ([...new Set([...L.known, ...L.known.filter((c) => c.length === 1).map((c) => c + c)])].includes(x) && (x.length === 1 || L.st >= 11) ? -1 : i)).filter((i) => i >= 0);
  const some = it.some((w) => givenOf(w).length);
  h += X.sec(some ? 'Si ordet lyd for lyd. Skriv bokstavene som mangler.' : L.gr.includes('nk') ? 'Si ordet. Skriv ng og nk i den brede ruta.' : 'Si ordet lyd for lyd. Skriv én lyd i hver rute.', () => X.grid(it.map((w) => X.card(X.row(X.fig(P[w].p, 54) + X.sounds(parts(w), givenOf(w), { h: 40, w: toks(w).length > 5 ? 28 : toks(w).length > 4 ? 32 : 36 }), 12), H2, 61, 'padding:0 12px;')), 2, 6), { gap: 5 });
  if (z.length >= 3) {
    const all3 = X.rot(X.deal(z, 99, 1, 'set'), (v - 1) * 3), s3 = all3.filter((x, i) => all3.findIndex((y) => y[1] === x[1]) === i).slice(0, 3), pos = X.positions(rng, 3, 3);
    h += X.sec('Les setningen. Sett ring rundt bildet som passer.', () => X.firstTogether(s3.map((x) => x[0])) + X.col(s3.map(([s, w], i) => { const cand = PICS.filter((x) => !P[x].x && x !== w && !same(x, w) && P[x].p !== P[w].p && !s.toLowerCase().includes(x) && toks(x).length <= 5 && (snds(x)[0] === snds(w)[0] || snds(x).some((q) => VOW.has(q) && snds(w).includes(q)))); const o = X.place(rng, w, X.deal(cand, 2, v, s), pos[i]); X.names([w].concat(o.opts.filter((q) => q !== w))); return X.card(X.row(X.num(i) + `<div style="width:372px;display:flex">${X.t(s, 21)}</div>` + X.pick(o.opts.map((q) => ({ html: X.fig(P[q].p, 44), text: q })), o.right, { h: 52, minW: 62, pad: 2, gap: 9, cls: 'no-pos', calc: `setbilde:${s}` }), 10), W, 60, 'padding:0 12px;'); }).join(''), 6), { gap: 5 });
  } else h += X.sec('Lytt godt. Sett ring rundt ordet du hører.', () => listenRows(L, rng, v, 4, ['sol', 'is', 'sil', 'lo', 'si']));
  const d = L.n === 1 ? X.rot(['sol', 'is', 'lo', 'si'], v) : (() => { const seen = new Set(X.page().printed.join(' ').toLowerCase().split(/[^a-zæøå]+/)), f = (l) => l.filter((w) => w.length > 1 && w.length < 7 && lydrett(w) && !it.includes(w) && !seen.has(w)), a = f(fresh(L)); return X.deal(a.length >= 5 ? a : a.concat(f(words(L)).filter((w) => !a.includes(w))).slice(0, 7), 4, v, 'diktat'); })();
  X.readAloud('Diktat', d.map((w, i) => `${i + 1}. ${w}`).join('   '));
  h += X.sec('Lytt godt. Skriv ordene du hører.', () => { X.pushKey(`${X.page().sec}a`, d.join(', ')); return X.grid(d.map((w, i) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:14px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: (W - 60) / 2, h: 48, write: w }), 6)), 2, 5); });
  return h;
}
/** the new letters share the items evenly */
function balanced(L, src, n, v) {
  const out = []; let guard = 0; const lists = L.gr.map((g, i) => X.rot(X.deal(src.filter((w) => parts(w).includes(g)), 99, 1, 'b' + g), (v - 1) * Math.ceil(n / L.gr.length) + i));
  while (out.length < n && guard++ < 60) for (const l of X.rot(lists, v)) { if (out.length >= n) break; const w = l.find((x) => !out.includes(x)); if (w) out.push(w); }
  return out;
}

/* ================================================================ lesson 9: c, q, w, x, z */
const RAR = { c: ['c', 'C'], q: ['q', 'Q'], w: ['w', 'W'], x: ['x', 'X'], z: ['z', 'Z'] };
const RORD = [['taxi', 'x'], ['kiwi', 'w'], ['xylofon', 'x'], ['pizza', 'z'], ['juice', 'c'], ['zoo', 'z'], ['quiz', 'qz'], ['web', 'w'], ['cello', 'c'], ['wok', 'w'], ['cirka', 'c'], ['squash', 'q'], ['zoom', 'z'], ['camping', 'c']];
const RNAVN = ['Max', 'Zara', 'Cecilie', 'Wilma', 'Alex', 'Quentin', 'William', 'Zoe', 'Caroline', 'Rex', 'Oliwia', 'Celina'];
const RS = [['Taxien er gul.', 'drosje', ['buss', 'tog', 'bil']], ['Max tar en kiwi.', 'kiwi', ['sitron', 'pære', 'melon']], ['Zara har en xylofon.', 'xylofon', ['tromme', 'harpe', 'piano']], ['Cecilie skal ta en taxi.', 'drosje', ['fly', 'båt', 'tog']], ['Wilma vil ha en kiwi.', 'kiwi', ['tomat', 'eple', 'banan']]];
function rare(level, rng, v) {
  const gr = ORDER[8], L = lesson(9); let h = '';
  const names = X.row(gr.map((g) => X.cream(X.col(`<span class="no-t" data-dk-box data-no-letter="${g}" style="font-size:32px;line-height:38px;text-align:center">${up(g)} ${g}</span>` + X.small(B.NAVN[g]), 0, 'align-items:center'), 128, 66, 'justify-content:center;')).join(''), 8.75);
  X.note('C, q, w, x og z står mest i navn og i ord vi har lånt. Lydene kjenner barna fra før: c som s eller k, q som k, w som v, x som ks og z som s (i pizza sier vi ts).');
  X.note('Bokstavnavnene er se, ku, dobbelt-ve, eks og sett.');
  h += names;
  const hunt = (n) => { const it = X.deal(RORD.filter((x) => x[1].length === 1), n, v, 'jakt' + level), pos = X.positions(rng, n, 3); X.readAloud(`Les ordene i oppgave ${X.page().sec + 1} for barna`, it.map((x) => x[0]).join(', ')); return X.sec('Hvilken sjelden bokstav er i ordet? Sett ring rundt.', () => X.grid(it.map(([w, c], i) => { const o = X.place(rng, c, X.deal(gr.filter((q) => q !== c), 2, v + i, w), pos[i]); return X.card(X.row(`<div style="width:126px">${X.t(w, 22, { read: false })}</div>` + X.pick(o.opts, o.right, { fs: 20, h: 34, minW: 46, pad: 4, read: false, calc: 'sjelden:' + w }), 8), H2, 50, 'padding:0 12px;'); }), 2, 6)); };
  if (level === 1) {
    const it = X.rot(gr, v), pos = X.positions(rng, 5, 3); X.readAloud('Si navnet på bokstaven', X.rows(it.map((g) => B.NAVN[g]), ' · '));
    h += X.sec('Lytt til navnet på bokstaven. Sett ring rundt den.', () => X.grid(it.map((g, i) => { const o = X.place(rng, g, X.deal(['v', 'k', 's', 'y', 'u', 'n'].concat(gr).filter((q) => q !== g), 2, v + i, 'nv' + g), pos[i]); return X.card(X.row(X.num(i) + X.pick(o.opts.map((q) => ({ html: `<span>${up(q)} ${q}</span>`, text: q })), o.right, { fs: 21, h: 36, minW: 40, pad: 6, gap: 5, read: false, calc: 'navn:' + B.NAVN[g] }), 6), (W - 16) / 3, 50, 'padding:0 6px;'); }).concat([X.card(X.small('Si navnene selv!'), (W - 16) / 3, 50, 'justify-content:center;')]), 3, 6));
    h += X.sec('Skriv bokstavene.', () => gr.map((g) => writeLane(g, 50)).join(''), { gap: 3 });
    h += hunt(4);
  } else if (level === 2) {
    h += hunt(6);
    const it = X.deal(RNAVN, 5, v, 'navn'); X.readAloud('Les navnene for barna', it.join(', '));
    h += X.sec('Strek under de sjeldne bokstavene i navnene.', () => X.row(it.map((w) => X.card(X.open(w + ': ' + [...new Set([...w.toLowerCase()].filter((c) => gr.includes(c)))].join(' og '), X.t(w, 23, { read: false, style: 'letter-spacing:2px' }), 'strek:' + w), 128, 52, 'justify-content:center;')).join(''), 8.75));
    const q = X.deal([['taxi', ['tiger', 'tomat', 'tante']], ['kiwi', ['kake', 'kanin', 'krone']], ['xylofon', ['sofa', 'telefon', 'fiolin']]], 3, v, 'rl', 1), pos = X.positions(rng, 3, 3), PIC = { taxi: 'drosje' };
    h += X.sec('Les ordene. Sett ring rundt ordet til bildet.', () => q.map(([w, ws], i) => X.card(X.row(X.num(i) + X.fig(P[PIC[w] || w].p, 56) + (() => { const o = X.place(rng, w, X.deal(ws, 2, v, w), pos[i]); return X.pick(o.opts, o.right, { fs: 22, h: 40, minW: 110, gap: 20, calc: 'bilde:' + w }); })(), 26), W, 66, 'padding:0 14px;')).join(''), { gap: 6 });
    h += X.sec('Les ordet, og skriv det flere ganger.', () => X.word1(X.nth(['taxi', 'kiwi', 'zoo'], v), { h: 52 }));
  } else {
    const s3 = X.deal(RS, 3, v, 'rs', 1), pos = X.positions(rng, 3, 3);
    h += X.sec('Les setningen. Sett ring rundt bildet som passer.', () => X.firstTogether(s3.map((x) => x[0])) + X.col(s3.map(([s, w, ws], i) => { const o = X.place(rng, w, X.deal(ws, 2, v, s), pos[i]); return X.card(X.row(X.num(i) + `<div style="width:340px;display:flex">${X.t(s, 21)}</div>` + X.pick(o.opts.map((q) => ({ html: X.fig(P[q].p, 48), text: q })), o.right, { h: 56, minW: 70, pad: 2, gap: 10, cls: 'no-pos', calc: `setbilde:${s}` }), 10), W, 64, 'padding:0 12px;'); }).join(''), 6));
    const pairs = X.deal([['taxi', 'ta-i', 'x'], ['kiwi', 'ki-i', 'w'], ['zoo', '-oo', 'z'], ['xylofon', '-ylofon', 'x'], ['cirka', '-irka', 'c'], ['quiz', '-uiz', 'q']], 4, v, 'mg'); X.readAloud(`Si ordene i oppgave ${X.page().sec + 1}`, pairs.map((x) => x[0]).join(', '));
    h += X.sec('Lytt til ordet. Skriv bokstaven som mangler.', () => X.grid(pairs.map(([w, gap, c], i) => { const [a, b] = gap.split('-'); return X.card(X.row(X.num(i) + X.row((a ? X.t(a, 26, { read: false }) : '') + X.ans(c, { w: 38, h: 42, calc: 'mangler:' + w, keyText: `${c} (${w})` }) + X.t(b, 26, { read: false }), 4), 12), H2, 58, 'padding:0 14px;'); }), 2, 6));
    X.note('Den tomme ruta har plass til én av bokstavene øverst på arket. Barn som skriver taksi eller soo, har hørt riktig: vis hvilken bokstav vi bruker.');
    h += X.sec('Kjenner du noen med en sjelden bokstav i navnet? Skriv navnet.', () => X.lines(1, { h: 54 }));
    h += X.sec('Tegn noe som begynner med z, w eller c.', () => X.draw('', 64), { grow: true });
  }
  return h;
}

const LEVEL = { 1: level1, 2: level2, 3: level3 };
const WHERE = (L) => L.gr.some((g) => !VOW.has(g) && ENDS.has(g));
const AIM = { 1: (L) => `Eleven hører lydene ${list(L.gr)} i ord, finner bokstavene blant andre bokstaver og skriver dem.`, 2: (L) => `${WHERE(L) ? 'Eleven hører om lyden kommer først eller sist i ordet' : 'Eleven hører hvilken lyd det er'}, leser ord med ${list(L.gr)} og skriver dem av.`, 3: (L) => (L.n === 1 ? 'Eleven deler et ord i lyder, skriver det selv og leser ord med s, o, l og i.' : `Eleven deler et ord i lyder, skriver det selv og leser setninger med ${list(L.gr)}.`) };
const AIM_RARE = { 1: 'Eleven kjenner igjen bokstavene c, q, w, x og z, sier navnene og skriver dem.', 2: 'Eleven finner c, q, w, x og z i ord og navn, leser ord med dem og skriver dem av.', 3: 'Eleven leser setninger med sjeldne bokstaver og skriver bokstaven som mangler: c, q, w, x eller z.' };
/** a sound of the lesson itself that can be held */
const HOLD = [['sssol'], ['mmmus'], ['nnnese', 't'], ['vvvaffel', 'b'], ['fffisk', 'k'], ['øøøre', 'd og g'], ['jjjente', 'p'], ['yyy'], null, ['øyyy'], ['ringngng']];
const HINT = { 1: (L) => { const [w, stop] = HOLD[L.n - 1]; return `Si ordet sakte og hold på lyden: ${w}.${stop ? ` ${stop[0].toUpperCase() + stop.slice(1)} kan ikke holdes; si ${stop.length > 1 ? 'dem' : 'den'} kort.` : ''}`; }, 2: () => 'La eleven si ordet og løfte en finger når lyden kommer.', 3: (L) => 'Si ordet, del det i lyder sammen og legg en finger på en rute for hver lyd, før eleven skriver.' + (L.n === 11 ? ' Ng er én lyd. I nk-ruta hører dere to: ng og k.' : '') };
function build(n, { difficulty }, ctx) {
  const L = lesson(n), short = n === 9 ? 'c, q, w, x og z' : list(L.gr);
  return X.buildPage('bokstav', { stage: L.st, hj: L.hj, short, known: L.known.join(' '), sign: true, root: { minH: 722, ring: n === 4 }, fn: ({ level, v }, rng) => { SEEN = new Set(L.gr.map((g) => B.NOKKEL[g]).filter(Boolean)); TOOK = new Set(); return n === 9 ? rare(level, rng, v) : LEVEL[level](L, rng, v); }, aim: () => (n === 9 ? AIM_RARE[difficulty] : AIM[difficulty](L)), hint: n === 9 ? 'Barna trenger bare å kjenne igjen disse bokstavene. De fleste møter dem først i navn.' : HINT[difficulty](L) }, { difficulty }, ctx, {});
}
module.exports = { build, ORDER, STEG, lesson, words, fresh, hears, parts, snds, toks, near, VOW, list, same, lydrett, steg, up, writeLane, RORD, B };
