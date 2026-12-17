'use strict';
/**
 * Lehrerhinweise, Mathematik Vorschule und Klasse 1-3: die Stunden, die C3 (2026-12-17) zu laufenden Einheiten
 * hinzufügt, und die Stunden der drei neuen Einheiten dek-dazu-und-weg, de2-zeit-geld-umwandeln und g3-raum-und-form
 * (Liste: lcs-stage-d/stage-f/vorschule-de/notes-c3/lessons-dema.json). Geschrieben aus dem, was die deutschen Blätter
 * jeder Stufe drucken (Titel, Aufgabe, Zahlen und Bilder jeder Stufe, die Seite für die Lehrkraft), nicht aus den
 * englischen Hinweisen. Anrede: du. `node scripts/units/notes/apply.js` führt die Datei in points/de.json zusammen.
 */
module.exports = {
  loc: 'de',
  points: {
    // ---------------------------------------------------------------- Klasse 1
    '1:check-answers#teach-check-answers': {
      title: 'Finde die Fehler: Ergebnisse prüfen',
      objective: 'Die Kinder prüfen fertig gerechnete Aufgaben, kreuzen falsche Ergebnisse an und schreiben das richtige Ergebnis daneben. Sie lernen, dass man ein Ergebnis selbst nachrechnet, statt es zu glauben.',
      routine: 'Fehlerdetektive an der Tafel: Du schreibst fünf Aufgaben mit Ergebnis an, zwei davon falsch (etwa 3 + 4 = 8). Die Kinder rechnen jede mit Plättchen oder am Rechenrahmen nach und zeigen Daumen hoch oder runter. Bei einem Fehler kommt ein Kind nach vorn, macht ein Kreuz und schreibt das richtige Ergebnis darüber.',
      note: {
        mistake: 'Die Kinder prüfen mit dem Auge: Was richtig aussieht, wird nicht nachgerechnet, und Fehler um 1 rutschen durch. Andere kreuzen auch richtige Aufgaben an, weil sie glauben, auf einem Fehlerblatt sei alles falsch. Bei Minusaufgaben rechnen manche plus und finden so Fehler, wo keine sind.',
        words: 'Sag: „Ein Detektiv glaubt nichts. Rechne selbst und vergleiche.“ Bei jeder Aufgabe: „Was kommt bei dir heraus? Ist es dasselbe?“ Und: „Stimmt es, bleiben beide Kästchen leer. Stimmt es nicht, Kreuz ins kleine Kästchen und das richtige Ergebnis ins große.“',
        watch: 'Jedes Blatt hat acht Aufgaben, drei bis fünf davon falsch. Das leichtere Blatt hat nur Plusaufgaben bis 20, die Fehler sind um 1 oder 2 daneben. Das Blatt für alle mischt Plus und Minus bis 20. Das schwerere rechnet bis 100 und hat auch Fehler um 10: Das ist der Zahlenraum der Klasse 2, gib es nur Kindern, die bis 20 sicher sind. Achte darauf, wer jedes Ergebnis nachrechnet und wer rät.',
      },
    },
    '1:true-false-equations#teach-true-false-equations': {
      title: 'Richtig oder falsch? Das Gleichheitszeichen',
      objective: 'Die Kinder entscheiden, ob eine Plus- oder Minusaufgabe stimmt, und kreisen den Haken oder das Kreuz ein. Sie lernen, dass das Gleichheitszeichen „ist genauso viel wie“ bedeutet, auch wenn die einzelne Zahl vorn steht.',
      routine: 'Zwei Türme aus Steckwürfeln: Links baut ein Kind einen Turm aus 5 roten und 2 blauen Würfeln, rechts einen aus 7 gelben. Sind sie gleich hoch? Du schreibst 5 + 2 = 7 an, dann 7 = 5 + 2: Stimmt das auch? Ein Kind nimmt rechts einen Würfel weg, die Türme sind nicht mehr gleich: 5 + 2 = 6 stimmt nicht.',
      note: {
        mistake: 'Die Kinder lesen das Gleichheitszeichen als „jetzt kommt das Ergebnis“ und halten 16 = 13 + 3 für falsch, weil es verkehrt herum aussieht. Andere kreisen den Haken ein, sobald sie bekannte Zahlen sehen, ohne nachzurechnen.',
        words: 'Lies das Gleichheitszeichen als „ist genauso viel wie“: „16 ist genauso viel wie 13 plus 3. Stimmt das?“ Frag: „Was steht links? Was steht rechts? Ist es gleich viel?“ Lass bei einer falschen Aufgabe sagen, wie sie richtig hieße.',
        watch: 'Das leichtere Blatt hat zehn Aufgaben bis 10 in der gewohnten Form (5 + 2 = 7). Das Blatt für alle hat zwölf Aufgaben bis 20, dabei auch solche, bei denen die einzelne Zahl vorn steht (16 = 13 + 3). Das schwerere hat dazu Aufgaben mit Rechnungen auf beiden Seiten (15 + 5 = 6 + 14): Hier rechnen die Kinder beide Seiten aus. Wer die gewohnte Form sicher löst und bei der umgedrehten scheitert, braucht noch einmal die beiden Steckwürfeltürme vom Anfang der Stunde, nicht mehr Aufgaben.',
      },
    },
    '1:stories-for-number-sentences#rechenbilder-und-rechengeschichten': {
      title: 'Rechenbilder und Rechengeschichten',
      objective: 'Die Kinder finden die Aufgabe zum Rechenbild, wählen die Frage, die man ausrechnen kann, schreiben Rechnung und Antwort und prüfen, welche Geschichte zu einer Aufgabe passt. Auf dem schwereren Blatt erfinden sie eine eigene Rechengeschichte.',
      routine: 'Bus-Geschichte im Klassenraum: Sieben Stühle sind der Bus, sieben Kinder sitzen. An der Haltestelle steigen zwei aus. Die Klasse erzählt, was passiert ist, und findet die Aufgabe 7 − 2 = 5. Dann steigen drei ein: Wie heißt die Aufgabe jetzt? Zum Schluss fragst du: „Welche Farbe hat der Bus?“ Kann man das ausrechnen?',
      note: {
        mistake: 'Die Kinder nehmen die beiden Zahlen und rechnen plus, egal was im Bild oder in der Geschichte passiert. Bei den Fragen kreuzen sie eine Frage an, die zum Thema passt, aber keine Anzahl erfragt („Wer hat die Birnen mitgebracht?“). In der eigenen Geschichte fehlt oft die Frage am Schluss.',
        words: 'Frag zuerst: „Was passiert? Kommt etwas dazu, oder geht etwas weg?“ Lass die Geschichte erzählen, bevor gerechnet wird. Bei den Fragen: „Kann man das mit den Zahlen aus der Geschichte ausrechnen?“ Sag: „Eine passende Rechengeschichte hat dieselben Zahlen, es passiert dasselbe wie in der Aufgabe, und am Ende steht eine Frage.“',
        watch: 'Das leichtere Blatt zeigt Rechenbilder bis 10: Ein Pfeil heißt dazu, Durchgestrichenes ist weg, die Kinder kreuzen die Aufgabe an und rechnen. Das Blatt für alle hat drei Bilder bis 20 mit je drei Fragen, einer Rechnung und einem Antwortsatz. Auf dem schwereren wählen die Kinder unter drei Geschichten die passende (eine hat die falsche Handlung, eine eine andere Zahl) und erfinden eine Geschichte zu 7 − 2 = 5. Bei „dazu“ zählt auch die Tauschaufgabe.',
      },
    },
    '1:quick-looks#blitzblick-wie-viele-plaettchen-siehst': {
      title: 'Blitzblick: Wie viele Plättchen siehst du?',
      objective: 'Die Kinder erkennen Anzahlen im Zwanzigerfeld auf einen Blick, ohne einzeln zu zählen: Sie sehen die Fünf und den vollen Zehner, schreiben die Zahl und sagen, wie sie sie gesehen haben.',
      routine: 'Blitzblick an der Tafel: Du legst Wendeplättchen in ein großes Zwanzigerfeld und deckst es mit einem Tuch ab. Für zwei Sekunden ziehst du das Tuch weg. Die Kinder zeigen die Zahl mit den Fingern und erklären: „Oben fünf und noch drei, das sind acht.“ Dann legst du dieselbe Zahl durcheinander: Geht es noch so schnell?',
      note: {
        mistake: 'Die Kinder zählen jedes Plättchen einzeln, auch wenn eine Reihe voll ist. Bei „Kreise ein, wie das Feld sie zeigt“ wählen sie eine Zerlegung mit der richtigen Anzahl, die nicht zum Feld passt (4 und 4 statt 5 und 3). Auf dem schwereren Blatt verwechseln sie Zehner und Einer und schreiben 21 statt 12.',
        words: 'Frag: „Wie hast du so schnell gesehen, dass es acht sind?“ Sag: „Bis zur Lücke sind es fünf. Eine volle Reihe sind zehn.“ Bei den Zehnern: „Die volle obere Reihe ist ein Zehner. Wie viele Einer liegen unten?“',
        watch: 'Das leichtere Blatt hat Zahlen bis 10 im Zwanzigerfeld; die Kinder kreisen die Fünf und den Rest ein (5 und 3). Das Blatt für alle hat Zahlen von 11 bis 19 und die Zerlegung mit dem vollen Zehner (10 und 3). Auf dem schwereren schreiben die Kinder Zehner, Einer und die Zahl und malen 16 Plättchen so ins Feld, dass man die Zahl auf einen Blick sieht. Achte darauf, wer noch zählt: Zeig das Feld noch einmal nur kurz.',
      },
    },
    '1:coins#geld-wechseln-gleicher-betrag-andere': {
      title: 'Geld wechseln: gleicher Betrag, andere Münzen',
      objective: 'Die Kinder ordnen Münzen und Scheine nach dem Wert, finden die Geldbörse mit gleich viel Geld und schreiben, wie viele Münzen oder Scheine sie beim Wechseln bekommen. Sie lernen, dass man denselben Betrag auf viele Arten legen kann.',
      routine: 'Wechselstube mit Spielgeld: Du bist die Bank. Ein Kind bringt eine 1-€-Münze und möchte sie in 50-Cent-Münzen gewechselt haben. Wie viele bekommt es? Die Klasse legt nach. Dann wechselt ihr 10 € in 2-€-Münzen und 1 € in 20-Cent-Münzen. Zum Schluss legst du eine 10-Cent- und eine 5-Cent-Münze nebeneinander: Welche ist größer, welche ist mehr wert?',
      note: {
        mistake: 'Die Kinder ordnen nach der Größe der Münze statt nach dem Wert, denn die 5-Cent-Münze ist größer als die 10-Cent-Münze. Beim Vergleichen der Geldbörsen zählen sie die Münzen statt der Beträge: Drei Münzen sind für sie mehr als zwei. Beim Wechseln schreiben sie den Betrag statt der Zahl der Münzen.',
        words: 'Sag: „Die Größe sagt nicht, wie viel eine Münze wert ist. Lies die Zahl darauf.“ Frag: „Wie viel Geld ist in der Börse? Zähl die Beträge, nicht die Münzen.“ Beim Wechseln: „Wie oft passt 2 € in 10 €? So viele Münzen bekommst du.“',
        watch: 'Das leichtere Blatt ordnet fünf Münzen und Scheine von 10 ct bis 5 €, hat eine Geldbörse zum Vergleichen und sechs Wechselaufgaben. Das Blatt für alle hat zwei Geldbörsen und vier Wechselaufgaben, etwa 10 € in 5-€-Scheine. Das schwerere ordnet sechs Werte von 1 ct bis 20 € und verlangt, 1 € auf zwei Arten mit Cent-Münzen zu legen; jede Auswahl, die 100 ct ergibt, zählt. Die Münzen sind in ihrer echten Größe gezeichnet. Arbeite mit Spielgeld.',
      },
    },
    'K:position-words#teach-position-words': {
      title: 'Auf, unter, neben, links und rechts',
      objective: 'Die Kinder sagen mit Lagewörtern, wo etwas ist: auf, unter oder neben der Kiste, links oder rechts von einer Linie. Sie kreisen das Bild ein, das an der genannten Stelle ist.',
      routine: 'Lagewörter mit einer echten Kiste: Ein Kind setzt ein Kuscheltier auf die Kiste, unter den Tisch, neben die Kiste, und die Klasse sagt den ganzen Satz: „Der Bär sitzt neben der Kiste.“ Dann halten alle beide Hände vor sich, die Handrücken zu sich, Zeigefinger hoch, Daumen zur Seite: Die linke Hand bildet ein L. Links von der Tafel, rechts vom Fenster: Die Kinder zeigen.',
      note: {
        mistake: 'Die Kinder verwechseln „neben“ und „auf“, wenn ein Tier an der Kante der Kiste sitzt, und sie verwechseln links und rechts, besonders wenn sie dir gegenübersitzen. Auf dem Blatt mit der Linie kreisen manche alle Bilder einer Sorte ein statt alle Bilder links.',
        words: 'Sag: „Auf heißt oben drauf. Unter heißt darunter. Neben heißt an der Seite.“ Frag: „Wo ist das Tier? Sag den ganzen Satz.“ Für links: „Halte beide Hände vor dich, die Handrücken zu dir, und streck Daumen und Zeigefinger ab. Die Hand, die ein L zeigt, ist die linke.“ Lies jede Karte vor: AUF, UNTER oder NEBEN der Kiste.',
        watch: 'Auf, unter, neben: Auf jeder Karte steht AUF, UNTER oder NEBEN; lies jede Karte vor, solange nicht alle Kinder sie lesen können. Links und rechts: Die Kinder kreisen jedes Bild links der Linie ein, nicht nur eine Sorte. Viele Kinder in Klasse 1 sind bei links und rechts noch unsicher; ein Band am linken Handgelenk hilft. Achte darauf, wer die Lagewörter selbst sagt.',
      },
    },
    // ---------------------------------------------------------------- Klasse 2
    '2:operative-packets#entdeckerpaeckchen-rechnen-fortsetzen-entdecken': {
      title: 'Entdeckerpäckchen: rechnen, fortsetzen, entdecken',
      objective: 'Die Kinder rechnen Päckchen, deren Aufgaben zusammenhängen, setzen sie fort und kreuzen an, wie sich das Ergebnis verändert. Auf dem schwereren Blatt finden sie den Störenfried, der nicht ins Päckchen passt.',
      routine: 'Päckchen mit Steckwürfeln: Zwei Kinder bauen 20 + 2 aus Zehnerstangen und Würfeln, dann 22 + 2, dann 24 + 2. Die Klasse schreibt die Aufgaben untereinander an die Tafel und vergleicht: Was bleibt gleich, was ändert sich? Die Kinder sagen voraus, wie die nächste Aufgabe heißt und was herauskommt, bevor sie gebaut wird.',
      note: {
        mistake: 'Die Kinder rechnen jede Aufgabe einzeln und schauen nicht, wie sie zusammenhängen; beim Fortsetzen schreiben sie irgendeine Aufgabe. Beim Ankreuzen wählen sie „wird immer um 2 größer“, weil sich eine Zahl um 2 ändert, auch wenn sich beide Zahlen ändern und das Ergebnis um 4 wächst. Den Störenfried halten sie für einen Rechenfehler.',
        words: 'Frag: „Was bleibt gleich? Was ändert sich, und um wie viel?“ Dann: „Was passiert deshalb mit dem Ergebnis?“ Lass begründen: „Die erste Zahl bleibt gleich, die zweite wird um 1 größer, also wird auch das Ergebnis um 1 größer.“ Beim Störenfried: „Welche Aufgabe passt nicht ins Muster? Wie müsste sie heißen?“',
        watch: 'Das leichtere Blatt hat Plus-Päckchen (20 + 2, 22 + 2, …), das Blatt für alle Plus und Minus bis 100 (36 − 15, 46 − 15, …), jedes mit einer Zeile zum Fortsetzen und drei Sätzen zum Ankreuzen. Auf dem schwereren stehen in jedem Päckchen fünf Aufgaben, eine davon ist der Störenfried; die Kinder schreiben die passende Aufgabe. Lass zum Schluss eigene Päckchen erfinden und tauschen.',
      },
    },
    '2:ask-and-write-story-problems#rechenfragen-finden-und-sachaufgaben-erfinden': {
      title: 'Rechenfragen finden und Sachaufgaben erfinden',
      objective: 'Die Kinder entscheiden, welche Fragen zu einer Geschichte man mit Rechnen beantworten kann, schreiben Rechnung, Antwort und Antwortsatz und erfinden eigene Rechenfragen und Sachaufgaben.',
      routine: 'Fragen-Sortieren an der Tafel: Du erzählst: „In der Klassenbücherei stehen 34 Bücher. Wir leihen 12 aus.“ Die Kinder stellen Fragen dazu, du schreibst sie auf Streifen: „Wie viele Bücher stehen noch da?“, „Welches Buch ist das dickste?“ Die Klasse sortiert die Streifen in zwei Spalten: „Kann man ausrechnen“ und „Kann man nicht ausrechnen“.',
      note: {
        mistake: 'Die Kinder kreisen bei jeder Frage „ja“ ein, die zum Thema passt, etwa „Wie schwer ist ein Apfel?“, obwohl in der Geschichte dazu nichts steht. Beim Antwortsatz schreiben sie nur die Zahl. Bei eigenen Fragen fragen sie nach etwas, das schon in der Geschichte steht.',
        words: 'Frag: „Steht in der Geschichte, wie schwer ein Apfel ist? Dann kann man es nicht ausrechnen.“ Sag: „Eine Rechenfrage fragt nach einer Zahl, die man aus den Zahlen der Geschichte bekommt.“ Beim Antwortsatz: „Antworte mit einem ganzen Satz: In der Kiste liegen jetzt …“',
        watch: 'Das leichtere Blatt hat zwei Geschichten mit je drei Fragen (ja oder nein), Rechnung und Antwortsatz. Das Blatt für alle hat eine solche Geschichte und dazu eine, zu der die Kinder selbst eine Rechenfrage schreiben und rechnen. Auf dem schwereren wählen sie unter drei Geschichten die zu 39 − 8 passende, prüfen Fragen und erfinden eine Sachaufgabe zu 30 − 18. Jede eigene Frage zählt, die man mit den Zahlen der Geschichte ausrechnen kann.',
      },
    },
    '3:estimate-by-rounding#ungefaehr-wie-viel-erst-ueberschlagen': {
      title: 'Ungefähr wie viel? Erst überschlagen, dann rechnen',
      objective: 'Die Kinder runden zweistellige Zahlen auf Zehner, kreuzen den passenden Überschlag an und rechnen dann genau. Auf dem schwereren Blatt prüfen sie mit dem Überschlag, ob ein Ergebnis stimmen kann.',
      routine: 'Zehnerzahlen am Zahlenstrahl: An der Tafel hängt ein Zahlenstrahl von 0 bis 100 mit den Zehnerzahlen. Du zeigst auf 38: „Welcher Zehner ist näher?“ Ein Kind springt mit dem Zeigestock zur 40. So rundet die Klasse fünf Zahlen. Dann rechnet ihr 38 + 41 ungefähr: 40 + 40 = 80. Ein Kind rechnet genau: Liegt 79 nah bei 80?',
      note: {
        mistake: 'Die Kinder runden immer ab, weil sie die Einer einfach weglassen (38 wird 30). Andere rechnen zuerst genau und runden dann das Ergebnis, statt die Zahlen. Bei „Wofür ist ein Überschlag gut?“ kreuzen manche an, dass man dann nie mehr genau rechnen muss.',
        words: 'Frag: „Welcher Zehner ist näher: 30 oder 40? Zeig es am Zahlenstrahl.“ Sag: „Erst die Zahlen runden, dann mit den Zehnern rechnen.“ Nach dem genauen Rechnen: „Liegt dein Ergebnis nah beim Überschlag? Dann kann es stimmen.“',
        watch: 'Das leichtere Blatt hat Plusaufgaben bis 100 mit drei Überschlägen zur Wahl und dann das genaue Ergebnis. Das Blatt für alle mischt Plus und Minus. Auf dem schwereren stehen fertige Ergebnisse (32 + 47 = 119): Die Kinder kreisen „kann stimmen“ oder „kann nicht stimmen“ ein und rechnen genau. Zahlen mit 5 Einern kommen nicht vor; die Regel dafür kommt in Klasse 3. Am Ende jedes Blattes steht die Frage, wofür ein Überschlag gut ist: Sprecht darüber.',
      },
    },
    '2:what-the-graph-tells#tabelle-und-diagramm-fachwoerter-fragen': {
      title: 'Tabelle und Säulendiagramm: Fachwörter, Fragen, Umfrage',
      objective: 'Die Kinder benennen Achse, Säule, Zeile und Kopfzeile, lesen Strichlisten, Tabellen und Säulendiagramme, beantworten Fragen dazu und planen auf dem schwereren Blatt eine eigene Umfrage mit Strichliste.',
      routine: 'Umfrage in der Klasse: „Was ist dein Lieblingsobst?“ Jedes Kind macht an der Tafel einen Strich bei Erdbeere, Apfel, Birne oder Banane; beim fünften Strich wird quer gestrichen. Die Klasse zählt die Striche, trägt die Zahlen in eine Tabelle ein und klebt für jedes Kind ein Kästchen zu einer Säule. Du zeigst und benennst: Achse, Säule, Zeile, Kopfzeile.',
      note: {
        mistake: 'Die Kinder verwechseln Achse und Säule oder Zeile und Spalte. Beim Ablesen zählen sie die Kästchen einer Säule nicht, sondern schätzen die Höhe. Bei „Wie viele Kinder wurden gefragt?“ nennen sie die höchste Säule statt alle zusammenzuzählen, und bei „Wie viele mehr?“ nennen sie eine der beiden Zahlen.',
        words: 'Sag: „Die Säule ist der Balken, der nach oben geht. Die Achse ist die Linie, an der die Zahlen stehen. Eine Zeile geht waagerecht, eine Spalte senkrecht.“ Frag: „Wie hoch ist die Säule? Lies an der Achse ab.“ Bei „Wie viele mehr?“: „Vergleiche die beiden Säulen. Was ist der Unterschied?“',
        watch: 'Das leichtere Blatt fragt die Fachwörter am Diagramm und an der Tabelle ab und hat drei Fragen zum Obst-Diagramm. Auf dem Blatt für alle zählen die Kinder eine Strichliste zum Taschengeld, kreuzen das passende Diagramm an und beantworten zwei Fragen. Auf dem schwereren lesen sie ein Diagramm, schreiben zwei eigene Fragen mit Antwort und planen eine Umfrage mit vier Antworten. Mach die Umfrage dann wirklich in der Klasse.',
      },
    },
    '3:count-all-possibilities#teach-count-all-possibilities': {
      title: 'Alle Möglichkeiten finden: geordnet vorgehen',
      objective: 'Die Kinder finden alle Möglichkeiten, Dinge zu kombinieren (T-Shirt und Hose, Brötchen und Belag, Ausflüge), gehen dabei geordnet vor und schreiben auf, wie viele es sind. Zur ersten Aufgabe schreiben sie die Malaufgabe.',
      routine: 'Anziehpuppe an der Tafel: Du hängst drei T-Shirts aus Tonpapier (grün, rot, blau) und zwei Hosen auf. Ein Kind zieht der Puppe eine Kombination an, die Klasse schreibt sie auf. Die nächsten Kinder finden weitere. Wann haben wir alle? Ihr ordnet: erst alle mit dem grünen T-Shirt, dann alle mit dem roten. So entsteht eine Tabelle mit sechs Feldern.',
      note: {
        mistake: 'Die Kinder probieren durcheinander, vergessen Kombinationen oder schreiben eine doppelt. Bei der Malaufgabe rechnen sie plus (3 + 2) statt mal. Beim Ausflug mit drei Wahlen (Fahrzeug, Ziel, Zeit) hören viele nach vier Möglichkeiten auf.',
        words: 'Sag: „Geh geordnet vor: Erst bleibt das grüne T-Shirt, und wir probieren alle Hosen. Dann kommt das nächste T-Shirt.“ Frag: „Wie viele Hosen gibt es zu jedem T-Shirt? Wie viele T-Shirts? Welche Malaufgabe passt?“ Beim Ausflug: „Zu jedem Fahrzeug zwei Ziele, zu jedem Ziel zwei Zeiten.“',
        watch: 'Das leichtere Blatt hat 3 T-Shirts und 2 Hosen in einer Tabelle zum Ausmalen, belegte Brötchen (hell oder dunkel, mit Käse, Wurst oder Marmelade) und einen Ausflug mit drei Wahlen. Das Blatt für alle hat 3 T-Shirts und 3 Hosen, Eis in Waffel oder Becher mit drei Sorten. Auf dem schwereren zeichnen die Kinder das Baumdiagramm zum Ausflug fertig und finden heraus, in wie vielen Reihenfolgen sich drei Kinder hintereinander aufstellen können. Achte darauf, wer eine Ordnung hat; das zählt mehr als die Anzahl.',
      },
    },
    '2:choose-units#teach-choose-units': {
      title: 'Welche Einheit passt? Zentimeter oder Meter',
      objective: 'Die Kinder entscheiden, mit welcher Einheit man einen Gegenstand misst, und kreisen sie ein: Zentimeter oder Meter, auf den schwereren Blättern auch Gramm oder Kilogramm, Milliliter oder Liter.',
      routine: 'Messkiste: Auf dem Tisch liegen ein Wachsmalstift, ein Kamm, ein Zollstock und ein Lineal. Die Kinder zeigen mit den Händen, wie lang ein Zentimeter ist (die Breite eines Fingers) und wie lang ein Meter (ein großer Schritt). Dann nennst du Dinge: die Tafel, ein Radiergummi, der Flur, ein Bus. Die Klasse ruft „Zentimeter!“ oder „Meter!“ und begründet.',
      note: {
        mistake: 'Die Kinder wählen nach dem Bild statt nach dem echten Ding: Ein Bus, der auf dem Blatt klein gezeichnet ist, wird in Zentimetern gemessen. Bei Gewichten verwechseln sie groß und schwer. Manche kreisen immer die größere Einheit ein, weil sie „mehr“ klingt.',
        words: 'Frag: „Wie groß ist das in echt? Passt es auf den Tisch oder nicht?“ Sag: „Kleine Dinge messen wir in Zentimetern, große in Metern.“ Bei Gewichten: „Ist es leicht wie ein Radiergummi oder eine Tafel Schokolade? Dann Gramm. Ist es so schwer wie eine Packung Mehl oder schwerer? Dann Kilogramm.“',
        watch: 'Das leichtere Blatt hat sechs Bilder, alle mit Zentimeter oder Meter (Wachsmalstift, Leuchtturm, Flugzeug, Bus, Füller, Kamm). Das Blatt für alle mischt Zentimeter und Meter mit Gramm und Kilogramm (Pferd, Maus), das schwerere auch Milliliter und Liter (Waschbecken, Tasse). Gewichte und Hohlmaße kommen in vielen Lehrplänen erst in Klasse 3; gib die beiden Blätter nur, wenn die Klasse Gramm und Liter kennt. Achte darauf, wer an das echte Ding denkt.',
      },
    },
    '3:elapsed-duration#teach-elapsed-duration': {
      title: 'Wie viel Zeit ist vergangen?',
      objective: 'Die Kinder vergleichen zwei Uhren und schreiben auf, wie viele Stunden vergangen sind: erst volle Stunden, dann auch halbe Stunden und Zeitspannen über 12 Uhr hinweg.',
      routine: 'Lernuhr und Stundenplan: Du stellst die Lernuhr auf 8 Uhr, Schulbeginn. Ein Kind dreht den großen Zeiger langsam einmal herum, die Klasse zählt: eine Stunde, jetzt ist es 9 Uhr. Dann fragst du: „Von 8 Uhr bis zur großen Pause um 10 Uhr: Wie viele Stunden?“ Die Kinder zeigen die Stunden mit den Fingern, während der Zeiger weiterläuft.',
      note: {
        mistake: 'Die Kinder schauen nur auf den kleinen Zeiger und zählen die Zahlen dazwischen, auch die Startzahl: Von 2 bis 5 Uhr kommen sie auf vier Stunden. Bei halben Stunden übersehen sie den großen Zeiger. Über 12 Uhr hinweg (von 11 bis 2 Uhr) rechnen sie 11 − 2 = 9.',
        words: 'Sag: „Wir zählen die Sprünge, nicht die Zahlen. Von 2 bis 3 ist eine Stunde.“ Frag: „Wie oft ist der große Zeiger ganz herumgelaufen?“ Bei halben Stunden: „Ist der große Zeiger eine halbe Runde weitergelaufen? Dann ist eine halbe Stunde dazugekommen.“ Über 12: „Zähl erst bis 12, dann weiter.“',
        watch: 'Jedes Blatt hat vier Uhrenpaare mit einem Pfeil dazwischen. Auf dem leichteren liegen nur volle Stunden dazwischen, höchstens drei. Auf dem Blatt für alle sind es auch halbe Stunden. Auf dem schwereren können es bis zu fünf Stunden sein, und manche Zeitspannen gehen über 12 Uhr. Wer sicher ist, zeichnet den Weg des Zeigers als Bogen. Achte darauf, wer die Sprünge zählt und wer die Zahlen.',
      },
    },
    '2:times-table-strategies#einmaleins-mit-kernaufgaben-rechnen': {
      title: 'Einmaleins: mit Kernaufgaben rechnen',
      objective: 'Die Kinder rechnen schwierige Einmaleinsaufgaben aus den Kernaufgaben (1-mal, 2-mal, 5-mal, 10-mal): 7 · 8 = 5 · 8 + 2 · 8, 9 · 6 = 10 · 6 − 6. Sie finden Alis Fehler und schreiben einen eigenen Rechenweg auf.',
      routine: 'Punktefeld mit Abdeckwinkel: Am Hunderterpunktefeld zeigst du mit dem Winkel 7 · 8: sieben Reihen mit je acht Punkten. Ein Kind legt einen Streifen nach der fünften Reihe: oben 5 · 8, unten 2 · 8. Die Klasse rechnet 40 + 16 = 56. Dann zeigt ihr 9 · 6 als 10 · 6, und ein Kind deckt eine ganze Reihe von sechs Punkten wieder ab.',
      note: {
        mistake: 'Bei 9-mal ziehen die Kinder 1 ab statt einer ganzen Reihe: 9 · 6 = 60 − 1 = 59, genau Alis Fehler. Bei der Fünferaufgabe rechnen sie 5 · 8 + 2 statt 5 · 8 + 2 · 8. Manche nehmen nur 2 · 8 und zählen dann fünfmal 8 einzeln dazu, statt 5 · 8 und 2 · 8 zusammenzusetzen.',
        words: 'Frag: „Wie viele Reihen sind es? Welche Kernaufgabe steckt darin?“ Sag: „Neunmal ist zehnmal weniger einmal, und einmal 6 ist 6, nicht 1.“ Beim Weg: „Schreib auf, welche Kernaufgabe du nimmst und was du dazu- oder wegrechnest.“',
        watch: 'Das leichtere Blatt rechnet mit der Fünferaufgabe (7 · 7 = 5 · 7 + 2 · 7) und mit dem Verdoppeln (4 · 9 = 2 · 9 + 2 · 9). Das Blatt für alle rechnet 9-mal mit der Zehneraufgabe und hat zwei Fehler von Ali zum Ankreuzen und Verbessern. Auf dem schwereren ergänzen die Kinder die fehlende Zahl, schreiben ihren Weg zu 7 · 7 und kreuzen alle Kernaufgaben an. Jeder Weg mit einer Kernaufgabe zählt. Zeig jede Zerlegung am Punktefeld.',
      },
    },
    '2:math-vocabulary#rechenwoerter-und-fachwoerter': {
      title: 'Rechenwörter und Fachwörter',
      objective: 'Die Kinder benennen die Rechenzeichen und die Fachwörter: Summe, Differenz, Faktor, Produkt, Quotient, Tauschaufgabe und Umkehraufgabe. Sie wählen die Rechnung zu einer Geschichte und rechnen mit den Fachwörtern.',
      routine: 'Fachwort-Plakat: Ihr baut gemeinsam ein Plakat mit vier Feldern, je eines für plus, minus, mal und geteilt. In jedes Feld schreibst du eine Aufgabe (8 · 4 = 32), die Kinder kleben Wortkarten an die Zahlen: Faktor, Faktor, Produkt. Dann nennt ein Kind eine Aufgabe und tippt auf eine Zahl, ein anderes sagt das Fachwort. Das Plakat bleibt hängen.',
      note: {
        mistake: 'Die Kinder verwechseln Produkt und Quotient oder sagen „Summe“ für jedes Ergebnis. Tauschaufgabe und Umkehraufgabe gehen durcheinander: Zu 8 · 4 = 32 schreiben sie 4 · 8 als Umkehraufgabe. Bei „Die Differenz von 64 und 29“ rechnen manche plus, weil zwei Zahlen genannt sind.',
        words: 'Sag: „Bei Mal heißt das Ergebnis Produkt, bei Geteilt Quotient, bei Plus Summe, bei Minus Differenz.“ Frag: „Was tauscht die Tauschaufgabe? Was kehrt die Umkehraufgabe um?“ Lass beim Erklären die Fachwörter benutzen: „Der Faktor 8 …“',
        watch: 'Das leichtere Blatt verbindet die Rechenzeichen mit plus, minus, mal und geteilt und lässt zu vier kurzen Geschichten die passende Rechnung einkreisen. Das Blatt für alle fragt Faktor, Produkt, Quotient und Kernaufgabe ab und lässt zu 9 · 9 = 81 Tausch- und Umkehraufgabe schreiben. Das schwerere rechnet mit Summe, Differenz, Produkt und Quotient und lässt Fachwörter unter die Zahlen schreiben. Bei 9 · 9 sieht die Tauschaufgabe gleich aus; das ist richtig.',
      },
    },
    '2:routes-on-a-plan#wege-im-plan-gehen-und': {
      title: 'Wege im Plan: gehen und beschreiben',
      objective: 'Die Kinder gehen Wege im Plan nach Pfeilen und nach Sätzen, sagen, wo sie ankommen, und beschreiben Wege mit Richtung und Anzahl der Kästchen. Auf dem schwereren Blatt zeichnen sie eine Skizze ihres Schulwegs.',
      routine: 'Bodenraster im Flur: Mit Klebeband oder auf den Fliesen legt ihr ein Raster, an einigen Feldern stehen Bildkarten (Kirche, Schaukel, Bank). Ein Kind steht auf dem Start S. Die Klasse liest ihm einen Weg vor: „2 Kästchen nach rechts, dann 1 nach vorn.“ Es geht los, die anderen prüfen. Dann beschreibt ein Kind einen Weg, und ein anderes geht ihn.',
      note: {
        mistake: 'Die Kinder zählen das Startfeld mit und kommen ein Feld zu früh an. Links und rechts verwechseln sie, sobald sie sich im Raster drehen. Auf dem Blatt verstehen manche „nach oben“ als „nach vorn“ und gehen in die falsche Richtung, und beim Rückweg drehen sie nur die Reihenfolge um, nicht die Richtungen.',
        words: 'Sag: „Das Startfeld zählt nicht. Der erste Schritt geht auf das nächste Kästchen.“ Im Plan: „Nach oben heißt auf dem Blatt nach oben.“ Beim Beschreiben: „Sag immer zuerst, wie viele Kästchen, dann wohin.“ Beim Rückweg: „Was wird aus oben? Was wird aus rechts?“',
        watch: 'Das leichtere Blatt hat Wege mit Pfeilen (2 → 1 ↓), eine Frage, wie weit es zum Ziel ist, und einen eigenen Pfeilweg. Das Blatt für alle hat Wege in Sätzen und drei Sätze, von denen einer den roten Weg beschreibt. Auf dem schwereren gehen die Kinder an Bildern vorbei („am Haus vorbei bis zum Sandkasten“), wählen den Rückweg und zeichnen ihren Schulweg mit Start, Ziel und ein paar Orientierungspunkten. Jede Skizze zählt, die das zeigt.',
      },
    },
    '2:views-of-objects#ansichten-wer-sieht-was': {
      title: 'Ansichten: Wer sieht was?',
      objective: 'Die Kinder erkennen, dass man dieselben Dinge von jeder Seite anders sieht. Sie ordnen Fotos den Plätzen am Tisch zu, finden die Ansicht eines Körpers von vorne und von oben und die Ansichten von Würfelgebäuden.',
      routine: 'Fototisch: Auf einem Tisch in der Mitte stehen eine Kugel, ein Quader und eine Pyramide. An jeder Seite sitzt ein Kind und beschreibt, was es sieht: „Links die Kugel, dann der Quader, rechts die Pyramide.“ Die anderen vergleichen: Wer sieht die Reihenfolge umgekehrt? Dann schaut ein Kind von oben: Wie sieht die Pyramide jetzt aus?',
      note: {
        mistake: 'Die Kinder beschreiben, was sie selbst sehen, statt sich an den Platz des anderen zu denken. Wer gegenübersitzt, sieht die Reihenfolge umgekehrt; das übersehen viele. Bei den Körpern wählen sie für die Ansicht von oben das Bild des ganzen Körpers, etwa einen Zylinder statt eines Kreises.',
        words: 'Frag: „Setz dich in Gedanken auf Bens Platz. Was ist links von ihm?“ Sag: „Von oben siehst du nur die Fläche, die nach oben zeigt.“ Bei Würfelgebäuden: „Wie viele Würfel siehst du von vorne in jeder Reihe? Wie hoch ist jeder Turm?“',
        watch: 'Das leichtere Blatt zeigt einen Tisch mit vier Kindern und drei Fotos: Wer hat welches gemacht? Dazu ein zweiter Tisch und die Frage, wer gegenübersitzt. Auf dem Blatt für alle kreuzen die Kinder an, wie Quader, Würfel und Pyramide von vorne und Kugel, Zylinder und Kegel von oben aussehen. Auf dem schwereren wählen sie die Ansicht eines Würfelgebäudes von vorne, von rechts und von oben. Lass jedes Gebäude mit Steckwürfeln nachbauen und auf Augenhöhe anschauen.',
      },
    },
    '2:3d-faces-edges-vertices#wuerfel-quader-und-andere-koerper': {
      title: 'Würfel, Quader und andere Körper',
      objective: 'Die Kinder zählen Ecken, Kanten und Flächen von Würfel, Quader, Pyramide und Prisma, finden die Körper, die rollen können, und erkennen einen Körper an seiner Beschreibung und an seinem Netz.',
      routine: 'Kantenmodelle: In Gruppen bauen die Kinder aus Knetkugeln und Zahnstochern einen Würfel und eine Pyramide. Die Zahnstocher sind spitz: Sie bleiben auf dem Tisch, und am Ende zählt jede Gruppe sie zurück in die Dose. Beim Bauen zählen die Kinder: Jede Knetkugel ist eine Ecke, jeder Zahnstocher eine Kante. Dann vergleichen sie mit einem echten Würfel: Wo sind die Flächen?',
      note: {
        mistake: 'Die Kinder zählen nur, was sie auf dem Bild sehen, und vergessen die hinteren Ecken, Kanten und Flächen: Der Würfel hat für sie dann 7 Ecken. Kanten werden doppelt gezählt. Viele meinen, ein Würfel sei kein Quader oder eine Kugel habe eine Ecke.',
        words: 'Sag: „Am Kantenmodell siehst du alles, auch hinten.“ Frag: „Wie viele Kanten treffen sich in einer Ecke des Würfels?“ Lass beim Zählen jede gezählte Kante mit dem Finger markieren. Zum Würfel: „Ein Würfel ist ein besonderer Quader: Alle Flächen sind gleich große Quadrate.“',
        watch: 'Das leichtere Blatt hat eine Tabelle für Prisma, Würfel, Pyramide und Quader und sechs Körper, von denen die Kinder alle ankreuzen, die rollen können. Auf dem Blatt für alle prüfen sie vier Sätze und rechnen aus, was Tim für ein Kantenmodell eines Quaders braucht. Auf dem schwereren erkennen sie Körper an Sätzen („Ich habe 6 Ecken und 9 Kanten.“) und an ihrem Netz. Halte echte Körper bereit; wer zählt, muss drehen dürfen.',
      },
    },
    '2:draw-shapes-on-grid#formen-und-muster-auf-karopapier': {
      title: 'Formen und Muster auf Karopapier zeichnen',
      objective: 'Die Kinder zeichnen auf Karopapier genau: Sie setzen Muster aus Figuren fort, zählen Länge und Breite in Kästchen, zeichnen ein Quadrat und ein Rechteck nach Maß und zeichnen eine Figur genau ab.',
      routine: 'Karo an der Tafel: Du zeichnest auf das Tafelkaro ein Rechteck, 4 Kästchen lang und 2 breit. Die Kinder zählen mit: „Lang: eins, zwei, drei, vier.“ Dann setzt ein Kind die Eckpunkte für ein Quadrat mit 3 Kästchen Seitenlänge, ein anderes verbindet sie mit dem großen Lineal. Die Klasse prüft: Liegen die Ecken genau auf den Kreuzungspunkten?',
      note: {
        mistake: 'Die Kinder zählen die Linien statt der Kästchen und kommen auf ein Kästchen mehr. Sie zeichnen ohne Lineal und mitten durch die Kästchen statt auf den Linien. Beim Abzeichnen stimmt die Form ungefähr, aber eine Seite ist ein Kästchen zu lang. Beim Muster setzen sie die Figuren fort, vergessen aber den Abstand.',
        words: 'Sag: „Wir zählen die Kästchen, nicht die Striche.“ Frag: „Wo fängt die Seite an, wo hört sie auf? Setz zuerst die Eckpunkte.“ Beim Muster: „Was kommt immer wieder? Wie viel Platz ist dazwischen?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder an, welche Figur als Nächstes kommt, und zeichnen ein Muster mit drei Figuren weiter. Auf dem Blatt für alle zählen sie Länge und Breite von vier Figuren und zeichnen ein Quadrat mit 4 Kästchen Seitenlänge und ein Rechteck, 4 lang und 3 breit; auch hochkant zählt. Auf dem schwereren finden sie die genau abgezeichnete Figur, zeichnen selbst ab und erfinden ein Muster mit Regel. Achte auf das Lineal und auf saubere Ecken.',
      },
    },
    '2:cube-buildings-plans#wuerfelgebaeude-und-bauplaene': {
      title: 'Würfelgebäude und Baupläne',
      objective: 'Die Kinder lesen und schreiben Baupläne: In jedem Feld steht, wie viele Würfel übereinander stehen. Sie zählen die Würfel eines Gebäudes, finden das passende Gebäude und ergänzen auf dem schwereren Blatt zu einem Quader.',
      routine: 'Baumeister mit Steckwürfeln: Auf einem Blatt mit vier Feldern steht ein Bauplan (2, 1, 2, 1). Jedes Paar baut das Gebäude darauf. Dann tauscht ihr: Ein Kind baut ein Gebäude, das andere schreibt den Bauplan. Klärt vorher gemeinsam, welche Seite vorne ist, und legt ein Lineal als Vorderkante an den Rand.',
      note: {
        mistake: 'Die Kinder zählen nur die Würfel, die sie von vorne sehen, und übersehen die Türme dahinter. Im Bauplan vertauschen sie vorne und hinten oder links und rechts. Leere Felder lassen sie weg, statt eine 0 zu schreiben. Beim Quader nehmen sie die Höhe des niedrigsten Turms.',
        words: 'Sag: „Im Bauplan siehst du das Gebäude von oben. Unten im Plan ist vorne.“ Frag: „Wie viele Würfel stehen auf diesem Feld übereinander?“ Beim Quader: „Er wird so hoch wie der höchste Turm. Wie viele Würfel braucht jedes Feld dann?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder drei Baupläne, zählen die Würfel und kreuzen das passende Gebäude an; kein Würfel ist versteckt. Auf dem Blatt für alle schreiben sie zu vier Gebäuden den Bauplan und die Anzahl, mit vier und mit sechs Feldern. Auf dem schwereren rechnen sie aus, wie viele Würfel bis zum Quader fehlen, und zeichnen im Punkteraster einen Würfel und ein Gebäude aus 3 Würfeln. Lass jedes Gebäude, das nicht klappt, nachbauen.',
      },
    },
    '2:lines-parallel-perpendicular#strecke-gerade-strahl-parallel-und': {
      title: 'Strecke, Gerade, Strahl: parallel und senkrecht',
      objective: 'Die Kinder unterscheiden Strecke, Gerade und Strahl, erkennen, ob zwei Linien parallel, senkrecht oder keins von beiden sind, und prüfen rechte Winkel mit dem Faltwinkel. Auf dem schwereren Blatt zeichnen sie eine Parallele und eine Senkrechte.',
      routine: 'Faltwinkel und Kantensuche: Jedes Kind faltet ein Blatt zweimal zu einem Faltwinkel. Dann sucht die Klasse im Raum rechte Winkel (Tischecke, Fensterrahmen, Tafel) und prüft sie mit dem Winkel. An der Tafel spannen zwei Kinder ein Seil: Mit zwei Knoten ist es eine Strecke; läuft es aus der Hand weiter, ist es wie ein Strahl.',
      note: {
        mistake: 'Die Kinder halten jede lange Linie für eine Gerade und jede kurze für eine Strecke, statt auf Endpunkte zu achten. Zwei schräge Linien, die sich auf dem Blatt nicht treffen, nennen sie parallel. Den Faltwinkel legen sie nicht genau an die Ecke.',
        words: 'Sag: „Eine Strecke hat zwei Endpunkte. Ein Strahl hat einen Anfang und kein Ende. Eine Gerade hat weder Anfang noch Ende.“ Frag: „Sind die Linien überall gleich weit auseinander? Dann sind sie parallel.“ Beim Winkel: „Leg die Faltkante genau auf die Linie.“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder bei sechs Linien Strecke, Gerade oder Strahl ein und zeichnen eine Strecke von A nach B und einen Strahl ab C. Auf dem Blatt für alle sagen sie bei vier Linienpaaren, wie sie zueinander liegen, und finden mit dem Faltwinkel den rechten Winkel. Auf dem schwereren ordnen sie Beschreibungen den Fachwörtern zu und zeichnen entlang der Kästchenlinien eine Parallele durch P und eine Senkrechte durch Q. Strecke, Gerade und Strahl, parallel und senkrecht stehen in den meisten Lehrplänen erst in Klasse 3 oder 4: Gib die Blätter in Klasse 2 nur als Ausblick für sichere Kinder; für alle reicht hier die Strecke mit dem Lineal.',
      },
    },
    // ---------------------------------------------------------------- Klasse 3
    '2:read-build-3-digit#zahlen-bis-1000-buendeln-lesen': {
      title: 'Zahlen bis 1000: bündeln, lesen und schreiben',
      objective: 'Die Kinder bündeln Einer, Zehner und Hunderter, tragen Zahlen in die Stellenwerttafel ein, lesen und schreiben Zahlwörter bis 1000 und sagen, wofür eine Zahl steht: Anzahl, Preis, Nummer oder Länge.',
      routine: 'Bündeln mit Dienes-Material: Jede Gruppe bekommt einen Haufen Einerwürfel, Zehnerstangen und Hunderterplatten. Sie tauschen zehn Einer gegen eine Stange und zehn Stangen gegen eine Platte, bis nichts mehr zu bündeln ist. Dann tragen sie die Zahl in eine große Stellenwerttafel (H, Z, E) ein und lesen sie laut. Zum Schluss legt ihr zehn Platten zu einem Tausenderwürfel aufeinander.',
      note: {
        mistake: 'Bei Zahlen mit Null schreiben die Kinder, was sie hören: „vierhundertsechs“ wird 4006 oder 460. Das deutsche Zahlwort nennt die Einer vor den Zehnern, deshalb vertauschen viele Zehner und Einer (569 statt 596). Bei 5 H + 11 Z bündeln sie nicht weiter und schreiben 511.',
        words: 'Sag: „Bei vierhundertsechs gibt es keinen Zehner. Was schreibst du an die Zehnerstelle?“ Frag: „Wie viele Hunderter, Zehner, Einer?“ Diktiere Zahlwörter langsam; die Kinder schreiben die Ziffern in der Reihenfolge der Stellenwerttafel, erst H, dann Z, dann E.',
        watch: 'Das leichtere Blatt zeigt Zahlen mit Hunderterplatten, Zehnerstangen und Einern, auch mit 0 Zehnern (404), und lässt bündeln (10 H = 1000, 44 Z = 440). Auf dem Blatt für alle schreiben die Kinder Zahlen zu Zahlwörtern, wählen zwischen 909, 99 und 990 und schreiben zwei Zahlwörter. Auf dem schwereren sagen sie, ob eine Zahl Anzahl, Preis, Nummer oder Länge ist, und ordnen Zahlen. Achte bei jedem Diktat auf die Null.',
      },
    },
    '3:compare-4-digit#teach-compare-4-digit': {
      title: 'Tausender-Duell: Zahlen vergleichen',
      objective: 'Die Kinder vergleichen zwei vierstellige Zahlen Stelle für Stelle von links und kreisen das richtige Zeichen ein: größer als, kleiner als oder gleich.',
      routine: 'Zahlen-Duell mit Stellenwertkarten: Zwei Kinder ziehen je vier Ziffernkarten und legen ihre Zahl in eine Stellenwerttafel mit T, H, Z, E an die Tafel. Die Klasse vergleicht von links: Wer hat mehr Tausender? Sind die Tausender gleich, kommen die Hunderter dran. Das Kind mit der größeren Zahl bekommt einen Punkt, du schreibst das Zeichen dazwischen.',
      note: {
        mistake: 'Die Kinder vergleichen die letzte Ziffer oder die Ziffernsumme statt von links. Sie kreisen das Zeichen verkehrt herum ein, weil sie vergessen, dass die Spitze zur kleineren Zahl zeigt. Bei gleichen Zahlen suchen sie trotzdem eine größere.',
        words: 'Sag: „Wir fangen bei der größten Stelle an, ganz links.“ Frag: „Wie viele Tausender hat jede Zahl? Sind sie gleich? Dann schau auf die Hunderter.“ Zum Zeichen: „Die offene Seite zeigt zur größeren Zahl.“',
        watch: 'Das Blatt hat Zahlenpaare zwischen 1000 und 9999, darunter auch gleiche Zahlen und Paare mit derselben Tausenderziffer, bei denen die Kinder weiter rechts entscheiden müssen. Das liegt über dem Zahlenraum bis 1000: Gib das Blatt als Ausblick für Kinder, die bis 1000 sicher vergleichen, und lege die Stellenwerttafel mit T daneben.',
      },
    },
    '3:clever-calculating#rechenwege-vergleichen-geschickt-rechnen-fehler': {
      title: 'Rechenwege vergleichen, geschickt rechnen, Fehler finden',
      objective: 'Die Kinder rechnen eine Plusaufgabe bis 1000 schrittweise, stellenweise und mit Hilfsaufgabe, benennen Rechenwege, finden den falschen Schritt in einer Rechnung und rechnen geschickt durch gegensinniges und gleichsinniges Verändern.',
      routine: 'Rechenkonferenz: Du schreibst 389 + 316 an die Tafel. Jedes Kind rechnet zwei Minuten auf seinem Weg. Drei Kinder schreiben ihren Weg an: schrittweise, stellenweise, mit Hilfsaufgabe (389 + 320 − 4). Die Klasse vergleicht: Welcher Weg ist hier am geschicktesten? Dann nennst du eine neue Aufgabe, 499 + 212, und die Klasse sucht den schnellsten Weg.',
      note: {
        mistake: 'Beim stellenweisen Rechnen vergessen die Kinder, die Teilergebnisse zusammenzuzählen, oder sie addieren 15 Einer als 15 Hunderter. Bei der Hilfsaufgabe korrigieren sie in die falsche Richtung: 389 + 320 ist 4 zu viel, sie rechnen aber 4 dazu. Beim gleichsinnigen Verändern ändern sie nur eine Zahl.',
        words: 'Frag: „Welchen Weg hast du gewählt? Warum passt er zu dieser Aufgabe?“ Bei der Hilfsaufgabe: „Hast du zu viel oder zu wenig gerechnet? Was musst du also tun?“ Beim Verändern: „Bei Plus: Was ich der einen Zahl gebe, nehme ich der anderen weg. Bei Minus: Beide Zahlen ändern sich gleich.“',
        watch: 'Auf dem leichteren Blatt rechnen die Kinder 389 + 316 auf drei Wegen und benennen drei fertige Rechenwege. Auf dem Blatt für alle hat jede Rechnung einen falschen Schritt, den sie ankreuzen und verbessern, dann rechnen sie zwei Minusaufgaben auf ihrem Weg. Auf dem schwereren verändern sie gegensinnig und gleichsinnig und erklären, warum 298 + 141 genauso viel ist wie 300 + 139. Es gibt nicht den einen richtigen Weg.',
      },
    },
    '3:choose-method-exact-or-estimate#genau-oder-ungefaehr-kopf-oder': {
      title: 'Genau oder ungefähr? Kopf oder schriftlich?',
      objective: 'Die Kinder entscheiden, ob eine Frage ein genaues Ergebnis braucht oder ob ungefähr reicht, und wählen bei genauen Aufgaben einen passenden Weg: im Kopf, halbschriftlich oder schriftlich. Auf dem schwereren Blatt überschlagen sie, ob das Geld reicht.',
      routine: 'Ecken-Spiel: Eine Ecke des Raums heißt „genau“, die andere „ungefähr“. Du liest Fragen vor: „Wie viele Stühle brauchen wir für den Stuhlkreis?“ „Wie viele Menschen waren beim Stadtfest?“ „Wie viel Wechselgeld bekommst du?“ Die Kinder gehen in eine Ecke und begründen. Dann schreibst du 400 + 150 und 529 + 377 an: Wer rechnet im Kopf, wer schriftlich?',
      note: {
        mistake: 'Die Kinder meinen, in Mathe müsse immer genau gerechnet werden, und wählen bei Stadion und Baum „genau“. Andere halten ungefähr für bequemer und wählen es auch beim Wechselgeld. Bei der Wegwahl rechnen sie jede Aufgabe schriftlich, auch 200 + 250, und verrechnen sich bei 800 − 98.',
        words: 'Frag: „Was passiert, wenn du dich hier um ein paar verschätzt? Ist das schlimm?“ Beim Weg: „Schau dir die Zahlen an. Sind es glatte Hunderter? Liegt eine Zahl nah an einem Hunderter?“ Beim Geld: „Runde jeden Preis auf den nächsten ganzen Euro auf. Reicht es dann noch, reicht es sicher.“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder bei acht Fragen „genau“ oder „ungefähr reicht“ ein. Auf dem Blatt für alle wählen sie bei acht Aufgaben ihren Weg und rechnen genau; der Weg ist frei, geschickt sind glatte Hunderter im Kopf und 98 mit Hilfsaufgabe. Auf dem schwereren prüfen die Kinder bei fünf Einkäufen, ob 20, 25 oder 30 € für drei Dinge reichen, und rechnen den Unterschied in Euro und Cent aus. Sprecht über die Wahl, nicht nur über das Ergebnis.',
      },
    },
    '3:column-regrouping#schriftlich-addieren-schritte-erklaeren-und': {
      title: 'Schriftlich addieren: Schritte erklären und prüfen',
      objective: 'Die Kinder addieren schriftlich mit Übertrag, erklären, was die kleine 1 bedeutet, bringen die Rechenschritte in die richtige Reihenfolge, finden einen vergessenen Übertrag und machen die Probe mit der Umkehraufgabe.',
      routine: 'Stellenwerttafel mit Dienes-Material: Zwei Gruppen legen 427 und 279 in eine große Tafel (H, Z, E). Ihr schiebt die Einer zusammen: 16 Einer. Ein Kind tauscht zehn davon gegen eine Zehnerstange und legt sie zu den Zehnern; an der Tafel erscheint die kleine 1. Genauso bei den Zehnern. Die Klasse spricht mit: „7 plus 9 gleich 16, schreibe 6, übertrage 1.“',
      note: {
        mistake: 'Die Kinder vergessen den Übertrag oder schreiben ihn hin und zählen ihn nicht mit. Andere beginnen links bei den Hundertern. Bei der Frage nach der kleinen 1 kreuzen manche an, man habe sich verrechnet. Bei der Probe rechnen sie wieder plus statt minus.',
        words: 'Sag: „Wir fangen immer rechts bei den Einern an.“ Frag: „Was bedeutet die kleine 1? Zehn Einer sind ein Zehner, wohin gehört er?“ Lass leise mitsprechen. Bei der Probe: „Ergebnis minus die zweite Zahl. Kommt die erste Zahl heraus, stimmt es.“',
        watch: 'Auf dem leichteren Blatt rechnen die Kinder vier Aufgaben mit einem Übertrag und kreuzen an, was die kleine 1 bedeutet. Auf dem Blatt für alle ordnen sie die drei Schritte von 427 + 279, finden unter drei Rechnungen die mit vergessenem Übertrag und rechnen zwei Aufgaben. Auf dem schwereren rechnen sie mit Probe und prüfen vier fertige Ergebnisse; zwei davon stimmen nicht. Der Übertrag wird nicht bewertet, aber er muss da stehen.',
      },
    },
    '3:two-step-word-problems#teach-two-step-word-problems': {
      title: 'Sachaufgaben mit zwei Schritten',
      objective: 'Die Kinder lösen Sachaufgaben, die zwei Rechenschritte brauchen: plus und minus bis 1000 und Aufgaben mit Mal und Geteilt. Sie rechnen zuerst den ersten Schritt, dann den zweiten, und schreiben das Ergebnis.',
      routine: 'Geschichte in zwei Bildern: Du erzählst: „Im Laden sind 480 Ballons. Ein Lastwagen bringt 310 dazu. Dann verkauft der Laden 200.“ Zwei Kinder malen an die Tafel je ein Bild: was zuerst passiert, was danach. Die Klasse schreibt unter jedes Bild eine Rechnung, das Ergebnis des ersten Bildes wandert als Startzahl ins zweite. Dann fragst du: „Was wissen wir nach dem ersten Schritt?“',
      note: {
        mistake: 'Die Kinder rechnen nur einen Schritt und schreiben dieses Zwischenergebnis als Antwort. Andere nehmen im zweiten Schritt wieder die Startzahl statt des Zwischenergebnisses. Bei Mal und Geteilt verwechseln sie die Reihenfolge: Sie teilen, bevor sie zusammengezählt haben.',
        words: 'Frag: „Was passiert zuerst? Was passiert danach?“ Sag: „Das Ergebnis des ersten Schritts ist der Anfang des zweiten.“ Nach dem Rechnen: „Lies die Frage noch einmal. Hast du wirklich das ausgerechnet, wonach gefragt ist?“',
        watch: 'Es gibt zwei Blätter. Sachaufgaben bis 1000: Das leichtere hat zwei Geschichten mit vorgegebenen Schritten a) und b), das Blatt für alle drei, das schwerere drei Geschichten ohne vorgegebene Schritte. Malnehmen und Teilen: Das leichtere beginnt mit einer Malaufgabe und rechnet dann plus oder minus, das Blatt für alle hat auch Teilen, das schwerere wieder ohne Schritte. Wer die Schritte noch braucht, schreibt sie selbst als a) und b) auf.',
      },
    },
    '3:divisibility-rules#teilbar-durch-2-5-10': {
      title: 'Teilbar durch 2, 5, 10 und 3?',
      objective: 'Die Kinder entscheiden an der Endziffer, ob eine Zahl durch 2, 5 oder 10 teilbar ist, prüfen Sätze über Teilbarkeit und bilden auf dem schwereren Blatt die Quersumme, um die Teilbarkeit durch 3 zu prüfen.',
      routine: 'Hundertertafel-Detektive: Jedes Paar hat eine Hundertertafel und drei Farben. Sie färben alle Zahlen, die in der Zweierreihe vorkommen, dann die der Fünferreihe, dann die der Zehnerreihe. Die Klasse sammelt: Auf welche Ziffern enden die gefärbten Zahlen? An der Tafel entsteht die Regel. Dann prüft ihr sie an Zahlen über 100: Ist 616 durch 2 teilbar?',
      note: {
        mistake: 'Die Kinder schauen auf die erste Ziffer statt auf die letzte: 413 nennen sie gerade, weil vorn eine 4 steht, oder sie halten 305 wegen der 3 für durch 3 teilbar. Viele glauben, jede gerade Zahl sei auch durch 10 teilbar. Bei der Quersumme multiplizieren manche die Ziffern.',
        words: 'Sag: „Bei 2, 5 und 10 entscheidet nur die letzte Ziffer.“ Frag: „Auf welche Ziffer endet die Zahl? Steht sie in unserer Regel?“ Bei den Sätzen: „Findest du ein Gegenbeispiel? Dann stimmt der Satz nicht.“ Zur Quersumme: „Zähl alle Ziffern zusammen.“',
        watch: 'Auf dem leichteren Blatt prüfen die Kinder zehn Zahlen auf 2 und 10, kreuzen die Endziffern der geraden Zahlen an und prüfen zwei Sätze. Auf dem Blatt für alle kommt die 5 dazu. Auf dem schwereren bilden sie die Quersumme dreistelliger Zahlen und kreuzen unter sieben zweistelligen alle an, die durch 3 teilbar sind. Lass für jeden falschen Satz ein Gegenbeispiel nennen.',
      },
    },
    '3:order-of-operations#punkt-vor-strich': {
      title: 'Punkt vor Strich',
      objective: 'Die Kinder rechnen Malaufgaben vor Plus und Minus und Klammern zuerst. Sie vergleichen Ergebnisse mit und ohne Klammer, prüfen fertige Rechnungen und entscheiden auf dem schwereren Blatt, wo eine Klammer hingehört.',
      routine: 'Zwei Wege an der Tafel: Du schreibst 8 + 7 · 5 an. Die eine Hälfte der Klasse rechnet von links nach rechts, die andere zuerst die Malaufgabe. Zwei Ergebnisse, 75 und 43: Welches stimmt? Du legst dazu acht einzelne Plättchen und sieben Fünferstreifen. Die Kinder zählen nach: 43. Dann zeigst du, wie eine Klammer die Reihenfolge ändert.',
      note: {
        mistake: 'Die Kinder rechnen von links nach rechts, wie sie lesen: 9 + 7 · 4 wird 64. Bei Minus rechnen sie 30 − 3 · 9 als 27 · 9. Die Klammer übersehen sie oder setzen sie bei Aufgaben, die keine brauchen.',
        words: 'Sag: „Punktrechnung vor Strichrechnung: Mal und geteilt kommen zuerst.“ Lass die Kinder die Punktaufgabe zuerst unterstreichen. Frag: „Was rechnest du zuerst? Schreib das Zwischenergebnis darüber.“ Zur Klammer: „Was in der Klammer steht, ist wie ein Paket: Das rechnest du vor allem anderen.“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder zu jeder Aufgabe zuerst das Ergebnis der Malaufgabe, dann das Ergebnis, und kreuzen an, was sie zuerst rechnen. Auf dem Blatt für alle rechnen sie Paare mit und ohne Klammer und prüfen drei fertige Rechnungen. Auf dem schwereren entscheiden sie, ob für ein Ergebnis eine Klammer nötig ist, und entdecken, dass 3 · 9 + 3 · 5 und 3 · (9 + 5) gleich viel ergeben. Lass jede eigene Aufgabe mit beiden Ergebnissen aufschreiben.',
      },
    },
    '3:written-multiplication#schriftlich-multiplizieren': {
      title: 'Schriftlich multiplizieren',
      objective: 'Die Kinder multiplizieren dreistellige Zahlen schriftlich mit einer einstelligen Zahl: erst ohne Übertrag, dann mit einem und mit zwei Überträgen. Vorher überschlagen sie, wie viel es ungefähr ist.',
      routine: 'Malnehmen in der Stellenwerttafel: Ihr legt 132 dreimal mit Hunderterplatten, Zehnerstangen und Einern in eine große Tafel. Erst zählt ihr die Einer zusammen (3 · 2), dann die Zehner (3 · 3), dann die Hunderter (3 · 1). Danach legt ihr 184 · 4: Bei den Einern sind es 16, ein Kind tauscht zehn gegen eine Stange. Das ist der Übertrag.',
      note: {
        mistake: 'Die Kinder multiplizieren nur die Einer und schreiben die anderen Ziffern ab. Den Übertrag multiplizieren sie mit, statt ihn danach dazuzuzählen: Bei 184 · 4 rechnen sie 8 + 1 = 9, dann 9 · 4. Bei Nullen in der Mitte (404 · 2) lassen sie die Stelle aus.',
        words: 'Sag: „Erst malnehmen, dann den Übertrag dazuzählen.“ Lass mitsprechen: „4 mal 4 gleich 16, schreibe 6, merke 1. 4 mal 8 gleich 32, plus 1 gleich 33.“ Frag vor jeder Aufgabe: „Wie viel ist es ungefähr? Passt dein Ergebnis dazu?“',
        watch: 'Das leichtere Blatt hat neun Aufgaben ohne Übertrag, darunter Zahlen mit Null in der Mitte (404 · 2), und drei Überschläge zum Einkreisen. Das Blatt für alle hat neun Aufgaben mit einem Übertrag, das schwerere mit zwei Überträgen; alle Ergebnisse bleiben unter 1000. Der Überschlag rundet die erste Zahl auf Zehner. Ein vergessener Übertrag fällt beim Überschlag oft auf: Lass ihn zuerst machen. Schriftlich multiplizieren steht in vielen Lehrplänen erst in Klasse 4: Gib die Blätter in Klasse 3 nur, wenn eure Klasse das Verfahren schon einführt.',
      },
    },
    '3:division-remainder#passt-das-ergebnis-rest-und': {
      title: 'Passt das Ergebnis? Rest und Aufrunden',
      objective: 'Die Kinder teilen mit Rest und entscheiden an der Sachsituation, was mit dem Rest passiert: Müssen alle mit, braucht man noch ein Boot oder einen Tisch mehr; zählen nur volle Packungen, bleibt der Rest übrig. Auf dem schwereren Blatt prüfen sie fremde Antworten.',
      routine: 'Bootsfahrt im Klassenraum: Vier Stühle sind ein Boot. 23 Kinder sollen über den See, in jedes Boot passen 4. Die Klasse stellt sich in Vierergruppen auf. Fünf volle Boote, drei Kinder bleiben übrig. Frag: „Lassen wir die drei am Ufer?“ Dann packt ihr 23 Eier in Sechserkartons: Wie viele Kartons werden voll?',
      note: {
        mistake: 'Die Kinder schreiben als Antwort immer das Ergebnis ohne Rest: 23 : 4 = 5 Rest 3, also 5 Boote. Andere runden immer auf, auch bei vollen Eierkartons und Tüten. Den Rest schreiben sie manchmal größer als die Zahl, durch die geteilt wird.',
        words: 'Frag: „Was passiert mit dem Rest? Müssen die drei Kinder auch mit?“ Sag: „Erst rechnen, dann fragen: Passt das zur Geschichte?“ Lass skizzieren: „Mal die Boote und setz die Kinder hinein.“ Zum Rest: „Kann der Rest 4 sein, wenn 4 in ein Boot passen?“',
        watch: 'Auf dem leichteren Blatt rechnen die Kinder acht Geteiltaufgaben mit Rest und drei Geschichten: Boote, Tische und Malblöcke. Auf dem Blatt für alle schreiben sie zu vier Geschichten die Rechnung mit Rest, kreisen „eins mehr“ oder „nicht mehr“ ein und antworten. Auf dem schwereren prüfen sie, ob Toms, Noahs, Finns und Emmas Antworten passen, und erfinden eine Aufgabe, bei der man eins mehr braucht.',
      },
    },
    '3:information-in-word-problems#welche-angaben-brauchst-du-sachaufgaben': {
      title: 'Sachaufgaben: Welche Angaben brauchst du?',
      objective: 'Die Kinder finden in Sachaufgaben die Angabe, die nicht gebraucht wird, ergänzen die Angabe, die fehlt, und schätzen bei Fragen ohne genaues Ergebnis mit eigenen sinnvollen Angaben.',
      routine: 'Angaben-Streifen: An der Tafel hängen fünf Satzstreifen: „Eintritt: Kinder 5 €, Erwachsene 9 €.“ „Der Zoo hat 15 Gehege.“ „2 Erwachsene sind dabei.“ „2 Kinder sind dabei.“ „Wie viel Eintritt zahlt die Familie?“ Die Klasse entscheidet, welcher Streifen weg kann, und nimmt ihn ab. Dann nimmst du einen nötigen Streifen weg: Was fehlt jetzt?',
      note: {
        mistake: 'Die Kinder rechnen mit allen Zahlen, die im Text stehen, auch mit den 15 Gehegen. Bei der fehlenden Angabe wählen sie den Satz, der am ehesten nach Rechnen klingt. Beim Schätzen erwarten sie eine genaue Zahl und rechnen 22 · 16 schriftlich aus, statt zu überschlagen.',
        words: 'Frag: „Was will die Frage wissen? Welche Zahlen brauchst du dafür?“ Sag: „Auch der Satz, den man nicht braucht, hat eine Zahl. Prüf, ob sie zur Frage gehört.“ Beim Schätzen: „Ein genaues Ergebnis gibt es hier nicht. Welche Angaben sind sinnvoll?“',
        watch: 'Auf dem leichteren Blatt finden die Kinder bei Zoo, Museum und Kino den überflüssigen Satz und rechnen den Eintritt für die Familie. Auf dem Blatt für alle wählen sie die fehlende Angabe und rechnen, dann schätzen sie mit gegebenen Angaben (etwa 22 Kinder in 16 Klassen). Auf dem schwereren schreiben sie zwei eigene Fragen zum Zoo und schätzen, wie viele Schritte sie an einem Schultag gehen. Bewerte beim Schätzen, ob Angaben und Rechnung sinnvoll sind.',
      },
    },
    '3:word-problems-with-sketch#sachaufgaben-mit-skizze-loesen': {
      title: 'Sachaufgaben mit Skizze lösen',
      objective: 'Die Kinder lösen Sachaufgaben mit einer Skizze: Umfang beim Zaun, Teilstrecken beim Schulweg, Reihen im Regal. Bei einem geraden Zaun und bei Bäumen am Weg entdecken sie, dass es einen Pfahl mehr gibt als Abstände; rund um einen Garten oder ein Beet sind es gleich viele.',
      routine: 'Zaun auf dem Boden: Ihr legt mit einem Seil eine Strecke von 12 Schritten in den Flur. Alle zwei Schritte stellt ein Kind einen Kegel hin, auch am Anfang und am Ende. Vorher schätzt die Klasse: Wie viele Kegel? Die meisten sagen sechs. Dann wird gezählt: sieben. An der Tafel zeichnet ein Kind die Skizze mit Strichen und Punkten.',
      note: {
        mistake: 'Die Kinder teilen die Länge durch den Abstand und vergessen den Pfahl am Anfang. Beim Zaun rund um den Garten zählen sie nur zwei Seiten. Bei Bäumen auf beiden Seiten des Weges zählen sie nur eine Seite. Manche malen ein schönes Bild statt einer Skizze und vergessen das Rechnen.',
        words: 'Sag: „Eine Skizze ist kein schönes Bild. Striche, Punkte und Zahlen reichen.“ Frag: „Wie viele Abstände sind es? Wie viele Pfähle? Steht auch am Anfang einer?“ Beim Zaun: „Fahr mit dem Finger einmal rundherum. Wie viele Seiten hat der Garten?“',
        watch: 'Auf dem leichteren Blatt rechnen die Kinder mit fertigen Skizzen (Zaun um einen Garten, 6 m lang und 4 m breit, und ein Schulweg in zwei Teilen) und zeichnen eine Skizze zum Bücherregal. Auf dem Blatt für alle zählen sie Pfähle und Bäume, auch am Anfang und am Ende. Auf dem schwereren zeichnen sie selbst: Blumen rund um ein quadratisches Beet, an den Ecken nur eine, und Bäume auf beiden Seiten eines Weges. Lass die Skizzen vergleichen.',
      },
    },
    '3:timetables#fahrplan-lesen-abfahrt-ankunft-und': {
      title: 'Fahrplan lesen: Abfahrt, Ankunft und Fahrzeit',
      objective: 'Die Kinder lesen einen Busfahrplan, schreiben Abfahrts- und Ankunftszeiten, rechnen Fahrzeiten und Wartezeiten und finden den Bus, der rechtzeitig ankommt. Auf dem schwereren Blatt verbinden sie Zeit und Weg.',
      routine: 'Echter Fahrplan: Du bringst den Aushang der Bushaltestelle vor der Schule mit oder projizierst ihn. Die Kinder suchen die Abfahrtszeiten der Haltestelle und lesen sie vor. Dann fragst du: „Wir wollen um 9.30 Uhr am Rathaus sein. Welchen Bus nehmen wir?“ Die Klasse rechnet am Zeitstrahl an der Tafel, wie lange die Fahrt dauert.',
      note: {
        mistake: 'Die Kinder lesen in der falschen Spalte oder Zeile, weil sie mit dem Finger nicht bei einem Bus bleiben. Bei Fahrzeiten rechnen sie über die volle Stunde wie mit Hundertern: Von 7:50 bis 8:14 sind es für sie 64 Minuten. Beim rechtzeitigen Bus wählen sie den, der am nächsten an der Zeit liegt, auch wenn er zu spät kommt.',
        words: 'Sag: „Ein Finger bleibt in der Spalte des Busses, der andere wandert zur Haltestelle.“ Frag bei Fahrzeiten: „Wie viele Minuten bis zur vollen Stunde? Und wie viele danach?“ Beim Anschluss: „Muss der Bus vor oder nach 8.02 Uhr ankommen?“ Im Fahrplan steht 7:35, wir schreiben 7.35 Uhr.',
        watch: 'Auf dem leichteren Blatt lesen die Kinder Abfahrt und Ankunft ab und rechnen zwei Fahrzeiten; alle Busse fahren im Abstand von 30 Minuten. Auf dem Blatt für alle rechnen sie Fahrzeit, Abstand zwischen zwei Bussen und Wartezeit und wählen den letzten Bus, der rechtzeitig ankommt. Auf dem schwereren rechnen sie dazu, wie weit ein Radfahrer mit 200 m in jeder Minute kommt und wie lange er für 1000 m braucht. Nutze, wenn möglich, den Fahrplan eurer Haltestelle.',
      },
    },
    '3:convert-and-order-quantities#groessen-umwandeln-und-ordnen-auch': {
      title: 'Größen umwandeln und ordnen: auch Halbe und Viertel',
      objective: 'Die Kinder wandeln Längen, Gewichte und Zeitspannen in eine Einheit um, auch halbe, Viertel und Dreiviertel, ordnen Größen der Größe nach und vergleichen mit <, > oder =.',
      routine: 'Größen-Wäscheleine: Quer durch den Raum hängt eine Leine. Die Kinder bekommen Karten: „1 m 30 cm“, „73 cm“, „2 m“, „ein halber Meter“, „177 cm“. Sie hängen die Karten der Größe nach auf und begründen jede Stelle. Ein Zollstock hilft beim Prüfen. Danach kommen Gewichte dran, mit einer Packung Mehl (1 kg) und einem Päckchen Butter (250 g) in der Hand.',
      note: {
        mistake: 'Die Kinder schreiben 3 m 5 cm als 35 cm, weil sie die Zahlen aneinanderhängen. Bei der Zeit rechnen sie mit 100 statt mit 60: 1 h 40 min werden 140 min. Beim Ordnen vergleichen sie nur die Zahlen ohne Einheit, sodass 177 cm größer wirkt als 2 m.',
        words: 'Sag: „Vergleichen kannst du nur in derselben Einheit.“ Frag: „Wie viele Zentimeter hat 1 Meter? Und 3 Meter? Wie viele kommen dazu?“ Bei der Zeit: „Eine Stunde hat 60 Minuten, nicht 100.“ Bei Halben und Vierteln: „Ein Viertelkilogramm ist ein Viertel von 1000 Gramm.“',
        watch: 'Das leichtere Blatt übt Längen (1 m = 100 cm, 1 km = 1000 m), das Blatt für alle Gewichte (1 kg = 1000 g, Viertel- und Dreiviertelkilogramm), das schwerere Zeit (1 min = 60 s, 1 h = 60 min, Viertel- und Dreiviertelstunde). Jedes Blatt hat dieselben drei Teile: umwandeln, zwei Reihen ordnen, vier Vergleiche mit <, > oder =. Achte besonders auf Größen mit Null wie 3 m 5 cm.',
      },
    },
    '3:symmetry#spiegelbild-zeichnen-auch-mit-abstand': {
      title: 'Spiegelbild zeichnen: auch mit Abstand zur Achse',
      objective: 'Die Kinder zeichnen Spiegelbilder auf Karopapier: an einer senkrechten Achse, mit Abstand zur Achse und auf dem schwereren Blatt an einer waagerechten Achse. Sie erkennen richtige und falsche Spiegelbilder.',
      routine: 'Klecksbild und Spiegel: Jedes Kind tropft etwas Farbe auf eine Hälfte eines gefalteten Blattes und klappt zu. Am Klappbild zeigt die Faltlinie die Spiegelachse. Dann legst du an der Tafel eine Figur aus Magnetplättchen mit zwei Kästchen Abstand zur Achse. Ein Kind hält einen Spiegel auf die Achse, ein anderes legt das Spiegelbild nach.',
      note: {
        mistake: 'Die Kinder verschieben die Figur auf die andere Seite, statt sie umzuklappen. Liegt die Figur nicht an der Achse, setzen sie das Spiegelbild trotzdem direkt an die Achse. An der waagerechten Achse klappen sie zur Seite statt nach unten.',
        words: 'Sag: „Spiegeln heißt umklappen.“ Frag bei jedem Eckpunkt: „Wie viele Kästchen ist er von der Achse entfernt? Genauso weit liegt er auf der anderen Seite.“ Lass Punkt für Punkt zählen und erst dann verbinden. Prüfen: „Halte den Taschenspiegel auf die Achse.“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei drei Figuren das richtige Spiegelbild an und zeichnen eines, das an der Achse liegt. Auf dem Blatt für alle zeichnen sie zwei Spiegelbilder mit Abstand zur Achse und wählen zweimal das richtige Bild. Auf dem schwereren spiegeln sie an der waagerechten Achse und entscheiden bei drei Bildern, ob sie richtig sind. Halte Taschenspiegel bereit.',
      },
    },
    '3:chance-more-likely#ziehen-aus-zwei-saeckchen-strichliste': {
      title: 'Ziehen aus zwei Säckchen: Strichliste und Vergleich',
      objective: 'Die Kinder entscheiden, aus welchem Säckchen man eher eine rote Kugel zieht, und sagen, ob ein Ereignis sicher, möglich oder unmöglich ist. Auf dem schwereren Blatt lesen sie aus einer Strichliste, aus welchem Säckchen gezogen wurde, und ziehen selbst 20-mal.',
      routine: 'Zieh-Versuch: Zwei Stoffsäckchen, A mit 2 roten und 3 blauen Kugeln, B mit 3 roten und 2 blauen. Die Klasse tippt: Aus welchem ziehen wir eher Rot? Jedes Paar zieht 10-mal ohne hinzusehen aus einem Säckchen, legt die Kugel jedes Mal zurück und macht eine Strichliste. An der Tafel zählt ihr alle Striche zusammen und vergleicht.',
      note: {
        mistake: 'Die Kinder wählen das Säckchen mit mehr roten Kugeln, auch wenn darin noch mehr blaue sind. Nach einem Zug, der anders ausging, halten sie ihre Vermutung für falsch. „Möglich“ und „sicher“ verwechseln sie: Rot ist für sie sicher, wenn viele rote Kugeln drin sind.',
        words: 'Frag: „Wie viele rote und wie viele andere Kugeln sind darin?“ Sag: „Eher heißt nicht immer. Erst viele Züge zeigen, was wahrscheinlich ist.“ Zu sicher und möglich: „Sicher ist es nur, wenn nichts anderes herauskommen kann.“',
        watch: 'Auf dem leichteren Blatt vergleichen die Kinder Säckchen, die man ohne Brüche entscheiden kann (mehr rote und nicht mehr blaue, oder genau gleich), und kreisen bei drei Sätzen sicher, möglich oder unmöglich ein. Das Blatt für alle hat andere Säckchen und zwei Säckchen mit Sätzen. Auf dem schwereren lesen sie aus zwei Strichlisten, aus welchem Säckchen Ben gezogen hat, ziehen selbst 20-mal aus einem Säckchen mit 4 roten Kugeln und einer blauen und sagen vorher, was sie erwarten. Die Kugel kommt nach jedem Zug zurück ins Säckchen. Jedes eigene Ergebnis zählt.',
      },
    },
    '3:count-all-possibilities#alle-spielpaarungen-alle-codes': {
      title: 'Alle Spielpaarungen, alle Codes',
      objective: 'Die Kinder finden systematisch alle Spielpaarungen eines Turniers und alle Codes aus vorgegebenen Ziffern, mit und ohne Wiederholung. Sie unterscheiden, wann die Reihenfolge zählt (Codes) und wann nicht (Spiele, zwei Eissorten).',
      routine: 'Tischtennis-Turnier: Vier Kinder stehen vorn. Jedes soll einmal gegen jedes andere spielen. Ein Kind gibt jedem Gegner die Hand, und du schreibst die Paarung an. Dann das nächste Kind, aber nur noch mit denen, die es noch nicht begrüßt hat. Die Klasse zählt: 3 + 2 + 1 Spiele. Danach legt ihr mit Ziffernkarten 1, 2, 3 alle Codes aus zwei Ziffern.',
      note: {
        mistake: 'Die Kinder zählen „Ella gegen Lea“ und „Lea gegen Ella“ als zwei Spiele. Bei Codes machen sie es umgekehrt und vergessen, dass 12 und 21 verschieden sind. Sie probieren ungeordnet und vergessen Möglichkeiten, oder sie schreiben bei „jede nur einmal“ auch 11.',
        words: 'Frag: „Ist Ella gegen Lea etwas anderes als Lea gegen Ella? Und ist 12 dasselbe wie 21?“ Sag: „Geh der Reihe nach: Erst alle Codes mit 1 vorne, dann alle mit 2 vorne.“ Lass am Ende prüfen: „Kommt etwas doppelt vor? Fehlt etwas?“',
        watch: 'Das leichtere Blatt hat ein Turnier mit vier Kindern und zweistellige Codes aus 1, 2 und 3, einmal ohne und einmal mit Wiederholung. Auf dem Blatt für alle zeichnen die Kinder ein Baumdiagramm oder schreiben auf: 4 T-Shirts und 3 Hosen, zwei Eissorten aus vier, dreistellige Codes aus 1 und 2. Das schwerere hat ein Turnier mit fünf Mannschaften und dreistellige Codes aus vier Ziffern. Lob die Ordnung, nicht nur die Zahl.',
      },
    },
    // ---------------------------------------------------------------- Vorschule
    'K:measure-fair#richtig-gemessen-fair-messen-mit': {
      title: 'Richtig gemessen? Fair messen mit Klötzen',
      objective: 'Die Kinder lernen die drei Regeln des fairen Messens: am Anfang anfangen, keine Lücken, nichts übereinander. Sie erkennen, wo richtig gemessen wurde, zählen, wie viele Klötze lang ein Stab ist, und messen auf dem schwereren Blatt mit Händen oder Füßen.',
      routine: 'Mess-Streit mit Bauklötzen: Zwei Kuscheltiere messen denselben Stab. Das eine legt die Klötze mit Lücken und kommt auf vier, das andere legt sie übereinander und kommt auf sechs. Die Kinder sehen zu: Wie kann derselbe Stab verschieden lang sein? Gemeinsam messt ihr richtig und malt die drei Regeln auf ein Plakat.',
      note: {
        mistake: 'Die Kinder kreuzen das Bild an, auf dem die meisten Klötze liegen, oder das ordentlichste. Den versetzten Anfang bemerken viele nicht. Beim Zählen zählen sie einen Klotz doppelt oder zählen über das Ende des Stabes hinaus.',
        words: 'Sag: „Fair messen heißt: am Anfang anfangen, keine Lücken, nichts übereinander.“ Frag bei jedem Bild: „Fängt der erste Klotz genau am Anfang an? Gibt es eine Lücke?“ Beim Zählen: „Tipp jeden Klotz einmal an.“ Du liest jede Aufgabe vor.',
        watch: 'Das leichtere Blatt hat zwei Reihen mit je drei Stäben, auf denen einmal richtig gemessen wurde, und vier Stäbe zum Zählen bis 5. Auf dem Blatt für alle kommen auch Lücken als Fehler vor, die Stäbe sind bis 7 Klötze lang. Das schwerere hat dazu eine Messtabelle: Tisch, Teppich und Tür erst schätzen, dann mit Händen oder Füßen messen. Jede Schätzung zählt. Die Kinder sagen die Zahl; wer sie noch nicht schreiben kann, kreist ein oder diktiert dir.',
      },
    },
    '1:measure-length-units#teach-measure-length-units': {
      title: 'Kästchen für Kästchen: Längen messen und ordnen',
      objective: 'Die Kinder messen die Länge eines Bildes mit den Kästchen, auf denen es liegt, sagen die Zahl und ordnen drei Dinge vom kürzesten zum längsten.',
      routine: 'Mess-Straße auf dem Boden: Ihr legt mit gleich großen Teppichfliesen oder Bierdeckeln eine Reihe. Darauf legt ein Kind ein Spielzeugauto, einen Holzzug und ein Seil, jedes am Anfang der Reihe. Die Kinder zählen, wie viele Fliesen jedes Ding bedeckt. Dann stellen sich drei Kinder mit den Dingen der Länge nach auf: kurz, länger, am längsten.',
      note: {
        mistake: 'Die Kinder schauen, welches Ding im echten Leben größer ist (ein Flugzeug ist größer als ein Auto), statt die Kästchen auf dem Blatt zu zählen. Beim Ordnen geben sie dem längsten die 1. Manche zählen auch das Kästchen mit, in dem das Bild nur ein bisschen hineinragt.',
        words: 'Sag: „Wir messen das Bild, nicht das echte Ding.“ Frag: „Wie viele Kästchen liegen unter dem Bild? Tipp jedes einmal an.“ Beim Ordnen: „Die 1 bekommt das kürzeste, die 3 das längste.“ Du liest die Aufgabe vor.',
        watch: 'Es gibt zwei Blätter. Würfel für Würfel: Auf dem leichteren Blatt liegen drei Bilder auf 2 bis 5 Kästchen, auf dem Blatt für alle auf 3 bis 8, auf dem schwereren vier Bilder auf bis zu 9 Kästchen. Von kurz nach lang: Drei Bilder werden gemessen und von 1 bis 3 nummeriert; auf dem schwereren Blatt unterscheiden sie sich nur um ein Kästchen. Die Kinder sagen die Zahl; wer mag, schreibt die Ziffer, sonst schreibst du sie. Achte darauf, wer am Anfang anfängt und keine Lücke lässt, wie in der Stunde zum fairen Messen.',
      },
    },
    'K:numbers-around-us#zahlen-detektive-wo-stehen-zahlen': {
      title: 'Zahlen-Detektive: Wo stehen Zahlen?',
      objective: 'Die Kinder finden Zahlen im Alltag: auf der Uhr, dem Kalender, an Häusern, Bussen und Preisschildern. Sie kreuzen jedes Bild mit einer Zahl an, lesen kleine Zahlen und sagen, wozu die Zahl da ist.',
      routine: 'Zahlen-Rundgang: Mit Lupen aus Pappe geht die Gruppe durch das Haus und über den Hof. Wo stehen Zahlen? An der Uhr, am Kalender, auf dem Telefon, an der Hausnummer, an der Tür des Gruppenraums. Jedes Kind zeigt eine Zahl, die es entdeckt hat, und ihr überlegt zusammen: „Wozu ist die Zahl da?“ Du machst Fotos für ein Plakat.',
      note: {
        mistake: 'Die Kinder kreuzen auch Bilder ohne Zahl an, etwa eine Banane mit Punkten oder eine Blume mit Blättern, die man zählen kann. Andere halten Buchstaben für Zahlen. Bei der Zahl auf dem Bild kreisen sie eine ähnlich aussehende Zahl ein: 6 und 9 oder 5 und 2.',
        words: 'Frag: „Steht auf dem Bild eine Zahl geschrieben? Zeig sie mir.“ Sag: „Man kann Äpfel zählen, aber auf dem Apfel steht keine Zahl.“ Bei jeder Zahl: „Wozu ist sie da? Die Hausnummer zeigt, wo jemand wohnt.“ Du liest jede Aufgabe vor.',
        watch: 'Das leichtere Blatt hat sechs Bilder, drei davon mit Zahl (Kalenderblatt, Hausnummer, Preisschild), und drei Zahlen bis 9 zum Einkreisen. Das Blatt für alle hat acht Bilder, dazu Uhr und Bus. Auf dem schwereren malt jedes Kind etwas von zu Hause, auf dem eine Zahl steht, und erzählt, wozu sie da ist; jedes Ding mit Zahl zählt. Achte darauf, wer Zahlen von Buchstaben und Mustern unterscheidet.',
      },
    },
    'K:arrow-code-paths#pfeilwege-fuer-die-biene': {
      title: 'Pfeilwege für die Biene',
      objective: 'Die Kinder verfolgen einen Pfeilweg Feld für Feld und kreuzen den Weg an, der die Biene zur Blume bringt. Auf dem Blatt für alle malen sie einen eigenen Pfeilweg, auf dem schwereren zählen sie, wie oft die Biene in jede Richtung geht.',
      routine: 'Biene auf dem Boden: Mit Klebeband legst du ein Raster aus Feldern auf den Teppich. Ein Kind ist die Biene, am Ziel liegt eine Papierblume. Ein anderes Kind legt Pfeilkarten der Reihe nach hin, die Biene geht bei jeder Karte genau ein Feld in Pfeilrichtung. Kommt sie an? Wenn nicht, sucht die Gruppe die falsche Karte und tauscht sie aus.',
      note: {
        mistake: 'Die Kinder schauen nur, ob ein Weg ungefähr in die richtige Richtung zeigt, und gehen ihn nicht Feld für Feld. Sie drehen sich mit der Biene und verwechseln dann links und rechts. Beim eigenen Weg malen sie mehr Pfeile, als sie Felder gehen.',
        words: 'Sag: „Jeder Pfeil ist ein Schritt um ein Feld.“ Frag: „Wo ist die Biene jetzt? Zeig mit dem Finger.“ Die Pfeile gelten so, wie das Blatt liegt: „Pfeil nach oben heißt zum oberen Rand.“ Bei der Zählkarte: „Wie oft geht sie nach links? Zähl die Pfeile.“',
        watch: 'Auf dem leichteren Blatt wählen die Kinder dreimal unter drei Pfeilwegen aus drei oder vier Pfeilen. Das Blatt für alle hat längere Wege mit fünf Pfeilen und ein leeres Feld für einen eigenen Weg; jeder Weg, der ankommt, zählt. Auf dem schwereren haben die Wege sechs oder sieben Pfeile, und die Kinder kreuzen die Karte an, die sagt, wie oft die Biene in jede Richtung geht. Lass mit dem Finger mitgehen.',
      },
    },
    'K:patterns#muster-detektive-zaun-fliesen-und': {
      title: 'Muster-Detektive: Zaun, Fliesen und Pullover',
      objective: 'Die Kinder erkennen Muster an Dingen aus dem Alltag (Zaun, Fliesen, Pullover, Kette), finden heraus, was sich wiederholt, und kreuzen an, was in das leere Feld kommt. Auf dem schwereren Blatt malen sie die Kette weiter.',
      routine: 'Muster-Suche und Perlenkette: Die Gruppe sucht Muster im Haus: am Zaun, an den Fliesen im Waschraum, an einem Pullover. Jedes Kind spricht sein Muster laut: „Hell, dunkel, hell, dunkel.“ Dann fädelt jedes Kind eine Kette aus großen und kleinen Perlen nach einem Muster, das du vorgibst, und das Nachbarkind setzt sie fort.',
      note: {
        mistake: 'Die Kinder schauen nur auf das letzte Teil vor dem leeren Feld und wählen dasselbe noch einmal. Bei Mustern wie rot, rot, blau erkennen sie nur den Wechsel und setzen rot, blau fort. Manche achten nur auf die Farbe und übersehen das Zeichen oder die Form.',
        words: 'Sag: „Sprich das Muster laut: groß, klein, klein, groß, klein, klein.“ Frag: „Welcher Teil kommt immer wieder? Zeig ihn mir.“ Bei den Teilen: „Schau auf Farbe und Zeichen: Hat die Fliese einen Punkt oder ein Kreuz?“ Du liest jede Aufgabe vor.',
        watch: 'Jedes Blatt hat Muster an Pullover, Zaun, Fliesen und Perlenkette mit je drei Teilen zur Wahl. Auf dem leichteren bestehen die Muster aus zwei verschiedenen Teilen (hell, dunkel oder groß, klein, klein), auf dem Blatt für alle kommen Muster aus drei verschiedenen Teilen dazu. Das schwerere hat längere Muster und zum Schluss eine Kette, an die die Kinder zwei Teile in Form und Farbe malen. Die Teile unterscheiden sich in Form oder Zeichen, nicht nur in der Farbe.',
      },
    },
    'K:tally-marks#wuerfeln-und-striche-machen': {
      title: 'Würfeln und Striche machen',
      objective: 'Die Kinder lesen eine Strichliste, kreisen ein, wie oft jede Farbe oder Zahl gewürfelt wurde, und finden, was am häufigsten kam. Dann würfeln sie selbst und machen für jeden Wurf einen Strich.',
      routine: 'Würfelrunde am Tisch: Die Kleingruppe würfelt reihum mit einem großen Farbwürfel. Nach jedem Wurf macht das Kind einen Strich auf einem großen Papier bei der Farbe. Beim fünften Strich zeigst du den Fünferbund: vier Striche und einer quer. Nach zehn Würfen zählt ihr: Welche Farbe kam am häufigsten? Würfelt ihr noch einmal, kommt es oft anders.',
      note: {
        mistake: 'Die Kinder zählen den Querstrich nicht mit oder zählen ihn doppelt. Beim eigenen Würfeln vergessen sie einen Strich oder machen zwei für einen Wurf. Viele glauben, die Farbe, die sie am liebsten mögen, komme öfter.',
        words: 'Sag: „Ein Wurf, ein Strich.“ Beim Lesen: „Vier Striche und einer quer sind fünf. Zähl weiter: sechs, sieben.“ Frag: „Welche Farbe hat die meisten Striche?“ Nach dem Würfeln: „Kommt bei allen dieselbe Farbe am häufigsten? Nein, bei jedem eine andere. Das ist Zufall.“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder Lenas Liste mit dem Farbwürfel (bis 5 Striche) und würfeln 10-mal. Auf dem Blatt für alle hat Lena mit einem Zahlenwürfel gewürfelt, die Kinder würfeln 20-mal und malen die Zahl an, die am häufigsten kam. Auf dem schwereren würfeln sie zwei Runden mit je 20 Würfen und vergleichen. Jede eigene Liste zählt. Sammle die Listen der Gruppe: Zusammen kommen alle Zahlen ähnlich oft.',
      },
    },
    // ---------------------------------------------------------------- Klasse 2: neue Einheit de2-zeit-geld-umwandeln
    '1:units-give-different-numbers': {
      title: 'Körpermaße: Warum verschiedene Zahlen?',
      objective: 'Die Kinder erklären, warum zwei Kinder beim Messen mit Spanne, Fuß oder Schritt verschiedene Zahlen bekommen: Wer den größeren Körperteil hat, zählt weniger. Sie nennen Vorteile und Nachteile von Körpermaßen und sehen, warum es Meter und Zentimeter gibt.',
      routine: 'Tisch-Messen mit zwei Händen: Du misst den Lehrertisch mit deiner Spanne, ein Kind mit seiner. Die Klasse zählt laut mit, du schreibst beide Zahlen an die Tafel. Warum sind sie verschieden? Dann messen zwei Kinder den Flur mit Schritten. Zum Schluss legt ihr einen Zollstock an: Er zeigt für alle dieselbe Zahl.',
      note: {
        mistake: 'Die Kinder denken, wer mehr zählt, habe die größere Hand, weil mehr nach groß klingt. Andere halten die andere Zahl für einen Zählfehler. Beim Vergleich von Fuß und Hand meinen sie, mit dem Fuß messe man immer mehr.',
        words: 'Frag: „Wenn deine Hand größer ist, passt sie öfter oder seltener auf den Tisch?“ Sag: „Großer Körperteil, kleine Zahl. Kleiner Körperteil, große Zahl.“ Zum Vorteil: „Wann reicht ungefähr? Wann muss es genau sein, zum Beispiel beim Regal?“',
        watch: 'Das leichtere Blatt hat drei Messungen mit Spanne, Fuß und Schritt, eine Frage, wer mehr zählt, und drei Gründe für die verschiedenen Zahlen. Das Blatt für alle hat zwei Messungen, die Gründe und vier Sätze: Vorteil oder Nachteil? Auf dem schwereren messen die Kinder selbst Tisch, Tafel und Klassenzimmer und vergleichen mit einem anderen Kind. Lass zwei Kinder mit sehr verschieden großen Händen messen.',
      },
    },
    '2:benchmark-quantities': {
      title: 'Kann das stimmen? Preise, Zeiten und Längen',
      objective: 'Die Kinder schätzen mit Stützpunkten aus dem Alltag: was etwas ungefähr kostet, wie lange etwas dauert und wie lang etwas ist. Sie entscheiden, ob eine Angabe stimmen kann, und messen Zeiten mit der Uhr.',
      routine: 'Stützpunkt-Plakat: Ihr legt Dinge mit Preis auf den Tisch (eine Brezel, ein Apfel, ein Kinderbuch, Werbeprospekte), dazu eine Uhr und einen Meterstab. Die Kinder schätzen: Kostet das Buch 10 € oder 100 €? Ist die Tür 2 m oder 20 m hoch? Ihr prüft mit dem Prospekt und dem Meterstab und klebt jeden Stützpunkt auf ein Plakat.',
      note: {
        mistake: 'Die Kinder kennen viele Preise nicht und wählen die Zahl, die ihnen gefällt, oder verwechseln Cent und Euro: Ein Apfel kostet dann 50 €. Bei Zeiten verwechseln sie Minuten und Stunden. Beim Schätzen mit der Uhr wollen sie eine richtige Schätzung haben.',
        words: 'Frag: „Was kennst du, das ungefähr so viel kostet? Was kostet eine Brezel?“ Sag: „Die anderen Zahlen sind viel größer oder viel kleiner: Das wäre viel zu teuer oder viel zu billig.“ Beim Schätzen: „Jede Schätzung ist erlaubt. Danach messen wir.“',
        watch: 'Das leichtere Blatt fragt Preise ab (Erdbeeren, Spielzeugauto, Buch, Schuhe, Obst, Milch); die Preise sind Richtwerte. Das Blatt für alle fragt Zeiten ab (ein Jahr, die Sommerferien, eine Schulstunde, eine Nacht, ein Fußballspiel) und lässt drei Dinge schätzen und mit der Uhr messen. Das schwerere fragt, ob vier Sätze stimmen können, und nach Längen von Bleistift, Tür und Fußballfeld. Sammle die Stützpunkte der Klasse.',
      },
    },
    '2:convert-money-time-units': {
      title: 'Euro und Cent, Stunden und Minuten umwandeln',
      objective: 'Die Kinder wandeln Euro in Cent um und zurück, Stunden in Minuten und Tage in Stunden. Sie wählen die passende Zeiteinheit und vergleichen Geldbeträge und Zeitspannen, nachdem sie beide in dieselbe Einheit gebracht haben.',
      routine: 'Rechengeld-Tausch: Jede Gruppe hat ein Euro-Stück und viele Cent-Münzen aus Rechengeld. Die Kinder tauschen 1 € gegen Cent-Münzen und zählen: 100 ct. Dann legst du 2 € und 4 ct hin. Wie viel Cent sind das? Ein Kind legt alles in Cent. Danach stellst du die Lernuhr: Eine Stunde, wie viele Minuten? Ihr dreht den Minutenzeiger einmal herum und zählt in Fünfern.',
      note: {
        mistake: 'Die Kinder schreiben 2 € 4 ct als 24 ct, weil sie die Zahlen aneinanderhängen. Bei der Zeit rechnen sie mit 100: 100 min werden 1 h. Beim Vergleichen schauen sie nur auf die Zahlen: 90 min ist dann mehr als 1 h 45 min.',
        words: 'Sag: „1 € sind 100 ct, 1 h sind 60 min, 1 Tag sind 24 h.“ Frag bei 2 € 4 ct: „Wie viele Cent sind 2 €? Und 4 ct dazu?“ Beim Vergleich: „Schreib zuerst beide in derselben Einheit.“ Zu 90 min: „Eine Stunde und wie viele Minuten bleiben übrig?“',
        watch: 'Das leichtere Blatt übt nur Geld: Euro in Cent, Cent in Euro und Cent, Geld in Euro und Cent aufschreiben und gleiche Beträge finden. Das Blatt für alle übt nur Zeit: Stunden in Minuten, Tage in Stunden, eine halbe Stunde, und die passende Einheit für Sommerferien, Schlaf, Schultag und Kinofilm. Das schwerere mischt beides: erst umwandeln, dann <, > oder = setzen und entscheiden, welches Kind mehr Geld hat. Achte auf Beträge mit Null wie 3 € 9 ct.',
      },
    },
    '2:shopping-money#einkaufen-vier-fragen': {
      title: 'Einkaufen: vier verschiedene Fragen',
      objective: 'Die Kinder lesen Preise am Regal und beantworten vier verschiedene Einkaufsfragen: Was kostet alles zusammen? Wie viel Rückgeld gibt es? Reicht das Geld? Um wie viel ist etwas teurer? Sie entscheiden bei jeder Karte, welche Rechnung passt.',
      routine: 'Kaufladen in der Klasse: Auf einem Tisch stehen fünf Dinge mit Preisschildern zwischen 10 ct und 40 ct, daneben liegt Rechengeld. Ein Kind kauft drei Dinge, die Klasse rechnet den Preis. Ein Kind bezahlt mit einer 50-ct-Münze, die Verkäuferin gibt Rückgeld. Dann fragst du: „Reichen 35 ct für zwei Dinge? Was ist teurer, und um wie viel?“',
      note: {
        mistake: 'Die Kinder rechnen bei jeder Karte plus, weil es um Einkaufen geht, auch beim Rückgeld und beim Preisunterschied. Bei „Kann sie das kaufen?“ kreisen sie ja oder nein ein, ohne den Preis zusammenzurechnen. Sie nehmen den falschen Preis, weil sie im Regal ein anderes Bild ansehen.',
        words: 'Frag bei jeder Karte: „Was willst du wissen? Alles zusammen, was zurückkommt oder wie viel mehr?“ Sag: „Erst rechnen, dann ja oder nein.“ Beim Rückgeld: „Wie viel fehlt vom Preis bis zum Geld, das gegeben wird?“ Lass das Ding im Regal mit dem Finger suchen, bevor das Kind den Preis aufschreibt.',
        watch: 'Jedes Blatt hat ein Regal mit Preisen in Cent und vier Karten mit den vier Fragen. Auf dem leichteren gibt es fünf Dinge zu 10 ct bis 30 ct, auf dem Blatt für alle fünf Dinge zu 10 ct bis 40 ct, auf dem schwereren sechs Dinge bis 45 ct und mehr Geld bei „Reicht das Geld?“. Das Geld, mit dem bezahlt wird, ist als Münzen gezeichnet. Prüfe, ob bei jeder Antwort ct steht. Lass einzelne Beträge mit Rechengeld legen.',
      },
    },
    // ---------------------------------------------------------------- Klasse 3: neue Einheit g3-raum-und-form
    '3:frieze-patterns-tilings': {
      title: 'Bandornamente und Parkette',
      objective: 'Die Kinder erkennen, ob eine Figur verschoben, gespiegelt oder gedreht wurde, setzen Bandornamente nach ihrer Regel fort und erfinden eigene. Auf dem schwereren Blatt prüfen sie, welche Formen eine Fläche ohne Lücken bedecken, und setzen ein Parkett fort.',
      routine: 'Figur aus Papier: Jedes Kind schneidet eine unregelmäßige Figur aus Karopapier aus, zum Beispiel ein L mit Haken. An der Tafel zeigst du drei Bewegungen: Die Figur rutscht nach rechts (verschieben), sie wird umgeklappt (spiegeln), sie dreht sich um eine Ecke (drehen). Die Kinder machen jede Bewegung mit ihrer Figur nach und zeichnen sie dreimal nebeneinander: Das ist ein Band.',
      note: {
        mistake: 'Die Kinder verwechseln drehen und spiegeln, weil beide Figuren anders aussehen als die erste. Beim Weiterzeichnen schauen sie nur auf die letzte Figur, nicht auf die Regel. Bei den Parketten halten sie den Kreis für passend, weil Kreise nebeneinander liegen können, und übersehen die Lücken.',
        words: 'Frag: „Kannst du die Figur durch Rutschen hinbringen? Musst du sie umklappen oder drehen?“ Sag: „Beim Spiegeln wird die Figur umgeklappt und ist dann seitenverkehrt wie im Spiegel. Beim Drehen bleibt sie seitenrichtig.“ Zum Parkett: „Ohne Lücken und ohne übereinander. Leg es mit Pappformen.“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder bei sechs Paaren verschoben, gespiegelt oder gedreht ein und kreuzen zweimal die nächste Figur eines Bandes an. Auf dem Blatt für alle bestimmen sie bei drei Bändern die Regel, zeichnen je zwei Figuren weiter und erfinden ein Band. Das schwerere fragt bei acht Formen, ob sie parkettieren, und lässt ein Ziegelmuster fortsetzen. Leg Pappformen bereit.',
      },
    },
    '3:cube-nets-and-tipping': {
      title: 'Würfelnetze und Würfel kippen',
      objective: 'Die Kinder prüfen, aus welchen Netzen sich ein Würfel falten lässt, finden die Fläche, die einer anderen gegenüberliegt, und nutzen, dass gegenüberliegende Augenzahlen beim Spielwürfel zusammen 7 ergeben. Auf dem schwereren Blatt kippen sie einen Würfel in Gedanken.',
      routine: 'Netze falten: Jede Gruppe bekommt sechs zusammenhängende Quadrate aus Karton in verschiedenen Anordnungen, zum Beispiel ein Kreuz, eine Reihe mit vier und je einem Quadrat oben und unten, und eine Reihe mit sechs. Die Kinder falten und prüfen: Wird es ein Würfel? Danach kippt ein Kind einen großen Spielwürfel auf dem Tisch nach vorn. Welche Zahl liegt jetzt oben?',
      note: {
        mistake: 'Die Kinder halten jedes Netz mit sechs Quadraten für ein Würfelnetz. Gegenüberliegende Flächen suchen sie direkt neben der farbigen Fläche, dabei liegen Nachbarn im Würfel nie gegenüber. Beim Kippen verwechseln sie die Richtung oder vergessen, dass die Zahl unten der oberen gegenüberliegt.',
        words: 'Frag: „Welche Flächen klappen beim Falten übereinander?“ Sag: „Zwei Flächen nebeneinander im Netz liegen im Würfel nie gegenüber.“ Beim Spielwürfel: „Oben und unten ergeben zusammen 7.“ Beim Kippen: „Welche Seite kommt nach oben, wenn der Würfel über diese Kante rollt?“',
        watch: 'Auf dem leichteren Blatt entscheiden die Kinder bei sechs Netzen ja oder nein und kreuzen zweimal das Netz an, das einen Würfel ergibt. Auf dem Blatt für alle suchen sie in vier Netzen die gegenüberliegende Fläche und schreiben zweimal die fehlende Augenzahl. Auf dem schwereren kippen sie einen Würfel einmal oder zweimal in Gedanken und schreiben, welche Zahl oben und welche unten liegt. Lass Netze ausschneiden und falten; ein echter Spielwürfel hilft beim Kippen.',
      },
    },
    '3:enlarge-reduce-grid': {
      title: 'Im Gitter vergrößern und verkleinern',
      objective: 'Die Kinder vergrößern Figuren im Gitter auf das Doppelte und verkleinern sie auf die Hälfte. Sie zählen Breite und Höhe und entdecken, dass eine doppelt so große Figur viermal so viele Kästchen hat.',
      routine: 'Quadrat aus Plättchen: Ein Kind legt mit Plättchen ein Quadrat aus 2 mal 2. Die Klasse soll es doppelt so groß legen. Viele legen zuerst nur eine längere Reihe. Ihr prüft: Ist jede Seite doppelt so lang? Dann zählt ihr: 4 Plättchen werden 16. Danach zeichnet jedes Kind ein kleines L auf Karopapier und daneben doppelt so groß.',
      note: {
        mistake: 'Die Kinder verdoppeln nur die Breite oder nur die Höhe, sodass die Figur verzerrt wird. Andere zählen ein Kästchen pro Seite dazu, statt zu verdoppeln. Bei der Kästchenzahl erwarten sie doppelt so viele, nicht viermal so viele.',
        words: 'Sag: „Doppelt so groß heißt: jede Seite doppelt so lang, in die Breite und in die Höhe.“ Frag: „Wie viele Kästchen ist diese Seite lang? Und in der großen Figur?“ Bei der Kästchenzahl: „Wie viele kleine Figuren passen in die große?“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder zweimal die doppelt so große Figur an und zeichnen eine Figur doppelt so groß. Auf dem Blatt für alle verkleinern sie: zweimal die halb so große Figur ankreuzen und eine Figur halb so groß zeichnen. Auf dem schwereren zählen sie Breite, Höhe und Kästchen, rechnen die vergrößerte Figur aus, zeichnen sie und schreiben auf, was ihnen bei den Kästchen auffällt. Lass Seite für Seite zählen.',
      },
    },
    '3:plans-and-perspectives': {
      title: 'Lageplan und Wegeplan: Wo liegt was?',
      objective: 'Die Kinder lesen einen Sitzplan und einen Lageplan von oben, beschreiben Lagen mit gegenüber, zwischen, vor, hinter, links und rechts und gehen Wege mit Abbiegen. Sie lernen: Links und rechts hängen davon ab, wohin man schaut.',
      routine: 'Klassenzimmer von oben: Ein Kind steht in der Mitte und schaut zur Tür. Die Klasse sagt, was vor, hinter, links und rechts von ihm ist. Dann dreht es sich um: Was ist jetzt links? Danach geht ein Kind nach Ansage durch den Raum: „Zwei Schritte geradeaus, rechts abbiegen, drei Schritte geradeaus.“ Wo kommt es an?',
      note: {
        mistake: 'Die Kinder lesen links und rechts so ab, wie das Blatt vor ihnen liegt, nicht wie das Kind im Plan schaut. Beim Abbiegen bleiben sie in ihrer eigenen Richtung und biegen falsch ab. Bei „gegenüber“ wählen sie den Nachbarn.',
        words: 'Sag: „Stell dich in Gedanken dorthin und schau in Pfeilrichtung.“ Lass das Blatt drehen, bis der Pfeil von dir weg zeigt. Frag: „Wohin schaust du nach dem Abbiegen?“ Bei gegenüber: „Wer sitzt auf der anderen Seite des Tisches?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder einen Sitzplan mit acht Kindern und beantworten fünf Fragen zu gegenüber, zwischen und der Ecke an Tafel und Fenster. Auf dem Blatt für alle schaut ein Kind im Plan nach links; die Kinder sagen, was vor, hinter, links und rechts ist, und was links liegt, wenn es sich umdreht. Auf dem schwereren gehen sie vier Wege mit Abbiegen und kreisen ein, wo sie ankommen. Spiel die Wege vorher im Raum nach.',
      },
    },
    // ---------------------------------------------------------------- Vorschule: dek-dazu-und-weg
    'K:number-bonds-k#schuettelbox': {
      title: 'Schüttelbox: die Fünf zerlegen',
      objective: 'Die Kinder zerlegen die Fünf in zwei Teile, erst mit der Schüttelbox, dann auf Karten. Sie sehen auf jeder Karte die Fünf und einen Teil, finden heraus, wie viele noch fehlen, und zeigen diese Zahl mit Plättchen oder Fingern oder schreiben die Ziffer. Auf dem schwereren Blatt finden sie alle Zerlegungen der Fünf.',
      routine: 'Schüttelbox: In einer Dose mit Trennwand in der Mitte liegen fünf Kastanien. Ein Kind schüttelt, öffnet den Deckel und sagt: „Drei hier und zwei dort.“ Nach jedem Schütteln legen die Kinder die beiden Teile mit Plättchen auf einen Teller mit Trennstrich und zählen: Es sind immer fünf. Dann hältst du eine Seite zu: „Hier sind zwei. Wie viele sind unter meiner Hand?“',
      note: {
        mistake: 'Die Kinder schreiben die Fünf ab oder die Zahl, die schon dasteht, statt den fehlenden Teil. Manche zählen die Punkte der Fünf und des Teils zusammen. Die Null halten viele nicht für eine Zahl und lassen den Kreis bei 5 und 0 leer.',
        words: 'Sag: „Oben stehen alle fünf. Ein Teil ist da, der andere fehlt.“ Frag: „Wie viele sind schon da? Wie viele fehlen noch bis fünf?“ Lass mit den Fingern prüfen: „Zeig fünf Finger. Klapp so viele ein, wie da sind. Wie viele bleiben?“ Bei der Null: „Alle sind auf einer Seite, auf der anderen ist keine.“ Du liest die Aufgabe vor.',
        watch: 'Das Vorschulkind schreibt auf jeder Karte nur eine Ziffer bis 5 in den gestrichelten Kreis; wer die Ziffer noch nicht schreiben kann, legt Plättchen hinein oder zeigt die Zahl mit den Fingern, und du schreibst sie. Das leichtere Blatt hat vier Karten, auf denen auch der gegebene Teil Punkte hat. Das Blatt für alle hat sechs Karten der Fünf. Das schwerere zeigt alle sechs Zerlegungen von 0 und 5 bis 5 und 0; frag am Ende: „Woher weißt du, dass du alle hast?“',
      },
    },
  },
};
