/**
 * _da-lit-1-sider-d.js: Danish 1. klasse pages on writing, fact texts, signs and word groups (Batch da-lit-1, Daily Teaching
 * System, 2026-12-28). Words and texts: data/literacy/da-lit-1-skrive.js; words above trin 14 stand in the frame
 * «Læs disse sammen først».
 */
'use strict';
const D = require('./_da-lit-1-deler.js');
const { X, P, W, T, esc, H2, pc, rowCard, svgBox, wpick, ppick, textCard, quiz, ring, mix, sjekk, start } = D;
const B = require('../../../data/literacy/da-lit-1-skrive.js');
const third = (W - 16) / 3, fourth = (W - 24) / 4;
const step = (list, v, n, k, salt) => X.vuoro(list, n, v, salt);
const foer = (l, body = '') => X.firstTogether(l.flat(3).filter((x) => typeof x === 'string')) + body;
const spm = (rng, q, o = {}) => quiz(rng, q, { fs: 18, qs: 18, h: 74, oh: 32, gap: 6, ...o });
const word = (s, fs = 19, w = null, read = true) => X.cream(X.t(s, fs, { read }), w || third, fs + 21, 'justify-content:center;');
/** a word bank, its words on one line */
const bank = (list, read = true) => X.cream(list.map((w) => X.t(w, 20, { read })).join(''), W, 44, 'justify-content:space-around;');
const ink = T.ink, ln = `stroke="${ink}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;

/* ================================================================ G1-730 */
const uten = (s) => s.replace(/ /g, '');
function mellemrum({ level, v }, rng) {
  let h = ''; const S = X.vuoro(B.RUM, 9, v, 'rum' + (level > 1));
  const del = (s, fs = 26) => X.open(s, X.t(uten(s), fs, { style: 'letter-spacing:4px', read: false }), 'rom:' + s);
  if (level === 1) {
    h += X.sec('Hvor skal der være mellemrum? Sæt en streg mellem ordene.', () => foer(S.slice(0, 8)) + S.slice(0, 4).map((s, i) => rowCard(i, del(s), 58)).join(''), { gap: 7 });
    h += X.sec('Hvor mange ord er der i sætningen? Skriv tallet.', () => X.grid(S.slice(4, 8).map((s, i) => X.card(X.row(X.num(i) + `<div style="width:240px">${X.t(s, s.length > 21 ? 16 : 18)}</div>` + X.ans(s.split(' ').length, { w: 40, h: 36, calc: 'antal:' + s }), 8), H2, 54, 'padding:0 10px;')), 2, 7));
    h += X.sec('Skriv sætningen af. Husk mellemrum.', () => X.word1(S[8], { h: 60 }) + X.lines(1, { h: 60 }), { gap: 5 });
  } else if (level === 2) {
    h += X.sec('Ordene er løbet sammen. Skriv sætningen med mellemrum.', () => foer(S.slice(0, 4)) + S.slice(0, 4).map((s, i) => X.card(X.col(X.row(X.num(i) + X.t(uten(s), 23, { read: false, style: 'letter-spacing:2px' }), 10) + X.open(s, X.lines(1, { w: W - 28, h: 58, write: s }), 'rom:' + s), 4), W, 106, 'justify-content:center;padding:0 14px;')).join(''), { gap: 7 });
    h += X.sec('Læs det, du skrev. Farv ringen, når det passer.', () => sjekk(['stort bogstav først', 'mellemrum', 'punktum til sidst'], 50));
  } else {
    const C = step(B.SAMMENSAT, v, 4, 2, 'sm'), pos = X.positions(rng, 4, 2);
    const to = step(B.TOORD, v, 1 + (v % 2), 2, 'to'), P4 = X.unpat(rng, C.slice(0, 4 - to.length).concat(to.map(([a, b]) => ['', a, b])), (x) => !x[0]);
    h += X.sec('Ét ord eller to? Sæt ring om det, der er rigtigt.', () => X.grid(P4.map(([, a, b], i) => X.card(X.row(X.num(i) + wpick(rng, a, [b], pos[i], { fs: 19, h: 38, minW: 110, gap: 10, read: false, calc: 'sammensat:' + a }), 10), H2, 56, 'padding:0 12px;')), 2, 7));
    const two = X.vuoro(B.SAMMENSAT.filter((x) => !C.slice(0, 4 - to.length).includes(x)), 2, v, 's2').map((x) => x[0]);
    h += X.sec('Skriv sætningerne med mellemrum. Ét af ordene er sat sammen af to ord.', () => two.map((s, i) => X.card(X.col(X.row(X.num(i) + X.t(uten(s), 23, { read: false, style: 'letter-spacing:2px' }), 10) + X.open(s, X.lines(1, { w: W - 28, h: 58, write: s }), 'rom:' + s), 4), W, 106, 'justify-content:center;padding:0 14px;')).join(''), { gap: 7 });
    h += X.sec('Skriv din egen sætning. Læg en finger mellem ordene.', () => X.lines(2, { h: 58 }), { gap: 5 });
    X.note(`Sig det højt: Fodbold er ét ord med tryk på fod. ${to.map((x, i) => (i ? x[0] : x[0][0].toUpperCase() + x[0].slice(1))).join(' og ')} er to ord: Det første fortæller, hvordan noget er.`);
  }
  X.note('Mellemrummet er lige så bredt som en finger eller en ispind. En venstrehåndet elev kan bruge et lille stykke papir.');
  return h;
}

/* ================================================================ G1-708: a sentence to a picture */
const vb = (s) => s.split('/')[1];
function saetning({ level, v }, rng) {
  let h = ''; const G = X.vuoro(B.GOER, [5, 3, 2][level - 1], v, 'goer' + level);
  if (level === 1) {
    const it = G.slice(0, 4), pos = X.positions(rng, 4, 3); X.names(it.map((g) => g[1]));
    h += X.sec('Hvilken sætning passer til billedet? Sæt ring om den.', () => foer(it.map((g) => g.slice(2, 5)).concat([G[4][2]])) + X.grid(it.map(([p, , r, a, b], i) => X.card(X.row(X.fig(p, 88) + wpick(rng, r, [a, b], pos[i], { fs: 16, h: 30, pad: 9, vertical: true, gap: 5, cls: 'no-pos', calc: 'saetning:' + p }), 10), H2, 124, 'padding:0 8px;')), 2, 8));
    h += X.sec('Skriv sætningen af.', () => X.row(X.fig(G[4][0], 100) + X.col(X.word1(G[4][2], { h: 56, w: W - 116 }) + X.lines(1, { h: 56, w: W - 116 }), 4), 14));
    h += X.sec('Tegn noget, du kan lide at gøre.', () => X.draw('', 90), { grow: true });
  } else {
    const n = level === 2 ? 3 : 2, it = G.slice(0, n); X.names(it.map((g) => g[1]).concat(level === 3 ? [X.nth(B.EKSTRA, v)[1]] : []));
    h += X.sec(level === 2 ? 'Skriv en sætning til hvert billede. Brug ordene i ordkassen.' : 'Skriv to sætninger til hvert billede. Hvem? Hvad? Hvor?', () => (level === 2 ? foer(it.map((g) => g[5])) + bank(mix(rng, it.map((g) => g[5]).concat(['ude', 'med']))) : '') + it.map(([p, , r], i) => X.card(X.row(X.fig(p, 118) + X.open(`for eksempel: ${r}`, X.lines(2, { h: level === 2 ? 56 : 60, w: W - 160 }), 'skriv:' + p), 14), W, 144, 'padding:0 12px;')).join(''), { gap: 7 });
    const E = X.nth(B.EKSTRA, v); if (level === 3) h += X.sec(E[2], () => X.card(X.row(pc(E[0], 118) + X.lines(2, { h: 60, w: W - 160 }), 14), W, 144, 'padding:0 12px;'));
    else h += X.sec('Læs det, du skrev. Farv ringen, når det passer.', () => sjekk(['stort bogstav først', 'mellemrum', 'punktum til sidst'], 48));
  }
  X.note('Sig sætningen højt først, tæl ordene på fingrene, og skriv så. Sætningerne i facit er eksempler; alle sætninger, der passer til billedet, er rigtige. Børnestavning er fin; de hyppige ord kan slås op på væggen.' + (level === 3 && v % 5 === 1 ? ' Det danske flag bruges tit til fødselsdage. Den, der hellere vil, kan skrive om en anden fest.' : ''));
  return h;
}

/* ================================================================ G1-740 */
const EGET = { lide: ['is', 'sol', 'sne', 'katte', 'frugt', 'fisk', 'dans', 'kage'], god: ['at løbe', 'at tegne', 'at synge', 'at hoppe', 'at læse', 'at bygge', 'at svømme', 'at lytte'] };
function omdig({ level, v }, rng) {
  let h = ''; const hj = (l, k, n) => X.vuoro(l, n, v, k);
  const s1 = (t) => start(t, { h: 58 }), helpL = hj(EGET.lide, 'li', 4), helpG = hj(EGET.god, 'go', 4);
  if (level === 1) {
    h += X.sec('Tegn dig selv. Skriv dit navn.', () => X.draw('', 170) + s1('Jeg hedder'), { gap: 6 });
    h += X.sec('Hvad kan du lide? Skriv sætningen færdig. Ordene kan hjælpe.', () => bank(helpL) + s1('Jeg kan lide'), { gap: 6 });
    h += X.sec('Hvad er du god til? Skriv sætningen færdig.', () => bank(helpG, false) + s1('Jeg er god til'), { gap: 6 });
  } else if (level === 2) {
    h += X.sec('Skriv sætningerne om dig selv færdige.', () => ['Jeg hedder', 'Jeg er', 'Jeg kan lide', 'Jeg kan ikke lide', 'Jeg er god til'].map(s1).join(''), { gap: 6 });
    h += X.sec('Mangler du ord? Her er nogle.', () => bank(helpL) + bank(helpG, false), { gap: 6 });
    h += X.sec('Tegn det, du skrev om.', () => X.draw('', 130), { grow: true });
  } else {
    h += X.sec('Skriv fire sætninger om dig selv.', () => X.lines(5, { h: 58 }), { gap: 6 });
    const [q, st] = X.nth([['Tegn noget, du vil lære, og skriv færdigt.', 'Jeg vil lære'], ['Tegn noget, du glæder dig til, og skriv færdigt.', 'Jeg glæder mig til'], ['Hvornår griner du? Tegn, og skriv færdigt.', 'Jeg griner, når'], ['Hvad leger du ude? Tegn, og skriv færdigt.', 'Ude leger jeg'], ['Hvad kan du lide at spise? Tegn, og skriv færdigt.', 'Jeg kan lide']], v);
    h += X.sec(q, () => X.draw('', 90) + s1(st), { grow: true });
    X.note('Sætningsstartere til den, der har brug for det: Jeg hedder …, Jeg er …, Jeg kan lide …, Jeg er god til …');
  }
  X.note('Eleven vælger selv, hvad den vil fortælle. Spørg ikke om familie, adresse eller sprog i hjemmet. At være god til noget kan også være at lytte, at hjælpe eller at dele.');
  return h;
}

/* ================================================================ G1-741 */
/** things we pack in pairs: two pictures side by side */
const PAR = { sokker: P.sok.p, vanter: P.vante.p };
function listeseddel({ level, v }, rng) {
  let h = ''; const par = (w, sz) => (PAR[w] ? `<div style="display:flex;gap:0;align-items:center">${X.fig(PAR[w], sz / 2) + X.fig(PAR[w], sz / 2)}</div>` : pc(w, sz)); const ja = X.vuoro(B.PAKKE, 7, v, 'pk'), nej = X.vuoro(B.IKKE, 2, v, 'ik'), L = X.nth(B.SEDDEL, v);
  const lapp = (o) => { const q = o.l; return `<div data-dk-box data-no-text="1" style="width:${H2}px;box-sizing:border-box;background:#FFFDF2;border:2px solid ${T.grid};border-radius:4px;padding:10px 16px">${q.map((s) => X.t(s, 20, { style: 'display:block;line-height:30px' })).join('')}</div>`; };
  if (level === 1) {
    const pics = X.unpat(rng, ja.slice(0, 4).concat(nej), (w) => ja.includes(w)); X.names(pics);
    h += X.sec('Du skal på tur. Hvad tager du med? Sæt ring om fire ting.', () => X.multi(pics.map((w) => ({ html: par(w, 88), text: w, right: ja.includes(w) })), { h: 104, minW: 100, pad: 2, calc: 'pakke', style: `width:${W}px` }));
    h += X.sec('Skriv pakkelisten. Én ting på hver linje.', () => { X.pushKey(`${X.page().sec}a`, ja.slice(0, 4).join(', ')); return X.col(Array.from({ length: 4 }, (_, i) => X.row(ring(24) + X.lines(1, { w: W - 38, h: 64 }), 12)).join(''), 5); });
    h += X.sec('Læs sedlen. Hvem er den til? Sæt ring om navnet.', () => foer(L.l) + X.row(lapp(L) + X.card(wpick(rng, L.til, [L.fra, ['Ella', 'Amir', 'Sara'][v % 3]], v % 3, { fs: 18, h: 34, minW: 76, pad: 8, calc: 'til:' + L.fra }), H2, 60, 'justify-content:center;'), 10));
  } else if (level === 2) {
    h += X.sec('Læs sedlen. Sæt ring om svaret.', () => foer(L.l.concat(L.q.flat())) + X.row(lapp(L) + X.col(L.q.map(([s, r, a, b], i) => X.card(X.col(X.t(s, 17) + wpick(rng, r, [a, b], (v + i) % 3, { fs: 16, h: 30, minW: 60, pad: 7, gap: 6, calc: 'seddel:' + s }), 4), H2, 70, 'padding:0 10px;')).join(''), 6), 10));
    h += X.sec('Hvad vil du have med på tur? Skriv en pakkeliste med fem ting.', () => X.col(Array.from({ length: 5 }, () => X.row(ring(24) + X.lines(1, { w: W - 38, h: 54 }), 12)).join(''), 5));
    h += X.sec('Læs listen for en anden. Mangler der noget? Skriv det.', () => X.lines(1, { h: 56 }));
    X.note(`Gode forslag til listen: ${ja.slice(0, 7).join(', ')}.`);
  } else {
    const S = [['Du er ude at lege.', 'en derhjemme'], ['Du har lånt en bold.', 'en i klassen'], ['Du har bagt boller.', 'en, du kan lide'], ['Du skal til fodbold.', 'en derhjemme'], ['Du har fundet en hue.', 'læreren']], [sit, til] = X.nth(S, v);
    h += X.sec('Læs sedlen. Find hej, besked og navn, og sæt streg under.', () => foer(L.l) + X.row(lapp(L) + X.card(X.open(`rød: ${L.l[0]} · blå: ${L.l.slice(1, -1).join(' ')} · gul: ${L.l[L.l.length - 1]}`, X.col([['rød streg', 'hej og navn'], ['blå streg', 'beskeden'], ['gul streg', 'hvem den er fra']].map(([a, b]) => X.small(`${a}: ${b}`)).join(''), 10), 'deler'), H2, 118, 'padding:0 14px;'), 10));
    h += X.sec('Skriv din egen seddel.', () => X.cream(X.col(X.t(sit, 21, { read: false }) + X.small(`Skriv til ${til}: Hvem er den til? Hvad vil du sige? Hvem er den fra?`, W - 40), 4), W, 70, 'padding:0 16px;') + X.lines(5, { h: 56 }), { gap: 6 });
    h += X.sec('Læs din seddel. Farv ringen, når det er med.', () => sjekk(['hvem den er til', 'det, jeg vil sige', 'mit navn'], 48));
  }
  X.note('En liste har én ting på hver linje og behøver ikke punktum. En seddel er til nogen: Hvem er den til, hvad vil jeg sige, og hvem er den fra?');
  return h;
}

/* ================================================================ G1-750 */
function trebilleder({ level, v }, rng) {
  const Q = X.nth(B.TRE, v), O = ['Først', 'Så', 'Til sidst']; let h = ''; X.names(Q.n);
  const kort = (w, sz) => X.row(Q.b.map((p, i) => X.card(X.col(X.small(O[i].toLowerCase()) + pc(p, sz), 4, 'align-items:center'), third, sz + 42, 'justify-content:center;')).join(''), 8);
  if (level === 1) {
    h += X.sec('Se på billederne. Fortæl historien til en anden.', () => kort(0, 128)); h += X.sec('Skriv sætningerne færdige. Ordene kan hjælpe.', () => bank(Q.ord, false) + O.map((s) => start(s, { h: 62 })).join(''), { gap: 6 });
    h += X.sec('Hvad sker der bagefter? Tegn.', () => X.draw('', 90), { grow: true });
  } else if (level === 2) {
    h += X.sec('Skriv en historie til billederne. Begynd med først, så og til sidst.', () => kort(0, 118) + bank(Q.ord, false) + X.lines(5, { h: 58 }), { gap: 7 });
    h += X.sec('Læs historien. Farv ringen, når det passer.', () => sjekk(['alle tre billeder er med', 'stort bogstav og punktum'], 48));
  } else {
    h += X.sec('Tegn selv det sidste billede. Hvad sker der til sidst?', () => X.row(Q.b.slice(0, 2).map((p, i) => X.card(X.col(X.small(O[i].toLowerCase()) + pc(p, 118), 4, 'align-items:center'), third, 160, 'justify-content:center;')).join('') + X.K.drawBox(third, 160, 'til sidst'), 8));
    h += X.sec('Skriv historien. Giv den en titel.', () => X.t('Titel:', 19, { read: false }) + X.lines(6, { h: 58 }), { gap: 5 });
  }
  X.note('Lad eleven fortælle højt, før den skriver. Tre sætninger er en hel historie i 1. klasse. Billederne kan betyde forskellige ting; det er elevens historie, der gælder.' + (level < 3 ? ` Billederne viser: ${Q.n.join(', ')}.` : ''));
  return h;
}

/* ================================================================ G1-742 */
function skrivmere({ level, v }, rng) {
  const U = X.nth(B.UDKAST, v); let h = '';
  if (level === 1) {
    h += X.sec('Læs teksten højt for en anden.', () => foer(U.l.concat(U.mere)) + textCard(U.l, { fs: 23, lh: 34, sz: 0 }));
    h += X.sec('Hvad vil du ellers vide? Find på et svar, og skriv én sætning mere.', () => X.row(U.mere.map((s) => word(s, 19, H2)).join(''), 10) + X.lines(2, { h: 62 }), { gap: 6 });
    h += X.sec('Tegn det, du skrev.', () => X.draw('', 110), { grow: true }); h += X.sec('Læs hele teksten igen. Farv ringen, når det passer.', () => sjekk(['stort bogstav', 'mellemrum', 'punktum'], 50));
  } else if (level === 2) {
    h += X.sec('Ret teksten. Der mangler et stort bogstav, et mellemrum og et punktum.', () => foer(U.l.concat(U.mere)) + X.card(X.open(U.l.join(' '), X.col(U.fejl.map((s) => X.t(s, 25, { read: false, style: 'line-height:42px' })).join(''), 0), 'rett:' + U.l.join(' ')), W, 146, 'padding:0 18px;'));
    h += X.sec('Hvad vil du ellers vide? Skriv to sætninger mere.', () => X.row(U.mere.map((s) => word(s, 19, H2)).join(''), 10) + X.lines(3, { h: 58 }), { gap: 6 });
    h += X.sec('Læs højt for en anden. Farv ringen, når det passer.', () => sjekk(['stort bogstav', 'mellemrum', 'punktum'], 50));
  } else {
    const E = X.nth(B.TITEL, v);
    h += X.sec('Skriv tre sætninger. Du kan bruge denne titel.', () => word(E, 21, W, false) + X.lines(4, { h: 58 }), { gap: 6 });
    h += X.sec('Læs højt for en anden. Hvad vil du ellers fortælle? Skriv en sætning mere.', () => X.lines(2, { h: 58 }), { gap: 6 });
    h += X.sec('Se efter én ting ad gangen. Farv ringen, når det passer.', () => sjekk(['stort bogstav', 'mellemrum', 'punktum'], 50));
  }
  X.note('Den, der lytter, siger først noget, der var godt, og spørger så: Hvad vil du ellers fortælle? Se efter én ting ad gangen: først store bogstaver, så mellemrum, til sidst punktum.');
  return h;
}

/* ================================================================ G1-743: the Danish keyboard */
const KB = [['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'å'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'æ', 'ø'], ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.']];
function tastatur(hide, o = {}) {
  const u = 50, gap = 6, kh = 42, key = (c, x, y, w, f = '#FFFFFF') => `<rect x="${x}" y="${y}" width="${w}" height="${kh}" rx="6" fill="${f}" stroke="${ink}" stroke-width="1.8"/>` + (c ? `<text x="${x + w / 2}" y="${y + 28}" text-anchor="middle" font-size="21" font-family="Nunito" font-weight="700" fill="${ink}">${esc(c)}</text>` : '');
  let s = ''; KB.forEach((r, i) => r.forEach((c, k) => { s += key(hide.includes(c) ? '' : c.toUpperCase(), 30 + [0, 14, 74][i] + k * (u + gap), 6 + i * (kh + gap), u, hide.includes(c) ? T.tealSoft : '#FFFFFF'); }));
  s += key('', 30, 6 + 2 * (kh + gap), 68, T.creamDeep) + `<text x="64" y="${6 + 2 * (kh + gap) + 27}" text-anchor="middle" font-size="17" font-family="Nunito" font-weight="700" fill="${ink}">⇧</text>`;
  s += key('', 170, 6 + 3 * (kh + gap), 330, T.creamDeep) + `<text x="335" y="${6 + 3 * (kh + gap) + 27}" text-anchor="middle" font-size="15" font-family="Nunito" font-weight="700" fill="${ink}">${o.tom ? '' : 'mellemrum'}</text>`;
  return svgBox(`<svg width="${W}" height="200" viewBox="0 0 675 200" data-no-tastatur="${esc(hide.join(''))}">${s}</svg>`, W, 200, o.attrs || '');
}
function skrivtastatur({ level, v }, rng) {
  let h = ''; const w = X.vuoro(B.TAST, 6, v, 'ta');
  if (level === 1) {
    const e = X.rot(['æ', 'ø', 'å', 'm', 'b', 'e', 's', 'k', 'l', 'a'], (v - 1) * 2).slice(0, 4).concat(['æ', 'ø', 'å']).filter((x, i, a) => a.indexOf(x) === i).slice(0, 6);
    h += X.sec('Find bogstaverne, og farv tasterne.', () => X.row(e.map((c) => X.cream(X.t(c.toUpperCase(), 25, { read: false }), 60, 46, 'justify-content:center;')).join(''), 10) + X.open(e.map((c) => c.toUpperCase()).join(', '), tastatur([], { tom: true }), 'taster:' + e.join('')), { gap: 8 });
    h += X.sec('Læs ordet, og skriv det på et rigtigt tastatur. Farv ringen, når det er gjort.', () => X.grid(w.slice(0, 6).map((x) => X.card(X.row(`<div style="width:130px">${X.t(x, 26)}</div>` + ring(32), 10), third, 62, 'padding:0 16px;justify-content:space-between;')), 3, 8));
    h += X.sec('Hvilken tast laver mellemrum? Tegn en stjerne på den.', () => { X.pushKey(`${X.page().sec}a`, 'den lange tast nederst'); return X.small('Brug tastaturet i opgave 1.'); });
  } else if (level === 2) {
    const sets = [['æ', 'ø', 'å'], ['æ', 'ø', 'å', 'm'], ['ø', 'å', 'æ', 'b'], ['å', 'ø', 'æ', 's'], ['æ', 'å', 'ø', 'k']], hide = X.nth(sets, v);
    h += X.sec('Nogle bogstaver mangler på tastaturet. Skriv dem på den rigtige tast.', () => X.row(mix(rng, hide).map((c) => X.cream(X.t(c.toUpperCase(), 25, { read: false }), 60, 46, 'justify-content:center;')).join(''), 10) + X.open('Å til højre for P, Æ og Ø til højre for L' + (hide[3] ? `, ${hide[3].toUpperCase()} ${{ m: 'til højre for N', b: 'til højre for V', s: 'til højre for A', k: 'til højre for J' }[hide[3]]}` : ''), tastatur(hide), 'mangler:' + hide.join('')), { gap: 8 });
    h += X.sec('Skriv ordene på et rigtigt tastatur. Farv ringen, når det er gjort.', () => X.grid(w.slice(0, 6).map((x) => X.card(X.row(`<div style="width:130px">${X.t(x, 26)}</div>` + ring(32), 10), third, 58, 'padding:0 16px;justify-content:space-between;')), 3, 8));
    h += X.sec('Skriv sætningen på et rigtigt tastatur. Farv det, du brugte.', () => X.cream(X.t(X.nth(B.TASTSAET, v), 25), W, 52, 'justify-content:center;') + sjekk(['stort bogstav', 'mellemrum', 'punktum'], 50), { gap: 7 });
  } else {
    h += X.sec('Se på tastaturet. Hvilket bogstav står lige til højre?', () => tastatur([]) + X.row(X.vuoro([['p', 'å'], ['l', 'æ'], ['æ', 'ø'], ['a', 's'], ['n', 'm'], ['e', 'r'], ['k', 'l'], ['o', 'p']], 4, v, 'hoe').map(([a, b]) => X.card(X.row(X.t(a.toUpperCase(), 26, { read: false }) + D.arrow + X.ans(b.toUpperCase(), { w: 44, h: 40, calc: 'hoejre:' + a }), 12), fourth, 58, 'justify-content:center;')).join(''), 8), { gap: 8 });
    h += X.sec('Skriv sætningerne på et rigtigt tastatur. Farv ringen, når det er gjort.', () => X.rot(B.TASTSAET, v - 1).slice(0, 2).map((s) => X.card(X.row(X.t(s, 24) + ring(32), 10, 'width:100%;justify-content:space-between'), W, 54, 'padding:0 18px;')).join(''), { gap: 7 });
    h += X.sec('Skriv din egen sætning her først. Skriv den så på et rigtigt tastatur.', () => X.lines(2, { h: 58 }), { gap: 5 });
  }
  X.note('På et dansk tastatur står Å til højre for P, og Æ og Ø står til højre for L. Tasterne viser store bogstaver, men skriver små. Hold ⇧ nede for at få et stort bogstav. Har I tablets, kan rækkerne se lidt anderledes ud.');
  return h;
}

/* ================================================================ G1-744 */
function historiefakta({ level, v }, rng) {
  const Q = X.nth(B.PAR, v), snu = v % 2, txt = snu ? [Q.f, Q.s] : [Q.s, Q.f]; let h = '';
  const boks = (o, i) => X.cream(X.col(X.row(X.num(i) + `<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:20px;line-height:28px;color:${T.teal}">${esc(o.t)}</span>`, 8) + o.l.map((s) => X.p(s, H2 - 30, 18, { lh: 24 })).join(''), 3), H2, 222, 'padding:0 14px;align-items:center;', ' data-no-text="1"');
  const slag = (ok, o = {}) => X.pick(['historie', 'fagtekst'], ok, { fs: 17, h: 34, minW: 88, gap: 8, ...o });
  h += X.sec('Læs teksterne. Hvad er en historie, og hvad er en fagtekst?', () => foer(['historie', 'fagtekst'].concat(Q.f.l, Q.f.t, Q.s.l, Q.s.t, level === 3 ? Q.q : [])) + X.row(txt.map(boks).join(''), 10) + X.row([0, 1].map((i) => X.card(X.row(X.num(i) + slag(txt[i] === Q.f ? 0 : 1, { calc: 'slag:' + txt[i].t }), 12), H2, 52, 'padding:0 14px;')).join(''), 10), { gap: 7 });
  if (level === 1) { h += X.sec('Tegn noget fra historien og noget fra fagteksten.', () => X.drawRow(['historie', 'fagtekst'], 270)); } else {
    const nf = [2, 1, 3, 2, 1][(v - 1) % 5], a = X.vuoro(B.SLAGS.filter((x) => x[1] === 'f'), nf, v, 'sf'), b = X.vuoro(B.SLAGS.filter((x) => x[1] === 's'), 4 - nf, v, 'ss'), it = X.unpat(rng, a.concat(b), (x) => x[1] === 'f');
    if (level === 2) h += X.sec('Hvor kommer sætningen fra? Sæt ring om svaret.', () => it.map(([s, k], i) => rowCard(i, `<div style="width:390px">${X.t(s, 19)}</div>` + slag(k === 'f' ? 0 : 1, { calc: 'slags:' + s }), 52)).join(''), { gap: 6 });
    else { h += X.sec('Find svaret i teksterne. Sæt ring om det.', () => spm(rng, Q.q, { n: 3 })); h += X.sec(`Skriv én rigtig ting om ${Q.dyr}. Skriv så én ting, du selv finder på.`, () => X.lines(2, { h: 52 }), { gap: 5 }); }
  }
  X.note('I en historie kan dyr tale, have navn og gå i butikken. En fagtekst fortæller noget, der er sandt, og som vi kan tjekke. Der kan også være noget sandt i en historie.');
  return h;
}

