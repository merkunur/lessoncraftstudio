/**
 * su-de-2c.js — the factory and the ten pages of Batch DE-SU-C (German Sachunterricht Klasse 2, Daily Teaching System,
 * 2026-12-17): G2-900 … G2-909 for the Klasse-2 NEEDS rows de-su-24, -25, -36 … -42 and -52 of
 * docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md (the Klasse-2 lessons no German page taught).
 * One mode each, built on the kit of batch SU-1 (su-de-1-kit.js: fig, sortTable, matchBoard, tfRows, part, mix) and the
 * helpers of batch DE-SU-B; every word and fact in data/sach/su-de-2c.js. German only; themeless; PDF; three levels that
 * are three different pages; a page for the teacher ("Für die Lehrkraft") with the key, the facts, the safety rule and,
 * where the child draws or writes for itself, what a good answer contains. Gate: qa/verify-de-su-c.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const S = require('./su-de-1-kit.js');
const D = require('../../data/sach/su-de-2c.js');
const thermometer = require('../../primitives/thermometer.js');
const tally = require('../../primitives/tally.js');

const K = S.K, W = S.W, esc = S.esc;
const MODES = {};

/* ---------------------------------------------------------------- helpers */
const teacher = (title, parts) => [K.teacherPage(title, parts)];
const keyLine = (pairs) => pairs.map(([a, b], i) => `${i + 1}. ${a}${/[.?!]$/.test(a) ? ' –' : ':'} ${b}`).join('; ') + (/[.?!]$/.test(String(pairs.length ? pairs[pairs.length - 1][1] : '')) ? '' : '.');
const draw = (w, h, lab) => K.drawBox(w, h, lab);
const writeLines = (n) => K.writeRows(n, W, 44, 6);
const euro = (n) => `${n} €`;
/** n entries of a pool split by key, never all one key, never a pattern */
function balanced(rng, pool, n, keyOf, need = 2) {
  for (let t = 0; t < 400; t++) {
    const s = rng.shuffle(pool.slice()).slice(0, n);
    const ks = s.map(keyOf);
    if (new Set(ks).size < Math.min(need, n)) continue;
    if (n >= 5 && K.patterned(ks.map((k) => k === ks[0]))) continue;
    return s;
  }
  throw new Error('su-de-2c: no balanced order');
}
/** the order of the right-hand cards of a match board: no line runs straight across */
function crossPerm(rng, n) {
  const m = S.mix(rng, n); if (n > 1 && m.every((x, i) => x !== i)) return m;
  for (let t = 0; t < 500; t++) { const p = rng.shuffle(Array.from({ length: n }, (_, i) => i)); if (p.every((x, i) => x !== i)) return p; }
  throw new Error('su-de-2c: no crossing order');
}
/** a question card: the sentence, under it the options in one row (exactly one right) */
function ask({ q, opts, right, id, optW = 150, h = 0 }) {
  const row = opts.map((o) => `<div style="width:${optW}px">${K.opt(o, o === right, '', 24)}</div>`).join('');
  // the height follows the text: the lines of the question (8.9 px a letter at 17 px) and the rows of options
  const lines = Math.max(1, Math.ceil((q.length * 8.9) / (W - 48)));
  const per = Math.max(1, Math.floor((W - 28 + 14) / (optW + 14))), orow = Math.ceil(opts.length / per);
  const hh = Math.max(h, 16 + lines * 22 + 8 + orow * 34 + (orow - 1) * 8);
  return K.card(`${S.sent(q, W - 44)}<div data-c3-item="${id}" data-c3-key="${esc(right)}" style="display:flex;flex-wrap:wrap;gap:8px 14px">${row}</div>`,
    W, hh, '', 'display:flex;flex-direction:column;justify-content:center;gap:8px;padding:6px 14px;');
}
/** options of numbers around the right one (never below 0, never twice), in a drawn order */
function numOpts(rng, right, fmt, spread = [1, 2]) {
  const c = new Set([right]);
  const cand = rng.shuffle([right - spread[0], right + spread[0], right - spread[1], right + spread[1]].filter((x) => x >= 0));
  for (const x of cand) { if (c.size >= 3) break; c.add(x); }
  return rng.shuffle([...c]).map(fmt);
}
/** words to tick, several right: ONE item whose key names every box (data-c3-multi) */
function wordMulti({ items, id, cols, h = 46 }) {
  const cw = Math.floor((W - (cols - 1) * 10) / cols);
  const cells = items.map((x) => K.card(K.opt(x.de, x.right, '', 24), cw, h, '', 'display:flex;align-items:center;padding:0 12px;')).join('');
  return `<div data-c3-item="${id}" data-c3-multi="1" data-c3-key="${items.map((x) => (x.right ? 1 : 0)).join('')}" style="display:flex;flex-wrap:wrap;gap:8px 10px;width:${W}px">${cells}</div>`;
}
/** words to tick with right and wrong ones mixed and no pattern */
function mixedWords(rng, pool, nRight, nWrong) {
  const r = rng.shuffle(pool.filter((x) => x.right)).slice(0, nRight), w = rng.shuffle(pool.filter((x) => !x.right)).slice(0, nWrong);
  for (let t = 0; t < 200; t++) { const s = rng.shuffle(r.concat(w)); if (!K.patterned(s.map((x) => x.right))) return s; }
  return rng.shuffle(r.concat(w));
}
/** sentence cards in a mixed order, each with a box for its number; key[i] = the number of card i */
function orderText({ steps, perm, id = 'n', rowH = 50, gap = 7, attr = null }) {
  return `<div style="display:flex;flex-direction:column;gap:${gap}px">` + perm.map((si, i) => K.card(
    `<div data-c3-item="${id}${i + 1}" data-c3-key="${si + 1}"${attr ? ` data-su2-step="${esc(attr(si))}"` : ''} style="display:flex">${S.numBox(38)}</div><div style="flex:1;display:flex;align-items:center">${S.sent(steps[si], W - 100)}</div>`,
    W, rowH, '', 'display:flex;align-items:center;gap:14px;padding:0 14px;')).join('') + '</div>';
}
/** a box the child writes a number in (key = the number) */
const writeBox = (id, key, w = 64, h = 40, attrs = '') => `<div data-c3-item="${id}" data-c3-key="${esc(key)}"${attrs ? ' ' + attrs : ''} style="display:flex;align-items:center;gap:6px"><div class="s1-numbox" data-dk-box data-s1-num="1" style="width:${w}px;height:${h}px"></div></div>`;
/** a true-or-not block from a bank of [sentence, true] (n drawn; both answers when n >= 2) */
function tfPick(rng, bank, n) {
  for (let t = 0; t < 200; t++) { const s = rng.shuffle(bank.slice()).slice(0, n); if (n < 2 || new Set(s.map((x) => x[1])).size === 2) return s; }
  return rng.shuffle(bank.slice()).slice(0, n);
}
const tfKeys = (rows) => rows.map(([s, r]) => [s, r ? 'richtig' : 'falsch']);
const OWN = 'Der eigene Teil des Kindes';

