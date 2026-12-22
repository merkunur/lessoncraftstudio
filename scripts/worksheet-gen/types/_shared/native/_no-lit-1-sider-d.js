/**
 * _no-lit-1-sider-d.js: Norwegian 1. trinn pages on writing, fact texts, signs and word groups (Batch no-lit-1, Daily Teaching
 * System, 2026-12-22). Words and texts: data/literacy/no-lit-1-skrive.js (steg 13 of the reading series).
 */
'use strict';
const D = require('./_no-lit-1-deler.js');
const { X, P, W, T, esc, H2, pc, rowCard, svgBox, wpick, ppick, textCard, quiz, ring, mix, sjekk, start } = D;
const B = require('../../../data/literacy/no-lit-1-skrive.js');
const third = (W - 16) / 3, fourth = (W - 24) / 4;
const step = (list, v, n, k, salt) => X.rot(X.deal(list, 99, 1, salt), (v - 1) * k).slice(0, n);
const spm = (rng, q, o = {}) => quiz(rng, q, { fs: 18, qs: 18, h: 74, oh: 32, gap: 6, ...o });
const word = (s, fs = 19, w = null, read = true) => X.cream(X.t(s, fs, { read }), w || third, fs + 21, 'justify-content:center;');
/** a word bank, its words on one line */
const bank = (list, read = true) => X.cream(list.map((w) => X.t(w, 20, { read })).join(''), W, 44, 'justify-content:space-around;');
const ink = T.ink, ln = `stroke="${ink}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;

/* ================================================================ G1-730 */
const uten = (s) => s.replace(/ /g, '');
function mellomrom({ level, v }, rng) {
  let h = ''; const S = X.rot(X.deal(B.ROM, 99, 1, 'rom' + (level > 1)), (v - 1) * 4);
  const del = (s, fs = 26) => X.open(s, X.t(uten(s), fs, { style: 'letter-spacing:4px', read: false }), 'rom:' + s);
  if (level === 1) {
    h += X.sec('Hvor skal det være mellomrom? Sett en strek mellom ordene.', () => S.slice(0, 4).map((s, i) => rowCard(i, del(s), 58)).join(''), { gap: 7 });
    h += X.sec('Hvor mange ord er det i setningen? Skriv tallet.', () => X.grid(S.slice(4, 8).map((s, i) => X.card(X.row(X.num(i) + `<div style="width:222px">${X.t(s, 18)}</div>` + X.ans(s.split(' ').length, { w: 40, h: 36, calc: 'antall:' + s }), 8), H2, 54, 'padding:0 10px;')), 2, 7));
    h += X.sec('Skriv av setningen. Husk mellomrom.', () => X.word1(S[0], { h: 60 }) + X.lines(1, { h: 60 }), { gap: 5 });
  } else if (level === 2) {
    h += X.sec('Ordene har rent sammen. Skriv setningen med mellomrom.', () => S.slice(0, 4).map((s, i) => X.card(X.col(X.row(X.num(i) + X.t(uten(s), 23, { read: false, style: 'letter-spacing:2px' }), 10) + X.open(s, X.lines(1, { w: W - 28, h: 58, write: s }), 'rom:' + s), 4), W, 106, 'justify-content:center;padding:0 14px;')).join(''), { gap: 7 });
    h += X.sec('Les det du skrev. Fargelegg ringen når det stemmer.', () => sjekk(['stor bokstav først', 'mellomrom', 'punktum til slutt'], 50));
  } else {
    const C = step(B.SAMMENSATT, v, 4, 2, 'sm'), pos = X.positions(rng, 4, 2);
    const to = step(B.TOORD, v, 1 + (v % 2), 2, 'to'), P4 = X.unpat(rng, C.slice(0, 4 - to.length).concat(to.map(([a, b]) => ['', a, b])), (x) => !x[0]);
    h += X.sec('Ett ord eller to? Sett ring rundt det som er riktig.', () => X.grid(P4.map(([, a, b], i) => X.card(X.row(X.num(i) + wpick(rng, a, [b], pos[i], { fs: 19, h: 38, minW: 110, gap: 10, read: false, calc: 'sammensatt:' + a }), 10), H2, 56, 'padding:0 12px;')), 2, 7));
    const two = step(B.SAMMENSATT, v, 6, 2, 'sm').slice(4).map((x) => x[0]);
    h += X.sec('Skriv setningene med mellomrom. Ett av ordene er satt sammen av to ord.', () => two.map((s, i) => X.card(X.col(X.row(X.num(i) + X.t(uten(s), 23, { read: false, style: 'letter-spacing:2px' }), 10) + X.open(s, X.lines(1, { w: W - 28, h: 58, write: s }), 'rom:' + s), 4), W, 106, 'justify-content:center;padding:0 14px;')).join(''), { gap: 7 });
    h += X.sec('Skriv en egen setning. Legg en finger mellom ordene.', () => X.lines(2, { h: 58 }), { gap: 5 });
    X.note(`Si det høyt: Fotball er ett ord, vi sier det i ett. ${to.map((x) => x[0][0].toUpperCase() + x[0].slice(1)).join(' og ')} er to ord: Det første forteller hvordan noe er.`);
  }
  X.note('Mellomrommet er like bredt som en finger eller en ispinne. Den som er venstrehendt, kan bruke en liten papirbit.');
  return h;
}

/* ================================================================ G1-708: a sentence to a picture */
const vb = (s) => s.split('/')[1];
function setningtilbilde({ level, v }, rng) {
  let h = ''; const G = X.rot(X.deal(B.GJOR, 99, 1, 'gj' + level), (v - 1) * 4);
  if (level === 1) {
    const it = G.slice(0, 4), pos = X.positions(rng, 4, 3); X.names(it.map((g) => g[1]));
    h += X.sec('Hvilken setning passer til bildet? Sett ring rundt.', () => X.grid(it.map(([p, , r, a, b], i) => X.card(X.row(X.fig(p, 88) + wpick(rng, r, [a, b], pos[i], { fs: 16, h: 30, pad: 9, vertical: true, gap: 5, cls: 'no-pos', calc: 'gjor:' + p }), 10), H2, 124, 'padding:0 8px;')), 2, 8));
    h += X.sec('Skriv av setningen.', () => X.row(X.fig(G[4][0], 100) + X.col(X.word1(G[4][2], { h: 56, w: W - 116 }) + X.lines(1, { h: 56, w: W - 116 }), 4), 14));
    h += X.sec('Tegn noe du liker å gjøre.', () => X.draw('', 90), { grow: true });
  } else {
    const n = level === 2 ? 3 : 2, it = G.slice(0, n); X.names(it.map((g) => g[1]).concat(level === 3 ? ['et norsk flagg'] : []));
    h += X.sec(level === 2 ? 'Skriv en setning til hvert bilde. Bruk ordene i ruta.' : 'Skriv to setninger til hvert bilde. Hvem? Hva? Hvor?', () => (level === 2 ? bank(mix(rng, it.map((g) => g[5]).concat(['liker', 'ute']))) : '') + it.map(([p, , r], i) => X.card(X.row(X.fig(p, 118) + X.open(`for eksempel: ${r}`, X.lines(2, { h: level === 2 ? 56 : 60, w: W - 160 }), 'skriv:' + p), 14), W, 144, 'padding:0 12px;')).join(''), { gap: 7 });
    if (level === 3) h += X.sec('Det er 17. mai. Hva skjer i barnetoget? Skriv.', () => X.card(X.row(X.fig('art:norsk-flagg', 118) + X.lines(2, { h: 60, w: W - 160 }), 14), W, 144, 'padding:0 12px;'));
    else h += X.sec('Les det du skrev. Fargelegg ringen når det stemmer.', () => sjekk(['stor bokstav først', 'mellomrom', 'punktum til slutt'], 48));
  }
  X.note('Si setningen høyt først, tell ordene på fingrene, og skriv så. Setningene i fasiten er eksempler; alle setninger som passer til bildet, er riktige.' + (level === 3 ? ' Snakk om barnetoget: flagg, sang, korps. Den som ikke har vært med, kan skrive om et annet tog eller en annen fest.' : ''));
  return h;
}

/* ================================================================ G1-740 */
const EGET = { liker: ['is', 'sol', 'snø', 'katter', 'frukt', 'fisk', 'dans', 'kake'], god: ['å løpe', 'å tegne', 'å synge', 'å hoppe', 'å lese', 'å bygge', 'å svømme', 'å lytte'] };
function omdeg({ level, v }, rng) {
  let h = ''; const hj = (l, k, n) => X.rot(X.deal(l, 99, 1, k), (v - 1) * 3).slice(0, n);
  const s1 = (t) => start(t, { h: 58 }), helpL = hj(EGET.liker, 'li', 4), helpG = hj(EGET.god, 'go', 4);
  if (level === 1) {
    h += X.sec('Tegn deg selv. Skriv navnet ditt.', () => X.draw('', 170) + s1('Jeg heter'), { gap: 6 });
    h += X.sec('Hva liker du? Skriv ferdig setningen. Ordene kan hjelpe.', () => bank(helpL) + s1('Jeg liker'), { gap: 6 });
    h += X.sec('Hva er du god til? Skriv ferdig setningen.', () => bank(helpG, false) + s1('Jeg er god til'), { gap: 6 });
  } else if (level === 2) {
    h += X.sec('Skriv ferdig setningene om deg selv.', () => ['Jeg heter', 'Jeg er', 'Jeg liker', 'Jeg liker ikke', 'Jeg er god til'].map(s1).join(''), { gap: 6 });
    h += X.sec('Trenger du ord? Her er noen.', () => bank(helpL) + bank(helpG, false), { gap: 6 });
    h += X.sec('Tegn det du skrev om.', () => X.draw('', 130), { grow: true });
  } else {
    h += X.sec('Skriv fire setninger om deg selv.', () => X.lines(5, { h: 58 }), { gap: 6 });
    const [q, st] = X.nth([['Tegn noe du vil lære, og skriv ferdig.', 'Jeg vil lære'], ['Tegn noe du gleder deg til, og skriv ferdig.', 'Jeg gleder meg til'], ['Når ler du? Tegn, og skriv ferdig.', 'Jeg ler når'], ['Hva leker du ute? Tegn, og skriv ferdig.', 'Ute leker jeg'], ['Hva liker du å spise? Tegn, og skriv ferdig.', 'Jeg spiser gjerne']], v);
    h += X.sec(q, () => X.draw('', 90) + s1(st), { grow: true });
    X.note('Setningsstartere for den som trenger det: Jeg heter …, Jeg er …, Jeg liker …, Jeg er god til …');
  }
  X.note('Eleven velger selv hva den vil fortelle. Spør ikke om familie, bosted eller språk hjemme. Å være god til noe kan også være å lytte, å hjelpe eller å dele.');
  return h;
}

/* ================================================================ G1-741 */
/** things we pack in pairs: two pictures side by side */
const PAR = { sokker: P.sokk.p, votter: P.vott.p };
function listelapp({ level, v }, rng) {
  let h = ''; const par = (w, sz) => (PAR[w] ? `<div style="display:flex;gap:0;align-items:center">${X.fig(PAR[w], sz / 2) + X.fig(PAR[w], sz / 2)}</div>` : pc(w, sz)); const ja = X.rot(X.deal(B.PAKK, 99, 1, 'pk'), (v - 1) * 3), nei = X.rot(X.deal(B.IKKE, 99, 1, 'ik'), (v - 1) * 2), L = X.nth(B.LAPP, v);
  const lapp = (o) => { const q = o.l; return `<div data-dk-box data-no-text="1" style="width:${H2}px;box-sizing:border-box;background:#FFFDF2;border:2px solid ${T.grid};border-radius:4px;padding:10px 16px">${q.map((s) => X.t(s, 20, { style: 'display:block;line-height:30px' })).join('')}</div>`; };
  if (level === 1) {
    const pics = X.unpat(rng, ja.slice(0, 4).concat(nei.slice(0, 2)), (w) => ja.includes(w)); X.names(pics);
    h += X.sec('Du skal på tur. Hva tar du med? Sett ring rundt fire ting.', () => X.multi(pics.map((w) => ({ html: par(w, 88), text: w, right: ja.includes(w) })), { h: 104, minW: 100, pad: 2, calc: 'pakk', style: `width:${W}px` }));
    h += X.sec('Skriv pakkelista. Én ting på hver linje.', () => { X.pushKey(`${X.page().sec}a`, ja.slice(0, 4).join(', ')); return X.col(Array.from({ length: 4 }, (_, i) => X.row(ring(24) + X.lines(1, { w: W - 38, h: 64 }), 12)).join(''), 5); });
    h += X.sec('Les lappen. Hvem er den til? Sett ring rundt navnet.', () => X.row(lapp(L) + X.card(wpick(rng, L.l[0].replace(/Hei, |!/g, ''), [L.l[L.l.length - 1].replace('Klem fra ', ''), ['Tobias', 'Frida', 'Karim'][v % 3]], v % 3, { fs: 18, h: 34, minW: 76, pad: 8, calc: 'til:' + L.l[0] }), H2, 60, 'justify-content:center;'), 10));
  } else if (level === 2) {
    h += X.sec('Les lappen.', () => X.row(lapp(L) + X.col(L.q.map(([s, r, a, b], i) => X.card(X.col(X.t(s, 17) + wpick(rng, r, [a, b], (v + i) % 3, { fs: 16, h: 30, minW: 60, pad: 7, gap: 6, calc: 'lapp:' + s }), 4), H2, 70, 'padding:0 10px;')).join(''), 6), 10));
    h += X.sec('Hva vil du ha med på tur? Skriv en pakkeliste med fem ting.', () => X.col(Array.from({ length: 5 }, () => X.row(ring(24) + X.lines(1, { w: W - 38, h: 54 }), 12)).join(''), 5));
    h += X.sec('Les lista for en annen. Trenger du noe mer? Skriv det.', () => X.lines(1, { h: 56 }));
    X.note(`Gode forslag til lista: ${ja.slice(0, 7).join(', ')}.`);
  } else {
    const S = [['Du er ute og leker.', 'en hjemme'], ['Du har lånt en ball.', 'en i klassen'], ['Du har bakt boller.', 'en du er glad i'], ['Du skal på trening.', 'en hjemme'], ['Du fant en lue.', 'læreren']], [sit, til] = X.nth(S, v);
    h += X.sec('Les lappen. Finn hilsenen, beskjeden og navnet.', () => X.row(lapp(L) + X.card(X.open(`rød: ${L.l[0]} · blå: ${L.l.slice(1, -1).join(' ')} · gul: ${L.l[L.l.length - 1]}`, X.col([['rød strek', 'hilsenen'], ['blå strek', 'beskjeden'], ['gul strek', 'navnet']].map(([a, b]) => X.small(`${a}: ${b}`)).join(''), 10), 'deler'), H2, 118, 'padding:0 14px;'), 10));
    h += X.sec('Skriv din egen lapp.', () => X.cream(X.col(X.t(sit, 21) + X.small(`Skriv til ${til}: Hvem er den til? Hva vil du si? Hvem er den fra?`, W - 40), 4), W, 70, 'padding:0 16px;') + X.lines(5, { h: 56 }), { gap: 6 });
    h += X.sec('Les lappen din. Fargelegg ringen når det stemmer.', () => sjekk(['til hvem', 'det jeg vil si', 'navnet mitt'], 48));
  }
  X.note('En liste har én ting på hver linje og trenger ikke punktum. En lapp er til noen: Hvem er den til, hva vil jeg si, og hvem er den fra?');
  return h;
}

/* ================================================================ G1-750 */
function trebilder({ level, v }, rng) {
  const Q = X.nth(B.TRI, v), O = ['Først', 'Så', 'Til slutt']; let h = ''; X.names(Q.n);
  const kort = (w, sz) => X.row(Q.b.map((p, i) => X.card(X.col(X.small(O[i].toLowerCase()) + pc(p, sz), 4, 'align-items:center'), third, sz + 42, 'justify-content:center;')).join(''), 8);
  if (level === 1) {
    h += X.sec('Se på bildene. Fortell historien til en annen.', () => kort(0, 128)); h += X.sec('Skriv ferdig setningene. Ordene kan hjelpe.', () => bank(Q.ord) + O.map((s) => start(s, { h: 62 })).join(''), { gap: 6 });
    h += X.sec('Hvordan slutter historien din? Tegn.', () => X.draw('', 90), { grow: true });
  } else if (level === 2) {
    h += X.sec('Skriv en historie til bildene. Begynn med først, så og til slutt.', () => kort(0, 118) + bank(Q.ord) + X.lines(5, { h: 58 }), { gap: 7 });
    h += X.sec('Les historien. Fargelegg ringen når det stemmer.', () => sjekk(['alle tre bildene er med', 'stor bokstav og punktum'], 48));
  } else {
    h += X.sec('Tegn det siste bildet selv. Hva skjer til slutt?', () => X.row(Q.b.slice(0, 2).map((p, i) => X.card(X.col(X.small(O[i].toLowerCase()) + pc(p, 118), 4, 'align-items:center'), third, 160, 'justify-content:center;')).join('') + X.K.drawBox(third, 160, 'til slutt'), 8));
    h += X.sec('Skriv historien. Gi den en tittel.', () => X.t('Tittel:', 19) + X.lines(6, { h: 58 }), { gap: 5 });
  }
  X.note('La eleven fortelle høyt før den skriver. Tre setninger er en hel historie i 1. trinn. Bildene kan bety ulike ting; det er elevens fortelling som gjelder.' + (level < 3 ? ` Bildene viser: ${Q.n.join(', ')}.` : ''));
  return h;
}

/* ================================================================ G1-742 */
function leggtil({ level, v }, rng) {
  const U = X.nth(B.UTKAST, v); let h = '';
  if (level === 1) {
    h += X.sec('Les teksten høyt for en annen.', () => textCard(U.l, { fs: 23, lh: 34, sz: 0 }));
    h += X.sec('Hva mer vil du vite? Finn på et svar, og skriv én setning til.', () => X.row(U.mer.map((s) => word(s, 19, H2)).join(''), 10) + X.lines(2, { h: 62 }), { gap: 6 });
    h += X.sec('Tegn det du la til.', () => X.draw('', 110), { grow: true }); h += X.sec('Les hele teksten igjen. Fargelegg ringen når det stemmer.', () => sjekk(['stor bokstav', 'mellomrom', 'punktum'], 50));
  } else if (level === 2) {
    h += X.sec('Her mangler det tre ting: en stor bokstav, et mellomrom og et punktum. Rett i teksten.', () => X.card(X.open(U.l.join(' '), X.col(U.feil.map((s) => X.t(s, 25, { read: false, style: 'line-height:42px' })).join(''), 0), 'rett:' + U.l.join(' ')), W, 146, 'padding:0 18px;'));
    h += X.sec('Hva mer vil du vite? Skriv to setninger til.', () => X.row(U.mer.map((s) => word(s, 19, H2)).join(''), 10) + X.lines(3, { h: 58 }), { gap: 6 });
    h += X.sec('Les høyt for en annen. Fargelegg ringen når det stemmer.', () => sjekk(['stor bokstav', 'mellomrom', 'punktum'], 50));
  } else {
    const E = X.nth(['Et dyr jeg liker', 'Det beste jeg vet', 'Noe rart som skjedde', 'Ute i friminuttet', 'En god venn'], v);
    h += X.sec('Skriv tre setninger. Du kan bruke denne tittelen.', () => word(E, 21, W, false) + X.lines(4, { h: 58 }), { gap: 6 });
    h += X.sec('Les høyt for en annen. Hva vil den andre vite mer om? Legg til en setning.', () => X.lines(2, { h: 58 }), { gap: 6 });
    h += X.sec('Se etter én ting om gangen. Fargelegg ringen når det stemmer.', () => sjekk(['stor bokstav', 'mellomrom', 'punktum'], 50));
  }
  X.note('Den som hører på, sier først noe den likte, og spør så: Hva mer vil du fortelle? Se etter én ting om gangen: først store bokstaver, så mellomrom, til slutt punktum.');
  return h;
}

/* ================================================================ G1-743: the Norwegian keyboard */
const KB = [['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'å'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ø', 'æ'], ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.']];
function tastatur(hide, o = {}) {
  const u = 50, gap = 6, kh = 42, key = (c, x, y, w, f = '#FFFFFF') => `<rect x="${x}" y="${y}" width="${w}" height="${kh}" rx="6" fill="${f}" stroke="${ink}" stroke-width="1.8"/>` + (c ? `<text x="${x + w / 2}" y="${y + 28}" text-anchor="middle" font-size="21" font-family="Nunito" font-weight="700" fill="${ink}">${esc(c)}</text>` : '');
  let s = ''; KB.forEach((r, i) => r.forEach((c, k) => { s += key(hide.includes(c) ? '' : c.toUpperCase(), 30 + [0, 14, 74][i] + k * (u + gap), 6 + i * (kh + gap), u, hide.includes(c) ? T.tealSoft : '#FFFFFF'); }));
  s += key('', 30, 6 + 2 * (kh + gap), 68, T.creamDeep) + `<text x="64" y="${6 + 2 * (kh + gap) + 27}" text-anchor="middle" font-size="17" font-family="Nunito" font-weight="700" fill="${ink}">⇧</text>`;
  s += key('', 170, 6 + 3 * (kh + gap), 330, T.creamDeep) + `<text x="335" y="${6 + 3 * (kh + gap) + 27}" text-anchor="middle" font-size="15" font-family="Nunito" font-weight="700" fill="${ink}">${o.tom ? '' : 'mellomrom'}</text>`;
  return svgBox(`<svg width="${W}" height="200" viewBox="0 0 675 200" data-no-tastatur="${esc(hide.join(''))}">${s}</svg>`, W, 200, o.attrs || '');
}
function skrivtastatur({ level, v }, rng) {
  let h = ''; const w = X.rot(X.deal(B.TAST, 99, 1, 'ta'), (v - 1) * 3);
  if (level === 1) {
    const e = X.rot(['æ', 'ø', 'å', 'm', 'b', 'e', 's', 'k', 'l', 'a'], (v - 1) * 2).slice(0, 4).concat(['æ', 'ø', 'å']).filter((x, i, a) => a.indexOf(x) === i).slice(0, 6);
    h += X.sec('Finn bokstavene, og fargelegg tastene.', () => X.row(e.map((c) => X.cream(X.t(c.toUpperCase(), 25, { read: false }), 60, 46, 'justify-content:center;')).join(''), 10) + X.open(e.map((c) => c.toUpperCase()).join(', '), tastatur([], { tom: true }), 'taster:' + e.join('')), { gap: 8 });
    h += X.sec('Les ordet, og skriv det på tastaturet. Fargelegg ringen når det er gjort.', () => X.grid(w.slice(0, 6).map((x) => X.card(X.row(`<div style="width:130px">${X.t(x, 26)}</div>` + ring(32), 10), third, 62, 'padding:0 16px;justify-content:space-between;')), 3, 8));
    h += X.sec('Hvilken tast lager mellomrom? Tegn en stjerne på den.', () => { X.pushKey(`${X.page().sec}a`, 'den lange tasten nederst'); return X.small('Bruk tastaturet i oppgave 1.'); });
  } else if (level === 2) {
    const sets = [['æ', 'ø', 'å'], ['æ', 'ø', 'å', 'm'], ['ø', 'å', 'æ', 'b'], ['å', 'ø', 'æ', 's'], ['æ', 'å', 'ø', 'k']], hide = X.nth(sets, v);
    h += X.sec('Noen bokstaver mangler på tastaturet. Skriv dem på riktig tast.', () => X.row(mix(rng, hide).map((c) => X.cream(X.t(c.toUpperCase(), 25, { read: false }), 60, 46, 'justify-content:center;')).join(''), 10) + X.open('Å ved siden av P, Ø og Æ etter L' + (hide[3] ? `, ${hide[3].toUpperCase()} på sin plass` : ''), tastatur(hide), 'mangler:' + hide.join('')), { gap: 8 });
    h += X.sec('Skriv ordene på tastaturet. Fargelegg ringen når det er gjort.', () => X.grid(w.slice(0, 6).map((x) => X.card(X.row(`<div style="width:130px">${X.t(x, 26)}</div>` + ring(32), 10), third, 58, 'padding:0 16px;justify-content:space-between;')), 3, 8));
    h += X.sec('Skriv setningen på tastaturet. Fargelegg det du brukte.', () => X.cream(X.t(X.nth(B.TASTSET, v), 25), W, 52, 'justify-content:center;') + sjekk(['stor bokstav', 'mellomrom', 'punktum'], 50), { gap: 7 });
  } else {
    h += X.sec('Se på tastaturet. Hvilken bokstav står rett til høyre?', () => tastatur([]) + X.row(X.rot([['p', 'å'], ['l', 'ø'], ['ø', 'æ'], ['a', 's'], ['n', 'm'], ['e', 'r'], ['k', 'l'], ['o', 'p']], (v - 1) * 2).slice(0, 4).map(([a, b]) => X.card(X.row(X.t(a.toUpperCase(), 26, { read: false }) + D.arrow + X.ans(b.toUpperCase(), { w: 44, h: 40, calc: 'hoyre:' + a }), 12), fourth, 58, 'justify-content:center;')).join(''), 8), { gap: 8 });
    h += X.sec('Skriv setningene på tastaturet. Fargelegg ringen når det er gjort.', () => X.rot(B.TASTSET, v - 1).slice(0, 2).map((s) => X.card(X.row(X.t(s, 24) + ring(32), 10, 'width:100%;justify-content:space-between'), W, 54, 'padding:0 18px;')).join(''), { gap: 7 });
    h += X.sec('Skriv din egen setning her først. Skriv den så på tastaturet.', () => X.lines(2, { h: 58 }), { gap: 5 });
  }
  X.note('På et norsk tastatur står Å til høyre for P, og Ø og Æ til høyre for L. Tastene viser store bokstaver, men skriver små. Hold inne ⇧ for stor bokstav. Har dere nettbrett, kan rekkene se litt annerledes ut.');
  return h;
}

/* ================================================================ G1-744 */
function ellerfakta({ level, v }, rng) {
  const Q = X.nth(B.PAR, v), snu = v % 2, txt = snu ? [Q.f, Q.s] : [Q.s, Q.f]; let h = '';
  const boks = (o, i) => X.cream(X.col(X.row(X.num(i) + `<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:20px;line-height:28px;color:${T.teal}">${esc(o.t)}</span>`, 8) + o.l.map((s) => X.p(s, H2 - 30, 18, { lh: 24 })).join(''), 3), H2, 222, 'padding:0 14px;align-items:center;', ' data-no-text="1"');
  const slag = (ok, o = {}) => X.pick(['fortelling', 'fakta'], ok, { fs: 17, h: 34, minW: 88, gap: 8, ...o });
  h += X.sec('Les tekstene. Hvilken er en fortelling, og hvilken har fakta?', () => X.row(txt.map(boks).join(''), 10) + X.row([0, 1].map((i) => X.card(X.row(X.num(i) + slag(txt[i] === Q.f ? 0 : 1, { calc: 'slag:' + txt[i].t }), 12), H2, 52, 'padding:0 14px;')).join(''), 10), { gap: 7 });
  if (level === 1) { h += X.sec('Tegn noe fra fortellingen og noe fra faktateksten.', () => X.drawRow(['fortelling', 'fakta'], 310)); } else {
    const all = step(B.SLAG, v, 9, 3, 'sl'), a = all.filter((x) => x[1] === 'f').slice(0, 2), b = all.filter((x) => x[1] === 's').slice(0, 2), it = X.unpat(rng, a.concat(b), (x) => x[1] === 'f');
    if (level === 2) h += X.sec('Hvor kommer setningen fra? Sett ring rundt svaret.', () => it.map(([s, k], i) => rowCard(i, `<div style="width:390px">${X.t(s, 19)}</div>` + slag(k === 'f' ? 0 : 1, { calc: 'setning:' + s }), 52)).join(''), { gap: 6 });
    else { h += X.sec('Finn svaret i tekstene. Sett ring rundt det.', () => spm(rng, Q.q, { n: 3 })); h += X.sec(`Skriv én setning med fakta om ${Q.dyr}. Skriv så én setning du dikter.`, () => X.lines(2, { h: 58 }), { gap: 5 }); }
  }
  X.note('I en fortelling kan dyr snakke, ha navn og gå i butikken. En faktatekst sier noe som er sant, og som vi kan sjekke. En fortelling kan også ha noe sant i seg.');
  return h;
}