/* ================================================================ G1-745 */
function fagdyr({ level, v }, rng) {
  const F = X.nth(B.FAKTA, v), ti = Math.floor((v - 1) / 5) + v, s = foer(F.l.concat(F.t, level === 1 ? F.q.slice(0, 2) : level === 2 ? F.q : [F.q.slice(2), F.ja.map((x) => x[0])])); let h = s + X.sec('Læs teksten.', () => textCard(F.l, { t: F.t, p: F.p, fs: level === 3 && s ? 19 : 20, lh: level === 3 ? (s ? 25 : 28) : level === 2 ? 29 : 31, sz: 112 }));
  if (level === 1) { h += X.sec('Find svaret i teksten. Sæt ring om det.', () => spm(rng, F.q.slice(0, 2), { n: 2 })); h += X.sec('Tegn dyret, og vis noget, du har læst.', () => X.draw('', 130), { grow: true }); } else if (level === 2) h += X.sec('Find svaret i teksten. Sæt ring om det.', () => spm(rng, F.q, { n: 3 })); else {
    h += X.sec('Find svaret i teksten. Sæt ring om det.', () => spm(rng, F.q.slice(2), { n: 3, h: s ? 66 : 72 }));
    h += X.sec('Passer det? Sæt ring om ja eller nej.', () => mix(rng, F.ja.filter((x, i) => i !== ti % 4)).map(([q, ok], i) => rowCard(i, `<div style="width:440px">${X.t(q, 19)}</div>` + D.jaNej(ok, { calc: 'fakta:' + q }), s ? 40 : 44)).join(''), { gap: 5 });
    h += X.sec('Hvad lærte du? Skriv en sætning.', () => X.lines(1, { h: s ? 52 : 56 }));
  }
  X.note('Det her er en fagtekst: Alt, hvad der står, er sandt. Spørg: Hvad vidste I i forvejen, og hvad var nyt?');
  return h;
}

