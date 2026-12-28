/**
 * _da-lit-1-sider-e.js: Danish 1. klasse pages on what the ear must learn (Batch da-lit-1, Daily Teaching System, 2026-12-28):
 * one sound changed (G1-882), words of two syllables (G1-170), two of the same letter between vowels (G1-806), one letter with two
 * sounds (G1-184, new) and the soft d (G1-183, new). Sounds come from da-lit-1-ord.js; no spelling rule is taught.
 */
'use strict';
const D = require('./_da-lit-1-deler.js');
const { X, P, W, T, H2, pc, rowCard, wpick, ppick, mix, arrow } = D;
const L = require('./_da-lit-1-bogstaver.js');
const Y = require('../../../data/literacy/da-lit-1-lyde.js');
const { ORD, HJERTE, osaa } = require('../../../data/literacy/da-lit-1-ord.js');
const third = (W - 16) / 3;
const parts = (w) => L.parts(w);
/** the place where two words differ first */
const at = (a, b) => { let i = 0; while (i < Math.min(a.length, b.length) && a[i] === b[i]) i++; return i; };
/** the words a child of this trin reads, that look like w; never w with an ending */
const lure = (w, trin, n, v) => L.near(w, { known: [], st: trin, n: 10 }, n + 6, v).filter((x) => !x.startsWith(w) && !w.startsWith(x)).slice(0, n);
const dictate = (d, h = 52, title = 'Lyt godt efter. Skriv de ord, du hører.') => { X.readDict('Diktat', d); return X.sec(title, () => { X.pushKey(`${X.page().sec}a`, d.join(', ')); return X.grid(d.map((w, i) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:14px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: (W - 60) / 2, h, write: w }), 6)), 2, 5); }); };
/** the sentences with a picture to choose; the wrong pictures are named with the right one */
const saetBilleder = (rng, s3, salt, v, o = {}) => { const pos = X.positions(rng, s3.length, 3); return X.sec('Læs sætningen. Sæt ring om det billede, der passer.', () => X.firstTogether(s3.map((x) => x[0])) + s3.map(([s, w], i) => { const ws = X.deal(L.PICS.filter((x) => !P[x].x && x !== w && !L.same(x, w) && !s.toLowerCase().includes(x) && x.length <= 6 && (x[0] === w[0] || x.length === w.length)), 2, v + i, salt + w); X.names([w].concat(ws)); return rowCard(i, `<div style="width:${o.w || 330}px">${X.t(s, 21)}</div>` + ppick(rng, w, ws, pos[i], { sz: 50, calc: 'saetbillede:' + s }), 68); }).join(''), { gap: 6 }); };

