/**
 * lit-de-c2-3.js — the words, texts and facts of the Klasse-3 pages of Batch DE-LIT-C2 (German Deutsch, 2026-12-17;
 * types/_shared/lit-de-c2-3.js). Every closed item has exactly one answer a child can defend: the wrong options were
 * chosen so that none of them fits (checked item by item when written; the gate checks what it can compute).
 * Facts are school facts a teacher can confirm in a children's encyclopaedia.
 */
'use strict';

/* ---------------------------------------------------------------- G3-469 Kindersuchmaschine */
// a question, the best search words, two worse ones (too wide / off the question)
const SEARCH_WORDS = [
  { q: 'Wie lange halten Igel Winterschlaf?', r: 'Igel Winterschlaf', w: ['Tiere im Herbst und im Winter', 'Igel Stacheln'] },
  { q: 'Was fressen Eichhörnchen?', r: 'Eichhörnchen Nahrung', w: ['Wald', 'Eichhörnchen Nest'] },
  { q: 'Wie bauen Biber ihre Burg?', r: 'Biber Burg bauen', w: ['Tiere, die am Wasser leben', 'Biber Zähne'] },
  { q: 'Wie finden Fledermäuse im Dunkeln ihren Weg?', r: 'Fledermaus Orientierung', w: ['Nacht', 'Fledermaus Winterschlaf'] },
  { q: 'Wie gräbt ein Maulwurf seine Gänge?', r: 'Maulwurf Gänge graben', w: ['Tiere, die unter der Erde leben', 'Maulwurf Fell'] },
  { q: 'Warum tanzen Honigbienen?', r: 'Bienen Tanz', w: ['Insekten', 'Bienen Stachel'] },
  { q: 'Wie wird aus einer Kaulquappe ein Frosch?', r: 'Kaulquappe Frosch Entwicklung', w: ['Teich', 'Frosch Farbe'] },
  { q: 'Was fressen Marienkäfer?', r: 'Marienkäfer Nahrung', w: ['Käfer mit roten Flügeln und Punkten', 'Marienkäfer Punkte'] },
];
// a question and a hit list: the hit that answers it, an advert, a hit on another question
const HITS = [
  { q: 'Wie lange halten Igel Winterschlaf?', topic: 'Igel',
    ok: { t: 'Igel im Winter', site: 'Kinderlexikon', s: 'Igel schlafen von November bis März oder April in einem Nest aus Laub.' },
    ad: { t: 'Igel-Kuscheltier jetzt kaufen!', site: 'Spielzeugladen', s: 'Weich, süß und nur heute im Angebot.' },
    other: { t: 'Wie viele Stacheln hat ein Igel?', site: 'Tierwissen für Kinder', s: 'Ein Igel hat etwa 6000 bis 8000 Stacheln.' },
    note: 'Igel: Winterschlaf von November bis März oder April, im Nest aus Laub' },
  { q: 'Was fressen Eichhörnchen?', topic: 'Eichhörnchen',
    ok: { t: 'Das frisst das Eichhörnchen', site: 'Kinderlexikon', s: 'Eichhörnchen fressen Nüsse, Samen von Zapfen, Knospen und Pilze.' },
    ad: { t: 'Nussmischung im Sonderangebot', site: 'Supermarkt', s: 'Jetzt 500 Gramm für nur 2 Euro.' },
    other: { t: 'Wo wohnen Eichhörnchen?', site: 'Tierwissen für Kinder', s: 'Ihr Nest heißt Kobel und liegt hoch in einem Baum.' },
    note: 'Eichhörnchen fressen Nüsse, Samen von Zapfen, Knospen und Pilze' },
  { q: 'Wie bauen Biber ihre Burg?', topic: 'Biber',
    ok: { t: 'Die Biberburg', site: 'Kinderlexikon', s: 'Biber bauen ihre Burg aus Ästen und Schlamm. Der Eingang liegt unter Wasser.' },
    ad: { t: 'Holzspielzeug: die Biberburg zum Bauen', site: 'Spielzeugladen', s: 'Für Kinder ab 4 Jahren. Jetzt bestellen!' },
    other: { t: 'Wie schwer wird ein Biber?', site: 'Tierwissen für Kinder', s: 'Ein großer Biber kann über 20 Kilogramm wiegen.' },
    note: 'Biberburg aus Ästen und Schlamm, Eingang unter Wasser' },
  { q: 'Wie finden Fledermäuse im Dunkeln ihren Weg?', topic: 'Fledermaus',
    ok: { t: 'Fledermäuse sehen mit den Ohren', site: 'Kinderlexikon', s: 'Fledermäuse rufen sehr hohe Töne. Das Echo zeigt ihnen, wo etwas ist.' },
    ad: { t: 'Taschenlampe für Nachtwanderungen', site: 'Elektroladen', s: 'Hell und wasserfest. Heute 20 Prozent billiger!' },
    other: { t: 'Wo schlafen Fledermäuse im Winter?', site: 'Tierwissen für Kinder', s: 'Im Winter hängen sie in Höhlen und alten Kellern.' },
    note: 'Fledermäuse rufen hohe Töne; das Echo zeigt ihnen den Weg' },
  { q: 'Was fressen Marienkäfer?', topic: 'Marienkäfer',
    ok: { t: 'Der Marienkäfer: ein kleiner Jäger', site: 'Kinderlexikon', s: 'Marienkäfer fressen Blattläuse, an einem Tag oft sehr viele.' },
    ad: { t: 'Marienkäfer-Gummistiefel', site: 'Schuhladen', s: 'Rot mit schwarzen Punkten. Jetzt in allen Größen!' },
    other: { t: 'Sagen die Punkte das Alter?', site: 'Tierwissen für Kinder', s: 'Nein, die Zahl der Punkte zeigt die Art des Käfers.' },
    note: 'Marienkäfer fressen Blattläuse' },
  { q: 'Wie wird aus einer Kaulquappe ein Frosch?', topic: 'Frosch',
    ok: { t: 'Vom Laich zum Frosch', site: 'Kinderlexikon', s: 'Aus dem Laich schlüpfen Kaulquappen. Ihnen wachsen Beine, der Schwanz wird kürzer.' },
    ad: { t: 'Frosch-Badetuch kaufen', site: 'Kaufhaus', s: 'Grün, flauschig und groß. Nur diese Woche!' },
    other: { t: 'Warum quaken Frösche?', site: 'Tierwissen für Kinder', s: 'Die Männchen quaken, um Weibchen anzulocken.' },
    note: 'Laich, Kaulquappe, Beine wachsen, Schwanz wird kürzer, Frosch' },
];

/* ---------------------------------------------------------------- G3-468 Quellen prüfen */
// three statements on one question: information (a non-fiction book), an advert, a child's opinion
const SOURCES = [
  { q: 'Sind Möhren gesund?', info: 'Im Sachbuch steht: Möhren enthalten viele Vitamine und Ballaststoffe.', ad: 'Auf einem Plakat steht: Super-Möhrensaft macht dich zum stärksten Kind der Welt! Jetzt kaufen!', op: 'Mia sagt: Möhren sind eklig.' },
  { q: 'Wie oft soll man die Zähne putzen?', info: 'Im Gesundheitsbuch steht: Putze deine Zähne zweimal am Tag zwei bis drei Minuten lang.', ad: 'Im Radio hört man: Mit Glitzer-Zahnpasta strahlen deine Zähne wie ein Stern! Nur 1 Euro!', op: 'Paul sagt: Zähneputzen ist langweilig.' },
  { q: 'Dürfen Igel Milch trinken?', info: 'Im Tierlexikon steht: Igel vertragen keine Kuhmilch. Sie bekommen davon Bauchweh.', ad: 'Auf einer Verpackung steht: Leckere Igel-Kekse im Glas! Ihr Igel wird sie lieben!', op: 'Lena sagt: Igel sind die süßesten Tiere.' },
  { q: 'Warum soll man beim Radfahren einen Helm tragen?', info: 'In der Verkehrsfibel steht: Ein Helm schützt bei einem Sturz den Kopf.', ad: 'Im Prospekt steht: Der coolste Helm der Stadt! Mit Blinklicht, nur heute billiger!', op: 'Tim sagt: Helme sehen doof aus.' },
  { q: 'Warum soll man viel Wasser trinken?', info: 'Im Sachbuch steht: Unser Körper braucht Wasser, damit er gut arbeiten kann.', ad: 'Auf einem Plakat steht: Blubber-Limo macht immer gute Laune! Jetzt im Supermarkt!', op: 'Ali sagt: Saft schmeckt viel besser als Wasser.' },
  { q: 'Wovon ernähren sich Bienen?', info: 'Im Insektenbuch steht: Bienen trinken Nektar und sammeln Blütenstaub.', ad: 'Im Radio hört man: Der beste Honig der Welt! Zwei Gläser zum Preis von einem!', op: 'Emma sagt: Bienen sind gruselig.' },
];
// two sources on one animal: what both say, what only the book says, what only the lexicon says
const TWO_SOURCES = [
  { topic: 'Maulwurf', zu: 'zum Maulwurf', ueber: 'über den Maulwurf', lex: 'Kinderlexikon: Der Maulwurf lebt unter der Erde. Er gräbt Gänge mit seinen breiten Vorderpfoten. Er frisst vor allem Regenwürmer.',
    book: 'Sachbuch „Tiere im Garten“: Der Maulwurf gräbt Gänge mit seinen Grabschaufeln, den Vorderpfoten. Er sieht sehr schlecht, aber er riecht und fühlt sehr gut.',
    both: 'Der Maulwurf gräbt mit den Vorderpfoten.', onlyBook: 'Der Maulwurf sieht sehr schlecht.', onlyLex: 'Der Maulwurf frisst vor allem Regenwürmer.' },
  { topic: 'Biber', zu: 'zum Biber', ueber: 'über den Biber', lex: 'Kinderlexikon: Biber sind gute Schwimmer. Sie fällen Bäume mit ihren starken Zähnen. Ihre Burg bauen sie aus Ästen.',
    book: 'Sachbuch „Tiere am Wasser“: Biber nagen mit ihren Zähnen Bäume um. Ihr flacher Schwanz heißt Kelle. Er hilft beim Steuern.',
    both: 'Biber fällen Bäume mit den Zähnen.', onlyBook: 'Der Schwanz des Bibers heißt Kelle.', onlyLex: 'Biber bauen ihre Burg aus Ästen.' },
  { topic: 'Honigbiene', zu: 'zur Honigbiene', ueber: 'über die Honigbiene', lex: 'Kinderlexikon: Honigbienen leben in einem Volk. Die Königin legt die Eier. Die Arbeiterinnen sammeln Nektar.',
    book: 'Sachbuch „Insekten“: In einem Bienenstock legt nur die Königin Eier. Mit einem Tanz zeigen Bienen, wo es Blüten gibt.',
    both: 'Nur die Königin legt die Eier.', onlyBook: 'Bienen zeigen mit einem Tanz, wo Blüten sind.', onlyLex: 'Die Arbeiterinnen sammeln Nektar.' },
  { topic: 'Eichhörnchen', zu: 'zum Eichhörnchen', ueber: 'über das Eichhörnchen', lex: 'Kinderlexikon: Eichhörnchen verstecken im Herbst Nüsse. Ihr Nest heißt Kobel. Im Winter halten sie Winterruhe.',
    book: 'Sachbuch „Tiere im Wald“: Im Herbst vergraben Eichhörnchen viele Nüsse. Ihr buschiger Schwanz hilft beim Springen.',
    both: 'Eichhörnchen verstecken im Herbst Nüsse.', onlyBook: 'Der Schwanz hilft dem Eichhörnchen beim Springen.', onlyLex: 'Das Nest des Eichhörnchens heißt Kobel.' },
];

