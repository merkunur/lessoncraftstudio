/**
 * lit-de-litb.js — every text, word and fact of Batch DE-LIT-B (German Deutsch Klasse 1-3, Daily Teaching System G5b,
 * 2026-12-16; types/_shared/lit-de-litb*.js, G1-903, G2-887 … G2-892, G3-970 … G3-986). German only. Written as a German
 * Grundschullehrerin writes for Klasse 1-3: du to the child, short sentences, school words (Silbe, Endsilbe, Nomen,
 * Bindewort, Leitwort, Stichwort, Fassung, Lehre, Sage). Facts are true and confirmable (Äsop's fables as German
 * schoolbooks retell them, the Grimm and Perrault versions of Rotkäppchen and Aschenputtel, the German Sagen of Hameln,
 * the Loreley, Rübezahl, the Kölner Heinzelmännchen and Barbarossa, the animals of the German forest).
 * Pictures are library colour pictures ("theme/noun"); the gate checks that the German vocabulary name of each picture is
 * the word the page prints.
 */
'use strict';

/* ======================================================= G1-903 Wortabstände (scope stage 5: M A L I O S E R U N + ist und der die das ich) */
const SATZ = {
  3: ['Ich male Rosen.', 'Ich esse Melone.', 'Ich esse Salami.', 'Ich esse Rosinen.', 'Ich male Mama.', 'Ich male Oma.', 'Ich male Lamas.', 'Ich male Esel.'],
  4: ['Die Rose ist rosa.', 'Die Rose ist lila.', 'Oma ist in Rom.', 'Lisa ist in Rom.', 'Mama und Oma lesen.', 'Mila und Leo lesen.', 'Ole und Nina rennen.', 'Mama und Lisa malen.', 'Uli und Mira lesen.', 'Ina und Ole malen.'],
  6: ['Lisa und Nina malen lila Rosen.', 'Mama und Oma malen rosa Rosen.', 'Mila und Leo lesen in Rom.', 'Die Rose ist lila und rosa.'],
  5: ['Oma und Ole essen Melone.', 'Lisa und Nina essen Salami.', 'Leo und Mila essen Rosinen.', 'Nina und Uli malen Rosen.', 'Mama und Ina malen Lamas.', 'Mama und Oma malen Rosen.'],
};

/* ======================================================= G2-887 Geschichte oder Sachtext? (one topic: a story and a fact text) */
const GESCHICHTE_SACHTEXT = [
  { id: 'igel', topic: 'Igel', about: 'den Igel',
    g: 'Eines Abends hörte Paul ein Rascheln im Garten. Unter der Hecke saß ein kleiner Igel. Paul stellte ihm eine Schale mit Wasser hin und freute sich.',
    s: 'Igel haben Stacheln auf dem Rücken. Sie fressen Käfer, Regenwürmer und Schnecken. Im Winter halten sie Winterschlaf.' },
  { id: 'biene', topic: 'Biene', about: 'die Biene',
    g: 'Die kleine Biene Summ flog zum ersten Mal allein los. Im großen Garten fand sie den Weg nicht mehr. Zum Glück zeigte ihr ein Schmetterling den Weg nach Hause.',
    s: 'Honigbienen leben in einem Bienenstock. Sie fliegen von Blüte zu Blüte und sammeln Nektar. Aus dem Nektar machen sie Honig.' },
  { id: 'schnee', topic: 'Schnee', about: 'den Schnee',
    g: 'Am Morgen rief Mia: „Es hat geschneit!“ Sie zog schnell ihre Stiefel an. Mit ihrem Bruder baute sie einen großen Schneemann.',
    s: 'Schneeflocken bestehen aus winzigen Eiskristallen. Sie entstehen hoch oben in den Wolken. Wenn es warm wird, schmilzt der Schnee zu Wasser.' },
  { id: 'feuerwehr', topic: 'Feuerwehr', about: 'die Feuerwehr',
    g: 'Tim durfte mit seiner Klasse die Feuerwache besuchen. Ein Feuerwehrmann zeigte ihm das große rote Auto. Zum Schluss durfte Tim sogar das Martinshorn einschalten.',
    s: 'Die Feuerwehr löscht Brände. Sie hilft auch bei Unfällen und bei Hochwasser. Die Feuerwehr erreicht man über die Notrufnummer 112.' },
  { id: 'mond', topic: 'Mond', about: 'den Mond',
    g: 'Lina konnte nicht einschlafen. Sie schaute aus dem Fenster und sah den runden Mond. „Gute Nacht, Mond“, flüsterte sie und schlief endlich ein.',
    s: 'Der Mond kreist um die Erde. Er leuchtet nicht selbst. Wir sehen ihn, weil die Sonne ihn anstrahlt.' },
  { id: 'hund', topic: 'Hund', about: 'den Hund',
    g: 'Bello wollte unbedingt mit in den Park. Er holte seine Leine und wedelte mit dem Schwanz. Da lachte Opa und zog seine Jacke an.',
    s: 'Hunde können sehr gut riechen, viel besser als Menschen. Mit ihrer Nase finden sie Spuren. Wenn ihnen warm ist, hecheln sie.' },
  { id: 'apfel', topic: 'Apfel', about: 'den Apfel',
    g: 'Ole kletterte auf den Apfelbaum im Garten. Ganz oben hing ein dicker roter Apfel. Vorsichtig pflückte er ihn für seine Oma.',
    s: 'Äpfel wachsen an Bäumen. Im Frühling blüht der Apfelbaum weiß und rosa. Im Herbst sind die Äpfel reif.' },
  { id: 'eichhoernchen', topic: 'Eichhörnchen', about: 'das Eichhörnchen',
    g: 'Fips, das Eichhörnchen, suchte seine Nüsse. „Wo habe ich sie nur versteckt?“, rief es. Da kam die Amsel und half ihm beim Suchen.',
    s: 'Eichhörnchen leben auf Bäumen. Im Herbst vergraben sie Nüsse und Samen als Vorrat. Ihr buschiger Schwanz hilft ihnen beim Springen.' },
];
/** the features the child ticks on level 2 (the key: which kind of text each belongs to) */
const MERKMALE = [
  { w: 'Es gibt Figuren mit Namen.', k: 'g' },
  { w: 'Es passiert eins nach dem anderen.', k: 'g' },
  { w: 'Oft steht darin „Eines Tages …“.', k: 'g' },
  { w: 'Die Figuren sprechen miteinander.', k: 'g' },
  { w: 'Es erklärt, wie etwas wirklich ist.', k: 's' },
  { w: 'Man lernt Tatsachen.', k: 's' },
  { w: 'Es nennt Fachwörter, zum Beispiel „Winterschlaf“.', k: 's' },
  { w: 'Es gilt für alle Tiere oder Dinge dieser Art.', k: 's' },
];

/* ======================================================= G2-888 Wie eine Geschichte anfängt und endet */
const ANFANG_ENDE = [
  { id: 'drachen', name: 'Emma', wer: 'Emma und Papa', wo: 'auf der Wiese', wann: 'an einem windigen Herbsttag',
    a: 'An einem windigen Herbsttag ging Emma mit Papa auf die Wiese. Sie wollte ihren neuen Drachen steigen lassen.',
    m: 'Plötzlich hing Emmas Drachen in einem Baum. Emma zog an der Schnur, aber er bewegte sich nicht. Da holte Papa eine lange Leiter.',
    e: 'Papa holte den Drachen vorsichtig herunter. Emma ließ ihn noch einmal steigen, diesmal weit weg von den Bäumen.' },
  { id: 'sprungbrett', name: 'Ben', wer: 'Ben und seine Tante', wo: 'im Schwimmbad', wann: 'am Samstag',
    a: 'Am Samstag fuhr Ben mit seiner Tante ins Schwimmbad. Er wollte zum ersten Mal vom Dreimeterbrett springen.',
    m: 'Oben auf dem Brett bekam Ben weiche Knie. Unten sah alles so klein aus. Ben atmete tief ein und zählte bis drei.',
    e: 'Dann sprang Ben. Als er wieder auftauchte, klatschte seine Tante, und Ben strahlte über das ganze Gesicht.' },
  { id: 'katze', name: 'Lea', wer: 'Lea und ihre Katze Minka', wo: 'in einem kleinen Haus am Waldrand', wann: 'eines Morgens',
    a: 'Lea wohnte mit ihrer Katze Minka in einem kleinen Haus am Waldrand. Eines Morgens war Minka verschwunden.',
    m: 'Lea suchte im Garten, im Keller und unter jedem Bett. Sie rief immer wieder: „Minka!“ Doch es blieb still.',
    e: 'Am Abend hörte Lea ein leises Miauen im Schrank. Dort lag Minka gemütlich auf den Pullovern und schnurrte.' },
  { id: 'kuchen', name: 'Jonas', wer: 'Jonas und sein Bruder Nils', wo: 'in der Küche', wann: 'am Tag vor Mamas Geburtstag',
    a: 'Morgen hat Mama Geburtstag. Jonas und sein großer Bruder Nils wollten ihr heimlich in der Küche einen Kuchen backen.',
    m: 'Jonas und Nils rührten Mehl, Eier und Zucker zusammen. Dann vergaßen sie den Kuchen im Ofen. Plötzlich roch es in der ganzen Küche verbrannt.',
    e: 'Der Kuchen war schwarz. Da malten Jonas und Nils für Mama eine große Karte. Mama freute sich riesig und lachte über das Kuchenunglück.' },
  { id: 'zoo', name: 'Mila', wer: 'Mila und die Klasse 2b', wo: 'im Zoo', wann: 'heute',
    a: 'Heute fuhr die Klasse 2b in den Zoo. Mila freute sich am meisten auf die Affen.',
    m: 'Am Affengehege drängten sich viele Kinder. Mila war zu klein und konnte nichts sehen. Da machte ihr Freund Can ihr am Zaun Platz.',
    e: 'Jetzt sah Mila einen kleinen Affen, der eine Banane schälte. „Danke, Can!“, sagte Mila und lachte.' },
  { id: 'zahn', name: 'Finn', wer: 'Finn', wo: 'in der Küche', wann: 'am Abend',
    a: 'Finn hatte einen Wackelzahn. Am Abend saß er mit seiner Familie in der Küche und biss in einen knackigen Apfel.',
    m: 'Auf einmal war Finns Zahn weg! Finn suchte auf dem Teller und unter dem Tisch. Seine Schwester half ihm suchen.',
    e: 'Endlich fand Finn den Zahn im Apfel. Er legte ihn in eine kleine Dose und zeigte ihn am nächsten Tag stolz in der Schule.' },
];

