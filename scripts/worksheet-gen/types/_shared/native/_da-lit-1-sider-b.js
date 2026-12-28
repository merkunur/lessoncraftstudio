/**
 * _da-lit-1-sider-b.js: Danish 1. klasse pages on talking, listening and books (Batch da-lit-1, Daily Teaching System, 2026-12-28).
 * The first six lessons stand in September, when the class has eight letters: the child answers with pictures and signs, and the
 * teacher reads everything aloud from the teacher page. All texts: data/literacy/da-lit-1-muntlig.js. The signs are the ones of
 * the accepted Norwegian and Finnish pages (_fi-lit-1-merkit.js).
 */
'use strict';
const D = require('./_da-lit-1-deler.js'), Z = require('./_fi-lit-1-merkit.js');
const { X, P, W, T, H2, pc, rowCard, svgBox, ppick, textCard, ring, jaNej, face, mix, sjekk, ordne } = D;
const M = require('../../../data/literacy/da-lit-1-muntlig.js');
const A = require('../lit-de-1-art.js');
P.strand = P.strand || { p: 'art:nordisk-strand', g: '', n: 99 }; P.slot = P.slot || { p: 'art:burg', g: '', n: 99 }; P['nøgle'] = P['nøgle'] || { p: 'around the house/key', g: '', n: 99 };
const G = Z.TEGN, TEGN = { oere: G.korva, vent: G.kasi, byg: G.palikat, spoerg: G.kysy, plus: G.lisaa, andet: G.muu, igen: G.uudelleen, ordbog: G.sana, hvem: G.kuka, lukket: G.kiinni, aaben: G.auki, laest: G.luettu, ting: G.esine, sted: G.paikka, hvorfor: G.miksi };
/** 1 or 2: the teacher says two things, the child circles the number */
const eller = (right, o = {}) => X.pick([{ html: '1', text: '1' }, { html: '2', text: '2' }], right, { fs: 24, h: 44, minW: 62, gap: 14, ...o });
const third = (W - 16) / 3, step = X.vuoro;
const tegn = (k, text) => ({ html: TEGN[k], text });
const box = (w, h, lab = '') => `<div data-lc-open="1" style="display:flex">${X.K.drawBox(w, h, lab)}</div>`;
/** the signs of the page with their words, so that the class learns them together */
const forklar = (list) => { const w = Math.floor((W - 8 * (list.length - 1)) / list.length); return X.row(list.map(([k, s]) => X.cream(X.row(TEGN[k] + X.small(s, w - 74), 10), w, 58, 'padding:0 12px;')).join(''), 8); };
const oev = (list, n, h = 58) => list.map(([k, s]) => X.card(X.row(TEGN[k] + `<div style="width:330px">${X.small(s)}</div>` + Array.from({ length: n }, () => ring(34)).join(''), 12), W, h, 'padding:0 14px;')).join('');
/** the teacher says 1 and 2; one of them is right */
const toSvar = (rng, it, right, wrong, title, calc, lead = (x) => x[0]) => { const n = it.length, pos = X.positions(rng, n, 2); X.readAloud('Læs højt', X.rows(it.map((x, i) => `${lead(x) ? lead(x) + ' ' : ''}1: »${pos[i] ? wrong(x) : right(x)}« 2: »${pos[i] ? right(x) : wrong(x)}«`))); return X.sec(title, () => X.grid(it.map((x, i) => X.card(X.row(X.num(i) + eller(pos[i], { calc: calc + ':' + right(x), keyText: `${pos[i] + 1}` }), 24), n > 4 ? third : H2, 62, 'padding:0 18px;')), n > 4 ? 3 : 2, 8)); };
/** the teacher reads; the child circles one of the signs */
const merke = (it, opts, idx, title, calc, h = 64) => X.sec(title, () => X.grid(it.map((x, i) => X.card(X.row(X.num(i) + X.pick(opts.map(([k, s]) => tegn(k, s)), idx(x), { h: 50, minW: 66, pad: 4, gap: 10, calc: calc + ':' + x[0] }), 16), H2, h, 'padding:0 14px;')), 2, 7));

/* ================================================================ G1-732 */
const KORT = [['oere', 'Jeg lyttede.'], ['vent', 'Jeg ventede på min tur.'], ['byg', 'Jeg byggede videre på det, du sagde.']];
function lytvent({ level, v }, rng) {
  let h = ''; const two = (n) => toSvar(rng, step(M.BYGG, n, v, 'by' + n), (x) => x[1], (x) => x[2], 'Lyt. Hvilket svar bygger videre: 1 eller 2? Sæt ring om tallet.', 'bygg');
  if (level === 1) { h += two(4); h += X.sec('Tal sammen. Farv en ring, hver gang det lykkes for dig.', () => oev(KORT, 4), { gap: 7 }); h += X.sec('Hvad talte I om? Tegn det.', () => X.draw('', 200), { grow: true }); } else if (level === 2) {
    h += two(6); h += X.sec('Tal sammen. Farv en ring, hver gang det lykkes for dig.', () => oev(KORT, 5), { gap: 7 });
    h += X.sec('Hvad sagde en anden? Hvad lagde du til? Tegn begge dele.', () => X.drawRow(['Det, du sagde', 'Det, jeg lagde til'], 200));
  } else {
    h += forklar([['spoerg', 'spørger om mere'], ['plus', 'lægger noget til'], ['andet', 'taler om noget andet']]);
    const Q = M.BYGG.filter((x) => x[1].includes('?')), R = M.BYGG.filter((x) => !x[1].includes('?')), q = step(Q, 1 + (v % 2), v, 'q3'), r = step(R, 2, v, 'r3'), o = step(M.BYGG.filter((x) => !q.includes(x) && !r.includes(x)), 4 - q.length, v, 'o3'), it = X.unpat(rng, q.map((x) => [x[0], x[1], 0]).concat(r.map((x) => [x[0], x[1], 1]), o.map((x) => [x[0], x[2], 2])), (x) => x[2] === 1);
    X.readAloud('Læs højt', X.rows(it.map((x) => `${x[0]} En anden svarer: »${x[1]}«`)));
    h += merke(it, [['spoerg', 'spørger om mere'], ['plus', 'lægger noget til'], ['andet', 'taler om noget andet']], (x) => x[2], 'Lyt. Hvad gør den, der svarer? Sæt ring om tegnet.', 'svartype');
    h += X.sec('Tal sammen i en lille gruppe. Sæt en streg for hver gang.', () => X.row([['spoerg', 'jeg spurgte'], ['plus', 'jeg lagde til'], ['vent', 'jeg ventede']].map(([k, s]) => X.card(X.col(X.row(TEGN[k] + X.small(s), 8) + box(third - 26, 88), 6), third, 150, 'justify-content:center;')).join(''), 8));
    const left = X.nth(M.BYGG.filter((x) => !it.some((y) => y[0] === x[0])), v); X.readAloud(`Læs højt i opgave ${X.page().sec + 1}`, left[0]); X.note('Den sidste opgave har ikke noget facit: Svaret er godt, når det spørger om det, barnet sagde, eller lægger noget til om det samme.');
    h += X.sec('Lyt til en sætning mere. Sig dit eget svar, og tegn det.', () => X.draw('', 110), { grow: true });
  }
  X.note('At bygge videre er at spørge om det, den anden sagde, eller at lægge noget til om det samme. Giv alle tid til at tænke. Den, der ikke har lyst til at sige noget højt, kan sige det til én.');
  return h;
}

