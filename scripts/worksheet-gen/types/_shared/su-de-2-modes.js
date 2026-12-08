/**
 * su-de-2-modes.js — the pages of Batch SU-2 whose pictures all exist, part 1 (German Sachunterricht Klasse 2,
 * 2026-12-08): G2-676 geld, G2-678 grundriss, G2-680 bus, G2-682 luft, G2-683 wetter, G2-684 feuer, G2-685 brand,
 * G2-686 notruf, G2-687 berufe, G2-688 licht. Each mode (level, rng) -> { html, meta, extraPages }. The kit is
 * su-de-2-kit.js (SU-1's kit plus the SU-2 drawings), the banks data/sach/su-de-2.js. Level 1 has fewer things to sort
 * or match and is read with the teacher; level 2 more and short sentences; level 3 sentences to judge and a part of the
 * child's own. Every closed item carries its key (data-c3-key); the teacher's page holds the key and the facts.
 */
'use strict';
const S = require('./su-de-2-kit.js');
const D = require('../../data/sach/su-de-2.js');
const { rowsMixed, draw, teacher, keyLine } = require('./su-de-1-modes.js');

const { K, W, A2, esc } = S;
const MODES = {};
const take = (rng, arr, n) => rng.shuffle(arr.slice()).slice(0, n);
/** n + m sentences, about n true (one more or one less from three rows on, so the count of true rows tells nothing),
 *  in an order whose keys follow no pattern */
const tfPick = (rng, rows, n, m) => {
  const T = rows.filter((r) => r[1]), F = rows.filter((r) => !r[1]), all = n + m;
  let t = n;
  if (all >= 3) { const can = [n - 1, n, n + 1].filter((x) => x >= 1 && x <= all - 1 && x <= T.length && all - x <= F.length); t = can[Math.floor(rng.next() * can.length)]; }
  return K.shuffleUnpatterned(rng, take(rng, T, t).concat(take(rng, F, all - t)), (r) => r[1]);
};
const rf = (rows) => keyLine(rows.map(([s, t]) => [s, t ? 'richtig' : 'falsch']));
const ask = (rng, q, id, dir) => S.choose(q[0], q[1], q[2], id, rng, dir);
/** sentences to number in order: one card each (sentence + number box); key = the rank in `order`. figs (optional, one
 *  per row, art wiring 2026-12-08): the picture of each step left of its sentence, size px */
function textOrder(rows, perm, id, h = 56, figs = null, size = 56) {
  return `<div style="display:flex;flex-direction:column;gap:6px">${perm.map((p, i) => K.card(`${figs ? S.fig(figs[p], size) : ''}<div style="flex:1;display:flex;align-items:center">${S.sent(rows[p], W - 110 - (figs ? size + 10 : 0))}</div><div data-c3-item="${id}${i + 1}" data-c3-key="${p + 1}">${S.numBox(40)}</div>`,
    W, h, '', 'display:flex;align-items:center;gap:10px;padding:0 14px;')).join('')}</div>`;
}
const flex = (html, gap = 12, style = '') => `<div style="display:flex;align-items:center;justify-content:space-between;gap:${gap}px;width:${W}px${style ? ';' + style : ''}">${html}</div>`;

