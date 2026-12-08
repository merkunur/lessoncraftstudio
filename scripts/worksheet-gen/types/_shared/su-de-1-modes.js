/**
 * su-de-1-modes.js — the pages of Batch SU-1 whose pictures all exist (German Sachunterricht Klasse 1, 2026-12-08):
 * G1-751 tiere, G1-752 kai, G1-753 winter, G1-754 baum, G1-755 tag, G1-756 leben, G1-757 wahr, G1-758 sichtbar,
 * G1-759 schulweg, G1-760 kresse, G1-761 pflege. Each mode (level, rng) -> { html, meta, extraPages }. The kit is
 * su-de-1-kit.js, the banks data/sach/su-de-1.js. Level 1 is read aloud by the teacher early in the year: pictures and
 * single words; level 2 adds more to sort and short sentences; level 3 adds sentences to read or a page of the child's own.
 */
'use strict';
const S = require('./su-de-1-kit.js');
const D = require('../../data/sach/su-de-1.js');

const { K, A, W, esc } = S;
const MODES = {};
const draw = (lab, h, w = W) => K.drawBox(w, h, lab);
const teacher = (title, parts) => [K.teacherPage(title, parts)];
const keyLine = (pairs) => pairs.map(([a, b]) => `${a}: ${b}`).join(' · ');
/** rows shuffled so that their keys never run in a pattern a child could follow (all alike, sorted, alternating) */
function rowsMixed(rng, rows) {
  // refused: one column in every row, the staircase (every key different, in column order) and a full ABAB alternation;
  // nothing else, so the first row is any column about as often as that column is right (the gate measures it)
  const bad = (k) => { const s = k.join(''); return k.length >= 3 && (new Set(k).size === 1 || (new Set(k).size === k.length && k.every((x, i) => !i || x > k[i - 1])) || (k.length >= 4 && /^(\d)(\d)(\1\2)*\1?$/.test(s) && k[0] !== k[1])); };
  for (let t = 0; t < 400; t++) { const r = rng.shuffle(rows.slice()); if (!bad(r.map((x) => x.key))) return r; }
  return rng.shuffle(rows.slice());
}
/** a question with options in a row of ticked words; right = index in opts */
function choose(q, opts, right, id, rng) {
  const order = rng.shuffle(opts.map((o, i) => i));
  return K.card(`<div style="display:flex;flex-direction:column;gap:8px">${S.sent(q, W - 40)}<div data-c3-item="${id}" data-c3-key="${esc(opts[right])}" style="display:flex;gap:22px;flex-wrap:wrap">${order.map((i) => K.opt(opts[i], i === right, '', 24)).join('')}</div></div>`,
    W, 'auto', '', 'padding:10px 14px;');
}

/* ================================================================ G1-751 Was uns die Tiere geben */
MODES.tiere = (lv, rng) => {
  const T = D.TIERE, G = D.GABEN;
  if (lv === 1) {
    const pairs = rng.shuffle(D.GIBT_L1.slice());
    const perm = S.mix(rng, 4);
    const rights = perm.map((p) => ({ f: G[pairs[p][1]], text: G[pairs[p][1]].de }));
    const key = pairs.map((_, i) => perm.indexOf(i));
    const html = S.matchBoard({ lefts: pairs.map(([t]) => ({ f: T[t], text: T[t].de })), rights, key, cardW: 250, cardH: 124, figSize: 100, gap: 12 }) +
      draw('Male etwas, das du gern isst oder trinkst und das von einem Tier kommt.', 150);
    return { html, meta: { tiere: pairs.map((p) => p[0]) }, extraPages: teacher('Was uns die Tiere geben', [{ label: 'Lösung', text: keyLine(pairs.map(([t, g]) => [T[t].de, G[g].de])) }, { label: 'Zum Gespräch', text: 'Die Kuh gibt Milch, aus der Milch macht man Käse, Joghurt und Butter. Das Schaf gibt Wolle (und auch Milch). Bienen machen Honig aus dem Nektar der Blüten.' }]) };
  }
  if (lv === 2) {
    const cols = D.GIBT_L2.cols.map((t) => ({ text: T[t].de, f: T[t] }));
    const dairy = rng.shuffle(D.GIBT_L2.dairy.slice()).slice(0, 3).map((g) => [g, 'kuh']);
    const rows = rowsMixed(rng, dairy.concat(D.GIBT_L2.other).map(([g, t]) => ({ f: G[g], text: G[g].de, key: D.GIBT_L2.cols.indexOf(t) })));
    const html = S.sortTable({ cols, rows, colW: 96, rowH: 80, figSize: 64, headH: 84, headFig: 52 }) + choose('Welches Tier gibt uns Wolle?', ['Schaf', 'Kuh', 'Huhn'], 0, 'w1', rng);
    return { html, meta: { gaben: rows.map((r) => r.text) }, extraPages: teacher('Was uns die Tiere geben', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key].text])) + ' · Wolle: Schaf' }, { label: 'Hinweis', text: 'Ziege und Schaf geben auch Milch und Käse; deshalb stehen sie nicht in der Tabelle. Wurst gibt es auch von Rind und Geflügel; die Tabelle nimmt deshalb Schinken (vom Schwein).' }]) };
  }
  const chainA = rng.next() < 0.5 ? D.KETTEN[0] : D.KETTEN[1];
  const chainB = D.KETTEN[2];
  const look = (id) => G[id] || T[id];
  const pa = S.mix(rng, 4), pb = S.mix(rng, 3);
  const cardsA = pa.map((p) => ({ f: look(chainA[p]), text: look(chainA[p]).de })), cardsB = pb.map((p) => ({ f: look(chainB[p]), text: look(chainB[p]).de }));
  const html = S.part(1, 'Was kommt zuerst? Schreibe 1, 2, 3, 4.') + S.orderCards({ cards: cardsA, key: pa.map((p) => p + 1), cardW: 158, cardH: 178, figSize: 104, id: 'a' }) +
    S.part(2, 'Und hier? Schreibe 1, 2, 3.') + S.orderCards({ cards: cardsB, key: pb.map((p) => p + 1), cardW: 212, cardH: 178, figSize: 104, id: 'b' }) +
    draw('Male deine eigene Kette: Vom Tier auf deinen Teller.', 150);
  return { html, meta: { kette: chainA[3] }, extraPages: teacher('Was uns die Tiere geben', [{ label: 'Lösung', text: chainA.map((x) => look(x).de).join(' → ') + ' · ' + chainB.map((x) => look(x).de).join(' → ') }]) };
};

