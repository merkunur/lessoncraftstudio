/**
 * su-de-3-modes.js — the pages of Batch SU-3, part 1 (German Sachunterricht Klasse 3, 2026-12-08): G3-708 rechte,
 * G3-709 wahl, G3-710 feste, G3-711 medien, G3-712 wald, G3-713 netz, G3-714 messen, G3-715 getreide, G3-716 brot,
 * G3-717 kartoffel, G3-718 saison, G3-719 zustand, G3-720 vorhersage, G3-721 sparen. Each mode (level, rng) ->
 * { html, meta, extraPages }. The kit is su-de-3-kit.js (SU-2's kit plus the SU-3 drawings), the banks
 * data/sach/su-de-3.js. Level 1 has fewer things to sort, match or label; level 2 more of them; level 3 sentences to
 * judge, a closed task beside them and a part the child writes. Every closed item carries its key (data-c3-key); the
 * teacher's page holds the key and the facts. Helpers used by part 2 are exported.
 */
'use strict';
const S = require('./su-de-3-kit.js');
const D = require('../../data/sach/su-de-3.js');
const { rowsMixed, draw, teacher } = require('./su-de-1-modes.js');
const { take, tfPick, ask, textOrder, flex, picBalance } = require('./su-de-2-modes.js');
/** the teacher's key line: a sentence keeps no full stop before its colon («… im Supermarkt: heute», not «….: heute»);
 *  a question takes no colon («Wie warm ist es im Wald? 16 °C») */
const keyLine = (pairs) => pairs.map(([a, b]) => { const s = String(a).replace(/\.$/, ''); return /[?!]$/.test(s) ? `${s} ${b}` : `${s}: ${b}`; }).join(' · ');
const rf = (rows) => keyLine(rows.map(([s, t]) => [s, t ? 'richtig' : 'falsch']));
const tally = require('../../primitives/tally.js');
const thermometer = require('../../primitives/thermometer.js');

const { K, W, A3, esc } = S;
const MODES = {};

/** n rows of a two-column sort, about half each (one more or one less from four rows on), in an unpatterned order */
function two(rng, rows, isA, n) {
  const A = rows.filter(isA), B = rows.filter((r) => !isA(r));
  const half = Math.floor(n / 2);
  const can = [half - 1, half, half + 1, n - half].filter((x, i, a) => a.indexOf(x) === i && x >= 1 && x <= n - 1 && x <= A.length && n - x <= B.length && (n >= 4 || x === half || x === n - half));
  const a = can[Math.floor(rng.next() * can.length)];
  return take(rng, A, a).concat(take(rng, B, n - a));
}
/** rows of a sort over k columns: n rows, every column at least once when n >= k */
function spread(rng, rows, keyOf, k, n) {
  const by = Array.from({ length: k }, (_, j) => rows.filter((r) => keyOf(r) === j));
  const out = [];
  for (const g of rng.shuffle(by.filter((g) => g.length))) if (out.length < n) out.push(rng.pick(g));
  const rest = rng.shuffle(rows.filter((r) => !out.includes(r)));
  while (out.length < n && rest.length) out.push(rest.pop());
  return out;
}
/** a drawing with numbered (or lettered) parts on the left and, on the right, a card per part to write its number */
function labelled(svgHtml, words, keyOf, id, boxW = 250, boxH = 46, gap = 6) {
  const boxes = words.map((w, i) => K.card(`${S.word(w)}<div data-c3-item="${id}${i + 1}" data-c3-key="${esc(String(keyOf(w)))}">${S.numBox(38)}</div>`,
    boxW, boxH, '', 'display:flex;align-items:center;justify-content:space-between;padding:0 12px;')).join('');
  return `<div style="display:flex;align-items:center;justify-content:space-between;width:${W}px">${S.art(svgHtml)}<div style="display:flex;flex-direction:column;gap:${gap}px">${boxes}</div></div>`;
}
/** a card with html on the left and two or more ticked options on the right (a column); key = labels[right] */
function optRow(html, labels, right, id, h, ow = 170) {
  return K.card(`<div style="flex:1;display:flex;align-items:center;gap:10px">${html}</div><div data-c3-item="${id}" data-c3-key="${esc(labels[right])}" style="display:flex;flex-direction:column;gap:6px;width:${ow}px">${labels.map((l, j) => K.opt(l, j === right, '', 22)).join('')}</div>`,
    W, h, '', 'display:flex;align-items:center;gap:12px;padding:0 14px;');
}
/** a numbered matching board of sentences (left) and answers (right); pairs = [[left, right]] */
function pairBoard(rng, pairs, cardW, rightW, cardH, gap = 6, id = 'v', figs = null, figSize = 60) {
  const perm = S.mix(rng, pairs.length);
  return S.matchBoard({ lefts: pairs.map(([a], i) => ({ f: figs ? figs[i] : undefined, text: a, long: true })), rights: perm.map((p) => ({ text: pairs[p][1], long: true })), key: pairs.map((_, i) => perm.indexOf(i)), cardW, rightW, cardH, figSize, gap, id });
}
const sachOf = (text) => ({ label: 'Sachinformation', text });
const wr = (n, h = 40) => K.writeRows(n, W, h, 8);