/* ================================================================ G2-900 Saubere Luft */
MODES.luft = (lv, rng) => {
  const cols = D.LUFT_COLS;
  const pool = lv === 1 ? D.LUFT.filter((x) => x.f) : D.LUFT;
  const n = lv === 1 ? 6 : lv === 2 ? 7 : 6;
  const cards = balanced(rng, pool, n, (x) => x.k, 2);
  const rowH = lv === 1 ? 76 : lv === 2 ? 54 : 52, fs = lv === 1 ? 62 : 48;
  const rows = cards.map((x) => (x.f ? { f: x.f, text: x.t, long: true, key: x.k } : { text: x.t, key: x.k }));
  let html = S.part(1, 'Was macht die Luft schmutzig? Was hält sie sauber? Kreuze an.') + S.sortTable({ cols, rows, colW: 132, rowH, figSize: fs, gap: lv === 1 ? 7 : 6, headH: 50 });
  const keys = cards.map((x) => [x.t, cols[x.k]]);
  let tf = [];
  if (lv === 1) html += S.part(2, 'Wie kommst du zur Schule? Male.') + draw(W, 92, 'So komme ich zur Schule');
  else {
    tf = tfPick(rng, D.LUFT_TF, 3);
    html += S.part(2, 'Richtig oder falsch? Kreuze an.') + S.tfRows({ rows: tf, rowH: 48, gap: 6, id: 's' });
    if (lv === 3) html += S.part(3, 'Was kannst du für saubere Luft tun? Schreibe einen Satz.') + writeLines(1);
  }
  const parts = [
    { label: 'Lösung', text: keyLine(keys) + (tf.length ? ' Richtig oder falsch: ' + keyLine(tfKeys(tf)) : '') },
    { label: 'Das Wissen', text: 'Wenn etwas verbrannt wird (Benzin, Diesel, Kohle, Holz, Laub), entstehen Abgase, Rauch und Feinstaub: das macht die Luft schmutzig. Wer zu Fuß geht, Rad fährt oder den Motor beim Warten ausstellt, macht keine Abgase. Pflanzen nehmen Kohlenstoffdioxid auf und geben Sauerstoff ab. Windräder und Solaranlagen machen Strom ohne Abgase.' },
    { label: 'So geht es', text: (lv === 1 ? 'Lesen Sie die Sätze auf Stufe 1 vor. ' : '') + 'Beginnen Sie mit einem Versuch: ein weißes Tuch einen Tag lang an ein offenes Fenster zur Straße hängen und danach anschauen. Sprechen Sie darüber, wie die Kinder zur Schule kommen, ohne ein Kind für den Weg seiner Familie zu bewerten.' },
  ];
  if (lv === 1) parts.push({ label: OWN, text: 'Das Bild vom Schulweg hat keine falsche Antwort. Gut ist, wenn man erkennt, wie das Kind kommt (zu Fuß, Rad, Roller, Bus, Auto), und es dazu sagen kann, ob dabei Abgase entstehen.' });
  if (lv === 3) parts.push({ label: OWN, text: 'Der Satz hat keine falsche Antwort. Es zählt ein eigener Vorschlag, den ein Kind selbst tun kann: zu Fuß gehen, mit dem Rad oder Roller fahren, einen Baum pflanzen, die Eltern bitten, den Motor beim Warten auszustellen.' });
  parts.push({ label: 'Sicherheit', text: 'Kein Feuer und kein Rauch im Unterricht. Beim Beobachten an der Straße bleiben die Kinder auf dem Gehweg, eine Lehrkraft geht mit.' });
  return { html, meta: { luft: cards.map((x) => x.id) }, extraPages: teacher('Saubere Luft', parts) };
};

/* ================================================================ G2-901 Bauwerke mit Geschichte */
MODES.bau = (lv, rng) => {
  const n = lv === 1 ? 4 : lv === 2 ? 5 : 3;
  const builds = rng.shuffle(D.BAU.slice()).slice(0, n);
  const perm = crossPerm(rng, n);
  const rights = perm.map((i) => ({ text: builds[i].zweck, long: true, key: builds[i].zweck }));
  const key = builds.map((_, i) => perm.indexOf(i));
  const big = lv === 1;
  const board = S.matchBoard({ lefts: builds.map((b) => ({ f: b.f, text: b.de })), rights, key, cardW: big ? 250 : 230, rightW: 380, cardH: big ? 112 : lv === 2 ? 86 : 84, figSize: big ? 96 : 72, gap: big ? 14 : 8, id: 'b' });
  const keys = builds.map((b) => [b.de, b.zweck]);
  let html = '', extraKey = '', tf = [];
  let teile = [];
  if (lv === 3) {
    tf = tfPick(rng, D.BAU_TF, 4);
    html = S.part(1, 'Richtig oder falsch? Kreuze an.') + S.tfRows({ rows: tf, rowH: 58, gap: 6, id: 's' }) + S.part(2, 'Wofür wurde das Bauwerk gebaut? Verbinde.') + board +
      S.part(3, 'Welches alte Bauwerk gibt es in deinem Ort? Schreibe seinen Namen.') + writeLines(1);
    extraKey = ' Richtig oder falsch: ' + keyLine(tfKeys(tf));
  } else {
    html = S.part(1, 'Wofür wurde das Bauwerk gebaut? Verbinde.') + board;
    if (lv === 1) html += S.part(2, 'Male ein altes Bauwerk, das du kennst.') + draw(W, 124, 'Ein altes Bauwerk');
    else {
      teile = mixedWords(rng, D.BURG_TEILE, 4, 4);
      html += S.part(2, 'Was hatte eine Burg früher? Kreuze alles an.') + wordMulti({ items: teile, id: 't', cols: 4 });
      extraKey = ' Zur Burg gehören: ' + teile.filter((x) => x.right).map((x) => x.de).join(', ') + '. Nicht dazu gehören: ' + teile.filter((x) => !x.right).map((x) => x.de).join(', ') + '.';
    }
  }
  const parts = [
    { label: 'Lösung', text: keyLine(keys) + extraKey },
    { label: 'Das Wissen', text: 'Burgen und Stadtmauern wurden vor vielen hundert Jahren gebaut, im Mittelalter. Die Mauer mit den Zinnen, der Graben und die Zugbrücke schützten vor Feinden; der Bergfried war der höchste Turm. In der Mühle mahlte ein Mühlrad mit Wasser- oder Windkraft das Getreide zu Mehl. Auf dem Kirchturm wohnte früher in vielen Städten ein Türmer, der nach Feuer Ausschau hielt.' },
    { label: 'So geht es', text: (lv === 1 ? 'Lesen Sie die Sätze rechts auf Stufe 1 vor. ' : '') + 'Zeigen Sie Bilder alter Bauwerke aus Ihrer Gegend. Ein Besuch an einem alten Tor, einer Mauer oder einer Mühle macht die Geschichte greifbar: Woraus ist es gebaut? Wer hat es gebraucht?' },
  ];
  if (lv === 1) parts.push({ label: OWN, text: 'Das Bild hat keine falsche Antwort. Gut ist, wenn das Kind sagen kann, wie das Bauwerk heißt und wozu es früher da war.' });
  if (lv === 3) parts.push({ label: OWN, text: 'Der Name hat keine falsche Antwort. Es zählt ein altes Bauwerk aus dem Ort oder der Gegend (eine Kirche, ein Tor, eine Mühle, ein altes Rathaus, eine Burg). Kennt das Kind keines, fragt es zu Hause nach.' });
  parts.push({ label: 'Sicherheit', text: 'Bei einem Gang zu einem Bauwerk: ein Erwachsener für je fünf Kinder, auf dem Gehweg bleiben, nicht auf Mauern und Ruinen klettern.' });
  return { html, meta: { bau: builds.map((b) => b.id) }, extraPages: teacher('Bauwerke mit Geschichte', parts) };
};