/* ================================================================ G1-752 Zähneputzen nach KAI */
MODES.kai = (lv, rng) => {
  const perm = S.mix(rng, 3);
  const panels = perm.map((p) => D.KAI[p]);
  const pick = (gut, schlecht) => rowsMixed(rng, rng.shuffle(D.ZAHN_GUT.slice()).slice(0, gut).map((f) => ({ f, text: f.de, key: 0 })).concat(rng.shuffle(D.ZAHN_SCHLECHT.slice()).slice(0, schlecht).map((f) => ({ f, text: f.de, key: 1 }))));
  const cols = ['gut für die Zähne', 'schlecht für die Zähne'];
  const cardW = 213;
  const card = (k, i, inner) => K.card(`<div data-dk-box style="line-height:0">${A.KAI[k.k](190)}</div>${inner}`, cardW, lv === 2 ? 268 : lv === 3 ? 250 : 226, '', 'display:flex;flex-direction:column;align-items:center;gap:8px;padding:8px 8px 10px;');
  let top;
  if (lv === 1) top = panels.map((k, i) => card(k, i, `${S.word(k.k + ' wie ' + k.name)}<div data-c3-item="k${i + 1}" data-c3-key="${D.KAI.indexOf(k) + 1}">${S.numBox()}</div>`)).join('');
  else if (lv === 2) top = panels.map((k, i) => card(k, i, `<div data-c3-item="w${i + 1}" data-c3-key="${esc(k.name)}" style="display:flex;flex-direction:column;gap:4px">${rng.shuffle(D.KAI.slice()).map((o) => K.opt(o.name, o === k, '', 22)).join('')}</div><div data-c3-item="k${i + 1}" data-c3-key="${D.KAI.indexOf(k) + 1}">${S.numBox()}</div>`)).join('');
  else top = panels.map((k, i) => card(k, i, `<div style="display:flex;flex-direction:column;gap:8px">${['Buchstabe', 'Zahl'].map((w, j) => `<div style="display:flex;align-items:center;justify-content:space-between;width:170px">${S.word(w)}<div data-c3-item="${j ? 'k' : 'b'}${i + 1}" data-c3-key="${j ? D.KAI.indexOf(k) + 1 : k.k}">${S.numBox()}</div></div>`).join('')}</div>`)).join('');
  const head1 = lv === 1 ? 'Wie putzt du nach KAI? Schreibe 1, 2, 3 in die Kästchen.' : lv === 2 ? 'Kreuze an, welche Flächen geputzt werden. Schreibe dann 1, 2, 3.' : 'Schreibe K, A oder I und die Zahl 1, 2 oder 3 in die Kästchen.';
  let html = S.part(1, head1) + `<div style="display:flex;justify-content:space-between;width:${W}px">${top}</div>`;
  let rows = [], sents = [];
  if (lv < 3) { rows = pick(lv === 1 ? 2 + (rng.next() < 0.5 ? 1 : 0) : 2, lv === 1 ? 0 : 2); if (lv === 1) rows = pick(rows.filter((r) => r.key === 0).length, 5 - rows.filter((r) => r.key === 0).length); html += S.part(2, 'Was ist gut für die Zähne? Kreuze an.') + S.sortTable({ cols, rows, colW: 120, rowH: lv === 1 ? 68 : 64, figSize: 56, headH: 44 }); }
  else { sents = K.shuffleUnpatterned(rng, rng.shuffle(D.ZAHN_SAETZE.filter((s) => s[1])).slice(0, 3).concat(rng.shuffle(D.ZAHN_SAETZE.filter((s) => !s[1])).slice(0, 2)), (s) => s[1]); html += S.part(2, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 62, gap: 8 }); }
  return { html, meta: { kai: panels.map((p) => p.k).join(''), essen: rows.map((r) => r.text), saetze: sents.map((s) => s[0]) },
    extraPages: teacher('Zähneputzen nach KAI', [{ label: 'Lösung', text: 'K wie Kauflächen (1), A wie Außenflächen (2), I wie Innenflächen (3).' + (rows.length ? ' · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) : '') + (sents.length ? ' · ' + keyLine(sents.map((s) => [s[0], s[1] ? 'richtig' : 'falsch'])) : '') },
      { label: 'So geht KAI', text: 'Kauflächen: hin und her schrubben. Außenflächen: Zähne aufeinander, kleine Kreise. Innenflächen: von Rot nach Weiß, also vom Zahnfleisch zum Zahn, auswischen. Zweimal am Tag, etwa zwei Minuten. Ab dem 6. Geburtstag eine erbsengroße Menge Zahnpasta mit 1450 ppm Fluorid (Junior- oder Erwachsenenzahnpasta, Empfehlung der Zahnärzte und Kinderärzte seit 2021).' }]) };
};

/* ================================================================ G1-753 Tiere im Winter */
MODES.winter = (lv, rng) => {
  const Wn = D.WINTER;
  const take = (arr, n) => rng.shuffle(arr.slice()).slice(0, n);
  let cols, rows, q;
  if (lv === 1) {
    cols = ['fliegt im Herbst weg', 'bleibt im Winter hier'];
    rows = take(Wn.zieht, 2).map((f) => ({ f, text: f.de, key: 0 })).concat(take(Wn.bleibt.concat([Wn.wach[0], Wn.ruhe[0], Wn.schlaf[0]]), 4).map((f) => ({ f, text: f.de, key: 1 })));
    q = ['Warum fliegen Störche im Herbst weg?', ['Im Winter finden sie hier kein Futter.', 'Sie mögen keinen Schnee.', 'Sie wollen im Meer baden.'], 0];
  } else if (lv === 2) {
    cols = ['zieht in den Süden', 'hält Winterschlaf', 'hält Winterruhe'];
    rows = take(Wn.zieht, 2).map((f) => ({ f, text: f.de, key: 0 })).concat(Wn.schlaf.map((f) => ({ f, text: f.de, key: 1 })), Wn.ruhe.map((f) => ({ f, text: f.de, key: 2 })));
    q = ['Was frisst das Eichhörnchen im Winter?', ['Nüsse aus seinem Versteck', 'frische Blätter', 'Fische'], 0];
  } else {
    cols = ['zieht weg', 'Winterschlaf', 'Winterruhe', 'bleibt wach'];
    rows = Wn.zieht.map((f) => ({ f, text: f.de, key: 0 })).concat(Wn.schlaf.map((f) => ({ f, text: f.de, key: 1 })), Wn.ruhe.map((f) => ({ f, text: f.de, key: 2 })), take(Wn.wach.concat(Wn.bleibt), 2).map((f) => ({ f, text: f.de, key: 3 })));
  }
  rows = rowsMixed(rng, rows);
  const html = S.sortTable({ cols, rows, colW: lv === 3 ? 92 : lv === 2 ? 104 : 128, rowH: lv === 3 ? 70 : lv === 2 ? 82 : 76, figSize: lv === 3 ? 60 : 70, headH: lv === 1 ? 48 : 52 }) + (q ? choose(q[0], q[1], q[2], 'q1', rng) : '');
  return { html, meta: { tiere: rows.map((r) => r.text) }, extraPages: teacher('Tiere im Winter', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + (q ? ' · ' + q[1][0] : '') },
    { label: 'Sachinformation', text: 'Zugvögel wie Storch und Schwalbe fliegen im Herbst nach Süden, weil sie hier im Winter keine Insekten und Frösche finden. Igel und Fledermaus halten Winterschlaf: Herz und Atmung werden ganz langsam. Eichhörnchen und Dachs halten Winterruhe: Sie schlafen viel, wachen aber auf und fressen von ihrem Vorrat. Fuchs, Hirsch, Spatz, Specht und Elster bleiben im Winter wach.' }]) };
};

