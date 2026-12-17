/**
 * su-de-3d-p2.js — Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS rows de-su-43 … de-su-51
 * (G3-889, G3-901 … G3-904, G3-927 … G3-929, G3-412). Engine: types/_shared/su-de-3d.js.
 * Facts: DWD climate normals 1991-2020 (monthly means rounded: Hamburg-Fuhlsbüttel, München-Stadt; January Sylt/List
 * and München), Umweltbundesamt (Mehrweg, Blauer Engel), EU-Bio-Siegel, Fairtrade; NABU (Wolf in Deutschland).
 */
'use strict';
const { tableHtml } = require('./su-de-3d-p1.js');
const TYPES = {};
const W = 675;

/* ================================================================ G3-889 Wozu nutze ich Medien? (de-su-43) */
const MEDIEN = [
  { t: 'ein Hörspiel hören', k: 0 }, { t: 'einen Zeichentrickfilm schauen', k: 0 }, { t: 'ein Spiel auf dem Tablet spielen', k: 0 }, { t: 'Musik hören', k: 0 },
  { t: 'den Wetterbericht ansehen', k: 1 }, { t: 'nachsehen, wann der Zirkus kommt', k: 1 }, { t: 'im Busfahrplan nachsehen', k: 1 }, { t: 'die Öffnungszeiten vom Freibad suchen', k: 1 },
  { t: 'mit Oma telefonieren', k: 2 }, { t: 'eine Sprachnachricht schicken', k: 2 }, { t: 'einen Brief an die Brieffreundin schreiben', k: 2 },
  { t: 'mit einer App Englischwörter üben', k: 3 }, { t: 'mit einer App lesen üben', k: 3 }, { t: 'am Computer Rechenaufgaben üben', k: 3 },
];
const MCOLS = ['Unterhaltung', 'Information', 'Kontakt', 'Lernen'];
const diary = { kind: 'custom', q: 'Mein Medientagebuch: Schreibe drei Tage lang auf, was du nutzt und wie lange.', make: () => ({
  html: tableHtml(W, ['Tag', 'Was habe ich genutzt?', 'Wie lange?'], [['1. Tag', '', '______ Minuten'], ['2. Tag', '', '______ Minuten'], ['3. Tag', '', '______ Minuten']], 40), h: 4 * 40 + 6,
  own: 'Das Tagebuch hat keine falsche Antwort. Gut ist, wenn jede Nutzung mit dem Medium und den Minuten eingetragen ist (z. B. «Hörspiel, 30 Minuten»).' }) };
TYPES.medien = {
  title: 'Wozu nutze ich Medien?',
  lpKey: 'de-su-43',
  levels: {
    1: [{ kind: 'sort', q: 'Wozu nutzt man das? Kreuze an.', cols: MCOLS, pool: MEDIEN, n: 8, cover: true, colW: 104 }],
    2: [{ kind: 'sort', q: 'Wozu nutzt man das? Kreuze an.', cols: MCOLS, pool: MEDIEN, n: 6, cover: true, colW: 104 }, diary],
    3: [{ kind: 'sort', q: 'Wozu nutzt man das? Kreuze an.', cols: MCOLS, pool: MEDIEN, n: 4, cover: true, colW: 104 }, diary,
      { kind: 'write', q: 'Worauf würdest du verzichten? Schreibe mit «weil».', lines: 1, own: 'Es zählt eine Nutzung aus dem eigenen Tagebuch mit Grund, z. B. «Ich würde weniger am Tablet spielen, weil ich dann mehr Zeit zum Draußenspielen habe.»' }],
  },
  wissen: 'Medien nutzen wir zur Unterhaltung (Hörspiel, Film, Spiel, Musik), zur Information (Wetter, Fahrplan, Öffnungszeiten), für den Kontakt mit anderen (Telefon, Nachricht, Brief) und zum Lernen (Lern-App, Übungsprogramm). Manches dient zwei Zwecken (bei den Kindernachrichten erfährt man Neues und lernt dabei); auf dem Blatt stehen nur Beispiele mit einem Zweck. Ein Medientagebuch zeigt, wie viel Zeit wofür verwendet wird.',
  sogeht: 'Sammeln Sie mit der Klasse, welche Medien die Kinder kennen. Das Tagebuch füllen die Kinder zu Hause aus und bringen es nach drei Tagen mit.',
};

