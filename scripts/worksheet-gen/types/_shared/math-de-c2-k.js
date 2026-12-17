/**
 * math-de-c2-k.js — the Vorschule and Klasse-1 modes of Batch DE-MATH-C2 (see math-de-c2.js):
 *   K-952 zusammen · K-953 weiterzaehlen · K-954 weg · K-955 zahldetektiv · K-956 fairmessen · K-957 wuerfelstriche ·
 *   K-958 pfeilwege · K-959 muster · G1-960 rechenbild · G1-961 blitzblick · G1-962 geldwechseln
 * Vorschule pages carry no Rechenzeichen (German Vorschule does not teach + − =): the adult reads the picture story,
 * the child counts and circles a numeral (Ziffern bis 10).
 */
'use strict';
const KIT = require('./math-de-c2-kit.js');
const A = require('./math-de-c2-art.js');
const C = require('./math-de-c2-calc.js');

const { K, W, esc, part, t, eq, ln, ans, pick, write, draw, fig, pic, card, positions, numOpts, table, teacher } = KIT;
const MODES = {};

/* ---------------------------------------------------------------- things to count (library colour pictures) */
// sg / pl: the German words; da: where they are; dazu / weg: what the second group does (a short sentence, plural)
const THINGS = [
  { pic: 'animals/duck', sg: 'Ente', pl: 'Enten', da: 'schwimmen im Teich', dazu: 'kommen angeschwommen', weg: 'schwimmen weg' },
  { pic: 'fruits/apple', sg: 'Apfel', pl: 'Äpfel', da: 'liegen im Korb', dazu: 'legt Mama dazu', weg: 'isst die Familie', obj: true },
  { pic: 'toys/ball', sg: 'Ball', pl: 'Bälle', da: 'liegen in der Kiste', dazu: 'bringt Lea dazu', weg: 'rollen weg', obj: true },
  { pic: 'toys/car', sg: 'Auto', pl: 'Autos', da: 'stehen auf dem Parkplatz', dazu: 'fahren dazu', weg: 'fahren weg', toy: true },
  { pic: 'animals/fish', sg: 'Fisch', pl: 'Fische', da: 'schwimmen im Aquarium', dazu: 'setzt Papa dazu', weg: 'fängt die Katze', obj: true },
  { pic: 'insects and bugs/butterfly', sg: 'Schmetterling', pl: 'Schmetterlinge', da: 'sitzen auf der Wiese', dazu: 'fliegen dazu', weg: 'fliegen weg' },
  { pic: 'fruits/strawberry', sg: 'Erdbeere', pl: 'Erdbeeren', da: 'liegen in der Schale', dazu: 'legt Oma dazu', weg: 'isst Ben', obj: true },
  { pic: 'fruits/pear', sg: 'Birne', pl: 'Birnen', da: 'liegen im Korb', dazu: 'legt Opa dazu', weg: 'isst die Klasse', obj: true },
  { pic: 'camping/frog', sg: 'Frosch', pl: 'Frösche', da: 'sitzen am Teich', dazu: 'hüpfen dazu', weg: 'hüpfen weg' },
  { pic: 'insects and bugs/bee', sg: 'Biene', pl: 'Bienen', da: 'sitzen auf den Blumen', dazu: 'fliegen dazu', weg: 'fliegen weg' },
];
/** the verb phrases for one thing ("1 Ente schwimmt im Teich"); phrases whose subject is someone else stay as they are */
const SG = { 'schwimmen im Teich': 'schwimmt im Teich', 'kommen angeschwommen': 'kommt angeschwommen', 'schwimmen weg': 'schwimmt weg', 'liegen im Korb': 'liegt im Korb', 'liegen in der Kiste': 'liegt in der Kiste', 'rollen weg': 'rollt weg', 'stehen auf dem Parkplatz': 'steht auf dem Parkplatz', 'fahren dazu': 'fährt dazu', 'fahren weg': 'fährt weg', 'schwimmen im Aquarium': 'schwimmt im Aquarium', 'sitzen auf der Wiese': 'sitzt auf der Wiese', 'fliegen dazu': 'fliegt dazu', 'fliegen weg': 'fliegt weg', 'liegen in der Schale': 'liegt in der Schale', 'sitzen am Teich': 'sitzt am Teich', 'hüpfen dazu': 'hüpft dazu', 'hüpfen weg': 'hüpft weg', 'sitzen auf den Blumen': 'sitzt auf den Blumen' };
const verb = (th, act, n) => (n === 1 ? SG[th[act]] || th[act] : th[act]);
const word = (th, n) => (n === 1 ? th.sg : th.pl);
/** "3 Äpfel legt Mama dazu." / "1 Ente kommt angeschwommen." — the sentence of the second group */
const second = (th, n, act) => `${n} ${word(th, n)} ${verb(th, act, n)}.`;
/** a row of n copies of a picture */
const picRow = (p, n, size, gap = 4) => `<div style="display:flex;gap:${gap}px;flex-wrap:nowrap">${Array.from({ length: n }, () => pic(p, size)).join('')}</div>`;
/** a picture crossed out (weg): the picture with a red X over it */
const crossed = (p, size) => `<div data-dk-box style="position:relative;width:${size}px;height:${size}px;line-height:0;flex-shrink:0">${K.pic(p, size)}<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" style="position:absolute;left:0;top:0" data-lcs-prim="sk-art" data-mc-cross="1"><line x1="4" y1="4" x2="${size - 4}" y2="${size - 4}" stroke="#C0392B" stroke-width="4" stroke-linecap="round"/><line x1="${size - 4}" y1="4" x2="4" y2="${size - 4}" stroke="#C0392B" stroke-width="4" stroke-linecap="round"/></svg></div>`;
const arrowIn = (w = 40, h = 30) => fig(A.svg(w, h, `<line x1="${w - 4}" y1="${h / 2}" x2="12" y2="${h / 2}" stroke="${A.T.teal}" stroke-width="4" stroke-linecap="round"/><polygon points="3,${h / 2} 15,${h / 2 - 8} 15,${h / 2 + 8}" fill="${A.T.teal}"/>`, 'data-mc-art="arrow-in"'));
const groupBox = (inner, cream = true) => `<div data-dk-box style="box-sizing:border-box;display:flex;align-items:center;gap:4px;padding:6px 8px;border:2px ${cream ? 'solid #E8D9B8' : 'dashed ' + A.T.teal};border-radius:10px;background:${cream ? A.T.cream : '#FFFFFF'}">${inner}</div>`;
/** numeric chips for a count: the right one at pos, distractors from cands */
function countChips(rng, right, cands, pos, calc) {
  const cs = [...new Set(cands)].filter((x) => x >= 1 && x <= 10 && x !== right);
  let o = numOpts(rng, right, cs, 3, pos);
  for (let p = 0; !o && p < 3; p++) o = numOpts(rng, right, cs, 3, p);
  if (!o) throw new Error('math-de-c2: no options for ' + right);
  return pick(o.opts.map(String), o.right, { calc });
}
const takeThings = (rng, n) => rng.shuffle(THINGS.slice()).slice(0, n);
/** the place of the right number among three chips (numbers 1-10, distractors within 2): spread over the page as far as the numbers allow,
 *  so a 10 (always last) or a 1 (always first) does not tip the page towards one place */
function chipPlaces(rng, rights) {
  const can = rights.map((r) => { const lo = [r - 2, r - 1].filter((x) => x >= 1).length, hi = [r + 1, r + 2].filter((x) => x <= 10).length; return [0, 1, 2].filter((p) => lo >= p && hi >= 2 - p); });
  const used = [0, 0, 0], out = [];
  for (const i of rng.shuffle(rights.map((_, i) => i)).sort((a, b) => can[a].length - can[b].length)) { const least = Math.min(...can[i].map((p) => used[p])), c = rng.pick(can[i].filter((p) => used[p] === least)); out[i] = c; used[c]++; }
  return out;
}
/** n results spread over vals: every value about equally often, never more than ceil(n / vals) times on one page */
const spreadVals = (rng, vals, n) => rng.shuffle(Array.from({ length: Math.ceil(n / vals.length) * vals.length }, (_, i) => vals[i % vals.length])).slice(0, n);