/* ================================================================ G1-754 Der Baum */
MODES.baum = (lv, rng) => {
  const parts = lv === 1 ? ['krone', 'stamm', 'wurzel', 'ast'] : ['krone', 'blatt', 'zweig', 'ast', 'stamm', 'wurzel'];
  const name = { krone: 'Krone', stamm: 'Stamm', wurzel: 'Wurzel', ast: 'Ast', zweig: 'Zweig', blatt: 'Blatt' };
  const nums = S.mix(rng, parts.length).map((x) => x + 1);
  const labels = {}; parts.forEach((p, i) => { labels[p] = nums[i]; });
  const dw = lv === 1 ? 330 : lv === 2 ? 300 : 250;
  const tree = A.treeDiagram(dw, dw * 300 / 320, { labels }).svg;
  let right;
  if (lv === 1) {
    const words = rng.shuffle(parts.slice());
    right = `<div style="display:flex;flex-direction:column;gap:14px">${words.map((p, i) => K.card(`${S.word(name[p])}<div data-c3-item="t${i + 1}" data-c3-key="${labels[p]}">${S.numBox(40)}</div>`, 240, 62, '', 'display:flex;align-items:center;justify-content:space-between;padding:0 14px;')).join('')}</div>`;
  } else {
    const order = parts.slice().sort((a, b) => labels[a] - labels[b]);
    right = `<div style="display:flex;flex-direction:column;gap:6px">${K.card(rng.shuffle(parts.slice()).map((p) => K.tile(name[p])).join(''), 340, 'auto', '', 'display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px;', 'l2-card l2-cream')}${order.map((p) => `<div data-c3-item="t${labels[p]}" data-c3-key="${name[p]}" style="display:flex;align-items:flex-end;gap:8px">${K.num(labels[p])}${K.writeRow(290, lv === 3 ? 34 : 38)}</div>`).join('')}</div>`;
  }
  let html = S.part(1, lv === 1 ? 'Welche Zahl gehört zu welchem Wort? Schreibe sie in das Kästchen.' : 'Schreibe die Wörter zu den Zahlen.') + `<div style="display:flex;align-items:center;justify-content:space-between;width:${W}px">${K.art(tree)}${right}</div>`;
  let rows = [];
  if (lv === 1) {
    const pics = rng.shuffle([{ f: { pic: 'tree/beech', de: 'Laubbaum' }, right: false }, { f: { pic: 'tree/spruce', de: 'Nadelbaum' }, right: true }]);
    html += S.part(2, 'Welcher Baum ist ein Nadelbaum? Kreuze an.') + `<div data-c3-item="n1" data-c3-key="Nadelbaum" style="display:flex;justify-content:space-around;width:${W}px">${pics.map((p) => K.card(`${S.fig(p.f, 140)}<span class="c3-opt" data-dk-box data-c3-opt="${p.f.de}" data-c3-right="${p.right ? 1 : 0}">${K.L2A.tickBox(30)}</span>`, 250, 200, '', 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;')).join('')}</div>`;
  } else {
    const pool = lv === 2 ? D.LAUB_NADEL.slice(0, 4) : D.LAUB_NADEL.slice(0, 2).concat(D.LAUB_NADEL.slice(3));
    rows = rowsMixed(rng, pool.map(([x, k]) => (x.pic ? { f: x, text: x.de, key: k } : { text: x.de, key: k })));
    html += S.part(2, 'Laubbaum oder Nadelbaum? Kreuze an.') + S.sortTable({ cols: ['Laubbaum', 'Nadelbaum'], rows, colW: 120, rowH: lv === 2 ? 60 : 52, figSize: lv === 2 ? 50 : 48, headH: 36, gap: 5 });
  }
  return { html, meta: { teile: parts.map((p) => name[p] + labels[p]), zeilen: rows.map((r) => r.text) },
    extraPages: teacher('Der Baum', [{ label: 'Lösung', text: keyLine(parts.map((p) => [labels[p], name[p]])) + (rows.length ? ' · ' + keyLine(rows.map((r) => [r.text, r.key ? 'Nadelbaum' : 'Laubbaum'])) : ' · Nadelbaum: die Fichte') },
      { label: 'Hinweis', text: 'Die Seite nennt nur, was man an den beiden Bäumen sieht. Nicht als Regel aufgeschrieben: Die Lärche ist ein Nadelbaum, der im Herbst seine Nadeln verliert; die Erle ist ein Laubbaum mit kleinen Zapfen.' }]) };
};