/* ================================================================ G3-901 Nachhaltig einkaufen (de-su-44) */
const PAARE = [
  { q: 'Saft kaufen: in welcher Flasche?', opts: ['in der Mehrwegflasche', 'in der Einwegflasche'], right: 'in der Mehrwegflasche' },
  { q: 'Äpfel im Herbst: woher?', opts: ['aus der Region', 'mit dem Schiff aus Neuseeland'], right: 'aus der Region' },
  { q: 'Einkaufen: worin trägst du die Sachen?', opts: ['im Stoffbeutel', 'in einer neuen Plastiktüte'], right: 'im Stoffbeutel' },
  { q: 'Gurken: wie verpackt?', opts: ['lose ohne Folie', 'einzeln in Folie'], right: 'lose ohne Folie' },
  { q: 'Joghurt für die Familie: in welchen Bechern?', opts: ['ein großer Becher', 'viele kleine Becher'], right: 'ein großer Becher' },
];
const SIEGEL = [{ l: 'Blauer Engel', r: 'schont die Umwelt, z. B. Recyclingpapier' }, { l: 'Bio-Siegel', r: 'Lebensmittel aus ökologischem Anbau' }, { l: 'Fairtrade', r: 'Bauern bekommen einen fairen Preis' }];
TYPES.einkaufen = {
  title: 'Nachhaltig einkaufen',
  lpKey: 'de-su-44',
  levels: {
    1: [{ kind: 'ask', q: 'Was ist besser für die Umwelt? Kreuze an.', items: PAARE, n: 4 }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: [
      ['Mehrwegflaschen werden gespült und wieder befüllt.', true], ['Eine neue Plastiktüte ist besser als ein Stoffbeutel.', false], ['Obst aus der Region hat einen kurzen Weg.', true], ['Was verpackt ist, ist immer gesünder.', false]], n: 2 }],
    2: [{ kind: 'ask', q: 'Was ist besser für die Umwelt? Kreuze an.', items: PAARE, n: 4 }, { kind: 'match', q: 'Was bedeutet das Siegel? Verbinde.', pairs: SIEGEL, n: 3, lw: 200, rw: 410 }],
    3: [{ kind: 'ask', q: 'Was ist besser für die Umwelt? Kreuze an.', items: PAARE, n: 3 }, { kind: 'match', q: 'Was bedeutet das Siegel? Verbinde.', pairs: SIEGEL, n: 3, lw: 200, rw: 410 },
      { kind: 'write', q: 'Schreibe eine Einkaufsliste für ein Klassenpicknick.', lines: 2, own: 'Eine Liste, die an die Umwelt denkt: Obst und Gemüse aus der Region und der Jahreszeit, wenig Verpackung, Getränke in Mehrwegflaschen, Brot vom Bäcker, Brotdosen statt Folie.' }],
  },
  wissen: 'Nachhaltig einkaufen heißt: wenig Verpackung, Mehrweg statt Einweg, Obst und Gemüse aus der Region und der Jahreszeit, eigene Taschen. Siegel helfen beim Einkaufen: Blauer Engel (umweltfreundliche Produkte wie Recyclingpapier), Bio-Siegel (ökologischer Landbau), Fairtrade (faire Preise für Bauern in anderen Ländern).',
  sogeht: 'Bringen Sie Verpackungen mit Siegeln mit. Die Kinder suchen die Siegel und vergleichen Mehrweg- und Einwegflaschen (Pfandzeichen).',
};

