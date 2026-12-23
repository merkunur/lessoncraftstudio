/**
 * lit-de-c4-2.js — the Klasse-2 pages of Batch DE-LIT-C4 (2026-12-17): G2-916 … G2-931 (G2-921 is the read-cover-write
 * mode of lit-de-c4-k.js). Words, texts and facts: data/literacy/lit-de-c4-2.js. Every closed item carries a calc the gate
 * recomputes from the bank (sort:<BANK>:<row>, or a mode-own model).
 */
'use strict';
const KIT = require('./lit-de-c2-kit.js');
const ART2 = require('./lit-de-c2-art.js');
const ART = require('./lit-de-c4-art.js');
const X = require('./lit-de-c4-parts.js');
const D = require('../../data/literacy/lit-de-c4-2.js');

const { W, K, esc } = KIT;
const { take, sec, col, done, note, cardText, P } = X;
const RED = '#B5432F', INK = '#2E2A26', GREY = '#8A8276';
const tickBox = () => `<div style="width:64px;display:flex;justify-content:center">${K.L2A.tickBox(22)}</div>`;
/** an open table: a head of column names, rows of a label and empty tick boxes (nothing marked; what counts goes to the teacher) */
function openTicks(labels, cols, lw = W - 32 - cols.length * 72) {
  const head = `<div style="display:flex;align-items:flex-end;gap:8px;min-height:30px"><div style="width:${lw}px"></div>${cols.map((c) => `<div style="width:64px;text-align:center;font-family:'Nunito',sans-serif;font-weight:800;font-size:13px;line-height:15px">${esc(c)}</div>`).join('')}</div>`;
  const rows = labels.map((l) => `<div data-lc-open="1" style="display:flex;align-items:center;gap:8px;min-height:40px;border-top:1.5px solid #C8BFAE">${KIT.sent(l, lw)}${cols.map(tickBox).join('')}</div>`).join('');
  return KIT.cardAuto(head + rows, 'padding:4px 14px;gap:0');
}
/** a small labelled box of lines (a plan or a card the child fills) */
const field = (label, counts, lw = 150) => X.openRow(label, counts, lw);
const sortCalc = (bank, q) => `sort:${bank}:${q}`;
const vert = (rng, rows) => X.mc(rng, rows, { kind: 'tick', vertical: true });

/* ================================================================ G2-916 talking about my learning */
function lernen(lv, rng) {
  const o = [];
  const n = lv === 1 ? 6 : lv === 2 ? 4 : 3;
  o.push(sec('Was sagen die Kinder? Kreuze an.', () => X.sortRows(rng, D.LEARN.map((r) => ({ q: r[0], c: r[1], calc: sortCalc('LEARN', r[0]) })), D.LEARN_COLS, n, { colW: 92, plain: (r) => !D.SIGNALS.LEARN.re.test(r.q) })));
  if (lv >= 2) o.push(sec('Was hilft beim Üben? Kreuze an.', () => vert(rng, take(rng, D.WAYS, 1).map((w) => [w[0], w[1], w[2], undefined, `way:${w[0]}`]))));
  if (lv === 2) {
    o.push(sec('Meine Lernlandkarte: Was kannst du schon? Kreuze an.', openTicks(take(rng, D.MAP2, 2), ['kann ich schon', 'übe ich noch'])));
    KIT.note('Lernlandkarte: Jedes Kreuz zählt; es zeigt, wie das Kind sich selbst einschätzt, und wird nicht bewertet.');
  }
  if (lv === 3) {
    o.push(sec('Schau auf deine letzte Übung zurück.', col([field('Das hat mir geholfen:', 'Rückblick: Ein Hilfsmittel oder ein Übeweg, der dem Kind geholfen hat (Kartei, Partner, Silbenschwingen, Hörbuch …).'), field('Das übe ich als Nächstes:', 'Nächster Schritt: Ein Ziel, das zu dem passt, was das Kind noch übt.')], 6)));
  }
  if (lv === 1) o.push(sec('Was kannst du schon gut?', field('Ich kann schon', 'Aufgabe 2: Ein Satz über etwas, das das Kind schon kann; jede ehrliche Antwort zählt.', 130)));
  o.push(KIT.fill('write', 'Was übst du noch? Was hilft dir dabei?', 'Das freie Feld: Ein Satz, was das Kind noch übt, und womit es übt.', 70));
  return done(o, 'Über mein Lernen sprechen', 'Die Kinder unterscheiden, was sie schon können, was sie noch üben und was ihnen beim Lernen geholfen hat, und wählen zu einer Schwierigkeit einen Übeweg, der wirklich hilft.', 'Lassen Sie die Kinder ihre Sätze im Sitzkreis vorlesen: „Ich kann schon …“, „Ich übe noch …“, „Mir hat … geholfen.“ Die Satzanfänge hängen an der Tafel.');
}

