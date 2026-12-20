/**
 * lit-de-c4-3.js — words, texts and facts of the Klasse-3 pages of Batch DE-LIT-C4 (2026-12-17). Every closed item has
 * ONE right answer; the wrong options come from another category or break the rule the item teaches.
 */
'use strict';

// G3-433 preparing a talk
const MEDIA = [
  ['Alle sollen die Teile einer Blume sehen und benennen können.', 'ein Plakat mit einer beschrifteten Zeichnung', ['eine Tonaufnahme', 'ein Brief']],
  ['Du willst zeigen, wie sich ein Kreisel dreht.', 'den Kreisel mitbringen und vorführen', ['ein Plakat mit viel Text', 'eine Tabelle']],
  ['Du willst zeigen, wie viele Kinder welches Haustier haben.', 'ein Säulendiagramm', ['ein Gedicht', 'eine Tonaufnahme']],
  ['Du willst den Klang einer Geige vorstellen.', 'eine Tonaufnahme', ['ein Säulendiagramm', 'eine Landkarte']],
  ['Du willst zeigen, wo Australien liegt.', 'eine Weltkarte', ['eine Tonaufnahme', 'ein Rezept']],
  ['Du willst dir merken, was du als Nächstes sagst.', 'Stichwortkarten', ['ein Säulendiagramm', 'eine Tonaufnahme']],
];
const HELPS = [
  ['Ich schaue die Zuhörer an.', 0], ['Ich spreche laut und deutlich.', 0], ['Ich mache an den Pausenzeichen eine kurze Pause.', 0], ['Ich stehe gerade und ruhig.', 0], ['Ich atme vor dem Anfang tief ein.', 0],
  ['Ich lese alles schnell vom Blatt ab.', 1], ['Ich drehe mich zur Tafel und spreche zur Wand.', 1], ['Ich halte die Hand vor den Mund.', 1], ['Ich kaue beim Vortrag Kaugummi.', 1], ['Ich spreche so leise, dass nur die erste Reihe mich hört.', 1],
];
const HELPS_COLS = ['hilft', 'hilft nicht'];
const CUES = [
  ['Igel sind Säugetiere', 'Sie fressen Käfer und Würmer', 'Im Winter halten sie Winterschlaf'],
  ['Mein Buch heißt „Das Sams“', 'Es ist lustig und spannend', 'Ich empfehle es allen Kindern'],
  ['Der Löwenzahn blüht gelb', 'Dann wird er zur Pusteblume', 'Der Wind trägt die Samen fort'],
  ['Bienen leben im Bienenstock', 'Sie sammeln Nektar aus Blüten', 'Daraus machen sie Honig'],
];
const BREATH = ['Ich stelle mich gerade hin, die Füße fest auf dem Boden.', 'Ich atme langsam durch die Nase ein.', 'Ich halte den Atem kurz an.', 'Ich atme langsam durch den Mund aus.'];

// G3-434 comparing solutions: the task «find all nouns», two children's solutions
const NOUNSENT = [
  ['Der kleine Hund spielt im Garten mit einem Ball.', ['Hund', 'Garten', 'Ball'], ['kleine', 'spielt']],
  ['Am Morgen trinkt die Oma einen Tee in der Küche.', ['Morgen', 'Oma', 'Tee', 'Küche'], ['trinkt', 'einen']],
  ['Die Kinder bauen am Strand eine Burg aus Sand.', ['Kinder', 'Strand', 'Burg', 'Sand'], ['bauen', 'eine']],
  ['Im Winter fährt Lena mit ihrem Schlitten den Berg hinunter.', ['Winter', 'Lena', 'Schlitten', 'Berg'], ['fährt', 'hinunter']],
  ['Der Bäcker backt am Abend frisches Brot für das Fest.', ['Bäcker', 'Abend', 'Brot', 'Fest'], ['backt', 'frisches']],
];
const GROUPWORK = [
  ['Wir haben zuerst den Satz laut gelesen.', 0], ['Wir haben jedes Wort mit dem Artikel geprüft.', 0], ['Wir haben die Nomen farbig unterstrichen.', 0],
  ['Wir haben vier Nomen gefunden.', 1], ['Unsere Liste war am Ende vollständig.', 1], ['Ein Wort auf unserer Liste war kein Nomen.', 1],
  ['Jedes Kind durfte etwas sagen.', 2], ['Wir haben einander ausreden lassen.', 2], ['Ben hat allein gearbeitet und nicht geholfen.', 2],
];
const GROUPWORK_COLS = ['Lernweg', 'Lösung', 'Zusammenarbeit'];
const TEAMFB = [
  ['Ihr habt gut zugehört. Lasst beim nächsten Mal bitte auch Ali ausreden.', 0], ['Eure Liste war vollständig. Prüft das letzte Wort noch einmal mit dem Artikel.', 0], ['Ihr habt euch gut abgewechselt. Schreibt beim nächsten Mal sauberer.', 0], ['Mir hat gefallen, wie ihr euch geholfen habt. Sprecht beim nächsten Mal leiser.', 0],
  ['Ihr wart total schlecht.', 1], ['Das hätte ich viel besser gemacht.', 1], ['Ali hat eh nichts gewusst.', 1], ['Langweilig.', 1],
];
const TEAMFB_COLS = ['hilfreich', 'nicht hilfreich'];
const TEAMSHEET = ['Jedes Kind durfte etwas sagen.', 'Wir haben einander ausreden lassen.', 'Wir haben unsere Lösung geprüft.', 'Wir waren rechtzeitig fertig.'];

