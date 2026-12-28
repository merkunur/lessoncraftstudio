/**
 * _da-lit-2-sider-i.js: Danish catalogue pages of six workshop types for 2. klasse: a sentence or not (G1-501), sentence halves (G1-502), read and
 * answer (G1-504), true or not true (G1-505), en or et (G1-522), en stor / et stort (G2-486). A maker page (ctx.overrides, ctx.slotsOut) stays the
 * page of the type. Batch da-lit-2, 2026-12-28. Texts: data/literacy/da-lit-2-hjem.js.
 */
'use strict';
const D = require('./_da-lit-2-deler.js');
const { X, W, T, esc, H2, pc, third, step, tekst, kolonner, rowCard, wpick, mix } = D;
const B = require('../../../data/literacy/da-lit-2-hjem.js');
const TEAL = `color:${T.teal}`;
const JA = (v) => [3, 1, 1, 3, 1][(v - 1) % 5];
const start = (s, h = 52) => D.start(s, { h });
const rad = (i, s, opts, right, calc, o = {}) => rowCard(i, (o.pic ? pc(o.pic, 50) : '') + `<div style="margin-right:auto">${X.t(s, o.fs || 18, o.t || {})}</div>` + X.pick(opts, right, { fs: 17, h: 34, minW: 60, pad: 9, gap: 8, calc: calc + ':' + s, ...o.p }), o.h || 50);
const lin = (s, calc, w = W) => X.open(s, X.lines(1, { w, h: 53, write: s }), calc);

/* ================================================================ G1-501 */
function saetning({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const n = [3, 2, 4, 3, 2][(v - 1) % 5], A = step(B.HEL, v, 4, 3, 'h').slice(0, n), F = step(B.UDENGOER.concat(B.UDENHVEM, B.ANDET), v, 4, 4, 'f').slice(0, 6 - n);
    h += X.sec('En sætning fortæller, hvem der gør noget, og hvad de gør.', () => X.row([['Hesten drikker vand.', 'en sætning'], ['Den gamle hest.', 'ikke en sætning']].map(([a, b]) => X.cream(X.col(X.t(a, 20) + X.small(b, null, TEAL), 0, 'align-items:center'), H2, 62, 'justify-content:center;')).join(''), 10));
    h += X.sec('Er det en hel sætning? Sæt ring om ja eller nej.', () => X.unpat(rng, A.map((s) => [s, 1]).concat(F.map((s) => [s, 0])), (x) => !!x[1]).map(([s, ok], i) => rowCard(i, `<div style="margin-right:auto">${X.t(s, 19)}</div>` + D.jaNej(ok, { calc: 'hel:' + s }), 48)).join(''), { gap: 5 });
    h += X.sec('Skriv en hel sætning om billedet.', () => X.row(pc(X.nth(['kanin', 'båd', 'måge', 'cykel', 'frø'], v), 80) + X.lines(1, { w: W - 94, h: 60 }), 12));
  } else if (level === 2) {
    const k = JA(v), G = step(B.UDENGOER, v, 3, 3, 'g'), H = step(B.UDENHVEM, v, 3, 3, 'v'), L = X.unpat(rng, G.slice(0, k).map((s) => [s, 1]).concat(H.slice(0, 4 - k).map((s) => [s, 0])), (x) => !!x[1]);
    h += X.sec('Her mangler noget. Er det hvem, eller hvad de gør? Sæt ring.', () => L.map(([s, g], i) => rad(i, s, ['hvem', 'hvad de gør'], g ? 1 : 0, 'mangler', { h: 52, fs: 19 })).join(''), { gap: 6 });
    h += X.sec('Gør tre af dem til hele sætninger. Skriv.', () => X.lines(3, { h: 54 }));
    h += X.sec('Læs dine sætninger for en ven. Fortæller de det hele?', () => D.sjekk(['stort bogstav', 'hvem', 'gør noget', 'punktum'], 48));
  } else {
    h += X.sec('Her står to sætninger uden punktum imellem. Skriv dem rigtigt.', () => step(B.TO, v, 2, 3, 't').map(([a, b], i) => X.card(X.col(X.row(X.num(i) + X.t(a, 20), 10) + lin(b, 'to:' + a, W - 30), 2), W, 104, 'padding:0 14px;')).join(''), { gap: 6 });
    h += X.sec('Hvad mangler? Skriv det, så det bliver en hel sætning.', () => [X.nth(B.UDENGOER, v + 5), X.nth(B.UDENHVEM, v + 5)].map((s) => X.t(s, 19) + X.lines(1, { h: 53 })).join(''), { gap: 2 });
    h += X.sec('Skriv to sætninger om din morgen. Husk punktum.', () => X.lines(2, { h: 54 }));
  }
  X.note('Lad eleven læse ordene højt og spørge: Hvem handler det om? Hvad sker der? Er der svar på begge spørgsmål, er det en sætning. Alle ordgrupper har stort bogstav og punktum, så tegnene ikke røber svaret.');
  return h;
}