/* ================================================================ G2-917 my practice plan */
function misspell(rng, w) {
  for (let t = 0; t < 20; t++) {
    const i = rng.int(1, w.length - 2);
    const v = rng.int(0, 1) ? w.slice(0, i) + w.slice(i + 1) : w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2);
    if (v !== w && v.length > 1) return v;
  }
  return w.slice(0, -1);
}
function planCard(rng, kid, goal) {
  const k = rng.int(2, 4), days = take(rng, D.DAYS, k), res = rng.int(5, 9);
  const dayRow = D.DAYS.map((d) => `<div style="width:44px;display:flex;flex-direction:column;align-items:center;gap:2px"><span style="font-family:'Nunito',sans-serif;font-weight:800;font-size:14px">${d}</span><div data-lc-day="${days.includes(d) ? 1 : 0}" style="width:26px;height:26px;border:2px solid ${INK};border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;color:#146B5E">${days.includes(d) ? '✓' : ''}</div></div>`).join('');
  const line = (a, b) => `<div style="display:flex;gap:10px;align-items:center;min-height:30px"><div style="width:150px;font-family:'Nunito',sans-serif;font-weight:800;font-size:15px">${a}</div>${b}</div>`;
  const html = `<div data-lc-plan="${esc(goal[0])}" data-lc-res="${res}">` + `<div class="l2-head" data-dk-box style="font-size:17px;line-height:21px">${esc(X.gen(kid))} Übeplan</div>` +
    line('Mein Ziel:', KIT.sent(goal[0], W - 200)) + line('So übe ich:', KIT.sent(goal[1].replace(/^mit /, 'mit ').replace(/^./, (c) => c.toUpperCase()) + '.', W - 200)) +
    line('Hier habe ich geübt:', `<div style="display:flex;gap:6px">${dayRow}</div>`) + line('Mein Ergebnis:', KIT.sent(`Am Ende der Woche: ${goal[3][0].replace('{n}', res)}`, W - 200)) + '</div>';
  return { html: KIT.cardAuto(html, 'padding:8px 14px;gap:2px'), k, res };
}
function uebeplan(lv, rng) {
  const o = [];
  const kid = rng.pick(D.KIDS), gi = rng.int(0, D.GOALS.length - 1), goal = D.GOALS[gi];
  const pc = planCard(rng, kid, goal);
  o.push(sec(`Lies ${X.gen(kid)} Übeplan.`, pc.html));
  const qs = [];
  if (lv === 1) qs.push(() => vert(rng, [[`Was ist ${X.gen(kid)} Ziel?`, goal[0], take(rng, D.GOALS.filter((g, i) => i !== gi).map((g) => g[0]), 2), undefined, 'plangoal']]));
  qs.push(() => col([...(lv <= 2 ? [X.boxRow(KIT.sent(`An wie vielen Tagen hat ${kid} geübt?`, W - 120), pc.k, 'plandays')] : []), ...(lv >= 2 ? [X.boxRow(KIT.sent(goal[3][1].replace('{kid}', kid), W - 120), 10 - pc.res, 'planrest')] : [])], 6));
  o.push(sec('Beantworte die Fragen.', () => col(qs.map((f) => f()), 6)));
  if (lv === 2) o.push(sec('Ein anderes Ziel: Womit übt man dafür? Kreise ein.', () => X.mc(rng, take(rng, D.GOALS.filter((g, i) => i !== gi), 1).map((g) => [g[0], g[1], g[2], undefined, `goalway:${g[0]}`]), { kind: 'chip', vertical: true })));
  if (lv === 3) {
    const words = take(rng, D.COPY_WORDS, 5);
    let e1 = rng.int(0, 3), e2 = rng.int(0, 3);
    while (e1 === e2) e2 = rng.int(0, 3);
    const copyRow = (week, e) => {
      const bad = new Set(take(rng, [0, 1, 2, 3, 4], e));
      return `<div data-lc-week="${week}" style="display:flex;gap:10px;align-items:center;min-height:34px"><div style="width:90px;font-family:'Nunito',sans-serif;font-weight:800;font-size:15px">Woche ${week}:</div>${words.map((w, i) => { const c = bad.has(i) ? misspell(rng, w) : w; return `<span data-lc-copy="${esc(w)}|${esc(c)}" style="font-family:'Nunito',sans-serif;font-weight:700;font-size:16px;min-width:84px">${esc(c)}</span>`; }).join('')}</div>`;
    };
    const head = `<div style="display:flex;gap:10px;align-items:center;min-height:34px"><div style="width:90px;font-family:'Nunito',sans-serif;font-weight:800;font-size:15px">Wörter:</div>${words.map((w) => `<span style="font-family:'Nunito',sans-serif;font-weight:900;font-size:16px;min-width:84px;color:#146B5E">${esc(w)}</span>`).join('')}</div>`;
    o.push(sec(`${kid} hat dieselben Wörter in zwei Wochen abgeschrieben. Vergleiche.`, () => KIT.cardAuto(head + copyRow(1, e1) + copyRow(2, e2), 'padding:6px 14px;gap:0') +
      `<div style="height:6px"></div>` + col([X.boxRow(KIT.sent(`Wie viele Fehler hat ${kid} in Woche 1 gemacht?`, W - 120), e1, 'errs:1'), KIT.cardAuto(`<div style="display:flex;align-items:center;gap:12px">${KIT.sent('In welcher Woche waren es weniger Fehler?', 300)}<div style="margin-left:auto">${KIT.pick(['Woche 1', 'Woche 2'], e1 < e2 ? 0 : 1, { kind: 'chip', gap: 10, calc: 'fewer' })}</div></div>`, 'padding:6px 14px')], 6)));
    KIT.note('Vergleich: Das Kind vergleicht jedes abgeschriebene Wort Buchstabe für Buchstabe mit dem Wort oben; ein falsch geschriebenes Wort ist ein Fehler.');
  }
  o.push(KIT.fill('write', 'Mein Übeplan: Schreib dein Ziel und wie du dafür übst.', 'Das freie Feld: Ein Ziel, das das Kind selbst gewählt hat, und ein Übeweg, der dazu passt (Kartei, Partner, Spiel, Hörbuch …); jede ehrliche Angabe zählt.', 80));
  return done(o, 'Mein Übeplan', 'Die Kinder lesen einen Übeplan mit Ziel, Übeweg, Übetagen und Ergebnis, wählen zu einem Ziel den passenden Übeweg und legen einen eigenen Übeplan für eine Woche an.', 'Hängen Sie den Übeplan der Kinder sichtbar auf und lassen Sie sie täglich ein Häkchen setzen. Am Freitag tragen sie ihr Ergebnis ein und vergleichen es mit dem Ziel.');
}

/* ================================================================ G2-918 feedback: praise, tip, writing goal */
/** the part Paul's story lacks turns with the copy (1: the place, 2: who speaks, 3: the end, …), so two copies of a
 *  level never lack the same part */
function story(rng, variant) {
  const parts = ['wo', 'rede', 'ende'], v = Number(variant) || 0;
  const s = rng.pick(D.STORIES), m = v > 0 ? parts[(v - 1) % 3] : rng.pick(parts);
  const sents = [s.wer, ...(m === 'wo' ? [] : [s.wo]), s.was, m === 'rede' ? s.rede[1] : s.rede[0], ...(m === 'ende' ? [] : [s.ende])];
  return { s, m, sents };
}
function rueckmeldung(lv, rng, ctx = {}) {
  const o = [];
  if (lv === 1) o.push(sec('Lob, Tipp oder verletzend? Kreuze an.', () => X.sortRows(rng, D.FB.map((r) => ({ q: r[0], c: r[1], calc: sortCalc('FB', r[0]) })), D.FB_COLS, 5, { colW: 92 })));
  if (lv === 1) o.push(sec('Wie fragst du, und wie antwortest du? Kreuze an.', () => vert(rng, D.FB_ASK.map((r) => [r[0], r[1], r[2], undefined, `bank:FB_ASK:${r[0]}`]))));
  if (lv >= 2) {
    const st = story(rng, ctx.seedVariant || ctx.variant);
    o.push(sec(`Lies Pauls Geschichte „${st.s.titel}“.`, `<div data-lc-story="${esc(st.s.titel)}" data-lc-missing="${st.m}">${P.textCard('', st.sents)}</div>`));
    const rows = D.STORY_CHECK.filter(([part]) => part !== 'wer').map(([part, text]) => ({ q: text, c: part === st.m ? 1 : 0, calc: `story:${part}` }));
    o.push(sec('Was ist in Pauls Geschichte gelungen? Kreuze an.', () => P.sortTable(rng.shuffle(rows), ['ja', 'nein'], { colW: 70 })));
    if (lv === 2) o.push(sec('Welcher Tipp passt zu Pauls Geschichte? Kreuze an.', () => vert(rng, [['Mein Tipp für Paul:', D.STORY_TIP[st.m], Object.keys(D.STORY_TIP).filter((k) => k !== st.m).map((k) => D.STORY_TIP[k]), undefined, 'tip']])));
  }
  if (lv === 3) {
    o.push(sec('Mein Schreibziel: Kreuze eins an.', openTicks(D.WRITE_GOALS.slice(0, 3), ['mein Ziel'])));
    KIT.note('Schreibziel: Das Kind kreuzt ein Ziel an; jedes Ziel zählt, wenn das Kind es im Anfang danach auch umsetzt.');
  }
  o.push(KIT.fill('write', lv === 3 ? 'Schreib den Anfang einer Geschichte und achte auf dein Ziel.' : 'Schreib ein Lob und einen Tipp für ein Kind aus deiner Klasse.', lv === 3 ? 'Das freie Feld: Zwei, drei Sätze, die das angekreuzte Schreibziel einlösen.' : 'Das freie Feld: Ein freundliches Lob und ein Tipp, der sagt, was das Kind beim nächsten Mal tun kann; nichts Verletzendes.', 70));
  return done(o, 'Rückmeldung: Lob, Tipp und Schreibziel', 'Die Kinder unterscheiden Lob, hilfreichen Tipp und verletzende Bemerkung, prüfen an einer Geschichte, was gelungen ist, wählen den passenden Tipp und setzen sich ein Schreibziel.', 'Üben Sie das Rückmelden in Paaren mit den Satzanfängen „Mir hat gefallen …“ und „Mein Tipp: …“. Wer eine Rückmeldung bekommt, sagt „Danke“.');
}

