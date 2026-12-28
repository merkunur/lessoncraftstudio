/**
 * _da-lit-1-bogstaver.js: the letter engine of Danish 1. klasse (Batch da-lit-1, Daily Teaching System, 2026-12-28).
 * One engine draws the ten lessons (G1-710, 711, 714, 716, 719, 724, 720, 725, 727, 706); what a lesson may use comes from the letters
 * met so far, the trin of our Danish minibøger and the pictures of da-lit-1-billeder.js. hears() is the authority for every sound
 * item: it answers null where two careful Danish teachers could disagree (soft d, silent g and h, final r, p t k after s or at the
 * end of a word, o said as å, e said as æ (also after r: brev), v at the end), and such a picture never decides an item.
 */
'use strict';
const X = require('./_da-lit-1-kit.js');
const TP = require('../../../primitives/trace-path.js');
const P = require('../../../data/literacy/da-lit-1-billeder.js');
const B = require('../../../data/literacy/da-lit-1-bogstaver.js');
const { ORD, NAVNE, osaa } = require('../../../data/literacy/da-lit-1-ord.js');
const { W, T } = X, H2 = (W - 10) / 2;

const ORDER = [['s', 'o', 'l', 'i'], ['m', 'r', 'e', 'a'], ['n', 't', 'å', 'b'], ['v', 'u', 'f', 'h'], ['k', 'd'], ['g', 'p'], ['j', 'ø'], ['y', 'æ'], ['c', 'q', 'w', 'x', 'z'], ['ng', 'nk']];
const TRIN = [1, 2, 3, 4, 5, 5, 6, 6, 6, 13];
const VOW = new Set([...'aeiouyæøå']);
const up = (g) => (g.length > 1 ? g : g.toUpperCase());
/** letters that look alike: the decoys of the spotting rows, small and big */
const LOOK = { s: 'z x c e a Z', o: 'c a e Q C D', l: 't k f j T J', i: 'j r t J T E', e: 'a c o F B H', r: 'n v t P B K', m: 'n w h N W H', a: 'e o d V H M', t: 'f l k F L J', n: 'm r h M H U', 'å': 'a o æ A Æ E', v: 'y w u Y W U', b: 'd p h P R D', u: 'n v y V Y N', f: 't l k E T P', k: 'h t x H R X', d: 'b p a O P B', g: 'p q j C O Q', 'ø': 'o å e O Q Å', h: 'n b k N M K', j: 'i g y T L U', p: 'b d q B R F', y: 'v g j V X T', 'æ': 'a e å A E Å', ng: 'gn nk mg ny ig', nk: 'kn ng hk nh ik' };
/** sounds that lie close: a picture with one of them never stands as «not this sound» */
const CLOSE = { a: ['æ', 'å'], e: ['i', 'y', 'æ', 'ø', 'ə'], i: ['y', 'e'], o: ['u', 'å'], u: ['o', 'y', 'ø', 'å'], 'å': ['o', 'u', 'a', 'ø', 'w'], 'ø': ['y', 'u', 'æ', 'e', 'ə', 'å'], y: ['i', 'u', 'ø'], 'æ': ['e', 'a', 'ø', 'ə'], p: ['b'], b: ['p'], t: ['d', 'ð'], d: ['t', 'ð'], m: ['n', 'ng', 'ngk'], n: ['m', 'ng', 'ngk'], k: ['g', 'ngk'], g: ['k', 'ng', 'ngk', 'j', 'w'], f: ['v', 'w'], v: ['f', 'w', 'u'], s: ['sj'], j: ['i', 'sj'], l: ['ð', 'ld'], r: ['å', 'ə'], h: [], ng: ['ngk', 'n', 'm', 'g'], nk: ['ng', 'n', 'm', 'k', 'g'] };
const gOf = (w) => (P[w] && P[w].g) || (ORD[w] && ORD[w][0]) || '';
const toks = (w) => gOf(w).replace(/ˈ/g, '').replace(/ \+ /g, ' ').split(' ').filter(Boolean).map((x) => x.split(':'));
const snds = (w) => toks(w).map((x) => x[1]);
const parts = (w) => { const p = toks(w).map((x) => x[0]); if (!p.length) throw new Error(`da-lit-1: «${w}» has no sound row in da-lit-1-ord.js; its boxes would print empty`); return p; };
const SND = (g) => (g === 'nk' ? 'ngk' : g);
const trin = (w) => (ORD[w] ? ORD[w][1] : 99);
/** does a child hear sound g in w? true, false, or null when a careful teacher could say both */
function hears(w, g) {
  const TT = toks(w), S = TT.map((x) => x[1]), s = SND(g); if (!TT.length) return null;
  const at = TT.findIndex(([sp, so]) => sp === g && so === s);
  if (at >= 0) {
    if ('ptkbdgvhj'.includes(g) && g.length === 1) return at === 0 ? true : null;           // only as the first sound
    if (g === 'e' && at > 0 && TT[at - 1][0].endsWith('r')) return null;                    // brev, rede: e after r is said as æ
    if (g === 'r') return at < 1 || !VOW.has(TT[at - 1][0][0]) ? true : null;               // after a vowel r is a vowel itself
    return true;
  }
  if (S.some((x) => x === s || (CLOSE[g] || []).includes(x))) return null;
  if ('æåao'.includes(g) && S.includes('ə') && TT[TT.length - 1][0] === 'r') return null;   // -er
  return w.includes(g) ? null : false;                                                      // the letter is there, the sound is not
}
/** pictures not shown yet on this page come first; what is taken is remembered */
let SEEN = new Set(), TOOK = new Set();
const take = (pool, k, v, salt, step) => { const r = [], add = (l) => { if (r.length < k) r.push(...X.deal(l.filter((w) => !r.includes(w)), k - r.length, v, salt, step === undefined ? k : step)); }; add(pool.filter((w) => !SEEN.has(w))); add(pool.filter((w) => !TOOK.has(w))); add(pool); r.forEach((w) => { SEEN.add(w); TOOK.add(w); }); return r; };
const lesson = (n) => ({ n, gr: ORDER[n - 1], known: [].concat(...ORDER.slice(0, n).filter((x) => x[0] !== 'c' || n === 9)), st: TRIN[n - 1] });
const fresh = (L) => (B.LES[L.n] || '').split(' ').filter(Boolean);
/** every word a child of the lesson can read, written with letters it knows; no names, no single letters */
const IKKE = /^(tisse|dumme|dødt?|døde|dødningehånd|skyder?|øl|vin|kysser?|røve)$/; // words that never stand on a page as a mere distractor
const words = (L) => Object.keys(ORD).filter((w) => ORD[w][1] <= L.st && !IKKE.test(w) && !NAVNE.has(w[0].toUpperCase() + w.slice(1)) && !(w.endsWith('s') && NAVNE.has(w[0].toUpperCase() + w.slice(1, -1))) && [...w].every((c) => L.known.includes(c) || L.n === 10));
const PICS = Object.keys(P).filter((w) => P[w].g && !w.includes('_'));
const same = (a, b) => a === b || B.LIKT.some((s) => s.includes(a) && s.includes(b));
const list = (gr) => (gr.length === 1 ? gr[0] : gr.slice(0, -1).join(', ') + ' og ' + gr[gr.length - 1]);
/** what the ear cannot tell apart: vand and van, hat and had, kom and kåm */
const lyd = (w) => toks(w).map(([, so], i) => (i ? ({ p: 'b', t: 'd', k: 'g' }[so] || so) : so)).filter((x) => x !== '-').join('').replace(/re/g, 'ræ'); // e after r is said as æ: tre and træ