/* ================================================================ K-952 Zusammen, wie viele? */
MODES.zusammen = (lv, rng) => {
  const n = 5, size = lv === 1 ? 52 : 48;
  const th = takeThings(rng, n), stories = [];
  // the totals: L1 2-5, L2 6-8, L3 6-10, spread over the page (the same total at most twice)
  const tots = spreadVals(rng, [[], [2, 3, 4, 5], [6, 7, 8], [6, 7, 8, 9, 10]][lv], n), seen = new Set(), pos = chipPlaces(rng, tots);
  let html = part('Wie viele sind es zusammen? Kreise die Zahl ein.');
  for (let i = 0; i < n; i++) {
    const tot = tots[i]; let b, g = 0; do { b = rng.int(Math.max(1, tot - 6), Math.min(lv === 1 ? 3 : 4, tot - 1)); } while (seen.has(tot + '+' + b) && ++g < 30); seen.add(tot + '+' + b); const a = tot - b;
    stories.push(`${i + 1}. ${a} ${word(th[i], a)} ${verb(th[i], 'da', a)}. ${second(th[i], b, 'dazu')} Wie viele sind es zusammen?`);
    const right = countChips(rng, tot, [a, b, tot - 2, tot - 1, tot + 1, tot + 2], pos[i], `${a}+${b}`);
    const dots = lv === 3 ? `<div style="display:flex;align-items:center;gap:8px">${t('Male Punkte:', 15)}${draw(150, 40, '', '')}</div>` : '';
    html += card(`<div style="display:flex;flex-direction:column;gap:8px">${ln([groupBox(picRow(th[i].pic, a, size)), arrowIn(), groupBox(picRow(th[i].pic, b, size), false)], 6)}<div style="display:flex;align-items:center;gap:18px">${right}${dots}</div></div>`, lv === 3 ? 128 : 122, 'padding:8px 14px');
  }
  if (lv === 3) KIT.page().open.splice(0, KIT.page().open.length, 'Die Punkte: so viele Punkte, wie es zusammen sind (die Kinder dürfen sie in zwei Farben malen, eine Farbe je Gruppe).');
  const ex = teacher('Zusammen, wie viele?', 'Zwei Mengen werden zusammengefügt: Die Kinder zählen alle (erst die Gruppe im Kasten, dann die, die dazukommen) und kreisen die Anzahl ein. Rechenzeichen kommen nicht vor.',
    'Lesen Sie jede Bildgeschichte vor: ' + stories.join(' ') + ' Fragen Sie: „Wie hast du gezählt?“ Wer bei der ersten Gruppe weiterzählt, statt von vorn zu beginnen, darf das zeigen.');
  return { html, extraPages: ex };
};

/* ================================================================ K-953 Weiterzählen ab der Kiste */
MODES.weiterzaehlen = (lv, rng) => {
  const n = 6, [lo, hi, l2] = [[0, 0, 0], [3, 5, 2], [4, 7, 3], [4, 7, 4]][lv];
  const stories = [];
  // only things that go into a crate (fruit, balls, toy cars): never animals
  const pool = THINGS.filter((x) => x.obj || x.toy).filter((x) => x.sg !== 'Fisch');
  const th = Array.from({ length: n }, (_, i) => rng.shuffle(pool.slice())[0]);
  let html = part('In der Kiste ist schon etwas drin. Zähle weiter und kreise ein, wie viele es sind.');
  // every (crate, loose) pair at most once on a page: L1 3-5 + 1-2, L2 4-7 + 2-3, L3 4-7 + 2-4 (never over 10); the same total at most twice
  const PAIRS = []; for (let a = lo; a <= hi; a++) for (let b = lv === 1 ? 1 : 2; b <= l2; b++) if (a + b <= 10) PAIRS.push([a, b]);
  const pairs = []; for (const p of rng.shuffle(PAIRS)) if (pairs.length < n && pairs.filter(([a, b]) => a + b === p[0] + p[1]).length < 2) pairs.push(p);
  const pos = chipPlaces(rng, pairs.map(([a, b]) => a + b));
  if (pairs.length < n) throw new Error('math-de-c2: too few crate pairs');
  for (let i = 0; i < n; i++) {
    const [a, b] = pairs[i];
    stories.push(`${i + 1}. In der Kiste sind ${a} ${word(th[i], a)}. Daneben ${b === 1 ? 'ist' : 'sind'} noch ${b} ${word(th[i], b)}.`);
    const chips = countChips(rng, a + b, [a, a + b - 2, a + b - 1, a + b + 1, a + b + 2], pos[i], `${a}+${b}`);
    html += card(`${fig(A.crate(a, 100, 84))}${picRow(th[i].pic, b, 52)}<div style="flex:1"></div>${chips}`, 104, 'padding:0 14px');
  }
  const ex = teacher('Weiterzählen ab der Kiste', 'Weiterzählen statt alles neu zu zählen: Die Zahl auf der Kiste sagt, wie viele drin sind (Ziffer und Würfelbild). Die Kinder sprechen die Zahl der Kiste und zählen die losen Dinge weiter.',
    'In der Kiste ist dasselbe wie daneben. Lesen Sie vor: ' + stories.join(' ') + ' Vormachen: „In der Kiste sind 5 … 6, 7.“ Wer die Kiste aufmachen und alles zählen will, darf es mit echten Dingen nachprüfen.');
  return { html, extraPages: ex };
};

/* ================================================================ K-954 Weg ist weg */
MODES.weg = (lv, rng) => {
  const n = 5, size = lv === 1 ? 52 : 48;
  const th = takeThings(rng, n), stories = [];
  // L1: 3-5 take away 1-3 (results 1-4); L2: 6-8 take away 2-4; L3: 7-10 take away 2-5 — results spread, at most twice the same
  const [lo, hi, k1, k2] = [[], [3, 5, 1, 3], [6, 8, 2, 4], [7, 10, 2, 5]][lv];
  const res = spreadVals(rng, [[], [1, 2, 3, 4], [2, 3, 4, 5, 6], [2, 3, 4, 5, 6, 7, 8]][lv], n), seen = new Set(), pos = chipPlaces(rng, res);
  let html = part(lv === 3 ? 'Streiche so viele durch, wie die Punkte zeigen. Kreise ein, wie viele noch da sind.' : 'Was durchgestrichen ist, ist weg. Wie viele sind noch da? Kreise die Zahl ein.');
  for (let i = 0; i < n; i++) {
    const r = res[i]; let k, g = 0; do { k = rng.int(Math.max(k1, lo - r), Math.min(k2, hi - r)); } while (seen.has(r + '-' + k) && ++g < 30); seen.add(r + '-' + k); const a = r + k;
    const gone = new Set(rng.shuffle(Array.from({ length: a }, (_, j) => j)).slice(0, k));
    stories.push(`${i + 1}. ${a} ${word(th[i], a)} ${verb(th[i], 'da', a)}. ${second(th[i], k, 'weg')} Wie viele sind noch da?`);
    const chips = countChips(rng, a - k, [a, k, a - k - 2, a - k - 1, a - k + 1, a - k + 2], pos[i], `${a}-${k}`);
    const pics = lv === 3 ? picRow(th[i].pic, a, size) : `<div style="display:flex;gap:4px">${Array.from({ length: a }, (_, j) => (gone.has(j) ? crossed(th[i].pic, size) : pic(th[i].pic, size))).join('')}</div>`;
    const dots = lv === 3 ? `<div data-dk-box style="display:flex;align-items:center;gap:5px;padding:4px 8px;border:2px solid #C0392B;border-radius:8px">${t('weg', 15)}${fig(A.svg(k * 16, 16, Array.from({ length: k }, (_, j) => `<circle cx="${8 + j * 16}" cy="8" r="6" fill="#C0392B"/>`).join(''), `data-mc-art="weg-dots" data-mc-n="${k}"`))}</div>` : '';
    html += card(`<div style="display:flex;flex-direction:column;gap:8px">${pics}<div style="display:flex;align-items:center;gap:18px">${chips}${dots}</div></div>`, 122, 'padding:8px 14px');
  }
  if (lv === 3) KIT.note('Durchstreichen: genau so viele Bilder, wie Punkte auf der Karte „weg“ sind; welche, ist egal.');
  const ex = teacher('Weg ist weg', 'Wegnehmen: Ein Teil der Menge geht weg (durchgestrichen); die Kinder zählen, wie viele noch da sind, und kreisen die Anzahl ein. Rechenzeichen kommen nicht vor.',
    'Lesen Sie jede Bildgeschichte vor: ' + stories.join(' ') + ' Spielen Sie eine Geschichte mit echten Dingen nach: hinlegen, wegnehmen, zählen, was bleibt.');
  return { html, extraPages: ex };
};