/* ======================================================= G2-889 Zwei Fassungen eines Märchens (G = Brüder Grimm, P = Charles Perrault, B = beide) */
const FASSUNGEN = [
  { id: 'rotkaeppchen', tale: 'Rotkäppchen',
    grimm: 'Rotkäppchen soll der kranken Großmutter Kuchen und Wein bringen. Die Mutter sagt: „Lauf nicht vom Weg ab!“ Im Wald trifft Rotkäppchen den Wolf. Der Wolf läuft voraus und frisst die Großmutter. Dann legt er sich in ihr Bett und frisst auch Rotkäppchen. Ein Jäger hört den Wolf schnarchen. Er schneidet ihm den Bauch auf, und Rotkäppchen und die Großmutter kommen lebendig heraus. Sie füllen den Bauch des Wolfes mit Steinen.',
    perrault: 'Rotkäppchen soll der kranken Großmutter einen Fladen und ein Töpfchen Butter bringen. Im Wald trifft Rotkäppchen den Wolf. Der Wolf läuft voraus und frisst die Großmutter. Dann legt er sich in ihr Bett. Rotkäppchen wundert sich über die großen Ohren, Augen und Zähne. Der Wolf frisst Rotkäppchen. Hier endet die Geschichte. Am Ende warnt der Dichter die Kinder in einem Gedicht vor Fremden.',
    facts: [
      ['Rotkäppchen geht zur kranken Großmutter.', 'B'], ['Im Wald trifft Rotkäppchen den Wolf.', 'B'], ['Der Wolf frisst die Großmutter.', 'B'],
      ['Der Wolf legt sich in das Bett der Großmutter.', 'B'], ['Die Mutter sagt: „Lauf nicht vom Weg ab!“', 'G'], ['Rotkäppchen bringt Kuchen und Wein.', 'G'],
      ['Ein Jäger schneidet dem Wolf den Bauch auf.', 'G'], ['Rotkäppchen und die Großmutter kommen lebendig heraus.', 'G'], ['Der Bauch des Wolfes wird mit Steinen gefüllt.', 'G'],
      ['Rotkäppchen bringt ein Töpfchen Butter.', 'P'], ['Die Geschichte endet, als der Wolf Rotkäppchen frisst.', 'P'], ['Am Ende steht ein Gedicht, das die Kinder warnt.', 'P'],
    ] },
  { id: 'aschenputtel', tale: 'Aschenputtel',
    grimm: 'Aschenputtel muss für die Stiefmutter und die zwei Stiefschwestern schwer arbeiten. Am Grab ihrer Mutter wächst ein Haselbaum. Der Königssohn gibt ein großes Fest. Tauben helfen Aschenputtel, Linsen aus der Asche zu lesen. Der Baum schenkt ihr ein schönes Kleid. Am dritten Abend verliert sie auf der Treppe einen goldenen Schuh. Der Königssohn sucht die junge Frau, der der Schuh passt. Die Tauben verraten ihm, wer die Richtige ist.',
    perrault: 'Aschenputtel muss für die Stiefmutter und die zwei Stiefschwestern schwer arbeiten. Der Königssohn gibt einen Ball. Eine Fee hilft Aschenputtel: Aus einem Kürbis wird eine Kutsche, aus Mäusen werden Pferde. Aschenputtel muss vor Mitternacht zu Hause sein. Am zweiten Abend verliert sie einen gläsernen Schuh. Der Königssohn sucht die junge Frau, der der Schuh passt. Am Ende verzeiht Aschenputtel ihren Stiefschwestern.',
    facts: [
      ['Aschenputtel muss für die Stiefschwestern arbeiten.', 'B'], ['Der Königssohn gibt ein Fest.', 'B'], ['Aschenputtel verliert einen Schuh.', 'B'],
      ['Der Königssohn sucht die junge Frau, der der Schuh passt.', 'B'], ['Tauben helfen, Linsen aus der Asche zu lesen.', 'G'], ['Ein Baum am Grab der Mutter schenkt ihr ein Kleid.', 'G'],
      ['Der Schuh ist aus Gold.', 'G'], ['Die Tauben verraten, wer die Richtige ist.', 'G'], ['Eine Fee hilft Aschenputtel.', 'P'],
      ['Aus einem Kürbis wird eine Kutsche.', 'P'], ['Der Schuh ist aus Glas.', 'P'], ['Aschenputtel muss vor Mitternacht zu Hause sein.', 'P'],
      ['Am Ende verzeiht Aschenputtel ihren Stiefschwestern.', 'P'],
    ] },
];

/* ======================================================= G2-890 Im Wörterbuch nachschlagen */
/** level 1: pages whose Leitwörter begin with different letters; the words to find */
const WB1 = [
  { pages: [['Affe', 'Auto'], ['Dach', 'Durst'], ['Igel', 'Insel'], ['Mantel', 'Mütze']], words: ['Ameise', 'Apfel', 'Dose', 'Dino', 'Iglu', 'Insekt', 'Maus', 'Mond'] },
  { pages: [['Bach', 'Bus'], ['Fahne', 'Fuß'], ['Kamm', 'Kuh'], ['Tafel', 'Turm']], words: ['Ball', 'Brot', 'Feder', 'Fisch', 'Katze', 'Kerze', 'Tante', 'Tiger'] },
  { pages: [['Eimer', 'Eule'], ['Hafen', 'Hut'], ['Nadel', 'Nuss'], ['Sack', 'Sonne']], words: ['Ente', 'Esel', 'Hase', 'Hose', 'Nase', 'Nest', 'Salat', 'Seil'] },
];
/** level 2: pages of one letter; the second (or third) letter decides */
const WB2 = [
  { pages: [['Bach', 'Bein'], ['Berg', 'Blume'], ['Boot', 'Busch']], words: ['Ball', 'Baum', 'Besen', 'Bett', 'Birne', 'Brot', 'Bruder', 'Bus'] },
  { pages: [['Hafen', 'Heft'], ['Held', 'Hirsch'], ['Hobel', 'Hut']], words: ['Hand', 'Hase', 'Hemd', 'Herz', 'Himmel', 'Honig', 'Hose', 'Hund'] },
  { pages: [['Sack', 'Seife'], ['Seil', 'Sofa'], ['Sonne', 'Suppe']], words: ['Salz', 'Sand', 'Schal', 'Senf', 'Sieb', 'Socke', 'Spiegel', 'Stern'] },
];
/** level 3: a word as it stands in a sentence → the form the dictionary lists (Grundform: verb in the infinitive, noun in the singular) */
const GRUNDFORM = [
  ['läuft', 'laufen'], ['fährt', 'fahren'], ['liest', 'lesen'], ['isst', 'essen'], ['schläft', 'schlafen'], ['singt', 'singen'], ['spielt', 'spielen'], ['malt', 'malen'],
  ['Bäume', 'der Baum'], ['Mäuse', 'die Maus'], ['Kinder', 'das Kind'], ['Hunde', 'der Hund'], ['Häuser', 'das Haus'], ['Bücher', 'das Buch'], ['Äpfel', 'der Apfel'], ['Hände', 'die Hand'],
];
/** the sentence each level-3 word stands in */
const GRUNDFORM_SATZ = {
  'läuft': 'Der Hund läuft schnell.', 'fährt': 'Oma fährt mit dem Bus.', 'liest': 'Lisa liest ein Buch.', 'isst': 'Tim isst eine Banane.',
  'schläft': 'Die Katze schläft.', 'singt': 'Der Vogel singt.', 'spielt': 'Ben spielt Fußball.', 'malt': 'Mia malt ein Bild.',
  'Bäume': 'Im Wald stehen viele Bäume.', 'Mäuse': 'Zwei Mäuse fressen Käse.', 'Kinder': 'Die Kinder spielen.', 'Hunde': 'Drei Hunde bellen.',
  'Häuser': 'Die Häuser sind bunt.', 'Bücher': 'Im Regal stehen Bücher.', 'Äpfel': 'Ich esse gern Äpfel.', 'Hände': 'Ich wasche meine Hände.',
};

/* ======================================================= G2-891 -el, -er, -en (library pictures; the gate checks the German name) */
const ENDUNG = [
  ['Ap-fel', 'fruits/apple'], ['Ga-bel', 'kitchen tools/fork'], ['I-gel', 'forest creatures/hedgehog'], ['Löf-fel', 'kitchen tools/spoon'],
  ['Schlüs-sel', 'around the house/key'], ['Wür-fel', 'toys/dice'],
  ['Spie-gel', 'around the house/mirror'], ['En-gel', 'christmas/angel'], ['Vo-gel', 'spring/bird'],
  ['Zwie-bel', 'vegetables/onion'], ['Ses-sel', 'furniture/armchair'],
  ['Ei-mer', 'beach/bucket'], ['Mes-ser', 'kitchen tools/knife'], ['Tel-ler', 'kitchen tools/plate'], ['Ham-mer', 'tools/hammer'],
  ['Lei-ter', 'tools/ladder'], ['Fe-der', 'easter/feather'], ['Fens-ter', 'around the house/window'], ['Ti-ger', 'zoo animals/tiger'],
  ['Bag-ger', 'vehicles/excavator'], ['Rol-ler', 'vehicles/scooter'], ['Fin-ger', 'body parts/finger'],
  ['Be-sen', 'around the house/broom'], ['Kis-sen', 'around the house/pillow'], ['Schlit-ten', 'winter/sled'],
  ['Dra-chen', 'toys/kite'], ['Kü-ken', 'farm animals/chick'], ['Brun-nen', 'miscellaneous/fountain'],
];

/* ======================================================= G2-892 Die Erweiterungsprobe (wo? wann? wie?) */
const KERN = [
  { s: 'Der Hund bellt.', subj: 'Der Hund', v: 'bellt', wo: ['im Garten', 'vor dem Haus'], wann: ['am Abend', 'in der Nacht'], wie: ['laut', 'wütend'] },
  { s: 'Die Katze schläft.', subj: 'Die Katze', v: 'schläft', wo: ['auf dem Sofa', 'in ihrem Korb'], wann: ['am Mittag', 'nach dem Fressen'], wie: ['tief', 'ruhig'] },
  { s: 'Lena malt.', subj: 'Lena', v: 'malt', wo: ['am Küchentisch', 'in ihrem Zimmer'], wann: ['nach der Schule', 'am Sonntag'], wie: ['bunt', 'sorgfältig'] },
  { s: 'Die Kinder spielen.', subj: 'Die Kinder', v: 'spielen', wo: ['auf dem Spielplatz', 'im Schnee'], wann: ['in der Pause', 'am Nachmittag'], wie: ['fröhlich', 'wild'] },
  { s: 'Opa liest.', subj: 'Opa', v: 'liest', wo: ['im Sessel', 'im Garten'], wann: ['am Abend', 'nach dem Frühstück'], wie: ['leise', 'gemütlich'] },
  { s: 'Tim schwimmt.', subj: 'Tim', v: 'schwimmt', wo: ['im See', 'im Schwimmbad'], wann: ['im Sommer', 'am Samstag'], wie: ['schnell', 'langsam'] },
  { s: 'Der Vogel singt.', subj: 'Der Vogel', v: 'singt', wo: ['auf dem Dach', 'im Baum'], wann: ['am Morgen', 'im Frühling'], wie: ['fröhlich', 'laut'] },
  { s: 'Mia lacht.', subj: 'Mia', v: 'lacht', wo: ['im Kino', 'auf dem Schulhof'], wann: ['beim Abendessen', 'heute'], wie: ['laut', 'herzlich'] },
];

