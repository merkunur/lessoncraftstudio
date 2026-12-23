/**
 * su-de-3d-p3.js — Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS rows de-su-53 … de-su-62
 * (G3-413 … G3-422). Engine: types/_shared/su-de-3d.js. The district and its towns are made up (Landkreis Lindenau).
 */
'use strict';
const { tableHtml } = require('./su-de-3d-p1.js');
const TYPES = {};
const W = 675;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const T = (x, y, s, size = 15, anchor = 'start', weight = 800) => `<text x="${x}" y="${y}" font-family="Nunito, sans-serif" font-weight="${weight}" font-size="${size}" text-anchor="${anchor}" fill="#3A3530">${esc(s)}</text>`;
const INK = '#3A3530', TEAL = '#146B5E', TEALS = '#DDEBE8', CORAL = '#F2784B', GRID = '#C8BFAE', SOFT = '#8A8276';

/* ================================================================ a made-up district map (shared by G3-413 and G3-414) */
const TOWNS = ['Ahrensdorf', 'Gerdingen', 'Hollstedt', 'Rodingen', 'Ebersdorf', 'Weilhausen', 'Kemmingen', 'Bredstedt'];
const SLOT = { N: [300, 44], S: [300, 210], W: [86, 126], O: [520, 126], M: [300, 126] };
const MH = 250;
const sym = {
  river: (o) => (o === 'N' ? `<path data-mapline="Fluss" d="M14 22 C120 14 220 30 330 20 S540 14 662 24" fill="none" stroke="${TEAL}" stroke-width="5"/>`
    : o === 'S' ? `<path data-mapline="Fluss" d="M14 232 C120 224 220 240 330 230 S540 224 662 234" fill="none" stroke="${TEAL}" stroke-width="5"/>`
      : o === 'W' ? `<path data-mapline="Fluss" d="M52 12 C40 80 62 150 46 240" fill="none" stroke="${TEAL}" stroke-width="5"/>`
        : `<path data-mapline="Fluss" d="M494 12 C506 80 484 150 500 240" fill="none" stroke="${TEAL}" stroke-width="5"/>`),
  lake: (x, y) => `<ellipse data-mapsym="See" cx="${x}" cy="${y}" rx="34" ry="14" fill="${TEALS}" stroke="${TEAL}" stroke-width="2"/>`,
  forest: (x, y) => '<g data-mapsym="Wald">' + [-24, -8, 8, 24].map((dx, i) => `<polygon points="${x + dx},${y - 12 + (i % 2) * 4} ${x + dx - 8},${y + 6} ${x + dx + 8},${y + 6}" fill="${TEALS}" stroke="${TEAL}" stroke-width="1.5"/>`).join('') + '</g>',
  hills: (x, y) => `<g data-mapsym="Berge"><polygon points="${x - 34},${y + 8} ${x - 16},${y - 14} ${x + 2},${y + 8}" fill="${GRID}" stroke="${INK}" stroke-width="1.5"/><polygon points="${x - 6},${y + 8} ${x + 14},${y - 18} ${x + 34},${y + 8}" fill="${GRID}" stroke="${INK}" stroke-width="1.5"/></g>`,
  town: (x, y) => `<circle data-mapsym="Ort" cx="${x}" cy="${y}" r="7" fill="${CORAL}" stroke="${INK}" stroke-width="1.5"/>`,
  capital: (x, y) => `<rect data-mapsym="Kreisstadt" x="${x - 9}" y="${y - 9}" width="18" height="18" fill="${CORAL}" stroke="${INK}" stroke-width="2"/>`,
  motorway: (o) => (o === 'N' || o === 'S' ? `<g><line data-mapline="Autobahn" x1="14" y1="${o === 'N' ? 70 : 186}" x2="662" y2="${o === 'N' ? 70 : 186}" stroke="${INK}" stroke-width="9"/><line x1="14" y1="${o === 'N' ? 70 : 186}" x2="662" y2="${o === 'N' ? 70 : 186}" stroke="${CORAL}" stroke-width="5"/></g>`
    : `<g><line data-mapline="Autobahn" x1="${o === 'W' ? 56 : 492}" y1="12" x2="${o === 'W' ? 56 : 492}" y2="240" stroke="${INK}" stroke-width="9"/><line x1="${o === 'W' ? 56 : 492}" y1="12" x2="${o === 'W' ? 56 : 492}" y2="240" stroke="${CORAL}" stroke-width="5"/></g>`),
  junction: (x, y) => `<circle data-mapsym="Auffahrt" cx="${x}" cy="${y}" r="8" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>`,
  rail: (x1, y1, x2, y2) => `<line data-mapline="Bahnlinie" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="6"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="10 10"/>`,
  station: (x, y) => `<g data-mapsym="Bahnhof"><rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/><rect x="${x - 3}" y="${y - 3}" width="6" height="6" fill="${INK}"/></g>`,
  port: (x, y) => `<g data-mapsym="Hafen"><path d="M${x} ${y - 10} v18 M${x - 8} ${y + 2} q8 10 16 0 M${x - 6} ${y - 4} h12" fill="none" stroke="${INK}" stroke-width="2.5"/><circle cx="${x}" cy="${y - 12}" r="3" fill="none" stroke="${INK}" stroke-width="2"/></g>`,
  plane: (x, y) => `<path data-mapsym="Flugplatz" d="M${x - 16} ${y} h32 M${x} ${y - 14} l5 14 l-5 14 M${x - 12} ${y - 6} l4 6 l-4 6" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
};
// where a feature sits beside its town (off the name, which is written to the right of the town)
const FPOS = { N: [-52, 2], S: [-52, -2], W: [8, 42], O: [8, 42], M: [0, 0] };
// a town name: written to the right of its dot, marked for the in-page label check (su-de-3d.js mapVerifyInPage)
const TL = (x, y, s) => T(x, y, s).replace('<text ', '<text data-maplabel="1" ');
const north = `<g><line x1="636" y1="46" x2="636" y2="18" stroke="${INK}" stroke-width="2.5"/><polygon points="636,10 630,22 642,22" fill="${INK}"/>${T(636, 62, 'N', 15, 'middle')}</g>`;
function regionMap(rng, kind) {
  const names = rng.shuffle(TOWNS.slice()).slice(0, 5);
  const capital = names[4];
  const outer = rng.shuffle(['N', 'S', 'W', 'O']);
  const feats = kind === 'land' ? ['river', 'lake', 'forest', 'hills'] : ['motorway', 'rail', 'port', 'plane'];
  const at = {}; outer.forEach((o, i) => { at[feats[i]] = { o, name: names[i] }; });
  let g = `<rect x="6" y="4" width="${W - 12}" height="${MH - 8}" rx="18" fill="#FFFFFF" stroke="${INK}" stroke-width="2" stroke-dasharray="9 6"/>`;
  const pos = (o) => SLOT[o];
  if (kind === 'land') {
    g += sym.river(at.river.o);
    for (const f of ['lake', 'forest', 'hills']) { const [x, y] = pos(at[f].o), [dx, dy] = FPOS[at[f].o]; g += sym[f](x + dx, y + dy); }
  } else {
    g += sym.river(at.port.o);
    g += sym.motorway(at.motorway.o);
    const [rx, ry] = pos(at.rail.o), [mx, my] = SLOT.M, sx = mx - 22, sy = my + 20;
    const ex = at.rail.o === 'N' ? [sx, 10] : at.rail.o === 'S' ? [sx, MH - 8] : at.rail.o === 'W' ? [10, sy] : [W - 10, sy];
    g += sym.rail(sx, sy, ex[0], ex[1]);
    const [jx, jy] = pos(at.motorway.o); const jp = at.motorway.o === 'N' ? [jx, 70] : at.motorway.o === 'S' ? [jx, 186] : at.motorway.o === 'W' ? [56, jy] : [492, jy];
    g += sym.junction(jp[0], jp[1]);
    g += sym.station(sx, sy) + sym.station(at.rail.o === 'N' || at.rail.o === 'S' ? sx : rx - 22, at.rail.o === 'N' ? ry + 16 : at.rail.o === 'S' ? ry + 16 : sy);
    const [px, py] = pos(at.port.o); const pp = at.port.o === 'N' ? [px - 40, 30] : at.port.o === 'S' ? [px - 40, 220] : at.port.o === 'W' ? [52, py + 34] : [476, py + 34];
    g += sym.port(pp[0], pp[1]);
    const [fx, fy] = pos(at.plane.o), [dx, dy] = FPOS[at.plane.o]; g += sym.plane(fx + dx, fy + dy);
  }
  outer.forEach((o, i) => { const [x, y] = pos(o); g += sym.town(x, y) + TL(x + 13, y + 5, names[i]); });
  g += sym.capital(SLOT.M[0], SLOT.M[1]) + TL(SLOT.M[0] + 15, SLOT.M[1] + 5, capital);
  g += north;
  // the legend
  const bare = (s) => s.replace(/ data-map(sym|line)="[^"]*"/g, '');
  const L = kind === 'land'
    ? [[sym.capital(14, 0), 'Kreisstadt', 24], [sym.town(14, 0), 'Ort', 22], [`<path d="M0 0 C10 -6 20 6 30 0" fill="none" stroke="${TEAL}" stroke-width="5"/>`, 'Fluss', 30], [sym.lake(16, 0).replace('rx="34" ry="14"', 'rx="16" ry="8"'), 'See', 32], [sym.forest(32, 2), 'Wald', 64], [sym.hills(34, 2), 'Berge', 68]]
    : [[sym.capital(14, 0), 'Kreisstadt', 24], [`<line x1="0" y1="0" x2="30" y2="0" stroke="${INK}" stroke-width="9"/><line x1="0" y1="0" x2="30" y2="0" stroke="${CORAL}" stroke-width="5"/>`, 'Autobahn', 30], [sym.junction(14, 0), 'Auffahrt', 24], [sym.rail(0, 0, 30, 0), 'Bahnlinie', 30], [sym.station(14, 0), 'Bahnhof', 22], [sym.port(14, 4), 'Hafen', 22], [`<g transform="scale(0.75)">${sym.plane(16, 0)}</g>`, 'Flugplatz', 24]];
  let lg = '', lx = 10, row = 0;
  L.forEach(([s, t, sw]) => {
    const iw = sw + 6 + Math.ceil(t.length * 7.8) + 16;
    if (lx + iw > W - 6) { row++; lx = 10; }
    const y = MH + 14 + row * 22;
    lg += `<g data-legend="${t}"><g transform="translate(${lx}, ${y})">${bare(s)}</g>${T(lx + sw + 6, y + 5, t, 14, 'start', 700)}</g>`;
    lx += iw;
  });
  const h = MH + 30 + row * 22;
  const svg = `<svg data-c3-map="1" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}" xmlns="http://www.w3.org/2000/svg">${g}${lg}</svg>`;
  const dir = { N: 'im Norden', S: 'im Süden', W: 'im Westen', O: 'im Osten' };
  const byDir = Object.fromEntries(outer.map((o, i) => [o, names[i]]));
  return { svg, h, names, capital, at, dir, byDir };
}
const pickOpts = (rng, right, all, n = 3) => [right, ...rng.shuffle(all.filter((x) => x !== right)).slice(0, n - 1)];

