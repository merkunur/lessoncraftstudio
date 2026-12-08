'use strict';
/**
 * Guest teacher scripts, language de, teaching points of grade 1: the German week lessons (Stage F-5,
 * lists/build-de-weeks.js). New points get their whole script; points whose script lives in texts/de-1.js get a week
 * script for each type the week lessons use ('<type>@w'): what is true of EVERY page of the type, because a week lesson
 * hands out a different page than the 18 lessons (no answers of one page, no picture only some pages show). Written
 * from the printed text of the pages. Merged into frontend/content/sub-plans/scripts/de.json by
 * scripts/sub-plans/apply-texts.js.
 */
const skip = (n, word) => ({
  say: '„Auf diesem Blatt zählt ihr in ' + word + ': immer ' + n + ' weiter. In jeder Reihe fehlen Zahlen. Zählt in ' + word + ' weiter und schreibt die fehlenden Zahlen auf. Nicht jede Reihe beginnt bei derselben Zahl.“',
  first: 'Zählen Sie mit der Klasse laut in ' + word + ', ein paarmal hintereinander. Lösen Sie die erste Reihe an der Tafel: Lesen Sie die gedruckten Zahlen und halten Sie an der ersten Lücke an: „Was kommt hier?“ Rechnen Sie von der Zahl davor ' + n + ' weiter.',
  stuck: 'Das Kind sagt die Zahl vor der Lücke laut und zählt ' + n + ' weiter. Dann prüft es an der nächsten gedruckten Zahl: Sie muss wieder ' + n + ' mehr sein. Eine Hundertertafel im Raum hilft beim Weiterzählen.',
});

