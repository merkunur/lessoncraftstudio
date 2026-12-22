/**
 * noso-sv-1-modes.js — the pages of Batch NOSO-1 (Swedish NO and SO, förskoleklass and åk 1, 2026-12-09).
 * One mode per type: mode(level, rng, ctx) -> { html, meta, extraPages }. Level 1 is a picture page the teacher reads
 * aloud (tick, line, draw), level 2 asks for words, level 3 for a sentence (the YEAR-DESIGN record of each lesson).
 * The banks are data/noso/noso-sv-1.js. A mode whose bank names a drawing to make ({ slot }) WAITS (WAITS below): it is
 * built complete, its slots named, and is not published before the drawings exist.
 */
'use strict';
const path = require('path');
const N = require('./noso-sv-1-kit.js');
const { K, W, esc, S } = N;
const B = () => require(path.join(__dirname, '..', '..', 'data', 'noso', 'noso-sv-1.js'));

/* ---------------------------------------------------------------- helpers */
const take = (rng, pool, n) => rng.shuffle(pool.slice()).slice(0, n);
/** n items, at least `min` of each answer kind, in an order the copy sets and that shows no pattern */
function pick(rng, pool, n, kindOf, kinds, min = 1) {
  const by = kinds.map((k) => rng.shuffle(pool.filter((x) => kindOf(x) === k)));
  const out = [];
  by.forEach((l) => out.push(...l.slice(0, min)));
  const rest = rng.shuffle(by.flatMap((l) => l.slice(min)));
  while (out.length < n && rest.length) out.push(rest.shift());
  return order(rng, out, kinds.length === 2 ? (x) => kindOf(x) === kinds[0] : null);
}
/** the copy's order (S.mix walks the allowed orders); a two-way answer column that reads as a pattern is moved on */
function order(rng, rows, isRight) {
  const n = rows.length;
  if (n < 3) return rows.slice();
  if (n > 8) return rng.shuffle(rows.slice());
  const L = S.validPerms(n), p0 = S.mix(rng, n);
  const i0 = Math.max(0, L.findIndex((p) => p.join() === p0.join()));
  for (let t = 0; t < L.length; t++) {
    const p = L[(i0 + t) % L.length];
    if (!isRight || !K.patterned(p.map((i) => isRight(rows[i])))) {
      // a three-way answer column: never two neighbours with the same answer in a run of three
      return p.map((i) => rows[i]);
    }
  }
  return p0.map((i) => rows[i]);
}
const page = (...parts) => parts.filter(Boolean).join('');
const tp = (title, parts) => N.teacherPage(title, parts);
const facit = (text) => ({ label: 'Facit', text });
const H = (n) => Math.round(n);
/** a figure with numbered parts: the code drawing and number badges at the given points (% of the box) */
function numbered(sym, size, points) {
  return `<div data-dk-box style="position:relative;width:${size}px;height:${size}px;flex-shrink:0">${N.symHtml(sym, size)}` +
    points.map(([x, y], i) => `<span data-ns-pt="${i + 1}" style="position:absolute;left:${H(x * size / 100) - 14}px;top:${H(y * size / 100) - 14}px;width:28px;height:28px;border-radius:50%;background:#146B5E;color:#fff;font-family:'Baloo 2',cursive;font-weight:800;font-size:18px;line-height:28px;text-align:center;border:2px solid #fff">${i + 1}</span>`).join('') + '</div>';
}
/** a word with a box for the number of its part (key = the number) */
function wordNum(words, keys, id, w) {
  return `<div style="display:flex;flex-direction:column;gap:8px;width:${w}px">` + words.map((t, i) => K.card(`${N.word(t)}<div data-c3-item="${id}${i + 1}" data-c3-key="${keys[i]}">${S.numBox(38)}</div>`, w, 54, '', 'display:flex;align-items:center;justify-content:space-between;padding:0 12px;')).join('') + '</div>';
}
/** a word bank (chips without an answer: the words to copy) */
const bank = (words, w = W) => `<div data-ns-bank="1" style="display:flex;flex-wrap:wrap;gap:8px;width:${w}px">${words.map((w) => `<span class="c3-tile" data-dk-box>${esc(w)}</span>`).join('')}</div>`;
/** a colour option to ring (hair, eyes): a swatch and its word */
const swatch = (text, color) => K.card(`<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><span data-dk-box style="width:40px;height:40px;border-radius:50%;background:${color};border:2px solid #3A3530"></span>${N.word(text)}</div>`, 96, 84, 'data-ns-choice="1"', 'display:flex;align-items:center;justify-content:center;');
/** the fifth chip: an empty circle to colour and «annan färg:» with a line (a colour not printed is a right answer too) */
const otherSwatch = () => K.card(`<div style="display:flex;flex-direction:column;align-items:center;gap:3px"><span data-dk-box style="width:40px;height:40px;border-radius:50%;background:#FFFFFF;border:2px dashed #3A3530"></span>${N.word('annan färg:')}<span data-dk-box style="width:84px;border-bottom:2px solid #3A3530;height:10px"></span></div>`, 112, 96, 'data-ns-choice="1" data-ns-other="1"', 'display:flex;align-items:center;justify-content:center;');
const swatchRow = (label, words, colors) => `<div data-ns-ring="${esc(label)}" style="display:flex;align-items:center;gap:8px;width:${W}px"><div style="width:118px">${N.sent(label, 118)}</div>${words.map((w, i) => swatch(w, colors[i])).join('')}${otherSwatch()}</div>`;
const twoDraw = (a, b, h) => N.rowOf(N.drawBox((W - 12) / 2, h, a) + N.drawBox((W - 12) / 2, h, b));
const fill = (lab) => N.drawBox(W, '100%', lab, 'flex:1;min-height:120px');

/* ================================================================ förskoleklass, NO */
const MODES = {};

// K-745 Samlarblad: höstpromenad och sortering
MODES.samlar = (lv, rng) => {
  const b = B(), all = b.FYND, safe = N.safety('Plocka inga svampar. Smaka inte på bär.');
  // level 1 in two columns: a big picture and «tallkotte» both fit the card
  const tickPart = (cardH, fs, cols = 3) => N.part(1, 'Pricka av det du hittar.') + N.checkList(order(rng, all), { cols, cardH, figSize: fs });
  const sortRows = (n) => pick(rng, all, n, (x) => x.kind, [0, 1], 2).map((x) => ({ f: x.f, text: x.text, key: x.kind }));
  if (lv === 1) {
    return { html: page(tickPart(96, 80, 2), N.part(2, 'Rita det finaste du hittade.'), fill(''), safe), meta: { fynd: all.map((x) => x.id) },
      extraPages: [tp('Samlarblad', [{ text: 'Gå en höstpromenad. Läs varje ord högt. Barnen prickar av det de hittar och ritar det finaste fyndet.' }, { label: 'Säkerhet', text: 'Barnen plockar inga svampar och smakar inte på bär.' }])] };
  }
  if (lv === 2) {
    const rows = sortRows(6);
    return { html: page(tickPart(86, 56), N.part(2, 'Vad är det? Kryssa vid löv eller vid frön och kottar.'), N.sortTable({ cols: b.FYND_COLS, rows, colW: 150, rowH: 58, figSize: 48 }), safe),
      meta: { sort: rows.map((r) => r.text) },
      extraPages: [tp('Samlarblad', [{ text: 'Efter promenaden sorterar barnen fynden i två grupper: löv och sådant som har frön i sig (frön, nötter och kottar).' }, facit(rows.map((r) => `${r.text}: ${b.FYND_COLS[r.key]}`).join(' · ')), { label: 'Säkerhet', text: 'Barnen plockar inga svampar och smakar inte på bär.' }])] };
  }
  const rows = sortRows(4);
  const trees = ['lönn', 'ek', 'tall', 'kastanjeträd'];
  const lefts = order(rng, trees.map((t) => rng.shuffle(all.filter((x) => x.tree === t))[0]));
  const rights = order(rng, trees.slice());
  return { html: page(N.part(1, 'Vad är det? Kryssa vid löv eller vid frön och kottar.'), N.sortTable({ cols: b.FYND_COLS, rows, colW: 150, rowH: 56, figSize: 48 }),
    N.part(2, 'Vilket träd kommer det från? Dra streck.'), N.matchBoard({ lefts: lefts.map((x) => ({ f: x.f })), rights: rights.map((t) => ({ text: t })), key: lefts.map((x) => rights.indexOf(x.tree)), cardW: 250, rightW: 200, cardH: 62, figSize: 50, gap: 8 }), safe),
  meta: { sort: rows.map((r) => r.text), match: lefts.map((x) => x.text) },
  extraPages: [tp('Samlarblad', [{ text: 'Barnen sorterar fynden och drar streck från varje fynd till trädet det kommer från. Prata om hur barnen vet det.' }, facit(rows.map((r) => `${r.text}: ${b.FYND_COLS[r.key]}`).join(' · ') + ' · ' + lefts.map((x) => `${x.text}: ${x.tree}`).join(' · ')), { label: 'Säkerhet', text: 'Barnen plockar inga svampar och smakar inte på bär.' }])] };
};