/* ================================================================ G3-413 Unser Landkreis (de-su-53) */
TYPES.landkreis = {
  title: 'Unser Landkreis auf der Karte',
  lpKey: 'de-su-53',
  levels(lv, rng) {
    const m = regionMap(rng, 'land');
    const d = rng.pick(['N', 'S', 'W', 'O']);
    const asks = rng.shuffle([
      { q: 'Welcher Ort liegt am Fluss?', right: m.at.river.name }, { q: 'Welcher Ort liegt an einem See?', right: m.at.lake.name },
      { q: 'Welcher Ort liegt am Wald?', right: m.at.forest.name }, { q: 'Welcher Ort liegt an den Bergen?', right: m.at.hills.name },
    ]).slice(0, lv === 1 ? 2 : 2).concat([{ q: 'Wie heißt die Kreisstadt?', right: m.capital }, { q: `Welcher Ort liegt ${m.dir[d]} des Landkreises?`, right: m.byDir[d] }].slice(0, lv === 1 ? 1 : 2))
      .map((x) => ({ ...x, opts: pickOpts(rng, x.right, m.names), optW: 150 }));
    const map = { kind: 'custom', q: 'Das ist der Landkreis Lindenau. Lies die Karte mit der Legende.', make: () => ({ html: m.svg, h: m.h, meta: [m.names.join('-') + ':' + Object.values(m.at).map((x) => x.o).join('')] }) };
    if (lv === 1) return [map, { kind: 'ask', q: 'Kreuze an.', items: asks, keepOrder: true }];
    if (lv === 2) return [map, { kind: 'ask', q: 'Kreuze an.', items: asks.slice(0, 3), keepOrder: true },
      { kind: 'write', q: 'Wie heißt dein Landkreis? Wie heißt seine Kreisstadt?', lines: 1, own: 'Der Name des eigenen Landkreises (oder der kreisfreien Stadt) und der Kreisstadt; prüfen Sie mit der Karte des eigenen Kreises.' }];
    return [map, { kind: 'ask', q: 'Kreuze an.', items: asks.slice(0, 2), keepOrder: true },
      { kind: 'write', q: 'Schreibe deinen Landkreis und zwei Nachbarkreise auf.', lines: 2, own: 'Der eigene Landkreis und zwei angrenzende Kreise oder kreisfreie Städte, abgelesen auf der Karte.' }];
  },
  wissen: 'Ein Landkreis besteht aus mehreren Städten und Gemeinden; die Kreisstadt ist sein Verwaltungssitz (Landratsamt). Große Städte gehören oft zu keinem Landkreis (kreisfreie Stadt). Eine Karte ist von oben gesehen, Norden ist oben; die Legende erklärt die Zeichen. Der Landkreis Lindenau und seine Orte sind ausgedacht.',
  sogeht: 'Legen Sie die Karte Ihres eigenen Landkreises daneben (Landratsamt, Atlas oder Online-Karte). Die Kinder suchen dieselben Zeichen: Kreisstadt, Flüsse, Seen, Wälder, Berge.',
};

