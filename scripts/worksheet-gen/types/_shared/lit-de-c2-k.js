/**
 * lit-de-c2-k.js — the Kita/Vorschule and Klasse-1 pages of Batch DE-LIT-C2 (2026-12-17). Kita pages ask no reading:
 * the adult reads the task and every situation (teacher page „Zum Vorlesen“); the child answers with pictures, faces and
 * dot cards, never with numerals or calculation signs. Pictures and situations: data/literacy/lit-de-c2-k.js.
 */
'use strict';
const KIT = require('./lit-de-c2-kit.js');
const P = require('./lit-de-c2-parts.js');
const ART = require('./lit-de-c2-art.js');
const D = require('../../data/literacy/lit-de-c2-k.js');

const { W, K, esc } = KIT;
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
const sec = (title, fn) => KIT.part(title) + fn();
const col = (items, gap = 8) => `<div style="display:flex;flex-direction:column;gap:${gap}px">${items.join('')}</div>`;
const done = (html, title, aim, hint = '', gap = 10) => ({ html: html.join(''), gap, extraPages: KIT.teacher(title, aim, hint) });
const pic = (spec, name, size = 60) => ({ html: KIT.fig(spec, size), text: name });
const FACES = (s = 40) => [{ html: KIT.face('happy', s), text: 'ja' }, { html: KIT.face('sad', s), text: 'nein' }];
/** cards side by side (perRow per row) */
const grid = (cards, perRow = 2, gap = 10) => { const w = Math.floor((W - (perRow - 1) * gap) / perRow); return `<div style="display:flex;flex-wrap:wrap;gap:${gap}px;width:${W}px">${cards.map((c) => `<div class="l2-card" data-dk-box style="width:${w}px;box-sizing:border-box;padding:6px 10px;display:flex;flex-direction:column;align-items:center;gap:6px">${c}</div>`).join('')}</div>`; };
/** a picture card with options under it (the right one at its index); the label goes on the teacher page */
const pickUnder = (figHtml, opts, right, calc, gap = 18) => `${figHtml}${KIT.pick(opts, right, { calc, gap })}`;
/** read aloud: the situations of a part, by label */
const readList = (title, lines) => KIT.readAloud(title, lines.join('\n'));
const picHead = (spec, name, colW, size = 54) => ({ html: `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${KIT.fig(spec, size)}<div class="s1-colhead" data-dk-box style="width:${colW - 4}px">${esc(name)}</div></div>`, text: name });
const picRow = (spec, name, size = 56) => `<div style="display:flex;align-items:center;gap:12px">${KIT.fig(spec, size)}${KIT.t(name)}</div>`;

/* ================================================================ K-777 Stadt oder Land */
function stadtland(lv, rng) {
  const o = [];
  const n = 3 + lv, nc = n % 2 ? rng.pick([(n - 1) / 2, (n + 1) / 2]) : n / 2; // Stadt and Land in balance (fix round 2026-12-17)
  const rows = P.mixRows(rng, take(rng, D.CITY, nc).map((x) => ({ html: picRow(x[0], x[1]), c: 0, calc: `land:${x[1]}` })).concat(take(rng, D.COUNTRY, n - nc).map((x) => ({ html: picRow(x[0], x[1]), c: 1, calc: `land:${x[1]}` }))), (r) => r.c === 0);
  o.push(sec('Stadt oder Land? Kreuze an.', () => P.sortTable(rows, [picHead('@stadt', 'Stadt', 130), picHead('@dorf', 'Land', 130)], { colW: 130, headH: 88, gap: 6 })));
  o.push(sec(lv === 3 ? 'Male, was du in der Stadt und auf dem Land gern machst.' : 'Male, wo du wohnst.', () => KIT.fill('draw', '', lv === 3 ? 'Aufgabe 2: Ein Bild aus der Stadt und eines vom Land; jedes Bild zählt.' : 'Aufgabe 2: Das Kind malt sein Zuhause und erzählt, ob es in der Stadt oder auf dem Land wohnt.', 90)));
  return done(o, 'Stadt oder Land', 'Die Kinder unterscheiden, was es typisch in der Stadt (Hochhaus, Straßenbahn, Taxi, Ampel) und typisch auf dem Land (Traktor, Kuh, Mähdrescher) gibt. Nennen Sie jedes Bild, bevor die Kinder ankreuzen.', 'Sprechen Sie darüber, wo die Kinder wohnen und was es dort gibt.');
}