// G3-435 learning talk, plan, diary
const TALKS = [
  { who: 'Ida', lines: ['Lehrerin: Ida, deine Geschichte ist spannend. Lies sie vor dem Abgeben noch einmal laut, dann findest du fehlende Wörter.', 'Ida: Und was ist mit der Rechtschreibung?', 'Lehrerin: Übe die Wörter mit ie mit deiner Wörterkartei.'],
    tips: ['Die Geschichte vor dem Abgeben laut lesen.', 'Die Wörter mit ie mit der Wörterkartei üben.'], not: ['Die Geschichte kürzer schreiben.', 'Mehr Bilder malen.', 'Schneller schreiben.'] },
  { who: 'Jonas', lines: ['Lehrer: Jonas, du liest schon flüssig. Bei langen Wörtern hilft dir das Silbenbogen-Lesen.', 'Jonas: Und beim Vorlesen vor der Klasse?', 'Lehrer: Übe den Text vorher mit einem Lesepartner.'],
    tips: ['Lange Wörter in Silbenbögen lesen.', 'Den Text vorher mit einem Lesepartner üben.'], not: ['Nur kurze Bücher lesen.', 'Leiser vorlesen.', 'Den Text auswendig lernen.'] },
  { who: 'Mira', lines: ['Lehrerin: Mira, dein Vortrag war gut verständlich. Schau beim nächsten Mal öfter in die Klasse.', 'Mira: Ich vergesse immer, was als Nächstes kommt.', 'Lehrerin: Dann schreib dir Stichwortkarten.'],
    tips: ['Beim Vortrag öfter in die Klasse schauen.', 'Stichwortkarten schreiben.'], not: ['Den Vortrag ablesen.', 'Schneller sprechen.', 'Ein längeres Plakat malen.'] },
];
const GOALMETH = [
  ['Ich will die Wörter mit ie sicher schreiben.', 'mit der Wörterkartei und dem Partnerdiktat', ['mit einem Hörbuch', 'mit dem Lineal']],
  ['Ich will flüssiger vorlesen.', 'mit dem Lautlese-Tandem', ['mit dem Wörterbuch', 'mit dem Zirkel']],
  ['Ich will mir einen Sachtext besser merken.', 'mit Stichwörtern und Markieren', ['mit Abschreiben in Schönschrift', 'mit dem Taschenrechner']],
  ['Ich will die Satzzeichen richtig setzen.', 'mit lautem Vorlesen und Hören, wo die Stimme sinkt', ['mit dem Silbenschwingen', 'mit der Lupe']],
  ['Ich will im Wörterbuch schneller nachschlagen.', 'mit Übungen zum Abc', ['mit dem Malkasten', 'mit dem Lautlese-Tandem']],
];
const MONTHS = ['September', 'Oktober', 'November'];
const DIARY = ['Heute habe ich zum ersten Mal ein ganzes Kapitel allein gelesen.', 'Ich habe meine Lernwörter mit der Kartei geübt und nur noch zwei Fehler gemacht.', 'Beim Lautlese-Tandem habe ich als Trainer geholfen.', 'Ich habe einen Buchtipp für die Klasse geschrieben.', 'Mein Vortrag über Igel hat geklappt; ich habe in die Klasse geschaut.', 'Ich habe zum ersten Mal im Wörterbuch nachgeschlagen.'];

// G3-437 thinking steps
// a guess and a conclusion do not always carry «vielleicht» or «also» (SIGNALS: at most 60 % of a column, and every page
// holds a guess or a conclusion without one), so the child sorts by what the sentence does
const STEPS = [
  ['Die Straße ist nass.', 0], ['Auf dem Tisch liegen Krümel.', 0], ['Der Ball liegt im Blumenbeet.', 0], ['Im Schnee sind Spuren mit vier Zehen.', 0], ['Die Blätter am Baum sind gelb.', 0],
  ['Vielleicht hat es geregnet.', 1], ['Vielleicht hat jemand Kuchen gegessen.', 1], ['Ich glaube, jemand hat den Ball ins Beet geschossen.', 1], ['Es könnte eine Katze gewesen sein.', 1], ['Wahrscheinlich hat es in der Nacht geschneit.', 1],
  ['Ben ist älter als Mia, und Mia ist älter als Ali. Also ist Ben älter als Ali.', 2], ['Alle Vögel haben Federn, und eine Amsel ist ein Vogel. Also hat sie Federn.', 2],
  ['Der Schlüssel liegt in der Tasche, im Schrank oder auf dem Tisch. In der Tasche und im Schrank ist er nicht. Darum muss er auf dem Tisch liegen.', 2],
  ['Jeden Montag haben wir Turnen, und heute ist Montag. Darum haben wir heute Turnen.', 2], ['Weil Ida größer ist als Tom und Tom größer ist als Lea, ist Ida auch größer als Lea.', 2],
];
const SIGNALS = { STEPS: { re: /\b(vielleicht|also)\b/i, cols: [1, 2] } };
const STEPS_COLS = ['beobachten', 'vermuten', 'schließen'];
const PETS = [['Hund', 'den Hund'], ['Katze', 'die Katze'], ['Hasen', 'den Hasen'], ['Fisch', 'den Fisch']];
const PUZZLE_KIDS = ['Ben', 'Mia', 'Ali', 'Lea', 'Tom', 'Ida'];

