/**
 * _da-lit-1-sider-a.js: Danish 1. klasse pages on words, letters and handwriting that are no letter lessons (Batch da-lit-1, Daily
 * Teaching System, 2026-12-28): the four lessons of the frequent words, pencil grip, the letters on the line, blending, the first
 * words, two consonants at the start, b d p, the dictation, long and short vowel. What a child reads alone is readable at the trin
 * of the lesson (scripts/readers/scope.da.js); a later word stands in the frame «Læs disse sammen først».
 */
'use strict';
const D = require('./_da-lit-1-deler.js');
const { X, P, W, T, esc, H2, pc, rowCard, svgBox, wpick, ppick, textCard, ring, again, mix, arrow, sjekk } = D;
const L = require('./_da-lit-1-bogstaver.js');
const HJ = require('../../../data/literacy/da-lit-1-hyppige.js');
const TP = require('../../../primitives/trace-path.js');
const PICS = Object.keys(P);
const { ORD: ORDLISTE, HJERTE: HYP } = require('../../../data/literacy/da-lit-1-ord.js');

/* ================================================================ the frequent words: G1-712, G1-717, G1-721, G1-728 */
const heartSvg = (s = 13) => `<svg width="${s}" height="${s}" viewBox="0 0 20 20" style="display:block"><path d="M10 17.5 C2 11.5 1.5 8.5 1.5 6.8 A4.3 4.3 0 0 1 10 5.4 A4.3 4.3 0 0 1 18.5 6.8 C18.5 8.5 18 11.5 10 17.5 Z" fill="${T.coral}"/></svg>`;
function heartWord(w, h, fs = 28, show = true) {
  const kids = [...w].map((c, i) => `<span style="display:inline-flex;flex-direction:column;align-items:center;gap:1px"><span style="font-size:${fs}px;line-height:${fs + 5}px">${esc(c)}</span><span style="height:13px;display:block">${show && h.includes(i) ? heartSvg() : ''}</span></span>`).join('');
  X.page().printed.push(w); return `<span class="no-t" data-dk-box data-no-heart="${esc(w)}" data-no-read="1" aria-label="${esc(w)}" style="display:inline-flex">${kids}</span>`;
}
/** the letters to remember: ikke -> i og kk, hvad -> h og d */
const huskes = (w, h) => (w === 'ikke' ? 'i og kk' : h.reduce((a, i, k) => a + (k && h[k - 1] !== i - 1 ? ' og ' : '') + w[i], ''));
function hjerteord(k) {
  const G = HJ[k], ORD = Object.keys(G.ord), many = ORD.length > 4;
  const box = (show) => X.row(ORD.map((w) => X.cream(heartWord(w, G.ord[w].h, many ? 25 : 32, show), Math.floor((W - (ORD.length - 1) * 7) / ORD.length), 62, 'justify-content:center;')).join(''), 7);
  return ({ level, v }, rng) => {
    let h = ''; const five = X.rot(ORD, v - 1).slice(0, 5);
    X.note('Hjertet står under den del af ordet, man skal huske, fordi ordet ikke siges helt, som det skrives: ' + ORD.map((w) => G.ord[w].si).join('; ') + '.');
    if (level === 1) {
      h += box(true);
      h += X.sec('Find ordet i rækken. Sæt ring om det.', () => five.map((w, i) => { const hits = 2 + ((v + i) % 3), cells = X.unpat(rng, Array.from({ length: hits }, () => ({ text: w, right: true })).concat(Array.from({ length: 7 - hits }, (_, q) => ({ text: G.likt[w][(q + v) % G.likt[w].length], right: false }))), (c) => c.right); return X.row(X.num(i) + `<div style="width:64px">${X.t(w, 23, { style: `color:${T.teal}` })}</div>` + X.multi(cells, { h: k === 3 ? 40 : 42, minW: 68, fs: 22, pad: 4, gap: 7, wrap: false, read: false, calc: 'findord:' + w, keyText: `${hits} gange ${w}` }), 8); }).join(''), { gap: 6 });
      h += X.sec('Skriv oven på ordet. Skriv det så selv.', () => X.grid(X.rot(ORD, v - 1).slice(0, many ? 6 : 4).map((w) => X.letterLane(w, { h: k === 3 ? 52 : 58, w: H2, plain: true })), 2, 4), { gap: 5 });
      h += X.sec('Læs sætningerne.', () => ((l) => X.firstTogether(l) + textCard(l, { sz: 0, fs: 21 }))(X.vuoro(G.les, 3, v, 'les')));
    } else if (level === 2) {
      h += box(true);
      const n = many ? 6 : 4, it = X.rot(X.deal(ORD, ORD.length, 1, 'l'), v - 1).slice(0, n), pos = X.positions(rng, n, 3), said = [];
      h += X.sec('Lyt. Sæt ring om det ord, du hører.', () => X.grid(it.map((w, i) => { said.push(w); const o = X.place(rng, w, X.deal(ORD.filter((x) => x !== w), 2, v + i, 'a' + w, 1), pos[i]); return X.card(X.row(X.num(i) + X.pick(o.opts, o.right, { fs: 21, h: 36, minW: 72, pad: 6, calc: 'lyt' }), 10), H2, 50, 'padding:0 12px;'); }), 2, 6)); X.readAloud('Sig ordene', X.rows(said, ' · '));
      const g = gapSet(G, 4, v), p2 = X.positions(rng, 4, 3);
      h += X.sec('Hvilket ord mangler? Sæt ring om det.', () => X.firstTogether(g.map((x) => x[0])) + g.map(([s, r, ws], i) => rowCard(i, `<div style="width:330px">${s.length > 26 ? X.p(s.replace('_', '____'), 330, 19, { lh: 23 }) : X.t(s.replace('_', '____'), 21)}</div>` + wpick(rng, r, ws, p2[i], { calc: 'mangler:' + s, minW: 78 }), 54)).join(''), { gap: 6 });
      h += X.sec('Skriv ordene.', () => X.grid(X.rot(ORD, v).slice(0, 4).map((w) => X.word1(w, { h: 48, w: H2 })), 2, 4));
    } else {
      h += box(false);
      const six = X.rot(ORD.filter((w) => G.ord[w].h.length), v - 1).slice(0, 4);
      h += X.sec('Tegn et hjerte under det, du skal huske.', () => X.row(six.map((w) => X.card(X.open(`${w}: ${huskes(w, G.ord[w].h)}`, X.col(X.t(w, 32, { style: 'letter-spacing:5px' }) + '<div style="height:20px"></div>', 0, 'align-items:center'), 'huskes:' + w), Math.floor((W - (six.length - 1) * 8) / six.length), 78, 'justify-content:center;')).join(''), 8));
      h += X.sec('Læs. Sæt ring om de ord, der også står øverst på siden.', () => ((l) => X.firstTogether(l) + l.map((s, i) => rowCard(i, X.multi(s.replace(/[.!?]/g, '').split(' ').map((w) => ({ text: w, right: ORD.includes(w.toLowerCase()) })), { h: 38, minW: 36, fs: 20, pad: 9, gap: 8, wrap: false, justify: 'flex-start', calc: 'hyppige' }) + X.t(s.slice(-1), 22, { read: false }), 52)).join(''))(X.vuoro(G.les.filter((s) => !/[.?].*[.?]/.test(s)), 4, v, 'fin')), { gap: 6 });
      const d = X.rot(X.deal(ORD, ORD.length, 1, 'd'), v + 1).slice(0, 4); X.readDict('Diktat', d);
      h += X.sec('Dæk ordene øverst til. Lyt, og skriv de ord, du hører.', () => { X.pushKey(`${X.page().sec}a`, d.join(', ')); return X.grid(d.map((w, i) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:14px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: (W - 60) / 2, h: 47, write: w }), 6)), 2, 5); });
      h += X.sec('Skriv en sætning med et af ordene.', () => X.lines(1, { h: 48 }));
    }
    return h;
  };
}
/** four sentences that ask for four different words as far as the bank goes */
function gapSet(G, n, v) { const all = X.rot(X.deal(G.gap, 99, 1, 'gap'), (v - 1) * 5), out = []; for (const x of all) if (out.length < n && !out.some((y) => y[1].toLowerCase() === x[1].toLowerCase())) out.push(x); for (const x of all) if (out.length < n && !out.includes(x)) out.push(x); return out; }
const HJA = (words) => ({ 1: `Eleven genkender de hyppige ord ${words} mellem ord, der ligner, og skriver dem.`, 2: `Eleven læser de hyppige ord ${words} og vælger det, der passer i sætningen.`, 3: `Eleven ved, hvad man skal huske i ordene ${words}, læser dem i sætninger og skriver dem uden at se efter.` });
const HJH = 'Sig ordet, tæl de lyde, I hører, og find det sted, hvor ordet ikke skrives, som det siges. Tag to ord om dagen: læs, dæk til, skriv og se efter.';