/* ================================================================ K-778 Gut für morgen */
function erde(lv, rng) {
  const o = [];
  const n = lv === 1 ? 4 : 6, ng = n === 4 ? rng.int(1, 3) : rng.int(2, 4);
  const its = P.mixRows(rng, take(rng, D.EARTH.filter((x) => x[2] && x[1]), ng).concat(take(rng, D.EARTH.filter((x) => !x[1]), n - ng)), (x) => x[1] === 1);
  const cards = its.map((x) => pickUnder(KIT.fig(x[0], lv === 1 ? 110 : 86), FACES(40), x[1] ? 0 : 1, `erde:${x[1]}`));
  o.push(sec('Ist das gut für die Erde? Kreuze das Gesicht an.', () => grid(cards, 2)));
  readList('Zum Vorlesen (Aufgabe 1, Bild für Bild)', its.map((x, i) => `${i + 1}. ${x[2]}`));
  o.push(sec(lv === 3 ? 'Male, was deine Familie für die Erde tut.' : 'Male, was du für die Erde tust.', () => KIT.fill('draw', '', `Aufgabe 2: Etwas, das ${lv === 3 ? 'die Familie' : 'das Kind'} für die Erde tut (Wasser sparen, Licht ausmachen, Müll trennen …). Jede Idee zählt.`, 90)));
  return done(o, 'Gut für morgen: Was hilft der Erde?', 'Die Kinder entscheiden bei Bildern aus dem Alltag, ob etwas der Erde guttut (Wasser sparen, Sonnen- und Windstrom) oder ihr schadet (Müll im Bach, Öl und Farbe im Abfluss, Abgase). Lesen Sie zu jedem Bild den Satz vor.', 'Lachendes Gesicht = gut für die Erde, trauriges Gesicht = nicht gut.');
}

/* ================================================================ K-779 Essen aus aller Welt */
function essenwelt(lv, rng) {
  const o = [];
  // level 1 always has a dish from another part of the world (fix round 2026-12-17)
  // every level has the dish from another part of the world (fix 2026-12-17: «aus aller Welt» must show the world)
  const its = rng.shuffle([D.FOOD_TOOLS.find((x) => x.world)].concat(take(rng, D.FOOD_TOOLS.filter((x) => !x.world), lv)));
  o.push(sec('Womit isst man das oft? Kreuze an.', () => P.mcCards(rng, its.map((x) => ({ q: '', fig: x.food, r: pic(x.r[0], x.r[1], 56), w: x.w.map((y) => pic(y[0], y[1], 56)), calc: `essen:${x.name}` })), { figSize: 84, layout: 'row', gap: 8 })));
  readList('Zum Vorlesen (Aufgabe 1)', its.map((x, i) => `${i + 1}. ${x.name}`));
  o.push(sec(lv === 3 ? 'Male ein Essen aus einem anderen Land.' : 'Male dein Lieblingsessen.', () => KIT.fill('draw', '', lv === 3 ? 'Aufgabe 2: Ein Essen aus einem anderen Land, z. B. Pizza aus Italien oder Reis mit Stäbchen. Jedes Essen zählt.' : 'Aufgabe 2: Jedes Lieblingsessen zählt; das Kind erzählt, womit es isst.', 90)));
  return done(o, 'Essen aus aller Welt', 'Die Kinder lernen, dass Menschen auf der Welt mit verschiedenen Dingen essen: mit Löffel, Gabel, Stäbchen oder mit der Hand. Jede Art zu essen ist richtig. Gefragt ist, womit man das Essen oft isst (Suppe mit dem Löffel, Reis in der Schale mit Stäbchen, Brezel mit der Hand, Spaghetti mit der Gabel). Nennen Sie jedes Essen, bevor die Kinder ankreuzen.', 'Bringen Sie, wenn möglich, Stäbchen mit und lassen Sie die Kinder damit essen.');
}

/* ================================================================ K-780 Besondere Orte */
function orte(lv, rng) {
  const o = [];
  const placeOpts = () => D.PLACES.map((p) => pic(p[0], p[1], 84));
  if (lv === 1) {
    const order = rng.shuffle([0, 1, 2]);
    o.push(sec('Hör zu: Welcher Ort ist gemeint? Kreuze an.', () => col(order.map((k) => KIT.cardAuto(KIT.pick(placeOpts(), k, { calc: `ort:${D.PLACES[k][1]}`, gap: 30 }), 'padding:6px 14px;align-items:center')))));
    readList('Zum Vorlesen (Aufgabe 1)', order.map((k, i) => `${i + 1}. ${D.PLACES[k][2]} Wo ist die ${D.PLACES[k][1]}?`));
  } else {
    // level 2: two signs; level 3: all three signs and a drawing of what people do there (fix round 2026-12-17)
    const signs = rng.shuffle(D.PLACE_SIGNS.slice()).slice(0, lv === 2 ? 2 : 3);
    o.push(sec('Wohin gehört das? Kreuze den Ort an.', () => P.mcCards(rng, signs.map((s) => ({ q: '', fig: s[0], r: pic(D.PLACES.find((p) => p[1] === s[2])[0], s[2], 72), w: D.PLACES.filter((p) => p[1] !== s[2]).map((p) => pic(p[0], p[1], 72)), calc: `zeichen:${s[1]}` })), { figSize: 80, layout: 'row', gap: 8 })));
    readList('Zum Vorlesen (Aufgabe 1)', signs.map((s, i) => `${i + 1}. Das ist ${s[3]}. Zu welchem Ort gehört das?`));
  }
  if (lv === 3) o.push(sec('Was machen Menschen an diesen Orten? Male.', () => KIT.fill('draw', '', `Aufgabe 2: ${D.PLACE_DO} Jedes Bild zählt, auch ein Bild von einem Fest oder vom Singen.`, 90)));
  else o.push(sec('Male einen Ort, an dem du gern still bist.', () => KIT.fill('draw', '', 'Aufgabe 2: Jeder Ort zählt (ein Gotteshaus, ein Platz in der Natur, eine Ecke zu Hause).', 90)));
  return done(o, 'Besondere Orte', 'Die Kinder lernen Orte kennen, an denen Menschen beten: die Kirche (Christen, Glocken), die Moschee (Muslime, Minarett), die Synagoge (Juden, Tora, Davidstern). Sprechen Sie mit Achtung über alle Religionen und über Kinder ohne Religion.', 'Fragen Sie, welche Orte die Kinder kennen; jede Familie hat eigene besondere Orte.');
}