/* ---------------------------------------------------------------- G3-467 Medien als Werkzeug */
// what you want to do -> the one device of three that does it (pictures)
const DEV = { telefon: '@telefon-vev', radio: '@radio', fernseher: 'around the house/television', tablet: 'classroom/tablet', computer: 'classroom/computer', buch: 'classroom/book' };
const DEV_NAME = { telefon: 'Telefon', radio: 'Radio', fernseher: 'Fernseher', tablet: 'Tablet', computer: 'Computer', buch: 'Buch' };
const DEVICES = [
  { q: 'Du willst mit Oma sprechen, die weit weg wohnt.', need: 'sprechen', r: 'telefon', w: ['radio', 'fernseher'] },
  { q: 'Du willst Papa eine Nachricht schreiben und schicken.', need: 'nachricht', r: 'tablet', w: ['radio', 'buch'] },
  { q: 'Du willst im Kinderlexikon im Internet etwas suchen.', need: 'internet', r: 'computer', w: ['radio', 'buch'] },
  { q: 'Du willst Musik hören, ganz ohne Bildschirm.', need: 'musik-ohne-bildschirm', r: 'radio', w: ['fernseher', 'tablet'] },
  { q: 'Du willst eine Geschichte lesen, ganz ohne Strom.', need: 'lesen-ohne-strom', r: 'buch', w: ['tablet', 'computer'] },
  { q: 'Du willst mit der Familie eine Kindersendung ansehen.', need: 'sendung', r: 'fernseher', w: ['radio', 'buch'] },
  { q: 'Du willst ein Lernvideo über Vulkane ansehen.', need: 'video', r: 'tablet', w: ['radio', 'buch'] },
];
// a programme -> what it wants most: informieren or unterhalten
const SHOWS = [
  { q: 'Kindernachrichten erklären, was heute in der Welt passiert ist.', r: 'informieren' },
  { q: 'Eine Wissenssendung zeigt, wie in einer Bäckerei Brot gebacken wird.', r: 'informieren' },
  { q: 'Ein Reporter erklärt, warum es am Meer Ebbe und Flut gibt.', r: 'informieren' },
  { q: 'Ein Film zeigt, wie Müll sortiert und wiederverwertet wird.', r: 'informieren' },
  { q: 'Eine Zeichentrickserie erzählt lustige Abenteuer eines frechen Drachen.', r: 'unterhalten' },
  { q: 'Ein Märchenfilm erzählt von einer Prinzessin und einem Zauberer.', r: 'unterhalten' },
  { q: 'Eine Puppenshow mit Witzen und Liedern zum Mitsingen.', r: 'unterhalten' },
  { q: 'Eine Serie erzählt jede Woche ein neues Abenteuer einer Pferdebande.', r: 'unterhalten' },
];

/* ---------------------------------------------------------------- G3-466 Lesestrategien */
const STRAT = { ueber: 'Überschrift und Bilder ansehen', nach: 'im Wörterbuch nachschlagen', noch: 'noch einmal langsam lesen', mark: 'Schlüsselwörter markieren', bild: 'das beschriftete Bild ansehen' };
const STRAT_ITEMS = [
  { q: 'Du willst vor dem Lesen wissen, worum es im Text geht.', r: 'ueber', w: ['nach', 'mark'] },
  { q: 'Im Text steht ein Wort, das du nicht kennst.', r: 'nach', w: ['ueber', 'mark'] },
  { q: 'Du hast einen langen Satz gelesen und ihn nicht verstanden.', r: 'noch', w: ['ueber', 'bild'] },
  { q: 'Du sollst später die wichtigsten Angaben schnell wiederfinden.', r: 'mark', w: ['ueber', 'nach'] },
  { q: 'Du willst wissen, wie die Teile eines Käfers heißen.', r: 'bild', w: ['noch', 'mark'] },
  { q: 'Du willst wissen, was „Kokon“ bedeutet.', r: 'nach', w: ['ueber', 'noch'] },
];
const HAKT = { fremd: 'Fachwort', dialekt: 'Dialektwort', lang: 'langer Satz' };
const HAKT_ITEMS = [
  { s: 'Der Fuchs ist ein Karnivore.', r: 'fremd', word: 'Karnivore', ask: 'Was bedeutet das Wort „Karnivore“?' },
  { s: 'Die Kröte ist eine Amphibie.', r: 'fremd', word: 'Amphibie', ask: 'Was ist eine „Amphibie“?' },
  { s: 'Im Labor untersucht die Forscherin eine Mikrobe.', r: 'fremd', word: 'Mikrobe', ask: 'Was ist eine „Mikrobe“?' },
  { s: 'Zum Mittagessen gibt es Grumbeere mit Quark.', r: 'dialekt', word: 'Grumbeere', ask: 'Was sind „Grumbeere“?' },
  { s: 'Lena hat sich am Tisch den Nischel gestoßen.', r: 'dialekt', word: 'Nischel', ask: 'Was ist ein „Nischel“?' },
  { s: 'Oma schmiert Lena eine Bemme für die Schule.', r: 'dialekt', word: 'Bemme', ask: 'Was ist eine „Bemme“?' },
  { s: 'Als Tim am Morgen, nachdem er die Katze gefüttert, die Blumen gegossen und sein Bett gemacht hatte, endlich losgehen wollte, merkte er, dass seine Schultasche noch im Keller stand.', r: 'lang', ask: 'Wer will losgehen, und was hat er vergessen?' },
  { s: 'Weil es in der Nacht, in der die Kinder im Zelt am See schliefen, plötzlich stark zu regnen begann, liefen sie mit ihren Schlafsäcken unter dem Arm zum Haus von Onkel Ben.', r: 'lang', ask: 'Warum liefen die Kinder zum Haus?' },
  { s: 'Bevor die Klasse, die am Freitag den Bauernhof besuchte, zu den Kühen in den Stall durfte, erklärte die Bäuerin, die schon seit vielen Jahren dort arbeitet, die wichtigsten Regeln.', r: 'lang', ask: 'Was erklärte die Bäuerin, bevor die Kinder in den Stall durften?' },
];