/* ================================================================ G1-964 sitting and the pencil */
const HOLD = { 'art:sitzen-gut': ['sidder godt', true], 'art:sitzen-schief': ['hænger over bordet', false], 'art:stift-gut': ['tre fingre om blyanten', true], 'art:stift-faust': ['hele hånden om blyanten', false] };
/** a sheet of paper lying slanted, with the pencil on the side of the hand that writes */
const paper = (right) => `<svg width="150" height="104" viewBox="0 0 150 104"><rect x="2" y="2" width="146" height="100" rx="8" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2"/><g transform="rotate(${right ? -22 : 22} 75 52)"><rect x="47" y="16" width="56" height="74" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>${[30, 42, 54].map((y) => `<path d="M54 ${y} H96" stroke="${T.grid}" stroke-width="2"/>`).join('')}</g><g transform="translate(${right ? 104 : 46} 76) scale(${right ? 1 : -1} 1)"><path d="M-10 -10 L14 14" stroke="${T.coral}" stroke-width="6" stroke-linecap="round"/><path d="M-13 -13 L-9 -9" stroke="${T.ink}" stroke-width="4" stroke-linecap="round"/></g></svg>`;
const LINJER = { 1: ['wave', 'zigzag', 'bumps', 'mountains', 'castle', 'line'], 2: ['loops', 'castle', 'mountains', 'bumps', 'circles', 'cups', 'zigzag'], 3: ['loops', 'slash', 'circles', 'cross', 'castle', 'wave', 'eight', 'cups', 'backslash'] };
function blyant({ level, v }, rng) {
  let h = '';
  const pair = (a, b, i, sz) => { const right = [[0, 1], [1, 1], [1, 0], [0, 0], [0, 1]][(v - 1) % 5][i]; const o = right ? [b, a] : [a, b]; return X.card(X.row(X.num(i) + X.pick(o.map((k) => ({ html: X.fig(k, sz), text: HOLD[k][0] })), right, { h: sz + 12, minW: sz + 20, pad: 2, gap: 14, cls: 'no-pos', calc: 'hold' }), 12), H2, sz + 26, 'padding:0 12px;'); };
  const lanes = (n, lh) => X.deal(LINJER[level], n, v, 'bane' + level, 1).map((s) => svgBox(TP.strokeLane({ stroke: s, w: W, h: lh, reps: level === 3 ? 6 : 4 }).svg, W, lh, ` data-lc-open="1" data-no-stroke="${s}"`)).join('');
  if (level === 1) {
    h += X.sec('Hvem gør det, som vi øver det? Sæt ring om ét billede i hver ramme.', () => X.row([['art:sitzen-gut', 'art:sitzen-schief'], ['art:stift-gut', 'art:stift-faust']].map((p, i) => pair(...p, i, 106)).join(''), 10));
    h += X.sec('Hvilken hånd skriver du med? Læg papiret skråt som på billedet.', () => X.row([1, 0].map((r) => X.cream(X.row(svgBox(paper(r), 150, 104) + X.small(r ? 'højre hånd' : 'venstre hånd'), 14), H2, 134, 'justify-content:center;')).join(''), 10));
    h += X.sec('Følg linjerne. Begynd til venstre ved prikken.', () => lanes(3, 86));
  } else if (level === 2) {
    const all = X.unpat(rng, Object.keys(HOLD), (k) => HOLD[k][1]);
    h += X.sec('Hvem gør det, som vi øver det? Sæt ring om to billeder.', () => X.multi(all.map((k) => ({ html: X.fig(k, 108), text: HOLD[k][0], right: HOLD[k][1] })), { h: 122, minW: 150, pad: 2, calc: 'hold', style: `width:${W}px` }));
    h += X.sec('Er du klar til at skrive? Gør det, og farv ringen.', () => { X.readAloud('Læs højt, og gør det sammen', '1. Mine fødder står på gulvet.\n2. Jeg holder blyanten med tre fingre.\n3. Papiret ligger skråt.\n4. Den anden hånd holder papiret.'); return sjekk(['fødder på gulvet', 'tre fingre', 'papiret skråt', 'hånd på papiret'], 52); });
    h += X.sec('Følg linjerne. Løft blyanten så lidt, du kan.', () => lanes(4, 78));
  } else {
    const SI = [['fødder på gulvet', 'Begge fødder står på gulvet.'], ['ryggen er lige', 'Ryggen er lige, og skuldrene er rolige.'], ['tre fingre', 'Du holder blyanten med tre fingre.'], ['hånd på papiret', 'Den anden hånd holder papiret.']], say = X.rot(SI, v - 1);
    X.readAloud('Læs højt, og se efter sammen', say.map((k, i) => `${i + 1}. ${k[1]}`).join('\n'));
    h += X.sec('Tegn dig selv, når du sidder godt. Farv ringene.', () => X.draw('', 140) + sjekk(say.map((k) => k[0]), 50), { gap: 6 });
    h += X.sec('Følg linjerne. Hvilken række er du mest glad for? Tegn en stjerne ved den.', () => lanes(5, 78), { gap: 7 });
  }
  X.note('Papiret skråt: Den, der skriver med højre hånd, drejer toppen af papiret mod venstre. Den, der skriver med venstre hånd, drejer toppen mod højre. Begge hænder er lige rigtige. Bed aldrig et barn om at skifte hånd.');
  return h;
}