/* ================================================================ G1-882 one sound changed (trin 7) */
const kindText = ([a, , k, o, n]) => (k === 'v' ? `Sig ${a}. Skift lyden ${o} ud med lyden ${n}.` : k === 'l' ? `Sig ${a}. Sæt lyden ${n} til.` : `Sig ${a}. Tag lyden ${o} væk.`);
function skift({ level, v }, rng) {
  let h = ''; X.note('Eleven siger ordet, skifter kun én lyd og siger det nye ord. Brug lydene, ikke bogstavernes navne.');
  const V1 = Y.SKIFT.filter((x) => x[2] === 'v'), swap = (x) => X.row(X.t(x[3], 24, { style: `color:${T.coral}`, read: false }) + arrow + X.t(x[4], 24, { style: `color:${T.teal}`, read: false }), 8);
  if (level === 1) {
    const it = mix(rng, X.nth(Y.SKIFT1, v)), pos = X.positions(rng, it.length, 3); const W10 = X.deal(L.PICS.filter((w) => P[w].n <= 8 && !P[w].x && w.length <= 5 && !it.some((x) => x[0] === w || L.same(w, x[1]))), 10, v, 'k');
    h += X.sec('Skift én lyd. Hvilket ord bliver det? Sæt ring om billedet.', () => it.map((x, i) => { const ws = [W10[2 * i], W10[2 * i + 1]]; X.names([x[1]].concat(ws)); return rowCard(i, X.t(x[0], 28, { style: 'width:110px' }) + `<div style="width:110px;display:flex">${swap(x)}</div>` + ppick(rng, x[1], ws, pos[i], { sz: 58, calc: 'skift:' + x[0] + ':' + x[1] }), 80); }).join(''), { gap: 6 });
    const free = V1.filter((x) => !it.some((y) => y.slice(0, 2).includes(x[1]))), A = free.filter((x) => at(x[0], x[1]) === 0), M = free.filter((x) => at(x[0], x[1]) > 0), nA = 2 + (v % 2), p4 = X.unpat(rng, X.vuoro(A, nA, v, 'c1').concat(X.vuoro(M, 4 - nA, v, 'c2')), (x) => at(x[0], x[1]) === 0);
    h += X.sec('Læs ordene. Hvilken lyd er ny? Sæt ring om den i det sidste ord.', () => X.grid(p4.map((x) => { const k = at(x[0], x[1]); return X.card(X.row(X.t(x[0], 24) + arrow + X.multi([...x[1]].map((c, i) => ({ text: c, right: i === k })), { h: 40, minW: 34, fs: 24, pad: 4, gap: 4, wrap: false, justify: 'flex-start', read: false, calc: 'nylyd:' + x[0] + ':' + x[1], keyText: `${x[4]} (${x[1]})` }), 12), H2, 60, 'padding:0 14px;'); }), 2, 6));
  } else if (level === 2) {
    const it = []; for (const x of X.vuoro(V1, 9, v, 's2')) if (it.length < 5 && !it.some((y) => y[1] === x[1] || y[0] === x[0])) it.push(x); X.readAloud('Læs opgaverne højt', X.rows(it.map(kindText)));
    h += X.sec('Skift én lyd. Skriv det nye ord.', () => it.map((x, i) => rowCard(i, `<div style="width:100px">${X.t(x[0], 27)}</div>` + `<div style="width:120px;display:flex">${swap(x)}</div>` + X.sounds([...x[1]], [], { h: 42, w: 40, even: true, calc: 'skift:' + x[0] + ':' + x[1] }), 60, W, 'gap:22px')).join(''), { gap: 6 });
    const nl = 2 + (v % 3), g = X.unpat(rng, X.vuoro(Y.SKIFT.filter((x) => x[2] === 'l'), nl, v, 'l2').concat(X.vuoro(Y.SKIFT.filter((x) => x[2] === 'p'), 6 - nl, v, 'p2')), (x) => x[2] === 'l');
    h += X.sec('Er der kommet en lyd til, eller er en lyd taget væk? Sæt ring om tegnet.', () => { X.note('Plus betyder, at der er kommet en lyd til. Minus betyder, at en lyd er taget væk.'); return X.grid(g.map((x) => X.card(X.row(`<div style="width:172px;display:flex">${X.row(X.t(x[0], 23) + arrow + X.t(x[1], 23), 8)}</div>` + X.pick([{ html: '+', text: 'kommet til' }, { html: '−', text: 'taget væk' }], x[2] === 'l' ? 0 : 1, { fs: 26, h: 40, minW: 50, pad: 4, calc: 'tilvaek:' + x[0] + ':' + x[1] }), 12), H2, 58, 'padding:0 12px;')), 2, 6); });
    h += X.sec('Læs ordene, og skriv dem af.', () => X.row(X.nth(X.deal(V1.filter((x) => !it.includes(x)), 5, 1, 'w2'), v).slice(0, 2).map((w) => X.word1(w, { w: H2, h: 54 })).join(''), 10));
  } else {
    const ch = X.vuoro(Y.KAEDE, 3, v, 'k3');
    h += X.sec('Lav en ordkæde. Skift én lyd ad gangen, og skriv det nye ord.', () => ch.map((c, i) => rowCard(i, c.map((w, k) => (k ? X.col(`<span class="no-t" data-dk-box style="font-size:17px;line-height:22px;color:${T.teal}">${c[k - 1][at(c[k - 1], w)]} → ${w[at(c[k - 1], w)]}</span>` + X.open(w, X.lines(1, { w: 170, h: 50, write: w }), 'skift:' + c[k - 1] + ':' + w), 2, 'align-items:center') : `<div style="width:96px">${X.t(w, 27)}</div>`)).join(''), 92, W, 'gap:22px')).join(''), { gap: 7 });
    const nl = 1 + (v % 3), g = X.unpat(rng, X.vuoro(Y.SKIFT.filter((x) => x[2] === 'l'), nl, v, 'l3').concat(X.vuoro(Y.SKIFT.filter((x) => x[2] === 'p'), 4 - nl, v, 'p3')), (x) => x[2] === 'l'); X.readAloud('Læs opgaverne højt', X.rows(g.map(kindText)));
    h += X.sec('Lyt. Sæt en lyd til, eller tag en lyd væk. Skriv det nye ord.', () => X.grid(g.map((x, i) => X.card(X.row(X.num(i) + `<div style="width:88px">${X.t(x[0], 25)}</div>` + X.open(x[1], X.lines(1, { w: 180, h: 50, write: x[1] }), 'skift:' + x[0] + ':' + x[1]), 10), H2, 62, 'padding:0 12px;')), 2, 6));
    X.pushKey(`${X.page().sec + 1}a`, 'elevens egen kæde, for eksempel gul, jul, hul'); h += X.sec('Lav din egen ordkæde. Skift én lyd ad gangen.', () => X.row(`<div style="width:80px">${X.t(X.nth(['hat', 'by', 'sol', 'mus', 'bil'], v), 25)}</div>` + arrow + X.lines(1, { w: 240, h: 54 }) + arrow + X.lines(1, { w: 240, h: 54 }), 12));
  }
  return h;
}