/* ================================================================ K-955 Zahlen-Detektive */
const NUMTHINGS = [['clock', 'eine Uhr', 'Sie zeigt, wie spät es ist.'], ['calendar', 'ein Kalenderblatt', 'Es zeigt den Tag im Monat.'], ['house', 'eine Hausnummer', 'Sie zeigt, wo jemand wohnt.'], ['bus', 'ein Bus mit seiner Nummer', 'Sie zeigt, welche Linie es ist.'], ['phone', 'ein Telefon', 'Mit den Ziffern wählt man eine Nummer.'], ['price', 'ein Preisschild', 'Es zeigt, wie viel etwas kostet.']];
const NONUM = [['fruits/apple', 'Apfel'], ['toys/ball', 'Ball'], ['animals/cat', 'Katze'], ['easter/flower', 'Blume'], ['animals/duck', 'Ente'], ['fruits/banana', 'Banane']];
MODES.zahldetektiv = (lv, rng) => {
  const nCards = lv === 1 ? 6 : 8, nNum = nCards / 2;
  const num = rng.shuffle(NUMTHINGS.slice()).slice(0, nNum), non = rng.shuffle(NONUM.slice()).slice(0, nCards - nNum);
  let order; for (let k = 0; k < 200; k++) { order = rng.shuffle([...num.map((x) => ({ n: x })), ...non.map((x) => ({ p: x }))]); if (!K.patterned(order.map((o) => !!o.n))) break; }
  const vals = {}; for (const [k] of num) vals[k] = k === 'clock' || k === 'phone' ? undefined : rng.int(2, k === 'calendar' ? 9 : 9);
  const size = lv === 1 ? 92 : 84, cw = Math.floor((W - (nCards / 2 - 1) * 10) / (nCards / 2));
  const cards = order.map((o) => { const inner = o.n ? fig(A.numberThing(o.n[0], vals[o.n[0]], size - 8)) : pic(o.p[0], size - 8); return `<div class="l2-card" data-dk-box style="width:${cw}px;height:${size + 52}px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6px 0 8px">${inner}${K.opt('', !!o.n, '', 26).replace('data-c3-opt=""', `data-c3-opt="${esc(o.n ? o.n[1] : o.p[1])}"`)}</div>`; });
  const flags = order.map((o) => (o.n ? '1' : '0')).join('');
  KIT.page().keys.push(['1a', 'angekreuzt: ' + order.filter((o) => o.n).map((o) => o.n[1]).join(', ')]);
  let html = part('Wo siehst du Zahlen? Kreuze an.');
  html += `<div data-c3-item="1a" data-c3-multi="1" data-c3-key="${flags}" style="display:flex;flex-wrap:wrap;gap:10px;width:${W}px">${cards.join('')}</div>`;
  // part 2: new things with a small number (not the ones above), each a different number
  const p2 = rng.shuffle(['calendar', 'house', 'bus', 'price']).slice(0, lv === 3 ? 2 : 3).map((k) => [k]);
  const v2 = rng.shuffle([2, 3, 4, 5, 6, 7, 8, 9]); p2.forEach(([k], i) => { vals[k + '2'] = v2[i]; });
  if (p2.length) {
    html += part('Welche Zahl siehst du? Kreise sie ein.');
    const pos = positions(rng, p2.length, 3);
    for (let i = 0; i < p2.length; i++) {
      const v = vals[p2[i][0] + '2'];
      const o = numOpts(rng, v, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((x) => x !== v), 3, pos[i]) || numOpts(rng, v, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((x) => x !== v), 3, 1);
      html += card(`${fig(A.numberThing(p2[i][0], v, 84))}<div style="flex:1"></div>${pick(o.opts.map(String), o.right, { calc: String(v) })}`, lv === 3 ? 96 : 98);
    }
  }
  if (lv === 3) html += part('Male etwas von zu Hause, auf dem eine Zahl steht.') + `<div style="display:flex">${draw(W, 112, '', 'Das eigene Bild: jedes Ding mit einer Zahl zählt (Uhr, Fernbedienung, Hausnummer, Buch …). Das Kind erzählt, wozu die Zahl da ist.')}</div>`;
  const ex = teacher('Zahlen-Detektive', 'Zahlen begegnen uns überall: auf der Uhr, dem Kalender, an Häusern, Bussen, Telefonen und Preisschildern. Die Kinder finden sie, lesen kleine Zahlen und sagen, wozu die Zahl da ist.',
    'Fragen Sie bei jedem Bild mit Zahl: Wozu ist die Zahl da? ' + num.map(([, n, why]) => `${n[0].toUpperCase() + n.slice(1)}: ${why}`).join(' ') + ' Gehen Sie danach auf Zahlen-Suche im Gruppenraum.');
  return { html, extraPages: ex };
};

/* ================================================================ K-956 Richtig gemessen? */
MODES.fairmessen = (lv, rng) => {
  let html = part('Wo wurde richtig gemessen? Kreuze an.');
  const items = lv === 3 ? 1 : 2, pos = positions(rng, items * 1 + 1, 3);
  const BAD = ['gap', 'overlap', 'shift'];
  const cols = [];
  for (let i = 0; i < items; i++) {
    const n = rng.int(3, 4), bad = rng.shuffle(BAD.slice()).slice(0, 2), lay = bad.slice(); lay.splice(pos[i], 0, 'fair');
    const opts = lay.map((l) => ({ html: fig(A.measureStick(n, l, { block: 34, h: 62 })), text: { fair: 'richtig gemessen', gap: 'mit Lücken', overlap: 'Klötze übereinander', shift: 'nicht am Anfang' }[l] }));
    cols.push(`<div class="l2-card" data-dk-box style="width:${items === 2 ? Math.floor((W - 12) / 2) : W}px;box-sizing:border-box;padding:8px 10px">${pick(opts, lay.indexOf('fair'), { kind: 'tick', vertical: true, optRow: true, gap: 6, calc: `fair:${lay.join(',')}` })}</div>`);
  }
  html += `<div style="display:flex;gap:12px;width:${W}px">${cols.join('')}</div>`;
  html += part('Wie viele Klötze lang ist der Stab? Kreise die Zahl ein.');
  // the stick lengths differ over the page (the same length at most twice)
  const nc = lv === 3 ? 2 : 4, lens = spreadVals(rng, lv === 1 ? [2, 3, 4, 5] : [4, 5, 6, 7], nc), pc = chipPlaces(rng, lens);
  for (let i = 0; i < nc; i++) {
    const n = lens[i];
    const o = numOpts(rng, n, [n - 2, n - 1, n + 1, n + 2].filter((x) => x >= 1), 3, pc[i]) || numOpts(rng, n, [n - 1, n + 1, n + 2], 3, 1);
    html += card(`${fig(A.measureStick(n, 'fair', { block: lv === 1 ? 44 : 38, h: 62 }))}<div style="flex:1"></div>${pick(o.opts.map(String), o.right, { calc: String(n) })}`, 80);
  }
  if (lv === 3) {
    html += part('Schätze zuerst. Miss dann mit Händen oder Füßen.');
    const row = (p, what) => [`<div style="display:flex;align-items:center;gap:8px;padding-left:8px">${pic(p, 44)}${t(what)}</div>`, '', ''];
    html += `<div data-mc-open="1">${table([['', 'geschätzt', 'gemessen'], row('body parts/hand', 'Tisch'), row('body parts/foot', 'Teppich'), row('body parts/hand', 'Tür')], { colW: [300, 170, 170], rowH: 48 })}</div>`;
    KIT.note('Die Messtabelle: Schätzung und Messung sind die eigenen Zahlen des Kindes; jede Zahl, die es nach fairem Messen (ohne Lücken, Hand an Hand) gezählt hat, zählt. Es gibt keine falsche Schätzung.');
  }
  const ex = teacher('Richtig gemessen? Fair messen', 'Fair messen heißt: am Anfang anfangen, keine Lücken lassen, nichts übereinanderlegen. Dann zählt man, wie viele Klötze (oder Hände) es sind.',
    'Legen Sie mit den Kindern echte Klötze an einen Stab: einmal mit Lücken, einmal übereinander, einmal versetzt. Was kommt jedes Mal heraus? Malen Sie gemeinsam die Messregeln der Gruppe auf ein Plakat.');
  return { html, extraPages: ex };
};

