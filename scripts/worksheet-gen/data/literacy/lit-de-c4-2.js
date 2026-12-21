/**
 * lit-de-c4-2.js — words, texts and facts of the Klasse-2 pages of Batch DE-LIT-C4 (2026-12-17). Every closed item has
 * ONE right answer: the wrong options come from another category or are clearly not what the item asks.
 */
'use strict';

// G2-916 talking about my learning: 0 kann ich schon · 1 übe ich noch · 2 hat geholfen (the sentence form decides)
const LEARN = [
  // at most three of the five rows of a column carry its signal word (schon, noch, geholfen); the others say it in
  // other words, and every page holds at least one of them (sortRows plain), so the child reads the meaning
  ['Ich lese schon ganze Sätze ohne Hilfe.', 0], ['Ich schreibe alle Buchstaben sicher und gut lesbar.', 0], ['Ich finde schon schnell Reimwörter.', 0], ['Ich schreibe meine Lernwörter fehlerfrei ab.', 0], ['Ich kann eine Geschichte schon in der richtigen Reihenfolge erzählen.', 0],
  ['Beim Abschreiben vergesse ich noch Buchstaben.', 1], ['Lange Wörter lese ich noch langsam.', 1], ['Die Groß- und Kleinschreibung fällt mir schwer.', 1], ['Ich verwechsle oft b und d.', 1], ['Beim Vorlesen stocke ich noch.', 1],
  ['Die Wörterkartei hat mir beim Üben geholfen.', 2], ['Mein Lesepartner hat mir beim Vorlesen geholfen.', 2], ['Bei langen Wörtern war das Silbenschwingen eine große Hilfe.', 2], ['Das Hörbuch war eine gute Hilfe, um die Geschichte zu verstehen.', 2], ['Das Lernspiel hat mir geholfen, die Buchstaben zu üben.', 2],
];
const LEARN_COLS = ['kann ich schon', 'übe ich noch', 'hat geholfen'];
// the signal words of a sort: a row without one is read for its meaning (the gate holds each bank to ≤ 60 % signalled)
const SIGNALS = { LEARN: { re: /\b(schon|noch|geholfen)\b/i, cols: [0, 1, 2] } };
const WAYS = [
  ['Ich verwechsle oft b und d.', 'Ich übe mit Karten für b und d.', ['Ich lese einfach immer schneller weiter.', 'Ich lasse b und d einfach weg.']],
  ['Lange Wörter lese ich noch langsam.', 'Ich schwinge die Silben mit.', ['Ich lese nur noch ganz kurze Wörter.', 'Ich rate das Wort nach dem Anfang.']],
  ['Beim Abschreiben vergesse ich Buchstaben.', 'Ich vergleiche jedes Wort Buchstabe für Buchstabe.', ['Ich schreibe ganz schnell, dann bin ich früher fertig.', 'Ich lasse die schweren Wörter einfach weg.']],
  ['Ich kann meine Lernwörter noch nicht sicher schreiben.', 'Ich übe jeden Tag mit der Wörterkartei.', ['Ich schreibe sie nur einmal ab und lege sie weg.', 'Ich schaue sie nicht mehr an.']],
  ['Beim Vorlesen stocke ich.', 'Ich lese den Text vorher mit meinem Lesepartner.', ['Ich lese den Text zum ersten Mal vor der ganzen Klasse.', 'Ich lese nur die Überschrift.']],
  ['Ich verstehe eine Geschichte nicht.', 'Ich lese sie noch einmal oder höre sie als Hörbuch.', ['Ich lese nur die Überschrift und rate den Rest.', 'Ich blättere schnell weiter zur nächsten Geschichte.']],
];
const MAP2 = ['Ich lese flüssig vor.', 'Ich schreibe meine Lernwörter richtig.', 'Ich schreibe gut lesbar.', 'Ich erzähle in der richtigen Reihenfolge.', 'Ich finde Nomen und Verben.', 'Ich höre gut zu.'];

