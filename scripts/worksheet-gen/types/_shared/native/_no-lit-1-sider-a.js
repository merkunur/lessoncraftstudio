/**
 * _no-lit-1-sider-a.js: Norwegian 1. trinn pages on words, letters and handwriting that are no letter lessons (Batch no-lit-1,
 * Daily Teaching System, 2026-12-22): the four lessons of hjerteord, pencil grip, the letters on the line, blending, the first
 * words, two consonants at the start, b d p, the dictation, long and short vowel. Everything a child reads is readable at the steg
 * of the lesson (scripts/readers/scope.no.js).
 */
'use strict';
const D = require('./_no-lit-1-deler.js');
const { X, P, W, T, esc, H2, pc, rowCard, svgBox, wpick, ppick, textCard, ring, again, mix, arrow, sjekk } = D;
const L = require('./_no-lit-1-bokstaver.js');
const HJ = require('../../../data/literacy/no-lit-1-hjerteord.js');
const TP = require('../../../primitives/trace-path.js');
const PICS = Object.keys(P);

/* ================================================================ hjerteord: G1-712, G1-717, G1-721, G1-728 */
const heartSvg = (s = 13) => `<svg width="${s}" height="${s}" viewBox="0 0 20 20" style="display:block"><path d="M10 17.5 C2 11.5 1.5 8.5 1.5 6.8 A4.3 4.3 0 0 1 10 5.4 A4.3 4.3 0 0 1 18.5 6.8 C18.5 8.5 18 11.5 10 17.5 Z" fill="${T.coral}"/></svg>`;
function heartWord(w, h, fs = 28, show = true) {
  const kids = [...w].map((c, i) => `<span style="display:inline-flex;flex-direction:column;align-items:center;gap:1px"><span style="font-size:${fs}px;line-height:${fs + 5}px">${esc(c)}</span><span style="height:13px;display:block">${show && h.includes(i) ? heartSvg() : ''}</span></span>`).join('');
  X.page().printed.push(w); return `<span class="no-t" data-dk-box data-no-heart="${esc(w)}" data-no-read="1" aria-label="${esc(w)}" style="display:inline-flex">${kids}</span>`;
}
function hjerteord(k) {
  const G = HJ[k], ORD = Object.keys(G.ord), many = ORD.length > 4;
  const box = (show) => X.row(ORD.map((w) => X.cream(heartWord(w, G.ord[w].h, many ? 25 : 32, show), Math.floor((W - (ORD.length - 1) * 7) / ORD.length), 62, 'justify-content:center;')).join(''), 7);
  return ({ level, v }, rng) => {
    let h = ''; const five = X.rot(ORD, v - 1).slice(0, 5);
    X.note('Et hjerteord er et ord vi må huske, fordi det ikke skrives helt slik det sies, eller fordi bokstavene ikke er lært ennå. Hjertet står under det vi må huske: ' + ORD.map((w) => G.ord[w].si).join('; ') + '.');
    if (G.dialekt) X.note(G.dialekt);
    if (level === 1) {
      h += box(true);
      h += X.sec('Finn ordet i raden. Sett ring rundt det.', () => five.map((w, i) => { const hits = 2 + ((v + i) % 3), cells = X.unpat(rng, Array.from({ length: hits }, () => ({ text: w, right: true })).concat(Array.from({ length: 7 - hits }, (_, q) => ({ text: G.likt[w][(q + v) % G.likt[w].length], right: false }))), (c) => c.right); return X.row(X.num(i) + `<div style="width:64px">${X.t(w, 23, { style: `color:${T.teal}` })}</div>` + X.multi(cells, { h: 36, minW: 68, fs: 21, pad: 4, gap: 7, wrap: false, read: false, calc: 'finnord:' + w, keyText: `${hits} ganger ${w}` }), 8); }).join(''), { gap: 6 });
      h += X.sec('Spor ordet, og skriv det selv.', () => X.grid(X.rot(ORD, v - 1).slice(0, many ? 6 : 4).map((w) => X.letterLane(w, { h: 54, w: H2, plain: true })), 2, 4), { gap: 5 });
      h += X.sec('Les setningene.', () => textCard(X.deal(G.les, 3, v, 'les', 1), { sz: 0, fs: 21 }));
    } else if (level === 2) {
      h += box(true);
      const n = many ? 6 : 4, it = X.rot(X.deal(ORD, ORD.length, 1, 'l'), v - 1).slice(0, n), pos = X.positions(rng, n, 3), said = [];
      h += X.sec('Lytt. Sett ring rundt ordet du hører.', () => X.grid(it.map((w, i) => { said.push(w); const o = X.place(rng, w, X.deal(ORD.filter((x) => x !== w), 2, v + i, 'a' + w, 1), pos[i]); return X.card(X.row(X.num(i) + X.pick(o.opts, o.right, { fs: 21, h: 36, minW: 72, pad: 6, calc: 'lytt' }), 10), H2, 50, 'padding:0 12px;'); }), 2, 6)); X.readAloud('Si ordene', X.rows(said, ' · '));
      const g = gapSet(G, 4, v), p2 = X.positions(rng, 4, 3);
      h += X.sec('Hvilket ord mangler? Sett ring rundt det.', () => g.map(([s, r, ws], i) => rowCard(i, `<div style="width:330px">${s.length > 26 ? X.p(s.replace('_', '____'), 330, 19, { lh: 23 }) : X.t(s.replace('_', '____'), 21)}</div>` + wpick(rng, r, ws, p2[i], { calc: 'mangler:' + s, minW: 78 }), 54)).join(''), { gap: 6 });
      h += X.sec('Skriv ordene.', () => X.grid(X.rot(ORD, v).slice(0, 4).map((w) => X.word1(w, { h: 52, w: H2 })), 2, 4));
    } else {
      h += box(false);
      const six = X.rot(ORD, v - 1).slice(0, Math.min(4, ORD.length));
      h += X.sec('Tegn hjerter under det du må huske.', () => X.row(six.map((w) => X.card(X.open(`${w}: ${G.ord[w].h.map((i) => w[i]).join('')}`, X.col(X.t(w, 32, { style: 'letter-spacing:5px' }) + '<div style="height:20px"></div>', 0, 'align-items:center'), 'huskes:' + w), Math.floor((W - 24) / 4), 78, 'justify-content:center;')).join(''), 8));
      h += X.sec('Les. Sett ring rundt ordene fra ruta øverst.', () => X.deal(G.les, 4, v, 'fin', 1).map((s, i) => rowCard(i, X.multi(s.replace(/[.!?]/g, '').split(' ').map((w) => ({ text: w, right: ORD.includes(w.toLowerCase()) })), { h: 38, minW: 36, fs: 20, pad: 9, gap: 8, wrap: false, justify: 'flex-start', calc: 'hjerter' }) + X.t(s.slice(-1), 22, { read: false }), 52)).join(''), { gap: 6 });
      const d = X.rot(X.deal(ORD, ORD.length, 1, 'd'), v + 1).slice(0, 4); X.readAloud('Diktat', d.map((w, i) => `${i + 1}. ${w}`).join('   '));
      h += X.sec('Lytt godt. Skriv hjerteordet du hører.', () => { X.pushKey(`${X.page().sec}a`, d.join(', ')); return X.grid(d.map((w, i) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:14px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: (W - 60) / 2, h: 50, write: w }), 6)), 2, 5); });
      h += X.sec('Skriv en setning med ett av ordene.', () => X.lines(1, { h: 54 }));
    }
    return h;
  };
}
/** four sentences that ask for four different words as far as the bank goes */
function gapSet(G, n, v) { const all = X.rot(X.deal(G.gap, 99, 1, 'gap'), (v - 1) * 3), out = []; for (const x of all) if (out.length < n && !out.some((y) => y[1].toLowerCase() === x[1].toLowerCase())) out.push(x); for (const x of all) if (out.length < n && !out.includes(x)) out.push(x); return out; }
const HJA = (words) => ({ 1: `Eleven kjenner igjen hjerteordene ${words} blant ord som ligner, og skriver dem.`, 2: `Eleven leser hjerteordene ${words} og velger det som passer i setningen.`, 3: `Eleven vet hva vi må huske i ordene ${words}, leser dem i setninger og skriver dem uten å se.` });
const HJH = 'Si ordet, tell lydene dere hører, og se etter hvor ordet er annerledes enn dere venter. Ta to ord om dagen: les, dekk over, skriv og sjekk.';