/* ================================================================ K-957 Würfeln und Striche machen */
MODES.wuerfelstriche = (lv, rng) => {
  const colour = lv === 1, faces = colour ? ['rot', 'blau', 'gelb'] : [1, 2, 3, 4, 5, 6];
  const face = (f, s = 36) => fig(colour ? A.colourFace(f, s) : A.die(f, s));
  const counts = {}; let total = 0;
  // every face came at least once (a count never asks for 0); not all alike
  for (let k = 0; k < 50; k++) { for (const f of faces) counts[f] = rng.int(2, colour ? 7 : 6); if (new Set(Object.values(counts)).size >= 3) break; }
  let html = part(colour ? 'Lena hat mit dem Farbwürfel gewürfelt und Striche gemacht. Wie oft kam die Farbe? Kreise ein.' : 'Lena hat gewürfelt und Striche gemacht. Wie oft kam die Zahl? Kreise ein.');
  const rows = faces.map((f) => [face(f, 30), fig(A.tally(counts[f], 26))]);
  html += `<div style="display:flex;gap:16px;width:${W}px;align-items:flex-start"><div>${table([['', 'Striche'], ...rows], { colW: [60, 200], rowH: colour ? 46 : 38 })}</div><div style="display:flex;flex-direction:column;gap:10px;flex:1">`;
  const ask = rng.shuffle(faces.slice()).slice(0, 3), pos = positions(rng, ask.length + 1, 3);
  for (let i = 0; i < ask.length; i++) {
    const v = counts[ask[i]];
    const cv = [1, 2, 3, 4, 5, 6, 7, 8].filter((x) => x !== v);
    const o = numOpts(rng, v, cv, 3, pos[i]) || numOpts(rng, v, cv, 3, v <= 1 ? 0 : 1);
    html += `<div class="l2-card" data-dk-box style="box-sizing:border-box;height:64px;display:flex;align-items:center;gap:14px;padding:0 12px">${face(ask[i], 40)}${pick(o.opts.map(String), o.right, { calc: String(v) })}</div>`;
  }
  html += '</div></div>';
  if (colour) {
    // which colour came most often (the three counts differ, so one colour is right)
    const top = faces.slice().sort((x, y) => counts[y] - counts[x])[0], o = rng.shuffle(faces.filter((f) => f !== top)), pm = rng.int(0, 2);
    o.splice(pm, 0, top);
    html += part('Welche Farbe kam bei Lena am häufigsten? Kreuze an.');
    html += card(pick(o.map((f) => ({ html: face(f, 44), text: f })), pm, { kind: 'tick', gap: 40, calc: `most:${faces.map((f) => counts[f]).join(',')}` }), 96);
  }
  const throws = colour ? 10 : 20;
  const own = (lab) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${lv === 3 ? Math.floor((W - 12) / 2) : W}px;padding:8px 10px;display:flex;flex-direction:column;gap:6px">${lab ? t(lab, 15) : ''}${table([['', 'Striche'], ...faces.map((f) => [face(f, 28), ''])], { colW: [56, lv === 3 ? 230 : 300], rowH: colour ? 40 : 34 })}</div>`;
  html += part(`Jetzt würfelst du ${throws}-mal. Mach für jeden Wurf einen Strich. Male die ${colour ? 'Farbe' : 'Zahl'} an, die am häufigsten kam.`);
  html += `<div data-mc-open="1" style="display:flex;gap:12px;width:${W}px">${lv === 3 ? own('1. Runde') + own('2. Runde') : own('')}</div>`;
  KIT.note(`Die eigenen Striche: jede Strichliste mit ${throws} Strichen zählt; welche ${colour ? 'Farbe' : 'Zahl'} am häufigsten kommt, ist Zufall.`);
  const ex = teacher('Würfeln und Striche machen', 'Mit einer Strichliste halten die Kinder fest, was beim Würfeln herauskommt, und lesen ab, was am häufigsten kam. Jede Seite des Würfels kommt auf Dauer gleich oft; bei wenigen Würfen ist das Ergebnis jedes Mal anders.',
    `Zeigen Sie den Fünferbund (vier Striche, der fünfte quer). ${lv === 3 ? 'Vergleichen Sie die zwei Runden: Kam dieselbe Zahl am häufigsten? Meist nicht. ' : ''}Sammeln Sie die Listen der Gruppe: Zusammen gezählt werden die Zahlen ähnlich häufig.`);
  return { html, extraPages: ex };
};

