/**
 * lit-de-c2-2.js — the words, texts and facts of the Klasse-2 pages of Batch DE-LIT-C2 (German Deutsch, 2026-12-17;
 * types/_shared/lit-de-c2-2.js). Wrong options were chosen so that none of them fits; facts are school facts.
 */
'use strict';

/* G2-975 Kinder-Webseite: pages of a children's encyclopaedia, questions on them */
const WEB = [
  { title: 'Der Igel', pic: 'forest creatures/hedgehog', caption: 'Ein Igel im Laub',
    paras: [['Der Igel ist ein ', { link: 'Säugetier' }, '. Er hat viele Stacheln.'], ['Im Winter schläft er. Er frisst ', { link: 'Käfer' }, ' und Würmer.']],
    qs: [{ q: 'Was frisst der Igel?', r: 'Käfer und Würmer', w: ['Nüsse und Gras', 'Fische und Brot'] }, { q: 'Was macht der Igel im Winter?', r: 'Er schläft.', w: ['Er schwimmt.', 'Er fliegt weg.'] }] },
  { title: 'Die Eule', pic: 'birds/owl', caption: 'Eine Eule auf einem Ast',
    paras: [['Die Eule ist ein ', { link: 'Vogel' }, '. Sie jagt in der Nacht.'], ['Sie frisst ', { link: 'Mäuse' }, '. Am Tag schläft sie.']],
    qs: [{ q: 'Wann jagt die Eule?', r: 'in der Nacht', w: ['am Mittag', 'am Morgen'] }, { q: 'Was frisst die Eule?', r: 'Mäuse', w: ['Blätter', 'Äpfel'] }] },
  { title: 'Der Frosch', pic: 'camping/frog', caption: 'Ein Frosch am Teich',
    paras: [['Der Frosch lebt am ', { link: 'Teich' }, '. Er kann weit springen.'], ['Er fängt Fliegen mit seiner langen ', { link: 'Zunge' }, '.']],
    qs: [{ q: 'Wo lebt der Frosch?', r: 'am Teich', w: ['in der Wüste', 'auf dem Dach'] }, { q: 'Womit fängt er Fliegen?', r: 'mit der Zunge', w: ['mit den Händen', 'mit einem Netz'] }] },
  { title: 'Das Eichhörnchen', pic: 'camping/squirrel', caption: 'Ein Eichhörnchen im Baum',
    paras: [['Das Eichhörnchen wohnt im ', { link: 'Wald' }, '. Es klettert auf Bäume.'], ['Im Herbst versteckt es ', { link: 'Nüsse' }, '.']],
    qs: [{ q: 'Was versteckt es im Herbst?', r: 'Nüsse', w: ['Steine', 'Blumen'] }, { q: 'Wo wohnt das Eichhörnchen?', r: 'im Wald', w: ['im Meer', 'in der Wüste'] }] },
  { title: 'Die Biene', pic: 'farm animals/bee', caption: 'Eine Biene im Flug',
    paras: [['Die Biene fliegt von ', { link: 'Blüte' }, ' zu Blüte.'], ['Sie sammelt Nektar. Daraus wird ', { link: 'Honig' }, '.']],
    qs: [{ q: 'Was wird aus dem Nektar?', r: 'Honig', w: ['Milch', 'Saft'] }, { q: 'Wohin fliegt die Biene?', r: 'von Blüte zu Blüte', w: ['von Haus zu Haus', 'von Baum zu Wolke'] }] },
];
const WEB_MENU = ['Tiere', 'Pflanzen', 'Wetter'];
const WEB_PARTS = { menu: 'Hier wählst du ein Thema aus.', search: 'Hier gibst du ein Suchwort ein.', link: 'Hier geht es zu einer neuen Seite.', back: 'Hier gehst du eine Seite zurück.', caption: 'Hier steht, was das Bild zeigt.' };
const WEB_SAFE = [
  { q: 'Auf der Seite blinkt: „Du hast ein Handy gewonnen! Klick hier!“', r: 'Ich klicke nicht und frage einen Erwachsenen.', w: ['Ich klicke schnell darauf, damit ich das Handy bekomme.', 'Ich gebe meine Adresse ein.'] },
  { q: 'Ein Spiel fragt nach deinem Namen und deiner Adresse.', r: 'Ich schreibe nichts und frage einen Erwachsenen.', w: ['Ich schreibe alles hinein, damit ich gleich spielen kann.', 'Ich schreibe nur meine Adresse.'] },
  { q: 'Du siehst ein Bild, das dir Angst macht.', r: 'Ich mache die Seite zu und erzähle es einem Erwachsenen.', w: ['Ich schaue es mir lange an.', 'Ich schicke es meinen Freunden.'] },
];

