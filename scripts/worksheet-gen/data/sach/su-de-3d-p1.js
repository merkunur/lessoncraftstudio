/**
 * su-de-3d-p1.js — Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): the words and facts of the four German
 * twins (G3-863 … G3-866: Magnetkraft in cm, Wetterdaten in °C, Klimazonen in °C/mm, Wo Menschen in Deutschland wohnen)
 * and of NEEDS rows de-su-26 … de-su-31 (G3-867 … G3-869, G3-886 … G3-888). Engine: types/_shared/su-de-3d.js.
 * Facts: egg code (EU-Vermarktungsnorm 0 ökologisch, 1 Freiland, 2 Boden, 3 Käfig), Mindesthaltbarkeits- vs.
 * Verbrauchsdatum (LMIV), Thünen-Institut 2020 (78 kg Lebensmittelabfall je Kopf in Privathaushalten), DRK first aid for
 * children, climate normals of the Deutscher Wetterdienst / WMO (rounded mean daily highs and yearly precipitation).
 */
'use strict';

const day5 = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'];
const td = (s, st = '') => `<td style="border:1.5px solid #3A3530;padding:4px 8px;text-align:center;${st}">${s}</td>`;
const tableHtml = (W, head, rows, rowH = 36) => `<table data-dk-box style="border-collapse:collapse;width:${W}px;font-family:Nunito,sans-serif;font-weight:700;font-size:16px;color:#3A3530">` +
  `<tr style="height:${rowH}px;background:#FBF3E4">${head.map((h) => td(h, 'font-weight:800')).join('')}</tr>` + rows.map((r) => `<tr style="height:${rowH}px">${r.map((c) => td(c)).join('')}</tr>`).join('') + '</table>';

const TYPES = {};

/* ================================================================ G3-863 Magnetkraft auf Abstand (twin of G3-586) */
const MAG_ASK = [
  { q: 'Je weiter die Büroklammer vom Magneten weg ist, desto … zieht der Magnet sie an.', opts: ['schwächer', 'stärker', 'gleich stark'], right: 'schwächer' },
  { q: 'Was zieht ein Magnet an?', opts: ['einen Eisennagel', 'einen Radiergummi', 'einen Holzstift'], right: 'einen Eisennagel', optW: 200 },
  { q: 'Warum macht man jeden Versuch dreimal?', opts: ['Ein einzelner Wert kann ein Zufall sein.', 'Damit der Magnet stärker wird.', 'Damit es länger dauert.'], right: 'Ein einzelner Wert kann ein Zufall sein.' },
];
const MAG_TF = [
  ['Ein Magnet zieht auch Dinge an, die er nicht berührt.', true], ['Ein Magnet zieht alle Metalle an.', false], ['Die Magnetkraft wirkt durch ein Blatt Papier hindurch.', true],
  ['Ein großer Magnet ist immer stärker als ein kleiner.', false], ['Nahe am Magneten ist die Kraft am stärksten.', true], ['Ein Magnet zieht Holz an.', false],
];
function magnetTable(rng) {
  for (;;) {
    const small = [rng.int(2, 4), rng.int(2, 4), rng.int(2, 4)], big = [rng.int(5, 8), rng.int(5, 8), rng.int(5, 8)];
    // which magnet reaches further depends on the copy: a small magnet can be the stronger one
    if (new Set(small).size === 3 && new Set(big).size >= 2) { const strongIsBar = rng.int(0, 1) === 1; return { bar: strongIsBar ? big : small, horse: strongIsBar ? small : big, strong: strongIsBar ? 'der Stabmagnet' : 'der Hufeisenmagnet', mid: (a) => a.slice().sort((x, y) => x - y)[1] }; }
  }
}
function rulers(rng, n, ART, W) {
  const pos = rng.shuffle([2, 3, 4, 5, 6, 7, 8]).slice(0, n);
  const html = `<div style="display:flex;flex-direction:column;gap:6px">` + pos.map((p, i) => `<div class="l2-card" data-dk-box style="width:${W}px;height:100px;display:flex;align-items:center;gap:12px;padding:0 12px">` +
    ART.ruler({ n: 10, pos: p, w: W - 150, h: 92 }) + `<div data-c3-item="r${i + 1}" data-c3-key="${p}" style="display:flex;align-items:center;gap:6px"><div class="s1-numbox" data-dk-box data-s1-num="1" style="width:64px;height:38px"></div><span class="s1-word" data-dk-box>cm</span></div></div>`).join('') + '</div>';
  return { html, h: n * 100 + (n - 1) * 6, key: pos.map((p, i) => `${i + 1}. ${p} cm`).join('; ') + '.', meta: pos.map(String) };
}
function magnetData(t, W) {
  const head = ['', 'Versuch 1', 'Versuch 2', 'Versuch 3'];
  return { html: tableHtml(W, head, [['Stabmagnet', ...t.bar.map((v) => v + ' cm')], ['Hufeisenmagnet', ...t.horse.map((v) => v + ' cm')]], 38), h: 3 * 38 + 4 };
}
TYPES.magnet = {
  title: 'Magnetkraft wirkt auf Abstand',
  lpKey: 'G3-586',
  levels(lv, rng) {
    const W = 675;
    if (lv === 1) return [
      { kind: 'custom', q: 'Bei wie vielen Zentimetern hat sich die Büroklammer bewegt? Schreibe.', make: (r, l, ART) => rulers(r, 3, ART, W) },
      { kind: 'ask', q: 'Kreuze an.', items: MAG_ASK, n: 2 },
    ];
    const t = magnetTable(rng);
    const qs = [
      { q: 'Welcher Magnet hat die Büroklammer aus größerer Entfernung angezogen?', opts: ['der Stabmagnet', 'der Hufeisenmagnet', 'beide gleich'], right: t.strong },
    ];
    const fills = [{ t: 'Der mittlere Wert des Stabmagneten:', a: String(t.mid(t.bar)), unit: 'cm' }, { t: 'Der mittlere Wert des Hufeisenmagneten:', a: String(t.mid(t.horse)), unit: 'cm' }];
    const p1 = { kind: 'custom', q: 'Die Klasse hat zwei Magnete getestet. Lies die Tabelle.', make: () => ({ ...magnetData(t, W), meta: [t.bar.join('-'), t.horse.join('-')] }) };
    if (lv === 2) return [p1, { kind: 'fill', q: 'Ordne die drei Werte der Größe nach. Schreibe den mittleren Wert.', items: fills, keepOrder: true }, { kind: 'ask', q: 'Kreuze an.', items: qs },
      { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: MAG_TF, n: 3 }];
    return [p1, { kind: 'fill', q: 'Ordne die drei Werte der Größe nach. Schreibe den mittleren Wert.', items: fills, keepOrder: true },
      { kind: 'custom', q: 'Geht die Magnetkraft hindurch? Kreuze an, was du vermutest. Teste und kreuze das Ergebnis an.', make: () => {
        const mats = ['ein Blatt Papier', 'ein Stück Pappe', 'ein Becher mit Wasser', 'ein dickes Buch'];
        const box = '<span class="c3-opt" data-dk-box style="display:inline-flex;width:24px;height:24px;border:2px solid #3A3530;border-radius:4px"></span>';
        const cell = (s) => `<span style="display:inline-flex;align-items:center;gap:4px">${box}<span class="s1-word" data-dk-box>${s}</span></span>`;
        const rows = mats.map((m) => [m, cell('ja') + ' ' + cell('nein'), cell('ja') + ' ' + cell('nein')]);
        return { html: tableHtml(W, ['Was liegt dazwischen?', 'Ich vermute', 'Ergebnis'], rows, 40), h: 5 * 40 + 6, own: 'Die Vermutung hat keine falsche Antwort. Beim Ergebnis zählt, was die Kinder beobachtet haben: Durch Papier, Pappe und Wasser wirkt die Kraft meist hindurch; beim dicken Buch hängt es von der Stärke des Magneten ab.' };
      } },
    ];
  },
  wissen: 'Ein Magnet zieht Dinge aus Eisen an, auch auf Abstand. Je größer der Abstand, desto schwächer wird die Kraft. Ein stärkerer Magnet zieht aus größerer Entfernung an; die Größe allein sagt das nicht sicher. Die Kraft wirkt durch dünnes Papier, Pappe, Holz und Wasser hindurch. Bei drei Versuchen zählt der mittlere Wert.',
  sogeht: 'Ein Lineal liegt auf dem Tisch, der Magnet an der 0. Die Kinder schieben eine Büroklammer langsam heran und lesen ab, bei welchem Zentimeter sie sich zu bewegen beginnt. Jeder Versuch wird dreimal gemacht.',
  safe: 'Magnete von Handys, Tablets, Computern und Bankkarten fernhalten. Magnete nie in den Mund nehmen: Kleine Magnete können verschluckt werden.',
};