// G2-917 my practice plan
const KIDS = ['Mia', 'Ben', 'Lina', 'Emil', 'Ida', 'Noah'];
const GOALS = [
  ['Ich will meine Lernwörter sicher schreiben.', 'mit der Wörterkartei', ['mit dem dicken Malbuch', 'mit der bunten Knete'], ['{n} von 10 Lernwörtern richtig geschrieben.', 'Wie viele von 10 Lernwörtern hat {kid} am Ende noch nicht richtig geschrieben?']],
  ['Ich will flüssiger vorlesen.', 'mit meinem Lesepartner', ['mit der spitzen Bastelschere', 'mit dem Malbuch'], ['{n} von 10 Sätzen ohne Stocken gelesen.', 'Wie viele von 10 Sätzen hat {kid} am Ende noch nicht ohne Stocken gelesen?']],
  ['Ich will Silben schneller erkennen.', 'mit dem Silben-Lernspiel', ['mit dem langen Holzlineal', 'mit der Knete'], ['{n} von 10 Silbenkarten richtig gelesen.', 'Wie viele von 10 Silbenkarten hat {kid} am Ende noch nicht richtig gelesen?']],
  ['Ich will eine lange Geschichte gut verstehen.', 'mit dem Hörbuch zum Buch', ['mit dem langen Holzlineal', 'mit der spitzen Bastelschere'], ['{n} von 10 Fragen zur Geschichte richtig beantwortet.', 'Wie viele von 10 Fragen hat {kid} am Ende noch nicht richtig beantwortet?']],
];
const DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr'];
const COPY_WORDS = ['Hund', 'Maus', 'Garten', 'Wolke', 'Tisch', 'Blume', 'Fenster', 'Apfel', 'Schule', 'Vogel', 'Sonne', 'Stuhl', 'Kinder', 'Wasser'];

// G2-918 feedback: 0 Lob · 1 Tipp · 2 verletzend
const FB = [
  ['Du hast ganz deutlich gesprochen.', 0], ['Dein Bild hat gut zu deinem Vortrag gepasst.', 0], ['Mir hat gefallen, dass du uns angeschaut hast.', 0], ['Deine Geschichte war spannend.', 0],
  ['Sprich beim nächsten Mal etwas lauter.', 1], ['Zeig das Bild ein bisschen länger.', 1], ['Du könntest am Anfang sagen, worum es geht.', 1], ['Lies langsamer, dann verstehen wir alles.', 1],
  ['Das war total langweilig.', 2], ['Du kannst das einfach nicht.', 2], ['So ein Quatsch!', 2], ['Das kann doch jeder.', 2],
];
const FB_COLS = ['Lob', 'Tipp', 'verletzend'];
const FB_ASK = [
  ['Wie bittest du um eine Rückmeldung?', 'Was hat dir gefallen, und hast du einen Tipp für mich?', ['Sag bloß nichts Schlechtes, sonst bin ich sauer auf dich!', 'Ich war doch gut, oder?']],
  ['Wie antwortest du auf einen Tipp?', 'Danke, das probiere ich beim nächsten Mal.', ['Das ist mir egal, ich mache es so wie immer.', 'Du kannst das auch nicht besser.']],
];
// stories with their parts; a page drops ONE part (wo | ende) or names no speaker (rede). Only the `wo` sentence says where
// the story plays (no place in the title or another sentence), so «Man erfährt, wo die Geschichte spielt» has one answer
const STORIES = [
  { wer: 'Ella und ihr Hund Bello gehen spazieren.', wo: 'Sie laufen durch den Stadtpark.', was: 'Plötzlich sieht Bello einen Ball und rennt hinterher.', rede: ['„Bello, komm sofort zurück!“, ruft Ella.', '„Komm sofort zurück!“'], ende: 'Zum Schluss bringt Bello den Ball zurück, und beide lachen.', titel: 'Bello und der Ball' },
  { wer: 'Tim findet eine kleine Katze.', wo: 'Sie sitzt unter einer Bank an der Bushaltestelle.', was: 'Die Katze miaut und zittert.', rede: ['„Ich nehme dich mit“, sagt Tim leise.', '„Ich nehme dich mit.“'], ende: 'Am Ende darf die Katze bei Tims Familie bleiben.', titel: 'Die kleine Katze' },
  { wer: 'Mila backt mit Opa einen Kuchen.', wo: 'In der kleinen Küche riecht es nach Zimt.', was: 'Auf einmal fällt die Schüssel mit dem Teig herunter.', rede: ['„Oh nein!“, ruft Mila.', '„Oh nein!“'], ende: 'Zum Schluss backen die beiden einfach Waffeln.', titel: 'Der Kuchen fällt' },
  { wer: 'Paul baut mit seiner Schwester eine Höhle.', wo: 'Sie bauen sie im Kinderzimmer aus Decken und Stühlen.', was: 'Da klingelt es, und Oma kommt zu Besuch.', rede: ['„Darf ich mit in die Höhle?“, fragt Oma.', '„Darf ich mit in die Höhle?“'], ende: 'Am Ende essen alle drei zusammen Kekse.', titel: 'Die Höhle' },
];
const STORY_CHECK = [['wer', 'Man erfährt, wer in der Geschichte vorkommt.'], ['wo', 'Man erfährt, wo die Geschichte spielt.'], ['rede', 'Man weiß bei der wörtlichen Rede, wer spricht.'], ['ende', 'Die Geschichte hat einen Schluss.']];
const STORY_TIP = { wo: 'Schreib dazu, wo die Geschichte spielt.', rede: 'Hier verstehe ich nicht, wer spricht. Schreib den Namen dazu.', ende: 'Schreib einen Schluss: Wie geht die Geschichte aus?' };
const WRITE_GOALS = ['Ich schreibe, wo es passiert.', 'Ich schreibe bei der wörtlichen Rede dazu, wer spricht.', 'Ich schreibe einen Schluss.', 'Ich benutze treffende Wörter statt „und dann“.'];

