/**
 * de-check-items-g5c4.js — the check cards of the two German C4 units of Klasse 2 (de2-lesestrategien: G2-922 … G2-925;
 * de2-daten-kombinieren: G2-940, G2-941, G2-943, G2-944; 2026-12-21; engine and item forms: de-checks-g5.js). Their
 * pages carry a bank, a table or a chart beside the cards, so the cutter cuts none of them. The items are drawn from the
 * types' own banks (data/literacy/lit-de-c4-2.js; the data of types/_shared/math-de-c4-2.js) and ask the lesson's move:
 * guess the text from its heading, clear an unclear word from the sentence, tell what the text says, pick the source;
 * name the parts of a table and a chart, read a survey, tell a wish from a need, count and check combinations.
 * Klasse 2 reads the question and the options. Every item has ONE right answer (each solved by hand).
 */
'use strict';

module.exports = function ({ reg }) {
  const H = (h, first) => 'Überschrift: „' + h + '“. Der erste Satz: „' + first + '“';

  /* ---------------- de2-lesestrategien ---------------- */
  const STORY = 'eine Geschichte', FACT = 'ein Sachtext', TABLE = 'eine Tabelle';
  const kind = (s, right) => ({ q: 'Was für ein Text ist das wohl?', s, right, wrong: [STORY, FACT, TABLE].filter((x) => x !== right) });
  reg('G2-922', [
    kind(H('Als Paula den kleinen Drachen fand', 'An einem regnerischen Morgen ging Paula in den Wald …'), STORY),
    kind(H('Der verschwundene Turnschuh', 'Leon suchte überall. Unter dem Bett, im Schrank …'), STORY),
    kind(H('Fips, der mutige Igel', 'Eines Tages wollte Fips über die große Wiese …'), STORY),
    kind(H('Wie lebt der Igel?', 'Igel sind Säugetiere. Sie fressen Käfer und Würmer …'), FACT),
    kind(H('Warum fallen im Herbst die Blätter?', 'Im Herbst bekommen die Bäume weniger Licht …'), FACT),
    kind(H('So wächst eine Bohne', 'Zuerst quillt die Bohne im Wasser auf …'), FACT),
    kind('Überschrift: „Unser Stundenplan“. Darunter stehen Kästchen: Mo – Deutsch, Di – Mathe, Mi – Sport.', TABLE),
    kind('Überschrift: „Das Wetter in dieser Woche“. Darunter stehen Kästchen: Mo – Sonne, Di – Regen, Mi – Wind.', TABLE),
    { q: 'Worum geht es in dem Text wohl?', s: 'Überschrift: „Ein Igel im Garten“. Auf dem Bild sucht ein Igel unter einer Hecke.', right: 'Ein Igel sucht im Garten nach Futter.', wrong: ['Ein Junge spielt im Garten mit seinem Fußball.', 'Eine Katze fängt einen Fisch.'] },
    { q: 'Worum geht es in dem Text wohl?', s: 'Überschrift: „Der Frosch im Teich“. Auf dem Bild sitzt ein Frosch am Wasser.', right: 'Ein Frosch lebt in einem Teich.', wrong: ['Ein Hund springt über einen hohen Zaun.', 'Ein Vogel baut ein Nest.'] },
    { q: 'Worum geht es in dem Text wohl?', s: 'Überschrift: „Die fleißige Biene“. Auf dem Bild fliegt eine Biene zu einer Blüte.', right: 'Eine Biene sammelt Nektar an Blüten.', wrong: ['Ein Fuchs schläft im Winter in seinem Bau.', 'Ein Kind malt ein Bild.'] },
    { q: 'Worum geht es in dem Text wohl?', s: 'Überschrift: „Der Specht klopft“. Auf dem Bild hängt ein Specht an einem Baumstamm.', right: 'Ein Specht klopft an einen Baum.', wrong: ['Ein Hase hoppelt schnell über das Feld.', 'Ein Fisch schwimmt im Meer.'] },
  ]);
  const T_IGEL = 'Igel sind Säugetiere. Im Herbst frisst der Igel viele Käfer und Regenwürmer. Dann hält er Winterschlaf, er schläft also den ganzen Winter lang. Sein Nest aus Laub nennt man Winterquartier.';
  const T_TEICH = 'Über dem Teich fliegt eine Libelle. Im Wasser schwimmt Laich, also viele kleine Froscheier. Am Ufer wächst dichtes Schilf. Der Teich ist ein Biotop.';
  const T_BACK = 'In der Backstube, der Küche des Bäckers, ist es warm. Der Bäcker gibt Hefe in den Teig. Dann muss der Teig gehen. Das heißt, er wird größer und luftiger. Zum Schluss formt der Bäcker eine Brezel.';
  const T_WALD = 'Ein Specht klopft an den Baum. Er sucht Käfer unter der Rinde. Die Rinde ist die feste Haut des Baumes. Der Förster kennt jeden Baum in seinem Revier.';
  reg('G2-923', [
    { q: 'Was bedeutet „Winterschlaf“ in diesem Text?', s: T_IGEL, right: 'Er schläft den ganzen Winter.', wrong: ['Er spielt im Schnee.', 'Er baut sich ein Haus.'] },
    { q: 'Was bedeutet „Laich“ in diesem Text?', s: T_TEICH, right: 'viele kleine Froscheier', wrong: ['ein großer Fisch', 'ein Stein im Wasser'] },
    { q: 'Was bedeutet „gehen“ in diesem Text?', s: T_BACK, right: 'Der Teig wird größer und luftiger.', wrong: ['Der Teig läuft weg.', 'Der Teig wird kalt.'] },
    { q: 'Was bedeutet „Rinde“ in diesem Text?', s: T_WALD, right: 'die feste Haut des Baumes', wrong: ['ein Nest im Baum', 'ein Weg im Wald'] },
    { q: 'Welcher Satz im Text erklärt „Winterquartier“?', s: T_IGEL, right: 'Sein Nest aus Laub nennt man Winterquartier.', wrong: ['Igel sind Säugetiere.', 'Im Herbst frisst der Igel viele Käfer und Regenwürmer.'] },
    { q: 'Welche Wörter im Text erklären „Backstube“?', s: T_BACK, right: 'der Küche des Bäckers', wrong: ['den Teig gehen lassen', 'eine Brezel formen'] },
    { q: 'Welches Wort erklärt dieser Text selbst?', s: T_TEICH, right: 'Laich', wrong: ['Schilf', 'Biotop'] },
    { q: 'Welches Wort erklärt dieser Text selbst?', s: T_WALD, right: 'Rinde', wrong: ['Förster', 'Revier'] },
  ]);
  const TX = {
    Igel: 'Igel haben viele Stacheln. Igel jagen in der Nacht. Igel fressen Käfer und Würmer. Im Winter halten Igel Winterschlaf. Ein Igel kann sich zu einer Kugel einrollen.',
    Biene: 'Bienen leben in einem Bienenstock. Bienen sammeln Nektar aus Blüten. Aus dem Nektar machen Bienen Honig. Eine Biene hat sechs Beine. Im Bienenstock lebt eine Königin.',
    Loewenzahn: 'Der Löwenzahn blüht gelb. Aus der Blüte wird eine Pusteblume. Der Wind trägt die Samen fort. Die Blätter des Löwenzahns haben Zacken wie Zähne. Kaninchen fressen gern Löwenzahn.',
    Eich: 'Eichhörnchen klettern sehr gut. Im Herbst sammeln Eichhörnchen Nüsse. Eichhörnchen verstecken Nüsse in der Erde. Das Nest des Eichhörnchens heißt Kobel. Der buschige Schwanz hilft dem Eichhörnchen beim Springen.',
  };
  const NOT = 'Welcher Satz steht NICHT im Text?', IN = 'Was hast du aus diesem Text erfahren?';
  reg('G2-924', [
    { q: NOT, s: TX.Igel, right: 'Igel können gut schwimmen.', wrong: ['Igel jagen in der Nacht.', 'Igel fressen Käfer und Würmer.'] },
    { q: IN, s: TX.Igel, right: 'Ein Igel kann sich zu einer Kugel einrollen.', wrong: ['Igel haben eine kleine, spitze Schnauze.', 'Igel können gut schwimmen.'] },
    { q: NOT, s: TX.Biene, right: 'Bienen können stechen.', wrong: ['Eine Biene hat sechs Beine.', 'Im Bienenstock lebt eine Königin.'] },
    { q: IN, s: TX.Biene, right: 'Aus dem Nektar machen Bienen Honig.', wrong: ['Bienen tanzen, um anderen Bienen Futter zu zeigen.', 'Bienen können stechen.'] },
    { q: NOT, s: TX.Loewenzahn, right: 'Der Löwenzahn hat eine lange Wurzel.', wrong: ['Der Löwenzahn blüht gelb.', 'Der Wind trägt die Samen fort.'] },
    { q: IN, s: TX.Loewenzahn, right: 'Aus der Blüte wird eine Pusteblume.', wrong: ['Den Löwenzahn findet man oft auf Wiesen.', 'Der Löwenzahn hat eine lange Wurzel.'] },
    { q: NOT, s: TX.Eich, right: 'Eichhörnchen fressen auch Pilze.', wrong: ['Eichhörnchen klettern sehr gut.', 'Das Nest des Eichhörnchens heißt Kobel.'] },
    { q: IN, s: TX.Eich, right: 'Eichhörnchen verstecken Nüsse in der Erde.', wrong: ['Eichhörnchen leben auch in Stadtparks.', 'Eichhörnchen fressen auch Pilze.'] },
  ]);
  const WHERE = (x) => 'Du willst wissen: ' + x + ' Wo schaust du nach?';
  reg('G2-925', [
    { q: WHERE('Was bedeutet das Wort „Laich“?'), right: 'im Kinderlexikon', wrong: ['auf dem Plakat zum Schulfest', 'auf dem Busfahrplan'] },
    { q: WHERE('Wann beginnt das Schulfest?'), right: 'auf dem Plakat zum Schulfest', wrong: ['im Kinderlexikon', 'im Sachbuch über Vögel'] },
    { q: WHERE('Wie baut ein Vogel sein Nest?'), right: 'im Sachbuch über Vögel', wrong: ['auf dem Plakat zum Schulfest', 'auf dem Busfahrplan'] },
    { q: WHERE('Wie wird das Wetter morgen?'), right: 'auf einer Kinderseite mit dem Wetterbericht', wrong: ['im Sachbuch über Dinosaurier', 'im Märchenbuch'] },
    { q: WHERE('Wann fährt der Bus zum Schwimmbad?'), right: 'auf dem Busfahrplan', wrong: ['im Märchenbuch', 'im Sachbuch über Wale'] },
    { q: WHERE('Was fressen Dinosaurier?'), right: 'im Sachbuch über Dinosaurier', wrong: ['auf dem Busfahrplan', 'auf dem Plakat zum Schulfest'] },
    { q: 'Von welchen Tieren ist Laich?', s: 'Kinderlexikon: Laich, der: die Eier von Fröschen, Kröten und Fischen. Im Frühling findet man Laich im Teich.', right: 'von Fröschen, Kröten und Fischen', wrong: ['von Vögeln und Hühnern', 'von Schlangen'] },
    { q: 'Um wie viel Uhr beginnt das Schulfest?', s: 'Plakat: Schulfest der Grundschule am Lindenweg. Freitag von 14 bis 17 Uhr, mit Flohmarkt und Kuchen.', right: 'um 14 Uhr', wrong: ['um 17 Uhr', 'um 12 Uhr'] },
    { q: 'Wann fährt der erste Bus zum Schwimmbad?', s: 'Busfahrplan: Bus 7, Schule → Schwimmbad, ab 8.15 Uhr, 9.15 Uhr, 10.15 Uhr.', right: 'um 8.15 Uhr', wrong: ['um 10.15 Uhr', 'um 7 Uhr'] },
    { q: 'Wie warm wird es morgen?', s: 'Kinderseite: Das Wetter für morgen. Sonne und Wolken, 20 Grad, kein Regen.', right: '20 Grad', wrong: ['2 Grad', '12 Grad'] },
  ]);

  /* ---------------- de2-daten-kombinieren ---------------- */
  const TIER = 'Haustiere in einer Klasse: Hund 6 Kinder, Katze 9 Kinder, Hase 2 Kinder, Fisch 5 Kinder.';
  const OBST = 'Lieblingsobst in einer Klasse: Apfel 7 Kinder, Banane 4 Kinder, Birne 3 Kinder, Kiwi 5 Kinder.';
  const FARBE = 'Lieblingsfarben in einer Klasse: Rot 6 Kinder, Blau 9 Kinder, Grün 4 Kinder, Gelb 3 Kinder.';
  const SPIEL = 'Lieblingsspiele in einer Klasse: Fangen 8 Kinder, Verstecken 4 Kinder, Fußball 7 Kinder, Seilspringen 3 Kinder.';
  reg('G2-940', [
    ['Wie heißt die oberste Zeile einer Tabelle, in der steht, was darunter kommt?', 'die Kopfzeile', 'die Spalte', 'die Zelle'],
    ['Wie heißt ein einzelnes Kästchen einer Tabelle?', 'die Zelle', 'die Zeile', 'die Spalte'],
    ['Wie verläuft eine Spalte in einer Tabelle?', 'von oben nach unten', 'von links nach rechts', 'schräg über die Tabelle'],
    ['Wie verläuft eine Zeile in einer Tabelle?', 'von links nach rechts', 'von oben nach unten', 'schräg über die Tabelle'],
    ['Die Säulen eines Diagramms stehen senkrecht nach oben. Wie heißt das Diagramm?', 'Säulendiagramm', 'Balkendiagramm', 'Strichliste'],
    ['Die Balken eines Diagramms liegen waagerecht. Wie heißt das Diagramm?', 'Balkendiagramm', 'Säulendiagramm', 'Strichliste'],
    { q: 'Welche Frage kann man mit diesem Diagramm beantworten?', s: 'Ein Säulendiagramm zeigt, wie viele Kinder einer Klasse welches Obst am liebsten mögen.', right: 'Wie viele Kinder mögen am liebsten Äpfel?', wrong: ['Warum mögen die Kinder Obst?', 'Wie viel kostet ein Apfel?'] },
    { q: 'Welche Frage kann man mit diesem Diagramm NICHT beantworten?', s: 'Ein Säulendiagramm zeigt, wie viele Kinder einer Klasse welches Obst am liebsten mögen.', right: 'Wie alt sind die Kinder?', wrong: ['Wie viele Kinder mögen am liebsten Bananen?', 'Welches Obst mögen die meisten Kinder?'] },
    { q: 'Welches Obst mögen die meisten Kinder?', s: OBST, right: 'Apfel', wrong: ['Kiwi', 'Birne'] },
    { q: 'Wie viele Kinder mehr mögen Blau als Grün?', s: FARBE, right: '5', wrong: ['3', '13'] },
    { q: 'Welches Haustier haben die meisten Kinder?', s: TIER, right: 'Katze', wrong: ['Hund', 'Fisch'] },
    { q: 'Wie viele Kinder mehr spielen am liebsten Fangen als Verstecken?', s: SPIEL, right: '4', wrong: ['1', '12'] },
    { q: 'Wie viele Kinder mehr mögen Hunde als Pferde?', s: 'Lieblingstiere in einer Klasse: Hund 9 Kinder, Katze 6 Kinder, Pferd 5 Kinder, Hase 2 Kinder.', right: '4', wrong: ['5', '14'] },
    { q: 'Wie viele Kinder mehr mögen Sport als Kunst?', s: 'Lieblingsfächer in einer Klasse: Sport 11 Kinder, Kunst 4 Kinder, Musik 6 Kinder, Mathe 5 Kinder.', right: '7', wrong: ['4', '15'] },
  ]);
  const UMFRAGE = 'Umfrage in einer Klasse, wofür die Kinder ihr Taschengeld zuletzt ausgegeben haben: Süßigkeiten 6, Spielzeug 3, Bücher 4, Eis 8.';
  const UMFRAGE2 = 'Umfrage in einer anderen Klasse, wofür die Kinder ihr Taschengeld zuletzt ausgegeben haben: Süßigkeiten 5, Spielzeug 7, Bücher 2, Eis 4.';
  reg('G2-941', [
    { q: 'Wofür haben die meisten Kinder ihr Taschengeld ausgegeben?', s: UMFRAGE, right: 'für Eis', wrong: ['für Süßigkeiten', 'für Bücher'] },
    { q: 'Wie viele Kinder wurden gefragt?', s: UMFRAGE, right: '21', wrong: ['8', '17'] },
    { q: 'Wie viele Kinder sind das?', s: 'Die Strichliste zeigt ein Fünferbündel und drei einzelne Striche.', right: '8', wrong: ['4', '7'] },
    { q: 'Wofür haben die meisten Kinder ihr Taschengeld ausgegeben?', s: UMFRAGE2, right: 'für Spielzeug', wrong: ['für Süßigkeiten', 'für Eis'] },
    { q: 'Wie viele Kinder wurden gefragt?', s: UMFRAGE2, right: '18', wrong: ['7', '16'] },
    { q: 'Wie viele Kinder sind das?', s: 'Die Strichliste zeigt ein Fünferbündel und vier einzelne Striche.', right: '9', wrong: ['5', '4'] },
    ['Was davon ist ein Bedürfnis, also etwas, das man zum Leben braucht?', 'Brot zum Frühstück', 'ein Spielzeugauto', 'Sammelkarten'],
    ['Was davon braucht man wirklich zum Leben?', 'eine warme Jacke im Winter', 'ein Computerspiel', 'ein zweites Kuscheltier'],
    ['Was davon ist ein Wunsch, also schön, aber nicht nötig?', 'Sammelkarten', 'Wasser zum Trinken', 'ein Bett zum Schlafen'],
    ['Was davon ist nur ein Wunsch?', 'ein Spielzeugauto', 'Schuhe, die passen', 'Brot zum Frühstück'],
  ]);
  reg('G2-943', [
    ['Lea hat 3 Hosen und 2 T-Shirts. Wie viele Kombinationen kann sie anziehen?', '6', '5', '9'],
    ['Ben hat 2 Hosen und 4 T-Shirts. Wie viele Kombinationen kann er anziehen?', '8', '6', '16'],
    ['Mia hat 3 Hosen und 3 T-Shirts. Wie viele Kombinationen kann sie anziehen?', '9', '6', '3'],
    ['Eisbecher mit zwei verschiedenen Kugeln aus Vanille, Schoko und Erdbeere, die Reihenfolge ist egal. Wie viele verschiedene Becher gibt es?', '3', '6', '9'],
    ['Eisbecher mit zwei verschiedenen Kugeln aus Vanille, Schoko, Erdbeere und Zitrone, die Reihenfolge ist egal. Wie viele verschiedene Becher gibt es?', '6', '4', '8'],
    ['Die Reihenfolge der Kugeln ist egal. Ist ein Becher „Vanille und Schoko“ dann ein anderer Becher als „Schoko und Vanille“?', 'Nein, es ist derselbe Becher.', 'Ja, es ist ein anderer Becher.'],
    { q: 'Welcher Becher fehlt noch?', s: 'Zwei verschiedene Kugeln aus Vanille, Schoko und Erdbeere. Schon gefunden: Vanille und Schoko, Schoko und Erdbeere.', right: 'Vanille und Erdbeere', wrong: ['Schoko und Vanille', 'Erdbeere und Erdbeere'] },
    ['Wie hilft dir eine Tabelle beim Kombinieren?', 'Ich vergesse keine Kombination.', 'Die Farben werden schöner.', 'Die Hosen passen besser.'],
  ]);
  const ELLA = 'Im Schrank: eine blaue und eine grüne Hose, ein rotes und ein gelbes T-Shirt. Ella schreibt: rotes T-Shirt und blaue Hose, gelbes T-Shirt und blaue Hose, rotes T-Shirt und blaue Hose, gelbes T-Shirt und grüne Hose.';
  reg('G2-944', [
    { q: 'Welche Kombination fehlt bei Mia?', s: 'Im Schrank: eine rote und eine blaue Hose, ein gelbes und ein grünes T-Shirt. Mia schreibt: gelbes T-Shirt und rote Hose, grünes T-Shirt und rote Hose, gelbes T-Shirt und blaue Hose.', right: 'grünes T-Shirt und blaue Hose', wrong: ['gelbes T-Shirt und rote Hose', 'grünes T-Shirt und rote Hose'] },
    { q: 'Welche Kombination hat Ella zweimal aufgeschrieben?', s: ELLA, right: 'rotes T-Shirt und blaue Hose', wrong: ['gelbes T-Shirt und blaue Hose', 'gelbes T-Shirt und grüne Hose'] },
    { q: 'Welche Kombination fehlt bei Ella?', s: ELLA, right: 'rotes T-Shirt und grüne Hose', wrong: ['rotes T-Shirt und blaue Hose', 'gelbes T-Shirt und grüne Hose'] },
    ['Wie findest du alle Kombinationen, ohne eine zu vergessen?', 'der Reihe nach: jedes T-Shirt erst mit der ersten Hose, dann mit der zweiten', 'so, wie sie mir gerade einfallen', 'nur die Kombinationen, die mir gefallen'],
    ['Ben hat 2 Hosen und 3 T-Shirts. Auf seiner Liste stehen 5 verschiedene Kombinationen. Was stimmt?', 'Eine Kombination fehlt.', 'Er hat alle gefunden.', 'Er hat zu viele gefunden.'],
    ['Paul hat 4 Hosen und 3 T-Shirts. Wie viele Kombinationen stehen auf einer vollständigen Liste?', '12', '7', '13'],
    ['Ida hat 2 Hosen und 2 T-Shirts. Auf ihrer Liste stehen 5 Kombinationen, keine fehlt. Was stimmt?', 'Eine Kombination steht doppelt da.', 'Alle stehen genau einmal da.', 'Es fehlt eine Kombination.'],
    ['Tom hat 2 Hosen und 5 T-Shirts. Wie viele Kombinationen stehen auf einer vollständigen Liste?', '10', '7', '15'],
    ['Eva hat 2 Hosen und 7 T-Shirts. Wie viele Kombinationen stehen auf einer vollständigen Liste?', '14', '9', '16'],
    ['Jan hat 3 Hosen und 6 T-Shirts. Wie viele Kombinationen stehen auf einer vollständigen Liste?', '18', '9', '17'],
  ]);
};