/* ================================================================ G3-864 Unsere Wetterdaten (twin of G3-589) */
const SEASONS = [{ name: 'im Frühling', lo: 8, hi: 19 }, { name: 'im Sommer', lo: 17, hi: 29 }, { name: 'im Herbst', lo: 6, hi: 17 }];
const SKY = ['sonnig', 'wolkig', 'bedeckt'];
function weatherWeek(rng) {
  for (;;) {
    const s = rng.pick(SEASONS);
    const t = day5.map(() => rng.int(s.lo, s.hi));
    if (t.some((x) => x % 10 === 5)) continue;
    const mx = Math.max(...t), mn = Math.min(...t);
    if (t.filter((x) => x === mx).length > 1 || t.filter((x) => x === mn).length > 1) continue;
    const rain = day5.map(() => rng.int(0, 2) === 0);
    const nr = rain.filter(Boolean).length; if (nr < 1 || nr > 3) continue;
    const sky = rain.map((r) => (r ? 'bedeckt' : rng.pick(SKY)));
    return { s, t, rain, sky, mx, mn };
  }
}
const weekTable = (w, W) => tableHtml(W, ['Tag', 'Höchsttemperatur', 'Regen', 'Himmel'], day5.map((d, i) => [d, w.t[i] + ' °C', w.rain[i] ? 'ja' : 'nein', w.sky[i]]), 36);
TYPES.wetterdaten = {
  title: 'Unsere Wetterdaten: Tabelle und Diagramm',
  lpKey: 'G3-589',
  levels(lv, rng) {
    const W = 675;
    if (lv === 3) return [
      { kind: 'custom', q: 'Miss fünf Tage lang mittags die Temperatur. Schreibe sie in die Tabelle.', make: () => ({ html: tableHtml(W, ['Tag', 'Temperatur', 'Regen', 'Himmel'], day5.map((d) => [d, '______ °C', 'ja · nein', '']), 40), h: 6 * 40 + 6,
        own: 'Die eigenen Messwerte haben keine falsche Antwort. Gut ist eine Messung zur selben Uhrzeit am selben Ort im Schatten, mit °C.' }) },
      { kind: 'custom', q: 'Male zu jedem Tag eine Säule bis zu deiner Temperatur.', make: (r, l, ART) => ({ html: ART.barChart({ labels: day5.map((d) => d.slice(0, 2)), max: 30, step: 2, labelEvery: 10, w: W, h: 220, axisLabel: '°C' }), h: 220,
        own: 'Jede Säule reicht bis zum eigenen Messwert; jede Linie sind 2 °C, ein ungerader Wert liegt zwischen zwei Linien.' }) },
      { kind: 'write', q: 'Was fällt dir an deinen Wetterdaten auf? Schreibe einen Satz.', lines: 1, own: 'Ein Satz über die eigenen Daten, z. B. der wärmste Tag, ein Regentag oder ob es wärmer oder kälter wurde.' },
    ];
    const w = weatherWeek(rng);
    const tab = { kind: 'custom', q: `So war das Wetter ${w.s.name} in Lindenau. Lies die Tabelle.`, make: () => ({ html: weekTable(w, W), h: 6 * 36 + 6, meta: [w.t.join('-')] }) };
    const asks = [
      { q: 'An welchem Tag war es am wärmsten?', opts: day5, right: day5[w.t.indexOf(w.mx)] },
      { q: 'An welchem Tag war es am kältesten?', opts: day5, right: day5[w.t.indexOf(w.mn)] },
    ];
    if (lv === 1) return [tab, { kind: 'ask', q: 'Kreuze an.', items: asks, keepOrder: true },
      { kind: 'fill', q: 'Schreibe die Zahl.', items: [{ t: 'An wie vielen Tagen hat es geregnet?', a: String(w.rain.filter(Boolean).length) }, { t: 'Wie viel wärmer war der wärmste Tag als der kälteste?', a: String(w.mx - w.mn), unit: '°C' }], keepOrder: true }];
    return [tab,
      { kind: 'custom', q: 'Male zu jedem Tag eine Säule bis zur Temperatur aus der Tabelle.', make: (r, l, ART) => ({ html: ART.barChart({ labels: day5.map((d) => d.slice(0, 2)), max: 30, step: 2, labelEvery: 10, w: W, h: 220, axisLabel: '°C' }), h: 220,
        key: 'Die Säulen reichen bis: ' + day5.map((d, i) => `${d} ${w.t[i]} °C`).join(', ') + ' (jede Linie sind 2 °C; ungerade Werte liegen zwischen zwei Linien)' }) },
      { kind: 'ask', q: 'Kreuze an.', items: [{ q: 'An wie vielen Tagen hat es geregnet?', opts: ['1', '2', '3', '4'], right: String(w.rain.filter(Boolean).length), optW: 70 }] },
    ];
  },
  wissen: 'Temperaturen misst man in Grad Celsius (°C), immer zur gleichen Zeit am gleichen Ort im Schatten. Im Säulendiagramm ist jede Linie 2 °C; ein ungerader Wert liegt zwischen zwei Linien. Ein Säulendiagramm zeigt auf einen Blick, wann es am wärmsten war.',
  sogeht: 'Hängen Sie ein Thermometer an einen schattigen Platz am Fenster. Die Kinder lesen es jeden Tag zur gleichen Zeit ab und tragen den Wert ein. Lindenau ist ein ausgedachter Ort.',
};

