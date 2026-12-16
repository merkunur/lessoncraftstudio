/**
 * lit-de-litb-2.js — the second twelve modes of Batch DE-LIT-B (German Deutsch Klasse 3, Daily Teaching System G5b,
 * 2026-12-16; the factory is lit-de-litb.js, the kit additions lit-de-litb-1.js, the texts data/literacy/lit-de-litb.js):
 *   G3-975 karte         1 a bar chart of the way to school and a text, 2 a grid map of a park and a text, 3 the map, the
 *                        text and a way described in one's own words (each level has a question only text + picture answer)
 *   G3-976 zuhoeren      the teacher reads a text (teacher page); 1 the main idea and four details, 2 and six, 3 and notes
 *   G3-977 satzanfaenge  a story with four gaps and its four Satzanfänge; 2 and a «Dann»-text written anew, 3 and a story
 *                        carried on with three Satzanfänge of one's own
 *   G3-978 fabeln        a fable, its Lehre (1 from two, 2 and 3 from three), the animals' traits; 3 and one's own experience
 *   G3-979 sagen         Märchen, Fabel oder Sage? 1 four texts and the features as a help, 2 the features as a task, 3 and why
 *   G3-980 orte          the place of a sentence: 1 from three, 2 from four and what could happen there, 3 a story set anew
 *   G3-981 buecher       two books of one author (planner; the same on every copy)
 *   G3-982 lesetagebuch  a reading log of a chapter book (planner; the same on every copy)
 *   G3-983 elfchen       (de-lit-8) 1 the Bauplan, a model and an Elfchen of one's own with word stores, 2 which poem keeps
 *                        the Bauplan and one's own, 3 which line breaks it and one's own on one's own topic
 *   G3-984 iglich        (de-lit-9) 1 -ig or -lich, 2 the adjective in a sentence, 3 g or ch by lengthening
 *   G3-985 nomentreppe   (de-lit-10) 1 a staircase and lower-case word groups, 2 two staircases and more, 3 the nouns of
 *                        lower-case sentences (abstract nouns too) and a staircase of one's own
 *   G3-986 sprachen      (de-lit-11) a word in German, English, Dutch and Swedish: 1 two languages, 2 three, 3 and the
 *                        family's language
 */
'use strict';
const K = require('./lit-de-3c-kit.js');
const M3 = require('./lit-de-3c-1.js');
const B = require('../../data/literacy/lit-de-litb.js');
const { T, W, IW, esc, card, row, col, head, small, label, wrap, text, art, pic, drawBox, num, writeRow, writeRows, fieldRow, tile, tick, chip, zone, teacherPage, childPage, shuffleUnpatterned, L2A } = K;
const { vNo, grow, fillCard, plain, item, keyBox, pageOrders } = M3;
const MODES = {};
const pickN = (rng, pool, n) => { const s = rng.shuffle(pool.slice()); if (s.length < n) throw new Error('lit-de-litb: the bank is too small (' + s.length + ' of ' + n + ')'); return s.slice(0, n); };
const longOpt = (s, right, w, size = 14, lh = 18) => `<div class="c3-opt" data-dk-box data-c3-opt="${esc(s)}" data-c3-right="${right ? 1 : 0}" style="align-items:flex-start;gap:7px;width:${w}px">${L2A.tickBox(20)}${wrap(esc(s), w - 28, size, lh)}</div>`;
const longItem = (id, opts, w, size, lh) => `<div data-c3-item="${id}" data-c3-key="${esc(opts.find((o) => o[1])[0])}" style="display:flex;flex-direction:column;gap:4px">${opts.map(([s, r]) => longOpt(s, r, w, size, lh)).join('')}</div>`;
const chipItem = (id, opts, style = '') => `<div data-c3-item="${id}" data-c3-key="${esc(opts.find((o) => o[1])[0])}" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;${style}">${opts.map(([w, r]) => chip(w, r)).join('')}</div>`;
const multi = (id, chips, style = '') => `<div data-c3-item="${id}" data-c3-multi="1" data-c3-key="${chips.map((c) => (c[1] ? 1 : 0)).join('')}" style="display:flex;flex-wrap:wrap;gap:6px 7px;${style}">${chips.map(([w, r]) => chip(w, r)).join('')}</div>`;
const writeKey = (id, key, w, h = 40, extra = '') => `<div data-c3-item="${id}" data-c3-key="${esc(key)}" data-lb-write="1" style="line-height:0;flex-shrink:0;${extra}">${writeRow(w, h)}</div>`;
const teacherKey = (lines) => ({ label: 'Lösungen dieser Seite', text: lines.join('\n'), pre: true, small: true });
const f1 = (n) => (Math.round(n * 10) / 10).toString();