/* ================================================================ G1-964 sitting and the pencil */
const HOLD = { 'art:sitzen-gut': ['sitter godt', true], 'art:sitzen-schief': ['henger over bordet', false], 'art:stift-gut': ['tre fingre om blyanten', true], 'art:stift-faust': ['blyanten i neven', false] };
/** a sheet of paper lying slanted, with the pencil on the side of the hand that writes */
const paper = (right) => `<svg width="150" height="104" viewBox="0 0 150 104"><rect x="2" y="2" width="146" height="100" rx="8" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2"/><g transform="rotate(${right ? -22 : 22} 75 52)"><rect x="47" y="16" width="56" height="74" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>${[30, 42, 54].map((y) => `<path d="M54 ${y} H96" stroke="${T.grid}" stroke-width="2"/>`).join('')}</g><g transform="translate(${right ? 104 : 46} 76) scale(${right ? 1 : -1} 1)"><path d="M-10 -10 L14 14" stroke="${T.coral}" stroke-width="6" stroke-linecap="round"/><path d="M-13 -13 L-9 -9" stroke="${T.ink}" stroke-width="4" stroke-linecap="round"/></g></svg>`;
const LINJER = { 1: ['wave', 'zigzag', 'bumps', 'mountains', 'castle', 'line'], 2: ['loops', 'castle', 'mountains', 'bumps', 'circles', 'cups', 'zigzag'], 3: ['loops', 'slash', 'circles', 'cross', 'castle', 'wave', 'eight', 'cups', 'backslash'] };
function blyant({ level, v }, rng) {
  let h = '';
  const pair = (a, b, i, sz) => { const right = (v + i) % 2; const o = right ? [b, a] : [a, b]; return X.card(X.row(X.num(i) + X.pick(o.map((k) => ({ html: X.fig(k, sz), text: HOLD[k][0] })), right, { h: sz + 12, minW: sz + 20, pad: 2, gap: 14, cls: 'no-pos', calc: 'hold' }), 12), H2, sz + 26, 'padding:0 12px;'); };
  const lanes = (n, lh) => X.deal(LINJER[level], n, v, 'bane' + level, 1).map((s) => svgBox(TP.strokeLane({ stroke: s, w: W, h: lh, reps: level === 3 ? 6 : 4 }).svg, W, lh, ` data-lc-open="1" data-no-stroke="${s}"`)).join('');
  if (level === 1) {
    h += X.sec('Hvem gjør det slik vi øver på? Sett ring rundt ett bilde i hver rute.', () => X.row(pair('art:sitzen-gut', 'art:sitzen-schief', 0, 106) + pair('art:stift-gut', 'art:stift-faust', 1, 106), 10));
    h += X.sec('Hvilken hånd skriver du med? Legg arket på skrå, som på bildet.', () => X.row([1, 0].map((r) => X.cream(X.row(svgBox(paper(r), 150, 104) + X.small(r ? 'høyre hånd' : 'venstre hånd'), 14), H2, 134, 'justify-content:center;')).join(''), 10));
    h += X.sec('Følg linjene. Begynn til venstre, ved prikken.', () => lanes(3, 86));
  } else if (level === 2) {
    const all = X.unpat(rng, Object.keys(HOLD), (k) => HOLD[k][1]);
    h += X.sec('Hvem gjør det slik vi øver på? Sett ring rundt to bilder.', () => X.multi(all.map((k) => ({ html: X.fig(k, 108), text: HOLD[k][0], right: HOLD[k][1] })), { h: 122, minW: 150, pad: 2, calc: 'hold', style: `width:${W}px` }));
    h += X.sec('Er du klar til å skrive? Gjør det, og fargelegg ringen.', () => { X.readAloud('Les høyt, og gjør det sammen', '1. Føttene mine står i gulvet.\n2. Jeg holder blyanten med tre fingre.\n3. Arket ligger på skrå.\n4. Den andre hånda holder arket.'); return sjekk(['føtter i gulvet', 'tre fingre', 'arket på skrå', 'hånda på arket'], 52); });
    h += X.sec('Følg linjene. Løft blyanten så lite du kan.', () => lanes(4, 78));
  } else {
    const it = mix(rng, Object.keys(HOLD));
    const SI = { 'art:sitzen-gut': 'Dette barnet sitter godt, med rett rygg og rolige skuldre.', 'art:stift-gut': 'Denne hånda holder blyanten med tre fingre.', 'art:sitzen-schief': 'Dette barnet henger over bordet.', 'art:stift-faust': 'Denne hånda holder blyanten i neven.' };
    const say = X.rot(Object.keys(SI), v); X.readAloud('Les høyt', say.map((k, i) => `${i + 1}. ${SI[k]}`).join('\n'));
    h += X.sec('Lytt. Hvilket bilde hører til setningen? Skriv tallet.', () => X.row(it.map((k) => X.card(X.col(X.fig(k, 124) + X.ans(say.indexOf(k) + 1, { w: 42, h: 38 }), 8, 'align-items:center'), 160, 196, 'justify-content:center;')).join(''), 11));
    h += X.sec('Følg linjene. Hvilken rad er du mest fornøyd med? Tegn en stjerne ved den.', () => lanes(5, 78), { gap: 7 });
  }
  X.note('Arket på skrå: den som skriver med høyre hånd, legger toppen av arket mot venstre; den som skriver med venstre hånd, legger toppen mot høyre. Begge hender er like riktige. Be aldri et barn bytte hånd.');
  return h;
}