/* ================================================================ G3-902 Schön wie in der Werbung? (de-su-45) */
const FEAT = [
  { f: 'Haut', real: 'Sommersprossen und kleine Pickel', ad: 'ganz glatt, ohne einen Fleck' }, { f: 'Beine', real: 'normal lang', ad: 'länger gezogen' },
  { f: 'Zähne', real: 'etwas gelblich', ad: 'strahlend weiß' }, { f: 'Haare', real: 'etwas zerzaust', ad: 'glänzend, kein Haar steht ab' },
  { f: 'Augen', real: 'braun' }, { f: 'Pullover', real: 'rot mit Streifen' }, { f: 'Hintergrund', real: 'ein Park mit Bäumen' },
];
const WERB_SORT = [
  { t: 'Werbefotos werden oft am Computer verändert.', k: 0 }, { t: 'Echte Haut hat Poren und kleine Flecken.', k: 0 }, { t: 'Menschen sehen ganz verschieden aus.', k: 0 },
  { t: 'Mit dieser Creme hast du nie wieder Pickel.', k: 1 }, { t: 'Mit diesen Schuhen hast du sofort viele Freunde.', k: 1 }, { t: 'Nur mit diesem Shampoo glänzen deine Haare.', k: 1 },
];
const WERB_TF = [['Auf Werbefotos wird oft etwas verändert.', true], ['Alle Menschen sehen aus wie auf Werbefotos.', false], ['Ein Werbefoto zeigt immer, wie jemand wirklich aussieht.', false], ['Werbung will, dass wir etwas kaufen.', true]];
function fotoPair(rng) {
  const ch = rng.shuffle(FEAT.filter((x) => x.ad)).slice(0, rng.int(2, 3)), same = rng.shuffle(FEAT.filter((x) => !x.ad)).slice(0, 5 - ch.length);
  return { rows: rng.shuffle(ch.concat(same)), ch };
}
TYPES.werbung = {
  title: 'Schön wie in der Werbung? Werbefotos hinterfragen',
  lpKey: 'de-su-45',
  levels(lv, rng) {
    const P = fotoPair(rng);
    const tab = { kind: 'custom', q: 'Von Lisa gibt es ein echtes Foto und ein Werbefoto. Lies, was du auf den Fotos siehst.', make: () => ({ html: tableHtml(W, ['', 'echtes Foto', 'Werbefoto'], P.rows.map((x) => [x.f, x.real, P.ch.includes(x) ? x.ad : x.real]), 31), h: 6 * 31 + 6, meta: P.rows.map((x) => x.f) }) };
    const multi = { kind: 'multi', q: 'Was wurde am Werbefoto verändert? Kreuze alles an.', pool: P.rows.map((x) => ({ de: x.f, right: P.ch.includes(x) })), nr: P.ch.length, nw: 5 - P.ch.length, cols: 3 };
    if (lv === 1) return [tab, multi, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: WERB_TF, n: 2 },
      { kind: 'write', q: 'Was magst du an dir? Schreibe.', frame: 'Das mag ich an mir:', lines: 1, own: 'Jede freundliche Aussage über sich selbst zählt (Aussehen, Können, Eigenschaften). Die Antwort wird nicht vorgelesen, wenn das Kind es nicht möchte.' }];
    if (lv === 2) return [tab, multi, { kind: 'sort', q: 'Stimmt das, oder will die Werbung etwas verkaufen? Kreuze an.', cols: ['stimmt', 'Werbung'], pool: WERB_SORT, n: 3, colW: 110 }];
    return [tab, multi, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: WERB_TF, n: 2 },
      { kind: 'write', q: 'Die Werbung sagt: «Mit dieser Creme hast du nie wieder Pickel.» Schreibe eine Antwort.', lines: 2, own: 'Es zählt eine Antwort, die die Werbung hinterfragt, z. B. «Das stimmt nicht, Pickel bekommt jeder einmal. Ihr wollt nur, dass ich die Creme kaufe.»' }];
  },
  wissen: 'Werbefotos werden fast immer bearbeitet: Haut wird geglättet, Beine werden verlängert, Zähne weißer gemacht. Werbung will, dass wir etwas kaufen, und verspricht dafür oft mehr, als ein Produkt kann. Echte Menschen sehen verschieden aus, und das ist gut so.',
  sogeht: 'Zeigen Sie, wenn möglich, mit einer Bildbearbeitungs-App, wie leicht sich ein Foto verändern lässt (ein Foto von Ihnen oder einem Gegenstand, nie von einem Kind). Sprechen Sie behutsam: Kein Kind wird mit seinem Aussehen vorgeführt.',
};

