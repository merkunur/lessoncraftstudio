/**
 * _nl-lit-1-letters.js — the sixteen letter lessons of the Dutch groep 3 year (Batch nl-lit-1, Daily Teaching System,
 * 2026-12-22), one engine for sixteen existing letter types: « De letters i en k » to « De letters eu, ei en au ».
 *
 *   level 1  hear the klank in pictures / find the letter among look-alikes / write the letter / read the words so far
 *   level 2  hear where the klank sits or which klank it is / choose the word for the picture / copy words
 *   level 3  write words in klankhokjes / read a sentence and choose the picture / write what the teacher says
 *
 * The order of the letters is the order of the Dutch readers (scripts/readers/scope.nl.js). READABLE BY CONSTRUCTION: every word
 * the child reads or writes holds only letters of this lesson and the lessons before (WOORDEN and PRENT carry their klanken,
 * frozen from the parser of the readers; the gate parses every printed word again). In the klankhokjes a letter that comes later
 * is printed already. What a child may hear either way (v/f, s/z, g/ch, a d or b at the end, ee before r …) never decides an item.
 */
'use strict';
const X = require('../nl-lit-1-kit.js');
const P = require('../../../data/literacy/nl-lit-1-prent.js');
const WD = require('../../../data/literacy/nl-lit-1-woorden.js');
const B = require('../../../data/literacy/nl-lit-1-letters.js');
const { W, K, esc } = X;

