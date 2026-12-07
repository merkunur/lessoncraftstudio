/**
 * lit-de-3a.js — the bank of Batch DE-3a (Daily Teaching System Stage F-3, 2026-12-07): seventeen German Klasse-3
 * Deutsch pages G3-653 … G3-669 (lcs-stage-d/stage-f/batch-de-3a/LINES.md). Git-ignored (data/literacy/). Read by
 * types/_shared/lit-de-3a.js; the gate qa/verify-f-de-3a.js keeps its OWN facts and judges this bank against them.
 * Every sentence and text here is original German written for the page; every picture is a colour library picture read
 * at print size (batch-de-3a/work/pics/).
 */
'use strict';

/* ---------------------------------------------------------------- G3-653 -ung, -heit, -keit */
// [base word, its stem (the part that stays), the noun]; sentences: [base, noun, sentence with ___]
const NACH = {
  ung: [
    ['wohnen', 'wohn', 'Wohnung'], ['zeichnen', 'zeichn', 'Zeichnung'], ['warnen', 'warn', 'Warnung'], ['rechnen', 'rechn', 'Rechnung'],
    ['meinen', 'mein', 'Meinung'], ['prüfen', 'prüf', 'Prüfung'], ['öffnen', 'öffn', 'Öffnung'], ['ordnen', 'ordn', 'Ordnung'],
    ['landen', 'land', 'Landung'], ['heizen', 'heiz', 'Heizung'], ['üben', 'üb', 'Übung'], ['lösen', 'lös', 'Lösung'],
    ['wandern', 'wander', 'Wanderung'], ['retten', 'rett', 'Rettung'], ['einladen', 'einlad', 'Einladung'], ['überraschen', 'überrasch', 'Überraschung'],
    ['erzählen', 'erzähl', 'Erzählung'], ['leiten', 'leit', 'Leitung'], ['kreuzen', 'kreuz', 'Kreuzung'], ['bestellen', 'bestell', 'Bestellung'],
  ],
  heit: [
    ['krank', 'krank', 'Krankheit'], ['gesund', 'gesund', 'Gesundheit'], ['frei', 'frei', 'Freiheit'], ['schön', 'schön', 'Schönheit'],
    ['klug', 'klug', 'Klugheit'], ['frech', 'frech', 'Frechheit'], ['wahr', 'wahr', 'Wahrheit'], ['faul', 'faul', 'Faulheit'],
    ['gemein', 'gemein', 'Gemeinheit'],
  ],
  keit: [
    ['freundlich', 'freundlich', 'Freundlichkeit'], ['ehrlich', 'ehrlich', 'Ehrlichkeit'], ['fröhlich', 'fröhlich', 'Fröhlichkeit'],
    ['pünktlich', 'pünktlich', 'Pünktlichkeit'], ['höflich', 'höflich', 'Höflichkeit'], ['gemütlich', 'gemütlich', 'Gemütlichkeit'],
    ['möglich', 'möglich', 'Möglichkeit'], ['flüssig', 'flüssig', 'Flüssigkeit'], ['schwierig', 'schwierig', 'Schwierigkeit'],
    ['dankbar', 'dankbar', 'Dankbarkeit'], ['einsam', 'einsam', 'Einsamkeit'], ['sparsam', 'sparsam', 'Sparsamkeit'],
  ],
  sentences: [
    ['wohnen', 'Wohnung', 'Familie Kaya zieht in eine neue ___.'],
    ['zeichnen', 'Zeichnung', 'Lina macht für Oma eine bunte ___.'],
    ['rechnen', 'Rechnung', 'Im Restaurant bringt die Kellnerin die ___.'],
    ['meinen', 'Meinung', 'Jedes Kind darf seine ___ sagen.'],
    ['prüfen', 'Prüfung', 'Der Hund hat die ___ in der Hundeschule bestanden.'],
    ['öffnen', 'Öffnung', 'Die Maus schlüpft durch eine kleine ___ in der Wand.'],
    ['landen', 'Landung', 'Das Flugzeug setzt zur ___ an.'],
    ['heizen', 'Heizung', 'Im Winter ist die ___ schön warm.'],
    ['lösen', 'Lösung', 'Tom findet die ___ für das Rätsel.'],
    ['wandern', 'Wanderung', 'Am Sonntag machen wir eine ___ im Wald.'],
    ['retten', 'Rettung', 'Die Katze im Baum wartet auf ihre ___.'],
    ['einladen', 'Einladung', 'Mia bekommt eine ___ zum Geburtstag.'],
    ['überraschen', 'Überraschung', 'Der Ausflug ist eine große ___ für die Klasse.'],
    ['krank', 'Krankheit', 'Lea hat eine ___ und bleibt im Bett.'],
    ['gesund', 'Gesundheit', 'Obst ist gut für die ___.'],
    ['frei', 'Freiheit', 'Der Vogel fliegt aus dem Käfig in die ___.'],
    ['wahr', 'Wahrheit', 'Ben sagt immer die ___.'],
    ['frech', 'Frechheit', 'Es ist eine ___, sich einfach vorzudrängeln.'],
    ['freundlich', 'Freundlichkeit', 'Danke für deine ___!'],
    ['ehrlich', 'Ehrlichkeit', 'Ich mag deine ___ sehr.'],
    ['fröhlich', 'Fröhlichkeit', 'Die ___ der Kinder steckt alle an.'],
    ['pünktlich', 'Pünktlichkeit', 'Beim Zugfahren ist ___ wichtig.'],
    ['höflich', 'Höflichkeit', 'Bitte und Danke sagen gehört zur ___.'],
    ['gemütlich', 'Gemütlichkeit', 'Mit Kerzen und Kakao kommt ___ auf.'],
    ['flüssig', 'Flüssigkeit', 'Wasser ist eine ___.'],
    ['dankbar', 'Dankbarkeit', 'Voller ___ umarmt Lisa ihre Oma.'],
  ],
};

/* ---------------------------------------------------------------- G3-654 Präsens und Präteritum (regelmäßig) */
// [Grundform, Stamm, the rest of a sentence after «Heute/Gestern <Verb> <Person>»]
const PRAET = {
  verbs: [
    ['spielen', 'spiel', 'mit Ben Fußball'], ['malen', 'mal', 'ein Bild für Oma'], ['lachen', 'lach', 'über den lustigen Film'],
    ['kochen', 'koch', 'mit Papa Nudeln'], ['turnen', 'turn', 'in der Turnhalle'], ['hüpfen', 'hüpf', 'auf dem Trampolin'],
    ['kaufen', 'kauf', 'beim Bäcker Brötchen'], ['holen', 'hol', 'die Post aus dem Briefkasten'], ['lernen', 'lern', 'ein neues Lied'],
    ['hören', 'hör', 'eine Geschichte im Radio'], ['zeigen', 'zeig', 'der Lehrerin das Heft'], ['suchen', 'such', 'im Garten nach Schnecken'],
    ['bauen', 'bau', 'eine Burg aus Sand'], ['kleben', 'kleb', 'Sterne auf das Fenster'], ['machen', 'mach', 'einen Ausflug'],
    ['sagen', 'sag', 'Oma Gute Nacht'], ['fragen', 'frag', 'Opa nach der Uhrzeit'], ['packen', 'pack', 'die Schultasche'],
  ],
  // the persons of level 2: [pronoun, Präsens ending, Präteritum ending]
  persons: [['ich', 'e', 'te'], ['du', 'st', 'test'], ['er', 't', 'te'], ['wir', 'en', 'ten']],
  // level 3: a short text in the Präsens, rewritten into the past (every verb regular, every subject singular)
  texts: [
    { id: 'garten', lines: ['Heute spiele ich im Garten.', 'Ich baue eine Hütte aus Ästen.', 'Mama holt Saft und Kekse.', 'Ich lache über unseren Hund.', 'Er hüpft um die Hütte herum.'],
      past: ['spielte', 'baute', 'holte', 'lachte', 'hüpfte'] },
    { id: 'kochen', lines: ['Heute koche ich mit Opa.', 'Ich hole Tomaten aus dem Garten.', 'Opa macht die Soße.', 'Ich decke den Tisch.', 'Oma lobt das Essen.'],
      past: ['kochte', 'holte', 'machte', 'deckte', 'lobte'] },
    { id: 'turnen', lines: ['Heute turne ich in der Halle.', 'Ich klettere an der Sprossenwand.', 'Dann hüpfe ich auf dem Trampolin.', 'Frau Berg zeigt mir eine Rolle.', 'Ich übe sie lange.'],
      past: ['turnte', 'kletterte', 'hüpfte', 'zeigte', 'übte'] },
    { id: 'huette', lines: ['Heute spiele ich mit Lea.', 'Ich baue mit ihr eine Hütte.', 'Lea holt Decken.', 'Ich suche Kissen.', 'Mama lacht über uns.'],
      past: ['spielte', 'baute', 'holte', 'suchte', 'lachte'] },
  ],
};

