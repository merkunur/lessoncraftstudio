/**
 * de-check-items-g5t.js — the check cards of the German Denken units (dek-genau-hinschauen, de1-kleine-detektive,
 * de2-knobeln-und-begruenden, de3-logik-werkstatt; 2026-12-21; engine and item forms: de-checks-g5.js). The puzzle pages
 * of these types (a row to compare, a grid to copy, a picture sudoku, a logic puzzle, a Venn sort) give the check cutter
 * no boxes, so each type gives the check a page of cards that ask the puzzle's own thinking move.
 *
 * The picture cards take the pictures of the English cards of the same types (en-check-items-*.js, read by the English
 * reviewers: one right picture, the others plainly wrong) with a German question and the German word the adult says for
 * each option picture; the logic puzzles are written in German, each solved by hand (the clues leave exactly one answer).
 * Vorschule (K-): an adult reads every question aloud; the options are pictures.
 */
'use strict';

module.exports = function ({ reg }) {
  const EK = require('./en-check-items-k.js');
  const E1 = require('./en-check-items-g1.js');
  const E2 = require('./en-check-items-g2.js');

  // the German word the adult says for an option picture (library path → Wort)
  const W = {
    'farm animals/goat': 'Ziege', 'farm animals/cow': 'Kuh', 'fruits/strawberry': 'Erdbeere', 'fruits/cherry': 'Kirsche',
    'vehicles/van': 'Lieferwagen', 'vehicles/truck': 'Lastwagen', 'insects and bugs/bee': 'Biene', 'insects and bugs/ladybug': 'Marienkäfer',
    'birds 2/sparrow': 'Spatz', 'birds 2/robin': 'Rotkehlchen', 'vegetables/corn': 'Mais', 'vegetables/carrot': 'Möhre',
    'fruits/apple': 'Apfel', 'animals/cat': 'Katze', 'vehicles/car': 'Auto', 'animals/dog': 'Hund', 'toys/ball': 'Ball',
    'flowers/tulip': 'Tulpe', 'fruits/pear': 'Birne', 'fruits/banana': 'Banane', 'vehicles/bus': 'Bus', 'toys/kite': 'Drachen',
    'animals/duck': 'Ente', 'vehicles/train': 'Zug', 'ocean life/fish': 'Fisch', 'toys/robot': 'Roboter', 'animals/pig': 'Schwein',
    'vehicles/boat': 'Boot', 'flowers/sunflower': 'Sonnenblume', 'flowers/rose': 'Rose', 'toys/doll': 'Puppe', 'animals/sheep': 'Schaf',
    'fruits/orange': 'Orange', 'toys/teddy_bear': 'Teddy', 'vehicles/bicycle': 'Fahrrad', 'fruits/lemon': 'Zitrone',
    'animals/horse': 'Pferd', 'fruits/pineapple': 'Ananas', 'animals/elephant': 'Elefant', 'toys/blocks': 'Bauklötze',
    'vehicles/airplane': 'Flugzeug', 'vehicles/helicopter': 'Hubschrauber', 'animals/owl': 'Eule', 'animals/rabbit': 'Hase',
    'fruits/peach': 'Pfirsich', 'toys/train': 'Spielzeugeisenbahn', 'toys/dinosaur': 'Dino',
    'pets/turtle': 'Schildkröte', 'pets/goldfish': 'Goldfisch', 'pets/parrot': 'Papagei', 'winter/mittens': 'Fäustlinge',
    'winter/snowman': 'Schneemann', 'winter/coat': 'Mantel', 'winter/sled': 'Schlitten', 'classroom/scissors': 'Schere',
    'classroom/pencil': 'Bleistift', 'classroom/book': 'Buch', 'classroom/crayon': 'Wachsmalstift', 'music/drum': 'Trommel',
    'music/guitar': 'Gitarre', 'music/piano': 'Klavier', 'music/trumpet': 'Trompete', 'beach/sunglasses': 'Sonnenbrille',
    'beach/bucket': 'Eimer', 'beach/seashell': 'Muschel', 'beach/sandcastle': 'Sandburg', 'vegetables/potato': 'Kartoffel',
    'vegetables/tomato': 'Tomate', 'vegetables/broccoli': 'Brokkoli', 'vegetables/pumpkin': 'Kürbis',
  };
  const word = (p) => { if (!W[p]) throw new Error('de-check-items-g5t: no German word for ' + p); return p + '=' + W[p]; };
  // the hamster picture has a mouse's tail (DEFECT-QUEUE): a rabbit stands in its box
  const SWAP = { 'pets/hamster': 'animals/rabbit', 'fruits/peach': 'fruits/pear' };   // the peach reads as an apple when small (DEFECT-QUEUE)
  const sw = (c) => (typeof c === 'string' && SWAP[c] ? SWAP[c] : c);
  const grid = (g) => g.map((r) => (r === '-' ? r : r.map(sw)));
  const from = (list, q, f) => list.map((it) => Object.assign({ q, grid: grid(it.grid), gpx: it.gpx }, f(it)));
  const pics = (it) => ({ pics: it.pics.map(sw).map(word) });

  /* Vorschule: Genau hinschauen (read aloud; the options are pictures) */
  reg('K-039', from(EK['K-039'], 'Schau dir die Reihe an. Welches Bild ist anders als die anderen?', pics));
  reg('K-397', from(EK['K-397'], 'Schau dir die obere und die untere Reihe an. Welches Bild ist unten neu?', pics));
  reg('K-286', from(EK['K-286'], 'Das untere Gitter ist eine Kopie vom oberen. Welches Bild gehört in das Kästchen mit dem Fragezeichen?', pics));

  /* Klasse 1: Kleine Detektive */
  const N = { one: 'ein Bild', two: 'zwei Bilder', three: 'drei Bilder' };
  reg('G1-413', from(E1['G1-413'], 'Vergleiche die beiden Reihen. Wie viele Bilder sind in der unteren Reihe anders?', (it) => ({ right: N[it.right], wrong: it.wrong.map((x) => N[x]) })));
  reg('G1-158', from(E1['G1-158'], 'In jeder Reihe und in jeder Spalte ist jedes Bild genau einmal. Welches Bild gehört in das Kästchen mit dem Fragezeichen?', pics));
  reg('G1-349', [
    // the lesson's page (level 2): three children, three things, two clues
    { q: 'Wer hat den Hund?', s: 'Mia, Leo und Ida haben je ein Haustier: eine Katze, einen Hund oder einen Fisch. Mia hat nicht die Katze. Mia hat nicht den Fisch.', right: 'Mia', wrong: ['Leo', 'Ida'] },
    { q: 'Wer hat den roten Ball?', s: 'Sam, Kim und Ben haben je einen Ball: einen roten, einen blauen oder einen grünen. Kim hat nicht den roten Ball. Ben hat nicht den roten Ball.', right: 'Sam', wrong: ['Kim', 'Ben'] },
    { q: 'Wer hat den Apfel?', s: 'Eva, Max und Zoe haben je eine Frucht: einen Apfel, eine Birne oder eine Pflaume. Eva hat die Birne. Max hat nicht den Apfel.', right: 'Zoe', wrong: ['Eva', 'Max'] },
    { q: 'Wer fährt mit dem Bus?', s: 'Tom, Lilly und Ali kommen auf verschiedene Weise zur Schule: mit dem Bus, mit dem Fahrrad oder mit dem Roller. Tom fährt mit dem Fahrrad. Lilly fährt nicht mit dem Bus.', right: 'Ali', wrong: ['Tom', 'Lilly'] },
    { q: 'Wer mag den Kreisel am liebsten?', s: 'Ana, Ben und Carl mögen je ein Spielzeug am liebsten: einen Kreisel, eine Trommel oder eine Puppe. Ana mag den Kreisel nicht am liebsten. Carl mag den Kreisel nicht am liebsten.', right: 'Ben', wrong: ['Ana', 'Carl'] },
    { q: 'Wer hat die gelbe Mütze?', s: 'Nia, Jo und Paul haben je eine Mütze: eine gelbe, eine grüne oder eine lila Mütze. Jo hat die grüne Mütze. Paul hat die lila Mütze.', right: 'Nia', wrong: ['Jo', 'Paul'] },
    // the hard page (level 3): every clue says no
    { lv: 3, q: 'Wer hat die Schildkröte?', s: 'Lia, Omar und Jonas haben je ein Haustier: eine Schildkröte, ein Kaninchen oder einen Vogel. Lia hat nicht die Schildkröte und nicht den Vogel. Jonas hat nicht die Schildkröte.', right: 'Omar', wrong: ['Lia', 'Jonas'] },
    { lv: 3, q: 'Welche Frucht hat Ilka?', s: 'Ilka, Didi und Rosa haben je eine Frucht: eine Zitrone, eine Weintraube oder einen Pfirsich. Didi hat nicht die Weintraube und nicht den Pfirsich. Rosa hat nicht die Weintraube.', right: 'eine Weintraube', wrong: ['eine Zitrone', 'einen Pfirsich'] },
    { lv: 3, q: 'Wer spielt Trommel?', s: 'Fee, Hannes und Jule spielen je ein Instrument: Trommel, Flöte oder Glockenspiel. Fee spielt nicht Trommel. Hannes spielt nicht Trommel und nicht Flöte.', right: 'Jule', wrong: ['Fee', 'Hannes'] },
    { lv: 3, q: 'Welche Farbe hat Kais Schal?', s: 'Kai, Ole und Sina haben je einen Schal: einen roten, einen blauen oder einen gelben. Ole hat nicht den roten und nicht den blauen Schal. Sina hat nicht den roten Schal.', right: 'rot', wrong: ['blau', 'gelb'] },
    { lv: 3, q: 'Wer hat das Boot?', s: 'Ada, Nils und Pia haben je ein Spielzeug: ein Boot, einen Laster oder ein Flugzeug. Ada hat nicht das Boot und nicht das Flugzeug. Pia hat nicht das Flugzeug.', right: 'Pia', wrong: ['Ada', 'Nils'] },
    { lv: 3, q: 'Was hat Tessa für die Pause dabei?', s: 'Tessa, Vito und Wanda haben je etwas für die Pause dabei: Kekse, eine Orange oder einen Joghurt. Vito hat nicht die Orange und nicht den Joghurt. Wanda hat nicht den Joghurt.', right: 'einen Joghurt', wrong: ['Kekse', 'eine Orange'] },
  ]);

  /* Klasse 2: Knobeln und begründen */
  const KINDS = { 'A picture is missing.': 'Ein Bild fehlt.', 'Two pictures traded places.': 'Zwei Bilder haben die Plätze getauscht.', 'One picture changed into a new one.': 'Ein Bild ist durch ein neues ersetzt.' };
  const kind = (x) => { if (!KINDS[x]) throw new Error('de-check-items-g5t: G2-388 kind ' + x); return KINDS[x]; };
  reg('G2-388', from(E2['G2-388'], 'Vergleiche die obere und die untere Reihe. Was ist anders?', (it) => ({ right: kind(it.right), wrong: it.wrong.map(kind) })));
  reg('G1-422', [
    ['Weg A ist fünf Straßenstücke lang. Weg B ist drei Straßenstücke lang. Welcher Weg ist kürzer?', 'Weg B', 'Weg A', 'Beide sind gleich lang.'],
    ['Warum schauen wir zuerst den ganzen Plan an, bevor wir einen Weg einzeichnen?', 'um den kürzesten Weg zu finden', 'um schneller zu malen', 'um die Häuser zu zählen'],
    ['Zwei Wege sind beide vier Straßenstücke lang. Welcher ist kürzer?', 'Beide sind gleich lang.', 'der erste, weil er zuerst kommt', 'der zweite, weil er zuletzt kommt'],
    ['Was bedeutet „der kürzeste Weg“?', 'der Weg mit den wenigsten Straßenstücken', 'der Weg mit den meisten Kurven', 'der Weg an den meisten Läden vorbei'],
    ['Eine Straße auf deinem Weg ist gesperrt. Was machst du?', 'einen anderen Weg suchen', 'trotzdem hindurchgehen', 'für immer stehen bleiben'],
  ]);
  reg('G2-319', [
    { q: 'Wer hat das Fahrrad?', s: 'Ana, Ben und Cem haben je ein Spielzeug: ein Fahrrad, einen Kreisel oder einen Ball. Ana hat den Kreisel. Ben hat nicht den Ball.', right: 'Ben', wrong: ['Ana', 'Cem'] },
    { q: 'Wer hat die grüne Mütze?', s: 'Dana, Eli und Flo haben je eine Mütze: eine rote, eine grüne oder eine blaue. Eli hat die rote Mütze. Flo hat entweder die rote oder die blaue Mütze.', right: 'Dana', wrong: ['Eli', 'Flo'] },
    { q: 'Welches Haustier hat Gil?', s: 'Gil, Hanna und Ivo haben je ein Haustier: eine Katze, einen Hund oder einen Vogel. Hanna hat den Vogel. Ivo hat nicht die Katze.', right: 'eine Katze', wrong: ['einen Hund', 'einen Vogel'] },
    { q: 'Wer spielt Klavier?', s: 'Jan, Kira und Luca spielen je ein Instrument: Klavier, Schlagzeug oder Geige. Kira spielt Geige. Jan spielt entweder Schlagzeug oder Geige.', right: 'Luca', wrong: ['Jan', 'Kira'] },
    { q: 'Welche Frucht hat Mo?', s: 'Mo, Nele und Ole haben je eine Frucht: einen Apfel, eine Birne oder eine Pflaume. Nele hat die Pflaume. Ole hat nicht die Birne.', right: 'eine Birne', wrong: ['einen Apfel', 'eine Pflaume'] },
    { q: 'Wer hat das Boot?', s: 'Pit, Kai und Rea haben je ein Spielzeug: ein Boot, ein Auto oder einen Zug. Kai hat das Auto. Rea hat nicht das Boot.', right: 'Pit', wrong: ['Kai', 'Rea'] },
    { q: 'Welche Farbe hat Umas T-Shirt?', s: 'Sven, Tia und Uma tragen je ein T-Shirt: ein gelbes, ein orangefarbenes oder ein lila T-Shirt. Sven trägt das gelbe. Tia trägt entweder das gelbe oder das orangefarbene.', right: 'lila', wrong: ['gelb', 'orange'] },
    { q: 'Wer liest das Buch über Fische?', s: 'Vio, Wim und Xaver lesen je ein Buch: über Fische, über Frösche oder über Füchse. Wim liest über Frösche. Vio liest nicht über Fische.', right: 'Xaver', wrong: ['Vio', 'Wim'] },
  ]);

  /* Klasse 3: Logik-Werkstatt */
  const AREAS = { both: 'in der Mitte, in beiden Kreisen', one: 'nur in Kreis eins', two: 'nur in Kreis zwei', out: 'außerhalb der beiden Kreise' };
  const venn = (c1, c2, thing, where) => ({ q: 'Wohin gehört ' + thing + '?', s: 'Kreis eins: ' + c1 + '. Kreis zwei: ' + c2 + '.', right: AREAS[where], wrong: Object.keys(AREAS).filter((k) => k !== where).slice(0, 2).map((k) => AREAS[k]) });
  reg('G3-353', [
    venn('Tiere', 'Was groß ist', 'ein großer Elefant', 'both'),
    venn('Tiere', 'Was groß ist', 'eine kleine Maus', 'one'),
    venn('Tiere', 'Was groß ist', 'ein großer Lastwagen', 'two'),
    venn('Obst', 'Was rot ist', 'ein blauer Stift', 'out'),
    venn('Obst', 'Was rot ist', 'ein roter Apfel', 'both'),
    venn('Obst', 'Was rot ist', 'eine gelbe Banane', 'one'),
    venn('Obst', 'Was rot ist', 'ein rotes Feuerwehrauto', 'two'),
    venn('Tiere', 'Was fliegen kann', 'ein Stuhl', 'out'),
    venn('Tiere', 'Was fliegen kann', 'eine Amsel', 'both'),
    venn('Tiere', 'Was fliegen kann', 'ein Flugzeug', 'two'),
  ]);
  reg('G3-378', [
    { q: 'Wer hat den Fisch?', s: 'Ana, Ben, Carla und Dora haben je ein Haustier: eine Katze, einen Hund, einen Fisch oder einen Vogel. Ana hat den Vogel. Ben hat nicht die Katze und nicht den Fisch. Carla hat nicht den Fisch.', right: 'Dora', wrong: ['Ben', 'Carla'] },
    { q: 'Wer pflückt den Apfel?', s: 'Eva, Finn, Gina und Hugo pflücken je eine Frucht: einen Apfel, eine Birne, eine Pflaume oder eine Weintraube. Finn pflückt die Pflaume. Eva pflückt nicht den Apfel und nicht die Weintraube. Hugo pflückt nicht den Apfel.', right: 'Gina', wrong: ['Eva', 'Hugo'] },
    { q: 'Welche Farbe hat Leos Pulli?', s: 'Ida, Jon, Kaya und Leo tragen je einen Pulli: einen roten, einen blauen, einen grünen oder einen gelben. Kaya trägt den grünen. Ida trägt nicht den roten. Jon trägt nicht den roten und nicht den blauen.', right: 'rot', wrong: ['blau', 'gelb'] },
    { q: 'Wer spielt Schach?', s: 'Max, Nia, Otto und Paula spielen je ein Spiel: Schach, Fangen, Fußball oder Karten. Nia spielt Fangen. Max spielt nicht Schach und nicht Karten. Paula spielt nicht Schach.', right: 'Otto', wrong: ['Max', 'Paula'] },
    { q: 'Worüber liest Quirin?', s: 'Quirin, Rafi, Sila und Tom lesen je ein Buch: über Wale, über Züge, über Sterne oder über Käfer. Sila liest über Sterne. Rafi liest nicht über Wale und nicht über Käfer. Tom liest nicht über Käfer.', right: 'über Käfer', wrong: ['über Wale', 'über Züge'] },
    { q: 'Wer fährt mit dem Fahrrad?', s: 'Udo, Vera, Wiebke und Xenia kommen auf verschiedene Weise zur Schule: mit dem Fahrrad, mit dem Bus, mit dem Roller oder mit dem Skateboard. Wiebke fährt mit dem Bus. Udo fährt weder mit dem Fahrrad noch mit dem Roller. Vera fährt nicht mit dem Fahrrad.', right: 'Xenia', wrong: ['Udo', 'Vera'] },
    { q: 'Was pflanzt Zeno?', s: 'Yara, Zeno, Ama und Bo pflanzen je etwas: eine Bohne, eine Sonnenblume, eine Tomate oder einen Kürbis. Ama pflanzt die Tomate. Bo pflanzt nicht die Bohne und nicht den Kürbis. Yara pflanzt nicht die Bohne.', right: 'eine Bohne', wrong: ['einen Kürbis', 'eine Sonnenblume'] },
    { q: 'Wer bringt Kekse mit?', s: 'Cora, Dario, Ella und Fritz bringen je etwas für die Pause mit: Kekse, Käse, eine Orange oder einen Joghurt. Dario bringt Käse. Cora bringt weder Kekse noch Joghurt. Fritz bringt keinen Joghurt.', right: 'Fritz', wrong: ['Cora', 'Ella'] },
    { q: 'Wer bringt einen Joghurt mit?', s: 'Cora, Dario, Ella und Fritz bringen je etwas für die Pause mit: Kekse, Käse, eine Orange oder einen Joghurt. Dario bringt Käse. Cora bringt weder Kekse noch Joghurt. Fritz bringt keinen Joghurt.', right: 'Ella', wrong: ['Cora', 'Fritz'] },
  ]);
  // Logicals with «entweder … oder» clues (three children, three things)
  reg('G2-344', [
    { q: 'Wer hat den Roller?', s: 'Lena, Mats und Ole haben je ein Fahrzeug: ein Fahrrad, einen Roller oder ein Skateboard. Mats hat das Skateboard. Lena hat entweder das Fahrrad oder das Skateboard.', right: 'Ole', wrong: ['Lena', 'Mats'] },
    { q: 'Welche Farbe hat Pias Rucksack?', s: 'Pia, Can und Jule haben je einen Rucksack: einen roten, einen grünen oder einen blauen. Can hat den blauen. Jule hat entweder den blauen oder den roten.', right: 'grün', wrong: ['rot', 'blau'] },
    { q: 'Wer isst die Birne?', s: 'Tim, Aylin und Noah essen je ein Obst: einen Apfel, eine Birne oder eine Banane. Tim isst den Apfel. Aylin isst entweder den Apfel oder die Banane.', right: 'Noah', wrong: ['Tim', 'Aylin'] },
    { q: 'Welches Tier malt Mila?', s: 'Mila, Jonas und Ece malen je ein Tier: einen Hund, eine Katze oder ein Pferd. Ece malt den Hund. Jonas malt entweder den Hund oder das Pferd.', right: 'eine Katze', wrong: ['einen Hund', 'ein Pferd'] },
    { q: 'Wer spielt Fußball?', s: 'Lukas, Hanna und Elif spielen je ein Spiel: Fußball, Verstecken oder Fangen. Elif spielt Verstecken. Hanna spielt entweder Verstecken oder Fangen.', right: 'Lukas', wrong: ['Hanna', 'Elif'] },
    { q: 'Was liest Ben?', s: 'Ben, Lotta und Emre lesen je ein Buch: einen Comic, ein Märchenbuch oder ein Tierbuch. Emre liest das Tierbuch. Lotta liest entweder den Comic oder das Tierbuch.', right: 'ein Märchenbuch', wrong: ['einen Comic', 'ein Tierbuch'] },
  ]);
  // Logicals with two features (three children, a thing and a colour, a day or a size each)
  const NAPF = 'Anna, Bela und Cem haben je ein Haustier und einen Napf. Die Tiere: Hund, Katze, Hase. Die Näpfe: rot, blau, gelb. Anna hat den Hund. Der Hase frisst aus dem gelben Napf. Bela hat nicht den Hasen. Annas Napf ist nicht rot.';
  reg('G3-379', [
    { q: 'Welche Farbe hat Belas Napf?', s: NAPF, right: 'rot', wrong: ['blau', 'gelb'] },
    { q: 'Wer hat den Hasen?', s: NAPF, right: 'Cem', wrong: ['Anna', 'Bela'] },
    { q: 'Welche Farbe hat Danas Fahrzeug?', s: 'Dana, Emil und Frida fahren je ein Fahrzeug in einer Farbe. Die Fahrzeuge: Fahrrad, Roller, Skateboard. Die Farben: grün, rot, weiß. Emil fährt Roller. Das Fahrrad ist grün. Dana fährt nicht Fahrrad. Emils Roller ist nicht weiß.', right: 'weiß', wrong: ['grün', 'rot'] },
    { q: 'Was trinkt Ivo?', s: 'Gil, Hana und Ivo essen je ein Brot und trinken etwas dazu. Die Brote: Käsebrot, Wurstbrot, Honigbrot. Die Getränke: Milch, Saft, Tee. Hana isst das Honigbrot. Zum Käsebrot gibt es Tee. Ivo isst nicht das Käsebrot. Hana trinkt keine Milch.', right: 'Milch', wrong: ['Saft', 'Tee'] },
    { q: 'An welchem Tag spielt Lia?', s: 'Jan, Kim und Lia spielen je ein Instrument, jedes an einem anderen Tag. Die Instrumente: Gitarre, Flöte, Trommel. Die Tage: Montag, Mittwoch, Freitag. Kim spielt Flöte. Die Trommel ist am Montag dran. Lia spielt nicht Trommel. Kim spielt nicht am Freitag.', right: 'am Freitag', wrong: ['am Montag', 'am Mittwoch'] },
    { q: 'Welche Blume pflanzt Mo?', s: 'Mo, Nele und Otto pflanzen je eine Blume in einen Topf. Die Blumen: Tulpe, Rose, Sonnenblume. Die Töpfe: groß, mittel, klein. Nele pflanzt die Rose. Die Sonnenblume kommt in den großen Topf. Otto pflanzt nicht die Sonnenblume. Neles Topf ist nicht klein.', right: 'die Sonnenblume', wrong: ['die Tulpe', 'die Rose'] },
  ]);
};