const ORDER = [['i', 'k'], ['m', 'aa'], ['s', 'v'], ['e', 'r'], ['oo', 'n'], ['p', 't'], ['ee', 'b'], ['oe', 'a'], ['d', 'z'], ['ie', 'h'], ['o', 'l'], ['w', 'ij'], ['u', 'j'], ['g', 'ui'], ['uu', 'f', 'ou'], ['eu', 'ei', 'au']];
const VOW = new Set(['i', 'aa', 'e', 'oo', 'ee', 'oe', 'a', 'ie', 'o', 'ij', 'u', 'ui', 'uu', 'ou', 'eu', 'ei', 'au']);
const TWEE = new Set(['aa', 'oo', 'ee', 'oe', 'ie', 'ij', 'ui', 'uu', 'ou', 'eu', 'ei', 'au']);
const SOUND = (g) => (g === 'ij' ? 'ei' : g === 'au' ? 'ou' : g);
/** letters that look alike: the decoys of the spotting rows */
const LOOK = { i: 'l j t r', k: 'h t x l', m: 'n w r u', aa: 'a oo ee ao', s: 'z c e r', v: 'w u y x', e: 'a c o s', r: 'n v t i', oo: 'o aa oe ee', n: 'm r u h', p: 'b d q g', t: 'l f i k', ee: 'e aa oe ie', b: 'd p h q', oe: 'eo oo ee ou', a: 'o e d c', d: 'b p q a', z: 's x v n', ie: 'ei i ee ij', h: 'n b k l', o: 'a e c oo', l: 'i t k j', w: 'v m u vv', ij: 'ie j i ji', u: 'n v uu a', j: 'i g y l', g: 'p q j d', ui: 'iu u ie uu', uu: 'u ui nn uo', f: 't l j k', ou: 'uo oe oo au', eu: 'ue ee ui ou', ei: 'ie eu ij ee', au: 'ua aa ou uu' };
const CLOSE = { a: ['aa'], aa: ['a'], e: ['ee', 'i'], ee: ['e', 'ie'], i: ['ie', 'e'], ie: ['i', 'ee', 'uu'], o: ['oo', 'u'], oo: ['o', 'oe'], u: ['uu', 'o', 'eu'], uu: ['u', 'ui', 'eu', 'ie'], ui: ['eu', 'uu', 'ei'], eu: ['ui', 'uu', 'u'], ei: ['ui', 'aai'], ou: ['oo'], oe: ['oo', 'uu'], p: ['b'], b: ['p'], t: ['d'], d: ['t'], m: ['n', 'ng'], n: ['m', 'ng'], k: ['g'], g: ['k', 'h'], h: ['g'], v: ['f', 'w'], f: ['v', 'w'], w: ['v', 'f'], s: ['z', 'sch'], z: ['s', 'sch'], j: [], r: ['g'], l: [] };
const FOG = { ee: ['eer', 'eeuw'], ie: ['ieuw'], oo: ['oor', 'ooi'], eu: ['eur'], oe: ['oei', 'oer'], aa: ['aai'], uu: ['uuw'], u: ['q', 'uuw'], e: ['q'], r: ['eer', 'oor', 'eur'], j: ['aai', 'ooi', 'oei'], w: ['eeuw', 'ieuw', 'uuw'], n: ['ng', 'nk'], k: ['nk'], g: ['ng', 'sch'], s: ['sch'], l: [], a: [] };
const toks = (w) => ((P[w] && P[w].g) || (WD[w] && WD[w][0]) || '').split(/[ |]+/).filter(Boolean).map((x) => x.split(':'));
const snds = (w) => toks(w).map((x) => x[1]);
const parts = (w) => toks(w).map((x) => x[0]);
/** does a child hear klank g in w? true, false, or null when a careful teacher could say both */
function hears(w, g, strict = true) {
  const s = SOUND(g), T = toks(w), S = snds(w);
  if (w === 'konijn' && 'oo'.includes(g)) return null;   // many say a soft e in the first piece
  if (S.some((x) => (FOG[g] || []).includes(x))) return null;
  if (T.some(([sp, so]) => (so === 't' && sp !== 't' && sp !== 'tt' && 'td'.includes(g)) || (so === 'p' && sp === 'b' && 'pb'.includes(g)) || (sp === 'ch' && 'gk'.includes(g)))) return null;
  if (g === 'n' && S.slice(-2).join(' ') === 'q n' && S.indexOf('n') === S.length - 1) return null;   // laarzen: most of the country does not say this n
  if ((g === 's' || g === 'j') && S[0] === 's' && S[1] === 'j') return null;   // sjaal: one sound for many
  if (g === 'j' && ['ui', 'ei'].includes(S[S.length - 1])) return null;   // trui, bij: the end glides to a j
  if (S.includes(s)) return !['ij', 'ei', 'au', 'ou'].includes(g) || T.some(([sp]) => sp === g || sp === g + 'w') ? true : null;   // bij never stands under « ei »
  if (strict && S.some((x) => (CLOSE[g] || []).includes(x))) return null;
  if ((g === 'v' && S.includes('f')) || (g === 'f' && S.includes('v')) || (g === 's' && S.includes('z')) || (g === 'z' && S.includes('s'))) return null;
  return false;
}
/** pictures not shown yet on this page come first; what is taken is remembered */
let SEEN = new Set();
let TOOK = new Set();
const take = (pool, k, v, salt, step) => { const r = [], add = (l) => { if (r.length < k) r.push(...X.deal(l.filter((w) => !r.includes(w)), k - r.length, v, salt, step === undefined ? k : step)); }; add(pool.filter((w) => !SEEN.has(w))); add(pool.filter((w) => !TOOK.has(w))); add(pool); r.forEach((w) => { SEEN.add(w); TOOK.add(w); }); return r; };
const lesson = (n) => { const gr = ORDER[n - 1], known = [].concat(...ORDER.slice(0, n)); return { n, gr, known }; };
const readable = (w, known) => parts(w).every((x) => known.includes(x));
const words = (L) => Object.keys(WD).filter((w) => readable(w, L.known) && !B.NIET_LOS.includes(w));
const fresh = (L) => words(L).filter((w) => parts(w).some((x) => L.gr.includes(x)));
const PICS = Object.keys(P);
const same = (a, b) => a === b || B.ZELFDE.some((s) => s.includes(a) && s.includes(b));
const D1 = (g) => `<span style="font-family:'Nunito',sans-serif;color:${X.T.teal}">${esc(g)}</span>`;
const list = (gr) => (gr.length === 1 ? gr[0] : gr.length === 2 ? gr.join(' en ') : gr.slice(0, -1).join(', ') + ' en ' + gr[gr.length - 1]);
const klank = (g) => (TWEE.has(g) ? 'de tweetekenklank' : VOW.has(g) ? 'de klinker' : 'de medeklinker');

