/**
 * _da-lit-2-sider-g.js: Danish 2. klasse: fairy tales (G2-666, 007), tongue twisters (G2-008), a short message (G2-009), the keyboard (G2-010),
 * a story with pictures and sound (G2-012), a film (G2-013) and the rules of a game (G2-014). Batch da-lit-2, 2026-12-28.
 * Texts: data/literacy/da-lit-2-egne.js.
 */
'use strict';
const D = require('./_da-lit-2-deler.js');
const { X, W, T, esc, H2, P, pc, third, fourth, step, fri, tekst, bank, linje, huskeliste, rowCard, wpick, svgBox, sjekk, mix, ring, valg, felt } = D;
const B = require('../../../data/literacy/da-lit-2-egne.js');
const TEAL = `color:${T.teal}`;
/** a sentence and small options at its right */
const rad = (i, s, opts, right, calc, o = {}) => rowCard(i, `<div style="width:${o.w || 330}px;margin-right:auto">${X.p(s, o.w || 330, o.fs || 18, { lh: 22 })}</div>` + X.pick(opts, right, { fs: o.ofs || 17, h: 34, minW: o.minW || 56, pad: 9, gap: 7, calc: `${calc}:${s}` }), o.h || 50);
const jn = (i, s, ok, calc, o) => rad(i, s, ['ja', 'nej'], ok ? 0 : 1, calc, { w: 470, ...o });
const kys = (rng, q, o = {}) => D.spm(rng, q, { calc: 'spm', ...o });
/** how many of four rows are the first kind: three or one, never two pairs */
const JA = (v) => [3, 1, 1, 3, 1][(v - 1) % 5], NEJ = (v) => 4 - JA(v);
const start = (s, h = 52) => D.start(s, { h });

/* ================================================================ G2-666 */
function eventyr({ level, v }, rng) {
  let h = '';
  if (level < 3) {
    const F = X.nth(B.EVENTYR, v + (level - 1) * 2), alle = F.j.concat(F.n);
    h += X.sec(level === 1 ? 'Læs eventyret.' : 'Læs. Sæt streg under det, der viser, at det er et eventyr.', () => (level === 1 ? tekst(F.l, { t: F.t, p: F.p, sz: 84, fs: 17.5, lh: 25 }) : X.open(F.j.map((k) => B.MAERKE[k].replace(/\.$/, '').replace(/^./, (c) => c.toLowerCase())).join('; '), tekst(F.l, { t: F.t, p: F.p, sz: 84, fs: 17.5, lh: 26 }), 'maerke:' + F.t)));
    if (level === 1) {
      const m = F.n.length > 1 ? 1 : 3, ja = step(F.j.filter((k) => k !== 'engang'), v, m, 1, 'm'), nej = m === 1 && F.n.length < 3 ? F.n : F.n.slice(0, 4 - m);
      h += X.sec('Hvad er der i dette eventyr? Sæt ring om ja eller nej.', () => X.unpat(rng, ja.map((k) => [k, 1]).concat(nej.map((k) => [k, 0])), (x) => !!x[1]).map(([k, ok], i) => jn(i, B.MAERKE[k], ok, 'maerke', { h: 46 })).join(''), { gap: 5 });
      h += X.sec('Svar på spørgsmålene. Sæt ring om svaret.', () => kys(rng, F.q));
    } else {
      const k = JA(v), E = step(B.HVOR.filter((x) => x[1]), v, 3, 2, 'e').slice(0, k), I = step(B.HVOR.filter((x) => !x[1]), v, 3, 1, 'f').slice(0, 4 - k);
      h += X.sec('Hvor kommer sætningen fra? Sæt ring om det.', () => X.unpat(rng, E.concat(I), (x) => !!x[1]).map(([s, ok], i) => rad(i, s, ['et eventyr', 'en fagbog'], ok ? 0 : 1, 'fra', { w: 350, h: 48 })).join(''), { gap: 5 });
      h += X.sec('Skriv sætningen, som eventyret begynder med.', () => X.open(F.l[0], X.lines(2, { h: 50, write: F.l[0] }), 'foerste:' + F.t));
    }
  } else {
    const [p, a, b] = X.nth(B.PAR, v), byt = [1, 0, 0, 1, 0][(v - 1) % 5], L = byt ? [b, a] : [a, b];
    h += X.sec('Læs de to tekster.', () => ['A', 'B'].map((k, i) => X.cream(X.row(X.t(k, 24, { style: `color:${T.coral}` }) + X.p(L[i], W - 158, 18.5, { lh: 26 }) + (i === byt ? pc(p, 62) : ''), 14), W, 96, 'padding:0 16px;', ' data-no-text="1"')).join(''), { gap: 6 });
    h += X.sec('Hvilken tekst er et eventyr? Sæt ring om A eller B.', () => X.card(X.pick(['A', 'B'], byt, { fs: 21, h: 38, minW: 80, gap: 30, calc: 'eventyr:' + p }), W, 52, 'justify-content:center;'));
    h += X.sec('Hvordan kan du se det? Skriv to ting.', () => X.lines(2, { h: 52 })); X.pushKey(`${X.page().sec}a`, 'for eksempel: »Der var engang« og noget magisk');
    h += X.sec('Lav den anden tekst om til et eventyr. Skriv begyndelsen.', () => start('Der var engang') + X.lines(3, { h: 52 }), { gap: 3 });
  }
  X.note('Mange eventyr ligner hinanden: De begynder med »Der var engang«, tallet tre går igen, der sker noget magisk, og det ender godt. Ikke alle eventyr har det hele. Askepot er her fortalt med feen og græskarret; i en anden udgave er der ingen fe. Fyrtøjet, Klods-Hans og Prinsessen på ærten er skrevet af H.C. Andersen. Teksterne er korte genfortællinger; læs gerne et helt eventyr højt.');
  return h;
}