// G2-919 fair copy: {falsch|richtig} = a crossed-out word and its correction, [wort] = an inserted word
const MARKED = [
  'Der {hunt|Hund} bellt [laut].', 'Am {sontag|Sonntag} gehen wir [in den] Zoo.', 'Lea {spilt|spielt} mit [ihrer] Katze.', 'Wir {faren|fahren} morgen [mit dem Zug] nach Hamburg.',
  'Im Garten {blüt|blüht} eine [rote] Rose.', 'Opa {erzält|erzählt} uns eine [lustige] Geschichte.', 'Die Kinder {spilen|spielen} [auf dem Hof] Fangen.', 'Am Abend {ließt|liest} Papa [uns] ein Buch vor.',
  'Der {fogel|Vogel} baut [im Baum] ein Nest.', 'Nach der Schule {trinckt|trinkt} Ben [einen] Kakao.',
];
// level 3: two corrected words and one inserted word in every sentence
const MARKED3 = [
  'Der {hunt|Hund} {belt|bellt} [ganz] laut.', 'Am Sonntag {faren|fahren} wir [mit dem Rad] an den {see|See}.', 'Lea {spilt|spielt} mit ihrer {Kaze|Katze} [im Garten].',
  'Im {garten|Garten} {blüt|blüht} [heute] eine rote Rose.', 'Opa {erzält|erzählt} uns eine [lustige] {Geschichde|Geschichte}.', 'Nach der {schule|Schule} {trinckt|trinkt} Ben [einen warmen] Kakao.',
  'Die {kinder|Kinder} {spilen|spielen} [auf dem Hof] Fangen.', 'Am Abend {ließt|liest} Papa [uns] ein {buch|Buch} vor.',
];

// G2-920 practising learning words
const COPY_STEPS = ['Ich lese das Wort genau.', 'Ich merke mir das Wort.', 'Ich decke das Wort ab.', 'Ich schreibe das Wort auf.', 'Ich vergleiche Buchstabe für Buchstabe.'];
const LEARN_WORDS = ['Fahrrad', 'Blume', 'Kinder', 'Schule', 'Wasser', 'fahren', 'Tasche', 'spielen', 'Mutter', 'Zimmer', 'Vogel', 'Pferd', 'Bäume', 'Straße'];
const STRAT = { schwingen: ['Tomate', 'Banane', 'Rakete', 'Sofa', 'Limonade', 'Kino', 'Lama'], verlängern: ['Hund', 'Wald', 'Korb', 'Berg', 'Zwerg', 'Kind', 'Hemd', 'Pferd'], merken: ['Vogel', 'Vater', 'Uhr', 'Vase', 'Fuchs', 'Hexe', 'Vulkan'] };
const PD_RULES = [
  ['Wie geht das Partnerdiktat?', 'Der Partner diktiert, du schreibst, dann vergleicht ihr.', ['Du schreibst einfach alles aus dem Heft deines Partners ab.', 'Der Partner schreibt alles für dich, und du schaust nur zu.']],
  ['Was macht der Partner, wenn du einen Fehler machst?', 'Er sagt „Stopp“, und du verbesserst das Wort.', ['Er lacht dich aus und erzählt es der ganzen Klasse.', 'Er schreibt das richtige Wort schnell in dein Heft.']],
];
const MISTAKES = [['Hunt', 'Hund', ['Hundt']], ['Fahrat', 'Fahrrad', ['Fahrad']], ['Fogel', 'Vogel', ['Vohgel']], ['Schuhle', 'Schule', ['Schulle']], ['Kinda', 'Kinder', ['Kindr']], ['Wasa', 'Wasser', ['Waser']], ['Blumme', 'Blume', ['Bluhme']], ['Mutta', 'Mutter', ['Muter']]];

