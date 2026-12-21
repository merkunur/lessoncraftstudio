'use strict';
/**
 * Lehrerhinweise, Mathematik Vorschule und Klasse 1-3: die Stunden, die C4 (2026-12-20) zu laufenden Einheiten
 * hinzufügt, und die vier Stunden der neuen Einheit de2-daten-kombinieren
 * (Liste: lcs-stage-d/stage-f/vorschule-de/notes-c4/lessons-math.json). Geschrieben aus dem, was die deutschen Blätter
 * jeder Stufe drucken (Titel, Aufgabe, Zahlen und Bilder jeder Stufe, die Seite für die Lehrkraft). Anrede: du.
 * `node scripts/units/notes/apply.js` führt die Datei in points/de.json zusammen.
 */
module.exports = {
  loc: 'de',
  points: {
    // ---------------------------------------------------------------- Klasse 1
    '1:write-digits-clearly#ziffern-deutlich-schreiben-im-kaestchen': {
      title: 'Ziffern deutlich schreiben: im Kästchen und in der Tabelle',
      objective: 'Die Kinder erkennen, welche Ziffer richtig geschrieben ist und welche liegt, gespiegelt oder zu groß ist, und schreiben Ziffern so groß wie ein Kästchen. Ab dem Blatt für alle schreiben sie Rechnungen Zeichen für Zeichen in Kästchen ab und tragen gezählte Striche als Zahl in eine Tabelle ein.',
      routine: 'Rückenschreiben und Tafelkaro: Ein Kind schreibt einem anderen mit dem Finger eine Ziffer auf den Rücken. Das zweite Kind schreibt sie an der Tafel in ein großes Kästchen. Die Klasse prüft: Richtig herum? So hoch wie das Kästchen? Dann hältst du drei Karten hoch, eine 5 richtig, eine gespiegelt, eine liegend, und die Kinder zeigen, welche man lesen kann.',
      note: {
        mistake: 'Die Kinder spiegeln 2, 3, 5, 7 und 9 und merken es selbst nicht, weil sie die Ziffer richtig gemeint haben. Andere schreiben winzig in eine Ecke oder über den Rand hinaus. Beim Abschreiben einer Rechnung setzen sie zwei Zeichen in ein Kästchen oder lassen das Gleichheitszeichen weg.',
        words: 'Sag: „Jede Ziffer hat einen Startpunkt und eine Richtung.“ Zeig beim Vormachen, wo du anfängst. Beim Abschreiben: „Ein Kästchen, ein Zeichen: Ziffer, Plus, Ziffer, gleich, Ergebnis.“ Frag: „Kann dein Nachbar deine Zahl lesen?“',
        watch: 'Das leichtere Blatt hat vier Ziffern zum Ankreuzen und eine Reihe Kästchen zum Nachschreiben. Das Blatt für alle hat drei Ziffern, zwei Rechnungen bis 10 zum Abschreiben (2 + 7 = 9, 9 + 1 = 10) und eine Obst-Tabelle mit Strichen bis 12. Das schwerere hat Rechnungen bis 20 (12 + 1 = 13) und Striche bis 17: Bei zweistelligen Zahlen steht jede Ziffer in ihrem eigenen Kästchen, die Zehnerziffer links. Achte beim Strichezählen auf die Fünferbündel.',
      },
    },
    '1:quick-look-say-how#blitzblick-so-habe-ich-die': {
      title: 'Blitzblick: So habe ich die Plättchen gesehen',
      objective: 'Die Kinder sehen Plättchen im Zwanzigerfeld nur kurz an, kreuzen die Karte an, die zeigt, wie sie gesehen haben („5 und 3“, „10 und 2“), und schreiben die Zahl. Sie malen Plättchen so ins Feld, dass man die Anzahl auf einen Blick sieht, und schreiben ab dem Blatt für alle in einem eigenen Satz, wie sie gesehen haben.',
      routine: 'Durcheinander oder geordnet? Du legst 8 Wendeplättchen durcheinander unter die Dokumentenkamera und zeigst sie zwei Sekunden: Die Kinder raten. Dann legst du dieselben 8 als 5 und 3 in ein Zwanzigerfeld: Jetzt wissen es alle sofort. Danach legen sich Paare gegenseitig Blitzblick-Aufgaben in ihr eigenes Zwanzigerfeld, decken kurz auf und sagen: „Ich sehe 5 und 3.“',
      note: {
        mistake: 'Die Kinder zählen doch einzeln und kreuzen dann irgendeine Karte an, deren Summe passt, etwa „4 und 4“ statt „5 und 3“: Die Zahl stimmt, aber so liegen die Plättchen nicht. Beim Selbermalen verteilen sie die Plättchen über beide Reihen oder lassen Lücken in der Reihe.',
        words: 'Frag: „Wie viele? Und wie hast du das so schnell gesehen?“ Sag: „Eine volle Reihe sind 10, eine halbe Reihe sind 5.“ Bei den Karten: „Liegen die Plättchen wirklich so? Zeig mir die 5.“ Beim Malen: „Erst die obere Reihe füllen, fünf und fünf, dann unten weiter.“',
        watch: 'Auf dem leichteren Blatt liegen 6 bis 10 Plättchen nur in der oberen Reihe, gemalt werden 9. Auf dem Blatt für alle liegen 11 bis 19 Plättchen als „10 und …“; die Kinder schreiben einen Satz zum Feld mit 13 und malen 15. Auf dem schwereren sind beide Reihen angefangen (oben 6, unten 7), gemalt werden 20. Jede Sicht, die Fünfer oder Zehner nutzt, ist richtig. Lass das Feld mit der Hand abdecken und nur kurz aufdecken: Wer lange hinschaut, zählt.',
      },
    },
    '1:change-money#ein-betrag-viele-wege-geld': {
      title: 'Ein Betrag, viele Wege: Geld legen und wechseln',
      objective: 'Die Kinder vergleichen den Wert von Münzen und Scheinen, prüfen, ob in zwei Geldbörsen gleich viel Geld ist, und schreiben, wie viel bis zu einem Betrag noch fehlt. Ab dem Blatt für alle legen sie denselben Betrag auf zwei verschiedene Arten.',
      routine: 'Zwei Geldbörsen: In der einen liegen eine 2-€-Münze und zwei 1-€-Münzen, in der anderen vier 1-€-Münzen. Die Kinder schätzen, in welcher mehr ist. Dann leert ihr beide auf ein Tuch und zählt nach dem Wert. Danach liegen eine 50-ct-Münze und eine 1-€-Münze nebeneinander: Welche ist größer, welche mehr wert? Zum Schluss legen Paare mit Spielgeld 10 € auf möglichst viele Arten.',
      note: {
        mistake: 'Die Kinder zählen Münzen statt Werte: Vier Münzen sind für sie mehr als drei, egal welche. Die große 50-ct-Münze halten sie für mehr wert als 1 €, die 5-ct-Münze für mehr als die 10-ct-Münze. Beim Ergänzen schreiben sie den Betrag, der schon da ist, statt den, der fehlt.',
        words: 'Frag: „Wie viel ist das wert? Zähl mit dem Wert, nicht mit den Münzen.“ Sag: „Groß heißt nicht viel. Lies die Zahl auf der Münze.“ Beim Ergänzen: „Wie viel hast du schon? Wie viel brauchst du? Zähl von da aus weiter bis zum Ziel.“',
        watch: 'Das leichtere Blatt vergleicht Münzen und Scheine (5 ct oder 10 ct, 1 € oder 20 ct, 10 € oder 5 €), zwei Paar Geldbörsen in Euro und ergänzt bis 10 € und bis 6 €. Auf dem Blatt für alle kommt dazu: 10 € auf zwei Arten legen. Das schwerere vergleicht auch Cent-Beträge, ergänzt bis 20 ct und verlangt 20 € auf zwei Arten. Bei den eigenen Arten zählt jede richtige Auswahl. Die Münzen sind in ihrer echten Größe gezeichnet: Gib Spielgeld dazu.',
      },
    },
    '1:position-words-in-pictures#wo-ist-was-lagewoerter-im': {
      title: 'Wo ist was? Lagewörter im Bild',
      objective: 'Die Kinder lesen an einem Regal ab, was über, unter oder links und rechts neben einem Ding steht, kreisen zu einem Bild das passende Lagewort ein und malen nach einer Anweisung. Ab dem Blatt für alle kommen zwischen, vor und hinter dazu; auf dem schwereren malen sie nach links und rechts an.',
      routine: 'Regal-Rätsel: Im Klassenregal stellst du in drei Fächer je zwei oder drei Dinge, etwa Ball, Becher, Puppe, Buch und Auto. Du fragst: „Was steht über dem Ball? Was steht links neben dem Becher?“ Die Kinder antworten im ganzen Satz. Dann stellt ein Kind etwas vor die Kiste, ein anderes etwas dahinter. Zum Schluss heben alle die linke Hand und schauen mit dir zum Regal: Links gilt so, wie wir draufschauen.',
      note: {
        mistake: 'Die Kinder antworten mit irgendeinem Ding in derselben Reihe statt mit dem direkten Nachbarn: „links neben“ heißt für sie „irgendwo links“. Über und unter verwechseln sie bei den Fächern, links und rechts sowieso. Beim Malen setzen sie den Ball auf den Tisch statt darunter.',
        words: 'Sag: „Links neben heißt: direkt daneben, auf der linken Seite.“ Lass die Kinder mit dem Finger auf das Ding zeigen und dann ein Fach zur Seite rücken. Bei links und rechts: „Heb deine linke Hand. Auf dieser Seite ist links, so wie du das Bild ansiehst.“',
        watch: 'Das leichtere Blatt fragt nach über und links oder rechts neben, dazu nach neben, auf und unter dem Tisch; gemalt werden ein Ball unter den Tisch und eine Sonne über das Haus. Das Blatt für alle fragt auch nach zwischen und hinter; gemalt werden eine Katze vor das Haus und ein Baum dahinter: Vom Baum sieht man nur, was hervorschaut. Das schwerere lässt das Kästchen links neben dem Ball rot und rechts daneben blau anmalen. Lies die Fragen vor; die Wörter sind für viele noch zu schwer.',
      },
    },
    // ---------------------------------------------------------------- Klasse 2
    '2:estimate-then-calculate#zuerst-ungefaehr-dann-genau-ergebnisse': {
      title: 'Zuerst ungefähr, dann genau: Ergebnisse bis 100 überschlagen',
      objective: 'Die Kinder runden zweistellige Zahlen auf Zehner, kreisen vor dem Rechnen den passenden Überschlag ein, rechnen dann genau und schreiben, wie weit Überschlag und Ergebnis auseinanderliegen. Auf dem schwereren Blatt prüfen sie mit dem Überschlag, ob ein fremdes Ergebnis stimmen kann.',
      routine: 'Überschlag-Tabelle an der Tafel: Zwei Kinder ziehen je eine Zahlenkarte, etwa 47 und 21. Alle zeigen auf der Hundertertafel den nächsten Zehner und sagen: „47 ist ungefähr 50, 21 ist ungefähr 20, zusammen ungefähr 70.“ Dann rechnet ein Kind am Rechenrahmen genau. Ihr tragt drei Spalten ein: ungefähr, genau, Abstand. Nach fünf Runden fragst du: „Wie weit lagen wir höchstens daneben?“',
      note: {
        mistake: 'Die Kinder rechnen erst genau und runden dann das Ergebnis: Dann ist der Überschlag keiner mehr. Beim Runden nehmen sie den Zehner, der vorne steht (57 wird 50), statt den näheren. Bei Minusaufgaben runden sie richtig und ziehen dann falsch ab. Den Abstand rechnen manche als Summe statt als Unterschied.',
        words: 'Sag: „Erst ungefähr, dann genau. Der Bleistift rechnet erst, wenn der Überschlag steht.“ Frag beim Runden: „Welcher Zehner ist näher, 50 oder 60?“ Nach dem Rechnen: „Liegt dein Ergebnis nah am Überschlag? Wenn es weit weg ist, rechne noch einmal.“',
        watch: 'Das leichtere Blatt hat sechs Plusaufgaben (84 + 14, 17 + 18 …), das Blatt für alle sechs Minusaufgaben (61 − 37, 82 − 19 …). Das schwerere mischt Plus und Minus und lässt drei fertige Rechnungen prüfen, etwa 67 − 33 = 63. Zahlen mit 5 Einern kommen nicht vor, damit eindeutig gerundet wird. Der Abstand kann 0 sein (39 + 11): Das ist kein Fehler. Achte darauf, wer den Überschlag erst nachträglich einträgt.',
      },
    },
    '2:cube-and-cuboid-compared#wuerfel-und-quader-was-ist': {
      title: 'Würfel und Quader: Was ist gleich, was ist anders?',
      objective: 'Die Kinder entscheiden an Körpern aus Würfelchen, ob es ein Würfel ist, zählen Ecken, Kanten und Flächen von Würfel und Quader und prüfen Aussagen wie „Jeder Würfel ist ein besonderer Quader“. Auf dem schwereren Blatt zählen sie, wie viele Flächen eines Körpers Quadrate sind.',
      routine: 'Steckwürfel-Bauwerke: Jedes Paar baut aus Steckwürfeln einen Körper mit 2 Würfelchen an jeder Kante und einen mit 2, 2 und 3. Die Kinder zählen an den drei Kanten, die von einer Ecke ausgehen: überall gleich viele? Dann legst du echte Dinge zum Sortieren hin, Spielwürfel, Schachteln, eine Milchtüte. Zum Schluss legst du einen Reifen „Würfel“ in einen großen Reifen „Quader“: Passt das?',
      note: {
        mistake: 'Die Kinder entscheiden nach dem Aussehen: Ein langer Quader ist sicher „kein Würfel“, ein dicker 2-2-3-Körper aber schon. Beim Zählen von Ecken und Kanten zählen sie nur, was auf dem Bild zu sehen ist. Den Satz „Jeder Würfel ist ein besonderer Quader“ halten viele für falsch, weil ein Würfel ja anders heißt.',
        words: 'Sag: „Zähl die Würfelchen an drei Kanten, die an einer Ecke zusammenkommen. Sind es überall gleich viele, ist es ein Würfel.“ Beim Zählen: „Was du hinten nicht siehst, ist trotzdem da. Nimm einen echten Quader in die Hand.“ Zum Satz: „Hat ein Würfel alles, was ein Quader hat?“',
        watch: 'Das leichtere Blatt hat vier Körper, die Tabelle für Ecken, Kanten und Flächen von Quader und Würfel und drei Aussagen. Das Blatt für alle hat dazu „Jeder Quader ist ein Würfel“ und „Ein Würfel hat mehr Ecken als ein Quader“. Das schwerere hat drei Körper mit bis zu 4 Würfelchen an einer Kante und fragt, wie viele Flächen Quadrate sind: Das sieht man nur, wenn man in Gedanken dreht. Lass die Kinder dazu Steckwürfel nachbauen und drehen.',
      },
    },
    '2:body-measures-and-centimetres#spanne-fuss-lineal-warum-messen': {
      title: 'Spanne, Fuß, Lineal: Warum messen wir in Zentimetern?',
      objective: 'Die Kinder vergleichen Messungen zweier Kinder mit Spannen oder Füßen und folgern, wer die größere Hand oder den größeren Fuß hat. Sie begründen, warum mit dem Lineal beide dieselbe Zahl bekommen, und ordnen Vorteile und Nachteile des Messens mit der Hand. Auf dem schwereren Blatt rechnen sie mit einer Spanne von 14 cm und messen selbst mit Spanne und Lineal.',
      routine: 'Spannen-Streifen: Jedes Kind legt die gespreizte Hand auf einen Papierstreifen, markiert Daumen und kleinen Finger und schneidet den Streifen dort ab; die Scheren tragen alle mit der Spitze nach unten. Dann legen alle ihren Streifen ans Lineal: 12 cm, 14 cm, 15 cm … Die Streifen hängen geordnet an der Tafel. Dann misst jedes Kind dasselbe Buch mit seinem Streifen und mit dem Lineal.',
      note: {
        mistake: 'Die Kinder schließen: Wer mehr Spannen braucht, hat die größere Hand, weil die größere Zahl „mehr“ ist. Beim Lineal wählen sie Gründe wie „das Lineal ist aus Holz“ oder „Tom hat zweimal gemessen“. Vorteil und Nachteil verwechseln sie, wenn ein Satz eine Verneinung hat: „Ganz genau messen kann ich so nicht.“',
        words: 'Frag: „Wenn deine Hand größer ist, brauchst du dann mehr oder weniger Spannen für den Tisch?“ Halte zwei Lineale nebeneinander: „Ist ein Zentimeter auf deinem Lineal genauso lang wie auf meinem?“ Bei Vorteil und Nachteil: „Hilft mir das beim Messen, oder stört es?“',
        watch: 'Das leichtere Blatt vergleicht nur Spannen und hat drei Sätze zu Vorteil und Nachteil. Das Blatt für alle vergleicht auch Füße (36 und 32 Füße im Klassenzimmer) und hat vier Sätze. Das schwerere fragt, wie viele Spannen von 14 cm ein 70 cm langes Regal hat: Lass in 14er-Schritten zählen. Dann messen die Kinder Buch, Tisch und Tür mit Spanne und Lineal; für die Tür brauchen sie den Meterstab. Die Spannen-Zahlen sind verschieden, die Zentimeter fast gleich: Sprich mit den Kindern darüber.',
      },
    },
    // ---------------------------------------------------------------- Klasse 2: Einheit de2-daten-kombinieren
    '2:chart-words-and-own-questions#tabelle-und-diagramm-fachwoerter-und': {
      title: 'Tabelle und Diagramm: Fachwörter und eigene Fragen',
      objective: 'Die Kinder benennen die Teile einer Tabelle (Kopfzeile, Zeile, Spalte, Zelle) und eines Diagramms (Achse, Säule) zum Lieblingsobst der Klasse 2b und entscheiden, ob man eine Frage mit dem Diagramm beantworten kann. Ab dem Blatt für alle stellen sie eigene Fragen mit Antwort; auf dem Blatt für alle unterscheiden sie auch Säulen- und Balkendiagramm.',
      routine: 'Lebende Tabelle: Mit Kreppband klebst du eine Tabelle mit drei Zeilen und drei Spalten auf den Boden, darüber eine Kopfzeile mit Karten. Kinder stellen sich in die Felder. „Alle in der zweiten Zeile winken! Alle in der ersten Spalte hüpfen!“ Ein Kind geht eine Zeile ab, eines eine Spalte, eines steht allein in einer Zelle. Dann drehst du ein Säulendiagramm-Plakat zur Seite: Aus Säulen werden Balken.',
      note: {
        mistake: 'Die Kinder verwechseln Zeile und Spalte, weil beides für sie „eine Reihe“ ist, und nennen jedes Kästchen eine Zeile. Die Kopfzeile halten sie für eine gewöhnliche Zeile. Bei einer Frage wie „Wie alt sind die Kinder?“ schreiben sie trotzdem eine Zahl aus dem Diagramm hin. Eigene Fragen stellen sie so, dass die Antwort nicht im Diagramm steht.',
        words: 'Sag: „Eine Zeile geht waagerecht, wie eine Zeile im Heft. Eine Spalte geht senkrecht, von oben nach unten. Eine Zelle ist ein einzelnes Kästchen.“ Frag bei jeder Frage: „Steht die Antwort im Diagramm? Zeig mir, wo.“ Dazu: „Säulen stehen, Balken liegen.“',
        watch: 'Das leichtere Blatt fragt nach drei Teilen der Tabelle, nach Achse und Säule und hat zwei Fragen, von denen nur eine mit dem Diagramm zu beantworten ist. Das Blatt für alle fragt nach vier Teilen der Tabelle, unterscheidet Säulen- und Balkendiagramm und verlangt eine eigene Frage. Das schwerere hat drei Fragen, darunter „Wie viele Kinder mehr …?“, und zwei eigene. Es zählt jede Frage, die sich mit den Zahlen des Diagramms beantworten lässt.',
      },
    },
    '2:pocket-money-survey#taschengeld-umfrage-wofuer-geben-kinder': {
      title: 'Taschengeld-Umfrage: Wofür geben Kinder Geld aus?',
      objective: 'Die Kinder werten die Umfrage der Klasse 2a aus: Sie zählen die Striche, schreiben die Zahlen auf, zeichnen ein Säulendiagramm und lesen ab, wofür die meisten Kinder Geld ausgegeben haben. Ab dem Blatt für alle unterscheiden sie Wünsche und Bedürfnisse; auf dem schwereren schreiben sie je einen Satz zu einem eigenen Wunsch und einem Bedürfnis.',
      routine: 'Geheime Umfrage: Auf dem Tisch stehen vier Becher mit Bildkarten: Spielzeug, Bücher, Eis, Sticker. Jedes Kind legt verdeckt einen Muggelstein in den Becher, wofür es zuletzt Geld ausgegeben hat oder ausgeben würde; Beträge nennt niemand. Dann leert ihr die Becher, macht Striche an der Tafel und klebt mit Klebezetteln die Säulen. Zum Schluss sortiert ihr Bildkarten in zwei Reifen: Wunsch oder Bedürfnis?',
      note: {
        mistake: 'Die Kinder zählen den Fünferbund als vier oder zählen alle Striche einzeln und verzählen sich. Beim Zeichnen beginnen sie die Säule nicht an der Grundlinie. Bei „Wie viele Kinder wurden gefragt?“ nennen sie die größte Zahl statt alle zusammen. Wünsche und Bedürfnisse trennen sie nach „mag ich“ und „mag ich nicht“.',
        words: 'Sag: „Jede Säule fängt unten an der Linie an und ist so hoch wie die Zahl der Kinder.“ Frag: „Wie viele Kinder haben geantwortet? Zähl alle Zahlen zusammen.“ Zu Wunsch und Bedürfnis: „Brauchst du das zum Leben, wie Essen, Trinken, Kleidung, ein Zuhause? Oder ist es schön, aber nicht nötig?“',
        watch: 'Das leichtere Blatt hat vier Antworten und fragt nach der häufigsten und nach allen Befragten. Das Blatt für alle hat fünf Antworten und vier Dinge zum Einordnen (ein Spielzeugauto, eine warme Jacke im Winter, Wasser, Brot). Das schwerere hat fünf Antworten bis 9, zwei Dinge zum Einordnen und zwei eigene Sätze. Nicht jedes Kind bekommt Taschengeld: Frag nie nach Beträgen, und bewerte nie, wofür ein Kind sein Geld ausgibt.',
      },
    },
    '2:find-all-combinations#hosen-t-shirts-eisbecher-alle': {
      title: 'Hosen, T-Shirts, Eisbecher: alle Kombinationen finden',
      objective: 'Die Kinder finden in einer Tabelle alle Kombinationen aus Hosen und T-Shirts, schreiben in jedes Feld die Farben und zählen sie. Bei Eisbechern mit zwei Kugeln, bei denen die Reihenfolge egal ist, finden sie den fehlenden Becher und zählen alle verschiedenen Becher; auf dem schwereren Blatt ist auch zweimal dieselbe Sorte erlaubt.',
      routine: 'Eisdiele: Jede Gruppe hat Pappbecher und Kugeln aus Tonpapier in drei Farben: braun für Schoko, gelb für Zitrone, rot für Himbeere. Die Gruppen füllen Becher mit zwei verschiedenen Sorten und stellen sie nebeneinander. Ein Kind dreht einen Becher einmal herum: Ist Himbeere und Schoko ein neuer Becher? Die Klasse sortiert doppelte Becher aus und zählt. Fehlt noch einer?',
      note: {
        mistake: 'Die Kinder hören auf, wenn ihnen nichts Neues mehr einfällt, und vergessen eine Kombination. In der Tabelle vertauschen sie die Farben von Hose und T-Shirt oder schreiben eine Kombination zweimal. Beim Eis zählen sie Vanille und Erdbeere und Erdbeere und Vanille als zwei Becher und kreuzen als „fehlenden“ Becher einen an, der schon da ist, nur umgedreht.',
        words: 'Sag: „Jede Hose mit jedem T-Shirt. Die Tabelle passt auf, dass keine fehlt.“ Frag: „Wie weißt du, dass keine fehlt?“ Beim Eis: „Dreh den Becher in Gedanken um. Ist es dann ein anderer Becher?“ Lass die gefundenen Becher der Reihe nach aufschreiben: erst alle mit Vanille.',
        watch: 'Das leichtere Blatt hat 2 Hosen und 3 T-Shirts und Becher aus 3 Sorten mit zwei verschiedenen Kugeln. Das Blatt für alle hat 2 Hosen und 4 T-Shirts und Becher aus 4 Sorten. Auf dem schwereren sind es 3 Hosen und 4 T-Shirts, und im Becher darf auch zweimal dieselbe Sorte sein: Dann kommen Becher mit zwei gleichen Kugeln dazu. In der Tabelle steht die Farbe der Hose links, die des T-Shirts oben; jedes Feld ist eine andere Kombination.',
      },
    },
    '2:combinations-system-and-word#kombinationen-der-reihe-nach-suchen': {
      title: 'Kombinationen: der Reihe nach suchen und prüfen',
      objective: 'Die Kinder benennen, welche Kombination aus T-Shirt und Hose sie sehen, prüfen zwei Listen, finden die vollständige und die fehlende Kombination, ab dem Blatt für alle auch die doppelte, und lernen das Wort Kombination. Sie bestimmen die Anzahl, wenn jede Hose mit jedem T-Shirt kombiniert wird; auf dem schwereren Blatt beschreiben sie ihren Weg, sicher alle zu finden.',
      routine: 'Steckwürfel-Türme: Jedes Paar baut Türme aus zwei Steckwürfeln, unten Rot, Blau oder Gelb, oben Grün oder Weiß. Dann legst du an der Tafel zwei Listen nebeneinander: eine ungeordnete und eine, die mit Rot unten anfängt, erst mit Grün, dann mit Weiß oben, danach Blau unten. Welche Liste kann man schneller prüfen? Die Paare ordnen ihre Türme und zählen: 2 + 2 + 2.',
      note: {
        mistake: 'Die Kinder prüfen eine Liste nur nach der Anzahl: Stimmt die Zahl der Zeilen, ist die Liste für sie vollständig, auch wenn eine Kombination doppelt ist und dafür eine fehlt. Beim Benennen vertauschen sie die Farben von T-Shirt und Hose. Die Anzahl rechnen sie als Hosen plus T-Shirts (3 + 3) statt 3 + 3 + 3.',
        words: 'Sag: „Der Reihe nach: erst alle T-Shirts mit der ersten Hose, dann alle mit der zweiten.“ Frag beim Prüfen: „Kommt eine Kombination doppelt vor? Welche fehlt dann?“ Zur Anzahl: „Jede Hose geht mit jedem T-Shirt. Wie viele sind das bei 3 Hosen?“ Lass den Weg erst sagen, dann schreiben.',
        watch: 'Das leichtere Blatt hat 2 Hosen und 2 T-Shirts: Eine Liste ist vollständig, in der anderen fehlt eine Kombination. Auf dem Blatt für alle sind es 3 Hosen und 2 T-Shirts, und in der unvollständigen Liste steht eine Kombination doppelt. Das schwerere prüft Listen mit 3 Hosen und 3 T-Shirts, fragt nach 3 Hosen und 4 T-Shirts und lässt den eigenen Weg aufschreiben: Es zählt ein Weg der Reihe nach oder mit Tabelle. Wer das Malnehmen noch nicht kennt, rechnet mit Plus.',
      },
    },
    // ---------------------------------------------------------------- Klasse 3
    '3:thousand-bundled#tausend-10-hunderter-100-zehner': {
      title: 'Tausend: 10 Hunderter, 100 Zehner, 1000 Einer',
      objective: 'Die Kinder schreiben, wie viele Hunderter, Zehner und Einer 1000 sind, finden, wie viele Hunderter oder Zehner bis 1000 fehlen, und suchen Zahlen im Tausenderbuch, in dem jede Seite 100 Zahlen hat. Auf dem schwereren Blatt ergänzen sie auch Einer bis 1000 und erklären das Bündeln.',
      routine: 'Tausenderwürfel bauen: Jede Gruppe bekommt eine Hunderterplatte. Die Gruppen stapeln ihre Platten nacheinander zu einem Turm, die Klasse zählt mit: 100, 200 … 1000. Neben dem echten Tausenderwürfel ist der Turm genauso groß. Dann hängt ihr zehn Hunderterfelder als Seiten eines Tausenderbuchs nebeneinander. Auf welcher Seite steht 450? Warum nicht auf Seite 4?',
      note: {
        mistake: 'Die Kinder schreiben „1000 = 10 Zehner“, weil eine Null dazukommt. Beim Ergänzen bis 1000 zählen sie Hunderter und Zehner durcheinander. Im Tausenderbuch nehmen sie die Hunderterziffer als Seitenzahl: 529 steht für sie auf Seite 5, obwohl Seite 5 bei 401 anfängt und bei 500 endet.',
        words: 'Sag: „Zehn Einer sind ein Zehner, zehn Zehner ein Hunderter, zehn Hunderter ein Tausender.“ Frag: „Wie viele Zehnerstangen stecken in einer Hunderterplatte? Und in zehn Platten?“ Beim Tausenderbuch: „Auf Seite 1 stehen 1 bis 100. Was steht auf Seite 2? Wo endet Seite 5?“',
        watch: 'Das leichtere Blatt ergänzt Hunderterzahlen bis 1000 (200, 700, 300, 500) in Hundertern. Das Blatt für alle ergänzt Zehnerzahlen (860, 880, 900, 850) in Zehnern. Das schwerere ergänzt auch Einer (954, 975) und lässt erklären, warum 1000 Einer dasselbe sind wie 10 Hunderter: Jede Begründung mit Bündeln zählt. Auf allen Stufen suchen die Kinder drei Zahlen im Tausenderbuch. Wer bei den Zehnern hängt, legt die Zahl mit Stangen und Platten.',
      },
    },
    '3:represent-numbers-to-1000#zahlen-bis-1000-lesen-schreiben': {
      title: 'Zahlen bis 1000: lesen, schreiben und darstellen',
      objective: 'Die Kinder entscheiden, ob eine Zahl im Alltag eine Anzahl, eine Länge oder eine Nummer ist, kreuzen das richtige Zahlwort an und lesen Zahlen aus der Stellenwerttafel, aus Mehrsystemblöcken, am Zahlenstrahl und auf dem schwereren Blatt aus Geld ab. Ab dem Blatt für alle finden sie unter drei Bildern das eine, das eine andere Zahl zeigt.',
      routine: 'Vier Ecken, eine Zahl: In jeder Ecke liegt ein Material: eine Stellenwerttafel mit H, Z und E, Mehrsystemblöcke, Spielgeld mit 100-€- und 10-€-Scheinen und 1-€-Münzen, ein Zahlenstrahl auf Kreppband. Du nennst eine Zahl, etwa 436, und jede Gruppe stellt sie in ihrer Ecke dar. Dann geht die Klasse herum und prüft. Zum Schluss liest du Zahlen aus der Zeitung vor: Anzahl, Preis, Länge oder Nummer?',
      note: {
        mistake: 'Beim Zahlwort vertauschen die Kinder Zehner und Einer (625 wird „sechshundertzweiundfünfzig“), weil man im Deutschen die Einer vor den Zehnern spricht. Bei Blöcken zählen sie die Teile statt der Werte; fehlt eine Stelle, schreiben sie keine Null. Eine Busnummer halten viele für eine Anzahl.',
        words: 'Sprich das Zahlwort langsam in drei Teilen: „sechshundert – fünf – und zwanzig“, und zeig dabei auf H, E und Z. Frag bei Alltagszahlen: „Kann man das zählen? Messen? Oder ist es ein Name, wie die Busnummer?“ Bei Blöcken: „Erst die Platten, dann die Stangen, dann die Würfel.“',
        watch: 'Das leichtere Blatt hat zwei Alltagszahlen (625 Kinder, ein Turm von 186 m) und drei Darstellungen: Stellenwerttafel, Blöcke, Zahlenstrahl. Das Blatt für alle hat eine Alltagszahl, Blöcke, einen Zahlenstrahl und drei Bilder, von denen eines nicht passt. Das schwerere fragt nach einer Busnummer und lässt eine Zahl aus Geld ablesen. Beim Turm wählen manche „Nummer“: Die Höhe ist eine Länge. Am Zahlenstrahl zählen die Kinder erst die Schrittweite.',
      },
    },
    '3:check-results#probe-mit-umkehraufgabe-und-ueberschlag': {
      title: 'Probe: mit Umkehraufgabe und Überschlag prüfen',
      objective: 'Die Kinder wählen zu einer Aufgabe die Umkehraufgabe und rechnen damit die Probe, prüfen fremde Ergebnisse mit einem Überschlag mit Hundertern und rechnen Minusaufgaben bis 1000 mit Probe. Ab dem Blatt für alle prüfen sie auch Mal- und Geteiltaufgaben mit der Umkehraufgabe.',
      routine: 'Hin und zurück am Zahlenstrahl: Auf dem Boden liegt ein Seil von 0 bis 1000 mit Hunderterkarten. Ein Kind steht bei 500 und geht 120 weiter: Wo landet es? Dann geht es dieselben 120 zurück und steht wieder bei 500. Die Klasse schreibt beide Aufgaben an die Tafel: 500 + 120 = 620 und 620 − 120 = 500. Ihr wiederholt das mit einer Minusaufgabe. Dann deckst du eine falsche Rechnung auf und lässt die Probe rechnen.',
      note: {
        mistake: 'Die Kinder kreuzen eine Aufgabe mit denselben Zahlen an, aber falsch herum: 505 − 121 statt 626 − 121. Bei der Probe zu Minus rechnen sie wieder Minus. Kommt bei der Probe nicht die Anfangszahl heraus, ändern sie die Probe statt der Aufgabe. Beim Überschlag runden sie nur eine der beiden Zahlen.',
        words: 'Sag: „Die Probe geht den Weg zurück: Sie fängt beim Ergebnis an und muss bei der Anfangszahl ankommen.“ Frag: „Plus prüfst du mit …? Minus mit …?“ Beim Überschlag: „Runde beide Zahlen auf Hunderter. Liegt das Ergebnis in der Nähe?“',
        watch: 'Das leichtere Blatt prüft Plus und Minus mit der Umkehraufgabe, drei Ergebnisse mit dem Überschlag und zwei Minusaufgaben mit Probe (834 − 424). Auf dem Blatt für alle kommt eine Malaufgabe dazu (5 · 7 = 35), auf dem schwereren eine Geteiltaufgabe (45 : 5) und 63 : 9 mit Probe. Die Zahlen beim Überschlag sind so gewählt, dass eindeutig gerundet wird. Ein Überschlag findet nur grobe Fehler; ein Ergebnis, das um 1 danebenliegt, findet nur die Probe.',
      },
    },
    '3:operation-words#summe-differenz-produkt-quotient-fachwoerter': {
      title: 'Summe, Differenz, Produkt, Quotient: Fachwörter',
      objective: 'Die Kinder benennen das Ergebnis jeder Rechenart (Summe, Differenz, Produkt, Quotient), wissen, dass die Zahlen einer Plusaufgabe Summanden und die einer Malaufgabe Faktoren heißen, und rechnen Aufgaben, die mit den Fachwörtern gestellt sind. Auf dem schwereren Blatt lösen sie Zahlenrätsel wie „Das Produkt ist 54. Ein Faktor ist 9.“',
      routine: 'Fachwort-Karten: Jedes Kind hat vier Karten: Summe, Differenz, Produkt, Quotient. Du rufst eine Rechnung, etwa „6 mal 5 ist 30“, und alle halten die Karte zum Ergebnis hoch. Dann stellen sich drei Kinder mit Zahlenkarten vorn auf: zwei Summanden und ihre Summe. Die Klasse benennt jedes Kind. Zum Schluss hängt ihr ein Lernplakat mit den vier Wörtern und je einem Beispiel auf.',
      note: {
        mistake: 'Die Kinder verwechseln Produkt und Quotient oder Summe und Differenz, weil die Wörter neu und fremd klingen. „Die Differenz von 57 und 18“ rechnen manche als Plus. Summanden und Faktoren nennen sie beide „die Zahlen“ und kreuzen „Quotienten“ oder „Differenzen“ an, weil das Wort mathematisch klingt.',
        words: 'Sag: „Plus gibt die Summe, Minus die Differenz, Mal das Produkt, Geteilt den Quotienten.“ Benutz die Wörter selbst in jeder Stunde: „Wie heißt die Summe?“ Frag vor dem Rechnen: „Welches Rechenzeichen gehört zu diesem Wort?“ Lass die Kinder das Zeichen über das Wort schreiben, bevor sie rechnen.',
        watch: 'Das leichtere Blatt benennt vier Ergebnisse und lässt Differenz, Produkt und Summe bilden (57 und 18, 9 und 3, 39 und 27). Das Blatt für alle rechnet auch den Quotienten von 21 und 7 und Summen und Differenzen bis 1000. Das schwerere hat drei Rätsel rückwärts: Gesucht ist die Zahl, die geteilt wurde, ein Faktor oder ein Summand. Bei der Differenz steht auf allen Blättern die größere Zahl zuerst. Lass Rätsel füreinander erfinden.',
      },
    },
    '3:explain-written-addition#schriftlich-addieren-jeden-schritt-erklaeren': {
      title: 'Schriftlich addieren: jeden Schritt erklären und Fehler finden',
      objective: 'Die Kinder addieren dreistellige Zahlen schriftlich mit Übertrag, wählen den Satz, der den Schritt in der Einerspalte richtig erklärt („Ich schreibe … Einer und merke mir 1 Zehner als Übertrag“), finden in einer fremden Rechnung die Spalte mit der falschen Ziffer und schreiben das richtige Ergebnis. Auf dem schwereren Blatt addieren sie auch drei Zahlen.',
      routine: 'Rechensprecher: Ein Kind rechnet an der Tafel 365 + 248 untereinander, ein zweites Kind steht daneben und spricht jeden Schritt mit einem Satzstreifen: „5 Einer plus 8 Einer sind 13 Einer. Ich schreibe 3 Einer und merke mir 1 Zehner.“ Die Klasse prüft jeden Satz, dann tauschen die beiden. Zum Schluss schreibst du eine Rechnung mit vergessenem Übertrag an: Wer findet die Spalte?',
      note: {
        mistake: 'Die Kinder schreiben die ganze 13 unter die Einer, oder sie schreiben die 1 und merken sich die 3. Den kleinen Übertrag notieren sie, zählen ihn in der nächsten Spalte aber nicht mit: Dann fehlt dort genau 1. Bei der Fehlersuche tippen sie auf die Spalte, die ihnen auffällt, statt jede Spalte nachzurechnen.',
        words: 'Sag den Satz jedes Mal ganz: „… Einer plus … Einer sind … Einer. Ich schreibe … Einer und merke mir 1 Zehner.“ Frag in der nächsten Spalte: „Hast du den Übertrag mitgezählt?“ Bei der fremden Rechnung: „Rechne selbst Spalte für Spalte nach. Wo kommt bei dir etwas anderes heraus?“',
        watch: 'Auf dem leichteren Blatt hat jede Aufgabe einen Übertrag, einmal in die Zehner-, einmal in die Hunderterspalte. Das Blatt für alle hat eine Aufgabe mit zwei Überträgen (473 + 498). Das schwerere hat zwei Aufgaben mit zwei Überträgen, eine davon mit drei Zahlen untereinander. In den Fehlerrechnungen ist jedes Mal ein Übertrag vergessen worden. Achte auf die kleinen Kästchen: Wer den Übertrag hineinschreibt, vergisst ihn seltener.',
      },
    },
    '3:does-the-result-fit#passt-das-ergebnis-loesungswege-pruefen': {
      title: 'Passt das Ergebnis? Lösungswege prüfen und bewerten',
      objective: 'Die Kinder prüfen fremde Lösungswege beim Einmaleins, die über Kernaufgaben zerlegen (9 · 6 = 10 · 6 − 1 · 6), und entscheiden bei Sachaufgaben, ob die Rechnung stimmt und ob der Antwortsatz zur Frage passt. Auf dem leichteren und dem schwereren Blatt schreiben sie zu einer falschen Lösung auf, was nicht passt und wie es richtig heißt.',
      routine: 'Abdecken am Punktefeld: Jedes Paar hat ein Hunderter-Punktefeld und einen Abdeckwinkel. Ihr legt 9 · 6: erst 10 Reihen mit 6 Punkten, dann deckt ihr eine Reihe ab. Ein Kind sagt: „10 mal 6 sind 60, eine Sechs weniger sind 54.“ Dann schreibst du eine falsche Zerlegung an: 8 · 7 = 5 · 7 + 2 · 7. Die Paare legen sie am Feld nach und finden, was fehlt.',
      note: {
        mistake: 'Die Kinder prüfen nur den letzten Schritt: Bei 5 · 7 + 2 · 7 = 30 + 14 = 44 rechnen sie 30 + 14 nach und kreisen „richtig“ ein. Bei Sachaufgaben sehen sie eine richtige Rechnung und übersehen, dass im Antwortsatz die falsche Einheit steht, etwa Sitzreihen statt Plätze. Den Rest lassen sie einfach weg.',
        words: 'Sag: „Prüf jeden Schritt einzeln: Stimmt die Zerlegung? Stimmt jede Malaufgabe? Stimmt das Ergebnis?“ Bei Sachaufgaben: „Lies die Frage noch einmal. Wonach wird gefragt? Steht genau das im Antwortsatz?“ Beim Rest: „Was passiert mit den Kindern, die übrig bleiben?“',
        watch: 'Auf allen Stufen sind zwei von drei Lösungswegen falsch: eine Reihe zu wenig oder eine falsche Kernaufgabe, auf dem schwereren auch 9 · 9 = 90 − 1. Das leichtere Blatt bewertet zwei Sachaufgaben, das Blatt für alle drei (Bus, Sammelkarten, Eierschachteln), das schwerere auch eine Bootsaufgabe mit Rest. Bei der eigenen Begründung zählt jede, die den Fehler benennt und die richtige Antwort nennt.',
      },
    },
    '3:quantity-and-price#menge-und-preis-preistabellen-fortsetzen': {
      title: 'Menge und Preis: Preistabellen fortsetzen und nutzen',
      objective: 'Die Kinder setzen Preistabellen in Euro mit Komma fort, erkennen, dass dreimal so viele dreimal so viel kosten, und rechnen den Preis für doppelt so viele im Kopf. Ab dem Blatt für alle rechnen sie über den Preis für 1 Stück; beim Einkaufen lesen sie Preise aus zwei Tabellen ab, und auf dem schwereren Blatt prüfen sie, ob eine 6er-Packung wirklich günstiger ist.',
      routine: 'Brezel-Theke mit Rechengeld: Eine Brezel kostet 0,45 €. Ein Kind legt den Preis mit Münzen, das nächste legt den Preis für 2 Brezeln daneben, dann für 3 … Ihr tragt Anzahl und Preis in eine Tabelle an der Tafel ein und sprecht: „1,35 € sind 1 Euro und 35 Cent.“ Zum Schluss hältst du ein Schild hoch: „6er-Packung 2,50 €“. Lohnt sie sich? Die Klasse rechnet nach.',
      note: {
        mistake: 'Die Kinder schreiben Euro und Cent falsch mit Komma: 1,5 statt 1,50 oder 1,05 € als 1,5 €. Beim Fortsetzen addieren sie den falschen Schritt. Für 9 Kugeln Eis rechnen sie 5,40 € + 6 €, weil 9 Kugeln 6 mehr sind als 3, statt erst den Preis für 1 Kugel zu finden. Eine große Packung halten viele für billiger, ohne zu rechnen.',
        words: 'Sag: „Rechts vom Komma stehen immer zwei Ziffern: die Cent.“ Frag: „Wie viel kostet eins? Dann weißt du alles.“ Bei der Tabelle: „Was kommt in jeder Spalte dazu?“ Beim Vergleich: „Rechne beide Preise aus, dann entscheide.“',
        watch: 'Das leichtere Blatt setzt eine Tabelle mit 0,50 € pro Stück fort, verdoppelt zwei Preise (2,40 € und 3,20 €) und rechnet einen Einkauf mit Brötchen und Eis. Das Blatt für alle geht in 0,75-€-Schritten und rechnet über den Preis für 1 Kugel Eis. Das schwerere hat Sprünge in der Tabelle (1, 2, 4, 5, 8, 10 Brezeln), den Schritt über 1 Apfel und einen Preisvergleich mit Brötchen. Gib Rechengeld allen, die mit dem Komma noch unsicher sind.',
      },
    },
    '3:invent-word-problems#sachaufgaben-erfinden-zu-rechnung-und': {
      title: 'Sachaufgaben erfinden: zu Rechnung und Tabelle',
      objective: 'Die Kinder wählen unter drei Geschichten die, die zu einer Rechnung passt, und rechnen sie aus, lösen Sachaufgaben mit einer Preistabelle für den Zoo-Eintritt und erfinden selbst eine Sachaufgabe mit Frage und Antwortsatz. Auf dem schwereren Blatt erfinden sie eine Frage zur Tabelle, die man mit zwei Rechenschritten löst.',
      routine: 'Bücherei spielen: Ein Kind ist die Bibliothekarin, im Regal stehen „40 Bücher“, ein anderes Kind bringt „25 neue“. Die Klasse findet die Rechnung. Dann spielt ihr dieselbe Szene mit Ausleihen: Passt jetzt noch 40 + 25? Danach erfindet jedes Paar zu 24 − 9 eine eigene kleine Geschichte, spielt sie vor, und die Klasse prüft: Passt die Rechnung zur Frage? Gibt es einen Antwortsatz?',
      note: {
        mistake: 'Die Kinder wählen eine Geschichte mit denselben Zahlen, ohne zu prüfen, was darin passiert: Bei 30 + 17 kreuzen sie auch die Ausleih-Geschichte an. Beim Zoo-Eintritt rechnen sie Kinder und Erwachsene mit demselben Preis. Eigene Aufgaben haben oft keine Frage oder eine Frage, die nicht zur Rechnung passt.',
        words: 'Frag: „Was passiert in der Geschichte? Kommt etwas dazu, geht etwas weg, oder sind es gleich große Gruppen?“ Bei der Tabelle: „Wer geht in den Zoo? Was kostet jede Karte?“ Beim Erfinden: „Deine Aufgabe braucht drei Teile: was passiert, eine Frage, einen Antwortsatz.“',
        watch: 'Das leichtere Blatt arbeitet mit Plus (30 + 17), einer Rechnung mit Einzelkarten und einer eigenen Aufgabe zu 98 − 80: Wegnehmen oder Unterschied, beides zählt. Das Blatt für alle hat eine Malaufgabe (5 · 3), fragt, wie viel die Familienkarte spart, und lässt zu 7 · 4 erfinden. Das schwerere hat eine Geteiltaufgabe (42 : 6) und eine eigene Frage mit zwei Schritten. Lass erfundene Aufgaben in Partnerarbeit tauschen und lösen.',
      },
    },
    '3:weights-benchmarks-weighing#wie-schwer-ungefaehr-stuetzpunkte-schaetzen': {
      title: 'Wie schwer ungefähr? Stützpunkte, schätzen, wiegen',
      objective: 'Die Kinder schätzen Gewichte mit Stützpunkten (Büroklammer etwa 1 g, Tafel Schokolade 100 g, Packung Mehl 1 kg), lesen Waagen in Gramm ab und rechnen Kilogramm in Gramm um. Ab dem Blatt für alle vergleichen sie Gewichte in kg und g; auf dem schwereren rechnen sie mit ½ und ¼ kg und wiegen selbst mit der Küchenwaage.',
      routine: 'Stützpunkt-Tisch: Auf dem Tisch liegen eine Büroklammer, ein Blatt Papier, eine Tafel Schokolade und eine Packung Mehl; alles bleibt verpackt, gegessen wird nichts. Die Kinder nehmen je zwei Dinge in die Hände und sagen, welches schwerer ist. Dann wiegt ihr jedes Ding auf der Küchenwaage und schreibt das Gewicht auf eine Karte. Zum Schluss hebt jedes Kind seinen Schulranzen: Wie viele Mehlpackungen?',
      note: {
        mistake: 'Die Kinder schätzen nach der Größe: Eine große, leichte Schachtel halten sie für schwerer als die kleine Mehlpackung. An der Waage lesen sie den nächsten Strich ab, ohne zu prüfen, wie viel ein Strich bedeutet. Beim Umrechnen hängen sie eine Null an statt drei (4 kg = 400 g), und 5800 g schreiben sie als 58 kg.',
        words: 'Sag: „1 kg sind 1000 g, so viel wie eine Packung Mehl.“ Frag beim Schätzen: „Ist es schwerer oder leichter als die Tafel Schokolade? Als die Mehlpackung?“ An der Waage: „Wie viel Gramm sind es von einem langen Strich zum nächsten? Und von einem kurzen?“',
        watch: 'Das leichtere Blatt hat vier Dinge zum Schätzen, drei Waagen bis 500 g und drei Umrechnungen mit ganzen Kilogramm. Das Blatt für alle fragt auch nach einem Kind der 3. Klasse und einem vollen Schulranzen, hat Waagen bis 850 g, Umrechnungen wie 1 kg 900 g und ½ kg und drei Vergleiche mit <, > und =. Das schwerere hat Waagen bis 2 kg, ¼ kg und eine eigene Wiegetabelle (Federmäppchen, volle Trinkflasche): Jede ehrliche Schätzung zählt.',
      },
    },
    '3:weight-word-problems#sachaufgaben-mit-gewichten-einkauf-paket': {
      title: 'Sachaufgaben mit Gewichten: Einkauf, Paket, Tiere',
      objective: 'Die Kinder lösen Sachaufgaben mit Gewichten: Sie rechnen das Gewicht einer Einkaufstasche in Gramm aus, prüfen, wie viel noch in ein Paket darf, das höchstens 5 kg wiegen darf, und vergleichen das Gewicht von Tieren. Zum Schluss erfinden sie selbst eine Sachaufgabe mit Gewichten und lösen sie.',
      routine: 'Paket packen: Ein Karton bekommt ein Schild „höchstens 5 kg“. Die Kinder legen nacheinander Dinge hinein, etwa ein Buch, einen Turnbeutel und eine Trinkflasche, und wiegen jedes vorher auf der Küchenwaage. Das Gewicht kommt in Gramm an die Tafel. Nach jedem Teil rechnet die Klasse: Wie schwer ist das Paket jetzt? Wie viel darf noch hinein? Zum Schluss wiegt ihr das ganze Paket und vergleicht.',
      note: {
        mistake: 'Die Kinder addieren Zahlen mit verschiedenen Einheiten: 1 kg Zucker und 500 g Reis ergeben für sie 501. „1 kg 200 g“ schreiben manche als 1020 g. Beim Paket rechnen sie nur das Gewicht aus und vergessen die zweite Frage, wie viel noch hineindarf. Beim Vergleich der Tiere addieren sie, statt den Unterschied zu bilden.',
        words: 'Sag: „Erst alles in Gramm, dann rechnen.“ Frag: „Wie viel Gramm sind 2 kg 300 g?“ Beim Paket: „Wie schwer ist es schon? Wie viel fehlt bis 5000 g?“ Bei den Tieren: „Wird nach zusammen gefragt oder nach dem Unterschied?“ Lass zu jeder Aufgabe einen Antwortsatz mit Einheit schreiben.',
        watch: 'Das leichtere Blatt rechnet nur mit ganzen Kilogramm (1 kg Kartoffeln, 3 kg Möhren) und vergleicht eine Katze mit einem Hund. Auf dem Blatt für alle kommen Gramm dazu (500 g Reis, eine Jacke mit 1 kg 200 g) und ein Kaninchen mit einem Meerschweinchen. Das schwerere rechnet in zwei Schritten: erst zwei Hunde zusammen, dann der Unterschied zum Pony mit 250 kg. Bei der eigenen Aufgabe zählt jede mit Frage, Rechnung und Antwortsatz.',
      },
    },
    '3:cube-buildings-plans#wuerfelgebaeude-bauplan-schreiben-und-zum': {
      title: 'Würfelgebäude: Bauplan schreiben und zum Quader ergänzen',
      objective: 'Die Kinder schreiben zu Würfelgebäuden den Bauplan, also in jedes Feld, wie viele Würfel übereinanderstehen, und zählen alle Würfel. Sie finden, wie viele Würfel bis zum kleinsten Quader fehlen, und wählen das Gebäude, das zu einem Bauplan passt. Auf dem schwereren Blatt verändern sie ein Gebäude und zählen neu.',
      routine: 'Zum Quader auffüllen: Jede Gruppe baut auf einem Feld mit 2 mal 3 Kästchen ein Gebäude aus roten Steckwürfeln, höchstens 3 hoch. Dann schätzt die Gruppe: Wie viele Würfel fehlen, bis daraus ein Quader wird? Sie füllt die Lücken mit gelben Würfeln auf und zählt die gelben. Der Quader ist so hoch wie der höchste Turm. Zum Schluss schreibt jede Gruppe den Bauplan ihres roten Gebäudes.',
      note: {
        mistake: 'Die Kinder lesen den Bauplan verkehrt herum: Für sie ist die untere Reihe hinten. Leere Felder lassen sie frei, statt eine 0 einzutragen. Beim Ergänzen zum Quader vergessen sie Felder, auf denen noch gar kein Würfel steht, oder sie bauen den Quader höher als den höchsten Turm.',
        words: 'Sag: „Der Bauplan ist das Gebäude von oben. Hinten ist oben auf dem Plan, vorne ist unten.“ Frag: „Wie hoch ist der höchste Turm? So hoch wird der ganze Quader.“ Beim Ergänzen: „Wie viele Würfel hat der Quader? Wie viele sind schon da? Der Rest fehlt.“',
        watch: 'Das leichtere Blatt hat Gebäude auf 2 mal 3 Feldern mit Türmen bis 3. Das Blatt für alle hat Gebäude auf 3 mal 3 Feldern; bis zum Quader fehlen dort bis zu 17 Würfel. Das schwerere hat dazu eine Veränderung: Von jedem Turm mit 3 Würfeln wird einer weggenommen. Ein Feld ohne Würfel bekommt eine 0. Wer im Kopf nicht weiterkommt, baut mit Steckwürfeln nach; das ist kein Rückschritt.',
      },
    },
    '3:misleading-charts#diagramme-kritisch-lesen-welches-fuehrt': {
      title: 'Diagramme kritisch lesen: Welches führt in die Irre?',
      objective: 'Die Kinder vergleichen zwei Säulendiagramme mit denselben Zahlen einer Sport-Umfrage, finden das irreführende und den Grund: Die Achse fängt nicht bei 0 an. Sie rechnen mit den Zahlen statt mit den Säulenhöhen, prüfen ab dem Blatt für alle, ob eine Säule wirklich mehr als doppelt so viele zeigt, und erklären auf dem schwereren Blatt in einem Satz, warum eine abgeschnittene Achse täuscht.',
      routine: 'Abgeschnittene Türme: Zwei Kinder stecken Türme aus 12 und 10 Steckwürfeln. Nebeneinander sieht man: fast gleich. Dann stellst du einen Karton davor, der die unteren 8 Würfel verdeckt. Jetzt sieht man 4 und 2: „Der eine ist doppelt so hoch!“ Stimmt das? Ihr nehmt den Karton weg und zählt nach. An der Tafel zeichnet ihr beide Ansichten als Säulen mit Achse, einmal ab 0 und einmal ab 8.',
      note: {
        mistake: 'Die Kinder vergleichen Säulenhöhen statt Zahlen und glauben, eine doppelt so hohe Säule bedeute doppelt so viele Kinder. Bei „Woran erkennst du das?“ wählen sie Äußerliches wie bunte Säulen. Beim Rechnen lesen sie Werte am falschen Strich ab, weil die Achse nicht bei 0 beginnt. Manche halten immer Diagramm B für das falsche.',
        words: 'Frag: „Bei welcher Zahl fängt die Achse an?“ Sag: „Wir vergleichen Zahlen, nicht Säulen.“ Zum Doppelten: „Wie viele Kinder wären doppelt so viele? Haben so viele Schwimmen gewählt?“ Lass die Kinder mit dem Finger von der Säule zur Achse fahren und die Zahl laut sagen.',
        watch: 'Das leichtere Blatt lässt einen kleinen Unterschied ausrechnen (38 und 37 Kinder) und fragt, was das Diagramm nicht zeigt. Das Blatt für alle prüft dazu, ob eine Säule wirklich mehr als doppelt so viele zeigt. Auf dem schwereren steht das irreführende Diagramm auf der anderen Seite, und die Kinder schreiben eine Erklärung: Jeder Satz zählt, der sagt, dass die Säulen nicht bei 0 anfangen. Zeig Diagramme aus der Zeitung.',
      },
    },
    '3:questions-about-data#fragen-an-stundenplan-fahrplan-und': {
      title: 'Fragen an Stundenplan, Fahrplan und Diagramm',
      objective: 'Die Kinder lesen einen Stundenplan oder einen Busfahrplan ab und beantworten Fragen dazu. Sie prüfen Sätze zu einem Säulendiagramm über den Schulweg und begründen ihre Antwort mit den Zahlen. Auf dem schwereren Blatt stellen sie selbst zwei Fragen zu Fahrplan oder Diagramm und beantworten sie.',
      routine: 'Unser Stundenplan: Der Stundenplan eurer Klasse hängt groß an der Tafel. Du fragst: „Wie viele Stunden Sport haben wir in der Woche? Was haben wir am Donnerstag in der 2. Stunde?“ Wer antwortet, zeigt mit dem Lineal, wo es steht. Dann macht ihr eine Blitzumfrage zum Schulweg: Jedes Kind klebt einen Zettel in die Spalte zu Fuß, Bus, Auto oder Fahrrad, und ihr prüft Sätze wie „Mehr kommen zu Fuß als mit dem Bus.“',
      note: {
        mistake: 'Beim Stundenplan verrutschen die Kinder in der Zeile oder Spalte und lesen die Stunde daneben ab. Beim Zählen übersehen sie ein Fach, das an einem anderen Tag an anderer Stelle steht. Im Fahrplan nehmen sie den Bus, der schon weg ist. Als Begründung schreiben sie „weil es so ist“ statt der Zahlen.',
        words: 'Frag nach jeder Antwort: „Wo hast du das gesehen? Zeig es mir.“ Beim Fahrplan: „Um wie viel Uhr ist Lea da? Welcher Bus fährt danach?“ Sprich Uhrzeiten, wie man sie liest: „7.30 Uhr, sieben Uhr dreißig.“ Für die Begründung: „Nenn beide Zahlen aus dem Diagramm und vergleiche sie.“',
        watch: 'Das leichtere Blatt hat den Stundenplan der Klasse 3b mit drei Fragen und zwei Sätze zum Diagramm. Das Blatt für alle hat einen Busfahrplan mit vier Bussen: den nächsten Bus finden und die Fahrzeit vom Bahnhof bis zur Schule ausrechnen. Das schwerere hat einen anderen Fahrplan und zwei eigene Fragen: Jede Frage zählt, deren Antwort im Fahrplan oder im Diagramm steht. Im Fahrplan steht 7:35, geschrieben wird 7.35 Uhr.',
      },
    },
    '3:chance-experiments#ziehen-aus-dem-saeckchen-vermuten': {
      title: 'Ziehen aus dem Säckchen: vermuten, ziehen, vergleichen',
      objective: 'Die Kinder vermuten, welche Farbe man aus einem Säckchen wahrscheinlich öfter zieht, vergleichen Toms Strichliste aus 20 Zügen mit Zurücklegen mit ihrer Vermutung und wählen ein Säckchen, aus dem man eher Rot zieht. Sie überlegen, wie man die Chancen verändert, und machen auf dem schwereren Blatt einen eigenen Versuch mit 20 Zügen.',
      routine: 'Ein Säckchen für alle: Ein undurchsichtiges Säckchen mit 5 roten und 2 blauen Muggelsteinen geht reihum. Vorher stimmt die Klasse ab: Welche Farbe kommt öfter? Jedes Kind zieht ohne hinzusehen, sagt die Farbe und legt den Stein zurück; du machst Striche an der Tafel. Nach 20 Zügen vergleicht ihr mit der Vermutung. Dann legst du 4 blaue Steine dazu: Was ändert sich? Ihr zieht noch einmal 20-mal.',
      note: {
        mistake: 'Die Kinder halten ihre Vermutung für falsch, sobald einmal die andere Farbe kommt, oder meinen, nach dreimal Rot „müsse“ jetzt Blau kommen. Bei zwei Säckchen wählen sie das mit mehr roten Kugeln, auch wenn darin fast genauso viele blaue liegen. Um öfter Blau zu ziehen, wollen sie fester schütteln oder schneller ziehen.',
        words: 'Sag: „Wahrscheinlich heißt nicht sicher. Was öfter drin ist, kommt meistens öfter.“ Frag beim Vergleich: „Wie viele rote und wie viele blaue sind darin? Wo sind die blauen fast so viele wie die roten?“ Zur Veränderung: „Was im Säckchen ist, entscheidet, nicht wie du ziehst.“',
        watch: 'Auf dem leichteren Blatt sind die Säckchen deutlich verschieden (5 rote und 1 blaue gegen 3 und 3). Auf dem Blatt für alle haben die Säckchen verschieden viele Kugeln (6 rote und 5 blaue gegen 4 rote und 1 blaue): Hier entscheidet nicht die Zahl der roten allein. Das schwerere hat statt des Vergleichs den eigenen Versuch mit 6 roten und 2 blauen Kugeln. Jedes ehrliche Ergebnis zählt. Die Kugel kommt nach jedem Zug zurück.',
      },
    },
    '3:pairings-and-codes#spielpaarungen-und-zahlenschloesser-systematisch-zaehlen': {
      title: 'Spielpaarungen und Zahlenschlösser systematisch zählen',
      objective: 'Die Kinder kreuzen in einer Turniertabelle jedes Spiel einmal an und zählen die Spiele, schreiben alle Codes eines Zahlenschlosses der Reihe nach auf und zählen auf dem leichteren und dem schwereren Blatt, wie oft Hände geschüttelt werden. Sie unterscheiden, wann die Reihenfolge egal ist (Spiele, Händeschütteln) und wann sie zählt (Codes).',
      routine: 'Zahlenschloss knacken: Du bringst ein Zahlenschloss mit oder malst eines an die Tafel. Der Code hat drei Ziffern aus 2, 4 und 6, jede einmal. Paare legen mit Ziffernkarten alle Möglichkeiten und schreiben sie geordnet auf: erst alle mit 2 vorne. Dann zeichnest du die Tabelle für ein Pausenturnier mit vier Klassen: Ist 3a gegen 3b ein anderes Spiel als 3b gegen 3a? Ein Kind schraffiert die Diagonale.',
      note: {
        mistake: 'Die Kinder kreuzen in der Tabelle beide Felder an, Adler gegen Bären und Bären gegen Adler, und kommen auf doppelt so viele Spiele; manche kreuzen auch Adler gegen Adler an. Bei den Codes machen sie es umgekehrt und lassen 95 weg, weil 59 schon da ist. Wer ungeordnet probiert, verliert Codes.',
        words: 'Frag: „Ist Adler gegen Bären ein anderes Spiel als Bären gegen Adler? Ist 59 derselbe Code wie 95?“ Sag: „Kreuze nur auf einer Seite des grauen Streifens an.“ Bei Codes: „Erst alle mit der kleinsten Ziffer vorn, dann die nächste.“ Zum Schluss: „Fehlt einer? Ist einer doppelt?“',
        watch: 'Das leichtere Blatt hat ein Turnier mit 4 Mannschaften, Codes aus 5 und 9 und 3 Kinder beim Händeschütteln. Das Blatt für alle hat 6 Mannschaften, dreistellige Codes aus 3, 7 und 8 und zweistellige Codes, in denen eine Ziffer mehrmals vorkommen darf. Das schwerere hat 8 Mannschaften, dreistellige Codes aus vier Ziffern, die alle aufgeschrieben werden, und 6 Kinder. Bewerte die Ordnung mit, nicht nur die Anzahl.',
      },
    },
    '3:sort-solids-and-models#koerper-sortieren-ecken-kanten-flaechen': {
      title: 'Körper sortieren: Ecken, Kanten, Flächen und Kantenmodell',
      objective: 'Die Kinder benennen Würfel, Quader, Pyramide, Zylinder, Kegel und Kugel, sortieren sie nach Spitze und Rollen und finden sie in Dingen wie Dose, Kerze und Ball wieder. Ab dem Blatt für alle zählen sie Ecken, Kanten und Flächen und planen ein Kantenmodell aus Stäben und Knetkugeln; auf dem schwereren auch das Kanten- und das Flächenmodell eines Quaders.',
      routine: 'Rollt es oder nicht? Ihr legt ein Brett schräg auf einen Stapel Bücher. Auf dem Tisch stehen Holzkörper und Alltagsdinge: eine Dose, eine Kerze (nicht angezündet), ein Ball, eine Schachtel, ein Spielwürfel, eine Eistüte aus Pappe. Jedes Kind lässt ein Ding das Brett hinunter: Rollt es, rutscht es, bleibt es liegen? Ihr sortiert in zwei Reifen: rollt, rollt nicht.',
      note: {
        mistake: 'Die Kinder verwechseln Kegel und Pyramide, Würfel und Quader. Bei Ecken, Kanten und Flächen zählen sie nur, was auf dem Bild zu sehen ist, oder zählen eine Kante doppelt. Für das Kantenmodell nehmen sie so viele Stäbe wie Ecken. Im Flächenmodell des Quaders nehmen viele sechs gleiche Rechtecke und übersehen die quadratischen Flächen.',
        words: 'Sag: „Eine Kante ist die Linie, an der zwei Flächen zusammenstoßen. An einer Ecke treffen sich Kanten.“ Frag: „Wie viele Stäbe brauchst du? Wie viele Knetkugeln?“ Lass am echten Körper jede gezählte Kante mit einem Klebepunkt markieren.',
        watch: 'Das leichtere Blatt benennt vier Körper, sortiert nach Spitze und Rollen und fragt nach Dose und Kerze. Ecken, Kanten und Flächen werden nur bei Würfel, Quader und Pyramide gezählt: auf dem Blatt für alle bei Würfel und Pyramide, dazu Stäbe und Knetkugeln für ein Würfelmodell. Das schwerere zählt bei Quader und Pyramide, fragt nach den Stäben von 7 cm für einen Quader (7 cm lang, 8 cm breit, 6 cm hoch) und nach Quadraten und Rechtecken im Flächenmodell. Stell echte Körper zum Anfassen hin.',
      },
    },
    '3:cube-and-cuboid-nets#wuerfelnetz-oder-quadernetz-netze-erkennen': {
      title: 'Würfelnetz oder Quadernetz? Netze erkennen und zeichnen',
      objective: 'Die Kinder finden unter drei Figuren aus sechs Quadraten das Würfelnetz und prüfen, ob zwei Würfelnetze deckungsgleich sind, also gedreht oder umgeklappt gleich. Ab dem Blatt für alle entscheiden sie, ob ein Netz aus Rechtecken einen Würfel, einen Quader oder keinen Körper ergibt; auf dem schwereren zeichnen sie selbst ein Quadernetz auf Karopapier.',
      routine: 'Schachtel aufschneiden: Jede Gruppe bekommt eine leere Schachtel, etwa von Tee oder Zahnpasta. Die Kinder malen gegenüberliegende Flächen in derselben Farbe an. Dann schneiden sie an einigen Kanten entlang, bis die Schachtel flach daliegt, und schneiden die Klebelaschen ab; die Schere schneidet vom Körper weg. Die Gruppen vergleichen: Alle Netze sehen anders aus. Sind es trotzdem Netze derselben Schachtel?',
      note: {
        mistake: 'Die Kinder halten jede Figur aus sechs Quadraten für ein Würfelnetz, auch eine, bei der sich beim Falten zwei Flächen überdecken. Gedrehte Netze halten sie für verschieden. Bei Quadernetzen achten sie nicht darauf, dass gegenüberliegende Flächen gleich groß sein müssen, und kreuzen „Quader“ an, obwohl zwei Seitenflächen nicht zusammenpassen.',
        words: 'Frag: „Welche Fläche wird der Boden? Klapp die anderen in Gedanken hoch. Liegen zwei Flächen übereinander?“ Sag: „Beim Quader sind gegenüberliegende Flächen immer gleich.“ Bei deckungsgleich: „Kannst du das eine Netz so drehen oder umklappen, dass es genau auf das andere passt?“',
        watch: 'Das leichtere Blatt hat drei Reihen mit je drei Figuren und zwei Paare Würfelnetze. Das Blatt für alle hat eine Reihe Figuren, zwei Paare und zwei Netze aus Rechtecken. Das schwerere hat ein Paar, zwei solche Netze und ein selbst gezeichnetes Netz eines Quaders mit 3, 1 und 2 Kästchen: sechs Rechtecke, je zwei gleich, an ganzen Kanten zusammen. Lass ausschneiden und falten, wer es sich nicht vorstellen kann.',
      },
    },
    '3:draw-mirror-images#spiegelbilder-auf-karopapier-zeichnen-und': {
      title: 'Spiegelbilder auf Karopapier zeichnen und prüfen',
      objective: 'Die Kinder finden unter drei Bildern das richtige Spiegelbild einer Figur, zeichnen Spiegelbilder auf Karopapier, indem sie für jeden Eckpunkt die Kästchen bis zur Achse zählen, und wissen, dass man mit dem Spiegel auf der Spiegelachse prüft. Ab dem Blatt für alle liegen die Figuren mit Abstand zur Achse; auf dem schwereren spiegeln sie auch an einer waagerechten Achse.',
      routine: 'Spiegelkinder: Mit Kreppband klebt ihr eine Achse auf den Boden. Ein Kind stellt sich zwei Fußlängen links davon auf, ein zweites ist sein Spiegelbild: Wo muss es stehen? Hebt das erste die rechte Hand, hebt das Spiegelkind die linke. Dann geht das erste Kind einen Schritt von der Achse weg, und das Spiegelkind folgt. Zum Schluss prüft ihr eine Figur an der Tafel mit einem Taschenspiegel auf der Achse.',
      note: {
        mistake: 'Die Kinder schieben die Figur auf die andere Seite, statt sie umzuklappen: Das Bild sieht gleich aus, nicht gespiegelt. Liegt die Figur nicht an der Achse, setzen sie das Spiegelbild trotzdem direkt an die Achse. Bei der waagerechten Achse spiegeln sie nach rechts statt nach unten. Den Spiegel stellen sie quer über die Figur.',
        words: 'Sag: „Zähl bei jedem Eckpunkt die Kästchen bis zur Achse. Auf der anderen Seite zählst du genauso viele weiter.“ Frag: „Was nah an der Achse ist, bleibt nah. Und was weit weg ist?“ Beim Prüfen: „Stell den Spiegel genau auf die Achse und schau hinein: Siehst du dein Bild?“',
        watch: 'Auf dem leichteren Blatt wählen die Kinder dreimal das richtige Spiegelbild, zeichnen eines direkt an der senkrechten Achse und beantworten eine Frage zum Spiegel. Das Blatt für alle hat Figuren mit Abstand zur Achse und zwei Spiegelbilder zum Prüfen. Das schwerere hat dazu eine Zeichnung an einer waagerechten Achse. Gib Taschenspiegel aus; kontrolliere die Eckpunkte, nicht nur die Gesamtform.',
      },
    },
    '3:views-of-solids#ansichten-koerper-von-vorne-von': {
      title: 'Ansichten: Körper von vorne, von oben, von der Seite',
      objective: 'Die Kinder wählen, wie ein Körper von oben oder von vorne aussieht, und finden die Ansicht eines Würfelgebäudes von vorne. Ab dem Blatt für alle bestimmen sie auch die Ansicht von rechts und erkennen einen Körper an zwei Ansichten; auf dem schwereren finden sie dazu die Ansicht eines Würfelgebäudes von oben.',
      routine: 'Schattenbilder: Ihr dunkelt den Raum etwas ab. Ein Kind hält einen Kegel, eine Pyramide und einen Zylinder nacheinander ins Licht einer Taschenlampe, einmal von der Seite beleuchtet, einmal von oben, der Schatten fällt auf den Tisch; niemand leuchtet einem anderen in die Augen. Die Klasse nennt die Form des Schattens. Danach hocken sich Kinder auf Augenhöhe vor ein Würfelgebäude und zeichnen, was sie von vorne sehen.',
      note: {
        mistake: 'Die Kinder wählen das Bild, das so aussieht wie der Körper schräg von der Seite. Vom Kegel erwarten sie auch von oben ein Dreieck. Bei Würfelgebäuden wählen sie die vordere Reihe statt in jeder Spalte den höchsten Turm; dass man einen hohen Turm hinten von vorne sieht, glauben viele nicht. Von rechts verwechseln sie mit von links.',
        words: 'Frag: „Stell dir vor, du bist ein Vogel über dem Körper. Was siehst du?“ Sag: „Von vorne siehst du in jeder Spalte den höchsten Turm, auch wenn er hinten steht.“ Lass Gebäude mit Steckwürfeln nachbauen. Bei „von rechts“: Geh mit den Kindern um den Tisch herum.',
        watch: 'Das leichtere Blatt fragt nach Pyramide und Kegel von oben, nach der Kugel von vorne und nach zwei Würfelgebäuden von vorne; ein Hinweis auf dem Blatt sagt, dass man die Spitze von oben als Punkt sieht. Das Blatt für alle fragt nach dem Zylinder von oben, nach einem Gebäude von vorne und einem von rechts und lässt einen Körper aus zwei Ansichten erkennen. Das schwerere hat dazu die Ansicht von oben. Vorne ist die Seite, die zum Kind zeigt.',
      },
    },
    '3:geodreieck-parallel-perpendicular#mit-dem-geodreieck-parallel-und': {
      title: 'Mit dem Geodreieck: parallel und senkrecht zeichnen',
      objective: 'Die Kinder prüfen mit dem Geodreieck, ob zwei Linien senkrecht, parallel oder keins von beiden sind, finden die Senkrechte zu einer Linie g und zeichnen eine Senkrechte durch einen Punkt P. Ab dem Blatt für alle zeichnen sie auch eine Parallele und zählen rechte Winkel in Figuren; auf dem schwereren zeichnen sie ein Rechteck, 8 cm lang und 3 cm breit.',
      routine: 'Geodreieck-Führerschein: Du hältst das große Tafelgeodreieck hoch, die Kinder ihr eigenes. Ihr sucht gemeinsam die Mittellinie mit der 0, die Zentimeterskala an der langen Kante und die parallelen Hilfslinien. Dann klebst du mit Kreppband zwei Linien an die Tafel. Ein Kind legt die Mittellinie auf die eine Linie und prüft, ob die andere an der langen Kante liegt. So prüft ihr drei Linienpaare.',
      note: {
        mistake: 'Die Kinder legen die lange Kante statt der Mittellinie auf die Linie g und zeichnen dann schief. Zwei kurze Linien, die sich auf dem Blatt nicht treffen, halten sie schon für parallel. Die Senkrechte durch P richten sie am Blattrand aus statt an der Linie. In Figuren zählen sie auch den Winkel an einer eingeknickten Ecke mit.',
        words: 'Sag: „Die Mittellinie liegt auf g, die lange Kante geht durch P. Dann zeichnest du an der langen Kante entlang.“ Frag: „Haben die beiden Linien überall denselben Abstand? Prüf es an zwei Stellen.“ Bei den Figuren: „Zähl nur die Winkel innen. Passt die rechte Ecke des Geodreiecks genau hinein?“',
        watch: 'Das leichtere Blatt prüft drei Linienpaare, findet unter drei Linien die Senkrechte zu g und lässt eine Senkrechte durch P zeichnen. Das Blatt für alle hat dazu eine Parallele durch Q und drei Figuren zum Zählen rechter Winkel. Das schwerere hat Figuren mit schrägen und eingeknickten Ecken und ein Rechteck nach Maß: gegenüberliegende Seiten parallel, vier rechte Winkel. Prüf, wie das Geodreieck liegt, nicht nur die Linie.',
      },
    },
    // ---------------------------------------------------------------- Vorschule
    'K:estimate-with-hands-and-feet#wie-viele-haende-lang-erst': {
      title: 'Wie viele Hände lang? Erst schätzen, dann messen',
      objective: 'Die Kinder zählen, wie viele Hände lang ein Ding auf dem Bild ist, und kreisen die Zahl ein. Sie schätzen, malen dafür Punkte, messen dann mit der eigenen Hand Tisch und Stuhl und machen für jede Hand einen Strich. Ab dem Blatt für alle vergleichen sie, was mit derselben Hand gemessen länger ist; auf dem schwereren messen sie auch mit dem Fuß.',
      routine: 'Hand an Hand im Stuhlkreis: In der Mitte liegt eine Turnbank. Die Kinder schätzen, wie viele Hände lang sie ist, und zeigen es mit den Fingern. Dann misst ein Kind, Hand an Hand, der Daumen bleibt am Ende der vorigen Hand, und alle zählen laut mit. Danach misst du dieselbe Bank mit deiner großen Hand. Frag: „Warum brauche ich weniger Hände als Lea?“ Zum Schluss messen zwei Kinder den Teppich mit den Füßen.',
      note: {
        mistake: 'Die Kinder legen die Hände mit Lücken oder übereinander, oder sie fangen nicht am Anfang an. Beim Vergleich halten sie das Ding für länger, das auf dem Bild größer aussieht, statt die Hände zu zählen. Verschiedene Messzahlen halten sie für Fehler: „Lea hat falsch gemessen.“',
        words: 'Sag: „Hand an Hand, ohne Lücke, vom Anfang bis zum Ende.“ Frag beim Vergleich: „Wie viele Hände sind es beim Tisch? Wie viele bei der Bank? Wo sind es mehr?“ Wenn zwei Kinder verschiedene Zahlen haben: „Ihr habt beide recht. Eure Hände sind verschieden groß.“ Du liest jede Aufgabe vor.',
        watch: 'Auf dem leichteren Blatt zählen die Kinder dreimal Hände bis 5 und messen Tisch und Stuhl. Das Blatt für alle hat Längen bis 8 Hände, einen Vergleich von Tisch und Bank und dazu das Regal zum Messen. Das schwerere zählt auch Füße an einem Teppich und misst den Teppich mit dem Fuß. Jede Schätzung zählt; Punkte und Striche brauchen keine Ziffern. Lass erst messen, dann malen: Zu jeder Hand gehört ein Strich.',
      },
    },
    'K:patterns-around-us#muster-um-uns-herum-finden': {
      title: 'Muster um uns herum: finden, abmalen, weitermalen',
      objective: 'Die Kinder unterscheiden ein Muster, in dem sich etwas immer wieder gleich wiederholt, von einer bunten Reihe ohne Regel und kreuzen auf Bildern von Zaun, Fliesen, Pullover und Kette die Muster an. Sie malen Muster ab und weiter; auf dem schwereren Blatt malen sie ein Muster, das sie selbst zu Hause oder draußen gefunden haben.',
      routine: 'Muster oder Durcheinander? Im Stuhlkreis legst du zwei Reihen aus Bausteinen: rot, blau, rot, blau, rot, blau und rot, blau, blau, rot, gelb, rot. Die Kinder sprechen beide Reihen laut mit. Bei welcher wissen wir, was als Nächstes kommt? Dann schauen alle auf ihre Kleidung: Wer hat Streifen, Ringel oder Karos? Zum Schluss legt ein Kind eine Reihe, und die anderen raten: Muster oder nicht?',
      note: {
        mistake: 'Die Kinder kreuzen alles an, was bunt ist oder sich ein Stück weit wiederholt, etwa einen Zaun, bei dem die Reihe am Ende nicht mehr stimmt. Beim Abmalen fangen sie mit einem anderen Teil an oder vertauschen zwei Teile, und beim Weitermalen hören sie mitten im Muster auf. Bei dreiteiligen Mustern malen sie nur zwei Farben weiter.',
        words: 'Sag: „Ein Muster wiederholt sich immer wieder gleich.“ Lass jedes Muster laut sprechen: „Rot, blau, rot, blau …“ Frag: „Was kommt als Nächstes? Woher weißt du das?“ Beim Weitermalen: „Fang da an, wo das Muster aufhört, und mal noch zwei Teile.“ Du liest jede Aufgabe vor.',
        watch: 'Auf dem leichteren Blatt sind zwei von vier Bildern Muster, abgemalt werden drei Muster aus zwei Teilen. Auf dem Blatt für alle ist nur ein Bild ein Muster, die Muster zum Abmalen sind länger (blau, rot, rot). Auf dem schwereren sind drei Bilder Muster, eines aus drei Teilen; dazu malen die Kinder ein eigenes Muster: Jedes zählt, in dem sich ein Teil mindestens zweimal gleich wiederholt. Wer beim Abmalen den Faden verliert, legt das Muster erst mit Bausteinen nach.',
      },
    },
    'K:dice-tally-which-more-often#wuerfeln-mit-strichliste-welche-zahl': {
      title: 'Würfeln mit Strichliste: Welche Zahl kommt öfter?',
      objective: 'Die Kinder lesen an Mias Strichliste ab, welche Zahl beim Würfeln am häufigsten kam und wie oft eine Zahl kam. Sie würfeln selbst 12- oder 20-mal, machen für jeden Wurf einen Strich und malen die Zahl an, die am häufigsten kam. Ab dem Blatt für alle vergleichen sie zwei Listen und erleben: Das ist nicht jedes Mal dieselbe Zahl.',
      routine: 'Würfel-Wettrennen: Auf dem Teppich liegt eine Rennbahn mit sechs Bahnen, am Start jeder Bahn ein Würfelbild von 1 bis 6 und ein Spielzeugauto. Reihum würfelt ein Kind mit einem großen Schaumstoffwürfel, und das Auto mit dieser Zahl fährt ein Feld vor. Welches Auto gewinnt? Ihr spielt ein zweites Rennen: Gewinnt wieder dasselbe? Danach macht ihr für die Würfe einer Runde Striche auf einem großen Papier.',
      note: {
        mistake: 'Die Kinder zählen die Striche einzeln und verzählen sich, oder sie zählen den Fünferbund als vier. Viele glauben, ihre Lieblingszahl oder die 6 komme immer am häufigsten, und malen sie an, auch wenn die Striche etwas anderes zeigen. Beim eigenen Würfeln vergessen sie Striche oder hören vor dem letzten Wurf auf.',
        words: 'Sag: „Vier Striche stehen, der fünfte liegt quer: Das sind fünf.“ Frag: „Bei welcher Zahl sind die meisten Striche?“ Nach zwei Runden: „Kommt beim nächsten Mal wieder dieselbe Zahl am häufigsten? Probieren wir es aus.“ Sag nie vorher, welche Zahl gewinnt: Das entscheidet der Würfel. Du liest jede Aufgabe vor.',
        watch: 'Das leichtere Blatt hat eine Liste mit 12 Würfen und lässt 12-mal würfeln. Das Blatt für alle vergleicht Mias und Bens Liste mit je 20 Würfen, bei beiden gewinnt dieselbe Zahl; die Kinder würfeln 20-mal. Auf dem schwereren gewinnen bei Mia und Ben verschiedene Zahlen, und die Kinder würfeln zwei Runden. Jede ehrliche Liste zählt. Zählt am Ende gemeinsam nach, ob es wirklich 12 oder 20 Striche sind.',
      },
    },
  },
};