/* ================================================================ G2-007 */
const kort4 = (list, lab) => X.col(X.small(lab, null, `font-weight:800;${TEAL}`) + X.row(list.map(([s, p]) => X.card(X.col(pc(p, 58) + X.t(s, 16), 3, 'align-items:center'), fourth, 92, 'justify-content:center;')).join(''), 8), 2);
function eget({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Sæt ring om ét billede i hver række.', () => `<div data-lc-open="1">${X.col(kort4(step(B.HELT, v, 4, 3, 'h'), 'Hvem handler det om?') + kort4(step(B.STED, v, 4, 3, 's'), 'Hvor er det?') + kort4(step(B.TING, v, 4, 3, 't'), 'Hvad er magisk?'), 6)}</div>`);
    h += X.sec('Tegn dit eventyr. Skriv en sætning til hver del.', () => X.row(['begyndelse', 'midte', 'slutning'].map((s) => felt(s, third, 112)).join(''), 8) + start('Der var engang') + start('Men så') + start('Til sidst'), { gap: 4 });
  } else if (level === 2) {
    const del = ['begyndelse', 'midte', 'slutning'], L = del.map((d) => step(B.DEL.filter((x) => x[1] === d), v, 1, 1, 'd')[0]), o = X.nth([[1, 2, 0], [2, 0, 1], [1, 0, 2], [0, 2, 1], [2, 1, 0]], v).map((i) => L[i]);
    h += X.sec('Hvor i eventyret står sætningen? Sæt ring om det.', () => o.map(([s, r], i) => X.card(X.col(X.row(X.num(i) + X.t(s, 18), 10) + `<div style="padding-left:28px">${X.pick(del, del.indexOf(r), { fs: 16.5, h: 33, minW: 80, gap: 8, calc: 'del:' + s })}</div>`, 4), W, 78, 'padding:0 12px;')).join(''), { gap: 5 });
    h += X.sec('Vælg et problem. Farv ringen.', () => X.row(step(B.PROBLEM, v, 2, 2, 'p').map((s) => X.cream(X.row(ring(26) + X.p(s, H2 - 70, 17, { lh: 21 }), 10), H2, 50, 'padding:0 12px;')).join(''), 10));
    h += X.sec('Skriv dit eventyr.', () => ['Der var engang', 'En dag', 'Men så', 'Til sidst'].map((s) => start(s)).join(''), { gap: 2 });
  } else {
    h += X.sec('Hvor er talen skrevet rigtigt? Sæt ring om det.', () => { const L = step(B.REPLIK, v, 2, 2, 'r'), pos = X.positions(rng, 2, 2); return L.map((x, i) => rowCard(i, wpick(rng, x[0], [x[1]], pos[i], { fs: 16, h: 36, pad: 8, gap: 8, read: false, calc: 'replik:' + x[0] }), 52)).join(''); }, { gap: 5 });
    h += X.sec('Planlæg med få ord.', () => X.grid(['hvem', 'hvor', 'magisk ting', 'problem'].map((s) => linje(s, { lw: 100, w: H2, h: 50, fs: 17 })), 2, 3));
    h += X.sec('Skriv eventyret. En af dem skal sige noget.', () => start('Der var engang') + X.lines(4, { h: 52 }), { gap: 2 });
    h += X.sec('Skriv slutningen færdig.', () => start('Og så levede de') + X.small('Læs eventyret højt for en ven.'), { gap: 2 });
  }
  X.note('Et eventyr kan begynde med »Der var engang …« og slutte med »… og så levede de lykkeligt til deres dages ende.« Tre sætninger er nok til en god historie. Skriv gerne videre i hæftet, og lad eleverne læse højt for hinanden.');
  return h;
}