/* ======================================================= G3-970 Redensarten (m = what is meant; lit = the word-for-word misreading; o = another wrong meaning; grp = meanings that must never stand on one page) */
const REDENSART = [
  { r: 'Tomaten auf den Augen haben', ctx: 'Tim sucht seine Mütze. Sie liegt direkt vor ihm. Mama lacht: „Du hast wohl Tomaten auf den Augen!“', m: 'etwas nicht sehen, das direkt vor einem liegt', lit: 'gern Tomaten essen', o: 'sehr müde sein', grp: 'sehen' },
  { r: 'Schwein haben', ctx: 'Der Ball fliegt knapp am Fenster vorbei. Papa sagt: „Da habt ihr aber Schwein gehabt!“', m: 'großes Glück haben', lit: 'ein Schwein als Haustier haben', o: 'ganz schmutzig sein', grp: 'glueck' },
  { r: 'jemandem die Daumen drücken', ctx: 'Morgen schreibt Lea eine Mathearbeit. Ihre Freundin sagt: „Ich drücke dir die Daumen!“', m: 'jemandem Glück wünschen', lit: 'jemandem fest die Hand drücken', o: 'jemandem bei den Hausaufgaben helfen', grp: 'glueck' },
  { r: 'ins Fettnäpfchen treten', ctx: 'Ben sagt zu Frau Ott: „Ist das Ihre Oma?“ Aber es ist ihre Tochter. Ben ist in ein Fettnäpfchen getreten.', m: 'etwas Peinliches oder Unpassendes sagen', lit: 'in eine Schüssel mit Fett steigen', o: 'zu viel Süßes essen', grp: 'peinlich' },
  { r: 'auf dem Schlauch stehen', ctx: 'Lena liest die Aufgabe dreimal und weiß nicht, was sie tun soll. „Ich stehe auf dem Schlauch“, seufzt sie.', m: 'etwas gerade nicht verstehen', lit: 'im Garten auf einem Wasserschlauch stehen', o: 'sehr ungeduldig sein', grp: 'verstehen' },
  { r: 'mit dem falschen Fuß aufgestanden sein', ctx: 'Schon beim Frühstück meckert Paul über alles. Oma sagt: „Du bist wohl mit dem falschen Fuß aufgestanden.“', m: 'schlechte Laune haben', lit: 'den falschen Schuh anziehen', o: 'zu spät aufstehen', grp: 'laune' },
  { r: 'jemandem einen Bären aufbinden', ctx: 'Jan erzählt: „In meinem Keller wohnt ein Krokodil.“ Mia lacht: „Du willst mir einen Bären aufbinden!“', m: 'jemandem etwas Erfundenes als wahr erzählen', lit: 'jemandem einen Teddy auf den Rücken binden', o: 'jemandem ein Geschenk machen', grp: 'luege' },
  { r: 'die Nase voll haben', ctx: 'Schon wieder regnet es, und die Kinder müssen drinnen bleiben. Ole ruft: „Ich habe die Nase voll vom Regen!“', m: 'von etwas genug haben', lit: 'Schnupfen haben', o: 'sehr neugierig sein', grp: 'genug' },
  { r: 'jemandem auf den Wecker gehen', ctx: 'Max klopft die ganze Zeit mit dem Stift auf den Tisch. Seine Schwester ruft: „Du gehst mir auf den Wecker!“', m: 'jemanden nerven', lit: 'jemanden am Morgen wecken', o: 'zu spät kommen', grp: 'nerven' },
  { r: 'etwas auf die lange Bank schieben', ctx: 'Emma sagt jeden Tag: „Mein Zimmer räume ich morgen auf.“ Papa meint: „Du schiebst das auf die lange Bank.“', m: 'etwas immer wieder auf später verschieben', lit: 'eine Bank im Park verschieben', o: 'sich lange ausruhen', grp: 'spaeter' },
  { r: 'zwei Fliegen mit einer Klappe schlagen', ctx: 'Auf dem Weg zur Schule bringt Tim den Brief zur Post. „Zwei Fliegen mit einer Klappe!“, sagt er.', m: 'zwei Dinge auf einmal erledigen', lit: 'Fliegen fangen', o: 'etwas aus Versehen kaputt machen', grp: 'zwei' },
  { r: 'die Ohren spitzen', ctx: 'Die Lehrerin sagt: „Jetzt verrate ich euch, wohin der Ausflug geht.“ Alle Kinder spitzen die Ohren.', m: 'ganz genau zuhören', lit: 'sich die Ohren putzen', o: 'laut rufen', grp: 'hoeren' },
  { r: 'aus einer Mücke einen Elefanten machen', ctx: 'Lukas hat nur einen kleinen Kratzer am Knie, aber er jammert den ganzen Tag. Mama sagt: „Mach doch aus einer Mücke keinen Elefanten!“', m: 'eine kleine Sache viel zu wichtig nehmen', lit: 'ein Tier verzaubern', o: 'sehr ängstlich sein', grp: 'mucke' },
  { r: 'jemandem unter die Arme greifen', ctx: 'Nach dem Umzug stehen überall Kisten. Die Nachbarn greifen der Familie unter die Arme.', m: 'jemandem helfen', lit: 'jemanden kitzeln', o: 'jemanden festhalten', grp: 'helfen' },
  { r: 'die Katze aus dem Sack lassen', ctx: 'Lange hat Papa nichts verraten. Beim Abendessen lässt er die Katze aus dem Sack: „Wir fahren ans Meer!“', m: 'ein Geheimnis verraten', lit: 'eine Katze aus einer Tasche befreien', o: 'jemanden erschrecken', grp: 'geheimnis' },
  { r: 'jemandem Löcher in den Bauch fragen', ctx: 'Kaum ist Opa da, will Leni alles über seine Reise wissen. Sie fragt ihm Löcher in den Bauch.', m: 'jemandem sehr viele Fragen stellen', lit: 'jemandem in den Bauch piksen', o: 'großen Hunger haben', grp: 'fragen' },
];

/* ======================================================= G3-971 Bindewörter: und, aber, weil, denn (b: the second part; weil-items are verb-final) */
const BINDE = [
  { k: 'und', a: 'Ich wasche mir die Hände,', b: 'ich trockne sie gut ab.' },
  { k: 'und', a: 'Ich ziehe meine Jacke an,', b: 'ich setze meine Mütze auf.' },
  { k: 'und', a: 'Wir singen ein Lied,', b: 'wir klatschen dazu.' },
  { k: 'und', a: 'Lea liest ein Buch,', b: 'sie trinkt einen Kakao.' },
  { k: 'und', a: 'Im Garten blühen Tulpen,', b: 'auf dem Baum singt eine Amsel.' },
  { k: 'und', a: 'Papa kocht die Nudeln,', b: 'er rührt die Soße um.' },
  { k: 'aber', a: 'Lea will ins Freibad,', b: 'das Freibad ist heute geschlossen.' },
  { k: 'aber', a: 'Draußen ist es kalt,', b: 'die Sonne scheint.' },
  { k: 'aber', a: 'Ich mag Erdbeeren,', b: 'ich mag keine Bananen.' },
  { k: 'aber', a: 'Die Suppe riecht lecker,', b: 'sie ist noch zu heiß.' },
  { k: 'aber', a: 'Der Rucksack ist klein,', b: 'es passt viel hinein.' },
  { k: 'aber', a: 'Wir wollten draußen spielen,', b: 'es fing an zu regnen.' },
  { k: 'weil', a: 'Ich ziehe eine Jacke an,', b: 'es draußen kalt ist.', v: 'ist' },
  { k: 'weil', a: 'Mia ist traurig,', b: 'ihre Freundin weggezogen ist.', v: 'ist' },
  { k: 'weil', a: 'Wir bleiben drinnen,', b: 'es stark regnet.', v: 'regnet' },
  { k: 'weil', a: 'Paul freut sich,', b: 'er morgen Geburtstag hat.', v: 'hat' },
  { k: 'weil', a: 'Die Pflanze ist vertrocknet,', b: 'niemand sie gegossen hat.', v: 'hat' },
  { k: 'weil', a: 'Lena trinkt viel Wasser,', b: 'sie Durst hat.', v: 'hat' },
  { k: 'denn', a: 'Ich setze eine Mütze auf,', b: 'es ist kalt.', v: 'ist' },
  { k: 'denn', a: 'Wir gehen früh ins Bett,', b: 'wir sind sehr müde.', v: 'sind' },
  { k: 'denn', a: 'Der Hund wedelt mit dem Schwanz,', b: 'er freut sich.', v: 'freut' },
  { k: 'denn', a: 'Mama nimmt einen Schirm mit,', b: 'es soll regnen.', v: 'soll' },
  { k: 'denn', a: 'Lisa flüstert,', b: 'das Baby schläft im Kinderwagen.', v: 'schläft' },
  { k: 'denn', a: 'Tim isst zwei Brote,', b: 'er hat großen Hunger.', v: 'hat' },
];
/** the wrong choices of each kind, per level: never a word that a child could defend (und/aber are never offered together,
 *  an «und» item never offers «denn» beside a sequence, a «denn» item never offers «und») */
const BINDE_WRONG = { 1: { und: ['weil'], aber: ['weil'], weil: ['denn'], denn: ['weil'] }, 2: { und: ['weil', 'denn'], aber: ['weil', 'denn'], weil: ['und', 'aber'], denn: ['weil', 'aber'] } };
/* every «und» item joins two things one person does (no reason, no contrast: «denn» and «aber» are wrong); «und» is never offered in an «aber» or «denn» item (it would fit) */
/** level 3: two sentences to join with weil (the verb moves to the end) */
const WEIL_SCHREIBEN = [
  ['Ich bleibe zu Hause.', 'Ich bin krank.', 'Ich bleibe zu Hause, weil ich krank bin.'],
  ['Der Junge lacht.', 'Der Film ist lustig.', 'Der Junge lacht, weil der Film lustig ist.'],
  ['Wir gehen schwimmen.', 'Es ist heiß.', 'Wir gehen schwimmen, weil es heiß ist.'],
  ['Die Katze miaut.', 'Sie hat Hunger.', 'Die Katze miaut, weil sie Hunger hat.'],
  ['Anna zieht Gummistiefel an.', 'Es hat geregnet.', 'Anna zieht Gummistiefel an, weil es geregnet hat.'],
  ['Paul ist müde.', 'Er hat schlecht geschlafen.', 'Paul ist müde, weil er schlecht geschlafen hat.'],
];

