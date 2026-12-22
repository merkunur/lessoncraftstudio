/**
 * _no-lit-2-sider-f.js: Norwegian 2. trinn: facts and instructions (G2-738, G1-890, G2-739, G2-740, G2-741), letters, posters and books
 * (G2-672, G2-673, G2-661, G2-716) and copying (G2-642). Texts: data/literacy/no-lit-2-fakta.js. The small drawings of the steps are
 * drawn here in the colours of the page.
 */
'use strict';
const D = require('./_no-lit-2-deler.js');
const { X, W, T, esc, H2, pc, third, fourth, step, tekst, bank, spm, felt, linje, huskeliste, rowCard, wpick, svgBox, sjekk, start, mix, ring } = D;
const B = require('../../../data/literacy/no-lit-2-fakta.js');
const abc = (a) => a.slice().sort((x, y) => x.localeCompare(y, 'no'));
const nr = (n, s = 28) => `<span class="no-t" data-dk-box style="flex-shrink:0;width:${s}px;height:${s}px;line-height:${s}px;border-radius:50%;background:${T.teal};color:#FFFFFF;text-align:center;font-size:17px">${n}</span>`;
const lab = (s, w, o = {}) => X.small(s, w, `font-weight:800;color:${T.teal};${o.style || ''}`);

/* ================================================================ G2-738 */
function faktabok({ level, v }, rng) {
  const K = X.nth(B.BOK, v), others = B.BOK.filter((k) => k !== K); let h = '';
  const innhold = (w) => X.cream(X.col(`<span class="no-t" data-dk-box data-no-read="1" style="font-size:20px;line-height:28px;color:${T.teal}">Innhold</span>` + B.BOK.map((k) => X.row(X.t(k.k, 18.5, { style: 'line-height:26px' }) + '<span style="flex:1;border-bottom:2px dotted #8A8276;height:18px"></span>' + X.t(String(k.s), 18.5, { style: 'line-height:26px' }), 6, `width:${w - 36}px`)).join(''), 0), w, 178, 'padding:0 18px;', ' data-no-text="1"');
  const side = (w, num) => X.card(X.col(X.row((num ? nr(1, 24) : '') + `<span class="no-t" data-dk-box data-no-read="1" style="font-size:22px;line-height:28px;color:${T.teal}">${esc(K.k)}</span><span style="flex:1"></span>` + X.small(`side ${K.s}`), 8, `width:${w - 32}px`) + X.row(X.col(D.bryt(K.l, 40).map((l) => X.t(l, 18, { style: 'line-height:25px' })).join(''), 0, `width:${w - 190}px`) + X.col(pc(K.p, 92) + X.row((num ? nr(2, 24) : '') + X.small(K.bt, num ? 116 : 146, 'text-align:center'), 4), 3, 'align-items:center'), 8), 5), w, 184, 'padding:0 16px;', ' data-no-text="1"');
  const n = (q) => X.ans(q, { w: 54, h: 38, calc: 'side:' + q });
  if (level === 1) {
    const q = X.rot(others, v).slice(0, 3);
    h += X.sec('Dette er innholdet i boka I fjæra. På hvilken side står det?', () => X.row(innhold(H2 - 20) + X.col(q.map((k, i) => X.card(X.row(X.t(`Jeg vil lese om ${k.k.toLowerCase()}.`, 17) + '<span style="flex:1"></span>' + X.ans(k.s, { w: 48, h: 38, calc: 'side:' + k.k }), 6, 'width:100%'), H2 + 10, 54, 'padding:0 10px;')).join(''), 8), 10));
    h += X.sec('Les siden.', () => side(W, true));
    h += X.sec('Hva heter delene? Sett ring rundt.', () => X.row([['overskrift', 'bildetekst', 1], ['bildetekst', 'innhold', 2]].map(([r, x, k]) => X.card(X.row(nr(k, 26) + wpick(rng, r, [x], (k + v) % 2, { fs: 17, h: 34, calc: 'del:' + k }), 12), H2, 54, 'padding:0 12px;')).join(''), 10));
    h += X.sec('Svar på spørsmålet. Sett ring rundt.', () => spm(rng, [[K.q[v % 3][0], K.q[v % 3][1], ...K.q[v % 3][2]]], { h: 78, n: 3 }));
  } else if (level === 2) {
    h += X.sec('Bruk innholdet. Hvilken side må du slå opp på?', () => X.row(innhold(H2 - 60) + X.col([['krabber', 4], ['fugler ved sjøen', 8], ['et dyr med fem armer', 16]].map(([s, a]) => X.card(X.row(X.t(s, 18) + '<span style="flex:1"></span>' + X.ans(a, { w: 48, h: 38, calc: 'side:' + s }), 6, 'width:100%'), H2 + 50, 54, 'padding:0 12px;')).join(''), 8), 10));
    h += X.sec('Les siden.', () => side(W));
    h += X.sec('Svar på spørsmålene.', () => X.rot(K.q, v).slice(0, 2).map(([q, a]) => X.row(`<div style="width:300px">${X.p(q, 300, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 312, h: 52, write: a }), 'spm:' + q), 12)).join(''), { gap: 2 });
    h += X.sec('Skriv en ny bildetekst til bildet.', () => X.lines(1, { h: 54 }));
  } else {
    const rg = abc(B.REG.map((r) => r[0])).map((w) => B.REG.find((r) => r[0] === w)), ask = step(B.REG, v, 3, 3, 'rg');
    h += X.sec('Les siden.', () => side(W));
    h += X.sec('Et register står bakerst i boka. Hvilken side?', () => X.cream(X.grid(rg.map(([w, s]) => X.t(`${w} ${s}`, 18)), 4, 5), W, 72, 'padding:0 30px;') + X.row(ask.map(([w, s]) => X.card(X.row(X.t(w, 18) + X.ans(s, { w: 50, h: 38, calc: 'register:' + w }), 10), third, 52, 'justify-content:center;')).join(''), 8), { gap: 6 });
    h += X.sec('Svar på spørsmålene.', () => K.q.map(([q, a]) => X.row(`<div style="width:300px">${X.p(q, 300, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 312, h: 50, write: a }), 'spm:' + q), 12)).join(''), { gap: 1 });
    h += X.sec('Hvordan er registeret ordnet?', () => X.lines(1, { h: 50 })); X.pushKey(`${X.page().sec}a`, 'etter alfabetet');
  }
  X.note('Boka «I fjæra» er oppdiktet, men faktaene stemmer. Finn en ekte faktabok, og let etter innhold, overskrifter, bildetekster og register. Innholdet står foran i boka og følger sidene, registeret står bakerst og følger alfabetet.');
  return h;
}