/* ================================================================ G1-731 letters on the line: s o l i (steg 1, before e r m) */
const HAND = { ord: ['sol', 'is', 'sil', 'lo', 'si'], par: ['is i sol', 'sil sol is', 'lo sol lo', 'si is', 'is sil is'] };
const shifted = (c, dy, w, h) => { const s = TP.strokeWordLane({ text: c, w, h, glyphH: Math.round(h * 0.56), reps: 1, stack: true, align: 'center' }).svg; return dy ? s.replace(/(<g transform="translate\([\d.]+ )(-?[\d.]+)(\) scale)/, (m, a, y, b) => a + (Number(y) + dy) + b) : s; };
function paalinja({ level, v }, rng) {
  let h = '';
  const onLine = (n) => { const cs = X.rot(['s', 'o', 'l', 'i'], v - 1).concat(X.rot(['l', 's', 'i', 'o'], v)).slice(0, n), pos = X.positions(rng, n, 3); return X.sec('Hvilken bokstav står riktig på linja? Sett ring rundt den.', () => X.grid(cs.map((c, i) => { const w = 78, hh = 62, o = X.place(rng, [0, 'riktig på linja'], [[-10, 'for høyt oppe'], [10, 'under linja']], pos[i]); return X.card(X.row(X.num(i) + X.pick(o.opts.map(([d, s]) => ({ html: svgBox(shifted(c, d, w, hh), w, hh), text: s })), o.right, { h: hh + 8, minW: w + 8, pad: 2, gap: 6, cls: 'no-pos', calc: 'linje', keyText: ['til venstre', 'i midten', 'til høyre'][o.right] }), 8), H2, hh + 20, 'padding:0 8px;'); }), 2, 6)); };
  const lanes = (cs, lh) => X.sec('Skriv bokstavene. Pila viser hvor du begynner.', () => cs.map((c) => L.writeLane(c, lh)).join(''), { gap: 4 });
  if (level === 1) { h += onLine(6); h += lanes(X.rot(['s', 'o', 'l', 'i'], v - 1), 68); } else if (level === 2) {
    h += lanes(X.rot(['i', 'l', 'o', 's'], v - 1), 64);
    h += X.sec('Skriv av ordene. Alle bokstavene skal stå på linja.', () => X.rot(HAND.ord, v - 1).slice(0, 4).map((w) => X.word1(w, { h: 64 })).join(''), { gap: 5 });
    X.note('L er den eneste høye bokstaven her: den går helt opp. De andre små bokstavene går til den stiplede linja, og i har prikken over.');
  } else {
    h += X.sec('Skriv av ordene. Hvor høy er hver bokstav?', () => X.rot(['is', 'sol', 'lo', 'sil', 'si'], v - 1).map((w) => X.word1(w, { h: 58 })).join(''), { gap: 5 });
    h += X.sec('Skriv av ordene. La det være mellomrom mellom dem.', () => X.word1(X.nth(HAND.par, v), { h: 58 }) + X.lines(2, { h: 58 }), { gap: 5 });
    h += X.sec('Se på ordene dine. Fargelegg ringen når det stemmer.', () => sjekk(['bokstavene står på linja', 'l er høy', 'ordene har mellomrom'], 48));
  }
  X.note('Arket bruker bare bokstavene s, o, l og i, som er lært nå. Den stiplede linja viser hvor høye de små bokstavene er. Følg skrivemåten klassen har valgt; formene her er vanlig trykkskrift.');
  return h;
}

/* ================================================================ K-732 blend: s-o-l */
const BLEND = { bilde: ['sol', 'is', 'ris', 'sel', 'lim', 'esel', 'rose'], ord: ['sol', 'is', 'ris', 'sel', 'lim', 'mel', 'mor', 'mil', 'lese', 'rose', 'esel', 'sil', 'ro', 'le', 'mer', 'mose', 'leser'] };
const train = (w, fs = 28) => X.row(L.parts(w).map((c, i) => (i ? `<span data-dk-box style="display:block;width:12px;height:3px;background:${T.teal}"></span>` : '') + `<span class="no-cell" data-dk-box style="width:40px;height:44px;font-size:${fs}px">${esc(c)}</span>`).join(''), 3);
function trekk({ level, v }, rng) {
  let h = ''; X.note('Hold lyden til neste lyd kommer: sssooolll. Ingen pause mellom lydene. Alle ordene har lang vokal og bare bokstavene s, o, l, i, e, r og m.');
  const lure = (w, k) => near(w, BLEND.ord, 2, v + k);
  if (level === 1) {
    const it = X.rot(X.deal(BLEND.bilde, 7, 1, 'tb'), (v - 1) * 2).slice(0, 6), pos = X.positions(rng, 6, 3); X.names(BLEND.bilde);
    h += X.sec('Trekk lydene sammen. Hvilket bilde passer? Sett ring rundt.', () => it.map((w, i) => rowCard(i, `<div style="width:270px;display:flex">${train(w)}</div>` + arrow + ppick(rng, w, X.deal(BLEND.bilde.filter((x) => x !== w), 2, v + i, 'x' + w), pos[i], { sz: 54, calc: 'trekk:' + w }), 74, W, 'gap:18px')).join(''), { gap: 6 });
    const two = X.rot(BLEND.bilde, v).slice(0, 2);
    h += X.sec('Skriv ordet.', () => X.row(two.map((w) => X.word1(w, { w: H2, h: 58, trace: true })).join(''), 10));
  } else if (level === 2) {
    const it = X.deal(BLEND.ord, 6, v, 't2'), pos = X.positions(rng, 6, 3);
    h += X.sec('Trekk lydene sammen. Hvilket ord blir det? Sett ring rundt.', () => it.map((w, i) => rowCard(i, `<div style="width:270px;display:flex">${train(w)}</div>` + arrow + wpick(rng, w, lure(w, i), pos[i], { fs: 23, h: 42, minW: 84, calc: 'trekk:' + w }), 62, W, 'gap:18px')).join(''), { gap: 6 });
    const d = X.deal(['sol', 'ris', 'sel', 'rose', 'is', 'esel'], 3, v, 'te'); X.note('I tegneoppgaven leser eleven ordet først. Tegningen viser om ordet er forstått.');
    h += X.sec('Les ordet. Tegn det.', () => X.row(d.map((w) => X.card(X.col(X.t(w, 24) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(195, 118, '')}</div>`, 6, 'align-items:center'), 219, 168, 'justify-content:center;')).join(''), 9));
  } else {
    const it = X.rot(X.deal(BLEND.ord, 99, 1, 't3'), (v - 1) * 4).slice(0, 5);
    h += X.sec('Trekk lydene sammen. Skriv ordet.', () => it.map((w, i) => rowCard(i, `<div style="width:270px;display:flex">${train(w)}</div>` + arrow + X.open(w, X.lines(1, { w: 270, h: 54, write: w }), 'trekk:' + w), 64, W, 'gap:18px')).join(''), { gap: 6 });
    const m = X.rot(X.deal(BLEND.bilde, 99, 1, 'm3'), (v - 1) * 2).filter((w) => !it.includes(w)).slice(0, 2).concat(X.rot(BLEND.bilde, v)).filter((w, i, a) => a.indexOf(w) === i).slice(0, 4); X.names(m);
    h += X.sec('Lydene står i feil rekkefølge. Skriv ordet til bildet.', () => X.grid(m.map((w) => { let q; const c = L.parts(w); do q = mix(rng, c); while (q.join('') === w); return X.card(X.row(pc(w, 52) + X.row(q.map((x) => X.t(x, 24)).join(''), 9, 'width:92px') + X.sounds(c, [], { h: 40, w: 32, even: true }), 12), H2, 66, 'padding:0 12px;'); }), 2, 6));
    X.pushKey(`${X.page().sec + 1}a`, 'elevens egne ord, for eksempel sol, is, ro, le, lese'); h += X.sec('Lag egne ord av bokstavene s, o, l, i, e, r og m.', () => X.lines(2, { h: 54 }));
  }
  return h;
}
const LEV = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
const near = (w, pool, n, k) => pool.filter((x) => x !== w && !L.same(x, w)).map((x) => [x, LEV(w, x) * 10 + (X.hash(x + w + k) % 9)]).sort((a, b) => a[1] - b[1]).slice(0, n).map((x) => x[0]);

/* ================================================================ G1-713 the first words */
const FW = ['sol', 'is', 'ris', 'sel', 'lim', 'esel', 'rose'];
const FWORD = ['sol', 'is', 'ris', 'sel', 'lim', 'esel', 'rose', 'mel', 'mor', 'mil', 'sil', 'lese', 'mose', 'ror', 'ler', 'ser'];
function forsteord({ level, v }, rng) {
  let h = ''; X.names(FW); X.note('Mel, mor og mil har ikke bilde på arket, men kan leses. La eleven lese ordet høyt før bildet velges.');
  if (level === 1) {
    const it = X.rot(X.deal(FW, 9, 1, 'f1'), (v - 1) * 2).slice(0, 6), pos = X.positions(rng, 6, 3);
    h += X.sec('Les ordet. Sett ring rundt bildet.', () => it.map((w, i) => rowCard(i, `<div style="width:170px;display:flex">${X.t(w, 32)}</div>` + ppick(rng, w, X.deal(FW.filter((x) => x !== w), 2, v + i, 'y' + w), pos[i], { sz: 62, calc: 'ordbilde:' + w, gap: 22 }), 80, W, 'gap:30px')).join(''), { gap: 6 });
    h += X.sec('Les flere ord.', () => X.cream(X.deal(['mor', 'mel', 'mil', 'lese', 'ser', 'ler', 'mose', 'sil'], 5, v, 'fl').map((w) => X.t(w, 25)).join(''), W, 50, 'justify-content:space-around;'));
  } else if (level === 2) {
    const it = X.rot(X.deal(FW, 9, 1, 'f2'), (v - 1) * 2).slice(0, 6), pos = X.positions(rng, 6, 3);
    h += X.sec('Les ordene. Sett ring rundt ordet til bildet.', () => X.grid(it.map((w, i) => X.card(X.row(pc(w, 60) + wpick(rng, w, near(w, FWORD, 2, v + i), pos[i], { fs: 21, h: 38, minW: 66, pad: 7, calc: 'bilde:' + w }), 8), H2, 76, 'padding:0 10px;')), 2, 7));
    h += X.sec('Les ordet, og skriv det flere ganger.', () => X.rot(FW, v).slice(0, 3).map((w) => X.word1(w, { h: 56 })).join(''), { gap: 5 });
    h += X.sec('Les ordet. Tegn det.', () => X.row(X.deal(['mor', 'sol', 'rose', 'is', 'sel'], 2, v, 'tg').map((w) => X.row(X.t(w, 26) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(H2 - 80, 116, '')}</div>`, 12, `width:${H2}px;justify-content:space-between`)).join(''), 10));
  } else {
    const it = X.rot(X.deal(FW, 9, 1, 'f3'), (v - 1) * 2).slice(0, 6);
    h += X.sec('Skriv ordet til bildet.', () => X.grid(it.map((w) => X.card(X.row(pc(w, 58) + X.sounds(L.parts(w), [], { h: 42, w: 42, even: true }), 14), H2, 72, 'padding:0 12px;')), 2, 6));
    const S = [['Jeg ser en sel.', 'sel'], ['Jeg ser en rose.', 'rose'], ['Mor ser en sol.', 'sol'], ['Siri ser is.', 'is'], ['Emil ser en sel.', 'sel'], ['Siri og mor ser en rose.', 'rose']], all = X.rot(X.deal(S, 9, 1, 'fs'), v - 1), s3 = all.filter((x, i) => all.findIndex((y) => y[1] === x[1]) === i).slice(0, 3), pos = X.positions(rng, 3, 3);
    h += X.sec('Les setningen. Sett ring rundt bildet som passer.', () => X.firstTogether(s3.map((x) => x[0])) + s3.map(([s, w], i) => rowCard(i, `<div style="width:300px">${X.t(s, 23)}</div>` + ppick(rng, w, X.deal(FW.filter((x) => x !== w), 2, v + i, 'q' + s), pos[i], { sz: 52, calc: 'setbilde:' + s }), 70)).join(''), { gap: 6 });
    const d = X.rot(['mor', 'mel', 'mil', 'sil', 'lese', 'ser'], v).slice(0, 4); X.readAloud('Diktat', d.map((w, i) => `${i + 1}. ${w}`).join('   '));
    h += X.sec('Lytt godt. Skriv ordene du hører.', () => { X.pushKey(`${X.page().sec}a`, d.join(', ')); return X.grid(d.map((w, i) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:14px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: (W - 60) / 2, h: 50, write: w }), 6)), 2, 5); });
  }
  return h;
}