/* ================================================================ K-958 Pfeilwege für die Biene */
const DIRS = ['r', 'l', 'o', 'u'];
const ARROW = { r: 'r', l: 'l', o: 'u', u: 'd' };
function arrowRow(seq, s = 34) { return `<div style="display:flex;gap:3px">${seq.map((d) => fig(A.arrowCard(ARROW[d], s))).join('')}</div>`; }
function loopRow(groups, s = 34) { return `<div style="display:flex;gap:5px">${groups.map(([d, k]) => fig(A.arrowCard(ARROW[d], s, k))).join('')}</div>`; }
const inGrid = (cells, cols, rows) => cells.every(([c, r]) => c >= 0 && r >= 0 && c < cols && r < rows);
MODES.pfeilwege = (lv, rng) => {
  const cols = 5, rows = 4, cs = 44, bee = 'insects and bugs/bee', flower = 'easter/flower';
  const n = lv === 1 ? 3 : 2, pos = positions(rng, n + (lv === 3 ? 1 : 0), 3);
  let html = part('Welcher Pfeilweg bringt die Biene zur Blume? Kreuze an.');
  const src = (p) => K.src(p);
  for (let i = 0; i < n; i++) {
    // the right way: L1 3-4 arrows, L2 5, L3 6-7; two or three runs (not always one block per direction)
    const [l1, l2] = [[], [3, 4], [5, 5], [6, 7]][lv];
    let start, end, seq;
    for (;;) {
      const len = rng.int(l1, l2), dx = rng.int(-4, 4), dy = len - Math.abs(dx); if (dy < 0 || dy > 3) continue;
      const sy = dy ? (rng.int(0, 1) ? 1 : -1) : 0, vy = sy * dy;
      start = [rng.int(0, cols - 1), rng.int(0, rows - 1)]; end = [start[0] + dx, start[1] + vy];
      if (!inGrid([end], cols, rows)) continue;
      const h = dx > 0 ? 'r' : 'l', v = vy > 0 ? 'u' : 'o', ah = Math.abs(dx);
      let runs = []; if (ah) runs.push([h, ah]); if (dy) runs.push([v, dy]); if (rng.int(0, 1)) runs.reverse();
      // a third run: split the first run's direction into two parts around the other one
      if (runs.length === 2 && runs[0][1] >= 2 && rng.int(0, 2)) { const c = rng.int(1, runs[0][1] - 1); runs = [[runs[0][0], runs[0][1] - c], runs[1], [runs[0][0], c]]; }
      seq = runs.flatMap(([d, k]) => Array(k).fill(d));
      if (inGrid(C.walk(start, runs), cols, rows)) break;
    }
    // two wrong rows of the same length: in each, one arrow is turned; each stays on the grid and ends off the flower
    const wrongs = [];
    for (let k = 0; k < 400 && wrongs.length < 2; k++) {
      const w = seq.slice(), j = rng.int(0, w.length - 1), OPP = { r: 'l', l: 'r', o: 'u', u: 'o' };
      // never back and forth (that would give the wrong row away): the new arrow is not the opposite of a neighbour
      w[j] = rng.pick(DIRS.filter((d) => d !== w[j] && d !== OPP[w[j - 1]] && d !== OPP[w[j + 1]]).concat(['x'])); if (w[j] === 'x') continue;
      const cells = C.walk(start, w.map((d) => [d, 1]));
      const e = cells[cells.length - 1];
      if (!inGrid(cells, cols, rows) || (e[0] === end[0] && e[1] === end[1]) || wrongs.some((x) => x.join('') === w.join(''))) continue;
      wrongs.push(w);
    }
    if (wrongs.length < 2) { i--; continue; } // a way with too few wrong rows: draw another way
    const opts = wrongs.slice(); opts.splice(pos[i], 0, seq);
    const g = A.plan(cols, rows, cs, { cells: { [start.join(',')]: { src: src(bee), pic: bee }, [end.join(',')]: { src: src(flower), pic: flower } } });
    html += card(`${fig(g)}<div style="flex:1;display:flex;justify-content:flex-start">${pick(opts.map((o) => ({ html: arrowRow(o, o.length > 5 ? 28 : 32), text: o.map((d) => ({ r: '→', l: '←', o: '↑', u: '↓' })[d]).join(' ') })), pos[i], { kind: 'tick', vertical: true, optRow: true, gap: 14, calc: `walk:${start.join(',')}:${opts.map((o) => o.join('')).join('|')}:${end.join(',')}` })}</div>`, rows * cs + 22, 'padding:8px 14px');
  }
  if (lv >= 2) {
    // a grid to lay one's own way
    let start, end; do { start = [rng.int(0, cols - 1), rng.int(0, rows - 1)]; end = [rng.int(0, cols - 1), rng.int(0, rows - 1)]; } while (Math.abs(start[0] - end[0]) + Math.abs(start[1] - end[1]) < 4);
    const short = Math.abs(start[0] - end[0]) + Math.abs(start[1] - end[1]);
    html += part(lv === 3 ? 'Wie oft geht die Biene in jede Richtung? Kreuze die passenden Karten an.' : 'Male deinen eigenen Pfeilweg zur Blume in die Kästchen.');
    if (lv === 2) {
      const g = A.plan(cols, rows, cs, { cells: { [start.join(',')]: { src: src(bee), pic: bee }, [end.join(',')]: { src: src(flower), pic: flower } } });
      html += card(`${fig(g)}<div data-mc-open="1" style="display:flex;flex-wrap:wrap;gap:6px;width:300px">${Array.from({ length: 8 }, () => `<div class="mc-ans" data-dk-box style="width:44px;height:44px"></div>`).join('')}</div>`, rows * cs + 22, 'padding:8px 14px');
      KIT.note(`Der eigene Pfeilweg: jeder Weg, der die Biene auf der Blume ankommen lässt, zählt; der kürzeste hat ${short} Pfeile.`);
    } else {
      // a long row and three loop rows; the right loop row has the same counts
      const d1 = rng.pick(['r', 'l']), d2 = rng.pick(['o', 'u']), k1 = rng.int(2, 4), k2 = rng.int(2, 3);
      const long = Array(k1).fill(d1).concat(Array(k2).fill(d2));
      const right = [[d1, k1], [d2, k2]];
      const w1 = [[d1, k1 + 1], [d2, k2]], w2 = [[d1, k1], [d2 === 'o' ? 'u' : 'o', k2]];
      const opts = [w1, w2]; opts.splice(pos[n], 0, right);
      html += card(`<div style="display:flex;flex-direction:column;gap:8px">${t('Dieser Weg:', 15)}${arrowRow(long, 32)}</div><div style="flex:1"></div>${pick(opts.map((o) => ({ html: loopRow(o, 34), text: o.map(([d, k]) => `${k}-mal ${({ r: '→', l: '←', o: '↑', u: '↓' })[d]}`).join(', ') })), pos[n], { kind: 'tick', gap: 14, calc: `loop:${long.join('')}:${opts.map((o) => o.map(([d, k]) => d + k).join('')).join('|')}` })}`, 150, 'padding:8px 14px');
    }
  }
  const ex = teacher('Pfeilwege für die Biene', 'Programmieren ohne Computer: Jede Pfeilkarte ist ein Schritt der Biene um ein Feld. Die Kinder verfolgen einen Pfeilweg Feld für Feld und legen eigene Wege.' + (lv === 3 ? ' Eine Karte mit einer Zahl unter dem Pfeil heißt: so oft in diese Richtung gehen (eine Schleife).' : ''),
    'Spielen Sie es vorher auf dem Boden: ein Kind ist die Biene, eines legt die Pfeilkarten. Die Pfeile gelten so, wie das Blatt liegt (oben ist oben).');
  return { html, extraPages: ex };
};

/* ================================================================ K-959 Muster-Detektive */
const PKIND = { fence: 'der Zaun', tiles: 'die Fliesen', jumper: 'der Pullover', beads: 'die Kette' };
const PIECE = {
  fence: { a: 'hohe dunkle Latte', b: 'kurze helle Latte', c: 'mittlere dunkle Latte' }, tiles: { a: 'rote Fliese', b: 'blaue Fliese mit Punkt', c: 'gelbe Fliese mit Kreuz' },
  jumper: { a: 'rotes Feld', b: 'blaues Feld mit Punkt', c: 'gelbes Feld mit Kreuz' }, beads: { a: 'große rote Kugel', b: 'kleine blaue Kugel', c: 'gelber Würfel' },
};
MODES.muster = (lv, rng) => {
  // pattern kinds mixed per level; the gap falls on different places of the unit (the length varies)
  const n = lv === 3 ? 5 : 6, units = { 1: [['a', 'b'], ['a', 'a', 'b'], ['a', 'b', 'b']], 2: [['a', 'a', 'b'], ['a', 'b', 'b'], ['a', 'b', 'c'], ['a', 'a', 'b', 'b']], 3: [['a', 'b', 'c'], ['a', 'a', 'b', 'b'], ['a', 'b', 'b', 'c'], ['a', 'b', 'c', 'b']] }[lv];
  const kinds = ['fence', 'tiles', 'jumper', 'beads'];
  const pos = positions(rng, n, 3), kindOf = spreadVals(rng, kinds, n), seenSeq = new Set();
  let html = part('Wie geht das Muster weiter? Kreuze an, was in das leere Feld kommt.');
  const descr = [];
  for (let i = 0; i < n; i++) {
    // every row once on a page (kind and sequence); two full units at least before the gap, never more than 9 parts
    const kind = kindOf[i]; let u, len, seq;
    for (let g = 0; g < 60; g++) {
      const u0 = rng.pick(units), perm = rng.shuffle(['a', 'b', 'c']); u = u0.map((x) => perm['abc'.indexOf(x)]);
      len = rng.int(2 * u.length + 1, Math.max(2 * u.length + 1, 9)); seq = Array.from({ length: len }, (_, j) => u[j % u.length]);
      if (!seenSeq.has(kind + seq.join(''))) break;
    }
    seenSeq.add(kind + seq.join(''));
    const nextTok = seq[len - 1];
    const others = ['a', 'b', 'c'].filter((x) => x !== nextTok);
    const opts = others.slice(); opts.splice(pos[i], 0, nextTok);
    descr.push(`${i + 1}. ${PKIND[kind]}`);
    html += card(`${fig(A.patternStrip(kind, seq, len - 1, 42))}<div style="flex:1"></div>${pick(opts.map((tk) => ({ html: fig(A.patternOption(kind, tk, 42)), text: PIECE[kind][tk] })), pos[i], { kind: 'tick', gap: 12, calc: `pattern:${seq.slice(0, len - 1).join('')}:${opts.join('')}` })}`, kind === 'fence' ? (lv === 3 ? 104 : 112) : (lv === 3 ? 90 : 96), 'padding:4px 14px');
  }
  if (lv === 3) {
    html += part('Male die nächsten zwei Teile.');
    const u = rng.shuffle(['a', 'b', 'c']), seq = Array.from({ length: 8 }, (_, j) => u[j % 3]);
    html += card(`<div data-mc-open="1" style="display:flex">${fig(A.patternStrip('beads', seq, 6, 46))}</div>`, 74);
    KIT.note(`Die zwei gemalten Teile: in der Reihenfolge des Musters (Form und Farbe), also ${PIECE.beads[seq[6]]}, dann ${PIECE.beads[seq[7]]}.`);
  }
  const ex = teacher('Muster-Detektive: Zaun, Fliesen und Pullover', 'Muster gibt es überall: am Zaun, an den Fliesen, am Pullover, an einer Kette. Die Kinder finden heraus, was sich wiederholt, und setzen das Muster fort.',
    'Die Teile unterscheiden sich in Form oder Zeichen, nicht nur in der Farbe; farbig drucken hilft trotzdem. Lassen Sie die Kinder das Muster laut sprechen („rot, rot, blau …“). Gehen Sie danach auf Muster-Suche im Gruppenraum und draußen; malen Sie die gefundenen Muster ab und setzen Sie sie fort.');
  return { html, extraPages: ex };
};