// K-746 Allemansrätten: får eller får inte?
MODES.alleman = (lv, rng) => {
  const b = B(), n = { 1: 4, 2: 6, 3: 5 }[lv];
  const rows = pick(rng, b.ALLEMAN, n, (x) => x.ok, [true, false], 2);
  const tf = N.tfRows({ rows: rows.map((r) => [r.text, r.ok]), labels: ['får', 'får inte'], figs: rows.map((r) => r.f), rowH: { 1: 96, 2: 104, 3: 80 }[lv], figSize: { 1: 80, 2: 84, 3: 64 }[lv], gap: 8 });
  const tail = lv === 1 ? N.part(2, 'Rita hur du är rädd om naturen.') + fill('') : lv === 2 ? '' : N.part(2, 'Rita eller skriv en egen regel för skogen.') + fill('');
  return { html: page(N.part(1, 'Lyssna när läraren läser. Får du göra så i naturen? Kryssa får eller får inte.'), tf, tail), meta: { rader: rows.map((r) => r.id) },
    extraPages: [tp('Allemansrätten', [{ text: 'Allemansrätten (Naturvårdsverket): alla får vara i naturen, men vi ska inte störa och inte förstöra. Läs varje rad högt.' }, facit(rows.map((r) => `${r.text} ${r.ok ? 'får' : 'får inte'}`).join(' · ')), { text: 'Prata om varför: djuren ska få vara i fred, skräp skadar djur och natur, eld kan sprida sig, och den som bor i ett hus ska få vara i fred nära huset.', small: true }])] };
};

// K-747 Undersökningsprotokoll: gissa, testa, rita (snön i burken)
MODES.undersok = (lv, rng) => {
  const b = B(), pl = b.PLATSER;
  const safe = N.safety('Bara vanlig snö och is. Ingen värme som kan bränna.');
  const draw = N.part(lv === 1 ? 2 : 3, 'Rita burken före och efter.') + N.rowOf(
    `<div style="display:flex;flex-direction:column;gap:4px;width:${(W - 12) / 2}px">${N.drawBox((W - 12) / 2, { 1: 400, 2: 240, 3: 146 }[lv], 'före')}</div>` +
    `<div style="display:flex;flex-direction:column;gap:4px;width:${(W - 12) / 2}px">${N.drawBox((W - 12) / 2, { 1: 400, 2: 240, 3: 146 }[lv], 'efter')}</div>`);
  const guess = N.part(1, 'Var smälter snön fortast? Ringa in det du gissar.') + N.ringRow('Jag gissar:', pl, { figSize: 70 });
  const res = lv > 1 ? N.part(2, 'Ringa in var snön smälte fortast.') + N.ringRow('Det blev:', pl, { figSize: 70 }) : '';
  const why = lv === 3 ? N.part(4, 'Varför blev det så? Rita eller berätta.') + N.drawBox(W, '100%', '', 'flex:1;min-height:90px') : '';
  return { html: page(`<div style="display:flex;align-items:center;gap:12px">${N.fig({ sym: 'burk-sno' }, 74)}${N.sent('Vi ställer burkar med snö inne, ute och vid fönstret.', W - 100)}</div>`, guess, res, draw, why, safe), meta: { platser: pl.map((p) => p.text) },
    extraPages: [tp('Undersökning: snö och is smälter', [{ text: 'Fyll tre burkar med lika mycket snö. Ställ en inne, en ute och en vid fönstret. Barnen gissar först och tittar efter en stund.' }, { text: 'Det finns inget rätt svar att gissa. Svaret får barnen när de tittar: oftast smälter snön fortast där det är varmast.', small: true }, { label: 'Säkerhet', text: 'Bara vanlig snö och is. Ingen värmekälla som kan bränna.' }])] };
};

// K-748 Föremål i vardagen: vad är de till för?
MODES.foremal = (lv, rng) => {
  const b = B(), n = { 1: 4, 2: 5, 3: 4 }[lv];
  const lefts = order(rng, take(rng, b.SAKER, n)), rights = order(rng, lefts.slice());
  const mb = N.matchBoard({ lefts: lefts.map((x) => ({ f: x.f, text: x.text })), rights: rights.map((x) => ({ text: x.gor, key: x.gor })), key: lefts.map((x) => rights.indexOf(x)), cardW: 250, rightW: 240, cardH: { 1: 104, 2: 88, 3: 74 }[lv], figSize: { 1: 84, 2: 70, 3: 58 }[lv], gap: lv === 1 ? 14 : 10 });
  // levels 2-3: which part moves? the child rings the moving part on the picture (the year design asks it)
  const moves = order(rng, b.ROR_SIG.slice());
  const ms = lv === 2 ? 108 : 88;
  const ring = lv === 1 ? '' : N.part(2, 'Vilken del rör sig? Ringa in.') + N.rowOf(moves.map((x) => K.card(`<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${N.fig(x.f, ms)}${N.word(x.text)}</div>`, Math.floor((W - 24) / 3), ms + 34, `data-ns-move="${esc(x.del)}"`, 'display:flex;align-items:center;justify-content:center;')).join(''));
  const tail = lv === 1 ? N.part(2, 'Rita en sak du använder varje dag.') + fill('') : lv === 3 ? N.part(3, 'Rita en sak du vill göra bättre. Hur blir den bättre?') + fill('Min uppfinning') : '';
  return { html: page(N.part(1, 'Vad är saken till för? Dra streck.'), mb, ring, tail), meta: { saker: lefts.map((x) => x.id), ...(lv > 1 ? { rorSig: moves.map((x) => x.text) } : {}) },
    extraPages: [tp('Föremål i vardagen', [{ text: 'Läs orden högt. Låt barnen visa med händerna hur saken används och vilken del som rör sig.' }, facit(lefts.map((x) => `${x.text}: ${x.gor}`).join(' · ') + (lv > 1 ? ' · Delen som rör sig: ' + moves.map((x) => `${x.text}: ${x.del}`).join(' · ') : ''))])] };
};

// K-749 Konstruktionsprotokoll: skiss, bygg, testa, förbättra
MODES.bygge = (lv) => {
  const safe = N.safety('Saxar används vid bordet tillsammans med en vuxen.');
  const count = lv > 1 ? N.part(3, 'Hur högt blev tornet? Kryssa en ruta för varje våning.') +
    N.rowOf(Array.from({ length: 12 }, () => K.tick(36, 'data-ns-tick="1"')).join(''), 14, 'justify-content:center') : '';
  const why = lv === 3 ? N.part(4, 'Vad gjorde bygget stadigt? Rita.') + N.drawBox(W, 130, '') : '';
  return { html: page(N.part(1, 'Rita tornet du byggde.'), N.drawBox(W, { 1: 290, 2: 220, 3: 150 }[lv], ''), N.part(2, 'Rita bron mellan två torn.'), N.drawBox(W, { 1: 290, 2: 220, 3: 150 }[lv], ''), count, why, safe), meta: { delar: lv },
    extraPages: [tp('Vi bygger torn och broar', [{ text: 'Barnen bygger av klossar, mjölkpaket eller papper och tejp. Prata om vad som gör ett bygge stadigt: en bred botten, att det tunga ligger längst ner.' }, { label: 'Säkerhet', text: 'Saxar används vid bordet tillsammans med en vuxen.' }])] };
};