/* ---------------------------------------------------------------- G3-655 unregelmäßige Verben im Präteritum */
const UNREG = {
  pairs: [
    ['gehen', 'ging'], ['sehen', 'sah'], ['kommen', 'kam'], ['laufen', 'lief'], ['schreiben', 'schrieb'], ['finden', 'fand'],
    ['essen', 'aß'], ['singen', 'sang'], ['trinken', 'trank'], ['fahren', 'fuhr'], ['schlafen', 'schlief'], ['rufen', 'rief'],
    ['lesen', 'las'], ['geben', 'gab'], ['nehmen', 'nahm'], ['springen', 'sprang'], ['schwimmen', 'schwamm'], ['helfen', 'half'],
    ['fliegen', 'flog'], ['tragen', 'trug'], ['fallen', 'fiel'], ['bleiben', 'blieb'], ['liegen', 'lag'], ['sitzen', 'saß'],
  ],
  // stories: each gap {Grundform}; every subject of a gap is ONE person or thing (the form is the same for ich and er/sie/es)
  stories: [
    { id: 'see', title: 'Am See', text: 'Am Samstag {fahren} Ben mit seiner Oma an den See. Dort {sehen} er viele Enten. Oma {geben} ihm ihr Fernglas. Dann {laufen} Ben zum Steg. Er {springen} ins Wasser und {schwimmen} bis zur Boje. Danach {liegen} er lange in der Sonne und {essen} ein Eis. Am Abend {schlafen} Ben schon im Auto ein.' },
    { id: 'zoo', title: 'Im Zoo', text: 'Gestern {gehen} Mia mit ihrer Klasse in den Zoo. Zuerst {kommen} sie zu den Affen. Ein kleiner Affe {nehmen} einem Pfleger die Mütze weg. Mia {finden} die Pinguine am lustigsten. Sie {schreiben} die Namen der Tiere in ihr Heft. Mittags {sitzen} sie mit Tim auf einer Wiese und {trinken} Saft. Auf dem Rückweg {fallen} sie fast über eine Wurzel, aber Tim {helfen} ihr.' },
    { id: 'ball', title: 'Der Ball', text: 'Am Montag {bleiben} Lukas nach der Schule noch im Hof. Er {lesen} ein Buch auf der Bank. Plötzlich {fliegen} ein Ball über den Zaun. Lukas {laufen} hin und {finden} ihn unter einer Hecke. Ein Mädchen {kommen} angerannt. Lukas {geben} ihr den Ball. Sie {essen} mit ihm einen Apfel. Dann {gehen} er nach Hause.' },
    { id: 'sportfest', title: 'Das Sportfest', text: 'Beim Sportfest {laufen} Emma ganz schnell. Sie {springen} weit in die Sandgrube. Danach {trinken} sie viel Wasser. Ihr Papa {sehen} alles von der Bank aus. Mit ihrer Klasse {singen} sie ein Lied. Am Ende {nehmen} sie stolz ihre Urkunde mit nach Hause. Abends {schreiben} sie ihrer Oma eine Karte.' },
  ],
  // the stories whose «sie» is the girl of the story (one person: the form is the one of er/sie/es)
  she: { zoo: 'Mia', ball: 'das Mädchen', sportfest: 'Emma' },
};

/* ---------------------------------------------------------------- G3-656 Perfekt */
// [Grundform, Hilfsverb (haben|sein), Partizip, a weekend sentence in the Perfekt (ich-Form; the helper and participle
//  as they stand), the same sentence in the Präteritum]
const PERF = {
  verbs: [
    ['spielen', 'haben', 'gespielt', 'Am Samstag habe ich mit Lea Fußball gespielt.', 'Am Samstag spielte ich mit Lea Fußball.'],
    ['malen', 'haben', 'gemalt', 'Ich habe ein großes Bild von unserer Katze gemalt.', 'Ich malte ein großes Bild von unserer Katze.'],
    ['bauen', 'haben', 'gebaut', 'Am Sonntag habe ich mit Opa ein Vogelhaus gebaut.', 'Am Sonntag baute ich mit Opa ein Vogelhaus.'],
    ['backen', 'haben', 'gebacken', 'Ich habe mit Mama Waffeln gebacken.', null],
    ['lesen', 'haben', 'gelesen', 'Am Abend habe ich ein spannendes Buch gelesen.', 'Am Abend las ich ein spannendes Buch.'],
    ['essen', 'haben', 'gegessen', 'Im Café habe ich ein Eis gegessen.', 'Im Café aß ich ein Eis.'],
    ['sehen', 'haben', 'gesehen', 'Im Kino habe ich einen lustigen Film gesehen.', 'Im Kino sah ich einen lustigen Film.'],
    ['finden', 'haben', 'gefunden', 'Im Park habe ich eine Feder gefunden.', 'Im Park fand ich eine Feder.'],
    ['helfen', 'haben', 'geholfen', 'Ich habe Oma im Garten geholfen.', 'Ich half Oma im Garten.'],
    ['schlafen', 'haben', 'geschlafen', 'Am Sonntag habe ich lange geschlafen.', 'Am Sonntag schlief ich lange.'],
    ['singen', 'haben', 'gesungen', 'Im Chor habe ich ein neues Lied gesungen.', 'Im Chor sang ich ein neues Lied.'],
    ['kaufen', 'haben', 'gekauft', 'Auf dem Markt habe ich Erdbeeren gekauft.', 'Auf dem Markt kaufte ich Erdbeeren.'],
    ['trinken', 'haben', 'getrunken', 'Nach dem Sport habe ich viel Wasser getrunken.', 'Nach dem Sport trank ich viel Wasser.'],
    ['gehen', 'sein', 'gegangen', 'Am Samstag bin ich mit Papa ins Schwimmbad gegangen.', 'Am Samstag ging ich mit Papa ins Schwimmbad.'],
    ['kommen', 'sein', 'gekommen', 'Am Sonntag bin ich spät nach Hause gekommen.', 'Am Sonntag kam ich spät nach Hause.'],
    ['laufen', 'sein', 'gelaufen', 'Ich bin mit dem Hund um den See gelaufen.', 'Ich lief mit dem Hund um den See.'],
    ['springen', 'sein', 'gesprungen', 'Ich bin vom Beckenrand ins Wasser gesprungen.', 'Ich sprang vom Beckenrand ins Wasser.'],
    ['wandern', 'sein', 'gewandert', 'Ich bin mit Papa auf einen Berg gewandert.', 'Ich wanderte mit Papa auf einen Berg.'],
    ['rennen', 'sein', 'gerannt', 'Beim Fangen bin ich ganz schnell gerannt.', 'Beim Fangen rannte ich ganz schnell.'],
    ['reisen', 'sein', 'gereist', 'Ich bin mit dem Zug zu Oma gereist.', 'Ich reiste mit dem Zug zu Oma.'],
    ['fallen', 'sein', 'gefallen', 'Beim Fußball bin ich auf die Wiese gefallen.', 'Beim Fußball fiel ich auf die Wiese.'],
    ['fahren', 'sein', 'gefahren', 'Ich bin mit dem Rad zur Schule gefahren.', 'Ich fuhr mit dem Rad zur Schule.'],
  ],
};