/* ================================================================ G1-755 Mein Tagesablauf */
MODES.tag = (lv, rng) => {
  if (lv === 3) {
    const t = ['morgens', 'mittags', 'nachmittags', 'abends'];
    const html = S.part(1, 'Male, was du an einem Schultag machst. Schreibe dazu.') + `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;row-gap:12px;width:${W}px">${t.map((x) => K.card(`${K.head(x, '', 'font-size:19px')}${draw('', 224, 300)}${K.writeRow(300, 40)}`, 330, 328, '', 'display:flex;flex-direction:column;gap:6px;padding:8px 13px;')).join('')}</div>`;
    return { html, meta: { tag: 'eigener Tag' }, extraPages: teacher('Mein Tagesablauf', [{ label: 'Hinweis', text: 'Die Kinder malen ihren eigenen Tag. Gesprächsanlass: Was ist bei allen gleich (aufstehen, essen, schlafen), was ist verschieden (Hobby, Hort, Geschwister)?' }]) };
  }
  const ids = lv === 1 ? ['aufstehen', 'fruehstuecken', 'schule', 'schlafen'] : ['aufstehen', 'fruehstuecken', 'schule', 'spielen', 'schlafen'];
  const steps = ids.map((id) => D.TAG.find((t) => t.id === id));
  const perm = S.mix(rng, steps.length);
  const cards = perm.map((p) => ({ f: { pic: steps[p].pic, de: steps[p].de }, text: steps[p].de }));
  let html = S.part(1, 'Was machst du zuerst? Schreibe 1, 2, 3 … in die Kästchen.');
  html += lv === 1 ? S.orderCards({ cards, key: perm.map((p) => p + 1), cardW: 326, cardH: 252, figSize: 150, cap: 'sent' }) : S.orderCards({ cards, key: perm.map((p) => p + 1), cardW: 127, cardH: 222, figSize: 100, cap: 'sent' });
  let rows = [];
  if (lv === 1) html += draw('Male, was du nach der Schule machst.', 150);
  else {
    const R = [['Der Wecker klingelt.', 0], ['Ich frühstücke.', 0], ['Ich gehe zur Schule.', 0], ['Ich ziehe meinen Schlafanzug an.', 1], ['Ich esse Abendbrot.', 1], ['Ich gehe ins Bett.', 1]];
    rows = rowsMixed(rng, rng.shuffle(R.slice(0, 3)).slice(0, 2).concat(rng.shuffle(R.slice(3)).slice(0, 3)).map(([t, k]) => ({ text: t, key: k })));
    html += S.part(2, 'Morgens oder abends? Kreuze an.') + S.sortTable({ cols: ['morgens', 'abends'], rows, colW: 120, rowH: 56, headH: 40, gap: 6 });
  }
  return { html, meta: { tag: perm.map((p) => ids[p]).join(','), saetze: rows.map((r) => r.text) }, extraPages: teacher('Mein Tagesablauf', [{ label: 'Lösung', text: steps.map((s, i) => `${i + 1} ${s.de}`).join(' · ') + (rows.length ? ' · ' + keyLine(rows.map((r) => [r.text, r.key ? 'abends' : 'morgens'])) : '') }]) };
};