/* ================================================================ G3-975 Karte, Schaubild und Text */
/** two footprints (the way on foot) */
const feet = (px = 44) => `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 44 44" data-c3-icon="fuesse" style="display:block"><g fill="${T.inkSoft}"><ellipse cx="14" cy="26" rx="6" ry="10"/><circle cx="9" cy="12" r="2.2"/><circle cx="13" cy="10.5" r="2.2"/><circle cx="17" cy="11" r="2.1"/><circle cx="20" cy="13.5" r="1.9"/><ellipse cx="30" cy="22" rx="6" ry="10"/><circle cx="25" cy="8" r="2.2"/><circle cx="29" cy="6.5" r="2.2"/><circle cx="33" cy="7" r="2.1"/><circle cx="36" cy="9.5" r="1.9"/></g></svg>`;
/** the bar chart: values [n, n, n, n], 0..12, a line at every child, a number at every second */
function barChart(vals, w = 420, h = 178) {
  const L = 30, top = 9, bot = 10, max = 12, ih = h - top - bot, s = (w - L) / vals.length, bw = s * 0.52;
  const y = (v) => top + ih - (v / max) * ih;
  let g = '';
  for (let v = 0; v <= max; v++) g += `<path d="M${L} ${f1(y(v))} L${w - 2} ${f1(y(v))}" stroke="${v % 2 ? T.tealSoft : T.grid}" stroke-width="${v ? 1 : 2}"/>` + (v % 2 ? '' : `<text x="${L - 6}" y="${f1(y(v) + 5)}" font-family="Nunito,sans-serif" font-weight="800" font-size="13" text-anchor="end" fill="${T.ink}">${v}</text>`);
  vals.forEach((v, i) => { const x = L + s * i + (s - bw) / 2; g += `<rect x="${f1(x)}" y="${f1(y(v))}" width="${f1(bw)}" height="${f1(y(0) - y(v))}" fill="${T.teal}" stroke="${T.ink}" stroke-width="1.6"/>`; });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-c3-figure="balken" style="display:block">${g}</svg>`;
}
const PARK_WO = { brunnen: 'Du hast Durst. In welchem Feld gibt es Trinkwasser?', see: 'In welchem Feld kannst du Enten anschauen?', spielplatz: 'In welchem Feld gibt es eine lange Rutsche?', fussball: 'In welchem Feld stehen zwei Tore?', grill: 'In welchem Feld darf man am Wochenende grillen?', toilette: 'In welchem Feld ist etwas von 8 bis 20 Uhr offen?', eingang: 'In welchem Feld hängt ein Plan vom Park?', eis: 'In welchem Feld hat etwas nur am Nachmittag geöffnet?' };
function parkMap(rng, cw = 112, ch = 66) {
  const cols = 'ABCD', places = rng.shuffle(B.PARK_ORTE.slice());
  const cells = rng.shuffle(Array.from({ length: 12 }, (_, i) => i)).slice(0, 8);
  const at = places.map((p, i) => ({ ...p, c: cells[i] % 4, r: Math.floor(cells[i] / 4), feld: cols[cells[i] % 4] + (Math.floor(cells[i] / 4) + 1) }));
  const LW = 26, TH = 24, w = LW + 4 * cw, h = TH + 3 * ch;
  let g = `<rect x="${LW}" y="${TH}" width="${4 * cw}" height="${3 * ch}" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2"/>`;
  for (let c = 1; c < 4; c++) g += `<path d="M${LW + c * cw} ${TH} L${LW + c * cw} ${h}" stroke="${T.ink}" stroke-width="1.2" stroke-dasharray="4 3"/>`;
  for (let r = 1; r < 3; r++) g += `<path d="M${LW} ${TH + r * ch} L${w} ${TH + r * ch}" stroke="${T.ink}" stroke-width="1.2" stroke-dasharray="4 3"/>`;
  for (let c = 0; c < 4; c++) g += `<text x="${LW + c * cw + cw / 2}" y="18" font-family="Baloo 2,cursive" font-weight="800" font-size="17" text-anchor="middle" fill="${T.teal}">${cols[c]}</text>`;
  for (let r = 0; r < 3; r++) g += `<text x="13" y="${TH + r * ch + ch / 2 + 6}" font-family="Baloo 2,cursive" font-weight="800" font-size="17" text-anchor="middle" fill="${T.teal}">${r + 1}</text>`;
  const icons = at.map((p) => `<div style="position:absolute;left:${LW + p.c * cw}px;top:${TH + p.r * ch + 3}px;width:${cw}px;display:flex;flex-direction:column;align-items:center;gap:1px" data-lb-place="${p.id}:${p.feld}">${pic(p.pic, 46)}<span style="font-family:'Nunito',sans-serif;font-weight:800;font-size:12px;line-height:14px;color:${T.ink};white-space:nowrap">${esc(p.w)}</span></div>`).join('');
  return { at, html: `<div data-dk-box data-lb-map="1" style="position:relative;width:${w}px;height:${h}px;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-c3-map="park" style="display:block;position:absolute;left:0;top:0">${g}</svg>${icons}</div>` };
}
MODES.karte = (lv, rng, ctx) => {
  const zones = [];
  let keyLines = [];
  const qrow = (i, q, ans) => `<div style="display:flex;align-items:center;gap:10px;min-height:38px">${num(i)}${wrap(esc(q), ans ? 500 : 590, 15, 19)}<div style="margin-left:auto">${ans}</div></div>`;
  if (lv === 1) {
    let vals;
    for (let t = 0; t < 200; t++) { vals = B.SCHULWEG.map(() => 2 + Math.floor(rng.next() * 9)); const s = vals.slice().sort((a, b) => a - b); if (new Set(vals).size === 4 && vals.indexOf(s[3]) !== vals.indexOf(s[0])) break; }
    const ks = B.SCHULWEG.map((x) => x[0]), lab = Object.fromEntries(B.SCHULWEG);
    const mx = ks[vals.indexOf(Math.max(...vals))], mn = ks[vals.indexOf(Math.min(...vals))];
    const ask = rng.pick(['zufuss', 'auto']);
    const textFact = rng.next() < 0.5 ? 'rad' : 'bus';
    const comb = textFact === 'rad' ? 'bus' : 'rad';
    const tx = 'Die Klasse 3b hat gezählt, wie die Kinder morgens zur Schule kommen. Das Schaubild zeigt, wie viele Kinder es sind. Wer mit dem Fahrrad kommt, muss einen Helm tragen. Wer mit dem Bus kommt, steigt an der Haltestelle vor der Turnhalle aus.';
    const chartW = 440, s = (chartW - 30) / 4;
    const picRow = `<div style="display:flex;padding-left:30px;width:${chartW}px;box-sizing:border-box">${ks.map((k) => `<div style="width:${f1(s)}px;display:flex;flex-direction:column;align-items:center;gap:1px">${k === 'zufuss' ? art(feet(44)) : `<div data-dk-box style="line-height:0">${pic(B.SCHULWEG_PIC[k], 44)}</div>`}<span style="font-family:'Nunito',sans-serif;font-weight:800;font-size:12px;line-height:14px;white-space:nowrap">${esc(lab[k])}</span></div>`).join('')}</div>`;
    zones.push(zone('text', plain(`${head('Lies den Text und schau dir das Schaubild an.')}${text(esc(tx), IW, 14.5, 20)}`, '', 'l2-card l2-cream')));
    zones.push(zone('schaubild', plain(`<div style="display:flex;gap:14px;align-items:flex-start"><div style="display:flex;flex-direction:column;gap:2px" data-lb-chart="${vals.join(',')}">${art(barChart(vals, chartW, 170))}${picRow}</div>${col(`${label('So kommen die Kinder', '', 'font-size:14px;color:' + T.teal)}${label('zur Schule.', '', 'font-size:14px;color:' + T.teal)}${small('Von einer Linie zur nächsten ist es ein Kind.')}`, 3)}</div>`)));
    const helm = textFact === 'rad'
      ? ['Was müssen die Kinder tragen, die mit dem Fahrrad kommen?', [['einen Helm', true], ['eine Mütze', false], ['eine Brille', false]]]
      : ['Wo steigen die Kinder aus, die mit dem Bus kommen?', [['vor der Turnhalle', true], ['vor dem Rathaus', false], ['am Spielplatz', false]]];
    const combQ = comb === 'rad' ? 'Wie viele Kinder müssen einen Helm tragen?' : 'Wie viele Kinder steigen an der Haltestelle vor der Turnhalle aus?';
    const o1 = rng.shuffle(ks.map((k) => [lab[k], k === mx])), o3 = rng.shuffle(ks.map((k) => [lab[k], k === mn]));
    const rows = [
      qrow(1, 'Wie kommen die meisten Kinder zur Schule?', ''), `<div style="margin-left:38px">${chipItem('q1', o1)}</div>`,
      qrow(2, `Wie viele Kinder kommen ${lab[ask]}?`, keyBox('q2', String(vals[ks.indexOf(ask)]), 36)),
      qrow(3, 'Wie kommen die wenigsten Kinder zur Schule?', ''), `<div style="margin-left:38px">${chipItem('q3', o3)}</div>`,
      qrow(4, helm[0], ''), `<div style="margin-left:38px">${chipItem('q4', rng.shuffle(helm[1]))}</div>`,
      qrow(5, combQ + ' Text und Schaubild helfen dir.', keyBox('q5', String(vals[ks.indexOf(comb)]), 36)),
    ];
    keyLines = [`1. ${lab[mx]}`, `2. ${vals[ks.indexOf(ask)]}`, `3. ${lab[mn]}`, `4. ${helm[1][0][0]}`, `5. ${vals[ks.indexOf(comb)]} (${lab[comb]})`];
    zones.push(grow(zone('fragen', fillCard(rows.join(''), 'data-lb-fragen="1"'))));
    return { html: zones.join(''), meta: { aufgabe: 'Schaubild und Text' }, extraPages: [teacherPage('Karte, Schaubild und Text', [
      { label: 'So arbeitet die Klasse', text: 'Ein Säulendiagramm zeigt Zahlen als Säulen: Je höher die Säule, desto mehr Kinder. Die Kinder lesen zuerst die Überschrift und die Bildzeichen, dann lesen sie die Zahl am oberen Rand der Säule ab. Die letzte Frage beantwortet weder der Text noch das Schaubild allein: Der Text sagt, wer gemeint ist, das Schaubild sagt, wie viele es sind.' },
      teacherKey(keyLines)])] };
  }
  const M = parkMap(rng, 112, lv === 3 ? 62 : 66);
  const inText = rng.shuffle(M.at.slice()).slice(0, 3);
  const tx = 'Willkommen im Stadtpark! ' + inText.map((p) => B.PARK_TEXT[p.id]).join(' ');
  zones.push(zone('karte', plain(`${head('Der Stadtpark: Lies den Text und schau dir die Karte an.')}<div style="display:flex;gap:14px;align-items:center">${M.html}${col(`${label('Die Karte hat Felder:', '', 'font-size:14px')}${label('erst der Buchstabe,', '', 'font-size:14px')}${label('dann die Zahl: B2.', '', 'font-size:14px')}`, 2)}</div>${text(esc(tx), IW, 14.5, 20, 'data-lb-text="1"')}`)));
  const free = M.at.filter((p) => !inText.includes(p));
  const q1 = rng.pick(free.filter((p) => p.id !== 'eingang')) || free[0];
  const q2 = rng.pick(M.at.filter((p) => p !== q1));
  const q2o = rng.shuffle([[q2.w, true]].concat(rng.shuffle(M.at.filter((p) => p !== q2)).slice(0, 2).map((p) => [p.w, false])));
  const [tq, cq, cq2] = inText;
  const fr = B.PARK_FRAGE[tq.id];
  const rows = [
    `<div style="display:flex;align-items:center;gap:10px;min-height:42px">${num(1)}${label('In welchem Feld findest du:', '')}${label(q1.w, '', 'color:' + T.coral)}<div style="margin-left:auto">${writeKey('q1', q1.feld, 90, 40)}</div></div>`,
    `<div style="display:flex;flex-direction:column;gap:4px">${row(`${num(2)}${label(`Was ist im Feld ${q2.feld}?`, '', 'font-size:15px')}`, 10)}${chipItem('q2', q2o, 'margin-left:38px')}</div>`,
    `<div style="display:flex;flex-direction:column;gap:4px">${row(`${num(3)}${label(fr[0], '', 'font-size:15px')}`, 10)}${chipItem('q3', rng.shuffle([[fr[1], true], [fr[2], false], [fr[3], false]]), 'margin-left:38px')}</div>`,
    `<div style="display:flex;align-items:center;gap:10px;min-height:42px">${num(4)}${wrap(esc(PARK_WO[cq.id] + ' Text und Karte helfen dir.'), 470, 14.5, 18)}<div style="margin-left:auto">${writeKey('q4', cq.feld, 90, 40)}</div></div>`,
  ];
  keyLines = [`1. ${q1.w}: ${q1.feld}`, `2. ${q2.feld}: ${q2.w}`, `3. ${fr[1]}`, `4. ${cq.feld} (${cq.w})`];
  if (lv === 3) {
    rows.push(`<div style="display:flex;align-items:center;gap:10px;min-height:42px">${num(5)}${wrap(esc(PARK_WO[cq2.id] + ' Text und Karte helfen dir.'), 470, 14.5, 18)}<div style="margin-left:auto">${writeKey('q5', cq2.feld, 90, 40)}</div></div>`);
    keyLines.push(`5. ${cq2.feld} (${cq2.w})`);
    const from = M.at.find((p) => p.id === 'eingang'), to = rng.pick(M.at.filter((p) => p.id !== 'eingang' && p.feld[0] !== from.feld[0] && p.feld[1] !== from.feld[1])) || M.at.find((p) => p.id !== 'eingang');
    zones.push(grow(zone('fragen', fillCard(rows.join(''), 'data-lb-fragen="1"'))));
    zones.push(zone('weg', plain(`${head(`Beschreibe den Weg vom Eingang (${from.feld}) zum Feld ${to.feld}. Was liegt dort?`)}${writeRows(2, IW, 40, 4)}`, `data-lb-weg="${from.feld}-${to.feld}"`)));
    keyLines.push(`Weg: frei; im Feld ${to.feld} liegt: ${to.w}`);
  } else zones.push(grow(zone('fragen', fillCard(rows.join(''), 'data-lb-fragen="1"'))));
  return { html: zones.join(''), meta: { aufgabe: lv === 2 ? 'Karte und Text' : 'Karte, Text und Weg' }, extraPages: [teacherPage('Karte, Schaubild und Text', [
    { label: 'So arbeitet die Klasse', text: 'Die Karte ist in Felder eingeteilt: Erst kommt der Buchstabe der Spalte, dann die Zahl der Reihe (B2). Die Karte zeigt, wo etwas liegt; der Text sagt, was es dort gibt. Bei den Fragen „Text und Karte helfen dir“ suchen die Kinder zuerst im Text den Ort und dann auf der Karte das Feld.' },
    teacherKey(keyLines)])] };
};

