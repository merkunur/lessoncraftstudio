/**
 * noso-sv-2-modes.js — the pages of Batch NOSO-2 (Swedish NO and SO, åk 2, 2026-12-10).
 * One mode per type: mode(level, rng) -> { html, meta, extraPages }. Level 1 is a picture page the teacher reads aloud
 * (tick, number, draw), level 2 asks for words, level 3 for a sentence (the YEAR-DESIGN record of each lesson).
 * The banks are data/noso/noso-sv-2.js. A mode whose bank names a drawing to make ({ slot }) WAITS (WAITS below): it is
 * built complete, its slots named by the PICTURES.json names, and is not published before the drawings exist.
 */
'use strict';
const path = require('path');
const N = require('./noso-sv-2-kit.js');
const S2 = require('./su-de-2-kit.js');
const S3 = require('./su-de-3-kit.js');
const { K, W, esc, S } = N;
const B = () => require(path.join(__dirname, '..', '..', 'data', 'noso', 'noso-sv-2.js'));

/* ---------------------------------------------------------------- helpers */
const take = (rng, pool, n) => rng.shuffle(pool.slice()).slice(0, n);
/** n items, at least `min` of each answer kind, placed so that NO ROW tells its answer over the copies: the kinds' counts are
 *  drawn so each kind is as likely as the other (two kinds: a count and its complement equally often), the kind of each row
 *  is a uniform order of those counts (two kinds: one that shows no pattern, when there is one), and each row then takes a
 *  random item of its kind. (The NOSO-1 picker set the first rows to one of each kind and moved them by a fixed walk, so a
 *  row could carry the same answer in 100% of copies: measured 2026-12-10, religion row 1 never «kristendom».) */
function pick(rng, pool, n, kindOf, kinds, min = 1) {
  const by = kinds.map((k) => rng.shuffle(pool.filter((x) => kindOf(x) === k)));
  const avail = by.map((l) => l.length);
  n = Math.min(n, avail.reduce((a, c) => a + c, 0));
  let seq;
  if (kinds.length === 2) {
    const lo = Math.max(min, n - avail[1]), hi = Math.min(avail[0], n - min);
    const counts = []; for (let c = lo; c <= hi; c++) counts.push(c);
    const c0 = counts.length ? rng.pick(counts) : Math.min(avail[0], n - Math.min(avail[1], n));
    const all = [];
    for (let m = 0; m < (1 << n); m++) { const bits = Array.from({ length: n }, (_, i) => (m >> i) & 1); if (bits.filter(Boolean).length === c0) all.push(bits); }
    const calm = all.filter((bits) => !K.patterned(bits.map((x) => x === 1)));
    seq = rng.pick(calm.length ? calm : all).map((x) => (x === 1 ? 0 : 1));
  } else {
    const cnt = kinds.map(() => 0);
    const want = rng.shuffle(kinds.map((k, i) => i));
    for (const i of want) { const t = Math.min(min, avail[i]); cnt[i] += t; }
    let total = cnt.reduce((a, c) => a + c, 0);
    for (let guard = 0; total < n && guard < 99; guard++) for (const i of rng.shuffle(want.slice())) if (total < n && cnt[i] < avail[i] && cnt[i] === Math.min(...cnt.filter((c, j) => cnt[j] < avail[j]))) { cnt[i]++; total++; }
    seq = rng.shuffle(cnt.flatMap((c, i) => Array(c).fill(i)));
  }
  const at = kinds.map(() => 0);
  return seq.map((i) => by[i][at[i]++]);
}
/** the words beside a numbered drawing, never printed in the order of their numbers (that would hand out the key) */
function unsorted(rng, ws, num) { for (let t = 0; t < 99; t++) { const o = rng.shuffle(ws.slice()); if (o.length < 3 || o.some((w, i) => i && num(w) < num(o[i - 1]))) return o; } return ws.slice().reverse(); }
const page = (...parts) => parts.filter(Boolean).join('');
const tp = (title, parts) => N.teacherPage(title, parts);
const facit = (text) => ({ label: 'Facit', text });
const saf = (text) => ({ label: 'Säkerhet', text });
const fill = (lab = '') => N.drawBox(W, '100%', lab, 'flex:1;min-height:110px');
const lines = (n, h = 40) => N.writeRows(n, W, h);
const joinF = (pairs) => pairs.map(([a, b]) => `${String(a).replace(/\.$/, '')}: ${b}`).join(' · ');
/** the copy being built (noso-sv-2.js sets it): the story, the chain and the side of a right picture follow it, so two copies
 *  of a page never tell the same thing in the same place */
let COPY = { v: 1, level: 2 };
const setCopy = (v, level) => { COPY = { v: Number(v) || 1, level: Number(level) || 2 }; };
const turn = (list, k = 0) => list[(COPY.v + COPY.level + k) % list.length];
/** two picture cards, the right one first or second in turn */
const sides = (right, wrong, k = 0) => ((COPY.v + k) % 2 ? [wrong, right] : [right, wrong]);
/** the sentences that do not name an item sorted on the same page (a sentence «Potatis odlas i Sverige.» would answer the
 *  row «potatis»); a pool too small to fill its rows keeps only what is needed */
