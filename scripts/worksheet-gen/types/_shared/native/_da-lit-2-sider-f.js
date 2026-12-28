/**
 * _da-lit-2-sider-f.js: Danish 2. klasse: fact book (G2-738), web page (G1-890), paragraphs (G2-739), instructions (G2-740, G2-741), invitation (G2-672),
 * letter (G2-673), poster (G2-661), author and illustrator (G2-716), copying correctly (G2-642). Batch da-lit-2, 2026-12-28.
 * Texts: data/literacy/da-lit-2-fakta.js.
 */
'use strict';
const D = require('./_da-lit-2-deler.js');
const { X, W, T, esc, H2, pc, third, fourth, step, tekst, bank, spm, felt, linje, huskeliste, rowCard, wpick, svgBox, sjekk, start, mix, ring } = D;
const B = require('../../../data/literacy/da-lit-2-fakta.js');
const abc = (a) => a.slice().sort((x, y) => x.localeCompare(y, 'da'));
const nr = (n, s = 28) => `<span class="no-t" data-dk-box style="flex-shrink:0;width:${s}px;height:${s}px;line-height:${s}px;border-radius:50%;background:${T.teal};color:#FFFFFF;text-align:center;font-size:17px">${n}</span>`;
const lab = (s, w, o = {}) => X.small(s, w, `font-weight:800;color:${T.teal};${o.style || ''}`);

/* ================================================================ G2-738 */
function faktabok({ level, v }, rng) {
  const K = X.nth(B.BOK, v + [0, 1, 3][level - 1]), others = B.BOK.filter((k) => k !== K); let h = '';
  const innhold = (w) => X.cream(X.col(`<span class="no-t" data-dk-box data-no-read="1" style="font-size:20px;line-height:28px;color:${T.teal}">Indhold</span>` + B.BOK.map((k) => X.row(X.t(k.k, 18.5, { style: 'line-height:26px' }) + '<span style="flex:1;border-bottom:2px dotted #8A8276;height:18px"></span>' + X.t(String(k.s), 18.5, { style: 'line-height:26px' }), 6, `width:${w - 36}px`)).join(''), 0), w, 178, 'padding:0 18px;', ' data-no-text="1"');
  const side = (w, num) => X.card(X.col(X.row((num ? nr(1, 24) : '') + `<span class="no-t" data-dk-box data-no-read="1" style="font-size:22px;line-height:28px;color:${T.teal}">${esc(K.k)}</span><span style="flex:1"></span>` + (num ? nr(3, 24) : '') + X.small(`side ${K.s}`), 8, `width:${w - 32}px`) + X.row(X.col(D.bryt(K.l, 40).map((l) => X.t(l, 18, { style: 'line-height:25px' })).join(''), 0, `width:${w - 190}px`) + X.col(pc(K.p, 92) + X.row((num ? nr(2, 24) : '') + X.small(K.bt, num ? 116 : 146, 'text-align:center'), 4), 3, 'align-items:center'), 8), 5), w, 184, 'padding:0 16px;', ' data-no-text="1"');
  const n = (q) => X.ans(q, { w: 54, h: 38, calc: 'side:' + q });
  if (level === 1) {
    const q = X.rot(others, v).slice(0, 3);
    h += X.sec('Det her er indholdet i bogen Ved stranden. På hvilken side står det?', () => X.row(innhold(H2 - 20) + X.col(q.map((k, i) => X.card(X.row(X.t(`Jeg vil læse om ${k.k.toLowerCase()}.`, 17) + '<span style="flex:1"></span>' + X.ans(k.s, { w: 48, h: 38, calc: 'side:' + k.k }), 6, 'width:100%'), H2 + 10, 54, 'padding:0 10px;')).join(''), 8), 10));
    h += X.sec('Læs siden.', () => side(W, true));
    h += X.sec('Hvad hedder delene? Sæt ring om det rigtige.', () => X.row(X.rot([['overskrift', 'billedtekst', 1], ['billedtekst', 'indhold', 2], ['sidetal', 'overskrift', 3]], v).slice(0, 2).map(([r, x, k], i) => X.card(X.row(nr(k, 26) + wpick(rng, r, [x], [[0, 1], [1, 1], [1, 0], [0, 0], [0, 1]][(v - 1) % 5][i], { fs: 17, h: 34, calc: 'del:' + k }), 12), H2, 54, 'padding:0 12px;')).join(''), 10));
    h += X.sec('Svar på spørgsmålet. Sæt ring om svaret.', () => spm(rng, [[K.q[v % 3][0], K.q[v % 3][1], ...K.q[v % 3][2]]], { h: 78, n: 3 }));
  } else if (level === 2) {
    h += X.sec('Brug indholdet. Hvilken side skal du slå op på?', () => X.row(innhold(H2 - 60) + X.col(X.nth(B.SLAA, v).map(([s, a]) => X.card(X.row(X.t(s, 18) + '<span style="flex:1"></span>' + X.ans(a, { w: 48, h: 38, calc: 'side:' + s }), 6, 'width:100%'), H2 + 50, 54, 'padding:0 12px;')).join(''), 8), 10));
    h += X.sec('Læs siden.', () => side(W));
    h += X.sec('Svar på spørgsmålene.', () => X.rot(K.q, v).slice(0, 2).map(([q, a]) => X.row(`<div style="width:300px">${X.p(q, 300, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 312, h: 52, write: a }), 'spm:' + q), 12)).join(''), { gap: 2 });
    h += X.sec('Skriv en ny billedtekst til billedet.', () => X.lines(1, { h: 54 }));
  } else {
    const rg = abc(B.REG.map((r) => r[0])).map((w) => B.REG.find((r) => r[0] === w)), ask = step(B.REG, v, 3, 3, 'rg');
    h += X.sec('Læs siden.', () => side(W));
    h += X.sec('Bagest i bogen står der et stikordsregister. Hvilken side?', () => X.cream(X.grid(rg.map(([w, s]) => X.t(`${w} ${s}`, 18)), 4, 5), W, 72, 'padding:0 30px;') + X.row(ask.map(([w, s]) => X.card(X.row(X.t(w, 18) + X.ans(s, { w: 50, h: 38, calc: 'register:' + w }), 10), third, 52, 'justify-content:center;')).join(''), 8), { gap: 6 });
    h += X.sec('Svar på spørgsmålene.', () => K.q.map(([q, a]) => X.row(`<div style="width:300px">${X.p(q, 300, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 312, h: 50, write: a }), 'spm:' + q), 12)).join(''), { gap: 1 });
    h += X.sec('Hvordan er ordene i registret ordnet?', () => X.lines(1, { h: 50 })); X.pushKey(`${X.page().sec}a`, 'efter alfabetet');
  }
  X.note('Bogen »Ved stranden« er opdigtet, men fakta passer. Find en rigtig fagbog, og led efter indholdsfortegnelse, overskrifter, billedtekster og stikordsregister. Indholdet står forrest i bogen og følger siderne; registret står bagest og følger alfabetet.');
  return h;
}