/* ================================================================ G1-737 */
const STED = { skov: 'skov', strand: 'strand', hus: 'hus' }, STEDNAVN = { skov: 'skoven', strand: 'stranden', hus: 'hjemme' };
const PLAN = [['ting', 'Hvad er det?'], ['sted', 'Hvor er det fra?'], ['hvorfor', 'Hvorfor valgte jeg det?']];
function visogfortael({ level, v }, rng) {
  let h = '';
  const lyt = (n) => { const it = step(M.VIS, n, v, 'vis' + level); X.readAloud('Læs højt', X.rows(it.map((k) => `${k[0]} siger: »${k[1]}«`))); const p1 = X.positions(rng, n, 3), p2 = X.positions(rng, n, 3); X.names([...new Set(it.flatMap((k) => [k[2], ...k[3]]))]); return X.sec('Lyt. Hvad viser barnet, og hvor er det fra? Sæt ring om to billeder.', () => it.map((k, i) => rowCard(i, ppick(rng, k[2], k[3], p1[i], { sz: 64, calc: 'hvad:' + k[0], gap: 8 }) + `<span data-dk-box style="width:2px;height:64px;background:${T.grid}"></span>` + ppick(rng, STED[k[4]], Object.keys(STED).filter((x) => x !== k[4]), p2[i], { name: STEDNAVN, sz: 64, calc: 'hvorfra:' + k[0], gap: 8 }), 90, W, 'justify-content:space-between')).join(''), { gap: 7 }); };
  if (level === 1) { h += lyt(2); h += X.sec('Hvad vil du vise? Tegn det.', () => X.draw('', 220), { grow: true }); h += X.sec('Fortæl det til klassen. Farv en ring for hver ting, du har sagt.', () => X.row(PLAN.map(([k, s]) => X.cream(X.row(TEGN[k] + X.small(s, 100) + ring(34), 8), third, 74, 'padding:0 10px;justify-content:space-between;')).join(''), 8)); } else if (level === 2) {
    h += lyt(2); h += X.sec('Lav din plan. Tegn i hver rude.', () => X.row(PLAN.map(([k, s]) => X.card(X.col(X.row(TEGN[k] + X.small(s, 130), 8) + box(third - 26, 190), 8), third, 254, 'justify-content:center;')).join(''), 8));
    h += X.sec('Fortæl det til en anden. Hvad spurgte den anden om? Tegn det.', () => X.draw('', 90), { grow: true });
  } else {
    h += forklar([['ting', 'hvad det er'], ['sted', 'hvor det er fra'], ['hvorfor', 'hvorfor jeg valgte det']]);
    const K = ['hvad', 'hvorfra', 'hvorfor'], twice = K[v % 3], it = K.flatMap((k) => step(M.MANGLER.filter((x) => x[1] === k), k === twice ? 2 : 1, v, 'm' + k)), q = X.unpat(rng, it, (x) => x[1] === twice); X.readAloud('Læs højt', X.rows(q.map((x) => `»${x[0]}«`)));
    h += merke(q, [['ting', 'hvad det er'], ['sted', 'hvor det er fra'], ['hvorfor', 'hvorfor barnet valgte det']], (x) => K.indexOf(x[1]), 'Lyt. Hvad har barnet glemt at fortælle? Sæt ring om tegnet.', 'glemt');
    h += X.sec('Lav din egen plan. Tegn, og skriv de bogstaver, du kan.', () => X.row(PLAN.map(([k, s]) => X.card(X.col(X.row(TEGN[k] + X.small(s, 130), 8) + box(third - 26, 130) + X.lines(1, { w: third - 26, h: 46 }), 6), third, 246, 'justify-content:center;')).join(''), 8));
    h += X.sec('Fortæl uden planen. Farv ringen, når det er gjort.', () => sjekk(['jeg så på dem, der lyttede', 'jeg talte højt nok', 'jeg svarede på et spørgsmål'], 50));
  }
  X.note('En sten, et blad eller en tegning er lige så god at vise som et stykke legetøj. Hav en kurv med ting fra skolegården, så alle har noget at vise. Ingen behøver at fortælle om sit hjem.');
  return h;
}

/* ================================================================ G1-738 */
const RING = (a, b) => [`Sæt ring om ${a}. Sæt så streg under ${b}.`, `ring om ${a}, streg under ${b}`], ALLB = Object.keys(M.BEST).filter((w) => P[w]);
function goersom({ level, v }, rng) {
  let h = ''; const say = [], best = (w) => M.BEST[w];
  const rowsOf = (n, f, sz, lh) => Array.from({ length: n }, (_, i) => { const r = f(i); say.push(r.say); return rowCard(i, X.open(r.key, X.row(r.p.map((w) => pc(w, sz)).join(''), 0, 'width:580px;justify-content:space-between'), 'goer:' + r.key), lh); }).join('');
  const four = (i, salt, k = 4) => { const l = X.rot(X.deal(ALLB, 99, 1, salt), (v - 1) * 24); return l.slice(i * k, i * k + k); };
  if (level === 1) h += X.sec('Lyt til hele beskeden. Så gør du det.', () => rowsOf(6, (i) => { const p = four(i, 'g1'), a = (v + i) % 4, b = (a + 1 + ((v + i) % 3)) % 4, q = RING(best(p[a]), best(p[b])); return { p, say: q[0], key: q[1] }; }, 68, 92), { gap: 7 });
  else if (level === 2) h += X.sec('Lyt til hele beskeden. Gør det i den rigtige rækkefølge.', () => rowsOf(6, (i) => { const p = four(i, 'g2'), k = (v + i) % 3, a = (v + i * 2) % 4, b = (a + 1 + ((v + i) % 3)) % 4; if (k === 0) return { p, say: 'Sæt kryds på det første billede. Sæt så ring om det sidste billede.', key: `kryds på ${best(p[0])}, ring om ${best(p[3])}` }; if (k === 1) return { p, say: `Sæt først kryds på ${best(p[a])}. Tegn så en lille bold ved siden af ${best(p[b])}.`, key: `kryds på ${best(p[a])}, bold ved siden af ${best(p[b])}` }; return { p, say: `Før du sætter ring om ${best(p[a])}, skal du sætte streg under ${best(p[b])}.`, key: `først streg under ${best(p[b])}, så ring om ${best(p[a])}` }; }, 68, 92), { gap: 7 });
  else {
    const spm = { dyr: 'alle dyrene', 'tøj': 'alt det, du kan have på', mad: 'alt det, du kan spise', hjul: 'alt det, der har hjul' }, GR = Object.keys(M.GRUPPE);
    h += X.sec('Lyt godt efter. Nogle gange er der mere end ét billede.', () => rowsOf(5, (i) => {
      const g = GR[(v + i) % 4], n = 2 + ((v + i) % 2), yes = X.deal(M.GRUPPE[g], n, v + i, 'y' + g, 2), no = X.deal(GR.filter((x) => x !== g && !(g === 'mad' && x === 'dyr')).flatMap((x) => M.GRUPPE[x]), 5 - n, v * 2 + i, 'n' + g, 3), p = X.unpat(rng, yes.concat(no), (w) => yes.includes(w)), side = (v + i) % 2, e = side ? p[4] : p[0];
      return { p, say: `Sæt ring om ${spm[g]}. Sæt så kryds på billedet længst til ${side ? 'højre' : 'venstre'}.`, key: `ring om ${p.filter((w) => yes.includes(w)).map(best).join(', ')}; kryds på ${best(e)}` };
    }, 66, 88), { gap: 7 });
    h += X.sec('Giv en anden en besked med to ting. Tegn det, der skete.', () => X.draw('', 110), { grow: true });
    X.note('Vis, hvad der er venstre og højre, før I begynder, for eksempel med et armbånd på højre hånd.');
  }
  X.readAloud('Giv hver besked én gang, roligt og i ét stykke', X.rows(say));
  X.note('Børnene begynder først, når hele beskeden er sagt. Gentag den én gang, hvis nogen har brug for det. Leg det først med kroppen: Rør ved næsen, og sæt dig så ned.');
  return h;
}