/* ================================================================ K-781 Planen, zählen, messen */
/** n cards that are not the same task (drawn again until they differ in what they ask) */
function distinct(make, n) { const out = [], seen = new Set(); for (let t = 0; out.length < n && t < 50; t++) { const s = KIT.snap(); const h = make(); const k = (h.match(/data-lc-count="\d+"|data-lc-tally="\d+"/g) || []).join(); if (seen.has(k)) { KIT.back(s); continue; } seen.add(k); out.push(h); } return out; }
/** n pictures in a row; spec may be a list (the pictures alternate: girls and boys) */
function picRowN(spec, n, size = 48) { const s = [].concat(spec); return `<div data-lc-count="${n}" style="display:flex;gap:6px">${Array.from({ length: n }, (_, i) => KIT.fig(s[i % s.length], size)).join('')}</div>`; }
function picnicItem(rng, enough) {
  const kids = rng.int(3, 5), cups = kids + rng.pick(enough === undefined ? [-2, -1, 0, 1] : enough ? [0, 1] : [-2, -1]);
  return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:16px"><div style="display:flex;flex-direction:column;gap:6px">${picRowN(rng.shuffle(D.PICNIC_KIDS.slice()), kids)}${picRowN(D.PICNIC[1][0], cups)}</div><div style="margin-left:auto">${KIT.pick(FACES(38), cups >= kids ? 0 : 1, { calc: `reicht:${kids}:${cups}`, gap: 14 })}</div></div>`, 'padding:6px 14px');
}
/** level 3: a paper chain that should reach the door; how many rings are still missing (counted on the dashed rings) */
function doorItem(rng) {
  const have = rng.int(3, 6), miss = rng.int(2, 4);
  const alts = rng.shuffle([miss - 1, miss + 1, miss + 2].filter((x) => x >= 1 && x <= 6)).slice(0, 2);
  const { opts, right } = KIT.place(rng, miss, alts, rng.int(0, 2));
  return KIT.cardAuto(`<div style="display:flex;flex-direction:column;gap:8px;align-items:flex-start">${ART.chainToDoor(have, miss)}${KIT.pick(opts.map((x) => ({ html: ART.dots(x, 54), text: String(x) })), right, { calc: `tuer:${miss}`, gap: 18 })}</div>`, 'padding:6px 14px');
}
function recipeItem(rng) {
  const n = rng.int(2, 5), alts = rng.shuffle([n - 1, n + 1].filter((x) => x >= 1 && x <= 6)).slice(0, 2);
  const opts = [n].concat(alts), pos = rng.int(0, opts.length - 1); const { opts: o2, right } = KIT.place(rng, n, alts, pos);
  return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:16px">${picRowN('fruits/apple', n, 48)}<div style="margin-left:auto">${KIT.pick(o2.map((x) => ({ html: ART.dots(x, 54), text: String(x) })), right, { calc: `dots:${n}`, gap: 14 })}</div></div>`, 'padding:6px 14px');
}
function chainItem(rng, longest) {
  const ns = take(rng, [3, 4, 5, 6, 7, 8], 3), t = longest ? Math.max(...ns) : Math.min(...ns);
  return KIT.cardAuto(KIT.pick(ns.map((x) => ({ html: ART.chain(x, 30), text: `${x} Ringe` })), ns.indexOf(t), { calc: `kette:${longest ? 'max' : 'min'}:${ns.join(',')}`, vertical: true, gap: 8, optRow: true }), 'padding:6px 14px');
}
function planen(lv, rng) {
  const o = [];
  const read = [];
  if (lv === 1) {
    // one picnic where the cups are enough and one where they are not (fix 2026-12-17: two «ja» taught nothing)
    o.push(sec('Picknick: Bekommt jedes Kind einen Becher?', () => col(rng.shuffle([true, false]).map((e) => picnicItem(rng, e)))));
    read.push('Aufgabe 1: Für jedes Kind ein Becher. Reichen die Becher? Lachendes Gesicht = ja, trauriges Gesicht = nein.');
    o.push(sec('Welche Papierkette ist am längsten? Kreuze an.', () => chainItem(rng, true)));
  } else if (lv === 2) {
    o.push(sec('Picknick: Bekommt jedes Kind einen Becher?', () => picnicItem(rng)));
    read.push('Aufgabe 1: Für jedes Kind ein Becher. Reichen die Becher?');
    o.push(sec('Apfelkuchen: Wie viele Äpfel? Kreuze die Karte an.', () => col(distinct(() => recipeItem(rng), 2))));
    read.push('Aufgabe 2: Im Rezept sind so viele Äpfel. Kreuzt die Punktekarte an, die genauso viele Punkte hat.');
    o.push(sec('Welche Papierkette ist am längsten? Kreuze an.', () => chainItem(rng, true)));
  } else {
    o.push(sec('Apfelkuchen: Wie viele Äpfel? Kreuze die Karte an.', () => col(distinct(() => recipeItem(rng), 2))));
    read.push('Aufgabe 1: Kreuzt die Punktekarte an, die genauso viele Punkte hat, wie Äpfel im Rezept sind.');
    o.push(sec('Die Kette soll bis zur Tür reichen. Wie viele Ringe fehlen noch? Kreuze an.', () => doorItem(rng)));
    read.push('Aufgabe 2: Die Papierkette soll bis zur Tür reichen. Die gestrichelten Ringe fehlen noch. Zählt sie und kreuzt die Punktekarte an.');
  }
  KIT.readAloud('Zum Vorlesen', read.join('\n'));
  o.push(sec('Male eine Papierkette, die länger ist als deine Hand.', () => KIT.fill('draw', '', 'Das letzte Feld: Eine Kette aus Ringen; das Kind vergleicht sie mit seiner Hand. Jede längere Kette zählt.', 80)));
  return done(o, 'Wir planen: zählen und messen', 'Die Kinder planen wie im Alltag: Sie vergleichen eins zu eins (für jedes Kind ein Becher), zählen Mengen für ein Rezept ab und vergleichen Längen (welche Papierkette ist am längsten; auf Stufe 3: wie viele Ringe fehlen noch bis zur Tür). Ohne Ziffern: die Kinder vergleichen Bilder, Punkte und Ringe.', 'Basteln Sie danach eine echte Papierkette für das Gruppenfest.');
}