/* ================================================================ G3-976 Zuhören: das Wichtigste heraushören */
MODES.zuhoeren = (lv, rng, ctx) => {
  const H = B.HOEREN[(vNo(ctx) - 1 + (lv - 1)) % B.HOEREN.length];
  const n = lv === 2 ? 6 : 4;
  let d;
  for (let t = 0; t < 200; t++) { d = rng.shuffle(H.d.slice()).slice(0, n); const tr = d.filter((x) => x[1]).length; if (tr >= 2 && n - tr >= (n === 4 ? 1 : 2)) break; }
  d = shuffleUnpatterned(rng, d, (x) => x[1]);
  const main = rng.shuffle([[H.main[0], true], [H.main[1], false], [H.main[2], false]]);
  const zones = [zone('titel', plain(`${head('Hör gut zu. Deine Lehrerin oder dein Lehrer liest vor:')}${label(H.title, 'data-lb-title="1"', 'font-size:20px;color:' + T.teal)}${small('Hör zweimal zu: beim ersten Mal das Ganze, beim zweiten Mal die Einzelheiten.')}`, '', 'l2-card l2-cream'))];
  zones.push(zone('haupt', plain(`${head('Worum geht es vor allem? Kreuze an.')}${longItem('h', main, IW, 16, 21)}`)));
  const rows = d.map(([s, t], i) => `<div style="display:flex;align-items:center;gap:10px;min-height:40px" data-lb-detail="${t ? 1 : 0}">${num(i + 1)}${wrap(esc(s), 430, 16.5, 21)}${item('d' + i, t ? 'richtig' : 'falsch', [['richtig', t], ['falsch', !t]], 'gap:14px;margin-left:auto;flex-wrap:nowrap', 20)}</div>`).join('');
  zones.push(grow(zone('details', fillCard(`${head('Stimmt das? Kreuze an.')}${rows}`, 'data-lb-details="1"'))));
  if (lv === 3) zones.push(zone('notizen', plain(`${head('Schreibe drei Stichwörter auf, die du dir gemerkt hast.')}${writeRows(2, IW, 40, 4)}`)));
  return { html: zones.join(''), meta: { text: H.id, aufgabe: lv === 1 ? 'Hauptsache und vier Einzelheiten' : lv === 2 ? 'Hauptsache und sechs Einzelheiten' : 'Hauptsache, Einzelheiten, Stichwörter' }, extraPages: [teacherPage('Zuhören: das Wichtigste heraushören', [
    { label: 'So arbeitet die Klasse', text: 'Lesen Sie den Text zweimal langsam vor. Beim ersten Mal hören die Kinder nur zu und überlegen: Worum geht es vor allem? Dann kreuzen sie die Hauptsache an. Beim zweiten Mal achten sie auf die Einzelheiten. Die Kinder sehen den Text nicht.' },
    { label: 'Zum Vorlesen: ' + H.title, text: H.t, read: true },
    teacherKey([`Hauptsache: ${H.main[0]}`].concat(d.map(([s, t], i) => `${i + 1}. ${t ? 'richtig' : 'falsch'}`)))])] };
};

/* ================================================================ G3-977 Satzanfänge */
const DANN = [
  'Lina stand auf. Dann zog sie sich an. Dann aß sie ihr Müsli. Dann putzte sie die Zähne. Dann ging sie zur Schule.',
  'Tom kam nach Hause. Dann zog er die Schuhe aus. Dann machte er seine Hausaufgaben. Dann spielte er im Garten. Dann aß er zu Abend.',
  'Mia packte ihre Badetasche. Dann fuhr sie ins Schwimmbad. Dann zog sie sich um. Dann sprang sie ins Wasser. Dann schwamm sie zwei Bahnen.',
];
MODES.satzanfaenge = (lv, rng, ctx) => {
  const st = B.SATZANFANG[(vNo(ctx) - 1 + (lv - 1) * 2) % B.SATZANFANG.length];
  let ord = st.s.map((x) => x[1]);
  for (let t = 0; t < 100; t++) { ord = rng.shuffle(st.s.map((x) => x[1])); if (ord.filter((w, i) => w === st.s[i][1]).length <= 1) break; }
  const lines = st.s.map(([k, w, rest], i) => `<div style="display:flex;align-items:flex-end;gap:8px;min-height:44px" data-lb-gap="${k}">${num(i + 1)}${writeKey('s' + i, w, 200, 40)}${wrap(esc(rest), IW - 200 - 36 - 16, 17, 22)}</div>`).join('');
  const zones = [zone('woerter', plain(`${head('Diese Satzanfänge fehlen in der Geschichte:')}<div style="display:flex;gap:10px;flex-wrap:wrap">${ord.map((w) => tile(w)).join('')}</div>`, 'data-lb-bank="1"', 'l2-card l2-cream'))];
  zones.push(grow(zone('geschichte', fillCard(`${head('Setze die Satzanfänge passend ein.')}${label(st.title, '', 'font-size:18px;color:' + T.teal)}${lines}${small('Lies die Geschichte danach noch einmal ganz.')}`, `data-lb-story="${st.id}"`))));
  if (lv === 2) {
    const tx = DANN[(vNo(ctx) - 1) % DANN.length];
    zones.push(zone('dann', plain(`${head('Hier fängt fast jeder Satz mit „Dann“ an. Schreibe die Geschichte mit anderen Satzanfängen neu.')}${text(esc(tx), IW, 15, 21, '', 'color:#4E483F')}${writeRows(3, IW, 40, 4)}`, 'data-lb-dann="1"')));
  }
  if (lv === 3) {
    const b = B.WEITER[(vNo(ctx) - 1) % B.WEITER.length];
    zones.push(zone('weiter', plain(`${head('Erzähle weiter. Beginne jeden Satz anders.')}${label(b, '', 'font-size:15px;white-space:normal')}${writeRows(3, IW, 40, 4)}${small('Zum Beispiel: Danach … · Plötzlich … · Am Ende …')}`, 'data-lb-weiter="1"')));
  }
  return { html: zones.join(''), meta: { geschichte: st.id, aufgabe: lv === 1 ? 'Satzanfänge einsetzen' : lv === 2 ? 'einsetzen und Dann-Text verbessern' : 'einsetzen und weitererzählen' }, extraPages: [teacherPage('Satzanfänge, die die Geschichte weiterführen', [
    { label: 'So arbeitet die Klasse', text: 'Gute Satzanfänge zeigen, wann etwas geschieht, und führen durch die Geschichte: Am Anfang steht eine Zeitangabe (Eines Tages, Gestern), in der Mitte geht es weiter (Danach, Dann, Anschließend), ein spannender Moment kommt mit Plötzlich oder Auf einmal, und das Ende mit Zum Schluss oder Am Ende. Nach dem Satzanfang kommt gleich das Verb: Plötzlich sprang ein Frosch … Jeder Satzanfang passt nur an eine Stelle.' },
    teacherKey(st.s.map(([, w, rest], i) => `${i + 1}. ${w} ${rest}`).concat(lv === 2 ? ['Dann-Text: frei, zum Beispiel Danach, Anschließend, Später, Zum Schluss.'] : lv === 3 ? ['Weitererzählen: frei, jeder Satz mit einem anderen Satzanfang.'] : []))])] };
};