/* ================================================================ G1-680 (SENSITIVE) */
function sprog({ level, v }, rng) {
  void rng; let h = ''; const body = (bh) => svgBox(A.bodyOutline(Math.round(bh * 0.68), bh), Math.round(bh * 0.68), bh, ' data-lc-open="1" data-no-portrett="1"');
  const farver = (n, lw, lh) => X.col(Array.from({ length: n }, () => X.row(`<span data-dk-box data-lc-open="1" style="display:block;width:${lh - 8}px;height:${lh - 8}px;border:2px solid ${T.ink};border-radius:8px;box-sizing:border-box;background:#FFFFFF"></span>` + X.lines(1, { w: lw, h: lh }), 12)).join(''), 16);
  const hilsen = (n) => X.sec('Lyt, og sig hilsenerne bagefter. Farv dem, du kendte i forvejen.', () => { const l = [M.HILSEN[0], M.HILSEN[1]].concat(step(M.HILSEN.slice(2), n - 2, v, 'hi')); X.readAloud('Hilsenerne', l.map((g) => `${g[0]}: ${g[1]}`).join(' · ')); const si = l.filter((g) => M.SIES[g[0]]); if (si.length) X.note(`Sådan siges de: ${si.map((g) => `${g[0]} ${M.SIES[g[0]]}`).join('; ')}. Lad gerne en elev, der kan sproget, vise det, hvis eleven har lyst.`); X.note('Hej siger man på både dansk og svensk.'); return X.grid(l.map((g) => X.cream(X.t(g[0], 22, { read: false }), (W - 24) / 4, 48, 'justify-content:center;')), 4, 8); });
  const tael = (n) => { const l = step(M.SNAKKER, n, v, 'sn'); X.readAloud('Læs højt. Hvor mange sprog bruger barnet?', X.rows(l.map((k) => k[1]))); return X.sec('Lyt. Sæt en streg for hvert sprog. Hvor mange er der? Skriv tallet.', () => X.row(l.map((k, i) => X.card(X.row(X.num(i) + X.col(X.t(k[0], 20, { read: false }) + `<div data-dk-box data-lc-open="1" style="width:${n > 2 ? 86 : 180}px;height:44px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box"></div>`, 6) + X.ans(k[2], { keyText: `${k[2]} (${k[3]})`, calc: 'sprog:' + k[0] }), 12), (W - 10 * (n - 1)) / n, 104, 'padding:0 12px;justify-content:space-between;')).join(''), 10)); };
  if (level === 1) { h += hilsen(8); h += X.sec('Vælg en farve til hvert sprog, du kan. Farv kroppen.', () => X.row(body(350) + X.col(farver(3, 280, 50) + X.small('En voksen kan skrive, hvilket sprog det er.', 320), 18), 30)); h += X.sec('Hvem taler du med? Tegn.', () => X.draw('', 90), { grow: true }); } else if (level === 2) { h += hilsen(8); h += tael(2); h += X.sec('Vælg en farve til hvert sprog. Hvor i kroppen hører det til? Farv.', () => X.row(body(350) + farver(4, 320, 46), 30)); } else {
    h += tael(3); h += X.sec('Farv dine sprog i kroppen. Skriv, hvilket sprog det er.', () => X.row(body(330) + farver(4, 330, 46), 30)); h += X.sec('Hvilket sprog vil du gerne lære? Hvem vil du så tale med? Tegn.', () => X.draw('', 130), { grow: true });
  }
  X.note('Alle sprog tæller med: dansk, dialekten derhjemme, tegnsprog og alle andre sprog. Ét sprog er lige så godt som flere. Eleven bestemmer selv, hvad den vil vise, og ingen skal fortælle om sit hjem eller sige noget højt på sit sprog.');
  return h;
}

/* ================================================================ G1-795 */
const UK = [['igen', 'Kan du sige det en gang til?'], ['ordbog', 'Hvad betyder det?'], ['hvem', 'Hvem mener du?']], UKI = { igen: 0, betyder: 1, hvem: 2 };
function uklart({ level, v }, rng) {
  let h = forklar(UK.slice(0, level === 1 ? 2 : 3));
  const run = (counts, kinds) => { const it = X.unpat(rng, kinds.flatMap((k, i) => step(M.UKLART.filter((x) => x[1] === k), counts[i], v, 'u' + k + level)), (x) => x[1] === kinds[0]); X.readAloud('Læs højt', X.rows(it.map((x) => x[0]))); return merke(it, UK.slice(0, kinds.length), (x) => UKI[x[1]], 'Lyt. Hvad kan du spørge om? Sæt ring om tegnet.', 'uklart'); };
  if (level === 1) { h += run(v % 2 ? [1, 3] : [3, 1], ['igen', 'betyder']); h += X.sec('Prøv spørgsmålene i klassen. Farv en ring, hver gang du spørger.', () => oev(UK.slice(0, 2), 4), { gap: 7 }); h += X.sec('Hvornår er det godt at spørge? Tegn.', () => X.draw('', 190), { grow: true }); } else if (level === 2) {
    h += run([[2, 2, 2], [1, 3, 2], [3, 1, 2], [2, 1, 3], [1, 2, 3]][(v - 1) % 5], ['igen', 'betyder', 'hvem']); h += X.sec('Prøv spørgsmålene i klassen. Farv en ring, hver gang du spørger.', () => oev(UK, 4, 54), { gap: 7 });
    h += X.sec('Tegn et ord, du ikke kendte før.', () => X.draw('', 130), { grow: true });
  } else {
    h += run([[1, 2, 1], [2, 1, 1], [1, 1, 2], [1, 2, 1], [2, 1, 1]][(v - 1) % 5], ['igen', 'betyder', 'hvem']);
    const said = X.vuoro(M.UKLART.filter((x) => x[1] === 'betyder'), 2, v, 'ubetyder3').map((x) => x[0]).join(' '); const [w, w2] = step(M.NYEORD, 6, v, 'ny').filter((x) => !new RegExp(x[0]).test(said)); X.readAloud('Forklar ordene, når eleverne har spurgt', `${w[0]}: ${w[1]} · ${w2[0]}: ${w2[1]}`);
    h += X.sec('Lyt til to nye ord. Spørg, hvad de betyder. Tegn det, du fik at vide.', () => X.drawRow([w[0], w2[0]], 140));
    h += X.sec('Leg to og to. Den ene siger noget uklart, den anden spørger. Byt roller.', () => X.row(UK.map(([k]) => X.cream(X.row(TEGN[k] + ring(34) + ring(34), 14), third, 58, 'justify-content:center;')).join(''), 8));
    const e = X.nth(M.EGET, v); X.readAloud('Læs højt i den sidste opgave', e[0]); X.note(`Spørgsmål, der hjælper i den sidste opgave, er for eksempel: ${e[1]} Lad eleven finde spørgsmålet selv.`);
    h += X.sec('Lyt til noget, der er uklart. Find på dit eget spørgsmål. Tegn det, du vil vide.', () => X.draw('', 80), { grow: true });
  }
  X.note('Flere spørgsmål kan hjælpe. Er en elev uenig, så bed om en grund: Hvad var det, du ikke fik med? Ros den, der spørger; at spørge er at lytte.');
  return h;
}