/* ================================================================ förskoleklass, SO */
// K-750 Det här är jag och min grupp
MODES.jag = (lv) => {
  const b = B();
  if (lv === 1) {
    return { html: page(N.part(1, 'Rita dig själv.'), N.drawBox(W, 250, 'Det här är jag'), N.part(2, 'Rita din favoritsak och något du kan.'), twoDraw('Min favoritsak', 'Något jag kan', 160), N.part(3, 'Rita något du och en kompis har gemensamt.'), fill('Jag och en kompis')), meta: {},
      extraPages: [tp('Jag och min kompis: lika och olika', [{ text: 'Läs uppgifterna högt. Låt barnen berätta om sina bilder för en kompis: vad är likt, vad är olikt?' }])] };
  }
  if (lv === 2) {
    return { html: page(N.part(1, 'Rita dig själv.'), N.drawBox(W, 200, 'Det här är jag'), N.part(2, 'Ringa in färgen på ditt hår och dina ögon.'), swatchRow('Mitt hår är', b.HAR, b.HAR_FARG), swatchRow('Mina ögon är', b.OGON, b.OGON_FARG),
      N.part(3, 'Rita något du och en kompis har gemensamt.'), fill('Jag och en kompis')), meta: {},
    extraPages: [tp('Jag och min kompis: lika och olika', [{ text: 'Barnen ringar in den färg som passar bäst. Finns inte färgen, ringar barnet in ”annan färg” och målar eller skriver sin egen färg där.' }])] };
  }
  return { html: page(N.part(1, 'Rita dig själv och skriv ditt namn.'), N.drawBox(W, 170, 'Det här är jag'), N.field('Jag heter', W), N.part(2, 'Skriv klart meningarna.'),
    b.JAG_MENINGAR.map((s) => N.field(s, W, 44)).join('<div style="height:4px"></div>'), N.part(3, 'Rita något du och en kompis har gemensamt.'), fill('')), meta: {},
  extraPages: [tp('Jag och min kompis: lika och olika', [{ text: 'Barnen skriver klart meningarna. Den som inte kan skriva alla ord än får säga meningen och skriva det första ordet.' }])] };
};

// K-751 Barnkonventionen: rättigheter för alla barn
MODES.rattigheter = (lv, rng) => {
  const b = B(), n = { 1: 6, 2: 8, 3: 5 }[lv];
  const rows = pick(rng, b.RATT, n, (x) => x.r, [true, false], 2).map((x) => ({ f: x.f, text: x.text, key: x.r ? 0 : 1 }));
  const tail = lv === 3 ? N.part(2, 'Vilken rättighet är viktigast för dig? Rita och skriv.') + N.drawBox(W, 140, '') + N.field('Den är viktig för att', W, 44) : '';
  return { html: page(N.part(1, 'Är det en rättighet som alla barn har, eller något du vill ha? Kryssa.'), N.sortTable({ cols: b.RATT_COLS, rows, colW: 150, rowH: { 1: 98, 2: 66, 3: 66 }[lv], figSize: { 1: 80, 2: 54, 3: 54 }[lv] }), tail),
    meta: { rader: rows.map((r) => r.text) },
    extraPages: [tp('Barnkonventionen', [{ text: 'Barnkonventionen är FN:s konvention om barnets rättigheter. Den är lag i Sverige sedan den 1 januari 2020. Barnkonventionens dag är den 20 november.' }, facit(rows.map((r) => `${r.text}: ${b.RATT_COLS[r.key]}`).join(' · ')), { text: 'En rättighet har alla barn, var de än bor. Det man vill ha är inte en rättighet, även om det är roligt att få.', small: true }])] };
};

/* ================================================================ åk 1, NO */
// G1-769 Svampens delar: titta men smaka aldrig (drawings: the five mushroom and plant drawings)
MODES.svamp = (lv, rng) => {
  const b = B();
  const keys = [1, 2, 3];
  const diagram = numbered('svamp', lv === 3 ? 156 : 190, [[50, 22], [50, 52], [50, 80]]);
  const ix = order(rng, keys.map((k) => k - 1));
  const left = lv === 1 ? wordNum(ix.map((i) => b.SVAMP_DELAR[i]), ix.map((i) => keys[i]), 'd', 300) : `<div style="display:flex;flex-direction:column;gap:10px;width:420px">${b.SVAMP_DELAR.map((_, i) => N.field(String(i + 1), 420, lv === 3 ? 40 : 46, 28)).join('')}${bank(ix.map((i) => b.SVAMP_DELAR[i]), 420)}</div>`;
  const picked = pick(rng, b.SVAMP_SORT, lv === 3 ? 4 : 5, (x) => x.k, [0, 1], b.SVAMP_MIN || 2);
  // opt-in (German page): the four or five things in a free order, so that no one answer shape comes back on most copies
  const rows = (b.SVAMP_SHUFFLE ? rng.shuffle(picked.slice()) : picked).map((x) => ({ f: x.f, text: x.text, key: x.k }));
  const why = lv === 3 ? N.part(3, 'Varför smakar man aldrig på en svamp man hittar? Skriv.') + N.writeRows(2, W, 42) : '';
  return { html: page(N.part(1, lv === 1 ? 'Skriv rätt siffra vid ordet.' : 'Skriv svampens delar.'), N.rowOf(diagram + left, 24, 'align-items:center;justify-content:center'),
    N.part(2, 'Är det en svamp eller en växt? Kryssa.'), N.sortTable({ cols: ['svamp', 'växt'], rows, colW: 130, rowH: lv === 3 ? 58 : 64, figSize: lv === 3 ? 52 : 58 }), why, N.safety('Titta, rör inte, smaka aldrig på svamp.')),
  meta: { rader: rows.map((r) => r.text), slots: rows.filter((r) => r.f.slot).map((r) => r.f.slot) },
  extraPages: [tp('Svampar i skogen', [{ text: 'En svamp är varken en växt eller ett djur. Många svampar har hatt och fot, och skivor eller rör under hatten.' }, facit('1 hatt · 2 skivor · 3 fot · ' + rows.map((r) => `${r.text}: ${r.key ? 'växt' : 'svamp'}`).join(' · ') + (lv === 3 ? ' · Varför smakar man aldrig på en svamp man hittar? Den kan vara giftig.' : '')), { label: 'Säkerhet', text: 'Titta, rör inte, smaka aldrig. Barnen tvättar händerna om de har rört en svamp.' }])] };
};