/* ---------------------------------------------------------------- G3-465 Lesedetektiv */
// five numbered sentences; statements: t = true (sentence n), f = contradicts sentence n, x = not in the text
const DETECTIVE = [
  { title: 'Der Igel', s: ['Der Igel ist ein Wildtier.', 'Er hat etwa 7000 Stacheln.', 'Am Tag schläft er, in der Nacht sucht er Futter.', 'Er frisst Käfer, Würmer und Schnecken.', 'Im Winter hält er Winterschlaf in einem Nest aus Laub.'],
    st: [['t', 3, 'Der Igel sucht nachts sein Futter.'], ['t', 4, 'Igel fressen Schnecken.'], ['t', 5, 'Im Winter schläft der Igel in einem Laubnest.'], ['f', 3, 'Der Igel sucht am Tag sein Futter.'], ['f', 2, 'Der Igel hat etwa 70 Stacheln.'], ['f', 5, 'Im Winter sucht der Igel jeden Tag Futter.'], ['x', 0, 'Igel können gut schwimmen.'], ['x', 0, 'Igel werden etwa drei Jahre alt.']],
    inf: { q: 'Warum sieht man Igel am Tag nur selten?', r: 'Weil sie am Tag schlafen.', w: ['Weil sie Stacheln haben.', 'Weil sie Schnecken fressen.'], n: 3 } },
  { title: 'Der Biber', s: ['Der Biber lebt an Flüssen und Seen.', 'Mit seinen starken Zähnen fällt er Bäume.', 'Aus Ästen und Schlamm baut er eine Burg.', 'Der Eingang der Burg liegt unter Wasser.', 'Seine Zähne wachsen ein Leben lang nach.'],
    st: [['t', 2, 'Biber fällen Bäume mit den Zähnen.'], ['t', 4, 'Man kommt nur unter Wasser in die Biberburg.'], ['t', 5, 'Die Zähne des Bibers wachsen immer nach.'], ['f', 3, 'Der Biber baut seine Burg aus Steinen.'], ['f', 4, 'Der Eingang der Burg liegt hoch über dem Wasser.'], ['f', 1, 'Der Biber lebt in der Wüste.'], ['x', 0, 'Biber fressen gern Fische.'], ['x', 0, 'Ein Biber hat sechs Junge im Jahr.']],
    inf: { q: 'Warum ist die Burg für den Biber ein sicheres Versteck?', r: 'Weil man nur durch das Wasser hineinkommt.', w: ['Weil der Biber den ganzen Tag in seiner Burg schläft.', 'Weil der Biber große Zähne hat.'], n: 4 } },
  { title: 'Die Honigbiene', s: ['Honigbienen leben in einem Volk zusammen.', 'Nur die Königin legt Eier.', 'Die Arbeiterinnen sammeln Nektar und Blütenstaub.', 'Aus dem Nektar machen sie Honig.', 'Mit einem Tanz zeigen sie den anderen, wo Blüten sind.'],
    st: [['t', 2, 'Die Eier legt die Königin.'], ['t', 4, 'Honig wird aus Nektar gemacht.'], ['t', 5, 'Bienen tanzen, um Blüten zu zeigen.'], ['f', 2, 'Alle Bienen legen Eier.'], ['f', 1, 'Honigbienen leben allein.'], ['f', 3, 'Die Arbeiterinnen sammeln Blätter.'], ['x', 0, 'Eine Biene fliegt am Tag zehn Kilometer.'], ['x', 0, 'Bienen schlafen in der Nacht.']],
    inf: { q: 'Was passiert, wenn eine Biene viele Blüten gefunden hat?', r: 'Sie zeigt es den anderen mit einem Tanz.', w: ['Sie legt bei den Blüten ihre Eier ab.', 'Sie fliegt zur Königin und schläft.'], n: 5 } },
  { title: 'Der Maulwurf', s: ['Der Maulwurf lebt unter der Erde.', 'Mit seinen breiten Vorderpfoten gräbt er lange Gänge.', 'Er sieht sehr schlecht.', 'Dafür riecht und fühlt er sehr gut.', 'Am liebsten frisst er Regenwürmer.'],
    st: [['t', 2, 'Der Maulwurf gräbt mit den Vorderpfoten.'], ['t', 3, 'Maulwürfe sehen schlecht.'], ['t', 5, 'Maulwürfe fressen gern Regenwürmer.'], ['f', 3, 'Der Maulwurf sieht sehr gut.'], ['f', 1, 'Der Maulwurf lebt auf Bäumen.'], ['f', 5, 'Am liebsten frisst der Maulwurf Nüsse.'], ['x', 0, 'Maulwürfe halten Winterschlaf.'], ['x', 0, 'Ein Maulwurf ist so schwer wie ein Apfel.']],
    inf: { q: 'Wie findet der Maulwurf unter der Erde seine Würmer?', r: 'Er riecht und fühlt sie.', w: ['Er sieht sie mit den Augen.', 'Er hört, wie sie sich durch die Erde graben.'], n: 4 } },
  { title: 'Die Fledermaus', s: ['Fledermäuse sind Säugetiere, die fliegen können.', 'Am Tag hängen sie kopfüber und schlafen.', 'In der Nacht jagen sie Insekten.', 'Sie rufen sehr hohe Töne, und das Echo zeigt ihnen den Weg.', 'Im Winter halten sie Winterschlaf in Höhlen.'],
    st: [['t', 2, 'Fledermäuse schlafen kopfüber.'], ['t', 3, 'Fledermäuse jagen nachts Insekten.'], ['t', 5, 'Im Winter schlafen Fledermäuse in Höhlen.'], ['f', 3, 'Fledermäuse jagen am Mittag Mäuse.'], ['f', 1, 'Fledermäuse sind Vögel.'], ['f', 2, 'Am Tag fliegen Fledermäuse herum.'], ['x', 0, 'Fledermäuse leben zwanzig Jahre.'], ['x', 0, 'Fledermäuse trinken gern aus Pfützen.']],
    inf: { q: 'Warum stoßen Fledermäuse im Dunkeln nicht an Bäume?', r: 'Weil das Echo ihrer Rufe ihnen den Weg zeigt.', w: ['Weil sie am Tag kopfüber hängen und schlafen.', 'Weil sie mit ihren großen Augen gut im Dunkeln sehen.'], n: 4 } },
  { title: 'Das Eichhörnchen', s: ['Eichhörnchen leben in Wäldern und Parks.', 'Ihr Nest heißt Kobel.', 'Im Herbst vergraben sie viele Nüsse.', 'Manche Nüsse finden sie nicht wieder.', 'Daraus wachsen dann neue Bäume.'],
    st: [['t', 2, 'Das Nest des Eichhörnchens heißt Kobel.'], ['t', 3, 'Im Herbst verstecken Eichhörnchen Nüsse.'], ['t', 4, 'Eichhörnchen vergessen manche Verstecke.'], ['f', 3, 'Im Frühling vergraben Eichhörnchen Nüsse.'], ['f', 1, 'Eichhörnchen leben nur in der Stadt.'], ['f', 2, 'Das Nest des Eichhörnchens heißt Höhle.'], ['x', 0, 'Eichhörnchen fressen gern Schokolade.'], ['x', 0, 'Ein Eichhörnchen hat vier Junge.']],
    inf: { q: 'Wie helfen Eichhörnchen dem Wald?', r: 'Aus vergessenen Nüssen wachsen neue Bäume.', w: ['Sie bauen sich einen Kobel aus Zweigen.', 'Sie fressen alle Nüsse auf.'], n: 5 } },
];

/* ---------------------------------------------------------------- G3-464 Erzählkarte */
// five sentences in order: 1 Anfang, 4 Höhepunkt, 5 Schluss (2 and 3 lead to the high point)
const STORIES = [
  { title: 'Der Drachen im Baum', s: ['Am Samstag ging Lea mit ihrem Bruder Ben auf die Wiese.', 'Dort ließen sie ihren neuen Drachen steigen.', 'Auf einmal kam ein starker Windstoß.', 'Der Drachen riss sich los und blieb ganz oben in einer Eiche hängen.', 'Zum Glück holte ihn der Förster mit einer langen Leiter herunter.'] },
  { title: 'Das Gewitter im Zelt', s: ['In den Ferien zeltete Jonas mit seinem Opa am See.', 'Am Abend zogen dunkle Wolken auf.', 'In der Nacht weckte ihn ein lauter Donner.', 'Plötzlich riss der Sturm eine Zeltstange um, und das Zelt fiel auf sie herab.', 'Am Morgen lachten beide und trockneten ihre Schlafsäcke in der Sonne.'] },
  { title: 'Die verschwundene Katze', s: ['Mia hatte eine kleine Katze, die Minka hieß.', 'Eines Morgens war Minka nicht in ihrem Körbchen.', 'Mia suchte sie im ganzen Haus und im Garten.', 'Da hörte sie aus dem Keller ein leises Miauen: Minka saß in einem Karton fest!', 'Seitdem bleibt die Kellertür immer geschlossen.'] },
  { title: 'Der verlorene Turnbeutel', s: ['Am Montag fuhr Ali mit dem Bus zur Schule.', 'Beim Aussteigen ließ er seinen Turnbeutel auf dem Sitz liegen.', 'In der Sportstunde merkte er, dass seine Turnschuhe fehlten.', 'Mitten in der Stunde klopfte es: Der Busfahrer brachte den Turnbeutel in die Halle!', 'Ali bedankte sich und schrieb dem Busfahrer eine Karte.'] },
  { title: 'Der Ausflug in die Höhle', s: ['In den Herbstferien wanderte die Familie Kurz zu einer Höhle.', 'Mit Taschenlampen gingen sie hinein.', 'Drinnen war es kalt und es tropfte von der Decke.', 'Auf einmal ging Papas Lampe aus, und es wurde stockdunkel.', 'Mit Emmas Lampe fanden alle den Weg nach draußen, und Emma war sehr stolz.'] },
  { title: 'Der Kuchen für Oma', s: ['An Omas Geburtstag wollte Finn allein einen Kuchen backen.', 'Er rührte Mehl, Zucker, Eier und Butter zu einem Teig.', 'Dann schob er die Form in den Ofen und spielte im Garten.', 'Auf einmal roch es verbrannt, und aus dem Ofen kam Rauch!', 'Mama und Finn backten einen neuen Kuchen, und Oma freute sich sehr.'] },
];

/* ---------------------------------------------------------------- G3-463 Dialekt, Umgangssprache, Standardsprache */
const DIALECT = [
  { d: 'Gugummer', reg: 'sächsisch', r: 'Gurke', w: ['Kuckuck', 'Gummistiefel'] },
  { d: 'Grumbeere', reg: 'pfälzisch', r: 'Kartoffeln', w: ['Brombeeren', 'Birnen'] },
  { d: 'Bemme', reg: 'sächsisch', r: 'Butterbrot', w: ['Fahrrad', 'Mütze'] },
  { d: 'Schrippe', reg: 'berlinerisch', r: 'Brötchen', w: ['Mütze', 'Löffel'] },
  { d: 'Hinkel', reg: 'hessisch', r: 'Huhn', w: ['Hund', 'Henkel'] },
  { d: 'Pänz', reg: 'kölsch', r: 'Kinder', w: ['Pinsel', 'Hosen'] },
  { d: 'Schnüss', reg: 'kölsch', r: 'Mund', w: ['Schnee', 'Nuss'] },
  { d: 'Deern', reg: 'plattdeutsch', r: 'Mädchen', w: ['Tür', 'Dorn'] },
  { d: 'Büx', reg: 'plattdeutsch', r: 'Hose', w: ['Buch', 'Box'] },
  { d: 'Gusche', reg: 'sächsisch', r: 'Mund', w: ['Nase', 'Fuß'] },
  { d: 'Nischel', reg: 'sächsisch', r: 'Kopf', w: ['Bauch', 'Knie'] },
];
const REGISTER = [
  ['Ich krieg gleich ’nen Keks.', 'u'], ['Ich bekomme gleich einen Keks.', 's'],
  ['Guck mal, da is’n Hund!', 'u'], ['Sieh mal, dort ist ein Hund!', 's'],
  ['Hast du Bock auf Fußball?', 'u'], ['Möchtest du Fußball spielen?', 's'],
  ['Das Spiel war voll cool.', 'u'], ['Das Spiel hat mir sehr gut gefallen.', 's'],
  ['Gib ma’ den Stift rüber.', 'u'], ['Gib mir bitte den Stift.', 's'],
  ['Ich hab keinen Plan, wo das ist.', 'u'], ['Ich weiß nicht, wo das ist.', 's'],
];
const SITUATIONS_REG = [
  ['Du schreibst einen Brief an die Bürgermeisterin.', 's'],
  ['Du hältst vor der Klasse einen Vortrag über Igel.', 's'],
  ['Du fragst im Rathaus nach dem Weg zur Bücherei.', 's'],
  ['Du spielst in der Pause mit deinem besten Freund Fangen.', 'u'],
  ['Du schreibst deiner Freundin eine kurze Nachricht: Kommst du raus?', 'u'],
  ['Du lachst mit deinem Bruder beim Spielen im Kinderzimmer.', 'u'],
];

