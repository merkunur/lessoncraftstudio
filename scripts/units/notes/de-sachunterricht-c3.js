'use strict';
/**
 * Lehrerhinweise, Sachunterricht Vorschule und Klasse 1 bis 3 (C3): die 251 Stunden der deutschen Sachunterrichts-Einheiten,
 * die noch keinen Hinweis hatten, darunter die 34 neuen Einheiten de1-su-*, de2-su-* und de3-su-*. Geschrieben aus dem,
 * was die deutschen Blätter jeder Stufe drucken (Text-Dumps der Batches SU-B, SU-C, SU-D und der älteren Typen), nicht
 * aus den englischen Hinweisen übersetzt. Anrede: du.
 * `node scripts/units/notes/apply.js` führt diese Datei in frontend/content/units/points/de.json zusammen.
 */
module.exports = {
  loc: 'de',
  points: {
    // ── Wir sind eine Klasse ───────────────────────────────────────────────────────────────────────────────────────
    '1:rules-in-places': {
      title: 'Regeln an verschiedenen Orten',
      objective: 'Die Kinder ordnen Regeln dem Ort zu, an den sie gehören (Klassenzimmer, Bücherei, Schwimmbad, Straße), und sagen, wen die Regel schützt oder was ohne sie passieren würde.',
      routine: 'Ihr macht Ortsecken: In vier Ecken der Klasse hängen große Bilder vom Klassenzimmer, von der Bücherei, vom Schwimmbad und von der Straße. Du liest eine Regel vor und zeigst die Geste dazu (Hand heben, Finger an den Mund, langsam gehen, an der Ampel warten). Die Kinder gehen in die passende Ecke, ein Kind sagt dort, warum die Regel hier wichtig ist. Danach kommt das Blatt.',
      note: {
        mistake: 'Kinder ordnen nach dem, was sie sehen, statt die Regel zu hören: Bücher gibt es auch im Klassenzimmer. Manche meinen, Regeln seien zum Schimpfen da, und nennen nur Verbote. Beim Schwimmbad überhören sie den Grund „Der Boden ist nass“.',
        words: 'Sag: „Jeder Ort hat Regeln, die zu dem passen, was die Menschen dort tun.“ Frag: „Warum braucht das Schwimmbad diese Regel? Was könnte passieren?“ Wenn ein Kind sagt, man meldet sich auch in der Bücherei: „Stimmt. Wo gehört die Regel am meisten hin?“',
        watch: 'Das leichtere Blatt hat drei Regeln und drei Orte, das Blatt für alle alle vier mit dem Schwimmbad, das schwerere dazu eine eigene Regel für den Schulhof im Satz „Wir …, damit …“. Lies jede Regel vor; die Kinder müssen nicht allein lesen. Richtig: leise sprechen in der Bücherei, langsam gehen im Schwimmbad, melden im Klassenzimmer, warten, bis die Fußgängerampel grün ist, an der Straße. Bei der eigenen Regel zählt jede Regel mit einem passenden Grund.',
      },
    },
    '1:class-meeting': {
      title: 'Klassenrat: Gesprächsregeln und Klassendienste',
      objective: 'Die Kinder halten einen ersten Klassenrat mit drei Gesprächsregeln, sagen wieder, was ein anderes Kind gesagt hat, bevor sie ihre Meinung sagen, und beschließen mit Strichliste, wie die Klassendienste wechseln.',
      routine: 'Ihr sitzt im Stuhlkreis, in der Mitte liegt ein Redestein. Auf einem Lernplakat stehen die drei Gesprächsregeln mit Bildzeichen: Es spricht immer nur einer, schau das Kind an, das spricht, warte, bis du dran bist. Thema ist: Wie oft wechseln unsere Dienste? Wer den Stein hat, beginnt mit „Lea hat gesagt …, ich denke …“. Zum Schluss stimmt ihr ab, du machst an der Tafel für jede Stimme einen Strich.',
      note: {
        mistake: 'Kinder reden durcheinander oder wiederholen ihre eigene Idee statt der des anderen Kindes. Manche nutzen den Klassenrat, um ein Kind zu verpetzen. Wer bei der Abstimmung verliert, findet sie ungerecht.',
        words: 'Mach es vor: „Ben hat gesagt, die Dienste sollen jede Woche wechseln. Ich denke, das ist gerecht.“ Sag: „Im Klassenrat reden wir über Sachen, nicht gegen ein Kind.“ Nach der Abstimmung: „Wer nicht gewonnen hat, wurde trotzdem gehört. Wir machen es jetzt so, wie die meisten wollen.“',
        watch: 'Gesprächsregeln und Klassendienste: Auf dem leichteren Blatt kreuzen die Kinder die Regeln an und malen ihre Idee, auf dem Blatt für alle schreiben sie „… hat gesagt“ und „Ich denke“ und kreisen einen Dienst und den Wechsel ein, auf dem schwereren schreiben sie ihren Wunschdienst und den Beschluss. Das Protokoll hat Tagesordnung, Vorschlag, Strichliste und Beschluss; auf dem schwereren Protokoll kommen die Ämter Gesprächsleitung und Protokollführung dazu. Ein leeres Kästchen bei den Regeln ist ehrlich. Bei Gleichstand wird neu abgestimmt.',
      },
    },
    '1:good-citizen': {
      title: 'Gut zusammenleben: zuverlässig, ehrlich, freundlich, gerecht',
      objective: 'Die Kinder entscheiden in kurzen Geschichten, was ein Kind richtig macht, und finden das Wort dazu: zuverlässig, ehrlich, freundlich oder gerecht.',
      routine: 'Vier Wortkarten mit Bildzeichen liegen im Kreis: zuverlässig (Gießkanne), ehrlich (Mund), freundlich (Herz), gerecht (Waage). Du spielst mit einer Handpuppe kleine Szenen vor: Die Puppe vergisst den Tafeldienst, oder sie teilt die Kreide gerecht. Die Kinder stellen sich zu der Karte, die passt, und spielen die Szene einmal richtig nach. Erst danach liest du die Geschichten des Blattes vor.',
      note: {
        mistake: 'Kinder nennen jede gute Tat „freundlich“. Bei Maja meinen manche, „Ich nicht“ sei klüger, weil man dann keinen Ärger bekommt. Das Kind mit der anderen Wahl halten sie für ein böses Kind.',
        words: 'Sag: „Ehrlich: Du sagst die Wahrheit. Freundlich: Du sorgst dafür, dass es einem anderen gut geht. Zuverlässig: Du machst, was du versprochen hast. Gerecht: Alle kommen dran.“ Frag bei Maja: „Was hat Maja gemacht? Sie hat die Wahrheit gesagt. Wie heißt das?“',
        watch: 'Das leichtere Blatt hat zwei Geschichten (Leon und die Fische, Ben und das Kind allein) mit zwei Bildern und „oder“, das Blatt für alle alle vier mit zwei Sätzen, das schwerere dazu „Noch eine“: Einem Freund fällt die Buntstiftschachtel herunter, das Kind schreibt, was es tun würde. Richtig: Leon füttert die Fische (zuverlässig), Ben fragt das Kind (freundlich), sie wechseln sich ab (gerecht), Maja sagt „Ich war es“ (ehrlich). Begründet ein Kind gut ein anderes Wort, nimm es ernst.',
      },
    },
    '1:different-ways-to-learn': {
      title: 'Voneinander lernen, aus Fehlern lernen',
      objective: 'Die Kinder unterscheiden, was Kindern hilft und was ihnen wehtut, wenn sie anders lernen oder etwas anderes brauchen: mehr Zeit, ein Hörgerät, eine Brille, einen Rollstuhl, Hilfe beim Deutschlernen. Sie wissen: Vor dem Helfen fragen, nie auslachen, aus Fehlern lernen wir.',
      routine: 'Alle schreiben ihren Namen einmal mit der Hand, mit der sie sonst nicht schreiben. Du drängelst dabei: „Schneller!“ Dann sprecht ihr darüber: Wie fühlt sich das an? Was hätte geholfen? Danach schreibst du absichtlich ein Wort falsch an die Tafel, die Kinder finden den Fehler, und du sagst: „Danke, so lerne ich.“ Sammelt auf einem Plakat Sätze, die helfen.',
      note: {
        mistake: 'Kinder meinen, helfen heißt, die Arbeit für das andere Kind zu machen. Ein Kind nachzumachen oder über ein falsch gelesenes Wort zu lachen halten sie für Spaß. Manche glauben, ein Kind im Rollstuhl wolle nicht mitspielen.',
        words: 'Sag: „Alle lernen anders. Wir sind geduldig, freundlich und hilfsbereit. Wir fragen, bevor wir helfen, und wir lachen nie jemanden aus.“ Frag bei jeder Karte: „Hilft das oder tut es weh? Was könntest du stattdessen sagen?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Karten „hilft“ oder „tut weh“ ein, auf dem Blatt für alle bei zwei Karten und kreuzen dann bei Aufgaben die beste Antwort an (Ben trägt zum ersten Mal eine Brille), auf dem schwereren bei drei Karten, zwei Aufgaben und einem eigenen Satz. Bei Ava hilft leise arbeiten, nicht ihr Blatt fertig machen. Sprich nie über ein Kind der Klasse als Beispiel; Kinder mit Brille oder Hörgerät entscheiden selbst, ob sie erzählen.',
      },
    },
    // ── Sicher auf dem Schulweg ────────────────────────────────────────────────────────────────────────────────────
    '1:my-way-to-school-map': {
      title: 'Mein Schulweg als Karte',
      objective: 'Die Kinder zeichnen ihren Schulweg von oben als Karte von zu Hause bis zur Schule, markieren eine gefährliche Stelle rot und eine sichere grün und sagen, warum die Stelle gefährlich ist.',
      routine: 'Ihr baut auf dem Boden eine Bodenkarte: Kreppband ist die Straße, Bauklötze sind Häuser, ein Papierstreifen ist der Zebrastreifen, ein Klotz mit Bild ist die Schule. Schaut gemeinsam von oben drauf: So sieht eine Karte aus. Ein Kind führt eine Spielfigur von „Zuhause“ zur Schule und sagt, wo es aufpasst. Die anderen legen einen roten Muggelstein an gefährliche Stellen und einen grünen an sichere.',
      note: {
        mistake: 'Kinder malen die Häuser von vorn statt von oben und verlieren den Weg. Sie halten den Zebrastreifen für ganz sicher und vergessen, dass Autos erst anhalten müssen. Einfahrten und parkende Autos sehen sie nicht als Gefahr.',
        words: 'Sag: „Eine Karte zeigt alles von oben, wie ein Vogel es sieht.“ Frag: „Wo musst du stehen bleiben? Warum ist es dort gefährlich? Wo ist es sicher?“ Am Zebrastreifen: „Erst schauen, ob die Autos anhalten, dann gehen.“',
        watch: 'Auf dem leichteren Blatt malen die Kinder nur den Weg zwischen Zuhause und Schule, auf dem Blatt für alle dazu einen roten Punkt an einer gefährlichen und einen grünen an einer sicheren Stelle (die Zeichen dafür stehen oben), auf dem schwereren schreiben sie, warum die Stelle gefährlich ist. Jedes Kind darf einen ausgedachten Weg malen, wenn es nicht zeigen möchte, wo es wohnt. Gefährlich sind zum Beispiel Kreuzungen ohne Ampel, Einfahrten und Lücken zwischen parkenden Autos.',
      },
    },
    // ── Herbst: Bäume, Blätter und Früchte ──────────────────────────────────────────────────────────────────────────
    '1:conifers': {
      title: 'Nadelbäume: Fichte, Kiefer und Tanne',
      objective: 'Die Kinder unterscheiden Fichte, Kiefer und Tanne an Nadeln und Zapfen, ordnen jedem Baum seinen Zweig zu und erkennen die Bäume an kurzen Rätseln.',
      routine: 'Du legst je einen Zweig von Fichte, Kiefer und Tanne und Zapfen vom Waldboden auf den Tisch. Die Kinder fühlen mit geschlossenen Augen: Welche Nadeln stechen? Sie zählen bei der Kiefer, wie viele Nadeln zusammen wachsen, und drehen den Tannenzweig um, um die zwei weißen Streifen zu sehen. Sprecht den Merkspruch: „Die Fichte sticht, die Tanne nicht.“ Nichts in den Mund nehmen, danach Hände waschen.',
      note: {
        mistake: 'Kinder sagen zu jedem Zapfen „Tannenzapfen“. Ein ganzer Zapfen vom Waldboden ist aber fast immer ein Fichten- oder Kiefernzapfen: Tannenzapfen stehen aufrecht und zerfallen am Baum. Fichte und Tanne verwechseln sie, weil beide kurze Nadeln haben.',
        words: 'Sag: „Die Fichte sticht, die Tanne nicht. Die Kiefer hat lange Nadeln, immer zu zweit.“ Frag: „Hängt der Zapfen nach unten oder steht er nach oben? Ist die Nadel weich oder spitz?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder zwei Zweige mit Fichte und Kiefer und malen den Nadelbaum, den sie beim Waldgang gefunden haben. Auf dem Blatt für alle kommen die Tanne und die drei Zapfen dazu. Auf dem schwereren verbinden sie drei Zweige und kreuzen bei fünf Rätseln „Wer bin ich?“ den Baum an; lies sie vor. Lösung: lange Nadeln zu zweit und Stamm oben rötlich: Kiefer; weich mit weißen Streifen: Tanne; Zapfen hängen und Nadeln stechen: Fichte. Nach dem Waldgang nach Zecken schauen.',
      },
    },
    '1:mushrooms-look-never-taste': {
      title: 'Pilze im Wald: anschauen, nie probieren',
      objective: 'Die Kinder benennen Hut, Stiel und Lamellen eines Pilzes, unterscheiden Pilze von Pflanzen und wissen: Pilze im Wald nur anschauen, nicht anfassen, nie probieren.',
      routine: 'Du bringst Champignons aus dem Supermarkt mit und schneidest einen längs auf. Die Kinder schauen mit der Lupe unter den Hut und finden die Lamellen. Einen offenen Hut legt ihr mit den Lamellen nach unten auf weißes Papier und deckt ein Glas darüber: Am nächsten Tag liegt dort ein brauner Sporenabdruck. Die Pilze werden in der Klasse nicht gegessen; danach Hände waschen.',
      note: {
        mistake: 'Kinder halten Pilze für Pflanzen, weil sie im Boden wachsen. Sie meinen, ein Pilz aus dem Wald sei essbar, wenn er so aussieht wie im Laden. Moos zählen manche zu den Pilzen, weil es im Wald am Boden wächst.',
        words: 'Sag: „Ein Pilz ist keine Pflanze und kein Tier. Er hat keine grünen Blätter.“ Merksatz zum Mitsprechen: „Pilze nur anschauen, nicht anfassen, nie probieren!“ Frag: „Warum probiert man nie einen Pilz, den man findet?“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder die Zahl zu Hut, Stiel und Lamellen und kreuzen bei fünf Bildern Pilz oder Pflanze an (Klee, Champignon, Pfifferling, Löwenzahn, Parasol), auf dem Blatt für alle schreiben sie die Wörter selbst, auf dem schwereren kommen Moos und Heidelbeerstrauch dazu und ein Satz: Ein Pilz kann giftig sein. Auch Champignon und Pfifferling aus dem Laden pflücken Kinder im Wald nicht: Giftige Pilze sehen ihnen ähnlich. Wer doch einen Pilz angefasst hat, wäscht sich die Hände.',
      },
    },
    '1:migrating-birds': {
      title: 'Zugvögel und Standvögel',
      objective: 'Die Kinder unterscheiden Vögel, die im Herbst nach Süden fliegen (Schwalbe, Storch, Kranich, Kuckuck), von Vögeln, die im Winter hierbleiben (Amsel, Blaumeise, Spatz), und erklären es mit dem Futter.',
      routine: 'Auf dem Schulhof spielt ihr „Herbst“: Jedes Kind zieht eine Vogelkarte. Auf der einen Seite des Hofs ist „Süden, wo es warm ist“, auf der anderen das Futterhaus. Du rufst: „Es wird kalt, die Insekten sind weg!“ Die Zugvögel fliegen mit ausgebreiteten Armen in den Süden, die Standvögel bleiben am Futterhaus. Danach prüft ihr gemeinsam, ob jeder Vogel richtig steht, und sagt, was er frisst.',
      note: {
        mistake: 'Kinder meinen, Vögel fliegen weg, weil ihnen kalt ist, nicht weil das Futter fehlt. Sie denken, Vögel fliegen in den Norden. Weil man im Winter weniger Vögel sieht, glauben manche, alle seien fortgeflogen.',
        words: 'Sag: „Die Schwalbe fängt Insekten in der Luft. Im Winter fliegen hier keine, darum fliegt sie nach Süden.“ Frag: „Was frisst die Amsel im Winter? Wo findet die Blaumeise Futter?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei vier Vögeln (Schwalbe, Blaumeise, Amsel, Storch) an und dann, ob die Vögel nach Süden oder Norden fliegen. Auf dem Blatt für alle sind es acht Vögel. Auf dem schwereren sind es sechs Vögel, zwei Sätze zum Ankreuzen (die Amsel findet sehr wohl Futter) und ein Satz, was Standvögel fressen: Samen, Körner, Beeren, Würmer, Futter aus dem Futterhaus. Manche Störche überwintern heute in Spanien oder bleiben sogar hier; der Storch bleibt trotzdem ein Zugvogel.',
      },
    },
    // ── Mein Körper und meine Sinne ─────────────────────────────────────────────────────────────────────────────────
    '2:protect-five-senses': {
      title: 'Meine Sinne schützen',
      objective: 'Die Kinder ordnen jedem Sinn sein Körperteil zu und nennen einen Schutz: Sonnenbrille und Schwimmbrille, leise Kopfhörer und zugehaltene Ohren, nicht an Putzmitteln riechen, nur essen, was ein vertrauter Erwachsener erlaubt, Sonnencreme und Ofenhandschuh.',
      routine: 'Du bringst eine Schutzkiste mit: Sonnenbrille, Schwimmbrille, Kopfhörer, Sonnenhut, Sonnencreme, Ofenhandschuh. Jedes Kind zieht einen Gegenstand, zeigt, welches Körperteil er schützt, und legt ihn auf das passende Sinnesplakat (Auge, Ohr, Nase, Zunge, Haut). Für die Nase gibt es nur ein Bild einer Putzmittelflasche: An echten Putzmitteln riecht niemand.',
      note: {
        mistake: 'Kinder meinen, eine Sonnenbrille erlaube, in die Sonne zu schauen. Laute Musik im Kopfhörer halten sie für harmlos, wenn sie ihnen gefällt. Die Haut nennen sie nicht als Sinnesorgan.',
        words: 'Sag: „Wir haben fünf Sinne: sehen, hören, riechen, schmecken und fühlen. Jeder braucht Schutz.“ Frag: „Welchen Sinn schützt der Ofenhandschuh? Was machst du, wenn an Silvester ganz nah ein Feuerwerk knallt?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder das richtige Bild ein (Sonnenbrille, Sonnenhut, Sonnencreme). Auf dem Blatt für alle kommen Bilder und zwei Fragen mit der besten Antwort dazu (Kopfhörer leiser stellen, die Ohren zuhalten). Auf dem schwereren kreisen sie bei vier Regeln den Sinn ein, beantworten zwei Fragen und schreiben einen eigenen Satz. Kinder mit Hörgerät oder Brille sind gute Fachleute: Lass sie erzählen, wenn sie möchten.',
      },
    },
    '2:my-two-trusted-adults': {
      title: 'Zwei Vertrauenspersonen für mich',
      objective: 'Die Kinder unterscheiden, wer eine Vertrauensperson sein kann (Lehrerin, Schulsozialarbeiterin, Trainerin, eine Nachbarin, die die Familie gut kennt) und wer nicht, und wählen zu Hause mit ihren Eltern oder den Erwachsenen, bei denen sie leben, zwei Vertrauenspersonen außerhalb der Familie.',
      routine: 'Jedes Kind legt seine Hand auf ein Blatt und umfährt sie: die Vertrauenshand. Auf jeden Finger malt oder schreibt es einen Menschen, dem es vertraut. Im Kreis erzählen Freiwillige, wer auf ihrer Hand ist. Dann fragst du: „Wer von deiner Hand wohnt nicht bei dir?“ Die Kinder malen bei zwei solchen Fingern einen Stern. Die Hand nehmen sie mit nach Hause.',
      note: {
        mistake: 'Kinder halten jeden freundlichen Erwachsenen für eine Vertrauensperson, auch jemanden, den sie im Internet kennengelernt haben. Ein Geheimnis, das Bauchweh macht, halten sie für ein Versprechen, das man halten muss.',
        words: 'Sag: „Eine Vertrauensperson hilft dir und beschützt dich. Sie verlangt nie ein Geheimnis, das dir Bauchweh macht. Ein Geheimnis, das dir Bauchweh macht, darfst du immer erzählen, auch wenn du versprochen hast, es nicht zu tun. Das ist kein Petzen.“ Frag: „Ein Erwachsener sagt: Erzähl niemandem etwas davon. Was tust du?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt sortieren die Kinder zwei Karten, auf dem Blatt für alle drei, auf dem schwereren zwei Karten und eine Frage mit der besseren Antwort (Nein, ich sage es meinen Eltern oder meiner Lehrerin). Den Plan mit Namen und Telefonnummern füllen sie zu Hause mit den Eltern aus; Nummern sammelst du nicht ein. Kann ein Kind niemanden nennen, sprich allein mit ihm und zieh die Schulsozialarbeit hinzu. Die 112 ist nur für Notfälle. Für Kinder gibt es die Nummer gegen Kummer, 116 111; der Anruf kostet nichts. Schreib sie an die Tafel.',
      },
    },
    '1:my-body-belongs-to-me': {
      title: 'Mein Körper gehört mir: Körperteile richtig benennen',
      objective: 'Die Kinder benennen Körperteile, auch die privaten unter der Badekleidung, mit den richtigen Wörtern, wissen, dass ihr Körper ihnen gehört, und unterscheiden gute von schlechten Geheimnissen.',
      routine: 'Jedes Kind hat eine grüne und eine rote Karte. Du liest kurze Situationen vor: „Oma umarmt dich zur Begrüßung, und du magst das.“ „Jemand kitzelt dich weiter, obwohl du Stopp gesagt hast.“ „Du sollst eine Geburtstagsüberraschung geheim halten.“ Die Kinder zeigen grün für ein gutes Gefühl, rot für ein Nein-Gefühl. Sprecht darüber, dass jedes Kind selbst spürt, was es mag.',
      note: {
        mistake: 'Kinder kichern bei den Wörtern für die privaten Körperteile oder benutzen nur Kosenamen. Sie meinen, wer sie mag, dürfe sie immer anfassen. Manche glauben, sie seien schuld, wenn ihnen jemand etwas tut, das sie nicht wollen.',
        words: 'Sag ruhig und sachlich: „Penis, Hoden, Vulva und Po sind die richtigen Wörter, so wie Knie und Schulter.“ Sag: „Dein Körper gehört dir. Du bist nie schuld, wenn dir jemand etwas tut, das du nicht willst.“ Frag: „Ist das ein gutes oder ein schlechtes Geheimnis?“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder Zahlen zu sechs Körperteilen und kreuzen bei drei Sätzen richtig oder falsch an. Auf dem Blatt für alle kreuzen sie dazu an, welche Wörter unter der Badekleidung sind. Auf dem schwereren schreiben sie zusätzlich, wer ihnen helfen darf (die Erwachsenen, bei denen sie leben; beim Arzt die Ärztin oder der Arzt, wenn eine Vertrauensperson dabei ist). Informiere die Eltern vorher über die Stunde. Sagt ein Kind etwas, das dich beunruhigt, frag vor der Klasse nicht nach. Hör später in Ruhe zu, versprich nicht, es für dich zu behalten, schreib auf, was es gesagt hat, und sprich noch am selben Tag mit der Schulleitung.',
      },
    },
    // ── Gesund essen, Zähne putzen, fit bleiben ─────────────────────────────────────────────────────────────────────
    '1:food-groups': {
      title: 'Lebensmittel nach Gruppen sortieren',
      objective: 'Die Kinder ordnen Lebensmittel nach Bildern den vier Gruppen Obst, Gemüse, Getreide sowie Fleisch, Fisch und Eier zu und sagen, woran sie die Gruppe erkennen.',
      routine: 'Ihr spielt Kaufladen: Vier Regalbretter oder Kisten tragen die Schilder Obst, Gemüse, Getreide und Fleisch, Fisch, Eier. Du packst einen Einkaufskorb aus (echtes Obst und Gemüse, eine Packung Haferflocken, Brot, ein Ei, leere Verpackungen von Wurst und Fisch). Die Kinder räumen jedes Stück ins richtige Regal und sagen, warum. Frag vorher nach Allergien; gegessen wird nichts.',
      note: {
        mistake: 'Kinder erkennen Haferflocken, Toast und Baguette nicht als Getreide, weil man das Korn nicht mehr sieht. Salat und Sellerie halten manche für Obst. Schinken erkennen sie nicht als Fleisch.',
        words: 'Sag: „Brot, Toast und Haferflocken werden aus Getreidekörnern gemacht.“ Frag: „Ist es Obst oder Gemüse? Ist es aus Korn gemacht? Kommt es von einem Tier?“',
        watch: 'Auf dem leichteren Blatt sind es vier Lebensmittel, auf dem Blatt für alle acht, auf dem schwereren zwölf; jede Gruppe kommt mehrmals vor. Die Bilder haben keine Namen: Benenne sie vorher gemeinsam (Sellerie, Schinken, Baguette). Milch und Käse kommen auf diesem Blatt nicht vor; frag zum Schluss, wo sie hingehören würden: in eine eigene Gruppe, die Milchprodukte. Das Ei gehört hier zu Fleisch, Fisch, Eier.',
      },
    },
    '1:find-the-added-sugar': {
      title: 'Wie viel Zucker steckt darin?',
      objective: 'Die Kinder unterscheiden Essen und Getränke mit zugesetztem Zucker (Cola, Bonbons, Kekse) von solchen ohne (Obst, Gemüse, Milch, Wasser) und finden auf einer Zutatenliste die Wörter Zucker, Sirup, Honig und Traubenzucker.',
      routine: 'Ihr werdet Zuckerdetektive: Du bringst leere Packungen mit (Kakaopulver, Ketchup, Müsli, Naturjoghurt, Haferflocken, Apfelmus ohne Zucker). Du liest die Zutatenliste langsam vor, die Kinder heben die Hand, sobald sie Zucker, Sirup, Honig oder Traubenzucker hören, und kleben einen roten Punkt auf die Packung. Zum Schluss stehen die Packungen in zwei Reihen: mit und ohne zugesetzten Zucker.',
      note: {
        mistake: 'Kinder sagen: „Obst hat doch Zucker!“ Sie unterscheiden nicht zwischen dem eigenen Zucker im Obst oder in der Milch und dem Zucker, der beim Herstellen dazukommt. Glukosesirup und Honig erkennen sie nicht als Zucker.',
        words: 'Sag: „Zugesetzter Zucker kommt beim Herstellen dazu. Auf der Packung heißt er Zucker, Sirup, Honig oder Traubenzucker.“ Frag: „Was steht hier auf der Liste? Ist das Zucker unter einem anderen Namen?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei fünf Bildern „Zucker zugesetzt“ oder „kein Zucker zugesetzt“ ein. Auf dem Blatt für alle sortieren sie drei Bilder und lesen dann drei Zutatenlisten. Auf dem schwereren lesen sie fünf Zutatenlisten (Glukosesirup und Honig sind zugesetzter Zucker) und nennen ein Getränk und einen Snack ohne zugesetzten Zucker. Lies die Listen vor, wo ein Kind noch nicht liest. Kein Essen ist „verboten“: Süßes gibt es manchmal, nicht jeden Tag.',
      },
    },
    '1:healthy-lunchbox': {
      title: 'Mein gesundes Pausenbrot',
      objective: 'Die Kinder packen eine Brotdose für einen langen Schulvormittag, ordnen jedes Lebensmittel einem Feld des Ernährungskreises zu und erkennen, was nicht in die Brotdose gehört.',
      routine: 'Ihr macht eine Pausenbrot-Werkstatt: Alle waschen die Hände, du fragst nach Allergien. In Gruppen belegen die Kinder Vollkornbrot mit Frischkäse und Gurkenscheiben, schneiden Möhren und Apfel mit Kindermessern (schneiden auf dem Brett, weg vom Körper) und füllen Wasser in die Trinkflasche. Jede Gruppe zeigt ihre Dose und sagt, was aus welchem Feld des Ernährungskreises kommt. Dann esst ihr gemeinsam.',
      note: {
        mistake: 'Kinder legen Kuchen oder Schokolade in die Dose, „weil es satt macht“. Wasser ordnen sie keinem Feld zu. Joghurt und Käse erkennen sie nicht als Milchprodukte.',
        words: 'Sag: „Vollkorn macht lange satt, Obst und Gemüse geben Vitamine, Milchprodukte machen die Knochen stark, und Wasser löscht den Durst.“ Frag: „Aus welchem Feld kommt das? Was fehlt noch in deiner Dose?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder aus sechs Bildern an, was sie einpacken (Brötchen, Möhre, Wasser). Auf dem Blatt für alle kreuzen sie das Feld an (Getreide, Gemüse, Obst, Milchprodukte) und die Süßigkeit. Auf dem schwereren gibt es auch „Getränk“ und „nicht in die Brotdose“ (Bonbon, Kuchen) und einen Satz, warum die Dose gut ist. Im Ernährungskreis der DGE stehen die Getränke in der Mitte. Kinder, deren Dose anders aussieht, werden nicht bloßgestellt.',
      },
    },
    // ── Zeit: Tag, Jahr, früher und heute ───────────────────────────────────────────────────────────────────────────
    '1:media-in-my-day#teach-media-in-my-day': {
      title: 'Medien in meinem Alltag',
      objective: 'Die Kinder ordnen Medien danach, ob sie zum Hören, zum Lesen auf Papier oder mit Bildschirm sind, und erzählen, welche Medien sie gestern wie lange benutzt haben.',
      routine: 'Ihr packt eine Medienkiste aus: ein Buch, eine Kinderzeitschrift, einen Brief, ein Radio, eine Hörspiel-CD, ein ausgeschaltetes Tablet. Auf dem Boden liegen drei Reifen mit den Zeichen Ohr, Papier und Bildschirm. Die Kinder legen jedes Medium in einen Reifen und sagen, was man damit macht. Dann zeigen sie mit Daumen hoch, zur Seite oder runter, ob sie es gestern lange, kurz oder gar nicht benutzt haben.',
      note: {
        mistake: 'Kinder verwechseln das Gerät mit dem, was darauf läuft: Ein Hörspiel kann auch auf dem Tablet laufen und bleibt zum Hören. Den Brief halten sie nicht für ein Medium. Manche meinen, nur Bildschirme seien Medien.',
        words: 'Sag: „Medien bringen uns Geschichten, Musik und Nachrichten. Manche hören wir, manche lesen wir auf Papier, manche haben einen Bildschirm.“ Frag: „Was tust du mit dem Radio: hören, lesen oder schauen?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei sechs Medien an, auf dem Blatt für alle bei acht. Auf dem schwereren kreuzen sie bei vier Medien an, füllen ein kleines Medientagebuch für gestern aus (gar nicht, kurz, lange bei Buch, Hörspiel, Tablet) und schreiben, welches Medium sie am liebsten mögen und warum. Im Medientagebuch gibt es keine falsche Antwort. Bewerte die Bildschirmzeit eines Kindes nicht vor der Klasse.',
      },
    },
    '1:old-postcard-clues': {
      title: 'Spuren auf einer alten Postkarte',
      objective: 'Die Kinder lesen auf der Vorder- und Rückseite einer alten Postkarte ab, wer das Foto gemacht hat, wann und wo, und sagen, was das Bild über das Leben früher zeigt.',
      routine: 'Du bringst echte alte Postkarten mit (von den Großeltern oder vom Flohmarkt) oder eine vergrößerte Kopie. Die Kinder sind Detektive: Mit der Lupe suchen sie auf der Rückseite die Jahreszahl, den Ort und den Namen des Fotografen und auf der Vorderseite, was anders aussieht als heute (Autos, Kleidung, Ladenschilder). Jede Spur bekommt ein Kärtchen an der Tafel: wer, wann, wo.',
      note: {
        mistake: 'Kinder halten den Namen auf dem Ladenschild der Vorderseite für den Fotografen. Bei der Jahreszahl wählen sie die Zahl, die ihnen am größten oder am vertrautesten vorkommt. Sie raten aus dem Bild, statt auf der Rückseite nachzuschauen.',
        words: 'Sag: „Eine alte Postkarte verrät uns etwas, wenn wir genau suchen.“ Frag: „Wo steht, wer das Foto gemacht hat? Wo steht das Jahr? Was siehst du, das es heute nicht mehr so gibt?“',
        watch: 'Auf dem leichteren Blatt sind die Hinweise schon eingekreist, die Kinder kreisen bei zwei Fragen die Antwort ein. Auf dem Blatt für alle suchen sie die Hinweise selbst. Auf dem schwereren beantworten sie drei Fragen (wer, wann, wo) und schreiben einen Satz „1950 haben die Menschen …“. Es zählt nur, was man auf dem Foto wirklich sieht. Die Postkarten jeder Stufe tragen andere Namen und Jahre: Prüfe am Lösungsteil des Blattes, das du ausgeteilt hast.',
      },
    },
    '1:ask-someone-older': {
      title: 'Frag einen älteren Menschen: ein Interview',
      objective: 'Die Kinder bereiten Fragen vor, befragen einen älteren Menschen, den sie kennen, über seine Kindheit, halten die Antworten fest und erzählen der Klasse, was sie über früher erfahren haben.',
      routine: 'Ihr übt das Interview in der Klasse: Ein älterer Gast (die Hausmeisterin, eine Lesepatin oder du selbst) setzt sich in die Mitte. Die Kinder stellen mit einem Mikrofon aus Papier Fragen: „Als du klein warst: Was hast du gespielt? Wie bist du zur Schule gekommen?“ Nach jeder Antwort wiederholt ein Kind sie in einem Satz. Gemeinsam sammelt ihr gute Fragen an der Tafel.',
      note: {
        mistake: 'Kinder stellen Fragen, die man mit Ja oder Nein beantwortet, oder hören nicht auf die Antwort, weil sie schon die nächste Frage stellen. Manche halten „früher“ für die Zeit der Ritter.',
        words: 'Sag: „Ein guter Interviewer fragt und hört dann gut zu.“ Frag nach dem Interview: „Was war früher anders als heute? Was ist gleich geblieben?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder die Antworten auf zwei Fragen (Mittagessen, Schulweg), auf dem Blatt für alle schreiben sie die Antworten auf drei Fragen, auf dem schwereren kommen eine eigene Frage und „Ich weiß jetzt:“ dazu. Nicht jedes Kind hat Großeltern in der Nähe: Jeder ältere Mensch zählt, auch eine Nachbarin oder ein Anruf. Für die Antworten darf ein Erwachsener beim Schreiben helfen.',
      },
    },
    // ── Frühling: Frühblüher und Samen ──────────────────────────────────────────────────────────────────────────────
    '1:sow-and-plant': {
      title: 'Säen und pflanzen: Schritte und Gartengeräte',
      objective: 'Die Kinder benennen Gartengeräte (Gießkanne, Harke, Spaten, Pflanzkelle, Handschuhe), säen Radieschen in der richtigen Reihenfolge und nennen eine Regel für den sicheren Umgang mit den Geräten.',
      routine: 'Ihr sät Radieschen in einen Balkonkasten oder ins Schulbeet. Du zeigst jedes Gerät und sagst die Regel dazu: Die Harke liegt mit den Zinken nach unten, Spaten und Harke tragen wir mit der Spitze nach unten. Die Kinder ziehen mit dem Finger eine Rille, legen die Samen hinein, decken sie mit Erde zu und gießen. Danach waschen alle die Hände. Hängt ein Schild mit dem Datum an den Kasten.',
      note: {
        mistake: 'Kinder legen die Samen tief in die Erde oder schwemmen sie beim Gießen weg. Spaten und Harke verwechseln sie; manche lassen die Harke mit den Zinken nach oben liegen. Sie meinen, nach dem Säen sei man fertig.',
        words: 'Sag: „Erst die Rille, dann die Samen, dann Erde darüber, dann gießen.“ Frag: „Welches Gerät gräbt die Erde um? Mit welchem machst du die Erde glatt?“ In Bayern heißt die Harke oft Rechen; beide Wörter sind richtig.',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder drei Geräte mit ihrem Namen und nummerieren drei Schritte. Auf dem Blatt für alle sind es fünf Geräte und fünf Schritte vom Säen bis zur Ernte. Auf dem schwereren schreiben sie dazu eine Regel für die Harke. Reihenfolge: Rille ziehen, Samen hineinlegen, mit Erde zudecken, gießen, nach etwa vier Wochen ernten. Haltet die Erde feucht und haltet nach dem Keimen fest, was ihr seht.',
      },
    },
    // ── Tiere um uns: Haustiere und Bauernhof ───────────────────────────────────────────────────────────────────────
    '1:animal-classes-coverings': {
      title: 'Tiergruppen und ihre Körperbedeckung',
      objective: 'Die Kinder ordnen Tiere den Gruppen Säugetiere, Vögel und Reptilien zu und verbinden jedes Tier mit seiner Körperbedeckung: Fell, Federn oder Schuppen.',
      routine: 'Ihr fühlt in einer Fühlkiste: eine Feder, ein Stück Schafwolle oder Fell und einen ganzen Fisch von der Fischtheke, dessen Schuppen die Kinder mit dem Finger gegen den Strich spüren. Zu jedem Fühlstück hängst du ein Tierbild an die Tafel. Die Kinder sagen, wie es sich anfühlt und wozu es dem Tier hilft: Fell wärmt, Federn wärmen und helfen beim Fliegen, Schuppen schützen. Danach Hände waschen.',
      note: {
        mistake: 'Kinder ordnen nach dem Lebensraum statt nach der Haut: Die Ente schwimmt, also hat sie Schuppen. Den Pinguin halten sie nicht für einen Vogel, weil er nicht fliegt. Schlangen halten sie für glitschig und nass.',
        words: 'Sag: „Die meisten Säugetiere haben Fell, Vögel haben Federn, Reptilien haben Schuppen.“ Frag: „Was bedeckt die Haut von diesem Tier? Was hilft das dem Tier?“',
        watch: 'Tiere sortieren hat auf dem leichteren Blatt sechs Tiere, auf dem Blatt für alle neun, auf dem schwereren zwölf. Körperbedeckung hat sechs, neun und zwölf. Die Bilder tragen keine Namen: Benennt die Tiere vorher (Kobra, Leguan, Gecko, Chamäleon, Möwe, Specht). Die Schildkröte gehört zu den Reptilien: Kopf und Beine haben Schuppen, der Panzer hat Hornplatten. Der Fisch auf dem schwereren Blatt hat Schuppen, ist aber kein Reptil.',
      },
    },
    '1:habitats-needs#wo-tiere-leben-und': {
      title: 'Wo Tiere leben und was sie fressen',
      objective: 'Die Kinder ordnen Tiere ihrem Lebensraum Land oder Wasser zu und unterscheiden Pflanzenfresser von Fleischfressern.',
      routine: 'Du zeigst echtes Tierfutter: Heu, eine Möhre, Körner und eine geschlossene Dose Katzenfutter, auf der Fleisch steht. Die Kinder raten, welches Tier was frisst, und legen Tierkarten zum Futter. Dann liegen im Kreis ein blaues Tuch für Wasser und ein braunes für Land: Jedes Kind legt seine Tierkarte dorthin, wo das Tier lebt, und sagt, wie es sich bewegt.',
      note: {
        mistake: 'Kinder legen Delfin und Wal zu den Fischen und meinen, sie atmen unter Wasser. Den Hai halten sie für einen Pflanzenfresser, weil er im Wasser lebt. Den Adler kennen sie nicht als Fleischfresser.',
        words: 'Sag: „Pflanzenfresser fressen Gras, Blätter und Körner. Fleischfresser fressen andere Tiere.“ Frag: „Wo findet das Tier sein Futter? Hat es Zähne zum Reißen oder zum Mahlen, oder einen Hakenschnabel?“',
        watch: 'Wo Tiere leben: auf dem leichteren Blatt sechs Tiere, auf dem Blatt für alle acht, auf dem schwereren zehn (mit Krake, Qualle und Hai). Fresser: vier, sechs und acht Tiere. Die Bilder haben keine Namen; benennt sie vorher. Delfin und Wal leben im Wasser, holen aber Luft an der Oberfläche. Der Elefant und die Giraffe sind Pflanzenfresser, Tiger, Löwe, Hai und Adler Fleischfresser. Die Kuh frisst Gras und Heu.',
      },
    },
    '1:terrarium-living-nonliving': {
      title: 'Lebendes und Nichtlebendes im Terrarium',
      objective: 'Die Kinder sortieren die Teile eines Terrariums in lebendig und nicht lebendig und erklären, wie sie zusammenhängen: Die Schnecke frisst die Pflanze, der Regenwurm lockert die Erde, die Assel versteckt sich unter dem Stein.',
      routine: 'Ihr baut ein Glas-Terrarium: Kies, Erde, Moos, ein Stein, ein Stück Rinde, eine kleine Pflanze und ein paar Asseln und Regenwürmer aus dem Schulgarten. Die Kinder legen jedes Teil vorher auf einen von zwei Tellern: lebendig oder nicht lebendig. Ihr beobachtet eine Woche lang mit der Lupe, dann bringt ihr die Tiere an ihren Fundort zurück. Tiere vorsichtig mit dem Löffel tragen, danach Hände waschen.',
      note: {
        mistake: 'Kinder halten alles, was sich bewegt, für lebendig, und alles, was still liegt, für nicht lebendig: die Pflanze dann auch. Den Stein im Terrarium halten manche für lebendig, weil er „dazugehört“.',
        words: 'Sag: „Lebewesen brauchen Nahrung, Wasser und Luft, sie wachsen und vermehren sich.“ Frag: „Wächst der Stein? Braucht die Pflanze Wasser? Wozu braucht die Assel den Stein?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei sechs Karten „lebendig“ oder „nicht lebendig“ ein. Auf dem Blatt für alle sortieren sie vier Karten und wählen, was die Schnecke braucht und was der Regenwurm tut. Auf dem schwereren sortieren sie drei Karten, lesen über die Assel (der Stein ist ihr Versteck) und schreiben, wie zwei Teile zusammenhängen. Es zählt jede richtige Verbindung, zum Beispiel: Die Pflanze braucht Wasser aus der Erde.',
      },
    },
    // ── Familie, Wünsche und Werbung ───────────────────────────────────────────────────────────────────────────────
    '2:family-relationships': {
      title: 'Verwandtschaft in der Familie: Oma, Onkel, Cousine',
      objective: 'Die Kinder lösen Rätsel zur Verwandtschaft („Die Schwester von Leons Mutter ist Leons Tante“) und benennen Oma, Opa, Tante, Onkel, Cousin und Cousine von der Seite der Mutter und des Vaters.',
      routine: 'Ihr stellt eine ausgedachte Familie auf: Kinder hängen sich Namensschilder um (Oma, Opa, Mama, Papa, Tante, Onkel, Leon) und stellen sich in drei Reihen, die Großeltern hinten, die Kinder vorn. Du fragst: „Wer ist die Schwester von Leons Mutter?“ Das Kind tritt vor und sagt: „Ich bin Leons Tante.“ Danach tauschen die Kinder die Schilder und ihr fragt nach der Seite des Vaters.',
      note: {
        mistake: 'Kinder meinen, es gebe nur eine Oma. Sie lesen „der Bruder von Leons Mutter“ als Leons Bruder. Cousin und Cousine verwechseln sie, und manche nennen jede Freundin der Eltern „Tante“.',
        words: 'Sag: „Eine Oma oder ein Opa kann von der Seite der Mutter oder von der Seite des Vaters sein. Darum gibt es oft zwei Omas und zwei Opas.“ Frag: „Von wem ist hier die Rede: von Leon oder von seiner Mutter? Wer ist das dann für Leon?“',
        watch: 'Auf dem leichteren Blatt löst ein Kind sechs Rätsel zu Leon mit dem Wörterkasten Oma, Opa, Tante, Onkel; ein Wort passt zu mehreren Rätseln. Auf dem Blatt für alle geht es um Paul, auf dem schwereren um Lina, ohne Wörterkasten, mit acht Rätseln und Cousin und Cousine (der Sohn und die Tochter von Tante oder Onkel). Familien sind verschieden: Die Rätsel handeln von ausgedachten Kindern, kein Kind muss über die eigene Familie sprechen.',
      },
    },
    '1:family-celebrations-traditions': {
      title: 'Wie Familien Silvester feiern: Bräuche vergleichen',
      objective: 'Die Kinder vergleichen, wie zwei Familien Silvester feiern (was beide tun, was nur eine tut), erklären, was eine Familientradition ist, und sagen, warum die Sprache der Familie wichtig ist.',
      routine: 'Auf dem Boden liegen zwei Reifen, die sich überschneiden: Familie Nowak und Familie Kaya. Du liest die zwei Texte vor, die Kinder legen Bildkarten (Raclette, Berliner, Feuerwerk, Brettspiel, Oma) in den richtigen Reifen; was beide tun, kommt in die Mitte. Zum Schluss sammelt ihr, wie man „Frohes neues Jahr“ in den Sprachen der Klasse sagt, und schreibt es auf ein Plakat.',
      note: {
        mistake: 'Kinder legen das Raclette zu nur einer Familie, weil es im ersten Text steht. Sie meinen, die eigene Art zu feiern sei die richtige. Tradition verwechseln sie mit einem einmaligen Erlebnis.',
        words: 'Sag: „Eine Tradition ist etwas, das eine Familie immer wieder macht: ein Essen, ein Lied, eine Sprache.“ Frag: „Was machen beide Familien? Was macht nur Familie Nowak? Warum spricht Ana mit ihrer Oma die Familiensprache?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder bei fünf Sätzen „Familie Nowak“, „beide“ oder „Familie Kaya“ ein, auf dem Blatt für alle bei drei Sätzen und kreuzen dann zwei beste Antworten zur Familiensprache an, auf dem schwereren beantworten sie Fragen (Familie Lange backt jedes Jahr Plätzchen: eine Familientradition) und vergleichen ihre eigene Familie in den Kreisen. Nicht jede Familie feiert Silvester; jede Art zu feiern ist gut, und niemand muss erzählen.',
      },
    },
    '1:how-families-meet-needs': {
      title: 'Was eine Familie zum Leben braucht',
      objective: 'Die Kinder ordnen zu, wie Familien für Essen, Kleidung und Wohnung sorgen (kaufen oder anbauen, kaufen oder nähen, mieten, kaufen oder bauen), und erklären, warum Familien dasselbe auf verschiedene Weise bekommen.',
      routine: 'Drei Kisten tragen die Schilder Essen, Kleidung und Wohnung. Du hast Bildkarten: ein Gemüsebeet, ein Supermarkt, eine Nähmaschine, ein Kleiderladen, ein Flohmarkt, ein Mietshaus, eine Baustelle. Jedes Kind zieht eine Karte, legt sie in die richtige Kiste und sagt den Satz: „Die Familie sorgt für …, indem sie …“. Dann sucht ihr in jeder Kiste zwei verschiedene Wege für dasselbe.',
      note: {
        mistake: 'Kinder meinen, alle Familien kaufen alles im Laden. Die Wohnung zählen sie nicht zu dem, was man braucht, weil sie „einfach da“ ist. Wünsche wie ein neues Spielzeug legen sie zu dem, was eine Familie braucht.',
        words: 'Sag: „Jede Familie braucht Essen, Kleidung und eine Wohnung. Wie sie dafür sorgt, kann verschieden sein.“ Frag: „Wofür sorgt die Familie hier? Wie macht es eine andere Familie?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei fünf Sätzen Essen, Kleidung oder Wohnung ein, auf dem Blatt für alle bei drei Sätzen und kreuzen dann an, was bei zwei Familien gleich ist. Auf dem schwereren kreuzen sie an, warum Familien verschieden für dasselbe sorgen (andere Orte, andere Arbeit, andere Bräuche), und schreiben. Sprich nie darüber, was eine Familie der Klasse hat oder nicht hat.',
      },
    },
    '1:saving-goal': {
      title: 'Sparen für ein Ziel',
      objective: 'Die Kinder verfolgen, wie ein Kind jede Woche einen festen Betrag in Euro spart, malen das Sparglas Woche für Woche an, rechnen aus, wie viele Wochen es braucht, und sagen, warum man spart.',
      routine: 'Du stellst ein leeres Glas auf und legst ein Bild von einem Buch mit dem Preisschild 3 € daneben. Ein Kind wirft für jede „Woche“ ein 1-€-Stück aus Rechengeld hinein, die Klasse zählt mit, und an der Tafel macht ihr für jede Woche einen Strich. Wenn 3 € im Glas sind, darf das Kind das Buch „kaufen“. Danach spart ihr mit 2 € pro Woche für einen Ball zu 10 €.',
      note: {
        mistake: 'Kinder zählen die Euro statt der Wochen: Bei 2 € pro Woche und 10 € sagen sie 10 Wochen. Manche malen das ganze Glas auf einmal an. Sparen halten sie für etwas, das man nur macht, wenn man nichts kaufen darf.',
        words: 'Sag: „Wer spart, gibt heute nicht alles aus, damit er später etwas Größeres kaufen kann.“ Frag: „Wie viel ist nach einer Woche im Glas? Nach zwei Wochen? Wann ist es voll?“',
        watch: 'Auf dem leichteren Blatt spart Ben 1 € pro Woche für ein Buch zu 3 €, auf dem Blatt für alle für einen Drachen zu 5 €. Auf dem schwereren spart Kim 2 € pro Woche für einen Ball zu 10 € (nach 2 Wochen 4 €, nach 5 Wochen voll) und plant ein eigenes Ziel bis 20 €; bei einem ungeraden Preis bleibt am Ende 1 € übrig. Nicht jedes Kind bekommt Taschengeld: Frag nicht danach.',
      },
    },
    // ── Unser Ort: Pläne und Wege ──────────────────────────────────────────────────────────────────────────────────
    '2:map-key-route': {
      title: 'Eine Karte mit Legende und Weg',
      objective: 'Die Kinder lesen eine Ortskarte mit Legende, sagen, wo ein Weg beginnt, wo er endet und woran er vorbeiführt, und zeichnen eine eigene Karte mit Legende und Weg.',
      routine: 'Ihr macht eine Schatzsuche nach Plan: Du hast einen einfachen Plan des Schulhofs gezeichnet, mit Zeichen für Baum, Bank, Klettergerüst und Tor in einer Legende. Eine rote gestrichelte Linie beginnt an einem Punkt und endet an einem Pfeil beim versteckten Schatz. Die Gruppen folgen dem Weg und sagen an jedem Zeichen, woran sie gerade vorbeigehen.',
      note: {
        mistake: 'Kinder beginnen am Pfeil statt am Punkt. Sie lesen die Legende nicht und raten, was ein Zeichen bedeutet. Einen Ort, an dem der Weg vorbeiführt, halten sie für das Ziel.',
        words: 'Sag: „Die Legende sagt, was die Zeichen bedeuten. Der Weg beginnt am Punkt und endet am Pfeil.“ Frag: „Wo beginnt der Weg? Wo endet er? Woran geht man vorbei?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder ein, wo der Weg beginnt und endet, auf dem Blatt für alle auch, woran er vorbeiführt. Auf dem schwereren beantworten sie zwei Fragen und zeichnen eine Karte ihrer Wohnung mit dem Weg vom Bett zur Wohnungstür und einer Legende. Zeichnet ein Kind seine Wohnung nicht gern, darf es eine ausgedachte Wohnung zeichnen. Prüfe, ob jedes Zeichen der eigenen Karte in der Legende steht.',
      },
    },
    '2:places-change': {
      title: 'Wie sich ein Ort verändert',
      objective: 'Die Kinder vergleichen Bilder eines Ortes vorher und nachher, entscheiden, ob die Natur oder Menschen ihn verändert haben, begründen es und beschreiben einen Ort nahe der Schule, der sich verändert hat.',
      routine: 'Im Sandkasten oder in einer großen Kiste baut ihr eine Landschaft mit einem Hügel und einem Bach. Dann verändert die Natur sie: Ein Kind gießt mit der Gießkanne „Regen“, und der Sand rutscht ab. Danach verändern Menschen sie: Ein Kind baut Häuser aus Klötzen und eine Straße. Fotografiert die Landschaft vorher und nachher und sprecht darüber, wer was verändert hat.',
      note: {
        mistake: 'Kinder meinen, ein Garten sei Natur, weil dort Pflanzen wachsen, obwohl Menschen ihn angelegt haben. Sie beschreiben nur, was sie sehen, und nicht, warum es sich verändert hat. Manche glauben, Orte verändern sich nur durch Menschen.',
        words: 'Sag: „Manche Orte verändert die Natur: Wasser, Wind, Wärme. Manche verändern Menschen: Sie bauen, pflanzen, fällen.“ Frag: „Was ist anders? Wer hat das gemacht? Woran siehst du das?“',
        watch: 'Auf dem leichteren Blatt sind es zwei Orte (ein Fischerdorf wird eine Stadt, auf einer leeren Fläche ist ein Garten), auf dem Blatt für alle schreiben die Kinder dazu „Er hat sich verändert, weil …“. Auf dem schwereren sind es drei Orte (der Strand, an dem die Wellen Sand weggespült haben, war die Natur) und ein Ort nahe der Schule, gemalt und beschrieben. Es zählt eine echte Veränderung, die das Kind gesehen oder erfragt hat, zum Beispiel eine Baustelle oder ein gefällter Baum.',
      },
    },
    '2:natural-cultural-landscape': {
      title: 'Natur und Gebautes rund um die Schule',
      objective: 'Die Kinder unterscheiden, was die Natur gemacht hat (Berg, Fluss, See, Meer) und was Menschen gemacht haben (Haus, Brücke, Feld, Windmühle, Straße), und finden beides rund um die Schule.',
      routine: 'Ihr macht einen Rundgang um die Schule. Jedes Paar hat grüne und orange Klebepunkte und ein Klemmbrett mit zwei Spalten. Für alles, was die Natur gemacht hat, gibt es einen grünen Punkt, für alles, was Menschen gemacht haben, einen orangen. Fotografiert drei Beispiele. In der Klasse sortiert ihr die Fotos und streitet über schwierige Fälle: ein Feld, ein Teich, eine Hecke. An jeder Straße bleiben alle stehen.',
      note: {
        mistake: 'Kinder halten alles Grüne für Natur: das Feld, den Rasen, die Hecke. Den Fluss halten manche für gebaut, weil er eine Mauer hat. Sie meinen, die Natur habe die Windmühle gemacht, weil der Wind sie dreht.',
        words: 'Sag: „Die Natur hat Berge, Flüsse, Seen und das Meer gemacht. Menschen haben Häuser, Straßen, Brücken und Felder angelegt.“ Frag: „Hat das jemand gebaut, gesät oder gegraben? Oder war es schon da?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei fünf Bildern an (Haus, Fluss, Berg, Feld, Brücke; das Feld haben Menschen angelegt) und malen etwas Gebautes. Auf dem Blatt für alle kommen Sätze zum Ankreuzen dazu. Auf dem schwereren sind es Berg, Meer, Windmühle und See, drei Sätze (ein Bergsee ist Natur) und zwei Dinge rund um die Schule. Den Wald sortiert das Blatt nicht: Ein Forst ist von Menschen gepflanzt. Ein Baggersee ist von Menschen gemacht.',
      },
    },
    '2:road-signs': {
      title: 'Verkehrszeichen: Gefahr, Verbot und Gebot',
      objective: 'Die Kinder ordnen Verkehrszeichen nach Form und Farbe den Gefahrzeichen, Verbotszeichen und Gebotszeichen zu, finden zu einer Situation das passende Zeichen und sagen, was Fußgänger und Radfahrer dort tun.',
      routine: 'Ihr macht einen Unterrichtsgang rund um die Schule und sucht echte Verkehrszeichen. Vor jedem bleibt ihr stehen: Welche Form, welche Farbe? Was sagt es dir, wenn du zu Fuß gehst? Fotografiert sie. In der Klasse legt ihr die Fotos in drei Reifen: rotes Dreieck, runder roter Rand, runder blauer Kreis. Gibt es ein Zeichen, das in keinen Reifen passt? Ein Erwachsener für je fünf Kinder.',
      note: {
        mistake: 'Kinder halten jedes rote Zeichen für ein Verbot, auch das Gefahrzeichen „Kinder“. Das blaue Radweg-Zeichen lesen sie als Erlaubnis für alle. Das Zeichen für den Zebrastreifen ordnen sie den Geboten zu, weil es blau ist.',
        words: 'Sag: „Das rote Dreieck sagt: Achtung, Gefahr! Der runde rote Rand sagt: Das ist verboten. Der blaue Kreis sagt: Das musst du tun, hier ist der Weg für dich.“ Frag: „Was tust du hier, wenn du zu Fuß gehst? Und mit dem Fahrrad?“',
        watch: 'Beim Sortieren sind es sechs Zeichen, zwei in jeder Gruppe: Gefahr (Radfahrer, Kinder), Verbot (Verbot für Fahrzeuge aller Art, Verbot für Radfahrer), Gebot (Radweg, Gehweg). Beim Quiz liest das Kind sechs Sätze und kreist eines von drei Zeichen ein. Das Stoppschild ist achteckig, „Einfahrt verboten“ rund mit weißem Balken, der Zebrastreifen ein blaues Viereck. Kinder bis acht Jahre müssen mit dem Fahrrad auf dem Gehweg fahren, bis zehn Jahre dürfen sie es.',
      },
    },
    // ── Luft, Wind und Wetter ──────────────────────────────────────────────────────────────────────────────────────
    '2:clean-air': {
      title: 'Saubere Luft: Was macht die Luft schmutzig?',
      objective: 'Die Kinder unterscheiden, was die Luft schmutzig macht (Auto mit Benzin, Flugzeug, laufender Motor, Holzfeuer) und was sie sauber hält (zu Fuß, Fahrrad, Windrad, Solaranlage), und nennen, was sie selbst für saubere Luft tun können.',
      routine: 'Ihr werdet Luftdetektive: Jede Gruppe streicht eine Karteikarte dünn mit Vaseline ein. Die Karten hängen eine Woche an verschiedenen Orten: im Klassenzimmer, auf dem Schulhof, am Zaun zur Straße (dort hängt sie ein Erwachsener auf). Danach betrachtet ihr sie mit der Lupe auf weißem Papier: Wo klebt der meiste Staub und Ruß? Woher könnte er kommen?',
      note: {
        mistake: 'Kinder meinen, schmutzige Luft sehe man immer. Das Windrad halten manche für schmutzig, weil es eine Maschine ist. Ein wartendes Auto mit laufendem Motor halten sie für harmlos, weil es nicht fährt.',
        words: 'Sag: „Wenn etwas verbrannt wird, Benzin oder Holz, kommen Abgase und Rauch in die Luft.“ Frag: „Wird hier etwas verbrannt? Wie kommt die Klasse zum Spielplatz, ohne die Luft schmutzig zu machen?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei sechs Bildern an und malen ihren Schulweg. Auf dem Blatt für alle sind es sieben Bilder und drei Sätze zu richtig oder falsch. Auf dem schwereren sind es sechs Situationen (auch das Holz im Kamin macht die Luft schmutzig), drei Sätze und ein eigener Satz, was das Kind für saubere Luft tun kann. Kinder, die mit dem Auto gebracht werden, beschämst du nicht: Es zählt, was ein Kind selbst tun kann.',
      },
    },
    '2:sun-heat-cold': {
      title: 'Sonne, Hitze und Kälte: Was schützt uns?',
      objective: 'Die Kinder ordnen jedem Wetter alles zu, was sie dabei schützt (Sonnencreme, Sonnenhut, Schatten und Trinkflasche bei Sonne und Hitze, Winterjacke und Fäustlinge bei Kälte), und wissen, dass Sonnencreme auch bei Wolken nötig ist.',
      routine: 'Ihr macht einen Versuch mit UV-Perlen: Jedes Kind fädelt drei weiße UV-Perlen auf einen Faden. Ihr geht an einem bewölkten Tag hinaus: Die Perlen färben sich trotzdem. Eine Perle cremt ihr dick mit Sonnencreme ein, eine legt ihr in den Schatten: Was ändert sich? Daraus sprecht ihr die Regel: Die Sonne wirkt auch durch Wolken. Nicht in die Sonne schauen.',
      note: {
        mistake: 'Kinder meinen, an einem kühlen oder bewölkten Tag brauche man keine Sonnencreme. Sie ziehen nur eine Linie je Wetter, obwohl manches bei mehreren Wettern schützt. An die Trinkflasche denken sie nur im Sommer.',
        words: 'Sag: „Manches schützt uns bei mehr als einem Wetter. Zieh alle Linien, die du findest.“ Frag: „Was schützt dich am heißen Spielplatz? Was am Schneetag? Was brauchst du an einem bewölkten Frühlingstag?“',
        watch: 'Auf dem leichteren Blatt sind es zwei Wetter (Schneetag, sonniger Strand) und vier Dinge, auf dem Blatt für alle drei Wetter. Auf dem schwereren sind es vier Wetter, sieben Dinge mit Baum und Trinkflasche und der Satz „Auch bei Wolken brauchen wir Sonnencreme, weil …“. Jede richtige Linie zählt, auch die Trinkflasche bei jedem Wetter. Die Mittagssonne meiden, im Schatten spielen: Das gilt auch beim Schulfest.',
      },
    },
    // ── Feuer, Notruf 112 und Berufe ───────────────────────────────────────────────────────────────────────────────
    '2:tools-and-skills': {
      title: 'Werkzeuge und Können im Beruf',
      objective: 'Die Kinder unterscheiden, was Menschen im Beruf benutzen (Werkzeug oder Maschine) und was sie wissen und können müssen, und erklären, warum beides zusammengehört.',
      routine: 'Du stellst zwei Kisten auf: eine Werkzeugkiste und eine Wissenskiste (ein Buch mit Lernkärtchen). Du zeigst echte Dinge: einen Zollstock, einen Hammer, einen Schneebesen, eine Gießkanne, ein Rezept, einen Bauplan, einen Saatkalender. Die Kinder legen jedes Ding in die Kiste, die passt, und sagen, wer damit arbeitet. Dann fragst du: „Was nützt der Zollstock, wenn man nicht messen kann?“ Werkzeuge werden nur gezeigt.',
      note: {
        mistake: 'Kinder malen eine ganze Zeile blau an, weil ein Werkzeug darin vorkommt: „wie man Holz genau misst“ ist aber Können. Sie meinen, mit einer guten Maschine brauche man nichts zu lernen.',
        words: 'Sag: „Ein Werkzeug hält man in der Hand oder schaltet es ein. Können hat man im Kopf und in den Händen: Man lernt es in der Ausbildung und durch Üben.“ Frag: „Kann man das anfassen, oder muss man es wissen?“',
        watch: 'Auf dem leichteren Blatt sind es vier Sätze zum Handwerker (Bohrmaschine und Leiter blau, Holz messen und Bauplan lesen orange). Das Blatt für alle hat mehr Sätze. Auf dem schwereren kommen Bäcker und Bäuerin dazu: Backofen, Hammer und Schaufel sind blau, alles andere orange; dazu schreiben die Kinder einen Satz über den Bäcker. Wo ein Kind noch nicht sicher liest, lies vor.',
      },
    },
    '1:jobs-earning-money': {
      title: 'Arbeiten und Geld verdienen',
      objective: 'Die Kinder ordnen Sätze den Berufen zu, die Geld damit verdienen (Bäuerin, Bäcker, Busfahrerin, Zahnarzt), und unterscheiden, wofür eine Familie Geld ausgeben kann und was man nicht kaufen kann.',
      routine: 'Ihr spielt Berufe-Pantomime: Ein Kind zeigt ohne Worte einen Beruf, die anderen raten und sagen den Satz: „Ich verdiene Geld mit …“. Dann lasst ihr Rechengeld wandern: Die Bäckerin verkauft dem Busfahrer ein Brötchen, der Busfahrer fährt die Bäckerin zur Arbeit und bekommt das Geld für die Fahrkarte zurück. Die Kinder sehen: Wer arbeitet, bekommt Geld und gibt es für andere Dinge aus.',
      note: {
        mistake: 'Kinder meinen, Geld komme aus dem Automaten. Sie kreisen die Sonne oder den Regenbogen ein, weil sie schön sind. Sie glauben, man bekomme das Geld für das Werkzeug, nicht für Arbeit, Zeit und Können.',
        words: 'Sag: „Wer in einem Beruf arbeitet, bekommt dafür Geld. Davon kauft die Familie, was sie braucht.“ Frag: „Wofür bekommt die Zahnärztin Geld? Kann man die Sonne kaufen?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder zwei Sätze und kreisen ein, wofür eine Familie Geld ausgeben kann (Essen, Miete, Kleidung, nicht die Sonne). Auf dem Blatt für alle sind es vier Sätze. Auf dem schwereren sind es vier Sätze, dazu Schuhe und ein Regenbogen, und die Kinder schreiben einen Beruf, den sie gern hätten, und wofür sie dort Geld bekommen. Frag nie, was die Eltern verdienen oder ob sie arbeiten.',
      },
    },
    '2:stop-think-choose': {
      title: 'Stopp, nachdenken, entscheiden: Helm und Schwimmweste',
      objective: 'Die Kinder entscheiden mit den drei Schritten Stopp, nachdenken, entscheiden, was beim Radfahren und am Wasser sicher ist, sagen, was sonst passieren könnte, und wissen, wie ein Helm richtig sitzt.',
      routine: 'Du bringst einen Fahrradhelm und eine Schwimmweste mit. Ihr macht den Helm-Check an einem Kind: Der Helm sitzt waagerecht, zwei Finger breit über den Augenbrauen, die Riemen bilden unter den Ohren ein V, der Kinnriemen ist geschlossen, ein Finger passt darunter. Dann probiert ein Kind die Schwimmweste an. Zum Schluss spielt ihr Ampel: rot heißt Stopp, gelb nachdenken, grün entscheiden.',
      note: {
        mistake: 'Kinder meinen, der Helm am Lenker reiche, oder sie tragen ihn mit offenem Kinnriemen weit hinten auf dem Kopf. Am Wasser fühlen sie sich sicher, weil sie schwimmen können. Auf dem Gehweg vergessen sie Ausfahrten.',
        words: 'Sag: „Stopp: Ich halte an. Nachdenken: Was könnte passieren? Entscheiden: Ich wähle, was sicher ist.“ Frag: „Was könnte passieren, wenn der Helm am Fahrrad hängt?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder in zwei Paaren ein, was sicher ist. Auf dem Blatt für alle schreiben sie dazu, was passieren könnte. Auf dem schwereren sind es vier Paare (Gehweg, ein Erwachsener passt auf, Helm auf dem Kopf, mit Schwimmweste) und die Helmregel mit den Wörtern tief, fest, geschlossen. Es zählt jede echte Gefahr, zum Beispiel „Ich kann untergehen.“ Kinder schwimmen nur, wenn ein Erwachsener zuschaut.',
      },
    },
    // ── Licht, Schatten und Magnete ────────────────────────────────────────────────────────────────────────────────
    '2:moon-phases': {
      title: 'Mondphasen benennen',
      objective: 'Die Kinder benennen Neumond, erstes Viertel (zunehmender Halbmond), Vollmond und letztes Viertel (abnehmender Halbmond) und ordnen sie in der Reihenfolge eines Monats.',
      routine: 'Eine Woche vorher beginnt ein Mondtagebuch: Wer kann, malt abends den Mond. In der Stunde legt ihr Mondkarten (weiße Scheiben auf schwarzem Karton, verschieden weit beleuchtet) an einer Wäscheleine in die Reihenfolge eines Monats und vergleicht sie mit einem Mondkalender. Ihr sprecht die Merkregel: Sieht der Mond aus wie der Bogen eines kleinen a, nimmt er ab; mit einem Strich davor wird er ein z und nimmt zu.',
      note: {
        mistake: 'Kinder meinen, beim „ersten Viertel“ sei ein Viertel des Mondes hell; man sieht aber einen halben Mond. Sie glauben, die Erde werfe ihren Schatten auf den Mond und mache so die Phasen. Beim Neumond sagen sie, der Mond sei weg.',
        words: 'Sag: „Der Mond leuchtet nicht selbst. Die Sonne beleuchtet ihn, und wir sehen mal mehr, mal weniger von seiner hellen Seite.“ Frag: „Auf welcher Seite ist der Mond hell? Nimmt er zu oder ab?“',
        watch: 'Die Kinder schreiben zu jedem Mond das Wort aus dem Wörterkasten, jedes Wort zweimal. Weiß ist der beleuchtete Teil. Vollmond: ganz weiß; Neumond: ganz grau; rechts hell: erstes Viertel; links hell: letztes Viertel (so sehen wir es in Deutschland). Von Neumond zu Neumond dauert es etwa einen Monat; prüft das am Mondtagebuch.',
      },
    },
    // ── Wasser und andere Stoffe ───────────────────────────────────────────────────────────────────────────────────
    '2:filter-water': {
      title: 'Wir filtern schmutziges Wasser',
      objective: 'Die Kinder bauen einen Filter aus Kies, Sand und Kaffeefilter, vermuten und beobachten, wie klar das Wasser wird, und wissen, dass gefiltertes Wasser kein Trinkwasser ist.',
      routine: 'Ein Erwachsener schneidet Plastikflaschen durch, das Oberteil steht umgedreht in einem Glas. Jede Gruppe legt einen Kaffeefilter hinein, darauf Sand, oben Kies. Ihr rührt schmutziges Wasser aus Erde, Blättern und Wasser an. Jedes Kind vermutet zuerst, dann gießt ihr langsam und vergleicht das Wasser vorher und nachher in zwei Gläsern. Sicherheitsregel: Das Wasser wird nie getrunken.',
      note: {
        mistake: 'Kinder meinen, Wasser, das klar aussieht, sei sauber und trinkbar. Sie schütten den Kies nach unten und den Sand nach oben. Manche gießen alles auf einmal und spülen den Sand durch.',
        words: 'Sag: „Der Kies hält große Teile zurück, der Sand kleinere, der Kaffeefilter noch kleinere. Keime sind so klein, dass sie durchgehen.“ Frag: „Was hast du vermutet? Was ist passiert? Würdest du es trinken?“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder die Nummern zu Kies, Sand und Kaffeefilter, kreisen ihre Vermutung ein und malen das Wasser vorher und nachher. Auf dem Blatt für alle nummerieren sie fünf Bauschritte und kreuzen an, ob sie das Wasser trinken dürfen (nein: Keime). Auf dem schwereren kreuzen sie drei Sätze an (der Filter holt nicht alles Gefährliche heraus) und schreiben, warum das Wasser klarer wird. Die Nummern im Bild wechseln; prüfe mit dem Lösungsteil.',
      },
    },
    '2:evaporation-diary': {
      title: 'Wohin verschwindet das Wasser? Ein Messtagebuch',
      objective: 'Die Kinder beobachten über mehrere Tage, wie Wasser aus einer Schale verdunstet, markieren jeden Tag den Wasserstand, entdecken, dass beim Salzwasser das Salz übrig bleibt, und erklären: Das Wasser wird zu Wasserdampf in der Luft.',
      routine: 'Ihr wischt mit einem nassen Schwamm über die Tafel und schaut zu, wie der Fleck verschwindet. Dann stellt ihr zwei flache Schalen auf die Fensterbank, eine mit Leitungswasser, eine mit Salzwasser; eine dritte steht im Schatten. Ein Kind markiert den Wasserstand mit einem Folienstift. Jeden Tag schaut ein anderes Kind nach und zeichnet einen neuen Strich. Das Wasser probiert niemand.',
      note: {
        mistake: 'Kinder meinen, das Wasser sei durch die Schale gesickert oder jemand habe es ausgetrunken. Sie glauben, das Salz verdunste mit. Dass Wasser in der Sonne schneller verdunstet als im Schatten, überrascht viele.',
        words: 'Sag: „Das Wasser ist nicht weg. Es ist als Wasserdampf in der Luft, und den sieht man nicht.“ Frag: „Wo steht das Wasser heute? Was ist in der Salzschale übrig geblieben?“',
        watch: 'Auf dem leichteren Blatt ordnen die Kinder vier Bilder einer Schale von voll bis leer und malen die Schale von heute. Auf dem Blatt für alle zeichnen sie fünf Tage lang den Wasserstand beider Schalen ein und kreuzen an, was übrig bleibt (Salz). Auf dem schwereren kreuzen sie an, wohin das Wasser geht, prüfen drei Sätze (in der Sonne schneller: stimmt; das Salz verdunstet: stimmt nicht) und schreiben, was passiert ist. Die Salzkruste lasst ihr liegen und schaut sie mit der Lupe an.',
      },
    },
    // ── Achtsam mit der Umwelt ─────────────────────────────────────────────────────────────────────────────────────
    '2:reduce-reuse-recycle-replant': {
      title: 'Vermeiden, wiederverwenden, recyceln',
      objective: 'Die Kinder unterscheiden vermeiden (weniger verbrauchen), wiederverwenden (noch einmal benutzen) und recyceln (richtig in die Tonne, damit Neues entsteht), erkennen Papier, Plastik und Metall und wählen im Alltag die bessere Lösung.',
      routine: 'Drei Reifen liegen im Kreis: vermeiden, wiederverwenden, recyceln. Du spielst mit echten, sauberen Dingen kleine Handlungen vor: Du packst dein Brot in eine Brotdose statt in Folie, stellst Stifte in ein altes Marmeladenglas, wirfst eine leere Dose in den gelben Sack. Die Kinder legen das Ding in den passenden Reifen. Zum Schluss pflanzt jedes Kind eine Eichel in einen alten Joghurtbecher.',
      note: {
        mistake: 'Kinder halten alles, was in eine Tonne kommt, für recyceln, auch den Restmüll. Wiederverwenden und recyceln verwechseln sie. Vermeiden übersehen sie, weil dabei kein Müll zu sehen ist.',
        words: 'Sag: „Am besten ist Müll, der gar nicht entsteht. Danach kommt: noch einmal benutzen. Und was übrig ist, kommt in die richtige Tonne.“ Frag: „Benutzt du es noch einmal, oder wird daraus etwas Neues gemacht?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei sechs Handlungen ein (die Konservendose in die gelbe Tonne: recyceln). Auf dem Blatt für alle bestimmen sie bei sechs Dingen Papier, Plastik oder Metall und wählen die bessere Lösung (Stoffbeutel, beide Seiten bemalen). Auf dem schwereren unterscheiden sie sparen und nachwachsen lassen (Grassamen säen, kurz duschen) und schreiben einen Familienplan. Wo eure Gemeinde andere Tonnen hat, nimm ihre Farben.',
      },
    },
    // ── Wiese und Hecke ────────────────────────────────────────────────────────────────────────────────────────────
    '2:small-animals-in-the-grass': {
      title: 'Kleintiere im Gras: mit Becherlupe und Kescher',
      objective: 'Die Kinder fangen Kleintiere vorsichtig mit dem Kescher, zählen ihre Beine und unterscheiden Insekten (sechs Beine) von Spinnen (acht Beine) und Tieren ohne Beine (Regenwurm, Schnecke).',
      routine: 'Vorher baut jedes Paar aus Knete und Pfeifenputzern zwei Tiere: ein Insekt mit drei Körperteilen und sechs Beinen und eine Spinne mit zwei Körperteilen und acht Beinen. Dann streift ihr draußen mit dem Kescher langsam durchs hohe Gras, setzt die Tiere in Becherlupen und vergleicht sie mit euren Modellen. Bienen und Wespen fangt ihr nicht. Nach dem Zählen kommen alle Tiere dorthin zurück, wo ihr sie gefunden habt.',
      note: {
        mistake: 'Kinder halten jedes kleine Tier für ein Insekt, auch die Spinne. Beim Zählen zählen sie die Fühler mit. Die Nacktschnecke halten manche für einen Wurm.',
        words: 'Sag: „Ein Insekt hat sechs Beine und drei Körperteile. Eine Spinne hat acht Beine. Sie ist kein Insekt.“ Frag: „Wie viele Beine zählst du auf jeder Seite? Wie viele sind es zusammen?“',
        watch: 'Auf dem leichteren Blatt haken die Kinder ab, was sie finden, schreiben die Beine von Marienkäfer, Regenwurm und Spinne und malen ein Tier. Auf dem Blatt für alle kreuzen sie bei vier Tieren an, ob es ein Insekt ist. Auf dem schwereren zählen sie Spinne, Nacktschnecke und Biene, prüfen drei Sätze und schreiben, woran sie die Ameise als Insekt erkennen: sechs Beine. Die Becherlupen stehen im Schatten. Frag vorher nach Allergien gegen Insektenstiche. Nach dem Beobachten lassen die Kinder jedes Tier dort frei, wo sie es gefunden haben.',
      },
    },
    '2:schoolyard-survey': {
      title: 'Tiere und Pflanzen zählen: Rasen und Garten',
      objective: 'Die Kinder untersuchen ein abgestecktes Feld auf dem Rasen und eines im Garten oder unter einem Baum, zählen die Arten von Tieren und Pflanzen und vergleichen, welcher Lebensraum mehr Arten hat.',
      routine: 'Jede Gruppe steckt mit vier Stöcken und einer Schnur zwei Felder ab, jedes einen Meter lang und einen Meter breit: eines auf dem kurz gemähten Rasen, eines im Beet, in der Hecke oder unter einem Baum. Die Kinder knien sich hin, schauen mit der Lupe, machen für jedes Tier einen Strich und legen von jeder Pflanzenart ein Blatt auf ein weißes Tuch. Die Tiere bleiben, wo sie sind.',
      note: {
        mistake: 'Kinder zählen jedes Tier statt jede Art: Fünf Ameisen sind eine Art. Sie halten alle Gräser für eine Pflanze. Manche suchen im einen Feld lange und im anderen kurz und vergleichen dann ungerecht.',
        words: 'Sag: „Eine Art sind alle Tiere oder Pflanzen, die gleich sind. Fünf Ameisen sind eine Art.“ Frag: „Wie viele verschiedene Arten habt ihr gefunden? Wo gab es mehr? Warum könnte das so sein?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder jede Art, die sie finden, und kreisen ein, in welchem Feld es mehr gab. Auf dem Blatt für alle machen sie Striche bei den Tieren (Ameise, Spinne, Marienkäfer, Schnecke) und kreuzen Pflanzen an (Klee, Gras), dann zählen sie die Arten. Auf dem schwereren malen sie zusätzlich ein Säulendiagramm bis 10 aus und schreiben, warum es in einem Feld mehr Arten gab. „Gleich viele“ ist auch eine richtige Antwort. Gebt beiden Feldern gleich viel Zeit.',
      },
    },
    '2:food-chains#pflanze-schnecke-amsel-eine': {
      title: 'Pflanze, Schnecke, Amsel: eine Nahrungskette',
      objective: 'Die Kinder unterscheiden Erzeuger (Pflanzen, die mit Sonnenlicht ihre Nahrung selbst machen) von Verbrauchern (Tiere), legen Nahrungsketten in die richtige Reihenfolge und malen eine eigene.',
      routine: 'Jedes Kind bekommt drei Papierstreifen und macht daraus eine Papierkette: Das erste Glied ist grün, darauf malt es eine Pflanze und eine kleine Sonne, auf die nächsten Glieder ein Tier, das die Pflanze frisst, und ein Tier, das dieses Tier frisst. Auf jedes Glied klebt es einen Pfeil zum Fresser. Die Ketten hängt ihr an die Decke und prüft gemeinsam: Beginnt jede mit einer Pflanze?',
      note: {
        mistake: 'Kinder lassen die Pfeile in die falsche Richtung zeigen, vom Fresser zum Futter. Sie beginnen die Kette mit dem größten Tier. Pflanzen halten manche für Verbraucher, weil sie Wasser „trinken“.',
        words: 'Sag: „Jede Nahrungskette beginnt mit einer Pflanze. Der Pfeil zeigt immer zu dem, der frisst.“ Frag: „Wer macht hier seine Nahrung selbst? Wer frisst wen?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei sechs Karten Erzeuger oder Verbraucher ein (nur eine Pflanze ist dabei). Auf dem Blatt für alle sortieren sie vier Karten und ordnen eine Kette mit drei Gliedern. Auf dem schwereren ordnen sie Gras, Heuschrecke, Frosch, kreuzen an, wer bei Klee, Kaninchen, Fuchs Verbraucher ist (Kaninchen und Fuchs), und malen eine Kette mit einem Erzeuger und zwei Verbrauchern. Jede richtige eigene Kette zählt.',
      },
    },
    // ── Werkzeuge, Türme und Fahrzeuge ─────────────────────────────────────────────────────────────────────────────
    '2:pushes-change-shape-motion': {
      title: 'Drücken und Stoßen: Form und Bewegung ändern',
      objective: 'Die Kinder erklären, dass Gegenstände gegeneinander drücken, wenn sie zusammenstoßen, dass ein Druck die Form oder die Bewegung ändern kann und dass ein kräftigerer Stoß ein Spielzeugauto weiter rollen lässt.',
      routine: 'Ihr macht einen Stoß-Versuch: Auf dem Flur klebt eine Startlinie aus Kreppband. Ein Kind stößt ein Spielzeugauto erst leicht, dann kräftig an, immer dasselbe Auto auf demselben Boden. Wo es stehen bleibt, kommt ein Klebepunkt hin, und ihr messt mit dem Zollstock. Danach drückt jedes Kind eine Kugel aus Knete flach und rollt einen Ball gegen die Wand: Was hat sich verändert, die Form oder die Bewegung?',
      note: {
        mistake: 'Kinder meinen, beim Zusammenstoß drücke nur der Gegenstand, der sich bewegt. Sie stoßen beim Versuch jedes Mal anders und mit verschiedenen Autos. Eine Formänderung bemerken sie beim Tornetz nicht, weil es danach wieder gerade hängt.',
        words: 'Sag: „Wenn zwei Dinge zusammenstoßen, drücken beide gegeneinander. Ein Druck kann die Form ändern oder die Bewegung.“ Frag: „Was hat gegen was gedrückt? Bei welchem Stoß ist das Auto weiter gerollt?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreuzen die Kinder bei drei Fragen die beste Antwort an (Kegel fallen um, die Knete ändert ihre Form, beim kräftigen Stoß rollt es weiter). Auf dem Blatt für alle kommen die Autoscooter und vier Schritte des Versuchs zum Nummerieren dazu. Auf dem schwereren geht es um das Tornetz, das sich nach hinten ausbeult, um die Schritte und einen Satz, was ein kräftigerer Stoß bewirkt. Gestoßen wird nur das Auto, nie ein Kind.',
      },
    },
    '2:famous-buildings': {
      title: 'Bauwerke mit Geschichte: Burg, Stadtmauer und Mühle',
      objective: 'Die Kinder ordnen alten Bauwerken zu, wofür sie gebaut wurden (Burg, Stadtmauer, Brücke, Rathaus, Mühle), prüfen Aussagen über früher und nennen ein altes Bauwerk ihres Ortes.',
      routine: 'Du zeigst Fotos von alten Bauwerken eures Ortes oder eurer Gegend: ein Stadttor, eine Kirche, eine Mühle, ein altes Rathaus. Die Kinder raten, wofür es gebaut wurde, und was heute darin ist. Wenn möglich, geht ihr zu einem davon und sucht Spuren: eine Jahreszahl über der Tür, dicke Mauern, ein Wappen. Danach baut jede Gruppe aus Bauklötzen eine Stadtmauer mit Tor um ein kleines Dorf.',
      note: {
        mistake: 'Kinder meinen, Burgen und Stadtmauern seien vor ein paar Jahren gebaut worden oder nur für Ritterspiele da. Die Stadtmauer verwechseln sie mit der Burg. Sie glauben, ein altes Bauwerk werde heute nicht mehr genutzt.',
        words: 'Sag: „Jedes alte Bauwerk wurde für etwas gebaut: zum Schutz, zum Wohnen, zum Mahlen, zum Entscheiden.“ Frag: „Wofür brauchten die Menschen das früher? Wofür wird es heute genutzt?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder vier Bauwerke mit ihrem Zweck und malen ein altes Bauwerk. Auf dem Blatt für alle kommt die Mühle dazu (Getreide wird zu Mehl gemahlen) und die Frage, was eine Burg früher hatte. Auf dem schwereren prüfen sie vier Sätze (die Burgen sind nicht vor zehn Jahren gebaut, vom Kirchturm hielt der Türmer Ausschau nach Feuer), verbinden drei Bauwerke und schreiben ein altes Bauwerk aus ihrem Ort. Lies die Zwecke vor, wo ein Kind noch langsam liest.',
      },
    },
    // ── Kinderrechte, Mitbestimmung und Medien ─────────────────────────────────────────────────────────────────────
    '3:deciding-together': {
      title: 'Gemeinsam entscheiden',
      objective: 'Die Kinder beraten eine echte Frage der Klasse, schreiben Möglichkeiten mit Gründen dafür und dagegen auf, hören alle Seiten an und kommen zu einer Lösung, mit der alle leben können.',
      routine: 'Ihr nehmt eine echte Frage, zum Beispiel: Was machen wir in der Regenpause? Drei Möglichkeiten hängen in drei Ecken. Die Kinder stellen sich in die Ecke ihrer Wahl und sammeln dort Gründe dafür, dann gehen sie in eine andere Ecke und suchen einen Grund dagegen. Am Ende macht ihr die Daumenprobe: Daumen hoch heißt „dafür“, Daumen zur Seite „ich kann damit leben“, Daumen runter „ich bin dagegen“.',
      note: {
        mistake: 'Kinder sammeln nur Gründe für ihre eigene Möglichkeit und hören den anderen nicht zu. Sie verwechseln „ich kann damit leben“ mit „ich habe gewonnen“. Gründe ersetzen sie durch Meinungen: „Weil es besser ist.“',
        words: 'Sag: „Ein Grund sagt, warum. Wir hören jede Seite an, bevor wir entscheiden.“ Frag: „Was spricht dafür? Was dagegen? Womit kannst du leben, auch wenn es nicht deine erste Wahl ist?“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder die Frage, drei Möglichkeiten mit je einem Grund dafür, den Beschluss und „Ich kann damit leben, weil …“. Auf dem Blatt für alle kommt zu jeder Möglichkeit ein Grund dagegen und eine Frage an eine andere Gruppe dazu. Auf dem schwereren schreiben sie zusätzlich, ob sich ihre Meinung geändert hat und warum. Es gibt keine falsche Antwort; der Beschluss ist der echte Beschluss der Klasse.',
      },
    },
    '2:majority-decides-vote': {
      title: 'Die Mehrheit entscheidet: eine Abstimmung lesen',
      objective: 'Die Kinder zählen die Stimmen einer Abstimmung, bestimmen, was gewonnen hat, rechnen aus, wie viele für etwas anderes gestimmt haben, und erklären, warum auch die Minderheit sagen darf, was sie denkt.',
      routine: 'Ihr stimmt über eine echte Frage ab: Was spielen wir am Freitag? Jedes Kind hebt einmal die Hand, ein Kind macht an der Tafel für jede Stimme einen Strich, immer fünf als Bündel. Ihr zählt die Bündel, findet die Wahl mit den meisten Stimmen und zählt dann alle anderen Stimmen zusammen. Frag zum Schluss die Kinder, die anders gestimmt haben, was sie sich wünschen, und überlegt, was die Klasse für sie tun kann.',
      note: {
        mistake: 'Kinder zählen bei den Fünferbündeln jeden Strich einzeln und verzählen sich. Sie meinen, wer verloren hat, müsse jetzt still sein. Dass die Gewinner weniger Stimmen haben können als alle anderen zusammen, überrascht sie.',
        words: 'Sag: „Gewonnen hat die Wahl mit den meisten Stimmen. Das können auch weniger sein als alle anderen zusammen. Jeder darf trotzdem sagen, was er denkt.“ Frag: „Wie viele haben nicht für Verstecken gestimmt? Was können wir für sie tun?“',
        watch: 'Auf dem leichteren Blatt zählen die Kinder die Striche für drei Bücher (10, 6 und 12) und kreuzen das Weltraumbuch als Gewinner an. Auf dem Blatt für alle lesen sie eine Abstimmung über das Freitagsspiel und schreiben, was die Klasse für die anderen tun kann. Auf dem schwereren gewinnt Verstecken mit 7 Stimmen, aber 9 Kinder haben nicht dafür gestimmt; dazu drei Sätze und ein Satz, warum alle sagen dürfen, was sie denken. Bei Gleichstand stimmt ihr noch einmal ab.',
      },
    },
    '3:civic-virtues': {
      title: 'Werte im Schulalltag',
      objective: 'Die Kinder lesen Situationen aus dem Schulalltag, benennen den Wert, der gefragt ist (Ehrlichkeit, Respekt, Verantwortung, Fairness, Mut), und schreiben, was richtig wäre.',
      routine: 'Ihr baut Standbilder: Jede Gruppe bekommt eine Lagekarte, etwa „Beim Wettlauf bist du zu früh losgelaufen“ oder „Ein Kind wird ausgelacht, und alle schauen zu“. Die Gruppe stellt die Situation als stilles Bild dar, die anderen raten, was passiert und welcher Wert gefragt ist. Dann löst die Gruppe das Standbild auf und spielt in einem Satz, was richtig wäre. Die fünf Wertekarten hängen an der Tafel.',
      note: {
        mistake: 'Kinder nennen jede gute Tat „Respekt“. Mut und Fairness verwechseln sie, und Verantwortung halten sie für „Bestimmen dürfen“. Beim Schreiben wiederholen sie den Wert statt eine Handlung: „Richtig wäre es, ehrlich zu sein.“',
        words: 'Sag: „Ehrlichkeit heißt die Wahrheit sagen, Verantwortung eine Aufgabe erledigen, die man übernommen hat, Respekt andere gut behandeln, auch wenn sie anders sind, Fairness allen die gleiche Chance geben, Mut das Richtige tun, auch wenn man Angst hat.“ Frag: „Was genau würdest du tun?“',
        watch: 'Auf dem leichteren Blatt sind es drei Werte und drei Situationen (Blumendienst: Verantwortung; zu früh losgelaufen: Ehrlichkeit), auf dem Blatt für alle fünf Werte und fünf Situationen. Jedes Wort wird einmal genommen. Auf dem schwereren schreiben die Kinder zusätzlich eine eigene Situation für ihr Partnerkind, zu der genau ein Wert passt. Bei „Richtig wäre es,“ zählt eine Handlung, die zum Wert passt, zum Beispiel „… zuzugeben, dass ich zu früh gestartet bin.“',
      },
    },
    '2:equal-worth': {
      title: 'Gleich viel wert: Wenn jemand schlecht behandelt wird',
      objective: 'Die Kinder wissen, dass alle Menschen gleich viel wert sind, egal wie sie aussehen, woher sie kommen, woran sie glauben oder ob sie ein Mädchen oder ein Junge sind, und üben, Stopp zu sagen und Hilfe zu holen.',
      routine: 'Ihr spielt „Alle, die …“: Du sagst „Alle, die Geschwister haben“, „Alle, die gern Nudeln essen“, „Alle, die zwei Sprachen sprechen“, und wer es ist, steht auf. Jedes Kind steht mal mit, mal ohne die anderen. Sprecht darüber: Wir sind alle verschieden und gehören alle dazu. Dann übt ihr die Stopp-Hand mit fester Stimme: „Stopp, hör auf!“ und sagt dazu, wem ihr es dann erzählt.',
      note: {
        mistake: 'Kinder meinen, wer sich wehren will, müsse zurückärgern. Sie glauben, nur wer Deutsch spricht, dürfe mitbestimmen. Manche schweigen, weil sie Angst haben, selbst geärgert zu werden.',
        words: 'Sag: „Alle Menschen sind gleich viel wert. Wenn jemand schlecht behandelt wird, sagen wir Stopp und holen einen Erwachsenen.“ Frag: „Was kannst du sagen? Wer hilft dir dabei?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei vier Sätzen richtig oder falsch an (nur einer ist richtig: Du kannst Stopp sagen) und malen, wie sie helfen. Auf dem Blatt für alle kommen Sätze zu Mädchen und Jungen und die beste Handlung dazu (Stopp, Ali soll mitspielen). Auf dem schwereren wählen sie bei Ella und Noor die beste Handlung und schreiben einen eigenen Satz, zum Beispiel „Lass sie in Ruhe!“. Erlebt ein Kind der Klasse gerade so etwas, sprich allein mit ihm.',
      },
    },
    // ── Der Wald ───────────────────────────────────────────────────────────────────────────────────────────────────
    '2:forest-species-hunt': {
      title: 'Artensuche im Wald: Beobachtungsblatt mit Bildschlüssel',
      objective: 'Die Kinder suchen im Wald Arten nach einem Bildschlüssel, ordnen sie als Baum, andere Pflanze, Tier oder Pilz ein und halten fest, wovon sie am meisten gefunden haben.',
      routine: 'Vor dem Waldgang füllt ihr eine Fühlkiste mit Fundstücken: Zapfen, Moos, Rinde, eine Feder, ein Fichtenzweig. Die Kinder ertasten und benennen sie. Im Wald bekommt jede Kleingruppe einen Eierkarton als Waldschatzkiste für Dinge, die schon am Boden liegen; lebende Pflanzen werden nicht ausgerissen. Ihr bleibt auf dem Weg, probiert nie Beeren oder Pilze und sucht euch danach nach Zecken ab.',
      note: {
        mistake: 'Kinder ordnen Moos und Pilze als Bäume oder alle Pilze als Pflanzen ein. Den Specht hören sie nur, sehen ihn aber nicht, und haken ihn deshalb nicht ab. Ein Eichhörnchen und ein Reh sind schnell weg, und die Kinder vergessen, dass auch Spuren zählen.',
        words: 'Sag: „Ein Pilz ist keine Pflanze. Moos ist eine Pflanze, aber kein Baum.“ Frag: „Wo hast du es gefunden? Ist es ein Baum, eine andere Pflanze, ein Tier oder ein Pilz?“',
        watch: 'Auf dem leichteren Blatt haken die Kinder acht Arten im Bildschlüssel ab (Kiefer, Specht, Marienkäfer, Ameise, Eichhörnchen, Reh, Amsel, Moos) und malen ihre Lieblingsart. Auf dem Blatt für alle ordnen sie sechs Arten ein und schreiben eine gefundene Art. Auf dem schwereren ordnen sie Moos, Amsel, Pfifferling und Fichte ein, prüfen drei Sätze (das Reh ist kein Vogel, ein Pilz keine Pflanze) und schreiben, wovon sie am meisten gefunden haben. Ein Tier, dessen Spur oder Stimme man sicher erkennt, darf zählen.',
      },
    },
    // ── Vom Korn zum Brot: Getreide und Kartoffel ──────────────────────────────────────────────────────────────────
    '3:production-and-price': {
      title: 'Bio, Freiland, Boden: Was der Eiercode verrät',
      objective: 'Die Kinder lesen den Code auf dem Ei, ordnen die erste Ziffer der Haltung der Hühner zu (0 Bio, 1 Freiland, 2 Boden, 3 Käfig) und begründen, welche Eier sie kaufen würden.',
      routine: 'Du bringst Eierkartons verschiedener Sorten mit Preisschild und je ein Ei mit. Die Kinder lesen mit der Lupe den Stempel auf der Schale (zum Beispiel 1-DE-0312345) und tragen in eine Tabelle an der Tafel ein: Ziffer, Land, Preis für ein Ei. Gemeinsam rechnet ihr aus, wie viel ein Bio-Ei mehr kostet als ein Ei aus Bodenhaltung. Nach dem Anfassen der rohen Eier waschen alle die Hände.',
      note: {
        mistake: 'Kinder meinen, „Freiland“ heiße, die Hühner seien Tag und Nacht draußen, und „Boden“, sie liefen auf einer Wiese. Die 0 halten sie für die schlechteste Zahl. DE lesen sie als Teil der Haltung, nicht als Land.',
        words: 'Sag: „Die erste Ziffer verrät, wie die Hühner leben. DE heißt: Das Ei kommt aus Deutschland. Dann folgt die Nummer des Betriebs.“ Frag: „Was bekommen die Hühner für den höheren Preis? Was ist dir beim Einkaufen wichtig?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder drei Ziffern (0, 1, 2) mit der Haltung und lesen einen Code (2-DE-…: nur im Stall auf dem Boden). Auf dem Blatt für alle kommt die 3 dazu, und sie prüfen Sätze. Auf dem schwereren verbinden sie vier Ziffern, prüfen zwei Sätze (Hühner mit Code 2 laufen nicht auf einer Wiese) und schreiben, welche Eier sie kaufen würden; jede Wahl mit einem Grund zählt. In Deutschland ist die Käfighaltung fast ganz abgeschafft; Eier mit der 3 stecken eher in Fertigprodukten aus dem Ausland.',
      },
    },
    '3:food-waste': {
      title: 'Lebensmittel wertschätzen statt wegwerfen',
      objective: 'Die Kinder entscheiden, welche Lebensmittel man noch essen kann (krumme Möhre, Brot vom Vortag, Joghurt kurz nach dem Mindesthaltbarkeitsdatum) und welche weg müssen (Schimmel, Hackfleisch nach dem Verbrauchsdatum), und geben einen Tipp gegen Verschwendung.',
      routine: 'Ihr macht einen Möhren-Test: Du schneidest gerade und krumme Möhren in Stücke, die Kinder probieren mit verbundenen Augen und raten, welche krumm war (vorher nach Allergien fragen, Hände waschen). Dann vergleichst du zwei Packungen: „mindestens haltbar bis“ auf dem Joghurt, „zu verbrauchen bis“ auf dem Hackfleisch (nur die leere Packung). Ein Joghurt kurz nach dem Datum wird von dir geöffnet, angeschaut und berochen.',
      note: {
        mistake: 'Kinder meinen, nach dem Mindesthaltbarkeitsdatum sei ein Lebensmittel giftig. Beim Brot schneiden sie den Schimmel ab und wollen den Rest essen. Eine braune Banane oder weiche Kekse halten sie für verdorben.',
        words: 'Sag: „Mindestens haltbar bis heißt: Bis dahin ist es auf jeden Fall gut, danach oft auch noch. Zu Hause prüft ein Erwachsener: anschauen, riechen, vorsichtig probieren. Zu verbrauchen bis heißt: Danach nicht mehr essen.“ Frag: „Sieht es gut aus? Riecht es gut? Ist Schimmel darauf?“',
        watch: 'Auf dem leichteren Blatt sind es sechs Lebensmittel und zwei Sätze (Brot mit Schimmel ist auch ohne den Schimmel nicht mehr essbar). Auf dem Blatt für alle sind es zehn, auf dem schwereren acht mit Hackfleisch und Nudeln vom Mittag und einem eigenen Tipp, zum Beispiel „Reste kann man am nächsten Tag essen“. Auch Marmelade und Erdbeeren mit Schimmel kommen ganz weg, weil sich der Schimmel unsichtbar ausbreitet. Kein Kind isst in der Stunde etwas, das abgelaufen ist.',
      },
    },
    '3:potato': {
      title: 'Die Kartoffelpflanze: Knolle, Blüte und das Jahr auf dem Feld',
      objective: 'Die Kinder benennen die Teile der Kartoffelpflanze (Wurzel, Stängel, Blatt, Blüte, Mutterknolle, Knolle) mit ihrer Aufgabe, ordnen das Jahr auf dem Kartoffelfeld vom Legen bis zur Ernte und nennen Kartoffelgerichte.',
      routine: 'Du bringst eine ganze Kartoffelpflanze mit, ausgegraben mit Kraut, Wurzeln und Knollen, oder ein Foto davon und eine Kartoffel mit langen Keimen. Die Kinder legen die Pflanze auf Zeitungspapier, suchen die alte, schrumpelige Mutterknolle und zählen die neuen Knollen. Sie beschriften die Teile mit Wortkarten. Danach Hände waschen. Regel: Kartoffelbeeren, Keime und grüne Stellen sind giftig, nichts davon kommt in den Mund.',
      note: {
        mistake: 'Kinder halten die Kartoffel für eine Wurzel oder für eine Frucht wie den Apfel. Die grünen Beeren nach der Blüte halten sie für kleine Kartoffeln oder Tomaten. Die Mutterknolle übersehen sie, weil sie fast aufgebraucht ist.',
        words: 'Sag: „Die Kartoffel, die wir essen, ist eine Knolle. Sie wächst am Stängel unter der Erde und speichert Nahrung.“ Frag: „Welcher Teil holt das Wasser? Welcher Teil macht mit Sonnenlicht Nahrung? Was passiert mit der Kartoffel, die man gelegt hat?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder vier Teile mit ihrer Aufgabe und nummerieren drei Schritte (legen, anhäufeln, ernten, wenn das Kraut welkt). Auf dem Blatt für alle sind es sechs Teile mit Stängel und Mutterknolle und das ganze Jahr. Auf dem schwereren schreiben sie dazu drei Kartoffelgerichte. Achte auf die Blüte: Sie ist weiß oder lila, und aus ihr werden Beeren, die giftig sind.',
      },
    },
    '2:resource-to-product': {
      title: 'Vom Rohstoff zum Produkt',
      objective: 'Die Kinder ordnen Rohstoffen ihre Produkte zu (Sand zu Glas, Holz zu Papier, Erdöl zum Wachs der Wachsmalstifte, Weizen zu Brot), bringen die Schritte vom Rohstoff zum Produkt in die Reihenfolge und erklären, wie ein Produkt entsteht, das sie benutzen.',
      routine: 'Auf einem Tisch liegen Produkte: eine Glasflasche, ein Blatt Papier, ein Wachsmalstift, ein Brötchen, ein T-Shirt aus Baumwolle. Daneben stehen Schälchen mit Rohstoffen: Sand, ein Stück Holz, Weizenkörner, ein Bausch Rohbaumwolle und ein Foto eines Ölbohrturms. Die Kinder legen jedes Produkt zu seinem Rohstoff und erzählen, was dazwischen passiert. Ihr legt eine Kette aus Bildkarten vom Baumwollfeld bis zum Laden.',
      note: {
        mistake: 'Kinder meinen, Papier wachse an Bäumen oder Glas werde aus Eis gemacht. Den Laden halten sie für den Anfang der Kette. Dass der Wachsmalstift aus Erdöl ist, glauben viele erst nicht.',
        words: 'Sag: „Ein Rohstoff kommt aus der Natur. Menschen verarbeiten ihn Schritt für Schritt zu einem Produkt.“ Frag: „Was war zuerst da? Was passiert in der Fabrik? Wo kaufen wir es am Ende?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Rohstoffen das Produkt ein. Auf dem Blatt für alle nummerieren sie fünf Schritte von einem Rohstoff zum Produkt. Auf dem schwereren ordnen sie die fünf Schritte vom Baumwollfeld zum T-Shirt (anbauen, Samen herausholen, spinnen und weben, zuschneiden und nähen, verkaufen) und schreiben, wie ein Ding entsteht, das sie benutzen, zum Beispiel ein Bleistift oder ein Saftkarton. Es zählt jede Kette, die mit einem Rohstoff beginnt.',
      },
    },
    // ── Wasser: fest, flüssig, gasförmig ───────────────────────────────────────────────────────────────────────────
    '3:states-of-matter-changes': {
      title: 'Fest, flüssig, gasförmig: Stoffe verändern sich',
      objective: 'Die Kinder ordnen Stoffe als fest (behält seine Form), flüssig (nimmt die Form des Gefäßes an) oder gasförmig (verteilt sich und füllt das Gefäß) ein und sagen voraus, was Erwärmen und Abkühlen bewirken.',
      routine: 'Drei Stationen: Fest: Die Kinder legen einen Holzklotz nacheinander in drei verschiedene Becher; seine Form bleibt. Flüssig: Sie gießen gefärbtes Wasser von einem Glas in eine Schale und eine Flasche. Gasförmig: Du schälst in einer Ecke eine Orange, die Kinder heben die Hand, sobald sie den Duft riechen. Zum Schluss legt ihr ein Stück Schokolade in einem Beutel in warmes Wasser und danach in den Kühlschrank.',
      note: {
        mistake: 'Kinder halten nur Wasser für flüssig, Öl oder Saft nicht. Gase halten sie für „nichts“, weil man sie nicht sieht. Wassertropfen an einem kalten Glas halten sie für Wasser, das durch das Glas gekommen ist.',
        words: 'Sag: „Fest behält seine Form. Flüssig nimmt die Form des Gefäßes an. Ein Gas verteilt sich überall.“ Frag: „Was passiert mit der Schokolade im heißen Auto? Was passiert mit Wasser im Gefrierfach?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei sechs Karten fest, flüssig oder gasförmig ein (die Münze ist fest, das Helium im Ballon gasförmig). Auf dem Blatt für alle sind es drei Karten und drei Fragen zum Erwärmen und Abkühlen (das Wachs wird hart, die Tropfen am kalten Glas kommen aus der Luft). Auf dem schwereren sind es Holzklotz, Wasserdampf und Orangensaft, zwei Fragen und ein Satz über eine Veränderung, die das Kind selbst gesehen hat. Frag vor der Schokolade nach Allergien.',
      },
    },
    '3:water-pollution': {
      title: 'Was das Wasser verschmutzt: Abwasser und Kläranlage',
      objective: 'Die Kinder entscheiden, was ins Abwasser darf, was in die Mülltonne und was zur Schadstoffsammlung gehört, verfolgen den Weg des Abwassers bis zur Kläranlage und erklären, was die Kläranlage macht.',
      routine: 'Ihr macht den Feuchttuch-Versuch: In zwei verschlossene Gläser mit Wasser kommt einmal ein Stück Toilettenpapier, einmal ein Feuchttuch. Die Kinder schütteln eine Minute: Das Toilettenpapier zerfällt, das Feuchttuch bleibt ganz und würde Rohre und Pumpen verstopfen. In ein drittes Glas gibst du einen Löffel Speiseöl: Es schwimmt oben und klebt am Rand. Lack und Pinselreiniger zeigst du nur auf Bildern.',
      note: {
        mistake: 'Kinder meinen, alles Flüssige dürfe in den Abfluss, auch Bratfett und Farbreste. Feuchttücher halten sie für Toilettenpapier. Sie glauben, das Wasser aus dem Waschbecken fließe direkt in den Fluss.',
        words: 'Sag: „In den Abfluss und ins WC kommen nur Wasser, das Schmutzige vom Waschen und Toilettenpapier. Alles andere gehört in den Müll oder zur Schadstoffsammlung.“ Frag: „Was passiert mit dem Wasser, wenn es aus dem Waschbecken läuft?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei vier Dingen Abfluss oder Mülltonne an (abgekühltes Bratfett kommt in den Müll) und nummerieren den Weg des Wassers: Rohr, Kanal, Kläranlage, Fluss. Auf dem Blatt für alle und dem schwereren gibt es auch die Schadstoffsammlung für Lack und Pinselreiniger; auf dem schwereren schreiben sie einen Satz, was die Kläranlage macht: Sie reinigt das Wasser, bevor es zurück in den Fluss fließt. Wenn möglich, besucht ihr die Kläranlage eurer Gemeinde.',
      },
    },
    // ── Magnete und elektrischer Strom ─────────────────────────────────────────────────────────────────────────────
    '3:magnet-distance': {
      title: 'Magnetkraft auf Abstand: messen in Zentimetern',
      objective: 'Die Kinder messen in Zentimetern, ab welchem Abstand ein Magnet eine Büroklammer bewegt, wiederholen den Versuch, finden den mittleren Wert, vergleichen zwei Magnete und testen, ob die Kraft durch Papier, Pappe und Wasser wirkt.',
      routine: 'Jedes Paar klebt ein Lineal auf den Tisch und legt den Magneten genau an die 0. Ein Kind schiebt eine Büroklammer langsam von 10 cm aus näher, bis sie zum Magneten springt; das andere liest den Wert ab. Dreimal mit dem Stabmagneten, dreimal mit dem Hufeisenmagneten. Danach legt ihr Papier, Pappe, eine Schale Wasser und ein Buch dazwischen. Magnete bleiben weg von Handys und Bankkarten.',
      note: {
        mistake: 'Kinder legen den Magneten nicht an die 0 oder schieben die Klammer ruckartig. Sie meinen, ein Magnet wirke nur, wenn er etwas berührt. Den mittleren Wert verwechseln sie mit dem größten.',
        words: 'Sag: „Ein Magnet zieht Eisen auch auf Abstand an. Je weiter weg, desto schwächer.“ Frag: „Warum messen wir dreimal? Welcher Wert liegt in der Mitte, wenn du die drei der Größe nach ordnest?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder an drei Linealen den Abstand ab und kreuzen an, was ein Magnet anzieht (den Eisennagel) und dass die Kraft mit dem Abstand schwächer wird. Auf dem Blatt für alle lesen sie eine Tabelle mit drei Versuchen pro Magnet, finden die mittleren Werte und vergleichen. Auf dem schwereren ordnen sie die Werte (Stabmagnet 3 cm, Hufeisenmagnet 7 cm) und testen, ob die Kraft durch Stoffe wirkt; dort hat die Vermutung keine falsche Antwort. Kleine starke Magnete gehören nicht in Kinderhände: Verschlucken ist gefährlich.',
      },
    },
    '3:static-electricity': {
      title: 'Luftballon-Tricks: elektrische Ladung',
      objective: 'Die Kinder reiben einen Luftballon an Wolle, halten ihn an Papierschnipsel, einen dünnen Wasserstrahl und einen zweiten geriebenen Ballon, vermuten, beobachten und erklären, dass sich Dinge ohne Berührung bewegen, weil der Ballon geladen ist.',
      routine: 'Jedes Paar hat zwei Luftballons, einen Wollschal und kleine Papierschnipsel. Zuerst halten sie einen nicht geriebenen Ballon an die Schnipsel: nichts passiert. Dann reiben sie den Ballon zehn Sekunden am Schal und probieren es wieder, danach am dünnen Wasserstrahl des Hahns und an einem zweiten geriebenen Ballon an einem Faden. Frag vorher nach einer Latexallergie; geplatzte Ballonreste sammelst du sofort ein.',
      note: {
        mistake: 'Kinder meinen, der Ballon sei magnetisch. Sie berühren die Dinge und zählen das als Ergebnis. Wenn der Versuch nicht klappt, glauben sie, sie hätten etwas falsch gemacht; oft ist nur die Luft zu feucht.',
        words: 'Sag: „Beim Reiben geht elektrische Ladung von der Wolle auf den Ballon über. Der geladene Ballon zieht leichte Dinge an. Zwei gleich geladene Ballons stoßen sich ab.“ Frag: „Was hast du vermutet? Was ist passiert? Hast du das Ding berührt?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder nur ein, was passiert ist. Auf dem Blatt für alle kreisen sie zuerst ihre Vermutung ein, dann das Ergebnis. Auf dem schwereren schreiben sie dazu, warum es passiert ist. Erwartet: Die Schnipsel kommen näher, der Wasserstrahl biegt sich zum Ballon, zwei geriebene Ballons gehen auseinander. Es zählt, was die Kinder wirklich beobachtet haben. Am besten klappt es an trockenen Tagen mit Heizungsluft.',
      },
    },
    '3:energy-all-around': {
      title: 'Energie um uns herum: Licht, Schall, Wärme, Bewegung',
      objective: 'Die Kinder nennen Beispiele für Lichtenergie, Schall, Wärmeenergie und Bewegungsenergie im Alltag und ordnen Situationen der passenden Energieform zu.',
      routine: 'Ihr macht einen Energie-Spaziergang durch die Schule. Jedes Paar hat Klebezettel in vier Farben: gelb für Licht, blau für Schall, rot für Wärme, grün für Bewegung. Die Kinder kleben Zettel an die Lampe im Flur, die Pausenklingel, die Heizung, die Drehtür oder den Ball in der Turnhalle. Zurück in der Klasse fragt ihr: Wo hat ein Ding zwei Farben bekommen?',
      note: {
        mistake: 'Kinder meinen, Energie gebe es nur beim Strom. Sie ordnen jedem Ding nur eine Form zu, obwohl die Lampe Licht und Wärme abgibt und die schwingende Gitarrensaite sich bewegt und klingt. Schall halten sie nicht für Energie, weil man ihn nicht sieht.',
        words: 'Sag: „Licht lässt uns sehen. Schall entsteht, wenn etwas schwingt. Wärme macht Dinge warm. Alles, was sich bewegt, hat Bewegungsenergie.“ Frag: „Welche Energie hörst du hier? Welche spürst du auf der Haut?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei sechs Karten die Energieform ein (der Pfiff des Schiedsrichters ist Schall, die heiße Pfanne Wärme). Auf dem Blatt für alle sind es vier Karten und zwei Fragen. Auf dem schwereren sind es zwei Karten, zwei Fragen (die Gitarrensaite: Schall; die Windmühlenflügel: Bewegungsenergie) und ein Satz über Energie bei ihnen zu Hause. Wenn ein Kind eine zweite passende Form begründet, nimm sie an.',
      },
    },
    // ── Gesund bleiben: Sinne, Erste Hilfe, Grenzen ────────────────────────────────────────────────────────────────
    '3:sleep-screens-play#schlafen-bildschirm-bewegung': {
      title: 'Schlafen, Bildschirm, Bewegung: mein Tag in Farben',
      objective: 'Die Kinder halten auf einem 24-Stunden-Streifen fest, wann sie an einem Schultag schlafen, in der Schule sind, sich bewegen und vor einem Bildschirm sitzen, zählen Stunden Schlaf und Minuten Bewegung und nehmen sich eine Änderung vor.',
      routine: 'Jedes Kind bekommt 48 Steckwürfel in vier Farben; jeder Würfel ist eine halbe Stunde. Blau ist Schlafen, gelb Schule, grün Bewegung, rot Bildschirm. Jedes Kind steckt seinen gestrigen Tag von 7 Uhr morgens bis 7 Uhr am nächsten Morgen zu einer langen Stange zusammen. Die Kinder legen die Stangen nebeneinander und schauen: Welche Farbe ist am längsten? Wie viele grüne Würfel hast du?',
      note: {
        mistake: 'Kinder vergessen die Nacht und färben nur den Tag. Sie zählen Kästchen statt Stunden und kommen beim Schlaf auf die doppelte Zahl. Bewegung nennen sie nur beim Sport, nicht auf dem Schulweg oder beim Toben.',
        words: 'Sag: „Kinder in eurem Alter brauchen neun bis zwölf Stunden Schlaf und jeden Tag viel Bewegung, mindestens eine Stunde.“ Frag: „Wie viele halbe Stunden sind eine Stunde? Was möchtest du an deinem Tag ändern?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder nur die halben Stunden an, in denen sie schlafen und sich viel bewegen. Auf dem Blatt für alle malen sie alle vier Farben und zählen Stunden Schlaf und Minuten Bewegung. Auf dem schwereren schreiben sie dazu, was sie ändern wollen. In jedem Kästchen gilt, was das Kind in dieser halben Stunde am längsten gemacht hat. Bewerte keinen Tag vor der Klasse; die Bildschirmzeit ist Sache der Familie, der Vorsatz gehört dem Kind.',
      },
    },
    '3:big-feelings': {
      title: 'Starke Gefühle: benennen und beruhigen',
      objective: 'Die Kinder benennen ein Gefühl, schätzen ein, wie stark es ist, wählen einen Weg, sich zu beruhigen, und sagen es mit einer Ich-Botschaft: „Ich fühle mich …, wenn … Ich brauche …“.',
      routine: 'Auf dem Boden klebt ein Gefühlsthermometer aus Kreppband mit den Zahlen 1 bis 5. Du liest Situationen vor („Jemand drängelt sich in der Schlange vor dich“, „Dein Freund sagt das Treffen ab“), die Kinder stellen sich zu der Zahl, wie stark ihr Gefühl wäre. Dann übt ihr Beruhigen: tief in den Bauch atmen, langsam bis zehn zählen, eine Kerze auspusten, die man sich vorstellt. Danach sagt ein Freiwilliger eine Ich-Botschaft.',
      note: {
        mistake: 'Kinder sagen „Du bist gemein“ statt einer Ich-Botschaft. Sie halten Wut für ein verbotenes Gefühl. Enttäuscht, frustriert und traurig werfen sie in einen Topf.',
        words: 'Sag: „Jedes Gefühl ist in Ordnung. Was wir mit einem Gefühl machen, entscheiden wir selbst.“ Mach es vor: „Ich bin wütend, wenn sich jemand vordrängelt. Ich brauche, dass alle warten, bis sie dran sind.“ Frag: „Wie stark ist das Gefühl, von 1 bis 5?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder bei jeder Karte ein Gefühl ein (wütend, traurig, ängstlich, fröhlich), malen die Stärke an und kreisen einen Weg zum Beruhigen ein. Auf dem Blatt für alle schreiben sie dazu eine Ich-Botschaft. Auf dem schwereren schreiben sie Ich-Botschaften zu zwei Karten und helfen einem Partnerkind; dort gibt es auch besorgt, frustriert und enttäuscht. Es gibt keine falsche Stärke. Ein Kind, das oft sehr starke Gefühle hat, sprichst du allein an.',
      },
    },
    '3:first-aid-small-injuries': {
      title: 'Kleine Verletzungen versorgen und die stabile Seitenlage',
      objective: 'Die Kinder wissen den ersten Schritt bei Schürfwunde, kleiner Verbrennung, Splitter, Nasenbluten und Beule, wählen bei einer schweren Verletzung die 112 und ordnen die Schritte der stabilen Seitenlage.',
      routine: 'In der Turnhalle baut ihr Stationen auf Matten auf: Ein Kühlpack wird in ein Tuch gewickelt und auf eine Beule gelegt. Ein Kind beugt beim Nasenbluten den Kopf nach vorn, das Partnerkind legt ein feuchtes Tuch in den Nacken. Ein Pflaster wird auf den Arm geklebt, ohne die Wundauflage zu berühren. Zum Schluss zeigst du die stabile Seitenlage, dann üben die Paare sie langsam.',
      note: {
        mistake: 'Kinder legen beim Nasenbluten den Kopf in den Nacken. Auf eine Verbrennung wollen sie Eis oder Creme tun, auf die Beule Eis direkt auf die Haut. Den Splitter ziehen sie mit den Fingernägeln heraus.',
        words: 'Sag: „Bei Nasenbluten: Kopf nach vorn, Nacken kühlen. Bei einer kleinen Verbrennung: unter kühles, nicht eiskaltes Wasser halten. Eis nie direkt auf die Haut.“ Frag: „Was tust du zuerst? Wann holst du einen Erwachsenen?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder drei Verletzungen mit dem ersten Schritt, kreuzen die 112 an und wissen, dass die Leitstelle zuerst fragt: Wo ist es passiert? Auf dem Blatt für alle sind es fünf Verletzungen. Auf dem schwereren kommen die Schritte der stabilen Seitenlage dazu: ansprechen und anfassen, laut um Hilfe rufen, die Atmung prüfen und die 112 früh wählen lassen; dann den nahen Arm angewinkelt nach oben legen, den anderen über die Brust mit der Hand an die Wange, das andere Bein anwinkeln, die Person zu sich drehen, den Kopf vorsichtig nach hinten neigen, dableiben und die Atmung beobachten. Die Kinder üben das zu zweit auf einer Matte; im Ernstfall holen sie zuerst einen Erwachsenen. Bei Blut tragen Helfer Einmalhandschuhe.',
      },
    },
    '3:every-child-deserves-care': {
      title: 'Jedes Kind hat ein Recht auf Schutz',
      objective: 'Die Kinder unterscheiden, was jedes Kind braucht (Essen, Kleidung, einen sicheren Schlafplatz, einen Arzt, die Schule, einen Erwachsenen, der aufpasst), von Wünschen, wissen, dass ein Kind nie schuld ist, wenn ihm wehgetan wird, und dass man so lange erzählt, bis jemand hilft.',
      routine: 'Ihr packt zwei Koffer: „Das braucht jedes Kind“ und „Ein schöner Wunsch“. Die Kinder ziehen Bildkarten (ein warmes Essen, ein Bett, eine Ärztin, eine Schultasche, Marken-Turnschuhe, ein Tablet, ein Besuch im Freizeitpark) und begründen, in welchen Koffer sie gehören. Dann hängt ihr ein Hilfe-Plakat auf: Klassenlehrerin, Schulsozialarbeit, Vertrauenslehrer und die Nummer gegen Kummer 116 111.',
      note: {
        mistake: 'Kinder halten jeden unerfüllten Wunsch für Vernachlässigung. Sie meinen, ein Kind, dem wehgetan wird, habe etwas falsch gemacht. Wenn ein Erwachsener nicht hilft, geben sie auf.',
        words: 'Sag: „Jedes Kind hat das Recht, sicher zu sein und gut versorgt zu werden. Wenn dir jemand wehtut, bist du nie schuld. Erzähl es weiter, bis jemand hilft.“ Frag: „Braucht das jedes Kind, oder ist es ein Wunsch?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Karten ein, ob es jedes Kind braucht. Auf dem Blatt für alle kommen zwei Fragen dazu (weiter erzählen, bis jemand hilft; schuld ist nie das Kind). Auf dem schwereren geht es um Arzt, Marken-Turnschuhe und Schule und um einen Freund, der kein Spielzeug bekommen hat: Das ist ein Wunsch, keine Vernachlässigung. Erzählt ein Kind etwas, das dich sorgt, handle nach dem Schutzkonzept deiner Schule und frag nicht vor der Klasse nach.',
      },
    },
    // ── Orientierung ───────────────────────────────────────────────────────────────────────────────────────────────
    '3:grid-map': {
      title: 'Eine Gitterkarte von unserem Ort',
      objective: 'Die Kinder zeichnen die Umgebung der Schule in ein Gitter mit Buchstaben und Zahlen, ergänzen Titel, Windrose, Maßstab und Legende und geben einem Partnerkind die Kästchen von Orten an (zum Beispiel B3).',
      routine: 'Ihr klebt mit Kreppband ein Gitter aus 6 mal 6 Feldern auf den Boden, oben A bis F, an der Seite 1 bis 6, Norden an der Tafelseite. Auf einige Felder legt ihr Bildkarten: Schule, Park, Laden, Bäckerei. Ein Kind sagt: „Der Park liegt in C4“, ein anderes geht hin. Dann sagst du: „Ein Feld ist in Wirklichkeit 100 Meter lang. Wie weit ist es von der Schule zum Laden?“',
      note: {
        mistake: 'Kinder nennen zuerst die Zahl, dann den Buchstaben, oder zählen die Felder von der falschen Ecke. Die Windrose zeichnen sie ohne N oder mit Norden unten. Für den Maßstab zählen sie die Linien statt der Felder.',
        words: 'Sag: „Zuerst der Buchstabe, dann die Zahl: B3. Norden ist auf der Karte oben.“ Frag: „In welchem Kästchen liegt die Schule? Wie viele Kästchen sind es bis zum Park, und wie viele Meter sind das?“',
        watch: 'Auf dem leichteren Blatt sind der Maßstab (1 Kästchen = 100 m) und die Zeichen der Legende vorgegeben; die Kinder zeichnen die Orte der Liste ein, haken ab und schreiben vier Kästchen für ihr Partnerkind. Auf dem Blatt für alle ergänzen sie Titel, Windrose, Maßstab und Legende selbst. Auf dem schwereren schreiben sie dazu zwei Wegbeschreibungen mit Entfernungen. Es gibt keine falsche Karte; prüfe, ob das Partnerkind jeden Ort an seinem Kästchen findet.',
      },
    },
    '3:map-types': {
      title: 'Stadtplan, Wanderkarte, Wetterkarte: Welche Karte hilft?',
      objective: 'Die Kinder ordnen Fragen der Karte zu, die sie beantwortet (Stadtplan, Wanderkarte, Wetterkarte, Liniennetzplan, Europakarte im Atlas), erkennen Karten an ihren Zeichen und sagen, was ein Foto zeigt, aber keine Karte.',
      routine: 'Du legst echte Karten an Stationen aus: einen Stadtplan eures Ortes, eine Wanderkarte mit Höhenlinien, den Liniennetzplan eures Busses, eine Wetterkarte aus der Zeitung und einen Atlas. An jeder Station liegt eine Frage: „Mit welchem Bus kommst du zum Schwimmbad?“ „Welche Länder grenzen an Deutschland?“ Die Gruppen suchen die Antwort auf der Karte und legen die Fragekarte dazu.',
      note: {
        mistake: 'Kinder meinen, eine Karte zeige alles. Den Liniennetzplan halten sie für einen Stadtplan, weil Straßennamen darauf stehen. Höhenlinien kennen sie nicht und halten sie für Wege.',
        words: 'Sag: „Eine Karte zeigt ein Gebiet von oben und verkleinert. Jede Karte ist für eine Frage gemacht. Die Legende erklärt die Zeichen.“ Frag: „Welche Frage beantwortet diese Karte? Welche nicht?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder drei Fragen mit Liniennetzplan, Wetterkarte und Wanderkarte und prüfen drei Sätze. Auf dem Blatt für alle verbinden sie vier Fragen und vier Zeichen mit der Karte. Auf dem schwereren kommen Stadtplan und Europakarte dazu, Zeichen (Höhenlinien gehören zur Wanderkarte) und ein Satz, was ein Foto zeigt, aber keine Karte, zum Beispiel Menschen, Autos oder das Wetter von heute. Es zählt jede richtige Begründung.',
      },
    },
    // ── Früher und heute ───────────────────────────────────────────────────────────────────────────────────────────
    '3:double-timeline': {
      title: 'Eine doppelte Zeitleiste: unser Ort und Deutschland',
      objective: 'Die Kinder tragen Ereignisse eines Beispielortes und aus Deutschland auf zwei Zeitleisten ein, finden Ereignisse, die höchstens fünf Jahre auseinanderliegen, und ergänzen zwei Ereignisse aus ihrem eigenen Ort.',
      routine: 'An der Tafel hängen zwei lange Papierstreifen übereinander, beide mit den Jahrzehnten von 1860 bis 1940: oben „Unser Ort“, unten „Deutschland“. Die Kinder heften Ereigniskarten an ihr Jahr: die erste Schule, den Bahnhof, das erste Auto von Carl Benz, die erste Wahl der Frauen. Mit einem langen Lineal senkrecht über beide Streifen sucht ihr, was ungefähr gleichzeitig geschah. Bring die Ortschronik oder eine Festschrift mit.',
      note: {
        mistake: 'Kinder tragen ein Ereignis auf der falschen Leiste ein, weil sie nur auf das Jahr schauen. Sie verbinden Ereignisse auf derselben Leiste. Zwischen 1885 und 1886 rechnen manche zehn Jahre.',
        words: 'Sag: „Die obere Leiste erzählt vom Ort, die untere von ganz Deutschland. Was senkrecht übereinander steht, geschah zur gleichen Zeit.“ Frag: „Wie viele Jahre liegen zwischen dem Bahnhof und dem ersten Auto?“',
        watch: 'Auf dem leichteren Blatt sind es vier Ereignisse; zu verbinden sind die Bücherei (1920) und die erste Wahl der Frauen (1919). Auf dem Blatt für alle und dem schwereren sind es mehr Ereignisse mit dem Gleitflug Otto Lilienthals (1891); auf dem schwereren werden der Bahnhof (1885) und das Auto von Carl Benz (1886) sowie die Bücherei und die Frauenwahl verbunden, und die Kinder ergänzen zwei echte Ereignisse aus ihrem Ort mit Jahreszahl. Die Buchstaben wechseln; prüfe mit dem Lösungsteil.',
      },
    },
    '3:then-and-now': {
      title: 'Leben früher und heute: um 1900',
      objective: 'Die Kinder vergleichen das Leben um 1900 mit heute (unterwegs sein, Licht zu Hause, Nachrichten schicken, Schule), schreiben, wie es heute ist, und begründen, was sich am meisten verändert hat und was gleich geblieben ist.',
      routine: 'Du packst einen Museumskoffer aus: eine Petroleumlampe (ohne Feuer), eine Schiefertafel mit Griffel, einen alten Brief mit Briefmarke und das Foto einer Dorfschule. Die Kinder dürfen alles anfassen und schreiben mit dem Griffel ihren Namen. Neben jeden alten Gegenstand legen sie, was wir heute dafür benutzen: eine LED-Lampe, ein Heft, ein Handy. An der Tafel entsteht eine Tabelle „um 1900“ und „heute“.',
      note: {
        mistake: 'Kinder meinen, um 1900 habe es gar keine Fahrzeuge gegeben, oder sie verwechseln die Zeit mit dem Mittelalter. Sie schreiben „heute ist alles besser“ ohne Grund. Was gleich geblieben ist, fällt ihnen schwer zu finden.',
        words: 'Sag: „Um 1900 lebten die Urgroßeltern eurer Großeltern.“ Frag: „Wie bekamen die Menschen um 1900 Licht in ihr Haus? Wie machen wir es heute? Was ist gleich geblieben?“',
        watch: 'Auf dem leichteren Blatt sind es zwei Bereiche (Licht zu Hause, Schule) mit „Heute“, „Größte Veränderung“ und „Was gleich geblieben ist“. Auf dem Blatt für alle sind es alle vier Bereiche mit Unterwegs sein und Nachrichten schicken. Auf dem schwereren sind es Unterwegs sein, Licht und Nachrichten schicken, und die Kinder schreiben, welche Veränderung am wichtigsten war und warum. Es zählt jede richtige Antwort von heute und ein Vergleich mit Grund aus dem Text, etwa: „Kinder gehen immer noch zur Schule.“',
      },
    },
    // ── Vorschule: Unser Kindergarten ──────────────────────────────────────────────────────────────────────────────
    'K:picture-signs-for-order#ordnung-mit-bildzeichen': {
      title: 'Ordnung mit Bildzeichen',
      objective: 'Die Kinder lesen Bildzeichen auf Kisten (Garderobe, Musik, Basteln, Küche), räumen jedes Ding in die passende Kiste und malen ein eigenes Bildzeichen.',
      routine: 'Schüttet einen Korb mit Dingen aus der Gruppe aus: Schal, Mütze, Rassel, Trommelstock, Becher, Löffel, Wachsmalstift, Kleber. Vier Kisten tragen ein großes Bildzeichen: eine Jacke, eine Trommel, ein Stift, eine Tasse. Die Kinder räumen auf und sagen, warum das Ding dort hingehört. Danach malt jede Kleingruppe ein Bildzeichen für eine echte Kiste eurer Gruppe, und ihr klebt es auf.',
      note: {
        mistake: 'Die Kinder legen ein Ding zu der Kiste, deren Ort im Raum es ihnen nahelegt, statt zu der, in die es gehört: die Gitarre zur Garderobe, weil auch sie an der Wand hängt. Manche malen beim eigenen Zeichen ein ganzes Bild statt eines einfachen Zeichens.',
        words: 'Frag: „Was zeigt das Bild auf der Kiste? Was gehört da hinein?“ Sag: „Ein Bildzeichen hilft allen, auch denen, die noch nicht lesen können.“',
        watch: 'Auf dem leichteren Blatt sind es zwei Kisten (Garderobe, Musik) und vier Dinge, auf dem Blatt für alle drei Kisten, auf dem schwereren vier Kisten und mehr Dinge. Nenne jedes Bild und jede Kiste, bevor die Kinder ankreuzen. Beim eigenen Zeichen zählt jede Idee, die zeigt, was in die Kiste gehört. Achte beim Aufräumen in der Gruppe, wer die Zeichen schon benutzt.',
      },
    },
    'K:birds-eye-view#schatzkarte-von-oben': {
      title: 'Von oben gesehen: Dinge und mein Tisch',
      objective: 'Die Kinder erkennen, wie Dinge von oben aussehen (eine Tasse als Kreis mit Henkel, ein Topf als Kreis mit zwei Griffen, ein Bett als Rechteck mit Kissen) und malen ihren Tisch von oben.',
      routine: 'Stellt Dinge auf große Papierbögen: einen Becher, einen Topf, ein Spielzeugauto, ein Puppenbett. Die Kinder fahren mit einem dicken Stift um jedes Ding herum und heben es dann hoch: So sieht es von oben aus. Danach mischt ihr die Umrisse, und die Kinder stellen jedes Ding auf seinen Umriss zurück. Zum Schluss legt ihr einen Tisch mit Teller und Becher und schaut von oben darauf.',
      note: {
        mistake: 'Die Kinder wählen das Bild, das von der Seite aussieht wie das Ding. Beim Topf übersehen sie die zwei Griffe und verwechseln ihn mit der Tasse. Beim eigenen Tisch malen sie die Tischbeine dazu.',
        words: 'Frag: „Wie sieht der Becher aus, wenn du ganz von oben schaust? Was siehst du nicht mehr?“ Sag: „Von oben sieht man die Tischbeine nicht.“',
        watch: 'Auf dem leichteren Blatt sind es drei Dinge (Tisch, Topf, Tasse), auf dem Blatt für alle drei andere mit vier Bildern zur Wahl, auf dem schwereren vier Dinge; alle malen ihren Tisch von oben. Die Bilder einer Reihe haben dieselbe Farbe: Die Form entscheidet. Der eigene Tisch zählt, wenn er von oben gemalt ist, mit allem, was darauf liegt.',
      },
    },
    // ── Vorschule: Meine Familie und unsere Feste ──────────────────────────────────────────────────────────────────
    'K:special-places-of-faith#besondere-orte': {
      title: 'Besondere Orte: Kirche, Moschee und Synagoge',
      objective: 'Die Kinder lernen Orte kennen, an denen Menschen beten, ordnen Kirche (Glocken), Moschee (Minarett) und Synagoge (Davidstern) ihre Zeichen zu und sprechen mit Achtung über alle Religionen und über Menschen ohne Religion.',
      routine: 'Zeigt Fotos von einer Kirche, einer Moschee und einer Synagoge, wenn möglich aus eurem Ort, und spielt das Läuten von Kirchenglocken vor. Kinder, die einen solchen Ort kennen, dürfen erzählen; niemand muss. Dann macht ihr eine Stille-Übung: Eine Klangschale klingt, alle sind still, bis der Ton ganz weg ist. Sprecht danach darüber, wo jedes Kind gern still ist.',
      note: {
        mistake: 'Die Kinder halten jedes große Gebäude mit Turm für eine Kirche, auch die Moschee mit dem Minarett. Manche sagen, die anderen glaubten falsch, oder lachen über eine fremde Religion.',
        words: 'Frag: „Was siehst du auf diesem Bild? Einen Turm mit Glocken, ein Minarett oder einen Stern?“ Sag: „Menschen glauben Verschiedenes, und manche glauben nicht an Gott. Wir sprechen über alle freundlich.“',
        watch: 'Auf dem leichteren Blatt liest du drei kurze Sätze vor, und die Kinder kreuzen den Ort an; sie malen einen Ort, an dem sie gern still sind. Auf dem Blatt für alle ordnen sie Zeichen dem Ort zu, auf dem schwereren drei Zeichen (Minarett, Glocke, Davidstern) und malen, was Menschen dort tun. Lies jeden Satz vor. Frag kein Kind nach seiner Religion.',
      },
    },
    // ── Vorschule: Fair teilen, wünschen und mitbestimmen ──────────────────────────────────────────────────────────
    'K:helping-others#wir-helfen-anderen': {
      title: 'Wir helfen anderen',
      objective: 'Die Kinder erkennen, wer Hilfe braucht und was hilft (einem gefallenen Kind aufhelfen, Kaputtes kleben, Futter für das Tierheim sammeln), zählen gesammelte Spenden mit einer Strichliste und überlegen, wie sie einem jüngeren Kind helfen.',
      routine: 'Startet eine kleine Sammelaktion für ein Tierheim in der Nähe: Eltern geben freiwillig eine Dose Tierfutter mit. Neben der Sammelkiste hängt eine Strichliste; für jede Dose macht ein Kind einen Strich, bei fünf zieht ihr den Querstrich. Spielt außerdem eine kurze Szene: Ein Kind ist hingefallen. Was tust du? Die Kinder zeigen, wie sie aufhelfen und fragen: „Soll ich jemanden holen?“',
      note: {
        mistake: 'Die Kinder kreuzen an, was schön aussieht (die Kerze, die Sonnenbrille), statt was hilft. Beim Zählen der Strichliste zählen sie den Querstrich als sechsten Strich. Helfen heißt für manche, alles für das andere Kind zu machen.',
        words: 'Frag: „Wer braucht hier Hilfe? Was hilft, wenn ein Spielzeug kaputt ist?“ Sag: „Helfen heißt: Ich schaue, was der andere braucht, und frage ihn.“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder an, wer Hilfe braucht und was hilft (das Kind, das hingefallen ist; das Futter), und malen, wie sie helfen. Auf dem Blatt für alle kommt der Kleber dazu und eine Strichliste mit einzelnen Strichen. Auf dem schwereren zählen sie zwei Strichlisten, eine mit Fünferbündel, und malen, wie sie als Pate einem kleinen Kind helfen. Lies die Fragen vor. Kein Kind muss etwas mitbringen.',
      },
    },
    // ── Vorschule: Sonne, Steine und unsere Erde ───────────────────────────────────────────────────────────────────
    'K:good-for-tomorrow#gut-fuer-morgen': {
      title: 'Gut für morgen: Was hilft der Erde?',
      objective: 'Die Kinder entscheiden bei Bildern aus dem Alltag, ob etwas der Erde guttut (den Wasserhahn zudrehen, einen tropfenden Hahn reparieren, Strom von der Sonne, wenig Putzmittel) oder ihr schadet (Müll im Bach, Öl oder Farbe im Abfluss), und malen, was sie selbst tun.',
      routine: 'Macht zwei kleine Versuche: Stellt einen Becher unter eine Plastikflasche mit einem kleinen Loch, das ist der tropfende Hahn. Nach dem Morgenkreis schaut ihr, wie viel Wasser schon im Becher ist. Dann gebt ihr einen Tropfen Speiseöl in ein Glas Wasser: Das Öl schwimmt oben und lässt sich nicht wegrühren. Sprecht darüber, warum Öl nicht in den Abfluss gehört.',
      note: {
        mistake: 'Die Kinder kreuzen das lachende Gesicht an, wenn auf dem Bild ein Mensch etwas tut, egal was. Den Müll im Bach finden manche nicht schlimm, weil das Wasser ihn wegträgt. Bei der Solaranlage wissen viele nicht, was sie ist.',
        words: 'Frag: „Tut das der Erde gut oder nicht? Was passiert mit dem Müll im Bach?“ Sag: „Auf dem Dach macht die Sonne Strom. Das ist gut für die Erde.“',
        watch: 'Auf dem leichteren Blatt sind es vier Bilder, auf dem Blatt für alle und dem schwereren sechs. Lies zu jedem Bild den Satz vor, bevor die Kinder ein Gesicht ankreuzen. Auf dem schwereren malen sie, was ihre Familie für die Erde tut; jedes Bild zählt. Achte darauf, dass kein Kind wegen seiner Familie beschämt wird.',
      },
    },
    // ── Vorschule: Bauen, erfinden, reparieren ─────────────────────────────────────────────────────────────────────
    'K:plan-count-measure#papierkette-messen': {
      title: 'Wir planen: zählen und messen',
      objective: 'Die Kinder planen wie im Alltag: Sie prüfen eins zu eins, ob jedes Kind einen Becher bekommt, zählen die Äpfel für ein Rezept ab und vergleichen Papierketten nach ihrer Länge.',
      routine: 'Klebt in Kleingruppen Papierketten aus bunten Streifen. Dann vergleicht ihr: Legt alle Ketten nebeneinander an eine Startlinie. Welche ist am längsten? Wie viele Ringe braucht eine Kette, bis sie von der Tür zum Tisch reicht? Deckt anschließend den Tisch für ein Picknick: Für jedes Kind ein Becher; ein Kind legt die Becher hin, ein anderes prüft, ob es aufgeht.',
      note: {
        mistake: 'Die Kinder halten die Kette mit den größeren Ringen für die mit mehr Ringen, oder sie vergleichen Ketten, die nicht an derselben Linie beginnen. Beim Becherzählen zählen manche ein Kind doppelt.',
        words: 'Frag: „Hat jedes Kind einen Becher? Bleibt ein Becher übrig?“ Sag: „Zum Vergleichen legen wir alle Ketten an dieselbe Linie.“',
        watch: 'Auf dem leichteren Blatt prüfen die Kinder bei zwei Picknicks, ob die Becher reichen, finden die längste Kette und malen eine Kette, die länger ist als ihre Hand. Auf dem Blatt für alle kommt die Punktekarte für die Äpfel im Rezept dazu. Auf dem schwereren kreuzen sie zwei Punktekarten an und finden, wie viele Ringe bis zur Tür fehlen. Das Blatt hat keine Ziffern: Lies jede Aufgabe vor.',
      },
    },
    'K:build-instruments#instrumente-bauen': {
      title: 'Instrumente bauen',
      objective: 'Die Kinder überlegen, wie man aus Alltagsdingen Instrumente baut (auf einem Topf trommeln, Reis in einer Dose rasseln, Gummibänder über eine Schachtel spannen, Gläser mit Wasser anschlagen), und hören, dass ein dickes Gummiband tiefer klingt als ein dünnes.',
      routine: 'Baut eine Instrumentenwerkstatt: Ein Topf mit einem Kochlöffel ist die Trommel, eine Dose mit Reis wird mit Klebeband fest verschlossen und ist die Rassel, Gummibänder werden über einen Schuhkarton gespannt. Gläser mit verschieden viel Wasser schlagt ihr vorsichtig mit einem Holzlöffel an. Reis kommt nicht in Mund oder Nase, die Gläser stellt ein Erwachsener hin. Zum Schluss spielt ihr zusammen ein Lied.',
      note: {
        mistake: 'Die Kinder wählen Dinge, die zum Bild des Instruments passen sollen (die Socke zur Gitarre), statt Dinge, die klingen. Sie meinen, ein lauter Ton sei ein tiefer Ton. Die Rassel bauen manche ohne Deckel.',
        words: 'Frag: „Worauf kannst du trommeln? Was kommt in die Dose, damit sie rasselt?“ Sag: „Zupf das dicke und das dünne Gummiband. Welches klingt tiefer?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder für zwei Instrumente an, was sie brauchen (Gummibänder, Wasser), auf dem Blatt für alle für drei (Wasser, Topf, Reis), auf dem schwereren für drei und welches Gummiband tiefer klingt: das dicke. Lies die Fragen vor. Alle malen ein eigenes Instrument; jede Idee zählt. Die Wassergläser stehen fest auf dem Tisch; die Kinder schlagen sie nur mit einem Holzlöffel und unter deinen Augen an.',
      },
    },
    'K:what-to-share-online#erst-fragen': {
      title: 'Erst fragen! Was darf ich allein?',
      objective: 'Die Kinder unterscheiden, was sie allein dürfen (ein Buch anschauen, ein Hörspiel hören, leise Musik mit Kopfhörern) und wann sie erst einen Erwachsenen fragen (etwas kaufen, ein Foto von sich verschicken, auf „Klick hier!“ tippen).',
      routine: 'Jedes Kind hat zwei Karten: ein lachendes Gesicht für „allein“ und ein Bild der Erzieherin für „erst fragen“. Du hältst ein ausgeschaltetes Tablet hoch und beschreibst kleine Situationen: „Auf dem Tablet blinkt: Klick hier!“, „Du willst ein Foto von dir verschicken.“, „Du hörst ein Hörspiel.“ Die Kinder heben die passende Karte. Bei „erst fragen“ spielt ein Kind, wie es zu dir kommt und fragt.',
      note: {
        mistake: 'Die Kinder meinen, alles auf dem Tablet sei verboten oder alles sei erlaubt, was die Eltern schon einmal erlaubt haben. „Klick hier!“ halten viele für eine Aufgabe, die sie erledigen müssen.',
        words: 'Sag: „Bevor ich etwas von mir zeige, verschicke, eintippe oder kaufe, frage ich erst einen Erwachsenen.“ Frag: „Darfst du das allein, oder fragst du erst? Wen fragst du?“',
        watch: 'Auf dem leichteren Blatt sind es vier Bilder, auf dem Blatt für alle und dem schwereren sechs; lies zu jedem Bild den Satz vor. Auf jedem Blatt malen die Kinder zum Schluss, wen sie fragen, wenn sie unsicher sind. Jeder vertraute Erwachsene zählt. Wenn ein Kind erzählt, dass es schon etwas Unangenehmes gesehen hat, hör ruhig zu, mach ihm keine Vorwürfe und sprich danach mit deiner Leitung; ihr entscheidet nach dem Schutzkonzept, ob und wie ihr die Eltern einbezieht.',
      },
    },
    // ── Vorschule: Unterwegs in unserem Ort ────────────────────────────────────────────────────────────────────────
    'K:town-and-country#stadt-oder-land': {
      title: 'Stadt oder Land: Was gibt es wo?',
      objective: 'Die Kinder unterscheiden, was es typisch in der Stadt gibt (Hochhaus, Taxi, Ampel) und typisch auf dem Land (Traktor, Kuh, Schaf, Huhn), und erzählen, wo sie wohnen.',
      routine: 'Legt zwei Tücher aus, ein graues für die Stadt und ein grünes für das Land, mit einem Foto darauf. Aus der Spielecke holt ihr Spielsachen: einen Traktor, eine Kuh, ein Schaf, ein Taxi, ein Hochhaus aus Bausteinen, eine Ampel. Die Kinder legen jedes Spielzeug auf das passende Tuch und sagen, warum. Dann erzählt jedes Kind, ob es eher in der Stadt oder auf dem Land wohnt und was es dort sieht.',
      note: {
        mistake: 'Die Kinder meinen, es gebe auf dem Land keine Autos oder in der Stadt keine Tiere. Wer in einem Dorf mit Ampel wohnt, legt die Ampel aufs Land. Manche kennen das Wort „Land“ nur als Staat.',
        words: 'Frag: „Wo siehst du eher eine Kuh, in der Stadt oder auf dem Land? Und ein Hochhaus?“ Sag: „Auf dem Land gibt es viele Felder und Tiere. In der Stadt wohnen viele Menschen eng zusammen.“',
        watch: 'Auf dem leichteren Blatt sind es vier Bilder, auf dem Blatt für alle fünf, auf dem schwereren sechs; nenne jedes Bild, bevor die Kinder ankreuzen. Gefragt ist, was typisch ist: Wenn ein Kind erklärt, dass es in seinem Dorf auch eine Ampel gibt, hat es recht; frag dann: „Wo gibt es mehr Ampeln?“ Beim Malen zählt jedes Bild vom eigenen Wohnort.',
      },
    },
    // ── Klasse 1: Hören und Schall ─────────────────────────────────────────────────────────────────────────────────
    '1:safe-sound-tests': {
      title: 'Sicher forschen mit Schall: unsere Forscherregeln',
      objective: 'Die Kinder unterscheiden sichere von unsicheren Arten, mit Schall zu forschen (Schutzbrille beim Gummiband, nichts ins Ohr stecken, Ohren zuhalten, wenn es zu laut ist, Scherben nicht anfassen), und spielen die sicheren vor.',
      routine: 'Bevor ihr mit Schall forscht, macht ihr ein Forscherregeln-Plakat. Du zeigst die Dinge der nächsten Stunden: Gummibänder, eine Trommel, eine Trillerpfeife, Gläser. Zu jedem spielt ein Kind vor, wie man sicher damit umgeht: Schutzbrille aufsetzen, sanft klopfen, die Pfeife weit weg vom Ohr, langsam gehen, ein Glas trägt die Lehrerin. Du malst zu jeder Regel ein Bildzeichen aufs Plakat.',
      note: {
        mistake: 'Kinder halten Regeln für Spielverderber und meinen, ein Gummiband könne nicht wehtun. Eine Perle im Ohr halten sie für einen Trick, um besser zu hören. Bei Scherben wollen sie selbst aufräumen, um zu helfen.',
        words: 'Sag: „Forscher passen auf sich und andere auf. Unsere Ohren und Augen brauchen wir noch lange.“ Frag bei jeder Karte: „Ist das sicher? Was könnte passieren?“',
        watch: 'Lies den Kasten und jede Karte vor. Auf dem leichteren Blatt kreisen die Kinder bei fünf Karten „sicher“ oder „nicht sicher“ ein (die Trillerpfeife neben dem Ohr ist nicht sicher). Auf dem Blatt für alle sind es vier Karten und zwei Bilder zum Einkreisen. Auf dem schwereren sind es vier Karten (wenn ein Glas kaputtgeht, sagt man es der Lehrerin) und vier Schritte eines sicheren Versuchs mit der Gummiband-Gitarre zum Nummerieren. Hängt das Plakat bei allen Schallversuchen auf.',
      },
    },
    '1:vibrations-make-sound': {
      title: 'Schall-Stationen: Was zittert?',
      objective: 'Die Kinder erforschen an Stationen, dass bei jedem Ton etwas zittert: das Lineal am Tisch, die Gummibänder auf der Schachtel, der Reis auf der Trommel und der Hals beim Summen.',
      routine: 'Ihr baut vier Stationen auf: Ein Lineal liegt halb über der Tischkante und wird angeschnippt, Gummibänder sind über eine Schachtel gespannt, auf einer Trommel liegen Reiskörner, und an der vierten Station summen die Kinder mit den Fingern am Hals. Jedes Paar geht von Station zu Station und sagt: „Ich spüre es“ oder „Ich sehe es“. Schutzbrille beim Gummiband, Reis nicht in den Mund.',
      note: {
        mistake: 'Kinder meinen, der Ton komme aus der Hand, die schnippt oder klopft. Wenn sie das Zittern nicht sehen, glauben sie, es gebe keins, obwohl sie es spüren. Beim Lineal drücken sie das Ende nicht fest auf den Tisch, und es klappert nur.',
        words: 'Sag: „Wenn ein Ton entsteht, zittert etwas ganz schnell hin und her. Das nennt man Schwingen.“ Frag: „Was hat gezittert? Hast du es gesehen, gespürt oder beides?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder an drei Stationen ein, ob sie das Zittern gespürt oder gesehen haben. Auf dem Blatt für alle malen sie dazu den Teil, der sich bewegt hat. Auf dem schwereren sind es vier Stationen mit der Trommel und der Satz „Der Ton kam, als … zitterte“. Beides kann richtig sein: Es zählt, was das Kind an der Station wirklich beobachtet hat. Beim Summen spüren die Kinder den Hals, sehen aber nichts.',
      },
    },
    '1:sound-moves-things': {
      title: 'Schall bringt Dinge in Bewegung',
      objective: 'Die Kinder beobachten, dass Schall Dinge bewegen kann, die man nicht berührt: Reis hüpft auf einer Trommel, wenn daneben ein Topf angeschlagen wird, das Wasser spritzt bei einer klingenden Stimmgabel, und die Hand spürt den Lautsprecher zittern.',
      routine: 'Im Sitzkreis machst du drei Versuche vor, die Kinder schauen genau hin. Du stellst eine Trommel mit Reis neben einen Topf und schlägst kräftig auf den Topf: Der Reis hüpft. Du schlägst eine Stimmgabel auf ein Kissen und hältst sie ins Wasser: Es spritzt. Ein leise gestellter Lautsprecher spielt Musik, jedes Kind legt kurz die Hand darauf. Stimmgabel nie an Zähne, Ohren oder Augen.',
      note: {
        mistake: 'Kinder meinen, der Tisch habe gewackelt, und nicht der Schall habe den Reis bewegt. Sie malen „vorher“ und „beim Ton“ gleich. Manche halten den Lautsprecher zu laut an das Ohr.',
        words: 'Sag: „Der Schall geht durch die Luft und bringt andere Dinge zum Zittern.“ Frag: „Was war vorher? Was ist beim Ton passiert? Hat jemand den Reis berührt?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder zwei Versuche vorher und beim Ton (Topf und Trommel, Stimmgabel im Wasser) und kreisen ein, was passiert ist. Auf dem Blatt für alle kommt die Hand auf dem Lautsprecher dazu. Auf dem schwereren sind es drei Versuche und der Satz „Der Ton hat … bewegt“. Erwartet: Der Reis hat sich bewegt, das Wasser hat sich bewegt, die Hand hat das Zittern gespürt; es zählt, was die Kinder gesehen haben.',
      },
    },
    '1:cup-telephone': {
      title: 'Versuche mit dem Bechertelefon',
      objective: 'Die Kinder bauen ein Bechertelefon, testen es mit gespannter Schnur, lockerer Schnur und einer Schnur, die einen Stuhl berührt, und finden heraus: Die Schnur muss gespannt sein und darf nichts berühren.',
      routine: 'Jedes Paar baut ein Bechertelefon: Ein Erwachsener hat in die Becherböden Löcher gestochen, die Kinder fädeln die Schnur ein und machen innen einen dicken Knoten um eine Büroklammer. Im Flur gehen die Partner auseinander, bis die Schnur gespannt ist, und flüstern sich ein Wort zu. Dann lassen sie die Schnur locker, dann legen sie sie über eine Stuhllehne. Nicht an der Schnur reißen.',
      note: {
        mistake: 'Kinder sprechen laut statt zu flüstern und hören das Wort durch die Luft. Sie lassen die Schnur durchhängen und meinen, das Telefon sei kaputt. Manche halten den Becher an den Mund, wenn sie hören sollen.',
        words: 'Sag: „Die Schnur zittert und trägt den Schall von Becher zu Becher.“ Frag: „Wann hast du das Flüstern gehört? Was habt ihr geändert, damit es besser geht?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder die Becher und die Schnur ein, die ihr benutzt habt, und bei zwei Versuchen, ob sie etwas gehört haben. Auf dem Blatt für alle malen sie dazu ihr Telefon. Auf dem schwereren sind es drei Versuche und ein Satz, was ihr geändert habt. Erwartet: gespannt gehört, locker nicht gehört, am Stuhl nicht oder viel leiser. Die Zeichnung des eigenen Telefons hat keine falsche Antwort.',
      },
    },
    '2:quiet-loud-sounds': {
      title: 'Laute und leise Töne',
      objective: 'Die Kinder sortieren leise und laute Geräusche und erklären, wozu sie gut sind: Leise Geräusche stören andere nicht und beruhigen, laute Geräusche machen aufmerksam und warnen vor Gefahr.',
      routine: 'Ihr spielt das Schlüssel-Spiel: Ein Schlüsselbund wird im Kreis weitergegeben, ohne dass er klirrt. Dann probiert ihr eine Lautstärke-Ampel aus: Grün ist Flüstern, Gelb ist Sprechen in der Gruppe, Rot ist Rufen auf dem Schulhof. Du zeigst eine Farbe, die Kinder sagen einen Satz in dieser Lautstärke. Zum Schluss hört ihr leise aufgenommene Geräusche (Schlaflied, Uhr, Sirene) und ordnet sie.',
      note: {
        mistake: 'Kinder halten laute Geräusche für schlecht und leise für gut. Dass ein Feueralarm laut sein muss, damit alle ihn hören, sagen sie erst nach dem Nachdenken. Die Schulklingel halten manche für leise, weil sie sie gewohnt sind.',
        words: 'Sag: „Leise sind wir, damit wir andere nicht stören. Laut ist ein Geräusch, damit es alle hören, auch bei Gefahr.“ Frag: „Warum ist der Feueralarm so laut? Warum flüsterst du in der Bücherei?“',
        watch: 'Lies den Kasten und die Karten vor. Auf dem leichteren Blatt kreisen die Kinder bei sechs Karten „leises Geräusch“ oder „lautes Geräusch“ ein. Auf dem Blatt für alle sind es vier Karten und zwei Fragen (das Schlaflied, damit das Baby einschläft). Auf dem schwereren sind es drei Karten, zwei Fragen und ein Satz, wann wir laut und wann leise sind. Spiel echte Sirenen und Alarme nur leise ab; manche Kinder erschrecken leicht.',
      },
    },
    // ── Klasse 1: Licht, Schatten und Spiegel ──────────────────────────────────────────────────────────────────────
    '1:see-with-light': {
      title: 'Guckkasten: Kann ich es sehen?',
      objective: 'Die Kinder schauen durch ein Loch in einen geschlossenen Kasten, öffnen dann eine Klappe und erklären: Wir sehen etwas nur, wenn Licht darauf fällt.',
      routine: 'Ihr baut Guckkästen: In einen Schuhkarton kommt ein kleines Spielzeug. In eine Seite stichst du ein Guckloch, in den Deckel schneidest du eine Klappe. Die Ränder des Deckels klebt ihr mit Klebeband ab, damit kein Licht hineinkommt. Jedes Kind schaut zuerst mit geschlossener Klappe durch das Loch, dann öffnet das Partnerkind die Klappe. Ihr sprecht darüber, was sich geändert hat.',
      note: {
        mistake: 'Kinder meinen, die Augen könnten im Dunkeln etwas sehen, wenn man sich nur lange genug anstrengt. Sie sagen, sie hätten das Spielzeug gesehen, weil sie wissen, dass es darin ist. Durch Ritzen im Deckel kommt Licht herein, und dann stimmt der Versuch nicht.',
        words: 'Sag: „Ohne Licht sehen wir nichts. Das Licht fällt auf das Spielzeug und kommt dann in unser Auge.“ Frag: „Was hast du gesehen, als die Klappe zu war? Und als sie offen war?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder bei „Klappe zu“ und „Klappe auf“ ein, ob sie etwas gesehen haben. Auf dem Blatt für alle malen sie dazu, was sie durch das Loch gesehen haben. Auf dem schwereren schreiben sie den Satz zu Ende: „Ich konnte das Spielzeug sehen, wenn …“. Erwartet: Klappe zu nicht gesehen, Klappe auf gesehen. Sieht ein Kind bei geschlossener Klappe etwas, prüft gemeinsam, wo Licht hineinkommt.',
      },
    },
    '1:mirrors-bounce-light': {
      title: 'Spiegel lenken das Licht um',
      objective: 'Die Kinder lenken mit einem Spiegel das Licht einer Taschenlampe auf einen Stern an der Wand und erkennen, dass ein Spiegel das Licht in eine neue Richtung schickt.',
      routine: 'An die Wand klebst du Papiersterne in verschiedenen Höhen. Jedes Paar hat eine Taschenlampe und einen kleinen Spiegel aus Kunststoff. Ein Kind hält die Lampe fest, das andere dreht den Spiegel so lange, bis der Lichtfleck den Stern trifft. Dann wechseln sie. Zum Schluss versucht ihr es mit zwei Spiegeln über Eck. Regel: Licht nie in die Augen leuchten, nur Spiegel, die nicht zerbrechen.',
      note: {
        mistake: 'Kinder drehen die Taschenlampe statt des Spiegels. Sie meinen, der Spiegel mache selbst Licht. Steht der Spiegel gerade, wundern sie sich, dass das Licht zur Lampe zurückkommt.',
        words: 'Sag: „Licht geht geradeaus, bis es auf etwas trifft. Der Spiegel schickt es in eine neue Richtung.“ Frag: „Wie musst du den Spiegel drehen, damit das Licht nach oben geht?“',
        watch: 'Auf dem leichteren Blatt fahren die Kinder den Weg des Lichts von der Taschenlampe über den Spiegel zum Stern nach und malen jeden Stern aus, den ihr echtes Licht getroffen hat. Auf dem Blatt für alle kreisen sie in jedem Raum den einen von drei Spiegeln ein, der richtig gedreht ist. Auf dem schwereren zeichnen sie den Weg mit Pfeilen über zwei Spiegel. Prüft jeden strittigen Raum mit einem echten Spiegel. Jeder Pfeil zeigt in die Richtung, in die das Licht geht.',
      },
    },
    '1:shadow-through-day': {
      title: 'Der Schatten im Laufe des Tages',
      objective: 'Die Kinder zeichnen den Schatten eines Stabs morgens, gegen Mittag und nachmittags nach und finden heraus: Der Schatten wandert, weil die Sonne von Osten nach Westen zu wandern scheint, und er ist gegen Mittag am kürzesten, weil die Sonne dann am höchsten steht.',
      routine: 'An einem sonnigen Tag steckt ihr auf dem Schulhof einen Stab in einen Eimer mit Sand. Am Morgen umfährt ein Kind den Schatten mit Kreide und schreibt die Uhrzeit dazu, gegen Mittag und am Nachmittag noch einmal. Ihr stellt euch so hin, dass ihr nach Süden schaut: Osten ist links, Westen rechts. Wo stand die Sonne jedes Mal? Nie direkt in die Sonne schauen.',
      note: {
        mistake: 'Kinder meinen, der Schatten bleibe immer gleich, oder er zeige zur Sonne hin. Sie glauben, die Sonne bewege sich wirklich um die Erde. Mittag halten sie für 12 Uhr; in der Sommerzeit steht die Sonne bei uns erst gegen halb zwei am höchsten.',
        words: 'Sag: „Der Schatten liegt immer auf der Seite, die der Sonne gegenüberliegt.“ Frag: „Wann war der Schatten am kürzesten? Wo stand die Sonne da?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder in drei Bilder den Schatten des Stabs und kreisen ein, wann er am kürzesten war. Auf dem Blatt für alle malen sie zu jeder Zeit auch die Sonne. Auf dem schwereren schreiben sie dazu: Die Sonne scheint von Osten nach Westen zu wandern. Achte darauf, dass der Schatten morgens nach Westen und nachmittags nach Osten zeigt. Die Kreidelinien sind die Probe für jedes Blatt. Wo die Sonne steht, zeigen die Kinder mit dem ausgestreckten Arm; niemand schaut in die Sonne.',
      },
    },
    '1:light-messages': {
      title: 'Nachrichten mit Licht senden',
      objective: 'Die Kinder denken sich mit einem Partnerkind einen Blink-Code aus (ja, nein, komm her), senden Nachrichten durch den verdunkelten Raum und verändern ihr Signal, bis es jedes Mal verstanden wird.',
      routine: 'Ihr verdunkelt die Klasse. Jedes Paar hat eine Taschenlampe und denkt sich aus, wie „ja“, „nein“ und „komm her“ blinken: einmal kurz, zweimal kurz, einmal lang? Dann geht ein Kind auf die andere Seite des Raums, das andere sendet, ein Kind liest. Stimmt die Nachricht? Wenn nicht, ändert das Paar sein Signal: langsamer blinken, Pausen machen. Die Lampe zeigt nie in die Augen.',
      note: {
        mistake: 'Kinder blinken zu schnell, und die Blinker verschwimmen. Sie haben den Code nicht genau abgesprochen und lesen etwas anderes. Manche meinen, eine falsch gelesene Nachricht sei ein Fehler des Lesers.',
        words: 'Sag: „Ein Code ist eine Abmachung: Beide müssen wissen, was jedes Zeichen heißt.“ Frag: „Hat dein Partnerkind gelesen, was du gesendet hast? Was ändert ihr, damit es besser klappt?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder ihren Code für ja und nein, ihre Signallampe und kreisen bei zwei Nachrichten ein, was gesendet und gelesen wurde und ob es stimmt. Auf dem Blatt für alle kommt „komm her“ dazu. Auf dem schwereren sind es drei Nachrichten und ein Satz, was ihr geändert habt. Es gibt keinen falschen Code; „Stimmt es?“ heißt ja, wenn gesendet und gelesen gleich sind. Die Lampe zeigt auf die Wand neben dem Partnerkind, nie in seine Augen.',
      },
    },
    '1:light-inventions': {
      title: 'Lampen und andere Licht-Erfindungen',
      objective: 'Die Kinder sagen, wie Licht-Erfindungen den Menschen helfen: Die Leselampe lässt abends lesen, die Taschenlampe leuchtet ohne Steckdose, der Leuchtturm warnt Schiffe, der Rückstrahler macht das Fahrrad sichtbar, Ampel und Blaulicht geben Zeichen.',
      routine: 'Du zündest eine Kerze in einem Glas an und stellst eine Taschenlampe daneben. Die Kinder vergleichen: Was ist heller? Was kann ich mitnehmen? Was geht bei Wind aus? Dann macht ihr einen Licht-Rundgang durch die Schule und sucht Lichter mit einer Aufgabe: das grüne Notausgangsschild, die Lampe im Flur, die Ampel vor der Schule. Die Kerze löschst du selbst; Kinder fassen sie nicht an.',
      note: {
        mistake: 'Kinder meinen, Licht sei nur zum Sehen da, und übersehen Lichter, die Zeichen geben. Den Rückstrahler halten sie für eine kleine Lampe. Das Blaulicht halten manche für Schmuck am Feuerwehrauto.',
        words: 'Sag: „Früher hatten die Menschen nur Feuer und Kerzen. Heute helfen uns viele Erfindungen beim Sehen und geben Zeichen.“ Frag: „Wem hilft dieses Licht? Wie?“',
        watch: 'Lies den Kasten und die Fragen vor. Auf dem leichteren Blatt kreuzen die Kinder bei drei Fragen die beste Antwort an (das Blaulicht zeigt, dass Autos Platz machen müssen; die Taschenlampe leuchtet ohne Steckdose). Auf dem Blatt für alle kreuzen sie bei fünf Erfindungen an, wie sie helfen. Auf dem schwereren sind es drei Erfindungen und ein Satz, wie eine davon hilft. Jeder Satz, der den Nutzen nennt, zählt.',
      },
    },
    // ── Klasse 1: Sonne, Mond und Sterne ───────────────────────────────────────────────────────────────────────────
    '1:sun-earth-moon': {
      title: 'Sonne, Erde und Mond',
      objective: 'Die Kinder ordnen Aussagen der Sonne, der Erde oder dem Mond zu (ein Stern, ein Planet, voller Krater) und legen Mondbilder in die Reihenfolge, in der der helle Teil wächst und schrumpft.',
      routine: 'Drei Kinder spielen Sonne, Erde und Mond: Die Sonne hält einen großen gelben Ball, die Erde einen Globus, der Mond eine kleine graue Kugel. Du liest Sätze vor: „Ich mache mein eigenes Licht.“ „Auf mir gibt es große Meere.“ Die Klasse zeigt auf das richtige Kind. Dann dreht sich die Erde langsam um sich selbst, und der Mond geht um die Erde herum.',
      note: {
        mistake: 'Kinder meinen, der Mond leuchte selbst, und die Sonne sei kein Stern, weil sie so groß ist. Die Erde halten sie für das Größte der drei. Beim Mond glauben sie, er ändere wirklich seine Form.',
        words: 'Sag: „Die Sonne ist ein Stern. Sie macht Licht und Wärme. Der Mond hat kein eigenes Licht; die Sonne scheint auf ihn.“ Frag: „Wer bin ich? Woran erkennst du es?“',
        watch: 'Sonne, Erde und Mond: auf dem leichteren Blatt sechs Sätze, auf dem Blatt für alle acht, auf dem schwereren zehn; lies sie vor, wo ein Kind noch nicht liest. Richtig: voller Krater, um einen Planeten herum, Form sieht anders aus, am kleinsten: Mond; Meere, Luft zum Atmen, Planet, Tag und Nacht: Erde; eigenes Licht, Stern, am größten, am heißesten: Sonne. Bei den Mondphasen zeigt der Keil, ob der Mond zu- oder abnimmt; die Kinder schreiben 1 bis 5.',
      },
    },
    '1:day-night-sky': {
      title: 'Himmel am Tag und in der Nacht',
      objective: 'Die Kinder vergleichen den Himmel am Tag und in der Nacht und erklären, dass die Sterne immer am Himmel sind, wir sie aber nur nachts sehen, weil die helle Sonne sie am Tag überstrahlt.',
      routine: 'Ihr verdunkelt die Klasse und legt eine kleine Taschenlampe als Stern auf den Schrank: Alle sehen sie gut. Dann schaltest du das helle Deckenlicht an, das ist die Sonne: Der kleine Stern ist kaum noch zu sehen, obwohl er weiter leuchtet. Die Kinder erklären, was passiert ist. Erzähl dazu, dass man den Mond manchmal auch am Tag sieht.',
      note: {
        mistake: 'Kinder meinen, die Sterne gingen am Tag weg oder würden ausgeschaltet. Den Mond malen sie nur in die Nacht, die Sonne manchmal auch in die Nacht. Viele halten die Sonne nicht für einen Stern.',
        words: 'Sag: „Die Sterne sind immer da. Am Tag ist die Sonne so hell, dass wir sie nicht sehen.“ Frag: „Was hast du schon am Tag am Himmel gesehen? Und in der Nacht?“',
        watch: 'Auf dem leichteren Blatt helfen Bilder (Sonne, Mond, Sterne), die Kinder malen den Himmel am Tag und in der Nacht. Auf dem Blatt für alle malen sie ohne Hilfe. Auf dem schwereren schreiben sie dazu: „Am Tag sind die Sterne auch da, aber …“. Den Mond am Tag lässt du gelten. Regel: Nie direkt in die Sonne schauen, auch nicht mit Sonnenbrille.',
      },
    },
    '1:moon-journal': {
      title: 'Mein Mond-Tagebuch',
      objective: 'Die Kinder beobachten einen Monat lang den Mond, malen jedes Mal den hellen Teil und entdecken, dass sich die Formen in einer Reihenfolge wiederholen, die man vorhersagen kann.',
      routine: 'In der Klasse übt ihr zuerst mit Mondkarten: Du zeigst eine Form, die Kinder malen den hellen Teil in einen leeren Kreis. Dann hängt ihr einen großen Monatskalender ans Fenster. Wer am Abend den Mond gesehen hat, malt am nächsten Morgen seine Form in das Kästchen des Tages. Schick einen Elternbrief mit: Die Kinder beobachten den Mond mit den Eltern, nicht allein draußen.',
      note: {
        mistake: 'Kinder malen den ganzen Mond aus, auch den dunklen Teil, oder sie malen eine Banane statt einer Sichel. Wenn sie ihn nicht sehen, meinen sie, er sei weg; oft ist er nur noch nicht aufgegangen oder hinter Wolken.',
        words: 'Sag: „Male nur den hellen Teil aus, so wie du ihn siehst.“ Frag: „Wird der helle Teil größer oder kleiner? Wie sieht der Mond wohl in drei Tagen aus?“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder alle paar Tage das Datum auf, malen den Mond und kreisen „bewölkt“ oder „nicht am Himmel“ ein. Auf dem Blatt für alle ist es ein Kalender von 1 bis 31 mit X für Wolken und Strich für „nicht am Himmel“. Auf dem schwereren malen sie dazu eine Vermutung für die nächste Form und prüfen sie. Es gibt keine falsche Beobachtung. Lücken sind normal: Wer an einem Abend nicht schauen konnte, lässt das Kästchen leer.',
      },
    },
    '1:daylight-hours': {
      title: 'Wie lang ist der Tag?',
      objective: 'Die Kinder malen Säulen für die Stunden Tageslicht am 21. jedes Monats von September an und finden heraus, dass die Tage im Dezember am kürzesten sind und danach wieder länger werden.',
      routine: 'Jedes Kind baut mit 24 Steckwürfeln einen Tag: gelbe Würfel für die hellen Stunden, blaue für die dunklen. Ihr baut zuerst den 21. September mit 12 gelben Würfeln, dann den 21. Dezember mit 8 gelben. Stellt die Türme nebeneinander: Wie viele helle Stunden fehlen im Dezember? Schaut in den nächsten Wochen am Nachmittag aus dem Fenster: Wann wird es dunkel?',
      note: {
        mistake: 'Kinder meinen, im Winter sei der Tag kürzer, weil er weniger Stunden hat; der Tag hat immer 24 Stunden, nur die hellen werden weniger. Beim Malen zählen sie die Linien statt der Stunden. Bei gleichen Monaten kreisen sie nur einen ein.',
        words: 'Sag: „Jeder Tag hat 24 Stunden. Im Winter sind weniger davon hell.“ Frag: „In welchem Monat ist die Säule am kürzesten? Was glaubst du: Wird der Tag im April länger oder kürzer?“',
        watch: 'Die Zahlen stehen auf dem Blatt (am 21., Mitte Deutschlands, gerundet): September 12, Oktober 10, November 9, Dezember 8, Januar 9. Auf dem leichteren Blatt malen die Kinder vier Säulen, auf dem Blatt für alle fünf und schreiben die Zahlen dazu, auf dem schwereren zeichnen sie gestrichelt eine Vermutung für April (wirklich sind es etwa 14 Stunden). Der Dezember hat den kürzesten Tag. Im Norden Deutschlands sind die Wintertage etwas kürzer, im Süden etwas länger.',
      },
    },
    '1:models-of-the-sky': {
      title: 'Modelle vom Himmel',
      objective: 'Die Kinder lernen, was Himmelsmodelle zeigen können und was nicht: Ein Globus lässt sich halten und drehen, eine Taschenlampe und ein Ball stehen für Sonne und Mond, aber ein Modell zeigt nicht die echte Größe und Entfernung.',
      routine: 'Ihr baut ein Modell im Flur: Ein Globus von 30 Zentimetern ist die Erde. Dann sucht ihr einen Ball, der als Mond passt: ein Tennisball. Wie weit ist der Mond weg? Ein Kind geht mit dem Tennisball neun Meter den Flur entlang. Erzähl, dass die Sonne in diesem Modell ein Ball größer als ein Haus wäre, mehrere Kilometer weit weg. Kein Modell zeigt alles.',
      note: {
        mistake: 'Kinder meinen, der Globus sei so groß wie die echte Erde, nur weiter weg. Sie halten das Modell für die Sache selbst. Manche denken, der Mond sei gleich neben der Erde, weil er im Bilderbuch so gemalt ist.',
        words: 'Sag: „Ein Modell zeigt etwas Echtes kleiner oder einfacher. Darum kann es nicht alles zeigen.“ Frag: „Was kann dieses Modell zeigen? Was kann es nicht zeigen?“',
        watch: 'Lies den Kasten und die Fragen vor. Auf dem leichteren Blatt kreuzen die Kinder bei drei Fragen die beste Antwort an (der Globus lässt sich halten und drehen; ein Papiermond zeigt nicht, wie weit weg der Mond ist; die Taschenlampe steht für die Sonne). Auf dem Blatt für alle sind es vier Fragen. Auf dem schwereren sind es drei Fragen, und die Kinder malen ein eigenes Modell und schreiben, was es nicht zeigen kann; jede Grenze, die stimmt, zählt.',
      },
    },
    // ── Klasse 1: Winterzeit ───────────────────────────────────────────────────────────────────────────────────────
    '1:advent-nikolaus': {
      title: 'Advent, Nikolaus und Weihnachten',
      objective: 'Die Kinder bringen die Tage im Dezember in die richtige Reihenfolge (1. Advent, Nikolaus am 6. Dezember, 3. Advent, Heiligabend am 24., 1. Weihnachtstag am 25.) und ordnen Bräuche ihrem Fest zu.',
      routine: 'Ihr legt einen Dezemberkalender aus 25 Papptafeln auf den Boden. Die Kinder stellen an die richtigen Tage: eine Kerze für jeden Adventssonntag, einen geputzten Stiefel für den 6. Dezember, einen Stern für den 24. Dann holt jedes Kind aus einem Korb einen Gegenstand (Adventskranz-Kerze, Kalendertürchen, Stiefel, Geschenkband, Krippenfigur) und legt ihn zu seinem Fest. Echte Kerzen zündet nur ein Erwachsener an.',
      note: {
        mistake: 'Kinder meinen, der Nikolaus und das Christkind oder der Weihnachtsmann seien dasselbe. Sie halten Advent für einen einzigen Tag. Den 1. Weihnachtstag setzen sie vor Heiligabend, weil „erster“ nach Anfang klingt.',
        words: 'Sag: „Advent heißt: Wir warten auf Weihnachten. An jedem Adventssonntag brennt eine Kerze mehr.“ Frag: „Was kommt zuerst? Zu welchem Fest gehört der Stiefel?“',
        watch: 'Auf dem leichteren Blatt nummerieren die Kinder drei Tage (1. Advent, Nikolaus, Heiligabend) und verbinden drei Bräuche. Auf dem Blatt für alle sind es fünf Tage und fünf Bräuche. Auf dem schwereren schreiben sie dazu, wie ihre Familie einen der Tage verbringt; jeder Satz zählt. Nicht jede Familie feiert Weihnachten: Ein Kind darf auch von einem anderen Fest im Winter erzählen. In manchen Familien bringt das Christkind die Geschenke, in anderen der Weihnachtsmann; beides ist richtig.',
      },
    },
    '1:winter-birds': {
      title: 'Vögel am Futterhaus',
      objective: 'Die Kinder bestimmen mit einem Vogel-Schlüssel Amsel, Blaumeise, Spatz und Rotkehlchen, wählen gutes Winterfutter und führen eine Strichliste, welche Vögel ans Futterhaus kommen.',
      routine: 'Ihr hängt ein Futterhaus mit Sonnenblumenkernen vor ein Fenster, das ihr gut seht. In der Klasse zeigst du große Fotos der vier Vögel; die Kinder beschreiben, woran man sie erkennt: die blaue Kappe, die orangerote Brust, ganz schwarz mit gelbem Schnabel. Dann beobachtet ihr zehn Minuten leise vom Fenster aus, ein Kind zeigt auf den Vogel, die anderen machen Striche. Futterhaus regelmäßig sauber machen.',
      note: {
        mistake: 'Kinder halten jeden kleinen braunen Vogel für einen Spatz und jeden schwarzen für eine Krähe. Sie meinen, Brot und Kekse seien gutes Vogelfutter. Beim Zählen machen sie für denselben Vogel mehrere Striche, wenn er wiederkommt.',
        words: 'Sag: „Brot, Kekse und Kuchen machen Vögel krank. Gut sind Körner und Kerne.“ Frag: „Welche Farbe hat die Kappe? Welche Farbe hat die Brust?“',
        watch: 'Lies auf dem leichteren Blatt die Rätsel vor: Dort sind es drei Vögel (Spatz, Blaumeise, Rotkehlchen) und die Frage nach dem Winterfutter: nur die Sonnenblumenkerne. Auf dem Blatt für alle kommt die Amsel dazu und die Strichliste. Auf dem schwereren schreiben die Kinder, welcher Vogel am häufigsten kam. Jede Zählung ist richtig. Das Amselweibchen ist braun; der Spatz mit schwarzer Kehle ist das Männchen.',
      },
    },
    '1:animal-tracks': {
      title: 'Spuren im Schnee',
      objective: 'Die Kinder ordnen Spuren den Tieren zu (Hase, Eichhörnchen, Krähe, Reh, Fuchs, Hund) und erzählen, wohin ein Tier wohl wollte.',
      routine: 'Ihr macht Spuren selbst: In eine flache Kiste mit feuchtem Sand oder frischem Schnee drücken die Kinder Spurstempel oder Gegenstände (zwei Finger als Rehhufe, eine Gabel mit drei Zinken für den Vogel). Ein Kind hoppelt mit den Händen wie ein Hase: Die großen Hinterfüße landen vor den Vorderpfoten. Wenn Schnee liegt, sucht ihr auf dem Schulhof echte Spuren und fotografiert sie neben einem Lineal.',
      note: {
        mistake: 'Kinder meinen, die großen Abdrücke vorn beim Hasen seien die Vorderpfoten. Fuchs und Hund verwechseln sie, weil die Pfoten ähnlich sind. Die Vogelspur halten sie für einen Ast.',
        words: 'Sag: „Der Fuchs setzt die Pfoten in eine gerade Reihe. Der Hund läuft hin und her. Das Reh hat Hufe aus zwei Teilen.“ Frag: „Wer ist hier gelaufen? Wohin wollte es?“',
        watch: 'Auf dem leichteren Blatt sind es vier Spuren (Hase, Eichhörnchen, Krähe, Reh), und die Kinder malen eine Spur vom Schulhof. Auf dem Blatt für alle sind es sechs mit Fuchs und Hund. Auf dem schwereren sind es sechs, und sie schreiben, wohin ein Tier wohl wollte; jede passende Vermutung zählt. Die Spuren stehen auf jedem Blatt an anderer Stelle: Prüfe mit dem Lösungsteil. Das Eichhörnchen hüpft mit den Füßen nebeneinander.',
      },
    },
    '1:weather': {
      title: 'Wettersymbole: Wetterwörter und Wetterbericht',
      objective: 'Die Kinder schreiben zu jedem Wettersymbol das Wort (Sonne, Wolke, Regen, Gewitter, Schnee, Regenbogen) und lesen einen Wetterbericht für eine Woche.',
      routine: 'Jeden Morgen schaut ein Wetterkind aus dem Fenster und hängt ein Symbol an die Wetterwand. Am Montag zeigst du den Wetterbericht aus der Zeitung oder vom Radio und fragt: Was meint die Sonne mit Wolke? Ihr spielt Wetter mit dem Körper: Sonne (Arme rund), Regen (Finger trommeln), Gewitter (stampfen), Schnee (Hände rieseln). Am Freitag vergleicht ihr Vorhersage und echtes Wetter.',
      note: {
        mistake: 'Kinder schreiben „Wolken“ statt „Wolke“ und finden dann die Kästchen zu kurz. Beim Wetterbericht kreisen sie den Tag daneben ein, weil sie in der Zeile verrutschen. Den Regenbogen halten manche für ein Wetter, das man vorhersagen kann wie Regen.',
        words: 'Sag: „Das Wetter ist, wie die Luft draußen heute ist. Der Wetterbericht sagt, wie es wahrscheinlich wird.“ Frag: „Zähl die Kästchen: Wie viele Buchstaben hat das Wort?“',
        watch: 'Beim Schreiben passt jedes Wort genau in seine Kästchen. Beim Wetterbericht prüfe, ob unter dem eingekreisten Tag das Symbol der Frage steht. Wer den Tag daneben einkreist, fährt mit dem Finger vom Symbol gerade nach unten.',
      },
    },
    // ── Klasse 1: Gefühle, Freunde und Hilfe holen ─────────────────────────────────────────────────────────────────
    '1:big-feelings-and-stress': {
      title: 'Wut und Stress: Was mir hilft',
      objective: 'Die Kinder beruhigen ein großes Gefühl, bevor sie handeln (stehen bleiben, langsam atmen, bis fünf zählen, dann nachdenken), unterscheiden schöne Aufregung von schwerem Kummer und wissen, dass sie Kummer einem Erwachsenen sagen.',
      routine: 'Ihr übt die Stopp-Atmung: Jedes Kind hält einen Finger hoch wie eine Kerze und pustet sie langsam aus, fünfmal, während alle leise bis fünf zählen. Dann spielt ihr Körperbilder: Wie fühlt sich Aufregung vor dem Geburtstag an? (Kribbeln, Hüpfen.) Wie fühlt sich Kummer an? (Schwer, Schultern hängen.) Die Kinder zeigen es, ohne zu sprechen. Zum Schluss sagst du, wer in der Schule zuhört.',
      note: {
        mistake: 'Kinder halten jede Aufregung für etwas Schlechtes. Kummer verstecken sie, weil sie meinen, Weinen sei peinlich. Bauchweh und schlechter Schlaf erkennen sie nicht als Zeichen von Kummer.',
        words: 'Sag: „Wenn ein Gefühl ganz groß ist, kann man schlecht denken. Bleib stehen, atme langsam und zähle bis fünf.“ Frag: „Kribbelt es schön im Bauch, oder fühlt es sich schwer an? Wem kannst du es sagen?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Karten „schöne Aufregung“ oder „schwerer Kummer“ ein. Auf dem Blatt für alle sind es zwei Karten und zwei Aufgaben (langsam atmen und bis fünf zählen). Auf dem schwereren sind es drei Karten, zwei Aufgaben (Nina sagt einem vertrauten Erwachsenen, wie es ihr geht) und ein eigener Satz. Ein Kind, dessen Haustier gestorben ist oder dessen Freund weggezogen ist, kann diese Karten schwer finden: Sprich es vorher an.',
      },
    },
    '1:make-friends-solve-conflicts': {
      title: 'Freunde finden und Streit lösen',
      objective: 'Die Kinder unterscheiden, was einer Freundschaft guttut (Hallo sagen, fragen, ob man mitspielen darf, teilen, sich abwechseln, zuhören, helfen, sich entschuldigen) und was ihr schadet, und wählen einen fairen Weg, einen Streit zu lösen.',
      routine: 'Zwei Handpuppen wollen beide die rote Schaufel. Du spielst den Streit vor und hältst an: „Was können sie tun?“ Die Kinder schlagen Wege vor, die Puppen probieren jeden aus: abwechseln mit einer Sanduhr, teilen, darüber reden, erst das eine Spiel, dann das andere. Danach üben Paare, wie man fragt: „Darf ich mitspielen?“ Hängt die fairen Wege als Bildkarten in die Streitschlichter-Ecke.',
      note: {
        mistake: 'Kinder meinen, wer zuerst da war, dürfe alles behalten. Eine Entschuldigung halten sie für Verlieren. Beim Streit holen sie sofort einen Erwachsenen, auch wenn sie es selbst lösen könnten, oder nie, auch wenn jemand verletzt ist.',
        words: 'Sag: „Ein fairer Weg ist einer, bei dem beide zufrieden sein können.“ Frag: „Wie fühlt sich das andere Kind? Was könnt ihr beide tun?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Karten ein, ob es der Freundschaft guttut oder schadet. Auf dem Blatt für alle sind es zwei Karten und zwei faire Wege (erst malt das eine Kind, dann das andere; jetzt rutscht Eva, beim nächsten Mal Tom). Auf dem schwereren kommt Ben dazu, der seinen Ärger in Worte fasst, und ein eigener Satz. Achte darauf, dass kein echtes Kind der Klasse in den Beispielen erkannt wird.',
      },
    },
    '1:teasing-or-bullying': {
      title: 'Spaß, Ärgern oder Mobbing?',
      objective: 'Die Kinder unterscheiden Spaß (alle lachen), Ärgern (es tut weh, also aufhören und entschuldigen) und Mobbing (absichtlich gemein, immer wieder), sagen, wie Mobbing dem Kind schadet, und wissen, dass sie es einem Erwachsenen sagen.',
      routine: 'Ihr baut eine Gefühls-Ampel aus drei Reifen: grün für Spaß, gelb für Ärgern, rot für Mobbing. Du liest kurze Szenen vor („Alle lachen über den lustigen Hut von Lea, auch Lea.“ „Jeden Tag nimmt Tom Mia die Mütze weg.“), die Kinder stellen sich in den passenden Reifen und sagen, warum. Wichtig: Ob es wehtut, entscheidet das Kind, das es erlebt. Zum Schluss sagt ihr: „Hilfe holen ist kein Petzen.“',
      note: {
        mistake: 'Kinder nennen jeden Streit Mobbing. Ärgern halten sie für harmlos, wenn es „nur Spaß“ war. Einem Erwachsenen von Mobbing zu erzählen halten sie für Petzen.',
        words: 'Sag: „Mobbing ist absichtlich gemein, immer wieder, und das Kind kann es nicht allein beenden.“ Frag: „Lachen alle? Passiert es immer wieder? Was kannst du tun?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Karten „Spaß“, „Ärgern“ oder „Mobbing“ ein. Auf dem Blatt für alle sind es drei Karten und eine Frage (Max zum Spielen holen und einem Erwachsenen Bescheid sagen). Auf dem schwereren sind es zwei Karten (Nils hört auf, als Ida es nicht lustig findet: Ärgern), zwei Fragen (das Kind einladen; das gemobbte Kind fühlt sich traurig, ängstlich und allein) und ein eigener Satz. Erzählt ein Kind von echtem Mobbing, kümmere dich darum noch heute.',
      },
    },
    '1:safe-or-unsafe-stay-away': {
      title: 'Sicher oder gefährlich? Stopp, weggehen, Bescheid sagen',
      objective: 'Die Kinder unterscheiden sichere Orte (Erwachsene passen auf, es gibt Regeln) von gefährlichen (tiefes Wasser ohne Erwachsene, ein kochender Topf, herumliegende Tabletten, ein leeres Haus) und wissen, was sie tun, wenn sie etwas Gefährliches finden.',
      routine: 'Ihr übt die Regel mit dem Körper: Stopp! (Hand hoch), nicht anfassen (Hände hinter den Rücken), weggehen (drei Schritte zurück), Bescheid sagen (zur Lehrerin gehen). Dann liegt auf einem Tisch ein Tuch, darunter ein Bild von einem Feuerzeug, Tabletten oder Glasscherben. Ein Kind hebt das Tuch und macht die vier Schritte. Zeige nur Bilder, keine echten gefährlichen Dinge.',
      note: {
        mistake: 'Kinder meinen, bunte Tabletten seien Bonbons, oder sie wollen gefundene Dinge zur Lehrerin tragen. Ein leeres Haus halten sie für einen guten Spielplatz. Sie glauben, ein Ort sei sicher, nur weil sie ihn kennen.',
        words: 'Sag: „Stopp. Nicht anfassen. Weggehen. Einem Erwachsenen Bescheid sagen. Auch wenn du es nur bringen willst: nicht anfassen.“ Frag: „Passt hier ein Erwachsener auf? Was könnte passieren?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Orten „sicher“ oder „gefährlich“ ein. Auf dem Blatt für alle sind es drei Orte und die vier Schritte zum Nummerieren. Auf dem schwereren sind es drei Orte (die Bücherei mit der Bibliothekarin ist sicher), eine Frage zu bunten Tabletten in der Schublade eines Freundes und ein eigener Satz. Ein Kind, das von gefährlichen Dingen zu Hause erzählt, sprichst du allein an.',
      },
    },
    '1:medicine-safety': {
      title: 'Medikamente nur von Erwachsenen',
      objective: 'Die Kinder unterscheiden Medikamente ohne Rezept von solchen, die die Ärztin aufschreibt, nehmen Medikamente nur von den Eltern oder einer vertrauten erwachsenen Person, und halten sich von Alkohol, Zigaretten und Putzmitteln fern.',
      routine: 'Du zeigst leere, saubere Packungen: Halstabletten, ein Hustensaft, eine Packung mit Apotheken-Etikett und Namen, ein Asthmaspray, dazu eine leere Putzmittelflasche. Die Kinder ordnen: Gibt es das im Regal? Hat die Ärztin es aufgeschrieben? Dann zeigst du, wie ähnlich manche Tabletten und Bonbons aussehen (nur auf Fotos). Regel: Medikamente nur aus der Hand von Eltern oder Ärztin, und nur die eigenen.',
      note: {
        mistake: 'Kinder meinen, ein Medikament, das der Schwester hilft, helfe auch ihnen. Hustensaft halten sie für Saft. Sie glauben, ein Medikament ohne Rezept sei ungefährlich und dürfe allein genommen werden.',
        words: 'Sag: „Das Rezept schreibt die Ärztin für ein Kind auf. Die Apotheke gibt das Medikament heraus. Es gehört nur diesem Kind.“ Frag: „Wer darf dir ein Medikament geben?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt ordnen die Kinder zwei Medikamente nach „ohne Rezept“ oder „mit Rezept“ und kreisen bei zwei Karten „sicher“ oder „nicht sicher“ ein. Auf dem Blatt für alle sind es je drei Karten. Auf dem schwereren sind es je drei (das Erkältungsbad aus dem Supermarkt gibt es ohne Rezept; aus einem Zimmer gehen, in dem geraucht wird, ist sicher) und ein eigener Satz. Kinder mit Asthmaspray oder Notfallmedikament werden nicht vorgeführt.',
      },
    },
    '1:grown-ups-phone-number': {
      title: 'Meine Notfallkarte: die Nummer meiner Eltern',
      objective: 'Die Kinder erkennen eine Telefonnummer mit Vorwahl und Rufnummer, lernen eine Nummer ihrer Eltern oder der Erwachsenen, bei denen sie leben, auswendig und wissen, wem sie sie sagen dürfen: einer Polizistin, der Lehrerin oder einer Verkäuferin, die sie selbst um Hilfe bitten; nie einem Fremden, der sie anspricht, und nie im Internet.',
      routine: 'Ihr übt mit einem Spieltelefon und einer Beispielnummer an der Tafel: zuerst die Vorwahl, dann die Rufnummer, in Päckchen gesprochen, wie ein Rap. Dann spielst du Situationen vor: Ein Kind hat sich im Kaufhaus verlaufen und geht zur Kasse. Ein Fenster im Tablet-Spiel fragt nach der Nummer. Die Kinder zeigen Daumen hoch oder runter. Die Karte geht nach Hause, die Eltern füllen sie aus.',
      note: {
        mistake: 'Kinder halten jede lange Zahl für eine Telefonnummer, auch eine Hausnummer mit Postleitzahl. Sie meinen, sie müssten jedem Erwachsenen die Nummer sagen, der freundlich fragt. Die Vorwahl lassen sie weg.',
        words: 'Sag: „Eine Telefonnummer hat eine Vorwahl und eine Rufnummer. Die Nummer deiner Familie sagst du Menschen, die dir helfen sollen: der Polizei, deiner Lehrerin, einer Verkäuferin, die du selbst um Hilfe bittest. Fragt dich ein Fremder danach, sagst du sie nicht.“ Frag: „Wem darfst du sie sagen?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt finden die Kinder die Telefonnummer von Tante Rosa unter anderen Zahlen. Auf dem Blatt für alle kreisen sie bei drei Situationen ein, ob sie die Nummer sagen dürfen. Auf dem schwereren sind es vier Situationen (der Lehrerin für das Schulformular: ja) und Mamas Nummer. Kein Kind muss in der Klasse seine Nummer sagen; die Karte füllen die Eltern zu Hause aus. Übt eine Woche lang jeden Tag kurz.',
      },
    },
    '1:help-a-friend': {
      title: 'Einem Freund helfen, gesund zu bleiben',
      objective: 'Die Kinder nennen Wege, einem Freund bei gesunden Entscheidungen zu helfen (ans Händewaschen erinnern, zum Spielen holen, in den Schatten holen, einen Erwachsenen holen) und üben, freundlich zu erinnern.',
      routine: 'Du spielst mit einer Handpuppe zwei Arten vor, einen Freund ans Händewaschen zu erinnern: einmal streng („Wasch dir die Hände. Sofort!“), einmal freundlich („Komm, wir waschen vor dem Essen die Hände!“). Die Kinder sagen, bei welchem Satz sie lieber mitmachen. Dann üben Paare an drei Situationen: nach dem Rennen, an einem heißen Tag, vor dem Mittagessen. Eine Woche lang sammelt ihr echte Hilfe-Momente.',
      note: {
        mistake: 'Kinder meinen, freundlich heiße leise, und wählen den Satz mit „bitte“, auch wenn er befiehlt. Helfen verwechseln sie mit Bestimmen. Bei einer Verletzung wollen sie selbst helfen, statt einen Erwachsenen zu holen.',
        words: 'Sag: „Eine freundliche Erinnerung lädt ein und sagt, warum: Komm, wir waschen die Hände, dann können wir essen.“ Frag: „Welcher Satz klingt wie eine Einladung? Welcher wie ein Befehl?“',
        watch: 'Auf dem leichteren Blatt spuren die Kinder eine freundliche Erinnerung nach, kreisen ein, wie sie diese Woche einem Kind geholfen haben, und malen es. Auf dem Blatt für alle kreisen sie die Erinnerung ein, auf die ein Freund hört, und malen. Auf dem schwereren sind es drei Situationen und der Satz „Freundlich sprechen hilft mehr, weil …“. Richtig ist der Satz, der einlädt und sagt, warum, nicht der, der befiehlt oder schimpft; lass die Kinder begründen, woran sie ihn erkennen.',
      },
    },
    '1:media-in-my-day': {
      title: 'Buch, Hörspiel, Tablet: Medien sortieren und wählen',
      objective: 'Die Kinder ordnen Medien danach, ob sie zum Hören, zum Lesen auf Papier oder mit Bildschirm sind, halten fest, was sie gestern wie lange benutzt haben, und sagen, welches Medium sie am liebsten mögen und warum.',
      routine: 'Ihr macht ein Medien-Gefühle-Spiel: Jedes Kind wählt aus einer Kiste (Bilderbuch, Hörspiel-Kopfhörer, Kinderzeitschrift, ausgeschaltetes Tablet) ein Medium und erzählt, wann es damit spielt und wie es sich danach fühlt: ruhig, fröhlich, müde, zappelig. Ihr sammelt an der Tafel unter Ohr, Papier und Bildschirm. Dann fragst du: Was machst du, wenn du nach dem Bildschirm zappelig bist? (Rausgehen, toben, ein Buch.)',
      note: {
        mistake: 'Kinder halten ein Hörspiel auf dem Tablet für ein Bildschirm-Medium, auch wenn sie nur zuhören. Medien teilen sie in „gut“ und „schlecht“ ein. Beim Tagebuch schreiben sie, was sie sich wünschen, nicht was gestern war.',
        words: 'Sag: „Ein Hörspiel ist zum Hören, auch wenn es auf dem Tablet läuft.“ Frag: „Wie hast du dich nach dem Hörspiel gefühlt? Und nach dem Tablet-Spiel?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei sechs Medien an, wozu sie sind, auf dem Blatt für alle bei acht mit Kinderzeitschrift und Handy. Auf dem schwereren sind es vier Medien, das Tagebuch für gestern (gar nicht, kurz, lange) und ein Satz zum Lieblingsmedium; das Tagebuch und der Lieblingssatz haben keine falsche Antwort. Kommentiere keine Bildschirmzeit vor der Klasse.',
      },
    },
    '1:online-feels-wrong-get-help': {
      title: 'Wenn mir online etwas komisch vorkommt',
      objective: 'Die Kinder kennen die vier Schritte, wenn ihnen auf einem Bildschirm etwas Angst macht: aufhören, nicht antworten und nicht klicken, zu einem vertrauten Erwachsenen gehen, den Bildschirm zeigen und erzählen, was passiert ist. Das ist nie ein Geheimnis.',
      routine: 'Jedes Paar hat ein Papp-Tablet. Auf Karten stehen Nachrichten, die du vorliest: „Schick mir ein Foto von dir.“ „Du hast gewonnen! Klick hier!“ „Du bist doof.“ Ein Kind spielt, wie es das Tablet weglegt, zur Lehrerin geht und sagt: „Auf dem Tablet ist etwas, das mir Angst macht. Kannst du schauen?“ Das andere Kind spielt den Erwachsenen, der ruhig hilft.',
      note: {
        mistake: 'Kinder antworten zurück, um sich zu wehren, oder löschen die Nachricht schnell aus Angst vor Ärger. Sie meinen, sie hätten etwas falsch gemacht und dürften es nicht erzählen. Ein Foto von einem Freund zu schicken halten sie für erlaubt.',
        words: 'Sag: „Du bekommst keinen Ärger, wenn du es zeigst. Es ist nie ein Geheimnis.“ Frag: „Was tust du zuerst? Wem zeigst du es?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt nummerieren die Kinder die vier Schritte und kreuzen zwei Antworten an (sie meiner Mama zeigen; aufhören und nicht antworten). Auf dem Blatt für alle sind es drei Fragen, und Paare spielen es vor. Auf dem schwereren nummerieren sie die Schritte bei einer Beschimpfung im Chat, beantworten zwei Fragen (kein Foto schicken; ein Fenster schließen und es einem Erwachsenen sagen) und schreiben, was sie sagen würden. Erzählt ein Kind von einem echten Fall, hör ruhig zu, mach ihm keine Vorwürfe und sprich danach mit der Schulleitung; ihr entscheidet nach dem Schutzkonzept, wie ihr die Eltern einbezieht.',
      },
    },
    // ── Klasse 1: Schule und Umgebung erkunden ─────────────────────────────────────────────────────────────────────
    '1:where-in-the-classroom': {
      title: 'Wo ist was in unserem Klassenzimmer?',
      objective: 'Die Kinder lesen einen Plan eines Klassenzimmers von oben, sagen mit Lagewörtern (direkt links neben, direkt rechts neben, neben, zwischen), wo etwas ist, und beschreiben ihren eigenen Platz.',
      routine: 'Ihr spielt „Ich sehe was, das du nicht siehst“ mit Lagewörtern: „Ich sehe etwas zwischen dem Fenster und dem Regal.“ Dann legen die Kinder mit Bausteinen auf einem großen Papier euer Klassenzimmer von oben: ein Baustein für die Tafel, einer für die Tür, kleine für die Tische. Jedes Kind stellt eine Spielfigur auf seinen Platz und sagt: „Mein Platz ist neben … und vor …“.',
      note: {
        mistake: 'Kinder verwechseln links und rechts auf dem Plan mit links und rechts im Raum, wenn sie sich umdrehen. „Direkt links neben“ übersehen sie und nehmen irgendein Ding auf der linken Seite. Bei „zwischen“ zeigen sie auf eines der beiden Dinge.',
        words: 'Sag: „Links und rechts heißt hier: links und rechts, wenn du auf den Plan schaust. Direkt neben heißt: der nächste Platz.“ Frag: „Was liegt in der Mitte von Waschbecken und Bücherregal?“',
        watch: 'Auf dem leichteren Blatt beantworten die Kinder drei Fragen mit direkt links, direkt rechts und neben (Tür, Fenster, Leseteppich). Auf dem Blatt für alle sind es vier Fragen, auch mit „zwischen“. Auf dem schwereren schreiben sie dazu mit Lagewörtern, wo etwas ist; es zählt jeder Satz, der zum Plan passt. Lass die Kinder bei Zweifeln den Finger auf den genannten Ort legen und einen Platz zur Seite rutschen.',
      },
    },
    '1:map-key#kartenzeichen-und-legende-lesen': {
      title: 'Kartenzeichen und Legende lesen',
      objective: 'Die Kinder lesen die Legende einer Karte, finden jedes Zeichen auf der Karte und zählen, wie oft es vorkommt.',
      routine: 'Auf dem Schulhof legt ihr eine Karte aus Gegenständen: Bauklötze sind Bänke, grüne Papierkreise Bäume, rote Deckel Blumenbeete. An der Seite liegt eine Legende: zu jedem Gegenstand eine Karte mit dem Wort. Die Kinder stellen sich auf eine Bank, einen Baum oder ein Beet und rufen, was es ist. Dann zählt ihr: Wie viele Bäume hat unser Park? Ein Kind schreibt die Zahl an die Legende.',
      note: {
        mistake: 'Kinder zählen die Zeichen in der Legende mit. Ähnliche Zeichen verwechseln sie, etwa den Baum mit dem Busch. Sie zählen einen Ort doppelt, weil sie nicht markieren, was sie schon gezählt haben.',
        words: 'Sag: „Die Legende erklärt die Zeichen. Auf der Karte suchst du jedes Zeichen und zählst es.“ Frag: „Welches Zeichen gehört zum Baum? Wie unterscheidest du Baum und Busch?“',
        watch: 'Auf dem leichteren Blatt hat die Legende vier Zeichen (Baum, Zelt, Blumenbeet, Bank). Auf dem Blatt für alle und dem schwereren sind es fünf mit Brücke und Busch; dort gibt es zwei Zeichen, die sich ähnlich sehen. Lass die Kinder jedes gezählte Zeichen auf der Karte mit einem Punkt markieren. Das Zeichen für die Brücke liegt dort, wo der Weg über den Fluss führt.',
      },
    },
    '1:explore-the-neighbourhood': {
      title: 'Erkundung rund um die Schule',
      objective: 'Die Kinder machen einen Rundgang um die Schule, haken ab, was sie sehen (Rathaus, Bücherei, Brücke, Spielplatz, Haltestelle, Feld), schreiben, wo sie es gesehen haben oder was man dort macht, und malen das Spannendste.',
      routine: 'Vor dem Rundgang zeigst du auf einem Plan oder einem Luftbild den Weg. Jedes Kind bekommt ein Klemmbrett mit dem Blatt. Unterwegs haltet ihr an jeder Station: Was ist das? Was macht man hier? Die Kinder dürfen fotografieren, aber keine fremden Menschen. Regel: Wir gehen auf dem Gehweg und nur am Zebrastreifen oder an der Ampel über die Straße. Nimm möglichst einen Erwachsenen für je fünf Kinder mit.',
      note: {
        mistake: 'Kinder haken alles ab, was auf dem Blatt steht, auch was sie nicht gesehen haben. Das Rathaus kennen viele nicht und halten es für eine Kirche oder ein Schloss. Beim Schreiben nennen sie, wie etwas aussieht, statt was man dort macht.',
        words: 'Sag: „Hake nur ab, was du wirklich gesehen hast.“ Frag: „Was macht man in der Bücherei? Wer arbeitet im Rathaus? Worauf wartet man an der Haltestelle?“',
        watch: 'Auf dem leichteren Blatt haken die Kinder ab, was sie sehen, und malen das Spannendste. Auf dem Blatt für alle schreiben sie dazu, wo sie es gesehen haben. Auf dem schwereren schreiben sie, was man dort macht, zum Beispiel Bücherei: Bücher ausleihen; Feld: dort wächst Getreide; Haltestelle: auf den Bus warten. Was es rund um eure Schule nicht gibt, bleibt leer; das ist kein Fehler.',
      },
    },
    '1:our-town-places': {
      title: 'Was es in unserem Ort gibt',
      objective: 'Die Kinder verbinden Orte im Ort (Bahnhof, Haltestelle, Arztpraxis, Rathaus, Schwimmbad, Bücherei, Spielplatz, Bäckerei, Post, Wald) mit dem, was man dort macht, und kreuzen an, was es in ihrem Ort gibt.',
      routine: 'Ihr spielt Pantomime-Raten: Ein Kind zieht eine Ortskarte und spielt ohne Worte, was man dort macht: Brötchen kaufen, in den Zug steigen, ins Wasser springen, einen Brief einwerfen. Die anderen raten den Ort. Dann hängt ihr einen großen Ortsplan oder ein Luftbild eures Ortes auf, und die Kinder kleben Klebepunkte an die Orte, die sie kennen.',
      note: {
        mistake: 'Kinder verwechseln Bahnhof und Haltestelle, weil man an beiden wartet. Rathaus und Post kennen viele nur vom Namen. Was es in ihrem Ort nicht gibt, kreuzen sie trotzdem an.',
        words: 'Sag: „Am Bahnhof fahren Züge ab, an der Haltestelle hält der Bus.“ Frag: „Wo arbeitet die Bürgermeisterin? Wo wirst du untersucht, wenn du krank bist?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder sechs Orte mit dem, was man dort macht. Auf dem Blatt für alle sind es zehn Orte mit Bücherei, Spielplatz, Bäckerei und Post. Auf dem schwereren kreuzen sie zusätzlich an, was es in ihrem Ort gibt, und malen ihren Lieblingsort; dort ist jedes Kreuz richtig, das zu eurem Ort passt. In einem Dorf ohne Bahnhof erzählt ihr, wo der nächste ist.',
      },
    },
    '1:work-fits-land': {
      title: 'Arbeit, die zur Landschaft passt',
      objective: 'Die Kinder verbinden Berufe mit der Landschaft, in der sie arbeiten (Fischerin an der Küste, Förster im Wald, Bauer mit Weizenfeldern in der Ebene, Skilehrerin in den Bergen mit Schnee), und sagen, warum die Arbeit dort möglich ist.',
      routine: 'In vier Ecken der Klasse hängen große Fotos: Küste, Wald, Felder, Berge mit Schnee. Jedes Kind zieht einen Gegenstand aus einem Sack (Fischernetz oder Angel, Tannenzapfen, Weizenähre, Skihandschuh) und läuft in die passende Ecke. Dort sagt es: „Hier arbeitet eine Fischerin, denn hier gibt es das Meer.“ Sprecht danach über eure Gegend: Welche Arbeit gibt es hier?',
      note: {
        mistake: 'Kinder ordnen nach dem, was sie aus dem Urlaub kennen, und nicht nach der Landschaft. Den Förster halten sie für einen Jäger oder Holzfäller. Dass Weizen am besten auf großen, ebenen Feldern wächst, erklären sie selten.',
        words: 'Sag: „Die Landschaft bestimmt, welche Arbeit dort möglich ist.“ Frag: „Warum gibt es Skilehrerinnen in den Bergen und nicht an der Küste? Was braucht der Bauer für seinen Weizen?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder zwei Berufe (Fischerin, Förster) mit zwei Landschaften. Auf dem Blatt für alle sind es vier. Auf dem schwereren schreiben sie dazu die Sätze über einen Ort zu Ende: „Dort können die Menschen …, denn dort gibt es …“; es zählt jede Arbeit, die zu ihrer Landschaft passt. Kinder aus Familien mit solchen Berufen dürfen erzählen.',
      },
    },
    '1:landforms-water-weather': {
      title: 'Berge, Flüsse, Felder: Landschaften und Wetter',
      objective: 'Die Kinder ordnen Landschaftsformen (Berg, Hügel, Tal, Ebene, Insel), Gewässer (Fluss, See, Teich, Meer) und Wetter (Schneefall, Sonne, Regen, Wind), nennen, was Menschen aus der Natur nutzen (Erde, Holz, Wasser, Wind), und beschreiben ihren Ort.',
      routine: 'In einer großen Sandkiste formt ihr eine Landschaft: einen Berg, einen Hügel, ein Tal, eine flache Ebene. Mit einer Gießkanne lasst ihr es regnen und schaut, wo das Wasser hinfließt: Es entsteht ein Fluss, im Tal ein See. Die Kinder stecken Fähnchen mit Wörtern in die Landschaft. Dann schaut ihr aus dem Fenster: Was ist bei uns Landschaft, was Gewässer, wie ist das Wetter?',
      note: {
        mistake: 'Kinder halten Schnee auf dem Berg für eine Landschaft und nicht für Wetter. See und Meer verwechseln sie, weil beide groß sind. Wind halten sie nicht für etwas, das Menschen nutzen.',
        words: 'Sag: „Eine Landschaft hat Formen: Berge, Hügel, Täler, Ebenen. Gewässer sind Flüsse, Seen, Teiche und das Meer. Wetter ist, wie die Luft heute ist.“ Frag: „Wird das morgen noch so sein?“ (Dann ist es eher Landschaft.)',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei fünf Karten „Landschaft“, „Gewässer“ oder „Wetter“ ein. Auf dem Blatt für alle sind es drei Karten und zwei Fragen (ein Fluss; Erde ist etwas aus der Natur, das wir nutzen). Auf dem schwereren sind es zwei Fragen (die Zugspitze ist ein Berg) und eine Beschreibung eures Ortes; es zählt, was zu eurem Ort passt.',
      },
    },
    // ── Klasse 1: Stoffe untersuchen ───────────────────────────────────────────────────────────────────────────────
    '1:sort-by-property': {
      title: 'Sortieren nach Form, Farbe, Oberfläche, Größe und Gewicht',
      objective: 'Die Kinder sortieren Dinge nach einer Eigenschaft (rund oder nicht rund, Farbe, rau, glatt oder weich, größer oder kleiner als ein Buntstift, schwerer oder leichter als ein Baustein) und finden die Regel einer Sortierung.',
      routine: 'Auf einem Tablett liegen echte Dinge: ein Ball, eine Murmel, ein Knopf, ein Baustein, ein Buntstift, eine Feder, ein Stein, ein Kiefernzapfen. Ihr sortiert gemeinsam nach einer Eigenschaft, mischt und sortiert nach einer anderen. Dann sortiert ein Kind heimlich, die anderen raten die Regel. Zum Schluss legt ihr Dinge auf eine Balkenwaage gegen einen Baustein. Murmeln und Knöpfe nicht in den Mund.',
      note: {
        mistake: 'Kinder mischen zwei Eigenschaften in einer Sortierung, etwa „rot und rund“. Größer und schwerer halten sie für dasselbe. Bei der Waage meinen sie, die Seite oben sei schwerer.',
        words: 'Sag: „Eine Eigenschaft kannst du sehen oder fühlen. Wir sortieren immer nur nach einer.“ Frag: „Welche Seite der Waage geht nach unten? Wonach hat Sam sortiert?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt sortieren die Kinder nach Form (rund oder nicht rund) und nach Farbe. Auf dem Blatt für alle sortieren sie nach Oberfläche (rau, glatt, weich) und nach Größe im Vergleich mit einem Buntstift; halte einen echten Buntstift hoch. Auf dem schwereren lesen sie zwei Waagen ab (das Blatt ist leichter, der Apfel schwerer als der Baustein) und finden die Regel von Sams Gruppen. Lass die Dinge vom Blatt, wo möglich, echt anfassen.',
      },
    },
    '1:soil-detectives': {
      title: 'Boden-Detektive',
      objective: 'Die Kinder unterscheiden drei Bodenarten mit Augen, Fingern und Lupe: Sand hat große Körner und fühlt sich kratzig an, Ton hat winzige Teilchen und ist nass klebrig, Gartenerde ist dunkel und hat Reste von Blättern und Wurzeln.',
      routine: 'Auf weißem Papier liegen drei Häufchen: Sand, Ton und Gartenerde. Die Kinder schauen mit der Lupe, reiben ein wenig zwischen den Fingern und geben ein paar Tropfen Wasser dazu: Welcher Boden wird klebrig? Aus feuchtem Ton rollen sie eine Wurst, aus Sand gelingt das nicht. Mit einer Pinzette suchen sie in der Gartenerde Wurzelstücke. Danach Hände waschen; wer möchte, trägt Handschuhe.',
      note: {
        mistake: 'Kinder halten jeden dunklen Boden für Gartenerde, auch nassen Sand. Ton kennen sie nur aus dem Bastelladen. Sie meinen, Boden sei nur Dreck und habe nichts Lebendiges in sich.',
        words: 'Sag: „Detektive schauen genau hin, fühlen und machen Versuche. Erde kommt nie in den Mund; danach waschen wir die Hände.“ Frag: „Wie fühlt es sich an? Was passiert mit Wasser? Was findest du darin?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Hinweisen die Bodenart ein. Auf dem Blatt für alle sind es drei Hinweise und zwei Werkzeuge (Handschuhe, eine Lupe). Auf dem schwereren sind es drei Hinweise (die größten Körner: Sand; die winzigsten: Ton) und eine eigene Bodenprobe: Farbe, wie sie sich anfühlt und was darin ist. Es zählt, was das Kind wirklich in der Probe gesehen hat.',
      },
    },
    '1:rocks-soil-water-uses': {
      title: 'Wozu wir Steine, Boden und Wasser brauchen',
      objective: 'Die Kinder sagen, wie Menschen, Pflanzen und Tiere Steine, Boden und Wasser nutzen (die Bäuerin baut Kartoffeln im Boden an, Menschen bauen Mauern aus Stein, die Eidechse wärmt sich auf einer Steinmauer, der Fisch lebt im Wasser), und was gut oder schlecht für das Wasser ist.',
      routine: 'Ihr macht einen Schulhof-Rundgang mit drei Farben Kreide: Wo seht ihr Steine (Mauer, Pflaster, Kies)? Wo Boden (Beet, Rasen)? Wo Wasser (Regenrinne, Pfütze, Wasserhahn)? Die Kinder malen an jeder Stelle einen Punkt in der passenden Farbe. Zurück in der Klasse lasst ihr den Wasserhahn eine Minute in einen Eimer laufen: So viel Wasser geht beim Zähneputzen verloren.',
      note: {
        mistake: 'Kinder meinen, nur Menschen nutzten Steine und Boden. Das Kaninchen, das in der Erde gräbt, ordnen sie dem Wasser zu. Wasser sparen halten sie für unnötig, weil immer Wasser aus dem Hahn kommt.',
        words: 'Sag: „Menschen, Pflanzen und Tiere brauchen Steine, Boden und Wasser. Sauberes Wasser brauchen alle zum Leben.“ Frag: „Was nutzt die Eidechse? Was ist gut für das Wasser?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei fünf Karten ein, was genutzt wird. Auf dem Blatt für alle sind es drei Karten und vier Karten „gut“ oder „schlecht für das Wasser“. Auf dem schwereren sind es zwei Karten, vier Sortierkarten (Müll am Fluss aufsammeln und kurz duschen sind gut) und zwei Gründe, warum wir Wasser sparen und sauber halten. Jeder Grund, der stimmt, zählt.',
      },
    },
    '1:puddle-to-ocean': {
      title: 'Von der Pfütze bis zum Meer',
      objective: 'Die Kinder vergleichen Pfütze, Teich, Bach, Fluss, See und Meer nach Größe, Form, Farbe, ob man den Grund sieht und ob sie Süßwasser oder Salzwasser haben.',
      routine: 'Ihr macht einen Geschmacksversuch: In zwei Bechern ist Leitungswasser, in einen rührst du einen Teelöffel Salz. Die Kinder tauchen einen Finger ein und probieren nur einen Tropfen; so ähnlich schmeckt das Meer. Dann legt ihr Fotos von Pfütze, Teich, Bach, Fluss, See und Meer in eine Reihe vom kleinsten zum größten und fragt: Wo fließt das Wasser? Wo steht es still?',
      note: {
        mistake: 'Kinder halten einen großen See für das Meer und meinen, jedes große Wasser sei salzig. Bach und Fluss halten sie für ganz verschiedene Dinge. Ein Teich mit grünem Wasser gilt ihnen als schmutzig.',
        words: 'Sag: „Das Meer ist am größten, sein Wasser ist salzig. Flüsse, Seen und Teiche haben Süßwasser.“ Frag: „Fließt das Wasser, oder steht es still? Siehst du den Grund?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt ordnen die Kinder vier Gewässer vom kleinsten zum größten und beantworten zwei Fragen (Salzwasser gibt es im Meer). Auf dem Blatt für alle füllen sie eine Tabelle aus: klein oder groß, rund oder lang, Süß- oder Salzwasser. Auf dem schwereren lesen sie Farbe und Grund ab (beim klaren Bach sieht man den Grund, bei der schlammigen Pfütze nicht) und schreiben einen Unterschied. Nur Leitungswasser probieren, nie Wasser aus der Natur.',
      },
    },
    // ── Klasse 1: Tiere und Pflanzen wachsen ───────────────────────────────────────────────────────────────────────
    '1:life-cycles': {
      title: 'Huhn und Schmetterling: wie Tiere wachsen',
      objective: 'Die Kinder bringen die Lebensläufe von Huhn und Schmetterling in die richtige Reihenfolge, sagen, wie das Junge auf jeder Stufe aussieht, und erkennen, dass der Kreislauf wieder von vorn beginnt.',
      routine: 'Wenn möglich, zieht ihr in einem Raupen-Set echte Distelfalter-Raupen groß und schaut jeden Morgen nach. Sonst legt ihr Fotokarten auf den Boden: Ei, Raupe, Puppe, Schmetterling. Die Kinder spielen die Stufen mit dem Körper: zusammengerollt als Ei, kriechend als Raupe, still eingewickelt in ein Tuch als Puppe, mit ausgebreiteten Armen als Schmetterling, der wieder ein Ei legt.',
      note: {
        mistake: 'Kinder meinen, die Raupe sei ein anderes Tier als der Schmetterling. Sie legen die Stufen in eine Linie und denken, mit dem Schmetterling sei alles zu Ende. Beim Huhn legen sie das Küken vor das Ei.',
        words: 'Sag: „Ein Lebenslauf zeigt, wie ein Lebewesen wächst und sich verändert. Ist es groß, bekommt es Junge, und alles beginnt von vorn.“ Frag: „Sieht die Raupe aus wie ihre Eltern? Was kommt nach dem Schmetterling?“',
        watch: 'Beim Huhn schreiben die Kinder auf jeder Stufe 1, 2, 3 unter Eier im Nest, Küken und Huhn. Beim Schmetterling sind auf dem leichteren Blatt Ei (1) und Schmetterling (4) vorgegeben; die Kinder schreiben 2 und 3. Auf dem Blatt für alle und dem schwereren ist nur das Ei vorgegeben; sie schreiben 2 bis 4, und ins letzte Kästchen kommt die 1, weil der Schmetterling wieder Eier legt. Wer 5 schreibt, sieht noch keinen Kreis. Sag Puppe, nicht Kokon.',
      },
    },
    '1:life-cycles#vom-samen-zur-pflanze': {
      title: 'Ausschneiden und kleben: vom Samen zur Bohne, vom Laich zum Frosch',
      objective: 'Die Kinder kleben die Stufen der Bohnenpflanze (Samen, Keimling mit Wurzel, Keimling mit zwei Blättern, blühende Pflanze, Pflanze mit Hülse) und des Frosches (Laich, Kaulquappe, Kaulquappe mit Beinen, junger Frosch mit Schwanz, Frosch) im Kreis in die richtige Reihenfolge.',
      routine: 'Ihr legt Bohnen auf feuchte Watte in ein Glas und schaut jeden Tag: Zuerst kommt die Wurzel, dann der Spross mit zwei Blättern. Im Frühling holt ihr Froschlaich nicht aus dem Teich, er steht unter Schutz; ihr schaut ihn am Teich an oder in einem Film. Dann legt ihr die Bildkarten im Kreis auf den Boden und geht ihn ab: Was kommt nach dem Frosch? Wieder Laich.',
      note: {
        mistake: 'Kinder kleben die blühende Pflanze nach der Pflanze mit Hülse, weil sie größer aussieht. Die Kaulquappe mit Beinen halten sie für einen Fisch, den jungen Frosch mit Schwanz für eine Eidechse. Sie kleben nicht den Pfeilen nach, sondern von links nach rechts.',
        words: 'Sag: „Erst blüht die Bohne, dann wächst aus der Blüte die Hülse mit neuen Samen.“ Frag: „Was verliert die Kaulquappe, wenn sie ein Frosch wird? Was bekommt sie dazu?“',
        watch: 'Vom Samen oben geht es den Pfeilen nach: Keimling mit Wurzel, Keimling mit zwei Blättern, blühende Pflanze, Pflanze mit Hülse; die Hülse führt zurück zum Samen. Beim Frosch: Kaulquappe, Kaulquappe mit Hinterbeinen, junger Frosch mit Schwanzrest, Frosch. Lass die Kinder zuerst legen und erst kleben, wenn sie die Reihenfolge erklären können.',
      },
    },
    '1:life-cycles-bird-mammal-fish': {
      title: 'Vogel, Säugetier, Fisch: wie sie aufwachsen',
      objective: 'Die Kinder bringen die Lebensläufe von Huhn, Pferd und Fisch in die Reihenfolge und vergleichen: aus dem Ei geschlüpft oder lebend geboren, wie das Junge heißt (Küken, Fohlen, Fischlarve) und ob es Milch bei der Mutter trinkt.',
      routine: 'Ihr schaut einen kurzen Film oder eine Bildfolge: Ein Küken schlüpft, ein Fohlen steht kurz nach der Geburt auf und trinkt bei der Mutter, aus Fischeiern schlüpfen winzige Larven. An der Tafel entsteht eine Tabelle mit drei Spalten: Huhn, Pferd, Fisch. Die Kinder heften Karten an: schlüpft aus dem Ei, lebend geboren, Küken, Fohlen, Fischlarve, trinkt Milch.',
      note: {
        mistake: 'Kinder meinen, alle Tierbabys trinken Milch. Dass Fische aus Eiern schlüpfen, wissen viele nicht. Die Fischlarve halten sie für einen Wurm.',
        words: 'Sag: „Säugetiere werden lebend geboren und trinken Milch bei der Mutter. Vögel und Fische schlüpfen aus Eiern.“ Frag: „Wie heißt das Junge? Wie kommt es zur Welt?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt nummerieren die Kinder die Stufen beim Fisch (vier) und beim Huhn (drei). Auf dem Blatt für alle nummerieren sie die Stufen beim Pferd und füllen die Tabelle aus (das Fohlen trinkt Milch, Küken und Fischlarve nicht). Auf dem schwereren beantworten sie fünf Fragen (welches Junge heißt Fischlarve: der Fisch; was legt Eier, die an Land schlüpfen: das Huhn) und schreiben einen Unterschied zwischen zwei Lebenswegen.',
      },
    },
    '1:animal-parents': {
      title: 'Tiereltern und ihre Jungen',
      objective: 'Die Kinder halten fest, was Tiereltern tun (füttern, tragen, wärmen, beschützen) und was die Jungen tun (rufen, folgen), damit die Jungen überleben, und erfahren, dass sich manche Tiere wie die Meeresschildkröte nie um ihre Jungen kümmern.',
      routine: 'Ihr spielt Tierfamilien: Ein Kind ist die Katze und trägt ein Stofftier-Kätzchen vorsichtig, ein anderes ist das Känguru mit einem Beutel aus einer Schürze, ein drittes der Pinguin, der ein Küken auf seinen Füßen wärmt. Die Jungen rufen, die Eltern antworten. Dann zeigst du ein Foto von Meeresschildkröten-Babys, die allein zum Meer krabbeln: Wo sind die Eltern?',
      note: {
        mistake: 'Kinder meinen, alle Tiereltern kümmern sich um ihre Jungen wie Menschen. Bei der Meeresschildkröte sind sie traurig und halten die Mutter für böse. Dass auch Junge etwas tun (rufen, folgen), übersehen sie.',
        words: 'Sag: „Tiereltern füttern, tragen, wärmen und beschützen ihre Jungen. Die Jungen rufen und folgen.“ Frag: „Wie trägt die Katze ihr Kätzchen? Warum folgt das Küken seinen Eltern?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder bei Katze und Känguru ein, was Elterntier und Junges tun. Auf dem Blatt für alle kommt der Pinguin dazu und die Frage nach dem Tier, das sich nie kümmert. Auf dem schwereren schreiben sie dazu die Sätze „Das Tier …, damit das Junge …“ zu Ende. Es zählt jede Antwort, die zum Tier passt: Die Katze trägt im Maul, das Känguru im Beutel, manche Pinguine tragen das Küken auf den Füßen. Das Tier, das sich nie kümmert, ist die Meeresschildkröte.',
      },
    },
    '1:like-parents': {
      title: 'Wie die Eltern, aber nicht ganz',
      objective: 'Die Kinder vergleichen junge Tiere mit ihren Eltern (Pferd und Fohlen, Schaf und Lamm, Huhn und Küken) und finden, worin das Junge den Eltern gleicht und worin es anders ist.',
      routine: 'Du legst Fotos von Tierpaaren aus: Pferd und Fohlen, Schaf und Lamm, Huhn und Küken, Hund und Welpe. Die Kinder suchen in Paaren je zwei Dinge, die gleich sind, und zwei, die anders sind, und zeigen sie mit Wäscheklammern am Foto: grün für gleich, rot für anders. Danach bringen Kinder, die mögen, ein Babyfoto von sich mit: Was ist an dir heute gleich, was anders?',
      note: {
        mistake: 'Kinder nennen nur die Größe als Unterschied. Den Flaum des Kükens halten sie für Federn wie beim Huhn. „Trinkt Milch bei der Mutter“ setzen sie bei Mutter und Junges gleich.',
        words: 'Sag: „Junge Tiere sehen ihren Eltern ähnlich, aber nicht genau gleich.“ Frag: „Was hat das Lamm wie seine Mutter? Was ist anders?“',
        watch: 'Auf dem leichteren Blatt vergleichen die Kinder Pferd und Fohlen: Sie kreisen ein, was gleich ist (Mähne, vier Beine), und streichen durch, was anders ist (Größe, Milch trinken). Auf dem Blatt für alle kommen Schaf und Lamm dazu. Auf dem schwereren sind es Schaf und Lamm und Huhn und Küken (gleich: zwei Beine, Schnabel; anders: Größe, Flaum) mit den Sätzen „ist wie seine Mutter … Es ist anders …“. Ein Babyfoto bringt nur mit, wer möchte.',
      },
    },
    '1:seedlings-and-parent': {
      title: 'Keimlinge und ihre Elternpflanze',
      objective: 'Die Kinder vergleichen Bohnenkeimlinge mit einer großen Bohnenpflanze und untereinander und finden: Junge Pflanzen einer Art gleichen der Elternpflanze, sind aber nicht genau gleich.',
      routine: 'Zwei Wochen vorher legt jedes Kind drei Bohnen in einen Becher mit Erde und gießt sie täglich. Daneben steht eine große Bohnenpflanze. Am Vergleichstag zählen die Kinder die Blätter jedes Keimlings, messen mit einem Papierstreifen die Höhe und legen die Streifen nebeneinander. Mit der Lupe vergleichen sie die Blattform mit der großen Pflanze. Bohnen nicht essen, roh sind sie giftig.',
      note: {
        mistake: 'Kinder erwarten, dass alle Keimlinge gleich groß werden, und meinen, ein kleiner sei krank. Die ersten Blätter einer Bohne sind oft anders geformt als die späteren; das halten sie für eine andere Pflanze.',
        words: 'Sag: „Alle Keimlinge sind Bohnen wie die große Pflanze, aber jeder ist ein bisschen anders.“ Frag: „Was ist gleich? Was ist anders? Warum ist dieser größer?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder einen Keimling, zählen seine Blätter und kreisen bei Blattform, Größe und Farbe „gleich“ oder „anders“ ein. Auf dem Blatt für alle sind es drei Keimlinge. Auf dem schwereren schreiben sie dazu den Satz „Meine Keimlinge sind verschieden, weil …“. Es gibt keine falsche Antwort: Es zählt, was das Kind sieht. Erwartet: die Größe anders, die Farbe meist gleich.',
      },
    },
    // ── Klasse 2: Zusammen in Klasse und Gemeinde ──────────────────────────────────────────────────────────────────
    '2:class-agreement': {
      title: 'Meine Meinung, deine Meinung: unsere Vereinbarung',
      objective: 'Die Kinder schreiben die Klassenregel auf, die ihnen am wichtigsten ist, und warum, hören die Meinung eines Partnerkinds, vergleichen, was gleich und was verschieden ist, und schreiben gemeinsam einen Satz für die Klassenvereinbarung.',
      routine: 'Ihr macht einen Meinungsstrich: An einer Seite des Raums hängt „Im Flur gehen wir langsam“, an der anderen „Wir sind freundlich zueinander“, dazwischen zwei weitere Regeln. Jedes Kind stellt sich zu der Regel, die ihm am wichtigsten ist, und sagt einem Kind in der Nähe, warum. Dann legen Paare zwei Reifen überlappend auf den Boden und legen Wortkarten hinein: nur ich, wir beide, nur mein Partnerkind.',
      note: {
        mistake: 'Kinder meinen, es gebe eine richtige Meinung, und wollen das Partnerkind überzeugen. Sie schreiben die Regel ohne Grund. In die Mitte der Kreise schreiben sie, was nur einer gesagt hat.',
        words: 'Sag: „Eine Meinung braucht einen Grund. Du darfst anders denken als dein Partnerkind.“ Frag: „Warum ist dir diese Regel wichtig? Was habt ihr beide gesagt?“',
        watch: 'Auf dem leichteren Blatt wählen die Kinder eine von vier Regeln, schreiben die Nummer, ergänzen den Satz mit einem Wort aus dem Kasten (lernen, sicher sein, spielen, Freunde sein, miteinander auskommen) und schreiben je ein Wort in die Kreise. Auf dem Blatt für alle schreiben sie die eigene Regel mit Grund und die des Partnerkinds frei. Auf dem schwereren schreiben sie dazu einen Satz für die Klassenvereinbarung, in dem beide Ideen stecken. Jede Regel mit Grund zählt.',
      },
    },
    '2:class-vote-tally': {
      title: 'Abstimmen mit Strichliste',
      objective: 'Die Kinder lesen eine Abstimmung als Strichliste (meiste und wenigste Stimmen, wie viele mehr, wie viele insgesamt, ob ein Vorschlag mehr als die Hälfte bekam) und erklären, warum Abstimmen gerecht ist.',
      routine: 'Ihr stimmt wirklich ab: Drei Bücher liegen auf dem Tisch, jedes Kind bekommt einen Muggelstein und legt ihn geheim in einen von drei Bechern. Zwei Kinder zählen laut aus, ein drittes macht an der Tafel für jeden Stein einen Strich, bei fünf den Querstrich. Dann fragt ihr: Wie viele haben insgesamt abgestimmt? Sind das so viele wie Kinder da sind? Hat das Siegerbuch mehr als die Hälfte?',
      note: {
        mistake: 'Kinder zählen den Querstrich als einzelnen Strich nicht mit oder zählen ihn doppelt. „Wie viele mehr“ verwechseln sie mit „wie viele zusammen“. Sie meinen, der Sieger habe immer mehr als die Hälfte.',
        words: 'Sag: „Jedes Kind hat eine Stimme, und jede Stimme zählt gleich viel. Alle halten sich an das Ergebnis.“ Frag: „Zähl in Fünferbündeln: 5, 10 und noch …?“',
        watch: 'Auf dem leichteren Blatt finden die Kinder den Vorschlag mit den meisten und den wenigsten Stimmen und eine Anzahl. Auf dem Blatt für alle kommen Differenz und Summe dazu und zwei Fragen, warum Abstimmen gerecht ist (jedes Kind kann frei wählen; der Vorschlag mit den meisten Stimmen gewinnt). Auf dem schwereren fragen sie auch, ob ein Vorschlag mehr als die Hälfte der Stimmen hat (dort nein: Er hat die meisten Stimmen, aber nicht mehr als die Hälfte), und schreiben über das Abstimmen. Die Strichlisten wechseln von Blatt zu Blatt.',
      },
    },
    '2:community-laws': {
      title: 'Regeln und Gesetze in unserem Ort',
      objective: 'Die Kinder ordnen Regeln in ihrem Ort (bei Rot stehen bleiben, Hunde im Park an der Leine führen, keinen Müll liegen lassen, beim Radfahren einen Helm tragen) dem Problem zu, das sie verhindern, und schreiben, warum ein Ort eine Regel braucht.',
      routine: 'Ihr macht einen Gedankenversuch: Du liest eine kurze Geschichte vom Ort ohne Regeln vor, in dem alle bei Rot fahren, Müll liegen lassen und Hunde frei laufen. Die Kinder sagen, was passiert. Dann geht ihr vor die Schule und sucht Zeichen für Regeln: die Ampel, ein Schild „Hunde an die Leine“, einen Mülleimer, ein Verkehrsschild. Zu jedem fotografiert ihr ein Beispiel.',
      note: {
        mistake: 'Kinder halten Regeln für Strafen, nicht für Schutz. Sie meinen, ein Gesetz gelte nur, wenn ein Polizist zuschaut. Dass der Fahrradhelm Pflicht sei, glauben viele, weil Eltern und Schule ihn verlangen.',
        words: 'Sag: „Regeln und Gesetze schützen die Menschen im Ort und helfen, dass alle gut zusammenleben.“ Frag: „Welches Problem verhindert diese Regel? Was wäre ohne sie?“',
        watch: 'Auf dem leichteren Blatt ordnen die Kinder zwei Regeln (Helm, Müll) zwei Problemen zu. Auf dem Blatt für alle sind es vier, jeder Buchstabe einmal. Auf dem schwereren wählen sie dazu eine Regel und schreiben, warum der Ort sie braucht. Die Buchstaben wechseln von Blatt zu Blatt. Ampel, Müll und Leinenpflicht regeln Gesetze und Verordnungen; einen Helm schreibt in Deutschland kein Gesetz vor, er ist aber eine wichtige Sicherheitsregel, an die sich eure Schule hält.',
      },
    },
    '2:government-services': {
      title: 'Was die Gemeinde für uns tut',
      objective: 'Die Kinder finden in einem Ortsbild die öffentlichen Dienste (Feuerwehr, Bücherei, Park, Schule, Straßenbau), unterscheiden sie von Geschäften (Pizzeria, Spielwarenladen) und schreiben, wem ein Dienst hilft.',
      routine: 'Ihr baut einen Spielort aus Schuhkartons: Feuerwehr, Bücherei, Schule, Park, Pizzeria, Spielwarenladen. Die Kinder legen zu jedem Gebäude eine Karte: „Wer bezahlt das?“ Bei den Geschäften bezahlt, wer etwas kauft; bei den öffentlichen Diensten bezahlen alle gemeinsam mit ihren Steuern. Dann sammelt ihr, welche öffentlichen Dienste die Kinder schon genutzt haben: Bücherei, Spielplatz, Schulbus.',
      note: {
        mistake: 'Kinder meinen, Bücherei und Park gehörten niemandem, weil sie dort nichts bezahlen; bezahlt werden sie von der Gemeinde, also von den Steuern aller. Die Pizzeria halten sie für öffentlich, weil alle hineindürfen. Feuerwehrleute halten sie alle für Angestellte; viele Feuerwehren in Deutschland sind freiwillig.',
        words: 'Sag: „Ein öffentlicher Dienst ist Arbeit für alle Menschen. Alle bezahlen ihn gemeinsam mit ihren Steuern. Ein Geschäft verkauft etwas und verdient damit Geld.“ Frag: „Wer bezahlt das? Wem hilft es?“',
        watch: 'Lies den Satz oben vor. Auf dem leichteren Blatt kreisen die Kinder im Ortsbild die öffentlichen Dienste ein (Park, Bücherei, Schule, Straßenbau, nicht die Pizzeria). Auf dem Blatt für alle kommen Feuerwehr und Spielwarenladen dazu, und sie schreiben, wem zwei Dienste helfen. Auf dem schwereren schreiben sie zusätzlich, warum ein Dienst allen hilft, zum Beispiel „Die Feuerwehr hilft allen, wenn es brennt“.',
      },
    },
    '2:who-does-what-in-town': {
      title: 'Wer macht was in unserem Ort?',
      objective: 'Die Kinder lesen eine kurze Geschichte aus einem ausgedachten Ort, verbinden jede Aufgabe mit den Menschen, die sie erledigen, finden heraus, wer alles leitet, und sagen, wie Zusammenarbeit den Ort besser macht.',
      routine: 'Ihr plant einen Aufräumtag auf dem Schulhof: Ein Kind ist die Leiterin und legt Zeit und Ort fest, eine Gruppe malt Plakate, eine Gruppe sammelt mit Greifzangen und Handschuhen Müll, ein Erwachsener bringt die vollen Säcke weg. Nach zehn Minuten setzt ihr euch zusammen: Wer hat was gemacht? Was wäre passiert, wenn eine Gruppe gefehlt hätte?',
      note: {
        mistake: 'Kinder meinen, die Leiterin mache die ganze Arbeit selbst. Freiwillige halten sie für Angestellte. Sie verbinden eine Aufgabe mit dem, der zuerst in der Geschichte genannt wird.',
        words: 'Sag: „Eine Leiterin plant und bittet um Hilfe. Viele Menschen machen dann je einen Teil.“ Frag: „Wer hat den Tag festgelegt? Wer hat ohne Lohn mitgeholfen?“',
        watch: 'Lies die Geschichte vor. Auf dem leichteren Blatt und dem Blatt für alle geht es um den Bücherflohmarkt der Bücherei: Die Kinder verbinden Aufgaben mit den Menschen; auf dem Blatt für alle kreisen sie dazu ein, wer leitet: die Leiterin der Bücherei. Auf dem schwereren geht es um den Aufräumtag im Park (die Bürgermeisterin legt den Tag fest, Freiwillige sammeln ohne Lohn, Mitarbeiter der Stadt fahren die Säcke weg), und die Kinder schreiben über ihren Klassendienst und was passiert, wenn sie ihn nicht machen.',
      },
    },
    // ── Klasse 2: Materialien prüfen und nutzen ────────────────────────────────────────────────────────────────────
    '2:materials': {
      title: 'Aus welchem Material? Was passt nicht dazu?',
      objective: 'Die Kinder untersuchen Dinge aus Papier, Kunststoff, Glas, Metall und Holz, ordnen sie nach ihrem Material und finden in jeder Reihe das Ding, das aus etwas anderem ist.',
      routine: 'Auf einem Tisch liegen echte Dinge: eine Zahnbürste, ein Kamm, ein Karton, eine Shampooflasche, ein Topf, eine Dose, eine Schraube, ein leeres Marmeladenglas, ein Heft. Die Kinder klopfen, biegen vorsichtig, halten einen Magneten daran und ordnen in Kisten mit den Aufschriften Papier, Kunststoff, Glas, Metall. Dann sprecht ihr darüber, in welche Tonne jedes Ding später kommt.',
      note: {
        mistake: 'Kinder ordnen nach Farbe oder Gebrauch statt nach Material: Shampoo und Zahnbürste gehören ins Bad, also zusammen. Den Karton halten sie für Holz. Ein Ding, das gar nicht aus Kunststoff, Glas oder Metall ist, wie eine Orange, verwirrt sie.',
        words: 'Sag: „Das Material ist das, woraus ein Ding gemacht ist.“ Frag: „Woraus sind drei dieser Dinge? Was ist das vierte?“',
        watch: 'Das Blatt hat vier Reihen mit je vier Bildern; in jeder Reihe sind drei Dinge aus demselben Material, eines ist aus etwas anderem (zum Beispiel ein Karton zwischen Dingen aus Kunststoff oder eine Orange, die gar kein Werkstoff ist). Prüfe mit dem Lösungsteil des Blattes. Nimm jede gut begründete Antwort an und lass im Zweifel das echte Ding prüfen.',
      },
    },
    '2:safe-material-tests': {
      title: 'Materialien sicher testen',
      objective: 'Die Kinder unterscheiden sichere von unsicheren Arten, Materialien zu testen (Schutzbrille tragen, nichts in den Mund nehmen, die Schere mit der Spitze nach unten tragen, Luft zur Nase fächeln, vor warmem Wasser einen Erwachsenen fragen, Verschüttetes aufwischen, Hände waschen), und spielen die sicheren vor.',
      routine: 'Vor der ersten Materialstunde übt ihr Forscher-Handgriffe: Ein Kind setzt die Schutzbrille richtig auf, ein anderes trägt die Schere mit der Spitze nach unten durch den Raum. Du stellst ein Glas mit Essig hin, die Kinder fächeln den Geruch mit der Hand zur Nase, statt daran zu schnuppern. Ein Becher Wasser kippt um: Wer sagt Bescheid, wer holt den Lappen? Zum Schluss waschen alle die Hände.',
      note: {
        mistake: 'Kinder meinen, an einem Material direkt zu riechen sei sicher, weil man nichts anfasst. Sie wollen Materialien mischen, um zu sehen, was passiert. Verschüttetes lassen sie liegen, weil sie es nicht waren.',
        words: 'Sag: „Forscher schützen ihre Augen, ihren Mund und ihre Hände.“ Frag bei jeder Karte: „Ist das sicher? Was könnte passieren?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei fünf Karten „sicher“ oder „nicht sicher“ ein (ein Material in den Mund stecken ist nicht sicher). Auf dem Blatt für alle sind es vier Karten und zwei Fragen (von der Hand weg schneiden; Hände waschen). Auf dem schwereren sind es drei Karten, eine Frage zum verschütteten Wasser und vier Schritte eines sicheren Versuchs zum Nummerieren. Die sicheren Wege spielt ihr vor jeder Materialstunde kurz durch.',
      },
    },
    '2:describe-materials': {
      title: 'Hart oder weich, rau oder glatt: Materialien testen',
      objective: 'Die Kinder testen Holzklotz, Schwamm, Metalllöffel, Gummiband, Küchenpapier und Plastikdeckel: hart oder weich, biegt sich oder bleibt steif, rau oder glatt, saugt Wasser auf oder nicht, und halten die Ergebnisse fest.',
      routine: 'An vier Stationen testet jedes Paar die sechs Dinge: Drücken mit dem Daumen (hart oder weich), vorsichtig biegen (biegt sich oder bleibt steif), mit geschlossenen Augen darüberstreichen (rau oder glatt), einen Tropfen Wasser mit der Pipette darauf geben (saugt es auf oder perlt es ab?). Die Paare legen jedes Ding auf ein Feld der Station. Verschüttetes Wasser wischt ihr gleich auf.',
      note: {
        mistake: 'Kinder halten alles Weiche auch für biegsam und alles Harte für steif; der Plastikdeckel ist hart, biegt sich aber. Beim Wassertest warten sie nicht und schreiben, was sie vermuten. Rau und weich verwechseln sie beim Schwamm.',
        words: 'Sag: „Teste jede Eigenschaft einzeln. Schreib auf, was du herausgefunden hast, nicht was du vorher gedacht hast.“ Frag: „Ist es hart? Biegt es sich trotzdem?“',
        watch: 'Auf dem leichteren Blatt testen die Kinder vier Dinge auf hart oder weich und biegt sich oder bleibt steif. Auf dem Blatt für alle kommen rau oder glatt und Wasser aufsaugen dazu, und sie sortieren auf zwei Arten. Auf dem schwereren beschreiben sie ein Material mit drei Eigenschaften. Erwartet zum Beispiel: Schwamm weich, biegt sich, rau, saugt auf; Plastikdeckel hart, biegt sich, glatt, saugt nicht. Es zählt, was die Kinder beim Testen wirklich herausfinden.',
      },
    },
    '2:best-material': {
      title: 'Das beste Material für einen Regenschirm',
      objective: 'Die Kinder testen Küchenpapier, Frischhaltefolie, Papier, Alufolie und Stoff als Dach für ein Spielzeug, zählen die Wassertropfen, bis es durchtropft, und wählen mit ihren Daten das beste Material für einen Regenschirm.',
      routine: 'Jede Gruppe spannt ein Stück Material mit einem Gummiband über einen Becher, in dem eine kleine Spielfigur steht. Ein Kind tropft mit der Pipette Wasser auf das Dach, Tropfen für Tropfen, das zweite zählt laut, das dritte schaut, ob die Figur nass wird. Bei 20 Tropfen hört ihr auf. Damit es gerecht ist: gleich große Stücke, gleiche Höhe, gleiche Pipette. Verschüttetes Wasser sofort aufwischen.',
      note: {
        mistake: 'Kinder tropfen unterschiedlich schnell oder aus verschiedener Höhe und vergleichen dann. Sie meinen, das dickste Material sei das beste. Beim Säulendiagramm malen sie bei „20+“ eine leere Säule, weil nichts durchkam.',
        words: 'Sag: „Ein fairer Test ändert nur eine Sache: das Material.“ Frag: „Nach wie vielen Tropfen kam Wasser durch? Was sagen eure Zahlen über den Regenschirm?“',
        watch: 'Auf dem leichteren Blatt testen die Kinder drei Dächer und kreisen nur nass oder trocken ein. Auf dem Blatt für alle schreiben sie für fünf Dächer die Zahl der Tropfen und malen ein Säulendiagramm. Auf dem schwereren ergänzen sie Sätze über den besten Regenschirm und das beste Handtuch. Erwartet: Frischhaltefolie und Alufolie trocken (20+); Küchenpapier, Papier und Stoff nass. Für ein Handtuch zählt Stoff, weil er Wasser aufsaugt; Küchenpapier zählt auch.',
      },
    },
    '2:take-apart-build': {
      title: 'Zerlegen und etwas Neues bauen',
      objective: 'Die Kinder bauen mit zehn Bausteinen ein Bauwerk, nehmen es auseinander, bauen aus denselben Teilen etwas Neues und erklären, dass ein Satz Teile viele Dinge ergeben kann.',
      routine: 'Jedes Paar bekommt genau zehn Bausteine, zum Beispiel Steckwürfel oder Holzklötze. Zuerst bauen alle ein Haus, das ein Kind am Smartboard oder an der Tafel vorgibt. Ein Kind zählt die Steine, das andere zeichnet es. Dann nehmen sie es auseinander und bauen etwas ganz anderes: ein Auto, einen Turm, eine Brücke. Wieder zählen. Zum Schluss stellt ihr alle zweiten Bauwerke in eine Ausstellung.',
      note: {
        mistake: 'Kinder lassen beim zweiten Bauwerk Steine übrig oder holen neue dazu. Sie meinen, ein höheres Bauwerk habe mehr Steine. Beim Zeichnen malen sie nicht alle Steine.',
        words: 'Sag: „Aus denselben Teilen kann man etwas Neues bauen. So machen es auch Menschen mit alten Dingen.“ Frag: „Wie viele Steine hat dein neues Bauwerk? Hast du alle benutzt?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder beide Bauwerke. Auf dem Blatt für alle schreiben sie die Zahl der Bausteine dazu und kreisen ein, ob beide gleich viele haben: ja, beide haben 10. Auf dem schwereren schreiben sie zusätzlich, wie sie umgebaut haben. Es zählt jedes Bauwerk, wenn alle zehn Steine verbaut sind. Sprich danach kurz über echte Beispiele: alte Möbel, aus denen etwas Neues wird.',
      },
    },
    // ── Klasse 2: Warm und kalt ────────────────────────────────────────────────────────────────────────────────────
    '2:thermometer-celsius': {
      title: 'Das Thermometer: Wir lesen Grad Celsius ab',
      objective: 'Die Kinder lesen Thermometer in Grad Celsius ab, in Zehner- und Zweierschritten und unter null, kennen Bezugswerte (0 °C Wasser gefriert, 20 °C im Klassenzimmer, 37 °C ein gesunder Mensch, 100 °C Wasser kocht) und ordnen Tage von kalt nach warm.',
      routine: 'Ihr stellt drei Becher auf: Eiswasser, Wasser aus dem Hahn, handwarmes Wasser. Jede Gruppe hält ein Thermometer nacheinander hinein, wartet eine Minute und liest ab: Wo endet die rote Säule? Dann hängt ihr ein Thermometer vor das Fenster und eines in die Klasse und lest eine Woche lang jeden Morgen ab. Thermometer aus Glas nur festhalten, nicht schütteln.',
      note: {
        mistake: 'Kinder lesen den oberen Rand der Skala statt das Ende der Säule ab. Zwischen zwei Zahlen zählen sie die Striche als Einer, obwohl sie in Zweierschritten gehen. Unter null lesen sie −4 als 4 oder zählen nach oben statt nach unten.',
        words: 'Sag: „Schau, wo die Säule aufhört. Zähle die Striche von der letzten Zahl aus.“ Frag: „Wie viel ist ein Strich wert? Ist −5 °C wärmer oder kälter als 0 °C?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder drei Thermometer in Zehnerschritten ab und verbinden vier Temperaturen mit dem, was passt. Auf dem Blatt für alle lesen sie in Zweierschritten ab, auch unter null, und kreuzen richtig oder falsch an. Auf dem schwereren lesen sie fünf Tage in Einerschritten mit Fünfer-Beschriftung ab und ordnen von kalt nach warm (Montag 12 °C bis Freitag 25 °C). Beim echten Ablesen sind kleine Abweichungen normal.',
      },
    },
    '2:ice-melt-fastest': {
      title: 'Wo schmilzt das Eis am schnellsten?',
      objective: 'Die Kinder legen gleich große Eiswürfel in die Sonne, in den Schatten, auf ein Metallblech und in einen Handschuh, schauen alle zehn Minuten nach und finden heraus, wo das Eis am schnellsten und wo am langsamsten schmilzt.',
      routine: 'An einem sonnigen Tag legt jede Gruppe zur gleichen Zeit gleich große Eiswürfel auf Teller: einen in die Sonne, einen in den Schatten, einen auf ein Backblech im Schatten, einen eingewickelt in einen Wollhandschuh im Schatten. Ein Kind stellt den Wecker auf zehn Minuten, dann schaut ihr nach und malt, wie viel Eis noch da ist. Wer vermutet, dass der Handschuh das Eis schneller schmelzen lässt?',
      note: {
        mistake: 'Kinder meinen, der Handschuh mache warm und das Eis schmelze darin am schnellsten. Das Metallblech fühlt sich kalt an, also glauben sie, dort schmelze es langsam. Sie nehmen verschieden große Würfel oder legen sie zu verschiedenen Zeiten hin.',
        words: 'Sag: „Der Handschuh hält Wärme draußen, so wie er sie an deiner Hand drinnen hält. Metall leitet Wärme gut zum Eis.“ Frag: „Warum fühlt sich der Handschuh warm an? Woher kommt die Wärme?“',
        watch: 'Auf dem leichteren Blatt vergleichen die Kinder zwei Orte, Sonne und Schatten, und kreisen den schnellsten und den langsamsten ein. Auf dem Blatt für alle und dem schwereren kommen das Blech und der Handschuh im Schatten dazu; auf dem schwereren schreiben sie einen Satz zu Ende. Es zählt, was die Gruppe beobachtet hat. Erwartet: in der Sonne am schnellsten, im Handschuh am langsamsten.',
      },
    },
    '2:melt-freeze-back': {
      title: 'Schmelzen und wieder fest werden',
      objective: 'Die Kinder erwärmen Eis, Schokolade und Butter in dichten Beuteln, beobachten, wie sie schmelzen, kühlen sie wieder ab (Eis im Gefrierfach, Schokolade und Butter im Kühlschrank) und finden heraus, dass alle drei wieder fest werden.',
      routine: 'Jedes Kind bekommt drei kleine Zipp-Beutel: einen Eiswürfel, ein Stück Schokolade, ein Stück Butter. Die Kinder halten die Beutel in den warmen Händen oder legen sie ans sonnige Fenster. Nach einer Weile drücken sie vorsichtig: Was ist flüssig geworden? Dann kommen die Beutel in den Kühlschrank und der Eisbeutel ins Gefrierfach. Am nächsten Morgen prüft ihr. Frag vorher nach Allergien; nichts wird gegessen.',
      note: {
        mistake: 'Kinder meinen, geschmolzene Schokolade sei kaputt und werde nie wieder fest. Sie erwarten, dass die abgekühlte Schokolade wieder genau die alte Form hat. Dass Eis und Wasser derselbe Stoff sind, ist nicht allen klar.',
        words: 'Sag: „Durch Erwärmen werden sie flüssig. Durch Abkühlen werden sie wieder fest.“ Frag: „Ist es noch Schokolade? Was hat sich verändert, was ist gleich geblieben?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder Eis und Schokolade vorher, erwärmt und abgekühlt und kreisen ein, ob sie wieder fest wurden. Auf dem Blatt für alle und dem schwereren kommt die Butter dazu; auf dem schwereren ergänzen sie: „Durch Erwärmen wurden sie …, durch Abkühlen wurden sie …“. Erwartet: alle drei wieder fest, nur in neuer Form. Es zählt, was die Kinder wirklich gesehen haben. Erwärmt wird in der Sonne oder in einer Schüssel mit warmem Wasser, das du vorbereitest; heißes Wasser, Herd und Wasserkocher bleiben bei dir.',
      },
    },
    '2:changes-cannot-undo': {
      title: 'Veränderungen, die bleiben',
      objective: 'Die Kinder vergleichen Paare vorher und nachher (rohes Ei und Spiegelei, Brot und Toast, Kuchenteig und Muffin, nasser Ton und gebrannter Topf, Schokolade und geschmolzene Schokolade) und entscheiden, ob sich das Ding durch Abkühlen zurückverwandeln kann.',
      routine: 'Du bringst Paare mit, die du zu Hause vorbereitet hast: ein rohes und ein gekochtes Ei in einer Schale, eine Scheibe Brot und eine Scheibe Toast, etwas Kuchenteig und einen Muffin. Die Kinder dürfen schauen, fühlen und riechen. Dann legt ihr das Toastbrot in den Kühlschrank: Wird es wieder weich wie Brot? Rohes Ei nicht anfassen; danach Hände waschen.',
      note: {
        mistake: 'Kinder meinen, alles, was warm geworden ist, werde beim Abkühlen wieder wie vorher. Den Toast halten sie für Brot, das nur getrocknet ist. Bei Schmelzen und Backen sehen sie keinen Unterschied, weil beides mit Wärme geschieht.',
        words: 'Sag: „Manche Veränderungen gehen zurück, manche bleiben für immer.“ Frag: „Wenn du den Muffin in den Kühlschrank stellst, wird er wieder Teig?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder bei vier Paaren ein, ob sich das Ding zurückverwandeln kann. Auf dem Blatt für alle sind es mehr Paare. Auf dem schwereren sind es sechs Paare und ein Satz mit dem Wort aus dem Kasten: Alle Veränderungen, die nicht zurückgehen, brauchten Wärme. Erwartet: Schokolade, Butter und Eis können sich zurückverwandeln; Muffin, Toast, Spiegelei und der gebrannte Topf nicht.',
      },
    },
    '1:heat-in-everyday-life': {
      title: 'Wärme im Alltag',
      objective: 'Die Kinder sagen, welche Dinge Wärme nutzen und wobei die Wärme hilft (der Ofen gart Essen, der Wäschetrockner trocknet Wäsche, der Heizlüfter wärmt den Raum, der Wasserkocher kocht Wasser, das Bügeleisen glättet Kleidung), und wissen: Geräte, die heiß werden, benutzen nur Erwachsene.',
      routine: 'Ihr macht einen Rundgang durch die Schule und sucht Wärme: den Heizkörper unter dem Fenster, den Wasserkocher im Lehrerzimmer, die Spülmaschine in der Mensa. Die Kinder halten die Hand mit Abstand an den Heizkörper und spüren die warme Luft. Zurück in der Klasse zeigst du Bilder einer Küche: Wo ist es heiß? Rote Klebepunkte zeigen: Nur Erwachsene benutzen das.',
      note: {
        mistake: 'Kinder meinen, alles mit Strom nutze Wärme, auch der Ventilator. Ein Fahrrad halten manche für warm, weil man beim Fahren schwitzt. Sie glauben, ein Gerät sei nach dem Ausschalten sofort kalt.',
        words: 'Sag: „Wärme hilft uns beim Kochen, beim Trocknen und beim Heizen.“ Frag: „Was macht die Wärme beim Wäschetrockner? Wer darf den Wasserkocher benutzen?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei sechs Karten „nutzt Wärme“ oder „nutzt keine Wärme“ ein (der Ventilator und das Fahrrad nutzen keine Wärme). Auf dem Blatt für alle sind es vier Karten und zwei Fragen (der Wasserkocher bringt das Wasser zum Kochen). Auf dem schwereren sind es drei Karten, eine Frage und zwei Sätze über Wärme zu Hause; jeder passende Satz zählt.',
      },
    },
    // ── Klasse 2: Land und Wasser auf der Erde ─────────────────────────────────────────────────────────────────────
    '2:globe-toss': {
      title: 'Globus-Wurf: mehr Wasser oder mehr Land?',
      objective: 'Die Kinder werfen einen aufblasbaren Globusball im Kreis, halten fest, ob der rechte Daumen beim Fangen auf Wasser oder Land liegt, und schließen aus ihrer Strichliste, dass der größte Teil der Erde mit Wasser bedeckt ist.',
      routine: 'Die Klasse steht im Kreis mit einer Armlänge Abstand. Du wirfst den Globusball sanft und von unten zu einem Kind. Es fängt, schaut auf seinen rechten Daumen und ruft „Wasser“ oder „Land“. Zwei Kinder an der Tafel machen Striche. Vorher vermutet jedes Kind: Was kommt öfter? Nach 30 Würfen zählt ihr aus und vergleicht mit der Vermutung. Bei Unsicherheit (Daumen auf einer Küste) entscheidet, wo der größere Teil des Daumennagels liegt.',
      note: {
        mistake: 'Kinder meinen, auf der Erde gebe es mehr Land, weil sie auf Land leben und Karten oft Land in der Mitte zeigen. Sie schauen auf den ganzen Ball statt auf den Daumen. Nach zehn Würfen halten sie ihr Ergebnis schon für sicher.',
        words: 'Sag: „Je öfter wir werfen, desto genauer wird unser Ergebnis.“ Frag: „Was hast du vermutet? Was zeigt die Strichliste? Warum zählen wir so oft?“',
        watch: 'Auf dem leichteren Blatt werft ihr zehnmal; die Kinder schreiben W oder L, zählen und kreisen ein, wovon es mehr gab. Auf dem Blatt für alle sind es 30 Würfe mit Strichliste und Säulendiagramm. Auf dem schwereren ergänzen sie dazu die Sätze: „Der größte Teil der Erde ist bedeckt mit Wasser.“ Erwartet sind etwa 20 bis 22 Wasser-Fänge von 30, weil etwa drei Viertel der Erde Wasser sind; es zählt die Strichliste der Klasse.',
      },
    },
    '2:land-water-map': {
      title: 'Eine Karte von Land und Wasser',
      objective: 'Die Kinder malen eine Inselkarte mit Legende an (Land grün oder braun, Wasser blau), beschriften See, Fluss, Hügel und Meer und zeichnen eine eigene Insel mit Legende.',
      routine: 'In einer großen flachen Kiste formt ihr aus Knete oder feuchtem Sand eine Insel mit einem Hügel, einem See und einem Fluss, der ins Meer fließt. Dann gießt ihr blau gefärbtes Wasser rundherum. Die Kinder steigen auf einen Stuhl und schauen von oben: So sieht eine Karte aus. Sie legen grüne und blaue Papierschnipsel auf ein Foto der Insel und erklären die Farben.',
      note: {
        mistake: 'Kinder malen die Karte an, ohne die Legende zu beachten, und nehmen jede Farbe. See und Meer malen sie unterschiedlich blau, als wären sie verschieden. Den Fluss übersehen sie, weil er schmal ist, und malen ihn grün.',
        words: 'Sag: „Die Legende sagt, welche Farbe was bedeutet. Alles Wasser ist blau, auch der Fluss und der See.“ Frag: „Wo fließt der Fluss hin? Ist der See vom Land umgeben?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder zuerst die Legende an, dann Land und Wasser auf der Karte. Auf dem Blatt für alle schreiben sie dazu zu jeder Nummer das Wort aus dem Kasten (Hügel, Meer, Fluss, See). Auf dem schwereren zeichnen sie eine ausgedachte Insel mit fünf Dingen und machen eine Legende dazu; es zählt jede Insel mit Land und Wasser, in der jedes Zeichen erklärt ist.',
      },
    },
    '2:landform-model': {
      title: 'Ein Landschaftsmodell und seine Karte',
      objective: 'Die Kinder bauen in einer Kiste aus Sand oder Knete einen Berg, einen Hügel, ein Tal, eine Ebene und einen See, gießen wenig Wasser darauf, sehen, wo es sich sammelt, und zeichnen ihr Modell von der Seite und von oben.',
      routine: 'Jede Gruppe bekommt eine flache Kiste mit feuchtem Sand. Zuerst baut sie einen Berg und einen kleineren Hügel, drückt mit der Hand ein Tal dazwischen und streicht eine Ebene glatt. Dann gießt ein Kind aus einer Gießkanne mit Brause langsam Wasser darüber: Wohin fließt es? Wo bleibt es stehen? So entsteht der See. Ein Kind fotografiert das Modell von der Seite und von oben.',
      note: {
        mistake: 'Kinder halten Berg und Hügel für dasselbe. Vom Modell „von oben“ malen sie doch die Seitenansicht mit Spitzen. Den See bauen sie auf den Berg, wo das Wasser nicht stehen bleibt.',
        words: 'Sag: „Ein Hügel ist niedriger und runder als ein Berg. Wasser fließt immer nach unten und sammelt sich an der tiefsten Stelle.“ Frag: „Wie sieht der Berg von oben aus?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder ein, was sie gebaut haben, und malen ihr Modell. Auf dem Blatt für alle malen sie es von der Seite und von oben und beschriften drei Formen (Hügel, Tal, See). Auf dem schwereren beschriften sie fünf Formen und machen eine Legende, zum Beispiel ein Dreieck für den Berg. Es zählt, was das Kind wirklich gebaut hat.',
      },
    },
    '2:water-on-earth': {
      title: 'Wo ist Wasser auf der Erde?',
      objective: 'Die Kinder finden Wasser in Meer, Fluss, Pfütze, Regen, Schnee, Eis und auf einem verschneiten Berggipfel und ordnen es nach flüssig oder fest und Salzwasser oder Süßwasser.',
      routine: 'Ihr baut drei Stationen: In einer Schale schmilzt Schnee oder ein Eiswürfel, in einem Glas ist Leitungswasser, in einem zweiten Glas Salzwasser (ein Teelöffel Salz). Die Kinder fühlen das Eis, tauchen einen Finger ins Salzwasser und probieren einen Tropfen. Dann sucht ihr auf dem Globus: Wo ist das viele Blau? Wo ist das Weiße an den Polen? Nur Leitungs- und Salzwasser aus dem Glas probieren.',
      note: {
        mistake: 'Kinder halten Eis und Schnee nicht für Wasser. Sie meinen, ein zugefrorener Teich sei Salzwasser, weil das Meer im Winter auch kalt ist. Dass das meiste Wasser salzig ist, überrascht sie.',
        words: 'Sag: „Schnee und Eis sind festes Wasser. Das Meer ist salzig, Flüsse, Seen und Regen sind Süßwasser.“ Frag: „Ist das flüssig oder fest? Salzig oder nicht?“',
        watch: 'Auf dem leichteren Blatt kleben die Kinder sechs Karten unter „flüssiges Wasser“ oder „festes Wasser“. Auf dem Blatt für alle und dem schwereren gibt es vier Felder: flüssig oder fest, Salzwasser oder Süßwasser. Das Feld „fest, Salzwasser“ bleibt leer; sag vorher, dass ein Feld leer bleiben darf. Auf dem schwereren schreiben sie dazu: „Das meiste Wasser der Erde ist im Meer.“',
      },
    },
    '2:continents': {
      title: 'Die Kontinente beschriften',
      objective: 'Die Kinder finden die sieben Kontinente auf einer Weltkarte (Nordamerika, Südamerika, Europa, Asien, Afrika, Australien, Antarktis), beschriften sie und zeigen sie am Globus mit den Ozeanen dazwischen.',
      routine: 'Ihr legt die sieben Kontinente als große Pappformen in der Turnhalle auf den Boden, ungefähr an ihren Platz, mit blauen Tüchern als Ozeane dazwischen. Die Kinder hüpfen von Kontinent zu Kontinent und rufen die Namen. Zuerst sucht ihr Europa: Hier liegt Deutschland. Dann zeigt jedes Kind am Globus einen Kontinent, von dem es schon gehört hat, etwa weil Verwandte dort leben.',
      note: {
        mistake: 'Kinder halten Europa und Asien für getrennte Inseln; sie sind ein Stück Land. Australien verwechseln sie mit Österreich. Die Antarktis am unteren Rand halten sie für einen Kartenrand.',
        words: 'Sag: „Europa und Asien hängen zusammen. Die gestrichelte Linie zeigt, wo Menschen sie trennen.“ Frag: „Auf welchem Kontinent liegt Deutschland? Welcher Kontinent liegt ganz unten?“',
        watch: 'Jeder Kontinent hat eine Nummer, und die Nummern wechseln von Blatt zu Blatt. Auf dem leichteren Blatt stehen zwei Namen schon da, die anderen stehen im Kasten. Auf dem Blatt für alle schreiben die Kinder alle sieben mit Hilfe des Kastens. Auf dem schwereren gibt es keinen Kasten. Nimm einen Namen mit kleinen Schreibfehlern an, wenn er den richtigen Kontinent meint. Wer „Ozeanien“ statt „Australien“ schreibt, hat auch recht.',
      },
    },
    // ── Klasse 2: Pflanzen und Tiere ───────────────────────────────────────────────────────────────────────────────
    '2:plant-parts#teile-der-pflanze-und': {
      title: 'Teile der Pflanze und ihre Aufgaben',
      objective: 'Die Kinder ordnen jedem Teil der Pflanze seine Aufgabe zu: Die Wurzel nimmt Wasser auf, der Stängel hält die Pflanze aufrecht, das Blatt macht mit Sonnenlicht Nahrung, die Blüte lockt Bienen an, der Samen kann zu einer neuen Pflanze wachsen.',
      routine: 'Ihr stellt eine weiße Blume (Nelke oder Tulpe) in ein Glas mit blau gefärbtem Wasser. Am nächsten Tag sind die Blütenblätter blau: Das Wasser ist durch den Stängel nach oben gewandert. Dazu grabt ihr eine Pflanze vorsichtig aus dem Schulbeet aus, spült die Wurzeln ab und legt sie auf Zeitungspapier. Die Kinder legen Wortkarten an die Teile. Hände waschen.',
      note: {
        mistake: 'Kinder meinen, die Pflanze hole ihre ganze Nahrung mit der Wurzel aus der Erde; aus der Erde kommen aber nur Wasser und Mineralstoffe, die Nahrung macht das Blatt mit Sonnenlicht. Den Stängel halten sie nur für einen Griff. Den Samen kennen sie nicht als Teil der Pflanze, weil er erst spät kommt.',
        words: 'Sag: „Jeder Teil hat eine Aufgabe. Zusammen halten sie die Pflanze am Leben.“ Frag: „Wie kommt das Wasser von der Wurzel bis in die Blüte? Was macht das Blatt mit dem Sonnenlicht?“ Wenn du magst, stell vorher eine weiße Blume in blau gefärbtes Wasser.',
        watch: 'Das Blatt hat fünf Schilder. Die Kinder lesen jede Aufgabe, finden den Teil an der Pflanze und schreiben die Nummer seines Schildes. Prüfe mit dem Bild, nicht mit einer festen Nummer. Lies schwachen Lesern die Aufgaben vor; die Wörter „Nahrung“ und „aufrecht“ erklärst du vorher.',
      },
    },
    '3:flower-parts': {
      title: 'Aufbau der Blüte',
      objective: 'Die Kinder nehmen eine Blüte auseinander, finden und benennen Kelchblatt, Kronblatt, Staubblatt und Stempel und erklären, dass die Blüte der Teil der Pflanze ist, der Samen macht.',
      routine: 'Jedes Paar bekommt eine große Blüte, etwa eine Tulpe oder eine Lilie, und eine Lupe. Von außen nach innen zupfen die Kinder die Teile ab und kleben sie auf ein Blatt: zuerst die grünen Kelchblätter, dann die bunten Kronblätter, dann die Staubblätter mit dem gelben Pollen, in der Mitte der Stempel. Mit dem Finger tippen sie auf den Pollen. Lilienpollen färbt stark; danach Hände waschen.',
      note: {
        mistake: 'Kinder halten die Kronblätter für die ganze Blüte. Staubblatt und Stempel verwechseln sie. Die Wurzel im Wörterkasten halten sie für einen Teil der Blüte, weil sie zur Pflanze gehört.',
        words: 'Sag: „Die Blüte macht Samen. Pollen von den Staubblättern kommt zum Stempel, und unten im Stempel wachsen die Samen.“ Frag: „Welcher Teil hat die Knospe geschützt? Welcher macht Pollen?“',
        watch: 'Das Blatt hat vier nummerierte Teile. Die Kinder schreiben jeden Namen auf seine Linie und streichen im Kasten „Wurzel“ durch, weil die Wurzel zur Pflanze, aber nicht zur Blüte gehört. Prüfe mit dem Bild.',
      },
    },
    '2:be-a-pollinator': {
      title: 'Wir spielen Biene: Blüten bestäuben',
      objective: 'Die Kinder tragen mit einer Pfeifenputzer-Biene farbigen Kreidestaub von einer Papierblume zur anderen und erklären, dass Bienen und andere Insekten den Pollen von Blüte zu Blüte tragen, damit Pflanzen Samen bilden.',
      routine: 'Ihr bastelt Sonnenblumen aus Papier und streut in die Mitte jeder Blume eine andere Farbe Kreidestaub. Jedes Kind biegt aus einem Pfeifenputzer eine Biene. Die Bienen fliegen von Blume zu Blume und tupfen in die Mitte: Welche Farben bleiben am Pfeifenputzer hängen? Welche Blume hat am Ende fremde Farbe in der Mitte? Nach dem Spiel Hände waschen.',
      note: {
        mistake: 'Kinder meinen, Bienen besuchen Blüten nur für den Honig, und der Pollen sei Zufall. Sie glauben, eine Blume könne mit Pollen jeder Art Samen machen. Eine Blume, auf der die Biene war, malen sie an, auch wenn keine fremde Farbe hinkam.',
        words: 'Sag: „Unsere Kreide ist der Pollen. Eine Sonnenblume macht nur mit Pollen von einer anderen Sonnenblume Samen.“ Frag: „Welche Farbe hat die Biene mitgebracht? Was passiert, wenn keine Biene kommt?“',
        watch: 'Auf dem leichteren Blatt hat euer Garten zwei Sonnenblumen; die Kinder zeichnen den Weg der Biene, malen jeden Kreis in der fremden Kreidefarbe an und schreiben das Wort Pollen. Auf dem Blatt für alle sind es vier Sonnenblumen. Auf dem schwereren sind es vier, und sie schreiben einen Satz zu Ende, zum Beispiel: „… weil Bienen und andere Insekten den Pollen tragen.“ Es zählt, was die Kinder mit der Kreide wirklich gespielt haben.',
      },
    },
    '2:plants-light-water': {
      title: 'Der Kresse-Versuch: Pflanzen brauchen Licht und Wasser',
      objective: 'Die Kinder säen Kresse in vier Becher (hell und gegossen, hell und nicht gegossen, dunkel und gegossen, dunkel und nicht gegossen), ändern nur eine Sache, messen die Höhe in Zentimetern und finden heraus, was Kresse braucht.',
      routine: 'Jede Gruppe legt Watte in vier Becher, streut gleich viele Kressesamen darauf und beschriftet A bis D. Zwei Becher kommen auf die Fensterbank, zwei in einen Schrank. Zwei werden jeden Tag mit gleich viel Wasser gegossen, zwei nicht. Alle zwei Tage messt ihr mit dem Lineal die Höhe und notiert die Farbe. Nach einer Woche dürfen die Kinder die gesunde Kresse probieren.',
      note: {
        mistake: 'Kinder ändern zwei Dinge gleichzeitig und wissen dann nicht, woran es lag. Die hohe gelbe Kresse aus dem Schrank halten sie für die gesündeste. Ohne Wasser erwarten sie, dass die Samen nur langsamer keimen.',
        words: 'Sag: „Im Dunkeln wächst die Kresse in die Höhe, weil sie das Licht sucht, bleibt aber gelb und dünn.“ Frag: „Welcher Becher ist am höchsten? Welcher ist grün und gesund? Was hat dem anderen gefehlt?“',
        watch: 'Auf dem leichteren Blatt vergleichen die Kinder zwei Becher, gegossen und nicht gegossen. Auf dem Blatt für alle sind es vier Becher, hell oder dunkel, gegossen oder nicht. Auf dem schwereren lesen sie eine Tabelle in Zentimetern: Becher A (dunkel, gegossen) ist am höchsten, Becher D (hell, gegossen) ist grün und gesund; am Tag 4 hat D 4 cm. Euer echter Versuch kann andere Zahlen bringen; es zählt, was ihr gemessen habt.',
      },
    },
    '2:plants-for-habitats': {
      title: 'Pflanzen für jeden Lebensraum',
      objective: 'Die Kinder beobachten Kaktus, Farn und Seerose (oder Fotos), beschreiben Stamm und Blätter und ordnen jede Pflanze dem Lebensraum zu, in dem sie am besten wächst: Wüste, schattiger Waldboden, Teich.',
      routine: 'Du stellst einen kleinen Kaktus, einen Farn und ein Foto einer Seerose auf den Tisch. Die Kinder fühlen vorsichtig den dicken Stamm des Kaktus (mit einem Handschuh, die Stacheln stechen), streichen über die großen, dünnen Farnwedel und legen ein Seerosenblatt aus Moosgummi in eine Schale Wasser: Es schwimmt. Dann legt ihr Bilder von Wüste, Wald und Teich dazu.',
      note: {
        mistake: 'Kinder meinen, der Kaktus brauche gar kein Wasser. Den Farn halten sie für ein Unkraut oder einen jungen Baum. Von der Seerose glauben sie, sie schwimme frei, ohne Wurzeln im Teichboden.',
        words: 'Sag: „Jede Pflanze hat Teile, die zu ihrem Lebensraum passen.“ Frag: „Wozu braucht der Kaktus den dicken Stamm? Warum hat der Farn so große Blätter?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder drei Pflanzen mit drei Orten. Auf dem Blatt für alle kreisen sie dazu ein, was jeder Pflanze hilft (Kaktus: ein dicker Stamm voll Wasser; Farn: große Blätter für wenig Licht; Seerose: Blätter, die schwimmen). Auf dem schwereren schreiben sie zu jeder Pflanze einen Satz mit einem passenden Grund. Es zählt der Pflanzenteil als Grund.',
      },
    },
    '2:life-cycles': {
      title: 'Metamorphose: vom Ei zum erwachsenen Tier',
      objective: 'Die Kinder beschriften die Stufen des Schmetterlings (Ei, Raupe, Puppe, Schmetterling) und ordnen junge Stufen (Kaulquappe, Raupe, Puppe, Larve) dem Tier zu, das daraus wird: Schmetterling, Frosch oder Marienkäfer.',
      routine: 'Im Frühling sucht ihr auf Brennnesseln am Schulrand nach Raupen oder an Rosen nach Marienkäferlarven; ihr schaut nur, ihr nehmt nichts mit. Sonst zeigst du einen kurzen Film. Dann legt jede Gruppe Bildkarten in drei Reihen: Schmetterling, Frosch, Marienkäfer. Die Kinder staunen oft, wie stachelig die Marienkäferlarve aussieht, und raten zuerst falsch.',
      note: {
        mistake: 'Kinder meinen, aus der Kaulquappe werde ein Fisch oder aus der Raupe ein Wurm. Die Marienkäferlarve halten sie für ein anderes Tier. Im Wörterkasten schreiben sie Kaulquappe unter ein Schmetterlingsbild.',
        words: 'Sag: „Manche Junge sehen ganz anders aus als ihre Eltern. Sie verwandeln sich beim Wachsen. Das heißt Metamorphose.“ Frag: „Zu welchem Tier gehört diese Stufe? Woran erkennst du es?“',
        watch: 'Beim Schmetterling schreiben die Kinder Ei, Raupe, Puppe und Schmetterling unter die Bilder und lassen „Kaulquappe“ weg. Beim zweiten Blatt kommt jeder Buchstabe unter Schmetterling, Frosch oder Marienkäfer; manche Kästchen bleiben leer. Frosch: Laich, Kaulquappe, Kaulquappe mit Beinen, junger Frosch; Marienkäfer: stachelige Larve, Puppe am Blatt.',
      },
    },
    // ── Klasse 2: Gesund bleiben ───────────────────────────────────────────────────────────────────────────────────
    '2:three-ways-healthy': {
      title: 'Gesund an Körper, Gefühlen und mit Freunden',
      objective: 'Die Kinder ordnen gesunde Handlungen drei Teilen zu (mein Körper: schlafen, essen, sich bewegen; meine Gefühle: tief durchatmen, über eine Sorge reden, malen; meine Freundschaften: teilen, abwechseln, zum Mitspielen einladen) und nennen zu jedem Teil etwas, das sie selbst tun.',
      routine: 'Ihr baut ein Gesundheits-Haus aus drei Kartons: Körper, Gefühle, Freundschaften. Jedes Kind zieht eine Karte, spielt sie kurz vor (rennt auf der Stelle, atmet tief, lädt ein anderes Kind ein) und legt sie in den passenden Karton. Dann fragt ihr: Was hast du heute schon für deinen Körper getan? Für deine Gefühle? Für eine Freundschaft? Jedes Kind darf etwas sagen, keins muss.',
      note: {
        mistake: 'Kinder meinen, gesund heiße nur Essen und Sport. Malen halten sie für reine Freizeit, nicht für etwas, das Gefühlen guttut. Manche Karten passen für sie in zwei Teile, und sie wissen nicht, wohin.',
        words: 'Sag: „Gesund sein heißt: Deinem Körper, deinen Gefühlen und deinen Freundschaften geht es gut.“ Frag: „Wem tut das am meisten gut: deinem Körper, deinen Gefühlen oder einer Freundschaft?“',
        watch: 'Auf dem leichteren Blatt kleben die Kinder sechs Karten unter die drei Teile. Auf dem Blatt für alle sind es mehr Karten mit „malen, damit es mir besser geht“. Auf dem schwereren sind es neun Karten, und sie schreiben unter jeden Teil etwas, das sie selbst tun. Wenn ein Kind eine Karte gut begründet einem anderen Teil zuordnet (schnell rennen mit Freunden), nimm es an.',
      },
    },
    '2:health-goal': {
      title: 'Mein Gesundheitsziel und wer mir hilft',
      objective: 'Die Kinder wählen ein Gesundheitsziel (mittags Wasser trinken, zwei Minuten Zähne putzen, jeden Tag draußen toben, pünktlich ins Bett gehen), schreiben Schritte und einen Erwachsenen, der hilft, und halten das Ziel zwei Wochen lang fest.',
      routine: 'Ihr putzt gemeinsam zwei Minuten lang Zähne in der Luft mit einer Sanduhr, damit alle spüren, wie lang zwei Minuten sind. Dann stellst du die vier Ziele vor, mit einem Bild an der Tafel. Jedes Kind wählt eins und überlegt: Was mache ich zuerst? Was jeden Tag? Gemeinsam schreibt ihr einen Elternbrief, damit ein Erwachsener zu Hause mitmacht und die Sonnen bestätigt.',
      note: {
        mistake: 'Kinder wählen zu große Ziele („nie mehr Süßes“). Den ersten Schritt verwechseln sie mit dem Ziel. Nach einem vergessenen Tag geben sie auf.',
        words: 'Sag: „Ein gutes Ziel ist klein und jeden Tag schaffbar. Wenn du es einmal vergisst, machst du am nächsten Tag weiter.“ Frag: „Was machst du zuerst? Wer erinnert dich?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder ein Ziel ein, malen den Erwachsenen, der hilft, und malen an jedem geschafften Tag eine Sonne an. Auf dem Blatt für alle schreiben sie ihr Ziel und zwei Schritte. Auf dem schwereren schreiben sie dazu, was sie tun, wenn sie es vergessen, und warum das Ziel wichtig ist. Es gibt keine falsche Antwort; nach zwei Wochen fragst du jedes Kind, was gut geklappt hat. Kein Kind wird für wenige Sonnen getadelt.',
      },
    },
    '2:doctor-or-dentist': {
      title: 'Zum Kinderarzt oder zum Zahnarzt?',
      objective: 'Die Kinder entscheiden, ob ein Kind zum Kinderarzt, zum Zahnarzt geht oder ob die Eltern zu Hause helfen, wissen, was man zum Kinderarzt mitnimmt, und ordnen die Schritte eines Arztbesuchs.',
      routine: 'Ihr baut eine Spiel-Arztpraxis: Anmeldung mit Versichertenkarte aus Pappe, Wartezimmer mit Stühlen, Behandlungszimmer mit Stethoskop und Holzspatel. Kinder spielen Patient, Arzthelferin und Ärztin. Du liest Situationen vor: Ein Milchzahn wackelt. Das Kind hat seit gestern hohes Fieber. Die Kinder zeigen mit Karten, wohin es geht. Erzähl, dass ein wackelnder Milchzahn ganz normal ist.',
      note: {
        mistake: 'Kinder schicken jedes Kind mit einer kleinen Schürfwunde zum Arzt. Zahnschmerzen ordnen sie dem Kinderarzt zu. Die Versichertenkarte und das gelbe Kinder-Untersuchungsheft kennen sie nicht.',
        words: 'Sag: „Kleine Wunden versorgen die Eltern zu Hause. Bei hohem Fieber oder Schmerzen, die bleiben, geht man zum Kinderarzt, bei Zahnschmerzen zum Zahnarzt.“ Frag: „Was nimmst du mit?“',
        watch: 'Auf dem leichteren Blatt sind es sieben Kinder (der wackelnde Milchzahn: Eltern helfen zu Hause; die abgebrochene Zahnecke: Zahnarzt; Ohrenschmerzen seit zwei Tagen: Kinderarzt) und eine Frage, was man mitnimmt. Auf dem Blatt für alle sind es acht Kinder. Auf dem schwereren sind es fünf Kinder, die vier Schritte beim Kinderarzt (Anmeldung mit Versichertenkarte, Wartezimmer, Untersuchung, Apotheke) und ein Satz, was beim Arztbesuch hilft. Angst vor dem Arzt ist normal; sprich freundlich darüber.',
      },
    },
    '2:germs-and-vaccines': {
      title: 'Wie Keime sich verbreiten und wie Impfen hilft',
      objective: 'Die Kinder sagen, wie Keime sich verbreiten (Husten und Niesen, schmutzige Hände, geteilte Becher) und was sie aufhält (Hände mit Seife waschen, in die Armbeuge husten, den eigenen Becher benutzen, krank zu Hause bleiben), und dass Impfungen dem Körper helfen, sich gegen manche Keime zu wehren.',
      routine: 'Du reibst etwas Glitzer in deine Hände und gibst drei Kindern die Hand; danach finden sich Glitzerspuren an Türklinke, Stiften und Gesichtern. Dann waschen sich die Kinder die Hände: einmal nur kurz mit Wasser, einmal 20 Sekunden mit Seife, während sie zweimal „Zum Geburtstag viel Glück“ summen. Wo ist noch Glitzer? Zum Schluss niest ihr in die Armbeuge. Glitzer nicht in die Augen.',
      note: {
        mistake: 'Kinder meinen, Keime gebe es nur bei kranken Menschen. Kurz mit Wasser abspülen halten sie für Händewaschen. Impfen verwechseln sie mit einem Medikament, das man nimmt, wenn man krank ist.',
        words: 'Sag: „Keime sind so klein, dass man sie nicht sieht. Eine Impfung bringt dem Körper bei, sich gegen manche Keime zu wehren, bevor man krank wird.“ Frag: „Verbreitet das Keime, oder hält es sie auf?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Karten „verbreitet Keime“ oder „hält Keime auf“ ein. Auf dem Blatt für alle sind es drei Karten und zwei Aufgaben (aus dem eigenen Becher trinken). Auf dem schwereren sind es drei Karten, zwei Aufgaben (wenn viele geimpft sind, kommen weniger Keime zu Menschen, die sehr krank werden könnten) und ein eigener Satz. Ob ein Kind geimpft ist, ist Sache der Familie: Frag nicht danach.',
      },
    },
    '2:signs-after-a-bite': {
      title: 'Zeckenstich: absuchen und Bescheid sagen',
      objective: 'Die Kinder unterscheiden einen normalen Stich (ein kleiner juckender Hubbel) von Warnzeichen nach einem Zeckenstich (ein roter Ring, der größer wird, Fieber, Kopfweh, große Müdigkeit), suchen ihren Körper nach dem Spielen im Gras ab und sagen es einem Erwachsenen.',
      routine: 'Du zeigst eine Zecke in einem verschlossenen Röhrchen oder ein großes Foto und malst einen Punkt in Zeckengröße an die Tafel. Dann üben Paare das Absuchen an einer großen Puppe oder an Bildkarten: Kniekehlen, Achseln, hinter den Ohren, am Haaransatz, am Bauchnabel. Regel: Eine Zecke entfernt immer ein Erwachsener, und nach einem Stich schaut ihr die Stelle noch einige Wochen an.',
      note: {
        mistake: 'Kinder halten jeden Stich für gefährlich oder keinen. Den roten Ring halten sie für einen normalen Mückenstich, weil er nicht juckt. Sie meinen, eine Zecke springe von Bäumen.',
        words: 'Sag: „Zecken sitzen im hohen Gras und an Büschen und krabbeln an warme Stellen. Die meisten Stiche jucken nur. Ein roter Ring, der größer wird, ist ein Warnzeichen. Eine Zecke ziehst du nicht selbst heraus: Das macht ein Erwachsener.“ Frag: „Wo suchst du nach dem Spielen? Wem sagst du es?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Karten „Warnzeichen“ oder „normaler Stich“ ein. Auf dem Blatt für alle sind es drei Karten und zwei Aufgaben (einem Erwachsenen vom Zeckenstich erzählen; den Körper absuchen). Auf dem schwereren sind es drei Karten, zwei Aufgaben (abends den ganzen Körper absuchen, nicht nur die Schuhe) und ein eigener Satz. Zecken können in ganz Deutschland Borreliose übertragen, vor allem im Süden auch FSME.',
      },
    },
    // ── Klasse 2: Was in unserem Essen steckt ──────────────────────────────────────────────────────────────────────
    '1:vitamins-and-minerals': {
      title: 'Vitamine und Mineralstoffe im Essen',
      objective: 'Die Kinder ordnen Lebensmittel ihrer Gruppe zu (Obst, Gemüse, Milchprodukte, Fisch, Fleisch und Eier) und sagen, was sie dem Körper geben: Vitamin C aus Orangen und Paprika hilft, gesund zu bleiben, Vitamin A aus Möhren den Augen, Kalzium aus Milch den Knochen, Eisen aus Linsen und Haferflocken dem Blut.',
      routine: 'Ihr macht einen Bunten Teller: Auf einem großen Tisch liegen Orangenspalten, Paprikastreifen, Möhrensticks, Käsewürfel und Haferflocken. Jede Gruppe legt Lebensmittel auf Teller mit den Gruppenschildern und hängt ein Kärtchen dazu: Vitamin C, Vitamin A, Kalzium, Eisen. Wer möchte, probiert danach. Frag vorher nach Allergien und Unverträglichkeiten; Hände waschen vor dem Essen.',
      note: {
        mistake: 'Kinder meinen, Vitamine gebe es nur in Obst oder als Tabletten. Den Schinken ordnen sie dem Gemüse zu, weil er auf dem Brot liegt. Möhre und Banane verwechseln sie, wenn sie die Gruppe nach der Farbe wählen.',
        words: 'Sag: „Jede Gruppe gibt dem Körper etwas anderes. Darum essen wir bunt.“ Frag: „Zu welcher Gruppe gehört es? Was hilft deinen Augen? Was macht deine Knochen stark?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei fünf Lebensmitteln die Gruppe ein. Auf dem Blatt für alle sind es drei und zwei Zuordnungen (Orange: Vitamin C; Möhre: Vitamin A für die Augen). Auf dem schwereren sind es drei, zwei Fragen (Fleisch, Linsen und Haferflocken geben Eisen für das Blut) und ein eigener Satz. Kein Lebensmittel ist „böse“: Kinder, die kein Fleisch essen, finden Eisen auch in Linsen und Haferflocken.',
      },
    },
    '1:portion-size': {
      title: 'Wie groß ist eine Portion? Die Hand als Maß',
      objective: 'Die Kinder messen Portionen mit der eigenen Hand (ein Apfel so groß wie die Faust, Gemüse zwei Hände voll, eine Scheibe Brot so groß wie die ganze Hand, Butter so groß wie die Daumenspitze, Käse zwei Finger) und entscheiden, ob eine Portion gerade richtig oder zu viel ist.',
      routine: 'Jedes Kind legt seine Faust neben einen Apfel: Passt es? Dann formt es zwei Hände zu einer Schale und füllt sie mit Brokkoliröschen oder Salatblättern aus Papier. Ihr vergleicht: Die Faust eines Kindes ist kleiner als deine, also ist auch seine Portion kleiner. Zum Schluss streicht jedes Kind auf ein Stück Brot so viel Butter, wie seine Daumenspitze groß ist.',
      note: {
        mistake: 'Kinder vergleichen mit der Hand der Lehrerin oder eines Erwachsenen. Faust, Handfläche und ganze Hand verwechseln sie. Sie meinen, beim Gemüse sei eine kleine Portion besser.',
        words: 'Sag: „Deine Hand wächst mit dir mit. Darum ist sie ein gutes Maß für deine Portion.“ Frag: „Ist das so groß wie deine Faust oder wie deine Handfläche? Ist das gerade richtig oder zu viel?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt verbinden die Kinder vier Portionen mit ihrem Handmaß (Butter: Daumenspitze; Brot: ganze Hand). Auf dem Blatt für alle sind es drei Portionen und drei Karten „gerade richtig“ oder „zu viel“. Auf dem schwereren sind es vier Portionen (Weintrauben: eine Hand voll; Brokkoli: zwei Hände voll), zwei Karten und ein eigener Satz. Das Handmaß stammt vom Bundeszentrum für Ernährung. Sprich über Portionen, nie über das Gewicht eines Kindes.',
      },
    },
    '2:nutrients-and-healthier-choices': {
      title: 'Die gesündere Wahl treffen',
      objective: 'Die Kinder sagen, was Nährstoffe dem Körper geben (Kohlenhydrate Kraft, Eiweiß Muskeln, Fett einen Vorrat an Kraft, Vitamine, Mineralstoffe und Wasser Gesundheit), ordnen Lebensmittel dem Nährstoff zu, den sie vor allem geben, und wählen in jeder Gruppe die gesündere Möglichkeit.',
      routine: 'Ihr legt Paare aus echten Lebensmitteln oder Verpackungen nebeneinander: Vollkornbrot und Weißbrot, Naturjoghurt und ein Eis am Stiel, ein Glas Milch und ein Milchshake, eine Kartoffel und eine Tüte Pommes. Die Kinder stellen sich zu dem, was sie öfter essen würden, und sagen warum. Dann stellt ihr ein Ernährungskreis-Plakat auf und klebt jedes Paar in seine Gruppe.',
      note: {
        mistake: 'Kinder meinen, die gesündere Wahl heiße, eine ganze Gruppe wegzulassen. Fett halten sie für schlecht. Pommes ordnen sie nicht den Kartoffeln zu, weil sie anders aussehen.',
        words: 'Sag: „In jeder Gruppe gibt es eine gesündere Wahl: Vollkorn, frisches Obst, gekocht statt frittiert, Milch statt Milchshake.“ Frag: „Aus welcher Gruppe ist das? Was ist hier die gesündere Wahl?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Lebensmitteln den Nährstoff ein. Auf dem Blatt für alle sind es drei und zwei Wahlen (ein Glas Milch; rohe Möhren). Auf dem schwereren sind es zwei Lebensmittel, drei Wahlen (gegrillte Hähnchenbrust, Naturjoghurt, Vollkornreis) und ein eigener Satz. Keine Familie wird für ihr Essen beurteilt; ein Eis gehört auch mal dazu.',
      },
    },
    '1:common-food-allergies': {
      title: 'Allergien kennen, Freunde schützen',
      objective: 'Die Kinder nennen häufige Lebensmittel, die Allergien auslösen (Milch, Eier, Erdnüsse, Nüsse, Weizen, Soja, Fisch, Krebstiere, Sesam), finden einen Snack, der für ein Kind mit Allergie nicht sicher ist, und zeigen Rücksicht: kein Essen teilen oder tauschen, Hände waschen, zusammen spielen.',
      routine: 'Du zeigst leere Verpackungen und liest vor, wo auf der Zutatenliste die Allergene fett gedruckt sind: Milch, Ei, Weizen, Erdnüsse. Die Kinder suchen mit der Lupe auf weiteren Packungen. Dann spielt ihr eine Pausenszene: Ein Kind bietet einem anderen einen Keks an, das andere sagt: „Nein danke, ich bin allergisch.“ Wie reagiert ihr freundlich? Fragt die Eltern vorher, welche Allergien es in der Klasse gibt.',
      note: {
        mistake: 'Kinder meinen, ein bisschen von einem Allergen schade nicht. Allergie verwechseln sie mit „mag ich nicht“. Ein Kind mit Allergie halten manche für mäkelig und lassen es beim Essen außen vor.',
        words: 'Sag: „Schon eine winzige Menge kann ein Kind mit Allergie sehr krank machen. Darum teilen und tauschen wir kein Essen.“ Frag: „Was darf Mia nicht essen? Was kannst du tun, damit sie sich wohlfühlt?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder in drei Reihen das Lebensmittel ein, das oft eine Allergie auslöst (Brot, Fisch, Milch). Auf dem Blatt für alle sind es zwei Reihen und drei Karten „hilft dem Kind“ oder „schadet dem Kind“. Auf dem schwereren sind es zwei Fragen (Erdnussbutter; Käse bei einer Milchallergie), drei Karten und ein eigener Satz. Ein Kind mit Allergie wird nie vorgeführt; es erzählt nur, wenn es möchte.',
      },
    },
    // ── Klasse 2: Gefühle, Freundschaft und Schutz ─────────────────────────────────────────────────────────────────
    '2:thoughts-feelings-i-message': {
      title: 'Gedanken, Gefühle und sagen, was ich brauche',
      objective: 'Die Kinder verbinden einen Gedanken mit dem Gefühl, das er macht („Keiner will mit mir spielen“ macht einsam, „Ich versuche es noch einmal“ macht zuversichtlich), wählen eine ruhige Art, ein Gefühl zu sagen, und üben die Ich-Botschaft.',
      routine: 'Du spielst mit zwei Handpuppen dieselbe Situation zweimal: Ein Turm fällt um. Die erste Puppe denkt laut „Ich kann gar nichts“ und lässt die Schultern hängen. Die zweite denkt „Ich baue ihn noch mal, diesmal breiter“ und macht weiter. Die Kinder sagen, wie sich jede Puppe fühlt. Dann übt ihr Ich-Botschaften mit einem Redestein: „Ich fühle mich …, wenn … Ich brauche …“.',
      note: {
        mistake: 'Kinder meinen, Gefühle kommen von allein und Gedanken hätten nichts damit zu tun. Statt einer Ich-Botschaft sagen sie „Du bist schuld“. Ruhig sagen verwechseln sie mit gar nichts sagen.',
        words: 'Sag: „Was du denkst, verändert, wie du dich fühlst. Du darfst jedes Gefühl sagen, mit ruhiger Stimme und freundlichen Worten.“ Frag: „Welcher Gedanke steckt dahinter? Was brauchst du jetzt?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Gedanken das Gefühl ein (traurig, wütend, einsam, besorgt). Auf dem Blatt für alle sind es drei Gedanken und zwei Aufgaben (Mia meldet sich und fragt, ob sie etwas essen darf). Auf dem schwereren sind es drei Gedanken, zwei Aufgaben und eine eigene Ich-Botschaft. Wenn ein Kind ein anderes Gefühl begründet, sprich darüber; dieselbe Situation kann verschiedene Gefühle machen.',
      },
    },
    '2:reading-feelings-clues': {
      title: 'Gefühle erkennen: Gesicht, Körper, Worte',
      objective: 'Die Kinder erkennen an Hinweisen in Gesicht, Körper und Stimme, wie sich jemand fühlt (begeistert, wütend, traurig, müde, überrascht, ängstlich), denken sich in den anderen hinein und überlegen, was hilft.',
      routine: 'Ihr spielt Gefühle-Pantomime: Ein Kind zieht eine Gefühlskarte und zeigt das Gefühl nur mit Gesicht und Körper (verschränkte Arme, hängende Schultern, Gähnen, große Augen). Die anderen raten und sagen, woran sie es erkannt haben. In der zweiten Runde darf das Kind einen Satz sagen, aber mit passender Stimme. Zum Schluss fragt ihr: Was würde diesem Kind jetzt helfen?',
      note: {
        mistake: 'Kinder achten nur auf das Gesicht und übersehen den Körper. Wütend und traurig verwechseln sie, wenn jemand nach unten schaut. Sie meinen, sie wüssten sicher, was der andere fühlt, statt nachzufragen.',
        words: 'Sag: „Gesicht, Körper und Stimme geben Hinweise. Ganz sicher weißt du es, wenn du fragst.“ Frag: „Welche Hinweise siehst du? Was könntest du sagen?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Kindern das Gefühl ein (begeistert, wütend, traurig, müde). Auf dem Blatt für alle sind es vier Kinder mit überrascht und zwei Fragen (das neue Kind ist vielleicht schüchtern oder fühlt sich ausgeschlossen). Auf dem schwereren sind es drei Kinder, eine Frage (Jakob, dem das Eis heruntergefallen ist) und ein eigener Satz, wie sie helfen würden.',
      },
    },
    '2:good-friends-fix-a-friendship': {
      title: 'Gute Freunde und eine Freundschaft wieder heilen',
      objective: 'Die Kinder unterscheiden, was einen guten Freund ausmacht (freundlich, ehrlich, gerecht, hört zu, man kann ihm vertrauen) und was nicht (lügen, schlechtmachen, eifersüchtig sein), und heilen eine Freundschaft in Schritten: beruhigen, reden und zuhören, entschuldigen, zusammen eine Lösung finden.',
      routine: 'Ihr legt einen Freundschafts-Weg aus drei Teppichfliesen: Auf der ersten beruhigen sich zwei Kinder und atmen tief durch, auf der zweiten sagt jedes, was passiert ist, und das andere hört zu, auf der dritten sucht ihr zusammen eine Lösung. Du liest eine Streitlage vor (Lea hat Jonas’ Bild schlecht gemacht), zwei Freiwillige gehen den Weg. Die Klasse hilft mit Ideen.',
      note: {
        mistake: 'Kinder meinen, ein guter Freund mache immer, was man will. Eifersucht („wird sauer, wenn du mit anderen spielst“) halten sie für ein Zeichen großer Freundschaft. Beim Streit wollen sie sofort die Lösung, ohne sich zu beruhigen.',
        words: 'Sag: „Erst beruhigen, dann reden und zuhören, dann eine Lösung finden. Eine Entschuldigung für deinen Teil hilft.“ Frag: „Was macht einen guten Freund aus? Was war dein Teil am Streit?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Karten „ein guter Freund“ oder „kein guter Freund“ ein. Auf dem Blatt für alle sind es drei Karten und zwei Aufgaben (sich entschuldigen und sagen, was am Bild gefällt; sich beim Aussuchen abwechseln). Auf dem schwereren sind es zwei Karten, drei Schritte zum Nummerieren (beruhigen, reden, Lösung), eine Aufgabe und ein eigener Satz. Kein echter Streit der Klasse wird vorgespielt.',
      },
    },
    '2:reporting-or-tattling': {
      title: 'Petzen oder Hilfe holen?',
      objective: 'Die Kinder unterscheiden Hilfe holen (einem Erwachsenen etwas sagen, damit jemand sicher ist) von Petzen (etwas Kleines verraten, damit jemand Ärger bekommt), sagen, wie Mobbing schadet, und wissen: Ist jemand verletzt oder in Gefahr, ist Bescheid sagen nie petzen.',
      routine: 'Ihr spielt Ampel: Du liest kurze Situationen vor („Ben hat über den Rand gemalt.“ „Ein Junge ist von der Schaukel gefallen und hält seinen Arm.“ „Leo wird jeden Tag mit gemeinen Namen gerufen.“). Bei Grün halten die Kinder eine grüne Karte hoch: Hilfe holen. Bei Gelb fragen sie: Kann ich es selbst lösen? Sprecht danach, wer in der Schule zuhört: Lehrerin, Pausenaufsicht, Schulsozialarbeit.',
      note: {
        mistake: 'Kinder halten jedes Bescheidsagen für Petzen und schweigen darum auch bei Mobbing. Andere melden jede Kleinigkeit. Sie meinen, wer Hilfe holt, sei kein guter Freund mehr.',
        words: 'Sag: „Hilfe holen schützt jemanden. Petzen will jemandem Ärger machen. Bist du unsicher, sag es einem Erwachsenen.“ Frag: „Ist jemand verletzt oder in Gefahr? Kann ein Erwachsener helfen?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Karten „Hilfe holen“ oder „petzen“ ein. Auf dem Blatt für alle sind es drei Karten und zwei Aufgaben (wer mobbt, verliert Freunde und bekommt Ärger). Auf dem schwereren sind es drei Karten (über den Rand malen: petzen; Leos gemeine Namen: Hilfe holen), zwei Aufgaben und ein eigener Satz. Erzählt ein Kind von echtem Mobbing, kümmere dich noch heute darum.',
      },
    },
    '2:strangers-and-unsafe-situations': {
      title: 'Fremde und unsichere Situationen',
      objective: 'Die Kinder wissen: Nie mit einem Fremden mitgehen und nichts annehmen, ohne die Eltern zu fragen; sagt ein Fremder „Komm mit“, sagen sie Nein, gehen weg und erzählen es; verlaufen sie sich, fragen sie eine Polizistin oder jemanden an der Kasse.',
      routine: 'Ihr übt das laute Nein: Alle stehen, stellen die Füße fest auf, strecken die Hand nach vorn und rufen kräftig „Nein!“, dann gehen sie drei Schritte in die andere Richtung. Dann spielst du Situationen vor („Jemand sagt: Deine Mama schickt mich.“). Ihr sprecht über ein Familien-Codewort: Wer es nicht kennt, holt das Kind nicht ab. Den Elternbrief dazu schickst du mit.',
      note: {
        mistake: 'Kinder meinen, Fremde sehen böse aus, und vertrauen freundlichen Fremden. Einem Erwachsenen, der nach dem Weg oder einem Hund fragt, wollen sie helfen. Verlaufen sie sich, verlassen sie den Laden, um draußen zu suchen.',
        words: 'Sag: „Die meisten Fremden sind nett. Trotzdem gehst du nie mit. Erwachsene, die Hilfe brauchen, fragen andere Erwachsene.“ Frag: „Was tust du, wenn jemand sagt, deine Familie schickt ihn?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Karten „sicher“ oder „nicht sicher“ ein. Auf dem Blatt für alle sind es drei Karten und zwei Aufgaben. Auf dem schwereren sind es drei Karten (die Frau, die das Familien-Codewort kennt: sicher), zwei Aufgaben (verlaufen im Einkaufszentrum: eine Verkäuferin an der Kasse um Hilfe bitten) und ein eigener Satz. Mach keine Angst: Die Botschaft ist, was Kinder tun können.',
      },
    },
    '2:online-safety-requests': {
      title: 'Online: komische Anfragen und Erwachsene fragen',
      objective: 'Die Kinder unterscheiden sichere Momente online von unsicheren Anfragen (jemand will Adresse, Schule, Passwort, ein Foto, ein Treffen oder ein Geheimnis), antworten nicht und zeigen es einem Erwachsenen, fragen vor dem Herunterladen, Kaufen, Chatten oder Teilen und wissen, dass Cybermobbing wehtut.',
      routine: 'Ihr spielt „Mein Rucksack bleibt zu“: Jedes Kind hat einen Papierrucksack mit Karten darin: Name, Adresse, Schule, Passwort, Foto. Du liest Chat-Nachrichten vor („Wie heißt deine Schule?“ „Schick mir dein Passwort, dann bekommst du Münzen.“). Bei einer unsicheren Anfrage hält das Kind den Rucksack zu und geht zu dir. Bei „Mama hilft dir, Oma einen Gruß zu schicken“ darf es öffnen.',
      note: {
        mistake: 'Kinder meinen, eine Nachricht von einem anderen Kind sei immer sicher. Das Passwort geben sie dem besten Freund. Ein Geheimnis mit einem Online-Freund finden sie aufregend und erzählen es nicht.',
        words: 'Sag: „Wenn jemand online sagt, du sollst es geheim halten, ist das ein Warnzeichen. Zeig es einem Erwachsenen.“ Frag: „Will jemand etwas über dich wissen? Wen fragst du zuerst?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Karten „sicher“ oder „unsichere Anfrage“ ein. Auf dem Blatt für alle sind es drei Karten und zwei Aufgaben (zuerst einen Erwachsenen fragen). Auf dem schwereren sind es drei Karten („Sag deiner Familie nichts von uns“ ist unsicher), zwei Aufgaben (gemeine Nachrichten über Ana im Klassenchat) und ein Satz, wie sie sicher bleiben. Erzählt ein Kind von einem echten Fall, hör ruhig zu, mach ihm keine Vorwürfe und sprich danach mit der Schulleitung; ihr entscheidet nach dem Schutzkonzept, wie ihr die Eltern einbezieht.',
      },
    },
    // ── Klasse 2: Kaufen, verkaufen und entscheiden ────────────────────────────────────────────────────────────────
    '1:goods-services-near-far': {
      title: 'Waren und Dienstleistungen',
      objective: 'Die Kinder unterscheiden Waren (Dinge, die Menschen herstellen oder anbauen) von Dienstleistungen (Arbeiten, die jemand für uns tut), und lesen Schilder, um zu sehen, welche Waren aus dem eigenen Ort kommen und welche von weit her.',
      routine: 'Ihr baut einen Laden und einen Dienstleistungs-Tisch auf. Im Laden liegen Äpfel, ein Brot, eine Banane, ein T-Shirt. Am Tisch gibt es Karten: Haare schneiden, Busfahrt, Vorlesestunde, Post bringen. Die Kinder dürfen etwas anfassen oder etwas spielen. Dann schaut ihr auf die Etiketten: Woher kommt die Banane? Woher die Äpfel? Ein Kind sucht die Länder auf dem Globus.',
      note: {
        mistake: 'Kinder halten alles, was Geld kostet, für eine Ware, auch die Busfahrt. Den Arztbesuch halten sie für keine Arbeit, weil man nichts mitnimmt. Sie meinen, Bananen könnten auch bei uns wachsen.',
        words: 'Sag: „Eine Ware kannst du anfassen und mitnehmen. Eine Dienstleistung ist Arbeit, die jemand für dich tut.“ Frag: „Kannst du es mitnehmen? Wo ist es gewachsen oder gemacht worden?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder vier Bilder gelb (Waren) oder grün (Dienstleistungen) an. Auf dem Blatt für alle sind es mehr Bilder mit Haare schneiden und einem Drachen. Auf dem schwereren sind es acht, und die Kinder kreisen die Schilder ein, die eine Ware aus dem Beispielort nennen (Äpfel, Brot, Milch). Bananen wachsen nicht in Deutschland; sie kommen von weit her.',
      },
    },
    '2:producers-consumers': {
      title: 'Wer stellt her, wer kauft?',
      objective: 'Die Kinder unterscheiden Herstellen oder einen Dienst leisten (eine Bäckerin backt Brötchen, eine Zahnärztin behandelt Zähne, ein Busfahrer fährt Fahrgäste) von Kaufen oder Nutzen und erkennen, dass die meisten Menschen beides sind.',
      routine: 'Ihr spielt eine Bäckerei: Zwei Kinder kneten Brötchen aus Salzteig, ein Kind verkauft sie, die anderen kaufen mit Spielgeld. Dann ruft ihr „Feierabend!“: Die Bäckerin geht in den Schuhladen nebenan und kauft selbst etwas. Die Klasse sagt laut, was sie gerade macht: herstellen oder kaufen. Zum Schluss erzählt jedes Kind, was ein Erwachsener, den es kennt, bei der Arbeit macht.',
      note: {
        mistake: 'Kinder meinen, ein Mensch sei entweder Hersteller oder Käufer, für immer. Einen Dienst (Haare schneiden) halten sie nicht für Herstellen. Wenn die Klasse Kekse verkauft, glauben sie, sie kaufe.',
        words: 'Sag: „Wer arbeitet, stellt etwas her oder leistet einen Dienst. Nach der Arbeit kauft man selbst ein.“ Frag: „Was macht die Person gerade? Und was macht sie nach der Arbeit?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Personen ein, ob sie herstellen oder einen Dienst leisten oder kaufen oder nutzen. Auf dem Blatt für alle sind es zwei Personen und drei Fragen. Auf dem schwereren sind es drei Fragen (der Bauer, der einen Traktor kauft, kauft) und ein Satz über einen Erwachsenen, der beides ist. Kein Kind muss über die Arbeit seiner Eltern erzählen; es darf jemand anderen wählen.',
      },
    },
    '1:prices-market': {
      title: 'Einkaufen auf dem Wochenmarkt: Preise in Euro',
      objective: 'Die Kinder lesen Preise auf einem Wochenmarkt in Euro, finden die teuerste Ware, rechnen Einkäufe zusammen, rechnen das Wechselgeld aus und prüfen, ob das Geld reicht.',
      routine: 'Ihr baut einen Wochenmarkt mit drei Ständen: Obst und Gemüse, Käse und Eier, Blumen. Jedes Teil hat ein Preisschild in ganzen Euro. Die Kinder bekommen Spielgeld (1-Euro- und 2-Euro-Münzen, 5- und 10-Euro-Scheine), kaufen ein, und die Verkäufer geben Wechselgeld zurück. Wenn es geht, besucht ihr danach einen echten Wochenmarkt und lest die Schilder.',
      note: {
        mistake: 'Kinder halten die Ware mit dem größten Bild oder der größten Menge für die teuerste. Beim Wechselgeld zählen sie den Preis und den Schein zusammen. „Reicht das Geld?“ beantworten sie, ohne alles zusammenzurechnen.',
        words: 'Sag: „Wer mit einem größeren Schein bezahlt, bekommt Wechselgeld zurück.“ Frag: „Was kostet alles zusammen? Wie viel fehlt noch bis zu deinem Schein?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder vier Preise, finden die teuerste Ware (den Käse) und rechnen zwei Preise zusammen. Auf dem Blatt für alle sind es sechs Preise, Wechselgeld von 5 € und die Frage, ob das Geld reicht. Auf dem schwereren kaufen sie mit 10 € ein: Möhren und Kartoffeln (6 € zurück), doppelt Möhren (2 €), und ob 10 € für Eier, Kartoffeln und Tomaten reichen (ja). Alle Preise sind ganze Euro.',
      },
    },
    '1:choices-when-we-buy': {
      title: 'Gut überlegt kaufen',
      objective: 'Die Kinder erklären, wie Familien beim Einkaufen entscheiden: Was man braucht, kommt vor einem Wunsch, das Geld bestimmt, was man kaufen kann, bei zwei Dingen, die dasselbe tun, lohnt sich der Preisvergleich, und man kann sparen, um später zu kaufen.',
      routine: 'Jede Gruppe bekommt 10 € Spielgeld und einen Einkaufszettel einer Familie: Milch, Brot, Äpfel. Auf dem Tisch liegen dazu Wünsche mit Preisschild: ein Drachen, Süßigkeiten, ein Spielzeugauto. Die Gruppe entscheidet: Was kauft ihr zuerst? Was bleibt übrig? Wofür könntet ihr sparen? Jede Gruppe erklärt ihre Wahl; es gibt mehrere gute Lösungen.',
      note: {
        mistake: 'Kinder kaufen zuerst die Wünsche, weil sie mehr Spaß machen. Sparen verstehen sie als „nie kaufen“. Das teurere von zwei gleichen Dingen halten sie für das bessere.',
        words: 'Sag: „Familien können nicht alles kaufen, also wählen sie aus. Was man braucht, kommt zuerst. Wünsche können warten.“ Frag: „Brauchen wir das, oder wünschen wir es uns? Reicht das Geld?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder ein, was die Familie zuerst kauft (Milch; neue Schuhe), und dann Ware oder Dienstleistung. Auf dem Blatt für alle lesen sie Preisschilder: Welche zwei Dinge kann die Familie mit ihrem Geld kaufen? Auf dem schwereren wählen sie zwischen sparen und sofort kaufen, Reparatur und Autowäsche, dem Mäppchen für 9 € und für 12 € und schreiben eine Entscheidung. Rede über erfundene Familien, nie über das Geld echter Familien.',
      },
    },
    '2:class-flea-market': {
      title: 'Unser Klassenflohmarkt',
      objective: 'Die Kinder lesen Preisschilder auf einem Klassenflohmarkt, finden das Billigste und was man mit einem Betrag kaufen kann, rechnen Einnahmen und Wechselgeld aus und überlegen, wofür die Klasse das Geld ausgibt.',
      routine: 'Ihr plant einen echten Klassenflohmarkt: Die Kinder bringen mit Erlaubnis der Eltern Spielsachen oder Bücher mit, die sie nicht mehr brauchen, und malen Preisschilder in ganzen Euro. Am Verkaufstag gibt es eine Kasse mit Wechselgeld; zwei Kinder führen die Verkaufsliste. Danach zählt ihr das Geld und stimmt ab, wofür ihr es ausgebt: ein Klassenspiel, eine Spende.',
      note: {
        mistake: 'Kinder setzen Preise nach dem, was das Ding neu gekostet hat. Beim Wechselgeld geben sie den Preis zurück statt den Rest. Die Einnahmen verwechseln sie mit dem Geld, das die Käufer gegeben haben.',
        words: 'Sag: „Auf dem Flohmarkt verkauft man gebrauchte Sachen. So wird nichts weggeworfen, und ein anderer freut sich.“ Frag: „Mit welchem Schein wurde bezahlt? Wie viel bekommt der Käufer zurück?“',
        watch: 'Auf dem leichteren Blatt finden die Kinder das Billigste (das Puzzle für 1 €), kreuzen an, was Mia mit 3 € bezahlen kann (Puzzle, Roboter, Buch), und malen ein Preisschild. Auf dem Blatt für alle rechnen sie Einnahmen und Wechselgeld. Auf dem schwereren schreiben sie das Wechselgeld in eine Verkaufsliste (2 €, 5 €, 3 €, 4 €), rechnen die Einnahmen (16 €), finden, was am meisten brachte (die Puppe), und schreiben, wofür die Klasse das Geld ausgeben soll.',
      },
    },
    // ── Klasse 2: Früher, heute, morgen ────────────────────────────────────────────────────────────────────────────
    '2:past-present-future': {
      title: 'Früher, heute und morgen',
      objective: 'Die Kinder ordnen Sätze nach ihren Zeitangaben der Vergangenheit, der Gegenwart oder der Zukunft zu (letzten Sommer, gestern; jetzt, dieses Jahr; nächstes Jahr, irgendwann), unterscheiden früher (bevor wir geboren waren) von heute und bringen Ereignisse in eine Reihenfolge.',
      routine: 'Ihr legt ein langes Seil durch den Raum und hängt drei Schilder daran: Vergangenheit, Gegenwart, Zukunft. Jedes Kind zieht eine Satzkarte („Gestern hat es geregnet.“ „Nächstes Jahr komme ich in die dritte Klasse.“ „Jetzt sitzen wir im Kreis.“), liest sie vor und klammert sie an die richtige Stelle. Die anderen zeigen mit dem Daumen, ob es passt, und nennen die Zeitangabe, die hilft.',
      note: {
        mistake: 'Kinder ordnen nach dem Inhalt statt nach der Zeitangabe: Ein Satz über das Meer kommt in die Vergangenheit, weil sie an den letzten Urlaub denken, auch wenn der Satz mit „nächsten Sommer“ beginnt. „Früher“ verwechseln sie mit „gestern“.',
        words: 'Sag: „Achte auf die Zeitangaben: gestern, letztes Jahr, früher; heute, jetzt, dieses Jahr; morgen, nächstes Jahr, irgendwann.“ Frag: „Ist das schon passiert, passiert es jetzt, oder passiert es noch?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei sechs Sätzen Vergangenheit, Gegenwart oder Zukunft ein. Auf dem Blatt für alle sind es drei Sätze und vier Fragen: früher oder heute? Auf dem schwereren nummerieren sie vier Ereignisse des Reisens (die erste deutsche Eisenbahn 1835, das Auto von Carl Benz 1886, das erste Motorflugzeug 1903, die Mondlandung 1969) und schreiben je einen Satz über eure Schule früher, heute und in der Zukunft.',
      },
    },
    '2:make-a-timeline': {
      title: 'Eine Zeitleiste lesen und anlegen',
      objective: 'Die Kinder lesen eine Zeitleiste von links (früher) nach rechts (später), finden, was zuerst war, in welchem Jahr etwas geschah und wie viele Jahre dazwischen liegen, und legen eine Zeitleiste ihres eigenen Lebens an.',
      routine: 'Ihr spannt eine Wäscheleine durch die Klasse und klammert Kärtchen mit den Jahrzehnten von 1820 bis 1920 daran. Dann hängen Kinder Bildkarten an ihr Jahr: die erste Eisenbahn 1835, die erste elektrische Straßenbahn 1881, das Auto von Carl Benz 1886, das erste Motorflugzeug 1903. Mit einem Zollstock zählt ihr: Wie viele Jahre liegen zwischen Auto und Flugzeug? Danach bringt jedes Kind fünf Ereignisse aus seinem Leben mit.',
      note: {
        mistake: 'Kinder lesen von rechts nach links oder halten das Ereignis, das oben steht, für das frühere. Beim Zählen der Jahre zählen sie die Striche statt der Abstände. 1881 und 1886 lesen sie als zehn Jahre auseinander, weil beide in den Achtzigern liegen.',
        words: 'Sag: „Links ist früher, rechts ist später. Zähle zuerst bis zum nächsten vollen Jahrzehnt, dann in Zehnerschritten weiter, dann den Rest.“ Frag: „Was war zuerst? Wie viele Jahre liegen dazwischen?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder ab, was zuerst war (die Eisenbahn), in welchem Jahr die Straßenbahn kam (1881) und was zuletzt kam. Auf dem Blatt für alle rechnen sie dazu Abstände (1881 bis 1903: 22 Jahre). Auf dem schwereren finden sie 17 Jahre zwischen Auto und Flugzeug und legen eine Zeitleiste ihres Lebens an. Die Straßenbahn von 1881 war die erste elektrische; Pferdebahnen fuhren schon früher. Wer zu seinem Leben wenig erzählen möchte, darf ein Schuljahr nehmen.',
      },
    },
    '2:two-accounts': {
      title: 'Zwei Berichte vom selben Tag',
      objective: 'Die Kinder lesen zwei kurze Berichte vom selben Ereignis (ein Kind und eine Erwachsene erzählen von der Eröffnung der Bücherei oder des Spielplatzes), markieren, was in beiden steht und was nur in einem, und erklären, warum zwei Menschen dasselbe verschieden erzählen.',
      routine: 'Nach der großen Pause erzählen zwei Kinder getrennt voneinander, was auf dem Schulhof passiert ist, und du schreibst beides an die Tafel. Die Klasse unterstreicht blau, was beide gesagt haben, und orange, was nur einer gesagt hat. Ihr fragt: Warum hat Lena vom Fußball erzählt und Ole vom Regen? Wo war jeder? Was war jedem wichtig?',
      note: {
        mistake: 'Kinder halten einen der Berichte für falsch, wenn er etwas anderes erzählt. Sie unterstreichen nur ganze gleiche Sätze und übersehen, dass „Die Sonne schien“ und „Es war ein sonniger Tag“ dasselbe sagen. Den Bericht der Erwachsenen halten sie für wahrer.',
        words: 'Sag: „Zwei Menschen achten auf verschiedene Dinge. Beide Berichte können stimmen.“ Frag: „Steht das in beiden Berichten, vielleicht mit anderen Worten? Warum hat Frau Koch die Schrauben geprüft?“',
        watch: 'Auf dem leichteren Blatt unterstreichen die Kinder je einen Satz blau und einen orange in den Berichten über die Bücherei. Auf dem Blatt für alle unterstreichen sie alles. Auf dem schwereren geht es um den neuen Spielplatz (blau: eröffnet am Montag, sonnig, viele Kinder; orange: das Wettrennen mit Tim, die geprüften Schrauben, die Holzschnitzel), und sie schreiben, warum beide auf verschiedene Dinge geachtet haben: Der eine hat dort gespielt, die andere gearbeitet.',
      },
    },
    '2:old-photo-questions': {
      title: 'Fragen an ein altes Bild',
      objective: 'Die Kinder betrachten ein altes Bild einer Hauptstraße um 1910 genau (Straßenbahn, altes Auto, Pferdewagen, Bank, Mann mit Hut), schreiben, was sie sehen und was sie glauben, und stellen Fragen dazu, wie sich der Ort verändert hat.',
      routine: 'Du bringst eine alte Postkarte oder ein Foto aus eurem Ortsarchiv mit und hängst es groß an die Tafel. Jedes Kind bekommt einen Papierrahmen aus einer Karteikarte mit einem Loch und schaut damit Ausschnitte an: Was siehst du genau? Ihr sammelt in drei Spalten: Ich sehe, ich glaube, ich frage mich. Dann sucht ihr dieselbe Stelle heute im Ort oder auf einem aktuellen Foto.',
      note: {
        mistake: 'Kinder schreiben bei „Ich sehe“ schon Vermutungen („Die Leute waren arm“). Fragen stellen sie so, dass man sie mit Ja oder Nein beantwortet. Sie meinen, schwarz-weiße Fotos zeigen eine schwarz-weiße Welt.',
        words: 'Sag: „Ich sehe ist, was wirklich auf dem Bild ist. Ich glaube ist, was du daraus denkst.“ Frag: „Woran erkennst du, dass das Bild alt ist? Was möchtest du über das Leben damals wissen?“',
        watch: 'Auf dem leichteren Blatt finden die Kinder fünf Dinge und kreisen sie ein (eine Straßenbahn, ein altes Auto, einen Pferdewagen, die Bank, einen Mann mit Hut) und schreiben eine Frage. Auf dem Blatt für alle schreiben sie zwei Dinge, eine Vermutung und zwei Fragen. Auf dem schwereren sind es drei Fragen und wie ihr Antworten finden könnt: im Ortsarchiv, im Heimatmuseum, bei älteren Menschen. Bei den Fragen gibt es keine falsche Antwort.',
      },
    },
    '2:why-town-changed': {
      title: 'Warum ist der Ort gewachsen?',
      objective: 'Die Kinder lesen die kurze Geschichte eines Beispielortes, wählen den wahrscheinlichsten Grund, warum er gewachsen ist (ein Bahnhof, eine Landstraße, eine Brücke), schreiben den Satz ab, der es sagt, und begründen, warum ein anderer Grund weniger passt.',
      routine: 'Ihr baut zwei Bilder eines Dorfes mit Bausteinen: zuerst ein paar Höfe an einem Fluss ohne Brücke, dann baut ein Kind eine Brücke aus einem Lineal. Was passiert jetzt? Die Kinder stellen neue Häuser, einen Laden und eine Schule dazu und erklären, warum. Wenn es geht, schaut ihr auf alte und neue Karten eures Ortes: Wo kamen Häuser dazu, als die Bahn oder eine Straße kam?',
      note: {
        mistake: 'Kinder wählen den Grund, der am spannendsten klingt (die berühmte Sängerin), statt den, den der Text nennt. Beim Abschreiben lassen sie Wörter aus oder schreiben einen Satz über den Grund statt des Satzes, der ihn nennt.',
        words: 'Sag: „Ein guter Grund steht im Text. Such das Wort wegen.“ Frag: „Was hat sich verändert, kurz bevor neue Häuser gebaut wurden? Welcher Satz sagt das?“',
        watch: 'Auf dem leichteren Blatt geht es um Eichenau: Der Bahnhof kam, und wegen der Eisenbahn wurden neue Geschäfte und Häuser gebaut. Auf dem Blatt für alle geht es um Sandbach und eine neue Landstraße. Auf dem schwereren geht es um Mühlbach und die Brücke; die Kinder schreiben dazu, warum ein anderer Grund weniger passt. Vergleiche den abgeschriebenen Satz Wort für Wort mit dem Text.',
      },
    },
    '2:technology-then-now': {
      title: 'Technik früher und heute',
      objective: 'Die Kinder ordnen, wofür Technik gebraucht wird (Nachrichten weitergeben: Brief, Telefon, E-Mail; unterwegs sein: Zug, Auto, Bus; Freizeit: Spielkonsole, Kino), und erklären, wie Erfindungen das Leben verändert haben, auch beim Essen, bei der Kleidung und beim Wohnen.',
      routine: 'Ihr macht ein kleines Technikmuseum: Kinder bringen mit Erlaubnis alte Dinge von zu Hause mit (ein Wählscheibentelefon, eine Postkarte, ein Waschbrett, eine Kassette) oder du zeigst Fotos. Neben jedes alte Ding legt ihr, was wir heute benutzen. Die Kinder kleben einen farbigen Punkt dazu: blau für Nachrichten, grün für unterwegs sein, gelb für Freizeit.',
      note: {
        mistake: 'Kinder meinen, früher habe es gar keine Technik gegeben. Das Telefon ordnen sie der Freizeit zu, weil sie damit spielen. Dass die Waschmaschine oder der Kühlschrank Technik sind, sehen viele nicht.',
        words: 'Sag: „Technik hilft uns, Nachrichten zu schicken, unterwegs zu sein und Spaß zu haben. Sie hilft auch im Haushalt.“ Frag: „Wofür braucht man es? Wie machten die Menschen das früher?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei sechs Dingen ein, wofür man sie braucht. Auf dem Blatt für alle sind es drei Dinge und zwei Zuordnungen (die Waschmaschine wäscht Kleidung mit weniger Arbeit; die Impfung schützt vor Krankheiten). Auf dem schwereren sind es drei Fragen (das elektrische Licht: man kann auch abends lesen; der Kühlschrank: das Essen bleibt länger frisch) und ein Satz, wie eine Erfindung das Leben verändert hat.',
      },
    },
    '1:folktales-and-legends': {
      title: 'Der Rattenfänger von Hameln: eine Sage',
      objective: 'Die Kinder hören die Sage vom Rattenfänger von Hameln, bringen sie in die richtige Reihenfolge, unterscheiden, was so gewesen sein kann und was erfunden ist, und erklären, dass eine Sage an einem echten Ort spielt.',
      routine: 'Du erzählst die Sage frei und spielst dazu auf einer Blockflöte oder einer Spielflöte. Die Kinder spielen sie mit: Zuerst krabbeln alle als Ratten hinter dem Flötenspieler her, dann stehen sie als Bürger mit verschränkten Armen da und wollen nicht zahlen. Danach sucht ihr Hameln auf der Deutschlandkarte: an der Weser in Niedersachsen. Erzählt dann von einer Sage aus eurer Gegend.',
      note: {
        mistake: 'Kinder halten die Sage für ganz wahr oder ganz erfunden. Sage und Märchen werfen sie in einen Topf. Manche erschrecken beim Ende und fragen, was mit den Kindern passiert ist.',
        words: 'Sag: „Eine Sage ist eine alte Geschichte, die einen wahren Kern haben kann. Sie spielt an einem Ort, den es wirklich gibt. Ein Märchen beginnt oft mit Es war einmal und spielt nirgendwo genau.“ Frag: „Was kann so gewesen sein? Was ist erfunden?“',
        watch: 'Auf dem leichteren Blatt hören die Kinder die Sage, nummerieren fünf Sätze, kreuzen zwei Sätze richtig oder falsch an und malen. Auf dem Blatt für alle lesen sie selbst und kreuzen bei fünf Sätzen an, was so gewesen sein kann und was erfunden ist; Hameln liegt an der Weser in Niedersachsen. Auf dem schwereren prüfen sie vier Sätze über Sagen (Hameln liegt nicht in den Alpen) und schreiben eine Sage aus ihrer Gegend auf. Was mit den Kindern geschah, weiß niemand; sag das ruhig.',
      },
    },
    '2:german-holidays': {
      title: 'Feiertage in Deutschland: wann und warum',
      objective: 'Die Kinder verbinden Feiertage mit ihrem Datum (Neujahr, Ostern, Tag der Arbeit, Pfingsten, Tag der Deutschen Einheit, Weihnachten), ordnen sie im Jahr und sagen, warum gefeiert wird.',
      routine: 'Ihr legt einen Jahreskreis aus zwölf Monatskarten auf den Boden. Jedes Kind bekommt ein Feiertagsbild und legt es an seinen Monat: den Sekt-Korken an den Januar, das Osterei an März oder April, die rote Nelke an den Mai, die Deutschlandfahne an den Oktober. Dann gehen alle im Kreis und sagen die Feiertage in der Reihenfolge. Kinder erzählen von Festen, die ihre Familie feiert, wenn sie möchten.',
      note: {
        mistake: 'Kinder legen Weihnachten an den Anfang, weil es ihnen am wichtigsten ist. Ostern und Pfingsten haben kein festes Datum, das verwirrt sie. Den Tag der Deutschen Einheit kennen viele nicht.',
        words: 'Sag: „Manche Feiertage haben ein festes Datum. Ostern und Pfingsten wandern; Pfingsten ist sieben Wochen nach Ostern.“ Frag: „Was kommt zuerst im Jahr? Warum feiern wir diesen Tag?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder vier Feiertage mit dem Datum, nummerieren sie im Jahr und malen einen Feiertag. Auf dem Blatt für alle nummerieren sie sechs Feiertage (Neujahr, Ostern, Tag der Arbeit, Pfingsten, Tag der Deutschen Einheit, Weihnachten) und verbinden, warum gefeiert wird. Auf dem schwereren schreiben sie dazu einen Feiertag ihres Bundeslands auf, zum Beispiel Fronleichnam oder den Reformationstag. Feste anderer Religionen haben in der Klasse den gleichen Platz.',
      },
    },
    // ── Klasse 3: Medien, Werbung und Konsum ───────────────────────────────────────────────────────────────────────
    '3:media-functions': {
      title: 'Wozu nutze ich Medien? Unterhaltung, Information, Kontakt',
      objective: 'Die Kinder ordnen Mediennutzungen den Zwecken Unterhaltung, Information, Kontakt und Lernen zu, führen drei Tage ein Medientagebuch und begründen, auf welche Nutzung sie verzichten könnten.',
      routine: 'In vier Ecken der Klasse hängen Schilder: Unterhaltung, Information, Kontakt, Lernen. Du liest Tätigkeiten vor („im Busfahrplan nachsehen“, „mit Oma telefonieren“, „einen Zeichentrickfilm schauen“, „mit einer App Englischwörter üben“), die Kinder gehen in die passende Ecke. Bei manchen bleiben Kinder in zwei Ecken stehen: Darf es auch beides sein? Dann zeigst du die Seite für das Medientagebuch.',
      note: {
        mistake: 'Kinder ordnen nach dem Gerät statt nach dem Zweck: Alles auf dem Tablet ist Unterhaltung. Einen Brief an die Brieffreundin halten sie für Lernen, weil man schreibt. Im Tagebuch schätzen sie die Minuten grob oder schreiben nur das Lieblingsmedium.',
        words: 'Sag: „Entscheidend ist, wozu du das Medium gerade nutzt, nicht welches Gerät es ist.“ Frag: „Willst du etwas wissen, dich unterhalten, mit jemandem sprechen oder etwas üben?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei acht Tätigkeiten den Zweck an (die Öffnungszeiten vom Freibad suchen: Information). Auf dem Blatt für alle sind es sechs Tätigkeiten und drei Tage Medientagebuch. Auf dem schwereren sind es vier Tätigkeiten, das Tagebuch und ein Satz, worauf sie verzichten würden und warum. Das Tagebuch hat keine falsche Antwort; bewerte die Minuten nicht vor der Klasse.',
      },
    },
    '3:what-sways-my-choices': {
      title: 'Was beeinflusst meine Entscheidungen?',
      objective: 'Die Kinder erkennen, wie Familie, Freunde, Werbung und Online-Videos ihre Entscheidungen für die Gesundheit beeinflussen, entscheiden, ob die Wahl gesund oder weniger gesund ist, und schreiben, was sie selbst tun können.',
      routine: 'Du zeigst einen kurzen Werbespot für ein süßes Getränk ohne Ton und fragst: Was will die Werbung, dass ihr denkt? Dann spielt ihr in Vierergruppen Einflüsse vor: Ein Kind sagt „Lass das Rad stehen, wir zocken drinnen“, die Familie lädt zum Spaziergang ein. Das Kind in der Mitte entscheidet laut und begründet. Jede Gruppe zeigt einen Einfluss, die Klasse benennt ihn.',
      note: {
        mistake: 'Kinder meinen, sie würden von Werbung nicht beeinflusst. Einflüsse von Freunden halten sie immer für schlecht und von der Familie immer für gut. Bei „Ich kann“ schreiben sie, was der andere tun soll, statt was sie selbst tun können.',
        words: 'Sag: „Ein Einfluss ist etwas, das dich in eine Richtung schiebt. Die Entscheidung triffst trotzdem du.“ Frag: „Wer oder was beeinflusst dich hier? Was kannst du selbst tun?“',
        watch: 'Auf dem leichteren Blatt sind es Situationen mit Werbung, Freunden und Familie; die Kinder kreisen den Einfluss und die Wahl ein und schreiben, was sie tun können. Auf dem Blatt für alle sind es mehr Situationen. Auf dem schwereren kommen Online-Videos dazu (lange wach bleiben ist weniger gesund; Mia teilt Orangen ist gesund), und sie schreiben über einen Einfluss, der ihnen selbst aufgefallen ist. Bei „Ich kann“ zählt jede gesunde Wahl, die das Kind selbst treffen kann.',
      },
    },
    '3:benefits-and-costs': {
      title: 'Nutzen und Kosten einer Entscheidung',
      objective: 'Die Kinder lesen eine Geld-Entscheidung (Mia hat 10 € für ein Buch oder einen Kinobesuch mit Freunden), ordnen Folgen jeder Wahl als Nutzen oder Kosten ein und sagen, was sie wählen und worauf sie verzichten würden.',
      routine: 'Jedes Kind bekommt eine Spielmünze und darf sie für eines von zwei Dingen ausgeben: fünf Minuten länger Pause draußen oder ein Vorlesekapitel mehr. Alle stimmen ab, dann fragst du: Was bekommst du? Worauf verzichtest du? Ihr schreibt zwei Spalten an die Tafel. Dann kommt Mias Entscheidung: Buch oder Kino, beides 10 €.',
      note: {
        mistake: 'Kinder meinen, Kosten seien nur das Geld. Dass man auf das andere verzichtet, sehen sie nicht als Kosten. Sie ordnen eine Folge der falschen Wahl zu, weil sie nicht prüfen, ob sie zum Buch oder zum Kino gehört.',
        words: 'Sag: „Ein Nutzen ist etwas Gutes, das du bekommst. Kosten sind das Geld, das du ausgibst, und das, worauf du verzichtest, wenn du dich entscheidest.“ Frag: „Gehört das zum Buch oder zum Kino? Bekommt Mia etwas, oder verzichtet sie?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder bei jeder Karte zuerst die Wahl ein (Buch oder Kino), dann Nutzen oder Kosten. Auf dem Blatt für alle schreiben sie dazu, was sie wählen würden und worauf sie verzichten. Auf dem schwereren ist es dieselbe Aufgabe mit anderen Karten (sie verpasst den Kinobesuch: Buch, Kosten). Es zählt jede Wahl mit Grund und dem, worauf das Kind verzichtet; es gibt keine richtige Wahl.',
      },
    },
    '3:sustainable-shopping': {
      title: 'Nachhaltig einkaufen: besser für die Umwelt',
      objective: 'Die Kinder entscheiden, was beim Einkaufen besser für die Umwelt ist (Mehrwegflasche, ein großer Becher, Gurken ohne Folie, Stoffbeutel, Äpfel aus der Region), kennen die Siegel Fairtrade, Bio-Siegel und Blauer Engel und schreiben eine umweltfreundliche Einkaufsliste.',
      routine: 'Ihr baut einen Verpackungsberg: Jede Gruppe bekommt einen gleichen Einkauf zweimal, einmal als viele kleine Joghurtbecher, einzeln verpackte Gurken und Einwegflaschen, einmal als großer Becher, lose Gurke und Mehrwegflasche. Die Gruppen packen aus und wiegen oder stapeln den Müll. Dann sucht ihr auf mitgebrachten Packungen die Siegel und lest das Pfandzeichen auf der Mehrwegflasche.',
      note: {
        mistake: 'Kinder meinen, Bio heiße immer ohne Verpackung. Äpfel aus Neuseeland halten sie für besser, weil sie schöner aussehen. Fairtrade verwechseln sie mit Bio.',
        words: 'Sag: „Weniger Verpackung, kurze Wege und Dinge, die man wieder benutzt, schonen die Umwelt.“ Frag: „Welcher Einkauf macht weniger Müll? Was bedeutet dieses Siegel?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei vier Paaren an, was besser ist, und prüfen zwei Sätze. Auf dem Blatt für alle kommen Äpfel aus der Region dazu und drei Siegel zum Verbinden (Fairtrade: Bauern bekommen einen fairen Preis; Bio-Siegel: ökologischer Anbau; Blauer Engel: schont die Umwelt). Auf dem schwereren schreiben sie eine Einkaufsliste für ein Picknick, die an die Umwelt denkt: Obst der Region und Jahreszeit, wenig Verpackung. Keine Familie wird für ihren Einkauf beurteilt.',
      },
    },
    '3:beauty-ideals': {
      title: 'Schön wie in der Werbung? Werbefotos hinterfragen',
      objective: 'Die Kinder vergleichen ein echtes Foto mit einem Werbefoto derselben Person, finden heraus, was verändert wurde (Haare, Zähne, Beine), und hinterfragen, was Werbung will.',
      routine: 'Du zeigst am Bildschirm ein Foto von dir oder einem Stofftier und veränderst es live mit einer Bildbearbeitungs-App: glattere Haut, weißere Zähne, längere Beine. Die Kinder rufen „Stopp!“, sobald sie eine Veränderung sehen. Dann legst du Werbeseiten aus Zeitschriften aus. Die Kinder suchen in Paaren: Was könnte verändert sein? Was soll man kaufen?',
      note: {
        mistake: 'Kinder meinen, Werbefotos zeigen, wie jemand wirklich aussieht. Sie kreuzen alles an, was auf den beiden Fotos steht, auch was gleich geblieben ist (Augen, Hintergrund). Manche finden das Werbefoto einfach schöner und sehen kein Problem.',
        words: 'Sag: „Werbefotos werden fast immer verändert. Werbung will, dass wir etwas kaufen.“ Frag: „Was ist auf beiden Fotos gleich? Was ist anders? Warum hat jemand das verändert?“',
        watch: 'Auf jedem Blatt lesen die Kinder eine Tabelle mit echtem Foto und Werbefoto und kreuzen an, was verändert wurde; die Reihen wechseln. Anzukreuzen sind Haare, Zähne und Beine, nicht Augen und Hintergrund. Auf dem leichteren prüfen sie zwei Sätze (ein Werbefoto zeigt nicht immer, wie jemand aussieht). Auf dem schwereren schreiben sie eine Antwort auf eine Werbung, die sie hinterfragt. Kein Kind wird nach seinem Aussehen gefragt.',
      },
    },
    '3:media-safety#persoenliche-daten-online-schuetzen': {
      title: 'Sicher im Internet: persönliche Daten schützen',
      objective: 'Die Kinder entscheiden, was sie jemandem im Internet sagen dürfen, den sie nicht kennen (das Lieblingstier, dass sie gern Fußball spielen), und was sie für sich behalten (ganzer Name, Adresse, Schule, Telefonnummer, Passwörter, Fotos, wo sie gerade sind), und wissen, was sie bei einer komischen Anfrage tun.',
      routine: 'Jedes Kind bekommt zehn Kärtchen mit Angaben über eine erfundene Person: ihren Spitznamen, ihr Lieblingstier, ihre Adresse, ihre Schule, ihr Passwort, ein Foto. Auf dem Boden liegen zwei Kisten: eine offene („darf ich sagen“) und eine Schatzkiste mit Schloss („behalte ich für mich“). Die Kinder sortieren und begründen. Dann liest du eine Chatnachricht vor: Was tust du?',
      note: {
        mistake: 'Kinder meinen, im Spiel-Chat seien alle Kinder. Den Vornamen halten sie für harmlos, geben ihn aber mit dem Nachnamen und der Schule an. Sie wissen nicht, dass ein Foto zeigen kann, wo man wohnt.',
        words: 'Sag: „Was du ins Internet schreibst, bleibt. Persönliche Daten bleiben bei dir.“ Frag: „Kann jemand damit herausfinden, wer du bist oder wo du bist? Wem erzählst du es, wenn dir etwas komisch vorkommt?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Karten „darf ich sagen“ oder „behalte ich für mich“ ein. Auf dem Blatt für alle sind es drei Karten und zwei Probleme (kein Foto schicken und es einem Erwachsenen erzählen). Auf dem schwereren sind es drei Karten (wo du gerade bist: für dich behalten), zwei Probleme und ein eigener Satz. Erzählt ein Kind von einem echten Fall, hör ruhig zu, mach ihm keine Vorwürfe und sprich danach mit der Schulleitung; ihr entscheidet nach dem Schutzkonzept, wie ihr die Eltern einbezieht.',
      },
    },
    // ── Klasse 3: Wetter beobachten und vorhersagen ────────────────────────────────────────────────────────────────
    '3:weather-data': {
      title: 'Unsere Wetterdaten: Tabelle und Säulendiagramm in °C',
      objective: 'Die Kinder lesen eine Wettertabelle (Höchsttemperatur in °C, Regen, Himmel), messen fünf Tage lang selbst mittags die Temperatur, zeichnen ein Säulendiagramm und beschreiben, was ihnen an ihren Daten auffällt.',
      routine: 'Ihr richtet eine Wetterstation ein: ein Thermometer im Schatten an der Nordwand, ein Regenmesser aus einer zugeschnittenen Flasche mit Lineal, eine Wetterkarte zum Himmel (sonnig, wolkig, bedeckt). Jeden Tag um zwölf Uhr lesen zwei Wetterkinder ab und tragen die Werte in eine große Tabelle an der Tafel ein. Nach einer Woche malt jedes Kind daraus ein Säulendiagramm. Das Thermometer hängt nie in der Sonne.',
      note: {
        mistake: 'Kinder messen zu verschiedenen Zeiten oder in der Sonne und wundern sich über Sprünge. Beim Diagramm zählen sie die Linien als 1 °C, obwohl jede Linie 2 °C ist. Ungerade Werte malen sie auf die nächste Linie statt dazwischen.',
        words: 'Sag: „Messdaten vergleichen wir nur, wenn wir immer gleich messen: zur selben Uhrzeit, am selben Ort, im Schatten.“ Frag: „Wie viel Grad ist eine Linie? Wo liegt 19 °C?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder eine Sommertabelle aus Lindenau und beantworten Fragen (am wärmsten war es am Montag, am kühlsten am Freitag). Auf dem Blatt für alle lesen sie eine Herbsttabelle und malen das Säulendiagramm. Auf dem schwereren messen sie selbst fünf Tage, malen die Säulen und schreiben einen Satz über ihre Daten. Die eigenen Messwerte haben keine falsche Antwort.',
      },
    },
    '3:weather-in-german-cities': {
      title: 'Das Wetter in vier deutschen Städten',
      objective: 'Die Kinder lesen eine Wettertabelle von Hamburg, Berlin, Köln und München (Höchsttemperatur in °C, Regen in mm, Sonnenschein in Stunden), finden die wärmste, nasseste und sonnigste Stadt, rechnen Unterschiede aus und erklären, warum es an der Küste im Winter milder ist.',
      routine: 'Ihr hängt eine Deutschlandkarte auf und steckt Fähnchen in Hamburg, Berlin, Köln und München. Zu jeder Stadt kommt ein Kärtchen mit dem heutigen Wetter aus der Zeitung oder dem Deutschen Wetterdienst. Dann gießt ihr in einen Messbecher so viel Wasser, wie 1 mm Regen auf einem Quadratmeter ist: einen Liter. Die Kinder stellen sich auf einen Quadratmeter aus Kreppband und staunen.',
      note: {
        mistake: 'Kinder halten die Stadt mit der höchsten Zahl in irgendeiner Spalte für die wärmste. Millimeter Regen und Grad verwechseln sie beim Rechnen. Dass Hamburg im Winter milder ist als München, obwohl es weiter im Norden liegt, glauben sie zuerst nicht.',
        words: 'Sag: „Das Meer speichert die Wärme vom Sommer lange und gibt sie im Winter an die Luft ab.“ Frag: „In welcher Spalte steht der Regen? Wie viel wärmer war es in Hamburg?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder zwei Städte und rechnen: Hamburg war 3 °C wärmer, zusammen fielen 13 mm Regen. Auf dem Blatt für alle sind es vier Städte; sie finden die wärmste, nasseste und sonnigste. Auf dem schwereren finden sie die nasseste (München), lesen die Januar-Mittelwerte von Sylt und anderen Orten und schreiben, warum es an der Küste im Winter milder ist. Die Werte vom 14. Mai sind ein Beispiel; sie wechseln je Blatt.',
      },
    },
    '3:weather-forecast-online': {
      title: 'Die Wettervorhersage lesen und nutzen',
      objective: 'Die Kinder lesen eine Wettervorhersage (Wetter, höchste Temperatur, Wind) für einen oder drei Tage, ordnen zu, wer welche Auskunft braucht (die Seglerin den Wind, der Landwirt beim Heu die Trockenheit, die Wandergruppe die Gewittergefahr), und schreiben die Vorhersage für ihren Ort auf.',
      routine: 'Du zeigst am Bildschirm die Vorhersage für euren Ort aus einer Wetter-App oder vom Deutschen Wetterdienst. Die Kinder lesen ab: Regen? Wie warm? Wie weht der Wind? Dann bekommen Gruppen eine Rollenkarte (Seglerin, Landwirt, Wandergruppe, Schulklasse mit Wandertag) und entscheiden: Geht unser Plan morgen? Am nächsten Tag prüft ihr: Hat die Vorhersage gestimmt?',
      note: {
        mistake: 'Kinder lesen den Tag in der Tabelle falsch, weil sie in der Zeile verrutschen. Sie meinen, eine Vorhersage stimme immer. Dass ein Gewitter am Nachmittag für eine Bergwanderung gefährlich ist, auch wenn der Morgen sonnig ist, sehen sie nicht.',
        words: 'Sag: „Eine Vorhersage sagt, wie das Wetter wahrscheinlich wird. Je weiter weg der Tag, desto unsicherer.“ Frag: „Wer braucht welche Auskunft? Warum ist der Wind für die Seglerin wichtig?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder die Vorhersage für einen Tag (trocken, 16 °C, schwacher Wind). Auf dem Blatt für alle lesen sie drei Tage, verbinden, wer welche Auskunft braucht, und finden die passenden Tage. Auf dem schwereren verbinden sie dazu und schreiben mit einer Wetter-App oder der Zeitung die Vorhersage für euren Ort und vergleichen sie später mit dem echten Wetter. Die App öffnest du mit den Kindern gemeinsam.',
      },
    },
    '3:seasons-weather': {
      title: 'Welches Wetter bringt jede Jahreszeit? Temperaturen im Jahr',
      objective: 'Die Kinder zeichnen aus einer Tabelle ein Säulendiagramm der Monatstemperaturen von Hamburg und München, ordnen Wetterbeschreibungen den Jahreszeiten zu und vergleichen die beiden Städte.',
      routine: 'Ihr baut mit Steckwürfeln ein Temperaturjahr: Jede Gruppe bekommt einen Monat und steckt so viele Würfel, wie das Monatsmittel in Hamburg in Grad beträgt. Die Türme stellt ihr von Januar bis Dezember nebeneinander: Ein Hügel entsteht. Wo ist der Gipfel? Wo das Tal? Dann sammelt ihr Wetterwörter auf Karten (Stürme, lange warme Tage, Frost, erste Knospen) und legt sie zu den Jahreszeiten.',
      note: {
        mistake: 'Kinder verwechseln das Monatsmittel mit der Höchsttemperatur und wundern sich, dass der Juli nur 18 °C hat. Beim Diagramm malen sie die Säulen bis zur Linie darüber. München halten sie für wärmer im Winter, weil es im Süden liegt.',
        words: 'Sag: „Das Monatsmittel ist der Durchschnitt von Tag und Nacht. Darum ist es niedriger als die Temperatur am Nachmittag.“ Frag: „In welchem Monat ist die Säule am höchsten? Welche Stadt ist im Januar kälter?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder sechs Säulen für Hamburg und ordnen vier Wetterbeschreibungen den Jahreszeiten zu (Stürme, die die Blätter wegwehen: Herbst). Auf dem Blatt für alle sind es zwölf Säulen für München. Auf dem schwereren malen sie München und vergleichen mit Hamburg (im Juli ist München wärmer, am kältesten ist es dort im Januar). Ungerade Werte liegen zwischen zwei Linien. Die Werte sind gerundete Mittel des Deutschen Wetterdienstes von 1991 bis 2020.',
      },
    },
    '3:fair-test-a-model': {
      title: 'Ein fairer Versuch: Modellhaus im Wind',
      objective: 'Die Kinder testen Modellhäuser vor einem Ventilator in einem fairen Versuch (gleicher Ventilator, gleicher Abstand, gleiche Stufe, nur das Haus ändert sich), halten fest, welches Teil zuerst nachgibt, wählen eine Verbesserung und erkennen einen Versuch, der nicht fair war.',
      routine: 'Jede Gruppe baut aus Karteikarten und Klebeband ein kleines Haus. Vor dem Ventilator klebt ihr eine Markierung bei 50 cm auf den Tisch. Ein Kind schaltet zehn Sekunden auf Stufe 3 ein, ein anderes beobachtet: Was knickt oder fliegt zuerst? Dann ändert die Gruppe genau eine Sache, zum Beispiel Strohhalme quer an die Wände, und testet noch einmal. Finger weg vom laufenden Ventilator.',
      note: {
        mistake: 'Kinder ändern zwei Dinge gleichzeitig (schwerer Boden und andere Stufe) und wissen dann nicht, was geholfen hat. Sie rücken den Ventilator näher, um zu sehen, ob das Haus „wirklich“ hält. Die Schwachstelle notieren sie erst nach mehreren Versuchen aus dem Gedächtnis.',
        words: 'Sag: „Fair heißt: Abstand und Stufe bleiben gleich. Nur das Haus wird verändert.“ Frag: „Was habt ihr geändert? Ist sonst alles gleich geblieben?“',
        watch: 'Auf dem leichteren Blatt prüfen die Kinder vier Versuche, ob sie fair sind (Kai ändert Boden und Stufe: nicht fair), testen dreimal und schreiben die nächste Änderung. Auf dem Blatt für alle lesen sie dazu die Daten der Klasse: Die Wände knickten zuerst um, Strohhalme quer an die Wände halfen. Auf dem schwereren finden sie den unfairen Versuch der Klasse (Versuch 2: der Ventilator stand näher) und schreiben, was die Klasse tun soll: noch einmal bei 50 cm auf Stufe 3 testen.',
      },
    },
    // ── Klasse 3: Wie Tiere überleben ──────────────────────────────────────────────────────────────────────────────
    '3:camouflage': {
      title: 'Tarnen und Überleben',
      objective: 'Die Kinder spielen Vögel, die in 30 Sekunden Papierfalter von Zeitungspapier und grünem Rasen einsammeln, zählen, welche Farben am seltensten gefunden wurden, und erklären, warum Falter, die zu ihrem Untergrund passen, eher überleben.',
      routine: 'Ihr schneidet Falter aus grünem, grauem, rotem und gelbem Papier, zehn von jeder Farbe. Auf dem Rasen verteilt eine Gruppe die Falter, während die „Vögel“ wegschauen. Dann sammelt ein Vogel 30 Sekunden lang so viele Falter, wie er sieht; die anderen machen Striche nach Farben. Dasselbe wiederholt ihr auf ausgebreitetem Zeitungspapier. Die nicht gefundenen Falter haben überlebt.',
      note: {
        mistake: 'Kinder meinen, die gefundenen Falter hätten überlebt. Den roten Falter halten sie für gut getarnt, weil er schön ist. Sie verteilen die Falter nicht zufällig, sondern verstecken sie unter Blättern, und dann zählt die Farbe nicht mehr.',
        words: 'Sag: „Die Falter, die der Vogel nicht findet, überleben. Tarnung heißt: so aussehen wie der Untergrund.“ Frag: „Welche Farbe wurde am seltensten gefunden? Warum gerade die?“',
        watch: 'Auf dem leichteren Blatt zählen die Kinder grüne und rote Falter auf dem Rasen und ergänzen, welche am besten überlebt haben, mit einem Grund. Auf dem Blatt für alle sind es Rasen und Zeitungspapier. Auf dem schwereren sind es vier Farben auf beiden Untergründen, ein Säulendiagramm und eine Erklärung, warum die Farbe wichtig ist. Erwartet: auf dem Rasen überleben die grünen, auf dem Papier die grauen. Es zählt, was die Klasse gezählt hat.',
      },
    },
    '3:migration-hibernation-dormancy': {
      title: 'Wie Tiere und Pflanzen den Winter überstehen',
      objective: 'Die Kinder unterscheiden Wegziehen (Störche, Kraniche fliegen in wärmere Gegenden), Winterschlaf (Igel, Siebenschläfer schlafen tief) und Ruhezeit (Bäume werfen Blätter ab, Samen ruhen in der Erde) und sagen, welches Wetter das auslöst.',
      routine: 'Im Herbst baut ihr im Schulgarten einen Laubhaufen in einer ruhigen Ecke als Igel-Winterquartier. Die Kinder sammeln Laub und Reisig und schichten es locker auf. Dazu zeigst du eine Karte mit dem Weg der Störche nach Afrika und hängt ein Foto eines kahlen Baumes neben ein Foto mit Knospen. Ihr sprecht: Was am Wetter ist der Grund? Die Kälte? Weniger Futter?',
      note: {
        mistake: 'Kinder meinen, alle Tiere halten Winterschlaf oder alle Vögel ziehen weg. Den kahlen Baum halten sie für tot. Winterschlaf und Winterruhe (das Eichhörnchen wacht oft auf) werfen sie zusammen.',
        words: 'Sag: „Manche Tiere ziehen weg, manche schlafen tief, manche Pflanzen ruhen. Alle sparen so Kraft, wenn es kalt ist und wenig Futter gibt.“ Frag: „Was macht der Igel im Winter? Warum fliegt der Storch weg?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei sechs Karten wegziehen, Winterschlaf oder Ruhezeit ein (Samen ruhen in der kalten Erde: Ruhezeit). Auf dem Blatt für alle sind es drei Karten und drei Fragen zum Wetter (im Frühling wacht das Tier auf und verlässt sein Winterquartier). Auf dem schwereren sind es zwei Karten, zwei Fragen (die Kraniche fliegen in wärmere Gegenden) und ein Satz über ein Tier im Winter. Einen Igel, der im Winter am Tag herumläuft, meldet ihr einer Igelstation.',
      },
    },
    '3:habitat-change': {
      title: 'Wenn sich ein Lebensraum verändert',
      objective: 'Die Kinder lesen, wie eine neue Autobahn einen Wald teilt, beurteilen zwei Lösungen (eine Grünbrücke und einen Tunnel mit Leitzäunen) nach Nutzen und Kosten und schreiben eine Behauptung mit Beleg und Nachteil.',
      routine: 'Ihr legt in der Turnhalle mit einem Seil eine Autobahn quer durch einen „Wald“ aus Hütchen. Auf einer Seite ist der Teich (ein blaues Tuch). Kinder sind Rehe, Füchse und Kröten und wollen zum Teich, andere sind Autos und fahren auf der Bahn hin und her. Dann baut ihr eine Grünbrücke aus einer Bank und einen Tunnel unter einem Kasten. Was ändert sich? Wer nimmt welchen Weg?',
      note: {
        mistake: 'Kinder meinen, es gebe eine richtige Lösung. Sie vergessen die Kosten oder nennen nur Geld als Nachteil. Dass Rehe enge Tunnel meiden, Kröten aber hindurchgehen, übersehen sie.',
        words: 'Sag: „Eine Behauptung sagt, was du denkst. Ein Beleg aus dem Text zeigt, warum. Ein Nachteil zeigt, dass du fair nachgedacht hast.“ Frag: „Wie hilft dieser Vorschlag den Tieren? Was kostet er?“',
        watch: 'Auf dem leichteren Blatt schauen die Kinder einen Vorschlag an, die Grünbrücke, und kreisen Antworten zu Nutzen und Kosten ein. Auf dem Blatt für alle schreiben sie für beide Vorschläge, wie sie helfen und was sie kosten, und wählen einen. Auf dem schwereren füllen sie eine Tabelle und schreiben eine Behauptung mit Beleg und Nachteil. Beide Vorschläge helfen und kosten Geld; es zählt eine Meinung mit Grund aus dem Text.',
      },
    },
    '3:mealworm-life-cycle': {
      title: 'Mehlwürmer beobachten',
      objective: 'Die Kinder halten Mehlwürmer in Haferflocken mit einer Möhrenscheibe, beobachten sie mehrere Wochen lang, zeichnen und messen sie mit Datum in Zentimetern, kreisen das Stadium ein und vergleichen den Lebenskreislauf des Mehlkäfers mit dem eines Schmetterlings.',
      routine: 'Ihr setzt etwa zwanzig Mehlwürmer aus der Zoohandlung in eine flache Box mit Haferflocken und einer Möhrenscheibe, mit Luftlöchern im Deckel. Alle drei bis vier Tage nimmt jede Gruppe einen Mehlwurm vorsichtig mit einem Löffel heraus, legt ihn auf ein Lineal, misst und zeichnet ihn. Die Möhre tauschst du aus, bevor sie schimmelt. Nach dem Anfassen Hände waschen; am Ende kommen die Tiere zurück in die Zoohandlung.',
      note: {
        mistake: 'Kinder halten den Mehlwurm für einen Wurm. Die Puppe halten sie für tot, weil sie sich kaum bewegt. Beim Messen legen sie das Tier schräg oder messen nur bis zur Mitte.',
        words: 'Sag: „Ein Mehlwurm ist eine Larve, so wie eine Raupe. Aus ihm wird ein Käfer.“ Frag: „In welchem Stadium ist er jetzt? Ist er seit dem letzten Mal gewachsen?“',
        watch: 'Auf dem leichteren Blatt zeichnen die Kinder ihren Mehlwurm viermal, kreisen das Stadium ein und schreiben Larve, Puppe, Käfer den Pfeilen nach von den Eiern an. Auf dem Blatt für alle messen sie dazu achtmal auf den halben Zentimeter. Auf dem schwereren führen sie das Beobachtungsheft und vergleichen mit dem Schmetterling: Jeder Kreislauf hat 4 Stadien; aus der Raupe wird ein Schmetterling, aus dem Mehlwurm ein Käfer. Es zählt, was das Kind wirklich gemessen hat.',
      },
    },
    '3:animals-in-groups': {
      title: 'Tiere leben in Gruppen',
      objective: 'Die Kinder lesen über Wölfe, Honigbienen, Wildgänse und einen Fischschwarm, schreiben, wie jede Gruppe lebt, kreisen ein, wie es ihr hilft (Futter finden, sich schützen, Kraft sparen), und schreiben eine Behauptung mit zwei Belegen.',
      routine: 'Ihr probiert den V-Flug der Wildgänse aus: Auf dem Schulhof läuft eine Gruppe gegen den Wind hintereinander in einer schrägen Reihe, das vorderste Kind hält ein großes Stück Pappe vor sich. Wer hinten läuft, spürt weniger Wind. Nach einer Runde wechselt das vorderste Kind nach hinten, wie bei den Gänsen. Dann sprecht ihr: Was spart die Gruppe? Was hat das mit Wölfen und Bienen zu tun?',
      note: {
        mistake: 'Kinder kreisen alles ein, was ihnen einfällt, statt nur, was im Text steht. Sie meinen, Tiere in Gruppen seien Freunde wie Menschen. Bei der Behauptung schreiben sie zwei Belege vom selben Tier.',
        words: 'Sag: „Ein Beleg steht im Text. Such den Satz, der zeigt, wie die Gruppe hilft.“ Frag: „Wie hilft das Leben im Rudel den Wölfen? Wie sparen die Gänse Kraft?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder über Wölfe und Wildgänse, schreiben, wie die Gruppe lebt, und kreisen ein, wie es hilft. Auf dem Blatt für alle sind es vier Gruppen. Auf dem schwereren schreiben sie zu vier Gruppen und eine Behauptung mit zwei Belegen von zwei verschiedenen Tieren. Erwartet: Bienen finden Futter und schützen sich, Gänse sparen Kraft, Fische schützen sich, Wölfe finden Futter.',
      },
    },
    '3:wolf-and-dog': {
      title: 'Wolf und Hund: verwandt und doch verschieden',
      objective: 'Die Kinder unterscheiden, was nur der Wolf tut (lebt wild im Rudel, geht Menschen meist aus dem Weg), was nur der Hund tut (lebt bei einer Familie, geht an der Leine) und was beide tun (zeigen mit Ohren und Schwanz, wie es ihnen geht), und kennen Regeln für fremde Hunde.',
      routine: 'Du zeigst ein Foto eines Wolfs und eines Hundes nebeneinander, die Kinder sammeln an der Tafel, was gleich und was verschieden ist. Dann spielt ihr Hundesprache: Ein Kind zeigt mit den Armen als Ohren und dem Körper, ob der Hund fröhlich, ängstlich oder warnend ist; die anderen raten. Zum Schluss übt ihr die Regel: Bevor du einen fremden Hund streichelst, fragst du den Halter.',
      note: {
        mistake: 'Kinder meinen, Wölfe jagen Menschen oder seien wilde Hunde. Dass der Hund vom Wolf abstammt, überrascht sie. Einen Hund mit wedelndem Schwanz halten sie immer für freundlich.',
        words: 'Sag: „Der Hund stammt vom Wolf ab. Für den Hund ist seine Familie wie sein Rudel.“ Frag: „Wer lebt wild? Wer geht an der Leine? Was zeigen beide mit Ohren und Schwanz?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei vier Sätzen Wolf oder Hund an und prüfen drei Sätze (in Deutschland leben heute wieder Wölfe: richtig; Wölfe jagen vor allem Menschen: falsch). Auf dem Blatt für alle kommt „beide“ dazu und eine Regel für Hunde. Auf dem schwereren schreiben sie dazu, warum ein Hund seinen Menschen folgt. Kinder mit Angst vor Hunden dürfen beim Spiel zuschauen.',
      },
    },
    // ── Klasse 3: Lebensraum Teich und Bach ────────────────────────────────────────────────────────────────────────
    '2:habitats-adaptations#forscherblatt-lebensraum-teich': {
      title: 'Forscherblatt: Lebensraum Teich',
      objective: 'Die Kinder erforschen einen Teich oder Bach, malen drei Tiere, die dort leben, schreiben ihre Namen und eine Pflanze auf und entscheiden, ob der Lebensraum nass oder trocken ist.',
      routine: 'Ihr besucht einen Teich oder Bach in der Nähe. Jedes Paar hat eine weiße Schale, einen Kescher und eine Becherlupe. Ihr keschert vorsichtig am Ufer, setzt die Tiere kurz in die Schale mit Teichwasser, bestimmt sie mit einer Bildkarte und setzt sie danach genau dort zurück. Am Ufer sucht ihr Pflanzen: Schilf, Rohrkolben, Seerosen. Regel: Ein Erwachsener steht am Ufer, niemand geht ins Wasser.',
      note: {
        mistake: 'Kinder malen Tiere, die sie vom Bilderbuch kennen, aber nicht gesehen haben, etwa Enten statt Wasserschnecken. Die Kaulquappe halten sie für einen Fisch. Pflanzen am Ufer zählen sie nicht zum Teich.',
        words: 'Sag: „Forscher schreiben auf, was sie wirklich gefunden haben.“ Frag: „Wo hast du das Tier gefunden: im Wasser, am Grund, am Ufer? Wie heißt die Pflanze mit dem braunen Kolben?“',
        watch: 'Die Kinder malen drei Tiere ins Bild, schreiben ihre Namen und eine Pflanze und kreisen „nass“ ein. Unterscheide beim Schreiben: Schwache Schreiber schreiben die Namen von Bildkarten ab, starke schreiben einen Satz dazu, wo sie das Tier gefunden haben. Es zählt jedes Tier, das wirklich am Teich lebt. Am Wasser bleiben die Kinder in Sichtweite einer Begleitperson und gehen nie allein ans Ufer. Fasse geschützte Tiere wie Molche nicht an; schaut sie nur an.',
      },
    },
    '3:water-plants': {
      title: 'Wasser- und Sumpfpflanzen im Teich',
      objective: 'Die Kinder ordnen Pflanzen ihrer Zone im Teich zu (Schilf und Rohrkolben am Ufer im Röhricht, Seerose mit Schwimmblättern, Wasserlinse frei schwimmend) und erklären, wie die Pflanzen oben bleiben: Luft in Blatt und Stiel, winzige Blättchen voller Luft, hohle, feste Halme.',
      routine: 'Du bringst einen Halm Schilf, ein Seerosenblatt (oder ein Foto) und eine Schale mit Wasserlinsen aus einem Gartenteich mit. Die Kinder schneiden den Schilfhalm quer auf: Er ist hohl. Sie drücken ein Seerosenblatt oder einen Seerosenstiel unter Wasser und lassen los: Es steigt hoch, kleine Luftbläschen kommen heraus. Mit der Becherlupe zählen sie die Blättchen einer Wasserlinse. Hände waschen.',
      note: {
        mistake: 'Kinder meinen, die Seerose schwimme frei ohne Wurzeln. Schilf und Rohrkolben verwechseln sie. Dass Pflanzen Luft in sich haben, glauben sie erst nach dem Versuch.',
        words: 'Sag: „Im Blatt und im Stiel der Seerose sind viele Luftkammern. Darum schwimmen die Blätter.“ Frag: „Wo wächst die Pflanze: am Ufer, mit Schwimmblättern oder frei schwimmend? Wie bleibt sie oben?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei drei Pflanzen den Ort an und prüfen drei Sätze (die Seerose wurzelt im Schlamm am Grund; Schilf wächst nicht mitten im tiefen Wasser). Auf dem Blatt für alle sind es fünf Pflanzen und eine Zuordnung, wie sie oben bleiben. Auf dem schwereren sind es vier Pflanzen, drei Zuordnungen und ein Satz, warum das Seerosenblatt nicht untergeht. Pflanzen aus fremden Teichen nehmt ihr nicht mit.',
      },
    },
    '3:animals-in-water': {
      title: 'Fische, Frösche, Libellen: atmen und Junge bekommen',
      objective: 'Die Kinder ordnen zu, wie Tiere am Teich atmen (Fische mit Kiemen, Schwan und Ente mit der Lunge, Kröte, Frosch und Molch erst mit Kiemen, dann mit der Lunge), wo sie ihre Eier ablegen, und nummerieren das Leben der Libelle.',
      routine: 'Du zeigst einen kurzen Film, wie eine Libelle aus ihrer Larvenhaut schlüpft, oder findet am Teich eine leere Larvenhaut an einem Halm. Die Kinder betrachten sie mit der Becherlupe: Wo ist die Libelle herausgekommen? Dann legt ihr Tierkarten in drei Reifen: Kiemen, Lunge, erst Kiemen dann Lunge. Bei jedem Tier fragt ihr: Lebt es immer im Wasser?',
      note: {
        mistake: 'Kinder meinen, alle Tiere am Teich atmen unter Wasser, auch die Ente. Kaulquappen ordnen sie der Lunge zu. Dass die Ringelnatter ihre Eier an Land legt, wissen viele nicht.',
        words: 'Sag: „Kiemen holen Sauerstoff aus dem Wasser, Lungen aus der Luft. Frösche, Kröten und Molche brauchen erst Kiemen, dann die Lunge.“ Frag: „Wo legt das Tier seine Eier? Wie nennt man es, wenn aus der Larve eine Libelle wird?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei drei Tieren an, wie sie atmen (Erdkröte: erst Kiemen, dann Lunge), und prüfen drei Sätze. Auf dem Blatt für alle sind es vier Tiere und wo sie ihre Eier ablegen (Ringelnatter und Schwan an Land, Karpfen und Grasfrosch im Wasser). Auf dem schwereren sind es drei Tiere, das Leben der Libelle in vier Schritten (Eier ins Wasser, Larve, aus dem Wasser klettern, schlüpfen) und das Wort Verwandlung.',
      },
    },
    '2:water-shapes-land': {
      title: 'Wasser formt das Land',
      objective: 'Die Kinder gießen immer wieder Wasser über einen Sandhügel, beobachten, wie Sand weggespült wird, eine Rinne entsteht und sich unten verteilt, und vergleichen das mit dem Donaudurchbruch bei Weltenburg, den die Donau in sehr vielen tausend Jahren geformt hat.',
      routine: 'In einer Wanne baut jede Gruppe einen Hügel aus feuchtem Sand. Ein Kind fotografiert oder zeichnet ihn. Dann gießt ein Kind von oben langsam einen Becher Wasser darüber, ein anderes macht einen Strich, ein drittes beschreibt, was passiert. Nach zehn Bechern vergleicht ihr: Wo ist die Rinne? Wo liegt der Sand jetzt? Dann zeigst du ein Foto vom Donaudurchbruch.',
      note: {
        mistake: 'Kinder meinen, das Wasser mache Sand kaputt, statt ihn wegzutragen. Sie gießen schnell und alles auf einmal. Dass ein Fluss genauso arbeitet, nur viel langsamer, glauben sie zuerst nicht.',
        words: 'Sag: „Das Wasser nimmt Sand mit und legt ihn woanders ab. Ein Fluss macht das mit Felsen, nur viel langsamer.“ Frag: „Wie lange hat es bei uns gedauert? Und bei der Donau?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder den Hügel vorher und nachher und kreuzen an, ob das Wasser Sand mitnimmt und eine Rinne entsteht. Auf dem Blatt für alle machen sie Striche für die Becher und kreisen ein, was sie gesehen haben. Auf dem schwereren ergänzen sie dazu: Die Wanne veränderte sich in Minuten, die Donau formte ihr Tal in sehr vielen tausend Jahren. Erwartet: eine Rinne, unten verteilter Sand, ein niedrigerer Hügel.',
      },
    },
    // ── Klasse 2: Schwimmen und Sinken ─────────────────────────────────────────────────────────────────────────────
    '1:sink-float': {
      title: 'Schwimmt es oder sinkt es? Vermuten und prüfen',
      objective: 'Die Kinder vermuten vor dem Versuch, ob Gegenstände schwimmen oder sinken, prüfen es in einer Wanne, halten Vermutung und Ergebnis getrennt fest und entdecken, dass manche schweren Dinge schwimmen und manche leichten sinken.',
      routine: 'Auf dem Tisch steht eine durchsichtige Wanne, halb voll mit Wasser, daneben echte Dinge: ein Blatt, ein Apfel, ein Tannenzapfen, ein Holzklotz, ein Stein, eine Schraube, ein Schlüssel, eine Zange. Zu jedem Ding stimmen die Kinder zuerst mit dem Daumen ab: hoch für schwimmt, runter für sinkt. Dann legt ein Kind es vorsichtig ins Wasser. Was war überraschend? Verschüttetes Wasser wischt ihr sofort auf.',
      note: {
        mistake: 'Kinder ändern ihre Vermutung nach dem Versuch, damit sie stimmt. Sie meinen, schwere Dinge sinken immer und leichte schwimmen immer. Den Holzklotz drücken sie unter Wasser und sagen dann, er sinke.',
        words: 'Sag: „Forscher vermuten zuerst und prüfen dann. Eine falsche Vermutung lehrt uns etwas.“ Frag: „Der Kürbis ist schwerer als der Nagel. Warum schwimmt er?“',
        watch: 'Auf dem ersten Blatt verbinden die Kinder vor dem Versuch jedes Ding mit „schwimmt“ oder „sinkt“: 4, 6 oder 8 Dinge vom leichteren Blatt bis zum schwereren. Hier ist jede Linie richtig, es ist eine Vermutung. Auf dem Versuchsblatt malen sie bei „Meine Vermutung“ und bei „Der Versuch“ je einen Ring aus und den Stern, wenn es sie überrascht hat. Prüfe, dass „Der Versuch“ zeigt, was die Klasse gesehen hat, und die Vermutung nicht verbessert wurde. Im Wasser schwimmen Blatt, Apfel, Tannenzapfen, Ball, Kürbis, Bleistift und Holzklotz; Stein, Schraube, Schlüssel, Gabel, Hammer, Zange, Schere und Nagel sinken.',
      },
    },
    '1:sink-float#schwer-oder-leicht-sinkt': {
      title: 'Schwer oder leicht? Schwimmen und Sinken an der Balkenwaage',
      objective: 'Die Kinder vergleichen zwei Dinge auf einer Balkenwaage, sehen, welches schwerer ist, und kreisen ein, welches im Wasser schwimmt; so entdecken sie, dass das schwerere Ding nicht immer sinkt.',
      routine: 'Ihr stellt eine Balkenwaage neben die Wasserwanne. Ein Kind legt einen Apfel und einen Nagel in die Schalen: Der Apfel ist schwerer. Die Klasse vermutet: Was sinkt? Dann legt ihr beide ins Wasser. Dasselbe mit Holzklotz und Hammer, Tannenzapfen und Kartoffel. An der Tafel sammelt ihr: schwerer und schwimmt, leichter und sinkt.',
      note: {
        mistake: 'Kinder kreisen das leichtere Ding ein, weil sie meinen, leicht heiße schwimmt. Beim Apfel und dem Nagel sind sie sicher, dass der schwerere Apfel sinkt. Die Kartoffel halten viele für einen Schwimmer wie den Apfel.',
        words: 'Sag: „Die Waage zeigt, was schwerer ist. Ob etwas schwimmt, hängt nicht nur vom Gewicht ab, sondern auch vom Stoff.“ Frag: „Welches ist schwerer? Welches schwimmt? Passt das zusammen?“',
        watch: 'Auf dem Blatt stehen vier Paare auf der Waage; die Kinder kreisen in jedem Paar ein, was schwimmt, zum Beispiel das Blatt, nicht die Zange; den Apfel, nicht den Nagel; den Tannenzapfen, nicht die Kartoffel; den Holzklotz, nicht den Hammer. Prüfe mit dem Lösungsteil des Blattes. Die meisten Kartoffeln sinken im Leitungswasser; zweifelt ein Kind, prüft es mit einer echten Kartoffel.',
      },
    },
    '2:sink-float': {
      title: 'Schwimmt Knete? Knetkugel und Knetboot',
      objective: 'Die Kinder prüfen eine Knetkugel und dieselbe Knete als Boot, finden, dass die Kugel sinkt und das Boot schwimmt, erkennen dasselbe bei Stahl (Nagel und Schiff) und entscheiden mit ihren Ergebnissen, ob Sätze über das Schwimmen richtig oder falsch sind.',
      routine: 'Jedes Paar bekommt zwei gleich große Stücke Knete und eine Schale Wasser. Zuerst rollen beide eine Kugel und legen sie ins Wasser: Sie sinkt. Dann drückt ein Kind die Knete zu einem flachen Boot mit hohem Rand. Wer schafft ein Boot, das schwimmt? Dann legt ihr Murmeln als Ladung hinein. Am Ende zeigst du ein Foto eines großen Schiffes aus Stahl.',
      note: {
        mistake: 'Kinder meinen, das Boot sei leichter als die Kugel. Sie machen den Boden zu dünn, und das Boot läuft voll. Dass ein Schiff aus Stahl schwimmt, ein Nagel aber sinkt, halten sie für einen Widerspruch.',
        words: 'Sag: „Die Knete ist dieselbe und wiegt gleich viel. Nur die Form ist anders. Das Boot drückt mehr Wasser zur Seite, und das Wasser drückt es nach oben.“ Frag: „Was hast du verändert? Was ist gleich geblieben?“',
        watch: 'Auf „Schwimmt Knete?“ malen die Kinder aus, wo jede Knetform landet, kreisen das Schiff ein, nicht den Nagel, und malen ihr eigenes Knetboot. Auf „Richtig oder falsch?“ lesen sie sechs Sätze, darunter: Alle leichten Dinge schwimmen: falsch; manche schweren Dinge schwimmen: richtig; ein Ball voller Luft sinkt: falsch; ein Schiff aus Stahl schwimmt: richtig; eine Kartoffel schwimmt: falsch. Lies den schwächeren Lesern die Sätze vor.',
      },
    },
    '1:design-a-raft': {
      title: 'Ein Floß planen',
      objective: 'Die Kinder planen ein Floß, das 10 Ein-Cent-Münzen trocken über eine Wanne trägt, wählen schwimmende Materialien (Eisstiele, Styroporschale, Korken, Strohhalme, Klebeband), bauen es und beschriften, welche Teile die Münzen trocken halten.',
      routine: 'Jede Gruppe bekommt eine Kiste mit Eisstielen, Korken, Strohhalmen, einer Styroporschale und Klebeband. Bevor gebaut wird, testet ihr jedes Material einzeln in der Wanne: Schwimmt es? Dann zeichnet jede Gruppe zuerst ihren Plan und baut danach. Zum Schluss legt ihr die zehn Münzen einzeln auf das Floß. Die Wanne ist nur halb voll; Verschüttetes wischt ihr sofort auf.',
      note: {
        mistake: 'Kinder bauen sofort los, ohne zu planen, und kleben alles zusammen, was in der Kiste liegt. Sie bauen hoch statt breit, und das Floß kippt. Beim Beschriften schreiben sie nur das Material, nicht wozu es dient.',
        words: 'Sag: „Ein breites, flaches Floß trägt mehr. Ein Rand hält die Münzen trocken.“ Frag: „Warum hast du Korken genommen? Welches Teil hält die Münzen über dem Wasser?“',
        watch: 'Auf dem leichteren Blatt haken die Kinder die benutzten Materialien ab und malen das Floß an. Auf dem Blatt für alle malen sie ihr Floß und beschriften zwei Teile, die die Münzen trocken halten. Auf dem schwereren beschriften sie drei Teile und schreiben, warum es schwimmen wird, zum Beispiel weil Korken und Styropor leicht sind. Es gibt keine falsche Antwort: Es zählt das Floß, das die Gruppe wirklich plant und baut. Gut beschriftet ist ein Teil mit Material und Aufgabe.',
      },
    },
    '1:test-two-rafts': {
      title: 'Flöße im Test: Wie viele Münzen tragen sie?',
      objective: 'Die Kinder legen 1-Cent-Münzen einzeln auf zwei oder drei Flöße, bis Wasser hineinläuft oder sie sinken, machen für jede Münze einen Strich, vergleichen die Zahlen und prüfen, ob der Test fair war.',
      routine: 'Die Flöße aus der letzten Stunde schwimmen in derselben Wanne. Ein Kind legt Münze für Münze immer in die Mitte, ein zweites macht für jede Münze einen Strich an der Tafel, die anderen zählen laut mit. Sobald Wasser über den Rand läuft, ist Schluss. Dann kommt das nächste Floß dran, in derselben Wanne, mit denselben Münzen. Verschüttetes Wasser sofort aufwischen.',
      note: {
        mistake: 'Kinder zählen die Striche einzeln statt in Fünferbündeln und verzählen sich. Sie legen die Münzen bei einem Floß an den Rand und beim anderen in die Mitte. Ein Floß in der Wanne und eines im Bach zu testen, halten sie für fair.',
        words: 'Sag: „Fair ist ein Test, wenn alles gleich bleibt außer dem Floß: dieselbe Wanne, dieselben Münzen, dieselbe Stelle.“ Frag: „Wie viele Münzen mehr hat das blaue Floß getragen? Was war bei beiden gleich?“',
        watch: 'Auf dem leichteren Blatt zählen die Kinder bis zu zehn Striche für zwei Flöße (Rot 3, Blau 8; Blau trägt mehr) und malen ihr Floß. Auf dem Blatt für alle sind es bis zu zwanzig Striche (Rot 12, Blau 16, also 4 mehr) und drei Sätze zum fairen Test. Auf dem schwereren sind es drei Flöße (Rot 11, Blau 13, Grün 19): Grün trägt am meisten, Rot am wenigsten; dazu schreiben sie, wie ein Floß besser wird. Ein Floß in der Wanne und eines im Bach zu testen ist nicht fair.',
      },
    },
    // ── Klasse 3: Unser Landkreis und unser Bundesland ─────────────────────────────────────────────────────────────
    '3:our-district': {
      title: 'Unser Landkreis: Städte, Flüsse und Berge auf der Karte',
      objective: 'Die Kinder lesen die Karte eines Beispiel-Landkreises mit Legende (Kreisstadt, Ort, Fluss, See, Wald, Berge, Nordpfeil), finden Orte an See, Fluss und Wald und die Kreisstadt und schreiben ihren eigenen Landkreis und zwei Nachbarkreise auf.',
      routine: 'Du hängst eine Karte eures Landkreises auf (vom Landratsamt oder aus dem Atlas). Die Kinder suchen zuerst euren Schulort und kleben einen roten Punkt darauf, dann die Kreisstadt. Mit Wollfäden fahren sie die Flüsse nach. Jede Gruppe bekommt ein Legendenzeichen und sucht es auf der Karte. Zum Schluss legt ihr fest: Welche Kreise grenzen an unseren?',
      note: {
        mistake: 'Kinder verwechseln das Zeichen für Kreisstadt und Ort oder lesen nur die Ortsnamen, ohne die Legende zu nutzen. Den Landkreis halten sie für dasselbe wie das Bundesland. Kreisfreie Städte suchen sie vergeblich im Landkreis.',
        words: 'Sag: „Ein Landkreis besteht aus mehreren Städten und Gemeinden. Die Kreisstadt ist sein Verwaltungssitz mit dem Landratsamt.“ Frag: „Welches Zeichen steht für die Kreisstadt? Welcher Ort liegt am See?“',
        watch: 'Auf dem leichteren Blatt finden die Kinder auf der Karte des Landkreises Lindenau den Ort am See (Ebersdorf), am Wald (Weilhausen) und die Kreisstadt (Rodingen). Auf dem Blatt für alle sind es andere Orte und dazu die Namen ihres eigenen Landkreises. Auf dem schwereren finden sie den Ort am Wald und am Fluss und schreiben ihren Landkreis und zwei Nachbarkreise auf. Wohnt ihr in einer kreisfreien Stadt, schreiben die Kinder diese und die Kreise rundherum.',
      },
    },
    '3:where-people-live': {
      title: 'Wo Menschen in Deutschland wohnen und warum',
      objective: 'Die Kinder lesen, wie es in Gegenden Deutschlands ist (Alpen, Bayerischer Wald, Seenplatte, Rhein-Main, Ruhrgebiet, Hamburg), finden sie auf der Karte, entscheiden, ob dort viele oder wenige Menschen wohnen, und begründen mit Land, Wasser und Arbeit.',
      routine: 'Ihr legt eine große Deutschlandkarte auf den Boden. Jedes Kind bekommt zehn Linsen oder Reiskörner als „Menschen“ und verteilt sie dort, wo es denkt, dass viele wohnen. Dann zeigst du eine Karte der Bevölkerungsdichte oder ein Nachtfoto Deutschlands aus dem Weltall. Wo leuchtet es hell? Ihr vergleicht: Wo lagen unsere Linsen richtig?',
      note: {
        mistake: 'Kinder meinen, dort wo es schön ist (Berge, Seen), wohnen die meisten Menschen. Hamburg halten sie für eine Gegend mit wenigen Menschen, weil dort Wasser ist. Den Grund begründen sie mit „weil es dort schön ist“ statt mit Arbeit oder Land.',
        words: 'Sag: „Viele Menschen wohnen dort, wo es Arbeit gibt, wo das Land flach ist und wo Straßen, Bahnen und Häfen sind.“ Frag: „Gibt es dort viel Arbeit? Ist das Land leicht zu bebauen?“',
        watch: 'Auf dem leichteren Blatt finden die Kinder drei Gegenden und kreuzen an: Rhein-Main viele, Alpen und Bayerischer Wald wenige Menschen. Auf dem Blatt für alle sind es vier Gegenden und der beste Grund (viele Arbeitsplätze). Auf dem schwereren sind es Hamburg und das Ruhrgebiet (viele) und der Bayerische Wald und die Seenplatte (wenige), dazu ein Satz über die eigene Gegend mit Grund aus Land, Wasser oder Arbeit. Kein Kind muss sagen, warum seine Familie dort wohnt.',
      },
    },
    '3:economic-resources': {
      title: 'Bäckerei: Natur, Menschen und Hilfsmittel',
      objective: 'Die Kinder ordnen, was eine Bäckerei braucht, in drei Gruppen: aus der Natur (Weizen vom Hof, Wasser, Salz), Menschen (der Bäcker, die Verkäuferin) und Hilfsmittel (Backofen, Knetmaschine, Lieferwagen, das Haus der Bäckerei), und tun dasselbe für einen Betrieb in ihrem Ort.',
      routine: 'Ihr backt zusammen ein einfaches Brot oder Brötchen oder besucht eine Bäckerei im Ort. Vorher legst du Bildkarten aus: Weizenähren, Wasserflasche, Salz, ein Foto des Bäckers, den Ofen, die Knetmaschine. Die Kinder legen sie in drei Kisten mit Bildzeichen: ein Baum für Natur, ein Mensch für Menschen, ein Werkzeug für Hilfsmittel. Was fehlt, damit Brot entsteht?',
      note: {
        mistake: 'Kinder ordnen den Weizen den Hilfsmitteln zu, weil daraus erst in der Mühle Mehl wird. Das Haus der Bäckerei halten sie nicht für ein Hilfsmittel. Den Bäcker legen sie zur Natur, weil er „echt“ ist.',
        words: 'Sag: „Aus der Natur kommt, was es dort gibt. Menschen bringen ihre Arbeit und ihr Können mit. Hilfsmittel sind gebaute Dinge für die Arbeit.“ Frag: „Wächst das, hat das jemand gebaut, oder ist das ein Mensch?“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder sechs Karten in ihre Spalte; jede Spalte erklärt kurz, was sie meint. Auf dem Blatt für alle sind es neun Karten ohne Erklärung. Auf dem schwereren füllen sie dazu eine Tabelle für einen echten Betrieb im Ort, je ein Beispiel aus der Natur, Menschen und Hilfsmittel. Lösung: Salz, Wasser, Weizen; Verkäuferin, Bäcker; Backofen, Haus, Knetmaschine, Lieferwagen.',
      },
    },
    '3:adapt-or-modify': {
      title: 'Wohnen in Wüste, Gebirge, Küste und Ebene',
      objective: 'Die Kinder ordnen Lebensweisen vier Landschaften zu (Wüste, Gebirge, Küste, Ebene), unterscheiden, ob Menschen sich anpassen oder den Ort verändern (ein Tunnel durch den Fels, Häuser auf Warften), und vergleichen ein Alpendorf mit einer Hallig.',
      routine: 'In vier Sandkisten oder Wannen baut ihr Landschaften: einen Berg aus nassem Sand, eine flache Küste mit Wasser, eine trockene Wüste, eine weite Ebene. Jede Gruppe bekommt ein Problem (Hochwasser, Lawinen, Hitze, Wind) und baut mit Knete und Hölzchen eine Lösung. Dann gießt ihr Wasser auf die Küste: Bleibt das Haus auf dem Erdhügel trocken? Ihr sprecht: Hat die Gruppe sich angepasst oder den Ort verändert?',
      note: {
        mistake: 'Kinder halten jedes Bauen für Verändern, auch wenn ein Haus nur dick gebaut ist. Den Deich ordnen sie dem Anpassen zu. Die Hallig kennen viele nicht und verwechseln sie mit einer Insel mit Strand.',
        words: 'Sag: „Anpassen heißt: Die Menschen leben oder bauen so, dass es zum Ort passt. Verändern heißt: Sie verändern den Ort selbst.“ Frag: „Bleibt die Landschaft gleich, oder wird sie umgebaut?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder vier Landschaften und kreisen zu jeder Lebensweise den Ort ein (ein Tunnel durch den Fels: Gebirge). Auf dem Blatt für alle kreisen sie bei sechs Karten ein: anpassen oder verändern. Auf dem schwereren vergleichen sie ein Alpendorf (Schutzwald und Zäune gegen Lawinen) mit einer Hallig (Häuser auf Warften gegen Sturmflut) und schreiben eine Gemeinsamkeit und einen Unterschied. Zeig die Hallig auf einer Karte der Nordsee.',
      },
    },
    '3:regional-traffic-routes': {
      title: 'Straßen, Schienen, Flüsse: Verkehrswege in der Region',
      objective: 'Die Kinder lesen eine Verkehrskarte eines Beispiel-Landkreises mit Legende (Autobahn, Auffahrt, Bahnlinie, Bahnhof, Hafen, Flugplatz), finden Verbindungen zwischen Orten und schreiben einen Vorteil und einen Nachteil einer neuen Straße.',
      routine: 'Ihr baut auf dem Boden mit Kreppband einen kleinen Landkreis: graue Streifen für die Autobahn, ein Streifen mit Querstrichen für die Bahnlinie, ein blaues Band für den Fluss. Karten mit Ortsnamen liegen daneben. Ein Kind schiebt einen Spielzeugzug, ein anderes ein Auto: Wo kann das Auto auf die Autobahn? Wo hält der Zug? Dann sucht ihr eure eigene nächste Auffahrt und den nächsten Bahnhof.',
      note: {
        mistake: 'Kinder meinen, man könne überall auf die Autobahn auffahren. Bahnlinie und Straße verwechseln sie, weil beide Linien sind. Beim Nachteil einer neuen Straße nennen sie nur „sie kostet Geld“.',
        words: 'Sag: „Auf die Autobahn kommst du nur an einer Auffahrt. Die Legende sagt, welche Linie was bedeutet.“ Frag: „Mit welchem Verkehrsmittel kommst du von hier nach dort? Was wird für die neue Straße weggenommen?“',
        watch: 'Auf dem leichteren Blatt finden die Kinder den Ort am Flugplatz (Gerdingen), die Bahnverbindung von Bredstedt (nach Ebersdorf) und den Ort mit Auffahrt (Rodingen). Auf dem Blatt für alle sind es zwei Fragen und zwei Sätze zum Prüfen. Auf dem schwereren finden sie den Ort mit Hafen (Bredstedt) und den Zug von Hollstedt nach Weilhausen und schreiben einen Vorteil (kürzerer Weg, weniger Verkehr im Ort) und einen Nachteil (Bäume werden gefällt, Tiere verlieren ihren Lebensraum, mehr Lärm) einer Straße durch den Wald.',
      },
    },
    // ── Klasse 3: Unsere Gemeinde ──────────────────────────────────────────────────────────────────────────────────
    '3:mayor-and-council': {
      title: 'Bürgermeister und Gemeinderat: Wer entscheidet im Ort?',
      objective: 'Die Kinder unterscheiden, was die Gemeinde entscheidet (Bücherei, Spielplatz, Freibad, Baugebiet) und was nicht (Schulfächer, Ferien, Tempo auf der Autobahn, Bundeskanzler), verbinden, wer was tut (Bürgerinnen und Bürger wählen, die Bürgermeisterin leitet, die Verwaltung bearbeitet Anträge), und nummerieren den Weg eines Antrags.',
      routine: 'Ihr spielt eine Gemeinderatssitzung: Ein Kind ist die Bürgermeisterin, sechs Kinder sind der Gemeinderat, die anderen sind Bürgerinnen und Bürger. Eine Gruppe schreibt einen Wunsch auf (eine Bank am Schulweg). Die Bürgermeisterin liest ihn vor, der Rat spricht darüber und stimmt mit Handzeichen ab. Wenn möglich, besucht ihr das Rathaus oder ladet eure Bürgermeisterin ein.',
      note: {
        mistake: 'Kinder meinen, die Bürgermeisterin entscheide alles allein. Sie glauben, die Gemeinde bestimme die Ferien oder wer Bundeskanzler wird. Beim Weg des Antrags lassen sie die Abstimmung aus.',
        words: 'Sag: „Der Gemeinderat entscheidet gemeinsam. Die Bürgermeisterin leitet die Sitzungen, die Verwaltung im Rathaus bearbeitet Anträge.“ Frag: „Entscheidet das unsere Gemeinde, oder entscheiden das andere, zum Beispiel das Land?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei fünf Dingen an, ob die Gemeinde entscheidet, und verbinden drei Aufgaben (die Verwaltung stellt Ausweise aus und bearbeitet Anträge). Auf dem Blatt für alle sind es vier Dinge und der Weg eines Antrags in vier Schritten. Auf dem schwereren schreiben sie dazu einen kurzen Antrag. Reihenfolge: Die Kinder schreiben einen Brief, die Bürgermeisterin bringt ihn in den Rat, der Rat spricht und stimmt ab, die Gemeinde lässt bauen.',
      },
    },
    '3:community-problem': {
      title: 'Ein Problem in unserer Gemeinde lösen',
      objective: 'Die Kinder lesen von einem Problem in einem Beispielort (eine viel befahrene Straße ohne Zebrastreifen zwischen Häusern und Park), sammeln Lösungen mit Kosten und Nutzen, wählen eine und schreiben einen Brief an den Gemeinderat.',
      routine: 'Ihr geht euren Schulweg ab und sucht eine Stelle, an der das Überqueren schwierig ist. Die Kinder zählen eine Minute lang die Autos und schätzen, wie schnell sie fahren. Zurück in der Klasse sammelt ihr Lösungen an der Tafel: ein Schild, ein Zebrastreifen, eine Ampel, Lotsen am Schulweg. Bei jeder fragt ihr: Was kostet das? Was hilft es?',
      note: {
        mistake: 'Kinder wählen immer die teuerste Lösung, ohne die Kosten zu bedenken. Im Brief schreiben sie nur den Wunsch, ohne Grund oder Dank. Sie meinen, der Gemeinderat baue die Ampel selbst.',
        words: 'Sag: „Ein guter Brief nennt das Problem, einen Vorschlag mit Grund und bedankt sich.“ Frag: „Was kostet dein Vorschlag? Was hilft er? Warum ist er besser als die anderen?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder einen von drei Vorschlägen mit Kosten und Nutzen ein und ergänzen zwei Sätze eines Briefes. Auf dem Blatt für alle schreiben sie drei Lösungen mit Kosten und Nutzen und einen Brief. Auf dem schwereren kreisen sie dazu ein, wer den Plan umsetzt: die Gemeindeverwaltung mit dem Bauhof. Beim Brief gibt es keine falsche Antwort. Über eine Ampel oder einen Zebrastreifen entscheidet in Deutschland die Straßenverkehrsbehörde.',
      },
    },
    '3:see-a-question-differently': {
      title: 'Warum Menschen im Ort verschieden denken',
      objective: 'Die Kinder verbinden die Meinung von Menschen zu einer Frage in einem ausgedachten Ort (eine Hundewiese, ein Skatepark) mit dem, was dahintersteckt (ein Erlebnis, ein Haustier, ein Lieblingssport, ein ruhiges Zuhause, Steuergeld klug ausgeben), und schreiben ihre eigene Meinung mit Grund.',
      routine: 'Du stellst eine echte Frage aus eurer Schule: Soll der Schulhof ein Fußballfeld bekommen oder eine Ruhe-Ecke? Die Kinder stellen sich an einer Linie auf: ganz links ja, ganz rechts nein, in der Mitte unsicher. Dann fragst du einzelne Kinder: Was steckt hinter deiner Meinung? Zum Schluss stellen sich die Kinder an die andere Seite und überlegen, was diesen Kindern wichtig ist.',
      note: {
        mistake: 'Kinder meinen, wer eine andere Meinung hat, sei gemein oder liege falsch. Sie verbinden die Meinung mit dem Beruf statt mit dem, was der Person wichtig ist. Bei der eigenen Meinung schreiben sie nur ja oder nein.',
        words: 'Sag: „Hinter jeder Meinung steckt etwas, das dem Menschen wichtig ist: ein Erlebnis, eine Arbeit, ein Wunsch.“ Frag: „Was ist Herrn Wagner wichtig? Was ist dir wichtig?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder Meinungen zur Hundewiese mit dem, was dahintersteckt (Herr Kraus wurde als Junge gebissen: ein schlimmes Erlebnis von früher). Auf dem Blatt für alle geht es um den Skatepark, dazu die eigene Meinung mit Grund. Auf dem schwereren schreiben sie dazu, was jemandem wichtig sein könnte, der anders denkt (Herr Wagner: ein ruhiges Zuhause; Herr Olsen: Steuergeld klug ausgeben). Jede eigene Meinung mit Grund zählt.',
      },
    },
    '3:nonprofits-civic-groups': {
      title: 'Vereine und Hilfsorganisationen helfen allen',
      objective: 'Die Kinder erklären, wie gemeinnützige Organisationen und Vereine allen helfen (das Deutsche Rote Kreuz nach Hochwasser und mit Blutspenden, die Tafel mit Lebensmitteln, das Tierheim, der Förderverein der Schule), unterscheiden sie von einer Firma, die Gewinn macht, und schreiben über eine Gruppe, die allen hilft.',
      routine: 'Ihr sammelt an der Tafel alle Vereine, die die Kinder kennen: Sportverein, Freiwillige Feuerwehr, Förderverein, Musikverein. Kinder erzählen, wo sie mitmachen. Dann lädst du jemanden ein, etwa vom Roten Kreuz oder der Feuerwehr, oder zeigst Fotos von einer Tafel. Ihr überlegt: Wer bekommt hier Geld, und wofür wird es ausgegeben?',
      note: {
        mistake: 'Kinder meinen, gemeinnützige Organisationen hätten gar kein Geld. Die Tafel halten sie für einen Supermarkt. Einen Verein verwechseln sie mit einer Firma, weil beide Mitglieder oder Mitarbeiter haben.',
        words: 'Sag: „Eine gemeinnützige Organisation gibt ihr Geld aus, um zu helfen, nicht um Gewinn zu machen. In einem Verein tun Menschen gemeinsam etwas für ihren Ort.“ Frag: „Wem hilft diese Gruppe? Macht sie Gewinn?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder an, wie vier Gruppen helfen (das Tierheim kümmert sich um Tiere ohne Zuhause; der Förderverein sammelt Geld für die Schule). Auf dem Blatt für alle kreisen sie ein, ob eine Gruppe allen hilft oder eine Firma ist, und kreuzen die beste Antwort an. Auf dem schwereren sind es drei Fragen (das Rote Kreuz hilft nach Hochwasser, Bränden und Stürmen) und ein Text über eine Gruppe, die allen hilft. Bei der Tafel sprichst du so, dass sich keine Familie bloßgestellt fühlt.',
      },
    },
    // ── Klasse 3: Spuren der Vergangenheit ─────────────────────────────────────────────────────────────────────────
    '3:two-sources-one-event': {
      title: 'Zwei Quellen, ein Ereignis: Was sagen sie?',
      objective: 'Die Kinder vergleichen ein Kindertagebuch und einen Zeitungsbericht über dasselbe Ereignis (die Eröffnung einer Brücke 1905, das erste Feuerwehrauto 1912), ordnen jede Angabe zu: nur das Tagebuch, nur die Zeitung oder beide, und sagen, welche Quelle mehr über Gefühle erzählt.',
      routine: 'Du bringst eine heutige Lokalzeitung mit einem Bericht über ein Schulfest oder ein Ereignis im Ort mit. Zwei Kinder, die dabei waren, schreiben dazu einen Tagebucheintrag von drei Sätzen. Ihr legt beides nebeneinander und markiert: blau, was in beiden steht, gelb, was nur die Zeitung sagt, grün, was nur im Tagebuch steht. Was erfährt man nur aus dem Tagebuch?',
      note: {
        mistake: 'Kinder halten die Zeitung für wahrer und das Tagebuch für unwichtig. Angaben mit anderen Worten erkennen sie nicht als dieselbe („Eine Kapelle hat gespielt“ und „eine Kapelle spielte“). Zahlen wie 500 Menschen ordnen sie dem Tagebuch zu, weil Luise dabei war.',
        words: 'Sag: „Eine Zeitung berichtet für viele Leser, was geschah. Ein Tagebuch erzählt, was einer Person wichtig war und wie sie sich gefühlt hat.“ Frag: „Steht das in beiden Quellen? Woher weißt du, wie Luise sich gefühlt hat?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder Luises Tagebuch und das Flussheimer Tageblatt über die neue Brücke und kreisen bei jeder Angabe die Quelle ein. Auf dem Blatt für alle geht es um Pauls Tagebuch und das erste Feuerwehrauto der Stadt. Auf dem schwereren kommt die Brücke zurück, dazu ein Satz: Das Tagebuch erzählt mehr über Gefühle (Luise hatte Angst, als die Brücke wackelte). Lösung Brücke: 500 Menschen, Bauzeit zwei Jahre nur Zeitung; Eis und Weg zu Oma nur Tagebuch; Eröffnung und Kapelle beide.',
      },
    },
    '3:who-made-a-source': {
      title: 'Alte Quellen: Für wen und wozu gemacht?',
      objective: 'Die Kinder lesen kurze alte Quellen (ein Plakat, eine Zeitungsanzeige, einen Brief, ein Bahnhofsschild), entscheiden mit Hinweisen aus der Quelle, für wen sie gemacht wurde und warum, und schreiben den Hinweis ab.',
      routine: 'Du legst echte heutige „Quellen“ aus: einen Einkaufszettel, ein Plakat vom Schulfest, eine Postkarte, einen Fahrplan. Die Kinder raten in Paaren: Für wen ist das gemacht? Warum? Welches Wort verrät es? Dann zeigst du alte Plakate oder Anzeigen aus dem Ortsarchiv oder einem Buch. Ihr stellt dieselben Fragen und unterstreicht den verräterischen Hinweis.',
      note: {
        mistake: 'Kinder antworten nach dem Bild oder nach Vermutung statt nach dem Text. Beim Brief halten sie Tante Grete für die Empfängerin, weil sie im Brief vorkommt. Als Hinweis schreiben sie einen ganzen Absatz ab statt die eine Zeile.',
        words: 'Sag: „Die Quelle verrät selbst, für wen sie gemacht wurde, oft in der ersten Zeile oder in der Anrede.“ Frag: „Wen spricht die Quelle an? Was soll der Leser tun?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder bei einem Plakat für frische Äpfel von 1952 und einer Anzeige von 1925 ein, für wen und warum (Leute auf dem Markt; sie sollen Äpfel kaufen). Auf dem Blatt für alle geht es um ein Plakat zum Schützenfest von 1910 und weitere Quellen. Auf dem schwereren schreiben sie dazu den Hinweis ab: Annas Brief ist für ihre Mutter („Liebe Mama,“), sie bittet um ihre Jacke; das Schild von 1890 ist für Reisende („AN ALLE REISENDEN“). Die Quellen sind ausgedacht; sag das den Kindern.',
      },
    },
    '3:cause-effect-history': {
      title: 'Ursachen und Folgen in der Geschichte eines Ortes',
      objective: 'Die Kinder lesen die Geschichte des Beispielorts Ahornfelden, verbinden jede Ursache mit ihrer Folge (die Eisenbahn kam, die Bauern schickten ihre Ernte in die Städte; die Fabrik schloss, Familien zogen weg) und schreiben über eine Veränderung im eigenen Ort mit Ursache und Quelle.',
      routine: 'Ihr spielt Dominosteine der Geschichte: Jedes Kind bekommt eine Karte mit einem Ereignis aus Ahornfelden. Die Ursachen-Kinder stellen sich in eine Reihe, die Folgen-Kinder suchen ihren Partner und haken sich ein. Gemeinsam sagen sie den Satz mit „weil“ oder „deshalb“. Dann fragst du: Was hat sich in unserem Ort verändert, und warum? Die Kinder fragen zu Hause oder in der Ortschronik nach.',
      note: {
        mistake: 'Kinder halten alles, was früher war, für die Ursache von allem, was danach kam. Sie verbinden die Fabrik-Eröffnung mit dem Wegziehen, weil beides die Fabrik nennt. Ursache und Folge vertauschen sie.',
        words: 'Sag: „Die Ursache passiert zuerst. Die Folge passiert deshalb danach.“ Frag: „Was war zuerst? Was ist deshalb passiert? Passt das Wort weil?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder Ursachen und Folgen; jede Folge wird einmal genommen. Auf dem Blatt für alle ist es dieselbe Geschichte ohne Hilfe. Auf dem schwereren schreiben sie dazu über eine echte Veränderung im Ort mit Ursache und Quelle (Chronik, Heimatmuseum, Zeitung, ältere Menschen). Lösung: Hochwasser, deshalb Häuser auf dem Hügel; Eisenbahn, deshalb Ernte in die Städte; Fabrik eröffnet, deshalb Familien zogen zu; Fabrik schloss, deshalb Familien zogen weg.',
      },
    },
    '3:local-history-timeline': {
      title: 'Die Geschichte eines Ortes auf einer Zeitleiste',
      objective: 'Die Kinder bringen Ereignisse aus der Geschichte des Beispielorts Lindenau nach ihren Jahreszahlen in die richtige Reihenfolge (von 1150 und 1632 bis 2020), finden das am weitesten zurückliegende Jahr und schreiben drei Ereignisse ihres eigenen Ortes auf.',
      routine: 'Ihr legt im Flur ein langes Band aus. Am Anfang liegt eine Karte mit 1000, am Ende eine mit heute; dazwischen alle hundert Jahre eine Karte. Kinder legen Ereignisse aus eurem Ort an ihre Stelle: Wann wurde die Kirche gebaut? Wann kam die Bahn? Wann wurde eure Schule eröffnet? Wie weit läuft man vom Bau der Kirche bis heute?',
      note: {
        mistake: 'Kinder ordnen nach der Reihenfolge auf dem Blatt statt nach der Jahreszahl. Vierstellige Jahreszahlen vergleichen sie nicht von vorn: 1902 halten sie für früher als 1632, weil an der Zehnerstelle 0 kleiner ist als 3.',
        words: 'Sag: „Vergleiche zuerst die Tausender, dann die Hunderter. Die kleinere Jahreszahl liegt weiter zurück.“ Frag: „Welches Jahr liegt am weitesten zurück? Was kommt danach?“',
        watch: 'Auf dem leichteren Blatt nummerieren die Kinder fünf Ereignisse (zuerst 1150: Lindenau wird in einer Urkunde genannt; zuletzt 2020: die Mensa) und kreuzen 1150 an. Auf dem Blatt für alle sind es sieben Ereignisse, das früheste ist 1632. Auf dem schwereren nummerieren sie fünf, kreuzen an, was zuerst war (die erste Schule 1902 vor der Mensa 2020), und schreiben drei Ereignisse ihres Ortes mit Jahreszahl auf, die sie zu Hause oder im Rathaus erfragen.',
      },
    },
    '3:museum-and-archive': {
      title: 'Museum und Archiv: Quellen bewahren',
      objective: 'Die Kinder unterscheiden, was im Museum aufbewahrt wird (eine Ritterrüstung, ein Kleid von 1900, ein Spinnrad, ein Faustkeil, eine Dampflok) und was im Archiv (ein Kirchenbuch, ein Ratsprotokoll, Steuerlisten, Baupläne), erklären, was eine Quelle ist, und schreiben Fragen für einen Besuch im Heimatmuseum.',
      routine: 'Du bringst zwei Kisten mit: eine mit alten Dingen (ein Bügeleisen, eine Kaffeemühle, ein Spielzeug), eine mit alten Papieren (ein Zeugnis, ein Brief, eine Urkunde, eine alte Landkarte, als Kopie). Die Kinder sortieren: Was kann man ansehen und ausstellen, was muss man lesen? Dann besucht ihr das Heimatmuseum oder sprecht mit jemandem aus dem Gemeindearchiv.',
      note: {
        mistake: 'Kinder meinen, im Museum dürfe man alles anfassen. Archiv und Museum halten sie für dasselbe. Eine Quelle halten sie für etwas, das sich jemand heute ausgedacht hat.',
        words: 'Sag: „Im Museum werden alte Dinge ausgestellt. Im Archiv werden alte Schriftstücke aufbewahrt. Beides sind Quellen: Dinge aus früherer Zeit, die davon erzählen.“ Frag: „Ist das ein Ding oder ein Schriftstück? Warum liegt es hinter Glas?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei sechs Dingen an, wo sie aufbewahrt werden, und prüfen zwei Sätze (im Museum darf man nicht alles anfassen). Auf dem Blatt für alle sind es fünf Dinge und zwei Fragen (hinter Glas, damit sie nicht kaputtgehen). Auf dem schwereren sind es vier Dinge, die Frage nach der Quelle und drei Fragen an das Heimatmuseum. Gut sind echte Fragen wie „Woher wisst ihr, wie alt es ist?“.',
      },
    },
    '3:history-in-media': {
      title: 'Ritter im Film: Wie war es wirklich?',
      objective: 'Die Kinder entscheiden bei Szenen aus einem Ritterfilm, was wirklich so war (Rüstungen aus Metall, dicke Burgmauern, Turniere zu Pferd, die meisten Menschen waren Bauern) und was erfunden ist (Zauberschwerter, Drachen, Riesen), und schreiben, wie man es nachprüfen kann.',
      routine: 'Du zeigst zwei kurze Ausschnitte aus einem Kinderfilm oder einer Serie mit Rittern oder ein Bilderbuch. Die Kinder halten bei jeder Szene eine grüne Karte (wirklich) oder eine rote Karte (erfunden) hoch. Bei Streitfällen schlagt ihr in einem Sachbuch über Ritter nach. Wer kann, bringt ein Bild einer echten Rüstung aus einem Museum mit: Wie schwer war sie wohl?',
      note: {
        mistake: 'Kinder halten alles für erfunden, was ungewöhnlich klingt (der Weg vom Pagen zum Knappen zum Ritter). Was gut aussieht, halten sie für wahr. Sie meinen, die meisten Menschen im Mittelalter waren Ritter.',
        words: 'Sag: „Filme erzählen Geschichten. Manches ist echt, manches ist für die Spannung erfunden.“ Frag: „Wie kannst du herausfinden, ob es wirklich so war? In welchem Buch, bei wem?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei sechs Sätzen an: wirklich oder erfunden, und prüfen zwei Sätze (was im Film zu sehen ist, war nicht immer so). Auf dem Blatt für alle sind es acht Sätze, auch über Page, Knappe und Ritter. Auf dem schwereren sind es sechs Sätze (über die Burgmauer springen: erfunden) und zwei Wege zum Nachprüfen, zum Beispiel im Sachbuch nachlesen oder im Museum fragen.',
      },
    },
    // ── Klasse 3: Unser Körper ─────────────────────────────────────────────────────────────────────────────────────
    '3:four-body-systems': {
      title: 'Vier Körpersysteme: Skelett, Muskeln, Blutkreislauf, Atmung',
      objective: 'Die Kinder nennen die wichtigsten Teile von vier Körpersystemen, zeigen, wo sie liegen, und sagen ihre Hauptaufgabe: Das Skelett hält und schützt, Muskeln ziehen an den Knochen, das Herz pumpt Blut, die Lunge holt Luft.',
      routine: 'Die Kinder tasten an sich selbst: den Schädel, die Rippen, die Wirbelsäule den Rücken hinunter. Sie spannen den Oberarm an und fühlen den Muskel. Dann hüpfen alle eine Minute auf der Stelle und legen danach die Hand links auf die Brust: Das Herz schlägt schneller. Zum Schluss legen sie die Hände auf die Rippen und atmen tief ein: Die Brust wird weit.',
      note: {
        mistake: 'Kinder suchen das Herz ganz links oder im Bauch; es liegt fast in der Mitte der Brust, etwas nach links. Die Lunge halten sie für einen kleinen Beutel im Hals. Muskeln und Knochen verwechseln sie: Der Knochen bewege den Arm.',
        words: 'Sag: „Knochen halten und schützen. Muskeln ziehen an den Knochen. Das Herz pumpt Blut. Die Lunge holt Luft.“ Frag: „Welches System hilft dir beim Laufen? Wo ist deine Lunge?“',
        watch: 'Lies den Kasten vor und zeig jedes Teil am eigenen Körper. Auf dem leichteren Blatt kreisen die Kinder das richtige Bild ein (Muskeln, Skelett, Herz). Auf dem Blatt für alle kreisen sie ein, zu welchem System jedes Teil oder jede Aufgabe gehört. Auf dem schwereren kreuzen sie die beste Antwort an (die Luftröhre gehört zur Atmung; die Lunge liegt in der Brust hinter den Rippen; das Herz etwas links) und erklären ein System. Wer beim Hüpfen nicht mitmachen kann, fühlt den Puls nach einer Runde Gehen.',
      },
    },
    '3:nutrients-and-fats': {
      title: 'Nährstoffe und Fette: Was sie im Körper tun',
      objective: 'Die Kinder sagen, wozu der Körper jeden Nährstoff braucht (Kohlenhydrate geben Energie, Eiweiß baut Muskeln auf, Fett speichert Energie, Vitamine und Mineralstoffe wie Kalzium halten den Körper in Gang, Wasser transportiert und kühlt) und unterscheiden tierisches Fett (Butter, Speck, meist fest) von pflanzlichem (Olivenöl, Avocado, meist flüssig).',
      routine: 'Auf zwei Tellern liegen ein Stück Butter und ein Schälchen Olivenöl. Die Kinder schauen, riechen und fühlen mit einem Holzstäbchen: Was ist fest, was flüssig? Dann legen sie ein Stück Butterbrot und ein Stück Brot mit Öl auf Butterbrotpapier: Beide hinterlassen einen Fettfleck. Zu jedem Lebensmittel auf einer Bildkarte fragt ihr: Welcher Nährstoff steckt vor allem darin?',
      note: {
        mistake: 'Kinder meinen, Fett sei immer schlecht und man solle es ganz weglassen. Vitamine halten sie für Tabletten. Kalzium ordnen sie den Muskeln zu statt den Knochen und Zähnen.',
        words: 'Sag: „Der Körper braucht alle Nährstoffe. Pflanzliches Fett ist meist die bessere Wahl.“ Frag: „Wozu braucht der Körper das? Ist das Fett fest oder flüssig? Kommt es vom Tier oder von der Pflanze?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder ein, wozu der Körper vier Nährstoffe braucht (Fett: Energie für später speichern; Wasser: Nährstoffe transportieren und kühlen). Auf dem Blatt für alle kommen tierisches und pflanzliches Fett dazu. Auf dem schwereren sind es die Aufgaben von Kohlenhydraten und Kalzium und zwei Fette (Olivenöl: pflanzlich). Kein Pausenbrot wird vor der Klasse bewertet.',
      },
    },
    '3:read-the-label': {
      title: 'Die Zutatenliste lesen: Zucker und Allergene',
      objective: 'Die Kinder lesen eine Müsli-Verpackung: Sie finden den Zucker pro 100 g in der Nährwerttabelle, erkennen, dass die erste Zutat die mit dem größten Anteil ist, finden die fett gedruckten Allergene und vergleichen zwei Müslis.',
      routine: 'Jede Gruppe bekommt zwei echte, leere Müsli- oder Keksverpackungen. Die Kinder suchen die Zutatenliste und die Nährwerttabelle. Sie lesen ab, wie viel Zucker in 100 g steckt, und füllen so viele Zuckerwürfel (ein Würfel hat etwa 3 g) in ein Glas. Dann suchen sie die fett gedruckten Wörter: Das sind Allergene. Wer hat in der Klasse eine Allergie und darf das erzählen?',
      note: {
        mistake: 'Kinder lesen den Zucker pro Portion statt pro 100 g und vergleichen so falsch. Die erste Zutat halten sie für die wichtigste, nicht für die mit dem größten Anteil. Honig zählen sie nicht als Zucker.',
        words: 'Sag: „Die Zutat, von der am meisten drin ist, steht ganz vorn. Allergene sind fett gedruckt.“ Frag: „Wie viel Zucker steckt in 100 g? Welches Müsli hat weniger? Ist für ein Kind mit Nussallergie eines passend?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder das Früchte-Müsli: 12 g Zucker in 100 g, am meisten drin sind Dinkelflocken; dazu suchen sie die Allergene. Auf dem Blatt für alle vergleichen sie zwei Verpackungen und finden das Müsli mit mehr Zucker. Auf dem schwereren vergleichen sie Früchte-Müsli (12 g) und Knusper-Müsli (24 g) und schreiben, welches sie wählen und warum. Jede begründete Wahl zählt, auch „keins, weil in beiden Haselnüsse sind“.',
      },
    },
    '3:health-conditions': {
      title: 'Gesund bleiben mit einer Allergie',
      objective: 'Die Kinder lesen über Maya mit einer Erdnussallergie, entscheiden bei Handlungen, ob sie ihr helfen, gesund und sicher zu bleiben, begründen das und sagen, wie ein Freund helfen kann.',
      routine: 'Du zeigst ein Notfallset, wie es Kinder mit einer schweren Allergie haben (oder ein Foto davon), und eine leere Erdnusspackung mit dem Allergenhinweis. Ihr spielt kurze Szenen am Pausentisch: Ein Kind bietet einen Keks an, Maya fragt nach den Zutaten. Was sagt ein guter Freund? Was tust du, wenn Maya sich nach dem Essen schlecht fühlt? Sofort einen Erwachsenen holen.',
      note: {
        mistake: 'Kinder meinen, ein kleiner Bissen schade nicht. Pausenbrot zu tauschen halten sie für nett. Dass Maya es sofort sagen soll, wenn es juckt, sehen sie nicht als wichtig, weil es ihr peinlich sein könnte.',
        words: 'Sag: „Schon ein bisschen Erdnuss kann Maya sehr krank machen. Ein guter Freund teilt kein Essen mit ihr und holt sofort einen Erwachsenen, wenn es ihr schlecht geht.“ Frag: „Hilft das Maya? Warum?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder bei jeder Handlung „hilft“ oder „hilft nicht“ ein. Auf dem Blatt für alle schreiben sie dazu, wie ein Freund helfen kann. Auf dem schwereren schreiben sie zu jeder Handlung warum. Lösung: Packung lesen hilft; Pausenbrot tauschen, „ein Bissen ist in Ordnung“ und Jucken verschweigen helfen nicht. Hat ein Kind der Klasse eine Allergie oder Asthma, sprich vorher mit ihm und den Eltern, was es erzählen möchte.',
      },
    },
    // ── Klasse 3: Streit lösen, Grenzen setzen, Nein sagen ─────────────────────────────────────────────────────────
    '3:solve-a-conflict': {
      title: 'Einen Streit fair lösen',
      objective: 'Die Kinder üben die fünf Schritte einer Streitschlichtung (beruhigt euch, sagt eure Sicht als Ich-Botschaft, sagt nach, was der andere sagt, sucht Lösungen, wählt eine faire), erkennen faire Lösungen und wissen, wann sie einen Erwachsenen holen.',
      routine: 'Ihr legt einen Teppich oder zwei Fußabdrücke als Streitschlichter-Teppich in eine Ecke. Zwei Kinder spielen einen Streit um eine Schaukel. Sie gehen Schritt für Schritt über den Teppich: zuerst dreimal tief atmen, dann sagt jeder einen Ich-Satz („Ich bin sauer, weil …“), der andere wiederholt ihn. Die Klasse sammelt Lösungen: abwechseln, Sanduhr, einer schaukelt und der andere schubst an.',
      note: {
        mistake: 'Kinder springen gleich zur Lösung und überspringen das Beruhigen. Ich-Botschaften werden zu Du-Vorwürfen („Ich finde, du bist gemein“). Bei Gewalt oder Gefahr versuchen sie, es allein zu klären.',
        words: 'Sag: „Eine Ich-Botschaft sagt, wie es dir geht und warum. Fair ist eine Lösung, wenn beide etwas davon haben.“ Frag: „Wie geht es dir? Was hast du von dem anderen gehört? Was ist fair für beide?“',
        watch: 'Auf dem leichteren Blatt lest ihr die Schritte gemeinsam; die Kinder kreisen faire Lösungen ein (sich abwechseln, mit der Sanduhr tauschen) und malen die Freunde danach. Auf dem Blatt für alle schneiden sie die Schritte aus, kleben sie in der Reihenfolge auf und ergänzen eine Ich-Botschaft. Auf dem schwereren ordnen sie dazu zu, was sie selbst klären und wann sie einen Erwachsenen holen. Nicht fair: schnappen, wegschicken, Gemeines sagen.',
      },
    },
    '3:active-listening': {
      title: 'Aktiv zuhören',
      objective: 'Die Kinder unterscheiden Zeichen des Zuhörens (ins Gesicht schauen, nicken, nachfragen, mit eigenen Worten wiederholen, warten, bis der andere fertig ist) von Nicht-Zuhören (Sätze zu Ende sprechen, wegschauen) und üben es mit einem Partnerkind.',
      routine: 'Du erzählst einem Kind eine kurze Geschichte von deinem Wochenende und hörst dann selbst schlecht zu, als es dir antwortet: Du schaust weg, unterbrichst, spielst mit dem Stift. Die Klasse ruft „Stopp!“ und sagt, was falsch war. Dann spielst du es noch einmal gut vor. Danach erzählen die Kinder sich in Paaren von ihrem Lieblingsspiel, ein Kind hört zu, das andere achtet darauf.',
      note: {
        mistake: 'Kinder halten es für hilfreich, die Sätze des anderen zu Ende zu sprechen. Beim Wiederholen sagen sie den Satz wörtlich nach statt in eigenen Worten. Sie meinen, wer still ist, hört zu.',
        words: 'Sag: „Wer aktiv zuhört, zeigt dem anderen, dass er ihm wichtig ist.“ Frag: „Was hast du gehört? Kannst du es mit deinen eigenen Worten sagen? Welche Frage hast du dazu?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder bei jeder Handlung ein: zuhören oder nicht zuhören. Auf dem Blatt für alle spielen sie dazu mit einem Partnerkind, das jeden Schritt abhakt. Auf dem schwereren sagen sie dazu mit eigenen Worten, was sie gehört haben. Lösung: Die Sätze des anderen zu Ende sprechen ist nicht zuhören; wiederholen, nachfragen und ins Gesicht schauen ist zuhören. Manche Kinder schauen beim Zuhören lieber nicht in die Augen; das ist in Ordnung.',
      },
    },
    '3:healthy-unhealthy-friendships': {
      title: 'Was tut einer Freundschaft gut?',
      objective: 'Die Kinder unterscheiden, was einer Freundschaft guttut (Respekt, Ehrlichkeit, sich abwechseln, helfen, andere Freunde haben dürfen), von dem, was ihr nicht guttut (kommandieren, schlechtmachen, lügen, Eifersucht, Druck), und wissen, dass sie mit einem Erwachsenen sprechen, wenn sich eine Freundschaft nicht gut anfühlt.',
      routine: 'Ihr baut einen Freundschaftsbaum aus Papier an die Wand. Die Kinder schreiben auf grüne Blätter, was ein guter Freund tut, und hängen sie an den Baum. Auf braune Blätter schreiben sie, was einer Freundschaft schadet, und legen sie auf den Boden darunter. Dann liest du kurze Szenen vor, und die Kinder entscheiden: grünes oder braunes Blatt?',
      note: {
        mistake: 'Kinder halten Eifersucht für ein Zeichen, dass der Freund einen sehr mag. Sie meinen, gute Freunde haben immer dieselbe Meinung. Für einen Freund zu lügen halten sie für Treue.',
        words: 'Sag: „In einer guten Freundschaft kannst du so sein, wie du bist, und freundlich anderer Meinung sein.“ Frag: „Fühlt sich das gut an? Würdest du das bei einem guten Freund wollen?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Karten ein, ob das der Freundschaft guttut (Zoe hilft Paul beim Lernen: tut ihr gut). Auf dem Blatt für alle sind es drei Karten und zwei Fragen. Auf dem schwereren sind es drei Karten (Eva ist sauer, wenn Nina mit anderen spielt: tut ihr nicht gut), zwei Fragen (Nein sagen; gute Freunde verlangen keine Lügen) und ein eigener Satz. Erzählt ein Kind von einer Freundschaft, die ihm Sorgen macht, sprich danach allein mit ihm.',
      },
    },
    '3:boundaries': {
      title: 'Grenzen setzen und achten',
      objective: 'Die Kinder wählen klare, freundliche Worte, um eine Grenze zu zeigen („Mein Heft ist privat. Frag vorher.“), wählen, wie sie die Grenze eines anderen achten (sofort aufhören), schreiben eine eigene Grenze auf und wissen, was sie tun, wenn sie nicht geachtet wird.',
      routine: 'Die Kinder stehen sich in zwei Reihen gegenüber. Ein Kind geht langsam auf sein Gegenüber zu; das Gegenüber hebt die Hand und sagt „Stopp“, wenn es nah genug ist. Ihr seht: Jeder hat einen anderen Abstand, und alle sind in Ordnung. Dann übt ihr drei Arten zu antworten (schweigen, schimpfen, klar und freundlich) und spielt sie vor. Welche Antwort wirkt?',
      note: {
        mistake: 'Kinder wählen die laute, schimpfende Antwort, weil sie stark klingt. Sie meinen, eine Grenze gegenüber Freunden zu setzen sei unhöflich. Bei der Grenze eines anderen hören sie erst nach dem zweiten Mal auf.',
        words: 'Sag: „Eine Grenze zeigt, was für dich okay ist. Du sagst sie klar und freundlich. Sagt jemand Stopp, hörst du sofort auf.“ Frag: „Wie kannst du das klar und freundlich sagen? Was tust du, wenn jemand deine Grenze nicht achtet?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder bei zwei Situationen die klare, freundliche Antwort ein und wie man eine Grenze achtet. Auf dem Blatt für alle schreiben sie dazu eine eigene Grenze. Auf dem schwereren kreisen sie drei Grenzen ein (ein Kind aus der Klasse umarmt dich: „Ich mag keine Umarmung. Abklatschen?“) und schreiben, was sie tun, wenn ihre Grenze nicht geachtet wird. Grenzen gelten auch gegenüber Erwachsenen: Nein sagen, weggehen, Hilfe holen. Erzählt ein Kind von einer überschrittenen Grenze, handle nach dem Schutzkonzept deiner Schule.',
      },
    },
    '3:respond-to-bullying': {
      title: 'Mobbing und Cybermobbing: Was tun?',
      objective: 'Die Kinder unterscheiden Mobbing (absichtlich gemein, immer wieder) von einem einmaligen Versehen, wählen hilfreiche Reaktionen in der Schule und im Internet (Stopp sagen, weggehen, nicht antworten, Nachricht speichern, blockieren, dem Kind beistehen, einem Erwachsenen erzählen) und schreiben einen Plan.',
      routine: 'Du liest zwei kurze Szenen vor: Leo rempelt Sam aus Versehen an und entschuldigt sich; dieselben Kinder verstecken jeden Tag Mias Ranzen. Die Kinder stellen sich auf eine von zwei Seiten: Mobbing oder kein Mobbing. Dann übt ihr das „Stopp!“ mit fester, ruhiger Stimme, aufrecht und mit Blick. Zum Schluss sammelt ihr an der Tafel, wem die Kinder sich in der Schule anvertrauen können.',
      note: {
        mistake: 'Kinder nennen jeden Streit Mobbing. Im Internet antworten sie zurück oder löschen die Nachricht, statt sie zu speichern. Wer zusieht, meint, ihn gehe es nichts an.',
        words: 'Sag: „Mobbing heißt: absichtlich gemein, immer wieder. Wer es erzählt, petzt nicht, sondern holt Hilfe.“ Frag: „Passiert das einmal oder immer wieder? Was kannst du tun, wenn du es siehst?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei fünf Reaktionen ein: hilfreich oder nicht hilfreich. Auf dem Blatt für alle kreuzen sie bei vier Situationen das Beste an (das Pausenbrot wird jeden Tag weggenommen: Nein sagen, weggehen, einem Erwachsenen erzählen). Auf dem schwereren entscheiden sie bei vier Szenen, ob es Mobbing ist (gemeine Nachrichten jeden Abend: Mobbing), und schreiben einen Plan für das Internet und die Schule mit einem Erwachsenen, dem sie vertrauen. Hinweise auf echtes Mobbing nimmst du sofort auf.',
      },
    },
    '3:medicine-use-and-misuse': {
      title: 'Medikamente richtig und falsch benutzt',
      objective: 'Die Kinder unterscheiden richtig benutzte Medikamente (das eigene, von den Erwachsenen, die für sie sorgen, in der Menge, die Ärztin oder Beipackzettel angeben) von falsch benutzten (das Medikament eines anderen, mehr als angegeben) und nennen Schäden durch Alkohol, Zigaretten, E-Zigaretten und das Einatmen von Dämpfen.',
      routine: 'Du zeigst eine leere Medikamentenschachtel mit Beipackzettel und eine Dosierspritze. Die Kinder suchen auf dem Zettel: Für wen ist es? Wie viel? Wie oft? Dann legst du Karten mit Situationen aus, und die Kinder sortieren auf einen grünen Teller (richtig benutzt) oder einen roten (falsch benutzt). Echte Tabletten oder Säfte bringst du nicht mit; gefundene Tabletten fasst man nicht an.',
      note: {
        mistake: 'Kinder halten es für nett, einem Freund eine eigene Tablette zu geben. Sie meinen, mehr Medizin mache schneller gesund. Bonbonartige Tabletten halten sie für Süßigkeiten.',
        words: 'Sag: „Ein Medikament ist für ein bestimmtes Kind und eine bestimmte Menge gedacht. Das sagt der Arzt oder der Beipackzettel.“ Frag: „Wer gibt dir das Medikament? Ist es für dich? Wie viel steht da?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Karten ein: richtig oder falsch benutzt. Auf dem Blatt für alle sind es zwei Karten und zu Alkohol und Dämpfen je ein Schaden (an der Leber, am Gehirn). Auf dem schwereren sind es drei Karten (das Antibiotikum so lange nehmen, wie die Ärztin sagt: richtig), Schäden und ein eigener Satz. Kinder aus Familien, in denen geraucht oder getrunken wird, sollen sich nicht beschämt fühlen; sprich über Stoffe, nicht über Menschen.',
      },
    },
    '3:friends-pressure-say-no': {
      title: 'Freunde, Gruppendruck und Nein sagen',
      objective: 'Die Kinder unterscheiden guten Einfluss von Freunden („Lass das. Komm, wir spielen was.“) von schlechtem („Nur einmal“, „Das machen doch alle“, Mutproben), üben, Nein zu sagen (Nein, Grund, Vorschlag, weggehen) und wissen, was sie einem Erwachsenen erzählen: was angeboten wurde, von wem und wo.',
      routine: 'Ihr übt in Dreiergruppen: Ein Kind liest einen Drucksatz von einer Karte vor („Probier mal, sonst bist du ein Baby“), das zweite sagt Nein mit Grund und Vorschlag, das dritte schaut zu und gibt einen Daumen. Dann tauschen sie. Vorher übt ihr die vier Schritte mit der Hand: ein Finger für Nein, zwei für den Grund, drei für den Vorschlag, vier für weggehen.',
      note: {
        mistake: 'Kinder halten es für Petzen, einem Erwachsenen davon zu erzählen. Sie meinen, ein guter Freund sage nie Nein. Ihr Nein ist leise und mit einer Entschuldigung, und sie bleiben stehen.',
        words: 'Sag: „Sag Nein, nenne einen Grund, schlag etwas anderes vor und geh weg. Wer es einem Erwachsenen erzählt, holt Hilfe, damit nichts passiert.“ Frag: „Ist das ein guter oder ein schlechter Einfluss? Was kannst du sagen?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Sätzen ein: guter oder schlechter Einfluss („Nur einmal. Das merkt keiner.“: schlechter). Auf dem Blatt für alle sind es drei Sätze und zwei Probleme (die beste Antwort: „Nein danke. Ich will meiner Lunge nicht schaden.“). Auf dem schwereren sind es drei Sätze, zwei Fragen (dem Erwachsenen erzählen, was angeboten wurde, von wem und wo) und ein eigener Satz. Hinweise auf echte Angebote nimmst du ernst und gibst sie weiter.',
      },
    },
    // ── Klasse 3: Kräfte und Bewegung ──────────────────────────────────────────────────────────────────────────────
    '3:balanced-forces': {
      title: 'Kräfte im Gleichgewicht oder nicht?',
      objective: 'Die Kinder erkennen, dass gleich starke Kräfte in entgegengesetzte Richtungen einen Gegenstand in Ruhe lassen (Seil, Tasche am Haken, Buch auf dem Tisch), ungleiche ihn aber in Bewegung bringen (ein Tritt gegen den Ball, ein stärkerer Schub), und zeichnen jede Kraft als Pfeil, die stärkere als längeren.',
      routine: 'Ihr spielt Tauziehen mit einem Seil und einem Stofftier in der Mitte, zuerst zwei gleich starke Kinder, dann eines gegen drei. Wohin wandert das Stofftier? Danach schieben zwei Kinder einen Karton von beiden Seiten: gleich stark, dann einer stärker. Die Klasse zeichnet nach jedem Versuch mit Kreide Pfeile auf den Boden, lange für stark, kurze für schwach. Seil nicht um die Hand wickeln.',
      note: {
        mistake: 'Kinder meinen, wenn sich nichts bewegt, wirke keine Kraft (das Buch auf dem Tisch). Sie zeichnen alle Pfeile gleich lang. Beim Tritt gegen den Ball zeichnen sie auch einen Pfeil vom Ball zurück, ohne zu wissen, warum.',
        words: 'Sag: „Im Gleichgewicht sind die Kräfte gleich stark und ziehen in entgegengesetzte Richtungen. Dann bleibt der Gegenstand in Ruhe.“ Frag: „Welche Kraft ist stärker? Wohin bewegt es sich?“',
        watch: 'Auf dem leichteren Blatt sind die Pfeile schon gezeichnet; die Kinder kreisen „im Gleichgewicht“ oder „nicht“ und „bleibt in Ruhe“ oder „kommt in Bewegung“ ein. Auf dem Blatt für alle zeichnen sie die Pfeile selbst, die stärkere Kraft länger. Auf dem schwereren erklären sie dazu, warum das Buch nicht vom Tisch fällt: Der Tisch drückt so stark nach oben, wie das Buch nach unten drückt. Lösung: Seil, Tasche und Buch im Gleichgewicht; Ball und Kiste kommen in Bewegung.',
      },
    },
    '3:predict-the-swing': {
      title: 'Wie oft schwingt das Pendel?',
      objective: 'Die Kinder bauen ein Pendel aus Faden und Metallscheibe, zählen dreimal die Schwingungen in 15 Sekunden, finden die mittlere Zahl, erkennen, dass derselbe Faden immer etwa gleich oft schwingt, und vermuten vor dem Test, wie oft ein kürzerer Faden schwingt.',
      routine: 'Jede Gruppe bindet eine Unterlegscheibe an einen Faden von 30 cm und klebt das obere Ende an die Tischkante. Ein Kind zieht die Scheibe immer gleich weit zur Seite, an einem Lineal, und lässt los, ohne zu schubsen. Ein Kind stoppt 15 Sekunden, ein drittes zählt: hin und zurück ist eine Schwingung. Dann kürzt ihr den Faden. Wer nicht dran ist, bleibt aus dem Schwingbereich.',
      note: {
        mistake: 'Kinder zählen hin und zurück als zwei Schwingungen. Sie schubsen die Scheibe an oder ziehen sie mal weit, mal kurz. Sie meinen, ein schwererer Gegenstand oder ein weiterer Ausschlag mache das Pendel schneller.',
        words: 'Sag: „Eine Schwingung ist hin und zurück. Die mittlere Zahl ist die mittlere von drei Zahlen, wenn du sie der Größe nach ordnest.“ Frag: „Was hast du verändert? Was vermutest du für den kürzeren Faden?“',
        watch: 'Auf dem leichteren Blatt zählen die Kinder dreimal beim Faden mit 30 cm und prüfen, ob die Zahlen nah beieinander sind. Auf dem Blatt für alle sind es zwei Fäden, die mittlere Zahl und eine Vermutung für 15 cm vor dem Test. Auf dem schwereren sind es drei Fäden, ein Säulendiagramm und ein Satz, was auffällt. Erwartet: je kürzer, desto mehr Schwingungen (etwa 14 bei 30 cm, 16 bei 23 cm, 19 bei 15 cm). Es zählt, was die Klasse gezählt hat.',
      },
    },
    '3:friction': {
      title: 'Reibung bremst',
      objective: 'Die Kinder lassen ein Spielzeugauto von derselben Rampe auf Fliesenboden, Teppich und Schleifpapier rollen, messen dreimal in Zentimetern, wie weit es rollt, finden die mittlere Strecke und erklären: Reibung ist eine Kraft, die eine Bewegung bremst.',
      routine: 'Jede Gruppe lehnt ein Brett an ein Buch und setzt ein Spielzeugauto oben drauf. Wichtig: Loslassen, nicht anschieben. Hinter dem Brett liegt zuerst nichts (Fliesen), dann ein Teppichstück, dann ein Bogen Schleifpapier. Ein Kind misst mit dem Maßband vom Brettende bis zu den Hinterrädern. Vorher reiben alle die Hände auf dem Tisch und dann auf dem Teppich: Wo ist es schwerer?',
      note: {
        mistake: 'Kinder schubsen das Auto an, damit es weiter rollt. Sie messen vom Anfang des Brettes statt vom Ende. Dass dieselbe Rampe für alle Böden gleich bleiben muss, sehen sie nicht als wichtig.',
        words: 'Sag: „Reibung ist eine Kraft, die eine Bewegung bremst. Raue Böden bremsen mehr als glatte.“ Frag: „Wo ist das Auto am weitesten gerollt? Warum ist es auf dem Teppich früher stehen geblieben?“',
        watch: 'Auf dem leichteren Blatt testen die Kinder zwei Böden einmal und kreisen ein, wo das Auto weiter rollt. Auf dem Blatt für alle sind es drei Böden, je drei Versuche, die mittlere Strecke und ein Satz. Auf dem schwereren malen sie dazu ein Säulendiagramm und erklären mit dem Wort Reibung. Erwartet: auf Fliesen am weitesten; am kürzesten auf Teppich oder Schleifpapier, je nach Material. Es zählt, was die Klasse gemessen hat.',
      },
    },
    '3:ramps-speed-energy': {
      title: 'Rampen, Tempo und Energie',
      objective: 'Die Kinder lesen eine Tabelle aus einem Rampenversuch (Höhe in Büchern, Strecke in cm), finden heraus, dass eine höhere Rampe die Murmel, den Ball oder das Auto unten schneller macht und weiter rollen lässt, rechnen Unterschiede aus und erklären: Was sich schneller bewegt, hat mehr Bewegungsenergie.',
      routine: 'Ihr baut eine Rampe aus einem Brett und Büchern. Ein Kind lässt ein Spielzeugauto von einem Buch Höhe los, dann von zwei, drei, vier Büchern. Jedes Mal messt ihr mit dem Maßband, wie weit es rollt, und tragt es in eine Tabelle an der Tafel ein. Am Ende legt ihr einen leichten Pappbecher ans Rampenende: Bei welcher Höhe schiebt das Auto ihn am weitesten?',
      note: {
        mistake: 'Kinder meinen, das Auto sei bei der hohen Rampe nur schneller, weil es schwerer wird. Beim Rechnen ziehen sie die Bücher statt der Zentimeter ab. Bei „Jetzt ist die Rampe 4 Bücher hoch“ raten sie eine genaue Zahl statt „mehr als“.',
        words: 'Sag: „Was sich bewegt, hat Bewegungsenergie. Je schneller es ist, desto mehr Energie hat es.“ Frag: „Von welcher Höhe rollt es am weitesten? Wie weit rollt es wohl von noch höher?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt lesen die Kinder die Tabelle einer Murmel und kreisen ein, wo sie am weitesten (4 Bücher) und am kürzesten (1 Buch) rollt. Auf dem Blatt für alle geht es um einen Ball; sie wählen „mehr als 120 cm“ für eine höhere Rampe und kreuzen an, was der Versuch zeigt. Auf dem schwereren rechnen sie beim Auto 85 − 50 = 35 cm, wählen „mehr als 130 cm“ für 4 Bücher und schreiben ein Ergebnis.',
      },
    },
    // ── Klasse 3: Brücken und Balance ──────────────────────────────────────────────────────────────────────────────
    '3:bridge-types': {
      title: 'Balken, Bogen, Fachwerk, Hängebrücke: Brücken bauen',
      objective: 'Die Kinder ordnen vier Zeichnungen den Brückenarten zu (Balkenbrücke, Bogenbrücke, Fachwerkbrücke, Hängebrücke), wissen, wie jede die Last trägt (der Bogen leitet sie zu den Ufern, das Fachwerk bildet Dreiecke) und zeichnen eine Brücke aus ihrer Gegend.',
      routine: 'Ihr baut zwischen zwei Bücherstapeln Brücken: Ein flaches Lineal als Balken biegt sich unter einem Radiergummi durch. Ein Pappstreifen als Bogen, dessen Enden an den Stapeln anliegen, trägt mehr. Aus Strohhalmen und Klebeband baut ihr ein Dreieck und ein Viereck und drückt darauf: Was verformt sich? Dann zeigst du Fotos echter Brücken, auch eine aus eurem Ort.',
      note: {
        mistake: 'Kinder halten jede Brücke mit Seilen für eine Hängebrücke und jede mit Stäben für ein Fachwerk. Sie meinen, ein einfacher Balken trage über die längste Strecke. Den Bogen zeichnen sie, aber verstehen nicht, dass er an den Ufern abgestützt sein muss.',
        words: 'Sag: „Ein Bogen leitet die Last schräg zu den Ufern. Dreiecke im Fachwerk verformen sich nicht.“ Frag: „Woran erkennst du die Brückenart? Wohin geht die Last?“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder zu jeder Brückenart den Buchstaben und prüfen zwei Sätze (ein einfacher Balken trägt über eine sehr lange Strecke nicht am meisten; der Bogen leitet die Last zu den Ufern). Auf dem Blatt für alle sind es vier Sätze über die Last. Auf dem schwereren malen sie dazu eine Brücke aus der Gegend und schreiben die Art dazu; meist ist es eine Balken- oder Bogenbrücke. Die Reihenfolge der Buchstaben wechselt je Blatt.',
      },
    },
    '3:paper-profiles': {
      title: 'Papier wird stabil: Knick, Zickzack, Rolle',
      objective: 'Die Kinder lesen, wie viele Münzen Papierbrücken verschiedener Form getragen haben (flach, Knick, Rolle, U-Form, Zickzack), finden die stabilste, zeichnen ein Säulendiagramm und erklären, warum gefaltetes Papier mehr trägt.',
      routine: 'Jede Gruppe legt ein DIN-A4-Blatt flach über zwei Bücherstapel mit 15 cm Abstand und legt Münzen in die Mitte: Schon eine Münze lässt es durchbiegen. Dann falten die Kinder neue Blätter: einmal in der Mitte geknickt, als U, im Zickzack wie eine Ziehharmonika, als Rolle. Jede Form testen sie mit denselben Münzen und schreiben die Zahl auf, bevor die Brücke einknickt.',
      note: {
        mistake: 'Kinder meinen, mehr Papier mache stabiler, und nehmen für eine Form zwei Blätter. Sie legen die Münzen bei jeder Form an eine andere Stelle. Beim Rechnen ziehen sie die kleinere Zahl nicht von der größeren ab.',
        words: 'Sag: „Durch die Falten steht das Papier hochkant. So kann es sich nicht mehr so leicht durchbiegen.“ Frag: „Welche Form hat am meisten getragen? Warum? Wo siehst du solche Formen an echten Brücken?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder die Zahlen von drei Papierbrücken, kreuzen die stabilste an (die U-Form) und rechnen, wie viele mehr sie trug als der Knick (5). Auf dem Blatt für alle sind es fünf Formen, ein Säulendiagramm und Fragen. Auf dem schwereren zeichnen sie das Diagramm (flach 2, Knick 12, Rolle 10, U-Form 6, Zickzack 15), wählen aus drei Formen den Knick und schreiben, warum der Zickzack so viel trägt. Die Zahlen wechseln je Blatt; in eurem eigenen Versuch kann die Reihenfolge anders sein.',
      },
    },
    '3:balance-devices': {
      title: 'Wippe und Balkenwaage: ins Gleichgewicht bringen',
      objective: 'Die Kinder sagen voraus, welche Seite einer Wippe nach unten geht, wenn gleich schwere Klötze auf verschiedenen Plätzen stehen, und finden heraus, dass ein Klotz weiter außen stärker drückt (2 Klötze auf Platz 2 halten 1 Klotz auf Platz 4 das Gleichgewicht).',
      routine: 'Ihr baut eine Wippe aus einem Lineal mit Zahlen und einem Bleistift als Drehpunkt in der Mitte. Ein Kind hält das Lineal gerade, andere stellen gleich große Würfel oder Münzen auf die Plätze 1 bis 4. Vor dem Loslassen stimmen alle ab: links, rechts oder keine? Dann lässt das Kind los. Wenn möglich, probiert ihr es danach auf der Wippe des Spielplatzes: Wer muss weiter nach vorn rutschen?',
      note: {
        mistake: 'Kinder zählen nur die Klötze und achten nicht auf den Platz. Sie meinen, bei gleich vielen Klötzen bleibe die Wippe immer gerade. Die Seite, die nach unten geht, verwechseln sie mit der leichteren.',
        words: 'Sag: „Ein Klotz weiter außen drückt stärker als ein Klotz nah an der Mitte. Rechne Klötze mal Platz.“ Frag: „Wie viele Klötze stehen auf welchem Platz? Welche Seite drückt stärker?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei vier Wippen an, welche Seite nach unten geht; die Plätze sind auf beiden Seiten gleich. Auf dem Blatt für alle sind es drei Wippen und zwei Sätze. Auf dem schwereren stehen die Klötze auf verschiedenen Plätzen (3 auf Platz 2 gegen 3 auf Platz 3: rechts; 2 auf Platz 2 gegen 1 auf Platz 4: keine), und sie schreiben, wo ein Klotz stehen muss: auf Platz 4, weil 2 · 2 = 1 · 4.',
      },
    },
    '3:combine-materials': {
      title: 'Materialien verbinden: Dinge bauen',
      objective: 'Die Kinder wählen Materialien nach ihren Eigenschaften (Kork für ein Boot, das schwimmt, Frischhaltefolie für einen Regenmantel, gebrannter Ton für einen Blumentopf), erkennen, dass verbundene Materialien besser sein können (gefaltetes Papier, Ton mit Sand für einen festeren Ziegel), und planen einen eigenen Turm.',
      routine: 'Ihr formt zwei kleine Ziegel: einen nur aus feuchtem Sand, einen aus Sand mit Ton gemischt. Nach dem Trocknen über ein paar Tage lasst ihr beide aus 20 cm Höhe auf ein Tablett fallen. Welcher hält? Dann bekommen Gruppen Papier, Strohhalme, Klebeband, Bauklötze und Knete und bauen den höchsten Turm, der zehn Sekunden stehen bleibt. Sie sagen, warum sie welches Material genommen haben.',
      note: {
        mistake: 'Kinder wählen das stärkste Material für alles, auch den Eisenklotz für ein Boot. Sie meinen, ein Material habe nur eine Eigenschaft. Dass Ton den Sand zusammenhält, verwechseln sie mit Kleben.',
        words: 'Sag: „Wir wählen Materialien nach ihren Eigenschaften: schwimmt es, ist es wasserdicht, ist es fest? Verbundene Materialien können etwas fester machen.“ Frag: „Welche Eigenschaft brauchst du hier? Welches Material hat sie?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreuzen die Kinder bei drei Fragen das beste Material an (Kork für den Rumpf; Papier im Zickzack falten; Ton für den Ziegel). Auf dem Blatt für alle kreisen sie dazu ein, wofür Materialien passen (Gummi für Schuhsohlen, Plastik für einen Eimer). Auf dem schwereren wählen sie Frischhaltefolie für den Regenmantel und gebrannten Ton für den Topf, ordnen Materialien zu und planen einen Turm.',
      },
    },
    // ── Klasse 3: Feuer ────────────────────────────────────────────────────────────────────────────────────────────
    '3:fire-triangle': {
      title: 'Was ein Feuer zum Brennen braucht: das Verbrennungsdreieck',
      objective: 'Die Kinder kennen das Verbrennungsdreieck (Brennstoff, Luft mit Sauerstoff, Wärme) und erkennen bei Löschversuchen, welches der drei Dinge dem Feuer weggenommen wurde: den Brennstoff (Gashahn zu), die Luft (Kerzenlöscher, Deckel) oder die Wärme (Wasser kühlt).',
      routine: 'Du zündest auf einem feuerfesten Teller ein Teelicht an. Regeln vorab: Nur du zündest an, lange Haare sind zusammengebunden, ein Eimer Wasser steht bereit, die Kinder bleiben am Tisch sitzen. Du stülpst ein Glas über die Flamme: Sie geht aus. Dann zündest du sie erneut an und setzt einen Kerzenlöscher auf. Die Kinder halten Dreiecke aus Pappe hoch und klappen die Ecke herunter, die fehlt.',
      note: {
        mistake: 'Kinder meinen, Wasser lösche jedes Feuer, weil es nass macht. Dass beim Glas die Luft fehlt, sehen sie nicht, sie denken, das Glas drücke die Flamme aus. Den Gashahn verbinden sie mit Luft statt mit Brennstoff.',
        words: 'Sag: „Ein Feuer braucht alle drei: Brennstoff, Luft und Wärme. Fehlt eins, geht es aus.“ Frag: „Was wurde dem Feuer weggenommen? Welche Ecke des Dreiecks fehlt?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei drei Löschversuchen an, was fehlt (Gashahn zu: Brennstoff; Wasser auf die Glut: Wärme; Kerzenlöscher: Luft). Auf dem Blatt für alle sind es vier Versuche. Auf dem schwereren sind es drei Versuche in anderer Reihenfolge und eine eigene Regel: Man nimmt dem Feuer eines der drei Dinge weg. Kein Kind zündet selbst an; Streichhölzer und Feuerzeuge bleiben bei dir.',
      },
    },
    '3:extinguish': {
      title: 'Richtig löschen: Wasser, Deckel, Decke',
      objective: 'Die Kinder verbinden jedes Feuer mit der richtigen Art zu löschen (brennende Kleidung: Löschdecke oder am Boden wälzen; Fett in der Pfanne: Deckel drauf, Herd aus, nie Wasser; Elektrogerät: kein Wasser, Erwachsene holen, 112 rufen; Teelicht: Kerzenlöscher; Papierkorb: Wasser) und erklären, warum Wasser auf brennendem Fett gefährlich ist.',
      routine: 'Du zeigst eine echte Löschdecke aus dem Schulgebäude und einen Topfdeckel. Ein Kind spielt, dass seine Jacke brennt: Stopp, auf den Boden legen, Gesicht mit den Händen schützen, wälzen. Alle üben es auf der Matte. Dann zeigst du ein Video der Feuerwehr, wie eine Fettexplosion entsteht; echte Versuche mit Fett macht ihr nicht. Zum Schluss übt ihr den Notruf 112: Wo, was, wie viele, warten auf Rückfragen.',
      note: {
        mistake: 'Kinder meinen, Wasser sei immer richtig, auch bei Fett und Strom. Bei brennender Kleidung wollen sie wegrennen. Sie glauben, ein Kind solle selbst ein großes Feuer löschen.',
        words: 'Sag: „Auf brennendes Fett kommt nie Wasser: Es wird sofort zu Dampf und schleudert das brennende Fett heraus. Bei einem großen Feuer gehst du raus und rufst 112.“ Frag: „Was nimmt der Deckel dem Feuer weg? Wann holst du einen Erwachsenen?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder fünf Feuer mit der richtigen Art zu löschen und prüfen zwei Sätze. Auf dem Blatt für alle sind es vier Feuer und was das Löschen wegnimmt (der Kerzenlöscher die Luft). Auf dem schwereren kreuzen sie an, dass die Löschdecke dem Feuer die Luft nimmt, und schreiben, warum Wasser auf Fett gefährlich ist. Mach klar: Kinder löschen nur ein Teelicht selbst; sonst holen sie Erwachsene oder rufen 112.',
      },
    },
    '3:fire-escape-plan': {
      title: 'Unser Fluchtplan bei Feuer zu Hause',
      objective: 'Die Kinder zeichnen einen Plan ihrer Wohnung oder eines Zimmers mit zwei Wegen nach draußen, den Rauchmeldern und einem festen Treffpunkt draußen, wissen, dass ein Erwachsener die Rauchmelder jeden Monat prüft, und üben den Plan zu Hause.',
      routine: 'Ihr zeichnet gemeinsam einen Fluchtplan des Klassenzimmers an die Tafel: Tür, Fenster, Fluchtweg im Flur, Sammelplatz auf dem Schulhof. Dann geht ihr den Weg ruhig ab, wie bei der Feuerübung. Du zeigst einen Rauchmelder und drückst die Testtaste: So klingt er. Ihr übt: tief am Boden unter dem Rauch krabbeln, eine Tür mit dem Handrücken fühlen, bevor man sie öffnet.',
      note: {
        mistake: 'Kinder zeichnen nur einen Weg, meist die Tür. Sie meinen, man solle bei Feuer etwas mitnehmen oder ein Haustier suchen. Den Treffpunkt wählen sie im Haus statt draußen.',
        words: 'Sag: „Aus jedem Zimmer gibt es zwei Wege nach draußen. Ein Fenster oben ist der zweite Weg: Dort wartest du, rufst und winkst, bis die Feuerwehr kommt.“ Frag: „Wo ist euer Treffpunkt draußen? Wer prüft die Rauchmelder?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder ein Zimmer mit zwei Wegen, dem Rauchmelder und dem Treffpunkt. Auf dem Blatt für alle malen sie alle Zimmer. Auf dem schwereren schreiben sie dazu auf die Familienliste einen Übungstag und wer die Rauchmelder prüft. Es gibt keine falsche Antwort; ein Kind darf auch eine ausgedachte Wohnung zeichnen, wenn es seine nicht zeigen möchte. Wer sehr ängstlich reagiert, bekommt ein ruhiges Gespräch.',
      },
    },
    '3:fire-brigade': {
      title: 'Die Feuerwehr: Aufgaben und Ausrüstung',
      objective: 'Die Kinder verbinden die vier Aufgaben der Feuerwehr (Retten, Löschen, Bergen, Schützen) mit Beispielen, kennen Ausrüstung (Helm, Atemschutz, Wärmebildkamera, Drehleiter, Schlauch) und wissen, was sie bei Rauch tun: im Zimmer bleiben, Tür schließen, 112 rufen.',
      routine: 'Ihr besucht die Feuerwache eures Ortes oder ladet die Freiwillige Feuerwehr ein. Vorher sammeln die Kinder Fragen. Sie dürfen einen Helm aufsetzen und einen Schlauch halten. Ohne Besuch legst du Bildkarten der Ausrüstung aus, die Kinder raten, wozu jedes Teil dient. Dann spielt ihr die vier Aufgaben pantomimisch: Die anderen raten Retten, Löschen, Bergen oder Schützen.',
      note: {
        mistake: 'Kinder meinen, die Feuerwehr lösche nur Brände. Bergen und Retten verwechseln sie: Gerettet werden Menschen und Tiere, geborgen werden Dinge wie ein Unfallauto. Sie glauben, man verstecke sich bei Feuer unter dem Bett.',
        words: 'Sag: „Die Feuerwehr rettet, löscht, birgt und schützt. Bei Rauch im Flur bleibst du im Zimmer, schließt die Tür und rufst 112.“ Frag: „Welche Aufgabe ist das? Wozu braucht die Feuerwehr dieses Teil?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder die vier Aufgaben mit Beispielen (Schützen: ausgelaufenes Öl binden) und prüfen drei Sätze (sich verstecken ist falsch). Auf dem Blatt für alle verbinden sie dazu die Ausrüstung (der Schlauch bringt das Wasser zum Brand, der Atemschutz gibt Luft im Rauch). Auf dem schwereren verbinden sie Helm, Wärmebildkamera und Drehleiter und schreiben auf, was sie über die Feuerwehr ihres Ortes herausfinden, zum Beispiel ob es eine Freiwillige Feuerwehr ist.',
      },
    },
    // ── Klasse 3: Arbeit und Technik ───────────────────────────────────────────────────────────────────────────────
    '2:simple-machines': {
      title: 'Einfache Maschinen: Hebel, Rad und Achse, schiefe Ebene',
      objective: 'Die Kinder ordnen Dinge drei einfachen Maschinen zu: Hebel (Wippe, Flaschenöffner, Brechstange), Rad und Achse (Fahrrad, Spielzeugauto) und schiefe Ebene (Rutsche, Rampe), und erklären, wie eine einfache Maschine die Arbeit leichter macht.',
      routine: 'Ihr probiert drei Stationen aus: An der ersten hebelt ihr mit einem langen Lineal über einem Radiergummi einen Bücherstapel an. An der zweiten schiebt ihr einen Karton mit Büchern, dann denselben Karton auf einem Rollbrett. An der dritten zieht ihr eine Tasche an einer Schnur senkrecht auf einen Stuhl, dann über ein schräges Brett. Wo war es leichter?',
      note: {
        mistake: 'Kinder halten die Rutsche für einen Hebel, weil man sich daran festhält. Sie meinen, Räder machen es schwerer, weil sie sich drehen müssen. Die Schubkarre wollen sie nur in eine Spalte stecken.',
        words: 'Sag: „Ein Hebel hebt, ein Rad mit Achse rollt, eine schiefe Ebene macht den Weg nach oben länger, aber leichter.“ Frag: „Was macht es leichter? Hebt es, rollt es, oder ist es eine schräge Fläche?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei fünf Bildern an, was es ist (Fahrrad: Rad und Achse; Rutsche: schiefe Ebene; Wippe und Flaschenöffner: Hebel), und malen etwas mit Rädern. Auf dem Blatt für alle sind es sechs Bilder und etwas von zu Hause. Auf dem schwereren prüfen sie dazu drei Sätze (die Schubkarre hat einen Hebel und ein Rad mit Achse: richtig) und schreiben, wie eine Rampe hilft: Man schiebt oder rollt etwas hinauf, statt es zu heben.',
      },
    },
    '3:washboard-to-machine': {
      title: 'Vom Waschbrett zur Waschmaschine',
      objective: 'Die Kinder ordnen, wie Wäsche früher und heute gewaschen wurde (am Fluss auf Steinen, im Waschhaus auf dem Waschbrett, mit einer elektrischen Maschine und Wringmaschine, mit der Waschmaschine, die allein wäscht, spült und schleudert), und nennen, was die Waschmaschine braucht (Strom) und einen Nachteil.',
      routine: 'Jedes Paar wäscht ein schmutziges Stofftaschentuch: zuerst von Hand in einer Schüssel mit Seife, dann auf einem Waschbrett (oder einem Stück geriffelter Pappe), dann wringen. Ihr stoppt die Zeit und fühlt die Hände. Dann zeigst du Fotos eines Waschhauses und einer alten Wringmaschine und eure Schulwaschmaschine, falls es eine gibt. Ihr sprecht: Wie lange dauerte früher ein Waschtag?',
      note: {
        mistake: 'Kinder meinen, früher habe man die Wäsche nicht gewaschen. Die elektrische Maschine mit Wringmaschine halten sie für die heutige Waschmaschine. Als Nachteil der Waschmaschine fällt ihnen nichts ein.',
        words: 'Sag: „Früher dauerte das Waschen oft einen ganzen Tag. Die Waschmaschine braucht Strom und Wasser, aber viel weniger Arbeit.“ Frag: „Was kam zuerst? Was macht die Waschmaschine heute allein?“',
        watch: 'Auf dem leichteren Blatt nummerieren die Kinder drei Arten zu waschen und kreuzen an, dass die Waschmaschine wäscht, spült und schleudert und der Waschtag früher einen ganzen Tag dauerte. Auf dem Blatt für alle sind es vier Arten, zuerst der Fluss, und die Waschmaschine braucht Strom. Auf dem schwereren schreiben sie dazu einen Nachteil der Waschmaschine, zum Beispiel sie braucht Strom, kostet Geld oder geht kaputt.',
      },
    },
    '3:craft-to-factory': {
      title: 'Handwerk und Fabrik: Wie Kleidung entsteht',
      objective: 'Die Kinder nummerieren, wie ein Hemd entsteht (Baumwolle zu Garn spinnen, Stoff weben, zuschneiden, zusammennähen, Knöpfe annähen, bügeln und verpacken), vergleichen die Arbeit einer Schneiderin in der Werkstatt mit der Arbeitsteilung in der Fabrik, rechnen, wie viele Hemden eine Person schafft, und nennen Folgen der Massenproduktion.',
      routine: 'Ihr spielt Fabrik: Zuerst faltet jedes Kind allein einen Papierflieger mit fünf Schritten, ihr stoppt fünf Minuten und zählt. Dann bildet ihr Fünfergruppen am Fließband; jedes Kind macht nur einen Schritt und reicht weiter. Wieder fünf Minuten. Welche Art schafft mehr Flieger pro Kind? Wie hat sich die Arbeit angefühlt? Zum Schluss zeigst du Baumwolle, Garn und Stoff zum Anfassen.',
      note: {
        mistake: 'Kinder meinen, in der Fabrik mache eine Maschine alles allein. Beim Nummerieren fangen sie beim Nähen an und vergessen Spinnen und Weben. Beim Rechnen teilen sie nicht durch die Zahl der Menschen.',
        words: 'Sag: „In der Fabrik macht jeder nur einen Schritt. So entstehen mehr Hemden, aber die Arbeit ist eintönig.“ Frag: „Was kommt zuerst: Stoff oder Garn? Wie viele Hemden schafft eine Person?“',
        watch: 'Auf dem leichteren Blatt nummerieren die Kinder fünf Schritte und prüfen zwei Sätze (in der Fabrik entstehen mehr Hemden, nicht weniger). Auf dem Blatt für alle sind es sechs Schritte und zwei Rechnungen (20 und 18 Hemden pro Person). Auf dem schwereren rechnen sie 100 Hemden durch 5 Personen = 20 und schreiben zwei Folgen der Massenproduktion: Kleidung wird billiger, es gibt mehr davon, die Arbeit ist eintönig, Kleidung wird schneller weggeworfen.',
      },
    },
    '3:how-a-device-works': {
      title: 'Fahrradklingel und Taschenlampe: Wie funktioniert das?',
      objective: 'Die Kinder verbinden die Teile einer Fahrradklingel (Hebel, Zahnrad, Klöppel, Glocke, Feder) und einer Taschenlampe (Batterie, Lämpchen, Spiegel, Feder) mit ihrer Aufgabe, nummerieren, was beim Drücken oder Einschalten passiert, und erklären, warum eine falsch eingelegte Batterie den Stromkreis unterbricht.',
      routine: 'Jede Gruppe bekommt eine alte Fahrradklingel mit abschraubbarem Deckel und einen Schraubenzieher. Die Kinder schrauben vorsichtig auf, drücken langsam den Hebel und beobachten: Was dreht sich? Was schlägt wo an? Dann öffnen sie eine Taschenlampe, nehmen die Batterien heraus, legen eine falsch herum ein und schalten. Danach baut ihr alles wieder zusammen. Batterien nie öffnen oder in den Mund nehmen.',
      note: {
        mistake: 'Kinder meinen, die Klingel brauche eine Batterie. Sie glauben, der Hebel schlage direkt gegen die Glocke. Bei der Taschenlampe denken sie, die Batterie sei leer, wenn sie falsch herum liegt.',
        words: 'Sag: „Die Klingel klingt, weil die Glocke schwingt. Die Taschenlampe leuchtet nur, wenn der Stromkreis geschlossen ist.“ Frag: „Was bewegt sich zuerst? Was passiert danach?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder fünf Teile der Klingel (das Zahnrad dreht die Klöppel schnell im Kreis, die Feder zieht den Hebel zurück) und prüfen zwei Sätze. Auf dem Blatt für alle nummerieren sie dazu, was beim Klingeln passiert. Auf dem schwereren geht es um die Taschenlampe: Teile verbinden, das Einschalten nummerieren (Schalter, Stromkreis geschlossen, Strom fließt, Lämpchen leuchtet) und schreiben, dass bei einer falsch eingelegten Batterie der Stromkreis nicht geschlossen ist.',
      },
    },
    '3:jobs-for-everyone': {
      title: 'Berufe für alle: Mädchen und Jungen können alles',
      objective: 'Die Kinder verbinden Berufe mit ihrer Arbeit (Bäcker, Kfz-Mechatronikerin, Pilotin, Krankenpfleger, Erzieher, Feuerwehrfrau), erkennen, dass jeder Beruf für Mädchen und Jungen offen ist, und schreiben mit „weil“, welchen Beruf sie gern hätten.',
      routine: 'Du lädst Eltern oder Menschen aus dem Ort ein, die ihren Beruf vorstellen, wenn möglich auch einen Erzieher oder eine Handwerkerin. Ohne Besuch spielt ihr Berufe raten: Ein Kind zieht eine Karte und spielt die Arbeit pantomimisch vor. Danach fragst du: Kann das auch ein Mädchen? Kann das auch ein Junge? Ihr sammelt an der Tafel Beispiele aus der Familie und dem Ort.',
      note: {
        mistake: 'Kinder ordnen Berufe nach dem Geschlecht und halten „Krankenpfleger“ oder „Pilotin“ für Fehler. Sie verbinden nach dem Bild statt nach dem Wort. Beim eigenen Berufswunsch fehlt ein Grund, der zur Arbeit passt.',
        words: 'Sag: „Jeder Beruf ist für Mädchen und Jungen offen. Es zählt, was du gern machst und gut kannst.“ Frag: „Was macht man in diesem Beruf? Warum möchtest du das werden?“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder vier Berufe mit ihrer Arbeit und prüfen drei Sätze (Jungen können Krankenpfleger werden: richtig; Autos reparieren ist nur etwas für Jungen: falsch). Auf dem Blatt für alle sind es fünf Berufe und vier Sätze. Auf dem schwereren sind es vier Berufe, zwei Sätze und ein eigener Berufswunsch mit „weil“. Jeder Beruf zählt, wenn der Grund zur Arbeit passt, zum Beispiel „Tierärztin, weil ich Tieren helfen möchte“.',
      },
    },
    // ── Klasse 3: Menschen und Waren in der Welt ───────────────────────────────────────────────────────────────────
    '2:places-and-ways-of-life': {
      title: 'Orte auf der Welt und wie Menschen dort leben',
      objective: 'Die Kinder finden drei Orte auf der Weltkarte (Longyearbyen auf Spitzbergen, Teneriffa, Oaxaca in Mexiko), lesen über Landschaft und Wetter sowie über Wohnen, Essen und Feste und ordnen jeden Satz seinem Ort zu.',
      routine: 'Ihr sucht die drei Orte auf dem Globus und klebt Fähnchen hin. Zu jedem Ort legst du einen Gegenstand: einen Eiswürfel für Spitzbergen, einen dunklen Lavastein oder ein Foto des Teide für Teneriffa, Maiskolben oder Kakaobohnen für Oaxaca. Die Kinder raten zuerst, welcher Gegenstand zu welchem Ort gehört. Dann erzählen Kinder, die selbst in anderen Ländern gelebt haben, wenn sie möchten.',
      note: {
        mistake: 'Kinder ordnen nach Vorwissen statt nach dem Text, zum Beispiel Kartoffeln automatisch nach Deutschland. Teneriffa halten sie für ein eigenes Land, weil es eine Insel ist. Warum die Häuser auf Spitzbergen auf Pfählen stehen, erraten sie nicht.',
        words: 'Sag: „Die Natur eines Ortes ist Landschaft und Wetter. Die Kultur ist, wie die Menschen wohnen, essen und feiern.“ Frag: „Welches Wort im Satz verrät den Ort? Warum leben die Menschen dort so?“',
        watch: 'Auf dem leichteren Blatt sucht ihr die Orte gemeinsam auf der Weltkarte, dann kreisen die Kinder zu vier Sätzen den Buchstaben ein. Auf dem Blatt für alle schreiben sie zu sechs Sätzen den Buchstaben; die Buchstaben der Orte sind anders verteilt. Auf dem schwereren beenden sie dazu den weil-Satz: Die Häuser stehen auf Pfählen, weil ihre Wärme sonst den gefrorenen Boden auftauen würde. Oaxaca spricht man „wa-HA-ka“. Achte darauf, dass kein Ort als rückständig beschrieben wird.',
      },
    },
    '3:climates-of-the-world': {
      title: 'Klimazonen der Erde: heiß, kalt, nass, trocken',
      objective: 'Die Kinder lesen Klimawerte von Orten (mittlere Tageshöchsttemperatur im Januar und Juli, Niederschlag im Jahr in mm) und ordnen sie ein: heiß und nass (Manaus), heiß und trocken (Kairo, Tamanrasset), kalt (Longyearbyen), gemäßigt (München); dann beschreiben sie das Klima in Deutschland.',
      routine: 'Ihr stellt vier hohe Gläser nebeneinander und füllt Wasser hinein, ein Zentimeter für 100 mm Regen im Jahr: für Manaus 23 cm (2300 mm), für München 9,5 cm, für Longyearbyen knapp 2 cm, für Kairo nur ein paar Tropfen. Die Kinder staunen und schätzen vorher. Dann hängt ihr an einer Weltkarte Fotos der Orte auf: Regenwald, Wüste, Schnee, eine Stadt mit Bäumen. Welches Foto gehört zu welchem Becher?',
      note: {
        mistake: 'Kinder schauen nur auf die Temperatur und vergessen den Niederschlag, so wird Manaus „heiß und trocken“. Das Minuszeichen bei −12 °C übersehen sie. Gemäßigt verwechseln sie mit „mittelwarm im Sommer“.',
        words: 'Sag: „Für das Klima schaust du auf zwei Dinge: wie warm es ist und wie viel Regen fällt.“ Frag: „Ist es heiß oder kalt? Fällt viel oder wenig Niederschlag?“',
        watch: 'Auf dem leichteren Blatt sind es drei Orte (Longyearbyen kalt, München gemäßigt, Tamanrasset heiß und trocken), eine Frage (im Januar am kältesten: Longyearbyen) und zwei Sätze. Auf dem Blatt für alle sind es vier Orte mit Manaus und zwei Fragen. Auf dem schwereren sind es Manaus, Kairo, Longyearbyen und München, eine Frage und ein Satz über das Klima in Deutschland, zum Beispiel gemäßigt: nicht sehr heiß, nicht sehr kalt, Regen im ganzen Jahr.',
      },
    },
    '2:made-here-sold-there': {
      title: 'Deutschland handelt mit anderen Ländern',
      objective: 'Die Kinder ordnen Waren ein, die aus anderen Ländern nach Deutschland kommen (Bananen aus Ecuador, Kaffee aus Brasilien und Kolumbien, Kakaobohnen aus Ghana), und Waren, die Deutschland in andere Länder verkauft (Flugzeuge aus Hamburg, Traktoren, Autos), und nennen je ein Beispiel.',
      routine: 'Ihr macht eine Etiketten-Jagd: Die Kinder bringen mit Erlaubnis leere Verpackungen oder Fotos von Etiketten mit (Bananen, Kaffee, Schokolade, Kleidung, Spielzeug). Sie lesen, wo es herkommt, und spannen einen Wollfaden auf der Weltkarte von dem Land nach Deutschland. Dann sammelt ihr: Was kommt aus Deutschland, das in anderen Ländern gekauft wird? Autos, Maschinen, Traktoren.',
      note: {
        mistake: 'Kinder meinen, Schokolade wachse in Deutschland, weil sie hier gemacht wird. Sie stecken Flugzeuge zu den Waren, die nach Deutschland kommen, weil Flugzeuge fliegen. Den Pfeil lesen sie falsch herum.',
        words: 'Sag: „Manches wächst nur, wo es das ganze Jahr warm ist. Das kaufen wir aus anderen Ländern. Anderes bauen wir hier und verkaufen es in die Welt.“ Frag: „Wo wächst oder entsteht das? In welche Richtung geht der Pfeil?“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder vier Waren in den richtigen Pfeil (Bananen, Kakaobohnen, Kaffee kommen aus anderen Ländern; Flugzeuge gehen in andere Länder). Auf dem Blatt für alle kommen Traktoren dazu. Auf dem schwereren sind es sechs Waren und zwei Sätze („Deutschland verkauft Autos an andere Länder.“ „Deutschland kauft Kakaobohnen aus anderen Ländern.“). Es zählt jedes Ding aus der richtigen Spalte.',
      },
    },
    '3:people-goods-ideas-move': {
      title: 'Menschen, Waren und Ideen unterwegs',
      objective: 'Die Kinder unterscheiden, ob Menschen, Waren oder Ideen unterwegs sind, entscheiden, was das Reisen leichter macht (Flüsse, Küsten, flaches Land) oder schwerer (Berge), erklären, warum der Rhein und Hamburg wichtig für den Handel sind, und schreiben, wie eine Ware und eine Idee in ihren Ort kamen.',
      routine: 'Ihr sammelt an der Tafel, was in eurer Klasse von weit her kommt: ein Essen (Pizza, Döner, Sushi), ein Spiel, ein Lied, ein Wort, eine Sprache. Die Kinder kleben Zettel auf die Weltkarte und spannen Fäden zu eurem Ort. Dann legt ihr auf dem Boden eine Landschaft aus Tüchern: blaue Flüsse, braune Berge. Die Kinder schieben ein Spielzeugschiff und einen Lastwagen: Wo geht es leicht, wo schwer?',
      note: {
        mistake: 'Kinder halten nur Dinge für „unterwegs“ und denken nicht an Ideen wie Lieder oder Rezepte. Wer umzieht, ordnen sie den Waren zu, weil er Möbel mitnimmt. Sie meinen, Berge machten das Reisen leichter, weil man weit sieht.',
        words: 'Sag: „Wer umzieht, bringt auch Ideen mit: seine Sprache, Rezepte, Lieder und Feste.“ Frag: „Wer oder was ist hier unterwegs? Was macht den Weg leicht oder schwer?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder bei vier Karten ein: Menschen, Waren oder Ideen (Schiffe im Hamburger Hafen bringen Autos: Waren). Auf dem Blatt für alle kreisen sie bei sieben Karten ein: macht es leichter oder schwerer. Auf dem schwereren kreuzen sie die beste Antwort an (der Rhein ist breit und tief; Hamburg hat einen großen Hafen an der Elbe) und schreiben, wie eine Ware und eine Idee in ihren Ort kamen. Herkunft von Kindern wird nur erzählt, wenn sie es selbst möchten.',
      },
    },
    '3:compare-transport': {
      title: 'Zu Fuß, Rad, Bus, Bahn, Auto: Verkehrsmittel vergleichen',
      objective: 'Die Kinder vergleichen Verkehrsmittel für einen Schulweg von 2 km nach Zeit und Abgasen, wählen für verschiedene Fahrten das passende (zu Fuß zum Bäcker, Auto mit Anhänger für einen Schrank, Fähre auf eine Nordseeinsel, Bahn für eine weite Strecke) und lesen einen Busfahrplan.',
      routine: 'Ihr macht eine Verkehrsumfrage: Jedes Kind klebt einen Punkt in eine Tabelle an der Tafel, wie es heute zur Schule kam. Dann rechnet ihr: Wer ist zu Fuß, mit dem Rad, mit dem Bus, mit dem Auto gekommen? Du zeigst einen echten Busfahrplan eurer Haltestelle. Die Kinder suchen: Wann fährt der nächste Bus? Wann ist er am Ziel?',
      note: {
        mistake: 'Kinder halten das Auto immer für das schnellste und beste Verkehrsmittel. Im Fahrplan lesen sie die Abfahrt statt der Ankunft. Sie nehmen den Bus, der erst nach der Uhrzeit ankommt, weil sie nur auf die Abfahrt schauen.',
        words: 'Sag: „Das beste Verkehrsmittel hängt von der Strecke ab: wie weit, wie viel Gepäck, wie schnell, wie viel Abgase.“ Frag: „Wann kommt der Bus an? Bist du dann rechtzeitig da?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder eine Tabelle zum Schulweg (ohne Abgase am langsamsten: zu Fuß; wenig, aber nicht gar keine Abgase: der Bus) und rechnen einen Unterschied in Minuten. Auf dem Blatt für alle wählen sie für vier Fahrten das beste Verkehrsmittel und prüfen zwei Sätze. Auf dem schwereren lesen sie einen Busfahrplan (um 8.15 Uhr bei Oma: spätestens der Bus um 7.40 Uhr) und schreiben, wie sie fahren würden, mit einem Grund. Kein Kind wird für den Schulweg seiner Familie bewertet.',
      },
    },
    '3:regional-food': {
      title: 'Aus der Region oder von weit her?',
      objective: 'Die Kinder unterscheiden Lebensmittel aus der Region (Äpfel, Milch, Kirschen, Weißkohl, Kartoffeln, Spargel) von solchen, die von weit her kommen (Kakao, Reis, Bananen, Kaffee), wissen, wann bei uns geerntet wird (Äpfel im Herbst, Spargel im Mai), und erklären, warum Erdbeeren im Januar weit reisen.',
      routine: 'Ihr baut einen Marktstand mit echten Lebensmitteln oder Bildkarten. Die Kinder sortieren in zwei Körbe: von hier, von weit her. Dann holt ihr einen Saisonkalender dazu und legt jedes Obst und Gemüse in seinen Monat. Wer kann, besucht einen Hofladen oder den Wochenmarkt und fragt: Was ist von hier? Was wächst gerade?',
      note: {
        mistake: 'Kinder meinen, was im Supermarkt liegt, wächst hier. Reis halten sie für regional, weil er alltäglich ist. Dass Erdbeeren eine Jahreszeit haben, wissen viele nicht, weil es sie immer zu kaufen gibt.',
        words: 'Sag: „Was bei uns wächst, hat seine Erntezeit. Im Winter kommen Erdbeeren aus warmen Ländern, mit Lastwagen oder Flugzeug.“ Frag: „Wächst das bei uns? Wann wird es geerntet?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei acht Lebensmitteln an: von hier oder von weit her (Kakao, Reis, Bananen von weit her). Auf dem Blatt für alle sind es fünf Lebensmittel und der Weg der Banane in fünf Schritten. Auf dem schwereren kreuzen sie dazu an, wann Äpfel (im Herbst) und Spargel (im Mai) geerntet werden, und schreiben, warum Erdbeeren im Januar weit reisen: Bei uns ist es zu kalt, sie wachsen dann in warmen Ländern wie Spanien oder Marokko.',
      },
    },
    // ── Klasse 3: Sonne, Erde, Mond und Planeten ───────────────────────────────────────────────────────────────────
    '3:planets': {
      title: 'Die Planeten: Reihenfolge, Riesen und Gesteinsplaneten',
      objective: 'Die Kinder nennen die acht Planeten in der Reihenfolge von der Sonne aus (Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun) und sortieren sie in die vier kleinen Gesteinsplaneten nah an der Sonne und die vier Riesenplaneten weiter draußen; Sonne und Mond sind keine Planeten.',
      routine: 'Ihr baut auf dem Schulhof ein Planetenmodell: Ein Kind mit einem gelben Ball ist die Sonne, acht Kinder mit Namenskarten stellen sich in der Reihenfolge auf, die Riesenplaneten mit großen Bällen, die Gesteinsplaneten mit Murmeln. Dazu lernt ihr einen Merksatz: „Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel.“ Die Anfangsbuchstaben sind die Planeten.',
      note: {
        mistake: 'Kinder setzen die Erde an die erste Stelle. Den Mond und die Sonne halten sie für Planeten. Uranus und Neptun vertauschen sie. Manche nennen Pluto als neunten Planeten.',
        words: 'Sag: „Fang neben der Sonne an. Zuerst kommen die vier Gesteinsplaneten, dann die vier Riesenplaneten.“ Frag: „Welcher Planet ist der Sonne am nächsten? Welcher ist der größte? Ist der Mond ein Planet? Warum nicht?“',
        watch: 'Auf „Die Planeten in der Reihenfolge“ schreiben die Kinder acht Namen von den Karten auf acht Linien, beginnend neben der Sonne; jeder Name einmal. Auf „Riesenplaneten und Gesteinsplaneten“ sortieren sie zehn Namen: Riesenplaneten (Jupiter, Saturn, Uranus, Neptun), kleine Gesteinsplaneten (Merkur, Venus, Erde, Mars), kein Planet (Sonne, Mond). Pluto heißt seit 2006 Zwergplanet; nennt ein Kind ihn, sag das.',
      },
    },
    '3:models-sun-earth-moon': {
      title: 'Modelle von Sonne, Erde und Mond',
      objective: 'Die Kinder erklären mit einem Modell, dass sich die Erde in etwa einem Tag einmal dreht, in etwa einem Jahr die Sonne umkreist und der Mond in etwa einem Monat die Erde umkreist, und nennen, was ein Modell gut zeigt und was nicht (die echten Größen und Abstände).',
      routine: 'Im abgedunkelten Raum ist eine Lampe ohne Schirm die Sonne. Ein Kind hält einen großen Ball als Erde und dreht sich langsam um sich selbst: Wo ist Tag, wo Nacht? Dann geht es mit der Erde im Kreis um die Lampe. Ein zweites Kind läuft mit einem kleinen Ball als Mond um die Erde. Die Klasse fragt: Was zeigt unser Modell gut? Was ist anders als echt? Nicht in die Lampe schauen.',
      note: {
        mistake: 'Kinder verwechseln Drehung und Umlauf: Die Erde umkreise die Sonne an einem Tag. Sie meinen, die Sonne kreise um die Erde, weil sie über den Himmel wandert. Grenzen des Modells fallen ihnen nicht ein, weil es echt aussieht.',
        words: 'Sag: „Ein Modell hilft uns, die Umlaufbahnen zu sehen, aber es ist nicht die Wirklichkeit.“ Frag: „Wie lange dauert eine Drehung der Erde? Ein Umlauf um die Sonne? Was kann unser Modell nicht zeigen?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreisen die Kinder ein, was um was kreist und wie lange es dauert (eine Drehung: etwa ein Tag; ein Umlauf: etwa ein Jahr). Auf dem Blatt für alle kreuzen sie dazu eine Stärke oder Grenze jedes Modells an (ein Modell kann einen Monat in einer Minute zeigen; es zeigt die Abstände zwischen den Planeten nicht richtig). Auf dem schwereren malen sie ein Modell der Umlaufbahnen und schreiben, was es nicht zeigen kann. Ein Globus ist viel kleiner als die Erde.',
      },
    },
    '2:sun-moon-telescopes': {
      title: 'Sonne, Mond und Fernrohre',
      objective: 'Die Kinder wissen, dass die Sonne ein Stern ist, der der Erde Licht und Wärme gibt, dass der Mond kein eigenes Licht macht, sondern das Licht der Sonne zurückwirft, und dass ein Fernrohr weit entfernte Dinge größer zeigt, etwa die Krater des Mondes und schwache Sterne; in die Sonne schaut man nie.',
      routine: 'Im dunklen Raum leuchtest du mit einer Taschenlampe auf einen hellen Ball: Der Ball leuchtet nicht selbst, er wirft das Licht zurück, so wie der Mond. Dann zeigst du zwei Fotos des Mondes, mit bloßem Auge und durch ein Fernrohr. Wer ein Fernglas mitbringt, schaut damit auf ein weit entferntes Schild auf dem Schulhof. Regel, laut gesprochen: Nie in die Sonne schauen, auch nicht mit Fernglas oder Sonnenbrille.',
      note: {
        mistake: 'Kinder meinen, der Mond leuchte selbst wie eine Lampe. Die Sonne halten sie nicht für einen Stern, weil sie so groß aussieht. Sie glauben, mit einem Fernrohr sehe man Menschen auf dem Mond.',
        words: 'Sag: „Die Sonne ist unser nächster Stern. Der Mond macht kein Licht, er wirft das Licht der Sonne zurück.“ Frag: „Was kannst du mit dem Fernrohr besser sehen? Warum leuchtet der Mond nachts?“',
        watch: 'Lies den Kasten vor. Auf dem leichteren Blatt kreuzen die Kinder bei drei Fragen an, was über Sonne und Mond stimmt (mit dem Fernrohr: die Krater). Auf dem Blatt für alle kommen Karten dazu: Sieht man das mit bloßem Auge oder nur mit Fernrohr? Auf dem schwereren kreuzen sie zuerst an, dass man nie in die Sonne schaut, auch nicht mit einem Fernrohr, sortieren Karten und schreiben, was ein Fernrohr zeigt. Diese Regel prüfst du bei jedem Kind.',
      },
    },
    '3:compass-and-sun': {
      title: 'Kompass und Sonnenstand: die Himmelsrichtungen',
      objective: 'Die Kinder schreiben die Himmelsrichtungen an eine Windrose (Norden oben, Osten rechts, Süden unten, Westen links), wissen, dass die Sonne morgens im Osten und mittags im Süden steht, und beschreiben ihren Schulweg mit Himmelsrichtungen.',
      routine: 'Ihr geht mit Kompassen auf den Schulhof. Jede Gruppe legt den Kompass flach auf den Boden, wartet, bis die Nadel ruhig ist, und dreht ihn, bis sie auf N zeigt. Dann legt ihr mit Kreide eine große Windrose auf den Boden und stellt euch in die Richtungen. Am Morgen und am Mittag schaut ihr, wo die Sonne steht, ohne hineinzuschauen. Merksatz: „Nie ohne Seife waschen.“',
      note: {
        mistake: 'Kinder vertauschen Osten und Westen, weil sie die Windrose wie ein Spiegelbild lesen. Sie meinen, die Sonne stehe mittags im Norden oder ganz oben. Den Kompass halten sie schief oder neben ein Metallteil.',
        words: 'Sag: „Im Uhrzeigersinn: Norden, Osten, Süden, Westen. Nie ohne Seife waschen.“ Frag: „Wo steht die Sonne am Morgen? Wo am Mittag? In welche Richtung gehst du von zu Hause zur Schule?“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder die fehlenden Richtungen (links Westen, unten Süden, rechts Osten) und prüfen zwei Sätze (Osten liegt gegenüber von Westen: richtig; mittags steht die Sonne im Norden: falsch). Auf dem Blatt für alle kreuzen sie dazu an, wo die Sonne steht (mittags im Süden, morgens im Osten). Auf dem schwereren schreiben sie O, S und W an die Windrose und beschreiben ihren Schulweg mit Himmelsrichtungen; prüft ihn gemeinsam auf dem Stadtplan. Niemand schaut direkt in die Sonne.',
      },
    },
  },
};