// G1-770 Stationsprotokoll: sinnena
MODES.sinnen = (lv, rng) => {
  const b = B();
  const st = b.STATIONER.map((s, i) => {
    const head = `<div style="display:flex;flex-direction:column;align-items:center;gap:2px;width:96px">${N.fig(s.f, 58)}${N.word(s.sinne)}</div>`;
    let body;
    if (lv === 1) body = N.drawBox(260, 108, 'Jag tror') + N.drawBox(260, 108, 'Det var');
    else if (lv === 2) body = `<div data-ns-ring="${esc(s.sinne)}" style="display:flex;gap:8px;align-items:center">${N.sent('Ringa in:', 90)}${rng.shuffle(s.gissa.slice()).map((g) => K.card(`<div style="display:flex;flex-direction:column;align-items:center">${N.fig(g.f, 54)}${N.word(g.text)}</div>`, 120, 98, 'data-ns-choice="1"', 'display:flex;align-items:center;justify-content:center;')).join('')}</div>`;
    else body = `<div style="display:flex;flex-direction:column;gap:6px">${N.field('Jag tror att det är', 540, 44)}${N.field('Det var', 540, 44)}</div>`;
    return K.card(head + body, W, lv === 1 ? 128 : 116, '', 'display:flex;align-items:center;gap:12px;padding:0 10px;');
  }).join('');
  return { html: page(N.part(1, lv === 2 ? 'Vad tror du att det är? Ringa in en bild vid varje station.' : 'Vad tror du att det är? Vad var det?'), st, N.safety('Smaka bara på det som läraren ger dig.')), meta: { stationer: 4 },
    extraPages: [tp('Sinnesstationer', [{ text: 'Fyra stationer: lukta i burkar, smaka med förbundna ögon, känna i en påse och lyssna på burkar som skallrar eller skvalpar (en tärning, gem och vatten i burkar med lock). Vid varje station använder barnen bara ett sinne.' }, { text: 'Det finns inget rätt svar på bladet: barnen gissar först och ser sedan vad det var.', small: true }, { label: 'Säkerhet', text: 'Kontrollera allergier med vårdnadshavarna före smakstationen. Inga nötter, bara frukt och bröd.' }])] };
};

// G1-771 Tallriksmodellen: lägg upp en lunch
MODES.tallrik = (lv, rng) => {
  const b = B();
  const plate = `<div style="display:flex;align-items:center;gap:18px;width:${W}px">${N.fig({ sym: 'tallrik' }, lv === 2 ? 190 : lv === 3 ? 140 : 170)}<div style="display:flex;flex-direction:column;gap:8px">${b.TALLRIK_DELAR.map((d, i) => `<div style="display:flex;align-items:center;gap:8px">${K.num(i + 1)}${N.word(d)}</div>`).join('')}</div></div>`;
  const rows = () => (lv === 3 ? pick(rng, b.MAT, 4, (x) => x.del, [0, 1, 2], 1) : order(rng, [0, 1, 2].flatMap((k) => take(rng, b.MAT.filter((x) => x.del === k), 2)))).map((x) => ({ f: x.f, text: x.text, key: x.del }));
  const byDel = (k) => b.MAT.filter((x) => x.del === k).map((x) => x.text).join(', ');
  if (lv === 2) {
    const ws = order(rng, [0, 1, 2].map((k) => take(rng, b.MAT.filter((x) => x.del === k), 1)[0]));
    return { html: page(N.part(1, 'Titta på tallriken.'), plate, N.part(2, 'Skriv något att äta på varje del av tallriken.'), bank(order(rng, b.MAT.map((x) => x.text))), [0, 1, 2].map((i) => N.field(`${i + 1}`, W, 46, 26)).join(''),
      N.part(3, 'Ringa in en dryck till maten.'), N.ringRow('Jag dricker:', b.DRYCK, { figSize: 64 })),
    meta: { ord: ws.map((x) => x.text) },
    extraPages: [tp('Tallriksmodellen', [{ text: 'Livsmedelsverkets tallriksmodell: ungefär halva tallriken grönsaker, en del potatis, pasta, ris eller bröd och en del fisk, kött, ägg eller bönor. Till maten dricker man vatten eller mjölk.' }, facit(`1 grönsaker: ${byDel(0)} · 2 ${b.TALLRIK_DELAR[1]}: ${byDel(1)} · 3 ${b.TALLRIK_DELAR[2]}: ${byDel(2)}`)])] };
  }
  const r = rows();
  // level 3 stays on food: the child plans a lunch of their own on the three parts
  const tail = lv === 3 ? N.part(3, 'Lägg upp din egen lunch: skriv eller rita en mat på varje del. Vad dricker du till?') +
    N.rowOf([0, 1, 2].map((i) => N.drawBox((W - 24) / 3, 86, `${i + 1} ${b.TALLRIK_DELAR[i]}`)).join('')) + N.field('Jag dricker', W, 44) : '';
  return { html: page(N.part(1, 'Titta på tallriken.'), plate, N.part(2, 'Var ska maten ligga? Kryssa 1, 2 eller 3.'), N.sortTable({ cols: ['1', '2', '3'], rows: r, colW: 90, rowH: lv === 3 ? 66 : 58, figSize: lv === 3 ? 54 : 48, headH: 40 }), tail),
    meta: { rader: r.map((x) => x.text) },
    extraPages: [tp('Tallriksmodellen', [{ text: 'Livsmedelsverkets tallriksmodell: ungefär halva tallriken grönsaker, en del potatis, pasta, ris eller bröd och en del fisk, kött, ägg eller bönor.' }, facit(r.map((x) => `${x.text}: ${x.key + 1} ${b.TALLRIK_DELAR[x.key]}`).join(' · ')), ...(lv === 3 ? [{ text: 'Den egna lunchen har inget facit: titta på att det finns något på varje del och att grönsakerna tar halva tallriken.', small: true }] : [])])] };
};

// G1-772 Djurspår i snön (drawings: the hare and the squirrel)
MODES.spar = (lv, rng) => {
  // b.SPAR_LAYOUT (only the German page sets it, 2026-12-16): its own number of tracks and card size a level
  const b = B(), L = b.SPAR_LAYOUT || {}, n = (L.n || { 1: 4, 2: 6, 3: 4 })[lv];
  const lefts = order(rng, take(rng, b.SPAR, n)), rights = order(rng, lefts.slice());
  const mb = N.matchBoard({ lefts: lefts.map((x) => ({ f: x.spar })), rights: rights.map((x) => ({ f: x.f, text: x.djur, key: x.djur })), key: lefts.map((x) => rights.indexOf(x)), cardW: 200, rightW: 250, cardH: (L.cardH || { 1: 112, 2: 100, 3: 100 })[lv], figSize: (L.figSize || { 1: 96, 2: 86, 3: 84 })[lv], gap: 10 });
  const tail = lv === 3 ? N.part(2, 'Välj ett spår. Vart tror du att djuret var på väg? Skriv.') + N.writeRows(2, W, 42) : lv === 1 ? N.part(2, 'Rita ett spår du har sett på skolgården.') + fill('') : '';
  return { html: page(N.part(1, 'Vem har gått här? Dra streck från spåret till djuret.'), mb, tail), meta: { spar: lefts.map((x) => x.djur), slots: lefts.filter((x) => x.f.slot).map((x) => x.f.slot) },
    extraPages: [tp('Spår i snön', [{ text: 'Rävens tassavtryck går på en rak rad. Hunden går hit och dit. Haren hoppar: de stora bakfötterna hamnar framför de små framfötterna. Rådjuret har klövar i två delar. Ekorren hoppar med fötterna bredvid varandra. Fågeln har tre tår framåt och en bakåt.' }, facit(lefts.map((x, i) => `spår ${i + 1}: ${x.djur}`).join(' · '))])] };
};

/* ================================================================ åk 1, SO */
// G1-773 Klassrådsprotokoll
MODES.klassrad = (lv) => {
  const b = B();
  const tally = (lab) => K.card(`${N.word(lab)}${N.drawBox(lv > 1 ? 470 : 530, 62, '')}${lv > 1 ? S.numBox(44) : ''}`, W, 80, '', 'display:flex;align-items:center;gap:12px;padding:0 12px;');
  return { html: page(lv === 3 ? N.rowOf(N.field('Ordförande', (W - 12) / 2) + N.field('Sekreterare', (W - 12) / 2)) : '',
    N.part(1, 'Dagordning'), b.KLASSRAD_PUNKTER.map((p, i) => `<div style="display:flex;gap:8px;align-items:center">${K.tick(26, 'data-ns-tick="1"')}${N.word(p)}</div>`).join(''),
    N.part(2, 'Förslaget'), N.drawBox(W, lv === 3 ? 90 : 120, 'Skriv eller rita förslaget'),
    N.part(3, lv === 1 ? 'Rita ett streck för varje röst.' : 'Rita ett streck för varje röst. Räkna rösterna.'), tally('ja'), tally('nej'),
    N.part(4, lv === 3 ? 'Beslut: vad bestämde klassen?' : 'Ringa in det som fick flest röster.'), lv === 3 ? N.writeRows(2, W, 42) : N.ringRow('Flest röster:', [{ text: 'ja' }, { text: 'nej' }, { text: 'lika många' }], { figSize: 0 })),
  meta: {},
  extraPages: [tp('Klassråd', [{ text: 'Eleverna turas om att vara ordförande och sekreterare. Ordföranden läser dagordningen och bockar av varje punkt, alla får säga sin mening, och sedan röstar klassen. Det som får flest röster blir klassens beslut.' }, { text: 'Den som inte fick sin vilja igenom har ändå blivit lyssnad på. Prata om det.', small: true }])] };
};