/* ================================================================ K-782 Bildzeichen */
function bildzeichen(lv, rng) {
  const o = [];
  const boxes = take(rng, D.BOXES, lv + 1), n = lv + 3;
  const colW = lv === 3 ? 104 : 120;
  const per = boxes.map(() => 1); for (let i = boxes.length; i < n; i++) per[rng.int(0, boxes.length - 1)]++;
  const rows = rng.shuffle(boxes.flatMap((b, k) => take(rng, b.items, Math.min(per[k], 4)).map((x) => ({ html: picRow(x[0], x[1], 52), c: k, calc: `kiste:${x[1]}` }))));
  o.push(sec('Wohin räumst du es? Kreuze die Kiste an.', () => P.sortTable(rows, boxes.map((b) => picHead(b.label[0], b.label[1], colW, 50)), { colW, headH: 84, gap: 6 })));
  o.push(sec('Male ein Bildzeichen für eine Kiste in deinem Zimmer.', () => KIT.fill('draw', '', 'Aufgabe 2: Ein einfaches Bild, das zeigt, was in die Kiste gehört. Jede Idee zählt.', 90)));
  return done(o, 'Ordnung mit Bildzeichen', 'Die Kinder lesen Bildzeichen: Das Bild auf der Kiste zeigt, was hineingehört (Basteln, Musik, Küche, Garderobe). So finden alle die Dinge wieder, auch wer noch nicht lesen kann.', 'Nennen Sie jedes Bild und jede Kiste, bevor die Kinder ankreuzen. Kleben Sie danach in der Gruppe Bildzeichen auf die Kisten.');
}

/* ================================================================ K-783 Von oben */
function vonoben(lv, rng) {
  const o = [];
  const nI = lv === 3 ? 4 : 3, nO = lv === 1 ? 3 : 4;
  const its = take(rng, D.TOPS, nI);
  o.push(sec('So sieht es von oben aus. Kreuze an.', () => P.mcCards(rng, its.map((x) => ({ q: '', fig: x[0], r: { html: ART.topView(x[2], 60), text: x[1] + ' von oben' }, w: take(rng, D.TOPS.filter((y) => y !== x), nO - 1).map((y) => ({ html: ART.topView(y[2], 60, ART.TOP_COL[x[2]]), text: y[1] + ' von oben' })), calc: `oben:${x[2]}` })), { figSize: 72, layout: 'row', gap: 8 })));
  o.push(sec('Male deinen Tisch von oben, mit allem darauf.', () => KIT.fill('draw', '', 'Aufgabe 2: Ein Bild aus der Vogelperspektive (Teller und Tasse als Kreise). Jedes Bild zählt.', 90)));
  return done(o, 'Von oben gesehen', 'Die Kinder lernen die Vogelperspektive kennen: Von oben sieht eine Tasse wie ein Kreis mit Henkel aus, ein Topf wie ein Kreis mit zwei Griffen, ein Bett wie ein Rechteck mit Kissen. Jedes Ding hat von oben dieselbe Farbe wie von der Seite; alle Bilder einer Reihe haben diese Farbe, so entscheidet die Form. So entsteht später eine Karte oder eine Schatzkarte.', 'Nennen Sie jedes Ding, bevor die Kinder ankreuzen. Legen Sie danach echte Dinge auf den Boden und lassen Sie die Kinder von einem Stuhl aus von oben schauen.');
}

