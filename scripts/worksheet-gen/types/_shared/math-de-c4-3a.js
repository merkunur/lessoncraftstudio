/**
 * math-de-c4-3a.js — Klasse-3 modes of Batch DE-MATH-C4, first half (see math-de-c4.js):
 *   G3-280 mengepreis · G3-281 diagrammkritisch · G3-282 tausend · G3-283 zahlen1000 · G3-284 koerper ·
 *   G3-285 netze · G3-286 spiegeln · G3-287 datenfragen · G3-288 zufall · G3-289 bauplaene
 * Every number on a page is computed here and stamped (data-mc-calc) so the gate recomputes it with its own code.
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
/** cents as German Komma-Schreibweise without the unit: 180 -> "1,80" */
const eur = (ct) => `${Math.floor(ct / 100)},${String(ct % 100).padStart(2, '0')}`;
const ONES = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];
const TEEN = ['zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
const u100 = (n) => (n === 0 ? '' : n === 1 ? 'eins' : n < 10 ? ONES[n] : n < 20 ? TEEN[n - 10] : (n % 10 ? ONES[n % 10] + 'und' : '') + TENS[Math.floor(n / 10)]);
/** a German number word up to 999 */
const numWord = (n) => (n >= 100 ? ONES[Math.floor(n / 100)] + 'hundert' : '') + u100(n % 100);

/* ================================================================ G3-280 Menge und Preis */
const GOODS = [['Brezel', 'Brezeln', [70, 80, 90, 100]], ['Heft', 'Hefte', [80, 90, 120, 150]], ['Apfel', 'Äpfel', [30, 40, 50]], ['Brötchen', 'Brötchen', [30, 35, 45]], ['Bleistift', 'Bleistifte', [60, 70, 80, 90]], ['Kugel Eis', 'Kugeln Eis', [150, 160, 180]], ['Radiergummi', 'Radiergummis', [50, 60, 75]]];
const cnt = (n, g) => `${n} ${n === 1 ? g[0] : g[1]}`;
MODES.mengepreis = (lv, rng, ctx = {}) => {
  let html = '';
  const seed = Number(ctx.seedVariant || ctx.variant || 1);
  const goods = rng.shuffle(GOODS.slice());
  // 1 the price table: 1 … 6, two prices given, the others to fill
  html += part('Setze die Preistabelle fort. Schreibe die Preise in Euro.');
  // level 3: prices above 1 € and amounts up to 10 (the table no longer counts on by one)
  const g1 = goods[0], p1 = lv === 1 ? rng.pick(g1[2].filter((x) => x % 10 === 0)) : lv === 2 ? rng.pick(g1[2]) : rng.pick([120, 150, 180, 250]);
  const counts = lv === 3 ? [1, 2, 4, 5, 8, 10] : [1, 2, 3, 4, 5, 6];
  const given = new Set([0, rng.pick([1, 2])]);
  const row2 = counts.map((k, i) => (given.has(i) ? `${eur(k * p1)}` : `<div style="display:flex;justify-content:center">${ans(eur(k * p1), { w: 70, calc: `eur:${p1}*${k}` })}</div>`));
  html += table([['Anzahl', ...counts.map(String)], ['Preis in €', ...row2]], { colW: [120, 84, 84, 84, 84, 84, 84], rowH: 46 });
  const RULEQ = { doppelt: 'Doppelt', dreimal: 'Dreimal', halb: 'Halb' }, RULEA = { doppelt: 'doppelt so viel', dreimal: 'dreimal so viel', halb: 'halb so viel' };
  const rk = lv === 3 ? ['doppelt', 'halb'][seed % 2] : ['doppelt', 'dreimal', 'halb'][seed % 3], pr = rng.int(0, 2), orr = put(RULEA[rk], rng.shuffle(['halb so viel', 'gleich viel', 'doppelt so viel', 'dreimal so viel'].filter((x) => x !== RULEA[rk])).slice(0, 2), pr);
  html += card(`${sent(`Was fällt dir auf? ${RULEQ[rk]} so viele ${g1[1]} kosten …`, 250)}<div style="flex:1"></div>${pick(orr, pr, { gap: 6, calc: `rule:${rk}` })}`, 70, 'padding:0 12px');
  // 2 double / half
  if (lv <= 2) html += part('Rechne im Kopf: Was kosten doppelt so viele?');
  for (const g2 of [goods[1], goods[3]].slice(0, lv === 1 ? 2 : lv === 2 ? 1 : 0)) { const p2 = rng.pick(g2[2]), k2 = rng.int(2, 4);
  html += card(`${sent(`${cnt(k2, g2)} kosten ${eur(k2 * p2)} €. Wie viel kosten ${cnt(2 * k2, g2)}?`, 430)}<div style="flex:1"></div>${ans(eur(2 * k2 * p2), { w: 84, calc: `eur:${k2 * p2}*2` })}${t('€', 17)}`, 64, 'padding:0 12px'); }
  // 3 the step over 1 (Dreisatz)
  if (lv >= 2) {
    html += part('Rechne erst den Preis für 1 Stück, dann den Preis für die neue Anzahl.');
    const n3 = 1;
    for (let i = 0; i < n3; i++) {
      const g = goods[2 + i], p = rng.pick(g[2]); let a, b; do { a = rng.int(3, 6); b = rng.int(2, 9); } while (b === a || b === 2 * a || 2 * b === a);
      html += card(`${sent(`${cnt(a, g)} kosten ${eur(a * p)} €. Wie viel kosten ${cnt(b, g)}?`, 330)}<div style="flex:1"></div>${t(`1 ${g[0]}:`, 15)}${ans(eur(p), { w: 70, calc: `eur:${a * p}/${a}` })}${t(`${b} ${b === 1 ? g[0] : g[1]}:`, 15)}${ans(eur(b * p), { w: 70, calc: `eur:${a * p}/${a}*${b}` })}`, 72, 'padding:0 10px;gap:8px');
    }
  }
  // 4 shopping with two price tables
  {
    html += part('Einkaufen mit der Preistabelle: Wie viel kostet alles zusammen?');
    const gA = goods[4], gB = goods[5], pA = rng.pick(gA[2]), pB = rng.pick(gB[2]), kA = rng.int(2, 5), kB = rng.int(2, 4), who = rng.pick(KIDS);
    const mini = (g, p) => table([['Anzahl', '1', '2', '3', '4', '5'], ['€', ...[1, 2, 3, 4, 5].map((k) => eur(k * p))]], { colW: [70, 56, 56, 56, 56, 56], rowH: 30, size: 14 });
    html += cardAuto(`<div style="display:flex;gap:14px;align-items:center">${t(gA[1], 15)}${mini(gA, pA)}</div><div style="display:flex;gap:14px;align-items:center">${t(gB[1], 15)}${mini(gB, pB)}</div>${ln([sent(`${who} kauft ${cnt(kA, gA)} und ${cnt(kB, gB)}.`, 380), '<div style="flex:1"></div>', ans(eur(kA * pA + kB * pB), { w: 84, calc: `eur:${pA}*${kA}+${pB}*${kB}` }), t('€', 17)], 8, 'width:100%')}`);
  }
  if (lv === 3) {
    html += part('Was ist günstiger? Kreuze an.');
    const g = goods[6], p = rng.pick(g[2]), n = rng.pick([4, 5, 6]), pack = n * p + rng.pick([-1, 1]) * rng.pick([20, 30, 40]);
    const o = rng.int(0, 1) ? [`${n} einzeln`, `die ${n}er-Packung`] : [`die ${n}er-Packung`, `${n} einzeln`], packCheaper = pack < n * p;
    html += card(`${sent(`1 ${g[0]} kostet ${eur(p)} €. Die ${n}er-Packung kostet ${eur(pack)} €.`, 380)}<div style="flex:1"></div>${pick(o, o.indexOf(packCheaper ? `die ${n}er-Packung` : `${n} einzeln`), { kind: 'tick', calc: `cheaper:${pack}:${p}*${n}:${o.map((x) => (/Packung/.test(x) ? 'P' : 'E')).join('')}` })}`, 74, 'padding:0 12px');
  }
  const ex = teacher('Menge und Preis: Preistabellen fortsetzen und nutzen', 'In einer Preistabelle hängt der Preis von der Menge ab: doppelt so viele kosten doppelt so viel, dreimal so viele dreimal so viel. Mit dem Schritt über 1 („erst der Preis für 1 Stück“) lösen die Kinder Sachaufgaben, und beim Einkaufen lesen sie Preise aus Tabellen ab.',
    'Schreiben Sie die Kommaschreibweise mit: 1,20 € sind 1 Euro und 20 Cent. Lassen Sie die Kinder ihren Rechenweg mündlich erklären (verdoppeln, Preis für 1 Stück, zusammenzählen).');
  return { html, extraPages: ex };
};

/* ================================================================ G3-281 Diagramme kritisch lesen */
const SPORT = ['Fußball', 'Schwimmen', 'Turnen', 'Tanzen', 'Radfahren'];
const NOTSHOWN = ['warum die Kinder diesen Sport mögen', 'wie alt die Kinder sind', 'wie lange die Kinder trainieren'];
MODES.diagrammkritisch = (lv, rng, ctx = {}) => {
  let html = '';
  const seed = Number(ctx.seedVariant || ctx.variant || 1);
  // the whole school answers: at most about 400 children (a Grundschule), 40 to 120 per sport on level 3. lo = where
  // the cut axis starts; from level 2 the page asks «really more than double?» about two columns that LOOK more than
  // double on the cut axis: on half the copies they really are (ja), on the other half not (nein)
  const cfg = { 1: { lo: 30, hi: 40, unit: 1, step0: 10, stepC: 2 }, 2: { lo: 20, hi: 70, unit: 2, step0: 10, stepC: 5 }, 3: { lo: 40, hi: 120, unit: 5, step0: 20, stepC: 10 } }[lv];
  const cats = rng.shuffle(SPORT.slice()).slice(0, 4), wantDouble = seed % 2 === 0;
  const looksPair = (vv) => { const out = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i !== j && (vv[i] - cfg.lo) > 2 * (vv[j] - cfg.lo) && vv[i] !== 2 * vv[j]) out.push([i, j, vv[i] > 2 * vv[j]]); return out; };
  let v, dbl = null;
  for (let g = 0; g < 4000; g++) {
    v = cats.map(() => cfg.lo + rng.int(1, (cfg.hi - cfg.lo) / cfg.unit) * cfg.unit);
    if (new Set(v).size < 4 || v.reduce((a, b) => a + b, 0) > 400) continue;
    if (lv === 1) break;
    const ps = looksPair(v).filter((p) => p[2] === wantDouble); if (ps.length) { dbl = rng.pick(ps); break; }
  }
  const cutFirst = rng.int(0, 1) === 1, names = ['Diagramm A', 'Diagramm B'];
  const chart0 = B.colChart(v, cats, { w: 300, h: 165, min: 0, step: cfg.step0 }), chartC = B.colChart(v, cats, { w: 300, h: 165, min: cfg.lo, step: cfg.stepC });
  const charts = cutFirst ? [chartC, chart0] : [chart0, chartC];
  html += part('Zwei Diagramme zeigen dieselbe Umfrage: Welchen Sport machen die Kinder der Schule am liebsten?');
  html += `<div style="display:flex;gap:12px;width:${W}px">${charts.map((c, i) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(2)}px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px">${t(names[i], 16)}${fig(c)}</div>`).join('')}</div>`;
  html += part('Lies genau und kreuze an.');
  const cutName = names[cutFirst ? 0 : 1];
  const why = ['Die Achse fängt nicht bei 0 an.', 'Die Säulen sind bunt.', 'Unter den Säulen stehen die Sportarten.'], pw = rng.int(0, 2), ow = put(why[0], rng.shuffle(why.slice(1)), pw);
  html += cardAuto(`${ln([t('Welches Diagramm führt in die Irre?', 16), '<div style="flex:1"></div>', pick(names, names.indexOf(cutName), { kind: 'tick', gap: 14, calc: `cut:${cutFirst ? 0 : 1}` })], 8, 'width:100%')}${lv <= 2 ? ln([t('Woran erkennst du das?', 16), pick(ow, pw, { kind: 'tick', vertical: true, gap: 4, calc: 'why:axis' })], 14, 'align-items:flex-start') : ''}`, 'gap:8px');
  html += part('Rechne mit den Zahlen der Diagramme.');
  const [i1, i2] = rng.shuffle([0, 1, 2, 3]).slice(0, 2), hi = v[i1] > v[i2] ? i1 : i2, lo = hi === i1 ? i2 : i1;
  html += card(`${sent(`Wie viele Kinder mehr mögen ${cats[hi]} als ${cats[lo]}?`, 420)}<div style="flex:1"></div>${ans(v[hi] - v[lo], { calc: `${v[hi]}-${v[lo]}` })}`, 60, 'padding:0 12px');
  if (lv >= 2) {
    // the cut axis keeps the order of the columns but not their ratio: does the «more than double» it shows hold?
    const [x, y] = dbl;
    html += card(`${sent(`Im Diagramm mit der abgeschnittenen Achse ist die Säule ${cats[x]} mehr als doppelt so hoch wie die Säule ${cats[y]}. Haben wirklich mehr als doppelt so viele Kinder ${cats[x]} gewählt wie ${cats[y]}?`, 470)}<div style="flex:1"></div>${pick(['ja', 'nein'], v[x] > 2 * v[y] ? 0 : 1, { calc: `double:${v[x]}:${v[y]}:${cfg.lo}` })}`, 92, 'padding:0 12px');
  }
  if (lv === 1) {
  html += part('Was zeigt das Diagramm NICHT? Kreuze an.');
  const ns = NOTSHOWN[seed % 3], shown = [`wie viele Kinder ${cats[0]} mögen`, 'welcher Sport am beliebtesten ist'], pn = (seed + 1) % 3, on = put(ns, shown, pn);   // answer and place change from copy to copy
  html += cardAuto(pick(on, pn, { kind: 'tick', vertical: true, gap: 4, calc: `notshown:${pn}` }));
  }
  if (lv === 3) {
    html += part('Warum führt ein Diagramm mit abgeschnittener Achse in die Irre? Schreibe.');
    html += write(2, W, 'Der eigene Satz: Es zählt jede Erklärung, die sagt, dass die Säulen nicht bei 0 anfangen und Unterschiede deshalb größer aussehen, als sie sind.');
  }
  const ex = teacher('Diagramme kritisch lesen: Welches führt in die Irre?', 'Dieselben Zahlen können in zwei Diagrammen sehr verschieden aussehen. Fängt die Achse nicht bei 0 an, wirken kleine Unterschiede riesig. Die Kinder vergleichen die Zahlen statt der Säulenhöhen und überlegen, was ein Diagramm zeigt und was nicht.',
    'Legen Sie beide Diagramme nebeneinander und fragen Sie: Haben wirklich so viel mehr Kinder Fußball gewählt? Lesen Sie die Zahlen an der Achse vor. Suchen Sie Diagramme aus Werbung oder Zeitung.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-282 Tausend gebündelt */
MODES.tausend = (lv, rng) => {
  let html = '';
  html += part('Tausend gebündelt: Schreibe die Zahl.');
  const flats = `<div style="display:flex;gap:3px">${Array.from({ length: 10 }, () => fig(A.flat(34))).join('')}</div>`;
  html += card(`${fig(A.thousandCube(62))}${t('=', 22)}${flats}`, 100, 'justify-content:center;gap:14px');
  const facts = [['Hunderter', 10, '1000/100'], ['Zehner', 100, '1000/10'], ['Einer', 1000, '1000/1']];
  html += cardAuto(`<div style="display:flex;gap:18px;flex-wrap:wrap">${rng.shuffle(facts.slice()).map(([w, n, c]) => ln([t('1000 =', 17), ans(n, { calc: c }), t(w, 17)], 6)).join('')}</div>`, 'padding:12px 14px');
  html += part(lv === 1 ? 'Wie viele Hunderter sind es? Wie viele fehlen bis 1000?' : lv === 2 ? 'Wie viele Zehner sind es? Wie viele fehlen bis 1000?' : 'Wie viele Einer fehlen bis 1000? Wie viele Zehner fehlen?');
  const unit = lv === 1 ? 100 : lv === 2 ? 10 : 1, word = { 100: 'Hunderter', 10: 'Zehner', 1: 'Einer' }[unit];
  const seen = new Set();
  for (let i = 0; i < (lv === 3 ? 3 : 4); i++) {
    if (lv === 3) {   // two rows of Einer across a ten (953: 47 fehlen), one row of Zehner
      const u = i < 2 ? 1 : 10, wd = u === 1 ? 'Einer' : 'Zehner';
      let n; do { n = u === 1 ? 1000 - rng.int(12, 68) : 1000 - rng.int(2, 9) * 10; } while (seen.has(n) || (u === 1 && n % 10 === 0)); seen.add(n);
      html += card(u === 1 ? `${eq(String(n), 22)}<div style="flex:1"></div>${t('bis 1000 fehlen', 16)}${ans(1000 - n, { calc: `1000-${n}` })}${t(wd, 16)}` : `${eq(String(n), 22)}${t('=', 18)}${ans(n / u, { calc: `${n}/${u}` })}${t(wd, 16)}<div style="flex:1"></div>${t('bis 1000 fehlen', 16)}${ans((1000 - n) / u, { calc: `(1000-${n})/${u}` })}${t(wd, 16)}`, 64, 'padding:0 12px;gap:8px');
      continue;
    }
    let n; do { n = lv === 1 ? rng.int(2, 8) * 100 : rng.int(81, 98) * 10; } while (seen.has(n)); seen.add(n);
    html += card(`${eq(String(n), 22)}${t('=', 18)}${ans(n / unit, { calc: `${n}/${unit}` })}${t(word, 16)}<div style="flex:1"></div>${t('bis 1000 fehlen', 16)}${ans((1000 - n) / unit, { calc: `(1000-${n})/${unit}` })}${t(word, 16)}`, 64, 'padding:0 12px;gap:8px');
  }
  {
    html += part('Das Tausenderbuch: Auf jeder Seite stehen 100 Zahlen, auf Seite 1 die Zahlen 1 bis 100. Auf welcher Seite steht die Zahl?');
    const ps = new Set(); let nums = []; while (nums.length < 3) { const n = rng.int(101, 999); const pg = Math.ceil(n / 100); if (n % 100 && !ps.has(pg)) { ps.add(pg); nums.push(n); } }
    html += `<div style="display:flex;gap:12px;width:${W}px">${nums.map((n) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(3)}px;height:64px;display:flex;align-items:center;justify-content:center;gap:10px">${eq(String(n), 20)}${t('Seite', 16)}${ans(Math.ceil(n / 100), { calc: `ceil(${n}/100)` })}</div>`).join('')}</div>`;
  }
  if (lv === 3) {
    html += part('Erkläre: Warum sind 1000 Einer dasselbe wie 10 Hunderter?');
    html += write(2, W, 'Die eigene Erklärung: Es zählt jede Begründung mit Bündeln, zum Beispiel: 10 Einer sind 1 Zehner, 10 Zehner sind 1 Hunderter, also sind 1000 Einer 100 Zehner oder 10 Hunderter.');
  }
  const ex = teacher('Tausend: 10 Hunderter, 100 Zehner, 1000 Einer', 'Tausend ist ein neues Bündel: 10 Hunderter ergeben einen Tausender, ebenso 100 Zehner oder 1000 Einer. Am Tausenderwürfel und am Tausenderbuch sehen die Kinder, wie groß 1000 ist und wie viele Hunderter oder Zehner bis 1000 fehlen.',
    'Stapeln Sie zehn Hunderterplatten zu einem Tausenderwürfel. Blättern Sie im Tausenderbuch: Auf welcher Seite steht 450? Warum?');
  return { html, extraPages: ex };
};