// G1-774 Intervjublad: fråga en vuxen (odd copies: a festival; even copies: when the grown-up was little)
MODES.intervju = (lv, rng, ctx) => {
  const b = B(), v = Math.max(1, Number(ctx.seedVariant || ctx.variant || 1));
  const iv = v % 2 ? b.INTERVJU.hogtid : b.INTERVJU.forr;
  // åk 1 writes two lines per answer at level 3: five questions do not fit, so the yes/no question is left out there
  const qs = lv === 3 ? iv.fragor.filter((q) => q !== 'Hade ni mobiltelefon eller dator?') : iv.fragor;
  const qh = Math.floor((560 - qs.length * 40) / qs.length);
  const one = (q) => lv === 1 ? `<div style="display:flex;flex-direction:column;gap:4px">${N.sent(q, W)}${N.drawBox(W, qh, '')}</div>`
    : `<div style="display:flex;flex-direction:column;gap:2px">${N.sent(q, W)}${N.writeRows(lv === 2 ? 1 : 2, W, 42)}</div>`;
  return { html: page(N.rowOf(N.field('Jag frågade', (W - 12) / 2) + `<div style="width:${(W - 12) / 2}px">${K.head(iv.rubrik)}</div>`, 12, 'align-items:flex-end'), qs.map(one).join(''), lv > 1 ? fill(lv === 2 ? 'Rita något som hör till svaret' : 'Rita det mest spännande du fick veta') : ''),
    meta: { intervju: v % 2 ? 'hogtid' : 'forr' },
    extraPages: [tp('Intervjublad', [{ text: 'Barnen tar med bladet hem och frågar en vuxen. Kopia 1 handlar om en högtid, kopia 2 om när den vuxna var liten. Familjer som inte firar någon högtid berättar om en fest eller en tradition hemma.' }, { text: 'Det finns inga rätta svar. I klassen samlar ni svaren: högtiderna på en årscirkel, och förr och nu i en tabell.', small: true }])] };
};

// G1-775 Advent och lucia: symboler (drawings: luciakrona, lussekatt, stjärngosse)
MODES.advent = (lv, rng) => {
  const b = B(), n = { 1: 6, 2: 8, 3: 6 }[lv];
  const rows = order(rng, [0, 1, 2].flatMap((h) => take(rng, b.ADVENT.filter((x) => x.h === h), Math.ceil(n / 3) + (h === 2 && n === 8 ? 0 : 0))).slice(0, n)).map((x) => ({ f: x.f, text: x.text, key: x.h }));
  const tail = lv === 3 ? N.part(2, 'Måla ett ljus för varje adventssöndag som har varit. Skriv vad man gör på lucia.') + N.rowOf(N.fig({ sym: 'adventsljusstake' }, 150) + `<div style="flex:1">${N.field('På lucia', W - 170, 44)}</div>`, 16, 'align-items:center') : '';
  return { html: page(N.part(1, 'Hör det till advent, lucia eller jul? Kryssa.'), N.sortTable({ cols: b.HOGTIDER, rows, colW: 110, rowH: { 1: 92, 2: 72, 3: 60 }[lv], figSize: { 1: 76, 2: 60, 3: 52 }[lv] }), tail),
    meta: { rader: rows.map((r) => r.text), slots: rows.filter((r) => r.f.slot).map((r) => r.f.slot) },
    extraPages: [tp('Advent och lucia', [{ text: 'Advent är de fyra söndagarna före jul: varje söndag tänds ett ljus till. Lucia firas den 13 december med luciatåg, lussekatter och sånger. Jul firas den 24 och 25 december.' }, facit(rows.map((r) => `${r.text}: ${b.HOGTIDER[r.key]}`).join(' · '))])] };
};

// G1-776 Julberättelsen: ordna bilderna (drawings: five scenes)
MODES.julberattelse = (lv, rng) => {
  const b = B(), all = b.JUL;
  const idx = lv === 1 ? [0, 1, 3, 5] : [0, 1, 2, 3, 4, 5];
  const cards = order(rng, idx.map((i) => ({ ...all[i], n: idx.indexOf(i) + 1 })));
  const cw = lv === 1 ? 330 : 216;
  const oc = N.orderCards({ cards: cards.map((c) => ({ f: c.f, text: c.text })), key: cards.map((c) => c.n), cardW: cw, cardH: { 1: 340, 2: 330, 3: 236 }[lv], figSize: { 1: 220, 2: 190, 3: 120 }[lv], cap: 'sent' });
  const tail = lv === 3 ? N.part(2, 'Skriv en mening om bilden du minns bäst.') + N.writeRows(2, W, 42) : '';
  return { html: page(N.part(1, 'I vilken ordning hände det? Skriv 1, 2, 3 …'), oc, tail), meta: { kort: cards.map((c) => c.n), slots: cards.filter((c) => c.f.slot).map((c) => c.f.slot) },
    extraPages: [tp('Julberättelsen', [{ text: 'Läs julevangeliet (Lukas 1–2, de vise männen i Matteus 2) eller en barnbibel högt. Julen är en kristen högtid: kristna firar att Jesus föddes.' }, facit(cards.map((c) => `${c.n}: ${c.text}`).sort().join(' · '))])] };
};

// G1-777 Min skolväg: en karta i huvudet
MODES.karta = (lv) => {
  const b = B();
  const legend = (items) => `<div style="display:flex;gap:14px;flex-wrap:wrap;width:${W}px">${items.map((x) => `<div style="display:flex;align-items:center;gap:6px">${N.fig(x.f, 46)}${N.word(x.text)}</div>`).join('')}</div>`;
  const mapH = { 1: 600, 2: 520, 3: 410 }[lv];
  const map = `<div data-dk-box data-c3-draw="1" class="c3-draw" style="position:relative;width:${W}px;height:${mapH}px">` +
    `<div style="position:absolute;right:16px;top:14px">${N.symHtml('skola', 86)}</div><div style="position:absolute;left:16px;bottom:14px">${N.symHtml('hem', 86)}</div></div>`;
  const items = lv === 1 ? b.KARTA_TECKEN.slice(0, 2) : b.KARTA_TECKEN;
  return { html: page(legend(items), N.part(1, lv === 1 ? 'Rita din väg från hemmet till skolan.' : 'Rita din väg. Måla en röd prick vid en farlig plats och en grön prick vid en trygg plats.'), map,
    lv === 3 ? N.part(2, 'Varför är platsen farlig? Skriv.') + N.writeRows(2, W, 42) : ''), meta: {},
  extraPages: [tp('Min skolväg', [{ text: 'Klassen går en del av skolvägen och stannar vid övergångsställen och korsningar. Sedan ritar barnen sin egen väg som en karta sedd uppifrån.' }, { text: 'Barn som inte vill eller får visa var de bor ritar en påhittad väg.', small: true }, { label: 'Säkerhet', text: 'Ha gärna en vuxen per fem barn under promenaden.' }])] };
};

