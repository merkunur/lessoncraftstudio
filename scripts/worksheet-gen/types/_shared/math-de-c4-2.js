/**
 * math-de-c4-2.js — the Klasse-2 modes of Batch DE-MATH-C4 (see math-de-c4.js):
 *   G2-938 wuerfelquader · G2-939 spannen · G2-940 diagrammwoerter · G2-941 taschengeld · G2-942 ueberschlag ·
 *   G2-943 kombinieren · G2-944 kombisystem
 * Klasse 2: Zahlen bis 100, no weights, no Geodreieck. Every computed key is stamped (data-mc-calc).
 */
'use strict';
const KIT = require('./math-de-c2-kit.js');
const A = require('./math-de-c2-art.js');
const B = require('./math-de-c4-art.js');
const { multi, spread } = require('./math-de-c4-k1.js');

const { K, W, esc, part, t, eq, ln, ans, pick, write, draw, fig, card, cardAuto, positions, numOpts, table, teacher, note, sent } = KIT;
const MODES = {};
const put = (right, wrongs, pos) => { const o = wrongs.slice(0, 2); o.splice(pos, 0, right); return o; };
const tf = (s, truth, w, calc) => `<div style="display:flex;align-items:center;gap:12px;width:100%">${sent(s, Math.min(w, 360))}<div style="flex:1"></div>${pick(['stimmt', 'stimmt nicht'], truth ? 0 : 1, { calc })}</div>`;
const half = (n, gap = 12) => Math.floor((W - (n - 1) * gap) / n);
const KIDS = ['Mia', 'Ben', 'Lea', 'Tom', 'Emma', 'Paul', 'Ella', 'Finn'];
/** truths of the statement items (the gate keeps its own copy) */
const TRUTH = {
  'Ein Würfel hat 6 Flächen.': 1, 'Ein Quader hat 8 Ecken.': 1, 'Würfel und Quader haben gleich viele Kanten.': 1, 'Alle Flächen eines Würfels sind gleich große Quadrate.': 1,
  'Jeder Würfel ist ein besonderer Quader.': 1, 'Beim Quader sind gegenüberliegende Flächen immer gleich groß.': 1,
  'Ein Quader hat 10 Kanten.': 0, 'Jeder Quader ist ein Würfel.': 0, 'Ein Würfel hat 8 Flächen.': 0, 'Alle Flächen eines Quaders sind immer Quadrate.': 0,
  'Ein Würfel hat mehr Ecken als ein Quader.': 0, 'Ein Quader hat 6 Ecken.': 0,
};