/* ================================================================ G1-756 Meine Zeitleiste */
MODES.leben = (lv, rng) => {
  if (lv === 3) {
    const f = ['Ich als Baby', 'Ich im Kindergarten', 'Ich heute', 'Ich, wenn ich groß bin'];
    const html = S.part(1, 'Male dich. Schreibe zu jedem Bild, wie alt du bist.') + `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;row-gap:12px;width:${W}px">${f.map((x) => K.card(`${K.head(x, '', 'font-size:19px')}${draw('', 224, 300)}<div style="display:flex;align-items:center;gap:8px">${S.word(x === 'Ich, wenn ich groß bin' ? 'Dann bin ich' : x === 'Ich heute' ? 'Jetzt bin ich' : 'Da war ich')}${S.numBox(34)}${S.word('Jahre alt.')}</div>`, 330, 328, '', 'display:flex;flex-direction:column;gap:7px;padding:8px 13px;')).join('')}</div>`;
    return { html, meta: { leben: 'eigene Zeitleiste' }, extraPages: teacher('Meine Zeitleiste', [{ label: 'Hinweis', text: 'Fotos von zu Hause können die Zeichnungen ersetzen. Beim letzten Bild („wenn ich groß bin“) schreiben die Kinder ein Alter, das sie sich vorstellen; es gibt keine richtige Zahl. Kinder, die keine Babyfotos haben, malen.' }]) };
  }
  const ids = lv === 1 ? ['baby', 'kleinkind', 'schulkind', 'erwachsen'] : ['baby', 'kleinkind', 'schulkind', 'erwachsen', 'alt'];
  const perm = S.mix(rng, ids.length);
  const cw = lv === 1 ? 160 : 127;
  const cards = perm.map((p) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${K.art(A.lifeStage(cw - 30, ids[p]))}${S.sent(D.LEBEN.find((l) => l.id === ids[p]).de, cw - 16, 'style="text-align:center"')}</div>`);
  let html = S.part(1, 'Was kommt zuerst? Schreibe 1, 2, 3 … in die Kästchen.') + `<div style="display:flex;justify-content:space-between;width:${W}px">${cards.map((c, i) => K.card(c + `<div data-c3-item="n${i + 1}" data-c3-key="${perm[i] + 1}">${S.numBox()}</div>`, cw, lv === 1 ? 260 : 238, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 6px 10px;')).join('')}</div>`;
  if (lv === 1) html += S.part(2, 'Male dich als Baby und dich heute.') + `<div style="display:flex;justify-content:space-between;width:${W}px">${draw('als Baby', 300, 330)}${draw('heute', 300, 330)}</div>`;
  else html += S.part(2, 'Welches Bild passt zu dir heute? Kreuze an.') + `<div data-c3-item="d1" data-c3-key="Schulkind" style="display:flex;justify-content:space-between;width:${W}px">${perm.map((p) => `<div style="width:${cw}px;display:flex;justify-content:center">${S.tickOpt(D.LEBEN.find((l) => l.id === ids[p]).de, ids[p] === 'schulkind', 30)}</div>`).join('')}</div>` + draw('Male, was du gern machen möchtest, wenn du groß bist.', 230);
  return { html, meta: { leben: perm.map((p) => ids[p]).join(',') }, extraPages: teacher('Meine Zeitleiste', [{ label: 'Lösung', text: ids.map((id, i) => `${i + 1} ${D.LEBEN.find((l) => l.id === id).de}`).join(' · ') + (lv === 2 ? ' · heute: Schulkind' : '') }]) };
};

/* ================================================================ G1-757 Wahr oder erfunden? */
MODES.wahr = (lv, rng) => {
  const cols = ['gibt es wirklich', 'ist erfunden'];
  const pickTF = (pool, t, f) => rng.shuffle(pool.filter((x) => x[1])).slice(0, t).concat(rng.shuffle(pool.filter((x) => !x[1])).slice(0, f));
  let rows, html;
  if (lv === 1) {
    let sel; for (let t = 0; t < 200; t++) { sel = pickTF(D.WAHR_L1, 3, 3); if (new Set(sel.map((s) => s[2].pic)).size === 6) break; }
    rows = rowsMixed(rng, sel.map(([s, t, f]) => ({ f, text: s, long: true, key: t ? 0 : 1 })));
    html = S.sortTable({ cols, rows, colW: 112, rowH: 76, figSize: 60, headH: 44 }) + draw('Male ein Tier, das es nur im Märchen gibt.', 140);
  } else if (lv === 2) {
    rows = rowsMixed(rng, pickTF(D.WAHR_L2, 4, 4).map(([s, t]) => ({ text: s, key: t ? 0 : 1 })));
    html = `<div style="display:flex;justify-content:space-around;width:${W}px">${['accessories/crown', 'farm animals/horse', 'Things That Fly/dragon'].map((p) => S.fig({ pic: p }, 76)).join('')}</div>` + S.sortTable({ cols, rows, colW: 112, rowH: 56, headH: 42, gap: 6 }) + draw('Male eine Burg.', 110);
  } else {
    rows = rowsMixed(rng, pickTF(D.WAHR_L2, 3, 3).concat(pickTF(D.WAHR_L1.map((x) => [x[0], x[1]]), 1, 1)).map(([s, t]) => ({ text: s, key: t ? 0 : 1 })));
    html = S.sortTable({ cols, rows, colW: 112, rowH: 50, headH: 42, gap: 5 }) + S.part(2, 'Schreibe einen Satz, der erfunden ist.') + K.writeRows(2, W, 44, 6) + S.part(3, 'Schreibe einen Satz, der wahr ist.') + K.writeRow(W, 44);
  }
  return { html, meta: { saetze: rows.map((r) => r.text) }, extraPages: teacher('Wahr oder erfunden?', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) }, { label: 'Zum Gespräch', text: 'Ritter und Burgen hat es wirklich gegeben (im Mittelalter); im Sachbuch steht, wie es war. Drachen, Feen und Riesen gibt es nur im Märchen und in erfundenen Geschichten.' }]) };
};

/* ================================================================ G1-758 Sichtbar im Dunkeln */
MODES.sichtbar = (lv, rng) => {
  const cols = ['hilft', 'hilft nicht'];
  const pickH = (t, f) => rowsMixed(rng, rng.shuffle(D.SICHTBAR.filter((x) => x[1])).slice(0, t).concat(rng.shuffle(D.SICHTBAR.filter((x) => !x[1])).slice(0, f)).map(([s, h]) => ({ text: s, key: h ? 0 : 1 })));
  let html = '', rows = [], sents = [];
  if (lv === 1) {
    const kids = rng.shuffle(['dunkel', 'hell']);
    html = S.part(1, 'Welches Kind sieht der Autofahrer im Dunkeln zuerst? Kreuze an.') + `<div data-c3-item="k1" data-c3-key="das helle Kind" style="display:flex;justify-content:space-around;width:${W}px">${kids.map((k) => K.card(`${K.art(A.nightChild(172, k))}<span class="c3-opt" data-dk-box data-c3-opt="${k === 'hell' ? 'das helle Kind' : 'das dunkle Kind'}" data-c3-right="${k === 'hell' ? 1 : 0}">${K.L2A.tickBox(30)}</span>`, 250, 268, '', 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;')).join('')}</div>`;
    rows = pickH(3, 2);
    html += S.part(2, 'Was hilft, damit man dich im Dunkeln sieht? Kreuze an.') + S.sortTable({ cols, rows, colW: 110, rowH: 56, headH: 40, gap: 6 });
  } else if (lv === 2) {
    sents = K.shuffleUnpatterned(rng, rng.shuffle(D.SICHT_SAETZE.slice()), (s) => s[1]);
    rows = pickH(3, 3);
    html = S.part(1, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 56 }) + S.part(2, 'Was hilft, damit man dich im Dunkeln sieht? Kreuze an.') + S.sortTable({ cols, rows, colW: 110, rowH: 50, headH: 38, gap: 5 });
  } else {
    sents = K.shuffleUnpatterned(rng, rng.shuffle(D.SICHT_SAETZE.slice()), (s) => s[1]);
    const mine = ['Meine Jacke ist hell.', 'Mein Ranzen hat Reflektoren.', 'Ich habe ein Leuchtband.'];
    html = S.part(1, 'Male das Kind so an, dass man es im Dunkeln gut sieht.') + `<div style="display:flex;justify-content:space-between;align-items:center;width:${W}px">${K.card(K.art(A.nightChild(200, 'leer')), 250, 272, '', 'display:flex;align-items:center;justify-content:center;')}${K.card(`${K.head('Und du? Kreuze an.')}${mine.map((m) => `<div style="display:flex;align-items:center;gap:10px">${S.sent(m, 220)}${S.word('ja')}${K.box(26, 26)}${S.word('nein')}${K.box(26, 26)}</div>`).join('')}`, 400, 272, '', 'display:flex;flex-direction:column;justify-content:center;gap:16px;padding:10px 14px;')}</div>` +
      S.part(2, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 58 });
  }
  return { html, meta: { saetze: sents.map((s) => s[0]), dinge: rows.map((r) => r.text) }, extraPages: teacher('Sichtbar im Dunkeln', [{ label: 'Lösung', text: (lv === 1 ? 'das helle Kind mit Reflektoren · ' : '') + keyLine(sents.map((s) => [s[0], s[1] ? 'richtig' : 'falsch']).concat(rows.map((r) => [r.text, cols[r.key]]))) },
    { label: 'Sachinformation', text: 'Ein Autofahrer sieht ein dunkel gekleidetes Kind bei Abblendlicht erst aus etwa 25 Metern, ein hell gekleidetes aus etwa 40 Metern, Reflektoren aus etwa 140 Metern (ADAC, DVR). Reflektoren leuchten nur, wenn Licht darauf fällt. Auch wenn das Kind die Scheinwerfer sieht, hat der Fahrer es oft noch nicht gesehen.' }]) };
};

