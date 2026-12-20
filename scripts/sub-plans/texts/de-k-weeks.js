'use strict';
/**
 * Guest teacher scripts, language de: the Vorschul-points (K:) that the German week lessons of Klasse 1 and 2 hand out
 * (Stage F-5, lists/build-de-weeks.js). New points get their whole script; points whose script lives in texts/de-k.js
 * get a week script for each type the week lessons use ('<type>@w'): what is true of EVERY page of the type, because a
 * week lesson hands out a different page than the 18 lessons. Written from the printed text of the pages (title,
 * directions, word banks); a week script names no picture that only some pages show. Merged into
 * frontend/content/sub-plans/scripts/de.json by scripts/sub-plans/apply-texts.js.
 */
const maze = (start) => ({
  say: '„Das ist ein Labyrinth. Ich lese euch vor, wer wohin möchte. Sucht zuerst mit dem Finger den Weg und zeichnet ihn dann mit dem Stift ein. Der Stift bleibt auf dem Weg und geht nicht über die Wände.“',
  first: 'Lesen Sie die Überschrift vor und zeigen Sie am hochgehaltenen Blatt, ' + start + ' Fahren Sie das erste Stück des Weges mit dem Finger vor. Sagen Sie: Wer in eine Sackgasse kommt, geht mit dem Finger zurück bis zur letzten Kreuzung und probiert den anderen Weg.',
  stuck: 'Das Kind sucht den Weg rückwärts: vom Ziel aus zurück zum Anfang. Erst wenn der Finger den ganzen Weg gefunden hat, wird gezeichnet. Ein falscher Strich darf durchgestrichen werden.',
});