/* ================================================================ G1-731 letters on the line: s o l i (steg 1, before e r m) */
const HAND = { ord: ['sol', 'is', 'so', 'lo', 'si'], par: ['is i sol', 'so i sol', 'lo sol is', 'si so is', 'sol is so'] };
const shifted = (c, dy, w, h) => { const s = X.noBar(TP.strokeWordLane({ text: c, w, h, glyphH: Math.round(h * 0.56), reps: 1, stack: true, align: 'center' }).svg); return dy ? s.replace(/(<g transform="translate\([\d.]+ )(-?[\d.]+)(\) scale)/, (m, a, y, b) => a + (Number(y) + dy) + b) : s; };
function paalinja({ level, v }, rng) {
  let h = '';
  const onLine = (n) => { const cs = X.rot(['s', 'o', 'l', 'i'], v - 1).concat(X.rot(['l', 's', 'i', 'o'], v)).slice(0, n), pos = X.positions(rng, n, 3); return X.sec('Hvilket bogstav står rigtigt på linjen? Sæt ring om det.', () => X.grid(cs.map((c, i) => { const w = 78, hh = 62, o = X.place(rng, [0, 'rigtigt på linjen'], [[-11, 'for højt oppe'], [11, 'under linjen']], pos[i]); return X.card(X.row(X.num(i) + X.pick(o.opts.map(([d, s]) => ({ html: svgBox(shifted(c, d, w, hh), w, hh), text: s })), o.right, { h: hh + 8, minW: w + 8, pad: 2, gap: 6, cls: 'no-pos', calc: 'linje', keyText: ['til venstre', 'i midten', 'til højre'][o.right] }), 8), H2, hh + 20, 'padding:0 8px;'); }), 2, 6)); };
  const lanes = (cs, lh) => X.sec('Skriv bogstaverne. Følg pilen.', () => cs.map((c) => L.writeLane(c, lh)).join(''), { gap: 4 });
  if (level === 1) { h += onLine(6); h += lanes(X.rot(['s', 'o', 'l', 'i'], v - 1), 58); h += X.sec('Skriv ordet af.', () => X.word1(X.nth(HAND.ord, v), { h: 58 })); } else if (level === 2) {
    h += lanes(X.rot(['i', 'l', 'o', 's'], v - 1), 64);
    h += X.sec('Skriv ordene af. Alle bogstaver skal stå på linjen.', () => X.rot(HAND.ord, v - 1).slice(0, 4).map((w) => X.word1(w, { h: 64 })).join(''), { gap: 5 });
    X.note('L er det eneste høje bogstav her: Det går helt op. De andre små bogstaver går op til den stiplede linje, og i har en prik over sig.');
  } else {
    h += X.sec('Skriv ordene af. Hvor højt er hvert bogstav?', () => X.rot(['is', 'sol', 'lo', 'so', 'si'], v - 1).map((w) => X.word1(w, { h: 58 })).join(''), { gap: 5 });
    h += X.sec('Skriv ordene af. Lav mellemrum mellem dem.', () => X.word1(X.nth(HAND.par, v), { h: 58 }) + X.lines(2, { h: 58 }), { gap: 5 });
    h += X.sec('Se på dine ord. Farv ringen, når det passer.', () => sjekk(['bogstaverne står på linjen', 'l er højt', 'ordene har mellemrum'], 48));
  }
  X.note('Arket bruger kun s, o, l og i, som klassen har lært. Den stiplede linje viser, hvor høje de små bogstaver er. Formerne er almindelige trykbogstaver. Følg den skrift, som klassen har valgt; den sammenbundne skrift kommer senere.');
  return h;
}

/* ================================================================ K-732 blend: s-o-l */
const BLEND = { billede: ['sol', 'is', 'ris', 'lim', 'lam', 'lama', 'reol'], ord: ['sol', 'is', 'ris', 'lim', 'lam', 'mel', 'mor', 'sal', 'so', 'lo', 'si', 'mos', 'ler', 'ser', 'ram', 'ror', 'lama', 'reol'] };
const train = (w, fs = 28) => X.row(L.parts(w).map((c, i) => (i ? `<span data-dk-box style="display:block;width:12px;height:3px;background:${T.teal}"></span>` : '') + `<span class="no-cell" data-dk-box style="width:40px;height:44px;font-size:${fs}px">${esc(c)}</span>`).join(''), 3);
function trekk({ level, v }, rng) {
  let h = ''; X.note('Hold lyden, til den næste lyd kommer: sssooolll. Hold ingen pause mellem lydene. Ordene bruger kun bogstaverne s, o, l, i, m, r, e og a.');
  const lure = (w, k) => near(w, BLEND.ord, 2, v + k);
  if (level === 1) {
    const it = X.vuoro(BLEND.billede, 5, v, 'tb'), pos = X.positions(rng, 5, 3), lok = ['rose', 'sofa', 'myre', 'løve', 'måne', 'seng', 'arm', 'ring', 'lampe', 'sten'];
    h += X.sec('Træk lydene sammen. Hvilket billede passer? Sæt ring om det.', () => it.map((w, i) => rowCard(i, `<div style="width:270px;display:flex">${train(w)}</div>` + arrow + ((ws) => (X.names([w].concat(ws)), ppick(rng, w, ws, pos[i], { sz: 58, calc: 'traek:' + w })))(X.deal(BLEND.billede.concat(lok).filter((x) => x !== w && !L.same(x, w)), 2, v + i, 'x' + w)), 82, W, 'gap:18px')).join(''), { gap: 6 });
    const two = X.rot(BLEND.billede, v).slice(0, 2);
    h += X.sec('Skriv ordet.', () => X.row(two.map((w) => X.word1(w, { w: H2, h: 58, trace: true })).join(''), 10));
  } else if (level === 2) {
    const it = X.deal(BLEND.ord, 6, v, 't2'), pos = X.positions(rng, 6, 3);
    h += X.sec('Træk lydene sammen. Hvilket ord bliver det? Sæt ring om det.', () => it.map((w, i) => rowCard(i, `<div style="width:270px;display:flex">${train(w)}</div>` + arrow + wpick(rng, w, lure(w, i), pos[i], { fs: 23, h: 42, minW: 84, calc: 'traek:' + w }), 62, W, 'gap:18px')).join(''), { gap: 6 });
    const d = X.vuoro(['sol', 'ris', 'lam', 'mor', 'is', 'so'], 3, v, 'te'); X.note('I tegneopgaven læser eleven først ordet. Tegningen viser, om ordet er forstået.');
    h += X.sec('Læs ordet. Tegn det.', () => X.row(d.map((w) => X.card(X.col(X.t(w, 24) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(195, 118, '')}</div>`, 6, 'align-items:center'), 219, 168, 'justify-content:center;')).join(''), 9));
  } else {
    const it = X.rot(X.deal(BLEND.ord, 99, 1, 't3'), (v - 1) * 4).slice(0, 5);
    h += X.sec('Træk lydene sammen. Skriv ordet.', () => it.map((w, i) => rowCard(i, `<div style="width:270px;display:flex">${train(w)}</div>` + arrow + X.open(w, X.lines(1, { w: 270, h: 54, write: w }), 'traek:' + w), 64, W, 'gap:18px')).join(''), { gap: 6 });
    const m = X.vuoro(BLEND.billede.filter((w) => !['reol', 'is'].includes(w)), 4, v, 'm3'); X.names(m);
    h += X.sec('Lydene står i forkert rækkefølge. Skriv det ord, der passer til billedet.', () => X.grid(m.map((w) => { let q; const c = L.parts(w); let n = 0; do q = mix(rng, c); while (n++ < 40 && (q.join('') === w || ORDLISTE[q.join('')])); return X.card(X.row(pc(w, 52) + X.row(q.map((x) => X.t(x, 24, { read: false })).join(''), 9, 'width:92px') + X.sounds(c, [], { h: 40, w: 32, even: true }), 12), H2, 66, 'padding:0 12px;'); }), 2, 6));
    X.pushKey(`${X.page().sec + 1}a`, 'elevens egne ord, for eksempel sol, is, so, mor, sal'); h += X.sec('Lav dine egne ord med s, o, l, i, m, r, e og a.', () => X.lines(2, { h: 54 }));
  }
  return h;
}
const LEV = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
const near = (w, pool, n, k) => pool.filter((x) => x !== w && !L.same(x, w)).map((x) => [x, LEV(w, x) * 10 + (X.hash(x + w + k) % 9)]).sort((a, b) => a[1] - b[1]).slice(0, n).map((x) => x[0]);

/* ================================================================ G1-713 the first words */
const FW = ['sol', 'is', 'ris', 'lim', 'lam', 'lama', 'reol'];
const FWORD = BLEND.ord;
/** wrong pictures: named by the class, not read */
const FLOK = ['rose', 'sofa', 'myre', 'løve', 'måne', 'seng', 'arm', 'ring', 'lampe', 'sten', 'mus', 'ræv'];
const andre = (w, k) => { const q = X.deal(FW.concat(FLOK).filter((x) => x !== w && !L.same(x, w)), 2, k, 'y' + w); X.names([w].concat(q)); return q; };
function forsteord({ level, v }, rng) {
  let h = ''; X.note('Lad eleven læse ordet højt, før billedet vælges.');
  if (level === 1) {
    const it = X.vuoro(FW, 5, v, 'f1'), pos = X.positions(rng, 5, 3);
    h += X.sec('Læs ordet. Sæt ring om billedet.', () => it.map((w, i) => rowCard(i, `<div style="width:170px;display:flex">${X.t(w, 32)}</div>` + ppick(rng, w, andre(w, v + i), pos[i], { sz: 68, calc: 'ordbillede:' + w, gap: 22 }), 88, W, 'gap:30px')).join(''), { gap: 6 });
    h += X.sec('Læs flere ord.', () => X.cream(X.vuoro(['mor', 'mel', 'so', 'sal', 'ser', 'ler', 'mos', 'lo'], 5, v, 'fl').map((w) => X.t(w, 25)).join(''), W, 50, 'justify-content:space-around;'));
  } else if (level === 2) {
    const it = X.vuoro(FW, 6, v, 'f2'), pos = X.positions(rng, 6, 3);
    X.names(it); h += X.sec('Læs ordene. Sæt ring om det ord, der passer til billedet.', () => X.grid(it.map((w, i) => X.card(X.row(pc(w, 60) + wpick(rng, w, near(w, FWORD, 2, v + i), pos[i], { fs: 21, h: 38, minW: 66, pad: 7, calc: 'billede:' + w }), 8), H2, 76, 'padding:0 10px;')), 2, 7));
    h += X.sec('Læs ordet, og skriv det flere gange.', () => X.rot(FW, v).slice(0, 3).map((w) => X.word1(w, { h: 56 })).join(''), { gap: 5 });
    h += X.sec('Læs ordet. Tegn det.', () => X.row(X.vuoro(['mor', 'sol', 'lam', 'is', 'so'], 2, v, 'tg').map((w) => X.row(X.t(w, 26) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(H2 - 80, 116, '')}</div>`, 12, `width:${H2}px;justify-content:space-between`)).join(''), 10));
  } else {
    const it = X.vuoro(FW, 6, v, 'f3'); X.names(it);
    h += X.sec('Skriv det ord, der passer til billedet.', () => X.grid(it.map((w) => X.card(X.row(pc(w, 58) + X.sounds(L.parts(w), [], { h: 42, w: 42, even: true }), 14), H2, 72, 'padding:0 12px;')), 2, 6));
    const S = [['Jeg ser en sol.', 'sol'], ['Mor ser is.', 'is'], ['Leo ser en lama.', 'lama'], ['Lea ser ris.', 'ris'], ['Mia ser en reol.', 'reol'], ['Mor og jeg ser en sol.', 'sol'], ['Leo ser lim.', 'lim'], ['Mor og Mia ser is.', 'is']], all = X.rot(X.deal(S, 9, 1, 'fs'), (v - 1) * 2), s3 = all.filter((x, i) => all.findIndex((y) => y[1] === x[1]) === i).slice(0, 3), pos = X.positions(rng, 3, 3);
    h += X.sec('Læs sætningen. Sæt ring om det billede, der passer.', () => X.firstTogether(s3.map((x) => x[0])) + s3.map(([s, w], i) => rowCard(i, `<div style="width:300px">${X.t(s, 23)}</div>` + ppick(rng, w, andre(w, v + i + 3), pos[i], { sz: 52, calc: 'saetbillede:' + s }), 70)).join(''), { gap: 6 });
    const d = X.rot(['mor', 'mel', 'so', 'sal', 'lo', 'mos'], v).slice(0, 4); X.readDict('Diktat', d);
    h += X.sec('Lyt godt efter. Skriv de ord, du hører.', () => { X.pushKey(`${X.page().sec}a`, d.join(', ')); return X.grid(d.map((w, i) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:14px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: (W - 60) / 2, h: 50, write: w }), 6)), 2, 5); });
  }
  return h;
}