/* ================================================================ G3-978 Fabeln */
MODES.fabeln = (lv, rng, ctx) => {
  const short = ['trauben', 'rabe', 'ziegen', 'storch'];
  const pool = lv === 1 ? B.FABELN.filter((f) => short.includes(f.id)) : B.FABELN;
  const F = pool[(vNo(ctx) - 1 + (lv - 1) * 3) % pool.length];
  const clash = B.FABEL_CLASH[F.id] || [];
  const others = rng.shuffle(B.FABELN.filter((f) => f.id !== F.id && !clash.includes(f.id))).slice(0, lv === 1 ? 1 : 2);
  const lehre = rng.shuffle([[F.lehre, true]].concat(others.map((f) => [f.lehre, false])));
  const zones = [zone('fabel', plain(`${label(F.title, 'data-lb-fabel="' + F.id + '"', 'font-size:19px;color:' + T.teal)}${text(esc(F.t), IW, lv === 3 ? 15 : 16.5, lv === 3 ? 21 : 24)}`, '', 'l2-card l2-cream'))];
  zones.push(zone('lehre', plain(`${head('Was lernen wir aus der Fabel? Kreuze die Lehre an.')}${longItem('l', lehre, IW, 16, 21)}`)));
  const figs = F.fig.length > 1 && F.fig[0][1] === F.fig[1][1] ? [F.fig[0]] : F.fig;
  const fl = figs.map(([n, r, w]) => [[r, true]].concat(w.map((x) => [x, false])));
  const fo = pageOrders(rng, fl);
  const frows = figs.map(([n], i) => `<div style="display:flex;align-items:center;gap:10px;min-height:40px" data-lb-figur="${esc(n)}">${num(i + 1)}${label(`Wie ist ${/^[a-zäöü]/.test(n) ? 'die ' + n : n === 'Ameise' || n === 'Grille' || n === 'Maus' || n === 'Feldmaus' || n === 'Stadtmaus' || n === 'Schildkröte' ? 'die ' + n : 'der ' + n}?`, '', 'width:250px;font-size:17px')}${chipItem('f' + i, fo[i], 'margin-left:auto')}</div>`).join('');
  zones.push(grow(zone('figuren', fillCard(`${head('Wie sind die Tiere? Kreise ein.')}${frows}${small('Typisch für eine Fabel: Tiere sprechen und handeln wie Menschen, und am Ende steht eine Lehre.')}`, 'data-lb-figuren="1"'))));
  if (lv === 3) zones.push(zone('eigen', plain(`${head('Hast du so etwas schon einmal erlebt? Erzähle.')}${writeRows(2, IW, 40, 4)}`)));
  return { html: zones.join(''), meta: { fabel: F.id, aufgabe: lv === 1 ? 'Lehre aus zwei, Eigenschaften' : lv === 2 ? 'Lehre aus drei, Eigenschaften' : 'Lehre aus drei, eigenes Erlebnis' }, extraPages: [teacherPage('Fabeln: Was lernen wir daraus?', [
    { label: 'So arbeitet die Klasse', text: 'Fabeln sind kurze Geschichten, in denen Tiere sprechen und handeln wie Menschen. Jedes Tier hat eine typische Eigenschaft (der listige Fuchs, die fleißige Ameise). Am Ende steht eine Lehre: ein Rat für das Leben. Viele Fabeln stammen von dem Griechen Äsop. Lassen Sie die Kinder die Lehre mit eigenen Worten sagen und ein Beispiel aus ihrem Alltag finden.' },
    teacherKey([`Lehre: ${F.lehre}`].concat(figs.map(([n, r], i) => `${i + 1}. ${n}: ${r}`)))])] };
};

/* ================================================================ G3-979 Märchen, Fabel oder Sage? */
MODES.sagen = (lv, rng, ctx) => {
  const by = { m: [], f: [], s: [] };
  for (const t of B.TEXTSORTEN) by[t.k].push(t);
  const counts = rng.shuffle([['m', 'm', 'f', 's'], ['m', 'f', 'f', 's'], ['m', 'f', 's', 's']])[0];
  const used = { m: 0, f: 0, s: 0 };
  const sh = { m: rng.shuffle(by.m), f: rng.shuffle(by.f), s: rng.shuffle(by.s) };
  let texts = counts.map((k) => sh[k][used[k]++]);
  for (let t = 0; t < 100; t++) { texts = rng.shuffle(texts); if (!texts.some((x, i) => i && x.k === texts[i - 1].k)) break; }
  const OPT = [['Märchen', 'm'], ['Fabel', 'f'], ['Sage', 's']];
  const zones = [];
  if (lv === 1) zones.push(zone('merkmale', plain(`${head('So erkennst du die Textsorte:')}${B.SORTE_MERKMAL.map(([s, k]) => row(`${label(B.SORTE[k] + ':', '', 'width:80px;color:' + T.teal)}${wrap(esc(s), IW - 90, 14, 18)}`, 8)).join('')}`, '', 'l2-card l2-cream')));
  if (lv === 2) {
    const mk = rng.shuffle(B.SORTE_MERKMAL.slice());
    zones.push(zone('merkmale', plain(`${head('Was passt zu welcher Textsorte? Kreuze an.')}${mk.map(([s, k], i) => `<div style="display:flex;align-items:center;gap:8px;min-height:36px" data-lb-merkmal="${k}">${num(String.fromCharCode(65 + i))}${wrap(esc(s), 360, 14, 18)}${item('m' + i, B.SORTE[k], OPT.map(([w, c]) => [w, c === k]), 'gap:10px;margin-left:auto;flex-wrap:nowrap', 20)}</div>`).join('')}`)));
  }
  const rows = texts.map((x, i) => `<div style="display:flex;flex-direction:column;gap:3px" data-lb-sorte="${x.id}:${x.k}">${row(`${num(i + 1)}${text(esc(x.t), IW - 40, lv === 3 ? 14 : 15, lv === 3 ? 19 : 20)}`, 8, 'align-items:flex-start')}<div style="margin-left:36px">${item('t' + i, B.SORTE[x.k], OPT.map(([w, c]) => [w, c === x.k]), 'gap:22px', 20)}</div></div>`).join('');
  zones.push(grow(zone('texte', fillCard(`${head('Lies. Ist es ein Märchen, eine Fabel oder eine Sage? Kreuze an.')}${rows}`, 'data-lb-texte="1"'))));
  if (lv === 3) zones.push(zone('warum', plain(`${head('Woran hast du eine Sage erkannt? Schreibe.')}${writeRows(2, IW, 40, 4)}`)));
  return { html: zones.join(''), meta: { texte: texts.map((x) => x.id + ':' + x.k), aufgabe: lv === 1 ? 'Textsorten mit Hilfe' : lv === 2 ? 'Merkmale und Textsorten' : 'Textsorten und begründen' }, extraPages: [teacherPage('Märchen, Fabel oder Sage?', [
    { label: 'So arbeitet die Klasse', text: 'Märchen beginnen oft mit „Es war einmal“; wann und wo, weiß man nicht, und es gibt Zauberei. In Fabeln sprechen Tiere, und am Ende steht eine Lehre. Sagen spielen an einem echten Ort, oft mit Jahreszahl oder einer echten Person; sie erzählen von einem Ereignis, das so oder ähnlich passiert sein soll (der Rattenfänger von Hameln, 1284). Auch wenn in einer Sage Wundersames passiert (Heinzelmännchen, ein schlafender Kaiser), bleibt sie eine Sage: Der echte Ort entscheidet. Die Kinder unterstreichen im Text, woran sie die Textsorte erkennen. Die Texte sind kurze Ausschnitte; die Quellen stehen bei den Lösungen.' },
    teacherKey(texts.map((x, i) => `${i + 1}. ${B.SORTE[x.k]} (${x.src})`))])] };
};

