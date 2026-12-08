/**
 * Batch SU-2 (2026-12-08): the German texts of the English-only types made German for the Klasse-2 lessons of the German
 * Sachunterricht year (types/_shared/su-de-1-german.js germanize(type, 'su-de-2-german.js')). Each English text a page
 * can print (collected over 300 seeds a level: lcs-stage-d/stage-f/sach-de/su2-work/collect-en.js) -> the German a
 * Klasse-2 teacher writes (du-form, short). A page text missing here makes the German page refuse, never print English.
 * Titles and instructions live in i18n/strings.de.json and level-instructions.json.
 */
'use strict';

const WL = { 'writing lines': 'Schreiblinien' };

/** G3-585 (German build only): the US penny is a copper-and-zinc coin, which no German child holds. Its row becomes a
 *  20-cent coin of Nordic gold (copper, aluminium, zinc, tin), which a magnet does NOT pull (true and teacher-confirmable;
 *  the 1-, 2- and 5-cent coins ARE pulled, steel under copper, so none of them is used). The drawing is redrawn golden with
 *  20 on it. The swap lasts one build; the restore runs in a finally (su-de-1-german.js). */
function swapPenny() {
  const B = require('../science/dk-g3.js');
  const G3 = require('../../types/_shared/dk-g3.js');
  const o = B.MAGNET_OBJECTS.find((x) => x.id === 'penny');
  const save = { label: o.label, made: o.made, draw: G3.OBJ.penny };
  o.label = 'twenty-cent coin'; o.made = 'Nordic gold';
  // palette colours only (primitives/_tokens.js codeColors: codeYellow gold, codeBrown rim and numeral)
  G3.OBJ.penny = () => '<circle cx="50" cy="50" r="33" fill="#E0A800" stroke="#8C5A2B" stroke-width="3"/>' +
    '<circle cx="50" cy="50" r="26" fill="none" stroke="#8C5A2B" stroke-width="1.5"/>' +
    '<path d="M36 44 q2 -9 10 -9 q8 0 8 7 q0 6 -9 13 l-9 8 h18" fill="none" stroke="#8C5A2B" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<ellipse cx="66" cy="51" rx="7" ry="11" fill="none" stroke="#8C5A2B" stroke-width="3.2"/>';
  return () => { o.label = save.label; o.made = save.made; G3.OBJ.penny = save.draw; };
}

/** G3-585 (German build only): the prediction and result pills say «ja» / «nein» (the answer to «Zieht der Magnet das
 *  Ding an?», which every German instruction asks) — «zieht nicht an» does not fit two pills side by side. The sort band
 *  under the cards keeps its heads «zieht an» / «zieht nicht an»; English page untouched. */
function sortHeads(html) {
  const cheerio = require(require.resolve('cheerio', { paths: [require('path').join(__dirname, '..', '..')] }));
  const $ = cheerio.load(html, null, false);
  const m = { ja: 'zieht an', nein: 'zieht nicht an' };
  $('[data-g3-sort] *').contents().each((i, n) => {
    if (n.type !== 'text') return;
    const k = n.data.trim();
    if (m[k]) n.data = n.data.replace(k, m[k]);
  });
  return $.html();
}

