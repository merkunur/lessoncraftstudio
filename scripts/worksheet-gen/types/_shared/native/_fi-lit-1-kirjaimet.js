/**
 * _fi-lit-1-kirjaimet.js: the letter lessons of Finnish 1. luokka (Batch fi-lit-1, Daily Teaching System, 2026-12-24): eight on one
 * engine, from «Kirjaimet A, I, U ja S» to «Kirjaimet Y, Ö ja D»; b, f, g and the foreign letters have a page of their own below.
 *
 *   level 1  hear the sound in pictures / find the letter, big and small, among look-alikes / write it / read syllables and words
 *   level 2  hear whether the sound comes at once or later in the word / choose the first syllable of the picture / choose the word for
 *            the picture / copy words
 *   level 3  write a word letter by letter / read a sentence and choose the picture / write the syllables and words the teacher says
 *
 * The order of the letters is that of the Finnish readers (scripts/readers/scope.fi.js). READABLE BY CONSTRUCTION: a word the child
 * reads or writes has a vaihe no later than the lesson (fi-lit-1-tavut.js; the gate parses every printed word again). Finnish writes a
 * sound with its letter, so a picture has the sound when its name has the letter; n before k and g (äng) never decides an item.
 */
'use strict';
const X = require('./_fi-lit-1-kit.js');
const P = require('../../../data/literacy/fi-lit-1-kuvat.js');
const B = require('../../../data/literacy/fi-lit-1-kirjaimet.js');
const TV = require('../../../data/literacy/fi-lit-1-tavut.js');
const TP = require('../../../primitives/trace-path.js');
const { W, T, esc } = X, H2 = (W - 10) / 2;

const ORDER = [['a', 'i', 'u', 's'], ['o', 'l', 'e'], ['n', 'm'], ['t', 'r'], ['ä', 'k'], ['p', 'v'], ['h', 'j'], ['y', 'ö', 'd']];
const VOW = new Set([...'aeiouyäö']);
const up = (g) => g.toUpperCase();
/** letters that look alike: the decoys of the spotting rows, small and big */
const LOOK = { a: 'e o d V H M', i: 'j r t J T E', u: 'n v y V Y N', s: 'z x c e a Z', o: 'c a e Q C D', l: 't k f j T J', e: 'a c o F B H', n: 'm r h M H U', m: 'n w h N W H', t: 'f l k F L J', r: 'n v t P B K', 'ä': 'a ö å A Ö Å', k: 'h t x H R X', p: 'b d q B R F', v: 'y w u Y W U', h: 'n b k N M K', j: 'i g y I L T', y: 'v g j V X T', 'ö': 'o ä å O Ä Å', d: 'b p a O P B' };
const CLOSE = { p: 'b', b: 'p', t: 'd', d: 't', k: 'g', g: 'k', v: 'f', f: 'v' };
/** does a child hear sound g in w? true, false, or null when it is no clear example (n before k or g, a sound beside it) */
function hears(w, g) {
  if (g === 'n' && /n[kg]/.test(w)) return null;
  if (w.includes(g)) return g === 'g' && /ng/.test(w) ? null : true;
  return CLOSE[g] && w.includes(CLOSE[g]) ? null : false;
}
const parts = (w) => [...w];
const vaihe = (w) => (P[w] ? P[w].n : TV.vaihe(w));
const PICS = Object.keys(P).filter((w) => !['lakki', 'järvi', 'lätäkkö'].includes(w) /* the child may say lippis, lampi, lammikko */);
const LIKT = [['kani', 'jänis'], ['kana', 'kukko'], ['kana', 'tipu'], ['kissa', 'tiikeri'], ['lammas', 'vuohi'], ['matto', 'mato'], ['lehmä', 'vasikka'], ['kukka', 'ruusu'], ['kukka', 'tulppaani'], ['talo', 'mökki'], ['hattu', 'pipo'], ['hattu', 'lippis'], ['auto', 'taksi'], ['auto', 'bussi'], ['vene', 'laiva'], ['tyttö', 'nukke'], ['muki', 'lasi'], ['hirvi', 'poro'], ['lintu', 'varis'], ['lintu', 'lokki'], ['lintu', 'tikka'], ['lintu', 'papukaija'], ['mato', 'käärme'], ['mato', 'toukka'], ['pyörä', 'polkupyörä'], ['kuusi', 'metsä'], ['järvi', 'joki'], ['pallo', 'ilmapallo'], ['nenä', 'poika'], ['hame', 'mekko'], ['kissa', 'ilves'], ['ankka', 'hanhi'], ['susi', 'koira'], ['hai', 'kala'], ['kampa', 'harja'], ['kulho', 'lautanen'], ['yö', 'kuu']];
const same = (a, b) => a === b || LIKT.some((s) => s.includes(a) && s.includes(b));
/** pictures not shown yet on this page come first; what is taken is remembered */
let SEEN = new Set(), TOOK = new Set();
const take = (pool, k, v, salt, step) => { const r = [], add = (l) => { if (r.length < k) { const f = l.filter((w) => !r.includes(w)); r.push(...(f.length <= 2 * k && k > 2 ? X.vuoro(f, k - r.length, v, salt) : X.deal(f, k - r.length, v, salt, step === undefined ? k : step))); } }; add(pool.filter((w) => !SEEN.has(w))); add(pool.filter((w) => !TOOK.has(w))); add(pool); r.forEach((w) => { SEEN.add(w); TOOK.add(w); }); return r; };
const lesson = (n) => ({ n, gr: ORDER[n - 1], known: [].concat(...ORDER.slice(0, n)), st: n });
const words = (st) => B.SANAT.filter((w) => TV.vaihe(w) <= st);
const fresh = (L) => words(L.st).filter((w) => L.gr.some((g) => w.includes(g)));
const list = (gr) => (gr.length === 1 ? gr[0] : gr.slice(0, -1).join(', ') + ' ja ' + gr[gr.length - 1]);
const LIST = (gr) => list(gr.map(up));
/** Finnish genitive of a letter, as the class says it: «A-kirjain» */
const GEN = (gr) => list(gr.map(up));