/* ================================================================ G3-980 Orte in Geschichten */
const ORT_CLASH = { Höhle: ['Berg'], Berg: ['Höhle'] };
const ORT_IN = { Wald: 'im Wald', Schloss: 'im Schloss', Höhle: 'in der Höhle', Meer: 'am Meer', Berg: 'auf dem Berg' };
const ortOpts = (rng, right, n) => rng.shuffle([[right, true]].concat(rng.shuffle(B.ORTE.filter((o) => o !== right && !(ORT_CLASH[right] || []).includes(o))).slice(0, n - 1).map((o) => [o, false])));
MODES.orte = (lv, rng, ctx) => {
  const zones = [];
  let keyLines = [];
  let beispielOrt = null;
  if (lv < 3) {
    let sents;
    for (let t = 0; t < 100; t++) { sents = pickN(rng, B.ORT_SATZ, lv === 1 ? 6 : 5); if (new Set(sents.map((x) => x[1])).size >= (lv === 1 ? 4 : 4) && !sents.some((x, i) => i && x[1] === sents[i - 1][1])) break; }
    const rows = sents.map(([s, o], i) => `<div style="display:flex;flex-direction:column;gap:2px;min-height:46px" data-lb-ort="${o}">${row(`${num(i + 1)}${wrap(esc(s), IW - 40, lv === 1 ? 16 : 15, lv === 1 ? 21 : 20)}`, 8, 'align-items:flex-start')}<div style="margin-left:36px">${chipItem('o' + i, ortOpts(rng, o, lv === 1 ? 3 : 4))}</div></div>`).join('');
    zones.push(grow(zone('saetze', fillCard(`${head('Wo spielt dieser Satz einer Geschichte? Kreise den Ort ein.')}${rows}`, 'data-lb-saetze="1"'))));
    keyLines = sents.map(([, o], i) => `${i + 1}. ${o}`);
    beispielOrt = sents[0];
    if (lv === 2) {
      const o = rng.pick(B.ORTE);
      const others = rng.shuffle(B.ORTE.filter((x) => x !== o && !(ORT_CLASH[o] || []).includes(x))).slice(0, 2);
      const ev = rng.shuffle([[rng.pick(B.ORT_EREIGNIS[o]), true]].concat(others.map((x) => [rng.pick(B.ORT_EREIGNIS[x]), false])));
      zones.push(zone('ereignis', plain(`${head(`Eine Geschichte spielt ${ORT_IN[o]}. Was könnte dort passieren? Kreuze an.`)}${longItem('e', ev, IW, 15, 19)}${head('Schreibe einen eigenen Satz, der dort spielt.')}${writeRow(IW, 42)}`, `data-lb-ereignis="${o}"`)));
      keyLines.push(`Ereignis: ${ev.find((x) => x[1])[0]}`);
    }
  } else {
    const G = B.ORT_GESCHICHTE[(vNo(ctx) - 1) % B.ORT_GESCHICHTE.length];
    zones.push(zone('geschichte', plain(`${head('Lies die Geschichte.')}${text(esc(G.t), IW, 15.5, 22)}`, `data-lb-geschichte="${G.o}"`, 'l2-card l2-cream')));
    zones.push(zone('wo', plain(`${head('Wo spielt die Geschichte? Kreise ein.')}${chipItem('w', ortOpts(rng, G.o, 3))}`)));
    const neu = rng.pick(['Wald', 'Meer', 'Berg', 'Schloss'].filter((o) => o !== G.o));
    zones.push(grow(zone('neu', fillCard(`${head(`Erzähle die Geschichte neu: Sie spielt ${{ Wald: 'im Wald', Meer: 'am Meer', Berg: 'auf einem Berg', Schloss: 'in einem Schloss' }[neu]}. Was ändert sich?`)}${writeRows(3, IW, 40, 4)}${head('Male den neuen Ort.')}${drawBox('100%', 80, '', '', 'flex:1 1 auto')}`, `data-lb-neu="${neu}"`))));
    beispielOrt = [G.t.split(/(?<=\.) /)[0], G.o];
    keyLines = [`Wo: ${G.o}`, 'Neu erzählt: frei; der neue Ort verändert, was die Kinder sehen und erleben.'];
  }
  const beispiel = beispielOrt ? ` (auf dieser Seite zum Beispiel: „${beispielOrt[0]}“ – ${beispielOrt[1]})` : '';
  return { html: zones.join(''), meta: { aufgabe: lv === 1 ? 'Ort aus drei' : lv === 2 ? 'Ort aus vier, Ereignis' : 'Geschichte an neuem Ort' }, extraPages: [teacherPage('Orte in Geschichten', [
    { label: 'So arbeitet die Klasse', text: 'Der Ort bestimmt, was in einer Geschichte passieren kann: Im Wald kann man sich verlaufen, im Schloss gibt es ein Fest, in der Höhle ist es dunkel, auf dem Meer gibt es Wellen und Sturm, auf dem Berg einen Gipfel. Die Kinder unterstreichen die Wörter, die den Ort verraten' + beispiel + '.' },
    teacherKey(keyLines)])] };
};

/* ================================================================ G3-981 Zwei Bücher einer Autorin (planner) */
MODES.buecher = (lv) => {
  const half = (n) => card(`${label(`Buch ${n}`, '', 'font-size:17px;color:' + T.teal)}${fieldRow('Titel:', 300, 38, 52)}${fieldRow('Hauptfigur:', 300, 38, 90)}${fieldRow('Wo spielt es?', 300, 38, 100)}${label('Was passiert?', '', 'font-size:14.5px')}${writeRows(2, 300, 38, 2)}${label('Das Titelbild:', '', 'font-size:14.5px')}${drawBox('100%', 56, '', '', 'flex:1 1 auto')}`, 328, 'auto', `data-lb-buch="${n}"`, 'display:flex;flex-direction:column;gap:3px;padding:6px 12px;flex:0 0 328px');
  const zones = [zone('autorin', plain(`${head('Lies zwei Bücher von derselben Autorin oder demselben Autor.')}${fieldRow('Autorin / Autor:', IW, 40, 130)}`, '', 'l2-card l2-cream'))];
  zones.push(grow(zone('buecher', `<div style="display:flex;gap:11px;width:${W}px;flex:1 1 auto">${half(1)}${half(2)}</div>`)));
  if (lv >= 2) zones.push(zone('typisch', plain(`${head('Was ist typisch für diese Autorin oder diesen Autor? Kreuze an.')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 16px">${B.TYPISCH.map((t) => row(`${tick(20)}${label(t, '', 'font-size:14px')}`, 6)).join('')}</div>`)));
  zones.push(zone('gleich', plain(`${head(lv === 3 ? 'Was ist in beiden Büchern gleich? Welches gefällt dir besser? Warum?' : 'Was ist in beiden Büchern gleich?')}${writeRows(2, IW, 40, 4)}`)));
  return { html: zones.join(''), meta: { aufgabe: lv === 1 ? 'zwei Bücher vergleichen' : lv === 2 ? 'vergleichen, typisch' : 'vergleichen, typisch, begründen' }, extraPages: [teacherPage('Zwei Bücher einer Autorin vergleichen', [
    { label: 'So arbeitet die Klasse', text: 'Die Kinder lesen zwei Bücher derselben Autorin oder desselben Autors (aus der Klassenbücherei oder der Stadtbibliothek) und vergleichen: Figuren, Orte, was passiert, was typisch ist. Danach können sie in einer Buchvorstellung erzählen, woran man ein Buch dieser Autorin erkennt.' },
    { label: 'Autorinnen und Autoren, die sich eignen', text: B.AUTOREN.join('\n'), pre: true, small: true }])] };
};