/* ================================================================ G1-715 two consonants at the start (steg 4) */
const TO = { tr: ['tre', 'traktor', 'tromme', 'trompet', 'trapp'], st: ['stol', 'stige'], br: ['brev', 'brød', 'bru'], sk: [], gr: ['gris', 'gryte'], kr: ['krone', 'krabbe', 'kråke'], fr: ['frosk'], dr: ['drage'], sn: ['snegle'], kn: ['kniv'], sp: ['spade'], fl: ['fly', 'flagg'], bl: ['blyant', 'blomst', 'blåbær'], gl: ['globus', 'glass'] };
const TWO = ['tre', 'stol', 'stor', 'brev', 'bror', 'bra', 'stå', 'sti', 'trane', 'svane', 'smil', 'smal', 'blå', 'snor', 'står', 'tror', 'blir'];
function toforst({ level, v }, rng) {
  let h = ''; X.note('Vi hører to lyder før vokalen: t-r-e. Si ordet sakte og legg fram to brikker. Mange sier bl og gl med tykk l; begge måter er riktige.');
  const KNOWN = ['tr', 'st', 'br'], pics = (k) => TO[k];
  if (level === 1) {
    const it = X.unpat(rng, X.rot(TO.tr, v).slice(0, 3).concat(TO.st, X.rot(TO.br, v).slice(0, 3)).map((w) => [w, KNOWN.find((k) => TO[k].includes(w))]), (x) => x[1] === 'tr'), pos = X.positions(rng, it.length, 3); X.names(it.map((x) => x[0]));
    h += X.sec('Hvilke to bokstaver begynner ordet med? Sett ring rundt.', () => X.grid(it.map(([w, k], i) => X.card(X.row(pc(w, 66) + wpick(rng, k, KNOWN.filter((x) => x !== k), pos[i], { fs: 23, h: 40, minW: 58, read: false, calc: 'start:' + w }), 14), H2, 82, 'padding:0 12px;')), 2, 6));
    h += X.sec('Les ordene.', () => X.cream(X.deal(['tre', 'stol', 'brev', 'stor', 'bra', 'bror', 'sti', 'stå'], 5, v, 'l1').map((w) => X.t(w, 25)).join(''), W, 48, 'justify-content:space-around;'));
    h += X.sec('Spor ordet, og skriv det selv.', () => X.rot(['tre', 'stol', 'brev', 'stor', 'sti'], v).slice(0, 2).map((w) => X.letterLane(w, { h: 56, plain: true })).join(''), { gap: 5 });
  } else if (level === 2) {
    const pool = ['tre', 'stol', 'brev', 'snegle', 'støvler', 'trompet', 'blyant', 'blåbær', 'trapp', 'stige', 'blomst', 'snømann', 'tromme'], it = X.rot(X.deal(pool, 99, 1, 'to2'), (v - 1) * 4).slice(0, 6); X.names(it);
    h += X.sec('Hvilke to bokstaver mangler? Skriv dem.', () => X.grid(it.map((w) => { const c = L.parts(w), given = c.map((_, i) => i).filter((i) => i > 1); return X.card(X.row(pc(w, 58) + X.sounds(c, given, { h: 42, w: c.length > 5 ? 30 : 34, calc: `toforst:${w}:${given.join('')}` }), 14), H2, 72, 'padding:0 12px;'); }), 2, 6));
    X.note('I oppgave 1 skriver eleven bare bokstaver klassen har lært. Resten av ordet står der allerede, også bokstaver som er nye.');
    const rd = X.deal(TWO, 4, v, 'to2l'), pos = X.positions(rng, 4, 3); X.readAloud('Si ordene', X.rows(rd, ' · '));
    h += X.sec('Lytt. Sett ring rundt ordet du hører.', () => X.grid(rd.map((w, i) => X.card(X.row(X.num(i) + wpick(rng, w, decoy2(w, v + i), pos[i], { fs: 21, h: 38, minW: 70, pad: 7, calc: 'lytt' }), 10), H2, 54, 'padding:0 12px;')), 2, 6));
    h += X.sec('Les ordet, og skriv det flere ganger.', () => X.rot(['stol', 'brev', 'tre', 'bror', 'stor', 'svane'], v).slice(0, 3).map((w) => X.word1(w, { h: 54 })).join(''), { gap: 5 });
  } else {
    const S = [['Siri ser et stort tre.', 'tre'], ['Nora tar et brev.', 'brev'], ['Her er en blå stol.', 'stol'], ['Vera er i et tre.', 'tre'], ['Ali leser et brev.', 'brev']];
    const w6 = X.rot(X.deal(['stol', 'tre', 'brev', 'snegle', 'støvler', 'blyant', 'blåbær', 'stige', 'trompet'], 99, 1, 'to3'), (v - 1) * 4).slice(0, 4); X.names(w6);
    h += X.sec('Si ordet lyd for lyd. Skriv bokstavene som mangler.', () => X.grid(w6.map((w) => X.card(X.row(pc(w, 58) + X.sounds(L.parts(w), L.parts(w).map((c, i) => ('soliermatnåvb'.includes(c) ? -1 : i)).filter((i) => i >= 0), { h: 42, w: w.length > 5 ? 30 : 34 }), 14), H2, 72, 'padding:0 12px;')), 2, 6));
    const s2 = X.rot(S, v - 1).filter((x, i, a) => a.findIndex((y) => y[1] === x[1]) === i).slice(0, 3), pos = X.positions(rng, s2.length, 3);
    h += X.sec('Les setningen. Sett ring rundt bildet som passer.', () => X.firstTogether(s2.map((x) => x[0])) + s2.map(([s, w], i) => rowCard(i, `<div style="width:320px">${X.t(s, 22)}</div>` + ppick(rng, w, X.deal(['stol', 'brev', 'krone', 'stige', 'bil', 'båt', 'tre'].filter((x) => x !== w && !s.includes(x)), 2, v + i, s), pos[i], { sz: 52, calc: 'setbilde:' + s }), 70)).join(''), { gap: 6 });
    const d = X.rot(['stor', 'bror', 'smil', 'sti', 'bra', 'snor', 'blå', 'stå'], v * 3).slice(0, 4); X.readAloud('Diktat', d.map((w, i) => `${i + 1}. ${w}`).join('   '));
    h += X.sec('Lytt godt. Skriv ordene du hører.', () => { X.pushKey(`${X.page().sec}a`, d.join(', ')); return X.grid(d.map((w, i) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:14px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: (W - 60) / 2, h: 52, write: w }), 6)), 2, 5); });
  }
  return h;
}
/** decoys: one that has lost a consonant (sti, si), one as long as the word (sti, stiv), so length tells nothing */
const TRIP = { tre: ['te', 'bre'], stol: ['sol', 'stor'], stor: ['sor', 'stol'], brev: ['rev', 'bever'], bror: ['ror', 'stor'], bra: ['ra', 'bar'], 'stå': ['så', 'står'], sti: ['si', 'stiv'], trane: ['rane', 'svane'], svane: ['vane', 'trane'], smil: ['mil', 'smal'], smal: ['mal', 'smil'], 'blå': ['lå', 'blåse'], snor: ['nor', 'stor'], 'står': ['sår', 'svar'], tror: ['tor', 'bror'], blir: ['lir', 'blar'] };
const decoy2 = (w) => TRIP[w];