/* ---------------------------------------------------------------- G3-657 Steigerung */
const STEIG = {
  // [Grundstufe, Vergleichsstufe, Höchststufe (without am)]
  regular: [['klein', 'kleiner', 'kleinsten'], ['schnell', 'schneller', 'schnellsten'], ['schön', 'schöner', 'schönsten'], ['hell', 'heller', 'hellsten'],
    ['weich', 'weicher', 'weichsten'], ['langsam', 'langsamer', 'langsamsten'], ['lustig', 'lustiger', 'lustigsten'], ['schwer', 'schwerer', 'schwersten'],
    ['tief', 'tiefer', 'tiefsten'], ['leise', 'leiser', 'leisesten'], ['dünn', 'dünner', 'dünnsten'], ['dick', 'dicker', 'dicksten'], ['mutig', 'mutiger', 'mutigsten'],
    ['ruhig', 'ruhiger', 'ruhigsten'], ['flach', 'flacher', 'flachsten']],
  umlaut: [['groß', 'größer', 'größten'], ['lang', 'länger', 'längsten'], ['kurz', 'kürzer', 'kürzesten'], ['alt', 'älter', 'ältesten'], ['jung', 'jünger', 'jüngsten'],
    ['warm', 'wärmer', 'wärmsten'], ['kalt', 'kälter', 'kältesten'], ['stark', 'stärker', 'stärksten'], ['klug', 'klüger', 'klügsten'], ['scharf', 'schärfer', 'schärfsten']],
  irregular: [['gut', 'besser', 'besten'], ['viel', 'mehr', 'meisten'], ['hoch', 'höher', 'höchsten'], ['nah', 'näher', 'nächsten']],
  // the picture stairs: one adjective, three pictures from the lowest to the highest step (the same picture at three sizes, or
  // three things in a true order); level: the first level the stairs appear on
  stairs: [
    { adj: 'klein', kind: 'regular', pics: ['farm animals/mouse', 'farm animals/mouse', 'farm animals/mouse'], sizes: [1, 0.74, 0.5], level: 1 },
    { adj: 'schnell', kind: 'regular', pics: ['vehicles/bicycle', 'vehicles/car', 'vehicles/airplane'], sizes: [1, 1, 1], level: 1 },
    { adj: 'groß', kind: 'umlaut', pics: ['animals/dog', 'animals/dog', 'animals/dog'], sizes: [0.5, 0.74, 1], level: 2 },
    { adj: 'lang', kind: 'umlaut', pics: ['classroom/pencil', 'classroom/pencil', 'classroom/pencil'], sizes: [0.5, 0.74, 1], level: 2 },
    { adj: 'hoch', kind: 'irregular', pics: ['tree/oak', 'tree/oak', 'tree/oak'], sizes: [0.5, 0.74, 1], level: 3 },
  ],
  // als or wie: [sentence with ___, key]; each sentence is true
  alsWie: [
    ['Ein Elefant ist schwerer ___ eine Maus.', 'als'], ['Ein Auto fährt schneller ___ ein Fahrrad.', 'als'], ['Im Sommer ist es wärmer ___ im Winter.', 'als'],
    ['Eine Giraffe ist größer ___ ein Hund.', 'als'], ['Ein Jahr ist länger ___ ein Monat.', 'als'], ['Eine Schnecke ist langsamer ___ ein Hase.', 'als'],
    ['Ein Stein ist härter ___ ein Kissen.', 'als'], ['Ein Hund ist kleiner ___ ein Pferd.', 'als'],
    ['Tim und Tom sind Zwillinge. Tim ist so alt ___ Tom.', 'wie'], ['Ein Kilo Federn ist genauso schwer ___ ein Kilo Steine.', 'wie'],
    ['Eine Stunde ist so lang ___ sechzig Minuten.', 'wie'], ['Lena und Mia sind beide 130 Zentimeter groß. Lena ist so groß ___ Mia.', 'wie'],
    ['Zwei Euro sind so viel ___ zweihundert Cent.', 'wie'], ['Eine Woche ist so lang ___ sieben Tage.', 'wie'],
    ['Mein Ranzen ist so schwer ___ deiner.', 'wie'], ['Der Ball ist so rund ___ der Apfel.', 'wie'], ['Ben ist so groß ___ sein Papa.', 'wie'],
    ['Die Katze ist so leise ___ eine Maus.', 'wie'],
  ],
};

/* ---------------------------------------------------------------- G3-658 Nomen für Gefühle */
const GEF = {
  // [noun with article, the face, situation sentences]
  feelings: [
    ['die Freude', 'emotions/happy', ['Lea bekommt zum Geburtstag ein Fahrrad. Sie hüpft und lacht.', 'Tim hat ein Tor geschossen. Er jubelt laut.']],
    ['die Traurigkeit', 'emotions/sad', ['Ben hat seinen Ball verloren. Ben weint.', 'Mias beste Freundin zieht weg. Mia weint.']],
    ['die Wut', 'emotions/angry', ['Jemand hat Tims Sandburg kaputt gemacht. Tim stampft mit dem Fuß auf.', 'Ella darf nicht mitspielen. Sie ballt die Fäuste.']],
    ['die Angst', 'emotions/scared', ['Draußen donnert es laut. Nele versteckt sich unter der Decke.', 'Ein großer Hund bellt Paul an. Paul fürchtet sich.']],
    ['die Überraschung', 'emotions/surprised', ['Plötzlich steht Opa vor der Tür. Damit hat Lina nicht gerechnet.', 'Mitten im Sommer fällt Hagel. Sophie staunt.']],
    ['die Müdigkeit', 'emotions/tired', ['Nach der langen Wanderung gähnt Jonas.', 'Es ist spät am Abend. Hanna fallen die Augen zu.']],
  ],
  extra: ['der Mut', 'die Idee'],
  // level 2: sentences in small letters; the nouns (the first word is capital as a sentence start, not as a noun)
  lower: [
    ['mein bruder hat große angst vor dem gewitter.', ['Bruder', 'Angst', 'Gewitter']],
    ['meine schwester hatte eine tolle idee.', ['Schwester', 'Idee']],
    ['die freude über das geschenk war groß.', ['Freude', 'Geschenk']],
    ['mit viel mut klettert mein freund auf den baum.', ['Mut', 'Freund', 'Baum']],
    ['nach dem streit war die wut schnell vorbei.', ['Streit', 'Wut']],
    ['zum glück fand oma ihre brille wieder.', ['Glück', 'Oma', 'Brille']],
    ['vor müdigkeit fielen dem kind die augen zu.', ['Müdigkeit', 'Kind', 'Augen']],
    ['vor freude wedelte der hund mit dem schwanz.', ['Freude', 'Hund', 'Schwanz']],
    ['nach dem spiel war die enttäuschung groß.', ['Spiel', 'Enttäuschung']],
  ],
};