/* ================================================================ G3-708 Kinder haben Rechte */
MODES.rechte = (lv, rng) => {
  const sach = sachOf('Die UN-Kinderrechtskonvention gilt in Deutschland seit 1992. Sie gilt für alle Menschen unter 18 Jahren. Dazu gehören unter anderem das Recht auf Bildung, auf Spiel und Freizeit, auf Gesundheit, auf Schutz vor Gewalt, auf Mitbestimmung, auf einen Namen, auf Gleichbehandlung und auf Privatsphäre. Ein Wunsch (ein Handy, ein Pony) ist schön, aber kein Recht.');
  const cols = ['ist ein Recht', 'ist ein Wunsch'];
  const n = lv === 1 ? 3 : 4;
  const R = take(rng, D.RECHTE, n);
  // every example shows its drawing (batch D, 2026-12-09): all rows pictured, so no picture tells a match
  const board = pairBoard(rng, R.map((r) => [r.bsp, r.recht]), 390, 210, lv === 1 ? 74 : 68, 6, 'v', R.map((r) => r.f), 62);
  const srt = rowsMixed(rng, two(rng, D.RECHT_WUNSCH, (r) => r[1] === 'recht', lv === 1 ? 4 : 6).map(([t, k]) => ({ text: t, key: k === 'recht' ? 0 : 1 })));
  const key = keyLine(R.map((r) => [r.bsp, r.recht]));
  if (lv === 1) {
    const html = S.part(1, 'Welches Recht passt zu welchem Beispiel? Verbinde.') + board +
      S.part(2, 'Ist das ein Recht für alle Kinder oder ein Wunsch? Kreuze an.') + S.sortTable({ cols, rows: srt, colW: 120, rowH: 48, headH: 40, gap: 5 }) +
      S.part(3, 'Schreibe auf, wie deine Schule ein Kinderrecht umsetzt.') + wr(2);
    return { html, meta: { rechte: R.map((r) => r.recht), dinge: srt.map((r) => r.text), art: S.artsOf(R.map((r) => r.f)) }, extraPages: teacher('Kinder haben Rechte', [{ label: 'Lösung', text: key + ' · ' + keyLine(srt.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  if (lv === 2) {
    const html = S.part(1, 'Welches Recht passt zu welchem Beispiel? Verbinde.') + board +
      S.part(2, 'Ist das ein Recht für alle Kinder oder ein Wunsch? Kreuze an.') + S.sortTable({ cols, rows: srt, colW: 120, rowH: 46, headH: 40, gap: 5 });
    return { html, meta: { rechte: R.map((r) => r.recht), dinge: srt.map((r) => r.text), art: S.artsOf(R.map((r) => r.f)) }, extraPages: teacher('Kinder haben Rechte', [{ label: 'Lösung', text: key + ' · ' + keyLine(srt.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  const tim = R.some((r) => /Tim schlagen/.test(r.bsp));
  const sents = tfPick(rng, D.RECHTE_SAETZE.map((s) => (tim && D.RECHTE_ERSATZ[s[0]]) || s), 2, 1);
  const html = S.part(1, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 }) +
    S.part(2, 'Welches Recht passt zu welchem Beispiel? Verbinde.') + board +
    S.part(3, 'Wo darfst du in deiner Schule mitbestimmen? Schreibe es auf.') + wr(2);
  return { html, meta: { saetze: sents.map((r) => r[0]), rechte: R.map((r) => r.recht), art: S.artsOf(R.map((r) => r.f)) }, extraPages: teacher('Kinder haben Rechte', [{ label: 'Lösung', text: rf(sents) + ' · ' + key }, sach]) };
};

/* ================================================================ G3-709 Wählen und mitbestimmen */
/** a vote count: a card per candidate with the tally marks and a box for the number */
function auszaehlung(rng, n) {
  const names = take(rng, D.KANDIDATEN, n);
  let votes; do { votes = names.map(() => 3 + Math.floor(rng.next() * 9)); } while (new Set(votes).size !== n);
  const rows = names.map((nm, i) => S.numRow(`<div style="width:110px">${S.word(nm)}</div>${S.art(tally({ n: votes[i], strokeH: 28, gap: 9, groupGap: 16 }).svg)}`, votes[i], 'z' + (i + 1), 48)).join('');
  return { names, votes, html: `<div style="display:flex;flex-direction:column;gap:6px">${rows}</div>` };
}
MODES.wahl = (lv, rng) => {
  const sach = sachOf('Eine demokratische Wahl ist frei, gleich und geheim: Jedes Kind hat eine Stimme und kreuzt allein an. Gewählt ist, wer die meisten Stimmen hat. Die Bürgerinnen und Bürger wählen den Gemeinderat und (in den meisten Bundesländern direkt) die Bürgermeisterin oder den Bürgermeister; der Gemeinderat entscheidet über Spielplätze, Schulen und Straßen der Gemeinde. Ein Kompromiss: Jede Seite gibt etwas nach.');
  const win = (A) => A.names[A.votes.indexOf(Math.max(...A.votes))];
  if (lv === 1) {
    const idx = [1, 2, 3, 4]; const perm = S.mix(rng, 4);
    const A = auszaehlung(rng, 3);
    const html = S.part(1, 'Wie läuft die Klassensprecherwahl ab? Schreibe 1 bis 4.') + textOrder(idx.map((i) => D.WAHL_SCHRITTE[i]), perm, 'n', 50) +
      S.part(2, 'Zähle die Striche. Schreibe die Zahl der Stimmen.') + A.html +
      S.part(3, 'Wer ist Klassensprecherin oder Klassensprecher?') + S.choose('Wer hat die meisten Stimmen?', A.names, A.names.indexOf(win(A)), 'q1', rng);
    return { html, meta: { schritte: perm.map((p) => p), stimmen: A.votes }, extraPages: teacher('Wählen und mitbestimmen', [{ label: 'Lösung', text: idx.map((i, k) => `${k + 1}. ${D.WAHL_SCHRITTE[i]}`).join(' ') + ' · ' + keyLine(A.names.map((nm, i) => [nm, A.votes[i]])) + ' · gewählt: ' + win(A) }, sach]) };
  }
  if (lv === 2) {
    const perm = S.mix(rng, 5);
    const A = auszaehlung(rng, 4);
    const sorted = A.votes.slice().sort((a, b) => b - a);
    const html = S.part(1, 'Wie läuft die Klassensprecherwahl ab? Schreibe 1 bis 5.') + textOrder(D.WAHL_SCHRITTE, perm, 'n', 44) +
      S.part(2, 'Zähle die Stimmen.') + A.html +
      S.part(3, 'Wer ist gewählt?') + S.choose('Wer hat die meisten Stimmen?', A.names, A.names.indexOf(win(A)), 'q1', rng) +
      S.numRow(S.sent('Wie viele Stimmen hat die Siegerin oder der Sieger mehr als das Kind auf dem zweiten Platz?', W - 160), sorted[0] - sorted[1], 'd1', 58);
    return { html, meta: { schritte: perm, stimmen: A.votes }, extraPages: teacher('Wählen und mitbestimmen', [{ label: 'Lösung', text: D.WAHL_SCHRITTE.map((s, k) => `${k + 1}. ${s}`).join(' ') + ' · ' + keyLine(A.names.map((nm, i) => [nm, A.votes[i]])) + ` · gewählt: ${win(A)} · ${sorted[0] - sorted[1]} Stimmen mehr` }, sach]) };
  }
  const sents = tfPick(rng, D.WAHL_SAETZE.concat(D.GEMEINDE_SAETZE), 2, 1);
  const qs = take(rng, D.WAHL_FRAGEN, 2);
  const rat = sents.map((r) => (/wählen den Gemeinderat|Den Gemeinderat wählen/.test(r[0]) ? D.GEMEINDERAT_BILD : null));
  const html = S.part(1, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 54, gap: 5, figs: rat.some(Boolean) ? rat : null }) +
    S.part(2, 'Kreuze die richtige Antwort an.') + `<div style="display:flex;flex-direction:column;gap:6px">${qs.map((q, i) => ask(rng, q, 'q' + (i + 1), 'col')).join('')}</div>` +
    S.part(3, 'Schreibe einen Kompromiss für einen Streit in deiner Klasse auf.') + wr(1);
  return { html, meta: { saetze: sents.map((r) => r[0]), fragen: qs.map((q) => q[0]), art: S.artsOf(rat) }, extraPages: teacher('Wählen und mitbestimmen', [{ label: 'Lösung', text: rf(sents) + ' · ' + qs.map((q) => q[1][q[2]]).join(' · ') }, sach]) };
};

/* ================================================================ G3-710 Feste und Bräuche */
/** feasts for one board: never Chanukka and Diwali together (both are feasts of lights; one custom could fit both) */
function feste(rng, n, pool = D.FESTE) {
  for (let t = 0; t < 200; t++) { const f = take(rng, pool, n); const ds = f.map((x) => x.de); if (!(ds.includes('Chanukka') && ds.includes('Diwali'))) return f; }
  throw new Error('su-de-3: no feasts');
}
MODES.feste = (lv, rng) => {
  const sach = sachOf('Weihnachten, Ostern und Sankt Martin sind christliche Feste, das Zuckerfest feiern Musliminnen und Muslime am Ende des Ramadan, Pessach und Chanukka sind jüdische Feste, Holi und Diwali hinduistische. Silvester ist kein religiöses Fest. Das Zuckerfest, Pessach, Chanukka, Holi und Diwali richten sich nach dem Mond und wandern deshalb im Kalender. Viele Feste haben etwas gemeinsam: Familie, gemeinsames Essen, Lichter, Geschenke.');
  const n = lv === 1 ? 3 : 4;
  const F = feste(rng, n);
  const board = pairBoard(rng, F.map((f) => [f.brauch, f.de]), 380, 210, lv === 1 ? 78 : 70, lv === 1 ? 8 : 6);
  const key = keyLine(F.map((f) => [f.de, f.brauch]));
  if (lv === 1) {
    const html = S.part(1, 'Zu welchem Fest gehört der Brauch? Verbinde.') + board +
      S.part(2, 'Welches Fest feierst du gern? Schreibe auf, wie deine Familie es feiert.') + wr(3) + draw('unser Fest', 120);
    return { html, meta: { feste: F.map((f) => f.de) }, extraPages: teacher('Feste und Bräuche', [{ label: 'Lösung', text: key + ' · Das Fest der Familie ist das eigene der Kinder.' }, sach]) };
  }
  const rel = D.FESTE.filter((f) => f.rel);
  const rows = rowsMixed(rng, spread(rng, rel, (f) => D.RELIGIONEN.indexOf(f.rel), 4, lv === 2 ? 5 : 4).map((f) => ({ text: f.de, key: D.RELIGIONEN.indexOf(f.rel) })));
  const tbl = S.sortTable({ cols: D.RELIGIONEN, rows, colW: 104, rowH: 46, headH: 40, gap: 5 });
  const key2 = keyLine(rows.map((r) => [r.text, D.RELIGIONEN[r.key]]));
  if (lv === 2) {
    const html = S.part(1, 'Zu welchem Fest gehört der Brauch? Verbinde.') + board + S.part(2, 'Zu welcher Religion gehört das Fest? Kreuze an.') + tbl;
    return { html, meta: { feste: F.map((f) => f.de), religion: rows.map((r) => r.text) }, extraPages: teacher('Feste und Bräuche', [{ label: 'Lösung', text: key + ' · ' + key2 }, sach]) };
  }
  const sents = tfPick(rng, D.FESTE_SAETZE, 2, 2);
  const html = S.part(1, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 }) + S.part(2, 'Zu welcher Religion gehört das Fest? Kreuze an.') + tbl +
    S.part(3, 'Frage ein anderes Kind nach seinem Lieblingsfest. Schreibe auf, was seine Familie dann isst und tut.') + wr(2);
  return { html, meta: { saetze: sents.map((r) => r[0]), religion: rows.map((r) => r.text) }, extraPages: teacher('Feste und Bräuche', [{ label: 'Lösung', text: rf(sents) + ' · ' + key2 + ' · Das Interview ist das eigene der Kinder.' }, sach]) };
};

/* ================================================================ G3-711 Medien klug nutzen */
MODES.medien = (lv, rng) => {
  const sach = sachOf('Persönliche Daten (Passwort, Adresse, Telefonnummer, Fotos von sich, die eigene Schule) bleiben im Netz geheim. Bei Beleidigungen: nicht zurückschreiben, ein Bildschirmfoto als Beweis machen, die Person blockieren und einem Erwachsenen Bescheid sagen. Bilder und Videos können bearbeitet sein; eine zweite Quelle hilft beim Prüfen. Vor dem Schlafen sollen Bildschirme rechtzeitig aus sein. Beratung: klicksafe.de, Nummer gegen Kummer 116 111.');
  const cols = ['bleibt geheim', 'darf ich sagen'];
  const srt = (n) => rowsMixed(rng, two(rng, D.VERRATEN, (r) => r[1] === 'geheim', n).map(([t, k]) => ({ text: t, key: k === 'geheim' ? 0 : 1 })));
  const M = D.MEDIEN3;
  if (lv === 1) {
    const qs = [['Welches Medium braucht keinen Strom?', ['buch', 'tablet', 'fernseher'], 'buch'], ['Mit welchem Medium kannst du mit deiner Oma sprechen, die weit weg wohnt?', ['buch', 'telefon', 'fernseher'], 'telefon']];
    const pc = qs.map(([q, ks, r], i) => S.part(i + 1, q) + S.picChoice({ cards: rng.shuffle(ks.slice()).map((k) => ({ f: M[k], name: M[k].de, right: k === r })), id: 'p' + (i + 1), cardW: 200, cardH: 170, size: 86 })).join('');
    const rows = srt(4);
    const html = pc + S.part(3, 'Darfst du das im Internet verraten? Kreuze an.') + S.sortTable({ cols, rows, colW: 130, rowH: 48, headH: 40, gap: 5 });
    return { html, meta: { verraten: rows.map((r) => r.text) }, extraPages: teacher('Medien klug nutzen', [{ label: 'Lösung', text: 'Buch · Telefon · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  if (lv === 2) {
    const rows = srt(6);
    const sents = tfPick(rng, D.ONLINE_SAETZE, 2, 2);
    const html = S.part(1, 'Darfst du das im Internet verraten? Kreuze an.') + S.sortTable({ cols, rows, colW: 130, rowH: 46, headH: 40, gap: 5 }) +
      S.part(2, 'Jemand beleidigt dich im Netz. Was ist richtig? Kreuze an.') + S.tfRows({ rows: sents, rowH: 54, gap: 5 });
    return { html, meta: { verraten: rows.map((r) => r.text), saetze: sents.map((r) => r[0]) }, extraPages: teacher('Medien klug nutzen', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · ' + rf(sents) }, sach]) };
  }
  // level 3 asks only the self-contained sentences: the insult sentences need the frame «Jemand beleidigt dich im Netz» of level 2
  const sents = tfPick(rng, D.ECHT_SAETZE, 2, 1);
  const rows = srt(4);
  const html = S.part(1, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 54, gap: 5 }) +
    S.part(2, 'Darfst du das im Internet verraten? Kreuze an.') + S.sortTable({ cols, rows, colW: 130, rowH: 44, headH: 38, gap: 5 }) +
    S.part(3, 'Schreibe eine Regel für deine Bildschirmzeit auf.') + wr(1);
  return { html, meta: { saetze: sents.map((r) => r[0]), verraten: rows.map((r) => r.text) }, extraPages: teacher('Medien klug nutzen', [{ label: 'Lösung', text: rf(sents) + ' · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · Die Regel ist die eigene der Kinder.' }, sach]) };
};

/* ================================================================ G3-712 Die Stockwerke des Waldes */
MODES.wald = (lv, rng) => {
  const sach = sachOf('Der Wald hat fünf Stockwerke: Baumschicht (Kronen der Bäume), Strauchschicht (Haselstrauch, Holunder, junge Bäume), Krautschicht (Farne, Gräser, Buschwindröschen), Moosschicht (Moose, Pilze, Flechten) und Wurzelschicht (Wurzeln, Regenwürmer, Baue von Fuchs und Maulwurf). Der Specht hämmert mit seinem harten Schnabel Höhlen und Löcher in Bäume, das Eichhörnchen balanciert mit dem buschigen Schwanz, der Fuchs hört und riecht sehr gut. Rehe, Igel und Ameisen leben in mehreren Stockwerken.');
  const L = rng.shuffle(['A', 'B', 'C', 'D', 'E']); const letters = {}; D.SCHICHTEN.forEach((s, i) => { letters[s] = L[i]; });
  const pic = A3.wald(lv === 3 ? 300 : 330, letters);
  const ask5 = (ts, id, h) => `<div style="display:flex;flex-direction:column;gap:6px">${ts.map(([w, layer], i) => S.letterRow(w, letters[layer], id + (i + 1), h, 44)).join('')}</div>`;
  const key = keyLine(D.SCHICHTEN.map((s) => [s, letters[s]]));
  if (lv === 1) {
    const ws = take(rng, D.SCHICHTEN, 3);
    const an = take(rng, D.ANGEPASST, 3); const perm = S.mix(rng, 3);
    const html = S.part(1, 'Schau dir den Wald an. Welcher Buchstabe gehört zum Stockwerk?') + flex(S.art(pic) + `<div style="display:flex;flex-direction:column;gap:8px;width:300px">${ws.map((w, i) => K.card(`${S.word(w)}<div data-c3-item="t${i + 1}" data-c3-key="${letters[w]}">${S.numBox(38)}</div>`, 300, 50, '', 'display:flex;align-items:center;justify-content:space-between;padding:0 12px;')).join('')}</div>`) +
      S.part(2, 'Wie ist das Tier an den Wald angepasst? Verbinde.') +
      S.matchBoard({ lefts: an.map((a) => ({ f: a.f, text: a.f.de })), rights: perm.map((p) => ({ text: an[p].satz, long: true })), key: an.map((_, i) => perm.indexOf(i)), cardW: 230, rightW: 380, cardH: 72, figSize: 60, gap: 6 });
    return { html, meta: { schichten: ws, tiere: an.map((a) => a.f.de) }, extraPages: teacher('Die Stockwerke des Waldes', [{ label: 'Lösung', text: key + ' · ' + keyLine(an.map((a) => [a.f.de, a.satz])) }, sach]) };
  }
  if (lv === 2) {
    const things = spread(rng, D.SCHICHT_DINGE, (d) => D.SCHICHTEN.indexOf(d[1]), 5, 4);
    const html = S.part(1, 'Schau dir den Wald an. Schreibe zu jedem Stockwerk seinen Buchstaben.') + flex(S.art(pic) + `<div style="display:flex;flex-direction:column;gap:6px;width:300px">${rng.shuffle(D.SCHICHTEN.slice()).map((w, i) => K.card(`${S.word(w)}<div data-c3-item="t${i + 1}" data-c3-key="${letters[w]}">${S.numBox(38)}</div>`, 300, 50, '', 'display:flex;align-items:center;justify-content:space-between;padding:0 12px;')).join('')}</div>`) +
      S.part(2, 'In welchem Stockwerk ist das? Schreibe den Buchstaben.') + ask5(things, 'd', 48);
    return { html, meta: { dinge: things.map((t) => t[0]) }, extraPages: teacher('Die Stockwerke des Waldes', [{ label: 'Lösung', text: key + ' · ' + keyLine(things.map((t) => [t[0], t[1] + ' (' + letters[t[1]] + ')'])) }, sach]) };
  }
  const sents = tfPick(rng, D.WALD_SAETZE, 2, 2);
  const things = spread(rng, D.SCHICHT_DINGE, (d) => D.SCHICHTEN.indexOf(d[1]), 5, 3);
  const html = S.part(1, 'In welchem Stockwerk ist das? Schreibe den Buchstaben aus dem Bild.') + flex(S.art(pic) + `<div style="display:flex;flex-direction:column;gap:8px;width:330px">${things.map((t, i) => K.card(`${S.sent(t[0], 230)}<div data-c3-item="d${i + 1}" data-c3-key="${letters[t[1]]}">${S.numBox(38)}</div>`, 330, 54, '', 'display:flex;align-items:center;justify-content:space-between;padding:0 12px;')).join('')}</div>`) +
    S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 54, gap: 5 }) +
    S.part(3, 'Schreibe auf, warum das Moos für den Wald wichtig ist.') + wr(1);
  return { html, meta: { dinge: things.map((t) => t[0]), saetze: sents.map((r) => r[0]) }, extraPages: teacher('Die Stockwerke des Waldes', [{ label: 'Lösung', text: keyLine(things.map((t) => [t[0], t[1] + ' (' + letters[t[1]] + ')'])) + ' · ' + rf(sents) + ' · Moos hält Wasser fest wie ein Schwamm.' }, sach]) };
};

/* ================================================================ G3-713 Nahrungsnetz im Wald */
MODES.netz = (lv, rng) => {
  const sach = sachOf('Eine Nahrungskette beginnt immer mit einer Pflanze. Der Pfeil bedeutet „wird gefressen von“: Eichel → Maus → Fuchs, Eichel → Maus → Eule. Viele Ketten zusammen ergeben ein Nahrungsnetz. Fehlen die Mäuse, finden Fuchs und Eule weniger Futter. Menschen schützen den Wald, wenn sie auf den Wegen bleiben, Müll mitnehmen und Bäume pflanzen; sie schaden ihm mit Feuer, Müll und abgerissenen Ästen.');
  const cols = ['schützt den Wald', 'schadet dem Wald'];
  const T = D.NETZ_TIERE;
  const chainCards = (ch, id) => { const perm = S.mix(rng, 3); return { perm, html: S.orderCards({ cards: perm.map((p) => ({ f: T[ch[p]], text: T[ch[p]].de })), key: perm.map((p) => p + 1), cardW: 200, cardH: 186, figSize: 84, id }) }; };
  const people = (n) => rowsMixed(rng, two(rng, D.WALD_MENSCH, (r) => r[1] === 'schuetzt', n).map(([t, k]) => ({ text: t, key: k === 'schuetzt' ? 0 : 1 })));
  if (lv === 1) {
    const ch = rng.pick(D.NETZ_KETTEN); const C = chainCards(ch, 'a'); const rows = people(4);
    const html = S.part(1, 'Wer wird von wem gefressen? Schreibe 1 zur Pflanze, dann 2 und 3.') + C.html +
      ask(rng, D.NETZ_FRAGEN[1], 'q1') + S.part(2, 'Schützt das den Wald, oder schadet es ihm? Kreuze an.') + S.sortTable({ cols, rows, colW: 130, rowH: 48, headH: 40, gap: 5 });
    return { html, meta: { kette: ch, menschen: rows.map((r) => r.text) }, extraPages: teacher('Nahrungsnetz im Wald', [{ label: 'Lösung', text: ch.map((k) => T[k].de).join(' → ') + ' · wird gefressen von · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  if (lv === 2) {
    const ch = rng.pick(D.NETZ_KETTEN); const C = chainCards(ch, 'a'); const rows = people(6);
    const html = S.part(1, 'Ordne die Nahrungskette: Schreibe 1 zur Pflanze, dann 2 und 3.') + C.html +
      ask(rng, D.NETZ_FRAGEN[0], 'q1', 'col') + S.part(2, 'Schützt das den Wald, oder schadet es ihm? Kreuze an.') + S.sortTable({ cols, rows, colW: 130, rowH: 44, headH: 38, gap: 5 });
    return { html, meta: { kette: ch, menschen: rows.map((r) => r.text) }, extraPages: teacher('Nahrungsnetz im Wald', [{ label: 'Lösung', text: ch.map((k) => T[k].de).join(' → ') + ' · ' + D.NETZ_FRAGEN[0][1][0] + ' · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  const sents = tfPick(rng, D.NETZ_SAETZE.filter((r) => !/keine Mäuse/.test(r[0])), 2, 1);
  const all = ['eichel', 'maus', 'eichhoernchen', 'fuchs', 'eule'];
  const html = S.part(1, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 }) + ask(rng, D.NETZ_FRAGEN[0], 'q1', 'col') +
    S.part(2, 'Lege ein Nahrungsnetz: Zeichne Pfeile von dem, was gefressen wird, zu dem, der frisst.') +
    K.card(`<div style="display:flex;justify-content:space-between;width:${W - 40}px">${rng.shuffle(all.slice()).map((k) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${S.fig(T[k], 74)}${S.word(T[k].de)}</div>`).join('')}</div>`, W, 200, '', 'display:flex;align-items:flex-start;padding:10px 20px;');
  return { html, meta: { saetze: sents.map((r) => r[0]) }, extraPages: teacher('Nahrungsnetz im Wald', [{ label: 'Lösung', text: rf(sents) + ' · ' + D.NETZ_FRAGEN[0][1][0] + ' · Netz: Eichel → Maus, Eichel → Eichhörnchen, Maus → Fuchs, Maus → Eule; auch richtig: Eichhörnchen → Fuchs, Eichhörnchen → Eule.' }, sach]) };
};

/* ================================================================ G3-714 Lebensräume vergleichen */
MODES.messen = (lv, rng) => {
  const sach = sachOf('An einem sonnigen Sommertag ist es im Wald kühler und dunkler als auf der Wiese; der Boden im Wald und am Teich ist meist feucht, auf der Wiese eher trocken. Gemessen wird immer gleich: Thermometer in Kopfhöhe, im Schatten der Hand, zwei Minuten warten. Kleintiere werden mit der Becherlupe nur kurz beobachtet und dort freigelassen, wo sie gefunden wurden.');
  const O = D.MESS_ORTE; const ks = ['wald', 'wiese', 'teich'];
  const t = Object.fromEntries(ks.map((k) => [k, rng.pick(O[k].t)]));
  const therm = (k, h) => `<div data-s3-ort="${k}" style="display:flex;flex-direction:column;align-items:center;gap:2px">${S.art(thermometer({ value: t[k], min: 0, max: 40, step: 2, labelEvery: 5, height: h }).svg)}${S.word(O[k].de)}</div>`;
  const row3 = (h) => `<div style="display:flex;justify-content:space-around;width:${W}px">${ks.map((k) => therm(k, h)).join('')}</div>`;
  const read = (k, i) => S.numRow(S.sent(`Wie warm ist es ${O[k].de}?`, W - 200), t[k], 'z' + i, 48, '°C');
  const key = keyLine(ks.map((k) => [O[k].de, t[k] + ' °C']));
  if (lv === 1) {
    const q = rng.int(0, 2);
    const html = S.part(1, 'Lies die Thermometer ab. Schreibe die Temperatur.') + row3(250) + `<div style="display:flex;flex-direction:column;gap:6px">${rng.shuffle(ks.slice()).map((k, i) => read(k, i + 1)).join('')}</div>` +
      S.part(2, `Wo zeigt das Thermometer ${t[ks[q]]} °C?`) + S.choose('Kreuze den Ort an.', ks.map((k) => O[k].de), q, 'q1', rng);
    return { html, meta: { temp: ks.map((k) => t[k]), frage: ks[q] }, extraPages: teacher('Lebensräume vergleichen', [{ label: 'Lösung', text: key + ` · ${t[ks[q]]} °C: ${O[ks[q]].de}` }, sach]) };
  }
  if (lv === 2) {
    const html = S.part(1, 'Lies die Thermometer ab. Schreibe die Temperatur.') + row3(230) + `<div style="display:flex;flex-direction:column;gap:6px">${rng.shuffle(ks.slice()).map((k, i) => read(k, i + 1)).join('')}</div>` +
      S.part(2, 'Rechne.') + S.numRow(S.sent('Um wie viel Grad ist es auf der Wiese wärmer als im Wald?', W - 200), t.wiese - t.wald, 'z4', 52, '°C') +
      S.numRow(S.sent('Um wie viel Grad ist es am Teich wärmer als im Wald?', W - 200), t.teich - t.wald, 'z5', 52, '°C');
    return { html, meta: { temp: ks.map((k) => t[k]) }, extraPages: teacher('Lebensräume vergleichen', [{ label: 'Lösung', text: key + ` · Wiese − Wald: ${t.wiese - t.wald} °C · Teich − Wald: ${t.teich - t.wald} °C` }, sach]) };
  }
  const sents = tfPick(rng, D.MESS_SAETZE, 2, 2);
  const html = S.part(1, 'Lies die Thermometer ab und rechne.') + row3(200) +
    S.numRow(S.sent('Um wie viel Grad ist es auf der Wiese wärmer als im Wald?', W - 200), t.wiese - t.wald, 'z1', 52, '°C') +
    S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 }) +
    S.part(3, 'Zeichne ein Tier, das du mit der Becherlupe beobachtet hast.') + draw('mein Tier', 110);
  return { html, meta: { temp: ks.map((k) => t[k]), saetze: sents.map((r) => r[0]) }, extraPages: teacher('Lebensräume vergleichen', [{ label: 'Lösung', text: key + ` · ${t.wiese - t.wald} °C · ` + rf(sents) }, sach]) };
};

/* ================================================================ G3-715 Getreidearten erkennen (page drawings, art batch C) */
const slotsIn = (...lists) => [...new Set([].concat(...lists).filter((f) => f && f.slot).map((f) => f.slot))];
/** the page drawings among the figures (art batch C, 2026-12-08: the ears, su-de-1-kit.js fig { art }) */
const artsIn = (...lists) => [...new Set([].concat(...lists).filter((f) => f && f.art).map((f) => f.art))];
MODES.getreide = (lv, rng) => {
  const sach = sachOf('Weizen hat eine dichte Ähre mit kurzen oder ohne Grannen, Roggen eine lange, schmale, nickende Ähre mit Grannen, Gerste eine Ähre mit sehr langen Grannen. Hafer trägt keine Ähre, sondern eine Rispe mit hängenden Ährchen, Mais einen Kolben. Getreide ist ein Gras: Der Halm ist hohl und hat Knoten; aus den Körnern macht man Mehl, Grieß und Haferflocken.');
  const G = D.GETREIDE, N = D.GETREIDE_NAMEN;
  const nums = {}; rng.shuffle([1, 2, 3, 4, 5, 6]).forEach((x, i) => { nums[D.HALM_TEILE[i]] = x; });
  const plant = (px) => A3.getreide(px, nums);
  const match = (ks, h, fs) => { const perm = S.mix(rng, ks.length); return S.matchBoard({ lefts: ks.map((k) => ({ f: G[k] })), rights: perm.map((p) => ({ text: N[ks[p]] })), key: ks.map((_, i) => perm.indexOf(i)), cardW: 200, rightW: 220, cardH: h, figSize: fs, gap: 6 }); };
  const keyP = (ws) => keyLine(ws.map((w) => [w, nums[w]]));
  if (lv === 1) {
    const ks = take(rng, Object.keys(G), 3); const ws = take(rng, D.HALM_TEILE, 4);
    const html = S.part(1, 'Welche Getreideart ist das? Verbinde.') + match(ks, 114, 106) +
      S.part(2, 'Schau dir die Getreidepflanze an. Schreibe die Nummer zu jedem Teil.') + labelled(plant(300), ws, (w) => nums[w], 't', 260);
    return { html, meta: { getreide: ks, teile: ws, art: artsIn(ks.map((k) => G[k])), slots: slotsIn(ks.map((k) => G[k])) }, extraPages: teacher('Getreidearten erkennen', [{ label: 'Lösung', text: keyLine(ks.map((k) => [G[k].de, N[k]])) + ' · ' + keyP(ws) }, sach]) };
  }
  if (lv === 2) {
    const ws = rng.shuffle(D.HALM_TEILE.slice());
    const ks = take(rng, Object.keys(G), 3);
    const html = S.part(1, 'Beschrifte die Getreidepflanze: Schreibe die Nummer zu jedem Teil.') + labelled(plant(330), ws, (w) => nums[w], 't', 260, 44, 6) +
      S.part(2, 'Welche Getreideart ist das? Verbinde.') + match(ks, 100, 92);
    return { html, meta: { teile: ws, getreide: ks, art: artsIn(ks.map((k) => G[k])), slots: slotsIn(ks.map((k) => G[k])) }, extraPages: teacher('Getreidearten erkennen', [{ label: 'Lösung', text: keyP(D.HALM_TEILE) + ' · ' + keyLine(ks.map((k) => [G[k].de, N[k]])) }, sach]) };
  }
  const ks = take(rng, Object.keys(G), 4);
  // a sentence that describes a grain drawn in part 1 is left out (it would name the drawing; native read, art batch C)
  const sents = tfPick(rng, D.GETREIDE_SAETZE.filter((r) => !ks.includes(r[2])), 2, 2);
  const html = S.part(1, 'Welche Getreideart ist das? Verbinde.') + match(ks, 80, 72) +
    S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 46, gap: 5 }) +
    S.part(3, 'Welches Getreide hat eine Rispe?') + S.choose('Kreuze an.', ['Weizen', 'Hafer', 'Gerste'], 1, 'q1', rng); // not Mais: its tassel is a Rispe too
  return { html, meta: { getreide: ks, saetze: sents.map((r) => r[0]), art: artsIn(ks.map((k) => G[k])), slots: slotsIn(ks.map((k) => G[k])) }, extraPages: teacher('Getreidearten erkennen', [{ label: 'Lösung', text: keyLine(ks.map((k) => [G[k].de, N[k]])) + ' · ' + rf(sents) + ' · Hafer' }, sach]) };
};

/* ================================================================ G3-716 Vom Korn zum Brot */
MODES.brot = (lv, rng) => {
  const sach = sachOf('Vom Korn zum Brot: säen (im Herbst Wintergetreide, im Frühling Sommergetreide), wachsen, im Sommer ernten (der Mähdrescher mäht und drischt in einem Gang), in der Mühle zu Mehl mahlen, mit Wasser, Salz und Hefe oder Sauerteig zu Teig kneten, gehen lassen, formen, backen. In der Bäckerei backen wenige Menschen mit der Hand für den eigenen Laden; in der Brotfabrik machen Maschinen Tausende gleiche Brote, die Lastwagen in viele Supermärkte bringen.');
  const cols = ['in der Bäckerei', 'in der Brotfabrik'];
  const srt = (n) => rowsMixed(rng, two(rng, D.BACKEN, (r) => r[1] === 'baeckerei', n).map(([t, k]) => ({ text: t, key: k === 'baeckerei' ? 0 : 1 })));
  const tbl = (rows, h) => S.sortTable({ cols: [{ text: cols[0], f: D.BROT_BILDER.baecker }, { text: cols[1], f: D.BROT_BILDER.brot }], rows, colW: 130, rowH: h, headH: 84, headFig: 52, gap: 5 });
  if (lv === 1) {
    const idx = [0, 2, 3, 5]; const perm = S.mix(rng, 4); const rows = srt(4);
    const figs = idx.map((i) => D.BROT_SCHRITT_BILDER[i]);   // each step beside its picture (art wiring 2026-12-08)
    const html = S.part(1, 'Vom Korn zum Brot: In welcher Reihenfolge? Schreibe 1 bis 4.') + textOrder(idx.map((i) => D.BROT_SCHRITTE[i]), perm, 'n', 80, figs, 72) +
      S.part(2, 'Wo wird das Brot so gemacht? Kreuze an.') + tbl(rows, 50);
    return { html, meta: { schritte: perm, backen: rows.map((r) => r.text), art: artsIn(figs) }, extraPages: teacher('Vom Korn zum Brot', [{ label: 'Lösung', text: idx.map((i, k) => `${k + 1}. ${D.BROT_SCHRITTE[i]}`).join(' ') + ' · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  if (lv === 2) {
    const perm = S.mix(rng, 6); const rows = srt(4);
    const figs = D.BROT_SCHRITTE.map((_, i) => D.BROT_SCHRITT_BILDER[i]);   // all six steps pictured (art batch E, 2026-12-09)
    const html = S.part(1, 'Vom Korn zum Brot: In welcher Reihenfolge? Schreibe 1 bis 6.') + textOrder(D.BROT_SCHRITTE, perm, 'n', 56, figs, 50) +
      S.part(2, 'Wo wird das Brot so gemacht? Kreuze an.') + tbl(rows, 46);
    return { html, meta: { schritte: perm, backen: rows.map((r) => r.text), art: artsIn(figs) }, extraPages: teacher('Vom Korn zum Brot', [{ label: 'Lösung', text: D.BROT_SCHRITTE.map((s, k) => `${k + 1}. ${s}`).join(' ') + ' · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  const sents = tfPick(rng, D.BROT_SAETZE, 2, 1); const rows = srt(4);
  const html = S.part(1, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 }) +
    S.part(2, 'Wo wird das Brot so gemacht? Kreuze an.') + tbl(rows, 48) +
    S.part(3, 'Was ist in der Brotfabrik anders als in der Bäckerei? Schreibe einen Satz.') + wr(2);
  return { html, meta: { saetze: sents.map((r) => r[0]), backen: rows.map((r) => r.text) }, extraPages: teacher('Vom Korn zum Brot', [{ label: 'Lösung', text: rf(sents) + ' · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · zum Beispiel: Maschinen machen viele gleiche Brote auf einmal.' }, sach]) };
};

/* ================================================================ G3-717 Die Kartoffel */
MODES.kartoffel = (lv, rng) => {
  const sach = sachOf('Die Kartoffelpflanze hat Blüten, grüne Früchte (Beeren), Blätter, einen Stängel, Wurzeln und unter der Erde Knollen an Ausläufern. Wir essen nur die gekochte Knolle. Die grünen Früchte, die Blätter, die Keime und grüne Stellen an der Knolle enthalten das Gift Solanin. Anbau: im Frühling Saatkartoffeln legen, aus den Augen wachsen Triebe, im Sommer blüht die Pflanze, unter der Erde wachsen neue Knollen, im Herbst wird geerntet. Die Kartoffel kam aus Südamerika nach Europa.');
  const cols = ['essbar', 'giftig'];
  const nums = {}; rng.shuffle([1, 2, 3, 4, 5, 6]).forEach((x, i) => { nums[D.KARTOFFEL_TEILE[i]] = x; });
  const plant = (px) => A3.kartoffel(px, nums);
  const srt = (n) => rowsMixed(rng, two(rng, D.KARTOFFEL_ESSBAR, (r) => r[1] === 'essbar', n).map(([t, k]) => ({ text: t, key: k === 'essbar' ? 0 : 1 })));
  const keyP = (ws) => keyLine(ws.map((w) => [w, nums[w]]));
  if (lv === 1) {
    const ws = take(rng, D.KARTOFFEL_TEILE, 4); const rows = srt(3);
    const html = S.part(1, 'Schau dir die Kartoffelpflanze an. Schreibe die Nummer zu jedem Teil.') + labelled(plant(330), ws, (w) => nums[w], 't', 250) +
      S.part(2, 'Kann man das essen? Kreuze an.') + S.sortTable({ cols, rows, colW: 110, rowH: 50, headH: 40, gap: 5 });
    return { html, meta: { teile: ws, essbar: rows.map((r) => r.text) }, extraPages: teacher('Die Kartoffel', [{ label: 'Lösung', text: keyP(ws) + ' · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  if (lv === 2) {
    const ws = rng.shuffle(D.KARTOFFEL_TEILE.slice()); const rows = srt(4);
    const html = S.part(1, 'Beschrifte die Kartoffelpflanze: Schreibe die Nummer zu jedem Teil.') + labelled(plant(340), ws, (w) => nums[w], 't', 250, 44, 6) +
      S.part(2, 'Kann man das essen? Kreuze an.') + S.sortTable({ cols, rows, colW: 110, rowH: 44, headH: 38, gap: 5 });
    return { html, meta: { teile: ws, essbar: rows.map((r) => r.text) }, extraPages: teacher('Die Kartoffel', [{ label: 'Lösung', text: keyP(D.KARTOFFEL_TEILE) + ' · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  const perm = S.mix(rng, 5);
  const aus = rowsMixed(rng, two(rng, D.AUS_KARTOFFELN, (x) => x.aus, 4).map((x) => ({ f: x.f, text: x.f.de, key: x.aus ? 0 : 1 })));
  const c2 = ['aus Kartoffeln', 'nicht aus Kartoffeln'];
  const html = S.part(1, 'Wie werden Kartoffeln angebaut? Schreibe 1 bis 5.') + textOrder(D.KARTOFFEL_ANBAU, perm, 'n', 48) +
    S.part(2, 'Wird das aus Kartoffeln gemacht? Kreuze an.') + S.sortTable({ cols: c2, rows: aus, colW: 130, rowH: 62, figSize: 54, headH: 40, gap: 5 });
  return { html, meta: { anbau: perm, gerichte: aus.map((r) => r.text) }, extraPages: teacher('Die Kartoffel', [{ label: 'Lösung', text: D.KARTOFFEL_ANBAU.map((s, k) => `${k + 1}. ${s}`).join(' ') + ' · ' + keyLine(aus.map((r) => [r.text, c2[r.key]])) }, sach]) };
};

/* ================================================================ G3-718 Woher unsere Lebensmittel kommen */
const MON = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
/** a harvest calendar: a row per fruit, a cell per month, the harvest months filled (stamped data-s3-m); with a picture
 *  per fruit (figSize) or the name alone (figSize null) */
function kalender(ks, figSize = 48) {
  const cw = 37, rh = figSize ? figSize + 4 : 34, ch = figSize ? 36 : 28;
  const head = `<div style="display:flex;align-items:center;width:${W}px"><div style="width:${W - 12 * cw}px"></div>${MON.map((m) => `<div style="width:${cw}px;text-align:center;font-weight:800;font-size:14px">${m}</div>`).join('')}</div>`;
  const rows = ks.map((k) => { const s = D.SAISON[k]; return `<div data-s3-frucht="${k}" style="display:flex;align-items:center;width:${W}px;height:${rh}px"><div style="width:${W - 12 * cw}px;display:flex;align-items:center;gap:8px">${figSize ? S.fig(s.f, figSize) : ''}${S.word(s.f.de)}</div>${MON.map((m, i) => `<div ${s.m.includes(i + 1) ? `data-s3-m="${i + 1}" ` : ''}style="width:${cw - 3}px;height:${ch}px;margin-right:3px;border:1.5px solid #6B6B6B;border-radius:4px;background:${s.m.includes(i + 1) ? '#7FB03C' : '#FFFFFF'}"></div>`).join('')}</div>`; }).join('');
  return K.card(`<div style="display:flex;flex-direction:column;gap:3px">${head}${rows}</div>`, W, 'auto', 'data-s3-kalender="1"', 'padding:6px 0;');
}
/** «Werden im <Monat> bei uns <Früchte> geerntet?» — ja for a harvest month, nein for a month three or more months from
 *  the season (never a month next to it or two months off, where the season may begin early or run late) */
function saisonFrage(rng, k, yes) {
  const s = D.SAISON[k];
  const far = Array.from({ length: 12 }, (_, i) => i + 1).filter((m) => s.m.every((h) => Math.min(Math.abs(h - m), 12 - Math.abs(h - m)) >= 3));
  const m = yes ? rng.pick(s.m) : rng.pick(far);
  return [`Werden im ${D.MONATE[m - 1]} bei uns ${s.f.de} geerntet?`, yes];
}
MODES.saison = (lv, rng) => {
  const sach = sachOf('Erntezeiten im Freiland in Deutschland (gerundet): Erdbeeren und Kirschen Juni und Juli, Pflaumen August und September, Äpfel und Birnen August bis Oktober, Kürbisse September bis November. Äpfel gibt es aus dem Lager fast das ganze Jahr. Bananen, Ananas und Orangen wachsen nicht bei uns; sie kommen meist mit dem Schiff. Kurze Wege und Obst der Saison schonen die Umwelt.');
  const cols = ['wächst bei uns', 'kommt von weit her'];
  const ks = take(rng, Object.keys(D.SAISON), lv === 2 ? 4 : 3);
  const qs = (n) => { const out = []; const yes = rng.shuffle(Array.from({ length: n }, (_, i) => i < Math.ceil(n / 2) - (n > 2 && rng.next() < 0.5 ? 1 : 0))); for (let i = 0; i < n; i++) out.push(saisonFrage(rng, ks[i % ks.length], yes[i])); return K.shuffleUnpatterned(rng, out, (r) => r[1]); };
  const her = (n) => rowsMixed(rng, two(rng, D.HERKUNFT, (x) => x.her === 'hier', n).map((x) => ({ f: x.f, text: x.f.de, key: x.her === 'hier' ? 0 : 1 })));
  if (lv === 1) {
    const q = qs(3); const rows = her(4);
    const html = S.part(1, 'Lies den Erntekalender. Grün heißt: Jetzt wird geerntet.') + kalender(ks, 48) + S.tfRows({ rows: q, labels: ['ja', 'nein'], rowH: 46, gap: 5, id: 'k' }) +
      S.part(2, 'Wächst das bei uns, oder kommt es von weit her? Kreuze an.') + S.sortTable({ cols, rows, colW: 140, rowH: 56, figSize: 48, headH: 46, gap: 5 });
    return { html, meta: { kalender: ks, fragen: q.map((r) => r[0]), herkunft: rows.map((r) => r.text) }, extraPages: teacher('Woher unsere Lebensmittel kommen', [{ label: 'Lösung', text: keyLine(q.map(([s, t]) => [s, t ? 'ja' : 'nein'])) + ' · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  if (lv === 2) {
    const q = qs(4); const rows = her(3);
    const html = S.part(1, 'Lies den Erntekalender. Grün heißt: Jetzt wird geerntet.') + kalender(ks, null) + S.tfRows({ rows: q, labels: ['ja', 'nein'], rowH: 46, gap: 5, id: 'k' }) +
      S.part(2, 'Wächst das bei uns, oder kommt es von weit her? Kreuze an.') + S.sortTable({ cols, rows, colW: 140, rowH: 56, figSize: 48, headH: 46, gap: 5 });
    return { html, meta: { kalender: ks, fragen: q.map((r) => r[0]), herkunft: rows.map((r) => r.text) }, extraPages: teacher('Woher unsere Lebensmittel kommen', [{ label: 'Lösung', text: keyLine(q.map(([s, t]) => [s, t ? 'ja' : 'nein'])) + ' · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  const q = qs(2); const sents = tfPick(rng, D.SAISON_SAETZE, 1, 1);
  const html = S.part(1, 'Lies den Erntekalender. Grün heißt: Jetzt wird geerntet.') + kalender(ks, null) + S.tfRows({ rows: q, labels: ['ja', 'nein'], rowH: 46, gap: 5, id: 'k' }) +
    S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 }) + ask(rng, D.SAISON_FRAGEN[0], 'q1', 'col') +
    S.part(3, 'Stelle einen Einkaufskorb für den Herbst zusammen. Schreibe drei Dinge aus der Region auf.') + wr(1);
  return { html, meta: { kalender: ks, fragen: q.map((r) => r[0]), saetze: sents.map((r) => r[0]) }, extraPages: teacher('Woher unsere Lebensmittel kommen', [{ label: 'Lösung', text: keyLine(q.map(([s, t]) => [s, t ? 'ja' : 'nein'])) + ' · ' + rf(sents) + ' · ' + D.SAISON_FRAGEN[0][1][0] + ' · Herbstkorb: zum Beispiel Äpfel, Birnen, Kürbis, Kartoffeln, Möhren, Kohl.' }, sach]) };
};

/* ================================================================ G3-719 Eis, Wasser, Wasserdampf */
MODES.zustand = (lv, rng) => {
  const sach = sachOf('Wasser gibt es fest (Eis), flüssig (Wasser) und gasförmig (Wasserdampf, unsichtbar). Schmelzen: fest wird flüssig. Gefrieren: flüssig wird fest (bei 0 °C). Verdunsten: flüssig wird gasförmig, auch ohne zu kochen. Kondensieren: Wasserdampf wird an einer kalten Fläche wieder zu Tropfen. Wasser kocht bei 100 °C. Ein Versuchsprotokoll hat Vermutung, Beobachtung und Ergebnis.');
  const V = D.VORGAENGE;
  const words = (n) => { const ws = take(rng, V, n); const perm = S.mix(rng, n); return { ws, html: S.matchBoard({ lefts: ws.map((w) => ({ text: w })), rights: perm.map((p) => ({ text: D.VORGANG_TUT[ws[p]] })), key: ws.map((_, i) => perm.indexOf(i)), cardW: 250, rightW: 300, cardH: 52, gap: 6 }) }; };
  const scenes = (n) => rowsMixed(rng, spread(rng, D.ZUSTAND_SZENEN, (s) => V.indexOf(s[1]), 4, n).map(([t, k]) => ({ text: t, key: V.indexOf(k) })));
  if (lv === 1) {
    const M = words(4); const rows = scenes(3);
    const html = S.part(1, 'Was passiert dabei mit dem Wasser? Verbinde.') + M.html +
      S.part(2, 'Welches Fachwort passt? Kreuze an.') + S.sortTable({ cols: V, rows, colW: 92, rowH: 56, headH: 40, gap: 5 }) + ask(rng, D.ZUSTAND_FRAGEN[0], 'q1');
    return { html, meta: { woerter: M.ws, szenen: rows.map((r) => r.text) }, extraPages: teacher('Eis, Wasser, Wasserdampf', [{ label: 'Lösung', text: keyLine(M.ws.map((w) => [w, D.VORGANG_TUT[w]])) + ' · ' + keyLine(rows.map((r) => [r.text, V[r.key]])) + ' · 0 °C' }, sach]) };
  }
  if (lv === 2) {
    const rows = scenes(6); const sents = tfPick(rng, D.ZUSTAND_SAETZE, 2, 2);
    const html = S.part(1, 'Welches Fachwort passt? Kreuze an.') + S.sortTable({ cols: V, rows, colW: 92, rowH: 54, headH: 40, gap: 5 }) +
      S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 });
    return { html, meta: { szenen: rows.map((r) => r.text), saetze: sents.map((r) => r[0]) }, extraPages: teacher('Eis, Wasser, Wasserdampf', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, V[r.key]])) + ' · ' + rf(sents) }, sach]) };
  }
  const P = rng.pick(D.PROTOKOLLE); const sents = tfPick(rng, D.ZUSTAND_SAETZE, 2, 2);
  const html = S.part(1, 'Versuchsprotokoll: ' + P.titel) + K.card(S.sent('Versuch: ' + P.versuch, W - 40), W, 'auto', '', 'padding:10px 16px;') +
    K.fieldRow('Meine Vermutung:', W, 46) + ask(rng, P.beob, 'q1', 'col') + S.choose('Welches Fachwort passt zu deiner Beobachtung?', V, V.indexOf(P.wort), 'q2', rng) +
    S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 });
  return { html, meta: { versuch: P.titel, saetze: sents.map((r) => r[0]) }, extraPages: teacher('Eis, Wasser, Wasserdampf', [{ label: 'Lösung', text: `${P.beob[1][P.beob[2]]} · ${P.wort} · ` + rf(sents) + ' · Die Vermutung ist die eigene der Kinder.' }, sach]) };
};

/* ================================================================ G3-720 Eine Wettervorhersage lesen */
/** a forecast for n days: a weather picture and the highest temperature; one day of rain, one warmest day (both unique) */
function vorhersage(rng, n) {
  const days = D.TAGE.slice(0, n);
  for (let t = 0; t < 500; t++) {
    const w = days.map(() => rng.pick(['sonne', 'wolkig', 'bedeckt', 'sonne', 'wolkig']));
    const r = Math.floor(rng.next() * n); w[r] = 'regen';
    const temp = days.map((d, i) => (w[i] === 'regen' ? 11 + Math.floor(rng.next() * 5) : w[i] === 'sonne' ? 18 + Math.floor(rng.next() * 9) : 14 + Math.floor(rng.next() * 7)));
    const mx = Math.max(...temp);
    if (temp.filter((x) => x === mx).length === 1 && new Set(temp).size >= n - 1) return { days, w, temp };
  }
  throw new Error('su-de-3: no forecast');
}
function vorhersageTabelle(F, figSize) {
  const cw = Math.floor((W - 150) / F.days.length);
  const cells = (f) => F.days.map((d, i) => `<div style="width:${cw}px;display:flex;justify-content:center">${f(d, i)}</div>`).join('');
  return K.card(`<div style="display:flex;flex-direction:column;gap:6px">` +
    `<div style="display:flex;align-items:center"><div style="width:120px"></div>${cells((d) => S.word(d))}</div>` +
    `<div style="display:flex;align-items:center"><div style="width:120px">${S.word('Wetter')}</div>${cells((d, i) => `<div data-s3-tag="${d}" data-s3-wetter="${F.w[i]}">${S.fig(D.WETTERBILD[F.w[i]].f, figSize)}</div>`)}</div>` +
    `<div style="display:flex;align-items:center"><div style="width:120px">${S.word('höchstens')}</div>${cells((d, i) => `<span class="s1-word" data-dk-box data-s3-temp="${F.temp[i]}" style="font-size:20px">${F.temp[i]} °C</span>`)}</div></div>`,
  W, 'auto', 'data-s3-vorhersage="1"', 'padding:10px 14px;');
}
MODES.vorhersage = (lv, rng) => {
  const sach = sachOf('Eine Wettervorhersage zeigt für jeden Tag das Wetter als Bild und die höchste Temperatur. Der Wasserkreislauf: Die Sonne erwärmt Wasser, es verdunstet und steigt als Wasserdampf auf; oben kühlt er ab und kondensiert zu Wolken aus winzigen Tröpfchen; das Wasser fällt als Niederschlag (Regen, Schnee, Hagel) und versickert im Boden oder fließt in Bäche, Flüsse und das Meer.');
  const dayQ = (F, q, d, id) => S.choose(q, F.days, F.days.indexOf(d), id, rng);
  const kreis = (n, h) => { const ks = n === 4 ? D.KREISLAUF.slice() : take(rng, D.KREISLAUF, n); const perm = S.mix(rng, n);
    return { ks, html: S.matchBoard({ lefts: ks.map(([w]) => ({ text: w })), rights: perm.map((p) => ({ text: ks[p][1], long: true })), key: ks.map((_, i) => perm.indexOf(i)), cardW: 190, rightW: 420, cardH: h, gap: 6 }) }; };
  const F = vorhersage(rng, lv === 2 ? 5 : 3);
  const rainy = F.days[F.w.indexOf('regen')], warm = F.days[F.temp.indexOf(Math.max(...F.temp))];
  const i1 = Math.floor(rng.next() * F.days.length);
  const fore = (fs) => vorhersageTabelle(F, fs);
  const tempQ = S.numRow(S.sent(`Wie warm wird es am ${F.days[i1]} höchstens?`, W - 200), F.temp[i1], 'z1', 50, '°C');
  let key = `Regenschirm: ${rainy}`;
  let html, meta;
  if (lv === 1) {
    const K3 = kreis(3, 62);
    html = S.part(1, 'Lies die Wettervorhersage.') + fore(66) + dayQ(F, 'An welchem Tag brauchst du einen Regenschirm?', rainy, 'q1') + tempQ +
      S.part(2, 'Der Wasserkreislauf: Was bedeutet das Fachwort? Verbinde.') + K3.html;
    key += ` · ${F.days[i1]}: ${F.temp[i1]} °C · ` + keyLine(K3.ks);
    meta = { wetter: F.w, temp: F.temp, woerter: K3.ks.map((k) => k[0]) };
  } else if (lv === 2) {
    const K4 = kreis(4, 52);
    const [a, b] = take(rng, F.days.map((d, i) => i), 2).sort((x, y) => F.temp[y] - F.temp[x]);
    const dd = F.temp[a] - F.temp[b];
    const calcQ = dd > 0 ? S.numRow(S.sent(`Um wie viel Grad ist es am ${F.days[a]} wärmer als am ${F.days[b]}?`, W - 200), dd, 'z2', 52, '°C') : '';
    html = S.part(1, 'Lies die Wettervorhersage.') + fore(50) + dayQ(F, 'An welchem Tag brauchst du einen Regenschirm?', rainy, 'q1') + dayQ(F, 'Welcher Tag wird am wärmsten?', warm, 'q2') + tempQ + calcQ +
      S.part(2, 'Der Wasserkreislauf: Was bedeutet das Fachwort? Verbinde.') + K4.html;
    key += ` · am wärmsten: ${warm} · ${F.days[i1]}: ${F.temp[i1]} °C` + (dd > 0 ? ` · ${F.days[a]} − ${F.days[b]}: ${dd} °C` : '') + ' · ' + keyLine(K4.ks);
    meta = { wetter: F.w, temp: F.temp, woerter: K4.ks.map((k) => k[0]) };
  } else {
    const K4 = kreis(4, 54); const sents = tfPick(rng, D.KREISLAUF_SAETZE, 2, 1);
    html = S.part(1, 'Der Wasserkreislauf: Was bedeutet das Fachwort? Verbinde.') + K4.html +
      S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 }) +
      S.part(3, 'Lies die Wettervorhersage.') + fore(52) + dayQ(F, 'An welchem Tag brauchst du einen Regenschirm?', rainy, 'q1');
    key = keyLine(K4.ks) + ' · ' + rf(sents) + ' · ' + key;
    meta = { woerter: K4.ks.map((k) => k[0]), saetze: sents.map((r) => r[0]), wetter: F.w };
  }
  return { html, meta, extraPages: teacher('Der Wasserkreislauf und das Wetter', [{ label: 'Lösung', text: key }, sach]) };
};

/* ================================================================ G3-721 Wasser ist kostbar */
MODES.sparen = (lv, rng) => {
  const sach = sachOf('In Deutschland braucht jeder Mensch am Tag etwa 125 Liter Wasser. Ein Vollbad braucht etwa 140 bis 160 Liter, eine kurze Dusche etwa 40 bis 60 Liter, eine Toilettenspülung mit der großen Taste 6 bis 9 Liter, mit der kleinen etwa 3 Liter. Unser Trinkwasser kommt meist aus dem Grundwasser. Altöl, Farbreste und Medikamente gehören nie in den Ausguss oder die Toilette: Medikamente in den Restmüll oder in die Apotheke, Altöl und Farben zur Sammelstelle.');
  const cols = ['spart Wasser', 'verschwendet Wasser'];
  // every row beside its picture (art batch E, 2026-12-09): every row of the bank is pictured, so no picture tells its column
  // a row a sum of the same page answers («Wie viele Liter sparst du, wenn du duschst …») never stands in the sort (pedagogical check 2026-12-09):
  // level 1 always sums the shower, level 2 may sum the shower and the small flush button
  const told = (lv) => (lv === 1 ? /duschen/ : /duschen|Spültaste/);
  const srt = (n) => rowsMixed(rng, two(rng, D.WASSER_SPAREN.filter((x) => !told(lv).test(x.text)), (x) => x.key === 'spart', n).map((x) => ({ f: x.f, text: x.text, long: true, key: x.key === 'spart' ? 0 : 1 })));
  const L = D.LITER; const bad = rng.pick(L.bad), du = rng.pick(L.dusche), gr = rng.pick(L.gross), kl = L.klein[0], n = 3 + Math.floor(rng.next() * 4);
  const r1 = [`Ein Vollbad braucht etwa ${bad} Liter Wasser, eine kurze Dusche etwa ${du} Liter. Wie viele Liter sparst du, wenn du duschst, statt zu baden?`, bad - du];
  const r2 = [`Eine kurze Dusche braucht etwa ${du} Liter Wasser. Wie viele Liter brauchen ${n} Duschen?`, n * du];
  const r3 = [`Die große Spültaste braucht ${gr} Liter Wasser, die kleine ${kl} Liter. Wie viele Liter sparst du bei ${n} Spülungen mit der kleinen Taste?`, n * (gr - kl)];
  const calc = (rows, id0 = 1) => rows.map(([s, k], i) => S.numRow(S.sent(s, W - 190), k, 'z' + (i + id0), 72, 'Liter')).join('');
  if (lv === 1) {
    const rows = srt(4);
    const html = S.part(1, 'Wird hier Wasser gespart oder verschwendet? Kreuze an.') + S.sortTable({ cols, rows, colW: 120, rowH: 64, figSize: 58, headH: 40, gap: 5 }) +
      S.part(2, 'Rechne.') + calc([r1]) + S.part(3, 'Male, wie du Wasser sparst.') + draw('Ich spare Wasser', 160);
    return { html, meta: { dinge: rows.map((r) => r.text), liter: [bad, du], art: artsIn(rows.map((r) => r.f)) }, extraPages: teacher('Wasser ist kostbar', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + ` · ${bad - du} Liter` }, sach]) };
  }
  if (lv === 2) {
    const rows = srt(5); const rr = rng.shuffle([r1, r2, r3]).slice(0, 2);
    const html = S.part(1, 'Wird hier Wasser gespart oder verschwendet? Kreuze an.') + S.sortTable({ cols, rows, colW: 120, rowH: 60, figSize: 54, headH: 40, gap: 5 }) +
      S.part(2, 'Rechne.') + calc(rr);
    return { html, meta: { dinge: rows.map((r) => r.text), liter: rr.map((r) => r[1]), art: artsIn(rows.map((r) => r.f)) }, extraPages: teacher('Wasser ist kostbar', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · ' + rr.map((r) => r[1] + ' Liter').join(' · ') }, sach]) };
  }
  const c2 = ['verschmutzt das Wasser', 'schützt das Wasser'];
  const rows = rowsMixed(rng, two(rng, D.WASSER_SCHUTZ, (r) => r[1] === 'verschmutzt', 5).map(([t, k]) => ({ f: D.WASSER_SCHUTZ_BILDER[t], text: t, long: true, key: k === 'verschmutzt' ? 0 : 1 })));
  const sents = tfPick(rng, D.WASSER3_SAETZE, 1, 2);
  const html = S.part(1, 'Wird das Wasser verschmutzt oder geschützt? Kreuze an.') + S.sortTable({ cols: c2, rows, colW: 140, rowH: 56, figSize: 52, headH: 46, gap: 5 }) +
    S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 }) +
    S.part(3, 'Schreibe zwei Ideen auf, wie du zu Hause Wasser sparst.') + wr(2);
  return { html, meta: { dinge: rows.map((r) => r.text), saetze: sents.map((r) => r[0]), art: artsIn(rows.map((r) => r.f)) }, extraPages: teacher('Wasser ist kostbar', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, c2[r.key]])) + ' · ' + rf(sents) + ' · Die Sparideen sind die eigenen der Kinder.' }, sach]) };
};

module.exports = { MODES, two, spread, labelled, optRow, pairBoard, sachOf, wr, slotsIn, artsIn };
