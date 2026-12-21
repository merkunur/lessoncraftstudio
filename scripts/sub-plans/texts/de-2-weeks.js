'use strict';
/**
 * Guest teacher scripts, language de, teaching points of grade 2: the German week lessons (Stage F-5,
 * lists/build-de-weeks.js). New points get their whole script; points whose script lives in texts/de-2.js get a week
 * script for each type the week lessons use ('<type>@w'): what is true of EVERY page of the type, because a week lesson
 * hands out a different page than the 18 lessons (no answers of one page, no picture only some pages show). Written
 * from the printed text of the pages. Merged into frontend/content/sub-plans/scripts/de.json by
 * scripts/sub-plans/apply-texts.js.
 */
const skip = (n, word) => ({
  say: '„Auf diesem Blatt zählt ihr in ' + word + ': immer ' + n + ' weiter. In jeder Reihe fehlen Zahlen. Zählt weiter und schreibt die fehlenden Zahlen auf. Nicht jede Reihe beginnt bei ' + n + '.“',
  first: 'Zählen Sie mit der Klasse laut in ' + word + ' bis ' + (n * 10) + '; das ist die ' + n + 'er-Reihe aus dem Einmaleins. Lösen Sie die erste Reihe an der Tafel: Lesen Sie die gedruckten Zahlen und fragen Sie: „Wie weit ist es von einer Zahl zur nächsten?“ Rechnen Sie von der Zahl vor der Lücke ' + n + ' weiter.',
  stuck: 'Das Kind rechnet von der Zahl vor der Lücke ' + n + ' weiter und prüft: Die nächste gedruckte Zahl muss wieder ' + n + ' mehr sein. Wer die Reihe noch nicht sicher kann, schreibt sie sich zuerst an den Blattrand.',
});