/* ================================================================ G1-890 */
function nett({ level, v }, rng) {
  const N = X.nth(B.NETT, v), DEL = ['overskrift', 'lenke', 'bildetekst', 'film', 'søkefelt'], PLASS = X.rot([0, 1, 2, 3, 4], v); let h = '';
  const m = (d) => nr(PLASS.indexOf(d) + 1, 26);
  const film = `<svg width="150" height="70" viewBox="0 0 150 70" style="display:block"><rect x="1.5" y="1.5" width="147" height="67" rx="6" fill="${T.ink}" stroke="${T.ink}" stroke-width="2"/><circle cx="75" cy="35" r="19" fill="#FFFFFF"/><path d="M69 25 L86 35 L69 45 Z" fill="${T.ink}"/></svg>`;
  const lupe = `<svg width="24" height="24" viewBox="0 0 24 24" style="display:block"><circle cx="10" cy="10" r="6.5" fill="none" stroke="${T.ink}" stroke-width="2.6"/><path d="M15 15 L21 21" stroke="${T.ink}" stroke-width="3" stroke-linecap="round"/></svg>`;
  const side = (num) => `<div data-dk-box data-no-text="1" style="width:${W}px;height:300px;border:3px solid ${T.ink};border-radius:12px;background:#FFFFFF;box-sizing:border-box;overflow:hidden">` +
    `<div style="height:46px;background:${T.tealSoft};display:flex;align-items:center;justify-content:space-between;padding:0 14px"><span class="no-t" data-dk-box data-no-read="1" style="font-size:20px;line-height:26px;color:${T.teal}">${esc(N.n)}</span>` + X.row((num ? m(4) : '') + `<div data-dk-box style="width:170px;height:30px;border:2px solid ${T.ink};border-radius:15px;background:#FFFFFF;display:flex;align-items:center;justify-content:space-between;padding:0 10px;box-sizing:border-box"><span class="no-p" style="font-size:15px;color:${T.inkSoft}">Søk</span>${svgBox(lupe, 24, 24)}</div>`, 6) + '</div>' +
    X.row(`<div style="width:138px;height:246px;padding:14px 0 0 14px;box-sizing:border-box">` + X.col(N.k.map((k, i) => X.row((num && i === 1 ? m(1) : '') + `<span class="no-p" data-dk-box data-no-read="1" style="font-size:18px;font-weight:700;line-height:26px;color:${T.teal};text-decoration:underline">${esc(k)}</span>`, 5)).join(''), 12) + '</div>' +
      X.col(X.row((num ? m(0) : '') + `<span class="no-t" data-dk-box data-no-read="1" style="font-size:25px;line-height:32px;color:${T.ink}">${esc(N.o)}</span>`, 8) + D.bryt(N.l, 46).map((l) => X.t(l, 17.5, { style: 'line-height:24px' })).join('') +
        X.row(X.col(pc(N.p, 82) + X.row((num ? m(2) : '') + X.small(N.bt, 190), 5), 2, 'align-items:flex-start') + X.col(svgBox(film, 150, 70) + X.row((num ? m(3) : '') + X.small(N.f, 170), 5), 6, 'align-items:flex-start'), 18, 'align-items:flex-end;margin-top:4px'), 3, `width:${W - 168}px`), 8, 'align-items:flex-start') + '</div>';
  h += X.sec(level === 1 ? 'Dette er en nettside. Se på delene med nummer.' : 'Les nettsiden.', () => side(level < 3));
  if (level === 1) {
    h += X.sec('Hvilket nummer har delen? Skriv det.', () => X.grid(DEL.map((d, i) => X.card(X.row(X.t(d, 18) + X.ans(PLASS.indexOf(i) + 1, { w: 44, h: 36, calc: 'nettdel:' + d }), 10), third, 52, 'justify-content:center;')), 3, 6));
    h += X.sec('Hva trykker du på? Sett ring rundt.', () => { const q = [[N.vil[0], N.vil[1], N.k.filter((k) => k !== N.vil[1])], ['Du vil se en film.', N.f, [N.n, 'Søk']]], pos = X.positions(rng, 2, 3); return q.map(([s, r, x], i) => X.card(X.col(X.row(X.num(i) + X.t(s, 18), 8) + `<div style="padding-left:28px">${wpick(rng, r, x, pos[i], { fs: 17, h: 34, calc: 'trykk:' + s })}</div>`, 5), W, 78, 'padding:0 14px;')).join(''); }, { gap: 6 });
  } else if (level === 2) {
    h += X.sec('Hva heter delene? Skriv ordet.', () => bank(abc(DEL), { h: 40, fs: 18 }) + X.grid(PLASS.map((d, i) => X.row(nr(i + 1, 28) + X.open(DEL[d], X.lines(1, { w: third - 40, h: 50, write: DEL[d] }), 'nettord:' + DEL[d]), 6)), 3, 3), { gap: 5 });
    h += X.sec('Finn svaret på nettsiden. Skriv det.', () => N.q.map(([q, a]) => X.row(`<div style="width:270px">${X.p(q, 270, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 282, h: 52, write: a }), 'spm:' + q), 12)).join(''), { gap: 2 });
    h += X.sec('Hva skjer når du trykker på en lenke?', () => X.lines(1, { h: 52 })); X.pushKey(`${X.page().sec}a`, 'for eksempel: Jeg kommer til en ny side.');
  } else {
    h += X.sec('Finn svaret på nettsiden. Skriv det.', () => N.q.map(([q, a]) => X.row(`<div style="width:270px">${X.p(q, 270, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 282, h: 52, write: a }), 'spm:' + q), 12)).join(''), { gap: 2 });
    h += X.sec('Hvilket ord vil du skrive i søkefeltet?', () => linje(X.nth(['Du vil vite hva bjørnen spiser.', 'Du vil vite hvor reven sover.', 'Du vil vite hvor varm sola er.', 'Du vil vite hvilke lys du må ha.', 'Du vil finne oppskrift på boller.'], v), { lw: 290, h: 52 })); X.pushKey(`${X.page().sec}a`, X.nth(['bjørn', 'rev', 'sol', 'lys', 'boller'], v));
    h += X.sec('Lag din egen nettside. Skriv ordene.', () => linje('overskrift', { lw: 116, h: 50 }) + X.row(['lenke', 'lenke'].map((s) => linje(s, { lw: 60, w: H2, h: 50 })).join(''), 10) + linje('bildetekst', { lw: 116, h: 50 }), { gap: 1 });
  }
  X.note('Nettsiden er oppdiktet. Vis gjerne en ekte nettside for barn på storskjerm, og finn de samme delene. Snakk om at ikke alt på nettet er sant: Hvem har laget siden, og hvorfor? Spør en voksen før du trykker på noe ukjent.');
  return h;
}