/* ================================================================ G3-903 Das Wetter in vier deutschen Städten (de-su-46) */
const CITIES = ['Hamburg', 'Berlin', 'Köln', 'München'];
function cityDay(rng, n) {
  // on about half of the pages the warmest city is also the sunniest; otherwise a cooler city had more sun (no fixed pattern)
  const sameSun = rng.next() < 0.5;
  for (;;) {
    const cs = n === 4 ? CITIES.slice() : rng.shuffle(CITIES.slice()).slice(0, n);
    const base = rng.int(13, 20), t = cs.map(() => base + rng.int(-4, 4)), mm = cs.map(() => rng.int(0, 12));
    const sun = cs.map((c, i) => Math.max(1, Math.min(13, 7 + t[i] - base + rng.int(-1, 1) - (mm[i] >= 6 ? 3 : 0))));
    const uniq = (a, f) => a.filter((x) => x === f(...a)).length === 1;
    if (!uniq(t, Math.max) || !uniq(mm, Math.max) || !uniq(sun, Math.max) || !uniq(t, Math.min)) continue;
    if (n > 2 && t.indexOf(Math.max(...t)) === mm.indexOf(Math.max(...mm))) continue;
    if (n > 2 && (t.indexOf(Math.max(...t)) === sun.indexOf(Math.max(...sun))) !== sameSun) continue;
    return { cs, t, mm, sun };
  }
}
TYPES.staedtewetter = {
  title: 'Das Wetter in vier deutschen Städten',
  lpKey: 'de-su-46',
  levels(lv, rng) {
    const d = cityDay(rng, lv === 1 ? 2 : 4);
    const arg = (a, f) => d.cs[a.indexOf(f(...a))];
    if (lv === 1) {
      const [a, b] = d.cs, warm = arg(d.t, Math.max), cold = arg(d.t, Math.min);
      return [
        { kind: 'custom', q: 'So war das Wetter am 14. Mai. Lies die Tabelle.', make: () => ({ html: tableHtml(W, ['Stadt', 'Höchsttemperatur', 'Regen'], d.cs.map((c, i) => [c, d.t[i] + ' °C', d.mm[i] + ' mm']), 38), h: 3 * 38 + 4, meta: [d.cs.join('-') + ':' + d.t.join('-')] }) },
        { kind: 'ask', q: 'Kreuze an.', items: [{ q: 'In welcher Stadt war es wärmer?', opts: [a, b], right: warm }, { q: 'In welcher Stadt hat es mehr geregnet?', opts: [a, b], right: arg(d.mm, Math.max) }], keepOrder: true },
        { kind: 'fill', q: 'Rechne. Schreibe die Zahl.', items: [{ t: `Wie viel wärmer war es in ${warm} als in ${cold}?`, a: String(Math.max(...d.t) - Math.min(...d.t)), unit: '°C' }, { t: 'Wie viel Regen fiel in beiden Städten zusammen?', a: String(d.mm[0] + d.mm[1]), unit: 'mm' }], keepOrder: true },
      ];
    }
    const tab = { kind: 'custom', q: 'So war das Wetter am 14. Mai. Lies die Tabelle.', make: () => ({ html: tableHtml(W, ['Stadt', 'Höchsttemperatur', 'Regen', 'Sonnenschein'], d.cs.map((c, i) => [c, d.t[i] + ' °C', d.mm[i] + ' mm', d.sun[i] + (d.sun[i] === 1 ? ' Stunde' : ' Stunden')]), 36), h: 5 * 36 + 6, meta: [d.t.join('-') + ':' + d.mm.join('-') + ':' + d.sun.join('-')] }) };
    const asks = [{ q: 'Wo war es am wärmsten?', opts: d.cs, right: arg(d.t, Math.max) }, { q: 'Wo hat es am meisten geregnet?', opts: d.cs, right: arg(d.mm, Math.max) }, { q: 'Wo schien die Sonne am längsten?', opts: d.cs, right: arg(d.sun, Math.max) }];
    if (lv === 2) return [tab, { kind: 'ask', q: 'Kreuze an.', items: asks, keepOrder: true }];
    return [tab, { kind: 'ask', q: 'Kreuze an.', items: asks, n: 1 },
      { kind: 'custom', q: 'So warm ist es im Januar im Durchschnitt von Tag und Nacht (Monatsmittel). Lies.', make: () => ({ html: tableHtml(W, ['Ort', 'Monatsmittel im Januar'], [['Sylt, an der Nordsee', '3 °C'], ['München, weit vom Meer', '0 °C']], 36), h: 3 * 36 + 4 }) },
      { kind: 'write', q: 'Warum ist es im Winter an der Küste milder? Schreibe.', lines: 2, own: 'Es zählt der Gedanke: Das Meer speichert die Wärme vom Sommer lange und gibt sie im Winter an die Luft ab. München liegt weit vom Meer und höher.' }];
  },
  wissen: 'Der Deutsche Wetterdienst misst in ganz Deutschland Temperatur (°C), Niederschlag (mm: 1 mm sind 1 Liter Wasser auf 1 m²) und Sonnenscheindauer (Stunden). Die Werte vom 14. Mai sind ein Beispiel; die Temperatur ist dort die höchste des Tages. An der Küste ist es im Winter milder und im Sommer kühler, weil das Meer Wärme speichert; die Januarwerte von Sylt und München sind Monatsmittel (Durchschnitt von Tag und Nacht) von 1991 bis 2020.',
  sogeht: 'Zeigen Sie die vier Städte auf der Deutschlandkarte. Die Kinder vergleichen die Zahlen Spalte für Spalte.',
};