/* ================================================================ G2-008 */
const forb = (s) => s.toLowerCase().replace(/[^a-zæøå ]/g, '').split(' ').filter(Boolean);
const antal = (s, c) => forb(s).filter((w) => w[0] === c).length;
function tunge({ level, v }, rng) {
  const G = X.nth(B.GAMLE, v + (level - 1) * 2); let h = '';
  const kortT = (s, p, extra = '') => X.cream(X.row(X.p(s, p ? W - 130 : W - 40, 21, { lh: 28 }) + (p ? pc(p, 66) : ''), 14) + extra, W, p ? 84 : 58, 'padding:0 18px;', ' data-no-text="1"');
  if (level === 1) {
    const L = step(B.NYE, v, 3, 5, 'n');
    h += X.sec('En gammel tungebrækker. Læs den langsomt og så hurtigere.', () => kortT(G) + X.row(D.again(4, 'Farv en ring, hver gang du har sagt den.'), 10));
    h += X.sec('Hvilket bogstav begynder ordene med? Sæt ring om det.', () => { const pos = X.positions(rng, 3, 3); return L.map(([s, c, p], i) => { const w = B.NYE.map((x) => x[1]).filter((q) => q !== c && !antal(s, q)); return X.card(X.row(X.num(i) + `<div style="width:326px;margin-right:auto">${X.p(s, 326, 18.5, { lh: 24 })}</div>` + (P[p] ? pc(p, 52) : '') + wpick(rng, c, step(w, v + i, 2, 1, 'w'), pos[i], { fs: 21, h: 38, minW: 44, pad: 6, gap: 6, read: false, calc: 'foerst:' + s }), 10, 'width:100%'), W, 70, 'padding:0 12px;'); }).join(''); }, { gap: 6 });
    h += X.sec('Tegn en af tungebrækkerne.', () => X.draw('', 170), { grow: true });
  } else if (level === 2) {
    const L = X.nth([[5, 4, 6], [4, 6, 5], [6, 5, 4], [5, 6, 4], [4, 5, 6]], v).map((k, i) => step(B.NYE.filter((x) => antal(x[0], x[1]) === k), v + i, 1, 1, 'n')[0]), Q = step(B.PLADS, v, 3, 3, 'q'), pos = X.positions(rng, 3, 3);
    h += X.sec('Tæl de ord, der begynder med bogstavet.', () => L.map(([s, c], i) => rowCard(i, `<div style="width:420px;margin-right:auto">${X.p(s, 420, 18.5, { lh: 24 })}</div>` + X.t(c, 24, { read: false, style: `color:${T.coral}` }) + X.ans(antal(s, c), { w: 50, h: 38, calc: `antal:${c}:${s}` }), 56)).join(''), { gap: 5 });
    h += X.sec('Hvilket ord begynder som de andre? Sæt ring om det.', () => Q.map(([s, r, x], i) => rowCard(i, `<div style="margin-right:auto">${X.t(s.replace('_', '____'), 18.5)}</div>` + wpick(rng, r, x, pos[i], { fs: 17, h: 36, minW: 54, pad: 8, gap: 6, calc: 'plads:' + s }), 52)).join(''), { gap: 5 });
    h += X.sec('Sig den for en ven tre gange. Hvem snubler først?', () => kortT(G));
    h += X.sec('Skriv det ord, der var sværest at sige.', () => X.lines(1, { h: 54 }));
  } else {
    const [a, b] = X.nth(B.BOGST, v);
    h += X.sec(`Vælg ${a} eller ${b}. Find ord, der begynder med det.`, () => X.row(['hvem?', 'gør hvad?', 'med hvad?'].map((s) => X.col(X.t(s, 18, { style: TEAL }) + X.lines(2, { w: third, h: 50 }), 2)).join(''), 8));
    h += X.sec('Skriv din egen tungebrækker med ordene.', () => X.lines(2, { h: 54 }));
    h += X.sec('Lad tre venner prøve. Hvordan gik det? Farv ringen.', () => X.row(['ven', 'ven', 'ven'].map((s, i) => X.cream(X.row(X.small(`${s} ${i + 1}`) + ring(24) + X.small('let') + ring(24) + X.small('svært'), 6), third, 48, 'justify-content:center;')).join(''), 8));
    h += X.sec('Gør den endnu sværere. Skift et ord ud, og skriv den igen.', () => X.lines(2, { h: 54 }));
    h += X.sec('Hvad gør en tungebrækker svær at sige? Skriv.', () => X.lines(1, { h: 54 })); X.pushKey(`${X.page().sec}a`, 'for eksempel: Lydene ligner hinanden, og de kommer hurtigt efter hinanden.');
  }
  X.note('En tungebrækker skal først siges langsomt og tydeligt, så hurtigere. Alle snubler; det er det sjove. Her tæller vi bogstaver, ikke lyde. Har eleverne tungebrækkere på andre sprog, så lær dem af hinanden.');
  return h;
}