/* ======================================================= G3-972 Nach dem dritten Buchstaben ordnen (nouns; no umlaut or ß in the first four letters) */
const ABC3 = {
  Ba: ['Bad', 'Bagger', 'Ball', 'Bank', 'Bart', 'Bauch'],
  Bl: ['Blatt', 'Blitz', 'Block', 'Blume'],
  Ha: ['Hafen', 'Hahn', 'Hammer', 'Hand', 'Harfe', 'Hase', 'Haus'],
  Ma: ['Mais', 'Mantel', 'Markt', 'Maske', 'Maus'],
  Ro: ['Robbe', 'Rock', 'Roller', 'Rose'],
  Ti: ['Tier', 'Tiger', 'Tinte', 'Tisch'],
  Fe: ['Feder', 'Feld', 'Fenster', 'Ferien', 'Fest'],
  Pi: ['Pilz', 'Pinsel', 'Pirat', 'Pizza'],
  Me: ['Meer', 'Mehl', 'Melone', 'Messer'],
  So: ['Socke', 'Sofa', 'Sommer', 'Sonne'],
  Ze: ['Zebra', 'Zeit', 'Zelt', 'Zettel'],
  Ki: ['Kiefer', 'Kind', 'Kirsche', 'Kissen', 'Kiwi'],
};

/* ======================================================= G3-973 Unbekannte Wörter aus dem Text klären */
const KLAEREN = [
  { w: 'Fettpolster', t: 'Im Herbst frisst der Igel besonders viel. So legt er sich ein Fettpolster an. Von dieser dicken Fettschicht unter der Haut lebt er im Winterschlaf.', m: 'eine dicke Schicht Fett unter der Haut', lit: 'ein weiches Kissen aus Laub', o: 'ein Nest aus Gras' },
  { w: 'Maulwurfshügel', t: 'Der Maulwurf gräbt Gänge unter der Erde. Die Erde, die er dabei nach oben schiebt, bleibt auf der Wiese liegen. Diese kleinen Haufen heißen Maulwurfshügel.', m: 'ein kleiner Erdhaufen über den Gängen des Maulwurfs', lit: 'ein hoher Berg, auf dem Maulwürfe wohnen', o: 'ein Loch, in dem der Maulwurf schläft' },
  { w: 'Zugvögel', t: 'Im Herbst wird es bei uns kalt, und es gibt kaum noch Insekten. Darum fliegen Störche und Schwalben in den warmen Süden. Solche Zugvögel kommen im Frühling zurück.', m: 'Vögel, die im Herbst in warme Länder fliegen', lit: 'Vögel, die mit dem Zug fahren', o: 'Vögel, die nicht fliegen können' },
  { w: 'Puppe', t: 'Die Raupe frisst viele Blätter und wird dick. Dann hängt sie sich an einen Zweig. Ihre Haut wird zu einer festen Hülle, der Puppe. Darin verwandelt sie sich in einen Schmetterling.', m: 'die feste Hülle, in der sich die Raupe verwandelt', lit: 'ein Spielzeug zum Spielen', o: 'ein Ei, aus dem eine Raupe schlüpft' },
  { w: 'Damm', t: 'Der Biber fällt Bäume mit seinen scharfen Zähnen. Aus Ästen, Steinen und Schlamm baut er einen Damm quer durch den Bach. Der Damm hält das Wasser auf, so entsteht ein kleiner See.', m: 'eine Wand aus Ästen und Schlamm, die das Wasser aufhält', lit: 'eine Burg, in der der Biber schläft', o: 'ein Boot aus Holz' },
  { w: 'Atemschutzmaske', t: 'Bei einem Brand ist überall dichter Rauch. Darum tragen die Feuerwehrleute eine Atemschutzmaske. Mit ihr bekommen sie auch im Rauch genug Luft zum Atmen.', m: 'eine Maske, mit der man im Rauch gut atmen kann', lit: 'eine Maske für das Faschingsfest', o: 'eine Brille gegen die Sonne' },
  { w: 'Kobel', t: 'Eichhörnchen bauen hoch oben in den Bäumen ein rundes Nest aus Zweigen, Moos und Blättern. Ein solches Eichhörnchennest heißt Kobel. Darin schlafen sie und ziehen ihre Jungen groß.', m: 'das runde Nest des Eichhörnchens', lit: 'ein Korb voller Nüsse', o: 'ein Loch in der Erde' },
  { w: 'keimen', t: 'Die Kinder säen Kresse auf feuchte Watte. Schon nach zwei Tagen keimen die Samen: Aus jedem Samenkorn wächst ein kleiner weißer Spross.', m: 'anfangen zu wachsen', lit: 'sich verstecken', o: 'vertrocknen' },
  { w: 'Scheune', t: 'Im Sommer mäht der Bauer die Wiese und trocknet das Gras. Das Heu bringt er in die Scheune. In dem großen Gebäude bleibt es trocken, bis die Kühe es im Winter fressen.', m: 'ein großes Gebäude, in dem das Heu trocken bleibt', lit: 'ein Stall für Pferde', o: 'eine Wiese hinter dem Hof' },
  { w: 'in Strömen', t: 'Am Nachmittag wurde der Himmel ganz dunkel. Dann regnete es in Strömen. Innerhalb weniger Minuten waren alle Straßen voller Pfützen.', m: 'sehr stark', lit: 'in einem Fluss', o: 'nur ganz kurz' },
];

/* ======================================================= G3-974 Stichwörter notieren und ordnen (four headings) */
const STICH_KAT = [['aussehen', 'Aussehen'], ['nahrung', 'Nahrung'], ['lebensraum', 'Lebensraum'], ['winter', 'Im Winter']];
const STICH = [
  { tier: 'Igel', text: 'Der Igel hat Stacheln auf dem Rücken und eine spitze Schnauze. Er lebt in Hecken, Gärten und am Waldrand. Nachts sucht er Käfer, Regenwürmer und Schnecken. Im Winter hält er Winterschlaf in einem Laubhaufen.',
    notes: { aussehen: ['Stacheln auf dem Rücken', 'spitze Schnauze'], nahrung: ['Käfer', 'Regenwürmer und Schnecken'], lebensraum: ['Hecken und Gärten', 'Waldrand'], winter: ['Winterschlaf', 'im Laubhaufen'] },
    satz: ['Stacheln auf dem Rücken', 'Der Igel hat viele spitze Stacheln auf seinem Rücken.'] },
  { tier: 'Eichhörnchen', text: 'Das Eichhörnchen hat ein rotbraunes Fell und einen buschigen Schwanz. Es lebt in Wäldern und Parks und baut sein Nest, den Kobel, hoch oben im Baum. Es frisst Nüsse, Samen und Knospen. Im Winter hält es Winterruhe und frisst von seinen Vorräten.',
    notes: { aussehen: ['rotbraunes Fell', 'buschiger Schwanz'], nahrung: ['Nüsse', 'Samen und Knospen'], lebensraum: ['Wälder und Parks', 'Kobel im Baum'], winter: ['Winterruhe', 'frisst Vorräte'] },
    satz: ['buschiger Schwanz', 'Das Eichhörnchen hat einen langen, buschigen Schwanz.'] },
  { tier: 'Fledermaus', text: 'Die Fledermaus hat Flughäute zwischen ihren langen Fingern. Tagsüber schläft sie in Höhlen, auf Dachböden oder in Baumhöhlen. Nachts jagt sie Mücken und Nachtfalter. Im Winter hält sie Winterschlaf. Dabei schlägt ihr Herz ganz langsam.',
    notes: { aussehen: ['Flughäute', 'lange Finger'], nahrung: ['Mücken', 'Nachtfalter'], lebensraum: ['Höhlen', 'Dachböden'], winter: ['Winterschlaf', 'Herz schlägt langsam'] },
    satz: ['jagt Mücken', 'Nachts fliegt die Fledermaus los und jagt Mücken.'] },
  { tier: 'Maulwurf', text: 'Der Maulwurf hat ein schwarzes, samtiges Fell und große Grabhände. Seine Augen sind sehr klein. Er lebt in Gängen unter Wiesen und Gärten. Dort frisst er Regenwürmer und Larven. Einen Winterschlaf hält er nicht: Im Winter gräbt er tiefer in die Erde.',
    notes: { aussehen: ['schwarzes, samtiges Fell', 'große Grabhände'], nahrung: ['Regenwürmer', 'Larven'], lebensraum: ['Gänge unter der Wiese', 'unter Gärten'], winter: ['kein Winterschlaf', 'gräbt tiefer'] },
    satz: ['große Grabhände', 'Mit seinen großen Grabhänden gräbt der Maulwurf Gänge.'] },
  { tier: 'Fuchs', text: 'Der Fuchs hat ein rotbraunes Fell, spitze Ohren und einen langen, buschigen Schwanz. Er lebt im Wald, auf Feldern und manchmal sogar in der Stadt. Seine Höhle heißt Fuchsbau. Er frisst Mäuse, Käfer und Beeren. Im Winter wächst ihm ein dichtes Winterfell. Einen Winterschlaf hält er nicht.',
    notes: { aussehen: ['rotbraunes Fell', 'spitze Ohren'], nahrung: ['Mäuse', 'Käfer und Beeren'], lebensraum: ['Wald und Felder', 'Fuchsbau'], winter: ['dichtes Winterfell', 'kein Winterschlaf'] },
    satz: ['frisst Mäuse', 'Der Fuchs schleicht sich leise an und frisst gern Mäuse.'] },
];