/* ------------------------------------------------------------------ the header: printed letters, written letters, key picture */
function header(L, size = 56) {
  const n = L.gr.length, w = Math.floor((W - (n - 1) * 8) / n), lw = n > 3 ? 0 : n > 2 ? 64 : 74; X.note('Avainkuvat ylhäällä: ' + L.gr.map((g) => `${up(g)} ${B.AVAIN[g]}`).join(', ') + '.');
  return X.row(L.gr.map((g) => {
    const key = B.AVAIN[g];
    return X.cream(X.row(`<span class="no-t" data-dk-box data-no-letter="${g}" style="font-size:${n > 3 ? 36 : n > 2 ? 34 : 40}px;line-height:52px;text-align:center">${up(g)} ${g}</span>` + (lw ? `<div data-dk-box style="line-height:0;width:${lw}px;height:56px;background:#FFFFFF;border-radius:8px">${X.deep(TP.strokeWordLane({ text: g, w: lw, h: 56, glyphH: 32, reps: 1, stack: true, align: 'center' }).svg)}</div>` : '') + X.fig(P[key].p, n > 3 ? 48 : n > 2 ? 46 : size), n > 2 ? 8 : 22), w, 72, 'justify-content:center;', ` data-no-key="${key}"`);
  }).join(''), 8);
}

