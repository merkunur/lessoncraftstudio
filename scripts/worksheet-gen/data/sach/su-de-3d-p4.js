/**
 * su-de-3d-p4.js — Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17): NEEDS rows de-su-63 … de-su-72
 * (G3-423 … G3-432). Engine: types/_shared/su-de-3d.js. Fire safety after the Deutscher Feuerwehrverband
 * (Brandschutzerziehung): fire experiments only by the teacher, never water on burning fat, Notruf 112.
 */
'use strict';
const { tableHtml } = require('./su-de-3d-p1.js');
const TYPES = {};
const W = 675;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const T = (x, y, s, size = 16, anchor = 'middle', weight = 800, fill = '#3A3530') => `<text x="${x}" y="${y}" font-family="Nunito, sans-serif" font-weight="${weight}" font-size="${size}" text-anchor="${anchor}" fill="${fill}">${esc(s)}</text>`;

/* ================================================================ G3-423 Was ein Feuer zum Brennen braucht (de-su-63) */
const triangle = () => {
  const w = W, h = 200, p = [[w / 2, 14], [w / 2 + 150, 178], [w / 2 - 150, 178]];
  let g = `<polygon points="${p.map((q) => q.join(',')).join(' ')}" fill="#FBE3D8" stroke="#F2784B" stroke-width="5" stroke-linejoin="round"/>`;
  g += `<path d="M${w / 2} 150 c-20 -18 -6 -40 0 -56 c12 18 26 30 0 56 z" fill="#F2784B" stroke="#F2784B" stroke-width="2"/>`;
  g += T(w / 2 - 128, 92, 'Brennstoff', 17, 'end') + T(w / 2 - 128, 112, '(z. B. Holz)', 15, 'end', 700) + T(w / 2 + 128, 92, 'Luft', 17, 'start') + T(w / 2 + 128, 112, '(Sauerstoff)', 15, 'start', 700) + T(w / 2, 198, 'Wärme', 17);
  return `<svg data-c3-figure="1" width="${w}" height="${h + 4}" viewBox="0 0 ${w} ${h + 4}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
};
const FEHLT = [
  { q: 'Ein Glas wird über eine brennende Kerze gestülpt. Die Flamme geht aus.', right: 'Luft' },
  { q: 'Die Kerze wird mit einem Kerzenlöscher abgedeckt.', right: 'Luft' },
  { q: 'Auf ein kleines Lagerfeuer wird Sand geschüttet.', right: 'Luft' },
  { q: 'Das ganze Holz im Lagerfeuer ist verbrannt. Das Feuer geht aus.', right: 'Brennstoff' },
  { q: 'Der Gashahn am Herd wird zugedreht. Die Flamme geht aus.', right: 'Brennstoff' },
  { q: 'Die Feuerwehr spritzt Wasser auf brennendes Holz und kühlt es ab.', right: 'Wärme' },
  { q: 'Wasser wird auf die Glut gegossen und kühlt sie ab.', right: 'Wärme' },
].map((x) => ({ ...x, opts: ['Brennstoff', 'Luft', 'Wärme'], optW: 130 }));
// at most two items with the same answer on a page, and never all the same
const pickFehlt = (rng, n) => { for (;;) { const s = rng.shuffle(FEHLT.slice()).slice(0, n); const c = {}; s.forEach((x) => { c[x.right] = (c[x.right] || 0) + 1; }); if (Object.values(c).every((v) => v <= 2) && Object.keys(c).length >= Math.min(3, n)) return s; } };
TYPES.feuerdreieck = {
  title: 'Was ein Feuer zum Brennen braucht',
  lpKey: 'de-su-63',
  levels(lv, rng) {
    const pic = { kind: 'custom', q: 'Das Verbrennungsdreieck: Ein Feuer braucht alle drei Dinge.', make: () => ({ html: triangle(), h: 204 }) };
    const ask = (n) => ({ kind: 'ask', q: 'Was fehlt dem Feuer? Kreuze an.', items: pickFehlt(rng, n), keepOrder: true });
    if (lv === 1) return [pic, ask(3)];
    if (lv === 2) return [pic, ask(4)];
    return [pic, ask(3), { kind: 'write', q: 'Schreibe eine Regel: Wie kann man ein Feuer ausmachen?', lines: 1, own: 'Es zählt der Gedanke: Man nimmt dem Feuer eines der drei Dinge weg (Brennstoff, Luft oder Wärme).' }];
  },
  wissen: 'Ein Feuer brennt nur, wenn drei Dinge zusammenkommen: ein Brennstoff (Holz, Papier, Gas, Wachs), Luft mit Sauerstoff und genug Wärme. Fehlt eines davon, geht das Feuer aus: Glas, Deckel oder Sand nehmen die Luft weg, Wasser kühlt (nimmt die Wärme), ein zugedrehter Gashahn nimmt den Brennstoff.',
  sogeht: 'Zeigen Sie den Versuch mit dem Glas über der Kerze am Lehrertisch. Die Kinder beobachten aus sicherem Abstand und erklären, was gefehlt hat.',
  safe: 'Versuche mit Feuer macht nur die Lehrkraft, auf einer feuerfesten Unterlage, mit einem Eimer Wasser und einer Löschdecke in Reichweite. Lange Haare zusammenbinden, Abstand halten.',
};

/* ================================================================ G3-424 Richtig löschen (de-su-64) */
const LOESCH = [
  { l: 'Fett brennt in der Pfanne.', r: 'Deckel drauf, Herd aus, nie Wasser!' },
  { l: 'Ein Papierkorb brennt.', r: 'mit Wasser löschen' },
  { l: 'Die Kleidung eines Menschen brennt.', r: 'Löschdecke umlegen oder am Boden wälzen' },
  { l: 'Ein Teelicht soll ausgehen.', r: 'den Kerzenlöscher aufsetzen' },
  { l: 'Ein Elektrogerät brennt.', r: 'kein Wasser! Erwachsene holen, 112 rufen' },
];
const NIMMT = [
  { q: 'Der Deckel auf der Pfanne nimmt dem Feuer …', right: 'die Luft' }, { q: 'Wasser auf dem Papierkorb nimmt dem Feuer …', right: 'die Wärme' },
  { q: 'Wer den Gashahn zudreht, nimmt dem Feuer …', right: 'den Brennstoff' }, { q: 'Die Löschdecke nimmt dem Feuer …', right: 'die Luft' },
].map((x) => ({ ...x, opts: ['die Luft', 'die Wärme', 'den Brennstoff'], optW: 150 }));
TYPES.loeschen = {
  title: 'Richtig löschen: Wasser, Deckel, Decke',
  lpKey: 'de-su-64',
  levels: {
    1: [{ kind: 'match', q: 'Wie löscht man das richtig? Verbinde.', pairs: LOESCH, n: 5, lw: 270, rw: 340 }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: [['Brennendes Fett löscht man mit Wasser.', false], ['Bei einem Brand holen Kinder Erwachsene und rufen 112.', true], ['Eine Löschdecke nimmt dem Feuer die Luft.', true], ['Ein brennendes Elektrogerät löscht man mit Wasser.', false]], n: 2 }],
    2: [{ kind: 'match', q: 'Wie löscht man das richtig? Verbinde.', pairs: LOESCH, n: 4, lw: 270, rw: 340 }, { kind: 'ask', q: 'Was nimmt das Löschen dem Feuer weg? Kreuze an.', items: NIMMT, n: 2 }],
    3: [{ kind: 'match', q: 'Wie löscht man das richtig? Verbinde.', pairs: LOESCH, n: 4, lw: 270, rw: 340 }, { kind: 'ask', q: 'Was nimmt das Löschen dem Feuer weg? Kreuze an.', items: NIMMT, n: 1 },
      { kind: 'write', q: 'Warum ist Wasser auf brennendem Fett so gefährlich? Schreibe.', lines: 2, own: 'Es zählt der Gedanke: Das Wasser wird im heißen Fett sofort zu Dampf und schleudert das brennende Fett heraus; eine riesige Stichflamme entsteht.' }],
  },
  wissen: 'Jedes Feuer wird so gelöscht, dass man ihm etwas wegnimmt: Wasser nimmt die Wärme, Deckel, Löschdecke und Sand nehmen die Luft. Brennendes Fett nie mit Wasser löschen: Das Wasser verdampft schlagartig und schleudert das Fett als Feuerball heraus (Fettexplosion). Bei brennenden Elektrogeräten kein Wasser (Strom). Kinder holen bei jedem Brand Erwachsene und rufen 112.',
  sogeht: 'Viele Feuerwehren zeigen den Versuch mit der Fettexplosion bei der Brandschutzerziehung im Freien. Fragen Sie Ihre örtliche Feuerwehr.',
  safe: 'Die Kinder löschen selbst nie ein Feuer: Sie bringen sich in Sicherheit, holen Erwachsene und rufen 112. Den Fettbrand-Versuch macht nur die Feuerwehr im Freien.',
};

/* ================================================================ G3-425 Die Feuerwehr (de-su-65) */
const AUFG = [{ l: 'Retten', r: 'Menschen und Tiere aus Gefahr holen' }, { l: 'Löschen', r: 'einen Brand ausmachen' }, { l: 'Bergen', r: 'ein Unfallauto von der Straße holen' }, { l: 'Schützen', r: 'ausgelaufenes Öl binden, damit die Umwelt sauber bleibt' }];
const AUSR = [{ l: 'Atemschutzgerät', r: 'gibt Luft zum Atmen im Rauch' }, { l: 'Drehleiter', r: 'reicht bis in hohe Stockwerke' }, { l: 'Schlauch', r: 'bringt das Wasser zum Brand' }, { l: 'Helm', r: 'schützt den Kopf' }, { l: 'Wärmebildkamera', r: 'findet Menschen im dichten Rauch' }];
const FW_TF = [['Die Notrufnummer der Feuerwehr ist 112.', true], ['In vielen Orten löschen Freiwillige, die einen anderen Beruf haben.', true], ['Die Feuerwehr kommt nur, wenn es brennt.', false], ['Bei Feuer versteckt man sich unter dem Bett.', false], ['Bei Rauch im Flur bleibt man im Zimmer, schließt die Tür und ruft 112.', true]];
TYPES.feuerwehr = {
  title: 'Die Feuerwehr: Aufgaben und Ausrüstung',
  lpKey: 'de-su-65',
  levels: {
    1: [{ kind: 'match', q: 'Die vier Aufgaben der Feuerwehr: Verbinde.', pairs: AUFG, n: 4, lw: 170, rw: 440 }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: FW_TF, n: 3 }],
    2: [{ kind: 'match', q: 'Die vier Aufgaben der Feuerwehr: Verbinde.', pairs: AUFG, n: 4, lw: 170, rw: 440 }, { kind: 'match', q: 'Wozu braucht die Feuerwehr das? Verbinde.', pairs: AUSR, n: 4, lw: 220, rw: 390 }],
    3: [{ kind: 'match', q: 'Die vier Aufgaben der Feuerwehr: Verbinde.', pairs: AUFG, n: 4, lw: 170, rw: 440 }, { kind: 'match', q: 'Wozu braucht die Feuerwehr das? Verbinde.', pairs: AUSR, n: 3, lw: 220, rw: 390 },
      { kind: 'write', q: 'Was findest du über die Feuerwehr in deinem Ort heraus? Schreibe.', lines: 2, own: 'Fakten zur eigenen Feuerwehr, z. B. ob es eine Freiwillige Feuerwehr oder eine Berufsfeuerwehr ist, wo das Gerätehaus steht, ob es eine Kinder- oder Jugendfeuerwehr gibt.' }],
  },
  wissen: 'Die Feuerwehr hat vier Aufgaben: Retten, Löschen, Bergen, Schützen. In den meisten Orten in Deutschland ist es eine Freiwillige Feuerwehr: Die Mitglieder haben einen anderen Beruf und kommen, wenn der Alarm geht. Große Städte haben auch eine Berufsfeuerwehr. Viele Orte haben eine Kinderfeuerwehr ab 6 Jahren. Notruf: 112.',
  sogeht: 'Besuchen Sie das Gerätehaus der örtlichen Feuerwehr oder laden Sie sie zur Brandschutzerziehung ein. Üben Sie danach den Notruf mit den W-Fragen.',
};

/* ================================================================ G3-426 Vom Waschbrett zur Waschmaschine (de-su-66) */
const WASCH = ['Die Wäsche wird am Fluss auf Steinen geschlagen und im Wasser gespült.', 'Die Wäsche wird im Waschhaus im Zuber auf dem Waschbrett geschrubbt.', 'Eine elektrische Maschine wäscht, die Wäsche wird von Hand durch die Walzen der Wringmaschine gedreht.', 'Die Waschmaschine wäscht, spült und schleudert ganz allein.'];
const WASCH_ASK = [
  { q: 'Wie lange dauerte der Waschtag früher für eine Familie?', opts: ['einen ganzen Tag', 'zehn Minuten', 'eine Viertelstunde'], right: 'einen ganzen Tag' },
  { q: 'Was macht die Waschmaschine heute allein?', opts: ['waschen, spülen, schleudern', 'bügeln und falten', 'die Wäsche in den Schrank legen'], right: 'waschen, spülen, schleudern' },
  { q: 'Was braucht eine Waschmaschine, was ein Waschbrett nicht braucht?', opts: ['Strom', 'Wasser', 'Seife'], right: 'Strom', optW: 120 },
];
TYPES.waschen = {
  title: 'Vom Waschbrett zur Waschmaschine',
  lpKey: 'de-su-66',
  levels: {
    1: [{ kind: 'order', q: 'Wie wurde Wäsche gewaschen? Nummeriere von früher bis heute.', steps: WASCH, n: 3 }, { kind: 'ask', q: 'Kreuze an.', items: WASCH_ASK, n: 2 }],
    2: [{ kind: 'order', q: 'Wie wurde Wäsche gewaschen? Nummeriere von früher bis heute.', steps: WASCH }, { kind: 'ask', q: 'Kreuze an.', items: WASCH_ASK, n: 2 }],
    3: [{ kind: 'order', q: 'Wie wurde Wäsche gewaschen? Nummeriere von früher bis heute.', steps: WASCH }, { kind: 'ask', q: 'Kreuze an.', items: WASCH_ASK, n: 1 },
      { kind: 'write', q: 'Die Waschmaschine hilft sehr. Schreibe trotzdem einen Nachteil auf.', lines: 2, own: 'Ein Nachteil, z. B. sie braucht Strom und Wasser, sie kostet Geld, sie kann kaputtgehen, Waschmittel kommt ins Abwasser.' }],
  },
  wissen: 'Lange wurde die Wäsche am Fluss oder im Waschhaus von Hand gewaschen: im Zuber auf dem Waschbrett geschrubbt, im Kessel gekocht, ausgewrungen und aufgehängt. Der Waschtag dauerte für eine Familie einen ganzen Tag. In den 1950er-Jahren kamen elektrische Waschmaschinen mit Wringmaschine (zwei Walzen zum Auspressen), später die Vollautomaten, die waschen, spülen und schleudern.',
  sogeht: 'Bringen Sie, wenn möglich, ein Waschbrett mit. Die Kinder waschen ein Tuch von Hand und vergleichen: Wie lange dauert es? Wie fühlen sich die Hände an?',
};

/* ================================================================ G3-427 Handwerk und Fabrik (de-su-67) */
const HEMD = ['Baumwolle wird zu Garn gesponnen.', 'Aus dem Garn wird Stoff gewebt.', 'Der Stoff wird nach einem Muster zugeschnitten.', 'Die Teile werden zusammengenäht.', 'Die Knöpfe werden angenäht.', 'Das Hemd wird gebügelt und verpackt.'];
TYPES.fabrik = {
  title: 'Handwerk und Fabrik: Wie Kleidung entsteht',
  lpKey: 'de-su-67',
  levels(lv, rng) {
    const people = rng.pick([2, 3, 4, 5]), per = rng.pick([20, 30, 40]), total = people * per;
    // weaving stays on every page, so the cloth never appears from yarn (review 2026-12-17)
    const drop = rng.pick([0, 2, 3, 4, 5]);
    const order = { kind: 'order', q: 'So entsteht ein Hemd. Nummeriere.', steps: lv === 2 ? HEMD : HEMD.filter((_, i) => i !== drop) };
    const story = { kind: 'custom', q: 'Lies.', make: () => ({ html: tableHtml(W, ['', 'Hemden an einem Tag'], [['eine Schneiderin in ihrer Werkstatt', '2'], [`${people} Näherinnen und Näher in der Fabrik zusammen`, String(total)]], 40), h: 3 * 40 + 4, meta: [people + 'x' + per] }) };
    const fill = { kind: 'fill', q: 'Rechne.', items: [{ t: `Wie viele Hemden schafft eine Person in der Fabrik an einem Tag?`, a: String(per) }, { t: 'Wie viele Hemden mehr schafft sie als die Schneiderin?', a: String(per - 2) }], keepOrder: true };
    if (lv === 1) return [order, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: [['In der Fabrik macht jede Person immer wieder denselben Arbeitsschritt.', true], ['Eine Schneiderin näht ein Hemd ganz allein.', true], ['In der Fabrik entstehen weniger Hemden als in der Werkstatt.', false], ['Maschinen helfen in der Fabrik beim Nähen.', true]], n: 2 }];
    if (lv === 2) return [order, story, fill];
    return [order, story, { ...fill, items: fill.items.slice(0, 1) }, { kind: 'write', q: 'Schreibe zwei Folgen davon, dass Kleidung in Fabriken gemacht wird.', lines: 2, own: 'Zwei Folgen, z. B. Kleidung wird billiger, es gibt mehr Kleidung, die Arbeit ist eintönig, Kleidung wird schneller weggeworfen, viele Fabriken stehen weit weg.' }];
  },
  wissen: 'Früher nähte eine Schneiderin ein Kleidungsstück von Anfang bis Ende selbst. In der Fabrik ist die Arbeit aufgeteilt: Jede Person macht immer wieder denselben Schritt, Maschinen helfen. So entstehen viel mehr Stücke am Tag, und sie werden billiger (Massenproduktion). Die Zahlen auf dem Blatt sind ein Beispiel.',
  sogeht: 'Spielen Sie eine kleine Fabrik: Eine Gruppe faltet Papierhemden allein, die andere teilt die Schritte auf. Nach fünf Minuten wird gezählt.',
};

/* ================================================================ G3-428 Wie funktioniert eine Fahrradklingel? (de-su-68) */
const KLINGEL = [{ l: 'Hebel', r: 'wird mit dem Daumen gedrückt' }, { l: 'Zahnrad', r: 'dreht die Klöppel schnell im Kreis' }, { l: 'Klöppel', r: 'schlagen gegen die Glocke' }, { l: 'Glocke', r: 'schwingt und klingt' }, { l: 'Feder', r: 'zieht den Hebel zurück' }];
const KLINGEL_ORDER = ['Du drückst den Hebel.', 'Das Zahnrad dreht sich.', 'Die Klöppel schlagen gegen die Glocke.', 'Die Glocke schwingt und klingelt.', 'Du lässt los. Die Feder zieht den Hebel zurück.'];
const LAMPE = [{ l: 'Batterie', r: 'gibt den Strom' }, { l: 'Schalter', r: 'schließt und öffnet den Stromkreis' }, { l: 'Lämpchen', r: 'leuchtet' }, { l: 'Spiegel', r: 'wirft das Licht nach vorn' }, { l: 'Feder', r: 'drückt die Batterien an den Kontakt' }];
const LAMPE_ORDER = ['Du schiebst den Schalter an.', 'Der Stromkreis ist geschlossen.', 'Strom fließt von der Batterie zum Lämpchen.', 'Das Lämpchen leuchtet, der Spiegel lenkt das Licht nach vorn.'];
TYPES.geraete = {
  title: 'Fahrradklingel und Taschenlampe: Wie funktioniert das?',
  lpKey: 'de-su-68',
  levels: {
    1: [{ kind: 'match', q: 'Die Teile der Fahrradklingel: Verbinde jedes Teil mit seiner Aufgabe.', pairs: KLINGEL, n: 5, lw: 170, rw: 440 }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: [['Die Klingel klingt, weil die Glocke schwingt.', true], ['Die Fahrradklingel braucht eine Batterie.', false], ['Die Feder bringt den Hebel zurück.', true]], n: 2 }],
    2: [{ kind: 'match', q: 'Die Teile der Fahrradklingel: Verbinde jedes Teil mit seiner Aufgabe.', pairs: KLINGEL, n: 4, lw: 170, rw: 440 }, { kind: 'order', q: 'Was passiert beim Klingeln? Nummeriere.', steps: KLINGEL_ORDER }],
    3: [{ kind: 'match', q: 'Die Teile der Taschenlampe: Verbinde jedes Teil mit seiner Aufgabe.', pairs: LAMPE, n: 4, lw: 170, rw: 440 }, { kind: 'order', q: 'Was passiert beim Einschalten? Nummeriere.', steps: LAMPE_ORDER },
      { kind: 'write', q: 'Was passiert, wenn die Batterie falsch herum liegt? Schreibe.', lines: 1, own: 'Es zählt der Gedanke: Der Stromkreis ist nicht richtig geschlossen, die Lampe bleibt aus. (So ist es bei LED-Taschenlampen und wenn eine von zwei Batterien falsch herum liegt: Plus und Minus müssen richtig liegen.)' }],
  },
  wissen: 'Drehklingel: Der Daumenhebel treibt ein Zahnrad an, das zwei Klöppel schnell im Kreis dreht; sie schlagen gegen die Glockenschale, die schwingt und klingt. Eine Feder zieht den Hebel zurück. Taschenlampe: Batterie, Schalter und Lämpchen bilden einen Stromkreis; der Schalter schließt ihn, ein Spiegel lenkt das Licht nach vorn, eine Feder drückt die Batterien an die Kontakte.',
  sogeht: 'Schrauben Sie mit der Klasse eine alte Fahrradklingel und eine Taschenlampe auseinander. Die Kinder legen die Teile auf ein Blatt und beschriften sie.',
  safe: 'Nur Geräte ohne Netzstecker auseinanderbauen. Batterien nie öffnen, nie kurzschließen und nicht in den Mund nehmen.',
};

/* ================================================================ G3-429 Berufe für alle (de-su-69) */
const BERUF = [{ l: 'Erzieher', r: 'betreut Kinder in der Kita' }, { l: 'Pilotin', r: 'fliegt ein Flugzeug' }, { l: 'Krankenpfleger', r: 'versorgt Patientinnen und Patienten auf der Station' }, { l: 'Kfz-Mechatronikerin', r: 'repariert Autos' }, { l: 'Bäcker', r: 'backt Brot und Brötchen' }, { l: 'Feuerwehrfrau', r: 'löscht Brände und rettet Menschen' }];
const BERUF_TF = [['Mädchen können Feuerwehrfrau werden.', true], ['Nur Frauen können in einer Kita arbeiten.', false], ['Jungen können Krankenpfleger werden.', true], ['Autos reparieren ist nur etwas für Jungen.', false], ['Ein Beruf passt gut, wenn man die Arbeit gern und gut macht.', true]];
TYPES.berufe = {
  title: 'Berufe für alle',
  lpKey: 'de-su-69',
  levels: {
    1: [{ kind: 'match', q: 'Was macht man in diesem Beruf? Verbinde.', pairs: BERUF, n: 4, lw: 220, rw: 390 }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: BERUF_TF, n: 3 }],
    2: [{ kind: 'match', q: 'Was macht man in diesem Beruf? Verbinde.', pairs: BERUF, n: 5, lw: 220, rw: 390 }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: BERUF_TF, n: 4 }],
    3: [{ kind: 'match', q: 'Was macht man in diesem Beruf? Verbinde.', pairs: BERUF, n: 4, lw: 220, rw: 390 }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: BERUF_TF, n: 2 },
      { kind: 'write', q: 'Welchen Beruf hättest du gern? Schreibe mit «weil».', lines: 2, own: 'Jeder Beruf zählt, mit einem Grund, der zu der Arbeit passt, z. B. «Tierärztin, weil ich Tieren helfen möchte.»' }],
  },
  wissen: 'Jeder Beruf steht Mädchen und Jungen offen. Wichtig ist, was man gern und gut macht. Früher galten manche Berufe als «Frauenberufe» oder «Männerberufe»; heute gibt es Pilotinnen, Mechatronikerinnen und Feuerwehrfrauen ebenso wie Erzieher und Krankenpfleger. Am Girls\' Day und Boys\' Day lernen Kinder ab Klasse 5 solche Berufe kennen.',
  sogeht: 'Laden Sie Eltern ein, die von ihrem Beruf erzählen, besonders aus Berufen, die für ihr Geschlecht noch selten sind.',
};

/* ================================================================ G3-430 Verkehrsmittel vergleichen (de-su-70) */
const TRIPS = [
  { q: 'Wie kommst du am besten zum Bäcker um die Ecke?', opts: ['zu Fuß', 'Auto', 'Bus'], right: 'zu Fuß' },
  { q: 'Wie kommst du auf eine Insel in der Nordsee?', opts: ['Fähre', 'Fahrrad', 'Straßenbahn'], right: 'Fähre' },
  { q: 'Womit holst du am besten einen großen Schrank vom Möbelhaus?', opts: ['Auto mit Anhänger', 'Bus', 'Fahrrad'], right: 'Auto mit Anhänger' },
  { q: 'Womit fährt die Klasse am besten in eine Stadt, die 300 km weit weg ist?', opts: ['Bahn', 'Auto', 'Fahrrad'], right: 'Bahn' },
].map((x) => ({ ...x, optW: 170 }));
const VTF = [['Mit dem Fahrrad entstehen keine Abgase.', true], ['Ein voller Bus macht für jedes Kind weniger Abgase als ein Auto.', true], ['Zu Fuß ist man auf langen Strecken am schnellsten.', false], ['Eine Fähre fährt auf Straßen und Schienen.', false]];
TYPES.verkehrsmittel = {
  title: 'Verkehrsmittel vergleichen',
  lpKey: 'de-su-70',
  levels(lv, rng) {
    const km = rng.int(2, 4);
    const t = { 'zu Fuß': 12 * km, Fahrrad: 4 * km, Bus: 3 * km + 5, Auto: 2 * km + rng.pick([3, 9, 12]) }; // the car's time includes finding a parking space
    const fastest = Object.keys(t).reduce((a, b) => (t[b] < t[a] ? b : a));
    const ab = { 'zu Fuß': 'keine', Fahrrad: 'keine', Bus: 'wenig für jedes Kind', Auto: 'viel für jedes Kind' };
    const tab = { kind: 'custom', q: `Der Weg zur Schule ist ${km} km lang. Lies die Tabelle.`, make: () => ({ html: tableHtml(W, ['', 'Minuten', 'Abgase'], Object.keys(t).map((k) => [k, String(t[k]), ab[k]]), 38), h: 5 * 38 + 6, meta: [String(km)] }) };
    // two questions about the table with two different answers, drawn per page (review 2026-12-17: both were always «Fahrrad»)
    const ASKS = [
      { q: 'Womit bist du am schnellsten da?', right: fastest },
      { q: 'Was macht keine Abgase und ist schneller als zu Fuß?', right: 'Fahrrad' },
      { q: 'Womit kommst du ohne Abgase am langsamsten an?', right: 'zu Fuß' },
      { q: 'Was macht für jedes Kind am meisten Abgase?', right: 'Auto' },
      { q: 'Was macht für jedes Kind wenig, aber nicht gar keine Abgase?', right: 'Bus' },
    ].map((x) => ({ ...x, opts: Object.keys(t), optW: 110 }));
    let asks;
    do asks = rng.shuffle(ASKS.slice()).slice(0, 2); while (asks[0].right === asks[1].right);
    const fill = { kind: 'fill', q: 'Rechne.', items: [{ t: 'Wie viele Minuten schneller bist du mit dem Fahrrad als zu Fuß?', a: String(t['zu Fuß'] - t.Fahrrad), unit: 'min' }] };
    if (lv === 1) return [tab, { kind: 'ask', q: 'Kreuze an.', items: asks, keepOrder: true }, fill];
    if (lv === 2) return [{ kind: 'ask', q: 'Kreuze an.', items: rng.shuffle(TRIPS.slice()), keepOrder: true }, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: VTF, n: 2 }];
    const dep = [[7, 10], [7, 40], [8, 10]], dur = rng.pick([20, 25, 40, 45]);
    const hh = (h, m) => `${h}.${String(m).padStart(2, '0')} Uhr`;
    const arr = dep.map(([h, m]) => { const x = h * 60 + m + dur; return hh(Math.floor(x / 60), x % 60); });
    const need = rng.pick([8 * 60 + 15, 8 * 60 + 45]);
    const right = hh(...dep.filter(([h, m]) => h * 60 + m + dur <= need).pop());
    return [{ kind: 'custom', q: 'Der Bus von Lindenau zu Oma nach Birkenfeld:', make: () => ({ html: tableHtml(W, ['Abfahrt Lindenau', ...dep.map(([h, m]) => hh(h, m))], [['Ankunft Birkenfeld', ...arr]], 40), h: 2 * 40 + 4, meta: [dur + ':' + need] }) },
      { kind: 'ask', q: 'Kreuze an.', items: [{ q: `Du sollst um ${hh(Math.floor(need / 60), need % 60)} bei Oma sein. Welchen Bus nimmst du spätestens?`, opts: dep.map(([h, m]) => hh(h, m)), right, optW: 110 }] },
      { kind: 'ask', q: 'Kreuze an.', items: TRIPS, n: 2 },
      { kind: 'write', q: 'Wie würdest du zu deiner Oma oder zu einem Freund fahren? Schreibe mit «weil».', lines: 2, own: 'Ein Verkehrsmittel mit Grund, der zur Strecke passt (Entfernung, Zeit, Kosten, Umwelt), z. B. «mit dem Fahrrad, weil es nur 2 km sind».' }];
  },
  wissen: 'Verkehrsmittel unterscheiden sich in Zeit, Kosten und Umwelt: Zu Fuß und mit dem Fahrrad entstehen keine Abgase; im Bus teilen sich viele Menschen die Abgase; das Auto ist auf kurzen Wegen oft schnell, braucht aber Zeit für die Parkplatzsuche und macht für jeden Mitfahrer viel Abgas. Die Minuten auf dem Blatt sind gerundete Beispielwerte von Tür zu Tür, beim Auto mit der Parkplatzsuche (zu Fuß etwa 5 km in der Stunde, Fahrrad 15 km).',
  sogeht: 'Lassen Sie die Kinder ihren eigenen Schulweg messen (Online-Karte) und vergleichen: Wer könnte mit dem Rad oder zu Fuß kommen?',
};

/* ================================================================ G3-431 Aus der Region oder von weit her? (de-su-71) */
const FOOD = [
  { t: 'Äpfel', k: 0 }, { t: 'Kartoffeln', k: 0 }, { t: 'Möhren', k: 0 }, { t: 'Milch', k: 0 }, { t: 'Spargel', k: 0 }, { t: 'Weißkohl', k: 0 }, { t: 'Kirschen', k: 0 },
  { t: 'Bananen', k: 1 }, { t: 'Orangen', k: 1 }, { t: 'Kakao', k: 1 }, { t: 'Ananas', k: 1 }, { t: 'Reis', k: 1 }, { t: 'Kaffee', k: 1 },
];
const BANANE = ['Bananen wachsen in Ecuador auf einer Plantage.', 'Sie werden grün geerntet und in Kisten verpackt.', 'Ein Kühlschiff bringt sie über den Atlantik nach Hamburg.', 'In einer Reiferei werden sie gelb.', 'Ein Lastwagen bringt sie in den Supermarkt.'];
const SAISON = [
  { q: 'Wann wachsen Erdbeeren bei uns draußen?', opts: ['im Juni', 'im Januar', 'im November'], right: 'im Juni' },
  { q: 'Wann werden bei uns Äpfel geerntet?', opts: ['im Herbst', 'im Winter', 'im Frühling'], right: 'im Herbst' },
  { q: 'Wann wird bei uns Spargel geerntet?', opts: ['im Mai', 'im Oktober', 'im Dezember'], right: 'im Mai' },
].map((x) => ({ ...x, optW: 140 }));
TYPES.region = {
  title: 'Aus der Region oder von weit her?',
  lpKey: 'de-su-71',
  levels: {
    1: [{ kind: 'sort', q: 'Kommt das aus unserer Region, oder kommt es von weit her? Kreuze an.', cols: ['von hier', 'von weit her'], pool: FOOD, n: 8, colW: 120 }],
    2: [{ kind: 'sort', q: 'Kommt das aus unserer Region, oder kommt es von weit her? Kreuze an.', cols: ['von hier', 'von weit her'], pool: FOOD, n: 5, colW: 120 }, { kind: 'order', q: 'Der Weg der Banane: Nummeriere.', steps: BANANE }],
    3: [{ kind: 'sort', q: 'Kommt das aus unserer Region, oder kommt es von weit her? Kreuze an.', cols: ['von hier', 'von weit her'], pool: FOOD, n: 4, colW: 120 }, { kind: 'ask', q: 'Kreuze an.', items: SAISON, n: 2 },
      { kind: 'write', q: 'Im Januar liegen Erdbeeren im Supermarkt. Warum mussten sie weit reisen? Schreibe.', lines: 2, own: 'Es zählt der Gedanke: Im Januar ist es bei uns zu kalt, Erdbeeren wachsen dann nur in warmen Ländern (z. B. Spanien, Marokko) und kommen mit Lastwagen oder Flugzeug zu uns.' }],
  },
  wissen: 'Äpfel, Kartoffeln, Möhren, Kohl, Spargel, Kirschen und Milch kommen aus Deutschland, oft aus der eigenen Region. Bananen, Orangen, Ananas, Kakao, Kaffee und Reis wachsen nur in warmen Ländern und reisen weit. Obst und Gemüse der Saison aus der Region haben kurze Wege; der Saisonkalender zeigt, wann was bei uns reif ist.',
  sogeht: 'Lassen Sie die Kinder im Supermarkt oder auf dem Wochenmarkt Herkunftsschilder lesen und die Länder auf der Weltkarte suchen.',
};

/* ================================================================ G3-432 Kompass und Sonnenstand (de-su-72) */
const SONNE = [
  { q: 'Wo steht die Sonne am Morgen?', right: 'im Osten' }, { q: 'Wo steht die Sonne am Mittag?', right: 'im Süden' }, { q: 'Wo steht die Sonne am Abend?', right: 'im Westen' },
  { q: 'Wo steht die Sonne bei uns nie?', right: 'im Norden' },
].map((x) => ({ ...x, opts: ['im Norden', 'im Osten', 'im Süden', 'im Westen'], optW: 120 }));
const KTF = [['Die Kompassnadel zeigt nach Norden.', true], ['Die Sonne geht im Westen auf.', false], ['Auf den meisten Karten ist Norden oben.', true], ['Osten liegt gegenüber von Westen.', true], ['Mittags steht die Sonne im Norden.', false]];
TYPES.kompass = {
  title: 'Kompass und Sonnenstand',
  lpKey: 'de-su-72',
  levels(lv, rng) {
    const rose = { kind: 'custom', q: lv === 3 ? 'Norden steht schon da. Schreibe O, S und W an die Windrose.' : 'Die Windrose: Norden steht schon da.', make: (r, l, ART) => ({ html: `<div style="display:flex;justify-content:center;width:${W}px">${ART.compass({ shown: ['N'] }).replace(/<rect[^>]*\/>/g, '')}</div>`, h: 230, ...(lv === 3 ? { key: 'O steht rechts, S unten, W links.' } : {}) }) };
    const fill = { kind: 'fill', q: 'Schreibe die fehlenden Himmelsrichtungen auf.', items: rng.shuffle([{ t: 'Unten auf der Windrose steht …', a: 'Süden' }, { t: 'Rechts auf der Windrose steht …', a: 'Osten' }, { t: 'Links auf der Windrose steht …', a: 'Westen' }]), keepOrder: true, boxW: 130 };
    if (lv === 1) return [rose, fill, { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: KTF, n: 2 }];
    if (lv === 2) return [rose, fill, { kind: 'ask', q: 'Kreuze an.', items: SONNE, n: 2 }];
    return [rose, { kind: 'ask', q: 'Kreuze an.', items: SONNE, n: 2 },
      { kind: 'write', q: 'Beschreibe deinen Schulweg mit Himmelsrichtungen.', lines: 2, own: 'Eine Wegbeschreibung mit Himmelsrichtungen, z. B. «Ich gehe von zu Hause nach Norden bis zur Kirche, dann nach Osten bis zur Schule.» Prüfen Sie mit dem Kompass oder dem Stadtplan.' }];
  },
  wissen: 'Die vier Haupthimmelsrichtungen sind Norden, Osten, Süden, Westen (im Uhrzeigersinn: «Nie Ohne Seife Waschen»). Die Kompassnadel zeigt nach Norden. Bei uns geht die Sonne im Osten auf, steht mittags im Süden und geht im Westen unter; im Norden steht sie nie. Auf Karten ist Norden meist oben.',
  sogeht: 'Gehen Sie mit Kompassen auf den Schulhof. Die Kinder legen mit Kreide eine Windrose und zeigen morgens und mittags, wo die Sonne steht.',
  safe: 'Nie direkt in die Sonne schauen, auch nicht kurz.',
};

module.exports = { TYPES };