/* ================================================================ G1-759 Meine Schulwegkarte */
MODES.schulweg = (lv, rng) => {
  const all = D.ZEICHEN.concat([{ id: 'ampel', de: 'Hier gehe ich bei Grün.' }]);
  const signs = lv === 1 ? [all[0]].concat(rng.shuffle(all.slice(1)).slice(0, 2)) : all;
  const perm = S.mix(rng, signs.length);
  const rights = perm.map((p) => ({ text: signs[p].de, long: true, key: signs[p].de }));
  const key = signs.map((_, i) => perm.indexOf(i));
  let html = S.part(1, 'Was zeigt das Zeichen? Verbinde.') + S.matchBoard({ lefts: signs.map((s) => ({ f: { svg: s.id, de: s.id } })), rights, key, cardW: 140, rightW: 360, cardH: lv === 1 ? 86 : 72, figSize: lv === 1 ? 78 : 68, gap: 8 });
  if (lv === 3) {
    html += S.part(2, 'Male deinen Schulweg. Male einen roten Punkt, wo du gut aufpassen musst.') + `<div style="display:flex;gap:10px;width:${W}px">${draw('Mein Schulweg', 300, 520)}${K.card(`${K.head('Zeichen')}${K.art(A.sign('z350', 44))}${K.art(A.ampel(18))}<div style="display:flex;align-items:center;gap:6px"><span style="width:18px;height:18px;border-radius:50%;background:#2E9E5B;display:inline-block" data-dk-box></span>${S.word('sicher', 'font-size:15px')}</div><div style="display:flex;align-items:center;gap:6px"><span style="width:18px;height:18px;border-radius:50%;background:#D9534F;display:inline-block" data-dk-box></span>${S.word('aufpassen', 'font-size:15px')}</div>`, 145, 300, '', 'display:flex;flex-direction:column;align-items:center;gap:8px;padding:8px;', 'l2-card l2-cream')}</div>`;
  } else {
    const plan = A.streetPlan(lv === 1 ? 470 : 380, lv === 1 ? 305.5 : 232);
    html += S.part(2, lv === 1 ? 'Fahre den Weg von zu Hause zur Schule mit dem Finger nach. Male ihn grün. Gehe über den Zebrastreifen.' : 'Wo gehst du über die Straße? Kreuze an.') +
      `<div style="position:relative;width:${W}px;display:flex;justify-content:center">${K.card(`<div style="position:relative;line-height:0">${plan}<div style="position:absolute;left:34px;top:22px" data-dk-box>${K.pic('miscellaneous/house', lv === 1 ? 66 : 58)}</div><div style="position:absolute;left:34px;bottom:18px;line-height:0" data-dk-box>${A.school(lv === 1 ? 78 : 66)}</div></div>`, lv === 1 ? 490 : 400, 'auto', '', 'padding:8px;')}</div>` +
      (lv === 2 ? choose('Wo gehst du über die Straße?', ['am Zebrastreifen', 'zwischen parkenden Autos', 'da, wo ich gerade bin'], 0, 'q1', rng) : '');
  }
  return { html, meta: { zeichen: signs.map((s) => s.id), reihe: perm.map((p) => signs[p].id) }, extraPages: teacher('Meine Schulwegkarte', [{ label: 'Lösung', text: keyLine(signs.map((s) => [{ z350: 'Zeichen 350 (Fußgängerüberweg)', z136: 'Zeichen 136 (Kinder)', z239: 'Zeichen 239 (Gehweg)', ampel: 'Fußgängerampel' }[s.id], s.de])) + (lv === 2 ? ' · am Zebrastreifen' : '') },
    { label: 'Hinweis', text: 'Den eigenen Schulweg gemeinsam mit den Eltern ablaufen. Der sicherste Weg ist nicht immer der kürzeste: lieber einen Umweg über Zebrastreifen oder Ampel.' }]) };
};