module.exports = {
  loc: 'de',
  points: {
    // ---- new points: the whole script ----
    'K:all-about-me-personal': {
      say: '„Dieses Blatt erzählt von euch. Schreibt oben euren Namen und euer Alter. Dann malt ihr euch und eure Familie. Unten malt ihr eure Lieblingsdinge: euer Lieblingstier, euer Lieblingsessen und eure Lieblingsfarbe.“',
      first: 'Zeigen Sie am hochgehaltenen Blatt die Felder von oben nach unten und lesen Sie vor, was über jedem Feld steht. Erzählen Sie kurz von sich als Beispiel: Ihren Namen, Ihr Lieblingstier, Ihre Lieblingsfarbe. Wer schon schreiben mag, darf zu einem Bild ein Wort schreiben; gemalt ist es genauso richtig.',
      stuck: 'Schreiben Sie dem Kind seinen Namen auf einen Zettel zum Abschreiben. Das Alter schreibt es als Zahl. Fällt ihm kein Lieblingsding ein, fragen Sie: „Was isst du am liebsten? Welches Tier magst du?“ und lassen Sie es malen.',
    },
    'K:before-after-back': {
      say: '„Auf diesem Blatt versteckt sich ein Bild. Diesmal zählt ihr rückwärts: Ihr beginnt am orangen Punkt bei der 10 und verbindet die Punkte zur 9, zur 8 und immer weiter bis zur 1.“',
      first: 'Zählen Sie mit der Klasse laut rückwärts von 10 bis 1, am besten zweimal. Zeigen Sie am hochgehaltenen Blatt den orangen Punkt bei der 10 und ziehen Sie gemeinsam den ersten Strich zur 9. Wer fertig ist, darf das Bild ausmalen.',
      stuck: 'Das Kind nennt die Zahl, bei der es gerade ist, und fragt sich: „Welche Zahl kommt beim Rückwärtszählen davor?“ Es kann die Zahlen von 10 bis 1 einmal laut aufsagen und dabei mit dem Finger mitgehen.',
    },
    'K:category-sort': {
      say: '„Oben seht ihr Bilder, unten stehen Gruppen. Jedes Bild gehört in eine Gruppe. Verbindet jedes Bild mit einer Linie mit seiner Gruppe.“',
      first: 'Lesen Sie die Namen der Gruppen vor und zeigen Sie auf jedes Feld; die Kinder müssen sie noch nicht selbst lesen können. Benennen Sie danach alle Bilder gemeinsam. Machen Sie das erste Bild zusammen: „Was ist das? Zu welcher Gruppe gehört es?“ Ziehen Sie die Linie gemeinsam.',
      stuck: 'Zeigen Sie auf ein Bild und lesen Sie die Gruppen nacheinander vor: „Ist das ein …?“ So lange, bis das Kind die Gruppe findet. Hilft das nicht, fragen Sie: „Was macht man damit? Wo findet man es?“',
    },
    'K:count-sides': {
      say: '„Jede Form hat Seiten, das sind ihre geraden Kanten. Zählt die Seiten jeder Form und schreibt die Zahl in das Kästchen darunter.“',
      first: 'Zeichnen Sie ein Dreieck an die Tafel. Fahren Sie die Seiten nacheinander mit dem Finger nach und machen Sie an jede gezählte Seite einen kleinen Strich: eins, zwei, drei. Schreiben Sie die 3 darunter. Lösen Sie die erste Form auf dem Blatt gemeinsam.',
      stuck: 'Das Kind setzt den Finger auf eine Ecke, fährt die Form einmal ganz herum und macht an jeder Seite einen kleinen Strich. Dann zählt es die Striche. Bei Formen mit vielen Seiten hilft es, an der Startecke einen Punkt zu malen.',
    },
    'K:conservation': {
      say: '„In jedem Feld seht ihr zwei Gruppen. Zählt jede Gruppe und schreibt die Zahl dazu. Dann überlegt ihr: Sind es gleich viele? Wenn ja, kreist den Haken ein. Wenn nicht, das Kreuz.“',
      first: 'Zeigen Sie das erste Feld am hochgehaltenen Blatt. Lassen Sie die erste Gruppe gemeinsam zählen und dabei jedes Bild antippen, dann die zweite. Fragen Sie: „Sind es gleich viele?“ Sagen Sie dazu: Wie weit die Bilder auseinanderliegen, ist egal; es kommt nur auf die Anzahl an.',
      stuck: 'Das Kind tippt beim Zählen jedes Bild an oder macht einen kleinen Punkt darauf, damit es keines doppelt zählt. Dann vergleicht es nur die beiden Zahlen, die es aufgeschrieben hat.',
    },
    'K:count-forward-missing': {
      say: '„Auf jedem Zahlenstreifen fehlen Zahlen. Zählt den Streifen von vorne entlang und schreibt jede fehlende Zahl in ihr leeres Feld.“',
      first: 'Zählen Sie mit der Klasse laut bis zu der Zahl, mit der die Streifen enden. Lesen Sie den ersten Streifen gemeinsam von vorne und halten Sie an der ersten Lücke an: „Welche Zahl kommt hier?“ Schreiben Sie sie an die Tafel.',
      stuck: 'Das Kind zählt laut von der ersten Zahl des Streifens an und tippt dabei jedes Feld an. Wo es auf ein leeres Feld tippt, schreibt es die Zahl hinein, die es gerade gesagt hat.',
      byType: {
        'K-020': {
          say: '„Auf jedem Zahlenstreifen fehlen Zahlen bis 20. Zählt den Streifen entlang und schreibt jede fehlende Zahl in ihr leeres Feld. Nicht jeder Streifen beginnt bei 1.“',
          first: 'Zählen Sie mit der Klasse laut bis 20. Lesen Sie den ersten Streifen gemeinsam von seiner ersten Zahl an und halten Sie an der ersten Lücke an: „Welche Zahl kommt hier?“ Erinnern Sie bei den Zahlen über 10 daran, wie man sie schreibt: erst die 1, dann die Einerziffer.',
          stuck: 'Das Kind zählt laut von der ersten Zahl des Streifens an und tippt dabei jedes Feld an. Schreibt es eine Zahl über 10 verkehrt herum, sprechen Sie sie langsam mit ihm: „vier-zehn: erst die 1 für den Zehner, dann die 4“.',
        },
      },
    },
    'K:count-on': {
      say: '„Auf jeder Kiste steht eine Zahl. Sie sagt, wie viele Dinge in der Kiste versteckt sind. Daneben liegen noch mehr. Fangt bei der Zahl auf der Kiste an und zählt weiter. Schreibt auf, wie viele es insgesamt sind.“',
      first: 'Zeigen Sie die erste Aufgabe am hochgehaltenen Blatt. Legen Sie die Hand auf die Kiste und sagen Sie die Zahl laut, als wäre sie schon gezählt. Zählen Sie dann die Dinge daneben gemeinsam weiter: „…, und weiter: …“ Die letzte Zahl ist das Ergebnis.',
      stuck: 'Das Kind tippt auf die Kiste und sagt die Zahl. Dann tippt es jedes Ding daneben an und zählt dabei weiter. Es muss nicht bei 1 anfangen; die Kiste hat schon gezählt.',
    },
    'K:cvc-build': {
      say: '„Neben jedem Bild stehen Buchstaben, aber durcheinander. Sprecht das Wort zum Bild langsam. Baut aus den Buchstaben das Wort und schreibt es auf.“',
      first: 'Benennen Sie alle Bilder gemeinsam, damit jedes Kind dasselbe Wort sucht. Machen Sie das erste Wort an der Tafel: Sprechen Sie es langsam und gedehnt, Laut für Laut. Fragen Sie: „Was hörst du zuerst?“ Suchen Sie den Buchstaben bei den durcheinandergewürfelten und schreiben Sie ihn hin, dann den nächsten.',
      stuck: 'Sprechen Sie das Wort mit dem Kind ganz langsam und gedehnt. Das Kind streicht jeden Buchstaben durch, den es schon geschrieben hat. Am Ende sind alle Buchstaben verbraucht.',
    },
    'K:draw-shapes': {
      say: '„In jedem Feld steht der Name einer Form. Lest ihn und zeichnet die Form, indem ihr Punkte mit geraden Linien verbindet. Wo schon ein dicker Strich ist, fangt ihr dort an.“',
      first: 'Zeichnen Sie ein Dreieck, ein Quadrat und ein Rechteck an die Tafel und lassen Sie die Ecken zählen: drei beim Dreieck, vier beim Quadrat und beim Rechteck. Lesen Sie die Namen auf dem Blatt gemeinsam. Zeigen Sie, wie man mit dem Lineal oder ganz ruhig von Punkt zu Punkt zieht.',
      stuck: 'Fragen Sie: „Wie viele Ecken hat die Form?“ Das Kind setzt zuerst auf jeden Eckpunkt einen kleinen Kringel und verbindet dann die Kringel der Reihe nach. Beim Quadrat sind alle Seiten gleich lang; das Kind zählt die Punkte.',
    },
    'K:letter-identification': {
      say: '„Oben steht ein Buchstabe, einmal klein und einmal groß. Darunter sind viele Buchstaben. Sucht jeden, der derselbe Buchstabe ist, und kreist ihn ein.“',
      first: 'Nennen Sie den Buchstaben oben auf dem Blatt und schreiben Sie ihn klein und groß an die Tafel. Gehen Sie die erste Reihe darunter gemeinsam durch: „Ist das derselbe Buchstabe?“ Achten Sie auf Buchstaben, die sich ähnlich sehen, wie b und d oder a und ä.',
      stuck: 'Das Kind fährt den Buchstaben oben mit dem Finger nach und vergleicht dann jeden Buchstaben darunter einzeln damit, Reihe für Reihe. Eine Karte oder ein Lineal unter der Reihe hilft, in der Zeile zu bleiben.',
    },
    'K:matrix-logic': {
      say: '„Jede Reihe zeigt eine Sorte von Bildern. In einem Kästchen fehlt eines. Schaut, was in der Reihe und in der Spalte schon da ist, und kreist ein, was ins leere Kästchen passt.“',
      first: 'Zeigen Sie die Tabelle am hochgehaltenen Blatt. Gehen Sie mit dem Finger eine volle Reihe entlang und fragen Sie: „Was ist in dieser Reihe gleich?“ Dann gehen Sie die Spalte mit dem leeren Kästchen hinunter. Lassen Sie die Kinder sagen, was fehlt, bevor sie es einkreisen.',
      stuck: 'Das Kind legt einen Finger auf die Reihe des leeren Kästchens und einen auf seine Spalte. Fragen Sie: „Welches Bild gehört zu dieser Reihe und passt auch in diese Spalte?“ Bilder, die nicht passen, darf es durchstreichen.',
    },
    'K:mazes': Object.assign(maze('wo der Weg anfängt und wo er hinführt.'), {
      byType: {
        'K-411': {
          say: '„Dieses Labyrinth ist ein Zählweg. Die Überschrift sagt, wer wohin möchte. An jeder Gabelung geht ihr zu der Zahl, die beim Zählen als Nächstes kommt: 1, 2, 3 und weiter bis 20. Zeichnet den Weg ein.“',
          first: 'Zählen Sie mit der Klasse laut bis 20. Zeigen Sie am hochgehaltenen Blatt den Anfang des Weges und die erste Gabelung: „Wir sind bei der 1. Wo steht die 2?“ Zeichnen Sie das erste Stück gemeinsam. An manchen Gabelungen steht eine falsche Zahl als Falle.',
          stuck: 'Das Kind sagt die Zahl, bei der es gerade ist, und die nächste Zahl laut. Dann sucht es an der Gabelung nur diese eine Zahl. Steht sie nicht da, ist es vorher falsch abgebogen und geht zurück.',
        },
      },
    }),
    'K:numeral-formation': {
      say: '„Heute schreiben wir Ziffern. Fahrt jede Ziffer nach: Ihr beginnt am orangen Punkt und folgt den Pfeilen. Danach schreibt ihr die Ziffer allein in die leeren Kästchen.“',
      first: 'Schreiben Sie die Ziffer, die auf dem Blatt steht, groß an die Tafel und sprechen Sie die Bewegung mit. Die Kinder schreiben sie zuerst mit dem Finger in die Luft, dann fahren alle die erste Ziffer auf dem Blatt gemeinsam nach. Schreibt die Klasse eine Ziffer anders, gilt die Schreibweise der Klasse.',
      stuck: 'Fahren Sie die Ziffer einmal mit dem Finger des Kindes nach, vom orangen Punkt an. Spiegelverkehrte Ziffern sind am Anfang häufig; zeigen Sie dem Kind die Ziffer an der Tafel noch einmal. Sorgfalt geht vor Tempo.',
    },
    'K:one-more-one-less': {
      say: '„Zählt die Bilder in jedem Feld. Dann schaut auf das Schild. Bei „1 mehr“ malt ihr eins in das leere Kästchen dazu. Steht auf eurem Blatt auch „1 weniger“, streicht ihr eins durch. Schreibt auf, wie viele es jetzt sind.“',
      first: 'Zeigen Sie das erste Feld am hochgehaltenen Blatt. Zählen Sie die Bilder gemeinsam und lesen Sie das Schild vor. Malen Sie an der Tafel einen Kreis mehr oder streichen Sie einen durch, je nachdem, was das Schild sagt, und zählen Sie noch einmal: „Eins mehr ist die nächste Zahl, eins weniger die Zahl davor.“',
      stuck: 'Das Kind zählt die Bilder, sagt die Zahl laut und liest das Schild mit Ihnen. Bei „1 mehr“ zählt es einfach eins weiter, bei „1 weniger“ eins zurück. Zur Probe zählt es danach alle Bilder, die noch da sind.',
    },
    'K:position-words': {
      say: '„Auf jeder Karte steht, wo ihr schauen sollt: auf der Kiste, unter der Kiste oder neben der Kiste. Kreist das Bild ein, das genau dort ist.“',
      first: 'Stellen Sie eine Schachtel oder ein Mäppchen auf den Tisch und legen Sie einen Stift einmal darauf, einmal darunter und einmal daneben. Die Klasse sagt jedes Mal, wo er liegt. Lesen Sie dann die Wörter auf den Karten der Reihe nach vor, denn die Kinder lesen sie noch nicht selbst; alle legen dabei den Finger auf die Karte. Lösen Sie die erste Karte gemeinsam.',
      stuck: 'Lesen Sie dem Kind das Wort auf der Karte vor. Es legt den Finger auf die Kiste und bewegt ihn nach oben, nach unten oder zur Seite, bis es das Bild an dieser Stelle findet.',
    },
    'K:same-different-visual': {
      say: '„In jeder Reihe sehen sich die Bilder sehr ähnlich. Aber eines ist anders. Schaut ganz genau hin und kreist das Bild ein, das anders ist.“',
      first: 'Halten Sie das Blatt hoch und zeigen Sie die erste Reihe. Fragen Sie: „Welches Bild ist anders? Woran seht ihr es?“ Lassen Sie die Kinder den Unterschied genau beschreiben, bevor eingekreist wird. Der Unterschied kann klein sein.',
      stuck: 'Das Kind vergleicht immer nur zwei Bilder nebeneinander: „Sind diese beiden gleich?“ Dann das nächste Paar. Ein Bild, das es schon geprüft hat, darf es mit einem kleinen Haken markieren.',
      byType: {
        'K-044': {
          say: '„In jeder Reihe sind die Bilder fast gleich. Aber eines hat eine andere Größe: Es ist größer oder kleiner als die anderen. Schaut genau hin und kreist dieses Bild ein.“',
          stuck: 'Das Kind vergleicht immer nur zwei Bilder nebeneinander: „Sind diese beiden gleich groß?“ Dann das nächste Paar. Ein Bild, das es schon geprüft hat, darf es mit einem kleinen Haken markieren.',
        },
      },
    },
    'K:shadow-closure': {
      say: '„Jedes Bild hat seinen Schatten. Ein Schatten ist ganz dunkel, man sieht nur den Umriss. Verbindet jedes Bild mit einer Linie mit seinem Schatten.“',
      first: 'Halten Sie eine Hand ins Licht oder zeigen Sie den Umriss einer Hand an der Tafel, damit klar ist, was ein Schatten ist. Benennen Sie die Bilder gemeinsam. Lösen Sie das erste Paar zusammen: „Welcher Schatten hat genau diese Form?“',
      stuck: 'Das Kind sucht an dem Bild etwas Auffälliges, das herausragt, zum Beispiel eine Spitze, einen Henkel oder lange Beine. Dann sucht es den Schatten, der genau dort dieselbe Form hat.',
      byType: {
        'K-069': {
          say: '„In jedem Feld seht ihr nur ein Stück von einem Bild. Überlegt, zu welchem ganzen Bild das Stück gehört, und kreist das ganze Bild ein.“',
          first: 'Decken Sie an der Tafel eine Zeichnung zur Hälfte mit einem Blatt ab und lassen Sie raten, was es ist. Lösen Sie dann das erste Feld gemeinsam: „Was sehen wir von dem Bild? Welches ganze Bild hat genau diesen Teil?“',
          stuck: 'Das Kind beschreibt das Stück: Welche Farbe hat es, welche Form, ist es rund oder spitz? Dann prüft es jedes ganze Bild, ob genau dieser Teil darin vorkommt.',
        },
      },
    },
    'K:shape-naming': {
      say: '„Auf diesem Blatt seht ihr Formen: Kreise, Dreiecke, Quadrate und Rechtecke. Manche sind gedreht oder ganz schmal. Schaut euch jede Form an und kreist darunter ihren Namen ein.“',
      first: 'Zeichnen Sie die vier Formen an die Tafel und schreiben Sie den Namen darunter. Zählen Sie die Ecken: Dreieck drei, Quadrat und Rechteck vier, Kreis keine. Beim Quadrat sind alle vier Seiten gleich lang. Zeichnen Sie dann ein Dreieck auf der Spitze und fragen Sie: „Ist das noch ein Dreieck?“ Ja, gedreht bleibt es ein Dreieck.',
      stuck: 'Das Kind zählt die Ecken der Form mit dem Finger. Bei vier Ecken fragt es: „Sind alle Seiten gleich lang?“ Dann ist es ein Quadrat, sonst ein Rechteck. Die Namen an der Tafel helfen beim Lesen.',
    },
    'K:spot-the-difference': {
      say: '„Oben und unten seht ihr fast dasselbe Bild. Aber im unteren Bild fehlt etwas, an drei Stellen. Kreist im unteren Bild jede leere Stelle ein und hakt für jede ein Kästchen ab.“',
      first: 'Halten Sie das Blatt hoch und zeigen Sie die beiden Bilder. Zeigen Sie, wie man vergleicht: einen Teil im oberen Bild ansehen, dann dieselbe Stelle im unteren Bild suchen. Suchen Sie die erste fehlende Sache gemeinsam.',
      stuck: 'Das Kind geht das obere Bild Stück für Stück durch, von links nach rechts, und fragt bei jedem Ding: „Ist das unten auch da?“ Ein Blatt Papier, das einen Teil abdeckt, hilft beim genauen Vergleichen.',
      byType: {
        'K-400': {
          say: '„In jeder Reihe seht ihr denselben Ausschnitt zweimal. Im rechten Bild ist an einer Stelle etwas anders. Kreist diese Stelle im rechten Bild ein und hakt das Kästchen der Reihe ab.“',
          first: 'Halten Sie das Blatt hoch und zeigen Sie die erste Reihe. Vergleichen Sie gemeinsam: oben links, oben rechts, unten links, unten rechts. Fragen Sie: „Was ist im rechten Bild anders: die Farbe, die Größe, oder fehlt etwas?“',
          stuck: 'Das Kind vergleicht die beiden Bilder Teil für Teil, immer dieselbe Stelle links und rechts. Es legt dabei einen Finger auf das linke und einen auf das rechte Bild.',
        },
      },
    },
    'K:take-away': {
      say: '„Zählt die Punkte im Zehnerfeld. Die durchgestrichenen Punkte werden weggenommen. Schreibt auf, wie viele übrig bleiben.“',
      first: 'Zeichnen Sie ein Zehnerfeld an die Tafel, malen Sie Punkte hinein und streichen Sie einige durch. Zählen Sie gemeinsam erst alle Punkte, dann die durchgestrichenen, dann die, die übrig bleiben. Lesen Sie die Minusaufgabe dazu vor.',
      stuck: 'Das Kind zählt nur die Punkte, die nicht durchgestrichen sind, und tippt dabei jeden an. Das ist die Zahl, die übrig bleibt. Zur Probe zählt es die durchgestrichenen dazu und kommt wieder auf alle.',
    },
    'K:word-picture-match': {
      say: '„Auf der einen Seite stehen Wörter, auf der anderen Seite Bilder. Lest jedes Wort und verbindet es mit dem passenden Bild.“',
      first: 'Benennen Sie zuerst alle Bilder gemeinsam. Lesen Sie dann das erste Wort mit der Klasse: Laut für Laut, dann zusammen. Fragen Sie: „Welches Bild ist das?“ und ziehen Sie die Linie gemeinsam.',
      stuck: 'Das Kind liest den ersten Buchstaben des Wortes und sucht ein Bild, dessen Name so anfängt. Dann liest es das ganze Wort langsam und prüft, ob es passt. Lesen Sie mit, wo es stockt.',
    },
    'K:word-sentence-tracing': {
      say: '„Auf diesem Blatt spurt ihr Wörter nach. Fahrt jeden Buchstaben ganz genau auf der gestrichelten Linie nach. Dann schreibt ihr das Wort selbst auf die leere Linie.“',
      first: 'Lesen Sie die Wörter auf dem Blatt gemeinsam vor. Schreiben Sie das erste Wort an die Tafel und zeigen Sie, wie jeder Buchstabe auf der Linie sitzt. Die Kinder spuren das erste Wort nach und lesen es danach laut.',
      stuck: 'Das Kind spricht beim Schreiben jeden Laut mit. Ein Buchstabe nach dem anderen, langsam; niemand muss alle Zeilen schaffen. Beim Selbstschreiben darf es auf das gespurte Wort schauen.',
      byType: {
        'G1-430': {
          say: '„Auf diesem Blatt spurt ihr zuerst ein Bild nach. Sagt, wie es heißt. Dann spurt ihr das Wort darunter nach.“',
          first: 'Halten Sie das Blatt hoch und lassen Sie die Kinder sagen, was das Bild zeigt. Spuren Sie gemeinsam ein Stück vom Bild nach, langsam und genau. Lesen Sie das Wort darunter vor, bevor es von links nach rechts nachgespurt wird.',
          stuck: 'Das Kind fährt die Linie zuerst mit dem Finger nach, dann mit dem Stift. Beim Wort sprechen Sie das Wort langsam vor, während das Kind von links nach rechts spurt; es spricht leise mit.',
        },
        'K-290': {
          say: '„Ihr spurt jedes Wort einmal nach und schreibt es dann zweimal selbst auf die leeren Linien.“',
          first: 'Benennen Sie die Bilder und lesen Sie die Wörter gemeinsam vor. Schreiben Sie das erste Wort an die Tafel und zeigen Sie, wie es auf der Linie sitzt. Die Kinder spuren es nach und schreiben es zweimal ab.',
          stuck: 'Das Kind spricht das Wort langsam und schreibt Laut für Laut. Beim Abschreiben schaut es nach jedem Buchstaben auf das gespurte Wort.',
        },
        'K-284': {
          say: '„Sprecht das Wort zu jedem Bild laut. Spurt die gestrichelten Buchstaben nach und schreibt das Wort dann selbst auf die leeren Linien.“',
          first: 'Benennen Sie alle Bilder gemeinsam, damit jedes Kind dasselbe Wort spricht. Lesen Sie das erste Wort mit der Klasse und spuren Sie es gemeinsam nach.',
          stuck: 'Das Kind spricht das Wort langsam und gedehnt und spurt dabei mit. Beim Selbstschreiben darf es auf das gespurte Wort schauen.',
        },
      },
    },
    // ---- points whose script lives in texts/de-k.js: what is true of every page of the types of the week lessons ----
    'K:compare-groups': {
      byType: {
        'K-606@w': {
          say: '„In jedem Feld stehen zwei Zahlen. Schaut sie euch an und malt die größere Zahl aus.“',
          first: 'Schreiben Sie zwei Zahlen an die Tafel und fragen Sie: „Welche ist größer? Woher wisst ihr das?“ Zählen Sie gemeinsam: Die Zahl, die man beim Zählen später sagt, ist die größere. Lösen Sie das erste Feld zusammen.',
          stuck: 'Das Kind zählt laut von 1 an. Die Zahl, die es zuletzt sagt, ist die größere. Es darf auch zu jeder Zahl Striche malen und vergleichen, wo mehr sind.',
        },
      },
    },
    'K:patterns': {
      byType: {
        'K-047@w': {
          say: '„In jeder Reihe wiederholt sich ein Muster aus drei Bildern. Am Ende fehlt ein Bild. Überlegt, was als Nächstes kommt, und kreist es ein.“',
          first: 'Sprechen Sie die erste Reihe gemeinsam im Chor: Die Kinder zeigen auf jedes Bild und sagen seinen Namen oder seine Farbe. Am Fragezeichen halten alle an: „Was kommt jetzt?“ Kreisen Sie das Bild gemeinsam ein.',
          stuck: 'Das Kind sagt das Muster halblaut auf und geht mit dem Finger mit. Nach drei Bildern fängt das Muster von vorne an; beim Sprechen hört es meist von selbst, wie es weitergeht.',
        },
        'K-048@w': {
          say: '„In jeder Reihe kommt jedes Bild zweimal, dann das nächste zweimal. Am Ende fehlt ein Bild. Überlegt, was als Nächstes kommt, und kreist es ein.“',
          first: 'Klatschen Sie das Muster mit der Klasse: zweimal klatschen, zweimal auf die Knie. Sprechen Sie dann die erste Reihe im Chor, Bild für Bild. Am Fragezeichen fragen Sie: „Was kommt jetzt?“ Kreisen Sie es gemeinsam ein.',
          stuck: 'Das Kind sagt die Reihe halblaut auf und geht mit dem Finger mit. Fragen Sie: „Wie oft kommt jedes Bild hintereinander?“ Dann schaut es, ob das letzte Bild schon zweimal da ist.',
        },
        'K-049@w': {
          say: '„In jeder Reihe wiederholt sich ein Muster, aber ein Bild fehlt, mitten im Muster. Überlegt, was in das leere Kästchen gehört, und kreist es ein.“',
          first: 'Sprechen Sie die erste Reihe gemeinsam im Chor, Bild für Bild. Am leeren Kästchen sagen alle „hm“ und sprechen danach weiter. Fragen Sie: „Was hätte an der leeren Stelle gepasst?“ Kreisen Sie es gemeinsam ein.',
          stuck: 'Das Kind sucht zuerst den Teil, der sich wiederholt, und spricht ihn laut. Dann spricht es die Reihe bis zur Lücke und sagt, was dort kommen müsste.',
        },
        'K-050@w': {
          say: '„In jeder Reihe wechseln sich große und kleine Bilder ab. Am Ende fehlt ein Bild. Überlegt, was als Nächstes kommt: welches Bild und welche Größe. Kreist es ein.“',
          first: 'Sprechen Sie die erste Reihe im Chor: „groß, klein, groß, klein“ und dazu, was das Bild zeigt. Am Fragezeichen fragen Sie: „Was kommt jetzt, und groß oder klein?“ Achten Sie darauf, dass unten oft dasselbe Bild in zwei Größen steht.',
          stuck: 'Das Kind sagt die Reihe auf und benennt dabei nur die Größe: „groß, klein, …“. Dann weiß es, welche Größe fehlt, und sucht das passende Bild in dieser Größe.',
        },
        'K-053@w': {
          say: '„Diese Muster wachsen: Bei jedem Schritt kommt etwas dazu. Schaut, wie viel jedes Mal dazukommt, und kreist die Gruppe ein, die als Nächstes kommt.“',
          first: 'Malen Sie an die Tafel: einen Kreis, zwei Kreise, drei Kreise. Fragen Sie: „Was kommt als Nächstes?“ Vier Kreise. Zählen Sie dann in der ersten Reihe auf dem Blatt gemeinsam, wie viele Bilder in jeder Gruppe sind, und lösen Sie sie zusammen.',
          stuck: 'Das Kind zählt die Bilder in jeder Gruppe und schreibt die Zahl klein darunter. An den Zahlen sieht es, wie viel jedes Mal dazukommt.',
        },
      },
    },
    'K:dot-to-dot-sequence': {
      byType: {
        'K-285@w': {
          say: '„Auf diesem Blatt versteckt sich ein Bild. Ihr findet es, wenn ihr die Punkte der Reihe nach verbindet, von der kleinsten Zahl zur nächsten und immer weiter. Los geht es am orangen Punkt.“',
          first: 'Zählen Sie mit der Klasse laut bis zu der höchsten Zahl auf dem Blatt. Zeigen Sie am hochgehaltenen Blatt den orangen Punkt und ziehen Sie gemeinsam den ersten Strich zur nächsten Zahl. Wer fertig ist, darf das Bild ausmalen.',
          stuck: 'Lassen Sie das Kind die Zahl nennen, bei der es gerade ist, und fragen Sie: „Welche Zahl kommt danach?“ Es sucht nur diese eine Zahl. Bei Zahlen über 10 hilft es, die Zahl leise zu sprechen.',
        },
        'K-295@w': {
          say: '„Auf diesem Blatt versteckt sich ein Bild. Ihr zählt von 11 bis 20 und verbindet die Punkte der Reihe nach. Los geht es am orangen Punkt bei der 11.“',
          first: 'Zählen Sie mit der Klasse laut von 11 bis 20. Schreiben Sie die Zahlen an die Tafel, weil manche Kinder 12 und 21 noch verwechseln. Zeigen Sie den orangen Punkt bei der 11 und ziehen Sie gemeinsam den ersten Strich zur 12.',
          stuck: 'Das Kind nennt die Zahl, bei der es gerade ist, und schaut an der Tafel, welche als Nächstes kommt. Es sucht nur diese eine Zahl auf dem Blatt.',
        },
        'K-296@w': {
          say: '„Auf diesem Blatt versteckt sich ein Bild. Ihr zählt von 11 bis 30 und verbindet die Punkte der Reihe nach. Los geht es am orangen Punkt bei der 11.“',
          first: 'Zählen Sie mit der Klasse laut von 11 bis 30. Achten Sie auf den Übergang von 19 zu 20 und von 29 zu 30. Zeigen Sie den orangen Punkt bei der 11 und ziehen Sie gemeinsam den ersten Strich zur 12.',
          stuck: 'Das Kind nennt die Zahl, bei der es gerade ist, und sagt die nächste laut. Es sucht nur diese eine Zahl auf dem Blatt. Schreiben Sie die Zahlen von 11 bis 30 zur Hilfe an die Tafel.',
        },
      },
    },
    'K:pre-writing-strokes': {
      byType: {
        'K-244@w': {
          say: '„Heute machen wir Schwungübungen mit Zacken. Fahrt jede Linie mit dem Stift nach, ganz ruhig. Ihr beginnt am orangen Punkt und folgt dem Pfeil.“',
          first: 'Zeichnen Sie große Zacken an die Tafel und lassen Sie die Kinder die Bewegung erst mit dem Finger in der Luft mitmachen, dann mit dem Finger auf dem Blatt: hinauf, hinunter, hinauf. Die erste Linie fahren alle gemeinsam nach.',
          stuck: 'Lassen Sie das Kind die Linie zuerst mehrmals mit dem Finger nachfahren. Es darf langsam arbeiten; wichtig ist, dass der Stift auf der Linie bleibt, nicht dass es schnell geht.',
        },
        'K-245@w': {
          say: '„Heute machen wir Schwungübungen mit Wellen und Bögen. Fahrt jede Linie mit dem Stift nach, ganz ruhig und rund. Ihr beginnt am orangen Punkt und folgt dem Pfeil.“',
          first: 'Zeichnen Sie große Wellen und Bögen an die Tafel und lassen Sie die Kinder die Bewegung erst mit dem ganzen Arm in der Luft mitmachen, dann mit dem Finger auf dem Blatt. Die erste Linie fahren alle gemeinsam nach.',
          stuck: 'Lassen Sie das Kind die Linie zuerst mehrmals mit dem Finger nachfahren. Es darf langsam arbeiten; wichtig ist, dass der Stift auf der Linie bleibt und die Bögen rund werden.',
        },
      },
    },
    'K:rhyme': {
      byType: {
        'K-232@w': {
          say: '„Wörter, die sich reimen, klingen am Ende gleich: Haus und Maus. Sprecht die Namen der Bilder laut. Verbindet immer zwei Bilder, die sich reimen.“',
          first: 'Benennen Sie zuerst alle Bilder gemeinsam, damit jedes Kind dieselben Wörter spricht. Fällt der Klasse für ein Bild ein zweiter Name ein, probieren Sie beide aus: Gemeint ist der Name, der sich mit einem anderen Bild reimt. Lösen Sie das erste Paar zusammen.',
          stuck: 'Sprechen Sie mit dem Kind den Namen eines Bildes deutlich und fragen Sie: „Welches andere Bild klingt am Ende genauso?“ Gehen Sie die Bilder nacheinander durch.',
        },
        'K-352@w': {
          say: '„In jedem Feld seht ihr zwei Bilder. Sagt laut, wie sie heißen. Wenn sich die beiden Wörter reimen, kreist den Haken ein. Wenn nicht, das Kreuz.“',
          first: 'Benennen Sie zuerst alle Bildpaare gemeinsam, damit jedes Kind dieselben Wörter spricht. Fällt der Klasse für ein Bild ein zweiter Name ein, sprechen Sie beide aus. Lösen Sie das erste Feld zusammen: „Klingt das Ende gleich?“',
          stuck: 'Sprechen Sie die beiden Wörter mit dem Kind deutlich nacheinander und fragen Sie: „Klingt das Ende gleich?“ Sagen Sie ein Reimpaar zum Vergleich: Haus und Maus.',
        },
      },
    },
    'K:letter-formation': {
      byType: {
        'K-238@w': {
          say: '„Auf diesem Blatt schreibt ihr einen Buchstaben, groß und klein. Fahrt ihn nach: Ihr beginnt am orangen Punkt und folgt den Pfeilen. Am Ende der Zeile schreibt ihr ihn allein.“',
          first: 'Schreiben Sie den Buchstaben des Blattes groß und klein an die Tafel und sprechen Sie die Bewegung mit. Die Kinder schreiben ihn mit dem Finger in die Luft, dann fahren alle den ersten auf dem Blatt nach. Hat die Klasse den Buchstaben anders schreiben gelernt, gilt die Schreibweise der Klasse. Das leichtere und das schwerere Blatt zeigen oft einen anderen Buchstaben; schreiben Sie ihn diesen Kindern am Platz kurz vor.',
          stuck: 'Zeigen Sie dem Kind den orangen Punkt und fahren Sie den Buchstaben einmal mit seinem Finger nach. Kinder, die mit links schreiben, drehen das Blatt leicht nach rechts. Sauberkeit geht vor Tempo; niemand muss alle Zeilen schaffen.',
        },
      },
    },
  },
};