/* ================================================================ G2-919 fair copy */
const fairOf = (m, keepWrong, dropIns) => m.replace(/\{([^|}]*)\|([^}]*)\}/g, (a, w, r) => (keepWrong ? w : r)).replace(/\[([^\]]*)\]/g, (a, w) => (dropIns ? '' : w)).replace(/\s+/g, ' ').replace(/\s+\./g, '.').trim();
/** a fair copy with the inserted words at the wrong place (before the last word, or after the first when they belong before the last) */
/** a fair copy in which only one of two corrections was made (k = the correction left out) */
const fairHalf = (m, k) => { let i = 0; return fairOf(m.replace(/\{([^|}]*)\|([^}]*)\}/g, (a, w, r) => (i++ === k ? w : r))); };
function fairMoved(m) {
  const ins = (/\[([^\]]*)\]/.exec(m) || [])[1]; const base = fairOf(m, false, true).replace(/\.$/, '').split(' ');
  const right = fairOf(m); let at = base.length - 1; let cand = base.slice(0, at).concat([ins], base.slice(at)).join(' ') + '.';
  if (cand === right) { at = 1; cand = base.slice(0, at).concat([ins], base.slice(at)).join(' ') + '.'; }
  return cand;
}
const caret = `<svg width="12" height="12" viewBox="0 0 12 12" style="vertical-align:top"><path d="M1 11 L6 2 L11 11" fill="none" stroke="${RED}" stroke-width="2.4"/></svg>`;
const markedHtml = (m) => esc(m).replace(/\{([^|}]*)\|([^}]*)\}/g, (a, w, r) => `<s style="color:${GREY}">${w}</s><span style="color:${RED};font-weight:900"> ${r}</span>`).replace(/\[([^\]]*)\]/g, (a, w) => `${caret}<span style="color:${RED};font-weight:900">${w}</span>`);
function reinschrift(lv, rng) {
  const o = [];
  // level 3 reads sentences with two corrected words and an inserted one (MARKED3); levels 1 and 2 one of each
  const n = lv === 2 ? 4 : 3, ms = take(rng, lv === 3 ? D.MARKED3 : D.MARKED, n);
  o.push(sec('So sieht der verbesserte Satz sauber aus. Kreuze an.', () => P.mcCards(rng, ms.map((m) => ({ pre: `<div data-lc-marked="${esc(m)}" style="font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;line-height:26px">${markedHtml(m)}</div>`, q: null, r: fairOf(m), w: [lv === 3 ? fairHalf(m, rng.int(0, 1)) : fairOf(m, true), rng.int(0, 1) ? fairOf(m, false, true) : fairMoved(m)], calc: 'fair' })), { kind: 'tick', vertical: true })));
  KIT.note('Zeichen im Satz: Durchgestrichen ist das falsche Wort, rot daneben das richtige; das rote Dach zeigt ein Wort, das eingefügt wird. Richtig ist nur die Abschrift mit allen Verbesserungen.');
  if (lv <= 2) o.push(KIT.fill('write', lv === 1 ? 'Schreib den ersten verbesserten Satz sauber ab.' : 'Schreib zwei verbesserte Sätze sauber ab.', 'Das freie Feld: Die verbesserten Sätze ohne Fehler, sauber, mit Abstand zwischen den Wörtern, Großbuchstabe am Anfang und Punkt am Ende.', 70));
  else {
    o.push(sec('Male ein Bild zu einem Satz.', KIT.draw(W, 100, '', 'Bild: Passt zu einem der Sätze.')));
    o.push(KIT.fill('write', 'Schreib alle drei verbesserten Sätze als Reinschrift mit einer Überschrift.', 'Das freie Feld: Eine Überschrift und die drei verbesserten Sätze, fehlerfrei, sauber und gut lesbar; die Überschrift steht oben in der Mitte.', 90));
  }
  return done(o, 'Reinschrift', 'Die Kinder lesen Überarbeitungszeichen (durchgestrichen und verbessert, eingefügtes Wort), erkennen die richtige Reinschrift und übertragen den verbesserten Text sauber und fehlerfrei.', 'Zeigen Sie an der Tafel, wie ein Satz verbessert und dann sauber abgeschrieben wird. Die Reinschrift kann ins Klassenbuch oder an die Wand.');
}