/* ================================================================ G1-746 */
function overskrift({ level, v }, rng) {
  const S = X.nth(B.SIDE, v), S2 = X.nth(X.rot(B.SIDE, 2), v); let h = '';
  const side = (o, show, sz = 118) => X.cream(X.col((show.over ? `<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:25px;line-height:32px;color:${T.teal}">${esc(o.over)}</span>` : `<div data-dk-box style="width:300px;height:36px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box;background:#FFFFFF"></div>`) + X.row(X.col(o.l.map((s) => X.p(s, 400, 20, { lh: 28 })).join(''), 4) + X.col(X.fig(P[o.p].p, sz) + (show.bt ? X.t(o.bt, 16, { style: 'line-height:20px' }) : `<div data-dk-box style="width:200px;height:28px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box;background:#FFFFFF"></div>`), 6, 'align-items:center;width:215px'), 8), 8), W, 220, 'padding:0 18px;', ' data-no-text="1"');
  const ord = level === 1 ? S.l.concat(S.over, S.bt, S2.bt, S2.btx) : level === 2 ? S.l.concat(S.bt, S.over, S.ox, S2.bt, S2.btx) : S.l;
  X.readAloud('Fagordene', 'Overskriften står øverst og siger, hvad teksten handler om. Billedet viser det. Billedteksten står ved billedet og fortæller, hvad vi ser.');
  h += foer(ord);
  if (level === 1) {
    h += X.sec('Læs siden. Lyt, og sæt mærke ved hver del.', () => X.open(`blå streg: ${S.over} · gul streg: ${S.bt} · grøn prik: på billedet`, side(S, { over: 1, bt: 1 }), 'deler:' + S.over)); X.readAloud('Opgave 1', 'Sæt blå streg under overskriften. Sæt gul streg under billedteksten. Sæt en grøn prik på billedet.');
    h += X.sec('Hvilken billedtekst passer til billedet? Sæt ring om den.', () => X.card(X.row(pc(S2.p, 84) + wpick(rng, S2.bt, S2.btx, v % 3, { fs: 18, h: 32, vertical: true, gap: 6, cls: 'no-pos', calc: 'billedtekst:' + S2.p }), 24), W, 124, 'padding:0 20px;'));
    h += X.sec('Tegn et billede. Fortæl, hvad billedteksten skal være.', () => X.draw('', 130), { grow: true });
  } else if (level === 2) {
    h += X.sec('Læs teksten. Hvilken overskrift passer? Sæt ring om den.', () => side(S, { bt: 1 }) + X.card(wpick(rng, S.over, S.ox, v % 3, { fs: 20, h: 38, minW: 110, gap: 16, calc: 'overskrift:' + S.over }), W, 54, 'justify-content:center;'), { gap: 7 });
    h += X.sec('Skriv overskriften i ruden over teksten, og skriv en ny billedtekst her.', () => { X.pushKey(`${X.page().sec}a`, `${S.over}; for eksempel: ${S.bt}`); return X.lines(2, { h: 58 }); }, { gap: 5 });
    h += X.sec('Hvilken billedtekst passer til billedet? Sæt ring om den.', () => X.card(X.row(pc(S2.p, 84) + wpick(rng, S2.bt, S2.btx, (v + 1) % 3, { fs: 18, h: 32, vertical: true, gap: 6, cls: 'no-pos', calc: 'billedtekst:' + S2.p }), 24), W, 124, 'padding:0 20px;'));
  } else {
    h += X.sec('Læs teksten. Hvad mangler? Skriv overskrift og billedtekst.', () => side(S, {}) + X.row(['overskrift', 'billedtekst'].map((s) => X.col(X.small(s) + X.open(s === 'overskrift' ? `for eksempel: ${S.over}` : `for eksempel: ${S.bt}`, X.lines(1, { w: H2, h: 58 }), s + ':' + S.over), 3)).join(''), 10), { gap: 7 });
    h += X.sec('Lav din egen side med overskrift, billede og billedtekst.', () => X.lines(1, { h: 56 }) + X.row(X.K.drawBox(H2, 176, '') + X.lines(3, { w: H2, h: 58 }), 10), { gap: 6 });
  }
  X.note('Find det samme i en fagbog fra biblioteket: overskrift, billede og billedtekst. Læreren læser fagordene højt.');
  return h;
}

