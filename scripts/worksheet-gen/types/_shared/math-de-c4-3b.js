/**
 * math-de-c4-3b.js — Klasse-3 modes of Batch DE-MATH-C4, second half (see math-de-c4.js):
 *   G3-290 sachaufgaben · G3-291 schriftlich · G3-292 probe · G3-293 passtdas · G3-294 gewichte ·
 *   G3-295 gewichtsaufgaben · G3-296 paarungen · G3-297 fachwoerter · G3-298 ansichten · G3-299 geodreieck
 * Klasse 3: Zahlenraum bis 1000. Every computed key is stamped (data-mc-calc) and recomputed by the gate.
 */
'use strict';
const KIT = require('./math-de-c2-kit.js');
const A = require('./math-de-c2-art.js');
const C = require('./math-de-c2-calc.js');
const B = require('./math-de-c4-art.js');
const { multi, spread } = require('./math-de-c4-k1.js');

const { K, W, esc, part, t, eq, ln, ans, pick, write, draw, fig, card, cardAuto, positions, numOpts, table, teacher, note, sent } = KIT;
const MODES = {};
const put = (right, wrongs, pos) => { const o = wrongs.slice(0, 2); o.splice(pos, 0, right); return o; };
const half = (n, gap = 12) => Math.floor((W - (n - 1) * gap) / n);
const KIDS = ['Mia', 'Ben', 'Lea', 'Tom', 'Emma', 'Paul', 'Ella', 'Finn', 'Noah', 'Lina'];
const M = { '+': '+', '-': '−', '*': '·', '/': ':' };
const shw = (e) => e.replace(/\*/g, ' · ').replace(/\//g, ' : ').replace(/-/g, ' − ').replace(/\+/g, ' + ');

/* ================================================================ G3-290 Sachaufgaben erfinden */
/** story templates: (a, b) -> [story, question]; op of the fitting Rechnung */
const STORIES = {
  '+': [(a, b) => [`In der Bücherei stehen ${a} Bücher. Heute kommen ${b} neue Bücher dazu.`, 'Wie viele Bücher stehen jetzt in der Bücherei?'],
    (a, b) => (a + b <= 150 ? [`Beim Schulfest werden am Vormittag ${a} Waffeln verkauft, am Nachmittag ${b} Waffeln.`, 'Wie viele Waffeln werden zusammen verkauft?'] : [`Beim Stadtfest werden am Vormittag ${a} Lose verkauft, am Nachmittag ${b} Lose.`, 'Wie viele Lose werden zusammen verkauft?']),
    (a, b) => [`Im Zug sitzen ${a} Fahrgäste. Am Bahnhof steigen ${b} Fahrgäste ein.`, 'Wie viele Fahrgäste sitzen jetzt im Zug?']],
  '-': [(a, b) => [`In der Bücherei stehen ${a} Bücher. ${b} Bücher werden ausgeliehen.`, 'Wie viele Bücher stehen noch in der Bücherei?'],
    (a, b) => [`Der Bäcker backt ${a} Brötchen. Bis Mittag verkauft er ${b} Brötchen.`, 'Wie viele Brötchen sind noch übrig?'],
    (a, b) => [`Im Zug sitzen ${a} Fahrgäste. Am Bahnhof steigen ${b} Fahrgäste aus.`, 'Wie viele Fahrgäste sitzen jetzt noch im Zug?']],
  '*': [(a, b) => [`Im Regal stehen ${a} Kisten. In jeder Kiste sind ${b} Äpfel.`, 'Wie viele Äpfel sind es zusammen?'],
    (a, b) => [`In der Turnhalle stehen ${a} Bänke. Auf jeder Bank sitzen ${b} Kinder.`, 'Wie viele Kinder sitzen auf den Bänken?']],
  '/': [(a, b) => [`${a} Kinder bilden Gruppen mit je ${b} Kindern.`, 'Wie viele Gruppen gibt es?'],
    (a, b) => [`${a} Stifte werden gerecht auf ${b} Becher verteilt.`, 'Wie viele Stifte kommen in jeden Becher?']],
};
const ev = (a, op, b) => (op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : a / b);
function nums(rng, op, lv) {
  if (op === '+') { const a = lv === 1 ? rng.int(21, 68) : rng.int(120, 640); return [a, lv === 1 ? rng.int(12, Math.min(a - 1, 99 - a)) : rng.int(110, Math.min(a - 1, 950 - a))]; }
  if (op === '-') { const a = lv === 1 ? rng.int(45, 98) : rng.int(320, 960); return [a, lv === 1 ? rng.int(12, a - 11) : rng.int(110, a - 60)]; }
  if (op === '*') { const a = rng.int(5, 9); return [a, rng.int(3, a - 1)]; }
  const b = rng.int(3, 9); return [b * rng.int(3, 9), b];
}
MODES.sachaufgaben = (lv, rng, ctx = {}) => {
  let html = '';
  const seed = Number(ctx.seedVariant || ctx.variant || 1);
  const ops = lv === 1 ? ['+', '-'] : lv === 2 ? ['+', '-', '*'] : ['-', '*', '/'];
  html += part('Welche Geschichte passt zur Rechnung? Kreuze an. Rechne dann.');
  const pos = [seed % 3], used = new Set();   // the fitting story's place changes from copy to copy
  for (let i = 0; i < 1; i++) {
    const op = rng.pick(ops), [a, b] = nums(rng, op, lv);
    // three stories with the same numbers: the fitting one and two with another operation
    let others = rng.shuffle(Object.keys(STORIES).filter((o) => o !== op && (o === '+' || (o === '*' && Math.max(a, b) <= 60) || (o === '-' && a > b) || (o === '/' && a % b === 0 && a > b))));
    if (others.length < 2) others = [others[0], others[0]];   // big numbers: no Mal story (735 Kisten mit je 563 Äpfeln), two different stories of the other kind
    const mk = (o) => { const fr = STORIES[o].filter((g) => !used.has(g)), f = rng.pick(fr.length ? fr : STORIES[o]); used.add(f); const [s, q] = f(a, b); return { o, text: `${s} ${q}` }; };
    const o3 = put(mk(op), others.slice(0, 2).map(mk), pos[i]);
    html += cardAuto(`${ln([t('Rechnung:', 16), eq(`${a} ${M[op]} ${b}`, 20), '<div style="flex:1"></div>', t('Ergebnis:', 16), ans(ev(a, op, b), { calc: `${a}${op}${b}` })], 8, 'width:100%')}${pick(o3.map((s) => ({ text: s.text, html: K.wrap(esc(s.text), 590, 15, 19) })), pos[i], { kind: 'tick', optRow: true, vertical: true, gap: 6, calc: `story:${op}:${o3.map((s) => s.o).join('')}` })}`);
  }
  html += part('Die Eintrittspreise im Zoo. Lies die Tabelle und rechne.');
  // zoo prices as they are: a child about 8 €, an adult about 14 €; the family ticket saves 4 to 9 €
  const pK = rng.int(7, 9), pE = rng.int(13, 16); let pF = pE * 2 + pK * 2 - rng.int(4, 9);
  const k = rng.int(2, 5), e = rng.int(1, 2);
  if (pF === e * pE + k * pK) pF -= 1;   // the sum the child works out never stands in the table as the family ticket
  html += table([['Eintritt', 'Preis'], ['Kind', `${pK} €`], ['Erwachsener', `${pE} €`], ['Familienkarte (2 Erwachsene, 2 Kinder)', `${pF} €`]], { colW: [420, 160], rowH: 30 });
  html += card(`${sent(`${e === 1 ? 'Ein Erwachsener geht' : 'Zwei Erwachsene gehen'} mit ${k} Kindern in den Zoo. Sie kaufen Einzelkarten. Wie viel kosten die Karten zusammen?`, 450)}<div style="flex:1"></div>${ans(e * pE + k * pK, { calc: `${e}*${pE}+${k}*${pK}` })}${t('€', 17)}`, 74, 'padding:0 12px');
  if (lv >= 2) html += card(`${sent('Eine Familie mit 2 Erwachsenen und 2 Kindern kauft die Familienkarte. Wie viel Euro spart sie?', 450)}<div style="flex:1"></div>${ans(2 * pE + 2 * pK - pF, { calc: `2*${pE}+2*${pK}-${pF}` })}${t('€', 17)}`, 74, 'padding:0 12px');
  const opW = lv === 1 ? '-' : lv === 2 ? '*' : '/', [a, b] = nums(rng, opW, lv);
  if (lv <= 2) html += part(`Erfinde selbst eine Sachaufgabe zur Rechnung ${a} ${M[opW]} ${b}. Schreibe Frage und Antwortsatz.`);
  if (lv <= 2) html += write(lv === 1 ? 3 : 2, W, `Die eigene Sachaufgabe: Es zählt jede Geschichte, deren Frage mit ${a} ${M[opW]} ${b} = ${ev(a, opW, b)} beantwortet wird (${opW === '-' ? 'wegnehmen oder Unterschied' : opW === '*' ? 'gleich große Gruppen zusammen' : 'aufteilen oder verteilen'}), mit Antwortsatz.`);
  if (lv === 3) {
    html += part('Erfinde eine Frage zur Zoo-Tabelle, die man mit zwei Rechenschritten löst. Schreibe die Rechnung dazu.');
    html += write(2, W, 'Die eigene Frage: Es zählt jede Frage mit den Preisen der Tabelle, die zwei Rechenschritte braucht (zum Beispiel erst mal, dann plus), mit der passenden Rechnung.');
  }
  const ex = teacher('Sachaufgaben erfinden: zu Rechnung und Tabelle', 'Die Kinder verbinden Rechnung und Sachsituation in beide Richtungen: Sie finden die Geschichte zur Rechnung, lösen Sachaufgaben mit einer Preistabelle und erfinden selbst Sachaufgaben mit Frage und Antwortsatz.',
    'Lassen Sie erfundene Aufgaben in Partnerarbeit tauschen und lösen. Fragen Sie: Passt die Rechnung zur Frage? Ist die Antwort ein ganzer Satz?');
  return { html, extraPages: ex };
};

/* ================================================================ G3-291 Schriftlich addieren erklären */
const digits = (n, k) => String(n).padStart(k, ' ').split('');
/** the column sum of numbers: result digits and the carries per column (E, Z, H, T from the right) */
function columnSum(ns) { const out = [], car = [0]; let c = 0; for (let p = 0; p < 4; p++) { const s = ns.reduce((x, n) => x + (Math.floor(n / 10 ** p) % 10), 0) + c; out.push(s % 10); c = Math.floor(s / 10); car.push(c); } return { out, car }; }
/** the written addition as German schools set it: the numbers under H Z E, the Übertrag small just above the thick
 *  result line (no «=»), the result under the line. blank: answer boxes; shown: { out, car } written in (a child's page) */
function addGrid(ns, rng, { blank = true, shown = null } = {}) {
  const sum = ns.reduce((a, b) => a + b, 0), cols = sum >= 1000 ? 4 : 3, heads = ['T', 'H', 'Z', 'E'].slice(4 - cols);
  const cs = columnSum(ns), key = ns.join('+'), CW = 56, LW = 70, RH = 34;
  const cell = (x, extra = '') => `<div style="width:${CW}px;height:${RH}px;display:flex;align-items:center;justify-content:center;font:700 22px 'Baloo 2',cursive;${extra}">${x}</div>`;
  const lab = (x) => `<div style="width:${LW}px;height:${RH}px;display:flex;align-items:center;justify-content:flex-end;padding-right:8px;box-sizing:border-box;font:700 22px 'Baloo 2',cursive">${x}</div>`;
  const row = (l, cells, extra = '') => `<div style="display:flex;${extra}">${lab(l)}${cells.join('')}</div>`;
  let h = row('', heads.map((x) => cell(x, 'color:#5A6B78;font-size:18px')));
  ns.forEach((n, i) => { h += row(i === ns.length - 1 ? '+' : '', digits(n, cols).map((d) => cell(d.trim()))); });
  // the Übertrag: small, directly above the line, in the columns left of E
  h += `<div style="display:flex;height:22px">${lab('')}${heads.map((_, j) => { const p = cols - 1 - j; return `<div style="width:${CW}px;height:22px;display:flex;align-items:flex-end;justify-content:center;box-sizing:border-box">${p === 0 ? '' : blank ? '<div data-mc-open="1" style="display:flex"><div style="width:18px;height:18px;box-sizing:border-box;border:1.4px solid #8FA3B0;border-radius:3px;background:#FFFFFF"></div></div>' : `<span style="font:700 14px Nunito,sans-serif">${shown.car[p] || ''}</span>`}</div>`; }).join('')}</div>`;
  h += row('', heads.map((_, j) => { const p = cols - 1 - j; return cell(blank ? ans(cs.out[p], { w: 36, calc: `wdig:${key}:${p}` }) : shown.out[p]); }), `border-top:3px solid #2D2A26;margin-left:${LW}px;padding-left:0`).replace(`<div style="display:flex;border-top:3px solid #2D2A26;margin-left:${LW}px;padding-left:0">${lab('')}`, `<div style="display:flex;margin-left:${LW}px;border-top:3px solid #2D2A26">`);
  return `<div data-dk-box data-mc-written="${key}" style="display:flex;flex-direction:column;flex-shrink:0">${h}</div>`;
}
MODES.schriftlich = (lv, rng, ctx = {}) => {
  let html = '';
  const seed = Number(ctx.seedVariant || ctx.variant || 1);
  const make = (carries, n = 2) => { for (;;) { const ns = Array.from({ length: n }, () => rng.int(n === 3 ? 110 : 120, n === 3 ? 330 : 590)); const s = ns.reduce((a, b) => a + b, 0); if (s >= 1000) continue; const cs = columnSum(ns); const k = cs.car.slice(1, 3).filter((x) => x > 0).length; if (k === carries) return ns; } };
  html += part('Rechne schriftlich. Schreibe den Übertrag in das kleine Kästchen.');
  const sets = lv === 1 ? [make(1), make(1)] : lv === 2 ? [make(1), make(2)] : [make(2), make(2, 3)];
  html += `<div style="display:flex;gap:12px;width:${W}px">${sets.map((ns) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(2)}px;display:flex;justify-content:center;padding:8px">${addGrid(ns, rng)}</div>`).join('')}</div>`;
  note(`Die Überträge: ${sets.map((ns) => { const c = columnSum(ns).car; return `${ns.join(' + ')}: ${[1, 2, 3].filter((p) => c[p]).map((p) => `${c[p]} in der ${['', 'Zehner', 'Hunderter', 'Tausender'][p]}spalte`).join(', ')}`; }).join(' · ')}.`);
  html += part('Welcher Satz erklärt den Schritt richtig? Kreuze an.');
  let e1, e2; do { e1 = rng.int(4, 9); e2 = rng.int(4, 9); } while (e1 + e2 < 12);   // 11 would read the same with Einer and Zehner swapped
  const s = e1 + e2, pe = rng.int(0, 2);
  const right = `Ich schreibe ${s % 10} Einer und merke mir 1 Zehner als Übertrag.`, w1 = `Ich schreibe 1 Einer und merke mir ${s % 10} Zehner als Übertrag.`, w2 = `Ich schreibe ${s} Einer und keinen Übertrag.`;
  html += cardAuto(`${t(`Einerspalte: ${e1} Einer plus ${e2} Einer sind ${s} Einer.`, 16)}${pick(put(right, [w1, w2], pe), pe, { kind: 'tick', vertical: true, gap: 4, calc: `carry:${e1}+${e2}` })}`);
  html += part(`${rng.pick(KIDS)} hat einen Fehler gemacht. In welcher Spalte steht die falsche Ziffer? Kreuze an.`);
  // the wrong column changes from copy to copy: Einer (added wrong, one off), Zehner or Hunderter (the carry forgotten:
  // that column's digit is one less, nothing else changes)
  const errAt = seed % 3;
  let ns, cs; do { ns = make(lv === 1 ? 1 : 2); cs = columnSum(ns); } while (errAt > 0 && !(cs.car[errAt] > 0 && cs.out[errAt] !== 0));
  const shownOut = cs.out.slice(), dE = rng.pick([-1, 1]);
  if (errAt === 0) shownOut[0] = (shownOut[0] + dE + 10) % 10; else shownOut[errAt] = shownOut[errAt] - 1;
  const wrongSum = shownOut.reduce((a, d, p) => a + d * 10 ** p, 0);
  const shown = { out: shownOut, car: cs.car.map((c, p) => (errAt > 0 && p === errAt ? 0 : c)) };
  const colNames = ['Einer', 'Zehner', 'Hunderter'];
  html += cardAuto(`<div style="display:flex;gap:18px;align-items:center">${addGrid(ns, rng, { blank: false, shown })}<div style="display:flex;flex-direction:column;gap:8px">${pick(colNames, errAt, { kind: 'tick', vertical: true, gap: 6, calc: `errcol:${ns.join('+')}:${wrongSum}` })}${ln([t('Richtig ist:', 15), ans(ns.reduce((a, b) => a + b, 0), { calc: ns.join('+') })], 6)}</div></div>`);
  const ex = teacher('Schriftlich addieren: Jeden Schritt erklären', 'Beim schriftlichen Addieren rechnen die Kinder Spalte für Spalte von rechts: erst die Einer, dann die Zehner, dann die Hunderter. Sind es 10 oder mehr, wird gebündelt: Die Einer bleiben stehen, der Zehner wandert als Übertrag in die nächste Spalte. Wer den Übertrag vergisst, hat in der nächsten Spalte 1 zu wenig.',
    'Legen Sie die Aufgabe parallel mit Mehrsystemblöcken: 13 Einer werden zu 1 Zehner und 3 Einern getauscht. Sprechen Sie jeden Schritt laut mit.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-292 Probe */
MODES.probe = (lv, rng) => {
  let html = '';
  html += part('Welche Aufgabe ist die Probe (Umkehraufgabe)? Kreuze an. Rechne die Probe.');
  const nP = 2, pos = positions(rng, nP, 3), kinds = lv === 1 ? rng.shuffle(['+', '-']) : lv === 2 ? rng.shuffle(['*', rng.pick(['+', '-'])]) : rng.shuffle(['/', rng.pick(['*', '-'])]);
  for (let i = 0; i < nP; i++) {
    const op = kinds[i % kinds.length]; let a, b, r;
    if (op === '+') { a = rng.int(120, 560); b = rng.int(110, 380); r = a + b; }
    else if (op === '-') { a = rng.int(420, 960); b = rng.int(110, a - 120); r = a - b; }
    else if (op === '*') { a = rng.int(3, 9); b = rng.int(4, 9); r = a * b; }
    else { b = rng.int(3, 9); r = rng.int(4, 9); a = b * r; }
    const inv = op === '+' ? [`${r}-${b}`, a] : op === '-' ? [`${r}+${b}`, a] : op === '*' ? [`${r}/${b}`, a] : [`${r}*${b}`, a];
    const w = op === '+' ? [`${r}+${b}`, `${a}-${b}`] : op === '-' ? [`${r}-${b}`, `${a}+${b}`] : op === '*' ? [`${r}*${b}`, `${a}/${b}`] : [`${r}/${b}`, `${a}*${b}`];
    const o = put(inv[0], w, pos[i]);
    // the options stand alone; the box for the Probe's result has its own line under them (it hangs on no option)
    html += card(`${eq(`${a} ${M[op]} ${b} = ${r}`, 20)}<div style="flex:1"></div><div style="display:flex;flex-direction:column;gap:8px;align-items:flex-start">${pick(o.map((x) => shw(x)), pos[i], { kind: 'tick', gap: 10, calc: `inverse:${a}${op}${b}:${o.join('|')}` })}${ln([t('Rechne die Probe:', 15), ans(inv[1], { calc: inv[0] })], 8)}</div>`, 112, 'padding:0 12px;gap:10px');
  }
  html += part('Kann das Ergebnis stimmen? Mache einen Überschlag mit Hundertern. Kreise ein.');
  const nC = lv === 3 ? 2 : 3, truth = rng.shuffle([true, false, rng.int(0, 1) === 1]).slice(0, nC);
  for (let i = 0; i < nC; i++) {
    const op = rng.pick(['+', '-']); let a, b; do { a = rng.int(210, 780); b = rng.int(110, 390); } while ((op === '+' && a + b > 990) || (op === '-' && a - b < 100) || a % 100 >= 40 && a % 100 <= 60 || b % 100 >= 40 && b % 100 <= 60);
    const ex = ev(a, op, b); let shown = ex; if (!truth[i]) shown = ex + rng.pick([-1, 1]) * rng.pick([200, 300]); if (shown < 0 || shown > 1200) shown = ex + 200;
    // one right answer: a right result lies at most 50 from the Überschlag, a wrong one at least 100
    const es = op === '+' ? Math.round(a / 100) * 100 + Math.round(b / 100) * 100 : Math.round(a / 100) * 100 - Math.round(b / 100) * 100;
    if (truth[i] ? Math.abs(ex - es) > 50 : Math.abs(shown - es) < 100) { i--; continue; }
    html += card(`${t(`${rng.pick(KIDS)}:`, 16)}${eq(`${a} ${M[op]} ${b} = ${shown}`, 20)}<div style="flex:1"></div>${pick(['kann stimmen', 'kann nicht stimmen'], shown === ex ? 0 : 1, { calc: `check:${a}${op}${b}=${shown}` })}`, 62, 'padding:0 12px');
  }
  html += part('Rechne und mache die Probe.');
  const nR = 2;
  for (let i = 0; i < nR; i++) {
    let a, b; const op = lv === 3 && i === 1 ? '/' : '-';
    if (op === '-') { a = rng.int(430, 980); b = rng.int(120, a - 110); } else { b = rng.int(4, 9); a = b * rng.int(4, 9); }
    const r = ev(a, op, b), inv = op === '-' ? '+' : '*';
    html += card(`${eq(`${a} ${M[op]} ${b} =`, 20)}${ans(r, { calc: `${a}${op}${b}` })}<div style="flex:1"></div>${t('Probe:', 16)}${ans(r, { calc: `${a}${op}${b}` })}${eq(`${M[inv]} ${b} =`, 18)}${ans(a, { calc: `${r}${inv}${b}` })}`, 66, 'padding:0 12px;gap:8px');
  }
  note('Bei der Probe steht vorne das Ergebnis der Aufgabe; heraus kommt die Anfangszahl.');
  const ex = teacher('Probe: mit Umkehraufgabe und Überschlag prüfen', 'Mit der Umkehraufgabe prüfen die Kinder ihr Ergebnis: Plus wird mit Minus geprüft, Minus mit Plus, Mal mit Geteilt und Geteilt mit Mal. Der Überschlag mit Hundertern zeigt schnell, ob ein Ergebnis überhaupt stimmen kann.',
    'Beim Überschlag runden die Kinder auf Hunderter: Zahlen mit 40 bis 60 im Zehner-Einer-Teil kommen hier nicht vor, damit eindeutig gerundet wird. Eine Probe ersetzt kein sorgfältiges Rechnen, sie findet aber Fehler.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-293 Passt das Ergebnis? */
const VERDICT = ['Rechnung und Antwort stimmen.', 'Die Rechnung stimmt nicht.', 'Die Rechnung stimmt, die Antwort passt nicht zur Frage.'];
MODES.passtdas = (lv, rng) => {
  let html = '';
  html += part('Drei Kinder rechnen. Prüfe jeden Lösungsweg. Kreise ein.');
  // every child splits a different task into Kernaufgaben (1·, 2·, 5·, 10·): 6 = 5 + 1, 7 = 5 + 2, 8 = 10 − 2, 9 = 10 − 1.
  // one or two ways carry a typical mistake: a row too few (5 · b + 1 · b for 7 · b), only the difference of the factors
  // taken away (10 · b − 1 for 9 · b), a wrong Kernaufgabe result (5 · 8 = 35)
  const who = rng.shuffle(KIDS.slice()).slice(0, 3), nBad = rng.int(1, 2), bad = new Set(rng.shuffle([0, 1, 2]).slice(0, nBad)), usedT = new Set();
  const SPLIT = { 6: ['+', 5, 1], 7: ['+', 5, 2], 8: ['-', 10, 2], 9: ['-', 10, 1] }, usedMk = new Set();   // two wrong ways never make the same kind of mistake
  const rowsW = [0, 1, 2].map((i) => {
    let a, b; do { a = rng.int(6, 9); b = rng.int(6, 9); } while (usedT.has(a * 10 + b) || usedT.has(b * 10 + a)); usedT.add(a * 10 + b);
    const [op, K, k] = SPLIT[a], P = (x, y) => `${x}*${y}`;
    let s1 = op === '+' ? `${P(K, b)}+${P(k, b)}` : `${P(K, b)}-${P(k, b)}`, p1 = K * b, p2 = k * b;
    if (bad.has(i)) {
      const can = rng.shuffle([op === '-' ? 'diff' : null, op === '+' && k === 2 ? 'row' : null, 'kern'].filter(Boolean)), mk = can.find((x) => !usedMk.has(x)) || can[0]; usedMk.add(mk);
      if (mk === 'diff') { s1 = `${P(K, b)}-${k}`; p2 = k; }                                // only the difference taken away
      else if (mk === 'row') { s1 = `${P(K, b)}+${P(1, b)}`; p2 = b; }                      // a row too few
      else { p1 = K * b + rng.pick([-K, K]); }                                                 // the Kernaufgabe worked out wrong (one row more or less)
    }
    const res = op === '+' ? p1 + p2 : p1 - p2;
    return [`${a}*${b}`, s1, op === '+' ? `${p1}+${p2}` : `${p1}-${p2}`, `${res}`];
  });
  html += cardAuto(rowsW.map((w, i) => `<div style="display:flex;align-items:center;gap:10px;width:100%">${t(`${who[i]}:`, 16)}${eq(w.map(shw).join(' = '), 18)}<div style="flex:1"></div>${pick(['richtig', 'falsch'], bad.has(i) ? 1 : 0, { calc: `chain:${w.join('=')}` })}</div>`).join(''), 'gap:10px');
  html += part('Passt das Ergebnis zur Frage? Kreuze an.');
  // the verdict is drawn first and does not hang on the story: every story can be right or have a wrong calculation;
  // eggs, boats and the bus can also carry an answer that does not fit the question
  const P = [
    (v) => { const g = rng.pick([4, 6, 10]), n = g * rng.int(4, 9), r = n / g,   // egg boxes hold 4, 6 or 10
      wr = v === 1 ? r + rng.pick([-1, 1]) : r; return { q: `${n} Eier werden in Schachteln zu je ${g} Eiern gepackt. Wie viele Schachteln werden voll?`, calc: `${n} : ${g} = ${wr}`, answer: v === 2 ? `${r} Eier.` : `${wr} Schachteln.`, vs: [0, 1, 2] }; },
    (v) => { const p = rng.int(2, 5), k = rng.int(4, 9), w = v === 1 ? k * p + rng.pick([-2, 2, 10]) : k * p; return { q: `Ein Malblock kostet ${p} €. Wie viel kosten ${k} Malblöcke?`, calc: `${k} · ${p} = ${w}`, answer: `Sie kosten ${w} €.`, vs: [0, 1] }; },
    (v) => { const g = rng.int(4, 6), n = g * rng.int(5, 9) + rng.int(1, g - 1), r = Math.floor(n / g), rest = n - r * g, rr = v === 1 ? r - 1 : r, rs = v === 1 ? rest + g : rest;
      return { boat: true, q: `${n} Kinder fahren Boot. In ein Boot passen ${g} Kinder. Wie viele Boote brauchen sie?`, calc: `${n} : ${g} = ${rr} Rest ${rs}`, answer: v === 2 ? `Sie brauchen ${r} Boote.` : `Sie brauchen ${v === 1 ? rr + 1 : r + 1} Boote.`, vs: [0, 1, 2] }; },
    (v) => { const a2 = rng.int(120, 480), b2 = rng.int(110, 390), w = v === 1 ? a2 + b2 + rng.pick([-100, 100, -10, 10]) : a2 + b2; return { q: `Lea hat ${a2} Sammelkarten, Tim hat ${b2}. Wie viele haben sie zusammen?`, calc: `${a2} + ${b2} = ${w}`, answer: `Sie haben zusammen ${w} Karten.`, vs: [0, 1] }; },
    (v) => { const g = rng.pick([4, 5]), k = rng.int(6, 12), w = v === 1 ? k * g + rng.pick([-1, 1]) * g : k * g;   // a bus row has 4 or 5 seats
      return { q: `Ein Bus hat ${k} Sitzreihen mit je ${g} Plätzen. Wie viele Plätze hat der Bus?`, calc: `${k} · ${g} = ${w}`, answer: v === 2 ? `Der Bus hat ${w} Sitzreihen.` : `Der Bus hat ${w} Plätze.`, vs: [0, 1, 2] }; },
  ];
  const nQ = lv === 2 ? 3 : 2, chosen = []; const vs = lv === 3 ? rng.shuffle([2, rng.pick([0, 1])]) : spread(rng, [0, 1, 2], nQ);
  for (const v of vs) { const fi = rng.shuffle(P.map((_, j) => j)).find((j) => { const probe = P[j](v); return probe.vs.includes(v) && !chosen.some((c) => c.j === j) && (v !== 2 || (lv === 3 ? probe.boat : !probe.boat)); }); if (fi !== undefined) chosen.push({ ...P[fi](v), j: fi, v }); }
  const posV = positions(rng, chosen.length, 3);
  chosen.forEach((x, i) => { const order = VERDICT.slice(); const o = put(VERDICT[x.v], order.filter((y) => y !== VERDICT[x.v]), posV[i]);
    html += cardAuto(`${sent(x.q, W - 40)}${ln([t('Rechnung:', 15), eq(x.calc, 18), t('Antwort:', 15), t(x.answer, 16)], 10)}${pick(o, posV[i], { kind: 'tick', vertical: true, gap: lv === 2 ? 0 : 4, calc: `verdict:${x.v}:${o.map((y) => VERDICT.indexOf(y)).join('')}` })}`); });
  if (lv !== 2) {
    html += part('Schreibe für eine falsche Lösung auf, was nicht passt und wie es richtig heißt.');
    html += write(2, W, 'Die eigene Begründung: Es zählt jede Begründung, die den Fehler benennt (falsche Rechnung, falsche Einheit im Antwortsatz, der Rest wurde vergessen) und die richtige Antwort nennt.');
  }
  const ex = teacher('Passt das Ergebnis? Lösungswege prüfen und bewerten', 'Die Kinder prüfen fremde Lösungswege beim Einmaleins (Zerlegen in die Kernaufgaben 1 ·, 2 ·, 5 · und 10 ·) und bewerten Lösungen von Sachaufgaben: Stimmt die Rechnung? Passt der Antwortsatz zur Frage? Bei Aufgaben mit Rest braucht man manchmal ein Boot mehr.',
    'Typische Fehler sind gewollt: eine Reihe zu wenig beim Zerlegen, nur den Unterschied der Faktoren abziehen, die falsche Einheit im Antwortsatz, der vergessene Rest. Lassen Sie die Kinder jeden Fehler in eigenen Worten benennen.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-294 Gewichte: Stützpunkte, schätzen, wiegen */
const BENCH = [['eine Büroklammer', 1], ['ein Blatt Papier', 5], ['eine Tafel Schokolade', 100], ['ein Apfel', 150], ['eine Packung Mehl', 1000], ['eine Packung Zucker', 1000], ['ein voller Schulranzen', 5000], ['ein Kind aus der 3. Klasse', 30000]];
const gName = (g) => (g >= 1000 ? `${g / 1000} kg` : `${g} g`);
MODES.gewichte = (lv, rng, ctx = {}) => {
  let html = '';
  const seed = Number(ctx.seedVariant || ctx.variant || 1);
  html += part('Was wiegt das ungefähr? Kreise ein.');
  const LAD = [1, 5, 100, 150, 1000, 5000, 30000], items = rng.shuffle(BENCH.slice()).filter((x, i, a) => a.findIndex((y) => y[1] === x[1]) === i).slice(0, lv === 1 ? 4 : lv === 2 ? 3 : 2), pos = positions(rng, items.length, 3);
  items.forEach(([w, g], i) => { const far = LAD.filter((x) => x !== g && (x / g >= 8 || g / x >= 8)); const o = put(gName(g), rng.shuffle(far).slice(0, 2).sort((x, y) => x - y).map(gName), pos[i]);
    html += card(`${t(w, 17)}<div style="flex:1"></div>${pick(o, pos[i], { gap: 8, calc: `bench:${g}:${o.join('|')}` })}`, 58, 'padding:0 12px'); });
  html += part('Lies die Waage ab. Schreibe das Gewicht in Gramm.');
  const sc = lv === 1 ? [1000, 100, 50] : lv === 2 ? [1000, 100, 50] : [2000, 500, 100];
  const seen = new Set(), sw = [];
  // the first scale's weight walks with the copy number, so two copies never show the same three scales
  const anchor = lv === 1 ? 100 * (1 + ((seed * 4) % 9)) : null;
  for (let i = 0; i < 3; i++) { let g; do { g = i === 0 && anchor ? anchor : rng.int(1, sc[0] / sc[2] - 1) * sc[2]; } while (seen.has(g) || (lv === 1 && g % 100) || (lv === 3 && i === 0 && g <= 1000)); seen.add(g); sw.push(g); }
  rng.shuffle(sw);
  html += `<div style="display:flex;gap:12px;width:${W}px">${sw.map((g) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(3)}px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px">${fig(B.scale(g, sc[0], sc[1], sc[2], 130))}${ln([ans(g, { w: 70, calc: `grams:${g}` }), t('g', 16)], 4)}</div>`).join('')}</div>`;
  html += part('Rechne um.');
  const conv = [];
  if (lv === 1) { const k = rng.int(2, 6); conv.push([`${k} kg =`, k * 1000, 'g', `${k}*1000`]); const k2 = rng.int(2, 9); conv.push([`${k2}000 g =`, k2, 'kg', `${k2}000/1000`]); conv.push(['1 kg =', 1000, 'g', '1*1000']); }
  else { const k = rng.int(1, 4), g = rng.int(1, 9) * 100; conv.push([`${k} kg ${g} g =`, k * 1000 + g, 'g', `${k}*1000+${g}`]); const h = rng.pick([1, 3]); conv.push([h === 1 ? '½ kg =' : '1 ½ kg =', h === 1 ? 500 : 1500, 'g', h === 1 ? '1000/2' : '1000+1000/2']);
    if (lv === 3) conv.push(['¼ kg =', 250, 'g', '1000/4']); else { const x = rng.int(2, 6) * 1000 + rng.int(1, 9) * 100; conv.push([`${x} g =`, `${Math.floor(x / 1000)} kg ${x % 1000} g`, '', `kgg:${x}`]); } }
  html += `<div style="display:flex;gap:12px;width:${W}px;flex-wrap:wrap">${conv.map(([l, v, u, c]) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(3)}px;height:62px;display:flex;align-items:center;justify-content:center;gap:6px">${t(l, 16)}${ans(v, { w: typeof v === 'string' ? 112 : 70, calc: c })}${u ? t(u, 16) : ''}</div>`).join('')}</div>`;
  if (lv === 2) {
    html += part('Vergleiche. Setze <, > oder = ein.');
    const pairs = []; const PERM = [['<', '>', '='], ['<', '=', '>'], ['>', '<', '='], ['>', '=', '<'], ['=', '<', '>'], ['=', '>', '<']], sym = PERM[seed % 6];   // the order of the signs changes from copy to copy
    for (const s of sym) { const kg = rng.int(1, 3), g = rng.int(1, 9) * 100, l = kg * 1000 + g; const r = s === '=' ? l : s === '<' ? l + rng.int(1, 5) * 10 * (lv === 3 ? 1 : 10) : l - rng.int(1, 5) * 10 * (lv === 3 ? 1 : 10); pairs.push([`${kg} kg ${g} g`, `${r} g`, s, l, r]); }
    html += `<div style="display:flex;gap:12px;width:${W}px">${pairs.map(([x, y, s, l, r]) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(3)}px;height:62px;display:flex;align-items:center;justify-content:center;gap:6px">${t(x, 15)}${ans(s, { w: 34, calc: `cmp:${l}:${r}` })}${t(y, 15)}</div>`).join('')}</div>`;
  }
  if (lv === 3) {
    html += part('Schätze erst, dann wiege mit der Küchenwaage. Trage ein.');
    html += `<div data-mc-open="1" style="display:flex">${table([['Gegenstand', 'geschätzt', 'gewogen'], ['Federmäppchen', '', ''], ['Trinkflasche (voll)', '', '']], { colW: [260, 180, 180], rowH: 38 })}</div>`;
    note('Die eigene Wiegetabelle: Jede ehrliche Schätzung zählt; gewogen wird in Gramm. Die Kinder vergleichen danach: Wie nah war die Schätzung?');
  }
  const ex = teacher('Wie schwer ungefähr? Stützpunkte, schätzen, wiegen', 'Stützpunkte helfen beim Schätzen: Eine Büroklammer wiegt etwa 1 g, eine Tafel Schokolade 100 g, eine Packung Mehl 1 kg. Die Kinder lesen Waagen ab, rechnen zwischen Kilogramm und Gramm um (1 kg = 1000 g) und vergleichen Gewichte.',
    'Bringen Sie die Stützpunkt-Dinge mit und lassen Sie sie in die Hand nehmen. Wiegen Sie mit einer Küchenwaage; die Kinder schätzen vorher.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-295 Sachaufgaben mit Gewichten */
const kgg = (g) => (g % 1000 === 0 ? `${g / 1000} kg` : g >= 1000 ? `${Math.floor(g / 1000)} kg ${g % 1000} g` : `${g} g`);
MODES.gewichtsaufgaben = (lv, rng, ctx = {}) => {
  let html = '';
  const step = lv === 1 ? 1000 : 100;
  html += part('Einkaufen: Wie schwer ist die Tasche? Rechne in Gramm.');
  const SHOP = ['Kartoffeln', 'Äpfel', 'Mehl', 'Zucker', 'Möhren', 'Reis'], buy = rng.shuffle(SHOP.slice()).slice(0, lv === 1 ? 2 : 3);
  for (let e = 0; e < (lv === 3 ? 1 : 2); e++) { const bb = e ? rng.shuffle(SHOP.filter((x) => !buy.includes(x))).slice(0, buy.length) : buy;
  // flour, sugar and rice come in packs of 500 g or 1 kg; potatoes, apples and carrots are weighed
  const PACK = new Set(['Mehl', 'Zucker', 'Reis']);
  const ws = bb.map((b) => (lv === 1 ? rng.int(1, 3) * 1000 : PACK.has(b) ? rng.int(1, 4) * 500 : rng.int(5, 25) * 100));
  html += card(`${sent(`${KIDS[e * 3 + rng.int(0, 2)]} kauft ${bb.map((b, i) => `${kgg(ws[i])} ${b}`).join(', ').replace(/, ([^,]*)$/, ' und $1')}.`, 430)}<div style="flex:1"></div>${ans(ws.reduce((a, b) => a + b, 0), { w: 80, calc: ws.join('+') })}${t('g', 16)}`, 74, 'padding:0 12px'); }
  html += part('Das Paket darf höchstens 5 kg wiegen.');
  const inP = []; let tot = 0; for (let i = 0; i < 3; i++) { const g = lv === 1 ? rng.int(1, 1) * 1000 : rng.int(3, 12) * 100; inP.push(g); tot += g; }
  const P2 = ['ein Buch', 'Schuhe', 'ein Pullover', 'ein Spiel', 'eine Jacke'], th = rng.shuffle(P2.slice()).slice(0, 3);
  html += cardAuto(`${sent(`Im Paket sind ${th.map((x, i) => `${x} (${kgg(inP[i])})`).join(', ').replace(/, ([^,]*)$/, ' und $1')}.`, W - 40)}${ln([t('So schwer ist das Paket:', 16), '<div style="flex:1"></div>', ans(tot, { w: 80, calc: inP.join('+') }), t('g', 16)], 8, 'width:100%')}${ln([t('So viel darf noch hinein:', 16), '<div style="flex:1"></div>', ans(5000 - tot, { w: 80, calc: `5000-(${inP.join('+')})` }), t('g', 16)], 8, 'width:100%')}`, 'gap:10px');
  html += part('Tiere wiegen.');
  if (lv === 1) {   // a cat (3-5 kg) and a dog: difference, then how many cats
    const cat = rng.int(3, 5), dogM = rng.int(3, 5), dog = cat * dogM;
    html += card(`${sent(`Die Katze wiegt ${cat} kg. Der Hund wiegt ${dog} kg. Wie viel Kilogramm schwerer ist der Hund?`, 440)}<div style="flex:1"></div>${ans(dog - cat, { calc: `${dog}-${cat}` })}${t('kg', 16)}`, 74, 'padding:0 12px');
    html += card(`${sent('Wie viele solche Katzen wiegen zusammen so viel wie der Hund?', 440)}<div style="flex:1"></div>${ans(dogM, { calc: `${dog}/${cat}` })}`, 64, 'padding:0 12px');
  } else if (lv === 2) {   // a rabbit (1500-2500 g) and a guinea pig (800-1200 g): together, then the difference
    const rabbit = rng.int(15, 25) * 100, pig = rng.int(8, 12) * 100;
    html += card(`${sent(`Ein Kaninchen wiegt ${kgg(rabbit)}. Ein Meerschweinchen wiegt ${pig} g. Wie viel Gramm wiegen beide zusammen?`, 440)}<div style="flex:1"></div>${ans(rabbit + pig, { w: 80, calc: `${rabbit}+${pig}` })}${t('g', 16)}`, 74, 'padding:0 12px');
    html += card(`${sent('Wie viel Gramm schwerer ist das Kaninchen?', 440)}<div style="flex:1"></div>${ans(rabbit - pig, { w: 80, calc: `${rabbit}-${pig}` })}${t('g', 16)}`, 64, 'padding:0 12px');
  } else {   // two steps: a pony and a dog together, then how much the pony weighs more than both dogs
    const pony = rng.int(15, 25) * 10, dog = rng.int(12, 30), dog2 = rng.int(8, 20);
    html += card(`${sent(`Ein Pony wiegt ${pony} kg. Zwei Hunde wiegen ${dog} kg und ${dog2} kg. Wie viel Kilogramm wiegen die beiden Hunde zusammen?`, 440)}<div style="flex:1"></div>${ans(dog + dog2, { calc: `${dog}+${dog2}` })}${t('kg', 16)}`, 74, 'padding:0 12px');
    html += card(`${sent('Wie viel Kilogramm schwerer ist das Pony als beide Hunde zusammen?', 440)}<div style="flex:1"></div>${ans(pony - dog - dog2, { calc: `${pony}-${dog + dog2}` })}${t('kg', 16)}`, 64, 'padding:0 12px');
  }
  {
    html += part('Erfinde selbst eine Sachaufgabe mit Gewichten. Löse sie.');
    html += write(2, W, 'Die eigene Sachaufgabe: Es zählt jede Aufgabe mit Gewichten in g oder kg, mit Frage, Rechnung und Antwortsatz; kg und g werden beim Rechnen richtig umgerechnet.');
  }
  const ex = teacher('Sachaufgaben mit Gewichten: Einkauf, Paket, Tiere', 'Die Kinder lösen Sachaufgaben mit Gewichten: Sie rechnen Kilogramm in Gramm um (1 kg = 1000 g), addieren Einkäufe, prüfen ein Paket gegen ein Höchstgewicht und vergleichen Tiere.',
    'Erinnern Sie daran, alles in dieselbe Einheit umzurechnen, bevor gerechnet wird. Ein Paket mit Höchstgewicht kann man im Klassenzimmer mit der Küchenwaage nachspielen.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-296 Spielpaarungen und Zahlenschlösser */
const TEAMS = ['Adler', 'Bären', 'Füchse', 'Wölfe', 'Luchse', 'Biber', 'Igel', 'Hasen'];
const choose2 = (n) => (n * (n - 1)) / 2;
MODES.paarungen = (lv, rng, ctx = {}) => {
  let html = '';
  const seed = Number(ctx.seedVariant || ctx.variant || 1);
  // the numbers grow from level to level and change from copy to copy: 3-4, 5-6, 7-8 teams (3/6, 10/15, 21/28 games)
  const n = [[3, 4], [5, 6], [7, 8]][lv - 1][seed % 2], teams = TEAMS.slice(0, n);
  html += part(`Turnier: ${n} Mannschaften. Jede spielt einmal gegen jede andere. Kreuze in der Tabelle jedes Spiel einmal an.`);
  const head = ['', ...teams.map((x) => `<div style="display:flex;justify-content:center;font:700 13px Nunito,sans-serif">${x}</div>`)];
  const rows = teams.map((x, i) => [`<div style="font:700 14px Nunito,sans-serif;padding-left:6px">${x}</div>`, ...teams.map((_, j) => (i === j ? '<div style="width:100%;height:100%;background:#D9D4CC"></div>' : ''))]);
  html += `<div data-mc-open="1" style="display:flex">${table([head, ...rows], { colW: [90, ...teams.map(() => Math.min(80, Math.floor(540 / n)))], rowH: n <= 4 ? 36 : n >= 7 ? 23 : 30 })}</div>`;
  note(`Die Tabelle: ${choose2(n)} Kreuze, nur auf einer Seite des grauen Streifens (Adler gegen Bären ist dasselbe Spiel wie Bären gegen Adler).`);
  html += card(`${t('Wie viele Spiele gibt es?', 17)}<div style="flex:1"></div>${ans(choose2(n), { calc: `pairs:${n}` })}`, 58, 'padding:0 12px');
  html += part('Zahlenschloss: Jede Ziffer kommt nur einmal vor. Schreibe alle Zahlen-Codes der Reihe nach auf.');
  // the lock: level 1 codes of two places from 2 or 3 digits (2 or 6), level 2 three places from 3 digits (6) or two from 4 (12),
  // level 3 three places from 4 digits (24) or two from 5 (20)
  const [nd, k] = [[[2, 2], [3, 2]], [[3, 3], [4, 2]], [[4, 3], [5, 2]]][lv - 1][(seed + 1) % 2];
  const ds = rng.shuffle([1, 2, 3, 4, 5, 7, 8, 9]).slice(0, nd).sort((a, b) => a - b);
  const codes = (pre, left) => (pre.length === k ? [pre] : left.flatMap((d) => codes(pre + d, left.filter((x) => x !== d))));
  const all = codes('', ds), perms = all.length;
  html += cardAuto(`${t(`Ziffern: ${ds.join(', ')}  ·  Codes mit ${k} Ziffern`, 17)}${write(perms > 12 ? 3 : 2, W - 40, `Die Codes: ${all.join(', ')} (jeder Code genau einmal; alle Möglichkeiten geordnet finden: zuerst alle Codes mit der kleinsten Ziffer vorn).`)}${ln([t('Wie viele Codes sind es?', 16), '<div style="flex:1"></div>', ans(perms, { calc: `perm:${nd}:${k}:0` })], 8, 'width:100%')}`);
  if (lv === 2) {
    html += part('Jetzt darf eine Ziffer auch mehrmals vorkommen. Wie viele Codes mit zwei Ziffern gibt es?');
    const d2 = rng.int(2, 4);
    html += card(`${sent(`Ziffern: ${[1, 2, 3, 4].slice(0, d2).join(', ')}. Erlaubt sind auch ${'11'}, ${'22'} …`, 420)}<div style="flex:1"></div>${ans(d2 * d2, { calc: `perm:${d2}:2:1` })}`, 64, 'padding:0 12px');
  }
  if (lv !== 2) {
    html += part('Händeschütteln: Jedes Kind gibt jedem anderen Kind einmal die Hand.');
    const m = lv === 1 ? rng.int(3, 5) : rng.int(6, 8);
    html += card(`${sent(`Es sind ${m} Kinder. Wie oft werden Hände geschüttelt?`, 420)}<div style="flex:1"></div>${ans(choose2(m), { calc: `pairs:${m}` })}`, 64, 'padding:0 12px');
  }
  const ex = teacher('Spielpaarungen und Zahlenschlösser systematisch zählen', 'Wer der Reihe nach zählt, findet alle Möglichkeiten und keine doppelt: In der Turniertabelle zählt jedes Spiel nur einmal (A gegen B ist B gegen A). Bei Zahlencodes kommt es auf die Reihenfolge an (12 und 21 sind verschiedene Codes).',
    'Vergleichen Sie Spielpaarungen und Codes: Wann ist die Reihenfolge egal, wann nicht? Lassen Sie ein Turnier im Sportunterricht planen.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-297 Fachwörter */
const WORDS = { '+': 'Summe', '-': 'Differenz', '*': 'Produkt', '/': 'Quotient' };
MODES.fachwoerter = (lv, rng) => {
  let html = '';
  const mkq = (op) => { if (op === '+') { const a = lv === 1 ? rng.int(21, 69) : rng.int(120, 560); return [a, lv === 1 ? rng.int(11, 29) : rng.int(110, 400)]; } if (op === '-') { const a = lv === 1 ? rng.int(40, 99) : rng.int(300, 900); return [a, lv === 1 ? rng.int(11, a - 15) : rng.int(110, a - 100)]; } if (op === '*') return [rng.int(3, 9), rng.int(3, 9)]; const b = rng.int(3, 9); return [b * rng.int(3, 9), b]; };
  html += part('Wie heißt das Ergebnis der Rechnung? Kreise ein.');
  const ops = rng.shuffle(['+', '-', '*', '/']), pos = positions(rng, 4, 4);
  ops.forEach((op, i) => { const [a, b] = mkq(op), o = rng.shuffle(Object.values(WORDS).filter((w) => w !== WORDS[op])).slice(0, 3); o.splice(pos[i], 0, WORDS[op]);
    html += card(`${eq(`${a} ${M[op]} ${b} = ${ev(a, op, b)}`, 19)}<div style="flex:1"></div>${pick(o, pos[i], { gap: 6, calc: `word:${op}` })}`, 60, 'padding:0 12px'); });
  html += part('Rechne.');
  const ops2 = rng.shuffle(['+', '-', '*', '/']).slice(0, lv === 2 ? 4 : 3), P = { '+': 'Die Summe von', '-': 'Die Differenz von', '*': 'Das Produkt von', '/': 'Der Quotient von' };
  html += cardAuto(ops2.map((op) => { const [a, b] = mkq(op); return `<div style="display:flex;align-items:center;gap:10px;width:100%">${t(`${P[op]} ${a} und ${b} ist`, 17)}<div style="flex:1"></div>${ans(ev(a, op, b), { w: 70, calc: `${a}${op}${b}` })}</div>`; }).join(''), 'gap:10px');
  if (lv <= 2) {
    html += part('Wie heißen die Zahlen? Kreise ein.');
    const a = rng.int(3, 9), b = rng.int(3, 9), c = rng.int(120, 400), d = rng.int(110, 400), p1 = rng.int(0, 2), p2 = rng.int(0, 2);
    html += card(`${eq(`${a} · ${b} = ${a * b}`, 20)}<div style="flex:1"></div>${t(`${a} und ${b} heißen`, 15)}${pick(put('Faktoren', ['Summanden', 'Quotienten'], p1), p1, { gap: 6, calc: 'parts:*' })}`, 60, 'padding:0 12px');
    html += card(`${eq(`${c} + ${d} = ${c + d}`, 18)}<div style="flex:1"></div>${t(`${c} und ${d} heißen`, 15)}${pick(put('Summanden', ['Faktoren', 'Differenzen'], p2), p2, { gap: 4, calc: 'parts:+' })}`, 60, 'padding:0 12px');
  }
  if (lv === 3) {
    html += part('Rätsel: Finde die fehlende Zahl.');
    const f = rng.int(3, 9), g = rng.int(4, 9), s1 = rng.int(150, 500), s2 = rng.int(110, 400), q = rng.int(3, 9), dv = rng.int(3, 9);
    const R = rng.shuffle([[`Das Produkt ist ${f * g}. Ein Faktor ist ${f}. Der andere Faktor ist`, g, `${f * g}/${f}`], [`Die Summe ist ${s1 + s2}. Ein Summand ist ${s1}. Der andere Summand ist`, s2, `${s1 + s2}-${s1}`], [`Der Quotient ist ${q}. Geteilt wurde durch ${dv}. Geteilt wurde die Zahl`, q * dv, `${q}*${dv}`]]);
    html += cardAuto(R.map(([s, v, c]) => `<div style="display:flex;align-items:center;gap:10px;width:100%">${sent(s, 470)}<div style="flex:1"></div>${ans(v, { w: 64, calc: c })}</div>`).join(''), 'gap:10px');
  }
  const ex = teacher('Summe, Differenz, Produkt, Quotient: Fachwörter', 'Die Ergebnisse der vier Rechenarten haben Namen: Plus ergibt die Summe, Minus die Differenz, Mal das Produkt und Geteilt den Quotienten. Die Zahlen einer Plusaufgabe heißen Summanden, die einer Malaufgabe Faktoren.',
    // the Tipp names only what the page has: the Rätsel stands on level 3 only
    'Hängen Sie ein Plakat mit den vier Wörtern auf und benutzen Sie die Fachwörter selbst im Unterricht. ' + (lv === 3 ? 'Lassen Sie die Kinder Rätsel wie in der letzten Aufgabe füreinander erfinden.' : 'Lassen Sie die Kinder einander Rechnungen nennen; das andere Kind sagt das passende Fachwort.'));
  return { html, extraPages: ex };
};

/* ================================================================ G3-298 Ansichten */
const SN = { wuerfel: 'Würfel', quader: 'Quader', kugel: 'Kugel', zylinder: 'Zylinder', kegel: 'Kegel', pyramide: 'Pyramide' };
/** the shape of a view: o = from above, v = from the front (the gate keeps its own table) */
const VIEWSHAPE = { o: { wuerfel: 'Quadrat', quader: 'Rechteck', kugel: 'Kreis', zylinder: 'Kreis', kegel: 'Kreis mit Punkt', pyramide: 'Quadrat mit Kreuz' }, v: { wuerfel: 'Quadrat', quader: 'Rechteck', kugel: 'Kreis', zylinder: 'Rechteck', kegel: 'Dreieck', pyramide: 'Dreieck' } };
const enc = (H) => H.map((r) => r.join('')).join('/');
function randBuilding(rng, rows, cols, minC) { for (;;) { const H = Array.from({ length: rows }, () => Array.from({ length: cols }, () => rng.int(0, 3))); if (C.allVisible(H) && C.cubeCount(H) >= minC && H[rows - 1].some((x) => x) && H.every((r) => r.some((x) => x)) && H[0].every((_, c) => H.some((r) => r[c]))) return H; } }   // the footprint fills the grid: no empty row or column
/** a view and its outline never stand side by side: from above the cone's tip is a point in the circle, the pyramid's edges a cross in the square */
const KIN = { Kreis: 'Kreis mit Punkt', 'Kreis mit Punkt': 'Kreis', Quadrat: 'Quadrat mit Kreuz', 'Quadrat mit Kreuz': 'Quadrat' };
MODES.ansichten = (lv, rng) => {
  let html = '';
  html += part('Wie sieht der Körper aus? Achte auf die Blickrichtung neben dem Bild. Kreuze an.');
  html += `<div style="width:${W}px">${t('Tipp: Die Spitze siehst du von oben als Punkt, die Kanten als Linien.', 15)}</div>`;
  const kinds = rng.shuffle(Object.keys(SN)), n = lv === 1 ? 3 : 1, pos = positions(rng, n, 3);
  for (let i = 0; i < n; i++) {
    const k = kinds[i], d = i % 2 ? 'v' : 'o', right = VIEWSHAPE[d][k];
    const wr = rng.shuffle(Object.keys(SN).filter((x) => VIEWSHAPE[d][x] !== right && KIN[right] !== VIEWSHAPE[d][x])).filter((x, j, a) => a.findIndex((y) => VIEWSHAPE[d][y] === VIEWSHAPE[d][x]) === j).slice(0, 2);
    const o = put(k, wr, pos[i]);
    html += card(`${fig(A.solid(k, 70))}${t(d === 'o' ? 'von oben' : 'von vorne', 16)}<div style="flex:1"></div>${pick(o.map((x) => ({ html: fig(A.solidView(x, d, 56)), text: VIEWSHAPE[d][x] })), pos[i], { kind: 'tick', gap: 20, calc: `view:${k}:${d}:${o.join(',')}` })}`, 104, 'padding:0 12px;gap:14px');
  }
  html += part('Ein Würfelgebäude. Welche Ansicht passt? Kreuze an.');
  const dirs = lv === 1 ? ['front', 'front'] : lv === 2 ? ['front', 'right'] : ['front', 'right', 'top'], NAME = { front: 'von vorne', right: 'von rechts', top: 'von oben' };
  const seen = new Set(), bpos = positions(rng, dirs.length, 3);
  for (const [di, d] of dirs.entries()) {
    let H, V, ws; do { H = randBuilding(rng, 2, 3, 5); if (seen.has(enc(H))) continue; V = C.buildingViews(H)[d]; ws = [];
      for (let k = 0; k < 200 && ws.length < 2; k++) { const m = JSON.parse(JSON.stringify(V)); if (d === 'top') { const r = rng.int(0, m.length - 1), c = rng.int(0, m[0].length - 1); m[r][c] = m[r][c] ? 0 : 1; } else { const c = rng.int(0, m.length - 1); m[c] = Math.max(0, Math.min(3, m[c] + rng.pick([-1, 1]))); }
        const kk = JSON.stringify(m); if (kk !== JSON.stringify(V) && !ws.some((w) => JSON.stringify(w) === kk) && (d === 'top' ? m.flat().some((x) => x) : m.some((x) => x))) ws.push(m); } } while (!ws || ws.length < 2);
    seen.add(enc(H));
    const p = bpos[di], o = ws.slice(); o.splice(p, 0, V);
    const art = (v) => (d === 'top' ? fig(B.topGrid(v, 20)) : fig(A.sideView(v, 18)));
    html += card(`${fig(A.building(H, 22).svg)}${t(NAME[d], 16)}<div style="flex:1"></div>${pick(o.map((v, j) => ({ html: art(v), text: `Bild ${j + 1}` })), p, { kind: 'tick', gap: 18, calc: `bview:${enc(H)}:${d}` })}`, 126, 'padding:0 12px;gap:12px');
  }
  if (lv === 2) {   // a solid from two views; the solid and its place change from copy to copy
    const tg = rng.pick(['zylinder', 'kegel', 'pyramide', 'kugel', 'quader']), vo = VIEWSHAPE.o[tg], vv = VIEWSHAPE.v[tg];
    html += part(`Welcher Körper kann das sein? Von oben ${vo === 'Kreis mit Punkt' ? 'ein Kreis mit Punkt' : `ein ${vo}`}, von vorne ein ${vv}. Kreuze an.`);
    const pp = rng.int(0, 2), o = put(tg, rng.shuffle(['kugel', 'kegel', 'quader', 'pyramide', 'zylinder', 'wuerfel'].filter((k) => k !== tg && !(tg === 'quader' && k === 'wuerfel'))).slice(0, 2), pp);
    html += card(`${fig(A.solidView(tg, 'o', 50))}${fig(A.solidView(tg, 'v', 50))}<div style="flex:1"></div>${pick(o.map((k) => ({ html: fig(A.solid(k, 56)), text: SN[k] })), pp, { kind: 'tick', gap: 18, calc: `fromviews:${tg}:${o.join(',')}:${vo}|${vv}` })}`, 100, 'padding:0 12px;gap:10px');
  }
  note('Bei den Würfelgebäuden ist vorne die Seite, die zum Kind zeigt; von rechts sieht man auf die rechte Seite.');
  const ex = teacher('Ansichten: Körper von vorne, von oben, von der Seite', 'Ein Körper sieht von verschiedenen Seiten verschieden aus: Ein Zylinder ist von oben ein Kreis und von vorne ein Rechteck, ein Kegel von vorne ein Dreieck. Bei Würfelgebäuden suchen die Kinder in jeder Reihe den höchsten Turm: So hoch ist die Ansicht an dieser Stelle.',
    'Stellen Sie echte Körper und Würfelgebäude auf den Tisch und lassen Sie die Kinder sich auf Augenhöhe davorhocken. Fotos von oben und von vorne machen die Ansichten sichtbar.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-299 Geodreieck: parallel und senkrecht */
/** the right angles INSIDE a closed lattice polygon: a corner that points inwards (the L's inner corner) is not one (the gate recomputes) */
const rightAngles = (pts) => { const n = pts.length, area = pts.reduce((sum, p, i) => sum + p[0] * pts[(i + 1) % n][1] - pts[(i + 1) % n][0] * p[1], 0);
  return pts.filter((p, i) => { const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], cross = (p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0]); return (a[0] - p[0]) * (b[0] - p[0]) + (a[1] - p[1]) * (b[1] - p[1]) === 0 && Math.sign(cross) === Math.sign(area); }).length; };
/** level 2: rectangle (4), trapezoids (2, 0), triangles (0, 1); level 3: kite (1), pentagon (2), pentagons and a house (3), the L (5) */
const FIGS2 = [[[0, 0], [4, 0], [4, 3], [0, 3]], [[0, 0], [5, 0], [3, 3], [0, 3]], [[1, 0], [5, 0], [4, 3], [0, 3]], [[0, 0], [4, 0], [2, 3]], [[0, 0], [4, 0], [0, 3]]];
const FIGS3 = [[[2, 0], [4, 2], [2, 5], [0, 2]], [[0, 0], [4, 0], [4, 2], [1, 4], [0, 2]], [[0, 0], [4, 0], [4, 2], [2, 4], [0, 4]], [[0, 2], [2, 0], [4, 2], [4, 5], [0, 5]], [[0, 0], [3, 0], [3, 1], [1, 1], [1, 3], [0, 3]], [[0, 0], [2, 0], [4, 2], [2, 4], [0, 2]]];
MODES.geodreieck = (lv, rng, ctx = {}) => {
  let html = '';
  const seed = Number(ctx.seedVariant || ctx.variant || 1);
  if (lv <= 2) {
  html += part('Senkrecht, parallel oder keins von beiden? Prüfe mit dem Geodreieck. Kreise ein.');
  const rels = [['senkrecht', 'parallel', 'schraeg'], ['senkrecht', 'schraeg', 'parallel'], ['parallel', 'senkrecht', 'schraeg'], ['parallel', 'schraeg', 'senkrecht'], ['schraeg', 'senkrecht', 'parallel'], ['schraeg', 'parallel', 'senkrecht']][seed % 6],   // a new order on every copy
    LB = { senkrecht: 'senkrecht', parallel: 'parallel', schraeg: 'keins von beiden' };
  html += `<div style="display:flex;gap:10px;width:${W}px">${rels.map((r) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(rels.length, 10)}px;height:222px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 4px">${fig(A.linePair(r, rng.pick([0, 20, 35, 60, 110, 150]), 120, 96, rng.pick([50, 65, 120])))}${pick(['senkrecht', 'parallel', 'keins von beiden'], ['senkrecht', 'parallel', 'keins von beiden'].indexOf(LB[r]), { vertical: true, gap: 4, calc: `rel:${r}` })}</div>`).join('')}</div>`;
  }
  const nF = lv === 2 ? 0 : 1;
  if (nF) html += part('Welche Linie ist senkrecht zur schwarzen Linie g? Prüfe mit dem Geodreieck und kreise ein.');
  for (let i = 0; i < nF; i++) {
    const base = rng.pick([0, 15, 30, 160]), pp = rng.int(0, 2), others = rng.shuffle([60, 120, 45, 135]).slice(0, 2), ang = others.slice(); ang.splice(pp, 0, 90);
    html += card(`${fig(B.lineFan(base, ang, 220, 150))}<div style="flex:1"></div><div style="display:flex;flex-direction:column;gap:8px">${ln([t('senkrecht zu g:', 15), pick(['a', 'b', 'c'], pp, { gap: 6, calc: `perp:${ang.join(',')}` })], 8)}</div>`, 164, 'padding:0 12px');
  }
  if (lv <= 2) {
  html += part(lv === 1 ? 'Zeichne mit dem Geodreieck eine Senkrechte zur Linie durch den Punkt P.' : 'Zeichne durch P eine Senkrechte und durch Q eine Parallele zur Linie g.');
  const y0 = rng.int(3, 4), px = rng.int(6, 10);
  const dotsD = lv === 1 ? [[px, y0, 'P']] : [[px, y0, 'P'], [rng.int(14, 19), y0 - rng.int(2, 3), 'Q']];
  html += `<div data-mc-open="1" style="display:flex">${fig(A.karo(26, 6, 22, { figures: [{ pts: [[1, y0], [25, y0]], closed: false, colour: '#2D2A26' }], dots: dotsD }).replace(/<\/svg>$/, `<text x="${1 + 25 * 22 + 5}" y="${1 + y0 * 22 - 6}" font-family="Nunito, sans-serif" font-weight="800" font-size="15" fill="#2D2A26">g</text></svg>`))}</div>`;
  note(lv === 1 ? 'Die gezeichnete Senkrechte geht durch P und bildet mit g einen rechten Winkel (die Mittellinie des Geodreiecks liegt auf g).' : 'Die Senkrechte geht durch P und bildet mit g einen rechten Winkel; die Parallele geht durch Q und hat überall denselben Abstand zu g.');
  }
  if (lv >= 2) {
    html += part('Wie viele rechte Winkel hat die Figur? Zähle nur die rechten Winkel innen in der Figur. Prüfe mit dem Geodreieck.');
    const fs = rng.shuffle((lv === 2 ? FIGS2 : FIGS3).slice()).slice(0, 3);
    html += `<div style="display:flex;gap:12px;width:${W}px">${fs.map((f) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(3)}px;height:170px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px">${fig(A.karo(7, 6, 19, { figures: [{ pts: f.map(([x, y]) => [x + 1, y + 1]) }], frame: true }).replace('data-mc-art="karo"', `data-mc-art="karo" data-mc-poly="${f.map((p) => p.join(',')).join(';')}"`))}${ln([t('rechte Winkel:', 14), ans(rightAngles(f), { calc: `right:${f.map((p) => p.join(',')).join(';')}` })], 4)}</div>`).join('')}</div>`;
  }
  if (lv === 3) {
    const rl = rng.int(5, 8), rb = rng.int(2, 3);
    html += part(`Zeichne mit dem Geodreieck ein Rechteck: ${rl} cm lang und ${rb} cm breit.`);
    html += draw(W, 150, 'Das gezeichnete Rechteck', `Das gezeichnete Rechteck: ${rl} cm und ${rb} cm lange Seiten, gegenüberliegende Seiten parallel, vier rechte Winkel (mit dem Geodreieck geprüft).`);
  }
  const ex = teacher('Mit dem Geodreieck: parallel und senkrecht zeichnen', 'Zwei Linien sind senkrecht zueinander, wenn sie einen rechten Winkel bilden; sie sind parallel, wenn sie überall denselben Abstand haben und sich nie treffen. Mit dem Geodreieck prüfen und zeichnen die Kinder beides: die Mittellinie auf die Linie legen und an der Kante entlang zeichnen.',
    'Üben Sie das Anlegen des Geodreiecks zuerst an der Tafel. Suchen Sie im Klassenzimmer senkrechte und parallele Kanten (Tür, Fenster, Tafel).');
  return { html, extraPages: ex };
};

module.exports = { MODES, VIEWSHAPE, WORDS, columnSum, rightAngles };