/* ================================================================ G1-170 words of two syllables (trin 8) */
const TOST = ['kane', 'næse', 'pose', 'rose', 'høne', 'hane', 'måne', 'krone', 'abe', 'løve', 'vase', 'hare', 'dåse', 'due', 'pære', 'myre', 'hue'];
const cut2 = (w) => { const p = parts(w), i = p.findIndex((x, k) => k > 0 && /[aeiouyæøå]/.test(p[k - 1])); return [p.slice(0, i).join(''), p.slice(i).join('')]; };
/** a word with a bow under each of its two syllables */
const bows = (w, fs = 32) => X.row(cut2(w).map((s) => X.col(`<span style="font-size:${fs}px;line-height:${fs + 4}px">${s}</span><svg width="${s.length * fs * 0.56}" height="9" viewBox="0 0 40 9" preserveAspectRatio="none" style="display:block"><path d="M2 1 Q20 13 38 1" fill="none" stroke="${T.teal}" stroke-width="2.4" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`, 0, 'align-items:center')).join(''), 2);
const bowWord = (w, fs = 32) => (X.page().printed.push(w), `<span class="no-t" data-dk-box data-no-read="1" aria-label="${w}" style="display:inline-flex">${bows(w, fs)}</span>`);
function tostavelser({ level, v }, rng) {
  let h = ''; X.note('E sidst i ordet er svagt og høres næsten ikke. R i -er smelter sammen med det, som i taler. Klap ordet, så hører eleven begge stavelser.');
  if (level === 1) {
    const it = X.vuoro(TOST, 5, v, 't1'), pos = X.positions(rng, 5, 3);
    h += X.sec('Klap ordet, og læs det. Sæt ring om billedet.', () => it.map((w, i) => { const ws = X.deal(TOST.filter((x) => x !== w && !L.same(x, w)), 2, v + i, 'b' + w); X.names([w].concat(ws)); return rowCard(i, `<div style="width:190px;display:flex">${bowWord(w)}</div>` + ppick(rng, w, ws, pos[i], { sz: 58, gap: 20, calc: 'ordbillede:' + w }), 80, W, 'gap:26px'); }).join(''), { gap: 6 });
    const two = X.vuoro(TOST.filter((w) => !it.includes(w) && parts(w).length === 4), 4, v, 't2'); X.names(two);
    h += X.sec('Saml de to stavelser. Skriv ordet.', () => X.grid(two.map((w) => X.card(X.row(pc(w, 50) + X.t(cut2(w)[0], 23, { read: false }) + X.t('+', 20, { read: false }) + X.t(cut2(w)[1], 23, { read: false }) + X.open(w, X.lines(1, { w: 150, h: 48, write: w }), 'saml:' + w), 8), H2, 60, 'padding:0 8px;')), 2, 6));
  } else if (level === 2) {
    const it = X.vuoro(TOST.filter((w) => parts(w).length === 4 && w !== 'pære'), 6, v, 'u1'), pos = X.positions(rng, 6, 3), END = ['ne', 'se', 've', 're', 'be', 'le']; X.names(it);
    h += X.sec('Hvilken stavelse mangler? Sæt ring om den.', () => X.grid(it.map((w, i) => { const [a, b] = cut2(w), ws = X.deal(END.filter((e) => e !== b && !ORD[a + e]), 2, v + i, w); return X.card(X.row(pc(w, 56) + `<div style="width:62px;display:flex">${X.t(a + '_', 25, { read: false })}</div>` + wpick(rng, b, ws, pos[i], { fs: 21, h: 38, minW: 48, pad: 5, read: false, calc: 'stavelse:' + w }), 8), H2, 70, 'padding:0 10px;'); }), 2, 6));
    const rd = X.vuoro(['taler', 'låner', 'læser', 'maler', 'kører', 'løber', 'spiser', 'råber'], 4, v, 'u2');
    X.readAloud('Sig ordene', X.rows(rd, ' · ')); const p2 = X.positions(rng, 4, 3), VRB = ['taler', 'låner', 'læser', 'maler', 'kører', 'løber', 'spiser', 'råber', 'laver'];
    h += X.sec('Lyt. Sæt ring om det ord, du hører.', () => X.grid(rd.map((w, i) => X.card(X.row(X.num(i) + wpick(rng, w, X.deal(VRB.filter((x) => x !== w), 2, v + i, 'v' + w), p2[i], { fs: 20, h: 38, minW: 76, pad: 6, calc: 'lyt' }), 10), H2, 54, 'padding:0 12px;')), 2, 6));
    h += X.sec('Læs ordet, og skriv det flere gange.', () => X.rot(['myre', 'næse', 'kane', 'pose', 'måne'], v).slice(0, 2).map((w) => X.word1(w, { h: 54 })).join(''), { gap: 5 });
  } else {
    const n1 = 3 + (v % 2), ONE = ['sol', 'hus', 'bil', 'mus', 'gris', 'bål', 'ko', 'sko', 'by', 'tre'], it = X.unpat(rng, X.vuoro(ONE, n1, v, 'e1').map((w) => [w, 1]).concat(X.vuoro(['hane', 'taler', 'næse', 'skole', 'låner', 'fire', 'kone', 'spise', 'farve', 'store'], 8 - n1, v, 'e2').map((w) => [w, 2])), (x) => x[1] === 1);
    h += X.sec('Læs ordet, og klap det. Er der 1 eller 2 stavelser? Sæt ring om tallet.', () => X.grid(it.map(([w, n]) => X.card(X.row(`<div style="width:120px">${X.t(w, 25)}</div>` + X.pick(['1', '2'], n - 1, { fs: 20, h: 36, minW: 50, gap: 12, calc: 'stavelser:' + w }), 14), H2, 52, 'padding:0 16px;')), 2, 6));
    h += saetBilleder(rng, X.vuoro([['Her er min næse.', 'næse'], ['Han låner en krone.', 'krone'], ['Vi taler om en abe.', 'abe'], ['Der er en pære i en pose.', 'pose'], ['Sofie maler en måne.', 'måne'], ['Hun har en rose til mor.', 'rose'], ['Vi ser en løve.', 'løve'], ['Asger har en ny hue.', 'hue']], 3, v, 'e3'), 'e', v);
    h += dictate(X.vuoro(['spise', 'pose', 'næse', 'måne', 'læse', 'fine', 'skole', 'kone'], 4, v, 'e4'));
  }
  const p = X.page(), re = [...new Set(p.printed.concat(p.names.flatMap((x) => x[1])).flatMap((x) => String(x).toLowerCase().split(/[^a-zæøå]+/)).filter((w) => /^[a-zæøå]*[aeiouyæøå]re$/.test(w)))], cut = (w) => w.slice(0, -2) + '-re'; // hare, pære, myre, fire, store
  if (re.length) X.note(`I ${L.list(re)} smelter r og e sammen til én svag lyd. Klap ordet langsomt: ${cut(re[0])}.`);
  return h;
}