/* ================================================================ G3-865 Klimazonen der Erde (twin of G3-591) */
const short = (p) => p.n.replace(/ \(.*\)$/, '');
const KLIMA_COLS = ['heiß und nass', 'heiß und trocken', 'kalt', 'gemäßigt'];
const PLACES = [
  { n: 'Manaus (Brasilien)', jan: 31, jul: 31, mm: 2300, k: 0 }, { n: 'Singapur', jan: 30, jul: 31, mm: 2300, k: 0 },
  { n: 'Tamanrasset (Sahara)', jan: 20, jul: 35, mm: 50, k: 1 }, { n: 'Kairo (Ägypten)', jan: 19, jul: 35, mm: 25, k: 1 },
  { n: 'Utqiaġvik (Nordalaska)', jan: -22, jul: 8, mm: 120, k: 2 }, { n: 'Longyearbyen (Spitzbergen)', jan: -12, jul: 9, mm: 190, k: 2 },
  { n: 'Hamburg', jan: 4, jul: 23, mm: 770, k: 3 }, { n: 'München', jan: 3, jul: 24, mm: 950, k: 3 },
];
const placeText = (p) => `${short(p)}: Jan. ${String(p.jan).replace('-', '−')} °C, Juli ${p.jul} °C, ${p.mm} mm Niederschlag${p.k === 2 ? ' (Regen und Schnee)' : ''}`;
function pickPlaces(rng, n) {
  const by = [0, 1, 2, 3].map((k) => rng.pick(PLACES.filter((p) => p.k === k)));
  return rng.shuffle(by).slice(0, n);
}
const KLIMA_TF = [
  ['Wo es heiß und trocken ist, wachsen nur wenige Pflanzen.', true], ['Im Regenwald regnet es fast nie.', false], ['In Deutschland ist es im Juli wärmer als im Januar.', true],
  ['In den Polargebieten wachsen hohe Bäume.', false], ['Im Regenwald ist es das ganze Jahr warm.', true], ['In einer Wüste fällt viel Regen.', false],
];
TYPES.klima = {
  title: 'Klimazonen der Erde: heiß, kalt, nass, trocken',
  lpKey: 'G3-591',
  levels(lv, rng) {
    const n = lv === 1 ? 3 : 4, ps = pickPlaces(rng, n);
    const sort = { kind: 'sort', q: 'Lies die Werte (°C: mittlere Tageshöchsttemperatur). Wie ist das Klima dort? Kreuze an.', cols: KLIMA_COLS, pool: ps.map((p) => ({ t: placeText(p), k: p.k })), n, cover: true, colW: 92 };
    const cold = ps.reduce((a, p) => (p.jan < a.jan ? p : a)), wet = ps.reduce((a, p) => (p.mm > a.mm ? p : a));
    const asks = [{ q: 'Wo ist es im Januar am kältesten?', opts: ps.map(short), right: short(cold), optW: 150 }, { q: 'Wo fällt im Jahr der meiste Niederschlag?', opts: ps.map(short), right: short(wet), optW: 150 }];
    if (lv === 1) return [sort, { kind: 'ask', q: 'Kreuze an.', items: [asks[rng.int(0, 1)]] }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: KLIMA_TF, n: 2 }];
    if (lv === 2) return [sort, { kind: 'ask', q: 'Kreuze an.', items: asks, keepOrder: true }];
    return [sort, { kind: 'ask', q: 'Kreuze an.', items: [asks[rng.int(0, 1)]] },
      { kind: 'write', q: 'Wie ist das Klima in Deutschland? Schreibe einen Satz mit «weil».', lines: 1, own: 'Es zählt ein Satz wie: «In Deutschland ist das Klima gemäßigt, weil es im Sommer warm und im Winter kühl ist und das ganze Jahr Regen fällt.»' }];
  },
  wissen: 'Die Werte sind gerundete mittlere Tageshöchsttemperaturen (der Durchschnitt der wärmsten Stunde jedes Tages) und der Niederschlag im Jahr (Regen und Schnee). Heiß und nass: Regenwald (Manaus, Singapur). Heiß und trocken: Wüste (Sahara, Kairo). Kalt: Polargebiete (Nordalaska, Spitzbergen); in der kalten Taiga weiter südlich wachsen dagegen hohe Nadelwälder. Gemäßigt: Deutschland mit warmen Sommern, kühlen Wintern und Regen in jeder Jahreszeit.',
  sogeht: 'Zeigen Sie die Orte auf dem Globus. Die Kinder vergleichen die Zahlen: Ist es im Januar und im Juli heiß? Fällt viel oder wenig Regen? Dann ordnen sie zu.',
};