/* ------------------------------------------------------------------ the header: printed letter, written letter, key picture */
function header(L, size = 60) {
  const w = (W - (L.gr.length - 1) * 10) / L.gr.length;
  return X.row(L.gr.map((g) => {
    const key = B.SLEUTEL[g], lw = 92;
    return X.cream(X.row(`<span class="nl-t" data-dk-box data-nl-letter="${g}" style="font-size:46px;line-height:54px;min-width:44px;text-align:center">${g}</span>` + `<div data-dk-box style="line-height:0;width:${lw}px;height:58px;background:#FFFFFF;border-radius:8px">${require('../../../primitives/trace-path.js').strokeWordLane({ text: g, w: lw, h: 58, glyphH: 33, reps: 1, stack: true, align: 'center' }).svg}</div>` + X.fig(P[key].p, size), L.gr.length > 2 ? 8 : 20), w, 74, 'justify-content:center;', ` data-nl-key="${key}"`);
  }).join(''), 10);
}

/* ------------------------------------------------------------------ level 1 */
/** the pictures of a listening row: never the key picture alone */
/** pictures with a longer word where the klank is still plain to hear (the review: ij on level 1) */
const OOK_LANG = { ij: ['dolfijn', 'ijsje', 'bij'] };
const heard = (g) => (OOK_LANG[g] || []).concat(PICS.filter((w) => !P[w].x && hears(w, g) === true && (!VOW.has(g) || toks(w).length <= 5 || toks(w).length === 6 && g === 'eu') && P[w].g.split('|').length === 1 && toks(w).length <= 6 && !(OOK_LANG[g] || []).includes(w)));
function hearRow(L, g, rng, v, i, sz) {
  const yes = (OOK_LANG[g] || []).concat(PICS.filter((w) => !P[w].x && w !== B.SLEUTEL[g] && hears(w, g) === true && (!VOW.has(g) || toks(w).length <= 5) && P[w].g.split('|').length === 1 && toks(w).length <= 6 && !(OOK_LANG[g] || []).includes(w)));
  const all = yes.concat(P[B.SLEUTEL[g]].x || yes.includes(B.SLEUTEL[g]) ? [] : [B.SLEUTEL[g]]);
  const no = PICS.filter((w) => !P[w].x && toks(w).length <= 5 && hears(w, g) === false);
  const want = Math.min(all.length, 2 + ((v + i) % 3));
  const y = take(all, want, v, 'j' + g);
  const n = take(no.filter((w) => !y.some((q) => same(q, w))), 6 - y.length, v, 'n' + g + i, 5);
  const cells = X.unpat(rng, y.map((w) => ({ w, right: true })).concat(n.map((w) => ({ w, right: false }))), (c) => c.right);
  X.names(cells.map((c) => c.w));
  return X.card(X.row(X.num(i) + `<span class="nl-t" data-dk-box style="font-size:28px;line-height:34px;color:${X.T.teal};width:40px;text-align:center">${g}</span>` + X.multi(cells.map((c) => ({ html: X.fig(P[c.w].p, sz), text: c.w, right: c.right })), { h: sz + 14, minW: sz + 18, pad: 2, wrap: false, gap: 10, style: 'flex:1 1 auto', calc: 'hoor:' + g }), 10, 'width:100%'), W, sz + 24, 'padding:0 12px;');
}
function spotRow(L, g, rng, v, i) {
  const n = 10, hits = 3 + ((v + i) % 3), dec = LOOK[g].split(' ');
  const cells = X.unpat(rng, Array.from({ length: n }, (_, k) => (k < hits ? { t: g, right: true } : { t: dec[(k + v) % dec.length], right: false })), (c) => c.right);
  return X.row(X.multi(cells.map((c) => ({ text: c.t, right: c.right })), { h: L.gr.length > 2 ? 33 : 38, minW: 54, fs: 23, wrap: false, gap: 10, read: false, calc: 'zoek:' + g, keyText: `${hits} keer ${g}`, style: `width:${W}px` }), 0);
}
function level1(L, rng, v) {
  const three = L.gr.length > 2, hearable = L.gr.filter((g) => heard(g).length >= 3), rowsN = L.gr.length + hearable.length;
  let h = header(L, three ? 48 : 60);
  X.note('Bij de plaatjes gaat het om de klank die je hoort. Zeg de klank, niet de naam van de letter.');
  h += X.sec(hearable.length > 1 ? 'Hoor je de klank van de rij? Omcirkel het plaatje.' : `Hoor je ${hearable[0]}? Omcirkel het plaatje.`, () => hearable.map((g, i) => hearRow(L, g, rng, v, i, three ? (hearable.length > 1 ? 44 : 62) : 62)).join(''));
  h += X.sec(`Zoek ${list(L.gr)}. Omcirkel elke keer de goede letter.`, () => L.gr.map((g, i) => spotRow(L, g, rng, v, i)).join(''));
  h += X.sec(`Schrijf ${list(L.gr)}.`, () => L.gr.map((g) => X.letterLane(g, { h: rowsN > 5 ? 48 : three ? 56 : 62, reps: TWEE.has(g) ? 5 : 7, empty: 2, plain: g.length > 1 && [...g].every((c) => L.known.includes(c) && !L.gr.includes(c)) })).join(''), { gap: 5 });
  if (rowsN > 5) return h;
  const rd = L.n === 1 ? ['i', 'ik', 'k', 'ik', 'i', 'k'] : X.deal(fresh(L), 6, v, 'lees');
  h += X.sec(L.n === 1 ? 'Lees de letters en het woord.' : 'Lees de woorden.', () => X.cream(rd.map((w) => X.t(w, 24)).join(''), W, 44, 'justify-content:space-around;'));
  return h;
}

