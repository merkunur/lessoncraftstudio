/**
 * lit-de-c2-k.js — the pictures and situations of the Kita/Vorschule and Klasse-1 pages of Batch DE-LIT-C2 (2026-12-17;
 * types/_shared/lit-de-c2-k.js). Pictures: 'theme/noun' = a colour library picture named by the German word;
 * '@noun' = an accepted page drawing (theme sachunterricht; the 20 drawings of this batch accepted 2026-12-17); 'svg:<key>' = a
 * drawing in code. No slot is left (the gate refuses one). The adult reads every situation aloud.
 */
'use strict';

/* K-777 Stadt oder Land */
const CITY = [['vehicles/taxi', 'Taxi'], ['@hochhaus', 'Hochhaus'], ['@strassenbahn', 'Straßenbahn'], ['svg:ampel', 'Ampel']];
const COUNTRY = [['vehicles/tractor', 'Traktor'], ['farm animals/cow', 'Kuh'], ['animals/sheep', 'Schaf'], ['farm animals/chicken', 'Huhn'], ['animals/pig', 'Schwein'], ['@maehdrescher', 'Mähdrescher']];

/* K-778 Gut für morgen */
const EARTH = [['@wasserhahn-zudrehen', 1, 'Ein Kind dreht den Wasserhahn zu.'], ['@hahn-reparieren', 1, 'Ein Mann repariert den tropfenden Wasserhahn.'], ['@putzmittel-sparsam', 1, 'Jemand nimmt nur ein bisschen Putzmittel.'], ['@solaranlage', 1, 'Auf dem Dach macht die Sonne Strom.'], ['@windrad', 1, 'Das Windrad macht Strom aus Wind.'],
  ['@muell-am-bach', 0, 'Ein Kind wirft Müll in den Bach.'], ['@oel-in-den-abfluss', 0, 'Jemand kippt Öl in den Abfluss.'], ['@strasse-mit-abgasen', 0, 'Viele Autos machen dreckige Luft.'], ['@farbreste-ausguss', 0, 'Jemand gießt Farbe in den Ausguss.']];

/* K-779 Essen aus aller Welt: the food, what you eat it with, two things that do not work */
const FOOD_TOOLS = [
  { food: '@suppe', name: 'Suppe', r: ['around the house/spoon', 'Löffel'], w: [['around the house/fork', 'Gabel'], ['around the house/knife', 'Messer']] },
  { food: '@schale-reis', name: 'Reis in der Schale', world: true, r: ['@staebchen', 'Stäbchen'], w: [['around the house/knife', 'Messer'], ['around the house/cup', 'Tasse']] },
  { food: 'bakery/pretzel', name: 'Brezel', r: ['body parts/hand', 'Hand'], w: [['around the house/spoon', 'Löffel'], ['around the house/cup', 'Tasse']] },
  { food: '@spaghetti', name: 'Spaghetti', r: ['around the house/fork', 'Gabel'], w: [['around the house/cup', 'Tasse'], ['around the house/knife', 'Messer']] },
];
const FOOD_LANDS = [['bakery/pretzel', 'Brezel', 'Deutschland'], ['At the Supermarket/pizza', 'Pizza', 'Italien'], ['At the Supermarket/rice', 'Reis', 'China und Japan']];

/* K-780 Besondere Orte */
const PLACES = [['@kirche', 'Kirche', 'Hier beten Christen. Oft läuten hier die Glocken.'], ['@moske', 'Moschee', 'Hier beten Muslime. Vom Minarett aus wird zum Gebet gerufen.'], ['@synagoge', 'Synagoge', 'Hier beten Juden. Hier wird aus der Tora gelesen.']];
// the sign of the place (fix round 2026-12-17: the Chanukka-Leuchter is a thing for the home, the Davidstern is the sign
// of the synagogue), and what people do there (the teacher page of level 3)
const PLACE_SIGNS = [['christmas/bell', 'Glocke', 'Kirche', 'eine Glocke'], ['svg:davidstern', 'Davidstern', 'Synagoge', 'ein Davidstern'], ['@minarett', 'Minarett', 'Moschee', 'ein Minarett']];
const PLACE_DO = 'In der Kirche, der Moschee und der Synagoge beten Menschen, singen, hören zu, feiern Feste und treffen sich.';

/* K-781 Planen, zählen, messen: the children of the picnic are girls and boys */
const PICNIC = [['toys/girl', 'Kind'], ['around the house/cup', 'Becher'], ['around the house/plate', 'Teller']];
const PICNIC_KIDS = ['toys/girl', 'classroom/student'];