/* ================================================================ G1-960 Rechenbilder und Rechengeschichten */
MODES.rechenbild = (lv, rng) => {
  let html = '';
  if (lv === 1) {
    html += part('Welche Aufgabe passt zum Bild? Kreuze an und rechne.');
    const n = 5, pos = positions(rng, n, 3), th = takeThings(rng, n);
    for (let i = 0; i < n; i++) {
      const plus = i % 2 === 0 ? rng.int(0, 1) === 1 : rng.int(0, 1) === 0;
      let a, b; do { a = rng.int(plus ? 3 : 4, plus ? 7 : 9); b = rng.int(2, plus ? 4 : a - 1); } while ((plus ? a + b : a - b) > 10 || b >= a || a - b === b || (plus && b + 1 >= a));
      const res = plus ? a + b : a - b;
      const right = `${a} ${plus ? '+' : '−'} ${b}`;
      // never the Tauschaufgabe (it is right too) and never a minus that goes below zero
      // (and never „a − Rest“: 7 − 4 beside a picture of 7 with 3 crossed out can be read backwards)
      const wb = [b + 1, b - 1, b + 2, b - 2].find((x) => x >= 1 && x < a && x !== b && x !== a - b);
      const w = plus ? [`${a} − ${b}`, `${a} + ${b + 1}`] : [`${a} + ${b}`, `${a} − ${wb}`];
      const opts = w.slice(); opts.splice(pos[i], 0, right);
      const pics = plus ? ln([groupBox(picRow(th[i].pic, a, 46)), arrowIn(36), groupBox(picRow(th[i].pic, b, 46), false)], 6) : `<div style="display:flex;gap:4px">${(() => { const gone = new Set(rng.shuffle(Array.from({ length: a }, (_, j) => j)).slice(0, b)); return Array.from({ length: a }, (_, j) => (gone.has(j) ? crossed(th[i].pic, 48) : pic(th[i].pic, 48))).join(''); })()}</div>`;
      html += card(`<div style="display:flex;flex-direction:column;gap:8px">${pics}<div style="display:flex;align-items:center;gap:16px">${pick(opts, pos[i], { kind: 'tick', gap: 14, calc: `${a}${plus ? '+' : '-'}${b}|op` })}${t('=')}${ans(res, { calc: `${a}${plus ? '+' : '-'}${b}` })}</div></div>`, 126, 'padding:8px 14px');
    }
    const ex = teacher('Rechenbilder und Rechengeschichten', 'Ein Rechenbild erzählt eine Rechengeschichte: Kommen Dinge dazu, rechnet man plus; ist etwas durchgestrichen (weg), rechnet man minus. Die Kinder wählen die Aufgabe zum Bild und rechnen.',
      'Bei Bildern mit „dazu“ ist auch die Tauschaufgabe richtig (sie steht nicht zur Wahl). Lassen Sie zu jedem Bild die Geschichte erzählen, bevor gerechnet wird.');
    return { html, extraPages: ex };
  }
  if (lv === 2) {
    html += part('Was kann man fragen? Kreuze an. Rechne und schreibe die Antwort.');
    const n = 3, th = takeThings(rng, n).filter(Boolean), pos = positions(rng, n, 3);
    for (let i = 0; i < n; i++) {
      const plus = rng.int(0, 1) === 1;
      let a, b; do { a = rng.int(plus ? 6 : 9, plus ? 10 : 15); b = rng.int(2, plus ? 5 : 7); } while ((plus ? a + b : a - b) > 20 || (plus && a + b > 15) || (plus && a + b < 11) || (!plus && b >= a));
      const res = plus ? a + b : a - b, X = th[i];
      const q = plus ? `Wie viele ${X.pl} sind es jetzt?` : `Wie viele ${X.pl} sind noch da?`;
      const w1 = X.obj || X.toy ? rng.pick(X.toy ? [`Welche Farbe haben die ${X.pl}?`, `Wem gehören die ${X.pl}?`] : [`Welche Farbe haben die ${X.pl}?`, `Wer hat die ${X.pl} mitgebracht?`, `Wo hat die Familie die ${X.pl} gekauft?`]) : rng.pick([`Wie alt sind die ${X.pl} ungefähr?`, `Wie heißen die ${X.pl}?`, `Was fressen die ${X.pl} am liebsten?`]), w2 = plus ? `Wie viele ${X.pl} sind weg?` : `Wie viele ${X.pl} kommen dazu?`;
      const opts = [w1, w2]; opts.splice(pos[i], 0, q);
      const pics = plus ? ln([groupBox(picRow(X.pic, a, 36, 2)), arrowIn(30), groupBox(picRow(X.pic, b, 36, 2), false)], 4) : `<div style="display:flex;gap:2px">${(() => { const gone = new Set(rng.shuffle(Array.from({ length: a }, (_, j) => j)).slice(0, b)); return Array.from({ length: a }, (_, j) => (gone.has(j) ? crossed(X.pic, 38) : pic(X.pic, 38))).join(''); })()}</div>`;
      // the question first (it stands first on the page, so it is a), then the Rechnung
      const qPick = pick(opts, pos[i], { kind: 'tick', gap: 10, vertical: true });
      const P = KIT.page(), L = `${P.sec}${'abcdefgh'[P.letter++]}`;
      P.keys.push([L, `${a} ${plus ? '+' : '−'} ${b} = ${res}${plus ? ` (auch ${b} + ${a} = ${res})` : ''}`]);
      const rech = `<div data-c3-item="${L}" data-c3-key="${esc(`${a} ${plus ? '+' : '−'} ${b} = ${res}`)}" data-mc-calc="${plus ? `${a}+${b}` : `${a}-${b}`}|chain" style="display:flex;align-items:center;gap:6px">${t('Rechnung:', 16)}<div class="mc-ans" data-dk-box data-mc-box="1" style="width:46px;height:36px"></div><div data-dk-box style="width:30px;height:30px;border:2px solid ${A.T.ink};border-radius:50%;box-sizing:border-box"></div><div class="mc-ans" data-dk-box data-mc-box="1" style="width:46px;height:36px"></div>${t('=')}<div class="mc-ans" data-dk-box data-mc-box="1" style="width:46px;height:36px"></div></div>`;
      html += K.card(`<div style="display:flex;flex-direction:column;gap:7px">${pics}${qPick}<div style="display:flex;align-items:center;gap:12px">${rech}${t(plus ? 'Antwort: Es sind jetzt' : 'Antwort: Es sind noch', 16)}${ans(res, { calc: plus ? `${a}+${b}` : `${a}-${b}` })}${t(plus ? X.pl + '.' : X.pl + ' da.', 16)}</div></div>`, W, 202, '', 'display:flex;align-items:center;padding:6px 14px');
    }
    const ex = teacher('Rechenbilder und Rechengeschichten', 'Zu einem Rechenbild gehören eine Rechenfrage, eine Rechnung und ein Antwortsatz. Die Kinder wählen die Frage, die man mit Rechnen beantwortet, schreiben die Aufgabe mit dem Rechenzeichen in den Kreis und ergänzen den Antwortsatz.',
      'Bei „dazu“ ist auch die Tauschaufgabe richtig. Fragen ohne Anzahl (Wie heißen …? Welche Farbe …? Was fressen …?) kann man nicht rechnen; die Frage nach „weg“ bzw. „dazu“ passt nicht zum Bild.');
    return { html, extraPages: ex };
  }
  // level 3: which story fits the Aufgabe; then an own story
  html += part('Welche Geschichte passt zur Aufgabe? Kreuze an.');
  const th = takeThings(rng, 3).filter((x) => x.obj || true), pos = positions(rng, 2, 3);
  let firstPlus = rng.int(0, 1) === 1;
  for (let i = 0; i < 2; i++) {
    const X = th[i], plus = i === 0 ? firstPlus : !firstPlus;
    let a, b; do { a = rng.int(5, 12); b = rng.int(2, 6); } while ((plus ? a + b : a - b) > 20 || b >= a || a === b);
    const res = plus ? a + b : a - b;
    const s = (x, y, p) => `${x} ${word(X, x)} ${X.da}. ${second(X, y, p ? 'dazu' : 'weg')} Wie viele ${X.pl} sind es ${p ? 'jetzt' : 'noch'}?`;
    const right = s(a, b, plus), w1 = s(a, b, !plus), w2 = plus ? s(res, b, true) : s(a + b, b, false);
    const opts = [w1, w2]; opts.splice(pos[i], 0, right);
    html += K.card(`<div style="display:flex;flex-direction:column;gap:8px">${ln([eq(`${a} ${plus ? '+' : '−'} ${b} = ${res}`, 22)])}${pick(opts.map((o) => ({ html: KIT.sent(o, W - 80), text: o })), pos[i], { kind: 'tick', vertical: true, gap: 6, calc: `story:${a}${plus ? '+' : '-'}${b}` }).replace(/flex-direction:column;align-items:center;gap:4px/g, 'flex-direction:row-reverse;justify-content:flex-end;align-items:center;gap:10px')}</div>`, W, 214, '', 'display:flex;align-items:flex-start;padding:10px 14px');
  }
  let a, b; const plus = rng.int(0, 1) === 1; do { a = rng.int(4, 9); b = rng.int(2, 5); } while (b >= a);
  html += part(`Erfinde eine Rechengeschichte zu ${a} ${plus ? '+' : '−'} ${b} = ${plus ? a + b : a - b}. Male sie und schreibe die Frage.`);
  html += `<div style="display:flex;flex-direction:column;gap:6px">${draw(W, 128, '', `Die eigene Rechengeschichte: Bild und Frage passen zu ${a} ${plus ? '+' : '−'} ${b} = ${plus ? a + b : a - b} (${a} Dinge, ${b} kommen ${plus ? 'dazu' : 'weg'}; die Frage fragt nach ${plus ? 'allen zusammen' : 'dem Rest'}); jede passende Geschichte zählt, Rechtschreibung ist hier nicht das Ziel.`)}${write(1, W, '')}</div>`;
  KIT.page().open = KIT.page().open.filter(Boolean);
  const ex = teacher('Rechenbilder und Rechengeschichten', 'Zu einer Aufgabe passt eine Rechengeschichte, wenn sie dieselben Zahlen hat und dasselbe passiert (dazu oder weg). Die Kinder prüfen Geschichten und erfinden eine eigene.',
    'Lesen Sie die Geschichten gemeinsam. Die falschen Geschichten haben entweder die andere Handlung (weg statt dazu) oder eine andere Startzahl.');
  return { html, extraPages: ex };
};