/* ------------------------------------------------------------------ level 1 */
const short = (w) => TV.tavut(w).length <= 3 && w.length <= 9;
function hearCard(L, g, rng, v, i, o) {
  const yes = PICS.filter((w) => !P[w].x && short(w) && hears(w, g) === true), no = PICS.filter((w) => !P[w].x && short(w) && w.length <= 7 && hears(w, g) === false);
  const n = o.n, want = n === 4 ? ((v + i) % 3 === 0 ? 3 : 2) : 2 + ((v + i) % 3), y = take(yes, want, v, 'j' + g), nn = take(no.filter((w) => !y.some((q) => same(q, w))), n - y.length, v, 'n' + g + i, 5);
  const cells = X.unpat(rng, y.map((w) => ({ w, right: true })).concat(nn.map((w) => ({ w, right: false }))), (c) => c.right);
  X.names(cells.map((c) => c.w));
  return X.card(X.row(X.num(i) + `<span class="no-t" data-dk-box style="font-size:26px;line-height:32px;color:${T.teal};min-width:${o.w < W ? 18 : 34}px;text-align:center">${g}</span>` + X.multi(cells.map((c) => ({ html: X.fig(P[c.w].p, o.sz), text: c.w, right: c.right })), { h: o.sz + 12, minW: o.sz + (o.w < W ? 10 : 20), pad: 2, wrap: false, gap: o.w < W ? 5 : 10, style: 'flex:1 1 auto', calc: 'kuulen:' + g }), o.w < W ? 6 : 10, 'width:100%'), o.w, o.sz + 20, 'padding:0 10px;');
}
function spotRow(L, g, rng, v, i, h) {
  const n = 10, hits = 3 + ((v + i) % 3), dec = LOOK[g].split(' ');
  const right = Array.from({ length: hits }, (_, k) => ((k + v) % 2 ? up(g) : g));
  const cells = X.unpat(rng, right.map((t) => ({ t, right: true })).concat(Array.from({ length: n - hits }, (_, k) => ({ t: dec[(k + v) % dec.length], right: false }))), (c) => c.right);
  return X.multi(cells.map((c) => ({ text: c.t, right: c.right })), { h, minW: 50, fs: 22, wrap: false, gap: 8, read: false, calc: 'etsi:' + g, keyText: `${up(g)} tai ${g}: ${hits} kertaa`, style: `width:${W - 34}px` });
}
const writeLane = (g, h) => X.row(X.letterLane(up(g), { h, w: H2, reps: 5, empty: 1 }) + X.letterLane(g, { h, w: H2, reps: 5, empty: 1 }), 10);
/** open syllables with a new letter in them */
const syllables = (L) => { const V = L.known.filter((g) => VOW.has(g)), C = L.known.filter((g) => !VOW.has(g)), out = []; for (const c of C) for (const q of V) if (L.gr.includes(c) || L.gr.includes(q)) out.push(c + q); return out; };
const chips = (l, fs = 23, h = 42) => X.cream(l.map((w) => X.t(w, fs)).join(''), W, h, 'justify-content:space-around;');
function level1(L, rng, v) {
  const n = L.gr.length; let h = header(L); (B.HUOM[L.n] || []).forEach(X.note);
  X.note('Sano äänne, älä kirjaimen nimeä: esimerkiksi sss, ei äs. Kuvatehtävässä ratkaisee se, miltä sana kuulostaa.');
  h += X.sec('Kuuletko äänteen sanassa? Ympyröi kuva.', () => (n > 3 ? X.grid(L.gr.map((g, i) => hearCard(L, g, rng, v, i, { w: H2, sz: 44, n: 4 })), 2, 6) : L.gr.map((g, i) => hearCard(L, g, rng, v, i, { w: W, sz: n > 2 ? 44 : 58, n: 6 })).join('')), { gap: 5 });
  h += X.sec(`Etsi ${LIST(L.gr)}, isot ja pienet. Ympyröi.`, () => L.gr.map((g, i) => X.row(`<span class="no-t" data-dk-box style="font-size:22px;line-height:28px;color:${T.teal};width:26px;text-align:center">${g}</span>` + spotRow(L, g, rng, v, i, n > 3 ? 30 : n > 2 ? 31 : 34), 8)).join(''), { gap: 5 });
  h += X.sec(`Kirjoita ${LIST(L.gr)}.`, () => L.gr.map((g) => writeLane(g, n > 3 ? 42 : n > 2 ? 44 : 58)).join(''), { gap: 3 });
  const w = L.n === 1 ? X.rot(['isi', 'asu', 'sisu', 'susi'], v).slice(0, 3) : X.deal(fresh(L), 3, v, 'lue');
  h += X.sec('Lue tavut ja sanat.', () => chips(X.deal(syllables(L), 4, v, 'tavu').concat(w.map(TV.viivat))), { gap: 5 });
  return h;
}

