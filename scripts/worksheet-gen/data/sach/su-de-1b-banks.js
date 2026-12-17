/**
 * Batch DE-SU-B (German Sachunterricht Klasse 1 additions, G5c, 2026-12-16): the German bank entries of the bank-driven
 * English types (the curr-en batches tx1, tx2, tx3, tx5, tx7b) made German for the Klasse-1 Sachunterricht year, and of
 * their German-only twins. Each entry has the SHAPE of the English entry (data/curr-en/<batch>.js), so the factory builds
 * the German page from it unchanged (types/_shared/su-de-k-german.js puts it in the factory's bank for one German build).
 * Pictures are the English entry's library pictures unless a note says why one was changed or dropped.
 * German as a Grundschule writes it in Klasse 1 (du-form to the child, short sentences; the teacher reads aloud early in
 * the year). Facts as in Germany: Notruf 112, Vorwahl and Rufnummer, Apotheke and Rezept, Schulsozialarbeit, Hausmeister.
 * `lines` names the German Lehrplan lines of the Stunde (frontend/content/units/lists/de-sachunterricht-add.json).
 */
'use strict';
const L = (codes) => `Lehrplanbezug (Bayern HSU, NRW SU, Sachsen SU): ${codes.split(' ').join(', ')}.`;

/* ================================================================ tx1 (data/curr-en/tx1.js) */
const TX1 = {
  /* G1-837 Voneinander lernen. Changed: «learning English» -> «lernt noch Deutsch»; the names German school names. */
  'G1-837': {
    lines: L('SU.1-2.1.1.2 HSU1/2.1.1.4'),
    teach: 'Alle Kinder lernen auf ihre eigene Weise. Manche brauchen mehr Zeit, lesen langsam, tragen eine Brille oder ein Hörgerät, sitzen im Rollstuhl oder lernen noch Deutsch. Wir behandeln alle mit Respekt: geduldig, freundlich und hilfsbereit sein, alle mitmachen lassen, nie auslachen. Vor dem Helfen fragen. Fehler gehören zum Lernen: wer einen Fehler macht, darf es noch einmal versuchen.',
    learn: { title: 'Alle lernen anders', lines: ['Manche Kinder brauchen mehr Zeit, tragen ein Hörgerät, sitzen im Rollstuhl oder lernen noch Deutsch.', 'Sei geduldig, freundlich und hilfsbereit. Lache nie jemanden aus. Aus Fehlern lernen wir.'] },
    sort: { free: true, cols: ['hilft', 'tut weh'], lead: 'Kreise bei jeder Karte „hilft“ oder „tut weh“ ein.', cards: [
      ['Du wartest geduldig, bis Ali fertig gelesen hat.', 0],
      ['Du fragst: „Soll ich dir helfen?“', 0],
      ['Du rückst deinen Stuhl, damit Sams Rollstuhl Platz hat.', 0],
      ['Du nimmst Noah in deine Mannschaft, obwohl er langsam liest.', 0],
      ['Du schaust Eli an und sprichst deutlich, damit er dich hört.', 0],
      ['Du zeigst Rosa, die noch Deutsch lernt, wo wir uns aufstellen.', 0],
      ['Du sagst: „Guter Versuch!“', 0],
      ['Du lachst, als Mia ein Wort falsch liest.', 1],
      ['Du sagst: „Mach schneller, du bist so langsam!“', 1],
      ['Du machst nach, wie Lena spricht, damit andere lachen.', 1],
      ['Du sagst: „Du darfst nicht mitspielen, du lernst zu langsam.“', 1],
      ['Du flüsterst und zeigst auf den Jungen mit dem Hörgerät.', 1],
    ] },
    choose: { ask: 'Was hilft?', items: [
      ['Ava braucht mehr Zeit für ihre Matheaufgaben.', 'Ich arbeite leise, damit sie nachdenken kann.', 'Ich sage ihr, dass sie zu langsam ist.', 'Ich nehme ihr Blatt und mache es für sie fertig.'],
      ['Kai lernt noch Deutsch. Er kennt das Wort „Kleber“ nicht.', 'Ich zeige auf den Kleber und sage das Wort.', 'Ich lache, weil er das Wort nicht kennt.', 'Ich sage, er soll jemand anderen fragen.'],
      ['Zoe sitzt im Rollstuhl und will Fangen spielen.', 'Wir ändern das Spiel, damit alle mitspielen können.', 'Ich sage ihr, sie soll nur zuschauen.', 'Wir laufen weg und spielen ohne sie.'],
      ['Omar liest ein Wort falsch vor.', 'Ich warte und lasse ihn es noch einmal versuchen.', 'Ich rufe das Wort, bevor er es lesen kann.', 'Ich lache mit meinen Freunden.'],
      ['Ben trägt heute zum ersten Mal eine Brille.', 'Ich sage „Hallo, Ben!“ wie an jedem Tag.', 'Ich lache über seine Brille.', 'Ich starre den ganzen Tag auf seine Brille.'],
    ] },
    write: { frames: [
      { prompt: 'Alle lernen anders. Wie kannst du einem Kind aus deiner Klasse helfen?', accept: 'jede geduldige, freundliche oder einladende Hilfe' },
      { prompt: 'Was kannst du einem Kind sagen, das noch lesen lernt?', accept: 'freundliche, geduldige Worte („Lass dir Zeit.“ „Guter Versuch!“ „Wollen wir zusammen lesen?“)' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:2', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },
  /* G2-815 Zwei Vertrauenspersonen. Changed: 911 -> 112; the US phone-format question dropped (a German number has no
   * one right grouping) and replaced by «Wo wartest du?»; the US school nurse, counselor and principal -> Klassenlehrerin,
   * Schulsozialarbeiterin, Trainerin, Nachbarin; the safety card says 112. */
  'G2-815': {
    lines: L('SU.2.2.s1 SU.1-2.2.3.2 HSU1/2.1.1.5'),
    teach: 'Vertrauenspersonen sind Erwachsene, die ein Kind beschützen und ihm helfen. Manche gehören zur Familie, andere nicht, zum Beispiel die Klassenlehrerin, die Schulsozialarbeiterin, die Trainerin im Verein, eine Nachbarin, die die Familie gut kennt, oder Verwandte. Ein Sicherheitsplan nennt zwei Vertrauenspersonen, die nicht beim Kind wohnen, und wie das Kind sie erreicht. Eine Vertrauensperson verlangt nie, dass ein Kind vor seiner Familie ein Geheimnis hat. Die 112 wird nur im Notfall gewählt. Der Plan wird zu Hause mit den Eltern ausgefüllt.',
    note: 'Den Sicherheitsplan füllen die Eltern mit dem Kind zu Hause aus; geben Sie ihn mit einem kurzen Brief mit. Kein Kind muss in der Klasse Namen oder Nummern nennen.',
    learn: { title: 'Meine zwei Vertrauenspersonen', lines: ['Vertrauenspersonen außerhalb deiner Familie können die Lehrerin, die Schulsozialarbeiterin, die Trainerin oder eine Nachbarin sein, die deine Familie gut kennt.', 'Merke dir zwei und ihre Telefonnummern. Eine Vertrauensperson verlangt nie ein Geheimnis, das dir Bauchweh macht. Die 112 rufst du nur im Notfall an.'] },
    sort: { cols: ['kann eine Vertrauensperson sein', 'keine Vertrauensperson'], lead: 'Kreise bei jeder Karte eine Antwort ein.', cards: [
      ['meine Klassenlehrerin', 0],
      ['die Schulsozialarbeiterin', 0],
      ['meine Trainerin im Fußballverein', 0],
      ['die Schulleiterin', 0],
      ['eine Nachbarin, die meine Familie gut kennt', 0],
      ['meine Patentante', 0],
      ['ein Mann, den ich im Internet kennengelernt habe', 1],
      ['ein fremder Mensch im Supermarkt', 1],
      ['jemand, der mir in einem Spiel Nachrichten schreibt', 1],
      ['ein Erwachsener, der will, dass ich vor meiner Familie Geheimnisse habe', 1],
      ['jemand, der mir Süßigkeiten gibt, damit ich ins Auto steige', 1],
    ] },
    choose: { items: [
      { s: 'Wann rufst du die 112 an?', q: 'Kreuze die beste Antwort an.', right: 'wenn jemand schwer verletzt ist oder es brennt', wrong: ['wenn mir langweilig ist', 'wenn ich ein Spielzeug nicht finde'] },
      { s: 'Ein Erwachsener sagt: „Erzähl deiner Familie nichts von unseren Gesprächen.“', q: 'Ist das eine Vertrauensperson?', right: 'Nein. Ich sage es meinen Eltern oder meiner Lehrerin.', wrong: ['Ja, weil der Erwachsene nett ist.'] },
      { s: 'Deine Mutter holt dich nicht pünktlich von der Schule ab.', q: 'Zu wem kannst du gehen?', right: 'zu meiner Lehrerin oder ins Sekretariat', wrong: ['zu einem Fremden auf dem Parkplatz', 'zu niemandem: ich gehe allein nach Hause'] },
      { s: 'Du hast dich im Freibad verlaufen und findest deine Familie nicht.', q: 'Wen fragst du?', right: 'den Bademeister an der Aufsicht', wrong: ['einen Mann, der mir ein Eis schenken will', 'niemanden: ich suche allein auf dem Parkplatz'] },
    ] },
    card: { title: 'Mein Sicherheitsplan (mit den Eltern ausfüllen)', accept: 'Namen und Nummern von zwei echten Vertrauenspersonen, zu Hause mit den Eltern ausgefüllt', fields: ['Vertrauensperson 1 (wohnt nicht bei mir):', 'Telefonnummer:', 'Vertrauensperson 2 (wohnt nicht bei mir):', 'Telefonnummer:'], fixed: ['Im Notfall: 112 anrufen.'] },
    plan: { 1: ['learn', 'sort:2', 'card'], 2: ['sort:3', 'card'], 3: ['sort:2', 'choose:1', 'card'] },
  },
  /* G1-833 Wie viel Zucker steckt darin? Changed: corn syrup -> Glukosesirup; US «lemonade» dropped (in Germany a
   * Limonade is the fizzy drink: the can is «Limo»); «plain milk» -> «Milch (ohne Geschmack)». */
  'G1-833': {
    lines: L('HSU1/2.2.1.5 SU.2.1.s2'),
    teach: 'Zugesetzter Zucker wird beim Herstellen in ein Essen oder Getränk gegeben: Zucker, Sirup (Glukosesirup), Honig oder Traubenzucker. Cola, Limo, Bonbons, Kekse, Kuchen, Eis und süße Getränke haben viel davon. Obst, Gemüse, Milch ohne Geschmack und Wasser haben keinen zugesetzten Zucker (Obst und Milch haben eigenen Zucker). Zu viel Zucker schadet den Zähnen und der Gesundheit. Auf der Zutatenliste stehen dann die Wörter Zucker, Sirup, Honig oder Traubenzucker.',
    learn: { title: 'Zugesetzter Zucker', lines: ['Zugesetzter Zucker kommt beim Herstellen in ein Essen oder Getränk. Cola, Bonbons und Kekse haben viel davon.', 'Obst, Gemüse, Milch und Wasser haben keinen zugesetzten Zucker. Auf der Packung suchst du die Wörter Zucker, Sirup, Honig und Traubenzucker.'], pic: 'At the Supermarket/soda' },
    sort: { cols: ['Zucker zugesetzt', 'kein Zucker zugesetzt'], lead: 'Kreise bei jedem Bild eine Antwort ein.', cards: [
      ['Cola', 0, 'At the Supermarket/soda'],
      ['ein Bonbon', 0, 'At the Supermarket/candy'],
      ['eine Tafel Schokolade', 0, 'At the Supermarket/chocolate_bar'],
      ['ein Donut', 0, 'desserts and sweets/donut'],
      ['ein Lutscher', 0, 'desserts and sweets/lollipop'],
      ['ein Milchshake', 0, 'desserts and sweets/milkshake'],
      ['Wasser', 1, 'At the Supermarket/water'],
      ['Milch', 1, 'At the Supermarket/milk'],
      ['ein Apfel', 1, 'fruits/apple'],
      ['eine Banane', 1, 'fruits/banana'],
      ['eine Möhre', 1, 'vegetables/carrot'],
      ['Brokkoli', 1, 'vegetables/broccoli'],
      ['Eier', 1, 'At the Supermarket/egg'],
      ['eine Erdbeere', 1, 'fruits/strawberry'],
    ] },
    sort2: { cols: ['Zucker zugesetzt', 'kein Zucker zugesetzt'], lead: 'Lies jede Zutatenliste. Suche Zucker, Sirup, Honig oder Traubenzucker. Kreise ein.', cards: [
      ['Zutaten: Mais, Zucker, Salz', 0],
      ['Zutaten: Milch, Zucker, Kakao', 0],
      ['Zutaten: Wasser, Glukosesirup, Zitronensaft', 0],
      ['Zutaten: Joghurt, Honig', 0],
      ['Zutaten: Mehl, Zucker, Butter, Eier', 0],
      ['Zutaten: Haferflocken, Zucker, Rosinen', 0],
      ['Zutaten: Äpfel', 1],
      ['Zutaten: Haferflocken', 1],
      ['Zutaten: Erdnüsse, Salz', 1],
      ['Zutaten: Tomaten, Wasser, Salz', 1],
      ['Zutaten: Reis, Wasser', 1],
      ['Zutaten: Milch', 1],
    ] },
    write: { frames: [
      { prompt: 'Nenne ein Getränk und einen Snack ohne zugesetzten Zucker.', accept: 'ein Getränk ohne zugesetzten Zucker (Wasser, Milch, ungesüßter Tee) und ein Snack ohne zugesetzten Zucker (Obst, Gemüse, Brot)' },
      { prompt: 'Welche Wörter auf der Packung zeigen zugesetzten Zucker?', accept: 'ein Zucker-Wort: Zucker, Sirup, Glukosesirup, Honig, Traubenzucker (Dextrose)' },
    ] },
    plan: { 1: ['learn', 'sort:5'], 2: ['learn', 'sort:3', 'sort2:3'], 3: ['sort2:5', 'write'] },
  },
  /* G1-835 Wut und Stress. Changed: «school counselor» -> Schulsozialarbeit; «line leader» -> Klassendienst; soccer ->
   * Fußballspiel; the names stay short and common in German classes. */
  'G1-835': {
    lines: L('HSU1/2.2.2.2 SU.1.1.s1'),
    teach: 'Wenn ein Gefühl sehr groß ist (Wut, Angst, Ärger), wird der Körper angespannt, und man kann kaum klar denken. Darum zuerst den Körper beruhigen: stehen bleiben, langsam atmen, bis fünf zählen, dann nachdenken. Schöne Aufregung kribbelt im Bauch (ein Geburtstag, ein Wettlauf, ein neues Geschwisterchen). Schwerer Kummer fühlt sich schwer an, zum Beispiel wenn ein Haustier stirbt oder ein Freund wegzieht; Zeichen können Bauchweh, schlechter Schlaf, viel Weinen oder keine Lust zum Spielen sein. Dann einem Erwachsenen Bescheid sagen, dem man vertraut.',
    note: 'Ein Kind erlebt vielleicht gerade einen Verlust. Kinder erzählen nur, wenn sie wollen. Wenn ein Kind sehr belastet wirkt, sprechen Sie mit der Schulsozialarbeit oder den Eltern.',
    learn: { title: 'Große Gefühle und Stress', lines: ['Wenn ein Gefühl sehr groß ist, kann man schlecht denken. Bleib stehen, atme langsam und zähle bis fünf. Dann denk nach.', 'Schöne Aufregung kribbelt im Bauch, wie vor dem Geburtstag. Schwerer Kummer fühlt sich schwer an, wie wenn ein Haustier stirbt. Bauchweh, schlechter Schlaf und viel Weinen können Zeichen sein. Sag es einem Erwachsenen.'] },
    sort: { free: true, cols: ['schöne Aufregung', 'schwerer Kummer'], lead: 'Kreise bei jeder Karte „schöne Aufregung“ oder „schwerer Kummer“ ein.', cards: [
      ['Deine Geburtstagsfeier fängt in einer Stunde an.', 0],
      ['Gleich fährst du endlich Achterbahn.', 0],
      ['Heute kommt dein neues Geschwisterchen nach Hause.', 0],
      ['Morgen fährt deine Klasse in den Zoo.', 0],
      ['Gleich packst du ein großes Geschenk aus.', 0],
      ['Heute hast du deinen ersten Klassendienst.', 0],
      ['Dein Hund ist letzte Woche gestorben.', 1],
      ['Dein bester Freund ist weit weggezogen.', 1],
      ['Opa ist sehr krank und liegt im Krankenhaus.', 1],
      ['Du hast dein liebstes Kuscheltier verloren.', 1],
      ['Das Klassentier ist gestorben.', 1],
    ] },
    choose: { items: [
      { s: 'Lena ist so wütend, dass ihr Gesicht heiß ist und sie die Fäuste ballt.', q: 'Was soll sie zuerst tun?', right: 'Stehen bleiben und langsam, tief atmen.', wrong: ['Das erste Kind anschreien, das sie sieht.', 'Ihren Stift durch die Klasse werfen.'] },
      { s: 'Leo ärgert sich so über das verlorene Spiel, dass er nicht denken kann.', q: 'Warum kann Leo schlecht denken?', right: 'Seine großen Gefühle sind im Weg.', wrong: ['Er braucht eine neue Brille.', 'Das Spiel hatte keine Regeln.'] },
      { s: 'Seit ihre Oma gestorben ist, hat Sam Bauchweh und kann nicht schlafen.', q: 'Was sind das Bauchweh und der schlechte Schlaf?', right: 'Zeichen von schwerem Kummer', wrong: ['Zeichen von schöner Aufregung', 'Zeichen, dass Sam faul ist'] },
      { s: 'Nina ist jeden Tag traurig, seit ihre Freundin weggezogen ist.', q: 'Was soll Nina tun?', right: 'Einem Erwachsenen, dem sie vertraut, sagen, wie es ihr geht.', wrong: ['Das traurige Gefühl für sich behalten.', 'Nie mehr mit jemandem in der Pause spielen.'] },
      { s: 'Max hat vor seinem ersten Fußballspiel Kribbeln im Bauch. Er freut sich.', q: 'Was für ein Gefühl ist das?', right: 'schöne Aufregung', wrong: ['schwerer Kummer', 'eine Erkältung'] },
      { s: 'Ana hat so viel Angst vor dem Gewitter, dass sie nicht weiß, was sie tun soll.', q: 'Was hilft ihr, wieder zu denken?', right: 'Langsam atmen und bis fünf zählen.', wrong: ['In das Gewitter hinauslaufen.', 'Sich verstecken und niemandem etwas sagen.'] },
    ] },
    write: { frames: [
      { prompt: 'Ich habe ein großes Gefühl. Was mache ich zuerst? Was mache ich danach?', accept: 'zuerst etwas, das beruhigt (stehen bleiben, atmen, zählen), danach ein sinnvoller nächster Schritt' },
      { prompt: 'Wem kann ich es sagen, wenn ich schweren Kummer habe?', accept: 'jeder Erwachsene, dem das Kind vertraut (Eltern, Lehrerin, Schulsozialarbeiterin)' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:2', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },
  /* G1-836 Freunde finden und Streit lösen. Changed: «cookie» -> Brezel; recess -> Pause. */
  'G1-836': {
    lines: L('HSU1/2.1.1.1 SU.1.1.s1'),
    teach: 'Einen Freund finden: Hallo sagen, fragen, ob man mitspielen darf, teilen und sich abwechseln. Eine Freundschaft halten: freundlich sein, zuhören, helfen und sich entschuldigen. Wenn Freunde streiten, suchen sie einen fairen Weg: teilen, sich abwechseln, darüber reden (jedes Kind sagt, wie es sich fühlt, und hört zu), erst das eine, dann das andere Spiel spielen, oder einen Erwachsenen holen, wenn jemand verletzt ist. Spielen Sie nach dem Blatt einen Streit zu zweit nach.',
    learn: { title: 'Freunde', lines: ['Einen Freund finden: Hallo sagen, fragen, ob du mitspielen darfst, teilen und dich abwechseln. Eine Freundschaft halten: freundlich sein, zuhören und helfen.', 'Wenn Freunde streiten, suchen sie einen fairen Weg: teilen, sich abwechseln, darüber reden oder einen Erwachsenen holen.'] },
    sort: { free: true, cols: ['tut der Freundschaft gut', 'schadet der Freundschaft'], lead: 'Kreise bei jeder Karte eine Antwort ein.', cards: [
      ['Du fragst: „Darf ich mitspielen?“', 0],
      ['Du hörst zu, wenn deine Freundin erzählt.', 0],
      ['Du hilfst einem Freund, die Bücher aufzuheben.', 0],
      ['Ihr wechselt euch an der Schaukel ab.', 0],
      ['Du entschuldigst dich, wenn du jemanden anrempelst.', 0],
      ['Du teilst deine Buntstifte.', 0],
      ['Du behältst den Ball die ganze Pause für dich.', 1],
      ['Du sagst: „Du darfst hier nicht sitzen.“', 1],
      ['Du machst dich über das Bild deiner Freundin lustig.', 1],
      ['Ihr spielt immer nur dein Spiel, nie das Spiel deines Freundes.', 1],
      ['Du erzählst allen, was dein Freund falsch gemacht hat.', 1],
    ] },
    choose: { ask: 'Was ist ein fairer Weg?', items: [
      ['Zwei Kinder wollen beide den roten Buntstift.', 'Erst malt das eine Kind, dann das andere.', 'Den Stift schnappen und weglaufen.', 'Ihn zerbrechen, damit ihn keiner hat.'],
      ['Eva und Tom wollen beide zuerst rutschen.', 'Jetzt rutscht Eva, beim nächsten Mal Tom.', 'Schubsen, um zuerst oben zu sein.', 'Weinen und schreien, bis Tom aufgibt.'],
      ['Ben ist traurig, weil Kim gesagt hat, sein Turm ist hässlich.', 'Ben sagt Kim, wie er sich fühlt.', 'Ben wirft Kims Turm um.', 'Ben redet nie wieder mit Kim.'],
      ['Zwei Freunde wollen verschiedene Spiele spielen.', 'Erst das eine Spiel, dann das andere spielen.', 'Allein spielen und sauer bleiben.', 'Dem anderen sagen, er soll weggehen.'],
      ['Ein Freund hat dich beim Streiten geschlagen.', 'Einen Erwachsenen holen.', 'Fester zurückschlagen.', 'Es für dich behalten und nicht mehr mit ihm reden.'],
      ['Lin und Jo wollen beide die letzte Brezel.', 'Die Brezel in zwei Hälften brechen.', 'Sie zuerst schnappen.', 'Sie für später in der Tasche verstecken.'],
    ] },
    write: { frames: [
      { prompt: 'Schreibe einen Streit, den Freunde haben können. Wie lösen sie ihn?', accept: 'ein echter oder ausgedachter Streit und ein fairer Weg, ihn zu lösen' },
      { prompt: 'Wie bleibt ihr Freunde? Schreibe zwei Dinge.', accept: 'zwei Wege, eine Freundschaft zu halten (freundlich sein, zuhören, helfen, teilen, abwechseln, sich entschuldigen)' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:2', 'choose:2'], 3: ['sort:2', 'choose:2', 'write'] },
  },
  /* G1-838 Spaß, Ärgern oder Mobbing? Changed: the school's bullying procedure -> das Vorgehen der Schule (Schulsozialarbeit). */
  'G1-838': {
    sensitive: true,
    lines: L('HSU1/2.1.1.2 SU.1.1.s1'),
    teach: 'Spaß ist, wenn alle lachen. Ärgern kann wehtun, auch wenn es als Spaß gemeint ist: wenn man sieht, dass es wehtut, hört man auf und entschuldigt sich. Mobbing ist absichtlich gemein, immer wieder, und das Kind kann es nicht allein beenden. Mobbing tut dem gemobbten Kind weh (traurig, ängstlich, allein, will nicht mehr in die Schule); das Kind, das mobbt, bekommt Ärger und verliert Freunde. Was hilft: nicht mitmachen, das Kind mitspielen lassen, zu ihm halten, einem Erwachsenen Bescheid sagen.',
    note: 'Nutzen Sie nur die Namen auf den Karten; kein Kind soll ein anderes Kind aus der Klasse nennen. Wenn ein Kind von Mobbing erzählt, danken Sie ihm und gehen Sie vor, wie es an Ihrer Schule vereinbart ist (zum Beispiel mit der Schulsozialarbeit).',
    learn: { title: 'Ist das Mobbing?', lines: ['Spaß ist, wenn alle lachen. Ärgern kann wehtun, auch als Spaß: wenn es wehtut, hör auf und entschuldige dich.', 'Mobbing ist absichtlich gemein, immer wieder. Das gemobbte Kind ist traurig, hat Angst und fühlt sich allein. Das Kind, das mobbt, bekommt Ärger und verliert Freunde.', 'Wenn du gemobbt wirst oder Mobbing siehst, sag es einem Erwachsenen. Das ist richtig so.'] },
    sort: { cols: ['Spaß', 'Ärgern', 'Mobbing'], lead: 'Kreise bei jeder Karte „Spaß“, „Ärgern“ oder „Mobbing“ ein.', cards: [
      ['Zwei Freunde schneiden sich lustige Grimassen, und beide lachen.', 0],
      ['Kim erzählt einen Witz, und ihre Freunde lachen mit ihr.', 0],
      ['Sam und Ben spielen Fangen, und beide haben Spaß.', 0],
      ['Zwei Freundinnen laufen um die Wette und lachen dabei.', 0],
      ['Jakob lacht einmal über Ellas neue Frisur. Ella ist traurig, und Jakob entschuldigt sich.', 1],
      ['Luisa ruft Max beim Wettlauf einmal „Schnecke“, und er guckt böse.', 1],
      ['Nils lacht einmal über Idas Socken und hört auf, als sie sagt: „Nicht lustig.“', 1],
      ['Jeden Tag nimmt Paul Ana ihr Pausenbrot weg und sagt, sie darf es nicht verraten.', 2],
      ['Eine Gruppe sagt Kai jeden Tag, dass er nicht bei ihnen sitzen darf.', 2],
      ['Seit Wochen beschimpft Mia Lee, auch wenn er sagt, sie soll aufhören.', 2],
      ['In jeder Pause schubst Tim denselben kleinen Jungen von der Rutsche.', 2],
    ] },
    choose: { items: [
      { s: 'Jeden Tag in der Pause lassen Kinder Kai nicht mitspielen und beschimpfen ihn.', q: 'Wie fühlt sich Kai vielleicht?', right: 'traurig, ängstlich und allein', wrong: ['stolz und glücklich', 'ruhig und sicher'] },
      { s: 'Max wird jeden Tag ausgelacht.', q: 'Was kann Lena tun?', right: 'Max zum Spielen holen und einem Erwachsenen Bescheid sagen.', wrong: ['Auch über Max lachen.', 'So tun, als hätte sie nichts gesehen.'] },
      { s: 'Du siehst, wie ein Kind immer wieder beschimpft wird.', q: 'Was hilft gegen Mobbing?', right: 'Der Lehrerin Bescheid sagen und zu dem Kind halten.', wrong: ['Mitlachen, damit ich dazugehöre.', 'Weggehen und niemandem etwas sagen.'] },
      { s: 'Ein neues Kind darf bei keinem Spiel mitmachen.', q: 'Was hilft gegen Mobbing?', right: 'Das Kind einladen, mit mir zu spielen.', wrong: ['Das Kind auch nicht mitspielen lassen.', 'Den anderen sagen, sie sollen nicht mit ihm spielen.'] },
      { s: 'Du hast etwas gesagt, das deiner Freundin wehgetan hat.', q: 'Was sollst du tun?', right: 'Mich entschuldigen und aufhören.', wrong: ['Es noch einmal lauter sagen.', '„War nur Spaß“ sagen und weitermachen.'] },
    ] },
    write: { frames: [
      { prompt: 'Schreibe auf, wie du helfen kannst, Mobbing zu stoppen.', accept: 'ein Weg gegen Mobbing (nicht mitmachen, mitspielen lassen, zu dem Kind halten, einem Erwachsenen Bescheid sagen)' },
      { prompt: 'Was ist bei Mobbing anders als beim Spielen? Schreibe mit deinen Worten.', accept: 'Mobbing ist absichtlich gemein, immer wieder, und das Kind kann es nicht beenden; Spielen macht allen Spaß' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:1'], 3: ['sort:2', 'choose:2', 'write'] },
  },
  /* G1-840 Sicher oder gefährlich? Changed: the US gun lesson becomes the German «gefährliche Fundsache» lesson (a knife,
   * a syringe, a lighter, a weapon: stop, do not touch, go away, tell): the same four steps; the US crossing guard ->
   * Schülerlotse; the pool lifeguard -> Bademeister. No dangerous thing is drawn. */
  'G1-840': {
    sensitive: true,
    lines: L('SU.1-2.2.5.1 HSU1/2.2.1.3'),
    teach: 'Ein sicherer Ort hat Erwachsene in der Nähe, die aufpassen, Regeln, die schützen, und nichts, was ein Kind schwer verletzen kann. Ein gefährlicher Ort hat Gefahren und keinen Erwachsenen, der aufpasst (tiefes Wasser, eine stark befahrene Straße, ein kochender Topf, herumliegende Medikamente). Die Regel für die Kinder: Wer etwas Gefährliches findet, zum Beispiel ein Messer, eine Spritze, ein Feuerzeug oder eine Waffe, sagt sich: Stopp! Nicht anfassen. Weggehen. Sofort einem Erwachsenen Bescheid sagen.',
    note: 'Sprechen Sie ruhig über die Gefahren: es kommt auf die vier Schritte an (stehen bleiben, nicht anfassen, weggehen, einem Erwachsenen Bescheid sagen). Wenn ein Kind von einer gefährlichen Lage zu Hause erzählt, gehen Sie vor, wie es an Ihrer Schule vereinbart ist.',
    learn: { title: 'Sichere und gefährliche Orte', lines: ['An einem sicheren Ort passen Erwachsene auf, es gibt Regeln, und nichts kann dich schwer verletzen.', 'Wenn du ein Messer, eine Spritze, ein Feuerzeug, Tabletten oder Glasscherben findest: Stopp! Nicht anfassen. Weggehen. Einem Erwachsenen Bescheid sagen.'] },
    sort: { free: true, cols: ['sicher', 'gefährlich'], lead: 'Ist der Ort sicher oder gefährlich? Kreise ein.', cards: [
      ['eine Klasse, in der die Lehrerin aufpasst', 0],
      ['ein Spielplatz mit Zaun und einem Erwachsenen in der Nähe', 0],
      ['eine Bücherei, in der die Bibliothekarin am Tisch sitzt', 0],
      ['ein Fußballplatz beim Training mit der Trainerin', 0],
      ['ein Zebrastreifen mit Schülerlotsen', 0],
      ['ein Schwimmbecken ohne Bademeister und ohne Erwachsene', 1],
      ['eine stark befahrene Straße ohne Ampel und ohne Zebrastreifen', 1],
      ['eine Küche mit einem kochenden Topf, und kein Erwachsener ist da', 1],
      ['ein Zimmer, in dem Tabletten auf einem niedrigen Tisch liegen', 1],
      ['ein leeres Haus mit kaputten Fenstern', 1],
      ['eine Baustelle ohne Bauarbeiter, am Abend', 1],
    ] },
    order: { lists: [{ head: 'Du findest etwas Gefährliches. Was machst du?', steps: ['Stopp!', 'Nicht anfassen.', 'Weggehen.', 'Einem Erwachsenen Bescheid sagen.'] }] },
    choose: { ask: 'Was sollst du tun?', items: [
      ['Bei einem Freund findest du in einer Schublade bunte Tabletten.', 'Nicht anfassen. Einem Erwachsenen Bescheid sagen.', 'Eine probieren, weil sie wie Bonbons aussehen.', 'Sie mit dem Freund genau anschauen.'],
      ['Ein Freund zeigt dir ein Messer, das er gefunden hat, und will damit spielen.', 'Nein sagen, weggehen und einem Erwachsenen Bescheid sagen.', 'Damit spielen, aber vorsichtig.', 'Es geheim halten, damit er keinen Ärger bekommt.'],
      ['Im Sandkasten liegt eine Spritze.', 'Nicht anfassen und der Lehrerin Bescheid sagen.', 'Sie aufheben und ins Haus bringen.', 'Sie mit Sand zudecken.'],
      ['Auf dem Schulhof liegt ein Feuerzeug.', 'Liegen lassen und der Aufsicht Bescheid sagen.', 'Es ausprobieren.', 'Es in die Tasche stecken.'],
    ] },
    write: { frames: [
      { prompt: 'Nenne einen gefährlichen Ort. Warum ist er gefährlich?', rows: 3, accept: 'ein gefährlicher Ort und ein richtiger Grund' },
      { prompt: 'Was macht einen Ort sicher? Schreibe zwei Dinge.', rows: 3, accept: 'zwei richtige Zeichen: Erwachsene in der Nähe, die aufpassen, Regeln, nichts, was schwer verletzen kann' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'order'], 3: ['sort:3', 'choose:1', 'write'] },
  },
  /* G1-841 Medikamente nur von Erwachsenen. Changed: US OTC/prescription -> rezeptfrei / mit Rezept as in Germany (no
   * medicine on a supermarket shelf except lozenges; the Rezept from the Ärztin, the Apotheke); no vape, beer or tobacco
   * picture; the school nurse -> Eltern / Ärztin. */
  'G1-841': {
    sensitive: true,
    lines: L('SU.1-2.2.5.1 SU.1-2.4.6'),
    teach: 'Manche Medikamente gibt es ohne Rezept, zum Beispiel Hustenbonbons oder Halstabletten. Andere gibt es nur mit Rezept: die Ärztin schreibt es auf, und die Apotheke gibt das Medikament heraus. Medikamente nimmt ein Kind nur von den Eltern oder einer anderen vertrauten erwachsenen Person, und nur seine eigenen. Alkohol, Zigaretten und E-Zigaretten, Putzmittel (Reiniger, Chlor) schaden dem Körper: weggehen, nicht anfassen, nicht probieren, einem Erwachsenen Bescheid sagen.',
    note: 'Besprechen Sie: eine Medikamentenflasche öffnet ein Kind nie allein. Wenn ein Kind von einer gefährlichen Lage zu Hause erzählt, gehen Sie vor, wie es an Ihrer Schule vereinbart ist.',
    learn: { title: 'Medikamente und gefährliche Stoffe', lines: ['Manche Medikamente gibt es ohne Rezept. Für andere schreibt die Ärztin ein Rezept, und die Apotheke gibt sie heraus. Nimm Medikamente nur von deinen Eltern oder der Ärztin.', 'Alkohol, Zigaretten und Putzmittel schaden dem Körper. Geh weg und sag es einem Erwachsenen.'], pic: 'hospital/medicine' },
    sort: { cols: ['ohne Rezept', 'mit Rezept'], lead: 'Kreise bei jedem Medikament eine Antwort ein.', cards: [
      ['Hustenbonbons aus dem Supermarkt', 0],
      ['Halstabletten aus dem Regal in der Drogerie', 0],
      ['eine Wundsalbe aus der Drogerie', 0],
      ['ein Erkältungsbad aus dem Supermarkt', 0],
      ['ein Medikament, das die Ärztin gegen die Ohrenentzündung aufschreibt', 1],
      ['ein Asthmaspray, das der Arzt für Ben aufschreibt', 1],
      ['Tabletten, für die Papa einen Zettel von der Ärztin in die Apotheke bringt', 1],
      ['ein Saft, den die Apotheke erst mit dem Zettel von der Ärztin herausgibt', 1],
    ] },
    sort2: { cols: ['sicher', 'nicht sicher'], lead: 'Kreise bei jeder Karte „sicher“ oder „nicht sicher“ ein.', cards: [
      ['Ich nehme das Medikament, das mir meine Mutter gibt.', 0],
      ['Ich nehme das Medikament, das mir die Ärztin in der Praxis gibt.', 0],
      ['Ich gehe aus einem Zimmer, in dem geraucht wird.', 0],
      ['Ich sage einem Erwachsenen, dass ich Tabletten gefunden habe.', 0],
      ['Ich nehme das Medikament von meinem Freund.', 1],
      ['Ich trinke aus einer Flasche unter der Spüle.', 1],
      ['Ich atme den Dampf von einer E-Zigarette ein.', 1],
      ['Ich probiere das Bier von einem Erwachsenen.', 1],
      ['Ich trinke aus einer Flasche, die ich nicht kenne.', 1],
      ['Ich esse Tabletten, die wie Bonbons aussehen.', 1],
    ] },
    write: { frames: [
      { prompt: 'Ich finde Tabletten oder eine E-Zigarette. Was tue ich?', accept: 'stehen bleiben, nicht anfassen, weggehen und einem Erwachsenen Bescheid sagen (jede Formulierung)' },
      { prompt: 'Wer darf mir Medikamente geben? Nenne zwei Erwachsene.', accept: 'zwei vertraute Erwachsene, die Medikamente geben: Mutter, Vater, eine Ärztin oder ein Arzt' },
    ] },
    plan: { 1: ['learn', 'sort:2', 'sort2:2'], 2: ['learn', 'sort:3', 'sort2:3'], 3: ['sort:3', 'sort2:3', 'write'] },
  },
};
/* G1-950 Meine Notfallkarte (the German twin of G1-839): a German number has a Vorwahl and a Rufnummer of varying length,
 * so the US question «Which one is written the right way?» (choose2) has no German counterpart: level 3 asks the
 * phone-number question of level 1 with four cards instead. 911 -> 112; the US store counter -> Kasse. */
TX1['G1-950'] = {
  lines: L('SU.1-2.2.4 SU.1-2.2.5.1'),
  teach: 'Jedes Kind lernt eine Telefonnummer seiner Eltern auswendig: zuerst die Vorwahl, dann die Rufnummer, zum Beispiel 0351 4567890 oder eine Handynummer wie 0170 1234567. Wenn das Kind sich verlaufen hat oder Hilfe braucht, sagt es die Nummer einer Polizistin, der Lehrerin oder einer Verkäuferin an der Kasse; nie einem Fremden, der danach fragt, und nie im Internet. Die Karte geht nach Hause, damit die Eltern sie ausfüllen; eine Woche lang jeden Tag üben.',
  note: 'Die Eltern füllen die Karte zu Hause aus. Kein Kind muss in der Klasse eine Nummer sagen.',
  learn: { title: 'Die Telefonnummer meiner Eltern', lines: ['Eine Telefonnummer hat eine Vorwahl und eine Rufnummer, zum Beispiel 0351 4567890. Lerne die Nummer deiner Eltern auswendig.', 'Wenn du dich verlaufen hast, sag sie einer Polizistin, deiner Lehrerin oder einer Verkäuferin an der Kasse.'], pic: 'around the house/telephone' },
  choose: { ask: 'Was ist eine Telefonnummer?', items: [
    ['Finde Mamas Telefonnummer.', '0351 2468013', 'Lindenstraße 12', '5. Mai 2019'],
    ['Finde Papas Telefonnummer.', '0170 1234567', 'Birkenweg 45', '12. Juni 2020'],
    ['Finde Omas Telefonnummer.', '089 7654321', 'Am Markt 78', '4. Juli 2018'],
    ['Finde die Telefonnummer von Tante Rosa.', '0221 9876543', 'Eichenallee 9', '3. März 2019'],
  ] },
  sort: { free: true, cols: ['darf ich sagen', 'sage ich nicht'], lead: 'Darfst du die Nummer deiner Eltern sagen? Kreise ein.', cards: [
    ['einer Polizistin, wenn ich mich verlaufen habe', 0],
    ['meiner Lehrerin, für das Schulformular', 0],
    ['einer Verkäuferin an der Kasse, wenn ich meine Eltern nicht finde', 0],
    ['der Leitstelle beim Notruf 112, im Notfall', 0],
    ['einem fremden Menschen, der mich im Park fragt', 1],
    ['jemandem, den ich in einem Online-Spiel treffe', 1],
    ['einem Menschen in einem Auto, der anhält und mit mir redet', 1],
    ['einem Fenster, das in einem Tablet-Spiel aufgeht', 1],
  ] },
  card: { title: 'Meine Notfallkarte (mit den Eltern ausfüllen)', accept: 'die echte Nummer, zu Hause mit den Eltern ausgefüllt', fields: ['Mein Name:', 'Name eines Erwachsenen von zu Hause:', 'Telefonnummer:', { label: 'Noch ein Erwachsener und seine Nummer:', lv: 3 }] },
  plan: { 1: ['learn', 'choose:1', 'card'], 2: ['learn', 'sort:3', 'card'], 3: ['sort:4', 'choose:1', 'card'] },
};

/* ================================================================ tx2 (data/curr-en/tx2.js) */
const ROOM = { title: 'Unser Klassenzimmer', cols: 4, rows: 2 };
const PLACES1 = { door: { label: 'Tür', pic: 'around the house/door' }, window: { label: 'Fenster', pic: 'around the house/window' }, desk: { label: 'Lehrertisch', pic: 'classroom/desk' }, books: { label: 'Bücherregal', pic: 'around the house/bookshelf' }, rug: { label: 'Leseteppich', pic: 'around the house/rug' }, sink: { label: 'Waschbecken', pic: 'around the house/sink' }, computer: { label: 'Computer', pic: 'classroom/computer' }, board: { label: 'Tafel', pic: 'classroom/whiteboard' } };
const MAPS1 = [
  { ...ROOM, places: [['door', 0, 0], ['board', 0, 1], ['desk', 0, 2], ['window', 0, 3], ['sink', 1, 0], ['rug', 1, 1], ['books', 1, 2], ['computer', 1, 3]] },
  { ...ROOM, places: [['window', 0, 0], ['computer', 0, 1], ['board', 0, 2], ['door', 0, 3], ['books', 1, 0], ['desk', 1, 1], ['rug', 1, 2], ['sink', 1, 3]] },
  { ...ROOM, places: [['sink', 0, 0], ['door', 0, 1], ['window', 0, 2], ['books', 0, 3], ['desk', 1, 0], ['computer', 1, 1], ['board', 1, 2], ['rug', 1, 3]] },
];
const GRID1 = { lead: 'Schau dir den Plan an. Kreise die richtige Antwort ein.', cell: 104, places: PLACES1, maps: MAPS1, asks: { 1: ['left', 'right', 'next'], 2: ['left', 'right', 'between', 'next'], 3: ['between', 'left', 'right'] } };
const TX2 = {
  /* G1-852 Wo ist was? The classroom of a German Grundschule: Tafel (the library whiteboard picture: a Tafel in many
   * German classrooms is a whiteboard), Pult, Leseteppich (Leseecke), Waschbecken. */
  'G1-852': {
    lines: L('SU.1-2.5.1.1 HSU1/2.5.1.3'),
    teach: 'Der Plan zeigt ein Klassenzimmer von oben. Links und rechts heißt: links und rechts, wenn man auf den Plan schaut. „Direkt links neben“ heißt: der nächste Platz links; „zwischen“ heißt: in der Mitte von zwei Plätzen. Danach schreibt das Kind, wo sein eigener Platz ist, mit Lagewörtern (neben, nah bei, links von, rechts von, zwischen, hinter, vor). Gehen Sie danach gemeinsam durch das Schulhaus und benennen Sie die Räume mit denselben Lagewörtern.',
    grid: GRID1, grid2: GRID1,
    write: { frames: [
      { prompt: 'Wo ist dein Platz in unserem Klassenzimmer? Benutze zwei Lagewörter, zum Beispiel neben, links von oder hinter.', rows: 2, accept: 'ein richtiger Ort für den eigenen Platz, mit Lagewörtern beschrieben (neben, nah bei, links von, rechts von, zwischen, hinter, vor)' },
      { prompt: 'Wo ist die Tür von unserem Klassenzimmer? Benutze zwei Lagewörter, zum Beispiel neben, links von oder hinter.', rows: 2, accept: 'ein richtiger Ort für die Tür, mit Lagewörtern beschrieben (neben, nah bei, links von, rechts von, zwischen, hinter, vor)' },
    ] },
    plan: { 1: ['grid'], 2: ['grid2'], 3: ['grid', 'write'] },
  },
  /* G1-854 Berge, Flüsse, Felder. Changed: the Texas places -> German ones (Rhein, Zugspitze, Rügen, Windräder an der
   * Nordsee); «resource» -> «etwas aus der Natur, das wir nutzen» (the word Rohstoff is Klasse 3/4); the US canyon and
   * bay -> Schlucht, Bucht; the snowstorm -> Schneefall. */
  'G1-854': {
    lines: L('HSU1/2.5.1.i2 HSU1/2.5.1.2'),
    teach: 'Eine Landschaft hat verschiedene Formen: Berge, Hügel, Täler, Ebenen, Schluchten und Inseln. Gewässer sind Flüsse, Bäche, Seen, Teiche und das Meer. Aus der Natur nutzen die Menschen Erde, Holz, Wasser, Steine und Wind. Wetter ist, wie die Luft draußen heute ist. Sprechen Sie über den eigenen Ort: Welche Berge, Hügel oder Gewässer sind in der Nähe? Was aus der Natur nutzen die Menschen hier? Wie ist das Wetter heute?',
    learn: { title: 'Wie ein Ort ist', lines: ['Eine Landschaft hat Formen, wie Berge, Hügel, Täler und Ebenen. Gewässer sind Flüsse, Seen, Teiche und das Meer.', 'Aus der Natur nutzen wir Erde, Holz, Wasser und Wind. Wetter ist, wie die Luft heute ist.'], pic: 'camping/mountain' },
    sort: { cols: ['Landschaft', 'Gewässer', 'Wetter'], lead: 'Ist es eine Landschaft, ein Gewässer oder Wetter? Kreise ein.', cards: [
      ['ein Berg', 0, 'camping/mountain'], ['ein Hügel', 0], ['ein Tal', 0], ['eine Ebene (flaches Land)', 0], ['eine Insel', 0], ['eine Schlucht', 0],
      ['ein Fluss', 1, 'camping/river'], ['ein See', 1, 'camping/lake'], ['das Meer', 1], ['ein Teich', 1], ['eine Bucht', 1],
      ['ein Regentag', 2], ['ein windiger Tag', 2], ['ein sonniger, heißer Tag', 2], ['ein Tag mit Schneefall', 2], ['ein Gewitter', 2],
    ] },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      ['Menschen fällen Bäume und bauen aus dem Holz Häuser. Was ist das Holz?', 'etwas aus der Natur, das wir nutzen', 'ein Berg', 'Wetter'],
      ['Bauern bauen Kartoffeln und Weizen in guter Erde an. Was ist die Erde?', 'etwas aus der Natur, das wir nutzen', 'Wetter', 'ein Gewässer'],
      ['Der Rhein fließt von den Alpen bis zur Nordsee. Was ist der Rhein?', 'ein Fluss', 'ein Berg', 'ein Gewitter'],
      ['Die Zugspitze ist der höchste Punkt in Deutschland. Was ist die Zugspitze?', 'ein Berg', 'ein Gewässer', 'Wetter'],
      ['Am Morgen hat es geregnet, dann hat der Wind stark geweht. Was ist das?', 'Wetter', 'ein Berg', 'ein Gewässer'],
      ['Rügen hat rundherum Wasser. Was ist Rügen?', 'eine Insel', 'ein See', 'ein Tal'],
      ['Windräder an der Nordsee machen aus Wind Strom. Hier ist der Wind …', 'etwas aus der Natur, das wir nutzen', 'ein Berg', 'ein Gewässer'],
    ] },
    write: { frames: [
      { prompt: 'Beschreibe unseren Ort. Nenne einen Berg, einen Hügel oder ein Gewässer in der Nähe und das Wetter heute.', rows: 2, accept: 'ein richtiger Berg, Hügel oder ein Gewässer nahe der Schule und das Wetter heute' },
      { prompt: 'Was aus der Natur nutzen die Menschen bei uns? Wie nutzen sie es?', rows: 2, accept: 'etwas aus der Natur hier (Wasser, Erde, Holz, Steine, Wind, Sonne) und wie es genutzt wird' },
    ] },
    plan: { 1: ['learn', 'sort:5'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['learn', 'choose:2', 'write'] },
  },
};

/* ================================================================ tx3 (data/curr-en/tx3.js) */
const TX3 = {
  /* G1-876 Lebendes und Nichtlebendes im Terrarium. */
  'G1-876': {
    subject: 'science',
    lines: L('SU.3.1.s3 SU.3.2.s1'),
    teach: 'Bauen Sie ein Terrarium oder schauen Sie eines an. Fragen Sie: „Was lebt? Woran erkennst du das? Was braucht jedes Lebewesen von den anderen Teilen?“ Das Kind sortiert in lebendig und nicht lebendig und wählt aus, wie die Teile zusammenhängen.',
    note: 'Lebewesen brauchen Nahrung, Wasser und Luft, sie wachsen und vermehren sich. Nicht lebendige Dinge nicht. Im Terrarium brauchen Pflanzen Erde, Wasser und Licht; die Schnecke frisst Blätter, die Assel versteckt sich unter Steinen. Tiere nur für kurze Zeit beobachten und dann dorthin zurückbringen, wo sie gefunden wurden; Frösche, Kröten und Molche nie mitnehmen (sie sind geschützt).',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:4', 'choose:2'], 3: ['sort:3', 'choose:1', 'write'] },
    learn: { title: 'Lebendig und nicht lebendig', lines: ['Lebewesen brauchen Nahrung, Wasser und Luft.', 'Lebewesen wachsen und vermehren sich.', 'Nicht lebendige Dinge brauchen keine Nahrung, kein Wasser und keine Luft.'], pic: 'art:terrarium' },
    sort: { free: true, cols: ['lebendig', 'nicht lebendig'], chips: true, lead: 'Lies jede Karte. Kreise „lebendig“ oder „nicht lebendig“ ein.', cards: [
      ['ein Frosch', 0, 'reptiles and Amphibians/frog'], ['eine Schnecke', 0, 'insects and bugs/snail'], ['ein Regenwurm', 0, 'insects and bugs/worm'], ['eine Ameise', 0, 'insects and bugs/ant'], ['eine Sonnenblume', 0, 'flowers/sunflower'], ['ein Marienkäfer', 0, 'insects and bugs/ladybug'],
      ['ein Stein', 1, 'camping/rock'], ['ein Ball', 1, 'toys/ball'], ['ein Glas', 1, 'kitchen tools/jar'], ['ein Löffel', 1, 'kitchen tools/spoon'], ['ein Spielzeugroboter', 1, 'toys/robot'], ['ein Eimer', 1, 'toys/bucket'],
    ] },
    choose: { lead: 'Lies über das Terrarium. Kreuze die beste Antwort an.', items: [
      { s: 'Im Terrarium wächst eine Pflanze.', q: 'Was braucht sie von den nicht lebendigen Teilen?', right: 'Wasser, Licht und Erde', wrong: ['Spielzeug, Löffel und Plastikbecher', 'nur das Glas'], g: 'plant' },
      { s: 'Die Schnecke frisst die Blätter der Pflanze.', q: 'Wer braucht wen zum Fressen?', right: 'Die Schnecke braucht die Pflanze.', wrong: ['Die Pflanze braucht die Schnecke.', 'Der Stein braucht die Schnecke.'], g: 'snail' },
      { s: 'Die Assel versteckt sich unter einem Stein.', q: 'Wozu nutzt die Assel den Stein?', right: 'als Versteck', wrong: ['als Futter zum Mittagessen', 'als Wasser zum Trinken'], g: 'frog' },
      { s: 'Der Regenwurm gräbt in der Erde.', q: 'Wie hilft der Regenwurm der Erde?', right: 'Er mischt die Erde und lässt Luft hinein.', wrong: ['Er macht aus der Erde Stein.', 'Er nimmt das ganze Wasser aus der Erde.'], g: 'worm' },
      { s: 'Ein Frosch legt Eier.', q: 'Warum zeigt das, dass ein Frosch lebt?', right: 'Lebewesen vermehren sich.', wrong: ['Eier sind rund und glatt wie Steine.', 'Frösche sind grün und nass.'], g: 'eggs' },
      { s: 'Ein Stein isst nicht, trinkt nicht und wächst nicht.', q: 'Was ist ein Stein?', right: 'nicht lebendig', wrong: ['lebendig', 'ein Tierbaby'], g: 'rock' },
    ] },
    write: { frames: [
      { prompt: 'Schreibe, wie zwei Teile im Terrarium zusammenhängen.', accept: 'ein richtiger Zusammenhang (die Pflanze braucht Erde und Wasser; die Schnecke frisst die Pflanze; die Assel versteckt sich unter dem Stein)', rows: 2 },
      { prompt: 'Schreibe, was die Tiere im Terrarium von den Pflanzen brauchen.', accept: 'Nahrung (Blätter zum Fressen), ein Versteck oder frische Luft', rows: 2 },
    ] },
  },
  /* G1-867 Sicher forschen. The safety rules of the sound tests (Gummibänder, Trommel, Gläser mit Wasser). */
  'G1-867': {
    subject: 'science',
    lines: L('SU.1-2.4.2.2 HSU1/2.3.3.1'),
    teach: 'Lesen Sie vor den Versuchen zum Schall jede Karte gemeinsam und spielen Sie die sicheren vor. Das Kind kreist „sicher“ oder „nicht sicher“ ein.',
    note: 'Bei den Schall-Versuchen gibt es Gummibänder, Trommeln, Gläser mit Wasser und Stimmgabeln: Schutzbrille beim Gummiband, nur sanft klopfen, Glas trägt ein Erwachsener, nie etwas ins Ohr stecken.',
    plan: { 1: ['learn', 'sort:5'], 2: ['sort:4', 'pick:2'], 3: ['sort:4', 'order'] },
    learn: { title: 'Sicher forschen mit Schall', lines: ['Setz eine Schutzbrille auf, wenn du Gummibänder spannst.', 'Steck nie etwas in dein Ohr.', 'Halte dir die Ohren zu, wenn etwas zu laut ist.'], pic: 'art:goggles' },
    sort: { free: true, cols: ['sicher', 'nicht sicher'], chips: true, lead: 'Lies jede Karte. Kreise „sicher“ oder „nicht sicher“ ein.', cards: [
      ['Ich setze eine Schutzbrille auf, wenn ich Gummibänder spanne.', 0, null], ['Ich halte mir die Ohren zu, wenn etwas zu laut ist.', 0, null], ['Ich klopfe sanft mit der Hand auf die Trommel.', 0, null], ['Die Lehrerin trägt die Gläser.', 0, null], ['Ich sage es der Lehrerin, wenn ein Glas kaputtgeht.', 0, null], ['Nach dem Versuch wasche ich mir die Hände.', 0, null],
      ['Ich schreie einem Freund ins Ohr.', 1, null], ['Ich stecke eine Perle ins Ohr, um besser zu hören.', 1, null], ['Ich trage selbst ein Glas durch die Klasse.', 1, null], ['Ich hebe Scherben mit den Händen auf.', 1, null], ['Ich pfeife mit der Trillerpfeife direkt neben einem Ohr.', 1, null], ['Ich schnipse einem Kind ein Gummiband an.', 1, null],
    ] },
    pick: { lead: 'Lies jede Frage. Kreise das richtige Bild ein.', size: 66, items: [
      { q: 'Was schützt deine Augen beim Versuch mit dem Gummiband?', right: 'art:goggles', wrong: ['accessories/mitten', 'accessories/party_hat'], g: 'eyes' },
      { q: 'Womit klopfst du sanft an ein Wasserglas?', right: 'kitchen tools/spoon', wrong: ['tools/hammer', 'toys/ball'], g: 'tap' },
      { q: 'Wo wäschst du dir nach dem Versuch die Hände?', right: 'around the house/sink', wrong: ['around the house/stove', 'around the house/refrigerator'], g: 'wash' },
      { q: 'Wasser ist auf den Tisch gelaufen. Womit wischst du es auf?', right: 'kitchen tools/sponge', wrong: ['kitchen tools/spoon', 'toys/ball'], g: 'spill' },
    ] },
    order: { lists: [
      { head: 'Wie testest du eine Gummiband-Gitarre sicher?', steps: ['Setz die Schutzbrille auf, bevor du anfängst.', 'Spanne das Gummiband über die Schachtel.', 'Zupfe sanft am Gummiband und hör zu.', 'Räum die Schachtel weg und wasch dir die Hände.'] },
      { head: 'Wie testest du Töne mit Wassergläsern sicher?', steps: ['Die Lehrerin stellt die Gläser auf ein Tablett.', 'Die Lehrerin gießt in jedes Glas verschieden viel Wasser.', 'Klopf sanft mit einem Löffel an jedes Glas.', 'Wisch Wasser auf und wasch dir die Hände.'] },
    ] },
  },
  /* G2-859 Laute und leise Töne. Changed: the US tornado siren -> der Probealarm der Sirene; the school bell stays. */
  'G2-859': {
    subject: 'science',
    lines: L('SU.1-2.4.2.3 HSU1/2.2.1.2'),
    teach: 'Hören Sie Geräusche in verschiedener Lautstärke: Flüstern, Sprechen, eine Klingel, eine aufgenommene Sirene. Fragen Sie: „Warum ist dieses Geräusch leise? Warum ist jenes laut?“ Das Kind sortiert die Geräusche und wählt aus, wozu leise und laute Geräusche gut sind.',
    note: 'Leise Geräusche nutzen wir, wenn Menschen Ruhe brauchen oder nicht gestört werden sollen (Flüstern, ein Schlaflied). Laute Geräusche machen aufmerksam und warnen vor Gefahr (Feueralarm, Martinshorn, Trillerpfeife). Sehr laute Geräusche schaden den Ohren.',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:4', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
    learn: { title: 'Leise und laut', lines: ['Leise Geräusche machen wir, damit wir andere nicht stören.', 'Laute Geräusche machen aufmerksam.', 'Ein lauter Alarm warnt Menschen vor Gefahr.'] },
    sort: { free: true, cols: ['leises Geräusch', 'lautes Geräusch'], chips: true, lead: 'Lies jede Karte. Kreise „leises Geräusch“ oder „lautes Geräusch“ ein.', cards: [
      ['Flüstern in der Klasse', 0, null], ['eine schnurrende Katze', 0, null], ['raschelnde Blätter', 0, null], ['ein Bleistift beim Schreiben', 0, null], ['eine tickende Uhr', 0, null], ['ein Schlaflied', 0, null],
      ['ein Feueralarm', 1, null], ['das Martinshorn vom Krankenwagen', 1, null], ['eine Trommel beim Umzug', 1, null], ['eine Autohupe', 1, null], ['ein Donnerschlag', 1, null], ['die Schulklingel', 1, null],
    ] },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      { s: 'Ein Feueralarm ist sehr laut.', q: 'Warum?', right: 'damit alle ihn hören und schnell hinausgehen', wrong: ['damit alle weiterschlafen können', 'damit er niemanden stört'], g: 'fire' },
      { s: 'In der Bücherei flüsterst du.', q: 'Warum?', right: 'damit du andere nicht störst', wrong: ['damit dich alle hören', 'damit die Bücher sauber bleiben'], g: 'library' },
      { s: 'Ein Krankenwagen hat ein lautes Martinshorn.', q: 'Warum?', right: 'damit die Autos Platz machen', wrong: ['damit die Menschen in den Häusern einschlafen', 'damit er langsamer fahren kann'], g: 'siren' },
      { s: 'Ein Vater singt ein Schlaflied.', q: 'Warum?', right: 'damit das Baby einschläft', wrong: ['damit das Baby aufwacht', 'damit der Hund von weit weg kommt'], g: 'lullaby' },
      { s: 'Die Trainerin pfeift laut mit der Trillerpfeife.', q: 'Warum?', right: 'damit alle auf dem Platz sie hören', wrong: ['damit die Spieler weiterschlafen', 'damit niemand sie hört'], g: 'whistle' },
    ] },
    write: { frames: [
      { prompt: 'Schreibe über ein lautes Geräusch, das Menschen schützt. Warum muss es laut sein?', accept: 'ein Warngeräusch (Feueralarm, Martinshorn, Hupe, Sirene beim Probealarm) und warum laut hilft (alle hören es, es macht aufmerksam)', rows: 2 },
      { prompt: 'Schreibe, wann du leise sprichst. Warum tust du das?', accept: 'eine Lage mit leiser Stimme (Bücherei, Ruhezeit, Stillarbeit) und warum (andere nicht stören, ruhig bleiben)', rows: 2 },
    ] },
  },
  /* G1-870 Lampen und andere Licht-Erfindungen. Changed: the US fire truck -> das Blaulicht der Feuerwehr (no picture). */
  'G1-870': {
    subject: 'science',
    lines: L('SU.1-2.4.1.2 SU.5.2.s2'),
    teach: 'Schauen Sie Licht-Erfindungen im Raum und draußen an: eine Lampe, eine Taschenlampe, einen Rückstrahler, eine Ampel. Fragen Sie: „Wem hilft das? Wie?“ Das Kind wählt aus und ordnet zu, wie jede Erfindung Menschen hilft.',
    note: 'Licht-Erfindungen helfen Menschen, im Dunkeln zu sehen, auf der Straße und auf dem Meer sicher zu sein und Zeichen zu geben.',
    plan: { 1: ['learn', 'choose:3'], 2: ['match:5'], 3: ['match:3', 'write'] },
    learn: { title: 'Licht hilft den Menschen', lines: ['Früher hatten die Menschen Feuer und Kerzen als Licht.', 'Heute helfen uns Erfindungen wie Lampen und Taschenlampen beim Sehen.', 'Manche Lichter geben Zeichen und schützen Menschen.'], pic: 'tools/flashlight' },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      { s: 'Früher hatten die Menschen Kerzen als Licht.', q: 'Wie hat das elektrische Licht geholfen?', right: 'Die Menschen konnten nachts gut sehen.', wrong: ['Die Menschen brauchten mehr Kerzen.', 'Die Nächte wurden viel kürzer.'], g: 'bulb' },
      { s: 'Ein Leuchtturm leuchtet nachts hell.', q: 'Wem hilft er?', right: 'den Menschen auf den Schiffen', wrong: ['den Bienen im Bienenstock', 'den Kindern im Bett'], g: 'lighthouse' },
      { s: 'Ein Fahrrad hat hinten einen Rückstrahler.', q: 'Wie hilft er?', right: 'Autofahrer sehen das Fahrrad im Dunkeln.', wrong: ['Das Fahrrad fährt schneller.', 'Er hält die Radfahrerin warm.'], g: 'reflector' },
      { s: 'Die Ampel wird rot.', q: 'Wie hilft sie?', right: 'Sie zeigt den Autos, wann sie halten müssen.', wrong: ['Sie macht den Himmel nachts hell.', 'Sie macht die nasse Straße trocken.'], g: 'traffic' },
      { s: 'Eine Taschenlampe hat Batterien.', q: 'Warum hilft sie, wenn der Strom ausfällt?', right: 'Sie leuchtet ohne Steckdose.', wrong: ['Sie bringt den Strom zurück.', 'Sie schaltet die Lampen aus.'], g: 'flash' },
      { s: 'Das Feuerwehrauto hat ein Blaulicht.', q: 'Wie hilft das Blaulicht?', right: 'Es zeigt den Autos, dass sie Platz machen müssen.', wrong: ['Es hilft dem Auto, Wasser zu tragen.', 'Es lässt das Auto neu aussehen.'], g: 'firetruck' },
    ] },
    match: { lead: 'Kreuze an, wie jede Erfindung den Menschen hilft.', items: [
      ['ein Leuchtturm', 'warnt Schiffe vor Felsen', null],
      ['eine Leselampe', 'lässt Menschen abends lesen', null],
      ['ein Rückstrahler am Fahrrad', 'hilft Autofahrern, das Fahrrad zu sehen', null],
      ['eine Ampel', 'zeigt, wann man halten und fahren darf', null],
      ['das Blaulicht der Feuerwehr', 'zeigt den Autos, dass sie Platz machen müssen', null],
    ] },
    write: { frames: [
      { prompt: 'Wähle eine Licht-Erfindung. Schreibe, wie sie Menschen hilft.', accept: 'eine Licht-Erfindung und eine richtige Hilfe (im Dunkeln sehen, sicher sein, ein Zeichen geben)', rows: 2 },
      { prompt: 'Denk dir eine neue Licht-Erfindung aus. Schreibe, wem sie hilft und wie.', accept: 'ein ausgedachtes Licht und eine sinnvolle Hilfe für jemanden', rows: 2 },
    ] },
  },
  /* G1-868 Modelle vom Himmel. */
  'G1-868': {
    subject: 'science',
    lines: L('SU.3.2.s3 HSU1/2.4.1.2'),
    teach: 'Zeigen Sie einen Globus, eine Taschenlampe und einen Ball. Fragen Sie: „Was kann dieses Modell zeigen? Was kann es nicht zeigen?“ Das Kind wählt Antworten zu Modellen von Erde, Sonne, Mond und Himmel.',
    note: 'Ein Modell ist gut, weil es klein, ungefährlich und auf einmal zu überblicken ist. Seine Grenzen: es hat nicht die echte Größe, den echten Abstand und nicht das echte Material, darum kann es nicht alles, was das Echte kann.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:4'], 3: ['choose:3', 'draw'] },
    learn: { title: 'Modelle vom Himmel', lines: ['Ein Modell zeigt etwas Echtes kleiner oder einfacher.', 'Es kann kleiner sein als das Echte und aus anderem Material.', 'Darum kann ein Modell nicht alles zeigen.'], pic: 'art:sun-earth-moon' },
    choose: { lead: 'Lies jede Frage. Kreuze die beste Antwort an.', items: [
      { s: 'Ein Globus ist ein Modell der Erde.', q: 'Was kann ein Globus zeigen?', right: 'wo Land und Meere sind', wrong: ['wie heiß die Sonne heute Mittag ist', 'wie das Wetter gerade ist'], g: 'globe1' },
      { s: 'Ein Globus ist viel kleiner als die Erde.', q: 'Warum ist das gut?', right: 'Man kann ihn halten und drehen und jeden Teil der Erde sehen.', wrong: ['Die echte Erde dreht sich dann schneller.', 'Er zeigt die echte Größe der Erde.'], g: 'globe2' },
      { s: 'Ein Modell von Sonne, Erde und Mond hat drei Bälle.', q: 'Was kann dieses Modell nicht zeigen?', right: 'wie groß Sonne, Erde und Mond wirklich sind', wrong: ['dass Sonne, Erde und Mond rund sind', 'dass es Sonne, Erde und Mond gibt'], g: 'sem' },
      { s: 'Eine Taschenlampe und ein Ball sind ein Modell für Sonne und Mond.', q: 'Wofür steht die Taschenlampe?', right: 'für die Sonne', wrong: ['für den Mond', 'für die Erde'], g: 'flash' },
      { s: 'Ein Bild vom Nachthimmel ist ein Modell.', q: 'Was kann das Bild NICHT zeigen?', right: 'wie die Sterne über den Himmel wandern', wrong: ['wo einige helle Sterne sind', 'dass der Himmel dunkel ist'], g: 'night' },
      { s: 'Ein Mond aus Papier mit gemalten Kratern ist ein Modell des Mondes.', q: 'Was kann er NICHT zeigen?', right: 'wie weit weg der Mond ist', wrong: ['dass der Mond Krater hat', 'dass der Mond rund ist'], g: 'moon' },
      { s: 'Eine Modell-Wolke ist aus Watte.', q: 'Was kann dieses Modell nicht zeigen?', right: 'dass echte Wolken aus Wasser sind', wrong: ['dass Wolken weiß sind', 'dass Wolken bauschig aussehen'], g: 'cloud' },
    ] },
    draw: { frames: [
      { prompt: 'Male ein Modell von Sonne, Erde und Mond. Schreibe eine Sache auf, die dein Modell nicht zeigen kann.', accept: 'eine Zeichnung der drei, mit einer richtigen Grenze (echte Größe, echter Abstand, echte Hitze oder echtes Licht)', h: 170 },
      { prompt: 'Male ein Modell vom Nachthimmel. Schreibe eine Sache auf, die dein Modell nicht zeigen kann.', accept: 'eine Zeichnung vom Himmel, mit einer richtigen Grenze (wie weit weg die Sterne sind, wie sie wandern, wie hell sie sind)', h: 170 },
    ] },
  },
  /* G1-874 Boden-Detektive. topsoil -> Gartenerde (Humus), clay -> Ton, as German Sachunterricht names them. */
  'G1-874': {
    subject: 'science',
    lines: L('SU.3.2.s2 HSU1/2.3.2.1'),
    teach: 'Legen Sie Sand, Ton und Gartenerde auf weißes Papier. Die Kinder schauen mit der Lupe, reiben zwischen den Fingern und geben ein paar Tropfen Wasser dazu. Das Kind liest die Hinweise und nennt die Bodenart.',
    note: 'Sand: große Körner, kratzig, hellbraun, Wasser läuft schnell durch. Ton: winzige Teilchen, glatt und klebrig, wenn er nass ist, rötlich, grau oder braun. Gartenerde (Humus): dunkelbraun, locker, mit Resten von Blättern, Wurzeln und kleinen Steinchen. Nach dem Versuch Hände waschen.',
    plan: { 1: ['learn', 'choose:4'], 2: ['learn', 'choose:3', 'choose2:2'], 3: ['choose:3', 'write'] },
    learn: { title: 'Drei Bodenarten', lines: ['Sand hat große Körner. Er fühlt sich kratzig an.', 'Ton hat winzige Teilchen. Nass ist er klebrig.', 'Gartenerde ist dunkel. Darin sind Reste von Blättern und Wurzeln.'] },
    choose: { lead: 'Lies jeden Hinweis. Kreise die Bodenart ein.', items: [
      { s: 'Dieser Boden fühlt sich kratzig an. Du siehst seine Körner.', q: 'Welcher Boden ist das?', right: 'Sand', wrong: ['Ton', 'Gartenerde'], g: 'gritty' },
      { s: 'Dieser Boden ist glatt und klebrig, wenn er nass ist.', q: 'Welcher Boden ist das?', right: 'Ton', wrong: ['Sand', 'Gartenerde'], g: 'sticky' },
      { s: 'Dieser Boden ist dunkel. Darin sind Reste von Blättern und Wurzeln.', q: 'Welcher Boden ist das?', right: 'Gartenerde', wrong: ['Sand', 'Ton'], g: 'dark' },
      { s: 'Dieser Boden hat die größten Körner.', q: 'Welcher Boden ist das?', right: 'Sand', wrong: ['Ton', 'Gartenerde'], g: 'big' },
      { s: 'Dieser Boden hat die winzigsten Teilchen.', q: 'Welcher Boden ist das?', right: 'Ton', wrong: ['Sand', 'Gartenerde'], g: 'tiny' },
      { s: 'Durch diesen Boden läuft das Wasser am schnellsten.', q: 'Welcher Boden ist das?', right: 'Sand', wrong: ['Ton', 'Gartenerde'], g: 'drain' },
      { s: 'Aus diesem nassen Boden kannst du eine Schlange rollen.', q: 'Welcher Boden ist das?', right: 'Ton', wrong: ['Sand', 'Gartenerde'], g: 'roll' },
      { s: 'In diesem lockeren, dunklen Boden wachsen Gartenpflanzen gut.', q: 'Welcher Boden ist das?', right: 'Gartenerde', wrong: ['Sand', 'Ton'], g: 'garden' },
    ] },
    choose2: { lead: 'Lies jede Frage. Kreuze das beste Werkzeug an.', items: [
      { s: 'Du willst die winzigen Körner ganz nah sehen.', q: 'Was hilft dir?', right: 'eine Lupe', wrong: ['ein Lineal', 'ein Thermometer'], g: 'lens' },
      { s: 'Du willst herausfinden, wie viel Wasser der Boden aufnimmt.', q: 'Was hilft dir?', right: 'ein Messbecher', wrong: ['eine Lupe', 'ein Magnet'], g: 'cup' },
      { s: 'Du willst beim Graben saubere Hände behalten.', q: 'Was hilft dir?', right: 'Handschuhe', wrong: ['eine Schutzbrille', 'ein Lineal'], g: 'gloves' },
      { s: 'Du willst aufschreiben, wie jeder Boden aussieht.', q: 'Was hilft dir?', right: 'ein Forscherheft', wrong: ['ein Thermometer', 'ein Magnet'], g: 'notebook' },
    ] },
    write: { frames: [
      { prompt: 'Schau dir eine Bodenprobe an. Schreibe ihre Farbe auf, wie sie sich anfühlt und was du darin findest.', accept: 'eine Farbe, ein Wort zum Anfühlen (kratzig, glatt, klebrig, locker) und etwas, das man sieht (Körner, Wurzeln, Blätter, Steinchen)', rows: 2 },
      { prompt: 'Vergleiche Sand und Ton. Schreibe einen Unterschied auf.', accept: 'ein richtiger Unterschied (Korngröße, kratzig oder klebrig, wie das Wasser durchläuft, Farbe)', rows: 2 },
    ] },
  },
  /* G1-875 Wozu wir Steine, Boden und Wasser brauchen. Changed: «wash the car with a bucket» -> Blumen mit Regenwasser aus
   * der Regentonne gießen (washing a car at home is not allowed in many German towns); storm drain -> Gully; creek -> Bach. */
  'G1-875': {
    subject: 'science',
    lines: L('SU.3.2.s2 SU.3.3.s1'),
    teach: 'Sprechen Sie darüber, wie Lebewesen Steine, Boden und Wasser nutzen. Danach sprechen Sie darüber, warum wir Wasser sparen und sauber halten. Das Kind wählt aus, was jedes nutzt, und sortiert, was gut oder schlecht für das Wasser ist.',
    note: 'Alle Lebewesen brauchen Wasser, und nur ein kleiner Teil des Wassers auf der Erde ist Süßwasser, das Menschen trinken können. Wasser sparen und Müll aus Flüssen und Seen heraushalten schützt es.',
    plan: { 1: ['learn', 'choose:5'], 2: ['choose:3', 'sort:4'], 3: ['choose:2', 'sort:4', 'write'] },
    learn: { title: 'Steine, Boden und Wasser', lines: ['Menschen, Pflanzen und Tiere nutzen Steine, Boden und Wasser.', 'Alle brauchen sauberes Wasser zum Leben.', 'Wir sparen Wasser und halten es sauber.'], pic: 'around the house/faucet' },
    choose: { lead: 'Lies jede Karte. Kreise ein, was genutzt wird.', items: [
      { s: 'Eine Bäuerin baut darin Kartoffeln an.', q: 'Was nutzt die Bäuerin?', right: 'Boden', wrong: ['Steine', 'Wasser'], g: 'farm' },
      { s: 'Ein Fisch lebt und schwimmt darin.', q: 'Was nutzt der Fisch?', right: 'Wasser', wrong: ['Steine', 'Boden'], g: 'fish' },
      { s: 'Menschen schneiden daraus große Blöcke und bauen eine feste Mauer.', q: 'Was nutzen die Menschen?', right: 'Steine', wrong: ['Boden', 'Wasser'], g: 'wall' },
      { s: 'Ein Kaninchen gräbt darin seinen Bau.', q: 'Was nutzt das Kaninchen?', right: 'Boden', wrong: ['Steine', 'Wasser'], g: 'rabbit' },
      { s: 'Eine Eidechse wärmt sich in der Sonne auf einer Mauer aus …', q: 'Was nutzt die Eidechse?', right: 'Steine', wrong: ['Boden', 'Wasser'], g: 'lizard' },
      { s: 'Menschen trinken es jeden Tag.', q: 'Was nutzen die Menschen?', right: 'Wasser', wrong: ['Steine', 'Boden'], g: 'drink' },
      { s: 'Ein Baum hält sich mit seinen Wurzeln darin fest.', q: 'Was nutzt der Baum?', right: 'Boden', wrong: ['Steine', 'Wasser'], g: 'tree' },
      { s: 'Menschen legen damit einen Weg aus Trittsteinen.', q: 'Was nutzen die Menschen?', right: 'Steine', wrong: ['Boden', 'Wasser'], g: 'path' },
    ] },
    sort: { free: true, cols: ['gut', 'schlecht'], chips: true, lead: 'Ist das gut oder schlecht für das Wasser? Kreise bei jeder Karte ein.', cards: [
      ['Beim Zähneputzen drehe ich den Wasserhahn zu.', 0, null], ['Ich dusche kurz.', 0, null], ['Ich sage einem Erwachsenen, dass ein Wasserhahn tropft.', 0, null], ['Ich sammle Müll am Fluss auf.', 0, null], ['Ich gieße die Blumen mit Regenwasser aus der Regentonne.', 0, null],
      ['Ich lasse den Gartenschlauch einfach laufen.', 1, null], ['Ich werfe Müll in den Bach.', 1, null], ['Beim Zähneputzen lasse ich das Wasser laufen.', 1, null], ['Ich dusche sehr, sehr lange.', 1, null], ['Ich kippe Farbe in den Gully.', 1, null],
    ] },
    write: { frames: [
      { prompt: 'Warum ist es wichtig, Wasser zu sparen? Schreibe zwei Gründe.', accept: 'zwei von: Menschen, Pflanzen und Tiere brauchen Wasser zum Leben; es gibt nur wenig Süßwasser; sauberes Wasser muss für alle reichen', rows: 2 },
      { prompt: 'Warum gehört kein Müll in Flüsse und Seen? Schreibe zwei Gründe.', accept: 'zwei von: Fische und andere Tiere leben dort; Menschen trinken dieses Wasser; Müll macht das Wasser schmutzig', rows: 2 },
    ] },
  },
};

/* ================================================================ tx5 (data/curr-en/tx5.js) */
const TX5 = {
  /* G2-884 Meine Sinne schützen. Changed: goggles «in the pool» -> Schwimmbrille only where the library picture is a
   * swimming goggle (see PICTURES in the batch notes); oven mitt -> Ofenhandschuh; the beach -> das Freibad. */
  'G2-884': {
    lines: L('HSU1/2.2.1.2 SU.2.2.s3 HSU1/2.2.1.3'),
    teach: 'Nennen Sie die fünf Sinne und das Körperteil dazu: Sehen (Augen), Hören (Ohren), Riechen (Nase), Schmecken (Zunge) und Fühlen (Haut). Sprechen Sie dann über einen Schutz für jeden Sinn: Sonnenbrille in greller Sonne, Schwimmbrille im Schwimmbad, Kopfhörer leise stellen und bei sehr lauten Geräuschen die Ohren zuhalten, nicht an Putzmitteln riechen, nur essen, was ein vertrauter Erwachsener erlaubt, Sonnencreme und Ofenhandschuhe. Lesen Sie den Kasten gemeinsam; dann löst das Kind das Blatt.',
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'choose:2'], 3: ['match:4', 'choose:2', 'write'] },
    learn: { title: 'Ich schütze meine fünf Sinne', pic: 'accessories/sunglasses', lines: ['Sehen: Sonnenbrille in greller Sonne, Schwimmbrille im Schwimmbad. Schau nie direkt in die Sonne.', 'Hören: Kopfhörer leise stellen. Bei sehr lauten Geräuschen die Ohren zuhalten.', 'Riechen: nicht an Putzmitteln, Sprays oder Klebstoff riechen.', 'Schmecken: nur essen, was ein vertrauter Erwachsener erlaubt.', 'Fühlen: Sonnencreme auftragen. Heiße Töpfe mit dem Ofenhandschuh anfassen.'] },
    pick: { lead: 'Lies jede Frage. Kreise das richtige Bild ein.', size: 66, items: [
      { q: 'Was schützt deine Augen vor greller Sonne?', right: 'accessories/sunglasses', wrong: ['kitchen tools/oven_mitt', 'beach/sunscreen'], g: 'sun eyes' },
      { q: 'Was hält das Wasser im Schwimmbad von deinen Augen fern?', right: 'accessories/goggles', wrong: ['accessories/sun_hat', 'kitchen tools/oven_mitt'], g: 'pool' },
      { q: 'Was schützt deine Hand vor einem heißen Topf?', right: 'kitchen tools/oven_mitt', wrong: ['accessories/sunglasses', 'accessories/goggles'], g: 'hot' },
      { q: 'Was schützt deine Haut vor Sonnenbrand?', right: 'beach/sunscreen', wrong: ['accessories/goggles', 'kitchen tools/oven_mitt'], g: 'skin' },
      { q: 'Was gibt deinem Gesicht und deinem Nacken Schatten?', right: 'accessories/sun_hat', wrong: ['accessories/goggles', 'kitchen tools/oven_mitt'], g: 'face' },
    ] },
    choose: { lead: 'Lies jede Aufgabe. Kreuze die beste Antwort an.', items: [
      { s: 'Dein Tablet-Spiel ist in den Kopfhörern sehr laut. Was tust du?', right: 'leiser stellen', wrong: ['lauter stellen', 'die Kopfhörer fest an die Ohren drücken'] },
      { s: 'An Silvester knallt ganz nah ein Feuerwerk. Wie schützt du deine Ohren?', right: 'die Ohren zuhalten', wrong: ['näher hingehen, um besser zu sehen', 'lauter schreien'] },
      { s: 'Unter der Spüle steht eine Flasche ohne Etikett. Wie schützt du deine Nase?', right: 'nicht daran riechen', wrong: ['daran riechen, um es herauszufinden', 'sie zum Nachschauen öffnen'] },
      { s: 'Ein Freund gibt dir Beeren von einem Strauch. Wie schützt du deinen Geschmackssinn?', right: 'zuerst einen vertrauten Erwachsenen fragen', wrong: ['gleich eine essen, um zu probieren', 'an einer lecken'] },
      { s: 'Die Sonne ist im Freibad sehr grell. Wie schützt du deine Augen?', right: 'eine Sonnenbrille tragen', wrong: ['in die Sonne schauen', 'die Augen reiben'] },
      { s: 'Du willst mit einem Erwachsenen Kekse aus dem heißen Ofen holen. Wie schützt du deine Haut?', right: 'einen Ofenhandschuh benutzen', wrong: ['mit bloßen Händen anfassen', 'eine Papierserviette nehmen'] },
      { s: 'Ein Geräusch ist so laut, dass es wehtut. Was sollst du tun?', right: 'weggehen', wrong: ['näher hingehen', 'es noch lauter machen'] },
    ] },
    match: { lead: 'Lies jede Regel. Kreise den Sinn ein, den sie schützt.', items: [
      { a: 'In greller Sonne eine Sonnenbrille tragen.', b: 'Sehen' }, { a: 'Beim Schwimmen eine Schwimmbrille tragen.', b: 'Sehen' },
      { a: 'Kopfhörer leise stellen.', b: 'Hören' }, { a: 'Beim Feuerwerk die Ohren zuhalten.', b: 'Hören' },
      { a: 'Nicht an Putzmitteln oder Klebstoff riechen.', b: 'Riechen' }, { a: 'Von Rauch weggehen.', b: 'Riechen' },
      { a: 'Nur essen, was ein vertrauter Erwachsener erlaubt.', b: 'Schmecken' }, { a: 'Heiße Suppe erst abkühlen lassen.', b: 'Schmecken' },
      { a: 'Vor dem Spielen draußen Sonnencreme auftragen.', b: 'Fühlen' }, { a: 'Einen heißen Topf mit dem Ofenhandschuh halten.', b: 'Fühlen' },
    ] },
    write: { frames: [
      { rows: 3, prompt: 'Wähle zwei Sinne. Schreibe für jeden einen Schutz auf.', accept: 'zwei Sinne, jeder mit einem richtigen Schutz, z. B. Sehen: Sonnenbrille oder Schwimmbrille; Hören: leise stellen, Ohren zuhalten; Riechen: nicht an Putzmitteln riechen; Schmecken: nur Sicheres essen; Fühlen: Sonnencreme, Ofenhandschuh' },
      { rows: 3, prompt: 'Schreibe, wie du Kopfhörer sicher benutzt und wie du draußen deine Augen schützt.', accept: 'leise stellen (und nicht zu lange hören); Sonnenbrille oder Mütze mit Schirm in greller Sonne, nie in die Sonne schauen' },
    ] },
  },
  /* G1-896 Wenn mir online etwas komisch vorkommt. Changed: the names of the adults German; «report it» -> melden. */
  'G1-896': {
    lines: L('HSU1/2.1.2.1 SU.1.1.s1'),
    teach: 'Spielen Sie es zuerst vor: Ein Kind spielt am Tablet, eine Nachricht macht ihm Angst, das Kind hört auf, antwortet nicht und geht zu einem vertrauten Erwachsenen: „Frau Weber, auf dem Tablet ist etwas, das mir Angst macht. Können Sie schauen?“ Lassen Sie Paare es mit einem Papp-Tablet nachspielen. Die Regel: aufhören, nicht antworten, den Bildschirm zeigen, einem vertrauten Erwachsenen sagen. Das ist nie ein Geheimnis.',
    note: 'Wenn ein Kind erzählt, was ihm online passiert ist, danken Sie ihm, bleiben Sie ruhig und gehen Sie vor, wie es an Ihrer Schule vereinbart ist.',
    sensitive: true,
    plan: { 1: ['learn', 'order', 'choose:2'], 2: ['learn', 'choose:2', 'talk'], 3: ['order2', 'choose2:2', 'write'] },   // level 2: two questions (three ran the page 29 px over, 2026-12-17)
    learn: { title: 'So hole ich mir Hilfe', pic: 'classroom/tablet', lines: ['1. Hör auf. Antworte nicht und klicke nicht.', '2. Geh zu einem Erwachsenen, dem du vertraust.', '3. Zeig dem Erwachsenen den Bildschirm.', '4. Erzähl, was passiert ist. Das ist nie ein Geheimnis.'] },
    order: { lists: [
      { head: 'Eine Nachricht im Spiel macht dir Angst. Was tust du?', steps: ['Hör auf zu spielen und schreib nicht zurück.', 'Geh sofort zu einem Erwachsenen, dem du vertraust.', 'Zeig dem Erwachsenen den Bildschirm und erzähl, was passiert ist.', 'Lass den Erwachsenen helfen, es zu blockieren und zu melden.'] },
      { head: 'Kinder beschimpfen dich im Chat. Was tust du?', steps: ['Hör auf zu lesen und antworte nicht.', 'Geh zu deiner Vertrauensperson.', 'Zeig die Nachrichten und sag, wie du dich fühlst.', 'Lass sie die Kinder blockieren und dir helfen.'] },
    ] },
    choose: { lead: 'Lies jede Aufgabe. Kreuze die beste Antwort an.', items: [
      { s: 'Jemand, den du nicht kennst, fragt in einem Spiel: „Wo wohnst du?“ Was tust du zuerst?', right: 'aufhören und nicht antworten', wrong: ['meine Adresse schreiben und senden', 'einen Freund antworten lassen'] },
      { s: 'Eine Nachricht sagt: „Erzähl zu Hause nichts von unserem Chat.“ Was tust du?', right: 'sie einem Erwachsenen zeigen', wrong: ['es für mich behalten', 'schnell zurückschreiben'] },
      { s: 'Ein Video macht dir Angst. Wem kannst du es zeigen?', right: 'einem Erwachsenen, dem ich vertraue', wrong: ['dem, der es geschickt hat', 'niemandem'] },
      { s: 'Kinder in einem Spiel sagen, du darfst nicht mitspielen, weil du neu bist. Was tust du?', right: 'es meiner Lehrerin sagen', wrong: ['auch gemein zu ihnen sein', 'es für mich behalten'] },
      { s: 'Du klickst auf ein Bild, und etwas Ekliges geht auf. Was tust du?', right: 'es schließen und einem Erwachsenen sagen', wrong: ['es meinen Freunden zeigen', 'immer wieder darauf klicken'] },
      { s: 'Jemand im Internet schreibt: „Schick mir ein Foto von dir.“ Was tust du?', right: 'nicht antworten und einem Erwachsenen Bescheid sagen', wrong: ['ein Foto von mir schicken', 'ein Foto von einem Freund schicken'] },
      { s: 'Deine Lehrerin ist beschäftigt. Etwas auf dem Bildschirm macht dir Angst. Was tust du?', right: 'aufhören und sie um Hilfe bitten', wrong: ['weiterspielen', 'das Tablet verstecken und nichts sagen'] },
    ] },
    talk: { cards: [
      { title: 'Spielt es zu zweit vor. Ein Kind ist das Kind, eins ist der vertraute Erwachsene.', starters: ['Kind: „Entschuldigung, Herr Lehmann. Etwas auf dem Tablet macht mir …“', 'Erwachsener: „Danke, dass du es mir sagst. Kannst du es mir zeigen?“', 'Kind: „Hier ist es. Da steht …“', 'Erwachsener: „Das hast du richtig gemacht. Wir lösen das zusammen.“'], accept: 'das Kind hört auf, geht zum Erwachsenen, zeigt den Bildschirm und erzählt, was passiert ist; der Erwachsene dankt dem Kind' },
      { title: 'Spielt es zu zweit vor: ein Kind und ein Erwachsener.', starters: ['Kind: „Ich brauche Hilfe. Jemand in einem Spiel ist gemein zu mir.“', 'Erwachsener: „Gut, dass du es mir sagst. Zeig mal.“', 'Kind: „Schau. Sie haben geschrieben …“', 'Erwachsener: „Wir blockieren sie und melden es dem Spiel.“'], accept: 'das Kind hört auf, geht zu einem vertrauten Erwachsenen, zeigt den Bildschirm und erzählt, was passiert ist; der Erwachsene dankt dem Kind und hilft' },
    ] },
    write: { frames: [
      { rows: 2, prompt: 'Etwas im Internet macht dir Angst. Was sagst du einem Erwachsenen?', accept: 'nennt einen vertrauten Erwachsenen und bittet um Hilfe, erzählt, was passiert ist, z. B. „Herr Lehmann, eine Nachricht macht mir Angst. Können Sie schauen?“' },
      { rows: 2, prompt: 'Kinder sind im Internet gemein zu dir. Wem sagst du es, und was sagst du?', accept: 'ein vertrauter Erwachsener (Lehrerin, Mama, Papa, Oma, Schulsozialarbeiterin) und was das Kind sagt, z. B. „Kinder im Spiel haben mich beschimpft. Kannst du mir helfen?“' },
    ] },
  },
};
TX5['G1-896'].order2 = { lists: [TX5['G1-896'].order.lists[1], TX5['G1-896'].order.lists[0]] };
TX5['G1-896'].choose2 = { lead: 'Lies jede Aufgabe. Kreuze die beste Antwort an.', items: [4, 5, 6, 0, 1, 2, 3].map((i) => TX5['G1-896'].choose.items[i]) };

/* ================================================================ tx7b (data/curr-en/tx7b.js) */
const MARBLE = 'tx7b:marble=Murmel', BUTTON = 'tx7b:button=Knopf', BLOCK = 'tx7b:block=Baustein', CLIP = 'tx7b:paper-clip=Büroklammer';
const TX7B = {
  /* G1-898 Sortieren nach Eigenschaften. «larger than a crayon» -> größer als ein Buntstift. */
  'G1-898': {
    lines: L('SU.3.2.s1 HSU1/2.3.2.1'),
    teach: 'Legen Sie echte Dinge auf ein Tablett: einen Ball, eine Murmel, einen Knopf, einen Baustein, einen Buntstift, eine Feder, einen Stein, einen Kiefernzapfen, ein Buch. Sortieren Sie gemeinsam nach einer Eigenschaft (rund oder nicht rund), mischen Sie dann und sortieren Sie nach einer anderen (rau, glatt oder weich). Lesen Sie den Kasten vor. Stufe 1: Form und Farbe. Stufe 2: Oberfläche und größer oder kleiner als ein Buntstift (halten Sie einen Buntstift hoch). Stufe 3: die Balkenwaagen lesen (die schwerere Seite geht nach unten) und die Regel einer fertigen Sortierung finden.',
    plan: { 1: ['learn', 'sort:3', 'sort2:3'], 2: ['sort3:5', 'sort4:3'], 3: ['x7bbal:2', 'x7brule:2'] },
    learn: { title: 'Eigenschaften', lines: ['Eine Eigenschaft kannst du sehen oder fühlen.', 'Form: rund oder nicht rund. Farbe: rot, gelb, blau und mehr.', 'Oberfläche: wie es sich anfühlt (rau, glatt oder weich).', 'Größe: größer oder kleiner. Gewicht: schwerer oder leichter.'] },
    sort: { lead: 'Sortiere nach der Form. Kreise „rund“ oder „nicht rund“ ein.', cols: ['rund', 'nicht rund'], cards: [['ein Ball', 0, 'toys/ball'], ['eine Murmel', 0, MARBLE], ['ein Knopf', 0, BUTTON], ['eine Orange', 0, 'fruits/orange'], ['ein Buch', 1, 'classroom/book'], ['ein Baustein', 1, BLOCK], ['ein Buntstift', 1, 'classroom/crayon'], ['eine Feder', 1, 'easter/feather'], ['ein Kiefernzapfen', 1, 'camping/pinecone']] },
    sort2: { lead: 'Sortiere nach der Farbe. Kreise „rot“ oder „gelb“ ein.', cols: ['rot', 'gelb'], cards: [['ein Apfel', 0, 'fruits/apple'], ['eine Erdbeere', 0, 'fruits/strawberry'], ['eine Tomate', 0, 'vegetables/tomato'], ['ein Würfel', 0, 'toys/dice'], ['eine Zitrone', 1, 'fruits/lemon'], ['eine Banane', 1, 'fruits/banana'], ['ein Küken', 1, 'farm animals/chick']] },
    sort3: { lead: 'Sortiere nach der Oberfläche. Wie fühlt es sich an? Kreise „rau“, „glatt“ oder „weich“ ein.', cols: ['rau', 'glatt', 'weich'], cards: [['ein Stück Baumstamm', 0, 'camping/log'], ['ein Kiefernzapfen', 0, 'camping/pinecone'], ['eine Ananas', 0, 'fruits/pineapple'], ['eine Murmel', 1, MARBLE], ['ein Apfel', 1, 'fruits/apple'], ['ein Knopf', 1, BUTTON], ['eine Feder', 2, 'easter/feather'], ['ein Kissen', 2, 'around the house/pillow'], ['ein Teddy', 2, 'toys/teddy_bear']] },
    sort4: { lead: 'Sortiere nach der Größe. Ist es größer oder kleiner als ein Buntstift? Kreise ein.', cols: ['größer als ein Buntstift', 'kleiner als ein Buntstift'], cards: [['ein Buch', 0, 'classroom/book'], ['ein Kissen', 0, 'around the house/pillow'], ['ein Teddy', 0, 'toys/teddy_bear'], ['eine Ananas', 0, 'fruits/pineapple'], ['ein Knopf', 1, BUTTON], ['eine Murmel', 1, MARBLE], ['eine Büroklammer', 1, CLIP], ['ein Würfel', 1, 'toys/dice']] },
    x7bbal: { lead: 'Schau dir jede Waage an. Die schwerere Seite geht nach unten. Ist das Ding schwerer oder leichter als der Baustein? Kreise ein.', ref: BLOCK, items: [
      { pic: 'camping/rock', name: 'Stein', heavier: true }, { pic: 'classroom/book', name: 'Buch', heavier: true }, { pic: 'fruits/apple', name: 'Apfel', heavier: true }, { pic: 'fruits/pineapple', name: 'Ananas', heavier: true },
      { pic: 'easter/feather', name: 'Feder', heavier: false }, { pic: CLIP, name: 'Büroklammer', heavier: false }, { pic: BUTTON, name: 'Knopf', heavier: false }, { pic: 'miscellaneous/leaf', name: 'Blatt', heavier: false },
    ] },
    x7brule: { lead: 'Sam hat Dinge in zwei Gruppen sortiert. Wonach hat Sam sortiert? Kreise ein.', opts: ['Form', 'Oberfläche', 'Größe'], sorts: [
      { rule: 'Form', a: ['toys/ball', MARBLE, 'fruits/orange'], b: ['classroom/book', BLOCK, 'classroom/crayon'] },
      { rule: 'Form', a: [BUTTON, 'fruits/orange', 'toys/ball'], b: ['toys/dice', 'classroom/book', 'easter/feather'] },
      { rule: 'Oberfläche', a: ['camping/log', 'camping/pinecone', 'fruits/pineapple'], b: ['easter/feather', 'around the house/pillow', 'toys/teddy_bear'] },
      { rule: 'Oberfläche', a: ['toys/teddy_bear', 'easter/feather', 'around the house/pillow'], b: ['camping/pinecone', 'camping/log', 'fruits/pineapple'] },
      { rule: 'Größe', a: ['classroom/book', 'around the house/pillow', 'fruits/pineapple'], b: [BUTTON, MARBLE, 'toys/dice'] },
      { rule: 'Größe', a: [CLIP, BUTTON, 'classroom/eraser'], b: ['fruits/pineapple', 'toys/ball', 'classroom/book'] },
    ] },
  },
  /* G1-899 Von der Pfütze bis zum Meer. */
  'G1-899': {
    lines: L('SU.1-2.4.7 SU.1-2.4.5.1'),
    teach: 'Zeigen Sie Fotos von einer Pfütze, einem Teich, einem Bach, einem Fluss, einem See und dem Meer. Fragen Sie: Welches ist am größten? Wo fließt das Wasser? Kann man den Grund sehen? Lesen Sie den Kasten vor. Stufe 1: das Kind ordnet vier Gewässer vom kleinsten zum größten und beantwortet zwei Fragen. Stufe 2: das Kind füllt eine Tabelle aus: klein oder groß, rund oder lang, Süßwasser oder Salzwasser. Stufe 3: das Kind liest die Farbe des Wassers ab und ob man den Grund sieht und schreibt, wie das Meer anders ist als ein See.',
    note: 'Nur das Meer hat Salzwasser: Pfützen, Teiche, Bäche, Flüsse und Seen auf dem Blatt haben Süßwasser. Die Form des Meeres ist vom Ufer aus nicht zu sehen, darum ist sein Formfeld vorgegeben, nicht gefragt. Das Bild zählt: dieser See ist rund. Nennt ein Kind einen langen See, gilt auch „lang“.',
    plan: { 1: ['learn', 'x7border', 'choose:2'], 2: ['x7bgrid:6'], 3: ['x7bgrid2:4', 'write'] },
    learn: { title: 'Wasser auf dem Land', lines: ['Eine Pfütze ist ein bisschen Wasser nach dem Regen. Ein Teich ist klein, sein Wasser steht still.', 'Ein Bach ist ein kleiner Fluss. Bäche und Flüsse sind lang, ihr Wasser fließt.', 'Ein See ist viel größer als ein Teich, rundherum ist Land.', 'Das Meer ist am größten, sein Wasser ist salzig. Die anderen haben Süßwasser.'] },
    x7border: { pic: 68, lists: [{ head: 'Ordne vom kleinsten zum größten.', what: 'Gewässer', steps: ['eine Pfütze', 'ein Teich', 'ein See', 'das Meer'], pics: ['tx7b:puddle-muddy=eine Pfütze', 'tx7b:pond=ein Teich', 'camping/lake', 'tx7b:ocean=das Meer'] }] },
    choose: { lead: 'Lies jede Frage. Kreise die bessere Antwort ein.', items: [
      { s: 'Wo ist das Wasser salzig?', right: 'im Meer', wrong: ['in einem großen See'], g: 'salt' },
      { s: 'Was trocknet an einem sonnigen Tag aus?', right: 'eine Pfütze', wrong: ['ein großer See'], g: 'dry' },
      { s: 'Was ist größer: ein Teich oder ein See?', right: 'ein See', wrong: ['ein Teich'], g: 'big' },
      { s: 'Was ist kleiner: ein Bach oder ein Fluss?', right: 'ein Bach', wrong: ['ein Fluss'], g: 'small' },
      { s: 'Wo fließt das Wasser auf einem langen, schmalen Weg?', right: 'in einem Bach', wrong: ['im Meer'], g: 'flow' },
      { s: 'Wo ist rundherum Land?', right: 'um einen See', wrong: ['um einen Fluss'], g: 'land' },
    ] },
    x7bgrid: { pic: 84, lead: 'Schau dir jedes an. Kreise klein oder groß, rund oder lang und Süßwasser oder Salzwasser ein.', cols: [{ h: 'Größe', opts: ['klein', 'groß'] }, { h: 'Form', opts: ['rund', 'lang'] }, { h: 'Wasser', opts: ['Süßwasser', 'Salzwasser'] }], rows: [
      { pic: 'tx7b:puddle-muddy=eine Pfütze', name: 'eine Pfütze', ans: ['klein', 'rund', 'Süßwasser'] },
      { pic: 'tx7b:pond=ein Teich', name: 'ein Teich', ans: ['klein', 'rund', 'Süßwasser'] },
      { pic: 'tx7b:stream=ein Bach', name: 'ein Bach', ans: ['klein', 'lang', 'Süßwasser'] },
      { pic: 'camping/river', name: 'ein Fluss', ans: ['groß', 'lang', 'Süßwasser'] },
      { pic: 'camping/lake', name: 'ein See', ans: ['groß', 'rund', 'Süßwasser'] },
      { pic: 'tx7b:ocean=das Meer', name: 'das Meer', ans: ['groß', null, 'Salzwasser'], notes: [null, 'zu groß zum Sehen', null] },
    ] },
    x7bgrid2: { pic: 104, lead: 'Schau dir das Wasser auf jedem Bild an. Kreise seine Farbe ein, ob du den Grund siehst, und Süßwasser oder Salzwasser.', cols: [{ h: 'Farbe', opts: ['braun', 'grün', 'blau'] }, { h: 'Siehst du den Grund?', opts: ['ja', 'nein'] }, { h: 'Wasser', opts: ['Süßwasser', 'Salzwasser'] }], rows: [
      { pic: 'tx7b:puddle-muddy=eine Pfütze', name: 'eine schlammige Pfütze', ans: ['braun', 'nein', 'Süßwasser'] },
      { pic: 'tx7b:pond=ein Teich', name: 'ein Teich', ans: ['grün', 'nein', 'Süßwasser'] },
      { pic: 'tx7b:stream=ein Bach', name: 'ein Bach', ans: ['blau', 'ja', 'Süßwasser'] },
      { pic: 'tx7b:ocean=das Meer', name: 'das Meer', ans: ['blau', 'nein', 'Salzwasser'] },
    ] },
    write: { frames: [
      { prompt: 'Schreibe einen Unterschied zwischen dem Meer und einem See auf.', rows: 2, accept: 'ein richtiger Unterschied: das Meer hat Salzwasser, ein See Süßwasser; das Meer ist viel größer; das Meer hat hohe Wellen; man sieht nicht über das Meer' },
      { prompt: 'Schreibe einen Unterschied zwischen einem Bach und einem Teich auf.', rows: 2, accept: 'ein richtiger Unterschied: im Bach fließt das Wasser, im Teich steht es still; ein Bach ist lang und schmal, ein Teich rund; beim Bach sieht man oft den Grund' },
    ] },
  },
  /* G1-900 Vogel, Säugetier, Fisch. fry -> Fischlarve (German Sachunterricht: aus dem Fischei schlüpft eine Larve). */
  'G1-900': {
    lines: L('SU.3.1.s1'),
    teach: 'Zeigen Sie Bilder oder einen Film: ein Küken schlüpft, ein Fohlen trinkt bei seiner Mutter, aus Fischeiern schlüpfen winzige Fischlarven. Lesen Sie den Kasten vor. Stufe 1: das Kind nummeriert die Stufen beim Fisch und beim Huhn. Stufe 2: das Kind nummeriert die Stufen beim Pferd und füllt eine Tabelle aus: wie das Junge zur Welt kommt, wie es heißt und ob es Milch bei der Mutter trinkt. Stufe 3: das Kind beantwortet Fragen, die die drei Lebenswege vergleichen, und schreibt einen Unterschied auf.',
    note: 'Das Pferd ist ein Säugetier: sein Junges, das Fohlen, wird lebend geboren und trinkt Milch bei der Mutter. Ein Küken schlüpft aus einem Ei; ein junger Fisch (eine Fischlarve) schlüpft aus einem winzigen Ei im Wasser. Küken und Fischlarven trinken keine Milch.',
    plan: { 1: ['learn', 'order', 'order2'], 2: ['order3', 'x7bgrid:3'], 3: ['choose:5', 'write'] },
    learn: { title: 'Tiere wachsen und verändern sich', lines: ['Ein Vogel beginnt als Ei. Ein Küken schlüpft und wird ein Huhn oder ein Hahn.', 'Auch ein Fisch beginnt als Ei: Larve, junger Fisch, erwachsener Fisch.', 'Säugetiere werden lebend geboren. Ein Fohlen trinkt Milch bei der Mutter.'] },
    order: { lists: [{ head: 'Wie wächst ein Fisch?', what: 'Stufen', steps: ['Ein Fisch beginnt als winziges Ei im Wasser.', 'Aus dem Ei schlüpft eine winzige Fischlarve.', 'Die Fischlarve wächst zu einem jungen Fisch.', 'Der junge Fisch wird ein erwachsener Fisch.'], pics: ['tx7b:fish-eggs=Fischeier', 'tx7b:fish-fry=eine Fischlarve', 'tx7b:young-fish=ein junger Fisch', 'animals/fish'] }] },
    order2: { lists: [{ head: 'Wie wächst ein Huhn?', what: 'Stufen', steps: ['Eine Henne legt ein Ei.', 'Aus dem Ei schlüpft ein Küken.', 'Das Küken wächst zu einem Huhn.'], pics: ['bakery/egg', 'farm animals/chick', 'farm animals/hen'] }] },
    order3: { lists: [{ head: 'Wie wächst ein Pferd?', what: 'Stufen', steps: ['Ein Fohlen wird lebend geboren.', 'Das Fohlen trinkt Milch bei seiner Mutter.', 'Das Fohlen wird ein junges Pferd und frisst Gras.', 'Das Pferd ist erwachsen und kann selbst ein Fohlen bekommen.'] }] },
    choose: { lead: 'Denk an die drei Lebenswege. Welches Tier ist es? Kreise ein.', items: [
      { s: 'Welches wird lebend geboren?', right: 'ein Pferd', wrong: ['ein Huhn', 'ein Fisch'], g: 'born' },
      { s: 'Welches Junge trinkt Milch bei seiner Mutter?', right: 'ein Pferd', wrong: ['ein Huhn', 'ein Fisch'], g: 'milk' },
      { s: 'Welches schlüpft aus einem Ei im Wasser?', right: 'ein Fisch', wrong: ['ein Huhn', 'ein Pferd'], g: 'water' },
      { s: 'Welches Junge heißt Fischlarve?', right: 'ein Fisch', wrong: ['ein Huhn', 'ein Pferd'], g: 'fry' },
      { s: 'Welches Junge lebt im Wasser?', right: 'ein Fisch', wrong: ['ein Huhn', 'ein Pferd'], g: 'swim' },
      { s: 'Welches Junge heißt Küken?', right: 'ein Huhn', wrong: ['ein Pferd', 'ein Fisch'], g: 'chick' },
      { s: 'Welches legt Eier, die an Land schlüpfen?', right: 'ein Huhn', wrong: ['ein Pferd', 'ein Fisch'], g: 'land' },
    ] },
    x7bgrid: { lead: 'Fülle die Tabelle aus. Kreise in jedem Feld eine Antwort ein.', nameW: 84, cols: [{ h: 'Wie kommt das Junge zur Welt?', opts: ['schlüpft aus dem Ei', 'lebend geboren'], w: 206 }, { h: 'Das Junge heißt', opts: ['Küken', 'Fohlen', 'Fischlarve'], w: 88 }, { h: 'Trinkt Milch bei der Mutter?', opts: ['ja', 'nein'] }], rows: [
      { pic: 'farm animals/hen', name: 'ein Huhn', ans: ['schlüpft aus dem Ei', 'Küken', 'nein'] },
      { pic: 'farm animals/horse', name: 'ein Pferd', ans: ['lebend geboren', 'Fohlen', 'ja'] },
      { pic: 'animals/fish', name: 'ein Fisch', ans: ['schlüpft aus dem Ei', 'Fischlarve', 'nein'] },
    ] },
    write: { frames: [
      { prompt: 'Schreibe einen Unterschied zwischen dem Lebensweg eines Pferdes und dem eines Fisches auf.', rows: 2, accept: 'ein richtiger Unterschied: ein Fohlen wird lebend geboren, ein Fisch schlüpft aus dem Ei; ein Fohlen trinkt Milch, eine Fischlarve nicht; das Pferdejunge heißt Fohlen, das Fischjunge Fischlarve' },
      { prompt: 'Schreibe einen Unterschied zwischen dem Lebensweg eines Huhns und dem eines Pferdes auf.', rows: 2, accept: 'ein richtiger Unterschied: ein Küken schlüpft aus dem Ei, ein Fohlen wird lebend geboren; ein Fohlen trinkt Milch, ein Küken nicht; die Jungen heißen anders (Küken, Fohlen)' },
    ] },
  },
};

module.exports = { TX1, TX2, TX3, TX5, TX7B, L };