/* ================================================================ G1-961 Blitzblick */
MODES.blitzblick = (lv, rng) => {
  let html = '';
  if (lv <= 2) {
    html += part(lv === 1 ? 'Wie viele Plättchen siehst du? Schreibe die Zahl. Kreise ein, wie die Plättchen liegen.' : 'Wie viele Plättchen siehst du? Schreibe die Zahl. Kreise ein, wie das Feld sie zeigt.');
    const n = 5, pos = positions(rng, n, 3), used = new Set();
    for (let i = 0; i < n; i++) {
      let v; do { v = lv === 1 ? rng.int(6, 10) : rng.int(11, 20); } while (used.has(v) && used.size < (lv === 1 ? 5 : 10)); used.add(v);
      const big = lv === 1 ? 5 : 10, rest = v - big;
      const right = `${big} und ${rest}`;
      // one wrong card has the same number but not the field's order (4 und 4 for 5 und 3): the structure is checked, not only the count;
      // the other wrong card is one off in one part, so it makes another number
      const sameC = [[big - 1, rest + 1], [big + 1, rest - 1], [big - 2, rest + 2]].filter(([x, y]) => x >= 1 && y >= 1 && x !== rest && (lv === 1 || x < big)); // never the field's pair turned round
      const same = (([x, y]) => `${x} und ${y}`)(rng.pick(sameC.slice(0, 2).length ? sameC.slice(0, 2) : sameC));
      const pool = [`${big} und ${rest + 1}`, `${big - 1} und ${rest}`].concat(rest >= 2 ? [`${big} und ${rest - 1}`] : []);
      const opts = rng.shuffle([same, rng.pick(pool)]); opts.splice(pos[i], 0, right);
      html += card(`<div style="display:flex;flex-direction:column;gap:8px">${ln([fig(A.field20(v, { rows: lv === 1 ? 1 : 2, cell: lv === 1 ? 32 : 26 })), ans(v, { calc: `field:${v}` })], 18)}${ln([t('So sehe ich es:', 16), pick(opts, pos[i], { calc: `struct:${v}:${big}` })], 12)}</div>`, lv === 1 ? 116 : 124, 'padding:6px 14px');
    }
    const ex = teacher('Blitzblick: Wie viele Plättchen siehst du?', 'Anzahlen auf einen Blick erkennen, ohne einzeln zu zählen: im Zwanzigerfeld sieht man die Fünf (bis zur Lücke) und die volle Zehnerreihe. Die Kinder schreiben die Zahl und sagen, wie sie sie gesehen haben.',
      'Zeigen Sie das Feld zuerst nur kurz (2 Sekunden) mit einer Folie oder Karte und decken Sie es wieder ab. Eine falsche Karte ergibt dieselbe Anzahl, zeigt aber nicht die Ordnung des Feldes (z. B. 4 und 4 statt 5 und 3): Achten Sie mit den Kindern darauf, wie die Plättchen liegen.');
    return { html, extraPages: ex };
  }
  html += part('Wie viele Plättchen sind es? Schreibe die Zehner, die Einer und die Zahl.');
  // Klasse 1: numbers to 20 in the Zwanzigerfeld
  const vals = rng.shuffle([11, 12, 13, 14, 15, 16, 17, 18, 19]).slice(0, 4);
  const cw = Math.floor((W - 12) / 2);
  const cell = (v) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${cw}px;height:212px;display:flex;align-items:center;gap:10px;padding:0 10px">${fig(A.field20(v, { rows: 2, cell: 20 }))}<div style="display:flex;flex-direction:column;gap:8px">${ln([ans(Math.floor(v / 10), { calc: `tens:${v}` }), t('Zehner', 15)], 6)}${ln([ans(v % 10, { calc: `ones:${v}` }), t('Einer', 15)], 6)}${ln([t('Zahl:', 15), ans(v, { calc: `field:${v}` })], 6)}</div></div>`;
  html += `<div style="display:flex;flex-wrap:wrap;gap:12px;width:${W}px">${vals.map(cell).join('')}</div>`;
  const m = rng.pick([11, 12, 13, 14, 15, 16, 17, 18, 19].filter((v) => !vals.includes(v)));
  html += part(`Male ${m} Plättchen so ins Feld, dass man die Zahl mit einem Blick sieht.`);
  html += card(`<div data-mc-open="1" style="display:flex">${fig(A.field20(0, { rows: 2, cell: 34 }))}</div>${KIT.sent('Tipp: Fülle zuerst die obere Reihe.', 220)}`, 126);
  KIT.note(`Das gemalte Feld: die obere Reihe voll (10) und ${m % 10} Plättchen in der unteren Reihe (von links); auch eine andere Ordnung, die man auf einen Blick sieht (5 und 5 oben, dann die Fünf unten), zählt.`);
  const ex = teacher('Blitzblick: Wie viele Plättchen siehst du?', 'Im Zwanzigerfeld ist die volle obere Reihe ein Zehner. Die Kinder sehen die volle Reihe und die Einer in der unteren Reihe, schreiben Zehner, Einer und die Zahl.',
    `Die Lücke nach dem fünften Feld hilft: 5 und 5 sind 10. Fragen Sie: „Wie hast du so schnell gesehen, dass es ${vals[0]} sind?“`);
  return { html, extraPages: ex };
};