/* G2-976 Beobachten und vermuten */
const SCENES = [
  { s: 'Lena hat nasse Haare. Sie trägt ein Handtuch über der Schulter.', see: ['Lena hat nasse Haare.', 'Lena trägt ein Handtuch.'], guess: ['Lena war schwimmen.', 'Lena hat gerade geduscht.'],
    why: { q: 'Warum hat Lena nasse Haare?', r: 'Sie war schwimmen.', w: ['Sie hat ein Eis gegessen.', 'Sie hat ein Buch gelesen.'] } },
  { s: 'Auf dem Tisch stehen ein Kuchen mit Kerzen und viele bunte Päckchen.', see: ['Auf dem Kuchen sind Kerzen.', 'Auf dem Tisch liegen Päckchen.'], guess: ['Jemand hat Geburtstag.', 'Gleich kommen Gäste.'],
    why: { q: 'Warum stehen Kerzen auf dem Kuchen?', r: 'Jemand hat Geburtstag.', w: ['Der Strom ist ausgefallen.', 'Es ist Sommer.'] } },
  { s: 'Tim hat Matsch an den Schuhen. In der Hand hält er einen Fußball.', see: ['Tims Schuhe sind schmutzig.', 'Tim hält einen Fußball.'], guess: ['Tim hat auf dem Platz gespielt.', 'Der Platz war nass.'],
    why: { q: 'Warum sind Tims Schuhe schmutzig?', r: 'Er hat auf dem nassen Platz gespielt.', w: ['Er hat geschlafen.', 'Er hat gemalt.'] } },
  { s: 'Die Straße ist nass. Viele Menschen tragen einen Regenschirm.', see: ['Die Straße ist nass.', 'Die Menschen tragen Schirme.'], guess: ['Es regnet gerade.', 'Die Menschen wollen nicht nass werden.'],
    why: { q: 'Warum tragen die Menschen Schirme?', r: 'Es regnet.', w: ['Es ist Nacht.', 'Sie gehen in den Zoo.'] } },
  { s: 'Mia gähnt. Ihre Augen fallen fast zu.', see: ['Mia gähnt.', 'Mias Augen fallen fast zu.'], guess: ['Mia ist müde.', 'Mia hat schlecht geschlafen.'],
    why: { q: 'Warum gähnt Mia?', r: 'Sie ist müde.', w: ['Sie hat Hunger auf Nudeln.', 'Sie ist wütend auf Tim.'] } },
  { s: 'Im Garten liegen Federn. Die Katze leckt sich das Maul.', see: ['Im Garten liegen Federn.', 'Die Katze leckt sich das Maul.'], guess: ['Die Katze hat einen Vogel gejagt.', 'Die Katze hat etwas gefressen.'],
    why: { q: 'Warum liegen Federn im Garten?', r: 'Die Katze hat einen Vogel gejagt.', w: ['Es hat Federn geschneit.', 'Ein Kissen ist geplatzt, das Mama genäht hat.'] } },
];
// logic: three children, three things; one clue names, one clue rules out
const LOGIC = [
  { cat: 'Tier', items: ['Hund', 'Katze', 'Hase'], acc: ['den Hund', 'die Katze', 'den Hasen'], neg: ['keinen Hund', 'keine Katze', 'keinen Hasen'] },
  { cat: 'Spielzeug', items: ['Ball', 'Puppe', 'Drachen'], acc: ['den Ball', 'die Puppe', 'den Drachen'], neg: ['keinen Ball', 'keine Puppe', 'keinen Drachen'] },
  { cat: 'Obst', items: ['Apfel', 'Birne', 'Banane'], acc: ['den Apfel', 'die Birne', 'die Banane'], neg: ['keinen Apfel', 'keine Birne', 'keine Banane'] },
];
const KIDS = ['Ben', 'Mia', 'Ali', 'Lena', 'Tim', 'Emma'];

