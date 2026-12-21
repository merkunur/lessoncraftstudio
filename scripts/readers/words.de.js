'use strict';
/**
 * The German word list of the readers (Daily Teaching System, Part 8.4): the words an Erstlesebuch may use. Each word
 * is parsed BY RULE from the scope (gate.de.js) and recorded with its stage in lexicon.de.json; a reviewer reads that
 * file once. Nouns are written with their capital (the companion page and the warm-up print them so). Every form a book
 * prints is listed as it stands (malt, male, malen): German inflects, so no ending is added by the gate.
 *
 * Klasse 1 words only: no Dehnungs-h or silent h (Kuh, sehen), no doubled vowel (Tee, Boot), no chs (Fuchs). The words
 * are grouped by the stage at which they become readable (scope.de.js); a group may hold earlier words a book needs.
 *
 * NAMES are the children and animals of the series (one character each across the books: Lea and Leo are siblings,
 * Lena and Tim are friends, Mio is Opa's cat). RARE / CARE: words a book prints only when it allows them.
 */
const WORDS = [
  // stage 1-2: m a l i
  'Mama', 'Lama', 'lila', 'im', 'mal', 'am',
  // stage 3: o s
  'Oma', 'so', 'also', 'los', 'Limo', 'Salami',
  // stage 4: e r
  'Rose', 'rosa', 'Esel', 'Sessel', 'Messer', 'Rolle', 'er', 'es', 'alle', 'Ella',
  // stage 5: u n
  'male', 'malen', 'Nase', 'Rasen', 'Rosen', 'Nuss', 'Sonne', 'Mann', 'Name', 'nur', 'nun', 'uns', 'an', 'in', 'um',
  'rennen', 'rollen', 'lesen', 'Melone', 'Rosine', 'Insel', 'unser', 'einen',
  // stage 6: t ei
  'isst', 'ein', 'eine', 'Eis', 'Ei', 'Eimer', 'Seil', 'nett', 'Tante', 'Tomate', 'Tor', 'Ente', 'rennt', 'malt',
  'Teil', 'Seite', 'Leiter', 'mein', 'meine', 'sein', 'nein', 'allein', 'Note', 'Mutter', 'Motor', 'rot', 'Ast',
  'Nest', 'Turm', 'Tasse', 'rein', 'mit', 'ist', 'Tisch', 'Tinte', 'Laterne', 'leise', 'Reise', 'Meise', 'Ameise',
  // stage 7: f h
  'Hase', 'Hose', 'Hut', 'Ofen', 'Affe', 'Hof', 'Film', 'fast', 'fein', 'fern', 'Hammer', 'Himmel', 'Heft',
  'hat', 'Hals', 'heiß', 'heute', 'Hasen', 'helfen', 'hilft', 'Faden',
  // stage 8: w d
  'Wind', 'wild', 'wo', 'Wasser', 'Hund', 'Hand', 'Wald', 'Dose', 'Dino', 'Rad', 'Ende', 'den', 'dem', 'wer', 'will',
  'was', 'Wolle', 'Wolf', 'Feder', 'Wurm', 'warm', 'Delfin', 'Omas', 'Wolke', 'du', 'da', 'dann', 'Wal', 'Wiese',
  'wir', 'Nadel', 'Drache', 'oder', 'wann', 'Weide', 'Weste', 'und', 'der', 'das', 'feiner', 'ins',
  // stage 9: au p
  'Opa', 'Papa', 'Haus', 'Maus', 'Auto', 'Autos', 'Raupe', 'Pause', 'Pinsel', 'Puppe', 'Pappe', 'Tulpe', 'laut',
  'Traum', 'auf', 'aus', 'Ampel', 'Paket', 'Pilot', 'Pirat', 'Pudel', 'Laus', 'raus', 'rauf', 'Lupe', 'Suppe',
  // stage 10: k b
  'baut', 'bauen', 'Kater', 'Kino', 'Kamel', 'Ball', 'Bus', 'Banane', 'Bananen', 'Baum', 'bunt', 'Brot', 'Kakao',
  'Torte', 'Kasse', 'kalt', 'Kiste', 'Bauer', 'Kanu', 'Bett', 'Brille', 'Blume', 'Keks', 'Kekse', 'kann', 'Kopf',
  'bellen', 'Boden', 'Bambus', 'Berg', 'Bild', 'Biber', 'Kerze', 'klein', 'Koffer', 'Kuss', 'Kuli', 'Krone',
  // stage 11-12 (sch g ch z): needed by the picture readers of levels B and C
  'sagt', 'gelb', 'esse', 'Apfel', 'Birne', 'Banane', 'schwimmen', 'Schirm', 'regnet', 'Tag', 'ganzen', 'patsche', 'habe', 'Hunger', 'gut', 'schnell',
  // stage 13: ä ö ü
  'Blätter',
  // ── added for the 60 books (2026-12-09), by the stage at which they become readable ──
  // stage 3-5
  'Mamas', 'Mios', 'Amsel', 'alles', 'Roller', 'Oles', 'Sommer', 'essen', 'Ananas', 'Rosinen', 'Nasen', 'Lenas',
  // stage 6
  'unter', 'unten', 'runter', 'Tims', 'Lottes', 'Entlein', 'satt', 'Salat', 'Mantel', 'Teller', 'toll', 'teilt',
  'einem', 'Eier', 'rollt', 'Tomaten', 'Turm', 'Tanne',
  // stage 7
  'Hamster', 'holt', 'Futter', 'frisst', 'fressen', 'ruft', 'rufen', 'Tafel', 'Elefant', 'Sofa', 'Falter', 'hurra',
  'hui', 'Hallo', 'Seife', 'Fell', 'Hummel',
  // stage 8
  'Erde', 'wird', 'drin', 'Wette', 'etwas', 'Nudeln', 'sind', 'drei', 'duftet', 'wartet', 'darf', 'Winter', 'rund',
  'Mond', 'Weltall', 'finde', 'werfe', 'weit', 'Dorf', 'Wand',
  // stage 9
  'passt', 'pustet', 'Frau', 'Post',
  // stage 10
  'bekommen', 'klettert', 'aber', 'oben', 'bis', 'bald', 'bin', 'kommt', 'Musik', 'haben', 'Herbst', 'Berufe',
  'arbeitet', 'baue', 'Laub', 'buntes', 'Kind', 'Bruder', 'Nebel', 'Kran',
  // stage 11: sch g
  'Schaukel', 'schaukeln', 'schubst', 'Fisch', 'Glas', 'schwimmt', 'schaut', 'Igel', 'Garten', 'weg', 'gibt', 'mag',
  'Nudeln', 'gute', 'mischt', 'schlafen', 'Sonntag', 'Honig', 'Geburtstag', 'Schule', 'Schal', 'Schaf', 'Tasche',
  'Gabel', 'Gras', 'Regen', 'Gurke', 'Schwester', 'Gans',
  // stage 12: ch z
  'Nacht', 'macht', 'Licht', 'Zirkus', 'tanzt', 'lachen', 'Zauberer', 'zaubert', 'Kuchen', 'Zelt', 'sich', 'zum',
  'Kerzen', 'Katze', 'Buch', 'Dach', 'Milch', 'Pilz', 'Herz', 'zwei', 'Zimmer',
  // stage 13: ä ö ü
  'grün', 'müde', 'Bär', 'schläft', 'Brötchen', 'Käse', 'Müsli', 'Gemüse', 'Tür', 'Löwe', 'schön', 'Küken',
  'Löffel', 'Würfel', 'Kürbis', 'Mütze', 'über', 'für',
  // stage 14: eu äu j
  'freut', 'jetzt', 'neu', 'Eule', 'Freund', 'Leute', 'Mäuse', 'Juni',
  // ── added for G2a (2026-12-14): the decodable books of stages 15 to 19 and the picture readers of Lesestufe D and E ──
  // stage 11-14: sch g ch z, ä ö ü, eu äu j
  'spritzt',
  // stage 15: ie v
  'Bienen', 'davon', 'biegen', 'Fliege', 'Fliegen', 'fliegen', 'fliegt', 'Lied', 'lieb', 'liegt', 'liest', 'Riese',
  'Riesen', 'riesig', 'Tier', 'Tiere', 'viel', 'viele', 'vier', 'Vogel', 'voll', 'vom', 'vor', 'vorbei',
  'vergräbt', 'wieder', 'Wiese', 'Ziege', 'Ziel', 'kriecht',
  // stage 16: st sp (at the start of a word)
  'spät', 'Später', 'Spiel', 'spielen', 'Spinne', 'spinnt', 'spitzt', 'spült', 'Sparschwein', 'starten', 'staunt', 'stark',
  'Stacheln', 'Stein', 'Steine', 'Stern', 'Sterne', 'Sternschnuppe', 'Stift', 'still', 'stolz', 'Strand', 'Sturm',
  // stage 17: pf ck
  'Apfel', 'Äpfel', 'Apfelbaum', 'Apfelkuchen', 'backt', 'Bäcker', 'Blick', 'Decke', 'Flocke', 'guckt', 'Kuckuck', 'lecker',
  'packt', 'Pfau', 'Pflanze', 'pflückt', 'Picknick', 'Rücken', 'Rucksack', 'Schnecke',
  // stage 18: ß ng nk
  'bringt', 'danke', 'dunkle', 'fängt', 'Geschenk', 'Geschenke', 'groß', 'große', 'heiß', 'heißer', 'heißt', 'knackt',
  'krank', 'Ring', 'singt', 'Spaß', 'springe', 'springen', 'springt', 'trinke', 'trinkt', 'weiß', 'Junge', 'Zunge',
  'Draußen', 'Punkten',
  // stage 19: x y qu c
  'Taxi', 'Mixer', 'mixt', 'Pony', 'Qualle', 'quak', 'quakt', 'quaken', 'Cent',
];
/** LATER: words that need only the letters of stages 1 to 14 but entered the list with G2a (2026-12-14); they are read
 *  in the books of G2a and after, and are never warm-up words (the 60 books before keep their warm-up words) */