/* ================================================================ G1-726 b, d and p (steg 7) */
const BDP = { b: ['bil', 'båt', 'ball', 'banan', 'bever', 'bok', 'buss', 'bjørn', 'bøtte', 'brev'], d: ['dør', 'drage', 'delfin', 'dukke'], p: ['pute', 'pølse', 'panda', 'penn', 'pensel', 'potet', 'plomme'] };
const BDPO = ['bil', 'bok', 'båt', 'dør', 'pute', 'spade', 'ape', 'brev', 'drage', 'pære'];
const stam = (c) => svgBox(TP.strokeWordLane({ text: c, w: 70, h: 66, glyphH: 37, reps: 1, stack: true, align: 'center' }).svg, 70, 66);
function bdp({ level, v }, rng) {
  let h = '';
  X.note('B og p sies helt foran, med leppene. D sies med tunga bak tennene. Huskeregel: ved b kommer streken først og magen etterpå, ved d kommer magen først og streken etterpå, ved p går streken ned under linja. La gjerne klassen lage sin egen regel med hendene.');
  h += X.row([['b', 'streken først, så magen'], ['d', 'magen først, så streken'], ['p', 'streken går ned']].map(([c, s]) => X.cream(X.row(stam(c) + X.small(s, 120), 10), (W - 16) / 3, 80, 'justify-content:center;')).join(''), 8);
  const which = (n) => { const it = X.unpat(rng, ['b', 'd', 'p'].flatMap((c, i) => X.rot(BDP[c], (v - 1) * 2 + i).slice(0, n / 3).map((w) => [w, c])), (x) => x[1] === 'b'), pos = X.positions(rng, n, 3); X.names(it.map((x) => x[0])); return X.sec('Hva begynner ordet med: b, d eller p? Sett ring rundt.', () => X.grid(it.map(([w, c], i) => X.card(X.row(pc(w, 58) + wpick(rng, c, ['b', 'd', 'p'].filter((x) => x !== c), pos[i], { fs: 24, h: 40, minW: 46, pad: 4, read: false, calc: 'start1:' + w }), 14), (W - 16) / 3 > 215 && n === 9 ? (W - 16) / 3 : H2, 74, 'padding:0 10px;')), n === 9 ? 3 : 2, 6)); };
  const spot = () => X.sec('Finn bokstaven i raden. Sett ring rundt den.', () => ['b', 'd', 'p'].map((c, i) => { const hits = 3 + ((v + i) % 3), dec = ['b', 'd', 'p'].filter((x) => x !== c), cells = X.unpat(rng, Array.from({ length: hits }, () => ({ text: c, right: true })).concat(Array.from({ length: 10 - hits }, (_, k) => ({ text: dec[(k + v) % 2], right: false }))), (x) => x.right); return X.row(`<span class="no-t" data-dk-box style="font-size:26px;line-height:32px;color:${T.teal};width:30px;text-align:center">${c}</span>` + X.multi(cells, { h: 36, minW: 52, fs: 25, wrap: false, gap: 8, read: false, calc: 'finn:' + c, keyText: `${hits} ganger ${c}`, style: `width:${W - 40}px` }), 8); }).join(''), { gap: 6 });
  if (level === 1) { h += spot(); h += which(6); h += X.sec('Skriv b, d og p.', () => ['b', 'd', 'p'].map((c) => X.letterLane(c, { h: 50, reps: 6, empty: 3 })).join(''), { gap: 4 }); } else if (level === 2) {
    h += which(6);
    const it = X.rot(X.deal(BDPO, 99, 1, 'b2'), (v - 1) * 4).slice(0, 4), pos = X.positions(rng, 4, 3); X.names(it);
    const sw = (w) => { const c = [...w].find((x) => 'bdp'.includes(x)); return ['b', 'd', 'p'].filter((x) => x !== c).map((x) => w.replace(c, x)); };
    h += X.sec('Hvilket ord passer til bildet? Sett ring rundt.', () => X.grid(it.map((w, i) => X.card(X.row(pc(w, 54) + wpick(rng, w, sw(w), pos[i], { fs: 20, h: 38, minW: 68, pad: 6, read: false, calc: 'rett:' + w }), 9), H2, 68, 'padding:0 9px;')), 2, 6));
    h += X.sec('Les ordet, og skriv det flere ganger.', () => X.rot(['bil', 'dag', 'pose', 'bok', 'dør', 'pute'], v).slice(0, 3).map((w) => X.word1(w, { h: 48 })).join(''), { gap: 2 });
  } else {
    const it = X.rot(X.deal(['bil', 'bok', 'båt', 'dør', 'drage', 'delfin', 'pute', 'potet', 'panda', 'spade', 'brev'], 99, 1, 'b3'), (v - 1) * 3).slice(0, 6); X.names(it);
    h += X.sec('Hvilken bokstav mangler: b, d eller p? Skriv den.', () => X.grid(it.map((w) => { const c = L.parts(w), k = c.findIndex((x) => 'bdp'.includes(x)); return X.card(X.row(pc(w, 56) + X.sounds(c, c.map((_, i) => i).filter((i) => i !== k), { h: 42, w: c.length > 5 ? 30 : 34, calc: 'bdp:' + w, keyText: `${c[k]} (${w})` }), 12), H2, 70, 'padding:0 12px;'); }), 2, 6));
    const S = ['Bo har en blå bil.', 'Ida bader i dag.', 'Bestefar tar boka.', 'Pia har en pose.', 'Bamsen er bak døra.', 'Pusen spiser pølse.', 'Dina deler en potet.'];
    const s3 = X.rot(S, (v - 1) * 2).slice(0, 3);
    h += X.sec('Les. Sett ring rundt b og B, strek under d og D, og kryss over p og P.', () => s3.map((s, i) => { const n = (c) => [...s.toLowerCase()].filter((x) => x === c).length; return rowCard(i, X.open(['b', 'd', 'p'].filter(n).map((c) => `${n(c)} ${c}`).join(', '), X.t(s, 25, { style: 'letter-spacing:1.5px' }), 'tellbdp:' + s), 54); }).join(''), { gap: 6 });
    const d = X.rot(['bil', 'dag', 'pose', 'bade', 'pip', 'bad', 'dør', 'ape'], v * 3).filter((w) => !it.includes(w)).slice(0, 4); X.readAloud('Diktat', d.map((w, i) => `${i + 1}. ${w}`).join('   '));
    h += X.sec('Lytt godt. Skriv ordene du hører.', () => { X.pushKey(`${X.page().sec}a`, d.join(', ')); return X.grid(d.map((w, i) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:14px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: (W - 60) / 2, h: 50, write: w }), 6)), 2, 5); });
  }
  return h;
}