// G3-438 role biography and sound score
const BIOS = [
  { name: 'Ferdinand', tier: 'Fuchs', ein: 'ein Fuchs', pr: 'Er', alter: '7 Jahre', wohnt: 'in einem Bau am Waldrand', mag: 'Heidelbeeren', magnicht: 'laute Hunde', stimme: 'leise und schlau',
    text: 'Ich bin der Fuchs Ferdinand. Ich bin 7 Jahre alt und wohne in einem Bau am Waldrand. Am liebsten esse ich Heidelbeeren. Laute Hunde mag ich gar nicht. Ich spreche leise und schlau, denn ich habe immer einen Plan.' },
  { name: 'Greta', tier: 'Gans', ein: 'eine Gans', pr: 'Sie', alter: '3 Jahre', wohnt: 'auf dem Bauernhof am Teich', mag: 'frisches Gras', magnicht: 'Regenwetter', stimme: 'laut und aufgeregt',
    text: 'Ich bin die Gans Greta. Ich bin 3 Jahre alt und wohne auf dem Bauernhof am Teich. Am liebsten fresse ich frisches Gras. Regenwetter mag ich überhaupt nicht. Ich spreche laut und aufgeregt, denn ich will alles als Erste erzählen.' },
  { name: 'Bruno', tier: 'Bär', ein: 'ein Bär', pr: 'Er', alter: '12 Jahre', wohnt: 'in einer Höhle in den Bergen', mag: 'Honig', magnicht: 'den kalten Winter', stimme: 'tief und langsam',
    text: 'Ich bin der Bär Bruno. Ich bin 12 Jahre alt und wohne in einer Höhle in den Bergen. Am liebsten esse ich Honig. Den kalten Winter mag ich nicht, deshalb schlafe ich dann. Ich spreche tief und langsam, denn ich habe viel Zeit.' },
];
const BIO_FIELDS = [['alter', 'Alter'], ['wohnt', 'Wo wohnt sie?'], ['mag', 'Was mag sie am liebsten?'], ['magnicht', 'Was mag sie nicht?'], ['stimme', 'Wie spricht sie?']];
const SOUNDS = ['Donner grollt', 'Regen prasselt', 'die Tür knarrt', 'Schritte tappen', 'der Wind heult', 'eine Glocke läutet', 'Vögel zwitschern', 'ein Hund bellt'];
const SCENES = [
  { t: 'Das alte Haus', lines: [['Draußen blitzt es, und dann kracht es laut am Himmel.', 'Donner grollt'], ['Die alte Haustür öffnet sich ganz langsam.', 'die Tür knarrt'], ['Jemand geht leise die Treppe hinauf.', 'Schritte tappen'], ['Um Mitternacht schlägt die Kirchturmuhr zwölfmal.', 'eine Glocke läutet']] },
  { t: 'Der Morgen auf dem Land', lines: [['Die Sonne geht auf, und in den Bäumen wird es laut.', 'Vögel zwitschern'], ['Am Hoftor wartet der Hofhund auf den Briefträger.', 'ein Hund bellt'], ['Dann ziehen dunkle Wolken auf, und Tropfen trommeln aufs Dach.', 'Regen prasselt'], ['Der Sturm rüttelt an den Fensterläden.', 'der Wind heult']] },
  { t: 'Der Ausflug', lines: [['Die Kinder laufen über die Holzbrücke.', 'Schritte tappen'], ['Im Dorf ruft die Kirche zum Mittag.', 'eine Glocke läutet'], ['Plötzlich wird es dunkel, und es kracht am Himmel.', 'Donner grollt'], ['Die Kinder retten sich in eine alte Hütte. Die Tür quietscht.', 'die Tür knarrt']] },
];

// G3-439 reading survey
const GENRES = ['Abenteuergeschichten', 'Tiergeschichten', 'Comics', 'Sachbücher', 'Märchen', 'Krimis'];
const TIPS = [
  { kid: 'Lea', title: 'Die Insel der Möwen', why: 'Es ist spannend, und man lernt viel über Vögel.', genre: 'Abenteuergeschichten' },
  { kid: 'Jonas', title: 'Kommissar Krümel', why: 'Man kann selbst mitraten, wer der Dieb ist.', genre: 'Krimis' },
  { kid: 'Elif', title: 'Wie leben Wale?', why: 'Die Fotos sind toll, und alles ist gut erklärt.', genre: 'Sachbücher' },
];

// G3-440 lengthening and double consonants: [sentence with _, right, wrong, the lengthened form or the vowel rule]
const LENGTHEN = [
  ['Der Hun_ bellt laut.', 'd', 't', 'die Hunde'], ['Im Kor_ liegen Äpfel.', 'b', 'p', 'die Körbe'], ['Wir wandern auf den Ber_.', 'g', 'k', 'die Berge'], ['Der Zwer_ hat eine rote Mütze.', 'g', 'k', 'die Zwerge'],
  ['Das Kin_ lacht.', 'd', 't', 'die Kinder'], ['Der Zu_ fährt ab.', 'g', 'k', 'die Züge'], ['Das Bro_ ist frisch.', 't', 'd', 'die Brote'], ['Das Wasser ist kal_.', 't', 'd', 'kälter'],
  ['Mein Hem_ ist blau.', 'd', 't', 'die Hemden'], ['Der Die_ rennt weg.', 'b', 'p', 'die Diebe'], ['Die Blume ist gel_.', 'b', 'p', 'die gelbe Blume'], ['Der Ball ist run_.', 'd', 't', 'der runde Ball'],
  ['Mein Opa ist star_.', 'k', 'g', 'stärker'], ['Das Fahrra_ ist neu.', 'd', 't', 'die Fahrräder'], ['Im Wal_ stehen hohe Bäume.', 'd', 't', 'die Wälder'], ['Das Schil_ zeigt nach links.', 'd', 't', 'die Schilder'],
];
const DOUBLE = [
  ['Der Te_er ist voll.', 'll', 'l', 'kurz'], ['Die So_e scheint.', 'nn', 'n', 'kurz'], ['Die Su_e ist heiß.', 'pp', 'p', 'kurz'], ['Wir trinken Wa_er.', 'ss', 's', 'kurz'],
  ['Meine Bri_e ist neu.', 'll', 'l', 'kurz'], ['Ich fahre mit dem Ro_er.', 'll', 'l', 'kurz'], ['Auf dem Ze_el steht mein Name.', 'tt', 't', 'kurz'], ['Die Pu_e schläft im Bett.', 'pp', 'p', 'kurz'],
  ['Meine Ho_e ist blau.', 's', 'ss', 'lang'], ['Die Na_e läuft.', 's', 'ss', 'lang'], ['Die Ro_e duftet.', 's', 'ss', 'lang'], ['Der Bo_en ist nass.', 'd', 'dd', 'lang'],
  ['An der Ta_el steht ein Satz.', 'f', 'ff', 'lang'], ['Das Spie_ macht Spaß.', 'l', 'll', 'lang'], ['Der O_en ist heiß.', 'f', 'ff', 'lang'], ['Wir le_en ein Buch.', 's', 'ss', 'lang'],
];
const REASONS = { len: 'Ich verlängere das Wort.', kurz: 'Kurzer Vokal: doppelter Mitlaut.', lang: 'Langer Vokal: einfacher Mitlaut.' };