/* ---------------------------------------------------------------- G3-659 Umstellprobe */
const UMST = {
  // level 1: three Satzglieder [subject, verb, place]; two orders are statements
  three: [
    ['Die Katze', 'schläft', 'auf dem Sofa'], ['Opa', 'liest', 'im Garten'], ['Der Hund', 'bellt', 'im Hof'], ['Mia', 'turnt', 'in der Halle'],
    ['Die Sonne', 'scheint', 'am Himmel'], ['Die Kinder', 'spielen', 'auf dem Schulhof'], ['Ein Igel', 'schläft', 'unter dem Laub'],
    ['Der Bus', 'hält', 'an der Ecke'], ['Papa', 'kocht', 'in der Küche'], ['Die Vögel', 'singen', 'im Baum'],
  ],
  // levels 2 and 3: four Satzglieder [subject, verb, time, place] and the questions each one answers (Wann, Wo or Wohin:
  // an adverbial question; a fronted object «Was backt Oma?» → «Einen Kuchen backt Oma» is marked, children choose another order)
  four: [
    { s: ['Die Katze', 'schläft', 'am Mittag', 'auf dem Sofa'], q: { 2: 'Wann schläft die Katze auf dem Sofa?', 3: 'Wo schläft die Katze am Mittag?' } },
    { s: ['Oma', 'backt', 'am Sonntag', 'in der Küche'], q: { 2: 'Wann backt Oma in der Küche?', 3: 'Wo backt Oma am Sonntag?' } },
    { s: ['Der Hund', 'buddelt', 'am Morgen', 'im Garten'], q: { 2: 'Wann buddelt der Hund im Garten?', 3: 'Wo buddelt der Hund am Morgen?' } },
    { s: ['Tim', 'turnt', 'jeden Morgen', 'im Garten'], q: { 2: 'Wann turnt Tim im Garten?', 3: 'Wo turnt Tim jeden Morgen?' } },
    { s: ['Die Kinder', 'spielen', 'nach der Schule', 'im Park'], q: { 2: 'Wann spielen die Kinder im Park?', 3: 'Wo spielen die Kinder nach der Schule?' } },
    { s: ['Lea', 'liest', 'am Abend', 'im Bett'], q: { 2: 'Wann liest Lea im Bett?', 3: 'Wo liest Lea am Abend?' } },
    { s: ['Die Klasse', 'fährt', 'am Freitag', 'in den Zoo'], q: { 2: 'Wann fährt die Klasse in den Zoo?', 3: 'Wohin fährt die Klasse am Freitag?' } },
    { s: ['Ein Vogel', 'singt', 'im Frühling', 'auf dem Dach'], q: { 2: 'Wann singt ein Vogel auf dem Dach?', 3: 'Wo singt ein Vogel im Frühling?' } },
  ],
};

/* ---------------------------------------------------------------- G3-660 Prädikat */
// frames: the Satzglieder in order; p: the indexes of the Prädikat; g: the Grundform of a two-part Prädikat
const PRAED = {
  one: [
    { f: ['Lena', 'malt', 'einen Regenbogen'], p: [1], g: 'malen' }, { f: ['Am Morgen', 'bellt', 'der Hund'], p: [1], g: 'bellen' },
    { f: ['Der Bäcker', 'backt', 'frische Brötchen'], p: [1], g: 'backen' }, { f: ['Im Teich', 'schwimmen', 'zwei Enten'], p: [1], g: 'schwimmen' },
    { f: ['Unsere Lehrerin', 'liest', 'eine Geschichte'], p: [1], g: 'lesen' }, { f: ['Heute', 'regnet', 'es', 'den ganzen Tag'], p: [1], g: 'regnen' },
    { f: ['Mein Opa', 'repariert', 'das Fahrrad'], p: [1], g: 'reparieren' }, { f: ['In der Pause', 'essen', 'die Kinder', 'ihr Brot'], p: [1], g: 'essen' },
    { f: ['Die Katze', 'jagt', 'eine Fliege'], p: [1], g: 'jagen' }, { f: ['Nach dem Essen', 'spielt', 'Tim', 'mit seinem Bruder'], p: [1], g: 'spielen' },
    { f: ['Ben', 'schreibt', 'seiner Oma', 'einen Brief'], p: [1], g: 'schreiben' }, { f: ['Im Herbst', 'fallen', 'die Blätter'], p: [1], g: 'fallen' },
    { f: ['Das Baby', 'lacht', 'laut'], p: [1], g: 'lachen' }, { f: ['Am Abend', 'leuchten', 'die Sterne'], p: [1], g: 'leuchten' },
  ],
  two: [
    { f: ['Tim', 'räumt', 'sein Zimmer', 'auf'], p: [1, 3], g: 'aufräumen' }, { f: ['Am Abend', 'ruft', 'Oma', 'an'], p: [1, 3], g: 'anrufen' },
    { f: ['Mia', 'steht', 'um sieben Uhr', 'auf'], p: [1, 3], g: 'aufstehen' }, { f: ['Papa', 'kauft', 'im Supermarkt', 'ein'], p: [1, 3], g: 'einkaufen' },
    { f: ['Der Film', 'fängt', 'gleich', 'an'], p: [1, 3], g: 'anfangen' }, { f: ['Lukas', 'macht', 'das Fenster', 'zu'], p: [1, 3], g: 'zumachen' },
    { f: ['Wir', 'nehmen', 'einen Schirm', 'mit'], p: [1, 3], g: 'mitnehmen' }, { f: ['Mama', 'holt', 'mich', 'von der Schule', 'ab'], p: [1, 4], g: 'abholen' },
  ],
  // level 3: questions; the place of the (first part of the) Prädikat
  questions: [
    { f: ['Spielst', 'du', 'mit mir', '?'], p: [0] }, { f: ['Kommt', 'Oma', 'heute', '?'], p: [0] }, { f: ['Hast', 'du', 'einen Bleistift', '?'], p: [0] },
    { f: ['Darf', 'ich', 'mitspielen', '?'], p: [0, 2] }, { f: ['Schläft', 'das Baby', 'schon', '?'], p: [0] },
    { f: ['Wann', 'kommt', 'der Bus', '?'], p: [1] }, { f: ['Wo', 'wohnt', 'deine Freundin', '?'], p: [1] }, { f: ['Was', 'malst', 'du', '?'], p: [1] },
    { f: ['Wie', 'heißt', 'dein Hund', '?'], p: [1] }, { f: ['Warum', 'weint', 'das Kind', '?'], p: [1] },
  ],
};

/* ---------------------------------------------------------------- G3-661 Subjekt */
// frames, the index of the subject, the index of the Prädikat
const SUBJ = {
  first: [
    { f: ['Der Hund', 'bellt', 'laut'], s: 0, p: 1 }, { f: ['Die Kinder', 'spielen', 'im Sand'], s: 0, p: 1 }, { f: ['Mama', 'liest', 'die Zeitung'], s: 0, p: 1 },
    { f: ['Ein Vogel', 'singt', 'im Baum'], s: 0, p: 1 }, { f: ['Der Bus', 'hält', 'an der Schule'], s: 0, p: 1 }, { f: ['Opa', 'gießt', 'die Blumen'], s: 0, p: 1 },
    { f: ['Meine Schwester', 'malt', 'ein Bild'], s: 0, p: 1 }, { f: ['Die Sonne', 'scheint', 'hell'], s: 0, p: 1 }, { f: ['Zwei Katzen', 'schlafen', 'auf dem Dach'], s: 0, p: 1 },
    { f: ['Der Wind', 'weht', 'stark'], s: 0, p: 1 },
  ],
  elsewhere: [
    { f: ['Am Morgen', 'kräht', 'der Hahn'], s: 2, p: 1 }, { f: ['Den Ball', 'wirft', 'Tim'], s: 2, p: 1 }, { f: ['Im Teich', 'schwimmen', 'die Enten'], s: 2, p: 1 },
    { f: ['Heute', 'backt', 'Oma', 'einen Kuchen'], s: 2, p: 1 }, { f: ['Nach der Schule', 'spielt', 'Lena', 'Fußball'], s: 2, p: 1 },
    { f: ['Im Winter', 'schläft', 'der Igel'], s: 2, p: 1 }, { f: ['Auf dem Dach', 'sitzt', 'eine Taube'], s: 2, p: 1 },
    { f: ['Den Kuchen', 'isst', 'mein Bruder'], s: 2, p: 1 }, { f: ['Am Abend', 'leuchtet', 'der Mond'], s: 2, p: 1 },
  ],
  // the question «Wer oder was …?» asks with the singular verb: the plural verbs of the sentences in the singular
  ask: { spielen: 'spielt', schlafen: 'schläft', schwimmen: 'schwimmt' },
  // level 3: the verb in the Präsens to fit the subject: [sentence with ___, Grundform, key]
  agree: [
    ['Die Kinder ___ im Garten.', 'spielen', 'spielen'], ['Der Hund ___ laut.', 'bellen', 'bellt'], ['Lena und Ben ___ ein Lied.', 'singen', 'singen'],
    ['Die Vögel ___ in den Süden.', 'fliegen', 'fliegen'], ['Oma ___ eine Suppe.', 'kochen', 'kocht'], ['Zwei Enten ___ auf dem See.', 'schwimmen', 'schwimmen'],
    ['Das Baby ___ laut.', 'lachen', 'lacht'], ['Die Schüler ___ ein Gedicht.', 'lernen', 'lernen'], ['Tim ___ eine Höhle aus Decken.', 'bauen', 'baut'],
    ['Meine Freundinnen ___ Musik.', 'hören', 'hören'], ['Die Frösche ___ in den Teich.', 'springen', 'springen'], ['Mein Bruder ___ in der Halle.', 'turnen', 'turnt'],
  ],
};