/* ================================================================ G3-414 Verkehrswege in der Region (de-su-54) */
const VTF = [['Auf der Autobahn gibt es keine Ampeln.', true], ['Auf der Autobahn darf man mit dem Fahrrad fahren.', false], ['Güterzüge bringen Waren von Ort zu Ort.', true],
  ['Ein Schiff kann auf dem Fluss schwere Lasten wie Kies oder Getreide transportieren.', true], ['Auf eine Autobahn kommt man an jeder Stelle.', false]];
TYPES.verkehrswege = {
  title: 'Straßen, Schienen, Flüsse: Verkehrswege',
  lpKey: 'de-su-54',
  levels(lv, rng) {
    const m = regionMap(rng, 'traffic');
    const asks = [
      { q: 'Welcher Ort hat eine Auffahrt zur Autobahn?', right: m.at.motorway.name }, { q: `Mit dem Zug kommst du von ${m.capital} nach …`, right: m.at.rail.name },
      { q: 'Welcher Ort hat einen Hafen am Fluss?', right: m.at.port.name }, { q: 'Welcher Ort liegt am Flugplatz?', right: m.at.plane.name },
    ].map((x) => ({ ...x, opts: pickOpts(rng, x.right, m.names.slice(0, 4)), optW: 150 }));
    const map = { kind: 'custom', q: 'Verkehrswege im Landkreis Lindenau: Lies die Karte und die Legende.', make: () => ({ html: m.svg, h: m.h, meta: [m.names.join('-') + ':' + Object.values(m.at).map((x) => x.o).join('')] }) };
    if (lv === 1) return [map, { kind: 'ask', q: 'Kreuze an.', items: rng.shuffle(asks).slice(0, 3), keepOrder: true }];
    if (lv === 2) return [map, { kind: 'ask', q: 'Kreuze an.', items: rng.shuffle(asks).slice(0, 2), keepOrder: true }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: VTF, n: 2 }];
    return [map, { kind: 'ask', q: 'Kreuze an.', items: rng.shuffle(asks).slice(0, 2), keepOrder: true },
      { kind: 'write', q: `Eine neue Straße soll durch einen Wald bei ${m.capital} gebaut werden. Schreibe einen Vorteil und einen Nachteil.`, lines: 2, own: 'Ein Vorteil (z. B. kürzerer Weg, weniger Verkehr im Ort) und ein Nachteil (z. B. Bäume werden gefällt, Tiere verlieren ihren Lebensraum, mehr Lärm).' }];
  },
  wissen: 'Verkehrswege verbinden Orte: Straßen und Autobahnen (Auffahrt nur an Anschlussstellen, keine Ampeln, keine Fahrräder), Bahnlinien mit Bahnhöfen, Wasserstraßen (Flüsse, Kanäle) mit Häfen für schwere Lasten, Flugplätze. Die Karte und ihre Orte sind ausgedacht.',
  sogeht: 'Suchen Sie danach auf der Karte Ihrer Region: Welche Autobahn, welche Bahnlinie, welcher Fluss führt durch unseren Landkreis?',
};

/* ================================================================ G3-415 Bürgermeister und Gemeinderat (de-su-55) */
const GEM = [
  { t: 'wo ein neuer Spielplatz gebaut wird', k: 0 }, { t: 'ob die Bücherei länger öffnet', k: 0 }, { t: 'ob das Schulgebäude renoviert wird', k: 0 }, { t: 'wo ein neues Baugebiet entsteht', k: 0 }, { t: 'wann das Freibad im Sommer öffnet', k: 0 },
  { t: 'wann die Sommerferien beginnen', k: 1 }, { t: 'welche Fächer es in der Schule gibt', k: 1 }, { t: 'wie schnell man auf der Autobahn fahren darf', k: 1 }, { t: 'wer Bundeskanzler wird', k: 1 },
];
const AMT = [{ l: 'die Bürgermeisterin', r: 'leitet die Gemeinde und die Sitzungen' }, { l: 'der Gemeinderat', r: 'stimmt über wichtige Fragen im Ort ab' }, { l: 'die Bürgerinnen und Bürger', r: 'wählen den Gemeinderat' }, { l: 'die Verwaltung im Rathaus', r: 'stellt Ausweise aus und bearbeitet Anträge' }];
const ANTRAG = ['Die Kinder schreiben einen Brief an die Bürgermeisterin.', 'Die Bürgermeisterin bringt den Wunsch in den Gemeinderat.', 'Der Gemeinderat spricht darüber und stimmt ab.', 'Die Gemeinde lässt den Spielplatz bauen.'];
TYPES.gemeinderat = {
  title: 'Bürgermeister und Gemeinderat',
  lpKey: 'de-su-55',
  levels: {
    1: [{ kind: 'sort', q: 'Wer entscheidet das? Kreuze an.', cols: ['die Gemeinde', 'nicht die Gemeinde'], pool: GEM, n: 5, colW: 120 }, { kind: 'match', q: 'Wer tut was? Verbinde.', pairs: AMT, n: 3, lw: 250, rw: 360 }],
    2: [{ kind: 'sort', q: 'Wer entscheidet das? Kreuze an.', cols: ['die Gemeinde', 'nicht die Gemeinde'], pool: GEM, n: 4, colW: 120 }, { kind: 'order', q: 'Die Kinder wünschen sich einen Spielplatz. Nummeriere.', steps: ANTRAG }],
    3: [{ kind: 'sort', q: 'Wer entscheidet das? Kreuze an.', cols: ['die Gemeinde', 'nicht die Gemeinde'], pool: GEM, n: 4, colW: 120 }, { kind: 'order', q: 'Die Kinder wünschen sich einen Spielplatz. Nummeriere.', steps: ANTRAG },
      { kind: 'write', q: 'Was wünschst du dir für deinen Ort? Schreibe einen kurzen Brief an die Bürgermeisterin oder den Bürgermeister.', lines: 2, own: 'Ein Brief mit Anrede, Wunsch und Grund, z. B. «Liebe Frau Bürgermeisterin, wir wünschen uns einen Zebrastreifen vor der Schule, weil dort viele Autos fahren.»' }],
  },
  wissen: 'Die Gemeinde entscheidet über Dinge im Ort: Spielplätze, Schulgebäude, Bücherei, Freibad, Baugebiete. Die Bürgerinnen und Bürger wählen den Gemeinderat (in Städten: Stadtrat) und meist auch die Bürgermeisterin oder den Bürgermeister. Ferien und Schulfächer bestimmt das Bundesland, Verkehrsregeln auf der Autobahn und den Bundeskanzler der Bund.',
  sogeht: 'Laden Sie, wenn möglich, jemanden aus dem Gemeinderat in die Klasse ein, oder besuchen Sie eine öffentliche Sitzung im Rathaus.',
};