/* ================================================================ G1-715 two consonants at the start (steg 4) */
const TO = { sk: ['sko', 'ske', 'skål', 'skib'], sn: ['sne', 'snegl', 'snemand'], st: ['sten', 'stol', 'stige', 'stjerne'], sp: ['spand'], sv: ['svane', 'svamp'], br: ['bro', 'brev', 'brød'], bl: ['blad', 'blomst', 'blyant'], tr: ['træ', 'traktor', 'trappe', 'tromme', 'trompet'], gr: ['gris', 'gryde', 'grød'], kr: ['krone', 'krabbe', 'krage'], kn: ['kniv', 'knæ'], kl: ['klokke', 'klaver'], dr: ['drage'], fl: ['fly', 'flag', 'flaske'], fr: ['frø'], gl: ['glas', 'globus'] };
const TWO = ['sko', 'sne', 'ske', 'sten', 'bro', 'tre', 'gris', 'stol', 'stor', 'bror', 'brun', 'snor', 'slå', 'træ', 'gror', 'sti'];
const START = Object.fromEntries(Object.entries(TO).flatMap(([k, l]) => l.map((w) => [w, k])));
/** other beginnings that cannot be heard in the word: never sk for sg, st for sd or sp for sb */
const fremmed = (k, n, v, salt) => { const l = X.deal(Object.keys(TO).filter((q) => q !== k && (q[0] !== k[0] || q[1] !== k[1])), 99, 1, salt), a = l.filter((q) => q[0] === k[0]), b = l.filter((q) => q[0] !== k[0]); return X.rot(a, v).slice(0, 1).concat(X.rot(b, v)).slice(0, n); };
function toforst({ level, v }, rng) {
  let h = ''; X.note('Man hører to lyde før vokalen: s-n-e. Sig ordet langsomt, og læg to brikker frem. I sp, st og sk lyder den anden lyd som b, d og g (sko lyder næsten som »sgo«); vi skriver altid p, t og k efter s.');
  const KNOWN = ['tr', 'st', 'br'], pics = (k) => TO[k];
  if (level === 1) {
    const all = Object.keys(START), it = X.vuoro(['sk', 'sn', 'st', 'br', 'bl', 'tr', 'gr', 'kr', 'fl', 'gl', 'sv', 'kn'], 6, v, 'to1').map((k, i) => [X.deal(all.filter((w) => START[w] === k), 1, v + i, 'p' + k)[0], k]), pos = X.positions(rng, it.length, 3); X.names(it.map((x) => x[0]));
    h += X.sec('Hvilke to bogstaver begynder ordet med? Sæt ring om dem.', () => X.grid(it.map(([w, k], i) => X.card(X.row(pc(w, 66) + wpick(rng, k, fremmed(k, 2, v + i, w), pos[i], { fs: 23, h: 40, minW: 58, read: false, calc: 'start:' + w }), 14), H2, 82, 'padding:0 12px;')), 2, 6));
    h += X.sec('Læs ordene.', () => X.cream(X.deal(TWO, 6, v, 'l1').map((w) => X.t(w, 25)).join(''), W, 48, 'justify-content:space-around;'));
    h += X.sec('Skriv oven på ordet. Skriv det så selv.', () => X.rot(['sko', 'bro', 'sne', 'gris', 'sten'], v).slice(0, 2).map((w) => X.letterLane(w, { h: 56, plain: true })).join(''), { gap: 5 });
  } else if (level === 2) {
    const pool = Object.keys(START).filter((w) => P[w].g && L.parts(w).length <= 6 && w !== 'grød'), it = X.vuoro(pool, 6, v, 'to2'); X.names(it);
    h += X.sec('Hvilke to bogstaver mangler? Skriv dem.', () => X.grid(it.map((w) => { const c = L.parts(w), given = c.map((_, i) => i).filter((i) => i > 1); return X.card(X.row(pc(w, 58) + X.sounds(c, given, { h: 42, w: c.length > 5 ? 30 : 34, calc: `toforst:${w}:${given.join('')}` }), 14), H2, 72, 'padding:0 12px;'); }), 2, 6));
    X.note('I opgave 1 står resten af ordet der allerede, også det, som klassen ikke har lært endnu.');
    const rd = X.deal(TWO, 4, v, 'to2l'), pos = X.positions(rng, 4, 3); X.readAloud('Sig ordene', X.rows(rd, ' · '));
    h += X.sec('Lyt. Sæt ring om det ord, du hører.', () => X.grid(rd.map((w, i) => X.card(X.row(X.num(i) + wpick(rng, w, decoy2(w, v + i), pos[i], { fs: 21, h: 38, minW: 70, pad: 7, calc: 'lyt' }), 10), H2, 54, 'padding:0 12px;')), 2, 6));
    h += X.sec('Læs ordet, og skriv det flere gange.', () => X.rot(['stol', 'sne', 'bro', 'træ', 'gris', 'sko'], v).slice(0, 3).map((w) => X.word1(w, { h: 54 })).join(''), { gap: 5 });
  } else {
    const S = [['Mor har en sko.', 'sko'], ['Der er en bro.', 'bro'], ['Vi ser en gris.', 'gris'], ['Her er en ny stol.', 'stol'], ['Jeg har en ske til dig.', 'ske'], ['Der er et stort træ.', 'træ'], ['Far har en sten.', 'sten'], ['Der er et skib.', 'skib']];
    const w6 = X.vuoro(['sko', 'ske', 'sten', 'stol', 'bro', 'træ', 'gris', 'fly', 'knæ', 'sne', 'glas', 'skål'], 6, v, 'to3'); X.names(w6);
    h += X.sec('Sig ordet lyd for lyd. Skriv én lyd i hver rude.', () => X.grid(w6.map((w) => X.card(X.row(pc(w, 58) + X.sounds(L.parts(w), [], { h: 42, w: w.length > 5 ? 30 : 34 }), 14), H2, 72, 'padding:0 12px;')), 2, 6));
    const s2 = X.vuoro(S, 3, v, 's2'), pos = X.positions(rng, s2.length, 3);
    h += X.sec('Læs sætningen. Sæt ring om det billede, der passer.', () => X.firstTogether(s2.map((x) => x[0])) + s2.map(([s, w], i) => rowCard(i, `<div style="width:320px">${X.t(s, 22)}</div>` + ppick(rng, w, ((q) => (X.names([w].concat(q)), q))(X.deal(['stol', 'brev', 'krone', 'flag', 'glas', 'træ', 'ske', 'sko', 'fly', 'gris'].filter((x) => x !== w && !s.includes(x)), 2, v + i, s)), pos[i], { sz: 52, calc: 'saetbillede:' + s }), 70)).join(''), { gap: 6 });
    const d = X.vuoro(['tre', 'sti', 'smil', 'blå', 'grå', 'stå', 'sne', 'slå'].filter((w) => !w6.includes(w)), 4, v, 'todik'); X.readDict('Diktat', d);
    h += X.sec('Lyt godt efter. Skriv de ord, du hører.', () => { X.pushKey(`${X.page().sec}a`, d.join(', ')); return X.grid(d.map((w, i) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:14px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: (W - 60) / 2, h: 52, write: w }), 6)), 2, 5); });
  }
  return h;
}
/** decoys: one that has lost a consonant (sti, si), one as long as the word (sti, stiv), so length tells nothing */
const TRIP = { sko: ['ko', 'sne'], sne: ['se', 'ske'], ske: ['sne', 'se'], sten: ['sen', 'stol'], bro: ['ro', 'bror'], tre: ['te', 'ti'], gris: ['ris', 'gror'], stol: ['sol', 'stor'], stor: ['stol', 'sort'], bror: ['bro', 'ror'], brun: ['bror', 'bær'], snor: ['stor', 'sur'], 'slå': ['lå', 'stå'], 'træ': ['læ', 'tæt'], gror: ['ror', 'grå'], sti: ['si', 'stil'] };
const decoy2 = (w) => TRIP[w];