/* ======================================================= G3-975 Karte, Schaubild und Text */
const PARK_ORTE = [
  { id: 'spielplatz', w: 'Spielplatz', pic: 'activities/playground' },
  { id: 'see', w: 'See', pic: 'camping/lake' },
  { id: 'brunnen', w: 'Brunnen', pic: 'miscellaneous/fountain' },
  { id: 'eingang', w: 'Eingang', pic: 'around the house/gate' },
  { id: 'fussball', w: 'Fußballwiese', pic: 'activities/soccer' },
  { id: 'toilette', w: 'Toiletten', pic: 'around the house/toilet' },
  { id: 'eis', w: 'Eisstand', pic: 'summer/ice_cream' },
  { id: 'grill', w: 'Grillplatz', pic: 'summer/barbecue' },
];
/** what the text tells about a place (the map never tells it) */
const PARK_TEXT = {
  brunnen: 'Am Brunnen gibt es frisches Trinkwasser.', eis: 'Der Eisstand hat nur am Nachmittag geöffnet.', see: 'Im See darf man nicht baden, aber man darf die Enten anschauen.',
  spielplatz: 'Auf dem Spielplatz gibt es eine lange Rutsche.', fussball: 'Auf der Fußballwiese stehen zwei Tore.', grill: 'Am Grillplatz darf man nur am Wochenende grillen.',
  toilette: 'Die Toiletten sind von 8 bis 20 Uhr offen.', eingang: 'Am Eingang hängt ein großer Plan vom Park.',
};
/** the question the text answers about each place: [question, right, wrong, wrong] */
const PARK_FRAGE = {
  brunnen: ['Was gibt es am Brunnen?', 'Trinkwasser', 'Eis', 'Saft'], eis: ['Wann hat der Eisstand geöffnet?', 'am Nachmittag', 'am Morgen', 'die ganze Nacht'],
  see: ['Was darf man am See?', 'die Enten anschauen', 'baden', 'Boot fahren'], spielplatz: ['Was gibt es auf dem Spielplatz?', 'eine lange Rutsche', 'ein Schwimmbecken', 'einen Eisstand'],
  fussball: ['Was steht auf der Fußballwiese?', 'zwei Tore', 'zwei Bänke', 'eine Rutsche'], grill: ['Wann darf man am Grillplatz grillen?', 'nur am Wochenende', 'jeden Tag', 'nur im Winter'],
  toilette: ['Wann sind die Toiletten offen?', 'von 8 bis 20 Uhr', 'nur am Morgen', 'die ganze Nacht'], eingang: ['Was hängt am Eingang?', 'ein Plan vom Park', 'eine Glocke', 'ein Briefkasten'],
};
const SCHULWEG = [['zufuss', 'zu Fuß'], ['rad', 'mit dem Fahrrad'], ['bus', 'mit dem Bus'], ['auto', 'mit dem Auto']];
const SCHULWEG_PIC = { zufuss: 'art:fuesse', rad: 'vehicles/bicycle', bus: 'vehicles/bus', auto: 'vehicles/car' };

/* ======================================================= G3-976 Zuhören (the teacher reads; t = the text, main = [right, wrong, wrong], d = [statement, true?]) */
const HOEREN = [
  { id: 'bienen', title: 'Wie Bienen Honig machen',
    t: 'Im Frühling und im Sommer sind die Honigbienen fleißig. Sie fliegen von Blüte zu Blüte. Mit ihrem langen Rüssel saugen sie den süßen Nektar auf. Den Nektar tragen sie in ihrem Honigmagen zum Bienenstock. Dort geben sie ihn an andere Bienen weiter. Die Bienen füllen den Nektar in kleine Waben aus Wachs. Mit ihren Flügeln fächeln sie Luft darüber, bis er dick wird. So wird aus dem Nektar Honig. Zum Schluss verschließen die Bienen jede Wabe mit einem Deckel aus Wachs.',
    main: ['wie Bienen aus Nektar Honig machen', 'warum Bienen stechen können', 'wie ein Imker Honig verkauft'],
    d: [['Die Bienen saugen den Nektar mit ihrem Rüssel auf.', true], ['Die Waben sind aus Holz.', false], ['Die Bienen fächeln mit ihren Flügeln Luft über den Nektar.', true], ['Die Bienen bringen den Nektar zu einem Teich.', false], ['Jede volle Wabe bekommt einen Deckel aus Wachs.', true], ['Die Bienen sammeln den Nektar im Winter.', false]] },
  { id: 'igel', title: 'Der Igel im Herbst',
    t: 'Im Herbst wird es kühler, und der Igel bereitet sich auf den Winter vor. Er frisst jetzt besonders viel: Käfer, Regenwürmer und Schnecken. So legt er sich ein dickes Fettpolster an. Dann sucht er einen geschützten Platz, zum Beispiel einen Haufen aus Laub und Zweigen. Dort rollt er sich zusammen und hält Winterschlaf. Sein Herz schlägt dann ganz langsam. Erst im Frühling, wenn es wärmer wird, wacht er wieder auf. Darum sollte man im Herbst einen Laubhaufen im Garten liegen lassen.',
    main: ['wie sich der Igel auf den Winter vorbereitet', 'wie man einen Igel als Haustier hält', 'warum Igel Stacheln haben'],
    d: [['Im Herbst frisst der Igel besonders viel.', true], ['Der Igel schläft im Winter in einem Laubhaufen.', true], ['Im Winterschlaf schlägt sein Herz sehr schnell.', false], ['Der Igel wacht im Frühling wieder auf.', true], ['Der Igel frisst im Herbst vor allem Äpfel.', false], ['Man soll im Herbst alle Laubhaufen wegräumen.', false]] },
  { id: 'feuerwehr', title: 'Besuch bei der Feuerwehr',
    t: 'Am Dienstag besuchten wir, die Klasse 3a, die Feuerwache in unserer Stadt. Herr Kaya von der Feuerwehr zeigte uns zuerst die großen roten Fahrzeuge. In einem Löschfahrzeug sind Schläuche, Leitern und ein Wassertank. Danach durften wir die Schutzkleidung anfassen. Die Jacke ist schwer und schützt vor Hitze. Herr Kaya erklärte uns auch, was man bei einem Brand tun soll: sofort aus dem Haus gehen, die Tür schließen und die 112 anrufen. Zum Schluss durfte jedes Kind einmal mit dem Schlauch auf ein Ziel spritzen.',
    main: ['was die Klasse bei der Feuerwehr erlebt und gelernt hat', 'wie ein Brand in der Schule entstanden ist', 'wie man Feuerwehrmann wird'],
    d: [['Die Klasse besuchte die Feuerwache am Dienstag.', true], ['Im Löschfahrzeug ist ein Wassertank.', true], ['Die Schutzjacke ist ganz leicht.', false], ['Bei einem Brand soll man sich im Haus verstecken.', false], ['Die Notrufnummer der Feuerwehr ist 112.', true], ['Zum Schluss durfte jedes Kind mit dem Schlauch spritzen.', true]] },
  { id: 'kresse', title: 'Kresse wächst schnell',
    t: 'Kresse ist eine Pflanze, die man ganz leicht selbst ziehen kann. Man braucht nur einen Teller, etwas Watte, Wasser und Kressesamen. Zuerst legt man die Watte auf den Teller und macht sie nass. Dann streut man die Samen darauf. Der Teller kommt an einen hellen Platz, zum Beispiel auf die Fensterbank. Die Watte muss immer feucht bleiben. Schon nach ein bis zwei Tagen keimen die Samen. Nach etwa einer Woche ist die Kresse so groß, dass man sie abschneiden und aufs Brot legen kann.',
    main: ['wie man Kresse selbst ziehen kann', 'warum Kresse scharf schmeckt', 'wo Kresse in der Natur wächst'],
    d: [['Für die Kresse braucht man Watte und Wasser.', true], ['Der Teller kommt an einen dunklen Platz.', false], ['Die Watte muss immer feucht bleiben.', true], ['Die Samen keimen erst nach einem Monat.', false], ['Nach etwa einer Woche kann man die Kresse essen.', true], ['Man legt die Samen unter die Watte.', false]] },
];

/* ======================================================= G3-977 Satzanfänge (kinds: start, seq, sudden, end) */
const ANFANG_KIND = {
  start: ['Am Samstagmorgen', 'Eines Tages', 'In den Sommerferien', 'Gestern'],
  seq: ['Danach', 'Dann', 'Anschließend'],
  sudden: ['Plötzlich', 'Auf einmal'],
  end: ['Zum Schluss', 'Am Ende'],
};
/** the wrong kinds a gap may offer (never one a child could defend: no sequence word beside «Plötzlich», none beside the end) */
const ANFANG_WRONG = { start: ['seq', 'end'], seq: ['start', 'end'], sudden: ['start', 'end'], end: ['start', 'sudden'] };
const SATZANFANG = [
  { id: 'ausflug', title: 'Der Ausflug zum Bach', s: [
    ['start', 'Am Samstagmorgen', 'packten Jana und Opa ihre Rucksäcke.'],
    ['seq', 'Danach', 'wanderten sie durch den Wald zum Bach.'],
    ['sudden', 'Plötzlich', 'sprang ein Frosch direkt vor Janas Füße.'],
    ['end', 'Zum Schluss', 'aßen sie am Ufer ihre Brote und gingen glücklich nach Hause.']] },
  { id: 'kuchen', title: 'Ein Kuchen für Oma', s: [
    ['start', 'Eines Tages', 'wollten Max und seine Schwester einen Kuchen backen.'],
    ['seq', 'Dann', 'rührten sie Mehl, Zucker und Eier in einer Schüssel.'],
    ['sudden', 'Auf einmal', 'rutschte die Schüssel vom Tisch.'],
    ['end', 'Am Ende', 'rührten sie einen neuen Teig an, und Oma bekam doch noch ihren Kuchen.']] },
  { id: 'zelten', title: 'Zelten im Garten', s: [
    ['start', 'In den Sommerferien', 'durfte Lukas mit seinem Freund im Garten zelten.'],
    ['seq', 'Anschließend', 'krochen die beiden mit Taschenlampen in ihre Schlafsäcke.'],
    ['sudden', 'Plötzlich', 'raschelte es laut vor dem Zelt.'],
    ['end', 'Zum Schluss', 'lachten sie, denn es war nur der Igel aus der Hecke.']] },
  { id: 'schlitten', title: 'Der Schlittenberg', s: [
    ['start', 'Gestern', 'fuhren Emma und Tom mit ihren Schlitten zum Berg.'],
    ['seq', 'Danach', 'zogen sie die Schlitten keuchend den Hang hinauf.'],
    ['sudden', 'Auf einmal', 'kippte Toms Schlitten um, und Tom landete im Schnee.'],
    ['end', 'Am Ende', 'tranken die beiden zu Hause einen heißen Kakao.']] },
  { id: 'hund', title: 'Der verschwundene Ball', s: [
    ['start', 'Eines Tages', 'spielte Mira mit ihrem Hund Struppi im Park.'],
    ['seq', 'Dann', 'warf sie den Ball weit über die Wiese.'],
    ['sudden', 'Plötzlich', 'war der Ball in einem Busch verschwunden.'],
    ['end', 'Zum Schluss', 'kam Struppi stolz mit dem Ball im Maul zurück.']] },
];
/** level 3: a beginning to carry on with three Satzanfänge of one's own */
const WEITER = [
  'Am Montag fand Lea auf dem Schulweg einen kleinen Schlüssel.',
  'Eines Abends hörte Ben ein Kratzen an der Kellertür.',
  'In den Herbstferien fuhr Ali mit seiner Familie an die Ostsee.',
  'Gestern brachte die Lehrerin eine geheimnisvolle Kiste mit in die Klasse.',
];