/* ================================================================ G3-416 Geschichte eines Ortes (de-su-56) */
const ORT = [
  [1150, 'Lindenau wird zum ersten Mal in einer Urkunde genannt.'], [1480, 'Die Kirche wird gebaut.'], [1632, 'Im Dreißigjährigen Krieg brennt das halbe Dorf ab.'],
  [1847, 'Die Eisenbahn kommt nach Lindenau.'], [1902, 'Die erste Schule mit vier Klassen wird eröffnet.'], [1962, 'Das Freibad wird eröffnet.'],
  [2005, 'Ein Neubaugebiet mit vielen Häusern entsteht.'], [2020, 'Die Grundschule bekommt eine Mensa.'],
];
const pickEvents = (rng, n) => { const idx = rng.shuffle([...ORT.keys()]).slice(0, n).sort((a, b) => a - b); return idx.map((i) => ORT[i]); };
TYPES.ortsgeschichte = {
  title: 'Die Geschichte eines Ortes auf einer Zeitleiste',
  lpKey: 'de-su-56',
  levels(lv, rng) {
    const ev = pickEvents(rng, lv === 1 ? 5 : lv === 2 ? 7 : 5);
    const order = { kind: 'order', q: 'Die Geschichte von Lindenau: Nummeriere nach den Jahreszahlen.', steps: ev.map(([y, t]) => `${y}: ${t}`) };
    const pairs = rng.shuffle(ev.slice()).slice(0, 2).sort((a, b) => a[0] - b[0]);
    const first = { q: `Was war zuerst in Lindenau?`, opts: pairs.map(([, t]) => t.replace(/\.$/, '')), right: pairs[0][1].replace(/\.$/, '') };
    const noYear = { kind: 'ask', q: 'Kreuze an.', items: [{ q: 'Welches dieser drei Jahre liegt am weitesten zurück?', opts: rng.shuffle(ev.map(([y]) => String(y))).slice(0, 3), right: null }] };
    noYear.items[0].right = String(Math.min(...noYear.items[0].opts.map(Number)));
    if (lv === 1) return [order, noYear];
    if (lv === 2) return [order, { kind: 'ask', q: 'Kreuze an.', items: [noYear.items[0]] }];
    return [order, { kind: 'ask', q: 'Kreuze an.', items: [first] },
      { kind: 'write', q: 'Frage zu Hause oder im Rathaus: Was ist in deinem Ort früher passiert? Schreibe drei Ereignisse mit Jahreszahl.', lines: 3, own: 'Drei Ereignisse des eigenen Ortes mit Jahreszahl, z. B. aus der Ortschronik, von Großeltern oder von der Gemeinde-Website.' }];
  },
  wissen: 'Eine Zeitleiste ordnet Ereignisse nach der Zeit: Je kleiner die Jahreszahl, desto länger ist es her. Die erste Erwähnung in einer Urkunde ist für viele Orte das Gründungsjahr, das gefeiert wird. Lindenau ist ein ausgedachter Ort; die Ereignisse sind typisch für viele deutsche Orte.',
  sogeht: 'Spannen Sie eine Wäscheleine als Zeitleiste und hängen Sie die Ereigniskarten auf. Danach sammeln die Kinder Ereignisse des eigenen Ortes (Ortschronik, Heimatverein).',
};

/* ================================================================ G3-417 Museum und Archiv (de-su-57) */
const MUS = [
  { t: 'eine alte Ritterrüstung', k: 0 }, { t: 'ein Faustkeil aus der Steinzeit', k: 0 }, { t: 'ein altes Spinnrad', k: 0 }, { t: 'eine Dampflok', k: 0 }, { t: 'ein Kleid aus dem Jahr 1900', k: 0 },
  { t: 'das Protokoll einer Ratssitzung von 1920', k: 1 }, { t: 'ein Kirchenbuch mit allen Taufen', k: 1 }, { t: 'die alten Steuerlisten der Gemeinde', k: 1 }, { t: 'die alten Baupläne vom Rathaus', k: 1 },
];
const MUS_ASK = [
  { q: 'Warum liegen alte Dinge im Museum hinter Glas?', opts: ['damit sie nicht kaputtgehen', 'damit niemand sie sehen kann', 'weil sie nichts wert sind'], right: 'damit sie nicht kaputtgehen' },
  { q: 'Was ist eine Quelle für die Geschichte?', opts: ['etwas aus früherer Zeit, das davon erzählt', 'eine Geschichte, die sich jemand heute ausdenkt', 'ein Zeichentrickfilm'], right: 'etwas aus früherer Zeit, das davon erzählt' },
];
const MUS_TF = [['Museen bewahren alte Dinge für die Menschen später auf.', true], ['Im Museum darf man alles anfassen.', false], ['Im Archiv werden alte Papiere sorgfältig aufbewahrt.', true], ['Im Archiv wirft man alte Urkunden weg.', false]];
TYPES.museum = {
  title: 'Museum und Archiv: Quellen bewahren',
  lpKey: 'de-su-57',
  levels: {
    1: [{ kind: 'sort', q: 'Wo wird das aufbewahrt? Kreuze an.', cols: ['Museum', 'Archiv'], pool: MUS, n: 6, colW: 110 }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: MUS_TF, n: 2 }],
    2: [{ kind: 'sort', q: 'Wo wird das aufbewahrt? Kreuze an.', cols: ['Museum', 'Archiv'], pool: MUS, n: 5, colW: 110 }, { kind: 'ask', q: 'Kreuze an.', items: MUS_ASK, keepOrder: true }],
    3: [{ kind: 'sort', q: 'Wo wird das aufbewahrt? Kreuze an.', cols: ['Museum', 'Archiv'], pool: MUS, n: 4, colW: 110 }, { kind: 'ask', q: 'Kreuze an.', items: MUS_ASK, n: 1 },
      { kind: 'write', q: 'Ihr besucht das Heimatmuseum. Schreibe drei Fragen auf, die du dort stellen möchtest.', lines: 3, own: 'Drei echte Fragen an das Museum, z. B. «Wie alt ist das Spinnrad?», «Wer hat das früher benutzt?», «Woher wisst ihr, wie alt es ist?»' }],
  },
  wissen: 'Ein Museum sammelt Gegenstände aus früherer Zeit und stellt sie aus. Ein Archiv bewahrt Schriftstücke auf: Urkunden, Kirchenbücher, Zeitungen, Pläne, Briefe. Beides sind Orte für Quellen: Dinge und Texte aus der Vergangenheit, die uns von ihr erzählen. Hinter Glas und bei gleicher Temperatur und Feuchtigkeit halten sie lange.',
  sogeht: 'Viele Orte haben ein Heimatmuseum oder ein Stadtarchiv mit Angeboten für Schulklassen. Bringen Sie, wenn möglich, einen alten Gegenstand und ein altes Schriftstück mit.',
};