/* ================================================================ G1-726 b, d and p (steg 7) */
const BDP = { b: ['bil', 'bus', 'båd', 'banan', 'bold', 'ballon', 'bamse', 'bjørn', 'bog', 'blomst'], d: ['dør', 'due', 'dåse', 'dukke', 'delfin', 'drage'], p: ['pære', 'pose', 'pude', 'pølse', 'pensel', 'pingvin', 'pande'] };
const BDPO = ['bil', 'bus', 'banan', 'bjørn', 'bamse', 'dør', 'due', 'delfin', 'pære', 'pose', 'pølse', 'pensel', 'bolle', 'dukke'];
const stam = (c) => svgBox(TP.strokeWordLane({ text: c, w: 70, h: 66, glyphH: 37, reps: 1, stack: true, align: 'center' }).svg, 70, 66);
function bdp({ level, v }, rng) {
  let h = '';
  X.note('B og p siges helt fremme med læberne. D siges med tungen bag tænderne. Huskeregel: Ved b kommer stregen først og maven bagefter, ved d kommer maven først og stregen bagefter, ved p går stregen ned under linjen. Lad gerne klassen finde sin egen regel med hænderne.');
  h += X.row([['b', 'stregen først, så maven'], ['d', 'maven først, så stregen'], ['p', 'stregen går ned']].map(([c, s]) => X.cream(X.row(stam(c) + X.small(s, 120), 10), (W - 16) / 3, 80, 'justify-content:center;')).join(''), 8);
  const which = (n) => { const it = X.unpat(rng, ['b', 'd', 'p'].flatMap((c, i) => X.rot(BDP[c], (v - 1) * 2 + i).slice(0, n / 3).map((w) => [w, c])), (x) => x[1] === 'b'), pos = X.positions(rng, n, 3); X.names(it.map((x) => x[0])); return X.sec('Hvad begynder ordet med: b, d eller p? Sæt ring om det.', () => X.grid(it.map(([w, c], i) => X.card(X.row(pc(w, 58) + wpick(rng, c, ['b', 'd', 'p'].filter((x) => x !== c), pos[i], { fs: 24, h: 40, minW: 46, pad: 4, read: false, calc: 'start1:' + w }), 14), (W - 16) / 3 > 215 && n === 9 ? (W - 16) / 3 : H2, 74, 'padding:0 10px;')), n === 9 ? 3 : 2, 6)); };
  const spot = () => X.sec('Find bogstavet i rækken. Sæt ring om det.', () => ['b', 'd', 'p'].map((c, i) => { const hits = 3 + ((v + i) % 3), dec = ['b', 'd', 'p'].filter((x) => x !== c), cells = X.unpat(rng, Array.from({ length: hits }, () => ({ text: c, right: true })).concat(Array.from({ length: 10 - hits }, (_, k) => ({ text: dec[(k + v) % 2], right: false }))), (x) => x.right); return X.row(`<span class="no-t" data-dk-box style="font-size:26px;line-height:32px;color:${T.teal};width:30px;text-align:center">${c}</span>` + X.multi(cells, { h: 36, minW: 52, fs: 25, wrap: false, gap: 8, read: false, calc: 'find:' + c, keyText: `${hits} gange ${c}`, style: `width:${W - 40}px` }), 8); }).join(''), { gap: 6 });
  if (level === 1) { h += spot(); h += which(6); h += X.sec('Skriv b, d og p.', () => ['b', 'd', 'p'].map((c) => X.letterLane(c, { h: 50, reps: 6, empty: 3 })).join(''), { gap: 4 }); } else if (level === 2) {
    h += which(6);
    const it = X.rot(X.deal(BDPO, 99, 1, 'b2'), (v - 1) * 4).slice(0, 4), pos = X.positions(rng, 4, 3); X.names(it);
    const sw = (w) => { const c = [...w].find((x) => 'bdp'.includes(x)); return ['b', 'd', 'p'].filter((x) => x !== c).map((x) => w.replace(c, x)); };
    h += X.sec('Hvilket ord passer til billedet? Sæt ring om det.', () => X.grid(it.map((w, i) => X.card(X.row(pc(w, 54) + wpick(rng, w, sw(w), pos[i], { fs: 20, h: 38, minW: 68, pad: 6, read: false, calc: 'ret:' + w }), 9), H2, 68, 'padding:0 9px;')), 2, 6));
    h += X.sec('Læs ordet, og skriv det flere gange.', () => X.rot(['bil', 'dør', 'pil', 'bus', 'papir'], v).slice(0, 3).map((w) => X.word1(w, { h: 48 })).join(''), { gap: 2 });
  } else {
    const it = X.vuoro(BDPO, 6, v, 'b3'); X.names(it);
    h += X.sec('Hvilket bogstav mangler: b, d eller p? Skriv det.', () => X.grid(it.map((w) => { const c = L.parts(w), k = c.findIndex((x) => 'bdp'.includes(x)); return X.card(X.row(pc(w, 56) + X.sounds(c, c.map((_, i) => i).filter((i) => i !== k), { h: 42, w: c.length > 5 ? 30 : 34, calc: 'bdp:' + w, keyText: `${c[k]} (${w})` }), 12), H2, 70, 'padding:0 12px;'); }), 2, 6));
    const S = ['Bo har en fin bil.', 'Pia har en banan.', 'Du er på en bus.', 'Ida har en gul bil.', 'Papir til Dora og Pia.', 'Bip! Der er en bus.', 'Dina har papir.', 'Pap til Pia og Bo.'];
    const s3 = X.vuoro(S, 3, v, 'bdps');
    h += X.sec('Læs. Sæt ring om b og B, streg under d og D og prik over p og P.', () => s3.map((s, i) => { const n = (c) => [...s.toLowerCase()].filter((x) => x === c).length; return rowCard(i, X.open(['b', 'd', 'p'].filter(n).map((c) => `${n(c)} ${c}`).join(', '), X.t(s, 25, { style: 'letter-spacing:1.5px' }), 'taelbdp:' + s), 54); }).join(''), { gap: 6 });
    const d = X.vuoro(['bi', 'du', 'bor', 'pil', 'pip', 'bål', 'pap', 'din', 'dit'].filter((w) => !it.includes(w)), 4, v, 'bdpd'); X.readDict('Diktat', d);
    h += X.sec('Lyt godt efter. Skriv de ord, du hører.', () => { X.pushKey(`${X.page().sec}a`, d.join(', ')); return X.grid(d.map((w, i) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:14px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: (W - 60) / 2, h: 50, write: w }), 6)), 2, 5); });
  }
  return h;
}