/* ================================================================ G1-806 two of the same letter (trin 10) */
const DOB = /([bdfgklmnprst])\1/, DOBB = ['kasse', 'klokke', 'krabbe', 'trappe', 'jakke', 'bolle', 'blomme', 'tromme', 'hammer', 'gaffel', 'vaffel', 'dukke', 'nisse', 'tæppe'];
const ENK = ['pose', 'næse', 'vase', 'rose', 'hane', 'høne', 'måne', 'krone', 'løve', 'pære', 'abe', 'hue'];
const DS = [['Sokker og sko er i en kasse.', 'kasse'], ['Vi hopper ned ad en trappe.', 'trappe'], ['Katten sover på et tæppe.', 'tæppe'], ['Otto har en ny jakke på.', 'jakke'], ['Ella spiser en bolle.', 'bolle'], ['Vi kan høre en klokke.', 'klokke'], ['Der er en krabbe på en sten.', 'krabbe'], ['Anna har en ny dukke.', 'dukke']];
function dobbelt({ level, v }, rng) {
  let h = ''; X.note('To ens konsonanter står mellem to vokaler, som i hoppe. Sidst i ordet er der kun én: kat, hat, bus. Reglen lærer klassen i 2. klasse; her læser og skriver børnene bare ordene.');
  const pool = X.vuoro(DOBB, 6, v, 'd' + level); const dob = (w) => DOB.exec(w)[0];
  if (level === 1) {
    X.names(pool);
    h += X.sec('Læs ordet. Farv de to ens bogstaver.', () => X.grid(pool.map((w) => X.card(X.col(pc(w, 84) + X.open(`${dob(w)} (${w})`, X.t(w, 34, { style: 'letter-spacing:4px;color:#8A857C' }), 'dobbelt:' + w), 6, 'align-items:center'), third, 146, 'justify-content:center;')), 3, 8));
    h += X.sec('Læs flere ord.', () => X.cream(X.vuoro(['hoppe', 'sokker', 'kasser', 'komme', 'katten', 'snakke', 'bussen', 'alle', 'takke', 'tælle'], 5, v, 'df').map((w) => X.t(w, 23)).join(''), W, 48, 'justify-content:space-around;'));
    h += X.sec('Skriv oven på ordet. Skriv det så selv.', () => pool.slice(0, 2).map((w) => X.letterLane(w, { h: 58, plain: true })).join(''), { gap: 4 });
  } else if (level === 2) {
    const n1 = 1 + (v % 2), one = X.vuoro(ENK, n1, v, 'd1'), it = X.unpat(rng, pool.slice(0, 6 - n1).concat(one), (w) => one.includes(w)), pos = X.positions(rng, 6, 3); X.names(it);
    h += X.sec('Læs ordene. Sæt ring om det ord, der passer til billedet.', () => X.grid(it.map((w, i) => X.card(((ws) => { const long = (w + ws.join('')).length > 16; return X.row(pc(w, long ? 46 : 58) + wpick(rng, w, ws, pos[i], { fs: long ? 16 : 18, h: 38, minW: 50, pad: long ? 4 : 6, gap: long ? 4 : 6, calc: 'billede:' + w }), long ? 5 : 8); })(lure(w, 10, 2, v + i)), H2, 74, 'padding:0 8px;')), 2, 7));
    const s = X.vuoro(['Jeg hopper op og ned.', 'Vi snakker i klassen.', 'Katten er i en kasse.', 'Bussen kommer nu.', 'Alle har sokker på.', 'Anna tæller til fem.', 'Otto og Ella hopper.', 'Kan du tælle alle katte?'], 2, v, 'dh');
    h += X.sec('Find de ord, der har to ens bogstaver ved siden af hinanden. Sæt ring om dem.', () => s.map((z, i) => rowCard(i, X.multi(z.replace(/[.?]/, '').split(' ').map((w) => ({ text: w, right: DOB.test(w) })), { h: 40, minW: 38, fs: 20, pad: 9, gap: 9, wrap: false, justify: 'flex-start', calc: 'dobbelte' }) + X.t(z.slice(-1), 22, { read: false }), 56)).join(''), { gap: 6 });
    h += X.sec('Læs ordet, og skriv det flere gange.', () => X.rot(['hoppe', 'sokker', 'kasse', 'bolle', 'klokke'], v).slice(0, 2).map((w) => X.word1(w, { h: 50 })).join(''), { gap: 5 });
  } else {
    const n1 = 2, one = X.vuoro(ENK, n1, v, 'd3'), it = X.unpat(rng, pool.filter((w) => w.length < 7).slice(0, 4).concat(one), (w) => one.includes(w)); X.names(it);
    h += X.sec('Skriv ordet: ét bogstav i hver rude.', () => X.grid(it.map((w) => X.card(X.row(pc(w, 58) + X.sounds([...w], [], { h: 42, w: w.length > 5 ? 34 : 39, even: true, calc: 'bogstaver:' + w }), 14), H2, 74, 'padding:0 12px;')), 2, 6)); X.note('Antallet af ruder hjælper. Tæl ruderne sammen, før eleven skriver.');
    h += saetBilleder(rng, X.vuoro(DS, 3, v, 'ds'), 'd', v, { w: 360 });
    h += X.sec('Skriv en sætning med et af ordene fra opgave 1.', () => X.lines(2, { h: 52 }), { gap: 4 });
  }
  return h;
}