/* ================================================================ G3-418 Geschichte im Film (de-su-58) */
const RITTER = [
  { t: 'Ritter trugen Rüstungen aus Metall.', k: 0 }, { t: 'Viele Ritter lebten auf einer Burg.', k: 0 }, { t: 'Ein Junge wurde erst Page, dann Knappe, dann Ritter.', k: 0 },
  { t: 'Burgen hatten dicke Mauern zum Schutz.', k: 0 }, { t: 'Bei Turnieren kämpften Ritter zu Pferd mit Lanzen.', k: 0}, { t: 'Die meisten Menschen waren Bauern, nicht Ritter.', k: 0 },
  { t: 'Ritter kämpften gegen Drachen.', k: 1 }, { t: 'Ritter hatten Zauberschwerter, die von allein kämpften.', k: 1 }, { t: 'Ein Burgfräulein konnte zaubern und fliegen.', k: 1 },
  { t: 'Ein Ritter konnte in seiner Rüstung über eine Burgmauer springen.', k: 1 }, { t: 'Riesen halfen beim Bau der Burgen.', k: 1 },
];
TYPES.filmgeschichte = {
  title: 'Ritter im Film: Wie war es wirklich?',
  lpKey: 'de-su-58',
  levels: {
    1: [{ kind: 'sort', q: 'Im Film über Ritter sieht man das. Kreuze an: wirklich oder erfunden?', cols: ['wirklich', 'erfunden'], pool: RITTER, n: 6, colW: 110 },
      { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: [['Ein Film zeigt immer genau, wie es früher war.', false], ['Im Sachbuch kann man nachlesen, wie Ritter lebten.', true], ['Drachen gibt es nur in Geschichten.', true], ['Was im Film zu sehen ist, ist immer wirklich passiert.', false]], n: 2 }],
    2: [{ kind: 'sort', q: 'Im Film über Ritter sieht man das. Kreuze an: wirklich oder erfunden?', cols: ['wirklich', 'erfunden'], pool: RITTER, n: 8, colW: 110 }],
    3: [{ kind: 'sort', q: 'Im Film über Ritter sieht man das. Kreuze an: wirklich oder erfunden?', cols: ['wirklich', 'erfunden'], pool: RITTER, n: 6, colW: 110 },
      { kind: 'write', q: 'Wie kannst du herausfinden, ob etwas im Film wirklich so war? Schreibe zwei Wege.', lines: 2, own: 'Zwei Wege, z. B. im Sachbuch nachlesen, im Museum oder auf einer Burg nachsehen, eine Fachperson oder die Lehrerin fragen, eine Kinderseite im Internet mit Erwachsenen lesen.' }],
  },
  wissen: 'Filme über früher mischen Wissen und Erfindung. Wirklich gab es Ritter in Rüstung, Burgen mit dicken Mauern, Turniere und den Weg vom Pagen über den Knappen zum Ritter; die meisten Menschen im Mittelalter waren Bauern. Erfunden sind Drachen, Zauberei und Riesen. Prüfen kann man es mit Sachbüchern, Museen und echten Burgen.',
  sogeht: 'Zeigen Sie, wenn möglich, einen kurzen Ausschnitt aus einem Kinderfilm über Ritter und sammeln Sie danach: Was war wirklich so, was ist erfunden?',
};

/* ================================================================ G3-419 Die Zutatenliste lesen (de-su-59) */
const PACKS = [
  { n: 'Knusper-Müsli', z: ['Haferflocken*', 'Zucker', 'Weizenvollkornmehl*', 'Palmöl', 'Haselnüsse*', 'Honig', 'Salz'], s: 24 },
  { n: 'Früchte-Müsli', z: ['Dinkelflocken*', 'Haferflocken*', 'Rosinen', 'Apfelstücke', 'Haselnüsse*', 'Sonnenblumenkerne'], s: 12 },
  { n: 'Schoko-Müsli', z: ['Haferflocken*', 'Zucker', 'Schokolade (Zucker, Kakaomasse, Milchpulver*)', 'Vollkornreismehl', 'Kokosöl'], s: 21 },
  { n: 'Nuss-Müsli', z: ['Weizenflocken*', 'Haferflocken*', 'Mandeln*', 'Walnüsse*', 'Sonnenblumenkerne', 'Rosinen'], s: 9 },
];
const ALLERGEN = { 'Haferflocken*': 1, 'Dinkelflocken*': 1, 'Weizenvollkornmehl*': 1, 'Haselnüsse*': 1, 'Weizenflocken*': 1, 'Mandeln*': 1, 'Walnüsse*': 1, 'Milchpulver*': 1 };
const packHtml = (p) => `<div data-dk-box style="width:${W}px;box-sizing:border-box;border:2px solid #3A3530;border-radius:10px;padding:8px 14px;font-family:Nunito,sans-serif;font-size:16px;line-height:22px;color:#3A3530;background:#FFFFFF">` +
  `<div style="font-weight:800;font-size:17px">${esc(p.n)}</div><div><b>Zutaten:</b> ${p.z.map((x) => x.replace(/([A-Za-zäöüÄÖÜß]+)\*/g, '<b style="text-decoration:underline">$1</b>')).join(', ')}.</div>` +
  `<div>Nährwerte pro 100 g: … davon Zucker <b>${p.s} g</b></div></div>`;
