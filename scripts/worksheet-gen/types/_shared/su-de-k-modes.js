/**
 * su-de-k-modes.js — the eighteen pages of Batch DE-SU-A (German Vorschule Sachthemen, 2026-12-16): K-960 … K-977.
 * Each mode (level, rng) -> { html, meta, extraPages }. Built on the kit of batch SU-1 (su-de-1-kit.js: fig, sortTable,
 * matchBoard, orderCards, tfRows, part, mix) with the drawings in code of su-de-k-art.js; every word and fact is in
 * data/sach/su-de-k.js. A Vorschule page: an adult reads every word aloud; the child ticks, draws a line, numbers,
 * colours or draws. Three levels that are three different pages (the NEEDS table: easy / core / hard). The adults' page
 * ("Für die Erwachsenen") carries the key, the facts and, where there is an experiment, its safety rule.
 */
'use strict';
const S = require('./su-de-1-kit.js');
const A = require('./su-de-k-art.js');
const A1 = require('./su-de-1-art.js');
const D = require('../../data/sach/su-de-k.js');
const B1 = require('../../data/sach/su-de-1.js');

const K = S.K, W = S.W, esc = S.esc;
Object.assign(S.SVG, {
  'kahler-baum': (s) => A.bareTree(s), laubhaufen: (s) => A.leafPile(s), 'zug-sueden': (s) => A.south(s), erde: (s) => A.soil(s),
  luftpumpe: (s) => A.pump(s), 'nadel-und-faden': (s) => A.needle(s), 'bord-stop-kerb': (s) => A.kerb('stop', s), 'bord-look-left': (s) => A.kerb('left', s), 'bord-look-right': (s) => A.kerb('right', s), 'bord-look-left-again': (s) => A.kerb('left', s), zebra: (s) => A.zebraTop(s),
  sitzkreis: (s) => A.sitzkreis(s), 'teller-besteck': (s) => A.tellerBesteck(s), bluetenbaum: (s) => A.bluetenbaum(s), zuckerfest: (s) => A.zuckerfest(s), tesafilm: (s) => A.tesafilm(s),
});
/** K-962: the small picture beside each line of the tree's checklist (row 57 of the review: the children cannot read the words) */
const OBS_ICON = { 'grüne Blätter': 'gruen', 'bunte Blätter': 'bunt', 'keine Blätter': 'keine', 'Blüten': 'blueten', 'Früchte': 'fruechte' };
const MODES = {};

/* ---------------------------------------------------------------- helpers */
const adults = (title, parts) => { const p = K.teacherPage(title, parts); return [{ ...p, title: 'Für die Erwachsenen: ' + title }]; };
const keyLine = (pairs) => pairs.map(([a, b], i) => `${i + 1}. ${a}${/[.?!]$/.test(a) ? ' –' : ':'} ${b}`).join('; ') + (/[.?!]$/.test(String(pairs.length ? pairs[pairs.length - 1][1] : '')) ? '' : '.');
const draw = (w, h, lab) => K.drawBox(w, h, lab);
const row = (html, gap = 10, style = '') => `<div style="display:flex;gap:${gap}px;width:${W}px;${style}">${html}</div>`;
/** n positions 0/1 (1 = the right option comes first), never a pattern a child could follow */
const firsts = (rng, n) => {
  for (let t = 0; t < 400; t++) {
    const b = Array.from({ length: n }, () => (rng.int(0, 1) === 1 ? 1 : 0));
    if (n >= 3 && new Set(b).size < 2) continue;
    if (n >= 5 && K.patterned(b.map((x) => x === 1))) continue;
    return b;
  }
  return Array.from({ length: n }, (_, i) => i % 2);
};