/* ================================================================ G3-866 Wo Menschen in Deutschland wohnen (twin of G3-617) */
const REGIONS = [
  { n: 'Ruhrgebiet', lon: 7.2, lat: 51.5, f: 'flaches Land an Rhein und Ruhr, viele Fabriken, Autobahnen und Bahnen', k: 0, why: 'viele Arbeitsplätze' },
  { n: 'Hamburg', lon: 10.0, lat: 53.55, f: 'großer Hafen an der Elbe, Schiffe aus aller Welt, viele Firmen', k: 0, why: 'ein großer Hafen' },
  { n: 'Rhein-Main', lon: 8.7, lat: 50.1, f: 'flaches Land am Main, ein großer Flughafen, Banken und Firmen', k: 0, why: 'viele Arbeitsplätze' },
  { n: 'Alpen', lon: 11.1, lat: 47.55, f: 'hohe, steile Berge, lange Winter mit viel Schnee, wenig ebenes Land zum Bauen', k: 1, why: 'steile Berge', dx: 10 },
  { n: 'Seenplatte', lon: 12.8, lat: 53.4, f: 'viele Seen, Wälder und Felder, wenige Fabriken, weite Wege', k: 1, why: 'wenige Arbeitsplätze' },
  { n: 'Bayerischer Wald', lon: 13.2, lat: 49.0, f: 'bewaldetes Mittelgebirge, raue Winter, wenige große Straßen', k: 1, why: 'wenige Arbeitsplätze', dx: -10 },
];
const LET = ['A', 'B', 'C', 'D'];
TYPES.wohnen = {
  title: 'Wo Menschen in Deutschland wohnen und warum',
  lpKey: 'G3-617',
  levels(lv, rng) {
    const W = 675, n = lv === 1 ? 3 : 4;
    let rs; for (;;) { rs = rng.shuffle(REGIONS.slice()).slice(0, n); if (new Set(rs.map((r) => r.k)).size === 2) break; }
    const map = { kind: 'custom', q: 'Lies, wie es in jeder Gegend ist. Finde sie auf der Karte.', make: (r, l, ART) => {
      const m = ART.germany({ points: rs.map((x, i) => ({ lon: x.lon, lat: x.lat, label: LET[i], dx: x.dx })), w: 176 });
      const ch = n === 3 ? 74 : 54;
      const cards = rs.map((x, i) => `<div class="l2-card" data-dk-box style="width:${W - 192}px;height:${ch}px;display:flex;align-items:center;gap:10px;padding:0 10px"><span class="c3-num" data-dk-box>${LET[i]}</span><div class="c3-wrap" data-dk-box data-c3-fit="1" style="width:${W - 250}px;font-size:15px;line-height:19px"><b>${x.n}:</b> ${x.f}</div></div>`).join('');
      return { html: `<div style="display:flex;gap:16px;align-items:flex-start;width:${W}px">${m}<div style="display:flex;flex-direction:column;gap:8px">${cards}</div></div>`, h: 242, meta: rs.map((x) => x.n) };
    } };
    const sort = { kind: 'sort', q: 'Wohnen dort viele oder wenige Menschen? Kreuze an.', cols: ['viele Menschen', 'wenige Menschen'], pool: rs.map((x, i) => ({ t: `${LET[i]}: ${x.n}`, k: x.k })), n, colW: 130 };
    if (lv === 1) return [map, sort];
    const pick = rs.filter((x) => x.k === 0)[0], other = rs.filter((x) => x.k === 1)[0];
    const reasons = ['viele Arbeitsplätze', 'steile Berge', 'wenige Arbeitsplätze', 'ein großer Hafen'];
    const ask = { kind: 'ask', q: 'Warum? Kreuze den besten Grund an.', items: [
      { q: `Warum wohnen in Gegend ${LET[rs.indexOf(pick)]} (${pick.n}) viele Menschen?`, opts: [pick.why, ...reasons.filter((x) => x !== pick.why && x !== (pick.why === reasons[3] ? reasons[0] : reasons[3]))].slice(0, 3), right: pick.why, optW: 196 },
    ] };
    if (lv === 2) return [map, sort, ask];
    return [map, sort, { kind: 'write', q: 'Wie ist es in deiner Gegend? Schreibe mit «weil».', lines: 2, own: `Es zählt eine Antwort mit Grund aus Land, Wasser oder Arbeit, z. B. «In unserer Stadt wohnen viele Menschen, weil es dort viele Arbeitsplätze gibt.» (Die Gegend ${other.n} hat wenige Einwohner, weil es dort wenig Arbeit gibt oder schwer zu bauen ist.)` }];
  },
  wissen: 'Viele Menschen wohnen, wo das Land flach ist, wo Flüsse, Häfen, Straßen und Bahnen sind und wo es Arbeit gibt (Ruhrgebiet, Hamburg, Rhein-Main). Wenige wohnen in hohen Bergen und dort, wo es kaum Arbeitsplätze gibt (Alpen, Mecklenburgische Seenplatte, Bayerischer Wald).',
  sogeht: 'Legen Sie die Deutschlandkarte aus dem Atlas daneben. Die Kinder finden die Gegenden und begründen mit dem, was auf den Karten steht.',
};