/* ---------------------------------------------------------------- G3-462 Theater */
const NOISES = [
  { n: 'Regen', r: 'Reis auf ein Backblech rieseln lassen' },
  { n: 'Donner', r: 'ein dünnes Blech kräftig schütteln' },
  { n: 'Pferdegetrappel', r: 'zwei Becher abwechselnd auf den Tisch klopfen' },
  { n: 'ein knisterndes Feuer', r: 'Butterbrotpapier langsam zerknüllen' },
  { n: 'Schritte im Schnee', r: 'ein Säckchen mit Speisestärke drücken' },
  { n: 'heulender Wind', r: 'mit gespitzten Lippen „huuu“ pusten' },
];
const MOOD = [
  { scene: 'Die Kinder gehen nachts durch einen dunklen Wald.', want: 'unheimlich', r: 'ein Käuzchen ruft, Äste knacken', w: ['fröhliche Flötenmusik zum Tanzen', 'Kinder lachen laut'] },
  { scene: 'Am Ende feiern alle zusammen ein großes Fest.', want: 'fröhlich', r: 'fröhliche Trommelmusik', w: ['ein Gewitter donnert laut über dem Haus', 'eine Tür knarrt langsam'] },
  { scene: 'Der Dieb schleicht sich in das alte Schloss.', want: 'spannend', r: 'leise Schritte, eine Tür knarrt', w: ['Vögel zwitschern fröhlich im Sonnenschein', 'ein Geburtstagslied'] },
  { scene: 'Die Prinzessin schläft friedlich in ihrem Turm.', want: 'ruhig', r: 'leise, langsame Spieluhrmusik', w: ['ein lauter Donnerschlag', 'Pferdegetrappel und laute Rufe der Ritter'] },
  { scene: 'Ein Sturm zieht über das Schiff auf dem Meer.', want: 'bedrohlich', r: 'heulender Wind und Donner', w: ['ein Schlaflied', 'leises Vogelzwitschern am frühen Morgen'] },
];
const ROLES = [
  { name: 'Fritzi', pr: 'sie', text: 'Fritzi ist eine kleine Hexe. Sie ist neun Jahre alt und wohnt mit ihrem Raben Kolja in einem schiefen Haus am Waldrand. Fritzi wünscht sich nichts mehr als einen eigenen Besen, der richtig fliegt. Nur vor Gewittern hat sie große Angst, denn dann zittert das ganze Haus.',
    age: ['neun Jahre', ['sieben Jahre', 'zwölf Jahre']], wish: ['einen eigenen Besen, der fliegt', ['einen neuen Raben mit bunten Federn', 'ein Haus in der Stadt']], fear: ['vor Gewittern', ['vor ihrem Raben', 'vor dem Wald']] },
  { name: 'Ritter Rudi', pr: 'er', text: 'Ritter Rudi ist zehn Jahre alt und der jüngste Ritter auf der Burg. Er wünscht sich, einmal ein großes Turnier zu gewinnen. Doch niemand weiß: Rudi hat Angst vor Pferden. Darum übt er heimlich jeden Abend im Stall.',
    age: ['zehn Jahre', ['sechs Jahre', 'zwanzig Jahre']], wish: ['ein Turnier gewinnen', ['König über die ganze Burg werden', 'ein Schiff bauen']], fear: ['vor Pferden', ['vor Burgen', 'vor dem Abend']] },
  { name: 'Lotte', pr: 'sie', text: 'Lotte ist acht Jahre alt und lebt mit ihrer Mutter in einem Leuchtturm am Meer. Sie wünscht sich einen Hund, der mit ihr am Strand rennt. Angst hat Lotte nur vor tiefen Kellern, denn dort ist es dunkel und kalt.',
    age: ['acht Jahre', ['elf Jahre', 'fünf Jahre']], wish: ['einen Hund', ['ein Boot', 'eine Katze']], fear: ['vor tiefen Kellern', ['vor dem Meer', 'vor Hunden']] },
];

/* ---------------------------------------------------------------- G3-461 Leseinteressen */
const GENRES = ['Comics', 'Tierbücher', 'Abenteuer', 'Gedichte', 'Witzebücher', 'Märchen'];
const BOOKTIPS = [
  { kid: 'Ben mag Pferde und spannende Geschichten.', r: '„Die Pferdebande und der Sturm“', w: ['„Das große Kochbuch für Kinder“', '„Witze für die Pause“'] },
  { kid: 'Emma will wissen, wie Vulkane funktionieren.', r: '„Vulkane: Feuer aus der Erde“', w: ['„Prinzessin Lili tanzt“', '„Die Pferdebande und der Sturm“'] },
  { kid: 'Ali lacht gern und liest am liebsten kurze Sachen.', r: '„Witze für die Pause“', w: ['„Vulkane: Feuer aus der Erde“', '„Das Rätsel der alten Mühle“'] },
  { kid: 'Lena liebt Rätsel und Detektivgeschichten.', r: '„Das Rätsel der alten Mühle“', w: ['„Witze für die Pause“', '„Unser Gemüsegarten“'] },
  { kid: 'Tim will im Garten Möhren und Bohnen pflanzen.', r: '„Unser Gemüsegarten“', w: ['„Das Rätsel der alten Mühle“', '„Prinzessin Lili tanzt“'] },
  { kid: 'Sofia mag Märchen mit Prinzessinnen und Zauberei.', r: '„Prinzessin Lili tanzt“', w: ['„Unser Gemüsegarten“', '„Vulkane: Feuer aus der Erde“'] },
];

/* ---------------------------------------------------------------- G3-460 Vortrag */
const POSTURE = [
  ['Ich stehe fest mit beiden Füßen auf dem Boden.', 1], ['Ich schaue die Zuhörer an.', 1], ['Ich spreche laut und langsam.', 1],
  ['Vor dem Vortrag atme ich tief ein und aus.', 1], ['Nach einem Gedanken mache ich eine kleine Pause.', 1],
  ['Ich wippe beim Sprechen hin und her.', 0], ['Ich lese alles schnell vom Zettel ab.', 0], ['Ich schaue die ganze Zeit auf den Boden.', 0],
  ['Ich spreche leise in meine Hände.', 0], ['Ich halte den Zettel vor mein Gesicht.', 0],
];
const CUECARDS = [
  { topic: 'Der Igel', r: 'Igel – Wildtier – Stacheln – nachts aktiv – Winterschlaf', w: ['Der Igel ist ein Wildtier, das viele Stacheln hat und in der Nacht nach Futter sucht.', 'Mein Lieblingstier ist der Hund, weil er so lustig ist.'] },
  { topic: 'Die Feuerwehr', r: 'Feuerwehr – löschen – retten – Leiter – Notruf 112', w: ['Die Feuerwehr löscht Brände und rettet Menschen, und sie hat eine lange Leiter.', 'Gestern habe ich mit Oma einen Kuchen gebacken.'] },
  { topic: 'Der Löwenzahn', r: 'Löwenzahn – gelbe Blüte – Pusteblume – Samen fliegen', w: ['Der Löwenzahn hat eine gelbe Blüte, und später wird er zur Pusteblume.', 'Im Winter fahren wir gern Schlitten.'] },
];
const MEANS = [
  { q: 'Du willst zeigen, wie sich das Fell eines Schafes anfühlt.', r: 'echte Schafwolle zum Anfassen', w: ['eine Tonaufnahme vom Bauernhof', 'eine Zahlentabelle'] },
  { q: 'Du willst zeigen, wie eine Amsel singt.', r: 'eine Tonaufnahme zum Anhören', w: ['ein Stück Wolle zum Anfassen', 'eine Zahlentabelle'] },
  { q: 'Du willst zeigen, aus welchen Teilen eine Blüte besteht.', r: 'ein Plakat mit beschriftetem Bild', w: ['eine Tonaufnahme', 'ein Lied zum Mitsingen'] },
  { q: 'Du willst zeigen, wie ein Vulkan ausbricht.', r: 'ein kurzes Video', w: ['ein Stück Wolle zum Anfassen', 'eine Tonaufnahme'] },
  { q: 'Du willst die Größe von drei Tieren vergleichen.', r: 'ein Säulendiagramm', w: ['eine Tonaufnahme', 'ein Lied zum Mitsingen'] },
];

/* ---------------------------------------------------------------- G3-459 Handschrift */
const TOOLS = { blei: 'Bleistift', fuell: 'Füller', filz: 'dicker Filzstift', bunt: 'Buntstift' };
const TOOL_ITEMS = [
  { q: 'Du beschriftest ein Plakat, das man von weitem lesen soll.', r: 'filz', w: ['blei', 'fuell'] },
  { q: 'Du schreibst einen Entwurf, den du noch verbessern willst.', r: 'blei', w: ['filz', 'fuell'] },
  { q: 'Du schreibst einen Text sauber ins Heft.', r: 'fuell', w: ['filz', 'bunt'] },
  { q: 'Du malst ein Bild bunt aus.', r: 'bunt', w: ['fuell', 'filz'] },
];
const HABITS = [
  ['Ich halte den Stift locker mit drei Fingern.', 1], ['Meine Füße stehen beim Schreiben auf dem Boden.', 1], ['Vor dem Schreiben lockere ich meine Finger.', 1],
  ['Ich schiebe das Blatt so, dass meine Schreibhand frei ist.', 1],
  ['Ich drücke so fest, dass man die Schrift auf der Rückseite fühlt.', 0], ['Ich lege den Kopf beim Schreiben auf den Arm.', 0],
  ['Ich halte den Stift fest mit der ganzen Faust.', 0], ['Ich schreibe ganz schnell, auch wenn es niemand lesen kann.', 0],
];
const HW_SENT = ['Heute scheint die Sonne.', 'Wir lesen ein Buch.', 'Der Hund spielt im Garten.', 'Lena malt ein Bild.', 'Am Abend regnet es.', 'Tim baut eine Burg.'];
const HW_FAULT = { size: 'die Größe der Buchstaben', slant: 'die Lage der Wörter', gap: 'die Abstände zwischen den Wörtern', line: 'die Schrift auf der Linie' };
const SCRIPTS = [
  { q: 'eine Überschrift für ein Plakat, das alle von weitem lesen sollen', r: 'Großbuchstaben (Blockschrift)' },
  { q: 'die Beschriftung einer Skizze: Blüte, Stängel, Blatt', r: 'Druckschrift' },
  { q: 'Du übst die verbundene Schrift im Schreibheft.', r: 'Schreibschrift' },
  { q: 'die Namen auf den Pfeilen einer Zeichnung vom Käfer', r: 'Druckschrift' },
  { q: 'ein Wort, bei dem alle Buchstaben verbunden sein sollen', r: 'Schreibschrift' },
  { q: 'ein Schild für die Klassentür: Bitte leise!', r: 'Großbuchstaben (Blockschrift)' },
];

