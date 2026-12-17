/**
 * math-de-c2-2.js — the Klasse-2 modes of Batch DE-MATH-C2 (see math-de-c2.js):
 *   G2-960 entdecker · G2-961 rechenfragen · G2-962 wegeplan · G2-963 linien · G2-964 karo · G2-965 ansichten ·
 *   G2-966 koerper · G2-967 bauplan · G2-968 koerpermasse · G2-969 stimmtdas · G2-970 umwandeln · G2-971 diagramm ·
 *   G2-972 kernaufgaben · G2-973 fachwoerter · G2-974 ueberschlag
 * German school conventions: · for mal, : for geteilt, − for minus; € and ct; h, min.
 */
'use strict';
const KIT = require('./math-de-c2-kit.js');
const A = require('./math-de-c2-art.js');
const C = require('./math-de-c2-calc.js');

const { K, W, esc, part, t, eq, ln, ans, pick, write, draw, fig, pic, card, cardAuto, positions, numOpts, table, teacher, note } = KIT;
const MODES = {};
const M = '−', X = '·';

/** a grid of cards: cells (html), cols per row, card height */
function grid(cells, cols, h, { gap = 10, style = '', col = false } = {}) {
  const cw = Math.floor((W - (cols - 1) * gap) / cols);
  return `<div style="display:flex;flex-wrap:wrap;gap:${gap}px;width:${W}px">${cells.map((c) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${cw}px;height:${h}px;display:flex;${col ? 'flex-direction:column;justify-content:center;align-items:flex-start' : 'align-items:center'};gap:8px;padding:0 12px;${style}">${c}</div>`).join('')}</div>`;
}
/** a statement with stimmt / stimmt nicht */
const tf = (s, truth, w = 470, calc = null) => `<div style="display:flex;align-items:center;gap:12px;width:100%">${KIT.sent(s, w)}<div style="flex:1"></div>${pick(['stimmt', 'stimmt nicht'], truth ? 0 : 1, calc ? { calc } : {})}</div>`;
/** an equation with an answer box: "38 + 41 =" [ ] */
const eqA = (lhs, key, calc, size = 19) => ln([eq(lhs + ' =', size), ans(key, { calc })], 8);
/** truth-balanced pick of k statements from a bank [[text, truth]] (about half true) */
function pickStatements(rng, bank, k) {
  for (let n = 0; n < 300; n++) {
    const s = rng.shuffle(bank).slice(0, k), tr = s.filter((x) => x[1]).length;
    if (tr >= Math.floor(k / 2) - (k > 3 ? 0 : 1) && tr <= Math.ceil(k / 2) + (k > 3 ? 0 : 1) && !K.patterned(s.map((x) => x[1]))) return s;
  }
  return rng.shuffle(bank).slice(0, k);
}

/** three alike in a row, or a strict a-b-c cycle */
const run3 = (a) => a.some((k, i) => i >= 2 && k === a[i - 1] && k === a[i - 2]) || a.every((k, i) => i < 3 || k === a[i - 3]);

/* ================================================================ G2-960 Entdeckerpäckchen */
const PACKS = {
  '+': [[0, 1], [1, 1], [10, 0], [1, -1], [0, 10], [2, 0], [10, -10]],
  '-': [[0, 1], [1, 1], [10, 0], [1, -1], [0, 10], [10, 10], [2, 0]],
};
const chg = (op, [da, db]) => (op === '+' ? da + db : da - db);
const chgText = (d) => (d === 0 ? 'bleibt immer gleich' : d > 0 ? `wird immer um ${d} größer` : `wird immer um ${-d} kleiner`);
function makePack(rng, op, max, rows) {
  for (let k = 0; k < 500; k++) {
    const [da, db] = rng.pick(PACKS[op]);
    const a0 = rng.int(op === '+' ? 3 : 20, op === '+' ? max - 30 : max - 10), b0 = rng.int(op === '+' ? 2 : 1, op === '+' ? 20 : 20);
    const R = Array.from({ length: rows + 1 }, (_, i) => [a0 + i * da, b0 + i * db]);
    const res = R.map(([a, b]) => (op === '+' ? a + b : a - b));
    if (R.some(([a, b]) => a < 1 || b < 1 || a > max) || res.some((r) => r < 0 || r > max)) continue;
    if (op === '-' && R.some(([a, b]) => b >= a)) continue;
    return { op, d: [da, db], R, res };
  }
  throw new Error('math-de-c2: no packet');
}
MODES.entdecker = (lv, rng) => {
  const max = lv === 1 ? 50 : 100;
  let html = '';
  const packs = [];
  const ops = lv === 1 ? ['+', '+', '+', '+'] : rng.shuffle(['+', '+', '-', '-']);
  const used = new Set();
  for (let i = 0; i < 4; i++) { let p; do { p = makePack(rng, ops[i], max, lv === 3 ? 5 : 4); } while (used.has(ops[i] + p.d.join(','))); used.add(ops[i] + p.d.join(',')); packs.push(p); }
  const cell = (p, i) => {
    if (lv < 3) {
      const rows = p.R.slice(0, 4).map(([a, b], j) => eqA(`${a} ${p.op === '+' ? '+' : M} ${b}`, p.res[j], `${a}${p.op === '+' ? '+' : '-'}${b}`, 18)).join('');
      const [na, nb] = p.R[4];
      const cont = ln([ans(na, { calc: `${p.R[3][0]}+${p.d[0]}` }), eq(p.op === '+' ? '+' : M, 18), ans(nb, { calc: `${p.R[3][1]}+${p.d[1]}` }), eq('=', 18), ans(p.res[4], { calc: `${na}${p.op === '+' ? '+' : '-'}${nb}` })], 6);
      const d = chg(p.op, p.d);
      const cand = [...new Set([d, -d, d === 0 ? 1 : 2 * d, d === 0 ? -1 : 0, d + 1])].filter((x) => x !== d);
      const opts = [chgText(d), chgText(cand[0]), chgText(cand[1])];
      const pos = rng.int(0, 2); const o2 = opts.slice(1); o2.splice(pos, 0, opts[0]);
      return `<div style="display:flex;flex-direction:column;gap:5px">${rows}${t('Setze fort:', 15)}${cont}${t('Das Ergebnis …', 15)}${pick(o2.map((x) => ({ html: t(x, 15), text: x })), pos, { kind: 'tick', vertical: true, optRow: true, gap: 4, calc: `change:${p.op}:${p.d.join(',')}` })}</div>`;
    }
    // level 3: a Störenfried in each packet
    const bad = rng.int(0, 4), R = p.R.slice(0, 5).map((r) => r.slice());
    const fix = R[bad].slice(), off = rng.pick([-3, -2, 2, 3]);
    R[bad] = rng.int(0, 1) ? [fix[0] + off, fix[1]] : [fix[0], fix[1] + off];
    if (R[bad][0] < 1 || R[bad][1] < 1) R[bad] = [fix[0] + Math.abs(off), fix[1]];
    if (p.op === '-' && R[bad][1] >= R[bad][0]) R[bad] = [fix[0] + Math.abs(off), fix[1]];
    const res = R.map(([a, b]) => (p.op === '+' ? a + b : a - b));
    const rows = R.map(([a, b], j) => ln([t(`${j + 1}`, 14, 'color:#8A8175;width:14px'), eq(`${a} ${p.op === '+' ? '+' : M} ${b} =`, 17), ans(res[j], { h: 30, calc: `${a}${p.op === '+' ? '+' : '-'}${b}` })], 6)).join('');
    const st = pick(['1', '2', '3', '4', '5'], bad, { calc: `stoer:${p.op}:${R.map((r) => r.join(',')).join(';')}` });
    const right = ln([ans(fix[0], { calc: `${p.R[0][0]}+${bad}*${p.d[0]}` }), eq(p.op === '+' ? '+' : M, 18), ans(fix[1], { calc: `${p.R[0][1]}+${bad}*${p.d[1]}` }), eq('=', 18), ans(p.op === '+' ? fix[0] + fix[1] : fix[0] - fix[1], { calc: `${fix[0]}${p.op === '+' ? '+' : '-'}${fix[1]}` })], 6);
    return `<div style="display:flex;flex-direction:column;gap:3px">${rows}${ln([t('Störenfried:', 15), st], 6)}${t('So passt die Aufgabe:', 15)}${right}</div>`;
  };
  html += part(lv === 3 ? 'Rechne. Finde den Störenfried und schreibe die passende Aufgabe.' : 'Rechne, setze fort und kreuze an, was du entdeckst.');
  html += grid([cell(packs[0], 0), cell(packs[1], 1)], 2, lv === 3 ? 312 : 318, { col: true });
  html += part(lv === 3 ? 'Noch zwei Päckchen mit Störenfried.' : 'Noch zwei Päckchen.');
  html += grid([cell(packs[2], 2), cell(packs[3], 3)], 2, lv === 3 ? 312 : 318, { col: true });
  const ex = teacher('Entdeckerpäckchen', 'In einem Entdeckerpäckchen hängen die Aufgaben zusammen: Ändert sich eine Zahl immer gleich, ändert sich auch das Ergebnis immer gleich. Die Kinder rechnen, setzen fort und beschreiben, was sie entdecken.' + (lv === 3 ? ' Der Störenfried ist die Aufgabe, die nicht ins Päckchen passt.' : ''),
    'Lassen Sie die Kinder begründen: „Die erste Zahl bleibt gleich, die zweite wird immer um 1 größer, also wird auch das Ergebnis um 1 größer.“ Eigene Päckchen erfinden lassen und tauschen.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-961 Rechenfragen finden */
const SITS = [
  { p: 'vehicles/bus', s: (a, b) => `Im Bus sitzen ${a} Kinder. An der Haltestelle steigen ${b} Kinder aus.`, q: 'Wie viele Kinder sitzen jetzt noch im Bus?', op: '-', no: ['Wie heißt der Busfahrer?', 'Wohin fährt der Bus?', 'Wie alt sind die Kinder?'], r: [[30, 60], [8, 19]], unit: 'Kinder', ans: (x) => `Es sitzen noch ${x} Kinder im Bus.` },
  { p: 'classroom/book', s: (a, b) => `In der Klassenbücherei stehen ${a} Bücher. Die Klasse bekommt ${b} neue Bücher dazu.`, q: 'Wie viele Bücher stehen jetzt in der Klassenbücherei?', op: '+', no: ['Welches Buch ist am spannendsten?', 'Wie viele Seiten hat das dickste Buch?', 'Wer liest am liebsten?'], r: [[30, 60], [12, 29]], unit: 'Bücher', ans: (x) => `Jetzt stehen ${x} Bücher in der Klassenbücherei.` },
  { p: 'toys/ball', s: (a, b) => `Im Sportraum liegen ${a} Bälle. Die Kinder nehmen ${b} Bälle mit auf den Hof.`, q: 'Wie viele Bälle liegen noch im Sportraum?', op: '-', no: ['Welche Farbe haben die Bälle?', 'Wer wirft am weitesten?', 'Wann ist die Pause zu Ende?'], r: [[40, 70], [12, 25]], unit: 'Bälle', ans: (x) => `Im Sportraum liegen noch ${x} Bälle.` },
  { p: 'bakery/pretzel', s: (a, b) => `Der Bäcker hat am Morgen ${a} Brezeln gebacken. Mittags bäckt er noch ${b} Brezeln.`, q: 'Wie viele Brezeln hat der Bäcker zusammen gebacken?', op: '+', no: ['Wie schmecken die Brezeln?', 'Wann macht die Bäckerei auf?', 'Wie heißt der Bäcker?'], r: [[30, 60], [14, 35]], unit: 'Brezeln', ans: (x) => `Der Bäcker hat ${x} Brezeln gebacken.` },
  { p: 'vehicles/bicycle', s: (a, b) => `Vor der Schule stehen ${a} Fahrräder. Nach der Schule fahren ${b} Kinder mit ihrem Fahrrad nach Hause.`, q: 'Wie viele Fahrräder stehen jetzt noch vor der Schule?', op: '-', no: ['Welches Fahrrad ist am schnellsten?', 'Wie weit wohnen die Kinder weg?', 'Welche Farbe hat das Fahrrad von Ben?'], r: [[30, 50], [12, 24]], unit: 'Fahrräder', ans: (x) => `Es stehen noch ${x} Fahrräder vor der Schule.` },
  { p: 'fruits/apple', s: (a, b) => `In der Kiste liegen ${a} Äpfel. Frau Kaya legt ${b} Äpfel dazu.`, q: 'Wie viele Äpfel liegen jetzt in der Kiste?', op: '+', no: ['Wie schwer ist ein Apfel?', 'Wo wachsen die Äpfel?', 'Welche Äpfel schmecken am besten?'], r: [[30, 60], [15, 35]], unit: 'Äpfel', ans: (x) => `In der Kiste liegen jetzt ${x} Äpfel.` },
];
const sitNums = (rng, s) => { let a, b; do { a = rng.int(...s.r[0]); b = rng.int(...s.r[1]); } while ((s.op === '+' ? a + b : a - b) > 100 || a % 10 === 0 || b % 10 === 0); return [a, b]; };
function questionsBlock(rng, s, a, b, nNo, posYes) {
  const qs = rng.shuffle(s.no).slice(0, nNo).map((q) => [q, false]);
  qs.splice(posYes, 0, [s.q, true]);
  return qs.map(([q, yes]) => `<div style="display:flex;align-items:center;gap:10px;width:100%">${KIT.sent(q, 420)}<div style="flex:1"></div>${pick(['ja', 'nein'], yes ? 0 : 1, { calc: `askable:${yes ? 1 : 0}` })}</div>`).join('');
}
function rechnung(a, b, op, res, unitAns) {
  const P = KIT.page(), L = `${P.sec}${'abcdefghijklmnopqrstuvwxyz'[P.letter++]}`;
  P.keys.push([L, `${a} ${op === '+' ? '+' : M} ${b} = ${res}`, 'Rechnung:']);
  const box = '<div class="mc-ans" data-dk-box data-mc-box="1" style="width:46px;height:34px"></div>';
  const opCircle = '<div data-dk-box style="width:28px;height:28px;border:2px solid #3A3530;border-radius:50%;box-sizing:border-box"></div>';
  return ln([t('Rechnung:', 16), `<div data-c3-item="${L}" data-c3-key="${esc(`${a} ${op === '+' ? '+' : M} ${b} = ${res}`)}" data-mc-calc="${a}${op === '+' ? '+' : '-'}${b}" style="display:flex;align-items:center;gap:6px">${box}${opCircle}${box}${eq('=', 18)}${box}</div>`, t('Antwort:', 16), ans(res, { calc: `${a}${op === '+' ? '+' : '-'}${b}`, unit: unitAns })], 8);
}
MODES.rechenfragen = (lv, rng) => {
  let html = '';
  const sits = rng.shuffle(SITS.slice());
  if (lv <= 2) {
    const nS = lv === 1 ? 2 : 1;
    html += part('Welche Fragen kannst du mit Rechnen beantworten? Kreise ja oder nein ein.');
    for (let i = 0; i < nS; i++) {
      const s = sits[i], [a, b] = sitNums(rng, s), res = s.op === '+' ? a + b : a - b;
      const qs = questionsBlock(rng, s, a, b, 2, rng.int(0, 2));
      html += cardAuto(`<div style="display:flex;align-items:center;gap:12px">${pic(s.p, 52)}${KIT.sent(s.s(a, b), W - 110)}</div>${qs}${rechnung(a, b, s.op, res, s.unit)}${ln([t('Antwortsatz:', 16)], 6) + write(1, W - 30, i ? '' : 'Der Antwortsatz: ein ganzer Satz mit der Zahl aus der Rechnung, zum Beispiel: ' + s.ans(res))}`);
    }
    if (lv === 2) {
      const s = sits[2], [a, b] = sitNums(rng, s);
      html += part('Schreibe eine eigene Rechenfrage zu dieser Geschichte. Rechne.');
      html += cardAuto(`<div style="display:flex;align-items:center;gap:12px">${pic(s.p, 48)}${KIT.sent(s.s(a, b), W - 110)}</div>${ln([t('Frage:', 16)], 6)}${write(1, W - 30, `Die eigene Rechenfrage: jede Frage, die man mit den Zahlen ${a} und ${b} ausrechnen kann (zum Beispiel: ${s.q}), mit passender Rechnung und Antwort.`)}${ln([t('Rechnung und Antwort:', 16)], 6)}${write(1, W - 30, '')}`);
    }
  } else {
    html += part('Welche Geschichte passt zur Aufgabe? Kreuze an. Rechne.');
    const s = sits[0], [a, b] = sitNums(rng, s), res = s.op === '+' ? a + b : a - b;
    const other = sits.find((x) => x.op !== s.op && x !== s);
    let a2, b2; do { [a2, b2] = sitNums(rng, s); } while (a2 === a || b2 === b);
    const sameOp = sits.find((x) => x.op === s.op && x !== s);
    const opts = [s.s(a, b), other.s(a, b), sameOp.s(a2, b2)];
    const pos = rng.int(0, 2), o = opts.slice(1); o.splice(pos, 0, opts[0]);
    html += cardAuto(`${ln([eq(`${a} ${s.op === '+' ? '+' : M} ${b} =`, 21), ans(res, { calc: `${a}${s.op === '+' ? '+' : '-'}${b}` })], 8)}${pick(o.map((x) => ({ html: KIT.sent(x, W - 90), text: x })), pos, { kind: 'tick', vertical: true, optRow: true, gap: 6, calc: `story:${a}${s.op}${b}` })}`);
    const s2 = sits[3], [c, d] = sitNums(rng, s2), r2 = s2.op === '+' ? c + d : c - d;
    html += part('Welche Frage kannst du ausrechnen? Kreise ja oder nein ein. Rechne.');
    html += cardAuto(`<div style="display:flex;align-items:center;gap:12px">${pic(s2.p, 48)}${KIT.sent(s2.s(c, d), W - 110)}</div>${questionsBlock(rng, s2, c, d, 2, rng.int(0, 2))}${rechnung(c, d, s2.op, r2, s2.unit)}${ln([t('Antwortsatz:', 16)], 6)}${write(1, W - 30, 'Der Antwortsatz: ein ganzer Satz mit der Zahl aus der Rechnung, zum Beispiel: ' + s2.ans(r2))}`);
    const e = rng.int(21, 49), f = rng.int(11, 29), op = rng.pick(['+', M]);
    html += part(`Erfinde eine eigene Sachaufgabe zu ${e} ${op} ${f}. Schreibe eine Frage dazu.`);
    html += `<div style="display:flex;flex-direction:column;gap:2px">${write(2, W, `Die eigene Sachaufgabe zu ${e} ${op} ${f}: eine Geschichte mit diesen beiden Zahlen und eine Frage, die man mit ${e} ${op} ${f} = ${op === '+' ? e + f : e - f} beantwortet. Jede passende Geschichte zählt: ${op === '+' ? 'dazukommen oder zusammenlegen (… und … zusammen)' : 'wegnehmen, vergleichen (… mehr als …) oder ergänzen (… fehlen noch …)'}.`)}</div>`;
  }
  const ex = teacher('Rechenfragen finden und Sachaufgaben erfinden', 'Nicht jede Frage kann man ausrechnen. Die Kinder entscheiden, welche Fragen die Zahlen der Geschichte beantworten, rechnen sie aus und erfinden eigene Rechenfragen und Sachaufgaben.',
    'Besprechen Sie bei den Fragen mit „nein“, warum man sie nicht ausrechnen kann (die Geschichte sagt nichts darüber). Die Rechnung steht im Lösungsteil; der Antwortsatz kann frei formuliert sein.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-962 Wege im Plan */
const LAND = [['miscellaneous/house', 'Haus'], ['christmas/church', 'Kirche'], ['toys/slide', 'Rutsche'], ['toys/swing', 'Schaukel'], ['toys/sandbox', 'Sandkasten'], ['furniture/bench', 'Bank'], ['camping/tent', 'Zelt'], ['around the house/mailbox', 'Briefkasten']];
const DIRW = { r: 'nach rechts', l: 'nach links', o: 'nach oben', u: 'nach unten' };
const DIRA = { r: '→', l: '←', o: '↑', u: '↓' };
const inGrid = (cells, cols, rows) => cells.every(([c, r]) => c >= 0 && r >= 0 && c < cols && r < rows);
function landPlan(rng, cols, rows, n, avoid = []) {
  const taken = new Set(avoid.map((x) => x.join(','))), lm = [];
  for (const [p, name] of rng.shuffle(LAND).slice(0, n)) { let c; do { c = [rng.int(0, cols - 1), rng.int(0, rows - 1)]; } while (taken.has(c.join(','))); taken.add(c.join(',')); lm.push({ p, name, c }); }
  return lm;
}
const cellsOf = (lm) => Object.fromEntries(lm.map((x) => [x.c.join(','), { src: K.src(x.p), pic: x.p }]));
const describe = (moves) => moves.map(([d, k]) => `${k} ${k === 1 ? 'Kästchen' : 'Kästchen'} ${DIRW[d]}`).join(', dann ');
MODES.wegeplan = (lv, rng) => {
  const cols = 7, rows = 5;
  let html = '';
  let start, lm, items;
  // a plan where every asked way ends on a different landmark and passes no other landmark
  for (let k = 0; k < 400; k++) {
    start = [rng.int(0, cols - 1), rng.int(0, rows - 1)];
    lm = landPlan(rng, cols, rows, 6, [start]);
    const at = new Map(lm.map((x) => [x.c.join(','), x]));
    items = [];
    for (const target of rng.shuffle(lm)) {
      const dx = target.c[0] - start[0], dy = target.c[1] - start[1];
      if (!dx || !dy) continue;
      const moves = [[dx > 0 ? 'r' : 'l', Math.abs(dx)], [dy > 0 ? 'u' : 'o', Math.abs(dy)]];
      if (rng.int(0, 1)) moves.reverse();
      const cells = C.walk(start, moves).slice(1, -1);
      if (cells.some((c) => at.has(c.join(',')))) continue;
      items.push({ target, moves });
      if (items.length === 3) break;
    }
    if (items.length === 3) break;
  }
  if (items.length < 3) throw new Error('math-de-c2: no plan');
  const planSvg = (s, path) => fig(A.plan(cols, rows, s, { cells: cellsOf(lm), start, path }));
  const names = lm.map((x) => x.name);
  const nameOpts = (right) => { const o = rng.shuffle(names.filter((x) => x !== right)).slice(0, 2); const p = rng.int(0, 2); o.splice(p, 0, right); return { o, p }; };
  const walkCalc = (it) => `walk:${start.join(',')}:${it.moves.map(([d, k]) => d + k).join('')}`;
  if (lv === 1) {
    html += part('Starte bei S. Geh die Pfeile. Wo kommst du an? Kreise ein.');
    html += card(planSvg(56, null), 6 * 56 - 6, 'justify-content:center');
    html += items.slice(0, 2).map((it) => { const { o, p } = nameOpts(it.target.name); return card(`${ln(it.moves.map(([d, k]) => `<span class="mc-eq" data-dk-box style="font-size:19px;line-height:25px;border:2px solid #3A3530;border-radius:7px;padding:2px 8px">${k} ${DIRA[d]}</span>`), 8)}<div style="flex:1"></div>${pick(o, p, { calc: walkCalc(it) })}`, 62); }).join('');
    html += part('Wie weit ist es von S zum Ziel? Schreibe die Zahlen zu den Pfeilen.');
    const it = items[2];
    html += card(ln([t(`Von S zum Ziel „${it.target.name}“:`, 16), ...it.moves.map(([d, k]) => ln([ans(k, { calc: `dist:${start.join(',')}:${it.target.c.join(',')}:${d}` }), t(DIRA[d], 20)], 4))], 12), 62);
    note(`Ein freier Weg zu jedem Ziel geht nur über Kästchen ohne Bild; zum Ziel „${it.target.name}“ sind es ${it.moves.map(([d, k]) => `${k} Kästchen ${DIRW[d]}`).join(' und ')}.`);
  } else if (lv === 2) {
    html += part('Lies den Weg. Wo kommst du an? Kreise ein.');
    const nRead = lv === 3 ? 1 : 2;
    html += card(planSvg(lv === 3 ? 40 : 52, null), 5 * (lv === 3 ? 40 : 52) + 12, 'justify-content:center');
    html += items.slice(0, nRead).map((it) => { const { o, p } = nameOpts(it.target.name); return card(`${KIT.sent(`Geh ${describe(it.moves)}.`, 280)}<div style="flex:1"></div>${pick(o, p, { calc: walkCalc(it) })}`, 66); }).join('');
    // a drawn way and three descriptions
    const it = items[2], path = C.walk(start, it.moves);
    const right = `Geh ${describe(it.moves)}.`;
    const w1 = `Geh ${describe(it.moves.map(([d, k]) => [d, k + (k > 1 ? -1 : 1)]))}.`;
    const flip = { r: 'l', l: 'r', o: 'u', u: 'o' };
    const w2 = `Geh ${describe([[flip[it.moves[0][0]], it.moves[0][1]], it.moves[1]])}.`;
    const pos = rng.int(0, 2), o = [w1, w2]; o.splice(pos, 0, right);
    html += part(`Welcher Satz beschreibt den roten Weg zum Ziel „${it.target.name}“? Kreuze an.`);
    html += card(`${planSvg(36, path)}<div style="flex:1">${pick(o.map((x) => ({ html: KIT.sent(x, 330), text: x })), pos, { kind: 'tick', vertical: true, optRow: true, gap: 8, calc: `describe:${it.moves.map(([d, k]) => d + k).join('')}` })}</div>`, 5 * 36 + 20);
  } else {
    // Level 3: ways told with landmarks ("an der Bank vorbei, bis zur Rutsche"), then the way back
    const FEM = new Set(['Kirche', 'Rutsche', 'Schaukel', 'Bank']);
    const am = (n) => (FEM.has(n) ? `an der ${n}` : `am ${n}`), zum = (n) => (FEM.has(n) ? `zur ${n}` : `zum ${n}`);
    const V = { r: [1, 0], l: [-1, 0], o: [0, -1], u: [0, 1] }, PERP = { r: ['o', 'u'], l: ['o', 'u'], o: ['r', 'l'], u: ['r', 'l'] };
    let S, L3, ways;
    for (let k = 0; k < 3000; k++) {
      S = [rng.int(0, cols - 1), rng.int(0, rows - 1)];
      L3 = landPlan(rng, cols, rows, 7, [S]);
      const at = new Map(L3.map((x) => [x.c.join(','), x]));
      ways = [];
      for (const d1 of rng.shuffle(['r', 'l', 'o', 'u'])) {
        // leg 1: the first landmark in this direction is passed, the second one is where you stop
        let c = S.slice(), hit = [], k1 = 0;
        while (hit.length < 2) { c = [c[0] + V[d1][0], c[1] + V[d1][1]]; k1++; if (!inGrid([c], cols, rows)) break; if (at.has(c.join(','))) hit.push(at.get(c.join(','))); }
        if (hit.length < 2) continue;
        for (const d2 of rng.shuffle(PERP[d1].slice())) {
          // leg 2: k2 boxes over empty boxes to a landmark
          let e = hit[1].c.slice(), k2 = 0, T = null;
          for (;;) { e = [e[0] + V[d2][0], e[1] + V[d2][1]]; k2++; if (!inGrid([e], cols, rows)) break; if (at.has(e.join(','))) { T = at.get(e.join(',')); break; } }
          if (T && T !== hit[0] && !ways.some((w) => w.T === T || w.d1 === d1)) { ways.push({ d1, k1, pass: hit[0], stop: hit[1], d2, k2, T }); break; }
        }
        if (ways.length === 2) break;
      }
      if (ways.length === 2) break;
    }
    if (!ways || ways.length < 2) throw new Error('math-de-c2: no landmark plan');
    lm = L3; start = S;
    html += part('Lies den Weg. Wo bist du? Kreise ein.');
    html += card(fig(A.plan(cols, rows, 37, { cells: cellsOf(L3), start: S, path: null })), 5 * 37 + 12, 'justify-content:center');
    const nm = L3.map((x) => x.name);
    html += ways.map((w) => {
      const o = rng.shuffle(nm.filter((x) => x !== w.T.name)).slice(0, 2), p = rng.int(0, 2); o.splice(p, 0, w.T.name);
      const txt = `Geh ${DIRW[w.d1]}, ${am(w.pass.name)} vorbei, bis ${zum(w.stop.name)}. Dann geh ${w.k2} Kästchen ${DIRW[w.d2]}.`;
      return card(`${KIT.sent(txt, 290)}<div style="flex:1"></div>${pick(o, p, { gap: 8, calc: `lmwalk:${S.join(',')}:${w.d1}:${w.pass.name}:${w.stop.name}:${w.d2}${w.k2}` })}`, 84);
    }).join('');
    // the way back: the same way, last part first, every direction turned round
    const w = ways[0], flip = { r: 'l', l: 'r', o: 'u', u: 'o' };
    const say = (mv) => `Geh ${describe(mv)}.`;
    const right = say([[flip[w.d2], w.k2], [flip[w.d1], w.k1]]);
    const wr = [say([[w.d2, w.k2], [w.d1, w.k1]]), say([[flip[w.d2], w.k2], [w.d1, w.k1]])];
    const pos = rng.int(0, 2); wr.splice(pos, 0, right);
    html += part(`Du bist ${am(w.T.name)}. Wie gehst du denselben Weg zurück zu S? Kreuze an.`);
    html += card(`<div style="flex:1">${pick(wr.map((x) => ({ html: KIT.sent(x, W - 80), text: x })), pos, { kind: 'tick', vertical: true, optRow: true, gap: 8, calc: `back:${w.d1}${w.k1}${w.d2}${w.k2}` })}</div>`, 112);
    html += part('Zeichne eine Skizze von deinem Schulweg. Beschreibe ihn: rechts, links, geradeaus, vorbei an …');
    html += draw(W, 84, '', 'Die Schulweg-Skizze und der Satz dazu: jede Skizze mit Start (Zuhause) und Ziel (Schule) und ein paar Orientierungspunkten zählt; der Satz nutzt Richtungswörter (rechts, links, geradeaus, vorbei an …).');
  }
  const ex = teacher('Wege im Plan: gehen und beschreiben', 'Im Plan sieht man alles von oben. Die Kinder gehen Wege nach Pfeilen und Sätzen, beschreiben Wege mit Richtung und Anzahl der Kästchen und zeichnen eigene Wege.',
    'Im Plan bedeuten „nach oben“ und „nach unten“ die Richtung auf dem Blatt. Gehen Sie vorher einen Weg auf einem Bodenraster (Fliesen im Flur) und beschreiben Sie ihn gemeinsam.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-963 Strecke, Gerade, Strahl; parallel und senkrecht */
const LK = ['Strecke', 'Gerade', 'Strahl'];
function randomLine(rng, w, h) {
  for (;;) {
    const p1 = [rng.int(28, w * 0.42), rng.int(18, h - 18)], p2 = [rng.int(w * 0.58, w - 34), rng.int(18, h - 18)];
    if (Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) > w * 0.38) return rng.int(0, 1) ? [p1, p2] : [p2, p1];
  }
}
MODES.linien = (lv, rng) => {
  let html = '';
  if (lv === 1) {
    html += part('Strecke, Gerade oder Strahl? Kreise ein.');
    let kinds; do { kinds = Array.from({ length: 6 }, () => rng.pick(LK)); } while (new Set(kinds).size < 3 || run3(kinds));
    const cells = kinds.map((k, i) => { const [p1, p2] = randomLine(rng, 190, 86); return `${fig(A.lineFig(k, p1, p2, 190, 86, ['DEFGHJKLMNPR'[2 * i], 'DEFGHJKLMNPR'[2 * i + 1]]))}<div style="flex:1"></div>${pick(LK, LK.indexOf(k), { vertical: true, gap: 6, calc: `line:${k}` })}`; });
    html += grid(cells, 2, 128);
    html += part('Zeichne mit dem Lineal: eine Strecke von A nach B und einen Strahl, der bei C anfängt.');
    html += `<div data-mc-open="1" style="display:flex">${fig(A.karo(26, 7, 25, { dots: [[3, 3, 'A'], [11, 4, 'B'], [16, 5, 'C']] }))}</div>`;
    note('Die Zeichnung: die Strecke genau von A bis B; der Strahl beginnt bei C und läuft bis an den Rand weiter; jede Richtung zählt.');
  } else if (lv === 2) {
    html += part('Wie liegen die Linien zueinander? Kreise ein.');
    const REL = ['parallel', 'senkrecht', 'schraeg'], LAB = { parallel: 'parallel', senkrecht: 'senkrecht', schraeg: 'keins von beiden' };
    let rels; do { rels = Array.from({ length: 4 }, () => rng.pick(REL)); } while (new Set(rels).size < 3);
    const cells = rels.map((r) => `${fig(A.linePair(r, rng.int(0, 170), 140, 106, rng.pick([40, 55, 130])))}<div style="flex:1"></div>${pick(REL.map((x) => LAB[x]), REL.indexOf(r), { vertical: true, gap: 6, calc: `rel:${r}` })}`);
    html += grid(cells, 2, 128);
    html += part('Falte ein Blatt zweimal: Das ist dein Faltwinkel. Welcher Winkel ist ein rechter Winkel? Kreuze an.');
    const it = 2, pc = positions(rng, it, 3);
    for (let i = 0; i < it; i++) {
      const wrong = rng.shuffle([45, 60, 120, 135]).slice(0, 2), degs = wrong.slice(); degs.splice(pc[i], 0, 90);
      const rot = rng.int(0, 60);
      html += card(pick(degs.map((d) => ({ html: fig(A.angleFig(d, rot + rng.int(-10, 10), 130, 92)), text: d + '°' })), pc[i], { kind: 'tick', gap: 60, calc: 'angle:90' }), 136, 'justify-content:center');
    }
  } else {
    html += part('Was passt? Kreise das richtige Wort ein.');
    // neutral sentences ("Diese Linie …"): no pronoun or article gives the word away; the line words go with line words, the position words with position words
    const DEF = [['Diese Linie hat zwei Endpunkte.', 'Strecke'], ['Diese Linie hat einen Anfangspunkt, aber kein Ende.', 'Strahl'], ['Diese Linie hat keinen Anfang und kein Ende.', 'Gerade'], ['Zwei Geraden, die sich nie schneiden, sind …', 'parallel'], ['Zwei Geraden, die sich im rechten Winkel schneiden, sind …', 'senkrecht']];
    const NOUNS = ['Strecke', 'Gerade', 'Strahl'], ADJ = ['parallel', 'senkrecht', 'gleich lang'];
    for (const [d, w] of rng.shuffle(DEF)) {
      const others = rng.shuffle((NOUNS.includes(w) ? NOUNS : ADJ).filter((x) => x !== w)), p = rng.int(0, 2); others.splice(p, 0, w);
      html += card(`${KIT.sent(d, 270)}<div style="flex:1"></div>${pick(others, p, { calc: `term:${w}` })}`, 62);
    }
    // Klasse 2: along the grid lines (g lies on a grid line), checked with the Faltwinkel; the Geodreieck comes in Klasse 3
    const gy = rng.int(4, 6), px = rng.int(3, 9), py = rng.pick([1, 2, gy + 2]), qx = rng.int(14, 22);
    html += part('Zeichne entlang der Kästchenlinien: eine Parallele zu g durch P und eine Senkrechte zu g durch Q.');
    html += `<div data-mc-open="1" style="display:flex">${fig(A.karo(26, 9, 25, { figures: [{ pts: [[1, gy], [25, gy]], closed: false, colour: A.T.ink }], dots: [[px, py, 'P'], [qx, gy, 'Q']] }).replace('</svg>', A.txt(24.4 * 25, (gy - 0.4) * 25, 'g', 16) + '</svg>'))}</div>`;
    note('Die Zeichnung: die Parallele geht durch P auf einer Kästchenlinie und bleibt überall gleich weit von g entfernt; die Senkrechte geht durch Q senkrecht nach oben oder unten (mit dem Faltwinkel geprüft).');
  }
  const ex = teacher('Strecke, Gerade, Strahl: parallel und senkrecht', 'Eine Strecke hat zwei Endpunkte, ein Strahl einen Anfangspunkt und kein Ende, eine Gerade weder Anfang noch Ende (sie läuft bis an den Rand weiter). Zwei Linien sind parallel, wenn sie überall gleich weit auseinander sind, und senkrecht zueinander, wenn sie einen rechten Winkel bilden.',
    'Den rechten Winkel prüfen die Kinder mit dem Faltwinkel (ein zweimal gefaltetes Blatt). Suchen Sie parallele und senkrechte Kanten im Klassenzimmer.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-964 Formen und Muster auf Karopapier */
const rectPts = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const triPts = (x, y, w, h) => [[x, y + h], [x + w, y + h], [x, y]];
MODES.karo = (lv, rng) => {
  let html = '';
  const s = 22;
  if (lv === 1) {
    html += part('Wie geht das Muster weiter? Kreuze die nächste Figur an.');
    const SH = { q: (x) => rectPts(x, 1, 2, 2), r: (x) => rectPts(x, 1, 3, 2), d: (x) => triPts(x, 1, 2, 2), k: (x) => rectPts(x, 2, 1, 1) };
    const FILL = { q: '#BFD8F0', r: '#F3C9C2', d: '#C9E3C3', k: '#F4D79A' };
    const WID = { q: 2, r: 3, d: 2, k: 1 };
    // the four answers are four different figures (never the same key four times)
    const pos = positions(rng, 4, 3), nx = rng.shuffle(Object.keys(SH));
    for (let i = 0; i < 4; i++) {
      const rest = rng.shuffle(Object.keys(SH).filter((k) => k !== nx[i])), kinds = [rest[0], nx[i], rest[1], rest[2]], unit = i % 2 ? [kinds[0], kinds[1], kinds[1]] : [kinds[0], kinds[1]];
      const seq = Array.from({ length: 5 }, (_, j) => unit[j % unit.length]);
      let x = 1; const figs = seq.map((k) => { const f = { pts: SH[k](x), fill: FILL[k] }; x += WID[k] + 1; return f; });
      const next = unit[seq.length % unit.length], other = kinds.filter((k) => k !== next).slice(0, 2);
      const o = other.slice(); o.splice(pos[i], 0, next);
      html += card(`${fig(A.karo(x + 2, 4, 15, { figures: figs }))}<div style="flex:1"></div>${pick(o.map((k) => ({ html: fig(A.karo(WID[k] + 2, 4, 13, { figures: [{ pts: SH[k](1), fill: FILL[k] }] })), text: { q: 'Quadrat', r: 'Rechteck', d: 'Dreieck', k: 'kleines Quadrat' }[k] })), pos[i], { kind: 'tick', gap: 10, wrap: 'flex-wrap:nowrap', calc: `seq:${seq.join('')}:${o.join('')}` })}`, 106, 'padding:0 12px');
    }
    html += part('Zeichne das Muster weiter: noch drei Figuren.');
    html += `<div data-mc-open="1" style="display:flex">${fig(A.karo(30, 5, s, { figures: [{ pts: rectPts(1, 1, 2, 2), fill: '#BFD8F0' }, { pts: triPts(4, 1, 2, 2), fill: '#C9E3C3' }, { pts: rectPts(7, 1, 2, 2), fill: '#BFD8F0' }, { pts: triPts(10, 1, 2, 2), fill: '#C9E3C3' }] }))}</div>`;
    note('Das weitergezeichnete Muster: Quadrat, Dreieck, Quadrat (je 2 Kästchen breit, mit 1 Kästchen Abstand).');
  } else if (lv === 2) {
    html += part('Wie lang und wie breit ist die Figur? Zähle die Kästchen.');
    const cells = [], seenR = new Set();
    for (let i = 0; i < 4; i++) {
      let w, h; do { w = rng.int(2, 7); h = rng.int(1, 4); } while ((w === h && i % 2) || seenR.has(w + 'x' + h)); seenR.add(w + 'x' + h); // every figure once
      cells.push(`<div style="display:flex;align-items:center;gap:12px">${fig(A.karo(9, 6, 22, { figures: [{ pts: rectPts(1, Math.floor((5 - h) / 2), w, h), fill: '#BFD8F0' }] }))}<div style="display:flex;flex-direction:column;gap:6px">${ln([t('lang:', 15), ans(w, { calc: `len:${w}` })], 6)}${ln([t('breit:', 15), ans(h, { calc: `wid:${h}` })], 6)}</div></div>`);
    }
    html += grid(cells, 2, 156);
    const q = rng.int(2, 4), rw = rng.int(4, 6), rh = rng.int(2, 3);
    html += part(`Zeichne ein Quadrat mit ${q} Kästchen Seitenlänge und ein Rechteck, ${rw} Kästchen lang und ${rh} Kästchen breit.`);
    html += `<div data-mc-open="1" style="display:flex">${fig(A.karo(30, 9, s))}</div>`;
    note(`Die zwei Figuren: ein Quadrat ${q} × ${q} Kästchen und ein Rechteck ${rw} × ${rh} Kästchen (auch hochkant), mit dem Lineal auf den Linien.`);
  } else {
    html += part('Welche Figur ist genau abgezeichnet? Kreuze an.');
    const pos = positions(rng, 2, 3), bases = rng.shuffle([[[0, 0], [3, 0], [3, 1], [5, 1], [5, 3], [0, 3]], [[0, 0], [2, 0], [2, 2], [4, 2], [4, 4], [0, 4]], [[1, 0], [3, 0], [4, 2], [3, 4], [1, 4], [0, 2]], [[0, 0], [4, 0], [4, 2], [2, 4], [0, 4]]]);
    for (let i = 0; i < 2; i++) {
      const base = bases[i];
      const sh = (pts) => pts.map(([x, y]) => [x + 1, y + 1]);
      const v = rng.int(1, base.length - 1);
      const w1 = base.map((p, j) => (j === v ? [p[0] + 1, p[1]] : p)), w2 = base.map((p, j) => (j === (v + 2) % base.length ? [p[0], p[1] + (p[1] > 1 ? -1 : 1)] : p));
      const o = [w1, w2]; o.splice(pos[i], 0, base);
      html += card(`<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${t('Vorlage', 14)}${fig(A.karo(7, 6, 16, { figures: [{ pts: sh(base), fill: '#F3C9C2' }] }))}</div><div style="flex:1"></div>${pick(o.map((pts, j) => ({ html: fig(A.karo(7, 6, 16, { figures: [{ pts: sh(pts), fill: '#BFD8F0' }] })), text: `Figur ${j + 1}` })), pos[i], { kind: 'tick', gap: 14, wrap: 'flex-wrap:nowrap', calc: 'copy' })}`, 160);
    }
    html += part('Zeichne die Figur genau ab. Erfinde dann ein eigenes Muster und schreibe die Regel auf.');
    const base = [[1, 1], [4, 1], [4, 3], [6, 3], [6, 5], [1, 5]];
    html += `<div data-mc-open="1" style="display:flex;gap:10px">${fig(A.karo(8, 7, 20, { figures: [{ pts: base, fill: '#F3C9C2' }] }))}${fig(A.karo(23, 7, 20))}</div>`;
    html += write(1, W, '');
    note('Die abgezeichnete Figur: dieselben Seitenlängen in Kästchen (3, 2, 2, 2, 5, 4), an beliebiger Stelle. Das eigene Muster: jedes Muster, das sich nach einer Regel wiederholt, mit dieser Regel in Worten.');
  }
  const ex = teacher('Formen und Muster auf Karopapier', 'Auf Karopapier zeichnen die Kinder Figuren genau: Sie zählen Kästchen für Länge und Breite, zeichnen mit dem Lineal auf den Linien, setzen Muster fort und zeichnen ab.',
    'Achten Sie auf saubere Ecken (genau auf dem Kreuzungspunkt) und auf das Lineal. Beim Abzeichnen hilft es, erst die Eckpunkte als Punkte zu setzen.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-965 Ansichten: Wer sieht was? */
const KNAME = { wuerfel: 'Würfel', kugel: 'Kugel', kegel: 'Kegel', zylinder: 'Zylinder', quader: 'Quader', pyramide: 'Pyramide', prisma: 'Prisma' };
const VIEWKEY = { o: { kugel: 'kreis', zylinder: 'kreis', kegel: 'kreispunkt', wuerfel: 'quadrat', quader: 'rechteck', pyramide: 'quadratx' }, f: { kugel: 'kreis', zylinder: 'hochrechteck', kegel: 'dreieck', pyramide: 'dreieck', wuerfel: 'quadrat', quader: 'rechteck' } };
const CHILDREN = ['Mia', 'Ben', 'Lea', 'Tom', 'Emma', 'Paul', 'Ella', 'Finn'];
/** the words for the views in the Lösung */
const VIEWWORD = { kreis: 'Kreis', kreispunkt: 'Kreis mit Punkt', quadrat: 'Quadrat', rechteck: 'Rechteck', quadratx: 'Quadrat mit Kreuz', hochrechteck: 'hohes Rechteck', dreieck: 'Dreieck' };
MODES.ansichten = (lv, rng) => {
  let html = '';
  if (lv === 1) {
    const usedN = [];
    for (let r = 0; r < 2; r++) {
      let objs, V;
      for (;;) {
        const kinds = rng.shuffle(['wuerfel', 'kugel', 'kegel', 'zylinder']).slice(0, 3), xs = rng.shuffle([0, 1, 2]), ys = rng.shuffle([0, 1, 2]);
        objs = kinds.map((k, i) => ({ kind: k, x: xs[i], y: ys[i] })); V = C.tableViews(objs);
        const ks = Object.values(V).map((v) => v.join(','));
        if (new Set(ks).size === 4) break;
      }
      // the second table has other children (no name sits at both tables)
      const nm = rng.shuffle(CHILDREN.filter((x) => !usedN.includes(x))).slice(0, 4); usedN.push(...nm); const names = { N: nm[0], S: nm[1], W: nm[2], E: nm[3] };
      const sides = rng.shuffle(['N', 'S', 'W', 'E']).slice(0, 3);
      html += part(r === 0 ? 'Vier Kinder sitzen am Tisch. Wer hat welches Foto gemacht? Kreise den Namen ein.' : 'Noch ein Tisch: Wer hat das Foto gemacht?');
      const rowsH = sides.map((sd) => { const o = rng.shuffle(nm.filter((x) => x !== names[sd])).slice(0, 2), p = rng.int(0, 2); o.splice(p, 0, names[sd]); return ln([fig(A.photo(V[sd], 36)), pick(o, p, { calc: `view:${sd}` })], 12, 'flex-wrap:nowrap'); }).join('');
      html += card(`${fig(A.tableTop(objs, names, 220))}<div style="display:flex;flex-direction:column;gap:12px">${rowsH}</div>`, 240, 'gap:18px');
      if (r === 1) { const opp = { N: 'S', S: 'N', W: 'E', E: 'W' }, sd = rng.pick(['N', 'S', 'W', 'E']); html += part(`Wer sitzt ${names[sd]} gegenüber? Kreise ein.`); const o = rng.shuffle(nm.filter((x) => x !== names[sd])); html += card(pick(o, o.indexOf(names[opp[sd]]), { calc: `opp:${sd}` }), 64); }
    }
  } else if (lv === 2) {
    const items = [];
    for (const dirn of ['f', 'o']) for (const k of rng.shuffle(['wuerfel', 'quader', 'kugel', 'zylinder', 'kegel', 'pyramide']).slice(0, 3)) items.push([k, dirn]);
    const pos = positions(rng, items.length, 3);
    html += part('Wie sieht der Körper von vorne aus? Kreuze an.');
    const cellsF = [], cellsO = [];
    // the items of each part are made after its heading (they take its number)
    const mk = ([k, dirn], i) => {
      const key = VIEWKEY[dirn][k];
      const others = rng.shuffle(Object.keys(VIEWKEY[dirn]).filter((x) => VIEWKEY[dirn][x] !== key));
      const ds = []; for (const o of others) if (!ds.some((d) => VIEWKEY[dirn][d] === VIEWKEY[dirn][o])) ds.push(o);
      const o = ds.slice(0, 2); o.splice(pos[i], 0, k);
      const cell = `${fig(A.solid(k, 64))}${t('→', 18)}${pick(o.map((x) => ({ html: fig(A.solidView(x, dirn, 50)), text: VIEWWORD[VIEWKEY[dirn][x]] })), pos[i], { kind: 'tick', gap: 8, calc: `sview:${dirn}:${k}` })}`;
      (dirn === 'f' ? cellsF : cellsO).push(cell);
    };
    items.forEach((x, i) => { if (x[1] === 'f') mk(x, i); });
    html += grid(cellsF, 1, 96);
    html += part('Wie sieht der Körper von oben aus? Kreuze an.');
    items.forEach((x, i) => { if (x[1] === 'o') mk(x, i); });
    html += grid(cellsO, 1, 96);
  } else {
    html += part('Sieh dir das Würfelgebäude an. Welche Ansicht passt? Kreuze an.');
    for (let r = 0; r < 2; r++) {
      let H; for (;;) { H = Array.from({ length: 2 }, () => Array.from({ length: 3 }, () => rng.int(0, 3))); if (C.allVisible(H) && C.cubeCount(H) >= 5 && H[1].some((x) => x) && new Set(C.buildingViews(H).front).size > 1) break; }
      const V = C.buildingViews(H), b = A.building(H, 22);
      const dirs = [['front', 'von vorne'], ['right', 'von rechts'], ['top', 'von oben']];
      const pos = positions(rng, 3, 3);
      const rowsH = dirs.map(([d, lab], i) => {
        const right = d === 'top' ? V.top : V[d];
        const enc = (x) => JSON.stringify(x);
        const wrongs = [];
        const mut = () => { if (d === 'top') { const m = right.map((row) => row.slice()); const rr = rng.int(0, m.length - 1), cc = rng.int(0, m[0].length - 1); m[rr][cc] = 1 - m[rr][cc]; return m; } const m = right.slice(); const j = rng.int(0, m.length - 1); m[j] = Math.max(0, Math.min(3, m[j] + rng.pick([-1, 1]))); return m; };
        for (let k = 0; k < 50 && wrongs.length < 2; k++) { const m = mut(); if (enc(m) !== enc(right) && !wrongs.some((w) => enc(w) === enc(m)) && (d === 'top' ? m.flat().some((x) => x) : m.some((x) => x))) wrongs.push(m); }
        const o = wrongs.slice(0, 2); o.splice(pos[i], 0, right);
        // the drawing carries its view for the gate; the Lösung names the picture by its place ("2. Bild von links")
        const view = (v) => (d === 'top' ? fig(A.planGrid(v, 18, true)) : fig(A.sideView(v, 18))).replace('<svg', `<svg data-mc-view="${esc(enc(v))}"`);
        return ln([t(lab + ':', 15, 'width:92px'), pick(o.map((v, j) => ({ html: view(v), text: `${j + 1}. Bild von links` })), pos[i], { kind: 'tick', gap: 14, calc: `bview:${d}:${H.map((x) => x.join('')).join('/')}` })], 10);
      }).join('');
      html += card(`${fig(b.svg)}<div style="display:flex;flex-direction:column;gap:10px">${rowsH}</div>`, 286, 'gap:24px');
    }
  }
  const ex = teacher('Ansichten: Wer sieht was?', 'Von jeder Seite sieht man dieselben Dinge anders: andere Reihenfolge, andere Formen. Die Kinder ordnen Fotos den Plätzen am Tisch zu und finden die Ansichten von Körpern und Würfelgebäuden.',
    lv === 1 ? 'Stellen Sie die drei Körper wirklich auf einen Tisch; die Kinder setzen sich an die vier Seiten und vergleichen, was sie sehen. Wer gegenübersitzt, sieht die Reihenfolge umgekehrt.' : 'Bauen Sie die Gebäude mit Steckwürfeln nach und schauen Sie mit den Kindern auf Augenhöhe von vorne, von rechts und von oben. Von rechts gesehen ist links die Vorderseite.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-966 Würfel, Quader und andere Körper */
const POLY = { wuerfel: [8, 12, 6], quader: [8, 12, 6], pyramide: [5, 8, 5], prisma: [6, 9, 5] };
MODES.koerper = (lv, rng) => {
  let html = '';
  if (lv === 1) {
    html += part('Zähle die Ecken, die Kanten und die Flächen.');
    const ks = rng.shuffle(['wuerfel', 'quader', 'pyramide', 'prisma']);
    const rows = [['Körper', 'Ecken', 'Kanten', 'Flächen']].concat(ks.map((k) => [`<div style="display:flex;align-items:center;gap:8px;padding-left:6px">${fig(A.solid(k, 62))}${t(KNAME[k] || 'Prisma', 16)}</div>`, ...POLY[k].map((v, j) => `<div style="display:flex;justify-content:center">${ans(v, { calc: `poly:${k}:${j}` })}</div>`)]));
    html += table(rows, { colW: [250, 130, 130, 130], rowH: 86 });
    html += part('Welche Körper können rollen? Kreuze alle an.');
    const all = rng.shuffle(['wuerfel', 'kugel', 'zylinder', 'quader', 'kegel', 'pyramide']);
    const flags = all.map((k) => (['kugel', 'zylinder', 'kegel'].includes(k) ? '1' : '0')).join('');
    KIT.page().keys.push(['2a', 'Kugel, Zylinder, Kegel']);
    html += `<div data-c3-item="2a" data-c3-multi="1" data-c3-key="${flags}" data-mc-calc="roll:${all.join(',')}" style="display:flex;gap:10px;width:${W}px">${all.map((k) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${Math.floor((W - 50) / 6)}px;height:120px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 0">${fig(A.solid(k, 58))}${K.opt('', ['kugel', 'zylinder', 'kegel'].includes(k), '', 22).replace('data-c3-opt=""', `data-c3-opt="${KNAME[k]}"`)}</div>`).join('')}</div>`;
  } else if (lv === 2) {
    html += part('Stimmt das? Kreise ein.');
    const BANK = [['Jeder Würfel ist ein Quader.', true], ['Jeder Quader ist ein Würfel.', false], ['Ein Würfel hat 6 gleich große Flächen.', true], ['Ein Quader hat 8 Ecken.', true], ['Ein Würfel hat 6 Ecken.', false], ['Ein Würfel hat 10 Kanten.', false], ['Bei einem Quader sind gegenüberliegende Flächen immer gleich groß.', true], ['Eine Kugel hat eine Ecke.', false]];
    html += cardAuto(pickStatements(rng, BANK, 4).map(([s, tr]) => tf(s, tr, 440)).join(''));
    html += part('Ein Kantenmodell aus Stäben und Knetkugeln.');
    const l = rng.int(5, 9), b = rng.int(2, 4), h = rng.int(2, 4) === b ? b + 1 : rng.int(2, 4);
    html += cardAuto(`${ln([fig(A.solid('quader', 92)), KIT.sent(`Tim baut einen Quader: ${l} cm lang, ${b} cm breit und ${h} cm hoch.`, 420)], 14)}${ln([t('Wie viele Knetkugeln braucht er?', 16), ans(8, { calc: 'poly:quader:0' })], 8)}${ln([t('Wie viele Stäbe braucht er insgesamt?', 16), ans(12, { calc: 'poly:quader:1' })], 8)}${ln([t(`Wie viele Stäbe sind ${l} cm lang?`, 16), ans(4, { calc: '12/3' })], 8)}${ln([t('Wie viele Stäbe braucht ein Würfel?', 16), ans(12, { calc: 'poly:wuerfel:1' })], 8)}`);
  } else {
    html += part('Welcher Körper ist es? Kreuze an.');
    const Q = [['Ich habe 5 Flächen und 5 Ecken.', 'pyramide'], ['Ich habe 6 Ecken und 9 Kanten.', 'prisma'], ['Ich habe 6 gleich große quadratische Flächen.', 'wuerfel'], ['Ich habe 6 Flächen, aber nicht alle sind gleich groß.', 'quader']];
    const pos = positions(rng, 3, 3);
    rng.shuffle(Q).slice(0, 3).forEach(([s, k], i) => {
      // a Würfel is a Quader too: beside the Würfel clue the Quader is never an option (one right answer)
      const o = rng.shuffle(['wuerfel', 'quader', 'pyramide', 'prisma', 'zylinder'].filter((x) => x !== k && !(k === 'wuerfel' && x === 'quader'))).slice(0, 2); o.splice(pos[i], 0, k);
      html += card(`${KIT.sent(s, 250)}<div style="flex:1"></div>${pick(o.map((x) => ({ html: fig(A.solid(x, 58)), text: KNAME[x] || 'Prisma' })), pos[i], { kind: 'tick', gap: 16, calc: `which:${k}` })}`, 110);
    });
    html += part('Aus welchem Netz wird welcher Körper? Kreise ein.');
    const nets = rng.shuffle(['quader', 'pyramide', 'prisma', 'zylinder']).slice(0, 2);
    const NN = { quader: 'Quader', pyramide: 'Pyramide', prisma: 'Prisma', zylinder: 'Zylinder' };
    html += grid(nets.map((k) => { const o = ['Quader', 'Pyramide', 'Prisma', 'Zylinder']; return `<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:100%">${fig(A.solidNet(k, k === 'zylinder' ? 30 : 32))}${pick(o, o.indexOf(NN[k]), { calc: `net:${k}` })}</div>`; }), 2, 236, { col: true });
  }
  const ex = teacher('Würfel, Quader und andere Körper', 'Körper mit ebenen Flächen haben Ecken, Kanten und Flächen. Ein Würfel ist ein besonderer Quader: Alle seine Flächen sind gleich große Quadrate. Kugel, Zylinder und Kegel haben gewölbte Flächen und können rollen.',
    'Die Zahlen: Würfel und Quader 8 Ecken, 12 Kanten, 6 Flächen; quadratische Pyramide 5 Ecken, 8 Kanten, 5 Flächen; dreiseitiges Prisma 6 Ecken, 9 Kanten, 5 Flächen. Lassen Sie mit Knete und Zahnstochern Kantenmodelle bauen.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-967 Würfelgebäude und Baupläne */
function randBuilding(rng, rows, cols, minC, maxH = 3) {
  for (;;) { const H = Array.from({ length: rows }, () => Array.from({ length: cols }, () => rng.int(0, maxH))); if (C.allVisible(H) && C.cubeCount(H) >= minC && H[rows - 1].some((x) => x) && H.every((r) => r.some((x) => x))) return H; }
}
const enc = (H) => H.map((r) => r.join('')).join('/');
MODES.bauplan = (lv, rng) => {
  let html = '';
  if (lv === 1) {
    html += part('Lies den Bauplan. Wie viele Würfel sind es? Welches Gebäude passt? Kreuze an.');
    const pos = positions(rng, 3, 3), seen1 = new Set();
    for (let i = 0; i < 3; i++) {
      let H, ws; do { H = randBuilding(rng, 2, 3, 5); ws = []; if (seen1.has(enc(H))) continue;
      for (let k = 0; k < 200 && ws.length < 2; k++) { const m = H.map((r) => r.slice()); const rr = rng.int(0, 1), cc = rng.int(0, 2); m[rr][cc] = Math.max(0, Math.min(3, m[rr][cc] + rng.pick([-1, 1]))); if (C.allVisible(m) && enc(m) !== enc(H) && !ws.some((w) => enc(w) === enc(m)) && m[1].some((x) => x) && m.every((r) => r.some((x) => x))) ws.push(m); } } while (ws.length < 2); seen1.add(enc(H));
      const o = ws.slice(); o.splice(pos[i], 0, H);
      html += card(`<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${fig(A.planGrid(H, 36))}${ln([t('Würfel:', 15), ans(C.cubeCount(H), { calc: `count:${enc(H)}` })], 6)}</div><div style="flex:1"></div>${pick(o.map((m) => ({ html: fig(A.building(m, 22).svg), text: enc(m) })), pos[i], { kind: 'tick', gap: 14, calc: `building:${enc(H)}` })}`, 200);
    }
    note('Im Bauplan steht in jedem Feld, wie viele Würfel dort übereinander stehen; vorne ist unten im Bauplan.');
  } else if (lv === 2) {
    const seen2 = new Set(); // every building once on the page
    for (let pp = 0; pp < 2; pp++) {
      html += part(pp ? 'Noch zwei Gebäude: Schreibe den Bauplan und die Anzahl.' : 'Schreibe den Bauplan: Wie viele Würfel stehen auf jedem Feld? Wie viele sind es zusammen?');
      const cells = [];
      for (let i = 0; i < 2; i++) {
        let H; do { H = randBuilding(rng, 2, pp ? 3 : 2, 4); } while (seen2.has(enc(H))); seen2.add(enc(H));
        const g = `<div style="display:grid;grid-template-columns:repeat(${H[0].length},44px);gap:0">${H.flat().map((v, j) => `<div data-dk-box style="width:44px;height:44px;box-sizing:border-box;border:1.5px solid #3A3530;display:flex;align-items:center;justify-content:center">${ans(v, { w: 34, h: 34, calc: `plan:${enc(H)}:${j}` })}</div>`).join('')}</div>`;
        cells.push(`${fig(A.building(H, 25).svg)}<div style="display:flex;flex-direction:column;gap:6px;align-items:center">${t('Bauplan', 14)}${g}${ln([t('zusammen:', 14), ans(C.cubeCount(H), { calc: `count:${enc(H)}` })], 4)}</div>`);
      }
      html += grid(cells, 2, 268, { style: 'justify-content:space-around' });
    }
    note('Bauplan: hinten ist oben, vorne ist unten; ein Feld ohne Würfel bekommt eine 0 (oder bleibt leer).');
  } else {
    html += part('Wie viele Würfel fehlen, bis ein Quader entsteht? Der Quader ist so hoch wie der höchste Turm.');
    // every column of the plan holds a cube (no empty column widens the cuboid), every building once on the page
    const cells = [], seenB = new Set();
    for (let i = 0; i < 4; i++) {
      let H; do { H = randBuilding(rng, 2, i < 2 ? 2 : 3, 4); } while (seenB.has(enc(H)) || H[0].some((x, c) => !H[0][c] && !H[1][c]));
      seenB.add(enc(H));
      const cols = H[0].length, mh = Math.max(...H.flat()), full = 2 * cols * mh;
      cells.push(`${fig(A.building(H, 20).svg)}<div style="display:flex;flex-direction:column;gap:6px">${ln([t('Würfel:', 15), ans(C.cubeCount(H), { calc: `count:${enc(H)}` })], 6)}${ln([t('Quader:', 15), ans(full, { calc: `cuboid:${enc(H)}` })], 6)}${ln([t('fehlen:', 15), ans(full - C.cubeCount(H), { calc: `cubmiss:${enc(H)}` })], 6)}</div>`);
    }
    html += grid(cells, 2, 192, { style: 'justify-content:space-around' });
    html += part('Zeichne im Punkteraster: einen Würfel und ein Gebäude aus 3 Würfeln.');
    html += `<div data-mc-open="1" style="display:flex">${fig(A.isoDots(W, 200, 26))}</div>`;
    note('Die Zeichnungen im Punkteraster: ein Würfel mit drei sichtbaren Flächen; jedes Gebäude aus genau 3 Würfeln zählt.');
  }
  const ex = teacher('Würfelgebäude und Baupläne', 'Ein Bauplan zeigt ein Würfelgebäude von oben: In jedem Feld steht, wie viele Würfel übereinander stehen. Die Kinder lesen und schreiben Baupläne, zählen Würfel und ergänzen zu einem Quader.',
    'Alle Gebäude auf dem Blatt sind so gebaut, dass kein Würfel versteckt ist (jeder Turm steht frei sichtbar). Bauen Sie mit Steckwürfeln nach.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-968 Mit Körpermaßen messen */
const BODY = [['Spannen', 'Hand', 'größere Hand', 'Tisch'], ['Fußlängen', 'Fuß', 'längeren Fuß', 'Teppich'], ['Schritte', 'Schritt', 'größeren Schritt', 'Flur']];
MODES.koerpermasse = (lv, rng) => {
  let html = '';
  html += part('Zwei Kinder messen dasselbe. Lies und kreise den Namen ein.');
  const n = lv === 3 ? 2 : lv === 2 ? 2 : 3, ask = ['Wer hat die größere Hand?', 'Wer hat den längeren Fuß?', 'Wer macht die größeren Schritte?'];
  for (let i = 0; i < n; i++) {
    const [unit, , , thing] = BODY[i], [x, y] = rng.shuffle(CHILDREN).slice(0, 2);
    // children of one age: the larger count is at most 1.5 times the smaller (9 and 7 Spannen, not 11 and 6)
    let a, b; do { a = rng.int(6, 14); b = rng.int(6, 14); } while (Math.abs(a - b) < 2 || Math.max(a, b) > 1.5 * Math.min(a, b));
    const who = a < b ? x : y;
    html += cardAuto(`${KIT.sent(`${x} misst den ${thing} und zählt ${a} ${unit}. ${y} misst denselben ${thing} und zählt ${b} ${unit}.`, W - 40)}${ln([t(ask[i], 16), pick([x, y], who === x ? 0 : 1, { calc: `fewer:${a},${b}` })], 12)}`);
  }
  if (lv === 1) {
    html += part('Lies und kreise ein: Wer zählt mehr?');
    const [x, y] = rng.shuffle(CHILDREN).slice(0, 2), big = rng.int(0, 1) ? x : y, small = big === x ? y : x;
    html += cardAuto(`${KIT.sent(`${big} hat eine große Hand, ${small} hat eine kleine Hand. Beide messen denselben Tisch mit der Spanne.`, W - 40)}${ln([t('Wer zählt mehr Spannen?', 16), pick([x, y], small === x ? 0 : 1, { calc: `more:${small === x ? 0 : 1}` })], 12)}`);
  }
  if (lv < 3) html += part('Warum zählen die Kinder verschiedene Zahlen? Kreuze an.');
  const R = 'Ihre Hände, Füße und Schritte sind verschieden groß.';
  const wr = ['Der Tisch ist zwischen den Messungen ein Stück gewachsen.', 'Ein Kind hat sich beim Zählen bestimmt jedes Mal verzählt.', 'Mit dem Fuß misst man immer mehr als mit der Hand.'];
  const pos = rng.int(0, 2), o = rng.shuffle(wr).slice(0, 2); o.splice(pos, 0, R);
  if (lv < 3) html += cardAuto(pick(o.map((x) => ({ html: KIT.sent(x, W - 80), text: x })), pos, { kind: 'tick', vertical: true, optRow: true, gap: 6, calc: 'why' }));
  if (lv >= 2) {
    html += part('Vorteil oder Nachteil von Körpermaßen? Kreise ein.');
    const VN = [['Hände und Füße hat man immer dabei.', 'Vorteil'], ['Jedes Kind bekommt eine andere Zahl.', 'Nachteil'], ['Man braucht kein Lineal.', 'Vorteil'], ['Man kann damit nicht genau vergleichen.', 'Nachteil'], ['Man kann schnell ungefähr messen.', 'Vorteil'], ['Für ein Regal ist das nicht genau genug.', 'Nachteil']];
    html += cardAuto(rng.shuffle(VN).slice(0, lv === 3 ? 3 : 4).map(([s, v]) => `<div style="display:flex;align-items:center;gap:10px;width:100%">${KIT.sent(s, 430)}<div style="flex:1"></div>${pick(['Vorteil', 'Nachteil'], v === 'Vorteil' ? 0 : 1, { calc: `vn:${v}` })}</div>`).join(''));
  }
  if (lv === 3) {
    html += part('Miss selbst mit Spanne, Fuß und Schritt. Vergleiche mit einem anderen Kind.');
    html += `<div data-mc-open="1">${table([['', 'ich', 'anderes Kind'], ['Tisch (Spannen)', '', ''], ['Tafel (Spannen)', '', ''], ['Klassenzimmer (Schritte)', '', '']], { colW: [290, 170, 170], rowH: 38 })}</div>`;
    note('Die eigene Messtabelle: die gezählten Zahlen des Kindes; wer die größere Hand hat, zählt weniger Spannen.');
  }
  const ex = teacher('Mit Körpermaßen messen: Warum verschiedene Zahlen?', 'Wer mit Spanne, Fuß oder Schritt misst, bekommt je nach Größe des Körperteils eine andere Zahl: Ein größerer Körperteil passt seltener hinein, also zählt man weniger. Darum hat man einheitliche Maße (Meter, Zentimeter) eingeführt.',
    'Lassen Sie zwei Kinder mit sehr verschieden großen Händen denselben Tisch messen und die Zahlen vergleichen.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-969 Kann das stimmen? */
const PRICES = [['bakery/pretzel', 'Eine Brezel', 80, 'ct'], ['fruits/banana', 'Eine Banane', 30, 'ct'], ['fruits/apple', 'Ein Apfel', 50, 'ct'], ['classroom/book', 'Ein Kinderbuch', 10, '€'], ['vehicles/bicycle', 'Ein Kinderfahrrad', 200, '€'], ['clothing/shoe', 'Ein Paar Schuhe', 40, '€'], ['breakfast/milk', 'Ein Liter Milch', 1, '€'], ['toys/ball', 'Ein Ball', 8, '€'], ['toys/car', 'Ein Spielzeugauto', 5, '€'], ['fruits/strawberry', 'Eine Schale Erdbeeren', 3, '€'], ['fruits/pear', 'Eine Birne', 40, 'ct']];
const money = (cents) => (cents >= 100 ? `${cents / 100} €` : `${cents} ct`);
// a scale of five values ten times apart (in cent); a window of three shows the right value at a chosen place
const priceScale = (v, u) => { const c = u === 'ct' ? v : v * 100; return [c / 100, c / 10, c, c * 10, c * 100].map((x) => (x >= 1 && Number.isInteger(x) ? money(x) : null)); };
function windowOf(scale, ri, pos) {
  const can = [0, 1, 2].filter((p) => { const lo = ri - p; return lo >= 0 && lo + 3 <= scale.length && scale.slice(lo, lo + 3).every(Boolean); });
  if (can.length) { const p = can.includes(pos) ? pos : can[pos % can.length]; return { opts: scale.slice(ri - p, ri - p + 3), right: p }; }
  throw new Error('math-de-c2: no window');
}
const TIMES = [['Zähne putzen dauert etwa …', ['3 Sekunden', '3 Minuten', '3 Stunden', '3 Tage'], 1], ['Eine Nacht schlafen dauert etwa …', ['10 Sekunden', '10 Minuten', '10 Stunden', '10 Tage'], 2], ['Einmal in die Hände klatschen dauert etwa …', ['1 Sekunde', '1 Minute', '1 Stunde', '1 Tag'], 0], ['Ein Fußballspiel dauert …', ['90 Sekunden', '90 Minuten', '90 Stunden', '90 Tage'], 1], ['Die Sommerferien dauern etwa …', ['6 Stunden', '6 Tage', '6 Wochen', '6 Monate'], 2], ['Eine Schulstunde dauert …', ['45 Sekunden', '45 Minuten', '45 Stunden', '45 Tage'], 1], ['Ein Jahr hat …', ['12 Tage', '12 Wochen', '12 Monate'], 2], ['Ein Wochenende dauert …', ['2 Minuten', '2 Stunden', '2 Tage', '2 Wochen'], 2]];
// Klasse 2: lengths in cm and m (weights come in Klasse 3)
const LENGTHS = [[null, 'Ein Bleistift ist etwa … lang.', ['2 cm', '17 cm', '2 m', '17 m'], 1], [null, 'Eine Tür ist etwa … hoch.', ['20 cm', '2 m', '20 m', '200 m'], 1], [null, 'Ein Klassenzimmer ist etwa … lang.', ['80 cm', '8 m', '80 m', '800 m'], 1], ['vehicles/bus', 'Ein Bus ist etwa … lang.', ['12 cm', '120 cm', '12 m', '120 m'], 2], [null, 'Ein Daumen ist etwa … breit.', ['2 cm', '20 cm', '2 m', '20 m'], 0], [null, 'Ein Kind in Klasse 2 ist etwa … groß.', ['13 cm', '130 cm', '13 m', '130 m'], 1], [null, 'Ein Fußballfeld ist etwa … lang.', ['1 m', '10 m', '100 m', '1000 m'], 2], [null, 'Ein großer Baum ist etwa … hoch.', ['1 cm', '10 cm', '1 m', '10 m'], 3], [null, 'Ein Kirchturm ist etwa … hoch.', ['5 cm', '50 cm', '5 m', '50 m'], 3], [null, 'Eine Giraffe ist etwa … groß.', ['5 cm', '50 cm', '5 m', '50 m'], 2]];
const TRUTH = [['Eine Tür ist etwa 2 m hoch.', true], ['Ein Bleistift ist etwa 2 m lang.', false], ['Ein Lineal ist oft 30 cm lang.', true], ['Eine Schulstunde dauert 45 Minuten.', true], ['Ein Kinderfahrrad kostet etwa 2 €.', false], ['Eine Brezel kostet etwa 8 €.', false], ['Ein Schultag dauert etwa 5 Stunden.', true], ['Zähne putzen dauert 3 Stunden.', false]];
/** places for the right value of each row: as even as the scales allow (rows with the fewest possible places first) */
function spreadPlaces(rng, rows) {
  const can = rows.map(([scale, ri]) => [0, 1, 2].filter((p) => { const lo = ri - p; return lo >= 0 && lo + 3 <= scale.length && scale.slice(lo, lo + 3).every(Boolean); }));
  const used = [0, 0, 0], out = [];
  for (const i of rng.shuffle(rows.map((_, i) => i)).sort((a, b) => can[a].length - can[b].length)) {
    const least = Math.min(...can[i].map((p) => used[p])), choice = rng.pick(can[i].filter((p) => used[p] === least));
    out[i] = choice; used[choice]++;
  }
  return out;
}
MODES.stimmtdas = (lv, rng) => {
  let html = '';
  const pickRow = (p, text, scale, ri, pos, i) => { const w = windowOf(scale, ri, pos); return card(`${p ? pic(p, 52) : ''}${KIT.sent(text, p ? 250 : 320)}<div style="flex:1"></div>${pick(w.opts, w.right, { calc: `bench:${i}` })}`, 78); };
  if (lv === 1) {
    html += part('Wie viel kostet das ungefähr? Kreise ein.');
    const rows = rng.shuffle(PRICES).slice(0, 7), pos = spreadPlaces(rng, rows.map(([, , v, u]) => [priceScale(v, u), 2]));
    rows.forEach(([p, what, v, u], i) => { html += pickRow(p, what + ' kostet etwa …', priceScale(v, u), 2, pos[i], i); });
    note('Die Preise sind Richtwerte; die anderen Werte sind zehnmal oder hundertmal so viel oder so wenig, also klar zu teuer oder zu billig.');
  } else if (lv === 2) {
    html += part('Wie lange dauert das? Kreise ein.');
    const rows = rng.shuffle(TIMES).slice(0, 5), pos = spreadPlaces(rng, rows.map(([, opts, r]) => [opts, r]));
    rows.forEach(([text, opts, r], i) => { html += pickRow(null, text, opts, r, pos[i], i); });
    html += part('Schätze zuerst. Miss dann mit der Uhr.');
    html += `<div data-mc-open="1">${table([['', 'geschätzt', 'gemessen'], ['10-mal hüpfen', '', ''], ['Bis 50 zählen', '', ''], ['Den Namen 3-mal schreiben', '', '']], { colW: [300, 170, 170], rowH: 40 })}</div>`;
    note('Die Schätz-und-Mess-Tabelle: eigene Zeiten in Sekunden; jede Schätzung zählt, gemessen wird mit der Uhr.');
  } else {
    html += part('Kann das stimmen? Kreise ein.');
    html += cardAuto(pickStatements(rng, TRUTH, 4).map(([s, tr]) => tf(s, tr, 440)).join(''));
    html += part('Wie lang ist das ungefähr? Kreise ein.');
    const rows = rng.shuffle(LENGTHS).slice(0, 3), pos = spreadPlaces(rng, rows.map(([, , opts, r]) => [opts, r]));
    rows.forEach(([p, text, opts, r], i) => { html += pickRow(p, text, opts, r, pos[i], i); });
  }
  const ex = teacher('Kann das stimmen? Preise, Zeiten und Längen', 'Wer Größen aus dem Alltag kennt (Stützpunkte: eine Brezel kostet unter 1 €, eine Schulstunde dauert 45 Minuten, eine Tür ist etwa 2 m hoch), kann schätzen und prüfen, ob eine Angabe stimmen kann.',
    'Die richtigen Werte sind ungefähre Werte; die falschen Größen sind viel zu groß oder viel zu klein. Sammeln Sie Stützpunkte der Klasse auf einem Plakat (Preise aus Prospekten, ein Meterstab, eine Uhr).');
  return { html, extraPages: ex };
};

/* ================================================================ G2-970 Euro und Cent, Stunden und Minuten umwandeln */
// "Was ist gleich viel?": the right value and two typical slips (4 € 5 ct -> 45 ct; 1 h 20 min -> 120 min)
function sameRows(rng, kind, n) {
  // the heading first: the items take its number (the Lösung says Aufgabe 3 where the page says 3)
  const head = part('Was ist gleich viel? Kreise ein.');
  const pos = positions(rng, n, 3), rows = [], seen = new Set();
  for (let i = 0; i < n; i++) {
    let q, opts, unit;
    for (let k = 0; k < 50; k++) {
      const money = kind === 'm' || (kind === 'x' && i % 2 === 0);
      if (money) {
        const e = rng.int(1, 6), c = rng.int(1, 9) * (rng.int(0, 1) ? 1 : 10);
        q = `${e} € ${c} ct`; unit = 'ct';
        const right = e * 100 + c, w1 = Number(`${e}${c}`), w2 = c < 10 ? e * 100 + c * 10 : e * 10 + c;
        opts = [right, w1, w2];
      } else {
        const h = rng.int(1, 2), m = rng.pick([10, 15, 20, 30, 40, 45]);
        q = `${h} h ${m} min`; unit = 'min';
        opts = [h * 60 + m, h * 100 + m, h + m];
      }
      if (new Set(opts).size === 3 && !seen.has(q)) break;
    }
    seen.add(q);
    const right = opts[0], o = opts.slice(1); o.splice(pos[i], 0, right);
    rows.push(card(`${eq(`${q} =`, 19)}<div style="flex:1"></div>${pick(o.map((v) => `${v} ${unit}`), pos[i], { calc: `same:${q.replace(/ /g, '')}` })}`, 60));
  }
  return head + rows.join('');
}
MODES.umwandeln = (lv, rng) => {
  let html = '';
  const two = (cells) => grid(cells, 2, 62);
  if (lv === 1) {
    html += part('1 € = 100 ct. Wandle um.');
    const items = [];
    const e = rng.int(2, 9); items.push(ln([eq(`${e} € =`), ans(e * 100, { calc: `${e}*100` }), t('ct')], 6));
    const c = rng.int(2, 9) * 100; items.push(ln([eq(`${c} ct =`), ans(c / 100, { calc: `${c}/100` }), t('€')], 6));
    const e2 = rng.int(1, 6), c2 = rng.pick([10, 20, 50, 60, 80, 25]); items.push(ln([eq(`${e2} € ${c2} ct =`), ans(e2 * 100 + c2, { calc: `${e2}*100+${c2}` }), t('ct')], 6));
    const c3 = rng.int(1, 8) * 100 + rng.pick([30, 40, 70, 90, 15]); items.push(ln([eq(`${c3} ct =`), ans(Math.floor(c3 / 100), { calc: `floor(${c3}/100)` }), t('€'), ans(c3 % 100, { calc: `${c3}%100` }), t('ct')], 6));
    const e4 = rng.int(1, 9), c4 = rng.int(1, 9); items.push(ln([eq(`${e4} € ${c4} ct =`), ans(e4 * 100 + c4, { calc: `${e4}*100+${c4}` }), t('ct')], 6));
    const c5 = rng.int(1, 9) * 100 + rng.int(1, 9); items.push(ln([eq(`${c5} ct =`), ans(Math.floor(c5 / 100), { calc: `floor(${c5}/100)` }), t('€'), ans(c5 % 100, { calc: `${c5}%100` }), t('ct')], 6));
    html += two(items);
    html += part('Wie viel Geld ist es? Schreibe in Euro und Cent.');
    const cells = [], seenPurse = new Set();
    for (let i = 0; i < 2; i++) {
      // the coins sorted from big to small, every purse once on the page
      let p; do { p = rng.shuffle([200, 100, 50, 20, 10, 10, 5, 2, 50, 100]).slice(0, 5).sort((x, y) => y - x); } while (p.reduce((a, b) => a + b, 0) % 100 === 0 || seenPurse.has(p.join()));
      seenPurse.add(p.join());
      p.sort((a, b) => b - a); const sum = p.reduce((a, b) => a + b, 0);
      cells.push(`<div style="display:flex;flex-direction:column;gap:6px">${ln(p.map((v) => fig(A.money(v, { coinPx: 50 }))), 4, 'flex-wrap:nowrap')}${ln([ans(Math.floor(sum / 100), { calc: `floor((${p.join('+')})/100)` }), t('€'), ans(sum % 100, { calc: `(${p.join('+')})%100` }), t('ct')], 6)}</div>`);
    }
    html += grid(cells, 2, 136);
    html += sameRows(rng, 'm', 3);
  } else if (lv === 2) {
    html += part('1 h = 60 min, 1 Tag = 24 h. Wandle um.');
    const items = [];
    const h = rng.int(2, 5); items.push(ln([eq(`${h} h =`), ans(h * 60, { calc: `${h}*60` }), t('min')], 6));
    const m = rng.pick([120, 180, 240]); items.push(ln([eq(`${m} min =`), ans(m / 60, { calc: `${m}/60` }), t('h')], 6));
    const h2 = rng.int(1, 3), m2 = rng.pick([10, 15, 20, 30, 45]); items.push(ln([eq(`${h2} h ${m2} min =`), ans(h2 * 60 + m2, { calc: `${h2}*60+${m2}` }), t('min')], 6));
    const m3 = rng.pick([70, 75, 80, 90, 100, 130, 150]); items.push(ln([eq(`${m3} min =`), ans(Math.floor(m3 / 60), { calc: `floor(${m3}/60)` }), t('h'), ans(m3 % 60, { calc: `${m3}%60` }), t('min')], 6));
    const d = rng.int(2, 4); items.push(ln([eq(`${d} Tage =`), ans(d * 24, { calc: `${d}*24` }), t('h')], 6));
    items.push(ln([eq('eine halbe Stunde ='), ans(30, { calc: '60/2' }), t('min')], 6));
    html += two(items);
    html += part('Welche Einheit passt? Kreise ein.');
    const U = [['Die große Pause dauert 20 …', 'min'], ['Ein Schultag dauert 5 …', 'h'], ['Die Sommerferien dauern 42 …', 'Tage'], ['Ein Kinofilm dauert 90 …', 'min'], ['Bis zum Geburtstag sind es noch 3 …', 'Tage'], ['Nachts schlafen Kinder etwa 10 …', 'h']];
    html += cardAuto(rng.shuffle(U).slice(0, 4).map(([s, u]) => `<div style="display:flex;align-items:center;gap:10px;width:100%">${KIT.sent(s, 400)}<div style="flex:1"></div>${pick(['min', 'h', 'Tage'], ['min', 'h', 'Tage'].indexOf(u), { calc: `unit:${u}` })}</div>`).join(''));
    html += sameRows(rng, 't', 3);
  } else {
    html += part('Wandle zuerst um. Setze dann <, > oder = ein.');
    const P = [];
    const mk = (l, r, lv2, rv) => P.push([l, r, lv2 < rv ? '<' : lv2 > rv ? '>' : '=', `${lv2}?${rv}`]);
    let e = rng.int(1, 5), c = rng.int(1, 9) * 10; mk(`${e} € ${c} ct`, `${e * 100 + c} ct`, e * 100 + c, e * 100 + c);
    e = rng.int(2, 6); c = rng.int(1, 9); mk(`${e} € ${c} ct`, `${e * 100 + c * 10} ct`, e * 100 + c, e * 100 + c * 10);
    e = rng.int(2, 6); mk(`${e} €`, `${e * 100 - rng.pick([5, 10, 50])} ct`, e * 100, e * 100 - 10 + 10 - 10);
    let h = rng.int(1, 2); mk(`${h} h 30 min`, `${h * 60 + 30} min`, h * 60 + 30, h * 60 + 30);
    h = rng.int(1, 3); let m = rng.pick([50, 70, 90]); mk(`${h} h`, `${h * 60 + m - 60} min`, h * 60, h * 60 + m - 60);
    mk('1 Tag', '20 h', 24, 20);
    mk('2 h', '100 min', 120, 100);
    mk('90 min', '1 h 45 min', 90, 105);
    // the third item's right side: fix the value to what is printed
    const fixed = P.map(([l, r]) => { const val = (s) => { let v = 0; const mE = s.match(/(\d+) €/), mC = s.match(/(\d+) ct/), mH = s.match(/(\d+) h/), mM = s.match(/(\d+) min/), mT = s.match(/(\d+) Tag/); if (mE) v += +mE[1] * 100; if (mC) v += +mC[1]; if (mT) v += +mT[1] * 24 * 60; if (mH) v += +mH[1] * 60; if (mM) v += +mM[1]; return v; }; const a = val(l), b = val(r); return [l, r, a < b ? '<' : a > b ? '>' : '=', `${a}?${b}`]; });
    const cells = rng.shuffle(fixed).map(([l, r, rel, calc]) => ln([eq(l, (l + r).length > 16 ? 16 : 18), pick(['<', '>', '='], ['<', '>', '='].indexOf(rel), { calc: `cmp:${calc}` }), eq(r, (l + r).length > 16 ? 16 : 18)], 6));
    html += grid(cells, 2, 64);
    html += part('Wie viel Geld hat jedes Kind? Wer hat mehr? Kreise ein.');
    const a1 = rng.int(1, 4) * 100 + rng.int(1, 9) * 10, a2 = a1 + rng.pick([-40, -20, 30, 50]);
    const [x, y] = rng.shuffle(CHILDREN).slice(0, 2);
    html += cardAuto(`${KIT.sent(`${x} hat ${Math.floor(a1 / 100)} € ${a1 % 100} ct. ${y} hat ${a2} ct.`, W - 40)}${ln([t('Mehr Geld hat:', 16), pick([x, y], a1 > a2 ? 0 : 1, { calc: `cmp:${a1}?${a2}` })], 10)}`);
    html += sameRows(rng, 'x', 3);
  }
  const ex = teacher('Euro und Cent, Stunden und Minuten umwandeln', 'Größen kann man in verschiedenen Einheiten schreiben: 1 € = 100 ct, 1 h = 60 min, 1 Tag = 24 h. Zum Vergleichen schreibt man beide Größen in derselben Einheit.',
    'Achtung bei 4 € 5 ct = 405 ct (nicht 45 ct) und bei 90 min = 1 h 30 min (eine Stunde hat 60, nicht 100 Minuten).');
  return { html, extraPages: ex };
};

/* ================================================================ G2-971 Tabelle und Diagramm */
const FRUIT = ['Apfel', 'Banane', 'Birne', 'Kirsche', 'Erdbeere'];
const SPEND = ['Süßes', 'Spielzeug', 'Bücher', 'Sparen'];
const tallyCell = (k) => fig(A.tally(k, 24));
MODES.diagramm = (lv, rng) => {
  let html = '';
  const vals = (n, lo, hi) => { let v; do { v = Array.from({ length: n }, () => rng.int(lo, hi)); } while (new Set(v).size < n); return v; };
  if (lv === 1) {
    html += part('Wie heißt das? Kreise das Fachwort ein.');
    const v = vals(4, 2, 9), labs = rng.shuffle(FRUIT).slice(0, 4);
    const mk = rng.shuffle([1, 2, 3]), chart = A.barChart(v, labs, { w: 330, h: 210, step: 2, marks: { axis: mk[0], bar: mk[1], xaxis: mk[2] } });
    const TERMS = ['Achse', 'Säule', 'Zeile', 'Spalte'];
    const q = [[mk[0], 'Achse'], [mk[1], 'Säule'], [mk[2], 'Achse']].sort((x, y) => x[0] - y[0]), ops = rng.shuffle(TERMS.slice(0, 3));
    const rowsH = q.map(([n, w]) => ln([`<span class="mc-eq" data-dk-box style="font-size:16px;line-height:24px;color:#FFFFFF;background:${A.T.coral};border-radius:12px;padding:0 8px">${n}</span>`, t('ist eine', 16), pick(ops, ops.indexOf(w), { calc: `term:${w}` })], 8)).join('');
    html += card(`${fig(chart)}<div style="display:flex;flex-direction:column;gap:14px">${rowsH}</div>`, 230);
    html += part('Lies das Diagramm. Schreibe die Zahl.');
    const PL = { Apfel: 'Äpfel', Banane: 'Bananen', Birne: 'Birnen', Kirsche: 'Kirschen', Erdbeere: 'Erdbeeren' };
    const mx = v.indexOf(Math.max(...v)), [i1, i2] = rng.shuffle([0, 1, 2, 3].filter((i) => i !== mx)).slice(0, 2);
    html += cardAuto([ln([t(`Wie viele Kinder mögen ${PL[labs[i1]]} am liebsten?`, 16), ans(v[i1], { calc: `bar:${v.join(',')}:${i1}` })], 8), ln([t(`Wie viele Kinder mehr mögen ${PL[labs[mx]]} als ${PL[labs[i2]]}?`, 16), ans(v[mx] - v[i2], { calc: `${v[mx]}-${v[i2]}` })], 8), ln([t('Wie viele Kinder wurden gefragt?', 16), ans(v.reduce((a, b) => a + b, 0), { calc: v.join('+') })], 8)].join(''));
    html += part('Wie heißt der Teil der Tabelle? Kreise ein.');
    const tabRows = [['Obst', 'Kinder'], ...labs.slice(0, 3).map((l, i) => [l, String(v[i])])];
    const which = rng.pick(['Kopfzeile', 'Zeile', 'Spalte']);
    const tb = `<table class="mc-tab" data-dk-box>${tabRows.map((r, i) => `<tr>${r.map((c2, j) => { const hl = (which === 'Kopfzeile' && i === 0) || (which === 'Zeile' && i === 2) || (which === 'Spalte' && j === 1 && i > 0); return `<${i ? 'td' : 'th'} style="width:120px;height:32px;font-size:15px;${hl ? `background:${A.T.coralSoft}` : ''}">${esc(c2)}</${i ? 'td' : 'th'}>`; }).join('')}</tr>`).join('')}</table>`;
    html += card(`${tb}${t('Der farbige Teil ist eine', 16)}${pick(['Kopfzeile', 'Zeile', 'Spalte'], ['Kopfzeile', 'Zeile', 'Spalte'].indexOf(which), { calc: `tpart:${which}` })}`, 150);
  } else if (lv === 2) {
    const v = vals(4, 3, 12), SP = rng.shuffle(SPEND.slice()); // the categories in a new order on every page
    html += part('Was machen Kinder mit ihrem Taschengeld? Zähle die Striche und schreibe die Zahl.');
    html += card(table([['', 'Striche', 'Zahl'], ...SP.map((s, i) => [s, tallyCell(v[i]), `<div style="display:flex;justify-content:center">${ans(v[i], { calc: `tally:${v[i]}` })}</div>`])], { colW: [170, 280, 120], rowH: 46 }), 248, 'justify-content:center');
    html += part('Welches Diagramm passt zur Strichliste? Kreuze an.');
    const pos = rng.int(0, 2), w1 = v.slice(), w2 = v.slice(); const j = rng.int(0, 3); w1[j] += w1[j] > 6 ? -2 : 2; const k = (j + 1 + rng.int(0, 2)) % 4; [w2[j], w2[k]] = [w2[k], w2[j]];
    if (w2.join() === v.join()) w2[k] += 1;
    const o = [w1, w2]; o.splice(pos, 0, v);
    html += card(pick(o.map((x) => ({ html: fig(A.barChart(x, SP, { w: 196, h: 150, step: 2 })), text: x.join(',') })), pos, { kind: 'tick', gap: 14, calc: `chart:${v.join(',')}` }), 200, 'justify-content:center');
    html += part('Beantworte die Fragen.');
    const mx = v.indexOf(Math.max(...v)), oth = rng.pick([0, 1, 2, 3].filter((i) => i !== mx));
    html += cardAuto([ln([t('Was haben die meisten Kinder gewählt?', 16), pick(SP, mx, { calc: `max:${v.join(',')}` })], 8), ln([t(`Wie viele Kinder mehr haben „${SP[mx]}“ gewählt als „${SP[oth]}“?`, 16), ans(v[mx] - v[oth], { calc: `${v[mx]}-${v[oth]}` })], 8)].join(''));
  } else {
    const v = vals(4, 2, 9), labs = rng.shuffle(FRUIT).slice(0, 4);
    html += part('Lies das Diagramm und beantworte die Fragen.');
    const mn = v.indexOf(Math.min(...v));
    html += card(`${fig(A.barChart(v, labs, { w: 300, h: 200, step: 1 }))}<div style="display:flex;flex-direction:column;gap:10px">${ln([t('Die wenigsten Kinder mögen:', 15), pick(labs, mn, { calc: `min:${v.join(',')}` })], 6)}${ln([t('So viele Kinder wurden gefragt:', 15), ans(v.reduce((a, b) => a + b, 0), { calc: v.join('+') })], 6)}</div>`, 216);
    html += part('Schreibe zwei eigene Fragen zum Diagramm. Beantworte sie.');
    html += write(2, W, 'Die eigenen Fragen: jede Frage, die man mit dem Diagramm beantworten kann (wie viele, wie viele mehr, am meisten …), mit der richtigen Antwort aus dem Diagramm.');
    html += part('Plane eine Umfrage in deiner Klasse: Schreibe die Frage und vier Antworten. Mach eine Strichliste.');
    html += `<div data-mc-open="1" style="display:flex;flex-direction:column;gap:6px">${write(1, W, 'Die Umfrage: eine Frage mit vier Antworten, eine Strichliste mit so vielen Strichen, wie Kinder gefragt wurden.')}${table([['Antwort', 'Striche', 'Zahl'], ['', '', ''], ['', '', ''], ['', '', ''], ['', '', '']], { colW: [230, 300, 110], rowH: 34 })}</div>`;
  }
  const ex = teacher('Tabelle und Diagramm: Fachwörter, Fragen, Umfrage', 'Eine Tabelle hat eine Kopfzeile, Zeilen (waagerecht) und Spalten (senkrecht). Ein Säulendiagramm hat zwei Achsen; die Höhe jeder Säule zeigt die Anzahl. Die Kinder lesen Strichlisten, Tabellen und Diagramme und stellen eigene Fragen.',
    'Führen Sie eine echte Umfrage in der Klasse durch und zeichnen Sie das Diagramm gemeinsam an der Tafel.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-972 Einmaleins: mit Kernaufgaben rechnen */
MODES.kernaufgaben = (lv, rng) => {
  let html = '';
  const n = 4, used = new Set();
  const pairs = (aSet) => { const out = []; while (out.length < n) { const a = rng.pick(aSet), b = rng.int(3, 9); if (!used.has(a + 'x' + b)) { used.add(a + 'x' + b); out.push([a, b]); } } return out; };
  if (lv === 1) {
    html += part('Rechne mit der Fünferaufgabe: erst 5-mal, dann den Rest.');
    // only Kernaufgaben in the split: 6 = 5 + 1, 7 = 5 + 2 (8 and 9 go with 10-mal, on level 2 and 3)
    const cells = pairs([6, 7]).map(([a, b]) => `<div style="display:flex;flex-direction:column;gap:6px">${eq(`${a} ${X} ${b} = 5 ${X} ${b} + ${a - 5} ${X} ${b}`, 18)}${ln([eq(`${a} ${X} ${b} =`, 18), ans(5 * b, { calc: `5*${b}` }), eq('+', 18), ans((a - 5) * b, { calc: `${a - 5}*${b}` }), eq('=', 18), ans(a * b, { calc: `${a}*${b}` })], 6)}</div>`);
    html += grid(cells, 1, 92);
    html += part('Rechne mit dem Verdoppeln: 4-mal ist das Doppelte von 2-mal.');
    const cells2 = pairs([4]).slice(0, 2).map(([a, b]) => ln([eq(`4 ${X} ${b} = 2 ${X} ${b} + 2 ${X} ${b} =`, 18), ans(2 * b, { calc: `2*${b}` }), eq('+', 18), ans(2 * b, { calc: `2*${b}` }), eq('=', 18), ans(4 * b, { calc: `4*${b}` })], 6));
    html += grid(cells2, 1, 64);
  } else if (lv === 2) {
    html += part('Rechne mit der Zehneraufgabe: 9-mal ist 10-mal weniger 1-mal.');
    const cells = pairs([9]).map(([a, b]) => ln([eq(`9 ${X} ${b} = 10 ${X} ${b} ${M} ${b} =`, 18), ans(10 * b, { calc: `10*${b}` }), eq(M, 18), ans(b, { calc: `${b}` }), eq('=', 18), ans(9 * b, { calc: `9*${b}` })], 6));
    html += grid(cells, 1, 52);
    html += part('Ali hat einen Fehler gemacht. Was ist falsch? Kreuze an und rechne richtig.');
    const pos = positions(rng, 2, 3), bs = rng.shuffle([4, 5, 6, 7, 8, 9].filter((x) => !used.has('9x' + x))).slice(0, 2);  // two different facts, neither already worked out above
    for (let i = 0; i < 2; i++) {
      const b = bs[i];
      const R = `Er muss ${b} abziehen, nicht 1.`, w = [`Er muss noch ${b} dazurechnen, nicht abziehen.`, `10 ${X} ${b} ist nicht ${10 * b}, sondern mehr.`];
      const o = w.slice(); o.splice(pos[i], 0, R);
      html += cardAuto(`${eq(`Ali: 9 ${X} ${b} = 10 ${X} ${b} ${M} 1 = ${10 * b - 1}`, 18)}${pick(o.map((x) => ({ html: KIT.sent(x, 380), text: x })), pos[i], { kind: 'tick', vertical: true, optRow: true, gap: 4, calc: `err9:${b}` })}${ln([t('Richtig:', 16), eq(`9 ${X} ${b} =`, 18), ans(9 * b, { calc: `9*${b}` })], 8)}`);
    }
  } else {
    html += part('Rechne mit der Kernaufgabe, die angegeben ist.');
    const KS = [];
    for (const [a, b] of pairs([6, 7, 8, 9]).concat(pairs([3, 4, 6, 7, 8, 9])).slice(0, 8)) {
      if (a >= 8) KS.push(ln([eq(`${a} ${X} ${b} = 10 ${X} ${b} ${M}`, 18), ans(10 - a, { calc: `10-${a}` }), eq(`${X} ${b} =`, 18), ans(a * b, { calc: `${a}*${b}` })], 6));
      else if (a >= 6) KS.push(ln([eq(`${a} ${X} ${b} = 5 ${X} ${b} +`, 18), ans(a - 5, { calc: `${a}-5` }), eq(`${X} ${b} =`, 18), ans(a * b, { calc: `${a}*${b}` })], 6));
      else KS.push(ln([eq(`${a} ${X} ${b} = 2 ${X} ${b} +`, 18), ans(a - 2, { calc: `${a}-2` }), eq(`${X} ${b} =`, 18), ans(a * b, { calc: `${a}*${b}` })], 6));
    }
    html += grid(KS, 1, 48);
    const a = rng.pick([6, 7, 8, 9]), b = rng.pick([6, 7, 8]);
    html += part(`Wie rechnest du ${a} ${X} ${b}? Schreibe deinen Weg mit einer Kernaufgabe auf.`);
    html += write(2, W, `Der eigene Weg zu ${a} ${X} ${b} = ${a * b}: jeder Weg mit einer Kernaufgabe (1-mal, 2-mal, 5-mal, 10-mal), zum Beispiel ${a <= 7 ? `5 ${X} ${b} + ${a - 5} ${X} ${b}` : `10 ${X} ${b} ${M} ${10 - a} ${X} ${b}`}.`);
    html += part('Kreuze alle Kernaufgaben an.');
    const all = rng.shuffle([`2 ${X} 7`, `7 ${X} 8`, `5 ${X} 6`, `10 ${X} 4`, `6 ${X} 9`, `3 ${X} 7`]);
    const isK = (s) => /^(1|2|5|10) /.test(s);
    KIT.page().keys.push([`${KIT.page().sec}a`, all.filter(isK).join(', ')]);
    html += `<div data-c3-item="${KIT.page().sec}a" data-c3-multi="1" data-c3-key="${all.map((s) => (isK(s) ? 1 : 0)).join('')}" data-mc-calc="kern:${all.join(',')}" style="display:flex;gap:14px;width:${W}px;flex-wrap:wrap">${all.map((s) => `<div style="display:flex;align-items:center;gap:6px">${K.opt('', isK(s), '', 22).replace('data-c3-opt=""', `data-c3-opt="${esc(s)}"`)}${eq(s, 18)}</div>`).join('')}</div>`;
  }
  const ex = teacher('Einmaleins: mit Kernaufgaben rechnen', 'Kernaufgaben (1-mal, 2-mal, 5-mal, 10-mal) kann man sich gut merken. Aus ihnen rechnet man die anderen Aufgaben: 7 · 8 = 5 · 8 + 2 · 8, 9 · 6 = 10 · 6 − 1 · 6, 4 · 7 = 2 · 7 + 2 · 7.',
    'Zeigen Sie die Zerlegung am Punktefeld (Hunderterfeld mit Abdeckwinkel). Der typische Fehler bei 9-mal: 10 · b − 1 statt 10 · b − b.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-973 Rechenwörter und Fachwörter */
MODES.fachwoerter = (lv, rng) => {
  let html = '';
  if (lv === 1) {
    html += part('Wie heißt das Rechenzeichen? Kreise das Wort ein.');
    const W4 = ['plus', 'minus', 'mal', 'geteilt'], S4 = ['+', M, X, ':'];
    html += rng.shuffle([0, 1, 2, 3]).map((i) => { const a = rng.int(10, 40), b = rng.int(2, 9); return card(`${eq(`${i === 2 ? b : i === 3 ? a - (a % b) : a} ${S4[i]} ${b}`, 22)}<div style="flex:1"></div>${pick(W4, i, { gap: 8, wrap: "flex-wrap:nowrap", calc: `sign:${S4[i]}` })}`, 58); }).join('');
    html += part('Welche Rechnung passt zur Geschichte? Kreise ein.');
    const ST = [[(a, b) => `Lea hat ${a} Murmeln. Sie bekommt ${b} dazu.`, 0], [(a, b) => `Im Korb sind ${a} Eier. ${b} gehen kaputt.`, 1], [(a, b) => `${b} Kinder haben je ${a} Stifte.`, 2], [(a, b) => `${a * b} Bonbons werden an ${b} Kinder gerecht verteilt.`, 3]];
    // whole Rechnungen, never a plus beside the mal story (8 + 8 would be right too) and never a second right one
    const OPTS = [(a, b) => [`${a} + ${b}`, `${a} ${M} ${b}`, `${a} ${X} ${b}`], (a, b) => [`${a} ${M} ${b}`, `${a} + ${b}`, `${a} ${X} ${b}`], (a, b) => [`${b} ${X} ${a}`, `${a} ${M} ${b}`, `${a} : ${b}`], (a, b) => [`${a * b} : ${b}`, `${a * b} ${M} ${b}`, `${a * b} + ${b}`]];
    const sp = positions(rng, 4, 3);
    rng.shuffle(ST).forEach(([f, i], j) => { let a, b; do { a = rng.int(3, 9); b = rng.int(2, 5); } while (a <= b); const o = OPTS[i](a, b), r = o[0], rest = rng.shuffle(o.slice(1)); rest.splice(sp[j], 0, r);
      html += card(`${KIT.sent(f(a, b), 290)}<div style="flex:1"></div>${pick(rest, sp[j], { gap: 8, wrap: 'flex-wrap:nowrap', calc: `storyop:${a},${b}` })}`, 62); });
  } else if (lv === 2) {
    html += part('Kreise ein, was passt.');
    const a = rng.int(3, 8), b = rng.pick([3, 4, 5, 6, 7, 8, 9].filter((x) => x !== a)), p = a * b;
    const Q = [
      [`In ${a} ${X} ${b} = ${p} heißt ${p} das …`, ['Produkt', 'Faktor', 'Quotient'], 0],
      [`In ${a} ${X} ${b} = ${p} heißen ${a} und ${b} die …`, ['Faktoren', 'Produkte', 'Summen'], 0],
      [`In ${p} : ${b} = ${a} heißt ${a} der …`, ['Quotient', 'Faktor', 'Produkt'], 0],
      [`Die Tauschaufgabe zu ${a} ${X} ${b} ist …`, [`${b} ${X} ${a}`, `${p} : ${b}`, `${a} + ${b}`], 0],
      [`Die Umkehraufgabe zu ${a} ${X} ${b} = ${p} ist …`, [`${p} : ${b} = ${a}`, `${b} ${X} ${a} = ${p}`, `${p} ${M} ${b} = ${p - b}`], 0],
      ['Welche ist eine Kernaufgabe?', [`5 ${X} ${b}`, `7 ${X} ${b === 7 ? 8 : b}`, `9 ${X} ${b}`], 0],
    ];
    const pos = positions(rng, Q.length, 3);
    rng.shuffle(Q).forEach(([s, o, r], i) => { const right = o[r], rest = o.filter((_, j) => j !== r); rest.splice(pos[i], 0, right); html += card(`${KIT.sent(s, 270)}<div style="flex:1"></div>${pick(rest, pos[i], { calc: `fw:${s.slice(0, 12)}` })}`, 66); });
    html += part('Schreibe zu der Aufgabe die Tauschaufgabe und die Umkehraufgabe.');
    const c = rng.int(3, 9), d = rng.int(3, 9);
    html += cardAuto(`${eq(`${c} ${X} ${d} = ${c * d}`, 20)}${ln([t('Tauschaufgabe:', 16), ans(`${d} ${X} ${c} = ${c * d}`, { w: 170, calc: `swap:${c},${d}` })], 8)}${ln([t('Umkehraufgabe:', 16), ans(`${c * d} : ${d} = ${c}`, { w: 170, calc: `inv:${c},${d}` })], 8)}`);
    note(`Die Umkehraufgabe: auch ${c * d} : ${c} = ${d} ist richtig.`);
  } else {
    html += part('Rechne. Schreibe das Ergebnis.');
    const items = [];
    const s1 = [rng.int(21, 48), rng.int(11, 39)]; items.push([`Die Summe von ${s1[0]} und ${s1[1]} ist`, s1[0] + s1[1], `${s1[0]}+${s1[1]}`]);
    const d1 = [rng.int(51, 95), rng.int(12, 39)]; items.push([`Die Differenz von ${d1[0]} und ${d1[1]} ist`, d1[0] - d1[1], `${d1[0]}-${d1[1]}`]);
    const p1 = [rng.int(3, 9), rng.int(3, 9)]; items.push([`Das Produkt von ${p1[0]} und ${p1[1]} ist`, p1[0] * p1[1], `${p1[0]}*${p1[1]}`]);
    const q1 = [rng.int(3, 9), rng.int(3, 9)]; items.push([`Der Quotient von ${q1[0] * q1[1]} und ${q1[1]} ist`, q1[0], `${q1[0] * q1[1]}/${q1[1]}`]);
    const s2 = [rng.int(15, 45), rng.int(15, 45)]; items.push([`Die Summe ist ${s2[0] + s2[1]}. Ein Summand ist ${s2[0]}. Der andere Summand ist`, s2[1], `${s2[0] + s2[1]}-${s2[0]}`]);
    const p2 = [rng.int(3, 9), rng.int(3, 9)]; items.push([`Das Produkt ist ${p2[0] * p2[1]}. Ein Faktor ist ${p2[0]}. Der andere Faktor ist`, p2[1], `${p2[0] * p2[1]}/${p2[0]}`]);
    const d2 = [rng.int(5, 9) * 10, rng.int(11, 39)]; items.push([`Ich verdopple ${d2[1]}. Das Ergebnis ist`, 2 * d2[1], `2*${d2[1]}`]);
    const h2 = rng.int(6, 45) * 2; items.push([`Die Hälfte von ${h2} ist`, h2 / 2, `${h2}/2`]);
    html += cardAuto(rng.shuffle(items).map(([s, k, c]) => `<div style="display:flex;align-items:center;gap:10px;width:100%">${KIT.sent(s, 500)}<div style="flex:1"></div>${ans(k, { calc: c })}</div>`).join(''));
    html += part('Welches Fachwort passt? Kreise ein.');
    { const e = rng.int(3, 9), g = rng.pick([3, 4, 5, 6, 7, 8, 9].filter((x) => x !== e)); let u, v; do { u = rng.int(21, 49); v = rng.int(11, 19); } while (u - v === v);
      const R2 = rng.shuffle([[`${e * g} : ${g} = ${e}. Wie heißt die ${e}?`, ['Quotient', 'Summe', 'Produkt']], [`${e} ${X} ${g} = ${e * g}. Wie heißt die ${e * g}?`, ['Produkt', 'Quotient', 'Summe']], [`${u} ${M} ${v} = ${u - v}. Wie heißt die ${u - v}?`, ['Differenz', 'Summe', 'Quotient']], [`${u} + ${v} = ${u + v}. Wie heißt die ${u + v}?`, ['Summe', 'Differenz', 'Produkt']]]).slice(0, 2);
      const pp = positions(rng, 2, 3); R2.forEach(([q, o], j) => { const r = o[0], rest = rng.shuffle(o.slice(1)); rest.splice(pp[j], 0, r); html += card(`${KIT.sent(q, 300)}<div style="flex:1"></div>${pick(rest, pp[j], { calc: `fw:${r}` })}`, 60); }); }
    html += part('Wie heißen die Zahlen? Schreibe das Fachwort darunter.');
    const a = rng.int(3, 9), b = rng.int(3, 9);
    html += card(`<div style="display:flex;gap:18px;align-items:flex-end">${[[String(a), 'Faktor'], [X, ''], [String(b), 'Faktor'], ['=', ''], [String(a * b), 'Produkt']].map(([x, w2]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${eq(x, 24)}${w2 ? ans(w2, { w: 110, calc: `term:${w2}` }) : '<div style="height:34px"></div>'}</div>`).join('')}</div>`, 104, 'justify-content:center');
  }
  const ex = teacher('Rechenwörter und Fachwörter', 'Rechenzeichen und Fachwörter: plus (+), minus (−), mal (·), geteilt (:). Bei der Malaufgabe heißen die Zahlen Faktoren, das Ergebnis Produkt; bei der Geteiltaufgabe heißt das Ergebnis Quotient; Summe und Differenz sind die Ergebnisse von Plus- und Minusaufgaben.',
    'Hängen Sie ein Fachwort-Plakat auf und lassen Sie die Kinder beim Erklären die Fachwörter benutzen.');
  return { html, extraPages: ex };
};

/* ================================================================ G2-974 Ungefähr wie viel? */
const tenOf = (x) => Math.round(x / 10) * 10;
const noFive = (rng, lo, hi) => { let x; do { x = rng.int(lo, hi); } while (x % 10 === 5 || x % 10 === 0); return x; };
MODES.ueberschlag = (lv, rng) => {
  let html = '';
  const n = lv === 3 ? 7 : 8, pos = positions(rng, n, 3);
  const items = [], seenT = new Set(); // every task once on the page
  for (let i = 0; i < n; i++) {
    const op = lv === 1 ? '+' : rng.int(0, 1) ? '+' : '-';
    const estOf = (x, y) => (op === '+' ? tenOf(x) + tenOf(y) : tenOf(x) - tenOf(y)); // the same estimate at most twice on the page
    let a, b; do { a = noFive(rng, 12, 88); b = noFive(rng, 11, 68); } while (seenT.has(a + op + b) || items.filter(([x, y, o2]) => (o2 === '+' ? tenOf(x) + tenOf(y) : tenOf(x) - tenOf(y)) === estOf(a, b)).length >= 2 || (op === '+' ? a + b > 100 || tenOf(a) + tenOf(b) > 100 : b >= a || tenOf(b) >= tenOf(a)) || (op === '+' ? tenOf(a) + tenOf(b) : tenOf(a) - tenOf(b)) < 10 + 20 * pos[i]);
    seenT.add(a + op + b); items.push([a, b, op]);
  }
  if (lv <= 2) {
    html += part('Überschlage zuerst: Runde auf Zehner. Kreuze an. Rechne dann genau.');
    const cells = items.map(([a, b, op], i) => {
      const est = op === '+' ? tenOf(a) + tenOf(b) : tenOf(a) - tenOf(b);
      const cands = [est - 40, est - 20, est + 20, est + 40].filter((x) => x >= 10 && x <= 160);
      let o = numOpts(rng, est, cands, 3, pos[i]); if (!o) o = numOpts(rng, est, cands, 3, est <= 20 ? 0 : 1) || numOpts(rng, est, cands, 3, 2);
      return `<div style="display:flex;flex-direction:column;gap:6px">${ln([eq(`${a} ${op === '+' ? '+' : M} ${b}`, 19), t('ungefähr:', 15), pick(o.opts.map(String), o.right, { calc: `est:${a}${op}${b}` })], 8)}${ln([t('genau:', 15), ans(op === '+' ? a + b : a - b, { calc: `${a}${op}${b}` })], 8)}</div>`;
    });
    html += grid(cells, 2, 108, { col: true });
  } else {
    html += part('Kann das Ergebnis stimmen? Überschlage und kreise ein. Rechne dann genau.');
    const wrongs = rng.shuffle(items.map((_, i) => i % 2 === 0)); // about half the shown results are wrong, at random places
    const cells = items.map(([a, b, op], i) => {
      const exact = op === '+' ? a + b : a - b;
      const wrong = wrongs[i];
      const shown = wrong ? exact + rng.pick([-40, -30, 30, 40]) : exact;
      const shownOk = shown >= 0 ? shown : exact + 30;
      const isRight = shownOk === exact;
      return `${eq(`${a} ${op === '+' ? '+' : M} ${b} = ${shownOk}`, 19)}<div style="flex:1"></div>${pick(['kann stimmen', 'kann nicht stimmen'], isRight ? 0 : 1, { calc: `check:${a}${op}${b}=${shownOk}` })}${ln([t('genau:', 15), ans(exact, { calc: `${a}${op}${b}` })], 6)}`;
    });
    html += grid(cells, 1, 54, { style: 'gap:18px' });
    note('Kann stimmen / kann nicht stimmen: Ein Ergebnis kann nicht stimmen, wenn es um 30 oder mehr vom Überschlag abweicht.');
  }
  html += part('Wofür ist ein Überschlag gut? Kreuze an.');
  const R = 'So sehe ich schnell, ob mein Ergebnis ungefähr stimmen kann.', wr = ['So bekomme ich immer sofort das genaue Ergebnis, ganz ohne Rechnen.', 'So muss ich nie mehr genau rechnen, weil der Überschlag reicht.'];
  const p = rng.int(0, 2), o = wr.slice(); o.splice(p, 0, R);
  html += cardAuto(pick(o.map((x) => ({ html: KIT.sent(x, W - 80), text: x })), p, { kind: 'tick', vertical: true, optRow: true, gap: 6, calc: 'why' }));
  const ex = teacher('Ungefähr wie viel? Erst überschlagen, dann rechnen', 'Beim Überschlag runden die Kinder jede Zahl auf den nächsten Zehner (38 → 40, 41 → 40) und rechnen mit den Zehnern. Der Überschlag zeigt, ob ein genaues Ergebnis stimmen kann.',
    'Auf dem Blatt kommen keine Zahlen mit 5 Einern vor (dort ist das Runden eine Regel, kein Gefühl). Fragen Sie: „Liegt das genaue Ergebnis nah beim Überschlag?“');
  return { html, extraPages: ex };
};

module.exports = { MODES };