/* ======================================================= G3-978 Fabeln (Äsop, as German schoolbooks retell them) */
const FABELN = [
  { id: 'rabe', title: 'Der Fuchs und der Rabe', t: 'Ein Rabe hatte ein Stück Käse gefunden und setzte sich damit auf einen Ast. Ein Fuchs sah ihn und wollte den Käse haben. Da sagte er: „Was bist du für ein schöner Vogel! Wenn deine Stimme so schön ist wie deine Federn, bist du der König der Vögel.“ Der Rabe freute sich und wollte zeigen, wie schön er singen kann. Er öffnete den Schnabel, und der Käse fiel hinunter. Der Fuchs schnappte ihn und lachte.',
    lehre: 'Glaube nicht jedem, der dir schmeichelt.', fig: [['Fuchs', 'listig', ['ehrlich', 'ängstlich']], ['Rabe', 'eitel', ['klug', 'mutig']]] },
  { id: 'maus', title: 'Der Löwe und die Maus', t: 'Ein Löwe schlief im Schatten. Eine kleine Maus lief über seine Nase, und der Löwe wachte auf. Er packte die Maus mit seiner Tatze. „Lass mich frei“, bat die Maus, „vielleicht kann ich dir einmal helfen.“ Der Löwe lachte, aber er ließ sie laufen. Bald darauf geriet der Löwe in ein Netz von Jägern. Er brüllte laut. Die Maus hörte ihn, kam herbei und nagte die Stricke durch. So war der Löwe wieder frei.',
    lehre: 'Auch ein Kleiner kann einem Großen helfen.', fig: [['Löwe', 'großzügig', ['ängstlich', 'listig']], ['Maus', 'dankbar', ['faul', 'eitel']]] },
  { id: 'grille', title: 'Die Grille und die Ameise', t: 'Den ganzen Sommer lang sang die Grille fröhlich ihre Lieder. Die Ameise aber schleppte Tag für Tag Körner in ihren Bau. „Warum arbeitest du so viel?“, fragte die Grille. „Ich sammle Vorräte für den Winter“, antwortete die Ameise. Als der Winter kam, hatte die Grille nichts zu essen. Sie klopfte bei der Ameise an und bat um etwas Futter. Doch die Ameise sagte: „Im Sommer hast du gesungen. Nun tanze im Winter!“',
    lehre: 'Wer rechtzeitig vorsorgt, muss später keine Not leiden.', fig: [['Ameise', 'fleißig', ['faul', 'eitel']], ['Grille', 'sorglos', ['fleißig', 'listig']]] },
  { id: 'schildkroete', title: 'Der Hase und die Schildkröte', t: 'Der Hase lachte die Schildkröte aus, weil sie so langsam war. „Wollen wir um die Wette laufen?“, fragte die Schildkröte. Der Hase sprang los und war bald weit vorn. „Die Schildkröte holt mich nie ein“, dachte er und legte sich unter einen Baum, um ein wenig zu schlafen. Die Schildkröte aber kroch langsam und ohne Pause weiter. Als der Hase aufwachte, war die Schildkröte schon im Ziel.',
    lehre: 'Wer langsam, aber beharrlich ist, kommt ans Ziel.', fig: [['Hase', 'eingebildet', ['fleißig', 'ängstlich']], ['Schildkröte', 'ausdauernd', ['faul', 'eitel']]] },
  { id: 'storch', title: 'Der Fuchs und der Storch', t: 'Der Fuchs lud den Storch zum Essen ein. Er servierte eine Suppe auf einem flachen Teller. Der Fuchs schleckte alles auf, doch der Storch bekam mit seinem langen Schnabel keinen Tropfen. Einige Tage später lud der Storch den Fuchs ein. Er brachte das Essen in einem hohen Krug mit engem Hals. Der Storch steckte seinen Schnabel hinein und fraß. Der Fuchs aber konnte nur außen am Krug lecken und ging hungrig nach Hause.',
    lehre: 'Wie du mir, so ich dir.', fig: [['Fuchs', 'gemein', ['ängstlich', 'fleißig']], ['Storch', 'klug', ['dumm', 'faul']]] },
  { id: 'trauben', title: 'Der Fuchs und die Trauben', t: 'Ein hungriger Fuchs kam an einem Weinberg vorbei. Hoch oben an einer Ranke hingen süße, reife Trauben. Der Fuchs sprang und sprang, aber er kam nicht an die Trauben heran. Schließlich gab er auf. Im Weggehen sagte er: „Die Trauben sind mir sowieso zu sauer.“',
    lehre: 'Was man nicht bekommen kann, macht man gern schlecht.', fig: [['Fuchs', 'beleidigt', ['fröhlich', 'großzügig']]] },
  { id: 'stadtmaus', title: 'Die Stadtmaus und die Feldmaus', t: 'Die Stadtmaus besuchte die Feldmaus auf dem Land. Die Feldmaus hatte nur Körner und Wurzeln. „Komm mit in die Stadt, da gibt es Kuchen und Käse“, sagte die Stadtmaus. In der Stadt fanden sie einen reich gedeckten Tisch. Doch kaum hatten sie angefangen zu essen, kam die Katze. Die Mäuse flohen in ein Loch und zitterten vor Angst. Da sagte die Feldmaus: „Ich gehe zurück aufs Land. Lieber esse ich Körner in Ruhe als Kuchen in Angst.“',
    lehre: 'Lieber bescheiden und sicher als reich und in Gefahr.', fig: [['Feldmaus', 'bescheiden', ['gierig', 'eitel']], ['Stadtmaus', 'angeberisch', ['bescheiden', 'faul']]] },
  { id: 'ziegen', title: 'Die zwei Ziegen', t: 'Über einen tiefen Bach führte ein schmaler Steg. Von der einen Seite kam eine weiße Ziege, von der anderen eine schwarze. In der Mitte trafen sie sich. „Geh zurück, ich war zuerst da!“, rief die weiße Ziege. „Nein, du gehst zurück!“, rief die schwarze. Keine wollte nachgeben. Sie stießen mit ihren Hörnern gegeneinander, bis beide ins kalte Wasser fielen.',
    lehre: 'Wer nicht nachgeben kann, schadet sich selbst.', fig: [['weiße Ziege', 'stur', ['freundlich', 'ängstlich']], ['schwarze Ziege', 'stur', ['höflich', 'faul']]] },
];
/** morals that must never stand beside each other on one item (a child could defend the other one) */
const FABEL_CLASH = { maus: ['storch'], storch: ['maus'], grille: ['schildkroete'], schildkroete: ['grille'] };
const FABEL_MERKMALE = ['Tiere sprechen und handeln wie Menschen.', 'Die Tiere haben eine besondere Eigenschaft (zum Beispiel listig oder fleißig).', 'Am Ende steht eine Lehre.'];

/* ======================================================= G3-979 Märchen, Fabel oder Sage? (k: m, f, s; cue: what decides) */
const TEXTSORTEN = [
  { id: 'holle', k: 'm', src: 'Frau Holle (Brüder Grimm)', t: 'Es war einmal eine Witwe, die hatte zwei Töchter. Die fleißige Tochter fiel in einen Brunnen und kam auf eine wunderschöne Wiese. Dort wohnte Frau Holle. Wenn das Mädchen ihre Betten schüttelte, schneite es auf der Erde.', cue: 'Es war einmal; Zauberei' },
  { id: 'rumpel', k: 'm', src: 'Rumpelstilzchen (Brüder Grimm)', t: 'Es war einmal ein Müller, der hatte eine schöne Tochter. Er prahlte vor dem König, seine Tochter könne Stroh zu Gold spinnen. Da kam ein kleines Männchen und spann für sie das Stroh zu Gold.', cue: 'Es war einmal; Zauberei' },
  { id: 'frosch', k: 'm', src: 'Der Froschkönig (Brüder Grimm)', t: 'In alten Zeiten, als das Wünschen noch geholfen hat, lebte ein König, dessen jüngste Tochter wunderschön war. Ihre goldene Kugel fiel in einen tiefen Brunnen. Ein Frosch holte sie herauf. In Wahrheit war er ein verzauberter Königssohn.', cue: 'in alten Zeiten; Zauberei' },
  { id: 'haensel', k: 'm', src: 'Hänsel und Gretel (Brüder Grimm)', t: 'Es waren einmal zwei Geschwister, Hänsel und Gretel. Sie verirrten sich im großen Wald. Da fanden sie ein Häuschen aus Brot und Kuchen. Darin wohnte eine böse Hexe.', cue: 'Es war einmal; Hexe' },
  { id: 'rabe', k: 'f', src: 'Der Fuchs und der Rabe (Äsop)', t: 'Ein Fuchs sah einen Raben mit einem Stück Käse. „Wie schön du bist!“, sagte der Fuchs. „Sing mir doch etwas vor!“ Der Rabe öffnete den Schnabel, und der Käse fiel dem Fuchs vor die Füße. Lehre: Glaube nicht jedem, der dir schmeichelt.', cue: 'Tiere sprechen; Lehre' },
  { id: 'grille', k: 'f', src: 'Die Grille und die Ameise (Äsop)', t: 'Die Grille sang den ganzen Sommer, die Ameise sammelte Vorräte. Im Winter bat die hungrige Grille um Futter. „Im Sommer hast du gesungen“, sagte die Ameise. Lehre: Wer rechtzeitig vorsorgt, muss später keine Not leiden.', cue: 'Tiere sprechen; Lehre' },
  { id: 'storch', k: 'f', src: 'Der Fuchs und der Storch (Äsop)', t: 'Der Fuchs gab dem Storch Suppe auf einem flachen Teller. Der Storch bekam nichts. Später gab der Storch dem Fuchs Futter in einem hohen Krug. „Bitte, iss doch!“, sagte der Storch. Nun bekam der Fuchs nichts. Lehre: Wie du mir, so ich dir.', cue: 'Tiere sprechen; Lehre' },
  { id: 'trauben', k: 'f', src: 'Der Fuchs und die Trauben (Äsop)', t: 'Ein Fuchs sprang immer wieder nach süßen Trauben, aber sie hingen zu hoch. Da ging er fort und sagte: „Die sind mir sowieso zu sauer.“ Lehre: Was man nicht bekommen kann, macht man gern schlecht.', cue: 'Tiere sprechen; Lehre' },
  { id: 'hameln', k: 's', src: 'Der Rattenfänger von Hameln', t: 'Im Jahr 1284 litt die Stadt Hameln an der Weser unter einer Rattenplage. Da kam ein fremder Mann in bunten Kleidern. Mit seiner Pfeife lockte er alle Ratten aus der Stadt. Doch die Bürger bezahlten ihn nicht.', cue: 'echter Ort und eine Jahreszahl' },
  { id: 'loreley', k: 's', src: 'Die Loreley', t: 'Am Rhein bei St. Goarshausen ragt ein steiler Felsen aus dem Wasser, die Loreley. Die Leute erzählen, dass dort oben eine schöne junge Frau saß und ihr goldenes Haar kämmte. Die Schiffer schauten zu ihr hinauf und fuhren gegen die Felsen.', cue: 'echter Ort (Rhein, St. Goarshausen)' },
  { id: 'ruebezahl', k: 's', src: 'Rübezahl', t: 'Im Riesengebirge, so erzählen sich die Leute, lebt ein Berggeist mit Namen Rübezahl. Armen Wanderern hilft er. Wer ihn aber verspottet, den führt er in die Irre oder schickt ihm ein Gewitter.', cue: 'echter Ort (Riesengebirge)' },
  { id: 'koeln', k: 's', src: 'Die Heinzelmännchen zu Köln', t: 'In Köln war es früher sehr bequem. Wenn die Handwerker abends schliefen, kamen die Heinzelmännchen. Die kleinen Leute backten, hobelten und nähten, bis alles fertig war. Doch eine neugierige Frau wollte sie unbedingt sehen.', cue: 'echter Ort (Köln)' },
  { id: 'kyffhaeuser', k: 's', src: 'Barbarossa im Kyffhäuser', t: 'Im Kyffhäusergebirge in Thüringen, so sagt man, schläft Kaiser Friedrich Barbarossa in einer Höhle. Er sitzt an einem steinernen Tisch, und sein roter Bart ist durch den Tisch gewachsen.', cue: 'echter Ort (Kyffhäuser, Thüringen), ein echter Kaiser' },
];
const SORTE = { m: 'Märchen', f: 'Fabel', s: 'Sage' };
const SORTE_MERKMAL = [
  ['Es beginnt oft mit „Es war einmal“; wann und wo, weiß man nicht; es gibt Zauberei.', 'm'],
  ['Tiere sprechen, und am Ende steht eine Lehre.', 'f'],
  ['Sie spielt an einem echten Ort, oft mit Jahreszahl oder einer echten Person. Auch wenn Wundersames passiert, ist es eine Sage.', 's'],
];