/* ================================================================ G1-890 */
function nett({ level, v }, rng) {
  const N = X.nth(B.NETT, v + [0, 1, 3][level - 1]), DEL = ['overskrift', 'link', 'billedtekst', 'film', 'søgefelt'], PLASS = X.rot([0, 1, 2, 3, 4], v); let h = '';
  const m = (d) => nr(PLASS.indexOf(d) + 1, 26);
  const film = `<svg width="150" height="70" viewBox="0 0 150 70" style="display:block"><rect x="1.5" y="1.5" width="147" height="67" rx="6" fill="${T.ink}" stroke="${T.ink}" stroke-width="2"/><circle cx="75" cy="35" r="19" fill="#FFFFFF"/><path d="M69 25 L86 35 L69 45 Z" fill="${T.ink}"/></svg>`;
  const lupe = `<svg width="24" height="24" viewBox="0 0 24 24" style="display:block"><circle cx="10" cy="10" r="6.5" fill="none" stroke="${T.ink}" stroke-width="2.6"/><path d="M15 15 L21 21" stroke="${T.ink}" stroke-width="3" stroke-linecap="round"/></svg>`;
  const side = (num) => `<div data-dk-box data-no-text="1" style="width:${W}px;height:${level === 1 ? 300 : 276}px;border:3px solid ${T.ink};border-radius:12px;background:#FFFFFF;box-sizing:border-box;overflow:hidden">` +
    `<div style="height:46px;background:${T.tealSoft};display:flex;align-items:center;justify-content:space-between;padding:0 14px"><span class="no-t" data-dk-box data-no-read="1" style="font-size:20px;line-height:26px;color:${T.teal}">${esc(N.n)}</span>` + X.row((num ? m(4) : '') + `<div data-dk-box style="width:170px;height:30px;border:2px solid ${T.ink};border-radius:15px;background:#FFFFFF;display:flex;align-items:center;justify-content:space-between;padding:0 10px;box-sizing:border-box"><span class="no-p" style="font-size:15px;color:${T.inkSoft}">Søg</span>${svgBox(lupe, 24, 24)}</div>`, 6) + '</div>' +
    X.row(`<div style="width:138px;height:${level === 1 ? 246 : 222}px;padding:14px 0 0 14px;box-sizing:border-box">` + X.col(N.k.map((k, i) => X.row((num && i === 1 ? m(1) : '') + `<span class="no-p" data-dk-box data-no-read="1" style="font-size:18px;font-weight:700;line-height:26px;color:${T.teal};text-decoration:underline">${esc(k)}</span>`, 5)).join(''), 12) + '</div>' +
      X.col(X.row((num ? m(0) : '') + `<span class="no-t" data-dk-box data-no-read="1" style="font-size:25px;line-height:32px;color:${T.ink}">${esc(N.o)}</span>`, 8) + D.bryt(N.l, 46).map((l) => X.t(l, 17.5, { style: 'line-height:24px' })).join('') +
        X.row(X.col(pc(N.p, 82) + X.row((num ? m(2) : '') + X.small(N.bt, 190), 5), 2, 'align-items:flex-start') + X.col(svgBox(film, 150, 70) + X.row((num ? m(3) : '') + X.small(N.f, 170), 5), 6, 'align-items:flex-start'), 18, 'align-items:flex-end;margin-top:4px'), 3, `width:${W - 168}px`), 8, 'align-items:flex-start') + '</div>';
  h += X.sec(level === 1 ? 'Det her er en hjemmeside. Se på delene med nummer.' : 'Læs hjemmesiden.', () => side(level < 3));
  if (level === 1) {
    h += X.sec('Hvilket nummer har delen? Skriv det.', () => X.grid(DEL.map((d, i) => X.card(X.row(X.t(d, 18) + X.ans(PLASS.indexOf(i) + 1, { w: 44, h: 36, calc: 'nettdel:' + d }), 10), third, 52, 'justify-content:center;')), 3, 6));
    h += X.sec('Hvad trykker du på? Sæt ring om det.', () => { const q = [[N.vil[0], N.vil[1], N.k.filter((k) => k !== N.vil[1])], ['Du vil se en film.', N.f, [N.n, 'Søg']]], pos = X.positions(rng, 2, 3); return q.map(([s, r, x], i) => X.card(X.col(X.row(X.num(i) + X.t(s, 18), 8) + `<div style="padding-left:28px">${wpick(rng, r, x, pos[i], { fs: 17, h: 34, calc: 'trykk:' + s })}</div>`, 5), W, 78, 'padding:0 14px;')).join(''); }, { gap: 6 });
  } else if (level === 2) {
    h += X.sec('Hvad hedder delene? Skriv ordet.', () => bank(abc(DEL), { h: 40, fs: 18 }) + X.grid(PLASS.map((d, i) => X.row(nr(i + 1, 28) + X.open(DEL[d], X.lines(1, { w: third - 40, h: 50, write: DEL[d] }), 'nettord:' + DEL[d]), 6)), 3, 3), { gap: 5 });
    h += X.sec('Find svaret på hjemmesiden. Skriv det.', () => N.q.map(([q, a]) => X.row(`<div style="width:270px">${X.p(q, 270, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 282, h: 52, write: a }), 'spm:' + q), 12)).join(''), { gap: 2 });
    h += X.sec('Hvad sker der, når du trykker på et link?', () => X.lines(1, { h: 52 })); X.pushKey(`${X.page().sec}a`, 'for eksempel: Jeg kommer til en ny side.');
  } else {
    h += X.sec('Find svaret på hjemmesiden. Skriv det.', () => N.q.map(([q, a]) => X.row(`<div style="width:270px">${X.p(q, 270, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 282, h: 52, write: a }), 'spm:' + q), 12)).join(''), { gap: 2 });
    h += X.sec('Hvilket ord vil du skrive i søgefeltet?', () => linje(X.nth(B.SOEG, v + 3)[0], { lw: 290, h: 52 })); X.pushKey(`${X.page().sec}a`, X.nth(B.SOEG, v + 3)[1]);
    h += X.sec('Lav din egen hjemmeside. Skriv ordene.', () => linje('overskrift', { lw: 116, h: 50 }) + X.row(['link', 'link'].map((s) => linje(s, { lw: 60, w: H2, h: 50 })).join(''), 10) + linje('billedtekst', { lw: 116, h: 50 }), { gap: 1 });
  }
  X.note('Hjemmesiden er opdigtet. Vis gerne en rigtig hjemmeside for børn på storskærm, og find de samme dele. Tal om, at ikke alt på nettet er sandt: Hvem har lavet siden, og hvorfor? Spørg en voksen, før du trykker på noget, du ikke kender.');
  return h;
}

