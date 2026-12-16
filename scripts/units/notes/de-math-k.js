'use strict';
/**
 * Lehrerhinweise, Deutsch, Mathematik Vorschule (das letzte Kita-Jahr): die 47 Angebote der neun Einheiten dek-*
 * (Stage F, G5a). Geschrieben aus dem, was die deutschen Blätter jeder Stufe DRUCKEN (Typparameter, gebaute Seiten,
 * gerendert gelesen) und aus den Bildungsplänen der Länder für den Elementarbereich. Anrede: du. Vorschule heißt:
 * kurze, spielerische Angebote in der Kleingruppe, zuerst mit Dingen, dann das Blatt; kein Rechnen mit Zeichen.
 * Jede Stunde hat eine `routine`: das Angebot, das die Gruppe vor dem Blatt macht.
 * `node scripts/units/notes/apply.js` führt diese Datei in frontend/content/units/points/de.json zusammen.
 */
module.exports = {
  "loc": "de",
  "points": {
    "K:position-words": {
      "title": "Auf, unter, neben",
      "objective": "Die Kinder sagen mit auf, unter und neben, wo etwas ist, und kreisen auf jeder Karte das Bild ein, das an der genannten Stelle bei der Kiste ist.",
      "routine": "Stellt eine Schuhkiste in die Mitte des Kreises. Ein Kind setzt ein Kuscheltier AUF, UNTER oder NEBEN die Kiste, die anderen sagen den ganzen Satz: „Der Bär sitzt auf der Kiste.“ Dann umgekehrt: Du sagst die Stelle, ein Kind legt das Tier hin. Zum Schluss stellen sich alle selbst neben, auf (einen Hocker) oder unter (den Tisch).",
      "note": {
        "mistake": "Die Kinder kreisen das Bild ein, das ihnen am besten gefällt, oder irgendeines, das bei der Kiste ist. Neben und unter werden verwechselt, weil auf jeder Karte mehrere Bilder um die Kiste stehen. Die Wörter AUF, UNTER und NEBEN auf den Karten können die Kinder noch nicht lesen.",
        "words": "Lies jede Karte vor und zeige auf das Wort: „Hier steht: UNTER der Kiste. Wo ist unter?“ Sag immer den ganzen Satz und lass ihn nachsprechen: „Dieses Bild ist unter der Kiste.“ Zeig auf ein anderes Bild und frag zurück: „Und wo ist dieses?“ – „Neben der Kiste.“",
        "watch": "Das leichtere Blatt hat vier Karten nur mit auf und unter; auf dem Blatt für alle kommt neben dazu, das schwerere hat sechs Karten mit allen drei Wörtern. Achte darauf, wer die Stelle auch SAGEN kann, nicht nur einkreisen. Ein Kind, das neben noch unsicher zeigt, spielt es noch einmal mit Kiste und Kuscheltier, bevor es das nächste Blatt bekommt."
      }
    },
    "K:position-words#oben-mitte-unten": {
      "title": "Oben, Mitte, unten",
      "objective": "Die Kinder unterscheiden die obere, die mittlere und die untere Reihe und kreisen jedes Bild in der mittleren Reihe ein.",
      "routine": "Baut im Gruppenraum ein Regal nach: drei Bretter oder drei Reihen Stühle übereinander bzw. hintereinander. Die Kinder stellen Kuscheltiere in die obere, mittlere und untere Reihe und sagen, wo jedes steht. Spiel „Fahrstuhl“: Bei „oben“ strecken sich alle, bei „Mitte“ Hände auf den Bauch, bei „unten“ in die Hocke.",
      "note": {
        "mistake": "Die Kinder kreisen nur ein Bild der mittleren Reihe ein und hören auf, oder sie nehmen die obere Reihe, weil sie dort anfangen zu schauen. Manche kreisen in jeder Reihe ein Bild ein.",
        "words": "Lies die Anweisung vor und zeige die drei Reihen nacheinander: „Oben, in der Mitte, unten.“ Frage: „Welche Reihe liegt dazwischen? Das ist die mittlere Reihe.“ Am Ende: „Hast du in der mittleren Reihe JEDES Bild eingekreist? Zähl nach.“",
        "watch": "Die drei Blätter haben 6, 8 und 10 Bilder; je mehr Bilder, desto mehr stehen in der mittleren Reihe. Achte darauf, ob das Kind mit dem Finger die ganze Reihe entlangfährt. Wer sicher ist, erzählt dir, welche Bilder oben und welche unten stehen; so übt es die anderen beiden Wörter mit."
      }
    },
    "K:position-words#innen-und-aussen": {
      "title": "Innen und außen",
      "objective": "Die Kinder entscheiden, ob ein Bild in der großen Form oder außerhalb liegt, und kreisen jedes Bild ein, das in der Form ist.",
      "routine": "Legt zwei Gymnastikreifen auf den Boden. Bei „innen“ springen alle in einen Reifen, bei „außen“ hinaus. Dann legt jedes Kind einen Muggelstein oder ein Tier in den Reifen oder daneben und sagt: „Mein Stein ist im Reifen.“ – „Meiner ist außerhalb.“ Zum Schluss malt ihr mit Kreide einen großen Kreis und stellt euch hinein und hinaus.",
      "note": {
        "mistake": "Bilder, die nah am Rand der Form liegen, verunsichern die Kinder; manche kreisen sie ein, weil sie „fast drin“ sind. Andere kreisen alle Bilder ein oder nur die außerhalb.",
        "words": "Lies vor: „Kreise jedes Bild ein, das IN der großen Form ist.“ Lass das Kind den Rand der Form mit dem Finger nachfahren: „Das ist der Zaun. Wer steht im Zaun? Wer steht draußen?“ Gebrauche innen, in und drin für das eine, außen und außerhalb für das andere.",
        "watch": "Das leichtere Blatt hat 6 Bilder, das Blatt für alle 8, das schwerere 10. Achte darauf, ob das Kind den Rand als Grenze nimmt und nicht den Abstand zur Mitte. Frag bei einem Bild nahe am Rand: „Innen oder außen? Woran siehst du das?“"
      }
    },
    "K:position-words#links-und-rechts": {
      "title": "Links und rechts",
      "objective": "Die Kinder finden die linke Seite einer Linie und kreisen jedes Bild ein, das links von der Linie steht.",
      "routine": "Alle sitzen mit dir in einer Reihe und schauen in dieselbe Richtung; du sitzt nicht gegenüber. Jedes Kind bekommt ein Bändchen um das linke Handgelenk. Spielt „Links und rechts winken, stampfen, klopfen“ und dann mit einem Seil auf dem Boden: Kuscheltiere links vom Seil, Bauklötze rechts. Jedes Kind sagt, wo sein Ding liegt.",
      "note": {
        "mistake": "Links und rechts sind die schwersten Lagewörter; viele Kinder finden die Seite nur, wenn sie in dieselbe Richtung schauen wie du. Manche kreisen die Bilder auf beiden Seiten ein, andere nur das erste links.",
        "words": "Sitz neben dem Kind, nicht gegenüber, sonst ist dein Links sein Rechts. Sag: „Leg den Finger auf die Linie. Schieb ihn zur Seite mit dem Bändchen. Das ist links.“ Zeig auf ein Bild und frag: „Steht dieses Bild links oder rechts von der Linie?“",
        "watch": "Die drei Blätter haben 6, 8 und 10 Bilder auf beiden Seiten der Linie. Achte darauf, ob das Kind zuerst die Linie sucht und dann die Seite wählt. Ein Kind, das auf, unter und neben sicher kann, links und rechts aber verwechselt, braucht mehr Spiele mit dem Bändchen; das ist in diesem Alter ganz normal."
      }
    },
    "K:scene-search": {
      "title": "Suchen und Einkreisen, Formenjagd",
      "objective": "Die Kinder suchen auf einer vollen Seite jedes Bild oder jede Form, die genauso aussieht wie die im Kasten, und kreisen alle ein.",
      "routine": "Versteckt vor dem Angebot zehn rote Muggelsteine und ein paar blaue im Raum. Die Kinder sollen NUR die roten finden und in eine Schale legen. Zählt am Ende gemeinsam: „Haben wir alle?“ Dann zeigst du eine Form, etwa ein Sechseck aus dem Legematerial, und die Kinder suchen alle Sechsecke in einer gemischten Kiste.",
      "note": {
        "mistake": "Die Kinder kreisen zwei oder drei ein und hören auf. Oder sie kreisen ein Bild ein, das nur ähnlich ist; bei der Formenjagd halten manche jede Form mit vielen Ecken für dieselbe.",
        "words": "Frage: „Sieht es GENAU so aus wie das im Kasten? Hast du alle gefunden? Wie weißt du das?“ Gib einen Suchweg vor: „Fang oben links an und geh Reihe für Reihe, wie beim Lesen.“ Die Formen brauchen hier keinen Namen; es reicht: „Hat sie auch so viele Ecken? Ist sie auch so rund?“",
        "watch": "Auf dem leichteren Blatt sind zwei Sorten gemischt, auf dem Blatt für alle drei, auf dem schwereren vier, und es gibt mehr Bilder. Achte darauf, wer der Reihe nach sucht und wer kreuz und quer springt. Wer springt, übersieht Bilder; gib ihm einen Papierstreifen, den es Reihe für Reihe nach unten schiebt."
      }
    },
    "K:one-to-one": {
      "title": "Eins für jeden",
      "objective": "Die Kinder geben jedem Bild genau einen Partner, verbinden Paar für Paar mit einer Linie und zeigen und zählen dabei jedes Ding genau einmal.",
      "routine": "Tischdecken für die Kuscheltiere: Auf jeden Stuhl kommt ein Tier, jedes Tier bekommt einen Teller und einen Löffel. „Hat jeder einen? Fehlt einer? Bleibt einer übrig?“ Danach legt jedes Kind fünf Steckwürfel in eine Reihe und tippt jeden beim Zählen einmal an: „Eins, zwei, drei, vier, fünf.“",
      "note": {
        "mistake": "Die Kinder ziehen zwei Linien zum selben Bild oder lassen eines aus, das ein wenig abseits liegt. Die Linien kreuzen sich, und das Kind verliert den Überblick. Beim Zählen sind die Wörter schneller als der Finger.",
        "words": "Sag: „Einer für dich, einer für dich. Jedes Bild bekommt EINEN Partner.“ Zeig, wie man ein Bild, das schon einen Partner hat, mit einem kleinen Strich abhakt. Beim Zählen: „Ein Tipp, ein Wort.“",
        "watch": "Das leichtere Blatt hat 4 Paare, das Blatt für alle 5, das schwerere 6. Prüfe die Linien: von jedem Bild genau eine, zu jedem Partner genau eine. Ein Kind, das ohne zu zählen sagt „es geht genau auf“, hat die Eins-zu-eins-Zuordnung verstanden."
      }
    },
    "K:count-how-many#zaehlen-und-einkreisen": {
      "title": "Zählen und Einkreisen",
      "objective": "Die Kinder zählen die Bilder in jedem Kästchen, wissen, dass die zuletzt genannte Zahl sagt, wie viele es sind, und kreisen diese Zahl unter drei Zahlen ein.",
      "routine": "Zählkiste: In kleinen Schalen liegen 1 bis 6 Dinge (Kastanien, Knöpfe, Muggelsteine). Ein Kind zählt laut und tippt dabei jedes Ding an, dann fragst du: „Wie viele sind es?“ Die Antwort ist eine Zahl, kein neues Zählen. Wer mag, legt die passende Zahlenkarte dazu. Zählt auch Kinder im Kreis, Fenster, Stuhlbeine.",
      "note": {
        "mistake": "Die Kinder zählen ein Bild doppelt oder lassen eines aus, vor allem wenn die Bilder durcheinander liegen. Auf die Frage „Wie viele?“ fangen manche wieder von vorn an. Andere zählen richtig, kreisen aber eine ähnliche Zahl ein, etwa 6 statt 9.",
        "words": "Sag: „Ein Bild, ein Zahlwort.“ Nach dem Zählen: „Also, wie viele sind es?“ Warte auf eine Zahl. Lass die Zahl erst sagen, dann suchen: „Du hast sieben gesagt. Wo steht die Sieben?“",
        "watch": "Das leichtere Blatt hat 4 Kästchen mit 1 bis 5 Bildern, das Blatt für alle 6 Kästchen mit bis zu 10. Das schwerere geht bis 20; gib es nur Kindern, die bis 10 sicher zählen. Achte auf Finger und Stimme zugleich: Wessen Stimme vorausläuft, streicht jedes gezählte Bild ab."
      }
    },
    "K:count-how-many#zaehlen-und-verbinden": {
      "title": "Zählen und Verbinden",
      "objective": "Die Kinder zählen jede Bildergruppe und verbinden sie mit der Zahl, die sagt, wie viele es sind.",
      "routine": "Lege Zahlenkarten von 1 bis 6 in eine Reihe auf den Boden. Die Kinder holen aus der Bauecke genau so viele Klötze, wie die Karte zeigt, und legen sie darunter. Danach umgekehrt: Du legst eine Menge Muggelsteine hin, ein Kind zählt und legt die passende Zahlenkarte daneben.",
      "note": {
        "mistake": "Die Kinder verbinden mit der Zahl, die am nächsten steht, statt zu zählen. Bei großen Gruppen verzählen sie sich, weil sie nicht wissen, wo sie angefangen haben. Zahlen, die schon benutzt sind, werden ein zweites Mal verbunden.",
        "words": "Sag: „Zähl erst, dann such die Zahl.“ Frage: „Wie viele sind es in dieser Gruppe? Wo steht diese Zahl?“ Zeig, wie man das erste gezählte Bild mit einem Punkt markiert, damit man weiß, wo man angefangen hat.",
        "watch": "Das leichtere Blatt hat 4 Gruppen mit 1 bis 5 Bildern, das Blatt für alle 4 Gruppen bis 9, das schwerere 5 Gruppen bis 12. Ein Kind, das jede Zahl nur einmal verbindet und bei einer übrigen Zahl nachzählt, arbeitet selbstständig. Bei Zahlen über 10 hilft eine Zahlenreihe auf dem Tisch."
      }
    },
    "K:subitize": {
      "title": "Wie viele auf einen Blick?",
      "objective": "Die Kinder erkennen kleine Mengen von Bildern auf einen Blick, ohne einzeln zu zählen, und kreisen ein, wie viele es sind.",
      "routine": "Blitzlicht mit Muggelsteinen: Unter einem Tuch liegen 1 bis 5 Steine. Du hebst das Tuch zwei Sekunden lang, die Kinder rufen die Zahl. Frag danach: „Wie hast du das so schnell gesehen?“ Dann zeigt ihr Mengen mit den Fingern, ohne zu zählen: „Zeig mir drei! Zeig mir fünf!“",
      "note": {
        "mistake": "Die Kinder tippen jedes Bild an und zählen auch bei zwei oder drei. Bei fünf oder sechs Bildern sehen sie die kleinen Gruppen darin nicht (drei und zwei), also bleibt ihnen nur das Zählen. Manche raten bei größeren Mengen eine Zahl daneben.",
        "words": "Halte das Blatt kurz hoch oder decke ein Kästchen nach zwei Sekunden mit einem Zettel ab: „Wie viele hast du gesehen? WIE hast du sie gesehen?“ Lass gelten: „Zwei und zwei.“ Sag: „Du hast nicht gezählt. Deine Augen wussten es.“",
        "watch": "Das leichtere Blatt hat 4 Aufgaben mit 1 bis 6 Bildern, das Blatt für alle 4 Aufgaben bis 10, das schwerere 6 Aufgaben mit 4 bis 10. Achte auf Lippen und Finger: Wer sie bewegt, zählt noch einzeln. Diese Kinder bleiben bei Mengen bis 4 und bei Würfelbildern."
      }
    },
    "K:subitize#blitzblick": {
      "title": "Blitzblick: Würfelbilder",
      "objective": "Die Kinder erkennen Würfelbilder und Punktbilder auf einen Blick, ohne die Punkte einzeln zu zählen, und kreisen die passende Zahl ein.",
      "routine": "Würfelspiel im Kreis: Ein großer Schaumstoffwürfel wird geworfen, alle rufen sofort die Zahl. Danach legt jedes Kind mit Muggelsteinen ein Würfelbild nach, das du kurz zeigst. Wer mag, erfindet für die Fünf und die Sechs einen Namen („die Fünf ist ein Kreuz mit Mitte“). Zum Schluss Würfelbilder klatschen: dreimal, viermal.",
      "note": {
        "mistake": "Die Kinder zählen jeden Punkt, auch bei der Drei und der Vier. Bei der Sechs zählen viele eine Reihe doppelt. Die Würfelbilder von 7 bis 9 auf den schwereren Blättern kennen sie aus dem Spiel nicht.",
        "words": "Sag: „Nicht zählen, nur schauen!“ Frag: „Welches Würfelbild ist das? Wie sieht die Fünf aus?“ Bei größeren Bildern: „Siehst du eine Fünf darin? Und was ist noch dazugekommen?“ Lob das schnelle Sehen, nicht nur die richtige Zahl.",
        "watch": "Das leichtere Blatt zeigt 4 Würfelbilder von 1 bis 6, das Blatt für alle 4 Bilder bis 9, das schwerere 6 Bilder mit 4 bis 9. Achte darauf, wer bei der Sechs sofort antwortet. Ein Kind, das die Bilder bis 6 auf einen Blick kennt, darf die größeren in zwei Teile zerlegen und so erkennen."
      }
    },
    "K:count-out-n": {
      "title": "Zählen und Anmalen",
      "objective": "Die Kinder lesen die Zahl einer Reihe und malen genau so viele Bilder an, wie die Zahl zeigt, und hören dann auf.",
      "routine": "Einkaufsladen: Du bist die Kundin und bestellst „Bitte vier Äpfel!“. Ein Kind legt die Kastanien-Äpfel einzeln in den Korb und zählt mit. Bei der Zahl sagt es laut „Stopp!“. Dann tauscht ihr: Ein Kind bestellt mit einer Zahlenkarte, die anderen packen ein und prüfen gemeinsam nach.",
      "note": {
        "mistake": "Die Kinder malen alle Bilder der Reihe an. Sie können eine Menge zählen, die schon da ist, hören aber nicht auf, wenn sie bei der Zahl angekommen sind.",
        "words": "Sag: „Die Zahl sagt vier. Mal eins, zwei, drei, vier an. STOPP. Sind es vier? Prüf nach.“ Lass das Kind die Zahl vorher und nachher sagen: „Ich brauche vier. Ich habe vier.“",
        "watch": "Das leichtere Blatt hat 4 Reihen mit je 6 Bildern und Zahlen bis 4, das Blatt für alle 4 Reihen mit 8 Bildern und Zahlen bis 6, das schwerere 5 Reihen mit 9 Bildern und Zahlen bis 8. Achte darauf, wer allein bei der Zahl stoppt. Wer dein „Stopp“ braucht, legt einen Finger auf die Zahl, während die andere Hand malt."
      }
    },
    "K:count-out-n#zehnerfeld-fuellen": {
      "title": "Zehnerfeld füllen",
      "objective": "Die Kinder lesen eine Zahl und malen genau so viele Punkte in ein leeres Zehnerfeld, Reihe für Reihe von links.",
      "routine": "Eierkarton als Zehnerfeld: Schneidet einen Zehner-Eierkarton zurecht (zwei Reihen mit je fünf Mulden). Du nennst eine Zahl, die Kinder legen so viele Muggelsteine hinein, immer erst die obere Reihe von links. Frag: „Ist die obere Reihe voll? Das sind fünf.“ Dann umgekehrt: Wie viele Mulden sind leer?",
      "note": {
        "mistake": "Die Kinder malen die Punkte irgendwo ins Feld und verzählen sich dann. Manche malen zwei Punkte in ein Kästchen oder füllen das ganze Feld.",
        "words": "Sag: „Ein Punkt in ein Kästchen. Fang oben links an und füll erst die obere Reihe.“ Frag bei Zahlen über fünf: „Die obere Reihe ist voll, das sind fünf. Wie viele kommen noch unten dazu?“ Gebrauche „voll“ und „leer“.",
        "watch": "Das leichtere Blatt hat 4 Zehnerfelder mit Zahlen von 1 bis 6, das Blatt für alle 4 Felder mit Zahlen bis 10, das schwerere 6 Felder mit 4 bis 10. Achte darauf, wer die volle Fünferreihe nicht mehr nachzählt: Das Kind nutzt die Fünf als Stütze. Wer die Punkte verstreut malt, legt erst Steine in den Eierkarton."
      }
    },
    "K:compare-size-extremes": {
      "title": "Groß und klein",
      "objective": "Die Kinder vergleichen gleiche Bilder in verschiedenen Größen, kreisen in jeder Reihe das größte ein und auf dem zweiten Blatt jedes große Bild.",
      "routine": "Größensuche im Raum: Jedes Kind holt einen großen und einen kleinen Gegenstand, etwa einen großen und einen kleinen Ball, Bausteine, Kuscheltiere. Legt alle Paare nebeneinander und sagt: „Das ist der große Ball, das ist der kleine.“ Dann stellt ihr drei Dosen der Größe nach auf und zeigt die größte.",
      "note": {
        "mistake": "Die Kinder nehmen das Bild, das ihnen gefällt, oder das erste in der Reihe. Auf dem Blatt „Nur die Großen“ kreisen manche nur ein großes Bild ein und hören auf. Groß sagen viele für alles, auch für lang und hoch.",
        "words": "Lies vor: „Kreise in jeder Reihe das GRÖSSTE Bild ein.“ Frag: „Welches Bild braucht am meisten Platz?“ Sag auch das Gegenteil: „Und welches ist das kleinste?“ Beim zweiten Blatt: „Alle großen einkreisen, die kleinen bleiben.“",
        "watch": "Bei „Groß und klein“ hat das leichtere Blatt 3 Reihen mit je 3 Bildern, das Blatt für alle 4, das schwerere 5 je Reihe. Bei „Nur die Großen“ stehen 3, 4 oder 5 große zwischen kleineren Bildern, die dasselbe zeigen. Achte darauf, wer jedes Bild der Reihe anschaut, bevor es einkreist."
      }
    },
    "K:compare-size-extremes#hoch-und-niedrig": {
      "title": "Hoch und niedrig",
      "objective": "Die Kinder vergleichen, wie hoch Bilder sind, und kreisen in jeder Reihe das höchste ein.",
      "routine": "Türme bauen: Jedes Kind baut aus Bauklötzen einen Turm. Stellt alle Türme auf denselben Boden nebeneinander und vergleicht: „Welcher Turm ist am höchsten? Welcher ist am niedrigsten?“ Dann stellen sich zwei Kinder Rücken an Rücken, ein drittes legt die Hand flach auf die Köpfe und sagt, wer größer ist.",
      "note": {
        "mistake": "Die Kinder kreisen das Bild ein, das auf dem Blatt am weitesten oben steht, nicht das höchste. Hoch und groß werden vermischt; ein breites, niedriges Bild gilt als „höher“, weil es mehr Platz braucht.",
        "words": "Sag: „Hoch heißt: von unten bis oben. Schau, ob alle auf derselben Linie stehen.“ Lass das Kind an jedem Bild mit dem Finger von unten bis ganz oben fahren. Frag: „Welches ist am höchsten? Und welches am niedrigsten?“",
        "watch": "Das leichtere Blatt hat 3 Reihen mit je 3 Bildern, das Blatt für alle und das schwerere je 3 Reihen mit 4 Bildern, die enger beieinander liegen. Achte darauf, ob das Kind die Bilder an ihrer Grundlinie vergleicht. Wer unsicher ist, misst mit einem Steckwürfelturm, den es neben die Bilder hält."
      }
    },
    "K:compare-size-extremes#lang-und-kurz": {
      "title": "Lang und kurz",
      "objective": "Die Kinder vergleichen, wie lang Bilder sind, und kreisen in jeder Reihe das längste ein.",
      "routine": "Schlangen legen: Jedes Kind steckt eine Schlange aus Steckwürfeln, so lang es mag. Legt alle Schlangen nebeneinander, die Köpfe an einer Linie. „Welche ist am längsten? Welche ist am kürzesten?“ Danach legt ihr Seile, Schals und Wollfäden der Länge nach auf den Boden und vergleicht immer vom selben Anfang aus.",
      "note": {
        "mistake": "Die Kinder schauen nur auf ein Ende: Ein Bild, das weiter nach rechts reicht, gilt als länger, auch wenn es weiter rechts anfängt. Lang und groß werden verwechselt; ein dickes, kurzes Bild wird als „länger“ gewählt.",
        "words": "Sag: „Lang heißt: von einem Ende bis zum anderen.“ Lass das Kind jedes Bild mit dem Finger von einem Ende bis zum anderen abfahren. Frag: „Fangen alle an derselben Stelle an? Welches ist am längsten? Welches am kürzesten?“",
        "watch": "Das leichtere Blatt hat 3 Reihen mit je 3 Bildern, das Blatt für alle und das schwerere je 3 Reihen mit 4 Bildern. Achte darauf, wer beide Enden anschaut. Ein Kind, das mit einem Papierstreifen nachmisst, hat eine gute Methode; lass es sie den anderen zeigen."
      }
    },
    "K:order-by-size": {
      "title": "Klein, mittel, groß",
      "objective": "Die Kinder ordnen drei gleiche Bilder nach ihrer Größe und schreiben 1 unter das kleinste, 2 unter das mittlere und 3 unter das größte.",
      "routine": "Die drei Bären: Stellt drei Becher, drei Teller und drei Löffel in klein, mittel und groß bereit. Die Kinder ordnen jede Sorte der Größe nach und sagen, wem was gehört: „Der kleine Becher ist für den kleinen Bären.“ Danach legen sie drei Klötze von klein nach groß und zählen dabei: eins, zwei, drei.",
      "note": {
        "mistake": "Die Kinder finden das kleinste und das größte Bild schnell und raten beim mittleren. Manche schreiben 1, 2, 3 einfach von links nach rechts, ohne auf die Größe zu schauen.",
        "words": "Sag: „Such das kleinste. Das bekommt die 1. Jetzt schau die übrigen an: Welches ist JETZT das kleinste?“ Gebrauche „kleiner als“ und „größer als“: „Das mittlere Bild ist größer als das kleine und kleiner als das große.“",
        "watch": "Alle drei Blätter haben 3 Reihen mit je 3 Bildern; die Kinder schreiben nur die Ziffern 1, 2 und 3. Achte darauf, wer jedes Mal „das kleinste von den übrigen“ sucht: Dieses Kind hat eine Methode und kann zu fünf Bildern weitergehen. Wer rät, legt die drei Bilder erst mit Klötzen nach."
      }
    },
    "K:order-by-size#vom-kleinsten-zum-groessten": {
      "title": "Vom Kleinsten zum Größten",
      "objective": "Die Kinder ordnen vier oder fünf Bilder nach Größe oder Höhe und nummerieren sie, das kleinste oder niedrigste mit 1.",
      "routine": "Orgelpfeifen: Fünf Kinder stellen sich der Größe nach auf, vom kleinsten zum größten. Die anderen prüfen und geben jedem eine Zahlenkarte von 1 bis 5. Dann legt jedes Kind fünf Steckwürfeltürme aus 1 bis 5 Würfeln durcheinander hin und ordnet sie zur Treppe.",
      "note": {
        "mistake": "Bei fünf Bildern finden die Kinder die beiden Enden und vertauschen die mittleren. Manche nummerieren von links nach rechts oder geben einer Zahl zwei Bilder. Bei „Von niedrig nach hoch“ zählen manche das Bild, das oben auf dem Blatt steht, als höchstes.",
        "words": "Sag: „Erst das kleinste: 1. Dann das kleinste von den übrigen: 2.“ Lass jede vergebene Zahl leicht abhaken. Frag: „Ist die 3 kleiner als die 4? Schau noch einmal.“ Für die Höhe: „Von unten bis ganz oben.“",
        "watch": "„Vom Kleinsten zum Größten“ hat auf allen Stufen 3 Reihen mit je 5 Bildern (1 bis 5), „Von niedrig nach hoch“ 3 Reihen mit je 4 Bildern (1 bis 4). Achte darauf, dass jede Zahl in einer Reihe nur einmal vorkommt. Wer die Mitte vertauscht, vergleicht zwei Nachbarn direkt: „Welches ist größer?“"
      }
    },
    "K:heavy-light": {
      "title": "Was wiegt mehr?",
      "objective": "Die Kinder denken an die echten Dinge, entscheiden, welches von zweien schwerer ist, und kreisen es ein.",
      "routine": "Wiegen mit den Händen und der Balkenwaage: Jedes Kind nimmt zwei Dinge, etwa eine Kastanie und einen Bauklotz, in die Hände: „Welches zieht die Hand stärker nach unten?“ Danach legt ihr dieselben Dinge auf die Balkenwaage und schaut, welche Seite sinkt. Nehmt auch einen großen, leeren Karton und einen kleinen, vollen Becher.",
      "note": {
        "mistake": "Die Kinder kreisen das Bild ein, das auf dem Blatt größer gezeichnet ist, statt an das echte Tier zu denken. Schwer und groß halten viele für dasselbe; der leere große Karton gilt als schwerer.",
        "words": "Lies vor: „Denk an die echten Dinge!“ Frag: „Wenn die beiden echten Dinge auf der Balkenwaage lägen: Welche Seite ginge nach unten?“ Sag: „Groß ist, wie viel Platz etwas braucht. Schwer ist, wie stark es nach unten drückt.“",
        "watch": "Das leichtere Blatt und das Blatt für alle haben 3 Paare, das schwerere 4. Auf allen Blättern sind beide Dinge gleich groß gezeichnet, auch wenn sie in echt sehr verschieden sind; genau darüber sollen die Kinder hinausdenken. Achte auf die Begründung: „Das ist schwerer, weil …“. Wer sich nicht entscheiden kann, spielt die Waage mit ausgestreckten Armen."
      }
    },
    "K:numeral-formation#ziffern-nachspuren": {
      "title": "Ziffern nachspuren",
      "objective": "Die Kinder spuren die Ziffern 0 bis 9 nach, beginnen jede am orangen Punkt und folgen den Pfeilen; auf dem schwereren Blatt schreiben sie sie auch allein.",
      "routine": "Ziffern mit dem ganzen Körper: Malt eine große Ziffer mit dem Finger in die Luft, dann mit dem Finger in eine Schale mit Sand oder auf den Rücken eines anderen Kindes, das rät. Legt die Ziffer mit einem Seil auf den Boden und lauft sie ab, immer vom Startpunkt aus. Ein Ziffernvers hilft: „Erst runter, dann rund, fertig ist die Fünf mit Hut.“",
      "note": {
        "mistake": "Die Kinder fangen unten an und malen die Ziffer wie ein Bild, so wird die 8 zu zwei Kreisen übereinander. Spiegelverkehrte 2, 3, 5 und 7 sind in diesem Alter häufig und kein Grund zur Sorge. Die 1 bekommt oft keinen Anstrich und die 7 keinen Querstrich, obwohl die Vorlage beides zeigt.",
        "words": "Frag immer: „Wo fängt sie an? Am orangen Punkt. Wohin zeigt der Pfeil?“ Gib jeder Ziffer einen festen Vers und bleib das ganze Jahr dabei. Sprich beim Spuren mit: „Hoch, runter – die Eins.“",
        "watch": "Das leichtere Blatt zeigt jede Ziffer einmal vor und lässt sie viermal nachspuren; auf dem Blatt für alle spurt das Kind jede Ziffer fünfmal. Auf dem schwereren spurt es einmal, schreibt einmal ab den orangen Punkten und zweimal allein in die leeren Felder. Schau auf die Hand, nicht nur auf das fertige Blatt, und achte auf die Stifthaltung."
      }
    },
    "K:colour-by-number": {
      "title": "Malen nach Zahlen",
      "objective": "Die Kinder lesen die Zahl in jedem Teil eines Bildes, suchen sie im Farbschlüssel und malen den Teil in der passenden Farbe aus.",
      "routine": "Farbschlüssel-Spiel: Lege drei Zahlenkarten mit je einem Farbklecks aus (1 rot, 2 gelb, 3 blau). Du hältst eine Zahl hoch, die Kinder holen einen Gegenstand in dieser Farbe aus dem Raum. Dann legt ihr mit bunten Muggelsteinen ein Bild nach Zahlen auf eine Vorlage mit großen, nummerierten Feldern.",
      "note": {
        "mistake": "Die Kinder malen, wie das Ding sein soll („Gras ist grün“), nicht nach der Zahl. Sie verwechseln 6 und 9 oder malen ein Nachbarfeld an, weil sie die Zahl darin nicht gesucht haben. Kleine Felder bleiben leer.",
        "words": "Sag: „Such die Zahl im Feld. Such dieselbe Zahl im Farbschlüssel. Welche Farbe steht dort?“ Arbeitet eine Farbe nach der anderen: „Such dir eine Zahl aus und mal erst alle ihre Felder an. Welche Farbe hat sie im Schlüssel?“",
        "watch": "Bei „Malen nach Zahlen“ mit Formen hat das leichtere Blatt 3 Farben und 9 Formen, das Blatt für alle 4 Farben und 12 Formen, das schwerere 5 Farben mit Zahlen bis 9. Bei den Bildern steht die Stufe im Bild selbst: wenige große Felder oder viele kleine. Achte darauf, wer für jedes Feld in den Schlüssel schaut; ein großes Bild darf über zwei Einheiten fertig werden."
      }
    },
    "K:dot-to-dot-sequence": {
      "title": "Von Punkt zu Punkt",
      "objective": "Die Kinder verbinden nummerierte Punkte in der Zählreihenfolge, beginnend am orangen Punkt, bis ein Bild entsteht.",
      "routine": "Zahlenweg: Legt Zahlenkarten von 1 bis 10 kreuz und quer auf den Boden. Ein Kind läuft von der 1 zur 2 zur 3 und spannt dabei ein Wollknäuel; alle zählen laut mit. Am Ende seht ihr die Form, die der Faden macht. Dann darf ein Kind die Karten neu legen und ein anderes läuft.",
      "note": {
        "mistake": "Die Kinder verbinden einen Punkt mit dem nächstgelegenen Punkt statt mit der nächsten Zahl. Sie verlieren die Stelle, wenn sie den Stift absetzen. Bei Zahlen über 10 lesen manche 12 als 21.",
        "words": "Sag: „Sag die Zahl, auf der du bist. Welche Zahl kommt danach? Such sie, BEVOR du malst.“ Ein Finger bleibt auf dem Punkt, die Augen suchen die nächste Zahl. Die Zahlenreihe unten hilft: „Schau unten: Was kommt nach der 6?“",
        "watch": "„Von Punkt zu Punkt: 1 bis 10“ hat auf dem leichteren Blatt und dem Blatt für alle den orangen Startpunkt und die Zahlenreihe unten; auf dem schwereren fehlen beide Hilfen. Das zweite Blatt geht bis 20; gib es nur Kindern, die bis 10 sicher verbinden. Schau auf die ersten drei Linien: Wer vorher die nächste Zahl sucht, kommt allein ans Ziel."
      }
    },
    "K:count-forward-missing": {
      "title": "Fehlende Zahlen bis 10",
      "objective": "Die Kinder zählen einen Zahlenstreifen von 1 bis 10 entlang und schreiben die Zahlen, die fehlen, in die Lücken.",
      "routine": "Zahlenteppich oder Zahlenreihe auf dem Boden: Legt Karten von 1 bis 10 in eine Reihe und dreht zwei um, während die Kinder die Augen schließen. „Welche Zahlen schlafen?“ Danach hüpft ein Kind von Feld zu Feld und alle zählen mit. Zählt auch ab einer anderen Zahl los: „Fang bei 4 an!“",
      "note": {
        "mistake": "Die Kinder können von 1 an zählen, wissen aber nicht, was nach einer Zahl in der Mitte kommt; für die Lücke nach der 7 flüstern sie wieder ab 1. Stehen zwei Lücken nebeneinander, schreiben manche nur eine Zahl.",
        "words": "Frag: „Was kommt direkt nach der 7? Sag es, ohne bei 1 anzufangen.“ Zählt oft gemeinsam ab verschiedenen Zahlen weiter: „Fang bei 6 an: sieben, acht, neun.“ Frag auch: „Welche Zahl kommt VOR der 5?“",
        "watch": "Das leichtere Blatt hat 4 Streifen mit je 2 einzelnen Lücken, das Blatt für alle 5 Streifen mit 3 Lücken, das schwerere 5 Streifen mit 4 Lücken, manche direkt nebeneinander. Achte darauf, wer bei jeder Lücke ab 1 flüstert: Dieses Kind braucht viele kurze Runden „Fang bei … an“."
      }
    },
    "K:before-after-back#countdown": {
      "title": "Countdown: rückwärts von 10",
      "objective": "Die Kinder zählen von 10 rückwärts bis 1 und verbinden dabei die Punkte in dieser Reihenfolge, bis ein Bild entsteht.",
      "routine": "Raketenstart: Alle hocken sich hin und zählen langsam von 10 rückwärts, bei jeder Zahl richten sie sich ein Stück auf, bei „null“ springen alle hoch. Dann legt ihr Zahlenkarten von 10 bis 1 als Treppe auf den Boden und steigt sie Stufe für Stufe hinunter. Zählt auch beim Aufräumen rückwärts.",
      "note": {
        "mistake": "Beim Rückwärtszählen springen die Kinder von 10 auf 8 oder zählen plötzlich wieder vorwärts. Auf dem Blatt verbinden sie die 10 mit der nächstgelegenen Zahl oder beginnen bei der 1.",
        "words": "Sag: „Wir zählen wie die Rakete: zehn, neun, acht …“ Frag: „Du bist bei 7. Welche Zahl kommt beim Rückwärtszählen?“ Sag „eins weniger“ für den nächsten Schritt.",
        "watch": "Das leichtere Blatt und das Blatt für alle haben den orangen Startpunkt bei 10 und eine Zahlenreihe von 10 bis 1; auf dem schwereren fehlen beide Hilfen. Achte darauf, wer ohne Zahlenreihe sicher rückwärts zählt. Wer stockt, zählt die Reihe erst laut mit dir und zeigt dabei auf jede Zahl."
      }
    },
    "K:compare-groups": {
      "title": "Paare bilden: mehr, weniger oder gleich viele",
      "objective": "Die Kinder verbinden jedes Bild einer Reihe mit einem Partner in der anderen Reihe, kreisen die Reihe mit mehr ein und malen den Stern an, wenn es gleich viele sind.",
      "routine": "Paare im Kreis: Eine Gruppe Kinder bekommt Hüte, die andere Schals. Jedes Hutkind sucht sich ein Schalkind und fasst es an der Hand. „Hat jeder einen Partner? Wer bleibt übrig? Sind es mehr Hüte oder mehr Schals?“ Dann legt ihr zwei Reihen Muggelsteine untereinander und verbindet sie mit Wollfäden.",
      "note": {
        "mistake": "Die Kinder kreisen die Reihe ein, die länger aussieht oder größere Bilder hat. Beim Verbinden ziehen sie zwei Linien zum selben Bild. Ist es gleich viel, kreisen sie trotzdem eine Reihe ein und malen den Stern nicht an.",
        "words": "Sag: „Jedes Bild bekommt EINEN Partner.“ Frag: „Bleibt eins übrig? In welcher Reihe? Dann sind dort mehr.“ Für den Stern: „Hat jedes Bild einen Partner und keins bleibt übrig? Dann sind es gleich viele.“ Gebrauche „mehr“, „weniger“, „gleich viele“.",
        "watch": "Das leichtere Blatt hat 5 Aufgaben mit 1 bis 5 Bildern je Reihe, das Blatt für alle 5 Aufgaben bis 10, das schwerere 6 Aufgaben mit 6 bis 10 Bildern, die sich nur um eins oder zwei unterscheiden, darunter zwei mit gleich vielen. Achte darauf, wer verbindet, bevor es entscheidet."
      }
    },
    "K:compare-groups#mehr-oder-weniger": {
      "title": "Mehr oder weniger?",
      "objective": "Die Kinder vergleichen zwei Gruppen und kreisen auf dem einen Blatt die Gruppe mit mehr, auf dem anderen die Gruppe mit weniger ein.",
      "routine": "Zwei Teller, zwei Kinder: Jedes Kind greift eine Handvoll Kastanien und legt sie auf seinen Teller. „Wer hat mehr? Wie können wir das prüfen?“ Legt die Kastanien paarweise nebeneinander oder zählt beide. Dann fragst du andersherum: „Wer hat weniger?“ Wiederholt mit wenigen großen und vielen kleinen Dingen.",
      "note": {
        "mistake": "Die Kinder wählen die Gruppe, die mehr Platz braucht oder größere Bilder hat. „Weniger“ ist für viele ein neues Wort; auf dem Blatt „Welche Gruppe hat weniger?“ kreisen sie wieder die größere Gruppe ein.",
        "words": "Frag: „Welche Gruppe hat MEHR? Wie können wir das prüfen?“ Prüft durch Zählen oder Paare bilden. Lies beim zweiten Blatt das Wort WENIGER betont vor: „Heute suchen wir die Gruppe, in der WENIGER sind.“",
        "watch": "Beide Blätter haben 3 Aufgaben. Auf dem leichteren sind es 1 bis 6 Bilder mit deutlichem Unterschied, auf dem Blatt für alle 2 bis 10, auf dem schwereren 4 bis 12, und die Gruppen unterscheiden sich oft nur um eins. Achte darauf, wer zählt oder Paare bildet, bevor es einkreist. Wer schnell und falsch antwortet, zieht Verbindungslinien."
      }
    },
    "K:compare-groups#gleich-viele-finden": {
      "title": "Gleich viele finden",
      "objective": "Die Kinder vergleichen mehrere Gruppen in einer Reihe und kreisen die beiden Gruppen ein, in denen gleich viele sind.",
      "routine": "Gleich-viele-Spiel: Auf dem Tisch liegen mehrere Schalen mit 2 bis 6 Knöpfen. Jedes Kind sucht zwei Schalen mit gleich vielen und prüft, indem es die Knöpfe paarweise nebeneinanderlegt. Danach würfelt ihr: Wer findet eine Schale mit so vielen Knöpfen, wie der Würfel zeigt?",
      "note": {
        "mistake": "Die Kinder kreisen zwei Gruppen mit demselben Bild ein, auch wenn die Anzahl nicht stimmt, oder zwei Gruppen, die gleich lang aussehen. Manche kreisen nur eine Gruppe ein.",
        "words": "Sag: „Es kommt nicht darauf an, was die Bilder zeigen, sondern wie viele es sind.“ Frag: „Wie viele sind hier? Und dort? Sind es gleich viele?“ Bei der Antwort den ganzen Satz: „Hier sind vier und dort sind vier. Das sind gleich viele.“",
        "watch": "Jedes Blatt hat 3 Reihen. Auf dem leichteren haben die Gruppen 1 bis 5 Bilder, auf dem Blatt für alle 2 bis 8, auf dem schwereren 3 bis 10. Achte darauf, wer jede Gruppe zählt und sich die Zahl merkt. Wer bei größeren Gruppen den Überblick verliert, schreibt die Zahl klein neben jede Gruppe."
      }
    },
    "K:conservation": {
      "title": "Gleich viele? Zählen und prüfen",
      "objective": "Die Kinder zählen zwei Gruppen, eine in einer Reihe und eine verstreut, schreiben beide Zahlen auf und entscheiden, ob es gleich viele sind.",
      "routine": "Zauberei mit Steinen: Leg vor den Augen der Kinder fünf Muggelsteine in eine Reihe und fünf daneben. „Gleich viele?“ Dann schiebst du eine Reihe weit auseinander. „Und jetzt? Habe ich einen dazugelegt oder weggenommen?“ Die Kinder zählen nach. Lasst die Kinder selbst zaubern und die anderen prüfen.",
      "note": {
        "mistake": "Die Kinder sagen, die verstreute Gruppe habe mehr, weil sie mehr Platz braucht. In der verstreuten Gruppe lassen viele ein Bild aus oder zählen eines doppelt. Manche kreisen das Häkchen ein, ohne die Zahlen zu vergleichen.",
        "words": "Frag beim Verschieben: „Habe ich eins dazugetan? Eins weggenommen? Also, wie viele sind es jetzt?“ Sag: „Wenn man sie nur anders hinlegt, bleiben es gleich viele.“ Für die verstreute Gruppe: „Mach bei jedem gezählten Bild einen Punkt.“",
        "watch": "Jedes Blatt hat 3 Aufgaben: das leichtere mit 3 bis 6 Bildern je Gruppe, das Blatt für alle mit 4 bis 8, das schwerere mit 5 bis 10. Achte darauf, wer die beiden geschriebenen Zahlen anschaut, bevor es ✓ oder ✗ einkreist. Ein Kind, das schon vor dem Zählen sagt „das bleibt gleich“, hat die Idee verstanden."
      }
    },
    "K:compare-groups#groessere-zahl": {
      "title": "Male die größere Zahl aus",
      "objective": "Die Kinder vergleichen in jedem Feld zwei Zahlen und malen die größere aus.",
      "routine": "Zahlenhäuser bauen: Jedes Kind zieht eine Zahlenkarte und baut einen Turm mit so vielen Steckwürfeln. Zwei Kinder stellen ihre Türme nebeneinander: „Welcher Turm ist höher? Welche Zahl ist größer?“ Dann legt ihr die Zahlenkarten an den Zahlenteppich: Die größere Zahl liegt weiter hinten.",
      "note": {
        "mistake": "Die Kinder malen die Zahl aus, die links steht, oder die, die ihnen gefällt. Manche halten 6 und 9 für gleich oder verwechseln „größer“ mit „größer gedruckt“.",
        "words": "Frag: „Welche Zahl kommt beim Zählen später? Die ist größer.“ Lass bei Unsicherheit beide Zahlen mit Steckwürfeln bauen: „Welcher Turm ist höher?“ Sag den ganzen Satz: „Acht ist mehr als zwei.“",
        "watch": "Jedes Blatt hat 6 Felder mit je zwei Zahlen. Für die Vorschule ist das leichtere Blatt gedacht, mit Zahlen bis 10. Achte darauf, ob das Kind die Zahlenreihe zu Hilfe nimmt oder die Zahlen schon kennt. Wer sicher ist, sagt dir zu jedem Feld auch, wie viel mehr es sind."
      }
    },
    "K:shape-naming": {
      "title": "Formen benennen",
      "objective": "Die Kinder erkennen Kreis, Quadrat, Dreieck und Rechteck, auch gedreht und schmal, kreisen den richtigen Namen ein und malen Formen nach einem Farbcode aus.",
      "routine": "Formen fühlen: In einem Fühlsäckchen liegen Legeplättchen (Kreis, Quadrat, Dreieck, Rechteck). Ein Kind tastet, beschreibt („drei Ecken, gerade Seiten“) und rät die Form, bevor es sie herauszieht. Dann dreht ihr ein Dreieck auf die Spitze: „Ist es immer noch ein Dreieck?“ Legt die Formen mit Seilen groß auf den Boden.",
      "note": {
        "mistake": "Die Kinder erkennen ein Dreieck nur, wenn es flach auf einer Seite liegt; auf der Spitze ist es „kein Dreieck“, und ein gedrehtes Quadrat wird zur „Raute“. Ein schmales Rechteck halten manche für ein Quadrat, weil es vier Ecken hat.",
        "words": "Dreh eine Form in der Hand und frag: „Ist es immer noch ein Dreieck? Warum?“ Begründe immer: „Drei gerade Seiten, drei Ecken – ein Dreieck.“ Für das Quadrat: „Vier gleich lange Seiten.“ Lies die Namen auf den Karten vor; die Kinder kreisen das Wort ein, das du sagst.",
        "watch": "Beim Benennen hat das leichtere Blatt 4 Karten mit je 2 Namen, das Blatt für alle 6 Karten mit 3 Namen und mehr gedrehte und schmale Formen, das schwerere auch das Sechseck. Beim Farbcode sind es 3, 4 und 5 Formen. Hör hin, was die Kinder zur gedrehten Form sagen: Wer Seiten zählt, nutzt die Regel."
      }
    },
    "K:scene-search#formen-in-der-umwelt": {
      "title": "Formen in der Umwelt",
      "objective": "Die Kinder schauen sich Bilder von Alltagsdingen an und malen bei jedem die Form an, die es hat: den Kreis oder das Rechteck.",
      "routine": "Formenspaziergang durch die Kita: Die Kinder suchen Kreise (Uhr, Teller, Trommel) und Rechtecke (Tür, Fenster, Buch, Tafel). Jedes gefundene Ding wird mit einem runden oder eckigen Klebepunkt markiert. Zurück im Kreis legt ihr mitgebrachte Dinge auf zwei Tücher: hier rund, dort eckig.",
      "note": {
        "mistake": "Die Kinder schauen auf das ganze Ding statt auf seine Form: Die Pizza ist „Essen“, nicht rund. Bei schräg gezeichneten Dingen sind sie unsicher. Manche malen beide Formkarten an.",
        "words": "Frag: „Fahr mit dem Finger um den Rand. Ist er rund wie ein Kreis oder hat er Ecken wie ein Rechteck?“ Sag den ganzen Satz: „Die Uhr ist rund wie ein Kreis. Die Tür ist ein Rechteck.“ Lies die beiden Wörter vor, bevor das Kind malt.",
        "watch": "Das leichtere Blatt hat 6 Bilder, je zur Hälfte rund und eckig, das Blatt für alle und das schwerere je 8 Bilder. Achte darauf, wer bei jedem Bild nur eine Form anmalt und es begründen kann. Wer sicher ist, sucht im Raum ein Ding für jede Form und zeigt es den anderen."
      }
    },
    "K:count-sides": {
      "title": "Seiten zählen",
      "objective": "Die Kinder zählen die geraden Seiten einer Form, schreiben die Zahl auf und verbinden Formen mit der Zahl ihrer Seiten.",
      "routine": "Formen legen mit Stäben: Jedes Kind bekommt Eisstiele oder Trinkhalme und legt ein Dreieck, ein Viereck, ein Fünfeck. „Wie viele Stäbe hast du gebraucht? So viele Seiten hat die Form.“ Danach lauft ihr eine Form aus Seil am Boden ab und zählt bei jeder neuen Seite laut weiter.",
      "note": {
        "mistake": "Die Kinder zählen rund um die Form und wissen nicht mehr, wo sie angefangen haben, also wird eine Seite doppelt gezählt. Manche zählen Seiten und Ecken zusammen oder sagen, ein Kreis habe eine Seite.",
        "words": "Sag: „Mach einen Strich an die Seite, wo du anfängst. Fahr jede Seite mit dem Finger nach und zähle. Hör an deinem Strich auf.“ Frag: „Ist eine Seite gerade? Wie viele gerade Seiten hat dann ein Kreis?“",
        "watch": "Beim Seitenzählen hat das leichtere Blatt 4 Formen mit wenigen Seiten, das Blatt für alle und das schwerere zeigen auch Formen mit 5 bis 8 Seiten. Beim Verbinden gibt es auf dem leichteren nur die Zahlen 3 und 4, dann 3 bis 5, auf dem schwereren 3 bis 6. Prüfe zuerst die Formen mit vielen Seiten: Dort zeigt sich das Doppelzählen."
      }
    },
    "2:solids-in-real-life#koerper-erkennen": {
      "title": "Kugel, Würfel, Zylinder, Kegel",
      "objective": "Die Kinder verbinden jeden Körper mit einem Gegenstand, der dieselbe Form hat, malen die Körper nach dem Farbcode an und sagen ihre Namen.",
      "routine": "Körperkiste: Sammelt Ball, Spielwürfel, Dose, Partyhütchen, Bauklötze und Kegel aus dem Turnraum. Die Kinder sortieren: Was rollt? Was kann man stapeln? Was rollt nur im Kreis? Gebt jeder Gruppe ihren Namen: Kugel, Würfel, Zylinder, Kegel. Lasst die Dose liegend und stehend rollen.",
      "note": {
        "mistake": "Die Kinder nennen die Kugel „Kreis“ und den Würfel „Quadrat“, weil sie die flache Form kennen. Eine liegende Dose erkennen sie nicht als Zylinder. Kegel und spitze Dinge werden verwechselt.",
        "words": "Benenne jeden Körper mit einem Ding: „Ein Ball ist eine Kugel. Eine Dose ist ein Zylinder. Ein Partyhütchen ist ein Kegel.“ Frag: „Kann er rollen? Hat er Ecken? Hat er eine glatte Fläche, auf der er stehen kann?“ Sag: „Einen Kreis kann man nur malen oder legen, eine Kugel kann man in die Hand nehmen und rollen.“",
        "watch": "Auf dem leichteren Blatt kommt jeder Körper zweimal vor und die Dinge sind die bekannten (Ball, Dose, Würfel, Partyhütchen); auf dem Blatt für alle dreimal und auch gedreht. Das schwerere zeigt andere Dinge und Körper, die nicht im Farbcode sind und weiß bleiben. Lass die Kinder jeden Namen laut sagen."
      }
    },
    "K:compose-shapes": {
      "title": "Formen legen: Tangram",
      "objective": "Die Kinder legen aus Tangramteilen Figuren, drehen und wenden die Teile dabei und zeichnen ein, wo zwei oder drei Teile in einer Form aneinanderstoßen.",
      "routine": "Legespiel mit Holzformen: Jedes Kind bekommt zwei gleiche Dreiecke und probiert, was es daraus legen kann (ein Quadrat, ein größeres Dreieck, ein Haus). Dann legt ihr mit einem großen Tangram aus Pappe gemeinsam eine Katze nach. Zeig dabei: Teile darf man drehen und umdrehen.",
      "note": {
        "mistake": "Die Kinder legen ein Teil so hin, wie es vom Blatt kommt, und geben auf, wenn es nicht passt; ans Drehen oder Umdrehen denken sie nicht. Auf dem Zeichenblatt ziehen sie Linien, wo keine zwei Teile aneinanderstoßen können. Beim Ausschneiden geht eine Ecke verloren.",
        "words": "Sag: „Dreh es. Dreh es um. Schieb es.“ Benenne, was passiert ist: „Zwei kleine Dreiecke sind ein Quadrat geworden.“ Frag: „Welches Teil passt in diese Ecke? Wo ist die lange Seite?“",
        "watch": "Das Zeichenblatt zeigt auf allen Stufen 4 Formen, zwei aus 2 und zwei aus 3 Teilen. Beim Ausschneide-Tangram hat das leichtere Blatt eine Figur mit Hilfslinien, das Blatt für alle zwei Figuren mit Hilfslinien, das schwerere zwei Figuren nur mit Umriss. Schneide die Teile für Kinder, die noch nicht sicher auf der Linie schneiden, vorher aus."
      }
    },
    "K:mirror-image": {
      "title": "Spieglein, Spieglein",
      "objective": "Die Kinder schauen sich ein Bild an und kreisen unter mehreren Bildern das ein, das es so zeigt, wie ein Spiegel es zeigen würde.",
      "routine": "Spiegel-Spiel: Zwei Kinder stehen sich gegenüber; eines bewegt sich langsam, das andere macht alles spiegelbildlich nach. Dann stellt ihr kleine Kinderspiegel aus Kunststoff neben Tierbilder: „Wohin schaut der Hund? Wohin schaut der Hund im Spiegel?“ Zum Schluss Klecksbilder: Farbe auf eine Hälfte, Blatt falten, öffnen.",
      "note": {
        "mistake": "Die Kinder kreisen das Bild ein, das genau gleich ist, oder das Bild, das auf dem Kopf steht. Dass ein Spiegel links und rechts tauscht, oben und unten aber lässt, sehen sie noch nicht.",
        "words": "Halte einen Kinderspiegel aus Kunststoff neben das Bild und frag: „Nach welcher Seite zeigt das Bild? Und wohin zeigt es im Spiegel?“ Sag: „Im Spiegel tauschen links und rechts. Oben bleibt oben.“",
        "watch": "Das leichtere Blatt und das Blatt für alle haben je 4 Reihen, das schwerere 5. Schau, welches falsche Bild ein Kind wählt: Das gleiche Bild heißt, es hat das Tauschen nicht gesehen; das kopfstehende heißt, es dreht statt zu spiegeln. Lass es mit dem Spiegel nachprüfen."
      }
    },
    "K:patterns": {
      "title": "Was kommt als Nächstes?",
      "objective": "Die Kinder lesen ein Muster laut, finden den Teil, der sich wiederholt (AB oder ABC), und kreisen ein, was als Nächstes kommt.",
      "routine": "Körpermuster im Kreis: klatschen, stampfen, klatschen, stampfen … Die Kinder machen mit und setzen fort, wenn du aufhörst. Dann ein ABC-Muster: klatschen, stampfen, Hände hoch. Danach legt jedes Kind eine Kette aus Perlen oder Steckwürfeln im Muster rot-blau oder rot-blau-gelb, und ein anderes setzt sie fort.",
      "note": {
        "mistake": "Die Kinder schauen nur auf das letzte Bild und wählen eines, das anders ist; das klappt bei AB-Mustern und scheitert bei ABC. Andere nehmen immer das erste Bild der Reihe.",
        "words": "Lest das Muster gemeinsam laut, sagt bei jedem Bild seinen Namen und tippt dabei darauf. Hör mitten im Muster auf und lass die Kinder das nächste sagen. Frag: „Welcher Teil kommt immer wieder?“ und nenne ihn „den Musterteil“.",
        "watch": "„Was kommt als Nächstes?“ (AB) und „ABC-Muster“ haben auf dem leichteren Blatt und dem Blatt für alle 4 Reihen, auf dem schwereren 5. Achte darauf, wer dir den Musterteil sagen kann, nicht nur das nächste Bild. Wer die Reihe richtig spricht und falsch einkreist, spricht das nächste Wort laut, bevor es sucht."
      }
    },
    "K:patterns#aabb-muster": {
      "title": "AABB-Muster",
      "objective": "Die Kinder setzen Muster fort, in denen jedes Bild doppelt kommt, und finden in einer Lücke mitten im Muster das Bild, das fehlt.",
      "routine": "Doppelschritt-Tanz: zweimal klatschen, zweimal stampfen, zweimal klatschen … Danach legt ihr mit Bauklötzen eine Straße: zwei rote, zwei blaue, zwei rote. Ein Kind schließt die Augen, du nimmst einen Klotz aus der Mitte weg, und das Kind findet heraus, welcher fehlt.",
      "note": {
        "mistake": "Die Kinder lesen das Muster als AB und wählen nach einem Bild das andere, obwohl es zweimal kommen müsste. Bei der Lücke in der Mitte schauen sie nur nach links oder wählen das Bild, das am Ende der Reihe steht.",
        "words": "Lest gemeinsam, sagt jedes Bild beim Namen und betont die Paare mit einem Klatschen nach jedem Paar. Frag: „Wie oft kommt jedes Bild hintereinander?“ Bei der Lücke: „Was steht davor? Was steht danach? Was muss in die Mitte?“",
        "watch": "Das „AABB-Muster“ und „Muster vervollständigen“ haben auf dem leichteren Blatt und dem Blatt für alle je 4 Reihen, auf dem schwereren 5. Achte darauf, wer bei der Lücke beide Seiten anschaut. Wer das kann, erfindet ein eigenes Doppelmuster mit Steckwürfeln für ein anderes Kind."
      }
    },
    "K:patterns#gross-klein-muster": {
      "title": "Groß-klein- und Auf-und-ab-Muster",
      "objective": "Die Kinder erkennen Muster, in denen nicht das Bild wechselt, sondern seine Größe oder ob es richtig herum oder auf dem Kopf steht, und kreisen ein, was als Nächstes kommt.",
      "routine": "Groß-klein-Spiel: Die Kinder stehen in einer Reihe, abwechselnd groß (auf Zehenspitzen) und klein (in der Hocke); das nächste Kind macht weiter. Danach legt ihr große und kleine Muggelsteine im Wechsel. Für Auf und ab dreht ihr Bilderkarten abwechselnd richtig herum und kopfüber.",
      "note": {
        "mistake": "Die Kinder sehen nur, dass alle Bilder dasselbe zeigen, und kreisen irgendeines ein. Beim Auf-und-ab-Muster halten manche das Bild, das auf dem Kopf steht, für ein „falsches“ Bild und wählen es nie.",
        "words": "Frag: „Was ändert sich hier? Das Bild bleibt gleich. Was dann?“ Lest laut: „Groß, klein, groß, klein …“ oder „Richtig herum, auf dem Kopf, richtig herum …“ Bei der Auswahl: „Brauchen wir jetzt das Bild, das richtig herum steht, oder das auf dem Kopf?“",
        "watch": "Beide Blätter haben auf dem leichteren Blatt und dem Blatt für alle 4 Reihen, auf dem schwereren 5, mit je zwei Bildern zur Auswahl. Achte darauf, wer sagen kann, was sich ändert. Ein Kind, das Größe und Lage erkennt, sucht im Raum ein Muster, etwa an Vorhang, Teppich oder Zaun."
      }
    },
    "K:ordinal-position": {
      "title": "Erster, Zweiter, Dritter",
      "objective": "Die Kinder zählen von der markierten Stelle aus und finden das Bild an der genannten Stelle: Sie kreisen es ein oder machen das Zeichen, das auf dem Plättchen steht.",
      "routine": "Wettlauf ohne Sieger: Fünf Kinder stellen sich hintereinander an eine Fahne. „Wer ist Erster? Wer ist Dritter?“ Dann drehen sich alle um und laufen zur anderen Seite: Jetzt ist ein anderer Erster. Die übrigen Kinder geben Aufträge: „Der Vierte darf klatschen!“",
      "note": {
        "mistake": "Die Kinder zählen immer von links, egal wo Pfeil oder Fahne stehen. Bei „3.“ kreisen manche drei Bilder ein statt das eine Bild an der dritten Stelle. Auf dem Plättchen-Blatt machen manche das Zeichen bei jedem gezählten Bild.",
        "words": "Frag zuerst: „Wo fängt die Reihe an? Such den Pfeil.“ Dann: „Erster, Zweiter, Dritter – der DRITTE ist nur dieser eine.“ Trenne die Wörter: „Drei sagt, wie viele. Der Dritte sagt, welcher.“ Lies „4.“ als „der Vierte“.",
        "watch": "Beim Einkreisen gehen die Reihen auf dem leichteren Blatt bis zum 5., auf dem Blatt für alle bis zum 7., auf dem schwereren bis zum 9. Platz. Bei „Finde den Platz“ hat jede Reihe zwei Plättchen; Kreis und Kreuz kommen auf allen Stufen vor, auf dem schwereren auch der Haken. Achte darauf, wer vor dem Zählen den Anfang sucht."
      }
    },
    "K:ordinal-position#an-welcher-stelle": {
      "title": "An welcher Stelle?",
      "objective": "Die Kinder zählen vom Pfeil aus die Stellen in einer Reihe gleicher Bilder ab und schreiben in jeden Kreis, an welcher Stelle das Bild darüber steht.",
      "routine": "Zug fahren: Die Kinder stellen sich als Waggons hinter die Lok (ein Kind mit Pfeilschild). Jeder Waggon sagt seine Stelle: „Ich bin der Zweite.“ Dann hängen Wäscheklammern mit Zahlen an die Kinder. Zum Schluss klebt ihr Zahlen an fünf Stühle in einer Reihe und setzt Kuscheltiere auf bestimmte Plätze.",
      "note": {
        "mistake": "Die Kinder zählen nur die Bilder mit Kreis und schreiben 1, 2, 3, statt die Stelle in der ganzen Reihe zu zählen. Manche fangen auf der falschen Seite an oder schreiben die Zahl in den falschen Kreis.",
        "words": "Sag: „Fang beim Pfeil an. Zähl jedes Bild, auch die ohne Kreis: Erster, Zweiter, Dritter … Bei welchem steht der Kreis?“ Zeig auf einen Kreis und frag: „An welcher Stelle steht das Bild über diesem Kreis?“ Lass im ganzen Satz antworten: „Es steht an der … Stelle.“",
        "watch": "Jedes Blatt hat 3 Reihen. Das leichtere hat 5 Bilder mit 2 Kreisen je Reihe, das Blatt für alle 6 Bilder mit 3 Kreisen, das schwerere 8 Bilder mit 3 Kreisen. Achte darauf, wer immer vom Pfeil aus zählt. Wer nur die Kreise zählt, tippt jedes Bild der Reihe an und spricht dabei mit dir."
      }
    },
    "K:classify-count-kinds": {
      "title": "Jede Sorte zählen",
      "objective": "Die Kinder schauen sich eine gemischte Gruppe von Bildern an, zählen jede Sorte für sich und schreiben auf, wie viele es von jeder sind.",
      "routine": "Aufräum-Sortieren: Kippt eine Kiste mit Tieren, Autos und Bausteinen auf den Teppich. Die Kinder sortieren in drei Kisten und zählen dann jede Sorte: „Wie viele Autos? Wie viele Tiere?“ Haltet die Zahlen mit Zahlenkarten vor jeder Kiste fest und fragt: „Von welcher Sorte haben wir am meisten?“",
      "note": {
        "mistake": "Die Kinder zählen alles auf dem Blatt zusammen oder verlieren bei einer Sorte den Überblick, weil die Bilder durcheinander liegen. Ein Bild wird doppelt oder gar nicht gezählt.",
        "words": "Sag: „Wir zählen jetzt NUR diese Sorte.“ Zeig auf ein Bild: „Ist das dieselbe Sorte? Dann mach einen Punkt drauf.“ Zeig, wie man jedes gezählte Bild abstreicht, mit einer Farbe je Sorte. Frag danach: „Von welcher Sorte gibt es am meisten?“",
        "watch": "Bei „Jede Sorte zählen“ hat das leichtere Blatt 2 Sorten, das Blatt für alle 3, das schwerere 4; „Ich sehe was“ hat 3, 4 und 5 Sorten mit bis zu 9 Bildern je Sorte. Achte darauf, wer abstreicht. Wer abstreicht und sich trotzdem verzählt, zählt laut mit dir; wer nicht abstreicht, bekommt für jede Sorte einen Buntstift."
      }
    },
    "K:tally-marks": {
      "title": "Strichlisten machen und lesen",
      "objective": "Die Kinder halten eine Anzahl mit Strichen fest, bündeln je fünf Striche, indem der fünfte quer über die vier anderen geht, und lesen eine Strichliste als Zahl.",
      "routine": "Wetter- oder Frühstücksliste: Am Morgen macht jedes Kind an der Tafel einen Strich bei „Brot“ oder „Müsli“. Beim fünften Strich sagt ihr gemeinsam: „Vier stehen, der fünfte macht das Tor zu.“ Am Ende zählt ihr die Bündel: „Fünf … sechs, sieben.“ Legt Fünferbündel auch mit Eisstielen nach.",
      "note": {
        "mistake": "Die Kinder malen fünf senkrechte Striche und streichen sie mit einem sechsten durch, so ist jedes Bündel sechs wert. Andere bündeln nie und malen eine lange Reihe einzelner Striche. Beim Lesen zählen sie im Bündel jeden Strich einzeln.",
        "words": "Sprich beim Malen mit: „Eins, zwei, drei, vier – und das Tor zu.“ Sag: „Der Querstrich ist der fünfte. Er ist kein Extrastrich.“ Zum Lesen: „Ein Bündel ist fünf. Fünf … sechs, sieben.“",
        "watch": "Beide Blätter haben auf dem leichteren 4 Aufgaben mit 1 bis 6, auf dem Blatt für alle 4 Aufgaben mit 2 bis 10, auf dem schwereren 6 Aufgaben mit 4 bis 10. Zähl beim Malen die senkrechten Striche, bevor der Querstrich kommt. Beim Lesen hör hin, ob das Kind für ein Bündel sofort „fünf“ sagt."
      }
    },
    "K:estimate": {
      "title": "Gut geschätzt",
      "objective": "Die Kinder schauen eine Menge an, kreisen ohne zu zählen die bessere von zwei Schätzungen ein und zählen danach nach.",
      "routine": "Schätzglas: Stell ein Glas mit Kastanien oder Korken in die Mitte. Jedes Kind sagt eine Schätzung, du schreibst sie auf. Dann zählt ihr gemeinsam nach, immer zehn in einen Zehner-Eierkarton. „Wessen Zahl war nah dran?“ Wiederholt mit einer kleinen Menge (etwa 8) und einer großen (etwa 25).",
      "note": {
        "mistake": "Die Kinder zählen heimlich, bevor sie schätzen, weil sie recht haben wollen. Oder sie sagen eine Fantasiezahl („hundert“) für zehn Dinge. Nach dem Zählen verbessern manche ihre Schätzung.",
        "words": "Sag: „Schätzen heißt: schauen, überlegen, sagen – ohne zu zählen. Eher 10 oder eher 20?“ Nach dem Zählen: „War deine Schätzung nah dran? Sie muss nicht genau stimmen.“ Lob nahe Schätzungen, nicht nur genaue.",
        "watch": "Jedes Blatt hat 2 Aufgaben. Auf dem leichteren wählt das Kind zwischen 5 und 15 oder 10 und 20, auf dem Blatt für alle zwischen Zahlen bis 30, auf dem schwereren bis 40. Das Nachzählen über 20 macht ihr gemeinsam. Achte darauf, wer die Schätzung stehen lässt: Die Zählung ist eine zweite Antwort."
      }
    },
    "K:days-of-week": {
      "title": "Die Wochentage",
      "objective": "Die Kinder sagen die sieben Wochentage in der richtigen Reihenfolge, beginnend mit Montag, nummerieren sie und tragen fehlende Tage auf einer Leiter ein.",
      "routine": "Wochentage im Morgenkreis: Jeden Morgen hängt ein Kind die Tageskarte auf: „Heute ist Dienstag. Gestern war Montag. Morgen ist Mittwoch.“ Singt ein Wochentagslied und stellt sieben Kinder mit Tageskarten in eine Reihe. Wer seinen Tag hört, hüpft vor. Dann dreht ihr zwei Karten um: Welcher Tag fehlt?",
      "note": {
        "mistake": "Die Kinder können die Tage singen, aber nicht in der Mitte anfangen: Gefragt, was nach Mittwoch kommt, singen sie von vorn. Dienstag und Donnerstag werden verwechselt. Beim Eintragen schreiben manche Buchstaben ab, ohne das ganze Wort anzuschauen.",
        "words": "Frag jeden Morgen: „Welcher Tag ist heute? Welcher war gestern? Welcher ist morgen?“ Zeig auf die Wörter, während die Gruppe sie sagt. Hilfe für die D-Tage: „Dienstag ist kurz, Donnerstag ist lang und kommt später.“",
        "watch": "Beim Nummerieren haben auf dem leichteren Blatt drei Tage schon ihre Zahl und unten hilft ein Streifen, auf dem Blatt für alle hat nur Montag die 1, auf dem schwereren ein Tag aus der Mitte, und das Kind zählt vorwärts und rückwärts. Auf der Leiter fehlen 2, 3 oder 4 Tage. Prüfe, ob jedes Wort Buchstabe für Buchstabe aus der Wortliste kommt."
      }
    },
    "K:one-more-one-less": {
      "title": "Eins mehr, eins weniger",
      "objective": "Die Kinder zählen eine Gruppe, malen eins dazu oder streichen eins durch, wie das Schild sagt, und schreiben auf, wie viele es jetzt sind.",
      "routine": "Die Busgeschichte: Auf einem Stuhl-Bus sitzen vier Kuscheltiere. An der Haltestelle steigt eins ein: „Wie viele sind es jetzt?“ An der nächsten steigt eins aus. Die Kinder erzählen selbst weiter und spielen es mit Tieren nach. Dann im Zehnerfeld aus Eierkarton: einen Stein dazulegen, einen wegnehmen.",
      "note": {
        "mistake": "Die Kinder zählen nach dem Dazumalen alles noch einmal von 1, obwohl die nächste Zahl die Antwort ist. Auf dem Blatt mit beiden Schildern malen manche bei jeder Aufgabe eins dazu und schauen nicht auf „1 weniger“.",
        "words": "Frag: „Du hast 6 gezählt. Eins kommt dazu. Welche Zahl kommt nach 6?“ und „Eins geht weg. Welche Zahl kommt vor 6?“ Lass den ganzen Satz sagen: „Eins mehr als 6 ist 7.“ Lies die Schilder vor.",
        "watch": "Das leichtere Blatt hat 4 Aufgaben mit 1 bis 4 Bildern und immer „1 mehr“, das Blatt für alle 4 Aufgaben bis 9, das schwerere mischt „1 mehr“ und „1 weniger“. Achte darauf, wer die neue Zahl nennt, ohne neu zu zählen. Wer immer neu zählt, spielt mehr mit Steinen im Zehnerfeld."
      }
    },
    "K:count-on": {
      "title": "Weiterzählen",
      "objective": "Die Kinder beginnen bei der Zahl auf einer geschlossenen Kiste, zählen über die Bilder daneben weiter und schreiben auf, wie viele es insgesamt sind.",
      "routine": "Die geheime Dose: Leg vor den Augen der Kinder fünf Kastanien in eine Dose, mach sie zu und kleb eine 5 darauf. Leg zwei Kastanien daneben. „Wie viele sind es zusammen? Müssen wir die Dose aufmachen?“ Zählt gemeinsam: „Fünf … sechs, sieben.“ Öffnet die Dose zum Prüfen. Dann sind die Kinder dran.",
      "note": {
        "mistake": "Die Kinder fangen wieder bei 1 an und wollen zählen, was in der Kiste ist. Andere sagen die Zahl der Kiste beim ersten Bild noch einmal und kommen eins zu kurz.",
        "words": "Tipp auf die Kiste und zieh ihre Zahl lang: „Füüünf.“ Dann zeig auf jedes Bild daneben: „sechs, sieben.“ Frag: „Müssen wir zählen, was in der Kiste ist? Was sagt uns die Zahl darauf?“",
        "watch": "Das leichtere Blatt beginnt mit einem Beispiel; die Kiste zeigt 3 bis 5, daneben liegen 1 oder 2 Bilder, und unter jedes Bild schreibt das Kind die nächste Zahl. Auf dem Blatt für alle zeigt die Kiste 4 bis 8, auf dem schwereren 5 bis 8 mit 2 bis 5 Bildern daneben. Hör auf das erste Wort: Wer bis zur Kistenzahl flüstert, zählt noch alles."
      }
    },
    "K:combine-groups": {
      "title": "Wie viele zusammen?",
      "objective": "Die Kinder schieben in Gedanken zwei Bildergruppen zusammen, zählen alle und schreiben auf, wie viele es insgesamt sind.",
      "routine": "Geschichten mit Dingen: „Drei Enten schwimmen im Teich. Zwei Enten kommen dazu.“ Ein Kind legt die Enten (Muggelsteine auf blauem Tuch) und schiebt beide Gruppen zusammen. Alle zählen über die Lücke weiter: „Eins, zwei, drei … vier, fünf.“ Dann erzählen die Kinder eigene Dazukomm-Geschichten.",
      "note": {
        "mistake": "Die Kinder zählen die erste Gruppe, fangen bei der zweiten wieder bei 1 an und schreiben diese zweite Zahl auf. Sie zählen zwei Gruppen, verbinden sie aber noch nicht.",
        "words": "Sag: „Hier sind drei. Dort sind zwei. Schieb sie zusammen. Wie viele sind es ZUSAMMEN?“ Zählt über die Lücke ohne Pause. Sag die Geschichte als Satz: „Drei Schweine und zwei Schweine sind zusammen fünf Schweine.“",
        "watch": "Das leichtere Blatt hat 4 Aufgaben mit zusammen höchstens 5 Bildern, das Blatt für alle bis 10, das schwerere bis 12. Achte darauf, was an der Lücke zwischen den Gruppen passiert: Wer weiterzählt, hat sie verbunden. Wer die erste Zahl nennt und von dort weiterzählt, nutzt schon eine Strategie aus Klasse 1; lass es so."
      }
    },
    "K:take-away": {
      "title": "Wegnehmen im Zehnerfeld",
      "objective": "Die Kinder zählen die Punkte im Zehnerfeld, sehen, dass die durchgestrichenen weggenommen sind, und schreiben auf, wie viele übrig bleiben.",
      "routine": "Vögel auf dem Zaun: Im Eierkarton-Zehnerfeld sitzen sieben „Vögel“ (Muggelsteine). Du erzählst: „Zwei Vögel fliegen weg.“ Ein Kind nimmt zwei heraus. „Wie viele sitzen noch da?“ Die Kinder erzählen weitere Weggeh-Geschichten: Kekse werden gegessen, Kinder gehen nach Hause.",
      "note": {
        "mistake": "Die Kinder zählen alle Punkte, durchgestrichen oder nicht, und schreiben die Anfangszahl. Andere zählen die durchgestrichenen und schreiben auf, wie viele weggenommen wurden, nicht wie viele übrig sind.",
        "words": "Sag: „Sieben Punkte. Zwei sind durchgestrichen, die sind weg. Zähl die, die noch da sind.“ Erzähl dazu: „Sieben, zwei fliegen weg, fünf bleiben übrig.“ Frag: „Welche Zahl sagt, wie viele übrig sind?“",
        "watch": "Das leichtere Blatt hat 4 Zehnerfelder mit 2 bis 5 Punkten, das Blatt für alle 6 Felder mit 3 bis 10 Punkten. Auf dem schwereren schreibt das Kind alle drei Zahlen auf: wie viele Punkte, wie viele durchgestrichen, wie viele übrig. Achte darauf, welche Punkte das Kind beim Zählen antippt; mit Steinen schiebt es die weggenommenen vom Feld."
      }
    }
  }
};