/* ================================================================ G2-668 */
function mening({ level, v }, rng) {
  let h = ''; const two = (n) => { const it = step(M.MENING, n, v, 'me' + n); return toSvar(rng, it, (x) => `${x[0]}, ${x[1]}`, (x) => `${x[0]}, ${x[2]}`, 'Lyt. Hvem siger hvorfor: 1 eller 2? Sæt ring om tallet.', 'grund', () => ''); };
  const ansigt = (labels) => X.row(labels.map((s) => X.card(X.row(X.small(s, 150) + face(0) + face(1) + face(2), 10), H2, 60, 'padding:0 12px;justify-content:space-between;')).join(''), 10);
  if (level === 1) { h += two(4); h += X.sec('Hvad synes du om bogen, klassen har læst? Farv ét ansigt i hver rude.', () => ansigt(['Historien var', 'Billederne var'])); h += X.sec('Hvad kunne du bedst lide? Tegn det, og sig hvorfor.', () => X.draw('Jeg kunne bedst lide …', 260), { grow: true }); } else if (level === 2) {
    h += two(6); h += X.sec('Hvad synes du? Farv ét ansigt i hver rude.', () => ansigt(['Historien var', 'Slutningen var']));
    h += X.sec('Tegn det, du synes, og din grund. Fortæl det til en anden.', () => X.drawRow(['Jeg synes, at …', '… fordi …'], 220));
    h += X.sec('Hvad syntes den anden? Farv ringen.', () => X.row([X.small('Vi synes det samme.') + ring(34), X.small('Vi synes ikke det samme.') + ring(34)].map((s) => X.cream(X.row(s, 14), H2, 54, 'justify-content:center;')).join(''), 10));
  } else {
    h += two(4); const used = X.vuoro(M.MENING, 4, v, 'me4'), own = X.nth(M.MENING.filter((x) => !used.includes(x)), v)[0]; X.readAloud(`Læs højt i opgave ${X.page().sec + 1}`, `»${own}, …«`); X.note('Opgave 2 har ikke noget facit: Alle grunde, der handler om bogen, passer.');
    h += X.sec('Lyt til en mening. Find selv på en grund: … fordi …', () => X.cream(X.row(X.small('Jeg sagde en grund.') + ring(34) + X.small('Jeg hørte en anden grund.') + ring(34), 18), W, 54, 'justify-content:center;')); const EGN = ['sjov', 'spændende', 'trist', 'uhyggelig', 'god', 'kedelig']; X.readAloud('Ordene i ruderne', EGN.join(', '));
    h += X.sec('Vælg de ord, der passer til bogen. Farv dem.', () => X.grid(X.rot(EGN, v).map((w) => X.cream(X.t(w, 20, { read: false }), third, 42, 'justify-content:center;')), 3, 7));
    h += X.sec('Tegn din grund. En voksen kan skrive det, du siger.', () => X.draw('Jeg synes, at bogen var …, fordi …', 84) + X.lines(2, { h: 50 }), { gap: 6 });
    h += X.sec('Spørg tre i klassen. Kunne de lide bogen? Farv.', () => X.row([1, 2, 3].map(() => X.card(X.row([0, 1, 2].map((m) => face(m, 38)).join(''), 12), third, 54, 'justify-content:center;')).join(''), 8));
  }
  X.note('Synes bruger vi om noget, vi selv har læst, set eller smagt. Tror bruger vi om noget, vi ikke ved. En mening er aldrig forkert, men den bliver stærkere med en grund. Begge svar i opgave 1 er gode nok at sige; kun det ene har en grund.');
  return h;
}

/* ================================================================ G1-736 */
function remser({ level, v }, rng) {
  const R = X.nth(M.REGLER, v); let h = X.sec('Lyt til remsen. Sig den sammen, og lav bevægelser.', () => textCard(R.l, { t: R.t, fs: 22, sz: 0, read: false }));
  X.readAloud('Bevægelser, én til hver linje', R.gjor); X.readAloud('Rimordene i remsen', R.par.map((p) => p.join(' – ')).join(', '));
  const RP = M.RIM, other = (p, k, n) => X.deal(RP.filter((x) => x !== p).flat(), n, v + k, 'o' + p[0]);
  if (level === 1) { const it = step(RP, 4, v, 'r1'), pos = X.positions(rng, 4, 3); h += X.sec('Hvad rimer på det første billede? Sæt ring om det.', () => it.map((p, i) => { const o = other(p, i, 2); X.names([p[0], p[1], ...o]); return rowCard(i, pc(p[0], 60) + D.arrow + ppick(rng, p[1], o, pos[i], { sz: 56, gap: 20, calc: 'rim:' + p[0] }), 72, W, 'gap:34px'); }).join(''), { gap: 6 }); h += X.sec('Tegn noget fra remsen.', () => X.draw('', 90), { grow: true }); } else if (level === 2) {
    const five = step(RP, 5, v, 'r2'); let r = mix(rng, five.map((_, i) => i)); for (let q = 0; q < 40 && r.some((x, i) => x === i); q++) r = mix(rng, r); X.names(five.map((p) => p[0]).concat(r.map((k) => five[k][1]))); const w = (W - 32) / 5, bx = (x) => X.card(pc(x, 70), w, 88, 'justify-content:center;');
    h += X.sec('Hvilke billeder rimer? Tegn streg mellem dem.', () => X.open(five.map((p) => p.join(' – ')).join(', '), X.col(X.row(five.map((p) => bx(p[0])).join(''), 8) + '<div style="height:62px"></div>' + X.row(r.map((k) => bx(five[k][1])).join(''), 8), 0), 'rimpar'));
    h += X.sec('Klap takten i remsen. Farv en ring, hver gang I siger den.', () => X.cream(Array.from({ length: 5 }, () => ring(34)).join(''), W, 54, 'justify-content:center;gap:26px;'));
    h += X.sec('Tegn det sidste, der sker i remsen.', () => X.draw('', 90), { grow: true });
  } else {
    const it = step(RP, 4, v, 'r3'), rows = it.map((p, i) => { const o = other(p, i, 1)[0]; return { p, o }; }), pos = X.positions(rng, 4, 3); rows.forEach((x, i) => { const q = mix(rng, [x.p[0], x.p[1]]); q.splice(pos[i], 0, x.o); x.l = q; }); X.names([...new Set(rows.flatMap((x) => x.l))]);
    h += X.sec('To af billederne rimer. Sæt ring om det, der ikke rimer.', () => X.grid(rows.map((x, i) => X.card(X.row(X.num(i) + X.pick(x.l.map((w) => ({ html: pc(w, 66), text: w })), x.l.indexOf(x.o), { h: 76, minW: 80, pad: 2, gap: 8, cls: 'no-pos', calc: 'urim:' + x.p.join('-') }), 10), H2, 92, 'padding:0 12px;')), 2, 7));
    h += X.sec('Lav en ny slutning på remsen. Find to ord, der rimer, og tegn dem.', () => X.drawRow(['', ''], 116));
    h += X.sec('Skriv dine rimord.', () => X.row(X.lines(1, { w: H2, h: 56 }) + X.lines(1, { w: H2, h: 56 }), 10));
  }
  X.note('Remsen er skrevet til dette ark. Lær den udenad over nogle dage: Sig én linje, og lad børnene sige den efter dig. I opgaverne tæller det, I hører, ikke hvordan ordet staves.');
  return h;
}