// G3-441 compound nouns: [first, its article or word class, head noun, head article, linking letters, the compound]
const COMP = [
  ['das Haus', 'Nomen', 'Tür', 'die', '', 'Haustür'], ['der Apfel', 'Nomen', 'Baum', 'der', '', 'Apfelbaum'], ['der Fuß', 'Nomen', 'Ball', 'der', '', 'Fußball'], ['das Buch', 'Nomen', 'Seite', 'die', '', 'Buchseite'],
  ['die Blume', 'Nomen', 'Topf', 'der', 'n', 'Blumentopf'], ['die Sonne', 'Nomen', 'Schirm', 'der', 'n', 'Sonnenschirm'], ['der Geburtstag', 'Nomen', 'Kuchen', 'der', 's', 'Geburtstagskuchen'], ['die Arbeit', 'Nomen', 'Platz', 'der', 's', 'Arbeitsplatz'],
  ['der Liebling', 'Nomen', 'Buch', 'das', 's', 'Lieblingsbuch'], ['der Hund', 'Nomen', 'Hütte', 'die', 'e', 'Hundehütte'], ['das Schwein', 'Nomen', 'Stall', 'der', 'e', 'Schweinestall'], ['das Kind', 'Nomen', 'Garten', 'der', 'er', 'Kindergarten'],
  ['rot', 'Adjektiv', 'Kohl', 'der', '', 'Rotkohl'], ['klein', 'Adjektiv', 'Stadt', 'die', '', 'Kleinstadt'], ['groß', 'Adjektiv', 'Mutter', 'die', '', 'Großmutter'], ['hoch', 'Adjektiv', 'Haus', 'das', '', 'Hochhaus'],
  ['schwimmen', 'Verb', 'Bad', 'das', '', 'Schwimmbad'], ['schreiben', 'Verb', 'Tisch', 'der', '', 'Schreibtisch'], ['spielen', 'Verb', 'Platz', 'der', '', 'Spielplatz'], ['backen', 'Verb', 'Ofen', 'der', '', 'Backofen'],
];
const FUGEN = ['—', 's', 'n', 'e', 'er'];

// G3-442 umbrella terms
const SUPERS = [
  ['Möbel', ['Tisch', 'Stuhl', 'Schrank', 'Bett', 'Sofa', 'Regal']], ['Werkzeug', ['Hammer', 'Säge', 'Zange', 'Schraubenzieher', 'Bohrer']], ['Obst', ['Apfel', 'Birne', 'Kirsche', 'Banane', 'Pflaume']],
  ['Gemüse', ['Möhre', 'Gurke', 'Paprika', 'Erbse', 'Kohl']], ['Kleidung', ['Hose', 'Jacke', 'Pullover', 'Mütze', 'Hemd']], ['Fahrzeuge', ['Auto', 'Bus', 'Fahrrad', 'Zug', 'Lastwagen']],
  ['Musikinstrumente', ['Geige', 'Trommel', 'Flöte', 'Gitarre', 'Klavier']], ['Vögel', ['Amsel', 'Meise', 'Spatz', 'Storch', 'Eule']], ['Blumen', ['Rose', 'Tulpe', 'Nelke', 'Lilie', 'Sonnenblume']], ['Getränke', ['Saft', 'Wasser', 'Milch', 'Tee', 'Kakao']], ['Insekten', ['Biene', 'Ameise', 'Fliege', 'Libelle', 'Mücke']],
];
// from level 2 on the odd word comes from a NEAR group (Apfel among Gurke, Möhre, Kohl; Libelle among Amsel, Meise, Spatz)
const NEAR = { Obst: 'Gemüse', Gemüse: 'Obst', Vögel: 'Insekten', Insekten: 'Vögel', Blumen: 'Gemüse' };

// G3-443 sentence types: [sentence without its mark, type, mark]
const STYPES = [
  ['Der Hund schläft im Korb', 0, '.'], ['Morgen fahren wir ans Meer', 0, '.'], ['Lena hat einen neuen Roller', 0, '.'], ['Im Herbst fallen die Blätter', 0, '.'],
  ['Wo ist mein Turnbeutel', 1, '?'], ['Kommst du heute zu mir', 1, '?'], ['Wie spät ist es', 1, '?'], ['Hast du deine Hausaufgaben gemacht', 1, '?'],
  ['Hurra, wir haben gewonnen', 2, '!'], ['Au, das tut weh', 2, '!'], ['Oh, was für ein schöner Regenbogen', 2, '!'], ['Igitt, eine Spinne', 2, '!'],
  ['Mach bitte die Tür zu', 3, '!'], ['Räum dein Zimmer auf', 3, '!'], ['Gib mir sofort den Ball zurück', 3, '!'], ['Komm schnell her', 3, '!'],
];
const STYPE_COLS = ['Aussage', 'Frage', 'Ausruf', 'Aufforderung'];
const EFFECT = ['Er teilt etwas mit.', 'Er will etwas wissen.', 'Er zeigt ein starkes Gefühl.', 'Er will, dass jemand etwas tut.'];