/* ================================================================ G2-902 Das Thermometer: Grad Celsius */
const thermo = (value, o) => {
  const r = thermometer({ value, ...o }, null);
  // the scale's numbers below zero with a minus sign (−10), not a hyphen
  return r.svg.replace(/aria-label="[^"]*"/, 'aria-label="Thermometer"').replace(/>-(\d)/g, '>−$1');
};
const thermoBox = (value, o, w) => `<div data-dk-box data-su2-temp="${value}" style="line-height:0;flex-shrink:0;display:flex;flex-direction:column;align-items:center;width:${w}px"><span class="s1-word" data-dk-box style="font-size:15px;line-height:18px">°C</span>${thermo(value, o)}</div>`;
MODES.thermo = (lv, rng) => {
  let html = '', keys = [], extra = '';
  if (lv === 1) {
    const vals = rng.shuffle([10, 20, 30, 40]).slice(0, 3);
    const opts = vals.slice().sort((a, b) => a - b).map((v) => `${v} °C`);
    const cw = Math.floor((W - 24) / 3);
    const cells = vals.map((v, i) => K.card(`${thermoBox(v, { min: 0, max: 40, step: 5, labelEvery: 2, height: 262 }, 110)}<div data-c3-item="t${i + 1}" data-c3-key="${v} °C" style="display:flex;flex-direction:column;gap:10px">${rng.shuffle(opts).map((o) => K.opt(o, o === `${v} °C`, '', 24)).join('')}</div>`,
      cw, 290, '', 'display:flex;align-items:center;justify-content:center;gap:10px;padding:6px;')).join('');
    html = S.part(1, 'Wie warm ist es? Lies ab und kreuze an.') + `<div style="display:flex;gap:12px;width:${W}px">${cells}</div>`;
    keys = vals.map((v, i) => [`Thermometer ${i + 1} von links`, `${v} °C`]);
    const sz = rng.shuffle(D.TEMP_SZENE.slice());
    const perm = crossPerm(rng, sz.length);
    const rights = perm.map((i) => ({ text: sz[i].t, long: true, key: sz[i].t }));
    html += S.part(2, 'Was passt? Verbinde.') + S.matchBoard({ lefts: sz.map((x) => ({ text: `${x.c} °C` })), rights, key: sz.map((_, i) => perm.indexOf(i)), cardW: 200, rightW: 400, cardH: 58, gap: 8, id: 'v' });
    extra = ' Verbinden: ' + keyLine(sz.map((x) => [`${x.c} °C`, x.t]));
  } else if (lv === 2) {
    let vals;
    for (let t = 0; t < 200; t++) { vals = [-2 * rng.int(1, 4)].concat(Array.from({ length: 3 }, () => 2 * rng.int(1, 17))); if (new Set(vals).size === 4) break; }
    vals = rng.shuffle(vals);
    const cw = Math.floor((W - 36) / 4);
    const cells = vals.map((v, i) => {
      // the wrong options are the two misreadings: one step of 2 off, and (below 0) the missing minus or (above 0) 10 off
      const wrong = rng.shuffle([v - 2, v + 2]).slice(0, 1).concat(v < 0 ? [-v] : rng.shuffle([v - 10, v + 10].filter((x) => x >= -10 && x <= 40)).slice(0, 1));
      const opts = rng.shuffle([v, ...wrong]).map((x) => `${x} °C`.replace('-', '−'));
      const right = `${v} °C`.replace('-', '−');
      return K.card(`${thermoBox(v, { min: -10, max: 40, step: 2, labelEvery: 5, height: 300 }, 110)}<div data-c3-item="t${i + 1}" data-c3-key="${right}" style="display:flex;flex-direction:column;gap:6px">${opts.map((o) => K.opt(o, o === right, '', 22)).join('')}</div>`,
        cw, 438, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6px 4px 10px;');
    }).join('');
    html = S.part(1, 'Wie warm ist es? Lies genau ab und kreuze an.') + `<div style="display:flex;gap:12px;width:${W}px">${cells}</div>`;
    keys = vals.map((v, i) => [`Thermometer ${i + 1} von links`, `${v} °C`.replace('-', '−')]);
    const tf = tfPick(rng, D.TEMP_TF, 2);
    html += S.part(2, 'Richtig oder falsch? Kreuze an.') + S.tfRows({ rows: tf, rowH: 52, gap: 6, id: 's' });
    extra = ' Richtig oder falsch: ' + keyLine(tfKeys(tf));
  } else {
    let vals;
    for (let t = 0; t < 200; t++) { vals = Array.from({ length: 5 }, () => rng.int(6, 27)); if (new Set(vals).size === 5 && !K.patterned(vals.slice(1).map((v, i) => v > vals[i]))) break; }
    const cw = Math.floor((W - 48) / 5);
    const cells = vals.map((v, i) => K.card(`${S.word(D.WOCHE[i], 'font-size:16px')}${thermoBox(v, { min: 0, max: 30, step: 1, labelEvery: 5, height: 330 }, 110)}<div style="display:flex;align-items:center;gap:4px">${writeBox(`t${i + 1}`, String(v), 52, 40, `data-su2-temp-of="${v}"`)}${S.word('°C', 'font-size:16px')}</div>`,
      cw, 452, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 2px;')).join('');
    html = S.part(1, 'Lies jeden Tag ab. Schreibe die Zahlen in die Kästchen.') + `<div style="display:flex;gap:12px;width:${W}px">${cells}</div>`;
    const sorted = vals.slice().sort((a, b) => a - b);
    const ord = K.card(D.WOCHE.map((d, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:${cw}px">${S.word(d, 'font-size:16px')}${writeBox(`n${i + 1}`, String(sorted.indexOf(vals[i]) + 1), 40, 38, `data-su2-rank-of="${vals[i]}"`)}</div>`).join(''), W, 92, '', 'display:flex;gap:12px;align-items:center;padding:0 0;');
    html += S.part(2, 'Ordne von kalt nach warm: Schreibe 1 zum kältesten Tag, dann 2, 3, 4 und 5 zum wärmsten.') + ord;
    keys = vals.map((v, i) => [D.WOCHE[i], `${v} °C`]);
    extra = ' Von kalt nach warm: ' + sorted.map((v) => `${D.WOCHE[vals.indexOf(v)]} (${v} °C)`).join(', ') + '.';
  }
  const parts = [
    { label: 'Lösung', text: keyLine(keys) + extra },
    { label: 'Das Wissen', text: 'Wir messen die Temperatur in Grad Celsius (°C). Bei 0 °C gefriert Wasser, bei 100 °C kocht es; ein gesunder Mensch ist etwa 37 °C warm, im Klassenzimmer sind es etwa 20 °C. Ist es kälter als 0 °C, steht ein Minus vor der Zahl: −5 °C ist kälter als 0 °C. Man liest dort ab, wo die rote Säule endet.' },
    { label: 'So geht es', text: (lv === 3 ? 'Auf Stufe 3 hat das Thermometer einen Strich für jedes Grad; die Zahlen stehen bei 0, 5, 10 … ' : lv === 2 ? 'Auf Stufe 2 steht ein Strich für 2 Grad; die Zahlen stehen bei −10, 0, 10 … ' : 'Auf Stufe 1 endet die Säule immer an einer Zahl. ') + 'Lassen Sie die Kinder mit einem echten Thermometer messen: im Klassenzimmer, draußen im Schatten, in kaltem und in lauwarmem Wasser. Zählen Sie die Striche gemeinsam von der nächsten Zahl aus.' },
    { label: 'Sicherheit', text: 'Nur lauwarmes Wasser zum Messen, nie heißes oder kochendes. Ein Thermometer aus Glas tragen die Kinder mit beiden Händen; ein zerbrochenes Thermometer fasst nur die Lehrkraft an.' },
  ];
  return { html, meta: { temp: [].concat(keys.map((k) => k[1])) }, extraPages: teacher('Das Thermometer', parts) };
};

/* ================================================================ G2-903 Pflanzen brauchen Licht und Wasser */
/** a cup of cress after a week, drawn in code: 'gruen' green and strong, 'gelb' long, thin and pale, 'leer' seeds only */
function cup(kind, size) {
  const w = size, h = size;
  const cx = w / 2, top = h * 0.62, bot = h * 0.95, tw = w * 0.62, bw = w * 0.46;
  let s = '';
  if (kind !== 'leer') {
    const n = 9, tall = kind === 'gelb' ? h * 0.56 : h * 0.42;
    const stem = kind === 'gelb' ? '#E0A800' : '#4E8A3C', leaf = kind === 'gelb' ? '#FBF3E4' : '#4E8A3C';
    for (let i = 0; i < n; i++) {
      const x = cx - tw * 0.38 + (tw * 0.76 * i) / (n - 1), lean = (i - (n - 1) / 2) * (kind === 'gelb' ? 1.6 : 1.2);
      const y2 = top - tall * (0.82 + 0.18 * ((i * 7) % 5) / 4);
      s += `<line x1="${x.toFixed(1)}" y1="${top + 2}" x2="${(x + lean).toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${stem}" stroke-width="${kind === 'gelb' ? 1.6 : 2.4}" stroke-linecap="round"/>`;
      s += `<ellipse cx="${(x + lean - 4).toFixed(1)}" cy="${y2.toFixed(1)}" rx="5" ry="3" fill="${leaf}" stroke="${stem}" stroke-width="0.8"/><ellipse cx="${(x + lean + 4).toFixed(1)}" cy="${y2.toFixed(1)}" rx="5" ry="3" fill="${leaf}" stroke="${stem}" stroke-width="0.8"/>`;
    }
  }
  s += `<path d="M${cx - tw / 2} ${top} L${cx + tw / 2} ${top} L${cx + bw / 2} ${bot} L${cx - bw / 2} ${bot} Z" fill="#FFFFFF" stroke="#3A3530" stroke-width="2.5" stroke-linejoin="round"/>`;
  s += `<rect x="${cx - tw / 2 + 3}" y="${top - 5}" width="${tw - 6}" height="7" rx="3" fill="#FBF3E4" stroke="#8A8276" stroke-width="1"/>`;
  if (kind === 'leer') for (let i = 0; i < 9; i++) s += `<circle cx="${(cx - tw * 0.36 + (tw * 0.72 * i) / 8).toFixed(1)}" cy="${(top - 2 - (i % 3)).toFixed(1)}" r="2" fill="#8C5A2B"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Kressebecher" data-c3-figure="1" data-su2-cup="${kind}">${s}</svg>`;
}
const LOOK = { lw: 'gruen', w: 'gelb', l: 'leer', x: 'leer' };
MODES.kresse = (lv, rng) => {
  const conds = lv === 1 ? D.KRESSE.filter((c) => ['lw', 'l'].includes(c.id)) : D.KRESSE;
  const shown = rng.shuffle(conds.slice());
  const L = ['A', 'B', 'C', 'D'];
  const letter = (id) => 'Becher ' + L[shown.findIndex((c) => c.id === id)];
  const cw = Math.floor((W - (shown.length - 1) * 12) / shown.length);
  const lab = (c) => (lv === 1 ? (c.wasser ? 'gegossen' : 'nicht gegossen') : c.de);
  const cups = shown.map((c, i) => K.card(`${S.word('Becher ' + L[i])}<div data-dk-box style="line-height:0">${cup(LOOK[c.id], lv === 1 ? 170 : 130)}</div>${S.sent(lab(c), cw - 16, 'style="text-align:center"')}`,
    cw, lv === 1 ? 260 : lv === 2 ? 220 : 196, `data-su2-cond="${c.id}"`, 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6px 6px 8px;')).join('');
  const letters = shown.map((_, i) => 'Becher ' + L[i]);
  let html = S.part(1, lv === 3 ? 'Ein Kresse-Versuch: So sehen die Becher am 6. Tag aus.' : 'Ein Kresse-Versuch: So sehen die Becher nach einer Woche aus.') + `<div style="display:flex;gap:12px;width:${W}px">${cups}</div>`;
  const qs = [];
  let tf = [];
  if (lv === 1) {
    qs.push(['Welche Kresse ist gewachsen?', letter('lw')]);
    qs.push(['Was hat der anderen Kresse gefehlt?', 'Wasser', ['Wasser', 'Sonnenlicht', 'Erde']]);
    tf = tfPick(rng, D.KRESSE_TF1, 2);
  } else if (lv === 2) {
    qs.push(['Welche Kresse ist grün und kräftig?', letter('lw')]);
    qs.push(['Welche Kresse ist lang, aber dünn und gelb?', letter('w')]);
    qs.push(['Welcher Becher stand im Hellen, hat aber kein Wasser bekommen?', letter('l')]);
    tf = tfPick(rng, D.KRESSE_TF2, 2);
  } else {
    const day = rng.pick([2, 4, 6]), grow = rng.pick(['lw', 'w']);
    const di = [2, 4, 6].indexOf(day);
    const row = (c, i) => K.card(`<div style="width:130px">${S.word('Becher ' + L[i])}</div><div style="width:220px">${S.sent(c.de, 210)}</div>` + c.cm.map((v) => `<div style="width:72px;text-align:center">${S.word(v + ' cm')}</div>`).join('') + `<div style="width:70px;text-align:center">${S.word(c.wasser ? (c.licht ? 'grün' : 'gelb') : '–')}</div>`, W, 44, `data-su2-cond="${c.id}"`, 'display:flex;align-items:center;padding:0 12px;');
    const head = K.card(`<div style="width:350px"></div>` + ['Tag 2', 'Tag 4', 'Tag 6', 'Farbe'].map((d) => `<div style="width:${d === 'Farbe' ? 70 : 72}px;text-align:center" class="s1-colhead" data-dk-box>${d}</div>`).join(''), W, 36, '', 'display:flex;align-items:center;padding:0 12px;', 'l2-card l2-cream');
    html = S.part(1, 'Ein Kresse-Versuch: So hoch ist die Kresse gewachsen.') + `<div style="display:flex;flex-direction:column;gap:5px">${head}${shown.map(row).join('')}</div>`;
    const c = shown.find((x) => x.id === grow);
    html += S.part(2, `Wie hoch war die Kresse in ${letter(grow)} am Tag ${day}? Schreibe die richtige Zahl.`) + `<div style="display:flex;align-items:center;gap:8px">${writeBox('w1', String(c.cm[di]), 64, 40, `data-su2-cm="${grow}|${day}"`)}${S.word('cm')}</div>`;
    qs.push(['Welche Kresse ist am höchsten gewachsen?', letter('w')]);
    qs.push(['Welche Kresse ist grün und gesund?', letter('lw')]);
    tf = tfPick(rng, D.KRESSE_TF3, 2);
  }
  html += S.part(lv === 3 ? 3 : 2, 'Kreuze an.') + `<div style="display:flex;flex-direction:column;gap:8px">${qs.map(([q, r, o], i) => ask({ q, opts: o ? rng.shuffle(o) : letters, right: r, id: 'q' + (i + 1), optW: o ? 150 : 140, h: 74 })).join('')}</div>`;
  html += S.part(lv === 3 ? 4 : 3, 'Richtig oder falsch? Kreuze an.') + S.tfRows({ rows: tf, rowH: 48, gap: 6, id: 's' });
  const wkey = lv === 3 ? (() => { const m = /data-c3-item="w1" data-c3-key="(\d+)"/.exec(html); return `Die Höhe: ${m[1]} cm. `; })() : '';
  const parts = [
    { label: 'Lösung', text: wkey + keyLine(qs.map(([q, r]) => [q, r])) + ' Richtig oder falsch: ' + keyLine(tfKeys(tf)) },
    { label: 'Das Wissen', text: 'Kressesamen keimen nur, wenn sie Wasser bekommen. Im Hellen wird die Kresse grün und kräftig. Im Dunkeln wächst sie sogar schneller in die Höhe, weil sie das Licht sucht, bleibt aber dünn und gelb und fällt bald um: Pflanzen brauchen Licht, um grün zu werden und gesund zu wachsen.' },
    { label: 'So geht es', text: 'Säen Sie mit der Klasse selbst: vier Becher mit Watte oder Erde, je ein Teelöffel Kressesamen. Zwei Becher stehen am Fenster, zwei in einem Schrank; je einer wird jeden Tag gegossen. Die Kinder messen alle zwei Tage mit dem Lineal und tragen die Zentimeter ein.' + (lv === 1 ? ' Auf Stufe 1 standen beide Becher im Hellen.' : '') },
    { label: 'Sicherheit', text: 'Nach der Arbeit mit Erde Hände waschen. Kresse aus dem Versuch nur essen, wenn sie sauber und am Licht gewachsen ist.' },
  ];
  return { html, meta: { kresse: shown.map((c) => c.id) }, extraPages: teacher('Pflanzen brauchen Licht und Wasser', parts) };
};

/* ================================================================ G2-904 Zum Kinderarzt oder zum Zahnarzt? */
MODES.arzt = (lv, rng) => {
  const n = lv === 1 ? 7 : lv === 2 ? 8 : 5;
  const cases = balanced(rng, D.ARZT, n, (x) => x[1], 3);
  const cols = D.ARZT_COLS;
  const rows = cases.map(([t, k]) => ({ text: t, key: k }));
  let html = S.part(1, 'Wohin geht das Kind? Kreuze an.') + S.sortTable({ cols, rows, colW: 124, rowH: lv === 1 ? 60 : 52, gap: 7, headH: 58 });
  const keys = cases.map(([t, k]) => [t, cols[k]]);
  let extra = '', items = [];
  if (lv < 3) {
    items = mixedWords(rng, D.ARZT_MIT, lv === 1 ? 2 : 3, lv === 1 ? 2 : 3);
    html += S.part(2, 'Was nimmst du zum Kinderarzt mit? Kreuze alles an.') + wordMulti({ items, id: 'm', cols: lv === 1 ? 2 : 3 });
    extra = ' Mitnehmen: ' + items.filter((x) => x.right).map((x) => x.de).join(', ') + '.';
  } else {
    const perm = S.mix(rng, D.ARZT_ABLAUF.length);
    html += S.part(2, 'Beim Kinderarzt: Was kommt zuerst? Nummeriere von 1 bis 4.') + orderText({ steps: D.ARZT_ABLAUF, perm, id: 'n', rowH: 46, gap: 6 }) +
      S.part(3, 'Was hilft dir, wenn du Angst vor dem Arzt hast? Schreibe.') + writeLines(1);
    extra = ' Die Reihenfolge: ' + D.ARZT_ABLAUF.map((s, i) => `${i + 1}. ${s}`).join(' ');
  }
  const parts = [
    { label: 'Lösung', text: keyLine(keys) + extra },
    { label: 'Das Wissen', text: 'Bei Fieber, Ohrenschmerzen, zum Impfen und zu den Vorsorge-Untersuchungen geht ein Kind zum Kinderarzt oder zur Kinderärztin. Bei Zahnschmerzen, einem abgebrochenen Zahn und zur Kontrolle zweimal im Jahr geht es zum Zahnarzt. Eine kleine Schürfwunde, ein kleiner Schnitt oder ein wackelnder Milchzahn sind kein Grund für den Arzt: da helfen die Eltern. Mit zum Arzt kommen die Versichertenkarte, der Impfpass und das gelbe U-Heft.' },
    { label: 'So geht es', text: (lv === 1 ? 'Lesen Sie die Sätze auf Stufe 1 vor. ' : '') + 'Spielen Sie eine Arztpraxis mit Anmeldung, Wartezimmer und Behandlung. Sprechen Sie offen über Angst vor Spritze oder Bohrer, ohne ein Kind vorzuführen.' },
  ];
  if (lv === 3) parts.push({ label: OWN, text: 'Der Satz hat keine falsche Antwort. Es zählt ein eigener Gedanke, der Mut macht: eine Hand halten, ein Kuscheltier mitnehmen, fragen, was passiert, tief atmen.' });
  parts.push({ label: 'Sicherheit', text: 'Medikamente gibt nur ein Erwachsener. In einem Notfall wählt man 112; nachts und am Wochenende hilft der ärztliche Bereitschaftsdienst unter 116 117.' });
  return { html, meta: { arzt: cases.map(([t]) => t.split(' ')[0]) }, extraPages: teacher('Zum Kinderarzt oder zum Zahnarzt?', parts) };
};

/* ================================================================ G2-905 Einkaufen auf dem Wochenmarkt */
/** a stall card: picture, word, what is sold and its price */
const stall = (x, price, w, h, fs) => K.card(`${x.many ? `<div data-su2-many="3" style="display:flex;gap:2px;line-height:0">${S.fig(x.f, 48)}${S.fig(x.f, 48)}${S.fig(x.f, 48)}</div>` : S.fig(x.f, fs)}${S.word(x.de)}${S.word(`${x.menge}: ${euro(price)}`, 'font-size:16px;color:#146B5E')}`, w, h, `data-su2-price="${esc(x.de)}|${price}"`,
  'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6px 4px 8px;');
function priced(rng, pool, n, lo, hi) {
  for (let t = 0; t < 400; t++) {
    // a ware with its own price range (data: preis, as on a German Wochenmarkt) takes its price from there
    const items = rng.shuffle(pool.slice()).slice(0, n).map((x) => ({ ...x, p: x.preis ? rng.int(x.preis[0], x.preis[1]) : rng.int(lo, hi) }));
    const ps = items.map((x) => x.p);
    if (new Set(ps).size >= Math.min(n, hi - lo + 1) - 1) return items;
  }
  throw new Error('su-de-2c: no prices');
}
MODES.markt = (lv, rng) => {
  const n = lv === 1 ? 4 : 6;
  let items;
  for (let t = 0; t < 400; t++) { items = priced(rng, D.MARKT, n, 1, 5); const mx = Math.max(...items.map((x) => x.p)); if (lv > 1 || items.filter((x) => x.p === mx).length === 1) break; }
  const per = lv === 1 ? 4 : 3, gapX = 12;
  const cw = Math.floor((W - (per - 1) * gapX) / per);
  const board = `<div style="display:flex;flex-wrap:wrap;gap:10px ${gapX}px;width:${W}px">${items.map((x) => stall(x, x.p, cw, lv === 1 ? 150 : 128, lv === 1 ? 72 : 60)).join('')}</div>`;
  const names = rng.shuffle(D.NAMEN.slice());
  let html = S.part(1, 'Auf dem Wochenmarkt: Lies die Preise.') + board;
  const qs = [];
  const two = () => { const s = rng.shuffle(items.slice()).slice(0, 2); return s; };
  let yn = [];
  if (lv === 1) {
    const used = new Set();
    for (let i = 0; i < 3; i++) { let a, b; for (let t = 0; t < 100; t++) { [a, b] = two(); if (!used.has([a.id, b.id].sort().join())) break; } used.add([a.id, b.id].sort().join()); qs.push({ q: `${names[i]} kauft ${a.akk} und ${b.akk}. Wie viel bezahlt ${D.ER[names[i]].toLowerCase()}?`, r: a.p + b.p }); }
  } else if (lv === 2) {
    const cheap = items.filter((x) => x.p <= 4);
    const a = rng.pick(cheap.length ? cheap : items);
    qs.push({ q: `${names[0]} hat 5 €. ${D.ER[names[0]]} kauft ${a.akk}. Wie viel Geld bekommt ${D.ER[names[0]].toLowerCase()} zurück?`, r: 5 - a.p });
    const [b, c] = two(); qs.push({ q: `${names[1]} kauft ${b.akk} und ${c.akk}. Wie viel bezahlt ${D.ER[names[1]].toLowerCase()}?`, r: b.p + c.p });
    for (let t = 0; t < 50; t++) {
      const p1 = two(), p2 = two();
      const r1 = p1[0].p + p1[1].p <= 5, r2 = p2[0].p + p2[1].p <= 5;
      if (r1 !== r2 && p1.concat(p2).map((x) => x.id).sort().join() !== '') { yn = [[`Reichen 5 € für ${p1[0].akk} und ${p1[1].akk}?`, r1], [`Reichen 5 € für ${p2[0].akk} und ${p2[1].akk}?`, r2]]; break; }
    }
    if (!yn.length) { const p1 = two(); yn = [[`Reichen 5 € für ${p1[0].akk} und ${p1[1].akk}?`, p1[0].p + p1[1].p <= 5]]; }
  } else {
    const [a, b] = two(); qs.push({ q: `${names[0]} hat 10 €. ${D.ER[names[0]]} kauft ${a.akk} und ${b.akk}. Wie viel Geld bekommt ${D.ER[names[0]].toLowerCase()} zurück?`, r: 10 - a.p - b.p });
    const c = rng.pick(items); qs.push({ q: `${names[1]} kauft zweimal ${c.akk}. Wie viel bezahlt ${D.ER[names[1]].toLowerCase()}?`, r: 2 * c.p });
    const want = rng.int(0, 1) === 1; for (let t = 0; t < 200; t++) { const s = rng.shuffle(items.slice()).slice(0, 3); const sum = s.reduce((x, y) => x + y.p, 0); if (sum !== 10 && ((sum <= 10) === want || t >= 150)) { yn = [[`Reichen 10 € für ${s[0].de}, ${s[1].de} und ${s[2].de}?`, sum <= 10]]; break; } }
  }
  const askHtml = qs.map((x, i) => ask({ q: x.q, opts: numOpts(rng, x.r, euro), right: euro(x.r), id: 'q' + (i + 1), optW: 110, h: lv === 1 ? 84 : 0 })).join('');
  let most = null;
  if (lv === 1) {
    most = items.reduce((a, b) => (b.p > a.p ? b : a));
    const others = rng.shuffle(items.filter((x) => x !== most)).slice(0, 2);
    html += S.part(2, 'Was kostet am meisten? Kreuze an.') + ask({ q: 'Welche Ware ist am teuersten?', opts: rng.shuffle([most, ...others].map((x) => x.de)), right: most.de, id: 'p1', optW: 170, h: 84 });
  }
  html += S.part(lv === 1 ? 3 : 2, 'Rechne und kreuze an.') + `<div style="display:flex;flex-direction:column;gap:${lv === 3 ? 6 : 8}px">${askHtml}</div>`;
  if (yn.length) html += S.part(3, 'Reicht das Geld? Kreuze an.') + S.tfRows({ rows: yn, labels: ['ja', 'nein'], rowH: lv === 3 ? 56 : 50, gap: 6, id: 'j' });
  if (lv === 3) html += S.part(4, 'Du hast 10 €. Was kaufst du? Schreibe und rechne.') + writeLines(1);
  const parts = [
    { label: 'Lösung', text: (most ? `Am teuersten ist: ${most.de}. ` : '') + keyLine(qs.map((x) => [x.q, euro(x.r)])) + (yn.length ? ' Reicht das Geld: ' + keyLine(yn.map(([s, r]) => [s, r ? 'ja' : 'nein'])) : '') },
    { label: 'Das Wissen', text: 'Auf dem Wochenmarkt verkaufen Bauern und Händler Obst, Gemüse, Eier, Käse, Brot und Blumen aus der Gegend. Die Preise stehen auf einem Schild am Stand. Wer mit einem größeren Schein oder einer größeren Münze bezahlt, bekommt Wechselgeld zurück.' },
    { label: 'So geht es', text: 'Spielen Sie Markt mit Spielgeld: ein Kind verkauft, eines kauft ein, eines prüft das Wechselgeld. Rechnen Sie das Zurückgeben als Ergänzen: „Was fehlt von 3 € bis 5 €?“' },
  ];
  if (lv === 3) parts.push({ label: OWN, text: 'Der Einkauf hat keine falsche Antwort, solange die Rechnung stimmt und höchstens 10 € ausgegeben werden. Gut ist, wenn das Kind die Preise zusammenzählt und aufschreibt, was übrig bleibt.' });
  parts.push({ label: 'Sicherheit', text: 'Bei einem Marktbesuch: ein Erwachsener für je fünf Kinder, ein fester Treffpunkt, nichts probieren, was ein Kind nicht verträgt (Allergien vorher abfragen).' });
  return { html, meta: { markt: items.map((x) => x.id + x.p) }, extraPages: teacher('Einkaufen auf dem Wochenmarkt', parts) };
};

/* ================================================================ G2-906 Unser Klassenflohmarkt */
const tag = (x, price, w, h, fs) => K.card(`${S.fig(x.f, fs)}${S.word(x.de)}<span data-dk-box style="border:2px dashed #146B5E;border-radius:8px;padding:0 10px;font-family:'Nunito',sans-serif;font-weight:800;font-size:17px;line-height:24px;color:#146B5E">${euro(price)}</span>`,
  w, h, `data-su2-price="${esc(x.de)}|${price}"`, 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6px 4px 8px;');
MODES.floh = (lv, rng) => {
  const names = rng.shuffle(D.NAMEN.slice());
  let html = '', keyParts = [], own = '';
  if (lv < 3) {
    let items;
    for (let t = 0; t < 400; t++) { items = priced(rng, D.FLOH, 6, 1, 5); const ps = items.map((x) => x.p); const mn = Math.min(...ps); if (ps.filter((p) => p === mn).length === 1 && (lv === 2 || (ps.filter((p) => p <= 3).length >= 2 && ps.filter((p) => p > 3).length >= 2))) break; }
    const cw = Math.floor((W - 24) / 3);
    html = S.part(1, 'Unser Klassenflohmarkt: Lies die Preisschilder.') + `<div style="display:flex;flex-wrap:wrap;gap:10px 12px;width:${W}px">${items.map((x) => tag(x, x.p, cw, lv === 1 ? 130 : 120, lv === 1 ? 62 : 56)).join('')}</div>`;
    if (lv === 1) {
      const mn = items.reduce((a, b) => (b.p < a.p ? b : a));
      const others = rng.shuffle(items.filter((x) => x !== mn)).slice(0, 2);
      const q1 = ask({ q: 'Was kostet am wenigsten?', opts: rng.shuffle([mn, ...others].map((x) => x.de)), right: mn.de, id: 'q1', optW: 150, h: 74 });
      const ws = items.map((x) => ({ de: x.de, right: x.p <= 3 }));
      html += S.part(2, 'Kreuze an.') + q1 + S.part(3, 'Mia hat 3 €. Was davon kann sie bezahlen? Kreuze alles an.') + wordMulti({ items: ws, id: 'm', cols: 3 }) +
        S.part(4, 'Male ein Preisschild für ein Spielzeug von dir.') + draw(W, 96, 'Mein Preisschild');
      keyParts = [`Am wenigsten kostet: ${mn.de}.`, 'Mit 3 € kann Mia jede dieser Sachen bezahlen: ' + ws.filter((x) => x.right).map((x) => x.de).join(', ') + '.'];
      own = 'Das Preisschild hat keine falsche Antwort. Gut ist ein Schild mit dem Namen des Spielzeugs und einem Preis in Euro, den ein Kind auf einem Flohmarkt bezahlen würde (etwa 1 bis 5 €).';
    } else {
      const s3 = rng.shuffle(items.slice()).slice(0, 3), sum = s3.reduce((a, b) => a + b.p, 0);
      const a = rng.pick(items.filter((x) => x.p < 5));
      let tri = null; for (let t = 0; t < 200 && !tri; t++) { const c = rng.shuffle(items.slice()).slice(0, 3); const mx = Math.max(...c.map((x) => x.p)); if (c.filter((x) => x.p === mx).length === 1) tri = c; }
      if (!tri) throw new Error('G2-906: no three things with one dearest');
      const more = tri.reduce((x, y) => (y.p > x.p ? y : x));
      const qs = [
        { q: `Wir verkaufen ${s3[0].akk}, ${s3[1].akk} und ${s3[2].akk}. Wie viel Geld kommt in die Kasse?`, opts: numOpts(rng, sum, euro), r: euro(sum) },
        { q: `${names[0]} kauft ${a.akk} und bezahlt mit einem 5-€-Schein. Wie viel bekommt ${D.ER[names[0]].toLowerCase()} zurück?`, opts: numOpts(rng, 5 - a.p, euro), r: euro(5 - a.p) },
        { q: `Was ist am teuersten: ${tri[0].nom}, ${tri[1].nom} oder ${tri[2].nom}?`, opts: rng.shuffle(tri.map((x) => x.de)), r: more.de, w: 150 },
      ];
      html += S.part(2, 'Rechne und kreuze an.') + `<div style="display:flex;flex-direction:column;gap:8px">${qs.map((x, i) => ask({ q: x.q, opts: x.opts, right: x.r, id: 'q' + (i + 1), optW: x.w || 130, h: 80 })).join('')}</div>` +
        S.part(3, 'Was würdest du verkaufen? Für wie viel? Schreibe.') + writeLines(1);
      keyParts = [keyLine(qs.map((x) => [x.q, x.r]))];
      own = 'Der Satz hat keine falsche Antwort. Es zählt ein Spielzeug, das das Kind wirklich hergeben würde, mit einem Preis in Euro.';
    }
  } else {
    let sales; for (let t = 0; t < 400; t++) { sales = rng.shuffle(D.FLOH.slice()).slice(0, 4).map((x) => { const p = rng.int(1, 8); return { ...x, p, mit: p <= 4 ? rng.pick([5, 10]) : 10 }; }); if (new Set(sales.map((x) => x.mit - x.p)).size >= 3 && sales.filter((x) => x.p === Math.max(...sales.map((y) => y.p))).length === 1) break; }
    const head = K.card(['verkauft', 'Preis', 'bezahlt mit', 'zurück'].map((h, i) => `<div style="width:${[230, 120, 140, 130][i]}px;text-align:center" class="s1-colhead" data-dk-box>${h}</div>`).join(''), W, 38, '', 'display:flex;align-items:center;padding:0 12px;', 'l2-card l2-cream');
    const rows = sales.map((x, i) => K.card(`<div style="width:230px;display:flex;align-items:center;gap:10px">${S.fig(x.f, 48)}${S.word(x.de)}</div><div style="width:120px;text-align:center">${S.word(euro(x.p))}</div><div style="width:140px;text-align:center">${S.word(euro(x.mit))}</div><div style="width:130px;display:flex;justify-content:center;align-items:center;gap:4px">${writeBox('z' + (i + 1), String(x.mit - x.p), 52, 38, `data-su2-change="${x.p}|${x.mit}"`)}${S.word('€')}</div>`,
      W, 62, `data-su2-price="${esc(x.de)}|${x.p}"`, 'display:flex;align-items:center;padding:0 12px;')).join('');
    const sum = sales.reduce((a, b) => a + b.p, 0);
    const best = sales.reduce((a, b) => (b.p > a.p ? b : a));
    const uniqueBest = sales.filter((x) => x.p === best.p).length === 1;
    html = S.part(1, 'Unsere Verkaufsliste: Wie viel Geld gibst du zurück? Schreibe die Zahlen.') + `<div style="display:flex;flex-direction:column;gap:6px">${head}${rows}</div>` +
      S.part(2, 'Wie viel Geld haben wir für die vier Sachen bekommen? Schreibe die richtige Zahl.') + `<div style="display:flex;align-items:center;gap:8px">${writeBox('s1', String(sum), 64, 40, 'data-su2-sum="1"')}${S.word('€')}</div>`;
    if (uniqueBest) html += S.part(3, 'Kreuze an.') + ask({ q: 'Welche Sache hat am meisten Geld gebracht?', opts: rng.shuffle(sales.map((x) => x.de)), right: best.de, id: 'q1', optW: 140, h: 76 });
    html += S.part(uniqueBest ? 4 : 3, 'Wofür soll die Klasse das Geld ausgeben? Schreibe einen Vorschlag.') + writeLines(2);
    keyParts = ['Zurück: ' + sales.map((x) => `${x.de} ${euro(x.mit - x.p)}`).join(', ') + '.', `Zusammen: ${euro(sum)}.` + (uniqueBest ? ` Am meisten Geld brachte: ${best.de}.` : '')];
    own = 'Der Vorschlag hat keine falsche Antwort. Es zählt ein Wunsch für die ganze Klasse (ein Ball für die Pause, ein Buch für die Leseecke, ein Ausflug) und ein Grund dafür.';
  }
  const parts = [
    { label: 'Lösung', text: keyParts.join(' ') },
    { label: 'Das Wissen', text: 'Auf einem Flohmarkt verkauft man gebrauchte Sachen, die man nicht mehr braucht; ein anderer freut sich darüber. So wird nichts weggeworfen. Ein Preisschild zeigt, was eine Sache kostet. Wer mit mehr Geld bezahlt, bekommt das Wechselgeld zurück.' },
    { label: 'So geht es', text: 'Planen Sie einen echten Klassenflohmarkt: Die Kinder bringen mit Erlaubnis der Eltern Spielzeug und Bücher mit, schreiben Preisschilder und führen eine Verkaufsliste. Üben Sie vorher mit Spielgeld.' },
    { label: OWN, text: own },
    { label: 'Sicherheit', text: 'Nur Sachen verkaufen, die die Eltern erlaubt haben. Echtes Geld bleibt in einer Kasse bei einem Erwachsenen.' },
  ];
  return { html, meta: { floh: lv }, extraPages: teacher('Unser Klassenflohmarkt', parts) };
};

/* ================================================================ G2-907 Die Sage vom Rattenfänger von Hameln */
const story = () => K.card(`${S.word('Der Rattenfänger von Hameln')}${S.sent(D.SAGE.join(' '), W - 32)}`, W, 160, 'data-su2-story="1"', 'display:flex;flex-direction:column;gap:6px;padding:10px 16px;', 'l2-card l2-cream');
MODES.sage = (lv, rng) => {
  let html = '', keys = [], extra = '', own = '';
  if (lv === 1) {
    const perm = S.mix(rng, D.SAGE.length);
    html = S.part(1, 'Hör gut zu. In welcher Reihenfolge passiert es? Nummeriere.') + orderText({ steps: D.SAGE, perm, id: 'n', rowH: 54, gap: 6 });
    const tf = tfPick(rng, D.SAGE_TF1, 2);
    html += S.part(2, 'Richtig oder falsch? Kreuze an.') + S.tfRows({ rows: tf, rowH: 50, gap: 6, id: 's' }) + S.part(3, 'Male den Rattenfänger mit seiner Flöte.') + draw(W, 128, 'Der Rattenfänger');
    keys = []; extra = 'Die Reihenfolge: ' + D.SAGE.map((s, i) => `${i + 1}. ${s}`).join(' ') + ' Richtig oder falsch: ' + keyLine(tfKeys(tf));
    own = 'Das Bild hat keine falsche Antwort. Gut ist ein Mann mit Flöte, dem Ratten oder Kinder folgen.';
  } else if (lv === 2) {
    const sorts = balanced(rng, D.SAGE_SORT, 5, (x) => x[1], 2);
    html = story() + S.part(1, 'Kann das so gewesen sein, oder ist es erfunden? Kreuze an.') + S.sortTable({ cols: D.SAGE_COLS, rows: sorts.map(([t, k]) => ({ text: t, key: k })), colW: 128, rowH: 48, gap: 6, headH: 50 });
    const opts = rng.shuffle([D.HAMELN_WO.right, ...D.HAMELN_WO.wrong]);
    html += S.part(2, 'Kreuze an.') + ask({ q: D.HAMELN_WO.q, opts, right: D.HAMELN_WO.right, id: 'q1', optW: 310 });
    keys = sorts.map(([t, k]) => [t, D.SAGE_COLS[k]]); extra = ` ${D.HAMELN_WO.q} ${D.HAMELN_WO.right}.`;
  } else {
    const tf = tfPick(rng, D.SAGE_TF, 4);
    const opts = rng.shuffle([D.SAGE_WAS.right, ...D.SAGE_WAS.wrong]);
    html = story() + S.part(1, 'Richtig oder falsch? Kreuze an.') + S.tfRows({ rows: tf, rowH: 46, gap: 6, id: 's' }) +
      S.part(2, 'Kreuze an.') + ask({ q: D.SAGE_WAS.q, opts, right: D.SAGE_WAS.right, id: 'q1', optW: W - 40, h: 128 }) +
      S.part(3, 'Welche Sage gibt es bei dir in der Nähe? Frag zu Hause und schreibe ihren Namen auf.') + writeLines(1);
    keys = tfKeys(tf); extra = ` ${D.SAGE_WAS.q} ${D.SAGE_WAS.right}.`;
    own = 'Der Name hat keine falsche Antwort. Es zählt eine Sage aus der Gegend oder aus Deutschland, zum Beispiel: die Loreley, Rübezahl, die Heinzelmännchen von Köln, Kaiser Barbarossa im Kyffhäuser, der Mäuseturm von Bingen, Klaus Störtebeker.';
  }
  const parts = [
    { label: 'Lösung', text: (keys.length ? keyLine(keys) : '') + extra },
    { label: 'Das Wissen', text: 'Eine Sage ist eine alte Geschichte, die lange nur erzählt und dann aufgeschrieben wurde. Anders als ein Märchen spielt sie an einem Ort, den es wirklich gibt, und hat oft einen wahren Kern; vieles darin ist aber erfunden. Die Stadt Hameln liegt an der Weser in Niedersachsen. Was im Jahr 1284 wirklich geschah, weiß niemand genau; vielleicht zogen junge Leute aus Hameln fort, um anderswo zu siedeln.' },
    { label: 'So geht es', text: 'Lesen Sie die Sage vor' + (lv === 1 ? ', bevor die Kinder die Sätze ordnen' : '') + '. Sprechen Sie darüber, was davon passiert sein kann und was erfunden ist. Zeigen Sie Hameln auf einer Deutschlandkarte; in Hameln wird die Sage noch heute im Sommer auf der Straße vorgespielt.' },
  ];
  if (own) parts.push({ label: OWN, text: own });
  parts.push({ label: 'Sicherheit', text: 'Ein Gespräch über die verschwundenen Kinder bleibt beim Erzählten: Es ist eine alte Sage. Fragt ein Kind ängstlich nach, sagen Sie, dass die Kinder in der Geschichte in einem anderen Land weitergelebt haben sollen.' });
  return { html, meta: { sage: lv }, extraPages: teacher('Die Sage vom Rattenfänger', parts) };
};

/* ================================================================ G2-908 Feiertage in Deutschland */
MODES.feier = (lv, rng) => {
  const fests = lv === 1 ? D.FEST.filter((f) => D.FEST1.includes(f.id)) : D.FEST;
  let html = '', extra = '', own = '';
  const steps = fests.map((f) => (lv === 1 ? f.de : `${f.de} (${f.wann})`));
  const perm = S.mix(rng, fests.length);
  const order = S.part(lv === 1 ? 2 : 1, 'Was kommt zuerst im Jahr? Nummeriere.') + orderText({ steps, perm, id: 'n', rowH: lv === 1 ? 50 : 46, gap: 6, attr: (si) => fests[si].id });
  const orderKey = 'Die Reihenfolge im Jahr: ' + fests.map((f, i) => `${i + 1}. ${f.de}`).join(', ') + '.';
  if (lv === 1) {
    const sh = rng.shuffle(fests.slice()), pm = crossPerm(rng, sh.length);
    const rights = pm.map((i) => ({ text: sh[i].wann, key: sh[i].wann }));
    html = S.part(1, 'Wann ist der Feiertag? Verbinde.') + S.matchBoard({ lefts: sh.map((f) => ({ text: f.de })), rights, key: sh.map((_, i) => pm.indexOf(i)), cardW: 330, rightW: 230, cardH: 60, gap: 9, id: 'v' }) + order +
      S.part(3, 'Male, wie du einen Feiertag feierst.') + draw(W, 110, 'Mein Feiertag');
    extra = 'Wann: ' + keyLine(sh.map((f) => [f.de, f.wann])) + ' ' + orderKey;
    own = 'Das Bild hat keine falsche Antwort. Gut ist, wenn das Kind sagen kann, welcher Feiertag es ist und was die Familie an dem Tag tut. Jeder Feiertag zählt, auch einer, den nicht alle Kinder feiern.';
  } else {
    const n = lv === 2 ? 4 : 3;
    const sh = rng.shuffle(fests.slice()).slice(0, n), pm = crossPerm(rng, n);
    const rights = pm.map((i) => ({ text: sh[i].warum, long: true, key: sh[i].warum }));
    html = order + S.part(2, 'Warum feiern wir? Verbinde.') + S.matchBoard({ lefts: sh.map((f) => ({ text: f.de })), rights, key: sh.map((_, i) => pm.indexOf(i)), cardW: 282, rightW: 366, cardH: lv === 2 ? 60 : 58, gap: 8, id: 'v' });
    if (lv === 3) html += S.part(3, 'Gibt es in deinem Bundesland noch einen Feiertag? Frag nach und schreibe ihn auf.') + writeLines(1);
    extra = orderKey + ' Warum: ' + keyLine(sh.map((f) => [f.de, f.warum]));
    if (lv === 3) own = 'Jede Antwort zählt, wenn das Kind nachgefragt hat. Die Feiertage der Länder: ' + D.LAENDER_FEIERTAGE + ' Gibt es im eigenen Land keinen weiteren, ist „keiner“ richtig.';
  }
  const parts = [
    { label: 'Lösung', text: extra },
    { label: 'Das Wissen', text: 'An Feiertagen haben die meisten Menschen frei, Schulen und viele Geschäfte sind zu. In ganz Deutschland frei sind: Neujahr, Karfreitag, Ostermontag, Tag der Arbeit, Christi Himmelfahrt, Pfingstmontag, Tag der Deutschen Einheit, 1. und 2. Weihnachtstag (Ostersonntag und Pfingstsonntag sind ohnehin Sonntage). Ostern liegt immer im März oder April, Pfingsten sieben Wochen später, also immer nach dem 1. Mai. Manche Feiertage gibt es nur in einigen Bundesländern.' },
    { label: 'So geht es', text: 'Hängen Sie einen Jahreskalender auf und tragen Sie die Feiertage mit den Kindern ein. Die christlichen Feste werden als Brauch erklärt: was viele Familien in Deutschland an dem Tag tun. Kinder anderer Religionen erzählen von ihren eigenen Festen.' },
  ];
  if (own) parts.push({ label: OWN, text: own });
  parts.push({ label: 'Sicherheit', text: 'Zu Silvester und Neujahr: Feuerwerk ist nur etwas für Erwachsene. Kinder halten Abstand und heben keine Böller auf, auch keine, die nicht losgegangen sind.' });
  return { html, meta: { feier: fests.map((f) => f.id) }, extraPages: teacher('Feiertage in Deutschland', parts) };
};

/* ================================================================ G2-909 Zwei Flöße im Test */
const tallyBox = (n) => `<div data-dk-box data-su2-tally="${n}" style="line-height:0;flex-shrink:0">${tally({ n, strokeH: 36, gap: 9, groupGap: 18 }, null).svg.replace(/aria-label="[^"]*"/, 'aria-label="Striche"')}</div>`;
MODES.floss = (lv, rng) => {
  const nr = lv === 3 ? 3 : 2;
  const [lo, hi] = lv === 1 ? [3, 10] : [8, 20];
  let counts; for (let t = 0; t < 400; t++) { counts = Array.from({ length: nr }, () => rng.int(lo, hi)); if (new Set(counts).size === nr && (lv !== 2 || Math.abs(counts[0] - counts[1]) <= 9)) break; }
  const rafts = D.FLOSS.slice(0, nr);
  const rows = rafts.map((r, i) => K.card(`<div style="width:190px">${S.word(r.de)}</div><div style="flex:1;display:flex;align-items:center">${tallyBox(counts[i])}</div>` +
    (lv === 1 ? '' : `<div style="display:flex;align-items:center;gap:6px">${writeBox('w' + (i + 1), String(counts[i]), 58, 40, `data-su2-count="${counts[i]}"`)}${S.word('Münzen', 'font-size:16px')}</div>`), W, lv === 1 ? 70 : 80, '', 'display:flex;align-items:center;gap:10px;padding:0 14px;')).join('');
  let html = S.part(1, lv === 1 ? 'Wir legen 1-Cent-Münzen auf die Flöße, bis sie sinken. Für jede Münze ein Strich.' : 'Die Flöße tragen 1-Cent-Münzen, bis sie sinken. Zähle die Striche und schreibe.') + `<div style="display:flex;flex-direction:column;gap:8px">${rows}</div>`;
  const qs = [];
  const names = rafts.map((r) => r.short);
  const maxI = counts.indexOf(Math.max(...counts)), minI = counts.indexOf(Math.min(...counts));
  if (lv === 1) {
    rafts.forEach((r, i) => qs.push({ q: `Wie viele Münzen hat ${r.akk} getragen?`, opts: numOpts(rng, counts[i], String), r: String(counts[i]) }));
    qs.push({ q: 'Welches Floß hat mehr Münzen getragen?', opts: rng.shuffle(names.slice()), r: names[maxI] });
  } else if (lv === 2) {
    qs.push({ q: 'Welches Floß hat mehr Münzen getragen?', opts: rng.shuffle(names.slice()), r: names[maxI] });
    const d = Math.abs(counts[0] - counts[1]);
    qs.push({ q: 'Wie viele Münzen mehr hat es getragen?', opts: numOpts(rng, d, String), r: String(d) });
  } else {
    qs.push({ q: 'Welches Floß hat am meisten Münzen getragen?', opts: rng.shuffle(names.slice()), r: names[maxI] });
    qs.push({ q: 'Welches Floß hat am wenigsten Münzen getragen?', opts: rng.shuffle(names.slice()), r: names[minI] });
  }
  html += S.part(2, 'Kreuze an.') + `<div style="display:flex;flex-direction:column;gap:8px">${qs.map((x, i) => ask({ q: x.q, opts: x.opts, right: x.r, id: 'q' + (i + 1), optW: 130, h: 76 })).join('')}</div>`;
  let tf = [];
  if (lv > 1) { tf = tfPick(rng, D.FLOSS_TF, lv === 2 ? 3 : 1); html += S.part(3, 'Ein fairer Test: richtig oder falsch? Kreuze an.') + S.tfRows({ rows: tf, rowH: 52, gap: 6, id: 's' }); }
  if (lv === 1) html += S.part(3, 'Male dein eigenes Floß.') + draw(W, 120, 'Mein Floß');
  if (lv === 3) html += S.part(4, `Was würdest du an ${rafts[minI].dat} ändern, damit es mehr trägt? Schreibe.`) + writeLines(1);
  const parts = [
    { label: 'Lösung', text: (lv > 1 ? 'Die Striche: ' + rafts.map((r, i) => `${r.de} ${counts[i]}`).join(', ') + '. ' : '') + keyLine(qs.map((x) => [x.q, x.r])) + (tf.length ? ' Richtig oder falsch: ' + keyLine(tfKeys(tf)) : '') },
    { label: 'Das Wissen', text: 'Ein Floß schwimmt, weil es leicht ist und viel Wasser zur Seite drückt. Je breiter und flacher es ist, desto mehr kann es tragen, bevor es sinkt. Ein fairer Test ändert nur eine Sache: alle Flöße bekommen dieselben Münzen, im selben Wasser, eine Münze nach der anderen.' },
    { label: 'So geht es', text: 'Lassen Sie Gruppen aus Eisstielen, Korken, Strohhalmen oder Alufolie ein Floß bauen. In einer flachen Wanne legt ein Kind die Münzen einzeln auf, ein anderes macht für jede Münze einen Strich. Die Münze, bei der das Floß sinkt, zählt nicht mit.' },
  ];
  if (lv === 1) parts.push({ label: OWN, text: 'Das Bild hat keine falsche Antwort. Gut ist ein Floß, bei dem man sieht, woraus es gebaut ist.' });
  if (lv === 3) parts.push({ label: OWN, text: 'Der Satz hat keine falsche Antwort. Gute Antworten nennen eine Änderung, die mehr tragen lässt: das Floß breiter machen, mehr Korken oder Stiele nehmen, die Münzen in der Mitte verteilen, die Ritzen dicht machen.' });
  parts.push({ label: 'Sicherheit', text: 'Münzen kommen nie in den Mund. Wasser nur in flachen Wannen auf dem Tisch, verschüttetes Wasser sofort aufwischen. Scheren und Klebeband nur am Platz benutzen.' });
  return { html, meta: { floss: counts }, extraPages: teacher('Zwei Flöße im Test', parts) };
};

/* ================================================================ the factory */
function makeSuDe2cType({ id, slug, mode, exerciseType, i18n }) {
  if (!MODES[mode]) throw new Error('su-de-2c: unknown mode ' + mode);
  return {
    id, slug, gradeBand: 'G2', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    sbMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Klasse-2 Sachunterricht lesson)`);
      const level = Number(lv) || 2;
      S.startPage(ctx.seedVariant || ctx.variant || 1);
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: `<style>${DK.CSS}${S.CSS}[data-dk^="c3-s1-c2-"]>*{flex-shrink:0}</style><div class="dk-root" data-ws-content data-dk="c3-s1-c2-${mode}" data-c3-level="${level}" style="justify-content:flex-start;gap:10px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        ...(out.extraPages ? { extraPages: out.extraPages } : {}),
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(S.K.c3VerifyInPage), await page.evaluate(S.s1VerifyInPage));
    },
  };
}

module.exports = { makeSuDe2cType, MODES, cup };