const LATER = [
  'schwarz',
  'Leos', 'Opas', 'Abend', 'ab', 'allen', 'Ameisen', 'anfassen', 'Bau', 'Beine', 'Bein', 'blau', 'bleibt',
  'bleiben', 'Brote', 'Burg', 'dabei', 'darin', 'damit', 'dort', 'Dinos', 'Durst', 'ersten', 'Federn', 'Fenster',
  'findet', 'flattert', 'fertig', 'gebaut', 'genau', 'glatt', 'gleich', 'hatte', 'heult', 'hinein', 'hinter', 'Halle',
  'Held', 'hell', 'Helm', 'holte', 'hole', 'Karotten', 'Klasse', 'kommen', 'Konzert', 'Korb', 'lebt', 'lege',
  'legt', 'lese', 'Loch', 'mir', 'Obst', 'Park', 'Reiten', 'reitet', 'Ostern', 'Sand', 'Samen', 'sauber',
  'sitzt', 'setzt', 'Seine', 'seinem', 'trage', 'trommelt', 'unsere', 'war', 'warme', 'Wetter', 'Welle', 'windig',
  'wirft', 'wollen', 'zur', 'Morgen', 'Luft', 'Mund', 'bekomme', 'bekommt', 'kauft', 'kaufe', 'kippt', 'melkt',
  'Beutel', 'Bergen', 'danach', 'doch', 'jeder', 'jeden', 'einer', 'meinen', 'machen', 'gegen', 'beim', 'bunte',
  'Bananenmilch', 'Bäume', 'Bäumen', 'Bäuerin', 'Bücherei', 'bürstet', 'Bürste', 'Busch', 'buschigen', 'Drachen', 'durch', 'Frosch',
  'Frösche', 'fünf', 'ganz', 'gesund', 'Gesicht', 'glänzt', 'glitzern', 'gräbt', 'hoch', 'Hörner', 'hört', 'jagt',
  'Jagd', 'Jäger', 'Kikeriki', 'Königin', 'krabbelt', 'lacht', 'leuchtet', 'lustig', 'mich', 'nach', 'neue', 'noch',
  'Rüssel', 'salzig', 'schauen', 'scheint', 'schlägt', 'Schlauch', 'Schluss', 'schneidet', 'schneit', 'schon', 'schwarzen', 'Schwanz',
  'schwitzen', 'sicher', 'Süden', 'suche', 'sucht', 'Teich', 'untersucht', 'wach', 'würfelt', 'wünscht', 'zünden', 'gern',
  'putze', 'putzen', 'rotes', 'kleine', 'kleiner', 'Netz', 'setzen', 'hebt', 'Ausflug', 'fällt', 'Flügel', 'bisschen',
  'lassen', 'weiches', 'zuerst',
  // the review of G2a (2026-12-14)
  'turnen', 'Runde', 'keine',
  // G2b (2026-12-16): the decodable books of stages 4 to 14 and the picture readers of Lesestufe A, B, C and F
  'als', 'alt', 'aufgeregt', 'bei', 'Brei', 'Bretter', 'Brezel', 'Brezeln', 'buddelt', 'Damm', 'Durcheinander', 'erste',
  'Euro', 'fallen', 'fest', 'Fluss', 'frei', 'halt', 'hält', 'Henne', 'Heu', 'hol', 'jede', 'Kätzchen', 'kein', 'kennt',
  'kostet', 'lässt', 'lerne', 'mach', 'Namen', 'nass', 'Ostereier', 'paddeln', 'Pedale', 'radelt', 'rechnet',
  'Schatzkarte', 'Scheune', 'Schlüssel', 'Schultag', 'tritt', 'überall', 'wem', 'Westen',
  'Augen', 'basteln', 'besuchen', 'Beton', 'bläst', 'Blatt', 'blaue', 'brauchen', 'braucht', 'braun', 'brennt', 'daraus',
  'dick', 'Fieber', 'Freunde', 'friert', 'funkelt', 'gelbe', 'gemacht', 'geschneit', 'gewinnt', 'graben',
  'großes', 'Hälfte', 'hart', 'Haustiere', 'Herbstschätze', 'Holz', 'hoppeln', 'jedes', 'Käfer', 'Kinderarzt',
  'kleines', 'klingelt', 'klopft', 'Laternen', 'laufe', 'laufen', 'läuft', 'Markt', 'Martin', 'Martinstag', 'Metall',
  'misst', 'mitgebracht', 'mitten', 'Muffins', 'Müll', 'Nägel', 'neben', 'neues', 'Nikolaus', 'Nordpol', 'Obstsalat',
  'öffne', 'packe', 'Pilze', 'platsch', 'Platz', 'sammeln', 'Sankt', 'Schätze', 'schaue', 'Scheren', 'schmeckt',
  'schneide', 'schützt', 'Segel', 'seinen', 'singen', 'sonst', 'steigen', 'stelle', 'Stiefel', 'Stücke',
  'Südpol', 'Tagen', 'teile', 'tock', 'Tonne', 'trägt', 'trocken', 'Waldrand', 'Watt', 'Würmer', 'zuletzt',
  // the G2b review (2026-12-16)
  'dein', 'leben', 'oft', 'langsam', 'Eulen',
  // G2c (2026-12-16)
  // the G2c review (2026-12-17)
  'Abzeichen', 'betrat', 'dreimal', 'Feldweg', 'Form', 'geboren', 'Haferflocken', 'Hang', 'Herr', 'meckert', 'Pfirsichbaum', 'stecken', 'Urkunde', 'Woche', 'wurde',
  // G2c
  'jedem', 'Fotos', 'kämme', 'stand', 'Flur', 'anderes',
  'abends', 'Abschied', 'Afrika', 'Alm', 'alte', 'altem', 'alter', 'altes', 'andere', 'anderen',
  'Apfelmus', 'Ärmel', 'aufrecht', 'aufs', 'August', 'Bach', 'Bank', 'bastelt', 'Bauch', 'Baumstamm', 'beginnt',
  'beide', 'Beinen', 'beißt', 'benutzen', 'beste', 'Biene', 'bilden', 'bimmelt', 'binden', 'Biomüll', 'Blattläuse',
  'Blumen', 'Blüte', 'Blüten', 'Blütenstaub', 'brennen', 'brennende', 'bringen', 'Bücher', 'damals', 'Dampf', 'daran',
  'darauf', 'darüber', 'Darum', 'darunter', 'dauert', 'dazu', 'denken', 'des', 'dichtes', 'dicke', 'diese', 'dran',
  'drinnen', 'dunkel', 'Dunkeln', 'dürfen', 'Dusche', 'Ebbe', 'eingeschmolzen', 'eingesetzt', 'Einladung', 'einmal',
  'eins', 'eiskalt', 'elf', 'Eltern', 'endlich', 'entlang', 'ernten', 'erst', 'Erster', 'Farben', 'Feld',
  'Feuer', 'Fleisch', 'fließt', 'flog', 'Flügeln', 'Flut', 'Formen', 'formt', 'fragt', 'fraß', 'Frisches',
  'füllt', 'Füttern', 'gackert', 'ganze', 'Gäste', 'gebastelt', 'geben', 'gekocht', 'Geld', 'gelegt', 'Gemüsesuppe',
  'genagt', 'geregnet', 'gerettet', 'geschafft', 'Getränk', 'gieße', 'ging', 'Gipfel', 'Gleis', 'gleitet', 'glitzert',
  'Glocke', 'goldene', 'goldener', 'grast', 'großen', 'größer', 'Grube', 'grunzt', 'halte', 'Hände', 'hängen', 'hängt',
  'Häufchen', 'Haufen', 'Hause', 'Haut', 'Hefte', 'Heiligabend', 'Heimweg', 'heißen', 'helfe', 'hellen', 'her',
  'heraus', 'herum', 'herunter', 'hin', 'hinauf', 'hing', 'hinunter', 'Hitzefrei', 'holen', 'hoppelt', 'höre',
  'hungrig', 'Imker', 'immer', 'innen', 'jagte', 'junger', 'Kalb', 'kaltes', 'kam', 'Karotte', 'kaufen', 'keinen',
  'Kelle', 'Keller', 'Kirschbaum', 'klar', 'klebt', 'Kleidung', 'kleinen', 'klettern', 'knabbert', 'knackig',
  'Knochen', 'kochen', 'Körner', 'Kraft', 'Kranz', 'Krater', 'kreist', 'Krümel', 'Kugel', 'Laden', 'landet', 'langer',
  'laute', 'Lichtern', 'lieber', 'liebt', 'liegen', 'löscht', 'Lücke', 'man', 'manchmal', 'Marktfrau', 'Maul',
  'meinem', 'meiner', 'Mittags', 'Monat', 'morgens', 'nacheinander', 'nassen', 'Nektar', 'neuer', 'nie', 'nimmt',
  'Nüsse', 'Osternest', 'Ostersonntag', 'Papier', 'passiert', 'Peitsche', 'Pfand', 'pfeift',
  'Pflanzen', 'pflücken', 'pickt', 'Platten', 'platzt', 'plötzlich', 'pünktlich', 'Rand', 'Regenwasser', 'reibt',
  'reicht', 'reif', 'Rest', 'Reste', 'Restmüll', 'riecht', 'Ringe', 'rote', 'rutschen', 'sagen', 'sammelt', 'sauer',
  'schadet', 'schaffen', 'Schale', 'schält', 'scharf', 'Schatten', 'schaukelt', 'Scheiben', 'scheu', 'schießt',
  'Schlamm', 'schleppt', 'Schlick', 'schluckt', 'schlüpft', 'schmecken', 'Schmetterling', 'schmilzt', 'schmücken',
  'Schnabel', 'schnauft', 'schneiden', 'schnuppert', 'Schnur', 'schönste', 'schont', 'Schornstein', 'Schulweg',
  'schwer', 'schwere', 'schwirrt', 'seiner', 'seitwärts', 'selbst', 'setze', 'sieben', 'Sinne', 'sitzen', 'spielt',
  'spitz', 'Sportfest', 'spritzen', 'Spuren', 'spüren', 'Stadt', 'Stall', 'Stange', 'steckt', 'steigt', 'steil',
  'steinig', 'Stock', 'Storch', 'Störche', 'Störchin', 'stören', 'Straße', 'Strauch', 'Streifen', 'Streit', 'streut',
  'Stunde', 'suchen', 'summt', 'surrt', 'süß', 'Tage', 'Tal', 'Tannennadel', 'taucht', 'tauschen', 'Teig', 'Tierarzt',
  'Tierpark', 'Tierpflegerin', 'Töne', 'trennt', 'trete', 'trinken', 'trocknen', 'trompetet', 'Tropfen', 'tun', 'Tüte',
  'übt', 'Ufer', 'unserem', 'unserer', 'verboten', 'versickert', 'versteckt', 'vielleicht', 'voller', 'Vollkornbrot',
  'vorn', 'Wache', 'wacht', 'wackelt', 'wälzt', 'Wände', 'wandern', 'waren', 'wärmt', 'Wassers', 'weich', 'weißer',
  'weiter', 'wenig', 'wenn', 'werden', 'wichtig', 'wiegt', 'Winterschlaf', 'Wintertag', 'winzige', 'winziges',
  'Wochen', 'zart', 'zeigt', 'Zeit', 'zirpt', 'zischt', 'Zitronen', 'Zucker', 'Zug', 'zusammen',
  // G2d (2026-12-21)
  'acht', 'Acht', 'Algen', 'Altglas', 'Anruf', 'Arm', 'Arme', 'Atem', 'Atmen', 'atmet', 'Aufgabe', 'auftauchen',
  'ausgerollt', 'außer', 'Ballen', 'Becken', 'beides', 'bereit', 'Berge', 'besondere', 'besser', 'bessert', 'besten',
  'Besuch', 'besucht', 'bewegen', 'bewegt', 'Bilder', 'Blattgrün', 'blaues', 'Blech', 'blind', 'blubbert', 'böse',
  'braune', 'breite', 'Bremsen', 'bremst', 'Bring', 'bringe', 'Busse', 'Dachboden', 'Dafür', 'deine', 'deinen',
  'Deutschland', 'Dezember', 'dicht', 'dicken', 'dicker', 'Dienstag', 'diesem', 'direkt', 'Donner', 'donnert',
  'dreitausend', 'drückt', 'dünnes', 'durstig', 'duscht', 'echter', 'Ecke', 'Eiche', 'eigenen', 'Eingänge',
  'einziges', 'eng', 'Enten', 'Entenmutter', 'erkältet', 'erntet', 'euch', 'fangen', 'färben', 'Fasching',
  'Faschingsumzug', 'Fasern', 'feiert', 'festem', 'finden', 'Fische', 'flach', 'flachen', 'fleißig', 'Flossen',
  'Flügelschlag', 'flüstert', 'folgen', 'Freibad', 'Freitag', 'freuen', 'Freundin', 'frisch', 'frische', 'Frost',
  'Füße', 'Füßen', 'gab', 'gar', 'gefallen', 'gefriert', 'gefrorenes', 'gefunden', 'gelbes', 'genug', 'geschlafen',
  'gestern', 'Gewitter', 'geworden', 'gießt', 'glänzen', 'gleiche', 'glücklich', 'Gold', 'Grad', 'großer', 'größte',
  'größten', 'grüne', 'grünen', 'Gruppen', 'Hälften', 'Halme', 'halten', 'hämmert', 'Hast', 'häufen', 'Häuser',
  'Haustür', 'herrlich', 'Hinterbeine', 'hinüber', 'Jacke', 'jagen', 'Juli', 'Jungen', 'kalten', 'Kaninchen',
  'Kapitän', 'Kaulquappe', 'keiner', 'Keines', 'Kern', 'Kerne', 'Kiemen', 'Kinder', 'Kirsche', 'Kissen', 'klatschen',
  'klaut', 'Klettergerüst', 'klug', 'knetet', 'Knopf', 'Knospen', 'knurrt', 'Kobel', 'kocht', 'König', 'können',
  'konnte', 'Korn', 'Körper', 'kreisen', 'Kreuz', 'krumm', 'Kurz', 'kürzer', 'Kuscheltier', 'lächelt', 'lagern',
  'lagert', 'länger', 'Larven', 'Lastwagen', 'lebten', 'leckt', 'leicht', 'leuchten', 'Lieder', 'Löcher', 'Lok',
  'Löwen', 'Manche', 'Mancher', 'März', 'Maschine', 'Menschen', 'Meter', 'Minuten', 'Mittag', 'Möbel', 'Molkerei',
  'Monate', 'Müllauto', 'Muskel', 'Muskeln', 'muss', 'Nachmittag', 'Nacken', 'nackt', 'nennt', 'nichts', 'niemanden',
  'Niesen', 'niest', 'Ninas', 'Notfall', 'Notruf', 'null', 'Nummer', 'ob', 'öffnet', 'Öl', 'Ostereiersuche',
  'Österreich', 'Papas', 'passen', 'Pausenbrot', 'Perlmutt', 'Pfosten', 'Pinguine', 'Planet', 'Planeten',
  'Plätzchen', 'Plätze', 'Polizei', 'Polizist', 'probiert', 'prüft', 'Pudding', 'Punkte', 'reiben', 'reife',
  'Reiter', 'riesiger', 'riesiges', 'Rinde', 'Rosenmontag', 'rotbraun', 'roter', 'rückt', 'sägt', 'Sammlerinnen',
  'sät', 'saugen', 'saugt', 'schaden', 'Schalen', 'Schatz', 'Schatzsuche', 'Scheibe', 'schenkt', 'schiebt',
  'Schienen', 'Schiff', 'Schlaf', 'Schlittenberg', 'schmiert', 'schnappt', 'schöner', 'Schutz', 'schützen',
  'Schwamm', 'Sekunden', 'spart', 'Specht', 'Spielplatz', 'Spielst', 'Sport', 'sprechen', 'Spross', 'spürst',
  'Stadtfest', 'stammt', 'Stängeln', 'starben', 'starker', 'stärksten', 'Staub', 'Steinen', 'stellt', 'steuert',
  'sticht', 'Stiel', 'stimmt', 'stößt', 'Strom', 'Stück', 'stürzte', 'Südeuropa', 'Süßigkeiten', 'Tank', 'Tanz',
  'tanzen', 'tausende', 'tausendmal', 'Tierärztin', 'Tipp', 'tobt', 'tot', 'tragen', 'trifft', 'tropfst', 'tropft',
  'Trotzdem', 'Türchen', 'tut', 'üben', 'umwerfen', 'Umzug', 'Unfallort', 'Uniform', 'Vater', 'verbrannt',
  'vergessen', 'vergisst', 'verloren', 'verteilt', 'verträgt', 'vierten', 'Vögel', 'Vorderbeine', 'Vorne',
  'Vorsicht', 'vorsichtig', 'Waben', 'Wagen', 'Waldboden', 'Wale', 'Walnuss', 'Wanderer', 'wandert', 'wären',
  'wärmer', 'warten', 'Warum', 'wäscht', 'Weibchen', 'weint', 'Weizen', 'Welt', 'wenige', 'werfen', 'winkt',
  'wirbelt', 'wissen', 'Zacken', 'Zeig', 'Zeitungspapier', 'zuckt', 'Züge', 'zündet', 'Zweig', 'Zweigen', 'Zweimal',
  'zweimal', 'zwischen',
  // G2d review fixes (2026-12-21)
  'Adresse', 'alten', 'Armbeuge', 'Beuge', 'Dieselbe', 'falsch', 'gelbem', 'halbes', 'Karte', 'Karton', 'Lindenweg',
  'Müllwerker', 'Rosenweg', 'trocknet', 'weiße', 'weißes', 'Zeichen',
];
const NAMES = ['Mila', 'Lilli', 'Lea', 'Leo', 'Emil', 'Lena', 'Nina', 'Nils', 'Anna', 'Ole', 'Tim', 'Tom', 'Tina', 'Mio', 'Lotte', 'Max'];
/** a parse the rule cannot give: y says i in Pony (the rule reads y as ü, as in Typ) */
const PARSES = { pony: 'p:p o:o n:n y:i' };
/** words a book prints only where it allows them */
const RARE = ['ross', 'saal'];
// a name with the s of the owner (Oles Roller, Tims Laterne): right in its book, but never a warm-up word on the companion page
const CARE = ['oles', 'tims', 'lottes', 'lenas', 'leos', 'opas'];
module.exports = { WORDS: [...new Set(WORDS.concat(LATER))], LATER, NAMES, PARSES, RARE, CARE };