/* ------------------------------------------------------------------ the header: printed letters, written letters, key picture */
function header(L, size = 56) {
  const n = L.gr.length, w = Math.floor((W - (n - 1) * 8) / n), lw = n > 3 ? 0 : 74;
  return X.row(L.gr.map((g) => {
    const key = B.NOEGLE[g], big = g.length === 1 ? up(g) + ' ' + g : g;
    return X.cream(X.row(`<span class="no-t" data-dk-box data-no-letter="${g}" style="font-size:${n > 3 ? 36 : 40}px;line-height:52px;text-align:center">${big}</span>` + (lw ? `<div data-dk-box style="line-height:0;width:${lw}px;height:56px;background:#FFFFFF;border-radius:8px">${X.noBar(TP.strokeWordLane({ text: g, w: lw, h: 56, glyphH: 32, reps: 1, stack: true, align: 'center' }).svg)}</div>` : '') + X.fig(P[key].p, n > 3 ? 48 : size), n > 2 ? 8 : 22), w, 72, 'justify-content:center;', ` data-no-key="${key}"`);
  }).join(''), 8);
}

/* ------------------------------------------------------------------ level 1 */
const okPic = (w) => !P[w].x && toks(w).length <= 6;
const heard = (g) => PICS.filter((w) => okPic(w) && hears(w, g) === true);
function hearCard(L, g, rng, v, i, o) {
  const yes = heard(g), no = PICS.filter((w) => okPic(w) && toks(w).length <= 5 && hears(w, g) === false);
  const n = o.n, want = Math.min(yes.length, n === 4 ? 1 + ((v + i) % 3) : 2 + ((v + i) % 3)), y = take(yes, want, v, 'j' + g);
  const nn = take(no.filter((w) => !y.some((q) => same(q, w))), n - y.length, v, 'n' + g + i, 5);
  const cells = X.unpat(rng, y.map((w) => ({ w, right: true })).concat(nn.map((w) => ({ w, right: false }))), (c) => c.right);
  X.names(cells.map((c) => c.w));
  return X.card(X.row(X.num(i) + `<span class="no-t" data-dk-box style="font-size:26px;line-height:32px;color:${T.teal};min-width:${o.w < W ? 18 : 34}px;text-align:center">${g}</span>` + X.multi(cells.map((c) => ({ html: X.fig(P[c.w].p, o.sz), text: c.w, right: c.right })), { h: o.sz + 12, minW: o.sz + (o.w < W ? 10 : 20), pad: 2, wrap: false, gap: o.w < W ? 5 : 10, style: 'flex:1 1 auto', calc: 'hoer:' + g }), o.w < W ? 6 : 10, 'width:100%'), o.w, o.sz + 20, 'padding:0 10px;');
}
function spotRow(L, g, rng, v, i, h) {
  const n = 10, hits = 3 + ((v + i) % 3), dec = LOOK[g].split(' ').filter((x) => x.toLowerCase() !== g);
  const right = Array.from({ length: hits }, (_, k) => (g.length > 1 ? g : (k + v) % 2 ? up(g) : g));
  const cells = X.unpat(rng, right.map((t) => ({ t, right: true })).concat(Array.from({ length: n - hits }, (_, k) => ({ t: dec[(k + v) % dec.length], right: false }))), (c) => c.right);
  return X.multi(cells.map((c) => ({ text: c.t, right: c.right })), { h, minW: 50, fs: 22, wrap: false, gap: 8, read: false, calc: 'find:' + g, keyText: `${hits} gange ${g.length > 1 ? g : up(g) + ' eller ' + g}`, style: `width:${W - 34}px` });
}
const writeLane = (g, h) => (g.length > 1 ? X.letterLane(g, { h, plain: true }) : X.row(X.letterLane(up(g), { h, w: H2, reps: 5, empty: 1 }) + X.letterLane(g, { h, w: H2, reps: 5, empty: 1 }), 10));
const tag = (g) => `<span class="no-t" data-dk-box style="font-size:22px;line-height:28px;color:${T.teal};width:26px;text-align:center">${g}</span>`;
const VIDE = (L) => (B.VID[L.n] || []).forEach(X.note);
/** the note on v says «inde i» only when a word of this page has it there (løve, rive) */
const vNote = (h) => { const p = X.page(), l = p.names.flatMap((x) => x[1]).concat(p.printed, [...h.matchAll(/data-no-(?:write|lane)="([^"]*)"/g)].map((m) => m[1])), inside = l.some((w) => /[^ ]v[aeiouyæøå]/.test(w)); p.open = p.open.map((s) => s.replace('¤', inside ? 'eller inde i' : 'i')); return h; };
function level1(L, rng, v) {
  const n = L.gr.length, hearable = L.gr.filter((g) => heard(g).length >= 2);
  let h = header(L); VIDE(L);
  X.note('Ved billederne gælder det den lyd, I hører' + (L.n === 1 ? '.' : '. Sig lyden, ikke bogstavets navn.'));
  h += X.sec('Kan du høre lyden i ordet? Sæt ring om billedet.', () => (n > 3 ? X.grid(hearable.map((g, i) => hearCard(L, g, rng, v, i, { w: H2, sz: 44, n: 4 })), 2, 6) : hearable.map((g, i) => hearCard(L, g, rng, v, i, { w: W, sz: 58, n: 6 })).join('')), { gap: 5 });
  h += X.sec(L.gr[0].length === 1 ? `Find ${list(L.gr)}, store og små. Sæt ring om dem.` : `Find ${list(L.gr)}. Sæt ring om dem.`, () => L.gr.map((g, i) => X.row(tag(g) + spotRow(L, g, rng, v, i, n > 3 ? 30 : 36), 8)).join(''), { gap: 5 });
  h += X.sec(`Skriv ${list(L.gr)}.`, () => L.gr.map((g) => writeLane(g, n > 3 ? 42 : 60)).join(''), { gap: 3 });
  const rd = L.n === 1 ? X.rot(fresh(L), v) : X.deal(fresh(L), 6, v, 'laes');
  h += X.sec('Læs ordene.', () => X.cream(rd.map((w) => X.t(w, 23)).join(''), W, 42, 'justify-content:space-around;'), { gap: 5 });
  return h;
}

/* ------------------------------------------------------------------ level 2 */
const ENDS = new Set(['s', 'l', 'm', 'n']);
const once = (w, g) => okPic(w) && hears(w, g) === true && parts(w).filter((x) => x === g).length === 1 && snds(w).filter((x) => x === g).length === 1;
function whereRow(L, g, rng, v, i, sz) {
  const pool = PICS.filter((w) => once(w, g)), a = pool.filter((w) => snds(w)[0] === g), z = pool.filter((w) => snds(w)[snds(w).length - 1] === g);
  const nA = Math.max(5 - z.length, Math.min(a.length, 2 + ((v + i) % 2)));
  const it = X.unpat(rng, take(a, nA, v, 'a' + g).map((w) => [w, 0]).concat(take(z, 5 - nA, v, 'z' + g).map((w) => [w, 1])), (x) => x[1] === 0);
  X.names(it.map((x) => x[0]));
  return X.card(X.row(X.num(i) + tag(g) + it.map(([w, at]) => X.col(X.fig(P[w].p, sz) + X.pick([{ html: '&nbsp;', text: 'først' }, { html: '&nbsp;', text: 'sidst' }], at, { h: 30, minW: 40, pad: 2, gap: 0, calc: `plads:${w}:${g}`, cls: 'no-pos' }), 3, 'align-items:center')).join(''), 10, `justify-content:space-between;width:${W - 26}px`), W, sz + 42, 'padding:0 12px;');
}
/** the letter the word begins with, the vowel in it, or ng/nk: the new one or one learned before */
function whichRow(L, g, rng, v, i, sz) {
  const isV = VOW.has(g), two = g.length > 1, one = (w) => toks(w).filter((x) => VOW.has(x[0][0])).length === 1;
  const ok = (w, q) => okPic(w) && (hears(w, q) === true || two && snds(w).includes(SND(q)) && parts(w).includes(q)) && (isV ? one(w) : two || snds(w)[0] === q && parts(w)[0] === q);
  const alt = two ? L.gr.filter((q) => q !== g) : L.known.filter((q) => q !== g && q.length === 1 && VOW.has(q) === isV && !(CLOSE[g] || []).includes(q) && !(CLOSE[q] || []).includes(g) && PICS.some((w) => ok(w, q)));
  const mine = PICS.filter((w) => ok(w, g)); if (!alt.length || !mine.length) return null;
  const use = X.rot(alt.slice().reverse(), v + i).slice(0, 3), a = take(mine, Math.min(mine.length, two ? 2 : 2 + ((v + i) % 2)), v, 'w' + g).map((w) => [w, g]), other = [];
  for (const q of use) for (const w of take(PICS.filter((x) => ok(x, q) && (two ? !snds(x).includes(SND(g)) : hears(x, g) === false)), two ? 4 : 2, v, 'o' + q)) if (other.length < 6 && !other.some((z) => z[0] === w)) other.push([w, q]);
  const it = X.unpat(rng, a.concat(rng.shuffle(other).slice(0, 5 - a.length)), (x) => x[1] === g); if (it.length < 4) return null;
  X.names(it.map((x) => x[0])); const pos = X.positions(rng, it.length, 2);
  return X.card(X.row(X.num(i) + it.map(([w, q], k) => { const wr = q === g ? use[k % use.length] : g, o = X.place(rng, q, [wr], pos[k]); return X.col(X.fig(P[w].p, sz) + X.pick(o.opts, o.right, { h: 32, minW: 44, pad: 4, fs: 20, gap: 6, read: false, calc: `lyd:${w}` }), 3, 'align-items:center'); }).join(''), 10, `justify-content:space-between;width:${W - 26}px`), W, sz + 42, 'padding:0 12px;');
}
const LEV = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
/** words that look like w: known letters, one letter apart, never another name of the picture and never the same to the ear */
function near(w, L, n, v, not = []) {
  const l = words(L).filter((x) => x !== w && x.length > 1 && lyd(x) !== lyd(w) && !same(x, w) && !not.includes(x)).map((x) => [x, LEV([...w], [...x]) * 10 + (x[0] === w[0] ? 0 : 3) + (X.hash(x + w + v) % 8)]).sort((a, b) => a[1] - b[1]).map((x) => x[0]), r = [];
  for (const x of l) if (r.length < n && !r.some((q) => lyd(q) === lyd(x))) r.push(x);
  const big = l.find((x) => x.length >= w.length); if (big && n > 1 && !r.some((x) => x.length >= w.length)) r[n - 1] = big; // the right word is not the only longest one
  return r;
}
const listenRows = (L, rng, v, n, pool) => {
  const it = X.deal(pool || fresh(L), n, v, 'lyt'), pos = X.positions(rng, n, 3), said = [];
  const h = X.grid(it.map((w, i) => { const o = X.place(rng, w, near(w, L, 2, v), pos[i]); said.push(w); return X.card(X.row(X.num(i) + X.pick(o.opts, o.right, { fs: 21, h: 36, minW: 66, pad: 8, calc: 'lyt' }), 12), H2, 50, 'padding:0 12px;'); }), 2);
  X.readAloud('Sig ordene', X.rows(said, ' · ')); return h;
};
const pictured = (L) => fresh(L).filter((w) => P[w] && !P[w].x);
const NKORD = ['tank', 'blink', 'sank', 'blank', 'tænk', 'vink'], NGORD = ['lang', 'syng', 'ting', 'tung', 'sang', 'ung', 'seng', 'ring'];
function level2(L, rng, v) {
  const n = L.gr.length, sz = n > 3 ? 44 : 60, full = L.n === 3; let h = header(L); VIDE(L); // the third lesson has five tasks on this page: one row for each and two words fewer
  const cons = L.gr.filter((g) => !VOW.has(g)), vow = L.gr.filter((g) => VOW.has(g)), ends = cons.filter((g) => ENDS.has(g)), where = full ? [ends[v % ends.length]] : ends.slice(0, 2), rest = cons.filter((g) => !(full ? ends : where).includes(g)), which = full ? [rest[v % rest.length]] : rest.slice(0, n > 3 ? 2 : 3);
  if (where.length) X.note('Venstre rude er »først i ordet«, og højre rude er »sidst i ordet«.');
  if (where.length) h += X.sec('Hvor hører du lyden: først eller sidst? Sæt kryds.', () => where.map((g, i) => whereRow(L, g, rng, v, i, sz)).join(''), { gap: 5 });
  if (L.n === 10) { // two pictures have nk; the second row is read, not seen
    h += X.sec('Hører du ng eller nk? Sæt ring om det rigtige.', () => whichRow(L, 'nk', rng, v, 0, sz));
    const n = 2 + (v % 3), it = rng.shuffle(X.vuoro(NKORD, n, v, 'nk').concat(X.vuoro(NGORD, 7 - n, v, 'ng')));
    h += X.sec('Læs ordene. Sæt ring om dem, der har nk.', () => X.card(X.multi(it.map((w) => ({ text: w, right: /nk/.test(w) })), { h: 40, minW: 58, fs: 21, pad: 10, gap: 12, wrap: false, justify: 'center', calc: 'medlyd:nk' }), W, 60, 'justify-content:center;'));
  } else if (which.length) h += X.sec('Hvilket bogstav begynder ordet med? Sæt ring om det.', () => which.map((g, i) => whichRow(L, g, rng, v, i, sz) || hearCard(L, g, rng, v + 7, i, { w: W, sz, n: 6 })).join(''), { gap: 5 });
  if (L.n === 1) h += X.sec('Kan du høre lyden i ordet? Sæt ring om billedet.', () => X.grid(vow.map((g, i) => hearCard(L, g, rng, v + 3, i, { w: H2, sz: 46, n: 4 })), 2, 6), { gap: 5 });
  else if (vow.length) h += X.sec('Hvilken vokal hører du? Sæt ring om den.', () => vow.slice(0, n > 3 ? 1 : 2).map((g, i) => whichRow(L, vow[(i + (n > 3 ? v : 0)) % vow.length], rng, v, i, sz) || whichRow(L, vow[(i + v + 1) % vow.length], rng, v, i, sz) || hearCard(L, g, rng, v + 7, i, { w: W, sz, n: 6 })).join(''), { gap: 5 });
  const pw = pictured(L);
  if (pw.length >= 4) {
    const it = X.rot(rng.shuffle(take(pw, full ? 2 : 4, v, 'vaelg')), v), pos = X.positions(rng, full ? 2 : 4, 3); X.names(it);
    h += X.sec('Læs ordene. Sæt ring om det ord, der passer til billedet.', () => X.grid(it.map((w, i) => { const o = X.place(rng, w, near(w, L, 2, v), pos[i]); return X.card(X.row(X.fig(P[w].p, 46) + X.pick(o.opts, o.right, { fs: 18, h: 34, minW: 58, pad: 7, gap: 6, calc: `billede:${w}` }), 8), H2, 56, 'padding:0 8px;'); }), 2, 6), { gap: 5 });
  } else h += X.sec('Lyt godt efter. Sæt ring om det ord, du hører.', () => listenRows(L, rng, v, 2), { gap: 5 });
  const wr = X.deal(fresh(L).filter((w) => w.length > 1 && w.length < 7), 2, v, 'skriv');
  h += X.sec('Læs ordet, og skriv det flere gange.', () => wr.map((w) => X.word1(w, { h: 46 })).join(''), { gap: 4 });
  return h;
}

/* ------------------------------------------------------------------ level 3 */
/** a word a child can write sound by sound: every letter says its own sound (a weak e and an r after a vowel are written as they are said) */
const same1 = (sp, so) => sp === so || sp === 'nk' || sp === 'e' && so === 'ə';
const lydret = (w) => toks(w).length > 1 && toks(w).every(([sp, so]) => same1(sp, so));
function level3(L, rng, v) {
  const z = B.SAETNING[L.n] || []; let h = header(L); VIDE(L);
  const lateE = L.st < 8, isNew = (x) => L.gr.includes(x), givenOf = (w) => toks(w).map(([sp, so], i) => (!(L.n === 10 && !same1(sp, so)) && L.known.includes(sp) && !(lateE && so === 'ə') && (sp.length === 1 || L.n === 10) ? -1 : i)).filter((i) => i >= 0);
  const ok = (w) => (L.n === 10 ? w !== 'kylling' && toks(w).some(([sp, so]) => ['ng', 'nk'].includes(sp)) : lydret(w)) && toks(w).length <= (L.n === 10 ? 6 : 5) && parts(w).some(isNew) && givenOf(w).length <= toks(w).length / 2 && (!P[w].x || ['ris', 'æg', 'lys', 'lim', 'papir', 'bi', 'lam', 'arm', 'sæk'].includes(w));
  const pool = PICS.filter(ok), full = pool.filter((w) => P[w].n <= L.st), n = 6;
  const src = full.length >= 10 ? full : full.concat(X.deal(pool.filter((w) => !full.includes(w)), 14 - full.length, 1, 'til'));
  const it = balanced(L, src, n, v); X.names(it);
  h += X.sec(L.gr.includes('nk') ? 'Skriv de bogstaver, der mangler. Den brede rude er til ng eller nk.' : it.some((w) => givenOf(w).length) ? 'Sig ordet lyd for lyd. Skriv de bogstaver, der mangler.' : 'Sig ordet lyd for lyd. Skriv én lyd i hver rude.', () => X.grid(it.map((w) => X.card(X.row(X.fig(P[w].p, 54) + X.sounds(parts(w), givenOf(w), { h: 40, w: toks(w).length > 5 ? 28 : toks(w).length > 4 ? 32 : 36 }), 12), H2, 61, 'padding:0 12px;')), 2, 6), { gap: 5 });
  if (z.length >= 3) {
    const all3 = X.rot(X.deal(z, 99, 1, 'set'), (v - 1) * 3), s3 = all3.filter((x, i) => all3.findIndex((y) => y[1] === x[1]) === i).slice(0, 3), pos = X.positions(rng, 3, 3);
    h += X.sec('Læs sætningen. Sæt ring om det billede, der passer.', () => X.firstTogether(s3.map((x) => x[0])) + X.col(s3.map(([s, w], i) => { const cand = PICS.filter((x) => !P[x].x && x !== w && !same(x, w) && P[x].p !== P[w].p && !s.toLowerCase().includes(x) && toks(x).length <= 5 && (parts(x)[0] === parts(w)[0] || snds(x).some((q) => VOW.has(q) && snds(w).includes(q)))); const o = X.place(rng, w, X.deal(cand, 2, v, s), pos[i]); X.names([w].concat(o.opts.filter((q) => q !== w))); return X.card(X.row(X.num(i) + `<div style="width:372px;display:flex">${X.t(s, 21)}</div>` + X.pick(o.opts.map((q) => ({ html: X.fig(P[q].p, 44), text: q })), o.right, { h: 52, minW: 62, pad: 2, gap: 9, cls: 'no-pos', calc: `saetbillede:${s}` }), 10), W, 60, 'padding:0 12px;'); }).join(''), 6), { gap: 5 });
  } else h += X.sec('Lyt godt efter. Sæt ring om det ord, du hører.', () => listenRows(L, rng, v, 4));
  const seen = new Set(X.page().printed.join(' ').toLowerCase().split(/[^a-zæøå]+/)), f = (l) => l.filter((w) => w.length > 1 && w.length < 7 && lydret(w) && !it.includes(w) && !seen.has(w));
  const d = L.n === 1 ? X.rot(fresh(L), v).slice(0, 4) : (() => { const a = f(fresh(L)); return X.deal(a.length >= 5 ? a : a.concat(f(fresh({ n: L.n === 10 ? 8 : L.n - 1 })).filter((w) => !a.includes(w))).slice(0, 7), 4, v, 'diktat'); })();
  X.readDict('Diktat', d);
  h += X.sec('Lyt godt efter. Skriv de ord, du hører.', () => { X.pushKey(`${X.page().sec}a`, d.join(', ')); return X.grid(d.map((w, i) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:14px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: (W - 60) / 2, h: 48, write: w }), 6)), 2, 5); });
  return h;
}
/** the new letters share the items evenly */
function balanced(L, src, n, v) {
  const out = []; let guard = 0; const lists = L.gr.map((g, i) => X.rot(X.deal(src.filter((w) => parts(w).includes(g)), 99, 1, 'b' + g), (v - 1) * Math.ceil(n / L.gr.length) + i));
  while (out.length < n && guard++ < 60) for (const l of X.rot(lists, v)) { if (out.length >= n) break; const w = l.find((x) => !out.includes(x)); if (w) out.push(w); }
  return out;
}