/* ---------------------------------------------------------------- G3-662 Komma bei Aufzählungen */
const KOMMA = {
  containers: [
    { id: 'korb', pic: 'At the Supermarket/basket', name: 'Einkaufskorb', start: 'Im Einkaufskorb liegen',
      items: [['fruits/apple', 'ein Apfel'], ['fruits/pear', 'eine Birne'], ['fruits/banana', 'eine Banane'], ['fruits/lemon', 'eine Zitrone'], ['fruits/orange', 'eine Orange'], ['fruits/strawberry', 'eine Erdbeere'], ['fruits/plum', 'eine Pflaume']] },
    { id: 'rucksack', pic: 'classroom/backpack', name: 'Rucksack', start: 'Im Rucksack sind',
      items: [['classroom/book', 'ein Buch'], ['classroom/pencil', 'ein Bleistift'], ['classroom/ruler', 'ein Lineal'], ['classroom/scissors', 'eine Schere'], ['classroom/eraser', 'ein Radiergummi'], ['classroom/notebook', 'ein Heft']] },
    { id: 'werkzeug', pic: 'around the house/toolbox', name: 'Werkzeugkasten', start: 'Im Werkzeugkasten liegen',
      items: [['tools/hammer', 'ein Hammer'], ['tools/handsaw', 'eine Säge'], ['tools/pliers', 'eine Zange'], ['tools/screwdriver', 'ein Schraubenzieher'], ['tools/nail', 'ein Nagel']] },
  ],
  // [before the list, the list items, after the list]; nouns (level 1: three items, level 2: four or five) and actions (level 3)
  nouns3: [
    ['Im Zoo sehen wir', ['Affen', 'Löwen', 'Zebras'], '.'], ['Zum Frühstück gibt es', ['Brot', 'Käse', 'Obst'], '.'],
    ['Lena hat', ['einen Hund', 'eine Katze', 'zwei Hasen'], '.'], ['Im Garten wachsen', ['Erbsen', 'Möhren', 'Kartoffeln'], '.'],
    ['Meine Lieblingsfarben sind', ['Rot', 'Blau', 'Grün'], '.'], ['Ben spielt', ['Fußball', 'Tennis', 'Schach'], '.'],
    ['Die Ampel zeigt', ['Rot', 'Gelb', 'Grün'], '.'], ['Auf dem Tisch stehen', ['Teller', 'Tassen', 'Gläser'], '.'],
  ],
  nouns45: [
    ['Im Herbst sammeln wir', ['Kastanien', 'Eicheln', 'Blätter', 'Bucheckern'], '.'], ['In der Federmappe sind', ['ein Füller', 'ein Lineal', 'ein Radiergummi', 'ein Spitzer'], '.'],
    ['Auf dem Bauernhof leben', ['Kühe', 'Schweine', 'Hühner', 'Ziegen', 'Pferde'], '.'], ['Für den Obstsalat brauchen wir', ['Bananen', 'Äpfel', 'Trauben', 'Kiwis'], '.'],
    ['Zum Geburtstag kommen', ['Oma', 'Opa', 'Tante Eva', 'mein Cousin'], '.'], ['Im Meer schwimmen', ['Fische', 'Quallen', 'Robben', 'Delfine'], '.'],
    ['In meinem Zimmer stehen', ['ein Bett', 'ein Schrank', 'ein Regal', 'ein Tisch', 'ein Stuhl'], '.'],
  ],
  actions: [
    ['Ich', ['wasche', 'föhne', 'kämme meine Haare'], '.'], ['Tim', ['rennt', 'springt', 'lacht auf dem Spielplatz'], '.'],
    ['Am Morgen', ['stehe ich auf', 'ziehe mich an', 'frühstücke'], '.'], ['Oma', ['rührt den Teig', 'füllt ihn in die Form', 'backt den Kuchen'], '.'],
    ['Der Hund', ['bellt', 'wedelt mit dem Schwanz', 'springt an mir hoch'], '.'], ['Die Kinder', ['singen', 'klatschen', 'tanzen im Kreis'], '.'],
  ],
};

/* ---------------------------------------------------------------- G3-663 / G3-664 wörtliche Rede */
// the speakers: a name and the look of the drawn child (sv-b-art LOOKS index)
const REDE = {
  kids: [['Mia', 0], ['Tom', 1], ['Lena', 2], ['Noah', 3], ['Ben', 4], ['Amira', 5]],
  // [Begleitsatz verb, the spoken words with their end mark]
  speech: [
    ['fragt', 'Wo ist mein Ball?'], ['fragt', 'Spielst du mit mir?'], ['fragt', 'Hast du meinen Stift gesehen?'], ['fragt', 'Wann fängt die Pause an?'], ['fragt', 'Darf ich mitspielen?'],
    ['ruft', 'Pass auf!'], ['ruft', 'Komm schnell her!'], ['ruft', 'Wir haben gewonnen!'], ['ruft', 'Vorsicht, der Ball!'],
    ['sagt', 'Ich habe Hunger.'], ['sagt', 'Heute ist mein Geburtstag.'], ['sagt', 'Ich gehe jetzt nach Hause.'], ['sagt', 'Das Bild ist schön.'],
    ['flüstert', 'Das Baby schläft.'], ['flüstert', 'Ich habe ein Geheimnis.'],
  ],
  // G3-664: the sagen word field; each gap has ONE right word, cued by what is said and how (a question: fragen; the answer
  // to a question: antworten; böse: schimpfen; «Pst» or into the ear: flüstern; across the yard or jumping up: rufen). No
  // «laut» or «leise» (ruft laut, flüstert leise are pleonasms). [the sentence with ___, key (3rd person)]
  field: [
    ['Mama ___: „Pst, das Baby schläft.“', 'flüstert'], ['Lisa ___ über den Schulhof: „Wartet auf mich!“', 'ruft'],
    ['Der Hausmeister ___ böse: „Hier wird kein Fußball gespielt!“', 'schimpft'], ['Tim ___: „Wo ist meine Mütze?“', 'fragt'],
    ['Papa fragt: „Hast du Hunger?“ Mia ___: „Ja, sehr!“', 'antwortet'], ['Opa ___ mir ins Ohr: „Ich habe eine Überraschung für dich.“', 'flüstert'],
    ['Ben springt hoch und ___: „Hurra, Ferien!“', 'ruft'], ['Die Nachbarin ___ böse: „Hier liegt schon wieder Müll!“', 'schimpft'],
    ['Lea ___: „Kommst du mit zum Spielplatz?“', 'fragt'], ['Die Lehrerin fragt: „Wie viel ist drei mal vier?“ Jonas ___: „Zwölf.“', 'antwortet'],
  ],
  // G3-664: sentences in pattern A (Begleitsatz vorn) and B (hinten): [name, verb, spoken words with end mark]
  ab: [
    ['Mia', 'ruft', 'Komm schnell!'], ['Tom', 'fragt', 'Wo ist die Schere?'], ['Lena', 'sagt', 'Ich male einen Drachen.'], ['Noah', 'flüstert', 'Da sitzt ein Reh.'],
    ['Ben', 'ruft', 'Das war ein Tor!'], ['Amira', 'fragt', 'Wer hat meinen Ball?'], ['Mia', 'sagt', 'Mein Hase heißt Flocke.'], ['Tom', 'antwortet', 'Ja, gern.'],
    ['Lena', 'fragt', 'Darf ich auch mal?'], ['Noah', 'sagt', 'Morgen ist Sportfest.'],
  ],
};

