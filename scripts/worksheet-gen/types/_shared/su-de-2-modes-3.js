/**
 * su-de-2-modes-3.js — the pages of Batch SU-2 whose pictures all exist, part 2 (German Sachunterricht Klasse 2,
 * 2026-12-08): G2-689 schatten, G2-690 wasser, G2-692 gefahr, G2-694 energie, G2-695 schulhof, G2-697 tiere2,
 * G2-698 kette, G2-699 werkzeug, G2-700 turm, G2-701 fahrzeug. Same shape as su-de-2-modes.js.
 */
'use strict';
const S = require('./su-de-2-kit.js');
const D = require('../../data/sach/su-de-2.js');
const { rowsMixed, draw, teacher, keyLine } = require('./su-de-1-modes.js');
const { take, tfPick, rf, ask, flex } = require('./su-de-2-modes.js');

const { K, W, A2 } = S;
const MODES = {};
const svgCard = (svg, name, right) => ({ html: S.art(svg), name, right });
/** two picture cards side by side, the right one at a place the rng decides */
function pair(rng, a, b, id, h, size = 140) {
  const cards = rng.next() < 0.5 ? [a, b] : [b, a];
  return S.picChoice({ cards, id, cardW: 326, cardH: h, size, caption: false });
}

/* ================================================================ G2-689 Wie ein Schatten entsteht */
MODES.schatten = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Ein Schatten entsteht, wo ein Ding das Licht abhält. Er liegt immer auf der Seite, die von der Lampe weg zeigt. Je näher das Ding an der Lampe ist, desto größer ist sein Schatten an der Wand. Draußen ist der eigene Schatten morgens und abends lang, mittags am kürzesten, weil die Sonne dann am höchsten steht.' };
  const boden = (side, id) => pair(rng, svgCard(A2.schattenBoden(side, true, 250), 'Schatten weg von der Lampe', true), svgCard(A2.schattenBoden(side, false, 250), 'Schatten zur Lampe hin', false), id, 190);
  const wand = (id) => pair(rng, svgCard(A2.schattenWand('near', 250), 'Figur nah an der Lampe', true), svgCard(A2.schattenWand('far', 250), 'Figur weit weg von der Lampe', false), id, 200);
  if (lv === 1) {
    const sides = rng.next() < 0.5 ? ['links', 'rechts'] : ['rechts', 'links'];
    const html = S.part(1, 'Wo liegt der Schatten richtig? Kreuze an.') + boden(sides[0], 'b1') + S.part(2, 'Und hier? Kreuze an.') + boden(sides[1], 'b2') +
      S.part(3, 'Male eine Lampe, einen Becher und seinen Schatten.') + draw('Lampe, Becher, Schatten', 150);
    return { html, meta: { lampe: sides }, extraPages: teacher('Wie ein Schatten entsteht', [{ label: 'Lösung', text: 'Richtig ist jeweils das Bild, auf dem der Schatten von der Lampe weg zeigt.' }, sach]) };
  }
  if (lv === 2) {
    const side = rng.next() < 0.5 ? 'links' : 'rechts'; const sents = tfPick(rng, D.SCHATTEN_SAETZE, 2, 1);
    const html = S.part(1, 'Wo liegt der Schatten richtig? Kreuze an.') + boden(side, 'b1') + S.part(2, 'Bei welchem Bild ist der Schatten an der Wand größer? Kreuze an.') + wand('w1') +
      S.part(3, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 });
    return { html, meta: { lampe: [side], saetze: sents.map((r) => r[0]) }, extraPages: teacher('Wie ein Schatten entsteht', [{ label: 'Lösung', text: 'Schatten weg von der Lampe · der größere Schatten: die Figur nah an der Lampe · ' + rf(sents) }, sach]) };
  }
  const sents = tfPick(rng, D.SCHATTEN_SAETZE, 3, 2);
  const box = (lab) => K.card(`${S.word(lab)}<div style="flex:1;width:100%;border:2px dashed #C8BFAE;border-radius:8px"></div>`, 326, 130, '', 'display:flex;flex-direction:column;gap:4px;padding:8px;');
  const html = S.part(1, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 48, gap: 5 }) + S.part(2, 'Bei welchem Bild ist der Schatten an der Wand größer?') + wand('w1') +
    S.part(3, 'Draußen: Ein Kind umfährt deinen Schatten mit Kreide. Male ihn morgens und mittags.') + flex(box('morgens') + box('mittags'));
  return { html, meta: { saetze: sents.map((r) => r[0]) }, extraPages: teacher('Wie ein Schatten entsteht', [{ label: 'Lösung', text: rf(sents) + ' · die Figur nah an der Lampe · Morgens ist der Schatten lang, mittags kurz.' }, sach]) };
};