// G2-922 before reading: text type from heading and look (0 Geschichte · 1 Sachtext · 2 Tabelle)
const FORMS = [
  ['Als Paula den kleinen Drachen fand', 'An einem regnerischen Morgen ging Paula in den Wald …', 0], ['Der verschwundene Turnschuh', 'Leon suchte überall. Unter dem Bett, im Schrank …', 0], ['Fips, der mutige Igel', 'Eines Tages wollte Fips über die große Wiese …', 0],
  ['Wie lebt der Igel?', 'Igel sind Säugetiere. Sie fressen Käfer und Würmer …', 1], ['Warum fallen im Herbst die Blätter?', 'Im Herbst bekommen die Bäume weniger Licht …', 1], ['So wächst eine Bohne', 'Zuerst quillt die Bohne im Wasser auf …', 1],
  ['Unser Stundenplan', [['Mo', 'Deutsch'], ['Di', 'Mathe'], ['Mi', 'Sport']], 2], ['Das Wetter in dieser Woche', [['Mo', 'Sonne'], ['Di', 'Regen'], ['Mi', 'Wind']], 2], ['Bücherliste der Klasse 2b', [['Ida', 'Pippi'], ['Ben', 'Sams'], ['Ela', 'Urmel']], 2],
];
const FORM_COLS = ['Geschichte', 'Sachtext', 'Tabelle'];
const GUESS = [
  { h: 'Ein Igel im Garten', q: ['Was findet der Igel unter der Hecke?', 'einen Käfer', ['einen Apfel', 'eine Maus']], q2: ['Wann kommt der Igel in den Garten?', 'am Abend', ['am Morgen', 'am Mittag']], pic: 'forest creatures/hedgehog', r: 'Ein Igel sucht im Garten nach Futter.', w: ['Ein Junge spielt im Garten mit seinem Fußball.', 'Eine Katze fängt einen Fisch.'], text: 'Am Abend kommt ein Igel in den Garten. Er schnuppert unter der Hecke. Dort findet er einen dicken Käfer und frisst ihn auf.' },
  { h: 'Der Frosch im Teich', q: ['Wohin springt der Frosch?', 'ins Wasser', ['auf einen Baum', 'in die Hecke']], q2: ['Wo sitzt der Frosch?', 'auf einem Seerosenblatt', ['auf einem Stein', 'auf einem Ast']], pic: 'forest creatures/frog', r: 'Ein Frosch lebt in einem Teich.', w: ['Ein Hund springt über einen hohen Zaun.', 'Ein Vogel baut ein Nest.'], text: 'Im Teich sitzt ein grüner Frosch auf einem Seerosenblatt. Er quakt laut. Dann springt er platschend ins Wasser.' },
  { h: 'Die fleißige Biene', q: ['Was machen die Bienen aus dem Nektar?', 'Honig', ['Wachs', 'Zucker']], q2: ['Wo machen die Bienen den Honig?', 'im Stock', ['in der Blüte', 'im Gras']], pic: 'forest creatures/bee', r: 'Eine Biene sammelt Nektar an Blüten.', w: ['Ein Fuchs schläft im Winter in seinem Bau.', 'Ein Kind malt ein Bild.'], text: 'Die Biene fliegt von Blüte zu Blüte. Sie sammelt süßen Nektar. Daraus machen die Bienen im Stock Honig.' },
  { h: 'Der Specht klopft', q: ['Was sucht der Specht unter der Rinde?', 'Käfer', ['Nüsse', 'Samen']], q2: ['Womit klopft der Specht an den Baum?', 'mit dem Schnabel', ['mit den Füßen', 'mit den Flügeln']], pic: 'forest creatures/woodpecker', r: 'Ein Specht klopft an einen Baum.', w: ['Ein Hase hoppelt schnell über das Feld.', 'Ein Fisch schwimmt im Meer.'], text: 'Tock, tock, tock! Der Specht klopft mit seinem Schnabel an den Baumstamm. Er sucht Käfer unter der Rinde.' },
];
const QUIET = [['@buecherei', 'die Leseecke in der Bücherei'], ['@laerm', 'die Ecke, wo andere toben'], ['@lautsprecher-nah', 'der Platz neben der lauten Musik']];