/* ================================================================ G1-184 one letter, two sounds (trin 11) */
const hus = (other, s = 40) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40" style="display:block"><path d="M4 19 L20 5 L36 19" fill="none" stroke="${T.ink}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M8 18 V35 H32 V18" fill="${other ? T.coralSoft : T.tealSoft}" stroke="${T.ink}" stroke-width="2.6" stroke-linejoin="round"/>${other ? `<path d="M13 27 q3.5 -5 7 0 t7 0" fill="none" stroke="${T.coral}" stroke-width="3" stroke-linecap="round"/>` : `<path d="M13 27 H27" stroke="${T.teal}" stroke-width="3.4" stroke-linecap="round"/>`}</svg>`;
const HUS = ['siger sit navn', 'siger en anden lyd'];
const husPick = (name, calc, s = 34) => X.pick([{ html: hus(false, s), text: HUS[0] }, { html: hus(true, s), text: HUS[1] }], name ? 0 : 1, { h: s + 8, minW: s + 14, pad: 3, gap: 8, cls: 'no-pos', calc });
const farvet = (w, c, fs) => { const i = w.indexOf(c); return `<span style="font-variant-ligatures:none">${w.slice(0, i)}<span style="color:${T.coral};box-shadow:0 3px 0 ${T.coral}">${c}</span>${w.slice(i + 1)}</span>`; };
function tolyde({ level, v }, rng) {
  let h = X.row([0, 1].map((k) => X.cream(X.row(hus(k === 1, 48) + X.small('Bogstavet ' + HUS[k]), 12), H2, 62, 'justify-content:center;')).join(''), 10);
  X.note('Et vokalbogstav lyder ofte anderledes, når det er kort: i i fisk er næsten et e, o i kost er et å, e i hest er et æ, y i kys er et ø, og u i dukke er et å. Der er ingen staveregel at lære endnu. Eleven lærer at prøve den anden lyd, når et ord lyder forkert.');
  X.note('Venstre hus: Bogstavet siger sit navn. Højre hus: Bogstavet siger en anden lyd.');
  /** pictures of these letters, both houses in turn */
  const pics = (cs, n, nameN) => { const A = [], B = []; cs.forEach((c, i) => { A.push(...X.vuoro(Y.HUSE[c][0], Math.min(Y.HUSE[c][0].length, 3), v, 'n' + c).map((w) => [w, c, 1])); B.push(...X.vuoro(Y.HUSE[c][1], Math.min(Y.HUSE[c][1].length, 3), v, 'a' + c).map((w) => [w, c, 0])); void i; }); const turn = (l, k) => { const r = []; for (let j = 0; r.length < k && j < 9; j++) for (const c of X.rot(cs, v)) { const q = l.filter((x) => x[1] === c)[j]; if (q && r.length < k) r.push(q); } return r; }; return X.unpat(rng, turn(A, nameN).concat(turn(B, n - nameN)), (x) => x[2] === 1); };
  if (level === 1) {
    const EX = v % 2 ? ['is', 'fisk'] : ['sol', 'kop'], c = v % 2 ? 'i' : 'o'; X.names(EX);
    h += X.card(X.row(X.small(`Sådan: ${c} i ${EX[0]} og ${c} i ${EX[1]}`, 150) + EX.map((w, k) => X.row(pc(w, 52) + X.t(w, 24, { read: false, html: farvet(w, c) }) + hus(k === 1, 38), 8)).join(''), 34, 'width:100%;justify-content:center'), W, 66, 'padding:0 14px;');
    const it = pics(['i', 'o'], 6, 2 + (v % 3)).map((x) => (EX.includes(x[0]) ? (() => { const pool = Y.HUSE[x[1]][x[2] ? 0 : 1].filter((w) => !EX.includes(w)); return [X.nth(pool, v + 2), x[1], x[2]]; })() : x)), seen = new Set(); it.forEach((x) => { const pool = Y.HUSE[x[1]][x[2] ? 0 : 1].filter((w) => !EX.includes(w)); let k = v; while (seen.has(x[0]) || EX.includes(x[0])) x[0] = pool[k++ % pool.length]; seen.add(x[0]); }); X.names(it.map((x) => x[0]));
    h += X.sec('Sig ordet. Hvordan lyder bogstavet med streg under? Sæt ring om huset.', () => X.grid(it.map(([w, q, n]) => X.card(X.col(pc(w, 108) + X.t(w, 27, { read: false, html: farvet(w, q) }) + husPick(n, 'hus:' + w + ':' + q, 40), 7, 'align-items:center'), third, 220, 'justify-content:center;')), 3, 8));
    h += X.sec('Læs ordene.', () => X.cream(X.vuoro(['is', 'fisk', 'sol', 'kop', 'ko', 'sok', 'pil', 'ost', 'bi'], 5, v, 'l1').map((w) => X.t(w, 24)).join(''), W, 48, 'justify-content:space-around;'));
  } else if (level === 2) {
    const it = pics(['i', 'o', 'e', 'y'], 10, 4 + (v % 3)); X.names(it.map((x) => x[0]));
    h += X.sec('Sig ordet. Hvordan lyder bogstavet med streg under? Sæt ring om huset.', () => X.grid(it.map(([w, q, n]) => X.card(X.col(pc(w, 58) + X.t(w, 20, { read: false, html: farvet(w, q) }) + husPick(n, 'hus:' + w + ':' + q, 30), 3, 'align-items:center'), (W - 32) / 5, 138, 'justify-content:center;')), 5, 7));
    h += saetBilleder(rng, X.vuoro(Y.TO_P, 4, v, 'l2').filter((x, i, a) => a.findIndex((y) => y[1] === x[1]) === i), 't', v);
  } else {
    const cs = ['i', 'o', 'e', 'y', 'u'], n1 = 4 + (v % 3), all = cs.flatMap((c) => [X.vuoro(Y.TO_L[c].filter((x) => x[1]), 1, v, 'j' + c)[0], X.vuoro(Y.TO_L[c].filter((x) => !x[1]), 1, v, 'k' + c)[0]].map((x) => [x[0], c, x[1]]));
    if (n1 !== 5) { const from = n1 > 5 ? 0 : 1, k = all.findIndex((x, i) => x[2] === from && i >= (v * 2) % 6), c = all[k][1], q = Y.TO_L[c].filter((x) => x[1] === 1 - from && !all.some((y) => y[0] === x[0])); all[k] = [X.nth(q, v)[0], c, 1 - from]; }
    const it = X.unpat(rng, all, (x) => x[2] === 1);
    h += X.sec('Læs ordet. Hvordan lyder bogstavet med streg under? Sæt ring om huset.', () => X.firstTogether(it.map((x) => x[0])) + X.grid(it.map(([w, q, n]) => X.card(X.row(`<div style="width:140px">${X.t(w, 25, { read: false, html: farvet(w, q) })}</div>` + husPick(n, 'hus:' + w + ':' + q, 34), 14), H2, 54, 'padding:0 18px;')), 2, 6));
    const s3 = X.vuoro(Y.TO_S, 3, v, 'l3');
    h += X.sec('Læs højt. I ét ord har vokalen en anden lyd end sit navn. Sæt ring om ordet.', () => s3.map(([s], i) => rowCard(i, X.multi(s.replace('.', '').split(' ').map((w) => ({ text: w, right: w === s3[i][1] })), { h: 38, minW: 40, fs: 21, pad: 9, gap: 9, wrap: false, justify: 'flex-start', calc: 'andenlyd' }) + X.t('.', 22, { read: false }), 52)).join(''), { gap: 6 });
    X.note('I opgave 2 læser eleven først ordet med bogstavets navn. Når det lyder forkert, prøver den den anden lyd: fisk, ikke fiisk.');
  }
  return h;
}

