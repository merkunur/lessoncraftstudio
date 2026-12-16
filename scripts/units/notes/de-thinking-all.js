'use strict';
/**
 * Lehrerhinweise, Deutsch, Logisches Denken: die 18 Stunden der vier Einheiten dek-genau-hinschauen (Vorschule),
 * de1-kleine-detektive, de2-knobeln-und-begruenden und de3-logik-werkstatt (Stage F, G5a). Geschrieben aus dem, was die
 * deutschen Blätter jeder Stufe DRUCKEN (Typparameter, gebaute Seiten, gerendert gelesen). Anrede: du. Die
 * Vorschul-Angebote haben eine `routine` (erst mit Dingen, dann das Blatt); die Schulstunden nur, wo sie etwas Echtes tut.
 * `node scripts/units/notes/apply.js` führt diese Datei in frontend/content/units/points/de.json zusammen.
 */
module.exports = {
  "loc": "de",
  "points": {
    "K:same-different-visual": {
      "title": "Gleich und anders, Paare finden",
      "objective": "Die Kinder schauen jedes Bild einer Reihe an und kreisen das eine ein, das anders ist; dann finden sie zu jedem Bild seinen Zwilling und verbinden die Paare.",
      "routine": "Was passt nicht? Lege vier Dinge in eine Reihe: drei Löffel und eine Gabel, dann drei rote Steine und einen blauen, dann drei gleiche Tiere und eines, das anders schaut. Die Kinder zeigen das eine, das anders ist, und sagen warum. Danach Memory mit wenigen Paaren: Wer findet die Zwillinge?",
      "note": {
        "mistake": "Die Kinder kreisen das erste Bild ein, das ihnen ein wenig anders vorkommt, ohne die ganze Reihe anzuschauen, oder kreisen zwei ein. Auf dem schwereren Blatt sind die Bilder einer Reihe oft ähnliche Blumen; wer nur „eine Blume“ denkt, findet nichts. Bei den Paaren wird ein Bild zweimal verbunden.",
        "words": "Sag: „Schau jedes Bild in der Reihe an, bevor du einkreist.“ Frag: „Was ist bei diesem anders: was es ist, die Farbe, die Größe?“ Für die Paare: „Nimm ein Bild und such seinen Zwilling. Dann verbinde die beiden mit einer Linie.“",
        "watch": "„Gleich und anders“ hat auf dem leichteren Blatt 4 Reihen mit je 4 Bildern, auf dem Blatt für alle 4 Reihen mit 5, auf dem schwereren 5 Reihen mit 6. „Paare finden“ hat 4, 6 und 8 Paare. Richtig ist ein Kreis je Reihe und jedes Bild genau einmal verbunden. Wer zwei Bilder einkreist, rät: Frag „Warum dieses?“ und warte auf einen Unterschied."
      }
    },
    "K:spot-the-difference": {
      "title": "Unterschiede und was fehlt",
      "objective": "Die Kinder vergleichen ein oberes und ein unteres Bild Stück für Stück, kreisen im unteren die 3 großen Unterschiede ein und finden auf dem zweiten Blatt die 3 leeren Stellen, an denen etwas fehlt.",
      "routine": "Kim-Spiel: Auf einem Tablett liegen fünf Dinge. Die Kinder schauen genau hin und schließen die Augen; du nimmst eines weg oder tauschst eines aus. „Was fehlt? Was ist anders?“ Danach verändert ein Kind etwas an sich (Haarspange ab, Ärmel hoch), die anderen suchen den Unterschied.",
      "note": {
        "mistake": "Die Kinder suchen im unteren Bild kreuz und quer, kreisen einen Unterschied zweimal ein oder etwas, das in beiden Bildern gleich ist. Auf dem Blatt „Was fehlt im Bild?“ kreisen sie ein Ding ein, das noch da ist, statt der leeren Stelle.",
        "words": "Sag: „Leg einen Finger auf eine Stelle im oberen Bild und einen auf dieselbe Stelle unten. Gleich oder anders?“ „Kreis ein, dann mach einen Haken in ein Kästchen. Drei Kästchen, drei Unterschiede.“ Für das zweite Blatt: „Such die leere Stelle. Was war oben dort?“",
        "watch": "Ein Unterschied kann fehlen, neu sein, ausgetauscht oder größer oder kleiner sein; auf dem schwereren Blatt kann ein Ding auch gespiegelt sein, und die Unterschiede sind kleiner. Richtig sind drei Kreise im unteren Bild und drei Haken; beim Fehlen-Blatt sitzt jeder Kreis auf einer leeren Stelle. Wer zwei hat, deckt die gefundenen mit dem Finger ab und sucht weiter."
      }
    },
    "K:shadow-closure": {
      "title": "Welcher Schatten passt?",
      "objective": "Die Kinder verbinden jedes Bild mit seinem Schatten, indem sie die Umrisse vergleichen, und finden zu einem Bildausschnitt das ganze Bild, zu dem er gehört.",
      "routine": "Schattentheater mit Taschenlampe: Halte Spielzeugtiere vor die Wand, die Kinder raten, wer der Schatten ist. Dann zeichnet ihr Umrisse von Dingen (Schere, Löffel, Bauklotz) auf Papier, mischt sie und legt jedes Ding auf seinen Umriss. Zum Schluss steckt ein Tier halb in einem Säckchen: Wer ist das?",
      "note": {
        "mistake": "Die Kinder verbinden ein Bild mit dem Schatten, der gegenüber steht oder gleich groß ist, nicht mit dem gleichen Umriss; zwei schmale Schatten werden vertauscht. Bei „Was ist das?“ kreisen sie ein Bild in derselben Farbe ein statt eines mit derselben Form.",
        "words": "Sag: „Fahr mit dem Finger den Rand des Schattens nach. Welches Bild hat denselben Rand?“ Frag: „Ist er spitz? Rund? Wo steht etwas ab?“ Für den Ausschnitt: „Wovon könnte das ein Stück sein?“",
        "watch": "„Welcher Schatten passt?“ hat auf dem leichteren Blatt 4 Paare, auf dem Blatt für alle 5, auf dem schwereren 6. „Was ist das?“ hat 4, 4 und 5 Reihen; vom Bild ist erst gut die Hälfte zu sehen, dann die Hälfte, auf dem schwereren weniger. Richtig ist jedes Bild mit genau einem Schatten verbunden. Wer ein Bild zweimal verbindet, zählt die Linien nach."
      }
    },
    "K:mazes": {
      "title": "Labyrinthe",
      "objective": "Die Kinder schauen ein Bilderlabyrinth an, bevor sie anfangen, ziehen eine Linie auf dem Weg vom Start zum Ziel und gehen bei einer Sackgasse zurück.",
      "routine": "Labyrinth im Bewegungsraum: Baut mit Bänken, Seilen und Kissen einen Weg mit zwei Abzweigungen und einer Sackgasse. Die Kinder laufen vom Start (Reifen) zum Ziel (Kuscheltier) und merken: An der Sackgasse geht es zurück bis zur letzten Abzweigung. Dann fahrt ihr den Weg auf einem großen Papier mit einem Spielzeugauto nach.",
      "note": {
        "mistake": "Die Kinder ziehen eine gerade Linie über die Wiese zum Ziel, drücken in einer Sackgasse weiter, statt umzukehren, oder fangen beim Ziel an. Manche setzen den Stift ab und beginnen woanders neu.",
        "words": "Frag: „Wo fängt der Weg an? Wo ist das Ziel?“ Sag: „Fahr den Weg erst mit dem Finger. Wenn er aufhört, geh zurück zur letzten Abzweigung und probier den anderen Weg.“ „Dein Stift bleibt auf dem Weg.“",
        "watch": "Beim Igel-Labyrinth führt der Weg zum Apfelbaum, beim ersten Labyrinth hilft der Hund auf einem breiten Weg zwischen zwei Rändern zum Ball; auf den schwereren Blättern gibt es mehr Wege und Sackgassen. Richtig ist eine durchgehende Linie im Weg, nie über das Gras. Wer springt, fährt den Weg noch einmal mit dem Finger und sagt jede Abbiegung."
      }
    },
    "K:grid-copy": {
      "title": "Gitterbilder abzeichnen",
      "objective": "Die Kinder übertragen ein Bild Kästchen für Kästchen in ein leeres Gitter und behalten dabei Reihe für Reihe ihren Platz.",
      "routine": "Muster auf dem Steckbrett: Du steckst auf einem kleinen Steckbrett ein einfaches Bild, die Kinder stecken es auf ihrem Brett nach, Reihe für Reihe. Danach Bodengitter aus Malerkrepp mit 3 mal 3 Feldern: Ein Kind legt Sitzkissen hinein, ein anderes legt dasselbe Muster im Gitter daneben.",
      "note": {
        "mistake": "Die Kinder malen die Form ungefähr ab statt Kästchen für Kästchen, rutschen mitten in der Reihe eine Zeile tiefer oder malen das Bild spiegelverkehrt. Auf dem schwereren Gitter mit Buchstaben und Zahlen zählen sie von der falschen Ecke.",
        "words": "Sag: „Fang oben in der ersten Reihe an. Zähl von links: eins, zwei, drei. Mal dasselbe Kästchen an.“ „Reihe fertig? Vergleiche sie mit dem Bild, bevor du weitermachst.“ Auf dem schwereren Gitter zeigst du auf einen Buchstaben oben und eine Zahl am Rand: „Fahr mit einem Finger von diesem Zeichen nach unten und mit dem anderen von dieser Zahl nach rechts. Wo sich die Finger treffen, ist dein Kästchen.“",
        "watch": "Das Gitter hat auf dem leichteren Blatt 6 mal 6, auf dem Blatt für alle 7 mal 7, auf dem schwereren 8 mal 8 Kästchen mit A bis H und 1 bis 8. Das 6-mal-6-Blatt zeigt auf dem leichteren schon den oberen Teil fertig, das Kind ergänzt den Rest. Richtig sind dieselben Kästchen in denselben Reihen; prüfe immer eine Reihe, nie das ganze Bild auf einmal."
      }
    },
    "1:find-the-differences": {
      "title": "Unterschiede zählen",
      "objective": "Die Kinder kreisen jeden Unterschied zwischen zwei Bildern ein, auch Dinge, die fehlen, schreiben auf, wie viele sie gefunden haben, und finden am Teich 7 Unterschiede in zwei Bildpaaren.",
      "routine": "Detektivauftrag: Zwei Kinder gehen kurz vor die Tür, die Klasse verändert drei Dinge im Raum. Die Detektive suchen und sagen bei jedem Fund, was sich geändert hat. Die Klasse zählt mit Strichen an der Tafel mit.",
      "note": {
        "mistake": "Die Kinder hören nach wenigen Unterschieden auf, zählen einen doppelt oder übersehen, was fehlt. Die Zahl im Kästchen passt dann nicht zu den Kreisen. Am Teich verteilen manche alle Haken auf ein Bildpaar.",
        "words": "Sag: „Geh Stück für Stück: der Himmel, der Boden, die linke Seite, die rechte Seite.“ „Was fehlt, zählt auch. Gibt es eine leere Stelle?“ „Kreise ein, dann zähle deine Kreise, dann schreib die Zahl.“",
        "watch": "Bei „Wie viele Unterschiede findest du?“ sind es auf dem leichteren Blatt 3 oder 4, auf dem Blatt für alle 3 bis 6, auf dem schwereren 4 bis 6; ab dem Blatt für alle kann ein Ding auch gespiegelt oder verschoben sein. Am Teich sind es 4 Unterschiede links und 3 rechts. Wenn Zahl und Kreise nicht übereinstimmen, zählt das Kind die Kreise noch einmal."
      }
    },
    "1:find-the-differences#spiegelbild": {
      "title": "Spiegelbild: Unterschiede finden",
      "objective": "Die Kinder vergleichen ein Bild mit seinem Spiegelbild, kreisen die 4 Dinge oder leeren Stellen ein, die anders sind, und prüfen durch Falten an der Linie.",
      "routine": "Klecksbilder: Jedes Kind tropft Farbe auf eine Hälfte eines Blattes, faltet und öffnet es: Die zwei Hälften sind Spiegelbilder. Dann malt ein Kind auf eine Hälfte noch einen Punkt dazu; die anderen sagen, was jetzt anders ist und was nur gespiegelt ist.",
      "note": {
        "mistake": "Die Kinder kreisen das Spiegeln selbst ein, obwohl das ganze Bild gespiegelt ist; jedes Ding schaut in die andere Richtung, und das ist kein Unterschied. Andere vergleichen dieselbe Seite statt der gespiegelten Stelle und finden deshalb nichts.",
        "words": "Sag: „Bild 2 ist gespiegelt wie im Spiegel. Das zählt nicht. Such, was trotzdem anders ist: Fehlt etwas? Ist etwas größer?“ Zeig: „Was hier ganz links ist, ist dort ganz rechts.“ Zum Prüfen: „Falte an der Linie und halte das Blatt gegen das Fenster.“",
        "watch": "Jedes Blatt hat zwei Bildpaare mit je 2 Unterschieden, zusammen 4, und 4 Kästchen zum Abhaken. Auf dem leichteren fehlt etwas, kommt dazu oder ist größer oder kleiner; ab dem Blatt für alle kann auch ein Ding ausgetauscht sein. Richtig sind 4 Kreise, 2 in jedem Paar, und 4 Haken."
      }
    },
    "1:mazes": {
      "title": "Wege planen",
      "objective": "Die Kinder schauen sich zuerst das ganze Labyrinth an, planen den Weg und zeichnen ihn dann: den Orang-Utan zur Bananenstaude und die Ameise durch die Gänge zur Himbeere.",
      "note": {
        "mistake": "Die Kinder fangen sofort an zu zeichnen, landen in einer Sackgasse und malen über die Wand weiter. Im Ameisenbau folgen sie einem Gang nach unten und merken nicht, dass der Weg wieder hinaufführen muss.",
        "words": "Sag: „Erst die Augen, dann der Stift.“ „Fahr den Weg mit dem Finger vom Ziel zurück zum Start. Wo hast du dich entschieden?“ Im Ameisenbau: „Die Ameise muss hinunter und wieder hinauf. Welcher Gang führt nach oben zur Himbeere?“",
        "watch": "Die Blätter unterscheiden sich darin, wie viele Wege und Sackgassen es gibt. Richtig ist eine Linie, die immer im Weg bleibt und am Ziel ankommt. Wer oft radiert, plant noch nicht: Lass das Kind den Weg erst mit dem Finger und dann mit dem Stift gehen. Wer schnell und sauber ankommt, erklärt einem anderen Kind, wo die Sackgassen sind."
      }
    },
    "1:mazes#verflixte-schnuere": {
      "title": "Verflixte Schnüre und knifflige Wege",
      "objective": "Die Kinder folgen jeder Schnur von einem Tier bis zu seinem Drachen oder Ballon und schreiben die Nummer des Tieres darüber; im zweiten Labyrinth suchen sie einen Weg, auf dem kein Walross und kein Loch im Eis ist.",
      "routine": "Wollfäden: Spanne drei verschiedenfarbige, verknotete Wollfäden quer über den Tisch, an jedem Ende hängt ein Bild. Die Kinder fahren mit dem Finger einen Faden entlang und sagen, wo er ankommt. Dann alles in einer Farbe: Jetzt hilft nur genaues Folgen.",
      "note": {
        "mistake": "An einer Kreuzung springen die Kinder auf die andere Schnur und schreiben eine Nummer zweimal. Im Eis-Labyrinth nehmen sie den kürzesten Weg, auch wenn ein Walross darauf liegt, oder sehen die Löcher im Eis nicht als Hindernis.",
        "words": "Sag: „Lass den Finger auf EINER Schnur. An der Kreuzung bleibst du auf deiner.“ „Jede Nummer kommt nur einmal vor.“ Beim Eisbären: „Liegt auf deinem Weg ein Walross oder ein Loch? Dann such einen anderen.“",
        "watch": "Bei den Schnüren gehören vier Tiere (Fuchs, Waschbär, Eichhörnchen, Dachs) zu Drachen und einem Ballon. Richtig ist jede Nummer einmal über einem Drachen oder Ballon und beim Eisbären ein Weg ohne Walross und ohne Loch. Wer eine Nummer doppelt schreibt, fährt beide Schnüre mit zwei Farbstiften nach."
      }
    },
    "1:logic-picture-clues": {
      "title": "Logicals mit Bildhinweisen",
      "objective": "Die Kinder lesen die Bildhinweise neben jedem Namen (eingekreist heißt: hat es, durchgestrichen heißt: hat es nicht), markieren die Tabelle und kreisen das eine Bild ein, das jedes Kind hat.",
      "routine": "Wer hat was? Drei Kinder bekommen verdeckt je ein Kuscheltier (Hund, Katze, Hase). Die Klasse bekommt Hinweise: „Mia hat nicht den Hund. Ben hat die Katze.“ An einer großen Tafel-Tabelle setzt ihr Haken und Kreuze, dann wird aufgedeckt.",
      "note": {
        "mistake": "Die Kinder halten ein durchgestrichenes Bild für das Bild des Kindes. Sie kreisen eine Lösung nach einem Hinweis ein, ohne Zeile und Spalte zu markieren. Bei einem eingekreisten Hinweis vergessen sie, dass kein anderes Kind dieses Bild haben kann.",
        "words": "Sag: „Ein Kreis heißt ja, dieses Kind hat es. Ein Kreuz heißt nein.“ „Hat ein Kind ein Bild, streich den Rest seiner Zeile durch und dieses Bild bei allen anderen.“ „Sind zwei durchgestrichen, ist das letzte die Lösung.“",
        "watch": "Das leichtere Blatt hat nur eingekreiste Hinweise, das Blatt für alle beide Arten, das schwerere nur durchgestrichene. Jedes Blatt hat zwei Rätsel mit drei Kindern und drei Bildern. Richtig hat jedes Kind ein eingekreistes Bild, und kein Bild gehört zwei Kindern. Frag bei einer Lösung: „Welcher Hinweis hat dir das gesagt?“"
      }
    },
    "2:find-differences": {
      "title": "Zehn Unterschiede finden und beschreiben",
      "objective": "Die Kinder kreisen 10 Unterschiede in zwei Bildpaaren ein, 5 in jedem, und schreiben zu 3 Unterschieden eines Bildpaars je einen Satz mit den Wörtern aus den beiden Streifen.",
      "note": {
        "mistake": "Die Kinder finden die großen Unterschiede und hören bei 7 oder 8 auf oder machen für einen Unterschied zwei Haken. In den Sätzen nennen sie nur das Ding („die Sonne“), ohne zu sagen, was mit ihm passiert ist, oder schreiben bei allem „anders“.",
        "words": "Sag: „Fünf in diesem Paar, fünf in jenem. Mach für jeden einen Haken unter dem Paar.“ Zum Schreiben: „Sag, was es ist und was passiert ist: Auf Bild 2 ist der Baum kleiner.“ „Nimm das Wort, das genau sagt, was passiert ist; anders nur, wenn ein Ding zu einem anderen geworden ist.“",
        "watch": "Jede Satzzeile beginnt mit „Auf Bild 2 ist“; die Streifen bieten Dinge wie Wolke, Blume, Baum, Vogel, Sonne und Wörter wie größer, kleiner, weg, neu, anders, ab dem Blatt für alle auch gespiegelt und verschoben. Richtig sind 10 Haken, 5 unter jedem Paar, und drei Sätze, die Ding und Veränderung nennen und mit Punkt enden. Ein wahrer Satz in eigenen Worten zählt auch."
      }
    },
    "1:mazes#kuerzester-weg": {
      "title": "Der kürzeste Weg",
      "objective": "Die Kinder suchen unter vielen Straßen den kürzesten Weg für den Abschleppwagen zum grünen Auto, zeichnen ihn ein und schreiben auf, wie viele Straßenstücke er hat.",
      "routine": "Kürzester Schulweg: Zeichnet an der Tafel ein Straßengitter mit Schule und Haus. Zwei Kinder zeichnen verschiedene Wege, die Klasse zählt die Straßenstücke (von Punkt zu Punkt). „Welcher Weg ist kürzer? Gibt es einen noch kürzeren?“",
      "note": {
        "mistake": "Die Kinder nehmen den ersten Weg, der ankommt, und halten ihn für den kürzesten. Beim Zählen zählen sie die Punkte statt der Straßenstücke oder lassen ein Stück am Anfang oder Ende aus.",
        "words": "Sag: „Jedes Straßenstück zwischen zwei Punkten zählt eins, wie unten im Kasten gezeigt.“ Frag: „Findest du einen Weg, der weniger Stücke hat? Wo machst du einen Umweg?“ Lass das Kind die Stücke beim Zählen mit kleinen Strichen markieren.",
        "watch": "Das Blatt hat ein Straßennetz mit Bäumen, Häusern und Garage; der Abschleppwagen startet links, das grüne Auto steht rechts an der Fahne. Richtig ist ein Weg ohne Umweg und eine Zahl im Kästchen, die zu seinen Stücken passt. Wer zwei Wege gleich lang findet, hat beide richtig; lass es beide zeigen."
      }
    },
    "1:logic-picture-clues#jeder-hinweis-sagt-nein": {
      "title": "Jeder Hinweis sagt nein",
      "objective": "Die Kinder lösen Logicals, in denen die Hinweise nur sagen, was ein Kind NICHT hat, und schließen aus den Kreuzen auf das eine Bild, das jedem Kind bleibt.",
      "note": {
        "mistake": "Die Kinder lesen ein durchgestrichenes Bild als „hat es“ oder setzen nach jedem Hinweis sofort eine Lösung. Wenn in einer Zeile ein Feld frei bleibt, merken sie nicht, dass genau dieses die Lösung ist, und dass es dann in seiner Spalte für alle anderen wegfällt.",
        "words": "Sag: „Jeder Hinweis sagt nein. Mach für jedes Nein ein Kreuz.“ „Zwei Kreuze in einer Zeile? Dann bekommt das letzte Feld den Haken.“ „Hast du einen Haken gesetzt? Dann streich dieses Bild bei allen anderen Kindern.“ Frag: „Woher weißt du, dass dieses Kind dieses Bild hat?“",
        "watch": "Für diese Stunde ist das schwerere Blatt der Kern: Dort sind alle Hinweise durchgestrichene Bilder. Das leichtere (nur eingekreiste) und das Blatt für alle (beide Arten) dienen zum Einstieg. Jedes Blatt hat zwei Rätsel mit drei Kindern und drei Bildern. Richtig ist in jeder Zeile und Spalte genau ein Haken."
      }
    },
    "2:logic-grid": {
      "title": "Logicals mit drei Hinweisen",
      "objective": "Die Kinder lesen Hinweise, streichen in der Tabelle durch, was nicht stimmen kann, haken ab, was stimmen muss, kreisen das Bild jedes Kindes ein und lesen eine gelöste Tabelle, um Sätze als richtig oder falsch zu beurteilen.",
      "note": {
        "mistake": "Die Kinder setzen bei einem Nein-Hinweis einen Haken oder lesen „Das Kind mit der Katze ist nicht Ida“ als „Ida hat die Katze“. Auf dem Richtig-oder-falsch-Blatt kreisen sie das Zeichen ein, das in der Tabelle steht, und so bekommt ein wahrer Satz mit „hat nicht“ ein Kreuz.",
        "words": "Frag bei jedem Hinweis: „Sagt er ja oder nein?“ „Zwei Kreuze in einer Zeile: das letzte Feld bekommt den Haken.“ Beim Lesen der Tabelle: „Such das Feld. Sagt es dasselbe wie der Satz? Dann ist der Satz richtig.“",
        "watch": "Das leichtere Blatt hat zwei Hinweise je Rätsel (ja und nein), das Blatt für alle drei Nein-Hinweise, das schwerere auch Sätze wie „Das Kind mit … ist nicht …“. Beim Tabellenlesen sind es 4, 5 und 5 Sätze, auf dem schwereren auch mit „oder“. Richtig ist ein Haken in jeder Zeile und Spalte, der Rest durchgestrichen."
      }
    },
    "3:two-attribute-sort": {
      "title": "Sortieren mit zwei Kreisen",
      "objective": "Die Kinder sortieren nummerierte Bilder nach zwei Merkmalen zugleich, Art und Größe, in zwei sich überschneidende Kreise, die Mitte und den Kasten außerhalb.",
      "routine": "Mit zwei Hula-Hoop-Reifen auf dem Boden: Der eine heißt „Hat eine Brille“, der andere „Trägt etwas Blaues“. Die Kinder stellen sich hinein, in die Überschneidung oder außerhalb und begründen ihren Platz mit zwei Ja-oder-nein-Antworten.",
      "note": {
        "mistake": "Die Kinder legen ein großes Bild der richtigen Art in nur einen Kreis statt in die Mitte, oder sie vergessen die Bilder, die in keinen Kreis passen. Manche sortieren nur nach Größe, weil man die am leichtesten sieht.",
        "words": "Sag: „Stell zwei Fragen zu jedem Bild: Gehört es zu der Art über dem linken Kreis? Ist es groß?“ „Ja und ja: in die Mitte. Ja und nein: nur in den linken Kreis. Nein und ja: nur in den rechten Kreis. Nein und nein: in den Kasten außerhalb.“",
        "watch": "Über dem linken Kreis steht die Art mit Bild und Wort (zum Beispiel Sterne), über dem rechten „Große Bilder“. Das leichtere Blatt sortiert 8 Bilder, das Blatt für alle 10, das schwerere 12. Richtig ist jede Nummer genau einmal an dem Platz, den ihre zwei Antworten ergeben. Frag bei einer Zahl in der Mitte: „Warum gehört sie dorthin?“"
      }
    },
    "2:logic-grid#entweder-oder": {
      "title": "Logicals mit Entweder-oder-Hinweisen",
      "objective": "Die Kinder lösen Logicals mit Ja-, Nein- und Entweder-oder-Hinweisen: Ein Ja bekommt einen Haken, ein Nein ein Kreuz, und ein Entweder-oder streicht das dritte Bild.",
      "note": {
        "mistake": "Die Kinder setzen bei „Leo hat den Hund oder die Katze“ einen Haken bei einem der beiden Bilder, obwohl noch nicht feststeht, welches. Dass ein Entweder-oder das dritte Bild ausschließt, übersehen viele.",
        "words": "Frag: „Was sagt der Hinweis sicher? Leo hat den Hund oder die Katze, also NICHT die Maus: Kreuz bei Leo unter der Maus.“ „Ein Entweder-oder gibt dir kein Ja, aber ein Nein.“ „Steht in einer Zeile ein Haken, streich die Spalte für die anderen.“",
        "watch": "Das leichtere Blatt verbindet Ja-Hinweise mit Entweder-oder, das Blatt für alle hat Ja, Nein und Entweder-oder, das schwerere nur Nein und Entweder-oder, darunter Sätze wie „Das Kind mit … ist nicht …“. Jedes Blatt hat zwei Rätsel mit drei Kindern und drei Bildern. Frag bei einer Lösung, welche zwei Hinweise sie zusammen ergeben haben."
      }
    },
    "3:logic-grids": {
      "title": "Logicals 4 mal 4: sechs Hinweise",
      "objective": "Die Kinder nutzen jeden von sechs Hinweisen, streichen durch, was nicht sein kann, haken ab, was sein muss, und lösen so eine Tabelle mit vier Kindern und vier Bildern.",
      "note": {
        "mistake": "Die Kinder setzen für jeden Hinweis ein Kreuz und hören auf. Sie übersehen, dass drei Kreuze in einer Zeile oder Spalte einen Haken ergeben und dieser Haken wieder seine Spalte für die anderen streicht.",
        "words": "Sag: „Nach jedem Haken: Streich den Rest der Zeile und der Spalte.“ „Drei Kreuze in einer Zeile oder Spalte? Das letzte Feld bekommt den Haken.“ „Lies alle Hinweise noch einmal: Hilft dir einer jetzt weiter?“",
        "watch": "Jedes Blatt hat zwei Rätsel mit je sechs Hinweisen. Das leichtere und das Blatt für alle mischen Nein- und Entweder-oder-Hinweise, das schwerere Nein-Hinweise und Sätze wie „Das Kind mit … ist nicht Ida“. Es gibt kein Lösungsfeld: Richtig ist in jeder Zeile und Spalte genau ein Haken. Lass die Kinder ihr Vorgehen einem Partner erklären."
      }
    },
    "3:logic-grids#zwei-merkmale": {
      "title": "Logicals mit zwei Merkmalen",
      "objective": "Die Kinder lösen ein Rätsel, in dem jedes Kind aus jeder von zwei Bildgruppen ein Bild hat, und nutzen Verbindungshinweise, um alle drei Tabellen zu füllen.",
      "note": {
        "mistake": "Die Kinder füllen eine Tabelle und vergessen die anderen. Ein Verbindungshinweis („Wer den Apfel hat, hat auch die Schildkröte“) wird nur in einer Tabelle eingetragen, obwohl er in der Tabelle der beiden Bildgruppen einen Haken setzt.",
        "words": "Sag: „Es gibt drei Tabellen: Kinder und erste Gruppe, Kinder und zweite Gruppe, erste und zweite Gruppe.“ „Ein Verbindungshinweis gehört in die Tabelle der zwei Bilder.“ „Weißt du, wer den Apfel hat, und dass der Apfel zur Schildkröte gehört? Dann hat dieses Kind auch die Schildkröte.“",
        "watch": "Jedes Blatt hat ein Rätsel. Das leichtere hat 4 bis 5 Hinweise, darunter Ja, Nein und einen Verbindungshinweis, das Blatt für alle bis zu 6, das schwerere 5 bis 6 mit Entweder-oder und mindestens zwei Verbindungen. Richtig ist ein Haken in jeder Zeile und Spalte aller drei Tabellen, und die Antworten passen zueinander."
      }
    }
  }
};