/* ================================================================ G1-747 */
const rit = (s) => `<svg width="42" height="42" viewBox="0 0 40 40" style="display:block">${s}</svg>`, f0 = `fill="none" ${ln}`;
const TRICKS = { lyd: ['lyd for lyd', rit(`<path d="M5 14 H12 M17 14 H24 M29 14 H36" stroke="${T.coral}" stroke-width="5" stroke-linecap="round"/><path d="M5 27 H34 M29 22 L35 27 L29 32" ${f0}/>`)], igen: ['læs igen', rit(`<path d="M31 14 A13 13 0 1 0 33 22" ${f0}/><path d="M32 5 V14 H23" ${f0}/>`)], vokal: ['anden vokallyd', rit(`<text x="9" y="20" text-anchor="middle" font-size="19" font-family="Nunito" font-weight="700" fill="${ink}">o</text><text x="31" y="34" text-anchor="middle" font-size="19" font-family="Nunito" font-weight="700" fill="${T.coral}">å</text><path d="M17 10 C27 7 32 11 32 18 M27 14 L32 19 L36 13" ${f0}/>`)], spoerg: ['spørg nogen', rit(`<circle cx="13" cy="14" r="5" ${f0}/><path d="M4 33 C5 24 21 24 22 33" ${f0}/><path d="M27 12 C27 6 36 7 35 12 C35 16 31 16 31 20" ${f0}/><circle cx="31" cy="25" r="1.6" fill="${ink}"/>`)] };
function laesetricks({ level, v }, rng) {
  const K = Object.keys(TRICKS); let h = X.row(K.map((k) => X.cream(X.col(TRICKS[k][1] + X.small(TRICKS[k][0]), 3, 'align-items:center'), fourth, 78, 'justify-content:center;')).join(''), 8);
  const hvilket = (n) => { const one = (k, d) => X.nth(B.TRICKS.filter((x) => x[1] === k), v + K.indexOf(k) + d), it = X.unpat(rng, X.rot(K, v).map((k) => one(k, n > 4 ? 1 : 0)).concat(X.rot(K, v).slice(0, n - 4).map((k) => one(k, 0))), (x) => x[1] === 'lyd'); X.readAloud('Det siger læseren', X.rows(it.map((x) => `»${x[0]}«`))); return X.sec('Lyt. Hvilket læsetrick bruger læseren? Sæt ring om tegnet.', () => X.grid(it.map((x, i) => X.card(X.row(X.num(i) + X.pick(K.map((k) => ({ html: TRICKS[k][1], text: TRICKS[k][0] })), K.indexOf(x[1]), { h: 50, minW: 60, pad: 3, gap: 7, calc: 'trick:' + x[0] }), 10), H2, 64, 'padding:0 10px;')), 2, 7)); };
  const feil = (n, bilde) => { const it = step(B.FEJL, v, n, 3, 'fe' + level), pos = X.positions(rng, n, 2); if (bilde) X.names(it.map((x) => x[2])); return X.sec('Nogen har læst forkert. Ordet med streg passer ikke. Hvad skulle der stå?', () => foer(it) + it.map(([s, w, r, x], i) => rowCard(i, (bilde ? pc(r, 54) : '') + `<div style="width:${bilde ? 334 : 340}px"><span class="no-t" data-dk-box style="font-size:${bilde ? 20 : 21}px;line-height:28px">${s.split(w).map(esc).join(`<u style="text-decoration-color:${T.coral};text-decoration-thickness:3px;text-underline-offset:4px">${esc(w)}</u>`)}</span></div>` + wpick(rng, r, [x], pos[i], { fs: 20, h: 36, minW: 76, calc: 'fejl:' + s }), bilde ? 66 : 54)).join(''), { gap: 6 }); };
  if (level === 1) { h += feil(4, true); h += X.sec('Læs en side i en bog. Farv en ring, når du bruger et trick.', () => X.row(K.map((k) => X.card(X.row(TRICKS[k][1] + ring(32), 14), fourth, 64, 'justify-content:center;')).join(''), 8)); h += X.sec('Tegn dig selv, når du læser.', () => X.draw('', 110), { grow: true }); } else if (level === 2) {
    h += hvilket(4); h += feil(4, false); h += X.sec('Læs en side i en bog. Farv en ring, når du bruger et trick.', () => X.row(K.map((k) => X.card(X.row(TRICKS[k][1] + ring(32), 14), fourth, 88, 'justify-content:center;')).join(''), 8));
  } else {
    h += hvilket(6); h += feil(3, false); h += X.sec('Et ord var svært. Hvad gjorde du? Skriv ordet, og tegn dit trick.', () => X.row(X.lines(1, { w: H2, h: 60 }) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(H2, 100, '')}</div>`, 10));
  }
  X.note('Rækkefølgen er vigtig: Læs først lyd for lyd. Giver ordet ikke mening, så prøv en anden vokallyd: o kan sige å som i kost, og i kan sige næsten e som i fisk. Spørg: Passer ordet i sætningen? Billedet kan bruges til at tjekke, ikke til at gætte.');
  return h;
}

/* ================================================================ G1-748 */
const SP = [['ud', 'er'], ['bor', 'bor'], ['spiser', 'spiser'], ['kan', 'kan']];
function skrivfakta({ level, v }, rng) {
  let h = ''; const A = X.rot(B.DYR, v - 1), a = A[0], b = A[2]; const alle = (x) => [x.n, x.ud, x.bor, x.spiser, x.kan]; h += foer(level === 1 ? [a, b].map(alle) : A.slice(0, 3).map((x) => level === 2 ? [x.p, x.ud[0], x.bor[0], x.spiser[0], x.kan[0]] : x.p));
  if (level === 1) {
    const blokk = (d, off) => { const pos = X.positions(rng, 4, 2); return X.card(X.row(pc(d.p, 104) + X.col(SP.map(([k, s], i) => X.row(X.t(`${d.n} ${s}`, 19, { style: 'width:166px' }) + wpick(rng, d[k][0], [d[k][1]], pos[i], { fs: 17, h: 32, minW: 78, calc: `dyr:${d.n}:${k}` }), 8)).join(''), 6), 22), W, 172, 'padding:0 18px;'); };
    h += X.sec('Hvad er rigtigt? Sæt ring om svaret.', () => blokk(a) + blokk(b), { gap: 8 });
    h += X.sec('Skriv sætningerne færdige.', () => X.word1(`${a.n} spiser`, { h: 60 }) + X.word1(`${b.n} kan`, { h: 60 }), { gap: 6 });
    X.pushKey('2a', `${a.n} spiser ${a.spiser[0]}. ${b.n} kan ${b.kan[0]}.`);
  } else {
    const three = A.slice(0, 3); X.names(three.map((x) => x.p));
    h += X.sec('Vælg ét dyr. Sæt ring om det.', () => X.row(three.map((x) => `<div data-lc-open="1" style="display:flex">${X.card(X.col(pc(x.p, 96) + X.t(x.p, 20), 4, 'align-items:center'), third, 136, 'justify-content:center;')}</div>`).join(''), 8));
    if (level === 2) { h += X.sec('Skriv fakta om dit dyr. Ordene hjælper.', () => X.card(X.col(['ud', 'bor', 'spiser', 'kan'].map((k) => X.row(X.small(k === 'ud' ? 'ser ud' : k, 60) + mix(rng, [...new Set(three.map((x) => x[k][0]))]).map((s) => X.t(s, 17)).join(''), 26)).join(''), 7), W, 126, 'padding:0 18px;') + X.lines(4, { h: 58 }), { gap: 6 }); X.note('Facit: ' + three.map((x) => `${x.n} er ${x.ud[0]}, bor ${x.bor[0]}, spiser ${x.spiser[0]} og kan ${x.kan[0]}`).join('. ') + '.'); } else {
      h += X.sec('Skriv en fagtekst med overskrift. Tænk på: ser ud, bor, spiser, kan.', () => X.lines(6, { h: 58 }), { gap: 5 }); h += X.sec('Læs din tekst. Farv ringen, når det passer.', () => sjekk(['alt er sandt', 'overskrift', 'stort bogstav og punktum'], 48));
      X.note('Eksempler: ' + three.map((x) => `${x.n} spiser ${x.spiser[0]} og kan ${x.kan[0]}`).join('. ') + '. Eleven kan også vælge et andet dyr, den ved noget om.');
    }
  }
  X.note('Er I i tvivl, så slå det op sammen i en fagbog. I en fagtekst står der kun noget, der er sandt.');
  return h;
}

/* ================================================================ G1-749: picture instructions with drawings of our own */
const bg = (s) => `<svg width="140" height="120" viewBox="0 0 140 120" data-lcs-prim="sk-art">${s}</svg>`, G = '#CDE7D8', M0 = '#F7D9A8', V0 = '#BFE0F2';
const kartong = (hole, stick, seed, dx = 0, dy = 0) => `<g transform="translate(${dx} ${dy})"><path d="M44 42 L56 22 H90 L102 42 V104 H44 Z" fill="#FFFFFF" ${ln}/><path d="M44 42 H102 M56 22 V14 H90 V22" fill="none" ${ln}/><path d="M44 88 H102" stroke="${T.teal}" stroke-width="8"/>${hole ? `<rect x="58" y="52" width="30" height="24" rx="3" fill="${seed ? M0 : '#E9E2D2'}" ${ln}/>` : ''}${seed ? [62, 68, 74, 80, 84, 65, 77].map((x, i) => `<circle cx="${x}" cy="${70 - (i % 3) * 4}" r="2.2" fill="${ink}"/>`).join('') : ''}${stick ? `<path d="M73 82 H118" stroke="#A8703A" stroke-width="6" stroke-linecap="round"/>` : ''}</g>`;
const saks = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><circle cx="-5" cy="16" r="5" fill="none" stroke="${T.coral}" stroke-width="3"/><circle cx="6" cy="16" r="5" fill="none" stroke="${T.coral}" stroke-width="3"/><path d="M-3 11 L6 -14 M4 11 L-5 -14" ${f0}/></g>`;
const kopp = (inn, over = '', vann = true) => `<path d="M38 46 L46 104 H94 L102 46 Z" fill="#FFFFFF" ${ln}/>${inn}${vann ? `<path d="M42 78 L46 103 H94 L98 78 Z" fill="${V0}" fill-opacity="0.75"/>` : ''}<path d="M38 46 L46 104 H94 L102 46" ${f0}/><path d="M38 46 H102" ${f0}/>${over}`;
const vat = `<path d="M42 60 q8 -9 15 0 q8 -9 15 0 q8 -9 15 0 q7 -7 12 1 L94 103 H46 Z" fill="#FFFFFF" ${ln}/>`;
const fl = (inn, papir = '', dx = 0) => `<g transform="translate(${dx} 0)"><path d="M58 20 H82 V34 C92 40 96 46 96 56 V108 H44 V56 C44 46 48 40 58 34 Z" fill="${V0}" ${ln}/>${inn}${papir}</g>`;
const ris = [52, 60, 68, 76, 84, 56, 66, 78, 88].map((x, i) => `<ellipse cx="${x}" cy="${102 - (i > 4 ? 7 : 0)}" rx="4" ry="2" fill="#FFFFFF" stroke="${ink}" stroke-width="1.2"/>`).join('');
const teip = [[41, 57, -38], [99, 57, 38], [41, 91, 38], [99, 91, -38]].map(([x, y, r]) => `<rect x="${x - 9}" y="${y - 4}" width="18" height="8" fill="#FFFFFF" stroke="${ink}" stroke-width="1.6" transform="rotate(${r} ${x} ${y})"/>`).join('');
const SAFT = '#E88A9A', smurt = `<path d="M42 50 H96 V90 H42 Z" fill="#FFF0B3" stroke="none"/>`, ostsk = `<path d="M46 54 H92 V86 H46 Z" fill="#F6C445" ${ln}/><circle cx="58" cy="64" r="4" fill="#FFF0B3" stroke="${ink}" stroke-width="1.5"/><circle cx="78" cy="75" r="5" fill="#FFF0B3" stroke="${ink}" stroke-width="1.5"/>`;
const brod = (paa = '') => `<rect x="34" y="42" width="70" height="56" rx="8" fill="#A9744A" ${ln}/>${[[44, 50], [60, 46], [92, 47], [99, 66], [39, 72], [52, 94], [80, 94], [98, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#6B4423"/>`).join('')}${paa}`;
const kande = (n, inn = '') => `<path d="M40 40 L46 108 H92 L98 40 L108 34 H40 Z" fill="#FFFFFF" ${ln}/><path d="M${46 - n * 0.085} ${107 - n} H${92 + n * 0.085} L91 106 H47 Z" fill="${SAFT}"/>${inn}<path d="M40 40 L46 108 H92 L98 40 L108 34 H40 Z" ${f0}/><path d="M42 54 C18 52 20 92 44 88" ${f0}/>`;
const TEGNING = {
  fugl: [bg(kartong(true) + saks(112, 58, -60)), bg(kartong(true, true)), bg(kartong(true, true, true) + `<path d="M20 22 L44 30 L40 44 L14 36 Z" fill="${M0}" ${ln}/>${[46, 50, 53].map((x, i) => `<circle cx="${x}" cy="${44 + i * 6}" r="2.2" fill="${ink}"/>`).join('')}`), bg(`<path d="M4 14 C40 4 90 6 136 12" stroke="#A8703A" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M73 10 V26" ${f0}/><g transform="translate(14 22) scale(.8)">${kartong(true, true, true)}</g><path d="M108 78 q8 -14 18 -4 l8 -2 l-6 6 q-6 12 -20 6 Z" fill="${T.coral}" ${ln}/><circle cx="124" cy="75" r="1.6" fill="${ink}"/>`)],
  karse: [bg(kopp(vat + `<path d="M54 74 q5 -5 10 0 M74 78 q5 -5 10 0 M60 90 q5 -5 10 0 M78 93 q4 -4 8 0" fill="none" stroke="#B9B2A4" stroke-width="2" stroke-linecap="round"/>`, '', false)), bg(kopp(vat, `<path d="M96 12 l22 6 l-6 18 l-22 -6 Z" fill="${V0}" ${ln}/><path d="M88 30 q-10 8 -14 22" stroke="#5AA9D6" stroke-width="4" fill="none" stroke-linecap="round"/>`)), bg(kopp(vat + [50, 58, 66, 74, 82, 90].map((x, i) => `<circle cx="${x}" cy="${58 + (i % 2) * 4}" r="2.3" fill="#8A5A2B"/>`).join(''), [60, 70, 80].map((x, i) => `<circle cx="${x}" cy="${20 + i * 7}" r="2.3" fill="#8A5A2B"/>`).join(''))), bg(kopp(vat, [48, 56, 64, 72, 80, 88].map((x, i) => `<path d="M${x} 58 V${28 + (i % 2) * 6}" stroke="#4E9A5B" stroke-width="3"/><circle cx="${x - 4}" cy="${28 + (i % 2) * 6}" r="4" fill="#6CBF7A"/><circle cx="${x + 4}" cy="${28 + (i % 2) * 6}" r="4" fill="#6CBF7A"/>`).join('')) + saks(118, 40, -70))],
  ost: [bg(brod()), bg(brod(smurt) + `<g transform="translate(100 30) rotate(35)"><path d="M-5 -26 Q8 -10 5 16 H-5 Z" fill="#E4E8EA" ${ln}/><path d="M-5 16 H5 V34 H-5 Z" fill="${T.coral}" ${ln}/></g>`), bg(brod(smurt + ostsk)), bg(`<path d="M30 104 C30 60 110 60 110 104 Z" fill="none"/>` + brod(smurt + ostsk) + `<circle cx="106" cy="42" r="15" fill="#FFFDF8"/><path d="M92 34 a7 7 0 0 0 3 11 a7 7 0 0 0 7 9 a7 7 0 0 0 11 3" fill="#FFFDF8" ${ln}/>`)],
  saft: [bg(kande(24) + `<g transform="translate(24 8) rotate(28)"><path d="M0 0 H16 V14 L22 24 V48 H-6 V24 L0 14 Z" fill="${SAFT}" ${ln}/></g>`), bg(kande(46) + `<path d="M30 6 V24 C30 32 44 30 46 40" fill="none" stroke="#5AA9D6" stroke-width="6" stroke-linecap="round"/><path d="M20 6 H40" ${f0}/>`), bg(kande(46, `<path d="M84 8 L62 84" stroke="#A8703A" stroke-width="6" stroke-linecap="round"/><ellipse cx="60" cy="88" rx="8" ry="6" fill="#A8703A"/>`) + `<path d="M44 26 a24 8 0 0 1 34 -4 M80 16 l-1 7 l-7 -1" ${f0}/>`), bg(`<g transform="translate(6 -10) scale(.72)">${kande(30)}</g><path d="M88 62 L93 106 H121 L126 62 Z" fill="#FFFFFF" ${ln}/><path d="M91 80 L93.5 104 H120.5 L123 80 Z" fill="${SAFT}"/><path d="M88 62 L93 106 H121 L126 62" ${f0}/>`)],
  rasle: [bg(fl(ris) + `<path d="M96 6 L128 14 L122 32 L92 22 Z" fill="${M0}" ${ln}/>${[88, 82, 76].map((x, i) => `<ellipse cx="${x}" cy="${14 + i * 5}" rx="4" ry="2" fill="#FFFFFF" stroke="${ink}" stroke-width="1.2"/>`).join('')}`), bg(fl(ris) + `<rect x="55" y="8" width="30" height="14" rx="3" fill="${T.coral}" ${ln}/><path d="M96 10 q14 6 4 18 M100 28 l-6 0 l3 -6" ${f0}/>`), bg(fl(ris, `<path d="M44 60 H96 V88 H44 Z" fill="${M0}" ${ln}/><path d="M48 74 l8 -8 l8 8 l8 -8 l8 8 l8 -8" fill="none" stroke="${T.teal}" stroke-width="3"/>${teip}`) + `<rect x="55" y="8" width="30" height="14" rx="3" fill="${T.coral}" ${ln}/>`), bg(`<g transform="rotate(18 70 60)">${fl(ris, `<path d="M44 60 H96 V88 H44 Z" fill="${M0}" ${ln}/><path d="M48 74 l8 -8 l8 8 l8 -8 l8 8 l8 -8" fill="none" stroke="${T.teal}" stroke-width="3"/>${teip}`)}<rect x="55" y="8" width="30" height="14" rx="3" fill="${T.coral}" ${ln}/></g><path d="M16 40 q-8 14 0 28 M26 46 q-5 8 0 16 M122 34 q9 14 1 30 M112 40 q5 8 0 18" stroke="${T.coral}" stroke-width="3" fill="none" stroke-linecap="round"/>`)],
};
function billedopskrift({ level, v }, rng) {
  const O = X.nth(B.OPSKRIFT, v), art = TEGNING[O.k], cw = (W - 24) / 4; let h = X.title(O.t); h += foer([O.t].concat(level === 3 ? [] : O.l, level === 3 ? [] : level === 1 ? X.rot(O.q, v)[0].slice(0, 3) : X.rot(O.q, v + 1)[0]));
  const ting = () => X.sec('Det skal du bruge. Farv ringen, når du har det.', () => { X.readAloud('Det skal I bruge', O.brug.join(', ')); return X.cream(X.row(O.brug.map((s) => X.row(ring(24) + X.small(s), 6)).join(''), 12, 'width:100%;justify-content:space-between'), W, 50, 'padding:0 12px;'); });
  const rekke = (order, f) => X.row(order.map((k) => X.card(X.col(f(k), 5, 'align-items:center'), cw, 190, 'justify-content:center;')).join(''), 8);
  const tekst = (k) => X.p(O.l[k], cw - 16, 17, { lh: 21, style: 'text-align:center;min-height:42px' }), tegn = (k) => svgBox(art[k], 140, 120, ` data-no-steg="${k + 1}"`);
  let idx; for (let g = 0; g < 50; g++) { idx = mix(rng, [0, 1, 2, 3]); if (idx[0] !== 0 && idx.join('') !== '3210') break; }
  if (level === 1) { h += ting(); h += X.sec('Se på billederne, og læs. Gør det sammen.', () => rekke([0, 1, 2, 3], (k) => tegn(k) + tekst(k))); h += X.sec('Hvad står der? Sæt ring om svaret.', () => spm(rng, X.rot(O.q, v).slice(0, 1), { n: 2, h: 80 })); h += X.sec('Tegn det, du lavede.', () => X.draw('', 130), { grow: true }); } else if (level === 2) {
    h += ting(); h += X.sec('Billederne er blandet. Skriv 1, 2, 3 og 4 i den rigtige rækkefølge.', () => X.row(idx.map((k) => X.card(X.col(tegn(k) + X.ans(k + 1, { w: 42, h: 38, calc: 'trin:' + (k + 1) }), 6, 'align-items:center'), cw, 194, 'justify-content:center;')).join(''), 8));
    h += X.sec('Hvilket billede hører til sætningen? Skriv det samme tal.', () => { let r; do r = mix(rng, [0, 1, 2, 3]); while (['0,1,2,3', '3,2,1,0', idx.join()].includes(r.join())); return X.grid(r.map((k) => X.card(X.row(X.ans(k + 1, { w: 38, h: 34, calc: 'teksttrin:' + O.l[k] }) + X.t(O.l[k], 18), 12), H2, 58, 'padding:0 12px;')), 2, 6); });
    h += X.sec('Hvad står der? Sæt ring om svaret.', () => spm(rng, X.rot(O.q, v + 1).slice(0, 1), { n: 3 }));
  } else {
    h += X.sec('Billederne mangler tekst. Skriv, hvad du skal gøre.', () => X.col([0, 1, 2, 3].map((k) => X.card(X.row(`<span class="no-t" data-dk-box style="font-size:20px;line-height:26px;color:${T.teal};width:16px">${k + 1}</span>` + svgBox(art[k].replace('width="140" height="120"', 'width="112" height="96"'), 112, 96) + X.open((k ? '' : 'for eksempel: ') + O.l[k], X.lines(1, { w: W - 190, h: 62 }), 'steg:' + (k + 1)), 12), W, 100, 'padding:0 14px;')).join(''), 6));
    h += X.sec(X.nth(['Hvad kan du lave? Tegn, og skriv, hvad det er.', 'Hvad kan du folde af papir? Tegn, og skriv, hvad det er.', 'Hvad kan du lave af sne? Tegn, og skriv, hvad det er.', 'Hvad kan du bygge af pinde? Tegn, og skriv, hvad det er.', 'Hvad kan du lave af mad? Tegn, og skriv, hvad det er.'], v), () => X.draw('', 84) + X.lines(1, { h: 50 }), { gap: 5 });
  }
  X.note(O.merk); X.note('Følg ét billede ad gangen: Se, gør, tjek.' + (level === 3 ? ' Eksempel på tekst: ' + O.l.join(' ') : ''));
  return h;
}