/* ================================================================ G3-904 Die Wettervorhersage (de-su-47) */
const TAGE3 = ['Montag', 'Dienstag', 'Mittwoch'];
function forecast(rng) {
  const kinds = rng.shuffle([{ w: 'sonnig, trocken', wind: 'schwacher Wind', k: 'sun' }, { w: 'Gewitter am Nachmittag', wind: 'böiger Wind', k: 'storm' }, { w: 'Regen', wind: 'starker Wind', k: 'rain' }]);
  return kinds.map((x, i) => ({ ...x, day: TAGE3[i], t: rng.int(14, 24) }));
}
const NEED = [{ l: 'Ein Landwirt will Heu machen.', r: 'ob es trocken bleibt' }, { l: 'Eine Seglerin will auf den See.', r: 'wie stark der Wind weht' }, { l: 'Eine Wandergruppe will auf einen Berg.', r: 'ob ein Gewitter kommt' }];
TYPES.vorhersage = {
  title: 'Die Wettervorhersage lesen und nutzen',
  lpKey: 'de-su-47',
  levels(lv, rng) {
    const f = forecast(rng);
    if (lv === 1) {
      const d = rng.pick(f);
      return [{ kind: 'custom', q: 'Lies die Vorhersage für morgen.', make: () => ({ html: tableHtml(W, ['Morgen in Lindenau', ''], [['Wetter', d.w], ['höchste Temperatur', d.t + ' °C'], ['Wind', d.wind]], 46), h: 4 * 46 + 6, meta: [d.k] }) },
        { kind: 'ask', q: 'Kreuze an.', items: [
          { q: 'Bleibt es morgen den ganzen Tag trocken?', opts: ['ja', 'nein'], right: d.k === 'sun' ? 'ja' : 'nein', optW: 90 },
          { q: 'Wie warm wird es morgen höchstens?', opts: [d.t, d.t - 4, d.t + 3].map((x) => x + ' °C'), right: d.t + ' °C', optW: 100 },
          { q: 'Wie weht der Wind morgen?', opts: ['schwacher Wind', 'böiger Wind', 'starker Wind'], right: d.wind },
        ], keepOrder: true }];
    }
    const tab = { kind: 'custom', q: 'Lies die Vorhersage für Lindenau.', make: () => ({ html: tableHtml(W, ['Tag', 'Wetter', 'Temperatur', 'Wind'], f.map((x) => [x.day, x.w, x.t + ' °C', x.wind]), 38), h: 4 * 38 + 6, meta: [f.map((x) => x.k).join('-')] }) };
    const match = { kind: 'match', q: 'Wer braucht welche Auskunft? Verbinde.', pairs: NEED, n: 3, lw: 330, rw: 260 };
    if (lv === 2) return [tab, match, { kind: 'ask', q: 'Kreuze an.', items: [
      { q: 'An welchem Tag kann der Landwirt Heu machen?', opts: TAGE3, right: f.find((x) => x.k === 'sun').day },
      { q: 'An welchem Tag droht der Wandergruppe ein Gewitter?', opts: TAGE3, right: f.find((x) => x.k === 'storm').day }], keepOrder: true }];
    return [tab, match,
      { kind: 'write', q: 'Sieh mit deiner Lehrerin oder deinem Lehrer nach: Wie wird das Wetter morgen in deinem Ort?', lines: 1, own: 'Die eigene Vorhersage mit Wetter, Temperatur und Wind aus einer Wetter-App oder der Zeitung, z. B. «Morgen: wolkig, 12 °C, schwacher Wind.»' },
      { kind: 'write', q: 'Hat die Vorhersage gestimmt? Schreibe es übermorgen auf.', lines: 1, own: 'Ein Vergleich zwischen Vorhersage und echtem Wetter, z. B. «Es hat doch geregnet, die Vorhersage hat nicht ganz gestimmt.»' }];
  },
  wissen: 'Eine Wettervorhersage sagt für die nächsten Tage Wetter, Temperatur und Wind voraus. Sie stimmt für morgen meist gut, für spätere Tage weniger genau. Landwirte brauchen trockene Tage für die Heuernte, Segler achten auf Wind und Sturm, Wanderer in den Bergen auf Gewitter.',
  sogeht: 'Schauen Sie mit der Klasse in eine Wetter-App oder die Wetterseite der Zeitung. Lindenau ist ein ausgedachter Ort.',
};