/* ================================================================ G2-739 */
function avsnitt({ level, v }, rng) {
  const F = X.nth(B.DYR, v); let h = '';
  if (level === 1) {
    const heads = F.a.map((a) => a[0]), pos = [[0, 2, 1], [1, 0, 2], [2, 1, 0], [1, 2, 0], [0, 1, 2]][(v - 1) % 5];
    h += X.sec('Les om dyret. Hvilken overskrift passer? Sett ring rundt.', () => F.a.map(([o, l], i) => { const op = heads.filter((x) => x !== o); op.splice(pos[i], 0, o); return X.card(X.col(X.pick(op, op.indexOf(o), { fs: 16.5, h: 34, gap: 8, calc: 'avsnitt:' + l[0] }) + X.row(X.col(D.bryt(l, 62).map((s) => X.t(s, 18, { style: 'line-height:25px' })).join(''), 0) + (i === 0 ? '<span style="flex:1"></span>' + pc(F.w, 56) : ''), 8, `width:${W - 32}px`), 6), W, 116, 'padding:0 16px;', ' data-no-text="1"'); }).join(''), { gap: 7 });
    h += X.sec('Hva heter teksten? Lag en tittel.', () => X.lines(1, { h: 54 }));
    h += X.sec('Skriv en setning til om dyret.', () => X.lines(1, { h: 54 }));
    h += X.sec('Tegn dyret der det bor.', () => X.draw('', 110), { grow: true });
  } else if (level === 2) {
    h += X.sec(`Skriv om ${F.n.toLowerCase()}. Stikkordene hjelper deg.`, () => X.row(F.a.map(([o, , s]) => X.cream(X.col(lab(o, third - 20) + s.map((x) => X.t(x, 17, { style: 'line-height:22px' })).join(''), 1), third, 76, 'padding:0 10px;')).join(''), 8));
    h += X.sec('Skriv et avsnitt under hver overskrift.', () => F.a.map(([o]) => X.t(o, 20, { style: `color:${T.teal}` }) + X.lines(2, { h: 52 })).join(''), { gap: 1 });
    h += X.sec('Tegn, og skriv en bildetekst.', () => X.row(felt('', 200, 92) + X.lines(1, { w: W - 212, h: 54 }), 12)); X.pushKey(`${X.page().sec - 1}a`, F.a.map((a) => a[1].join(' ')).join(' / '));
  } else {
    h += X.sec('Velg et dyr. Skriv en tittel som gjør folk nysgjerrige.', () => X.lines(1, { h: 54 }) + X.small('Forslag: ' + X.nth(['laks, maur, rådyr', 'ugle, sel, ulv', 'elg, humle, torsk', 'rev, frosk, ørn', 'hval, grevling, bie'], v)), { gap: 2 });
    h += X.sec('Lag tre avsnitt. Skriv overskriften først.', () => [1, 2, 3].map((n) => X.row(nr(n, 26) + X.lines(1, { w: H2 - 36, h: 50 }), 10) + X.lines(2, { h: 50 })).join(''), { gap: 0 });
    h += X.sec('Les teksten din. Kryss av.', () => huskeliste(['Hvert avsnitt handler om én ting.', 'Jeg har sjekket fakta i en bok.', 'Stor bokstav og punktum er med.', 'Jeg har skrevet hvor jeg fant fakta.'], { h: 42 }));
  }
  X.note('Et avsnitt handler om én ting. La en linje stå tom mellom avsnittene. Hjelp elevene å finne to eller tre stikkord til hvert avsnitt før de skriver, og la dem si setningen høyt først.');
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
  const G = X.nth(B.GJOR, v), o = FEIL4[(v - 1 + level) % 5]; let h = '';
  const topp = () => X.cream(X.col(X.t(G.t, 23, { style: `color:${T.teal}` }) + X.t(`Du trenger ${G.du}.`, 18), 1), W, 64, 'padding:0 18px;');
  const bilder = (idx, box) => X.row(idx.map((i) => X.card(X.col(teg(G.id, i) + (box ? X.ans(i + 1, { w: 46, h: 36, calc: 'steg:' + G.id + i }) : ''), 5, 'align-items:center'), fourth, box ? 150 : 106, 'justify-content:center;')).join(''), 8);
  if (level === 1) {
    h += X.sec('Les oppskriften.', () => topp() + tekst(G.st, { numbers: true, fs: 19 }), { gap: 6 });
    h += X.sec('Bildene er blandet. Skriv nummeret til steget.', () => bilder(o, true));
    h += X.sec('Hvilket svar er riktig? Sett ring rundt.', () => { const [q, a] = G.k[0], x = G.k[0][2]; return X.card(X.col(X.t(q, 18.5) + wpick(rng, a, x, v % 3, { fs: 17.5, h: 36, gap: 12, calc: 'spm:' + q }), 5), W, 80, 'padding:0 16px;'); });
    h += X.sec('Gjør ett steg om gangen. Fargelegg ringen etterpå.', () => X.row([1, 2, 3, 4].map((i) => X.cream(X.row(nr(i, 26) + ring(30), 12), fourth, 48, 'justify-content:center;')).join(''), 8));
  } else if (level === 2) {
    h += X.sec('Se på bildene. De står i riktig rekkefølge.', () => topp() + bilder([0, 1, 2, 3]), { gap: 6 });
    h += X.sec('Setningene er blandet. Skriv nummer 1 til 4.', () => o.map((i) => X.card(X.row(X.ans(i + 1, { w: 44, h: 36, calc: 'steg:' + G.st[i] }) + X.p(G.st[i], W - 90, 18.5, { lh: 23 }), 12), W, 48, 'padding:0 12px;')).join(''), { gap: 6 });
    h += X.sec('Svar på spørsmålene.', () => G.k.map(([q, a]) => X.row(`<div style="width:270px">${X.p(q, 270, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 282, h: 52, write: a }), 'spm:' + q), 12)).join(''), { gap: 2 });
    h += X.sec('Gjør det i klassen. Hvordan gikk det?', () => X.lines(1, { h: 54 }));
  } else {
    const m = [1, 2, 1, 2, 1][(v - 1) % 5];
    h += X.sec('Et steg mangler i teksten. Bildene viser alle fire.', () => topp() + bilder([0, 1, 2, 3]) + tekst(G.st.filter((_, i) => i !== m), { fs: 18.5 }), { gap: 6 });
    h += X.sec('Skriv steget som mangler.', () => X.open(G.st[m], X.lines(1, { h: 54, write: G.st[m] }), 'mangler:' + G.id));
    h += X.sec('Hvor skal det stå? Skriv nummer.', () => X.card(X.row(X.t('Det er steg nummer', 18.5) + X.ans(m + 1, { w: 50, h: 38, calc: 'stegnr:' + G.id }), 12), W, 52, 'padding:0 16px;'));
    h += X.sec('Hva kan gå galt hvis du bytter om på to steg?', () => X.lines(2, { h: 54 }));
    h += X.sec('Prøv selv. Skriv et godt råd til den neste.', () => X.lines(1, { h: 54 }));
  }
  X.note('En oppskrift gjelder ikke bare mat: Den forteller hvordan vi gjør noe, steg for steg. Les ett steg, gjør det, og les det neste. Spør om matallergi før dere smaker, og la elevene bruke saks med butt spiss.');
  return h;
}

/* ================================================================ G2-741 */
const SO = ['Først', 'Så', 'Etterpå', 'Til slutt'];
function oppskrift({ level, v }, rng) {
  const G = B.GJOR[(v + 1) % 5], q = step(B.BYDE.filter((x) => !G.st.join(' ').toLowerCase().split(/[^a-zæøå]+/).includes(x[1].toLowerCase())), v, 5, 2, 'by'); let h = '';
  if (level === 1) {
    h += X.sec('Hvilket ord sier hva du skal gjøre? Sett ring rundt.', () => { const pos = X.positions(rng, 5, 2); return q.map(([s, r, x], i) => rowCard(i, `<div style="width:340px;margin-right:auto">${X.t(s.replace('_', '____'), 18.5)}</div>` + wpick(rng, r, x, pos[i], { fs: 18, h: 36, minW: 74, calc: 'byde:' + s }), 50)).join(''); }, { gap: 6 });
    h += X.sec('Skriv ord som viser rekkefølgen. Bruk hvert ord én gang.', () => bank(SO, { h: 40, fs: 19 }) + G.st.map((s, i) => X.row(teg(G.id, i, 0.56) + X.lines(1, { w: 140, h: 52 }) + X.t(':', 21) + `<div style="width:${W - 252}px">${X.p(s, W - 252, 17.5, { lh: 22 })}</div>`, 8)).join(''), { gap: 4 }); X.pushKey(`${X.page().sec}a`, 'Først, Så, Etterpå, Til slutt. (Så og Etterpå kan bytte plass.)');
    h += X.sec('Skriv et steg til noe du kan lage.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Se på bildene. Hva lager vi?', () => X.row(G.st.map((_, i) => X.card(X.col(teg(G.id, i) + lab(String(i + 1)), 1, 'align-items:center'), fourth, 124, 'justify-content:center;')).join(''), 8));
    h += X.sec('Skriv tittel og hva du trenger.', () => linje('Tittel', { lw: 100, h: 52 }) + linje('Du trenger', { lw: 100, h: 52 }), { gap: 1 }); X.pushKey(`${X.page().sec}a`, `${G.t}. Du trenger ${G.du}.`);
    h += X.sec('Skriv oppskriften. Ordene i ruta kan hjelpe deg.', () => bank(G.v.concat(['Først:', 'Så:', 'Til slutt:']), { h: 42, fs: 19 }) + [1, 2, 3, 4].map((n) => X.row(nr(n, 28) + X.lines(1, { w: W - 38, h: 53 }), 10)).join(''), { gap: 2 }); X.pushKey(`${X.page().sec}a`, G.st.join(' '));
    h += X.sec('La en venn lese. Forsto vennen alle stegene?', () => sjekk(['Ja, alle.', 'Nei, jeg endret et steg.'], 48));
  } else {
    h += X.sec('Velg noe du kan lage. Skriv tittel og hva du trenger.', () => X.small(`Forslag: ${X.nth(B.EGNE, v)}, ${X.nth(B.EGNE, v + 2)}`) + X.lines(1, { h: 52 }) + linje('Du trenger', { lw: 100, h: 52 }), { gap: 2 });
    h += X.sec('Skriv oppskriften steg for steg.', () => bank(['Først:', 'Så:', 'Deretter:', 'Etterpå:', 'Til slutt:'], { h: 40, fs: 18 }) + [1, 2, 3, 4, 5].map((n) => X.row(nr(n, 28) + X.lines(1, { w: W - 38, h: 53 }), 10)).join(''), { gap: 2 });
    h += X.sec('Tegn det ferdige.', () => X.draw('', 96), { grow: true });
    h += X.sec('Sjekk oppskriften din. Kryss av.', () => huskeliste(['Stegene står i riktig rekkefølge.', 'Jeg skriver rør, klipp eller brett.'], { h: 42 }));
  }
  X.note('Verbformen i en oppskrift heter imperativ eller bydeform: å røre – rør, å klippe – klipp, å brette – brett. Den er som regel verbet uten e til slutt. Skriver elevene «du rører», kan vi forstå det, men oppskrifter er ikke skrevet slik. Etter ord som «først» og «så» bruker vi kolon: Først: Hell litt saft i et glass. Uten kolon står verbet først: Hell først litt saft i et glass.');
  return h;
}
/* ================================================================ G2-672 */
function invitasjon({ level, v }, rng) {
  const I = X.nth(B.INVIT, v); let h = '';
  const tt = level === 2, lh = tt ? 22 : 27, kort = (l = I.l) => X.cream(X.row(X.col([I.til, ...l].map((s, i) => X.t(s, tt ? 17.5 : 19, { style: `line-height:${lh}px;${i === 0 ? `color:${T.teal}` : ''}` })).join('') + X.t(I.fra, tt ? 17.5 : 19, { style: `line-height:${lh}px;margin-top:${tt ? 3 : 6}px` }), 0) + '<span style="flex:1"></span>' + pc(I.p, 92), 10, 'width:100%'), W, (l.length + 2) * lh + (tt ? 18 : 26), 'padding:0 20px;', ' data-no-text="1"');
  if (level === 1) {
    h += X.sec('Les invitasjonen.', () => kort());
    h += X.sec('Finn svarene i invitasjonen. Sett ring rundt.', () => { const pos = X.positions(rng, 5, 2); return B.INVSP.map((q, i) => rowCard(i, `<div style="width:170px">${X.t(q, 18.5)}</div>` + wpick(rng, I.a[i], [I.x[i]], pos[i], { fs: 17, h: 36, minW: 90, gap: 12, calc: 'inv:' + q }), 52)).join(''); }, { gap: 6 });
    h += X.sec('Svar på invitasjonen. Skriv ferdig.', () => start('Takk, jeg kommer', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 2 });
  } else if (level === 2) {
    const e = X.nth(B.INVIDE, v);
    h += X.sec('Les invitasjonen.', () => kort());
    h += X.sec('Planlegg din egen. Skriv kort.', () => X.small('Forslag: ' + e.join(', ')) + X.grid(['Hva?', 'Hvem?', 'Når?', 'Hvor?'].map((q) => linje(q, { w: H2, lw: 66, h: 50 })), 2, 1) + linje('Svar innen', { lw: 100, h: 50 }), { gap: 4 });
    h += X.sec('Skriv invitasjonen.', () => start('Hei,', { h: 50 }) + start('Vil dere komme på', { h: 50 }) + X.lines(3, { h: 49 }) + start('Hilsen', { h: 48 }), { gap: 2 });
  } else {
    const m = [3, 4, 2, 3, 4][(v - 1) % 5], l = m === 2 ? I.l.filter((_, i) => i !== 2) : I.l.filter((_, i) => i !== m), navn = m === 2 ? 'hvor' : m === 3 ? 'når' : 'svar innen';
    h += X.sec('Noe viktig mangler i invitasjonen. Hva?', () => kort(l.map((s) => (m === 2 && s === I.l[3] ? s[0].toUpperCase() + s.slice(1) : m === 3 && s === I.l[2] ? s + '.' : s))) + X.card(X.row(X.t('Her mangler', 18.5) + X.pick(['når', 'hvor', 'svar innen'], ['når', 'hvor', 'svar innen'].indexOf(navn), { fs: 18, h: 36, gap: 12, calc: 'invmangler:' + I.hva }), 16), W, 52, 'padding:0 16px;'), { gap: 7 });
    h += X.sec('Skriv din egen invitasjon til hele klassen.', () => X.small('Husk: hva, hvem, når, hvor og svar innen') + X.lines(6, { h: 53 }), { gap: 2 });
    h += X.sec('Kryss av når det er med.', () => X.row(['hva', 'hvem', 'når', 'hvor', 'svar innen'].map((s) => X.cream(X.row(ring(26) + X.small(s), 6), (W - 32) / 5, 44, 'justify-content:center;')).join(''), 8));
  }
  X.note('I norsk er det komma i «Hei, alle i 2A!» fordi vi snakker til noen. Dagen og måneden skrives med liten bokstav: lørdag 5. juni kl. 14. Datoene passer med kalenderen for 2027; bytt dem gjerne ut. La alle i gruppa stå på lista når dere lager ekte invitasjoner.');
  return h;
}

/* ================================================================ G2-673 */
const konvolutt = (inn, h = 176) => `<div data-dk-box style="position:relative;width:${W}px;height:${h}px;border:3px solid ${T.ink};border-radius:8px;background:#FFFFFF;box-sizing:border-box"><div style="position:absolute;right:14px;top:12px;width:72px;height:62px;border:2.5px dashed ${T.inkSoft};box-sizing:border-box;display:flex;align-items:center;justify-content:center"><span class="no-p" data-dk-box style="font-size:15px;color:${T.inkSoft}">frimerke</span></div><div style="position:absolute;left:150px;bottom:10px;width:${W - 260}px">${inn}</div></div>`;
function brev({ level, v }, rng) {
  const R = X.nth(B.BREV, v); let h = '';
  const brevet = () => X.cream(X.row(X.col(X.t(R.til, 19.5, { style: 'line-height:28px;margin-bottom:5px' }) + R.l.map((s) => X.t(s, 18.5, { style: 'line-height:26px' })).join('') + X.t(R.fra, 19, { style: 'line-height:28px;margin-top:5px' }), 0) + '<span style="flex:1"></span>' + pc(R.p, 88), 10, 'width:100%'), W, 194, 'padding:0 20px;', ' data-no-text="1"');
  const sprs = R.l.find((s) => s.endsWith('?')), adr = R.adr;
  if (level === 1) {
    h += X.sec('Les brevet.', brevet);
    h += X.sec('Svar på spørsmålene. Skriv kort.', () => [['Hvem har skrevet brevet?', R.navn[0]], ['Hvem får brevet?', R.navn[1]], R.q].map(([q, a]) => X.row(`<div style="width:280px">${X.p(q, 280, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 292, h: 49, write: a }), 'brev:' + q), 12)).join(''), { gap: 1 });
    h += X.sec('Hva skal stå på konvolutten? Skriv nummer 1 til 3.', () => { const o = FEIL3[(v - 1) % 5]; return X.row(o.map((i) => X.card(X.row(X.ans(i + 1, { w: 40, h: 36, calc: 'konv:' + i }) + X.t(adr[i], 16.5), 8), third, 54, 'padding:0 10px;')).join(''), 8) + X.small('Først navnet, så gata, så postnummer og sted.'); }, { gap: 5 });
    h += X.sec('Skriv adressen på konvolutten.', () => konvolutt(X.col(adr.map((a) => X.open(a, X.lines(1, { w: W - 260, h: 50, write: a }), 'adr:' + a)).join(''), 0), 164));
  } else if (level === 2) {
    h += X.sec('Les brevet.', brevet);
    h += X.sec(`Skriv et svar til ${R.navn[0]}.`, () => start(`Hei, ${R.navn[0]}!`, { h: 51 }) + start('Takk for brevet. Jeg', { h: 51 }) + X.lines(2, { h: 51 }) + start('Hilsen', { h: 51 }), { gap: 2 });
    h += X.sec('Skriv adressen på konvolutten til brevet over.', () => X.small(`${adr[0]} bor i ${adr[1]}. Postnummeret er ${adr[2]}.`) + konvolutt(X.col(adr.map((a) => X.open(a, X.lines(1, { w: W - 260, h: 50, write: a }), 'adr:' + a)).join(''), 0), 170), { gap: 3 });
  } else {
    h += X.sec('Skriv et brev til en du kjenner.', () => X.small('Fortell om ' + X.nth(B.BREVOM, v) + ', og still et spørsmål.') + start(v % 2 ? 'Kjære' : 'Hei,', { h: 53 }) + X.lines(6, { h: 53 }), { gap: 1 });
    h += X.sec('Kryss av når det er med.', () => X.row(['hilsen først', 'et spørsmål', 'navnet mitt sist'].map((s) => X.cream(X.row(ring(26) + X.small(s), 8), third, 44, 'justify-content:center;')).join(''), 8));
    h += X.sec('Hvem skal få det? Skriv navn, gate og sted.', () => konvolutt(X.col(X.lines(3, { w: W - 260, h: 50 }), 0), 180));
  }
  X.note(`Brevet er oppdiktet, og adressen er bare et eksempel. På norske konvolutter står postnummeret foran stedet på den siste linja. Frimerket skal øverst til høyre. ${level === 3 ? 'Noen elever vil helst skrive til en i klassen; bruk da skolens adresse.' : 'Hjelp elevene å finne en ekte adresse når de skal sende et brev.'}`);
  return h;
}
const FEIL3 = [[2, 0, 1], [1, 2, 0], [2, 1, 0], [0, 2, 1], [1, 0, 2]];