/* ================================================================ G1-733 */
const FUE = [['lukket', 'før'], ['aaben', 'under'], ['laest', 'efter']], FUEN = { f: 0, u: 1, e: 2 };
function bogsnak({ level, v }, rng) {
  const L3 = (l) => l.map(([k, s]) => [k, s + ' læsningen']); let h = forklar(L3(level === 1 ? [FUE[0], FUE[2]] : FUE));
  const run = (kinds, counts) => { const it = X.unpat(rng, kinds.flatMap((k, i) => step(M.BOKSPM.filter((x) => x[1] === k), counts[i], v, 'q' + k + level)), (x) => x[1] === kinds[0]); X.readAloud('Læs spørgsmålene højt', X.rows(it.map((x) => x[0]))); return merke(it, L3(kinds.map((k) => FUE[FUEN[k]])), (x) => kinds.indexOf(x[1]), 'Lyt til spørgsmålet. Hvornår passer det? Sæt ring om bogen.', 'hvornaar'); };
  if (level === 1) { h += run(['f', 'e'], v % 2 ? [3, 1] : [1, 3]); h += X.sec('Se på forsiden. Hvad tror du, bogen handler om? Tegn.', () => X.draw('Jeg tror, at …', 160)); h += X.sec('Hvad lagde du mærke til i bogen? Tegn.', () => X.draw('Jeg lagde mærke til …', 160), { grow: true }); } else if (level === 2) { h += run(['f', 'u', 'e'], [[2, 2, 2], [1, 2, 3], [3, 2, 1], [2, 1, 3], [1, 3, 2]][(v - 1) % 5]); h += X.sec('Tegn i alle tre ruder, mens I læser bogen.', () => X.drawRow(['Før: Jeg tror, at …', 'Under: Jeg undrer mig over …', 'Efter: Jeg kunne lide …'], 220)); h += X.sec('Gik det, som du troede? Farv.', () => X.row(['ja', 'lidt', 'nej'].map((s) => X.cream(X.row(X.t(s, 21, { read: false }) + ring(34), 16), third, 54, 'justify-content:center;')).join(''), 8)); } else {
    h += X.sec('Find på et spørgsmål, du kan stille før læsningen. Sig det til en anden.', () => X.cream(X.row(TEGN.lukket + X.small('Jeg spurgte.') + ring(34) + X.small('Jeg hørte et spørgsmål.') + ring(34), 18), W, 60, 'justify-content:center;')); h += run(['u', 'e'], v % 2 ? [1, 3] : [3, 1]); h += X.sec('Lav ét spørgsmål før, ét under og ét efter læsningen. Tegn eller skriv.', () => FUE.map(([k, s]) => X.card(X.row(TEGN[k] + `<div style="width:120px">${X.small(s + ' læsningen')}</div>` + X.lines(1, { w: W - 218, h: 54 }), 12), W, 66, 'padding:0 12px;')).join(''), { gap: 6 }); h += X.sec('Hvad undrer du dig stadig over? Tegn det.', () => X.draw('', 90), { grow: true });
  }
  X.note('Vælg en bog, der er ny for klassen, og stop en eller to gange undervejs. Åbne spørgsmål giver de bedste samtaler: Hvad tror du? Hvad lagde du mærke til? Hvad undrer du dig over?');
  return h;
}

/* ================================================================ G1-734 */
function personer({ level, v }, rng) {
  const F = X.nth(M.FIGUR, v); let h = X.title(F.t, false); X.readAloud(F.t, F.s); X.names(F.dyr.concat(level === 2 ? F.ikke : []));
  const hvem = (l, sz, rh, calc) => { const pos = X.positions(rng, l.length, 3); X.readAloud(calc === 'ord' ? 'Ordene' : calc === 'siger' ? 'Det bliver sagt' : 'Spørgsmålene', X.rows(l.map((x) => x[0]))); return l.map((x, i) => rowCard(i, `<div style="width:310px">${X.t(x[0], 18, { read: false, style: 'white-space:normal' })}</div>` + ppick(rng, x[1], F.dyr.filter((d) => d !== x[1]), pos[i], { sz, gap: 12, calc: 'hvem:' + x[0] }), rh)).join(''); };
  if (level === 1) { h += X.sec('Lyt til historien. Hvem er det? Sæt ring om billedet.', () => hvem(X.rot(F.hvem, v % 2 ? 0 : 1).slice(0, 4), 58, 76), { gap: 6 }); h += X.sec('Hvem kan du bedst lide? Tegn.', () => X.draw('', 200), { grow: true }); } else if (level === 2) {
    h += X.sec('Hvem er med i historien? Sæt ring om tre billeder.', () => X.multi(X.unpat(rng, F.dyr.concat(F.ikke), (d) => F.dyr.includes(d)).map((d) => ({ html: pc(d, 74), text: d, right: F.dyr.includes(d) })), { h: 88, minW: 110, pad: 2, calc: 'med:' + F.t, style: `width:${W}px` }));
    h += X.sec('Hvem er det? Sæt ring om billedet.', () => hvem(X.rot(F.hvem, 2).slice(0, 4), 54, 70), { gap: 6 });
    h += X.sec('Hvordan ser personen ud inde i dit hoved? Tegn den, du bedst kan lide.', () => X.draw('', 130), { grow: true });
  } else {
    h += X.sec('Hvem siger det? Sæt ring om billedet.', () => hvem(F.siger, 48, 60, 'siger'), { gap: 6 });
    h += X.sec('Hvem passer ordet på? Sæt ring om billedet.', () => hvem(mix(rng, F.ord), 48, 60, 'ord'), { gap: 6 });
    h += X.sec('Hvad sker der dagen efter? Tegn det, og skriv, hvem der er med.', () => X.draw('', 104) + X.lines(1, { h: 50 }), { gap: 6 });
  }
  X.note('Læs historien to gange. Første gang lytter børnene bare; anden gang ser de på billederne. Børnene læser ikke spørgsmålene selv: Læs dem højt.');
  return h;
}