/* ======================================================= G3-980 Orte in Geschichten */
const ORTE = ['Wald', 'Schloss', 'Höhle', 'Meer', 'Berg'];
/** a sentence that can only happen at one of the places */
const ORT_SATZ = [
  ['Zwischen den hohen Bäumen wird es dunkel, und die Kinder finden den Weg nicht mehr.', 'Wald'],
  ['Ein Specht klopft an einen Baumstamm, und ein Reh springt über den Weg.', 'Wald'],
  ['Unter den Tannen sammeln die Kinder Pilze und Zapfen.', 'Wald'],
  ['Im großen Saal gibt der König ein Fest, und alle tanzen unter funkelnden Kronleuchtern.', 'Schloss'],
  ['Die Prinzessin schaut aus dem Turmfenster auf den Schlossgarten.', 'Schloss'],
  ['Der Diener öffnet das goldene Tor zum Thronsaal.', 'Schloss'],
  ['Von der Decke tropft Wasser, und die Taschenlampe leuchtet auf nasse Steinwände.', 'Höhle'],
  ['Die Kinder leuchten mit der Taschenlampe in einen dunklen Gang voller Tropfsteine.', 'Höhle'],
  ['Die Kinder kriechen durch einen engen Felsgang ins Dunkle.', 'Höhle'],
  ['Die Wellen werden immer höher, und das kleine Boot schaukelt hin und her.', 'Meer'],
  ['Weit und breit ist nur Wasser zu sehen, und Möwen kreischen über dem Schiff.', 'Meer'],
  ['Ein Wal taucht neben dem Schiff auf und bläst eine Fontäne in die Luft.', 'Meer'],
  ['Auf dem Gipfel pfeift ein eisiger Wind, und unten im Tal sieht man winzige Häuser.', 'Berg'],
  ['Der steile Pfad führt über Felsen immer höher hinauf zum Gipfelkreuz.', 'Berg'],
];
/** level 2 and 3: what could happen at a place (one right event among events of other places) */
const ORT_EREIGNIS = {
  Wald: ['Die Kinder verlaufen sich zwischen den Bäumen.', 'Ein Fuchs schaut hinter einem Busch hervor.'],
  Schloss: ['Der König lädt zu einem großen Ball ein.', 'Im Turmzimmer findet die Prinzessin eine alte Truhe.'],
  Höhle: ['Die Taschenlampe geht aus, und es wird stockdunkel.', 'An der Felsdecke hängen schlafende Fledermäuse.'],
  Meer: ['Ein Sturm wirft das Schiff hin und her.', 'Die Kinder entdecken eine Flaschenpost zwischen den Wellen.'],
  Berg: ['Oben am Gipfelkreuz liegt noch Schnee.', 'Die Wanderer sehen tief unten das Tal.'],
};
/** level 3: a short story set in the forest, to tell at another place */
const ORT_GESCHICHTE = [
  { o: 'Wald', t: 'Am Nachmittag gingen Lina und Jakob in den Wald. Sie wollten Pilze sammeln. Zwischen den hohen Bäumen wurde es immer dunkler. Plötzlich wussten sie nicht mehr, wo der Weg war. Da hörten sie den Hund von Förster Braun bellen und fanden mit ihm zurück nach Hause.' },
  { o: 'Meer', t: 'Am Morgen fuhren Ole und Papa mit einem kleinen Boot hinaus aufs Meer. Die Wellen schaukelten das Boot hin und her, und Möwen kreischten über ihnen. Plötzlich sprang ein Delfin direkt neben dem Boot aus dem Wasser. Ole jubelte und winkte, bis der Delfin in den Wellen verschwand.' },
  { o: 'Schloss', t: 'Im Schloss feierte der König seinen Geburtstag. Im großen Thronsaal brannten hundert Kerzen, und die Gäste tanzten. Die kleine Prinzessin Marie versteckte sich hinter einem Vorhang und naschte Kuchen. Erst als die Musik aufhörte, fand der König sie und lachte.' },
  { o: 'Berg', t: 'Früh am Morgen stiegen Mia und ihre Oma den steilen Pfad zum Gipfel hinauf. Unterwegs pfiff ein Murmeltier. Oben am Gipfelkreuz war der Wind eisig, aber die Aussicht über das Tal war wunderschön. Zur Belohnung teilten sie sich eine heiße Suppe aus der Thermoskanne.' },
];

/* ======================================================= G3-981 Zwei Bücher einer Autorin (the teacher's list: authors whose books German classes read) */
const AUTOREN = [
  'Kirsten Boie (Die Kinder aus dem Möwenweg; Der kleine Ritter Trenk)', 'Paul Maar (Eine Woche voller Samstage; Herr Bello und das blaue Wunder)',
  'Cornelia Funke (Hände weg von Mississippi; Kein Keks für Kobolde)', 'Astrid Lindgren (Pippi Langstrumpf; Wir Kinder aus Bullerbü)',
  'Otfried Preußler (Die kleine Hexe; Das kleine Gespenst)', 'Ingo Siegner (Der kleine Drache Kokosnuss: zwei Bände der Reihe, z. B. „… und der große Zauberer“, „… und die Wetterhexe“)',
];
const TYPISCH = ['Es ist lustig.', 'Es ist spannend.', 'Kinder sind die Hauptfiguren.', 'Es gibt Zauberei.', 'Tiere spielen mit.', 'Es gibt viele Bilder.', 'Es spielt in einer Stadt.', 'Es spielt auf dem Land.'];

/* ======================================================= G3-983 Elfchen (1-2-3-4-1) */
/** each model Elfchen and one line broken (the line, the broken text): level 2 and 3 ask which poem keeps the Bauplan */
const ELFCHEN_BAD = { Gelb: [2, 'hoch oben am Himmel'], Grün: [3, 'ich laufe barfuß'], Rot: [1, 'der rote Apfel'], Weiß: [3, 'ich baue einen großen Schneemann'], Blau: [2, 'glitzert'], Bunt: [4, 'bunter Herbst'] };
const ELFCHEN = [
  ['Gelb', 'die Sonne', 'hoch am Himmel', 'ich blinzle ins Licht', 'Sommer'],
  ['Grün', 'das Gras', 'nass vom Regen', 'ich laufe barfuß hindurch', 'herrlich'],
  ['Rot', 'der Apfel', 'am alten Baum', 'ich pflücke ihn mir', 'lecker'],
  ['Weiß', 'der Schnee', 'auf allen Dächern', 'ich baue einen Schneemann', 'Winter'],
  ['Blau', 'das Meer', 'glitzert im Sonnenlicht', 'ich höre die Wellen', 'Ferien'],
  ['Bunt', 'die Blätter', 'fallen vom Baum', 'ich sammle sie ein', 'Herbst'],
];
/** the picture prompts (colour, picture, word stores for lines 2-5 on level 1) */
const ELF_PROMPT = [
  { farbe: 'Rot', pic: 'fruits/apple', z2: ['der Apfel', 'die Kirsche'], z3: ['am grünen Baum', 'süß und saftig', 'in meiner Hand'], z4: ['ich beiße kräftig hinein', 'das schmeckt mir gut', 'ich freue mich sehr'], z5: ['lecker', 'Herbst', 'mmh'] },
  { farbe: 'Gelb', pic: 'weather/sun', z2: ['die Sonne', 'der Sommer'], z3: ['hoch am Himmel', 'warm und hell', 'über dem Meer'], z4: ['ich spiele draußen lange', 'ich liege im Sand', 'ich lache ganz laut'], z5: ['Sommer', 'Ferien', 'schön'] },
  { farbe: 'Grün', pic: 'forest creatures/frog', z2: ['der Frosch', 'der Laubfrosch'], z3: ['am kleinen Teich', 'nass und glatt', 'auf dem Seerosenblatt'], z4: ['ich höre ihn quaken', 'ich hüpfe wie er', 'ich schaue ihm zu'], z5: ['quak', 'Frühling', 'lustig'] },
  { farbe: 'Weiß', pic: 'winter/snowman', z2: ['der Schneemann', 'mein Schneemann'], z3: ['im kalten Garten', 'mit roter Nase', 'groß und rund'], z4: ['ich baue ihn auf', 'mir frieren die Finger', 'ich schaue ihn an'], z5: ['Winter', 'brrr', 'kalt'] },
];
const ELF_BAUPLAN = [[1, 'eine Farbe'], [2, 'ein Ding mit dieser Farbe'], [3, 'Wo ist es? Wie ist es?'], [4, 'Was denkst oder tust du? (Ich …)'], [1, 'ein Abschlusswort']];

