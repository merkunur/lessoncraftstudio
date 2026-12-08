/**
 * Batch SU-3 (2026-12-08): the German texts of the English-only types made German for the Klasse-3 lessons of the German
 * Sachunterricht year (types/_shared/su-de-1-german.js germanize(type, 'su-de-3-german.js')). Each English text a page
 * can print (collected over 200 seeds a level: lcs-stage-d/stage-f/sach-de/su3-work/collect-en.js) -> the German a
 * Klasse-3 teacher writes (du-form, short). A page text missing here makes the German page refuse, never print English.
 * Titles and instructions live in i18n/strings.de.json and level-instructions.json.
 */
'use strict';

const WL = { 'writing lines': 'Schreiblinien' };

/** G3-604 (German build only): the clock strip is read as a German school day reads it, in 24-hour time (7 Uhr … 23 Uhr,
 *  0 Uhr … 6 Uhr); «noon» and «midnight» become 12 Uhr and 0 Uhr. */
const HOURS = {};
for (let h = 1; h <= 11; h++) { HOURS[h + ' AM'] = h + ' Uhr'; HOURS[h + ' PM'] = (h + 12) + ' Uhr'; }
HOURS.noon = '12 Uhr'; HOURS.midnight = '0 Uhr';

/** G3-609 (German build only): the English frame closes the I-message with an English closing quote; a German quote opens
 *  low („) and closes high (“). The opening mark is part of the translated label; the closing one is set here. */
function germanQuotes(html) {
  return html.replace(/”/g, '“')
    // «oder:» is wider than the English «or:», which has a 24 px box: the German label gets the room it needs
    .replace(/style="width:24px">oder:<\/span>/g,'style="width:36px">oder:</span>');
}