const packH = (p) => 20 + 24 + require('../../types/_shared/su-de-3d.js').lines('Zutaten: ' + p.z.join(', ').replace(/\*/g, '') + '.', W - 34) * 22 + 22;
// the allergy example of the Lösung follows the two packs on the page (review 2026-12-17: it claimed a pack without nuts where both had nuts)
const NUTS = /Haselnüsse|Walnüsse|Mandeln/;
const nutNote = (a, b) => { const na = a.z.some((x) => NUTS.test(x)), nb = b.z.some((x) => NUTS.test(x)); if (na && nb) return ' oder «bei einer Nussallergie keins von beiden, weil in beiden Nüsse sind»'; if (!na && !nb) return ''; return ` oder bei einer Nussallergie «das ${na ? b.n : a.n}, weil keine Nüsse drin sind»`; };
TYPES.zutaten = {
  title: 'Die Zutatenliste lesen: Zucker und Allergene',
  lpKey: 'de-su-59',
  maxGrow: 60,
  target: 730,
  levels(lv, rng) {
    const [a, b] = rng.shuffle(PACKS.slice());
    const one = { kind: 'custom', q: 'Lies die Verpackung. Allergene sind fett und unterstrichen gedruckt.', make: () => ({ html: packHtml(a), h: packH(a), meta: [a.n] }) };
    const two = { kind: 'custom', q: 'Lies die Verpackungen. Allergene sind fett und unterstrichen gedruckt.', make: () => ({ html: packHtml(a) + '<div style="height:8px"></div>' + packHtml(b), h: packH(a) + packH(b) + 8, meta: [a.n + '|' + b.n] }) };
    const words = (p) => p.z.flatMap((x) => (x.includes('(') ? [x.split(' (')[0], ...x.match(/\((.*)\)/)[1].split(', ')] : [x]));
    const al = (p) => {
      const ws = words(p).filter((x) => x !== 'Zucker' || true);
      const r = ws.filter((x) => ALLERGEN[x]).map((x) => x.replace('*', '')), w = ws.filter((x) => !ALLERGEN[x] && x !== 'Schokolade').map((x) => x.replace('*', ''));
      return { pool: [...new Set(r)].map((de) => ({ de, right: true })).concat([...new Set(w)].map((de) => ({ de, right: false }))), nr: Math.min(3, new Set(r).size), nw: 3 };
    };
    // the first ingredient is the largest; one of the two others is a longer word on about half the pages, so the length of a word tells nothing
    const top = a.z[0].replace('*', ''), rest = rng.shuffle(a.z.slice(1).map((x) => x.replace('*', '').replace(/ \(.*\)/, '')));
    const longer = rest.filter((x) => x.length > top.length), shorter = rest.filter((x) => x.length <= top.length);
    const others = longer.length && rng.next() < 0.5 ? [longer[0], shorter[0]] : shorter.slice(0, 2);
    const first = { q: `Wovon ist im ${a.n} am meisten drin?`, opts: others.concat([top]), right: top };
    if (lv === 1) {
      const A = al(a);
      return [one, { kind: 'fill', q: 'Lies ab und schreibe.', items: [{ t: `Wie viel Zucker steckt in 100 g ${a.n}?`, a: String(a.s), unit: 'g' }] }, { kind: 'ask', q: 'Kreuze an.', items: [first] },
        { kind: 'multi', q: 'Welche Zutaten sind Allergene? Kreuze sie an.', pool: A.pool, nr: A.nr, nw: A.nw, cols: 3 }];
    }
    const less = a.s < b.s ? a : b;
    const cmp = { q: 'Welches Müsli hat weniger Zucker?', opts: [a.n, b.n], right: less.n, optW: 190 };
    if (lv === 2) {
      const A = al(b);
      return [two, { kind: 'ask', q: 'Kreuze an.', items: [cmp] }, { kind: 'multi', q: `Welche Zutaten im ${b.n} sind Allergene? Kreuze sie an.`, pool: A.pool, nr: A.nr, nw: A.nw, cols: 3 }];
    }
    return [two, { kind: 'ask', q: 'Kreuze an.', items: [cmp, first], keepOrder: true },
      { kind: 'write', q: 'Welches Müsli würdest du zum Frühstück wählen? Schreibe mit «weil».', lines: 2, own: `Jede begründete Wahl zählt; gut ist ein Grund aus der Verpackung, z. B. «das ${less.n}, weil es weniger Zucker hat»${nutNote(a, b)}.` }];
  },
  wissen: 'Auf der Zutatenliste steht die Zutat, von der am meisten drin ist, ganz vorne. Die 14 wichtigsten Allergene (z. B. glutenhaltiges Getreide wie Hafer, Weizen und Dinkel, Nüsse, Milch) müssen hervorgehoben sein, meist fett gedruckt. Unter «Nährwerte» steht, wie viel Zucker in 100 g steckt; zum Vergleich: ein Zuckerwürfel wiegt etwa 3 g.',
  sogeht: 'Bringen Sie echte Müslipackungen mit. Die Kinder suchen die Zutatenliste und den Zuckerwert und legen für 100 g die passende Zahl Zuckerwürfel daneben.',
};