/* ------------------------------------------------------------------ level 2 */
const atEnds = (w, g) => { const s = snds(w), q = SOUND(g); return s.filter((x) => x === q).length === 1 && hears(w, g, false) === true && s.length <= 5 && P[w].g.split('|').length === 1; };
const ENDS = new Set(['k', 'm', 's', 'r', 'n', 'p', 't', 'l', 'f', 'g']);
function whereRow(L, g, rng, v, i, sz) {
  const pool = PICS.filter((w) => !P[w].x && atEnds(w, g)), S = (w) => snds(w);
  const a = pool.filter((w) => S(w)[0] === g), z = pool.filter((w) => S(w)[S(w).length - 1] === g);
  const nA = a.length < 2 ? a.length : z.length < 2 ? 4 - z.length : 2 + ((v + i) % 3 === 0 ? 1 : 0) - ((v + i) % 3 === 1 && z.length > 2 ? 1 : 0);
  const it = X.unpat(rng, take(a, nA, v, 'a' + g).map((w) => [w, 0]).concat(take(z, 4 - nA, v, 'z' + g).map((w) => [w, 1])), (x) => x[1] === 0);
  X.names(it.map((x) => x[0]));
  const box = '&nbsp;';
  return X.card(X.row(X.num(i) + `<span class="nl-t" data-dk-box style="font-size:28px;line-height:34px;color:${X.T.teal};width:32px;text-align:center">${g}</span>` + it.map(([w, at]) => X.col(X.fig(P[w].p, sz) + X.pick([{ html: box, text: 'vooraan' }, { html: box, text: 'achteraan' }], at, { h: 32, minW: 40, pad: 2, gap: 0, calc: `plaats:${w}:${g}`, cls: 'nl-pos' }), 3, 'align-items:center')).join(''), 10, `justify-content:space-between;width:${W - 26}px`), W, sz + (L.gr.length > 2 ? 43 : 48), 'padding:0 12px;');
}
/** which klank do you hear: the new one or one of the letters learned before */
function whichRow(L, g, rng, v, i, sz) {
  const isV = VOW.has(g), s = SOUND(g);
  const has = (w, q) => (isV ? hears(w, q, false) === true && snds(w).filter((x) => VOW.has(x) || ['ei', 'ou', 'aai', 'q'].includes(x)).length === 1 : snds(w)[0] === q && hears(w, q, false) === true);
  const alt = L.known.filter((q) => VOW.has(q) === isV && SOUND(q) !== s && !((CLOSE[g] || []).includes(q) && !isV) && !(isV && ['ui', 'eu', 'uu'].includes(q) && ['ui', 'eu', 'uu'].includes(g)) && q !== g && !(L.gr.length > 2 && L.gr.includes(q)));
  const mine = PICS.filter((w) => !P[w].x && has(w, g)), other = [];
  const altUse = X.rot(alt.slice().reverse(), v + (L.gr.length > 2 ? i * 2 : 0)).slice(0, L.gr.length > 2 ? 3 : 2);
  for (const q of altUse) other.push(...take(PICS.filter((w) => !P[w].x && has(w, q) && hears(w, g) !== true && (L.gr.length < 3 || !TOOK.has(w))), 2, v, 'o' + q).map((w) => [w, q]));
  if (!alt.length || !mine.length || !altUse.length) return null;
  const nM = Math.min(mine.length, 2 + ((v + i) % 2)), it = X.unpat(rng, take(mine, nM, v, 'w' + g).map((w) => [w, g]).concat(rng.shuffle(other).slice(0, 4 - nM)), (x) => x[1] === g).slice(0, 4);
  X.names(it.map((x) => x[0]));
  const pos = X.positions(rng, it.length, 2);
  return X.card(X.row(X.num(i) + it.map(([w, q], k) => { const wr = q === g ? (altUse[k % altUse.length]) : g, o = X.place(rng, q, [wr], pos[k]); return X.col(X.fig(P[w].p, sz) + X.pick(o.opts, o.right, { h: 34, minW: 46, pad: 4, fs: 20, gap: 8, read: false, calc: `klank:${w}` }), 3, 'align-items:center'); }).join(''), 10, `justify-content:space-between;width:${W - 26}px`), W, sz + (L.gr.length > 2 ? 43 : 48), 'padding:0 12px;');
}
const LEV = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
/** words that look like w: known letters, one klank apart, never another name of the picture */
function near(w, L, n, v, not = []) {
  const p = parts(w); return words(L).filter((x) => x !== w && !same(x, w) && !not.includes(x) && !(P[x] && P[w] && P[x].p === P[w].p)).map((x) => [x, LEV(p, parts(x)) * 10 + (VOW.has(x) ? 4 : 0) + (X.hash(x + w + v) % 7)]).sort((a, b) => a[1] - b[1]).slice(0, n).map((x) => x[0]);
}
const listenRows = (L, rng, v, n) => {
  const LET = { 1: ['i', 'k', 'ik'], 2: ['m', 'aa', 'k', 'i'], 3: ['s', 'v', 'm', 'aa', 'k', 'i'] }[L.n]; const pool = LET || fresh(L).filter((w) => byEar(L, w)); const it = X.deal(pool, n, v, 'luister'), pos = X.positions(rng, n, 3), said = [];
  const h = X.grid(it.map((w, i) => { const o = X.place(rng, w, LET ? X.deal(pool.filter((x) => x !== w), 2, v + i, 'l' + w, 1) : near(w, L, 2, v), pos[i]); said.push(w); return X.card(X.row(X.num(i) + X.pick(o.opts, o.right, { fs: 22, h: 38, minW: 66, pad: 8, calc: 'luister' }), 12), (W - 10) / 2, 52, 'padding:0 12px;'); }), 2);
  X.readAloud('Voorlezen', X.rows(said, ' · ')); return h;
};
const pictured = (L, all) => (all ? words(L) : fresh(L)).filter((w) => P[w]);
function level2(L, rng, v) {
  const three = L.gr.length > 2, sz = three ? 40 : 60, open = L.gr.filter((g) => ENDS.has(g)), rowsOf = L.gr.map((g) => [g, ENDS.has(g) ? 'where' : 'which']);
  let h = header(L, three ? 48 : 60);
  const where = rowsOf.filter((x) => x[1] === 'where').map((x) => x[0]), which = rowsOf.filter((x) => x[1] === 'which').map((x) => x[0]);
  if (where.length) h += X.sec(`Waar hoor je ${list(where)}: vooraan of achteraan? Zet een kruisje.`, () => where.map((g, i) => whereRow(L, g, rng, v, i, sz)).join(''));
  const con = which.filter((g) => !VOW.has(g)), vow = which.filter((g) => VOW.has(g));
  const W1 = (gs, title) => { if (!gs.length) return; const hh = X.sec(title, () => gs.map((g, i) => whichRow(L, g, rng, v, i, sz) || hearRow(L, g, rng, v + 7, i, sz)).join('')); h += hh; };
  W1(con, 'Met welke letter begint het woord? Omcirkel de letter.');
  W1(vow, L.n === 1 ? 'Hoor je i? Omcirkel de plaatjes.' : 'Welke klank hoor je? Omcirkel de letters.');
  const pw = pictured(L);
  if (pw.length >= 4) {
    const it = take(pw, 4, v, 'kies'), pos = X.positions(rng, 4, 3); X.names(it);
    h += X.sec('Lees de woorden. Omcirkel het woord bij het plaatje.', () => X.grid(it.map((w, i) => { const o = X.place(rng, w, near(w, L, 2, v), pos[i]); return X.card(X.row(X.fig(P[w].p, 50) + X.pick(o.opts, o.right, { fs: 20, h: 36, minW: 64, pad: 7, gap: 7, calc: `prent:${w}` }), 10), (W - 10) / 2, 62, 'padding:0 8px;'); }), 2));
  } else h += X.sec(L.n < 4 ? 'Luister goed. Omcirkel wat je hoort.' : 'Luister goed. Omcirkel het woord dat je hoort.', () => listenRows(L, rng, v, L.n === 1 ? 2 : 4));
  const wr = L.n === 1 ? ['ik', 'ik'] : X.deal(fresh(L).filter((w) => w.length > 2), three ? 2 : 2, v, 'schrijf');
  h += X.sec('Lees het woord en schrijf het een paar keer.', () => wr.map((w) => X.word1(w, { h: three ? 45 : 48 })).join(''), { gap: 5 });
  void open; return h;
}