const GERMAN = {
  'K-714': { labels: {
    'someone who cares for me': 'jemand, der für mich sorgt',
    'names:': 'Namen:',
    'everyone at home': 'alle bei mir zu Hause',
    'we do this together': 'das machen wir zusammen',
  } },
  'K-688': { labels: {
    calm: 'windstill', breezy: 'leichter Wind', windy: 'starker Wind',
    Monday: 'Montag', Tuesday: 'Dienstag', Wednesday: 'Mittwoch', Thursday: 'Donnerstag', Friday: 'Freitag',
    Mon: 'Mo', Tue: 'Di', Wed: 'Mi', Thu: 'Do', Fri: 'Fr',
    windiest: 'am windigsten', calmest: 'am ruhigsten',
  } },
  'G1-630': { labels: {
    'all light': 'alles Licht', 'some light': 'etwas Licht', 'no light': 'kein Licht',
    'plastic wrap': 'Frischhaltefolie', 'thick cloth': 'dicker Stoff', 'clear cup': 'Trinkglas',
    'wax paper': 'Butterbrotpapier', cardboard: 'Pappe', foil: 'Alufolie',
    'Word bank:': '', clear: 'durchsichtig', cloudy: 'durchscheinend', blocks: 'undurchsichtig',
    'draw it': 'male es', 'my material:': 'mein Material:', 'the light:': 'das Licht:', ...WL,
  } },
  'G1-631': { labels: {
    'Color the star when the light lands on it.': 'Male den Stern aus, wenn das Licht auf ihn trifft.',
  } },
  'G1-634': { labels: {
    morning: 'morgens', east: 'Osten', west: 'Westen', 'near noon': 'gegen Mittag', afternoon: 'nachmittags',
    'We face south. East is on our left, and west is on our right.': 'Wir schauen nach Süden. Osten ist links von uns, Westen ist rechts von uns.',
    'The shadow was shortest:': 'Der Schatten war am kürzesten:',
    'The Sun seems to move from': 'Die Sonne scheint zu wandern von', to: 'nach', ...WL,
  } },
  'G3-585': { swap: swapPenny, html: sortHeads, labels: {
    'Safety:': 'Vorsicht:',
    'Keep magnets away from computers, tablets and phones. Never put a magnet in your mouth.': 'Halte Magnete von Computern, Tablets und Handys fern. Steck nie einen Magneten in den Mund.',
    'aluminum foil': 'Alufolie', 'made of aluminum': 'aus Aluminium', 'I predict': 'Vermutung', pulled: 'ja', 'not pulled': 'nein', result: 'Ergebnis',
    'twenty-cent coin': '20-Cent-Münze', 'made of Nordic gold': 'aus Nordischem Gold',
    washer: 'Unterlegscheibe', 'made of steel': 'aus Stahl', 'paper clip': 'Büroklammer', 'bottle cap': 'Kronkorken',
    button: 'Knopf', 'made of plastic': 'aus Kunststoff', eraser: 'Radiergummi', 'made of rubber': 'aus Gummi',
    'safety pin': 'Sicherheitsnadel', scissors: 'Schere', 'made of steel and plastic': 'aus Stahl und Kunststoff', nail: 'Nagel',
    'wooden spoon': 'Holzlöffel', 'made of wood': 'aus Holz', 'brass key': 'Schlüssel', 'made of brass': 'aus Messing',
    'Does a magnet pull all metals?': 'Zieht ein Magnet alle Metalle an?', 'My evidence:': 'Das zeigt mein Versuch:', ...WL,
  } },
  'G2-600': { labels: {
    'our fur model': 'unser Fell-Modell', 'Did the seed stick to the fur?': 'Bleibt der Samen im Fell hängen?',
    cherries: 'Kirschen', stuck: 'bleibt hängen', 'fell off': 'fällt ab', 'maple seed': 'Ahornsamen', burr: 'Klette',
    'cleavers seeds': 'Samen vom Klebkraut', acorn: 'Eichel', 'dandelion seeds': 'Löwenzahnsamen',
    'eaten or buried by animals': 'von Tieren gefressen oder vergraben', 'blown by the wind': 'vom Wind getragen', 'sticks to fur': 'bleibt im Fell hängen',
    '✂ cut out': '✂ ausschneiden', 'The animal helps the plant by': 'Das Tier hilft der Pflanze, weil es', ...WL,
  } },
  'G1-661': { labels: {
    '1. The park in the morning': '1. Der Park am Morgen',
    '2. The park in the evening: circle 3 things people changed.': '2. Der Park am Abend: Kreise 3 Dinge ein, die Menschen verändert haben.',
    '1. In the morning': '1. Am Morgen',
    '2. In the evening: circle the 5 changes people made.': '2. Am Abend: Kreise die 5 Dinge ein, die Menschen verändert haben.',
    '3. On clean-up day: circle each person who helps.': '3. Am Aufräumtag: Kreise alle ein, die helfen.',
    'Our schoolyard:': 'Unser Schulhof:', 'Our class can': 'Wir können', ...WL,
  } },
};

module.exports = { GERMAN };