/* ================================================================ G1-735 */
function eventyr({ level, v }, rng) {
  const E = X.nth(M.EVENTYR, v), n = E.rekke.length; let h = X.title(E.t, false), nm = Object.fromEntries(E.rekke.map((w, i) => [w, E.navn[i]])); X.readAloud(`${E.t} (${E.kilde})`, E.s); X.names(E.rekke.slice().sort());
  const spm = (l) => { const pos = X.positions(rng, l.length, 3); X.readAloud('Spørgsmålene', X.rows(l.map((x) => x[0]))); return X.sec('Hvem eller hvad er det? Sæt ring om billedet.', () => l.map((x, i) => rowCard(i, `<div style="width:310px">${X.t(x[0], 18, { read: false })}</div>` + ppick(rng, x[1], x[2], pos[i], { sz: 56, gap: 12, calc: 'evspm:' + x[0] }), 72)).join(''), { gap: 6 }); };
  if (level === 1) { const three = n > 4 ? [E.rekke[0], E.rekke[2], E.rekke[4]] : [E.rekke[0], E.rekke[2], E.rekke[3]]; h += X.sec('Lyt til eventyret. Hvad kommer først, så og til sidst? Skriv 1, 2 og 3.', () => ordne(rng, three, { sz: 120, calc: 'ev' })); h += spm([E.spm[v % 2 ? 0 : 1], E.spm[v % 2 ? 2 : 3]]); h += X.sec('Tegn slutningen. Fortæl den til en anden.', () => X.draw('', 160), { grow: true }); } else if (level === 2) { h += X.sec(`Lyt til eventyret. Skriv rækkefølgen med tallene 1 til ${n}.`, () => ordne(rng, E.rekke, { sz: n > 4 ? 96 : 110, calc: 'ev' })); h += X.sec('Fortæl eventyret med tegninger.', () => X.drawRow(['først', 'så', 'til sidst'], 270)); h += X.sec('Fortæl det til en anden. Farv ringene.', () => sjekk(['jeg fortalte begyndelsen', 'jeg fortalte midten', 'jeg fortalte slutningen'], 50)); } else {
    const k = 2 + (v % 2), l = X.unpat(rng, E.ja.filter((x) => x[1]).slice(0, k).concat(E.ja.filter((x) => !x[1]).slice(0, 5 - k)), (x) => x[1]); X.readAloud('Læs højt. Er det rigtigt?', X.rows(l.map((x) => x[0])));
    h += X.sec(`Skriv rækkefølgen med tallene 1 til ${n}.`, () => ordne(rng, E.rekke, { sz: 84, calc: 'ev' }));
    h += X.sec('Lyt til sætningen. Skete det i eventyret? Sæt ring om ja eller nej.', () => X.grid(l.map((x, i) => X.card(X.row(X.num(i) + jaNej(x[1], { calc: 'stemmer:' + x[0] }), 16), third, 54, 'padding:0 16px;')), 3, 7));
    h += X.sec('Find på en ny slutning på eventyret. Tegn, og skriv et ord eller en sætning.', () => X.draw('', 150) + X.lines(1, { h: 52 }), { gap: 6 });
  }
  X.note('Eventyret er genfortalt til dette ark. Fortæl det gerne med dine egne ord og stemmer, og lad børnene sige det med, der bliver gentaget.'); void nm;
  return h;
}

/* ================================================================ G1-803 */
function bibliotek({ level, v }, rng) {
  let h = ''; const set = level === 1 ? X.nth([[0, 1, 2], [0, 2, 3], [1, 2, 3], [0, 1, 3], [0, 1, 2]], v) : [0, 1, 2, 3], n = set.length, S = M.BIBL;
  const raekke = (cw, sz, t) => { let idx; const all = set.map((_, i) => i); for (let g = 0; g < 80; g++) { idx = mix(rng, all); if (idx[0] !== 0 && idx.some((x, i) => x !== n - 1 - i)) break; } if (level === 1) idx = [[1, 0, 2], [2, 0, 1], [1, 2, 0], [2, 1, 0], [1, 2, 0]][(v - 1) % 5]; return X.row(idx.map((k) => X.card(X.col(Z.stegbilde(set[k], sz) + (t ? X.p(S[set[k]], cw - 12, 16, { lh: 20, read: false, style: 'text-align:center;min-height:40px' }) : '') + X.ans(k + 1, { w: 42, h: 38, calc: `bibl:${k + 1}` }), 6, 'align-items:center'), cw, Math.round(sz * 0.78) + (t ? 112 : 66), 'justify-content:center;')).join(''), 8); };
  const cw = (W - 8 * (n - 1)) / n; if (level === 2) X.readAloud('Teksterne under billederne', S.slice().sort().join(' '));
  const forside = (w, hh) => `<div data-lc-open="1" data-dk-box style="width:${w}px;height:${hh}px;box-sizing:border-box;border:3px solid ${T.ink};border-left-width:12px;border-radius:4px 10px 10px 4px;background:#FFFFFF;padding:6px 10px">${X.small('Forside')}</div>`;
  if (level === 1) {
    h += X.sec('Hvad gør vi først, så og til sidst? Skriv 1, 2 og 3.', () => raekke(cw, 206, false)); const SV = X.nth(M.BIBSVAR, v); X.readAloud('Sætningerne ved ringene', SV.join(' '));
    h += X.sec('Hvilken bog lånte du? Tegn forsiden. Farv det, der passer.', () => X.row(forside(300, 350) + X.col(SV.map((s) => X.cream(X.row(ring(34) + X.small(s), 12), 330, 62, 'padding:0 16px;')).join(''), 14), 26));
  } else if (level === 2) {
    h += X.sec('Hvad er den rigtige rækkefølge? Skriv 1, 2, 3 og 4.', () => raekke(cw, 142, true)); h += X.sec('Hvilken bog lånte du? Tegn forsiden, og skriv titlen af.', () => X.row(forside(236, 250) + X.col(X.small('Bogens titel') + X.lines(2, { w: W - 262, h: 54 }) + box(W - 262, 104, X.nth(M.BIBTEGN, v)), 6), 26));
    h += X.sec('Hvor god var bogen? Farv stjerner.', () => X.cream([0, 1, 2, 3, 4].map(() => Z.stjerne(40)).join(''), W, 56, 'justify-content:center;gap:20px;'));
  } else {
    h += X.sec('Hvad er den rigtige rækkefølge? Skriv 1, 2, 3 og 4.', () => raekke(cw, 142, false)); X.readAloud('Foran linjerne står der', 'Titel. Forfatter. Stjerner.');
    h += X.sec('Skriv bogens titel og forfatter af. Farv stjerner.', () => ['Titel', 'Forfatter'].map((s) => X.row(`<div style="width:90px">${X.small(s)}</div>` + X.lines(1, { w: W - 102, h: 60 }), 12)).join('') + X.row(`<div style="width:90px">${X.small('Stjerner')}</div>` + [0, 1, 2, 3, 4].map(() => Z.stjerne(32)).join(''), 12), { gap: 5 });
    const D0 = ['ma', 'ti', 'on', 'to', 'fr', 'lø', 'sø'], first = [3, 9, 5, 11, 2][(v - 1) % 5], lent = first + ((v * 2) % 5), due = lent + 14; X.readAloud('Opgave 3', `Du låner bogen den ${lent}. Du må have den i to uger. Hvilken dato skal du senest aflevere den?`);
    h += X.sec('Hvornår skal bogen afleveres? Lyt, og sæt ring om datoen.', () => `<div style="display:flex;flex-direction:column;gap:3px">${X.row(D0.map((d) => `<div style="width:84px;text-align:center">${X.small(d)}</div>`).join(''), 6)}${X.multi(Array.from({ length: 21 }, (_, i) => first + i).map((d) => ({ text: String(d), right: d === due })), { h: 36, minW: 84, fs: 18, gap: 6, justify: 'flex-start', calc: `dato:${lent}+14`, keyText: `den ${due}.`, style: `width:${W}px` })}</div>`); h += X.sec('Hvad vil du gerne læse næste gang? Tegn.', () => X.draw('', 70), { grow: true });
  }
  X.note('Det koster ikke noget at låne på skolebiblioteket (PLC) og på folkebiblioteket. Ofte låner og afleverer man bogen selv ved en automat. Hvor længe man må have bogen, er forskelligt fra bibliotek til bibliotek: Se sammen på afleveringsdatoen.');
  return h;
}