/* ================================================================ K-784 Instrumente bauen */
function instrumente(lv, rng) {
  const o = [];
  const its = take(rng, D.BUILD, lv === 1 ? 2 : 3);
  o.push(sec('Was brauchst du für das Instrument? Kreuze an.', () => P.mcCards(rng, its.map((x) => ({ q: '', fig: x.inst[0], r: pic(x.r[0], x.r[1], 56), w: x.w.map((y) => pic(y[0], y[1], 56)), calc: `bau:${x.inst[1]}` })), { figSize: 80, layout: 'row', gap: 8 })));
  const read = its.map((x, i) => `${i + 1}. ${x.ask}`);
  if (lv === 3) {
    // level 3 (design): a thick and a thin rubber band; which one sounds lower or higher (fix round 2026-12-17)
    const q = rng.pick(['tiefer', 'höher']), order = rng.shuffle(['dick', 'dünn']);
    o.push(sec(`Welches Gummiband klingt ${q}? Kreuze an.`, () => KIT.cardAuto(KIT.pick(order.map((k) => ({ html: ART.bandBox(k, 110), text: `${k}es Gummiband` })), order.indexOf(D.BANDS[q]), { calc: `band:${q}`, gap: 40 }), 'padding:6px 14px;align-items:center')));
    read.push(`Aufgabe 2: Über jeder Schachtel ist ein Gummiband gespannt, ein dickes und ein dünnes. Welches Band klingt ${q}, wenn ihr daran zupft? Probiert es danach aus.`);
  }
  readList('Zum Vorlesen', read);
  o.push(sec('Male dein eigenes Instrument.', () => KIT.fill('draw', '', `Aufgabe ${lv === 3 ? 3 : 2}: Ein Instrument aus Dingen aus dem Haushalt; das Kind erzählt, wie es klingt.`, 90)));
  return done(o, 'Instrumente bauen', 'Die Kinder überlegen, wie man aus Alltagsdingen Instrumente baut: auf einem Topf trommeln, Reis in einer Dose rasseln lassen, Gummibänder über eine Schachtel spannen, Flaschen mit Wasser füllen. Auf Stufe 3: Ein dickes Gummiband klingt tiefer, ein dünnes höher.', 'Bauen Sie die Instrumente danach wirklich und spielen Sie gemeinsam; lassen Sie die Kinder an einem dicken und einem dünnen Gummiband zupfen.');
}

