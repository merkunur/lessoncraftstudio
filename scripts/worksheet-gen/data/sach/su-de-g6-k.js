/**
 * su-de-g6-k.js — Batch DE-G6 (2026-12-21): the pictures and sentences of the two Kita/Vorschule pages of the batch
 * (types/_shared/su-de-g6-k.js): K-183 «Meine Schatzkarte für dich» (Bildungsgrundsätze NRW 7.3: Pläne und Karten für
 * andere, lesbar?) and K-184 «Echte Körper, gemalte Körper» (Bildungsgrundsätze NRW 3.7: unrealistischen Körperbildern
 * selbstbewusst begegnen). Kita pages ask no reading: the teacher reads every sentence from the teacher page.
 */
'use strict';
// K-183: the things of the room plans, things of a child's room; the plan shows the same library colour picture as the
// answer row, so plan and answer are one object in one colour
const THINGS = [['around the house/bed', 'Bett', 'bett'], ['around the house/table', 'Tisch', 'tisch'], ['around the house/chair', 'Stuhl', 'stuhl'],
  ['around the house/rug', 'Teppich', 'teppich'], ['toys/car', 'Auto', 'auto'], ['toys/ball', 'Ball', 'ball'], ['around the house/closet', 'Schrank', 'schrank']];
// the maps a friend can or cannot read: full = things and one cross (readable)
const MAPS = { full: 'die Karte mit den Dingen und dem Kreuz', empty: 'die Karte nur mit dem Kreuz, ohne Dinge', nocross: 'die Karte ohne Kreuz', twocross: 'die Karte mit zwei Kreuzen' };
// L3: what is missing on a map without a cross
const MISSING = [['svg:g6-kreuz', 'das Kreuz']];
const ART = { bett: 'das', tisch: 'der', stuhl: 'der', teppich: 'der', auto: 'das', ball: 'der', schrank: 'der' };   // its rivals are two things that are on the map

// K-184: real people of many shapes (all clothed) and made-up figures with bodies no real person has. Drawings to make
// (slots, see the batch's DESIGN.md): library colour style, whole figure, plain background.
const REAL = [
  ['@frau-rund', 'eine Frau mit rundem Körper'],
  ['@mann-lang', 'ein großer, dünner Mann'],
  ['@opa-bauch', 'ein Opa mit Bauch und Stock'],
  ['@maedchen-rollstuhl', 'ein Mädchen im Rollstuhl'],
  ['@frau-kraeftig', 'eine kräftige Frau'],
  ['@junge-brille', 'ein kleiner Junge mit Brille'],
];
const MADE = [
  ['@modepuppe', 'eine Modepuppe'],
  ['@actionfigur', 'eine Actionfigur'],
  ['@comic-heldin', 'eine Comic-Heldin'],
];
// what each drawing must show (the drawings are made from these): what makes a made-up figure unmistakably NOT a real
// person, and a real person unmistakably real. All fully clothed; library colour style, whole figure, plain background.
const SLOT_BRIEF = {
  'frau-rund': 'Echte Frau mit rundem Körper: realistische Proportionen, Alltagskleidung (Pullover, Hose), steht, lächelt; kein Kostüm.',
  'mann-lang': 'Echter Mann, groß und dünn: realistische Proportionen, Alltagskleidung (Hemd, Jeans); kein Kostüm.',
  'opa-bauch': 'Echter Opa mit rundem Bauch und Gehstock: graue Haare, Strickjacke, Hose; realistische Proportionen.',
  'maedchen-rollstuhl': 'Echtes Mädchen im Rollstuhl: T-Shirt und Hose, Hände an den Rädern, fröhlich; realistische Proportionen.',
  'frau-kraeftig': 'Echte kräftige Frau mit kurzen Haaren: Sportjacke und Hose, breite Schultern; realistische Proportionen, kein Kostüm.',
  'junge-brille': 'Echter kleiner Junge mit Brille: Pullover, Hose, Turnschuhe; realistische Proportionen.',
  modepuppe: 'Spielzeug, kein Mensch: Modepuppe aus Plastik mit sichtbarem Gelenk am Hals, steht auf einem runden Puppenständer, Beine viel länger als der Oberkörper, glänzende Plastikhaut, Kleid.',
  actionfigur: 'Spielzeug, kein Mensch: Actionfigur aus Plastik mit sichtbaren Gelenken (Schultern, Ellbogen, Knie), riesige Muskeln, steht auf einem Sockel in einer Blisterpackung (Karton mit Klarsichtfenster); Hose und Shirt.',
  'comic-heldin': 'Ausgedacht, gezeichnet: Comic-Heldin im Comic-Stil mit dicken schwarzen Konturen, fliegt waagerecht in der Luft mit wehendem Umhang, eine Sprechblase, Bewegungsstriche, Superheldinnen-Anzug (ganz bekleidet), unmöglich schmale Taille.',
};
// L3: Mila and her doll (read aloud), ja / nein
const MILA_STORY = 'Mila hat eine Modepuppe mit ganz dünnen, langen Beinen. Mila sagt: „Ich will auch so aussehen wie meine Puppe.“ Papa sagt: „Die Puppe ist ausgedacht. Kein echter Mensch hat solche Beine. Auch Comic-Helden mit riesigen Muskeln sind ausgedacht. Schau dir die Kinder im Kindergarten an: Jedes ist anders, groß oder klein, dünn oder rund. Und alle sind gut so.“ Am Nachmittag rennt Mila mit Ben um die Wette. Ben hat einen runden Bauch und rennt am schnellsten. Mila denkt: „Mein Körper kann rennen, springen und klettern. Ich bin gut, so wie ich bin.“';
const MILA = [
  { say: 'Die Puppe ist ausgedacht. Kein echter Mensch hat solche Beine.', yes: true },
  { say: 'Mila ist gut, so wie sie ist.', yes: true },
  { say: 'Jeder Körper ist anders, und das ist gut so.', yes: true },
  { say: 'Mila muss so dünn werden wie ihre Puppe.', yes: false },
  { say: 'Jeder Mensch bekommt Muskeln wie ein Comic-Held.', yes: false },
  { say: 'Nur dünne Kinder können schnell rennen.', yes: false },
];
module.exports = { THINGS, ART, MAPS, MISSING, REAL, MADE, SLOT_BRIEF, MILA_STORY, MILA };