/* ================================================================ G2-661 */
function plakat({ level, v }, rng) {
  const L = X.nth(B.PLAKAT, v), L2 = X.nth(B.PLAKAT, v + 2), nav = { gaupe: 'gaupe', ekorn: 'ekorn', bever: 'bever', piggsvin: 'piggsvin', hare: 'hare' }[L.w]; let h = '';
  const cw = Math.floor((W - 48) / 2), par = (a, g) => X.col([0, 2].map((k) => X.row(a[k] + a[k + 1], 10)).join(''), g);
  const felt4 = (fn, hh) => par(L.f.map((f, i) => X.cream(X.col(lab(f[0]) + fn(f, i), 1), cw, hh, 'padding:4px 12px;')), 7);
  const ramme = (inn, hh) => `<div data-dk-box style="width:${W}px;height:${hh}px;border:3px solid ${T.ink};border-radius:10px;background:#FFFFFF;box-sizing:border-box;padding:10px 13px;display:flex;flex-direction:column;align-items:center;gap:7px" data-no-text="1">${inn}</div>`;
  const DEL = ['overskrift', 'navnelapp', 'stikkord'];
  const navnelapp = (num) => X.row((num ? nr(2, 26) : '') + `<span class="no-p" data-dk-box data-no-read="1" style="font-size:17px;font-weight:800;line-height:26px;border:2px solid ${T.ink};border-radius:5px;padding:0 9px;background:#FFFFFF">${esc(nav)}</span>`, 6);
  if (level === 1) {
    h += X.sec('Se på plakaten. Les det som står.', () => ramme(X.row(nr(1, 26) + `<span class="no-t" data-dk-box data-no-read="1" style="font-size:27px;line-height:34px;color:${T.teal}">${esc(L.o)}</span>`, 10) + X.row(pc(L.w, 86) + navnelapp(true), 14) + X.row(nr(3, 26) + X.small('Fire felt med få ord'), 6) + felt4((f) => X.t(f[1], 17.5), 56), 336));
    h += X.sec('Hva heter delene? Skriv nummeret.', () => X.row(X.rot([0, 1, 2], v).map((i) => X.card(X.row(X.t(DEL[i], 18.5) + X.ans(i + 1, { w: 44, h: 36, calc: 'plakat:' + DEL[i] }), 10), third, 54, 'justify-content:center;')).join(''), 8));
    h += X.sec(`Hvilken overskrift er best på en plakat om ${{ gaupe: 'gaupa', ekorn: 'ekornet', bever: 'beveren', piggsvin: 'piggsvinet', hare: 'haren' }[L2.w]}?`, () => X.card(wpick(rng, L2.o, L2.x, (v + 1) % 3, { fs: 17, h: 34, vertical: true, gap: 6, cls: 'no-pos', calc: 'overskrift:' + L2.w }), W, 130, 'padding:0 16px;'));
    h += X.sec('Hvilket dyr vil du lage plakat om?', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Les stikkordene. Hvor skal de stå? Skriv dem.', () => X.grid(mix(rng, L.f).map((f) => X.cream(X.t(f[1], 18), H2, 40, 'justify-content:center;')), 2, 6));
    h += X.sec('Lag plakaten ferdig.', () => ramme(X.col(lab('overskrift') + X.lines(1, { w: W - 40, h: 54 }), 0) + X.row(felt('', W - 210, 140) + navnelapp(false), 16) + par(L.f.map((f) => X.cream(X.col(lab(f[0]) + X.open(f[1], X.lines(1, { w: cw - 28, h: 50, write: f[1] }), 'felt:' + f[0]), 0), cw, 78, 'padding:2px 12px;')), 6), 416));
    h += X.sec('Sjekk plakaten. Kryss av.', () => huskeliste(['Overskriften er stor og kort.', 'Bildet har navnelapp.', 'Det er få ord i hvert felt.', 'Alle kan lese det langveis fra.'], { h: 42 }));
  } else {
    h += X.sec('Velg et dyr som lever i Norge. Planlegg plakaten.', () => linje('Dyret mitt', { lw: 110, h: 52 }) + X.small('Forslag: ' + X.nth(['rådyr, laks, spurv', 'grevling, torsk, ørn', 'rein, frosk, humle', 'ugle, sel, maur', 'rev, røye, svane'], v)), { gap: 2 });
    h += X.sec('Tegn planen, og skriv stikkord.', () => ramme(X.col(lab('overskrift') + X.lines(1, { w: W - 40, h: 54 }), 0) + X.row(felt('bilde med navnelapp', W - 36, 132), 10) + par(L.f.map((f) => X.cream(X.col(lab(f[0]) + X.lines(1, { w: cw - 28, h: 50 }), 0), cw, 78, 'padding:2px 12px;')), 6), 402));
    h += X.sec('Hvor fant du fakta?', () => X.lines(1, { h: 54 }));
    h += X.sec('Hva skal folk huske fra plakaten din?', () => X.lines(1, { h: 54 }));
  }
  X.note('En god plakat kan leses på avstand: stor overskrift, få ord, tydelig bilde. Lag selve plakaten på et stort ark etter planen. Avtal hvor elevene kan lete etter fakta: i en bok, på biblioteket eller på en side læreren har valgt.');
  return h;
}

/* ================================================================ G2-716 */
const forside = (b, w = 170, h = 212) => `<div data-dk-box data-no-text="1" style="flex-shrink:0;width:${w}px;height:${h}px;border:3px solid ${T.ink};border-radius:5px 10px 10px 5px;background:${b.c ? T.tealSoft : T.coralSoft};box-sizing:border-box;padding:9px 8px;display:flex;flex-direction:column;align-items:center;justify-content:space-between"><div class="no-t" data-dk-box data-no-read="1" style="font-size:19px;line-height:23px;white-space:normal;color:${T.ink};text-align:center;width:${w - 24}px">${esc(b.t)}</div>${pc(b.p, 74)}<div class="no-p" data-dk-box data-no-read="1" style="font-size:15px;line-height:19px;font-weight:700;text-align:center;width:${w - 20}px">${esc(b.a)}<br>Tegnet av ${esc(b.i)}</div></div>`;
function forfatter({ level, v }, rng) {
  const b = X.nth(B.FORF, v), c = X.nth(B.FORF, v + 2); let h = '';
  if (level < 3) {
    h += X.sec('Se på forsiden. Hvem har laget boka?', () => X.row(forside(b, 170, level === 1 ? 194 : 212) + X.col([['Tittel', b.t], ['Forfatter', b.a], ['Illustratør', b.i]].map(([s, a]) => (level === 1 ? (s === 'Tittel' ? X.card(X.col(lab(s) + X.t(a, 19), 2), W - 184, 54, 'padding:0 14px;') : X.card(X.col(lab(s) + wpick(rng, a, [s === 'Forfatter' ? b.i : b.a], (v + (s === 'Forfatter')) % 2, { fs: 18, h: 36, gap: 12, calc: 'bok:' + s }), 2), W - 184, 64, 'padding:0 14px;')) : X.col(lab(s) + X.open(a, X.lines(1, { w: W - 184, h: 50, write: a }), 'bok:' + s), 0))).join(''), 6), 14, 'align-items:center'));
  }
  if (level === 1) {
    h += X.sec('Hvem gjør det? Sett ring rundt.', () => X.rot(B.JOBB, v).slice(0, 5).map(([s, i], n) => rowCard(n, `<div style="width:270px;margin-right:auto">${X.t(s, 18.5)}</div>` + X.pick(['forfatteren', 'illustratøren'], i, { fs: 17.5, h: 36, gap: 8, calc: 'jobb:' + s }), 50)).join(''), { gap: 6 });
    h += X.sec('Hva vil du helst gjøre? Fargelegg, og fortell hvorfor.', () => sjekk(['skrive teksten', 'tegne bildene', 'begge deler'], 48));
    h += X.sec('Finn på et navn på en bok du vil lage.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Finn en bok du har lånt. Skriv det som står på den.', () => ['Tittel', 'Forfatter', 'Illustratør'].map((s) => linje(s, { lw: 110, h: 52 })).join(''), { gap: 1 });
    h += X.sec('Forfatteren eller illustratøren: hvem gjør hva?', () => X.row(X.rot(B.JOBB, v).slice(0, 2).concat(X.rot(B.JOBB, v).slice(3, 4)).map(([s, i]) => X.cream(X.col(X.t(s, 16.5) + X.open(i ? 'illustratøren' : 'forfatteren', X.lines(1, { w: third - 24, h: 50, write: i ? 'illustratøren' : 'forfatteren' }), 'jobb:' + s), 1), third, 86, 'padding:0 12px;')).join(''), 8));
    h += X.sec('Tegn en ny forside til boka du har lånt.', () => X.draw('', 150), { grow: true });
  } else {
    h += X.sec('Velg en bok du har lånt. Fyll ut kortet.', () => X.row(felt('forsiden', 170, 230) + X.col(['Tittel', 'Forfatter', 'Illustratør'].map((s) => X.col(lab(s) + X.lines(1, { w: W - 184, h: 50 }), 0)).join(''), 4), 14));
    h += X.sec('Hva forteller bildene som ikke står i teksten?', () => X.lines(2, { h: 54 }));
    h += X.sec('Kjenner du flere bøker av samme forfatter? Skriv en.', () => X.lines(1, { h: 54 }));
    h += X.sec(X.nth(['Hva vil du spørre den som laget boka, om?', 'Hvem vil du lese boka for? Skriv hvorfor.', 'Hvilket bilde liker du best? Fortell hva det viser.', 'Hva ville du tegnet på forsiden? Skriv.', 'Hva lærte du av boka, eller hva var gøy?'], v), () => X.lines(2, { h: 54 }));
  }
  X.note('Bøkene på forsidene er oppdiktet. Den som skriver, heter forfatter, og den som tegner, heter illustratør. Noen ganger er det samme person. Navnene står på forsiden eller på de første sidene i boka. Klassen trenger bøker fra biblioteket til denne siden.');
  return h;
}

/* ================================================================ G2-642 */
const ikon = (inn) => svgBox(`<svg width="44" height="40" viewBox="0 0 44 40" style="display:block">${inn}</svg>`, 44, 40);
const STEG5 = [['les', `<path d="M3 20 Q22 2 41 20 Q22 38 3 20 Z" fill="#FFFFFF" ${k}/><circle cx="22" cy="20" r="7" fill="${T.ink}"/>`], ['husk', `<path d="M10 26 q-8 -14 6 -18 q10 -7 18 2 q8 8 -2 17 q-10 6 -22 -1 Z" fill="${T.coralSoft}" ${k}/><circle cx="12" cy="33" r="3" fill="${T.coralSoft}" stroke="${T.ink}" stroke-width="2"/>`], ['dekk til', `<rect x="6" y="6" width="26" height="28" rx="2" fill="#FFFFFF" ${k}/><rect x="14" y="14" width="26" height="22" rx="2" fill="${T.teal}" ${k}/>`], ['skriv', `<path d="M8 34 l4 -11 L30 5 l8 7 L19 31 Z" fill="${T.coral}" ${k}/>`], ['sammenlign', `<rect x="3" y="8" width="17" height="24" rx="2" fill="#FFFFFF" ${k}/><rect x="24" y="8" width="17" height="24" rx="2" fill="#FFFFFF" ${k}/><path d="M7 16 h9 M7 23 h9 M28 16 h9 M28 23 h9" stroke="${T.teal}" stroke-width="2.6"/>`]];
function skrivav({ level, v }, rng) {
  const L = level === 1 ? step(B.AV2, v, 6, 3, 'av1') : level === 2 ? step(B.AV3, v, 5, 2, 'av2') : step(B.AVS, v, 4, 2, 'av3'); let h = '';
  h += X.sec('Skriv av på denne måten.', () => X.row(STEG5.map(([s, i], n) => X.cream(X.col(ikon(i) + X.small(`${n + 1} ${s}`), 2, 'align-items:center'), (W - 32) / 5, 78, 'justify-content:center;')).join(''), 8));
  h += X.sec(level === 1 ? 'Les ordene, dekk dem til, og skriv.' : level === 2 ? 'Les hele linja, dekk til, og skriv alt på én gang.' : 'Les setningen, dekk til, og skriv.', () => L.map((s) => (level === 1 ? X.row(`<div style="width:238px">${X.p(s, 238, 19.5, { lh: 24 })}</div>` + X.open(s, X.lines(1, { w: W - 290, h: 53, write: s }), 'avskrift:' + s) + ring(30), 10) : X.row(`<div style="width:${W - 50}px">${X.t(s, 20)}</div>` + ring(30), 10) + X.open(s, X.lines(1, { h: 54, write: s }), 'avskrift:' + s))).join(''), { gap: level === 1 ? 4 : 1 });
  if (level === 1) h += X.sec('Hvilket ord var vanskeligst? Skriv det tre ganger.', () => X.row([1, 2, 3].map(() => X.lines(1, { w: third, h: 54 })).join(''), 8));
  if (level === 2) h += X.sec('Hvor mange linjer hadde ingen feil?', () => X.card(X.row(X.t('uten feil', 18.5) + X.open('elevens eget tall', `<div data-dk-box style="width:50px;height:38px;border:2.5px solid ${T.ink};border-radius:8px;background:#FFFFFF;box-sizing:border-box"></div>`), 12), W, 52, 'padding:0 16px;'));
  if (level === 3) h += X.sec('Lag en vanskelig setning til en venn. Skriv den.', () => X.lines(2, { h: 54 }));
  X.note('Fargelegg ringen når linja er sammenlignet bokstav for bokstav og er rett. Målet er å huske hele ordet, ikke å bli først ferdig. Ordene har dobbel konsonant og stumme bokstaver. Elever som trenger det, dekker til ett ord om gangen.');
  return h;
}

const PAGES = {
  'G2-738': { fn: faktabok, mode: 'faktabok', short: 'innhold, bildetekst og register', stage: 17, aim: 'Eleven finner fram i en faktabok ved hjelp av innhold, overskrift, bildetekst og register.', hint: 'Lek «finn siden» med en faktabok fra biblioteket.' },
  'G1-890': { fn: nett, mode: 'nettside', short: 'delene på en nettside', stage: 17, aim: 'Eleven kjenner delene på en nettside og vet hva den kan trykke på.', hint: 'Åpne en nettside for barn på storskjerm, og pek på delene sammen.' },
  'G2-739': { fn: avsnitt, mode: 'avsnitt', short: 'faktatekst i avsnitt', stage: 17, aim: 'Eleven ordner fakta om et dyr i avsnitt med overskrift.', hint: 'Sorter faktasetninger på lapper i tre bunker før dere skriver.' },
  'G2-740': { fn: folg, mode: 'folg', short: 'å følge en oppskrift', stage: 17, aim: 'Eleven leser en oppskrift og gjør stegene i riktig rekkefølge.', hint: 'Les ett steg høyt, og la alle gjøre det før dere leser det neste.' },
  'G2-741': { fn: oppskrift, mode: 'oppskrift', short: 'å skrive en oppskrift', stage: 17, aim: 'Eleven skriver en oppskrift med korte steg i riktig rekkefølge.', hint: 'La en elev lese oppskriften høyt mens en annen gjør akkurat det som står.' },
  'G2-672': { fn: invitasjon, mode: 'invitasjon', short: 'en invitasjon', stage: 17, aim: 'Eleven skriver en invitasjon som sier hva, hvem, når, hvor og svar innen.', hint: 'Lag en ekte invitasjon til noe klassen skal gjøre.' },
  'G2-673': { fn: brev, mode: 'brev', short: 'et brev', stage: 17, aim: 'Eleven skriver et brev med hilsen, innhold og avslutning, og skriver en adresse på en konvolutt.', hint: 'Send et ekte brev til en annen klasse, og vent på svar.' },
  'G2-661': { fn: plakat, mode: 'plakat', short: 'en plakat om et dyr', stage: 17, aim: 'Eleven planlegger en plakat med overskrift, bilde og stikkord.', hint: 'Se på plakater på skolen: Hvilke kan dere lese fra andre siden av rommet?' },
  'G2-716': { fn: forfatter, mode: 'forfatter', short: 'forfatter og illustratør', stage: 17, aim: 'Eleven vet hva en forfatter og en illustratør gjør, og finner navnene på en bok.', hint: 'Les navnene høyt hver gang dere starter på en ny bok.' },
  'G2-642': { fn: skrivav, mode: 'skrivav', short: 'å skrive av riktig', stage: 17, aim: 'Eleven husker ord og setninger og skriver dem av uten feil.', hint: 'Vis de fem stegene på tavla med en setning først.' },
};
module.exports = { PAGES, build: D.builder(PAGES), TEGN };