/* ================================================================ G3-420 Brücken (de-su-60) */
const BR = {
  Balkenbrücke: `<rect x="10" y="40" width="140" height="10" fill="${GRID}" stroke="${INK}" stroke-width="1.5"/><rect x="18" y="50" width="12" height="36" fill="${GRID}" stroke="${INK}" stroke-width="1.5"/><rect x="130" y="50" width="12" height="36" fill="${GRID}" stroke="${INK}" stroke-width="1.5"/>`,
  Bogenbrücke: `<path d="M10 86 L10 46 L150 46 L150 86 L134 86 Q80 20 26 86 Z" fill="${GRID}" stroke="${INK}" stroke-width="1.5"/>`,
  Fachwerkbrücke: `<rect x="10" y="62" width="140" height="8" fill="${GRID}" stroke="${INK}" stroke-width="1.5"/><path d="M14 62 L34 30 L54 62 L74 30 L94 62 L114 30 L134 62 L146 40 M34 30 L114 30" fill="none" stroke="${INK}" stroke-width="2.5"/><rect x="10" y="70" width="12" height="16" fill="${GRID}" stroke="${INK}"/><rect x="138" y="70" width="12" height="16" fill="${GRID}" stroke="${INK}"/>`,
  Hängebrücke: `<rect x="34" y="10" width="8" height="76" fill="${GRID}" stroke="${INK}" stroke-width="1.5"/><rect x="118" y="10" width="8" height="76" fill="${GRID}" stroke="${INK}" stroke-width="1.5"/><path d="M4 50 L38 12 Q80 62 122 12 L156 50" fill="none" stroke="${INK}" stroke-width="2.5"/>` + [52, 66, 80, 94, 108].map((x) => `<line x1="${x}" y1="${Math.round(12 + 50 * (1 - Math.pow((x - 80) / 42, 2)) * 0.62)}" x2="${x}" y2="56" stroke="${INK}" stroke-width="1.5"/>`).join('') + `<rect x="4" y="56" width="152" height="7" fill="${GRID}" stroke="${INK}" stroke-width="1.5"/>`,
};
const BR_TF = [['Bei der Hängebrücke hängt die Fahrbahn an Seilen.', true], ['Dreiecke machen ein Fachwerk stabil.', true], ['Ein Bogen leitet die Last zu den beiden Ufern.', true], ['Ein einfacher Balken trägt über eine sehr lange Strecke am meisten.', false], ['Ein Viereck aus Stäben ist stabiler als ein Dreieck.', false]];
function bridgeStrip(rng, n) {
  const names = rng.shuffle(Object.keys(BR)).slice(0, n), L = 'ABCD';
  const cw = Math.floor(W / n);
  const svg = `<svg data-c3-figure="1" width="${W}" height="126" viewBox="0 0 ${W} 126" xmlns="http://www.w3.org/2000/svg">` + names.map((nm, i) => `<g transform="translate(${i * cw + (cw - 160) / 2},6)">${BR[nm]}<rect x="0" y="0" width="160" height="92" fill="none" stroke="${SOFT}" stroke-width="1" rx="6"/></g>` + T(i * cw + cw / 2, 118, L[i], 18, 'middle')).join('') + '</svg>';
  return { names, svg, letters: Object.fromEntries(names.map((nm, i) => [nm, L[i]])) };
}
TYPES.bruecken = {
  title: 'Balken, Bogen, Fachwerk, Hängebrücke',
  lpKey: 'de-su-60',
  levels(lv, rng) {
    const b = bridgeStrip(rng, 4);
    const strip = { kind: 'custom', q: 'Schau dir die vier Brücken an.', make: () => ({ html: b.svg, h: 126, meta: [b.names.join('-')] }) };
    // the items in an order the copy chooses, never with the letters A B C D (or D C B A) running down the page (review 2026-12-17)
    const copy = require('../../types/_shared/su-de-3d.js').copyNo();
    const orders = perms(Object.keys(BR)).filter((o) => { const k = o.map((nm) => b.letters[nm]).join(''); return k !== 'ABCD' && k !== 'DCBA'; });
    const fill = { kind: 'fill', q: 'Welche Zeichnung zeigt welche Brücke? Schreibe den Buchstaben.', items: orders[(copy * 7 + lv * 5) % orders.length].map((nm) => ({ t: nm, a: b.letters[nm] })), boxW: 60, keepOrder: true };
    if (lv === 1) return [strip, fill, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: BR_TF, n: 2 }];
    if (lv === 2) return [strip, fill, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: BR_TF, n: 4 }];
    return [strip, fill,
      { kind: 'draw', q: 'Male eine Brücke aus deiner Gegend. Schreibe dazu, welche Art sie ist.', h: 150, lab: '', own: 'Eine Brücke aus der Umgebung mit ihrer Bauart (meist Balken- oder Bogenbrücke); die Zeichnung soll die tragenden Teile zeigen.' }];
  },
  wissen: 'Balkenbrücke: Ein Balken liegt auf Pfeilern. Bogenbrücke: Der Bogen leitet die Last schräg zu den Ufern; Steine werden dabei zusammengedrückt. Fachwerkbrücke: Stäbe bilden Dreiecke, die sich nicht verschieben lassen. Hängebrücke: Die Fahrbahn hängt an Seilen, die über hohe Pfeiler laufen; sie überspannt die längsten Strecken.',
  sogeht: 'Bauen Sie mit Holzstäbchen und Knete ein Viereck und ein Dreieck. Die Kinder drücken daran: Das Viereck verschiebt sich, das Dreieck nicht.',
};

/* ================================================================ G3-421 Papier wird stabil (de-su-61) */
// the folded shapes in the middle overlap, as in a real class experiment; the zigzag always carries most, flat paper least
const PROF = [['flach', 1, 2], ['Knick', 5, 12], ['U-Form', 5, 12], ['Rolle', 5, 12], ['Zickzack', 15, 20]];
TYPES.papierprofile = {
  title: 'Papier wird stabil: Knick, Zickzack, Rolle',
  lpKey: 'de-su-61',
  levels(lv, rng) {
    const mid = PROF.slice(1, 4);
    const forms = lv === 1 ? [PROF[0], ...rng.shuffle(mid.slice()).slice(0, 2)] : PROF;
    let v;
    do v = forms.map(([n, a, b]) => [n, rng.int(a, b)]); while (new Set(v.map((x) => x[1])).size < v.length);
    const shown = rng.shuffle(v.slice());
    const tab = { kind: 'custom', q: `Die Klasse 3${'abc'[lv - 1]} hat Papierbrücken gebaut. So viele Münzen hat jede getragen.` /* every level has its own numbers, so its own class */, make: () => ({ html: tableHtml(W, ['Papierform', ...shown.map(([n]) => n)], [['Münzen', ...shown.map(([, c]) => String(c))]], 38), h: 2 * 38 + 4, meta: [shown.map(([n, c]) => n + c).join('-')] }) };
    const most = v.reduce((m, x) => (x[1] > m[1] ? x : m)), least = v.reduce((m, x) => (x[1] < m[1] ? x : m));
    const midV = v.filter(([n]) => mid.some((m) => m[0] === n)), midMost = midV.reduce((m, x) => (x[1] > m[1] ? x : m));
    const ask = { kind: 'ask', q: 'Kreuze an.', items: [{ q: lv === 1 ? 'Welche Form hat am meisten getragen?' : 'Welche dieser drei Formen hat am meisten getragen: Knick, U-Form oder Rolle?', opts: lv === 1 ? shown.map(([n]) => n) : shown.map(([n]) => n).filter((n) => mid.some((m) => m[0] === n)), right: lv === 1 ? most[0] : midMost[0] }, { q: 'Welche Form hat am wenigsten getragen?', opts: shown.map(([n]) => n), right: least[0] }], keepOrder: true };
    const [p, q] = rng.shuffle(v.filter((x) => x !== least)).slice(0, 2).sort((x, y) => y[1] - x[1]);
    const diff = { kind: 'fill', q: 'Rechne.', items: [{ t: `Wie viele Münzen mehr trug die Form „${p[0]}“ als die Form „${q[0]}“?`, a: String(p[1] - q[1]) }] };
    const chart = { kind: 'custom', q: 'Male das Säulendiagramm. Male jede Säule bis zur richtigen Zahl.', make: (r, l, ART) => ({ html: ART.barChart({ labels: shown.map(([n]) => n), max: 20, step: 2, w: W, h: 230, axisLabel: 'Münzen' }), h: 230,
      key: 'Die Säulen reichen bis: ' + shown.map(([n, c]) => `${n} ${c}`).join(', ') + ' (ungerade Zahlen zwischen zwei Linien).' }) };
    if (lv === 1) return [tab, { ...ask, items: ask.items.slice(0, 1) }, diff, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: [['Gefaltetes Papier trägt mehr als flaches Papier.', true], ['Flaches Papier trägt am meisten.', false], ['Brücken aus Stahl haben auch geformte Träger.', true]], n: 2 }];
    if (lv === 2) return [tab, chart, { ...ask, items: ask.items.slice(0, 1) }, diff];
    return [tab, chart, { ...ask, items: ask.items.slice(0, 1) }, { kind: 'write', q: 'Warum trägt der Zickzack so viel? Schreibe.', lines: 1, own: 'Es zählt der Gedanke: Durch die Falten steht das Papier hochkant; es kann sich nicht mehr so leicht durchbiegen.' }];
  },
  wissen: 'Flaches Papier biegt sich schon unter einer Münze durch. Gefaltet (Knick, U-Form, Zickzack) oder gerollt steht das Papier hochkant und biegt sich viel weniger. Dasselbe Prinzip nutzen Stahlträger, Wellpappe und Trapezbleche. Die Zahlen auf dem Blatt sind ein Beispiel; in der Klasse kommen ähnliche Zahlen heraus.',
  sogeht: 'Jedes Kind faltet ein Blatt (DIN A5) auf eine Art und legt es über zwei Bücher (15 cm Abstand). Dann werden 1-Cent-Münzen aufgelegt, bis die Brücke einknickt.',
};