/* ================================================================ G1-970 */
const skilt = (s, w = 190, read = true) => `<div data-dk-box style="width:${w}px;height:58px;box-sizing:border-box;border:3px solid ${T.teal};border-radius:8px;background:#FFFFFF;display:flex;align-items:center;justify-content:center">${X.t(s, 21, { read })}</div>`;
function skilte({ level, v }, rng) {
  let h = ''; const n = level === 1 ? 4 : level === 2 ? 5 : 3, S = X.vuoro(B.SKILTE, n + 1, v, 'sk' + level), it = S.slice(0, n), pos = X.positions(rng, n, level === 1 ? 2 : 3);
  h += X.sec('Læs skiltet. Hvad betyder det? Sæt ring om svaret.', () => foer(it.map((x) => x.slice(0, level === 1 ? 3 : 4))) + it.map(([s, r, a, b], i) => X.card(X.row(X.num(i) + skilt(s, level === 1 ? 190 : 194) + wpick(rng, r, level === 1 ? [a] : [a, b], pos[i], { fs: 17, h: level === 3 ? 30 : 32, pad: 10, gap: 7, vertical: level > 1, cls: 'no-pos', calc: 'skilt:' + s }), 14), W, level === 1 ? 74 : level === 2 ? 122 : 116, 'padding:0 12px;')).join(''), { gap: 6 });
  if (level === 1) { h += X.sec('Hvilke skilte har du set? Tegn et.', () => X.draw('', 120), { grow: true }); h += X.sec('Skriv et skilt af.', () => X.word1(S[4][0], { h: 60 })); } else if (level === 3) {
    const two = X.vuoro(B.NYTSKILT, 2, v, 'ny'); X.readAloud('Opgave 2', two.map((s, i) => `${i + 1}. ${s}`).join(' ')); h += X.sec('Hvad skal der stå på skiltet? Skriv det.', () => X.row(two.map((s) => X.col(X.small(s, H2) + `<div data-dk-box data-lc-open="1" style="width:${H2}px;height:108px;box-sizing:border-box;border:3px solid ${T.teal};border-radius:8px;display:flex;align-items:center;justify-content:center">${X.lines(1, { w: H2 - 30, h: 60 })}</div>`, 6)).join(''), 10));
    h += X.sec('Hvor skal dit skilt hænge? Tegn det der.', () => X.draw('', 74), { grow: true }); X.note('Forslag: Stille! · Tag en bolle! · Rør ikke! · Pas på! · Skuespil i morgen · Er det din vante?');
  }
  X.note('Gå en tur på skolen, og find skilte og sedler. Hvem har skrevet dem, og hvad vil de sige os?');
  return h;
}