// G3-260 nonsense words: {N:…} noun, {V:…} verb, {A:…} adjective
// only invented words: no real word and no word built on a real stem (no «wuschelig», «bimmeln», «knollig», «Wumms»),
// so the child finds the word class by its mark (article, personal form, comparison), never by its meaning
const QUATSCH = [
  'Der {N:Schnolf} {V:flumpt} {A:schlinker} als die {N:Fribbel} und {V:wuxt} dabei.', 'Die {N:Murfel} {V:quompelt} am {A:pruffelsten} im {N:Tulk} beim {N:Gorfel}.', 'Wir {V:gnurzen} mit dem {N:Plimpf}, denn er ist {A:plunkiger} und {A:flozziger} als das {N:Wummel}.',
  'Das {N:Krübel} {V:zwiffelt} {A:mupsiger} als der {N:Fronk}.', 'Mein {N:Schlabbo} {V:rapselt} und {V:schnorbelt} heute {A:frunkeliger} als gestern.', 'Ein {N:Quorx} {V:flatzelt} am {A:glumpsten} von allen {N:Bimbeln}.',
  'Ihr {V:schnarbelt} den {N:Pilox} {A:wiffeliger} als die {N:Fanze}.',
];
const WCLASS = { N: 'Nomen', V: 'Verb', A: 'Adjektiv' };
const SIGN = { N: 'Artikel davor', V: 'Personalform', A: 'Vergleichsform' };

// G3-261 time words and verb forms: 0 Vergangenheit · 1 Gegenwart · 2 Zukunft
const TIMEW = [['gestern', 0], ['früher', 0], ['letzte Woche', 0], ['vorhin', 0], ['jetzt', 1], ['in diesem Augenblick', 1], ['im Moment', 1], ['morgen', 2], ['nächste Woche', 2], ['übermorgen', 2]];
const TIME_COLS = ['Vergangenheit', 'Gegenwart', 'Zukunft'];
const VFORMS = [
  ['Gestern ___ wir Fußball.', 'spielten', ['spielen'], 0], ['Früher ___ Oma auf einem Bauernhof.', 'wohnte', ['wohnt'], 0], ['Letzte Woche ___ ich ein Buch.', 'las', ['lese'], 0], ['Vorhin ___ es stark.', 'regnete', ['regnet'], 0],
  ['Gestern ___ Ben zu spät.', 'kam', ['kommt'], 0], ['Früher ___ hier ein alter Baum.', 'stand', ['steht'], 0],
  ['Jetzt ___ Mia ein Bild.', 'malt', ['malte'], 1], ['Schau, jetzt ___ der Bus um die Ecke.', 'fährt', ['fuhr'], 1], ['Im Moment ___ die Kinder Pause.', 'haben', ['hatten'], 1], ['Jetzt ___ ich meine Hausaufgaben.', 'mache', ['machte'], 1],
  ['Im Moment ___ das Telefon.', 'klingelt', ['klingelte'], 1], ['Im Moment ___ es draußen.', 'schneit', ['schneite'], 1],
];
const OTHERW = ['Haus', 'schnell', 'Hund', 'grün', 'laufen', 'Tisch', 'leise'];

// G3-262 dialect, colloquial, standard (Saxon dialect)
const VARIETY = [['Nischel', 'Birne', 'Kopf'], ['Gusche', 'Klappe', 'Mund'], ['nu', 'jep', 'ja'], ['ni', 'nich', 'nicht'], ['e bissl', 'n bisschen', 'ein bisschen']];
const VAR_COLS = ['Dialekt', 'Umgangssprache', 'Standardsprache'];
const DIALECT = [['Nischel', 'Kopf', ['Mund', 'Brot']], ['Gusche', 'Mund', ['Kopf', 'Hose']], ['Bemme', 'Butterbrot', ['Pfannkuchen', 'Unterhose']], ['Plinse', 'Pfannkuchen', ['Butterbrot', 'Kopf']], ['Schlüpper', 'Unterhose', ['Mund', 'Pfannkuchen']], ['nu', 'ja', ['nein', 'nicht']]];
const PLACES = [
  ['Du hältst vor der Klasse einen Vortrag.', 0], ['Die Sprecherin liest im Radio die Nachrichten.', 0], ['Du schreibst einen Brief an den Bürgermeister.', 0], ['Du erklärst einem Kind aus Hamburg den Weg.', 0],
  ['Du spielst mit deinem Freund auf dem Hof.', 1], ['Du erzählst Oma am Küchentisch von deinem Tag.', 1], ['Du rufst deinem Bruder im Garten etwas zu.', 1], ['Du telefonierst mit deiner Freundin aus der Nachbarschaft.', 1],
];
const PLACE_COLS = ['Standardsprache ist wichtig', 'Dialekt geht auch'];