/* ================================================================ G2-009 */
/** a phone without a name of any service: round corners, a line on top, the message in a bubble */
const mobil = (inner, h) => `<div data-dk-box style="box-sizing:border-box;width:${W}px;height:${h}px;border:3px solid ${T.ink};border-radius:26px;background:#FFFFFF;display:flex;flex-direction:column;align-items:center;gap:8px;padding:9px 18px"><span style="display:block;width:70px;height:5px;border-radius:3px;background:${T.grid};flex-shrink:0"></span>${inner}</div>`;
const boble = (l, w = W - 60) => `<div data-no-text="1" style="box-sizing:border-box;width:${w}px;background:${T.cream};border-radius:18px 18px 18px 4px;padding:9px 16px">${l.map((s) => X.p(s, w - 34, 18.5, { lh: 26 })).join('')}</div>`;
function besked({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const F = X.nth(B.BESKED, v);
    h += X.sec('Læs beskeden.', () => mobil(boble([F.til, ...F.l, `Hilsen ${F.fra}`]), 158));
    h += X.sec('Svar på spørgsmålene. Sæt ring om svaret.', () => kys(rng, F.q));
    h += X.sec('Skriv et kort svar til den, der har skrevet.', () => mobil(X.row(`<div style="width:${W - 60}px">${X.lines(2, { w: W - 60, h: 52 })}</div>`, 0), 142));
  } else if (level === 2) {
    const L = step(B.MANGLER, v, 2, 2, 'm'), pos = [[1, 0], [2, 1], [0, 2], [1, 2], [2, 0]][(v - 1) % 5];
    h += X.sec('Hvad mangler i beskeden? Sæt ring om det.', () => L.map(([s, r, x], i) => X.card(X.col(X.row(X.num(i) + X.p(s, W - 70, 18, { lh: 24 }), 10) + `<div style="padding-left:28px">${wpick(rng, r, x, pos[i], { fs: 17, h: 34, minW: 80, gap: 8, calc: 'mangler:' + s })}</div>`, 5), W, 100, 'padding:0 12px;')).join(''), { gap: 6 });
    h += X.sec('Skriv en besked hjem. Vælg selv dagen.', () => X.cream(X.p(X.nth(B.EMNE, v), W - 40, 18.5, { lh: 24 }), W, 46, 'padding:0 18px;') + mobil(`<div style="width:${W - 60}px">${D.start('Hej', { w: W - 60, h: 52 }) + X.lines(3, { w: W - 60, h: 52 }) + D.start('Hilsen', { w: W - 60, h: 52 })}</div>`, 300), { gap: 5 });
    h += X.sec('Farv ringen, når det er med.', () => sjekk(['hvad', 'hvornår', 'hvem jeg er'], 44));
  } else {
    const [s, q0] = X.nth(B.LANG, v), q = q0.filter((x) => x[1]).slice(0, v % 2 ? 2 : 1).concat(q0.filter((x) => !x[1]));
    h += X.sec('Læs den lange besked.', () => mobil(boble([s]), 142));
    h += X.sec('Skal det med i en kort besked? Sæt ring om ja eller nej.', () => X.unpat(rng, q, (x) => !!x[1]).map(([t, ok], i) => jn(i, t, ok, 'vigtigt', { h: 46 })).join(''), { gap: 5 });
    h += X.sec('Skriv beskeden kort. Navnet skal med.', () => X.lines(3, { h: 53 }));
    h += X.sec('Hvornår er det bedre at ringe end at skrive?', () => X.lines(1, { h: 54 })); X.pushKey(`${X.page().sec}a`, 'for eksempel: Når det haster.');
  }
  X.note('En god besked er kort og svarer på det, modtageren skal vide: hvad, hvornår og hvem. Eleverne kan skrive på papir, på en tablet eller på en voksens telefon. Aftal, at man først sender noget, når en voksen har set det.');
  return h;
}