/* ================================================================ G1-723 the first dictation (steg 9) */
const DIK = ['sol', 'båt', 'kake', 'fly', 'stol', 'lampe', 'bil', 'ris', 'mus', 'hus', 'bok', 'sko', 'fisk', 'rose', 'måne', 'nese', 'lue', 'tre', 'brev', 'kanin', 'sofa', 'pære', 'gris', 'løve', 'hest', 'høne', 'dør', 'telt', 'krone', 'tiger', 'kniv', 'pute'];
const DUT = ['dag', 'lys', 'ny', 'ute', 'bade', 'rosa', 'blå', 'skole', 'lese', 'skrive', 'fin', 'stor', 'jul', 'by', 'gave', 'måne', 'snø', 'tur', 'leke', 'mat', 'spise', 'løpe', 'hage', 'film'];
const DSET = ['Vi leker ute i snøen.', 'Jeg ser en stor båt.', 'Hun har en fin lue.', 'Han leser en bok.', 'Vi bader i dag.', 'Mor har en rosa kake.'];
function diktat({ level, v }, rng) {
  let h = ''; X.note((level === 3 ? 'Ordene i oppgave 1' : 'Alle ordene') + ' er lydrette: hver lyd skrives med sin bokstav. Ingen har stum bokstav eller dobbel konsonant. Si ordet, la elevene si det, og gi tid til å lytte etter hver lyd.');
  const pics = X.rot(X.deal(DIK.filter((w) => P[w]), 99, 1, 'dp' + level), (v - 1) * 6), cell = (w, i, lh) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:18px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: (W - 60) / 2, h: lh, write: w }), 6);
  const dict = (n, salt, lh) => { const d = X.deal(DUT, n, v, salt); X.readAloud(`Diktat i oppgave ${X.page().sec + 1}`, d.map((w, i) => `${i + 1}. ${w}`).join('   ')); return X.sec('Lytt til ordet. Skriv det på linja.', () => { X.pushKey(`${X.page().sec}a`, d.join(', ')); return X.grid(d.map((w, i) => cell(w, i, lh)), 2, 5); }); };
  const boxes = (n, sz) => { const it = pics.slice(0, n); X.names(it); return X.sec('Si ordet lyd for lyd. Skriv én lyd i hver rute.', () => X.grid(it.map((w) => X.card(X.row(pc(w, sz) + X.sounds(L.parts(w), [], { h: 42, w: w.length > 4 ? 36 : 40, even: true }), 14), H2, sz + 16, 'padding:0 12px;')), 2, 6)); };
  if (level === 1) { h += boxes(6, 66); h += dict(4, 'd1', 60); h += X.sec('Les det du skrev. Fargelegg ringen når det stemmer.', () => sjekk(['jeg hørte alle lydene', 'jeg leste ordet etterpå'], 50)); } else if (level === 2) { h += boxes(4, 60); h += dict(8, 'd2', 56); h += X.sec('Les det du skrev. Fargelegg ringen når det stemmer.', () => sjekk(['jeg hørte alle lydene', 'jeg leste ordet etterpå', 'jeg rettet selv'], 50)); } else {
    h += dict(10, 'd3', 54); const s = X.rot(DSET, v - 1).slice(0, 2), hw = X.heartsIn(s, 0, 9); X.note(`I setningene er ${hw.length > 1 ? hw.slice(0, -1).join(', ') + ' og ' + hw[hw.length - 1] : hw[0]} hjerteord.`); X.readAloud('Setningene', s.map((x, i) => `${i + 1}. ${x}`).join('\n')); X.pushKey(`${X.page().sec + 1}a`, s.join(' '));
    h += X.sec('Lytt til setningen. Skriv den.', () => s.map((x, i) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:18px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: W - 28, h: 58, write: x }), 6)).join(''), { gap: 6 });
    h += X.sec('Les det du skrev. Fargelegg ringen når det stemmer.', () => sjekk(['stor bokstav først', 'mellomrom', 'punktum til slutt'], 50));
  }
  return h;
}