/* ================================================================ G3-982 Eine Ganzschrift lesen: mein Lesetagebuch (planner) */
MODES.lesetagebuch = (lv) => {
  const n = lv === 1 ? 5 : 4;
  const cw = [92, 92, 92, IW - 276 - 6];
  const hdr = ['Datum', 'Kapitel', 'Seiten', 'Das ist passiert'];
  const cell = (inner, w) => `<div style="width:${w}px;display:flex;align-items:flex-end;justify-content:center">${inner}</div>`;
  const rows = Array.from({ length: n }, () => `<div style="display:flex;gap:2px;align-items:flex-end" data-lb-logrow="1">${cw.map((w) => cell(writeRow(w - 4, 40), w)).join('')}</div>`).join('');
  const zones = [zone('buch', plain(`${head('Mein Lesetagebuch')}${fieldRow('Titel:', IW, 38, 52)}<div style="display:flex;gap:12px">${fieldRow('Autorin / Autor:', 420, 38, 130)}${fieldRow('Seiten:', 211, 38, 60)}</div>`, '', 'l2-card l2-cream'))];
  zones.push(zone('log', plain(`<div style="display:flex;gap:2px">${hdr.map((h, i) => cell(label(h, '', 'font-size:14px;color:' + T.teal), cw[i])).join('')}</div>${rows}`, 'data-lb-log="1"')));
  if (lv === 1) zones.push(grow(zone('figur', fillCard(`${head('Male deine Lieblingsstelle.')}${drawBox('100%', 120, '', '', 'flex:1 1 auto')}`))));
  if (lv === 2) zones.push(grow(zone('figur', `<div style="display:flex;gap:10px;width:${W}px;flex:1 1 auto">${card(`${head('Meine Lieblingsfigur:')}${drawBox('100%', 100, '', '', 'flex:1 1 auto')}`, 330, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 12px')}${card(`${head('So ist sie:')}<div style="display:flex;flex-direction:column;justify-content:space-evenly;flex:1 1 auto">${writeRows(6, 300, 42, 2)}</div>`, 335, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 12px')}</div>`)));
  if (lv === 3) zones.push(grow(zone('weiter', fillCard(`${head('Was wird im nächsten Kapitel passieren? Schreibe und male deine Vermutung.')}${writeRows(2, IW, 40, 4)}${drawBox('100%', 80, '', '', 'flex:1 1 auto')}${row(`${label('So gefällt mir das Buch:', '')}${['good', 'mid', 'bad'].map((k) => art(L2A.smiley(k, 34))).join('')}`, 12)}`))));
  return { html: zones.join(''), meta: { aufgabe: lv === 1 ? 'Lesetagebuch, Lieblingsstelle' : lv === 2 ? 'Lesetagebuch, Lieblingsfigur' : 'Lesetagebuch, Vermutung, Bewertung' }, extraPages: [teacherPage('Eine Ganzschrift lesen: mein Lesetagebuch', [
    { label: 'So arbeitet die Klasse', text: 'Während die Klasse ein Kinderbuch liest (eine Ganzschrift), tragen die Kinder nach jeder Lesezeit ein, welches Kapitel sie gelesen haben und was passiert ist: in Stichwörtern, nicht in ganzen Sätzen. Kopieren Sie die Seite mehrmals, ein Blatt reicht für vier bis fünf Lesezeiten. Im Gespräch über die Einträge erzählen die Kinder nach, vermuten und begründen.' }])] };
};

/* ================================================================ G3-983 Ein Elfchen schreiben (de-lit-8) */
const words = (s) => s.split(' ').filter(Boolean).length;
const poem = (lines, attrs = '') => `<div data-dk-box${attrs ? ' ' + attrs : ''} style="display:flex;flex-direction:column;align-items:center;gap:1px;padding:4px 6px">${lines.map((l) => `<span class="lb-word" data-c3-verse="1" style="font-size:16px;line-height:21px">${esc(l)}</span>`).join('')}</div>`;
const ZAHLWORT = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs'];
/** «Zeile 3 hat vier Wörter; richtig sind drei.» */
const zeileFalsch = (bi, line) => { const has = line.trim().split(/\s+/).length, want = [1, 2, 3, 4, 1][bi]; return `Zeile ${bi + 1} hat ${ZAHLWORT[has]} ${has === 1 ? 'Wort' : 'Wörter'}; richtig ${want === 1 ? 'ist ein Wort' : 'sind ' + ZAHLWORT[want]}.`; };
MODES.elfchen = (lv, rng, ctx) => {
  const plan = `<div style="display:flex;flex-direction:column;gap:1px">${B.ELF_BAUPLAN.map(([n, s], i) => row(`${num(i + 1)}${label(n === 1 ? '1 Wort:' : n + ' Wörter:', '', 'width:78px')}${label(s, '', 'font-weight:700')}`, 6)).join('')}</div>`;
  const zones = [];
  let keyLines = [];
  if (lv === 1) {
    const m = B.ELFCHEN[(vNo(ctx) - 1) % B.ELFCHEN.length];
    zones.push(zone('bauplan', plain(`${head('Ein Elfchen hat 11 Wörter in 5 Zeilen. So ist es gebaut:')}<div style="display:flex;gap:16px;align-items:center">${plan}<div style="margin-left:auto">${poem(m, 'data-lb-model="1"')}</div></div>`, '', 'l2-card l2-cream')));
    const p = B.ELF_PROMPT[(vNo(ctx) - 1) % B.ELF_PROMPT.length];
    const store = (lab, list) => row(`${label(lab, '', 'width:66px;font-size:13.5px')}${list.map((w) => tile(w)).join('')}`, 6);
    zones.push(grow(zone('schreiben', fillCard(`${head(`Schreibe ein Elfchen zur Farbe ${p.farbe}. Du kannst Wörter aus dem Kasten nehmen.`)}<div style="display:flex;gap:12px;align-items:center">${`<div data-dk-box style="line-height:0;flex-shrink:0">${pic(p.pic, 76)}</div>`}${col([store('Zeile 2:', p.z2), store('Zeile 3:', p.z3), store('Zeile 4:', p.z4), store('Zeile 5:', p.z5)].join(''), 3)}</div>${col([1, 2, 3, 4, 5].map((i) => row(`${num(i)}${i === 1 ? label(p.farbe, '', 'font-size:18px') : writeRow(IW - 40, 38)}`, 8)).join(''), 2, 'flex:1 1 auto;justify-content:space-evenly')}`, `data-lb-prompt="${p.farbe}"`))));
    keyLines = ['Das eigene Elfchen ist frei: 1, 2, 3, 4, 1 Wörter.'];
  } else {
    const m = B.ELFCHEN[(vNo(ctx) - 1 + (lv - 2) * 3) % B.ELFCHEN.length];
    const [bi, bt] = B.ELFCHEN_BAD[m[0]];
    const bad = m.slice(); bad[bi] = bt;
    const other = B.ELFCHEN[(vNo(ctx) + 1 + (lv - 2) * 3) % B.ELFCHEN.length];
    zones.push(zone('bauplan', plain(`${head('Der Bauplan eines Elfchens:')}${plan}`, '', 'l2-card l2-cream')));
    if (lv === 2) {
      // two poems: a whole model and the broken copy of another, in either order
      const pair = rng.next() < 0.5 ? [[other, true], [bad, false]] : [[bad, false], [other, true]];
      zones.push(zone('pruefen', plain(`${head('Welches Gedicht hält den Bauplan ein? Zähle die Wörter in jeder Zeile.')}<div style="display:flex;justify-content:space-around;align-items:flex-start">${pair.map(([pl, ok], i) => col(`${label('Gedicht ' + 'AB'[i], '', 'color:' + T.teal)}${poem(pl, `data-lb-poem="${ok ? 1 : 0}"`)}`, 2, 'align-items:center')).join('')}</div>${chipItem('p', pair.map(([, ok], i) => ['Gedicht ' + 'AB'[i], ok]), 'justify-content:center')}`)));
      keyLines = [`Gedicht ${'AB'[pair.findIndex((x) => x[1])]} hält den Bauplan ein. Gedicht ${'AB'[pair.findIndex((x) => !x[1])]} hält ihn nicht ein: ${zeileFalsch(bi, bt)}`];
    } else {
      zones.push(zone('pruefen', plain(`${head('In einer Zeile stimmt die Zahl der Wörter nicht. Welche Zeile ist es? Schreibe die Nummer.')}<div style="display:flex;align-items:center;gap:30px;justify-content:center">${col(bad.map((l, i) => row(`${num(i + 1)}<span class="lb-word" data-c3-verse="1" style="font-size:16px;line-height:21px">${esc(l)}</span>`, 8)).join(''), 2)}${row(`${label('Zeile:', '')}${keyBox('z', String(bi + 1), 38)}`, 8)}</div>`, 'data-lb-bad="1"')));
      keyLines = [`Zeile ${bi + 1}: „${bt}“. ${zeileFalsch(bi, bt)}`];
    }
    const p = B.ELF_PROMPT[(vNo(ctx) + lv) % B.ELF_PROMPT.length];
    const lab = lv === 2 ? `Schreibe ein Elfchen zur Farbe ${p.farbe}.` : 'Schreibe ein Elfchen zu einem Thema, das du dir aussuchst. Gib ihm eine Überschrift.';
    zones.push(grow(zone('schreiben', fillCard(`${head(lab)}<div style="display:flex;gap:12px;align-items:center;flex:1 1 auto">${lv === 2 ? `<div data-dk-box style="line-height:0;flex-shrink:0">${pic(p.pic, 70)}</div>` : ''}${col((lv === 3 ? [0, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5]).map((i) => row(i === 0 ? `${label('Überschrift:', '', 'width:90px')}${writeRow(IW - 100, 38)}` : `${num(i)}${i === 1 && lv === 2 ? label(p.farbe, '', 'font-size:18px') : writeRow(lv === 2 ? IW - 124 : IW - 40, 42)}`, 8)).join(''), 6)}</div>`, lv === 2 ? `data-lb-prompt="${p.farbe}"` : ''))));
    keyLines.push('Das eigene Elfchen ist frei: 1, 2, 3, 4, 1 Wörter.');
  }
  return { html: zones.join(''), meta: { aufgabe: lv === 1 ? 'Bauplan, Wortspeicher, eigenes Elfchen' : lv === 2 ? 'Bauplan prüfen, eigenes Elfchen' : 'falsche Zeile finden, eigenes Elfchen' }, extraPages: [teacherPage('Ein Elfchen schreiben', [
    { label: 'So arbeitet die Klasse', text: 'Ein Elfchen ist ein kurzes Gedicht aus elf Wörtern in fünf Zeilen: 1 Wort (eine Farbe oder Eigenschaft), 2 Wörter (ein Ding mit dieser Farbe), 3 Wörter (wo oder wie es ist), 4 Wörter (was ich denke oder tue, oft mit „ich“), 1 Wort (ein Abschluss). Es muss sich nicht reimen. Die Kinder zählen die Wörter jeder Zeile an den Fingern ab. Lassen Sie die Elfchen vortragen und zu einem Klassenbuch binden.' },
    teacherKey(keyLines)])] };
};

