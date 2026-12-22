/**
 * _no-lit-1-sider-b.js: Norwegian 1. trinn pages on talking, listening and books (Batch no-lit-1, Daily Teaching System, 2026-12-22).
 * The first six lessons stand in September, when the class has seven letters: the child answers with pictures and signs, and the
 * teacher reads everything aloud from the teacher page. All texts: data/literacy/no-lit-1-muntlig.js.
 */
'use strict';
const D = require('./_no-lit-1-deler.js');
const { X, P, W, T, H2, pc, rowCard, svgBox, wpick, ppick, textCard, ring, jaNei, face, mix, sjekk, ordne } = D;
const M = require('../../../data/literacy/no-lit-1-muntlig.js');
const A = require('../lit-de-1-art.js');
/** 1 or 2: the teacher says two things, the child circles the number */
const eller = (right, o = {}) => X.pick([{ html: '1', text: '1' }, { html: '2', text: '2' }], right, { fs: 24, h: 44, minW: 62, gap: 14, ...o });
const third = (W - 16) / 3, rit = (s, w = 40, h = 40, vb = '0 0 40 40') => `<svg width="${w}" height="${h}" viewBox="${vb}" style="display:block">${s}</svg>`;
const line = `fill="none" stroke="${T.ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"`;
/** signs a child can tell apart without reading */
const TEGN = {
  ore: rit(`<path d="M13 16 C13 7 28 6 28 17 C28 24 21 24 21 30 C21 35 14 36 13 30" ${line}/><path d="M17 17 C17 12 24 12 24 17 C24 20 20 20 20 23" ${line}/>`),
  vent: rit(`<path d="M12 36 V19 M12 21 V10 M17 20 V6 M22 20 V6 M27 20 V9 M27 20 C27 30 25 36 25 36 M12 24 L7 19" ${line}/>`),
  bygg: rit(`<rect x="5" y="24" width="14" height="10" ${line}/><rect x="21" y="24" width="14" height="10" ${line}/><rect x="13" y="12" width="14" height="10" ${line}/>`),
  spor: rit(`<path d="M13 14 C13 5 28 6 27 15 C27 21 20 21 20 27" ${line}/><circle cx="20" cy="34" r="2" fill="${T.ink}"/>`),
  pluss: rit(`<path d="M20 8 V32 M8 20 H32" ${line}/>`),
  annet: rit(`<path d="M6 30 H16 C24 30 24 10 34 10 M34 10 L28 5 M34 10 L28 16" ${line}/>`),
  igjen: rit(`<path d="M31 14 A13 13 0 1 0 33 22" ${line}/><path d="M32 5 V14 H23" ${line}/>`),
  ordbok: rit(`<path d="M20 10 C15 6 8 6 5 8 V32 C9 30 15 30 20 34 C25 30 31 30 35 32 V8 C31 6 25 6 20 10 V34" ${line}/><path d="M24 16 H31 M24 21 H31" ${line}/>`),
  hvem: rit(`<circle cx="20" cy="13" r="7" ${line}/><path d="M7 35 C8 24 32 24 33 35" ${line}/>`),
  lukket: rit(`<rect x="9" y="5" width="22" height="30" rx="2" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2.4"/><path d="M14 5 V35" ${line}/>`),
  open: rit(`<path d="M20 11 C15 7 8 7 4 9 V31 C9 29 15 29 20 33 C25 29 31 29 36 31 V9 C32 7 25 7 20 11 V33" ${line}/>`),
  ferdig: rit(`<rect x="9" y="5" width="22" height="30" rx="2" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2.4"/><path d="M14 21 L19 26 L28 14" fill="none" stroke="${T.coral}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`),
  ting: rit(`<path d="M8 14 L20 8 L32 14 V28 L20 34 L8 28 Z M8 14 L20 20 L32 14 M20 20 V34" ${line}/>`),
  sted: rit(`<path d="M20 36 C12 25 9 20 9 15 A11 11 0 0 1 31 15 C31 20 28 25 20 36 Z" ${line}/><circle cx="20" cy="15" r="4" ${line}/>`),
  hvorfor: rit(`<path d="M20 34 C6 24 5 18 5 14 A8 8 0 0 1 20 11 A8 8 0 0 1 35 14 C35 18 34 24 20 34 Z" ${line}/>`),
  serie: rit(`<rect x="4" y="6" width="32" height="28" ${line}/><path d="M20 6 V34" ${line}/><path d="M7 10 H17 V17 H12 L9 21 V17 H7 Z" ${line}/><path d="M23 10 H33 V17 H30 V21 L27 17 H23 Z" ${line}/>`),
};
const tegn = (k, text) => ({ html: TEGN[k], text });
/** the signs of the page with their words, so that the class learns them together */
const forklar = (list) => X.row(list.map(([k, s]) => X.cream(X.row(TEGN[k] + X.small(s, Math.floor((W - 8 * (list.length - 1)) / list.length) - 74), 10), Math.floor((W - 8 * (list.length - 1)) / list.length), 58, 'padding:0 12px;')).join(''), 8);
const smallGrid = (cells, cols, h) => X.grid(cells.map((c) => X.card(c, (W - (cols - 1) * 8) / cols, h, 'justify-content:center;')), cols, 8);
const step = (list, v, n, k, salt) => X.rot(X.deal(list, 99, 1, salt), (v - 1) * k).slice(0, n);