/* ================================================================ G3-927 Welches Wetter bringt jede Jahreszeit? (de-su-48) */
const MON = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
const CLIM = { Hamburg: [2, 2, 5, 9, 13, 16, 18, 18, 15, 10, 6, 3], München: [0, 1, 5, 9, 13, 17, 19, 18, 14, 10, 5, 1] };
const WETTER_W = [
  { t: 'Schnee und Frost', k: 3 }, { t: 'Glatteis auf dem Schulweg', k: 3 }, { t: 'Aprilwetter: Sonne, Regen, Hagel', k: 0 }, { t: 'die ersten warmen Sonnentage', k: 0 },
  { t: 'Hitze und Gewitter', k: 1 }, { t: 'lange, warme Abende', k: 1 }, { t: 'Nebel und buntes Laub', k: 2 }, { t: 'Stürme, die die Blätter wegwehen', k: 2 },
];
const JZ = ['Frühling', 'Sommer', 'Herbst', 'Winter'];
const monthTable = (rowsSpec, idx) => tableHtml(W, ['', ...idx.map((i) => MON[i])], rowsSpec.map(([name, v]) => [name, ...idx.map((i) => v[i] + ' °C')]), 34).replace(/font-size:16px/, 'font-size:14px');
TYPES.jahreszeiten = {
  title: 'Welches Wetter bringt jede Jahreszeit?',
  lpKey: 'de-su-48',
  levels(lv, rng) {
    const city = rng.pick(Object.keys(CLIM)), v = CLIM[city];
    const idx = lv === 1 ? [0, 2, 4, 6, 8, 10] : [...Array(12).keys()];
    const tab = { kind: 'custom', q: lv === 3 ? 'So warm ist es in Hamburg und München im Durchschnitt (Monatsmittel). Lies die Tabelle.' : `So warm ist es in ${city} im Durchschnitt (Monatsmittel). Lies die Tabelle.`, make: () => ({ html: monthTable(lv === 3 ? [['Hamburg', CLIM.Hamburg], ['München', CLIM.München]] : [[city, v]], idx), h: (lv === 3 ? 3 : 2) * 34 + 4, meta: [city] }) };
    const chart = { kind: 'custom', q: `Male für ${city} die Säulen bis zur richtigen Höhe.`, make: (r, l, ART) => ({ html: ART.barChart({ labels: idx.map((i) => MON[i]), max: 20, step: 2, w: W, h: 210, axisLabel: '°C' }), h: 210,
      key: `Die Säulen für ${city} reichen bis: ` + idx.map((i) => `${MON[i]} ${v[i]} °C`).join(', ') + ' (ungerade Werte zwischen zwei Linien).' }) };
    const sort = { kind: 'sort', q: 'Zu welcher Jahreszeit passt das Wetter? Kreuze an.', cols: JZ, pool: WETTER_W, n: 4, cover: true, colW: 96 };
    if (lv < 3) return [tab, chart, sort];
    // L3 reads both rows: a month in which one city is clearly warmer, and München's warmest or coldest month (Hamburg has two equal months at each end)
    const warmer = rng.pick(['Hamburg', 'München']);
    const month = rng.pick(warmer === 'Hamburg' ? ['Januar', 'Februar', 'September', 'Dezember'] : ['Juni', 'Juli']);
    const hot = rng.next() < 0.5;
    return [tab, chart, { kind: 'ask', q: 'Kreuze an.', items: [
      { q: `Welche Stadt ist im ${month} wärmer?`, opts: ['Hamburg', 'München'], right: warmer, optW: 140 },
      hot ? { q: 'In welchem Monat ist es in München am wärmsten?', opts: ['im Juni', 'im Juli', 'im August'], right: 'im Juli', optW: 140 }
        : { q: 'In welchem Monat ist es in München am kältesten?', opts: ['im Dezember', 'im Januar', 'im Februar'], right: 'im Januar', optW: 140 }], keepOrder: true }];
  },
  wissen: 'Monatsmittel 1991 bis 2020 (Durchschnitt von Tag und Nacht, Deutscher Wetterdienst, gerundet); sie liegen unter den Höchstwerten des Tages. Am kältesten ist es im Januar, am wärmsten im Juli. Hamburg liegt nahe an der Nordsee: Der Winter ist dort milder als in München, das weit vom Meer und höher liegt. Frühling: wechselhaft (Aprilwetter); Sommer: warm, Gewitter; Herbst: Nebel, Stürme; Winter: Frost, Schnee, Glatteis.',
  sogeht: 'Die Kinder malen jede Säule mit Bleistift vor und dann aus. Ein Wert wie 13 °C liegt zwischen den Linien 12 und 14.',
};

