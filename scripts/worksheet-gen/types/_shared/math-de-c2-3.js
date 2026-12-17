/**
 * math-de-c2-3.js — the Klasse-3 modes of Batch DE-MATH-C2 (see math-de-c2.js):
 *   G3-987 rechenwege · G3-988 schriftadd · G3-989 schriftmul · G3-990 genauoder · G3-991 tausend · G3-992 angaben ·
 *   G3-993 skizze · G3-994 netze · G3-995 vergroessern · G3-996 spiegeln · G3-997 band · G3-998 lageplan ·
 *   G3-999 groessen · G3-850 fahrplan · G3-851 saeckchen · G3-852 teilbar · G3-853 punktvorstrich · G3-854 rest ·
 *   G3-855 kombinieren
 * Every number on a page is computed here and stamped (data-mc-calc) so the gate recomputes it with its own code.
 */
'use strict';
const KIT = require('./math-de-c2-kit.js');
const A = require('./math-de-c2-art.js');
const C = require('./math-de-c2-calc.js');

const { K, W, esc, part, t, eq, ln, ans, pick, write, draw, fig, card, cardAuto, positions, numOpts, table, teacher, note } = KIT;
const MODES = {};
const M = '−', X = '·';

/* ---------------------------------------------------------------- helpers */
function grid(cells, cols, h, { gap = 10, style = '', col = false } = {}) {
  const cw = Math.floor((W - (cols - 1) * gap) / cols);
  return `<div style="display:flex;flex-wrap:wrap;gap:${gap}px;width:${W}px">${cells.map((c) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${cw}px;height:${h}px;display:flex;${col ? 'flex-direction:column;justify-content:center;align-items:flex-start' : 'align-items:center'};gap:10px;padding:8px 12px;${style}">${c}</div>`).join('')}</div>`;
}
const tf = (s, truth, w = 470, calc = null) => `<div style="display:flex;align-items:center;gap:12px;width:100%">${KIT.sent(s, w)}<div style="flex:1"></div>${pick(['stimmt', 'stimmt nicht'], truth ? 0 : 1, calc ? { calc } : {})}</div>`;
/** three options with the right one at pos */
const put = (right, wrongs, pos) => { const o = wrongs.slice(0, 2); o.splice(pos, 0, right); return o; };
/** a multi-tick item: every option with its own tick box; key = 1/0 per option */
function multi(opts, calc, { gap = 14, size = 18 } = {}) {
  const P = KIT.page(), L = `${P.sec || 1}${'abcdefghijklmnopqrstuvwxyz'[P.letter++]}`;
  P.keys.push([L, opts.filter((o) => o.right).map((o) => o.text).join(', ') || '(keine)']);
  return `<div data-c3-item="${L}" data-c3-multi="1" data-c3-key="${opts.map((o) => (o.right ? 1 : 0)).join('')}" data-mc-calc="${esc(calc)}" style="display:flex;gap:${gap}px;flex-wrap:wrap;align-items:center">${opts.map((o) => `<div style="display:flex;align-items:center;gap:6px">${K.opt('', o.right, '', 22).replace('data-c3-opt=""', `data-c3-opt="${esc(o.text)}"`)}${o.html || eq(o.text, size)}</div>`).join('')}</div>`;
}
const run3 = (a) => a.some((k, i) => i >= 2 && k === a[i - 1] && k === a[i - 2]);
const euro = (ct) => `${Math.floor(ct / 100)},${String(ct % 100).padStart(2, '0')} €`;
// German Grundschule writes times with a point (7.35 Uhr); a printed timetable shows 7:35
const hm = (min) => `${Math.floor(min / 60)}.${String(min % 60).padStart(2, '0')}`;
const hmTable = (min) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`;
const CHILDREN = ['Mia', 'Ben', 'Lea', 'Tom', 'Emma', 'Paul', 'Ella', 'Finn', 'Noah', 'Lina'];
const digits = (n) => String(n).split('').map(Number);
const andList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} und ${xs[xs.length - 1]}`);

/* ================================================================ G3-987 Rechenwege vergleichen */
function addWays(a, b) {
  const H = b - (b % 100), Z = (b % 100) - (b % 10), E = b % 10;
  const sch = [[a, '+', H, a + H], [a + H, '+', Z, a + H + Z], [a + H + Z, '+', E, a + b]];
  const ah = a - (a % 100), az = (a % 100) - (a % 10), ae = a % 10;
  const ste = [[ah, '+', H, ah + H], [az, '+', Z, az + Z], [ae, '+', E, ae + E]];
  return { H, Z, E, sch, ste };
}
MODES.rechenwege = (lv, rng) => {
  let html = '';
  const pairAdd = (needE) => { let a, b; do { a = rng.int(214, 589); b = rng.int(123, 389); } while (a + b > 980 || (needE && b % 10 < 6) || b % 10 === 0 || Math.floor(b / 10) % 10 === 0 || a % 10 === 0 || (a % 10) + (b % 10) < 10 || ((a % 100) - (a % 10)) + ((b % 100) - (b % 10)) >= 100); return [a, b]; };
  if (lv === 1) {
    const [a, b] = pairAdd(true), w = addWays(a, b), up = 10 - w.E, B = b + up;
    html += part(`Rechne ${a} + ${b} auf drei Wegen.`);
    html += card(`${t('Schrittweise:', 16, 'width:120px')}${ln([eq(String(a), 19), t(`+${w.H} →`, 16), ans(w.sch[0][3], { calc: `${a}+${w.H}` }), t(`+${w.Z} →`, 16), ans(w.sch[1][3], { calc: `${a}+${w.H}+${w.Z}` }), t(`+${w.E} →`, 16), ans(a + b, { calc: `${a}+${b}` })], 6)}`, 66);
    html += cardAuto(`${t('Stellenweise:', 16)}${ln(w.ste.map(([x, , y, r]) => ln([eq(`${x} + ${y} =`, 18), ans(r, { calc: `${x}+${y}` })], 6)), 18)}${ln([t('zusammen:', 16), ans(w.ste[0][3], { calc: `${w.ste[0][0]}+${w.ste[0][2]}` }), eq('+', 18), ans(w.ste[1][3], { calc: `${w.ste[1][0]}+${w.ste[1][2]}` }), eq('+', 18), ans(w.ste[2][3], { calc: `${w.ste[2][0]}+${w.ste[2][2]}` }), eq('=', 18), ans(a + b, { calc: `${a}+${b}` })], 6)}`);
    html += cardAuto(`${t('Mit einer Hilfsaufgabe:', 16)}${ln([eq(`${a} + ${B} =`, 18), ans(a + B, { calc: `${a}+${B}` }), t(`Das ist ${up} zu viel. Also:`, 16), eq(`${a} + ${b} =`, 18), ans(a + b, { calc: `${a}+${b}` })], 8)}`);
    html += part('Welcher Rechenweg ist das? Kreise ein.');
    const NAMES = ['schrittweise', 'stellenweise', 'mit Hilfsaufgabe'];
    let ks; do { ks = [rng.int(0, 2), rng.int(0, 2), rng.int(0, 2)]; } while (new Set(ks).size < 2);
    ks.forEach((k) => {
      const [c, d] = pairAdd(true), v = addWays(c, d), u = 10 - v.E;
      const txt = k === 0 ? `${c} + ${v.H} = ${v.sch[0][3]}, ${v.sch[0][3]} + ${v.Z} = ${v.sch[1][3]}, ${v.sch[1][3]} + ${v.E} = ${c + d}`
        : k === 1 ? `${v.ste.map(([x, , y, r]) => `${x} + ${y} = ${r}`).join(', ')}, ${v.ste.map((x) => x[3]).join(' + ')} = ${c + d}`
          : `${c} + ${d + u} = ${c + d + u}, ${c + d + u} ${M} ${u} = ${c + d}`;
      html += card(`${KIT.sent(txt, 420)}<div style="flex:1"></div>${pick(NAMES, k, { vertical: true, gap: 4, calc: `way:${['s', 't', 'h'][k]}:${txt}` })}`, 104);
    });
  } else if (lv === 2) {
    html += part('Jede Rechnung hat einen falschen Schritt. Kreuze ihn an. Rechne richtig.');
    const pos = positions(rng, 3, 3);
    ['s', 't', 'h'].forEach((k, i) => {
      const [a, b] = pairAdd(k === 'h'), w = addWays(a, b);
      let steps;
      if (k === 's') steps = w.sch.map((x) => x.slice());
      else if (k === 't') steps = w.ste.map((x) => x.slice()).concat([[`${w.ste[0][3]} + ${w.ste[1][3]}`, '+', w.ste[2][3], a + b]]);
      else { const u = 10 - w.E; steps = [[a, '+', b + u, a + b + u], [a + b + u, M, u, a + b]]; }
      const bad = rng.int(0, steps.length - 1), off = rng.pick([10, -10, 100]);
      // the wrong step: its result is off; the later steps carry the wrong value on and are computed correctly
      steps[bad][3] += off;
      if (k === 's') for (let j = bad + 1; j < 3; j++) { steps[j][0] = steps[j - 1][3]; steps[j][3] = steps[j][0] + steps[j][2]; }
      if (k === 't' && bad < 3) { const r = steps.slice(0, 3).map((x) => x[3]); steps[3] = [`${r[0]} + ${r[1]}`, '+', r[2], r[0] + r[1] + r[2]]; }
      if (k === 'h' && bad === 0) { steps[1][0] = steps[0][3]; steps[1][3] = steps[1][0] - steps[1][2]; }
      const lines = steps.map(([x, op, y, r]) => `${x} ${op} ${y} = ${r}`);
      const title = { s: 'Schrittweise', t: 'Stellenweise', h: 'Mit Hilfsaufgabe' }[k];
      html += cardAuto(`${t(`${title}: ${a} + ${b}`, 16)}${pick(lines.map((x) => ({ html: eq(x, 18), text: x })), bad, { kind: 'tick', vertical: true, optRow: true, gap: 4, calc: `wrong:${lines.join('|')}` })}${ln([t('Richtig:', 16), eq(`${a} + ${b} =`, 18), ans(a + b, { calc: `${a}+${b}` })], 8)}`);
    });
    html += part('Rechne auf deinem Weg.');
    const cells = [];
    for (let i = 0; i < 2; i++) { let a, b; do { a = rng.int(312, 896); b = rng.int(108, 389); } while (b >= a - 100 || b % 10 === 0); cells.push(ln([eq(`${a} ${M} ${b} =`, 19), ans(a - b, { calc: `${a}-${b}` })], 8)); }
    html += grid(cells, 2, 56);
    note('Der eigene Weg: Jeder richtige Weg zählt (schrittweise, stellenweise, mit Hilfsaufgabe oder ergänzen).');
  } else {
    html += part('Rechne geschickt. Fülle die Kästchen aus.');
    const rows = [];
    for (let i = 0; i < 2; i++) { const a = rng.int(2, 7) * 100 - rng.int(1, 3), b = rng.int(121, 279), d = 100 - (a % 100); rows.push(ln([eq(`${a} + ${b} = ${a + d} +`, 19), ans(b - d, { calc: `${b}-${d}` }), eq('=', 19), ans(a + b, { calc: `${a}+${b}` }), t('gegensinnig verändern', 14, 'color:#8A8175;margin-left:10px')], 6)); }
    for (let i = 0; i < 2; i++) { const b = rng.int(1, 4) * 100 - rng.int(1, 3), a = rng.int(512, 879), d = 100 - (b % 100); rows.push(ln([eq(`${a} ${M} ${b} =`, 19), ans(a + d, { calc: `${a}+${d}` }), eq(`${M} ${b + d} =`, 19), ans(a - b, { calc: `${a}-${b}` }), t('gleichsinnig verändern', 14, 'color:#8A8175;margin-left:10px')], 6)); }
    for (let i = 0; i < 2; i++) { const x = rng.int(12, 88), z = 100 - x, y = rng.int(23, 97); rows.push(ln([eq(`${x} + ${y} + ${z} = ${x} + ${z} + ${y} =`, 19), ans(100 + y, { calc: `${x}+${y}+${z}` }), t('tauschen', 14, 'color:#8A8175;margin-left:10px')], 6)); }
    for (let i = 0; i < 2; i++) { const f = rng.int(3, 8), z = rng.int(2, 9) * 10, e = rng.int(2, 9), n = z + e; rows.push(ln([eq(`${f} ${X} ${n} = ${f} ${X} ${z} + ${f} ${X} ${e} =`, 19), ans(f * z, { calc: `${f}*${z}` }), eq('+', 19), ans(f * e, { calc: `${f}*${e}` }), eq('=', 19), ans(f * n, { calc: `${f}*${n}` }), t('zerlegen', 14, 'color:#8A8175;margin-left:10px')], 6)); }
    html += grid(rows, 1, 50);
    const a = rng.int(3, 6) * 100 - 2, b = rng.int(131, 269);
    html += part(`Erkläre: Warum ist ${a} + ${b} genauso viel wie ${a + 2} + ${b - 2}?`);
    html += write(2, W, `Die Erklärung: Der erste Summand wird um 2 größer, der zweite um 2 kleiner; die Summe bleibt gleich (${a + b}).`);
  }
  const ex = teacher('Rechenwege vergleichen: geschickt rechnen, Fehler finden', 'Die Kinder rechnen eine Aufgabe auf verschiedenen Wegen (schrittweise, stellenweise, mit Hilfsaufgabe), finden falsche Schritte und nutzen Rechengesetze geschickt: gegensinnig verändern bei Plus, gleichsinnig verändern bei Minus, tauschen, zerlegen.',
    'Lassen Sie Kinder ihre Wege vorstellen und vergleichen: Welcher Weg ist bei dieser Aufgabe am geschicktesten? Es gibt nicht den einen richtigen Weg.');
  return { html, extraPages: ex };
};

/* ================================================================ column layouts (schriftlich) */
const CELL = 34;
const dcell = (inner) => `<div style="width:${CELL}px;height:${CELL}px;display:flex;align-items:center;justify-content:center">${inner}</div>`;
const dig = (d, size = 22) => `<span class="mc-eq" data-dk-box style="font-size:${size}px;line-height:${size + 6}px">${d}</span>`;
/** a written addition of two numbers in columns; result as answer boxes (or given digits) */
function columnAdd(a, b, { given = null } = {}) {
  const res = a + b, n = Math.max(String(a).length, String(b).length, String(given ?? res).length);
  const row = (num, sign) => { const ds = String(num).padStart(n, ' ').split(''); return `<div style="display:flex">${dcell(sign ? dig(sign) : '')}${ds.map((d) => dcell(d === ' ' ? '' : dig(d))).join('')}</div>`; };
  const rds = String(given ?? res).padStart(n, ' ').split('');
  const resRow = `<div style="display:flex;border-top:2.5px solid #3A3530">${dcell('')}${rds.map((d, j) => { if (d === ' ') return dcell(''); return dcell(given !== null ? dig(d) : ans(d, { w: CELL - 6, h: CELL - 6, calc: `dig:${a}+${b}:${n - 1 - j}` })); }).join('')}</div>`;
  return `<div data-dk-box style="display:flex;flex-direction:column;flex-shrink:0">${row(a, '')}${row(b, '+')}<div style="height:12px"></div>${resRow}</div>`;
}
/** a written multiplication of a (three digits) by b (one digit); the result ends under b */
function columnMul(a, b) {
  const res = a * b, da = digits(a), n = da.length + 2;
  const top = `<div style="display:flex">${da.map((d) => dcell(dig(d))).join('')}${dcell(dig(X))}${dcell(dig(b))}</div>`;
  const rd = String(res).padStart(n, ' ').split('');
  const bottom = `<div style="display:flex;border-top:2.5px solid #3A3530">${rd.map((d, j) => (d === ' ' ? dcell('') : dcell(ans(d, { w: CELL - 6, h: CELL - 6, calc: `dig:${a}*${b}:${n - 1 - j}` })))).join('')}</div>`;
  return `<div data-dk-box style="display:flex;flex-direction:column;flex-shrink:0">${top}<div style="height:10px"></div>${bottom}</div>`;
}
const carries = (a, b) => { let c = 0, k = 0; const da = digits(a).reverse(), db = digits(b).reverse(); for (let i = 0; i < Math.max(da.length, db.length); i++) { const s = (da[i] || 0) + (db[i] || 0) + c; c = s >= 10 ? 1 : 0; k += c; } return k; };
const mulCarries = (a, b) => { let c = 0, k = 0; for (const d of digits(a).reverse()) { const s = d * b + c; c = Math.floor(s / 10); if (c) k++; } return k; };

/* ================================================================ G3-988 Schriftlich addieren */
MODES.schriftadd = (lv, rng) => {
  let html = '';
  const pair = (k) => { let a, b; do { a = rng.int(126, 689); b = rng.int(117, 389); } while (a + b > 999 || carries(a, b) !== k); return [a, b]; };
  if (lv === 1) {
    html += part('Rechne schriftlich. Schreibe den Übertrag klein dazu.');
    html += grid([1, 1, 2, 2].map((k) => { const [a, b] = pair(k); return columnAdd(a, b); }), 2, 216, { style: 'justify-content:center' });
    html += part('Was bedeutet die kleine 1 beim Übertrag? Kreuze an.');
    const R = '10 Einer sind 1 Zehner. Der Zehner wird bei den Zehnern dazugezählt.';
    const p = rng.int(0, 2), o = put(R, ['Man hat sich bei den Einern verrechnet und schreibt deshalb eine 1 dazu.', 'Die kleine 1 ist die Einerziffer des Ergebnisses und gehört nach unten.'], p);
    html += cardAuto(pick(o.map((x) => ({ html: KIT.sent(x, W - 80), text: x })), p, { kind: 'tick', vertical: true, optRow: true, gap: 6, calc: 'why' }));
    note('Der Übertrag steht klein in der nächsten Spalte; er wird nicht bewertet.');
  } else if (lv === 2) {
    const [a, b] = pair(2), da = digits(a).reverse(), db = digits(b).reverse();
    const e = da[0] + db[0], z = da[1] + db[1] + 1, h = da[2] + db[2] + 1;
    const steps = [
      `Einer: ${da[0]} + ${db[0]} = ${e}. Schreibe ${e % 10}, übertrage 1 zu den Zehnern.`,
      `Zehner: ${da[1]} + ${db[1]} + 1 = ${z}. Schreibe ${z % 10}, übertrage 1 zu den Hundertern.`,
      `Hunderter: ${da[2]} + ${db[2]} + 1 = ${h}. Schreibe ${h}.`,
    ];
    let order; do { order = rng.shuffle([0, 1, 2]); } while (order.join() === '0,1,2');
    html += part(`In welcher Reihenfolge rechnest du ${a} + ${b}? Schreibe 1, 2, 3.`);
    html += cardAuto(order.map((k) => `<div style="display:flex;align-items:center;gap:12px;width:100%">${ans(k + 1, { calc: `stepord:${k}` })}${KIT.sent(steps[k], W - 110)}</div>`).join(''));
    html += part('Bei welcher Rechnung wurde der Übertrag vergessen? Kreuze an.');
    const p = rng.int(0, 2), cs = [];
    for (let i = 0; i < 3; i++) { const [c, d] = pair(1), dc = digits(c).reverse(), dd = digits(d).reverse(), bad = dc[0] + dd[0] >= 10 ? c + d - 10 : c + d - 100; cs.push({ c, d, shown: i === p ? bad : c + d }); }
    html += card(pick(cs.map((x) => ({ html: columnAdd(x.c, x.d, { given: x.shown }), text: `${x.c}+${x.d}=${x.shown}` })), p, { kind: 'tick', gap: 34, calc: `forgot:${cs.map((x) => `${x.c}+${x.d}=${x.shown}`).join('|')}` }), 196, 'justify-content:center');
    html += part('Rechne schriftlich.');
    html += grid([pair(1), pair(2)].map(([c, d]) => columnAdd(c, d)), 2, 170, { style: 'justify-content:center' });
  } else {
    html += part('Rechne schriftlich. Mache die Probe mit der Umkehraufgabe.');
    const cells = [];
    for (let i = 0; i < 2; i++) { const [a, b] = pair(i + 1); cells.push(`${columnAdd(a, b)}<div style="display:flex;flex-direction:column;gap:6px">${t('Probe:', 15)}${ln([ans(a + b, { calc: `${a}+${b}` }), eq(`${M} ${b} =`, 18), ans(a, { calc: `${a}+${b}-${b}` })], 4)}</div>`); }
    html += grid(cells, 1, 168, { style: 'justify-content:space-around' });
    html += part('Stimmt das Ergebnis? Mache die Probe und kreise ein.');
    const rows = [], tr = rng.shuffle([true, false, true, false]);
    for (let i = 0; i < 4; i++) { const [a, b] = pair(rng.int(1, 2)), shown = tr[i] ? a + b : a + b + rng.pick([10, -10, 100]); rows.push(`${eq(`${a} + ${b} = ${shown}`, 18)}<div style="flex:1"></div>${t('Probe:', 14)}${eq(`${shown} ${M} ${b} =`, 17)}${ans(shown - b, { calc: `${shown}-${b}` })}${pick(['stimmt', 'stimmt nicht'], tr[i] ? 0 : 1, { gap: 6, calc: `probe:${a}+${b}=${shown}` })}`); }
    html += grid(rows, 1, 58);
  }
  const ex = teacher('Schriftlich addieren: Schritte erklären und prüfen', 'Beim schriftlichen Addieren rechnet man von rechts nach links: erst die Einer, dann die Zehner, dann die Hunderter. Sind es 10 oder mehr, wird ein Zehner (Hunderter) übertragen. Die Probe mit der Umkehraufgabe zeigt, ob das Ergebnis stimmt.',
    'Lassen Sie die Kinder beim Rechnen leise mitsprechen: „8 plus 5 gleich 13, schreibe 3, übertrage 1“. Der häufigste Fehler ist der vergessene Übertrag.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-989 Schriftlich multiplizieren */
MODES.schriftmul = (lv, rng) => {
  let html = '';
  const k = lv - 1, used = new Set();
  const one = () => { let a, b; do { a = rng.int(102, 498); b = rng.int(2, 9); } while (a * b > 999 || mulCarries(a, b) !== k || used.has(a + 'x' + b) || a % 10 === 0); used.add(a + 'x' + b); return [a, b]; };
  html += part(lv === 1 ? 'Rechne schriftlich. Beginne bei den Einern.' : 'Rechne schriftlich. Denke an den Übertrag.');
  html += grid(Array.from({ length: 9 }, () => { const [a, b] = one(); return columnMul(a, b); }), 3, 120, { style: 'justify-content:center' });
  html += part('Überschlage: Wie viel ist es ungefähr? Kreise ein.');
  // the place of the right estimate spread over the three rows as far as the Zahlenraum bis 1000 allows
  const rowsE = Array.from({ length: 3 }, () => { let a, b, est; do { [a, b] = one(); est = Math.round(a / 10) * 10 * b; } while (est > 800); return { a, b, est, cs: [est - 300, est + 300, est - 200, est + 200, est - 100, est + 100].filter((x) => x > 0 && x <= 1000) }; });
  const can = rowsE.map(({ est, cs }) => [0, 1, 2].filter((p) => cs.filter((x) => x < est).length >= p && cs.filter((x) => x > est).length >= 2 - p)), usedP = [0, 0, 0], pos = [];
  for (const i of rng.shuffle([0, 1, 2]).sort((x, y) => can[x].length - can[y].length)) { const least = Math.min(...can[i].map((p) => usedP[p])), c = rng.pick(can[i].filter((p) => usedP[p] === least)); pos[i] = c; usedP[c]++; }
  rowsE.forEach(({ a, b, est, cs }, i) => {
    const far = cs.filter((x) => Math.abs(x - est) >= 200), o1 = numOpts(rng, est, far, 3, pos[i]), o = o1 && o1.right === pos[i] ? o1 : numOpts(rng, est, cs, 3, pos[i]);
    html += card(`${eq(`${a} ${X} ${b} ist ungefähr`, 19)}<div style="flex:1"></div>${pick(o.opts.map(String), o.right, { calc: `est10:${a}*${b}` })}`, 58);
  });
  note('Überschlag: Die erste Zahl wird auf Zehner gerundet und dann multipliziert.');
  const ex = teacher('Schriftlich multiplizieren', 'Beim schriftlichen Multiplizieren mit einer einstelligen Zahl rechnet man von rechts: Einer mal Zahl, Zehner mal Zahl, Hunderter mal Zahl. Ein Übertrag wird bei der nächsten Stelle dazugezählt. Das Ergebnis endet unter der letzten Ziffer.',
    'Stufe 1 hat keinen Übertrag, Stufe 2 einen, Stufe 3 zwei. Lassen Sie vorher überschlagen: So fällt ein vergessener Übertrag oft auf.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-990 Genau oder ungefähr? */
const EXACT = [
  ['Du bezahlst an der Kasse. Wie viel Wechselgeld bekommst du zurück?', true],
  ['Für jedes der 26 Kinder soll ein Stuhl im Kreis stehen. Wie viele Stühle brauchst du?', true],
  ['Wie viel kosten 3 Eintrittskarten zu je 4 €?', true],
  ['Die Lehrerin bestellt für jedes Kind ein Heft. Wie viele Hefte bestellt sie?', true],
  ['Wie viele Punkte hat deine Mannschaft im Spiel gesammelt?', true],
  ['Wie viele Menschen sind im großen Fußballstadion?', false],
  ['Wie lange dauert die Autofahrt in die Ferien?', false],
  ['Wie viele Blätter hat der große Baum im Schulhof?', false],
  ['Reichen 10 € für ein Eis für 1,50 € und ein Buch für 4,90 €?', false],
  ['Wie weit ist es von der Schule bis zum Schwimmbad?', false],
  ['Wie viele Haare hast du auf dem Kopf?', false],
];
MODES.genauoder = (lv, rng) => {
  let html = '';
  if (lv === 1) {
    html += part('Musst du genau rechnen oder reicht ungefähr? Kreise ein.');
    let pk; do { pk = rng.shuffle(EXACT).slice(0, 8); } while (pk.filter((x) => x[1]).length < 3 || pk.filter((x) => !x[1]).length < 3);
    html += pk.map(([s, ex]) => card(`${KIT.sent(s, 390)}<div style="flex:1"></div>${pick(['genau', 'ungefähr reicht'], ex ? 0 : 1, { calc: `exact:${s}` })}`, 66)).join('');
  } else if (lv === 2) {
    html += part('Wie rechnest du? Kreise deinen Weg ein. Rechne genau.');
    const easy = () => [rng.int(2, 7) * 100, '+', rng.int(1, 2) * 100 + 50];
    const nine = () => [rng.int(4, 9) * 100, '-', rng.pick([99, 98, 199])];
    const hard = () => { let a, b; do { a = rng.int(268, 587); b = rng.int(167, 389); } while (a + b > 999 || carries(a, b) < 2); return [a, '+', b]; };
    const hardS = () => { let a, b; do { a = rng.int(512, 934); b = rng.int(178, 467); } while (b >= a - 50 || (a % 10) >= (b % 10)); return [a, '-', b]; };
    const chip = (x) => `<span class="mc-t" data-dk-box style="font-size:14px;line-height:19px;padding:2px 8px;border:1.5px dashed #B9B0A2;border-radius:10px">${x}</span>`;
    const seen = new Set(), uq = (f) => { let x; do { x = f(); } while (seen.has(x.join(' '))); seen.add(x.join(' ')); return x; };  // never the same task twice
    html += rng.shuffle([easy, nine, hard, hardS, easy, hard, nine, hardS].map(uq)).map(([a, op, b]) => card(`${eq(`${a} ${op === '+' ? '+' : M} ${b}`, 19)}<div data-mc-open="1" style="display:flex;gap:10px">${['im Kopf', 'halbschriftlich', 'schriftlich'].map(chip).join('')}</div><div style="flex:1"></div>${t('=', 18)}${ans(op === '+' ? a + b : a - b, { calc: `${a}${op}${b}` })}`, 66)).join('');
    note('Der Rechenweg ist frei: Jedes Kind kreist ein, wie es rechnet. Geschickt ist zum Beispiel: glatte Hunderter im Kopf, 99 und 98 mit Hilfsaufgabe, schwierige Zahlen schriftlich.');
  } else {
    html += part('Reicht das Geld? Überschlage zuerst und kreise ein. Rechne dann genau.');
    const ITEMS = [['ein Buch', [450, 890]], ['ein Spiel', [990, 1590]], ['Buntstifte', [250, 490]], ['einen Ball', [590, 990]], ['ein Puzzle', [690, 1290]], ['ein Heft', [90, 190]], ['einen Malkasten', [490, 790]]];
    const ok = rng.shuffle([true, false, true, false, rng.int(0, 1) === 1]);
    const kids = rng.shuffle(CHILDREN);
    for (let i = 0; i < 5; i++) {
      let budget, its, sum;
      for (;;) {
        its = rng.shuffle(ITEMS).slice(0, 3).map(([n, [lo, hi]]) => [n, Math.round(rng.int(lo, hi) / 10) * 10]);
        sum = its.reduce((s, x) => s + x[1], 0);
        budget = ok[i] ? Math.ceil((sum + rng.int(200, 600)) / 500) * 500 : Math.floor((sum - rng.int(200, 600)) / 500) * 500;
        if (budget > 0 && Math.abs(budget - sum) >= 200 && Math.abs(budget - sum) <= 1000) break;
      }
      const who = kids[i], enough = budget >= sum;
      html += cardAuto(`${KIT.sent(`${who} hat ${euro(budget).replace(',00', '')} und möchte ${andList(its.map(([n, p]) => `${n} für ${euro(p)}`))} kaufen.`, W - 40)}${ln([t('Reicht das Geld?', 16), pick(['ja', 'nein'], enough ? 0 : 1, { calc: `enough:${budget}:${its.map((x) => x[1]).join('+')}` }), t('Unterschied:', 16, 'margin-left:12px'), ans(euro(Math.abs(budget - sum)), { w: 96, calc: `money:${enough ? `${budget}-(${its.map((x) => x[1]).join('+')})` : `${its.map((x) => x[1]).join('+')}-${budget}`}` })], 10)}`, 'padding:13px 14px');
    }
    note('Beim Überschlag runden die Kinder die Preise auf ganze Euro; das genaue Ergebnis steht im Kästchen.');
  }
  const ex = teacher('Genau oder ungefähr? Kopf oder schriftlich?', 'Nicht jede Frage braucht ein genaues Ergebnis: Oft reicht ein Überschlag. Wo genau gerechnet wird, wählen die Kinder einen passenden Weg: im Kopf, halbschriftlich oder schriftlich.',
    'Sprechen Sie über Beispiele aus dem Alltag: Beim Wechselgeld muss es genau sein, bei Zuschauerzahlen reicht ungefähr.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-991 Zahlen bis 1000 */
const ONES = ['', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];
const TEENS = ['zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TENS = ['', 'zehn', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
function word(n) {
  const h = Math.floor(n / 100), r = n % 100;
  const s = h ? (h === 1 ? 'einhundert' : ONES[h] + 'hundert') : '';
  if (r === 0) return s;
  if (r < 10) return s + ONES[r];
  if (r < 20) return s + TEENS[r - 10];
  const z = Math.floor(r / 10), e = r % 10;
  return s + (e ? (e === 1 ? 'ein' : ONES[e]) + 'und' : '') + TENS[z];
}
const unitCube = (s = 10) => A.svg(s + 2, s + 2, `<rect x="1" y="1" width="${s}" height="${s}" fill="#F6E2A8" stroke="#9A6B3A" stroke-width="1.4"/>`, 'data-mc-art="unit"');
MODES.tausend = (lv, rng) => {
  let html = '';
  if (lv === 1) {
    html += part('Wie viele sind es? Trage sie in die Stellenwerttafel ein und schreibe die Zahl.');
    const cells = [], zeroAt = rng.shuffle([0, 1, 2, 3]).slice(0, 2), seenN = new Set();
    for (let i = 0; i < 4; i++) {
      let h, z, e, g = 0; do { h = rng.int(1, 4); z = i === zeroAt[0] ? 0 : rng.int(1, 6); e = i === zeroAt[1] ? 0 : rng.int(1, 7); } while (seenN.has(100 * h + 10 * z + e) && ++g < 50); const n = 100 * h + 10 * z + e; seenN.add(n); // every number once
      const pics = `<div style="display:flex;align-items:flex-end;gap:6px">${Array.from({ length: h }, () => fig(A.flat(46))).join('')}<div style="display:flex;gap:3px">${Array.from({ length: z }, () => fig(A.rod(46))).join('')}</div><div style="display:grid;grid-template-columns:repeat(2,12px);gap:3px">${Array.from({ length: e }, () => fig(unitCube())).join('')}</div></div>`;
      const tafel = `<div style="display:flex;gap:4px;align-items:flex-end">${['H', 'Z', 'E'].map((L, j) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${t(L, 13)}${ans([h, z, e][j], { w: 34, h: 32, calc: `place:${n}:${2 - j}` })}</div>`).join('')}${t('Zahl:', 14, 'margin-left:8px')}${ans(n, { calc: `${h}*100+${z}*10+${e}` })}</div>`;
      cells.push(`${pics}${tafel}`);
    }
    html += grid(cells, 2, 172, { col: true });
    html += part('Bündle. Schreibe die Zahl.');
    const h2 = rng.int(2, 6), z2 = rng.int(11, 15), z3 = rng.int(21, 48);
    const rows = [[['10 H ='], 1000, '10*100', ''], [['10 Z ='], 100, '10*10', ''], [['1000 ='], 10, '1000/100', 'H'], [['1000 ='], 100, '1000/10', 'Z'], [[`${h2} H + ${z2} Z =`], h2 * 100 + z2 * 10, `${h2}*100+${z2}*10`, ''], [[`${z3} Z =`], z3 * 10, `${z3}*10`, '']];
    html += grid(rows.map(([[q], k, c, u]) => ln([eq(q, 19), ans(k, { calc: c }), u ? eq(u, 19) : ''].filter(Boolean), 8)), 2, 54);
    note('H = Hunderter, Z = Zehner, E = Einer.');
  } else if (lv === 2) {
    html += part('Lies das Zahlwort. Schreibe die Zahl.');
    const nums = [];
    while (nums.length < 4) { const n = rng.int(2, 9) * 100 + rng.pick([rng.int(13, 19), rng.int(21, 99), rng.int(1, 9)]); if (!nums.includes(n)) nums.push(n); }
    html += grid(nums.map((n) => `${t(word(n), 17)}<div style="flex:1"></div>${ans(n, { calc: `word:${word(n)}` })}`), 1, 50);
    html += part('Welche Zahl ist es? Kreise ein.');
    const pos = positions(rng, 3, 3);
    for (let i = 0; i < 3; i++) {
      let h, e; do { h = rng.int(2, 9); e = rng.int(2, 9); } while (nums.includes(h * 100 + e)); nums.push(h * 100 + e);  // never a number from part 1 or one already asked
      // the wrong numbers lie on both sides (45 / 450 / 4005 for 405): the right one is not always the smallest
      const right = h * 100 + e, o = put(String(right), rng.shuffle([String(h * 100 + e * 10), String(h * 1000 + e), String(h * 10 + e)]).slice(0, 2), pos[i]);
      html += card(`${t(word(right), 17)}<div style="flex:1"></div>${pick(o, pos[i], { calc: `word:${word(right)}` })}`, 58);
    }
    html += part('Schreibe das Zahlwort.');
    const ws = []; while (ws.length < 2) { const n = rng.int(2, 9) * 100 + rng.int(21, 99); if (n % 10 && !ws.includes(n)) ws.push(n); }
    html += ws.map((n) => ln([eq(String(n), 20)], 8) + write(1, W, `Das Zahlwort zu ${n}: ${word(n)}.`)).join('');
  } else {
    html += part('Was gibt die Zahl an? Kreise ein.');
    const n = () => rng.int(2, 9) * 100 + rng.int(11, 98);
    const S = [
      [`Beim Sportfest der Stadt laufen ${n()} Kinder mit.`, 'Anzahl'], [`Im Theater sitzen ${n()} Zuschauer.`, 'Anzahl'],
      [`Das Fahrrad kostet ${n()} €.`, 'Preis'], [`Der Fernseher kostet ${n()} €.`, 'Preis'],
      [`Der Bus mit der Nummer ${n()} fährt zum Bahnhof.`, 'Nummer'], [`Unser Haus hat die Hausnummer ${rng.int(101, 299)}.`, 'Nummer'],
      [`Der Weg zum Bäcker ist ${n()} m lang.`, 'Länge'], [`Die Brücke ist ${n()} m lang.`, 'Länge'],
    ];
    let rows; do { rows = rng.shuffle(S).slice(0, 6); } while (new Set(rows.map((x) => x[1])).size < 4);
    const KINDS = ['Anzahl', 'Preis', 'Nummer', 'Länge'];
    html += rows.map(([s, k]) => card(`${KIT.sent(s, 300)}<div style="flex:1"></div>${pick(KINDS, KINDS.indexOf(k), { gap: 8, wrap: 'flex-wrap:nowrap', calc: `kind:${s}` })}`, 58)).join('');
    html += part('Ordne die Zahlen. Schreibe 1 bei der kleinsten Zahl.');
    for (let r = 0; r < 2; r++) {
      let set;
      do { const base = rng.int(2, 8) * 100 + rng.int(1, 8) * 10; set = rng.shuffle([base, base + rng.int(1, 9), base - rng.int(1, 9) * 10 + rng.int(0, 9), base + 100 + rng.int(-9, 9)]); } while (new Set(set).size < 4 || set.some((x) => x < 101 || x > 999) || set.every((v, i) => !i || v > set[i - 1]) || set.every((v, i) => !i || v < set[i - 1]));
      const sorted = set.slice().sort((a, b) => a - b);
      html += card(set.map((v) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${eq(String(v), 20)}${ans(sorted.indexOf(v) + 1, { calc: `rank:${set.join(',')}:${v}` })}</div>`).join('<div style="flex:1"></div>'), 86, 'padding:0 40px');
    }
  }
  const ex = teacher('Zahlen bis 1000: bündeln, lesen und schreiben', 'Zehn Einer sind ein Zehner, zehn Zehner ein Hunderter, zehn Hunderter ein Tausender. Die Kinder bündeln, lesen und schreiben Zahlen und erkennen, wofür Zahlen stehen: Anzahl, Preis, Nummer, Länge.',
    'Achtung bei Zahlen mit 0: vierhundertsechs ist 406, nicht 460 oder 4006. Sprechen Sie Zahlwörter langsam und lassen Sie die Kinder mitschreiben.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-992 Welche Angaben brauchst du? */
const ENTRY = [
  { place: 'ins Schwimmbad', kid: 3, adult: 6, extra: (r) => `Das große Becken ist ${r.pick([25, 50])} m lang.` },
  { place: 'in den Zoo', kid: 5, adult: 9, extra: (r) => `Der Zoo hat ${r.int(12, 30)} Gehege.` },
  { place: 'ins Kino', kid: 6, adult: 8, extra: (r) => `Der Film dauert ${r.pick([85, 90, 95])} Minuten.` },
  { place: 'ins Museum', kid: 4, adult: 7, extra: (r) => `Das Museum hat ${r.int(8, 16)} Räume.` },
];
const MISSING = [
  (r) => { const n = r.int(3, 6), p = r.int(2, 4); return { story: `Lena kauft ${n} Malblöcke. Wie viel muss sie bezahlen?`, fact: `Ein Malblock kostet ${p} €.`, key: `${n * p} €`, calc: `${n}*${p}` }; },
  (r) => { const k = r.pick([4, 5]), n = k * r.int(4, 7); return { story: `Die Klasse 3a hat ${n} Kinder. Sie fahren mit Autos zum Ausflug. Wie viele Autos braucht man?`, fact: `In jedes Auto passen ${k} Kinder.`, key: String(n / k), calc: `${n}/${k}` }; },
  (r) => { const h = r.int(7, 9), m = r.pick([5, 10, 15]), d = r.pick([20, 25, 35]); return { story: `Der Bus fährt um ${h}.${String(m).padStart(2, '0')} Uhr ab. Wann kommt er an?`, fact: `Die Fahrt dauert ${d} Minuten.`, key: `${hm(h * 60 + m + d)} Uhr`, calc: `time:${h * 60 + m}+${d}` }; },
  (r) => { const g = r.pick([50, 40, 30]), p = r.int(12, g - 8); return { story: `Opa hat ${g} €. Er kauft ein Spiel. Wie viel Geld bleibt ihm?`, fact: `Das Spiel kostet ${p} €.`, key: `${g - p} €`, calc: `${g}-${p}` }; },
];
const NOISE = (r) => [`Der Laden schließt um ${r.int(17, 19)} Uhr.`, `Heute ist der ${r.int(3, 28)}. Mai.`, `Im Laden arbeiten ${r.int(3, 6)} Leute.`, `Draußen sind es ${r.int(12, 24)} Grad.`];
MODES.angaben = (lv, rng) => {
  let html = '';
  if (lv === 1) {
    const pos = positions(rng, 3, 3), fams = rng.shuffle(['Familie Yilmaz', 'Familie Weber', 'Familie Schmidt', 'Familie Nowak']);
    rng.shuffle(ENTRY).slice(0, 3).forEach((E, i) => {
      const adults = rng.int(1, 2), kids = rng.int(2, 4);
      const sA = adults === 1 ? 'Ein Erwachsener ist dabei.' : `${adults} Erwachsene sind dabei.`, sK = `${kids} Kinder sind dabei.`;
      const numbered = [sA, sK]; numbered.splice(pos[i], 0, E.extra(rng));
      html += part(`${fams[i]} geht ${E.place}. Welcher Satz wird nicht gebraucht? Kreuze an. Rechne.`);
      html += cardAuto(`<div style="display:flex;gap:16px;align-items:center;width:100%">${table([['', 'Eintritt'], ['Kinder', `${E.kid} €`], ['Erwachsene', `${E.adult} €`]], { colW: [120, 70], rowH: 30, size: 15 })}<div style="display:flex;flex-direction:column;gap:4px">${pick(numbered.map((x) => ({ html: KIT.sent(x, 330), text: x })), pos[i], { kind: 'tick', vertical: true, optRow: true, gap: 4, calc: `notneeded:${numbered.join('|')}` })}</div></div>${ln([t('Wie viel Eintritt bezahlt die Familie?', 16), ans(`${adults * E.adult + kids * E.kid} €`, { w: 80, calc: `${adults}*${E.adult}+${kids}*${E.kid}` })], 8)}`);
    });
    note('Der Satz, der nicht gebraucht wird, enthält auch eine Zahl: Die Kinder prüfen, ob die Zahl zur Frage gehört.');
  } else if (lv === 2) {
    html += part('Was fehlt? Kreuze die Angabe an, die du brauchst. Rechne dann.');
    const pos = positions(rng, 2, 3);
    rng.shuffle(MISSING).slice(0, 2).forEach((f, i) => {
      const m = f(rng), o = put(m.fact, rng.shuffle(NOISE(rng)).slice(0, 2), pos[i]);
      html += cardAuto(`${KIT.sent(m.story, W - 40)}${pick(o.map((x) => ({ html: KIT.sent(x, 400), text: x })), pos[i], { kind: 'tick', vertical: true, optRow: true, gap: 4, calc: `missing:${o.join('|')}` })}${ln([t('Antwort:', 16), ans(m.key, { w: 110, calc: m.calc })], 8)}`);
    });
    html += part('Ungefähr wie viele? Kreise ein.');
    const per = rng.pick([20, 22, 24, 25, 26]), cls = rng.int(6, 16), r1 = Math.round((per * cls) / 100) * 100, p1 = rng.int(0, 2);
    html += cardAuto(`${KIT.sent(`In jeder Klasse sind etwa ${per} Kinder. Die Schule hat ${cls} Klassen. Wie viele Kinder gehen ungefähr auf die Schule?`, W - 40)}${ln([t('ungefähr', 16), pick(put(String(r1), [String(r1 / 10), String(r1 * 10)], p1), p1, { calc: `fermi:${per}*${cls}` }), t('Kinder', 16)], 8)}`);
    const kids = rng.int(23, 27), r2 = Math.round((kids * 5) / 10) * 10, p2 = rng.int(0, 2);
    html += cardAuto(`${KIT.sent(`Jedes Kind trinkt am Schultag etwa 1 Becher Milch. In der Klasse sind ${kids} Kinder. Wie viele Becher trinkt die Klasse ungefähr in einer Woche mit 5 Schultagen?`, W - 40)}${ln([t('ungefähr', 16), pick(put(String(r2), [String(Math.round(r2 / 10)), String(r2 * 10)], p2), p2, { calc: `fermi:${kids}*5` }), t('Becher', 16)], 8)}`);
  } else {
    html += part('Lies. Schreibe zwei Fragen, die man mit Rechnen beantworten kann. Rechne.');
    const af = rng.int(8, 14), el = rng.int(3, 5), gi = rng.int(4, 8), kg = rng.int(2, 3);
    html += cardAuto(`${KIT.sent(`Im Zoo leben ${af} Affen, ${el} Elefanten und ${gi} Giraffen. Jeder Affe bekommt am Tag ${kg} kg Obst.`, W - 40)}${write(3, W - 30, `Die eigenen Fragen: jede Frage, die man mit diesen Zahlen ausrechnen kann (zum Beispiel: Wie viele Tiere sind es zusammen? ${af + el + gi}; Wie viel Obst bekommen alle Affen zusammen? ${af * kg} kg), mit Rechnung und Antwort.`)}`);
    html += part('Rechne mit den Angaben.');
    const k = rng.int(21, 27);
    html += cardAuto(`${KIT.sent(`In der Klasse sind ${k} Kinder. Jedes Kind isst an jedem der 5 Schultage ein Brötchen. Wie viele Brötchen isst die Klasse in einer Woche?`, W - 40)}${ln([t('Antwort:', 16), ans(k * 5, { calc: `${k}*5` }), t('Brötchen', 16)], 8)}`);
    html += part('Schätze: Wie viele Schritte gehst du an einem Schultag ungefähr? Schreibe deine Angaben und rechne.');
    html += draw(W, 170, '', 'Die Schritte-Schätzung: Jede Schätzung zählt, wenn die Angaben dazu passen (zum Beispiel Schulweg 500 Schritte, hin und zurück, dazu Pausen); üblich sind etwa 3000 bis 10000 Schritte.');
  }
  const ex = teacher('Welche Angaben brauchst du? Sachaufgaben und Fermi', 'Die Kinder prüfen, welche Angaben eine Frage braucht: Sie finden überflüssige Angaben, ergänzen fehlende und schätzen bei Fermi-Fragen mit eigenen Angaben.',
    'Bei Fermi-Fragen gibt es kein genaues Ergebnis. Bewerten Sie, ob die Angaben sinnvoll sind und die Rechnung dazu passt.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-993 Sachaufgaben mit Skizze */
const rectSketch = (l, w, px = 18) => { const W2 = l * px, H2 = w * px; return A.svg(W2 + 76, H2 + 46, `<rect x="30" y="12" width="${W2}" height="${H2}" fill="#E5F0DA" stroke="#3A3530" stroke-width="2.5"/>` + A.txt(30 + W2 / 2, H2 + 32, `${l} m`, 15) + A.txt(W2 + 54, 12 + H2 / 2, `${w} m`, 15), 'data-mc-art="sketch"'); };
const lineSketch = (L, d, px) => { const w = L * px; let b = `<line x1="16" y1="30" x2="${16 + w}" y2="30" stroke="#3A3530" stroke-width="3"/>`; for (let x = 0; x <= L; x += d) b += `<line x1="${16 + x * px}" y1="16" x2="${16 + x * px}" y2="44" stroke="#9A6B3A" stroke-width="5"/>`; b += A.txt(16, 58, '0 m', 13) + A.txt(16 + w, 58, `${L} m`, 13); return A.svg(w + 40, 66, b, 'data-mc-art="sketch"'); };
const wayRow = (text, keyLabel, key, calc, drawH, counts) => cardAuto(`${KIT.sent(text, W - 40)}<div style="display:flex;gap:16px;align-items:flex-end;width:100%">${draw(440, drawH, '', counts)}${ln([t(keyLabel, 16), ans(key, { calc })], 8)}</div>`);
MODES.skizze = (lv, rng) => {
  let html = '';
  const fence = (word) => { let l, w; do { l = rng.int(5, 9); w = rng.int(2, 5); } while (l === w); return card(`<div style="display:flex;flex-direction:column;gap:8px;width:330px">${KIT.sent(`${word} ist ${l} m lang und ${w} m breit. Er bekommt rundherum einen Zaun. Wie viele Meter Zaun braucht man?`, 330)}${ln([t('Antwort:', 16), ans(`${2 * l + 2 * w} m`, { w: 76, calc: `2*${l}+2*${w}` })], 8)}</div><div style="flex:1"></div>${fig(rectSketch(l, w, 16))}`, 150); };
  if (lv === 1) {
    html += part('Lies, sieh dir die Skizze an und rechne.');
    html += fence('Ein Garten');
    const s1 = rng.int(120, 380), s2 = rng.int(110, 290), xm = 16 + (218 * s1) / (s1 + s2);
    html += card(`<div style="display:flex;flex-direction:column;gap:8px;width:330px">${KIT.sent(`Ali geht von zu Hause ${s1} m bis zum Bäcker. Dann geht er noch ${s2} m bis zur Schule. Wie lang ist sein Schulweg?`, 330)}${ln([t('Antwort:', 16), ans(`${s1 + s2} m`, { w: 82, calc: `${s1}+${s2}` })], 8)}</div><div style="flex:1"></div>${fig(A.svg(250, 76, `<line x1="16" y1="34" x2="234" y2="34" stroke="#3A3530" stroke-width="3"/>${[16, xm, 234].map((x) => `<circle cx="${A.f1(x)}" cy="34" r="6" fill="#E67E5A"/>`).join('')}${A.txt(24, 14, 'Haus', 13)}${A.txt(xm, 14, 'Bäcker', 13)}${A.txt(222, 14, 'Schule', 13)}${A.txt((16 + xm) / 2, 58, `${s1} m`, 13)}${A.txt((xm + 234) / 2, 58, `${s2} m`, 13)}`, 'data-mc-art="sketch"'))}`, 132);
    html += part('Zeichne zuerst eine Skizze. Rechne dann.');
    const n = rng.int(3, 5), k = rng.int(6, 9);
    html += wayRow(`Ein Regal hat ${n} Bretter. Auf jedem Brett stehen ${k} Bücher. Wie viele Bücher stehen im Regal?`, 'Bücher:', n * k, `${n}*${k}`, 170, `Die Regal-Skizze: ${n} Bretter mit je ${k} Büchern (Striche reichen).`);
  } else if (lv === 2) {
    html += part('Sieh dir die Skizze an. Wie viele Pfähle sind es? Kreise ein.');
    const d = rng.pick([2, 3]), L = d * rng.int(4, 6), p = rng.int(0, 2), right = L / d + 1;
    html += card(`<div style="display:flex;flex-direction:column;gap:8px">${KIT.sent(`Ein Zaun ist ${L} m lang. Alle ${d} m steht ein Pfahl, auch am Anfang und am Ende.`, 300)}${pick(put(String(right), [String(L / d), String(L)], p), p, { calc: `posts:${L}/${d}+1` })}</div><div style="flex:1"></div>${fig(lineSketch(L, d, Math.floor(280 / L)))}`, 140);
    html += part('Zeichne eine Skizze. Wie viele Bäume sind es?');
    const d2 = rng.pick([4, 5]), L2 = d2 * rng.int(5, 8);
    html += wayRow(`Ein Weg ist ${L2} m lang. Alle ${d2} m steht ein Baum, auch am Anfang und am Ende des Weges.`, 'Bäume:', L2 / d2 + 1, `${L2}/${d2}+1`, 140, `Die Baum-Skizze: eine Linie mit einem Baum alle ${d2} m, auch an beiden Enden.`);
    html += part('Lies, sieh dir die Skizze an und rechne.');
    html += fence('Ein Spielplatz');
  } else {
    html += part('Zeichne eine Skizze und rechne.');
    const s = rng.int(3, 5);
    html += wayRow(`Ein Beet ist quadratisch, jede Seite ist ${s} m lang. Rundherum wird an jedem Meter eine Blume gepflanzt, auch an den Ecken. Wie viele Blumen sind es?`, 'Blumen:', 4 * s, `4*${s}`, 150, `Die Beet-Skizze: ein Quadrat mit ${s} m Seiten und einer Blume an jedem Meter; an jeder Ecke steht nur eine Blume.`);
    const d = rng.pick([4, 5]), L = d * rng.int(4, 6);
    html += wayRow(`Ein Weg ist ${L} m lang. Auf beiden Seiten steht alle ${d} m ein Baum, auch am Anfang und am Ende. Wie viele Bäume sind es?`, 'Bäume:', 2 * (L / d + 1), `2*(${L}/${d}+1)`, 150, `Die Weg-Skizze: zwei Reihen mit je ${L / d + 1} Bäumen.`);
    html += part('Erfinde selbst eine Sachaufgabe, bei der eine Skizze hilft.');
    html += write(2, W, 'Die eigene Sachaufgabe: eine Aufgabe mit Längen, Abständen oder Reihen, dazu Skizze und Rechnung.');
  }
  const ex = teacher('Sachaufgaben mit Skizze lösen', 'Eine Skizze zeigt, was in der Aufgabe passiert: Umfang beim Zaun, Teilstrecken beim Weg, Reihen beim Regal. Beim Zaun mit Pfählen zeigt sie die Falle: Es gibt einen Pfahl mehr als Abstände, wenn auch am Ende einer steht.',
    'Eine Skizze ist kein schönes Bild: Striche, Punkte und Zahlen reichen. Lassen Sie die Kinder ihre Skizzen vergleichen.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-994 Würfelnetze und Würfel kippen */
const orient = (cs, rng) => rng.pick(C.images(cs));
const baseDie = { top: 1, front: 2, right: 3 };
const yaw = (d) => ({ top: d.top, front: d.right, right: 7 - d.front });
function randomDie(rng) { let d = baseDie; for (let i = 0; i < 6; i++) d = rng.int(0, 2) === 0 ? yaw(d) : C.tip(d, rng.pick(['r', 'l', 'v', 'h'])); return d; }
const TIPW = { r: 'nach rechts', l: 'nach links', v: 'nach vorne', h: 'nach hinten' };
const cellKey = (cs) => cs.map((c) => c.join(',')).join(';');
MODES.netze = (lv, rng) => {
  let html = '';
  const HX = C.hexominoes(), nets = HX.filter((h) => h.net), nons = HX.filter((h) => !h.net);
  if (lv === 1) {
    html += part('Kann man aus dem Netz einen Würfel falten? Kreise ein.');
    const kinds = rng.shuffle([true, true, true, false, false, false]), ns = rng.shuffle(nets), xs = rng.shuffle(nons);
    let ni = 0, xi = 0;
    html += grid(kinds.map((k) => { const cs = orient((k ? ns[ni++] : xs[xi++]).cells, rng); return `${fig(A.squareNet(cs, 18))}<div style="flex:1"></div>${pick(['ja', 'nein'], k ? 0 : 1, { vertical: true, gap: 6, calc: `net:${cellKey(cs)}` })}`; }), 3, 134);
    html += part('Welches Netz ergibt einen Würfel? Kreuze an.');
    const pos = positions(rng, 2, 3);
    for (let i = 0; i < 2; i++) {
      const o = put(orient(ns[3 + i].cells, rng), xs.slice(3 + 2 * i, 5 + 2 * i).map((h) => orient(h.cells, rng)), pos[i]);
      // the Lösung names the net by its place ("2. Netz von links"), never by cell codes
      html += card(pick(o.map((cs, j) => ({ html: fig(A.squareNet(cs, 19)), text: `${j + 1}. Netz von links` })), pos[i], { kind: 'tick', gap: 30, calc: `netof:${o.map(cellKey).join('|')}` }), 168, 'justify-content:center');
    }
  } else if (lv === 2) {
    html += part('Falte in Gedanken: Welche Fläche liegt der farbigen Fläche gegenüber? Kreise ein.');
    const cells = [];
    for (let i = 0; i < 4; i++) {
      const cs = orient(rng.pick(nets).cells, rng), keys = cs.map((c) => c.join(','));
      const sh = rng.pick(keys), opp = C.oppositeCell(cs, sh.split(',').map(Number)).join(',');
      const labs = rng.shuffle([opp, ...rng.shuffle(keys.filter((k) => k !== sh && k !== opp)).slice(0, 2)]), L = {};
      labs.forEach((k, j) => { L[k] = 'ABC'[j]; });
      cells.push(`${fig(A.squareNet(cs, 26, L, sh))}<div style="flex:1"></div>${pick(['A', 'B', 'C'], labs.indexOf(opp), { vertical: true, gap: 6, calc: `opp:${keys.join(';')}:${sh}:${labs.join(';')}` })}`);
    }
    html += grid(cells, 2, 176);
    html += part('Beim Spielwürfel ergeben gegenüberliegende Augenzahlen zusammen 7. Welche Zahl fehlt?');
    const cells2 = [], seen7 = new Set();
    for (let i = 0; i < 2; i++) {
      let cs; do { cs = orient(rng.pick(nets).cells, rng); } while (seen7.has(cs.map((c) => c.join(',')).join(';'))); seen7.add(cs.map((c) => c.join(',')).join(';')); // two different nets
      const f = C.foldNet(cs), keys = cs.map((c) => c.join(','));
      const val = {}, pairs = rng.shuffle([[1, 6], [2, 5], [3, 4]]);
      [['U', 'D'], ['N', 'S'], ['E', 'W']].forEach(([x, y], j) => { const [p, q] = rng.int(0, 1) ? pairs[j] : pairs[j].slice().reverse(); for (const k of keys) { if (f[k] === x) val[k] = p; if (f[k] === y) val[k] = q; } });
      const miss = rng.pick(keys), L = {}; for (const k of keys) L[k] = k === miss ? '?' : String(val[k]);
      cells2.push(`${fig(A.squareNet(cs, 28, L))}<div style="flex:1"></div>${ln([t('? =', 16), ans(val[miss], { calc: `die7:${keys.join(';')}:${miss}:${keys.map((k) => (k === miss ? '?' : val[k])).join(';')}` })], 6)}`);
    }
    html += grid(cells2, 2, 176);
  } else {
    html += part('Kippe den Würfel in Pfeilrichtung. Welche Zahl liegt dann oben? Gegenüber ergibt immer 7.');
    // the direction is drawn (an arrow on the floor), so "links" cannot be misread in the Schrägbild; every task once on the page
    const cells = [], seenT = new Set();
    for (let i = 0; i < 6; i++) {
      let d, ts; do { d = randomDie(rng); ts = i < 2 ? [rng.pick(['r', 'l', 'v', 'h'])] : [rng.pick(['r', 'l']), rng.pick(['v', 'h'])]; } while (seenT.has(`${d.top}${d.front}${d.right}:${ts.join('')}`));
      seenT.add(`${d.top}${d.front}${d.right}:${ts.join('')}`); const e = C.tipAll(d, ts);
      cells.push(`${fig(A.isoDie(d.top, d.front, d.right, 62))}<div style="display:flex;flex-direction:column;gap:6px">${ln([fig(A.tipArrows(ts, ts.length > 1 ? 56 : 76)), KIT.sent(ts.length > 1 ? 'Erst Pfeil 1, dann Pfeil 2.' : 'Ein Mal kippen.', 96)], 6)}${ln([t('oben:', 15), ans(e.top, { calc: `tip:${d.top}${d.front}${d.right}:${ts.join('')}` })], 6)}</div>`);
    }
    html += grid(cells, 2, 150);
    html += part('Welche Zahl liegt unten?');
    const rows = [];
    // two dice with different numbers on top
    let d0; for (let i = 0; i < 2; i++) { let d; do { d = randomDie(rng); } while (d0 && d.top === d0.top); d0 = d; rows.push(`${fig(A.isoDie(d.top, d.front, d.right, 52))}${ln([t('unten:', 15), ans(7 - d.top, { calc: `7-${d.top}` })], 6)}`); }
    html += grid(rows, 2, 120);
    note('Der Pfeil auf dem Boden zeigt, wohin der Würfel rollt: über die Kante auf dieser Seite. Vorne ist die Seite, die man ganz sieht; rechts die schräge Seite.');
  }
  const ex = teacher('Würfelnetze und Würfel kippen', 'Aus 11 verschiedenen Netzen kann man einen Würfel falten. Die Kinder prüfen Netze, finden gegenüberliegende Flächen und nutzen beim Spielwürfel, dass gegenüberliegende Augenzahlen zusammen 7 ergeben.',
    'Lassen Sie die Netze ausschneiden und falten: Die Kinder prüfen ihre Antworten selbst. Für das Kippen hilft ein echter Spielwürfel.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-995 Im Gitter vergrößern und verkleinern */
const SHAPES = [
  [[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]],
  [[0, 0], [3, 0], [3, 1], [2, 1], [2, 2], [0, 2]],
  [[0, 0], [1, 0], [1, 1], [3, 1], [3, 2], [0, 2]],
  [[0, 0], [2, 0], [2, 2], [1, 2], [1, 3], [0, 3]],
  [[0, 1], [1, 1], [1, 0], [2, 0], [2, 2], [0, 2]],
];
const scale = (pts, kx, ky) => pts.map(([x, y]) => [x * kx, y * ky]);
const move = (pts, dx, dy) => pts.map(([x, y]) => [x + dx, y + dy]);
const bbox = (pts) => [Math.max(...pts.map((p) => p[0])) - Math.min(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1])) - Math.min(...pts.map((p) => p[1]))];
const areaOf = (pts) => Math.abs(pts.reduce((s, [x, y], i) => { const [u, v] = pts[(i + 1) % pts.length]; return s + x * v - u * y; }, 0)) / 2;
const ptsKey = (pts) => pts.map((p) => p.join(',')).sort().join(';');
MODES.vergroessern = (lv, rng) => {
  let html = '';
  const one = (pts, s, cols, rows, fill = '#F3C9C2') => fig(A.karo(cols, rows, s, { figures: [{ pts: move(pts, 1, 1), fill }] }));
  if (lv <= 2) {
    const big = lv === 1;
    html += part(big ? 'Welche Figur ist doppelt so groß wie die Vorlage? Kreuze an.' : 'Welche Figur ist halb so groß wie die Vorlage? Kreuze an.');
    const pos = positions(rng, 2, 3), bases = rng.shuffle(SHAPES);
    for (let i = 0; i < 2; i++) {
      const base = big ? bases[i] : scale(bases[i], 2, 2);
      const right = big ? scale(base, 2, 2) : scale(base, 0.5, 0.5), w1 = big ? scale(base, 2, 1) : scale(base, 0.5, 1), w2 = big ? scale(base, 3, 3) : scale(base, 1, 0.5);
      const o = put(right, [w1, w2], pos[i]);
      html += card(`<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${t('Vorlage', 14)}${one(base, 12, 9, 9)}</div><div style="flex:1"></div>${pick(o.map((p, j) => ({ html: one(p, 12, 11, 11, '#BFD8F0'), text: `Figur ${j + 1}` })), pos[i], { kind: 'tick', gap: 12, wrap: 'flex-wrap:nowrap', calc: `scale:${big ? 2 : 0.5}:${ptsKey(base)}:${o.map(ptsKey).join('|')}` })}`, 178);
    }
    html += part(big ? 'Zeichne die Figur doppelt so groß.' : 'Zeichne die Figur halb so groß.');
    const b = big ? bases[2] : scale(bases[2], 2, 2);
    html += `<div data-mc-open="1" style="display:flex">${fig(A.karo(30, big ? 10 : 9, 22, { figures: [{ pts: move(b, 1, 1), fill: '#F3C9C2' }] }))}</div>`;
    note(big ? 'Die vergrößerte Figur: jede Seite doppelt so lang (in Kästchen gezählt).' : 'Die verkleinerte Figur: jede Seite halb so lang (in Kästchen gezählt).');
  } else {
    html += part('Die Figur wird doppelt so groß gezeichnet. Zähle und rechne.');
    const cells = [], bases = rng.shuffle(SHAPES);
    for (let i = 0; i < 2; i++) {
      const base = bases[i], [bw, bh] = bbox(base), ar = areaOf(base);
      cells.push(`${one(base, 20, 5, 5)}<div style="display:flex;flex-direction:column;gap:6px">${ln([t('Breite:', 15), ans(bw, { calc: `bw:${ptsKey(base)}` }), t('Höhe:', 15), ans(bh, { calc: `bh:${ptsKey(base)}` })], 6)}${ln([t('Doppelt so groß – Breite:', 15), ans(2 * bw, { calc: `2*${bw}` }), t('Höhe:', 15), ans(2 * bh, { calc: `2*${bh}` })], 6)}${ln([t('Kästchen der Figur:', 15), ans(ar, { calc: `area:${ptsKey(base)}` })], 6)}${ln([t('Kästchen der vergrößerten Figur:', 15), ans(4 * ar, { calc: `4*${ar}` })], 6)}</div>`);
    }
    html += grid(cells, 1, 160);
    html += part('Zeichne die Figur doppelt so groß. Was fällt dir bei den Kästchen auf?');
    html += `<div data-mc-open="1" style="display:flex">${fig(A.karo(30, 9, 22, { figures: [{ pts: move(bases[2], 1, 1), fill: '#F3C9C2' }] }))}</div>`;
    html += write(1, W, 'Die Entdeckung: Die große Figur hat viermal so viele Kästchen, weil Breite und Höhe doppelt so groß sind.');
  }
  const ex = teacher('Im Gitter vergrößern und verkleinern', 'Doppelt so groß heißt: Jede Seite wird doppelt so lang, in die Breite und in die Höhe. Die Form bleibt gleich. Eine doppelt so große Figur hat viermal so viele Kästchen.',
    'Ein häufiger Fehler: Nur die Breite wird verdoppelt. Lassen Sie die Kinder Seite für Seite die Kästchen zählen.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-996 Spiegelbild zeichnen */
const mirrorX = (pts, ax) => pts.map(([x, y]) => [2 * ax - x, y]);
MODES.spiegeln = (lv, rng) => {
  let html = '';
  const mk = (gap) => { for (;;) { const s = rng.pick(SHAPES), [bw] = bbox(s), ax = 7, base = move(s, ax - gap - bw, 1); if (ptsKey(mirrorX(base, ax)) !== ptsKey(move(base, 2 * gap + bw, 0))) return { base, ax, gap, bw }; } };
  const optionsFor = ({ base, ax, gap, bw }) => { const m = mirrorX(base, ax); return { right: m, w1: move(base, 2 * gap + bw, 0), w2: move(m, -gap, 0) }; };
  const pic2 = (base, ax, cand, s = 12) => fig(A.karo(14, 6, s, { axis: { x: ax }, figures: [{ pts: base, fill: '#F3C9C2' }, ...(cand ? [{ pts: cand, fill: '#BFD8F0' }] : [])] }));
  const tickRow = (f, p) => { const o3 = optionsFor(f), o = put(o3.right, [o3.w1, o3.w2], p); return card(pick(o.map((c, j) => ({ html: pic2(f.base, f.ax, c), text: `Bild ${j + 1}` })), p, { kind: 'tick', gap: 14, wrap: 'flex-wrap:nowrap', calc: `mirror:${ptsKey(f.base)}:${f.ax}:${o.map(ptsKey).join('|')}` }), 118, 'justify-content:center'); };
  if (lv === 1) {
    html += part('Welches Spiegelbild ist richtig? Kreuze an.');
    const pos = positions(rng, 3, 3);
    for (let i = 0; i < 3; i++) html += tickRow(mk(rng.int(1, 2)), pos[i]);
    html += part('Zeichne das Spiegelbild. Die Figur liegt an der Spiegelachse.');
    const s = rng.pick(SHAPES), [bw] = bbox(s);
    html += `<div data-mc-open="1" style="display:flex">${fig(A.karo(26, 8, 24, { axis: { x: 13 }, figures: [{ pts: move(s, 13 - bw, 2), fill: '#F3C9C2' }] }))}</div>`;
    note('Das Spiegelbild: gleich groß, umgeklappt, auf der anderen Seite direkt an der Achse.');
  } else if (lv === 2) {
    html += part('Zeichne das Spiegelbild. Achte auf den Abstand zur Spiegelachse.');
    for (let i = 0; i < 2; i++) { const s = rng.pick(SHAPES), [bw] = bbox(s), g = rng.int(1, 3); html += `<div data-mc-open="1" style="display:flex">${fig(A.karo(26, 6, 24, { axis: { x: 13 }, figures: [{ pts: move(s, 13 - g - bw, 1), fill: '#F3C9C2' }] }))}</div>`; }
    html += part('Welches Spiegelbild ist richtig? Kreuze an.');
    const pos = positions(rng, 2, 3);
    for (let i = 0; i < 2; i++) html += tickRow(mk(rng.int(2, 3)), pos[i]);
    note('Die Spiegelbilder: gleich groß, umgeklappt, jeder Eckpunkt genauso weit von der Achse entfernt wie vorher.');
  } else {
    html += part('Zeichne das Spiegelbild an der waagerechten Achse.');
    const s = rng.pick(SHAPES), [, bh] = bbox(s), g = rng.int(1, 2);
    html += `<div data-mc-open="1" style="display:flex">${fig(A.karo(20, 12, 22, { axis: { y: 6 }, figures: [{ pts: move(s, 4, 6 - g - bh), fill: '#F3C9C2' }] }))}</div>`;
    html += part('Ist das Spiegelbild richtig? Kreise ein.');
    const tr = rng.shuffle([true, false, rng.int(0, 1) === 1]);
    html += grid(tr.map((okk) => { const f = mk(rng.int(1, 2)), o3 = optionsFor(f), c = okk ? o3.right : rng.pick([o3.w1, o3.w2]); return `${pic2(f.base, f.ax, c)}<div style="flex:1"></div>${pick(['richtig', 'falsch'], okk ? 0 : 1, { calc: `mirrorok:${ptsKey(f.base)}:${f.ax}:${ptsKey(c)}` })}`; }), 1, 92);
    note('Das Spiegelbild an der waagerechten Achse: nach unten umgeklappt, jeder Eckpunkt genauso weit von der Achse entfernt.');
  }
  const ex = teacher('Spiegelbild zeichnen: auch mit Abstand zur Achse', 'Beim Spiegeln wird die Figur an der Achse umgeklappt: Jeder Punkt liegt auf der anderen Seite genauso weit von der Achse entfernt. Liegt die Figur nicht an der Achse, hat auch das Spiegelbild diesen Abstand.',
    'Lassen Sie die Kinder Eckpunkt für Eckpunkt die Kästchen bis zur Achse zählen. Ein Taschenspiegel auf der Achse zeigt, ob das Bild stimmt.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-997 Bandornamente und Parkette */
const MOTIF = [[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]];
const flipX = (pts) => { const [bw] = bbox(pts); return pts.map(([x, y]) => [bw - x, y]); };
const rot90 = (pts) => { const [, bh] = bbox(pts); return pts.map(([x, y]) => [bh - y, x]); };
const TRANS = { verschoben: (p) => p, gespiegelt: flipX, gedreht: rot90 };
const regular = (n, r, cx, cy, rot = -Math.PI / 2) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(rot + (2 * Math.PI * i) / n), cy + r * Math.sin(rot + (2 * Math.PI * i) / n)]);
const polySvg = (pts) => A.svg(80, 80, `<polygon points="${pts.map(([x, y]) => `${A.f1(x)},${A.f1(y)}`).join(' ')}" fill="#BFD8F0" stroke="#2E5C8A" stroke-width="2.6" stroke-linejoin="round"/>`, 'data-mc-art="shape"');
const TILES = [
  ['Quadrat', true, () => polySvg([[12, 12], [68, 12], [68, 68], [12, 68]])],
  ['Rechteck', true, () => polySvg([[6, 22], [74, 22], [74, 58], [6, 58]])],
  ['Dreieck', true, () => polySvg(regular(3, 36, 40, 46))],
  ['Sechseck', true, () => polySvg(regular(6, 34, 40, 40, 0))],
  ['Raute', true, () => polySvg([[40, 6], [70, 40], [40, 74], [10, 40]])],
  ['Fünfeck', false, () => polySvg(regular(5, 34, 40, 42))],
  ['Achteck', false, () => polySvg(regular(8, 34, 40, 40, Math.PI / 8))],
  ['Kreis', false, () => A.svg(80, 80, '<circle cx="40" cy="40" r="32" fill="#BFD8F0" stroke="#2E5C8A" stroke-width="2.6"/>', 'data-mc-art="shape"')],
];
MODES.band = (lv, rng) => {
  let html = '';
  const TK = Object.keys(TRANS);
  if (lv === 1) {
    html += part('Wie kommt die blaue Figur aus der roten? Kreise ein.');
    let ks; do { ks = Array.from({ length: 6 }, () => rng.pick(TK)); } while (new Set(ks).size < 3 || run3(ks));
    html += grid(ks.map((k) => `${fig(A.karo(10, 5, 15, { figures: [{ pts: move(MOTIF, 1, 1), fill: '#F3C9C2' }, { pts: move(TRANS[k](MOTIF), 5, 1), fill: '#BFD8F0' }] }))}<div style="flex:1"></div>${pick(TK, TK.indexOf(k), { vertical: true, gap: 4, calc: `trans:${k}` })}`), 2, 120);
    html += part('Wie geht das Bandornament weiter? Kreuze die nächste Figur an.');
    const pos = positions(rng, 2, 3), rules = rng.shuffle(['gespiegelt', 'gedreht']);
    for (let i = 0; i < 2; i++) {
      const rule = rules[i], seq = [MOTIF];
      for (let j = 1; j < 4; j++) seq.push(rule === 'gespiegelt' ? (j % 2 ? flipX(MOTIF) : MOTIF) : rot90(seq[j - 1]));
      const next = rule === 'gespiegelt' ? MOTIF : rot90(seq[3]);
      const o = put(next, [flipX(next), rule === 'gespiegelt' ? rot90(MOTIF) : seq[3]], pos[i]);
      html += card(`${fig(A.karo(17, 5, 14, { figures: seq.map((p, j) => ({ pts: move(p, 1 + 4 * j, 1), fill: '#BFD8F0' })) }))}<div style="flex:1"></div>${pick(o.map((p, j) => ({ html: fig(A.karo(5, 5, 14, { figures: [{ pts: move(p, 1, 1), fill: '#BFD8F0' }] })), text: `Figur ${j + 1}` })), pos[i], { kind: 'tick', gap: 10, wrap: 'flex-wrap:nowrap', calc: `band:${rule}:${seq.map(ptsKey).join('|')}:${o.map(ptsKey).join('|')}` })}`, 116, 'padding:0 10px');
    }
  } else if (lv === 2) {
    html += part('Nach welcher Regel geht das Band? Kreise ein. Zeichne zwei Figuren weiter.');
    for (const rule of rng.shuffle(TK)) {
      const seq = [MOTIF]; for (let j = 1; j < 3; j++) seq.push(rule === 'verschoben' ? MOTIF : rule === 'gespiegelt' ? (j % 2 ? flipX(MOTIF) : MOTIF) : rot90(seq[j - 1]));
      html += card(`${fig(A.karo(23, 5, 18, { figures: seq.map((p, j) => ({ pts: move(p, 1 + 4 * j, 1), fill: '#BFD8F0' })) }))}<div style="flex:1"></div>${pick(TK, TK.indexOf(rule), { vertical: true, gap: 4, calc: `bandrule:${seq.map(ptsKey).join('|')}` })}`, 134, 'padding:0 10px', 'data-mc-open="1"');
    }
    html += part('Erfinde ein eigenes Bandornament.');
    html += `<div data-mc-open="1" style="display:flex">${fig(A.karo(30, 6, 22))}</div>`;
    note('Das Weiterzeichnen: Die nächsten zwei Figuren folgen derselben Regel. Das eigene Band: jede Figur, die nach einer Regel wiederholt wird.');
  } else {
    html += part('Kann man mit dieser Form eine Fläche ohne Lücken auslegen (parkettieren)? Kreise ein.');
    html += grid(rng.shuffle(TILES).map(([n, ok, f]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${fig(f())}${t(n, 14)}</div><div style="flex:1"></div>${pick(['ja', 'nein'], ok ? 0 : 1, { vertical: true, gap: 4, calc: `tile:${n}` })}`), 3, 124);
    html += part('Setze das Parkett fort.');
    const fs = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) fs.push({ pts: move([[0, 0], [2, 0], [2, 1], [0, 1]], 1 + 2 * c + (r % 2), 1 + r), fill: (r + c) % 2 ? '#BFD8F0' : '#F3C9C2' });
    html += `<div data-mc-open="1" style="display:flex">${fig(A.karo(30, 7, 22, { figures: fs }))}</div>`;
    note('Die Formen: Quadrat, Rechteck, Dreieck (gleichseitig), Sechseck (regelmäßig) und Raute parkettieren; Kreis, Fünfeck und Achteck lassen Lücken. Das Parkett: Ziegelmuster aus Rechtecken (2 Kästchen lang, 1 hoch), jede Reihe um ein Kästchen verschoben.');
  }
  const ex = teacher('Verschieben, spiegeln, drehen: Bandornamente und Parkette', 'Eine Figur kann verschoben, gespiegelt oder gedreht werden. Bandornamente wiederholen eine Figur nach einer Regel; Parkette bedecken eine Fläche ohne Lücken und ohne Überlappung.',
    lv === 3 ? 'Legen Sie Formen aus Pappe aus: Wo bleiben Lücken? Die Kinder legen jede Form mehrmals nebeneinander, bevor sie ankreuzen.' : 'Die Figur auf dem Blatt hat keine Symmetrie, darum ist jede Bewegung eindeutig. Lassen Sie die Kinder die Figur aus Papier ausschneiden und die Bewegung nachmachen.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-998 Lageplan und Wegeplan */
const LAND = [['miscellaneous/house', 'Haus'], ['christmas/church', 'Kirche'], ['toys/slide', 'Rutsche'], ['toys/swing', 'Schaukel'], ['toys/sandbox', 'Sandkasten'], ['furniture/bench', 'Bank'], ['camping/tent', 'Zelt'], ['around the house/mailbox', 'Briefkasten']];
const HEADW = { N: 'nach oben', O: 'nach rechts', S: 'nach unten', W: 'nach links' };
const OPPH = { N: 'S', S: 'N', O: 'W', W: 'O' };
MODES.lageplan = (lv, rng) => {
  let html = '';
  const choose = (right, pool, p) => { const o = rng.shuffle(pool.filter((x) => x !== right)).slice(0, 2); o.splice(p, 0, right); return o; };
  if (lv === 1) {
    const names = rng.shuffle(CHILDREN).slice(0, 8), back = names.slice(0, 4), front = names.slice(4);
    const seat = (n) => `<div data-dk-box style="width:110px;height:44px;box-sizing:border-box;border:2px solid #9A6B3A;border-radius:6px;background:#F6E2A8;display:flex;align-items:center;justify-content:center">${t(n, 16)}</div>`;
    html += part('So sitzen die Kinder am Gruppentisch. Sieh dir den Plan an.');
    html += card(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:100%">${t('Tafel', 15, 'padding:2px 40px;background:#3E6B55;color:#FFFFFF;border-radius:4px')}<div style="display:flex;align-items:center;gap:14px">${t('Tür', 14)}<div style="display:flex;flex-direction:column;gap:4px"><div style="display:flex;gap:4px">${front.map(seat).join('')}</div><div style="height:10px;background:#E8DCC2;border-radius:3px"></div><div style="display:flex;gap:4px">${back.map(seat).join('')}</div></div>${t('Fenster', 14)}</div></div>`, 200);
    html += part('Lies und kreise den Namen ein.');
    const pos = positions(rng, 5, 3);
    for (let i = 0; i < 2; i++) { const j = rng.int(0, 3), [a, b] = rng.int(0, 1) ? [front[j], back[j]] : [back[j], front[j]]; html += card(`${KIT.sent(`Wer sitzt ${a} gegenüber?`, 300)}<div style="flex:1"></div>${pick(choose(b, names, pos[i]), pos[i], { calc: `gegenueber:${front.join(',')}/${back.join(',')}:${a}` })}`, 62); }
    for (let i = 2; i < 4; i++) { const row = i === 2 ? front : back, j = rng.int(1, 2); html += card(`${KIT.sent(`Wer sitzt zwischen ${row[j - 1]} und ${row[j + 1]}?`, 300)}<div style="flex:1"></div>${pick(choose(row[j], names, pos[i]), pos[i], { calc: `zwischen:${row.join(',')}:${row[j - 1]},${row[j + 1]}` })}`, 62); }
    html += card(`${KIT.sent('Wer sitzt nah an der Tafel und am Fenster?', 300)}<div style="flex:1"></div>${pick(choose(front[3], names, pos[4]), pos[4], { calc: `ecke:${front.join(',')}` })}`, 62);
  } else {
    const cols = 7, rows = 5, lm = [], taken = new Set();
    const putAt = (c, p) => { lm.push({ p: p[0], name: p[1], c }); taken.add(c.join(',')); };
    const cellsOf = () => Object.fromEntries(lm.map((x) => [x.c.join(','), { src: K.src(x.p), pic: x.p }]));
    if (lv === 2) {
      const pool = rng.shuffle(LAND), me = [rng.int(1, cols - 2), rng.int(1, rows - 2)], h = rng.pick(C.HEAD);
      taken.add(me.join(','));
      ['vorn', 'hinten', 'links', 'rechts'].forEach((side, i) => putAt(C.relCell(me, h, side), pool[i]));
      for (let i = 4; i < 6; i++) { let c; do { c = [rng.int(0, cols - 1), rng.int(0, rows - 1)]; } while (taken.has(c.join(',')) || c[0] === me[0] || c[1] === me[1]); /* never in the child's row or column: only one thing lies on each side */ putAt(c, pool[i]); }
      html += part(`Das Kind steht beim Pfeil und schaut ${HEADW[h]}. Was ist wo? Kreise ein.`);
      html += card(fig(A.plan(cols, rows, 54, { cells: cellsOf(), start: me, heading: h })), 5 * 54 + 14, 'justify-content:center');
      const pos = positions(rng, 5, 3), names = lm.map((x) => x.name), at = (c) => lm.find((x) => x.c.join(',') === c.join(',')).name;
      const Q = { vorn: 'Was ist vor dem Kind?', hinten: 'Was ist hinter dem Kind?', links: 'Was ist links vom Kind?', rechts: 'Was ist rechts vom Kind?' };
      rng.shuffle(['vorn', 'hinten', 'links', 'rechts']).forEach((side, i) => { html += card(`${KIT.sent(Q[side], 260)}<div style="flex:1"></div>${pick(choose(at(C.relCell(me, h, side)), names, pos[i]), pos[i], { calc: `rel:${me.join(',')}:${h}:${side}` })}`, 58); });
      html += part('Das Kind dreht sich um. Was ist jetzt links von ihm?');
      html += card(`${KIT.sent('Jetzt links vom Kind:', 260)}<div style="flex:1"></div>${pick(choose(at(C.relCell(me, OPPH[h], 'links')), names, pos[4]), pos[4], { calc: `rel:${me.join(',')}:${OPPH[h]}:links` })}`, 58);
      note('Links und rechts gelten so, wie das Kind schaut (Pfeilrichtung), nicht wie das Blatt liegt. Dreht es sich um, tauschen links und rechts.');
    } else {
      const start = [rng.int(0, cols - 1), rng.int(0, rows - 1)];
      let h0, items = [];
      for (let k = 0; k < 500 && items.length < 4; k++) {
        lm.length = 0; taken.clear(); taken.add(start.join(','));
        const pool = rng.shuffle(LAND);
        for (let i = 0; i < 7; i++) { let c; do { c = [rng.int(0, cols - 1), rng.int(0, rows - 1)]; } while (taken.has(c.join(','))); putAt(c, pool[i]); }
        h0 = rng.pick(C.HEAD); items = [];
        const at = new Map(lm.map((x) => [x.c.join(','), x]));
        for (let tries = 0; tries < 300 && items.length < 4; tries++) {
          const st = [['g', rng.int(1, 3)], [rng.pick(['l', 'r'])], ['g', rng.int(1, 3)]];
          if (rng.int(0, 1)) st.push([rng.pick(['l', 'r'])], ['g', rng.int(1, 2)]);
          const w = C.walkTurns(start, h0, st);
          if (w.cells.some(([c, r]) => c < 0 || r < 0 || c >= cols || r >= rows)) continue;
          const end = at.get(w.end.join(','));
          if (!end || w.cells.slice(1, -1).some((c) => at.has(c.join(','))) || items.some((x) => x.end === end.name)) continue;
          items.push({ st, end: end.name });
        }
      }
      if (items.length < 4) throw new Error('math-de-c2: no street plan');
      html += part(`Du startest beim Pfeil und schaust ${HEADW[h0]}. Geh den Weg. Wo kommst du an? Kreise ein.`);
      html += card(fig(A.plan(cols, rows, 44, { cells: cellsOf(), start, heading: h0 })), 5 * 44 + 14, 'justify-content:center');
      const pos = positions(rng, 4, 3), names = lm.map((x) => x.name);
      const say = (st) => st.map((s) => (s[0] === 'g' ? `${s[1]} Kästchen geradeaus` : s[0] === 'l' ? 'links abbiegen' : 'rechts abbiegen')).join(', ');
      items.forEach((it, i) => { html += card(`${KIT.sent(`${say(it.st)}.`, 280)}<div style="flex:1"></div>${pick(choose(it.end, names, pos[i]), pos[i], { gap: 8, calc: `turns:${start.join(',')}:${h0}:${it.st.map((s) => s.join('')).join(',')}` })}`, 92); });
      note('Beim Abbiegen dreht man sich: Links und rechts gelten aus der Sicht dessen, der geht.');
    }
  }
  const ex = teacher('Lageplan und Wegeplan: Wo liegt was?', 'Im Lageplan sieht man alles von oben. Die Kinder beschreiben Lagen (gegenüber, zwischen, vor, hinter, links, rechts) und gehen Wege mit Abbiegen. Links und rechts hängen davon ab, wohin man schaut.',
    'Stellen Sie die Situation nach: Ein Kind steht im Klassenzimmer und schaut zur Tür; die anderen sagen, was links und rechts von ihm ist. Dann dreht es sich um.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-999 Größen umwandeln und ordnen */
const CONV = [
  (r) => { const a = r.int(2, 9), b = r.int(1, 4), c = r.int(11, 89), k = r.int(2, 5), d = r.int(2, 6), e = r.int(11, 89); return [[`${a} m =`, a * 100, 'cm', `${a}*100`], [`${b} m ${c} cm =`, b * 100 + c, 'cm', `${b}*100+${c}`], [`${d * 100 + e} cm =`, `${d} m ${e} cm`, '', `mcm:${d * 100 + e}`], ['ein halber Meter =', 50, 'cm', '100/2'], [`${k} km =`, k * 1000, 'm', `${k}*1000`], ['ein halber Kilometer =', 500, 'm', '1000/2']]; },
  (r) => { const a = r.int(2, 9), b = r.int(1, 3), c = r.int(101, 899), d = r.int(2, 8); return [[`${a} kg =`, a * 1000, 'g', `${a}*1000`], [`${b} kg ${c} g =`, b * 1000 + c, 'g', `${b}*1000+${c}`], ['ein halbes Kilogramm =', 500, 'g', '1000/2'], ['ein Viertelkilogramm =', 250, 'g', '1000/4'], [`${d * 1000} g =`, d, 'kg', `${d * 1000}/1000`], ['ein Dreiviertelkilogramm =', 750, 'g', '3*1000/4']]; },
  (r) => { const a = r.int(2, 5), b = r.int(1, 2), c = r.pick([10, 15, 20, 40]); return [[`${a} min =`, a * 60, 's', `${a}*60`], ['eine halbe Minute =', 30, 's', '60/2'], ['eine Viertelstunde =', 15, 'min', '60/4'], ['eine Dreiviertelstunde =', 45, 'min', '3*60/4'], [`${b} h ${c} min =`, b * 60 + c, 'min', `${b}*60+${c}`], ['eine halbe Stunde =', 30, 'min', '60/2']]; },
];
const ORDER = [
  (r) => { const a = r.int(60, 95), b = 100 * r.int(1, 2), c = 100 + r.int(1, 9) * 10, d = r.int(121, 199); return [[`${a} cm`, a], [`${b / 100} m`, b], [`1 m ${c - 100} cm`, c], [`${d} cm`, d]]; },
  (r) => { const a = r.int(300, 900), c = 1000 + r.int(1, 9) * 100, d = r.int(1101, 1999); return [[`${a} g`, a], ['1 kg', 1000], [`1 kg ${c - 1000} g`, c], [`${d} g`, d]]; },
  (r) => { const c = 60 + r.pick([10, 20, 40]), d = r.int(35, 55); return [['eine Viertelstunde', 15], ['eine halbe Stunde', 30], [`1 h ${c - 60} min`, c], [`${d} min`, d]]; },
];
/** the <, >, = items: rel is what the left side is compared with the right side; sg turns it into a step of the right side */
const sgOf = (rel) => (rel === '<' ? 1 : rel === '>' ? -1 : 0);
const CMPS = [
  (r, R) => { const a = r.int(1, 5), k = r.int(2, 4), b = r.int(2, 6), c = r.int(2, 9);
    return [[[`${a} m`, a * 100], [`${a * 100 + sgOf(R[0]) * r.pick([1, 5, 10])} cm`, a * 100 + 0]],
      [['ein halber Meter', 50], [`${50 + sgOf(R[1]) * r.pick([5, 10, 20])} cm`, 0]],
      [[`${k} km`, k * 1000], [`${k * 1000 + sgOf(R[2]) * r.pick([100, 200, 500])} m`, 0]],
      [[`${b} m ${c} cm`, b * 100 + c], [`${R[3] === '=' ? b * 100 + c : R[3] === '<' ? b * 100 + c * 10 : b * 100 + c - 1} cm`, 0]]]; },
  (r, R) => { const a = r.int(1, 4), b = r.int(1, 3), c = r.pick([20, 30, 40, 50, 60, 70, 80]);
    return [[[`${a} kg`, a * 1000], [`${a * 1000 + sgOf(R[0]) * r.pick([100, 200, 500])} g`, 0]],
      [['ein halbes Kilogramm', 500], [`${500 + sgOf(R[1]) * r.pick([50, 100, 200])} g`, 0]],
      [['ein Viertelkilogramm', 250], [`${250 + sgOf(R[2]) * r.pick([50, 100])} g`, 0]],
      [[`${b} kg ${c} g`, b * 1000 + c], [`${R[3] === '=' ? b * 1000 + c : R[3] === '<' ? b * 1000 + c * 10 : b * 1000 + c - 10} g`, 0]]]; },
  (r, R) => { const a = r.int(2, 4), c = r.pick([10, 20, 40]);
    return [[['eine halbe Stunde', 30], [`${30 + sgOf(R[0]) * r.pick([5, 10])} min`, 0]],
      [[`${a} min`, a * 60], [`${a * 60 + sgOf(R[1]) * r.pick([10, 20])} s`, 0]],
      [['eine Viertelstunde', 15], [`${15 + sgOf(R[2]) * 5} min`, 0]],
      [[`1 h ${c} min`, 60 + c], [`${R[3] === '=' ? 60 + c : R[3] === '<' ? 100 + c : 60 + c - 10} min`, 0]]]; },
];
/** the value of a written size in the smallest unit of the line (cm, g, s or min) */
const sizeVal = (txt) => { const n = (re) => { const m = txt.match(re); return m ? Number(m[1]) : 0; };
  if (/ (km|m|cm)\b|Meter/.test(txt)) return /halber Meter/.test(txt) ? 50 : n(/(\d+) km/) * 100000 + n(/(\d+) m\b/) * 100 + n(/(\d+) cm/);
  if (/ (kg|g)\b|kilogramm/i.test(txt)) return /halbes Kilogramm/.test(txt) ? 500 : /Viertelkilogramm/.test(txt) ? 250 : n(/(\d+) kg/) * 1000 + n(/(\d+) g\b/);
  return /halbe Stunde/.test(txt) ? 30 : /Viertelstunde/.test(txt) ? 15 : n(/(\d+) h/) * 60 + n(/(\d+) min/) + n(/(\d+) s\b/) / 60; };
MODES.groessen = (lv, rng) => {
  let html = '';
  html += part(['1 m = 100 cm, 1 km = 1000 m. Wandle um.', '1 kg = 1000 g. Wandle um.', '1 min = 60 s, 1 h = 60 min. Wandle um.'][lv - 1]);
  html += grid(CONV[lv - 1](rng).map(([q, k, u, c]) => ln([eq(q, 16), ans(k, { w: typeof k === 'string' ? 120 : null, calc: c }), u ? t(u, 17) : ''].filter(Boolean), 6)), 2, 56);
  html += part('Ordne. Schreibe 1 bei der kleinsten Größe.');
  let prevRow = '';
  for (let r = 0; r < 2; r++) {
    // never already in order (rising or falling): the ranks would read 1 2 3 4 without comparing
    const sortedRow = (vs) => vs.every((v, i) => !i || v > vs[i - 1]) || vs.every((v, i) => !i || v < vs[i - 1]);
    let set; do { set = rng.shuffle(ORDER[lv - 1](rng)); } while (new Set(set.map((x) => x[1])).size < 4 || sortedRow(set.map((x) => x[1])) || (r && set.map((x) => x[1]).slice().sort((a, b) => a - b).join() === prevRow)); // the second row is another row
    prevRow = set.map((x) => x[1]).slice().sort((a, b) => a - b).join();
    const vals = set.map((x) => x[1]), sorted = vals.slice().sort((a, b) => a - b);
    html += card(set.map(([s, v]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${eq(s, 17)}${ans(sorted.indexOf(v) + 1, { calc: `rank:${vals.join(',')}:${v}` })}</div>`).join('<div style="flex:1"></div>'), 80, 'padding:0 24px');
  }
  html += part('Setze <, > oder = ein.');
  const rels = rng.shuffle(['<', '>', '=', rng.pick(['<', '>'])]);
  html += grid(rng.shuffle(CMPS[lv - 1](rng, rels)).map(([[l], [r]]) => { const a = sizeVal(l), b = sizeVal(r), rel = a < b ? '<' : a > b ? '>' : '='; return ln([eq(l, 17), pick(['<', '>', '='], ['<', '>', '='].indexOf(rel), { gap: 6, calc: `cmp:${a}?${b}` }), eq(r, 17)], 10); }), 1, 48);
  const ex = teacher('Größen umwandeln und ordnen: auch Halbe und Viertel', 'Zum Vergleichen und Ordnen schreibt man Größen in derselben Einheit: 1 m = 100 cm, 1 km = 1000 m, 1 kg = 1000 g, 1 h = 60 min, 1 min = 60 s. Halbe und Viertel: ein halber Meter = 50 cm, ein Viertelkilogramm = 250 g, eine Viertelstunde = 15 min.',
    'Stufe 1 übt Längen, Stufe 2 Gewichte, Stufe 3 Zeit. Achtung bei 3 m 5 cm = 305 cm (nicht 35 cm) und bei der Zeit: 1 h = 60 min, nicht 100 min.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-850 Fahrplan lesen */
const STOPS = ['Bahnhof', 'Schule', 'Rathaus', 'Schwimmbad', 'Zoo'];
const VON = { Bahnhof: 'vom Bahnhof', Schule: 'von der Schule', Rathaus: 'vom Rathaus', Schwimmbad: 'vom Schwimmbad', Zoo: 'vom Zoo' }, BIS = { Bahnhof: 'zum Bahnhof', Schule: 'zur Schule', Rathaus: 'zum Rathaus', Schwimmbad: 'zum Schwimmbad', Zoo: 'zum Zoo' };
MODES.fahrplan = (lv, rng) => {
  let html = '';
  const off = [0]; for (let i = 1; i < 5; i++) off.push(off[i - 1] + rng.int(4, 9));
  const first = rng.int(7, 8) * 60 + rng.pick([5, 10, 15, 20]), every = rng.pick([20, 30]), deps = [first, first + every, first + 2 * every];
  html += part('Lies den Fahrplan.');
  html += card(table([['Haltestelle', 'Bus 1', 'Bus 2', 'Bus 3'], ...STOPS.map((s, i) => [s, ...deps.map((d) => hmTable(d + off[i]))])], { colW: [170, 110, 110, 110], rowH: 34, size: 16 }), 6 * 34 + 20, 'justify-content:center');
  html += part('Beantworte die Fragen.'); // before the items: they take its number
  const Q = [], box = (min, calc) => ans(`${hm(min)} Uhr`, { w: 110, calc }), mins = (v, calc) => ans(`${v} min`, { w: 90, calc });
  const b = rng.int(0, 2), s = rng.int(1, 3);
  if (lv === 1) {
    Q.push([`Wann fährt Bus ${b + 1} am Bahnhof ab?`, box(deps[b], `tt:${deps[b]}+${off[0]}`)]);
    Q.push([`Wann kommt Bus ${b + 1} am Zoo an?`, box(deps[b] + off[4], `tt:${deps[b]}+${off[4]}`)]);
    Q.push([`Wann fährt Bus ${((b + 1) % 3) + 1} an der Haltestelle ${STOPS[s]} ab?`, box(deps[(b + 1) % 3] + off[s], `tt:${deps[(b + 1) % 3]}+${off[s]}`)]);
    Q.push(['Wie viele Minuten fährt der Bus vom Bahnhof bis zum Zoo?', mins(off[4], `${off[4]}-${off[0]}`)]);
    Q.push([`Wie viele Minuten fährt der Bus von der Haltestelle ${STOPS[s]} bis zum Zoo?`, mins(off[4] - off[s], `${off[4]}-${off[s]}`)]);
  } else if (lv === 2) {
    const s2 = rng.int(s + 1, 4), kb = rng.int(0, 2), arrive = deps[kb] + off[4] + rng.int(1, every - 1), at = deps[0] + off[s] + rng.int(1, every - 2);
    Q.push([`Wie lange fährt der Bus ${VON[STOPS[s]]} bis ${BIS[STOPS[s2]]}?`, mins(off[s2] - off[s], `${off[s2]}-${off[s]}`)]);
    Q.push(['Wie viele Minuten liegen zwischen Bus 1 und Bus 2?', mins(every, `${deps[1]}-${deps[0]}`)]);
    Q.push([`Du musst um ${hm(arrive)} Uhr am Zoo sein. Welcher Bus kommt als letzter noch rechtzeitig an?`, pick(['Bus 1', 'Bus 2', 'Bus 3'], kb, { gap: 6, calc: `latest:${deps.map((d) => d + off[4]).join(',')}:${arrive}` })]);
    Q.push([`Du bist um ${hm(at)} Uhr an der Haltestelle ${STOPS[s]}. Wann kommt der nächste Bus?`, box(deps[1] + off[s], `next:${deps.map((d) => d + off[s]).join(',')}:${at}`)]);
    Q.push(['Wie viele Minuten musst du dort warten?', mins(deps[1] + off[s] - at, `${deps[1] + off[s]}-${at}`)]);
  } else {
    Q.push([`Wann kommt Bus ${b + 1} am Zoo an?`, box(deps[b] + off[4], `tt:${deps[b]}+${off[4]}`)]);
    Q.push([`Wie lange fährt der Bus ${VON[STOPS[1]]} bis ${BIS[STOPS[3]]}?`, mins(off[3] - off[1], `${off[3]}-${off[1]}`)]);
  }
  html += Q.map(([q, a]) => card(`${KIT.sent(q, 360)}<div style="flex:1"></div>${a}`, 64)).join('');
  if (lv === 3) {
    const v = rng.pick([100, 150, 200]), ms = [1, 2, 3, 4];
    html += part(`Ein Radfahrer fährt in jeder Minute ${v} m. Rechne, wie weit er nach 2, 3 und 4 Minuten kommt.`);
    html += card(table([['Minuten', ...ms.map(String)], ['Meter', ...ms.map((m) => (m === 1 ? String(v) : `<div style="display:flex;justify-content:center">${ans(m * v, { calc: `${m}*${v}` })}</div>`))]], { colW: [140, ...ms.map(() => 100)], rowH: 46 }), 116, 'justify-content:center');
    // a distance beyond the table (not read off it), within 1000 m
    const m2 = rng.pick([5, 6, 7, 8, 9, 10].filter((m) => m * v <= 1000));
    html += card(`${KIT.sent(`Wie viele Minuten braucht er für ${m2 * v} m?`, 380)}<div style="flex:1"></div>${mins(m2, `${m2 * v}/${v}`)}`, 58);
  }
  const ex = teacher('Fahrplan lesen: Abfahrt, Ankunft und Fahrzeit', 'Im Fahrplan stehen für jede Haltestelle die Abfahrtszeiten. Die Fahrzeit ist der Unterschied zwischen zwei Zeiten. Die Kinder lesen Zeiten ab, rechnen Fahrzeiten und Wartezeiten und verbinden Zeit und Weg.',
    'Nutzen Sie den echten Fahrplan der Bushaltestelle vor der Schule. Im Fahrplan steht 7:35, wir schreiben 7.35 Uhr.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-851 Ziehen aus zwei Säckchen */
MODES.saeckchen = (lv, rng) => {
  let html = '';
  const CH = ['A', 'B', 'gleich'];
  const cmpCell = (A1, B1) => { const r = A1.rot === B1.rot && A1.blau === B1.blau ? 2 : A1.rot >= B1.rot && A1.blau <= B1.blau ? 0 : 1; return `${fig(A.bag(A1, 92, 92, 'A'))}${fig(A.bag(B1, 92, 92, 'B'))}<div style="flex:1"></div>${pick(CH, r, { vertical: true, gap: 4, calc: `bags:${A1.rot},${A1.blau}:${B1.rot},${B1.blau}` })}`; };
  if (lv <= 2) {
    html += part('Aus welchem Säckchen ziehst du eher eine rote Kugel? Kreise ein.');
    let kinds; do { kinds = [0, 1, 2, 3, 4, 5].map(() => (rng.int(0, 4) === 0 ? 2 : 0)); } while (kinds.filter((k) => k === 2).length !== 1);
    // every pair once on a page; the better bag stands as A or as B about equally often
    const seenP = new Set(), orient = rng.shuffle([true, true, false, false, rng.int(0, 1) === 1]); let oi = 0;
    const cells = kinds.map((k) => {
      let a, b;
      if (k === 2) { const r = rng.int(1, 3), bl = rng.int(1, 3); a = { rot: r, blau: bl }; b = { rot: r, blau: bl }; }
      else if (lv === 1) { let n, x, y; do { n = rng.int(4, 6); x = rng.int(2, n - 1); y = rng.int(1, x - 1); } while (seenP.has(`${n}:${x}:${y}`)); seenP.add(`${n}:${x}:${y}`); a = { rot: x, blau: n - x }; b = { rot: y, blau: n - y }; }
      else { let x, y, u, v; do { x = rng.int(2, 5); u = rng.int(1, 3); y = rng.int(1, x); v = rng.int(u, 5); } while ((x === y && u === v) || x + u > 8 || y + v > 8 || seenP.has(`${x},${u}:${y},${v}`)); seenP.add(`${x},${u}:${y},${v}`); a = { rot: x, blau: u }; b = { rot: y, blau: v }; }
      if (k === 2) return cmpCell(a, b);
      return orient[oi++] ? cmpCell(a, b) : cmpCell(b, a); // a is the better bag
    });
    html += grid(cells, 2, 136);
    html += part(lv === 1 ? 'Lena zieht ohne hinzusehen eine Kugel aus diesem Säckchen. Kreise ein.' : 'Lena zieht ohne hinzusehen eine Kugel. Kreise ein.');
    if (lv === 2) {
      // level 2: a bag with red only (sicher / unmöglich) and a mixed bag (keine rote: möglich)
      const only = { rot: rng.int(3, 5), blau: 0 }, mix = { rot: rng.int(2, 4), blau: rng.int(1, 3) }, CHW = ['sicher', 'möglich', 'unmöglich'];
      const S1 = rng.shuffle([['Lena zieht eine rote Kugel.', 'sicher'], ['Lena zieht eine blaue Kugel.', 'unmöglich']]), S2 = rng.shuffle([['Lena zieht keine rote Kugel.', 'möglich'], ['Lena zieht eine grüne Kugel.', 'unmöglich']]);
      const rowsOf = (bg, rows) => rows.map(([s2, k]) => `<div style="display:flex;align-items:center;gap:8px;width:100%">${KIT.sent(s2, 200)}<div style="flex:1"></div>${pick(CHW, CHW.indexOf(k), { gap: 6, wrap: 'flex-wrap:nowrap', calc: `chance:${bg.rot},${bg.blau}:${s2}` })}</div>`).join('');
      html += card(`${fig(A.bag(only, 84, 84))}<div style="display:flex;flex-direction:column;gap:8px;flex:1">${rowsOf(only, S1)}</div>`, 106, 'gap:14px;padding:6px 14px');
      html += card(`${fig(A.bag(mix, 84, 84))}<div style="display:flex;flex-direction:column;gap:8px;flex:1">${rowsOf(mix, S2)}</div>`, 106, 'gap:14px;padding:6px 14px');
    }
    if (lv === 1) { const bag1 = { rot: rng.int(3, 5), blau: rng.int(1, 2) };
    const S = [['Lena zieht eine gelbe Kugel.', 'unmöglich'], ['Lena zieht eine rote Kugel.', 'möglich'], ['Lena zieht eine rote oder eine blaue Kugel.', 'sicher'], ['Lena zieht eine blaue Kugel.', 'möglich']];
    let rows; do { rows = rng.shuffle(S).slice(0, 3); } while (new Set(rows.map((x) => x[1])).size < 2);
    const CHW = ['sicher', 'möglich', 'unmöglich'];
    html += card(`${fig(A.bag(bag1, 100, 100))}<div style="display:flex;flex-direction:column;gap:8px;flex:1">${rows.map(([s, k]) => `<div style="display:flex;align-items:center;gap:8px;width:100%">${KIT.sent(s, 200)}<div style="flex:1"></div>${pick(CHW, CHW.indexOf(k), { gap: 6, wrap: 'flex-wrap:nowrap', calc: `chance:${bag1.rot},${bag1.blau}:${s}` })}</div>`).join('')}</div>`, 170); }
    if (lv === 2) note('Ein Säckchen ist besser, wenn es mehr rote und nicht mehr blaue Kugeln hat (oder gleich viele rote und weniger blaue).');
  } else {
    html += part('Ben hat 20-mal aus einem Säckchen gezogen und die Kugel jedes Mal zurückgelegt. Aus welchem Säckchen hat er wohl gezogen? Kreise ein.');
    const hi = rng.shuffle([true, false]);
    for (let i = 0; i < 2; i++) {
      const r = hi[i] ? rng.int(14, 17) : rng.int(3, 6);
      html += card(`${fig(A.bag({ rot: 4, blau: 1 }, 92, 92, 'A'))}${fig(A.bag({ rot: 1, blau: 4 }, 92, 92, 'B'))}<div style="display:flex;flex-direction:column;gap:4px">${ln([t('rot:', 14), fig(A.tally(r, 18))], 6)}${ln([t('blau:', 14), fig(A.tally(20 - r, 18))], 6)}</div><div style="flex:1"></div>${pick(['Säckchen A', 'Säckchen B'], hi[i] ? 0 : 1, { vertical: true, gap: 4, calc: `tallybag:${r}:${20 - r}` })}`, 132);
    }
    const red4 = rng.int(0, 1) === 1;
    html += part(red4 ? 'Mach es selbst: Lege 4 rote und 1 blaue Kugel in ein Säckchen. Ziehe 20-mal und lege immer zurück. Mach eine Strichliste.' : 'Mach es selbst: Lege 1 rote und 4 blaue Kugeln in ein Säckchen. Ziehe 20-mal und lege immer zurück. Mach eine Strichliste.');
    html += `<div data-mc-open="1">${table([['Farbe', 'Striche', 'Anzahl'], ['rot', '', ''], ['blau', '', '']], { colW: [140, 360, 140], rowH: 46 })}</div>`;
    html += part('Was erwartest du?');
    html += card(`${KIT.sent(red4 ? 'Bei 4 roten Kugeln und 1 blauen Kugel kommt öfter …' : 'Bei 1 roten Kugel und 4 blauen Kugeln kommt öfter …', 360)}<div style="flex:1"></div>${pick(['rot', 'blau'], red4 ? 0 : 1, { calc: red4 ? 'expect:4,1' : 'expect:1,4' })}`, 58);
    note('Die eigene Strichliste: Jedes Ergebnis zählt; meist kommt Rot viel öfter als Blau.');
  }
  const ex = teacher('Ziehen aus zwei Säckchen: Strichliste und Vergleich', 'Aus welchem Säckchen man eher eine rote Kugel zieht, hängt davon ab, wie viele rote und wie viele andere Kugeln darin sind. Bei vielen Zügen zeigt die Strichliste, was wahrscheinlich ist.',
    'Auf diesem Blatt sind die Säckchen so gewählt, dass man ohne Brüche entscheiden kann (mehr rote und nicht mehr blaue, oder genau gleich). Führen Sie die Ziehversuche echt durch.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-852 Teilbar durch 2, 5, 10 und 3 */
MODES.teilbar = (lv, rng) => {
  let html = '';
  if (lv < 3) {
    const divs = lv === 1 ? [2, 10] : [2, 5, 10], n = lv === 1 ? 10 : 5;
    html += part('Durch welche Zahl ist die Zahl teilbar? Kreuze alle an.');
    const arr = [rng.int(2, 98) * 10, rng.int(10, 99) * 10 + 5, rng.int(10, 99) * 10 + rng.pick([2, 4, 6, 8]), rng.int(10, 99) * 10 + rng.pick([1, 3, 7, 9])];
    while (arr.length < n) { const x = rng.int(12, 990); if (!arr.includes(x)) arr.push(x); }
    const nums = rng.shuffle(arr);
    html += grid(nums.map((x) => `${eq(String(x), 20)}<div style="flex:1"></div>${multi(divs.map((d) => ({ text: `durch ${d}`, html: t(`durch ${d}`, 15), right: x % d === 0 })), `div:${x}:${divs.join(',')}`)}`), lv === 1 ? 2 : 1, 50);
    html += part('Woran erkennst du es? Kreuze die Endziffern an.');
    const rule = lv === 1 ? 2 : 5;
    html += card(`${t(`Zahlen, die durch ${rule} teilbar sind, enden auf:`, 16)}${multi([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => ({ text: String(d), right: d % rule === 0 })), `ends:${rule}`, { gap: 10 })}`, 104, 'flex-direction:column;align-items:flex-start;justify-content:center');
    html += part('Stimmt das? Kreise ein.');
    const TS = lv === 1 ? [['Jede Zahl, die durch 10 teilbar ist, ist auch durch 2 teilbar.', true], ['Jede gerade Zahl ist auch durch 10 teilbar.', false]] : [['Jede Zahl, die durch 10 teilbar ist, ist auch durch 5 teilbar.', true], ['Jede Zahl, die durch 5 teilbar ist, ist auch durch 10 teilbar.', false]];
    html += cardAuto(rng.shuffle(TS).map(([s, tr]) => tf(s, tr, 440, `rule:${s}`)).join(''));
  } else {
    html += part('Bilde die Quersumme. Ist die Zahl durch 3 teilbar? Kreise ein.');
    const arr = []; let yes = 0;
    while (arr.length < 8) { const x = rng.int(102, 989); if (arr.includes(x)) continue; const y = x % 3 === 0; if (y && yes >= 4) continue; if (!y && arr.length - yes >= 4) continue; arr.push(x); if (y) yes++; }
    arr.splice(0, 8, ...rng.shuffle(arr));
    html += grid(arr.map((x) => `${eq(String(x), 19)}${t('Quersumme:', 14, 'margin-left:12px')}${ans(digits(x).reduce((a, c) => a + c, 0), { calc: `qs:${x}` })}<div style="flex:1"></div>${t('durch 3 teilbar?', 14)}${pick(['ja', 'nein'], x % 3 === 0 ? 0 : 1, { gap: 6, calc: `div3:${x}` })}`), 1, 52);
    html += part('Kreuze alle Zahlen an, die durch 3 teilbar sind.');
    const sm = []; while (sm.length < 7) { const x = rng.int(11, 99); if (!sm.includes(x)) sm.push(x); }
    if (!sm.some((x) => x % 3 === 0)) sm[0] = rng.int(4, 33) * 3;
    html += card(multi(sm.map((x) => ({ text: String(x), right: x % 3 === 0 })), `div3set:${sm.join(',')}`, { gap: 16 }), 70, 'justify-content:center');
    note('Eine Zahl ist durch 3 teilbar, wenn ihre Quersumme durch 3 teilbar ist.');
  }
  const ex = teacher('Teilbar durch 2, 5, 10 und 3?', 'Teilbarkeitsregeln: Durch 2 teilbar sind Zahlen mit gerader Endziffer, durch 5 Zahlen mit Endziffer 0 oder 5, durch 10 Zahlen mit Endziffer 0. Durch 3 teilbar ist eine Zahl, wenn ihre Quersumme durch 3 teilbar ist.',
    'Lassen Sie die Kinder die Regeln an der Hundertertafel entdecken, bevor sie sie anwenden.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-853 Punkt vor Strich */
MODES.punktvorstrich = (lv, rng) => {
  let html = '';
  const seenX = new Set(), term = () => { let x; do { x = term0(); } while (seenX.has(x.s)); seenX.add(x.s); return x; }; // every task once on the page
  const term0 = () => {
    const b = rng.int(2, 9), c = rng.int(2, 9), p = b * c, op = rng.pick(['+', '-']), first = rng.int(0, 1) === 1;
    let a = rng.int(2, 30);
    if (op === '-' && first) a = rng.int(1, p - 1);
    if (op === '-' && !first) a = p + rng.int(1, 30);
    const os = op === '+' ? '+' : M;
    return { s: first ? `${b} ${X} ${c} ${os} ${a}` : `${a} ${os} ${b} ${X} ${c}`, v: first ? (op === '+' ? p + a : p - a) : (op === '+' ? a + p : a - p), p, pc: `${b}*${c}`, calc: first ? `${b}*${c}${op}${a}` : `${a}${op}${b}*${c}` };
  };
  if (lv === 1) {
    html += part('Punkt vor Strich: Rechne zuerst die Malaufgabe.');
    html += grid(Array.from({ length: 8 }, () => { const x = term(); return ln([eq(x.s, 19), t('zuerst:', 14, 'margin-left:20px'), ans(x.p, { calc: x.pc }), t('Ergebnis:', 14, 'margin-left:20px'), ans(x.v, { calc: x.calc })], 6); }), 1, 50);
    html += part('Was rechnest du zuerst? Kreuze an.');
    const pos = positions(rng, 2, 2);
    for (let i = 0; i < 2; i++) { const a = rng.int(5, 20), b = rng.int(2, 9), c = rng.int(2, 9), o = [`${a} + ${b}`, `${b} ${X} ${c}`]; if (pos[i] === 0) o.reverse(); html += card(`${eq(`${a} + ${b} ${X} ${c}`, 19)}<div style="flex:1"></div>${pick(o.map((x) => ({ html: eq(x, 18), text: x })), pos[i], { kind: 'tick', gap: 20, calc: `first:${a}+${b}*${c}:${o.join('|')}` })}`, 58); }
  } else if (lv === 2) {
    html += part('Mit und ohne Klammer: Rechne. Was in der Klammer steht, rechnest du zuerst.');
    const rows = [];
    const seenL2 = new Set();
    for (let i = 0; i < 5; i++) { let a, b, c; do { a = rng.int(2, 9); b = rng.int(2, 9); c = rng.int(2, 9); } while (seenL2.has(`${a},${b},${c}`)); seenL2.add(`${a},${b},${c}`); rows.push(ln([eq(`(${a} + ${b}) ${X} ${c} =`, 18), ans((a + b) * c, { calc: `(${a}+${b})*${c}` })], 6), ln([eq(`${a} + ${b} ${X} ${c} =`, 18), ans(a + b * c, { calc: `${a}+${b}*${c}` })], 6)); }
    html += grid(rows, 2, 58);
    html += part('Stimmt das? Kreise ein. Rechne richtig.');
    html += rng.shuffle([true, false, rng.int(0, 1) === 1]).map((okk) => { const a = rng.int(2, 9), b = rng.int(2, 9), c = rng.int(2, 9), right = a + b * c, shown = okk ? right : (a + b) * c; return card(`${eq(`${a} + ${b} ${X} ${c} = ${shown}`, 19)}<div style="flex:1"></div>${pick(['stimmt', 'stimmt nicht'], shown === right ? 0 : 1, { gap: 6, calc: `pvs:${a}+${b}*${c}=${shown}` })}${t('richtig:', 14, 'margin-left:12px')}${ans(right, { calc: `${a}+${b}*${c}` })}`, 64); }).join('');
  } else {
    html += part('Brauchst du eine Klammer, damit das Ergebnis stimmt? Kreuze an.');
    const pos = positions(rng, 4, 2);
    for (let i = 0; i < 4; i++) {
      let a, b, c; do { a = rng.int(2, 9); b = rng.int(2, 9); c = rng.int(2, 9); } while ((a + b) * c === a + b * c);
      const res = pos[i] === 0 ? (a + b) * c : a + b * c;
      html += card(`${t('Das Ergebnis ist', 16)}${eq(String(res), 20)}<div style="flex:1"></div>${pick([{ html: eq(`(${a} + ${b}) ${X} ${c}`, 18), text: `(${a} + ${b}) ${X} ${c}` }, { html: ln([eq(`${a} + ${b} ${X} ${c}`, 18), t('(keine Klammer nötig)', 14)], 6), text: `${a} + ${b} ${X} ${c} (keine Klammer nötig)` }], pos[i], { kind: 'tick', gap: 24, calc: `brackets:${a},${b},${c}:${res}` })}`, 64);
    }
    html += part('Rechne. Achte auf Punkt vor Strich und auf Klammern. Was fällt dir auf?');
    const rows = [];
    const seenL3 = new Set();
    for (let i = 0; i < 3; i++) { let a, b, c; do { a = rng.int(2, 9); b = rng.int(2, 9); c = rng.int(2, 9); } while (seenL3.has(`${a},${b},${c}`)); seenL3.add(`${a},${b},${c}`); rows.push(ln([eq(`${a} ${X} ${b} + ${a} ${X} ${c} =`, 18), ans(a * b + a * c, { calc: `${a}*${b}+${a}*${c}` })], 6), ln([eq(`${a} ${X} (${b} + ${c}) =`, 18), ans(a * (b + c), { calc: `${a}*(${b}+${c})` })], 6)); }
    html += grid(rows, 2, 52);
    note('In jeder Zeile kommt links und rechts dasselbe heraus: Man kann erst beide Malaufgaben rechnen und addieren oder erst addieren und dann malnehmen.');
    html += part('Schreibe eine Aufgabe, die mit Klammer ein anderes Ergebnis hat als ohne.');
    html += write(1, W, 'Die eigene Aufgabe: zum Beispiel (2 + 3) · 4 = 20 und 2 + 3 · 4 = 14; beide Ergebnisse richtig gerechnet.');
  }
  const ex = teacher('Punkt vor Strich', 'Mal und geteilt (Punktrechnung) werden vor plus und minus (Strichrechnung) gerechnet. Was in Klammern steht, wird zuerst gerechnet.',
    'Lassen Sie die Kinder die Punktaufgabe zuerst unterstreichen. Ein typischer Fehler: von links nach rechts rechnen.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-854 Passt das Ergebnis? Rest und Aufrunden */
const SIT = [
  (r) => { const k = r.int(4, 6), n = k * r.int(4, 7) + r.int(1, k - 1); return { s: `${n} Kinder fahren mit Booten über den See. In jedes Boot passen ${k} Kinder. Wie viele Boote braucht man?`, a: Math.ceil(n / k), up: true, n, k, u: 'Boote' }; },
  (r) => { const k = r.int(4, 6), n = k * r.int(4, 7) + r.int(1, k - 1); return { s: `${n} Kinder sollen an Tischen sitzen. An jeden Tisch passen ${k} Kinder. Wie viele Tische braucht man?`, a: Math.ceil(n / k), up: true, n, k, u: 'Tische' }; },
  (r) => { const k = r.int(6, 9), n = k * r.int(3, 6) + r.int(1, k - 1); return { s: `${n} Bücher werden in Kartons gepackt. In jeden Karton passen ${k} Bücher. Wie viele Kartons braucht man für alle Bücher?`, a: Math.ceil(n / k), up: true, n, k, u: 'Kartons' }; },
  (r) => { const n = 6 * r.int(3, 7) + r.int(1, 5); return { s: `In einen Eierkarton passen 6 Eier. Wie viele Kartons kannst du mit ${n} Eiern ganz füllen?`, a: Math.floor(n / 6), up: false, n, k: 6, u: 'Kartons' }; },
  (r) => { const k = r.int(3, 5), n = k * r.int(4, 8) + r.int(1, k - 1); return { s: `Ein Malblock kostet ${k} €. Wie viele Malblöcke kannst du für ${n} € kaufen?`, a: Math.floor(n / k), up: false, n, k, u: 'Malblöcke' }; },
  (r) => { const k = r.int(5, 8), n = k * r.int(4, 8) + r.int(1, k - 1); return { s: `${n} Bonbons werden in Tüten zu je ${k} Stück verpackt. Wie viele volle Tüten gibt es?`, a: Math.floor(n / k), up: false, n, k, u: 'Tüten' }; },
];
const sitCalc = (x) => `${x.up ? 'ceil' : 'floor'}(${x.n}/${x.k})`;
MODES.rest = (lv, rng) => {
  let html = '';
  if (lv === 1) {
    html += part('Teile mit Rest.');
    const rows = [], used = new Set();
    while (rows.length < 8) { const d = rng.int(3, 9), q = rng.int(3, 9), r = rng.int(1, d - 1), n = d * q + r; if (used.has(n + ':' + d)) continue; used.add(n + ':' + d); rows.push(ln([eq(`${n} : ${d} =`, 19), ans(q, { calc: `floor(${n}/${d})` }), t('Rest', 16), ans(r, { calc: `${n}%${d}` })], 6)); }
    html += grid(rows, 2, 58);
    html += part('Lies und rechne. Denke an den Rest.');
    rng.shuffle(SIT.slice(0, 3)).slice(0, 2).concat([rng.pick(SIT.slice(3))]).forEach((f) => { const x = f(rng); html += card(`${KIT.sent(x.s, 440)}<div style="flex:1"></div>${ans(x.a, { calc: sitCalc(x) })}`, 90); });
  } else if (lv === 2) {
    html += part('Rechne mit Rest. Brauchst du noch eins mehr? Kreise ein und schreibe die Antwort.');
    let fs; do { fs = rng.shuffle(SIT).slice(0, 4); } while (fs.filter((f) => SIT.indexOf(f) < 3).length !== 2);
    fs.forEach((f) => { const x = f(rng); html += cardAuto(`${KIT.sent(x.s, W - 40)}${ln([eq(`${x.n} : ${x.k} =`, 18), ans(Math.floor(x.n / x.k), { calc: `floor(${x.n}/${x.k})` }), t('Rest', 15), ans(x.n % x.k, { calc: `${x.n}%${x.k}` })], 6)}${ln([pick(['eins mehr', 'nicht mehr'], x.up ? 0 : 1, { gap: 6, calc: `roundup:${x.s}` }), t('Antwort:', 15, 'margin-left:12px'), ans(x.a, { calc: sitCalc(x) }), t(x.u, 15)], 6)}`); });
  } else {
    html += part('Passt die Antwort? Kreise ein. Schreibe die richtige Antwort.');
    const tr = rng.shuffle([true, false, false, true]), kids = rng.shuffle(CHILDREN);
    tr.forEach((okk, i) => { const x = SIT[(i * 2 + rng.int(0, 1)) % SIT.length](rng), shown = okk ? x.a : (x.up ? Math.floor(x.n / x.k) : Math.ceil(x.n / x.k)); html += cardAuto(`${KIT.sent(x.s, W - 40)}${ln([t(`${kids[i]} sagt: ${shown} ${x.u}.`, 16), pick(['passt', 'passt nicht'], okk ? 0 : 1, { gap: 6, calc: `fits:${sitCalc(x)}=${shown}` }), t('richtig:', 15, 'margin-left:12px'), ans(x.a, { calc: sitCalc(x) })], 8)}`); });
    html += part('Erfinde eine Aufgabe, bei der man noch eins mehr braucht.');
    html += write(3, W, 'Die eigene Aufgabe: eine Geteiltaufgabe mit Rest, bei der für den Rest noch eins mehr gebraucht wird (zum Beispiel ein Boot, ein Tisch, ein Karton mehr).');
  }
  const ex = teacher('Passt das Ergebnis? Rest und Aufrunden', 'Bei Geteiltaufgaben mit Rest entscheidet die Sachsituation: Müssen alle mit (Boote, Tische), braucht man für den Rest eins mehr (aufrunden). Zählen nur volle Packungen, bleibt der Rest übrig.',
    'Lassen Sie die Kinder die Situation nachspielen oder skizzieren: Wo bleiben die übrigen Kinder?');
  return { html, extraPages: ex };
};

/* ================================================================ G3-855 Alle Spielpaarungen, alle Codes */
MODES.kombinieren = (lv, rng) => {
  let html = '';
  const row = (q, k, calc, counts, h) => cardAuto(`${KIT.sent(q, W - 40)}<div style="display:flex;gap:16px;align-items:flex-end;width:100%">${draw(W - 170, h, '', counts)}${ln([t('Anzahl:', 16), ans(k, { calc })], 6)}</div>`);
  html += part(lv === 2 ? 'Zeichne ein Baumdiagramm oder schreibe alle Möglichkeiten auf. Wie viele sind es?' : 'Schreibe alle Möglichkeiten der Reihe nach auf. Wie viele sind es?');
  if (lv === 1) {
    const names = rng.shuffle(CHILDREN).slice(0, 4);
    html += row(`${andList(names)} spielen Tischtennis. Jedes Kind spielt einmal gegen jedes andere Kind. Wie viele Spiele sind es?`, 6, 'pairs:4', `Die Spiele: ${names.flatMap((a, i) => names.slice(i + 1).map((b) => `${a} – ${b}`)).join(', ')}.`, 140);
    html += row('Ein Code hat zwei Ziffern. Du darfst nur die Ziffern 1, 2 und 3 benutzen, jede nur einmal. Wie viele Codes gibt es?', 6, 'codes:3,2,norep', 'Die Codes: 12, 13, 21, 23, 31, 32.', 120);
    html += row('Jetzt darf eine Ziffer auch zweimal vorkommen (zum Beispiel 11). Wie viele Codes mit zwei Ziffern aus 1, 2 und 3 gibt es?', 9, 'codes:3,2,rep', 'Die Codes: 11, 12, 13, 21, 22, 23, 31, 32, 33.', 120);
  } else if (lv === 2) {
    // level 2 is bigger than level 1: 3-4 shirts and 3 trousers, 4-5 flavours, three-digit codes
    const sh = rng.int(3, 4), ho = 3, s = rng.int(4, 5);
    html += row(`Lena hat ${sh} T-Shirts und ${ho} Hosen. Wie viele verschiedene Möglichkeiten hat sie, sich anzuziehen?`, sh * ho, `${sh}*${ho}`, `Das Baumdiagramm: zu jedem der ${sh} T-Shirts ${ho} Hosen; ${sh * ho} Möglichkeiten.`, 150);
    html += row(`In der Eisdiele gibt es ${s} Sorten. Ben nimmt zwei Kugeln von verschiedenen Sorten. Die Reihenfolge ist egal. Wie viele Möglichkeiten hat er?`, (s * (s - 1)) / 2, `pairs:${s}`, `Die Möglichkeiten: jede Sorte mit jeder anderen, ohne doppelte Paare (${(s * (s - 1)) / 2}).`, 130);
    html += row('Ein Code hat drei Ziffern aus 1 und 2. Eine Ziffer darf mehrmals vorkommen. Wie viele Codes gibt es?', 8, 'codes:2,3,rep', 'Die Codes: 111, 112, 121, 122, 211, 212, 221, 222.', 100);
  } else {
    // level 3 goes beyond level 1: 5-6 teams, three-digit codes from four digits, two-digit codes from four digits
    const m = rng.int(5, 6), dg = rng.pick([[1, 2, 3, 4], [2, 4, 5, 7], [1, 3, 6, 9], [2, 4, 7, 8]]), d4 = 4, ds = [1, 2, 3, 4];
    const perms = []; for (const x of dg) for (const y of dg) for (const z of dg) if (x !== y && y !== z && x !== z) perms.push(`${x}${y}${z}`);
    html += row(`${m} Mannschaften spielen ein Turnier. Jede Mannschaft spielt einmal gegen jede andere. Wie viele Spiele sind es?`, (m * (m - 1)) / 2, `pairs:${m}`, `Die Spiele: ${Array.from({ length: m - 1 }, (_, i) => m - 1 - i).join(' + ')} = ${(m * (m - 1)) / 2}.`, 140);
    html += row(`Ein Code hat drei Ziffern. Du darfst nur ${dg[0]}, ${dg[1]}, ${dg[2]} und ${dg[3]} benutzen, jede höchstens einmal. Wie viele Codes gibt es?`, 24, 'codes:4,3,norep', `Die Codes: ${perms.join(', ')}.`, 150);
    html += row(`Ein Code hat zwei Ziffern aus ${ds.slice(0, -1).join(', ')} und ${d4}. Eine Ziffer darf zweimal vorkommen. Wie viele Codes gibt es?`, d4 * d4, `codes:${d4},2,rep`, `Die Codes: 11 bis ${d4}${d4}, je ${d4} Codes mit derselben ersten Ziffer; ${d4 * d4} Codes.`, 130);
  }
  const ex = teacher('Alle Spielpaarungen, alle Codes', 'Wer alle Möglichkeiten finden will, arbeitet systematisch: der Reihe nach (erst alle mit 1 vorne, dann alle mit 2 …), mit Tabelle oder Baumdiagramm. So fehlt keine Möglichkeit und keine kommt doppelt vor.',
    'Unterscheiden Sie mit den Kindern: Bei Spielpaarungen ist „Anna gegen Ben“ dasselbe wie „Ben gegen Anna“; bei Codes ist 12 etwas anderes als 21.');
  return { html, extraPages: ex };
};

module.exports = { MODES };
