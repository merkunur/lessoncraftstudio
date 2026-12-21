/**
 * su-de-g6-p3.js — Batch DE-G6 (2026-12-21): Klasse-3 Sachunterricht pages, part 2 (G3-208 to G3-214): Klassenzimmer als
 * Modell, EVA-Prinzip, Roboter programmieren, Rollenspiel Gemeinderat, Bedeutung der Sinne, Wiesenpflanzen bestimmen,
 * Verkehrszeichen und Regeln für Radfahrer. Robot runs, scale sizes, change and votes are computed here and recomputed by
 * the gate; the plant key is walked by the gate from the plants' features.
 */
'use strict';
const GA = require('../../types/_shared/su-de-g6-art.js');
const ENG = require('../../types/_shared/su-de-g6.js');
const S1 = require('../../types/_shared/su-de-1-kit.js');   // the drawing slots of the picture key   // the copy number (1, 2, …) of the page being built
const S = require('../../types/_shared/su-de-1-kit.js');
const TYPES = {};
const NW = 'Lehrplan Sachunterricht Nordrhein-Westfalen (2021), Klasse 3/4';
const SN3 = 'Lehrplan Grundschule Sachsen, Sachunterricht Klasse 3';
const W = 675;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ================================================================ G3-208 Klassenzimmer als Modell (NW SU.4.1.k2) */
const DARST = [
  { l: 'das Modell', r: 'verkleinert zum Anfassen, von allen Seiten zu sehen' },
  { l: 'der Plan', r: 'flach gezeichnet, von oben gesehen' },
  { l: 'das Foto', r: 'genau, aber nur von einer Seite' },
  { l: 'der echte Raum', r: 'groß genug, um darin herumzugehen' },
];
const MOD_TF = [
  ['Im Modell ist alles kleiner als in Wirklichkeit.', true], ['Ein Modell zeigt jede Kleinigkeit, sogar jeden Stift.', false],
  ['Im Modell ist alles gleich stark verkleinert.', true], ['Auf einem Plan sieht man den Raum von der Seite.', false],
  ['Ein Modell kann man aus Schachteln und Pappe bauen.', true], ['Im Modell darf ein Stuhl größer sein als der Schrank.', false],
  ['Ein Modell hilft, einen Raum zu planen, bevor man Möbel rückt.', true],
];
// [thing, real size in cm, the word for the size]
const MASS = [['Der Tisch', 120, 'lang'], ['Die Tafel', 200, 'breit'], ['Die Tür', 100, 'breit'], ['Der Schrank', 180, 'hoch'], ['Das Fenster', 140, 'breit'], ['Der Stuhl', 80, 'hoch'], ['Das Regal', 160, 'hoch'], ['Das Klassenzimmer', 800, 'lang']];
TYPES.modell = {
  title: 'Unser Klassenzimmer als Modell',
  levels(lv, rng) {
    const m = rng.shuffle(MASS.slice());
    const fw = (x) => ({ t: `${x[0]} ist in Wirklichkeit ${x[1]} cm ${x[2]}. Wie ${x[2]} ist er im Modell?`.replace(/ist er im/, x[0].startsWith('Die ') ? 'ist sie im' : x[0].startsWith('Das ') ? 'ist es im' : 'ist er im'), a: String(x[1] / 20), unit: 'cm' });
    const bw = (x) => ({ t: `${x[0]} ist im Modell ${x[1] / 20} cm ${x[2]}. Wie ${x[2]} ist ${x[0].startsWith('Die ') ? 'sie' : x[0].startsWith('Das ') ? 'es' : 'er'} in Wirklichkeit?`, a: String(x[1]), unit: 'cm' });
    const scale = { kind: 'text', q: 'Unser Modell ist 20-mal kleiner als das echte Klassenzimmer.', paras: ['20 cm in Wirklichkeit sind 1 cm im Modell.'] };
    const tf = (n) => ({ kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: MOD_TF, n });
    if (lv === 1) return [{ kind: 'match', q: 'Was zeigt was? Verbinde.', pairs: DARST, n: 4, lw: 200, rw: 400 }, tf(3)];
    if (lv === 2) return [tf(3), scale, { kind: 'fill', q: 'Rechne die Maße für das Modell.', items: [fw(m[0]), fw(m[1])], keepOrder: true, boxW: 70 }];
    return [scale, { kind: 'fill', q: 'Rechne.', items: [fw(m[0]), fw(m[1]), bw(m[2])], keepOrder: true, boxW: 70 },
      { kind: 'write', q: 'Was lässt du in deinem Modell weg? Warum?', lines: 3, own: 'Dinge, die im Modell fehlen dürfen (Stifte, Bilder, Kleinigkeiten), mit einem Grund: zu klein, für die Raumaufteilung nicht wichtig, ein Modell vereinfacht.' }];
  },
  wissen: 'Ein Modell zeigt einen Raum verkleinert und vereinfacht: Alles ist gleich stark verkleinert, Kleinigkeiten fehlen. Ein Plan zeigt den Raum flach von oben, ein Foto genau, aber nur von einer Seite. Beim Maßstab 1 : 20 wird alles 20-mal kleiner: Ein Tisch von 120 cm ist im Modell 6 cm lang.',
  sogeht: 'Die Kinder messen Möbel und Raum, rechnen die Maße durch 20 und bauen das Klassenzimmer aus Schachteln und Pappe. Danach vergleichen sie Modell, Plan und Foto und sprechen darüber, was weggelassen wurde.',
  lp: `${NW}, Bereich Raum, Umwelt und Mobilität; hier: Räume als Modell, Plan und Foto darstellen.`,
};