/* ================================================================ G3-422 Wippe und Balkenwaage (de-su-62) */
// the copy decides the order of the keys (review 2026-12-17: the rng printed «keine» first on most copies): copies walk
// through every order of the level's keys with a stride coprime to their number
const perms = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => perms(a.slice(0, i).concat(a.slice(i + 1))).map((p) => [x].concat(p))));
function seesawItems(rng, n, ART, lv) {
  const items = [], seen = new Set();
  const copy = require('../../types/_shared/su-de-3d.js').copyNo();
  const base = n === 4 ? ['links', 'rechts', 'gleich', copy % 2 ? 'links' : 'rechts'] : ['links', 'rechts', 'gleich'];
  const all = [...new Set(perms(base).map((p) => p.join('|')))].map((p) => p.split('|'));
  const want = all[(copy * 5 + lv * 3) % all.length];
  for (const w of want) {
    const fewerWins = rng.next() < 0.5;
    for (;;) {
      // level 1: one thing changes (the blocks stand on the same place, only their number differs);
      // levels 2 and 3: the places differ, and the heavier side is not simply the one with more blocks
      const L = { at: rng.int(1, 4), count: rng.int(1, 4) }, R = { at: lv === 1 ? L.at : rng.int(1, 4), count: rng.int(1, 4) };
      if (lv > 1 && L.at === R.at) continue;
      const tl = L.at * L.count, tr = R.at * R.count;
      const res = tl > tr ? 'links' : tl < tr ? 'rechts' : 'gleich';
      if (res !== w) continue;
      if (lv > 1 && Math.max(tl, tr) < 4) continue;
      // no tell: on about half the pages the side with fewer blocks goes down (equal counts: the farther side)
      if (lv > 1 && w !== 'gleich') { const win = w === 'links' ? L.count : R.count, lose = w === 'links' ? R.count : L.count; if (fewerWins ? win > lose : win < lose) continue; }
      const k = `${L.at}${L.count}${R.at}${R.count}`; if (seen.has(k)) continue; seen.add(k);
      const right = { links: 'links', rechts: 'rechts', gleich: 'keine' }[w];
      items.push({ q: `Links ${L.count} ${L.count === 1 ? 'Klotz' : 'Klötze'} auf Platz ${L.at}, rechts ${R.count} ${R.count === 1 ? 'Klotz' : 'Klötze'} auf Platz ${R.at}.`, opts: ['links', 'rechts', 'keine'], right, optW: 96,
        svg: ART.seesaw({ n: 4, left: L, right: R, w: 240, h: 116 }), svgW: 240, svgH: 116 });
      break;
    }
  }
  return items;
}
TYPES.gleichgewicht = {
  title: 'Wippe und Balkenwaage',
  lpKey: 'de-su-62',
  levels(lv, rng) {
    const ART = require('../../types/_shared/su-de-3d.js').ART;
    const items = seesawItems(rng, lv === 1 ? 4 : 3, ART, lv);
    const ask = { kind: 'ask', q: 'Alle Klötze wiegen gleich viel. Die Wippe wird noch festgehalten. Welche Seite geht nach unten, wenn man loslässt? «keine» heißt: Sie bleibt gerade.', items, keepOrder: true };
    if (lv === 1) return [ask];
    if (lv === 2) return [ask, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: [['Je weiter außen ein Klotz sitzt, desto stärker drückt er die Wippe.', true], ['Ein Kind kann eine Wippe nur mit einem gleich schweren Kind ins Gleichgewicht bringen.', false], ['Eine Balkenwaage ist im Gleichgewicht, wenn beide Seiten gleich schwer sind.', true]], n: 2 }];
    return [ask, { kind: 'write', q: 'Links sitzen 2 Klötze auf Platz 2. Rechts hast du 1 Klotz. Auf welchen Platz musst du ihn setzen, damit die Wippe gerade bleibt? Schreibe, wie du es herausgefunden hast.', lines: 2, own: 'Richtig ist Platz 4 (2 · 2 = 1 · 4). Gut ist, wenn das Kind erklärt, dass ein Klotz weiter außen stärker drückt, oder die Plätze zählt.' }];
  },
  wissen: 'Eine Wippe ist im Gleichgewicht, wenn beide Seiten gleich stark drücken. Es zählt nicht nur das Gewicht, sondern auch der Abstand zum Drehpunkt: Ein Klotz auf Platz 4 drückt so stark wie zwei Klötze auf Platz 2. Darum kann ein leichtes Kind weit außen ein schweres Kind weiter innen ausgleichen. Die Balkenwaage hat gleich lange Arme: Sie zeigt, ob zwei Dinge gleich schwer sind.',
  sogeht: 'Legen Sie ein Lineal auf einen Bleistift als Drehpunkt und stellen Sie gleich große Münzen oder Spielsteine auf die Markierungen. Die Kinder vermuten zuerst und probieren dann aus.',
};

module.exports = { TYPES };