/** a card: a figure and two sentences to choose from, each with a tick box (one right) */
function choiceCard({ f, head = '', a, b, c = null, rightFirst, rightAt = null, id, figSize = 76, h = 112 }) {
  let opts = rightFirst ? [[a, 1], [b, 0]] : [[b, 0], [a, 1]];
  if (c) { opts = [[b, 0], [c, 0]]; opts.splice(rightAt, 0, [a, 1]); }
  const tw = W - 32 - figSize - 14 - 40;
  const o = opts.map(([t, r]) => `<div style="display:flex;align-items:center;gap:10px">${S.tickOpt(t, r)}${S.sent(t, tw)}</div>`).join('');
  return K.card(`${S.fig(f, figSize)}<div data-c3-item="${id}" data-c3-key="${esc(a)}" style="display:flex;flex-direction:column;gap:6px;flex:1">${head ? `<span class="s1-word" data-dk-box style="color:${S.T.teal}">${esc(head)}</span>` : ''}${o}</div>`,
    W, h, '', 'display:flex;align-items:center;gap:14px;padding:0 14px;');
}
/** a grid of picture cards, each with one tick box; ONE item whose key names every box (data-c3-multi) */
function multiPick({ items, id, cols, figSize = 72, cardH = 140 }) {
  const cw = Math.floor((W - (cols - 1) * 10) / cols);
  const cells = items.map((x) => K.card(`${S.fig(x.f, figSize)}${S.word(x.text)}${S.tickOpt(x.text, x.right, 28)}`, cw, cardH, '',
    'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 6px;')).join('');
  return `<div data-c3-item="${id}" data-c3-multi="1" data-c3-key="${items.map((x) => (x.right ? 1 : 0)).join('')}" style="display:flex;flex-wrap:wrap;gap:10px;width:${W}px">${cells}</div>`;
}
/** a grid of picture cards, each one item with two (or three) labelled options under the picture */
function gridChoose({ items, labels, id, cols, figSize = 64, cardH = 150, gap = 10 }) {
  const cw = Math.floor((W - (cols - 1) * gap) / cols);
  const cells = items.map((x, i) => K.card(`${S.fig(x.f, figSize)}${S.word(x.f.de, cw < 140 && x.f.de.length > 10 ? 'font-size:15px' : '')}<div data-c3-item="${id}${i + 1}" data-c3-key="${esc(labels[x.key])}" style="display:flex;flex-direction:column;gap:5px;align-items:flex-start">${labels.map((l, j) => K.opt(l, j === x.key, '', 22)).join('')}</div>`,
    cw, cardH, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:7px 6px 9px;')).join('');
  return `<div style="display:flex;flex-wrap:wrap;gap:${gap}px;width:${W}px">${cells}</div>`;
}
/** rows of a sentence (and a figure) with two labelled options stacked on the right (labels too wide for S.tfRows) */
function sortRows({ rows, labels, figs, rowH, figSize, gap, id = 's', optW = 214 }) {
  return `<div style="display:flex;flex-direction:column;gap:${gap}px">` + rows.map(([t, right], i) => K.card(
    (figs[i] ? S.fig(figs[i], figSize) : '') + `<div style="flex:1;display:flex;align-items:center">${S.sent(t, W - 32 - optW - 24 - (figs[i] ? figSize + 12 : 0))}</div>` +
    `<div data-c3-item="${id}${i + 1}" data-c3-key="${esc(right ? labels[0] : labels[1])}" style="display:flex;flex-direction:column;gap:10px;width:${optW}px">${labels.map((l, j) => K.opt(l, j === 0 ? right : !right, '', 24)).join('')}</div>`,
    W, rowH, '', 'display:flex;align-items:center;gap:12px;padding:0 12px;')).join('') + '</div>';
}
/** the order of the right-hand cards of a match board: no line runs straight across (row i never holds the answer of left i) */
function crossPerm(rng, ids, leftIds) {
  const ok = (p) => p.every((x, i) => i >= leftIds.length || ids[x] !== leftIds[i]);
  const m = S.mix(rng, ids.length); if (ok(m)) return m;
  for (let t = 0; t < 500; t++) { const p = rng.shuffle(ids.map((_, i) => i)); if (ok(p)) return p; }
  throw new Error('su-de-k: no crossing order');
}
/** n entries, never all the same key one after the other: a balanced, unpatterned order of a pool split by key */
function balanced(rng, pool, n, keyOf) {
  for (let t = 0; t < 400; t++) {
    const s = rng.shuffle(pool).slice(0, n);
    const ks = s.map(keyOf);
    const counts = {}; ks.forEach((k) => { counts[k] = (counts[k] || 0) + 1; });
    if (Object.keys(counts).length < 2 && n > 1) continue;
    if (n >= 6 && K.patterned(ks.map((k) => k === ks[0]))) continue;
    return s;
  }
  return rng.shuffle(pool).slice(0, n);
}

/* ================================================================ K-960 Unsere Gruppenregeln */
MODES.regeln = (lv, rng) => {
  let html, keys;
  if (lv === 1) {
    const r = rng.shuffle(D.REGELN).slice(0, 3), fs = firsts(rng, 3);
    html = S.part(1, 'Was ist unsere Regel? Kreuze an.') + `<div style="display:flex;flex-direction:column;gap:14px">${r.map((x, i) => choiceCard({ f: x.f, head: x.ort, a: x.ok, b: x.stopp, rightFirst: fs[i], id: 'r' + (i + 1), figSize: 148, h: 224 })).join('')}</div>`;
    keys = r.map((x) => [x.ort, x.ok]);
  } else {
    const n = lv === 2 ? 6 : 4;
    const pool = D.REGELN.flatMap((x) => [{ x, ok: true }, { x, ok: false }]);
    let pick;
    for (let t = 0; t < 400; t++) { pick = balanced(rng, pool, n, (p) => p.ok); if (new Set(pick.map((p) => p.x.id)).size === n) break; }
    const rows = pick.map((p) => [`${p.x.ort}: ${p.ok ? p.x.ok : p.x.stopp}`, p.ok]);
    html = S.part(1, 'Ist das okay oder Stopp? Kreuze an.') + S.tfRows({ rows, labels: ['okay', 'Stopp'], rowH: lv === 2 ? 106 : 92, gap: lv === 2 ? 9 : 8, figs: pick.map((p) => p.x.f), figSize: lv === 2 ? 88 : 74 });
    if (lv === 3) html += S.part(2, 'Welche Regel will unsere Gruppe neu haben? Male sie.') + draw(W, 256, 'Unsere neue Regel');
    keys = pick.map((p) => [`${p.x.ort}: ${p.ok ? p.x.ok : p.x.stopp}`, p.ok ? 'okay' : 'Stopp']);
  }
  return { html, meta: { regel: keys.map((k) => k[0]) }, extraPages: adults('Unsere Gruppenregeln', [
    { label: 'Lösung', text: keyLine(keys) },
    { label: 'So geht es', text: 'Lesen Sie jede Karte vor. Das Kind kreuzt an; danach erzählen die Kinder, warum es die Regel gibt. Ihre Gruppe hat vielleicht andere Regeln: sprechen Sie darüber, welche Regeln Sie gemeinsam beschlossen haben.' },
    ...(lv === 3 ? [{ label: 'Die neue Regel', text: 'Die Gruppe beschließt eine neue Regel zusammen, zum Beispiel in der Kinderkonferenz. Jedes Kind malt sie; die Bilder können an der Regelwand hängen.' }] : []),
  ]) };
};

/* ================================================================ K-961 Wer hilft uns in der Kita? */
MODES.helfer = (lv, rng) => {
  let probs;
  if (lv === 1) {
    // one problem for each of three helpers
    const by = (w) => rng.shuffle(D.PROBLEME.filter((p) => p.wer === w))[0];
    probs = rng.shuffle([by('hausmeister'), by('erzieherin'), by('koch')]);
  } else {
    const n = lv === 2 ? 5 : 4;
    for (let t = 0; t < 400; t++) { probs = rng.shuffle(D.PROBLEME).slice(0, n); if (new Set(probs.map((p) => p.wer)).size === 4) break; }
  }
  const helpers = [...new Set(probs.map((p) => p.wer))];
  const perm = crossPerm(rng, helpers, probs.map((p) => p.wer));
  const rights = perm.map((i) => ({ f: D.HELFER[helpers[i]].f, text: D.HELFER[helpers[i]].de, key: D.HELFER[helpers[i]].de }));
  const key = probs.map((p) => perm.indexOf(helpers.indexOf(p.wer)));
  const big = lv === 1;
  let html = S.part(1, lv === 1 ? 'Wer hilft? Verbinde.' : 'Hör gut zu: Wer hilft? Verbinde.') + S.matchBoard({ lefts: probs.map((p) => ({ f: lv === 1 ? p.f : null, text: p.de, long: true })), rights, key, cardW: 340, rightW: 282, cardH: big ? 176 : lv === 2 ? 112 : 96, figSize: big ? 96 : lv === 2 ? 84 : 74, gap: big ? 40 : 12 });
  if (lv === 3) html += S.part(2, 'Wer hilft dir, wenn du traurig bist? Male.') + draw(W, 196, 'Das hilft mir');
  return { html, meta: { problem: probs.map((p) => p.id) }, extraPages: adults('Wer hilft uns in der Kita?', [
    { label: 'Lösung', text: keyLine(probs.map((p) => [p.de, D.HELFER[p.wer].de])) },
    { label: 'So geht es', text: 'Lesen Sie jede Karte vor. In Ihrer Kita heißen die Menschen vielleicht anders, oder die Köchin bringt das Essen vom Caterer: Erzählen Sie, wer bei Ihnen hilft, und gehen Sie gemeinsam zu ihnen hin.' },
  ]) };
};

/* ================================================================ K-962 Unser Baum durch das Jahr */
MODES.baum = (lv, rng) => {
  const zeiten = lv === 1 ? D.BAUM_ZEIT.filter((z) => z.zeit !== 'Sommer') : D.BAUM_ZEIT;
  const lefts = rng.shuffle(zeiten);
  const perm = crossPerm(rng, zeiten, lefts);
  const rights = perm.map((i) => ({ text: zeiten[i].zeit, key: zeiten[i].zeit }));
  const key = lefts.map((z) => perm.indexOf(zeiten.indexOf(z)));
  const n = zeiten.length;
  let html = S.part(1, 'Wann sieht ein Baum so aus? Verbinde.') + S.matchBoard({ lefts: lefts.map((z) => ({ f: z.f })), rights, key, cardW: 200, rightW: 220, cardH: lv === 1 ? 112 : lv === 2 ? 78 : 56, figSize: lv === 1 ? 100 : lv === 2 ? 72 : 50, gap: lv === 1 ? 12 : lv === 2 ? 8 : 6 });
  const sieht = lv === 1 ? ['grüne Blätter', 'bunte Blätter', 'keine Blätter'] : D.BAUM_SIEHT;
  const two = lv === 1, fw = two ? Math.floor((W - 14) / 2) : Math.floor((W - 30) / 4);
  const frame = (z) => K.card(`${S.word(z.zeit)}${draw(fw - 16, two ? 150 : lv === 2 ? 128 : 90)}<div style="display:flex;flex-direction:column;gap:3px;align-self:flex-start">${sieht.map((s) => `<div style="display:flex;align-items:center;gap:6px" data-s1-obs="1">${K.box(20, 20)}${K.art(A.obsIcon(OBS_ICON[s], 22))}<span class="l2-small" data-dk-box>${esc(s)}</span></div>`).join('')}</div>`,
    fw, 'auto', '', 'display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px;');
  const frames = lv === 1 ? D.BAUM_ZEIT.filter((z) => z.zeit === 'Herbst' || z.zeit === 'Winter') : D.BAUM_ZEIT;
  html += S.part(2, lv === 1 ? 'Male unseren Baum im Herbst und im Winter. Was siehst du? Kreuze an.' : 'Male unseren Baum zu jeder Jahreszeit. Was siehst du? Kreuze an.') + row(frames.map(frame).join(''), 10);
  if (lv === 3) html += S.part(3, 'Welches Tier hast du an unserem Baum gesehen? Male es.') + draw(W, 96, 'Ein Tier an unserem Baum');
  return { html, meta: { zeit: lefts.map((z) => z.zeit) }, extraPages: adults('Unser Baum durch das Jahr', [
    { label: 'Lösung (Teil 1)', text: keyLine(lefts.map((z) => [z.f.de, z.zeit])) },
    { label: 'So geht es', text: 'Suchen Sie mit der Gruppe einen Laubbaum in der Nähe der Kita aus und besuchen Sie ihn in jeder Jahreszeit. Die Kinder malen ihn vor Ort und kreuzen an, was sie sehen; das Blatt bleibt bis zum nächsten Besuch in der Mappe. Was die Kinder ankreuzen, hängt von Ihrem Baum ab: es gibt dafür keine Lösung.' },
  ]) };
};

/* ================================================================ K-963 Wie Tiere sich auf den Winter vorbereiten */
MODES.winter = (lv, rng) => {
  let tiere;
  if (lv === 1) { const one = (t) => rng.shuffle(D.WINTER_TIERE.filter((x) => x.tut === t))[0]; tiere = rng.shuffle([one('vorrat'), one('schlaf'), one('sueden')]); }
  else tiere = rng.shuffle(D.WINTER_TIERE);
  const tun = ['vorrat', 'schlaf', 'sueden'];
  const perm = crossPerm(rng, tun, tiere.map((t) => t.tut));
  const rights = perm.map((i) => ({ f: D.WINTER_TUN[tun[i]].f, text: D.WINTER_TUN[tun[i]].de, key: D.WINTER_TUN[tun[i]].de }));
  const key = tiere.map((t) => perm.indexOf(tun.indexOf(t.tut)));
  const big = lv === 1;
  let html = S.part(1, 'Was macht das Tier im Winter? Verbinde.') + S.matchBoard({ lefts: tiere.map((t) => ({ f: t.f, text: t.f.de })), rights, key, cardW: 280, rightW: 340, cardH: big ? 178 : lv === 2 ? 84 : 84, figSize: big ? 100 : lv === 2 ? 70 : 70, gap: big ? 40 : lv === 2 ? 8 : 10 });
  if (lv === 2) html += S.part(2, 'Welche Tiere bleiben im Winter bei uns? Kreuze an.') + multiPick({ items: K.shuffleUnpatterned(rng, D.WINTER_TIERE, (t) => t.tut !== 'sueden').map((t) => ({ f: t.f, text: t.f.de, right: t.tut !== 'sueden' })), id: 'b', cols: 5, figSize: 64, cardH: 136 });
  if (lv === 3) html += S.part(2, 'Wo schläft der Igel im Winter? Male.') + draw(W, 160, 'Hier schläft der Igel');
  return { html, meta: { tier: tiere.map((t) => t.f.de) }, extraPages: adults('Wie Tiere sich auf den Winter vorbereiten', [
    { label: 'Lösung', text: keyLine(tiere.map((t) => [t.f.de, D.WINTER_TUN[t.tut].de])) },
    { label: 'Gut zu wissen', text: 'Das Eichhörnchen hält keinen Winterschlaf: es ruht viel und frisst von seinen Vorräten. Igel und Fledermaus halten Winterschlaf. Storch und Schwalbe sind Zugvögel und fliegen im Herbst nach Süden, bis nach Afrika.' },
    ...(lv === 3 ? [{ label: 'Der Igel', text: 'Der Igel schläft in einem Nest aus Laub, unter einer Hecke oder in einem Reisighaufen. Darum Laubhaufen im Garten liegen lassen.' }] : []),
  ]) };
};

/* ================================================================ K-964 Erntedank */
MODES.ernte = (lv, rng) => {
  const cols = lv === 1 ? D.ERNTE_ORT.slice(0, 2) : D.ERNTE_ORT;
  const n = lv === 1 ? 4 : lv === 2 ? 8 : 6;
  const pool = D.ERNTE.filter((e) => e.ort < cols.length);
  let pick;
  for (let t = 0; t < 400; t++) {
    pick = balanced(rng, pool, n, (e) => e.ort);
    const c = cols.map((_, j) => pick.filter((e) => e.ort === j).length);
    if (Math.min(...c) >= (lv === 2 ? 2 : 1) && Math.max(...c) <= (lv === 1 ? 2 : 3)) break;
  }
  const rows = pick.map((e) => ({ f: e.f, text: e.f.de, key: e.ort }));
  let html = S.part(1, lv === 1 ? 'Wo ist es gewachsen? Kreuze an.' : 'Wo ist es gewachsen? Kreuze an. Male es danach an.') +
    S.sortTable({ cols, rows, colW: lv === 1 ? 150 : 118, rowH: lv === 1 ? 124 : lv === 2 ? 64 : 66, figSize: lv === 1 ? 104 : 56, gap: lv === 1 ? 16 : 6, headH: 48 });
  if (lv === 3) html += S.part(2, 'Was bringst du zum Erntedank mit? Male es.') + draw(W, 150, 'Das bringe ich mit');
  return { html, meta: { ernte: pick.map((e) => e.f.de) }, extraPages: adults('Erntedank: Was auf Feld und Baum gewachsen ist', [
    { label: 'Lösung', text: keyLine(pick.map((e) => [e.f.de, D.ERNTE_ORT[e.ort]])) },
    { label: 'Gut zu wissen', text: 'Erntedank feiern viele Gemeinden und Kitas Anfang Oktober. Man dankt für die Ernte: Obst wächst am Baum, Kartoffeln, Möhren, Zwiebeln und Radieschen wachsen in der Erde, Weizen, Hafer und Mais sind Getreide vom Feld.' },
    { label: 'So geht es', text: 'Bringen Sie echtes Obst, Gemüse und Getreide mit: die Kinder legen es in drei Körbe, wie auf dem Blatt.' },
  ]) };
};

/* ================================================================ K-965 Feste bei uns und in anderen Familien */
MODES.feste = (lv, rng) => {
  const n = lv === 1 ? 3 : lv === 2 ? 6 : 5;
  const fest = rng.shuffle(D.FESTE).slice(0, n);
  const perm = S.mix(rng, n);
  const rights = perm.map((i) => ({ text: fest[i].fest, key: fest[i].fest }));
  const key = fest.map((_, i) => perm.indexOf(i));
  const big = lv === 1;
  let html = S.part(1, 'Zu welchem Fest gehört das? Verbinde.') + S.matchBoard({ lefts: fest.map((x) => ({ f: x.f })), rights, key, cardW: big ? 230 : 170, rightW: 250, cardH: big ? 178 : lv === 2 ? 88 : 80, figSize: big ? 140 : lv === 2 ? 78 : 70, gap: big ? 44 : 8 });
  if (lv === 2) html += S.part(2, 'Welches Fest feiert ihr zu Hause? Male einen Kreis darum.');
  if (lv === 3) html += S.part(2, 'Was gehört zu deinem Lieblingsfest? Male es.') + draw(W, 150, 'Mein Lieblingsfest');
  return { html, meta: { fest: fest.map((x) => x.fest) }, extraPages: adults('Feste bei uns und in anderen Familien', [
    { label: 'Lösung', text: keyLine(fest.map((x) => [x.f.de, x.fest])) },
    { label: 'Gut zu wissen', text: 'Sankt Martin: Laternenumzug im November. Weihnachten und Ostern: christliche Feste. Fasching (Karneval): Verkleiden vor der Fastenzeit. Chanukka: das jüdische Lichterfest, acht Tage lang. Zuckerfest: das Fest am Ende des Ramadan, viele Familien besuchen die Moschee. Silvester: Feuerwerk zum neuen Jahr.' },
    { label: 'So geht es', text: 'Lesen Sie die Namen der Feste vor. Fragen Sie die Kinder, welche Feste ihre Familien feiern, und wie. Kein Kind muss erzählen, was es nicht erzählen möchte.' },
  ]) };
};

/* ================================================================ K-966 Unsere Kinderkonferenz */
function votes(rng, n, max) {
  for (let t = 0; t < 400; t++) { const v = Array.from({ length: n }, () => rng.int(1, max)); if (new Set(v).size === n) return v; }
  return Array.from({ length: n }, (_, i) => i + 1);
}
MODES.konferenz = (lv, rng) => {
  const qs = lv === 3 ? rng.shuffle(D.KONFERENZ).slice(0, 1) : rng.shuffle(D.KONFERENZ).slice(0, 2);
  const nC = lv === 1 ? 2 : 3, max = lv === 1 ? 5 : 10;
  const keys = [];
  let html = '';
  qs.forEach((q, qi) => {
    const wahl = rng.shuffle(q.wahl).slice(0, nC);
    const v = votes(rng, nC, max);
    const top = v.indexOf(Math.max(...v));
    keys.push([q.frage, wahl[top].de]);
    const cw = Math.floor((W - (nC - 1) * 12) / nC);
    const cards = wahl.map((w, i) => K.card(`${S.fig(w.f, lv === 1 ? 92 : 70)}${S.word(w.de)}${A.dots(v[i], 150)}${S.tickOpt(w.de, i === top, 28)}`,
      cw, lv === 1 ? 286 : lv === 2 ? 262 : 300, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px;')).join('');
    html += S.part(qi + 1, `${q.frage} Jeder Punkt ist ein Kind. Was hat die meisten Punkte? Kreuze an.`) +
      `<div data-c3-item="q${qi + 1}" data-c3-key="${esc(wahl[top].de)}" style="display:flex;gap:12px;width:${W}px">${cards}</div>`;
  });
  if (lv === 3) html += S.part(2, 'Was hat eure Gruppe beschlossen? Male es und dazu eine Regel.') + row(draw(Math.floor((W - 10) / 2), 246, 'Das haben wir beschlossen') + draw(Math.floor((W - 10) / 2), 246, 'Unsere Regel dazu'));
  return { html, meta: { frage: qs.map((q) => q.frage) }, extraPages: adults('Unsere Kinderkonferenz: wir stimmen ab', [
    { label: 'Lösung', text: keyLine(keys) },
    { label: 'So geht es', text: 'Lesen Sie die Frage vor. Die Kinder zählen die Punkte unter jedem Bild und kreuzen das Bild mit den meisten Punkten an. Danach stimmt Ihre Gruppe wirklich ab: jedes Kind klebt einen Punkt unter sein Bild. Was die meisten Punkte hat, wird gemacht.' },
    { label: 'Gut zu wissen', text: 'In einer Kinderkonferenz entscheiden die Kinder mit. Jedes Kind hat eine Stimme; wer verliert, darf traurig sein, und beim nächsten Mal wird wieder abgestimmt.' },
    ...(lv === 3 ? [{ label: 'Unsere Regel dazu', text: 'Die Gruppe überlegt eine Regel, damit alle mitmachen können (zum Beispiel: Wir wechseln uns ab). Jedes Kind malt sie in das zweite Feld.' }] : []),
  ]) };
};

/* ================================================================ K-967 Schattenspiel mit der Taschenlampe */
const TOYS = ['teddy', 'ball', 'house'];
const TOY_DE = { teddy: 'Teddy', ball: 'Ball', house: 'Haus' };
MODES.schatten = (lv, rng) => {
  const keys = [];
  let html = '';
  if (lv === 1) {
    // pairs: the shadow on the far side of the toy (right) or on the torch's side (wrong); which picture is right?
    const toys = rng.shuffle(TOYS).slice(0, 2), fs = firsts(rng, 2);
    html = S.part(1, 'Wo fällt der Schatten hin? Kreuze das richtige Bild an.') + toys.map((toy, i) => {
      const lamp = rng.pick(['left', 'right']);
      const pics = fs[i] ? ['away', 'near'] : ['near', 'away'];
      keys.push([TOY_DE[toy], `Bild ${fs[i] ? 'links' : 'rechts'}`]);
      return `<div data-c3-item="s${i + 1}" data-c3-key="${fs[i] ? 'Bild links' : 'Bild rechts'}" style="display:flex;justify-content:space-between;width:${W}px">${pics.map((p, j) => K.card(`${K.art(A.shadowScene({ lamp, shadow: p, toy, w: 290 }))}${S.tickOpt(j ? 'Bild rechts' : 'Bild links', p === 'away', 30)}`, 322, 300, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:10px;')).join('')}</div>`;
    }).join('');
  } else {
    const n = lv === 2 ? 3 : 2;
    const toys = rng.shuffle(TOYS).slice(0, n);
    const lamps = firsts(rng, n).map((b) => (b ? 'left' : 'right'));
    html = S.part(1, 'Male den Schatten an die Wand. Auf welcher Seite ist er? Kreuze an.') + `<div style="display:flex;flex-direction:column;gap:10px">${toys.map((toy, i) => {
      const side = lamps[i] === 'left' ? 'rechts' : 'links';
      keys.push([`${TOY_DE[toy]}, Lampe ${lamps[i] === 'left' ? 'links' : 'rechts'}`, `Schatten ${side}`]);
      return K.card(`${K.art(A.shadowScene({ lamp: lamps[i], shadow: 'none', toy, w: lv === 2 ? 270 : 220 }))}<div data-c3-item="s${i + 1}" data-c3-key="${side}" style="display:flex;flex-direction:column;gap:10px;margin-left:auto">${['links', 'rechts'].map((l) => K.opt(l, l === side, '', 26)).join('')}</div>`,
        W, lv === 2 ? 205 : 170, '', 'display:flex;align-items:center;gap:18px;padding:0 30px 0 14px;');
    }).join('')}</div>`;
    if (lv === 3) {
      const order = rng.shuffle(['near', 'far']);
      html += S.part(2, 'Der Teddy geht näher zur Lampe oder weiter weg. Wird der Schatten groß oder klein? Kreuze an.') + row(order.map((pos, i) => {
        const k = pos === 'near' ? 'groß' : 'klein';
        keys.push([pos === 'near' ? 'Teddy nah an der Lampe' : 'Teddy weit weg von der Lampe', k]);
        return K.card(`${K.art(A.shadowScene({ lamp: 'left', shadow: 'none', toy: 'teddy', pos, w: 220 }))}<div data-c3-item="g${i + 1}" data-c3-key="${k}" style="display:flex;gap:16px">${['groß', 'klein'].map((l) => K.opt(l, l === k, '', 26)).join('')}</div>`,
          Math.floor((W - 12) / 2), 214, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px;');
      }).join(''), 12);
    }
  }
  return { html, meta: { schatten: keys.map((k) => k[0]) }, extraPages: adults('Schattenspiel mit der Taschenlampe', [
    { label: 'Sicherheit', text: 'Nie mit der Taschenlampe in die Augen leuchten, auch nicht in die eigenen.' },
    { label: 'Lösung', text: keyLine(keys) },
    { label: 'So geht es', text: 'Raum abdunkeln, eine Taschenlampe, ein Spielzeug und eine helle Wand. Ein Kind hält die Lampe, die anderen schauen: Der Schatten fällt immer auf die Seite, die von der Lampe weg zeigt. Geht das Spielzeug näher an die Lampe, wird der Schatten größer.' },
  ]) };
};

/* ================================================================ K-968 Zähne putzen: morgens und abends */
function toothWeek(days, compact) {
  const cell = compact ? 52 : days.length < 5 ? 96 : 66;
  const head = `<div style="display:flex;gap:6px;align-items:center"><div style="width:${cell}px"></div>${days.map((d) => `<div style="width:${cell}px;text-align:center">${S.word(d)}</div>`).join('')}</div>`;
  const line = (ic, lab) => `<div style="display:flex;gap:6px;align-items:center"><div style="width:${cell}px;display:flex;justify-content:center" title="${lab}">${K.art(ic)}</div>${days.map(() => `<div style="width:${cell}px;display:flex;justify-content:center">${K.art(A.tooth(compact ? 36 : days.length < 5 ? 62 : 50))}</div>`).join('')}</div>`;
  return K.card(head + line(A.sun(compact ? 34 : 40), 'morgens') + line(A.moon(compact ? 34 : 40), 'abends'), W, 'auto', '', 'display:flex;flex-direction:column;gap:6px;align-items:center;padding:10px;');
}
MODES.zaehne = (lv, rng) => {
  const steps = lv === 1 ? D.ZAHN_SCHRITTE.slice(0, 3) : D.ZAHN_SCHRITTE;
  const perm = S.mix(rng, steps.length);
  const n = steps.length, cw = Math.floor((W - (n - 1) * 10) / n);
  let html = S.part(1, 'Was kommt zuerst? Schreibe die Zahlen 1 bis ' + n + ' in die Kästchen.') +
    S.orderCards({ cards: perm.map((i) => ({ f: steps[i].f, text: steps[i].de })), key: perm.map((i) => i + 1), cardW: cw, cardH: lv === 1 ? 262 : lv === 2 ? 250 : 230, figSize: lv === 1 ? 130 : lv === 2 ? 110 : 96, cap: 'sent' });
  const paste = (n) => { const fs = firsts(rng, 2)[0]; return S.part(n, 'Wie viel Zahnpasta kommt auf die Bürste? Kreuze an.') + choiceCard({ f: { pic: 'around the house/toothpaste', de: 'Zahnpasta' }, a: 'so viel wie eine Erbse', b: 'die ganze Bürste voll', rightFirst: fs, id: 'zp', figSize: 84, h: 112 }); };
  if (lv < 3) html += paste(2);
  html += S.part(lv < 3 ? 3 : 2, 'Hast du heute morgens und abends die Zähne geputzt? Male einen Zahn an.') + toothWeek(lv === 1 ? D.WOCHE.slice(0, 3) : D.WOCHE, lv === 3);
  let keys = perm.map((i) => [steps[i].de, String(i + 1)]);
  if (lv < 3) keys.push(['Zahnpasta', 'so viel wie eine Erbse']);
  if (lv === 3) {
    const snacks = rng.shuffle(rng.shuffle(D.SNACK_GUT).slice(0, 3).map((f) => ({ f, text: f.de, right: true })).concat(rng.shuffle(D.SNACK_SCHLECHT).slice(0, 3).map((f) => ({ f, text: f.de, right: false }))));
    html += S.part(3, 'Was ist gut für die Zähne? Kreuze an.') + multiPick({ items: snacks, id: 'z', cols: 6, figSize: 64, cardH: 140 });
    keys = keys.concat([['gut für die Zähne', snacks.filter((s) => s.right).map((s) => s.text).join(', ')]]);
  }
  return { html, meta: { schritt: perm.map((i) => steps[i].de) }, extraPages: adults('Zähne putzen: morgens und abends', [
    { label: 'Lösung', text: keyLine(keys) },
    { label: 'Gut zu wissen', text: 'Kinder von zwei bis sechs Jahren nehmen eine erbsengroße Menge Kinderzahnpasta mit Fluorid, Kinder unter zwei Jahren eine reiskorngroße. Morgens und abends etwa zwei Minuten putzen, danach ausspucken; die Zahnpasta soll nicht mit viel Wasser ausgespült werden. Die Erwachsenen putzen am Abend nach.' },
    { label: 'So geht es', text: `Lesen Sie die Karten vor. Der Kalender geht ${lv === 1 ? 'drei Tage lang' : 'eine Woche lang'} mit nach Hause: das Kind malt jeden Morgen und jeden Abend einen Zahn an.` },
  ]) };
};

/* ================================================================ K-969 Wir essen gemeinsam */
MODES.essen = (lv, rng) => {
  const steps = lv === 1 ? D.BROT_SCHRITTE.slice(1) : D.BROT_SCHRITTE;
  const perm = S.mix(rng, steps.length);
  const n = steps.length, cw = Math.floor((W - (n - 1) * 10) / n);
  let html = S.part(1, 'Wie machst du dein Frühstücksbrot? Schreibe die Zahlen 1 bis ' + n + ' in die Kästchen.') +
    S.orderCards({ cards: perm.map((i) => ({ f: steps[i].f, text: steps[i].de })), key: perm.map((i) => i + 1), cardW: cw, cardH: lv === 1 ? 260 : lv === 3 ? 160 : 196, figSize: lv === 1 ? 120 : lv === 3 ? 62 : 80, cap: 'sent' });
  const things = lv === 1 ? rng.shuffle(D.PLATZ).slice(0, 2) : rng.shuffle(D.PLATZ);
  const places = ['links', 'mitte', 'rechts', 'oben'];
  html += S.part(2, 'Wohin gehört es auf dem Platzdeckchen? Kreuze an.') + `<div style="display:flex;flex-direction:column;gap:8px">${things.map((t, i) => K.card(`${S.fig(t.f, lv === 1 ? 76 : 52)}${S.word(t.f.de, lv === 1 ? 'width:86px' : 'width:100px')}<div data-c3-item="p${i + 1}" data-c3-key="${esc(D.PLATZ_WORT[t.wo])}" style="display:flex;gap:10px;margin-left:auto">${places.map((p) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px">${K.art(A.mat(p, lv === 1 ? 74 : lv === 2 ? 66 : 52))}${S.tickOpt(D.PLATZ_WORT[p], p === t.wo, 24)}</div>`).join('')}</div>`,
    W, lv === 1 ? 140 : lv === 2 ? 100 : 80, '', 'display:flex;align-items:center;gap:12px;padding:0 14px;')).join('')}</div>`;
  if (lv === 3) html += S.part(3, 'Welches Brot machst du dir? Male es.') + draw(W, 80, 'Mein Frühstücksbrot');
  const keys = perm.map((i) => [steps[i].de, String(i + 1)]).concat(things.map((t) => [t.f.de, D.PLATZ_WORT[t.wo]]));
  return { html, meta: { platz: things.map((t) => t.f.de) }, extraPages: adults('Wir essen gemeinsam: Tisch decken und Brote schmieren', [
    { label: 'Lösung', text: keyLine(keys) },
    { label: 'So geht es', text: 'Die Kinder sitzen vor dem Platzdeckchen: links liegt die Gabel, rechts das Messer, in der Mitte der Teller, oben rechts der Becher. Decken Sie danach gemeinsam echt den Tisch; jedes Kind schmiert sein Brot selbst.' },
    { label: 'Sicherheit', text: 'Zum Schmieren ein Messer mit runder Spitze nehmen.' },
  ]) };
};

/* ================================================================ K-970 Hilfe holen: der Notruf 112 */
MODES.notruf = (lv, rng) => {
  const n = lv === 1 ? 3 : lv === 2 ? 5 : 4;
  let pick;
  for (let t = 0; t < 400; t++) { pick = balanced(rng, D.NOT, n, (x) => x.notruf); if (pick.filter((x) => x.notruf).length >= 1 && pick.filter((x) => !x.notruf).length >= 1) break; }
  const rows = pick.map((x) => [x.de, x.notruf]);
  let html = S.part(1, 'Ist das ein Notfall? Kreuze an.') + sortRows({ rows, labels: D.NOT_WAHL, rowH: lv === 1 ? 110 : lv === 2 ? 82 : 96, gap: lv === 1 ? 12 : 8, figs: pick.map((x) => x.f), figSize: lv === 1 ? 88 : 66, id: 'n' });
  if (lv === 3) {
    html += S.part(2, 'Spiele den Anruf mit dem Spieltelefon. Sage es laut.') + K.card(D.NOT_FRAGEN.map((q) => `<div style="display:flex;align-items:center;gap:12px">${S.word(q, 'width:230px')}${K.box(34, 34)}${S.word('gesagt', 'font-size:15px')}</div>`).join(''), W, 'auto', '', 'display:flex;flex-direction:column;gap:12px;padding:12px 14px;');
  } else if (lv === 2) {
    const nums = rng.shuffle(['112', '121', '211']), cw = 150;
    html += S.part(2, 'Welche Nummer ist der Notruf? Kreuze an.') + `<div data-c3-item="nr" data-c3-key="112" style="display:flex;gap:24px;justify-content:center">${nums.map((x) => K.card(`<span class="s1-word" data-dk-box style="font-size:34px">${x}</span>${S.tickOpt(x, x === '112', 30)}`, cw, 120, '', 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;')).join('')}</div>`;
  } else {
    html += S.part(2, 'Male die Tasten für die 112 rot an.') + row(K.art(A.keypad(lv === 1 ? 178 : 128)), 0, 'justify-content:center');
  }
  return { html, meta: { lage: pick.map((x) => x.de) }, extraPages: adults('Hilfe holen: der Notruf 112', [
    { label: 'Sicherheit', text: 'Die 112 nie zum Spaß wählen: Üben Sie nur mit einem Spieltelefon. Das Kind sagt in jedem Fall einem Erwachsenen Bescheid. Im Notfall wählt ein Erwachsener die 112; ist keiner da, wählt das Kind selbst.' },
    { label: 'Lösung', text: keyLine(pick.map((x) => [x.de, x.notruf ? 'Notfall (112)' : 'kein Notfall']).concat(lv === 2 ? [['Notruf', '112']] : [])) },
    { label: 'Gut zu wissen', text: 'Die 112 ruft Feuerwehr und Rettungsdienst, auch ohne Guthaben und vom gesperrten Handy aus. Am Telefon sagt man: Wo bin ich? Was ist passiert? Wie heiße ich? Dann wartet man auf Fragen und legt nicht zuerst auf.' },
  ]) };
};

/* ================================================================ K-971 Tiere achtsam beobachten und versorgen */
MODES.achtsam = (lv, rng) => {
  const n = lv === 1 ? 3 : lv === 2 ? 5 : 4;
  const tiere = rng.shuffle(D.ACHTSAM).slice(0, n), fs = firsts(rng, n), at = rng.shuffle(Array.from({ length: n }, (_, i) => (i < n - (n % 3) ? i % 3 : rng.int(0, 2))));
  const h = lv === 1 ? 196 : lv === 2 ? 126 : 124, fz = lv === 1 ? 120 : lv === 2 ? 78 : 72;
  let html = S.part(1, lv === 1 ? 'Wie gehst du gut mit dem Tier um? Kreuze an.' : 'Wie gehst du gut mit dem Tier um? Nur ein Satz stimmt. Kreuze an.') + `<div style="display:flex;flex-direction:column;gap:${lv === 1 ? 14 : 9}px">${tiere.map((t, i) => choiceCard({ f: t.f, head: t.f.de, a: t.gut, b: t.schlecht, c: lv === 1 ? null : t.schlecht2, rightFirst: fs[i], rightAt: at[i], id: 't' + (i + 1), figSize: fz, h })).join('')}</div>`;
  if (lv === 3) html += S.part(2, 'Wie versorgt eure Gruppe ein Tier oder eine Pflanze? Male.') + draw(W, 102, 'So versorgen wir');
  return { html, meta: { tier: tiere.map((t) => t.f.de) }, extraPages: adults('Tiere achtsam beobachten und versorgen', [
    { label: 'Lösung', text: keyLine(tiere.map((t) => [t.f.de, t.gut])) },
    { label: 'Sicherheit', text: 'Kleine Tiere nur kurz und vorsichtig anschauen, am besten in einer Becherlupe, und dort zurücksetzen, wo sie gefunden wurden. Kurz in der Becherlupe mit Luftlöchern ansehen und gleich wieder freilassen ist gut; im geschlossenen Glas erstickt das Tier. Danach Hände waschen. Fremde Haustiere nur streicheln, wenn der Besitzer es erlaubt.' },
  ]) };
};

/* ================================================================ K-972 Säen, gießen, ernten im Kita-Beet */
function waterCal(compact) {
  const days = ['Mo', 'Di', 'Mi', 'Do', 'Fr'];
  const wk = (w) => `<div style="display:flex;align-items:center;gap:8px">${S.word(w, 'width:92px')}${days.map((d) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><span class="l2-small" data-dk-box>${d}</span>${K.box(compact ? 34 : 40, compact ? 34 : 40)}</div>`).join('')}</div>`;
  return K.card(`${S.fig({ pic: 'around the house/watering_can', de: 'Gießkanne' }, compact ? 56 : 66)}<div style="display:flex;flex-direction:column;gap:6px">${wk('Woche 1')}${wk('Woche 2')}</div>`, W, 'auto', '', 'display:flex;align-items:center;gap:18px;padding:10px 14px;');
}
MODES.saeen = (lv, rng) => {
  const steps = lv === 1 ? D.SAAT.slice(0, 3) : D.SAAT;
  const perm = S.mix(rng, steps.length);
  const n = steps.length, cw = Math.floor((W - (n - 1) * 10) / n);
  S.SVG['saat-loch'] = (s) => A.sow('loch', s); S.SVG['saat-samen'] = (s) => A.sow('samen', s); S.SVG['saat-zudecken'] = (s) => A.sow('zudecken', s); S.SVG['saat-giessen'] = (s) => A.sow('giessen', s);
  let html = S.part(1, 'Wie säst du? Schreibe die Zahlen 1 bis ' + n + ' in die Kästchen.') +
    S.orderCards({ cards: perm.map((i) => ({ f: { svg: 'saat-' + steps[i].id, de: steps[i].de }, text: steps[i].de })), key: perm.map((i) => i + 1), cardW: cw, cardH: lv === 1 ? 310 : lv === 2 ? 300 : 236, figSize: lv === 1 ? 180 : lv === 2 ? 140 : 110, cap: 'sent' });
  let keys = perm.map((i) => [steps[i].de, String(i + 1)]);
  if (lv === 1) {
    const items = rng.shuffle(D.SAAT_BRAUCHT).map((x) => ({ f: x.f, text: x.de, right: x.ja }));
    html += S.part(2, 'Was braucht der Samen, damit er wächst? Kreuze an.') + multiPick({ items, id: 'b', cols: 4, figSize: 130, cardH: 236 });
    keys = keys.concat([['Der Samen braucht', items.filter((x) => x.right).map((x) => x.text).join(' und ')]]);
  } else {
    if (lv === 2) html += S.part(2, 'Was säen wir? Kreuze an.') + row([{ pic: 'vegetables/radish', de: 'Radieschen' }, { pic: 'flowers/sunflower', de: 'Sonnenblume' }].map((f) => K.card(`${S.fig(f, 92)}${S.word(f.de)}<div data-s1-obs="1">${K.box(28, 28)}</div>`, Math.floor((W - 12) / 2), 120, '', 'display:flex;align-items:center;gap:16px;padding:0 16px;')).join(''), 12);
    html += S.part(lv === 2 ? 3 : 2, 'Hast du heute gegossen? Kreuze an.') + waterCal(lv === 3);
    if (lv === 3) html += S.part(3, 'So sieht unsere Pflanze nach zwei Wochen aus. Male sie.') + draw(W, 150, 'Nach zwei Wochen');
  }
  return { html, meta: { schritt: perm.map((i) => steps[i].de) }, extraPages: adults('Säen, gießen, ernten im Kita-Beet', [
    { label: 'Lösung', text: keyLine(keys) },
    { label: 'Gut zu wissen', text: 'Radieschen keimen nach wenigen Tagen und können nach etwa vier Wochen geerntet werden; Sonnenblumen brauchen bis zur Blüte den ganzen Sommer. Die Erde feucht halten, aber nicht nass.' },
    { label: 'Sicherheit', text: 'Gekaufte Samen sind manchmal gebeizt: nicht in den Mund nehmen, nach dem Säen Hände waschen.' },
  ]) };
};

/* ================================================================ K-973 Kleine Tiere im Garten */
MODES.krabbel = (lv, rng) => {
  const cols = lv === 1 ? ['keine Beine', 'Beine'] : D.BEINE;
  let pick;
  if (lv === 1) {
    for (let t = 0; t < 400; t++) { pick = rng.shuffle(D.KRABBEL).slice(0, 4); const legs = pick.filter((x) => x.beine > 0).length; if (legs >= 1 && legs <= 3) break; }
  } else pick = rng.shuffle(D.KRABBEL);
  const kOf = (x) => (lv === 1 ? (x.beine > 0 ? 1 : 0) : x.beine);
  const rows = pick.map((x) => ({ f: x.f, text: x.f.de, key: kOf(x) }));
  let html = S.part(1, lv === 1 ? 'Hat das Tier Beine? Kreuze an.' : 'Wie viele Beine hat das Tier? Kreuze an.') + S.sortTable({ cols, rows, colW: lv === 1 ? 150 : 112, rowH: lv === 1 ? 92 : lv === 2 ? 78 : 56, figSize: lv === 1 ? 80 : lv === 2 ? 64 : 50, gap: lv === 1 ? 10 : 6, headH: 46 });
  const found = rng.shuffle(D.FUNDE).slice(0, lv === 1 ? 4 : 6);
  const fw = Math.floor((W - (found.length - 1) * 8) / found.length);
  html += S.part(2, 'Welche Tiere habt ihr im Garten gefunden? Kreuze an.') + row(found.map((x) => K.card(`${S.fig(x.f, lv === 1 ? 70 : lv === 2 ? 66 : 48)}<div data-s1-obs="1">${K.box(26, 26)}</div>`, fw, lv === 1 ? 120 : lv === 2 ? 120 : 90, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6px;')).join(''), 8);
  if (lv === 3) html += S.part(3, 'Welches Tier hast du am längsten beobachtet? Male es.') + draw(W, 86, 'Mein Tier');
  return { html, meta: { tier: pick.map((x) => x.f.de) }, extraPages: adults('Kleine Tiere im Garten: Regenwurm, Schnecke, Käfer', [
    { label: 'Lösung (Teil 1)', text: keyLine(pick.map((x) => [x.f.de, cols[kOf(x)]])) },
    { label: 'Gut zu wissen', text: 'Insekten wie Käfer, Ameise, Marienkäfer und Biene haben sechs Beine, Spinnen haben acht. Regenwurm und Schnecken haben keine Beine: der Wurm kriecht, die Schnecke gleitet auf ihrem Fuß. Zählen Sie die Beine gemeinsam an den Bildern und am echten Tier in der Becherlupe.' },
    { label: 'Sicherheit', text: 'Tiere mit der Becherlupe anschauen, nicht festhalten, und dorthin zurücksetzen, wo sie gefunden wurden. Bienen nicht anfassen. Danach Hände waschen.' },
  ]) };
};

/* ================================================================ K-974 Welches Boot trägt mehr? */
MODES.boot = (lv, rng) => {
  const keys = [];
  let html;
  const boatCard = (lab, n, w, h, id, bw) => K.card(`${S.word(lab)}${K.art(A.boat(n, bw || w - 40))}<div style="display:flex;align-items:center;gap:10px">${S.word('Murmeln:')}<div data-c3-item="${id}" data-c3-key="${n}">${S.numBox(40)}</div></div>`, w, h, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:10px;');
  const carried = () => K.card(`${S.word('Unser Boot hat')}${K.box(56, 44)}${S.word('Murmeln getragen.')}`, W, 70, '', 'display:flex;align-items:center;justify-content:center;gap:12px;');
  const carriedAB = () => K.card(['A', 'B'].map((l) => `<div style="display:flex;align-items:center;gap:12px">${S.word('Boot ' + l + ' hat')}${K.box(56, 44)}${S.word('Murmeln getragen.')}</div>`).join(''), W, 'auto', '', 'display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;');
  if (lv === 1) {
    const n = rng.int(2, 5);
    keys.push(['Murmeln im Boot', String(n)]);
    html = S.part(1, 'Zähle die Murmeln im Boot. Schreibe die Zahl.') + row(boatCard('Unser Boot', n, 460, 340, 'n1'), 0, 'justify-content:center') +
      S.part(2, 'Unser Versuch: Male für jede Murmel ein Kästchen an, bis das Boot sinkt.') + K.card(Array.from({ length: 10 }, (_, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px">${K.box(64, 64)}<span class="l2-small" data-dk-box>${i + 1}</span></div>`).join(''), W, 'auto', '', 'display:flex;flex-wrap:wrap;justify-content:center;gap:10px 22px;padding:12px;') + carried();
  } else {
    let a, b; do { a = lv === 2 ? rng.int(3, 10) : rng.int(6, 12); b = lv === 2 ? rng.int(3, 10) : rng.int(6, 12); } while (a === b || (lv === 3 && Math.abs(a - b) > 2));
    const more = a > b ? 'Boot A' : 'Boot B';
    keys.push(['Boot A', String(a)], ['Boot B', String(b)], ['trägt mehr', more]);
    const bw = Math.floor((W - 12) / 2);
    html = S.part(1, 'So viele Murmeln trug jedes Boot. Zähle und schreibe die Zahl.') + row(boatCard('Boot A', a, bw, lv === 2 ? 300 : 250, 'na', lv === 2 ? null : 236) + boatCard('Boot B', b, bw, lv === 2 ? 300 : 250, 'nb', lv === 2 ? null : 236), 12) +
      S.part(2, 'Welches Boot hat mehr getragen? Kreuze an.') + `<div data-c3-item="m1" data-c3-key="${more}" style="display:flex;justify-content:center;gap:60px;width:${W}px">${['Boot A', 'Boot B'].map((l) => K.opt(l, l === more, '', 28)).join('')}</div>`;
    html += S.part(3, 'Unser Versuch: Male für jede Murmel ein Kästchen an, bis das Boot sinkt.') + K.card(['Boot A', 'Boot B'].map((l) => `<div style="display:flex;align-items:center;gap:8px">${S.word(l, 'width:80px')}${Array.from({ length: 10 }, () => K.box(lv === 2 ? 44 : 38, lv === 2 ? 44 : 38)).join('')}</div>`).join(''), W, 'auto', '', 'display:flex;flex-direction:column;gap:8px;padding:10px 12px;') + (lv === 2 ? carriedAB() : '');
    if (lv === 3) html += S.part(4, 'Was hat das bessere Boot stark gemacht? Male es.') + draw(W, 104, 'So war das bessere Boot');
  }
  return { html, meta: { boot: keys.map((k) => k.join(' ')) }, extraPages: adults('Welches Boot trägt mehr?', [
    { label: 'Sicherheit', text: 'Murmeln nicht in den Mund nehmen: Kinder können sie verschlucken. Nach dem Versuch alle Murmeln wieder einsammeln und zählen. Verschüttetes Wasser gleich aufwischen.' },
    { label: 'Lösung', text: keyLine(keys) },
    { label: 'So geht es', text: 'Jedes Kind formt aus einem Stück Alufolie ein Boot und setzt es in eine Wanne mit Wasser. Die Murmeln (oder 1-Cent-Münzen) kommen einzeln hinein; für jede wird ein Kästchen angemalt, bis das Boot sinkt. Ein breites Boot mit hohem Rand trägt meistens mehr.' },
  ]) };
};

/* ================================================================ K-975 Strom-Detektive */
MODES.strom = (lv, rng) => {
  const n = lv === 1 ? 6 : 10;
  let pick;
  for (let t = 0; t < 400; t++) { pick = balanced(rng, D.STROM, n, (x) => x.strom); const s = pick.filter((x) => x.strom).length; if (s >= Math.floor(n / 2) - 1 && s <= Math.ceil(n / 2) + 1) break; }
  const items = pick.map((x) => ({ f: x.f, key: x.strom ? 0 : 1 }));
  let html = S.part(1, 'Braucht es Strom? Kreuze an.') +
    gridChoose({ items, labels: D.STROM_WAHL, id: 'e', cols: lv === 1 ? 3 : 5, figSize: lv === 1 ? 120 : 62, cardH: lv === 1 ? 300 : 196 });
  let quelle = [];
  if (lv === 2) {
    const two = rng.int(0, 1) === 1 ? 'Steckdose' : 'Batterie', one = two === 'Steckdose' ? 'Batterie' : 'Steckdose';
    quelle = rng.shuffle(rng.shuffle(D.STROM.filter((x) => x.quelle === two)).slice(0, 2).concat(rng.shuffle(D.STROM.filter((x) => x.quelle === one)).slice(0, 1)));
    html += S.part(2, 'Woher kommt der Strom? Kreuze an.') + gridChoose({ items: quelle.map((x) => ({ f: x.f, key: x.quelle === 'Steckdose' ? 0 : 1 })), labels: ['Steckdose', 'Batterie'], id: 'q', cols: 3, figSize: 80, cardH: 178, gap: 12 });
  }
  if (lv === 3) html += S.part(2, 'Was kann man ausschalten, um Strom zu sparen? Male es.') + draw(W, 150, 'Das schalte ich aus');
  return { html, meta: { ding: pick.map((x) => x.f.de) }, extraPages: adults('Strom-Detektive: Was braucht Strom?', [
    { label: 'Sicherheit', text: 'Nie etwas in eine Steckdose stecken. Geräte mit Kabel nur mit einem Erwachsenen benutzen, nie mit nassen Händen.' },
    { label: 'Lösung', text: keyLine(pick.map((x) => [x.f.de, x.strom ? 'braucht Strom' : 'ohne Strom']).concat(quelle.map((x) => [x.f.de, x.quelle]))) },
    { label: 'Gut zu wissen', text: 'Strom kommt aus der Steckdose (Kabel) oder aus einer Batterie oder einem Akku: Tablet und Taschenlampe brauchen auch Strom. Gehen Sie danach mit den Kindern durch die Kita und suchen Sie Steckdosen, Kabel und Batterien.' },
  ]) };
};

/* ================================================================ K-976 Reparieren statt wegwerfen */
MODES.reparieren = (lv, rng) => {
  let things;
  if (lv === 1) things = rng.shuffle(D.KAPUTT.filter((k) => k.mit !== 'schrauben')).filter((k, i, a) => a.findIndex((x) => x.mit === k.mit) === i).slice(0, 3);
  else {
    const n = lv === 2 ? 5 : 4;
    for (let t = 0; t < 400; t++) { things = rng.shuffle(D.KAPUTT).slice(0, n); if (new Set(things.map((k) => k.mit)).size === 4) break; }
  }
  const tools = [...new Set(things.map((k) => k.mit))];
  const perm = crossPerm(rng, tools, things.map((k) => k.mit));
  const rights = perm.map((i) => ({ f: D.WERKZEUG[tools[i]].f, text: D.WERKZEUG[tools[i]].de, key: D.WERKZEUG[tools[i]].de }));
  const key = things.map((k) => perm.indexOf(tools.indexOf(k.mit)));
  const big = lv === 1;
  let html = S.part(1, lv === 1 ? 'Womit kannst du es reparieren? Verbinde.' : lv === 2 ? 'Hör gut zu: Womit kannst du es reparieren? Verbinde. Ein Werkzeug brauchst du zweimal.' : 'Hör gut zu: Womit kannst du es reparieren? Verbinde.') + S.matchBoard({ lefts: things.map((k) => ({ f: lv === 1 ? k.f : null, text: k.de, long: true })), rights, key, cardW: 320, rightW: 302, cardH: big ? 176 : lv === 2 ? 108 : 94, figSize: big ? 96 : lv === 2 ? 82 : 72, gap: big ? 40 : 12 });
  if (lv === 3) html += S.part(2, 'Aus etwas Altem wird etwas Neues. Was habt ihr gebaut? Male es.') + draw(W, 170, 'Aus Alt mach Neu');
  return { html, meta: { kaputt: things.map((k) => k.f.de) }, extraPages: adults('Reparieren statt wegwerfen', [
    { label: 'Lösung', text: keyLine(things.map((k) => [k.de, D.WERKZEUG[k.mit].de])) },
    ...(lv === 2 ? [{ label: 'Gut zu wissen', text: 'Fünf Dinge sind kaputt, aber es gibt nur vier Werkzeuge: ein Werkzeug brauchen die Kinder zweimal. Sagen Sie das vor dem Verbinden.' }] : []),
    { label: 'Sicherheit', text: 'Nadel, Schraubenzieher und Schere nur mit einem Erwachsenen benutzen.' },
    { label: 'So geht es', text: 'Sammeln Sie mit der Gruppe kaputtes Spielzeug und reparieren Sie es gemeinsam, zum Beispiel in einer Reparier-Ecke. Was nicht mehr zu reparieren ist, kann zu etwas Neuem werden.' },
  ]) };
};

/* ================================================================ K-977 Mein Schulweg */
MODES.schulweg = (lv, rng) => {
  let stellen;
  if (lv === 1) stellen = rng.shuffle([D.STELLEN[0], rng.pick(D.STELLEN.filter((s) => !s.sicher))]);
  else stellen = balanced(rng, D.STELLEN, lv === 2 ? 4 : 3, (s) => s.sicher);
  const keys = stellen.map((s) => [s.de, s.sicher ? 'ja' : 'nein']);
  let html = S.part(1, 'Gehst du hier über die Straße? Kreuze an.') + S.tfRows({ rows: stellen.map((s) => [`Ich gehe ${s.de} über die Straße.`, s.sicher]), labels: ['ja', 'nein'], rowH: lv === 1 ? 118 : lv === 2 ? 88 : 100, gap: lv === 1 ? 12 : 8, figs: stellen.map((s) => s.f), figSize: lv === 1 ? 100 : lv === 2 ? 72 : 84 });
  const plan = (w, h) => `<div style="display:flex;justify-content:center;width:${W}px">${K.card(`<div style="position:relative;line-height:0">${A1.streetPlan(w, h)}<div style="position:absolute;left:24px;top:14px" data-dk-box>${K.pic('miscellaneous/house', Math.round(h * 0.26))}</div><div style="position:absolute;left:24px;bottom:12px" data-dk-box>${K.art(A1.school(Math.round(h * 0.3)))}</div></div>`, w + 24, h + 24, '', 'display:flex;align-items:center;justify-content:center;')}</div>`;
  if (lv === 1) html += S.part(2, 'Fahre den Weg von zu Hause zur Schule mit dem Finger nach. Gehe über den Zebrastreifen. Male den Weg grün.') + plan(430, 280);
  if (lv === 2) html += S.part(2, 'Male den Weg grün. Male einen Kreis um den Zebrastreifen.') + plan(380, 247);
  if (lv === 3) {
    const perm = S.mix(rng, 4), cw = Math.floor((W - 30) / 4);
    html += S.part(2, 'Am Bordstein: Was machst du zuerst? Schreibe die Zahlen 1 bis 4.') + S.orderCards({ cards: perm.map((i) => ({ f: { svg: 'bord-' + D.BORD[i].id, de: D.BORD[i].de }, text: D.BORD[i].de })), key: perm.map((i) => i + 1), cardW: cw, cardH: 236, figSize: 104, cap: 'sent' });
    keys.push(...perm.map((i) => [D.BORD[i].de, String(i + 1)]));
  }
  return { html, meta: { stelle: stellen.map((s) => s.de) }, extraPages: adults('Mein Schulweg: üben, bevor die Schule beginnt', [
    { label: 'Lösung', text: keyLine(keys) },
    { label: 'So geht es', text: 'Gehen Sie den Weg zur Schule mit den Vorschulkindern ab. Am Bordstein bleiben die Kinder stehen, schauen nach links, nach rechts und noch einmal nach links und gehen erst, wenn kein Auto kommt. Der sicherste Weg ist nicht immer der kürzeste: lieber ein Umweg über Zebrastreifen oder Ampel.' },
    { label: 'Sicherheit', text: 'Üben Sie an der echten Straße nur mit genug Erwachsenen; jedes Kind geht an der Hand.' },
  ]) };
};

module.exports = { MODES };