module.exports = {
  loc: 'de',
  points: {
    // ---- new points: the whole script ----
    '2:2d-attributes': {
      say: '„Jede Form hat Seiten, also gerade Kanten. Zählt die Seiten jeder Form und verbindet die Form mit der Zahl ihrer Seiten.“',
      first: 'Zeichnen Sie ein Dreieck und ein Sechseck an die Tafel. Zählen Sie die Seiten gemeinsam und machen Sie an jeder gezählten Seite einen kleinen Strich. Sagen Sie: Gedrehte oder schiefe Formen haben genauso viele Seiten. Lösen Sie die erste Form auf dem Blatt zusammen.',
      stuck: 'Das Kind setzt den Finger auf eine Ecke und fährt die Form einmal ganz herum. An jeder Seite macht es einen kleinen Strich und zählt die Striche am Ende.',
    },
    '2:arrays': {
      say: '„Die Dinge liegen in Reihen und Spalten. Zählt, wie viele Reihen es sind und wie viele in einer Reihe liegen. Vervollständigt dann die Malaufgabe.“',
      first: 'Malen Sie an die Tafel 3 Reihen mit je 4 Punkten. Zeigen Sie: Reihen gehen quer, Spalten gehen hinunter. Fragen Sie: „Wie viele Reihen? Wie viele in jeder Reihe?“ Schreiben Sie 3 · 4 = 12 und zählen Sie zur Probe in Viererschritten.',
      stuck: 'Das Kind fährt mit dem Finger jede Reihe entlang und zählt die Reihen. Dann zählt es die Dinge in einer einzigen Reihe. Das Ergebnis darf es in Schritten zählen oder alle Dinge einzeln zählen.',
    },
    '2:bar-graphs': {
      say: '„Das Diagramm zeigt, wie viele es von jeder Sorte gibt. Lest das Diagramm genau ab. Löst dann die beiden Aufgaben unten mit den Zahlen aus dem Diagramm.“',
      first: 'Halten Sie das Blatt hoch und zeigen Sie eine Säule. Fahren Sie mit dem Finger von ihrem oberen Ende waagerecht zur Zahlenleiste und lesen Sie die Zahl ab. Lesen Sie dann die erste Aufgabe unten vor und fragen Sie: „Welche Säulen brauchen wir dafür? Plus oder minus?“',
      stuck: 'Das Kind legt ein Lineal waagerecht an das obere Ende der Säule und liest die Zahl an der Leiste ab. Es schreibt die Zahl klein über jede Säule, bevor es rechnet.',
    },
    '2:bundle-ten-ones': {
      say: '„Zählt die Blöcke. Zehn Einer sind ein Zehner, und zehn Zehner sind ein Hunderter. Manchmal liegen mehr als neun von einer Sorte da: Dann bündelt ihr. Schreibt die Zahl.“',
      first: 'Zeichnen Sie an die Tafel 2 Zehnerstangen und 13 einzelne Würfel. Fragen Sie: „Was machen wir mit 13 Einern?“ Zehn davon werden ein Zehner: Es sind dann 3 Zehner und 3 Einer, also 33. Lösen Sie die erste Aufgabe auf dem Blatt gemeinsam.',
      stuck: 'Das Kind kreist zehn Einer ein und zählt sie als einen Zehner, ebenso zehn Zehner als einen Hunderter. Dann schreibt es Hunderter, Zehner und Einer in die richtige Stelle der Zahl.',
    },
    '2:calendar': {
      say: '„Oben seht ihr ein Kalenderblatt für einen Monat. Schaut es euch genau an und beantwortet damit alle Fragen.“',
      first: 'Zeigen Sie am hochgehaltenen Blatt den Monat und die Wochentage oben in der Kopfzeile: Mo, Di, Mi, Do, Fr, Sa, So. Lesen Sie die erste Frage vor und suchen Sie die Antwort gemeinsam: Finger auf das Datum, dann hinauf zum Wochentag.',
      stuck: 'Das Kind sucht das Datum im Kalender und fährt mit dem Finger in seiner Spalte nach oben bis zum Wochentag. Bei „Wie viele …?“ zählt es die Felder in einer Spalte von oben nach unten.',
    },
    '2:cloze-context': {
      say: '„Lest die ganze Geschichte. In manchen Sätzen fehlen Wörter. Die Bilder zeigen die fehlenden Wörter. Schreibt jedes Wort in sein Kästchen.“',
      first: 'Lesen Sie die Wörter im Kasten gemeinsam. Lesen Sie dann den ersten Satz mit Lücke vor und sagen Sie an der Lücke „hm“. Fragen Sie: „Welches Bild passt? Welches Wort gehört dazu?“ Achten Sie auf den Begleiter vor der Lücke: der, die oder das muss zum Wort passen.',
      stuck: 'Das Kind liest den Satz mit jedem Wort, das zum Bild passen könnte, und hört, was richtig klingt. Der Begleiter vor der Lücke hilft: Nach „die“ kommt kein Wort, zu dem man „der“ sagt.',
    },
    '2:compare-lengths': {
      say: '„Messt beide Gegenstände in jeder Aufgabe. Schreibt auf, um wie viele Einheiten einer länger ist als der andere.“',
      first: 'Zeichnen Sie zwei Streifen an die Tafel, einen mit 7 und einen mit 4 Kästchen. Messen Sie beide gemeinsam und fragen Sie: „Um wie viel ist der eine länger?“ Zeigen Sie es auf zwei Wegen: das Stück, das übersteht, abzählen oder 7 − 4 rechnen.',
      stuck: 'Das Kind schreibt die Länge jedes Gegenstands klein daneben. Dann rechnet es die größere Zahl minus die kleinere oder zählt von der kleineren bis zur größeren weiter.',
    },
    '2:copy-correctly': {
      say: '„Heute schreibt ihr richtig ab, in fünf Schritten: lesen, merken, abdecken, aufschreiben, vergleichen. Findet ihr einen Fehler, streicht ihr das Wort durch und schreibt es richtig daneben. Hakt jede Wortgruppe ab, die ohne Fehler ist.“',
      first: 'Schreiben Sie die fünf Schritte an die Tafel. Machen Sie die erste Wortgruppe vor: laut lesen, Augen zu und merken, die Vorlage abdecken oder das Blatt an der Linie knicken, aufschreiben, dann aufdecken und Buchstabe für Buchstabe vergleichen. Am Ende zählen die Kinder ihre Haken.',
      stuck: 'Das Kind merkt sich eine kürzere Wortgruppe, notfalls nur ein Wort. Beim Vergleichen zeigt es mit dem Finger Buchstabe für Buchstabe auf Vorlage und eigenes Wort. Ein gefundener Fehler ist ein Erfolg, kein Misserfolg.',
    },
    '2:derive-to-spell': {
      say: '„Ä oder e? Äu oder eu? Wenn ihr ein verwandtes Wort mit a oder au findet, schreibt ihr ä oder äu. Das nennt man Ableiten. Bearbeitet die Bilder oben und dann die Wörter unten.“',
      first: 'Schreiben Sie „Bäume“ an die Tafel und fragen Sie: „Welches verwandte Wort kennt ihr?“ Baum, mit au, also schreibt man Bäume mit äu. Machen Sie dasselbe mit „Äste“ und „Ast“. Sagen Sie: Findet man kein verwandtes Wort mit a oder au, schreibt man meistens e oder eu.',
      stuck: 'Das Kind sucht zum Wort die Einzahl oder ein Wort aus derselben Familie: Häuser kommt von Haus, Hände von Hand. Hört es darin a oder au, schreibt es ä oder äu.',
    },
    '2:digraphs': {
      say: '„Die Überschrift nennt eine Buchstabengruppe. Lest die Sätze, kreist jedes Mal diese Buchstabengruppe ein und schreibt in das Kästchen, wie oft sie im Satz vorkommt.“',
      first: 'Lesen Sie die Überschrift vor und schreiben Sie die Buchstabengruppe groß an die Tafel. Lesen Sie den ersten Satz gemeinsam und suchen Sie jedes Vorkommen, auch mitten im Wort und am Wortanfang, wo sie großgeschrieben sein kann.',
      stuck: 'Das Kind geht Wort für Wort mit dem Finger durch den Satz und schaut in jedes Wort hinein. Jede Gruppe, die es einkreist, zählt es gleich mit.',
    },
    '2:equal-shares-shapes': {
      say: '„Jede Form ist in Teile geteilt. Malt in jeder Form genau eine Hälfte an.“',
      first: 'Zeichnen Sie ein Rechteck an die Tafel und teilen Sie es in zwei gleiche Teile. Fragen Sie: „Was ist eine Hälfte?“ Eines von zwei gleich großen Teilen. Malen Sie eine Hälfte an. Zeigen Sie: Bei vier Teilen sind zwei Teile zusammen die Hälfte.',
      stuck: 'Das Kind zählt die Teile der Form. Sind es zwei, malt es einen an. Sind es mehr, malt es die Hälfte davon an. Zur Probe vergleicht es: Ist angemalt und nicht angemalt gleich groß?',
    },
    '2:expanded-form-digit-value': {
      say: '„Bei diesen Aufgaben setzt ihr Zahlen aus Hundertern, Zehnern und Einern zusammen oder zerlegt eine Zahl in diese Teile. Schreibt die Zahlen in die Kästchen.“',
      first: 'Schreiben Sie 400 + 70 + 9 an die Tafel und fragen Sie: „Welche Zahl ist das?“ 479. Dann umgekehrt: 352 ist 300 + 50 + 2. Zeigen Sie mit einer Stellenwerttafel, wohin jede Ziffer gehört. Achten Sie auf Zahlen mit einer 0 in der Mitte.',
      stuck: 'Das Kind schreibt über die Zahl H, Z und E. Beim Zerlegen schreibt es zu jeder Ziffer so viele Nullen, wie Stellen danach kommen. Beim Zusammensetzen setzt es jede Ziffer an ihre Stelle.',
    },
    '2:flat-or-solid': {
      say: '„Manche Formen sind flach, wie auf ein Blatt gemalt. Andere sind Körper, die man in die Hand nehmen kann. Verbindet jede Form mit ihrer Kiste: flache Formen links, Körper rechts.“',
      first: 'Halten Sie ein Blatt Papier und einen Radiergummi oder eine Schachtel hoch: Das Blatt ist flach, die Schachtel ist ein Körper. Zeigen Sie auf dem Blatt ein Quadrat und einen Würfel und fragen Sie, was flach ist. Lösen Sie die erste Form gemeinsam.',
      stuck: 'Fragen Sie: „Könntest du das in die Hand nehmen und drehen?“ Dann ist es ein Körper. Körper erkennt man auf dem Bild oft an Schatten oder an Linien nach hinten.',
    },
    '2:friendly-letter': {
      say: '„Lest den Musterbrief. Er hat Ort und Datum, eine Anrede, den Brieftext und einen Gruß. Schreibt auf der zweiten Seite einen eigenen Brief. Die Satzanfänge helfen euch. Schreibt zum Schluss die Adresse auf den Umschlag.“',
      first: 'Lesen Sie den Musterbrief laut vor und zeigen Sie seine Teile: oben Ort und Datum, dann die Anrede mit Komma, der Brieftext, der Gruß und der Name. Fragen Sie, wem die Kinder schreiben möchten. Sammeln Sie an der Tafel zwei oder drei Dinge, die man erzählen kann.',
      stuck: 'Das Kind wählt einen Menschen, dem es schreiben möchte, und erzählt Ihnen zuerst mündlich, was im Brief stehen soll. Dann schreibt es Satz für Satz mit den Satzanfängen. Für die Adresse darf es eine ausgedachte nehmen.',
    },
    '2:lengthen-to-spell': {
      say: '„Am Wortende hört man d und t, b und p, g und k fast gleich. Macht jedes Wort länger und sprecht es in Silben: Dann hört ihr es. Schreibt den Buchstaben in die Lücke und das lange Wort auf die Linie.“',
      first: 'Schreiben Sie „Hun?“ an die Tafel. Sprechen Sie: „Ein Hund, zwei Hun-de.“ Im langen Wort hört man das d deutlich. Zeigen Sie die Wege zum Verlängern: die Mehrzahl bilden, bei Verben „wir …“, bei Adjektiven ein Nomen dahinter.',
      stuck: 'Das Kind bildet die Mehrzahl oder setzt „wir“ davor und schwingt das lange Wort in Silben. Am Anfang der zweiten Silbe hört es den Buchstaben deutlich.',
    },
    '2:line-plots': {
      say: '„In diesem X-Diagramm steht über jeder Zahl eine Säule aus Kreuzen. Zählt die Kreuze über jeder Zahl und schreibt auf, wie viele es sind.“',
      first: 'Halten Sie das Blatt hoch und zeigen Sie eine Zahl unten und die Kreuze darüber. Zählen Sie die erste Säule gemeinsam von unten nach oben. Zeigen Sie unten, wo die Anzahl hinkommt.',
      stuck: 'Das Kind legt den Finger auf die Zahl unten und zählt die Kreuze darüber von unten nach oben. Es tippt jedes Kreuz an, damit es keines doppelt zählt.',
    },
    '2:measure-with-ruler': {
      say: '„Neben jedem Ding liegt ein Lineal. Alles beginnt bei 0. Lest am Lineal ab, wo das Ding aufhört, und schreibt die Länge in Einheiten auf.“',
      first: 'Halten Sie ein Lineal hoch und zeigen Sie die 0: Dort beginnt das Messen, nicht am Rand des Lineals. Zeigen Sie am Blatt das erste Ding und fahren Sie von seinem Ende senkrecht hinunter zum Lineal. Die Zahl dort ist die Länge.',
      stuck: 'Das Kind legt ein Lineal oder eine Papierkante senkrecht an das Ende des Dings und liest die Zahl ab. Liegt das Ende zwischen zwei Zahlen, nimmt es die Zahl, die näher ist.',
    },
    '2:number-line-not-from-zero': {
      say: '„Dieser Zahlenstrahl beginnt nicht bei 0. Lest, mit welcher Zahl er anfängt. Zählt von der nächsten beschrifteten Zahl aus weiter und schreibt auf, wohin jeder Pfeil zeigt.“',
      first: 'Zeichnen Sie einen Zahlenstrahl an die Tafel, der nicht bei 0 beginnt, und beschriften Sie nur einige Striche, so wie auf dem Blatt. Fragen Sie: „Wie groß ist ein Schritt von Strich zu Strich?“ Zählen Sie dann von der nächsten beschrifteten Zahl bis zum Pfeil.',
      stuck: 'Das Kind sucht die beschriftete Zahl, die dem Pfeil am nächsten ist, und zählt Strich für Strich weiter. Vorher prüft es zwischen zwei beschrifteten Zahlen, ob ein Strich eins oder mehr bedeutet.',
      byType: {
        'G2-395': {
          say: '„Auf diesen Zahlenstrahlen stehen nur wenige Zahlen. Findet heraus, wie groß ein Schritt von Strich zu Strich ist. Schreibt dann die fehlenden Zahlen in die Kästchen.“',
          first: 'Zeichnen Sie einen Zahlenstrahl an die Tafel mit zwei beschrifteten Zahlen und Strichen dazwischen. Fragen Sie: „Wie viele Schritte liegen zwischen den beiden Zahlen? Wie weit ist es von der einen Zahl zur anderen?“ Teilen Sie den Abstand durch die Schritte und beschriften Sie die Striche gemeinsam.',
          stuck: 'Das Kind sucht zwei beschriftete Zahlen und zählt die Schritte dazwischen. Dann probiert es eine Schrittweite aus: Passt sie genau, kommt es mit den Schritten auf die zweite Zahl.',
        },
      },
    },
    '2:odd-even': {
      say: '„Kreist jede ungerade Zahl ein. Ob eine Zahl gerade oder ungerade ist, verrät euch ihre letzte Ziffer.“',
      first: 'Schreiben Sie an die Tafel: gerade Einer 0, 2, 4, 6, 8; ungerade Einer 1, 3, 5, 7, 9. Schreiben Sie dann 47 und 62 dazu und fragen Sie: „Auf welche Ziffer müssen wir schauen?“ Nur auf die letzte. Lösen Sie die ersten Zahlen auf dem Blatt gemeinsam.',
      stuck: 'Das Kind deckt alle Ziffern bis auf die letzte ab. Ist sie 1, 3, 5, 7 oder 9, kreist es die Zahl ein. Die Liste an der Tafel hilft.',
    },
    '2:poem-parts': {
      say: '„Lest das Gedicht. Ein Gedicht hat Strophen, jede Strophe hat Verse, und am Ende der Verse stehen oft Reime. Schreibt vor jeden Vers seine Nummer. Malt die Reimwörter in der gleichen Farbe an. Beantwortet dann die Fragen.“',
      first: 'Lesen Sie das Gedicht einmal laut vor. Zeigen Sie: Eine Zeile des Gedichts ist ein Vers, ein Block von Versen ist eine Strophe. Nummerieren Sie die ersten beiden Verse gemeinsam und suchen Sie das erste Reimpaar: die Wörter am Ende der Verse, die gleich klingen.',
      stuck: 'Das Kind liest jeweils nur das letzte Wort jedes Verses laut. Zwei Wörter, die am Ende gleich klingen, malt es in einer Farbe an. Bei den Fragen lesen Sie die Frage mit ihm.',
    },
    '2:polite-requests': {
      say: '„Zu jedem Bild gibt es zwei Sätze: eine höfliche Bitte und einen Befehl. Lest beide. Malt neben die höfliche Bitte ein freundliches Gesicht und neben den Befehl ein ärgerliches Gesicht. Schreibt unten eine Bitte ab.“',
      first: 'Sagen Sie zwei Sätze vor, einmal „Gib mir die Schere!“ und einmal „Gibst du mir bitte die Schere?“ Fragen Sie: „Wie fühlt sich das an, wenn jemand so mit euch spricht?“ Sammeln Sie, was eine Bitte höflich macht: bitte, eine Frage, ein freundlicher Ton. Lösen Sie das erste Bild gemeinsam.',
      stuck: 'Lesen Sie dem Kind beide Sätze einmal freundlich und einmal streng vor. Fragen Sie: „Bei welchem würdest du gern helfen?“ Wörter wie „bitte“ und eine Frage statt eines Befehls zeigen die höfliche Bitte.',
    },
    '2:prefixes': {
      say: '„Vorsilben stehen vor einem Verb und verändern seine Bedeutung. Oben im Schlüssel steht, was jede Vorsilbe bedeutet. Lest, was jedes neue Wort bedeutet, sucht die passende Vorsilbe im Schlüssel und schreibt sie in das leere Stück.“',
      first: 'Lesen Sie den Schlüssel oben gemeinsam: jede Vorsilbe und ihre Bedeutung. Lösen Sie die erste Aufgabe an der Tafel: Lesen Sie die Bedeutung, suchen Sie die Vorsilbe, setzen Sie sie vor das Verb und lesen Sie das neue Wort laut.',
      stuck: 'Das Kind liest die Bedeutung und sucht darin ein Wort aus dem Schlüssel. Dann probiert es jede Vorsilbe vor dem Verb aus und hört, welches neue Wort genau das bedeutet.',
    },
    '2:retell-with-starters': {
      say: '„Die Bilder erzählen eine Geschichte. Schreibt zu jedem Bild auf die Linien, was passiert. Fangt mit dem Wort an, das schon auf der ersten Linie steht. Die Worthilfen oben helfen euch.“',
      first: 'Sehen Sie sich die Bilder gemeinsam an und lassen Sie die Geschichte mündlich erzählen, Bild für Bild. Lesen Sie die Worthilfen oben vor. Formulieren Sie den Satz zum ersten Bild gemeinsam mit dem Wort, das auf der Linie steht, und schreiben Sie ihn an die Tafel.',
      stuck: 'Das Kind erzählt Ihnen zuerst mündlich, was auf dem Bild passiert. Dann schreibt es genau diesen Satz auf und beginnt mit dem vorgegebenen Wort. Ein Satz pro Bild reicht.',
    },
    '2:scaled-pictograph': {
      say: '„Achtung: In diesem Bilddiagramm zählt jedes Bild doppelt, es steht für 2. Schreibt für jede Reihe die echte Anzahl auf.“',
      first: 'Zeigen Sie am hochgehaltenen Blatt die Erklärung, dass ein Bild für 2 steht. Zählen Sie die erste Reihe gemeinsam in Zweierschritten: 2, 4, 6. Wenn es halbe Bilder gibt, steht ein halbes Bild für 1.',
      stuck: 'Das Kind tippt jedes Bild an und zählt dabei in Zweierschritten. Wer sich unsicher ist, schreibt unter jedes Bild eine 2 und rechnet zusammen.',
    },
    '2:sentence-types': {
      say: '„Es gibt Aussagesätze, Fragesätze und Ausrufesätze. Lest jeden Satz laut mit der passenden Satzmelodie. Schreibt dann einen Punkt, ein Fragezeichen oder ein Ausrufezeichen in das Kästchen am Ende.“',
      first: 'Lesen Sie die Erklärung oben auf dem Blatt vor. Sprechen Sie drei Sätze vor: „Ich male ein Bild.“ „Malst du ein Bild?“ „Mal doch endlich!“ Die Kinder sagen, welches Zeichen jeweils passt. Achten Sie auf die Stimme: Bei der Frage geht sie oft am Ende hoch. Lösen Sie den ersten Satz gemeinsam.',
      stuck: 'Das Kind liest den Satz laut. Beginnt er mit einem Fragewort oder dem Verb, ist er oft eine Frage. Wird er gerufen oder ist er eine Aufforderung, bekommt er ein Ausrufezeichen. Sonst steht ein Punkt.',
    },
    '2:spelling-talk': {
      say: '„Bei jedem Wort ist eine Stelle farbig. Überlegt, welche Strategie euch hilft, diese Stelle richtig zu schreiben: mitsprechen, verlängern, ableiten oder merken. Kreist sie ein und schreibt in die Sprechblase, wie ihr die Schreibung erklärt. Besprecht eure Lösungen danach zu zweit.“',
      first: 'Lesen Sie die vier Strategien oben gemeinsam und sagen Sie zu jeder ein Beispiel: mitsprechen bei Ma-ma, verlängern bei Hund – Hunde, ableiten bei Bäume – Baum, merken bei Vogel. Lösen Sie das erste Wort zusammen und formulieren Sie den Satz für die Sprechblase.',
      stuck: 'Fragen Sie das Kind der Reihe nach: „Hört man es beim deutlichen Sprechen? Hilft ein längeres Wort? Gibt es ein verwandtes Wort mit a oder au?“ Wenn nichts davon hilft, ist es ein Merkwort.',
    },
    '2:two-step-word-problems': {
      say: '„Lest jede Sachaufgabe genau. Wenn die Frage fehlt, schreibt eine passende Frage auf. Schreibt dann die Rechnung und die Antwort auf.“',
      first: 'Lesen Sie die erste Aufgabe gemeinsam. Fragen Sie: „Was wissen wir? Was wollen wir wissen? Wird es mehr oder weniger?“ Schreiben Sie Frage, Rechnung und Antwortsatz an die Tafel. Bei einer Aufgabe ohne Frage überlegen Sie gemeinsam, was man fragen könnte.',
      stuck: 'Lesen Sie die Aufgabe mit dem Kind Satz für Satz und unterstreichen Sie die Zahlen. Fragen Sie: „Kommt etwas dazu oder geht etwas weg?“ Ein kleines Bild oder ein Rechenstrich darf helfen.',
      byType: {
        'G2-510': {
          say: '„Bei diesen Aufgaben fehlt die Zahl vom Anfang. Lest jede Aufgabe. Tragt in das Streifenmodell die beiden Zahlen ein, die ihr kennt, und ein Fragezeichen für die gesuchte Zahl. Schreibt eine Rechnung und dann die Antwort in das Kästchen.“',
          first: 'Lesen Sie die erste Aufgabe gemeinsam und zeichnen Sie das Streifenmodell an die Tafel. Fragen Sie: „Welche Zahl ist das Ganze? Welche ist ein Teil? Was fehlt?“ Tragen Sie die Zahlen und das Fragezeichen ein. Dann überlegen Sie, mit welcher Rechnung man das Fragezeichen findet.',
          stuck: 'Das Kind erzählt die Geschichte mit eigenen Worten nach. Dann fragt es: „Ist am Anfang mehr gewesen oder weniger als jetzt?“ Kam etwas dazu, rechnet es zurück mit Minus; ging etwas weg, mit Plus. Zur Probe rechnet es die Geschichte vorwärts.',
        },
        'G2-511': {
          say: '„Jede Geschichte hat zwei Schritte. Lest sie genau. Rechnet zuerst den ersten Schritt, dann mit dem Ergebnis den zweiten. Schreibt die Zahlen in die Kästchen.“',
          first: 'Lesen Sie die erste Geschichte gemeinsam und zeigen Sie die beiden Rechnungen darunter. Rechnen Sie den ersten Schritt an der Tafel und zeigen Sie, dass sein Ergebnis die erste Zahl der zweiten Rechnung ist.',
          stuck: 'Das Kind liest die Geschichte bis zum ersten Punkt und rechnet nur diesen Schritt. Das Ergebnis schreibt es auch vorne in die zweite Rechnung. Dann liest es weiter und rechnet den zweiten Schritt.',
        },
      },
    },
    '2:verb-forms': {
      say: '„Lest den Satz. Darunter stehen drei Formen eines Verbs. Kreist die Form ein, die zu der Person im Satz passt.“',
      first: 'Schreiben Sie an die Tafel: ich male, du malst, er malt, wir malen, ihr malt, sie malen. Lesen Sie den ersten Satz auf dem Blatt vor, setzen Sie jede der drei Formen ein und fragen Sie, was richtig klingt. Zeigen Sie: Das Wort vor der Lücke sagt, welche Form passt.',
      stuck: 'Das Kind sucht im Satz, wer etwas tut: ich, du, ein Name, ihr? Dann liest es den Satz mit jeder Form laut. Die Tabelle an der Tafel hilft.',
    },
    '2:voice-and-effect': {
      say: '„Wie man einen Satz spricht, verändert, was er sagt. Lest jeden Satz. Überlegt, wie ihr ihn sprecht: fröhlich, traurig oder ängstlich, laut oder leise, schnell oder langsam. Kreist die passenden Zeichen ein und sprecht den Satz dann so vor.“',
      first: 'Sprechen Sie einen Satz zweimal: einmal fröhlich und laut, einmal leise und ängstlich. Die Klasse sagt, wie Sie geklungen haben. Lesen Sie den ersten Satz auf dem Blatt vor und lassen Sie zwei Kinder ihn so sprechen, wie es passt.',
      stuck: 'Lesen Sie dem Kind den Satz vor und fragen Sie: „Wer könnte das sagen, und wann? Wie fühlt sich die Person?“ Das Satzzeichen am Ende verrät oft etwas.',
    },
    // ---- points whose script lives in texts/de-2.js: what is true of every page of the types of the week lessons ----
    '2:add-sub-within-100-practice': {
      byType: {
        'G2-313@w': {
          say: '„Das sind Zahlenmauern bis 100. Zwei Steine nebeneinander ergeben zusammen den Stein darüber. Rechnet Reihe für Reihe bis zum Deckstein hinauf.“',
          first: 'Zeichnen Sie die erste Mauer an die Tafel. Rechnen Sie die zweite Reihe gemeinsam aus und erinnern Sie daran, bei größeren Zahlen erst die Zehner und dann die Einer zu rechnen. Danach bauen die Kinder allein weiter.',
          stuck: 'Legen Sie zwei Finger auf die beiden Steine unter dem leeren Stein; das Kind rechnet nur diese beiden zusammen, gern auf einem Schmierzettel. Ein Fehler unten macht alle Steine darüber falsch, deshalb prüft es von unten nach oben.',
        },
        'G2-393@w': {
          say: '„Dieses Labyrinth ist ein Rechenweg. Ihr beginnt mit der Zahl am Anfang. Auf jedem Schild steht eine Rechnung wie plus 10 oder minus 2: Schreibt die neue Zahl in das Kästchen des Schildes. Findet den Weg, der bei der Zahl am Ziel endet.“',
          first: 'Lesen Sie die Überschrift vor und zeigen Sie die Zahl am Anfang und die Zahl am Ziel. Rechnen Sie das erste Schild gemeinsam und schreiben Sie die neue Zahl hinein. Sagen Sie: An einer Gabelung probiert man beide Wege aus; nur ein Weg kommt genau bei der Zielzahl an.',
          stuck: 'Das Kind rechnet ein Schild nach dem anderen und schreibt jede neue Zahl sofort hinein. Kommt es am Ende nicht auf die Zielzahl, geht es zur letzten Gabelung zurück und probiert den anderen Weg.',
        },
      },
    },
    '2:equal-groups-times': {
      byType: {
        'G2-210@w': {
          say: '„In jedem Feld seht ihr gleich große Gruppen. Zählt, wie viele Gruppen es sind und wie viele in einer Gruppe sind. Vervollständigt die Malaufgabe.“',
          first: 'Malen Sie an die Tafel 3 Kreise mit je 4 Punkten. Fragen Sie: „Wie viele Gruppen? Wie viele in jeder Gruppe?“ Schreiben Sie 4 + 4 + 4 = 12 und daneben 3 · 4 = 12. Sagen Sie: Die erste Zahl sagt, wie oft, die zweite, wie viele in einer Gruppe.',
          stuck: 'Das Kind tippt jede Gruppe an und zählt in Schritten weiter. Alle Dinge einzeln zu zählen ist als Kontrolle erlaubt.',
        },
      },
    },
    '2:grid-coordinates': {
      byType: {
        'G2-303@w': {
          say: '„In diesem Gitter versteckt sich ein Bild. Jedes Feld hat einen Namen aus einem Buchstaben und einer Zahl, so wie B2. Die Listen unten sagen euch, welche Felder ihr in welcher Farbe anmalen sollt.“',
          first: 'Vergewissern Sie sich, dass alle die Farben haben, die in den Listen stehen. Zeigen Sie, wie man ein Feld findet: ein Finger auf den Buchstaben oben, einer auf die Zahl an der Seite, und beide wandern, bis sie sich treffen. Malen Sie das erste Feld gemeinsam an. Jedes erledigte Feld wird in der Liste durchgestrichen.',
          stuck: 'Das Kind spricht den Feldnamen laut, sucht zuerst die Spalte des Buchstabens und rutscht dann mit dem Finger hinunter bis zur Zeile der Zahl. Ein falsch angemaltes Feld fällt im Bild auf; dann prüft es den Feldnamen noch einmal.',
        },
      },
    },
    '2:hundred-more-less': {
      byType: {
        'G2-226@w': {
          say: '„In der Mitte steht eine Zahl. Links schreibt ihr die Zahl, die 100 weniger ist. Rechts schreibt ihr die Zahl, die 100 mehr ist.“',
          first: 'Rechnen Sie an der Tafel ein Beispiel: 100 weniger als 456 ist 356, 100 mehr ist 556. Fragen Sie: „Welche Ziffer ändert sich? Welche bleiben gleich?“ Nur der Hunderter ändert sich.',
          stuck: 'Das Kind deckt Zehner und Einer mit dem Finger ab und schaut nur auf den Hunderter: einer weniger für 100 weniger, einer mehr für 100 mehr. Die beiden abgedeckten Ziffern schreibt es unverändert ab.',
        },
      },
    },
    '2:hundreds-chart-moves': {
      byType: {
        'G2-322@w': {
          say: '„Das ist ein Rätsel auf der Hundertertafel. Jeder Pfeil verändert die Zahl: nach oben 10 weniger, nach unten 10 mehr, nach links 1 weniger, nach rechts 1 mehr. Zwei Zahlen mit ihren Pfeilen zeigen auf dasselbe Feld. Schreibt die Geheimzahl auf.“',
          first: 'Lesen Sie die Pfeilregeln oben auf dem Blatt gemeinsam. Lösen Sie die erste Aufgabe an der Tafel: Gehen Sie von der ersten Zahl ihren Pfeil entlang und schreiben Sie die neue Zahl auf. Prüfen Sie dann mit der zweiten Zahl: Sie muss auf dieselbe Geheimzahl kommen.',
          stuck: 'Das Kind rechnet beide Wege einzeln und schreibt jede Zahl auf. Kommen beide Wege auf dieselbe Zahl, stimmt es. Hängt eine Hundertertafel im Raum, darf es dort mit dem Finger mitgehen.',
        },
        'G2-321@w': {
          say: '„Beginnt bei der Zahl und folgt den Pfeilen: nach oben 10 weniger, nach unten 10 mehr, nach links 1 weniger, nach rechts 1 mehr. Schreibt auf, wo ihr landet.“',
          first: 'Lesen Sie die Pfeilregeln oben auf dem Blatt gemeinsam. Lösen Sie das erste Rätsel an der Tafel, Pfeil für Pfeil, und schreiben Sie nach jedem Pfeil die neue Zahl auf.',
          stuck: 'Das Kind schreibt über jeden Pfeil die neue Zahl, bevor es zum nächsten geht. Hängt eine Hundertertafel im Raum, legt es den Finger auf die Startzahl und geht für jeden Pfeil ein Feld weiter.',
        },
      },
    },
    '2:read-and-answer': {
      byType: {
        'G2-272@w': {
          say: '„Jetzt wird gelesen. Lest die Geschichte genau, bis zum letzten Satz. Lest dann jede Frage und kreist die richtige Antwort ein. Alle Antworten stehen in der Geschichte.“',
          first: 'Die Kinder lesen die Geschichte erst leise für sich; danach liest ein Kind oder lesen Sie sie einmal laut vor. Lösen Sie die erste Frage gemeinsam: Frage lesen, den Satz in der Geschichte suchen, der die Antwort gibt, und die Antwort einkreisen.',
          stuck: 'Lesen Sie dem Kind die Frage vor und lassen Sie es den Finger auf den Satz legen, in dem die Antwort steht. Wer die Geschichte nicht allein lesen kann, liest sie mit Ihnen zusammen.',
        },
      },
    },
    '2:root-words': {
      byType: {
        'G2-359@w': {
          say: '„Oben stehen Wörter aus Wortfamilien. Die Wörter einer Familie haben denselben Wortstamm. Lest jedes Wort und schreibt es auf eine Linie der Mauer, die auf seinem Wortstamm steht.“',
          first: 'Lesen Sie die Wörter oben und die Wortstämme auf den Mauern gemeinsam vor. Nehmen Sie das erste Wort, kreisen Sie an der Tafel den Wortstamm darin ein und fragen Sie: „Auf welcher Mauer steht dieser Stamm?“ Die Kinder streichen jedes Wort durch, das sie eingetragen haben.',
          stuck: 'Das Kind sucht in dem Wort einen Wortstamm von den Mauern. Es deckt Vorsilben und Endungen mit dem Finger ab, bis der Stamm übrig bleibt.',
        },
      },
    },
    '2:sentence-boundaries': {
      byType: {
        // (2026-12-20) week scripts true of EVERY page of the type: the C4 rebuild of the weeks hands out other pages
        // than the fruit and vehicle pages the first scripts name
        'G2-282@w': {
          say: '„In diesen Sätzen fehlen die großen Buchstaben und die Satzzeichen. Manche Sätze sind Fragen. Schreibt jeden Satz richtig auf die Linien: Satzanfang groß, Namen und Nomen groß, und am Ende ein Punkt oder ein Fragezeichen.“',
          first: 'Schreiben Sie den ersten Satz des Blattes so an die Tafel, wie er gedruckt ist. Verbessern Sie gemeinsam den Satzanfang, die Namen und die Nomen. Fragen Sie dann: „Wird hier etwas erzählt oder etwas gefragt?“ Danach setzen Sie zusammen das passende Zeichen.',
          stuck: 'Das Kind liest den Satz laut. Es fragt sich: Beginnt der Satz mit einem Fragewort (wer, was, wo, wann, wie, warum) oder mit dem Verb? Dann ist es eine Frage und bekommt ein Fragezeichen. Für die großen Buchstaben legt es den Finger auf das erste Wort, auf jeden Namen und auf jedes Wort, vor das man der, die oder das setzen kann.',
        },
        'G2-307@w': {
          say: '„In jedem Kasten stehen zwei Sätze ohne Punkt hintereinander. Findet heraus, wo der erste Satz zu Ende ist, und schreibt beide Sätze richtig auf: Satzanfang groß, Namen und Nomen groß, am Ende ein Punkt.“',
          first: 'Schreiben Sie den ersten Kasten so an die Tafel, wie er gedruckt ist, und lesen Sie ihn langsam vor. Fragen Sie: „Wo ist der erste Gedanke fertig?“ Setzen Sie dort gemeinsam den Punkt und schreiben Sie das nächste Wort groß; verbessern Sie dann die Namen und Nomen (Probe mit der, die, das).',
          stuck: 'Das Kind liest den Kasten laut und macht eine Pause, wo ein Gedanke fertig ist. Es fragt sich: „Ist der Satz hier vollständig?“ Dort setzt es den Punkt, und das nächste Wort beginnt groß.',
        },
        'G2-311@w': {
          say: '„In jeder Zeile stehen zwei Sätze ohne Satzzeichen hintereinander. Trennt die beiden Sätze mit einem Strich und setzt an das Ende jedes Satzes das richtige Zeichen. Einer der beiden Sätze ist eine Frage.“',
          first: 'Schreiben Sie die erste Zeile so an die Tafel, wie sie gedruckt ist, und lesen Sie sie langsam vor. Fragen Sie: „Wo ist der erste Satz zu Ende?“ Setzen Sie den Strich und die Zeichen gemeinsam. Oben erinnert das Blatt an die großen Satzanfänge und Nomen; wer mag, verbessert die Anfangsbuchstaben auch.',
          stuck: 'Das Kind liest die Zeile laut und macht dort eine Pause, wo ein Gedanke fertig ist. Beginnt ein Satz mit einem Fragewort oder mit dem Verb, ist er wahrscheinlich die Frage.',
        },
      },
    },
    '2:share-and-group': {
      byType: {
        'G2-217@w': {
          say: '„Die Ringe teilen die Dinge in gleich große Gruppen. Schreibt auf, wie viele Gruppen es sind. Das ist das Ergebnis der Geteiltaufgabe.“',
          first: 'Malen Sie an die Tafel 12 Punkte und kreisen Sie immer 3 ein. Fragen Sie: „Wie viele Gruppen sind es?“ 4. Schreiben Sie 12 : 3 = 4 und lesen Sie: „12 aufgeteilt in Dreiergruppen gibt 4 Gruppen.“ Lösen Sie die erste Aufgabe auf dem Blatt gemeinsam.',
          stuck: 'Das Kind zählt die Ringe und tippt jeden an. Zur Probe rechnet es: so viele Gruppen mal so viele in einer Gruppe muss die erste Zahl ergeben.',
        },
      },
    },
    '2:skip-count-3-4': {
      byType: {
        'G2-207@w': skip(3, 'Dreierschritten'),
        'G2-208@w': skip(4, 'Viererschritten'),
      },
    },
    '2:skip-count-5-10-100': {
      byType: {
        'G2-304@w': {
          say: '„Auf diesem Blatt versteckt sich ein Bild. Ihr verbindet die Punkte in Fünferschritten: von der 5 zur 10, dann zur 15 und immer so weiter. Los geht es am orangen Punkt.“',
          first: 'Zählen Sie mit der Klasse laut in Fünferschritten bis 50. Suchen Sie gemeinsam den orangen Punkt und ziehen Sie den ersten Strich zur nächsten Zahl. Wer fertig ist, darf das Bild ausmalen.',
          stuck: 'Das Kind nennt die Zahl, bei der es gerade ist, und rechnet fünf dazu: Diesen Punkt sucht es. Die Zahlen in Fünferschritten enden immer auf 5 oder 0.',
        },
      },
    },
    '2:synonyms': {
      byType: {
        'G2-373@w': {
          say: '„Manche Wörter bedeuten dasselbe oder fast dasselbe. Jedes Wort links hat einen Partner rechts. Verbindet die beiden mit einer Linie.“',
          first: 'Lesen Sie die Wörter beider Spalten einmal vor. Lösen Sie das erste Paar gemeinsam: Lesen Sie das erste Wort links und gehen Sie die rechte Spalte durch: „Welches Wort bedeutet dasselbe?“ Die Kinder beginnen mit den Paaren, bei denen sie sicher sind.',
          stuck: 'Lesen Sie dem Kind das Wort vor und lassen Sie es einen kurzen Satz damit bilden. Dann probiert es die Wörter rechts in demselben Satz aus. Das Wort, bei dem der Satz dasselbe sagt, ist der Partner.',
        },
        'G2-358@w': {
          say: '„Lest das große Wort auf jeder Karte. Kreist darunter das Wort ein, das dasselbe bedeutet.“',
          first: 'Lösen Sie die erste Karte gemeinsam. Lesen Sie das große Wort und die Wörter darunter. Setzen Sie jedes in denselben kurzen Satz ein. Eingekreist wird das Wort, bei dem der Satz dasselbe sagt. Lesen Sie die Wörter der anderen Karten einmal vor; einige sind für Zweitklässler neu.',
          stuck: 'Lesen Sie dem Kind die Wörter der Karte vor und lassen Sie es jedes in denselben kurzen Satz einsetzen. Fragen Sie: „Bedeutet der Satz jetzt dasselbe?“',
        },
      },
    },
    '2:synonyms~doing-stage': {
      byType: {
        'G2-374@w': {
          say: '„Wer gut schreibt, schreibt nicht immer nur sagt. Es gibt Wörter, die verraten, wie jemand etwas sagt. Lest jeden Satz. Sucht in der Sprechblase das Wort, das am besten passt, und schreibt es in das Kästchen.“',
          first: 'Lesen Sie die Wörter in der Sprechblase gemeinsam. Lassen Sie die Klasse einen Satz einmal rufen und einmal flüstern. Lösen Sie den ersten Satz zusammen: Probieren Sie zwei oder drei Wörter aus und fragen Sie, welches zur Situation passt. Jedes Wort wird nur einmal gebraucht und danach durchgestrichen.',
          stuck: 'Lesen Sie dem Kind den Satz vor und fragen Sie, wie die Person das wohl sagt: laut, leise, als Frage, als Antwort? Dann lesen Sie die Wörter vor, die noch übrig sind.',
        },
      },
    },
    '2:time-5-min-quarter': {
      byType: {
        'G2-249@w': {
          say: '„Lest jede Uhr ab: zuerst den kleinen Zeiger für die Stunde, dann den großen Zeiger für die Minuten. Von einer Zahl zur nächsten sind es 5 Minuten. Kreist die passende Uhrzeit ein.“',
          first: 'Zeichnen Sie eine Uhr an die Tafel und zählen Sie mit der Klasse am Zifferblatt in Fünferschritten: bei der 1 sind es 5 Minuten, bei der 2 zehn, bei der 3 fünfzehn. Lesen Sie die erste Uhr gemeinsam ab: erst die Stunde, dann die Minuten.',
          stuck: 'Fragen Sie: „An welcher Zahl ist der kleine Zeiger gerade vorbei?“ Das ist die Stunde, auch wenn er schon fast bei der nächsten Zahl steht. Für die Minuten zählt das Kind vom großen Zeiger aus in Fünferschritten von der 12 an.',
        },
      },
    },
    '2:word-classes': {
      byType: {
        'G2-275@w': {
          say: '„Nomen sind Namen für Menschen, Tiere und Dinge. Verben sagen, was jemand tut. Adjektive sagen, wie etwas ist. Lest jedes Wort und schreibt es in den richtigen Kasten: Nomen, Verben oder Adjektive.“',
          first: 'Lesen Sie die Wörter gemeinsam. Fragen Sie, wie die Klasse die drei Wortarten nennt; manche Klassen sagen Namenwort, Tunwort und Wiewort. Sortieren Sie je ein Wort an der Tafel und zeigen Sie die Proben: der, die oder das davor für Nomen; „ich …, du …“ für Verben; „Wie ist es?“ für Adjektive. Die Kinder streichen jedes Wort durch, das sie eingetragen haben.',
          stuck: 'Lesen Sie dem Kind das Wort vor und lassen Sie es die drei Proben laut ausprobieren. Die Probe, die passt, zeigt die Wortart. Ein großer Anfangsbuchstabe ist ein Hinweis auf ein Nomen.',
        },
        'G2-286@w': {
          say: '„Nomen sind Namen für Menschen, Tiere und Dinge. Verben sagen, was jemand tut. Adjektive sagen, wie etwas ist. Die Wörter sind alle in Großbuchstaben geschrieben, also hilft euch die Schreibung nicht. Sortiert sie in die richtigen Kästen.“',
          first: 'Lesen Sie die Wörter gemeinsam. Fragen Sie, wie die Klasse die drei Wortarten nennt; manche Klassen sagen Namenwort, Tunwort und Wiewort. Sortieren Sie je ein Wort an der Tafel und zeigen Sie die Proben: der, die oder das davor für Nomen; „ich …, du …“ für Verben; „Wie ist es?“ für Adjektive.',
          stuck: 'Lesen Sie dem Kind das Wort vor und lassen Sie es die drei Proben laut ausprobieren. Die Probe, die passt, zeigt die Wortart.',
        },
      },
    },
  },
};