/* ================================================================ G3-867 Eier: Bio, Freiland, Boden (de-su-26) */
const EI = [
  { code: '0', l: 'Code 0 (Bio)', r: 'mehr Platz, Öko-Futter, Auslauf ins Freie' },
  { code: '1', l: 'Code 1 (Freiland)', r: 'draußen auf der Wiese, normales Futter' },
  { code: '2', l: 'Code 2 (Boden)', r: 'nur im Stall, nie draußen' },
  { code: '3', l: 'Code 3 (Käfig)', r: 'eng in Gitterabteilen, nie draußen' },
];
const EI_TF = [
  ['Die erste Ziffer auf dem Ei zeigt, wie die Hühner leben.', true], ['«DE» auf dem Ei heißt: Das Ei kommt aus Deutschland.', true], ['Bio-Eier sind meistens billiger als Eier aus Bodenhaltung.', false],
  ['Hühner mit dem Code 2 laufen jeden Tag auf einer Wiese.', false], ['Freilandhühner können tagsüber nach draußen.', true], ['Die Farbe der Schale zeigt, wie die Hühner leben.', false],
];
const EI_ASK = [
  { q: 'Auf dem Ei steht 1-DE-0354321. Wie leben diese Hühner?', opts: ['tagsüber draußen auf einer Wiese', 'nur im Stall auf dem Boden', 'in Käfigen'], right: 'tagsüber draußen auf einer Wiese' },
  { q: 'Auf dem Ei steht 2-DE-0512345. Wie leben diese Hühner?', opts: ['nur im Stall auf dem Boden', 'tagsüber draußen auf einer Wiese', 'mit Biofutter im Freien'], right: 'nur im Stall auf dem Boden' },
  { q: 'Eine Zehnerpackung kostet 2,49 €, 3,29 € oder 4,79 €. Was kosten die Bio-Eier?', opts: ['4,79 €', '3,29 €', '2,49 €'], right: '4,79 €' },
];
TYPES.eier = {
  title: 'Bio, Freiland, Boden: Was der Eiercode verrät',
  lpKey: 'de-su-26',
  levels: {
    1: [{ kind: 'match', q: 'Wie leben die Hühner? Verbinde die Ziffer mit der Haltung.', pairs: EI.slice(0, 3), n: 3, lw: 210, rw: 400 }, { kind: 'ask', q: 'Lies den Code. Kreuze an.', items: EI_ASK.slice(0, 2), n: 1 }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: EI_TF, n: 2 }],
    2: [{ kind: 'match', q: 'Wie leben die Hühner? Verbinde die Ziffer mit der Haltung.', pairs: EI, n: 4, lw: 210, rw: 400 }, { kind: 'ask', q: 'Lies. Kreuze an.', items: EI_ASK, n: 1 }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: EI_TF, n: 2 }],
    3: [{ kind: 'match', q: 'Wie leben die Hühner? Verbinde die Ziffer mit der Haltung.', pairs: EI, n: 4, lw: 210, rw: 400 }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: EI_TF, n: 2 },
      { kind: 'write', q: 'Welche Eier würdest du kaufen? Schreibe mit «weil».', lines: 2, own: 'Jede Wahl mit einem Grund zählt, z. B. «Ich würde Bio-Eier kaufen, weil die Hühner mehr Platz haben und Öko-Futter bekommen.» oder «… Freilandeier, weil sie nicht so teuer sind und die Hühner trotzdem nach draußen dürfen.»' }],
  },
  wissen: 'Der Erzeugercode auf jedem Ei: erste Ziffer = Haltung (0 ökologisch/Bio, 1 Freiland, 2 Boden, 3 Käfig), dann das Land (DE = Deutschland), dann die Nummer des Betriebs. In Deutschland gibt es fast keine Käfighaltung mehr; Eier mit der 3 kommen meist aus anderen Ländern. Bio-Hühner haben mehr Platz im Stall, Öko-Futter und Auslauf wie Freilandhühner, darum kosten ihre Eier mehr (eine Zehnerpackung etwa 4,79 € statt 2,49 € bei Bodenhaltung).',
  sogeht: 'Bringen Sie einen leeren Eierkarton und ein paar Eier mit. Die Kinder lesen den Code auf der Schale mit der Lupe und vergleichen die Preise auf den Kartons.',
  safe: 'Nach dem Anfassen roher Eier die Hände mit Seife waschen.',
};