/* ================================================================ G2-920 practising learning words */
function variants(rng, w) {
  const out = new Set();
  for (let t = 0; t < 40 && out.size < 2; t++) { const v = misspell(rng, w); if (v !== w && v.toLowerCase() !== w.toLowerCase()) out.add(v); }
  return [...out];
}
function lernwoerter(lv, rng) {
  const o = [];
  if (lv === 1) o.push(sec('So schreibst du richtig ab. Nummeriere die Schritte.', () => P.orderCards(rng, D.COPY_STEPS, { calcPrefix: 'copy' })));
  if (lv === 1) {
    const ws = take(rng, D.LEARN_WORDS, 3);
    o.push(sec('Welche Abschrift ist richtig? Kreise ein.', () => X.mc(rng, ws.map((w) => [`Lernwort: ${w}`, w, variants(rng, w), undefined, `copyw:${w}`]), { layout: 'row' })));
  }
  if (lv >= 2) {
    const rows = []; Object.entries(D.STRAT).forEach(([c, ws], i) => ws.forEach((w) => rows.push({ q: w, c: i, calc: `strat:${w}` })));
    o.push(sec('Wie schreibst du das Wort richtig? Kreuze die Strategie an.', () => X.sortRows(rng, rows, ['Silben schwingen', 'verlängern', 'merken'], lv === 2 ? 5 : 6, { colW: 100 })));
  }
  if (lv === 2) o.push(sec('So geht das Partnerdiktat. Kreuze an.', () => vert(rng, D.PD_RULES.map((r) => [r[0], r[1], r[2], undefined, `bank:PD_RULES:${r[0]}`]))));
  if (lv === 3) o.push(sec('Deine Fehlerwörter: Kreise die richtige Schreibung ein.', () => X.mc(rng, take(rng, D.MISTAKES, 3).map((m) => [`Du hast geschrieben: ${m[0]}`, m[1], [m[0], m[2][0]], undefined, `mist:${m[1]}`]), { layout: 'row' })));
  o.push(KIT.fill('write', lv === 3 ? 'Schreib eine Karteikarte: ein Fehlerwort richtig und einen Satz damit.' : 'Schreib drei Lernwörter sauber ab.', lv === 3 ? 'Das freie Feld: Das Wort richtig geschrieben und ein Satz, in dem es richtig steht.' : 'Das freie Feld: Drei Lernwörter von dieser Seite, Buchstabe für Buchstabe richtig.', 64));
  KIT.note('Strategien: Silben schwingen (jede Silbe deutlich sprechen und mitschreiben), verlängern (Hund – Hunde, dann hört man das d), merken (Wörter mit V, x, chs oder Dehnungs-h muss man sich merken).');
  return done(o, 'Lernwörter üben', 'Die Kinder üben Lernwörter mit dem Abschreiben in fünf Schritten und mit dem Partnerdiktat, ordnen Wörter einer Rechtschreibstrategie zu und verbessern ihre Fehlerwörter.', 'Jedes Kind führt eine Lernwörterkartei. Das Partnerdiktat ist eine feste Übung: einer diktiert, einer schreibt, dann wird gewechselt und gemeinsam verglichen.');
}