/* ================================================================ G3-984 Adjektive mit -ig und -lich (de-lit-9) */
const MODEL_ADJ = ['sonnig', 'freundlich'];
MODES.iglich = (lv, rng, ctx) => {
  const zones = [zone('regel', plain(`${head('Aus Nomen werden Adjektive: mit -ig oder -lich.')}${row(`${label('die Sonne → sonnig', '', 'color:' + T.coral)}${label(' · ', '')}${label('der Freund → freundlich', '', 'color:' + T.coral)}`, 6)}${small('Adjektive schreibst du klein.')}`, '', 'l2-card l2-cream'))];
  let keyLines = [];
  if (lv === 1) {
    // die Sonne → sonnig and der Freund → freundlich stand in the rule box: never asked
    const ig = B.IG_LICH.filter((x) => x[2] === 'ig' && !MODEL_ADJ.includes(x[1])), li = B.IG_LICH.filter((x) => x[2] === 'lich' && !MODEL_ADJ.includes(x[1]));
    let list = shuffleUnpatterned(rng, pickN(rng, ig, 4).concat(pickN(rng, li, 4)), (x) => x[2] === 'ig');
    const rows = list.map(([n, a, s], i) => `<div style="display:flex;align-items:center;gap:8px;min-height:46px" data-lb-iglich="${s}">${num(i + 1)}${label(n, '', 'width:96px;font-size:16px')}${label('→', '', 'width:20px')}<span class="lb-word" data-dk-box style="font-size:19px">${esc(a.slice(0, a.length - s.length))}</span><span class="lb-gap" style="min-width:40px"></span>${chipItem('a' + i, [['-ig', s === 'ig'], ['-lich', s === 'lich']], 'margin-left:auto')}</div>`).join('');
    zones.push(grow(zone('woerter', fillCard(`${head('Welche Endung passt? Kreise ein.')}${rows}`, 'data-lb-list="1"'))));
    keyLines = list.map(([n, a], i) => `${i + 1}. ${n} → ${a}`);
  } else if (lv === 2) {
    const keys = B.IG_LICH.filter((x) => B.IG_LICH_SATZ[x[1]] && !MODEL_ADJ.includes(x[1]));
    const list = shuffleUnpatterned(rng, pickN(rng, keys.filter((x) => x[2] === 'ig'), 3).concat(pickN(rng, keys.filter((x) => x[2] === 'lich'), 3)), (x) => x[2] === 'ig');
    const rows = list.map(([n, a], i) => { const [s1, s2] = B.IG_LICH_SATZ[a].split('____'); return `<div style="display:flex;align-items:flex-end;gap:6px;min-height:46px" data-lb-satz="${esc(a)}">${num(i + 1)}${wrap(esc(s1.trim()), 330, 15.5, 20)}${writeKey('a' + i, a, 150, 40)}${label(`${s2.trim()} (${n})`, '', 'font-size:15px')}</div>`; }).join('');
    zones.push(grow(zone('saetze', fillCard(`${head('Bilde aus dem Nomen in der Klammer ein Adjektiv und schreibe es in die Lücke.')}${rows}`, 'data-lb-saetze="1"'))));
    keyLines = list.map(([, a], i) => `${i + 1}. ${a}`);
  } else {
    const ig = B.VERLAENGERN.filter((x) => /ig$/.test(x[0]) && !MODEL_ADJ.concat(['hungrig']).includes(x[0])), li = B.VERLAENGERN.filter((x) => /lich$/.test(x[0]) && !MODEL_ADJ.includes(x[0]));
    const list = shuffleUnpatterned(rng, pickN(rng, ig, 3).concat(pickN(rng, li, 3)), (x) => /ig$/.test(x[0]));
    zones.push(zone('tipp', plain(`${head('Am Ende hörst du „ich“. Schreibst du g oder ch? Verlängere das Wort!')}${row(`${label('hungri?', '', 'color:' + T.coral)}${label('→ der hungrige Hund → also g:', '')}${label('hungrig', '', 'color:' + T.teal)}`, 6)}`, '', 'l2-card l2-cream')));
    const rows = list.map(([a, np], i) => { const stem = a.replace(/(g|ch)$/, ''); const art2 = np.split(' ')[0], noun = np.split(' ').slice(2).join(' '); return `<div style="display:flex;align-items:flex-end;gap:8px;min-height:46px" data-lb-verl="${esc(a)}">${num(i + 1)}<span class="lb-word" data-dk-box style="font-size:19px;width:120px">${esc(stem)}?</span>${label(art2, '', 'width:34px')}${writeRow(170, 40)}${label(noun, '', 'width:110px')}${label('also:', '')}${writeKey('v' + i, a.endsWith('ch') ? 'ch' : 'g', 64, 40)}</div>`; }).join('');
    zones.push(grow(zone('verlaengern', fillCard(`${head('Verlängere: Schreibe das Wort vor das Nomen. Schreibe dann g oder ch.')}${rows}`, 'data-lb-verlaengern="1"'))));
    keyLines = list.map(([a, np], i) => `${i + 1}. ${np} → ${a.endsWith('ch') ? 'ch' : 'g'} (${a})`);
  }
  return { html: zones.join(''), meta: { aufgabe: lv === 1 ? '-ig oder -lich' : lv === 2 ? 'Adjektiv im Satz' : 'g oder ch durch Verlängern' }, extraPages: [teacherPage('Adjektive mit -ig und -lich', [
    { label: 'So arbeitet die Klasse', text: 'Mit den Nachsilben -ig und -lich werden aus Nomen Adjektive: die Sonne → sonnig, der Freund → freundlich. Manchmal ändert sich der Selbstlaut (die Gefahr → gefährlich, die Angst → ängstlich). Am Wortende klingen -ig und -lich fast gleich, nach „ich“. Ob man g oder ch schreibt, hört man beim Verlängern: der hungrige Hund (g), die freundliche Frau (ch).' },
    teacherKey(keyLines)])] };
};