/* ================================================================ G2-651 */
function faellesord({ level, v }, rng) {
  const F = B.FAELLES, K = Object.keys(F); let h = '';
  const gj = (n) => { const g = X.rot(K, v - 2 + level).slice(0, n); return X.sec('Find gøgeungen: Hvilket billede hører ikke til? Sæt kryds.', () => X.grid(g.map((k, i) => { const own = X.vuoro(F[k], 3, v, 'e' + k + level), o = K[(K.indexOf(k) + 1 + ((v + i) % 4)) % 5], x = X.deal(F[o], 1, v + i, 'x' + o + level)[0], l = own.slice(); const p = (v + level + i * 2 + (i > 1 ? 1 : 0)) % 4; l.splice(p, 0, x); X.names(l); return X.card(X.row(X.num(i) + X.pick(l.map((w) => ({ html: pc(w, 56), text: w })), p, { h: 64, minW: 64, pad: 1, gap: 5, cls: 'no-pos', calc: 'goeg:' + k + ':' + own.join('-') }), 8), H2, 78, 'padding:0 8px;'); }), 2, 7)); };
  if (level === 1) {
    h += gj(4); const g = X.rot(K, v).slice(0, 4), pos = X.positions(rng, 4, 3), fo = g.map((k, i) => X.deal(K.filter((x) => x !== k), 2, v + i, 'k' + k));
    h += X.sec('Hvad kalder vi dem med ét ord? Sæt ring om fællesordet.', () => foer(g.concat(fo.flat())) + g.map((k, i) => { const l = X.deal(F[k], 3, v + 1, 'n' + k, 2); X.names(l); return rowCard(i, X.row(l.map((w) => pc(w, 54)).join(''), 8, 'width:200px') + wpick(rng, k, fo[i], pos[i], { fs: 19, h: 36, minW: 86, calc: 'faelles:' + l.join('-') }), 68); }).join(''), { gap: 6 });
  } else if (level === 2) {
    h += gj(4); const g = X.rot(K, v + 1).slice(0, 3), all = mix(rng, g.flatMap((k) => X.deal(F[k].filter((w) => !['bukser', 'skruetrækker'].includes(w)), 3, v, 's' + k, 2)));
    h += X.sec('Læs ordene. Skriv dem under det rigtige fællesord.', () => foer([all, g]) + X.grid(all.map((w) => word(w, 18, (W - 32) / 5)), 5, 7) + X.row(g.map((k) => X.card(X.open(`${k}: ${all.filter((w) => F[k].includes(w)).join(', ')}`, X.col(X.t(k, 21, { style: `color:${T.teal}` }) + X.lines(3, { w: third - 24, h: 64 }), 3), 'sorter:' + k), third, 250, 'justify-content:center;')).join(''), 8), { gap: 8 });
  } else {
    const g = X.rot(K, v + 2).slice(0, 3);
    h += X.sec('Skriv tre ord til hvert fællesord.', () => foer(g) + X.row(g.map((k) => X.card(X.open('for eksempel ' + X.deal(F[k], 4, v, 't' + k).join(', '), X.col(X.t(k, 21, { style: `color:${T.teal}` }) + X.lines(3, { w: third - 24, h: 50 }), 4), 'finn:' + k), third, 204, 'justify-content:center;')).join(''), 8));
    h += gj(4); const o = X.rot(K, v).slice(0, 2);
    h += X.sec('Skriv sætningerne færdige.', () => o.map((k) => { const w = X.deal(F[k].filter((x) => !['bukser', 'skruetrækker'].includes(x)), 2, v, 'z' + k);  return X.word1(`${w[0][0].toUpperCase() + w[0].slice(1)} og ${w[1]} er`, { h: 46 }) + X.lines(1, { h: 46 }); }).join(''), { gap: 5 }); X.pushKey('3a', o.join(', '));
  }
  X.note('Et fællesord er et navn til hele gruppen: Æble og pære er frugt. Gøgen lægger sit æg i andre fugles rede; gøgeungen er den, der ikke hører til. Har eleven en god forklaring på et andet svar, så lyt til den.');
  return h;
}