/* ================================================================ G3-928 Wolf und Hund (de-su-49) */
const WH = [
  { t: 'lebt wild im Wald', k: 0 }, { t: 'jagt Rehe und Wildschweine', k: 0 }, { t: 'geht Menschen meist aus dem Weg', k: 0 }, { t: 'lebt im Rudel mit Eltern und Geschwistern', k: 0 },
  { t: 'bekommt sein Futter im Napf', k: 1 }, { t: 'geht an der Leine spazieren', k: 1 }, { t: 'wurde vom Menschen gezüchtet', k: 1 }, { t: 'lebt bei einer Familie im Haus', k: 1 },
  { t: 'zeigt mit Ohren und Schwanz, wie es ihm geht', k: 2 }, { t: 'hat eine sehr feine Nase', k: 2 }, { t: 'zeigt die Zähne, um zu drohen', k: 2 },
];
const HUNDREGEL = [
  { q: 'Ein fremder Hund kommt auf dich zu. Was tust du?', opts: ['ruhig stehen bleiben', 'schnell wegrennen', 'ihn fest anstarren'], right: 'ruhig stehen bleiben' },
  { q: 'Du möchtest einen fremden Hund streicheln. Was tust du zuerst?', opts: ['den Halter fragen', 'einfach hinlaufen', 'ihn von hinten anfassen'], right: 'den Halter fragen' },
];
TYPES.wolfhund = {
  title: 'Wolf und Hund',
  lpKey: 'de-su-49',
  levels: {
    1: [{ kind: 'sort', q: 'Wolf oder Hund? Kreuze an.', cols: ['Wolf', 'Hund'], pool: WH.filter((x) => x.k < 2), n: 4, colW: 110 },
      { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: [['Der Hund stammt vom Wolf ab.', true], ['In Deutschland leben heute wieder Wölfe.', true], ['Ein Wolf ist ein Haustier.', false], ['Wölfe jagen vor allem Menschen.', false]], n: 3 }],
    2: [{ kind: 'sort', q: 'Wolf, Hund oder beide? Kreuze an.', cols: ['Wolf', 'Hund', 'beide'], pool: WH, n: 6, cover: true, colW: 90 }, { kind: 'ask', q: 'Regeln für Hunde: Kreuze an.', items: HUNDREGEL, n: 1 }],
    3: [{ kind: 'sort', q: 'Wolf, Hund oder beide? Kreuze an.', cols: ['Wolf', 'Hund', 'beide'], pool: WH, n: 4, cover: true, colW: 90 }, { kind: 'ask', q: 'Regeln für Hunde: Kreuze an.', items: HUNDREGEL, n: 1 },
      { kind: 'write', q: 'Warum folgt ein Hund seinen Menschen? Schreibe.', lines: 1, own: 'Es zählt der Gedanke: Für den Hund ist seine Familie wie sein Rudel; die Menschen geben ihm Futter, Schutz und Regeln.' }],
  },
  wissen: 'Der Hund stammt vom Wolf ab; der Mensch hat ihn über viele tausend Jahre gezüchtet. Wölfe leben in Rudeln (Eltern mit ihren Jungen), jagen Rehe, Hirsche und Wildschweine und sind seit dem Jahr 2000 wieder in Deutschland heimisch. Beide zeigen mit Ohren, Schwanz und Zähnen, wie es ihnen geht. Bei fremden Hunden: ruhig bleiben, nicht anstarren, nicht wegrennen, vor dem Streicheln den Halter fragen.',
  sogeht: 'Zeigen Sie Fotos von Wolf und Schäferhund nebeneinander. Die Kinder beschreiben Unterschiede, bevor sie ankreuzen.',
  safe: 'Wer im Wald einem Wolf begegnet, bleibt stehen, macht sich groß, spricht laut und geht langsam rückwärts weg. Wölfe nie füttern.',
};

/* ================================================================ G3-929 Wasser- und Sumpfpflanzen (de-su-50) */
const ZONE = [{ t: 'Schilf', k: 0 }, { t: 'Rohrkolben', k: 0 }, { t: 'Seerose', k: 1 }, { t: 'Teichrose', k: 1 }, { t: 'Wasserlinse', k: 2 }, { t: 'Froschbiss', k: 2 }];
const ZCOLS = ['am Ufer im Röhricht', 'mit Schwimm­blättern', 'frei schwimmend'];
const OBEN = [{ l: 'Seerose', r: 'In Blatt und Stiel ist Luft, darum schwimmen die Blätter.' }, { l: 'Schilf', r: 'Hohle, feste Halme halten es im Wind aufrecht.' }, { l: 'Wasserlinse', r: 'Winzige Blättchen voller Luft treiben oben auf dem Teich.' }];
const PFL_TF = [['Die Seerose wurzelt im Schlamm am Grund.', true], ['Wasserlinsen haben lange Wurzeln im Boden.', false], ['Schilf wächst mitten im tiefen Wasser.', false], ['Im Röhricht verstecken sich viele Vögel.', true]];
TYPES.wasserpflanzen = {
  title: 'Wasser- und Sumpfpflanzen im Teich',
  lpKey: 'de-su-50',
  levels: {
    1: [{ kind: 'sort', q: 'Wo wächst die Pflanze im Teich? Kreuze an.', cols: ZCOLS, pool: ZONE, n: 3, cover: true, colW: 130 }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: PFL_TF, n: 3 }],
    2: [{ kind: 'sort', q: 'Wo wächst die Pflanze im Teich? Kreuze an.', cols: ZCOLS, pool: ZONE, n: 5, cover: true, colW: 130 }, { kind: 'match', q: 'Wie bleibt die Pflanze oben? Verbinde.', pairs: OBEN, n: 3, lw: 180, rw: 420 }],
    3: [{ kind: 'sort', q: 'Wo wächst die Pflanze im Teich? Kreuze an.', cols: ZCOLS, pool: ZONE, n: 4, cover: true, colW: 130 }, { kind: 'match', q: 'Wie bleibt die Pflanze oben? Verbinde.', pairs: OBEN, n: 3, lw: 180, rw: 420 },
      { kind: 'write', q: 'Warum geht das Seerosenblatt nicht unter? Schreibe.', lines: 1, own: 'Es zählt: Im Blatt und im Stiel sind viele Luftkammern; die Oberseite ist wachsig, Wasser perlt ab.' }],
  },
  wissen: 'Ein Teich hat Zonen: am Ufer das Röhricht (Schilf, Rohrkolben) mit festen, hohlen Halmen; weiter draußen Pflanzen mit Schwimmblättern (Seerose, Teichrose), die im Schlamm wurzeln; frei auf dem Wasser schwimmen Wasserlinsen und Froschbiss. Luftkammern in Blättern und Stielen halten die Pflanzen oben.',
  sogeht: 'Zeigen Sie ein Bild vom Querschnitt eines Teiches. Wenn möglich, bringen Sie Wasserlinsen in einem Glas mit.',
  safe: 'Am Teich nur mit Erwachsenen und nie allein ans Ufer; Hände nach dem Kontakt mit Teichwasser waschen.',
};