module.exports = {
  loc: 'de',
  points: {
    // ---- new points: the whole script ----
    '1:articles': {
      say: '„Auf diesem Blatt stehen Nomen ohne Bilder. Lest jedes Wort genau und überlegt: Sagt man der, die oder das? Schreibt das Wort unter den passenden Begleiter.“',
      first: 'Lesen Sie die Wörter gemeinsam vor. Machen Sie das erste Wort an der Tafel: Sprechen Sie alle drei Begleiter davor, „der …, die …, das …“, und fragen Sie, was richtig klingt. Die Kinder streichen jedes Wort durch, das sie aufgeschrieben haben.',
      stuck: 'Das Kind setzt der, die und das nacheinander vor das Wort und spricht laut. Hilft das nicht, bilden Sie einen kurzen Satz mit dem Wort: „Ich sehe …“ Kinder, die zu Hause eine andere Sprache sprechen, brauchen hier manchmal Ihre Antwort; das ist in Ordnung.',
    },
    '1:capital-nouns': {
      say: '„Nomen schreibt man groß. Ihr findet sie mit der Begleiterprobe: Passt der, die oder das davor, ist es ein Nomen. Kreist die Nomen ein und schreibt sie mit ihrem Begleiter und großem Anfangsbuchstaben auf die Linien.“',
      first: 'Schreiben Sie drei Wörter an die Tafel, ein Nomen, ein Verb und ein Adjektiv, alle kleingeschrieben. Machen Sie mit jedem die Begleiterprobe: „der hund? Ja. der laufen? Nein.“ Schreiben Sie das Nomen mit Begleiter und großem Anfangsbuchstaben auf. Lösen Sie dann das erste Wort auf dem Blatt gemeinsam.',
      stuck: 'Das Kind spricht der, die und das vor jedes Wort. Passt einer, kreist es das Wort ein. Beim Aufschreiben spricht es den Begleiter mit und schreibt den ersten Buchstaben des Nomens groß.',
    },
    '1:check-answers': {
      say: '„Auf diesem Blatt hat jemand gerechnet, aber nicht alles stimmt. Prüft jedes Ergebnis. Ist es falsch, macht ihr ein Kreuz in das kleine Kästchen und schreibt das richtige Ergebnis in das große Kästchen. Stimmt es, lasst ihr beide Kästchen leer.“',
      first: 'Schreiben Sie zwei Aufgaben mit Ergebnis an die Tafel, eine richtige und eine falsche. Rechnen Sie jede nach und fragen Sie: „Stimmt das?“ Zeigen Sie, wo das Kreuz hinkommt und wo die richtige Zahl. Die Kinder rechnen jede Aufgabe zuerst selbst, bevor sie das gedruckte Ergebnis ansehen.',
      stuck: 'Das Kind deckt das gedruckte Ergebnis mit dem Finger ab, rechnet selbst und vergleicht erst dann. Bei Minusaufgaben hilft die Probe mit Plus: Ergebnis und abgezogene Zahl zusammen müssen die erste Zahl ergeben.',
    },
    '1:cloze': {
      say: '„In jedem Satz fehlt ein Wort. Das Bild neben dem Satz zeigt es euch. Sucht das passende Wort im Kasten und schreibt es in das Kästchen.“',
      first: 'Lesen Sie die Wörter im Kasten gemeinsam. Lesen Sie den ersten Satz vor und sagen Sie an der Lücke „hm“. Fragen Sie: „Was zeigt das Bild? Welches Wort im Kasten passt?“ Schreiben Sie es an die Tafel. Die Kinder streichen im Kasten jedes Wort durch, das sie verwendet haben.',
      stuck: 'Das Kind sagt, was das Bild zeigt, und sucht das Wort im Kasten. Dann liest es den ganzen Satz mit dem Wort laut und prüft, ob er passt.',
      byType: {
        'G1-366': {
          say: '„In jedem Satz fehlt ein Wort. Das Bild zeigt es euch. Schreibt das Wort in die Kästchen: in jedes Kästchen einen Buchstaben.“',
          first: 'Lesen Sie den ersten Satz vor und sagen Sie an der Lücke „hm“. Fragen Sie: „Was zeigt das Bild?“ Sprechen Sie das Wort langsam und zählen Sie gemeinsam die Kästchen: Es sind genauso viele wie Buchstaben. Schreiben Sie das Wort an die Tafel.',
          stuck: 'Das Kind sagt, was das Bild zeigt, und spricht das Wort langsam. Passt die Zahl der Buchstaben nicht zu den Kästchen, sucht es einen anderen Namen für das Bild. Der erste Buchstabe eines Nomens ist groß.',
        },
      },
    },
    '1:coins': {
      say: '„In jedem Geldbeutel liegen Münzen. Zählt, wie viel Geld zusammen darin ist, und schreibt den Betrag in Cent in das Kästchen.“',
      first: 'Zeichnen Sie Münzen an die Tafel: 1 Cent, 2 Cent, 5 Cent und 10 Cent. Lassen Sie die Kinder sagen, wie viel jede wert ist. Zählen Sie den ersten Geldbeutel gemeinsam: mit der größten Münze anfangen und dann weiterzählen.',
      stuck: 'Das Kind schreibt über jede Münze klein ihren Wert. Dann beginnt es bei der größten Zahl und zählt die anderen dazu. Bei 2-Cent-Münzen zählt es zwei weiter, bei 5-Cent-Münzen fünf.',
    },
    '1:days-months-seasons': {
      say: '„In der Mitte steht ein Monat. Schreibt links den Monat, der davor kommt, und rechts den Monat, der danach kommt.“',
      first: 'Sagen Sie mit der Klasse die zwölf Monate der Reihe nach auf und schreiben Sie sie untereinander an die Tafel. Lösen Sie den ersten Monat auf dem Blatt gemeinsam: Finger auf den Monat an der Tafel, einen nach oben für davor, einen nach unten für danach. Zeigen Sie: Vor Januar kommt Dezember, nach Dezember kommt wieder Januar. Die Liste bleibt zum Abschreiben stehen.',
      stuck: 'Das Kind sagt die Monate von Januar an laut auf, bis es beim Monat in der Mitte ist; dann weiß es, welcher davor und welcher danach kommt. Die Schreibweise schreibt es von der Tafel ab.',
    },
    '1:number-words': {
      say: '„In jedem Feld steht eine Zahl. Darunter stehen drei Zahlwörter. Lest sie genau und kreist das Zahlwort ein, das zu der Zahl passt.“',
      first: 'Schreiben Sie die Zahlen von 1 bis 20 an die Tafel und lesen Sie sie gemeinsam. Schreiben Sie zu zwei Zahlen das Zahlwort dazu, zum Beispiel 4 vier und 14 vierzehn, und zeigen Sie den Unterschied. Lösen Sie das erste Feld auf dem Blatt gemeinsam: alle drei Wörter vorlesen, dann einkreisen.',
      stuck: 'Lesen Sie dem Kind die drei Wörter langsam vor und lassen Sie es die Zahl laut sagen. Wörter, die ähnlich aussehen, wie zwei und zwölf, vergleicht es Buchstabe für Buchstabe.',
    },
    '1:digraphs': {
      say: '„Oben stehen drei Buchstabengruppen. Zwei oder drei Buchstaben zusammen machen einen Laut. Sprecht das Wort zu jedem Bild laut und kreist die Buchstabengruppe ein, die ihr hört.“',
      first: 'Lesen Sie die drei Buchstabengruppen vom Blatt und sprechen Sie jede als einen Laut. Benennen Sie dann alle Bilder gemeinsam, damit jedes Kind dasselbe Wort spricht. Lösen Sie das erste Bild zusammen: Sprechen Sie das Wort langsam und fragen Sie, welche Gruppe man hört.',
      stuck: 'Sprechen Sie das Wort mit dem Kind langsam und gedehnt. Sprechen Sie danach die drei Laute einzeln und fragen Sie: „Welchen hast du im Wort gehört?“',
    },
    '1:fact-families': {
      say: '„Auf dem Dach jedes Hauses stehen drei Zahlen. Mit ihnen kann man vier Aufgaben rechnen: zwei Plusaufgaben und zwei Minusaufgaben. Vervollständigt die vier Aufgaben im Haus.“',
      first: 'Zeichnen Sie das erste Haus an die Tafel. Fragen Sie: „Welche Zahl ist die größte?“ Sie ist das Ergebnis der Plusaufgaben und der Anfang der Minusaufgaben. Rechnen Sie die vier Aufgaben gemeinsam. Zeigen Sie: In allen vier Aufgaben kommen nur die drei Zahlen vom Dach vor.',
      stuck: 'Das Kind kreist die größte Zahl auf dem Dach ein. Bei den Plusaufgaben steht sie hinten, bei den Minusaufgaben vorne. Die beiden kleineren Zahlen tauschen nur ihre Plätze.',
      byType: {
        'G1-566': {
          say: '„Jede Minusaufgabe hat eine Plusaufgabe als Partner. Findet die fehlende Zahl. Schreibt sie in den leeren Kreis und in beide Aufgaben.“',
          first: 'Lesen Sie die erste Aufgabe an der Tafel vor. Fragen Sie bei der Plusaufgabe: „Wie viel muss ich dazutun, um zur großen Zahl zu kommen?“ Zählen Sie gemeinsam von der kleinen Zahl weiter. Die Zahl, die herauskommt, gehört in den Kreis und in beide Aufgaben.',
          stuck: 'Das Kind rechnet die Plusaufgabe: Es beginnt bei der kleinen Zahl und zählt mit den Fingern bis zur großen. Die Finger zeigen die fehlende Zahl. Dieselbe Zahl ist auch das Ergebnis der Minusaufgabe.',
        },
      },
    },
    '1:find-the-differences': {
      say: '„Die beiden Bilder sehen fast gleich aus. Im unteren Bild ist manches anders, oder es fehlt etwas. Kreist im unteren Bild jeden Unterschied ein, den ihr findet, und schreibt dann in das Kästchen, wie viele es sind.“',
      first: 'Halten Sie das Blatt hoch und zeigen Sie die beiden Bilder. Zeigen Sie, wie man vergleicht: einen Teil im oberen Bild ansehen, dann dieselbe Stelle im unteren Bild. Suchen Sie den ersten Unterschied gemeinsam. Sagen Sie: Wie viele Unterschiede es sind, verrät das Blatt nicht; zählt am Ende eure Kreise.',
      stuck: 'Das Kind geht das obere Bild Stück für Stück durch, von links oben nach rechts unten, und fragt bei jedem Ding: „Ist das unten genauso?“ Ein Blatt Papier, das einen Teil abdeckt, hilft beim genauen Vergleichen.',
      byType: {
        'G1-415': {
          say: '„Das zweite Bild ist spiegelverkehrt: links und rechts sind vertauscht. Außerdem sind vier Dinge anders, oder sie fehlen. Kreist sie im zweiten Bild ein und hakt für jeden Unterschied ein Kästchen ab. Zum Prüfen dürft ihr das Blatt an der Linie falten.“',
          first: 'Halten Sie das Blatt hoch. Zeigen Sie, dass die Bilder gespiegelt sind: Was im ersten Bild links ist, ist im zweiten rechts. Das ist kein Unterschied. Suchen Sie den ersten echten Unterschied gemeinsam.',
          stuck: 'Das Kind legt einen Finger auf ein Ding im ersten Bild und sucht es im zweiten auf der anderen Seite. Fehlt es dort oder sieht es anders aus, ist das ein Unterschied. Falten an der Linie zeigt die Bilder übereinander.',
        },
        'G1-412': {
          say: '„Auf diesem Blatt sind zwei Bildpaare. In jedem Paar ist manches anders. Die Überschrift sagt, wie viele Unterschiede es insgesamt sind. Kreist sie ein und setzt für jeden ein Häkchen in ein Kästchen darunter.“',
          first: 'Lesen Sie die Überschrift vor und zeigen Sie die beiden Bildpaare. Zeigen Sie, dass jedes Paar seine eigenen Kästchen hat: So viele Kästchen, so viele Unterschiede in diesem Paar. Suchen Sie den ersten Unterschied gemeinsam.',
          stuck: 'Das Kind zählt die Kästchen unter dem Paar: So viele Unterschiede sucht es dort. Es vergleicht Stück für Stück, immer dieselbe Stelle links und rechts.',
        },
        'G1-414': {
          say: '„Im unteren Bild haben sich drei Dinge verändert. Kreist sie ein. Darunter stehen Wörter. Kreuzt die Wörter der Dinge an, die sich verändert haben.“',
          first: 'Lesen Sie die Wörter unter dem Bild gemeinsam vor und zeigen Sie zu jedem Wort das Ding im Bild. Suchen Sie den ersten Unterschied zusammen und kreuzen Sie sein Wort an.',
          stuck: 'Das Kind vergleicht die Bilder Stück für Stück. Für jeden Kreis sucht es das passende Wort unten. Nicht jedes Wort gehört zu einem Unterschied.',
        },
      },
    },
    '1:letter-sound-intro': {
      say: '„Auf diesem Blatt geht es um zwei Buchstaben. Spurt sie oben nach. Kreist alle Bilder ein, deren Wort mit einem der beiden Buchstaben beginnt. Lest dann die Silben und das Wort und verbindet das Wort mit seinem Bild.“',
      first: 'Schreiben Sie die beiden Buchstaben des Blattes groß und klein an die Tafel und sprechen Sie ihren Laut. Benennen Sie alle Bilder gemeinsam; die Kinder hören bei jedem Wort auf den ersten Laut. Das Kästchen mit der Hand ist für die Lautgebärde der Klasse; kennen Sie sie nicht, lassen die Kinder es leer oder zeigen sie Ihnen.',
      stuck: 'Sprechen Sie das Wort zum Bild mit dem Kind langsam und betonen Sie den Anfang. Fragen Sie: „Hörst du den Laut am Anfang?“ Beim Lesen der Silben zieht das Kind die Laute zusammen, wie es in der Klasse gelernt hat.',
    },
    '1:measure-length-units': {
      say: '„Jedes Ding liegt auf Kästchen. Zählt, über wie viele Kästchen es reicht, und schreibt die Länge auf.“',
      first: 'Zeigen Sie am hochgehaltenen Blatt das erste Ding. Legen Sie den Finger auf das erste Kästchen unter seinem Anfang und zählen Sie gemeinsam bis zu seinem Ende. Sagen Sie: Wir zählen nur die Kästchen, über die das Ding reicht.',
      stuck: 'Das Kind tippt jedes Kästchen unter dem Ding an und zählt laut. Es fängt am Anfang des Dings an, nicht am Rand des Blattes, und hört an seinem Ende auf.',
    },
    '1:missing-number-equations': {
      say: '„In jeder Aufgabe fehlt eine Zahl. Sie kann vorne, in der Mitte oder hinten fehlen. Rechnet im Kopf und schreibt die fehlende Zahl in das Kästchen.“',
      first: 'Schreiben Sie zwei Aufgaben an die Tafel, eine mit der Lücke am Ende und eine mit der Lücke in der Mitte. Lösen Sie die zweite gemeinsam: „Wie viel muss ich dazutun?“ Zählen Sie von der ersten Zahl bis zum Ergebnis weiter. Prüfen Sie die Lösung, indem Sie die ganze Aufgabe vorlesen.',
      stuck: 'Das Kind liest die Aufgabe laut und sagt an der Lücke „wie viel“. Steht die Lücke in der Mitte, zählt es mit den Fingern von der ersten Zahl bis zum Ergebnis. Zur Probe liest es die Aufgabe mit seiner Zahl noch einmal.',
    },
    '1:near-doubles': {
      say: '„Diese Aufgaben sind fast Verdopplungsaufgaben. Nutzt eine Verdopplungsaufgabe, die ihr kennt. Schreibt sie auf, rechnet eins dazu und schreibt das Ergebnis.“',
      first: 'Schreiben Sie 6 + 7 an die Tafel. Fragen Sie: „Welche Verdopplungsaufgabe steckt darin?“ 6 + 6 ist 12, und eins mehr ist 13. Zeigen Sie am Blatt, wo die Verdopplungsaufgabe und das „+1“ hingeschrieben werden.',
      stuck: 'Das Kind nimmt die kleinere der beiden Zahlen und verdoppelt sie. Weil die andere Zahl eins größer ist, kommt noch eins dazu. Wer eine Verdopplungsaufgabe nicht weiß, malt die Punkte zweimal.',
    },
    '1:number-line-placement': {
      say: '„Auf jedem Zahlenstrahl zeigen Pfeile auf Zahlen. Schreibt die Zahl auf, auf die jeder Pfeil zeigt.“',
      first: 'Zeichnen Sie einen Zahlenstrahl an die Tafel und schreiben Sie nur einige Zahlen dazu, so wie auf dem Blatt. Zeichnen Sie einen Pfeil und zählen Sie gemeinsam von der nächsten beschrifteten Zahl Strich für Strich bis zum Pfeil.',
      stuck: 'Das Kind sucht die beschriftete Zahl, die dem Pfeil am nächsten ist, und zählt von dort Strich für Strich weiter, vorwärts oder rückwärts.',
    },
    '1:odd-even-pairs': {
      say: '„Es gibt zwei Häuser: gerade und ungerade. Bei geraden Zahlen hat jeder einen Partner, bei ungeraden bleibt einer allein. Schreibt jede Zahl in das Haus, in das sie gehört.“',
      first: 'Malen Sie sechs Punkte in Paaren an die Tafel: Alle haben einen Partner, 6 ist gerade. Malen Sie sieben: Einer bleibt allein, 7 ist ungerade. Zeigen Sie die drei Zahlen, die auf dem Blatt schon in den Häusern wohnen, mit ihren Paaren.',
      stuck: 'Das Kind malt zu der Zahl Punkte in Paaren. Bleibt einer allein, ist die Zahl ungerade. Oder es zählt in Zweierschritten: Kommt es genau auf die Zahl, ist sie gerade.',
    },
    '1:open-number-line': {
      say: '„Heute rechnet ihr halbschriftlich: Ihr beginnt bei der ersten Zahl und rechnet erst die Hunderter, dann die Zehner, dann die Einer der zweiten Zahl dazu. Zeichnet die Sprünge am Rechenstrich ein und schreibt jeden Schritt als Aufgabe auf.“',
      first: 'Schreiben Sie die erste Aufgabe an die Tafel und zeichnen Sie einen Rechenstrich. Machen Sie die drei Sprünge gemeinsam: erst die Hunderter, dann die Zehner, dann die Einer, und schreiben Sie unter jeden Sprung die Aufgabe. Unten erklärt jedes Kind seinen Weg in einem Satz; dann rechnet ein Nachbarkind ihn nach.',
      stuck: 'Das Kind zerlegt die zweite Zahl zuerst in Hunderter, Zehner und Einer und schreibt die drei Teile auf. Dann springt es mit jedem Teil einzeln weiter. Nach jedem Sprung schreibt es die neue Zahl über den Strich.',
    },
    '1:ordinal-numbers': {
      say: '„Die Tiere stehen in einer Reihe. Einige Plätze sind schon nummeriert: der 1., der 2., der 3. Platz. Zählt von der Fahne aus und schreibt die fehlenden Ordnungszahlen in die leeren Kästchen.“',
      first: 'Stellen Sie drei Kinder in eine Reihe vor die Tafel und legen Sie ein Buch als Fahne vor das erste. Zählen Sie gemeinsam: „der Erste, der Zweite, der Dritte“. Zeigen Sie auf dem Blatt die Fahne und die erste Reihe. Erklären Sie den Punkt hinter der Zahl: 3. heißt „der Dritte“.',
      stuck: 'Das Kind legt den Finger auf die Fahne und zählt von dort jedes Tier ab. Es schreibt die Zahl mit Punkt in das Kästchen. Die gedruckten Zahlen zeigen ihm, ob es richtig gezählt hat.',
    },
    '1:picture-analogies': {
      say: '„Schaut euch das erste Paar an: Wie gehören die beiden Bilder zusammen? Das zweite Paar gehört genauso zusammen. Kreist das Bild ein, das das zweite Paar ergänzt.“',
      first: 'Sagen Sie an der Tafel ein Beispiel: „Vogel gehört zu Nest, Hund gehört zu …?“ Hütte. Lösen Sie dann die erste Reihe auf dem Blatt gemeinsam: Fragen Sie zuerst, was die beiden Bilder des ersten Paares verbindet, und sagen Sie es in einem Satz.',
      stuck: 'Das Kind sagt in einem Satz, wie das erste Paar zusammengehört. Dann setzt es jedes Bild unten in denselben Satz ein und hört, welcher passt.',
    },
    '1:picture-graphs-sort-count': {
      say: '„In diesem Bilddiagramm hat jede Reihe ihre Sorte. Zählt die Bilder in jeder Reihe und schreibt die Zahl dazu.“',
      first: 'Halten Sie das Blatt hoch und zeigen Sie die Reihen. Zählen Sie die erste Reihe gemeinsam und tippen Sie dabei jedes Bild an. Fragen Sie am Ende: „Wovon gibt es am meisten?“',
      stuck: 'Das Kind legt ein Lineal unter die Reihe, die es gerade zählt, und tippt jedes Bild an. Es schreibt die Zahl sofort hin, bevor es zur nächsten Reihe geht.',
    },
    '1:picture-sudoku': {
      say: '„Das ist ein Bilder-Sudoku. In jeder Reihe, in jeder Spalte und in jeder Box müssen alle vier Bilder genau einmal vorkommen. Malt oder schreibt in jedes leere Feld, was fehlt.“',
      first: 'Halten Sie das Blatt hoch und zeigen Sie eine Reihe, eine Spalte und eine Box. Suchen Sie gemeinsam ein leeres Feld, bei dem in der Reihe schon drei Bilder stehen: „Welches Bild fehlt hier noch?“ Zeigen Sie, dass man statt zu malen auch den Anfangsbuchstaben hineinschreiben darf.',
      stuck: 'Das Kind sucht eine Reihe, Spalte oder Box, in der nur noch ein Feld leer ist. Es zählt auf, welche Bilder schon da sind; das fehlende kommt in das Feld.',
    },
    '1:question-words': {
      say: '„Zu jeder Frage gibt es eine Antwort. Lest die Antwort und schaut auf die markierten Wörter. Schreibt das passende Fragewort aus dem Kasten in das Kästchen vor der Frage.“',
      first: 'Lesen Sie die Fragewörter im Kasten gemeinsam vor. Lösen Sie die erste Frage zusammen: Lesen Sie die Antwort, zeigen Sie auf das markierte Wort und fragen Sie: „Ist das eine Person, ein Ort, eine Zeit, eine Anzahl oder eine Sache?“ So finden Sie das Fragewort.',
      stuck: 'Das Kind liest nur das markierte Wort in der Antwort. Ist es eine Person, heißt das Fragewort wer; ein Ort wo; eine Zeit wann; eine Anzahl wie viele; eine Sache was.',
    },
    '1:rhyming': {
      say: '„Sagt, wie das erste Bild heißt. Kreist das Bild ein, das sich darauf reimt, und schreibt sein Wort auf die Linie.“',
      first: 'Benennen Sie zuerst alle Bilder gemeinsam, damit jedes Kind dieselben Wörter spricht. Fällt der Klasse für ein Bild ein zweiter Name ein, probieren Sie beide aus: Gemeint ist der Name, der sich reimt. Lösen Sie die erste Reihe zusammen und schreiben Sie das Reimwort an die Tafel.',
      stuck: 'Sprechen Sie mit dem Kind das erste Wort und jedes Bild der Reihe: „Klingt das am Ende gleich?“ Beim Schreiben spricht es das Wort langsam mit.',
      byType: {
        'G1-346': {
          say: '„Neben jedem Bild steht ein Wort. Überlegt euch zwei Wörter, die sich darauf reimen, und schreibt auf jede Linie eines. Auch lustige Reimwörter sind erlaubt, wenn es sie wirklich gibt.“',
          first: 'Lesen Sie das erste Wort gemeinsam und sammeln Sie an der Tafel Reimwörter dazu. Zeigen Sie: Reimwörter haben dasselbe Ende, nur der Anfang ist anders. Die Kinder schreiben für die anderen Wörter selbst.',
          stuck: 'Das Kind spricht das Ende des Wortes und probiert verschiedene Anfänge davor. Sagen Sie einen Anfangslaut vor, wenn ihm nichts einfällt. Schreibfehler stören hier nicht; das Reimen zählt.',
        },
      },
    },
    '1:shape-attributes': {
      say: '„Schaut euch jede Form an und schreibt ihren Namen auf die Linie. Die Namen stehen im Kasten.“',
      first: 'Lesen Sie die Namen im Kasten gemeinsam vor. Zeichnen Sie die Formen an die Tafel und zählen Sie die Ecken: Dreieck drei, Quadrat und Rechteck vier, Kreis keine. Beim Quadrat sind alle vier Seiten gleich lang. Lösen Sie die erste Form gemeinsam.',
      stuck: 'Das Kind zählt die Ecken der Form. Bei vier Ecken fragt es: „Sind alle Seiten gleich lang?“ Dann ist es ein Quadrat, sonst ein Rechteck. Den Namen schreibt es aus dem Kasten ab.',
    },
    '1:similar-sounds': {
      say: '„b und p, d und t, g und k klingen ähnlich. Haltet die Hand vor den Mund und sprecht jedes Bildwort deutlich. Bei p, t und k spürt ihr einen Luftstoß. Kreist den ersten Buchstaben ein.“',
      first: 'Halten Sie die Hand vor den Mund und sprechen Sie „Puppe“ und „Bus“ deutlich: Bei Puppe spürt man Luft, bei Bus kaum. Alle probieren es aus. Benennen Sie dann alle Bilder gemeinsam, damit jedes Kind dasselbe Wort spricht, und lösen Sie das erste zusammen.',
      stuck: 'Das Kind spricht das Wort mit der Hand vor dem Mund ganz deutlich. Spürt es einen Luftstoß, ist es p, t oder k. Sprechen Sie das Wort vor, wenn es unsicher ist.',
    },
    '1:skip-counting': Object.assign(skip(10, 'Zehnerschritten'), {
      byType: {
        'G1-124': skip(5, 'Fünferschritten'),
        'G1-125': skip(2, 'Zweierschritten'),
      },
    }),
    '1:syllable-vowel': {
      say: '„Jede Silbe hat einen König: einen Vokal wie a, e, i, o, u. Schaut euch das Beispiel an. Setzt dann in jedem Silbenbogen einen Punkt unter den König.“',
      first: 'Schreiben Sie das Beispielwort vom Blatt an die Tafel und schwingen Sie es mit der Klasse in Silben. Zeichnen Sie die Silbenbögen darunter und suchen Sie in jeder Silbe den Vokal. Sagen Sie: Auch ä, ö, ü und Laute wie ei oder au können König sein.',
      stuck: 'Das Kind schwingt das Wort in Silben und klatscht dazu. Dann schaut es in jeden Bogen und sucht den Buchstaben, den man lang klingen lassen kann.',
    },
    '1:tens-and-ones': {
      say: '„Eine Stange hat zehn Würfel: Sie ist ein Zehner. Zählt die Zehnerstangen. Schreibt auf, wie viele Zehner es sind, und dann die Zahl.“',
      first: 'Zeichnen Sie drei Zehnerstangen an die Tafel. Zählen Sie gemeinsam in Zehnerschritten: 10, 20, 30. Schreiben Sie: 3 Zehner sind 30. Lösen Sie die erste Aufgabe auf dem Blatt zusammen.',
      stuck: 'Das Kind tippt jede Stange an und zählt in Zehnerschritten. Die Anzahl der Stangen steht vorne in der Zahl, dahinter eine 0.',
    },
    '1:time-set-hands': {
      say: '„Unter jeder Uhr steht eine volle Stunde. Zeichnet den Stundenzeiger und den Minutenzeiger in die Uhr ein. Der große Zeiger zeigt bei vollen Stunden immer auf die 12.“',
      first: 'Zeichnen Sie eine Uhr an die Tafel und schreiben Sie 3:00 darunter. Zeichnen Sie den langen Zeiger auf die 12 und den kurzen auf die 3. Lassen Sie die Kinder sagen, welcher Zeiger welcher ist. Achten Sie darauf, dass der Stundenzeiger deutlich kürzer gezeichnet wird.',
      stuck: 'Das Kind zeichnet zuerst den langen Zeiger zur 12. Dann liest es die Zahl vor dem Doppelpunkt und zeichnet den kurzen Zeiger genau auf diese Zahl.',
    },
    '1:write-the-equation': {
      say: '„Schaut euch die Bilder in jedem Feld an. Was passiert da? Schreibt die passende Rechnung dazu.“',
      first: 'Zeigen Sie das erste Feld am hochgehaltenen Blatt. Zählen Sie gemeinsam, wie viele es am Anfang sind, und fragen Sie: „Kommt etwas dazu oder wird etwas weggenommen?“ Durchgestrichene Bilder werden weggenommen. Schreiben Sie die Rechnung mit dem Ergebnis an die Tafel.',
      stuck: 'Das Kind zählt zuerst alle Bilder, dann die, die dazukommen oder durchgestrichen sind. Es schreibt diese beiden Zahlen mit dem passenden Zeichen auf und zählt das Ergebnis am Bild nach.',
    },
    // ---- points whose script lives in texts/de-1.js: what is true of every page of the types of the week lessons ----
    '1:add-within-10-models': {
      byType: {
        'G1-110@w': {
          say: '„Jeder Dominostein hat zwei Seiten mit Punkten. Zählt beide Seiten. Schreibt dann die Summe, also wie viele Punkte es zusammen sind.“',
          first: 'Zeichnen Sie einen Dominostein an die Tafel. Zählen Sie beide Seiten gemeinsam und schreiben Sie die Plusaufgabe dazu. Zeigen Sie: Wer nicht rechnen mag, kann auch alle Punkte des Steins zählen.',
          stuck: 'Das Kind zählt alle Punkte des Steins der Reihe nach und tippt dabei jeden Punkt an. Oder es beginnt bei der größeren Seite und zählt die kleinere dazu.',
        },
      },
    },
    '1:alphabetical-order': {
      byType: {
        'G1-262@w': {
          say: '„Auf jeder Reihe liegen vier Karten mit Wörtern. Ordnet sie nach dem Abc: Nummeriert die Karten von 1 bis 4. Das Abc oben auf dem Blatt hilft euch.“',
          first: 'Sagen Sie mit der Klasse das Abc auf. Lesen Sie die vier Wörter der ersten Reihe vor und fragen Sie: „Welcher Anfangsbuchstabe kommt im Abc zuerst?“ Suchen Sie ihn im Abc oben auf dem Blatt und schreiben Sie die 1 auf diese Karte.',
          stuck: 'Das Kind kreist bei jedem Wort den ersten Buchstaben ein. Dann fährt es das Abc oben mit dem Finger entlang und nummeriert die Karten in der Reihenfolge, in der es auf ihre Buchstaben trifft.',
        },
        'G1-264@w': {
          say: '„Ordnet die Wörter nach dem Abc und schreibt die Zahlen dazu. Zwei Paare fangen mit demselben Buchstaben an: Dann entscheidet der zweite Buchstabe.“',
          first: 'Schreiben Sie zwei Wörter mit gleichem Anfang an die Tafel, zum Beispiel Bus und Ball. Fragen Sie: „Der erste Buchstabe ist gleich. Was nun?“ Vergleichen Sie den zweiten Buchstaben: a kommt vor u. Lesen Sie dann die Wörter auf dem Blatt gemeinsam vor.',
          stuck: 'Das Kind kreist bei jedem Wort den ersten Buchstaben ein. Sind zwei gleich, kreist es bei diesen beiden auch den zweiten ein und sucht ihn im Abc oben.',
        },
      },
    },
    '1:doubles-halves': {
      byType: {
        'G1-287@w': {
          say: '„Verdoppeln heißt: dieselbe Zahl noch einmal dazu. Zählt in jedem Feld die Bilder und schreibt das Doppelte auf.“',
          first: 'Malen Sie drei Kreise an die Tafel und daneben noch einmal drei. Zählen Sie gemeinsam: 3 und noch einmal 3 sind 6. Schreiben Sie 3 + 3 = 6. Lösen Sie das erste Feld auf dem Blatt zusammen.',
          stuck: 'Das Kind zählt die Bilder einer Seite, dann noch einmal genauso viele dazu. Es darf die Punkte auch zweimal malen und alle zählen.',
        },
        'G1-451@w': {
          say: '„Die Maschine Verdoppeln verdoppelt jede Zahl, die hineingeht. Die Maschine Halbieren halbiert sie. Füllt die leeren Kästchen aus. Manchmal fehlt die Zahl, die hineingeht: Dann denkt ihr rückwärts.“',
          first: 'Zeichnen Sie eine Maschine an die Tafel: Kasten mit Pfeil hinein und Pfeil heraus. Lassen Sie 4 hineingehen: „Verdoppeln, was kommt heraus?“ 8. Dann rückwärts: „Heraus kommt 10. Was ist hineingegangen?“ 5, denn 5 und 5 sind 10.',
          stuck: 'Fehlt die Zahl hinten, rechnet das Kind die Maschine. Fehlt sie vorne, macht es das Gegenteil: Bei Verdoppeln halbiert es, bei Halbieren verdoppelt es. Malen von Punkten ist erlaubt.',
        },
        'G1-271@w': {
          say: '„Auf diesem Blatt verdoppelt und halbiert ihr ohne Bilder, bis 20. Lest bei jeder Aufgabe, ob ihr verdoppeln oder halbieren sollt, und füllt die Kästchen aus.“',
          first: 'Rechnen Sie an der Tafel eine Verdopplungsaufgabe: 7 + 7 = 14. Dann eine Halbierungsaufgabe: „14 ist … plus …; welche Zahl passt zweimal hinein?“ 7 und 7. Zeigen Sie: Halbieren ist Verdoppeln rückwärts.',
          stuck: 'Beim Verdoppeln malt das Kind die Punkte zweimal und zählt alle. Beim Halbieren verteilt es die Punkte abwechselnd auf zwei Häufchen. Bekannte Verdopplungsaufgaben helfen: 5 + 5, 10 + 10.',
        },
      },
    },
    '1:fluency-within-20': {
      byType: {
        'G1-561@w': {
          say: '„Auf diesem Blatt steht immer eine kleine Aufgabe über einer großen. Rechnet zuerst die kleine Aufgabe. Sie hilft euch bei der großen Aufgabe darunter.“',
          first: 'Schreiben Sie an die Tafel 6 − 2 = 4 und darunter 16 − 2 = 14. Fragen Sie: „Was ist gleich? Was ist anders?“ Die Einer rechnet man genauso, der Zehner bleibt stehen. Lösen Sie das erste Paar auf dem Blatt gemeinsam. Auf manchen Blättern stehen Plusaufgaben; dort geht es genauso.',
          stuck: 'Das Kind deckt bei der großen Aufgabe die 1 vorne mit dem Finger ab und sieht die kleine Aufgabe. Es nimmt ihr Ergebnis und setzt die 1 wieder davor: 6 − 2 = 4, also 16 − 2 = 14.',
        },
        'G1-439@w': {
          say: '„Bei diesen Aufgaben springt ihr zuerst bis zum Zehner und dann den Rest. Der Zahlenstrahl hilft euch. Füllt die Kästchen aus.“',
          first: 'Rechnen Sie 8 + 5 an der Tafel mit einem Zahlenstrahl: Von 8 bis 10 sind es 2, also wird die 5 zerlegt in 2 und 3. Erst zur 10, dann 3 weiter: 13. Machen Sie es mit einer Minusaufgabe genauso rückwärts. Zeigen Sie dann, wo auf dem Blatt die Zwischenschritte hinkommen.',
          stuck: 'Das Kind fragt sich zuerst: „Wie viel fehlt bis zum Zehner?“ Diesen Teil nimmt es von der zweiten Zahl weg; der Rest kommt danach. Es darf die Sprünge auf dem Zahlenstrahl mit dem Finger machen.',
        },
        'G1-428@w': {
          say: '„Dieses Labyrinth ist ein Rechenweg. Die Überschrift sagt, wer wohin möchte. Am Anfang steht eine Zahl. Tretet nur auf die Steine, deren Aufgabe genau diese Zahl ergibt, und zeichnet den Weg ein.“',
          first: 'Lesen Sie die Überschrift vor und zeigen Sie am hochgehaltenen Blatt, wo der Weg beginnt und welche Zahl dort steht. Rechnen Sie zwei Steine in der Nähe gemeinsam aus und fragen Sie: „Darf man hier drauftreten?“',
          stuck: 'Das Kind rechnet jeden Stein aus, bevor es weiterzeichnet, und streicht Steine durch, die nicht die Zahl ergeben. Führt der Weg nicht weiter, geht es zum letzten richtigen Stein zurück.',
        },
        'G1-208@w': {
          say: '„Das sind Plus- und Minusaufgaben bis 20. Rechnet jede Aufgabe im Kopf und schreibt die fehlende Zahl in das Kästchen. Zuerst die, die ihr sofort wisst.“',
          first: 'Rechnen Sie die ersten beiden Aufgaben an der Tafel. Fragen Sie nach den Rechenwegen und lassen Sie jeden gelten, der stimmt: auswendig, weiterzählen, über die 10 rechnen. Machen Sie auf das Rechenzeichen aufmerksam: Plus und Minus stehen gemischt.',
          stuck: 'Finger oder gemalte Punkte sind erlaubt, auch wenn „im Kopf“ auf dem Blatt steht. Das Kind fährt zuerst das Rechenzeichen farbig nach. Bei Plus beginnt es mit der größeren Zahl.',
        },
      },
    },
    '1:make-10': {
      byType: {
        'G1-427@w': {
          say: '„Dieses Labyrinth ist ein Rechenweg. Die Überschrift sagt, wer wohin möchte. Tretet nur auf die Steine, deren Ergebnis 10 ist. Rechnet die Aufgaben aus und zeichnet den Weg ein.“',
          first: 'Lesen Sie die Überschrift vor und zeigen Sie am hochgehaltenen Blatt Anfang und Ziel. Rechnen Sie zwei Steine in der Nähe des Anfangs gemeinsam aus und fragen Sie: „Kommt 10 heraus?“ Erinnern Sie an die Zerlegungen der 10: 9 und 1, 8 und 2, 7 und 3, 6 und 4, 5 und 5.',
          stuck: 'Das Kind rechnet jeden Stein aus, bevor es weiterzeichnet, und streicht Steine durch, die nicht 10 ergeben. Führt ein Weg nicht weiter, geht es zum letzten richtigen Stein zurück.',
        },
        'K-457@w': {
          say: '„Der Kreis zeigt, wie viele Dinge es insgesamt sind: 10. Einige seht ihr. Die anderen verstecken sich unter dem Becher. Schreibt auf, wie viele sich verstecken.“',
          first: 'Legen Sie zehn Stifte auf den Tisch und decken Sie einige mit einem Becher oder Heft ab. Lassen Sie die sichtbaren zählen und fragen Sie: „Wie viele fehlen bis 10?“ Heben Sie den Becher zur Kontrolle hoch. Lösen Sie dann die erste Aufgabe auf dem Blatt zusammen.',
          stuck: 'Das Kind zählt die Dinge, die es sieht, und zählt dann mit den Fingern weiter bis 10. Die Finger, die es dazunehmen musste, sind die versteckten.',
        },
      },
    },
    '1:mazes': {
      byType: {
        'G1-420@w': {
          say: '„Das ist ein Labyrinth. Die Überschrift sagt euch, wer wohin möchte. Schaut euch zuerst das ganze Labyrinth an. Zeichnet dann den Weg ein, ohne über die Wände zu gehen.“',
          first: 'Lesen Sie die Überschrift vor und zeigen Sie am hochgehaltenen Blatt Anfang und Ziel. Sagen Sie: Zuerst sucht der Finger den Weg, dann der Stift. Wer in eine Sackgasse kommt, geht zur letzten Kreuzung zurück.',
          stuck: 'Das Kind sucht den Weg rückwärts, vom Ziel zum Anfang. Erst wenn der Finger den ganzen Weg gefunden hat, wird gezeichnet.',
        },
        'G1-421@w': {
          say: '„Dieses Labyrinth hat Gänge, die nach unten und wieder nach oben führen. Die Überschrift sagt, wer wohin möchte. Zeichnet eine Linie entlang des Weges.“',
          first: 'Lesen Sie die Überschrift vor und zeigen Sie am hochgehaltenen Blatt Anfang und Ziel. Zeigen Sie: Manchmal muss der Weg erst nach unten, bevor er nach oben zum Ziel führt. Der Finger sucht den Weg zuerst.',
          stuck: 'Das Kind sucht den Weg rückwärts, vom Ziel aus. Führt ein Gang in eine Sackgasse, markiert es ihn mit einem kleinen Kreuz und probiert den nächsten.',
        },
        'G1-422@w': {
          say: '„Viele Straßen führen zum Ziel, aber nur eine ist die kürzeste. Zeichnet den kürzesten Weg ein und schreibt auf, wie viele Straßenstücke es sind.“',
          first: 'Lesen Sie die Überschrift vor und zeigen Sie Anfang und Ziel. Zeigen Sie, was ein Straßenstück ist: die Strecke von einer Kreuzung zur nächsten. Zählen Sie gemeinsam die Stücke eines langen Umwegs; dann suchen die Kinder einen Weg mit weniger.',
          stuck: 'Das Kind probiert zwei Wege mit dem Finger und zählt bei jedem die Straßenstücke. Der Weg mit der kleineren Zahl ist kürzer. Es zeichnet nur diesen ein.',
        },
        'G1-424@w': {
          say: '„Bei diesem Labyrinth sollt ihr unterwegs alles einsammeln, was die Überschrift sagt. Es gibt eine Regel: Kein Weg darf zweimal benutzt werden. Kreuzt unten für jedes Ding, das ihr eingesammelt habt, einen Kreis an.“',
          first: 'Lesen Sie die Überschrift vor und zeigen Sie am hochgehaltenen Blatt den Anfang, das Ziel und die Dinge, die eingesammelt werden. Sagen Sie: Plant den ganzen Weg erst mit dem Finger, bevor ihr zeichnet. Der erste Weg, den man sieht, lässt oft etwas aus.',
          stuck: 'Das Kind legt den Finger nacheinander auf jedes Ding und schaut, welche Wege dorthin führen. Ist der Weg versperrt, weil es ihn schon gegangen ist, probiert es eine andere Reihenfolge.',
        },
      },
    },
    '1:number-walls': {
      byType: {
        'G1-268@w': {
          say: '„Das sind Zahlenmauern. Zwei Steine nebeneinander ergeben zusammen den Stein darüber. Diesmal fehlt unten ein Stein. Rechnet ihn von oben zurück.“',
          first: 'Zeichnen Sie eine kleine Mauer an die Tafel: oben 7, unten 4 und ein leerer Stein. Fragen Sie: „4 und wie viel sind 7?“ 3. Zeigen Sie: Man rechnet vom Stein darüber minus den Nachbarstein. Lösen Sie die erste Mauer auf dem Blatt gemeinsam.',
          stuck: 'Das Kind legt einen Finger auf den Stein über der Lücke und einen auf den Nachbarstein. Es fragt sich: „Wie viel fehlt vom Nachbarstein bis zur Zahl oben?“ Zur Probe rechnet es die Mauer wieder von unten nach oben.',
        },
      },
    },
    '1:opposites': {
      byType: {
        'G1-337@w': {
          say: '„Lest das Wort. Eines der drei Wörter darunter bedeutet das Gegenteil, eines bedeutet fast dasselbe. Kreist das Gegenteil ein, nicht das Wort mit der gleichen Bedeutung.“',
          first: 'Schreiben Sie „heiß“ an die Tafel und darunter „warm, kalt, hell“. Fragen Sie: „Was ist das Gegenteil?“ Kalt. Warm ist fast dasselbe wie heiß; das ist die Falle. Lösen Sie dann die erste Karte auf dem Blatt gemeinsam.',
          stuck: 'Lesen Sie dem Kind das Wort vor und bilden Sie einen Satz: „Der Tee ist heiß. Der Saft ist …?“ Dann liest es die drei Wörter und wählt das, das das Gegenteil sagt.',
        },
        'G1-336@w': {
          say: '„Oben stehen Wörter. Immer zwei davon sind Gegenteile, so wie groß und klein. Sucht die Paare und schreibt sie auf: ein Wort links vom Pfeil, sein Gegenteil rechts.“',
          first: 'Lesen Sie die Wörter gemeinsam vor. Suchen Sie das erste Paar zusammen und schreiben Sie die beiden Wörter an die Tafel, eines links und eines rechts von einem Pfeil. Die Kinder streichen oben jedes Wort durch, das sie aufgeschrieben haben.',
          stuck: 'Lesen Sie dem Kind ein Wort vor und bilden Sie einen Satz dazu: „Die Schnecke ist langsam, der Hase ist …?“ Dann sucht es das Gegenteil unter den Wörtern, die noch übrig sind.',
        },
      },
    },
    '1:phoneme-boxes': {
      byType: {
        'G1-312@w': {
          say: '„Sprecht das Wort zu jedem Bild ganz langsam. Schreibt von links beginnend in jedes Kästchen einen Laut. Die Kästchen, die ihr nicht braucht, bleiben leer.“',
          first: 'Benennen Sie alle Bilder gemeinsam, damit jedes Kind dasselbe Wort spricht. Machen Sie das erste Wort an der Tafel: Sprechen Sie es gedehnt und strecken Sie für jeden Laut einen Finger aus. Schreiben Sie einen Laut in jedes Kästchen. Buchstaben, die zusammen einen Laut machen, wie sch, ch, ei oder au, kommen zusammen in ein Kästchen; ebenso doppelte Buchstaben wie ll, mm oder ck.',
          stuck: 'Sprechen Sie das Wort mit dem Kind langsam und gedehnt. Für jeden Laut tippt es ein Kästchen an, von links. Leere Kästchen am Ende sind richtig.',
        },
      },
    },
    '1:read-and-follow': {
      byType: {
        'G1-242@w': {
          say: '„Jetzt wird gelesen. Jeder Satz sagt euch, welche Bilder ihr anmalen sollt, wie viele und in welcher Farbe. Lest genau und malt nur das an, was im Satz steht.“',
          first: 'Vergewissern Sie sich, dass alle die Farben haben, die oben auf dem Blatt stehen. Lesen Sie den ersten Satz gemeinsam. Fragen Sie: „Welche Bilder? Wie viele? Welche Farbe?“ Malen Sie gemeinsam an. Die anderen Sätze lesen die Kinder allein.',
          stuck: 'Das Kind liest den Satz laut und unterstreicht die Zahl und die Farbe. Auf dem Blatt sind auch andere Bilder; angemalt werden nur die, die der Satz nennt, und nur so viele, wie er sagt.',
        },
        'G1-252@w': {
          say: '„Sechs Sätze und sechs Farben. Lest jeden Satz ganz genau: Er sagt, welche Bilder, wie viele und in welcher Farbe. Malt nur an, was der Satz sagt.“',
          first: 'Vergewissern Sie sich, dass alle die sechs Farben haben, die oben auf dem Blatt stehen. Lesen Sie den ersten Satz gemeinsam und fragen Sie: „Welche Bilder? Wie viele? Welche Farbe?“ Malen Sie zusammen an.',
          stuck: 'Das Kind liest den Satz laut und unterstreicht die Zahl und die Farbe. Es hakt jeden Satz ab, den es erledigt hat. Von manchen Bildern gibt es mehr, als der Satz verlangt; dann malt es nur so viele an, wie dort steht.',
        },
      },
    },
    '1:spell-picture-words': {
      byType: {
        'G1-259@w': {
          say: '„Oben im Wortspeicher stehen Wörter. Wählt für jedes Bild das passende Wort und schreibt es auf die Linie.“',
          first: 'Lesen Sie die Wörter im Wortspeicher gemeinsam. Benennen Sie dann die Bilder. Machen Sie das erste Bild zusammen: „Was ist das? Welches Wort passt?“ Schreiben Sie es an die Tafel. Die Kinder streichen jedes Wort durch, das sie verwendet haben.',
          stuck: 'Das Kind spricht den Namen des Bildes langsam und sucht im Wortspeicher ein Wort mit demselben Anfang. Beim Abschreiben schaut es nach jedem Buchstaben noch einmal hin.',
        },
        'G1-301@w': {
          say: '„Sucht zu jedem Bild das Wort im Wortspeicher. Schreibt es in die Kästchen: in jedes Kästchen einen Buchstaben.“',
          first: 'Lesen Sie die Wörter im Wortspeicher gemeinsam und benennen Sie die Bilder. Machen Sie das erste Bild zusammen und zählen Sie die Kästchen: So viele Buchstaben hat das Wort. Schreiben Sie es an die Tafel.',
          stuck: 'Das Kind zählt die Kästchen und sucht ein Wort im Wortspeicher, das so viele Buchstaben hat und zum Bild passt. Jedes verwendete Wort streicht es durch.',
        },
      },
    },
    '1:time-read': {
      byType: {
        'G1-148@w': {
          say: '„Alle Uhren auf diesem Blatt zeigen eine volle Stunde: Der große Zeiger steht oben auf der 12. Der kleine Zeiger zeigt, wie viel Uhr es ist. Lest jede Uhr ab und kreist die passende Uhrzeit ein.“',
          first: 'Zeichnen Sie eine Uhr an die Tafel, den großen Zeiger auf der 12, den kleinen auf einer Zahl. Fragen Sie: „Auf welche Zahl zeigt der kleine Zeiger?“ So viel Uhr ist es; geschrieben wird die Zahl, ein Doppelpunkt und 00. Die erste Uhr auf dem Blatt lesen alle gemeinsam ab.',
          stuck: 'Das Kind legt den Finger auf den kleinen Zeiger und liest die Zahl, auf die er zeigt. Diese Zahl steht vor dem Doppelpunkt. Eine Uhrzeit mit :30 ist eine halbe Stunde; sie passt nicht, wenn der große Zeiger auf der 12 steht.',
        },
      },
    },
  },
};