/* ================================================================ G3-868 Lebensmittel wertschätzen (de-su-27) */
const ESSEN = [
  { t: 'Brot vom Vortag', k: 0 }, { t: 'eine krumme Möhre', k: 0 }, { t: 'Banane mit braunen Flecken', k: 0 }, { t: 'Joghurt: MHD vorgestern, riecht gut', k: 0 },
  { t: 'Nudeln vom Mittag aus dem Kühlschrank', k: 0 }, { t: 'Apfel mit einer kleinen Druckstelle', k: 0 }, { t: 'Kekse, die etwas weich sind', k: 0 },
  { t: 'Brot mit grünem Schimmel', k: 1 }, { t: 'Marmelade mit Schimmel oben drauf', k: 1 }, { t: 'Hackfleisch: «zu verbrauchen bis» gestern', k: 1 },
  { t: 'Milch, die sauer riecht und Flocken hat', k: 1 }, { t: 'Erdbeeren mit weißem Schimmel', k: 1 },
];
const COLS_E = ['noch essen', 'wegwerfen'];
TYPES.reste = {
  title: 'Lebensmittel wertschätzen statt wegwerfen',
  lpKey: 'de-su-27',
  levels: {
    1: [{ kind: 'sort', q: 'Kann man das noch essen? Kreuze an.', cols: COLS_E, pool: ESSEN, n: 6 }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: [
      ['Nach dem Mindesthaltbarkeitsdatum kann man vieles noch essen.', true], ['Brot mit Schimmel kann man essen, wenn man den Schimmel abschneidet.', false], ['Eine krumme Möhre schmeckt genauso gut.', true]], n: 2 }],
    2: [{ kind: 'sort', q: 'Kann man das noch essen? Kreuze an.', cols: COLS_E, pool: ESSEN, n: 10 }],
    3: [{ kind: 'sort', q: 'Kann man das noch essen? Kreuze an.', cols: COLS_E, pool: ESSEN, n: 8 },
      { kind: 'write', q: 'Schreibe einen Tipp für die Klasse.', frame: 'Reste kann man …', lines: 1, own: 'Ein Tipp, der Essen rettet, z. B. «Reste kann man am nächsten Tag aufwärmen.», «… einfrieren.», «… zu einem Auflauf verarbeiten.» oder «… mit in die Schule nehmen.»' }],
  },
  wissen: '«Mindestens haltbar bis» (MHD): Bis dahin bleibt das Lebensmittel sicher gut; danach anschauen, riechen, probieren, oft ist es noch gut. «Zu verbrauchen bis» (bei Hackfleisch, frischem Fisch): danach nicht mehr essen. Schimmel: Brot, Marmelade, Obst ganz wegwerfen, weil der Schimmel unsichtbar weiterwächst. In Deutschland wirft jeder Mensch zu Hause im Jahr etwa 78 kg Lebensmittel weg.',
  sogeht: 'Bringen Sie leere Verpackungen mit MHD und mit «zu verbrauchen bis» mit. Die Kinder suchen das Datum und erklären den Unterschied, bevor sie ankreuzen.',
};

/* ================================================================ G3-869 Die Kartoffel (de-su-28) */
const KART = [
  { l: 'Blüte', r: 'weiß oder lila, aus ihr werden Beeren' }, { l: 'Blatt', r: 'grün, macht mit Sonnenlicht Nahrung' }, { l: 'Stängel', r: 'trägt Blätter und Blüten über der Erde' },
  { l: 'Knolle', r: 'wächst unter der Erde, die essen wir' }, { l: 'Mutterknolle', r: 'die Kartoffel, die man gelegt hat' }, { l: 'Wurzel', r: 'holt Wasser aus dem Boden' },
];
const KART_JAHR = ['Saatkartoffeln werden in die Erde gelegt.', 'Die Erde wird um die jungen Pflanzen zu Dämmen angehäufelt.', 'Die Kartoffelpflanzen blühen.', 'Das Kraut welkt, und die Kartoffeln werden geerntet.'];
TYPES.kartoffel = {
  title: 'Die Kartoffel: Pflanze, Knolle und Anbau',
  lpKey: 'de-su-28',
  levels: {
    1: [{ kind: 'match', q: 'Welcher Teil der Kartoffelpflanze ist das? Verbinde.', pairs: KART.filter((x) => ['Blüte', 'Blatt', 'Knolle', 'Wurzel'].includes(x.l)), n: 4, lw: 200, rw: 420 },
      { kind: 'order', q: 'Das Jahr auf dem Kartoffelfeld: Nummeriere.', steps: KART_JAHR, n: 3 },
      { kind: 'ask', q: 'Kreuze an.', items: [{ q: 'Welchen Teil der Kartoffelpflanze essen wir?', opts: ['die Knolle', 'die Beeren', 'die Blätter'], right: 'die Knolle' }, { q: 'Was ist giftig und wird nicht gegessen?', opts: ['grüne Stellen an der Knolle', 'die gekochte Knolle mit Schale', 'die geschälte gelbe Knolle'], right: 'grüne Stellen an der Knolle', optW: 250 }], n: 1 }],
    2: [{ kind: 'match', q: 'Welcher Teil der Kartoffelpflanze ist das? Verbinde.', pairs: KART, n: 6, lw: 180, rw: 440 }, { kind: 'order', q: 'Das Jahr auf dem Kartoffelfeld: Nummeriere.', steps: KART_JAHR }],
    3: [{ kind: 'match', q: 'Welcher Teil der Kartoffelpflanze ist das? Verbinde.', pairs: KART, n: 6, lw: 180, rw: 440 }, { kind: 'order', q: 'Das Jahr auf dem Kartoffelfeld: Nummeriere.', steps: KART_JAHR },
      { kind: 'write', q: 'Schreibe drei Gerichte aus Kartoffeln.', lines: 1, own: 'Drei Gerichte aus Kartoffeln, z. B. Pellkartoffeln, Kartoffelbrei (Püree), Bratkartoffeln, Pommes, Kartoffelsalat, Reibekuchen, Kartoffelsuppe, Klöße.' }],
  },
  wissen: 'Die Kartoffel ist eine Knolle: ein verdickter Spross unter der Erde, in dem die Pflanze Stärke speichert. Im April legt man Saatkartoffeln (Mutterknollen), im Mai häufelt man Erde an, im Juni blüht die Pflanze, ab September wird geerntet. Grüne Stellen an der Knolle, Keime und die grünen Beeren enthalten das giftige Solanin.',
  sogeht: 'Legen Sie eine ganze Kartoffelpflanze (oder ein Foto) und eine gekeimte Kartoffel aus. Die Kinder zeigen die Teile, bevor sie verbinden.',
  safe: 'Keine grünen Kartoffeln und nie die Beeren der Kartoffelpflanze essen: Sie enthalten Solanin. Nach der Arbeit im Beet die Hände waschen.',
};