/* G2-977 Das kann ich schon */
const CAN = ['Ich kann Wörter in Silben schwingen.', 'Ich kann einen kurzen Text vorlesen.', 'Ich kann Nomen großschreiben.', 'Ich kann am Satzende einen Punkt setzen.', 'Ich kann eine Geschichte nacherzählen.', 'Ich kann im Wörterbuch ein Wort finden.', 'Ich kann anderen gut zuhören.', 'Ich kann meinen Text noch einmal prüfen.'];
const LEARN = [['Ich frage nach, wenn ich etwas nicht verstehe.', 1], ['Ich übe jeden Tag ein bisschen.', 1], ['Ich schaue, was ich schon kann.', 1], ['Ich mache eine Pause, wenn ich müde bin.', 1], ['Ich probiere es noch einmal, wenn es nicht klappt.', 1],
  ['Ich gebe sofort auf, wenn es schwer ist.', 0], ['Ich schreibe einfach beim Nachbarn ab.', 0], ['Ich übe nur, wenn jemand schimpft.', 0], ['Ich rate, ohne nachzudenken.', 0], ['Ich höre nicht zu, wenn andere erklären.', 0]];
const TALK = [
  { q: 'Du erzählst, was du gelernt hast. Was sagst du?', r: 'Ich habe gelernt, wie man Wörter verlängert.', w: ['Das war alles langweilig, und ich habe nichts gemacht.', 'Weiß nicht.'] },
  { q: 'Ein Kind sagt: „Ich kann das nicht.“ Was hilft ihm?', r: 'Du kannst es noch nicht. Wir üben zusammen.', w: ['Dann lass es eben.', 'Das ist doch ganz leicht, das kann jeder.'] },
  { q: 'Du willst zeigen, was du kannst. Was machst du?', r: 'Ich lese der Klasse meinen Text vor.', w: ['Ich verstecke mein Heft ganz hinten im Ranzen, damit es keiner sieht.', 'Ich sage gar nichts.'] },
];

/* G2-978 Rückmeldung geben */
const FEEDBACK = [['Du hast laut und deutlich gesprochen.', 1], ['Mir hat dein Bild vom Igel gefallen, weil man die Stacheln gut sieht.', 1], ['Du könntest beim nächsten Mal die Zuhörer anschauen.', 1], ['Deine Stichwortkarten waren übersichtlich.', 1], ['Ich habe viel Neues über Bienen gelernt.', 1],
  ['Das war blöd.', 0], ['Ich fand es langweilig.', 0], ['Alles falsch.', 0], ['Das kann mein kleiner Bruder besser.', 0], ['Du hast komisch geredet.', 0]];