/* ================================================================ G1-183 the soft d (trin 12) */
/** hard d: a closed ring; soft d: a wave */
const dTegn = (soft, s = 34) => `<svg width="${s * 1.3}" height="${s}" viewBox="0 0 44 34" style="display:block">${soft ? `<path d="M5 19 q8.5 -14 17 0 t17 0" fill="none" stroke="${T.teal}" stroke-width="4.4" stroke-linecap="round"/>` : `<rect x="11" y="6" width="22" height="22" rx="3" fill="${T.coral}"/>`}</svg>`;
const DT = ['hårdt d', 'blødt d'];
const dPick = (soft, calc, s = 30) => X.pick([{ html: dTegn(false, s), text: DT[0] }, { html: dTegn(true, s), text: DT[1] }], soft ? 1 : 0, { h: s + 8, minW: s * 1.3 + 14, pad: 3, gap: 8, cls: 'no-pos', calc });
const dOrd = (w, fs) => X.t(w, fs, { read: false, html: w.replace(/d/, `<span style="color:transparent;-webkit-text-stroke:1.4px ${T.ink}">d</span>`) });
function bloedtd({ level, v }, rng) {
  let h = X.row([0, 1].map((k) => X.cream(X.row(dTegn(k === 1, 38) + X.small(k ? 'blødt d som i mad' : 'hårdt d som i dør'), 14), H2, 56, 'justify-content:center;')).join(''), 10);
  X.note('D først i ordet er hårdt: Tungen lukker bag fortænderne. Efter en vokal er d blødt: Tungespidsen ligger bag tænderne forneden, og luften løber blødt over tungen. Sæt en finger på underlæben, og mærk forskellen.');
  X.note('Mange børn skriver l eller ingenting for det bløde d (mal for mad). Det er et godt tegn: De lytter. Børn med et andet sprog hjemme har brug for at se munden, når du siger lyden.');
  if (level === 1) {
    const nH = 3 + (v % 3), it = X.unpat(rng, X.vuoro(Y.HAARD, nH, v, 'h1').map((w) => [w, false]).concat(X.vuoro(Y.BLOED, 8 - nH, v, 'b1').map((w) => [w, true])), (x) => !x[1]); X.names(it.map((x) => x[0]));
    h += X.sec('Sig ordet. Er d hårdt eller blødt? Sæt ring om tegnet, og farv d i ordet.', () => X.grid(it.map(([w, s]) => X.card(X.col(pc(w, 74) + dOrd(w, 26) + dPick(s, 'd:' + w), 4, 'align-items:center'), (W - 24) / 4, 160, 'justify-content:center;')), 4, 8)); X.note('Eleven farver d i samme farve som tegnet: Så ser I begge slags d i ordene.');
    const rd = X.vuoro(['mad', 'rød', 'bad', 'glad', 'sød', 'fod', 'båd'].filter((w) => !it.some((x) => x[0] === w)), 2, v, 'r1').concat(X.vuoro(['dyr', 'du', 'dåse', 'dør', 'dans'].filter((w) => osaa(w, 12) && !it.some((x) => x[0] === w)), 2, v, 'r2'));
    h += X.sec('Læs ordene. Sæt streg under dem, der har blødt d.', () => X.card(X.row(mix(rng, rd).map((w) => X.open(/d$/.test(w) ? w + ': blødt d' : w + ': hårdt d', X.t(w, 27), 'dstreg:' + w)).join(''), 60, 'width:100%;justify-content:center'), W, 58));
  } else if (level === 2) {
    const nH = 2 + (v % 2), it = X.unpat(rng, X.vuoro(['du', 'dyr', 'dame', 'dør', 'danse', 'dåse', 'dag'], nH, v, 'h2').map((w) => [w, false]).concat(X.vuoro(['gade', 'side', 'bade', 'rede', 'pude', 'mad', 'rød', 'glad', 'sød'], 6 - nH, v, 'b2').map((w) => [w, true])), (x) => !x[1]);
    h += X.sec('Læs ordet. Er d hårdt eller blødt? Sæt ring om tegnet.', () => X.firstTogether(it.map((x) => x[0])) + X.grid(it.map(([w, s]) => X.card(X.row(`<div style="width:130px">${X.t(w, 26)}</div>` + dPick(s, 'd:' + w, 28), 14), H2, 44, 'padding:0 18px;')), 2, 5));
    const six = X.vuoro(['brød', 'båd', 'blad', 'fod', 'pude', 'rede', 'grød', 'dør', 'due', 'ged'], 6, v, 'f2'); X.names(six);
    h += X.sec('D er blevet væk. Skriv d på den rigtige plads, og læs ordet.', () => X.grid(six.map((w) => { const c = parts(w), k = c.indexOf('d'); return X.card(X.row(pc(w, 48) + X.sounds(c, c.map((_, i) => i).filter((i) => i !== k), { h: 38, w: 38, even: true, calc: 'dplads:' + w, keyText: w }), 12), H2, 54, 'padding:0 12px;'); }), 2, 6));
    h += saetBilleder(rng, X.vuoro(Y.D_S, 2, v, 's2'), 'q', v);
  } else {
    X.note('T sidst i huset, taget og træet siges også som et blødt d. Vi skriver t.');
    h += X.cream(X.row(X.small('Her siger t den bløde lyd:') + ['huset', 'taget', 'træet'].map((w) => X.t(w, 23, { read: false, html: w.slice(0, -1) + `<span style="color:${T.teal}">t</span>` })).join(''), 26), W, 44, 'justify-content:center;');
    const s3 = mix(rng, X.vuoro(Y.D_ET, 2, v, 'e3').concat(X.vuoro(Y.D_ET2, 2, v, 'e4')));
    h += X.sec('Læs. Sæt ring om de ord, hvor du hører et blødt d.', () => X.firstTogether(s3) + s3.map((s, i) => rowCard(i, X.multi(s.replace('.', '').split(' ').map((w) => ({ text: w, right: bloed(w) })), { h: 38, minW: 36, fs: 20, pad: 9, gap: 9, wrap: false, justify: 'flex-start', calc: 'bloedt' }) + X.t('.', 22, { read: false }), 58)).join(''), { gap: 6 });
    h += dictate(X.vuoro(Y.D_DIK, 6, v, 'd3'), 58);
    h += X.sec('Skriv en sætning med et ord fra opgave 2.', () => X.lines(1, { h: 58 }));
  }
  return h;
}
/** a soft d in the word: written d after a vowel, or the t of -et; both from the sound row */
const bloed = (q) => { const w = q.replace(/[^A-Za-zÆØÅæøå]/g, ''); if (/^(med|ved|ned|hvad)$/i.test(w)) return true; if (HJERTE[w.toLowerCase()]) return false; const o = ORD[w.toLowerCase()]; if (!o) throw new Error('no sound row for ' + w); return /:ð/.test(o[0]); };