/* K-782 Bildzeichen: the label picture of a box and the things that belong in it */
const BOXES = [
  { label: ['classroom/crayon', 'Basteln'], items: [['around the house/pencil', 'Bleistift'], ['around the house/brush', 'Pinsel'], ['classroom/glue', 'Kleber']] },
  { label: ['4th of July/drum', 'Musik'], items: [['activities/guitar', 'Gitarre'], ['music/xylophone', 'Xylophon'], ['music/flute', 'Flöte'], ['music/trumpet', 'Trompete']] },
  { label: ['around the house/cup', 'Küche'], items: [['around the house/plate', 'Teller'], ['around the house/bowl', 'Schüssel'], ['around the house/fork', 'Gabel'], ['around the house/spoon', 'Löffel']] },
  { label: ['clothing/jacket', 'Garderobe'], items: [['clothing/coat', 'Mantel'], ['accessories/beanie', 'Mütze'], ['accessories/scarf', 'Schal'], ['accessories/backpack', 'Rucksack']] },
];

/* K-783 Von oben: the thing from the side (library) and its top view (drawn in the colours of the library picture; the
   plate is drawn from above in the library, so the pot takes its place) */
const TOPS = [['around the house/cup', 'Tasse', 'tasse'], ['toys/ball', 'Ball', 'ball'], ['vehicles/car', 'Auto', 'auto'], ['around the house/table', 'Tisch', 'tisch'], ['around the house/pot', 'Topf', 'topf'], ['around the house/bed', 'Bett', 'bett']];

/* K-784 Instrumente bauen */
const BUILD = [
  { inst: ['4th of July/drum', 'Trommel'], ask: 'Worauf kannst du trommeln wie auf einer Trommel?', r: ['around the house/pot', 'Topf'], w: [['accessories/sock', 'Socke'], ['around the house/cushion', 'Kissen']] },
  { inst: ['@rassel', 'Rassel'], ask: 'Was kommt in die Dose, damit sie rasselt?', r: ['At the Supermarket/rice', 'Reis'], w: [['At the Supermarket/water', 'Wasser'], ['around the house/cushion', 'Kissen']] },
  { inst: ['activities/guitar', 'Gitarre'], ask: 'Was spannst du über die Schachtel für eine Gitarre?', r: ['@gummibaender', 'Gummibänder'], w: [['around the house/spoon', 'Löffel'], ['fruits/pear', 'Birne']] },
  { inst: ['music/xylophone', 'Flaschen-Xylophon'], ask: 'Was füllst du in die Flaschen, damit sie wie ein Xylophon klingen?', r: ['At the Supermarket/water', 'Wasser'], w: [['accessories/sock', 'Socke'], ['fruits/pear', 'Birne']] },
];
/* K-784 level 3: a thick and a thin rubber band over a box; the thick one sounds lower (tiefer), the thin one higher */
const BANDS = { tiefer: 'dick', höher: 'dünn' };

/* K-785 Große Fragen: questions to wonder about, never a question with a fact for its answer (fix round 2026-12-17) */
const BIG_Q = ['Was ist Glück?', 'Wo war ich, bevor ich geboren wurde?', 'Was ist ein guter Freund?', 'Können Tiere denken?', 'Was ist schön?', 'Was macht mich froh?', 'Was ist Zeit?', 'Ist es schlimm, Angst zu haben?', 'Darf man manchmal schummeln?', 'Warum sind Menschen verschieden?'];
const BIG_YN = ['Können Tiere traurig sein?', 'Darf man auch mal wütend sein?', 'Ist Teilen immer gut?', 'Kann ein Kuscheltier ein Freund sein?'];

/* K-786 Helfen */
const NEED_HELP = [
  { ask: 'Wer braucht Hilfe?', r: ['@kind-hingefallen', 'das Kind, das hingefallen ist'], w: [['@situation-freunde-spielen', 'Kinder, die zusammen spielen'], ['activities/reading', 'ein Kind, das ein Buch liest']] },
  { ask: 'Was braucht der Hund im Tierheim?', r: ['@futtersack', 'Futter'], w: [['christmas/candle', 'Kerze'], ['accessories/sunglasses', 'Sonnenbrille']] },
  { ask: 'Was hilft, wenn ein Spielzeug kaputt ist?', r: ['classroom/glue', 'Kleber'], w: [['fruits/pear', 'Birne'], ['accessories/sock', 'Socke']] },
];

/* K-787 Erst fragen! (1 = das darfst du allein, 0 = erst einen Erwachsenen fragen) */
const ASK_FIRST = [['classroom/book', 1, 'Du schaust dir ein Bilderbuch an.'], ['@foto-verschicken', 0, 'Du willst ein Foto von dir verschicken.'], ['classroom/tablet', 0, 'Ein Spiel auf dem Tablet fragt nach deinem Namen.'],
  ['@telefon-vev', 1, 'Du telefonierst mit Oma, und Mama ist dabei.'], ['classroom/computer', 0, 'Du willst im Internet etwas kaufen.'], ['@hoerspiel', 1, 'Du hörst ein Hörspiel.'], ['@tablet-klick', 0, 'Auf dem Tablet blinkt: „Klick hier!“'], ['@kopfhoerer-leise', 1, 'Du hörst leise Musik mit Kopfhörern.']];