/* ================================================================ G3-886 Was das Wasser verschmutzt (de-su-29) */
const ABW = [
  { t: 'Spülwasser vom Abwasch', k: 0 }, { t: 'Wasser vom Händewaschen', k: 0 }, { t: 'Toilettenpapier', k: 0 }, { t: 'Badewasser', k: 0 },
  { t: 'Feuchttücher', k: 1 }, { t: 'Wattestäbchen', k: 1 }, { t: 'abgekühltes Bratfett', k: 1 }, { t: 'Haare aus der Bürste', k: 1 },
  { t: 'Reste von Lack', k: 2 }, { t: 'Pinselreiniger', k: 2 }, { t: 'Gift gegen Unkraut', k: 2 },
];
TYPES.wasser = {
  title: 'Was das Wasser verschmutzt',
  lpKey: 'de-su-29',
  levels: {
    1: [{ kind: 'sort', q: 'Was darf ins Abwasser? Kreuze an.', cols: ['Abfluss oder WC', 'Mülltonne'], pool: ABW.filter((x) => x.k < 2), n: 4, colW: 150 },
      { kind: 'order', q: 'Der Weg des Abwassers: Nummeriere.', steps: ['Das Wasser fließt aus dem Waschbecken in das Rohr.', 'Im Kanal unter der Straße fließt es weiter.', 'In der Kläranlage wird es gereinigt.', 'Das saubere Wasser fließt in den Fluss.'] }],
    2: [{ kind: 'sort', q: 'Wohin gehört es? Kreuze an.', cols: ['Abfluss oder WC', 'Mülltonne', 'Schadstoff­sammlung'], pool: ABW, n: 8, cover: true, colW: 120 }],
    3: [{ kind: 'sort', q: 'Wohin gehört es? Kreuze an.', cols: ['Abfluss oder WC', 'Mülltonne', 'Schadstoff­sammlung'], pool: ABW, n: 8, cover: true, colW: 120 },
      { kind: 'write', q: 'Was macht die Kläranlage? Schreibe einen Satz.', lines: 1, own: 'Es zählt: Die Kläranlage reinigt das schmutzige Wasser aus Häusern und Straßen, bevor es zurück in den Fluss fließt (Siebe, Becken, Bakterien).' }],
  },
  safe: 'Lack- und Farbreste, Pinselreiniger und Pflanzengift fassen die Kinder nicht an; sie bleiben fest verschlossen in der eigenen Verpackung, und Erwachsene bringen sie zur Schadstoffsammlung.',
  wissen: 'Abwasser fließt durch Rohre und den Kanal in die Kläranlage; dort halten Rechen und Becken Schmutz zurück, Bakterien fressen gelöste Stoffe, dann fließt das Wasser in einen Fluss. Feuchttücher und Wattestäbchen verstopfen Rohre und Pumpen, Fett setzt sich in den Rohren fest: sie gehören in den Restmüll. Lack, Pinselreiniger und Pflanzengift kommen zur Schadstoffsammlung (Wertstoffhof oder Schadstoffmobil, je nach Gemeinde). Alte Medikamente nie in Toilette oder Ausguss: je nach Gemeinde in den Restmüll oder zur Apotheke.',
  sogeht: 'Fragen Sie: Was spülen wir zu Hause weg? Sprechen Sie darüber, dass die Kläranlage nicht alles herausholen kann. Mit «Mülltonne» ist die Restmülltonne gemeint.',
};