/* ================================================================ G2-676 Einkaufen mit Taschengeld */
const COIN_EUR = { '1 €': 1, '2 €': 2, '5': 5 };
const money = (v) => (v === '5' ? A2.note(5, 92) : A2.coin(v));
const SG = { broetchen: ['Brötchen', 'Brötchen'], apfel: ['Apfel', 'Äpfel'], milch: ['Flasche Milch', 'Flaschen Milch'], wasser: ['Flasche Wasser', 'Flaschen Wasser'], teddy: ['Teddybär', 'Teddybären'], ball: ['Ball', 'Bälle'], drachen: ['Drachen', 'Drachen'], schoko: ['Tafel Schokolade', 'Tafeln Schokolade'], heft: ['Heft', 'Hefte'] };
const nWare = (n, k) => `${n} ${SG[k][n === 1 ? 0 : 1]}`;
function shelf(keys, cw = 104) {
  return `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;row-gap:8px;width:${W}px">${keys.map((k) => K.card(`${S.fig(D.WAREN[k], 64)}${S.word(D.WAREN[k].de, 'font-size:15px')}<span class="s1-word" data-s2-price="${k}" style="color:#C0392B">${D.WAREN[k].preis} €</span>`,
    cw, 124, '', 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:4px;')).join('')}</div>`;
}
MODES.geld = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Ein Euro hat 100 Cent. Es gibt Münzen zu 1, 2, 5, 10, 20 und 50 Cent und zu 1 und 2 Euro, Scheine ab 5 Euro. Was wir zum Leben brauchen (Essen, Trinken, Kleidung, eine Wohnung), kaufen wir zuerst; Wünsche sind schön, aber nicht nötig. Im Kaufladen rechnen die Kinder in Klasse 2 mit ganzen Euro.' };
  if (lv === 1) {
    const purses = take(rng, D.GELD_L1, 3);
    const rows = purses.map((p, i) => S.numRow(`<div style="display:flex;align-items:center;gap:8px">${p.map((c) => S.art(money(c))).join('')}</div>`, p.reduce((a, c) => a + COIN_EUR[c], 0), 'b' + (i + 1), 76, '€')).join('');
    const pick = take(rng, Object.keys(D.WAREN).filter((k) => D.WAREN[k].art === 'brauche'), 2).concat(take(rng, Object.keys(D.WAREN).filter((k) => D.WAREN[k].art === 'wuensche'), 2));
    const cols = ['brauche ich', 'wünsche ich mir'];
    const srt = rowsMixed(rng, pick.map((k) => ({ f: D.WAREN[k], text: D.WAREN[k].de, key: D.WAREN[k].art === 'brauche' ? 0 : 1 })));
    const html = S.part(1, 'Wie viel Geld ist das? Schreibe den Betrag.') + `<div style="display:flex;flex-direction:column;gap:7px">${rows}</div>` +
      S.part(2, 'Brauchst du das, oder wünschst du es dir? Kreuze an.') + S.sortTable({ cols, rows: srt, colW: 130, rowH: 68, figSize: 58, headH: 40 });
    return { html, meta: { geld: purses.map((p) => p.join('+')), waren: srt.map((r) => r.text) },
      extraPages: teacher('Einkaufen mit Taschengeld', [{ label: 'Lösung', text: keyLine(purses.map((p, i) => [`Geldbörse ${i + 1}`, p.reduce((a, c) => a + COIN_EUR[c], 0) + ' €'])) + ' · ' + keyLine(srt.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  const keys = take(rng, Object.keys(D.WAREN), 6);
  if (lv === 2) {
    // four baskets of two things; two fit into 5 euros, two do not
    const pairs = []; for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) pairs.push([keys[a], keys[b]]);
    const sum = (p) => D.WAREN[p[0]].preis + D.WAREN[p[1]].preis;
    const fit = take(rng, pairs.filter((p) => sum(p) <= 5), 2), no = take(rng, pairs.filter((p) => sum(p) > 5), 2);
    if (fit.length < 2 || no.length < 2) return MODES.geld(lv, rng);
    const cols = ['reicht', 'reicht nicht'];
    const rows = rowsMixed(rng, fit.map((p) => ({ text: `${nWare(1, p[0])} und ${nWare(1, p[1])}`, key: 0 })).concat(no.map((p) => ({ text: `${nWare(1, p[0])} und ${nWare(1, p[1])}`, key: 1 }))));
    const rest = take(rng, keys, 2);
    const html = S.part(1, 'Im Kaufladen: Schau dir die Preise an.') + shelf(keys) +
      S.part(2, 'Du hast 5 €. Reicht das Geld für beide Dinge? Kreuze an.') + S.sortTable({ cols, rows, colW: 120, rowH: 46, headH: 34, gap: 5 }) +
      S.part(3, 'Du hast 5 € und kaufst eine Sache. Wie viel Geld bleibt übrig?') + rest.map((k, i) => S.numRow(S.sent(`Du kaufst ${nWare(1, k)}.`, 400), 5 - D.WAREN[k].preis, 'u' + (i + 1), 50, '€')).join('');
    return { html, meta: { waren: keys, koerbe: rows.map((r) => r.text) },
      extraPages: teacher('Einkaufen mit Taschengeld', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · ' + keyLine(rest.map((k) => [D.WAREN[k].de, (5 - D.WAREN[k].preis) + ' € bleiben übrig'])) }, sach]) };
  }
  // level 3: 10 euros, what things cost together, sentences about money
  const buys = [];
  const opts = keys.slice();
  for (let i = 0; i < 3; i++) {
    const a = opts[(i * 2) % 6], b = opts[(i * 2 + 1) % 6];
    const na = 1 + Math.floor(rng.next() * 3), nb = 1;
    if (na * D.WAREN[a].preis + nb * D.WAREN[b].preis > 10) { buys.push([[1, a], [1, b]]); continue; }
    buys.push([[na, a], [nb, b]]);
  }
  const cost = (bu) => bu.reduce((s, [n, k]) => s + n * D.WAREN[k].preis, 0);
  const sents = tfPick(rng, D.GELD_SAETZE, 2, 2);
  const html = S.part(1, 'Im Kaufladen: Schau dir die Preise an.') + shelf(keys) +
    S.part(2, 'Was kostet das zusammen? Schreibe den Betrag.') + buys.map((bu, i) => S.numRow(S.sent(bu.map(([n, k]) => nWare(n, k)).join(' und '), 440), cost(bu), 'k' + (i + 1), 50, '€')).join('') +
    S.part(3, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 48, gap: 5 });
  return { html, meta: { waren: keys, einkauf: buys.map((bu) => bu.map(([n, k]) => n + k).join('+')) },
    extraPages: teacher('Einkaufen mit Taschengeld', [{ label: 'Lösung', text: keyLine(buys.map((bu) => [bu.map(([n, k]) => nWare(n, k)).join(' und '), cost(bu) + ' €'])) + ' · ' + rf(sents) }, sach]) };
};

/* ================================================================ G2-678 Von oben gesehen: der Plan */
const SIDE = { 'unten-links': 'unten links', 'unten-rechts': 'unten rechts', links: 'links', rechts: 'rechts', 'vorn-rechts': 'oben rechts', 'vorn-links': 'oben links' };
MODES.grundriss = (lv, rng) => {
  const layout = Math.floor(rng.next() * 3);
  const sach = { label: 'Sachinformation', text: 'Ein Plan zeigt einen Raum von oben, wie ein Vogel ihn sieht. Die Tafel ist oben auf dem Plan (vorn im Raum). Ein Tisch ist von oben ein Rechteck, ein Stuhl ein kleines Quadrat, die Tür eine Lücke in der Wand mit einem Bogen, ein Fenster eine doppelte Linie in der Wand, ein Schrank ein Rechteck mit einem Kreuz.' };
  if (lv === 1) {
    const ks = take(rng, Object.keys(D.PLAN_WORTE), 4); const perm = S.mix(rng, 4);
    const g = A2.grundriss(layout, 300);
    const html = S.part(1, 'Was zeigen die Zeichen im Plan? Verbinde.') +
      S.matchBoard({ lefts: ks.map((k) => ({ f: { svg: 's2-legende-' + k, de: D.PLAN_WORTE[k] } })), rights: perm.map((p) => ({ text: D.PLAN_WORTE[ks[p]] })), key: ks.map((_, i) => perm.indexOf(i)), cardW: 200, rightW: 220, cardH: 70, figSize: 62, gap: 8 }) +
      S.part(2, 'Das ist ein Klassenzimmer von oben.') + flex(S.art(g.svg) + `<div style="display:flex;flex-direction:column;gap:8px;width:340px">${K.card(`<div style="display:flex;align-items:center;gap:10px">${S.sent('Wie viele Tische siehst du?', 200)}<div data-c3-item="z1" data-c3-key="${g.facts.tische}">${S.numBox(40)}</div></div>`, 340, 70, '', 'display:flex;align-items:center;padding:0 12px;')}${K.card(`<div style="display:flex;align-items:center;gap:10px">${S.sent('Wie viele Stühle siehst du?', 200)}<div data-c3-item="z2" data-c3-key="${g.facts.stuehle}">${S.numBox(40)}</div></div>`, 340, 70, '', 'display:flex;align-items:center;padding:0 12px;')}</div>`);
    return { html, meta: { zeichen: ks, plan: layout }, extraPages: teacher('Von oben gesehen', [{ label: 'Lösung', text: keyLine(ks.map((k) => ['Zeichen', D.PLAN_WORTE[k]])) + ` · Tische: ${g.facts.tische} · Stühle: ${g.facts.stuehle}` }, sach]) };
  }
  if (lv === 2) {
    const g = A2.grundriss(layout, 400);
    const f = g.facts;
    const qs = [
      ['Wo ist die Tür auf dem Plan?', ['unten links', 'unten rechts', 'oben in der Mitte'], f.door],
      ['Auf welcher Seite sind die Fenster?', ['links', 'rechts', 'unten'], f.fenster],
      ['Wo steht das Pult der Lehrerin?', ['oben links', 'oben rechts', 'unten links'], f.pult],
    ].map(([q, o, k]) => [q, o, o.indexOf(SIDE[k])]);
    const html = S.part(1, 'Schau dir den Plan an. Kreuze an.') + flex(S.art(g.svg) + `<div style="display:flex;flex-direction:column;gap:8px;width:230px">${K.card(`<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${S.sent('Wie viele Tische siehst du?', 200, 'style="text-align:center"')}<div data-c3-item="z1" data-c3-key="${f.tische}">${S.numBox(40)}</div></div>`, 230, 110, '', 'display:flex;align-items:center;justify-content:center;padding:6px;')}${K.card(`<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${S.sent('Wie viele Schränke siehst du?', 200, 'style="text-align:center"')}<div data-c3-item="z2" data-c3-key="1">${S.numBox(40)}</div></div>`, 230, 110, '', 'display:flex;align-items:center;justify-content:center;padding:6px;')}</div>`) +
      qs.map((q, i) => ask(rng, q, 'q' + (i + 1))).join('');
    return { html, meta: { plan: layout, fragen: qs.map((q) => q[0]) }, extraPages: teacher('Von oben gesehen', [{ label: 'Lösung', text: `Tische: ${f.tische} · Schränke: 1 · ` + keyLine(qs.map((q) => [q[0], q[1][q[2]]])) }, sach]) };
  }
  const g = A2.grundriss(layout, 340); const f = g.facts;
  const flip = { links: 'rechts', rechts: 'links', 'unten-links': 'unten-rechts', 'unten-rechts': 'unten-links', 'vorn-rechts': 'vorn-links', 'vorn-links': 'vorn-rechts' };
  const facts = [
    [(x) => `Die Tür ist ${SIDE[x]}.`, f.door], [(x) => `Die Fenster sind ${SIDE[x]}.`, f.fenster], [(x) => `Der Schrank steht ${SIDE[x]}.`, f.schrank], [(x) => `Das Pult steht ${SIDE[x]}.`, f.pult],
  ];
  const tf = K.shuffleUnpatterned(rng, facts.map(([fn, v]) => { const t = rng.next() < 0.5; return [fn(t ? v : flip[v]), t]; }), (r) => r[1]);
  const html = S.part(1, 'Schau dir den Plan an. Stimmt das?') + flex(S.art(g.svg) + `<div style="width:300px">${S.sent('Auf dem Plan ist die Tafel oben. Oben ist vorn im Raum.', 290)}</div>`) +
    S.tfRows({ rows: tf, rowH: 46, gap: 5 }) + S.part(2, 'Zeichne einen Tisch mit zwei Stühlen von oben.') + draw('Tisch und zwei Stühle von oben', 116);
  return { html, meta: { plan: layout, saetze: tf.map((r) => r[0]) }, extraPages: teacher('Von oben gesehen', [{ label: 'Lösung', text: rf(tf) }, sach]) };
};

/* ================================================================ G2-680 Unterwegs mit Bus und Bahn */
MODES.bus = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Die Haltestelle zeigt das Zeichen 224: ein grünes H auf gelbem Grund. An der Haltestelle wartet man mit Abstand zum Bordstein. Nach dem Aussteigen nie vor oder hinter dem stehenden Bus über die Straße gehen: Autofahrer sehen das Kind nicht, und das Kind sieht die Autos nicht. Erst wenn der Bus weggefahren ist, über die Straße gehen, wo man alles gut sehen kann.' };
  if (lv === 1) {
    const signs = rng.shuffle(D.BUS_ZEICHEN.slice());
    const sents = tfPick(rng, D.BUS_SAETZE, 2, 2);
    const html = S.part(1, 'Welches Schild zeigt eine Haltestelle? Kreuze an.') +
      S.picChoice({ cards: signs.map((z) => ({ f: z.f, name: z.de, right: z.de === 'Haltestelle' })), id: 'z1', cardW: 210, cardH: 150, size: 110, caption: false }) +
      S.part(2, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 6 }) +
      S.part(3, 'Male dich, wie du an der Haltestelle wartest.') + draw('ich an der Haltestelle', 150);
    return { html, meta: { schilder: signs.map((z) => z.de), saetze: sents.map((r) => r[0]) }, extraPages: teacher('Sicher unterwegs mit dem Bus', [{ label: 'Lösung', text: 'Haltestelle: das grüne H auf gelbem Grund · ' + rf(sents) }, sach]) };
  }
  const idx = lv === 2 ? [0, 1, 3, 4] : [0, 1, 2, 3, 4];
  const rows = idx.map((i) => D.BUS_SCHRITTE[i]);
  const perm = S.mix(rng, rows.length);
  const sents = tfPick(rng, D.BUS_SAETZE, lv === 2 ? 1 : 2, 2);
  const html = flex(S.fig(D.BUS_ZEICHEN[0].f, 74) + S.part(1, 'In welcher Reihenfolge? Schreibe 1 bis ' + rows.length + '.'), 8, 'justify-content:flex-start') +
    textOrder(rows, perm, 'n', lv === 2 ? 58 : 54) + (lv === 2 ? ask(rng, D.BUS_FRAGE, 'q1', 'col') : '') +
    S.part(2, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 });
  return { html, meta: { schritte: perm.map((p) => p + 1).join(''), saetze: sents.map((r) => r[0]) },
    extraPages: teacher('Sicher unterwegs mit dem Bus', [{ label: 'Lösung', text: rows.map((r, i) => `${i + 1}. ${r}`).join(' ') + ' · ' + (lv === 2 ? D.BUS_FRAGE[1][0] + ' · ' : '') + rf(sents) }, sach]) };
};

/* ================================================================ G2-682 Luft ist nicht nichts */
/** one experiment: the set-up, the prediction (plain boxes: no key, the child's own) and what it observed (keyed) */
function experiment(e, rng, id, size) {
  const order = rng.shuffle(e.opts.map((o, i) => i));
  const plain = (o) => `<span style="display:flex;align-items:center;gap:6px">${K.L2A.tickBox(22)}<span class="c3-optw">${esc(o)}</span></span>`;
  const col = (head, inner) => `<div style="display:flex;flex-direction:column;gap:4px;width:250px">${S.word(head, 'font-size:15px;color:#146B5E')}${inner}</div>`;
  return K.card(S.fig(e.f, size) + `<div style="display:flex;flex-direction:column;gap:6px">${S.sent(e.frage, 510)}<div style="display:flex;gap:10px">` +
    col('Ich vermute:', order.map((i) => plain(e.opts[i])).join('')) +
    col('Ich beobachte:', `<div data-c3-item="${id}" data-c3-key="${esc(e.opts[e.right])}" style="display:flex;flex-direction:column;gap:4px">${order.map((i) => K.opt(e.opts[i], i === e.right, '', 22)).join('')}</div>`) + '</div></div>',
  W, 'auto', '', 'display:flex;align-items:center;gap:10px;padding:8px 10px;');
}
MODES.luft = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Luft ist ein Stoff: Sie braucht Platz. Drückt man das umgedrehte Glas senkrecht ins Wasser (nicht kippen), bleibt Luft darin gefangen, das Wasser kommt nicht hinein, das Taschentuch bleibt trocken. In der Flasche ist Luft, die nicht hinaus kann; der Ballon in der Flasche wird deshalb kaum größer. Kippt man eine Flasche unter Wasser, steigt die Luft als Blasen auf.' };
  const pick = lv === 1 ? [D.LUFT[0]] : lv === 2 ? take(rng, D.LUFT, 2) : rng.shuffle(D.LUFT.slice());
  const ex = pick.map((e, i) => experiment(e, rng, 'e' + (i + 1), lv === 3 ? 92 : 110)).join('');
  let rest = '', sents = [];
  if (lv === 1) rest = S.part(2, 'Male, was du beobachtet hast.') + draw('das Glas im Wasser', 170) + S.part(3, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: (sents = tfPick(rng, D.LUFT_SAETZE, 1, 1)), rowH: 48, gap: 5 });
  else if (lv === 2) rest = S.part(2, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: (sents = tfPick(rng, D.LUFT_SAETZE, 2, 1)), rowH: 48, gap: 5 }) + draw('Male einen der Versuche.', 110);
  else rest = S.part(2, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: (sents = tfPick(rng, D.LUFT_SAETZE, 1, 1)), rowH: 46, gap: 5 });
  const html = S.part(1, lv === 1 ? 'Mach den Versuch. Kreuze zuerst an, was du vermutest.' : 'Mach die Versuche. Kreuze zuerst an, was du vermutest.') + ex + rest;
  return { html, meta: { versuche: pick.map((e) => e.id), saetze: sents.map((r) => r[0]) },
    extraPages: teacher('Luft ist nicht nichts', [{ label: 'Lösung', text: keyLine(pick.map((e) => [e.name, e.opts[e.right]])) + ' · ' + rf(sents) + ' · Die Vermutungen sind die eigenen der Kinder und werden nicht bewertet.' }, { label: 'Warum?', text: pick.map((e) => e.warum).join(' ') }, sach]) };
};