/* ================================================================ G1-723 the first dictation (steg 9) */
const DIK = ['sol', 'is', 'mus', 'bil', 'ko', 'sne', 'bi', 'næse', 'ris', 'pose', 'hane', 'rose', 'vase', 'kane', 'krone', 'abe', 'måne', 'løve', 'høne', 'gris', 'træ', 'banan', 'kanin', 'lim', 'sæl', 'sky', 'hue', 'fly', 'bål', 'gås', 'hus'];
const DUT = ['ny', 'fin', 'tre', 'blå', 'gul', 'jul', 'læse', 'skole', 'spise', 'vise', 'by', 'to', 'låne', 'male', 'hale', 'ti', 'fine', 'så', 'nål', 'pil', 'mose', 'ni', 'kone', 'nu', 'tå'];
const DSET = ['Vi har en gul bil.', 'Jeg ser en ny sofa.', 'Her er en fin pose.', 'Bo har en vase.', 'Hun har en kanin.', 'Vi ser en løve.', 'Jeg har en banan.', 'Der er en bi på en rose.'];

function diktat({ level, v }, rng) {
  let h = ''; X.note((level === 3 ? 'Ordene i opgave 1' : 'Alle ordene') + ' er lydrette: Hver lyd skrives med sit eget bogstav. Der er ingen stumme bogstaver og ingen dobbelte konsonanter. Sig ordet, lad eleverne sige det, og giv tid til at lytte efter hver lyd.');
  const pics = X.rot(X.deal(DIK, 99, 1, 'dp' + level), (v - 1) * 6), cell = (w, i, lh) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:18px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: (W - 60) / 2, h: lh, write: w }), 6);
  const dict = (n, salt, lh) => { const d = X.deal(DUT, n, v, salt); X.readDict(`Diktat i opgave ${X.page().sec + 1}`, d); return X.sec('Lyt til ordet. Skriv det på linjen.', () => { X.pushKey(`${X.page().sec}a`, d.join(', ')); return X.grid(d.map((w, i) => cell(w, i, lh)), 2, 5); }); };
  const boxes = (n, sz) => { const it = pics.slice(0, n); X.names(it); return X.sec('Sig ordet lyd for lyd. Skriv én lyd i hver rude.', () => X.grid(it.map((w) => X.card(X.row(pc(w, sz) + X.sounds(L.parts(w), [], { h: 42, w: w.length > 4 ? 36 : 40, even: true }), 14), H2, sz + 16, 'padding:0 12px;')), 2, 6)); };
  if (level === 1) { h += boxes(6, 66); h += dict(4, 'd1', 60); h += X.sec('Læs det, du skrev. Farv ringen, når det passer.', () => sjekk(['jeg hørte alle lydene', 'jeg læste ordet bagefter'], 50)); } else if (level === 2) { h += boxes(4, 60); h += dict(8, 'd2', 56); h += X.sec('Læs det, du skrev. Farv ringen, når det passer.', () => sjekk(['jeg hørte alle lydene', 'jeg læste ordet bagefter', 'jeg rettede selv'], 50)); } else {
    h += dict(10, 'd3', 54); const s = X.vuoro(DSET, 2, v, 'ds'), hw = [...new Set(s.join(' ').toLowerCase().split(/[^a-zæøå]+/).filter((w) => HYP[w] !== undefined))]; X.note(`I sætningerne er ${hw.length > 1 ? hw.slice(0, -1).join(', ') + ' og ' + hw[hw.length - 1] : hw[0]} hyppige ord, der skal huskes.`); X.readAloud('Sætningerne', s.map((x, i) => `${i + 1}. ${x}`).join('\n')); X.pushKey(`${X.page().sec + 1}a`, s.join(' '));
    h += X.sec('Lyt til sætningen. Skriv den.', () => s.map((x, i) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:18px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: W - 28, h: 58, write: x }), 6)).join(''), { gap: 6 });
    h += X.sec('Læs det, du skrev. Farv ringen, når det passer.', () => sjekk(['stort bogstav først', 'mellemrum', 'punktum til sidst'], 50));
  }
  return h;
}