/* ---------------------------------------------------------------- G3-665 Wörterbuch */
// sample pages: [Stichwort, info] in the order of the dictionary (ä = a, ö = o, ü = u)
const WB = {
  pages: [
    { id: 'ha', tab: 'H', page: 98, entries: [['Hafen', 'der, die Häfen'], ['Hagel', 'der'], ['Hahn', 'der, die Hähne'], ['Haken', 'der, die Haken'], ['Hals', 'der, die Hälse'],
      ['halten', 'du hältst'], ['Hammer', 'der, die Hämmer'], ['Hamster', 'der, die Hamster'], ['Hand', 'die, die Hände'], ['hängen', 'du hängst'], ['hart', 'härter'],
      ['Hase', 'der, die Hasen'], ['Haus', 'das, die Häuser'], ['Haut', 'die, die Häute']] },
    { id: 'ba', tab: 'B', page: 24, entries: [['Bach', 'der, die Bäche'], ['Bad', 'das, die Bäder'], ['Bagger', 'der, die Bagger'], ['Bahn', 'die, die Bahnen'], ['bald', ''],
      ['Ball', 'der, die Bälle'], ['Banane', 'die, die Bananen'], ['Bär', 'der, die Bären'], ['Bart', 'der, die Bärte'], ['Bauch', 'der, die Bäuche'], ['bauen', 'du baust'],
      ['Baum', 'der, die Bäume']] },
    { id: 'ma', tab: 'M', page: 132, entries: [['Mädchen', 'das, die Mädchen'], ['mähen', 'du mähst'], ['Mai', 'der'], ['Mais', 'der'], ['malen', 'du malst'], ['Mama', 'die, die Mamas'],
      ['Mann', 'der, die Männer'], ['Mantel', 'der, die Mäntel'], ['Märchen', 'das, die Märchen'], ['Markt', 'der, die Märkte'], ['Marmelade', 'die, die Marmeladen'],
      ['Maske', 'die, die Masken'], ['Maus', 'die, die Mäuse']] },
  ],
  // words to put in order: by the first letter (level 1), the second (2), the third (3)
  first: ['Apfel', 'Birne', 'Dose', 'Ente', 'Fisch', 'Gabel', 'Igel', 'Junge', 'Katze', 'Löwe', 'Nase', 'Ofen', 'Puppe', 'Rose', 'Sonne', 'Tisch', 'Uhr', 'Vogel', 'Wolke', 'Zebra'],
  second: [['Ball', 'Bein', 'Bild', 'Boot', 'Brot', 'Bus'], ['Kamm', 'Keks', 'Kind', 'Korb', 'Kuh', 'Kran'], ['Tasse', 'Teller', 'Tiger', 'Tomate', 'Turm', 'Traum'],
    ['Rad', 'Regen', 'Ring', 'Rose', 'Rucksack', 'Rhabarber'], ['Saft', 'Seil', 'Sieb', 'Sofa', 'Suppe', 'Sporthalle']],
  third: [['Ball', 'Bank', 'Bach', 'Bart', 'Baum', 'Bad', 'Bagger'], ['Hose', 'Hof', 'Holz', 'Horn', 'Honig', 'Hotel'], ['Salz', 'Sand', 'Sack', 'Saft', 'Sahne'],
    ['Kind', 'Kirsche', 'Kiste', 'Kiwi', 'Kies']],
  // words for «gehört das Wort auf diese Seite?» that stand far outside each sample page
  // words that are NOT printed on the sample page but would stand on it (between its two Leitwörter)
  between: { ha: ['Hai', 'Halle', 'Handschuh', 'Handy', 'Harke', 'Haufen'], ba: ['Badewanne', 'Ballon', 'Band', 'Bank', 'basteln', 'Bauer'], ma: ['Magnet', 'Maler', 'Mappe', 'Marienkäfer', 'Mauer', 'Mast'] },
  outside: { ha: ['Hecke', 'Gabel', 'Igel', 'Hund', 'Herz', 'Garten'], ba: ['Biene', 'Apfel', 'Blume', 'Dach', 'Besen', 'Ast'], ma: ['Milch', 'Loch', 'Mond', 'Nest', 'Messer', 'Lampe'] },
};

/* ---------------------------------------------------------------- G3-666 Grundform */
// texts; {form|Grundform|kind}: N plural noun, V verb in the Präsens, P verb in the Präteritum, A adjective
const GRUND = {
  texts: [
    { level: 1, id: 'herbst', text: 'Im Herbst fallen die {Blätter|Blatt|N} von den {Bäumen|Baum|N}. Tim und Mia sammeln {Kastanien|Kastanie|N} und {Eicheln|Eichel|N}. Ihre {Hände|Hand|N} werden ganz kalt. In den {Gärten|Garten|N} sind die {Äpfel|Apfel|N} reif. Auf den {Wiesen|Wiese|N} grasen {Kühe|Kuh|N}. Viele {Vögel|Vogel|N} fliegen nach Süden.' },
    { level: 1, id: 'strasse', text: 'In unserer Straße stehen alte Häuser mit roten {Dächern|Dach|N}. Vor den {Türen|Tür|N} stehen {Fahrräder|Fahrrad|N}. Im Hof spielen die Kinder mit zwei {Bällen|Ball|N}. Auf den {Bänken|Bank|N} sitzen {Mütter|Mutter|N} und {Väter|Vater|N}. Ein Hund trägt einen Stock zwischen den {Zähnen|Zahn|N}.' },
    { level: 1, id: 'hof', text: 'Auf dem Bauernhof gibt es viele Tiere. In den {Ställen|Stall|N} stehen {Kälber|Kalb|N} und {Lämmer|Lamm|N}. Die {Hühner|Huhn|N} picken {Körner|Korn|N}. Zwei {Gänse|Gans|N} schnattern laut. Der Bauer fährt mit dem Traktor über die {Felder|Feld|N}. In den {Bäumen|Baum|N} sitzen {Spatzen|Spatz|N}.' },
    { level: 2, id: 'schulweg', text: 'Lena {fährt|fahren|V} mit dem Fahrrad zur Schule. Sie {trägt|tragen|V} einen Helm. An der roten Ampel {hält|halten|V} sie. Vor der Schule stehen schon viele {Räder|Rad|N}. Lena {läuft|laufen|V} schnell zu ihren {Freundinnen|Freundin|N}. Ihre Lehrerin {wartet|warten|V} schon an der Tür. Im Klassenzimmer {hängt|hängen|V} ein Bild mit bunten {Fischen|Fisch|N}.' },
    { level: 2, id: 'kochen', text: 'Paul {isst|essen|V} gern Nudeln mit Soße. Heute {kocht|kochen|V} er mit Papa. Papa {schneidet|schneiden|V} die {Zwiebeln|Zwiebel|N}. Paul {gibt|geben|V} Salz in das Wasser. Nach dem Essen {spült|spülen|V} er die {Gläser|Glas|N} und die {Töpfe|Topf|N}. Papa {lobt|loben|V} ihn.' },
    { level: 2, id: 'pause', text: 'In der Pause {rennt|rennen|V} Lea zu den {Schaukeln|Schaukel|N}. Ben {wirft|werfen|V} den Ball über zwei {Bänke|Bank|N}. Mia {erzählt|erzählen|V} ihren {Freundinnen|Freundin|N} einen Witz. Paul ist hingefallen. Ella {hilft|helfen|V} ihm beim Aufstehen. Dann {klingelt|klingeln|V} es. Jedes Kind {nimmt|nehmen|V} seine {Hefte|Heft|N} aus dem Ranzen.' },
    { level: 3, id: 'wald', text: 'Gestern {ging|gehen|P} Ben mit Opa in den Wald. Es war viel {kühler|kühl|A} als am Tag davor. Die {Bäume|Baum|N} hatten kaum noch {Blätter|Blatt|N}. Ben {fand|finden|P} einen Igel unter einem Busch. Opa {sah|sehen|P} ein Reh. Auf dem Rückweg {fiel|fallen|P} Ben in eine Pfütze. Seine {Füße|Fuß|N} waren nass. Zu Hause {trank|trinken|P} er einen Kakao. Der Kakao war {süßer|süß|A} als sonst.' },
    { level: 3, id: 'see', text: 'Am Sonntag {fuhr|fahren|P} Mia mit Mama an den See. Das Wasser war {wärmer|warm|A} als im letzten Jahr. Mia {schwamm|schwimmen|P} bis zum Steg. Dann {lag|liegen|P} sie in der Sonne. Mama {las|lesen|P} ein Buch. Am Kiosk {gab|geben|P} es Eis in vielen {Sorten|Sorte|N}. Mia {nahm|nehmen|P} das {leckerste|lecker|A} Eis. Es war das {beste|gut|A} Eis des Sommers.' },
  ],
};