const TEXTS_FB = [
  { t: 'Am Samstag war ich im Zoo. Dann habe ich die Affen gesehen. Dann habe ich ein Eis gegessen. Dann bin ich nach Hause gefahren.', r: 'Beginne die Sätze unterschiedlich, nicht immer mit „Dann“.', w: ['Schreib den Text mit einem roten Stift.', 'Dein Text ist viel zu lang.'], good: 'Du erzählst der Reihe nach, was du im Zoo gemacht hast.' },
  { t: 'Mein Hund heißt Bello. er ist braun. er spielt gern mit dem Ball.', r: 'Schreib am Satzanfang groß.', w: ['Schreib noch einen Satz über Katzen.', 'Mach nach jedem Wort einen Punkt.'], good: 'Ich weiß jetzt, wie dein Hund heißt und was er gern macht.' },
  { t: 'Gestern habe ich mit Oma einen Kuchen gebacken', r: 'Setze am Satzende einen Punkt.', w: ['Schreib das Wort „Kuchen“ klein, weil es ein Essen ist.', 'Lass das Wort „Oma“ weg.'], good: 'Du schreibst, wann und mit wem du gebacken hast.' },
  { t: 'Ich war im Wald. Es war schön.', r: 'Erzähle genauer, was du im Wald gesehen hast.', w: ['Streiche den zweiten Satz.', 'Schreib alles in Großbuchstaben.'], good: 'Du schreibst in ganzen Sätzen mit Punkt.' },
];
const FB_RULE = [
  { q: 'Welche Rückmeldung sagt zuerst etwas Gutes?', r: 'Dein Vortrag war spannend. Sprich nächstes Mal etwas lauter.', w: ['Sprich lauter, sonst versteht dich hier keiner.', 'Lauter!'] },
  { q: 'Ben hat geschrieben: „Ich habe einen Hund. Er heißt Bruno.“ Welche Rückmeldung hilft Ben beim Verbessern?', r: 'Schreib noch, wie dein Hund aussieht.', w: ['Schlecht.', 'Ich mag Katzen lieber als Hunde, die sind viel schöner.'] },
];

/* G2-979 Mimik, Gestik und Meinungen */
const GESTURES = [['Jemand nickt mit dem Kopf.', 'Ja.'], ['Jemand schüttelt den Kopf.', 'Nein.'], ['Jemand zuckt mit den Schultern.', 'Ich weiß es nicht.'], ['Jemand legt den Finger auf den Mund.', 'Sei bitte leise!'], ['Jemand winkt mit der Hand.', 'Hallo!'],
  ['Jemand reibt sich den Bauch.', 'Ich habe Hunger.'], ['Jemand hält sich die Nase zu.', 'Hier stinkt es.'], ['Jemand zeigt den Daumen nach oben.', 'Super gemacht!'], ['Jemand gähnt und reibt sich die Augen.', 'Ich bin müde.'], ['Jemand stampft mit dem Fuß auf.', 'Ich bin wütend.']];
const OPINIONS = [['Ich finde Hausaufgaben gut, weil ich dann übe.', 1], ['Ich finde Hausaufgaben doof.', 0], ['Wir sollten länger Pause haben, denn wir brauchen Bewegung.', 1], ['Pause ist toll.', 0], ['Ich mag Hunde lieber als Katzen, weil sie mit mir spielen.', 1], ['Hunde sind besser.', 0], ['Wir sollten einen Klassengarten haben, weil wir dort Gemüse ernten können.', 1], ['Katzen sind doof.', 0]];
const OTHER_VIEW = [
  { q: 'Ein Kind hat eine andere Meinung als du. Was sagst du?', r: 'Ich sehe das anders, weil …', w: ['Deine Meinung ist falsch, und das weiß hier jeder in der Klasse!', 'Sei still!'] },
  { q: 'Ein Kind erzählt seine Meinung. Was machst du?', r: 'Ich höre zu und schaue es an.', w: ['Ich rede einfach dazwischen, weil meine Meinung wichtiger ist.', 'Ich lache es aus.'] },
];