/* ================================================================ lesson 9: c, q, w, x, z */
/** words with exactly one of the five letters; read aloud by the teacher */
const RORD = [['cykel', 'c'], ['cirkus', 'c'], ['citron', 'c'], ['zebra', 'z'], ['zoo', 'z'], ['pizza', 'z'], ['taxa', 'x'], ['xylofon', 'x'], ['saxofon', 'x'], ['kiwi', 'w'], ['wok', 'w'], ['web', 'w'], ['squash', 'q'], ['café', 'c'], ['zoom', 'z']];
const RNAVN = ['Max', 'Zara', 'William', 'Alex', 'Wilma', 'Oscar', 'Zoe', 'Caroline', 'Xander', 'Felix'];
/** sentences read by the class together first; [sentence, picture, wrong pictures] */
const RS = [['Oscar har en cykel.', 'cykel', ['bil', 'bus', 'tog']], ['Max ser en zebra.', 'zebra', ['tiger', 'løve', 'hest']], ['Zara ser en kiwi.', 'kiwi', ['pære', 'banan', 'tomat']], ['William har en xylofon.', 'xylofon', ['tromme', 'trompet', 'guitar']], ['Mor er i en taxa.', 'taxa', ['bus', 'tog', 'fly']], ['Felix ser en citron.', 'citron', ['æble', 'melon', 'ananas']]];
function rare(level, rng, v) {
  const gr = ORDER[8]; let h = '';
  const names = X.row(gr.map((g) => X.cream(X.col(`<span class="no-t" data-dk-box data-no-letter="${g}" style="font-size:32px;line-height:38px;text-align:center">${up(g)} ${g}</span>` + X.small(B.NAVN[g]), 0, 'align-items:center'), 128, 66, 'justify-content:center;')).join(''), 8.75);
  X.note('C, q, w, x og z står mest i navne og i ord, vi har lånt. Lydene kender børnene i forvejen: c som s eller k, q som k, w som v, x som ks og z som s.');
  X.note('Bogstavernes navne er se, ku, dobbelt-v, eks og zæt.');
  h += names;
  const hunt = (n) => { const it = X.deal(RORD, n, v, 'jagt'), pos = X.positions(rng, n, 3); X.readAloud(`Læs ordene i opgave ${X.page().sec + 1} højt for børnene`, it.map((x) => x[0]).join(', ')); return X.sec('Hvilket sjældent bogstav er i ordet? Sæt ring om det.', () => X.grid(it.map(([w, c], i) => { const o = X.place(rng, c, X.deal(gr.filter((q) => q !== c), 2, v + i, w), pos[i]); return X.card(X.row(`<div style="width:126px">${X.t(w, 22, { read: false })}</div>` + X.pick(o.opts, o.right, { fs: 20, h: 34, minW: 46, pad: 4, read: false, calc: 'sjaelden:' + w }), 8), H2, 50, 'padding:0 12px;'); }), 2, 6)); };
  if (level === 1) {
    const it = X.rot(gr, v), pos = X.positions(rng, 5, 3); X.readAloud('Sig bogstavets navn', X.rows(it.map((g) => B.NAVN[g]), ' · '));
    h += X.sec('Lyt til bogstavets navn. Sæt ring om bogstavet.', () => X.grid(it.map((g, i) => { const o = X.place(rng, g, X.deal(['v', 'k', 's', 'y', 'u', 'n'].concat(gr).filter((q) => q !== g), 2, v + i, 'nv' + g), pos[i]); return X.card(X.row(X.num(i) + X.pick(o.opts.map((q) => ({ html: `<span>${up(q)} ${q}</span>`, text: q })), o.right, { fs: 21, h: 36, minW: 40, pad: 6, gap: 5, read: false, calc: 'navn:' + B.NAVN[g] }), 6), (W - 16) / 3, 50, 'padding:0 6px;'); }).concat([X.card(X.small('Sig selv navnene!'), (W - 16) / 3, 50, 'justify-content:center;')]), 3, 6));
    h += X.sec('Skriv bogstaverne.', () => gr.map((g) => writeLane(g, 50)).join(''), { gap: 3 });
    h += hunt(4);
  } else if (level === 2) {
    h += hunt(6);
    const it = X.deal(RNAVN, 5, v, 'navn'); X.readAloud('Læs navnene højt for børnene', it.join(', '));
    h += X.sec('Sæt streg under de sjældne bogstaver i navnene.', () => X.row(it.map((w) => X.card(X.open(w + ': ' + [...new Set([...w.toLowerCase()].filter((c) => gr.includes(c)))].join(' og '), X.t(w, 23, { read: false, style: 'letter-spacing:2px' }), 'streg:' + w), 128, 52, 'justify-content:center;')).join(''), 8.75));
    const q = X.vuoro([['taxa', ['tomat', 'trappe', 'tiger']], ['kiwi', ['kanin', 'krone', 'kat']], ['cykel', ['nisse', 'sæl', 'sko']], ['zebra', ['seng', 'sofa', 'sol']], ['citron', ['sæl', 'sten', 'nisse']]], 3, v, 'rl'), pos = X.positions(rng, 3, 3);
    h += X.sec('Læs ordene. Sæt ring om det ord, der passer til billedet.', () => q.map(([w, ws], i) => X.card(X.row(X.num(i) + X.fig(P[w].p, 56) + (() => { const o = X.place(rng, w, X.deal(ws, 2, v, w), pos[i]); return X.pick(o.opts, o.right, { fs: 22, h: 40, minW: 110, gap: 20, read: false, calc: 'billede:' + w }); })(), 26), W, 66, 'padding:0 14px;')).join(''), { gap: 6 });
    X.note('Ordene med c, w, x og z læser I sammen; børnene genkender dem på det sjældne bogstav.');
    h += X.sec('Læs ordet, og skriv det flere gange.', () => X.word1(X.nth(['taxa', 'kiwi', 'zoo', 'zebra', 'cykel'], v), { h: 52 }));
  } else {
    const s3 = X.vuoro(RS, 3, v, 'rs'), pos = X.positions(rng, 3, 3);
    h += X.sec('Læs sætningen. Sæt ring om det billede, der passer.', () => X.firstTogether(s3.map((x) => x[0])) + X.col(s3.map(([s, w, ws], i) => { const o = X.place(rng, w, X.deal(ws, 2, v, s), pos[i]); return X.card(X.row(X.num(i) + `<div style="width:340px;display:flex">${X.t(s, 21)}</div>` + X.pick(o.opts.map((q) => ({ html: X.fig(P[q].p, 48), text: q })), o.right, { h: 56, minW: 70, pad: 2, gap: 10, cls: 'no-pos', calc: `saetbillede:${s}` }), 10), W, 64, 'padding:0 12px;'); }).join(''), 6));
    const pairs = X.vuoro([['taxa', 'ta-a', 'x'], ['kiwi', 'ki-i', 'w'], ['zoo', '-oo', 'z'], ['xylofon', '-ylofon', 'x'], ['cirkus', '-irkus', 'c'], ['quiz', '-uiz', 'q'], ['cykel', '-ykel', 'c'], ['zebra', '-ebra', 'z']], 4, v, 'mg'); X.readAloud(`Sig ordene i opgave ${X.page().sec + 1}`, pairs.map((x) => x[0]).join(', '));
    h += X.sec('Lyt til ordet. Hvilket bogstav mangler: c, q, w, x eller z? Skriv det.', () => X.grid(pairs.map(([w, gap, c], i) => { const [a, b] = gap.split('-'); return X.card(X.row(X.num(i) + X.row((a ? X.t(a, 26, { read: false }) : '') + X.ans(c, { w: 38, h: 42, calc: 'mangler:' + w, keyText: `${c} (${w})` }) + X.t(b, 26, { read: false }), 4), 12), H2, 58, 'padding:0 14px;'); }), 2, 6));
    X.note('I den tomme rude står et af bogstaverne øverst på arket. Børn, der skriver taksa eller soo, har hørt rigtigt: Vis dem, hvilket bogstav vi bruger.');
    h += X.sec('Kender du et navn med et sjældent bogstav? Skriv det.', () => X.lines(1, { h: 54 }));
    h += X.sec('Tegn noget, der begynder med z, w eller c.', () => X.draw('', 64), { grow: true });
  }
  return h;
}