/* ------------------------------------------------------------------ level 3 */
/** the boxes that are printed: letters of later lessons; and where a child may call the picture by another name, one letter that settles it */
const LAATSTE = ['pot', 'pan', 'hut'];
function printed(L, w) {
  const p = parts(w), g = p.map((x, i) => (L.known.includes(x) ? -1 : i)).filter((i) => i >= 0);
  if (g.length || !P[w].x) return g;
  const at = (LAATSTE.includes(w) ? [p.length - 1, 0] : [0, p.length - 1, 1]).find((i) => !L.gr.includes(p[i]));
  return at === undefined ? [0] : [at];
}
/** ij and ei, ou and au sound alike: once the child knows both, the ear cannot choose the letters */
const byEar = (L, w) => L.n < 16 || !parts(w).some((x) => ['ij', 'ei', 'ou', 'au'].includes(x));
function level3(L, rng, v) {
  const three = L.gr.length > 2, zin = B.ZINNEN[L.n] || [];
  let h = header(L, three ? 48 : 60);
  // words whose own new letter is written; letters of later lessons are printed in their box
  const ok = (w) => parts(w).length >= 2 && parts(w).length <= 4 && parts(w).some((x) => L.gr.includes(x)) && P[w].n <= 9 && toks(w).every(([a, b]) => SOUND(a) === b);
  const pool = PICS.filter(ok), full = pool.filter((w) => readable(w, L.known)), n = zin.length >= 3 ? 4 : 6;
  const src = full.filter((w) => !P[w].x).length >= n * 2 ? full.filter((w) => !P[w].x) : full.concat(X.deal(pool.filter((w) => !full.includes(w)), 14 - full.length > 0 ? 14 - full.length : 0, 1, 'bij'));
  const it = L.gr.length > 2 ? balanced(L, src, n, v) : balanced(L, src, n, v);
  X.names(it);
  const some = it.some((w) => printed(L, w).length);
  h += X.sec(some ? 'Zeg het woord. Schrijf de letters die nog ontbreken.' : 'Zeg het woord. Schrijf in elk hokje één klank.', () => X.grid(it.map((w) => { const p = parts(w), given = printed(L, w); return X.card(X.row(X.fig(P[w].p, 56) + X.sounds(p, given, { h: 42 }), 14), (W - 10) / 2, 68, 'padding:0 12px;'); }), 2));
  if (zin.length >= 3) {
    const z = X.deal(zin, 3, v, 'zin', 1 + (zin.length > 5 ? 1 : 0)), pos = X.positions(rng, 3, 3);
    h += X.sec('Lees de zin. Omcirkel het plaatje dat erbij hoort.', () => X.col(z.map(([s, w], i) => { const ws = s.replace(/[.,:?]/g, '').split(' '); const cand = PICS.filter((x) => !P[x].x && x !== w && !(PAST_OOK[s] || []).includes(x) && !ws.includes(x) && !ws.some((q) => P[q] && same(q, x)) && !same(x, w) && toks(x).length <= 4 && (snds(x)[0] === snds(w)[0] || snds(x).some((q) => VOW.has(q) && snds(w).includes(q)))); const o = X.place(rng, w, X.deal(cand, 2, v, s), pos[i]); return X.card(X.row(X.num(i) + `<div style="width:372px;display:flex">${X.t(s, 22)}</div>` + X.pick(o.opts.map((q) => ({ html: X.fig(P[q].p, 44), text: q })), o.right, { h: 54, minW: 64, pad: 2, gap: 9, cls: 'nl-pos', calc: `zinprent:${s}` }), 10), W, 62, 'padding:0 12px;'); }).join(''), 6));
  } else h += X.sec('Luister goed. Omcirkel wat je hoort.', () => listenRows(L, rng, v, L.n === 1 ? 2 : 4));
  const d = L.n === 1 ? X.rot(['k', 'ik', 'i', 'ik'], v) : (() => { const seen = new Set((X.page().printed.join(' ') + ' zin woord letter hokje zeg lees').toLowerCase().split(/[^a-z]+/)), f = (l) => l.filter((w) => byEar(L, w) && w.length > (L.n === 2 ? 1 : 2) && !it.includes(w) && !seen.has(w)), a = f(fresh(L)); return X.deal(a.length >= 4 ? a : a.concat(f(words(L)).filter((w) => !a.includes(w))).slice(0, 6), 4, v, 'dictee'); })();
  X.readAloud('Dictee', d.map((w, i) => `${i + 1}. ${w}`).join('   '));
  h += X.sec('Luister goed. Schrijf wat je hoort.', () => { X.pushKey('3a', d.join(', ')); return X.grid(d.map((w, i) => X.row(`<span class="nl-t" data-dk-box style="font-size:16px;line-height:20px;width:14px;color:${X.T.teal}">${i + 1}</span>` + X.lines(1, { w: (W - 60) / 2, h: 50, write: w }), 6)), 2, 5); });
  return h;
}
/** the new letters share the items evenly */
function balanced(L, src, n, v) {
  const out = []; let guard = 0;
  const lists = L.gr.map((g) => X.deal(src.filter((w) => parts(w).includes(g)), 99, v, 'b' + g).slice());
  lists.forEach((l, i) => { const r = X.rot(l, (v - 1) * Math.ceil(n / L.gr.length) + i); l.splice(0, l.length, ...r); });
  while (out.length < n && guard++ < 60) for (const l of lists) { if (out.length >= n) break; const w = l.find((x) => !out.includes(x)); if (w) out.push(w); }
  return out;
}