/* G2-980 Gut zuhören: things and their accusative with an article (for the text the teacher reads) */
const PACK = [['toys/ball', 'Ball', 'einen Ball'], ['classroom/book', 'Buch', 'ein Buch'], ['fruits/apple', 'Apfel', 'einen Apfel'], ['accessories/sunglasses', 'Sonnenbrille', 'eine Sonnenbrille'], ['accessories/hat', 'Hut', 'einen Hut'],
  ['toys/bucket', 'Eimer', 'einen Eimer'], ['accessories/sock', 'Socken', 'Socken'], ['accessories/scarf', 'Schal', 'einen Schal'], ['At the Supermarket/bread', 'Brot', 'ein Brot']];
/* G2-980 level 3: the places of the week (two facts joined) */
const WEEK_PLACES = [['', 'im Wald'], ['', 'im Schwimmbad'], ['', 'im Zoo'], ['', 'bei Oma'], ['', 'in der Bücherei'], ['', 'auf dem Spielplatz']];
const FOODS = [['fruits/apple', 'Apfel', 'einen Apfel'], ['fruits/pear', 'Birne', 'eine Birne'], ['At the Supermarket/bread', 'Brot', 'ein Brot'], ['At the Supermarket/cucumber', 'Gurke', 'eine Gurke'], ['At the Supermarket/pizza', 'Pizza', 'ein Stück Pizza'], ['bakery/pretzel', 'Brezel', 'eine Brezel']];
const TRIPS = ['ans Meer', 'in die Berge', 'zu ihrer Oma', 'in den Zoo'];

/* G2-979 level 3: words and face do not match – what is meant, and which question clears it (fix round 2026-12-17) */
const MISMATCH = [
  { s: 'Mia sagt: „Mir geht es gut.“ Dabei weint sie.', who: 'Mia', r: 'Mia geht es nicht gut.', w: ['Mia geht es sehr gut.', 'Mia will ein Spiel spielen.'], ask: 'Mia, was ist los? Willst du darüber reden?', askW: ['Mia, warum bist du so fröhlich?', 'Mia, hast du heute Geburtstag?'] },
  { s: 'Tom sagt: „Das ist mir egal.“ Dabei ballt er die Fäuste und stampft auf.', who: 'Tom', r: 'Tom ist wütend.', w: ['Tom ist es wirklich egal.', 'Tom ist müde.'], ask: 'Tom, was ärgert dich?', askW: ['Tom, warum lachst du?', 'Tom, bist du müde?'] },
  { s: 'Lea sagt: „Ich habe keine Angst.“ Dabei zittert sie und hält sich die Augen zu.', who: 'Lea', r: 'Lea hat Angst.', w: ['Lea hat keine Angst.', 'Lea ist wütend.'], ask: 'Lea, soll ich bei dir bleiben?', askW: ['Lea, warum bist du so wütend?', 'Lea, willst du ein Eis?'] },
  { s: 'Jan sagt: „Ich will gar nicht mitspielen.“ Dabei schaut er traurig zu den spielenden Kindern.', who: 'Jan', r: 'Jan möchte gern mitspielen.', w: ['Jan möchte wirklich nicht spielen.', 'Jan ist müde.'], ask: 'Jan, möchtest du mitspielen?', askW: ['Jan, warum bist du so fröhlich?', 'Jan, hast du Hunger?'] },
];

/* G2-981 Erklären: zuerst, dann, zum Schluss */
const HOWTO = [
  { t: 'Zähne putzen', s: ['Ich nehme die Zahnbürste.', 'Ich mache Zahnpasta darauf.', 'Ich putze alle Zähne.', 'Ich spüle den Mund aus.'] },
  { t: 'Kakao machen', s: ['Ich hole eine Tasse.', 'Ich gieße Milch und Kakaopulver in die Tasse.', 'Ich rühre mit dem Löffel um.', 'Ich trinke den Kakao.'] },
  { t: 'eine Blume pflanzen', s: ['Ich fülle Erde in den Topf.', 'Ich mache ein Loch in die Erde.', 'Ich setze die Blume hinein.', 'Ich gieße die Blume.'] },
  { t: 'ein Brot schmieren', s: ['Ich lege eine Scheibe Brot auf den Teller.', 'Ich streiche Butter darauf.', 'Auf die Butter lege ich Käse.', 'Ich beiße hinein.'] },
  { t: 'Hände waschen', s: ['Ich mache die Hände nass.', 'Ich nehme Seife.', 'Ich reibe die Hände gut ein.', 'Ich spüle die Seife ab.', 'Ich trockne die Hände ab.'] },
  { t: 'einen Papierflieger falten', s: ['Ich nehme ein Blatt Papier.', 'Ich falte das Blatt in der Mitte.', 'Ich falte die Ecken nach innen.', 'Ich falte die Flügel.', 'Ich lasse den Flieger fliegen.'] },
];