/* ================================================================ G2-010 */
const TR = [['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '+', '´'], ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'Å', '¨'], ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Æ', 'Ø', "'"], ['<', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '-']];
const hvorT = (c) => { for (const r of TR) { const i = r.indexOf(c); if (i >= 0) return [r, i]; } return null; };
const naeste = (c, d) => { const [r, i] = hvorT(c.toUpperCase()); return r[i + d]; };
/** the Danish keyboard: tom = keys without their letter, lys = keys that are lit, delt = a line between the hands */
function tastatur(o = {}) {
  const k = o.k || 40, g = 5, dx = [0, 22, 32, 56], H = 5 * (k + g) + 6, tom = o.tom || [], lys = o.lys || [];
  const key = (x, y, w, s, fs = 17, on = false, blank = false) => `<rect x="${x}" y="${y}" width="${w}" height="${k}" rx="7" fill="${on ? T.cream : '#FFFFFF'}" stroke="${blank ? T.coral : on ? T.teal : T.ink}" stroke-width="${blank || on ? 2.4 : 1}"/>${blank ? '' : `<text x="${x + w / 2}" y="${y + k / 2 + fs * 0.35}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="${fs}" fill="${T.ink}">${esc(s)}</text>`}`;
  let s = '';
  TR.forEach((r, i) => { const y = 3 + i * (k + g), x0 = i === 3 ? 78 : dx[i]; if (i === 3) s += key(1.5, y, 72, 'skift', 13); r.forEach((c, j) => { s += key(x0 + 1.5 + j * (k + g), y, k, c, 17, lys.includes(c), tom.includes(c)); }); const e = x0 + 1.5 + r.length * (k + g), n = ['slet', '', 'enter', 'skift'][i]; if (n) s += key(e, y, W - e - 2, n, 13); });
  s += key(150, 3 + 4 * (k + g), 320, 'mellemrum', 14);
  if (o.delt) s += `<path d="${['T', 'G', 'B'].map((c, n) => { const i = n + 1, j = TR[i].indexOf(c), x = (i === 3 ? 78 : dx[i]) + 1.5 + (j + 1) * (k + g) - g / 2, y = 3 + i * (k + g) - g / 2; return `${n ? 'L' : 'M'} ${x} ${y} L ${x} ${y + k + g}`; }).join(' ')}" fill="none" stroke="${T.coral}" stroke-width="3.5"/>`;
  return svgBox(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`, W, H, ' data-no-kb="1" data-lc-open="1"');
}
const TOM = [['R', 'Å', 'F', 'Æ', 'B'], ['T', 'P', 'Ø', 'S', 'N'], ['E', 'Å', 'K', 'Ø', 'V'], ['U', 'O', 'Æ', 'D', 'M'], ['I', 'Å', 'Æ', 'H', 'C']];
const MIDT = [['W', 'K', 'S'], ['Y', 'D', 'L'], ['O', 'G', 'B'], ['T', 'E', 'V'], ['R', 'S', 'N']];
function taste({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const tom = X.nth(TOM, v), pos = X.positions(rng, 3, 3);
    h += X.sec('Fem taster mangler et bogstav. Skriv bogstaverne på tasterne.', () => X.open(TR.flat().filter((c) => tom.includes(c)).join(', '), tastatur({ tom }), 'tomme:' + tom.join('')));
    h += X.sec('Hvilken tast sidder lige til højre? Sæt ring om den.', () => [0, 1].map((k) => X.row(X.nth(MIDT, v + k * 2).map((c, i) => { const r = naeste(c, 1), alt = ['A', 'T', 'J', 'R', 'F'].filter((q) => q !== r && q !== c && q !== naeste(c, -1)), w = [naeste(c, -1), X.nth(alt, v + i)]; return X.card(X.row(X.t(c, 22, { read: false, style: `color:${T.coral}` }) + wpick(rng, r, w, pos[i], { fs: 18, h: 36, minW: 38, pad: 4, gap: 6, read: false, keyText: `${c}: ${r}`, calc: 'hoejre:' + c }), 10), third, 60, 'justify-content:center;'); }).join(''), 8)).join(''), { gap: 7 });
    h += X.sec('Tryk på tasterne på arket. Skriv så ordene på en computer.', () => [0, 2].map((k) => X.row(X.nth(B.TAST, v + k).map((s) => X.cream(X.row(X.t(s, 21) + ring(26), 14), third, 50, 'justify-content:center;')).join(''), 8)).join('') + X.cream(X.row(X.t('dit eget navn', 18) + ring(26), 14), W, 44, 'justify-content:center;'), { gap: 6 });
  } else if (level === 2) {
    const k = JA(v), L = step(B.VENSTRE, v, 3, 2, 'l').slice(0, k), R = step(B.HOJRE, v, 3, 2, 'r').slice(0, 4 - k);
    h += X.sec('Farv tasterne til venstre for den tykke streg.', () => tastatur({ delt: true, k: 38 }));
    h += X.sec('Hvilken hånd kan skrive hele ordet? Sæt ring om den.', () => X.unpat(rng, L.map((w) => [w, 0]).concat(R.map((w) => [w, 1])), (x) => !x[1]).map(([w, r], i) => rowCard(i, `<div style="margin-right:auto">${X.t(w, 21)}</div>` + X.pick(['venstre hånd', 'højre hånd'], r, { fs: 17, h: 34, minW: 120, gap: 10, calc: 'haand:' + w }), 46)).join(''), { gap: 5 });
    h += X.sec('Skriv sætningerne på en computer. Farv ringen, når de er skrevet.', () => X.nth(B.TASTSAET, v).map((s) => X.cream(`<div style="margin-right:auto">${X.t(s, 19)}</div>` + ring(26), W, 44, 'padding:0 18px;')).join(''), { gap: 5 });
    h += X.sec('Hvilken tast laver store bogstaver? Skriv det, der står på den.', () => X.open('skift', X.lines(1, { h: 54, write: 'skift' }), 'tast:store'));
  } else {
    const L = step(B.KODE, v, 3, 3, 'k'), kode = (w) => [...w].map((c) => naeste(c, 1)).join(' ');
    h += X.sec('Hemmelig kode: Skriv tasten lige til venstre for hvert bogstav.', () => tastatur({ k: 34 }) + X.small(`For eksempel: ${naeste('a', 1)} betyder A.`) + X.row(L.map((w) => { return X.card(X.col(X.t(kode(w), 22, { read: false, style: `letter-spacing:4px;color:${T.coral}` }) + X.open(w, X.lines(1, { w: third - 24, h: 52, write: w }), 'kode:' + w), 3, 'align-items:center'), third, 96, 'justify-content:center;'); }).join(''), 8), { gap: 6 });
    h += X.sec('Skriv et ord i hemmelig kode til en ven.', () => X.row([['ordet', 1], ['koden', 1]].map(([s]) => linje(s, { lw: 66, w: H2 })).join(''), 10));
    h += X.sec('Skriv tre sætninger, du vil taste på en computer.', () => X.lines(3, { h: 53 }));
    h += X.sec('Hvilken tast var sværest at finde?', () => X.lines(1, { h: 52 }));
  }
  X.note('På et dansk tastatur sidder Å til højre for P, og Æ og Ø sidder til højre for L. Venstre hånd passer tasterne til og med T, G og B, og højre hånd resten. Hold tasten skift nede for at få et stort bogstav. Tag ikke tid: Det vigtige er at finde tasterne. På en tablet er tasten skift en pil, og Å, Æ og Ø kan sidde lidt anderledes.');
  return h;
}

/* ================================================================ G2-012 */
function lyd({ level, v }, rng) {
  let h = '';
  const F = X.nth(B.LYD, v + (level - 1) * 2), ly = F.f.map((x) => x[2]);
  if (level === 1) {
    h += X.sec(`Læs historien: ${F.t}. Hvilken lyd passer? Sæt ring om den.`, () => { const pos = X.positions(rng, 4, 3); return F.f.map(([p, s, l], i) => X.card(X.row(X.num(i) + pc(p, 62) + X.col(X.t(s, 18.5) + wpick(rng, l, X.rot(ly.filter((q) => q !== l), v + i).slice(0, 2), pos[i], { fs: 17, h: 34, minW: 70, gap: 8, calc: 'lyd:' + s }), 5), 12), W, 82, 'padding:0 12px;')).join(''); }, { gap: 6 });
    h += X.sec('Læs historien højt sammen. Hvem laver lydene? Skriv navne.', () => X.row([1, 2].map((k) => linje(`lyd ${k * 2 - 1} og ${k * 2}`, { lw: 100, w: H2, fs: 17 })).join(''), 10));
    h += X.sec('Tegn et femte billede. Hvilken lyd passer til?', () => X.draw('', 110) + X.lines(1, { h: 52 }), { grow: true, gap: 4 });
  } else if (level === 2) {
    h += X.sec('Skriv en sætning til hvert billede.', () => F.f.map(([p, , l], i) => X.card(X.row(`<span class="no-t" data-dk-box style="font-size:18px;line-height:24px;${TEAL};width:16px">${i + 1}</span>` + pc(p, 62) + X.col(X.small(`lyd: ${l}`) + X.lines(1, { w: W - 128, h: 54 }), 1), 12), W, 88, 'padding:0 12px;')).join(''), { gap: 6 });
    h += X.sec('Find på en titel.', () => X.lines(1, { h: 54 }));
    h += X.sec('Hvordan kan I lave de fire lyde? Skriv en idé.', () => X.lines(1, { h: 54 }));
    h += X.sec('Læs højt, og optag det. Farv ringen, når det er gjort.', () => sjekk(['øvet', 'optaget', 'lyttet', 'rettet'], 46));
  } else {
    h += X.sec('Lav din egen historie. Tegn, og skriv en sætning og en lyd.', () => X.cream(X.row(X.small('Idé:') + X.t(X.nth(B.FILMIDE, v), 18), 10), W, 40, 'justify-content:center;') + X.grid([1, 2, 3, 4].map((i) => X.card(X.col(felt(`billede ${i}`, H2 - 24, 84) + X.lines(1, { w: H2 - 24, h: 52 }) + linje('lyd', { lw: 36, w: H2 - 24, h: 50, fs: 17 }), 3), H2, 204, 'justify-content:center;')), 2, 6), { gap: 6 });
    h += X.sec('Tjek, før I viser den for andre. Sæt kryds.', () => huskeliste(['Alle, der er med på billeder, har sagt ja.', 'Vi har selv tegnet eller taget billederne.', 'Stemmen er tydelig.', 'Lydene passer til billederne.'], { h: 46 }));
  }
  X.note('Historien kan laves på en tablet, som et lysbilledshow eller helt uden skærm: én elev viser billederne, og en anden læser og laver lyde. Skal der tages billeder af nogen, spørger I først, både barnet og dets voksne, efter skolens regler. Brug lyde og billeder, I selv har lavet.');
  return h;
}

/* ================================================================ G2-013 */
function film({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Hvilken film har I set? Skriv titlen.', () => X.lines(1, { h: 54 }));
    h += X.sec('Er det noget, du ser eller hører? Sæt ring om det.', () => X.unpat(rng, step(B.SANS.filter((x) => x[1] === 'ser'), v, 3, 2, 's').slice(0, JA(v)).concat(step(B.SANS.filter((x) => x[1] === 'hører'), v, 3, 2, 'h').slice(0, NEJ(v))), (x) => x[1] === 'ser').map(([s, r], i) => rad(i, s, ['jeg ser', 'jeg hører'], r === 'ser' ? 0 : 1, 'sans', { h: 46, minW: 90 })).join(''), { gap: 5 });
    h += X.sec('Hvordan var filmen? Sæt ring om to ord eller flere.', () => `<div data-lc-open="1">${bank(X.rot(['sjov', 'spændende', 'rolig', 'sørgelig', 'uhyggelig', 'smuk'], v), { fs: 18.5, h: 50 })}</div>`);
    h += X.sec(X.nth(['Tegn det sted, du husker bedst.', 'Tegn det sjoveste i filmen.', 'Tegn en person fra filmen.', 'Tegn det sted, hvor filmen foregår.', 'Tegn det sidste billede i filmen.'], v), () => X.draw('', 150), { grow: true });
    h += X.sec('Skriv en sætning til din tegning.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Hvorfor ser og hører vi det i en film? Sæt ring om svaret.', () => { const L = step(B.FOLELSE, v, 3, 1, 'f'), pos = [[0, 1, 1], [1, 0, 1], [1, 1, 0], [0, 0, 1], [1, 0, 0]][(v - 1) % 5]; return L.map(([s, r, x], i) => X.card(X.col(X.row(X.num(i) + X.t(s, 18), 10) + `<div style="padding-left:28px">${wpick(rng, r, [x], pos[i], { fs: 16, h: 34, pad: 10, gap: 8, calc: 'film:' + s })}</div>`, 5), W, 80, 'padding:0 12px;')).join(''); }, { gap: 6 });
    h += X.sec('Skriv om en film, I har set.', () => ['titel', 'hovedperson', 'det sker'].map((s) => linje(s, { lw: 118 })).join(''), { gap: 2 });
    h += X.sec('Hvordan var det? Skriv sætningerne færdige.', () => X.nth(B.FILMORD, v).map((s) => start(s.replace(/^./, (c) => c.toUpperCase()))).join(''), { gap: 2 });
    h += X.sec(X.nth(B.SPFILM, v), () => X.lines(1, { h: 54 }));
  } else {
    h += X.sec('Er det fakta eller en mening? Sæt ring om det.', () => X.unpat(rng, step(B.MENING.filter((x) => x[1] === 'fakta'), v, 3, 2, 'a').slice(0, NEJ(v)).concat(step(B.MENING.filter((x) => x[1] === 'mening'), v, 3, 2, 'b').slice(0, JA(v))), (x) => x[1] === 'fakta').map(([s, r], i) => rad(i, s, ['fakta', 'mening'], r === 'fakta' ? 0 : 1, 'fakta', { h: 46, minW: 80, w: 380 })).join(''), { gap: 5 });
    h += X.sec('Skriv om en film til andre børn.', () => ['Filmen hedder', 'Den handler om', 'Det bedste er', 'fordi'].map((s) => start(s)).join(''), { gap: 2 });
    h += X.sec('Giv filmen stjerner. Farv dem.', () => X.card(X.row(Array.from({ length: 5 }, () => `<svg data-lc-open="1" width="40" height="40" viewBox="0 0 20 20" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1"><path d="M10 1.5 L12.5 7.3 L18.8 7.8 L14 11.9 L15.5 18.1 L10 14.8 L4.5 18.1 L6 11.9 L1.2 7.8 L7.5 7.3 Z"/></svg>`).join(''), 20), W, 54, 'justify-content:center;'));
    h += X.sec('Spørg en ven. Er I enige? Skriv hvorfor eller hvorfor ikke.', () => X.lines(2, { h: 53 }));
  }
  X.note('Klassen vælger selv en film, der passer til alderen; en kortfilm er nok. Stop gerne ét sted, og spørg: Hvad hører vi? Hvad ser vi? Hvorfor er det lavet sådan? En mening kan man være uenig i; fakta kan man tjekke. Ingen skal være enige om, hvor god filmen er.');
  return h;
}