/* ================================================================ G3-209 EVA-Prinzip (NW SU.5.1.k3) */
const EVA = ['Eingabe', 'Verarbeitung', 'Ausgabe'];
const EVA_SORT = [
  { t: 'Ich werfe Geld ein und drücke die Taste für Apfelsaft.', k: 0 }, { t: 'Der Automat prüft das Geld und rechnet das Wechselgeld aus.', k: 1 }, { t: 'Die Flasche und das Wechselgeld fallen ins Fach.', k: 2 },
  { t: 'Ich tippe 7 + 5 in den Taschenrechner.', k: 0 }, { t: 'Der Taschenrechner rechnet.', k: 1 }, { t: 'Auf dem Display des Taschenrechners steht 12.', k: 2 },
  { t: 'Ich wähle am Fahrkartenautomaten mein Ziel.', k: 0 }, { t: 'Der Fahrkartenautomat sucht den Preis heraus.', k: 1 }, { t: 'Die Fahrkarte kommt heraus.', k: 2 },
  { t: 'Ich drücke den Knopf an der Fußgängerampel.', k: 0 }, { t: 'Die Ampel prüft, wie lange die Autos schon Grün haben.', k: 1 }, { t: 'Das grüne Männchen leuchtet.', k: 2 },
];
const DRINKS = ['Apfelsaft', 'Wasser', 'Kakao', 'Orangensaft', 'Tee'];
const ct = (c) => `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')}`;
const VER = { q: 'Was ist beim Taschenrechner die Verarbeitung?', opts: ['Er rechnet 7 + 5 aus.', 'Ich tippe 7 + 5 ein.', 'Auf dem Display steht 12.'], right: 'Er rechnet 7 + 5 aus.', optW: 280 };
const VER2 = { q: 'Was ist am Fahrkartenautomaten die Ausgabe?', opts: ['Die Fahrkarte kommt heraus.', 'Ich wähle mein Ziel.', 'Der Automat sucht den Preis heraus.'], right: 'Die Fahrkarte kommt heraus.', optW: 300 };
TYPES.eva = {
  title: 'Eingabe, Verarbeitung, Ausgabe: So arbeitet ein Automat',
  levels(lv, rng) {
    const d = rng.shuffle(DRINKS.slice());
    const price = () => rng.pick([60, 70, 80, 90, 110, 120, 130, 140, 150, 160, 170, 180]);
    const p1 = price(); let p2 = price(); while (p2 === p1) p2 = price();
    const c1 = { t: `${d[0]} kostet ${ct(p1)} €. Du wirfst 2 € ein. Wie viel Wechselgeld gibt der Automat aus?`, a: ct(200 - p1), unit: '€' };
    const c2 = { t: `${d[1]} kostet ${ct(p2)} €. Du wirfst 2 € ein. Wie viel Wechselgeld gibt der Automat aus?`, a: ct(200 - p2), unit: '€' };
    const s = (n) => ({ kind: 'sort', q: 'Eingabe, Verarbeitung oder Ausgabe? Kreuze an.', pool: EVA_SORT, n, cols: EVA, colW: 112, cover: true });
    if (lv === 1) return [s(4), { kind: 'fill', q: 'Du bist der Getränkeautomat. Rechne.', items: [c1], boxW: 80 }];
    if (lv === 2) return [s(3), { kind: 'fill', q: 'Du bist der Getränkeautomat. Rechne.', items: [c1, c2], keepOrder: true, boxW: 80 }];
    return [{ kind: 'fill', q: 'Du bist der Getränkeautomat. Rechne.', items: [c1, c2], keepOrder: true, boxW: 80 }, { kind: 'ask', q: 'Kreuze an.', items: [VER, VER2] },
      { kind: 'write', q: 'Wähle ein Gerät (zum Beispiel Waschmaschine, Mikrowelle, Tablet). Was ist die Eingabe, die Verarbeitung und die Ausgabe?', lines: 2, own: 'Ein Gerät mit allen drei Schritten in der richtigen Rolle, zum Beispiel Mikrowelle: Eingabe Zeit einstellen und Start drücken; Verarbeitung die Mikrowelle zählt die Zeit und erwärmt; Ausgabe das warme Essen und das Piepen.' }];
  },
  wissen: 'Viele Geräte arbeiten nach dem EVA-Prinzip: Eingabe (man gibt etwas ein: Geld, Tastendruck, Ziel), Verarbeitung (das Gerät prüft, rechnet, sucht), Ausgabe (das Gerät gibt etwas aus: Getränk, Wechselgeld, Fahrkarte, Anzeige, Ton). Ein Computer verarbeitet Daten genauso.',
  sogeht: 'Spielen Sie einen Getränkeautomaten nach: Ein Kind ist der Automat (Karton mit Schlitz), andere geben Spielgeld und eine Wahl ein; der Automat prüft, rechnet das Wechselgeld und gibt aus. Danach ordnen die Kinder die Schritte.',
  lp: `${NW}, Bereich Technik, digitale Technologie und Arbeit; hier: Eingabe, Verarbeitung und Ausgabe an Automaten.`,
};