/* G2-982 Eine Figur spielen */
const VOICES = [['der Riese', 'laut und tief', ['leise und piepsig', 'schnell und kichernd']], ['die Maus', 'leise und piepsig', ['laut und tief', 'langsam und brummig']], ['der Bär', 'langsam und brummig', ['leise und piepsig', 'schnell und kichernd']],
  ['die Hexe', 'krächzend und kichernd', ['leise und piepsig', 'langsam und brummig']], ['das Baby', 'quengelig und weinerlich', ['laut und tief', 'langsam und vornehm']], ['der König', 'langsam und vornehm', ['leise und piepsig', 'schnell und kichernd']]];
const MOVES = [['die Schnecke', 'ganz langsam kriechen', ['schnell hüpfen', 'mit den Armen flattern']], ['der Frosch', 'in die Hocke gehen und hüpfen', ['langsam kriechen', 'auf einem Bein stehen']], ['der Elefant', 'schwer stampfen', ['leise trippeln', 'mit den Armen flattern']],
  ['der Vogel', 'mit den Armen flattern', ['schwer stampfen', 'ganz langsam kriechen']], ['der Hase', 'schnell hoppeln', ['schwer stampfen', 'ganz langsam kriechen']]];
const FEEL_LINES = [
  { line: '„Hurra, wir haben gewonnen!“', r: 'fröhlich und laut', w: ['traurig und leise', 'müde und langsam'] },
  { line: '„Mein Eis ist runtergefallen …“', r: 'traurig und leise', w: ['fröhlich und laut', 'müde und langsam'] },
  { line: '„Wer hat meinen Turm kaputt gemacht?“', r: 'wütend und laut', w: ['müde und langsam', 'fröhlich und leise'] },
  { line: '„Pssst, das Baby schläft.“', r: 'leise und vorsichtig', w: ['laut und wütend', 'fröhlich und laut'] },
  { line: '„Ich bin sooo müde …“', r: 'müde und langsam', w: ['fröhlich und laut', 'wütend und laut'] },
];

/* G2-983 Genauer beschreiben */
const FORMS = ['rund', 'viereckig', 'dreieckig'], COLOURS = ['rot', 'blau', 'gelb', 'grün'];
const PRECISE = [
  { q: 'Wie ist der Ball?', r: 'Der Ball ist rot und weich.', w: ['Der Ball ist wirklich sehr, sehr schön.'] },
  { q: 'Wie ist die Suppe?', r: 'Die Suppe ist heiß und salzig.', w: ['Die Suppe ist irgendwie ganz gut.'] },
  { q: 'Wie ist der Hund?', r: 'Der Hund ist klein und hat braunes Fell.', w: ['Der Hund ist toll.'] },
  { q: 'Wie ist die Jacke?', r: 'Die Jacke ist blau und warm.', w: ['Die Jacke ist ganz, ganz super.'] },
  { q: 'Wie ist der Kuchen?', r: 'Der Kuchen ist süß und saftig.', w: ['Der Kuchen ist irgendwie richtig gut.'] },
  { q: 'Wie ist das Wetter?', r: 'Das Wetter ist sonnig und warm.', w: ['Das Wetter ist okay.'] },
];