/* ================================================================ G3-412 Fische, Frösche, Libellen (de-su-51) */
const ATEM = [
  { t: 'Forelle', k: 0 }, { t: 'Karpfen', k: 0 }, { t: 'Hecht', k: 0 }, { t: 'Stockente', k: 1 }, { t: 'Höckerschwan', k: 1 }, { t: 'Ringelnatter', k: 1 }, { t: 'Biber', k: 1 },
  { t: 'Grasfrosch', k: 2 }, { t: 'Erdkröte', k: 2 }, { t: 'Bergmolch', k: 2 },
];
const EIER = [{ t: 'Forelle', k: 0 }, { t: 'Grasfrosch', k: 0 }, { t: 'Erdkröte', k: 0 }, { t: 'Libelle', k: 0 }, { t: 'Stockente', k: 1 }, { t: 'Höckerschwan', k: 1 }, { t: 'Ringelnatter', k: 1 }];
const LIB = ['Das Weibchen legt seine Eier ins Wasser.', 'Aus dem Ei schlüpft eine Larve, die im Wasser lebt und jagt.', 'Die Larve klettert an einem Halm aus dem Wasser.', 'Die Haut platzt auf, die Libelle schlüpft und trocknet ihre Flügel.'];
const ACOLS = ['Kiemen', 'Lunge', 'erst Kiemen, dann Lunge'];
TYPES.wassertiere = {
  title: 'Fische, Frösche, Libellen: atmen und Junge bekommen',
  lpKey: 'de-su-51',
  levels: {
    1: [{ kind: 'sort', q: 'Wie atmet das Tier? Kreuze an.', cols: ACOLS, pool: ATEM, n: 3, cover: true, colW: 120 }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: [
      ['Fische atmen mit Kiemen.', true], ['Kaulquappen atmen mit einer Lunge.', false], ['Enten müssen zum Atmen an die Luft.', true], ['Ein Frosch lebt immer nur im Wasser.', false]], n: 3 }],
    2: [{ kind: 'sort', q: 'Wie atmet das Tier? Kreuze an.', cols: ACOLS, pool: ATEM, n: 4, cover: true, colW: 120 }, { kind: 'sort', q: 'Wo legt das Tier seine Eier ab? Kreuze an.', cols: ['im Wasser', 'an Land'], pool: EIER, n: 4, colW: 120 }],
    3: [{ kind: 'sort', q: 'Wie atmet das Tier? Kreuze an.', cols: ACOLS, pool: ATEM, n: 3, cover: true, colW: 120 }, { kind: 'order', q: 'Das Leben der Libelle: Nummeriere.', steps: LIB },
      { kind: 'ask', q: 'Kreuze an.', items: [{ q: 'Wie nennt man es, wenn aus der Larve eine Libelle wird?', opts: ['Verwandlung', 'Winterschlaf', 'Häutung im Herbst'], right: 'Verwandlung' }] }],
  },
  wissen: 'Fische atmen ihr Leben lang mit Kiemen. Enten, Schwäne, Ringelnattern und Biber atmen mit Lungen und müssen an die Luft. Frösche und Kröten atmen als Larve (Kaulquappe) mit Kiemen und später mit Lungen; Molche atmen als Larve mit Kiemenbüscheln und später mit Lungen. Fische, Frösche, Kröten und Libellen legen ihre Eier ins Wasser; Enten und Schwäne bauen ein Nest an Land, die Ringelnatter legt ihre Eier in warme Pflanzenhaufen. Die Libellenlarve lebt bis zu mehreren Jahren im Wasser, dann verwandelt sie sich.',
  sogeht: 'Zeigen Sie Bilder der Tiere am und im Teich. Bei der Libelle können die Kinder im Frühsommer leere Larvenhüllen an Halmen suchen.',
};

module.exports = { TYPES };