// G1-778 Fältblad: upptäcktsfärd i närområdet
MODES.naromrade = (lv, rng) => {
  const b = B();
  const items = lv === 1 ? order(rng, b.NAROMRADE.slice()) : order(rng, take(rng, b.NAROMRADE, 6));
  const extra = lv === 1 ? null : (i, w) => K.writeRow(w, 34);
  const list = N.checkList(items.map((x) => ({ f: x.f, text: x.text, long: lv === 1 && x.text.length > 9 })), { cols: lv === 1 ? 3 : 2, cardH: lv === 1 ? 118 : 128, figSize: lv === 1 ? 72 : 76, extra });
  return { html: page(N.part(1, lv === 1 ? 'Pricka av det du ser.' : lv === 2 ? 'Pricka av det du ser. Skriv var du såg det.' : 'Pricka av det du ser. Skriv vad man gör där.'), list,
    N.part(2, 'Rita det mest spännande du såg.'), fill(''), N.safety('Vi går på trottoaren och går bara över gatan vid övergångsställen.')), meta: { saker: items.map((x) => x.text) },
  extraPages: [tp('Upptäcktsfärd i närområdet', [{ text: 'Klassen går en runda i närområdet. Barnen prickar av det de ser och fotograferar gärna.' }, { label: 'Säkerhet', text: 'Ha gärna en vuxen per fem barn. Klassen går på trottoaren och går bara över gatan vid övergångsställen.' }])] };
};

/* ================================================================ the made-Swedish types (M) */
// G1-753 Djuren på vintern
MODES.vinter = (lv, rng) => {
  const b = B(), n = { 1: 6, 2: 9, 3: 6 }[lv];
  const rows = order(rng, [0, 1, 2].flatMap((k) => take(rng, b.VINTER.filter((x) => x.k === k), n / 3))).map((x) => ({ f: x.f, text: x.text, key: x.k }));
  const tail = lv === 3 ? N.part(2, 'Hur klarar ett djur kylan? Skriv om ett djur.') + N.writeRows(2, W, 42) : '';
  return { html: page(N.part(1, 'Hur klarar djuret vintern? Kryssa.'), N.sortTable({ cols: b.VINTER_COLS, rows, colW: 118, rowH: { 1: 100, 2: 70, 3: 64 }[lv], figSize: { 1: 80, 2: 56, 3: 52 }[lv], headH: 56 }), tail),
    meta: { rader: rows.map((r) => r.text) },
    extraPages: [tp('Djuren på vintern', [{ text: 'Flyttfåglar som svalan och grågåsen flyttar söderut. Igelkotten och fladdermusen går i dvala och sover hela vintern. Björnen och grävlingen har vintervila i ett ide och kan vakna när det är milt. Ekorren, älgen, räven, blåmesen och skatan är vakna hela vintern.' }, { text: 'De flesta grågäss flyttar söderut, men några stannar i Skåne.', small: true }, facit(rows.map((r) => `${r.text}: ${b.VINTER_COLS[r.key]}`).join(' · '))])] };
};

// G1-754 Trädets delar: lövträd och barrträd (drawings: björk, ek, lönn, rönn, tall)
MODES.trad = (lv, rng) => {
  const b = B();
  // krona at its bracket, gren at the bare branch's tip, stam, rot, blad at the enlarged leaf (the kit's tree)
  const pts = [[8, 22], [8, 47], [40, 60], [52, 90], [84, 44]];
  const diagram = numbered('trad', { 1: 214, 2: 190, 3: 148 }[lv], pts);
  const ix = order(rng, [0, 1, 2, 3, 4]);
  const left = lv === 1 ? wordNum(ix.map((i) => b.TRAD_DELAR[i]), ix.map((i) => i + 1), 'd', 300) : `<div style="display:flex;flex-direction:column;gap:6px;width:400px">${b.TRAD_DELAR.map((_, i) => N.field(String(i + 1), 400, 38, 28)).join('')}${bank(order(rng, b.TRAD_DELAR.slice()), 400)}</div>`;
  const rows = pick(rng, b.TRAD, lv === 2 ? 5 : 4, (x) => x.k, [0, 1], 2).map((x) => ({ f: x.f, text: x.text, key: x.k }));
  const tail = lv === 3 ? N.part(3, 'Skriv en skillnad mellan lövträd och barrträd.') + N.writeRows(1, W, 42) : '';
  return { html: page(N.part(1, lv === 1 ? 'Skriv rätt siffra vid ordet.' : 'Skriv trädets delar.'), N.rowOf(diagram + left, 20, 'align-items:center;justify-content:center'),
    N.part(2, 'Lövträd eller barrträd? Kryssa.'), N.sortTable({ cols: ['lövträd', 'barrträd'], rows, colW: 130, rowH: { 1: 70, 2: 60, 3: 54 }[lv], figSize: { 1: 60, 2: 54, 3: 48 }[lv] }), tail),
  meta: { rader: rows.map((r) => r.text), slots: rows.filter((r) => r.f.slot).map((r) => r.f.slot) },
  extraPages: [tp('Trädets delar', [{ text: 'Trädet har rot, stam, grenar och en krona med blad. Lövträd tappar sina löv på hösten. De flesta barrträd har barr som sitter kvar på vintern.' }, facit('1 krona · 2 gren · 3 stam · 4 rot · 5 blad · ' + rows.map((r) => `${r.text}: ${r.key ? 'barrträd' : 'lövträd'}`).join(' · '))])] };
};

// G1-764 Vilket träd är det? (drawings: björklöv, björkhänge, rönnlöv, rönnbär, tallkvist)
MODES.arter = (lv, rng) => {
  const b = B();
  const trees = order(rng, take(rng, b.ARTER, lv === 2 ? 5 : 4));
  const names = order(rng, trees.map((t) => t.trad));
  if (lv === 3) {
    const cards = trees.map((t, i) => K.card(`${N.fig(t.blad.f, 70)}${N.fig(t.frukt.f, 70)}<div data-c3-item="t${i + 1}" data-c3-key="${esc(t.trad)}" style="flex:1">${K.writeRow(340, 44)}</div>`, W, 100, '', 'display:flex;align-items:center;gap:12px;padding:0 12px;')).join('');
    return { html: page(N.part(1, 'Vilket träd har bladet och frukten? Skriv trädets namn.'), bank(names), cards, N.part(2, 'Hur ser bladet ut? Skriv om ett blad.'), N.writeRows(2, W, 42)),
      meta: { trad: trees.map((t) => t.trad), slots: trees.flatMap((t) => [t.blad.f, t.frukt.f]).filter((f) => f.slot).map((f) => f.slot) },
      extraPages: [tp('Vilket träd är det?', [facit(trees.map((t) => `${t.blad.text} och ${t.frukt.text}: ${t.trad}`).join(' · '))])] };
  }
  const what = lv === 1 ? 'blad' : 'frukt';
  // the picture alone: the words (björklöv, rönnbär, tallkotte …) carry the tree's name and would give the answer away
  const lefts = trees.map((t) => ({ f: t[what].f }));
  return { html: page(N.part(1, lv === 1 ? 'Från vilket träd kommer bladet? Dra streck.' : 'Från vilket träd kommer frukten eller kotten? Dra streck.'),
    N.matchBoard({ lefts, rights: names.map((t) => ({ text: t })), key: trees.map((t) => names.indexOf(t.trad)), cardW: 260, rightW: 190, cardH: lv === 1 ? 104 : 124, figSize: lv === 1 ? 86 : 104, gap: 12 }),
    lv === 1 ? N.part(2, 'Klistra in eller rita ett blad du hittade.') + fill('') : ''),
  meta: { trad: trees.map((t) => t.trad), slots: lefts.filter((x) => x.f.slot).map((x) => x.f.slot) },
  extraPages: [tp('Vilket träd är det?', [{ text: 'Samla blad, frukter och kottar på en höstpromenad. Smaka aldrig på bär eller frukter ni hittar.' }, facit(trees.map((t) => `${t[what].text}: ${t.trad}`).join(' · '))])] };
};