/* ================================================================ G1-745 */
function faktadyr({ level, v }, rng) {
  const F = X.nth(B.FAKTA, v), s = F.sammen ? X.together(F.sammen) : ''; let h = s + X.sec('Les teksten.', () => textCard(F.l, { t: F.t, p: F.p, fs: level === 3 && s ? 19 : 20, lh: level === 3 ? (s ? 25 : 28) : 31, sz: 112 }));
  if (level === 1) { h += X.sec('Finn svaret i teksten. Sett ring rundt det.', () => spm(rng, F.q.slice(0, 2), { n: 2 })); h += X.sec('Tegn dyret, og vis noe du har lest.', () => X.draw('', 130), { grow: true }); } else if (level === 2) h += X.sec('Finn svaret i teksten. Sett ring rundt det.', () => spm(rng, F.q, { n: 3 })); else {
    h += X.sec('Finn svaret i teksten. Sett ring rundt det.', () => spm(rng, F.q.slice(2), { n: 3, h: s ? 66 : 72 }));
    h += X.sec('Stemmer det? Sett ring rundt ja eller nei.', () => mix(rng, F.ja.filter((x, i) => (Math.floor((v - 1) / 5) + v) % 2 ? i !== 3 : i !== 2)).map(([q, ok], i) => rowCard(i, `<div style="width:440px">${X.t(q, 19)}</div>` + D.jaNeiOrd(ok, { calc: 'fakta:' + q }), s ? 40 : 44)).join(''), { gap: 5 });
    h += X.sec('Hva lærte du? Skriv en setning.', () => X.lines(1, { h: s ? 52 : 56 }));
  }
  X.note('Dette er en faktatekst: Alt som står, er sant. Spør: Hva visste dere fra før, og hva var nytt?');
  return h;
}