/* ------------------------------------------------------------------ level 2 */
const pos3 = (first) => `<svg width="46" height="14" viewBox="0 0 46 14" style="display:block">${[0, 1, 2].map((k) => `<rect x="${1 + k * 15}" y="1" width="12" height="12" rx="2.5" fill="${first === (k === 0) ? T.teal : '#FFFFFF'}" stroke="${T.teal}" stroke-width="1.8"/>`).join('')}</svg>`;
const once = (w, g) => !P[w].x && short(w) && hears(w, g) === true && [...w].filter((c) => c === g).length === 1;
/** does the word begin with the sound, or does it come later? */
function whereRow(L, g, rng, v, i, sz) {
  const pool = PICS.filter((w) => once(w, g)), a = pool.filter((w) => w[0] === g), z = pool.filter((w) => w[0] !== g), nA = Math.min(a.length, 2 + ((v + i) % 2));
  const it = X.unpat(rng, take(a, nA, v, 'a' + g).map((w) => [w, 0]).concat(take(z.filter((w) => !same(w, a[0])), 5 - nA, v, 'z' + g).map((w) => [w, 1])), (x) => x[1] === 0);
  X.names(it.map((x) => x[0]));
  return X.card(X.row(X.num(i) + `<span class="no-t" data-dk-box style="font-size:26px;line-height:32px;color:${T.teal};width:26px;text-align:center">${g}</span>` + it.map(([w, at]) => X.col(X.fig(P[w].p, sz) + X.pick([{ html: pos3(true), text: 'alussa' }, { html: pos3(false), text: 'myöhemmin' }], at, { h: 30, minW: 54, pad: 2, gap: 3, calc: `paikka:${w}:${g}`, cls: 'no-pos' }), 3, 'align-items:center')).join(''), 8, `justify-content:space-between;width:${W - 26}px`), W, sz + 42, 'padding:0 12px;');
}
/** a or ä, o or ö, u or y: which vowel is in the word? Hardly any picture begins with ä, ö or y */
const PAIR = { 'ä': 'a', 'ö': 'o', y: 'u' };
function vowelRow(L, g, rng, v, i, sz) {
  const q = PAIR[g], pool = PICS.filter((w) => !P[w].x && short(w) && (w.includes(g) !== w.includes(q))), a = pool.filter((w) => w.includes(g)), z = pool.filter((w) => w.includes(q)), nA = 2 + ((v + i) % 2);
  const it = X.unpat(rng, take(a, nA, v, 'v' + g).map((w) => [w, g]).concat(take(z, 5 - nA, v, 'v' + q).map((w) => [w, q])), (x) => x[1] === g), pos = X.positions(rng, 5, 2); X.names(it.map((x) => x[0]));
  return X.card(X.row(X.num(i) + it.map(([w, k], j) => { const o = X.place(rng, k, [k === g ? q : g], pos[j]); return X.col(X.fig(P[w].p, sz) + X.pick(o.opts, o.right, { h: 32, minW: 44, pad: 4, fs: 20, gap: 6, calc: `vokaali:${w}` }), 3, 'align-items:center'); }).join(''), 10, `justify-content:space-between;width:${W - 26}px`), W, sz + 42, 'padding:0 12px;');
}
const LEV = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
/** the nearest words of a pool: known letters, a letter or two apart, never another name of the picture; the right one is not the only longest */
function near(w, pool, n, v, not = []) {
  const l = pool.filter((x) => x !== w && !same(x, w) && !not.includes(x)).map((x) => [x, LEV(w, x) * 10 + (x[0] === w[0] ? 0 : 3) + (X.hash(x + w + v) % 8)]).sort((a, b) => a[1] - b[1]).map((x) => x[0]), r = l.slice(0, n), rest = l.filter((x) => !r.slice(0, n - 1).includes(x)), big = rest.slice(0, 14).find((x) => x.length > w.length) || rest.find((x) => x.length >= w.length);
  if (big && n > 1 && (X.hash(w + v) % 3 ? !r.some((x) => x.length > w.length) : !r.some((x) => x.length >= w.length))) r[n - 1] = big;
  return r;
}
/** which syllable does the picture begin with? one consonant or one vowel changed */
function syllRow(L, rng, v, n) {
  const ok = (s) => TV.osaa(s, L.st);
  const pool = PICS.filter((w) => TV.tavut(w).length > 1 && (L.st < 3 || !P[w].x || L.st < 6) && ok(TV.tavut(w)[0])), mine = pool.filter((w) => L.gr.some((g) => TV.tavut(w)[0].includes(g))), l = take(mine, Math.min(n, mine.length), v, 'tav');
  const it = l.concat(take(pool.filter((w) => !l.includes(w)), n - l.length, v, 'tav2')), pos = X.positions(rng, n, 3); X.names(it);
  return X.grid(it.map((w, i) => {
    const s = TV.tavut(w)[0], V = L.known.filter((g) => VOW.has(g)), C = L.known.filter((g) => !VOW.has(g)), out = new Set(); const head = VOW.has(s[0]) ? '' : s[0], vow = [...s].filter((c) => VOW.has(c)).join(''), end = s.slice(head.length + vow.length), q1 = X.rot(V.filter((q) => q !== vow[0]), v + i), c1 = X.rot(C.filter((c) => c !== head), v + i * 2);
    out.add(head + q1[0].repeat(vow.length) + end); if (c1.length) out.add(c1[0] + vow + end); if (q1[1]) out.add(head + q1[1].repeat(vow.length) + end); out.delete(s);
    const o = X.place(rng, s, [...out].slice(0, 2), pos[i]);
    return X.card(X.row(X.fig(P[w].p, 48) + X.pick(o.opts, o.right, { fs: 21, h: 36, minW: 56, pad: 7, gap: 7, calc: 'alkutavu:' + w }), 10), H2, 58, 'padding:0 10px;');
  }), 2, 6);
}
const listenRows = (L, rng, v, n, pool) => {
  const it = X.deal(pool, n, v, 'kuu'), pos = X.positions(rng, n, 3), said = [];
  const h = X.grid(it.map((w, i) => { const o = X.place(rng, w, near(w, pool, 2, v), pos[i]); said.push(w); return X.card(X.row(X.num(i) + X.pick(o.opts, o.right, { fs: 21, h: 36, minW: 66, pad: 8, calc: 'kuuntelu' }), 12), H2, 50, 'padding:0 12px;'); }), 2);
  X.readAloud('Sano sanat', X.rows(said, ' · ')); return h;
};
function level2(L, rng, v) {
  const n = L.gr.length, sz = n > 2 ? 44 : 50; let h = header(L); (B.HUOM[L.n] || []).forEach(X.note);
  const pr = L.gr.filter((g) => PAIR[g]), rows = (n > 3 ? X.rot(L.gr, v).slice(0, 3) : L.gr).filter((g) => !PAIR[g]);
  X.note('Tehtävässä 1 ensimmäinen merkki on väritetty alusta: äänne kuuluu heti sanan alussa. Toinen merkki on väritetty lopusta: äänne kuuluu vasta myöhemmin.');
  h += X.sec('Kuuluuko äänne heti alussa vai myöhemmin? Ympyröi merkki.', () => rows.map((g, i) => whereRow(L, g, rng, v, i, sz)).join(''), { gap: 5 });
  if (pr.length) h += X.sec(`Kumpi vokaali sanassa kuuluu? Ympyröi.`, () => pr.map((g, i) => vowelRow(L, g, rng, v, i, sz)).join(''), { gap: 5 });
  h += X.sec('Mikä on sanan ensimmäinen tavu? Ympyröi.', () => syllRow(L, rng, v, pr.length > 1 ? 2 : 4), { gap: 5 });
  const pw = fresh(L).filter((w) => P[w] && !P[w].x);
  if (pw.length >= 4 && n < 4) {
    const it = take(pw, n > 2 || pr.length ? 2 : 4, v, 'valitse'), pos = X.positions(rng, it.length, 3); X.names(it);
    h += X.sec('Lue sanat. Ympyröi kuvan sana.', () => X.grid(it.map((w, i) => { const o = X.place(rng, w, near(w, words(L.st), 2, v), pos[i]); return X.card(X.row(X.fig(P[w].p, 46) + X.pick(o.opts, o.right, { fs: 18, h: 34, minW: 58, pad: 7, gap: 6, calc: `kuva:${w}` }), 8), H2, 56, 'padding:0 8px;'); }), 2, 6), { gap: 5 });
  } else h += X.sec('Kuuntele. Ympyröi sana, jonka kuulet.', () => listenRows(L, rng, v, 2, words(L.st)), { gap: 5 });
  const wr = L.n === 1 ? X.rot(['isi', 'asu', 'sisu', 'susi'], v).slice(0, 1) : X.deal(fresh(L).filter((w) => w.length > 2 && w.length < 7), 1, v, 'kirj');
  h += X.sec('Lue sana ja kirjoita se monta kertaa.', () => wr.map((w) => X.word1(w, { h: 46 })).join(''), { gap: 4 });
  return h;
}