// G2-923 unclear words: how = 0 the sentence explains it · 1 the picture shows it · 2 neither: ask
// ex = the words the text explains itself, with the words of the text that explain them (never only after a colon:
// «also», «das heißt», a sentence of its own); every text has two words of one way, so the ways are not one each
const UNCLEAR = [
  { t: 'Der Igel im Herbst', s: 'Igel sind Säugetiere. Im Herbst frisst der Igel viele Käfer und Regenwürmer. Dann hält er Winterschlaf, er schläft also den ganzen Winter lang. Sein Nest aus Laub nennt man Winterquartier.', pic: ['Things That Fly/beetle', 'Käfer'],
    words: [['Säugetiere', 2], ['Käfer', 1], ['Winterschlaf', 0], ['Winterquartier', 0]], ex: { Winterschlaf: 'er schläft also den ganzen Winter lang', Winterquartier: 'Sein Nest aus Laub nennt man Winterquartier' },
    mean: ['Winterschlaf', 'Er schläft den ganzen Winter.', ['Er spielt im Schnee.', 'Er baut sich ein Haus.']] },
  { t: 'Am Teich', s: 'Über dem Teich fliegt eine Libelle. Im Wasser schwimmt Laich, also viele kleine Froscheier. Am Ufer wächst dichtes Schilf. Der Teich ist ein Biotop.', pic: ['forest creatures/dragonfly', 'Libelle'],
    words: [['Libelle', 1], ['Laich', 0], ['Schilf', 2], ['Biotop', 2]], ex: { Laich: 'also viele kleine Froscheier' },
    mean: ['Laich', 'viele kleine Froscheier', ['ein großer Fisch', 'ein Stein im Wasser']] },
  { t: 'Beim Bäcker', s: 'In der Backstube, der Küche des Bäckers, ist es warm. Der Bäcker gibt Hefe in den Teig. Dann muss der Teig gehen. Das heißt, er wird größer und luftiger. Zum Schluss formt der Bäcker eine Brezel.', pic: ['bakery/pretzel', 'Brezel'],
    words: [['Backstube', 0], ['Hefe', 2], ['gehen', 0], ['Brezel', 1]], ex: { Backstube: 'der Küche des Bäckers', gehen: 'Das heißt, er wird größer und luftiger' },
    mean: ['gehen', 'Der Teig wird größer und luftiger.', ['Der Teig läuft weg.', 'Der Teig wird kalt.']] },
  { t: 'Im Wald', s: 'Ein Specht klopft an den Baum. Er sucht Käfer unter der Rinde. Die Rinde ist die feste Haut des Baumes. Der Förster kennt jeden Baum in seinem Revier.', pic: ['forest creatures/woodpecker', 'Specht'],
    words: [['Specht', 1], ['Rinde', 0], ['Förster', 2], ['Revier', 2]], ex: { Rinde: 'Die Rinde ist die feste Haut des Baumes' },
    mean: ['Rinde', 'die feste Haut des Baumes', ['ein Nest im Baum', 'ein Weg im Wald']] },
];
const UNCLEAR_COLS = ['aus dem Satz', 'aus dem Bild', 'ich frage nach'];

// G2-924 before and after: texts (sentences are the facts), Tom's notes are two of them, one sentence not in the text
// (no = TRUE facts the text does not tell: «steht nicht im Text» never means «is false»)
const FACTS = [
  { t: 'Der Igel', s: ['Igel haben viele Stacheln.', 'Igel jagen in der Nacht.', 'Igel fressen Käfer und Würmer.', 'Im Winter halten Igel Winterschlaf.', 'Ein Igel kann sich zu einer Kugel einrollen.'], no: ['Igel können gut schwimmen.', 'Igel haben eine kleine, spitze Schnauze.'] },
  { t: 'Die Biene', s: ['Bienen leben in einem Bienenstock.', 'Bienen sammeln Nektar aus Blüten.', 'Aus dem Nektar machen Bienen Honig.', 'Eine Biene hat sechs Beine.', 'Im Bienenstock lebt eine Königin.'], no: ['Bienen können stechen.', 'Bienen tanzen, um anderen Bienen Futter zu zeigen.'] },
  { t: 'Der Löwenzahn', s: ['Der Löwenzahn blüht gelb.', 'Aus der Blüte wird eine Pusteblume.', 'Der Wind trägt die Samen fort.', 'Die Blätter des Löwenzahns haben Zacken wie Zähne.', 'Kaninchen fressen gern Löwenzahn.'], no: ['Der Löwenzahn hat eine lange Wurzel.', 'Den Löwenzahn findet man oft auf Wiesen.'] },
  { t: 'Das Eichhörnchen', s: ['Eichhörnchen klettern sehr gut.', 'Im Herbst sammeln Eichhörnchen Nüsse.', 'Eichhörnchen verstecken Nüsse in der Erde.', 'Das Nest des Eichhörnchens heißt Kobel.', 'Der buschige Schwanz hilft dem Eichhörnchen beim Springen.'], no: ['Eichhörnchen fressen auch Pilze.', 'Eichhörnchen leben auch in Stadtparks.'] },
];
const HELPED = ['die Überschrift', 'die Bilder', 'Wörter markieren', 'noch einmal lesen'];