/* ================================================================ G3-283 Zahlen bis 1000: lesen, schreiben, darstellen */
// numbers as they really come: a Grundschule has up to about 350 children (more: all the schools of the town), a tower up to 400 m
const AROUND = [['Nummer', (n) => `Der Zug mit der Nummer ${n} fährt nach Berlin.`, 'Nummer'], ['Preis', (n) => `Das Fahrrad kostet ${n} €.`, 'Preis'], ['Anzahl', (n) => `Im Kino sind ${n} Plätze.`, 'Anzahl'], ['Länge', (n) => (n <= 400 ? `Der Turm ist ${n} m hoch.` : `Der Berg ist ${n} m hoch.`), 'Länge'], ['Anzahl', (n) => (n <= 350 ? `In der Schule lernen ${n} Kinder.` : `In allen Grundschulen der Stadt lernen ${n} Kinder.`), 'Anzahl'], ['Nummer', (n) => `Der Bus mit der Nummer ${n} fährt zum Bahnhof.`, 'Nummer'], ['Preis', (n) => `Der Fernseher kostet ${n} €.`, 'Preis'], ['Länge', (n) => `Die Brücke ist ${n} m lang.`, 'Länge']];
const blocks = (n) => { const h = Math.floor(n / 100), z = Math.floor(n / 10) % 10, e = n % 10; return `<div data-dk-box data-mc-hze="${h},${z},${e}" style="display:flex;align-items:flex-end;gap:3px;flex-wrap:wrap;max-width:300px;line-height:0">${Array.from({ length: h }, () => fig(A.flat(30))).join('')}${Array.from({ length: z }, () => fig(A.rod(30))).join('')}<div style="display:flex;flex-wrap:wrap;width:32px;gap:2px">${Array.from({ length: e }, () => fig(B.unitCube(9))).join('')}</div></div>`; };
const moneyRep = (n) => { const h = Math.floor(n / 100), z = Math.floor(n / 10) % 10, e = n % 10; return `<div data-dk-box data-mc-hze="${h},${z},${e}" style="display:flex;align-items:center;gap:3px;flex-wrap:wrap;max-width:330px">${Array.from({ length: h }, () => fig(B.noteBig(100, 26))).join('')}${Array.from({ length: z }, () => fig(A.note(10, 24))).join('')}${Array.from({ length: e }, () => fig(A.coin(100, 32))).join('')}</div>`; };
const stw = (n) => `<div data-mc-hze="${Math.floor(n / 100)},${Math.floor(n / 10) % 10},${n % 10}" style="display:flex">${table([['H', 'Z', 'E'], String(n).padStart(3, '0').split('')], { colW: [40, 40, 40], rowH: 32 })}</div>`;
MODES.zahlen1000 = (lv, rng) => {
  let html = '';
  html += part('Zahlen um uns herum: Was bedeutet die Zahl? Kreise ein. Kreuze das richtige Zahlwort an.');
  const picks = rng.shuffle(AROUND.slice()).slice(0, lv === 1 ? 2 : 1), pos = positions(rng, picks.length * 2, 3);
  picks.forEach(([, f, kind], i) => {
    let n; do { n = rng.int(lv === 1 ? 110 : 101, 989); } while (n % 10 === 0 || Math.floor(n / 10) % 10 === n % 10 || Math.floor(n / 10) % 10 < 2);
    const kinds = ['Anzahl', 'Preis', 'Nummer', 'Länge'], ko = put(kind, rng.shuffle(kinds.filter((k) => k !== kind)), pos[2 * i]);
    const z = Math.floor(n / 10) % 10, e = n % 10, h = Math.floor(n / 100);
    const swap = h * 100 + e * 10 + z, wrong2 = (h === z ? h : z) * 100 + h * 10 + e;
    const wo = put(numWord(n), [numWord(swap), numWord(wrong2 === n || wrong2 === swap ? (h % 9 + 1) * 100 + z * 10 + e : wrong2)], pos[2 * i + 1]);
    html += cardAuto(`${ln([sent(f(n), 420), '<div style="flex:1"></div>', pick(ko, pos[2 * i], { gap: 6, calc: `kind:${kind}` })], 8, 'width:100%')}${pick(wo, pos[2 * i + 1], { kind: 'tick', gap: 12, calc: `word:${n}` })}`);
  });
  html += part('Welche Zahl ist dargestellt? Schreibe sie.');
  const reps = lv === 1 ? ['stw', 'blocks', 'line'] : lv === 2 ? ['blocks', 'line'] : ['line', 'money'];
  const nums = new Set();
  for (const r of reps) {
    let n; do { n = r === 'line' ? rng.int(11, 99) * 10 + (lv === 3 ? rng.pick([0, 5]) : 0) : rng.int(lv === 1 ? 2 : 1, 4) * 100 + rng.int(1, 6) * 10 + rng.int(1, 8); } while (nums.has(n) || (r === 'line' && n % 100 === 0)); nums.add(n);
    const art = r === 'stw' ? stw(n) : r === 'blocks' ? blocks(n) : r === 'money' ? moneyRep(n) : fig(B.numLine(Math.floor(n / 100) * 100, Math.floor(n / 100) * 100 + 100, 50, lv === 3 ? 5 : 10, n, 470));
    html += card(`${art}<div style="flex:1"></div>${ans(n, { calc: `rep:${r}` })}`, r === 'line' ? 84 : r === 'stw' ? 92 : 104, 'padding:0 12px');
  }
  if (lv >= 2) {
    html += part('Drei Bilder zeigen dieselbe Zahl, eines eine andere. Kreuze das andere an.');
    let n; do { n = rng.int(2, 6) * 100 + rng.int(1, 5) * 10 + rng.int(1, 5); } while (Math.floor(n / 10) % 10 === n % 10);
    const other = Math.floor(n / 100) * 100 + (n % 10) * 10 + Math.floor(n / 10) % 10;
    const kinds = rng.shuffle(['stw', 'blocks', 'money']), oddAt = rng.int(0, 2);
    const vals = kinds.map((k, i) => (i === oddAt ? other : n));
    const html3 = kinds.map((k, i) => ({ html: k === 'stw' ? stw(vals[i]) : k === 'blocks' ? blocks(vals[i]) : moneyRep(vals[i]), text: `Bild ${i + 1}` }));
    html += cardAuto(pick(html3, oddAt, { kind: 'tick', vertical: true, gap: 8, optRow: true, calc: `odd:${vals.join(',')}` }));
  }
  const ex = teacher('Zahlen bis 1000: lesen, schreiben und darstellen', 'Zahlen bis 1000 begegnen uns als Anzahl, Preis, Nummer oder Länge. Die Kinder lesen sie, schreiben sie als Zahlwort und verbinden die Darstellungen: Stellenwerttafel (H, Z, E), Mehrsystemblöcke, Geld und Zahlenstrahl zeigen dieselbe Zahl.',
    'Achten Sie beim Zahlwort auf die Einer vor den Zehnern (vierhundert-sieben-und-zwanzig). Legen Sie dieselbe Zahl mit Blöcken und mit Spielgeld.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-284 Körper sortieren, Kantenmodell */
const SOLIDNAME = { wuerfel: 'Würfel', quader: 'Quader', pyramide: 'Pyramide', zylinder: 'Zylinder', kegel: 'Kegel', kugel: 'Kugel' };
const EVERYDAY = [['At the Supermarket/can', 'Dose', 'zylinder'], ['toys/ball', 'Ball', 'kugel'], ['toys/dice', 'Spielwürfel', 'wuerfel'], ['christmas/candle', 'Kerze', 'zylinder']];
const POLY = { wuerfel: [8, 12, 6], quader: [8, 12, 6], pyramide: [5, 8, 5] };
MODES.koerper = (lv, rng) => {
  let html = '';
  if (lv <= 2) {
  html += part('Wie heißt der Körper? Kreise ein.');
  const kinds = rng.shuffle(['wuerfel', 'quader', 'pyramide', 'zylinder', 'kegel', 'kugel']).slice(0, 4), pos = positions(rng, 4, 3);
  html += `<div style="display:flex;gap:10px;width:${W}px">${kinds.map((k, i) => { const o = put(SOLIDNAME[k], rng.shuffle(Object.keys(SOLIDNAME).filter((x) => x !== k && !(k === 'wuerfel' && x === 'quader')).map((x) => SOLIDNAME[x])), pos[i]);
    return `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(4, 10)}px;height:188px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 4px">${fig(A.solid(k, 56))}${pick(o, pos[i], { vertical: true, gap: 4, calc: `which:${k}` })}</div>`; }).join('')}</div>`;
  html += part('Welche Körper haben eine Spitze? Welche können rollen? Kreuze an.');
  // five of the six solids in a new order on every copy (the ticks never make the same row twice in a row)
  const row = (q, test, calc0) => { let all; do { all = rng.shuffle(['wuerfel', 'quader', 'pyramide', 'zylinder', 'kegel', 'kugel']).slice(0, 5); } while (all.every(test) || !all.some(test));
    return cardAuto(`${t(q, 16)}${multi(all.map((k) => ({ html: fig(A.solid(k, 38)), text: SOLIDNAME[k], right: test(k) })), calc0 + all.join(','), { gap: 18 })}`); };
  html += row('Eine Spitze haben:', (k) => k === 'kegel' || k === 'pyramide', 'tip:');
  if (lv === 1) html += row('Rollen können:', (k) => k === 'kugel' || k === 'zylinder' || k === 'kegel', 'roll:');
  }
  if (lv !== 2) {
  html += part('Welcher Körper hat die Form? Kreise ein.');
  const ev = rng.shuffle(EVERYDAY.slice()).slice(0, 2), pe = positions(rng, 2, 3);
  html += `<div style="display:flex;gap:12px;width:${W}px">${ev.map(([p, w, k], i) => { const o = put(SOLIDNAME[k], rng.shuffle(['Zylinder', 'Kugel', 'Kegel', 'Pyramide'].filter((x) => x !== SOLIDNAME[k])), pe[i]); return `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(2)}px;height:130px;display:flex;align-items:center;gap:10px;padding:0 10px">${K.pic(p, 60)}${t(w, 15)}<div style="flex:1"></div>${pick(o, pe[i], { vertical: true, gap: 4, calc: `which:${k}` })}</div>`; }).join('')}</div>`;
  }
  if (lv >= 2) {
    html += part('Zähle Ecken, Kanten und Flächen.');
    const ks = lv === 2 ? ['wuerfel', 'pyramide'] : ['quader', 'pyramide'];
    html += table([['', 'Ecken', 'Kanten', 'Flächen'], ...ks.map((k) => [`<div style="display:flex;align-items:center;gap:8px;padding:0 8px">${fig(A.solid(k, 40))}${t(SOLIDNAME[k], 15)}</div>`, ...[0, 1, 2].map((j) => `<div style="display:flex;justify-content:center">${ans(POLY[k][j], { calc: `poly:${k}:${j}` })}</div>`)])], { colW: [210, 130, 130, 130], rowH: 50 });
    html += part('Kantenmodell: ein Stab für jede Kante, eine Knetkugel für jede Ecke.');
    const k2 = lv === 2 ? rng.pick(['wuerfel', 'pyramide']) : 'quader';
    if (lv === 2) html += card(`${t(SOLIDNAME[k2], 17)}<div style="flex:1"></div>${t('Stäbe', 15)}${ans(POLY[k2][1], { calc: `poly:${k2}:1` })}${t('Knetkugeln', 15)}${ans(POLY[k2][0], { calc: `poly:${k2}:0` })}`, 62, 'padding:0 12px;gap:10px');
    else {
      // three different lengths (4 sticks of each), two the same (8 sticks of that length) or a cube (12): the answer changes from copy to copy
      const kind = rng.pick([3, 2, 1]); let d; do { d = kind === 1 ? Array(3).fill(rng.int(2, 6)) : [rng.int(2, 8), rng.int(2, 8), rng.int(2, 8)]; } while (new Set(d).size !== kind);
      const [a, b, c] = d, which = kind === 2 ? [a, b, c].find((x, i, arr) => arr.indexOf(x) !== i) : rng.pick([a, b, c]), nSticks = d.filter((x) => x === which).length * 4;
      html += card(`${fig(B.isoBox(Math.min(a, 5), Math.min(b, 3), Math.min(c, 4), 14))}${sent(`Der Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch.`, 300)}<div style="flex:1"></div>${t(`Stäbe von ${which} cm:`, 15)}${ans(nSticks, { calc: `sticks:${a},${b},${c}:${which}` })}`, 84, 'padding:0 12px');
      html += part('Ein Flächenmodell des Quaders: Wie viele Quadrate und wie viele Rechtecke brauchst du?');
      let q; do { q = [rng.int(2, 5), rng.int(2, 5), rng.int(2, 5)]; } while (new Set(q).size !== 2);
      const sqN = 2 * (q[0] === q[2]) + 2 * (q[0] === q[1]) + 2 * (q[1] === q[2]);
      html += card(`${fig(B.isoBox(q[0], q[1], q[2], 16))}<div style="flex:1"></div>${t('Quadrate', 15)}${ans(sqN, { calc: `sq:${q.join(',')}` })}${t('Rechtecke', 15)}${ans(6 - sqN, { calc: `6-${sqN}` })}`, 110, 'padding:0 12px;gap:10px');
    }
  }
  const ex = teacher('Körper sortieren: Ecken, Kanten, Flächen und Kantenmodell', 'Die Kinder benennen Würfel, Quader, Pyramide, Zylinder, Kegel und Kugel, finden sie in Alltagsdingen (Dose, Ball, Kerze) wieder und sortieren sie: mit Spitze, rollt, nach Ecken, Kanten und Flächen. Ein Kantenmodell zeigt die Kanten (Stäbe) und Ecken (Knetkugeln), ein Flächenmodell die Flächen.',
    'Ecken, Kanten und Flächen werden hier nur bei Würfel, Quader und Pyramide gezählt. Bauen Sie Kantenmodelle mit Zahnstochern oder Trinkhalmen und Knete.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-285 Würfelnetz oder Quadernetz */
/** fold a net of rectangles [x,y,w,h] (grid units) around a box with the dims of the first face and a third dim; null if it is no net */
function foldRects(faces, dims) {
  if (faces.length !== 6) return null;
  const key = (f) => f.join(',');
  // orientation: world axes of the body axes (0,1,2) with sign; footprint = world x, world y; height = world z
  const ROT = { E: ([x, y, z]) => [z, y, -x], W: ([x, y, z]) => [-z, y, x], S: ([x, y, z]) => [x, z, -y], N: ([x, y, z]) => [x, -z, y] };
  const f0 = faces[0], rest = dims.slice(); const iw = rest.indexOf(f0[2]); if (iw < 0) return null; rest.splice(iw, 1); const ih = rest.indexOf(f0[3]); if (ih < 0) return null; rest.splice(ih, 1);
  // body axes as world vectors: body axis 0 along world x (len f0.w), 1 along y (f0.h), 2 along z (rest)
  const L = [f0[2], f0[3], rest[0]];
  const start = { f: 0, ax: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] };
  const seen = new Map([[0, start]]), q = [start], down = new Set();
  const ext = (ax, w) => { let s = 0; ax.forEach((v, i) => { s += Math.abs(v[w]) * L[i]; }); return s; };
  const downFace = (ax) => { for (let i = 0; i < 3; i++) for (const sg of [1, -1]) if (ax[i][2] * sg === -1) return i + (sg > 0 ? '+' : '-'); return '?'; };
  down.add(downFace(start.ax));
  while (q.length) {
    const cur = q.shift(), [x, y, w, h] = faces[cur.f];
    for (const d of ['E', 'W', 'S', 'N']) {
      const ax = cur.ax.map(ROT[d]); const nw = ext(ax, 0), nh = ext(ax, 1);
      const want = d === 'E' ? [x + w, y, nw, nh] : d === 'W' ? [x - nw, y, nw, nh] : d === 'S' ? [x, y + h, nw, nh] : [x, y - nh, nw, nh];
      const j = faces.findIndex((f) => key(f) === key(want));
      // any face touching this edge must be exactly the rolled one
      const touch = faces.findIndex((f, k) => k !== cur.f && (d === 'E' ? f[0] === x + w && f[1] < y + h && f[1] + f[3] > y : d === 'W' ? f[0] + f[2] === x && f[1] < y + h && f[1] + f[3] > y : d === 'S' ? f[1] === y + h && f[0] < x + w && f[0] + f[2] > x : f[1] + f[3] === y && f[0] < x + w && f[0] + f[2] > x));
      if (touch >= 0 && j < 0) return null;
      if (j < 0 || seen.has(j)) continue;
      const nx = { f: j, ax }; seen.set(j, nx); q.push(nx);
      const df = downFace(ax); if (down.has(df)) return null; down.add(df);
    }
  }
  return seen.size === 6 && down.size === 6 ? true : null;
}
/** the cross net of an a × b × c box (front a × c in the middle), sides at the front, top above, bottom and back below */
function boxNet(a, b, c, variant = 0) {
  const F = [[b, b, a, c]], top = [b, 0, a, b], bottom = [b, b + c, a, b], back = [b, 2 * b + c, a, c];
  const left = [0, b, b, c], right = [b + a, b, b, c];
  if (variant === 1) return [top, ...F, bottom, back, [0, 2 * b + c, b, c], [b + a, 2 * b + c, b, c]];   // sides at the back
  if (variant === 2) return [top, ...F, bottom, back, left, [b + a, 2 * b + c, b, c]];                    // one side at the front, one at the back
  return [top, ...F, bottom, back, left, right];
}
/** not a net: both sides on the same side, or a side face of the wrong size */
function badNet(a, b, c, rng) {
  const v = b === c ? 0 : rng.int(0, 1);   // with b = c the c-by-c side face would fit and the figure would fold
  if (v === 0) return [[b, 0, a, b], [b, b, a, c], [b, b + c, a, b], [b, 2 * b + c, a, c], [0, b, b, c], [0, 2 * b + c, b, c]];
  return [[b, 0, a, b], [b, b, a, c], [b, b + c, a, b], [b, 2 * b + c, a, c], [0, b, b, c], [b + a, b, c, c]];
}
const cubeCells = (net) => net.map(([r, c]) => [c, r, 1, 1]);
MODES.netze = (lv, rng) => {
  let html = '';
  const HEX = C.hexominoes(), nets = HEX.filter((h) => h.net).map((h) => h.cells), nons = HEX.filter((h) => !h.net && h.cells.every(([r, c]) => r < 4 && c < 4)).map((h) => h.cells);
  if (lv <= 2) {
    html += part('Welche Figur lässt sich zu einem Würfel falten? Kreuze an.');
    const n = lv === 1 ? 3 : 1, pos = positions(rng, n, 3);
    for (let i = 0; i < n; i++) { const right = rng.pick(nets), w = rng.shuffle(nons.slice()).slice(0, 2), o = put(right, w, pos[i]);
      html += card(pick(o.map((cs, j) => ({ html: fig(A.squareNet(cs, 18)), text: `Figur ${j + 1}` })), pos[i], { kind: 'tick', gap: 30, calc: `netof:${o.map((cs) => cs.map((x) => x.join(',')).join(';')).join('|')}` }), 112, 'justify-content:center'); }
  }
  html += part('Sind die zwei Würfelnetze deckungsgleich (gedreht oder umgeklappt gleich)? Kreise ein.');
  // two pairs: one congruent, one not (in either order), never the same net twice on the page
  const nC = lv === 3 ? 1 : 2, r0 = rng.int(0, 1), usedNets = [];
  for (let i = 0; i < nC; i++) {
    let a; do { a = rng.pick(nets); } while (usedNets.some((u) => C.congruent(u, a)));
    usedNets.push(a);
    const same = (i + r0) % 2 === 0;
    let b; if (same) { const im = C.images(a); b = rng.pick(im.filter((x) => x.map((p) => p.join()).sort().join(';') !== C.norm(a).map((p) => p.join()).sort().join(';'))) || im[1]; } else { do { b = rng.pick(nets); } while (C.congruent(a, b) || usedNets.some((u) => C.congruent(u, b))); usedNets.push(b); }
    html += card(`${fig(A.squareNet(a, 20))}${fig(A.squareNet(b, 20))}<div style="flex:1"></div>${pick(['ja', 'nein'], C.congruent(a, b) ? 0 : 1, { calc: `cong:${a.map((x) => x.join(',')).join(';')}:${b.map((x) => x.join(',')).join(';')}` })}`, 110, 'padding:0 14px;gap:24px');
  }
  if (lv >= 2) {
    html += part('Zu welchem Körper lässt sich das Netz falten? Kreuze an.');
    const n = 2, kinds = spread(rng, ['cube', 'box', 'bad'], n), pos = positions(rng, n, 3);
    for (let i = 0; i < n; i++) {
      let a, b, c; do { a = rng.int(2, 4); b = rng.int(1, 3); c = rng.int(2, 3); } while (new Set([a, b, c]).size < 2);
      const s = rng.int(2, 3), kind = kinds[i];
      const faces = kind === 'cube' ? cubeCells(rng.pick(nets)).map(([x, y]) => [x * s, y * s, s, s]) : kind === 'box' ? boxNet(a, b, c, rng.int(0, 2)) : badNet(a, b, c, rng);
      const dims = kind === 'cube' ? [s, s, s] : [a, b, c];
      const opts = [{ html: fig(B.isoBox(s, s, s, 12)), text: `Würfel (${s} · ${s} · ${s})`, k: 'cube' }, { html: fig(B.isoBox(a, b, c, 12)), text: `Quader (${a} · ${b} · ${c})`, k: 'box' }, { html: `<div style="height:40px;display:flex;align-items:center">${t('zu keinem', 15)}</div>`, text: 'zu keinem', k: 'bad' }];
      const ordered = [opts[0], opts[1]]; ordered.splice(pos[i], 0, opts[2]);
      // the right option is the body the net folds to (or «zu keinem»)
      const right = ordered.findIndex((o) => o.k === kind);
      const Hc = Math.max(...faces.map((f) => f[1] + f[3])), un = Math.min(10, Math.floor(84 / Hc));   // a tall net is drawn smaller, the card keeps its height
      html += card(`${fig(B.rectNet(faces, un))}<div style="flex:1"></div>${pick(ordered.map((o) => ({ html: o.html, text: o.text })), right, { kind: 'tick', gap: 16, calc: `foldto:${faces.map((f) => f.join(',')).join(';')}:${s}:${a},${b},${c}:${ordered.map((o) => o.k).join(',')}` })}`, Math.max(100, Hc * un + 16), 'padding:0 12px');
    }
  }
  if (lv === 3) {
    html += part('Zeichne ein Netz dieses Quaders auf das Karopapier.');
    const d = [rng.int(2, 4), rng.int(1, 2), rng.int(2, 3)];
    html += card(`${fig(B.isoBox(d[0], d[1], d[2], 18))}<div data-mc-open="1" style="display:flex">${fig(A.karo(20, 8, 22))}</div>`, 210, 'padding:0 12px;gap:14px');
    note(`Das gezeichnete Quadernetz (${d[0]} · ${d[1]} · ${d[2]} Kästchen): sechs Rechtecke, je zwei gleiche (${d[0]} · ${d[2]}, ${d[0]} · ${d[1]}, ${d[1]} · ${d[2]}), die Seitenflächen an verschiedenen Seiten, zusammenhängend an ganzen Kanten.`);
  }
  const ex = teacher('Würfelnetz oder Quadernetz? Netze erkennen und zeichnen', 'Ein Würfelnetz besteht aus sechs gleich großen Quadraten, ein Quadernetz aus sechs Rechtecken, von denen je zwei gleich sind. Nicht jede Figur aus sechs Flächen lässt sich falten. Deckungsgleiche Netze sind gleich, nur gedreht oder umgeklappt.',
    // (2026-12-20) the sentence on the bodies' measurements only where the page asks which body a net folds to (levels 2, 3)
    'Lassen Sie die Netze ausschneiden und falten. Fragen Sie: Welche Flächen liegen sich gegenüber?' + (lv >= 2 ? ' Ein Würfel ist ein besonderer Quader; darum stehen in den Antworten bei jedem Körper seine Maße.' : ''));
  return { html, extraPages: ex };
};

/* ================================================================ G3-286 Spiegelbilder auf Karopapier */
const SHAPES = [[[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]], [[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [0, 2]], [[0, 0], [1, 0], [1, 1], [3, 1], [3, 2], [0, 2]], [[0, 1], [2, 1], [2, 0], [3, 0], [3, 2], [0, 2]], [[0, 0], [2, 0], [2, 2], [1, 2], [1, 3], [0, 3]], [[0, 0], [1, 0], [1, 2], [2, 2], [2, 3], [0, 3]],
  [[0, 0], [1, 0], [1, 2], [3, 2], [3, 3], [0, 3]], [[0, 0], [2, 0], [2, 1], [3, 1], [3, 2], [1, 2], [1, 1], [0, 1]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2], [3, 3], [0, 3]], [[0, 0], [3, 0], [3, 2], [1, 2], [1, 3], [0, 3]]];
/** the figures of one kind (the same figure turned or flipped): a page takes at most one of each kind */
const SHAPE_KIND = [0, 0, 0, 0, 1, 0, 2, 3, 4, 5];
const bbox = (pts) => [Math.max(...pts.map((p) => p[0])) - Math.min(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1])) - Math.min(...pts.map((p) => p[1]))];
const move = (pts, dx, dy) => pts.map(([x, y]) => [x + dx, y + dy]);
const mirrorX = (pts, ax) => pts.map(([x, y]) => [2 * ax - x, y]);
const mirrorY = (pts, ay) => pts.map(([x, y]) => [x, 2 * ay - y]);
const pkey = (pts) => pts.map((p) => p.join(',')).join(';');
const MIRROR = ['auf die Spiegelachse', 'quer über die Figur', 'ganz an den Rand des Blattes'];
MODES.spiegeln = (lv, rng, ctx = {}) => {
  let html = '';
  const seed = Number(ctx.seedVariant || ctx.variant || 1);
  const deck = rng.shuffle([0, 1, 2, 3, 4, 5]).map((k) => SHAPES[rng.pick(SHAPE_KIND.map((x, i) => [x, i]).filter(([x]) => x === k).map(([, i]) => i))]); let di = 0; const nextShape = () => deck[di++ % deck.length];   // never the same figure twice on a page, not even turned or flipped
  const pic = (base, cand, ax, s = 13, cols = 14, rows = 5) => fig(A.karo(cols, rows, s, { axis: { x: ax }, figures: [{ pts: base, fill: '#F3C9C2' }, ...(cand ? [{ pts: cand, fill: '#BFD8F0' }] : [])] }));
  html += part('Welches Spiegelbild ist richtig? Kreuze an.');
  // the places of the right pictures change from copy to copy (one of the six orders per copy number)
  const n = lv === 1 ? 3 : lv === 2 ? 2 : 1, pos = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0], [1, 0, 2]][seed % 6].slice(0, n);
  for (let i = 0; i < n; i++) {
    const s = nextShape(), [bw] = bbox(s), gap = lv === 1 ? rng.int(0, 1) : rng.int(1, 2), ax = 7, base = move(s, ax - gap - bw, 1);
    const right = mirrorX(base, ax), w1 = move(base, 2 * gap + bw, 0), w2 = move(right, gap ? -gap : 1, 0);
    const o = put(right, [w1, w2], pos[i]);
    html += card(pick(o.map((c, j) => ({ html: pic(base, c, ax), text: `Bild ${j + 1}` })), pos[i], { kind: 'tick', gap: 12, wrap: 'flex-wrap:nowrap', calc: `mirror:${pkey(base)}:${ax}:${o.map(pkey).join('|')}` }), 100, 'justify-content:center');
  }
  html += part(lv === 3 ? 'Zeichne das Spiegelbild an der waagerechten Achse.' : 'Zeichne das Spiegelbild. Zähle die Kästchen bis zur Achse.');
  const nD = 1;
  for (let i = 0; i < nD; i++) {
    const s = nextShape(), [bw, bh] = bbox(s), g = lv === 1 ? 0 : lv === 3 ? rng.int(1, Math.max(1, 4 - bh)) : rng.int(1, 3);
    if (lv === 3) html += `<div data-mc-open="1" style="display:flex">${fig(A.karo(24, 9, 22, { axis: { y: 5 }, figures: [{ pts: move(s, rng.int(3, 14), 5 - g - bh), fill: '#F3C9C2' }] }))}</div>`;
    else html += `<div data-mc-open="1" style="display:flex">${fig(A.karo(26, 6, 24, { axis: { x: 13 }, figures: [{ pts: move(s, 13 - g - bw, 1), fill: '#F3C9C2' }] }))}</div>`;
  }
  note(lv === 1 ? 'Das gezeichnete Spiegelbild: gleich groß, umgeklappt, direkt an der Achse.' : 'Das gezeichnete Spiegelbild: gleich groß, umgeklappt; jeder Eckpunkt liegt auf der anderen Seite genauso viele Kästchen von der Achse entfernt wie vorher.');
  if (lv !== 2) {
  html += part('Du prüfst mit dem Spiegel. Wohin stellst du ihn? Kreuze an.');
  const pm = rng.int(0, 2), om = put(MIRROR[0], rng.shuffle(MIRROR.slice(1)), pm);
  html += cardAuto(pick(om, pm, { kind: 'tick', gap: 18, calc: 'mirrorplace' }));
  }
  if (lv >= 2) {
    html += part('Ist das Spiegelbild richtig? Kreise ein.');
    const tr = rng.shuffle([true, false, rng.int(0, 1) === 1]).slice(0, 2);
    for (const okk of tr) {
      const s = nextShape(), [bw] = bbox(s), gap = rng.int(1, 2), ax = 7, base = move(s, ax - gap - bw, 1), right = mirrorX(base, ax);
      const c = okk ? right : rng.int(0, 1) ? move(base, 2 * gap + bw, 0) : move(right, -1, 0);
      html += card(`${pic(base, c, ax)}<div style="flex:1"></div>${pick(['richtig', 'falsch'], okk ? 0 : 1, { calc: `mirrorok:${pkey(base)}:${ax}:${pkey(c)}` })}`, 88, 'padding:0 12px');
    }
  }
  void mirrorY;
  const ex = teacher('Spiegelbilder auf Karopapier zeichnen und prüfen', 'Beim Spiegeln wird eine Figur an der Achse umgeklappt: Jeder Eckpunkt liegt auf der anderen Seite genauso weit von der Achse entfernt. Liegt die Figur nicht an der Achse, hat auch das Spiegelbild diesen Abstand. Geprüft wird mit einem Spiegel, der auf der Achse steht.',
    'Lassen Sie die Kinder Eckpunkt für Eckpunkt die Kästchen bis zur Achse zählen und dann mit einem Taschenspiegel auf der Achse prüfen.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-287 Fragen an Stundenplan, Fahrplan, Diagramm */
const DAYS = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'], DSH = ['Mo', 'Di', 'Mi', 'Do', 'Fr'];
const SUBJ = ['Deutsch', 'Mathe', 'Sachunterricht', 'Sport', 'Kunst', 'Englisch', 'Religion', 'Musik'];
/** a week of Klasse 3: 5 days × 5 lessons, Deutsch 6-7, Mathe 5, Sachunterricht 3-4, Sport 3, Kunst 1-2, Religion 2,
 *  Musik 1-2, Englisch 2 (25 in all); a subject twice on one day only as a double lesson (two lessons in a row) */
function weekPlan(rng) {
  for (let g = 0; g < 2000; g++) {
    const extra = rng.shuffle(['Deutsch', 'Sachunterricht', 'Kunst', 'Musik']).slice(0, 2);
    const cnt = { Deutsch: 6, Mathe: 5, Sachunterricht: 3, Sport: 3, Kunst: 1, Religion: 2, Musik: 1, Englisch: 2 }; extra.forEach((x) => { cnt[x]++; });
    const plan = DAYS.map(() => Array(5).fill(null));
    // double lessons first: Kunst (when 2) and one Sport double, then the rest one by one on days without that subject
    const blocks = []; if (cnt.Kunst === 2) blocks.push(['Kunst', 2]); else blocks.push(['Kunst', 1]); blocks.push(['Sport', 2], ['Sport', 1]);
    for (const [sub, k] of Object.entries(cnt)) if (sub !== 'Kunst' && sub !== 'Sport') for (let i = 0; i < k; i++) blocks.push([sub, 1]);
    let okp = true;
    for (const [sub, len] of blocks) {
      const spots = []; for (let d = 0; d < 5; d++) for (let h = 0; h + len <= 5; h++) { if (plan[d].slice(h, h + len).some((x) => x)) continue; const has = plan[d].some((x) => x === sub); if (has && !(len === 1 && sub === 'Deutsch' && (plan[d][h - 1] === sub || plan[d][h + 1] === sub) && plan[d].filter((x) => x === sub).length === 1)) continue; spots.push([d, h]); }
      if (!spots.length) { okp = false; break; }
      const [d, h] = rng.pick(spots); for (let k = 0; k < len; k++) plan[d][h + k] = sub;
    }
    if (okp && plan.every((d) => d.every(Boolean))) return { plan, cnt };
  }
  return null;
}
const hm = (m) => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')}`, hmT = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
MODES.datenfragen = (lv, rng) => {
  let html = '';
  let firstBus = null;   // the first departure of the page's timetable (levels 2 and 3), named in the adults' tip
  if (lv === 1) {
  const { plan, cnt } = weekPlan(rng);
  html += part('Der Stundenplan der Klasse 3b. Lies ab und beantworte die Fragen.');
  html += table([['', ...DSH], ...[0, 1, 2, 3, 4].map((h) => [`${h + 1}.`, ...plan.map((d) => d[h])])], { colW: [44, 122, 122, 122, 122, 122], rowH: 24, size: 13 });
  const qd = rng.int(1, 3), qh = rng.int(0, 4), sub = plan[qd][qh];
  // how many lessons: a subject whose number changes from week to week; on which day: a subject of one day only
  const cs = rng.pick(['Deutsch', 'Sachunterricht', 'Kunst', 'Musik', 'Religion', 'Englisch', 'Mathe', 'Sport']);
  const oneDay = SUBJ.filter((x) => plan.filter((d) => d.includes(x)).length === 1), dsub = rng.pick(oneDay), dday = plan.findIndex((d) => d.includes(dsub));
  const pd = rng.int(0, 2), od = put(DAYS[dday], rng.shuffle(DAYS.filter((_, i) => i !== dday)), pd);
  const ps = rng.int(0, 2), os = put(sub, rng.shuffle(SUBJ.filter((x) => x !== sub)), ps);
  void cnt;
  html += cardAuto(`${ln([t(`Wie viele Stunden ${cs} hat die Klasse in der Woche?`, 16), '<div style="flex:1"></div>', ans(plan.flat().filter((x) => x === cs).length, { calc: `count:${cs}` })], 8, 'width:100%')}${ln([t(`An welchem Tag hat die Klasse ${dsub}?`, 16), '<div style="flex:1"></div>', pick(od, pd, { gap: 6, calc: `day:${dsub}` })], 8, 'width:100%')}${ln([t(`Was hat die Klasse am ${DAYS[qd]} in der ${qh + 1}. Stunde?`, 16), '<div style="flex:1"></div>', pick(os, ps, { gap: 6, calc: `cell:${qd}:${qh}` })], 8, 'width:100%')}`, 'gap:10px');
  }
  if (lv >= 2) {
    html += part('Der Busfahrplan. Lies ab.');
    const stops = ['Bahnhof', 'Markt', 'Schule'], d0 = 7 * 60 + rng.pick([5, 10, 15]), gap = rng.pick([15, 20]), t1 = rng.int(4, 7), t2 = rng.int(5, 9);
    const deps = [0, 1, 2, 3].map((k) => d0 + k * gap);
    firstBus = deps[0];
    html += table([['Haltestelle', ...deps.map((_, k) => `Bus ${k + 1}`)], ...stops.map((s, i) => [s, ...deps.map((d) => hmT(d + (i === 0 ? 0 : i === 1 ? t1 : t1 + t2)))])], { colW: [140, 120, 120, 120, 120], rowH: 30, size: 14 });
    const arr = d0 + rng.int(1, 2) * gap - rng.int(3, gap - 3), nextB = deps.find((d) => d >= arr);
    const cand = deps.filter((d) => d !== nextB), pn = rng.int(0, 2), on = put(`${hm(nextB)} Uhr`, rng.shuffle(cand).slice(0, 2).map((d) => `${hm(d)} Uhr`), pn);
    html += cardAuto(`${ln([sent(`${rng.pick(KIDS)} ist um ${hm(arr)} Uhr am Bahnhof. Wann fährt der nächste Bus?`, 250), '<div style="flex:1"></div>', pick(on, pn, { gap: 6, calc: `next:${deps.join(',')}:${arr}` })], 8, 'width:100%')}${ln([sent('Wie viele Minuten fährt der Bus vom Bahnhof bis zur Schule?', 420), '<div style="flex:1"></div>', ans(t1 + t2, { calc: `${t1}+${t2}` }), t('min', 16)], 8, 'width:100%')}`, 'gap:10px');
  }
  html += part(lv === 3 ? 'Wie kommen die Kinder zur Schule? Stelle zwei eigene Fragen zum Diagramm oder zum Fahrplan und beantworte sie.' : 'Wie kommen die Kinder zur Schule? Stimmt der Satz? Kreise ein und begründe mit den Zahlen.');
  const way = ['zu Fuß', 'Fahrrad', 'Bus', 'Auto'], v = (() => { for (;;) { const x = way.map(() => rng.int(3, 14)); if (new Set(x).size === 4) return x; } })();
  html += `<div style="display:flex;justify-content:center;width:${W}px">${fig(B.colChart(v, way, { w: 360, h: 150, step: 2 }))}</div>`;
  if (lv <= 2) {
  // one statement that holds and one that does not, in either order
  const nS = 2, sts = [], want = rng.shuffle([true, false]);
  while (sts.length < nS) { const [i, j] = rng.shuffle([0, 1, 2, 3]).slice(0, 2); if (sts.some((s) => (s[0] === i && s[1] === j) || (s[0] === j && s[1] === i)) || (v[i] > v[j]) !== want[sts.length]) continue; sts.push([i, j]); }
  const N = (w) => (w === 'zu Fuß' ? 'zu Fuß' : w === 'Fahrrad' ? 'mit dem Fahrrad' : w === 'Bus' ? 'mit dem Bus' : 'mit dem Auto');
  html += cardAuto(sts.map(([i, j]) => `<div style="display:flex;align-items:center;gap:10px;width:100%">${sent(`Mehr Kinder kommen ${N(way[i])} als ${N(way[j])}.`, 340)}<div style="flex:1"></div>${pick(['stimmt', 'stimmt nicht'], v[i] > v[j] ? 0 : 1, { calc: `gt:${v[i]}:${v[j]}` })}</div>`).join(''), 'gap:8px');
  html += write(1, W, `Die Begründung: Es zählt jeder Satz mit den Zahlen aus dem Diagramm, zum Beispiel „${v[sts[0][0]]} Kinder kommen ${N(way[sts[0][0]])}, ${v[sts[0][1]]} Kinder ${N(way[sts[0][1]])}“.`);
  }
  if (lv === 3) {
    html += write(3, W, 'Die eigenen Fragen: Es zählt jede Frage, deren Antwort im Fahrplan oder im Diagramm steht, mit der richtigen Antwort.');
  }
  const ex = teacher('Fragen an Stundenplan, Fahrplan und Diagramm', 'Tabellen und Diagramme beantworten Fragen: Die Kinder lesen den Stundenplan, den Busfahrplan und ein Säulendiagramm, prüfen Aussagen und begründen ihre Antwort mit den Zahlen.',
    // (2026-12-20) the tip names a time of THIS page's timetable; level 1 has none (it read «7:35» on every level)
    'Fragen Sie nach jeder Antwort: „Wo hast du das gesehen?“' + (firstBus === null ? '' : ` Im Fahrplan steht ${hmT(firstBus)}. Wir schreiben ${hm(firstBus)} Uhr.`));
  return { html, extraPages: ex };
};

/* ================================================================ G3-288 Ziehen aus dem Säckchen */
const tallyLine = (k) => fig(A.tally(k, 22));
MODES.zufall = (lv, rng) => {
  let html = '';
  html += part('Vermute: Welche Farbe ziehst du wahrscheinlich öfter? Kreuze an.');
  const pos = positions(rng, 2, 2);
  const bags = [];
  // one bag with more red, one with more blue (in either order); level 1 clear differences, from level 2 close ones (5 and 4)
  const redFirst = rng.int(0, 1) === 1;
  for (let i = 0; i < 2; i++) { const redMore = (i === 0) === redFirst; let r, b; do { r = rng.int(1, 8); b = rng.int(1, 8); } while (r === b || (r > b) !== redMore || (lv === 1 ? Math.abs(r - b) < 3 : Math.abs(r - b) > 2 || r + b < 7) || r + b > 10 || bags.some((x) => x[0] === r && x[1] === b) || (i === 0 && Math.max(r, b) / (r + b) > 0.72)); bags.push([r, b]); }   // Tom's bag is not too one-sided, so a surprising result can really happen
  html += `<div style="display:flex;gap:12px;width:${W}px">${bags.map(([r, b], i) => { const o = pos[i] ? ['blau', 'rot'] : ['rot', 'blau']; return `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(2)}px;height:140px;display:flex;align-items:center;justify-content:space-around;padding:0 8px">${fig(A.bag({ rot: r, blau: b }, 104, 104))}${pick(o, o.indexOf(r > b ? 'rot' : 'blau'), { vertical: true, gap: 8, calc: `expect:${r},${b}` })}</div>`; }).join('')}</div>`;
  html += part('Tom zieht 20-mal aus dem ersten Säckchen, immer mit Zurücklegen.');
  const [r0, b0] = bags[0], contrary = rng.int(0, 2) === 0;
  let red; for (let k = 0; k < 400; k++) { red = 0; for (let i = 0; i < 20; i++) if (rng.int(1, r0 + b0) <= r0) red++; if (red !== 10 && ((red > 10) === (r0 > b0)) !== contrary) break; }
  if (red === 10) red = r0 > b0 ? 13 : 7;
  const fits = (red > 10) === (r0 > b0);
  html += cardAuto(`${table([['', 'Striche'], [t('rot', 15), tallyLine(red)], [t('blau', 15), tallyLine(20 - red)]], { colW: [80, 300], rowH: 30 })}${ln([t('Wie oft kam Rot?', 16), ans(red, { calc: `strokes:${red}` }), t('Blau?', 16), ans(20 - red, { calc: `20-${red}` }), '<div style="flex:1"></div>', t('Passt das zur Vermutung?', 15), pick(['ja', 'nein'], fits ? 0 : 1, { calc: `fits:${r0},${b0}:${red}` })], 8, 'width:100%')}`);
  note('Zur Vermutung: Was wahrscheinlicher ist, kommt meistens öfter, aber nicht sicher; bei 20 Zügen kann es auch einmal anders ausgehen.');
  if (lv <= 2) {
    html += part('Aus welchem Säckchen ziehst du eher eine rote Kugel? Kreuze an.');
    let A1, B1; do { A1 = [rng.int(1, 6), rng.int(1, 6)]; B1 = [rng.int(1, 6), rng.int(1, 6)]; } while (A1[0] * (B1[0] + B1[1]) === B1[0] * (A1[0] + A1[1]) || A1.join() === B1.join() || A1[0] === B1[0] || Math.abs(A1[0] / (A1[0] + A1[1]) - B1[0] / (B1[0] + B1[1])) < 0.15 || (lv === 1) !== (A1[0] + A1[1] === B1[0] + B1[1]));
    const ra = A1[0] * (B1[0] + B1[1]) > B1[0] * (A1[0] + A1[1]);
    html += card(pick([{ html: fig(A.bag({ rot: A1[0], blau: A1[1] }, 96, 96, 'A')), text: 'Säckchen A' }, { html: fig(A.bag({ rot: B1[0], blau: B1[1] }, 96, 96, 'B')), text: 'Säckchen B' }], ra ? 0 : 1, { kind: 'tick', gap: 60, calc: `bags:${A1.join(',')}:${B1.join(',')}` }), 136, 'justify-content:center');
  }
  {
    const blue = rng.int(0, 1) === 1, adj = blue ? 'blaue' : 'rote', other = blue ? 'rote' : 'blaue';
    html += part(`Was machst du, damit du öfter ${blue ? 'Blau' : 'Rot'} ziehst? Kreuze an.`);
    const ch = [`mehr ${adj} Kugeln hineinlegen`, `mehr ${other} Kugeln hineinlegen`, 'das Säckchen fester schütteln', 'schneller ziehen'], pc = rng.int(0, 2), oc = put(ch[0], rng.shuffle(ch.slice(1)), pc);
    html += cardAuto(pick(oc, pc, { kind: 'tick', vertical: true, gap: 6, calc: `change:${blue ? 'blue' : 'red'}` }));
  }
  if (lv === 3) {
    html += part('Dein Versuch: Lege 6 rote und 2 blaue Kugeln in ein Säckchen. Vermute, dann ziehe 20-mal mit Zurücklegen.');
    html += `<div data-mc-open="1" style="display:flex">${table([['', 'Meine Vermutung', 'Striche', 'Anzahl'], [t('rot', 15), '', '', ''], [t('blau', 15), '', '', '']], { colW: [80, 170, 270, 110], rowH: 38 })}</div>`;
    note('Der eigene Versuch: 20 Striche zusammen; Rot kommt wahrscheinlich öfter (6 von 8 Kugeln sind rot), sicher ist es nicht.');
  }
  const ex = teacher('Ziehen aus dem Säckchen: vermuten, ziehen, vergleichen', 'Vor dem Ziehen vermuten die Kinder: Die Farbe mit mehr Kugeln wird wahrscheinlich öfter gezogen. Nach 20 Zügen mit Zurücklegen vergleichen sie die Strichliste mit der Vermutung. Wer die Kugeln im Säckchen verändert, verändert die Chancen.',
    'Führen Sie den Versuch mit echten Säckchen in Gruppen durch und sammeln Sie die Ergebnisse aller Gruppen: Zusammen nähern sie sich dem Verhältnis der Kugeln an.');
  return { html, extraPages: ex };
};