/* ================================================================ G2-739 */
function avsnitt({ level, v }, rng) {
  const F = X.nth(B.DYR, v + [0, 2, 0][level - 1]); let h = '';
  if (level === 1) {
    const heads = F.a.map((a) => a[0]), pos = [[0, 2, 1], [1, 0, 2], [2, 1, 0], [1, 2, 0], [0, 1, 2]][(v - 1) % 5];
    h += X.sec('Læs om dyret. Hvilken overskrift passer? Sæt ring om den.', () => F.a.map(([o, l], i) => { const op = heads.filter((x) => x !== o); op.splice(pos[i], 0, o); return X.card(X.col(X.pick(op, op.indexOf(o), { fs: 16.5, h: 34, gap: 8, calc: 'avsnitt:' + l[0] }) + X.row(X.col(D.bryt(l, 62).map((s) => X.t(s, 18, { style: 'line-height:25px' })).join(''), 0) + (i === 0 ? '<span style="flex:1"></span>' + pc(F.w, 56) : ''), 8, `width:${W - 32}px`), 6), W, 116, 'padding:0 16px;', ' data-no-text="1"'); }).join(''), { gap: 7 });
    h += X.sec('Hvad hedder teksten? Find på en titel.', () => X.lines(1, { h: 54 }));
    h += X.sec('Skriv en sætning mere om dyret.', () => X.lines(1, { h: 54 }));
    h += X.sec('Tegn dyret dér, hvor det bor.', () => X.draw('', 110), { grow: true });
  } else if (level === 2) {
    h += X.sec(`Skriv om ${F.n.toLowerCase()}. Stikordene hjælper dig.`, () => X.row(F.a.map(([o, , s]) => X.cream(X.col(lab(o, third - 20) + s.map((x) => X.t(x, 17, { style: 'line-height:22px' })).join(''), 1), third, 76, 'padding:0 10px;')).join(''), 8));
    h += X.sec('Skriv et afsnit under hver overskrift.', () => F.a.map(([o]) => X.t(o, 20, { style: `color:${T.teal}` }) + X.lines(2, { h: 52 })).join(''), { gap: 1 });
    h += X.sec('Tegn, og skriv en billedtekst.', () => X.row(felt('', 200, 92) + X.lines(1, { w: W - 212, h: 54 }), 12)); X.pushKey(`${X.page().sec - 1}a`, F.a.map((a) => a[1].join(' ')).join(' / '));
  } else {
    h += X.sec('Vælg et dyr. Skriv en titel, der gør andre nysgerrige.', () => X.lines(1, { h: 54 }) + X.small('Forslag: ' + X.nth(['laks, myre, rådyr', 'flagermus, odder, ulv', 'krondyr, humlebi, torsk', 'pindsvin, snog, ørn', 'hval, grævling, bi'], v)), { gap: 2 });
    h += X.sec('Lav tre afsnit. Skriv overskriften først.', () => [1, 2, 3].map((n) => X.row(nr(n, 26) + X.lines(1, { w: H2 - 36, h: 50 }), 10) + X.lines(2, { h: 50 })).join(''), { gap: 0 });
    h += X.sec('Læs din tekst. Sæt kryds.', () => huskeliste(['Hvert afsnit handler om én ting.', 'Jeg har tjekket fakta i en bog.', 'Stort bogstav og punktum er med.', 'Jeg har skrevet, hvor jeg fandt fakta.'], { h: 42 }));
  }
  X.note('Et afsnit handler om én ting. Lad en linje være tom mellem afsnittene. Hjælp eleverne med at finde to eller tre stikord til hvert afsnit, før de skriver, og lad dem sige sætningen højt først.');
  return h;
}

/* ================================================================ drawings of the steps */
const k = `stroke="${T.ink}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`, st = `stroke="${T.ink}" stroke-width="1.8" stroke-dasharray="5 4"`, hv = '#FFFFFF', gl = T.creamDeep;
const glass = (y, ex = '') => (y ? `<path d="M${40 + (y - 20) * 0.1} ${y} H${80 - (y - 20) * 0.1} L75 84 H45 Z" fill="${T.coral}"/>` : '') + `<path d="M38 14 L45 84 H75 L82 14" fill="none" ${k}/>` + ex;
const pil = (d) => `<path d="${d}" fill="none" stroke="${T.teal}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const skaal = (inn) => `<path d="M22 56 Q26 84 60 84 Q94 84 98 56 Z" fill="${T.tealSoft}" ${k}/>` + inn + `<path d="M18 56 H102" ${k}/>`;
const bom = `<path d="M30 55 q2 -12 13 -9 q6 -10 17 -3 q10 -8 17 2 q12 -2 13 10 Z" fill="${hv}" ${k}/>`;
const ark = (inn) => `<rect x="36" y="10" width="48" height="76" rx="2" fill="${hv}" ${k}/>` + inn;
const merke = (inn) => `<rect x="46" y="22" width="28" height="64" rx="3" fill="${gl}" ${k}/>` + inn;
const skive = (inn) => `<ellipse cx="60" cy="76" rx="50" ry="12" fill="${T.tealSoft}" ${k}/><path d="M28 70 V36 Q22 20 40 18 H80 Q98 20 92 36 V70 Z" fill="${gl}" ${k}/>` + inn;
const zig = `<path d="M52 72 l5 -7 l5 7 l5 -7" fill="none" stroke="${T.coral}" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="50" r="6" fill="${T.teal}"/>`;
const TEGN = {
  fly: [ark(`<path d="M60 10 V86" ${st}/>` + pil('M98 46 q-6 -16 -22 -14 M80 26 l-5 6 l7 4')), `<path d="M36 34 L60 10 L84 34 V86 H36 Z" fill="${hv}" ${k}/><path d="M36 34 H60 V10 M60 34 H84" fill="none" ${k}/><path d="M60 34 V86" ${st}/>`, `<path d="M44 86 V34 L68 10 V86 Z" fill="${hv}" ${k}/><path d="M44 34 H68" ${k}/>` + pil('M98 40 q-8 -14 -22 -10 M82 24 l-7 6 l8 5'), `<path d="M10 40 L108 30 L46 58 Z" fill="${hv}" ${k}/><path d="M46 58 L108 30 L58 76 Z" fill="${T.tealSoft}" ${k}/><path d="M24 50 L40 74 L46 58 Z" fill="${hv}" ${k}/>`],
  karse: [skaal(bom) + pil('M60 8 V30 M53 23 l7 8 l7 -8'), skaal(bom) + `<path d="M46 12 q-6 9 0 13 q6 -4 0 -13 M64 8 q-6 9 0 13 q6 -4 0 -13 M80 16 q-6 9 0 13 q6 -4 0 -13" fill="${T.tealSoft}" stroke="${T.teal}" stroke-width="2.2"/>`, skaal(bom + [[40, 50], [50, 46], [60, 49], [70, 46], [80, 51]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.6" fill="${T.coral}"/>`).join('')) + [[44, 20], [56, 12], [66, 24], [76, 16], [52, 30]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.6" fill="${T.coral}"/>`).join(''), `<rect x="14" y="6" width="92" height="64" fill="${T.tealSoft}" ${k}/><path d="M60 6 V70 M14 38 H106" ${k}/><path d="M6 86 H114" ${k}/><path d="M36 66 Q39 84 60 84 Q81 84 84 66 Z" fill="${gl}" ${k}/>` + [42, 50, 58, 66, 74].map((a) => `<path d="M${a} 66 v-12 M${a} 54 q-5 -5 -5 0 q3 3 5 0 q5 -5 5 0 q-3 3 -5 0" fill="none" stroke="${T.teal}" stroke-width="2.4"/>`).join('')],
  saft: [glass(68), glass(28), glass(28, `<path d="M52 76 L94 8" stroke="${T.ink}" stroke-width="5" stroke-linecap="round"/><ellipse cx="51" cy="76" rx="8" ry="5" fill="${hv}" ${k}/>` + pil('M24 40 q-10 14 4 24 M22 66 l7 -1 l-1 -8')), glass(46, `<path d="M88 78 h22 M99 78 l4 -30" ${k}/>`).replace('M88 78 h22 M99 78 l4 -30', 'M88 86 L112 78') + `<ellipse cx="90" cy="85" rx="8" ry="5" fill="${hv}" ${k}/>`],
  merke: [merke(`<path d="M14 26 L34 46 M14 46 L34 26" ${k}/><circle cx="12" cy="22" r="6" fill="${hv}" ${k}/><circle cx="12" cy="50" r="6" fill="${hv}" ${k}/>`), merke(zig + `<path d="M84 78 L104 46 l6 4 L90 82 l-8 4 Z" fill="${T.coral}" ${k}/>`), merke(zig + `<circle cx="60" cy="31" r="4.5" fill="${hv}" ${k}/>`), merke(zig + `<circle cx="60" cy="31" r="4.5" fill="${hv}" ${k}/><path d="M60 31 Q50 14 58 4 M60 31 Q70 14 66 4" fill="none" stroke="${T.teal}" stroke-width="3.4" stroke-linecap="round"/>`)],
  skive: [skive(''), skive(`<path d="M36 34 q12 -8 22 0 q12 7 24 -1 v26 q-12 7 -22 0 q-12 -7 -24 2 Z" fill="${hv}" stroke="${T.inkSoft}" stroke-width="2"/>`), skive(`<rect x="36" y="26" width="48" height="38" rx="3" fill="${T.coralSoft}" ${k}/><circle cx="48" cy="38" r="4" fill="${hv}" stroke="${T.ink}" stroke-width="1.8"/><circle cx="70" cy="50" r="5" fill="${hv}" stroke="${T.ink}" stroke-width="1.8"/>`), skive(`<rect x="36" y="26" width="48" height="38" rx="3" fill="${T.coralSoft}" ${k}/><circle cx="50" cy="45" r="11" fill="${T.coral}" ${k}/><circle cx="71" cy="45" r="11" fill="${T.coral}" ${k}/>`)],
};
const teg = (id, i, s = 1) => svgBox(`<svg width="${120 * s}" height="${94 * s}" viewBox="0 0 120 94" style="display:block">${TEGN[id][i]}</svg>`, 120 * s, 94 * s);