/* ---------------------------------------------------------------- G3-667 Fremdwörter */
// [word, article, the special spot (as written), its place in the word, the sound you hear, the language, picture or null]
const FREMD = {
  words: [
    ['Pizza', 'die', 'zz', 2, 'ts', 'Italienisch', 'At the Supermarket/pizza'],
    ['Computer', 'der', 'C', 0, 'k', 'Englisch', 'classroom/computer'],
    ['Jeans', 'die', 'J', 0, 'dsch und i', 'Englisch', 'clothing/jeans'],
    ['Baby', 'das', 'y', 3, 'e und i', 'Englisch', 'toys/baby'],
    ['Garage', 'die', 'g', 4, 'sch', 'Französisch', 'around the house/garage'],
    ['Toilette', 'die', 'oi', 1, 'oa', 'Französisch', 'around the house/toilet'],
    ['Klavier', 'das', 'v', 3, 'w', 'Französisch', 'music/piano'],
    ['Pullover', 'der', 'v', 5, 'w', 'Englisch', 'winter/sweater'],
    ['Popcorn', 'das', 'c', 3, 'k', 'Englisch', 'At the Supermarket/popcorn'],
    ['Orange', 'die', 'g', 4, 'sch', 'Französisch', 'fruits/orange'],
    ['Clown', 'der', 'C', 0, 'k und au', 'Englisch', null],
    ['Restaurant', 'das', 'au', 4, 'o', 'Französisch', null],
    ['Vulkan', 'der', 'V', 0, 'w', 'Lateinisch', null],
    ['Maschine', 'die', 'i', 5, 'ein langes i', 'Französisch', null],
    ['Theater', 'das', 'Th', 0, 't', 'Griechisch', null],
    ['Vase', 'die', 'V', 0, 'w', 'Französisch', null],
  ],
  // level 3: one sentence per word, with ___ for the whole word
  sentences: {
    Pizza: 'Am Freitag backen wir eine ___ mit Tomaten und Käse.', Orange: 'Zum Frühstück esse ich eine saftige ___.',
    Computer: 'Am ___ schreibt Mama eine E-Mail.', Jeans: 'Meine blaue ___ hat ein Loch am Knie.', Baby: 'Das ___ schläft im Kinderwagen.',
    Garage: 'Papa parkt das Auto in der ___.', Toilette: 'Darf ich bitte auf die ___ gehen?', Klavier: 'Lea übt jeden Tag Tonleitern auf dem ___.',
    Pullover: 'Im Winter trage ich einen warmen ___.', Popcorn: 'Im Kino essen wir süßes ___.', Restaurant: 'Am Sonntag essen wir mit Oma im ___.',
    Clown: 'Im Zirkus macht der ___ lustige Späße.', Vulkan: 'Aus dem ___ fließt heiße Lava.', Maschine: 'Die ___ in der Fabrik macht viel Lärm.',
    Theater: 'Mit der Klasse gehen wir ins ___ und sehen ein Stück.', Vase: 'Mama stellt die Blumen in eine ___.',
  },
};