/* ---------------------------------------------------------------- G3-458 Wortspeicher und Cluster */
const STORE_CATS = ['Ort', 'Gefühl', 'spannendes Verb', 'Satzanfang'];
const STORE = [
  ['Höhle', 0], ['Dachboden', 0], ['Burgruine', 0], ['Keller', 0], ['Urwald', 0], ['Schiffswrack', 0],
  ['Angst', 1], ['Freude', 1], ['erschrocken', 1], ['erleichtert', 1], ['Wut', 1], ['aufgeregt', 1],
  ['schlich', 2], ['kroch', 2], ['flüsterte', 2], ['stürzte', 2], ['rannte', 2], ['kletterte', 2],
  ['Plötzlich', 3], ['Auf einmal', 3], ['Im letzten Moment', 3], ['Zum Glück', 3], ['Kaum war', 3], ['In diesem Augenblick', 3],
];
const CLUSTERS = [
  { w: 'Gewitter', in: ['Blitz', 'Donner', 'dunkle Wolken', 'Regen'], out: 'Sandburg' },
  { w: 'Geburtstag', in: ['Kuchen', 'Geschenke', 'Gäste', 'Kerzen'], out: 'Zahnarzt' },
  { w: 'Winter', in: ['Schnee', 'Schlitten', 'Handschuhe', 'Eis'], out: 'Badehose' },
  { w: 'Ritterburg', in: ['Turm', 'Zugbrücke', 'Rüstung', 'Burggraben'], out: 'Rakete' },
  { w: 'Zoo', in: ['Giraffe', 'Tierpfleger', 'Gehege', 'Fütterung'], out: 'Klassenzimmer' },
  { w: 'Meer', in: ['Wellen', 'Muscheln', 'Strand', 'Möwen'], out: 'Kamin' },
];
const HELP = { cluster: 'ein Cluster', speicher: 'ein Wortspeicher', plan: 'ein Schreibplan', check: 'eine Checkliste' };
const HELP_ITEMS = [
  { q: 'Du hast nur ein Reizwort und noch gar keine Ideen.', r: 'cluster', w: ['plan', 'check'] },
  { q: 'Du suchst spannende Wörter und Satzanfänge für deine Geschichte.', r: 'speicher', w: ['plan', 'check'] },
  { q: 'Du weißt, was passiert, aber nicht, in welcher Reihenfolge.', r: 'plan', w: ['speicher', 'cluster'] },
  { q: 'Du willst nach dem Schreiben prüfen, ob du an alles gedacht hast.', r: 'check', w: ['speicher', 'cluster'] },
];

/* ---------------------------------------------------------------- G3-457 Bittbrief */
const LETTER_PARTS = ['Anrede', 'Bitte', 'Begründung', 'Gruß'];
const LETTERS = [
  { to: 'Frau Becker', parts: ['Sehr geehrte Frau Becker,', 'wir möchten Sie bitten, dass wir in der Pause Bälle ausleihen dürfen.', 'Dann können wir mehr spielen und streiten nicht mehr um die zwei alten Bälle.', 'Mit freundlichen Grüßen – Ihre Klasse 3b'] },
  { to: 'Herrn Yilmaz', parts: ['Sehr geehrter Herr Yilmaz,', 'wir bitten Sie, dass unsere Klasse einen Schulgarten anlegen darf.', 'Wir möchten Gemüse pflanzen und lernen, wie es wächst.', 'Mit freundlichen Grüßen – Ihre Klasse 3a'] },
  { to: 'Frau Schulz', parts: ['Sehr geehrte Frau Schulz,', 'wir möchten Sie bitten, eine Lesestunde mit den Erstklässlern machen zu dürfen.', 'Wir können schon gut vorlesen, und die Kleinen freuen sich über Geschichten.', 'Mit freundlichen Grüßen – Ihre Klasse 3c'] },
];
const GREET = [
  { q: 'Wie beginnst du den Brief an die Schulleiterin Frau Becker?', r: 'Sehr geehrte Frau Becker,', w: ['Hallo Frau Becker, wie geht es dir denn so?', 'Hi Frau Becker, na?'] },
  { q: 'Wie beendest du den Brief an die Schulleiterin?', r: 'Mit freundlichen Grüßen', w: ['Tschüss und bis zum nächsten Mal, ihr Lieben!', 'Hau rein!'] },
  { q: 'Wie beginnst du den Brief an den Schulleiter Herrn Yilmaz?', r: 'Sehr geehrter Herr Yilmaz,', w: ['Hey Herr Yilmaz!', 'Hallo du,'] },
];
const ASK_OR_WHY = [
  ['Wir möchten Sie bitten, ein Klassenfest feiern zu dürfen.', 0], ['Dürfen wir bitte einen Ausflug in den Zoo machen?', 0], ['Wir bitten Sie um neue Bücher für die Leseecke.', 0],
  ['Dann lernen wir uns alle besser kennen.', 1], ['Wir wollen dort lernen, wie Tiere gepflegt werden.', 1], ['Die alten Bücher sind zerrissen und schon oft gelesen.', 1],
];

/* ---------------------------------------------------------------- G3-456 Textsorten */
const TEXTSORTEN = ['Erzählung', 'Bericht', 'Meinungstext'];
const EXCERPTS = [
  ['„Hilfe!“, rief Lina. Ihr Herz klopfte wie wild, als der Ast unter ihr knackte.', 0],
  ['Plötzlich hörten die Kinder ein Kratzen hinter der Tür. „Wer ist da?“, flüsterte Tom.', 0],
  ['Am Dienstag, dem 12. März, besuchte die Klasse 3b die Feuerwache. Ein Feuerwehrmann zeigte das Löschfahrzeug.', 1],
  ['Am Freitag um 10 Uhr fiel auf dem Schulhof ein Ast von der Linde. Niemand wurde verletzt.', 1],
  ['Ich finde, wir sollten jeden Tag eine bewegte Pause haben, weil wir danach besser lernen.', 2],
  ['Meiner Meinung nach brauchen wir mehr Bänke auf dem Schulhof, weil viele Kinder in der Pause sitzen möchten.', 2],
];
const FEATURES = [
  ['Der Text hat wörtliche Rede und einen spannenden Höhepunkt.', 0],
  ['Der Text erzählt, wie sich die Figuren fühlen, und macht neugierig.', 0],
  ['Der Text sagt genau, wann, wo, wer und was passiert ist.', 1],
  ['Der Text ist sachlich und erzählt ohne Gefühle, was geschehen ist.', 1],
  ['Der Text sagt, was jemand denkt, und begründet es mit „weil“.', 2],
  ['Der Text endet mit einem Satz wie: „Deshalb sollten wir …“', 2],
];