const LEVEL = { 1: level1, 2: level2, 3: level3 };
const WHERE = (L) => L.gr.some((g) => !VOW.has(g) && ENDS.has(g));
const AIM = { 1: (L) => `Eleven hører lydene ${list(L.gr)} i ord, finder bogstaverne mellem andre bogstaver og skriver dem.`, 2: (L) => `Eleven hører, ${WHERE(L) ? 'om lyden kommer først eller sidst i ordet' : L.n === 10 ? 'om ordet har ng eller nk' : 'hvilket bogstav der passer til lyden'}, læser ord med ${list(L.gr)} og skriver dem af.`, 3: (L) => (L.n === 1 ? 'Eleven deler et ord i lyde, skriver det selv og genkender ord med s, o, l og i.' : `Eleven deler et ord i lyde, skriver det selv og læser sætninger med ${list(L.gr)}.`) };
const AIM_RARE = { 1: 'Eleven kender bogstaverne c, q, w, x og z, kan deres navne og skriver dem.', 2: 'Eleven finder c, q, w, x og z i ord og navne og skriver et ord med dem.', 3: 'Eleven læser sætninger med sjældne bogstaver sammen med klassen og skriver det bogstav, der mangler: c, q, w, x eller z.' };
/** a sound of the lesson itself that can be held, and those that cannot */
const HOLD = [['sssol'], ['mmmus'], ['nnnæse', 't og b'], ['fffisk'], ['', 'k og d'], ['', 'g og p'], ['øøøre'], ['æææble'], null, ['ringngng']];
const HINT = { 1: (L) => { const [w, stop] = HOLD[L.n - 1]; return (w ? `Sig ordet langsomt, og hold på lyden: ${w}.` : `Sig først ordet, og sig så kun den første lyd.`) + (stop ? ` ${stop[0].toUpperCase() + stop.slice(1)} kan man ikke holde; sig dem kort.` : ''); }, 2: () => 'Lad eleven sige ordet og løfte en finger, når lyden kommer.', 3: (L) => 'Sig ordet, del det i lyde sammen, og sæt en finger på en rude for hver lyd, før eleven skriver.' + (L.n === 10 ? ' Ng er én lyd. I nk-ruden hører I to: ng og k.' : '') };
function build(n, { difficulty }, ctx) {
  const L = lesson(n), short = n === 9 ? 'c, q, w, x og z' : list(L.gr);
  return X.buildPage('bogstav', { stage: L.st, short, known: L.known.join(' '), sign: true, root: { minH: 722, ring: n === 4 }, fn: ({ level, v }, rng) => { SEEN = new Set(L.gr.map((g) => B.NOEGLE[g]).filter(Boolean)); TOOK = new Set(); return n === 9 ? rare(level, rng, v) : vNote(LEVEL[level](L, rng, v)); }, aim: () => (n === 9 ? AIM_RARE[difficulty] : AIM[difficulty](L)), hint: n === 9 ? 'Børnene skal bare kunne genkende disse bogstaver. De fleste møder dem først i navne.' : HINT[difficulty](L) }, { difficulty }, ctx, {});
}
module.exports = { build, ORDER, TRIN, lesson, words, fresh, hears, parts, snds, toks, near, VOW, list, same, lydret, trin, up, writeLane, RORD, B, P, PICS, lyd, tag, okPic, take, reset: () => { SEEN = new Set(); TOOK = new Set(); } };
void osaa;