/* ================================================================ G2-690 Wasser ist flüssig */
MODES.wasser = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Wasser ist flüssig: Es hat keine feste Form, sondern nimmt die Form seines Gefäßes an, und es fließt nach unten. Beim Umfüllen bleibt es gleich viel Wasser. Auf Butterbrotpapier und Folie bleibt ein Tropfen rund liegen; Schwamm, Taschentuch und Stoff saugen Wasser auf. Im Gefrierfach wird Wasser fest, zu Eis.' };
  const cols = ['saugt Wasser auf', 'saugt kein Wasser auf'];
  const sortOf = (a, b) => rowsMixed(rng, take(rng, D.SAUGT.filter((x) => x.saugt), a).concat(take(rng, D.SAUGT.filter((x) => !x.saugt), b)).map((x) => ({ f: x.f, text: x.f.de, key: x.saugt ? 0 : 1 })));
  const gef = flex(S.art(A2.gefaesse(330)), 0, 'justify-content:center');
  if (lv === 1) {
    const rows = sortOf(2, 2);
    const html = S.part(1, 'Wir füllen das gleiche Wasser um.') + gef + ask(rng, D.WASSER_FRAGEN[0], 'q1', 'col') +
      S.part(2, 'Saugt es Wasser auf? Kreuze an.') + S.sortTable({ cols, rows, colW: 140, rowH: 66, figSize: 56, headH: 38, gap: 5 });
    return { html, meta: { dinge: rows.map((r) => r.text) }, extraPages: teacher('Wasser ist flüssig', [{ label: 'Lösung', text: D.WASSER_FRAGEN[0][1][0] + ' · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  if (lv === 2) {
    const rows = sortOf(2, 4); const sents = tfPick(rng, D.WASSER_SAETZE, 1, 1);
    const html = S.part(1, 'Saugt es Wasser auf? Kreuze an.') + S.sortTable({ cols, rows, colW: 140, rowH: 54, figSize: 48, headH: 38, gap: 5 }) +
      S.part(2, 'Kreuze an.') + ask(rng, D.WASSER_FRAGEN[1], 'q1', 'col') + S.tfRows({ rows: sents, rowH: 48, gap: 5 });
    return { html, meta: { dinge: rows.map((r) => r.text), saetze: sents.map((r) => r[0]) }, extraPages: teacher('Wasser ist flüssig', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · ' + D.WASSER_FRAGEN[1][1][0] + ' · ' + rf(sents) }, sach]) };
  }
  const sents = tfPick(rng, D.WASSER_SAETZE, 3, 2);
  const html = S.part(1, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 48, gap: 5 }) + S.part(2, 'Wir füllen das gleiche Wasser um. Kreuze an.') + gef + ask(rng, D.WASSER_FRAGEN[0], 'q1', 'col');
  return { html, meta: { saetze: sents.map((r) => r[0]) }, extraPages: teacher('Wasser ist flüssig', [{ label: 'Lösung', text: rf(sents) + ' · ' + D.WASSER_FRAGEN[0][1][0] }, sach]) };
};

/* ================================================================ G2-692 Vorsicht: gefährliche Flüssigkeiten */
MODES.gefahr = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Putzmittel, Spiritus, Lampenöl und Gift für Ungeziefer sind keine Getränke. Viele tragen ein Gefahrenzeichen in einer roten Raute: die Flamme (kann leicht brennen), den Totenkopf (sehr giftig), das Ausrufezeichen (kann der Haut oder dem Körper schaden). Nicht jede gefährliche Flasche hat ein Zeichen, und manche sieht aus wie Saft: Was man nicht kennt, nicht trinken und nicht daran riechen, sondern Erwachsene fragen. Wer etwas Gefährliches geschluckt hat: sofort Erwachsenen Bescheid sagen (Giftnotruf).' };
  const cols = ['darf ich trinken', 'Finger weg! Erwachsene fragen'];
  const sortOf = (a, b) => rowsMixed(rng, take(rng, D.FLASCHEN.filter((x) => x.trinken), a).concat(take(rng, D.FLASCHEN.filter((x) => !x.trinken), b)).map((x) => ({ f: x.f, text: x.f.de, key: x.trinken ? 0 : 1 })));
  const ghs = (n) => { const g = take(rng, D.GHS, n); const perm = S.mix(rng, n); return { g, html: S.matchBoard({ lefts: g.map((x) => ({ f: x.f, text: x.de })), rights: perm.map((p) => ({ text: g[p].heisst, long: true })), key: g.map((_, i) => perm.indexOf(i)), cardW: 280, rightW: 300, cardH: 84, figSize: 74, gap: 8 }) }; };
  if (lv === 1) {
    const rows = sortOf(3, 3);
    const html = S.part(1, 'Darfst du das trinken? Kreuze an.') + S.sortTable({ cols, rows, colW: 150, rowH: 84, figSize: 78, headH: 44, gap: 6 }) +
      S.part(2, 'Male eine Flasche, aus der du trinken darfst.') + draw('eine Flasche zum Trinken', 110);
    return { html, meta: { flaschen: rows.map((r) => r.text) }, extraPages: teacher('Vorsicht: gefährliche Flüssigkeiten', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  if (lv === 2) {
    const rows = sortOf(2, 2); const G = ghs(3);
    const html = S.part(1, 'Darfst du das trinken? Kreuze an.') + S.sortTable({ cols, rows, colW: 150, rowH: 80, figSize: 74, headH: 44, gap: 6 }) +
      S.part(2, 'Was sagt das Zeichen? Verbinde.') + G.html;
    return { html, meta: { flaschen: rows.map((r) => r.text), zeichen: G.g.map((x) => x.de) }, extraPages: teacher('Vorsicht: gefährliche Flüssigkeiten', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · ' + keyLine(G.g.map((x) => [x.de, x.heisst])) }, sach]) };
  }
  const G = ghs(3); const sents = tfPick(rng, D.GEFAHR_SAETZE, 3, 2);
  const html = S.part(1, 'Was sagt das Zeichen? Verbinde.') + G.html + S.part(2, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 });
  return { html, meta: { zeichen: G.g.map((x) => x.de), saetze: sents.map((r) => r[0]) }, extraPages: teacher('Vorsicht: gefährliche Flüssigkeiten', [{ label: 'Lösung', text: keyLine(G.g.map((x) => [x.de, x.heisst])) + ' · ' + rf(sents) }, sach]) };
};

/* ================================================================ G2-694 Wasser und Strom sparen */
MODES.energie = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Strom kommt aus der Steckdose; Wasser aus dem Wasserhahn. Waschmaschine und Spülmaschine brauchen beides und stehen deshalb nicht in der Tabelle. Sparen: Licht aus, wenn man den Raum verlässt; Geräte ganz ausschalten statt Stand-by; beim Zähneputzen den Hahn zudrehen; lieber duschen als baden; einen tropfenden Hahn melden.' };
  const cols = ['braucht Strom', 'braucht Wasser'];
  const sortOf = (a, b) => rowsMixed(rng, take(rng, D.GERAETE.filter((x) => x.braucht === 'strom'), a).concat(take(rng, D.GERAETE.filter((x) => x.braucht === 'wasser'), b)).map((x) => ({ f: x.f, text: x.f.de, key: x.braucht === 'strom' ? 0 : 1 })));
  if (lv === 1) {
    const rows = sortOf(3, 3);
    const html = S.part(1, 'Braucht es Strom oder Wasser? Kreuze an.') + S.sortTable({ cols, rows, colW: 140, rowH: 70, figSize: 62, headH: 38, gap: 6 }) +
      S.part(2, 'Male ein Gerät, das du heute benutzt hast.') + draw('ein Gerät von heute', 130);
    return { html, meta: { geraete: rows.map((r) => r.text) }, extraPages: teacher('Wasser und Strom sparen', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  if (lv === 2) {
    const rows = sortOf(3, 3); const q = rng.pick(D.SPAR_FRAGEN);
    const html = S.part(1, 'Braucht es Strom oder Wasser? Kreuze an.') + S.sortTable({ cols, rows, colW: 140, rowH: 62, figSize: 54, headH: 38, gap: 5 }) +
      S.part(2, 'Kreuze an.') + ask(rng, q, 'q1', 'col') + flex(S.art(A2.steckdose(64)) + S.sent('Steck nie etwas anderes in die Steckdose als einen Stecker.', 560), 12, 'justify-content:flex-start');
    return { html, meta: { geraete: rows.map((r) => r.text), frage: q[0] }, extraPages: teacher('Wasser und Strom sparen', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · ' + q[1][0] }, sach]) };
  }
  const sents = tfPick(rng, D.SPAR_SAETZE, 3, 2);
  const html = S.part(1, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 }) + S.part(2, 'Kreuze an.') + D.SPAR_FRAGEN.map((q, i) => ask(rng, q, 'q' + (i + 1), 'col')).join('') +
    S.part(3, 'Mein Sparversprechen für eine Woche:') + K.writeRows(1, W, 40, 8);
  return { html, meta: { saetze: sents.map((r) => r[0]) }, extraPages: teacher('Wasser und Strom sparen', [{ label: 'Lösung', text: rf(sents) + ' · ' + D.SPAR_FRAGEN.map((q) => q[1][0]).join(' · ') }, sach]) };
};

/* ================================================================ G2-695 Unser Schulhof */
const HOF_KEYS = ['sand', 'kletter', 'bank', 'beet', 'rad', 'baum'];
MODES.schulhof = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Der Plan zeigt den Schulhof von oben. Jede Nummer steht an einer Sache: Sandkasten, Klettergerüst, Bank, Beet, Fahrradständer, Baum. Zum Schutz des Schulhofs: nicht im Beet herumlaufen, Müll in den Mülleimer, Bäume und Sträucher nicht beschädigen. Vorschläge bringen die Kinder in den Klassenrat.' };
  const layout = rng.next() < 0.5 ? 0 : 1;
  const nums = S.mix(rng, 6).map((x) => x + 1); const labels = {}; HOF_KEYS.forEach((k, i) => { labels[k] = nums[i]; });
  const qs = (n) => take(rng, D.HOF_FRAGEN, n);
  const qRows = (list, h) => list.map(([k, q], i) => S.numRow(S.sent(q + ' Schreibe die Nummer.', 500), labels[k], 'h' + (i + 1), h)).join('');
  if (lv === 1) {
    const list = qs(3);
    const html = S.part(1, 'Das ist ein Schulhof von oben. Schau dir den Plan an.') + flex(S.art(A2.schulhof(layout, 420, labels)), 0, 'justify-content:center') + qRows(list, 54) +
      S.part(2, 'Was gefällt dir auf unserem Schulhof? Male es.') + draw('was mir gefällt', 110);
    return { html, meta: { plan: layout, fragen: list.map((q) => q[0]) }, extraPages: teacher('Unser Schulhof', [{ label: 'Lösung', text: keyLine(list.map(([k, q]) => [q, labels[k]])) }, sach]) };
  }
  if (lv === 2) {
    const list = qs(5);
    const html = S.part(1, 'Das ist ein Schulhof von oben. Schau dir den Plan an.') + flex(S.art(A2.schulhof(layout, 370, labels)), 0, 'justify-content:center') + qRows(list, 50);
    return { html, meta: { plan: layout, fragen: list.map((q) => q[0]) }, extraPages: teacher('Unser Schulhof', [{ label: 'Lösung', text: keyLine(list.map(([k, q]) => [q, labels[k]])) }, sach]) };
  }
  const H = A2.HOF[layout]; const sents = tfPick(rng, D.HOF_SAETZE, 2, 1);
  const html = S.part(1, 'Schau dir den Plan an.') + flex(S.art(A2.schulhof(layout, 320, labels)) + `<div style="display:flex;flex-direction:column;gap:8px;width:330px">` +
    K.card(`${S.sent('Wie viele Bänke siehst du?', 200)}<div data-c3-item="z1" data-c3-key="${H.baenke.length}">${S.numBox(40)}</div>`, 330, 62, '', 'display:flex;align-items:center;justify-content:space-between;padding:0 12px;') +
    K.card(`${S.sent('Wie viele Bäume siehst du?', 200)}<div data-c3-item="z2" data-c3-key="${H.baum.length}">${S.numBox(40)}</div>`, 330, 62, '', 'display:flex;align-items:center;justify-content:space-between;padding:0 12px;') + '</div>') +
    S.part(2, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 48, gap: 5 }) + S.part(3, 'Mein Vorschlag für den Klassenrat:') + K.writeRows(2, W, 38, 8);
  return { html, meta: { plan: layout, saetze: sents.map((r) => r[0]) }, extraPages: teacher('Unser Schulhof', [{ label: 'Lösung', text: `Bänke: ${H.baenke.length} · Bäume: ${H.baum.length} · ` + rf(sents) }, sach]) };
};

/* ================================================================ G2-697 Tiere in Wiese und Hecke */
MODES.tiere2 = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Insekten haben sechs Beine (Biene, Marienkäfer, Ameise, Schmetterling, Heuschrecke). Die Spinne hat acht Beine und ist kein Insekt. Der Igel hat Stacheln, die Schnecke trägt ihr Haus auf dem Rücken, der Regenwurm lebt in der Erde und lockert den Boden, das Rotkehlchen hat eine orangerote Brust.' };
  if (lv < 3) {
    const n = lv === 1 ? 4 : 6; const r = take(rng, D.TIER_RAETSEL, n); const perm = S.mix(rng, n);
    const html = S.part(1, 'Wer bin ich? Verbinde.') +
      S.matchBoard({ lefts: r.map(([, s]) => ({ text: s, long: true })), rights: perm.map((p) => ({ f: D.TIERE[r[p][0]], text: D.TIERE[r[p][0]].de })), key: r.map((_, i) => perm.indexOf(i)), cardW: 340, rightW: 250, cardH: lv === 1 ? 92 : 74, figSize: lv === 1 ? 80 : 64, gap: lv === 1 ? 9 : 6 }) +
      (lv === 1 ? S.part(2, 'Male ein Tier, das du auf der Wiese gesehen hast.') + draw('ein Tier von der Wiese', 170) : S.part(2, 'Kreuze an.') + S.choose('Wie viele Beine hat ein Insekt?', ['6', '8', '4'], 0, 'q1', rng));
    return { html, meta: { tiere: r.map((x) => x[0]) }, extraPages: teacher('Tiere in Wiese und Hecke', [{ label: 'Lösung', text: keyLine(r.map(([k, s]) => [s, D.TIERE[k].de])) + (lv === 2 ? ' · 6 Beine' : '') }, sach]) };
  }
  const ins = Object.keys(D.INSEKT);
  const rows = rowsMixed(rng, take(rng, ins.filter((k) => D.INSEKT[k]), 4).concat(take(rng, ins.filter((k) => !D.INSEKT[k]), 4)).map((k) => ({ f: D.TIERE[k], text: D.TIERE[k].de, key: D.INSEKT[k] ? 0 : 1 })));
  const cols = ['ist ein Insekt', 'ist kein Insekt'];
  const html = S.part(1, 'Ein Insekt hat sechs Beine. Ist das Tier ein Insekt? Kreuze an.') + S.sortTable({ cols, rows, colW: 130, rowH: 62, figSize: 56, headH: 38, gap: 5 }) +
    S.choose('Wie viele Beine hat eine Spinne?', ['8', '6', '4'], 0, 'q1', rng);
  return { html, meta: { tiere: rows.map((r) => r.text) }, extraPages: teacher('Tiere in Wiese und Hecke', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · Spinne: 8 Beine' }, sach]) };
};

/* ================================================================ G2-698 Wer frisst wen? */
const look = (k) => D.ESSEN[k] || D.TIERE[k] || D.KETTE_TIERE[k];
MODES.kette = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Eine Nahrungskette beginnt immer mit einer Pflanze. Der Pfeil bedeutet: wird gefressen von. Salat → Schnecke → Igel; Eichel → Maus → Eule; Gras → Heuschrecke → Rotkehlchen → Katze (Hauskatzen fangen Gartenvögel).' };
  const chain = (c, id, cw, ch, fs) => { const perm = S.mix(rng, c.length); return { perm, html: S.orderCards({ cards: perm.map((p) => ({ f: look(c[p]), text: look(c[p]).de })), key: perm.map((p) => p + 1), cardW: cw, cardH: ch, figSize: fs, id }) }; };
  const word = (c) => c.map((k) => look(k).de).join(' → ');
  if (lv === 1) {
    const cs = take(rng, D.KETTEN, 2);
    const a = chain(cs[0], 'a', 212, 200, 96), b = chain(cs[1], 'b', 212, 200, 96);
    const html = S.part(1, 'Wer frisst wen? Die Pflanze bekommt die 1. Schreibe 1, 2, 3.') + a.html + S.part(2, 'Und hier? Schreibe 1, 2, 3.') + b.html + S.part(3, 'Kreuze an.') + ask(rng, D.PFEIL_FRAGE, 'q1');
    return { html, meta: { ketten: cs.map((c) => c[0]) }, extraPages: teacher('Wer frisst wen?', [{ label: 'Lösung', text: cs.map(word).join(' · ') + ' · wird gefressen von' }, sach]) };
  }
  if (lv === 2) {
    const cs = rng.shuffle(D.KETTEN.slice()); const ids = ['a', 'b', 'c'];
    const parts = cs.map((c, i) => S.part(i + 1, i ? 'Und hier? Schreibe 1, 2, 3.' : 'Wer frisst wen? Die Pflanze bekommt die 1. Schreibe 1, 2, 3.') + chain(c, ids[i], 212, 172, 70).html).join('');
    return { html: parts, meta: { ketten: cs.map((c) => c[0]) }, extraPages: teacher('Wer frisst wen?', [{ label: 'Lösung', text: cs.map(word).join(' · ') }, sach]) };
  }
  const four = D.KETTEN_4[0]; const three = rng.pick(D.KETTEN.filter((c) => c[0] !== four[0]));
  const a = chain(four, 'a', 158, 186, 84), b = chain(three, 'b', 212, 164, 62); const sents = tfPick(rng, D.KETTE_SAETZE, 2, 1);
  const html = S.part(1, 'Wer frisst wen? Die Pflanze bekommt die 1. Schreibe 1, 2, 3, 4.') + a.html + S.part(2, 'Und hier? Schreibe 1, 2, 3.') + b.html + S.part(3, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 46, gap: 5 });
  return { html, meta: { ketten: [four[0], three[0]], saetze: sents.map((r) => r[0]) }, extraPages: teacher('Wer frisst wen?', [{ label: 'Lösung', text: word(four) + ' · ' + word(three) + ' · ' + rf(sents) }, sach]) };
};

/* ================================================================ G2-699 Werkzeuge sicher benutzen */
MODES.werkzeug = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Säge: sägen; Hammer: nageln; Schraubendreher: schrauben; Schere: schneiden; Maßband: messen; Wasserwaage: prüfen, ob etwas waagerecht liegt. Regeln: die Schere geschlossen mit der Spitze nach unten tragen; vor dem Sägen das Werkstück fest einspannen; nur mit einem Erwachsenen sägen; nach der Arbeit jedes Werkzeug an seinen Platz zurück.' };
  if (lv === 1) {
    const t = take(rng, D.WERKZEUG, 4); const perm = S.mix(rng, 4);
    const html = S.part(1, 'Was macht man mit dem Werkzeug? Verbinde.') +
      S.matchBoard({ lefts: t.map((x) => ({ f: x.f, text: x.f.de })), rights: perm.map((p) => ({ text: t[p].arbeit })), key: t.map((_, i) => perm.indexOf(i)), cardW: 290, rightW: 260, cardH: 94, figSize: 82, gap: 9 }) +
      S.part(2, 'Kreuze an.') + ask(rng, D.WERKZEUG_FRAGEN[0], 'q1', 'col') + S.part(3, 'Male ein Werkzeug, das du kennst.') + draw('ein Werkzeug', 100);
    return { html, meta: { werkzeuge: t.map((x) => x.f.de) }, extraPages: teacher('Werkzeuge sicher benutzen', [{ label: 'Lösung', text: keyLine(t.map((x) => [x.f.de, x.arbeit])) + ' · ' + D.WERKZEUG_FRAGEN[0][1][0] }, sach]) };
  }
  if (lv === 2) {
    const t = D.WERKZEUG; const perm = S.mix(rng, 6); const q = rng.pick(D.WERKZEUG_FRAGEN.slice(1));
    const html = S.part(1, 'Wozu braucht man das Werkzeug? Verbinde.') +
      S.matchBoard({ lefts: t.map((x) => ({ f: x.f, text: x.f.de })), rights: perm.map((p) => ({ text: t[p].satz, long: true })), key: t.map((_, i) => perm.indexOf(i)), cardW: 260, rightW: 320, cardH: 72, figSize: 62, gap: 6 }) +
      S.part(2, 'Kreuze an.') + ask(rng, q, 'q1', 'col');
    return { html, meta: { frage: q[0] }, extraPages: teacher('Werkzeuge sicher benutzen', [{ label: 'Lösung', text: keyLine(t.map((x) => [x.f.de, x.satz])) + ' · ' + q[1][0] }, sach]) };
  }
  const sents = tfPick(rng, D.WERKZEUG_SAETZE, 2, 3); const qs = take(rng, D.WERKZEUG_FRAGEN, 2);
  const html = S.part(1, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 }) + S.part(2, 'Kreuze an.') + qs.map((q, i) => ask(rng, q, 'q' + (i + 1), 'col')).join('');
  return { html, meta: { saetze: sents.map((r) => r[0]), fragen: qs.map((q) => q[0]) }, extraPages: teacher('Werkzeuge sicher benutzen', [{ label: 'Lösung', text: rf(sents) + ' · ' + qs.map((q) => q[1][0]).join(' · ') }, sach]) };
};

/* ================================================================ G2-700 Ein Turm, der stehen bleibt */
const protocol = () => {
  const cell = (s, w) => `<div class="s1-word" data-dk-box style="width:${w}px;font-size:15px">${s}</div>`;
  const line = (w) => `<div style="width:${w}px;height:30px;border-bottom:2px solid #8A8276"></div>`;
  const row = (lab) => K.card(cell(lab, 110) + cell('Höhe:', 60) + line(110) + cell('Steine', 70) + `<span style="display:flex;align-items:center;gap:6px">${K.L2A.tickBox(22)}${cell('hält', 50)}</span><span style="display:flex;align-items:center;gap:6px">${K.L2A.tickBox(22)}${cell('fällt', 50)}</span>`,
    W, 50, '', 'display:flex;align-items:center;gap:10px;padding:0 12px;');
  return `<div style="display:flex;flex-direction:column;gap:6px">${row('1. Versuch')}${row('2. Versuch')}</div>`;
};
MODES.turm = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Ein Turm steht sicherer, wenn seine Grundfläche breit ist, wenn schwere Steine unten liegen und wenn die Steine versetzt liegen wie in einer Mauer (Mauerverband): Dann hält jeder Stein zwei Steine darunter zusammen. Beim Wackeltest wackelt man vorsichtig am Tisch. Eine Sache verändern, dann erneut testen.' };
  const item = (p, id) => pair(rng, { f: p.stabil, name: p.stabil.de, right: true }, { f: p.wackelt, name: p.wackelt.de, right: false }, id, 186);
  if (lv === 1) {
    const ps = rng.shuffle(D.TURM_PAARE.slice());
    const html = S.part(1, 'Welcher Turm bleibt beim Wackeln eher stehen? Kreuze an.') + item(ps[0], 't1') + S.part(2, 'Und hier? Kreuze an.') + item(ps[1], 't2') +
      S.part(3, 'Baue einen Turm. Zeichne ihn.') + draw('mein Turm', 130);
    return { html, meta: { paare: ps.map((p) => p.grund) }, extraPages: teacher('Ein Turm, der stehen bleibt', [{ label: 'Lösung', text: ps.map((p) => (p.stabil.de === p.grund ? p.stabil.de : `${p.stabil.de} (${p.grund})`)).join(' · ') }, sach]) };
  }
  const p = rng.pick(D.TURM_PAARE);
  const grundQ = p.grund === 'eine breite Grundfläche' ? ['Was hat dem Turm geholfen?', ['eine breite Grundfläche', 'eine ganz kleine Grundfläche', 'nur ein einziger Stein unten'], 0] : ['Was hat dem Turm geholfen?', ['versetzte Steine', 'Steine genau übereinander', 'ein sehr schmaler Fuß'], 0];
  if (lv === 2) {
    const html = S.part(1, 'Welcher Turm bleibt beim Wackeln eher stehen? Kreuze an.') + item(p, 't1') + ask(rng, grundQ, 'q1') +
      S.part(2, 'Mein Protokoll: Baue einen Turm und mache den Wackeltest.') + protocol() + draw('Skizze von meinem Turm', 110);
    return { html, meta: { paar: p.grund }, extraPages: teacher('Ein Turm, der stehen bleibt', [{ label: 'Lösung', text: `${p.stabil.de === p.grund ? p.stabil.de : p.stabil.de + ' · ' + p.grund} · Das Protokoll ist das eigene der Kinder.` }, sach]) };
  }
  const sents = tfPick(rng, D.TURM_SAETZE, 3, 2);
  const html = S.part(1, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 }) + S.part(2, 'Mein Protokoll: zwei Versuche, beim zweiten verbesserst du eine Sache.') + protocol() +
    S.part(3, 'Was hast du beim zweiten Versuch verbessert? Schreibe.') + K.writeRows(2, W, 38, 8);
  return { html, meta: { saetze: sents.map((r) => r[0]) }, extraPages: teacher('Ein Turm, der stehen bleibt', [{ label: 'Lösung', text: rf(sents) + ' · Das Protokoll ist das eigene der Kinder.' }, sach]) };
};

/* ================================================================ G2-701 Fahrzeuge bauen, die rollen */
const testTable = (n) => {
  const cell = (s, w) => `<div class="s1-word" data-dk-box style="width:${w}px;font-size:15px">${s}</div>`;
  const line = (w) => `<div style="width:${w}px;height:30px;border-bottom:2px solid #8A8276"></div>`;
  return `<div style="display:flex;flex-direction:column;gap:6px">${Array.from({ length: n }, (_, i) => K.card(cell(`${i + 1}. Versuch`, 110) + cell('Das ändere ich:', 130) + line(170) + cell('Rollweite:', 90) + line(80),
    W, 48, '', 'display:flex;align-items:center;gap:8px;padding:0 12px;')).join('')}</div>`;
};
MODES.fahrzeug = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Ein Auto rollt von einer höheren Rampe meist weiter, weil es am Ende der Rampe schneller ist. Runde Räder rollen, eckige nicht. Bei einem fairen Test ändert man nur eine Sache (Rad, Achse oder Rampe) und misst die Rollweite immer von derselben Stelle aus, in Schritten oder Zentimetern.' };
  const ramp = (id) => pair(rng, svgCard(A2.rampe('hoch', 290), 'hohe Rampe', true), svgCard(A2.rampe('flach', 290), 'flache Rampe', false), id, 176);
  const wheels = (id) => pair(rng, svgCard(A2.raeder('rund', 96), 'runde Räder', true), svgCard(A2.raeder('eckig', 96), 'eckige Räder', false), id, 134);
  if (lv === 1) {
    const a = [(n) => S.part(n, 'Wo rollt das Auto weiter? Kreuze an.') + ramp('r1'), (n) => S.part(n, 'Welches Auto rollt? Kreuze an.') + wheels('r2')];
    if (rng.next() < 0.5) a.reverse();
    const html = a[0](1) + a[1](2) +
      S.part(3, 'Teste dein Auto. Miss, wie weit es rollt.') + testTable(2);
    return { html, meta: { tests: ['rampe', 'raeder'] }, extraPages: teacher('Fahrzeuge bauen, die rollen', [{ label: 'Lösung', text: 'hohe Rampe · runde Räder · Die Tabelle ist das eigene Ergebnis der Kinder.' }, sach]) };
  }
  const q = rng.pick(D.FAHR_FRAGEN);
  if (lv === 2) {
    const html = S.part(1, 'Wo rollt das Auto weiter? Kreuze an.') + ramp('r1') + S.part(2, 'Kreuze an.') + S.choose(q[0], q[1], q[2], 'q1', rng) +
      S.part(3, 'Teste dein Auto. Ändere bei jedem Versuch nur eine Sache.') + testTable(3);
    return { html, meta: { frage: q[0] }, extraPages: teacher('Fahrzeuge bauen, die rollen', [{ label: 'Lösung', text: 'hohe Rampe · ' + q[1][q[2]] + ' · Die Tabelle ist das eigene Ergebnis der Kinder.' }, sach]) };
  }
  const sents = tfPick(rng, D.FAHR_SAETZE, 3, 2);
  const html = S.part(1, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 }) + S.part(2, 'Kreuze an.') + S.choose(q[0], q[1], q[2], 'q1', rng) +
    S.part(3, 'Teste dein Auto. Ändere bei jedem Versuch nur eine Sache.') + testTable(3);
  return { html, meta: { saetze: sents.map((r) => r[0]), frage: q[0] }, extraPages: teacher('Fahrzeuge bauen, die rollen', [{ label: 'Lösung', text: rf(sents) + ' · ' + q[1][q[2]] }, sach]) };
};

module.exports = { MODES };