/* ================================================================ G1-502 */
const saml = (rng, L, calc, o = {}) => { const n = L.length; let ix; for (let k = 0; k < 80; k++) { ix = mix(rng, L.map((_, i) => i)); if (ix.filter((x, i) => x === i).length <= 1 && ix[0] !== 0 && ix.some((x, i) => x !== n - 1 - i) && ix.some((x, i) => x !== (i + 1) % n)) break; } const w1 = o.w1 || 250;
  return X.row(X.col(L.map((x, i) => X.card(X.row(X.t(String(i + 1), 19, { read: false, style: TEAL }) + X.p(x[0], w1 - 48, 18.5, { lh: 23 }), 9), w1, o.h || 68, 'padding:0 10px;')).join(''), 7) + X.col(ix.map((k) => X.card(X.row(X.ans(k + 1, { w: 40, h: 36, calc: `${calc}:${L[k][1]}` }) + X.p(L[k][1], W - w1 - (L[k][2] ? 146 : 86), 18.5, { lh: 23 }) + (L[k][2] ? pc(L[k][2], 52) : ''), 10), W - w1 - 10, o.h || 68, 'padding:0 10px;')).join(''), 7), 10); };
function halve({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const L = X.nth(B.HALV, v);
    h += X.sec('Hvilken slutning passer? Skriv tallet foran den.', () => saml(rng, L, 'halv'));
    h += X.sec('Skriv to af sætningerne.', () => X.lines(2, { h: 56 }));
    h += X.sec('Tegn din egen sætning, og skriv den.', () => X.row(D.felt('', 220, 96) + X.lines(1, { w: W - 232, h: 60 }), 12));
  } else if (level === 2) {
    const L = X.nth(B.NAAR, v);
    h += X.sec('Hvilken slutning passer? Skriv tallet foran den.', () => saml(rng, L, 'halv', { w1: 270, h: 62 }));
    h += X.sec('Skriv den af sætningerne, du bedst kan lide. Husk komma.', () => X.lines(2, { h: 54 }));
    h += X.sec('Find på en ny slutning.', () => [X.nth(B.NAAR, v + 2)[0][0], X.nth(B.NAAR, v + 3)[1][0]].map((s) => start(s) + X.lines(1, { h: 52 })).join(''), { gap: 2 });
  } else {
    h += X.sec('Hvilken slutning giver mening? Sæt ring om den.', () => { const L = step(B.VAELG, v, 3, 3, 'v'), pos = X.positions(rng, 3, 2); return L.map(([s, r, x], i) => X.card(X.col(X.row(X.num(i) + X.t(s, 19), 10) + `<div style="padding-left:28px">${wpick(rng, r, [x], pos[i], { fs: 18, h: 35, minW: 150, gap: 12, calc: 'mening:' + s })}</div>`, 4), W, 80, 'padding:0 12px;')).join(''); }, { gap: 6 });
    h += X.sec('Skriv slutningen selv.', () => step(B.START, v, 2, 2, 's').map((s) => start(s) + X.lines(1, { h: 52 })).join(''), { gap: 2 });
    h += X.sec('Skriv en begyndelse, der passer til: »… så vi grinede.«', () => X.lines(1, { h: 54 }));
  }
  X.note(level === 1 ? 'Billederne viser slutningerne. Læs hele sætningen højt, når den er samlet: Giver den mening? Sætningerne kan godt være rigtigt bygget og alligevel lyde skøre, og det må I gerne grine ad.' : 'En ledsætning med når, hvis, da eller fordi kan ikke stå alene. Når den står først, kommer der komma, og udsagnsordet i den næste del står før den, der gør noget: Når det regner, tager jeg støvler på.');
  return h;
}