/* ================================================================ G1-746 */
function overskrift({ level, v }, rng) {
  const S = X.nth(B.SIDE, v), S2 = X.nth(X.rot(B.SIDE, 2), v); let h = '';
  const side = (o, show, sz = 118) => X.cream(X.col((show.over ? `<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:25px;line-height:32px;color:${T.teal}">${esc(o.over)}</span>` : `<div data-dk-box style="width:300px;height:36px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box;background:#FFFFFF"></div>`) + X.row(X.col(o.l.map((s) => X.p(s, 400, 20, { lh: 28 })).join(''), 4) + X.col(X.fig(P[o.p].p, sz) + (show.bt ? X.t(o.bt, 16, { style: 'line-height:20px' }) : `<div data-dk-box style="width:200px;height:28px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box;background:#FFFFFF"></div>`), 6, 'align-items:center;width:215px'), 8), 8), W, 220, 'padding:0 18px;', ' data-no-text="1"');
  const deler = ['overskrift', 'bilde', 'bildetekst'];
  X.readAloud('Fagordene', 'Overskriften står øverst og sier hva teksten handler om. Bildet viser det. Bildeteksten står ved bildet og forteller hva vi ser.');
  if (S.sammen) h += X.together(S.sammen);
  if (level === 1) {
    h += X.sec('Les siden. Lytt, og merk hver del.', () => X.open(`blå strek: ${S.over} · gul strek: ${S.bt} · grønn prikk: på bildet`, side(S, { over: 1, bt: 1 }), 'deler:' + S.over)); X.readAloud('Oppgave 1', 'Sett blå strek under overskriften. Sett gul strek under bildeteksten. Sett en grønn prikk på bildet.');
    h += X.sec('Hvilken bildetekst passer til bildet? Sett ring rundt den.', () => X.card(X.row(pc(S2.p, 84) + wpick(rng, S2.bt, S2.btx, v % 3, { fs: 18, h: 32, vertical: true, gap: 6, cls: 'no-pos', calc: 'bildetekst:' + S2.p }), 24), W, 124, 'padding:0 20px;'));
    h += X.sec('Tegn et bilde. Fortell hva bildeteksten skal være.', () => X.draw('', 130), { grow: true });
  } else if (level === 2) {
    h += X.sec('Les teksten. Hvilken overskrift passer? Sett ring rundt den.', () => side(S, { bt: 1 }) + X.card(wpick(rng, S.over, S.ox, v % 3, { fs: 20, h: 38, minW: 110, gap: 16, calc: 'overskrift:' + S.over }), W, 54, 'justify-content:center;'), { gap: 7 });
    h += X.sec('Skriv overskriften i ruta over teksten, og skriv en ny bildetekst her.', () => { X.pushKey(`${X.page().sec}a`, `${S.over}; for eksempel: ${S.bt}`); return X.lines(2, { h: 58 }); }, { gap: 5 });
    h += X.sec('Hvilken bildetekst passer til bildet? Sett ring rundt den.', () => X.card(X.row(pc(S2.p, 84) + wpick(rng, S2.bt, S2.btx, (v + 1) % 3, { fs: 18, h: 32, vertical: true, gap: 6, cls: 'no-pos', calc: 'bildetekst:' + S2.p }), 24), W, 124, 'padding:0 20px;'));
  } else {
    h += X.sec('Les teksten. Hva mangler? Skriv overskrift og bildetekst.', () => side(S, {}) + X.row(['overskrift', 'bildetekst'].map((s) => X.col(X.small(s) + X.open(s === 'overskrift' ? `for eksempel: ${S.over}` : `for eksempel: ${S.bt}`, X.lines(1, { w: H2, h: 58 }), s + ':' + S.over), 3)).join(''), 10), { gap: 7 });
    h += X.sec('Lag din egen faktaside med overskrift, bilde og bildetekst.', () => X.lines(1, { h: 56 }) + X.row(X.K.drawBox(H2, 176, '') + X.lines(3, { w: H2, h: 58 }), 10), { gap: 6 });
  }
  X.note('Se etter det samme i en faktabok fra biblioteket: overskrift, bilde og bildetekst. Ordene leses av læreren.');
  return h;
}