/* ================================================================ G1-760 Versuch: Was braucht die Kresse? */
const setupFig = (s, size) => {
  const win = S.fig({ pic: s.licht ? 'around the house/window' : 'around the house/cabinet' }, size);
  const can = `<div data-dk-box style="position:relative;line-height:0;width:${size}px;height:${size}px">${K.pic('spring/watering_can', size)}${s.wasser ? '' : `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 10 10" style="position:absolute;left:0;top:0" data-lcs-prim="sk-art" data-s1-icon="kreuz"><path d="M1 1 L9 9 M9 1 L1 9" stroke="#D9534F" stroke-width="1.2" stroke-linecap="round"/></svg>`}</div>`;
  return `<div style="display:flex;gap:6px">${win}${can}</div>`;
};
MODES.kresse = (lv, rng) => {
  // which pot (A, B, C) stands where changes from copy to copy, so «Topf A» is not always the good one
  const pots = rng.shuffle(D.KRESSE.slice());
  const lab = (i) => 'Topf ' + 'ABC'[i];
  let html;
  const resPerm = S.mix(rng, 3);
  const match = () => S.matchBoard({ lefts: pots.map((p, i) => ({ text: lab(i) })), rights: resPerm.map((r) => ({ f: { svg: 'kresse-' + pots[r].ergebnis, de: D.KRESSE_ERGEBNIS[pots[r].ergebnis] }, text: D.KRESSE_ERGEBNIS[pots[r].ergebnis], long: true, key: D.KRESSE_ERGEBNIS[pots[r].ergebnis] })), key: pots.map((_, i) => resPerm.indexOf(i)), cardW: 150, rightW: 330, cardH: 100, figSize: 90, gap: 8, id: 'e' });
  S.SVG['kresse-gut'] = (s) => A.cress(s, 'gut'); S.SVG['kresse-dunkel'] = (s) => A.cress(s, 'dunkel'); S.SVG['kresse-trocken'] = (s) => A.cress(s, 'trocken');
  const setups = `<div style="display:flex;justify-content:space-between;width:${W}px">${pots.map((p, i) => K.card(`${K.head(lab(i), '', 'font-size:19px')}${setupFig(p, 82)}${S.sent(p.wo, 190, 'style="text-align:center;height:44px"')}`, 215, 196, '', 'display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px;')).join('')}</div>`;
  if (lv === 1) {
    html = S.part(1, 'So steht die Kresse eine Woche lang. Was vermutest du: Welche Kresse wächst am besten?') + setups +
      `<div style="display:flex;justify-content:space-between;width:${W}px">${pots.map((p, i) => `<div style="width:215px;display:flex;justify-content:center;gap:8px;align-items:center">${S.word(lab(i))}${K.box(26, 26)}</div>`).join('')}</div>` +
      S.part(2, 'Nach einer Woche: Was siehst du? Verbinde.') + match();
  } else if (lv === 2) {
    const row = (p, i) => K.card(`${K.head(lab(i), '', 'font-size:19px;width:70px')}${setupFig(p, 64)}<div style="display:flex;flex-direction:column;gap:6px;margin-left:auto">${['Licht', 'Wasser'].map((what, j) => { const has = j ? p.wasser : p.licht; return `<div data-c3-item="${what[0].toLowerCase()}${i + 1}" data-c3-key="${has ? 'ja' : 'nein'}" style="display:flex;align-items:center;gap:12px">${S.word(what + '?', 'width:80px')}${K.opt('ja', has, '', 24)}${K.opt('nein', !has, '', 24)}</div>`; }).join('')}</div>`, W, 92, '', 'display:flex;align-items:center;gap:14px;padding:0 14px;');
    html = S.part(1, 'Bekommt die Kresse Licht? Bekommt sie Wasser? Kreuze an.') + `<div style="display:flex;flex-direction:column;gap:7px">${pots.map(row).join('')}</div>` + S.part(2, 'Nach einer Woche: Was siehst du? Verbinde.') + match();
  } else {
    html = S.part(1, 'Unser Versuch: Was braucht Kresse zum Wachsen?') + `${K.card(`${S.word('Ich vermute:')}${K.writeRow(W - 150, 40)}`, W, 'auto', '', 'display:flex;align-items:flex-end;gap:10px;padding:6px 12px;')}` +
      S.part(2, 'Ich beobachte. Male die Kresse.') + `<div style="display:flex;flex-direction:column;gap:6px">${K.card(`<div style="width:120px"></div>${['Tag 1', 'Tag 4', 'Tag 7'].map((d) => `<div class="s1-colhead" data-dk-box style="width:160px">${d}</div>`).join('')}`, W, 36, '', 'display:flex;align-items:center;gap:12px;padding:0 12px;', 'l2-card l2-cream')}${pots.map((p, i) => K.card(`<div style="width:120px;display:flex;flex-direction:column;align-items:center;gap:2px">${S.word(lab(i))}${setupFig(p, 50)}</div>${[1, 2, 3].map(() => draw('', 108, 160)).join('')}`, W, 120, '', 'display:flex;align-items:center;gap:12px;padding:0 12px;')).join('')}</div>` +
      S.part(3, 'Ergebnis: Kresse braucht') + K.card(`${K.writeRow(260, 40)}${S.word('und')}${K.writeRow(260, 40)}`, W, 'auto', '', 'display:flex;align-items:flex-end;gap:10px;padding:6px 12px;');
  }
  return { html, meta: { versuch: 'kresse', toepfe: pots.map((p) => p.ergebnis).join(',') }, extraPages: teacher('Versuch: Was braucht die Kresse?', [{ label: 'Lösung', text: pots.map((p, i) => `${lab(i)} (${!p.licht ? 'dunkel, Wasser' : !p.wasser ? 'Licht, kein Wasser' : 'Licht und Wasser'}): ${D.KRESSE_ERGEBNIS[p.ergebnis]}`).join(' · ') + (lv === 3 ? ' · Ergebnis: Kresse braucht Licht und Wasser.' : '') },
    { label: 'Durchführung', text: 'Kresse auf feuchter Watte oder Erde in drei kleinen Töpfen säen und die Töpfe wie auf dem Blatt mit A, B und C beschriften. ' + pots.map((p, i) => `${'ABC'[i]} ${!p.licht ? 'in einen dunklen Schrank stellen und täglich gießen' : !p.wasser ? 'ans Fenster stellen und nicht gießen' : 'ans Fenster stellen und täglich gießen'}`).join(', ') + '. Nach etwa einer Woche vergleichen. Im Dunkeln wächst Kresse lang, dünn und gelb, weil ihr das Licht fehlt.' }]) };
};