/* ================================================================ G1-962 Geld wechseln */
const VAL = (c) => (c >= 100 ? `${c / 100} €` : `${c} ct`);
const purse = (pieces) => `<div data-dk-box style="box-sizing:border-box;display:flex;align-items:center;flex-wrap:nowrap;gap:6px;padding:4px 10px;border:2px solid #B9874F;border-radius:14px;background:#F8EBD3">${pieces.map((c) => fig(A.money(c, { coinPx: 42, noteH: 36 }))).join('')}</div>`;
const EXCH = [[500, 100], [1000, 500], [200, 100], [2000, 1000], [100, 50], [10, 5], [2000, 500], [1000, 200], [100, 20], [50, 10], [20, 10], [1000, 100]];
MODES.geldwechseln = (lv, rng) => {
  let html = '';
  const order = (k) => {
    html += part('Ordne nach dem Wert: Schreibe 1 unter das Geld mit dem kleinsten Wert.');
    const pool = lv === 1 ? [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000] : [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000];
    let pcs; for (let tries = 0; tries < 200; tries++) { pcs = rng.shuffle(pool).slice(0, k); const ranks = pcs.map((v) => pcs.filter((x) => x < v).length + 1); if (!K.patterned(ranks.map((r, i) => i && r > ranks[i - 1])) && ranks.some((r, i) => r !== i + 1)) break; }
    const ranks = pcs.map((v) => pcs.filter((x) => x < v).length + 1);
    const cw = Math.floor((W - (k - 1) * 8) / k);
    html += `<div style="display:flex;gap:8px;width:${W}px">${pcs.map((v, i) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${cw}px;height:118px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 0">${fig(A.money(v, { coinPx: 54, noteH: v >= 1000 ? 36 : 40 }))}${ans(ranks[i], { calc: `rank:${pcs.join(',')}:${i}`, label: `${VAL(v)}: Nummer` })}</div>`).join('')}</div>`;
  };
  const exch = (k) => {
    html += part('Geld wechseln: Wie viele bekommst du? Schreibe die Zahl.');
    const ex = rng.shuffle(EXCH.filter(([a]) => lv > 1 || a <= 1000)).slice(0, k);
    const cw = Math.floor((W - 12) / 2);
    html += `<div style="display:flex;flex-wrap:wrap;gap:10px 12px;width:${W}px">${ex.map(([a, b]) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${cw}px;height:78px;display:flex;align-items:center;gap:8px;padding:0 10px">${fig(A.money(a, { coinPx: 50, noteH: 38 }))}${t('→', 18)}${ans(a / b, { calc: `${a}/${b}`, label: `${VAL(a)} in ${VAL(b)}:` })}${t('mal', 15)}${fig(A.money(b, { coinPx: 46, noteH: 34 }))}</div>`).join('')}</div>`;
  };
  const purses = (k) => {
    html += part('Welche Geldbörse hat gleich viel Geld? Kreuze an.');
    const pos = positions(rng, k, 3);
    const T0 = lv === 2 ? [1000, 2000, 500, 200, 100] : [100, 200, 500];
    for (let i = 0; i < k; i++) {
      const target = rng.pick(T0);
      const pieces = (sum) => { const den = [2000, 1000, 500, 200, 100, 50, 20, 10].filter((d) => d < target && d <= sum); const out = []; let s = sum; for (let j = 0; j < 12 && s > 0; j++) { const opts = den.filter((d) => d <= s); if (!opts.length) break; const d = j === 0 ? rng.pick(opts) : opts[rng.int(0, Math.min(1, opts.length - 1))]; out.push(d); s -= d; } return s === 0 ? out.sort((x, y) => y - x) : null; };
      let right; do { right = pieces(target); } while (!right || right.length < 2 || right.length > 6);
      // wrong purses: one coin more or one coin fewer (at random), and one coin swapped for another value; never the target
      const sum = (a) => a.reduce((x, y) => x + y, 0);
      const small = [10, 20, 50, 100].filter((d) => d < target);
      const drop = rng.int(0, right.length - 1);
      let w1 = rng.int(0, 1) && right.length >= 3 ? right.filter((_, j) => j !== drop) : right.concat([rng.pick(small)]);
      w1.sort((x, y) => y - x);
      const VALS = [10, 20, 50, 100, 200, 500, 1000];
      let w2 = right.slice(); const j = rng.int(0, w2.length - 1), vi = VALS.indexOf(w2[j]);
      w2[j] = VALS[vi > 0 && (rng.int(0, 1) || vi === VALS.length - 1) ? vi - 1 : vi + 1]; w2.sort((x, y) => y - x);
      if (sum(w1) === target || sum(w2) === target || sum(w1) === sum(w2)) { i--; continue; }
      const opts = [w1, w2]; opts.splice(pos[i], 0, right);
      html += K.card(`<div style="display:flex;align-items:center;gap:10px;width:150px;flex-direction:column">${t('So viel wie', 15)}${fig(A.money(target, { coinPx: 56, noteH: 42 }))}</div>${pick(opts.map((o) => ({ html: purse(o), text: o.map(VAL).join(' + ') })), pos[i], { kind: 'tick', gap: 8, vertical: true, optRow: true, calc: `purse:${target}:${opts.map((o) => o.join('+')).join('|')}` })}`, W, 196, '', 'display:flex;align-items:center;gap:16px;padding:6px 12px');
    }
  };
  if (lv === 1) { order(5); purses(1); exch(6); }
  if (lv === 2) { purses(2); exch(4); }
  if (lv === 3) {
    order(6); purses(1); exch(2);
    html += part('Lege 1 € mit Cent-Münzen auf zwei Arten. Schreibe die Münzen auf.');
    html += `<div style="display:flex;flex-direction:column;gap:4px">${ln([t('1. Art:', 16)], 6)}${write(1, W, '')}${ln([t('2. Art:', 16)], 6)}${write(1, W, '')}</div>`;
    KIT.page().open = KIT.page().open.filter(Boolean);
    KIT.note('Die zwei Arten: jede Auswahl von Cent-Münzen, die zusammen 100 ct ergibt, zählt (zum Beispiel 50 ct + 50 ct oder 50 ct + 20 ct + 20 ct + 10 ct); die zwei Arten müssen verschieden sein.');
  }
  const ex = teacher('Geld wechseln: gleicher Betrag, andere Münzen', 'Münzen und Scheine haben verschiedene Werte; die Größe einer Münze sagt nichts über ihren Wert (10 ct ist kleiner als 5 ct). Denselben Betrag kann man auf viele Arten legen und Geld in kleinere Münzen und Scheine wechseln.',
    'Arbeiten Sie mit Spielgeld: wechseln, legen, vergleichen. Die Münzen auf dem Blatt sind in der Reihenfolge ihrer echten Größe gezeichnet.');
  return { html, extraPages: ex };
};

module.exports = { MODES, THINGS };