/* ================================================================ G2-683 Bei Gewitter, Hitze und Glätte */
MODES.wetter = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Bei Gewitter: in ein Haus oder ein Auto, nicht unter einzelne Bäume, raus aus dem Wasser. Bei Hitze: viel trinken, mittags im Schatten bleiben, Sonnencreme und eine Mütze. Bei Glätte: langsam mit kleinen Schritten gehen, am Geländer festhalten, nie auf das Eis eines Sees oder Teichs gehen.' };
  const Wk = ['gewitter', 'hitze', 'glaette'];
  if (lv === 1) {
    const rules = Wk.map((w) => rng.pick(D.WETTER_REGELN.filter((r) => r[1] === w)));
    const perm = S.mix(rng, 3);
    const html = S.part(1, 'Was tust du bei diesem Wetter? Verbinde.') +
      S.matchBoard({ lefts: Wk.map((w) => ({ f: D.WETTER[w].f, text: D.WETTER[w].de })), rights: perm.map((p) => ({ text: rules[p][0], long: true })), key: Wk.map((_, i) => perm.indexOf(i)), cardW: 230, rightW: 330, cardH: 104, figSize: 88, gap: 10 }) +
      S.part(2, 'Wo bist du bei Gewitter am sichersten? Kreuze an.') + ask(rng, D.WETTER_FRAGE, 'q1') +
      S.part(3, 'Male dich, wie du bei Hitze im Schatten spielst.') + draw('ich im Schatten', 130);
    return { html, meta: { regeln: rules.map((r) => r[0]) }, extraPages: teacher('Gewitter, Hitze und Glätte', [{ label: 'Lösung', text: keyLine(rules.map((r) => [D.WETTER[r[1]].de, r[0]])) + ' · im Haus' }, sach]) };
  }
  if (lv === 2) {
    const rows = rowsMixed(rng, Wk.flatMap((w) => take(rng, D.WETTER_REGELN.filter((r) => r[1] === w), 2)).map(([s, w]) => ({ text: s, key: Wk.indexOf(w) })));
    const cols = Wk.map((w) => ({ text: D.WETTER[w].de, f: D.WETTER[w].f }));
    const html = S.part(1, 'Welche Regel gehört zu welchem Wetter? Kreuze an.') + S.sortTable({ cols, rows, colW: 92, rowH: 56, headH: 84, headFig: 56, gap: 5 }) +
      S.part(2, 'Wo bist du bei Gewitter am sichersten?') + ask(rng, D.WETTER_FRAGE, 'q1');
    return { html, meta: { regeln: rows.map((r) => r.text) }, extraPages: teacher('Gewitter, Hitze und Glätte', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, D.WETTER[Wk[r.key]].de])) + ' · im Haus' }, sach]) };
  }
  const sents = K.shuffleUnpatterned(rng, take(rng, D.WETTER_RICHTIG, 3).map((s) => [s, true]).concat(take(rng, D.WETTER_FALSCH, 3).map((s) => [s, false])), (r) => r[1]);
  const html = S.part(1, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 }) +
    S.part(2, 'Schreibe eine Regel für Glätte auf.') + K.writeRows(2, W, 40, 8) + S.part(3, 'Male dich, wie du bei Gewitter sicher bist.') + draw('ich bei Gewitter', 120);
  return { html, meta: { saetze: sents.map((r) => r[0]) }, extraPages: teacher('Gewitter, Hitze und Glätte', [{ label: 'Lösung', text: rf(sents) + ' · Regel für Glätte: zum Beispiel langsam mit kleinen Schritten gehen oder sich am Geländer festhalten.' }, sach]) };
};