/* ================================================================ G2-938 Würfel und Quader */
MODES.wuerfelquader = (lv, rng) => {
  let html = '';
  html += part('Ist der Körper ein Würfel? Zähle die Würfelchen an den Kanten. Kreise ein.');
  const nB = lv === 3 ? 3 : 4, cubeAt = new Set(rng.shuffle(Array.from({ length: nB }, (_, i) => i)).slice(0, rng.int(1, nB - 1)));
  const boxes = []; const seen = new Set(), cubeN = rng.shuffle([2, 3, 4]);   // every cube a different size: never the same body twice on a page
  for (let i = 0; i < nB; i++) {
    let d;
    for (let g = 0; g < 400; g++) {
      if (cubeAt.has(i)) { const n = cubeN[boxes.filter((x) => x[0] === x[1] && x[1] === x[2]).length % 3]; d = [n, n, n]; }
      else if (lv === 1) { d = [rng.int(1, 4), rng.int(1, 3), rng.int(1, 4)]; if (new Set(d).size < 3) continue; }
      else { const n = rng.int(2, 3), m = n + rng.pick([-1, 1, 2]); if (m < 1 || m > 4) continue; d = rng.pick([[n, n, m], [n, m, n], [m, n, n]]); }
      if (!seen.has(d.join())) break;
    }
    seen.add(d.join()); boxes.push(d);
  }
  html += `<div style="display:flex;gap:10px;width:${W}px">${boxes.map((d) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(nB, 10)}px;height:172px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 4px">${fig(B.isoBox(d[0], d[1], d[2], Math.min(19, Math.floor(84 / (d[2] + d[1] / 2)))))}${pick(['ein Würfel', 'kein Würfel'], d[0] === d[1] && d[1] === d[2] ? 0 : 1, { gap: 6, calc: `cube:${d.join(',')}` })}</div>`).join('')}</div>`;
  if (lv <= 2) {
  html += part('Zähle Ecken, Kanten und Flächen. Schreibe die Zahlen.');
  const rowK = (name, kind, d) => [`<div style="display:flex;align-items:center;gap:10px;padding:0 10px">${fig(B.isoBox(d[0], d[1], d[2], 14))}${t(name, 16)}</div>`, ...[0, 1, 2].map((j) => `<div style="display:flex;justify-content:center">${ans([8, 12, 6][j], { calc: `ekf:${kind}:${j}` })}</div>`)];
  const cd = rng.pick([[2, 2, 2], [3, 3, 3]]), qd = rng.pick([[4, 2, 2], [3, 1, 2], [4, 2, 1], [2, 3, 3]]);
  html += table([['', 'Ecken', 'Kanten', 'Flächen'], ...rng.shuffle([rowK('Würfel', 'wuerfel', cd), rowK('Quader', 'quader', qd)])], { colW: [230, 140, 140, 140], rowH: 58 });
  }
  html += part('Stimmt das? Kreise ein.');
  const nT = lv === 1 ? 3 : 4, keys = Object.keys(TRUTH);
  let st; do { st = rng.shuffle(keys).slice(0, nT); } while (new Set(st.map((s) => TRUTH[s])).size < 2);
  html += cardAuto(st.map((s) => tf(s, TRUTH[s], 470, `truth:${s}`)).join(''), 'gap:10px');
  if (lv === 3) {
    html += part('Wie viele Flächen des Körpers sind Quadrate? Schreibe die Zahl.');
    const sq = [[2, 2, 2], [2, 2, 4], [3, 1, 3], [4, 2, 2], [2, 3, 4], [3, 3, 1], [1, 2, 3]];
    let ds; do { ds = rng.shuffle(sq).slice(0, 3); } while (new Set(ds.map(([a, b, c]) => (a === b && b === c ? 6 : 2 * (a === c) + 2 * (a === b) + 2 * (b === c)))).size < 2);
    html += `<div style="display:flex;gap:10px;width:${W}px">${ds.map((d) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(3, 10)}px;height:150px;display:flex;align-items:center;justify-content:space-around;padding:6px">${fig(B.isoBox(d[0], d[1], d[2], Math.min(20, Math.floor(96 / (d[2] + d[1] / 2)))))}${ans(d[0] === d[1] && d[1] === d[2] ? 6 : 2 * (d[0] === d[2]) + 2 * (d[0] === d[1]) + 2 * (d[1] === d[2]), { calc: `sq:${d.join(',')}` })}</div>`).join('')}</div>`;
  }
  const ex = teacher('Würfel und Quader: Was ist gleich, was ist anders?', 'Würfel und Quader haben beide 8 Ecken, 12 Kanten und 6 Flächen. Beim Würfel sind alle Kanten gleich lang und alle Flächen gleich große Quadrate; darum ist jeder Würfel ein besonderer Quader, aber nicht jeder Quader ein Würfel.',
    'Bauen Sie Würfel und Quader aus Steckwürfeln und lassen Sie die Kinder die Würfelchen an den drei Kanten zählen: gleich viele überall heißt Würfel.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-939 Spanne, Fuß, Lineal */
const VORNACH = {
  'Die Hand habe ich immer dabei.': 'Vorteil', 'Ich kann sofort ohne Lineal messen.': 'Vorteil', 'Für ungefähre Längen reicht die Spanne.': 'Vorteil',
  'Jede Hand ist anders groß.': 'Nachteil', 'Zwei Kinder bekommen verschiedene Zahlen.': 'Nachteil', 'Ganz genau messen kann ich so nicht.': 'Nachteil',
};
/** the reasons for task 2: the first is right; the names in the wrong ones are the two children of the task */
const REASON = (k1, k2) => ['Ein Zentimeter ist bei jedem Lineal gleich lang.', 'Mit dem Lineal misst man immer schneller als mit der Hand.', 'Das Lineal ist aus Holz und hat bunte Zahlen.', `${k1} hat schneller gemessen.`, `${k2} hat zweimal gemessen.`];
/** two sentences that say the same thing never stand on one page */
const SAMEIDEA = [['Jede Hand ist anders groß.', 'Zwei Kinder bekommen verschiedene Zahlen.']];
MODES.spannen = (lv, rng, ctx = {}) => {
  let html = '';
  const seed = Number(ctx.seedVariant || ctx.variant || 1);
  html += part('Zwei Kinder messen dasselbe. Wer hat die größere Hand (den größeren Fuß)? Kreuze an.');
  // [thing, unit (accusative), unit (dative), body part, range]
  // children's hands (spans 13-15 cm) and feet differ by at most about a third: the two counts stay within 1.3 of each other
  const THINGS = lv === 1 ? [['den Tisch', 'Spannen', 'Spannen', 'Hand', [7, 12]], ['die Tafel', 'Spannen', 'Spannen', 'Hand', [11, 17]], ['die Bank', 'Spannen', 'Spannen', 'Hand', [9, 15]]]
    : [['den Tisch', 'Spannen', 'Spannen', 'Hand', [7, 12]], ['das Klassenzimmer', 'Füße', 'Füßen', 'Fuß', [30, 45]], ['die Bank', 'Spannen', 'Spannen', 'Hand', [9, 15]]];
  const n = lv === 3 ? 2 : 3, pos = positions(rng, n, 2), things = rng.shuffle(THINGS).slice(0, n);
  for (let i = 0; i < n; i++) {
    const [a, b] = rng.shuffle(KIDS.slice()).slice(0, 2), [th, unit, unitD, part1, [lo, hi]] = things[i];
    let x, y; do { x = rng.int(lo, hi); y = rng.int(lo, hi); } while (Math.abs(x - y) < 2 || Math.max(x, y) / Math.min(x, y) > 1.3);
    const fewer = x < y ? a : b, o = pos[i] ? [b, a] : [a, b];
    html += card(`${sent(`${a} misst ${th} mit ${x} ${unitD}, ${b} braucht ${y} ${unit}. Wer hat ${part1 === 'Fuß' ? 'den größeren Fuß' : 'die größere Hand'}?`, 400)}<div style="flex:1"></div>${pick(o, o.indexOf(fewer), { calc: `bigger:${a},${x}:${b},${y}` })}`, 70, 'padding:0 12px');
  }
  {   // two named children, one bench: their spans differ (hands of 13-15 cm), the ruler gives both the same centimetres
    const [k1, k2] = rng.shuffle(KIDS.slice()).slice(0, 2), L = rng.pick([80, 90, 100]);
    let s1, s2; do { s1 = rng.int(13, 15); s2 = rng.int(13, 15); } while (Math.round(L / s1) === Math.round(L / s2));
    html += part('Warum bekommen beide mit dem Lineal dieselbe Zahl? Kreuze an.');
    const story = sent(`${k1} misst den Schrank mit ${Math.round(L / s1)} Spannen, ${k2} mit ${Math.round(L / s2)} Spannen. Mit dem Lineal messen beide ${L} cm.`, W - 40);
    const R = REASON(k1, k2), wr = rng.shuffle(R.slice(1)).slice(0, 2), p = rng.int(0, 2), o = put(R[0], wr, p);
    html += cardAuto(story + pick(o, p, { kind: 'tick', vertical: true, gap: 8, calc: `reason:cm:${L}:${Math.round(L / s1)},${Math.round(L / s2)}` }));
  }
  if (lv <= 2) {
  html += part('Messen mit der Hand: Vorteil oder Nachteil? Kreise ein.');
  const keys = Object.keys(VORNACH); let st; do { st = rng.shuffle(keys).slice(0, lv === 1 ? 3 : 4); } while (st.filter((s) => VORNACH[s] === 'Vorteil').length !== (lv === 1 ? 1 + (seed % 2) : 2) || SAMEIDEA.some((g) => g.every((x) => st.includes(x))));   // Vorteil and Nachteil equally often (level 1: 1 or 2 of 3 by copy)
  html += cardAuto(st.map((s) => `<div style="display:flex;align-items:center;gap:12px;width:100%">${sent(s, 430)}<div style="flex:1"></div>${pick(['Vorteil', 'Nachteil'], VORNACH[s] === 'Vorteil' ? 0 : 1, { calc: `vn:${s}` })}</div>`).join(''), 'gap:10px');
  }
  if (lv === 3) {
    html += part('Wie viele Spannen sind es? Rechne.');
    const used = new Set();
    // a child's span is 13-15 cm, an adult's about 20 cm
    for (let i = 0; i < 1; i++) { let s, L; do { s = rng.pick([13, 14, 15, 20]); L = s * rng.int(4, s === 20 ? 9 : 8); } while (used.has(s + ':' + L) || L > 200); used.add(s + ':' + L); const k = s === 20 ? 'Papa' : rng.pick(KIDS);
      html += card(`${sent(`${k === 'Papa' ? 'Papas' : k + 's'} Spanne ist ${s} cm lang. Das Regal ist ${L} cm lang.`, 420)}<div style="flex:1"></div>${t('Spannen:', 16)}${ans(L / s, { calc: `${L}/${s}` })}`, 70, 'padding:0 12px'); }
    html += part('Miss selbst: erst mit deiner Spanne, dann mit dem Lineal.');
    html += `<div data-mc-open="1" style="display:flex">${table([['', 'Spannen', 'cm'], ['Buch', '', ''], ['Tisch', '', ''], ['Tür', '', '']], { colW: [200, 220, 220], rowH: 36 })}</div>`;
    note('Die eigene Messtabelle: jede ehrliche Messung zählt; die Spannen-Zahlen sind von Kind zu Kind verschieden, die Zentimeter-Zahlen fast gleich.');
  }
  const ex = teacher('Spanne, Fuß, Lineal: Warum messen wir in Zentimetern?', 'Mit Körpermaßen (Spanne, Fuß, Schritt) bekommen Kinder verschiedene Zahlen, weil Hände und Füße verschieden groß sind: Wer weniger Spannen braucht, hat die größere Hand. Ein Zentimeter ist überall gleich lang; darum vergleichen wir Längen in cm.',
    'Lassen Sie zwei Kinder mit sehr verschiedenen Händen denselben Tisch messen und die Zahlen an die Tafel schreiben. Fragen Sie: Wer hat recht? Beide! Darum brauchen wir eine Einheit, die für alle gleich ist.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-940 Tabelle und Diagramm: Fachwörter, eigene Fragen */
const FRUIT = ['Apfel', 'Banane', 'Birne', 'Kiwi', 'Traube'];
/** a table drawn as svg with four numbered marks: Kopfzeile, Zeile, Spalte, Zelle */
function markedTable(rows, marks) {
  const cw = [110, 90], rh = 30, x0 = 34, y0 = 34, w = x0 + cw[0] + cw[1] + 10, h = y0 + rows.length * rh + 8;
  let b = '';
  rows.forEach((r, i) => { const y = y0 + i * rh; let x = x0; r.forEach((c, j) => { b += `<rect x="${x}" y="${y}" width="${cw[j]}" height="${rh}" fill="${i === 0 ? '#FFF4DC' : '#FFFFFF'}" stroke="#2D2A26" stroke-width="1.8"/>` + A.txt(x + cw[j] / 2, y + rh / 2 + 1, c, 14, { weight: i === 0 ? 800 : 700 }); x += cw[j]; }); });
  const at = [];   // the mark centres, stamped so the gate measures their distance
  const M = (n, x, y) => { at.push(`${n}@${Math.round(x)},${Math.round(y)}`); return `<circle cx="${x}" cy="${y}" r="11" fill="#E8735A"/>` + A.txt(x, y + 1, String(n), 13, { fill: '#FFFFFF' }); };
  // Kopfzeile: a bracket left of the first row; Zeile: an arrow left of row k; Spalte: an arrow above column 2; Zelle: the mark inside one cell
  for (const [term, n] of Object.entries(marks)) {
    if (term === 'Kopfzeile') b += `<line x1="${x0 - 6}" y1="${y0 + 3}" x2="${x0 - 6}" y2="${y0 + rh - 3}" stroke="#E8735A" stroke-width="3"/>` + M(n, x0 - 20, y0 + rh / 2);
    if (term === 'Zeile') { const y = y0 + 2 * rh + rh / 2; b += `<line x1="${x0 - 9}" y1="${y}" x2="${x0 - 2}" y2="${y}" stroke="#E8735A" stroke-width="3"/>` + M(n, x0 - 20, y); }
    if (term === 'Spalte') { const x = x0 + cw[0] + cw[1] / 2; b += `<line x1="${x}" y1="${y0 - 8}" x2="${x}" y2="${y0 - 2}" stroke="#E8735A" stroke-width="3"/>` + M(n, x, y0 - 20); }
    if (term === 'Zelle') { const x = x0 + cw[0] + cw[1] - 14, y = y0 + (rows.length - 1) * rh + rh / 2; b += `<rect x="${x0 + cw[0] + 2}" y="${y0 + (rows.length - 1) * rh + 2}" width="${cw[1] - 4}" height="${rh - 4}" fill="none" stroke="#E8735A" stroke-width="2.6"/>` + M(n, x + 26, y); }
  }
  return A.svg(w + 30, h, b, `data-mc-art="markedtable" data-mc-marks="${Object.entries(marks).map(([k, v]) => v + '=' + k).join(',')}" data-mc-markat="${at.join(';')}"`);
}
MODES.diagrammwoerter = (lv, rng) => {
  let html = '';
  const fr = rng.shuffle(FRUIT.slice()).slice(0, 4); let vals; do { vals = fr.map(() => rng.int(2, 9)); } while (new Set(vals).size < 4);
  const terms = lv === 1 ? ['Kopfzeile', 'Zeile', 'Spalte'] : ['Kopfzeile', 'Zeile', 'Spalte', 'Zelle'];
  const nums = rng.shuffle(terms.map((_, i) => i + 1)), marks = {}; terms.forEach((x, i) => { marks[x] = nums[i]; });
  if (lv <= 2) {
  html += part('Lieblingsobst der Klasse 2b. Wie heißt der Teil der Tabelle? Kreise ein.');
  const pos = positions(rng, terms.length, 3);
  const items = terms.slice().sort((a, b) => marks[a] - marks[b]).map((x, i) => { const o = put(x, rng.shuffle(['Kopfzeile', 'Zeile', 'Spalte', 'Zelle'].filter((y) => y !== x && !(x === 'Kopfzeile' && y === 'Zeile'))), pos[i]); return ln([t(`Nummer ${marks[x]} zeigt die`, 16), pick(o, pos[i], { gap: 8, calc: `mark:${marks[x]}` })], 8); });
  html += cardAuto(`<div style="display:flex;gap:16px;align-items:center">${fig(markedTable([['Obst', 'Kinder'], ...fr.map((f, i) => [f, String(vals[i])])], marks))}<div style="display:flex;flex-direction:column;gap:10px">${items.join('')}</div></div>`);
  }
  if (lv !== 2) {
  html += part(lv === 3 ? 'Lieblingsobst der Klasse 2b. Wie heißt der Teil des Diagramms? Kreise ein.' : 'Wie heißt der Teil des Diagramms? Kreise ein.');
  const cm = rng.int(0, 1) ? { bar: 1, yaxis: 2 } : { bar: 2, yaxis: 1 };
  const chartItems = Object.entries(cm).sort((a, b) => a[1] - b[1]).map(([k, n2]) => { const right = k === 'bar' ? 'Säule' : 'Achse', p = rng.int(0, 2), o = put(right, rng.shuffle(right === 'Säule' ? ['Achse', 'Balken', 'Beschriftung'] : ['Säule', 'Balken']), p); return ln([t(`Nummer ${n2} zeigt die`, 16), pick(o, p, { gap: 8, calc: `cmark:${n2}:${k}` })], 8); });
  html += cardAuto(`<div style="display:flex;gap:16px;align-items:center">${fig(B.colChart(vals, fr, { w: 280, h: 190, step: 1, marks: cm.bar ? { bar: cm.bar, yaxis: cm.yaxis } : {} }))}<div style="display:flex;flex-direction:column;gap:10px">${chartItems.join('')}</div></div>`);
  }
  if (lv === 2) {
    html += part('Säulendiagramm oder Balkendiagramm? Kreise ein.');
    const order = rng.int(0, 1) ? ['s', 'b'] : ['b', 's'];
    html += `<div style="display:flex;gap:12px;width:${W}px">${order.map((k) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(2)}px;display:flex;flex-direction:column;align-items:center;gap:8px;padding:8px">${fig(k === 's' ? B.colChart(vals, fr, { w: 250, h: 150, step: 1 }) : B.hBarChart(vals, fr, { w: 270, h: 150, step: 1 }))}${pick(['Säulendiagramm', 'Balkendiagramm'], k === 's' ? 0 : 1, { gap: 8, calc: `kind:${k}` })}</div>`).join('')}</div>`;
  }
  if (lv !== 2) {
  html += part('Kann man die Frage mit dem Diagramm beantworten? Kreise ein. Schreibe die Antwort, wenn es geht.');
  const i1 = rng.int(0, 3); let i2; do { i2 = rng.int(0, 3); } while (i2 === i1);
  const PL = { Apfel: 'Äpfel', Banane: 'Bananen', Birne: 'Birnen', Kiwi: 'Kiwis', Traube: 'Trauben' };
  const hi2 = vals[i1] > vals[i2] ? i1 : i2, lo2 = hi2 === i1 ? i2 : i1;
  const Q = [[`Wie viele Kinder mögen am liebsten ${PL[fr[i1]]}?`, true, vals[i1], `val:${fr[i1]}`],
    [rng.pick(['Warum mögen die Kinder Obst?', 'Wie alt sind die Kinder?', 'Wie viel kostet ein Apfel?']), false, null, null]];
  if (lv === 3) Q.push([`Wie viele Kinder mehr mögen ${PL[fr[hi2]]} als ${PL[fr[lo2]]}?`, true, vals[hi2] - vals[lo2], `diff:${fr[hi2]}:${fr[lo2]}`]);
  html += cardAuto(rng.shuffle(Q).map(([q, can, v, c]) => `<div style="display:flex;align-items:center;gap:10px;width:100%;min-height:40px">${sent(q, 330)}<div style="flex:1"></div>${pick(['ja', 'nein'], can ? 0 : 1, { calc: `askable:${can ? 1 : 0}` })}${can ? ans(v, { calc: c }) : ans('—', { w: 46 })}</div>`).join(''), 'gap:10px');
  }
  if (lv >= 2) {
    html += part(lv === 3 ? 'Stelle selbst zwei Fragen zum Diagramm. Schreibe die Antworten dazu.' : 'Stelle selbst eine Frage zum Diagramm. Schreibe die Antwort dazu.');
    html += write(lv === 3 ? 4 : 2, W, `Die eigenen Fragen: Es zählt jede Frage, die man mit den Zahlen des Diagramms beantworten kann (wie viele, welches am meisten, wie viele mehr), mit der passenden Antwort aus dem Diagramm.`);
  }
  const ex = teacher('Tabelle und Diagramm: Fachwörter und eigene Fragen', 'Die Kinder benennen die Teile einer Tabelle (Kopfzeile, Zeile, Spalte, Zelle) und eines Diagramms (Achse, Säule), unterscheiden Säulen- und Balkendiagramm und stellen selbst Fragen, die sich mit den Daten beantworten lassen.',
    'Zeigen Sie mit dem Finger: Eine Zeile geht waagerecht, eine Spalte senkrecht, eine Zelle ist ein einzelnes Kästchen. Fragen Sie bei jeder eigenen Frage: Steht die Antwort im Diagramm?');
  return { html, extraPages: ex };
};

/* ================================================================ G2-941 Taschengeld-Umfrage */
const SPEND = ['Süßigkeiten', 'Spielzeug', 'Bücher', 'Eis', 'Sticker', 'Geschenke'];
const WB = { 'Brot zum Frühstück': 'Bedürfnis', 'Wasser zum Trinken': 'Bedürfnis', 'eine warme Jacke im Winter': 'Bedürfnis', 'Schuhe, die passen': 'Bedürfnis', 'ein Bett zum Schlafen': 'Bedürfnis',
  'ein Spielzeugauto': 'Wunsch', 'Süßigkeiten': 'Wunsch', 'Sammelkarten': 'Wunsch', 'ein Computerspiel': 'Wunsch', 'ein zweites Kuscheltier': 'Wunsch' };
MODES.taschengeld = (lv, rng) => {
  let html = '';
  const k = lv === 1 ? 4 : 5, cats = rng.shuffle(SPEND.slice()).slice(0, k);
  let v; do { v = cats.map(() => rng.int(2, lv === 1 ? 8 : 9)); } while (new Set(v).size < k);   // every answer different: no row of the tally twice
  html += part('Die Klasse 2a hat gefragt: Wofür hast du dein Taschengeld zuletzt ausgegeben? Zähle die Striche und schreibe die Zahl.');
  html += table([['', 'Striche', 'Kinder'], ...cats.map((c, i) => [t(c, 16), fig(A.tally(v[i], 22)), `<div style="display:flex;justify-content:center">${ans(v[i], { calc: `strokes:${v[i]}` })}</div>`])], { colW: [180, 300, 140], rowH: lv === 1 ? 40 : 32 });
  html += part('Male für jede Antwort eine Säule in das Diagramm.');
  html += `<div data-mc-open="1" style="display:flex">${fig(B.colChart(cats.map(() => 0), cats, { w: 560, h: lv === 3 ? 150 : 165, step: 1, top: 10, empty: true }))}</div>`;
  note(`Das Diagramm: Jede Säule ist so hoch wie die Zahl der Kinder: ${cats.map((c, i) => `${c} ${v[i]}`).join(', ')}.`);
  if (lv === 1) {
  html += part('Lies ab und schreibe.');
  const mx = v.indexOf(Math.max(...v)), pm = rng.int(0, 2), o = put(cats[mx], rng.shuffle(cats.filter((_, i) => i !== mx)), pm);
  html += cardAuto(`<div style="display:flex;flex-direction:column;gap:6px">${t('Wofür haben die meisten Kinder Geld ausgegeben?', 16)}${pick(o, pm, { gap: 12, calc: `mostcat:${cats.join('/')}:${v.join(',')}` })}</div>`);   // the names under the question: long names fit
  if (lv === 1) html += card(`${t('Wie viele Kinder wurden gefragt?', 16)}<div style="flex:1"></div>${ans(v.reduce((a, b) => a + b, 0), { calc: v.join('+') })}`, 60, 'padding:0 12px');
  }
  if (lv >= 2) {
    html += part('Wunsch oder Bedürfnis? Kreise ein.');
    const keys = Object.keys(WB); let st; do { st = rng.shuffle(keys).slice(0, lv === 2 ? 4 : 2); } while (lv === 2 && new Set(st.map((s) => WB[s])).size < 2);
    html += `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;width:${W}px">${st.map((s) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;display:flex;flex-direction:column;gap:4px;padding:6px 10px">${t(s, 15)}${pick(['Wunsch', 'Bedürfnis'], WB[s] === 'Wunsch' ? 0 : 1, { gap: 8, calc: `wb:${s}` })}</div>`).join('')}</div>`;
  }
  if (lv === 3) {
    html += part('Was wünschst du dir? Was brauchst du wirklich? Schreibe je einen Satz.');
    html += write(2, W, 'Die eigenen Sätze: ein Wunsch (etwas, das schön, aber nicht nötig ist) und ein Bedürfnis (etwas, das man zum Leben braucht: Essen, Trinken, Kleidung, ein Zuhause).');
  }
  const ex = teacher('Taschengeld-Umfrage: Wofür geben Kinder Geld aus?', 'Die Kinder werten eine Umfrage aus: Strichliste lesen, Zahlen notieren, ein Säulendiagramm zeichnen und daraus ablesen. Dabei sprechen sie darüber, was ein Wunsch ist und was ein Bedürfnis.',
    'Machen Sie die Umfrage in Ihrer Klasse selbst (anonym, ohne Beträge). Sprechen Sie über Wünsche und Bedürfnisse, ohne Ausgaben einzelner Kinder zu bewerten.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-942 Zuerst ungefähr, dann genau */
const r10 = (x) => Math.round(x / 10) * 10;
MODES.ueberschlag = (lv, rng) => {
  let html = '';
  const mk = (op) => { for (;;) { const a = rng.int(12, 88), b = rng.int(11, op === '+' ? 88 : a - 5); if (a % 10 === 5 || b % 10 === 5 || a % 10 === 0 || b % 10 === 0) continue; const ex = op === '+' ? a + b : a - b, es = op === '+' ? r10(a) + r10(b) : r10(a) - r10(b); if (op === '+' && (ex > 100 || es > 100)) continue; if (op === '-' && (ex < 5 || es < 10)) continue; return { a, b, op, ex, es }; } };
  html += part('Runde auf Zehner.');
  const rn = []; while (rn.length < 6) { const x = rng.int(12, 98); if (x % 10 && x % 10 !== 5 && !rn.includes(x)) rn.push(x); }
  html += card(rn.map((x) => `<div style="display:flex;align-items:center;gap:6px">${eq(String(x), 19)}${t('→', 18)}${ans(r10(x), { w: 44, calc: `r10:${x}` })}</div>`).join(''), 62, 'justify-content:space-around;padding:0 8px');
  const ops = lv === 1 ? ['+', '+', '+', '+', '+', '+'] : lv === 2 ? ['-', '-', '-', '-', '-', '-'] : rng.shuffle(['+', '-', '+', '-']).slice(0, 3);
  html += part('Erst ungefähr: Runde beide Zahlen auf Zehner und kreise den Überschlag ein. Dann rechne genau. Wie weit liegen beide auseinander?');
  const pos = positions(rng, ops.length, 3), seen = new Set();
  ops.forEach((op, i) => {
    let q, g = 0; do { q = mk(op); g++; } while (seen.has(q.a + op + q.b) || (g < 400 && (seen.has('es' + q.es) || seen.has('a' + q.a) || seen.has('b' + q.b) || q.es + 10 * (2 - pos[i]) > 100 || q.es - 10 * pos[i] < 0))); seen.add(q.a + op + q.b); seen.add('es' + q.es); seen.add('a' + q.a); seen.add('b' + q.b);   // every estimate and every number a different one on the page; room for the right estimate at its place (neighbours stay 0-100)
    const M = op === '-' ? '−' : '+';
    const o = numOpts(rng, q.es, [-30, -20, -10, 10, 20, 30].map((d) => q.es + d).filter((x) => x >= 0 && x <= 100), 3, pos[i]);   // neighbouring tens (a wrongly rounded number lands there), all in the Zahlenraum bis 100
    html += card(`${eq(`${q.a} ${M} ${q.b}`, 20)}<div style="flex:1"></div>${t('ungefähr', 15)}${pick(o.opts.map(String), o.right, { gap: 6, calc: `est:${q.a}${op}${q.b}` })}${t('genau', 15)}${ans(q.ex, { calc: `${q.a}${op}${q.b}` })}${t('Abstand', 15)}${ans(Math.abs(q.ex - q.es), { calc: `dist:${q.a}${op}${q.b}` })}`, 70, 'padding:0 10px;gap:8px');
  });
  if (lv === 3) {
    html += part('Kann das stimmen? Prüfe mit dem Überschlag. Kreise ein.');
    const n = 3, right = rng.shuffle([true, false, rng.int(0, 1) === 1]);
    for (let i = 0; i < n; i++) {
      const op = rng.pick(['+', '-']), q = mk(op), M = op === '-' ? '−' : '+';
      let r = q.ex; if (!right[i]) { do { r = q.ex + rng.pick([-1, 1]) * rng.int(25, 40); } while (r < 0 || r > 100 || Math.abs(r - q.es) < 20); }
      html += card(`${t(`${rng.pick(KIDS)} rechnet:`, 16)}${eq(`${q.a} ${M} ${q.b} = ${r}`, 20)}<div style="flex:1"></div>${pick(['kann stimmen', 'kann nicht stimmen'], right[i] ? 0 : 1, { calc: `check:${q.a}${op}${q.b}=${r}` })}`, 64, 'padding:0 12px');
    }
  }
  const ex = teacher('Zuerst ungefähr, dann genau: Ergebnisse bis 100 überschlagen', 'Vor dem Rechnen geben die Kinder an, wie groß das Ergebnis ungefähr wird: Sie runden beide Zahlen auf Zehner (38 + 41 ist ungefähr 40 + 40 = 80). Danach rechnen sie genau und vergleichen. Ein Ergebnis weit weg vom Überschlag ist verdächtig.',
    'Besprechen Sie das Runden am Rechenstrich oder an der Hundertertafel: Zu welchem Zehner ist die Zahl näher? Zahlen mit 5 Einern kommen hier nicht vor.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-943 alle Kombinationen finden */
const COLS = ['rot', 'blau', 'grün', 'gelb', 'schwarz'];
const ADJ = { rot: 'rot', blau: 'blau', grün: 'grün', gelb: 'gelb', schwarz: 'schwarz' };
const SORTS = ['Vanille', 'Schoko', 'Erdbeere', 'Zitrone', 'Pistazie'];
const combosOf = (n, rep) => { const out = []; for (let i = 0; i < n; i++) for (let j = rep ? i : i + 1; j < n; j++) out.push([i, j]); return out; };
MODES.kombinieren = (lv, rng) => {
  let html = '';
  const dims = { 1: [[2, 2], [2, 3], [3, 2]], 2: [[3, 3], [2, 4]], 3: [[3, 4], [2, 5]] }[lv];
  const [nh, ns] = rng.pick(dims), cs = rng.shuffle(COLS.slice()), hosen = cs.slice(0, nh), shirts = rng.shuffle(COLS.slice()).slice(0, ns);
  html += part(`${nh} Hosen und ${ns} T-Shirts: Welche Kombinationen kann Lea anziehen? Schreibe in jedes Feld die Farben (Hose + T-Shirt).`);
  const head = ['', ...shirts.map((c) => `<div style="display:flex;justify-content:center">${fig(B.shirt(c, 36))}</div>`)];
  const cw = Math.min(110, Math.floor(520 / ns));
  html += `<div data-mc-open="1" style="display:flex">${table([head, ...hosen.map((c) => [`<div style="display:flex;justify-content:center">${fig(B.trousers(c, 40))}</div>`, ...shirts.map(() => '')])], { colW: [90, ...shirts.map(() => cw)], rowH: 48 })}</div>`;
  note(`Die Tabelle: In jedem der ${nh * ns} Felder stehen zwei Farben, die Farbe der Hose links und die des T-Shirts oben (zum Beispiel ${hosen[0]} + ${shirts[0]}); jedes Feld ist eine andere Kombination.`);
  html += card(`${t('Wie viele Kombinationen gibt es?', 17)}<div style="flex:1"></div>${ans(nh * ns, { calc: `${nh}*${ns}` })}`, 60, 'padding:0 12px');
  // ice cream
  const l3five = lv === 3 && rng.int(0, 1) === 1, n = lv === 1 ? 3 : l3five ? 5 : 4, rep = lv === 3 && !l3five, sorts = rng.shuffle(SORTS.slice()).slice(0, n);
  const all = combosOf(n, rep);
  html += part(`Eisbecher mit zwei Kugeln aus ${n} Sorten: ${sorts.join(', ')}. ${rep ? 'Auch zweimal dieselbe Sorte ist erlaubt.' : 'Die zwei Kugeln sind verschiedene Sorten.'} Die Reihenfolge ist egal.`);
  const miss = rng.int(0, all.length - 1), shown = rng.shuffle(all.filter((_, i) => i !== miss));
  const nm = (c) => `${sorts[c[0]]} und ${sorts[c[1]]}`;
  // wrong options: one already in the shop (named the other way round), one not allowed (twice the same sort when not allowed) or the same again
  const dup = rng.pick(shown), wr1 = [dup[1], dup[0]];
  let wr2 = null; if (!rep) { const s = rng.int(0, n - 1); wr2 = [s, s]; } else { const d2 = rng.pick(shown.filter((x) => x !== dup)); wr2 = d2[0] === d2[1] ? null : d2; if (!wr2) { const d3 = shown.find((x) => x !== dup && x[0] !== x[1]); wr2 = d3; } }
  const p = rng.int(0, 2), o = put(all[miss], [wr1, wr2], p);
  html += cardAuto(`<div style="display:flex;flex-wrap:wrap;gap:8px">${shown.map((c) => `<div style="display:flex;flex-direction:column;align-items:center">${fig(B.cup([sorts[c[0]], sorts[c[1]]], shown.length > 6 ? 44 : 54))}${KIT.small(nm(c).replace(' und ', ' + '))}</div>`).join('')}</div>`);
  html += cardAuto(`<div style="display:flex;align-items:center;gap:14px">${sent('Welcher Becher fehlt noch? Kreuze an.', 150)}${pick(o.map((c) => ({ html: `<div style="display:flex;flex-direction:column;align-items:center">${fig(B.cup([sorts[c[0]], sorts[c[1]]], 50))}${KIT.small(nm(c).replace(' und ', ' + '))}</div>`, text: nm(c) })), p, { kind: 'tick', gap: 22, calc: `cupmiss:${n}:${rep ? 1 : 0}:${shown.map((c) => c.join('')).join(',')}:${o.map((c) => c.join('')).join(',')}` })}</div>`);
  html += card(`${t('Wie viele verschiedene Becher gibt es?', 17)}<div style="flex:1"></div>${ans(all.length, { calc: `cups:${n}:${rep ? 1 : 0}` })}`, 60, 'padding:0 12px');
  const ex = teacher('Hosen, T-Shirts, Eisbecher: alle Kombinationen finden', 'Die Kinder finden alle Möglichkeiten, Dinge zu kombinieren: jede Hose mit jedem T-Shirt (die Tabelle hilft, keine zu vergessen) und Eisbecher mit zwei Kugeln, bei denen die Reihenfolge egal ist (Vanille und Schoko ist derselbe Becher wie Schoko und Vanille).',
    'Lassen Sie die Kombinationen erst mit ausgeschnittenen Kleidungsstücken oder Papierkugeln legen. Fragen Sie: „Wie weißt du, dass keine fehlt?“');
  return { html, extraPages: ex };
};

/* ================================================================ G2-944 Kombinationen: der Reihe nach suchen und prüfen */
const sh = (c) => (c === 'schwarz' ? 'schwarzes' : ADJ[c] + 'es'), ho = (c) => (c === 'schwarz' ? 'schwarze' : ADJ[c] + 'e');
const outfit = (s, h, z = 34) => `<div style="display:flex;align-items:center;gap:2px">${fig(B.shirt(s, z))}${fig(B.trousers(h, z))}</div>`;
MODES.kombisystem = (lv, rng, ctx = {}) => {
  let html = '';
  const seed = Number(ctx.seedVariant || ctx.variant || 1);
  if (lv <= 2) html += part('Welche Kombination siehst du? Kreuze an.');
  const pos = positions(rng, 1, 3);
  for (let i = 0; i < (lv === 3 ? 0 : 1); i++) {
    const [s, h] = rng.shuffle(COLS.slice()).slice(0, 2), z = rng.pick(COLS.filter((c) => c !== s && c !== h));
    const right = `${sh(s)} T-Shirt und ${ho(h)} Hose`, w1 = `${sh(h)} T-Shirt und ${ho(s)} Hose`, w2 = rng.int(0, 1) ? `${sh(s)} T-Shirt und ${ho(z)} Hose` : `${sh(z)} T-Shirt und ${ho(h)} Hose`;
    const o = put(right, [w1, w2], pos[i]);
    html += card(`${outfit(s, h, 52)}<div style="flex:1"></div>${pick(o, pos[i], { kind: 'tick', vertical: true, gap: 4, calc: `outfit:${s},${h}` })}`, 120, 'padding:0 14px');
  }
  // two lists: one complete in order, one with a missing and a doubled combination
  const [nh, ns] = lv === 1 ? [2, 2] : lv === 2 ? rng.pick([[2, 3], [3, 2]]) : [3, 3];
  const hs = rng.shuffle(COLS.slice()).slice(0, nh), ss = rng.shuffle(COLS.slice()).slice(0, ns);
  const all = []; for (const h of hs) for (const s of ss) all.push([s, h]);
  const [good, bad] = rng.shuffle(KIDS.slice()).slice(0, 2);
  const missI = rng.int(0, all.length - 1), dupI = rng.pick(all.map((_, i) => i).filter((i) => i !== missI));
  let badList; do { badList = rng.shuffle(all.filter((_, i) => i !== missI).concat([all[dupI]])); } while (badList.some((x, i) => i && x === badList[i - 1]));
  const first = seed % 2 ? 'good' : 'bad';   // the complete list stands first and second in turn from copy to copy
  html += part(`Im Schrank liegen ${nh} Hosen und ${ns} T-Shirts. ${good} und ${bad} schreiben alle Kombinationen auf. Prüfe die Listen.`);
  const list = (name, L) => `<div class="l2-card" data-dk-box data-mc-list="${name}:${L.map(([s, h]) => s + '+' + h).join(',')}" style="box-sizing:border-box;width:${half(2)}px;padding:8px 10px;display:flex;flex-direction:column;gap:6px">${t(name, 16)}<div style="display:flex;flex-wrap:wrap;gap:8px">${L.map(([s, h]) => outfit(s, h, 28)).join('')}</div></div>`;
  html += `<div style="display:flex;gap:12px;width:${W}px">${first === 'good' ? list(good, all) + list(bad, badList) : list(bad, badList) + list(good, all)}</div>`;
  const pw = rng.int(0, 1), names = pw ? [bad, good] : [good, bad];
  html += card(`${t('Wer hat alle Kombinationen gefunden?', 16)}<div style="flex:1"></div>${pick(names, names.indexOf(good), { calc: `complete:${good}:${bad}` })}`, 60, 'padding:0 12px');
  const nameOf = ([s, h]) => `${sh(s)} T-Shirt und ${ho(h)} Hose`;
  const others = rng.shuffle(all.filter((_, i) => i !== missI && i !== dupI));
  const pm = rng.int(0, 2), om = put(nameOf(all[missI]), [nameOf(all[dupI]), nameOf(others[0] || all[dupI])].filter((x, j, a) => a.indexOf(x) === j).concat(others[1] ? [nameOf(others[1])] : []), pm);
  const box = (inner) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${lv === 1 ? W : half(2)}px;padding:8px 10px;display:flex;flex-direction:column;gap:6px">${inner}</div>`;
  let pair = box(`${t(`Welche Kombination fehlt bei ${bad}?`, 16)}${pick(om, pm, { kind: 'tick', vertical: true, gap: 4, calc: `missing:${bad}` })}`);
  if (lv >= 2) {
    const pd = rng.int(0, 2), od = put(nameOf(all[dupI]), [nameOf(all[missI]), nameOf(others[0] || all[missI])].filter((x, j, a) => a.indexOf(x) === j).concat(others[1] ? [nameOf(others[1])] : []), pd);
    pair += box(`${t(`Was hat ${bad} doppelt?`, 16)}${pick(od, pd, { kind: 'tick', vertical: true, gap: 4, calc: `double:${bad}` })}`);
  }
  html += `<div style="display:flex;gap:12px;width:${W}px">${pair}</div>`;
  html += part(lv === 3 ? 'Rechne: Wie viele Kombinationen gibt es?' : 'Kreise das passende Wort ein. Schreibe die Zahl.');
  const p1 = rng.int(0, 2), o1 = put('Kombination', rng.shuffle(['Rechnung', 'Reihenfolge', 'Muster']).slice(0, 2), p1);
  if (lv <= 2) html += card(`${sent('Ein T-Shirt und eine Hose zusammen sind eine …', 250)}<div style="flex:1"></div>${pick(o1, p1, { gap: 6, calc: 'word:Kombination' })}`, 60, 'padding:0 12px');
  // the number of trousers and T-shirts grows with the level (level 3 at least 3 · 4)
  const [ra, rb] = lv === 1 ? [[2, 3], [2, 3]] : lv === 2 ? [[2, 3], [3, 4]] : [[3, 4], [4, 5]];
  let a, b; do { a = rng.int(ra[0], ra[1]); b = rng.int(rb[0], rb[1]); } while (a === nh && b === ns);
  html += card(`${sent(`Mit ${a} Hosen und ${b} T-Shirts gibt es`, 330)}${ans(a * b, { calc: `${a}*${b}` })}${t('Kombinationen.', 16)}`, 60, 'padding:0 12px');
  if (lv === 3) {
    html += part('Wie findest du sicher alle Kombinationen? Schreibe deinen Weg auf.');
    html += write(3, W, 'Der eigene Weg: Es zählt ein Weg der Reihe nach (erst alle T-Shirts mit der ersten Hose, dann alle mit der zweiten …) oder mit einer Tabelle, und eine Prüfung: Anzahl der Hosen mal Anzahl der T-Shirts, keine doppelt.');
  }
  const ex = teacher('Kombinationen: der Reihe nach suchen und prüfen', 'Eine Kombination ist ein T-Shirt zusammen mit einer Hose. Wer der Reihe nach sucht (jede Hose mit jedem T-Shirt), findet alle und keine doppelt; eine ungeordnete Liste verliert leicht eine Kombination.',
    'Vergleichen Sie die zwei Listen an der Tafel: Welche Liste kann man leichter prüfen? Lassen Sie die Kinder ihren Weg mündlich erklären, bevor sie ihn aufschreiben.');
  return { html, extraPages: ex };
};

module.exports = { MODES, TRUTH, VORNACH, WB };