/* ================================================================ G3-289 Würfelgebäude: Bauplan und Quader */
const enc = (H) => H.map((r) => r.join('')).join('/');
function randBuilding(rng, rows, cols, minC, maxH = 3) {
  for (;;) { const H = Array.from({ length: rows }, () => Array.from({ length: cols }, () => rng.int(0, maxH))); if (C.allVisible(H) && C.cubeCount(H) >= minC && H[rows - 1].some((x) => x) && H.every((r) => r.some((x) => x)) && H[0].map((_, c) => c).every((c) => H.some((r) => r[c] > 0))) return H; }
}
MODES.bauplaene = (lv, rng) => {
  let html = '';
  const dims = lv === 1 ? [2, 3] : [3, 3];
  html += part('Schreibe den Bauplan: Wie viele Würfel stehen auf jedem Feld? Wie viele sind es zusammen?');
  const seen = new Set(), cells = [];
  for (let i = 0; i < 2; i++) {
    let H; do { H = randBuilding(rng, dims[0], dims[1], lv === 1 ? 6 : 9, 3); } while (seen.has(enc(H))); seen.add(enc(H));
    const g = `<div style="display:grid;grid-template-columns:repeat(${H[0].length},40px);gap:0">${H.flat().map((v, j) => `<div data-dk-box style="width:40px;height:40px;box-sizing:border-box;border:1.5px solid #3A3530;display:flex;align-items:center;justify-content:center">${ans(v, { w: 30, h: 30, calc: `plan:${enc(H)}:${j}` })}</div>`).join('')}</div>`;
    cells.push(`<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(2)}px;display:flex;align-items:center;justify-content:space-around;padding:8px">${fig(A.building(H, lv === 1 ? 25 : 22).svg)}<div style="display:flex;flex-direction:column;gap:6px;align-items:center">${t('Bauplan', 14)}${g}${ln([t('zusammen:', 14), ans(C.cubeCount(H), { calc: `count:${enc(H)}` })], 4)}</div></div>`);
  }
  html += `<div style="display:flex;gap:12px;width:${W}px">${cells.join('')}</div>`;
  note('Bauplan: hinten ist oben, vorne ist unten; ein Feld ohne Würfel bekommt eine 0.');
  html += part('Ergänze das Gebäude zu einem Quader. Wie viele Würfel fehlen?');
  const nQ = lv === 1 ? 2 : 3, qq = [];
  for (let i = 0; i < nQ; i++) { let H; do { H = randBuilding(rng, lv === 1 ? 2 : rng.int(2, 3), 3, 4, lv === 1 ? 2 : 3); } while (seen.has(enc(H))); seen.add(enc(H));
    const full = H.length * H[0].length * Math.max(...H.flat());
    qq.push(`<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${half(nQ)}px;height:${lv === 1 ? 166 : 150}px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px">${fig(A.building(H, nQ === 3 ? 17 : 20).svg)}${ln([t('Es fehlen', 14), ans(full - C.cubeCount(H), { calc: `cubmiss:${enc(H)}` })], 4)}</div>`); }
  html += `<div style="display:flex;gap:12px;width:${W}px">${qq.join('')}</div>`;
  if (lv <= 2) {
    html += part('Lies den Bauplan und baue in Gedanken. Welches Gebäude passt? Kreuze an.');
    let H, ws; do { H = randBuilding(rng, 2, 3, 6); ws = []; if (seen.has(enc(H))) continue;
      for (let k = 0; k < 200 && ws.length < 2; k++) { const m = H.map((r) => r.slice()); const rr = rng.int(0, 1), cc = rng.int(0, 2); m[rr][cc] = Math.max(0, Math.min(3, m[rr][cc] + rng.pick([-1, 1]))); if (C.allVisible(m) && enc(m) !== enc(H) && !ws.some((w) => enc(w) === enc(m)) && m[1].some((x) => x) && m.every((r) => r.some((x) => x))) ws.push(m); } } while (ws.length < 2);
    const p = rng.int(0, 2), o = ws.slice(); o.splice(p, 0, H);
    html += card(`${fig(A.planGrid(H, 34))}<div style="flex:1"></div>${pick(o.map((m, j) => ({ html: fig(A.building(m, 20).svg), text: `Bild ${j + 1}` })), p, { kind: 'tick', gap: 14, calc: `building:${enc(H)}` })}`, 150, 'padding:0 12px');
  }
  if (lv === 3) {
    html += part('Verändere: Nimm von jedem Turm mit 3 Würfeln einen weg. Wie viele Würfel sind es jetzt?');
    let H; do { H = randBuilding(rng, 2, 3, 7); } while (!H.flat().includes(3) || seen.has(enc(H)));
    html += card(`${fig(A.building(H, 22).svg)}<div style="flex:1"></div>${t('jetzt:', 15)}${ans(C.cubeCount(H) - H.flat().filter((x) => x === 3).length, { calc: `take3:${enc(H)}` })}`, 120, 'padding:0 12px');
  }
  const ex = teacher('Würfelgebäude: Bauplan schreiben und zum Quader ergänzen', 'Ein Bauplan zeigt das Gebäude von oben: In jedem Feld steht, wie viele Würfel übereinander stehen. Die Kinder schreiben Baupläne, lesen sie, verändern Gebäude und ergänzen sie zum kleinsten Quader, der das Gebäude umschließt.',
    'Bauen Sie jedes Gebäude mit Steckwürfeln nach. Auf den Bildern sind alle Würfel zu sehen; der Quader hat die Grundfläche des Gebäudes und die Höhe des höchsten Turms.');
  return { html, extraPages: ex };
};

module.exports = { MODES, numWord, eur, foldRects, boxNet, badNet };