/* ================================================================ G2-684 Feuer: nützlich und gefährlich */
MODES.feuer = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Feuer gibt Licht und Wärme, man kann damit kochen. Feuer braucht einen Stoff, der brennt, Luft und Wärme zum Anzünden; nimmt man ihm die Luft (ein Glas über der Kerze), geht es aus. Regeln für Kinder: Feuer nur mit Erwachsenen, eine Kerze nie allein brennen lassen, lange Haare zusammenbinden und weite Ärmel weg von der Flamme, Streichhölzer und Feuerzeuge sind kein Spielzeug.' };
  const cols = ['hilft uns', 'ist gefährlich'];
  const sortOf = (n) => rowsMixed(rng, take(rng, D.FEUER_SAETZE.filter((r) => r[1] === 'hilft'), n).concat(take(rng, D.FEUER_SAETZE.filter((r) => r[1] === 'gefahr'), n)).map(([s, k]) => ({ text: s, key: k === 'hilft' ? 0 : 1 })));
  if (lv === 1) {
    const rows = sortOf(2);
    const pics = flex(D.FEUER_BILDER.map((f) => K.card(`${S.fig(f, 104)}${S.word(f.de)}`, 210, 148, '', 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;')).join(''));
    const html = S.part(1, 'Hier hilft uns Feuer: Es gibt Licht und Wärme.') + pics + S.part(2, 'Hilft das Feuer uns, oder ist es gefährlich? Kreuze an.') +
      S.sortTable({ cols, rows, colW: 130, rowH: 52, headH: 36, gap: 5 }) + S.part(3, 'Male, wie Feuer uns hilft.') + draw('Feuer, das uns hilft', 120);
    return { html, meta: { saetze: rows.map((r) => r.text) }, extraPages: teacher('Feuer: nützlich und gefährlich', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  if (lv === 2) {
    // each sentence beside the picture of its situation (art wiring 2026-12-08); the sentences are the ones the page
    // always drew (a Level Set copy keeps its words), and picBalance keeps a picture from telling the column
    const rows = picBalance(rowsMixed(rng, take(rng, D.FEUER_SAETZE.filter((r) => r[1] === 'hilft'), 3).concat(take(rng, D.FEUER_SAETZE.filter((r) => r[1] === 'gefahr'), 3)).map(([s, k, f]) => ({ f, text: s, long: true, key: k === 'hilft' ? 0 : 1 }))));
    const sents = tfPick(rng, D.FEUER_REGELN, 2, 1);
    const html = S.part(1, 'Hilft das Feuer uns, oder ist es gefährlich? Kreuze an.') + S.sortTable({ cols, rows, colW: 130, rowH: 72, figSize: 68, headH: 36, gap: 5 }) +
      S.part(2, 'Stimmt die Regel? Kreuze an.') + S.tfRows({ rows: sents, rowH: 48, gap: 5 });
    return { html, meta: { saetze: rows.map((r) => r.text), regeln: sents.map((r) => r[0]), art: S.artsOf(rows.map((r) => r.f)) }, extraPages: teacher('Feuer: nützlich und gefährlich', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · ' + rf(sents) }, sach]) };
  }
  const sents = tfPick(rng, D.FEUER_REGELN, 3, 2);
  const html = S.part(1, 'Stimmt die Regel? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 }) + S.part(2, 'Kreuze an.') + ask(rng, D.FEUER_GLAS, 'q1', 'col') +
    S.part(3, 'Male eine Kerze, die sicher steht.') + draw('eine sichere Kerze', 130);
  return { html, meta: { regeln: sents.map((r) => r[0]) }, extraPages: teacher('Feuer: nützlich und gefährlich', [{ label: 'Lösung', text: rf(sents) + ' · ' + D.FEUER_GLAS[1][0] }, sach]) };
};

/* ================================================================ G2-685 Brandschutz in unserer Schule */
MODES.brand = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Der Rauchmelder piept laut, wenn es im Raum Rauch gibt. Das rote Schild zeigt, wo ein Feuerlöscher hängt. Das grüne Schild mit dem laufenden Menschen zeigt den Fluchtweg, das grüne Schild mit den Pfeilen auf eine Gruppe die Sammelstelle. Beim Probealarm: alles liegen lassen, ruhig in einer Reihe aufstellen, dem grünen Schild nach draußen folgen, an der Sammelstelle warten, bis alle gezählt sind. Die Lehrkraft schließt Fenster und Tür.' };
  const Z = D.BRAND_ZEICHEN; const perm = S.mix(rng, 4);
  if (lv === 1) {
    const html = S.part(1, 'Was ist das? Verbinde.') +
      S.matchBoard({ lefts: Z.map((z) => ({ f: z.f })), rights: perm.map((p) => ({ text: Z[p].de })), key: Z.map((_, i) => perm.indexOf(i)), cardW: 200, rightW: 250, cardH: 92, figSize: 84, gap: 8 }) +
      S.part(2, 'Probealarm: Kreuze an.') + ask(rng, D.ALARM_FRAGE, 'q1') + S.part(3, 'Male den Weg aus deiner Klasse nach draußen.') + draw('mein Fluchtweg', 120);
    return { html, meta: { zeichen: perm.map((p) => Z[p].de) }, extraPages: teacher('Brandschutz in unserer Schule', [{ label: 'Lösung', text: Z.map((z) => z.de).join(', ') + ' · nichts mitnehmen' }, sach]) };
  }
  const aperm = S.mix(rng, 4);
  if (lv === 2) {
    const html = S.part(1, 'Wozu ist das da? Verbinde.') +
      S.matchBoard({ lefts: Z.map((z) => ({ f: z.f })), rights: perm.map((p) => ({ text: Z[p].tut, long: true })), key: Z.map((_, i) => perm.indexOf(i)), cardW: 190, rightW: 330, cardH: 80, figSize: 74, gap: 7 }) +
      S.part(2, 'Probealarm: Was kommt zuerst? Schreibe 1 bis 4.') + textOrder(D.ALARM, aperm, 'n', 52);
    return { html, meta: { zeichen: perm.map((p) => Z[p].de), alarm: aperm.join('') }, extraPages: teacher('Brandschutz in unserer Schule', [{ label: 'Lösung', text: keyLine(Z.map((z) => [z.de, z.tut])) + ' · ' + D.ALARM.map((s, i) => `${i + 1}. ${s}`).join(' ') }, sach]) };
  }
  const sents = tfPick(rng, D.BRAND_SAETZE, 2, 3);
  const html = S.part(1, 'Probealarm: Was kommt zuerst? Schreibe 1 bis 4.') + textOrder(D.ALARM, aperm, 'n', 50) +
    S.part(2, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 48, gap: 5 }) + ask(rng, D.ALARM_FRAGE, 'q1');
  return { html, meta: { alarm: aperm.join(''), saetze: sents.map((r) => r[0]) }, extraPages: teacher('Brandschutz in unserer Schule', [{ label: 'Lösung', text: D.ALARM.map((s, i) => `${i + 1}. ${s}`).join(' ') + ' · ' + rf(sents) + ' · nichts mitnehmen' }, sach]) };
};

/* ================================================================ G2-686 Notruf 112 und erste Hilfe */
MODES.notruf = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Die 112 ruft Feuerwehr und Rettungsdienst, die 110 die Polizei; beide sind kostenlos. Beim Notruf: Wo ist es passiert? Was ist passiert? Wie viele sind verletzt? Welche Verletzungen? Warten auf Rückfragen: nicht auflegen. Kleine Hilfe: auf eine saubere Schürfwunde ein Pflaster; bei Nasenbluten den Kopf nach vorn beugen und die Nasenflügel zusammendrücken (nicht in den Nacken legen); eine Beule kühlen.' };
  const help = (n) => { const h = take(rng, D.HILFE, n); const perm = S.mix(rng, n); return { h, perm, html: S.matchBoard({ lefts: h.map(([a]) => ({ text: a, long: true })), rights: perm.map((p) => ({ text: h[p][1], long: true })), key: h.map((_, i) => perm.indexOf(i)), cardW: 300, rightW: 300, cardH: 70, gap: 7 }) }; };
  if (lv === 1) {
    const H = help(3); const q = D.NOTRUF_FRAGEN[0];
    const html = S.part(1, 'Notruf: Welche Nummer wählst du? Kreuze an.') + flex(S.art(A2.tastatur(150, '')) + S.choose(q[0], q[1], q[2], 'q1', rng, 'row', 22, 480)) +
      S.part(2, 'Was hilft? Verbinde.') + H.html + S.part(3, 'Male das Telefon und tippe 112.') + draw('112 auf dem Telefon', 100);
    return { html, meta: { hilfe: H.h.map((x) => x[0]) }, extraPages: teacher('Notruf 112 und erste Hilfe', [{ label: 'Lösung', text: '112 · ' + keyLine(H.h) }, sach]) };
  }
  if (lv === 2) {
    const ws = D.FUENF_W; const perm = S.mix(rng, 5);
    const qs = take(rng, D.NOTRUF_FRAGEN, 2);
    const html = S.part(1, 'Die fünf W-Fragen beim Notruf: Was passt? Verbinde.') +
      S.matchBoard({ lefts: ws.map(([w]) => ({ text: w, long: true })), rights: perm.map((p) => ({ text: ws[p][1], long: true })), key: ws.map((_, i) => perm.indexOf(i)), cardW: 250, rightW: 350, cardH: 62, gap: 6 }) +
      S.part(2, 'Welche Nummer wählst du? Kreuze an.') + qs.map((q, i) => ask(rng, q, 'q' + (i + 1))).join('');
    return { html, meta: { fragen: qs.map((q) => q[0]) }, extraPages: teacher('Notruf 112 und erste Hilfe', [{ label: 'Lösung', text: keyLine(ws) + ' · ' + keyLine(qs.map((q) => [q[0], q[1][q[2]]])) }, sach]) };
  }
  const sents = tfPick(rng, D.NOTRUF_SAETZE, 2, 3); const q = D.NOTRUF_FRAGEN[2];
  const lines = ['Wo?', 'Was?', 'Wie viele?'].map((w) => `<div style="display:flex;align-items:flex-end;gap:10px">${S.word(w, 'width:96px')}${K.writeRow(W - 110, 38)}</div>`).join('');
  const html = S.part(1, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 }) + S.part(2, 'Welche Nummer wählst du?') + ask(rng, q, 'q1') +
    S.part(3, 'Übe den Notruf: Ein Kind ist auf dem Schulhof gestürzt. Schreibe auf.') + `<div style="display:flex;flex-direction:column;gap:6px">${lines}</div>`;
  return { html, meta: { saetze: sents.map((r) => r[0]) }, extraPages: teacher('Notruf 112 und erste Hilfe', [{ label: 'Lösung', text: rf(sents) + ' · 110 · Die Antworten zum Üben sind die eigenen der Kinder (Wo: Name und Adresse der Schule).' }, sach]) };
};

/* ================================================================ G2-687 Berufe in unserem Ort */
/** the long field names break in the column heads at their syllables (the key and the tick labels keep the plain word) */
const hyph = (html) => html.replace(/(class="s1-colhead"[^>]*>)([^<]+)</g, (m, a, t) => a + t.replace('Landwirtschaft', 'Land&shy;wirt&shy;schaft').replace('Dienstleistung', 'Dienst&shy;leistung') + '<');
MODES.berufe = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Im Handwerk stellen Menschen mit Werkzeug Dinge her oder reparieren sie (Bäcker, Zimmermann, Mechaniker). In der Landwirtschaft bauen sie Pflanzen an und halten Tiere. In der Industrie stellen viele Menschen mit Maschinen in Fabriken sehr viele gleiche Dinge her. Eine Dienstleistung ist eine Arbeit für andere Menschen (Ärztin, Lehrer, Pflegekraft, Verkäuferin, Busfahrer). Koch und Köchin werden hier nicht sortiert: Man kann sie zum Handwerk oder zur Gastronomie zählen.' };
  if (lv === 1) {
    const b = take(rng, D.BERUFE, 4); const perm = S.mix(rng, 4);
    const html = S.part(1, 'Was macht diese Person bei der Arbeit? Verbinde.') +
      S.matchBoard({ lefts: b.map((x) => ({ f: x.f, text: x.de })), rights: perm.map((p) => ({ text: b[p].tut, long: true })), key: b.map((_, i) => perm.indexOf(i)), cardW: 260, rightW: 300, cardH: 96, figSize: 84, gap: 9 }) +
      S.part(2, 'Male einen Beruf aus deinem Ort.') + draw('ein Beruf aus meinem Ort', 170);
    return { html, meta: { berufe: b.map((x) => x.de) }, extraPages: teacher('Berufe in unserem Ort', [{ label: 'Lösung', text: keyLine(b.map((x) => [x.de, x.tut])) }, sach]) };
  }
  if (lv === 2) {
    const keysOf = ['handwerk', 'landwirtschaft', 'dienst'];
    const b = take(rng, D.BERUFE.filter((x) => x.feld === 'handwerk'), 2).concat(D.BERUFE.filter((x) => x.feld === 'landwirtschaft'), take(rng, D.BERUFE.filter((x) => x.feld === 'dienst'), 2));
    const rows = rowsMixed(rng, b.map((x) => ({ f: x.f, text: x.de, key: keysOf.indexOf(x.feld) })));
    const html = S.part(1, 'Zu welchem Bereich gehört der Beruf? Kreuze an.') + hyph(S.sortTable({ cols: keysOf.map((k) => D.FELDER[k]), rows, colW: 118, rowH: 68, figSize: 60, headH: 54, gap: 6 })) +
      S.part(2, 'Kreuze an.') + ask(rng, D.BERUF_FRAGE, 'q1', 'col');
    return { html, meta: { berufe: rows.map((r) => r.text) }, extraPages: teacher('Berufe in unserem Ort', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, D.FELDER[keysOf[r.key]]])) + ' · ' + D.BERUF_FRAGE[1][0] }, sach]) };
  }
  const keysOf = ['handwerk', 'landwirtschaft', 'dienst', 'industrie'];
  const rows = rowsMixed(rng, keysOf.flatMap((k) => take(rng, D.BERUF_SAETZE.filter((r) => r[1] === k), k === 'industrie' ? 2 : 1 + (rng.next() < 0.5 ? 1 : 0))).map(([s, k]) => ({ text: s, key: keysOf.indexOf(k) })));
  const html = S.part(1, 'In welchem Bereich arbeitet die Person? Kreuze an.') + hyph(S.sortTable({ cols: keysOf.map((k) => D.FELDER[k]), rows, colW: 100, rowH: 58, headH: 54, gap: 5 })) +
    S.part(2, 'Welchen Beruf möchtest du einmal lernen? Schreibe.') + K.writeRows(2, W, 40, 8);
  return { html, meta: { saetze: rows.map((r) => r.text) }, extraPages: teacher('Berufe in unserem Ort', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, D.FELDER[keysOf[r.key]]])) }, sach]) };
};