// G2-925 where do I find it
const SOURCE_Q = [
  ['Was bedeutet das Wort „Laich“?', 'im Kinderlexikon', ['auf dem Plakat zum Schulfest', 'auf dem Busfahrplan']],
  ['Wann beginnt das Schulfest?', 'auf dem Plakat zum Schulfest', ['im Kinderlexikon', 'im Sachbuch über Vögel']],
  ['Wie baut ein Vogel sein Nest?', 'im Sachbuch über Vögel', ['auf dem Plakat zum Schulfest', 'auf dem Busfahrplan']],
  ['Wie wird das Wetter morgen?', 'auf einer Kinderseite mit dem Wetterbericht', ['im Sachbuch über Dinosaurier', 'im Märchenbuch']],
  ['Wann fährt der Bus zum Schwimmbad?', 'auf dem Busfahrplan', ['im Märchenbuch', 'im Sachbuch über Wale']],
  ['Was fressen Dinosaurier?', 'im Sachbuch über Dinosaurier', ['auf dem Busfahrplan', 'auf dem Plakat zum Schulfest']],
];
const SOURCES = [
  { kind: 'Kinderlexikon', lines: ['Laich, der: die Eier von Fröschen, Kröten und Fischen.', 'Im Frühling findet man Laich im Teich.'], q: 'Von welchen Tieren ist Laich?', r: 'von Fröschen, Kröten und Fischen', w: ['von Vögeln und Hühnern', 'von Schlangen'] },
  { kind: 'Plakat', lines: ['Schulfest der Grundschule am Lindenweg', 'Freitag von 14 bis 17 Uhr', 'mit Flohmarkt und Kuchen'], q: 'Um wie viel Uhr beginnt das Schulfest?', r: 'um 14 Uhr', w: ['um 17 Uhr', 'um 12 Uhr'] },
  { kind: 'Busfahrplan', lines: ['Bus 7: Schule → Schwimmbad', 'ab 8.15 Uhr · 9.15 Uhr · 10.15 Uhr'], q: 'Wann fährt der erste Bus zum Schwimmbad?', r: 'um 8.15 Uhr', w: ['um 10.15 Uhr', 'um 7 Uhr'] },
  { kind: 'Kinderseite', lines: ['Das Wetter für morgen', 'Sonne und Wolken, 20 Grad, kein Regen'], q: 'Wie warm wird es morgen?', r: '20 Grad', w: ['2 Grad', '12 Grad'] },
];

// G2-926 everyday language and school language
const PAIRS = [
  ['Der hat das Ding da kaputt gemacht, echt jetzt.', 'Der Junge hat die Vase zerbrochen.'], ['Gib mal das da!', 'Gib mir bitte den Radiergummi.'], ['Ich hab das Dings da zu Hause vergessen, Mann.', 'Ich habe meinen Turnbeutel vergessen.'],
  ['Die macht da so was mit Papier.', 'Das Mädchen faltet einen Papierflieger.'], ['Und dann ham wir halt noch so voll lang gespielt.', 'Danach haben wir Fangen gespielt.'], ['Guck mal, das Teil da fliegt!', 'Schau, der Drachen fliegt hoch.'],
];
const PRECISE = [
  ['Der Junge ___ mit dem Lineal eine Linie.', 'zieht', ['backt', 'singt'], 'macht'], ['Mama ___ das Brot mit dem Messer.', 'schneidet', ['trinkt', 'telefoniert'], 'macht'], ['Lea ___ das Bild mit Buntstiften aus.', 'malt', ['fährt', 'kocht'], 'macht'],
  ['Opa ___ die Blumen mit der Gießkanne.', 'gießt', ['liest', 'zählt'], 'macht'], ['Ich schneide das Papier mit der ___.', 'Schere', ['Gabel', 'Bettdecke'], 'Ding'], ['Ich messe die Linie mit dem ___.', 'Lineal', ['Kissen', 'Löffel'], 'Ding'],
];
const SPOKEN = [
  ['Ähm, also, wir sind dann, äh, zum See gegangen, und dann und dann hat Ben so einen Frosch gefunden, voll groß!', 'Wir sind zum See gegangen. Dort hat Ben einen großen Frosch gefunden.', ['Ähm, wir sind zum See gegangen und dann und dann Frosch.', 'wir sind zum see gegangen und dann hat ben so einen großen frosch gefunden']],
  ['Also, äh, gestern, da war ich bei Oma, und die hat, ähm, Kuchen gebacken, so mit Äpfeln.', 'Gestern war ich bei Oma. Sie hat einen Apfelkuchen gebacken.', ['Gestern, äh, Oma, Kuchen mit Äpfeln.', 'gestern war ich bei oma und die hat einen leckeren apfelkuchen gebacken']],
  ['Und dann, ähm, ist der Ball, äh, so voll in die Pfütze geflogen, platsch!', 'Dann ist der Ball mit einem lauten Platsch in die Pfütze geflogen.', ['Und dann, ähm, Ball, Pfütze, platsch!', 'dann ist der ball so voll in die pfütze geflogen und es hat laut platsch gemacht']],
];