/* ------------------------------------------------------------------ level 3 */
const dictLines = (d, h = 48, w = (W - 60) / 2) => { X.pushKey(`${X.page().sec}a`, d.join(', ')); return X.grid(d.map((s, i) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:14px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w, h, write: s }), 6)), 2, 5); };
const say = (label, d) => X.readAloud(label, d.map((w, i) => `${i + 1}. ${w}`).join('   '));
function level3(L, rng, v) {
  const z = B.VIRKE[L.n] || []; let h = header(L); (B.HUOM[L.n] || []).forEach(X.note);
  if (L.n === 2) X.note('Sana on luetaan vielä kokonaisena sanana. Kirjain n opitaan pian.');
  const ok = (w) => w.length >= 3 && w.length <= 6 && !P[w].x && !/n[kg]/.test(w) && !/(kk|pp|tt|ll|mm|nn|rr|ss)/.test(w) && L.gr.some((g) => w.includes(g)) && (P[w].n <= L.st || [...w].some((c) => !L.known.includes(c)));
  const pool = PICS.filter(ok), full = pool.filter((w) => P[w].n <= L.st), n = L.gr.length > 3 ? 6 : 6;
  const it = balanced(L, full.length >= 9 ? full : full.concat(X.deal(pool.filter((w) => !full.includes(w)).sort((a, b) => P[a].n - P[b].n).slice(0, 20), 16 - full.length, 1, 'til')), n, v); X.names(it);
  const givenOf = (w) => [...w].map((c, i) => (L.known.includes(c) ? -1 : i)).filter((i) => i >= 0), some = it.some((w) => givenOf(w).length);
  h += X.sec(some ? 'Sano sana hitaasti. Kirjoita puuttuvat kirjaimet.' : 'Sano sana hitaasti. Kirjoita joka ruutuun yksi kirjain.', () => X.grid(it.map((w) => X.card(X.row(X.fig(P[w].p, 54) + X.sounds([...w], givenOf(w), { h: 40, w: w.length > 5 ? 32 : 36 }), 12), H2, 61, 'padding:0 12px;')), 2, 6), { gap: 5 });
  if (z.length >= 3) {
    const s3 = X.rot(z, (v - 1) * 3).slice(0, 3), pos = X.positions(rng, 3, 3);
    h += X.sec('Lue ja ympyröi oikea kuva.', () => X.firstTogether(s3.map((x) => x[0])) + X.col(s3.map(([s, w], i) => { const cand = PICS.filter((x) => !P[x].x && x !== w && !same(x, w) && !s.toLowerCase().includes(x.slice(0, 4)) && x.length <= 7 && (x[0] === w[0] || x.slice(-1) === w.slice(-1))); const o = X.place(rng, w, X.deal(cand, 2, v, s), pos[i]); X.names([w].concat(o.opts.filter((q) => q !== w))); return X.card(X.row(X.num(i) + `<div style="width:372px;display:flex">${X.t(s, 21)}</div>` + X.pick(o.opts.map((q) => ({ html: X.fig(P[q].p, 44), text: q })), o.right, { h: 52, minW: 62, pad: 2, gap: 9, cls: 'no-pos', calc: `virkekuva:${s}` }), 10), W, 60, 'padding:0 12px;'); }).join(''), 6), { gap: 5 });
  } else h += X.sec('Kuuntele. Ympyröi sana, jonka kuulet.', () => listenRows(L, rng, v, 4, ['isi', 'asu', 'sisu', 'susi']));
  const seen = new Set(X.page().printed.join(' ').toLowerCase().split(/[^a-zäö]+/)), f = fresh(L).filter((w) => w.length > 1 && w.length < 7 && !it.includes(w)), a = f.filter((w) => !seen.has(w));
  const d = L.n === 1 ? X.rot(['su', 'as', 'sa', 'si'], v).filter((s) => s !== 'as').slice(0, 2).concat(X.rot(['susi', 'isi', 'asu', 'sisu'], v).slice(0, 2)) : X.deal(syllables(L), 1, v, 'st').concat(X.deal(a.length >= 5 ? a : f, 3, v, 'sanelu'));
  say('Sanelu', d); X.note('Sanelussa ' + (L.n === 1 ? 'kaksi ensimmäistä ovat tavuja' : 'ensimmäinen on tavu') + '. Sano kukin kahdesti, hitaasti ja sitten tavallisesti. Oppilas toistaa sen, ennen kuin kirjoittaa.');
  h += X.sec('Kuuntele ja kirjoita.', () => dictLines(d));
  return h;
}
/** the new letters share the items evenly */
function balanced(L, src, n, v) {
  const used = {}, lists = L.gr.map((g) => X.deal(src.filter((w) => w.includes(g)), 99, 1 + Math.floor((v - 1) / 5), 'b' + g)); let out = [];
  for (let c = 1; c <= ((v - 1) % 5) + 1; c++) {
    out = []; let guard = 0; while (out.length < n && guard++ < 60) for (const l of X.rot(lists, c)) { if (out.length >= n) break; const w = l.filter((x) => !out.includes(x)).sort((a, b) => (used[a] || 0) - (used[b] || 0) || X.hash(a + c + a) - X.hash(b + c + b))[0]; if (w) out.push(w); }
    out.forEach((w) => { used[w] = (used[w] || 0) + 1; });
  }
  return out;
}