/* ================================================================ G3-887 Erste Hilfe bei kleinen Verletzungen (de-su-30) */
const VERL = [
  { l: 'Schürfwunde', r: 'den Schmutz mit sauberem Wasser ausspülen' }, { l: 'Beule', r: 'mit einem Kühlpack kühlen, in ein Tuch gewickelt' },
  { l: 'Nasenbluten', r: 'den Kopf nach vorn beugen und den Nacken kühlen' }, { l: 'Splitter', r: 'einem Erwachsenen zeigen, der ihn mit der Pinzette entfernt' },
  { l: 'kleine Verbrennung', r: 'die Stelle unter fließendes, kühles Wasser halten' },
];
const SEITE = ['Ansprechen und anfassen. Keine Antwort? Laut um Hilfe rufen, die Atmung prüfen und die 112 wählen lassen.', 'Den Arm, der dir näher ist, angewinkelt nach oben legen.', 'Den anderen Arm über die Brust legen, die Hand an die Wange. Das andere Bein anwinkeln.', 'Die Person zu dir drehen, den Kopf vorsichtig nach hinten neigen. Dableiben und die Atmung beobachten.'];
TYPES.erstehilfe = {
  title: 'Erste Hilfe bei kleinen Verletzungen',
  lpKey: 'de-su-30',
  levels: {
    1: [{ kind: 'match', q: 'Was tust du zuerst? Verbinde.', pairs: VERL, n: 3, lw: 210, rw: 420 }, { kind: 'ask', q: 'Kreuze an.', items: [
      { q: 'Welche Nummer rufst du, wenn jemand schwer verletzt ist?', opts: ['112', '110', '115'], right: '112', optW: 90 }, { q: 'Was fragt die Leitstelle zuerst?', opts: ['Wo ist es passiert?', 'Wie alt bist du?', 'Wie heißt deine Lehrerin?'], right: 'Wo ist es passiert?' }], keepOrder: true }],
    2: [{ kind: 'match', q: 'Was tust du zuerst? Verbinde.', pairs: VERL, n: 5, lw: 210, rw: 420 }, { kind: 'ask', q: 'Kreuze an.', items: [{ q: 'Welche Nummer rufst du, wenn jemand schwer verletzt ist?', opts: ['112', '110', '115'], right: '112', optW: 90 }] }],
    3: [{ kind: 'match', q: 'Was tust du zuerst? Verbinde.', pairs: VERL, n: 5, lw: 210, rw: 420 }, { kind: 'order', q: 'Die stabile Seitenlage: Nummeriere die Schritte.', steps: SEITE }],
  },
  wissen: 'Kleine Verletzungen: Schürfwunde ausspülen und ein Pflaster drauf; Beule kühlen (Kühlpack nie direkt auf die Haut); Nasenbluten: Kopf nach vorn, Nasenflügel zudrücken, Nacken kühlen; Splitter entfernt ein Erwachsener; kleine Verbrennung etwa 10 Minuten unter fließendes, kühles (nicht eiskaltes) Wasser. Notruf 112: Wo? Was ist passiert? Wie viele Verletzte? Warten auf Rückfragen. Die stabile Seitenlage hilft einem Menschen, der nicht reagiert, aber atmet; den Notruf 112 setzt am besten gleich eine zweite Person ab.',
  sogeht: 'Zeigen Sie den Verbandkasten der Schule. Die Seitenlage üben die Kinder zu zweit auf einer Matte, Schritt für Schritt nach Ihrer Vorführung.',
  safe: 'Kinder helfen, indem sie einen Erwachsenen holen und 112 rufen. Bei Blut Einmalhandschuhe aus dem Verbandkasten. Die Seitenlage nur auf einer Matte üben, freiwillig; niemand wird gegen seinen Willen angefasst.',
};

/* ================================================================ G3-888 Verschiedene Karten (de-su-31) */
const KARTEN = [
  { l: 'Wie komme ich vom Bahnhof zum Rathaus?', r: 'Stadtplan' }, { l: 'Wie steil ist der Weg auf den Berg?', r: 'Wanderkarte' },
  { l: 'Regnet es morgen in Bayern?', r: 'Wetterkarte' }, { l: 'Mit welchem Bus komme ich zum Zoo?', r: 'Liniennetzplan' },
  { l: 'Welche Länder grenzen an Deutschland?', r: 'Europakarte im Atlas' },
];
const ZEICHEN = [
  { l: 'Höhenlinien und Berggipfel', r: 'Wanderkarte' }, { l: 'Sonne, Wolken und Regentropfen', r: 'Wetterkarte' },
  { l: 'farbige Strecken mit Haltestellen', r: 'Liniennetzplan' }, { l: 'Straßennamen und Hausnummern', r: 'Stadtplan' },
];
TYPES.karten = {
  title: 'Stadtplan, Wanderkarte, Wetterkarte: Welche Karte hilft?',
  lpKey: 'de-su-31',
  levels: {
    1: [{ kind: 'match', q: 'Welche Karte beantwortet die Frage? Verbinde.', pairs: KARTEN.slice(0, 4), n: 3, lw: 380, rw: 210 },
      { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: [['Eine Karte zeigt ein Gebiet von oben, verkleinert.', true], ['Auf einer Karte sind Häuser so groß wie in echt.', false], ['Eine Legende erklärt die Zeichen einer Karte.', true], ['Ein Stadtplan zeigt das Wetter von morgen.', false]], n: 3 }],
    2: [{ kind: 'match', q: 'Welche Karte beantwortet die Frage? Verbinde.', pairs: KARTEN, n: 4, lw: 380, rw: 210 }, { kind: 'match', q: 'Auf welcher Karte findest du diese Zeichen? Verbinde.', pairs: ZEICHEN, n: 4, lw: 380, rw: 210 }],
    3: [{ kind: 'match', q: 'Welche Karte beantwortet die Frage? Verbinde.', pairs: KARTEN, n: 4, lw: 380, rw: 210 }, { kind: 'match', q: 'Auf welcher Karte findest du diese Zeichen? Verbinde.', pairs: ZEICHEN, n: 3, lw: 380, rw: 210 },
      { kind: 'write', q: 'Was zeigt ein Foto, aber keine Karte? Schreibe.', lines: 1, own: 'Es zählt etwas, das nur das Foto zeigt: Menschen, Autos, Farben der Dächer, Bäume im Herbst, das Wetter an dem Tag. Die Karte ist vereinfacht und zeigt nur das Wichtige mit Zeichen.' }],
  },
  wissen: 'Jede Karte hat einen Zweck: Der Stadtplan zeigt Straßen und Gebäude, die Wanderkarte Wege und Höhenlinien (je enger, desto steiler), die Wetterkarte das Wetter, der Liniennetzplan Bus- und Bahnlinien mit Haltestellen, der Atlas Länder und Grenzen. Die Legende erklärt die Zeichen.',
  sogeht: 'Legen Sie echte Karten aus: einen Stadtplan Ihres Ortes, eine Wanderkarte, die Wetterkarte aus der Zeitung und einen Liniennetzplan. Die Kinder suchen auf jeder Karte ein Zeichen in der Legende.',
};

module.exports = { TYPES, tableHtml, day5 };