/* ================================================================ the table */
const PAGES = {
  'G1-882': { fn: skift, mode: 'skift', short: 'skift én lyd', stage: 7, aim: 'Eleven skifter, tilføjer eller fjerner én lyd og læser det nye ord.', hint: 'Prøv først med bogstavkort: Kun ét kort bliver skiftet ud, de andre ligger stille.' },
  'G1-170': { fn: tostavelser, mode: 'tostavelser', short: 'ord på to stavelser', stage: 8, aim: 'Eleven læser ord på to stavelser med et svagt e til sidst og skriver dem.', hint: 'Lad eleven klappe ordet og lægge en finger under hver stavelse, mens det læses.' },
  'G1-806': { fn: dobbelt, mode: 'dobbelt', short: 'to ens bogstaver', stage: 10, aim: 'Eleven læser og skriver ord med to ens bogstaver midt i ordet.', hint: 'Læs ordet i to dele: kas-se, klok-ke. Så ser eleven, at der står et bogstav i hver del.' },
  'G1-184': { fn: tolyde, mode: 'tolyde', short: 'ét bogstav, to lyde', stage: 11, aim: 'Eleven hører, om vokalbogstavet siger sit navn eller en anden lyd, og læser ordene.', hint: 'Sig ordet begge veje: iis og is, fiisk og fisk. Så hører eleven, hvilken lyd der passer.' },
  'G1-183': { fn: bloedtd, mode: 'bloedtd', short: 'det bløde d', stage: 12, aim: 'Eleven hører, om d er hårdt eller blødt, og læser og skriver ord med blødt d.', hint: 'Sig dør og mad langsomt, mens eleverne ser på din mund og bagefter i et spejl.' },
};
const build = D.builder(PAGES);
module.exports = { PAGES, build, TOST, DOBB, ENK, DOB, cut2, bloed, at };