// G3-263 misunderstandings
const MISS = [
  { s: 'Ben stößt seinen Saft um. Lea grinst und sagt: „Na toll, super gemacht!“', meant: 'Lea meint es nicht ernst; es ist kein Lob.', w: ['Lea lobt Ben ehrlich, weil er so geschickt war.', 'Lea möchte auch Saft.'], clar: 'Meinst du das ernst oder machst du einen Spaß?', cw: ['Warum bist du eigentlich immer so gemein zu mir?', 'Wo ist der Saft?'] },
  { s: 'Mia fragt: „Kannst du mir mal den Stift geben?“ Tim sagt: „Ja, kann ich.“ Dann malt er weiter.', meant: 'Mia möchte, dass Tim ihr den Stift gibt.', w: ['Mia will wissen, ob Tim stark genug ist.', 'Mia will Tim den Stift schenken.'], clar: 'Gibst du mir bitte jetzt den Stift?', cw: ['Malst du gern mit diesen bunten Stiften?', 'Warum ist der Stift rot?'] },
  { s: 'Opa sagt: „Zieh dir was Warmes an!“ Ali setzt eine Mütze auf und geht im T-Shirt hinaus.', meant: 'Opa meint warme Kleidung, auch eine Jacke.', w: ['Opa meint nur eine Mütze und sonst nichts.', 'Opa will, dass Ali drinnen bleibt.'], clar: 'Meinst du nur eine Mütze oder auch eine Jacke?', cw: ['Wie spät ist es?', 'Darf ich nachher draußen noch ein großes Eis essen?'] },
  { s: 'Lena sagt ganz leise und mit gesenktem Kopf: „Mir geht es gut.“', meant: 'Es geht Lena wahrscheinlich nicht gut.', w: ['Lena ist heute ganz besonders fröhlich.', 'Lena will gleich spielen.'], clar: 'Du siehst traurig aus. Ist wirklich alles gut?', cw: ['Warum redest du so leise, bist du heute komisch?', 'Spielst du mit?'] },
  { s: 'Die Lehrerin sagt: „Ihr könnt jetzt einpacken.“ Jonas packt seine Brotdose aus und isst.', meant: 'Die Kinder sollen ihre Sachen in den Ranzen packen.', w: ['Die Kinder sollen frühstücken.', 'Die Kinder sollen Geschenke in buntes Papier einpacken.'], clar: 'Sollen wir die Schulsachen in den Ranzen packen?', cw: ['Was gibt es heute in der Pause Leckeres zum Frühstück?', 'Wann ist Sport?'] },
];

// G3-264 children's search engine
const SEARCH = [
  { q: 'Wie lange schläft ein Igel im Winter?', words: ['Igel Winterschlaf', ['Tiere', 'Hallo, ich will etwas wissen']],
    hits: [{ kind: 'right', site: 'Tierlexikon für Kinder', t: 'Der Igel und sein Winterschlaf', s: 'Igel schlafen von November bis März, also etwa fünf Monate.' }, { kind: 'ad', site: 'Spielzeugladen', t: 'Igel-Kuscheltier jetzt kaufen!', s: 'Weich und flauschig, nur heute im Angebot.' }, { kind: 'off', site: 'Rezepte für Kinder', t: 'Igel-Brötchen backen', s: 'So backst du lustige Brötchen in Igelform.' }],
    info: ['Igel schlafen etwa fünf Monate.', ['Igel schlafen etwa eine Woche.', 'Igel-Brötchen sind lecker.']] },
  { q: 'Wie viele Beine hat eine Spinne?', words: ['Spinne Beine', ['Insekten und Tiere', 'Spinnen sind toll']],
    hits: [{ kind: 'off', site: 'Basteln mit Kindern', t: 'Spinnennetz aus Wolle basteln', s: 'Du brauchst Wolle, Schere und Kleber.' }, { kind: 'right', site: 'Tierlexikon für Kinder', t: 'Spinnen: Körper und Beine', s: 'Spinnen haben acht Beine. Insekten haben nur sechs.' }, { kind: 'ad', site: 'Spielwaren', t: 'Gruselspinne mit Licht kaufen', s: 'Leuchtet im Dunkeln!' }],
    info: ['Spinnen haben acht Beine.', ['Spinnen haben sechs Beine.', 'Man braucht Wolle und Kleber.']] },
  { q: 'Woraus machen Bienen Honig?', words: ['Bienen Honig', ['Essen', 'Was ist süß und gelb?']],
    hits: [{ kind: 'ad', site: 'Honigladen', t: 'Bester Honig im Glas – jetzt bestellen', s: 'Drei Gläser zum Sonderpreis.' }, { kind: 'off', site: 'Lieder für Kinder', t: 'Summ, summ, summ – Liedtext', s: 'Bienchen, summ herum!' }, { kind: 'right', site: 'Sachwissen für Kinder', t: 'Wie Bienen Honig machen', s: 'Bienen sammeln Nektar aus Blüten und machen daraus im Stock Honig.' }],
    info: ['Bienen machen Honig aus Nektar.', ['Bienen machen Honig aus Wasser.', 'Drei Gläser kosten weniger.']] },
  { q: 'Warum ist der Himmel blau?', words: ['Himmel blau warum', ['Farben', 'Wetter morgen']],
    hits: [{ kind: 'right', site: 'Kinder fragen – Forscher antworten', t: 'Warum der Himmel blau ist', s: 'Das Sonnenlicht wird in der Luft gestreut, und blaues Licht am stärksten.' }, { kind: 'off', site: 'Malen mit Kindern', t: 'Himmel malen mit Wasserfarben', s: 'Nimm viel Wasser und wenig Blau.' }, { kind: 'ad', site: 'Farbenmarkt', t: 'Malkasten mit 24 Farben kaufen', s: 'Für kleine Künstler.' }],
    info: ['Blaues Licht wird in der Luft am stärksten gestreut.', ['Der Himmel ist blau angemalt.', 'Man braucht viel Wasser.']] },
];