/* ================================================================ G2-922 before reading */
function formHtml(f) {
  const body = typeof f[1] === 'string' ? `<div style="font-family:'Nunito',sans-serif;font-size:14px;line-height:18px;color:${INK}">${esc(f[1])}</div>` :
    `<table style="border-collapse:collapse;font-family:'Nunito',sans-serif;font-size:13px">${f[1].map((r) => `<tr>${r.map((c) => `<td style="border:1.5px solid ${GREY};padding:1px 8px">${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`;
  return `<div style="width:${W - 28 - 3 * 92 - 8}px"><div style="font-family:'Baloo 2',cursive;font-weight:800;font-size:16px;line-height:20px">${esc(f[0])}</div>${body}</div>`;
}
/** guess from heading and picture: the child writes its own guess (open), reads the text, answers questions on it
 *  (level 2 one, level 3 two) and ticks whether the guess was right (open: either tick can be true) */
function guessBlock(rng, g, nQ = 1) {
  const qs = [g.q, g.q2].slice(0, nQ);
  return [
    sec(`Schau Überschrift und Bild an: „${g.h}“. Was vermutest du?`, () => { KIT.note(`Vermutung: Jede Vermutung, die zu Überschrift und Bild passt, zählt (z. B. „${g.r}“).`); return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:10px">${KIT.fig(g.pic, 56)}${KIT.sent('Ich vermute:', 110)}${KIT.write(1, W - 32 - 56 - 110 - 20, null, 38)}</div>`, 'padding:4px 14px'); }),
    sec(`Lies den Text. Beantworte ${nQ > 1 ? 'die Fragen' : 'die Frage'} und prüfe deine Vermutung.`, () => P.textCard(g.h, [g.text], { numbered: false }) + '<div style="height:2px"></div>' + X.mc(rng, qs.map((q, i) => [q[0], q[1], q[2], undefined, `gq:${g.h}|${i}`]), { layout: 'row' }) + openTicks(['Meine Vermutung'], ['stimmte', 'stimmte nicht'])),
    () => KIT.note('Vermutung geprüft: Beide Kreuze zählen, wenn sie zum Vergleich von Vermutung und Text passen.'),
  ].map((x) => (typeof x === 'function' ? (x(), '') : x)).filter(Boolean);
}
function vordem(lv, rng) {
  const o = [];
  const n = lv === 1 ? 5 : 2;
  if (lv <= 2) o.push(sec('Was ist das für ein Text? Kreuze an.', () => X.sortRows(rng, D.FORMS.map((f) => ({ html: formHtml(f), c: f[2], calc: sortCalc('FORMS', f[0]) })), D.FORM_COLS, n, { colW: 92 })));
  if (lv >= 2) o.push(...guessBlock(rng, rng.pick(D.GUESS), lv === 2 ? 1 : 2)); // L2: one question on the text, L3: two
  if (lv === 3) o.push(sec('Wo liest du gut? Kreuze an.', () => KIT.cardAuto(X.picPick(rng, ['@buecherei', 'in der Leseecke'], [['@laerm', 'in der lauten Ecke'], ['@lautsprecher-nah', 'direkt neben der Musik']], rng.int(0, 2), { size: 60, calc: 'quiet' }), 'padding:6px 14px;align-items:center')));
  o.push(KIT.fill('write', lv === 1 ? 'Welchen Text möchtest du lesen? Schreib, warum.' : 'Was erwartest du von einem neuen Buch? Schreib einen Satz.', lv === 1 ? 'Das freie Feld: Ein Text von der Seite und ein Grund („weil …“).' : 'Das freie Feld: Ein Satz, was das Kind vom Lesen erwartet (spannend, Neues erfahren, lachen …).', 70));
  return done(o, 'Vor dem Lesen', 'Vor dem Lesen erkennen die Kinder an Überschrift, Bild und Aussehen, ob ein Text eine Geschichte, ein Sachtext oder eine Tabelle ist, vermuten, worum es geht, und prüfen die Vermutung beim Lesen.', 'Decken Sie vor dem Lesen den Text ab und zeigen Sie nur Überschrift und Bild. Die Kinder sagen ihre Vermutung, lesen dann und prüfen: Stimmte sie?');
}

/* ================================================================ G2-923 clearing up unclear words */
function unclearText(u) {
  let h = esc(u.s);
  for (const [w] of u.words) h = h.replace(new RegExp(`(^|[^A-Za-zÄÖÜäöüß])(${w})(?=[^A-Za-zÄÖÜäöüß]|$)`), (a, b, c) => `${b}<b data-lc-mark="${esc(c)}" style="font-weight:900;background:#FBE7A6;padding:0 2px">${c}</b>`);
  return KIT.cardAuto(`<div class="l2-head" data-dk-box style="font-size:17px;line-height:21px">${esc(u.t)}</div><div style="display:flex;gap:14px;align-items:center">${K.text(h, W - 32 - 100, 16, 24)}${KIT.fig(u.pic[0], 84)}</div>`, 'padding:8px 14px');
}
function unclearBlock(rng, u, withMean = true) {
  return sec(`Lies „${u.t}“. Wie klärst du die markierten Wörter?`, () => unclearText(u) + '<div style="height:6px"></div>' +
    P.sortTable(P.mixRows(rng, u.words.map(([w, c]) => ({ q: w, c, calc: `unclear:${u.t}|${w}` })), (r) => r.c === 0), D.UNCLEAR_COLS, { colW: 100 }) + (withMean ? '<div style="height:6px"></div>' +
    X.mc(rng, [[`Was bedeutet „${u.mean[0]}“?`, u.mean[1], u.mean[2], undefined, `mean:${u.t}`]], { kind: 'tick', vertical: true }) : ''));
}
function unklar(lv, rng) {
  const o = [];
  // L1 sorts the ways of clearing; L2 adds what the word means; L3 adds the child's own word
  o.push(unclearBlock(rng, rng.pick(D.UNCLEAR), lv >= 2));
  if (lv === 3) o.push(sec('Ein Wort, das du nicht verstanden hast:', col([field('Das Wort:', 'Eigenes Wort: Ein Wort aus einem Text, den das Kind gerade liest.'), field('So kläre ich es:', 'Klären: aus dem Satz, aus dem Bild oder durch Nachfragen; jede passende Möglichkeit zählt.')], 6)));
  if (lv <= 2) o.push(KIT.fill('write', 'Wen kannst du fragen, wenn du ein Wort nicht verstehst?', 'Das freie Feld: Eine Person oder ein Ort zum Nachfragen (Lehrkraft, Lesepartner, Eltern, Kinderlexikon).', 70));
  KIT.note('Klären: „aus dem Satz“ heißt, der Text erklärt das Wort selbst (mit „also“, „das heißt“, nach einem Komma oder in einem eigenen Satz); „aus dem Bild“ heißt, das Bild zeigt es; sonst fragt das Kind nach.');
  return done(o, 'Unklare Wörter klären', 'Die Kinder markieren unklare Wörter und klären sie auf drei Wegen: aus dem Satz, aus dem Bild oder durch Nachfragen, und sagen dann, was das Wort bedeutet.', 'Lesen Sie den Text zuerst gemeinsam. Lassen Sie die Kinder bei jedem markierten Wort laut überlegen: Erklärt es der Satz? Zeigt es das Bild? Oder muss ich fragen?');
}

/* ================================================================ G2-924 before and after */
function vorher(lv, rng) {
  const o = [];
  const f = rng.pick(D.FACTS), known = take(rng, f.s, 2);
  // Tom's knowledge stands right above the text, in the same task
  o.push(sec(`Das weiß Tom schon. Lies dann den Text „${f.t}“.`, `<div data-lc-known="${esc(known.join('|'))}">${note(known.map((k) => `• ${esc(k)}`).join('<br>'))}</div>` + P.textCard(f.t, f.s)));
  const kRows = take(rng, known, lv === 1 ? rng.int(1, 2) : 1).map((k) => ({ q: k, c: 1, calc: `new:${f.t}|${k}` }));
  const nRows = take(rng, f.s.filter((s) => !known.includes(s)), (lv === 1 ? 4 : 3) - kRows.length).map((k) => ({ q: k, c: 0, calc: `new:${f.t}|${k}` }));
  o.push(sec('Was ist für Tom neu? Kreuze an.', () => P.sortTable(P.mixRows(rng, kRows.concat(nRows), (r) => r.c === 0), ['neu für Tom', 'wusste Tom schon'], { colW: 100 })));
  if (lv === 2) {
    const used = kRows.concat(nRows).map((r) => r.q);
    const yes = take(rng, f.s.filter((s) => !used.includes(s)), 1), no = take(rng, f.no, 1);
    o.push(sec('Steht das im Text? Kreuze an.', () => P.sortTable(P.mixRows(rng, yes.map((q) => ({ q, c: 0, calc: `intext:${f.t}|${q}` })).concat(no.map((q) => ({ q, c: 1, calc: `intext:${f.t}|${q}` }))), (r) => r.c === 0), ['steht im Text', 'steht nicht im Text'], { colW: 100 })));
  }
  if (lv === 3) {
    o.push(sec('Was hat dir beim Lesen geholfen? Kreuze an.', openTicks(take(rng, D.HELPED, 2), ['hat geholfen'])));
    KIT.note('Was geholfen hat: Jedes Kreuz zählt; die Antwort wird nicht bewertet.');
  }
  o.push(KIT.fill('write', lv === 3 ? 'Wähle ein neues Thema. Schreib einen Satz: Das weiß ich schon. Und einen Satz: Das will ich wissen.' : 'Was hast du Neues gelernt? Schreib einen Satz.', lv === 3 ? 'Das freie Feld: Ein Satz Vorwissen und eine Frage, was das Kind erfahren möchte.' : 'Das freie Feld: Ein Satz mit einer Sache aus dem Text, die für das Kind neu war.', 64));
  return done(o, 'Vorher und nachher', 'Die Kinder vergleichen, was sie vor dem Lesen schon wussten, mit dem, was der Text Neues sagt, prüfen, was wirklich im Text steht, und schauen zurück, was ihnen beim Verstehen geholfen hat.', 'Lassen Sie die Kinder vor dem Lesen in einer Spalte notieren, was sie schon wissen, und nach dem Lesen in einer zweiten Spalte, was neu war.');
}

/* ================================================================ G2-925 where do I find it */
function sourceCard(s) {
  return KIT.cardAuto(`<div data-lc-source="${esc(s.kind)}"><div style="font-family:'Nunito',sans-serif;font-weight:900;font-size:13px;color:#146B5E;text-transform:uppercase;letter-spacing:.5px">${esc(s.kind)}</div>${s.lines.map((l) => `<div style="font-family:'Nunito',sans-serif;font-weight:700;font-size:15px;line-height:20px">${esc(l)}</div>`).join('')}</div>`, 'padding:6px 14px;background:#FBF3E4');
}
function quellen(lv, rng) {
  const o = [];
  const nq = lv === 1 ? 4 : lv === 2 ? 2 : 1;
  o.push(sec('Wo findest du die Antwort? Kreise ein.', () => X.mc(rng, take(rng, D.SOURCE_Q, nq).map((q) => [q[0], q[1], q[2], undefined, `src:${q[0]}`]), { kind: 'chip' })));
  if (lv >= 2) {
    const ss = take(rng, D.SOURCES, 2);
    o.push(sec('Finde die Antwort in der Quelle. Kreise ein.', () => col(ss.map((s) => sourceCard(s) + X.mc(rng, [[s.q, s.r, s.w, undefined, `srcans:${s.kind}`]], { layout: 'row' })), 8)));
  }
  if (lv === 3) o.push(sec('Deine eigene Frage', col([field('Meine Frage:', 'Eigene Frage: Eine Frage zu einem Sachthema.'), field('Hier schaue ich nach:', 'Quelle: Ein Angebot, das zur eigenen Frage passt (Kinderlexikon, Sachbuch, Kinderseite, Plakat …).')], 6)));
  else o.push(KIT.fill('write', 'Schreib eine Frage auf, auf die du gern eine Antwort finden möchtest.', 'Das freie Feld: Eine Frage, die man in einem Lexikon, Sachbuch, auf einer Kinderseite oder einem Plakat beantworten kann.', 60));
  return done(o, 'Wo finde ich das?', 'Die Kinder wählen zu einer Frage das passende Informationsangebot (Kinderlexikon, Sachbuch, Kinderseite, Plakat, Fahrplan) und finden die Antwort darin.', 'Legen Sie ein Kinderlexikon, ein Sachbuch und ein Plakat aus. Die Kinder ordnen Fragekarten den Quellen zu und suchen dann gemeinsam eine Antwort.');
}

/* ================================================================ G2-926 everyday and school language */
function schulsprache(lv, rng) {
  const o = [];
  const np = lv === 1 ? 4 : 2;
  o.push(sec('Welcher Satz ist genau? Kreuze den Schulsatz an.', () => X.mc(rng, take(rng, D.PAIRS, np).map((p) => [null, p[1], [p[0]], undefined, `school:${p[0]}`]), { kind: 'tick', vertical: true })));
  if (lv === 2) o.push(sec('Welches genaue Wort passt? Kreise ein.', () => X.mc(rng, take(rng, D.PRECISE, 4).map((p) => [`${p[0].replace('___', '_____')} (statt „${p[3]}“)`, p[1], p[2], undefined, `precise:${p[0]}`]), { layout: 'row' })));
  if (lv === 3) {
    const sp = take(rng, D.SPOKEN.map((s, i) => [s, i]), 2);
    o.push(sec('So hat ein Kind erzählt. Wie schreibt man es auf? Kreuze an.', () => col(sp.map(([s, i]) => KIT.cardAuto(`<div style="font-family:'Nunito',sans-serif;font-style:italic;font-size:15px;line-height:21px;color:#4A443D">„${esc(s[0])}“</div>`, 'padding:6px 14px;background:#FBF3E4') + vert(rng, [[null, s[1], s[2], undefined, `spoken:${i}`]])), 8)));
  }
  o.push(KIT.fill('write', 'Mach daraus einen genauen Satz: „Gib mal das Ding da!“', 'Das freie Feld: Ein ganzer Satz, der sagt, wer was genau will (z. B. „Gib mir bitte die Schere.“); „Ding“ und „da“ kommen nicht mehr vor.', 60));
  return done(o, 'Alltagssprache und Schulsprache', 'Die Kinder verwandeln ungenaue Alltagssätze („das Ding“, „macht“) in genaue Sätze der Schulsprache und vergleichen, wie man eine Szene erzählt und wie man sie aufschreibt.', 'Sammeln Sie an der Tafel „Ding-Wörter“ aus dem Alltag und lassen Sie die Kinder genaue Wörter dafür finden: das Ding → die Schere, der Radiergummi …');
}

/* ================================================================ G2-927 explaining with picture cards */
function howtoCards(rng, h, n) {
  // n steps in a row (no gap in the story of the cards)
  const st = rng.int(0, h.s.length - n), ks = Array.from({ length: n }, (_, i) => st + i);
  let perm = KIT.mix(rng, n);
  const cards = perm.map((j) => {
    const k = ks[j], L = P.nextLab(); P.pushKey(L, j + 1);
    const box = `<div data-c3-item="${L}" data-c3-key="${j + 1}" data-lc-calc="howto:${esc(h.t)}|${k}" style="display:inline-flex;flex-shrink:0"><div class="lc-ans" data-dk-box data-lc-box="1" style="width:40px;height:36px"></div></div>`;
    return `<div class="l2-card" data-dk-box style="width:${W}px;box-sizing:border-box;padding:6px 12px;display:flex;align-items:center;gap:12px">${box}${KIT.fig(h.s[k][1], 52)}${KIT.sent(h.s[k][0], W - 170)}</div>`;
  });
  return `<div data-lc-howto="${esc(h.t)}" data-lc-ks="${ks.join(',')}" style="display:flex;flex-direction:column;gap:6px">${cards.join('')}</div>`;
}
function erklaeren(lv, rng) {
  const o = [];
  const hs = take(rng, D.HOWTO, lv === 1 ? 2 : 1), n = lv + 2;
  hs.forEach((h) => o.push(sec(`${h.t}: Nummeriere die Bildkarten.`, () => howtoCards(rng, h, n))));
  KIT.note('Reihenfolge: Jeder Schritt setzt den vorigen voraus; nur diese Reihenfolge ist richtig.');
  if (lv <= 2) o.push(KIT.fill('write', 'Erkläre einem Partner einen Ablauf. Schreib das erste Wort jedes Schritts auf: zuerst, dann, danach, zum Schluss.', 'Das freie Feld: Die Ordnungswörter in sinnvoller Reihenfolge; der Partner kann den Ablauf nachmachen.', 50));
  else o.push(KIT.fill('write', `Schreib drei Sätze: Wie geht „${hs[0].t}“? Zuerst …, dann …, zum Schluss …`, 'Das freie Feld: Drei Sätze in der richtigen Reihenfolge mit „zuerst“, „dann“ und „zum Schluss“.', 110));
  return done(o, 'Erklären mit Bildkarten', 'Die Kinder bringen Bildkarten eines Ablaufs in die richtige Reihenfolge und erklären ihn mit zuerst, dann und zum Schluss so, dass ein Partner ihn nachmachen kann.', 'Lassen Sie ein Kind den Ablauf erklären, während ein anderes ihn pantomimisch nachmacht. Fehlt ein Schritt, merkt man es sofort.');
}

/* ================================================================ G2-928 listening and linking */
function zuhoeren(lv, rng) {
  const o = [];
  const kids = take(rng, D.LISTEN_KIDS, 3), ws = rng.shuffle(['regen', 'sonne', 'wind']);
  const days = ws.map((w, d) => { const acts = take(rng, D.DOES[w].map((a, i) => i), 3); return { day: D.WEEKDAYS[d], w, acts: kids.map((k, j) => acts[j]) }; });
  const sents = days.flatMap((d) => [`Am ${d.day} ${D.WEATHER[d.w][0].replace(/^es (\w+)/, '$1 es').replace(/^die Sonne schien/, 'schien die Sonne').replace(/^es war windig/, 'war es windig')}.`, ...kids.map((k, j) => `${k} ${D.DOES[d.w][d.acts[j]][0]}.`)]);
  KIT.readAloud('Die Geschichte (zweimal vorlesen)', sents.join(' '));
  const story = JSON.stringify(days.map((d) => ({ w: d.w, a: d.acts })));
  const pairs = take(rng, days.flatMap((d) => kids.map((k, j) => [k, j, d])), lv === 1 ? 2 : 3);
  o.push(`<div data-lc-listen="${esc(story)}" data-lc-kids="${esc(kids.join(','))}" style="display:none"></div>`);
  o.push(sec('Hör der Geschichte gut zu. Kreuze an.', () => col(pairs.map(([k, j, d]) => {
    const right = D.DOES[d.w][d.acts[j]][1];
    const other = D.DOES[d.w][d.acts[(j + 1 + rng.int(0, 1)) % 3]][1];
    const unused = D.DOES[d.w].filter((a, i) => !d.acts.includes(i)).map((a) => a[1]);
    return vert(rng, [[`Was hat ${k} gemacht, ${D.WEATHER[d.w][2]}?`, right, [other, rng.pick(unused)], undefined, `listen:${k}|${d.w}`]]);
  }), 6)));
  KIT.note('Zuhören: Jede Frage verbindet zwei Angaben: das Wetter führt zum Tag, der Tag zu dem, was das Kind gemacht hat. Die Geschichte wird zweimal vorgelesen.');
  if (lv === 3) o.push(KIT.fill('write', 'Was ist am Regentag passiert? Schreib zwei Sätze.', 'Das freie Feld: Zwei Sätze mit zwei Kindern und dem, was sie am Regentag gemacht haben, so wie in der Geschichte.', 90));
  else o.push(KIT.fill('draw', 'Male, was du an einem Regentag gern machst.', 'Das freie Feld: Jedes Bild zählt.', 110));
  return done(o, 'Zuhören und verbinden', 'Die Kinder hören eine Geschichte über drei Tage und beantworten Fragen, für die sie zwei Angaben verbinden müssen: das Wetter, den Tag und das, was ein Kind gemacht hat.', 'Lesen Sie die Geschichte zweimal langsam vor. Beim zweiten Mal dürfen die Kinder Wetterzeichen für die Tage an die Tafel malen.');
}

/* ================================================================ G2-929 pens and handwriting */
const PENS = ['Bleistift', 'Buntstift', 'Füller', 'Filzstift'];
function schreibgeraete(lv, rng) {
  const o = lv >= 2 ? [ART2.hwFace()] : [];   // the VA font of the handwriting samples: without it they printed in the computer's own (2026-12-23)
  const swing = (labels) => col(labels.map((p) => KIT.cardAuto(`<div data-lc-open="1" style="display:flex;align-items:center;gap:10px"><div style="width:110px;font-family:'Nunito',sans-serif;font-weight:800;font-size:16px">${p}</div>${ART.swingRow(W - 160, 40)}</div>`, 'padding:4px 14px')), 5);
  if (lv <= 2) { o.push(sec('Schreib die Schwungreihe mit jedem Stift nach.', swing(lv === 1 ? PENS : take(rng, PENS, 2)))); KIT.note('Schwungreihe: Das Kind fährt die Reihe mit dem genannten Stift nach und spürt den Unterschied; jede ruhige Linie zählt.'); }
  if (lv >= 2) {
    const faults = take(rng, Object.keys(D.HW_FAULT), lv === 2 ? 2 : 1), sents = take(rng, D.HW_SENT, 2);
    o.push(sec('Was stimmt an der Schrift nicht? Kreuze an.', () => col(faults.map((f, i) => KIT.cardAuto(ART2.hwSample(sents[i], f, rng, 360), 'padding:6px 14px;align-items:center') + vert(rng, [[null, D.HW_FAULT[f], take(rng, Object.keys(D.HW_FAULT).filter((x) => x !== f), 2).map((x) => D.HW_FAULT[x]), undefined, `hw:${f}`]])), 6)));
  }
  if (lv === 1) o.push(sec('Welcher Stift passt? Kreise ein.', () => X.mc(rng, take(rng, D.TOOLS, 4).map((t) => [t[0], t[1], t[2], undefined, `tool:${t[0]}`]), { layout: 'row' })));
  if (lv === 3) {
    o.push(sec('Schreib in deiner Schulschrift: „Ich schreibe schön und gut lesbar.“', KIT.write(2, W, 'Schulschrift: Der Satz in der an Ihrer Schule eingeführten Schrift (Grundschrift, Lateinische oder Vereinfachte Ausgangsschrift, Schulausgangsschrift), gleich große Buchstaben, auf der Linie, mit Abstand zwischen den Wörtern.')));
    o.push(sec('Prüfe deine Schrift. Kreuze an.', openTicks(D.HW_CHECK, ['stimmt', 'übe ich noch'])));
    KIT.note('Schriftprüfung: Das Kind prüft seine eigene Zeile; jedes ehrliche Kreuz zählt.');
  }
  o.push(KIT.fill('write', lv === 3 ? 'Mein Schriftziel für nächste Woche:' : 'Mit welchem Stift schreibst du am liebsten? Schreib, warum.', lv === 3 ? 'Das freie Feld: Ein Ziel aus der Prüfliste, das das Kind noch übt.' : 'Das freie Feld: Ein Stift und ein Grund („weil …“).', 56));
  return done(o, 'Schreibgeräte und Schrift', 'Die Kinder erproben Bleistift, Buntstift, Füller und Filzstift, wählen den passenden Stift für eine Aufgabe und prüfen eine Schrift auf gleich große Buchstaben, gerade Lage, Abstände und das Halten der Linie.', 'Legen Sie die vier Stifte bereit. Die Kinder schreiben dieselbe Schwungreihe mit jedem Stift und sagen, wie es sich anfühlt.');
}

/* ================================================================ G2-930 reading aloud with marks */
function stressItems(rng, n) {
  // groups by syllable count and stressed syllable, so the stressed place is balanced within each word length
  const by = ['2:0', '3:0', '2:1', '3:1', '3:2'].map((k) => rng.shuffle(D.STRESS.filter((x) => `${x[0].split('-').length}:${x[1]}` === k)));
  const pick = []; let i = rng.int(0, 4);
  while (pick.length < n) { const a = by[i % 5]; if (a.length) pick.push(a.shift()); i++; }
  return rng.shuffle(pick).map(([w, s]) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:14px">${KIT.sent(w.replace(/-/g, ''), 170)}<div style="margin-left:auto">${KIT.pick(w.split('-'), s, { kind: 'chip', gap: 8, calc: `stress:${w}` })}</div></div>`, 'padding:6px 14px'));
}
function vorlesen(lv, rng) {
  const o = [];
  if (lv <= 2) {
    const p = rng.pick(D.POEMS);
    const words = X.mixNoBlock(rng, take(rng, p.sound, 4).concat(take(rng, p.other, 3)), (w) => p.sound.includes(w)); // never all sound words at one end
    o.push(sec(`Lies das Gedicht „${p.t}“.`, KIT.cardAuto(`<div class="l2-head" data-dk-box style="font-size:17px;line-height:21px">${esc(p.t)}</div>${p.lines.map((l) => `<div style="font-family:'Nunito',sans-serif;font-weight:700;font-size:16px;line-height:24px">${esc(l)}</div>`).join('')}`, 'padding:8px 14px')));
    o.push(sec('Welche Wörter sind Klangwörter? Kreuze alle an.', () => KIT.cardAuto(X.multiWords(words, words.map((w, i) => (p.sound.includes(w) ? i : -1)).filter((i) => i >= 0), `sound:${p.t}`), 'padding:6px 14px')));
    KIT.note('Klangwörter ahmen ein Geräusch nach (plitsch, huii, muh); sie werden beim Vorlesen besonders betont.');
  }
  if (lv !== 2) o.push(sec('Auf welcher Silbe klatschst du? Kreise sie ein.', () => col(stressItems(rng, 3), 6)));
  if (lv >= 2) o.push(sec('Wie liest du den Satz vor? Kreise ein.', () => X.mc(rng, take(rng, D.SPEECH, lv === 2 ? 4 : 3).map((s) => [s[0], s[1], D.MARK_OPTS.filter((m) => m !== s[1]), undefined, `mark:${s[0]}`]), { kind: 'chip' })));
  if (lv >= 2) KIT.note('Vorlesen: Das Verb in der Rede zeigt, wie man liest: flüstert → leise, ruft oder schreit → laut, fragt → fragend (die Stimme geht am Ende hoch).');
  o.push(KIT.fill('write', lv === 3 ? 'Schreib einen Satz mit „flüstert“ oder „ruft“. Lies ihn passend vor.' : 'Schreib zwei Klangwörter, die du kennst.', lv === 3 ? 'Das freie Feld: Ein Satz mit wörtlicher Rede und „flüstert“ oder „ruft“; das Kind liest ihn leise oder laut vor.' : 'Das freie Feld: Zwei Wörter, die ein Geräusch nachahmen.', 56));
  return done(o, 'Vorlesen mit Zeichen', 'Die Kinder bereiten das Vorlesen vor: Sie finden Klangwörter, klatschen auf der betonten Silbe und lesen Sätze je nach Redeverb leise, laut oder fragend.', 'Üben Sie das Klatschen auf der betonten Silbe mit Namen der Kinder. Danach lesen die Kinder das Gedicht im Chor, die Klangwörter besonders deutlich.');
}

/* ================================================================ G2-931 word groups */
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const low = (s) => s[0].toLowerCase() + s.slice(1);
function cuts(g) {
  const [s, v, [a, b]] = g;
  const right = [s, v, a, b];
  const sw = s.split(' ');
  const w1 = [sw.slice(0, -1).join(' '), `${sw[sw.length - 1]} ${v}`, a, b];
  const multi = a.split(' ').length > 1 ? 0 : 1, gg = [a, b][multi].split(' ');
  const w2 = multi === 0 ? [s, `${v} ${gg[0]}`, gg.slice(1).join(' '), b] : [s, v, `${a} ${gg[0]}`, gg.slice(1).join(' ')];
  const fmt = (p) => `${p.join(' | ')}.`;
  return { r: fmt(right), w: [fmt(w1), fmt(w2)] };
}
function moves(rng, g) {
  const [s, v, [a, b]] = g;
  const first = rng.int(0, 1) ? a : b, rest = first === a ? b : a;
  const sw = s.split(' ');
  return {
    r: `${cap(first)} ${v} ${low(s)} ${rest}.`,
    w: [`${cap(first)} ${low(sw.slice(0, -1).join(' '))} ${v} ${sw[sw.length - 1]} ${rest}.`, `${cap(first)} ${low(s)} ${v} ${rest}.`],
  };
}
function wortgruppen(lv, rng) {
  const o = [];
  const gs = take(rng, D.GROUPS, 6);
  const nc = lv === 1 ? 3 : lv === 2 ? 2 : 0, nm = lv === 1 ? 0 : lv === 2 ? 2 : 3;
  if (nc) o.push(sec('Wo schneidet man den Satz richtig in Wortgruppen? Kreuze an.', () => vert(rng, gs.slice(0, nc).map((g) => { const c = cuts(g); return [null, c.r, c.w, undefined, `cut:${g[0]}`]; }))));
  if (nm) o.push(sec('Welcher umgestellte Satz ist richtig? Kreuze an.', () => vert(rng, gs.slice(nc, nc + nm).map((g) => { const m = moves(rng, g); return [`${g[0]} ${g[1]} ${g[2][0]} ${g[2][1]}.`, m.r, m.w, undefined, `move:${g[0]}`]; }))));
  KIT.note('Wortgruppen: Was beim Umstellen zusammenbleibt, ist eine Wortgruppe („der kleine Hund“); das Verb bleibt immer an zweiter Stelle.');
  const g = gs[5];
  o.push(KIT.fill('write', lv === 3 ? `Stell den Satz zweimal anders um: „${g[0]} ${g[1]} ${g[2][0]} ${g[2][1]}.“` : 'Schreib einen eigenen Satz und schneide ihn in Wortgruppen.', lv === 3 ? 'Das freie Feld: Zwei richtige Umstellungen; die Wortgruppen bleiben ganz, das Verb steht an zweiter Stelle.' : 'Das freie Feld: Ein Satz mit Strichen zwischen den Wortgruppen; jede Gruppe bleibt beim Umstellen zusammen.', 70));
  return done(o, 'Wortgruppen', 'Die Kinder schneiden Sätze in Wortgruppen, stellen sie um und merken: Eine Wortgruppe bleibt beim Umstellen zusammen, und das Verb steht an zweiter Stelle.', 'Schreiben Sie einen Satz auf Streifen und schneiden Sie ihn in Wortgruppen. Die Kinder stellen die Streifen um und lesen jede neue Reihenfolge vor.');
}

module.exports = { MODES: { c4lernen: lernen, c4uebeplan: uebeplan, c4rueckmeldung: rueckmeldung, c4reinschrift: reinschrift, c4lernwoerter: lernwoerter, c4vordem: vordem, c4unklar: unklar, c4vorher: vorher, c4quellen: quellen, c4schulsprache: schulsprache, c4erklaeren: erklaeren, c4zuhoeren: zuhoeren, c4schreibgeraete: schreibgeraete, c4vorlesen: vorlesen, c4wortgruppen: wortgruppen } };