/* ================================================================ G1-729 long or short vowel (steg 10) */
const LK = { lang: ['sol', 'bil', 'hus', 'mus', 'is', 'gris', 'sæl', 'næse', 'rose', 'pose', 'måne', 'løve', 'høne', 'hane', 'abe', 'krone', 'vase', 'bål', 'gås', 'hue', 'skål', 'træ'], kort: ['kat', 'hat', 'bus', 'fisk', 'hest', 'kop', 'sok', 'ost', 'telt', 'net', 'kasse', 'lampe', 'tand', 'hund', 'ring', 'vest', 'raket', 'trappe', 'dukke', 'krabbe', 'nisse', 'bænk'] };
const PAR = [['hus', 'bus'], ['læse', 'læsse'], ['pile', 'pille'], ['hule', 'hulle'], ['kane', 'kande'], ['hvile', 'ville'], ['male', 'malle'], ['hæle', 'hælde'], ['bane', 'bande'], ['mase', 'masse']];
const longBar = `<svg width="54" height="14" viewBox="0 0 54 14" style="display:block"><path d="M3 7 H51" stroke="${T.teal}" stroke-width="7" stroke-linecap="round"/></svg>`, dot = `<svg width="54" height="14" viewBox="0 0 54 14" style="display:block"><circle cx="27" cy="7" r="5.6" fill="${T.coral}"/></svg>`;
const lk = (long, o = {}) => X.pick([{ html: longBar, text: 'lang' }, { html: dot, text: 'kort' }], long ? 0 : 1, { h: 34, minW: 70, pad: 6, gap: 8, cls: 'no-pos', ...o });
function langkort({ level, v }, rng) {
  let h = X.cream(X.row(X.row(longBar + X.t('lang', 21, { read: false }), 10) + X.row(dot + X.t('kort', 21, { read: false }), 6), 70), W, 44, 'justify-content:center;');
  X.note('En lang vokal kan man holde på: huuus. En kort vokal er hurtigt forbi: bus. Lad eleverne trække hænderne fra hinanden, når vokalen er lang, og klappe, når den er kort. Stregen betyder lang, prikken betyder kort.');
  const lyd = (n, sz) => { const a = X.rot(X.deal(LK.lang, 99, 1, 'la' + level), (v - 1) * 4).slice(0, n / 2 + (v % 2)), b = X.rot(X.deal(LK.kort, 99, 1, 'ko' + level), (v - 1) * 4).slice(0, n / 2 - (v % 2)), it = X.unpat(rng, a.map((w) => [w, true]).concat(b.map((w) => [w, false])), (x) => x[1]); X.names(it.map((x) => x[0])); return X.sec('Sig ordet. Er vokalen lang eller kort? Sæt ring om tegnet.', () => X.grid(it.map(([w, l]) => X.card(X.col(pc(w, sz) + lk(l, { calc: 'laengde:' + w }), 6, 'align-items:center'), (W - 24) / 4, sz + 58, 'justify-content:center;')), 4, 8)); };
  if (level === 1) {
    h += lyd(12, 72);
    h += X.sec('Tegn et ord med lang vokal og et med kort vokal.', () => X.drawRow(['lang vokal', 'kort vokal'], 150));
  } else if (level === 2) {
    const p6 = X.rot(PAR, (v - 1) * 2).slice(0, 6), pos = X.positions(rng, 6, 2); X.readAloud('Sig begge ord i hver række to gange', X.rows(p6.map(([a, b], i) => (pos[i] ? `${a} – ${b}` : `${b} – ${a}`))));
    h += X.sec('Lyt til to ord. Hvilket har kort vokal: det første eller det andet?', () => X.grid(p6.map(([a, b], i) => X.card(X.row(X.num(i) + X.pick([{ html: '1', text: 'det første' }, { html: '2', text: 'det andet' }], pos[i], { fs: 22, h: 40, minW: 66, gap: 14, calc: `kortest:${pos[i] ? a + '-' + b : b + '-' + a}`, keyText: `${pos[i] ? 'det andet' : 'det første'} (${b})` }), 14), (W - 16) / 3, 58, 'padding:0 12px;')), 3, 7));
    h += lyd(8, 70);
    h += X.sec('Skriv ordet. Sæt streg under vokalen, når den er lang, og prik, når den er kort.', () => { const w = X.rot(['sol', 'kat', 'hus', 'telt', 'hat', 'rose', 'sok', 'måne'], (v - 1) * 3).slice(0, 2); X.pushKey(`${X.page().sec}a`, w.map((q) => `${q}: ${['kat', 'telt', 'hat', 'sok'].includes(q) ? 'kort' : 'lang'}`).join(', ')); return X.row(w.map((q) => X.word1(q, { w: H2, h: 60 })).join(''), 10); });
  } else {
    const LL = ['sol', 'hus', 'mus', 'bil', 'næse', 'pose', 'løve', 'måne', 'skole', 'krone', 'læse', 'hule', 'by', 'sko'], KK = ['bus', 'kat', 'hat', 'fem', 'hest', 'kop', 'telt', 'sok', 'kost', 'vest', 'ven', 'folk', 'nem'], it = X.unpat(rng, X.rot(LL, (v - 1) * 4).slice(0, 4 + (v % 2)).map((w) => [w, true]).concat(X.rot(KK, (v - 1) * 4).slice(0, 4 - (v % 2)).map((w) => [w, false])), (x) => x[1]);
    h += X.sec('Læs ordet. Er vokalen lang eller kort? Sæt ring om tegnet.', () => X.grid(it.map(([w, l], i) => X.card(X.row(`<div style="width:104px">${X.t(w, 26)}</div>` + lk(l, { calc: 'laengde:' + w, h: 36, minW: 78 }), 14), H2, 56, 'padding:0 16px;')), 2, 6));
    const p4 = X.rot(PAR, (v - 1) * 2 + 1).slice(0, 4), pos = X.positions(rng, 4, 2); X.readAloud('Sig begge ord i hver række to gange', X.rows(p4.map(([a, b], i) => (pos[i] ? `${a} – ${b}` : `${b} – ${a}`))));
    h += X.sec('Lyt til to ord. Hvilket har kort vokal: det første eller det andet?', () => X.grid(p4.map(([a, b], i) => X.card(X.row(X.num(i) + X.pick([{ html: '1', text: 'det første' }, { html: '2', text: 'det andet' }], pos[i], { fs: 22, h: 38, minW: 66, gap: 14, calc: `kortest:${pos[i] ? a + '-' + b : b + '-' + a}`, keyText: `${pos[i] ? 'det andet' : 'det første'} (${b})` }), 14), H2, 54, 'padding:0 16px;')), 2, 6));
    const S = ['Mor er på en hest.', 'En mus er i en kop.', 'En kat er i et telt.', 'Hun har en sok på.', 'En hest løber.', 'Far har en bus og en bil.'];
    h += X.sec('Læs sætningen, og skriv den af.', () => { const s = X.nth(S, v); return X.word1(s, { h: 58 }) + X.lines(2, { h: 58 }); }, { gap: 5 });
  }
  return h;
}