/* ================================================================ G2-688 Die Sonne: Licht, Wärme, Tag und Nacht */
MODES.licht = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Eine Lichtquelle leuchtet selbst: die Sonne, eine Lampe, eine Kerze, ein Feuer. Der Mond und ein Spiegel leuchten nicht selbst, sie werfen das Licht der Sonne oder einer Lampe zurück. Die Erde dreht sich in einem Tag einmal um sich selbst; auf der Seite, die zur Sonne zeigt, ist Tag, auf der anderen Nacht. Nie direkt in die Sonne schauen.' };
  const cols = ['ist eine Lichtquelle', 'ist keine Lichtquelle'];
  const pickL = (a, b, must) => { const yes = take(rng, D.LEUCHTET.filter((x) => x.selbst), a); const no = must.map((m) => D.LEUCHTET.find((x) => x.f.de === m)).concat(take(rng, D.LEUCHTET.filter((x) => !x.selbst && !must.includes(x.f.de)), b - must.length)); return rowsMixed(rng, yes.map((x) => ({ f: x.f, text: x.f.de, key: 0 })).concat(no.map((x) => ({ f: x.f, text: x.f.de, key: 1 })))); };
  if (lv === 1) {
    const rows = pickL(3, 3, ['Mond']);
    const html = S.part(1, 'Leuchtet es selbst? Kreuze an.') + S.sortTable({ cols, rows, colW: 136, rowH: 70, figSize: 60, headH: 40, gap: 6 }) +
      S.part(2, 'Male eine Lichtquelle.') + draw('eine Lichtquelle', 140);
    return { html, meta: { dinge: rows.map((r) => r.text) }, extraPages: teacher('Licht und Sonne', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  if (lv === 2) {
    const rows = pickL(3, 4, ['Mond', 'Spiegel']);
    const html = S.part(1, 'Leuchtet es selbst? Kreuze an.') + S.sortTable({ cols, rows, colW: 136, rowH: 60, figSize: 52, headH: 40, gap: 5 }) +
      S.part(2, 'Kreuze an.') + ask(rng, D.SONNE_FRAGEN[0], 'q1', 'col');
    return { html, meta: { dinge: rows.map((r) => r.text) }, extraPages: teacher('Licht und Sonne', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · ' + D.SONNE_FRAGEN[0][1][0] }, sach]) };
  }
  const sents = tfPick(rng, D.SONNE_SAETZE, 3, 2);
  const html = S.part(1, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 48, gap: 5 }) + S.part(2, 'Kreuze an.') + ask(rng, D.SONNE_FRAGEN[1], 'q1') +
    S.part(3, 'Male die Sonne und die Erde. Male die Seite der Erde gelb, auf der Tag ist.') + draw('Sonne und Erde: Tag und Nacht', 160);
  return { html, meta: { saetze: sents.map((r) => r[0]) }, extraPages: teacher('Licht und Sonne', [{ label: 'Lösung', text: rf(sents) + ' · einen Tag' }, sach]) };
};

/**
 * picBalance(rows) — a sort's pictures never tell its column (art wiring 2026-12-08): the rows without a picture are
 * as many in every column. Where a column has fewer, the pictures of its first rows on the page are left out; where
 * that cannot balance, the sort shows no pictures. Uses no random numbers, so a page keeps the rows it always drew.
 */
function picBalance(rows) {
  const keys = [...new Set(rows.map((r) => r.key))];
  const bare = (k) => rows.filter((r) => r.key === k && !r.f).length;
  const want = Math.max(...keys.map(bare));
  for (const k of keys) {
    let need = want - bare(k);
    for (const r of rows) { if (need <= 0) break; if (r.key === k && r.f) { delete r.f; need--; } }
  }
  if (keys.some((k) => bare(k) !== want)) rows.forEach((r) => { delete r.f; });
  return rows;
}

module.exports = { MODES, take, tfPick, rf, ask, textOrder, flex, picBalance };