/* ================================================================ G1-504 */
function laes({ level, v }, rng) {
  const F = X.nth(B.LAES, v + (level - 1) * 2); let h = X.sec('Læs teksten.', () => tekst(F.s, { t: F.t, p: F.p, sz: level === 3 ? 62 : 78, fs: 17.5, lh: level === 2 ? 25 : 23 }));
  const skr = (L) => L.map(([s, a], i) => X.row(X.num(i) + `<div style="width:262px">${X.p(s, 262, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 312, h: level === 3 ? 46 : 53, write: a }), 'svar:' + s), 10)).join('');
  if (level === 1) {
    h += X.sec('Svar på spørgsmålene. Sæt ring om svaret.', () => D.spm(rng, F.a, { calc: 'spm' }));
    h += X.sec('Tegn det sted, du bedst kan lide i teksten.', () => X.draw('', 88), { grow: true });
  } else if (level === 2) {
    h += X.sec('Find svaret i teksten. Skriv det kort.', () => skr(F.b), { gap: 2 });
    h += X.sec('Sæt streg under det sted i teksten, der gav dig det sidste svar.', () => X.small('Vis stedet til en ven. Er I enige?'));
  } else {
    h += X.sec('Find svaret i teksten. Skriv det kort.', () => skr([F.b[(v - 1) % 2], F.b[2 + ((v - 1) % 2)]]), { gap: 2 });
    h += X.sec(`${F.c[0]} Skriv en hel sætning.`, () => lin(F.c[1], 'taenk:' + F.t), { gap: 2 });
    h += X.sec('Hvad sker der bagefter? Skriv.', () => X.lines(1, { h: 50 }));
    h += X.sec('Skriv et spørgsmål til teksten. Stil det til en ven.', () => X.lines(1, { h: 50 }));
  }
  if (level === 3) X.note('Svaret i opgave 3 står ikke direkte i teksten; det skal eleven tænke sig til.');
  X.note('Lad eleven læse teksten to gange, før spørgsmålene bliver læst. Et kort svar er fint, når spørgsmålet kan besvares med et par ord. Bed eleven pege på det sted, der viser svaret.');
  return h;
}

/* ================================================================ G1-505 */
function passer({ level, v }, rng) {
  const F = X.nth(B.PASSER, v + (level - 1) * 2); let h = '';
  h += X.sec('Læs teksten.', () => X.cream(X.row(X.col(`<span class="no-t" data-dk-box data-no-title="1" style="font-size:21px;line-height:28px;${TEAL}">${esc(F.t)}</span>` + F.s.map((s, i) => X.row(`<span class="no-t" data-dk-box data-no-line="${i + 1}" style="font-size:17px;line-height:27px;width:18px;${TEAL}">${i + 1}</span>` + X.t(s, 18.5, { style: 'line-height:27px' }), 8)).join(''), 0) + pc(F.p, 84), 14, 'width:100%;justify-content:space-between'), W, level === 2 ? 238 : 222, 'padding:0 18px;', ' data-no-text="1"'));
  const jas = X.rot(F.ja, v % 3), nej = X.rot(F.nej, (v + 1) % 3);
  if (level === 1) {
    const k = [2, 1, 2, 1, 2][(v - 1) % 5], L = X.unpat(rng, jas.slice(0, k).map((x) => [x[0], 1]).concat(nej.slice(0, 3 - k).map((x) => [x[0], 0])), (x) => !!x[1]);
    h += X.sec('Er det rigtigt eller forkert? Sæt ring om det.', () => L.map(([s, ok], i) => rad(i, s, ['rigtigt', 'forkert'], ok ? 0 : 1, 'rf', { h: 52, fs: 19 })).join(''), { gap: 6 });
    h += X.sec('Skriv noget, der er rigtigt.', () => X.lines(1, { h: 56 }));
    h += X.sec('Tegn noget, der passer til teksten.', () => X.draw('', 90), { grow: true });
  } else if (level === 2) {
    const k = JA(v), L = X.unpat(rng, jas.slice(0, k).map((x) => [...x, 1]).concat(nej.slice(0, 4 - k).map((x) => [...x, 0])), (x) => !!x[2]);
    h += X.sec('Rigtigt eller forkert? Skriv også nummeret på den linje, der viser det.', () => L.map(([s, n, ok], i) => rowCard(i, `<div style="margin-right:auto">${X.t(s, 18)}</div>` + X.pick(['rigtigt', 'forkert'], ok ? 0 : 1, { fs: 17, h: 34, minW: 62, pad: 9, gap: 8, calc: 'rf:' + s }) + X.small('linje') + X.ans(n, { w: 40, h: 36, calc: 'linje:' + s }), 52)).join(''), { gap: 5 });
    h += X.sec('Vælg en af de forkerte. Skriv den, så den bliver rigtig.', () => X.lines(1, { h: 56 }));
  } else {
    const k = [1, 2, 1, 1, 2][(v - 1) % 5], L = X.unpat(rng, jas.slice(0, k).map((x) => [x[0], 0]).concat(nej.slice(0, 1).map((x) => [x[0], 1]), F.ikke.slice(0, 3 - k).map((s) => [s, 2])), (x) => x[1] === 2);
    h += X.sec('Hvad fortæller teksten? Sæt ring om svaret.', () => L.map(([s, r], i) => rad(i, s, ['rigtigt', 'forkert', 'står der ikke'], r, 'rfi', { h: 47, p: { fs: 16, pad: 7, gap: 6, minW: 56 } })).join(''), { gap: 6 });
    h += X.sec('Skriv noget, man ikke får at vide i teksten.', () => X.lines(1, { h: 52 }));
    h += X.sec('Skriv en sætning, der er forkert. Kan din ven finde fejlen?', () => X.lines(1, { h: 52 }));
  }
  X.note('Svaret skal komme fra teksten og ikke fra det, eleven selv ved eller tror. Bed eleven lægge fingeren på linjen, før ringen bliver sat.' + (level === 3 ? ' »Står der ikke« betyder, at teksten hverken siger ja eller nej.' : ''));
  return h;
}

/* ================================================================ G1-522 */
function enet({ level, v }, rng) {
  const N = B.NAVNEORD, af = (g) => N.filter((x) => x[1] === g); let h = '';
  if (level === 1) {
    const k = [3, 4, 2, 3, 4][(v - 1) % 5], L = X.unpat(rng, step(af('en'), v, 4, 4, 'a').slice(0, k).concat(step(af('et'), v, 4, 4, 'b').slice(0, 6 - k)), (x) => x[1] === 'en'), R = step(N.filter((x) => !L.includes(x)), v, 3, 3, 'r');
    h += X.sec('En eller et? Sig det højt, og sæt ring.', () => X.grid(L.map(([w, g], i) => { X.names([w]); return X.card(X.row(X.num(i) + pc(w, 58) + X.pick(['en', 'et'], g === 'en' ? 0 : 1, { fs: 19, h: 36, minW: 44, gap: 7, calc: 'enet:' + w }) + X.t(w, 19), 8), H2, 80, 'padding:0 10px;'); }), 2, 8));
    h += X.sec('Hvor mange er der? Skriv to og ordet i flertal.', () => X.row(R.map(([w, , f]) => { X.names([w]); return X.card(X.col(X.row(pc(w, 50) + pc(w, 50), 6) + X.open('to ' + f, X.lines(1, { w: third - 22, h: 54, write: 'to ' + f }), 'flertal:' + w), 3, 'align-items:center'), third, 126, 'justify-content:center;'); }).join(''), 8));
    h += X.sec('Skriv en sætning med et af ordene.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    const L = mix(rng, step(af('en'), v, 3, 3, 'a2').slice(0, 2 + (v % 2)).concat(step(af('et'), v, 3, 3, 'b2').slice(0, 3 - (v % 2))));
    h += X.sec('Skriv en eller et og ordet. Skriv det så i flertal.', () => X.row(`<div style="width:104px"></div>` + X.t('ental', 18, { style: TEAL }) + `<div style="width:200px"></div>` + X.t('flertal', 18, { style: TEAL }), 8) + L.map(([w, g, f], i) => { X.names([w]); return X.row(X.num(i) + pc(w, 54) + X.open(`${g} ${w}`, X.lines(1, { w: 240, h: 56, write: `${g} ${w}` }), 'ental:' + w) + X.t('to', 19) + X.open(f, X.lines(1, { w: W - 400, h: 56, write: f }), 'flertal:' + w), 10); }).join(''), { gap: 3 });
    h += X.sec('Find to ting i klassen: en med en og en med et.', () => X.row([0, 1].map(() => X.lines(1, { w: H2, h: 54 })).join(''), 10));
    h += X.sec('Skriv en sætning med to ord i flertal.', () => X.lines(2, { h: 54 }));
  } else {
    const k = [2, 3, 1, 2, 3][(v - 1) % 5], L = X.unpat(rng, step(B.ENET.filter((x) => x[1] === 'en'), v, 3, 3, 'c').slice(0, k === 1 ? 1 : k).concat(step(B.ENET.filter((x) => x[1] === 'et'), v, 3, 3, 'd').slice(0, 4 - k)), (x) => x[1] === 'en');
    h += X.sec('Hvad mangler? Sæt ring om en eller et.', () => L.map(([s, g], i) => rad(i, s.replace('_', '___'), ['en', 'et'], g === 'en' ? 0 : 1, 'enet', { h: 48, fs: 19, p: { minW: 46, fs: 18 } })).join(''), { gap: 5 });
    h += X.sec('Kun én af dem: Skriv en eller et og ordet i ental.', () => X.grid(step(N.filter((x) => x[0] !== x[2]), v, 4, 5, 'e').map(([w, g, f]) => X.row(`<div style="width:104px">${X.t('to ' + f, 19)}</div>` + D.arrow + X.open(`${g} ${w}`, X.lines(1, { w: H2 - 154, h: 54, write: `${g} ${w}` }), 'ental:' + f), 8)), 2, 5));
    h += X.sec('Skriv en sætning med et ord med en og et ord med et.', () => X.lines(1, { h: 54 }));
    h += X.sec('Find et ord, der er ens i ental og flertal. Skriv det.', () => X.lines(1, { h: 54 })); X.pushKey(`${X.page().sec}a`, 'for eksempel: et får, to får');
  }
  X.note('Der er ingen sikker regel for en og et; man lærer det sammen med ordet. Sig altid ordet med en eller et foran, og hør, hvad der lyder rigtigt. Elever, der er ved at lære dansk, har brug for at høre det mange gange. Ordene er delt i to grupper, fælleskøn (en) og intetkøn (et); de navne er til læreren. I nogle dialekter bruger man en og et på en anden måde.');
  return h;
}

/* ================================================================ G2-486 */
function form({ level, v }, rng) {
  let h = ''; const F = B.FORM;
  if (level === 1) {
    const k = [2, 3, 2, 3, 2][(v - 1) % 5], L = X.unpat(rng, step(B.SER.filter((x) => x[1] === 'en'), v, 3, 3, 'a').slice(0, k).concat(step(B.SER.filter((x) => x[1] === 'et'), v, 3, 3, 'b').slice(0, 5 - k)), (x) => x[1] === 'en');
    h += X.sec('Når det hedder et, får ordet et t.', () => X.row([['en gul bil', ''], ['et gult flag', 'gult']].map(([s, m]) => X.cream(X.t(s, 22, { html: m ? esc(s).replace('gult', 'gul' + D.merk('t')) : esc(s) }), H2, 48, 'justify-content:center;')).join(''), 10));
    h += X.sec('Hvad passer? Sæt ring om det.', () => L.map(([w, g, a], i) => { X.names([w]); return rowCard(i, pc(w, 56) + `<div style="margin-right:auto">${X.t(`${g} ____ ${w}`, 20)}</div>` + X.pick([F[a][0], F[a][1]], g === 'en' ? 0 : 1, { fs: 19, h: 36, minW: 70, gap: 8, read: false, calc: `form:${g} ${w}` }), 68); }).join(''), { gap: 6 });
    h += X.sec('Skriv en stor eller et stort foran.', () => X.row(step([['kasse', 'en stor kasse'], ['skib', 'et stort skib'], ['bjørn', 'en stor bjørn'], ['bjerg', 'et stort bjerg']], v, 2, 1, 's').map(([w, s]) => X.col(X.t(w, 19) + X.open(s, X.lines(1, { w: H2, h: 54, write: s }), 'stor:' + w), 1)).join(''), 10));
  } else if (level === 2) {
    const L = step(B.SKRIV, v, 5, 3, 'c');
    h += X.sec('Skriv ordet i den rigtige form.', () => L.map(([s, a, n], i) => { const [x, y] = s.split('_'); return rowCard(i, X.row(X.t(x.trim(), 18.5) + X.t(`(${a})`, 18.5, { read: false, style: TEAL }) + X.open(F[a][n], X.lines(1, { w: 150, h: 50, write: F[a][n] }), 'skriv:' + s) + X.t(y.trim(), 18.5), 8), 58); }).join(''), { gap: 5 });
    h += X.sec('Hvad sker der med lille? Læs, og skriv en sætning.', () => X.cream(X.t('en lille bil – et lille hus', 20), W, 40, 'justify-content:center;') + X.lines(1, { h: 54 }), { gap: 4 });
    h += X.sec('Beskriv en ting på dit bord med to tillægsord.', () => X.lines(1, { h: 54 }));
  } else {
    const L = step(B.FLERTAL, v, 4, 3, 'd'), pos = X.positions(rng, 4, 3);
    h += X.sec('Hvad passer? Sæt ring om ordet.', () => L.map(([s, a, n], i) => rowCard(i, `<div style="margin-right:auto">${X.t(s.replace('_', '____'), 18.5)}</div>` + wpick(rng, F[a][n], F[a].filter((_, j) => j !== n), pos[i], { fs: 18, h: 35, minW: 58, pad: 8, gap: 7, read: false, calc: 'boej:' + s }), 50)).join(''), { gap: 5 });
    h += X.sec('Ét ord har en forkert form. Skriv det rigtigt.', () => step(B.FEJL, v, 3, 3, 'e').map(([s, bad, good], i) => rowCard(i, `<div style="margin-right:auto">${X.t(s, 18.5, { read: false, html: esc(s).replace(new RegExp(`(^| )${bad}( )`), `$1<span style="text-decoration:underline wavy #D9694F 2px;text-underline-offset:5px">${bad}</span>$2`) })}</div>` + X.open(good, X.lines(1, { w: 170, h: 50, write: good }), 'ret:' + s), 58)).join(''), { gap: 5 });
    h += X.sec('Skriv en sætning med røde, en med rødt og en med rød.', () => X.lines(3, { h: 53 }));
  }
  X.note('Tillægsordet retter sig efter navneordet: en stor bil, et stort hus, to store huse. Nogle ord driller: et blåt hus, et nyt hus, men et lille hus, og i flertal bliver lille til små. Eleven kan sige ordene højt og høre, hvad der passer.');
  return h;
}

const PAGES = {
  'G1-501': { fn: saetning, mode: 'saetning-eller-ej', short: 'sætning eller ej', stage: 16, l: ['Er det en hel sætning? Vælg ja eller nej.', 'Find ud af, hvad der mangler i sætningen.', 'Del, og gør færdig, så det bliver hele sætninger.'], full: 'Eleven finder ud af, om nogle ord er en hel sætning, siger, hvad der mangler, og skriver en sætning med stort bogstav og punktum.', kort: 'Kende en hel sætning og skrive den færdig.', aim: 'Eleven kan høre og se, om nogle ord er en hel sætning, og gøre en halv sætning færdig.', hint: 'Sig en halv sætning, og lad klassen råbe det, der mangler.' },
  'G1-502': { fn: halve, mode: 'saetningshalvdele', short: 'sætningshalvdele', stage: 16, l: ['Find den slutning, der passer til begyndelsen.', 'Find slutningen til hver begyndelse.', 'Vælg en slutning, og skriv selv slutninger.'], full: 'Eleven sætter begyndelsen og slutningen af en sætning sammen, så den giver mening, og skriver selv slutninger til nye begyndelser.', kort: 'Sætte to halve sætninger sammen, så de giver mening.', aim: 'Eleven sætter begyndelse og slutning sammen til en sætning, der giver mening.', hint: 'Klip egne sætninger midt over, og byt halvdele med en ven.' },
  'G1-504': { fn: laes, navn: 'Læseforståelse: korte historier med spørgsmål', mode: 'laes-og-svar', short: 'læs og svar', stage: 16, l: ['Læs historien, og vælg det rigtige svar.', 'Læs historien, og skriv korte svar.', 'Læs historien, svar, og tænk videre.'], full: 'Eleven læser en kort historie i små afsnit, finder svar på spørgsmål i teksten og tænker sig til det, der ikke står direkte.', kort: 'Læse en kort historie og finde svar i den.', aim: 'Eleven finder svar i en kort historie og kan vise, hvor svaret står.', hint: 'Lad to elever læse på skift og stille hinanden spørgsmålene.' },
  'G1-505': { fn: passer, mode: 'rigtigt-eller-forkert', short: 'rigtigt eller forkert', stage: 16, l: ['Læs, og find ud af, om sætningen er rigtig.', 'Rigtigt eller forkert? Find beviset i teksten.', 'Rigtigt, forkert, eller står det der ikke?'], full: 'Eleven læser en kort historie, afgør, om sætninger om den er rigtige eller forkerte, og viser den linje i teksten, der er beviset.', kort: 'Tjekke i teksten, om noget er rigtigt eller forkert.', aim: 'Eleven tjekker en påstand i teksten og viser, hvor beviset står.', hint: 'Spørg altid: Hvor står det?' },
  'G1-522': { fn: enet, mode: 'en-eller-et', short: 'en eller et', stage: 17, l: ['Vælg en eller et, og skriv ordet i flertal.', 'Skriv en eller et og ordet i flertal.', 'Vælg en eller et, og find ordet i ental.'], full: 'Eleven vælger mellem en og et foran navneord, siger ordene højt for at høre, hvad der passer, og skriver dem i ental og flertal.', kort: 'Bruge en og et og skrive ordet i flertal.', aim: 'Eleven bruger en og et rigtigt foran navneord og skriver ordet i ental og flertal.', hint: 'Lad eleverne sætte sedler med en og et på ting i klassen.' },
  'G2-486': { fn: form, mode: 'en-stor-et-stort', short: 'en stor, et stort', stage: 17, l: ['Vælg den form af ordet, der passer.', 'Skriv tillægsordet i den rigtige form.', 'Vælg formen efter en, efter et og i flertal.'], full: 'Eleven bøjer tillægsord, så de passer til navneordet: en rund bold og et rundt bord, og lægger mærke til ord, der driller.', kort: 'Bøje tillægsord, så de passer til navneordet.', aim: 'Eleven bøjer tillægsordet, så det passer til et navneord med en, med et og i flertal.', hint: 'Gå på jagt i klassen: et stort skab, en stor taske.' },
};
const one = D.builder(PAGES);
const katalog = (a, ctx) => String((a && a.locale) || 'en').slice(0, 2) === 'da' && !(ctx && (ctx.overrides || ctx.slotsOut)) && !a.theme && !a.unit;
/** wraps the build, the check and the words of the type, for the Danish catalogue page alone */
const chain = (id, age) => (spec) => {
  const own = spec.build, ownV = spec.verify, ownW = spec.levelSetWords, ownS = spec.seoName, q = PAGES[id];
  return {
    /* the name of the deck; the heading on the paper stays the shared string */
    ...(q.navn ? { seoName: (title, loc) => (loc === 'da' ? q.navn : (ownS && ownS(title, loc)) || title) } : {}),
    ...(spec.themeAxis && spec.themeAxis.applicable ? { levelSetThemeless: true } : {}),
    ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), da: age }, skillSentence: { ...(spec.skillSentence || {}), da: { full: q.full, short: q.kort } },
    build(a, ctx) { if (!katalog(a, ctx)) return own.call(this, a, ctx); const r = one(id, a, ctx); return { ...r, strings: { ...(r.strings || {}), instruction: q.l[a.difficulty - 1], __inPlace: true }, meta: { ...r.meta, dalHjem: 1 } }; },
    async verify(page, ...rest) { return (await page.evaluate((m) => !!document.querySelector(`[data-no-mode="${m}"],[data-dk="${m}"]`) || !!document.querySelector('.no-sec'), q.mode)) ? X.verifyAll.call(this, page, ...rest) : ownV ? ownV.call(this, page, ...rest) : []; },
    levelSetWords(meta, ...rest) { return meta && meta.dalHjem ? X.levelSetWords.call(this, meta, ...rest) : ownW ? ownW.call(this, meta, ...rest) : []; },
  };
};
module.exports = { PAGES, build: one, chain };