const PAGES = {
  'G1-730': { hj: 3, fn: mellemrum, mode: 'mellemrum', short: 'mellemrum mellem ordene', stage: 14, aim: 'Eleven skriver sætninger med mellemrum mellem ordene.', hint: 'Klap, eller gå et skridt for hvert ord i sætningen. Tæl skridtene.' },
  'G1-708': { hj: 3, fn: saetning, mode: 'saetning', short: 'en sætning til billedet', stage: 14, aim: 'Eleven skriver en hel sætning, der passer til et billede.', hint: 'Spørg: Hvem er det? Hvad laver hun eller han? Så har I en sætning.' },
  'G1-740': { hj: 0, fn: omdig, mode: 'omdig', short: 'skriv om dig selv', stage: 14, aim: 'Eleven skriver nogle sætninger om sig selv.', hint: 'Fortæl selv to ting om dig først, og skriv dem på tavlen.' },
  'G1-741': { hj: 3, fn: listeseddel, mode: 'listeseddel', short: 'en liste og en seddel', stage: 14, aim: 'Eleven skriver en pakkeliste og læser og skriver en seddel til nogen.', hint: 'Brug listen rigtigt: Skriv den før en tur, og sæt et kryds, når tingen er i tasken.' },
  'G1-750': { hj: 0, fn: trebilleder, mode: 'trebilleder', short: 'min historie i tre billeder', stage: 14, aim: 'Eleven skriver en lille historie med først, så og til sidst.', hint: 'Peg på ét billede ad gangen, og spørg: Hvad sker der her?' },
  'G1-742': { hj: 3, fn: skrivmere, mode: 'skrivmere', short: 'læs højt, og skriv mere', stage: 14, aim: 'Eleven læser sin tekst højt, skriver mere og retter stort bogstav, mellemrum og punktum.', hint: 'Vis det med en tekst, du selv har skrevet, og lad klassen spørge om mere.' },
  'G1-743': { hj: 0, fn: skrivtastatur, mode: 'skrivtastatur', short: 'skriv på tastatur', stage: 14, aim: 'Eleven finder bogstaverne, også æ, ø og å, på et dansk tastatur og skriver ord og sætninger.', hint: 'Læg arket ved siden af computeren. Ét ord ad gangen er nok.' },
  'G1-744': { hj: 3, fn: historiefakta, mode: 'historiefakta', short: 'historie eller fagtekst?', stage: 14, aim: 'Eleven læser to tekster om det samme dyr og siger, hvad der er en historie, og hvad der er en fagtekst.', hint: 'Spørg: Kan det ske i virkeligheden? Hvordan kan vi finde ud af det?' },
  'G1-745': { hj: 3, fn: fagdyr, mode: 'fagdyr', short: 'læs en fagtekst', stage: 14, aim: 'Eleven læser en kort fagtekst om et dyr og finder svar i teksten.', hint: 'Lad eleven lægge fingeren på den linje, hvor svaret står.' },
  'G1-746': { hj: 3, fn: overskrift, mode: 'overskrift', short: 'overskrift, billede og billedtekst', stage: 14, aim: 'Eleven finder overskrift, billede og billedtekst og bruger dem i sin egen tekst.', hint: 'Brug en fagbog, og lad eleverne pege på overskrifterne, mens I bladrer.' },
  'G1-747': { hj: 3, fn: laesetricks, mode: 'laesetricks', short: 'fire læsetricks', stage: 14, aim: 'Eleven ved, hvad den kan gøre, når et ord er svært: læse lyd for lyd, prøve en anden vokallyd, læse igen eller spørge nogen.', hint: 'Læs højt, og lav en fejl med vilje. Hvilket trick bruger du for at rette den?' },
  'G1-748': { hj: 3, fn: skrivfakta, mode: 'skrivfakta', short: 'skriv fakta om et dyr', stage: 14, aim: 'Eleven skriver sande sætninger om et dyr: hvordan det ser ud, hvor det bor, hvad det spiser, og hvad det kan.', hint: 'Tal om dyret først, og skriv ordene ser ud, bor, spiser og kan på tavlen.' },
  'G1-749': { hj: 3, fn: billedopskrift, mode: 'billedopskrift', short: 'læs en opskrift med billeder', stage: 14, aim: 'Eleven læser billeder og korte sætninger i den rigtige rækkefølge og laver noget.', hint: 'Læg tingene frem, og lad eleverne styre: Hvad er det næste billede?' },
  'G1-970': { hj: 3, fn: skilte, mode: 'skilte', short: 'skilte og sedler', stage: 14, aim: 'Eleven læser skilte og sedler og siger, hvad de fortæller os.', hint: 'Hæng et nyt skilt op i klassen hver dag, og lad eleverne finde det.' },
  'G2-651': { hj: 3, fn: faellesord, mode: 'faellesord', short: 'fællesord', stage: 14, aim: 'Eleven samler ord i grupper og bruger fællesord som frugt, tøj, værktøj, møbler og dyr.', hint: 'Leg med ting fra klassen: Læg fire ting på bordet, og find den, der ikke hører til.' },
};
module.exports = { PAGES, build: D.builder(PAGES), B, KB, TRICKS };