/* K-788 Meine Lieblingsmedien: heads (book = lesen und anschauen, radio = hören, television = Bildschirm) */
const MEDIA_HEADS = [['classroom/book', 'Lesen'], ['@radio', 'Hören'], ['around the house/television', 'Bildschirm']];
const MEDIA = [['@kinderzeitschrift', 'Kinderzeitschrift', 0], ['post office/letter', 'Brief', 0], ['@hoerspiel', 'Hörspiel', 1], ['@kopfhoerer-leise', 'Kopfhörer', 1], ['classroom/tablet', 'Tablet', 2], ['classroom/computer', 'Computer', 2]];

/* G1-963 Bild, Zahl oder Buchstabe? (no O/0, S/5, B/8, I/1, Z/2 look-alikes) */
const LETTERS = ['A', 'M', 'R', 'T', 'b', 'e', 'm', 't', 'K', 'F'];
const DIGITS = ['3', '4', '6', '7', '9'];
const PICS = [['toys/ball', 'Ball'], ['fruits/apple', 'Apfel'], ['animals/cat', 'Katze'], ['vehicles/car', 'Auto'], ['animals/dog', 'Hund']];
const WORDS1 = ['Oma', 'Ball', 'Hut', 'Mama', 'Eis', 'Tor'];

/* G1-964 So sitze ich, so halte ich den Stift (1 = so ist es gut) */
const POSTURE1 = [['@sitzen-gut', 1, 'Das Kind sitzt gerade, der Rücken ist am Stuhl.'], ['@sitzen-schief', 0, 'Das Kind liegt halb auf dem Tisch.'],
  ['@stift-gut', 1, 'Der Stift liegt locker zwischen Daumen, Zeige- und Mittelfinger.'], ['@stift-faust', 0, 'Das Kind hält den Stift in der Faust.'],
  ['@fuesse-gut', 1, 'Beide Füße stehen flach auf dem Boden.'], ['@fuesse-baumeln', 0, 'Die Füße baumeln in der Luft.']];

/* G1-965 Häufige Wörter */
const FIND = [['und', ['uns', 'um']], ['ist', ['isst', 'es']], ['die', ['dir', 'der']], ['ich', ['ach', 'ick']], ['mit', ['mir', 'wit']], ['auf', ['aus', 'ruf']], ['wir', ['mir', 'wer']], ['ein', ['nie', 'eis']], ['das', ['was', 'bas']], ['nicht', ['dicht', 'nichts']]];
const CLOZE = [['Ich ___ müde.', 'bin', ['bist', 'ist']], ['Du ___ mein Freund.', 'bist', ['bin', 'sind']], ['Lena ___ einen Hund.', 'hat', ['habe', 'haben']], ['Wir ___ in der Schule.', 'sind', ['ist', 'bin']], ['Der Ball ___ rot.', 'ist', ['bin', 'sind']],
  ['Ich spiele ___ Tim.', 'mit', ['mir', 'mich']], ['Das Buch liegt ___ dem Tisch.', 'auf', ['aus', 'ab']], ['Ich mag Äpfel ___ Birnen.', 'und', ['uns', 'um']], ['Wir gehen ___ den Park.', 'in', ['im', 'ins']], ['Mama ___ Papa kochen.', 'und', ['um', 'uns']]];
const SPELL3 = [['nämlich', ['nähmlich', 'nemlich']], ['wieder', ['wiedar', 'wiedr']], ['vielleicht', ['fielleicht', 'vieleicht']], ['vor', ['for', 'vohr']], ['von', ['fon', 'vonn']], ['ihr', ['ier', 'ir']], ['ihm', ['iem', 'ihhm']], ['Vater', ['Fater', 'Vata']], ['Vogel', ['Fogel', 'Vogl']], ['immer', ['imer', 'imma']], ['dann', ['dan', 'dahn']], ['viel', ['vil', 'vihl']]];

/* G1-965 level 3: Merkwörter for the read – cover – write – check rows */
const COVER3 = ['viel', 'immer', 'Vogel', 'Vater', 'vier', 'von', 'vor', 'nämlich'];

module.exports = { COVER3, CITY, COUNTRY, EARTH, FOOD_TOOLS, FOOD_LANDS, PLACES, PLACE_SIGNS, PLACE_DO, PICNIC, PICNIC_KIDS, BANDS, BOXES, TOPS, BUILD, BIG_Q, BIG_YN, NEED_HELP, ASK_FIRST, MEDIA_HEADS, MEDIA, LETTERS, DIGITS, PICS, WORDS1, POSTURE1, FIND, CLOZE, SPELL3 };