const LEVEL = { 1: level1, 2: level2, 3: level3 };
const AIM = { 1: (L) => `Oppilas kuulee äänteet ${list(L.gr)} sanoissa, löytää kirjaimet muiden joukosta ja kirjoittaa ne.`, 2: (L) => `Oppilas kuulee, onko äänne sanan alussa vai myöhemmin, tunnistaa sanan ensimmäisen tavun ja lukee sanoja.`, 3: (L) => `Oppilas kirjoittaa sanan kirjain kirjaimelta ja lukee ${L.n === 1 ? 'sanoja' : 'virkkeitä'}, joissa on ${LIST(L.gr)}.` };
const HOLD = ['sssieni', 'lllintu', 'mmmuna', 'rrruusu', 'äääiti', 'vvvene', 'hhhame', 'yyyö'];
const HINT = { 1: (L) => `Venyttäkää äännettä yhdessä: ${HOLD[L.n - 1]}.`, 2: () => 'Taputtakaa sana tavuina, ennen kuin oppilas valitsee ensimmäisen tavun.', 3: () => 'Oppilas sanoo sanan, nostaa sormen joka äänteelle ja kirjoittaa vasta sitten. Pitkä äänne tarvitsee kaksi ruutua.' };
function build(n, { difficulty }, ctx) {
  const L = lesson(n);
  return X.buildPage('kirjain', { stage: L.st, short: 'kirjaimet ' + LIST(L.gr), known: L.known.join(' '), sign: true, root: { minH: 722, ring: n === 5 || n === 8 }, fn: ({ level, v }, rng) => { SEEN = new Set(L.gr.map((g) => B.AVAIN[g]).filter(Boolean)); TOOK = new Set(); return LEVEL[level](L, rng, v); }, aim: () => AIM[difficulty](L), hint: HINT[difficulty](L) }, { difficulty }, ctx, {});
}
module.exports = { build, ORDER, lesson, words, fresh, hears, parts, near, VOW, list, LIST, same, vaihe, up, writeLane, B, TV, dictLines, say, chips, take, reset: (l = []) => { SEEN = new Set(l); TOOK = new Set(); }, hearCard, spotRow, LEV, PICS };