/* ================================================================ G2-740 */
const FEIL4 = [[2, 0, 3, 1], [1, 3, 0, 2], [3, 1, 0, 2], [2, 3, 1, 0], [1, 2, 3, 0]];
function folg({ level, v }, rng) {
  const G = X.nth(B.GJOR, v + [0, 1, 3][level - 1]), o = FEIL4[(v - 1 + level) % 5]; let h = '';
  const topp = () => X.cream(X.col(X.t(G.t, 23, { style: `color:${T.teal}` }) + X.t(`Du skal bruge ${G.du}.`, 18), 1), W, 64, 'padding:0 18px;');
  const bilder = (idx, box) => X.row(idx.map((i) => X.card(X.col(teg(G.id, i) + (box ? X.ans(i + 1, { w: 46, h: 36, calc: 'steg:' + G.id + i }) : ''), 5, 'align-items:center'), fourth, box ? 150 : 106, 'justify-content:center;')).join(''), 8);
  if (level === 1) {
    h += X.sec('Læs opskriften.', () => topp() + tekst(G.st, { numbers: true, fs: 19 }), { gap: 6 });
    h += X.sec('Billederne er blandet. Skriv trinnets nummer.', () => bilder(o, true));
    h += X.sec('Hvilket svar er rigtigt? Sæt ring om det.', () => { const [q, a] = G.k[0], x = G.k[0][2]; return X.card(X.col(X.t(q, 18.5) + wpick(rng, a, x, v % 3, { fs: 17.5, h: 36, gap: 12, calc: 'spm:' + q }), 5), W, 80, 'padding:0 16px;'); });
    h += X.sec('Gør ét trin ad gangen. Farv ringen bagefter.', () => X.row([1, 2, 3, 4].map((i) => X.cream(X.row(nr(i, 26) + ring(30), 12), fourth, 48, 'justify-content:center;')).join(''), 8));
  } else if (level === 2) {
    h += X.sec('Se på billederne. De står i den rigtige rækkefølge.', () => topp() + bilder([0, 1, 2, 3]), { gap: 6 });
    h += X.sec('Sætningerne er blandet. Skriv nummer 1 til 4.', () => o.map((i) => X.card(X.row(X.ans(i + 1, { w: 44, h: 36, calc: 'steg:' + G.st[i] }) + X.p(G.st[i], W - 90, 18.5, { lh: 23 }), 12), W, 48, 'padding:0 12px;')).join(''), { gap: 6 });
    h += X.sec('Svar på spørgsmålene.', () => G.k.map(([q, a]) => X.row(`<div style="width:270px">${X.p(q, 270, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 282, h: 52, write: a }), 'spm:' + q), 12)).join(''), { gap: 2 });
    h += X.sec('Gør det i klassen. Hvordan gik det?', () => X.lines(1, { h: 54 }));
  } else {
    const m = [1, 2, 1, 2, 1][(v - 1) % 5];
    h += X.sec('Et trin mangler i teksten. Billederne viser alle fire.', () => topp() + bilder([0, 1, 2, 3]) + tekst(G.st.filter((_, i) => i !== m), { fs: 18.5 }), { gap: 6 });
    h += X.sec('Skriv det trin, der mangler.', () => X.open(G.st[m], X.lines(1, { h: 54, write: G.st[m] }), 'mangler:' + G.id));
    h += X.sec('Hvor skal det stå? Skriv nummeret.', () => X.card(X.row(X.t('Det er trin nummer', 18.5) + X.ans(m + 1, { w: 50, h: 38, calc: 'stegnr:' + G.id }), 12), W, 52, 'padding:0 16px;'));
    h += X.sec('Hvad kan gå galt, hvis du bytter om på to trin?', () => X.lines(1, { h: 54 }));
    h += X.sec('Prøv selv. Skriv et godt råd til den næste.', () => X.lines(1, { h: 54 }));
  }
  X.note('En opskrift er ikke kun til mad: Den fortæller, hvordan man gør noget, trin for trin. Læs ét trin, gør det, og læs så det næste. Spørg om madallergi, før I smager, og lad eleverne bruge en saks med runde spidser.');
  return h;
}

/* ================================================================ G2-741 */
const SO = ['Først', 'Så', 'Derefter', 'Til sidst'];
function oppskrift({ level, v }, rng) {
  const G = B.GJOR[(v + (level === 2 ? 3 : 1)) % 5], q = step(B.BYDE.filter((x) => !G.st.join(' ').toLowerCase().split(/[^a-zæøå]+/).includes(x[1].toLowerCase())), v, 5, 2, 'by'); let h = '';
  if (level === 1) {
    h += X.sec('Hvilket ord siger, hvad du skal gøre? Sæt ring om det.', () => { const pos = X.positions(rng, 5, 2); return q.map(([s, r, x], i) => rowCard(i, `<div style="width:340px;margin-right:auto">${X.t(s.replace('_', '____'), 18.5)}</div>` + wpick(rng, r, x, pos[i], { fs: 18, h: 36, minW: 74, calc: 'byde:' + s }), 50)).join(''); }, { gap: 6 });
    h += X.sec('Skriv ord, der viser rækkefølgen. Brug hvert ord én gang.', () => bank(SO, { h: 40, fs: 19 }) + G.st.map((s, i) => X.row(teg(G.id, i, 0.56) + X.lines(1, { w: 140, h: 52 }) + X.t(':', 21) + `<div style="width:${W - 252}px">${X.p(s, W - 252, 17.5, { lh: 22 })}</div>`, 8)).join(''), { gap: 4 }); X.pushKey(`${X.page().sec}a`, 'Først, Så, Derefter, Til sidst. (Så og Derefter kan bytte plads.)');
    h += X.sec('Skriv et trin til noget, du kan lave.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Se på billederne. Hvad laver vi?', () => X.row(G.st.map((_, i) => X.card(X.col(teg(G.id, i) + lab(String(i + 1)), 1, 'align-items:center'), fourth, 124, 'justify-content:center;')).join(''), 8));
    h += X.sec('Skriv titlen, og hvad du skal bruge.', () => linje('Titel', { lw: 100, h: 52 }) + linje('Du skal bruge', { lw: 100, h: 52 }), { gap: 1 }); X.pushKey(`${X.page().sec}a`, `${G.t}. Du skal bruge ${G.du}.`);
    h += X.sec('Skriv opskriften. Ordene i rammen kan hjælpe dig.', () => bank(G.v.concat(['Først:', 'Så:', 'Til sidst:']), { h: 42, fs: 19 }) + [1, 2, 3, 4].map((n) => X.row(nr(n, 28) + X.lines(1, { w: W - 38, h: 53 }), 10)).join(''), { gap: 2 }); X.pushKey(`${X.page().sec}a`, G.st.join(' '));
    h += X.sec('Lad en ven læse. Forstod vennen alle trin?', () => sjekk(['Ja, alle.', 'Nej, jeg rettede et trin.'], 48));
  } else {
    h += X.sec('Vælg noget, du kan lave. Skriv titlen, og hvad du skal bruge.', () => X.small(`Forslag: ${X.nth(B.EGNE, v)}, ${X.nth(B.EGNE, v + 2)}`) + X.lines(1, { h: 52 }) + linje('Du skal bruge', { lw: 100, h: 52 }), { gap: 2 });
    h += X.sec('Skriv opskriften trin for trin.', () => bank(['Først:', 'Så:', 'Derefter:', 'Bagefter:', 'Til sidst:'], { h: 40, fs: 18 }) + [1, 2, 3, 4, 5].map((n) => X.row(nr(n, 28) + X.lines(1, { w: W - 38, h: 53 }), 10)).join(''), { gap: 2 });
    h += X.sec('Tegn det færdige.', () => X.draw('', 96), { grow: true });
    h += X.sec('Tjek din opskrift. Sæt kryds.', () => huskeliste(['Trinnene står i den rigtige rækkefølge.', 'Jeg skriver rør, klip eller fold.'], { h: 42 }));
  }
  X.note('Den form af ordet, vi bruger i en opskrift, hedder bydeform: at røre – rør, at klippe – klip, at folde – fold. Den er tit ordet uden e til sidst. Skriver eleverne »du rører«, kan vi godt forstå det, men sådan skriver man ikke en opskrift. Efter ord som »først« og »så« bruger vi kolon her: Først: Hæld lidt saft i et glas. Uden kolon står udsagnsordet forrest: Hæld først lidt saft i et glas.');
  return h;
}
/* ================================================================ G2-672 */
function invitasjon({ level, v }, rng) {
  const I = X.nth(B.INVIT, v + [0, 1, 3][level - 1]); let h = '';
  const tt = level === 2, lh = tt ? 22 : 27, kort = (l = I.l) => X.cream(X.row(X.col([I.til, ...l].map((s, i) => X.t(s, tt ? 17.5 : 19, { style: `line-height:${lh}px;${i === 0 ? `color:${T.teal}` : ''}` })).join('') + X.t(I.fra, tt ? 17.5 : 19, { style: `line-height:${lh}px;margin-top:${tt ? 3 : 6}px` }), 0) + '<span style="flex:1"></span>' + pc(I.p, 92), 10, 'width:100%'), W, (l.length + 2) * lh + (tt ? 18 : 26), 'padding:0 20px;', ' data-no-text="1"');
  if (level === 1) {
    h += X.sec('Læs invitationen.', () => kort());
    h += X.sec('Find svarene i invitationen. Sæt ring om dem.', () => { const pos = X.positions(rng, 5, 2); return B.INVSP.map((q, i) => rowCard(i, `<div style="width:${q === 'Hvornår?' ? 104 : 170}px">${X.t(q, 18.5)}</div>` + wpick(rng, I.a[i], [I.x[i]], pos[i], { fs: q === 'Hvornår?' ? 15 : 17, h: 36, minW: 90, gap: 10, calc: 'inv:' + q }), 52)).join(''); }, { gap: 6 });
    h += X.sec('Svar på invitationen. Skriv den færdig.', () => start('Tak, jeg kommer', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 2 });
  } else if (level === 2) {
    const e = X.nth(B.INVIDE, v);
    h += X.sec('Læs invitationen.', () => kort());
    h += X.sec('Planlæg din egen. Skriv kort.', () => X.small('Forslag: ' + e.join(', ')) + X.grid(['Hvad?', 'Hvem?', 'Hvornår?', 'Hvor?'].map((q) => linje(q, { w: H2, lw: 82, h: 46 })), 2, 1) + linje('Svar senest', { lw: 100, h: 46 }), { gap: 4 });
    h += X.sec('Skriv invitationen.', () => start('Kære', { h: 50 }) + start('Vil I komme til', { h: 50 }) + X.lines(3, { h: 49 }) + start('Hilsen', { h: 48 }), { gap: 2 });
  } else {
    const m = [3, 4, 2, 3, 4][(v - 1) % 5], l = m === 2 ? I.l.filter((_, i) => i !== 2) : I.l.filter((_, i) => i !== m), navn = m === 2 ? 'hvor' : m === 3 ? 'hvornår' : 'svar senest';
    h += X.sec('Noget vigtigt mangler i invitationen. Hvad? Sæt ring om det.', () => kort(l.map((s) => (m === 2 && s === I.l[3] ? s[0].toUpperCase() + s.slice(1) : m === 3 && s === I.l[2] ? s + '.' : s))) + X.card(X.row(X.t('Der mangler', 18.5) + X.pick(['hvornår', 'hvor', 'svar senest'], ['hvornår', 'hvor', 'svar senest'].indexOf(navn), { fs: 18, h: 36, gap: 12, calc: 'invmangler:' + I.hva }), 16), W, 52, 'padding:0 16px;'), { gap: 7 });
    h += X.sec('Skriv din egen invitation til hele klassen.', () => X.small('Husk: hvad, hvem, hvornår, hvor og svar senest') + X.lines(6, { h: 53 }), { gap: 2 });
    h += X.sec('Farv ringen, når det er med.', () => X.row(['hvad', 'hvem', 'hvornår', 'hvor', 'svar senest'].map((s) => X.cream(X.row(ring(26) + X.small(s), 6), (W - 32) / 5, 44, 'justify-content:center;')).join(''), 8));
  }
  X.note('Dagen og måneden skrives med lille bogstav, og datoen får »den« foran: lørdag den 5. juni kl. 14. Datoerne passer med kalenderen for 2027; skift dem gerne ud. Lad hele klassen være inviteret, når I laver rigtige invitationer.');
  return h;
}

/* ================================================================ G2-673 */
const konvolutt = (inn, h = 176) => `<div data-dk-box style="position:relative;width:${W}px;height:${h}px;border:3px solid ${T.ink};border-radius:8px;background:#FFFFFF;box-sizing:border-box"><div style="position:absolute;left:150px;bottom:10px;width:${W - 260}px">${inn}</div></div>`;
function brev({ level, v }, rng) {
  const R = X.nth(B.BREV, v + [0, 2, 0][level - 1]); let h = '';
  const brevet = () => X.cream(X.row(X.col(X.t(R.til, 19.5, { style: 'line-height:28px;margin-bottom:5px' }) + R.l.map((s) => X.t(s, 18.5, { style: 'line-height:26px' })).join('') + X.t(R.fra, 19, { style: 'line-height:28px;margin-top:5px' }), 0) + '<span style="flex:1"></span>' + pc(R.p, 88), 10, 'width:100%'), W, 194, 'padding:0 20px;', ' data-no-text="1"');
  const sprs = R.l.find((s) => s.endsWith('?')), adr = R.adr;
  if (level === 1) {
    h += X.sec('Læs brevet.', brevet);
    h += X.sec('Svar på spørgsmålene. Skriv kort.', () => [['Hvem har skrevet brevet?', R.navn[0]], ['Hvem får brevet?', R.navn[1]], R.q].map(([q, a]) => X.row(`<div style="width:280px">${X.p(q, 280, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 292, h: 49, write: a }), 'brev:' + q), 12)).join(''), { gap: 1 });
    h += X.sec('Hvad skal der stå på kuverten? Skriv nummer 1 til 3.', () => { const o = FEIL3[(v - 1) % 5]; return X.row(o.map((i) => X.card(X.row(X.ans(i + 1, { w: 40, h: 36, calc: 'konv:' + i }) + X.t(adr[i], 16.5), 8), third, 54, 'padding:0 10px;')).join(''), 8) + X.small('Først navnet, så vejen, så postnummer og by.'); }, { gap: 5 });
    h += X.sec('Skriv adressen på kuverten.', () => konvolutt(X.col(adr.map((a) => X.open(a, X.lines(1, { w: W - 260, h: 50, write: a }), 'adr:' + a)).join(''), 0), 164));
  } else if (level === 2) {
    h += X.sec('Læs brevet.', brevet);
    h += X.sec(`Skriv et svar til ${R.navn[0]}.`, () => start(`Kære ${R.navn[0]}`, { h: 51 }) + start('Tak for dit brev. Jeg', { h: 51 }) + X.lines(2, { h: 51 }) + start('Kærlig hilsen', { h: 51 }), { gap: 2 });
    h += X.sec('Skriv adressen på kuverten til brevet ovenfor.', () => X.small(`${adr[0]} bor ${/gade/.test(adr[1]) ? 'i' : 'på'} ${adr[1]}. Postnummer og by er ${adr[2]}.`) + konvolutt(X.col(adr.map((a) => X.open(a, X.lines(1, { w: W - 260, h: 50, write: a }), 'adr:' + a)).join(''), 0), 170), { gap: 3 });
  } else {
    h += X.sec('Skriv et brev til en, du kender.', () => X.small('Fortæl om ' + X.nth(B.BREVOM, v) + ', og stil et spørgsmål.') + start(v % 2 ? 'Kære' : 'Hej', { h: 53 }) + X.lines(6, { h: 53 }), { gap: 1 });
    h += X.sec('Farv ringen, når det er med.', () => X.row(['hilsen først', 'et spørgsmål', 'mit navn til sidst'].map((s) => X.cream(X.row(ring(26) + X.small(s), 8), third, 44, 'justify-content:center;')).join(''), 8));
    h += X.sec('Hvem skal have det? Skriv navn, vej og by.', () => konvolutt(X.col(X.lines(3, { w: W - 260, h: 50 }), 0), 180));
  }
  X.note(`Brevet er opdigtet, og adressen er kun et eksempel. På danske kuverter står postnummeret foran byen på den sidste linje. Få breve bliver sendt i dag, så aflever gerne klassens breve selv. ${level === 3 ? 'Nogle elever vil helst skrive til en i klassen; brug så skolens adresse.' : 'Hjælp eleverne med at finde en rigtig adresse, når de skriver til nogen uden for skolen.'}`);
  return h;
}
const FEIL3 = [[2, 0, 1], [1, 2, 0], [2, 1, 0], [0, 2, 1], [1, 0, 2]];