/* ================================================================ G3-985 Die Nomentreppe (de-lit-10) */
const treppe = (t, w = IW) => {
  const [art0, ...rest] = t.n.split(' '), noun = rest.join(' ');
  const step = (i, inner) => `<div style="display:flex;align-items:flex-end;gap:6px;margin-left:${i * 40}px;min-height:38px">${num(i + 1)}${inner}</div>`;
  return col([
    step(0, `${label(art0, '', 'font-size:18px')}${label(noun, '', 'font-size:18px;color:' + T.coral)}`),
    step(1, `${label(art0, '', 'font-size:18px')}${writeRow(150, 36)}${label(noun, '', 'font-size:18px;color:' + T.coral)}`),
    step(2, `${label(art0, '', 'font-size:18px')}${writeRow(150, 36)}${writeRow(150, 36)}${label(noun, '', 'font-size:18px;color:' + T.coral)}`),
  ].join(''), 2, `width:${w}px`);
};
MODES.nomentreppe = (lv, rng, ctx) => {
  const zones = [zone('regel', plain(`${head('Die Nomentreppe: Vor das Nomen passen immer mehr Wörter. Das Nomen bleibt am Ende stehen.')}${small('Vor ein Nomen passt ein Begleiter (der, die, das, ein, eine) und ein Adjektiv. Nomen schreibst du groß.')}`, '', 'l2-card l2-cream'))];
  let keyLines = [];
  const groupRows = (list, start, pfx) => list.map((g, i) => `<div style="display:flex;align-items:center;gap:8px;min-height:40px" data-lb-gruppe="${esc(g.w.join(' '))}">${num(start + i)}${chipItem(pfx + i, g.w.map((w, j) => [w, j === g.n]))}</div>`).join('');
  const fourGroups = () => shuffleUnpatterned(rng, [0, 1, 2, 3].map((p) => rng.pick(B.NOMENGRUPPE.filter((g) => g.n === p))), () => false);
  if (lv < 3) {
    const tr = pickN(rng, B.TREPPE, lv === 1 ? 1 : 2);
    zones.push(zone('treppe', plain(`${head('Baue die Treppe: Setze Adjektive aus dem Kasten ein.')}${tr.map((t) => `<div style="display:flex;gap:12px;align-items:center" data-lb-treppe="${esc(t.n)}"><div data-dk-box style="line-height:0;flex-shrink:0">${pic(t.pic, lv === 1 ? 84 : 58)}</div>${col(`${row(t.adj.map((a) => tile(a)).join(''), 6)}${treppe(t, IW - 100)}`, 3)}</div>`).join('')}`)));
    const gs = fourGroups();
    const half = 2;
    zones.push(grow(zone('gruppen', fillCard(`${head('Welches Wort ist das Nomen? Kreise es ein. Schreibe zwei Sätze richtig ab.')}<div style="display:flex;flex-direction:column;justify-content:space-evenly;flex:1 1 auto;gap:4px">${groupRows(gs.slice(0, half), 1, 'g')}${groupRows(gs.slice(half), half + 1, 'h')}</div>${writeRows(2, IW, 42, 4)}`, 'data-lb-gruppen="1"'))));
    keyLines = tr.map((t) => `Treppe: ${t.n} (Adjektive frei, z. B. ${t.adj.slice(0, 2).join(', ')})`).concat(gs.map((g, i) => `${i + 1}. ${g.w.map((w, j) => (j === g.n || j === 0 ? w[0].toUpperCase() + w.slice(1) : w)).join(' ')}.`));
  } else {
    const ss = pickN(rng, B.ABSTRAKT, 3);
    const rows = ss.map((x, i) => { const ws = x.s.replace(/\.$/, '').split(' '); return `<div style="display:flex;align-items:flex-start;gap:8px" data-lb-abstrakt="${esc(x.s)}">${num(i + 1)}${multi('s' + i, ws.map((w) => [w, x.n.includes(w)]), `width:${IW - 40}px`)}</div>`; }).join('');
    zones.push(zone('saetze', plain(`${head('Hier ist alles klein geschrieben. Kreise alle Nomen ein. Achtung: Auch Gefühle und Gedanken können Nomen sein (die Freude).')}${rows}`, 'data-lb-saetze="1"')));
    zones.push(grow(zone('treppe', fillCard(`${head('Baue eine Nomentreppe mit einem Gefühl. Finde eigene Adjektive.')}${treppe({ n: ['die Freude', 'der Mut', 'die Angst', 'die Wut'][(vNo(ctx) - 1) % 4] }, IW)}${head('Schreibe einen Satz mit deiner längsten Stufe.')}${writeRows(2, IW, 42, 4)}`))));
    keyLines = ss.map((x, i) => `${i + 1}. ${x.n.join(', ')}`).concat(['Treppe und Satz: frei.', 'Hinweis: Das erste Wort jedes Satzes wird auch großgeschrieben.']);
  }
  return { html: zones.join(''), meta: { aufgabe: lv === 1 ? 'eine Treppe, Nomen erkennen' : lv === 2 ? 'zwei Treppen, Nomen erkennen' : 'Nomen im Satz, eigene Treppe' }, extraPages: [teacherPage('Die Nomentreppe', [
    { label: 'So arbeitet die Klasse', text: 'Mit der Nomentreppe prüfen die Kinder, ob ein Wort ein Nomen ist: Sie setzen einen Begleiter davor und dann ein, zwei Adjektive (der Ball – der bunte Ball – der bunte runde Ball). Das Nomen rückt dabei immer weiter nach rechts und bleibt am Ende stehen. Wer die Treppe bauen kann, hat ein Nomen gefunden und schreibt es groß. Auch Wörter für Gefühle und Gedanken (die Freude, der Mut) lassen sich so prüfen.' },
    teacherKey(keyLines)])] };
};

/* ================================================================ G3-986 Sprachen vergleichen (de-lit-11) */
MODES.sprachen = (lv, rng, ctx) => {
  const langs = lv === 1 ? B.SPRACHEN.slice(0, 2) : B.SPRACHEN;
  const n = lv === 2 ? 5 : 4;
  const list = pickN(rng, B.WORTVERGLEICH, n);
  const famW = lv === 3 ? 120 : 0;
  const cw = Math.floor((IW - 150 - famW) / langs.length);
  const stores = langs.map(([k, name]) => { let o; for (let t = 0; t < 100; t++) { o = rng.shuffle(list.map((x) => x[k])); if (o.some((w, i) => w !== list[i][k])) break; } return row(`${label(name + ':', '', 'width:118px;font-size:14px')}${o.map((w) => tile(w)).join('')}`, 6); }).join('');
  const hdr = `<div style="display:flex;gap:4px;align-items:center"><div style="width:146px">${label('Deutsch', '', 'color:' + T.teal)}</div>${langs.map(([, name]) => `<div style="width:${cw - 4}px">${label(name, '', 'color:' + T.teal + ';font-size:14px')}</div>`).join('')}${lv === 3 ? `<div style="width:${famW - 4}px">${label('meine Sprache', '', 'color:' + T.teal + ';font-size:13px')}</div>` : ''}</div>`;
  const rows = list.map((x, i) => `<div style="display:flex;gap:4px;align-items:center" data-lb-wort="${esc(x.de)}"><div style="width:146px;display:flex;align-items:center;gap:6px"><div data-dk-box style="line-height:0;flex-shrink:0">${pic(x.pic, 52)}</div>${label(x.de, '', 'font-size:17px')}</div>${langs.map(([k]) => writeKey(`w${i}${k}`, x[k], cw - 10, 40, 'margin-right:6px')).join('')}${lv === 3 ? writeRow(famW - 10, 40) : ''}</div>`).join('');
  const zones = [zone('woerter', plain(`${head('Diese Wörter bedeuten dasselbe wie die deutschen Wörter:')}${stores}`, 'data-lb-stores="1"', 'l2-card l2-cream'))];
  zones.push(grow(zone('tabelle', fillCard(`${head('Schreibe jedes Wort in die richtige Zeile. Vergleiche: Was ist gleich, was ist anders?')}${hdr}${rows}`, 'data-lb-tabelle="1"'))));
  zones.push(lv === 3 ? (zone('vergleich', plain(`${head('Welche Wörter sehen in allen Sprachen fast gleich aus? Was fällt dir auf?')}${writeRows(2, IW, 40, 4)}${small('In der letzten Spalte schreibst du das Wort in deiner Familiensprache, wenn du eine hast.')}`))) : zone('frage', plain(small(lv === 1 ? 'Sprich die Wörter laut. Was klingt fast wie im Deutschen?' : 'Englisch, Niederländisch und Schwedisch sind mit dem Deutschen verwandt. Darum klingen viele Wörter ähnlich.'))));
  return { html: zones.join(''), meta: { woerter: list.map((x) => x.de), aufgabe: lv === 1 ? 'zwei Sprachen' : lv === 2 ? 'drei Sprachen' : 'drei Sprachen und Familiensprache' }, extraPages: [teacherPage('Sprachen vergleichen: ein Wort in vielen Sprachen', [
    { label: 'So arbeitet die Klasse', text: 'Englisch, Niederländisch und Schwedisch sind mit dem Deutschen verwandt (germanische Sprachen). Darum sehen viele Alltagswörter ähnlich aus: Haus – house – huis – hus. Die Kinder ordnen die Wörter aus dem Kasten zu, indem sie Buchstaben vergleichen. Kinder mit einer anderen Familiensprache sind hier Fachleute: Lassen Sie sie ihre Wörter vorstellen und vergleichen (manche Sprachen sind nur weit entfernt oder gar nicht mit dem Deutschen verwandt, dort sehen die Wörter ganz anders aus, zum Beispiel Französisch: Maus – souris, Türkisch: Maus – fare).' },
    teacherKey(list.map((x, i) => `${i + 1}. ${x.de}: ${langs.map(([k, nm]) => `${nm} ${x[k]}`).join(', ')}`))])] };
};

module.exports = { MODES };
