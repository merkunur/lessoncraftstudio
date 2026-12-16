'use strict';
/**
 * Lehrerhinweise, Deutsch Klasse 1-3: die Stunden, die G5b (2026-12-16) zu laufenden Einheiten hinzufügt, und die Stunden
 * der fünf neuen Einheiten de1-laute-reime-silben, de1-lesen-ueben, de2-wortarten-und-saetze, de2-richtig-schreiben und
 * de3-maerchen-fabeln-sagen (Liste: frontend/content/units/lists/de-literacy-add.json). Geschrieben aus dem, was die
 * deutschen Blätter jeder Stunde drucken (Titel, Aufgabe, Wörter jeder Stufe), nicht aus den englischen Hinweisen.
 */
module.exports = {
  loc: 'de',
  points: {
    // ---------------------------------------------------------------- Klasse 1: Stunden in laufenden Einheiten
    'K:segment-phonemes#ein-laut-ein-kaestchen': {
      title: 'Ein Laut, ein Kästchen: Wörter abhören und aufschreiben',
      objective: 'Die Kinder sprechen Bildwörter langsam, hören Laut für Laut ab und schreiben in jedes Kästchen einen Laut, mit der Anlauttabelle als Hilfe; auf dem zweiten Blatt steht der erste Laut schon da.',
      note: {
        mistake: 'Die Kinder sprechen das Wort schnell und schreiben nur, was sie deutlich hören: „Wl“ für Wal, der Selbstlaut fehlt. Andere nennen Buchstabennamen („we, a, el“) oder schwingen Silben statt Laute und setzen für Pan-da nur zwei Zeichen. Bei ch oder sch verteilen sie die Buchstaben auf mehrere Kästchen.',
        words: 'Sag: „Wir sprechen wie eine Schnecke: Wwwaaalll. Für jeden Laut ein Kästchen.“ Die Kinder tippen beim Sprechen in die Kästchen. Bei einem Laut, dessen Buchstaben sie noch nicht kennen: „Such das Bild in der Anlauttabelle, das genauso anfängt.“ Zum breiten Kästchen mit Bogen: „Hier wohnen zwei Buchstaben, man hört aber nur einen Laut: ch wie in Elch.“',
        watch: 'Lass jedes Kind sein Wort mit dem Finger unter den Kästchen zurücklesen: So merkt es selbst, wenn ein Laut fehlt. Lautgetreue Schreibungen sind hier richtig, die Rechtschreibung kommt später; korrigiere nur fehlende oder vertauschte Laute. Das Blatt mit dem vorgegebenen ersten Laut (Z bei Zebra, Sch bei Schwein) entlastet Kinder, die den Anfang noch nicht sicher hören.',
      },
    },
    '1:finger-spaces-neat-printing': {
      title: 'Wortabstände: ein Finger Platz zwischen den Wörtern',
      objective: 'Die Kinder trennen Satzschlangen mit Strichen in Wörter, zählen die Wörter und schreiben Sätze ab, mit einem Finger Platz zwischen den Wörtern.',
      routine: 'An der Tafel steht ein Satz ohne Abstände: „OmaistinRom.“ Die Kinder versuchen ihn vorzulesen und merken, wie mühsam das ist. Ein Kind zieht die Trennstriche, die Klasse zählt die Wörter an den Fingern, und beim Anschreiben legt ein Kind den Zeigefinger hinter jedes Wort.',
      note: {
        mistake: 'Die Kinder ziehen Striche zwischen Silben statt zwischen Wörtern, so wird „Ro-sa“ zu zwei Wörtern, oder sie trennen kleine Wörter nicht ab: „istin“. Beim Abschreiben vergessen sie den Finger und kleben die Wörter wieder zusammen, sobald sie schneller schreiben.',
        words: 'Sag: „Ein Wort ist fertig, dann kommt ein Finger Platz.“ Bei jeder Satzschlange: „Sprich den Satz und zeig für jedes Wort einen Finger. Wie viele Wörter sind es?“ Beim Abschreiben: „Wort schreiben, Finger hinlegen, nächstes Wort.“',
        watch: 'Das leichtere Blatt hat Sätze mit drei und vier Wörtern und lässt zwei Sätze abschreiben, das Blatt für alle drei Sätze mit bis zu fünf Wörtern. Auf dem schwereren haben die Satzschlangen fünf oder sechs Wörter, und die Kinder kreisen den Satz mit den richtigen Abständen ein. Die Sätze brauchen nur Buchstaben, die die Klasse schon kennt (Oma ist in Rom.). Eine zu hohe Wortzahl zeigt, dass ein Kind Silben getrennt hat.',
      },
    },
    '1:digraphs#sch-ch-au-hoeren': {
      title: 'Wo hörst du sch, ch oder au?',
      objective: 'Die Kinder hören, ob sch, ch oder au am Anfang, in der Mitte oder am Ende eines Bildwortes steckt, und lesen Wörter mit farbig markierter Buchstabengruppe und verbinden sie mit ihrem Bild.',
      note: {
        mistake: 'Die Kinder malen bei jedem Wort das erste Feld an, weil sie den Laut am Anfang suchen: Bei Taube oder Muschel hören sie nicht, dass er in der Mitte steckt. Beim Lesen sprechen sie die markierten Buchstaben einzeln, „s, c, h“ oder „a, u“, statt als einen Laut und raten dann nach dem Bild.',
        words: 'Sag: „Sprich das Wort langsam und halte an, wenn du den Laut hörst. Ganz vorn, mittendrin oder ganz am Schluss?“ Zeigt die drei Felder mit drei Hüpfern: Anfang, Mitte, Ende. Beim Lesen: „Die farbigen Buchstaben sind ein Laut. Lies sie zusammen: sch, Schwan.“',
        watch: 'Das Blatt mit den Wörtern gibt es leichter und für alle, das Blatt mit den drei Feldern für alle und schwerer. Auf dem leichteren Wortblatt stehen vier Wörter (zum Beispiel Maus, Trauben, Schwan, Muschel), danach sechs, darunter Kirche und Eichel. Bei Buch und Kirche klingt ch verschieden, geschrieben wird beide Male ch. Lass jedes Kind ein Wort laut lesen, bevor es die Linie zieht.',
      },
    },
    'K:read-picture-book': {
      title: 'Ein kleines Leseheft lesen und darüber sprechen',
      objective: 'Die Kinder falten ein Leseheft, benennen zuerst die Bilder, lesen es mit dem Finger unter jedem Wort und sprechen danach mit der Seite „Lesen und darüber sprechen“ über drei Fragen zum Heft.',
      note: {
        mistake: 'Die Kinder sagen den Satz vom Bild her auf, ohne auf die Wörter zu schauen: Der Finger tippt dreimal bei vier Wörtern. Den Begleiter raten sie und lesen „Ich sehe ein Giraffe“, weil sie eine und einen nicht genau anschauen. Ab der zweiten Seite hört das Zeigen auf.',
        words: 'Faltet das Heft gemeinsam Schritt für Schritt. Benennt zusammen alle Bilder, damit jedes Kind die Wörter kennt. Sag: „Finger und Stimme gehen zusammen. Hört die Stimme auf, steht der Finger still.“ Bei einem geratenen Wort: „Schau auf den ersten Buchstaben. Kann das Löwe heißen?“',
        watch: 'Lies mit einzelnen Kindern und schau auf den Finger. Bitte das Kind, ein Wort zu zeigen, das du nennst („Zeig mir sehe.“): Wer nur das Satzmuster aufsagt, findet es nicht. Auf der Seite „Lesen und darüber sprechen“ lesen die Kinder zuerst die Wörter zum Aufwärmen und die Merkwörter, dann das Heft noch einmal; für jedes Lesen kreuzen sie ein Kästchen bei „Ich habe es gelesen“ an. Die drei Fragen besprechen sie mit einem Erwachsenen.',
      },
    },
    '1:spell-picture-words#mit-kaestchen-beschriften': {
      title: 'Bilder beschriften mit Kästchen und Anfangsbuchstaben',
      objective: 'Die Kinder schreiben zu Bildern das Wort in Buchstabenkästchen: zuerst mit einem Wortspeicher, dann ohne Wortspeicher mit dem Anfangsbuchstaben als Hilfe.',
      note: {
        mistake: 'Mit dem Wortspeicher wählen die Kinder nach der Länge und zählen nur Kästchen: Passen fünf Buchstaben, nehmen sie Panda, auch wenn das Bild einen Fuchs zeigt. Ohne Wortspeicher schreiben sie lautgetreu und kommen mit den Kästchen nicht aus, etwa bei ch, ff oder pf.',
        words: 'Sag: „Erst das Bild benennen, dann das Wort im Wortspeicher suchen. Lies es, bevor du es abschreibst.“ Und: „Ein Buchstabe pro Kästchen. Bleibt ein Kästchen leer oder fehlt eins, stimmt etwas nicht: Lies das Wort noch einmal.“ Auf dem zweiten Blatt: „Der erste Buchstabe steht schon da. Sprich weiter: Wwwolf.“',
        watch: 'Die Kästchen zählen Buchstaben, nicht Laute: Bei Giraffe oder Elefant zeigt das Abzählen, wo ein Buchstabe fehlt. Lass das Kind sagen, warum ein Kästchen übrig blieb. Auf dem leichteren Blatt stehen im Wortspeicher nur so viele Wörter, wie es Bilder gibt (zum Beispiel Eule, Fuchs, Panda, Wal); ab dem Blatt für alle sind es mehr Wörter als Bilder, und lange Wörter wie Nilpferd und Kaninchen kommen dazu.',
      },
    },
    '1:blends-start': {
      title: 'Zwei Mitlaute am Anfang: Krone, Treppe, Flöte',
      objective: 'Die Kinder sprechen Bildwörter, die mit zwei Mitlauten beginnen (Krone, Brot, Treppe, Flöte), hören beide Laute und kreisen die zwei Anfangsbuchstaben ein oder schreiben sie auf.',
      routine: 'Die Klasse spielt Lautrutsche: Die Lehrerin dehnt einen Anfang, „Krrr …“, die Kinder rutschen mit der Hand vom K zum r und rufen das Wort: „Krone!“ Dann sprechen alle Wortpaare, bei denen ein Laut dazukommt: rot und Brot, Leid und Kleid.',
      note: {
        mistake: 'Die Kinder schreiben nur den ersten Laut, weil der zweite mit ihm verschmilzt: „Kone“, „Bot“, „Tepe“. Andere schieben einen Selbstlaut dazwischen („Kerone“) oder verwechseln weiche und harte Anfänge: Gr statt Kr, Dr statt Tr.',
        words: 'Sag: „Sprich den Anfang wie in Zeitlupe: K-r-one. Zwei Laute, bevor der Selbstlaut kommt.“ Frage: „Hörst du einen oder zwei Laute vor dem o?“ Beim Schreiben: „Für jeden Laut ein Buchstabe: K und r.“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder aus drei Buchstabenpaaren das richtige ein, auf dem Blatt für alle schreiben sie die zwei Buchstaben vor den gedruckten Rest (__ot, __eppe), auf dem schwereren steht nur das Bild. Benennt die Bilder vorher gemeinsam: Wer zur Krawatte Schlips sagt, schreibt andere Buchstaben. Lass jedes Kind das fertige Wort laut lesen.',
      },
    },
    'K:letter-case': {
      title: 'Groß- und Kleinbuchstaben zuordnen',
      objective: 'Die Kinder verbinden jeden Großbuchstaben mit seinem Kleinbuchstaben, auch Paare, die sich wenig ähnlich sehen, und die Umlaute.',
      routine: 'Jedes Kind bekommt eine Buchstabenkarte, groß oder klein. Auf ein Zeichen sucht jedes seinen Partner, die beiden stellen sich nebeneinander und sprechen den Laut. Paare, die sich ähnlich sehen (O o, S s), finden sich schnell; bei A a, G g, R r oder Q q hilft die Anlauttabelle.',
      note: {
        mistake: 'Die Kinder verbinden nach der Form: D mit b oder p, weil der Bauch gleich ist, G mit q, Q mit p. Bei Ü suchen sie irgendein Zeichen mit Punkten. Paare, die sich gleichen (K k, P p, Z z), verbinden sie sicher, bei den anderen raten sie.',
        words: 'Sag: „Groß und klein sind zwei Kleider für denselben Buchstaben. Sie heißen gleich und klingen gleich.“ Frage: „Wie klingt das große D? Welches kleine Zeichen klingt auch so?“ Zum Ü: „Die zwei Punkte stehen beim großen und beim kleinen ü.“',
        watch: 'Das Blatt gibt es in einer Stufe mit wechselnden Buchstaben, auf einer Seite zum Beispiel Q, Ü, D, G, P und K. Notiere, welche Paare ein Kind verwechselt, und übe nur diese; für b, d, p und q hilft eine feste Merkhilfe. Lass das Kind zu einem Paar ein Wort sagen, das damit anfängt.',
      },
    },
    'K:articles': {
      title: 'Der, die oder das? Bild und Artikel',
      objective: 'Die Kinder sprechen zu jedem Bild das Nomen laut mit seinem Begleiter und kreisen der, die oder das ein; auf dem leichteren Blatt steht das Wort unter dem Bild, auf dem Blatt für alle nur das Bild.',
      note: {
        mistake: 'Die Kinder entscheiden nach dem Tier, nicht nach dem Wort: Ein großes Tier bekommt „der“, ein kleines oder niedliches „die“, und so wird es „der Nilpferd“. Kinder, deren Familiensprache keine oder nur zwei Begleiter kennt, wählen oft immer denselben.',
        words: 'Sag: „Sprich das Wort mit Begleiter, wie du es sagen würdest: das Nilpferd. Klingt der Nilpferd richtig?“ Übt in einer Runde: „Das ist der Wal. Das ist die Eule. Das ist das Nilpferd.“ Und: „Der Begleiter gehört zum Wort, nicht zum Tier.“',
        watch: 'Benennt die Bilder vorher gemeinsam, denn auf dem Blatt für alle steht kein Wort darunter: Wer zur Eule „der Vogel“ sagt, kreist einen anderen Begleiter ein. Kinder mit Deutsch als Zweitsprache lernen das Nomen immer mit Begleiter, zum Beispiel mit Farbpunkten für der, die und das auf den Wortkarten. Ein Kind, das erst spricht und dann einkreist, hat das Prinzip; eins, das schweigend kreist, rät oft.',
      },
    },
    'K:singular-plural#einzahl-und-mehrzahl-klasse-1': {
      title: 'Einzahl und Mehrzahl',
      objective: 'Die Kinder lesen das Nomen für ein Tier, spuren die Mehrzahl nach und schreiben sie selbst; dabei hören sie, wie sich das Wortende verändert (Schaf, Schafe; Katze, Katzen; Fuchs, Füchse).',
      note: {
        mistake: 'Die Kinder hängen an jedes Wort dasselbe an, meist -s oder -n: „Schafs“, „Fuchsen“. Beim Nachspuren schreiben sie ab, ohne zu sprechen, und merken nicht, wie sich das Ende ändert. Den Umlaut in Füchse übersehen sie, wenn sie die Mehrzahl selbst schreiben.',
        words: 'Sag: „Ein Schaf, zwei …? Hör auf das Ende: Schafe.“ Sprecht Paare im Wechsel: Du sagst die Einzahl, die Kinder antworten mit der Mehrzahl. Frage: „Was ist dazugekommen, ein e, ein n, en? Ändert sich auch ein Buchstabe in der Mitte?“',
        watch: 'Über den Spalten steht 1 für die Einzahl und 2 oder 3 für die Mehrzahl; das Wort für viele ist bei zwei und bei drei Tieren dasselbe. Das Nachspuren ist leicht: Prüfe das Wort, das das Kind ohne Vorlage auf die leere Linie schreibt. Auf dem zweiten Blatt mit längeren Wörtern spuren die Kinder die Mehrzahl nur nach. Kinder mit einer anderen Familiensprache bilden die Mehrzahl oft mit -s; sag die richtige Form ruhig nach.',
      },
    },
    '1:opposites#gegenteile-im-satz': {
      title: 'Gegenteile im Satz und Gegensatzpaare',
      objective: 'Die Kinder lesen Sätze mit „nicht“ und setzen das Gegenteil ein (Die Feder ist nicht schwer. Sie ist leicht.) und finden in einer Wortliste Gegensatzpaare.',
      note: {
        mistake: 'Die Kinder schreiben das Wort nach „nicht“ einfach ab: „Die Schnecke ist nicht schnell. Sie ist schnell.“ Andere wählen ein Wort, das nur in die Nähe passt, „klein“ für nicht schwer. Bei den Paaren verbinden sie Wörter, die oft zusammen vorkommen (kalt und nass), statt Gegenteile.',
        words: 'Sag: „Nicht schwer heißt: das Gegenteil von schwer. Wie heißt es?“ Lass den Satz mit dem Ergebnis noch einmal lesen: „Die Feder ist nicht schwer. Sie ist leicht. Passt das?“ Bei den Paaren: „Ein Gegensatzpaar sind zwei Wörter, die ganz verschieden sind: hell und dunkel.“',
        watch: 'Auf dem leichteren Satzblatt kreisen die Kinder aus zwei Wörtern ein, auf dem Blatt für alle hilft eine Wortliste, auf dem schwereren fehlt sie. Bei den Paaren stehen auf dem leichteren Blatt acht Wörter, auf dem Blatt für alle zwölf, auf dem schwereren sechzehn, von denen zwei kein Gegenteil haben und durchgestrichen werden. Wo mehrere Gegenteile passen (nicht traurig: fröhlich, froh), nimm jedes echte Gegenteil an.',
      },
    },
    // ---------------------------------------------------------------- Klasse 2: Stunden in laufenden Einheiten
    '2:sentence-boundaries#punkt-oder-fragezeichen': {
      title: 'Punkt oder Fragezeichen?',
      objective: 'Die Kinder schreiben klein gedruckte Sätze richtig auf, mit großem Satzanfang, großen Nomen und Namen, und entscheiden am Satzende: Punkt oder Fragezeichen; auf dem zweiten Blatt trennen sie zwei zusammengeschriebene Sätze.',
      note: {
        mistake: 'Die Kinder setzen ein Fragezeichen nur, wenn der Satz mit einem W-Wort beginnt, und übersehen Fragen wie „hat finn die zebras gesehen“. Beim Trennen setzen sie den Punkt dort, wo die Zeile endet oder wo sie Luft holen, und der zweite Satz bekommt keinen großen Anfang.',
        words: 'Sag: „Lies den Satz laut. Geht deine Stimme am Ende nach oben, und erwartest du eine Antwort? Dann ist es eine Frage.“ Zeige: „Steht das Verb ganz vorn, hat Finn …, ist es oft eine Frage.“ Beim Trennen: „Wo ist der erste Satz fertig? Lies ihn allein. Ergibt er Sinn?“',
        watch: 'Die Kinder schreiben jeden Satz ganz neu; prüfe drei Dinge in dieser Reihenfolge: Satzanfang, Namen und Nomen, Zeichen am Ende. Auf dem schwereren Blatt steht im Kasten auch das Ausrufezeichen. Lass beim Trennen jeden der beiden Sätze einzeln laut lesen, bevor das Zeichen gesetzt wird, und prüfe die Großschreibung am Anfang des zweiten Satzes.',
      },
    },
    '2:sentence-boundaries#saetze-berichtigen': {
      title: 'Sätze berichtigen: Satzanfang und Satzzeichen',
      objective: 'Die Kinder schreiben drei klein und ohne Zeichen gedruckte Sätze richtig ab: mit großem Satzanfang, großgeschriebenen Nomen und Namen und dem Satzzeichen am Ende.',
      routine: 'Ein Satzstreifen hängt an der Tafel, ganz klein und ohne Punkt: „die enten sind im karton“. Ein Kind legt eine Großbuchstaben-Karte über den Satzanfang, ein anderes über jedes Nomen (die Enten, der Karton), ein drittes setzt den Punkt. Dann liest die Klasse den berichtigten Satz.',
      note: {
        mistake: 'Die Kinder machen nur den Satzanfang groß und lassen die Nomen klein: „Die enten sind im karton.“ Andere setzen bei „wo sind die schweine“ einen Punkt, weil sie den Satz nicht laut lesen. Beim Abschreiben lassen sie Buchstaben aus, weil sie Wort für Wort abmalen.',
        words: 'Sag: „Berichtigen heißt: Jeder Fehler wird gefunden. Prüfe drei Dinge: Satzanfang, Nomen, Zeichen.“ Zu jedem Wort: „Kann ich der, die oder das davorsetzen? Dann schreibe ich es groß.“ Für das Ende: „Lies den Satz laut. Fragt er, kommt ein Fragezeichen.“',
        watch: 'Das Blatt gibt es für alle und schwerer; auf dem schwereren kommen Namen wie Finn dazu. Auf dem Blatt für alle nennt der Kasten oben nur Satzanfang und Satzzeichen; erinnere vorher daran, dass auch die Nomen groß werden. Lass die Kinder nach dem Abschreiben Wort für Wort vergleichen, mit dem Finger auf der Vorlage.',
      },
    },
    '2:compound-words#fugen-n-und-wortdetektiv': {
      title: 'Fugen-n oder nicht? Der Wort-Detektiv',
      objective: 'Die Kinder setzen zwei Nomen zu einem zusammengesetzten Nomen zusammen und entscheiden, ob ein n dazwischenkommt (Sonnenblume, aber Sandburg); als Wort-Detektive finden sie unter zwölf Wörtern die sechs zusammengesetzten und schreiben ihre zwei Teile auf.',
      note: {
        mistake: 'Die Kinder schreiben die Teile nebeneinander ab und vergessen das Fugen-n: „Sonneblume“, „Tintefisch“. Andere setzen überall ein n: „Sandnburg“. Beim Wort-Detektiv halten sie jedes lange Wort für zusammengesetzt und zerlegen Kürbis oder Krawatte in Stücke, die keine Wörter sind.',
        words: 'Sag: „Sprich das ganze Wort laut: Sonnenblume. Hörst du das n zwischen Sonne und Blume? Dann schreibst du es auch.“ Beim Detektiv: „Ein zusammengesetztes Nomen besteht aus zwei Wörtern, die es auch allein gibt. Gibt es Kür und bis? Nein, also ist Kürbis nicht zusammengesetzt.“',
        watch: 'Ob ein n dazwischen kommt, entscheidet das Ohr: Lass jedes Wort sprechen, bevor das Kästchen gefüllt wird; leer bleibt es zum Beispiel bei Vogelhaus und Regenschirm. Bei Geburtstag oder Badezimmer bleibt beim Zerlegen ein Buchstabe übrig (s, e): Nimm die Teile mit und ohne ihn an. Das schwerere Detektiv-Blatt hat keine Bilder mehr.',
      },
    },
    '2:compound-words#wortstern': {
      title: 'Wortstern: ein Wort, viele Zusammensetzungen',
      objective: 'Die Kinder bilden um ein Wort in der Mitte des Wortsterns neue Nomen (Goldfisch, Tintenfisch; Regenschirm, Regenwurm) und setzen zwei Bildwörter zu einem Nomen zusammen (Vogel und Haus: Vogelhaus).',
      note: {
        mistake: 'Die Kinder drehen die Reihenfolge um: „Fischgold“ oder „Mantelregen“. Sie schreiben das zweite Wort groß mitten im neuen Wort („RegenWurm“) oder getrennt. Bei Bildpaaren ohne Wort benennen sie ein Bild anders (Torte statt Kuchen) und finden kein Wort.',
        words: 'Sag: „Das letzte Wort sagt, was es ist: Ein Goldfisch ist ein Fisch. Das erste sagt, was für einer.“ Frage: „Ist ein Regenwurm ein Wurm oder ein Regen?“ Zum Schreiben: „Aus zwei Wörtern wird eins: zusammen, vorn groß, dann klein weiter.“',
        watch: 'Auf dem leichteren Wortstern steht unter jedem Bild sein Wort, auf dem Blatt für alle nur das Bild; benennt die Bilder vorher gemeinsam. Beim Blatt Bild und Bild hilft auf der leichteren Stufe ein Wortspeicher. Bei Glocke und Blume kommt ein n dazu: Glockenblume, wie in der Stunde davor. Lass jedes Kind zu einem Wort sagen, was es ist: „Ein Regenmantel ist ein Mantel für den Regen.“',
      },
    },
    '1:story-or-information': {
      title: 'Geschichte oder Sachtext?',
      objective: 'Die Kinder lesen kurze Texte, entscheiden: Geschichte oder Sachtext, und nennen Merkmale (Figuren mit Namen, Fachwörter, wie etwas wirklich ist); auf dem schwereren Blatt schreiben sie zu einem Thema je einen eigenen Satz.',
      routine: 'Die Lehrerin legt ein Bilderbuch und ein Sachbuch über dasselbe Tier nebeneinander, zum Beispiel über Igel, und liest aus beiden drei Sätze vor. Die Kinder sammeln an der Tafel in zwei Spalten, woran sie die Textsorte erkannt haben: Namen, „eines Tages“, wörtliche Rede oder Fachwörter.',
      note: {
        mistake: 'Die Kinder entscheiden nach dem Thema: Ein Text über einen Hund ist für sie ein Sachtext, auch wenn Bello mit Opa in den Park will. Umgekehrt halten sie den Sachtext über die Feuerwehr für eine Geschichte, weil sie selbst schon dort waren.',
        words: 'Sag: „Frag den Text: Erlebt hier jemand etwas, oder erklärt er, wie es wirklich ist?“ Gib Spuren: „Hat jemand einen Namen? Steht da eines Tages? Gilt der Satz für alle Hunde?“',
        watch: 'Auf dem leichteren Blatt stehen vier Texte zum Ankreuzen. Auf dem Blatt für alle kreuzen die Kinder zusätzlich an, zu welcher Textsorte ein Merkmal passt, etwa „Es gibt Figuren mit Namen“. Auf dem schwereren handeln zwei Texte vom selben Thema, und die Kinder schreiben einen Sachtext-Satz und einen Geschichten-Satz. Ein Sachtext-Satz gilt für alle („Die Feuerwehr löscht Brände.“), im Geschichten-Satz erlebt jemand etwas.',
      },
    },
    '2:two-versions-of-a-tale': {
      title: 'Zwei Fassungen eines Märchens vergleichen',
      objective: 'Die Kinder lesen ein Märchen in der Fassung der Brüder Grimm und in der von Charles Perrault und kreuzen bei Aussagen an, in welcher Fassung sie stehen; auf dem schwereren Blatt schreiben sie Unterschiede auf.',
      routine: 'Die Lehrerin erzählt, dass Märchen lange mündlich weitergegeben wurden und darum verschieden erzählt werden. Die Klasse sammelt, was sie von Rotkäppchen kennt. Dann lesen zwei Kinder die beiden Fassungen abwechselnd vor, und die Klasse ruft bei jeder Stelle, die anders ist: „Halt!“',
      note: {
        mistake: 'Die Kinder kreuzen an, was sie aus dem Märchen kennen, ohne in beiden Fassungen nachzulesen: Der Jäger kommt bei Grimm vor, also halten sie ihn für überall richtig. Bei „beide“ kreuzen sie nur eine Fassung an, weil sie nach der ersten Fundstelle aufhören.',
        words: 'Sag: „Bevor du ankreuzt, finde die Stelle: zuerst bei Grimm, dann bei Perrault.“ Frage: „Steht das in der ersten Fassung? Steht es auch in der zweiten? Dann ist es beide.“ Für die Unterschiede: „Bei Grimm …, aber bei Perrault …“',
        watch: 'Das leichtere Blatt fragt nur Grimm oder Perrault. Das Blatt für alle (zum Beispiel Aschenputtel: Schuh aus Gold oder aus Glas) und das schwerere haben „beide“ als dritte Antwort; das schwerere verlangt zwei Unterschiede und welches Ende besser gefällt. Bei Perrault endet Rotkäppchen, als der Wolf das Mädchen frisst: Lies die Fassung vorher selbst. Jede begründete Meinung zum Ende ist richtig.',
      },
    },
    '2:story-beginning-ending': {
      title: 'Wie eine Geschichte anfängt und endet',
      objective: 'Die Kinder lesen den Hauptteil einer Geschichte und wählen den Anfang, der sagt, wer, wo und wann, und den Schluss, der das Problem löst; auf dem schwereren Blatt schreiben sie Wer? Wo? Wann? auf und erfinden einen eigenen Schluss.',
      routine: 'Die Lehrerin liest nur den Hauptteil einer kurzen Geschichte vor, zum Beispiel die Suche nach der Katze Minka. Die Kinder fragen nach: Wer ist das? Wo sind wir? Wann ist das? Danach erzählen drei Kinder mündlich einen Schluss, und die Klasse prüft: Löst er das Problem?',
      note: {
        mistake: 'Die Kinder wählen den Anfang, in dem dieselben Namen vorkommen wie im Hauptteil, auch wenn er schon das Ende verrät: „Am Abend hörte Lea ein leises Miauen im Schrank“ ist kein Anfang. Beim Schluss nehmen sie einen Satz aus einer anderen Geschichte, weil er spannend klingt.',
        words: 'Sag: „Ein Anfang stellt vor: wer, wo, wann. Ein Schluss löst das Problem aus der Mitte.“ Frage beim Anfang: „Erfahre ich hier, wer Lea ist und was fehlt?“ Beim Schluss: „Ist das Problem jetzt gelöst? Hängt der Drachen noch im Baum?“',
        watch: 'Auf dem leichteren Blatt stehen zwei Anfänge und zwei Schlüsse zur Wahl, auf dem Blatt für alle vier, und unter den falschen Möglichkeiten steht auch ein Satz, der an eine andere Stelle der Geschichte gehört. Auf dem schwereren ist der eigene Schluss richtig, wenn er das Problem aus dem Hauptteil löst. Lies die gewählte Geschichte danach einmal ganz vor.',
      },
    },
    '2:read-and-answer#lesen-und-verstehen-feuerwehr-meer': {
      title: 'Lesen und verstehen: die Antwort im Text finden',
      objective: 'Die Kinder lesen kurze Geschichten (zum Beispiel „Bei der Feuerwehr“, „Ein Tag am Meer“) und kreisen zu jeder Frage die richtige Antwort ein; auf dem leichteren Blatt zeigt eine Satznummer, wo die Antwort steht.',
      note: {
        mistake: 'Die Kinder kreuzen an, was sie selbst erlebt haben oder was gut klingt, statt nachzulesen: Bei der Feuerwehr wählen sie „den Schlauch“, weil er zur Feuerwehr gehört, obwohl im Satz die Leiter steht. Andere lesen nur die Frage und raten.',
        words: 'Sag: „Die Antwort steht im Text. Finde den Satz und leg den Finger darauf, bevor du einkreist.“ Auf dem leichteren Blatt: „Die Zahl sagt dir, in welchem Satz die Antwort steht. Zähl die Sätze mit.“ Frage danach: „Welche Wörter im Satz haben dir geholfen?“',
        watch: 'Das leichtere Blatt nummeriert die Sätze und nennt bei jeder Frage die Satznummer. Das Blatt für alle bringt eine andere Geschichte (zum Beispiel „In der Bücherei“) ohne Nummern. Das schwerere fragt nach Gefühlen und Gründen, und die Antwort auf Frage 3 schreiben die Kinder selbst. Bei einer falschen Antwort liest das Kind den Satz vor, in dem die richtige steht.',
      },
    },
    '2:read-and-answer#lesen-und-verstehen-turnbeutel-schnee': {
      title: 'Lesen und verstehen: Gründe und Gefühle erschließen',
      objective: 'Die Kinder lesen kurze Geschichten (zum Beispiel „Der verschwundene Turnbeutel“, „Der Schneetag“), beantworten Fragen, deren Antwort nicht wörtlich dasteht, und schreiben eine Warum-Antwort als ganzen Satz.',
      note: {
        mistake: 'Bei Fragen mit „wohl“ suchen die Kinder vergeblich den passenden Satz und geben auf. Bei Warum-Fragen schreiben sie ab, was passiert, statt den Grund: „Samira rennt in die Turnhalle.“ Andere erfinden einen Grund, der nicht in der Geschichte steckt.',
        words: 'Sag: „Manche Antworten stehen nicht wörtlich im Text. Du findest sie mit dem Text und mit deinem Kopf: Was würde Samira fühlen?“ Für Warum-Fragen: „Beginne mit weil und nenne den Grund: …, weil der Sportunterricht gleich beginnt.“ Frage zurück: „Welcher Satz verrät dir das?“',
        watch: 'Auf dem leichteren Blatt nennen die Fragen noch die Satznummer. Das Blatt für alle bringt andere Geschichten, zum Beispiel „Das vergessene Pausenbrot“; dort fragt Frage 3 nach Tims Grund für die zwei Müsliriegel. Auf dem schwereren kreuzen die Kinder bei Frage 1 und 2 an und schreiben Frage 3 selbst. Nimm jede Begründung an, die sich auf einen Satz der Geschichte stützt.',
      },
    },
    // ---------------------------------------------------------------- Klasse 3: Stunden in laufenden Einheiten
    '3:listen-for-main-idea': {
      title: 'Zuhören: das Wichtigste heraushören',
      objective: 'Die Kinder hören einen Sachtext zweimal, kreuzen an, worum es vor allem geht, und prüfen Einzelheiten mit richtig oder falsch; auf dem schwereren Blatt notieren sie drei Stichwörter.',
      routine: 'Vor dem Vorlesen klärt die Klasse die Zuhör-Regeln: Stifte liegen, Blick zur Vorleserin. Beim ersten Hören hören alle nur zu, danach sagt ein Kind in einem Satz, worum es ging. Beim zweiten Hören heben die Kinder die Hand bei einer Einzelheit, die sie sich merken wollen.',
      note: {
        mistake: 'Die Kinder kreuzen als Hauptsache eine Einzelheit an, die sie sich gut gemerkt haben, oder etwas, das sie schon wissen („warum Bienen stechen können“). Bei richtig oder falsch entscheiden sie nach ihrem Wissen statt nach dem Gehörten.',
        words: 'Sag vor dem ersten Lesen: „Hör erst nur zu. Danach frage ich: Worum ging es vor allem?“ Vor dem zweiten: „Jetzt achtest du auf die Einzelheiten.“ Bei einer falschen Hauptsache: „Ging es im ganzen Text darum oder nur in einem Satz?“',
        watch: 'Der Vorlesetext steht auf der Seite für Erwachsene; lies ihn langsam und zweimal, die Kinder lesen nicht mit. Die Texte wechseln, zum Beispiel „Wie Bienen Honig machen“, „Der Igel im Herbst“ oder „Besuch bei der Feuerwehr“. Das Blatt für alle lässt sechs Sätze prüfen, das schwerere zusätzlich drei Stichwörter notieren. Ein Stichwort ist richtig, wenn es im Text vorkam.',
      },
    },
    '3:compare-languages': {
      title: 'Sprachen vergleichen: ein Wort in vielen Sprachen',
      objective: 'Die Kinder ordnen englische, niederländische und schwedische Wörter den deutschen zu (Haus, house, huis, hus), vergleichen, was gleich und was anders ist, und schreiben auf dem schwereren Blatt das Wort in ihrer Familiensprache dazu.',
      routine: 'Die Kinder bringen Wörter aus ihren Familiensprachen mit: Wie heißt Haus, Ball oder Katze bei euch zu Hause? Die Klasse schreibt sie auf Karten unter das deutsche Wort und hört genau hin: Welche klingen ähnlich, welche ganz anders? Kinder ohne zweite Sprache bringen Wörter aus Liedern oder dem Englischunterricht mit.',
      note: {
        mistake: 'Die Kinder ordnen nach dem ersten Buchstaben und setzen „brood“ zu Ball oder „bal“ zu Brot. Sie schreiben die fremden Wörter groß, weil Haus ein Nomen ist („House“), obwohl man im Englischen, Niederländischen und Schwedischen Nomen klein schreibt.',
        words: 'Sag: „Vergleiche Buchstabe für Buchstabe: Haus, house, huis, hus. Was bleibt gleich?“ Frage: „Welches Wort klingt fast wie das deutsche? Welches ist ganz anders?“ Zur Großschreibung: „Nur im Deutschen schreiben wir alle Nomen groß.“',
        watch: 'Das leichtere Blatt vergleicht Englisch und Niederländisch, das Blatt für alle und das schwerere zusätzlich Schwedisch; das schwerere hat eine Spalte „meine Sprache“. Ein Kind, das nur Deutsch spricht, fragt zu Hause oder lässt sie frei. Erwarte keine richtige Schreibweise in Sprachen, die du nicht kennst. Dass türkische oder arabische Wörter ganz anders aussehen, ist auch ein Ergebnis: Nicht alle Sprachen sind verwandt.',
      },
    },
    '3:literal-nonliteral': {
      title: 'Redensarten: Was ist gemeint?',
      objective: 'Die Kinder lesen Redensarten in kleinen Szenen (die Ohren spitzen, jemandem die Daumen drücken) und kreuzen an, was gemeint ist; auf dem schwereren Blatt malen sie eine Redensart wörtlich und schreiben einen eigenen Satz.',
      routine: 'Die Lehrerin spielt eine Redensart wörtlich vor: Sie zupft mit den Fingern ihre Ohren spitz. Die Kinder raten, was gemeint ist. Danach sammelt die Klasse Redensarten, die die Kinder von zu Hause kennen, und erzählt, in welcher Lage man sie sagt.',
      note: {
        mistake: 'Die Kinder kreuzen die wörtliche Bedeutung an: Wer mit dem falschen Fuß aufgestanden ist, hat den falschen Schuh angezogen. Andere lesen nur die Redensart und nicht die Szene und wählen die Antwort, in der ein Wort aus der Redensart vorkommt.',
        words: 'Sag: „Eine Redensart meint etwas anderes, als die Wörter sagen. Lies die Szene: Was ist da los?“ Frage: „Hat Paul wirklich den falschen Schuh an? Wie ist er beim Frühstück?“',
        watch: 'Das leichtere Blatt bietet zwei Antworten, das Blatt für alle und das schwerere drei. Auf dem schwereren malen die Kinder eine Redensart wörtlich, das darf lustig aussehen, und schreiben einen eigenen Satz; er ist richtig, wenn die Redensart in eine passende Lage gesetzt ist. Kinder, die Deutsch als Zweitsprache lernen, kennen viele Redensarten nicht: Fragt nach Redensarten aus ihren Sprachen.',
      },
    },
    '2:pronouns#sein-oder-ihr': {
      title: 'Possessivpronomen: sein oder ihr?',
      objective: 'Die Kinder sehen, wem ein Ding gehört, und wählen sein, seine, ihr oder ihre: Das Wort richtet sich nach der Person, die Endung nach dem Ding (Das ist Tom. Das ist seine Trommel.).',
      routine: 'Im Sitzkreis gehen Dinge der Kinder herum: Mütze, Turnbeutel, Federmäppchen. Wer ein Ding hochhält, sagt zum Beispiel: „Das ist Lena. Das ist ihre Mütze.“ oder „Das ist Ben. Das ist sein Turnbeutel.“ Die Klasse prüft: Gehört es einem Jungen oder einem Mädchen, und heißt das Ding der, die oder das?',
      note: {
        mistake: 'Die Kinder richten sich nach dem Ding statt nach der Person: Weil es „die Trommel“ heißt, wählen sie „ihre“, obwohl sie Tom gehört. Andere wählen sein oder ihr richtig, vergessen aber das e bei einem die-Wort: „sein Trommel“.',
        words: 'Sag: „Erst fragen: Wem gehört es? Einem Jungen: sein. Einem Mädchen: ihr.“ Dann: „Wie heißt das Ding mit Begleiter? Die Trommel: Dann kommt ein e dazu, seine Trommel, ihre Trommel.“ Lass die Kinder beide Fragen laut stellen.',
        watch: 'Auf dem leichteren Blatt und dem Blatt für alle kreisen die Kinder aus sein, seine, ihr und ihre ein, auf dem schwereren schreiben sie das Wort selbst in die Lücke. Bei der- und das-Wörtern gibt es kein e: sein Hund, ihr Boot. Der Name zeigt, wem das Ding gehört; das Bild der Person hilft bei Namen, die ein Kind nicht kennt (Leni, Zoe). Lass jeden fertigen Satz laut lesen.',
      },
    },
    '3:adjective-suffixes-ig-lich': {
      title: 'Adjektive mit -ig und -lich',
      objective: 'Die Kinder bilden aus Nomen Adjektive mit -ig oder -lich (Wind, windig; Glück, glücklich) und schreiben sie klein; auf dem schwereren Blatt verlängern sie das Adjektiv, um zu hören, ob am Ende g oder ch steht.',
      routine: 'Die Klasse spielt Wetterbericht: Die Lehrerin zeigt Karten mit Sonne, Wind, Nebel und Frost, die Kinder sagen: „Heute ist es sonnig, windig, neblig, frostig.“ Dann legt die Klasse Nomen- und Adjektivkarten nebeneinander und vergleicht: Was ist neu? Was wird jetzt klein geschrieben?',
      note: {
        mistake: 'Die Kinder schreiben das neue Adjektiv groß, weil das Nomen groß war: „Windig“, „Glücklich“. Am Wortende hören sie „ich“ und schreiben „schmutzich“, oder sie behalten das ganze Nomen und schreiben „hungerig“ statt hungrig.',
        words: 'Sag: „Aus dem Nomen wird ein Adjektiv: Es sagt, wie etwas ist. Darum schreibst du es klein.“ Zum Ende: „Hörst du ich, verlängere: der hungrige Hund. Jetzt hörst du das g.“ Zur Wahl der Endung: „Probier beide laut: windlich oder windig? Was sagt man?“',
        watch: 'Das leichtere Blatt lässt die Endung einkreisen, das Blatt für alle das Adjektiv in einen Satz schreiben (Seine Hose ist schmutzig.), das schwerere verlängern und g oder ch eintragen. Achte auf hungrig ohne e und auf den Umlaut in gefährlich. Ein Kind, das die Endung nach Gefühl wählt, darf laut ausprobieren: Das Ohr entscheidet hier zuverlässig.',
      },
    },
    '3:joining-words': {
      title: 'Sätze verbinden: und, aber, weil, denn',
      objective: 'Die Kinder wählen das passende Bindewort: und reiht aneinander, aber zeigt einen Gegensatz, weil und denn nennen einen Grund; nach weil steht das Verb am Ende. Auf dem schwereren Blatt verbinden sie zwei Sätze selbst mit weil.',
      routine: 'Jede Gruppe bekommt Satzstreifen und eine Bindewort-Karte. Die Kinder legen zwei Streifen mit ihrer Karte zusammen und lesen vor: „Ich bleibe drinnen, denn es regnet.“ Dann tauschen sie die Karte gegen weil und schieben den Verb-Streifen ans Ende: „…, weil es regnet.“',
      note: {
        mistake: 'Die Kinder setzen weil auch dort, wo das Verb an zweiter Stelle steht, weil man im Alltag so spricht: „Tim isst zwei Brote, weil er hat großen Hunger.“ Andere nehmen und, wo ein Gegensatz steht, und überhören ihn im Inhalt: „lecker, aber noch zu heiß“.',
        words: 'Sag: „Schau zuerst auf das Verb nach der Lücke. Steht es am Ende, passt weil. Steht es gleich am Anfang, passt denn.“ Frage: „Ist es ein Grund, ein Gegensatz, oder kommt einfach etwas dazu?“',
        watch: 'Das leichtere Blatt bietet zwei Bindewörter, das Blatt für alle drei, das schwerere drei und dazu zwei Sätze, die die Kinder selbst mit weil verbinden (Der Junge lacht, weil der Film lustig ist.). Prüfe dort zuerst das Verb am Ende, dann das Komma vor weil. Gesprochen ist „weil er hat Hunger“ üblich; geschrieben steht das Verb am Ende.',
      },
    },
    '3:abc-order-third-letter': {
      title: 'Nach dem dritten Buchstaben ordnen',
      objective: 'Die Kinder nummerieren Wörter, deren erste zwei Buchstaben gleich sind, nach dem Abc (Blatt, Block, Blume) und entscheiden nach dem dritten Buchstaben; auf dem schwereren Blatt schreiben sie eine Reihe geordnet auf.',
      routine: 'Fünf Kinder bekommen je eine Wortkarte mit Ba am Anfang (Bad, Ball, Bank, Bart, Bauch) und stellen sich nach dem Abc auf. Die Klasse sagt das Abc mit und hält bei d, l, n, r und u an. Wer eine Karte falsch stehen sieht, darf umstellen und begründen.',
      note: {
        mistake: 'Die Kinder vergleichen nur den ersten Buchstaben und lassen die Wörter so stehen, wie sie auf dem Blatt kommen. Andere ordnen nach der Länge, kurze Wörter zuerst, und setzen Zelt vor Zebra, oder sie springen zum letzten Buchstaben.',
        words: 'Sag: „Fahr mit dem Finger Buchstabe für Buchstabe nach rechts. Sind die Buchstaben gleich, gehst du weiter. Der erste andere Buchstabe entscheidet.“ Hilfe: „Male die gleichen Buchstaben mit einem Farbstift an. Den nächsten vergleichst du im Abc.“',
        watch: 'Das leichtere Blatt hat Reihen mit drei Wörtern, das Blatt für alle mit vier, das schwerere mit fünf. Prüfe die Nummern, nicht die Schrift: Eine Reihe ist nur richtig, wenn alle Nummern stimmen. Wer das Abc noch nicht sicher kann, legt eine Abc-Leiste daneben. Das Ordnen nach dem dritten Buchstaben braucht die Klasse beim Nachschlagen in der nächsten Stunde.',
      },
    },
    '3:noun-staircase': {
      title: 'Die Nomentreppe: Nomen erkennen und großschreiben',
      objective: 'Die Kinder bauen Nomentreppen (der Ball, der bunte Ball, der bunte runde Ball), erkennen so Nomen in klein geschriebenen Sätzen und schreiben die Sätze richtig ab; auf dem schwereren Blatt finden sie auch Nomen für Gefühle wie Angst oder Freude.',
      routine: 'Ein Kind steht vorn mit der Karte „Ball“. Nacheinander stellen sich Kinder mit „der“, „bunte“ und „runde“ davor, und die Klasse liest jede Stufe laut. Dann probiert die Klasse dasselbe mit „fällt“: Passt „der bunte fällt“? Nein, also ist fällt kein Nomen.',
      note: {
        mistake: 'Die Kinder halten jedes Wort nach einem Begleiter für ein Nomen und kreisen in „die alte brücke“ das Wort alte ein. Gefühle und Gedanken erkennen sie nicht als Nomen, weil man sie nicht anfassen kann, und schreiben „große angst“ klein.',
        words: 'Sag: „Das Nomen steht ganz oben auf der Treppe, am Ende. Davor passen ein Begleiter und Adjektive.“ Probe für jedes Wort: „Kann ich der, die oder das und ein Adjektiv davorsetzen? Die große Angst: Ja, also groß.“',
        watch: 'Das leichtere Blatt baut eine Treppe mit Adjektiven aus dem Kasten und lässt in Sätzen das Nomen einkreisen; das Blatt für alle baut zwei Treppen. Auf dem schwereren ist alles klein geschrieben, die Kinder kreisen alle Nomen ein, auch angst, nacht oder streit, und bauen eine eigene Treppe mit „die Freude“. Das erste Wort eines Satzes wird auch großgeschrieben, ohne Nomen zu sein.',
      },
    },
    '3:time-words-in-stories': {
      title: 'Satzanfänge, die die Geschichte weiterführen',
      objective: 'Die Kinder setzen vier Satzanfänge passend in eine kurze Geschichte ein (Am Samstagmorgen, Danach, Plötzlich, Zum Schluss), erkennen, welcher an den Anfang, in die Mitte und an den Schluss gehört, und schreiben danach mit verschiedenen Satzanfängen.',
      routine: 'Vier Kinder bekommen je eine Karte mit einem Satzanfang und stellen sich in eine Reihe; die Klasse erzählt dazu eine Geschichte vom Schulweg, und jedes Kind mit Karte beginnt den nächsten Satz. Dann werden die Karten vertauscht, und alle hören, warum „Zum Schluss“ nicht am Anfang stehen kann.',
      note: {
        mistake: 'Die Kinder setzen die Satzanfänge in der Reihenfolge des Kastens ein und lesen die Geschichte nicht zurück. „Plötzlich“ setzen sie an den Anfang, weil es spannend klingt, obwohl noch gar nichts geschehen ist.',
        words: 'Sag: „Manche Satzanfänge sagen, wann es losgeht: Am Samstagmorgen, Eines Tages. Manche führen weiter: Danach, Dann. Einer bringt die Überraschung: Plötzlich. Einer beendet: Zum Schluss.“ Nach dem Einsetzen: „Lies die ganze Geschichte. Stimmt die Reihenfolge?“',
        watch: 'Auf dem leichteren Blatt setzen die Kinder nur ein. Auf dem Blatt für alle schreiben sie danach einen Text neu, in dem jeder Satz mit „Dann“ beginnt, mit anderen Satzanfängen. Auf dem schwereren erzählen sie die Geschichte selbst weiter und beginnen jeden Satz anders. Zähle mit dem Kind, wie viele verschiedene Satzanfänge es benutzt hat.',
      },
    },
    '3:context-clues': {
      title: 'Unbekannte Wörter aus dem Text klären',
      objective: 'Die Kinder lesen kurze Sachtexte mit einem rot gedruckten, unbekannten Wort (Kobel, Scheune, Fettpolster) und finden seine Bedeutung mit Hilfe der Sätze davor und danach; auf dem schwereren Blatt erklären sie ein Wort mit eigenen Worten.',
      routine: 'Die Lehrerin schreibt einen Satz mit einem Fantasiewort an die Tafel: „Der Igel rollt sich zu einer stacheligen Kugel zusammen, einem Plumpel.“ Die Kinder erklären, was ein Plumpel ist, und zeigen, welche Wörter es verraten. So merken sie: Oft erklärt der Text das Wort selbst.',
      note: {
        mistake: 'Die Kinder raten nach dem Klang oder nach einem Wortteil: „in Strömen“ heißt für sie „in einem Fluss“. Andere lesen nur den Satz mit dem roten Wort und hören auf, obwohl der nächste Satz die Erklärung bringt („Ein solches Eichhörnchennest heißt Kobel.“).',
        words: 'Sag: „Lies weiter. Oft erklärt der nächste Satz das Wort.“ Frage: „Welche Wörter im Text haben dir verraten, was eine Scheune ist? Unterstreiche sie.“ Bei zusammengesetzten Wörtern: „Zerleg das Wort: Fett und Polster.“',
        watch: 'Das leichtere Blatt bietet zwei Antworten, das Blatt für alle drei, das schwerere drei und dazu eine eigene Erklärung. Die ist richtig, wenn sie zum Text passt, auch in Kinderwörtern („es regnet ganz viel“). Das Wörterbuch kommt erst, wenn der Text nicht hilft: Diese Reihenfolge sollen die Kinder behalten.',
      },
    },
    '3:take-notes-and-sort': {
      title: 'Stichwörter notieren und ordnen',
      objective: 'Die Kinder lesen einen Sachtext über ein Tier (zum Beispiel Igel, Fledermaus, Fuchs), ordnen Stichwörter den Überschriften Aussehen, Nahrung, Lebensraum und Im Winter zu und schreiben auf dem schwereren Blatt eigene Stichwörter.',
      routine: 'Die Lehrerin schreibt einen Satz an die Tafel („Der Igel hat Stacheln auf dem Rücken und eine spitze Schnauze.“) und streicht mit der Klasse alles durch, was man nicht braucht. Übrig bleiben zwei Stichwörter. Dann kürzen die Kinder zu zweit zwei weitere Sätze.',
      note: {
        mistake: 'Die Kinder schreiben ganze Sätze ab statt Stichwörter. Beim Ordnen gehen sie nach einem einzelnen Wort: „Herz schlägt langsam“ kommt zu Aussehen, weil das Herz zum Körper gehört, obwohl es zum Winterschlaf gehört.',
        words: 'Sag: „Ein Stichwort ist kein Satz. Es hält nur das Wichtigste fest, wie ein Einkaufszettel.“ Frage beim Ordnen: „Sagt das Stichwort, wie das Tier aussieht, was es frisst, wo es lebt oder was es im Winter tut?“',
        watch: 'Das leichtere Blatt hat drei Überschriften, das Blatt für alle vier (mit „Im Winter“). Auf dem schwereren kreuzen die Kinder an, welche Notiz ein Stichwort ist, und schreiben zu jeder Überschrift zwei eigene. Prüfe dort, ob die Stichwörter im Text stehen und nicht aus dem eigenen Wissen kommen. Das Ordnen brauchen die Kinder später für einen eigenen Sachtext.',
      },
    },
    '3:maps-diagrams-photos': {
      title: 'Karte, Schaubild und Text: Informationen verbinden',
      objective: 'Die Kinder lesen einen kurzen Text zusammen mit einem Säulendiagramm oder einer Karte mit Feldern (B2) und beantworten Fragen, für die sie beides brauchen; auf dem schwereren Blatt beschreiben sie einen Weg im Park.',
      routine: 'Die Klasse baut an der Tafel ein eigenes Säulendiagramm: Wie kommt ihr zur Schule? Jedes Kind klebt einen Punkt über zu Fuß, Fahrrad, Bus oder Auto. Dann liest die Klasse ab: Welche Säule ist am höchsten? Wie viele kommen mit dem Bus?',
      note: {
        mistake: 'Die Kinder schätzen die Säulenhöhe nach Augenmaß und zählen die Linien nicht. Bei der Karte nennen sie zuerst die Zahl, dann den Buchstaben („3A“), oder sie suchen eine Antwort auf der Karte, die nur im Text steht: Dass am Eingang ein Plan hängt, verrät nur der Text.',
        words: 'Sag: „Lies zuerst die Überschrift und die Bildzeichen. Dann fahr mit dem Finger die Säule hoch und zähl die Linien.“ Für die Karte: „Erst der Buchstabe oben, dann die Zahl an der Seite: B2.“ Bei jeder Frage: „Steht die Antwort in der Karte, im Text, oder brauchst du beides?“',
        watch: 'Das leichtere Blatt hat zum Beispiel ein Säulendiagramm zum Schulweg (von einer Linie zur nächsten ist es ein Kind), das Blatt für alle und das schwerere eine Parkkarte mit Feldern. Auf dem schwereren beschreiben die Kinder einen Weg im Park; er ist richtig, wenn ein anderes Kind ihm auf der Karte folgen kann. Lass Fragen, für die man Text und Karte braucht, zu zweit lösen.',
      },
    },
    '3:elfchen': {
      title: 'Ein Elfchen schreiben',
      objective: 'Die Kinder lernen den Bauplan des Elfchens (1, 2, 3, 4, 1 Wörter in fünf Zeilen), prüfen Gedichte daran und schreiben ein eigenes Elfchen, zuerst zu einer vorgegebenen Farbe, auf dem schwereren Blatt zu einem eigenen Thema.',
      routine: 'Die Lehrerin schreibt ein Elfchen an die Tafel, und die Kinder zählen die Wörter jeder Zeile an den Fingern. Dann entsteht ein Klassen-Elfchen: Die Kinder rufen eine Farbe, ein Ding, einen Ort, einen Ich-Satz und ein Schlusswort, und nach jeder Zeile prüft die Klasse die Zahl der Wörter.',
      note: {
        mistake: 'Die Kinder zählen Silben statt Wörter oder vergessen in Zeile 2 den Begleiter: „Apfel“ statt „der Apfel“. In Zeile 4 schreiben sie einen langen Satz und kommen über vier Wörter („ich baue einen großen Schneemann“). Manche reimen, weil sie glauben, ein Gedicht müsse sich reimen.',
        words: 'Sag: „Ein Elfchen hat elf Wörter. Zähl jede Zeile an den Fingern: eins, zwei, drei, vier, eins.“ Zu Zeile 4: „Fang mit ich an und sag in genau vier Wörtern, was du tust oder denkst.“ Und: „Ein Elfchen muss sich nicht reimen.“',
        watch: 'Das leichtere Blatt gibt die Farbe Rot und für jede Zeile Wörter im Kasten vor; das Blatt für alle lässt zuerst zwei Gedichte prüfen und dann ein Elfchen zu Weiß schreiben; auf dem schwereren finden die Kinder die falsche Zeile und wählen ein eigenes Thema. Das eigene Elfchen ist richtig, wenn der Bauplan stimmt; Inhalt und Wörter gehören dem Kind. Lass einige vorlesen und hängt sie aus.',
      },
    },
    // ---------------------------------------------------------------- neue Einheit: de1-laute-reime-silben
    'K:sound-position#anlaut-inlaut-auslaut': {
      title: 'Anlaut, Inlaut, Auslaut: den Buchstaben schreiben',
      objective: 'Die Kinder sprechen Bildwörter deutlich, hören den letzten Laut (Hut, Wal, Stern) oder den Selbstlaut in der Mitte (Rock, Kamm, Buch) und schreiben den Buchstaben dazu.',
      note: {
        mistake: 'Die Kinder schreiben den ersten Laut, weil sie ihn am sichersten hören: bei Hut ein H. In der Mitte schreiben sie den Mitlaut, der nach dem Selbstlaut kommt (m bei Kamm). Bei Herz und Kranz hören sie am Ende „ts“ und schreiben ts oder s statt z.',
        words: 'Sag: „Sprich das Wort langsam und halte den letzten Laut lang: Wal-l-l. Was hörst du ganz zum Schluss?“ Für die Mitte: „Der Selbstlaut ist der Laut, bei dem dein Mund offen bleibt und den du singen kannst: Ro-o-ock.“ Dann: „Ist es der Anfang, die Mitte oder das Ende?“',
        watch: 'Benennt die Bilder vorher gemeinsam, denn das Wort entscheidet über den Buchstaben: Schrank endet auf k, Pizza auf a, Biene auf e. Bei Tür ist ü in der Mitte richtig. Beide Blätter gibt es in einer Stufe mit sechs bis acht Bildern. Wer den Auslaut nicht hört, spricht das Wort zweimal und klopft beim letzten Laut auf den Tisch.',
      },
    },
    '1:rhyming#reime-ergaenzen': {
      title: 'Reime ergänzen und Reimketten bilden',
      objective: 'Die Kinder lesen gereimte Zweizeiler und setzen das fehlende Reimwort ein (Thron, Telefon), und sie schreiben zu einem Bildwort Reimwörter aus dem Kasten auf (Dose: Hose, Rose).',
      note: {
        mistake: 'Die Kinder wählen ein Wort, das zum Inhalt passt, aber nicht reimt: „Der Ball rollt weg, er ist so rund, und landet vor dem großen Haus.“ Bei den Reimketten nehmen sie Wörter mit gleichem Anfang (Kamm und Krone) oder ein Wort, das nur ähnlich klingt (Schal zu Schwamm).',
        words: 'Sag: „Lies beide Zeilen laut. Hör auf das letzte Wort der ersten Zeile: Thron. Welches Wort klingt am Ende genauso?“ Lass das Ende allein sprechen: „-on, -on: Telefon.“ Bei den Ketten: „Sprich das Bildwort und dann jedes Wort im Kasten dazu. Klingen die Enden gleich?“',
        watch: 'Das leichtere Zweizeiler-Blatt bietet drei Wörter zum Einkreisen, das Blatt für alle zeigt ein Bild für das Reimwort, das schwerere einen Kasten, in dem zwei Wörter nirgends passen. Bei den Reimketten suchen die Kinder zwei, auf dem schwereren Blatt drei Reimwörter. Benennt die Bilder vorher gemeinsam (Dose, nicht Büchse). Lass die fertigen Zweizeiler laut vorlesen: Das Ohr merkt den falschen Reim.',
      },
    },
    '1:rhyming#eigene-reimwoerter': {
      title: 'Eigene Reimwörter schreiben',
      objective: 'Die Kinder lesen ein Wort neben einem Bild (Haus, Krone, Hand) und schreiben selbst ein, zwei oder drei Wörter auf, die sich darauf reimen.',
      routine: 'Reimball im Kreis: Die Lehrerin wirft den Ball und sagt „Haus“, das fangende Kind antwortet mit einem Reimwort („Maus“) und wirft weiter. Fällt niemandem mehr etwas ein, beginnt ein neues Wort. Unsinnwörter wie „Paus“ zählen beim Spiel, werden aber nicht aufgeschrieben.',
      note: {
        mistake: 'Die Kinder schreiben Wörter, die zum Bild passen statt zum Klang: zu Krone „König“. Andere tauschen nur den ersten Buchstaben und schreiben Unsinnwörter wie „Pand“ oder „Tose“. Beim Abschreiben des Endes übernehmen sie es falsch: „Strant“.',
        words: 'Sag: „Ein Reimwort klingt hinten gleich: Hand, Sand, Strand. Es muss ein echtes Wort sein, das du kennst.“ Frage: „Was ist eine Tose? Kennst du das? Dann such ein anderes.“ Beim Schreiben: „Das Ende kannst du vom Wort abschauen: -and.“',
        watch: 'Das leichtere Blatt verlangt ein Reimwort zu jedem Bildwort, das Blatt für alle zwei, das schwerere drei, und dort stehen die Wörter ohne Bild (Maus, Dose, Elefant, Kamm). Bei Oval und Elefant ist Reimen schwer: Wal und Hand reichen. Klingt ein Ende gleich und wird anders geschrieben (Wal, Saal), ist es ein Reim; verbessere nur die Schreibung.',
      },
    },
    '1:syllables-split#silbensalat': {
      title: 'Fehlende Silben und Silbensalat',
      objective: 'Die Kinder schwingen Bildwörter in Silben, schreiben eine fehlende Silbe in das Kästchen (Ka-mel, Fle-der-maus) und ordnen durcheinandergeratene Silben zum ganzen Wort (ger, Ti: Tiger).',
      note: {
        mistake: 'Beim Silbensalat schreiben die Kinder die Silben in der Reihenfolge ab, in der sie stehen: „Gerti“, „Ninchenka“. Bei der fehlenden Silbe schreiben sie das ganze Wort ins Kästchen oder nur einen Buchstaben. Den großen Buchstaben setzen sie an die erste Silbe auf dem Blatt statt an den Wortanfang.',
        words: 'Sag: „Schwing das Wort mit dem Arm: Ka-nin-chen. Bei jedem Bogen eine Silbe. Welche fehlt?“ Beim Salat: „Die Silbe mit dem großen Buchstaben ist der Anfang. Such sie zuerst.“ Danach: „Lies dein Wort laut. Kennst du es?“',
        watch: 'Auf dem leichteren Blatt fehlt bei zweisilbigen Wörtern eine Silbe, auf dem Blatt für alle auch in langen Wörtern (Ka-nin-chen, Nil-pferd), auf dem schwereren mitten in An-ti-lo-pe. Beim Salat hat das leichtere Blatt Wörter mit zwei Silben, die anderen auch mit drei. Der große Anfangsbuchstabe ist ein Hinweis, den die Kinder nutzen dürfen. Prüfe beim Kästchen, ob die ganze Silbe dasteht.',
      },
    },
    '1:syllables-split#zwei-oder-drei-silben': {
      title: 'Zwei oder drei Silben? Silben und Laute',
      objective: 'Die Kinder klatschen Wörter aus einer Wortliste, sortieren sie nach zwei oder drei Silben und schreiben sie mit Silbenstrich auf (Del-fin, Fle-der-maus); dann schreiben sie unter jeden Silbenbogen eines Bildwortes seine Laute in Kästchen.',
      note: {
        mistake: 'Die Kinder klatschen schnell und verschlucken eine Silbe, „Ka-chen“ statt Ka-nin-chen, oder klatschen für jeden Laut. Den Silbenstrich setzen sie nach Gefühl, oft nach dem ersten Buchstaben. Unter den Bögen schreiben sie die Laute der zweiten Silbe noch in den ersten Bogen.',
        words: 'Sag: „Sprich und schwing zugleich: Hub-schrau-ber. Jeder Schwung ist eine Silbe, und in jeder Silbe klingt ein Selbstlaut.“ Beim Schreiben: „Der Strich kommt dorthin, wo dein Arm neu schwingt.“ Für die Kästchen: „Erst die Silbe sprechen, dann ihre Laute in ihren Bogen.“',
        watch: 'Die Wortliste hat Bilder; auf dem schwereren Blatt kommen lange Wörter wie Hubschrauber oder Lastwagen dazu. Das Blatt mit Silben und Lauten gibt es für alle und schwerer. Wo genau der Strich sitzt, ist zweitrangig, solange die Zahl der Silben stimmt; die Trennregeln kommen später. Lass jedes Kind ein Wort vor der Gruppe schwingen.',
      },
    },
    '1:word-families-syllable-reading#silbenwoerter-lesen': {
      title: 'Silbenwörter lesen und schreiben',
      objective: 'Die Kinder lesen Wörter, die in Silben getrennt gedruckt sind (Schlit-ten, Blu-men-kohl), suchen ihr Bild in der Bildleiste und schreiben die Nummer dazu; dann setzen sie Silben zusammen (Fens + ter) und schreiben das ganze Wort.',
      note: {
        mistake: 'Die Kinder lesen jede Silbe richtig, ziehen sie aber nicht zusammen und erkennen das Wort nicht: „Schlit … ten?“ Andere lesen nur die erste Silbe und nehmen das erste Bild, das so anfangen könnte. Beim Schreiben lassen sie eine Lücke oder das Pluszeichen stehen: „Fens ter“.',
        words: 'Sag: „Lies Silbe für Silbe und schwing dabei. Dann noch einmal schneller, bis es ein Wort wird: Schlit-ten, Schlitten.“ Frage: „Kennst du das Wort? Wo ist sein Bild?“ Beim Schreiben: „Die Silben rücken zusammen, ohne Lücke.“',
        watch: 'In der Bildleiste stehen mehr Bilder als Wörter, so bleibt eins übrig. Das schwerere Lese-Blatt hat lange Wörter wie Ste-tho-skop und Kän-gu-ru. Sprecht vorher über Bilder, die nicht jedes Kind kennt (Kajak, Gazelle, Stethoskop). Ein Kind, das jede Silbe einzeln liest und das Wort nicht hört, übt weiter mit dem Silbenteppich.',
      },
    },
    // ---------------------------------------------------------------- neue Einheit: de1-lesen-ueben
    'K:read-decodable-text': {
      title: 'Ein Leseheft lesen und dazu malen',
      objective: 'Die Kinder falten ein kleines Leseheft, das nur Buchstaben enthält, die sie schon kennen, lesen jede Seite und malen dazu, was dort steht (Das Lama ist rosa! Der Esel ist lila!).',
      routine: 'Die Lehrerin faltet ein Heft Schritt für Schritt mit der Klasse. Dann liest sie eine Seite mit Gesten vor, und die Kinder lesen sie im Chor nach. In Lesepaaren liest jedes Kind dem anderen eine Seite vor, bevor gemalt wird; schwierige Wörter schwingen sie in Silben.',
      note: {
        mistake: 'Die Kinder malen sofort los und lesen die Seite nur halb: Lama und Esel sind da, aber in den falschen Farben. Andere malen, was sie sich zum Tier vorstellen, statt was der Satz sagt, oder sie lesen den Namen auf dem Titel und raten die Seiten.',
        words: 'Sag: „Erst lesen, dann malen. Dein Bild zeigt, was der Satz sagt.“ Frage zu jeder Seite: „Was steht da genau? Welche Farbe hat das Lama?“ Beim Lesen: „Schwing schwierige Wörter in Silben: Ro-sa, E-sel.“',
        watch: 'Die Hefte sind nach Stufen geordnet, die der Reihenfolge der Buchstaben im Lehrgang folgen; der Titel nennt die neuen Buchstaben (zum Beispiel Stufe 4: E e, R r). Gib jedem Kind ein Heft seiner Stufe. Ein Bild ist richtig, wenn es zeigt, was auf der Seite steht; ein lustiges Bild ist erwünscht. Lass dir eine Seite vorlesen und auf das Bild zeigen.',
      },
    },
    '1:read-and-follow#lies-und-pruefe': {
      title: 'Lies und prüfe: richtig oder falsch?',
      objective: 'Die Kinder lesen Sätze zu einer Bilderreihe und prüfen, ob sie stimmen (Du siehst genau zwei Elefanten.), und führen Leseaufträge mit dem Stift aus (Streiche den Wolf durch. Kreise den zweiten Hund ein.).',
      note: {
        mistake: 'Die Kinder lesen nur die Tiernamen und überlesen die kleinen Wörter, die den Sinn bestimmen: mehr als, weniger als, genau, zweite, letzte. Bei den Aufträgen tun sie etwas mit dem Tier, aber nicht das Verlangte (einkreisen statt durchstreichen), oder sie zählen nicht von der Fahne aus.',
        words: 'Sag: „Lies den ganzen Satz, bevor du ankreuzt. Welches Wort ist wichtig: genau, mehr als, weniger als?“ Für die Aufträge: „Lesen, machen, abhaken. Zuerst die Fahne finden: Dort beginnt die Reihe.“ Frage danach: „Zeig mir, warum der Satz falsch ist.“',
        watch: 'Auf dem schwereren Blatt geht es um Stellen in der Reihe (als drittes Bild, rechts neben der Möwe): Klärt vorher an der Tafel, wo rechts ist. Bei falsch soll das Kind den Satz mündlich richtigstellen. Ein Auftrag ist erst erledigt, wenn das Kästchen abgehakt ist; das Abhaken zeigt dir auch, welcher Satz übersprungen wurde.',
      },
    },
    '1:cloze#das-richtige-wort': {
      title: 'Lückensätze: das richtige Wort einsetzen',
      objective: 'Die Kinder lesen Sätze mit einer Lücke, wählen mit Hilfe des Bildes das passende Nomen (Der Wolf heult nachts den Mond an.) und schreiben es in die Lücke oder Buchstabe für Buchstabe in Kästchen.',
      note: {
        mistake: 'Die Kinder kreisen das Wort ein, das zum Bild passt, ohne den Satz zu lesen. In den Kästchen schreiben sie lautgetreu und kommen nicht aus: „Schwain“, „Zitrohne“. Den großen Anfangsbuchstaben des Nomens vergessen sie, wenn er nicht vorgegeben ist.',
        words: 'Sag: „Lies den ganzen Satz mit dem Wort zusammen. Klingt er richtig?“ Zu den Kästchen: „Ein Buchstabe pro Kästchen. Bleibt eins übrig, lies das Wort noch einmal genau.“ Frage: „Welches Wort im Satz hat dir geholfen? Heult ein Löwe den Mond an?“',
        watch: 'Auf dem Blatt zum Einkreisen stehen zwei Wörter zur Wahl, und der Satz entscheidet (Wolf oder Löwe, Taxi oder Kamel). Das Kästchen-Blatt hat auf der leichteren Stufe einen Wortspeicher und den ersten Buchstaben, danach nur noch die Kästchen. Lass den fertigen Satz vorlesen: Das Lesen ist das Ziel, nicht das Abschreiben.',
      },
    },
    '1:unscramble-sentence#wo-beginnt-der-satz': {
      title: 'Schüttelsätze: Wo beginnt der Satz?',
      objective: 'Die Kinder ordnen durcheinandergeschüttelte Wörter zu einem Satz und schreiben ihn auf: zuerst mit dem Satzzeichen auf einem Kärtchen als Hilfe, dann ganz ohne Hilfen.',
      note: {
        mistake: 'Die Kinder fangen mit dem Wort an, das zuerst auf dem Blatt steht, und schreiben „sucht die Koalas. Lea“. Den Namen setzen sie ans Ende, weil er dort auf dem Blatt steht: „sucht die Koalas Lea.“',
        words: 'Sag: „Lies alle Wörter. Wer macht etwas? Was passiert?“ Dann: „Das Kärtchen mit dem Punkt kommt ans Ende. Ist es ein Fragezeichen, beginnt der Satz oft mit dem Verb oder einem W-Wort.“ Nach dem Schreiben: „Lies deinen Satz laut. Klingt er wie Deutsch?“',
        watch: 'Auf dem Blatt ohne Hilfen gibt es weder großen Satzanfang noch Satzzeichen, und fast jeder Satz geht als Aussage und als Frage: „Du siehst die Wale.“ und „Siehst du die Wale?“ sind beide richtig, wenn Satzanfang und Zeichen passen. Das schwerere Blatt hat Sätze mit sechs Wörtern (Lea will fünf kleine Delfine zählen.). Lass Kinder, die festhängen, die Wörter als Karten legen, bevor sie schreiben.',
      },
    },
    '1:question-words#fragewoerter-einsetzen': {
      title: 'Fragewörter einsetzen',
      objective: 'Die Kinder lesen eine Antwort, suchen die markierten Wörter und setzen das passende Fragewort ein (Wer, Was, Wo, Wann, Wie viele); dann sortieren sie Wortkarten unter die Fragen Wer?, Was?, Wo? und Wann?.',
      note: {
        mistake: 'Die Kinder nehmen immer „Was“, weil es am häufigsten vorkommt, oder schauen auf das erste Wort der Antwort statt auf die markierten. Beim Sortieren legen sie „im Garten“ unter Was?, weil ein Garten ein Ding ist; eine Ortsangabe beginnt aber meist mit im, am oder auf.',
        words: 'Sag: „Schau auf die markierten Wörter: Sind sie eine Person, ein Ort, eine Zeit, eine Zahl oder ein Ding?“ Probe: „Stell die Frage und antworte nur mit den markierten Wörtern: Wo ist Anna? Am Strand. Passt das?“',
        watch: 'Das leichtere Blatt hat drei Fragewörter im Kasten, das Blatt für alle fünf, auf dem schwereren schreiben die Kinder das Fragewort selbst. Beim Sortieren kommt auf dem schwereren Blatt Wann? dazu. Lass jede fertige Frage laut lesen; dass es eine Frage ist, hört man an der Stimme.',
      },
    },
    '1:story-sequencing#anfang-mitte-schluss': {
      title: 'Bildergeschichte: Was passiert in der Mitte?',
      objective: 'Die Kinder schauen Anfang und Schluss einer Bildergeschichte an, überlegen, was dazwischen passiert sein muss, malen es in den großen Rahmen und erzählen danach die ganze Geschichte.',
      routine: 'Die Lehrerin zeigt zwei Bilder an der Tafel: am Anfang ein Kind mit einem hohen Turm aus Bausteinen, am Schluss ein weinendes Kind und ein Haufen Steine. Die Klasse überlegt, was in der Mitte passiert ist. Mehrere Ideen werden erzählt, und die Klasse prüft, ob sie zum Schluss führen.',
      note: {
        mistake: 'Die Kinder malen den Schluss noch einmal oder etwas, das danach passiert. Andere malen eine Mitte, die nicht zum Ende führt: Der Turm steht noch, und trotzdem liegen am Schluss alle Steine am Boden.',
        words: 'Sag: „Schau zuerst das erste Bild an, dann das letzte. Was hat sich verändert? Das muss in der Mitte passieren.“ Frage: „Wenn ich dein Bild zwischen die beiden lege, verstehe ich dann die ganze Geschichte?“',
        watch: 'Das leichtere Blatt hat eine Geschichte, das Blatt für alle zwei, das schwerere drei. Es gibt mehr als eine richtige Mitte: Eine Zeichnung ist richtig, wenn sie vom Anfang zum Schluss führt. Lass jedes Kind die Geschichte in drei Sätzen erzählen: „Zuerst …, dann …, zum Schluss …“',
      },
    },
    // ---------------------------------------------------------------- neue Einheit: de2-wortarten-und-saetze
    '1:word-classes#adjektive-wie-ist-etwas': {
      title: 'Adjektive: Wie ist etwas?',
      objective: 'Die Kinder sortieren Wörter in Nomen und Adjektive und prüfen mit der Frage „Wie ist es?“, ob ein Wort ein Adjektiv ist; auf dem Blatt für alle und dem schwereren stehen die Wörter in Großbuchstaben, und die Kinder entscheiden selbst, wie sie sie schreiben.',
      routine: 'Ein Kind beschreibt einen Gegenstand aus dem Klassenzimmer, ohne ihn zu nennen: „Er ist rund, rot und weich.“ Die anderen raten. Die Lehrerin schreibt die beschreibenden Wörter an die Tafel, und die Klasse probiert sie aus: der rote Ball, der Ball ist rot.',
      note: {
        mistake: 'Die Kinder sortieren ein Adjektiv zu den Nomen, wenn es zu einem Tier auf dem Blatt passt: „nass“ gehört zum Schwan. In der Liste mit Großbuchstaben schreiben sie alle Wörter groß ab, auch ROT, oder sie schreiben HEISS als „heiss“.',
        words: 'Sag: „Ein Adjektiv sagt, wie etwas ist. Frag: Wie ist der Fuchs? Klein. Dann ist klein ein Adjektiv.“ Probe für Nomen: „Kann ich der, die oder das davorsetzen? Der Panda geht, der rot nicht.“ Zu den Großbuchstaben: „Du entscheidest beim Schreiben: Nomen groß, Adjektive klein.“',
        watch: 'Auf dem leichteren Blatt stehen sechs Wörter in normaler Schrift, die Nomen mit Bild. Auf dem Blatt für alle und dem schwereren sind alle Wörter in Großbuchstaben gedruckt: Prüfe, ob die Kinder Nomen groß, Adjektive klein und HEISS als heiß schreiben. Adjektive wie mutig oder süß kann man nicht malen; die Frage „Wie ist es?“ hilft dort.',
      },
    },
    '2:word-classes#wortarten-ohne-bilder': {
      title: 'Nomen, Verben und Adjektive: neun und fünfzehn Wörter sortieren',
      objective: 'Die Kinder sortieren erst neun, dann fünfzehn Wörter in die Kästen Nomen, Verben und Adjektive; auf dem Blatt mit fünfzehn Wörtern gibt es keine Bilder mehr, und alle Wörter stehen in Großbuchstaben.',
      note: {
        mistake: 'Die Kinder sortieren nach dem Bild: Was ein Bild hat, ist ein Nomen, und ohne Bilder raten sie. Wörter wie SINGEN halten sie für Nomen, weil man „das Singen“ sagen kann. In den Großbuchstaben erkennen sie Nomen nicht mehr am großen Anfangsbuchstaben und schreiben sie klein in den Kasten.',
        words: 'Sag: „Drei Proben. Nomen: der, die, das davor. Verb: ich davor, ich singe. Adjektiv: Wie ist es? Es ist laut.“ Bei einem Zweifel: „Probier alle drei Proben. Welche klingt richtig?“',
        watch: 'Auf dem leichteren Neun-Wörter-Blatt steht in jedem Kasten schon ein erstes Wort (zum Beispiel Pferd, essen, fröhlich). Auf dem Fünfzehn-Wörter-Blatt entscheiden die Kinder beim Schreiben selbst groß oder klein: Prüfe genau das. Nimm Verben in der Grundform als Verben; dass man Verben zu Nomen machen kann, kommt später.',
      },
    },
    '2:verb-forms#verbformen-zuordnen': {
      title: 'Verbformen zuordnen: Wer macht was?',
      objective: 'Die Kinder verbinden ich, du, er/sie/es und wir mit der passenden Verbform (ich singe, du singst, er singt, wir singen) und schreiben die Form in Sätze (Du singst heute sehr laut.).',
      note: {
        mistake: 'Die Kinder lassen die Grundform stehen: „Mia malen einen Apfel.“ Bei du vergessen sie das s oder schreiben „du singt“. Bei ihr nehmen sie die Form von sie: „Ihr springen auf dem Schulhof.“',
        words: 'Sag: „Das Verb passt sich an, wer etwas tut. Schau auf die Person vorn im Satz.“ Sprecht die Reihe im Chor mit Gesten: „ich singe (auf sich zeigen), du singst (auf den Partner), er singt (auf ein Kind), wir singen (auf alle).“ Frage: „Wer malt? Mia. Mia ist eine sie. Also?“',
        watch: 'Auf dem Zuordnungs-Blatt verbinden die Kinder vier Pronomen mit vier Formen und ergänzen danach einen, ab dem Blatt für alle zwei Sätze. Auf dem Satz-Blatt kommen Namen und ihr vor, das in der Zuordnung fehlt: Übt „ihr springt, ihr malt“ vorher mündlich. Lass jeden fertigen Satz laut lesen; die falsche Form hören die Kinder oft selbst.',
      },
    },
    '2:verb-forms#grundform-finden': {
      title: 'Das Verb und seine Grundform',
      objective: 'Die Kinder unterstreichen das Verb in einem Satz und schreiben seine Grundform auf (wandert, wandern; hüpft, hüpfen), und sie wählen aus zwei oder drei Formen die, die in den Satz passt.',
      note: {
        mistake: 'Die Kinder unterstreichen das erste Wort oder den Namen, weil die Person etwas tut. Bei der Grundform hängen sie ein n an die Form im Satz: „springtn“, „malsten“. Steht das Verb nicht gleich hinter der Person (Gern trinkt Paul Apfelsaft.), finden sie es nicht.',
        words: 'Sag: „Das Verb sagt, was jemand tut. Frag: Was tut Lea? Sie springt.“ Für die Grundform: „Setz wir davor: wir springen. Das ist die Grundform, so steht das Verb im Wörterbuch.“ Bei der Auswahl: „Lies den Satz mit jeder Form. Welche klingt richtig?“',
        watch: 'Das schwerere Grundform-Blatt hat Verben wie flüsterst oder hüpft (Du flüsterst mir ein Geheimnis ins Ohr.). Auf dem Auswahl-Blatt bietet das leichtere zwei Formen, die anderen drei. Die Probe mit wir davor hilft fast immer; sie kommt in Klasse 3 beim Nachschlagen wieder. Ein Kind, das die Form am Klang wählt, soll den Satz trotzdem laut lesen.',
      },
    },
    '2:expansion-test': {
      title: 'Die Erweiterungsprobe: Sätze genauer machen',
      objective: 'Die Kinder fragen einen Kernsatz mit Wo? Wann? Wie? aus, finden die Wörter und Wortgruppen, die darauf antworten, und schreiben den Satz genauer: Der Hund bellt am Abend laut im Garten.',
      routine: 'Die Lehrerin schreibt einen Kernsatz an die Tafel: „Der Hund bellt.“ Die Kinder stellen Fragen, die Lehrerin heftet Antwortkarten an: Wo? im Garten. Wann? am Abend. Wie? laut. Dann bauen Kinder mit Satzstreifen verschieden lange Sätze und lesen sie vor.',
      note: {
        mistake: 'Die Kinder halten jede Ergänzung für eine Antwort auf Wo?, auch „nach dem Frühstück“. Beim Verlängern hängen sie alles hinten an und schieben das Verb ans Ende: „Der Hund im Garten am Abend laut bellt.“',
        words: 'Sag: „Frag den Satz aus: Wo bellt der Hund? Wann bellt er? Wie bellt er?“ Bei jeder Wortgruppe: „Stell die Frage und antworte nur mit dieser Gruppe: Wann liest Opa? Nach dem Frühstück. Passt das?“ Beim Schreiben: „Das Verb bleibt an zweiter Stelle.“',
        watch: 'Das leichtere Blatt lässt aus drei Antworten die richtige einkreisen und zwei Sätze länger schreiben, das Blatt für alle zu Wortgruppen Wo?, Wann? oder Wie? ankreuzen. Auf dem schwereren finden die Kinder eigene Antworten zu „Die Kinder spielen.“ und kreisen in einem langen Satz die Teile ein. Eigene Wortgruppen sind richtig, wenn sie auf die Frage antworten.',
      },
    },
    // ---------------------------------------------------------------- neue Einheit: de2-richtig-schreiben
    '1:long-or-short-vowel': {
      title: 'Lang oder kurz? Selbstlaute genau hören',
      objective: 'Die Kinder sprechen Wörter, hören, ob der farbige Selbstlaut lang oder kurz klingt (Hahn, Schiff), und kreisen einen Strich für lang oder einen Punkt für kurz ein.',
      routine: 'Die Klasse spielt Gummiband und Piks: Bei einem langen Selbstlaut ziehen die Kinder ein unsichtbares Gummiband auseinander (Zaaahn), bei einem kurzen tippen sie schnell auf den Tisch (Ball). Die Lehrerin ruft Wörter, die Kinder zeigen mit der Bewegung, was sie hören.',
      note: {
        mistake: 'Die Kinder hören auf die Länge des ganzen Wortes: Rucksack ist lang, also ist das u lang. Andere entscheiden nach dem Schriftbild statt nach dem Ohr und halten jeden Selbstlaut mit zwei Buchstaben danach für lang.',
        words: 'Sag: „Sprich nur die erste Silbe und hör auf den farbigen Laut: Haaahn oder Ball? Klingt er gedehnt oder kurz und knapp?“ Frage: „Was kommt nach dem Selbstlaut? Zwei Mitlaute wie in Schiff und Mopp: Dann ist er meist kurz.“',
        watch: 'Jedes Wort hat ein Bild, und die Kinder sprechen es selbst. Achte auf Kinder, in deren Region oder Familiensprache Selbstlaute anders klingen: Gib dann ein Vergleichswort (Hahn und Hand). Wörter mit zwei Silben (Hocker, Spinne, Stiefel) sind schwerer: Die Kinder sprechen die erste Silbe allein. Lang oder kurz zu hören, brauchen sie für die doppelten Mitlaute in der Stunde „Welche Schreibweise stimmt?“.',
      },
    },
    '2:unstressed-endings': {
      title: 'Wörter mit -el, -er und -en am Ende',
      objective: 'Die Kinder schwingen Bildwörter in Silben, sprechen das Wortende deutlich und entscheiden, ob es auf -el, -er oder -en endet (Löf-fel, Ti-ger, Be-sen); auf dem schwereren Blatt schreiben sie das ganze Wort.',
      routine: 'Die Klasse spricht Wörter erst so, wie man sie im Alltag sagt, „Tafl“, „Eima“, „Besn“, dann in Pilotsprache, Silbe für Silbe mit deutlichem e: Ta-fel, Ei-mer, Be-sen. Zu jedem Wort halten die Kinder eine Endungskarte hoch: -el, -er oder -en.',
      note: {
        mistake: 'Die Kinder schreiben, was sie im Alltag hören: „Tiga“, „Vogl“, „Besn“. Das e in der letzten Silbe lassen sie weg, oder sie schreiben a statt er, weil das r am Ende kaum klingt.',
        words: 'Sag: „Schwing das Wort und sprich die letzte Silbe übertrieben deutlich: Ti-ger, nicht Tiga.“ Merksatz: „In jeder Silbe wohnt ein Selbstlaut, auch in der letzten: -el, -er, -en.“ Frage: „Hörst du am Ende l, r oder n?“',
        watch: 'Das leichtere Blatt lässt die Endung einkreisen, das Blatt für alle schreibt sie hinter den gedruckten Wortanfang, das schwerere das ganze Wort. Die Pilotsprache ist eine Schreibhilfe, keine Aussprache für den Alltag: Sag das den Kindern, damit niemand im Gespräch so redet. Kinder mit Deutsch als Zweitsprache sprechen die Wörter mit Silbenbögen nach.',
      },
    },
    '2:spelling-rules#welche-schreibweise-stimmt': {
      title: 'Welche Schreibweise stimmt? Der Regel-Detektiv',
      objective: 'Die Kinder entscheiden bei Bildwörtern, ob ein Mitlaut einfach oder doppelt geschrieben wird (zum Beispiel t oder tt: Otter, Flöte, Hut), und finden als Regel-Detektive in Wörtern die Buchstaben, um die es in der Regel geht.',
      note: {
        mistake: 'Die Kinder verdoppeln bei langen Wörtern und schreiben einfach bei kurzen, statt auf den Selbstlaut davor zu hören: „Flötte“, aber „Hüte“ für Hütte. Sie schauen auf das Bild statt auf den Selbstlaut vor der Lücke.',
        words: 'Sag: „Sprich das Wort und hör auf den Selbstlaut vor der Lücke. Kurz wie in Hütte? Dann kommt der Mitlaut doppelt. Lang wie in Flöte? Dann einfach.“ Zeige ein Paar: „Hüte und Hütte: Der kurze Selbstlaut braucht zwei t.“',
        watch: 'Auf dem Auswahl-Blatt kreisen die Kinder t oder tt ein und schreiben die Buchstaben ins Kästchen; auf dem Detektiv-Blatt kreisen sie in fertigen Wörtern die Stelle ein. Unter den Detektiv-Wörtern stehen Fallen ohne doppelten Mitlaut (Flöte, Brot, Boot): Dort wird nichts eingekreist, das Kästchen bleibt leer. Lass vor jeder Entscheidung den Selbstlaut lang oder kurz sprechen, wie in der ersten Stunde der Einheit.',
      },
    },
    '2:check-spelling-in-a-dictionary': {
      title: 'Im Wörterbuch nachschlagen: Leitwörter und Grundform',
      objective: 'Die Kinder finden mit den Leitwörtern oben auf einer Wörterbuchseite heraus, auf welcher Seite ein Wort steht, erst nach dem ersten, dann nach dem zweiten und dritten Buchstaben; auf dem schwereren Blatt suchen sie das Wort in der Grundform (Häuser: das Haus; läuft: laufen).',
      routine: 'Jedes Kind hat das Klassen-Wörterbuch vor sich. Die Lehrerin zeigt oben auf einer Seite die beiden Leitwörter: Alles, was im Abc dazwischen kommt, steht auf dieser Seite. Dann ruft sie Wörter, die Kinder schlagen nach und halten den Daumen auf die Seite; wer sie gefunden hat, liest die Leitwörter vor.',
      note: {
        mistake: 'Die Kinder vergleichen nur den ersten Buchstaben: Besen, Bett und Ball stehen für sie auf derselben Seite, weil alle mit B anfangen. Auf dem schwereren Blatt suchen sie das Wort so, wie es im Satz steht („Hände“), und finden es nicht.',
        words: 'Sag: „Schau auf die Leitwörter, das erste und das letzte Wort der Seite. Passt dein Wort dazwischen?“ Frage: „Der erste Buchstabe ist gleich. Was sagt der zweite? Und der dritte?“ Für die Grundform: „Ein Nomen suchst du in der Einzahl, ein Verb mit wir davor: wir laufen.“',
        watch: 'Das leichtere Blatt hat Seiten mit verschiedenen Anfangsbuchstaben (Affe bis Auto, Dach bis Durst), das Blatt für alle Seiten, die alle mit B beginnen; dort entscheidet der zweite, manchmal der dritte Buchstabe (Besen steht hinter Berg). Das schwerere fragt nach der Grundform. Übt danach mit dem echten Klassen-Wörterbuch, denn die Seitenzahlen auf dem Blatt sind ausgedacht.',
      },
    },
    // ---------------------------------------------------------------- neue Einheit: de3-maerchen-fabeln-sagen
    '3:central-message': {
      title: 'Fabeln: Was lernen wir daraus?',
      objective: 'Die Kinder lesen eine Fabel (Der Fuchs und der Rabe, Der Hase und die Schildkröte, Die Stadtmaus und die Feldmaus), kreuzen die Lehre an und beschreiben die Tiere mit einem Adjektiv (listig, eitel, ausdauernd).',
      routine: 'Die Lehrerin erzählt die Fabel vom Fuchs und dem Raben und spielt die Szene mit zwei Kindern nach: Der Fuchs schmeichelt, der Rabe singt, der Käse fällt. Die Klasse überlegt, was der Rabe besser gemacht hätte, und fasst es in einem Merksatz zusammen.',
      note: {
        mistake: 'Die Kinder erzählen, was passiert, statt eine Lehre zu nennen: „Der Fuchs bekommt den Käse.“ Bei den Eigenschaften wählen sie, was sie vom Tier allgemein denken (der Rabe ist klug), statt was die Fabel zeigt.',
        words: 'Sag: „Eine Lehre ist ein Satz, der auch für Menschen gilt. Was soll ich mir merken, wenn mir jemand schmeichelt?“ Frage zu den Tieren: „Was tut der Rabe in der Geschichte? Was zeigt das über ihn?“',
        watch: 'Das leichtere Blatt bietet zwei Lehren, das Blatt für alle drei; auf dem schwereren erzählen die Kinder dazu ein eigenes Erlebnis, das passt, wenn dieselbe Lehre darin steckt. Haltet fest, was eine Fabel ausmacht: Tiere sprechen und handeln wie Menschen, jedes hat eine typische Eigenschaft, am Ende steht eine Lehre. Das braucht die Klasse in der nächsten Stunde.',
      },
    },
    '3:kinds-of-traditional-tales': {
      title: 'Märchen, Fabel oder Sage?',
      objective: 'Die Kinder lernen die Merkmale von Märchen, Fabel und Sage, lesen kurze Texte (zum Beispiel Der Froschkönig, Der Fuchs und die Trauben, Barbarossa im Kyffhäuser) und kreuzen die Textsorte an; auf dem schwereren Blatt schreiben sie, woran sie die Sage erkannt haben.',
      routine: 'Drei Plakate hängen an der Wand: Märchen, Fabel, Sage. Die Lehrerin liest Anfänge vor („Es war einmal …“, „Ein Fuchs sah einen Raben …“, „Im Kyffhäusergebirge in Thüringen …“), und die Kinder stellen sich zum passenden Plakat. Danach sucht die Klasse eine Sage aus der eigenen Gegend.',
      note: {
        mistake: 'Die Kinder halten jeden Text mit Wundersamem für ein Märchen, auch die Sage von Barbarossa, dessen Bart durch den Tisch wächst. Einen Text mit einem sprechenden Tier nennen sie Fabel, auch wenn im Froschkönig ein Frosch spricht.',
        words: 'Sag: „Frag den Text: Weiß ich, wo und wann es spielt? Ein echter Ort oder eine echte Person: Sage. Tiere sprechen, und am Ende steht eine Lehre: Fabel. Es war einmal, irgendwo, mit Zauberei: Märchen.“',
        watch: 'Das leichtere Blatt druckt die Merkmale über den Texten, auf dem Blatt für alle ordnen die Kinder die Merkmale zuerst selbst zu, auf dem schwereren stehen sie nicht mehr da. Der Froschkönig ist ein Märchen, obwohl ein Tier spricht: Eine Lehre fehlt, und Wann und Wo bleiben offen. Zeige zur Sage auf der Deutschlandkarte, wo der Kyffhäuser liegt.',
      },
    },
    '3:setting-shapes-plot': {
      title: 'Orte in Geschichten: Wald, Schloss, Höhle, Berg und Meer',
      objective: 'Die Kinder erkennen an Einzelheiten, wo ein Satz einer Geschichte spielt (Von der Decke tropft Wasser: Höhle), überlegen, was an einem Ort passieren kann, und erzählen auf dem schwereren Blatt eine Waldgeschichte in einem Schloss neu.',
      routine: 'Die Lehrerin liest einen Satz vor, ohne den Ort zu nennen („Von der Decke tropft Wasser …“); die Kinder schließen die Augen und sagen, wo sie sind. Dann sammelt die Klasse zu jedem Ort Geräusche, Dinge und Gefahren an der Tafel: Im Wald kann man sich verlaufen, auf dem Meer gibt es Wellen.',
      note: {
        mistake: 'Die Kinder entscheiden nach einem einzigen Wort und überlesen den Rest: „Wasser“ heißt für sie Meer, auch wenn es von der Decke einer Höhle tropft. Beim Neuerzählen tauschen sie nur das Wort Wald gegen Schloss aus, und alles andere bleibt gleich.',
        words: 'Sag: „Welche Wörter verraten dir den Ort? Unterstreiche sie.“ Frage beim Neuerzählen: „Was ändert sich, wenn die Geschichte im Schloss spielt? Was sehen die Kinder dort? Wovor haben sie Angst?“',
        watch: 'Das leichtere Blatt bietet zu jedem Satz drei Orte, das Blatt für alle vier und eine Frage, was an einem Ort passieren könnte. Auf dem schwereren erzählen die Kinder die Waldgeschichte im Schloss neu und malen den neuen Ort; das ist richtig, wenn der Ort etwas verändert (sich in den Gängen des Schlosses verlaufen statt zwischen Bäumen). Märchenorte aus den Stunden davor helfen.',
      },
    },
    '3:two-books-one-author': {
      title: 'Zwei Bücher einer Autorin oder eines Autors vergleichen',
      objective: 'Die Kinder lesen zwei Bücher derselben Autorin oder desselben Autors, halten für beide Titel, Hauptfigur, Ort, Handlung und Titelbild fest und beschreiben, was in beiden gleich und was typisch für die Autorin ist.',
      routine: 'Die Klasse holt aus der Klassen- oder Stadtbücherei Bücherpaare, zum Beispiel von Kirsten Boie, Paul Maar, Cornelia Funke, Astrid Lindgren oder Otfried Preußler. Die Lehrerin stellt zwei Bücher einer Autorin vor und zeigt, was sich ähnelt: Figuren, Orte, Humor. Dann wählt jedes Kind sein Paar.',
      note: {
        mistake: 'Die Kinder vergleichen nur die Titelbilder oder schreiben zum ersten Buch viel und zum zweiten fast nichts. Was typisch für die Autorin ist, verwechseln sie mit dem, was sie selbst mögen.',
        words: 'Sag: „Füll für beide Bücher dieselben Zeilen aus, dann siehst du die Unterschiede.“ Frage: „Was macht diese Autorin in beiden Büchern? Lustige Figuren? Abenteuer ganz in der Nähe von zu Hause?“',
        watch: 'Das leichtere Blatt fragt nach den Angaben zu beiden Büchern und was gleich ist, das Blatt für alle lässt ankreuzen, was typisch für die Autorin ist, das schwerere fragt zusätzlich, welches Buch besser gefällt und warum. Plane in den Tagen davor Lesezeit ein: Jedes Kind braucht zwei gelesene Bücher. Jede begründete Meinung ist richtig.',
      },
    },
    '3:chapter-book-log': {
      title: 'Eine Ganzschrift lesen: mein Lesetagebuch',
      objective: 'Während die Klasse ein Kinderbuch liest, tragen die Kinder nach jeder Lesezeit Datum, Kapitel, Seiten und das Wichtigste in Stichwörtern ein und malen oder beschreiben, was ihnen gefällt.',
      routine: 'Die Klasse beginnt die Ganzschrift gemeinsam: Die Lehrerin liest das erste Kapitel vor, die Kinder lesen still mit. Danach füllen alle die erste Zeile des Lesetagebuchs zusammen aus, an der Tafel vorgemacht. Ab dann gibt es feste Lesezeiten, nach denen jedes Kind selbst einträgt.',
      note: {
        mistake: 'Die Kinder schreiben bei „Das ist passiert“ ganze Abschnitte ab oder einen einzigen Satz für drei Kapitel. Bei Seiten tragen sie nur die Seite ein, auf der sie aufgehört haben, statt von welcher bis zu welcher Seite sie gelesen haben.',
        words: 'Sag: „Schreib nach jeder Lesezeit in zwei, drei Stichwörtern, was Wichtiges passiert ist. Nicht alles, nur das, was man sich merken muss.“ Frage: „Wenn du morgen weiterliest: Was musst du dann noch wissen?“',
        watch: 'Das leichtere Blatt endet mit der Lieblingsstelle zum Malen, das Blatt für alle mit der Lieblingsfigur, das schwerere mit einer Vermutung zum nächsten Kapitel und einer Bewertung des Buches. Ein Blatt reicht für mehrere Lesezeiten; bei langen Büchern kopierst du ein zweites. Eine Vermutung ist nicht falsch, wenn es anders kommt: Frag danach, was überrascht hat.',
      },
    },
  },
};