/** pictures that would also suit a sentence: never offered beside it */
const PAST_OOK = { 'de uil zit op het dak.': ['huis'] };

const LEVEL = { 1: level1, 2: level2, 3: level3 };
const AIM = { 1: (L) => `Het kind hoort ${list(L.gr)} in woorden, herkent de letters tussen andere letters en schrijft ze.`, 2: (L) => `Het kind hoort welke klank het is en waar die klank staat, leest woorden met ${list(L.gr)} en schrijft ze over.`, 3: (L) => (L.n < 4 ? `Het kind hakt een woord met ${list(L.gr)} in klanken en schrijft het zelf.` : `Het kind hakt een woord in klanken, schrijft het zelf en leest zinnen met ${list(L.gr)}.`) };
const HINT = { 1: 'Zeg een woord langzaam en rek de klank: mmmaan. Bij k, p, t, b en d kan dat niet: die zeg je kort.', 2: 'Laat het kind het woord zeggen en bij elke klank een vinger opsteken. Zo hoort het of de klank vooraan of achteraan zit.', 3: 'Zeg het woord, hak het samen in klanken en laat het kind bij elk hokje één klank zeggen. Een klank van twee letters krijgt een breed hokje.' };
function build(n, { difficulty }, ctx) {
  const L = lesson(n), short = `de letters ${list(L.gr)}`;
  return X.buildPage('letters', { stage: 0, short, known: L.known.join(' '), sign: true, root: { minH: 726 }, fn: ({ level, v }, rng) => { SEEN = new Set(L.gr.map((g) => B.SLEUTEL[g])); TOOK = new Set(); for (const s of B.WEET[n] || []) X.note(s); return LEVEL[level](L, rng, v); }, aim: () => AIM[difficulty](L), hint: HINT[difficulty] }, { difficulty }, ctx, {});
}
module.exports = { printed, byEar, build, ORDER, lesson, words, fresh, hears, parts, snds, toks, readable, near, VOW, TWEE, SOUND, list, same, klank, D1, LEV };