/* ================================================================ G1-804 */
function visbogen({ level, v }) {
  const K = X.rot(Object.keys(M.MAADER), v - 1), w5 = (W - 32) / 5; let h = X.sec('Hvordan vil du vise historien? Sæt ring om ét tegn.', () => X.row(K.map((k) => `<div data-lc-open="1" style="display:flex">${X.card(X.col(Z.signSvg(k, 62) + X.small(M.MAADER[k]), 5, 'align-items:center'), w5, 104, 'justify-content:center;')}</div>`).join(''), 8));
  X.readAloud('Tegnene', K.map((k) => M.MAADER[k]).join(', '));
  if (level === 1) { h += X.sec(X.nth(M.VISOPG, v), () => X.draw('', 260), { grow: true }); h += X.sec('Vis det til de andre. Farv et ansigt for hver, der gættede rigtigt.', () => X.cream([0, 1, 2, 3, 4].map(() => face(0, 42)).join(''), W, 60, 'justify-content:center;gap:24px;')); X.readAloud(`Et råd til ${M.MAADER[K[0]] === 'tegne' ? 'den, der vil tegne' : 'den, der vil ' + M.MAADER[K[0]]}`, M.MAADERAAD[K[0]]); } else if (level === 2) {
    h += X.sec('Hvilken del viser du? Farv ringen.', () => X.row(['begyndelsen', 'midten', 'slutningen'].map((s) => X.cream(X.row(ring(30) + X.small(s), 12), third, 54, 'justify-content:center;')).join(''), 8));
    h += X.sec('Lav en plan: Hvad sker der, hvad skal I bruge, og hvem er med?', () => X.row(box(W - 230, 196, 'det sker der') + X.col(box(220, 93, 'det skal vi bruge') + box(220, 93, 'de er med'), 10), 10)); h += X.sec(X.nth(M.VISPLAN, v), () => X.draw('', 64)); h += X.sec('Vis det til de andre. Farv ringen, når det er gjort.', () => sjekk(['vi øvede os', 'vi viste det', 'de andre gættede delen'], 50));
  } else {
    h += X.sec('I er tre. Hvem gør hvad? Skriv navnene, og tegn.', () => X.row(['Først', 'Så', 'Til sidst'].map((s) => X.card(X.col(X.small(s) + X.lines(1, { w: third - 24, h: 48 }) + box(third - 24, 100), 6), third, 200, 'justify-content:center;')).join(''), 8));
    h += X.sec('Hvad skal I bruge? Tegn, eller skriv en liste.', () => X.grid([0, 1, 2, 3].map(() => X.row(ring(22) + X.lines(1, { w: H2 - 34, h: 50 }), 10)), 2, 4)); h += X.sec(X.nth(M.VISGRUPPE, v), () => X.lines(1, { h: 52 })); h += X.sec('Vis det. Hvad hjalp de andre til at forstå det? Tegn.', () => X.draw('', 60), { grow: true });
  }
  X.note('Tag en historie, klassen har hørt, for eksempel Den kæmpestore roe: Man kan tegne bonden, spille, hvordan de trækker, synge et råb om hjælp, bygge roen af puder og danse af glæde. Der er ikke én rigtig måde. De, der ser på, gætter, hvilket sted det var, og fortæller, hvad der hjalp dem.');
  return h;
}

/* ================================================================ G1-966 */
const MED = { billedbog: { html: Z.MED.kuvakirja.html }, lydbog: { html: Z.MED['äänikirja'].html }, film: { html: Object.entries(Z.MED).find(([k]) => /elokuva|film/.test(k))[1].html }, tegneserie: { html: Z.MED.sarjakuva.html } };
function laesehistorie({ level, v }, rng) {
  const K = Object.keys(MED); let h = X.row(K.map((k) => X.cream(X.row(MED[k].html(36) + X.small(k), 10), (W - 24) / 4, 56, 'justify-content:center;')).join(''), 8);
  const gaade = (n, m) => { const ks = X.rot(K, v), it = X.unpat(rng, ks.flatMap((k, i) => step(M.LAESE.filter((x) => x[1] === k), n > 4 && i < n - 4 ? 2 : 1, v, 'g' + k + level)), (x) => x[1] === ks[0]), pos = X.positions(rng, n, m); X.readAloud('Læs gåderne', X.rows(it.map((x) => x[0]))); return X.sec('Lyt til gåden. Hvad er det? Sæt ring om tegnet.', () => X.grid(it.map((x, i) => { const q = m === 4 ? { opts: K, right: K.indexOf(x[1]) } : X.place(rng, x[1], X.deal(K.filter((k) => k !== x[1]), m - 1, v + i, 'w' + x[0]), pos[i]); return X.card(X.row(X.num(i) + X.pick(q.opts.map((k) => ({ html: MED[k].html(36), text: k })), q.right, { h: 48, minW: 58, pad: 3, gap: 7, cls: 'no-pos', calc: 'medie:' + x[0] }), 12), H2, 62, 'padding:0 12px;'); }), 2, 7)); };
  if (level === 1) { h += gaade(4, 3); h += X.sec('Hvordan kan du bedst lide at møde en historie? Tegn dig selv.', () => X.draw('', 180), { grow: true }); h += X.sec('Tegn en historie, du husker godt.', () => X.draw('', 160), { grow: true }); } else if (level === 2) { h += gaade(6, 4); h += X.sec('Min læsehistorie: Tegn tre historier, du har mødt.', () => X.drawRow(['da jeg var lille', 'i børnehaven eller hjemme', 'i skolen'], 210)); h += X.sec('Hvordan mødte du dem? Farv ringene.', () => X.row(K.map((k) => X.card(X.row(MED[k].html(34) + ring(34), 14), (W - 24) / 4, 54, 'justify-content:center;')).join(''), 8)); } else {
    h += X.sec('Spørg seks i klassen: Hvad kan du bedst lide? Sæt en streg for hvert svar.', () => K.map((k) => X.card(X.row(MED[k].html(38) + `<div style="width:120px">${X.small(k)}</div><div data-dk-box data-lc-open="1" style="flex:1;height:34px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box"></div>`, 12, 'width:100%'), W, 46, 'padding:0 14px;')).join(''), { gap: 6 });
    h += gaade(4, 4); h += X.sec('Tegn den samme historie som bog og som film.', () => X.drawRow(['i bogen', 'i filmen'], 116)); h += X.sec('Skriv titlen på en bog, du husker.', () => X.lines(1, { h: 54 }));
  }
  X.note('At lytte til en lydbog og at se en film er også at møde historier. Alle læsehistorier er lige gode. En elev, der ikke har en historie hjemmefra, kan tegne en fra skolen.');
  return h;
}