// G2-927 explaining with picture cards: each step follows from the one before (no two may swap)
const HOWTO = [
  { t: 'Pfannkuchen backen', s: [['Ich schlage zwei Eier in die Schüssel.', 'bakery/egg'], ['Ich verrühre die Eier mit Mehl und Milch zu einem Teig.', 'kitchen tools/whisk'], ['Ich gieße etwas Teig in die heiße Pfanne.', 'kitchen tools/frying_pan'], ['Ich wende den Pfannkuchen.', 'breakfast/pancake'], ['Ich lege den fertigen Pfannkuchen aus der Pfanne auf den Teller.', 'kitchen tools/plate']] },
  { t: 'Einen Brief schicken', s: [['Ich schreibe einen Brief an Oma.', 'classroom/pencil'], ['Ich stecke den Brief in den Umschlag.', 'post office/envelope'], ['Ich klebe den Umschlag zu.', 'classroom/glue'], ['Ich werfe den Umschlag in den Briefkasten.', 'post office/mailbox'], ['Der Briefträger bringt den Brief zu Oma.', 'occupations/mail_carrier']] },
  { t: 'Ein Käsebrot machen', s: [['Ich nehme eine Scheibe Brot.', 'At the Supermarket/bread'], ['Ich streiche Butter auf das Brot.', 'breakfast/butter'], ['Ich lege eine Scheibe Käse auf die Butter.', 'breakfast/cheese'], ['Ich lege das Käsebrot auf meinen Teller.', 'kitchen tools/plate'], ['Ich beiße in mein Käsebrot.', 'body parts/mouth']] },
  { t: 'Eine Blume pflanzen', s: [['Ich grabe mit der Schaufel ein Loch in das Beet.', 'spring/shovel'], ['Ich setze die junge Pflanze in das Loch.', 'spring/bud'], ['Ich drücke die Erde um die Pflanze mit den Händen fest.', 'body parts/hand'], ['Ich gieße die Pflanze mit der Gießkanne.', 'spring/watering_can'], ['Nach ein paar Tagen blüht die Blume.', 'flowers/tulip']] },
];

// G2-928 listening and linking: weather of a day, what each child did (past tense, participle phrase)
const WEATHER = { regen: ['es regnete', 'Es regnete.', 'als es regnete'], sonne: ['die Sonne schien', 'Die Sonne schien.', 'als die Sonne schien'], wind: ['es war windig', 'Es war windig.', 'als es windig war'] };
const DOES = {
  regen: [['bastelte eine Laterne', 'eine Laterne gebastelt'], ['las ein Buch in der Leseecke', 'ein Buch in der Leseecke gelesen'], ['spielte Memory', 'Memory gespielt'], ['malte ein Bild', 'ein Bild gemalt'], ['baute eine Höhle aus Decken', 'eine Höhle aus Decken gebaut']],
  sonne: [['spielte Fußball', 'Fußball gespielt'], ['fuhr Roller', 'Roller gefahren'], ['schaukelte auf dem Spielplatz', 'auf dem Spielplatz geschaukelt'], ['fuhr Fahrrad', 'Fahrrad gefahren'], ['pflückte Äpfel', 'Äpfel gepflückt']],
  wind: [['ließ einen Drachen steigen', 'einen Drachen steigen lassen'], ['sammelte Kastanien', 'Kastanien gesammelt'], ['sammelte bunte Blätter', 'bunte Blätter gesammelt'], ['spielte Fangen', 'Fangen gespielt']],
};
const WEEKDAYS = ['Montag', 'Dienstag', 'Mittwoch'];
const LISTEN_KIDS = ['Ali', 'Lina', 'Ben', 'Ella', 'Jonas', 'Mira'];

// G2-929 pens and handwriting
const TOOLS = [
  ['Ein Bild bunt ausmalen', 'Buntstift', ['Füller', 'Bleistift']], ['Im Schreibheft schön mit Tinte schreiben', 'Füller', ['Buntstift', 'Filzstift']],
  ['Eine Rechnung vorschreiben, die man wieder wegradieren kann', 'Bleistift', ['Füller', 'Filzstift']], ['Eine große, dicke Überschrift auf ein Plakat schreiben', 'Filzstift', ['Bleistift', 'Füller']],
  ['Eine Skizze zeichnen, die man noch verbessern will', 'Bleistift', ['Filzstift', 'Füller']],
];
const HW_FAULT = { size: 'Die Buchstaben sind verschieden groß.', slant: 'Die Wörter kippen hin und her.', gap: 'Zwischen den Wörtern fehlen Abstände.', line: 'Die Wörter halten die Linie nicht.' };
const HW_SENT = ['Die Sonne scheint hell.', 'Wir lesen ein Buch.', 'Mein Hund heißt Bello.', 'Im Garten blüht eine Rose.', 'Ich male einen Baum.'];
const HW_CHECK = ['Meine Buchstaben sind gleich groß.', 'Meine Wörter stehen gerade.', 'Zwischen den Wörtern ist Platz.', 'Ich schreibe auf der Linie.', 'Man kann alles gut lesen.'];