/* ---------------------------------------------------------------- G3-455 Fabel als Comic */
// panels: [what the picture shows, the bubble, who, 'sagt' | 'denkt', two lines the named figure would not say there].
// Every bubble stands word for word in the text (level 2 asks "Wer sagt oder denkt das?" only with quotes from the text);
// no wrong line is a line of the same figure (fix round 2026-12-17: a wrong bubble fitted the fox as well).
const FABLES = [
  { title: 'Der Löwe und die Maus', moral: 'Auch die Kleinen können den Großen helfen.',
    text: 'Ein Löwe schlief im Gras. Eine kleine Maus lief über seine Nase. Der Löwe fing sie und wollte sie fressen. „Lass mich frei! Vielleicht kann ich dir einmal helfen“, bat die Maus. Der Löwe lachte: „Du kleine Maus willst mir helfen?“ Dann ließ er sie laufen. Einige Tage später fing sich der Löwe in einem Netz. „Hilfe! Ich komme nicht mehr frei!“, brüllte er. Die Maus hörte ihn, kam und zernagte die Seile. „Siehst du, auch eine kleine Maus kann helfen“, sagte sie.',
    panels: [
      ['Der Löwe fängt die Maus.', 'Lass mich frei! Vielleicht kann ich dir einmal helfen.', 'die Maus', 'sagt', ['Du kleine Maus willst mir helfen?', 'Gleich fresse ich dich auf!']],
      ['Der Löwe lacht und lässt die Maus laufen.', 'Du kleine Maus willst mir helfen?', 'der Löwe', 'sagt', ['Lass mich frei! Vielleicht kann ich dir einmal helfen.', 'Danke, dass du mich gerettet hast, liebe Maus!']],
      ['Der Löwe hängt im Netz fest.', 'Hilfe! Ich komme nicht mehr frei!', 'der Löwe', 'sagt', ['Siehst du, auch eine kleine Maus kann helfen.', 'Ich bin so klein, ich kann nicht helfen.']],
      ['Die Maus zernagt die Seile.', 'Siehst du, auch eine kleine Maus kann helfen.', 'die Maus', 'sagt', ['Hilfe! Ich komme nicht mehr frei!', 'Du kleine Maus willst mir helfen?']]] },
  { title: 'Der Fuchs und der Rabe', moral: 'Glaube nicht jedem, der dir schmeichelt.',
    text: 'Ein Rabe saß mit einem Stück Käse auf einem Ast. „Kraaa!“, rief er stolz. Ein Fuchs sah ihn und wollte den Käse haben. „Was bist du für ein schöner Vogel!“, rief er. „Wenn deine Stimme so schön ist wie deine Federn, bist du der König der Vögel.“ Der Rabe wollte zeigen, wie schön er singt, und öffnete den Schnabel. Da fiel der Käse herunter. „Oh nein, mein Käse!“, krächzte der Rabe. Der Fuchs schnappte den Käse und lachte: „Glaube nicht jedem, der dir schmeichelt!“',
    panels: [
      ['Der Rabe sitzt mit dem Käse auf dem Ast.', 'Kraaa!', 'der Rabe', 'sagt', ['Was bist du für ein schöner Vogel!', 'Glaube nicht jedem, der dir schmeichelt!']],
      ['Der Fuchs lobt den Raben.', 'Was bist du für ein schöner Vogel!', 'der Fuchs', 'sagt', ['Oh nein, mein Käse!', 'Kraaa!']],
      ['Der Rabe singt, und der Käse fällt herunter.', 'Oh nein, mein Käse!', 'der Rabe', 'sagt', ['Was bist du für ein schöner Vogel!', 'Glaube nicht jedem, der dir schmeichelt!']],
      ['Der Fuchs schnappt den Käse und lacht.', 'Glaube nicht jedem, der dir schmeichelt!', 'der Fuchs', 'sagt', ['Oh nein, mein Käse!', 'Kraaa!']]] },
  { title: 'Der Hase und die Schildkröte', moral: 'Wer nicht aufgibt, kommt auch langsam ans Ziel.',
    text: 'Der Hase lachte über die Schildkröte: „Du bist aber langsam!“ „Lass uns um die Wette laufen“, sagte die Schildkröte. Der Hase rannte los und war bald weit vorn. „Ich habe viel Zeit“, dachte er und legte sich unter einen Baum. Dort schlief er ein. Die Schildkröte ging weiter, Schritt für Schritt, ohne Pause. Als der Hase aufwachte, war sie schon am Ziel. „Langsam, aber ohne Pause, komme ich auch ans Ziel“, sagte sie.',
    panels: [
      ['Der Hase lacht über die Schildkröte.', 'Du bist aber langsam!', 'der Hase', 'sagt', ['Lass uns um die Wette laufen!', 'Langsam, aber ohne Pause, komme ich auch ans Ziel.']],
      ['Die Schildkröte will ein Wettrennen.', 'Lass uns um die Wette laufen!', 'die Schildkröte', 'sagt', ['Du bist aber langsam!', 'Ich habe viel Zeit.']],
      ['Der Hase legt sich unter einen Baum.', 'Ich habe viel Zeit.', 'der Hase', 'denkt', ['Lass uns um die Wette laufen!', 'Langsam, aber ohne Pause, komme ich auch ans Ziel.']],
      ['Die Schildkröte ist am Ziel.', 'Langsam, aber ohne Pause, komme ich auch ans Ziel.', 'die Schildkröte', 'sagt', ['Du bist aber langsam!', 'Ich habe viel Zeit.']]] },
  { title: 'Die Stadtmaus und die Feldmaus', moral: 'Lieber wenig in Ruhe als viel in Angst.',
    text: 'Die Stadtmaus besuchte die Feldmaus auf dem Land. „Hier gibt es ja nur Körner!“, sagte die Stadtmaus. „Komm mit in die Stadt, da gibt es Kuchen und Käse!“ In der Stadt aßen sie in einer großen Küche. Da kam die Katze! Die Mäuse rannten in ein Loch und zitterten vor Angst. „Ich gehe wieder nach Hause“, sagte die Feldmaus. „Lieber esse ich Körner in Ruhe als Kuchen in Angst.“',
    panels: [
      ['Die Stadtmaus besucht die Feldmaus auf dem Land.', 'Hier gibt es ja nur Körner!', 'die Stadtmaus', 'sagt', ['Lieber esse ich Körner in Ruhe als Kuchen in Angst.', 'Hier auf dem Land ist es am schönsten!']],
      ['Die Stadtmaus lädt die Feldmaus ein.', 'Komm mit in die Stadt, da gibt es Kuchen und Käse!', 'die Stadtmaus', 'sagt', ['Lieber esse ich Körner in Ruhe als Kuchen in Angst.', 'Hier auf dem Land ist es am schönsten!']],
      ['Nach dem Schreck mit der Katze will die Feldmaus heim.', 'Ich gehe wieder nach Hause.', 'die Feldmaus', 'sagt', ['Komm mit in die Stadt, da gibt es Kuchen und Käse!', 'Hier gibt es ja nur Körner!']],
      ['Die Feldmaus sagt, was ihr wichtiger ist.', 'Lieber esse ich Körner in Ruhe als Kuchen in Angst.', 'die Feldmaus', 'sagt', ['Komm mit in die Stadt, da gibt es Kuchen und Käse!', 'Hier gibt es ja nur Körner!']]] },
  { title: 'Die Grille und die Ameise', moral: 'Wer vorsorgt, hat in der Not genug.',
    text: 'Den ganzen Sommer lang sammelte die Ameise Körner für den Winter. Die Grille saß in der Sonne und spielte auf ihrer Geige. „Warum arbeitest du so viel?“, fragte sie. „Ich sammle Vorräte für den Winter“, sagte die Ameise. Als der Winter kam, lag Schnee auf den Feldern. „Ich habe nichts zu essen!“, rief die Grille und klopfte bei der Ameise an. „Was hast du im Sommer gemacht?“, fragte die Ameise. „Ich habe Musik gemacht“, sagte die Grille. Die Ameise gab ihr etwas ab und sagte: „Denk im nächsten Sommer an den Winter!“',
    panels: [
      ['Die Grille spielt Geige in der Sonne.', 'Warum arbeitest du so viel?', 'die Grille', 'sagt', ['Ich sammle Vorräte für den Winter.', 'Denk im nächsten Sommer an den Winter!']],
      ['Die Ameise sammelt Körner.', 'Ich sammle Vorräte für den Winter.', 'die Ameise', 'sagt', ['Warum arbeitest du so viel?', 'Ich habe Musik gemacht.']],
      ['Die Grille friert im Schnee.', 'Ich habe nichts zu essen!', 'die Grille', 'sagt', ['Ich sammle Vorräte für den Winter.', 'Denk im nächsten Sommer an den Winter!']],
      ['Die Ameise teilt ihre Körner.', 'Denk im nächsten Sommer an den Winter!', 'die Ameise', 'sagt', ['Ich habe nichts zu essen!', 'Ich habe Musik gemacht.']]] },
];
const COMIC_DIFF = [
  { q: 'Was zeigt dir der Comic, was im Text nicht so genau steht?', r: 'wie die Tiere aussehen und schauen', w: ['wie die Fabel heißt', 'welche Tiere in der Geschichte vorkommen'] },
  { q: 'Wie zeigt der Comic, was eine Figur sagt?', r: 'mit einer Sprechblase', w: ['mit einer Überschrift', 'mit einer Seitenzahl'] },
];

/* ---------------------------------------------------------------- G3-454 Quatschwörter */
const NONCE = ['flumpf', 'schnorp', 'quabb', 'mipp', 'bralf', 'plurk', 'grompf', 'glorf', 'knimm', 'wupp', 'drulm', 'fnork'];
// frames: N (noun signals: article + capital), V (verb: personal ending after a pronoun / name), A (adjective: comparison, between article and noun)
const QW_FRAMES = [
  ['N', 'Der {W} schläft im Garten.'], ['N', 'Ich sehe einen kleinen {W}.'], ['N', 'Der {W} liegt auf dem Tisch.'], ['N', 'Mein {W} ist sehr lustig.'],
  ['V', 'Wir {w}en jeden Morgen im Hof.'], ['V', 'Lena {w}t schon wieder.'], ['V', 'Du {w}st sehr schnell.'], ['V', 'Die Kinder {w}en im Garten.'],
  ['A', 'Die Suppe ist heute {w}er als gestern.'], ['A', 'Das ist der {w}ste Hund der Stadt.'], ['A', 'Mein Bruder ist noch {w}er als ich.'], ['A', 'Wir haben einen {w}en Ball.'],
];
const QW_SIGNAL = { N: 'Artikel davor, großer Anfangsbuchstabe', V: 'passende Endung zur Person (wir …en, sie …t)', A: 'Vergleichsform (…er als, am …sten) oder zwischen Artikel und Nomen' };

/* ---------------------------------------------------------------- G3-453 Zeitstufen */
// verb: [infinitive, ich-present, ich-past, wir-present, wir-past, er-present, er-past]
const VERBS = [
  ['spielen', 'spiele', 'spielte', 'spielen', 'spielten', 'spielt', 'spielte'],
  ['malen', 'male', 'malte', 'malen', 'malten', 'malt', 'malte'],
  ['bauen', 'baue', 'baute', 'bauen', 'bauten', 'baut', 'baute'],
  ['lachen', 'lache', 'lachte', 'lachen', 'lachten', 'lacht', 'lachte'],
  ['kaufen', 'kaufe', 'kaufte', 'kaufen', 'kauften', 'kauft', 'kaufte'],
  ['laufen', 'laufe', 'lief', 'laufen', 'liefen', 'läuft', 'lief'],
  ['schwimmen', 'schwimme', 'schwamm', 'schwimmen', 'schwammen', 'schwimmt', 'schwamm'],
  ['lesen', 'lese', 'las', 'lesen', 'lasen', 'liest', 'las'],
  ['singen', 'singe', 'sang', 'singen', 'sangen', 'singt', 'sang'],
  ['schreiben', 'schreibe', 'schrieb', 'schreiben', 'schrieben', 'schreibt', 'schrieb'],
  ['fahren', 'fahre', 'fuhr', 'fahren', 'fuhren', 'fährt', 'fuhr'],
  ['essen', 'esse', 'aß', 'essen', 'aßen', 'isst', 'aß'],
];
// the rest of each verb's sentence (the object / place)
const VERB_REST = { spielen: 'im Hof Fußball', malen: 'ein großes Bild', bauen: 'eine Sandburg', lachen: 'über den Clown', kaufen: 'frische Brötchen', laufen: 'zur Schule', schwimmen: 'im See', lesen: 'ein spannendes Buch', singen: 'ein Lied', schreiben: 'einen Brief', fahren: 'mit dem Rad', essen: 'einen Apfel' };
const TIME_PAST = ['Gestern', 'Vorgestern', 'Letzte Woche', 'Am Sonntag'];
const TIME_NOW = ['Jetzt', 'Gerade', 'Im Moment'];

/* ---------------------------------------------------------------- G3-452 Endungen */
const REG_VERBS = ['spiel', 'mal', 'lach', 'bau', 'hüpf', 'koch', 'such', 'hol', 'lern', 'hör', 'kauf', 'sing', 'trink', 'spring', 'schreib'];
const VERB_OBJ = { spiel: 'im Garten', mal: 'ein Bild', lach: 'laut', bau: 'eine Höhle', hüpf: 'über die Pfütze', koch: 'eine Suppe', such: 'den Schlüssel', hol: 'die Zeitung', lern: 'ein Gedicht', hör: 'Musik', kauf: 'Brot', sing: 'ein Lied', trink: 'Tee', spring: 'über den Bach', schreib: 'eine Karte' };
const SUBJ = [['Ich', 'e'], ['Du', 'st'], ['Lena', 't'], ['Opa', 't'], ['Wir', 'en'], ['Ihr', 't'], ['Die Kinder', 'en']];
// nouns with gender for the article words
const NOUNS_G = [['Ball', 'm'], ['Hund', 'm'], ['Stift', 'm'], ['Garten', 'm'], ['Katze', 'f'], ['Tasche', 'f'], ['Puppe', 'f'], ['Mütze', 'f'], ['Fahrrad', 'n'], ['Buch', 'n'], ['Haus', 'n'], ['Bild', 'n']];
const ART_STEMS = ['mein', 'dein', 'kein', 'dies', 'jen'];
const ADJ = ['neu', 'rot', 'klein', 'groß', 'alt', 'bunt'];