/* ================================================================ G1-886 */
function minder({ level, v }, rng) {
  const R = X.nth(M.MINNER, v); let h = X.title(R.t, false); X.readAloud(R.t, R.s); X.names([...new Set(R.q.flatMap((q) => [q[1], ...q[2]]))]);
  const pos = X.positions(rng, 2, 3); X.readAloud('Spørgsmålene', X.rows(R.q.map((x) => x[0])));
  h += X.sec('Lyt til historien. Sæt ring om det billede, der er svaret.', () => X.row(R.q.map((x, i) => X.card(X.row(X.num(i) + ppick(rng, x[1], x[2], pos[i], { sz: 62, gap: 8, minW: 78, calc: 'svar:' + x[0] }), 12), H2, 88, 'padding:0 12px;')).join(''), 10));
  if (level === 1) { h += X.sec('Tegn noget, der sker i historien.', () => X.draw('I historien', 170)); h += X.sec('Hvad har du oplevet, der ligner? Tegn.', () => X.draw('Det minder mig om dengang, jeg …', 200), { grow: true }); } else {
    const k = 1 + ((v + level) % 3), l = X.unpat(rng, X.rot(R.komm.filter((x) => x[1]), level).slice(0, k).concat(X.rot(R.komm.filter((x) => !x[1]), level).slice(0, 4 - k)), (x) => x[1]); if (l[0][1] !== l[1][1] && l[1][1] !== l[2][1] && l[2][1] !== l[3][1]) l.splice(1, 2, l[2], l[1]); X.readAloud('Det siger børnene', X.rows(l.map((x) => `»${x[0]}«`)));
    h += X.sec('Lyt til børnene. Ligner det noget i historien? Sæt ring om ja eller nej.', () => X.row(l.map((x, i) => X.card(X.row(X.num(i) + jaNej(x[1], { calc: 'ligner:' + x[0], minW: 44, gap: 8 }), 10), (W - 24) / 4, 56, 'justify-content:center;')).join(''), 8));
    if (level === 2) { h += X.sec('Tegn historien, og tegn det, du har oplevet.', () => X.drawRow(['I historien', 'Det minder mig om dengang, jeg …'], 260)); h += X.sec('Hvordan havde du det dengang? Farv.', () => X.row([0, 1, 2].map((m) => X.cream(face(m, 42), third, 56, 'justify-content:center;')).join(''), 8)); } else { h += X.sec('Tegn det, du har oplevet.', () => X.draw('Det minder mig om dengang, jeg …', 150), { grow: true }); h += X.sec('Skriv om det. Brug de ord, du kan.', () => X.lines(3, { h: 52 }), { gap: 5 }); }
  }
  X.note(`Historien kan minde om meget: ${R.tips}. En oplevelse kan være lille. Har en elev ikke noget at fortælle, kan den sige: Det har jeg aldrig prøvet, men jeg har set det.`);
  return h;
}

const PAGES = {
  'G1-732': { fn: lytvent, mode: 'lytvent', short: 'lytte, vente på tur og bygge videre', stage: 2, aim: 'Eleven lytter til andre, venter på tur og siger noget, der bygger videre på det, en anden sagde.', hint: 'Tal i grupper på tre. Den, der taler, holder en lille sten og giver den videre.' },
  'G1-737': { fn: visogfortael, mode: 'visogfortael', short: 'vis og fortæl', stage: 2, aim: 'Eleven planlægger og fortæller, hvad noget er, hvor det er fra, og hvorfor det blev valgt.', hint: 'Vis din egen plan først: Fortæl om én ting, og peg på tegnene, mens du taler.' },
  'G1-738': { fn: goersom, mode: 'goersom', short: 'gør, som jeg siger', stage: 2, aim: 'Eleven lytter til en besked med to led og gør det i den rigtige rækkefølge.', hint: 'Er to led for meget, så giv ét led først, og læg det andet til, når det går let.' },
  'G1-680': { fn: sprog, mode: 'sprog', short: 'mine sprog', stage: 2, aim: 'Eleven opdager, hvilke sprog den møder, og viser dem i et sprogportræt.', hint: 'Lav først et portræt af dig selv, og fortæl om de farver, du valgte.' },
  'G1-795': { fn: uklart, mode: 'uklart', short: 'spørg, når noget er uklart', stage: 2, aim: 'Eleven opdager, at noget er uklart, og vælger et spørgsmål, der hjælper.', hint: 'Hæng spørgsmålene op på væggen, og brug dem selv, når en elev siger noget, du ikke forstår.' },
  'G2-668': { fn: mening, mode: 'mening', short: 'jeg synes …, fordi …', stage: 2, aim: 'Eleven siger, hvad den synes om en bog, og giver en grund med fordi.', hint: 'Gentag det, eleven siger, og spørg: Hvorfor synes du det? Ét ord er en god begyndelse.' },
  'G1-736': { fn: remser, mode: 'remser', short: 'remser og rim', stage: 4, aim: 'Eleven siger en remse udenad og hører, hvilke ord der rimer.', hint: 'Sig remsen med hviskestemme, bjørnestemme og musestemme.' },
  'G1-733': { fn: bogsnak, mode: 'bogsnak', short: 'før, under og efter læsningen', stage: 6, aim: 'Eleven taler om en bog før, under og efter læsningen.', hint: 'Skriv det, børnene tror, på tavlen, og vend tilbage til det, når bogen er læst.' },
  'G1-734': { fn: personer, mode: 'personer', short: 'personerne i historien', stage: 6, aim: 'Eleven genkender personerne i en historie og siger, hvordan de er.', hint: 'Spørg altid videre: Hvor i historien hørte du det?' },
  'G1-735': { fn: eventyr, mode: 'eventyr', short: 'lyt, og fortæl igen', stage: 6, aim: 'Eleven lytter til et eventyr og genfortæller det i den rigtige rækkefølge.', hint: 'Lad børnene spille eventyret med figurer af papir, før de fortæller det med ord.' },
  'G1-803': { fn: bibliotek, mode: 'bibliotek', short: 'jeg låner en bog', stage: 6, aim: 'Eleven ved, hvad man gør på biblioteket: vælger, låner, læser og afleverer en bog.', hint: 'Brug arket den dag, I er på biblioteket, og hav den lånte bog fremme.' },
  'G1-804': { fn: visbogen, mode: 'visbogen', short: 'vis bogen', stage: 6, aim: 'Eleven vælger en måde at vise en del af historien på: tegne, spille teater, synge, bygge eller danse.', hint: 'Prøv først alle fem måder på den samme historie, ét minut til hver.' },
  'G1-966': { fn: laesehistorie, mode: 'laesehistorie', short: 'min læsehistorie', stage: 6, aim: 'Eleven fortæller, hvordan den har mødt historier: i billedbog, lydbog, tegneserie og film.', hint: 'Læg en billedbog og en tegneserie frem, og spil et minut af en lydbog, før I begynder.' },
  'G1-886': { fn: minder, mode: 'minder', short: 'det minder mig om …', stage: 6, aim: 'Eleven forbinder en historie med noget, den selv har oplevet.', hint: 'Fortæl først om noget, du selv kom til at tænke på, og vis, hvor i historien det var.' },
};
module.exports = { PAGES, build: D.builder(PAGES), M };