/* ================================================================ G2-661 */
function plakat({ level, v }, rng) {
  const L = X.nth(B.PLAKAT, v + [0, 1, 0][level - 1]), L2 = X.nth(B.PLAKAT, v + 2), nav = L.w; let h = '';
  const cw = Math.floor((W - 48) / 2), par = (a, g) => X.col([0, 2].map((k) => X.row(a[k] + a[k + 1], 10)).join(''), g);
  const felt4 = (fn, hh) => par(L.f.map((f, i) => X.cream(X.col(lab(f[0]) + fn(f, i), 1), cw, hh, 'padding:4px 12px;')), 7);
  const ramme = (inn, hh) => `<div data-dk-box style="width:${W}px;height:${hh}px;border:3px solid ${T.ink};border-radius:10px;background:#FFFFFF;box-sizing:border-box;padding:10px 13px;display:flex;flex-direction:column;align-items:center;gap:7px" data-no-text="1">${inn}</div>`;
  const DEL = ['overskrift', 'navneskilt', 'stikord'];
  const navnelapp = (num) => X.row((num ? nr(2, 26) : '') + `<span class="no-p" data-dk-box data-no-read="1" style="font-size:17px;font-weight:800;line-height:26px;border:2px solid ${T.ink};border-radius:5px;padding:0 9px;background:#FFFFFF">${esc(nav)}</span>`, 6);
  if (level === 1) {
    h += X.sec('Se på plakaten. Læs det, der står.', () => ramme(X.row(nr(1, 26) + `<span class="no-t" data-dk-box data-no-read="1" style="font-size:27px;line-height:34px;color:${T.teal}">${esc(L.o)}</span>`, 10) + X.row(pc(L.w, 86) + navnelapp(true), 14) + X.row(nr(3, 26) + X.small('Fire felter med få ord'), 6) + felt4((f) => X.t(f[1], 17.5), 56), 336));
    h += X.sec('Hvad hedder delene? Skriv nummeret.', () => X.row(X.rot([0, 1, 2], v).map((i) => X.card(X.row(X.t(DEL[i], 18.5) + X.ans(i + 1, { w: 44, h: 36, calc: 'plakat:' + DEL[i] }), 10), third, 54, 'justify-content:center;')).join(''), 8));
    h += X.sec(`Hvilken overskrift er bedst på en plakat om ${L2.b}? Sæt ring om den.`, () => X.card(wpick(rng, L2.o, L2.x, (v + 1) % 3, { fs: 17, h: 34, vertical: true, gap: 6, cls: 'no-pos', calc: 'overskrift:' + L2.w }), W, 130, 'padding:0 16px;'));
    h += X.sec('Hvilket dyr vil du lave en plakat om?', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Læs stikordene. Hvor skal de stå? Skriv dem.', () => X.grid(mix(rng, L.f).map((f) => X.cream(X.t(f[1], 18), H2, 40, 'justify-content:center;')), 2, 6));
    h += X.sec('Lav plakaten færdig.', () => ramme(X.col(lab('overskrift') + X.lines(1, { w: W - 40, h: 54 }), 0) + X.row(felt('', W - 210, 140) + navnelapp(false), 16) + par(L.f.map((f) => X.cream(X.col(lab(f[0]) + X.open(f[1], X.lines(1, { w: cw - 28, h: 50, write: f[1] }), 'felt:' + f[0]), 0), cw, 78, 'padding:2px 12px;')), 6), 416));
    h += X.sec('Tjek plakaten. Sæt kryds.', () => huskeliste(['Overskriften er stor og kort.', 'Billedet har navneskilt.', 'Der er få ord i hvert felt.', 'Alle kan læse den på afstand.'], { h: 42 }));
  } else {
    h += X.sec('Vælg et dyr, der lever i Danmark. Planlæg plakaten.', () => linje('Mit dyr', { lw: 110, h: 52 }) + X.small('Forslag: ' + X.nth(['rådyr, laks, gråspurv', 'grævling, torsk, havørn', 'krondyr, snog, humlebi', 'ugle, sæl, myre', 'ræv, odder, svane'], v)), { gap: 2 });
    h += X.sec('Tegn planen, og skriv stikord.', () => ramme(X.col(lab('overskrift') + X.lines(1, { w: W - 40, h: 54 }), 0) + X.row(felt('billede med navneskilt', W - 36, 132), 10) + par(L.f.map((f) => X.cream(X.col(lab(f[0]) + X.lines(1, { w: cw - 28, h: 50 }), 0), cw, 78, 'padding:2px 12px;')), 6), 402));
    h += X.sec('Hvor fandt du fakta?', () => X.lines(1, { h: 54 }));
    h += X.sec('Hvad skal andre huske fra din plakat?', () => X.lines(1, { h: 54 }));
  }
  X.note('En god plakat kan læses på afstand: stor overskrift, få ord, tydeligt billede. Lav selve plakaten på et stort stykke papir efter planen. Aftal, hvor eleverne kan lede efter fakta: i en bog, på biblioteket eller på en side, læreren har valgt.');
  return h;
}

/* ================================================================ G2-716 */
const forside = (b, w = 170, h = 212) => `<div data-dk-box data-no-text="1" style="flex-shrink:0;width:${w}px;height:${h}px;border:3px solid ${T.ink};border-radius:5px 10px 10px 5px;background:${b.c ? T.tealSoft : T.coralSoft};box-sizing:border-box;padding:9px 8px;display:flex;flex-direction:column;align-items:center;justify-content:space-between"><div class="no-t" data-dk-box data-no-read="1" style="font-size:19px;line-height:23px;white-space:normal;color:${T.ink};text-align:center;width:${w - 24}px">${esc(b.t)}</div>${pc(b.p, 74)}<div class="no-p" data-dk-box data-no-read="1" style="font-size:15px;line-height:19px;font-weight:700;text-align:center;width:${w - 20}px">${esc(b.a)}<br>Tegnet af ${esc(b.i)}</div></div>`;
function forfatter({ level, v }, rng) {
  const b = X.nth(B.FORF, v + [0, 1, 0][level - 1]), c = X.nth(B.FORF, v + 2); let h = '';
  if (level < 3) {
    h += X.sec('Se på forsiden. Hvem har lavet bogen?', () => X.row(forside(b, 170, level === 1 ? 194 : 212) + X.col([['Titel', b.t], ['Forfatter', b.a], ['Illustrator', b.i]].map(([s, a]) => (level === 1 ? (s === 'Titel' ? X.card(X.col(lab(s) + X.t(a, 19), 2), W - 184, 54, 'padding:0 14px;') : X.card(X.col(lab(s) + wpick(rng, a, [s === 'Forfatter' ? b.i : b.a], (v + (s === 'Forfatter')) % 2, { fs: 18, h: 36, gap: 12, calc: 'bok:' + s }), 2), W - 184, 64, 'padding:0 14px;')) : X.col(lab(s) + X.open(a, X.lines(1, { w: W - 184, h: 50, write: a }), 'bok:' + s), 0))).join(''), 6), 14, 'align-items:center'));
  }
  if (level === 1) {
    h += X.sec('Hvem gør det? Sæt ring om det rigtige.', () => X.unpat(rng, X.rot(B.JOBB, v).slice(0, 5), (x) => x[1]).map(([s, i], n) => rowCard(n, `<div style="width:270px;margin-right:auto">${X.t(s, 18.5)}</div>` + X.pick(['forfatteren', 'illustratoren'], i, { fs: 17.5, h: 36, gap: 8, calc: 'jobb:' + s }), 50)).join(''), { gap: 6 });
    h += X.sec('Hvad vil du helst lave? Farv ringen, og fortæl hvorfor.', () => sjekk(['skrive teksten', 'tegne billederne', 'begge dele'], 48));
    h += X.sec('Find på en titel til en bog, du vil lave.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Find en bog, du har lånt. Skriv det, der står på den.', () => ['Titel', 'Forfatter', 'Illustrator'].map((s) => linje(s, { lw: 110, h: 52 })).join(''), { gap: 1 });
    h += X.sec('Forfatteren eller illustratoren: Hvem gør hvad?', () => X.row(X.rot(B.JOBB, v).slice(0, 2).concat(X.rot(B.JOBB, v).slice(3, 4)).map(([s, i]) => X.cream(X.col(X.t(s, 16.5) + X.open(i ? 'illustratoren' : 'forfatteren', X.lines(1, { w: third - 24, h: 50, write: i ? 'illustratoren' : 'forfatteren' }), 'jobb:' + s), 1), third, 86, 'padding:0 12px;')).join(''), 8));
    h += X.sec('Tegn en ny forside til den bog, du har lånt.', () => X.draw('', 110), { grow: true });
  } else {
    h += X.sec('Vælg en bog, du har lånt. Udfyld kortet.', () => X.row(felt('forsiden', 170, 230) + X.col(['Titel', 'Forfatter', 'Illustrator'].map((s) => X.col(lab(s) + X.lines(1, { w: W - 184, h: 50 }), 0)).join(''), 4), 14));
    h += X.sec('Hvad fortæller billederne, som ikke står i teksten?', () => X.lines(2, { h: 54 }));
    h += X.sec('Kender du flere bøger af den samme forfatter? Skriv en.', () => X.lines(1, { h: 54 }));
    h += X.sec(X.nth(['Hvad vil du spørge den, der har lavet bogen, om?', 'Hvem vil du læse bogen for? Skriv hvorfor.', 'Hvilket billede kan du bedst lide? Fortæl, hvad det viser.', 'Hvad ville du have tegnet på forsiden? Skriv.', 'Hvad lærte du af bogen, eller hvad var sjovt?'], v), () => X.lines(2, { h: 54 }));
  }
  X.note('Bøgerne på forsiderne er opdigtede. Den, der skriver, hedder forfatter, og den, der tegner, hedder illustrator. Nogle gange er det den samme person. Navnene står på forsiden eller på de første sider i bogen. Klassen skal bruge bøger fra biblioteket til denne side.');
  return h;
}

/* ================================================================ G2-642 */
const ikon = (inn) => svgBox(`<svg width="44" height="40" viewBox="0 0 44 40" style="display:block">${inn}</svg>`, 44, 40);
const STEG5 = [['læs', `<path d="M3 20 Q22 2 41 20 Q22 38 3 20 Z" fill="#FFFFFF" ${k}/><circle cx="22" cy="20" r="7" fill="${T.ink}"/>`], ['husk', `<path d="M10 26 q-8 -14 6 -18 q10 -7 18 2 q8 8 -2 17 q-10 6 -22 -1 Z" fill="${T.coralSoft}" ${k}/><circle cx="12" cy="33" r="3" fill="${T.coralSoft}" stroke="${T.ink}" stroke-width="2"/>`], ['dæk til', `<rect x="6" y="6" width="26" height="28" rx="2" fill="#FFFFFF" ${k}/><rect x="14" y="14" width="26" height="22" rx="2" fill="${T.teal}" ${k}/>`], ['skriv', `<path d="M8 34 l4 -11 L30 5 l8 7 L19 31 Z" fill="${T.coral}" ${k}/>`], ['sammenlign', `<rect x="3" y="8" width="17" height="24" rx="2" fill="#FFFFFF" ${k}/><rect x="24" y="8" width="17" height="24" rx="2" fill="#FFFFFF" ${k}/><path d="M7 16 h9 M7 23 h9 M28 16 h9 M28 23 h9" stroke="${T.teal}" stroke-width="2.6"/>`]];
function skrivav({ level, v }, rng) {
  const L = level === 1 ? step(B.AV2, v, 6, 3, 'av1') : level === 2 ? step(B.AV3, v, 5, 2, 'av2') : step(B.AVS, v, 4, 2, 'av3'); let h = '';
  h += X.sec('Skriv af på denne måde.', () => X.row(STEG5.map(([s, i], n) => X.cream(X.col(ikon(i) + X.small(`${n + 1} ${s}`), 2, 'align-items:center'), (W - 32) / 5, 78, 'justify-content:center;')).join(''), 8));
  h += X.sec(level === 1 ? 'Læs ordene, dæk dem til, og skriv.' : level === 2 ? 'Læs hele linjen, dæk til, og skriv det hele på én gang.' : 'Læs sætningen, dæk til, og skriv.', () => L.map((s) => (level === 1 ? X.row(`<div style="width:238px">${X.p(s, 238, 19.5, { lh: 24 })}</div>` + X.open(s, X.lines(1, { w: W - 290, h: 53, write: s }), 'avskrift:' + s) + ring(30), 10) : X.row(`<div style="width:${W - 50}px">${X.t(s, 20)}</div>` + ring(30), 10) + X.open(s, X.lines(1, { h: 54, write: s }), 'avskrift:' + s))).join(''), { gap: level === 1 ? 4 : 1 });
  if (level === 1) h += X.sec('Hvilket ord var sværest? Skriv det tre gange.', () => X.row([1, 2, 3].map(() => X.lines(1, { w: third, h: 54 })).join(''), 8));
  if (level === 2) h += X.sec('Hvor mange linjer var uden fejl?', () => X.card(X.row(X.t('uden fejl', 18.5) + X.open('elevens eget tal', `<div data-dk-box style="width:50px;height:38px;border:2.5px solid ${T.ink};border-radius:8px;background:#FFFFFF;box-sizing:border-box"></div>`), 12), W, 52, 'padding:0 16px;'));
  if (level === 3) h += X.sec('Lav en svær sætning til en ven. Skriv den.', () => X.lines(2, { h: 54 }));
  X.note('Farv ringen, når linjen er sammenlignet bogstav for bogstav og er rigtig. Målet er at huske hele ordet, ikke at blive først færdig. Ordene har dobbelt konsonant og stumme bogstaver. Elever, der har brug for det, dækker ét ord til ad gangen.');
  return h;
}

const PAGES = {
  'G2-738': { fn: faktabok, mode: 'fagbog', short: 'indhold, billedtekst og register', stage: 17, aim: 'Eleven finder vej i en fagbog ved hjælp af indholdsfortegnelse, overskrift, billedtekst og stikordsregister.', hint: 'Leg »find siden« med en fagbog fra biblioteket.' },
  'G1-890': { fn: nett, mode: 'hjemmeside', short: 'delene på en hjemmeside', stage: 17, aim: 'Eleven kender delene på en hjemmeside og ved, hvad man kan trykke på.', hint: 'Åbn en hjemmeside for børn på storskærm, og peg på delene sammen.' },
  'G2-739': { fn: avsnitt, mode: 'avsnitt', short: 'fagtekst i afsnit', stage: 17, aim: 'Eleven ordner fakta om et dyr i afsnit med overskrift.', hint: 'Sorter faktasætninger på sedler i tre bunker, før I skriver.' },
  'G2-740': { fn: folg, mode: 'folg', short: 'følg en opskrift', stage: 17, aim: 'Eleven læser en opskrift og gør trinnene i den rigtige rækkefølge.', hint: 'Læs ét trin højt, og lad alle gøre det, før I læser det næste.' },
  'G2-741': { fn: oppskrift, mode: 'oppskrift', short: 'skriv en opskrift', stage: 17, aim: 'Eleven skriver en opskrift med korte trin i den rigtige rækkefølge.', hint: 'Lad en elev læse opskriften højt, mens en anden gør præcis det, der står.' },
  'G2-672': { fn: invitasjon, mode: 'invitasjon', short: 'en invitation', stage: 17, aim: 'Eleven skriver en invitation, der siger hvad, hvem, hvornår, hvor og svar senest.', hint: 'Lav en rigtig invitation til noget, klassen skal lave.' },
  'G2-673': { fn: brev, mode: 'brev', short: 'et brev', stage: 17, aim: 'Eleven skriver et brev med hilsen, indhold og afslutning og skriver en adresse på en kuvert.', hint: 'Aflever et rigtigt brev til en anden klasse, og vent på svar.' },
  'G2-661': { fn: plakat, mode: 'plakat', short: 'en plakat om et dyr', stage: 17, aim: 'Eleven planlægger en plakat med overskrift, billede og stikord.', hint: 'Se på plakater på skolen: Hvilke kan I læse fra den anden side af rummet?' },
  'G2-716': { fn: forfatter, mode: 'forfatter', short: 'forfatter og illustrator', stage: 17, aim: 'Eleven ved, hvad en forfatter og en illustrator gør, og finder navnene på en bog.', hint: 'Læs navnene højt, hver gang I begynder på en ny bog.' },
  'G2-642': { fn: skrivav, mode: 'skrivav', short: 'skriv rigtigt af', stage: 17, aim: 'Eleven husker ord og sætninger og skriver dem af uden fejl.', hint: 'Vis de fem trin på tavlen med en sætning først.' },
};
module.exports = { PAGES, build: D.builder(PAGES), TEGN };