/* ---------------------------------------------------------------- G3-451 Satzarten */
const SATZARTEN = ['Aussagesatz', 'Fragesatz', 'Ausrufesatz', 'Aufforderungssatz'];
const SATZ = [
  ['Der Zug fährt um acht Uhr ab', 0, '.'], ['Meine Schwester spielt Geige', 0, '.'], ['Im Herbst fallen die Blätter', 0, '.'], ['Unser Hund heißt Bello', 0, '.'],
  ['Wann fährt der Zug ab', 1, '?'], ['Spielst du heute mit mir', 1, '?'], ['Wo liegt mein Schal', 1, '?'], ['Hast du deine Hausaufgaben gemacht', 1, '?'],
  ['Das ist aber eine riesige Torte', 2, '!'], ['Au, das tut weh', 2, '!'], ['Hurra, wir haben gewonnen', 2, '!'], ['Oh, was für ein schöner Regenbogen', 2, '!'],
  ['Schließ bitte die Tür', 3, '!'], ['Komm sofort her', 3, '!'], ['Räum bitte dein Zimmer auf', 3, '!'], ['Gib mir den Ball', 3, '!'],
];
// level 3: statements with an action for du, so a question and a command can be made of them (fix round 2026-12-17)
const SATZ_DU = ['Du machst das Fenster zu', 'Du gibst mir den Ball', 'Du räumst die Bücher ins Regal', 'Du liest mir die Geschichte vor', 'Du gießt die Blumen', 'Du hängst deine Jacke auf'];
const WIRKUNG = ['etwas mitteilen', 'etwas wissen wollen', 'ein Gefühl zeigen', 'jemanden zu etwas auffordern'];

/* ---------------------------------------------------------------- G3-450 Wortbausteine */
// parts and the index of the stem
const BAUSTEINE = [
  [['un', 'freund', 'lich'], 1], [['Ent', 'deck', 'ung'], 1], [['Ver', 'pack', 'ung'], 1], [['Be', 'wohn', 'er'], 1],
  [['Ver', 'käuf', 'er', 'in'], 1], [['un', 'auf', 'merk', 'sam'], 2], [['Mit', 'spiel', 'er'], 1], [['Er', 'fahr', 'ung'], 1],
  [['un', 'glück', 'lich'], 1], [['Lehr', 'er', 'in'], 0], [['Frei', 'heit'], 0], [['Fahr', 'er', 'in'], 0],
  [['Be', 'such', 'er'], 1], [['un', 'ehr', 'lich'], 1], [['Ver', 'kehr', 's', 'schild'], -1],
].filter(([, i]) => i >= 0);
// a stem and three builds: only the first is a German word
const BUILDS = [
  ['freund', 'unfreundlich', ['verfreundung', 'entfreundsam']], ['spiel', 'Mitspieler', ['Entspielheit', 'unspiellung']],
  ['fahr', 'Erfahrung', ['Unfahrlich', 'Befahrsam']], ['pack', 'Verpackung', ['Unpacklich', 'Mitpackheit']],
  ['glück', 'unglücklich', ['verglückung', 'beglücksam']], ['wohn', 'Bewohner', ['Unwohnung', 'Entwohnheit']],
  ['merk', 'aufmerksam', ['vermerkheit', 'entmerklich']], ['deck', 'Entdeckung', ['Undecklich', 'Mitdeckheit']],
];
const PREFIXES = ['un', 'ver', 'ent', 'be', 'mit', 'er', 'auf', 'vor', 'ab', 'ge', 'zer'];
const SUFFIXES = ['ung', 'er', 'in', 'lich', 'sam', 'ig', 'heit', 'keit', 'ei', 'schaft', 'los', 'bar', 'nis'];

/* ---------------------------------------------------------------- G3-449 Zusammengesetzte Nomen */
// [Bestimmungswort shown, its kind N|V|A, Grundwort, Grundwort gender, compound]
const COMPOUNDS = [
  ['Haus', 'N', 'Tür', 'f', 'Haustür'], ['schreiben', 'V', 'Tisch', 'm', 'Schreibtisch'], ['rot', 'A', 'Kohl', 'm', 'Rotkohl'],
  ['waschen', 'V', 'Maschine', 'f', 'Waschmaschine'], ['fahren', 'V', 'Rad', 'n', 'Fahrrad'], ['klein', 'A', 'Stadt', 'f', 'Kleinstadt'],
  ['Schnee', 'N', 'Mann', 'm', 'Schneemann'], ['Apfel', 'N', 'Baum', 'm', 'Apfelbaum'], ['Hand', 'N', 'Schuh', 'm', 'Handschuh'],
  ['spielen', 'V', 'Platz', 'm', 'Spielplatz'], ['hoch', 'A', 'Haus', 'n', 'Hochhaus'], ['backen', 'V', 'Ofen', 'm', 'Backofen'],
  ['Zahn', 'N', 'Bürste', 'f', 'Zahnbürste'], ['groß', 'A', 'Mutter', 'f', 'Großmutter'], ['baden', 'V', 'Hose', 'f', 'Badehose'],
  ['Gold', 'N', 'Fisch', 'm', 'Goldfisch'], ['lesen', 'V', 'Buch', 'n', 'Lesebuch'], ['Tisch', 'N', 'Tennis', 'n', 'Tischtennis'],
  ['süß', 'A', 'Wasser', 'n', 'Süßwasser'], ['Winter', 'N', 'Jacke', 'f', 'Winterjacke'],
];

/* ---------------------------------------------------------------- G3-448 Verlängern */
// [short form with _, the letter(s), the long form, kind] ; options for the gap: the pair
const LENGTHEN = [
  ['Ra_', 'd', 'Räder', 'N'], ['Hun_', 'd', 'Hunde', 'N'], ['Wal_', 'd', 'Wälder', 'N'], ['Kin_', 'd', 'Kinder', 'N'], ['Bil_', 'd', 'Bilder', 'N'],
  ['Bro_', 't', 'Brote', 'N'], ['Hu_', 't', 'Hüte', 'N'], ['Zel_', 't', 'Zelte', 'N'], ['Hem_', 'd', 'Hemden', 'N'],
  ['Die_', 'b', 'Diebe', 'N'], ['Kor_', 'b', 'Körbe', 'N'], ['Kal_', 'b', 'Kälber', 'N'], ['Sie_', 'b', 'Siebe', 'N'],
  ['Zu_', 'g', 'Züge', 'N'], ['Ber_', 'g', 'Berge', 'N'], ['We_', 'g', 'Wege', 'N'], ['Zwer_', 'g', 'Zwerge', 'N'], ['Ta_', 'g', 'Tage', 'N'],
  ['Schran_', 'k', 'Schränke', 'N'], ['Ban_', 'k', 'Bänke', 'N'], ['Wer_', 'k', 'Werke', 'N'],
  ['kal_', 't', 'kälter', 'A'], ['wil_', 'd', 'wilder', 'A'], ['gel_', 'b', 'gelber', 'A'], ['lie_', 'b', 'lieber', 'A'], ['klu_', 'g', 'klüger', 'A'],
  ['star_', 'k', 'stärker', 'A'], ['run_', 'd', 'runder', 'A'], ['bun_', 't', 'bunter', 'A'],
  ['Ba_', 'll', 'Bälle', 'D'], ['Ar_', 'm', 'Arme', 'D', 'mm'], ['Ta_', 'l', 'Täler', 'D', 'll'], ['Schwa_', 'n', 'Schwäne', 'D', 'nn'], ['Wa_', 'l', 'Wale', 'D', 'll'], ['Fe_', 'll', 'Felle', 'D'], ['Ka_', 'mm', 'Kämme', 'D'], ['Be_', 'tt', 'Betten', 'D'], ['Schi_', 'ff', 'Schiffe', 'D'], ['Sta_', 'll', 'Ställe', 'D'],
];
// a wrong spelling that is itself a word (Werg, Rat) or a name is never shown as the error (fix round 2026-12-17)
const REAL_ERR = ['Rat', 'Werg', 'Bang', 'Walt', 'Hunt'];
const PAIR = { d: 't', t: 'd', b: 'p', g: 'k', k: 'g', ll: 'l', mm: 'm', tt: 't', ff: 'f' };

/* ---------------------------------------------------------------- G3-447 kurzer oder langer Vokal */
const VOWEL_WORDS = [['Mutter', 'k'], ['Sonne', 'k'], ['Hütte', 'k'], ['Kissen', 'k'], ['Teller', 'k'], ['Wasser', 'k'], ['Puppe', 'k'], ['Mitte', 'k'],
  ['Biene', 'l'], ['Wiese', 'l'], ['Brief', 'l'], ['Spiegel', 'l'], ['Riese', 'l'], ['Ziege', 'l'], ['Fliege', 'l'], ['Miete', 'l']];
const DOUBLE_GAP = [['Mu_er', 'tt', 't'], ['So_e', 'nn', 'n'], ['Te_er', 'll', 'l'], ['Pu_e', 'pp', 'p'], ['Bu_er', 'tt', 't'], ['Ki_en', 'ss', 's'], ['Ha_en', 'f', 'ff'], ['Ho_e', 's', 'ss'], ['Do_e', 's', 'ss'], ['Ro_ine', 's', 'ss'], ['Toma_e', 't', 'tt'], ['Bri_e', 'll', 'l']];
const IE_GAP = [['W_se', 'ie', 'i'], ['Br_f', 'ie', 'i'], ['R_se', 'ie', 'i'], ['Sp_gel', 'ie', 'i'], ['Z_ge', 'ie', 'i'], ['Fl_ge', 'ie', 'i'], ['K_ssen', 'i', 'ie'], ['M_tte', 'i', 'ie'], ['K_ste', 'i', 'ie'], ['F_sch', 'i', 'ie'], ['K_nd', 'i', 'ie'], ['W_nter', 'i', 'ie']];
const VOWEL_PAIRS = [
  { p: ['Mitte', 'Miete'], s: [['Der Ball liegt in der ___ des Feldes.', 0], ['Die ___ für die Wohnung ist hoch.', 1]] },
  { p: ['Schiff', 'schief'], s: [['Das ___ fährt über das Meer.', 0], ['Das Bild hängt ___ an der Wand.', 1]] },
  { p: ['still', 'Stiel'], s: [['Sei bitte ganz ___.', 0], ['Der Apfel hat einen langen ___.', 1]] },
  { p: ['Hütte', 'Hüte'], s: [['Im Wald steht eine kleine ___.', 0], ['Opa hat drei bunte ___.', 1]] },
  { p: ['offen', 'Ofen'], s: [['Die Tür steht weit ___.', 0], ['Der Kuchen backt im ___.', 1]] },
  { p: ['Stall', 'Stahl'], s: [['Die Kühe stehen im ___.', 0], ['Die Brücke ist aus ___.', 1]] },
  { p: ['Kamm', 'kam'], s: [['Ich kämme mich mit dem ___.', 0], ['Gestern ___ Oma zu Besuch.', 1]] },
  { p: ['Bett', 'Beet'], s: [['Abends gehe ich ins ___.', 0], ['Im ___ wachsen Möhren.', 1]] },
];