// G3-265 a request to the head teacher
const LETTER = ['Lindenstadt, 12. März', 'Sehr geehrte Frau Schulz,', 'wir, die Klasse 3b, bitten Sie um ', 'Mit freundlichen Grüßen', 'Ihre Klasse 3b'];
const ASKS = [
  ['einen zweiten Fußball für die Pause', 'weil der alte Ball kaputt ist und viele Kinder spielen wollen.', ['weil wir dann in der Mathestunde einfach draußen spielen können.', 'weil Fußball rund ist.']],
  ['ein Regal für unsere Klassenbücherei', 'weil unsere Bücher auf dem Boden liegen und kaputtgehen.', ['weil Regale braun sind und im Möbelhaus immer so schön aussehen.', 'weil wir nicht lesen wollen.']],
  ['einen Ausflug in den Zoo', 'weil wir im Sachunterricht gerade Wildtiere durchnehmen.', ['weil wir an dem Tag dann keine Schule und keine Hausaufgaben haben.', 'weil der Bus groß ist.']],
  ['Pflanzen für unseren Schulgarten', 'weil wir im Frühling Gemüse anbauen und beobachten möchten.', ['weil Pflanzen grün sind.', 'weil wir dann im Garten spielen und keine Hausaufgaben machen müssen.']],
];
const GREET = ['Sehr geehrte Frau Schulz,', ['Hallo Frau Schulz!', 'Hallo, liebe Frau Schulz, wie geht es dir?']];
const BYE = ['Mit freundlichen Grüßen', ['Tschüss, ihr!', 'Hau rein und bis zum nächsten Mal!']];

// G3-266 fables as comics: panels [[pictures], speaker, bubble]
// every speech bubble of a panel stands word for word in the text, once, and the sentence that leads into it names the
// speaker (never only «sie» or «er»), so «Wer sagt das?» has one answer read from the text
const FABLES = [
  { t: 'Der Fuchs und der Rabe', text: 'Ein Rabe sitzt mit einem Stück Käse auf einem Ast. Da kommt der Fuchs und ruft: „Guten Tag, lieber Rabe!“ Dann schmeichelt der Fuchs: „Du singst bestimmt wunderschön!“ Der Rabe will singen, öffnet den Schnabel und krächzt: „Kraaa!“ Der Käse fällt herunter. Der Fuchs schnappt ihn und lacht: „Danke für den Käse!“',
    who: { fox: ['animals/fox', 'der Fuchs'], crow: ['birds 2/crow', 'der Rabe'] },
    panels: [[['fox', 'crow', 'cheese'], 'fox', 'Guten Tag, lieber Rabe!'], [['fox', 'crow', 'cheese'], 'fox', 'Du singst bestimmt wunderschön!'], [['crow', 'fox'], 'crow', 'Kraaa!'], [['fox', 'cheese'], 'fox', 'Danke für den Käse!']] },
  { t: 'Die Heuschrecke und die Ameise', text: 'Im Sommer zirpt die Heuschrecke den ganzen Tag und ruft: „Komm, sing doch mit mir!“ Doch die Ameise antwortet: „Nein, ich sammle Körner für den Winter.“ Dann kommt der Winter. Die Heuschrecke friert und jammert: „Mir ist kalt, und ich habe Hunger.“ Da sagt die Ameise: „Ich teile mit dir, aber sammle nächstes Jahr selbst!“',
    who: { heu: ['Things That Fly/grasshopper', 'die Heuschrecke'], ameise: ['forest creatures/ant', 'die Ameise'] },
    panels: [[['heu', 'ameise', 'sun'], 'heu', 'Komm, sing doch mit mir!'], [['ameise', 'sun'], 'ameise', 'Nein, ich sammle Körner für den Winter.'], [['heu', 'snow'], 'heu', 'Mir ist kalt, und ich habe Hunger.'], [['ameise', 'heu', 'snow'], 'ameise', 'Ich teile mit dir, aber sammle nächstes Jahr selbst!']] },
];
const FABLE_PROPS = { cheese: 'breakfast/cheese', sun: 'space/sun', snow: 'weather/snowflake' };
const COMIC_DIFF = ['Im Comic sieht man die Tiere; ihre Worte stehen in Sprechblasen.', ['Im Comic kommen viel mehr Tiere vor als im Text der Fabel.', 'Im Comic endet die Geschichte ganz anders, nämlich mit einem großen Fest.']];