function without(pool, words, n) {
  const names = words.map((w) => String(w).toLowerCase().replace(/ \(.*$/, ''));
  const hit = (s) => { const t = ' ' + s.toLowerCase().replace(/[.,?!]/g, ' ') + ' '; return names.some((w) => (w.length <= 3 ? new RegExp(` ${w}(e?n|e?t|a|ar)? `).test(t) : t.includes(' ' + w.replace(/[ae]$/, '')))); };
  const free = pool.filter((x) => !hit(x[0]));
  if (free.length >= n && free.some((x) => x[1]) && free.some((x) => !x[1])) return free;
  throw new Error('noso-sv-2: too few sentences that do not name a sorted item (' + words.join(', ') + ')');
}
const named = (rows) => rows.map((r) => r.text);

/** a sort table from a bank: rows = pick(n), key = the column index */
function sortPart(rng, pool, cols, n, kOf, o = {}) {
  const kinds = cols.map((c, i) => i);
  const rows = pick(rng, pool, n, kOf, kinds, o.min || 1).map((x) => ({ f: x.f, text: x.text, key: kOf(x), long: !!o.long }));
  return { rows, html: N.sortTable({ cols, rows: o.noText ? rows.map((r) => ({ ...r, text: '' })) : rows, colW: o.colW || 96, rowH: o.rowH || 66, figSize: o.figSize || 54, headH: o.headH || 40, gap: o.gap || 6 }),
    key: joinF(rows.map((r) => [r.text, cols[r.key]])) };
}
/** true/false sentences: n of them, at least one of each */
function tfPart(rng, pool, n, labels = ['sant', 'falskt'], o = {}) {
  const rows = pick(rng, pool, n, (x) => (x[1] ? 1 : 0), [1, 0], 1);
  return { rows, html: N.tfRows({ rows: rows.map((r) => [r[0], r[1]]), labels, rowH: o.rowH || 52, gap: o.gap || 6, id: o.id || 's' }),
    key: rows.map((r) => (r[1] ? labels[0] : labels[1])).join(', ') };
}
/** a question with ticked options (S2.choose shuffles the options) */
function askPart(rng, q, id, dir = 'col', w = W) { return { html: S2.choose(q.q, q.opts, q.right, id, rng, dir, 22, w), key: q.opts[q.right] }; }
/** number cards: seq = the items in their true order; printed in a mixed order; key = each card's place */
function orderPart(rng, seq, o) {
  const n = seq.length, p = S.mix(rng, n);
  const cards = p.map((i) => seq[i]);
  // cap 'none': the picture alone (a caption would give the order away, e.g. «dag 3»)
  if (o.cap === 'none') return { html: `<div style="display:flex;justify-content:space-between;width:${W}px">` + cards.map((c, j) => K.card(`${N.fig(c.f, o.figSize)}<div data-c3-item="${o.id || 'n'}${j + 1}" data-c3-key="${p[j] + 1}" style="display:flex;justify-content:center">${S.numBox()}</div>`, o.cardW, o.cardH, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 8px 10px;')).join('') + '</div>', key: seq.map((x, i) => `${i + 1} ${x.text}`).join(', ') };
  return { html: N.orderCards({ cards, key: p.map((i) => i + 1), cardW: o.cardW, cardH: o.cardH, figSize: o.figSize, cap: o.cap || 'word', id: o.id || 'n' }), key: seq.map((x, i) => `${i + 1} ${x.text}`).join(', ') };
}
/** sentences to number in their order (no picture): key = each sentence's place */
function stepPart(rng, steps, id = 'n', h = 50) {
  const n = steps.length; let p = S.mix(rng, n); for (let g = 0; p[n - 1] === 0 && g < 9; g++) p = S.mix(rng, n);
  return { html: `<div style="display:flex;flex-direction:column;gap:6px">${p.map((i, j) => S2.numRow(N.sent(steps[i], W - 120), i + 1, id + (j + 1), h)).join('')}</div>`, key: steps.map((s, i) => `${i + 1} ${s}`).join(' · ') };
}
/** a matching board: pairs [{ l: {f?, text}, r: {text} }] */
function matchPart(rng, pairs, o = {}) {
  const n = pairs.length, perm = S.mix(rng, n);
  return { html: N.matchBoard({ lefts: pairs.map((p) => p.l), rights: perm.map((i) => pairs[i].r), key: pairs.map((_, i) => perm.indexOf(i)), cardW: o.cardW || 250, rightW: o.rightW || 230, cardH: o.cardH || 70, figSize: o.figSize || 54, gap: o.gap || 8, id: o.id || 'v' }),
    key: joinF(pairs.map((p) => [p.l.text, p.r.text])) };
}
/** a figure with numbered parts: html of the drawing and number badges at points (% of the box); the words beside it with a box for the number */
function numbered(figHtml, w, h, points) {
  return `<div data-dk-box style="position:relative;width:${w}px;height:${h}px;flex-shrink:0">${figHtml}` +
    (points.some((p) => p.length > 2) ? `<svg width="${w}" height="${h}" viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;left:0;top:0">${points.map(([x, y, tx, ty]) => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="#146B5E" stroke-width="1.6"/><circle cx="${tx}" cy="${ty}" r="1.8" fill="#146B5E"/>`).join('')}</svg>` : '') +
    points.map(([x, y], i) => `<span data-ns-pt="${i + 1}" style="position:absolute;left:${Math.round(x * w / 100) - 14}px;top:${Math.round(y * h / 100) - 14}px;width:28px;height:28px;border-radius:50%;background:#146B5E;color:#fff;font-family:'Baloo 2',cursive;font-weight:800;font-size:18px;line-height:28px;text-align:center;border:2px solid #fff">${i + 1}</span>`).join('') + '</div>';
}
function wordBoxes(words, keys, id, w, h = 52, gap = 8) {
  return `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${w}px">` + words.map((t, i) => K.card(`${N.word(t)}<div data-c3-item="${id}${i + 1}" data-c3-key="${esc(String(keys[i]))}">${S.numBox(38)}</div>`, w, h, '', 'display:flex;align-items:center;justify-content:space-between;padding:0 12px;')).join('') + '</div>';
}
const figBox = (f, s) => N.fig(f, s);

const MODES = {};
const WAITS = new Set();   // every drawing exists since 2026-12-21 (art batches 2a and 2b)

/* ================================================================ NEW: NO åk 2 */

// G2-742 Artjakt i skogen: fältblad med bildnyckel (sv-no-2-039)
MODES.artjakt = (lv, rng) => {
  const b = B(), C = b.SKOG_COLS;
  const safe = N.safety('Smaka aldrig på bär eller svampar i skogen. Släpp smådjuren där du hittade dem.');
  const T = [{ text: 'Gå ut i skogen i små grupper. Barnen letar efter arterna på bildnyckeln och prickar av det de hittar. Prata om att svampar inte är växter.' },
    saf('Barnen smakar aldrig på bär eller svampar. Alla smådjur släpps där de hittades. Gör fästingkoll efter skogen.')];
  if (lv === 1) {
    const items = take(rng, b.SKOG_ARTER, 8);
    return { html: page(N.part(1, 'Bildnyckel: pricka av varje art du hittar i skogen.'), N.checkList(items, { cols: 2, cardH: 74, figSize: 60, gap: 8 }), N.part(2, 'Rita den art du tyckte bäst om.'), fill(), safe),
      meta: { arter: items.map((x) => x.text) }, extraPages: [tp('Artjakt i skogen', T)] };
  }
  if (lv === 2) {
    const s = sortPart(rng, b.SKOG_ARTER, C, 6, (x) => x.k, { colW: 92, rowH: 60, figSize: 50 });
    return { html: page(N.part(1, 'Är det ett träd, en annan växt, ett djur eller en svamp? Kryssa.'), s.html, N.part(2, 'Skriv namnet på en art ni hittade i skogen.'), N.field('Vi hittade:', W, 44), fill('Rita en art ni hittade.'), safe),
      meta: { arter: s.rows.map((r) => r.text) }, extraPages: [tp('Artjakt i skogen', [facit(s.key), ...T])] };
  }
  const s = sortPart(rng, b.SKOG_ARTER, C, 4, (x) => x.k, { colW: 92, rowH: 58, figSize: 48 });
  const t = tfPart(rng, without(b.SKOG_SANT, named(s.rows), 3), 3);
  return { html: page(N.part(1, 'Är det ett träd, en annan växt, ett djur eller en svamp? Kryssa.'), s.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Vilken art hittade ni flest av? Skriv en mening.'), lines(2), safe),
    meta: { arter: s.rows.map((r) => r.text), meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Artjakt i skogen', [facit(s.key + ' · ' + t.key), ...T])] };
};

// G2-743 Smådjur i gräset: håv och lupp (sv-no-2-054)
MODES.smadjur = (lv, rng) => {
  const b = B(), C = b.SMADJUR_COLS;
  const safe = N.safety('Var varsam med djuren. Släpp dem där du hittade dem.');
  const T = [{ text: 'Barnen letar i gräset med håv och lupp, tittar på djuren i en burk med lufthål och räknar benen. En insekt har sex ben, en spindel åtta. Daggmaskar, sniglar och snäckor har inga ben. På bilderna syns djuren uppifrån, så att alla ben går att räkna.' }, saf('Var varsam med djuren och släpp alla där de hittades. Burken har lufthål och står i skuggan.')];
  const legs = (n, h = 66, fs = 56) => { const it = pick(rng, b.SMADJUR, n, (x) => x.ben, [6, 8, 0], 1).slice(0, n); return { it, html: `<div style="display:flex;flex-direction:column;gap:6px">${it.map((x, i) => S2.numRow(`${N.fig(x.f, fs)}${N.word(x.text)}`, x.ben, 'b' + (i + 1), h, 'ben')).join('')}</div>`, key: joinF(it.map((x) => [x.text, x.ben + ' ben'])) }; };
  if (lv === 1) {
    const items = take(rng, b.SMADJUR, 6);
    const L = legs(3, 70, 58);
    return { html: page(N.part(1, 'Pricka av de smådjur du hittar.'), N.checkList(items, { cols: 2, cardH: 70, figSize: 56, gap: 8 }), N.part(2, 'Räkna benen. Skriv hur många.'), L.html, fill('Rita ett smådjur du såg i luppen.'), safe),
      meta: { djur: items.map((x) => x.text), ben: L.it.map((x) => x.text) }, extraPages: [tp('Smådjur i gräset', [facit(L.key), ...T])] };
  }
  if (lv === 2) {
    const L = legs(3, 58, 48);
    const s = sortPart(rng, b.SMADJUR, C, 4, (x) => (x.ins ? 0 : x.ben === 8 ? 1 : 2), { colW: 128, rowH: 58, figSize: 50, noText: true });
    return { html: page(N.part(1, 'Räkna benen. Skriv hur många.'), L.html, N.part(2, 'Är det en insekt, en spindel eller ett annat smådjur? Kryssa.'), s.html, fill('Rita ett smådjur med alla sina ben.'), safe),
      meta: { ben: L.it.map((x) => x.text), sortera: s.rows.map((r) => r.text) }, extraPages: [tp('Smådjur i gräset', [facit(L.key + ' · ' + s.key), ...T])] };
  }
  const L = legs(3, 60, 48);
  const t = tfPart(rng, b.SMADJUR_SANT, 3);
  return { html: page(N.part(1, 'Räkna benen. Skriv hur många.'), L.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Hur vet du att myran är en insekt? Skriv.'), lines(2), safe),
    meta: { ben: L.it.map((x) => x.text), meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Smådjur i gräset', [facit(L.key + ' · ' + t.key + ' · myran har sex ben'), ...T])] };
};

// G2-744 Mätdagbok: avdunstning (sv-no-2-042)
MODES.avdunst = (lv, rng) => {
  const b = B();
  const safe = N.safety('Smaka inte på vattnet i faten.');
  const T = [{ text: 'Ställ två fat på en ljus plats: ett med kranvatten och ett med saltvatten. Märk vattenytan med en tuschpenna på kanten. Barnen tittar varje dag och ritar ett streck i det lilla fatet på bladet där vattnet är. Det röda märket visar var vattnet var från början. När vattnet har avdunstat ligger saltet kvar i det ena fatet.' }, saf('Barnen smakar inte på vattnet. En vuxen häller upp vattnet.')];
  const diary = (rows) => S3.grid({ head: ['dag', 'kranvatten', 'saltvatten'], rows: rows.map((d) => [N.word(d), N.dishRow(170, 44), N.dishRow(170, 44)]), widths: [140, 260, 260], rowH: 56, headH: 36 });
  const O = (o) => orderPart(rng, b.FAT_ORDNING, { cardW: 154, cardH: 170, figSize: 112, cap: 'none', ...o });
  if (lv === 1) {
    const o = O();
    return { html: page(N.part(1, 'Vattnet försvinner ur fatet. Skriv 1, 2, 3, 4 i rätt ordning.'), o.html, N.part(2, 'Rita fatet som det ser ut i dag.'), fill(), safe),
      meta: { ordning: 'fat' }, extraPages: [tp('Mätdagbok: avdunstning', [facit(o.key), ...T])] };
  }
  if (lv === 2) {
    const q = askPart(rng, b.AVDUNST_FRAGOR[0], 'q1', 'row');
    return { html: page(N.part(1, 'Rita ett streck där vattnet är i fatet varje dag.'), diary(['dag 1', 'dag 2', 'dag 3', 'dag 4', 'dag 5']), N.part(2, 'Kryssa.'), q.html, fill('Så ser fatet med saltvatten ut till sist:'), safe),
      meta: { dagbok: 5 }, extraPages: [tp('Mätdagbok: avdunstning', [facit(q.key), ...T])] };
  }
  const q = askPart(rng, b.AVDUNST_FRAGOR[1], 'q1');
  const t = tfPart(rng, b.AVDUNST_SANT, 3);
  return { html: page(N.part(1, 'Kryssa.'), q.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Vad hände med vattnet i faten? Skriv.'), lines(3), safe),
    meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Mätdagbok: avdunstning', [facit(q.key + ' · ' + t.key), ...T])] };
};

// G2-745 Undersökning: vi filtrerar vatten (sv-no-2-043)
MODES.filter = (lv, rng) => {
  const b = B();
  const safe = N.safety('Drick aldrig vattnet, inte ens när det ser rent ut.');
  const T = [{ text: 'Klipp en petflaska, vänd toppen nedåt och ställ den i en burk. Lägg kaffefilter, sand och grus i lager. Barnen gissar först, häller sedan det smutsiga vattnet genom filtret och ritar före och efter.' }, saf('Det filtrerade vattnet är inte drickbart: bakterier finns kvar. En vuxen klipper flaskan.')];
  const pts = [[30, 18], [32, 37], [61, 54]];
  const fig = (s) => numbered(N.symHtml('n2-filter', s), s, s, pts);
  const parts = (id) => { const ws = unsorted(rng, b.FILTER_DELAR, (w) => b.FILTER_DELAR.indexOf(w)); return { ws, html: wordBoxes(ws, ws.map((w) => b.FILTER_DELAR.indexOf(w) + 1), id, 260), key: b.FILTER_DELAR.map((w, i) => `${i + 1} ${w}`).join(', ') }; };
  const guess = N.ringRow('Jag tror att vattnet blir:', [{ text: 'mycket klarare' }, { text: 'lite klarare' }, { text: 'lika smutsigt' }], { figSize: 0 });
  if (lv === 1) {
    const p = parts('d');
    return { html: page(N.part(1, 'Titta på filtret. Skriv rätt nummer vid varje ord.'), N.rowOf(fig(230) + p.html, 24, 'align-items:center'), N.part(2, 'Gissa först. Ringa in.'), guess, N.part(3, 'Rita vattnet före och efter filtret.'), N.rowOf(N.drawBox((W - 12) / 2, '100%', 'före') + N.drawBox((W - 12) / 2, '100%', 'efter'), 12, 'flex:1;min-height:110px'), safe),
      meta: { delar: p.ws }, extraPages: [tp('Vi filtrerar vatten', [facit(p.key), ...T])] };
  }
  if (lv === 2) {
    const st = stepPart(rng, b.FILTER_STEG, 'n', 46);
    const q = askPart(rng, b.FILTER_FRAGA, 'q1');
    return { html: page(N.part(1, 'Hur bygger du filtret? Skriv 1 till 5 i rätt ordning.'), st.html, N.part(2, 'Kryssa.'), q.html, fill('Rita vattnet efter filtret.'), safe),
      meta: { steg: 5 }, extraPages: [tp('Vi filtrerar vatten', [facit(st.key + ' · ' + q.key), ...T])] };
  }
  const p = parts('d');
  const t = tfPart(rng, b.FILTER_SANT, 3);
  return { html: page(N.part(1, 'Skriv rätt nummer vid varje ord.'), N.rowOf(fig(196) + p.html, 24, 'align-items:center'), N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Varför blir vattnet klarare? Skriv.'), lines(2), safe),
    meta: { delar: p.ws, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Vi filtrerar vatten', [facit(p.key + ' · ' + t.key), ...T])] };
};

// G2-746 Enkla mekanismer i vardagen (sv-no-2-051) — waits for drawings
MODES.mekanism = (lv, rng) => {
  const b = B(), C = b.MEK_COLS;
  const T = [{ text: 'Visa en gungbräda, en kapsylöppnare och en sax (hävstänger), en cykel och en leksaksbil (hjul och axel) och en ramp och en rutschkana (lutande plan). Visa gärna också hur ett spett lyfter en tung sten. En sak kan ha flera mekanismer: cykeln har också hävstänger (bromshandtagen), och skottkärran har både en hävstång och ett hjul med en axel.' }];
  if (lv === 1) {
    const s = sortPart(rng, b.MEKANISMER, C, 5, (x) => x.k, { colW: 118, rowH: 82, figSize: 72, headH: 44 });
    return { html: page(N.part(1, 'Vad är det? Kryssa: hävstång, hjul och axel eller lutande plan.'), s.html, N.part(2, 'Rita en sak som har hjul.'), fill()),
      meta: { saker: s.rows.map((r) => r.text) }, extraPages: [tp('Enkla mekanismer', [facit(s.key), ...T])] };
  }
  if (lv === 2) {
    const s = sortPart(rng, b.MEKANISMER, C, 6, (x) => x.k, { colW: 118, rowH: 66, figSize: 56, headH: 44 });
    return { html: page(N.part(1, 'Vad är det? Kryssa.'), s.html, N.part(2, 'Skriv en sak hemma som har hjul och axel.'), N.field('', W, 44), fill('Rita saken.')),
      meta: { saker: s.rows.map((r) => r.text) }, extraPages: [tp('Enkla mekanismer', [facit(s.key), ...T])] };
  }
  const s = sortPart(rng, b.MEKANISMER, C, 4, (x) => x.k, { colW: 118, rowH: 62, figSize: 52, headH: 44 });
  const t = tfPart(rng, without(b.MEK_SANT, named(s.rows), 3), 3);
  return { html: page(N.part(1, 'Vad är det? Kryssa.'), s.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Hur hjälper en ramp dig? Skriv.'), lines(2)),
    meta: { saker: s.rows.map((r) => r.text), meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Enkla mekanismer', [facit(s.key + ' · ' + t.key + ' · Rampen: det blir lättare att få upp något tungt, man rullar eller skjuter i stället för att lyfta.'), ...T])] };
};

/* ================================================================ NEW: SO åk 2 */

// G2-747 Majoriteten bestämmer: läs omröstningen (sv-so-2-036)
MODES.majoritet = (lv, rng) => {
  const b = B();
  const o = rng.pick(b.OMROSTNING);
  // the winner has MORE THAN HALF of the votes (a majority), the other two 3..6 each and different
  let a, c; do { a = rng.int(3, 6); c = rng.int(3, 6); } while (a === c);
  const w0 = rng.int(a + c + 1, Math.min(14, a + c + 4)), at = rng.int(0, 2);
  const v = [a, c]; v.splice(at, 0, w0);
  const tot = v[0] + v[1] + v[2], mx = Math.max(...v), win = o.val[v.indexOf(mx)];
  const board = K.card(`<div style="display:flex;flex-direction:column;gap:6px;width:100%">${N.sent(o.fraga, W - 40)}${o.val.map((x, i) => `<div style="display:flex;align-items:center;gap:14px"><div style="width:150px">${N.word(x)}</div>${N.tallyHtml(v[i], 38)}</div>`).join('')}</div>`, W, 'auto', 'data-n2-vote="1"', 'padding:10px 16px;');
  const cnt = (i, id) => S2.numRow(N.sent(`Hur många röstade på ${o.val[i]}?`, W - 120), v[i], id, 48);
  const winQ = { q: 'Vad vann omröstningen?', opts: o.val.slice(), right: v.indexOf(mx) };
  const T = [{ text: 'Rösta i klassen med handuppräckning och rita ett streck för varje röst. Prata om att det som får flest röster vinner, och att de som röstade på något annat också får säga vad de tycker (yttrandefrihet). Majoritet betyder mer än hälften. När det finns fler än två förslag kan det som vinner ha färre än hälften av rösterna.' }];
  const meta = { fraga: o.fraga, roster: v.join('-') };
  if (lv === 1) {
    const w = askPart(rng, winQ, 'q1', 'row');
    return { html: page(N.part(1, 'Klassen har röstat. Räkna strecken.'), board, cnt(0, 'c1'), cnt(1, 'c2'), cnt(2, 'c3'), N.part(2, 'Kryssa.'), w.html, fill('Rita det som vann.')),
      meta, extraPages: [tp('Majoriteten bestämmer', [facit(`${o.val[0]} ${v[0]}, ${o.val[1]} ${v[1]}, ${o.val[2]} ${v[2]} · vann: ${win}`), ...T])] };
  }
  const others = S2.numRow(N.sent(`Hur många röstade INTE på ${win}?`, W - 120), tot - mx, 'c4', 48);
  if (lv === 2) {
    // the counts asked never name the winner (a question «… på X?» right under «Vad vann?» would give X away)
    const w = askPart(rng, winQ, 'q1', 'row'); const j = rng.int(0, 2);
    const all = S2.numRow(N.sent('Hur många röstade sammanlagt?', W - 120), tot, 'c4', 48);
    return { html: page(N.part(1, 'Läs omröstningen.'), board, N.part(2, 'Kryssa.'), w.html, N.part(3, 'Räkna.'), cnt(j, 'c1'), all, N.part(4, 'Vad kan klassen göra för dem som röstade på något annat? Skriv.'), lines(2)),
      meta, extraPages: [tp('Majoriteten bestämmer', [facit(`vann: ${win} · ${o.val[j]} ${v[j]} · sammanlagt ${tot} · fråga 4, till exempel: de får välja nästa gång; klassen gör deras förslag en annan dag`), ...T])] };
  }
  const t = tfPart(rng, b.MAJORITET_SANT, 3);
  return { html: page(N.part(1, 'Läs omröstningen.'), board, others, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Varför ska alla få säga vad de tycker? Skriv.'), lines(2)),
    meta: { ...meta, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Majoriteten bestämmer', [facit(`inte ${win}: ${tot - mx} · ${t.key}`), ...T])] };
};

// G2-748 Lika värde: vad gör vi när någon blir illa behandlad? (sv-so-2-038)
MODES.likavarde = (lv, rng) => {
  const b = B();
  const T = [{ text: 'Läs meningarna högt och prata om dem. Alla människor är lika mycket värda oavsett var de kommer ifrån, hur de ser ut eller vad de tror på. Den som blir illa behandlad ska få hjälp: säg ifrån och berätta för en vuxen.' }];
  const sit = (n) => take(rng, b.LIKA_SITUATIONER, n).map((q, i) => askPart(rng, q, 'q' + (i + 1)));
  if (lv === 1) {
    const t = tfPart(rng, b.LIKA_SANT, 4, ['sant', 'falskt'], { rowH: 56 });
    return { html: page(N.rowOf(N.fig({ art: 'recht-gleichbehandlung' }, 120) + `<div style="flex:1;display:flex;align-items:center">${N.sent('Titta på bilden. Vad är lika och vad är olika? Prata med varandra.', W - 160)}</div>`, 16, 'align-items:center'), N.part(1, 'Stämmer det? Kryssa.'), t.html, N.part(2, 'Rita när du hjälper en kompis.'), fill()),
      meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Lika värde', [facit(t.key), ...T])] };
  }
  if (lv === 2) {
    const t = tfPart(rng, b.LIKA_SANT, 3);
    const s = sit(1);
    return { html: page(N.part(1, 'Stämmer det? Kryssa.'), t.html, N.part(2, 'Vad gör du? Kryssa det bästa.'), s[0].html, fill('Rita vad du gör.')),
      meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Lika värde', [facit(t.key + ' · ' + s[0].key), ...T])] };
  }
  const s = sit(2);
  return { html: page(N.part(1, 'Vad gör du? Kryssa det bästa.'), s[0].html, s[1].html, N.part(2, 'Vad kan du säga när någon blir illa behandlad? Skriv.'), lines(3)),
    meta: { fall: s.length }, extraPages: [tp('Lika värde', [facit(s.map((x) => x.key).join(' · ')), ...T])] };
};

// G2-749 Sverige och Norden på kartan (sv-so-2-041)
MODES.norden = (lv, rng) => {
  const b = B(), C = b.NORDEN;
  const letters = {}; rng.shuffle(['A', 'B', 'C', 'D', 'E']).forEach((l, i) => { letters[C[i]] = l; });
  const T = [{ text: 'Norden är Sverige, Norge, Finland, Danmark och Island (och de självstyrande områdena Åland, Färöarna och Grönland). Island ligger långt ut i Atlanten och visas i en egen ruta. Visa var er hemort ligger på kartan.' }];
  const letterBoxes = (ws, id, w) => wordBoxes(ws, ws.map((c) => letters[c]), id, w, 50, 7);
  const q = (i, id, dir = 'row') => askPart(rng, b.NORDEN_FRAGOR[i], id, dir);
  if (lv === 1) {
    const sv = { q: 'Vilken bokstav står på Sverige?', opts: ['A', 'B', 'C', 'D', 'E'], right: ['A', 'B', 'C', 'D', 'E'].indexOf(letters.Sverige) };
    const a = askPart(rng, sv, 'q1', 'row', W - 354), w = askPart(rng, b.NORDEN_FRAGOR[0], 'q2', 'col', W - 354);
    return { html: page(N.part(1, 'Titta på kartan över Norden. Måla Sverige gult.'), N.rowOf(N.nordenHtml(330, letters) + `<div style="display:flex;flex-direction:column;gap:12px;width:${W - 354}px">${a.html}${w.html}</div>`, 24, 'align-items:center'), N.part(2, 'Rita något du vet om ett land i Norden.'), fill()),
      meta: { bokstaver: Object.values(letters).join('') }, extraPages: [tp('Sverige och Norden på kartan', [facit('Sverige: ' + letters.Sverige + ' · ' + w.key), ...T])] };
  }
  if (lv === 2) {
    const ws = unsorted(rng, take(rng, C, 5), (c) => letters[c]);
    const a = q(rng.int(0, 2), 'q1');
    return { html: page(N.part(1, 'Skriv bokstaven för varje land.'), N.rowOf(N.nordenHtml(300, letters) + letterBoxes(ws, 'k', W - 324), 24, 'align-items:center'), N.part(2, 'Kryssa.'), a.html, fill('Rita Sveriges flagga.')),
      meta: { lander: ws }, extraPages: [tp('Sverige och Norden på kartan', [facit(joinF(C.map((c) => [c, letters[c]])) + ' · ' + a.key), ...T])] };
  }
  const ws = unsorted(rng, take(rng, C, 3), (c) => letters[c]);
  const [i1, i2] = take(rng, [0, 1, 2, 3], 2);
  const a = q(i1, 'q1'), c2 = q(i2, 'q2'), d = q(rng.pick([4, 5]), 'q3');
  return { html: page(N.part(1, 'Skriv bokstaven för varje land.'), N.rowOf(N.nordenHtml(250, letters, { lakes: true, fjall: true }) + letterBoxes(ws, 'k', W - 274), 24, 'align-items:center'), N.part(2, 'Kryssa.'), a.html, c2.html, d.html, N.part(3, 'Rita en prick på kartan där du bor. Skriv vad orten heter.'), lines(1)),
    meta: { lander: ws }, extraPages: [tp('Sverige och Norden på kartan', [facit(joinF(ws.map((c) => [c, letters[c]])) + ' · ' + [a, c2, d].map((x) => x.key).join(', ')), ...T])] };
};

// G2-750 Berättelser ur Bibeln: ordna bilderna (sv-so-2-043) — waits for drawings
MODES.bibel = (lv, rng) => {
  const b = B();
  const st = turn(b.BIBEL);
  const seq = st.bilder.map((t, i) => ({ text: t, f: { art: `${st.art}-${i + 1}` } }));
  const T = [{ text: 'Läs eller berätta berättelsen ur Bibeln. Barnen ordnar bilderna och samtalar om vad berättelsen vill säga: skapelsen (allt som finns), Noas ark (i berättelsen lovar Gud att aldrig mer skicka en syndaflod), den förlorade sonen (förlåtelse). Varje blad har en av berättelserna.' }];
  const O = (h, fs, cap) => orderPart(rng, seq, { cardW: 158, cardH: h, figSize: fs, cap });
  const meta = { berattelse: st.namn };
  if (lv === 1) {
    const o = O(244, 120, 'sent');
    return { html: page(N.part(1, `${st.namn}: skriv 1, 2, 3, 4 i rätt ordning.`), o.html, N.part(2, 'Rita din bild från berättelsen.'), fill()),
      meta, extraPages: [tp('Berättelser ur Bibeln', [facit(o.key), ...T])] };
  }
  if (lv === 2) {
    const o = O(232, 92, 'sent');
    const a = askPart(rng, st.fraga, 'q1');
    return { html: page(N.part(1, `${st.namn}: skriv 1, 2, 3, 4 i rätt ordning.`), o.html, N.part(2, 'Kryssa.'), a.html, fill('Rita en bild från berättelsen.')),
      meta, extraPages: [tp('Berättelser ur Bibeln', [facit(o.key + ' · ' + a.key), ...T])] };
  }
  const o = O(232, 92, 'sent');
  return { html: page(N.part(1, `${st.namn}: skriv 1, 2, 3, 4 i rätt ordning.`), o.html, N.part(2, 'Berätta berättelsen med egna ord. Skriv.'), lines(3), fill('Rita en bild från berättelsen.')),
    meta, extraPages: [tp('Berättelser ur Bibeln', [facit(o.key), ...T])] };
};

// G2-751 Religionernas symboler och platser (sv-so-2-044, 045) — waits for drawings
MODES.religion = (lv, rng) => {
  const b = B(), C = b.REL_COLS;
  const T = [{ text: 'Kristendom, islam och judendom: tre religioner med var sin byggnad, helig skrift och högtider. Inom islam avbildar man inte profeten Muhammed: visa aldrig en bild av honom. Månskäran och stjärnan är en vanlig symbol för islam, men alla muslimer ser den inte som en religiös symbol. Id al-fitr firas när fastemånaden ramadan är slut; pesach påminner om när Mose ledde israeliterna ut ur slaveriet i Egypten; sabbaten firas varje vecka från fredag kväll till lördag kväll.' }];
  // an item named by the question or a sentence of the same page is not sorted there
  const s = (n, o, said = '') => sortPart(rng, b.REL_SAKER.concat(lv > 1 ? b.REL_HOGTID : []).filter((x) => !said.toLowerCase().includes(x.text.toLowerCase().replace(/[ae]$/, '').slice(0, 7))), C, n, (x) => x.k, { colW: 112, ...o });
  if (lv === 1) {
    const r = s(5, { rowH: 84, figSize: 74, headH: 44 });
    return { html: page(N.part(1, 'Vilken religion hör bilden till? Kryssa.'), r.html, fill('Rita en byggnad där man ber.')),
      meta: { saker: r.rows.map((x) => x.text) }, extraPages: [tp('Religionernas symboler och platser', [facit(r.key), ...T])] };
  }
  if (lv === 2) {
    const qn = rng.pick(b.REL_FRAGOR), a = askPart(rng, qn, 'q1');
    const r = s(5, { rowH: 64, figSize: 54, headH: 44 }, qn.q + ' ' + qn.opts.join(' '));
    return { html: page(N.part(1, 'Vilken religion hör det till? Kryssa.'), r.html, N.part(2, 'Kryssa.'), a.html, fill('Rita något du vet om en av religionerna.')),
      meta: { saker: r.rows.map((x) => x.text) }, extraPages: [tp('Religionernas symboler och platser', [facit(r.key + ' · ' + a.key), ...T])] };
  }
  const t = tfPart(rng, b.REL_SANT, 3);
  const r = s(4, { rowH: 62, figSize: 52, headH: 44 }, t.rows.map((x) => x[0]).join(' '));
  return { html: page(N.part(1, 'Vilken religion hör det till? Kryssa.'), r.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Berätta om en högtid. Skriv.'), lines(2)),
    meta: { saker: r.rows.map((x) => x.text), meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Religionernas symboler och platser', [facit(r.key + ' · ' + t.key), ...T])] };
};

// G2-752 Kyrkan på hemorten förr i tiden (sv-so-2-046) — waits for drawings
MODES.kyrkan = (lv, rng) => {
  const b = B();
  const safe = N.safety('Gå lugnt tillsammans med en vuxen. Spring inte på kyrkogården.');
  const T = [{ text: 'Besök kyrkan på hemorten. Barnen letar efter dopfunten, predikstolen, kyrkklockan och gamla gravstenar. Förr (för ungefär 150–200 år sedan) bestämde kyrkan och prästen över skolan och söndagarna: prästen höll husförhör och kollade att alla kunde läsa, och alla var tvungna att gå i kyrkan. I dag får alla själva välja. Meningarna på bladet står i nutid, så att barnen måste tänka på innehållet. Besöket är ett studiebesök, ingen gudstjänst.' },
    saf('Barnen går tillsammans med en vuxen, lugnt och tyst, och springer inte på kyrkogården.')];
  const forr = (n) => sortPart(rng, b.KYRKAN_FORR.map(([text, f]) => ({ text, k: f ? 0 : 1 })), b.KYRKAN_COLS, n, (x) => x.k, { colW: 92, rowH: 52, long: true });
  if (lv === 1) {
    return { html: page(N.part(1, 'Pricka av det du hittar i och runt kyrkan.'), N.checkList(b.KYRKAN_SE, { cols: 2, cardH: 96, figSize: 82, gap: 8 }), N.part(2, 'Rita det du tyckte var finast.'), fill(), safe),
      meta: { kyrkan: b.KYRKAN_SE.map((x) => x.text) }, extraPages: [tp('Kyrkan på hemorten', T)] };
  }
  if (lv === 2) {
    const f = forr(4);
    return { html: page(N.part(1, 'Pricka av det du hittar i och runt kyrkan.'), N.checkList(b.KYRKAN_SE.slice(1), { cols: 2, cardH: 78, figSize: 64, gap: 8 }), N.part(2, 'Är det så i dag, eller var det så förr? Kryssa.'), f.html, safe),
      meta: { kyrkan: 4, forr: f.rows.map((x) => x.text) }, extraPages: [tp('Kyrkan på hemorten', [facit(f.key), ...T])] };
  }
  const f = forr(5);
  return { html: page(N.part(1, 'Är det så i dag, eller var det så förr? Kryssa.'), f.html, N.part(2, 'Hur var det i skolan förr? Skriv en mening.'), lines(2), fill('Rita kyrkan på hemorten.'), safe),
    meta: { forr: f.rows.map((x) => x.text) }, extraPages: [tp('Kyrkan på hemorten', [facit(f.key), ...T])] };
};

// G2-753 Natur- och kulturlandskapet runt skolan (sv-so-2-056)
MODES.landskap = (lv, rng) => {
  const b = B(), C = b.LANDSKAP_COLS;
  const safe = N.safety('Gå tillsammans med en vuxen. Stanna innan ni går över en väg.');
  const T = [{ text: 'Naturlandskapet har naturen själv gjort: berg, sjöar, åar och hav. Kulturlandskapet har människor format: åkrar, vägar, hus, broar och stenmurar. Skogen kan vara båda (en planterad skog är kultur), så den sorteras inte. Gå en runda runt skolan och pricka av.' },
    saf('Barnen går tillsammans med en vuxen och stannar innan de går över en väg.')];
  const s = (n, o) => sortPart(rng, b.LANDSKAP, C, n, (x) => x.k, { colW: 110, min: 2, ...o });
  if (lv === 1) {
    const r = s(5, { rowH: 76, figSize: 66 });
    return { html: page(N.part(1, 'Har naturen eller människor gjort det? Kryssa natur eller kultur.'), r.html, N.part(2, 'Rita något runt skolan som människor har byggt.'), fill(), safe),
      meta: { landskap: r.rows.map((x) => x.text) }, extraPages: [tp('Natur- och kulturlandskapet', [facit(r.key), ...T])] };
  }
  if (lv === 2) {
    const r = s(5, { rowH: 64, figSize: 56 });
    const t = tfPart(rng, without(b.LANDSKAP_SANT, named(r.rows), 2), 2);
    return { html: page(N.part(1, 'Natur eller kultur? Kryssa.'), r.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, fill('Rita en sak från kulturlandskapet runt skolan.'), safe),
      meta: { landskap: r.rows.map((x) => x.text), meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Natur- och kulturlandskapet', [facit(r.key + ' · ' + t.key), ...T])] };
  }
  const r = s(4, { rowH: 60, figSize: 52, min: b.LANDSKAP.min || 2 });
  const t = tfPart(rng, without(b.LANDSKAP_SANT, named(r.rows), 3), 3);
  return { html: page(N.part(1, 'Natur eller kultur? Kryssa.'), r.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Skriv två saker i kulturlandskapet runt skolan.'), lines(2), safe),
    meta: { landskap: r.rows.map((x) => x.text), meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Natur- och kulturlandskapet', [facit(r.key + ' · ' + t.key), ...T])] };
};

// G2-754 Pengar förr och nu: från byteshandel till mobilen (sv-so-2-051) — waits for drawings
MODES.pengarforr = (lv, rng) => {
  const b = B();
  const T = [{ text: 'Innan det fanns pengar bytte människor varor med varandra (byteshandel). Sedan kom mynt av silver, senare sedlar, bankkort och i dag betalning med mobilen. Sveriges pengar heter kronor. Sverige hade Europas första sedlar, år 1661.' }];
  const all = b.PENGAR_ORDNING;
  if (lv === 1) {
    const seq = [all[0], all[1], all[2], all[4]];
    const o = orderPart(rng, seq, { cardW: 156, cardH: 214, figSize: 104, cap: 'sent' });
    return { html: page(N.part(1, 'Hur betalade man förr och nu? Skriv 1, 2, 3, 4. Det äldsta är 1.'), o.html, N.part(2, 'Rita hur din familj brukar betala.'), fill()),
      meta: { ordning: seq.map((x) => x.text) }, extraPages: [tp('Pengar förr och nu', [facit(o.key), ...T])] };
  }
  const o = orderPart(rng, all, { cardW: 126, cardH: 216, figSize: 86, cap: 'sent' });
  if (lv === 2) {
    const t = tfPart(rng, b.PENGAR_SANT, 3);
    return { html: page(N.part(1, 'Skriv 1 till 5. Det äldsta är 1.'), o.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, fill('Rita en vara och vad du vill byta den mot.')),
      meta: { ordning: all.map((x) => x.text), meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Pengar förr och nu', [facit(o.key + ' · ' + t.key), ...T])] };
  }
  return { html: page(N.part(1, 'Skriv 1 till 5. Det äldsta är 1.'), o.html, N.part(2, 'Vad är byteshandel? Skriv.'), lines(2), N.part(3, 'Vilket sätt att betala tycker du är bäst? Varför?'), lines(2)),
    meta: { ordning: all.map((x) => x.text), skriv: 2 }, extraPages: [tp('Pengar förr och nu', [facit(o.key + ' · byteshandel: man byter en vara mot en annan vara'), ...T])] };
};

// G2-755 Spår av istiden (sv-so-2-057) — waits for drawings
MODES.istiden = (lv, rng) => {
  const b = B();
  const safe = N.safety('Klättra inte upp på höga stenblock.');
  const T = [{ text: 'För ungefär 20 000 år sedan var hela Sverige täckt av en tjock is. Isen smälte bort långsamt; för ungefär 10 000 år sedan var den borta. Den lämnade spår: flyttblock, rullstensåsar och räfflor i berget. Gå ut och leta efter spår i närområdet.' }, saf('Barnen klättrar inte upp på höga stenblock.')];
  const seq = b.ISTID_ORDNING.map((t, i) => ({ text: t, f: { art: `istiden-${i + 1}` } }));
  const O = (h, fs) => orderPart(rng, seq, { cardW: 158, cardH: h, figSize: fs, cap: 'sent' });
  if (lv === 1) {
    const o = O(226, 96);
    return { html: page(N.part(1, 'Istiden: skriv 1, 2, 3, 4 i rätt ordning.'), o.html, N.part(2, 'Pricka av de spår du hittar.'), N.checkList(b.ISTID_SPAR.map((x) => ({ ...x, long: true })), { cols: 3, cardH: 92, figSize: 72, gap: 8 }), fill('Rita ett spår av isen.'), safe),
      meta: { ordning: 'istiden' }, extraPages: [tp('Spår av istiden', [facit(o.key), ...T])] };
  }
  const o = O(220, 88);
  // level 3 asks what a flyttblock is: no sentence may say it there
  const t = tfPart(rng, lv === 3 ? b.ISTID_SANT.filter((x) => !/flyttblock/.test(x[0])) : b.ISTID_SANT, 3);
  if (lv === 2) return { html: page(N.part(1, 'Istiden: skriv 1, 2, 3, 4 i rätt ordning.'), o.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, fill('Rita ett spår av isen du har sett.'), safe),
    meta: { meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Spår av istiden', [facit(o.key + ' · ' + t.key), ...T])] };
  return { html: page(N.part(1, 'Istiden: skriv 1, 2, 3, 4 i rätt ordning.'), o.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Vad är ett flyttblock? Skriv.'), lines(2), safe),
    meta: { meningar: t.rows.map((x) => x[0]), skriv: 1 }, extraPages: [tp('Spår av istiden', [facit(o.key + ' · ' + t.key + ' · en stor sten som isen har flyttat'), ...T])] };
};

/* ================================================================ M: German types with a Swedish page */

// G3-712 Skogens våningar (sv-no-2-035) — waits for drawings
MODES.skikt = (lv, rng) => {
  const b = B(), C = b.SKIKT_NAMN;
  const T = [{ text: 'Skogen har fyra skikt (våningar): markskiktet (mossa, lavar, svampar), fältskiktet (ris, gräs och örter som blåbärsris och vitsippa), buskskiktet (buskar och unga träd som en och hassel) och trädskiktet (de stora träden: gran, tall, björk).' }, saf('Går ni till skogen: håll ihop gruppen och smaka aldrig på bär eller svampar ni hittar.')];
  const s = (n, o) => sortPart(rng, b.SKIKT, C, n, (x) => x.k, { colW: 106, headH: 40, ...o });
  if (lv === 1) {
    const r = s(4, { rowH: 74, figSize: 64 });
    return { html: page(N.rowOf(N.fig(b.SKOG_GENOM, 170) + `<div style="flex:1;display:flex;align-items:center">${N.sent('Skogen har fyra våningar: markskiktet, fältskiktet, buskskiktet och trädskiktet.', W - 200)}</div>`, 16, 'align-items:center'), N.part(1, 'I vilket skikt växer det? Kryssa.'), r.html, fill('Rita en växt från markskiktet.')),
      meta: { vaxter: r.rows.map((x) => x.text) }, extraPages: [tp('Skogens våningar', [facit(r.key), ...T])] };
  }
  if (lv === 2) {
    const r = s(6, { rowH: 62, figSize: 52 });
    return { html: page(N.part(1, 'I vilket skikt växer det? Kryssa.'), r.html, N.part(2, 'Rita skogens fyra skikt.'), fill()),
      meta: { vaxter: r.rows.map((x) => x.text) }, extraPages: [tp('Skogens våningar', [facit(r.key), ...T])] };
  }
  const r = s(4, { rowH: 60, figSize: 50 });
  const t = tfPart(rng, without(b.SKIKT_SANT, named(r.rows), 3), 3);
  return { html: page(N.part(1, 'I vilket skikt växer det? Kryssa.'), r.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Vilket skikt bor ekorren i? Skriv skiktet och varför.'), lines(2)),
    meta: { vaxter: r.rows.map((x) => x.text), meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Skogens våningar', [facit(r.key + ' · ' + t.key + ' · ekorren: trädskiktet'), ...T])] };
};

// G2-698 Vem äter vem? Näringskedjor i skogen (sv-no-2-038)
MODES.kedja = (lv, rng) => {
  const b = B();
  const T = [{ text: 'En näringskedja börjar med en växt. Pilen pekar mot den som äter: gräs → hare → räv betyder att haren äter gräs och räven äter haren.' }];
  const chain = (c, id, o) => orderPart(rng, c, { cardW: 204, cardH: o.h, figSize: o.fs, id });
  const pil = () => askPart(rng, b.KEDJA_PIL, 'q1');
  if (lv === 1) {
    const c = turn(b.KEDJOR); const o = chain(c, 'n', { h: 226, fs: 118 });
    const p = pil();
    return { html: page(N.part(1, 'Vem äter vem? Skriv 1 vid växten, 2 vid den som äter växten och 3 vid den som äter djuret.'), o.html, N.part(2, 'Kryssa.'), p.html, fill('Rita en egen näringskedja med pilar.')),
      meta: { kedja: c.map((x) => x.text) }, extraPages: [tp('Näringskedjor i skogen', [facit(o.key + ' · ' + p.key), ...T])] };
  }
  if (lv === 2) {
    const c1 = turn(b.KEDJOR), c2 = turn(b.KEDJOR, 1), c3 = turn(b.KEDJOR, 2); const o1 = chain(c1, 'n', { h: 168, fs: 78 }), o2 = chain(c2, 'm', { h: 168, fs: 78 });
    const kedja = (nr, h) => `<div style="font-weight:800">${N.word('Kedja ' + nr)}</div>${h}`;
    const line = `<div style="width:${W}px;border-top:3px solid #146B5E"></div>`;
    return { html: page(N.part(1, 'Skriv 1, 2, 3: växten först, sedan den som äter den.'), kedja(1, o1.html), line, kedja(2, o2.html), N.part(2, `Rita en kedja med pilar: ${c3.map((x) => x.text).join(', ')}.`), fill()),
      meta: { kedjor: [c1, c2].map((c) => c.map((x) => x.text).join('>')) }, extraPages: [tp('Näringskedjor i skogen', [facit(o1.key + ' · ' + o2.key), ...T])] };
  }
  const c = turn(b.KEDJOR); const o = chain(c, 'n', { h: 190, fs: 92 });
  const t = tfPart(rng, without(b.KEDJA_SANT, named(c), 3), 3);
  return { html: page(N.part(1, 'Skriv 1, 2, 3: växten först, sedan den som äter den.'), o.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Vad händer med räven om det inte finns några harar? Skriv.'), lines(2)),
    meta: { kedja: c.map((x) => x.text), meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Näringskedjor i skogen', [facit(o.key + ' · ' + t.key + ' · Räven får mindre mat och letar efter andra djur, som möss och sorkar. Finns det ingen mat svälter den.'), ...T])] };
};

// G2-682 Luft är inte ingenting (sv-no-2-040)
MODES.luft = (lv, rng) => {
  const b = B();
  const T = [{ text: 'Tre försök: fäst ett hopknycklat papper i botten på ett glas och tryck ner glaset rakt ner i en skål vatten med öppningen nedåt (pappret blir inte blött), tryck ner en tom flaska i vattnet (bubblorna är luft) och försök blåsa upp en ballong inne i en flaska (luften i flaskan tar plats). Luft tar plats, fast vi inte ser den.' }, saf('En vuxen hjälper till med glaset. Torka upp vatten på golvet.')];
  const exp = (x, id, s) => { const aw = W - Math.round(s * 120 / 140) - 24; const a = askPart(rng, x, id, 'col', aw); return { a, html: N.rowOf(`<div style="flex-shrink:0">${S2.art(S2.A2.luft(x.kind, s))}</div><div style="width:${aw}px">${a.html}</div>`, 14, 'align-items:center') }; };
  // «En tom flaska är full av luft.» answers the bubble and the balloon question
  const luftSant = (x) => b.LUFT_SANT.filter((r) => r[0] !== 'Luft tar plats.' && (x.kind === 'glas' || !/tom flaska/.test(r[0])));
  if (lv === 1) {
    const x = rng.pick(b.LUFT_BILDER); const e = exp(x, 'q1', 150);
    const t = tfPart(rng, luftSant(x), 2, ['sant', 'falskt'], { rowH: 52 });
    return { html: page(N.part(1, 'Titta på försöket. Kryssa.'), e.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, fill('Rita ditt försök.')),
      meta: { forsok: x.kind, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Luft är inte ingenting', [facit(e.a.key + ' · ' + t.key), ...T])] };
  }
  if (lv === 2) {
    const [x1, x2] = take(rng, b.LUFT_BILDER, 2); const e1 = exp(x1, 'q1', 136), e2 = exp(x2, 'q2', 136);
    return { html: page(N.part(1, 'Titta på försöken. Kryssa.'), e1.html, e2.html, N.part(2, 'Vad visar försöken om luft? Skriv.'), lines(2), fill('Rita ett av försöken.')),
      meta: { forsok: [x1.kind, x2.kind] }, extraPages: [tp('Luft är inte ingenting', [facit(e1.a.key + ' · ' + e2.a.key + ' · luft tar plats'), ...T])] };
  }
  const x = rng.pick(b.LUFT_BILDER); const e = exp(x, 'q1', 130);
  const t = tfPart(rng, luftSant(x), 4);
  return { html: page(N.part(1, 'Stämmer det? Kryssa.'), t.html, N.part(2, 'Kryssa.'), e.html, N.part(3, 'Hur vet du att luft tar plats? Skriv.'), lines(2)),
    meta: { forsok: x.kind, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Luft är inte ingenting', [facit(t.key + ' · ' + e.a.key), ...T])] };
};

// G2-691 Vad löser sig i vatten? (sv-no-2-044)
MODES.losa = (lv, rng) => {
  const b = B(), C = b.LOSER_COLS;
  const safe = N.safety('Smaka aldrig på det du har blandat.');
  const T = [{ text: 'Barnen rör ner en sked av varje ämne i ett glas vatten och tittar: socker och salt löser sig (de syns inte längre men finns kvar i vattnet), sand och småsten sjunker, olja lägger sig överst.' }, saf('Barnen smakar inte på blandningarna. Fråga om allergier innan.')];
  // level 3 writes where the dissolved sugar is: the sugar is no row there
  const s = (n, o) => sortPart(rng, lv === 3 ? b.LOSER.filter((x) => x.text !== 'socker') : b.LOSER, C, n, (x) => (x.los ? 0 : 1), { colW: 124, ...o });
  const guess = (x) => N.ringRow(`Jag tror att ${b.LOSER.find((y) => y.text === x.text).def}:`, [{ text: 'löser sig' }, { text: 'löser sig inte' }], { figSize: 0 });
  if (lv === 1) {
    const r = s(4, { rowH: 80, figSize: 70 });
    return { html: page(N.part(1, 'Gissa först. Ringa in.'), guess(r.rows[0]), N.part(2, 'Testa. Löser det sig i vatten? Kryssa.'), r.html, fill('Rita glaset med sand och vatten.'), safe),
      meta: { amnen: r.rows.map((x) => x.text) }, extraPages: [tp('Vad löser sig i vatten?', [facit(r.key), ...T])] };
  }
  if (lv === 2) {
    const r = s(5, { rowH: 62, figSize: 52 });
    const t = tfPart(rng, without(b.LOSER_SANT, named(r.rows), 2), 2);
    return { html: page(N.part(1, 'Löser det sig i vatten? Kryssa.'), r.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, fill('Rita glaset med olja och vatten.'), safe),
      meta: { amnen: r.rows.map((x) => x.text), meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Vad löser sig i vatten?', [facit(r.key + ' · ' + t.key), ...T])] };
  }
  const r = s(3, { rowH: 60, figSize: 50 });
  const t = tfPart(rng, without(b.LOSER_SANT.filter((x) => !/^Saltet försvinner/.test(x[0])), named(r.rows), 3), 3);
  return { html: page(N.part(1, 'Löser det sig i vatten? Kryssa.'), r.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Var finns sockret när det har löst sig? Skriv.'), lines(2), safe),
    meta: { amnen: r.rows.map((x) => x.text), meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Vad löser sig i vatten?', [facit(r.key + ' · ' + t.key + ' · sockret finns kvar i vattnet'), ...T])] };
};

// G2-689 Ljus och skugga (sv-no-2-045)
MODES.skugga = (lv, rng) => {
  const b = B();
  const T = [{ text: 'Skuggan blir där ljuset inte kommer fram, på andra sidan av saken än lampan. Nära lampan blir skuggan på väggen stor, långt bort blir den liten.' }, saf('Lampan blir varm: barnen rör den inte.')];
  // floor: the lamp at one side; two pictures, one right (the shadow away from the lamp)
  const floor = (id) => { const side = rng.pick(['links', 'rechts']); const cards = sides(true, false, 0).map((ok) => ({ html: S2.art(S2.A2.schattenBoden(side, ok, 250)), name: ok ? 'rätt skugga' : 'fel skugga', right: ok }));
    return { html: S2.picChoice({ cards, id, cardW: 320, cardH: 196, size: 150, caption: false }), key: 'rätt skugga' }; };
  const wall = (id) => { const big = rng.next() < 0.5; const q = { q: big ? 'I vilken bild blir skuggan på väggen störst?' : 'I vilken bild blir skuggan på väggen minst?' };
    const cards = (big ? sides('near', 'far', lv) : sides('far', 'near', lv)).map((d) => ({ html: S2.art(S2.A2.schattenWand(d, 216)), name: d === 'near' ? 'nära lampan' : 'långt från lampan', right: big === (d === 'near') }));
    return { q, html: K.card(N.sent(q.q, W - 40), W, 'auto', '', 'padding:6px 14px;') + S2.picChoice({ cards, id, cardW: 320, cardH: 214, size: 140, caption: true }), key: big ? 'nära lampan' : 'långt från lampan' }; };
  if (lv === 1) {
    const f = floor('p1');
    return { html: page(N.part(1, 'Var hamnar skuggan? Kryssa bilden som stämmer.'), f.html, N.part(2, 'Rita en lampa, en sak och sakens skugga.'), fill()),
      meta: { golv: 1 }, extraPages: [tp('Ljus och skugga', [facit('skuggan på andra sidan än lampan'), ...T])] };
  }
  if (lv === 2) {
    const f = floor('p1'), w = wall('p2');
    return { html: page(N.part(1, 'Var hamnar skuggan? Kryssa bilden som stämmer.'), f.html, N.part(2, 'Kryssa.'), w.html, fill('Rita dig och din skugga när lampan lyser på dig.')),
      meta: { golv: 1, vagg: w.key }, extraPages: [tp('Ljus och skugga', [facit('skuggan på andra sidan än lampan · ' + w.key), ...T])] };
  }
  const w = wall('p1');
  const t = tfPart(rng, b.SKUGGA_SANT.filter((x) => !/lampan blir skuggan/.test(x[0])), 3);
  return { html: page(N.part(1, 'Kryssa.'), w.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Hur kan du göra skuggan större? Skriv.'), lines(2)),
    meta: { vagg: w.key, meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Ljus och skugga', [facit(w.key + ' · ' + t.key + ' · flytta saken närmare lampan'), ...T])] };
};

// G3-726 Ögat och örat: så ser och hör vi (sv-no-2-048)
MODES.oga = (lv, rng) => {
  const b = B(), DEL = b.OGA_DELAR, parts = Object.keys(DEL);
  const T = [{ text: 'Ögat utifrån: ögonbryn, ögonlock med ögonfransar, den färgade irisen (regnbågshinnan) och den svarta pupillen. Ljuset går in genom pupillen; i starkt ljus blir den liten, i mörker stor. Örat: öronmusslan fångar upp ljudet som går in genom hörselgången till trumhinnan. Längst ner sitter örsnibben. Skydda: titta aldrig in i solen, solglasögon, inte för hög musik i hörlurarna, peta inte i örat.' }];
  const nums = {}; rng.shuffle([1, 2, 3, 4, 5]).forEach((x, i) => { nums[parts[i]] = x; });
  const eye = (px) => S2.art(S3.A3.auge(px, nums));
  const label = (ws, id, h) => wordBoxes(ws.map((p) => DEL[p]), ws.map((p) => nums[p]), id, 250, h, 6);
  const pupil = (id) => { const hell = rng.next() < 0.5; const cards = (hell ? sides('klein', 'gross', lv) : sides('gross', 'klein', lv)).map((k) => ({ html: S2.art(S3.A3.augeKlein(120, k)), name: k === 'klein' ? 'liten pupill' : 'stor pupill', right: hell === (k === 'klein') }));
    return { html: K.card(N.sent(hell ? 'Vilket öga tittar mot starkt ljus? Kryssa.' : 'Vilket öga är i mörker? Kryssa.', W - 40), W, 'auto', '', 'padding:6px 14px;') + S2.picChoice({ cards, id, cardW: 300, cardH: 150, size: 120 }), key: hell ? 'liten pupill' : 'stor pupill' }; };
  const keyE = (ws) => joinF(ws.map((p) => [DEL[p], nums[p]]));
  // the ear: three numbered parts (levels 2 and 3)
  const ear = (px, h) => { const names = unsorted(rng, Object.keys(b.ORA_DELAR), () => 0), ord = rng.shuffle(Object.keys(b.ORA_DELAR)), nr = (w) => ord.indexOf(w) + 1;
    return { html: N.rowOf(numbered(N.fig({ art: 'ora' }, px), px, px, ord.map((w) => b.ORA_DELAR[w])) + wordBoxes(names, names.map(nr), 'o', 250, h, 6), 16, 'align-items:center;justify-content:space-around'), key: joinF(names.map((w) => [w, nr(w)])) }; };
  if (lv === 1) {
    const ws = unsorted(rng, take(rng, parts, 3), (q) => nums[q]); const p = pupil('p1');
    return { html: page(N.part(1, 'Titta på ögat. Skriv rätt nummer vid varje ord.'), N.rowOf(eye(370) + label(ws, 't', 54), 16, 'align-items:center;justify-content:space-between'), N.part(2, 'Pupillen.'), p.html, fill('Rita ditt eget öga.')),
      meta: { delar: ws.map((x) => DEL[x]) }, extraPages: [tp('Ögat och örat', [facit(keyE(ws) + ' · ' + p.key), ...T])] };
  }
  if (lv === 2) {
    const ws = unsorted(rng, parts, (q) => nums[q]); const e = ear(190, 50);
    return { html: page(N.part(1, 'Skriv rätt nummer vid varje del av ögat.'), N.rowOf(eye(370) + label(ws, 't', 44), 16, 'align-items:center;justify-content:space-between'), N.part(2, 'Skriv rätt nummer vid varje del av örat.'), e.html, fill('Rita något du tycker om att lyssna på.')),
      meta: { delar: ws.map((x) => DEL[x]) }, extraPages: [tp('Ögat och örat', [facit(keyE(ws) + ' · ' + e.key), ...T])] };
  }
  const t = tfPart(rng, b.OGA_ORA_SANT, 4);
  const p = ear(190, 50);
  return { html: page(N.part(1, 'Stämmer det? Kryssa.'), t.html, N.part(2, 'Skriv rätt nummer vid varje del av örat.'), p.html, N.part(3, 'Hur skyddar du dina öron? Skriv.'), lines(2)),
    meta: { meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Ögat och örat', [facit(t.key + ' · ' + p.key + ' · Till exempel: Jag skruvar ner ljudet, har hörselskydd när det är högt och petar inte i örat.'), ...T])] };
};

// G3-722 Magnetens poler (sv-no-2-050)
MODES.magnet = (lv, rng) => {
  const b = B(), AN = ['drar till sig', 'stöter bort'];
  const T = [{ text: 'Varje magnet har en nordpol (N) och en sydpol (S). Lika poler stöter bort varandra, olika poler drar till sig varandra. Kraften är starkast vid polerna och går igenom papper, trä och vatten. Färgerna skiljer sig mellan magneter (nordpolen är ofta röd): läs bokstäverna.' }, saf('Små magneter får aldrig stoppas i munnen. Håll magneterna borta från mobiler och datorer.')];
  const pairs = (n) => { const all = [['N', 'S'], ['S', 'N'], ['N', 'N'], ['S', 'S']]; return pick(rng, all, n, (x) => (x[0] === x[1] ? 1 : 0), [0, 1], 1); };
  const optRow = (html, right, id, h) => K.card(`<div style="flex:1;display:flex;align-items:center">${html}</div><div data-c3-item="${id}" data-c3-key="${esc(AN[right])}" style="display:flex;flex-direction:column;gap:6px;width:190px">${AN.map((l, j) => K.opt(l, j === right, '', 22)).join('')}</div>`, W, h, '', 'display:flex;align-items:center;gap:12px;padding:0 14px;');
  const rows = (P, h) => `<div style="display:flex;flex-direction:column;gap:6px">${P.map(([l, r], i) => optRow(S2.art(S3.A3.magnete(300, l, r)), l === r ? 1 : 0, 'm' + (i + 1), h)).join('')}</div>`;
  const keyP = (P) => joinF(P.map(([l, r]) => [`${l} och ${r}`, AN[l === r ? 1 : 0]]));
  const reach = () => { let cm; do { cm = take(rng, [1, 2, 3, 4, 5, 6], 3); } while (new Set(cm).size < 3); const mx = b.MAGNETER[cm.indexOf(Math.max(...cm))];
    const tbl = S3.grid({ head: ['magnet', 'avstånd'], rows: b.MAGNETER.map((m, i) => [N.word(m), `<span class="s1-word" data-dk-box data-n2-cm="${cm[i]}">${cm[i]} cm</span>`]), widths: [300, 300], rowH: 40, headH: 36 });
    const q = { q: 'Vilken magnet kunde dra till sig gemet på längst avstånd?', opts: b.MAGNETER.slice(), right: cm.indexOf(Math.max(...cm)) };
    const a = askPart(rng, q, 'q1', 'row'); return { html: tbl + a.html, key: mx }; };
  if (lv === 1) {
    const P = pairs(3);
    return { html: page(N.part(1, 'Vad händer när du skjuter ihop magneterna? Kryssa.'), rows(P, 96), N.part(2, 'Rita en magnet och skriv N och S på polerna.'), fill()),
      meta: { poler: P.map((x) => x.join('')) }, extraPages: [tp('Magnetens poler', [facit(keyP(P)), ...T])] };
  }
  if (lv === 2) {
    const P = pairs(4); const R = reach();
    return { html: page(N.part(1, 'Vad händer när du skjuter ihop magneterna? Kryssa.'), rows(P, 80), N.part(2, 'Lisa mätte på hur långt avstånd varje magnet kunde dra till sig ett gem.'), R.html),
      meta: { poler: P.map((x) => x.join('')) }, extraPages: [tp('Magnetens poler', [facit(keyP(P) + ' · ' + R.key), ...T])] };
  }
  const P = pairs(2); const t = tfPart(rng, b.MAGNET_SANT, 3);
  return { html: page(N.part(1, 'Drar de till sig varandra eller stöter de bort varandra? Kryssa.'), rows(P, 84), N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Vad händer när två nordpoler möts? Skriv.'), lines(2)),
    meta: { poler: P.map((x) => x.join('')), meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Magnetens poler', [facit(keyP(P) + ' · ' + t.key + ' · de stöter bort varandra'), ...T])] };
};

// G2-701 Vi bygger ett fordon som rullar (sv-no-2-052)
MODES.fordon = (lv, rng) => {
  const b = B();
  const T = [{ text: 'Barnen bygger ett fordon av en mjölkkartong, grillpinnar som axlar inuti sugrör och korkar eller lock som hjul, och testar det på en ramp av en bräda och böcker. Runda hjul på en axel rullar; från en högre ramp rullar fordonet längre.' }, saf('En vuxen gör hålen i kartongen och klipper av de vassa spetsarna på grillpinnarna. Saxen stannar vid bordet.')];
  const wheels = (id) => { const cards = sides('rund', 'eckig', lv).map((k) => ({ html: S2.art(S2.A2.raeder(k, 110)), name: k === 'rund' ? 'runda hjul' : 'fyrkantiga hjul', right: k === 'rund' }));
    return { html: K.card(N.sent('Vilket fordon rullar? Kryssa.', W - 40), W, 'auto', '', 'padding:6px 14px;') + S2.picChoice({ cards, id, cardW: 320, cardH: 186, size: 130 }), key: 'runda hjul' }; };
  const ramp = (id) => { const cards = sides('hoch', 'flach', lv + 1).map((k) => ({ html: S2.art(S2.A2.rampe(k, 250)), name: k === 'hoch' ? 'hög ramp' : 'låg ramp', right: k === 'hoch' }));
    return { html: K.card(N.sent('Från vilken ramp rullar bilen längst bort på golvet? Kryssa.', W - 40), W, 'auto', '', 'padding:6px 14px;') + S2.picChoice({ cards, id, cardW: 320, cardH: 186, size: 130 }), key: 'hög ramp' }; };
  const meta = { level: lv };
  if (lv === 1) {
    const w = wheels('p1');
    return { html: page(N.part(1, 'Hjulen.'), w.html, N.part(2, 'Rita ditt fordon.'), fill()), meta, extraPages: [tp('Vi bygger ett fordon', [facit(w.key), ...T])] };
  }
  if (lv === 2) {
    const w = wheels('p1'), r = ramp('p2');
    return { html: page(N.part(1, 'Hjulen.'), w.html, N.part(2, 'Rampen.'), r.html, fill('Rita ditt fordon på rampen.')), meta, extraPages: [tp('Vi bygger ett fordon', [facit(w.key + ' · ' + r.key), ...T])] };
  }
  const r = ramp('p1'); const t = tfPart(rng, b.FORDON_SANT, 3);
  return { html: page(N.part(1, 'Rampen.'), r.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Hur fick du ditt fordon att rulla längre? Skriv.'), lines(2)),
    meta: { meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Vi bygger ett fordon', [facit(r.key + ' · ' + t.key), ...T])] };
};

// G1-670 Vad kostar det? (sv-so-2-052)
MODES.priser = (lv, rng) => {
  const b = B();
  const T = [{ text: 'Priserna i klassens affär är låtsaspriser i hela kronor. Barnen jämför priser, räknar ihop två varor och räknar ut om pengarna räcker. Svenska mynt: 1, 2, 5 och 10 kronor.' }];
  const tag = (x, s) => K.card(`<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${N.fig(x.f, s)}${N.word(x.text)}<span class="s1-word" data-dk-box data-n2-pris="${x.pris}" style="font-size:20px">${x.pris} kr</span></div>`, 150, s + 76, '', 'display:flex;align-items:center;justify-content:center;');
  const shelf = (it, s) => N.rowOf(it.map((x) => tag(x, s)).join(''), 12, 'justify-content:center');
  const coins = (vals, s) => `<div data-n2-coins="${vals.join('+')}" style="display:flex;gap:6px;align-items:center">${vals.map((v) => N.symHtml('n2-kr' + v, s)).join('')}</div>`;
  const most = (it) => { const r = it.indexOf(it.reduce((a, x) => (x.pris > a.pris ? x : a))); return askPart(rng, { q: 'Vad kostar mest?', opts: it.map((x) => x.text), right: r }, 'q1', 'row'); };
  // distinct prices on a shelf (so «mest» has one answer)
  const shelfItems = (n, max) => { let it; do { it = take(rng, b.VAROR.filter((x) => x.pris <= max), n); } while (new Set(it.map((x) => x.pris)).size < n); return it; };
  if (lv === 1) {
    const it = shelfItems(3, 30); const m = most(it);
    let cs; do { cs = Array.from({ length: 3 }, () => rng.pick([1, 2, 5, 10])); } while (cs.reduce((a, c) => a + c, 0) > 20);
    const sum = cs.reduce((a, c) => a + c, 0);
    return { html: page(N.part(1, 'I klassens affär.'), shelf(it, 90), N.part(2, 'Kryssa.'), m.html, N.part(3, 'Räkna pengarna.'), S2.numRow(coins(cs, 64), sum, 'c1', 84, 'kr'), fill('Rita något du vill köpa i klassens affär.')),
      meta: { varor: it.map((x) => x.text), mynt: cs.join('+') }, extraPages: [tp('Vad kostar det?', [facit(`mest: ${m.key} · pengarna: ${sum} kr`), ...T])] };
  }
  // level 3: whether the money is enough turns with the copy (never always «ja»)
  const enough = COPY.v % 2 === 0; let it, x, have;
  for (let g = 0; g < 400; g++) { it = shelfItems(3, 60); have = rng.pick([20, 50]); const fit = it.filter((y) => (have >= y.pris) === enough); if (fit.length) { x = rng.pick(fit); break; } }
  let a, c; do { [a, c] = take(rng, it, 2); } while (a.pris + c.pris > 100);
  const two = S2.numRow(N.sent(`Vad kostar ${a.obj} och ${c.obj} tillsammans?`, W - 140), a.pris + c.pris, 'c1', 52, 'kr');
  if (lv === 2) {
    const m = most(it);
    return { html: page(N.part(1, 'I klassens affär.'), shelf(it, 84), N.part(2, 'Kryssa.'), m.html, N.part(3, 'Räkna.'), two, fill('Rita något du vill köpa i klassens affär.')),
      meta: { varor: it.map((x) => x.text) }, extraPages: [tp('Vad kostar det?', [facit(`mest: ${m.key} · ${a.text} och ${c.text}: ${a.pris + c.pris} kr`), ...T])] };
  }
  const ok = have >= x.pris;
  const racker = askPart(rng, { q: `Du har ${have} kr. Räcker pengarna till ${x.obj}?`, opts: ['ja', 'nej'], right: ok ? 0 : 1 }, 'q1', 'row');
  // one wording for both cases: «behöver mer» or «får tillbaka» would answer «Räcker pengarna?»
  const kvar = S2.numRow(N.sent('Hur många kronor skiljer det mellan dina pengar och priset?', W - 140), Math.abs(have - x.pris), 'c2', 52, 'kr');
  return { html: page(N.part(1, 'I klassens affär.'), shelf(it, 80), N.part(2, 'Räkna.'), two, racker.html, kvar, N.part(3, 'Vad skulle du vilja köpa? Skriv vad det kostar.'), lines(1)),
    meta: { varor: it.map((x2) => x2.text), har: have }, extraPages: [tp('Vad kostar det?', [facit(`${a.text} och ${c.text}: ${a.pris + c.pris} kr · räcker: ${racker.key} · skillnad: ${Math.abs(have - x.pris)} kr`), ...T])] };
};

// G1-668 Spara till något (sv-so-2-054)
MODES.spara = (lv, rng) => {
  const b = B();
  const T = [{ text: 'Barnen gör en sparplan: vad kostar det, hur mycket sparar jag varje vecka, hur många veckor tar det? Prata om skillnaden mellan att spara och att handla direkt.' }];
  const goal = (x, s) => N.rowOf(N.fig(x.f, s) + `<div style="display:flex;flex-direction:column;gap:6px">${N.word(x.text)}<span class="s1-word" data-dk-box data-n2-pris="${x.pris}" style="font-size:22px">${x.pris} kr</span></div>` + N.symHtml('n2-sparburk', s), 22, 'align-items:center;justify-content:center');
  const weeks = (x, per, id) => S2.numRow(N.sent(`Du sparar ${per} kr i veckan till ${x.obj} för ${x.pris} kr. Hur många veckor tar det?`, W - 160), x.pris / per, id, 60, 'veckor');
  if (lv === 1) {
    const x = rng.pick(b.SPARMAL);
    return { html: page(N.part(1, 'Mitt sparmål.'), goal(x, 110), N.part(2, 'Räkna.'), weeks(x, 10, 'c1'), N.part(3, 'Rita något du vill spara till.'), fill()),
      meta: { mal: x.text }, extraPages: [tp('Spara till något', [facit(`${x.pris / 10} veckor`), ...T])] };
  }
  const [x, y] = take(rng, b.SPARMAL, 2);
  if (lv === 2) {
    const t = tfPart(rng, b.SPARA_SANT, 2);
    return { html: page(N.part(1, 'Mitt sparmål.'), goal(x, 96), N.part(2, 'Räkna.'), weeks(x, 10, 'c1'), weeks(y, 5, 'c2'), N.part(3, 'Stämmer det? Kryssa.'), t.html, fill('Rita din sparburk.')),
      meta: { mal: [x.text, y.text], meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Spara till något', [facit(`${x.text}: ${x.pris / 10} veckor · ${y.text}: ${y.pris / 5} veckor · ${t.key}`), ...T])] };
  }
  return { html: page(N.part(1, 'Räkna.'), weeks(x, 10, 'c1'), weeks(y, 5, 'c2'), N.part(2, 'Min sparplan.'), N.field('Jag vill spara till:', W, 44), N.field('Det kostar:', W, 44), N.field('Jag sparar varje vecka:', W, 44), N.field('Det tar så här många veckor:', W, 44), N.part(3, 'Vad är bra med att spara? Vad är bra med att handla direkt? Skriv.'), lines(2)),
    meta: { mal: [x.text, y.text], plan: 1 }, extraPages: [tp('Spara till något', [facit(`${x.text}: ${x.pris / 10} veckor · ${y.text}: ${y.pris / 5} veckor`), ...T])] };
};

// G3-718 Varifrån kommer maten? (sv-so-2-058)
MODES.maten = (lv, rng) => {
  const b = B(), C = b.MAT_COLS;
  const T = [{ text: 'Potatis, morötter, äpplen och havre kan växa i Sverige (men en del av det vi köper kommer ändå från andra länder). Bananer, apelsiner och ananas behöver värme hela året och fraktas hit från andra länder med båt, lastbil eller flyg. Svensk skördetid: potatis från sommaren, äpplen på hösten. Mat som växer nära behöver inte fraktas långt; det blir mindre utsläpp.' }];
  const s = (n, o) => sortPart(rng, b.MAT_URSPRUNG, C, n, (x) => (x.sv ? 0 : 1), { colW: 132, min: 2, ...o });
  if (lv === 1) {
    const r = s(5, { rowH: 76, figSize: 66 });
    return { html: page(N.part(1, 'Kan det växa i Sverige, eller måste det fraktas hit? Kryssa.'), r.html, N.part(2, 'Rita något du äter som kommer från Sverige.'), fill()),
      meta: { mat: r.rows.map((x) => x.text) }, extraPages: [tp('Varifrån kommer maten?', [facit(r.key), ...T])] };
  }
  if (lv === 2) {
    const r = s(5, { rowH: 64, figSize: 54 });
    const a = askPart(rng, rng.pick(b.SKORD), 'q1', 'row');
    return { html: page(N.part(1, 'Kan det växa i Sverige, eller måste det fraktas hit? Kryssa.'), r.html, N.part(2, 'Kryssa.'), a.html, fill('Rita en frukt som fraktas hit.')),
      meta: { mat: r.rows.map((x) => x.text) }, extraPages: [tp('Varifrån kommer maten?', [facit(r.key + ' · ' + a.key), ...T])] };
  }
  const r = s(4, { rowH: 58, figSize: 48 });
  const t = tfPart(rng, without(b.MAT_SANT, named(r.rows).map((w) => ({ potatis: 'potatis', äpple: 'äpple', banan: 'banan', apelsin: 'apelsin', ananas: 'ananas' })[w] || w), 3), 3);
  return { html: page(N.part(1, 'Kan det växa i Sverige, eller måste det fraktas hit? Kryssa.'), r.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Varför är det bra att äta mat som odlas nära? Skriv.'), lines(2)),
    meta: { mat: r.rows.map((x) => x.text), meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Varifrån kommer maten?', [facit(r.key + ' · ' + t.key + ' · Maten behöver inte fraktas långt; det blir mindre utsläpp.'), ...T])] };
};

// G3-585 Vad drar magneten till sig? (sv-no-2-049) — the English page has a US penny; the Swedish page is its own
MODES.drar = (lv, rng) => {
  const b = B(), C = b.DRAR_COLS;
  const safe = N.safety('Håll magneten borta från mobiler och datorer.');
  const T = [{ text: 'Barnen gissar först och testar sedan med en magnet. Magneten drar till sig saker av järn (gem, bult, spik), men inte alla metaller: aluminiumfolie dras inte till. Plast, trä och gummi dras inte heller till.' }, saf('Håll magneten borta från mobiler och datorer. Små magneter stoppas aldrig i munnen.')];
  const s = (n, o) => sortPart(rng, b.DRAR, C, n, (x) => (x.drar ? 0 : 1), { colW: 138, headH: 52, ...o });
  if (lv === 1) {
    const r = s(4, { rowH: 80, figSize: 70 });
    return { html: page(N.part(1, 'Testa med magneten. Kryssa.'), r.html, N.part(2, 'Rita något i klassrummet som magneten drar till sig.'), fill(), safe),
      meta: { saker: r.rows.map((x) => x.text) }, extraPages: [tp('Vad drar magneten till sig?', [facit(r.key), ...T])] };
  }
  if (lv === 2) {
    const r = s(5, { rowH: 62, figSize: 52 });
    const t = tfPart(rng, without(b.DRAR_SANT, named(r.rows), 2), 2);
    return { html: page(N.part(1, 'Testa med magneten. Kryssa.'), r.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, fill('Rita en sak som magneten drar till sig.'), safe),
      meta: { saker: r.rows.map((x) => x.text), meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Vad drar magneten till sig?', [facit(r.key + ' · ' + t.key), ...T])] };
  }
  const r = s(3, { rowH: 60, figSize: 50 });
  const t = tfPart(rng, without(b.DRAR_SANT.filter((x) => !/alla metaller/.test(x[0])), named(r.rows), 3), 3);
  return { html: page(N.part(1, 'Testa med magneten. Kryssa.'), r.html, N.part(2, 'Stämmer det? Kryssa.'), t.html, N.part(3, 'Drar magneten till sig alla metaller? Skriv hur du vet.'), lines(2), safe),
    meta: { saker: r.rows.map((x) => x.text), meningar: t.rows.map((x) => x[0]) }, extraPages: [tp('Vad drar magneten till sig?', [facit(r.key + ' · ' + t.key + ' · nej, inte aluminium'), ...T])] };
};

// PARTS: the helpers the NOSO-3 pages (noso-sv-3-no.js, noso-sv-3-so.js) build with (additive, 2026-12-21)
const PARTS = { take, pick, unsorted, page, tp, facit, saf, fill, lines, joinF, turn, sides, without, named, sortPart, tfPart, askPart, orderPart, stepPart, matchPart, numbered, wordBoxes, figBox };
module.exports = { MODES, WAITS, setCopy, PARTS };