/* ================================================================ G1-761 Pflegeplan für ein Haustier */
MODES.pflege = (lv, rng) => {
  const days = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  const grid = (tasks, title) => `<div style="display:flex;flex-direction:column;gap:5px">${K.card(`<div class="s1-colhead" data-dk-box style="width:228px;text-align:left">${esc(title)}</div>${days.map((d) => `<div class="s1-colhead" data-dk-box style="width:46px">${d}</div>`).join('')}`, W, 36, '', 'display:flex;align-items:center;gap:8px;padding:0 12px;', 'l2-card l2-cream')}${tasks.map((t) => K.card(`${t === null ? K.writeRow(228, 36) : `<div style="width:228px">${S.sent(t, 224)}</div>`}${days.map(() => `<div style="width:46px;display:flex;justify-content:center">${K.box(28, 28)}</div>`).join('')}`, W, 52, '', 'display:flex;align-items:center;gap:8px;padding:0 12px;')).join('')}</div>`;
  let html, rows = [];
  if (lv === 1) {
    const sel = rng.shuffle(D.PFLEGE_L1.slice()).slice(0, 4);
    const perm = S.mix(rng, 4);
    html = S.part(1, 'Was braucht das Tier? Verbinde.') + S.matchBoard({ lefts: sel.map(([f]) => ({ f, text: f.de })), rights: perm.map((p) => ({ text: sel[p][1], long: true, key: sel[p][1] })), key: sel.map((_, i) => perm.indexOf(i)), cardW: 230, rightW: 340, cardH: 104, figSize: 86, gap: 10 }) +
      S.part(2, 'Welches Tier möchtest du pflegen? Male es.') + draw('', 160);
    return { html, meta: { tiere: sel.map((s) => s[0].de) }, extraPages: teacher('Pflegeplan für ein Haustier', [{ label: 'Lösung', text: keyLine(sel.map(([f, t]) => [f.de, t])) }, { label: 'Sachinformation', text: 'Hunde brauchen mehrmals am Tag Auslauf. Katzen schärfen ihre Krallen am Kratzbaum. Hamster sind nachtaktiv, leben allein und brauchen ein großes Laufrad. Kaninchen fressen vor allem Heu; sie sind gesellige Tiere und dürfen nicht allein gehalten werden. Goldfische brauchen ein großes Aquarium mit Filter, kein Glas.' }]) };
  }
  if (lv === 2) {
    // review 2026-12-08: the rabbit only (a hamster's cage is not cleaned completely every week)
    const tier = 'Kaninchen';
    const f = D.PFLEGE_L1.find((p) => p[0].de === tier)[0];
    rows = rowsMixed(rng, D.PFLEGE_L2[tier].map(([t, k]) => ({ text: t, key: k === 'tag' ? 0 : 1 })));
    html = `<div style="display:flex;align-items:center;gap:14px;width:${W}px">${S.fig(f, 80)}${K.head('Wie oft? Kreuze an. Unser Tier: ' + (tier === 'Hamster' ? 'der Hamster' : 'das Kaninchen'), '', 'font-size:18px;line-height:22px')}</div>` +
      S.sortTable({ cols: ['jeden Tag', 'einmal in der Woche'], rows, colW: 130, rowH: 56, headH: 44, gap: 6 }) + S.part(2, 'Hake ab, was du erledigt hast.') + grid(rows.filter((r) => r.key === 0).map((r) => r.text), 'Jeden Tag');
    return { html, meta: { tier, aufgaben: rows.map((r) => r.text) }, extraPages: teacher('Pflegeplan für ein Haustier', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, r.key ? 'einmal in der Woche' : 'jeden Tag'])) }, { label: 'Hinweis', text: 'Der Kaninchenstall wird einmal in der Woche gründlich sauber gemacht; nasse Ecken entfernt man öfter. Kaninchen brauchen jeden Tag frisches Heu und Auslauf. Den Wochenplan können die Kinder zu Hause oder für ein Klassentier führen.' }]) };
  }
  html = S.part(1, 'Mein Tier: Kreise es ein.') + `<div style="display:flex;justify-content:space-between;width:${W}px">${D.PFLEGE_L1.map(([f]) => K.card(`${S.fig(f, 80)}${S.word(f.de)}`, 126, 124, '', 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;')).join('')}</div>` +
    S.part(2, 'Mein Pflegeplan: Schreibe auf, was dein Tier braucht. Hake jeden Tag ab.') + grid([null, null, null, null, null], 'Das braucht mein Tier:') +
    S.part(3, 'Das mache ich einmal in der Woche:') + K.writeRow(W, 44);
  return { html, meta: { tier: 'eigenes Tier' }, extraPages: teacher('Pflegeplan für ein Haustier', [{ label: 'Hinweis', text: 'Jedes Kind wählt ein Tier (auch ein Wunschtier) und schreibt seine Aufgaben auf: frisches Wasser, Futter, Auslauf, sauber machen. Kinder ohne Haustier planen für das Wunschtier oder für ein Klassentier.' }]) };
};

module.exports = { MODES, rowsMixed, choose, draw, teacher, keyLine };