/* G2-983 level 2: the adjective and its ending after ein / eine (der ___ Ball; the gate knows the genders) */
const END_NOUNS = [['Ball', 'm'], ['Hund', 'm'], ['Hut', 'm'], ['Kuchen', 'm'], ['Jacke', 'f'], ['Blume', 'f'], ['Tasse', 'f'], ['Mütze', 'f'], ['Auto', 'n'], ['Haus', 'n'], ['Buch', 'n'], ['Bett', 'n']];
const END_ADJ = ['rot', 'blau', 'groß', 'klein', 'neu', 'grün'];

/* G2-984 Hörst du das r? */
const ER_A = [['Eim', 'er', 'toys/bucket'], ['Fenst', 'er', 'around the house/window'], ['Butt', 'er', 'At the Supermarket/butter'], ['Mess', 'er', 'around the house/knife'], ['Hamm', 'er', 'around the house/hammer'],
  ['Pizz', 'a', 'At the Supermarket/pizza'], ['Zebr', 'a', 'animals/zebra'], ['Pand', 'a', 'animals/panda'], ['Lam', 'a', 'farm animals/llama'], ['Sof', 'a', 'around the house/sofa']];
const MID_R = [['Garten', 'spring/garden'], ['Korb', 'At the Supermarket/basket'], ['Kerze', 'christmas/candle'], ['Gurke', 'At the Supermarket/cucumber'], ['Birne', 'fruits/pear'], ['Stern', 'shapes/star']];

/* G2-985 Lernwörter nach Strategien (s schwingen, v verlängern, a ableiten, m merken) */
const WORDS2 = [['Tomate', 's'], ['Banane', 's'], ['Rakete', 's'], ['Kino', 's'], ['Hose', 's'], ['Nase', 's'], ['Sofa', 's'],
  ['Hund', 'v'], ['Wald', 'v'], ['Korb', 'v'], ['Zug', 'v'], ['Berg', 'v'], ['Bild', 'v'], ['Kind', 'v'],
  ['Bäume', 'a'], ['Räder', 'a'], ['Hände', 'a'], ['Häuser', 'a'], ['Gläser', 'a'], ['Mäuse', 'a'], ['Äpfel', 'a'],
  ['Vogel', 'm'], ['Vater', 'm'], ['Uhr', 'm'], ['Zahn', 'm'], ['Boot', 'm'], ['Meer', 'm'], ['Stuhl', 'm']];
const TALK2 = [
  { q: 'Warum schreibt man „Hund“ mit d?', r: 'Weil man beim Verlängern „Hunde“ hört.', w: ['Weil ein Hund laut bellt und ein Fell hat.', 'Weil das Wort kurz ist.'] },
  { q: 'Warum schreibt man „Bäume“ mit äu?', r: 'Weil es von „Baum“ kommt.', w: ['Weil es viele Bäume gibt.', 'Weil Bäume grün sind.'] },
  { q: 'Wie findest du heraus, wie man „Tomate“ schreibt?', r: 'Ich schwinge die Silben: To-ma-te.', w: ['Ich male eine Tomate und schreibe die Farbe daneben.', 'Ich frage nach der Farbe.'] },
  { q: 'Warum musst du dir „Vogel“ merken?', r: 'Weil man nicht hören kann, ob man V oder F schreibt.', w: ['Weil Vögel fliegen.', 'Weil das Wort lang ist.'] },
];

module.exports = { MISMATCH, END_NOUNS, END_ADJ, WEEK_PLACES, WEB, WEB_MENU, WEB_PARTS, WEB_SAFE, SCENES, LOGIC, KIDS, CAN, LEARN, TALK, FEEDBACK, TEXTS_FB, FB_RULE, GESTURES, OPINIONS, OTHER_VIEW, PACK, FOODS, TRIPS, HOWTO, VOICES, MOVES, FEEL_LINES, FORMS, COLOURS, PRECISE, ER_A, MID_R, WORDS2, TALK2 };