/* ================================================================ G1-729 long or short vowel (steg 10) */
const LK = { lang: ['sol', 'bil', 'båt', 'hus', 'mus', 'ku', 'bok', 'rev', 'dør', 'øre', 'løve', 'måne', 'nese', 'lue', 'gris', 'tre', 'kake', 'rose', 'ape', 'pære', 'fly', 'høne'], kort: ['katt', 'hatt', 'ball', 'sokk', 'buss', 'egg', 'penn', 'fisk', 'hest', 'ring', 'munn', 'glass', 'sopp', 'vott', 'telt', 'frosk', 'tann', 'mygg'] };
const PAR = [['tak', 'takk'], ['pen', 'penn'], ['bil', 'bille'], ['mat', 'matt'], ['hul', 'hull'], ['lek', 'lekk'], ['våt', 'vått'], ['søt', 'søtt'], ['fin', 'finn'], ['hvit', 'hvitt']];
const longBar = `<svg width="54" height="14" viewBox="0 0 54 14" style="display:block"><path d="M3 7 H51" stroke="${T.teal}" stroke-width="7" stroke-linecap="round"/></svg>`, dot = `<svg width="54" height="14" viewBox="0 0 54 14" style="display:block"><circle cx="27" cy="7" r="5.6" fill="${T.coral}"/></svg>`;
const lk = (long, o = {}) => X.pick([{ html: longBar, text: 'lang' }, { html: dot, text: 'kort' }], long ? 0 : 1, { h: 34, minW: 70, pad: 6, gap: 8, cls: 'no-pos', ...o });
function langkort({ level, v }, rng) {
  let h = X.cream(X.row(X.row(longBar + X.t('lang', 21, { read: false }), 10) + X.row(dot + X.t('kort', 21, { read: false }), 6), 70), W, 44, 'justify-content:center;');
  X.note('Lang vokal kan vi holde på: soool. Kort vokal hopper vi fort forbi: katt. La elevene dra hendene fra hverandre når vokalen er lang, og klappe når den er kort. Lengden kan være ulik i dialektene; si ordene slik dere pleier, og godta svaret som passer til det dere sier.');
  const lyd = (n, sz) => { const a = X.rot(X.deal(LK.lang, 99, 1, 'la' + level), (v - 1) * 4).slice(0, n / 2 + (v % 2)), b = X.rot(X.deal(LK.kort, 99, 1, 'ko' + level), (v - 1) * 4).slice(0, n / 2 - (v % 2)), it = X.unpat(rng, a.map((w) => [w, true]).concat(b.map((w) => [w, false])), (x) => x[1]); X.names(it.map((x) => x[0])); return X.sec('Si ordet. Er vokalen lang eller kort? Sett ring rundt tegnet.', () => X.grid(it.map(([w, l]) => X.card(X.col(pc(w, sz) + lk(l, { calc: 'lengde:' + w }), 6, 'align-items:center'), (W - 24) / 4, sz + 58, 'justify-content:center;')), 4, 8)); };
  if (level === 1) {
    h += lyd(12, 72);
    h += X.sec('Tegn ett ord med lang vokal og ett med kort vokal.', () => X.drawRow(['lang vokal', 'kort vokal'], 150));
  } else if (level === 2) {
    const p6 = X.rot(PAR, (v - 1) * 2).slice(0, 6), pos = X.positions(rng, 6, 2); X.readAloud('Si begge ordene i hver rad, to ganger', X.rows(p6.map(([a, b], i) => (pos[i] ? `${a} – ${b}` : `${b} – ${a}`))));
    h += X.sec('Lytt til to ord. Hvilket har kort vokal: det første eller det andre?', () => X.grid(p6.map(([a, b], i) => X.card(X.row(X.num(i) + X.pick([{ html: '1', text: 'det første' }, { html: '2', text: 'det andre' }], pos[i], { fs: 22, h: 40, minW: 66, gap: 14, calc: `kortest:${pos[i] ? a + '-' + b : b + '-' + a}`, keyText: `${pos[i] ? 'det andre' : 'det første'} (${b})` }), 14), (W - 16) / 3, 58, 'padding:0 12px;')), 3, 7));
    h += lyd(8, 70);
    h += X.sec('Skriv ordet. Sett strek under vokalen når den er lang, og prikk når den er kort.', () => { const w = X.rot(['sol', 'fisk', 'hus', 'telt', 'kam', 'rose', 'lam', 'måne'], (v - 1) * 2).slice(0, 2); X.pushKey(`${X.page().sec}a`, w.map((q) => `${q}: ${['fisk', 'telt', 'kam', 'lam'].includes(q) ? 'kort' : 'lang'}`).join(', ')); return X.row(w.map((q) => X.word1(q, { w: H2, h: 60 })).join(''), 10); });
  } else {
    const LL = ['sol', 'tog', 'bil', 'hus', 'mus', 'bok', 'tre', 'dag', 'lys', 'sko', 'låne', 'måne', 'sove', 'gå'], KK = ['lam', 'kam', 'rom', 'fem', 'klem', 'fisk', 'hest', 'telt', 'post', 'tom', 'kort', 'frosk'], it = X.unpat(rng, X.rot(LL, (v - 1) * 4).slice(0, 4 + (v % 2)).map((w) => [w, true]).concat(X.rot(KK, (v - 1) * 4).slice(0, 4 - (v % 2)).map((w) => [w, false])), (x) => x[1]);
    h += X.sec('Les ordet. Er vokalen lang eller kort? Sett ring rundt tegnet.', () => X.grid(it.map(([w, l], i) => X.card(X.row(`<div style="width:104px">${X.t(w, 26)}</div>` + lk(l, { calc: 'lengde:' + w, h: 36, minW: 78 }), 14), H2, 56, 'padding:0 16px;')), 2, 6));
    const p4 = X.rot(PAR, (v - 1) * 2 + 1).slice(0, 4), pos = X.positions(rng, 4, 2); X.readAloud('Si begge ordene i hver rad, to ganger', X.rows(p4.map(([a, b], i) => (pos[i] ? `${a} – ${b}` : `${b} – ${a}`))));
    h += X.sec('Lytt til to ord. Hvilket har kort vokal: det første eller det andre?', () => X.grid(p4.map(([a, b], i) => X.card(X.row(X.num(i) + X.pick([{ html: '1', text: 'det første' }, { html: '2', text: 'det andre' }], pos[i], { fs: 22, h: 38, minW: 66, gap: 14, calc: `kortest:${pos[i] ? a + '-' + b : b + '-' + a}`, keyText: `${pos[i] ? 'det andre' : 'det første'} (${b})` }), 14), H2, 54, 'padding:0 16px;')), 2, 6));
    const S = ['Tre lam er på et tog.', 'Han sover i et rom.', 'Hun har fem sko.', 'En frosk kom ut.', 'Fisken er i en dam.', 'Vi tar tog til byen.'];
    h += X.sec('Les setningen, og skriv den av.', () => { const s = X.nth(S, v); return X.word1(s, { h: 58 }) + X.lines(2, { h: 58 }); }, { gap: 5 });
  }
  return h;
}