// G3-267 reading speed
// about 120 words each, so a minute of reading at Klasse-3 pace (70-100 words) ends inside the text; no child of
// PASS_KIDS appears in a text
const PASSAGES = [
  'Am Samstag fährt Familie Berger an den See. Die Kinder packen Badesachen, Bälle und eine große Decke ein. Am See ist es schon warm. Paul springt sofort ins Wasser, und seine Schwester Marie baut eine Burg aus Sand. Mittags essen alle belegte Brote und Äpfel. Danach schlafen die Eltern im Schatten, und die Kinder suchen am Ufer nach Muscheln und bunten Steinen. Marie findet einen glatten weißen Stein, der wie ein Herz aussieht. Paul entdeckt eine kleine Kröte zwischen den Steinen. Vorsichtig nimmt er sie in die Hand und zeigt sie seiner Schwester. Dann setzt er sie wieder ins Gras. Am Abend packt die Familie alles ein und fährt müde, aber glücklich nach Hause.',
  'In der Nacht wird es im Wald lebendig. Die Eule sitzt auf einem Ast und hört genau hin. Unter den Blättern raschelt eine Maus. Ein Fuchs schleicht leise über den Weg und schnuppert. Der Igel sucht unter der Hecke nach Käfern und Würmern. Eine Fledermaus flattert zwischen den Bäumen hin und her und fängt Mücken. Auf der Lichtung steht ein Reh und horcht. Als ein Ast knackt, springt es schnell davon. Die Eule ruft laut: „Schuhu!“ Dann fliegt sie lautlos los und sucht nach Futter. Am Morgen, wenn die Sonne aufgeht, kriechen die Nachttiere in ihre Verstecke und schlafen bis zum Abend. Dann wachen die Vögel auf und singen ihr Morgenlied.',
  'Lisa hat heute Geburtstag und wird neun Jahre alt. Schon beim Frühstück steht ein Kuchen mit Kerzen auf dem Tisch. Lisa pustet alle Kerzen auf einmal aus. Am Nachmittag kommen ihre Freundinnen und Freunde. Zuerst packt Lisa die Geschenke aus. Sie bekommt ein Buch über Pferde, ein buntes Puzzle und einen kleinen Rucksack. Ihr Bruder Tim hat ein großes Bild für sie gemalt. Dann spielen die Kinder Topfschlagen und suchen einen Schatz im Garten. Der Schatz ist eine Kiste voller Süßigkeiten. Danach essen alle Kuchen und trinken Kakao. Zum Schluss singen die Gäste noch einmal laut für Lisa. Am Abend sagt Lisa müde und glücklich: „Das war der schönste Geburtstag von allen!“',
];
const PASS_KIDS = ['Ida', 'Max', 'Elif', 'Noah', 'Lotta'];

// G3-268 reading-aloud tandem
const ROLES = [
  ['Wenn ich geklopft habe, lese ich allein laut weiter.', 0], ['Ich klopfe auf den Tisch, wenn ich allein weiterlesen will.', 0], ['Nach einem Fehler lese ich das Wort richtig nach.', 0], ['Ich lese zuerst zusammen mit meinem Trainer.', 0],
  ['Ich lese leise mit und zeige mit dem Finger mit.', 1], ['Bei einem Fehler sage ich das Wort richtig vor.', 1], ['Wenn mein Partner allein liest, höre ich genau zu.', 1], ['Am Ende lobe ich meinen Leser für eine gute Stelle.', 1],
];
const ROLE_COLS = ['Leser', 'Trainer'];
const METHODS = [
  ['Alle lesen gleichzeitig denselben Text laut.', 'Chorlesen'], ['Die Lehrerin liest einen Satz vor, und die Kinder lesen ihn gleich nach.', 'Echolesen'],
  ['Zwei Kinder lesen zusammen; das sicherere Lesekind hilft dem anderen.', 'Tandemlesen'], ['Jedes Kind liest leise für sich.', 'stilles Lesen'],
];

// G3-269 the library: shelves [code, label]; books [author surname, title, shelf code]
const SHELVES = [['Ti', 'Tiere'], ['Mä', 'Märchen'], ['Sp', 'Sport'], ['Ab', 'Abenteuer'], ['Co', 'Comics'], ['Hö', 'Hörbücher']];
const AUTHORS = ['Becker', 'Fischer', 'Hoffmann', 'Krause', 'Lange', 'Meyer', 'Neumann', 'Richter', 'Schmidt', 'Wagner', 'Zimmer', 'Bauer', 'Koch', 'Wolf', 'Braun', 'Hartmann'];
// [title, shelf, author]: a real book keeps its real author (Lindgren, Dietl, Stevenson, the Brothers Grimm); an invented
// title has an invented author. The signature is the shelf and the first three letters of the author's last name.
const LIB_BOOKS = [
  ['Wie leben Wölfe?', 'Ti', 'Jonas Fischer'], ['Pferde im Stall', 'Ti', 'Lena Hoffmann'], ['Die schönsten Märchen', 'Mä', 'Anna Becker'], ['Rotkäppchen', 'Mä', 'Brüder Grimm'], ['Fußball für Kinder', 'Sp', 'Tim Krause'], ['Schwimmen lernen', 'Sp', 'Mia Lange'],
  ['Die Schatzinsel', 'Ab', 'Robert Louis Stevenson'], ['Abenteuer im Urwald', 'Ab', 'Paul Neumann'], ['Der kleine Ritter als Comic', 'Co', 'Ben Richter'], ['Die Superkatze', 'Co', 'Lea Wagner'], ['Die Olchis (Hörbuch)', 'Hö', 'Erhard Dietl'], ['Pippi Langstrumpf (Hörbuch)', 'Hö', 'Astrid Lindgren'],
];

module.exports = { SIGNALS, NEAR, MEDIA, HELPS, HELPS_COLS, CUES, BREATH, NOUNSENT, GROUPWORK, GROUPWORK_COLS, TEAMFB, TEAMFB_COLS, TEAMSHEET, TALKS, GOALMETH, MONTHS, DIARY, STEPS, STEPS_COLS, PETS, PUZZLE_KIDS, BIOS, BIO_FIELDS, SOUNDS, SCENES,
  GENRES, TIPS, LENGTHEN, DOUBLE, REASONS, COMP, FUGEN, SUPERS, STYPES, STYPE_COLS, EFFECT, QUATSCH, WCLASS, SIGN, TIMEW, TIME_COLS, VFORMS, OTHERW, VARIETY, VAR_COLS, DIALECT, PLACES, PLACE_COLS, MISS, SEARCH, LETTER, ASKS, GREET, BYE,
  FABLES, FABLE_PROPS, COMIC_DIFF, PASSAGES, PASS_KIDS, ROLES, ROLE_COLS, METHODS, SHELVES, AUTHORS, LIB_BOOKS };