/* ---------------------------------------------------------------- G3-668 Fehlerdetektiv */
// the checklist (strategy number = place in the list) and texts: lines of the clean text; errors: [line, the right word
// (as it stands in that line, the first time), the wrong spelling, the strategy number]
const FEHLER = {
  steps: [['satzanfang', 'Satzanfänge groß?'], ['nomen', 'Nomen groß?'], ['zeichen', 'Satzzeichen gesetzt?'], ['mitsprechen', 'In Silben mitsprechen: Was-ser, Kat-ze'],
    ['verlaengern', 'Verlängern oder ableiten'], ['woerterbuch', 'Im Wörterbuch nachschlagen']],
  // a mistake: [line, the right word (as it stands in that line, the first time; a word with its full stop for a missing
  // full stop), the wrong spelling, the strategy number, (step 5) the longer or related form that shows the spelling]
  texts: [
    { id: 'ausflug', title: 'Unser Ausflug', lines: ['Am Montag sind wir mit der Klasse in den Wald', 'gegangen. Wir haben einen Fuchs gesehen. Er hatte', 'einen langen Schwanz. Dann sind wir zu einem Bach', 'gelaufen. Im Wasser schwammen kleine Fische. Mein', 'Freund hat einen Stein ins Wasser geworfen. Zum', 'Schluss haben wir unser Brot gegessen. Der Tag war', 'wunderschön. Wir hatten viel Spaß.'],
      errors: [[0, 'Klasse', 'Klase', 4], [0, 'Wald', 'Walt', 5, 'die Wälder'], [1, 'Wir', 'wir', 1], [1, 'Fuchs', 'fuchs', 2], [1, 'Er', 'er', 1], [2, 'Schwanz', 'schwanz', 2], [2, 'Bach', 'bach', 2],
        [3, 'Wasser', 'Waser', 4], [3, 'schwammen', 'schwamen', 4], [3, 'Fische', 'fische', 2], [4, 'Freund', 'Freunt', 5, 'die Freunde'], [4, 'Zum', 'zum', 1], [5, 'Brot', 'Brod', 5, 'die Brote'],
        [5, 'gegessen', 'gegesen', 4], [5, 'Tag', 'Tak', 5, 'die Tage'], [1, 'gesehen.', 'gesehen', 3], [3, 'gelaufen.', 'gelaufen', 3], [6, 'viel', 'fiel', 6]] },
    { id: 'haustier', title: 'Mein Haustier', lines: ['Ich habe einen Hund. Er heißt Bello und ist schon', 'sieben Jahre alt. Jeden Morgen gehe ich mit ihm in', 'den Park. Dort spielen wir mit einem Ball. Bello', 'rennt ganz schnell. Manchmal bellt er laut. Am', 'Abend schläft er in seinem Korb. Ich mag meinen', 'Hund sehr. Mein Vater mag ihn auch.'],
      errors: [[0, 'Ich', 'ich', 1], [0, 'Hund', 'Hunt', 5, 'die Hunde'], [0, 'Er', 'er', 1], [1, 'Jahre', 'jahre', 2], [1, 'Jeden', 'jeden', 1], [2, 'Park', 'park', 2], [2, 'Dort', 'dort', 1],
        [2, 'Ball', 'Bal', 5, 'die Bälle'], [3, 'rennt', 'rent', 5, 'rennen'], [3, 'Manchmal', 'manchmal', 1], [3, 'bellt', 'belt', 5, 'bellen'], [3, 'Am', 'am', 1], [4, 'Abend', 'Abent', 5, 'die Abende'], [4, 'schläft', 'schleft', 5, 'schlafen'],
        [4, 'Korb', 'Korp', 5, 'die Körbe'], [5, 'Hund', 'hund', 2], [1, 'alt.', 'alt', 3], [3, 'laut.', 'laut', 3], [5, 'Vater', 'Fater', 6]] },
    { id: 'schwimmbad', title: 'Im Schwimmbad', lines: ['Am Samstag waren wir im Schwimmbad. Mein Vater', 'ist vom Turm gesprungen. Ich bin lieber im Wasser', 'geblieben. Das Wasser war schön warm. Später', 'haben wir Pommes gegessen. Dann hat Mama ein', 'Buch gelesen. Am Abend waren wir sehr müde.'],
      errors: [[0, 'Samstag', 'Samstak', 5, 'die Samstage'], [0, 'Schwimmbad', 'Schwimmbat', 5, 'die Bäder'], [0, 'Vater', 'Fater', 6], [1, 'Turm', 'turm', 2], [1, 'Ich', 'ich', 1], [1, 'Wasser', 'Waser', 4],
        [2, 'Das', 'das', 1], [2, 'Später', 'später', 1], [3, 'Pommes', 'pommes', 2], [3, 'gegessen', 'gegesen', 4], [3, 'Mama', 'mama', 2], [4, 'Buch', 'buch', 2],
        [4, 'Am', 'am', 1], [4, 'Abend', 'Abent', 5, 'die Abende'], [1, 'gesprungen.', 'gesprungen', 3], [2, 'warm.', 'warm', 3], [4, 'gelesen.', 'gelesen', 3]] },
    { id: 'schneemann', title: 'Der Schneemann', lines: ['Im Winter hat es viel geschneit. Wir haben im', 'Garten einen Schneemann gebaut. Er bekam eine', 'Mütze und einen Schal. Seine Nase war eine Möhre.', 'Am nächsten Tag schien die Sonne. Da wurde der', 'Schneemann immer kleiner. Zum Schluss lag nur', 'noch die Mütze im Gras.'],
      errors: [[0, 'Winter', 'winter', 2], [0, 'Wir', 'wir', 1], [1, 'Garten', 'garten', 2], [1, 'Schneemann', 'Schneeman', 5, 'Schnee + Mann → die Männer'], [2, 'Mütze', 'mütze', 2], [2, 'Seine', 'seine', 1],
        [2, 'Nase', 'nase', 2], [3, 'Tag', 'Tak', 5, 'die Tage'], [3, 'Sonne', 'Sone', 4], [3, 'Da', 'da', 1], [4, 'Zum', 'zum', 1], [4, 'lag', 'lak', 5, 'liegen'], [5, 'Gras', 'Graß', 5, 'die Gräser'],
        [0, 'viel', 'fiel', 6], [1, 'gebaut.', 'gebaut', 3], [2, 'Schal.', 'Schal', 3], [2, 'Möhre.', 'Möhre', 3]] },
    { id: 'drachen', title: 'Mein Drachen', lines: ['Im Herbst war es sehr windig. Mein Vater und ich', 'sind auf eine Wiese gegangen. Dort haben wir', 'meinen Drachen steigen lassen. Er flog hoch über', 'die Bäume. Plötzlich riss die Schnur. Der Drachen', 'landete in einem Baum. Zum Glück war er nicht', 'kaputt. Papa hat ihn wieder heruntergeholt.'],
      errors: [[0, 'Herbst', 'herbst', 2], [0, 'Vater', 'Fater', 6], [1, 'Wiese', 'wiese', 2], [1, 'Dort', 'dort', 1], [2, 'Drachen', 'drachen', 2], [2, 'Er', 'er', 1], [2, 'flog', 'flok', 5, 'wir flogen'],
        [3, 'Bäume', 'Beume', 5, 'der Baum'], [3, 'Plötzlich', 'plötzlich', 1], [3, 'Schnur', 'schnur', 2], [4, 'Zum', 'zum', 1], [4, 'Glück', 'glück', 2],
        [0, 'windig.', 'windig', 3], [1, 'gegangen.', 'gegangen', 3], [4, 'Baum.', 'Baum', 3], [5, 'kaputt.', 'kaputt', 3]] },
    { id: 'geburtstag', title: 'Mein Geburtstag', lines: ['Gestern hatte ich Geburtstag. Am Morgen gab es', 'einen großen Kuchen mit Kerzen. Meine Oma hat', 'mir ein Buch geschenkt. Am Nachmittag kamen vier', 'Kinder zu uns. Wir haben im Garten Topfschlagen', 'gespielt. Zum Schluss gab es Pizza. Das war ein', 'schöner Tag.'],
      errors: [[0, 'Geburtstag', 'geburtstag', 2], [0, 'gab', 'gap', 5, 'geben'], [1, 'Kuchen', 'kuchen', 2], [1, 'Meine', 'meine', 1], [2, 'Nachmittag', 'nachmittag', 2], [2, 'vier', 'fier', 6],
        [3, 'Kinder', 'kinder', 2], [3, 'Wir', 'wir', 1], [3, 'Garten', 'garten', 2], [4, 'Zum', 'zum', 1], [4, 'Pizza', 'Piza', 4], [5, 'Tag', 'Tak', 5, 'die Tage'],
        [1, 'Kerzen.', 'Kerzen', 3], [2, 'geschenkt.', 'geschenkt', 3], [4, 'gespielt.', 'gespielt', 3]] },
  ],
};

/* ---------------------------------------------------------------- G3-669 ver- und vor- */
const VERVOR = {
  // [prefix, verb, the word]
  build: [
    ['ver', 'packen', 'verpacken'], ['ver', 'kaufen', 'verkaufen'], ['ver', 'schenken', 'verschenken'], ['ver', 'stecken', 'verstecken'], ['ver', 'laufen', 'verlaufen'],
    ['ver', 'stehen', 'verstehen'], ['ver', 'suchen', 'versuchen'], ['ver', 'teilen', 'verteilen'], ['ver', 'raten', 'verraten'],
    ['vor', 'lesen', 'vorlesen'], ['vor', 'zeigen', 'vorzeigen'], ['vor', 'singen', 'vorsingen'], ['vor', 'machen', 'vormachen'], ['vor', 'stellen', 'vorstellen'],
    ['vor', 'turnen', 'vorturnen'], ['vor', 'sagen', 'vorsagen'], ['vor', 'spielen', 'vorspielen'],
  ],
  // [sentence with ___ (the prefix only), key, the whole word]
  sentences: [
    ['Opa will uns eine Geschichte ___lesen.', 'vor', 'vorlesen'], ['Hast du dein Pausenbrot ___gessen?', 'ver', 'vergessen'], ['Mama hat das Geschenk in buntes Papier ___packt.', 'ver', 'verpacken'],
    ['Lea darf in der Musikstunde ein Lied ___singen.', 'vor', 'vorsingen'], ['Im Wald haben wir uns ___laufen.', 'ver', 'verlaufen'], ['Der Bäcker ___kauft frische Brötchen.', 'ver', 'verkaufen'],
    ['Der Trainer macht die Übung ___.', 'vor', 'vormachen'], ['Ich ___stehe die Aufgabe nicht.', 'ver', 'verstehen'], ['Tim ___spricht, pünktlich zu sein.', 'ver', 'versprechen'],
    ['Kannst du mir das Gedicht ___sagen?', 'vor', 'vorsagen'], ['Wir ___teilen die Kekse an alle Kinder.', 'ver', 'verteilen'], ['Lukas möchte uns sein neues Spiel ___stellen.', 'vor', 'vorstellen'],
    ['Am Eingang zeigen wir die Eintrittskarten ___.', 'vor', 'vorzeigen'], ['Ben ___rät das Geheimnis nicht.', 'ver', 'verraten'],
  ],
  // f or v: [shown with _ for the first letter, key]; the Merkwörter
  fv: [
    ['_ahren', 'f'], ['der _ogel', 'V'], ['das _enster', 'F'], ['_ier Äpfel', 'v'], ['_allen', 'f'], ['_erlieren', 'v'], ['der _ater', 'V'], ['_ertig sein', 'f'],
    ['_iel Spaß', 'v'], ['die _eder', 'F'], ['der _isch', 'F'], ['_iel Glück', 'v'], ['der _uß', 'F'], ['das _ell', 'F'], ['ein _olles Glas', 'v'], ['_ünf Kinder', 'f'],
    ['_ergessen', 'v'], ['die _orsicht', 'V'],
  ],
  merk: ['Vogel', 'Vater', 'viel', 'vier'],
};

module.exports = { NACH, PRAET, UNREG, PERF, STEIG, GEF, UMST, PRAED, SUBJ, KOMMA, REDE, WB, GRUND, FREMD, FEHLER, VERVOR };