// G1-765 Vårtecken (drawings: tussilago, blåsippa, vitsippa, videkissar)
MODES.var = (lv, rng) => {
  const b = B(), items = order(rng, b.VAR.slice());
  // levels 2-3: the writing line under the card's picture, the card's full width
  const below = lv === 1 ? null : (i, w) => K.writeRow(w - 4, 34);
  const list = N.checkList(items.map((x) => ({ f: x.f, text: x.text, long: x.text.length > 12 })), { cols: 2, cardH: lv === 1 ? 132 : 132, figSize: lv === 1 ? 92 : 70, below });
  return { html: page(N.part(1, lv === 1 ? 'Pricka av vårtecknen du ser.' : lv === 2 ? 'Pricka av vårtecknen. Skriv var du såg dem.' : 'Pricka av vårtecknen. Skriv när du såg dem.'), list,
    N.part(2, lv === 3 ? 'Rita en blomma och skriv dess namn och var den växte.' : 'Rita en blomma och skriv dess namn.'), fill(''), N.safety('Låt blommorna stå kvar. Vissa vilda blommor är fridlysta.')),
  meta: { slots: items.filter((x) => x.f.slot).map((x) => x.f.slot) },
  extraPages: [tp('Vårtecken', [{ text: 'Tussilago blommar först, ofta på grusiga vägkanter. Blåsippor och vitsippor blommar i skogen. Videkissarna sitter på sälgen.' }, { label: 'Säkerhet', text: 'Barnen låter blommorna stå kvar. Vissa vilda blommor är fridlysta och får inte plockas.' }])] };
};

// G3-719 Vatten som is, vatten och ånga (drawings: ånga ur en kastrull; level 3: isbit i handen, frost på rutan)
MODES.former = (lv, rng) => {
  const b = B();
  // level 3 adds two more (an ice cube in the hand, frost on the window): the level rises from level 1
  const rows = order(rng, b.FORMER.concat(lv === 3 ? b.FORMER_L3 : []).slice()).map((x) => ({ f: x.f, text: x.text, key: x.k }));
  const cols = lv === 2 ? ['fast', 'flytande', 'gas'] : b.FORMER_COLS;
  const tail = lv === 3 ? N.part(2, 'Vad får vatten att frysa? Skriv.') + N.writeRows(2, W, 42) : '';
  return { html: page(N.part(1, lv === 2 ? 'Är vattnet fast, flytande eller gas? Kryssa.' : 'Är det is, vatten eller ånga? Kryssa.'), N.sortTable({ cols, rows, colW: 118, rowH: lv === 3 ? 56 : 96, figSize: lv === 3 ? 48 : 78, headH: 50 }), tail),
    meta: { rader: rows.map((r) => r.text), slots: rows.filter((r) => r.f.slot).map((r) => r.f.slot) },
    extraPages: [tp('Is, vatten och ånga', [{ text: 'Vatten kan vara fast (is), flytande (vatten) och gas (ånga). Is smälter när det blir varmt. Vatten fryser till is när det blir kallt. I åk 1 kallar vi det vita molnet ånga. Att det egentligen är små droppar tar vi upp i åk 2.' }, facit(rows.map((r) => `${r.text}: ${cols[r.key]}`).join(' · ')), { label: 'Säkerhet', text: 'Bara läraren hanterar varmt vatten och kastrullen.' }])] };
};

// G3-736 Telefonen förr och nu (drawings: väggtelefon med vev)
MODES.forrnu = (lv, rng) => {
  const b = B();
  const rows = b.FORR_NU.map((r, ri) => {
    const cards = order(rng, r.bilder.map((x, i) => ({ ...x, n: i + 1 })));
    return `<div style="display:flex;flex-direction:column;gap:4px">${N.word(r.rad)}${N.orderCards({ cards: cards.map((c) => ({ f: c.f, text: c.text })), key: cards.map((c) => c.n), cardW: 216, cardH: lv === 1 ? 172 : 150, figSize: lv === 1 ? 92 : 76, cap: 'sent', id: 'r' + ri })}</div>`;
  });
  const tail = lv === 1 ? '' : N.part(2, lv === 2 ? 'Vad har blivit bättre? Skriv.' : 'Skriv en förändring och varför det blev bättre.') + N.writeRows(lv === 2 ? 1 : 2, W, 42);
  return { html: page(N.part(1, 'Vilken är äldst? Skriv 1 vid den äldsta och 3 vid den nyaste.'), rows.join(''), tail),
    meta: { slots: ['telefon-vev'] },
    extraPages: [tp('Förr och nu', [{ text: 'Telefonen: först väggtelefonen med vev, sedan telefonen med nummerskiva, i dag mobiltelefonen. Ljuset: stearinljus, fotogenlykta, elektrisk lampa. Cykeln: höghjuling, vanlig cykel, elcykel.' }, facit('1 är den äldsta och 3 den nyaste i varje rad: väggtelefon, nummerskiva, mobil · stearinljus, fotogenlykta, lampa · höghjuling, cykel, elcykel')])] };
};

// G2-700 Vi bygger ett torn som står
MODES.torn = (lv) => {
  const safe = N.safety('Saxar används vid bordet.');
  const h = lv === 1 ? 230 : 170;
  return { html: page(N.part(1, 'Rita en skiss innan du bygger.'), N.drawBox(W, h, 'skiss'), N.part(2, 'Rita tornet när det är klart.'), N.drawBox(W, h, 'tornet'),
    lv > 1 ? (lv === 2 ? N.part(3, 'Hur högt blev tornet? Mät med klossar eller linjal.') + `<div style="display:flex;align-items:center;gap:10px">${K.writeRow(260, 44)}${N.word('högt')}</div>` : N.part(3, 'Hur högt blev tornet?') + `<div style="display:flex;align-items:center;gap:10px">${S.numBox(44)}${N.word('centimeter högt')}</div>`) : '',
    lv === 3 ? N.part(4, 'Vad gjorde tornet stadigt? Hur kan det bli bättre?') + N.writeRows(2, W, 42) : '', safe), meta: {},
  extraPages: [tp('Ett torn som står', [{ text: 'Eleverna bygger ett så högt torn som möjligt av papper och tejp. Ett torn står stadigt när det har en bred botten och det tunga sitter längst ner.' }, { label: 'Säkerhet', text: 'Saxar används vid bordet.' }])] };
};

// G3-728 Min kropp är min (drawings: the doctor with a grown-up the child knows)
MODES.kropp = (lv, rng) => {
  const b = B(), n = { 1: 4, 2: 6, 3: 4 }[lv];
  const rows = pick(rng, b.KROPP, n, (x) => x.ok, [true, false], 2);
  const tf = N.tfRows({ rows: rows.map((r) => [r.text, r.ok]), labels: ['okej', 'inte okej'], figs: rows.map((r) => r.f), rowH: { 1: 100, 2: 106, 3: 88 }[lv], figSize: { 1: 86, 2: 88, 3: 72 }[lv], gap: 8 });
  const tail = lv === 1 ? N.part(2, 'Rita en vuxen du kan berätta för.') + fill('') : lv === 3 ? N.part(2, 'Skriv namnen på tre vuxna du kan berätta för.') + N.writeRows(3, W, 40) : '';
  return { html: page(N.part(1, 'Är det okej eller inte okej? Kryssa.'), tf, tail), meta: { rader: rows.map((r) => r.text) },
    extraPages: [tp('Min kropp är min', [{ text: 'Din kropp är din. Du får säga nej till beröring du inte vill ha. Hemligheter som känns fel ska man alltid berätta för en vuxen man litar på.' }, facit(rows.map((r) => `${r.text} ${r.ok ? 'okej' : 'inte okej'}`).join(' · ')), { text: 'Ta upp ämnet lugnt och i helklass. Om ett barn berättar något oroande: anmäl till socialtjänsten (anmälningsplikt).', small: true }])] };
};