/* ======================================================= G3-984 Adjektive mit -ig und -lich */
const IG_LICH = [
  ['Sonne', 'sonnig', 'ig'], ['Wind', 'windig', 'ig'], ['Salz', 'salzig', 'ig'], ['Schmutz', 'schmutzig', 'ig'], ['Sand', 'sandig', 'ig'],
  ['Durst', 'durstig', 'ig'], ['Hunger', 'hungrig', 'ig'], ['Eis', 'eisig', 'ig'], ['Saft', 'saftig', 'ig'], ['Mut', 'mutig', 'ig'],
  ['Wolke', 'wolkig', 'ig'], ['Matsch', 'matschig', 'ig'],
  ['Freund', 'freundlich', 'lich'], ['Gefahr', 'gefährlich', 'lich'], ['Glück', 'glücklich', 'lich'], ['Angst', 'ängstlich', 'lich'],
  ['Herbst', 'herbstlich', 'lich'], ['Winter', 'winterlich', 'lich'], ['Sommer', 'sommerlich', 'lich'], ['Frieden', 'friedlich', 'lich'],
  ['Tag', 'täglich', 'lich'],
];
/** level 2: a sentence that asks for the adjective (predicative, so it needs no ending) */
const IG_LICH_SATZ = {
  sonnig: 'Die Sonne scheint den ganzen Tag. Es ist ____.', windig: 'Der Wind weht die Hüte weg. Heute ist es ____.', salzig: 'In der Suppe ist zu viel Salz. Sie schmeckt ____.',
  schmutzig: 'Ben ist durch den Matsch gelaufen. Seine Hose ist ____.', durstig: 'Lea hat lange Fußball gespielt. Jetzt ist sie ____.', hungrig: 'Seit dem Frühstück hat Tim nichts gegessen. Er ist ____.',
  eisig: 'Der Wind ist so kalt wie Eis. Er ist ____.', saftig: 'Die Birne hat viel Saft. Sie ist ____.', mutig: 'Mia rettet die Katze vom Baum. Sie ist ____.',
  wolkig: 'Am Himmel sind viele Wolken. Es ist ____.', freundlich: 'Der Busfahrer grüßt alle Kinder und lächelt. Er ist ____.',
  gefährlich: 'Auf der Straße fahren viele Autos. Spielen ist dort ____.', glücklich: 'Paul hat ein Fahrrad geschenkt bekommen. Er ist ____.', ängstlich: 'Das Kätzchen versteckt sich bei Gewitter unter dem Sofa. Es ist ____.',
  herbstlich: 'Die Blätter werden bunt und fallen. Es ist schon ____.', winterlich: 'Überall liegt Schnee. Der Garten sieht ____ aus.', friedlich: 'Die Kühe grasen ganz ruhig auf der Weide. Es ist ____.',
};
/** level 3: the word end that sounds like «ich» — decide g or ch by lengthening */
const VERLAENGERN = [
  ['hungrig', 'der hungrige Hund'], ['sonnig', 'der sonnige Tag'], ['mutig', 'das mutige Kind'], ['windig', 'das windige Wetter'], ['schmutzig', 'die schmutzige Hose'],
  ['salzig', 'die salzige Suppe'], ['durstig', 'die durstige Katze'], ['freundlich', 'die freundliche Frau'], ['glücklich', 'das glückliche Kind'], ['gefährlich', 'die gefährliche Straße'],
  ['ängstlich', 'der ängstliche Hase'], ['friedlich', 'die friedlichen Kühe'],
];

/* ======================================================= G3-985 Nomentreppe */
const TREPPE = [
  { n: 'der Ball', pic: 'toys/ball', adj: ['bunte', 'runde', 'neue'] },
  { n: 'die Ente', pic: 'farm animals/duck', adj: ['kleine', 'bunte', 'nasse'] },
  { n: 'der Hut', pic: 'clothing/hat', adj: ['alte', 'große', 'schöne'] },
  { n: 'die Katze', pic: 'pets/cat', adj: ['müde', 'weiche', 'kleine'] },
  { n: 'das Auto', pic: 'vehicles/car', adj: ['schnelle', 'kleine', 'neue'] },
  { n: 'die Blume', pic: 'spring/flower', adj: ['rote', 'duftende', 'kleine'] },
  { n: 'der Hund', pic: 'pets/dog', adj: ['brave', 'kleine', 'fröhliche'] },
  { n: 'das Haus', pic: 'miscellaneous/house', adj: ['kleine', 'gemütliche', 'alte'] },
];
/** lower-case word groups of four words with one noun (n: its place, 0-3; a page takes one group of every place) */
const NOMENGRUPPE = [
  { w: ['äpfel', 'schmecken', 'sehr', 'süß'], n: 0 }, { w: ['hunde', 'bellen', 'ganz', 'laut'], n: 0 }, { w: ['schnee', 'fällt', 'ganz', 'leise'], n: 0 }, { w: ['tomaten', 'sind', 'schön', 'rot'], n: 0 },
  { w: ['der', 'wind', 'weht', 'kalt'], n: 1 }, { w: ['die', 'jacke', 'ist', 'warm'], n: 1 }, { w: ['das', 'fest', 'war', 'schön'], n: 1 }, { w: ['der', 'see', 'ist', 'tief'], n: 1 },
  { w: ['der', 'kleine', 'hund', 'bellt'], n: 2 }, { w: ['die', 'alte', 'brücke', 'wackelt'], n: 2 }, { w: ['ein', 'lauter', 'knall', 'ertönt'], n: 2 }, { w: ['das', 'neue', 'fahrrad', 'glänzt'], n: 2 },
  { w: ['sie', 'liest', 'ein', 'buch'], n: 3 }, { w: ['wir', 'backen', 'einen', 'kuchen'], n: 3 }, { w: ['ich', 'esse', 'eine', 'kirsche'], n: 3 }, { w: ['du', 'trägst', 'eine', 'tasche'], n: 3 },
];
/** level 3: abstract nouns (die große Freude): lower-case sentences, the nouns to find */
const ABSTRAKT = [
  { s: 'heute hatte ich große angst vor dem dunklen keller.', n: ['angst', 'keller'] },
  { s: 'die kinder spürten eine große freude über den ersten schnee.', n: ['kinder', 'freude', 'schnee'] },
  { s: 'nach dem langen streit gaben sich die freunde die hand.', n: ['streit', 'freunde', 'hand'] },
  { s: 'mit viel mut kletterte lena auf den hohen baum.', n: ['mut', 'lena', 'baum'] },
  { s: 'in der stillen nacht hörte ich nur die alte uhr.', n: ['nacht', 'uhr'] },
  { s: 'die lehrerin hatte heute keine geduld mit der lauten klasse.', n: ['lehrerin', 'geduld', 'klasse'] },
];

/* ======================================================= G3-986 Sprachen vergleichen (Englisch, Niederländisch, Schwedisch) */
const SPRACHEN = [['en', 'Englisch'], ['nl', 'Niederländisch'], ['sv', 'Schwedisch']];
const WORTVERGLEICH = [
  { de: 'Maus', pic: 'pets/mouse', en: 'mouse', nl: 'muis', sv: 'mus' },
  { de: 'Haus', pic: 'miscellaneous/house', en: 'house', nl: 'huis', sv: 'hus' },
  { de: 'Fisch', pic: 'animals/fish', en: 'fish', nl: 'vis', sv: 'fisk' },
  { de: 'Buch', pic: 'classroom/book', en: 'book', nl: 'boek', sv: 'bok' },
  { de: 'Apfel', pic: 'fruits/apple', en: 'apple', nl: 'appel', sv: 'äpple' },
  { de: 'Ball', pic: 'toys/ball', en: 'ball', nl: 'bal', sv: 'boll' },
  { de: 'Katze', pic: 'pets/cat', en: 'cat', nl: 'kat', sv: 'katt' },
  { de: 'Milch', pic: 'breakfast/milk', en: 'milk', nl: 'melk', sv: 'mjölk' },
  { de: 'Brot', pic: 'bakery/bread', en: 'bread', nl: 'brood', sv: 'bröd' },
  { de: 'Schiff', pic: 'vehicles/ship', en: 'ship', nl: 'schip', sv: 'skepp' },
  { de: 'Mond', pic: 'space/moon', en: 'moon', nl: 'maan', sv: 'måne' },
  { de: 'Hand', pic: 'body parts/hand', en: 'hand', nl: 'hand', sv: 'hand' },
];
/** level 3: the same word in German, English and French (French is not a Germanic language: the words look different) */
const FRANZ = { Maus: 'souris', Haus: 'maison', Fisch: 'poisson', Buch: 'livre', Apfel: 'pomme', Ball: 'ballon', Katze: 'chat', Milch: 'lait', Brot: 'pain', Schiff: 'bateau', Mond: 'lune', Hand: 'main' };

module.exports = {
  SATZ, GESCHICHTE_SACHTEXT, MERKMALE, ANFANG_ENDE, FASSUNGEN, WB1, WB2, GRUNDFORM, GRUNDFORM_SATZ, ENDUNG, KERN, REDENSART, BINDE, BINDE_WRONG,
  WEIL_SCHREIBEN, ABC3, KLAEREN, STICH_KAT, STICH, PARK_ORTE, PARK_TEXT, PARK_FRAGE, SCHULWEG, SCHULWEG_PIC, HOEREN, ANFANG_KIND, ANFANG_WRONG,
  SATZANFANG, WEITER, FABELN, FABEL_CLASH, FABEL_MERKMALE, TEXTSORTEN, SORTE, SORTE_MERKMAL, ORTE, ORT_SATZ, ORT_EREIGNIS, ORT_GESCHICHTE, AUTOREN,
  TYPISCH, ELFCHEN, ELFCHEN_BAD, ELF_PROMPT, ELF_BAUPLAN, IG_LICH, IG_LICH_SATZ, VERLAENGERN, TREPPE, NOMENGRUPPE, ABSTRAKT, SPRACHEN, WORTVERGLEICH, FRANZ,
};