/* ================================================================ G2-014 */
const regler = (F, o = {}) => X.cream(X.row(X.col(X.t(F.t, 21, { style: TEAL, attrs: 'data-no-title="1"' }) + [['Antal', F.antal], ['Det skal I bruge', F.brug]].map(([a, b]) => X.p(`${a}: ${b}`, W - 150, 17.5, { lh: 25 })).join('') + F.s.map((s, i) => X.p(`${i + 1}. ${s}`, W - 150, 17.5, { lh: 25 })).join('') + X.p(F.vind, W - 150, 17.5, { lh: 25 }), 0) + (P[F.p] ? pc(F.p, 88) : ''), 14), W, 214, 'padding:0 18px;', ' data-no-text="1"');
function spil({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const F = X.nth(B.SPIL, v);
    h += X.sec('Læs reglerne til spillet.', () => regler(F));
    h += X.sec('Svar på spørgsmålene. Sæt ring om svaret.', () => kys(rng, F.q, { h: 70 }));
    h += X.sec('Hvordan kan spillet blive sjovere? Skriv en ny regel.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    const K = ['det skal I bruge', 'sådan spiller I', 'sådan vinder I'], L3 = K.map((k) => step(B.REGEL.filter((x) => x[1] === k), v, 1, 1, 'r' + k)[0]), L = L3.concat([step(B.REGEL.filter((x) => x[1] === K[v % 3] && !L3.includes(x)), v, 1, 1, 'r4')[0]]), o = X.nth([[1, 0, 3, 2], [2, 1, 0, 3], [3, 0, 2, 1], [0, 2, 1, 3], [2, 3, 0, 1]], v).map((i) => L[i]);
    h += X.sec('Hvor i reglerne står det? Sæt ring om overskriften.', () => o.map(([s, r], i) => X.card(X.col(X.row(X.num(i) + X.t(s, 18), 10) + `<div style="padding-left:28px">${X.pick(K, K.indexOf(r), { fs: 16, h: 32, minW: 110, pad: 9, gap: 8, calc: 'regel:' + s })}</div>`, 3), W, 72, 'padding:0 12px;')).join(''), { gap: 5 });
    h += X.sec('Skriv regler til et spil, du kender eller finder på.', () => ['Titel', 'Antal spillere', 'I skal bruge'].map((s) => linje(s, { lw: 128, h: 50, fs: 17 })).join('') + X.small('Sådan spiller I', null, `font-weight:800;${TEAL}`) + [1, 2].map((i) => linje(`${i}.`, { lw: 24, h: 50 })).join('') + linje('I vinder, når', { lw: 128, h: 50, fs: 17 }), { gap: 1 });
  } else {
    h += X.sec('Hvilken regel hjælper spillerne? Sæt ring om den.', () => { const L = step(B.UKLAR, v, 2, 2, 'u'), pos = [[1, 0], [2, 1], [0, 2], [1, 2], [2, 0]][(v - 1) % 5]; return L.map(([s, r, x], i) => X.card(X.col(X.row(X.num(i) + X.p(s, W - 70, 17.5, { lh: 22 }), 10) + `<div style="padding-left:28px">${wpick(rng, r, x, pos[i], { fs: 15.5, h: 34, pad: 8, gap: 6, calc: 'uklar:' + s })}</div>`, 5), W, 80, 'padding:0 12px;')).join(''); }, { gap: 6 });
    h += X.sec('Lav et brætspil. Tegn banen med start, felter og mål.', () => X.draw('', 150), { grow: true });
    h += X.sec('Skriv reglerne i den rigtige rækkefølge.', () => [1, 2, 3].map((i) => linje(`${i}.`, { lw: 24, h: 51 })).join(''), { gap: 1 });
    h += X.sec('Lad andre prøve spillet. Hvilken regel måtte du rette?', () => X.lines(1, { h: 52 }));
  }
  X.note('Gode regler siger, hvor mange der kan være med, hvad man skal bruge, hvordan man spiller, og hvordan man vinder. Den bedste prøve er at lade nogen spille efter reglerne uden at spørge. Spil i små grupper, og lad alle prøve at begynde.');
  return h;
}

const PAGES = {
  'G2-666': { fn: eventyr, mode: 'eventyr', short: 'kend et eventyr', stage: 17, aim: 'Eleven finder det, der er typisk for et eventyr.', hint: 'Lav en plakat med eventyrets kendetegn, og sæt kryds, hver gang I læser et nyt.' },
  'G2-007': { fn: eget, mode: 'eget-eventyr', short: 'skriv et lille eventyr', stage: 17, aim: 'Eleven skriver et kort eventyr med begyndelse, midte og slutning.', hint: 'Lad eleverne fortælle eventyret højt for en makker, før de skriver.' },
  'G2-008': { fn: tunge, mode: 'tungebraekker', short: 'tungebrækkere', stage: 17, aim: 'Eleven siger tungebrækkere tydeligt og lægger mærke til bogstavet, der går igen.', hint: 'Begynd dagen med en ny tungebrækker, og sig den i kor.' },
  'G2-009': { fn: besked, mode: 'besked', short: 'en kort besked', stage: 17, aim: 'Eleven læser og skriver en kort besked med hvad, hvornår og hvem.', hint: 'Skriv ugens besked til hjemmet sammen på tavlen.' },
  'G2-010': { fn: taste, mode: 'tastatur', short: 'find tasterne', stage: 17, aim: 'Eleven finder bogstaverne på et dansk tastatur og skriver korte ord med æ, ø og å.', hint: 'Hæng et billede af tastaturet op ved computerne.' },
  'G2-012': { fn: lyd, mode: 'lydhistorie', short: 'en historie med lyd', stage: 17, aim: 'Eleven planlægger en historie i fire billeder med en sætning og en lyd til hvert.', hint: 'Lav en kasse med ting, der giver gode lyde: papir, nøgler, en dåse med ris.' },
  'G2-013': { fn: film, mode: 'film', short: 'tal om en film', stage: 17, aim: 'Eleven taler og skriver om det, man ser og hører i en film.', hint: 'Vis et lille stykke film uden lyd, og gæt, hvad der sker. Vis det så med lyd.' },
  'G2-014': { fn: spil, mode: 'spilleregler', short: 'regler til et spil', stage: 17, aim: 'Eleven læser og skriver spilleregler i en klar rækkefølge.', hint: 'Læs reglerne til et af klassens spil, og find de fire dele.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