/* ================================================================ the table */
const HYPH = (k) => Object.keys(HJ[k].ord).reduce((a, w, i, l) => a + (i ? (i === l.length - 1 ? ' og ' : ', ') : '') + w, '');
const hyp = (k, more = {}) => ({ fn: hjerteord(k), mode: 'hyppige', short: 'de hyppige ord ' + HYPH(k), stage: HJ[k].trin, lisa: Object.keys(HJ[k].ord), aim: (l) => HJA(HYPH(k))[l], hint: HJH, ...more });
const PAGES = {
  'G1-712': hyp(0, { root: { minH: 700 } }), 'G1-717': hyp(1), 'G1-721': hyp(2), 'G1-728': hyp(3),
  'G1-964': { fn: blyant, mode: 'blyant', short: 'sådan sidder jeg, og sådan holder jeg blyanten', stage: 1, aim: 'Eleven sidder godt, holder blyanten med tre fingre, lægger papiret skråt og følger linjer.', hint: 'Gå de fire punkter igennem, hver gang klassen skal skrive: fødder på gulvet, tre fingre, papiret skråt, hånd på papiret.' },
  'G1-731': { fn: paalinja, mode: 'linje', short: 'bogstaverne på linjen', stage: 1, aim: 'Eleven begynder bogstaverne det rigtige sted og sætter dem på linjen.', hint: 'Skriv først bogstavet stort i luften, og sig retningen højt: ned, rundt, op.' },
  'K-732': { fn: trekk, mode: 'traek', short: 'træk lydene sammen', stage: 2, aim: 'Eleven holder på hver lyd og trækker lydene sammen til et ord.', hint: 'Før fingeren langsomt under bogstaverne, mens I siger lydene. Sig ordet hurtigt til sidst.' },
  'G1-713': { fn: forsteord, mode: 'foersteord', short: 'læs de første ord', stage: 2, aim: 'Eleven læser selv de første ord og finder det billede, der passer.', hint: 'Læs ordet, dæk billederne til, og spørg: Hvad stod der? Så er det læsningen, der giver svaret, ikke billedet.' },
  'G1-715': { fn: toforst, mode: 'toforst', short: 'to konsonanter først', stage: 7, aim: 'Eleven hører to konsonanter først i et ord, læser ordet og skriver begge bogstaver.', hint: 'Hvis eleven skriver sol for stol, så sig ordet langsomt, og spørg: Hvad hører du efter s?' },
  'G1-726': { fn: bdp, mode: 'bdp', short: 'b, d og p', stage: 5, aim: 'Eleven skelner mellem b, d og p, når den læser og skriver.', hint: 'Øv ét bogstav ad gangen, til det sidder fast. Det er almindeligt at bytte om på b og d i 1. klasse, og det går som regel over med øvelse.' },
  'G1-723': { fn: diktat, mode: 'diktat', short: 'diktat', stage: 12, aim: 'Eleven deler et ord i lyde og skriver ét bogstav for hver lyd.', hint: 'Diktaten er øvelse, ikke en prøve. Lad eleverne rette sammen efter hvert ord.' },
  'G1-729': { fn: langkort, mode: 'langkort', short: 'lang eller kort vokal', stage: 9, aim: 'Eleven hører, om vokalen er lang eller kort.', hint: 'Prøv at sige ordet med forkert længde: bil med kort i, bus med langt u. Så hører børnene, hvad der er rigtigt.' },
};
const build = D.builder(PAGES);
module.exports = { PAGES, build, LK, PAR, BDP, TO, DIK, DUT, FW, BLEND, near, HAND };