// G2-930 reading aloud with marks
// other = words of the poem that are no sound words, small ones among them (a sound word is written small, so the
// capital letter of a noun must not tell which words are no sound words)
const POEMS = [
  { t: 'Regen', lines: ['Es tropft und tropft: plitsch, platsch, plitsch, platsch,', 'die Pfütze macht beim Hüpfen klatsch.', 'Der Wind singt huii ums ganze Haus,', 'der Donner grollt: rumms, bumm – und aus!'], sound: ['plitsch', 'platsch', 'klatsch', 'huii', 'rumms', 'bumm'], other: ['Pfütze', 'Wind', 'Haus', 'Donner', 'macht', 'ganze'] },
  { t: 'In der Küche', lines: ['Das Wasser blubbert: blubb, blubb, blubb,', 'der Deckel klappert: klipp und klapp.', 'Die Uhr macht tick und tack und tick,', 'da zischt die Pfanne: zisch, zisch, zisch!'], sound: ['blubb', 'klipp', 'klapp', 'tick', 'tack', 'zisch'], other: ['Wasser', 'Deckel', 'Uhr', 'Pfanne', 'macht', 'die'] },
  { t: 'Auf dem Hof', lines: ['Die Kuh ruft muh, das Schwein macht grunz,', 'die Ente quakt: quak, quak, quak,', 'der Hahn kräht laut: kikeriki,', 'und alle Kinder lachen: hihi!'], sound: ['muh', 'grunz', 'quak', 'kikeriki', 'hihi'], other: ['Kuh', 'Schwein', 'Ente', 'Hahn', 'Kinder', 'laut', 'alle'] },
];
const STRESS = [['Son-ne', 0], ['Re-gen', 0], ['Pfüt-ze', 0], ['Ap-fel', 0], ['E-sel', 0], ['O-fen', 0], ['I-gel', 0],
  ['Ka-mel', 1], ['Pa-pier', 1], ['Ver-steck', 1], ['Bal-kon', 1], ['Spi-nat', 1],
  ['Schmet-ter-ling', 0], ['Ein-kau-fen', 0], ['Bü-cher-wurm', 0], ['Fe-der-ball', 0], ['Hub-schrau-ber', 0],
  ['Ba-na-ne', 1], ['To-ma-te', 1], ['Gi-raf-fe', 1], ['Kar-tof-fel', 1], ['Ma-trat-ze', 1], ['Ka-nin-chen', 1],
  ['E-le-fant', 2], ['Kro-ko-dil', 2], ['Po-li-zei', 2], ['Bä-cke-rei', 2], ['Bü-che-rei', 2]];
const SPEECH = [
  ['„Psst, das Baby schläft“, flüstert Mama.', 'leise'], ['„Hilfe, mein Drachen fliegt weg!“, ruft Tim.', 'laut'], ['„Kommst du mit zum Spielplatz?“, fragt Ela.', 'fragend'],
  ['„Ich habe ein Geheimnis“, flüstert Ben.', 'leise'], ['„Tor!“, schreit Ali.', 'laut'], ['„Wo ist meine Mütze?“, fragt Lea.', 'fragend'],
  ['„Gute Nacht, kleiner Bär“, flüstert Oma.', 'leise'], ['„Achtung, ein Auto!“, ruft Papa.', 'laut'], ['„Darf ich auch mal?“, fragt Mia.', 'fragend'],
];
const MARK_OPTS = ['laut', 'leise', 'fragend'];

// G2-931 word groups: [subject group, verb, [two more groups]]
// the base order is the natural one: the time or the place before the object (… erzählt nach der Pause eine Geschichte)
const GROUPS = [
  ['Der kleine Hund', 'spielt', ['im Garten', 'mit dem roten Ball']], ['Meine große Schwester', 'liest', ['am Abend', 'ein spannendes Buch']],
  ['Die alte Katze', 'schläft', ['den ganzen Tag', 'auf dem weichen Sofa']], ['Der freundliche Bäcker', 'verkauft', ['jeden Morgen', 'frische Brötchen']],
  ['Unsere Lehrerin', 'erzählt', ['nach der Pause', 'eine lustige Geschichte']], ['Zwei bunte Vögel', 'bauen', ['im Apfelbaum', 'ein Nest']],
  ['Der kleine Igel', 'sucht', ['unter der Hecke', 'Futter']], ['Mein bester Freund', 'baut', ['am Strand', 'eine hohe Sandburg']],
];

module.exports = { SIGNALS, MARKED3, LEARN, LEARN_COLS, WAYS, MAP2, KIDS, GOALS, DAYS, COPY_WORDS, FB, FB_COLS, FB_ASK, STORIES, STORY_CHECK, STORY_TIP, WRITE_GOALS, MARKED, COPY_STEPS, LEARN_WORDS, STRAT, PD_RULES, MISTAKES,
  FORMS, FORM_COLS, GUESS, QUIET, UNCLEAR, UNCLEAR_COLS, FACTS, HELPED, SOURCE_Q, SOURCES, PAIRS, PRECISE, SPOKEN, HOWTO, WEATHER, DOES, WEEKDAYS, LISTEN_KIDS, TOOLS, HW_FAULT, HW_SENT, HW_CHECK, POEMS, STRESS, SPEECH, MARK_OPTS, GROUPS };