/* ================================================================ K-785 Große Fragen */
function grossefragen(lv, rng) {
  const o = [];
  const qs = take(rng, D.BIG_Q, 2);
  if (lv === 1) {
    o.push(sec(qs[0], () => KIT.fill('draw', 'Male, was du denkst.', `Aufgabe 1: „${qs[0]}“ Es gibt keine falsche Antwort; das Kind erzählt zu seinem Bild.`, 200)));
  } else if (lv === 2) {
    o.push(sec(qs[0], () => KIT.draw(W, 250, 'Male, was du denkst.', `Aufgabe 1: „${qs[0]}“ Es gibt keine falsche Antwort.`)));
    o.push(sec(qs[1], () => KIT.fill('draw', 'Male, was du denkst.', `Aufgabe 2: „${qs[1]}“ Es gibt keine falsche Antwort.`, 200)));
  } else {
    const yn = take(rng, D.BIG_YN, 2);
    o.push(sec('Was meinst du? Daumen hoch heißt ja, Daumen runter heißt nein.', () => col(yn.map((q) => KIT.cardAuto(`<div data-lc-open="1" style="display:flex;align-items:center;gap:20px">${KIT.sent(q, 360)}<div style="margin-left:auto;display:flex;gap:26px">${[true, false].map((up) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${ART.thumb(up, 40)}${K.L2A.tickBox(24)}</div>`).join('')}</div></div>`, 'padding:6px 14px')))));
    KIT.note(`Aufgabe 1: „${yn[0]}“ und „${yn[1]}“ – jede Meinung zählt, wenn das Kind sagt, warum.`);
    o.push(sec(qs[0], () => KIT.fill('draw', 'Male, was du denkst.', `Aufgabe 2: „${qs[0]}“ Es gibt keine falsche Antwort.`, 200)));
  }
  return done(o, 'Große Fragen', 'Die Kinder staunen und denken über große Fragen nach. Es gibt keine richtige oder falsche Antwort: Jede Idee wird ernst genommen. Fragen Sie nach: „Wie meinst du das?“, „Wer denkt etwas anderes?“', 'Setzen Sie sich im Kreis zusammen und sammeln Sie die Gedanken, bevor die Kinder malen.');
}

/* ================================================================ K-786 Helfen */
function tallyItem(rng, hi = 6) {
  const n = rng.int(hi <= 4 ? 2 : 3, hi), alts = rng.shuffle([n - 1, n + 1].filter((x) => x >= 2 && x <= 6));
  const all = [n].concat(alts.slice(0, 2)); while (all.length < 3) { const x = rng.int(2, 6); if (!all.includes(x)) all.push(x); }
  const { opts, right } = KIT.place(rng, n, all.slice(1), rng.int(0, 2));
  return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:16px">${KIT.fig('At the Supermarket/can', 52)}${ART.tally(n, 34)}<div style="margin-left:auto">${KIT.pick(opts.map((x) => ({ html: ART.dots(x, 54), text: String(x) })), right, { calc: `strich:${n}`, gap: 14 })}</div></div>`, 'padding:6px 14px');
}
function helfen(lv, rng) {
  const o = [];
  const its = take(rng, D.NEED_HELP, lv === 1 ? 2 : lv === 2 ? 3 : 2);
  o.push(sec('Wie kannst du helfen? Kreuze an.', () => P.mcCards(rng, its.map((x) => ({ q: '', r: pic(x.r[0], x.r[1], 70), w: x.w.map((y) => pic(y[0], y[1], 70)), calc: `hilfe:${x.ask}` })), { layout: 'row', gap: 8 })));
  readList('Zum Vorlesen (Aufgabe 1)', its.map((x, i) => `${i + 1}. ${x.ask}`));
  if (lv >= 2) {
    // level 2 counts single strokes to 4; level 3 meets the bundle of five (shown first, teacher page)
    o.push(sec('Futter für das Tierheim: Kreuze die Punktekarte an.', () => col(distinct(() => tallyItem(rng, lv === 2 ? 4 : 6), lv === 2 ? 1 : 2))));
    KIT.readAloud('Zum Vorlesen (Aufgabe 2)', 'Die Gruppe hat Dosen mit Futter für das Tierheim gesammelt. Für jede Dose gibt es einen Strich. Kreuzt die Punktekarte an, die genauso viele Punkte hat, wie es Striche sind.');
  }
  o.push(sec(lv === 3 ? 'Pate sein: Male, wie du einem kleinen Kind hilfst.' : 'Male, wie du jemandem hilfst.', () => KIT.fill('draw', '', 'Das letzte Feld: Eine Hilfe aus dem Alltag des Kindes. Jede Idee zählt.', 90)));
  return done(o, 'Helfen', 'Die Kinder erkennen, wer Hilfe braucht und was hilft (einem gefallenen Kind aufhelfen, Futter für das Tierheim sammeln, Kaputtes kleben), zählen gesammelte Spenden mit einer Strichliste und denken an Patenschaften für Jüngere. Auf Stufe 2 hat die Strichliste nur einzelne Striche (bis 4), auf Stufe 3 auch das Fünferbündel.', 'Zeigen Sie vor Stufe 3 an der Tafel das Fünferbündel: Vier Striche und ein Querstrich sind fünf. Eine Spendenaktion für ein Tierheim in der Nähe macht das Thema greifbar.');
}

/* ================================================================ K-787 Erst fragen! */
function erstfragen(lv, rng) {
  const o = [];
  const n = lv === 1 ? 4 : 6, ng = n === 4 ? rng.int(1, 3) : rng.int(2, 4);
  const its = P.mixRows(rng, take(rng, D.ASK_FIRST.filter((x) => x[1]), ng).concat(take(rng, D.ASK_FIRST.filter((x) => !x[1]), n - ng)), (x) => x[1] === 1);
  const opts = () => [{ html: KIT.face('happy', 40), text: 'allein' }, { html: KIT.fig('classroom/teacher', 50), text: 'erst fragen' }];
  o.push(sec('Darfst du das allein, oder fragst du erst? Kreuze an.', () => grid(its.map((x) => `${KIT.fig(x[0], lv === 1 ? 96 : 76)}${KIT.pick(opts(), x[1] ? 0 : 1, { calc: `frag:${x[1]}`, gap: 24 })}`), 2)));
  readList('Zum Vorlesen (Aufgabe 1, Bild für Bild)', its.map((x, i) => `${i + 1}. ${x[2]}`));
  o.push(sec('Male, wen du fragst, wenn du unsicher bist.', () => KIT.fill('draw', '', 'Aufgabe 2: Eine erwachsene Person, der das Kind vertraut. Jede Person zählt.', 80)));
  return done(o, 'Erst fragen!', 'Die Kinder lernen: Manche Dinge darf ich allein (ein Buch anschauen, ein Hörspiel hören). Bevor ich etwas von mir zeige, verschicke, eintippe oder kaufe, frage ich erst einen Erwachsenen. Lachendes Gesicht = allein, Bild der Erzieherin = erst fragen.', 'Lesen Sie jede Situation vor und lassen Sie die Kinder begründen.');
}

/* ================================================================ K-788 Meine Lieblingsmedien */
function medienlieblinge(lv, rng) {
  const o = [];
  const n = lv === 1 ? 3 : lv === 2 ? 4 : 6;
  const rows = rng.shuffle(lv === 3 ? D.MEDIA.slice() : [0, 1, 2].map((k) => rng.pick(D.MEDIA.filter((x) => x[2] === k))).concat(take(rng, D.MEDIA, 6)).filter((x, i, a) => a.indexOf(x) === i).slice(0, n)).map((x) => ({ html: picRow(x[0], x[1], 52), c: x[2], calc: `medium:${x[1]}` }));
  o.push(sec('Lesen, Hören oder Bildschirm? Kreuze an.', () => P.sortTable(rows, D.MEDIA_HEADS.map((h) => picHead(h[0], h[1], 116, 48)), { colW: 116, headH: 80, gap: 6 })));
  o.push(sec(lv === 3 ? 'Male, was du ohne Bildschirm gern machst.' : 'Male dein Lieblingsmedium: ein Buch, ein Hörspiel oder eine Sendung.', () => KIT.fill('draw', '', 'Aufgabe 2: Jedes Bild zählt; das Kind erzählt dazu. Kein Medium ist besser als ein anderes.', 90)));
  return done(o, 'Meine Lieblingsmedien', 'Die Kinder ordnen Medien danach, wie man sie nutzt: zum Lesen und Anschauen (Buch, Zeitschrift, Brief), zum Hören (Radio, Hörspiel, Kopfhörer) oder am Bildschirm (Fernseher, Tablet, Computer), und sprechen über ihre Lieblingsmedien.', 'Nennen Sie jedes Bild, bevor die Kinder ankreuzen. Fragen Sie danach: „Was machst du gern ohne Bildschirm?“');
}

/* ================================================================ G1-963 Bild, Zahl oder Buchstabe? */
const glyph = (g) => `<span class="lc-t" data-dk-box style="font-size:40px;line-height:46px;font-family:'Nunito',sans-serif">${esc(g)}</span>`;
function bzb(lv, rng) {
  const o = [];
  let rows, cols;
  if (lv < 3) {
    const n = lv === 1 ? 5 : 6, ks = rng.shuffle([0, 1, 2, 0, 1, 2].slice(0, n));
    const pics = take(rng, D.PICS, 3), digs = take(rng, D.DIGITS, 3), lets = take(rng, D.LETTERS, 3); const used = [0, 0, 0];
    rows = ks.map((k) => { const i = used[k]++; return k === 0 ? { html: KIT.fig(pics[i][0], 54), c: 0, calc: 'bzb:bild' } : k === 1 ? { html: glyph(digs[i]), c: 1, calc: 'bzb:zahl' } : { html: glyph(lets[i]), c: 2, calc: 'bzb:buchstabe' }; });
    cols = ['Bild', 'Zahl', 'Buch|stabe'];
  } else {
    const ks = rng.shuffle([0, 1, 2, 0, 1, 2]);
    const lets = take(rng, D.LETTERS, 2), words = take(rng, D.WORDS1, 2), nums = take(rng, ['12', '25', '40', '17', '33'], 2); const used = [0, 0, 0];
    rows = ks.map((k) => { const i = used[k]++; return { html: glyph([lets, words, nums][k][i]), c: k, calc: `bzb:${['buchstabe', 'wort', 'zahl'][k]}` }; });
    cols = ['Buch|stabe', 'Wort', 'Zahl'];
  }
  o.push(sec(lv < 3 ? 'Bild, Zahl oder Buchstabe? Kreuze an.' : 'Buchstabe, Wort oder Zahl? Kreuze an.', () => P.sortTable(rows, cols, { colW: 112, headH: 46 })));
  o.push(sec(lv < 3 ? 'Schreib die Buchstaben deines Namens.' : 'Schreib ein Wort und eine Zahl.', () => KIT.fill('write', '', lv < 3 ? 'Aufgabe 2: Die Buchstaben des eigenen Namens; jede Schreibweise des Kindes zählt.' : 'Aufgabe 2: Ein Wort aus Buchstaben und eine Zahl aus Ziffern.', 90)));
  return done(o, lv < 3 ? 'Bild, Zahl oder Buchstabe?' : 'Buchstabe, Wort oder Zahl?', 'Die Kinder unterscheiden Bilder, Zahlen und Buchstaben (auf Stufe 3 Buchstaben, Wörter und Zahlen): Mit Buchstaben schreibt man Wörter, mit Ziffern schreibt man Zahlen, ein Bild zeigt etwas.', 'Zeigen Sie Beispiele aus der Klasse: das Namensschild, die Hausnummer, ein Bild.');
}

/* ================================================================ G1-964 So sitze ich, so halte ich den Stift */
function sitzen(lv, rng) {
  const o = [];
  const n = lv === 1 ? 2 : lv === 2 ? 4 : 6;
  const ng = n === 2 ? 1 : n === 4 ? rng.int(1, 3) : 3;
  const its = P.mixRows(rng, take(rng, D.POSTURE1.filter((x) => x[1]), ng).concat(take(rng, D.POSTURE1.filter((x) => !x[1]), n - ng)), (x) => x[1] === 1);
  o.push(sec('So ist es gut. So nicht. Kreuze das Gesicht an.', () => grid(its.map((x) => `${KIT.fig(x[0], n === 2 ? 130 : n === 4 ? 96 : 80)}${KIT.pick(FACES(40), x[1] ? 0 : 1, { calc: `haltung:${x[1]}`, gap: 24 })}`), 2)));
  readList('Zum Vorlesen (Aufgabe 1, Bild für Bild)', its.map((x, i) => `${i + 1}. ${x[2]}`));
  o.push(sec('Schwungübung: Male Wellen und Bögen auf die Linien.', () => KIT.fill('write', '', 'Aufgabe 2: Gleichmäßige Wellen und Bögen von links nach rechts, mit lockerer Stifthaltung.', 120)));
  return done(o, 'So sitze ich, so halte ich den Stift', 'Die Kinder lernen eine gute Schreibhaltung: gerade sitzen, beide Füße auf dem Boden, den Stift locker mit drei Fingern halten. Danach üben sie Schwünge auf Linien.', 'Machen Sie vor dem Schreiben eine Fingerübung: Fingerspiel oder Hände ausschütteln.', 8);
}

/* ================================================================ G1-965 Häufige Wörter */
function haeufig(lv, rng) {
  const o = [];
  const big = (w) => `<span class="lc-t" data-dk-box style="font-size:28px;line-height:34px;padding:0 14px;border:2.5px dashed #146B5E;border-radius:10px">${esc(w)}</span>`;
  if (lv === 1) {
    o.push(sec('Finde das gleiche Wort. Kreise es ein.', () => P.mcCards(rng, take(rng, D.FIND, 5).map((x) => ({ q: '', pre: big(x[0]), r: x[0], w: x[1], calc: `gleich:${x[0]}` })), { layout: 'row' })));
    o.push(sec('Schreib die Wörter ab: und, ist, die, ich', () => KIT.fill('write', '', 'Aufgabe 2: Die vier Wörter, richtig abgeschrieben.', 90)));
  } else if (lv === 2) {
    o.push(sec('Welches Wort passt in den Satz? Kreise ein.', () => P.mcCards(rng, take(rng, D.CLOZE, 5).map((x) => ({ q: x[0], r: x[1], w: x[2], calc: `lueckenwort:${x[0]}` })), { layout: 'row' })));
    o.push(sec('Schreib einen Satz mit „und“ und „ist“.', () => KIT.fill('write', '', 'Aufgabe 2: Ein Satz, in dem „und“ und „ist“ richtig geschrieben sind.', 90)));
  } else {
    const sp = take(rng, D.SPELL3, 4);
    o.push(sec('Wie schreibt man das Wort richtig? Kreise ein.', () => P.mcCards(rng, sp.map((x) => ({ q: '', r: x[0], w: x[1], calc: `richtig:${x[0]}` })), { layout: 'row' })));
    // level 3 (design): three words in the read – cover – write – check rows (Klappfeld; fix round 2026-12-17)
    const ws = take(rng, D.COVER3.filter((w) => !sp.some((x) => x[0] === w)), 3); // never a word of task 1
    const steps = ['1 lesen', '2 abdecken', '3 schreiben', '4 prüfen'].map((s) => `<span class="lc-t" data-dk-box style="font-size:17px;line-height:22px;padding:0 8px;border-radius:8px;background:#DDEBE8">${esc(s)}</span>`).join('');
    const row = (w) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:12px"><div data-lc-cover="${esc(w)}" style="width:150px;display:flex;justify-content:center">${big(w)}</div><div style="align-self:stretch;border-left:2.5px dashed #8A8276" title="falten"></div><div style="flex:1 1 auto">${KIT.write(1, W - 270, null, 44)}</div><div style="display:flex;flex-direction:column;align-items:center;gap:2px">${K.L2A.tickBox(26)}</div></div>`, 'padding:6px 14px');
    o.push(sec('Lies das Wort, klapp es weg, schreib es auswendig und prüfe.', () => `<div style="display:flex;gap:8px;flex-wrap:wrap">${steps}</div>${col(ws.map(row))}`));
    KIT.note(`Aufgabe 2: ${ws.join(', ')} – richtig aus dem Gedächtnis geschrieben und selbst mit dem Wort verglichen (Haken).`);
    o.push(sec('Schreib einen Satz mit einem Wort aus Aufgabe 2.', () => KIT.fill('write', '', 'Aufgabe 3: Ein Satz mit einem der drei Wörter, das Wort richtig geschrieben. Jeder Satz zählt.', 100)));
  }
  return done(o, 'Häufige Wörter', 'Die Kinder lernen Wörter, die in fast jedem Text vorkommen (und, ist, die, mit, auf), sicher zu erkennen und zu schreiben. Auf Stufe 3 üben sie häufige Merkwörter (viel, vielleicht, Vater, Vogel, nämlich, immer) und schreiben drei Wörter im Abschreibverfahren: lesen, abdecken (das Blatt an der gestrichelten Linie nach hinten falten), auswendig schreiben, mit dem Wort vergleichen.', 'Hängen Sie die häufigsten Wörter als Wortwand in die Klasse. Zeigen Sie das Falten am Klappfeld einmal vor.');
}

const MODES = { stadtland, erde, essenwelt, orte, planen, bildzeichen, vonoben, instrumente, grossefragen, helfen, erstfragen, medienlieblinge, bzb, sitzen, haeufig };
module.exports = { MODES };