/* ================================================================ the table */
const PAGES = {
  'G1-712': { hj: 0, fn: hjerteord(0), mode: 'hjerteord', short: 'hjerteordene og, en, er og jeg', stage: 2, aim: (l) => HJA('og, en, er og jeg')[l], hint: HJH, root: { minH: 700 } },
  'G1-717': { hj: 1, fn: hjerteord(1), mode: 'hjerteord', short: 'hjerteordene det, på, her, ikke, har, med og til', stage: 5, aim: (l) => HJA('det, på, her, ikke, har, med og til')[l], hint: HJH },
  'G1-721': { hj: 2, fn: hjerteord(2), mode: 'hjerteord', short: 'hjerteordene han, hun, hva, hvor, vil, kan og de', stage: 8, aim: (l) => HJA('han, hun, hva, hvor, vil, kan og de')[l], hint: HJH },
  'G1-728': { hj: 3, fn: hjerteord(3), mode: 'hjerteord', short: 'hjerteordene meg, deg, seg, hvem, god og gjør', stage: 13, aim: (l) => HJA('meg, deg, seg, hvem, god og gjør')[l], hint: HJH },
  'G1-964': { hj: 0, fn: blyant, mode: 'blyant', short: 'slik sitter jeg og holder blyanten', stage: 1, aim: 'Eleven sitter godt, holder blyanten med tre fingre, legger arket på skrå og følger linjer.', hint: 'Ta de fire punktene sammen hver gang klassen skal skrive: føtter i gulvet, tre fingre, arket på skrå, hånda på arket.' },
  'G1-731': { hj: 0, fn: paalinja, mode: 'paalinja', short: 'bokstavene på linja', stage: 1, aim: 'Eleven begynner bokstavene på riktig sted og setter dem på linja.', hint: 'Skriv bokstaven stort i lufta først, og si retningen høyt: ned, rundt, opp.' },
  'K-732': { hj: 0, fn: trekk, mode: 'trekk', short: 'trekk lydene sammen', stage: 2, aim: 'Eleven holder på hver lyd og trekker lydene sammen til et ord.', hint: 'Dra fingeren sakte under bokstavene mens dere sier lydene. Si ordet fort til slutt.' },
  'G1-713': { hj: 0, fn: forsteord, mode: 'forsteord', short: 'les de første ordene', stage: 2, aim: 'Eleven leser de første ordene selv og finner bildet som hører til.', hint: 'Les ordet, dekk over bildene, og spør: Hva sto det? Da er det lesingen som gir svaret, ikke bildet.' },
  'G1-715': { hj: 1, fn: toforst, mode: 'toforst', short: 'to konsonanter først', stage: 4, aim: 'Eleven hører to konsonanter først i et ord, leser ordet og skriver begge bokstavene.', hint: 'Hvis eleven skriver tol for stol, si ordet sakte og spør: Hva hører du før t?' },
  'G1-726': { hj: 2, fn: bdp, mode: 'bdp', short: 'b, d og p', stage: 7, aim: 'Eleven skiller b, d og p når den leser og skriver.', hint: 'Øv på én bokstav om gangen til den sitter. Å blande b og d er vanlig i 1. trinn og går som regel over med trening.' },
  'G1-723': { hj: 3, fn: diktat, mode: 'diktat', short: 'diktat', stage: 9, aim: 'Eleven deler et ord i lyder og skriver én bokstav for hver lyd.', hint: 'Diktaten er øving, ikke prøve. La elevene rette sammen etter hvert ord.' },
  'G1-729': { hj: 3, fn: langkort, mode: 'langkort', short: 'lang eller kort vokal', stage: 10, aim: 'Eleven hører om vokalen er lang eller kort.', hint: 'Prøv å si ordet med feil lengde: soll, kaaat. Da hører barna hva som er riktig.' },
};
const build = D.builder(PAGES);
module.exports = { PAGES, build, LK, PAR, BDP, TO, DIK, DUT, FW, BLEND, near, HAND };