/* ================================================================ G1-732 */
function lyttevent({ level, v }, rng) {
  let h = ''; const card3 = (n) => ['ore', 'vent', 'bygg'].map((k, i) => X.card(X.row(TEGN[k] + `<div style="width:330px">${X.small(['Jeg lyttet.', 'Jeg ventet på tur.', 'Jeg bygde videre på det du sa.'][i])}</div>` + Array.from({ length: n }, () => ring(34)).join(''), 12), W, 58, 'padding:0 14px;')).join('');
  const two = (n) => { const it = step(M.BYGG, v, n, 3, 'by' + (n > 4)), pos = X.positions(rng, n, 2); X.readAloud('Les høyt', X.rows(it.map(([s, r, w], i) => `${s} 1: «${pos[i] ? w : r}» 2: «${pos[i] ? r : w}»`))); return X.sec('Lytt. Hvilket svar bygger videre: 1 eller 2? Sett ring rundt tallet.', () => X.grid(it.map((x, i) => X.card(X.row(X.num(i) + eller(pos[i], { calc: 'bygg:' + x[0] }), 24), n > 4 ? third : H2, 62, 'padding:0 18px;')), n > 4 ? 3 : 2, 8)); };
  if (level === 1) { h += two(4); h += X.sec('Snakk sammen. Fargelegg en ring hver gang du får det til.', () => card3(4), { gap: 7 }); h += X.sec('Hva snakket dere om? Tegn det.', () => X.draw('', 200), { grow: true }); } else if (level === 2) {
    h += two(6); h += X.sec('Snakk sammen. Fargelegg en ring hver gang du får det til.', () => card3(5), { gap: 7 });
    h += X.sec('Hva sa en annen? Hva la du til? Tegn begge deler.', () => X.drawRow(['Det du sa', 'Det jeg la til'], 200));
  } else {
    h += forklar([['spor', 'spør om mer'], ['pluss', 'legger til noe'], ['annet', 'snakker om noe annet']]);
    const kind = (r) => (r.includes('?') ? 0 : 1), cand = step(M.BYGG.map((x) => ({ x, k: kind(x[1]) })), v, 8, 3, 'by3'), a = cand.filter((c) => c.k === 0).slice(0, 2), b = cand.filter((c) => c.k === 1).slice(0, 2), c = cand.filter((q) => !a.includes(q) && !b.includes(q)).slice(0, 2).map((q) => ({ x: q.x, k: 2 })), it = X.unpat(rng, a.concat(b, c), (q) => q.k === 1);
    X.readAloud('Les høyt', X.rows(it.map((q) => `${q.x[0]} En annen svarer: «${q.k === 2 ? q.x[2] : q.x[1]}»`)));
    h += X.sec('Lytt. Hva gjør den som svarer? Sett ring rundt tegnet.', () => X.grid(it.map((q, i) => X.card(X.row(X.num(i) + X.pick([tegn('spor', 'spør om mer'), tegn('pluss', 'legger til noe'), tegn('annet', 'snakker om noe annet')], q.k, { h: 50, minW: 66, pad: 4, gap: 10, calc: 'svartype' }), 16), H2, 64, 'padding:0 14px;')), 2, 7));
    h += X.sec('Snakk sammen i en liten gruppe. Sett en strek for hver gang.', () => X.row(['spor', 'pluss', 'vent'].map((k, i) => X.card(X.col(X.row(TEGN[k] + X.small(['jeg spurte', 'jeg la til', 'jeg ventet'][i]), 8) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(third - 26, 88, '')}</div>`, 6), third, 150, 'justify-content:center;')).join(''), 8));
    const left = X.nth(X.deal(M.BYGG.filter((x) => !it.some((q) => q.x === x)), 99, 1, 'by4'), v); X.readAloud(`Les høyt i oppgave ${X.page().sec + 1}`, left[0]); X.note('I den siste oppgaven finnes det ingen fasit: Svaret er godt når det spør om det barnet sa, eller legger til noe om det samme.');
    h += X.sec('Lytt til en setning til. Si ditt eget svar, og tegn det du sa.', () => X.draw('', 110), { grow: true });
  }
  X.note('Å bygge videre er å spørre om det den andre sa, eller å legge til noe om det samme. Gi alle tid til å tenke. Den som ikke vil si noe høyt, kan si det til én.');
  return h;
}

/* ================================================================ G1-737 */
const STED = { skog: 'skog', strand: 'art:nordisk-strand', hus: 'hus' }, STEDNAVN = { skog: 'skogen', 'art:nordisk-strand': 'stranda', hus: 'hjemme' };
function visogfortell({ level, v }, rng) {
  let h = ''; const plan = [['ting', 'Hva er det?'], ['sted', 'Hvor er det fra?'], ['hvorfor', 'Hvorfor valgte jeg det?']];
  const lytt = (n) => { const it = step(M.VIS, v, n, 2, 'vis' + level); X.readAloud('Les høyt', X.rows(it.map((k) => `${k[0]} sier: «${k[1]}»`))); const p1 = X.positions(rng, n, 3), p2 = X.positions(rng, n, 3); X.names(it.flatMap((k) => [k[2], ...k[3]]).filter((w, i, a) => a.indexOf(w) === i)); return X.sec('Lytt. Hva viser barnet, og hvor er det fra? Sett ring rundt to bilder.', () => it.map((k, i) => rowCard(i, ppick(rng, k[2], k[3], p1[i], { sz: 64, calc: 'hva:' + k[0], gap: 8 }) + `<span data-dk-box style="width:2px;height:64px;background:${T.grid}"></span>` + ppick(rng, STED[k[4]], Object.keys(STED).filter((x) => x !== k[4]).map((x) => STED[x]), p2[i], { name: STEDNAVN, sz: 64, calc: 'hvor:' + k[0], gap: 8 }), 90, W, 'justify-content:space-between')).join(''), { gap: 7 }); };
  if (level === 1) { h += lytt(2); h += X.sec('Hva vil du vise? Tegn det.', () => X.draw('', 220), { grow: true }); h += X.sec('Fortell til klassen. Fargelegg en ring for hver ting du har sagt.', () => X.row(plan.map(([k, s]) => X.cream(X.row(TEGN[k] + X.small(s, 100) + ring(34), 8), third, 74, 'padding:0 10px;justify-content:space-between;')).join(''), 8)); } else if (level === 2) {
    h += lytt(2); h += X.sec('Lag planleggingskortet ditt. Tegn i hver rute.', () => X.row(plan.map(([k, s]) => X.card(X.col(X.row(TEGN[k] + X.small(s, 130), 8) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(third - 26, 190, '')}</div>`, 8), third, 254, 'justify-content:center;')).join(''), 8));
    h += X.sec('Fortell til en annen. Hva spurte den andre om? Tegn det.', () => X.draw('', 90), { grow: true });
  } else {
    h += forklar([['ting', 'hva det er'], ['sted', 'hvor det er fra'], ['hvorfor', 'hvorfor jeg valgte det']]);
    const K = ['hva', 'hvor', 'hvorfor'], it = K.flatMap((k) => step(M.MANGLER.filter((x) => x[1] === k), v, 1, 1, 'm')).concat(step(M.MANGLER, v, 9, 2, 'm2')).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4), q = mix(rng, it); X.readAloud('Les høyt', X.rows(q.map((x) => `«${x[0]}»`)));
    h += X.sec('Lytt. Hva har barnet glemt å fortelle? Sett ring rundt tegnet.', () => X.grid(q.map((x, i) => X.card(X.row(X.num(i) + X.pick([tegn('ting', 'hva det er'), tegn('sted', 'hvor det er fra'), tegn('hvorfor', 'hvorfor barnet valgte det')], K.indexOf(x[1]), { h: 50, minW: 66, pad: 4, gap: 10, calc: 'mangler:' + x[0] }), 16), H2, 64, 'padding:0 14px;')), 2, 7));
    h += X.sec('Lag ditt eget kort. Tegn, og skriv de bokstavene du kan.', () => X.row(plan.map(([k, s]) => X.card(X.col(X.row(TEGN[k] + X.small(s, 130), 8) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(third - 26, 130, '')}</div>` + X.lines(1, { w: third - 26, h: 46 }), 6), third, 246, 'justify-content:center;')).join(''), 8));
    h += X.sec('Fortell uten kortet. Fargelegg ringen når det er gjort.', () => sjekk(['jeg så på dem som hørte på', 'jeg snakket høyt nok', 'jeg svarte på et spørsmål'], 50));
  }
  X.note('En stein, et blad eller en tegning er like fin å vise som en leke. Ha en kurv med ting fra skolegården, så alle har noe å vise. Ingen må fortelle om hjemmet.');
  return h;
}

/* ================================================================ G1-738 */
const RING = (a, b) => [`Sett ring rundt ${a}. Sett så strek under ${b}.`, `ring rundt ${a}, strek under ${b}`], ALLB = Object.keys(M.BEST).filter((w) => P[w]);
function gjorsom({ level, v }, rng) {
  let h = ''; const say = [], best = (w) => M.BEST[w];
  const rowsOf = (n, f, sz, lh) => Array.from({ length: n }, (_, i) => { const r = f(i); say.push(r.say); return rowCard(i, X.open(r.key, X.row(r.p.map((w) => pc(w, sz)).join(''), 0, 'width:580px;justify-content:space-between'), 'gjor:' + r.key), lh); }).join('');
  const four = (i, salt, k = 4) => { const l = X.rot(X.deal(ALLB, 99, 1, salt), (v - 1) * 24); return l.slice(i * k, i * k + k); };
  if (level === 1) h += X.sec('Lytt til hele beskjeden. Så gjør du det.', () => rowsOf(6, (i) => { const p = four(i, 'g1'), a = (v + i) % 4, b = (a + 1 + ((v + i) % 3)) % 4, q = RING(best(p[a]), best(p[b])); return { p, say: q[0], key: q[1] }; }, 68, 92), { gap: 7 });
  else if (level === 2) h += X.sec('Lytt til hele beskjeden. Gjør det i riktig rekkefølge.', () => rowsOf(6, (i) => { const p = four(i, 'g2'), k = (v + i) % 3, a = (v + i * 2) % 4, b = (a + 1 + ((v + i) % 3)) % 4; if (k === 0) return { p, say: 'Sett kryss på det første bildet. Sett så ring rundt det siste bildet.', key: `kryss på ${best(p[0])}, ring rundt ${best(p[3])}` }; if (k === 1) return { p, say: `Sett først kryss på ${best(p[a])}. Tegn så en liten ball ved siden av ${best(p[b])}.`, key: `kryss på ${best(p[a])}, ball ved siden av ${best(p[b])}` }; return { p, say: `Før du setter ring rundt ${best(p[a])}, skal du sette strek under ${best(p[b])}.`, key: `først strek under ${best(p[b])}, så ring rundt ${best(p[a])}` }; }, 68, 92), { gap: 7 });
  else {
    const spm = { dyr: 'alle dyrene', klær: 'alt du kan ha på deg', mat: 'alt du kan spise', kjøretøy: 'alt du kan reise med' }, G = Object.keys(M.GRUPPE);
    h += X.sec('Lytt godt. Noen ganger er det mer enn ett bilde.', () => rowsOf(5, (i) => {
      const g = G[(v + i) % 4], n = 2 + ((v + i) % 2), yes = X.deal(M.GRUPPE[g], n, v + i, 'y' + g, 2), no = X.deal(G.filter((x) => x !== g && !(g === 'mat' && x === 'dyr')).flatMap((x) => M.GRUPPE[x]).filter((w) => !(g === 'kjøretøy' && w === 'hest')), 5 - n, v * 2 + i, 'n' + g, 3), p = X.unpat(rng, yes.concat(no), (w) => yes.includes(w)), side = (v + i) % 2, e = side ? p[4] : p[0];
      return { p, say: `Sett ring rundt ${spm[g]}. Sett så kryss på bildet lengst til ${side ? 'høyre' : 'venstre'}.`, key: `ring rundt ${p.filter((w) => yes.includes(w)).map(best).join(', ')}; kryss på ${best(e)}` };
    }, 66, 88), { gap: 7 });
    h += X.sec('Gi en beskjed med to ting til en annen. Tegn det som skjedde.', () => X.draw('', 110), { grow: true });
    X.note('Vis hva som er venstre og høyre før dere begynner, for eksempel med et armbånd på høyre hånd.');
  }
  X.readAloud('Gi beskjedene én gang, rolig og hele beskjeden på en gang', X.rows(say));
  X.note('Barna begynner først når hele beskjeden er sagt. Gjenta den én gang hvis noen trenger det. Lek det først med kroppen: Ta på nesa, og sett deg så ned.');
  return h;
}

/* ================================================================ G1-680 (SENSITIVE) */
function spraak({ level, v }, rng) {
  let h = ''; const body = (bh) => svgBox(A.bodyOutline(Math.round(bh * 0.68), bh), Math.round(bh * 0.68), bh, ' data-lc-open="1" data-no-portrett="1"');
  const farger = (n, lw, lh) => X.col(Array.from({ length: n }, () => X.row(`<span data-dk-box data-lc-open="1" style="display:block;width:${lh - 8}px;height:${lh - 8}px;border:2px solid ${T.ink};border-radius:8px;box-sizing:border-box;background:#FFFFFF"></span>` + X.lines(1, { w: lw, h: lh }), 12)).join(''), 16);
  const hilsen = (n) => X.sec('Lytt, og si hilsenen etterpå. Fargelegg dem du kjente fra før.', () => { const l = [M.HILSEN[0], M.HILSEN[1]].concat(step(M.HILSEN.slice(2), v, n - 2, 3, 'hi')); X.readAloud('Hilsenene', l.map((g) => `${g[0]}: ${g[1]}`).join(' · ')); const si = l.filter((g) => M.SIES[g[0]]); if (si.length) X.note(`Slik sies de: ${si.map((g) => `${g[0]} ${M.SIES[g[0]]}`).join('; ')}. La gjerne en elev som kan språket, vise det hvis den vil.`); if (l.some((g) => g[0] === 'hej')) X.note('Hej sier de på både svensk og dansk.'); return X.grid(l.map((g) => X.cream(X.t(g[0], 22, { read: false }), (W - 24) / 4, 48, 'justify-content:center;')), 4, 8); });
  const tell = (n) => { const l = step(M.SNAKKER, v, n, 1, 'sn'); X.readAloud('Les høyt. Hvor mange språk bruker barnet?', X.rows(l.map((k) => k[1]))); return X.sec('Lytt. Sett en strek for hvert språk. Hvor mange er det? Skriv tallet.', () => X.row(l.map((k, i) => X.card(X.row(X.num(i) + X.col(X.t(k[0], 20, { read: false }) + `<div data-dk-box data-lc-open="1" style="width:${n > 2 ? 86 : 180}px;height:44px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box"></div>`, 6) + X.ans(k[2], { keyText: `${k[2]} (${k[3]})`, calc: 'spraak:' + k[0] }), 12), (W - 10 * (n - 1)) / n, 104, 'padding:0 12px;justify-content:space-between;')).join(''), 10)); };
  if (level === 1) { h += hilsen(8); h += X.sec('Velg en farge til hvert språk du kan. Fargelegg kroppen.', () => X.row(body(350) + X.col(farger(3, 280, 50) + X.small('En voksen kan skrive hvilket språk det er.', 320), 18), 30)); h += X.sec('Hvem snakker du med? Tegn.', () => X.draw('', 90), { grow: true }); } else if (level === 2) { h += hilsen(8); h += tell(2); h += X.sec('Velg en farge til hvert språk. Hvor i kroppen hører det til? Fargelegg.', () => X.row(body(350) + farger(4, 320, 46), 30)); } else {
    h += tell(3); h += X.sec('Fargelegg språkene dine i kroppen. Skriv hvilket språk det er.', () => X.row(body(330) + farger(4, 330, 46), 30)); h += X.sec('Hvilket språk vil du lære? Hvem vil du snakke med da? Tegn.', () => X.draw('', 130), { grow: true });
  }
  X.note('Alle språk teller: norsk, dialekten hjemme, samisk, tegnspråk og alle andre språk. Ett språk er like bra som flere. Eleven bestemmer selv hva den vil vise, og ingen må fortelle om hjemmet eller si noe høyt på språket sitt. Bures er nordsamisk; lulesamisk og sørsamisk har andre hilsener.');
  return h;
}

/* ================================================================ G1-795 */
const UK = [['igjen', 'Kan du si det en gang til?'], ['ordbok', 'Hva betyr det?'], ['hvem', 'Hvem mener du?']], UKI = { igjen: 0, betyr: 1, hvem: 2 };
function uklart({ level, v }, rng) {
  let h = forklar(UK.slice(0, level === 1 ? 2 : 3));
  const run = (n, kinds) => { const per = Math.ceil(n / kinds.length), it = X.unpat(rng, kinds.flatMap((k) => step(M.UKLART.filter((x) => x[1] === k), v, per, 1, 'u' + k)).slice(0, n), (x) => x[1] === kinds[0]); X.readAloud('Les høyt', X.rows(it.map((x) => x[0]))); return X.sec('Lytt. Hva kan du spørre om? Sett ring rundt tegnet.', () => X.grid(it.map((x, i) => X.card(X.row(X.num(i) + X.pick(UK.slice(0, kinds.length).map(([k, s]) => tegn(k, s)), UKI[x[1]], { h: 50, minW: 70, pad: 4, gap: 10, calc: 'uklart:' + x[0] }), 16), H2, 64, 'padding:0 14px;')), 2, 7)); };
  if (level === 1) { h += run(4, ['igjen', 'betyr']); h += X.sec('Prøv spørsmålene i klassen. Fargelegg en ring hver gang du spør.', () => UK.slice(0, 2).map(([k, s]) => X.card(X.row(TEGN[k] + `<div style="width:330px">${X.small(s)}</div>` + Array.from({ length: 4 }, () => ring(34)).join(''), 12), W, 58, 'padding:0 14px;')).join(''), { gap: 7 }); h += X.sec('Når er det fint å spørre? Tegn.', () => X.draw('', 190), { grow: true }); } else if (level === 2) {
    h += run(6, ['igjen', 'betyr', 'hvem']); h += X.sec('Prøv spørsmålene i klassen. Fargelegg en ring hver gang du spør.', () => UK.map(([k, s]) => X.card(X.row(TEGN[k] + `<div style="width:330px">${X.small(s)}</div>` + Array.from({ length: 4 }, () => ring(34)).join(''), 12), W, 54, 'padding:0 14px;')).join(''), { gap: 7 });
    h += X.sec('Et ord du ikke visste hva betydde: tegn det.', () => X.draw('', 130), { grow: true });
  } else {
    h += run(6, ['igjen', 'betyr', 'hvem']);
    const OR = [['blund', 'en kort søvn'], ['gjerrig', 'vil ikke dele'], ['hi', 'stedet der bjørnen sover om vinteren'], ['trakt', 'et redskap til å helle med'], ['kvist', 'en liten grein']], w = X.nth(OR, v), w2 = X.nth(X.rot(OR, 2), v);
    X.readAloud('Forklar ordene når elevene har spurt', `${w[0]}: ${w[1]} · ${w2[0]}: ${w2[1]}`);
    h += X.sec('Lytt til to nye ord. Spør hva de betyr. Tegn det du fikk vite.', () => X.drawRow([w[0], w2[0]], 140));
    h += X.sec('Lek i par. En sier noe uklart, den andre spør. Bytt roller.', () => X.row(UK.map(([k, s]) => X.cream(X.row(TEGN[k] + ring(34) + ring(34), 14), third, 58, 'justify-content:center;')).join(''), 8));
    const e = X.nth(M.EGET, v); X.readAloud('Les høyt i den siste oppgaven', e[0]); X.note(`Spørsmål som hjelper i den siste oppgaven, er for eksempel: ${e[1]} La eleven finne spørsmålet selv.`);
    h += X.sec('Lytt til noe som er uklart. Lag ditt eget spørsmål. Tegn det du vil vite.', () => X.draw('', 80), { grow: true });
  }
  X.note('Flere spørsmål kan hjelpe. Er en elev uenig, be om en begrunnelse: Hva var det du ikke fikk med deg? Ros den som spør; å spørre er å følge med.');
  return h;
}

/* ================================================================ G2-668 */
function mening({ level, v }, rng) {
  let h = ''; const two = (n) => { const it = step(M.MENING, v, n, 3, 'me'), pos = X.positions(rng, n, 2); X.readAloud('Les høyt. Den ene sier hvorfor.', X.rows(it.map(([a, r, w], i) => `1: «${a}${pos[i] ? (/^og/.test(w) ? ', ' + w : ' ' + w) : ' ' + r}» 2: «${a}${pos[i] ? ' ' + r : (/^og/.test(w) ? ', ' + w : ' ' + w)}»`))); return X.sec('Lytt. Hvem sier hvorfor: 1 eller 2? Sett ring rundt tallet.', () => X.grid(it.map((x, i) => X.card(X.row(X.num(i) + eller(pos[i], { calc: 'grunn:' + x[0] + x[1] }), 24), n > 4 ? third : H2, 62, 'padding:0 18px;')), n > 4 ? 3 : 2, 8)); };
  const ansikt = (labels) => X.row(labels.map((s) => X.card(X.row(X.small(s, 150) + face(0) + face(1) + face(2), 10), H2, 60, 'padding:0 12px;justify-content:space-between;')).join(''), 10);
  if (level === 1) { h += two(4); h += X.sec('Hva synes du om boka klassen har lest? Fargelegg ett ansikt i hver rute.', () => ansikt(['Fortellingen var', 'Bildene var'])); h += X.sec('Hva likte du best? Tegn det, og si hvorfor.', () => X.draw('Jeg likte best …', 260), { grow: true }); } else if (level === 2) {
    h += two(6); h += X.sec('Hva synes du? Fargelegg ett ansikt i hver rute.', () => ansikt(['Fortellingen var', 'Slutten var']));
    h += X.sec('Tegn det du synes, og grunnen din. Fortell til en annen.', () => X.drawRow(['Jeg synes …', '… fordi …'], 220));
    h += X.sec('Hva syntes den andre? Fargelegg.', () => X.row([X.small('Vi synes det samme.') + ring(34), X.small('Vi synes ikke det samme.') + ring(34)].map((s) => X.cream(X.row(s, 14), H2, 54, 'justify-content:center;')).join(''), 10));
  } else {
    h += two(4); const own = X.nth(X.rot(M.MENING, 5), v)[0]; X.readAloud(`Les høyt i oppgave ${X.page().sec + 1}`, `«${own} …»`); X.note('I oppgave 2 finnes det ingen fasit: Alle grunner som handler om boka, passer.');
    h += X.sec('Lytt til en mening. Lag grunnen selv: … fordi … Fargelegg ringen når du har sagt den.', () => X.cream(X.row(X.small('Jeg sa en grunn.') + ring(34) + X.small('Jeg hørte en annen grunn.') + ring(34), 18), W, 54, 'justify-content:center;')); const EGN = ['morsom', 'spennende', 'trist', 'skummel', 'fin', 'kjedelig']; X.readAloud('Ordene i ruta', EGN.join(', '));
    h += X.sec('Velg ord som passer til boka. Fargelegg dem.', () => X.grid(X.rot(EGN, v).map((w) => X.cream(X.t(w, 20, { read: false }), third, 42, 'justify-content:center;')), 3, 7));
    h += X.sec('Tegn grunnen din. En voksen kan skrive det du sier.', () => X.draw('Jeg synes boka var … fordi …', 130) + X.lines(2, { h: 50 }), { gap: 6 });
    h += X.sec('Spør tre i klassen. Likte de boka? Fargelegg.', () => X.row([1, 2, 3].map(() => X.card(X.row([0, 1, 2].map((m) => face(m, 38)).join(''), 12), third, 54, 'justify-content:center;')).join(''), 8));
  }
  X.note('Synes bruker vi om noe vi selv har lest, sett eller smakt. Tror bruker vi om noe vi ikke vet. En mening er aldri feil, men den blir sterkere med en grunn. Begge svarene i oppgave 1 er lov å si; bare det ene har en grunn.');
  return h;
}

/* ================================================================ G1-736 */
function regler({ level, v }, rng) {
  const R = X.nth(M.REGLER, v); let h = X.sec('Lytt til regla. Si den sammen, og gjør bevegelser.', () => textCard(R.l, { t: R.t, fs: 22, sz: 0, read: false }));
  X.readAloud('Bevegelser, én for hver linje', R.gjor); X.readAloud('Rimordene i regla', R.par.map((p) => p.join(' – ')).join(', '));
  const RP = M.RIM.filter((p) => P[p[0]] && P[p[1]]), other = (p, k, n) => X.deal(RP.filter((x) => x !== p).flat(), n, v + k, 'o' + p[0]);
  if (level === 1) { const it = step(RP, v, 4, 2, 'r1'), pos = X.positions(rng, 4, 3); X.names(it.flat()); h += X.sec('Hva rimer på det første bildet? Sett ring rundt.', () => it.map((p, i) => rowCard(i, pc(p[0], 60) + D.arrow + ppick(rng, p[1], other(p, i, 2), pos[i], { sz: 56, gap: 20, calc: 'rim:' + p[0] }), 72, W, 'gap:34px')).join(''), { gap: 6 }); h += X.sec('Tegn noe fra regla.', () => X.draw('', 90), { grow: true }); } else if (level === 2) {
    const five = step(RP, v, 5, 2, 'r2'); let r = mix(rng, five.map((_, i) => i)); for (let q = 0; q < 40 && r.some((x, i) => x === i); q++) r = mix(rng, r); X.names(five.flat()); const w = (W - 32) / 5, box = (x) => X.card(pc(x, 70), w, 88, 'justify-content:center;');
    h += X.sec('Hvilke bilder rimer? Trekk strek mellom dem.', () => X.open(five.map((p) => p.join(' – ')).join(', '), X.col(X.row(five.map((p) => box(p[0])).join(''), 8) + '<div style="height:62px"></div>' + X.row(r.map((k) => box(five[k][1])).join(''), 8), 0), 'rimpar'));
    h += X.sec('Klapp takten i regla. Fargelegg en ring for hver gang dere sier den.', () => X.cream(Array.from({ length: 5 }, () => ring(34)).join(''), W, 54, 'justify-content:center;gap:26px;'));
    h += X.sec('Tegn det siste som skjer i regla.', () => X.draw('', 90), { grow: true });
  } else {
    const it = step(RP, v, 4, 3, 'r3'), rows = it.map((p, i) => { const o = other(p, i, 1)[0]; return { p, o, l: mix(rng, [p[0], p[1], o]) }; }); X.names(rows.flatMap((x) => x.l));
    h += X.sec('To av bildene rimer. Sett kryss på det som ikke passer.', () => X.grid(rows.map((x, i) => X.card(X.row(X.num(i) + X.pick(x.l.map((w) => ({ html: pc(w, 66), text: w })), x.l.indexOf(x.o), { h: 76, minW: 80, pad: 2, gap: 8, cls: 'no-pos', calc: 'urim:' + x.p.join('-') }), 10), H2, 92, 'padding:0 12px;')), 2, 7));
    h += X.sec('Lag en ny slutt på regla. Finn to ord som rimer, og tegn dem.', () => X.drawRow(['', ''], 116));
    h += X.sec('Skriv rimordene dine.', () => X.row(X.lines(1, { w: H2, h: 56 }) + X.lines(1, { w: H2, h: 56 }), 10));
  }
  X.note('Regla er skrevet til dette arket. Lær den utenat over noen dager: Si én linje, la barna si den etter deg. På oppgavene teller det dere hører, ikke hvordan ordet skrives.');
  return h;
}

/* ================================================================ G1-733 */
const FUE = [['lukket', 'før'], ['open', 'under'], ['ferdig', 'etter']];
function boksamtale({ level, v }, rng) {
  let h = forklar(level === 1 ? [FUE[0], FUE[2]].map(([k, s]) => [k, s + ' lesingen']) : FUE.map(([k, s]) => [k, s + ' lesingen']));
  const run = (kinds, per) => { const it = X.unpat(rng, kinds.flatMap((k) => step(M.BOKSPM.filter((x) => x[1] === k), v, per, 1, 'q' + k)), (x) => x[1] === kinds[0]), O = kinds.map((k) => FUE['fue'.indexOf(k)]); X.readAloud('Les spørsmålene', X.rows(it.map((x) => x[0]))); return X.sec('Lytt til spørsmålet. Når passer det å spørre? Sett ring rundt boka.', () => X.grid(it.map((x, i) => X.card(X.row(X.num(i) + X.pick(O.map(([k, s]) => tegn(k, s + ' lesingen')), kinds.indexOf(x[1]), { h: 50, minW: 66, pad: 4, gap: 10, calc: 'naar:' + x[0] }), 16), H2, 64, 'padding:0 14px;')), 2, 7)); };
  if (level === 1) { h += run(['f', 'e'], 2); h += X.sec('Se på forsiden. Hva tror du boka handler om? Tegn.', () => X.draw('Jeg tror …', 160)); h += X.sec('Hva la du merke til i boka? Tegn.', () => X.draw('Jeg la merke til …', 160), { grow: true }); } else if (level === 2) { h += run(['f', 'u', 'e'], 2); h += X.sec('Tegn i alle tre rutene mens dere leser boka.', () => X.drawRow(['Før: jeg tror …', 'Under: jeg lurer på …', 'Etter: jeg likte …'], 220)); h += X.sec('Ble det slik du trodde? Fargelegg.', () => X.row(['ja', 'litt', 'nei'].map((s) => X.cream(X.row(X.t(s, 21, { read: false }) + ring(34), 16), third, 54, 'justify-content:center;')).join(''), 8)); } else {
    h += X.sec('Lag et spørsmål du kan stille før du leser. Si det til en annen.', () => X.cream(X.row(TEGN.lukket + X.small('Jeg spurte.') + ring(34) + X.small('Jeg fikk høre et spørsmål.') + ring(34), 18), W, 60, 'justify-content:center;')); h += run(['u', 'e'], 2); h += X.sec('Lag ett spørsmål før, ett under og ett etter lesingen. Tegn eller skriv.', () => FUE.map(([k, s]) => X.card(X.row(TEGN[k] + `<div style="width:106px">${X.small(s + ' lesingen')}</div>` + X.lines(1, { w: W - 204, h: 54 }), 12), W, 66, 'padding:0 12px;')).join(''), { gap: 6 }); h += X.sec('Hva lurer du fortsatt på? Tegn det.', () => X.draw('', 120), { grow: true });
  }
  X.note('Velg en bok som er ny for klassen, og stopp ett eller to steder. Åpne spørsmål gir de beste samtalene: Hva tror du? Hva la du merke til? Hva lurer du på?');
  return h;
}

/* ================================================================ G1-734 */
function figurer({ level, v }, rng) {
  const F = X.nth(M.FIGUR, v), tur = Math.floor((v - 1) / 3); let h = ''; X.readAloud(F.t, F.s); X.names(F.dyr.concat(level === 1 ? [] : F.ikke));
  const hvem = (l, sz, rh) => { const pos = X.positions(rng, l.length, 3); return l.map((x, i) => rowCard(i, `<div style="width:300px">${X.t(x[0], 18, { read: false, style: 'white-space:normal' })}</div>` + ppick(rng, x[1], F.dyr.filter((d) => d !== x[1]), pos[i], { sz, gap: 12, calc: 'hvem:' + x[0] }), rh)).join(''); };
  h += X.title(F.t, false);
  if (level === 1) { h += X.sec('Lytt til fortellingen. Hvem er det? Sett ring rundt bildet.', () => hvem(X.rot(F.hvem, tur * 3).slice(0, 4), 58, 76), { gap: 6 }); h += X.sec('Hvem liker du best? Tegn.', () => X.draw('', 200), { grow: true }); } else if (level === 2) {
    h += X.sec('Hvem er med i fortellingen? Sett ring rundt tre bilder.', () => X.multi(X.unpat(rng, F.dyr.concat(F.ikke), (d) => F.dyr.includes(d)).map((d) => ({ html: pc(d, 74), text: d, right: F.dyr.includes(d) })), { h: 88, minW: 110, pad: 2, calc: 'med:' + F.t, style: `width:${W}px` }));
    h += X.sec('Hvem er det? Sett ring rundt bildet.', () => hvem(X.rot(F.hvem, 2 + tur * 2).slice(0, 4), 54, 70), { gap: 6 });
    h += X.sec('Hvordan ser figuren ut i hodet ditt? Tegn den du liker best.', () => X.draw('', 130), { grow: true });
  } else {
    const l = F.sier;
    h += X.sec('Hvem sier dette? Sett ring rundt bildet.', () => hvem(l, 48, 60), { gap: 6 });
    h += X.sec('Hvem passer ordet til? Sett ring rundt bildet.', () => hvem(X.rot(F.ord, tur).slice(0, 3), 48, 60), { gap: 6 });
    h += X.sec('Hva skjer dagen etter? Tegn det, og skriv hvem som er med.', () => X.draw('', 104) + X.lines(1, { h: 50 }), { gap: 6 });
  }
  X.note('Les fortellingen to ganger. Første gang bare lytter barna; andre gang ser de på bildene. Barna leser ikke spørsmålene selv: les dem høyt.');
  return h;
}

/* ================================================================ G1-735 */
function eventyr({ level, v }, rng) {
  const E = X.nth(M.EVENTYR, v), tur = Math.floor((v - 1) / 3); let h = X.title(E.t, false); X.readAloud(`${E.t} (${E.kilde})`, E.s); X.names(E.rekke);
  const spm = (l) => { const pos = X.positions(rng, l.length, 3); return X.sec('Hvem eller hva er det? Sett ring rundt bildet.', () => l.map((x, i) => rowCard(i, `<div style="width:300px">${X.t(x[0], 18, { read: false })}</div>` + ppick(rng, x[1], x[2], pos[i], { sz: 56, gap: 12, calc: 'evspm:' + x[0] }), 72)).join(''), { gap: 6 }); };
  if (level === 1) { const three = E.rekke.length > 4 ? [E.rekke[0], E.rekke[2], E.rekke[4]] : [E.rekke[0], E.rekke[1], E.rekke[3]]; h += X.sec('Lytt til eventyret. Hvem kommer først, så og til slutt? Skriv 1, 2 og 3.', () => ordne(rng, three, { sz: 120, calc: 'ev' })); h += spm(X.rot(E.spm, tur * 2).slice(0, 2)); h += X.sec('Tegn slutten. Fortell den til en annen.', () => X.draw('', 160), { grow: true }); } else if (level === 2) { h += X.sec('Lytt til eventyret. Skriv rekkefølgen med tall.', () => ordne(rng, E.rekke, { sz: E.rekke.length > 4 ? 96 : 110, calc: 'ev' })); h += X.sec('Fortell eventyret med tegninger.', () => X.drawRow(['først', 'så', 'til slutt'], 270)); h += X.sec('Fortell til en annen. Fargelegg ringene.', () => sjekk(['jeg fortalte starten', 'jeg fortalte midten', 'jeg fortalte slutten'], 50)); } else {
    const l = X.rot(X.deal(E.ja, 99, 1, 'ja'), tur * 2).slice(0, 5); X.readAloud('Les høyt. Stemmer det?', X.rows(l.map((x) => x[0])));
    h += X.sec('Skriv rekkefølgen med tall.', () => ordne(rng, E.rekke, { sz: 84, calc: 'ev' }));
    h += X.sec('Lytt til setningen. Stemmer det? Sett ring rundt haken eller krysset.', () => X.grid(l.map((x, i) => X.card(X.row(X.num(i) + jaNei(x[1], { calc: 'stemmer:' + x[0] }), 16), third, 54, 'padding:0 16px;')), 3, 7));
    h += X.sec('Lag en ny slutt på eventyret. Tegn, og skriv et ord eller en setning.', () => X.draw('', 150) + X.lines(1, { h: 52 }), { gap: 6 });
  }
  X.note('Eventyret er fortalt på nytt til dette arket. Fortell det gjerne med egne ord og stemmer, og la barna si replikkene som gjentas.');
  return h;
}

/* ================================================================ G1-966 */
const MED = { bildebok: { html: (s) => TEGN.open.replace('width="40" height="40"', `width="${s}" height="${s}"`), n: 'bildebok' }, lydbok: { html: (s) => rit(`<path d="M7 24 V20 A13 13 0 0 1 33 20 V24" ${line}/><rect x="4" y="22" width="7" height="12" rx="3" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2.4"/><rect x="29" y="22" width="7" height="12" rx="3" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2.4"/>`, s, s), n: 'lydbok' }, film: { html: (s) => rit(`<rect x="4" y="8" width="32" height="22" rx="2" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2.4"/><path d="M17 14 L25 19 L17 24 Z" fill="${T.coral}"/><path d="M14 35 H26" ${line}/>`, s, s), n: 'film' }, tegneserie: { html: (s) => TEGN.serie.replace('width="40" height="40"', `width="${s}" height="${s}"`), n: 'tegneserie' } };
function lesehistorie({ level, v }, rng) {
  const K = Object.keys(MED); let h = X.row(K.map((k) => X.cream(X.row(MED[k].html(36) + X.small(MED[k].n), 10), (W - 24) / 4, 56, 'justify-content:center;')).join(''), 8);
  const gaate = (n, m) => { const it = X.unpat(rng, step(K, v, 4, 1, 'k').flatMap((k, i) => step(M.LESEMATE.filter((x) => x[1] === k), v + i, n > 4 ? 2 : 1, 1, 'g')).slice(0, n), (x) => x[1] === 'film'), pos = X.positions(rng, n, m); X.readAloud('Les gåtene', X.rows(it.map((x) => x[0]))); const o4 = K; return X.sec('Lytt til gåten. Hva er det? Sett ring rundt tegnet.', () => X.grid(it.map((x, i) => { const q = m === 4 ? { opts: o4, right: o4.indexOf(x[1]) } : X.place(rng, x[1], X.deal(K.filter((k) => k !== x[1]), m - 1, v + i, 'w' + x[0]), pos[i]); return X.card(X.row(X.num(i) + X.pick(q.opts.map((k) => ({ html: MED[k].html(36), text: MED[k].n })), q.right, { h: 48, minW: 58, pad: 3, gap: 7, cls: 'no-pos', calc: 'medium:' + x[0] }), 12), H2, 62, 'padding:0 12px;'); }), 2, 7)); };
  if (level === 1) { h += gaate(4, 3); h += X.sec('Hvordan liker du best å møte en fortelling? Tegn deg selv.', () => X.draw('', 180), { grow: true }); h += X.sec('Tegn en fortelling du husker godt.', () => X.draw('', 160), { grow: true }); } else if (level === 2) { h += gaate(6, 4); h += X.sec('Lesehistorien min: tegn tre fortellinger du har møtt.', () => X.drawRow(['da jeg var liten', 'i barnehagen eller hjemme', 'på skolen'], 210)); h += X.sec('Hvordan møtte du dem? Fargelegg.', () => X.row(K.map((k) => X.card(X.row(MED[k].html(34) + ring(34), 14), (W - 24) / 4, 54, 'justify-content:center;')).join(''), 8)); } else {
    h += X.sec('Spør seks i klassen: Hva liker du best? Sett en strek for hvert svar.', () => K.map((k) => X.card(X.row(MED[k].html(38) + `<div style="width:120px">${X.small(MED[k].n)}</div><div data-dk-box data-lc-open="1" style="flex:1;height:34px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box"></div>`, 12, 'width:100%'), W, 46, 'padding:0 14px;')).join(''), { gap: 6 });
    h += gaate(4, 4); h += X.sec('Tegn den samme fortellingen som bok og som film.', () => X.drawRow(['i boka', 'i filmen'], 116)); h += X.sec('Skriv tittelen på en bok du husker.', () => X.lines(1, { h: 54 }));
  }
  X.note('Å lytte til en lydbok og å se en film er også å møte fortellinger. Alle lesehistorier er like gode. En elev som ikke blir lest for hjemme, kan tegne en fortelling fra skolen.');
  return h;
}

/* ================================================================ G1-886 */
function minner({ level, v }, rng) {
  const R = X.nth(M.MINNER, v), tur = Math.floor((v - 1) / 3); let h = X.title(R.t, false); X.readAloud(R.t, R.s); X.names(R.q.flatMap((q) => [q[1], ...q[2]]));
  const pos = X.positions(rng, 2, 3); X.readAloud('Spørsmålene', X.rows(R.q.map((x) => x[0])));
  h += X.sec('Lytt til fortellingen. Sett ring rundt bildet som svarer.', () => X.row(R.q.map((x, i) => X.card(X.row(X.num(i) + ppick(rng, x[1], x[2], pos[i], { sz: 62, gap: 8, minW: 78, calc: 'svar:' + x[0] }), 12), H2, 88, 'padding:0 12px;')).join(''), 10));
  if (level === 1) { h += X.sec('Tegn noe som skjer i fortellingen.', () => X.draw('I fortellingen', 170)); h += X.sec('Hva har du opplevd som ligner? Tegn.', () => X.draw('Det minner meg om da jeg …', 200), { grow: true }); } else {
    const l = X.unpat(rng, step(R.komm.filter((x) => x[1]), 1 + tur, 2, 1, 'c').concat(step(R.komm.filter((x) => !x[1]), 1 + tur, 2, 1, 'd')), (x) => x[1]); X.readAloud('Det barna sier', X.rows(l.map((x) => `«${x[0]}»`)));
    h += X.sec('Lytt. Handler det barnet sier, om noe som ligner på fortellingen?', () => X.row(l.map((x, i) => X.card(X.row(X.num(i) + jaNei(x[1], { calc: 'ligner:' + x[0], minW: 44, gap: 8 }), 10), (W - 24) / 4, 56, 'justify-content:center;')).join(''), 8));
    if (level === 2) { h += X.sec('Tegn fortellingen, og tegn det du har opplevd.', () => X.drawRow(['I fortellingen', 'Det minner meg om da jeg …'], 260)); h += X.sec('Hvordan hadde du det da? Fargelegg.', () => X.row([0, 1, 2].map((m) => X.cream(face(m, 42), third, 56, 'justify-content:center;')).join(''), 8)); } else { h += X.sec('Tegn det du har opplevd.', () => X.draw('Det minner meg om da jeg …', 150), { grow: true }); h += X.sec('Skriv om det. Bruk ordene du kan.', () => X.lines(3, { h: 52 }), { gap: 5 }); }
  }
  X.note(`Det kan minne om mye: ${R.tips}. En erfaring kan være liten. Har en elev ikke noe å fortelle, kan den si: Jeg har aldri opplevd det, men jeg har sett det.`);
  return h;
}

const PAGES = {
  'G1-732': { hj: 1, fn: lyttevent, mode: 'lyttevent', short: 'lytte, vente på tur og bygge videre', stage: 2, aim: 'Eleven lytter til andre, venter på tur og sier noe som bygger videre på det en annen sa.', hint: 'Snakk i grupper på tre. Den som snakker, holder en liten stein og gir den videre.' },
  'G1-737': { hj: 1, fn: visogfortell, mode: 'visogfortell', short: 'vis og fortell', stage: 2, aim: 'Eleven planlegger og forteller hva noe er, hvor det er fra, og hvorfor det ble valgt.', hint: 'Vis kortet ditt først: Fortell om én ting, og pek på tegnene mens du snakker.' },
  'G1-738': { hj: 1, fn: gjorsom, mode: 'gjorsom', short: 'gjør som jeg sier', stage: 2, aim: 'Eleven lytter til en beskjed med to ledd og gjør det i riktig rekkefølge.', hint: 'Blir to ledd for mye, gi ett ledd først, og legg til det andre når det går lett.' },
  'G1-680': { hj: 1, fn: spraak, mode: 'spraak', short: 'språkene mine', stage: 2, sensitive: true, aim: 'Eleven oppdager hvilke språk den møter, og viser dem i et språkportrett.', hint: 'Lag et portrett av deg selv først, og fortell om fargene du valgte.' },
  'G1-795': { hj: 1, fn: uklart, mode: 'uklart', short: 'spør når noe er uklart', stage: 2, aim: 'Eleven merker at noe er uklart, og velger et spørsmål som hjelper.', hint: ['Heng spørsmålene på veggen, og bruk dem selv når en elev sier noe du ikke forstår.', 'Heng de tre spørsmålene på veggen, og bruk dem selv når en elev sier noe du ikke forstår.', 'Heng de tre spørsmålene på veggen, og bruk dem selv når en elev sier noe du ikke forstår.'] },
  'G2-668': { hj: 1, fn: mening, mode: 'mening', short: 'jeg synes … fordi …', stage: 2, aim: 'Eleven sier hva den synes om en bok, og gir en grunn med fordi.', hint: 'Gjenta det eleven sier, og spør: Hvorfor synes du det? Ett ord er en god begynnelse.' },
  'G1-736': { hj: 2, fn: regler, mode: 'regler', short: 'regler og rim', stage: 5, aim: 'Eleven sier en regle utenat og hører hvilke ord som rimer.', hint: 'Si regla med hviskestemme, bjørnestemme og musestemme.' },
  'G1-733': { hj: 3, fn: boksamtale, mode: 'boksamtale', short: 'før, under og etter lesingen', stage: 9, aim: 'Eleven snakker om en bok før, under og etter lesingen.', hint: 'Skriv ned det barna tror på tavla, og kom tilbake til det når boka er ferdig.' },
  'G1-734': { hj: 3, fn: figurer, mode: 'figurer', short: 'personene i fortellingen', stage: 9, aim: 'Eleven kjenner igjen personene i en fortelling og sier hvordan de er.', hint: 'Spør alltid videre: Hvor hørte du det i fortellingen?' },
  'G1-735': { hj: 3, fn: eventyr, mode: 'eventyr', short: 'lytt og fortell igjen', stage: 9, aim: 'Eleven lytter til et eventyr og forteller det igjen i riktig rekkefølge.', hint: 'La barna spille eventyret med figurer av papir før de forteller det med ord.' },
  'G1-966': { hj: 3, fn: lesehistorie, mode: 'lesehistorie', short: 'lesehistorien min', stage: 9, aim: 'Eleven forteller hvordan den har møtt fortellinger: i bildebok, lydbok, tegneserie og film.', hint: 'Legg fram en bildebok og en tegneserie, og spill ett minutt av en lydbok før dere begynner.' },
  'G1-886': { hj: 3, fn: minner, mode: 'minner', short: 'det minner meg om …', stage: 9, aim: 'Eleven kobler en fortelling til noe den har opplevd selv.', hint: 'Fortell først om noe du selv husket da du leste, og vis hvor i fortellingen det var.' },
};
module.exports = { PAGES, build: D.builder(PAGES), M };