/* ---------------------------------------------------------------- G3-446 Wortstamm */
const FAMILIES = [
  { stem: 'fahren', fam: ['Fahrer', 'Fahrrad', 'Fähre', 'Fahrt'], odd: 'Farbe', keys: ['fahr', 'fähr'] },
  { stem: 'backen', fam: ['Bäcker', 'Bäckerei', 'Backofen', 'gebacken'], odd: 'Becken', keys: ['back', 'bäck'] },
  { stem: 'Haus', fam: ['Häuser', 'Haustür', 'häuslich', 'Hausaufgabe'], odd: 'Haufen', keys: ['haus', 'häus'] },
  { stem: 'kalt', fam: ['Kälte', 'kälter', 'erkälten', 'eiskalt'], odd: 'Kelle', keys: ['kalt', 'kält'] },
  { stem: 'schlafen', fam: ['Schlaf', 'schläfrig', 'Schlafanzug', 'einschlafen'], odd: 'Schlange', keys: ['schlaf', 'schläf'] },
  { stem: 'Hand', fam: ['Hände', 'Handschuh', 'handlich', 'Handtuch'], odd: 'Hund', keys: ['hand', 'händ'] },
  { stem: 'Wald', fam: ['Wälder', 'Waldweg', 'Waldtier', 'Regenwald'], odd: 'Welt', keys: ['wald', 'wäld'] },
  { stem: 'lang', fam: ['länger', 'Länge', 'verlängern', 'entlang'], odd: 'Lunge', keys: ['lang', 'läng'] },
];
// a word with ä / äu and the related word that shows a / au
const E_WORDS = [['B_tt', 'e', 'ä'], ['F_ld', 'e', 'ä'], ['H_md', 'e', 'ä'], ['W_lt', 'e', 'ä'], ['N_ster', 'e', 'ä'], ['H_ft', 'e', 'ä'], ['L_te', 'eu', 'äu'], ['Fr_nd', 'eu', 'äu'], ['Kr_z', 'eu', 'äu'], ['h_te', 'eu', 'äu'], ['F_er', 'eu', 'äu'], ['n_n', 'eu', 'äu']];
const UMLAUT = [['F_hre', 'ä', 'fahren'], ['B_cker', 'ä', 'backen'], ['H_user', 'äu', 'Haus'], ['K_lte', 'ä', 'kalt'], ['W_lder', 'ä', 'Wald'], ['L_nge', 'ä', 'lang'],
  ['H_nde', 'ä', 'Hand'], ['B_me', 'äu', 'Baum'], ['R_ber', 'äu', 'rauben'], ['Tr_me', 'äu', 'Traum'], ['Gl_ser', 'ä', 'Glas'], ['Bl_tter', 'ä', 'Blatt'], ['M_se', 'äu', 'Maus'], ['N_chte', 'ä', 'Nacht']];

/* ---------------------------------------------------------------- G3-445 Trennen */
const HYPH2 = ['Kat-ze', 'Mit-te', 'Ho-se', 'Blu-me', 'Lam-pe', 'Gar-ten', 'Wol-ke', 'Son-ne', 'But-ter', 'En-te', 'Tan-te', 'Kas-se', 'Ta-sche', 'Kir-sche', 'Ap-fel', 'He-xe', 'Na-se', 'Ro-se'];
const HYPH_CK = ['di-cke', 'Zu-cker', 'Brü-cke', 'Schne-cke', 'De-cke', 'So-cke', 'Glo-cke', 'Fens-ter', 'Kis-te', 'Pfüt-ze', 'Kat-zen', 'Müt-ze', 'Kas-ten', 'Schwes-ter'];
const HYPH3 = ['Ba-na-ne', 'To-ma-te', 'Scho-ko-la-de', 'Erd-bee-re', 'Kar-tof-fel', 'Schmet-ter-ling', 'Ba-na-nen', 'Me-lo-ne', 'Re-gen-bo-gen', 'Mar-me-la-de', 'Ka-rot-te', 'Pa-pa-gei'];

/* ---------------------------------------------------------------- G3-444 Kartei und Abschreiben */
const COPY_STEPS = ['Ich lese den Satz genau.', 'Ich merke mir einen Teil des Satzes.', 'Ich decke den Satz ab.', 'Ich schreibe den Teil auswendig auf.', 'Ich vergleiche Wort für Wort mit dem Satz.'];
const STORY_TITLES = ['Ein verrückter Tag im Zoo', 'Das Geheimnis im Keller', 'Die Reise mit dem Heißluftballon', 'Der verschwundene Schlüssel', 'Die Nacht im Museum', 'Ein Tag als Riese'];
const COPY_SENT = ['Im Herbst fallen die bunten Blätter von den Bäumen.', 'Am Abend fährt Opa mit dem Fahrrad nach Hause.', 'Die Kinder spielen auf der Wiese mit dem Ball.', 'Meine Schwester liest gern spannende Bücher.', 'Der Bäcker backt am Morgen frische Brötchen.', 'Im Winter bauen wir einen großen Schneemann.'];
// a copied word with one mistake (the mistake a child makes when it does not look again)
const COPY_ERR = { 'Blätter': 'Bletter', 'fährt': 'färt', 'Fahrrad': 'Farrad', 'spielen': 'spieln', 'Wiese': 'Wise', 'Schwester': 'Schwesta', 'spannende': 'spanende', 'Bücher': 'Bücha', 'Bäcker': 'Bäker', 'frische': 'frisch', 'Brötchen': 'Brötschen', 'Schneemann': 'Schneman', 'Bäumen': 'Beumen', 'großen': 'grosen', 'Herbst': 'Herpst', 'fallen': 'falen', 'bunten': 'bunden', 'Die': 'Di', 'Abend': 'Abent', 'Opa': 'Oppa', 'Kinder': 'Kinda', 'auf': 'auff', 'Ball': 'Bal', 'Meine': 'Maine', 'liest': 'list', 'gern': 'gärn', 'Der': 'Dea', 'backt': 'backd', 'am': 'amm', 'Morgen': 'Morgn', 'Winter': 'Winta', 'bauen': 'baun', 'wir': 'wier', 'einen': 'einnen', 'Im': 'Imm', 'Am': 'Amm', 'den': 'denn', 'von': 'fon' };
const CARD_WORDS = ['Fahrrad', 'Straße', 'Zwerg', 'Bäume', 'Schiff', 'Vogel', 'Brief', 'Zimmer', 'fliegen', 'nämlich', 'Kälte', 'Berg'];
const NAMES = ['Ben', 'Mia', 'Ali', 'Lena', 'Tim', 'Emma', 'Finn', 'Sofia', 'Paul', 'Lina', 'Jonas', 'Mila'];
// Klasse-3 learning words with ONE tricky spot each, by strategy: s schwingen, v verlängern, a ableiten, m merken
const STRATEGY_WORDS3 = [['Tomate', 's'], ['Schokolade', 's'], ['Banane', 's'], ['Limonade', 's'], ['Gurke', 's'], ['Rakete', 's'],
  ['Zwerg', 'v'], ['Korb', 'v'], ['Wald', 'v'], ['Weg', 'v'], ['gelb', 'v'], ['rund', 'v'],
  ['Räder', 'a'], ['Bäume', 'a'], ['Gläser', 'a'], ['Häuser', 'a'], ['Wälder', 'a'], ['Mäuse', 'a'],
  ['Vogel', 'm'], ['Vater', 'm'], ['Uhr', 'm'], ['Zahn', 'm'], ['Boot', 'm'], ['Meer', 'm']];
const STRATEGIES = { s: 'schwingen', v: 'verlängern', a: 'ableiten', m: 'merken' };

module.exports = { SATZ_DU, REAL_ERR,
  SEARCH_WORDS, HITS, SOURCES, TWO_SOURCES, DEV, DEV_NAME, DEVICES, SHOWS, STRAT, STRAT_ITEMS, HAKT, HAKT_ITEMS, DETECTIVE, STORIES,
  DIALECT, REGISTER, SITUATIONS_REG, NOISES, MOOD, ROLES, GENRES, BOOKTIPS, POSTURE, CUECARDS, MEANS, TOOLS, TOOL_ITEMS, HABITS,
  HW_SENT, HW_FAULT, SCRIPTS, STORE_CATS, STORE, CLUSTERS, HELP, HELP_ITEMS, LETTER_PARTS, LETTERS, GREET, ASK_OR_WHY, TEXTSORTEN,
  EXCERPTS, FEATURES, FABLES, COMIC_DIFF, NONCE, QW_FRAMES, QW_SIGNAL, VERBS, VERB_REST, TIME_PAST, TIME_NOW, REG_VERBS, VERB_OBJ,
  SUBJ, NOUNS_G, ART_STEMS, ADJ, SATZARTEN, SATZ, WIRKUNG, BAUSTEINE, BUILDS, PREFIXES, SUFFIXES, COMPOUNDS, LENGTHEN, PAIR,
  VOWEL_WORDS, VOWEL_PAIRS, DOUBLE_GAP, IE_GAP, E_WORDS, STORY_TITLES, FAMILIES, UMLAUT, HYPH2, HYPH_CK, HYPH3, COPY_STEPS, COPY_SENT, COPY_ERR, CARD_WORDS, NAMES,
  STRATEGY_WORDS3, STRATEGIES,
};
