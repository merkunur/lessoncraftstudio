'use strict';
/**
 * Guest teacher scripts, language de, teaching points of grade 3: the German week lessons (Stage F-5,
 * lists/build-de-weeks.js). New points get their whole script; points whose script lives in texts/de-3.js get a week
 * script for each type the week lessons use ('<type>@w'): what is true of EVERY page of the type, because a week lesson
 * hands out a different page than the 18 lessons (no answers of one page, no picture only some pages show). Written
 * from the printed text of the pages. Merged into frontend/content/sub-plans/scripts/de.json by
 * scripts/sub-plans/apply-texts.js.
 */
module.exports = {
  loc: 'de',
  points: {
    // ---- new points: the whole script ----
    '3:abstract-nouns': {
      say: '„Auch Wörter für Gefühle und Gedanken sind Nomen, obwohl man sie nicht anfassen kann: die Freude, der Mut. Schreibt zu jedem Gesicht das passende Nomen aus dem Wortspeicher mit Begleiter auf. Schreibt dann die Sätze richtig ab und schreibt die Nomen groß.“',
      first: 'Lesen Sie den Merksatz und den Wortspeicher oben gemeinsam. Machen Sie die Begleiterprobe an der Tafel: „die Freude? Ja. die freuen? Nein.“ Lösen Sie das erste Gesicht zusammen. Zeigen Sie bei den Sätzen unten, wie man mit der Begleiterprobe die Nomen findet, die großgeschrieben werden müssen.',
      stuck: 'Das Kind fragt bei jedem Wort: „Kann ich der, die oder das davorsetzen?“ Bei Gefühlswörtern hilft auch die Frage: „Ich habe …?“ Ich habe Angst, ich habe Mut: Das sind Nomen.',
    },
    '3:area-model': {
      say: '„Jedes Rechteck besteht aus Kästchen in Reihen. Zählt die Reihen und die Kästchen in einer Reihe. Vervollständigt die Malaufgabe.“',
      first: 'Zeichnen Sie ein Rechteck aus 3 Reihen mit je 5 Kästchen an die Tafel. Fragen Sie: „Wie viele Reihen? Wie viele in einer Reihe?“ Schreiben Sie 3 · 5 = 15 und zählen Sie zur Probe in Fünferschritten.',
      stuck: 'Das Kind zählt die Kästchen einer Reihe und die Reihen. Das Ergebnis rechnet es mit dem Einmaleins oder zählt Reihe für Reihe in Schritten weiter.',
    },
    '3:classify-quadrilaterals': {
      say: '„Ist es ein Rechteck? Ein Rechteck hat vier rechte Winkel. Auch Quadrate sind Rechtecke. Verbindet jede Form mit dem richtigen Kasten: Rechteck oder kein Rechteck.“',
      first: 'Zeichnen Sie ein Rechteck, ein Quadrat und eine schiefe Raute an die Tafel. Prüfen Sie die Ecken mit der Ecke eines Blattes Papier: Passt sie genau hinein, ist es ein rechter Winkel. Das Quadrat hat vier rechte Winkel, also ist es auch ein Rechteck; die Raute nicht.',
      stuck: 'Das Kind legt die Ecke eines Papiers in jede Ecke der Form. Passen alle vier genau, gehört die Form zu den Rechtecken, auch wenn sie gedreht ist.',
    },
    '3:comma-notation-money-length': {
      say: '„Geldbeträge und Längen kann man mit Komma schreiben. Vor dem Komma stehen die Euro oder die Meter, nach dem Komma immer zwei Ziffern für die Cent oder die Zentimeter. Schreibt jeden Betrag und jede Länge auf drei Arten und wandelt unten jede Angabe um.“',
      first: 'Schreiben Sie an die Tafel: 3 € 45 ct = 345 ct = 3,45 €. Dann 1 m 20 cm = 120 cm = 1,20 m. Zeigen Sie den Stolperstein, den das Blatt auch nennt: 4 € 5 ct sind 4,05 €, mit einer 0, weil nach dem Komma immer zwei Ziffern stehen.',
      stuck: 'Das Kind schreibt zuerst die Euro oder Meter, dann das Komma und dann die Cent oder Zentimeter immer zweistellig. Ist die Zahl der Cent einstellig, setzt es eine 0 davor.',
    },
    '3:commas-in-lists': {
      say: '„Bei einer Aufzählung trennt ein Komma die Teile. Vor und und oder steht kein Komma. Schreibt zu jedem Behälter einen Satz, der alles aufzählt, was darin ist. Setzt dann in den Sätzen die Kommas in die Kästchen. In jedem Satz bleibt ein Kästchen leer.“',
      first: 'Schreiben Sie an die Tafel: Im Korb sind Äpfel, Birnen und Pflaumen. Zeigen Sie: zwischen den ersten Teilen ein Komma, vor und keins. Lösen Sie den ersten Behälter gemeinsam und dann den ersten Satz unten: Bei jedem Kästchen fragen Sie, ob dort ein und folgt.',
      stuck: 'Das Kind liest die Aufzählung laut und macht bei jedem Komma eine kurze Pause. Vor und und oder macht es keine Pause und setzt kein Komma; dieses Kästchen bleibt leer.',
    },
    '3:commutative': {
      say: '„Mit Rechentricks werden schwere Malaufgaben leicht. Jede Zeile zeigt euch einen Trick. Nutzt ihn und füllt die Kästchen der Reihe nach aus.“',
      first: 'Rechnen Sie an der Tafel 3 · 9 mit dem Trick vom Blatt: 3 · 10 ist 30, minus 3 ist 27. Dann 4 · 8: Das ist 4 · 4 · 2, also 16 · 2 = 32. Zeigen Sie, dass man die Kästchen von links nach rechts ausfüllt, Schritt für Schritt.',
      stuck: 'Das Kind rechnet zuerst die leichte Aufgabe in der Zeile, zum Beispiel mal 10 oder mal 4, und schreibt das Ergebnis in das erste Kästchen. Dann macht es den zweiten Schritt.',
    },
    '3:comparing-adjectives-adverbs': {
      say: '„Adjektive kann man steigern: klein, kleiner, am kleinsten. Schreibt unter jede Treppe die Vergleichsstufe und die Höchststufe. Achtet auf den Umlaut. Füllt die Tabelle aus und setzt als oder wie ein.“',
      first: 'Lesen Sie die Erklärung oben gemeinsam. Steigern Sie an der Tafel zwei Adjektive: schnell, schneller, am schnellsten; alt, älter, am ältesten. Zeigen Sie die Regel für als und wie: anders ist es mit als, gleich ist es mit so … wie.',
      stuck: 'Das Kind sagt einen Satz: „Mein Bruder ist … als ich, er ist am …“ Dabei hört es die Formen. Bei als oder wie fragt es: „Sind die beiden gleich oder verschieden?“',
    },
    '3:dictionary-glossary': {
      say: '„Heute arbeitet ihr mit dem Wörterbuch. Lest die Wörterbuchseite auf dem Blatt und beantwortet die Suchaufträge. Nummeriert die Wörter nach dem Abc; achtet dabei auf den zweiten Buchstaben. Sucht sie in eurem Wörterbuch und schreibt die Seite auf.“',
      first: 'Lesen Sie die Hinweise oben gemeinsam: Das gesuchte Wort heißt Stichwort; ä, ö und ü stehen im Wörterbuch wie a, o und u. Lösen Sie den ersten Suchauftrag mit der gedruckten Wörterbuchseite. Fragen Sie, wo die Wörterbücher der Klasse sind; ohne Wörterbuch lassen die Kinder die Seitenzahlen weg.',
      stuck: 'Das Kind schreibt sich das Abc an den Rand. Bei Wörtern mit gleichem ersten Buchstaben vergleicht es den zweiten. Im Wörterbuch sucht es zuerst den Anfangsbuchstaben am Seitenrand, dann den zweiten Buchstaben.',
    },
    '3:division-remainder': {
      say: '„Nicht jede Menge lässt sich ganz gerecht verteilen. Verteilt den Haufen nacheinander auf die Kästen, immer eins in jeden Kasten. Schreibt auf, wie viele jeder Kasten bekommt und wie viele übrig bleiben.“',
      first: 'Malen Sie 13 Punkte und 4 Kästen an die Tafel. Verteilen Sie reihum, einen Punkt nach dem anderen, und streichen Sie jeden verteilten Punkt durch. Jeder Kasten bekommt 3, einer bleibt übrig: 13 : 4 = 3 Rest 1. Sagen Sie: Der Rest ist immer kleiner als die Zahl der Kästen.',
      stuck: 'Das Kind streicht im Haufen jeden Punkt durch, den es verteilt hat, und malt ihn in einen Kasten. Reicht es nicht mehr für jeden Kasten, ist der Rest übrig.',
      byType: {
        'G3-382': {
          say: '„Geht die Aufgabe auf, oder bleibt ein Rest? Entscheidet bei jeder Geteiltaufgabe. Kreist eure Antwort ein und schreibt den Rest auf; geht sie auf, schreibt ihr 0.“',
          first: 'Rechnen Sie an der Tafel 12 : 4 und 13 : 4. Fragen Sie: „Welche Malaufgabe mit der 4 kommt an 13 heran, ohne darüber zu gehen?“ 3 · 4 = 12, also bleibt 1 Rest. Bei 12 : 4 bleibt nichts übrig: Die Aufgabe geht auf.',
          stuck: 'Das Kind sagt die Einmaleinsreihe der zweiten Zahl auf, bis es zur größten Zahl kommt, die nicht größer ist als die erste. Der Abstand bis zur ersten Zahl ist der Rest.',
        },
      },
    },
    '3:du-or-sie': {
      say: '„Mit Freunden spricht man anders als mit Erwachsenen, die man nicht gut kennt. Kreuzt bei jeder Person an, wie ihr sie ansprecht: A oder B. Kreist dann in jedem Satz das passende Wort ein. Achtet darauf, mit wem das Kind spricht.“',
      first: 'Lesen Sie die beiden Fassungen oben vor: „Kannst du mir bitte helfen?“ und „Können Sie mir bitte helfen?“ Fragen Sie: „Wen würdet ihr so ansprechen? Euren Freund? Den Busfahrer?“ Sagen Sie: Familie, Freunde und Kinder sprechen wir mit du an, fremde Erwachsene mit Sie. Manche Lehrkräfte duzen die Kinder; gefragt wird, wie das Kind die Person anspricht.',
      stuck: 'Das Kind fragt sich: „Kenne ich die Person gut, oder ist sie ein Kind?“ Dann passt du. Ist sie eine erwachsene Person, die ich nicht gut kenne, passt Sie.',
    },
    '3:elapsed-duration': {
      say: '„Jedes Paar Uhren zeigt eine Anfangszeit und eine Endzeit. Vergleicht die beiden Uhren und schreibt auf, wie viele Stunden vergangen sind.“',
      first: 'Zeichnen Sie zwei Uhren an die Tafel, zum Beispiel 2 Uhr und 5 Uhr. Lesen Sie beide ab und zählen Sie mit dem kleinen Zeiger weiter: 3 Uhr, 4 Uhr, 5 Uhr, drei Stunden. Lösen Sie dann das erste Paar auf dem Blatt gemeinsam.',
      stuck: 'Das Kind schreibt unter jede Uhr ihre Uhrzeit. Dann zählt es von der ersten Uhrzeit Stunde für Stunde bis zur zweiten und nimmt für jede Stunde einen Finger. Geht es über die 12 hinaus, zählt es bei 1 weiter.',
    },
    '3:estimate-by-rounding': {
      say: '„Vor dem genauen Rechnen kann man überschlagen. Rundet beide Zahlen auf den nächsten Zehner und schreibt sie in die Kästchen. Rechnet dann die gerundeten Zahlen zusammen.“',
      first: 'Lesen Sie die Rundungsregel oben gemeinsam: Bei 0 bis 4 wird abgerundet, bei 5 bis 9 aufgerundet. Lösen Sie das Beispiel oben an der Tafel noch einmal und dann die erste Aufgabe zusammen. Sagen Sie: Das Ergebnis ist ungefähr, nicht genau; genau das soll es sein.',
      stuck: 'Das Kind schaut nur auf die Einerziffer jeder Zahl und entscheidet: ab oder auf. Dann schreibt es den Zehner auf und rechnet mit den runden Zahlen.',
    },
    '3:final-copy': {
      say: '„Eine Reinschrift hat eine Überschrift, einen Rand und Absätze. Lest den Text ohne Absätze. Schreibt auf, mit welchem Satz der Hauptteil und mit welchem der Schluss beginnt. Schreibt die Geschichte dann auf Seite 2 mit Absätzen ins Reine.“',
      first: 'Lesen Sie den Text einmal laut vor. Fragen Sie: „Wo endet die Einleitung? Wann passiert das Wichtigste? Wo ist die Geschichte zu Ende?“ Zeigen Sie auf Seite 2, wo die Überschrift, der Rand und eine neue Zeile für jeden Absatz hinkommen.',
      stuck: 'Das Kind sucht im Text die Sätze, die mit Wörtern wie „Dann“, „Plötzlich“ oder „Am Ende“ einen neuen Teil beginnen. Dort beginnt es in der Reinschrift eine neue Zeile. Sauber schreiben geht vor schnell schreiben.',
    },
    '3:i-messages': {
      say: '„In jeder Szene sagt jemand eine Du-Botschaft, die den anderen verletzt. Schreibt eine Ich-Botschaft: Wie fühlt ihr euch, warum, und was wünscht ihr euch? Die Satzanfänge und Gefühlswörter oben helfen euch.“',
      first: 'Lesen Sie die Bauanleitung oben vor: Ich fühle mich …, weil … Ich wünsche mir, dass … Lesen Sie die erste Du-Botschaft laut und fragen Sie: „Wie fühlt sich die Person? Warum?“ Formulieren Sie die Ich-Botschaft gemeinsam und schreiben Sie sie an die Tafel.',
      stuck: 'Das Kind sucht in den Gefühlswörtern oben eines, das passt, und füllt die drei Satzanfänge der Reihe nach. Eine kurze Ich-Botschaft ist genauso gut wie eine lange.',
    },
    '3:kilometres-and-metres': {
      say: '„Ein Kilometer hat 1000 Meter. Lest die Längen der Wege auf dem Ortsplan ab und rechnet. Ergänzt bis 1 Kilometer. Verbindet unten jede Strecke mit der passenden Karte.“',
      first: 'Schreiben Sie 1 km = 1000 m an die Tafel. Fragen Sie: „Wie weit ist ein Kilometer von unserer Schule aus?“ Lösen Sie die erste Aufgabe am Ortsplan gemeinsam: die Wege ablesen, zusammenrechnen und überlegen, wie viele Meter bis 1000 fehlen.',
      stuck: 'Das Kind schreibt die Meterzahlen der Wege untereinander und rechnet sie zusammen. Zum Ergänzen bis 1000 rechnet es in Schritten: erst bis zum nächsten Hunderter, dann bis 1000.',
    },
    '3:latin-square-sudoku': {
      say: '„Das ist ein großes Bilder-Sudoku. In jeder Reihe, jeder Spalte und jeder Box müssen alle sechs Bilder genau einmal vorkommen. Füllt die leeren Felder aus.“',
      first: 'Halten Sie das Blatt hoch und zeigen Sie eine Reihe, eine Spalte und eine Box. Suchen Sie gemeinsam ein leeres Feld, bei dem in seiner Reihe schon fünf Bilder stehen. Zeigen Sie, dass man statt zu malen den Anfangsbuchstaben des Bildes hineinschreiben darf.',
      stuck: 'Das Kind sucht eine Reihe, Spalte oder Box mit nur einem leeren Feld. Dort fehlt genau ein Bild. Danach wird es leichter, weil mehr Felder voll sind.',
    },
    '3:look-up-base-form': {
      say: '„Im Wörterbuch steht jedes Wort in seiner Grundform: bei Nomen die Einzahl, bei Verben die Grundform auf -en oder -n. Lest den Text. Schreibt zu jedem markierten Wort die Grundform auf, schlagt sie nach, schreibt die Seite auf und macht ein Häkchen.“',
      first: 'Lesen Sie die Beispiele oben vor: Häuser wird zu Haus, er schläft wird zu schlafen. Lösen Sie das erste markierte Wort gemeinsam an der Tafel. Fragen Sie, wo die Wörterbücher der Klasse sind; ohne Wörterbuch schreiben die Kinder nur die Grundform auf.',
      stuck: 'Bei Nomen fragt das Kind: „ein … ?“ Bei Verben setzt es „wir“ davor: „wir schlafen“. So findet es die Grundform, die im Wörterbuch steht.',
    },
    '3:mark-key-words': {
      say: '„Lest zuerst euer Leseziel: Das ist die Frage, auf die der Text eine Antwort gibt. Lest dann alle vier Absätze, auch die auf Seite 2. Kreist nur Wörter ein, die euer Leseziel beantworten, höchstens fünf in einem Absatz. Unterstreicht unbekannte Wörter.“',
      first: 'Lesen Sie das Leseziel gemeinsam vor. Lesen Sie den ersten Absatz laut und fragen Sie bei jedem Satz: „Sagt uns das etwas zu unserem Leseziel?“ Kreisen Sie gemeinsam ein oder zwei Schlüsselwörter ein. Sagen Sie: Bei unbekannten Wörtern schreibt man die Erklärung an den Rand oder setzt ein Fragezeichen.',
      stuck: 'Das Kind liest das Leseziel noch einmal und dann einen Satz nach dem anderen. Nur wenn ein Satz zum Leseziel passt, sucht es darin das wichtigste Wort. Weniger einkreisen ist besser als zu viel.',
    },
    '3:mental-math-hundreds-tens': {
      say: '„Rechnet zuerst die kleine Aufgabe. Sie hilft euch bei der großen Aufgabe: 3 plus 4 ist 7, also ist 300 plus 400 gleich 700. Ergänzt unten bis zum nächsten Hunderter und bis 1000.“',
      first: 'Schreiben Sie an die Tafel: 5 + 3 = 8, also 500 + 300 = 800. Dann 7 − 2 = 5, also 70 − 20 = 50. Zeigen Sie: Mit Hundertern und Zehnern rechnet man wie mit Einern. Lösen Sie die erste Ergänzungsaufgabe unten zusammen: Wie viel fehlt bis zum nächsten Hunderter?',
      stuck: 'Das Kind deckt die Nullen ab und rechnet die kleine Aufgabe. Dann hängt es die Nullen wieder an. Beim Ergänzen rechnet es zuerst bis zum nächsten Zehner, dann bis zum Hunderter.',
    },
    '3:mult-equal-groups': {
      say: '„In jedem Feld seht ihr gleich große Gruppen. Zählt die Gruppen und die Dinge in einer Gruppe. Vervollständigt die Malaufgabe.“',
      first: 'Zeigen Sie das erste Feld am hochgehaltenen Blatt. Fragen Sie: „Wie viele Gruppen? Wie viele in jeder Gruppe?“ Schreiben Sie die Malaufgabe an die Tafel und rechnen Sie sie mit dem Einmaleins. Sagen Sie: Die erste Zahl sagt, wie viele Gruppen, die zweite, wie viele in einer Gruppe.',
      stuck: 'Das Kind tippt jede Gruppe an und zählt in Schritten weiter. Weiß es eine Aufgabe nicht auswendig, nutzt es eine Nachbaraufgabe: 5 mal und eins mehr oder 10 mal und eins weniger.',
    },
    '3:multiply-in-steps': {
      say: '„Große Malaufgaben rechnet ihr in Schritten. Zerlegt die zweite Zahl in Zehner und Einer. Multipliziert erst mit den Zehnern, dann mit den Einern, und addiert die beiden Ergebnisse.“',
      first: 'Rechnen Sie die Aufgabe aus der Überschrift an der Tafel: Zerlegen Sie die zweite Zahl in Zehner und Einer, rechnen Sie beide Teile und addieren Sie. Zeigen Sie auf dem Blatt die drei Stellen, wo das hingehört: über das Punktefeld, ins Malkreuz und in die Rechenschritte.',
      stuck: 'Das Kind schreibt die Zerlegung zuerst auf: Zehner plus Einer. Bei den Zehnern rechnet es die kleine Aufgabe und hängt eine Null an. Zum Schluss zählt es die beiden Teilergebnisse zusammen.',
    },
    '3:noun-suffixes-ung-heit-keit': {
      say: '„Aus Verben und Adjektiven werden Nomen, wenn man -ung, -heit oder -keit anhängt: wohnen wird zur Wohnung, krank wird zur Krankheit. Diese Nomen haben immer den Begleiter die und werden großgeschrieben. Bearbeitet das Blatt der Reihe nach.“',
      first: 'Lesen Sie die Erklärung oben gemeinsam. Bilden Sie an der Tafel drei Beispiele: wohnen – die Wohnung, frei – die Freiheit, freundlich – die Freundlichkeit. Probieren Sie bei einem Wort beide Nachsilben laut aus und hören Sie, welche passt.',
      stuck: 'Das Kind hängt jede Nachsilbe probeweise an und spricht das Wort laut: Was klingt wie ein echtes Wort? Dann schreibt es das Nomen mit die und großem Anfangsbuchstaben.',
    },
    '3:past-tense-verbs': {
      say: '„Was jetzt ist, steht im Präsens: Heute spiele ich. Was war, steht im Präteritum: Gestern spielte ich. Schreibt zu jedem Verb die Form von gestern und von heute. Achtet auf die Person vor dem Schreibfeld. Setzt dann in jeden Satz das Verb in der richtigen Zeitform ein.“',
      first: 'Lesen Sie die Erklärung oben vor. Bilden Sie an der Tafel mit einem Verb vom Blatt beide Formen für zwei Personen: ich lache, ich lachte; wir lachen, wir lachten. Lösen Sie dann den ersten Satz unten gemeinsam: Ein Wort wie gestern oder heute im Satz zeigt die Zeitform.',
      stuck: 'Das Kind sagt den Satz mit „gestern“ oder „heute“ davor laut und hört, welche Form passt. Bei der Person vor dem Feld fragt es: „ich, du, er, wir?“',
    },
    '3:perfect-tense': {
      say: '„Wenn ihr erzählt, nehmt ihr meist das Perfekt: Ich habe gemalt. Ich bin gegangen. Es besteht aus haben oder sein und dem Partizip. Unterstreicht in den Sprechblasen die Form von haben oder sein blau und das Partizip rot. Kreist in der Tabelle habe oder bin ein und schreibt das Partizip auf.“',
      first: 'Lesen Sie die Erklärung oben gemeinsam. Erzählen Sie kurz, was Sie heute Morgen gemacht haben, im Perfekt, und lassen Sie die Kinder die beiden Teile heraushören. Sagen Sie: Bei vielen Verben der Bewegung nimmt man sein, wie gehen, laufen, springen.',
      stuck: 'Das Kind sagt einen Satz mit „Gestern …“ so, wie es erzählen würde. Dabei hört es, ob habe oder bin passt. Das Partizip beginnt oft mit ge-.',
    },
    '3:predicate': {
      say: '„Das Prädikat sagt, was jemand tut oder was geschieht. Malt in jedem Satz das Prädikat rot an. Manchmal hat es zwei Teile, die weit auseinanderstehen; dann malt ihr beide an. Schreibt die Grundform auf und ergänzt die Regel.“',
      first: 'Lesen Sie das Beispiel oben vor: Der Zug fährt um acht Uhr ab. Fragen Sie: „Was tut der Zug?“ Er fährt ab, also sind fährt und ab das Prädikat; die Grundform ist abfahren. Lösen Sie den ersten Satz auf dem Blatt gemeinsam.',
      stuck: 'Das Kind fragt: „Was tut jemand, was geschieht?“ Das Verb steht im Aussagesatz an zweiter Stelle. Steht am Satzende noch ein kleines Wort wie ab, an oder auf, gehört es oft dazu.',
    },
    '3:right-angles': {
      say: '„Ein rechter Winkel ist eine Ecke wie beim Quadrat. Kreist jeden rechten Winkel ein, den ihr in den Formen findet.“',
      first: 'Falten Sie ein Blatt zweimal, sodass eine Ecke entsteht, und zeigen Sie: Das ist ein rechter Winkel. Halten Sie die gefaltete Ecke an ein Fenster oder Buch und an eine schiefe Ecke. Lassen Sie jedes Kind so eine Ecke falten und damit auf dem Blatt prüfen.',
      stuck: 'Das Kind legt seine gefaltete Papierecke in jede Ecke der Form. Passt sie genau, ohne Lücke und ohne Überstand, ist es ein rechter Winkel.',
    },
    '3:rounding': {
      say: '„Auf jedem Zahlenstrahl liegt eine Zahl zwischen zwei Hundertern. Schaut auf den Punkt und kreist den Hunderter ein, der näher liegt.“',
      first: 'Zeichnen Sie einen Zahlenstrahl von 300 bis 400 an die Tafel und markieren Sie die Mitte, 350. Setzen Sie einen Punkt bei 320 und fragen Sie: „Welcher Hunderter ist näher?“ Zeigen Sie: Links von der Mitte wird abgerundet, ab der Mitte aufgerundet.',
      stuck: 'Das Kind sucht die Mitte zwischen den beiden Hundertern. Liegt der Punkt davor, kreist es den kleineren ein, liegt er dahinter, den größeren.',
      byType: {
        'G3-390': {
          say: '„Oben steht eine Zehnerzahl. Kreist jede Zahl ein, die auf diese Zehnerzahl gerundet wird. Schaut dabei auf die Einerziffer jeder Zahl.“',
          first: 'Lesen Sie die Rundungsregel oben gemeinsam: Bei 0 bis 4 wird abgerundet, bei 5 bis 9 aufgerundet. Nehmen Sie die Zehnerzahl vom Blatt und schreiben Sie an die Tafel, welche Zahlen dazu gerundet werden: die fünf Zahlen davor und die vier danach, mit der Zahl selbst. Prüfen Sie die ersten Zahlen gemeinsam.',
          stuck: 'Das Kind rundet jede Zahl für sich und schreibt den Zehner klein darüber. Stimmt er mit der Zahl oben überein, kreist es die Zahl ein.',
        },
        'G3-387': {
          say: '„Wird die Zahl auf den Zehner aufgerundet oder abgerundet? Schaut auf die Einerziffer und schreibt jede Zahl in den richtigen Kasten.“',
          first: 'Lesen Sie die Rundungsregel oben gemeinsam: Bei 0 bis 4 wird abgerundet, bei 5 bis 9 aufgerundet. Sortieren Sie die ersten beiden Zahlen an der Tafel. Sagen Sie: Auch bei großen Zahlen schaut man nur auf die Einerziffer.',
          stuck: 'Das Kind deckt alle Ziffern bis auf die letzte ab. Bei 0 bis 4 schreibt es die Zahl in den Kasten abrunden, bei 5 bis 9 in den Kasten aufrunden.',
        },
      },
    },
    '3:same-perimeter': {
      say: '„Der Umfang ist der Weg einmal rund um ein Rechteck, wie ein Zaun um einen Garten. Kreist in jeder Aufgabe das Rechteck ein, das den GLEICHEN Umfang hat wie das erste.“',
      first: 'Zeichnen Sie ein Rechteck aus Kästchen an die Tafel und zählen Sie die Kanten rundherum. Zeichnen Sie daneben ein anderes Rechteck mit gleichem Umfang. Zeigen Sie: Die Form ist anders, der Zaun ist gleich lang.',
      stuck: 'Das Kind zählt die Kästchenkanten rund um jedes Rechteck und schreibt die Zahl daneben. Es markiert eine Startecke, damit es keine Kante doppelt zählt.',
    },
    '3:scaled-graphs': {
      say: '„Achtung: Die Skala dieses Säulendiagramms zählt in Fünferschritten. Lest jede Säule genau ab und schreibt ihren Wert auf.“',
      first: 'Halten Sie das Blatt hoch und zeigen Sie die Skala am Rand: 0, 5, 10, 15. Fahren Sie bei der ersten Säule vom oberen Ende waagerecht zur Skala. Endet sie zwischen zwei Strichen, liegt der Wert dazwischen; dann überlegen Sie gemeinsam, welche Zahl es ist.',
      stuck: 'Das Kind legt ein Lineal waagerecht an das obere Ende der Säule und liest an der Skala ab. Liegt das Ende zwischen zwei Zahlen, zählt es von der unteren Zahl aus weiter.',
    },
    '3:spoken-and-written': {
      say: '„Wenn wir erzählen, sprechen wir anders, als wir schreiben: mit äh, also und und dann. Lest die Sprechblasen und den geschriebenen Anfang. Schreibt die Sätze so, wie man sie in einem Bericht schreibt.“',
      first: 'Lesen Sie die Sprechblasen laut vor, so wie gesprochen. Fragen Sie: „Was würde in einem Bericht anders stehen?“ Streichen Sie an der Tafel gemeinsam die Füllwörter und schreiben Sie den ersten Satz in ganzen, vollständigen Wörtern, so wie man ihn schreibt.',
      stuck: 'Das Kind streicht in der Sprechblase alle Wörter, die nur beim Sprechen vorkommen, und schreibt Wörter wie „ham“ oder „is“ vollständig. Dann liest es den Satz laut und prüft, ob er wie in einem Buch klingt.',
    },
    '3:story-arc': {
      say: '„Eine Erzählung hat einen Aufbau: Einleitung, Hauptteil mit dem Höhepunkt und Schluss. Lest die Abschnitte der Geschichte. Schreibt die Buchstaben in der richtigen Reihenfolge in die Kästchen auf der Kurve. Malt einen Stern an den Abschnitt mit dem Höhepunkt.“',
      first: 'Zeichnen Sie die Spannungskurve an die Tafel und erklären Sie: Am Anfang ist es ruhig, dann wird es spannender bis zum Höhepunkt, danach löst sich alles. Lesen Sie die Abschnitte gemeinsam. Fragen Sie: „Womit fängt die Geschichte an? Wo ist es am spannendsten?“',
      stuck: 'Das Kind sucht zuerst den Anfang: Wer, wo und wann wird vorgestellt? Dann den Abschnitt, in dem etwas schiefgeht oder am spannendsten ist. Die anderen ordnet es davor oder danach.',
    },
    '3:subject': {
      say: '„Das Subjekt findet ihr mit der Frage: Wer oder was? Es steht nicht immer vorn. Malt das Subjekt blau und das Prädikat rot an. Schreibt das Subjekt auf.“',
      first: 'Lesen Sie das Beispiel oben vor. Schreiben Sie einen Satz an die Tafel, in dem das Subjekt nicht vorn steht: Im Garten spielt der Hund. Fragen Sie mit dem Verb: „Wer oder was spielt?“ Der Hund. Malen Sie Subjekt und Prädikat gemeinsam an.',
      stuck: 'Das Kind sucht zuerst das Verb und fragt dann: „Wer oder was …?“ mit diesem Verb. Die Antwort ist das Subjekt, auch wenn sie am Ende des Satzes steht.',
    },
    '3:text-purposes': {
      say: '„Texte haben verschiedene Aufgaben: Manche informieren, manche leiten an, manche regeln etwas. Lest die Texte und kreuzt das passende Zeichen an. Unterstreicht in den Anleitungen die Nummern und Befehlswörter und in den Regeln alle Formen von müssen und dürfen und das Wort erlaubt.“',
      first: 'Lesen Sie die Erklärung der drei Zeichen oben gemeinsam. Nennen Sie Beispiele: ein Lexikonartikel informiert, ein Rezept leitet an, die Klassenregeln regeln. Lesen Sie den ersten Text vor und fragen Sie: „Was will dieser Text von uns?“',
      stuck: 'Das Kind fragt bei jedem Text: „Erklärt er, wie etwas ist? Sagt er mir Schritt für Schritt, was ich tun soll? Sagt er, was ich muss oder darf?“',
    },
    '3:thermometer': {
      say: '„Lest jedes Thermometer ab. Schaut, bis wohin die Flüssigkeit reicht, und schreibt die Temperatur auf.“',
      first: 'Zeigen Sie am hochgehaltenen Blatt die Skala eines Thermometers. Fragen Sie: „Wie viele Grad ist es von einem Strich zum nächsten?“ Lesen Sie das erste Thermometer gemeinsam ab: vom oberen Ende der Flüssigkeit waagerecht zur Skala.',
      stuck: 'Das Kind legt ein Lineal waagerecht an das obere Ende der Flüssigkeit. Liegt es zwischen zwei Zahlen, zählt es von der unteren Zahl Strich für Strich weiter.',
    },
    '3:two-attribute-sort': {
      say: '„Schreibt die Nummer jedes Bildes an die richtige Stelle. In den linken Kreis gehört, was über dem Kreis zu sehen ist. In den rechten Kreis gehören große Bilder. Was in beide passt, kommt in die Mitte; was in keinen passt, in den Kasten außerhalb.“',
      first: 'Zeichnen Sie zwei Kreise, die sich überschneiden, an die Tafel und erklären Sie die vier Plätze: nur links, nur rechts, in der Mitte, außerhalb. Lösen Sie die ersten beiden Bilder gemeinsam und fragen Sie bei jedem zwei Fragen: „Passt es links? Passt es rechts?“',
      stuck: 'Das Kind stellt bei jedem Bild zwei Fragen und antwortet mit ja oder nein: Zweimal ja heißt Mitte, zweimal nein heißt außerhalb. Erledigte Bilder hakt es ab.',
    },
    '3:two-attribute-sort~logic-cabinet': {
      say: '„In jeder Reihe steht dasselbe Bild, in jeder Spalte dieselbe Größe. Ein Feld ist leer. Kreist ein, was in das leere Feld passt.“',
      first: 'Halten Sie das Blatt hoch und fahren Sie eine Reihe entlang: Hier ist immer dasselbe Bild. Fahren Sie dann eine Spalte hinunter: Hier ist alles gleich groß. Fragen Sie beim leeren Feld: „Welches Bild gehört in diese Reihe? Welche Größe in diese Spalte?“',
      stuck: 'Das Kind legt einen Finger auf die Reihe des leeren Feldes und einen auf seine Spalte. Es sucht das Bild, das zur Reihe gehört, in der Größe der Spalte.',
    },
    '3:volume-cubes': {
      say: '„Jeder Turm ist aus Würfeln gebaut. Zählt alle Würfel in jedem Turm, auch die, die hinten oder unten verdeckt sind. Schreibt die Anzahl auf.“',
      first: 'Stapeln Sie, wenn möglich, ein paar Radiergummis oder Bücher, oder zeichnen Sie einen Würfelturm an die Tafel. Zeigen Sie am ersten Turm auf dem Blatt: Ein Würfel, der oben liegt, braucht einen Würfel darunter. Zählen Sie gemeinsam Schicht für Schicht.',
      stuck: 'Das Kind zählt Schicht für Schicht von unten nach oben und schreibt die Zahl jeder Schicht daneben. Dann rechnet es die Zahlen zusammen.',
    },
    // ---- points whose script lives in texts/de-3.js: what is true of every page of the types of the week lessons ----
    '3:arithmetic-patterns': {
      byType: {
        'G3-327@w': {
          say: '„In jeder Reihe werden die Zahlen um den gleichen Wert kleiner. Findet heraus, um wie viel, und schreibt die fehlenden Zahlen auf.“',
          first: 'Schreiben Sie die erste Reihe an die Tafel, so wie sie gedruckt ist. Suchen Sie zwei Zahlen, die direkt nebeneinanderstehen, und fragen Sie: „Wie viel ist es von der einen zur anderen weniger?“ Prüfen Sie die Regel an einem zweiten Paar und füllen Sie die Lücken gemeinsam.',
          stuck: 'Das Kind sucht zwei Zahlen ohne Lücke dazwischen und rechnet den Unterschied aus. Steht ein leeres Feld dazwischen, sind es zwei Schritte, und es teilt den Unterschied durch 2.',
        },
      },
    },
    '3:column-regrouping': {
      byType: {
        'G3-357@w': {
          say: '„Das sind Plus- und Minusaufgaben zum schriftlichen Rechnen. Schaut zuerst auf das Rechenzeichen. Rechnet Stelle für Stelle und beginnt rechts bei den Einern. Vergesst den Übertrag nicht.“',
          first: 'Rechnen Sie an der Tafel je eine Plus- und eine Minusaufgabe vom Blatt Stelle für Stelle vor. Fragen Sie die Kinder, wie sie den Übertrag aufschreiben; viele Klassen notieren ihn klein unten vor dem Strich. So dürfen sie es auch hier machen. Das Rechenzeichen fahren alle vorher farbig nach.',
          stuck: 'Das Kind deckt alle Spalten bis auf eine ab und rechnet nur diese. Bei Plus fragt es: „Sind es zehn oder mehr?“ Bei Minus: „Reicht die obere Zahl?“ Der häufigste Fehler ist der vergessene Übertrag.',
        },
        'G3-363@w': {
          say: '„Das ist eine Wiederholung zum schriftlichen Rechnen mit Übertrag, mit Plus- und Minusaufgaben. Schaut zuerst auf das Rechenzeichen. Rechnet Stelle für Stelle und beginnt rechts bei den Einern.“',
          first: 'Rechnen Sie an der Tafel je eine Plus- und eine Minusaufgabe vom Blatt Stelle für Stelle vor. Fragen Sie die Kinder, wie sie den Übertrag aufschreiben, und lassen Sie sie bei ihrer Schreibweise bleiben. Das Rechenzeichen fahren alle vorher farbig nach.',
          stuck: 'Das Kind deckt alle Spalten bis auf eine ab und rechnet nur diese. Zur Probe rechnet es bei Minusaufgaben das Ergebnis plus die untere Zahl; es muss die obere Zahl herauskommen.',
        },
      },
    },
    '3:mult-div-relationship': {
      byType: {
        'G3-311@w': {
          say: '„Malnehmen und Teilen gehören zusammen. Zu jedem Punktefeld gibt es eine Familie von vier Aufgaben: zwei Malaufgaben und zwei Geteiltaufgaben. Vervollständigt mit dem Punktefeld alle vier Aufgaben.“',
          first: 'Zeichnen Sie an die Tafel ein Punktefeld mit 2 Reihen zu je 5. Rechnen Sie die beiden Malaufgaben: 2 · 5 und 5 · 2. Fragen Sie dann: „10 Punkte in 2 gleichen Reihen: Wie viele sind in einer Reihe?“ 10 : 2 = 5 und 10 : 5 = 2. Alle vier Aufgaben brauchen dieselben drei Zahlen.',
          stuck: 'Das Kind zählt die Reihen, die Punkte in einer Reihe und alle Punkte und schreibt diese drei Zahlen neben das Feld. In jeder Aufgabe der Familie kommen nur diese drei Zahlen vor.',
        },
      },
    },
    '3:perimeter': {
      byType: {
        'G3-337@w': {
          say: '„Der Umfang ist der Weg einmal rund um eine Figur. Jedes Rechteck besteht aus Kästchen. Zählt die Kästchenkanten rundherum am äußeren Rand und schreibt den Umfang auf.“',
          first: 'Zeichnen Sie ein Rechteck aus Kästchen an die Tafel. Markieren Sie eine Startecke und zählen Sie die Kanten oben, rechts, unten und links bis zur Startecke; machen Sie an jeder gezählten Kante einen kleinen Strich. Zeigen Sie danach die Abkürzung: die vier Seiten zusammenrechnen.',
          stuck: 'Das Kind markiert eine Startecke und macht an jeder gezählten Kante einen Strich, damit keine doppelt gezählt wird. Wer die Kästchen innen zählt, bestimmt die Fläche; zeigen Sie auf den Rand.',
        },
      },
    },
    '3:root-words-in-context': {
      byType: {
        'G3-399@w': {
          say: '„Die Wörter auf den Karten gehören zu einer Wortfamilie: In allen steckt derselbe Wortstamm. Jedes Wort passt in einen der Sätze. Lest jeden Satz und schreibt das passende Wort in die Lücke. Jedes Wort wird einmal gebraucht.“',
          first: 'Lesen Sie die Wörter der ersten Familie gemeinsam und kreisen Sie den gemeinsamen Wortstamm ein. Lösen Sie den ersten Satz zusammen, indem Sie die Wörter nacheinander in die Lücke einsetzen und laut lesen. Die Kinder streichen jedes verwendete Wort durch.',
          stuck: 'Lesen Sie dem Kind den Satz mit jedem Wort vor, das noch übrig ist, und fragen Sie, was richtig klingt. Der Begleiter vor der Lücke zeigt, ob ein Nomen gebraucht wird; dann ist es großgeschrieben.',
        },
      },
    },
    '3:time-to-minute': {
      byType: {
        'G3-354@w': {
          say: '„Auf diesem Blatt lest ihr die Uhr auf die Minute genau ab. Schaut erst auf den kleinen Zeiger für die Stunde, dann auf den großen für die Minuten. Kreist die passende Uhrzeit ein.“',
          first: 'Zeichnen Sie eine Uhr an die Tafel. Wiederholen Sie: Von einer Zahl zur nächsten sind es 5 Minuten, jeder kleine Strich ist 1 Minute. Lesen Sie die erste Uhr gemeinsam ab: in Fünferschritten bis zur letzten Zahl vor dem großen Zeiger zählen, dann die einzelnen Striche dazu.',
          stuck: 'Fragen Sie: „An welcher Zahl ist der kleine Zeiger gerade vorbei?“ Das ist die Stunde. Für die Minuten zählt das Kind in Fünferschritten von der 12 aus und dann strichweise weiter. Die Uhrzeiten zur Auswahl liegen oft nur eine Minute oder eine Stunde auseinander; hier muss genau gezählt werden.',
        },
      },
    },
    '3:times-tables': {
      byType: {
        'G3-358@w': {
          say: '„Das ist Einmaleins-Training mit Aufgaben aus verschiedenen Reihen. Rechnet jede Malaufgabe und schreibt das Ergebnis in das Kästchen. Zuerst die Aufgaben, die ihr auswendig wisst, dann die anderen.“',
          first: 'Rechnen Sie die ersten beiden Aufgaben an der Tafel. Fragen Sie nach den Wegen: auswendig, in Schritten zählen oder die Tauschaufgabe. Jeder Weg, der stimmt, gilt.',
          stuck: 'Das Kind nimmt die Tauschaufgabe, wenn sie leichter ist, oder geht von einer Kernaufgabe aus: 5 mal oder 10 mal, dann eins mehr oder weniger. Auswendig weiß es danach mehr als vorher.',
        },
        'G3-407@w': {
          say: '„Füllt die Einmaleinstafel aus. Rechnet die Zahl am Anfang der Zeile mal die Zahl oben in der Spalte und schreibt das Ergebnis in jedes leere Kästchen.“',
          first: 'Zeigen Sie am hochgehaltenen Blatt, wie man ein Feld findet: Finger auf die Zahl am Anfang der Zeile, Finger auf die Zahl oben in der Spalte, beide wandern, bis sie sich treffen. Rechnen Sie das erste leere Kästchen gemeinsam. Sagen Sie: Eine Zeile ist eine Einmaleinsreihe; die gedruckten Zahlen helfen beim Weiterzählen.',
          stuck: 'Das Kind arbeitet eine Zeile nach der anderen ab und zählt in der Reihe dieser Zeile weiter, von der letzten gedruckten Zahl aus. Leere Kästchen in einer Reihe, die es gut kann, füllt es zuerst.',
        },
      },
    },
    '3:word-fields': {
      byType: {
        'G3-397@w': {
          say: '„Manche Wörter gehören zusammen, weil sie etwas Ähnliches bedeuten: Sie bilden ein Wortfeld. Lest die Wörter oben und schreibt jedes in das Wortfeld des Verbs, zu dem es gehört.“',
          first: 'Lesen Sie die Wörter und die beiden Wortfelder gemeinsam. Spielen Sie zwei der Wörter vor oder lassen Sie Kinder sie vormachen. Fragen Sie: „Zu welchem Wortfeld gehört das?“ Die Kinder streichen oben jedes Wort durch, das sie eingetragen haben.',
          stuck: 'Lesen Sie dem Kind das Wort vor und lassen Sie es das Wort vormachen oder in einen Satz zu jedem Wortfeld einsetzen. Der Satz, der Sinn ergibt, zeigt das Wortfeld.',
        },
      },
    },
  },
};