const GERMAN = {
  'G2-602': { labels: {
    'Look in one square of lawn and one square of garden (or under a tree).': 'Untersuche ein Feld auf dem Rasen und ein Feld im Garten (oder unter einem Baum).',
    'kinds we found: lawn': 'Arten auf dem Rasen', 'kinds we found: garden or under a tree': 'Arten im Garten oder unter einem Baum',
    'Which square had more kinds? Circle one.': 'In welchem Feld gab es mehr Arten? Kreise ein.',
    lawn: 'Rasen', 'garden or under a tree': 'Garten oder unter einem Baum', 'the same number': 'gleich viele',
    'animals: tally': 'Tiere: Strichliste', ant: 'Ameise', spider: 'Spinne', ladybug: 'Marienkäfer', snail: 'Schnecke', 'other:': 'anderes:',
    'plants: check': 'Pflanzen: ankreuzen', clover: 'Klee', grass: 'Gras', 'number of kinds': 'Anzahl der Arten', kinds: 'Arten',
    The: 'Im Feld', 'had more kinds because': 'gab es mehr Arten, weil',
    'A tie? Check this box instead:': 'Gleich viele? Kreuze dann dieses Kästchen an:', 'Both had the same number of kinds.': 'In beiden Feldern gab es gleich viele Arten.',
    ...WL,
  } },
  'G2-596': { labels: {
    'We warm each one in a sealed bag in our hands or a sunny window, then cool it.': 'Im dichten Beutel in der Hand oder am Fenster erwärmen, dann abkühlen.',
    ice: 'Eis', 'cooled in the freezer': 'im Gefrierfach gekühlt', before: 'vorher', warmed: 'erwärmt', cooled: 'abgekühlt',
    'it changed back': 'wieder fest', 'it did not': 'nicht wieder fest', chocolate: 'Schokolade', 'cooled in the refrigerator': 'im Kühlschrank gekühlt',
    BUTTER: 'BUTTER', butter: 'Butter', 'Warming made them': 'Durch Erwärmen wurden sie', 'Cooling made them': 'Durch Abkühlen wurden sie', ...WL,
  } },
  'G2-595': { labels: {
    'Use ice cubes of the same size. Put them all out at the same time.': 'Nimm gleich große Eiswürfel. Lege alle zur gleichen Zeit hin.',
    'Color the ice that is still left in each box.': 'Male in jedem Kästchen das Eis an, das noch übrig ist.',
    'in the shade': 'im Schatten', start: 'Start', '10 minutes': '10 Minuten', '20 minutes': '20 Minuten', '30 minutes': '30 Minuten', 'in the sun': 'in der Sonne',
    'melted fastest:': 'am schnellsten:', 'melted slowest:': 'am langsamsten:',
    'The tray and the mitten sit in the shade, next to the shade cube.': 'Das Blech und der Handschuh liegen im Schatten, neben dem Eiswürfel im Schatten.',
    'in a mitten': 'im Handschuh', '(in the shade)': '(im Schatten)', 'on a metal tray': 'auf einem Blech',
    'The warmest place was': 'Der wärmste Ort war', '. I know because': '. Das weiß ich, weil', ...WL,
  } },
  'G3-629': { labels: {
    'Our question:': 'Unsere Frage:', 'Our three choices': 'Unsere drei Möglichkeiten', 'Choice A:': 'Möglichkeit A:', 'Choice B:': 'Möglichkeit B:', 'Choice C:': 'Möglichkeit C:',
    'A reason for it:': 'Ein Grund dafür:', 'A reason against it:': 'Ein Grund dagegen:',
    'The choice our class reached:': 'Unsere Klasse hat beschlossen:', 'I can accept it because': 'Ich kann damit leben, weil',
    'The question I asked another group:': 'Meine Frage an eine andere Gruppe:', 'Did my mind change? Circle one:': 'Hat sich meine Meinung geändert? Kreise ein:',
    yes: 'ja', no: 'nein', 'What changed my mind, or what kept it the same:': 'Warum sie sich geändert hat oder nicht:', ...WL,
  } },
  'G3-604': { labels: {
    'Think of a usual school day. The strip starts at 7 AM and goes around to 7 AM the next morning. Each box is one hour: the top half is the first 30 minutes. Color each half hour you sleep or play actively with its color from the key: use what you do for most of that half hour.':
      'Denk an einen normalen Schultag. Der Streifen beginnt um 7 Uhr und geht bis 7 Uhr am nächsten Morgen. Jedes Kästchen ist eine Stunde: Die obere Hälfte sind die ersten 30 Minuten. Male jede halbe Stunde, in der du schläfst oder dich viel bewegst, in ihrer Farbe aus der Legende an. Nimm das, was du in dieser halben Stunde am längsten machst.',
    'Think of a usual school day. The strip starts at 7 AM and goes around to 7 AM the next morning. Each box is one hour: the top half is the first 30 minutes. Color each half hour with its color from the key: use what you do for most of that half hour.':
      'Denk an einen normalen Schultag. Der Streifen beginnt um 7 Uhr und geht bis 7 Uhr am nächsten Morgen. Jedes Kästchen ist eine Stunde: Die obere Hälfte sind die ersten 30 Minuten. Male jede halbe Stunde in ihrer Farbe aus der Legende an. Nimm das, was du in dieser halben Stunde am längsten machst.',
    'Key: color each box your own color.': 'Legende: Male jedes Kästchen in deiner eigenen Farbe an.',
    sleep: 'schlafen', 'active play': 'bewegen', school: 'Schule', screens: 'Bildschirm', ...HOURS,
    'Hours of sleep:': 'Stunden Schlaf:', 'Children your age need 9 to 12 hours (the boxes with a thick line).': 'Kinder in deinem Alter brauchen 9 bis 12 Stunden Schlaf (die Kästchen mit dem dicken Rand).',
    'Minutes of active play today:': 'Minuten Bewegung heute:',
    'Add up recess, PE and after school. Move your body at least 60 minutes every day.': 'Zähle die Pausen, den Sportunterricht und die Zeit nach der Schule zusammen. Beweg dich jeden Tag mindestens 60 Minuten.',
    'One change I will try:': 'Das will ich ändern:', 'I will try it on': 'Ich probiere es aus am', ...WL,
  } },
  'G3-609': { html: germanQuotes, labels: {
    'Every feeling is OK. What we do with a feeling is our choice. For each one: name the feeling, show how big it is, and pick a way to calm down.':
      'Jedes Gefühl ist in Ordnung. Was wir mit einem Gefühl machen, entscheiden wir selbst. Zu jeder Karte: Benenne das Gefühl, zeige, wie stark es ist, und wähle aus, wie du dich beruhigen kannst.',
    'Every feeling is OK. What we do with a feeling is our choice. For each one: name the feeling, show how big it is, and pick a way to calm down. Then say it with an I-message.':
      'Jedes Gefühl ist in Ordnung. Was wir mit einem Gefühl machen, entscheiden wir selbst. Zu jeder Karte: Benenne das Gefühl, zeige, wie stark es ist, und wähle aus, wie du dich beruhigen kannst. Sag es dann mit einer Ich-Botschaft.',
    'Someone cut in front of me in line.': 'Jemand hat sich in der Schlange vor mich gedrängelt.',
    'My friend did not save me a seat.': 'Mein Freund hat mir keinen Platz freigehalten.', 'I lost my library book.': 'Ich habe mein Buch aus der Bücherei verloren.',
    'My feeling (circle one):': 'Mein Gefühl (kreise eins ein):', angry: 'wütend', sad: 'traurig', scared: 'ängstlich', happy: 'fröhlich',
    'How big? Color it.': 'Wie stark? Male es an.', 'or:': 'oder:', worried: 'besorgt', frustrated: 'frustriert', disappointed: 'enttäuscht', 'left out': 'ausgeschlossen', 'other:': 'anderes:',
    'A calm-down tool I can use (circle one):': 'So kann ich mich beruhigen (kreise eins ein):', 'take three deep breaths': 'dreimal tief durchatmen',
    'count slowly to 10': 'langsam bis 10 zählen', 'take a break in the calm corner': 'in der Ruheecke ausruhen', 'talk to a grown-up': 'mit Erwachsenen reden',
    'I feel': 'Ich fühle mich', when: ', wenn', 'I need': 'Ich brauche', 'My partner felt': 'Mein Partnerkind ist',
    'I helped my partner say: “I feel': 'Wir sagen: „Ich fühle mich', ...WL,
  } },
};

module.exports = { GERMAN };