/* ================================================================ G3-210 Roboter programmieren (NW SU.5.1.k4) */
const D = GA.DIRS, N = 5, CELL = 40;
const WORD = { o: 'oben', u: 'unten', l: 'links', r: 'rechts' };
const THN = { stern: 'beim Stern', apfel: 'beim Apfel', ball: 'beim Ball' };
const key = (p) => p.join(',');
const free = (p, occ) => p[0] >= 0 && p[1] >= 0 && p[0] < N && p[1] < N && !occ.has(key(p));
const cellsOf = (start, prog) => { const out = []; let [x, y] = start; for (const c of prog) { x += D[c][0]; y += D[c][1]; out.push([x, y]); } return out; };
/** a random walk of length len from start, never back, never on a tree or off the grid */
function walk(rng, start, len, trees) {
  const occ = new Set(trees.map(key));
  for (let t = 0; t < 200; t++) {
    let p = start.slice(), prog = '', ok = true; const seen = new Set([key(start)]);
    for (let i = 0; i < len; i++) {
      const opts = 'oulr'.split('').filter((c) => { const q = [p[0] + D[c][0], p[1] + D[c][1]]; return free(q, occ) && !seen.has(key(q)); });
      if (!opts.length) { ok = false; break; }
      const c = rng.pick(opts); p = [p[0] + D[c][0], p[1] + D[c][1]]; seen.add(key(p)); prog += c;
    }
    if (ok) return prog;
  }
  return null;
}
function scene(rng, len) {
  for (;;) {
    const start = [rng.int(0, N - 1), rng.int(0, N - 1)];
    const trees = []; while (trees.length < 3) { const t = [rng.int(0, N - 1), rng.int(0, N - 1)]; if (key(t) !== key(start) && !trees.some((x) => key(x) === key(t))) trees.push(t); }
    const prog = walk(rng, start, len, trees); if (!prog) continue;
    const end = GA.run(start, prog, N, trees); if (!end) continue;
    return { start, trees, prog, end, path: cellsOf(start, prog) };
  }
}
/** the other things on free cells off the path; one on the place a left-right mix-up would reach, when that is possible */
function placeThings(rng, sc, at, names) {
  const used = new Set([key(sc.start), ...sc.trees.map(key), ...sc.path.map(key)]);
  const things = { [at]: sc.end };
  const mirror = [...sc.prog].map((c) => ({ l: 'r', r: 'l', o: 'o', u: 'u' })[c]).join('');
  const mEnd = GA.run(sc.start, mirror, N, []);
  const rest = names.filter((n) => n !== at);
  let i = 0;
  if (mEnd && !used.has(key(mEnd))) { things[rest[0]] = mEnd; used.add(key(mEnd)); i = 1; }
  for (; i < rest.length; i++) { let c; do { c = [rng.int(0, N - 1), rng.int(0, N - 1)]; } while (used.has(key(c))); things[rest[i]] = c; used.add(key(c)); }
  return things;
}
const figure = (sc, things, numbered) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${GA.program(sc.prog, 28, numbered)}${GA.robotGrid({ n: N, start: sc.start, things, trees: sc.trees, cell: CELL })}</div>`;
const FIGW = 24 + N * CELL + 6;
function whereItem(rng, at, keyQ) {
  const sc = scene(rng, rng.int(4, 6));
  const things = placeThings(rng, sc, at, ['stern', 'apfel', 'ball']);
  return { q: 'Wo kommt der Roboter an?', keyQ, opts: Object.values(THN), right: THN[at], optW: 130, svg: figure(sc, things, false), svgW: FIGW, svgH: FIGW + 44 };
}
/** which of three programs leads to the star: one right, one meets a tree or leaves the field, one ends next to the star */
function whichPart(rng) {
  for (;;) {
    const sc = scene(rng, 5);
    const things = { stern: sc.end };
    const occ = new Set(sc.trees.map(key));
    // a program that hits a tree or leaves the grid: change one command so the walk is cut
    let bad = null, near = null;
    for (const i of rng.shuffle([0, 1, 2, 3, 4])) for (const c of rng.shuffle(['o', 'u', 'l', 'r'])) {
      if (c === sc.prog[i]) continue;
      const q = sc.prog.slice(0, i) + c + sc.prog.slice(i + 1), e = GA.run(sc.start, q, N, sc.trees);
      if (!bad && e === null) bad = q;
      if (!near && e && key(e) !== key(sc.end) && !occ.has(key(e))) near = q;
    }
    if (!bad || !near || bad === near) continue;
    const labs = ['A', 'B', 'C'], wr = rng.shuffle([bad, near]), ri = (ENG.copyNo() + rng.int(0, 1)) % 3, progs = wr.slice(0, ri).concat([sc.prog], wr.slice(ri));
    const right = 'Programm ' + labs[progs.indexOf(sc.prog)];
    const svgg = GA.robotGrid({ n: N, start: sc.start, things, trees: sc.trees, cell: CELL });
    const rowH = 46, h = Math.max(FIGW + 12, 16 + 2 * 22 + 8 + 3 * rowH + 2 * 6);
    const rows = progs.map((p, i) => `<div style="display:flex;align-items:center;gap:10px;height:${rowH}px">${S.tickOpt('Programm ' + labs[i], 'Programm ' + labs[i] === right, 24)}<span class="c3-optw" data-dk-box style="font:800 17px Nunito,sans-serif;width:116px">Programm ${labs[i]}</span>${GA.program(p, 28, false)}</div>`).join('');
    return { rows: 1, render: (d) => ({ html: `<div class="l2-card" data-dk-box style="width:${W}px;box-sizing:border-box;height:${h + d}px;display:flex;align-items:center;gap:16px;padding:6px 14px">${svgg}<div style="display:flex;flex-direction:column;gap:6px">${S.sent('Welches Programm bringt den Roboter zum Stern, ohne gegen einen Baum zu fahren?', W - 28 - FIGW - 16)}<div data-c3-item="g6-prog" data-c3-key="${esc(right)}" style="display:flex;flex-direction:column;gap:6px">${rows}</div></div></div>`, h: h + d }),
      key: `Welches Programm führt zum Stern? ${right}.`, meta: ['programm-zum-stern'] };
  }
}
/** one wrong command: exactly one place where a change of the command brings the robot to the apple */
function fixPart(rng) {
  for (;;) {
    const sc = scene(rng, rng.int(5, 6));
    const i = rng.int(0, sc.prog.length - 1), c = rng.pick('oulr'.split('').filter((x) => x !== sc.prog[i]));
    const wrong = sc.prog.slice(0, i) + c + sc.prog.slice(i + 1);
    const fixes = new Set();
    for (let j = 0; j < wrong.length; j++) for (const x of 'oulr') { if (x === wrong[j]) continue; const q = wrong.slice(0, j) + x + wrong.slice(j + 1), e = GA.run(sc.start, q, N, sc.trees); if (e && key(e) === key(sc.end)) fixes.add(j); }
    if (fixes.size !== 1 || !fixes.has(i)) continue;
    const things = placeThings(rng, sc, 'apfel', ['apfel', 'ball']);
    const sc2 = { ...sc, prog: wrong };
    return { sc, things, item: { q: 'Das Programm soll den Roboter zum Apfel bringen. Ein Befehl ist falsch. Welcher?', opts: [...wrong].map((_, j) => `Befehl ${j + 1}`), right: `Befehl ${i + 1}`, inOrder: true, optW: 100, svg: figure(sc2, things, true), svgW: FIGW, svgH: FIGW + 60, fix: WORD[sc.prog[i]] } };
  }
}
/** the shortest program from start to a cell around the trees (for the teacher's example) */
function shortest(start, goal, trees) {
  const occ = new Set(trees.map(key)), prev = new Map([[key(start), null]]), q = [start];
  while (q.length) { const p = q.shift(); if (key(p) === key(goal)) break; for (const c of 'oulr') { const n2 = [p[0] + D[c][0], p[1] + D[c][1]]; if (free(n2, occ) && !prev.has(key(n2))) { prev.set(key(n2), [p, c]); q.push(n2); } } }
  if (!prev.has(key(goal))) return null;
  const out = []; let k = key(goal); while (prev.get(k)) { const [p, c] = prev.get(k); out.unshift(c); k = key(p); }
  return out.join('');
}
TYPES.programm = {
  title: 'Wir programmieren: Befehle für den Roboter',
  levels(lv, rng) {
    const PQ = 'Folge dem Programm: Jeder Pfeil heißt ein Feld in Pfeilrichtung. Kreuze an.';
    const ats = rng.shuffle(['stern', 'apfel', 'ball']);
    if (lv === 1) return [{ kind: 'pask', q: PQ, items: [whereItem(rng, ats[0], 'Raster oben: Wo kommt der Roboter an?'), whereItem(rng, ats[1], 'Raster unten: Wo kommt der Roboter an?')], keepOrder: true }];
    if (lv === 2) return [{ kind: 'pask', q: PQ, items: [whereItem(rng, ats[0])] }, { kind: 'custom', q: 'Vergleiche die Programme. Kreuze an.', make: (r) => whichPart(r) }];
    const f = fixPart(rng), ex = shortest(f.sc.start, f.things.ball, f.sc.trees);
    return [{ kind: 'pask', q: 'Finde den falschen Befehl. Kreuze an.', items: [f.item] },
      { kind: 'draw', q: 'Male mit Pfeilen ein Programm, das den Roboter aus Teil 1 zum Ball bringt. Kein Baum darf im Weg sein.', h: 80,
        own: `Jedes Programm, das vom Roboter ohne Baum und ohne das Feld zu verlassen zum Ball führt${ex ? `, zum Beispiel: ${[...ex].map((c) => WORD[c]).join(', ')}` : ''}. Der falsche Befehl in Teil 1 heißt richtig: ${f.item.fix}.` }];
  },
  maxGrow: 20,
  wissen: 'Ein Programm ist eine Folge von Befehlen, die genau in dieser Reihenfolge ausgeführt werden. Hier heißt jeder Pfeil: ein Feld weiter in Pfeilrichtung (nach oben, unten, links oder rechts auf dem Blatt). Wer ein Programm testet, geht es Schritt für Schritt durch und findet so falsche Befehle.',
  sogeht: 'Legen Sie ein Raster mit Klebeband auf den Boden. Ein Kind ist der Roboter, ein anderes liest das Programm aus Pfeilkarten vor; der Roboter führt nur genau das aus, was dasteht. Danach schreiben die Kinder eigene Programme und testen sie gegenseitig.',
  lp: `${NW}, Bereich Technik, digitale Technologie und Arbeit; hier: Befehlsfolgen für einen Roboter schreiben und testen.`,
};

/* ================================================================ G3-211 Rollenspiel Gemeinderat (NW SU.6.2.k3) */
const SITZUNG = [
  'Die Bürgermeisterin eröffnet die Sitzung und nennt das Thema.',
  'Jede Gruppe stellt ihren Vorschlag vor.',
  'Alle sagen ihre Gründe dafür und dagegen.',
  'Der Gemeinderat stimmt ab.',
  'Das Ergebnis wird verkündet und aufgeschrieben.',
];
const ROLLE = [
  { l: 'die Kinder', r: 'einen großen Spielplatz mit Kletterturm' },
  { l: 'die Ladenbesitzerin', r: 'mehr Parkplätze vor den Geschäften' },
  { l: 'der Naturschutzverein', r: 'die Wiese für Bienen und Vögel erhalten' },
  { l: 'die älteren Menschen', r: 'Bänke und einen ruhigen Park zum Ausruhen' },
  { l: 'die Feuerwehr', r: 'einen breiten Weg, auf dem das Löschfahrzeug durchkommt' },
];
const GRUND = [
  { t: 'Die Kinder haben dann einen Ort zum Spielen.', k: 0 }, { t: 'Familien treffen sich dort.', k: 0 }, { t: 'Kinder bewegen sich mehr an der frischen Luft.', k: 0 },
  { t: 'Die Wiese ist dann keine Heimat mehr für Bienen.', k: 1 }, { t: 'Für die Nachbarn wird es lauter.', k: 1 }, { t: 'Der Bau kostet viel Geld.', k: 1 },
];
const VORSCHLAG = ['ein Spielplatz', 'ein Park mit Bänken', 'neue Parkplätze', 'eine Blumenwiese für Bienen'];
TYPES.rollenspiel = {
  title: 'Unser Ort im Jahr 2040: Rollenspiel Gemeinderat',
  levels(lv, rng) {
    // the winner turns with the copy (copy 1 one proposal, copy 2 the next, …); its place in the table is drawn
    const winV = VORSCHLAG[(ENG.copyNo() + lv) % VORSCHLAG.length], v = rng.shuffle([winV, ...rng.shuffle(VORSCHLAG.filter((x) => x !== winV)).slice(0, 2)]);
    let c; for (;;) { c = [rng.int(3, 11), rng.int(3, 11), rng.int(3, 11)]; const sum = c[0] + c[1] + c[2]; if (new Set(c).size === 3 && sum >= 16 && sum <= 26 && Math.max(...c) === c[v.indexOf(winV)]) break; }
    const tbl = { kind: 'table', q: 'Die Abstimmung: Was soll im Jahr 2040 auf der freien Wiese am Ortsrand sein?', head: ['Vorschlag', 'Stimmen'], rows: v.map((x, i) => [x, String(c[i])]), rowH: 34 };
    const srt = c.slice().sort((a, b) => b - a), win = v[c.indexOf(srt[0])];
    const qWin = { q: 'Welcher Vorschlag hat gewonnen?', opts: v.slice(), right: win, optW: 220 };
    const fSum = { t: 'Wie viele Kinder haben abgestimmt?', a: String(srt[0] + srt[1] + srt[2]) };
    const fDiff = { t: 'Wie viele Stimmen hat der Sieger mehr als der zweite Platz?', a: String(srt[0] - srt[1]) };
    const m = (n) => ({ kind: 'match', q: 'Was wünscht sich wer? Verbinde.', pairs: ROLLE, n, lw: 220, rw: 390 });
    if (lv === 1) return [{ kind: 'order', q: 'So läuft die Sitzung: Was kommt zuerst? Nummeriere.', steps: SITZUNG, n: 4 }, m(3)];
    if (lv === 2) return [{ kind: 'sort', q: 'Ein Spielplatz auf der Wiese: Grund dafür oder dagegen? Kreuze an.', pool: (() => { const nFor = ENG.copyNo() % 2 ? 2 : 1; return rng.shuffle(rng.shuffle(GRUND.filter((x) => x.k === 0)).slice(0, nFor).concat(rng.shuffle(GRUND.filter((x) => x.k === 1)).slice(0, 3 - nFor))); })(), n: 3, cols: ['dafür', 'dagegen'], colW: 110, cover: true }, tbl, { kind: 'ask', q: 'Lies die Abstimmung und kreuze an.', items: [qWin] }];
    return [tbl, { kind: 'fill', q: 'Werte die Abstimmung aus.', items: [fSum, fDiff], keepOrder: true, boxW: 70 },
      { kind: 'write', q: 'Deine Rolle: Wer bist du, was wünschst du dir für den Ort und warum? Wie war es, für eine andere Meinung zu sprechen?', lines: 4, own: 'Eine Rolle mit einem Wunsch und einem Grund, der zur Rolle passt, und ein Satz zum Rollenspiel (wie es war, eine Meinung zu vertreten, die vielleicht nicht die eigene ist).' }];
  },
  wissen: 'Im Gemeinderat entscheiden gewählte Bürgerinnen und Bürger, was im Ort geschieht. Eine Sitzung hat einen festen Ablauf: eröffnen, Vorschläge vorstellen, Gründe dafür und dagegen nennen, abstimmen, Ergebnis festhalten. Im Rollenspiel vertreten die Kinder die Wünsche verschiedener Gruppen und denken darüber nach, wie der Ort in Zukunft aussehen soll.',
  sogeht: 'Verteilen Sie Rollenkarten (Kinder, Ladenbesitzerin, Naturschutzverein, ältere Menschen, Feuerwehr, Bürgermeisterin). Die Gruppen bereiten ihre Gründe vor, dann spielt die Klasse die Sitzung und stimmt ab. Zum Schluss sprechen alle darüber, wie es war, eine Rolle zu vertreten.',
  lp: `${NW}, Bereich Zeit und Wandel; hier: die Zukunft des eigenen Ortes im Rollenspiel Gemeinderat.`,
};

/* ================================================================ G3-212 Wozu wir unsere Sinne brauchen (SN SU.3.2.1.1) */
const ORGAN = [
  { l: 'Du riechst Rauch in der Küche.', r: 'die Nase' }, { l: 'Du hörst die Feuerwehr kommen.', r: 'die Ohren' },
  { l: 'Du schmeckst, dass die Milch sauer ist.', r: 'die Zunge' }, { l: 'Du siehst, dass die Ampel rot ist.', r: 'die Augen' },
  { l: 'Du spürst mit der Hand, dass das Badewasser zu heiß ist.', r: 'die Haut' },
];
const WOZU = [
  { t: 'Der Rauchmelder piept.', k: 0 }, { t: 'Die alte Wurst riecht schlecht.', k: 0 }, { t: 'Ein Auto hupt.', k: 0 },
  { t: 'Im Dunkeln taste ich nach dem Lichtschalter.', k: 1 }, { t: 'Ich sehe den Weg zur Schule.', k: 1 }, { t: 'Mit verbundenen Augen finde ich die klingelnde Glocke.', k: 1 },
  { t: 'Ich höre meiner Lehrerin zu.', k: 2 }, { t: 'Mein Freund winkt mir zu.', k: 2 }, { t: 'Ich lese einen Brief von Oma.', k: 2 },
];
const FEHLT = [
  { q: 'Lukas ist blind. Was hilft ihm?', opts: ['ein Blindenstock und die Blindenschrift', 'ein Hörgerät und eine große Lupe zum Lesen', 'die Gebärdensprache'], right: 'ein Blindenstock und die Blindenschrift', optW: 400 },
  { q: 'Mara ist gehörlos. Wie unterhält sie sich mit anderen?', opts: ['mit Gebärdensprache', 'mit Blindenschrift', 'mit einem Blindenstock'], right: 'mit Gebärdensprache', optW: 230 },
  { q: 'Opa hört schlecht. Was hilft ihm?', opts: ['ein Hörgerät', 'eine Lupe', 'ein Blindenstock'], right: 'ein Hörgerät', optW: 180 },
  { q: 'Oma sieht schlecht. Was hilft ihr beim Lesen?', opts: ['eine Brille oder eine Lupe', 'ein Hörgerät hinter dem Ohr', 'die Gebärdensprache'], right: 'eine Brille oder eine Lupe', optW: 280 },
];
TYPES.sinne = {
  title: 'Wozu wir unsere Sinne brauchen',
  levels(lv, rng) {
    const m = (n) => ({ kind: 'match', q: 'Welches Sinnesorgan hilft dir? Verbinde.', pairs: ORGAN, n, lw: 430, rw: 160 });
    const s = (n) => ({ kind: 'sort', q: 'Wozu hilft der Sinn hier? Kreuze an.', pool: WOZU, n, cols: ['warnen', 'zurechtfinden', 'verständigen'], colW: 118, cover: true });
    const f = (n) => ({ kind: 'ask', q: 'Wenn ein Sinn fehlt: Was hilft? Kreuze an.', items: FEHLT, n });
    if (lv === 1) return [m(4), s(3)];
    if (lv === 2) return [s(4), f(2)];
    return [f(3), { kind: 'write', q: 'Welcher Sinn ist dir am wichtigsten? Warum? Schreibe ein Beispiel.', lines: 3, own: 'Ein Sinn mit Begründung und einem Beispiel aus dem Alltag (warnen, sich zurechtfinden oder sich verständigen). Jede begründete Wahl zählt.' }];
  },
  wissen: 'Mit den Sinnesorganen (Augen, Ohren, Nase, Zunge, Haut) nehmen wir die Umwelt wahr. Die Sinne warnen vor Gefahren (Rauch, Hupe, verdorbenes Essen), helfen beim Zurechtfinden (Weg sehen, eine Glocke oder einen Bach hören und hinfinden, im Dunkeln tasten) und beim Verständigen (zuhören, sehen, lesen). Fällt ein Sinn aus, helfen andere Sinne und Hilfsmittel: Blindenstock und Blindenschrift, Gebärdensprache, Hörgerät, Brille.',
  sogeht: 'Richten Sie Sinnesstationen ein (Fühlsäckchen, Geräusche-Memory, Riechdosen, Schmeckproben). An jeder Station schreiben die Kinder auf, wozu der Sinn im Alltag hilft.',
  safe: 'Schmeckproben nur mit bekannten Lebensmitteln, Allergien und Unverträglichkeiten vorher bei den Eltern erfragen. An Riechdosen fächeln, nie tief an unbekannten Flaschen riechen. Augenbinden nur locker anlegen; kein Kind wird gegen seinen Willen verbunden.',
  lp: `${SN3}, Lernbereich 2: Mein Körper und meine Gesundheit (Sinnesorgane).`,
};

/* ================================================================ G3-213 Wiesenpflanzen bestimmen (SN SU.3.3.3.2) */
// features: farbe (gelb | weiß | rosarot | blau | keine), form, hoehe (niedrig | hoch | null)
const PLANTS = [
  { n: 'Löwenzahn', farbe: 'gelb', form: 'schmal', d: 'Die Blüte ist gelb. Sie hat viele schmale Blütenblätter. Im Stängel ist weißer Milchsaft.' },
  { n: 'Scharfer Hahnenfuß', farbe: 'gelb', form: 'fuenf', d: 'Die Blüte ist gelb. Sie hat fünf glänzende Blütenblätter.' },
  { n: 'Weißklee', farbe: 'weiß', form: 'kugel', d: 'Die Blüte ist weiß. Viele kleine Blüten sitzen zusammen wie eine Kugel. Das Blatt hat drei Blättchen.' },
  { n: 'Schafgarbe', farbe: 'weiß', form: 'schirm', d: 'Die Blüte ist weiß. Viele winzige Blüten bilden einen flachen Schirm.' },
  { n: 'Gänseblümchen', farbe: 'weiß', form: 'strahl', hoehe: 'niedrig', d: 'Die Blüte ist weiß mit gelber Mitte. Die Pflanze ist niedrig, etwa 10 cm. Die Blätter liegen flach am Boden.' },
  { n: 'Margerite', farbe: 'weiß', form: 'strahl', hoehe: 'hoch', d: 'Die Blüte ist weiß mit gelber Mitte. Die Pflanze ist hoch, etwa 50 cm.' },
  { n: 'Rotklee', farbe: 'rosarot', form: 'kugel', d: 'Die Blüte ist rosarot. Viele kleine Blüten sitzen zusammen wie eine Kugel. Das Blatt hat drei Blättchen.' },
  { n: 'Wiesen-Glockenblume', farbe: 'blau', form: 'glocke', d: 'Die Blüten sind blau und sehen aus wie kleine Glocken.' },
  { n: 'Spitzwegerich', farbe: 'keine', form: 'aehre', d: 'Keine bunte Blüte, nur eine braune Ähre auf langem Stiel. Die Blätter sind lang und schmal.' },
];
// the key: steps, each with its choices one under the other (1a, 1b …); a choice leads to a step or names the plant
const KEYSTEPS = [
  ['Schritt 1: Farbe der Blüte', [['1a', 'gelb', 'weiter bei 2'], ['1b', 'weiß', 'weiter bei 3'], ['1c', 'rosarot oder blau', 'weiter bei 5'], ['1d', 'nur eine braune Ähre', 'Spitzwegerich']]],
  ['Schritt 2: gelbe Blüte', [['2a', 'viele schmale Blütenblätter', 'Löwenzahn'], ['2b', 'fünf glänzende Blütenblätter', 'Scharfer Hahnenfuß']]],
  ['Schritt 3: weiße Blüte', [['3a', 'kleine Blüten wie eine Kugel', 'Weißklee'], ['3b', 'winzige Blüten in einem Schirm', 'Schafgarbe'], ['3c', 'mit gelber Mitte', 'weiter bei 4']]],
  ['Schritt 4: weiß mit gelber Mitte', [['4a', 'unter 15 cm, Blätter am Boden', 'Gänseblümchen'], ['4b', '30 bis 60 cm hoch', 'Margerite']]],
  ['Schritt 5: rosarot oder blau', [['5a', 'rosarote Kugel aus Blüten', 'Rotklee'], ['5b', 'blaue Blüten wie Glocken', 'Wiesen-Glockenblume']]],
];
const KEYTEXT = KEYSTEPS.map(([h, ch]) => h + ' ' + ch.map(([n, a, b]) => `${n} ${a} → ${b}`).join(' · '));
// the picture row of the key: every end station, blossom and leaf (drawings still to make: named slots with their brief)
const KEY_SLOTS = [
  ['loewenzahn', 'Löwenzahn', 'gelbe Blüte aus vielen schmalen Blütenblättern, darunter tief gezackte Blätter am Boden; Seitenansicht, natürliche Farben, weißer Grund'],
  ['hahnenfuss', 'Scharfer Hahnenfuß', 'gelbe Blüte mit fünf glänzenden Blütenblättern auf dünnem Stängel, ein handförmig geteiltes Blatt; Seitenansicht'],
  ['weissklee', 'Weißklee', 'weiße Kugel aus vielen kleinen Blüten, ein Blatt aus drei runden Blättchen mit heller Zeichnung'],
  ['schafgarbe', 'Schafgarbe', 'flacher weißer Schirm aus winzigen Blüten auf einem Stängel, ein fein gefiedertes Blatt'],
  ['gaensebluemchen', 'Gänseblümchen', 'kleine weiße Blüte mit gelber Mitte auf kurzem Stiel, eine Rosette aus Blättern flach am Boden'],
  ['margerite', 'Margerite', 'große weiße Blüte mit gelber Mitte auf hohem Stängel, schmale gezähnte Blätter'],
  ['rotklee', 'Rotklee', 'rosarote Kugel aus kleinen Blüten, ein Blatt aus drei länglichen Blättchen'],
  ['wiesenglockenblume', 'Wiesen-Glockenblume', 'blaue Blüten wie kleine Glocken an einem dünnen Stängel, schmale Blätter'],
  ['spitzwegerich', 'Spitzwegerich', 'eine braune Ähre auf langem, kahlem Stiel, lange schmale Blätter mit Längsrippen am Boden'],
];
function keyTable(tip) {
  const step = ([h, ch]) => `<div style="display:flex;flex-direction:column;gap:1px"><div class="s1-sent" data-dk-box style="font:900 14px/17px Nunito,sans-serif;color:#146B5E">${esc(h)}</div>` +
    ch.map(([n, a, b]) => `<div data-dk-box style="display:flex;gap:8px;font:700 13px/17px Nunito,sans-serif;color:#3A3530"><span style="width:24px;flex-shrink:0;font-weight:900">${n}</span><span style="flex:1">${esc(a)} → <b>${esc(b)}</b></span></div>`).join('') + '</div>';
  const colA = KEYSTEPS.slice(0, 2).map(step).join(''), colB = KEYSTEPS.slice(2).map(step).join('');
  const pics = KEY_SLOTS.map(([k, de]) => `<div style="width:68px;display:flex;flex-direction:column;align-items:center;gap:2px">${S1.fig({ art: 'pflanze-' + k }, 48)}<div data-dk-box style="font:800 11px/12px Nunito,sans-serif;color:#3A3530;text-align:center;width:68px;hyphens:manual">${esc(de).replace('Gänseblümchen', 'Gänse&shy;blümchen').replace('Spitzwegerich', 'Spitz&shy;wegerich')}</div></div>`).join('');
  const tipRow = tip ? '<div data-dk-box style="font:700 14px/18px Nunito,sans-serif;color:#146B5E">Tipp: Lies immer nur die Zeilen des Schritts, bei dem du gerade bist.</div>' : '';
  const h = 16 + 204 + 6 + 68 + (tip ? 24 : 0);
  return { html: `<div class="l2-card" data-dk-box data-g6-key="1" style="width:${W}px;height:${h}px;box-sizing:border-box;padding:8px 14px;display:flex;flex-direction:column;gap:6px;background:#FFFDF4"><div style="display:flex;gap:16px;height:204px"><div style="width:256px;display:flex;flex-direction:column;gap:5px">${colA}</div><div style="flex:1;display:flex;flex-direction:column;gap:5px">${colB}</div></div><div style="display:flex;justify-content:space-between">${pics}</div>${tipRow}</div>`, h };
}
// level 3: descriptions that name only features (two or three steps of the key each)
const PLANTS3 = [
  { n: 'Margerite', d: 'Etwa 40 cm hoch, weiße Blüten mit gelber Mitte.' },
  { n: 'Gänseblümchen', d: 'Etwa 8 cm hoch, Blätter am Boden, weiße Blüte mit gelber Mitte.' },
  { n: 'Wiesen-Glockenblume', d: 'An einem dünnen Stängel hängen blaue Blüten wie kleine Glocken.' },
  { n: 'Rotklee', d: 'Viele kleine rosarote Blüten sitzen zusammen wie eine Kugel.' },
  { n: 'Schafgarbe', d: 'Viele winzige weiße Blüten bilden einen flachen Schirm.' },
  { n: 'Scharfer Hahnenfuß', d: 'Die gelbe Blüte glänzt und hat fünf Blütenblätter.' },
];
const WIESE_TF = [
  ['Der Scharfe Hahnenfuß ist giftig. Man pflückt ihn nicht.', true], ['Ein Kleeblatt hat meist drei Blättchen.', true],
  ['Im Stängel des Löwenzahns ist weißer Milchsaft.', true], ['Gänseblümchen werden über einen Meter hoch.', false],
  ['Gräser haben große, bunte Blüten.', false], ['Auf einer Wiese wächst nur eine einzige Pflanzenart.', false],
];
TYPES.wiesenpflanzen = {
  title: 'Wiesenpflanzen bestimmen',
  levels(lv, rng) {
    const keyP = { kind: 'custom', q: 'Der Bestimmungsschlüssel: Beginne bei Schritt 1 und gehe weiter, bis ein Name dasteht.', make: () => keyTable(lv === 1) };
    const items = (n, list = PLANTS) => rng.shuffle(list.slice()).slice(0, n).map((p) => {
      p = Object.assign({}, PLANTS.find((x) => x.n === p.n), p);
      const same = PLANTS.filter((x) => x.n !== p.n && x.farbe === p.farbe), other = PLANTS.filter((x) => x.n !== p.n && x.farbe !== p.farbe);
      const wr = rng.shuffle(same).slice(0, 1).concat(rng.shuffle(other)).slice(0, 2);
      return { q: p.d, opts: [p.n, ...wr.map((x) => x.n)], right: p.n, optW: 200 };
    });
    const a = (n) => ({ kind: 'ask', q: 'Welche Pflanze ist das? Bestimme mit dem Schlüssel und kreuze an.', items: items(n), keepOrder: true });
    if (lv === 1) return [keyP, a(2)];
    if (lv === 2) return [keyP, a(3)];
    return [keyP, { kind: 'ask', q: 'Welche Pflanze ist das? Bestimme Schritt für Schritt und kreuze an.', items: (() => { const s = rng.shuffle(PLANTS3.filter((x) => x.n !== 'Wiesen-Glockenblume')).slice(0, 1); return items(2, [PLANTS3.find((x) => x.n === 'Wiesen-Glockenblume'), ...s]); })(), keepOrder: true }, { kind: 'write', q: 'Welche Pflanzen hast du gefunden? Woran erkennst du sie?', lines: 2, own: 'Mindestens zwei echte Wiesenpflanzen mit einem Merkmal, an dem das Kind sie erkannt hat (Farbe, Form der Blüte, Blätter, Höhe).' }];
  },
  maxGrow: 20,
  wissen: 'Mit einem Bestimmungsschlüssel findet man den Namen einer Pflanze Schritt für Schritt: Man beginnt bei 1 und wählt immer das Merkmal, das passt (Blütenfarbe, Blütenform, Blätter, Höhe). Häufige Wiesenpflanzen sind Löwenzahn, Scharfer Hahnenfuß (giftig), Gänseblümchen, Margerite, Weißklee, Rotklee, Schafgarbe, Wiesen-Glockenblume, Spitzwegerich und viele Gräser.',
  sogeht: 'Gehen Sie mit der Klasse auf eine Wiese. Die Kinder bestimmen Pflanzen mit dem Schlüssel und einer Lupe, ohne sie auszureißen, und tragen ein, was sie gefunden haben.',
  safe: 'Pflanzen nicht in den Mund nehmen; der Scharfe Hahnenfuß ist giftig. Nach dem Ausflug Hände waschen. Auf Bienen achten; Kinder mit Insektenstich-Allergie haben ihr Notfallset dabei.',
  lp: `${SN3}, Lernbereich 3: Begegnungen mit Pflanzen und Tieren (Lebensraum Wiese).`,
};

/* ================================================================ G3-214 Verkehrszeichen und Regeln für Radfahrer (SN SU.3.5.4.1) */
const SIGN_MEAN = {
  radweg: 'Radweg: Radfahrer müssen hier fahren.',
  'geh-und-radweg': 'Geh- und Radweg: für Fußgänger und Radfahrer zusammen.',
  gehweg: 'Gehweg: Dieser Weg ist für Fußgänger.',
  stop: 'Halt! Anhalten und die anderen vorlassen.',
  'vorfahrt-gewaehren': 'Vorfahrt gewähren: Die anderen dürfen zuerst fahren.',
  vorfahrtstrasse: 'Vorfahrtstraße: Du hast an den Kreuzungen Vorfahrt.',
  'rechts-vor-links': 'Achtung, Kreuzung: Hier gilt rechts vor links.',
  'einfahrt-verboten': 'Einfahrt verboten: Hier nicht hineinfahren.',
  'verbot-rad': 'Verbot für Radfahrer: Hier nicht Rad fahren.',
};
// pairs never offered side by side as options (both would say "the others go first")
const CLOSE = { stop: ['vorfahrt-gewaehren'], 'vorfahrt-gewaehren': ['stop'] };
const RAD_TF = [
  ['Kinder unter 8 Jahren müssen mit dem Rad auf dem Gehweg fahren.', true], ['Kinder unter 10 Jahren dürfen mit dem Rad auf dem Gehweg fahren.', true],
  ['Wer links abbiegen will, streckt den linken Arm aus.', true], ['An einer Kreuzung ohne Zeichen und Ampel darf zuerst fahren, wer von rechts kommt.', true],
  ['Bei Rot darf man mit dem Rad fahren, wenn kein Auto kommt.', false], ['Auf dem Gehweg dürfen Kinder schnell an Fußgängern vorbeifahren.', false],
  ['Gegen die Richtung einer Einbahnstraße darf man nur fahren, wenn ein Schild es Radfahrern erlaubt.', true],
  ['Wer auf dem Zebrastreifen Rad fährt, hat dort immer Vorrang.', false],
];
const ARM = (dir) => ({ q: `Du willst ${dir} abbiegen. Was machst du vorher?`, opts: ['Ich strecke den linken Arm aus.', 'Ich strecke den rechten Arm aus.', 'Ich klingle zweimal.'], right: `Ich strecke den ${dir === 'links' ? 'linken' : 'rechten'} Arm aus.`, optW: 300 });
const WHO = { du: 'ich mit dem Fahrrad', auto: 'das Auto' };
function signItem(rng, kind) {
  const wr = rng.shuffle(GA.SIGNS.filter((k) => k !== kind && !(CLOSE[kind] || []).includes(k))).slice(0, 2);
  return { q: 'Was bedeutet dieses Verkehrszeichen?', opts: [kind, ...wr].map((k) => SIGN_MEAN[k]), right: SIGN_MEAN[kind], optW: 520, svg: GA.sign(kind, 84), svgW: 84, svgH: 84 };
}
function crossItem(rng, lv) {
  const car = ['links', 'rechts'][(ENG.copyNo() + lv) % 2], mine = rng.pick([null, null, 'vorfahrtstrasse', 'stop', 'vorfahrt-gewaehren']);
  const first = GA.firstAt(car, mine);
  return { q: `Du fährst mit dem Rad geradeaus über die Kreuzung. Das Auto kommt von ${car} und fährt auch geradeaus.${mine ? ' Schau auf das Zeichen an deiner Seite.' : ' Es gibt kein Zeichen und keine Ampel.'} Wer darf zuerst fahren?`,
    opts: [WHO.du, WHO.auto], right: WHO[first], optW: 210, svg: GA.crossing({ car, mine }), svgW: 250, svgH: 220 };
}
TYPES.radverkehr = {
  title: 'Verkehrszeichen und Regeln für Radfahrer',
  levels(lv, rng) {
    const ks = rng.shuffle(GA.SIGNS.slice());
    const tf = (n) => ({ kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: RAD_TF, n });
    if (lv === 1) return [{ kind: 'pask', q: 'Kreuze an, was das Zeichen bedeutet.', items: [signItem(rng, ks[0]), signItem(rng, ks[1])], keepOrder: true }, tf(2)];
    if (lv === 2) return [{ kind: 'pask', q: 'Kreuze an, was das Zeichen bedeutet.', items: [signItem(rng, ks[0])] }, { kind: 'pask', q: 'Wer fährt zuerst? Kreuze an.', items: [crossItem(rng, 2)] }, { kind: 'ask', q: 'Kreuze an.', items: [ARM(rng.pick(['links', 'rechts']))] }];
    return [{ kind: 'pask', q: 'Wer fährt zuerst? Kreuze an.', items: [crossItem(rng, 3)] }, tf(3),
      { kind: 'write', q: 'Beschreibe eine gefährliche Stelle auf deinem Weg zur Schule. Wie verhältst du dich dort?', lines: 2, own: 'Eine echte Stelle des eigenen Weges (Kreuzung, Einfahrt, parkende Autos, Baustelle) und ein sicheres Verhalten mit einer Regel oder einem Zeichen (anhalten, schauen, Vorfahrt beachten, absteigen und schieben).' }];
  },
  maxGrow: 24,
  wissen: 'Radfahrer müssen Verkehrszeichen und Regeln kennen: Gebotszeichen (blau, rund) wie Radweg und gemeinsamer Geh- und Radweg; Verbotszeichen (rot umrandet oder rot) wie Einfahrt verboten oder Verbot für Radfahrer; Vorfahrtszeichen wie Halt, Vorfahrt gewähren und Vorfahrtstraße. Ohne Zeichen und Ampel gilt rechts vor links. Kinder unter 8 Jahren müssen auf dem Gehweg fahren, Kinder unter 10 Jahren dürfen es. Vor dem Abbiegen zeigt man mit dem Arm die Richtung an.',
  sogeht: 'Üben Sie Zeichen und Vorfahrtsregeln mit Bildkarten und einem Kreuzungsplan auf dem Boden (Spielzeugautos, Kinder als Radfahrer). Danach erkunden die Kinder mit Begleitung ihren Schulweg und zeichnen gefährliche Stellen ein.',
  safe: 'Übungen auf der Straße nur mit genügend Begleitpersonen; jedes Kind trägt beim Radfahren einen Helm.',
  lp: `${SN3}, Lernbereich 5: Begegnung mit Raum und Zeit (Verkehrssicherheit als Fußgänger und Radfahrer).`,
};

module.exports = { TYPES, FACTS: { DARST, MOD_TF, MASS, EVA_SORT, DRINKS, ROLLE, GRUND, SITZUNG, ORGAN, WOZU, FEHLT, PLANTS, PLANTS3, KEYTEXT, KEY_SLOTS, WIESE_TF, SIGN_MEAN, RAD_TF }, ROBOT: { N, scene, shortest, cellsOf } };
