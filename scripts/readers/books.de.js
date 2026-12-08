'use strict';
/**
 * Die deutschen Lesehefte (Daily Teaching System, Part 8.4): the German readers, written in German for German
 * Klasse 1 (never translated from the English books). Pilot of 12 (2026-12-09): 5 Erstlesebücher and 7 Bilderlesebücher.
 *
 *   first   Erstlesebücher: every word is readable at the book's STUFE (scope.de.js: Silbenmethode, Anlauttabelle) or a
 *           Merkwort of the stage. No picture on the text pages: the child reads and draws. From stage 8 on a page
 *           has two sentences.
 *   theme   Bilderlesebücher (Lesestufe A to C): one library picture a page; the adult NAMES THE PICTURES with the child
 *           before reading; the rest is the level's sight words and words readable by then. `newWords` (three at
 *           most) are read together first.
 *
 * One sheet folded twice: a cover and three pages. " | " marks the line break on the printed page. `talk` = questions
 * for the adult after reading; `note` = the line for the teacher. Names are one character across the series: Lea and
 * Leo are siblings, Nina their little sister; Lena and Tim are friends; Mio is Opa's cat.
 * Checked by `node scripts/readers/gate.de.js`: a book with a word its stage has not taught does not build.
 */
const pic = (theme, noun, ...words) => ({ theme, noun, words });
module.exports = [
  // ── Erstlesebücher ──
  { id: 'esel-und-lama', series: 'first', stage: 4, title: 'Esel und Lama',
    pages: ['Das ist Lea. | Das ist Leo.', 'Das ist der Esel. | Das ist das Lama.', 'Das Lama ist rosa! | Der Esel ist lila!'],
    talk: ['Welche Tiere kommen im Heft vor?', 'Welche Farbe hat das Lama, welche der Esel?', 'Welche Farbe würdest du einem Tier geben?'],
    note: 'Neu in diesem Heft: e und r, die Merkwörter der, die, das. Silben schwingen: Ro-sa, E-sel, La-ma. Auf der letzten Seite malt das Kind ein rosa Lama und einen lila Esel; ein lustiges Bild ist hier richtig, wenn die Farben stimmen.' },
  { id: 'ich-male', series: 'first', stage: 5, title: 'Ich male',
    pages: ['Ich male Mama.', 'Ich male Oma | und Nina.', 'Ich male uns alle!'],
    talk: ['Wen malt das Kind zuerst?', 'Wer ist auf dem letzten Bild?', 'Wen würdest du malen?'],
    note: 'Neu in diesem Heft: u und n, das Merkwort ich. Nina ist die kleine Schwester. „male“ zuerst in Silben lesen: ma-le. Auf der letzten Seite malt das Kind seine eigene Familie.' },
  { id: 'ein-eis', series: 'first', stage: 6, title: 'Ein Eis',
    pages: ['Lena isst ein Eis. | Tim isst ein Eis.', 'Leo isst nicht mit. | Leo ist allein.', 'Oma ist nett. | Leo isst ein Eis!'],
    talk: ['Wer isst ein Eis?', 'Wie fühlt sich Leo auf Seite 3?', 'Was meinst du: Warum hat Leo am Ende ein Eis? Wann hat dir schon einmal jemand geholfen?'],
    note: 'Neu in diesem Heft: t und ei, das Merkwort nicht. ei ist ein Laut, kein e und i: Eis, ein, al-lein. „isst“ (von essen) und „ist“ klingen gleich, schreiben sich aber anders: die beiden Wörter nebeneinander zeigen.' },
  { id: 'wo-ist-der-hut', series: 'first', stage: 8, title: 'Wo ist der Hut?',
    pages: ['Der Wind ist wild. | Wo ist Omas Hut?', 'Ist der Hut im Wasser? | Nein, nur ein Ast!', 'Der Hund hat den Hut. | So ein feiner Hund!'],
    talk: ['Was macht der Wind mit Omas Hut?', 'Wo ist der Hut nicht?', 'Wer findet den Hut? Was hast du schon einmal gesucht?'],
    note: 'Neu in diesem Heft: w und d. Am Wortende klingt d wie t: Hund, Wind, wild. Liest das Kind „Hun-d“, das Wort noch einmal so sprechen lassen, wie man es sagt. Ab jetzt hat jede Seite zwei Sätze: erst einen Satz lesen, dann über ihn sprechen.' },
  { id: 'opa-baut', series: 'first', stage: 10, title: 'Opa baut',
    pages: ['Opa baut ein Haus. | Tim baut mit.', 'Das Haus ist | aus Pappe. | Tim malt es bunt.', 'Wer will ins Haus? | Kater Mio!'],
    talk: ['Was bauen Opa und Tim?', 'Woraus ist das Haus?', 'Für wen ist das Haus? Was würdest du bauen?'],
    note: 'Neu in diesem Heft: k und b (au und p schon aus Stufe 9). Pappe kennen die Kinder vom Karton: vorher einen Pappkarton zeigen. Die Pointe steht auf der letzten Seite: Das Haus ist für Kater Mio.' },
  // ── Bilderlesebücher ──
  { id: 'im-zoo', series: 'theme', level: 'A', title: 'Im Zoo', newWords: ['Zoo'],
    cover: pic('zoo animals', 'lion'),
    pics: [pic('zoo animals', 'lion', 'Löwen'), pic('zoo animals', 'giraffe', 'Giraffe'), pic('zoo animals', 'zebra', 'Zebra')],
    pages: ['Ich sehe einen Löwen.', 'Ich sehe eine Giraffe.', 'Ich sehe ein Zebra.'],
    talk: ['Welche Tiere sieht das Kind im Zoo?', 'Welches Tier hat Streifen?', 'Welches Tier möchtest du im Zoo sehen?'],
    note: 'Vor dem Lesen die Bilder benennen: der Löwe (im Heft: einen Löwen), die Giraffe, das Zebra; dann das neue Wort Zoo zusammen lesen. Einen, eine, ein: Das Wort vor dem Tier ändert sich mit dem Tier. Das Kind liest es nur, erklären muss es das nicht.' },
  { id: 'ich-esse-obst', series: 'theme', level: 'A', title: 'Ich esse Obst', newWords: ['Obst'],
    cover: pic('fruits', 'apple'),
    pics: [pic('fruits', 'apple', 'Apfel'), pic('fruits', 'banana', 'Banane'), pic('fruits', 'pear', 'Birne')],
    pages: ['Ich esse einen Apfel.', 'Ich esse eine Banane.', 'Und ich esse | eine Birne!'],
    talk: ['Was isst das Kind?', 'Welches Obst ist lang und krumm?', 'Welches Obst isst du am liebsten?'],
    note: 'Vor dem Lesen die Bilder benennen (ein Apfel, eine Banane, eine Birne) und das neue Wort Obst zusammen lesen. Einen, eine: das Wort vor dem Obst ändert sich mit dem Obst. Der Satz wiederholt sich; auf der letzten Seite kommt „Und“ dazu: mit dem Finger unter jedem Wort lesen.' },
  { id: 'mein-spielzeug', series: 'theme', level: 'A', title: 'Mein Spielzeug', newWords: ['Spielzeug'],
    cover: pic('toys', 'ball'),
    pics: [pic('toys', 'ball', 'Ball'), pic('toys', 'teddy_bear', 'Teddy'), pic('toys', 'kite', 'Drachen')],
    pages: ['Das ist mein Ball.', 'Das ist mein Teddy.', 'Das ist mein Drachen.'],
    talk: ['Was gehört dem Kind?', 'Wo lässt man einen Drachen steigen?', 'Was ist dein liebstes Spielzeug?'],
    note: 'Vor dem Lesen die Bilder benennen und das neue Wort Spielzeug zusammen lesen. Drachen ist hier der Drachen zum Steigenlassen, kein Fabeltier: kurz darüber sprechen.' },
  { id: 'auf-dem-bauernhof', series: 'theme', level: 'B', title: 'Auf dem Bauernhof', newWords: ['Bauernhof'],
    cover: pic('farm animals', 'pig'),
    pics: [pic('farm animals', 'pig', 'Schwein'), pic('farm animals', 'sheep', 'Schaf'), pic('farm animals', 'horse', 'Pferd')],
    pages: ['Hier ist das Schwein.', 'Hier ist das Schaf.', 'Und das Pferd | ist auch hier!'],
    talk: ['Welche Tiere leben auf dem Bauernhof?', 'Welches Tier gibt uns Wolle?', 'Welches Tier vom Bauernhof kennst du noch?'],
    note: 'Vor dem Lesen die Bilder benennen und das neue Wort Bauernhof zusammen lesen (Bau-ern-hof). Die letzte Seite bricht das Muster: „auch“ und „Und“ zeigen, dass noch ein Tier dazukommt.' },
  { id: 'wer-kann-das', series: 'theme', level: 'B', title: 'Wer kann das?',
    cover: pic('pets', 'dog'),
    pics: [pic('pets', 'dog', 'Hund'), pic('farm animals', 'duck', 'Ente'), pic('zoo animals', 'cheetah', 'Gepard')],
    pages: ['Der Hund kann bellen.', 'Die Ente | kann schwimmen.', 'Der Gepard kann | schnell rennen.'],
    talk: ['Was kann der Hund? Was kann die Ente?', 'Welches Tier ist sehr schnell?', 'Was kannst du gut?'],
    note: 'Vor dem Lesen die Bilder benennen; der Gepard ist das schnellste Tier an Land. Am Satzende steht jeweils ein Tunwort (bellen, schwimmen, rennen): Nach dem Lesen kann das Kind es vormachen.' },
  { id: 'wer-frisst-was', series: 'theme', level: 'C', title: 'Wer frisst was?',
    cover: pic('zoo animals', 'monkey'),
    pics: [pic('zoo animals', 'monkey', 'Affe'), pic('zoo animals', 'giraffe', 'Giraffe'), Object.assign(pic('zoo animals', 'panda', 'Panda'), { bw: 'animals bw 5' })],
    pages: ['Der Affe frisst | gern Bananen.', 'Die Giraffe | frisst Blätter.', 'Der Panda frisst | Bambus. | Er frisst | den ganzen Tag.'],
    talk: ['Was frisst der Affe?', 'Was frisst die Giraffe?', 'Was isst du am liebsten?'],
    note: 'Ein kleines Sachheft. Vor dem Lesen die Bilder benennen. Tiere fressen, Menschen essen: das Wort „frisst“ zeigt, dass es um Tiere geht. Bambus ist eine Pflanze mit hohen, harten Halmen.' },
  { id: 'heute-regnet-es', series: 'theme', level: 'C', title: 'Heute regnet es',
    cover: pic('weather', 'umbrella'),
    pics: [pic('weather', 'umbrella', 'Schirm'), pic('weather', 'rain_boots', 'Gummistiefel'), pic('weather', 'puddle', 'Pfütze')],
    pages: ['Es regnet. | Ich habe einen Schirm.', 'Ich habe | auch Gummistiefel.', 'Da ist eine Pfütze! | Ich patsche rein.'],
    talk: ['Was nimmt das Kind mit, wenn es regnet?', 'Was macht das Kind an der Pfütze?', 'Was machst du gern, wenn es regnet?'],
    note: 'Vor dem Lesen die Bilder benennen: der Schirm, die Gummistiefel, die Pfütze. „patschen“ heißt, mit den Füßen in eine Pfütze springen, sodass es spritzt: vormachen lassen.' },
];