// G1-758 Reflexen: syns du i mörkret? (drawings: the four children in the dark)
MODES.reflex = (lv, rng) => {
  const b = B(), cards = order(rng, b.MORKER.slice());
  const oc = N.orderCards({ cards: cards.map((c) => ({ f: c.f, text: c.text })), key: cards.map((c) => c.ord), cardW: 330, cardH: { 1: 300, 2: 236, 3: 226 }[lv], figSize: { 1: 196, 2: 140, 3: 130 }[lv], cap: 'word' });
  const tail = lv === 2 ? N.part(2, 'Rita var reflexerna ska sitta.') + fill('') : lv === 3 ? N.part(2, 'Skriv ett råd till en kompis.') + N.writeRows(2, W, 42) : '';
  return { html: page(N.part(1, 'Vem syns först för bilisten? Skriv 1 vid den som syns först och 4 vid den som syns sist.'), oc, tail), meta: { slots: cards.map((c) => c.f.slot) },
    extraPages: [tp('Reflexen', [{ text: 'En bilist med halvljus ser en person i mörka kläder på ungefär 25 meters håll, men en reflex på ungefär 125 meters håll (NTF). En reflexväst har större reflexyta än en reflex och syns ännu bättre. Reflexen ska hänga i knähöjd och röra sig.' }, facit('1 reflexväst · 2 reflex · 3 ljusa kläder · 4 mörka kläder')])] };
};

// G2-687 Yrken i närområdet
MODES.yrken = (lv, rng) => {
  const b = B(), n = { 1: 4, 2: 6, 3: 4 }[lv];
  const lefts = order(rng, take(rng, b.YRKEN, n)), rights = order(rng, lefts.slice());
  const mb = N.matchBoard({ lefts: lefts.map((x) => ({ f: x.f, text: x.text })), rights: rights.map((x) => ({ text: x.med, key: x.med })), key: lefts.map((x) => rights.indexOf(x)), cardW: 290, rightW: 240, cardH: { 1: 104, 2: 100, 3: 82 }[lv], figSize: { 1: 88, 2: 80, 3: 66 }[lv], gap: 12 });
  const tail = lv === 1 ? N.part(2, 'Rita en person som arbetar nära skolan.') + fill('') : lv === 3 ? N.part(2, 'Fråga någon som arbetar nära skolan.') + N.field('Vad gör du på jobbet?', W, 44) + N.field('Varför är ditt jobb viktigt?', W, 44) : '';
  return { html: page(N.part(1, 'Var arbetar de, eller vad använder de? Dra streck.'), mb, tail), meta: { yrken: lefts.map((x) => x.text) },
    extraPages: [tp('Yrken i närområdet', [facit(lefts.map((x) => `${x.text}: ${x.med}`).join(' · '))])] };
};

// G2-695 Vi är rädda om närområdet: skräpplockning
MODES.skrap = (lv) => {
  const b = B();
  const rows = b.SKRAP.map((s) => K.card(`<div style="width:110px">${N.word(s)}</div>${N.drawBox(lv === 1 ? 500 : 430, 58, '')}${lv > 1 ? S.numBox(44) : ''}`, W, 72, '', 'display:flex;align-items:center;gap:12px;padding:0 12px;')).join('');
  return { html: page(N.part(1, lv === 1 ? 'Rita ett streck för varje sak du plockar upp.' : 'Rita ett streck för varje sak du plockar upp. Räkna och skriv hur många.'), rows,
    lv === 3 ? N.part(2, 'Hur kan det bli mindre skräp på skolgården? Skriv ett förslag.') + N.writeRows(2, W, 42) : '', N.safety('Alla bär handskar. Glas och sprutor plockas bara av en vuxen.')), meta: {},
  extraPages: [tp('Skräpplockning', [{ text: 'Klassen plockar skräp på skolgården och sorterar det. Prata om var skräpet kom ifrån och hur det kan bli mindre.' }, { label: 'Säkerhet', text: 'Alla bär handskar. Glas och sprutor plockas bara av en vuxen.' }])] };
};

// G1-756 Min tidslinje
MODES.tidslinje = (lv) => {
  const b = B(), n = b.TIDSLINJE.length;
  const bw = Math.floor((W - (n - 1) * 8) / n);
  // the age at birth is printed (0 år): a child writes only the ages that are not known by everyone
  const age = (i) => (i === 0 ? `<div style="display:flex;align-items:center;gap:4px;height:44px">${N.word('0 år')}</div>` : `<div style="display:flex;align-items:center;gap:4px">${S.numBox(36)}${N.word('år')}</div>`);
  const box = (s, i) => `<div style="display:flex;flex-direction:column;gap:4px;width:${bw}px">${N.drawBox(bw, lv === 3 ? 150 : 190, '')}${N.sent(s, bw)}${lv > 1 ? age(i) : ''}${lv === 3 ? K.writeRow(bw, 36) : ''}</div>`;
  return { html: page(N.part(1, lv === 1 ? 'Rita eller klistra in en bild i varje ruta.' : lv === 2 ? 'Rita i rutorna. Skriv hur gammal du var.' : 'Rita, skriv hur gammal du var och skriv ett ord om året.'),
    `<div style="display:flex;gap:8px;width:${W}px">${b.TIDSLINJE.map((s, i) => box(s, i)).join('')}</div>`,
    `<div data-dk-box style="width:${W}px;height:6px;background:#146B5E;border-radius:3px"></div>`,
    N.rowOf(['förr', 'nu'].map((w) => N.word(w)).join(''), 0, 'justify-content:space-between'),
    N.part(2, 'Framtid: Det här vill jag göra när jag blir stor.'), fill('')), meta: {},
  extraPages: [tp('Min tidslinje', [{ text: 'Barnen ritar, eller klistrar in ett foto om de vill. Barn som inte har foton ritar. Ingen behöver visa något hemifrån. Tala om orden förr, nu och framtid.' }])] };
};

// G3-710 Jul, id och chanukka (drawings: adventsstjärna, moské, eidkort, chanukkia, dreidel, sufganiot, familj)
MODES.fest = (lv, rng) => {
  const b = B(), ks = lv === 1 ? [0, 1, 2] : [0, 1, 2, 3];
  const cols = b.FEST_COLS.slice(0, ks.length);
  const rows = order(rng, ks.flatMap((k) => take(rng, b.FEST.filter((x) => x.k === k), 2))).map((x) => ({ f: x.f, text: x.text, key: x.k, long: x.text.length > 16 }));
  const tail = lv === 3 ? N.part(2, 'Skriv en likhet mellan högtiderna.') + N.writeRows(2, W, 42) : '';
  return { html: page(N.part(1, lv === 1 ? 'Hör det till jul, id eller chanukka? Kryssa.' : 'Hör det till jul, id eller chanukka, eller finns det i alla tre? Kryssa.'), N.sortTable({ cols, rows, colW: 92, rowH: { 1: 92, 2: 74, 3: 56 }[lv], figSize: { 1: 76, 2: 60, 3: 48 }[lv] }), tail),
    meta: { rader: rows.map((r) => r.text), slots: rows.filter((r) => r.f.slot).map((r) => r.f.slot) },
    extraPages: [tp('Jul, id och chanukka', [{ text: 'Jul är en kristen högtid då man firar att Jesus föddes. Id al-fitr firas när fastemånaden ramadan är slut. Man önskar varandra Eid mubarak, välsignad id. Chanukka är en judisk ljusfest som varar i åtta dagar. Man äter mat som är stekt i olja, till exempel munkar med sylt (sufganiot).' }, facit(rows.map((r) => `${r.text}: ${cols[r.key]}`).join(' · '))])] };
};

/** the modes whose page names a drawing to make */
// art batch 1 (2026-12-10): every drawing the twelve waiting modes named is installed (colour-art overlay, theme
// sachunterricht) and wired; no mode waits any more. A new { slot } in a bank needs its mode here again.
const WAITS = new Set([]);
module.exports = { MODES, WAITS };