/* ================================================================ G1-747 */
const rit = (s) => `<svg width="42" height="42" viewBox="0 0 40 40" style="display:block">${s}</svg>`, f0 = `fill="none" ${ln}`;
const TRIKS = { lyd: ['les lyd for lyd', rit(`<path d="M5 14 H12 M17 14 H24 M29 14 H36" stroke="${T.coral}" stroke-width="5" stroke-linecap="round"/><path d="M5 27 H34 M29 22 L35 27 L29 32" ${f0}/>`)], igjen: ['les om igjen', rit(`<path d="M31 14 A13 13 0 1 0 33 22" ${f0}/><path d="M32 5 V14 H23" ${f0}/>`)], bilde: ['se på bildet', rit(`<rect x="5" y="8" width="30" height="24" rx="2" ${f0}/><circle cx="14" cy="16" r="3" ${f0}/><path d="M7 30 L18 21 L24 26 L29 20 L34 25" ${f0}/>`)], spor: ['spør noen', rit(`<circle cx="13" cy="14" r="5" ${f0}/><path d="M4 33 C5 24 21 24 22 33" ${f0}/><path d="M27 12 C27 6 36 7 35 12 C35 16 31 16 31 20" ${f0}/><circle cx="31" cy="25" r="1.6" fill="${ink}"/>`)] };
function lesetriks({ level, v }, rng) {
  const K = Object.keys(TRIKS); let h = X.row(K.map((k) => X.cream(X.col(TRIKS[k][1] + X.small(TRIKS[k][0]), 3, 'align-items:center'), fourth, 78, 'justify-content:center;')).join(''), 8);
  const hvilket = (n) => { const one = (k, d) => X.nth(B.TRIKS.filter((x) => x[1] === k), v + K.indexOf(k) + d), it = X.unpat(rng, X.rot(K, v).map((k) => one(k, n > 4 ? 1 : 0)).concat(X.rot(K, v).slice(0, n - 4).map((k) => one(k, 0))), (x) => x[1] === 'lyd'); X.readAloud('Det en leser sier', X.rows(it.map((x) => `«${x[0]}»`))); return X.sec('Lytt. Hvilket triks bruker leseren? Sett ring rundt tegnet.', () => X.grid(it.map((x, i) => X.card(X.row(X.num(i) + X.pick(K.map((k) => ({ html: TRIKS[k][1], text: TRIKS[k][0] })), K.indexOf(x[1]), { h: 50, minW: 60, pad: 3, gap: 7, calc: 'triks:' + x[0] }), 10), H2, 64, 'padding:0 10px;')), 2, 7)); };
  const feil = (n, bilde) => { const it = step(B.FEIL, v, n, 3, 'fe' + level), pos = X.positions(rng, n, 2); if (bilde) X.names(it.map((x) => x[2])); return X.sec('Noen har lest feil. Ordet med strek passer ikke. Hva skulle det være?', () => it.map(([s, w, r, x], i) => rowCard(i, (bilde ? pc(r, 54) : '') + `<div style="width:${bilde ? 334 : 340}px"><span class="no-t" data-dk-box style="font-size:${bilde ? 20 : 21}px;line-height:28px">${s.split(w).map(esc).join(`<u style="text-decoration-color:${T.coral};text-decoration-thickness:3px;text-underline-offset:4px">${esc(w)}</u>`)}</span></div>` + wpick(rng, r, [x], pos[i], { fs: 20, h: 36, minW: 76, calc: 'feil:' + s }), bilde ? 66 : 54)).join(''), { gap: 6 }); };
  if (level === 1) { h += feil(4, true); h += X.sec('Les en side i en bok. Fargelegg en ring når du bruker et triks.', () => X.row(K.map((k) => X.card(X.row(TRIKS[k][1] + ring(32), 14), fourth, 64, 'justify-content:center;')).join(''), 8)); h += X.sec('Tegn deg selv når du leser.', () => X.draw('', 110), { grow: true }); } else if (level === 2) {
    h += hvilket(4); h += feil(4, false); h += X.sec('Les en side i en bok. Fargelegg en ring når du bruker et triks.', () => X.row(K.map((k) => X.card(X.row(TRIKS[k][1] + ring(32), 14), fourth, 64, 'justify-content:center;')).join(''), 8));
  } else {
    h += hvilket(6); h += feil(3, false); h += X.sec('Et ord var vanskelig. Hva gjorde du? Skriv ordet, og tegn trikset.', () => X.row(X.lines(1, { w: H2, h: 60 }) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(H2, 100, '')}</div>`, 10));
  }
  X.note('Rekkefølgen er viktig: Les først lyd for lyd. Bruk bildet til å sjekke om ordet passer, ikke til å gjette. Spør gjerne: Passer det i setningen?');
  return h;
}

/* ================================================================ G1-748 */
const SP = [['er', 'er'], ['bor', 'bor'], ['spiser', 'spiser'], ['kan', 'kan']];
function skrivfakta({ level, v }, rng) {
  let h = ''; const A = X.rot(B.DYR, v - 1), a = A[0], b = A[2]; const sam = [...new Set((level === 1 ? [a, b] : A.slice(0, 3)).flatMap((x) => x.sammen || []))]; if (sam.length) h += X.together(sam);
  if (level === 1) {
    const blokk = (d, off) => { const pos = X.positions(rng, 4, 2); return X.card(X.row(pc(d.p, 104) + X.col(SP.map(([k, s], i) => X.row(X.t(`${d.n} ${s}`, 19, { style: 'width:138px' }) + wpick(rng, d[k][0], [d[k][1]], pos[i], { fs: 17, h: 32, minW: 84, calc: `dyr:${d.n}:${k}` }), 8)).join(''), 6), 22), W, 172, 'padding:0 18px;'); };
    h += X.sec('Hva er sant? Sett ring rundt ordet som passer.', () => blokk(a) + blokk(b), { gap: 8 });
    h += X.sec('Skriv to setninger med fakta.', () => X.word1(`${a.n} spiser`, { h: 60 }) + X.word1(`${b.n} kan`, { h: 60 }), { gap: 6 });
    X.pushKey('2a', `${a.n} spiser ${a.spiser[0]}. ${b.n} kan ${b.kan[0]}.`);
  } else {
    const three = A.slice(0, 3); X.names(three.map((x) => x.p));
    h += X.sec('Velg ett dyr. Sett ring rundt det.', () => X.row(three.map((x) => `<div data-lc-open="1" style="display:flex">${X.card(X.col(pc(x.p, 96) + X.t(x.p, 20), 4, 'align-items:center'), third, 136, 'justify-content:center;')}</div>`).join(''), 8));
    if (level === 2) { h += X.sec('Skriv fakta om dyret ditt. Støtteordene hjelper.', () => X.card(X.col(['er', 'bor', 'spiser', 'kan'].map((k) => X.row(X.small(k, 60) + mix(rng, [...new Set(three.map((x) => x[k][0]))]).map((s) => X.t(s, 17)).join(''), 26)).join(''), 7), W, 126, 'padding:0 18px;') + X.lines(4, { h: 58 }), { gap: 6 }); X.note('Fasit: ' + three.map((x) => `${x.n} er ${x.er[0]}, bor ${x.bor[0]}, spiser ${x.spiser[0]} og kan ${x.kan[0]}`).join('. ') + '.'); } else {
      h += X.sec('Skriv en faktatekst med overskrift. Tenk på: er, bor, spiser, kan.', () => X.lines(6, { h: 58 }), { gap: 5 }); h += X.sec('Les teksten din. Fargelegg ringen når det stemmer.', () => sjekk(['alt er sant', 'overskrift', 'stor bokstav og punktum'], 48));
      X.note('Eksempler: ' + three.map((x) => `${x.n} spiser ${x.spiser[0]} og kan ${x.kan[0]}`).join('. ') + '. Eleven kan også velge et annet dyr den vet noe om.');
    }
  }
  X.note('Er dere usikre på noe, slå det opp sammen i en faktabok. En faktatekst har bare med det som er sant.');
  return h;
}

/* ================================================================ G1-749: picture instructions with drawings of our own */
const bg = (s) => `<svg width="140" height="120" viewBox="0 0 140 120" data-lcs-prim="sk-art">${s}</svg>`, G = '#CDE7D8', M0 = '#F7D9A8', V0 = '#BFE0F2';
const kartong = (hole, stick, seed, dx = 0, dy = 0) => `<g transform="translate(${dx} ${dy})"><path d="M44 42 L56 22 H90 L102 42 V104 H44 Z" fill="#FFFFFF" ${ln}/><path d="M44 42 H102 M56 22 V14 H90 V22" fill="none" ${ln}/><path d="M44 88 H102" stroke="${T.teal}" stroke-width="8"/>${hole ? `<rect x="58" y="52" width="30" height="24" rx="3" fill="${seed ? M0 : '#E9E2D2'}" ${ln}/>` : ''}${seed ? [62, 68, 74, 80, 84, 65, 77].map((x, i) => `<circle cx="${x}" cy="${70 - (i % 3) * 4}" r="2.2" fill="${ink}"/>`).join('') : ''}${stick ? `<path d="M73 82 H118" stroke="#A8703A" stroke-width="6" stroke-linecap="round"/>` : ''}</g>`;
const saks = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><circle cx="-5" cy="16" r="5" fill="none" stroke="${T.coral}" stroke-width="3"/><circle cx="6" cy="16" r="5" fill="none" stroke="${T.coral}" stroke-width="3"/><path d="M-3 11 L6 -14 M4 11 L-5 -14" ${f0}/></g>`;
const kopp = (inn, over = '', vann = true) => `<path d="M38 46 L46 104 H94 L102 46 Z" fill="#FFFFFF" ${ln}/>${inn}${vann ? `<path d="M42 78 L46 103 H94 L98 78 Z" fill="${V0}" fill-opacity="0.75"/>` : ''}<path d="M38 46 L46 104 H94 L102 46" ${f0}/><path d="M38 46 H102" ${f0}/>${over}`;
const bomull = `<path d="M42 60 q8 -9 15 0 q8 -9 15 0 q8 -9 15 0 q7 -7 12 1 L94 103 H46 Z" fill="#FFFFFF" ${ln}/>`;
const fl = (inn, papir = '', dx = 0) => `<g transform="translate(${dx} 0)"><path d="M58 20 H82 V34 C92 40 96 46 96 56 V108 H44 V56 C44 46 48 40 58 34 Z" fill="${V0}" ${ln}/>${inn}${papir}</g>`;
const ris = [52, 60, 68, 76, 84, 56, 66, 78, 88].map((x, i) => `<ellipse cx="${x}" cy="${102 - (i > 4 ? 7 : 0)}" rx="4" ry="2" fill="#FFFFFF" stroke="${ink}" stroke-width="1.2"/>`).join('');
const teip = [[41, 57, -38], [99, 57, 38], [41, 91, 38], [99, 91, -38]].map(([x, y, r]) => `<rect x="${x - 9}" y="${y - 4}" width="18" height="8" fill="#FFFFFF" stroke="${ink}" stroke-width="1.6" transform="rotate(${r} ${x} ${y})"/>`).join('');
const TEGNING = {
  fugl: [bg(kartong(true) + saks(112, 58, -60)), bg(kartong(true, true)), bg(kartong(true, true, true) + `<path d="M20 22 L44 30 L40 44 L14 36 Z" fill="${M0}" ${ln}/>${[46, 50, 53].map((x, i) => `<circle cx="${x}" cy="${44 + i * 6}" r="2.2" fill="${ink}"/>`).join('')}`), bg(`<path d="M4 14 C40 4 90 6 136 12" stroke="#A8703A" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M73 10 V26" ${f0}/><g transform="translate(14 22) scale(.8)">${kartong(true, true, true)}</g><path d="M108 78 q8 -14 18 -4 l8 -2 l-6 6 q-6 12 -20 6 Z" fill="${T.coral}" ${ln}/><circle cx="124" cy="75" r="1.6" fill="${ink}"/>`)],
  karse: [bg(kopp(bomull + `<path d="M54 74 q5 -5 10 0 M74 78 q5 -5 10 0 M60 90 q5 -5 10 0 M78 93 q4 -4 8 0" fill="none" stroke="#B9B2A4" stroke-width="2" stroke-linecap="round"/>`, '', false)), bg(kopp(bomull, `<path d="M96 12 l22 6 l-6 18 l-22 -6 Z" fill="${V0}" ${ln}/><path d="M88 30 q-10 8 -14 22" stroke="#5AA9D6" stroke-width="4" fill="none" stroke-linecap="round"/>`)), bg(kopp(bomull + [50, 58, 66, 74, 82, 90].map((x, i) => `<circle cx="${x}" cy="${58 + (i % 2) * 4}" r="2.3" fill="#8A5A2B"/>`).join(''), [60, 70, 80].map((x, i) => `<circle cx="${x}" cy="${20 + i * 7}" r="2.3" fill="#8A5A2B"/>`).join(''))), bg(kopp(bomull, [48, 56, 64, 72, 80, 88].map((x, i) => `<path d="M${x} 58 V${28 + (i % 2) * 6}" stroke="#4E9A5B" stroke-width="3"/><circle cx="${x - 4}" cy="${28 + (i % 2) * 6}" r="4" fill="#6CBF7A"/><circle cx="${x + 4}" cy="${28 + (i % 2) * 6}" r="4" fill="#6CBF7A"/>`).join('')) + saks(118, 40, -70))],
  rasle: [bg(fl(ris) + `<path d="M96 6 L128 14 L122 32 L92 22 Z" fill="${M0}" ${ln}/>${[88, 82, 76].map((x, i) => `<ellipse cx="${x}" cy="${14 + i * 5}" rx="4" ry="2" fill="#FFFFFF" stroke="${ink}" stroke-width="1.2"/>`).join('')}`), bg(fl(ris) + `<rect x="55" y="8" width="30" height="14" rx="3" fill="${T.coral}" ${ln}/><path d="M96 10 q14 6 4 18 M100 28 l-6 0 l3 -6" ${f0}/>`), bg(fl(ris, `<path d="M44 60 H96 V88 H44 Z" fill="${M0}" ${ln}/><path d="M48 74 l8 -8 l8 8 l8 -8 l8 8 l8 -8" fill="none" stroke="${T.teal}" stroke-width="3"/>${teip}`) + `<rect x="55" y="8" width="30" height="14" rx="3" fill="${T.coral}" ${ln}/>`), bg(`<g transform="rotate(18 70 60)">${fl(ris, `<path d="M44 60 H96 V88 H44 Z" fill="${M0}" ${ln}/><path d="M48 74 l8 -8 l8 8 l8 -8 l8 8 l8 -8" fill="none" stroke="${T.teal}" stroke-width="3"/>${teip}`)}<rect x="55" y="8" width="30" height="14" rx="3" fill="${T.coral}" ${ln}/></g><path d="M16 40 q-8 14 0 28 M26 46 q-5 8 0 16 M122 34 q9 14 1 30 M112 40 q5 8 0 18" stroke="${T.coral}" stroke-width="3" fill="none" stroke-linecap="round"/>`)],
};
function bildeoppskrift({ level, v }, rng) {
  const O = X.nth(B.OPPSKRIFT, v), art = TEGNING[O.k], cw = (W - 24) / 4; let h = X.title(O.t);
  const trenger = () => X.sec('Dette trenger du. Fargelegg ringen når du har det.', () => { X.readAloud('Dette trenger dere', O.trenger.join(', ')); return X.cream(X.row(O.trenger.map((s) => X.row(ring(24) + X.small(s), 6)).join(''), 12, 'width:100%;justify-content:space-between'), W, 50, 'padding:0 12px;'); });
  const rekke = (order, f) => X.row(order.map((k) => X.card(X.col(f(k), 5, 'align-items:center'), cw, 190, 'justify-content:center;')).join(''), 8);
  const tekst = (k) => X.p(O.l[k], cw - 16, 17, { lh: 21, style: 'text-align:center;min-height:42px' }), tegn = (k) => svgBox(art[k], 140, 120, ` data-no-steg="${k + 1}"`);
  let idx; for (let g = 0; g < 50; g++) { idx = mix(rng, [0, 1, 2, 3]); if (idx[0] !== 0 && idx.join('') !== '3210') break; }
  if (level === 1) { h += trenger(); h += X.sec('Se på bildene, og les. Gjør det sammen.', () => rekke([0, 1, 2, 3], (k) => tegn(k) + tekst(k))); h += X.sec('Hva står det? Sett ring rundt svaret.', () => spm(rng, X.rot(O.q, v).slice(0, 1), { n: 2, h: 80 })); h += X.sec('Tegn det du laget.', () => X.draw('', 90), { grow: true }); } else if (level === 2) {
    h += trenger(); h += X.sec('Bildene er blandet. Skriv 1, 2, 3 og 4.', () => X.row(idx.map((k) => X.card(X.col(tegn(k) + X.ans(k + 1, { w: 42, h: 38, calc: 'steg:' + (k + 1) }), 6, 'align-items:center'), cw, 176, 'justify-content:center;')).join(''), 8));
    h += X.sec('Hvilket bilde hører til setningen? Skriv det samme tallet.', () => { let r; do r = mix(rng, [0, 1, 2, 3]); while (r.join() === '0,1,2,3'); return X.grid(r.map((k) => X.card(X.row(X.ans(k + 1, { w: 38, h: 34, calc: 'tekststeg:' + O.l[k] }) + X.t(O.l[k], 18), 12), H2, 50, 'padding:0 12px;')), 2, 6); });
    h += X.sec('Hva står det? Sett ring rundt svaret.', () => spm(rng, X.rot(O.q, v + 1).slice(0, 1), { n: 3 }));
  } else {
    h += X.sec('Bildene mangler tekst. Skriv hva du skal gjøre.', () => X.col([0, 1, 2, 3].map((k) => X.card(X.row(`<span class="no-t" data-dk-box style="font-size:20px;line-height:26px;color:${T.teal};width:16px">${k + 1}</span>` + svgBox(art[k].replace('width="140" height="120"', 'width="112" height="96"'), 112, 96) + X.open((k ? '' : 'for eksempel: ') + O.l[k], X.lines(1, { w: W - 190, h: 62 }), 'steg:' + (k + 1)), 12), W, 106, 'padding:0 14px;')).join(''), 6));
    h += X.sec(X.nth(['Hva kan du lage? Tegn, og skriv hva det er.', 'Hva kan du brette av papir? Tegn, og skriv hva det er.', 'Hva kan du lage av snø? Tegn, og skriv hva det er.', 'Hva kan du bygge av kongler? Tegn, og skriv hva det er.', 'Hva kan du lage til mat? Tegn, og skriv hva det er.'], v), () => X.draw('', 90) + X.lines(1, { h: 54 }), { gap: 5 });
  }
  X.note(O.merk); X.note('Følg ett bilde om gangen: Se, gjør, sjekk.' + (level === 3 ? ' Eksempel på tekst: ' + O.l.join(' ') : ''));
  return h;
}

/* ================================================================ G1-970 */
const skilt = (s, w = 190, read = true) => `<div data-dk-box style="width:${w}px;height:58px;box-sizing:border-box;border:3px solid ${T.teal};border-radius:8px;background:#FFFFFF;display:flex;align-items:center;justify-content:center">${X.t(s, 21, { read })}</div>`;
function skiltlapper({ level, v }, rng) {
  let h = ''; const S = X.rot(X.deal(B.SKILT, 99, 1, 'sk' + level), (v - 1) * 3), n = level === 1 ? 4 : level === 2 ? 5 : 3, it = S.slice(0, n), pos = X.positions(rng, n, level === 1 ? 2 : 3);
  h += X.sec('Les skiltet. Hva betyr det? Sett ring rundt svaret.', () => it.map(([s, r, a, b], i) => X.card(X.row(X.num(i) + skilt(s, level === 1 ? 190 : 170) + wpick(rng, r, level === 1 ? [a] : [a, b], pos[i], { fs: 17, h: 32, pad: 10, gap: 7, vertical: level > 1, cls: 'no-pos', calc: 'skilt:' + s }), 14), W, level === 1 ? 74 : level === 2 ? 122 : 122, 'padding:0 12px;')).join(''), { gap: 6 });
  if (level === 1) { h += X.sec('Hvilke skilt har du sett? Tegn ett.', () => X.draw('', 120), { grow: true }); h += X.sec('Skriv av et skilt.', () => X.word1(S[4][0], { h: 60 })); } else if (level === 3) {
    const two = X.rot(B.NYTTSKILT, (v - 1) * 2).slice(0, 2); X.readAloud('Oppgave 2', two.map((s, i) => `${i + 1}. ${s}`).join(' ')); h += X.sec('Hva skal det stå på skiltet? Skriv det.', () => X.row(two.map((s) => X.col(X.p(s, H2, 18, { lh: 23 }) + `<div data-dk-box data-lc-open="1" style="width:${H2}px;height:120px;box-sizing:border-box;border:3px solid ${T.teal};border-radius:8px;display:flex;align-items:center;justify-content:center">${X.lines(1, { w: H2 - 30, h: 60 })}</div>`, 6)).join(''), 10));
    h += X.sec('Hvor skal skiltet ditt henge? Tegn det der.', () => X.draw('', 80), { grow: true }); X.note('Forslag: Stille! · Ta en kake! · Ikke rør! · Pass på! · Teater i morgen · Er dette votten din?');
  }
  X.note('Gå en runde på skolen, og finn skilt og lapper. Hvem har skrevet dem, og hva vil de si oss?');
  return h;
}

/* ================================================================ G2-651 */
function fellesord({ level, v }, rng) {
  const F = B.FELLES, K = Object.keys(F); let h = '';
  const gj = (n) => { const g = X.rot(K, v - 2 + level).slice(0, n); return X.sec('Finn gjøkungen: Hvilket bilde hører ikke hjemme? Sett kryss.', () => X.grid(g.map((k, i) => { const own = X.deal(F[k], 3, v + i, 'e' + k + level, 2), o = K[(K.indexOf(k) + 1 + ((v + i) % 4)) % 5], x = X.deal(F[o], 1, v + i, 'x' + o + level)[0], l = own.slice(); const p = (v + level + i * 2 + (i > 1 ? 1 : 0)) % 4; l.splice(p, 0, x); X.names(l); return X.card(X.row(X.num(i) + X.pick(l.map((w) => ({ html: pc(w, 56), text: w })), p, { h: 64, minW: 64, pad: 1, gap: 5, cls: 'no-pos', calc: 'gjok:' + k + ':' + own.join('-') }), 8), H2, 78, 'padding:0 8px;'); }), 2, 7)); };
  if (level === 1) {
    h += gj(4); const g = X.rot(K, v).slice(0, 4), pos = X.positions(rng, 4, 3);
    h += X.sec('Hva kaller vi dem med ett ord? Sett ring rundt fellesordet.', () => g.map((k, i) => { const l = X.deal(F[k], 3, v + 1, 'n' + k, 2); X.names(l); return rowCard(i, X.row(l.map((w) => pc(w, 54)).join(''), 8, 'width:200px') + wpick(rng, k, X.deal(K.filter((x) => x !== k), 2, v + i, 'k' + k), pos[i], { fs: 19, h: 36, minW: 86, calc: 'felles:' + l.join('-') }), 68); }).join(''), { gap: 6 });
  } else if (level === 2) {
    h += gj(4); const g = X.rot(K, v + 1).slice(0, 3), all = mix(rng, g.flatMap((k) => X.deal(F[k].filter((w) => !['bord', 'kjole'].includes(w)), 3, v, 's' + k, 2)));
    h += X.sec('Les ordene. Skriv dem under riktig fellesord.', () => X.grid(all.map((w) => word(w, 18, (W - 32) / 5)), 5, 7) + X.row(g.map((k) => X.card(X.open(`${k}: ${all.filter((w) => F[k].includes(w)).join(', ')}`, X.col(X.t(k, 21, { style: `color:${T.teal}` }) + X.lines(3, { w: third - 24, h: 64 }), 3), 'sorter:' + k), third, 250, 'justify-content:center;')).join(''), 8), { gap: 8 });
  } else {
    const g = X.rot(K, v + 2).slice(0, 3);
    h += X.sec('Skriv tre ord til hvert fellesord.', () => X.row(g.map((k) => X.card(X.open('for eksempel ' + X.deal(F[k], 4, v, 't' + k).join(', '), X.col(X.t(k, 21, { style: `color:${T.teal}` }) + X.lines(3, { w: third - 24, h: 56 }), 4), 'finn:' + k), third, 222, 'justify-content:center;')).join(''), 8));
    h += gj(4); const o = X.rot(K, v).slice(0, 2);
    h += X.sec('Skriv ferdig setningene.', () => o.map((k) => { const w = X.deal(F[k].filter((x) => !['bord', 'kjole'].includes(x)), 2, v, 'z' + k); if (w[1] === 'jakke') w.reverse(); return X.word1(`${w[0][0].toUpperCase() + w[0].slice(1)} og ${w[1]} er`, { h: 52 }) + X.lines(1, { h: 52 }); }).join(''), { gap: 5 }); X.pushKey('3a', o.join(', '));
  }
  X.note('Et fellesord er et navn på hele gruppa: Eple og pære er frukt. Gjøken legger egget sitt i andres reir; gjøkungen er den som ikke hører til. Har eleven en god forklaring på et annet svar, så hør på den.');
  return h;
}

const PAGES = {
  'G1-730': { fn: mellomrom, mode: 'mellomrom', short: 'mellomrom mellom ordene', stage: 13, aim: 'Eleven skriver setninger med mellomrom mellom ordene.', hint: 'Klapp eller gå ett skritt for hvert ord i setningen. Tell skrittene.' },
  'G1-708': { fn: setningtilbilde, mode: 'setningtilbilde', short: 'en setning til bildet', stage: 13, aim: 'Eleven skriver en hel setning som passer til et bilde.', hint: 'Spør: Hvem er det? Hva gjør den? Da har dere en setning.' },
  'G1-740': { fn: omdeg, mode: 'omdeg', short: 'skriv om deg selv', stage: 13, aim: 'Eleven skriver noen setninger om seg selv.', hint: 'Fortell to ting om deg selv først, og skriv dem på tavla.' },
  'G1-741': { fn: listelapp, mode: 'listelapp', short: 'en liste og en lapp', stage: 13, aim: 'Eleven skriver en pakkeliste og leser og skriver en lapp til noen.', hint: 'Bruk lista på ordentlig: Skriv den før en tur, og kryss av når sekken pakkes.' },
  'G1-750': { fn: trebilder, mode: 'trebilder', short: 'fortellingen min i tre bilder', stage: 13, aim: 'Eleven skriver en liten fortelling med først, så og til slutt.', hint: 'Pek på ett bilde om gangen, og spør: Hva skjer her?' },
  'G1-742': { fn: leggtil, mode: 'leggtil', short: 'les høyt og legg til', stage: 13, aim: 'Eleven leser teksten sin høyt, legger til noe og retter stor bokstav, mellomrom og punktum.', hint: 'Vis med en tekst du har skrevet selv, og la klassen spørre om mer.' },
  'G1-743': { fn: skrivtastatur, mode: 'skrivtastatur', short: 'skriv på tastatur', stage: 13, aim: 'Eleven finner bokstavene, også æ, ø og å, på et norsk tastatur og skriver ord og setninger.', hint: 'Legg arket ved siden av maskinen. Ett ord om gangen er nok.' },
  'G1-744': { fn: ellerfakta, mode: 'ellerfakta', short: 'fortelling eller fakta?', stage: 13, aim: 'Eleven leser to tekster om samme dyr og sier hvilken som er en fortelling, og hvilken som har fakta.', hint: 'Spør: Kan dette skje på ordentlig? Hvordan kan vi finne det ut?' },
  'G1-745': { fn: faktadyr, mode: 'faktadyr', short: 'les en faktatekst', stage: 13, aim: 'Eleven leser en kort faktatekst om et dyr og finner svar i teksten.', hint: 'La eleven legge fingeren på linja der svaret står.' },
  'G1-746': { fn: overskrift, mode: 'overskrift', short: 'overskrift, bilde og bildetekst', stage: 13, aim: 'Eleven finner overskrift, bilde og bildetekst og bruker dem i en egen tekst.', hint: 'Bruk en faktabok, og la elevene peke på overskriftene mens dere blar.' },
  'G1-747': { fn: lesetriks, mode: 'lesetriks', short: 'fire lesetriks', stage: 13, aim: 'Eleven vet hva den kan gjøre når et ord er vanskelig: lese lyd for lyd, lese om igjen, se på bildet eller spørre.', hint: 'Les høyt og gjør en feil med vilje. Hvilket triks bruker du for å rette den?' },
  'G1-748': { fn: skrivfakta, mode: 'skrivfakta', short: 'skriv fakta om et dyr', stage: 13, aim: 'Eleven skriver sanne setninger om et dyr: hvordan det ser ut, hvor det bor, hva det spiser og hva det kan.', hint: 'Snakk om dyret først, og skriv støtteordene er, bor, spiser og kan på tavla.' },
  'G1-749': { fn: bildeoppskrift, mode: 'bildeoppskrift', short: 'les en bildeoppskrift', stage: 13, aim: 'Eleven leser bilder og korte setninger i riktig rekkefølge og lager noe.', hint: 'Legg fram det dere trenger, og la elevene styre: Hva er neste bilde?' },
  'G1-970': { fn: skiltlapper, mode: 'skiltlapper', short: 'skilt og lapper', stage: 13, aim: 'Eleven leser skilt og lapper og sier hva de vil fortelle oss.', hint: 'Heng opp ett nytt skilt i klasserommet hver dag, og la elevene finne det.' },
  'G2-651': { fn: fellesord, mode: 'fellesord', short: 'fellesord', stage: 13, aim: 'Eleven samler ord i grupper og bruker fellesord som frukt, klær, verktøy, møbler og dyr.', hint: 'Lek med ting fra klasserommet: Legg fire ting på bordet, og finn den som ikke hører til.' },
};
module.exports = { PAGES, build: D.builder(PAGES), B, KB, TRIKS };
