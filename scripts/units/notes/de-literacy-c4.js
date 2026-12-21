'use strict';
/**
 * Lehrerhinweise, Deutsch Vorschule und Klasse 1-3: die Stunden, die C4 (2026-12-20) zu laufenden Einheiten
 * hinzufügt, und die Stunden der neuen Einheit de2-lesestrategien (Liste:
 * lcs-stage-d/stage-f/vorschule-de/notes-c4/lessons-deutsch.json). Geschrieben aus dem, was die deutschen Blätter
 * jeder Stufe drucken (Titel, Aufgabe, Wörter und Bilder jeder Stufe, die Seite für die Lehrkraft), nicht aus den
 * englischen Hinweisen. Die Stunden von de2-lesestrategien stehen hier unter ihrem Schlüssel <point>#<id>.
 * Anrede: du. `node scripts/units/notes/apply.js` führt die Datei in points/de.json zusammen.
 */
module.exports = {
  loc: 'de',
  points: {
    // ---------------------------------------------------------------- Vorschule: dek-sachbuch-und-medien
    'K:my-favourite-media#was-ich-gern-lese-hoere-und-schaue': {
      title: 'Was ich gern lese, höre und schaue',
      objective: 'Die Kinder erzählen, welche Medien sie zu Hause nutzen: Buch, Hörspiel, Radio, Kinderzeitschrift, Fernseher oder Tablet. Sie zeigen, wie oft sie etwas nutzen, und fragen ein anderes Kind, was es gern mag.',
      routine: 'Lieblingsmedien-Ausstellung: Am Vortag bittest du die Familien, ein Lieblingsbuch, eine Hörspiel-Figur oder eine Kinderzeitschrift mitzugeben, mit Namen beschriftet. Im Sitzkreis stellt jedes Kind sein Ding vor und legt es auf den Ausstellungstisch. Dann wird ein Kochlöffel zum Mikrofon: Ein Kind fragt ein anderes „Was hörst du gern?“, und die Antwort zählt, so wie sie ist.',
      note: {
        mistake: 'Die Kinder kreisen gleich alles ein, weil alles schön aussieht, oder schauen, was der Nachbar einkreist. Bei den Sonnen halten manche drei Sonnen für „besser“ und malen bei jedem Medium drei. Kinder ohne Fernseher oder Tablet zu Hause schämen sich oder erfinden etwas.',
        words: 'Sag: „Hier gibt es kein Richtig und kein Falsch. Jede Familie hat andere Bücher und Geräte.“ Nenn jedes Bild, bevor die Kinder einkreisen. Frag: „Wie oft hörst du das? Eine Sonne heißt selten, drei Sonnen heißt oft.“ Frag beim Fragen: „Was möchtest du von deinem Partner wissen?“',
        watch: 'Das leichtere Blatt: Die Kinder kreisen ein, was sie gern mögen, und malen ihr Lieblingsbuch, -hörspiel oder ihren Lieblingsfilm. Das Blatt für alle fragt zusätzlich bei drei Medien, wie oft (eine bis drei Sonnen); das wird nicht bewertet. Das schwerere Blatt lässt außerdem ein anderes Kind fragen und malen, was es gern mag. Schreib unter jedes Bild, was das Kind erzählt. Hör zu, wer schon Titel und Figuren nennt.',
      },
    },

    // ---------------------------------------------------------------- Klasse 1: de1-ankommen
    '1:my-reading-story#meine-lesegeschichte': {
      title: 'Meine Lesegeschichte: Bilderbuch, Hörbuch, Film',
      objective: 'Die Kinder erzählen von ihrer Lieblingsgeschichte aus der Kindergartenzeit, sagen, ob sie sie als Bilderbuch, Hörbuch oder Film kennen, und schreiben oder sagen den Titel. Sie hören, welche Geschichten andere Kinder mögen.',
      routine: 'Bücherbrücke in die Schule: Jedes Kind bringt sein Lieblingsbuch mit, eine Hörspiel-Hülle oder ein Bild zum Film; wer nichts mitbringen kann, sucht sich vorher ein Buch aus der Leseecke aus. Zu zweit zeigt ihr euch die Bücher und erzählt: „Das kenne ich von … Am schönsten ist die Stelle, wo …“ Danach kommen alle Bücher in die Leseecke und bleiben eine Woche als Ausstellung stehen, jedes mit einem Namenszettel.',
      note: {
        mistake: 'Viele Kinder nennen statt des Titels den Namen der Hauptfigur oder erzählen nur, worum es geht. Manche wissen nicht mehr, ob sie die Geschichte als Buch, Hörbuch oder Film kennen, und kreuzen irgendetwas an. Andere malen ein Lieblingsspielzeug statt einer Geschichte.',
        words: 'Sag: „Du darfst zwei Kästchen ankreuzen, wenn du die Geschichte als Buch und als Film kennst.“ Frag: „Wer kommt in deiner Geschichte vor? Was passiert da?“ Zum Titel: „Schreib, wie du es hörst. Ich darf auch für dich schreiben, wenn du es mir sagst.“ Lob lautgetreues Schreiben; die richtige Schreibweise zeigst du am mitgebrachten Buch.',
        watch: 'Das leichtere Blatt: die Lieblingsgeschichte malen, Bilderbuch, Hörbuch oder Film ankreuzen und den Titel schreiben oder sagen. Das Blatt für alle lässt zusätzlich ein anderes Kind fragen und dessen Geschichte klein malen. Das schwerere Blatt fragt außerdem, was an beiden Geschichten gleich und was anders ist. Merk dir, welche Kinder kaum eine Geschichte nennen: Für sie ist die Leseecke in den ersten Wochen besonders wichtig.',
      },
    },
    '1:writing-tells-something#schrift-sagt-etwas': {
      title: 'Schrift sagt etwas: Schilder und Zettel',
      objective: 'Die Kinder erleben, dass Schrift etwas mitteilt: Ein Schild verbietet, ein Zettel erinnert, eine Einladung lädt ein. Du liest vor, die Kinder entscheiden mit Ja oder Nein, was man nach dem Lesen tut, und schreiben oder malen selbst ein Schild.',
      routine: 'Schilder im Klassenraum: Vor der Stunde hängst du echte Schilder auf: „Geschlossen“ an die Leseecke, „Bitte leise! Das Baby schläft.“ an die Puppenecke, „Bitte klingeln“ mit einer Tischklingel an die Tür. Die Kinder gehen herum; wer ein Schild findet, holt dich. Du liest vor, und das Kind zeigt, was es jetzt tut oder lässt. Frag: „Woher weißt du das?“ und sag: „Das Schild hat es dir gesagt.“',
      note: {
        mistake: 'Die Kinder antworten nach dem, was sie gern tun würden, nicht nach dem Text: Bei „Geschlossen“ wollen sie trotzdem einkaufen. Bei Zetteln wie „Bin gleich zurück! Mama“ raten sie, weil sie das Bild ansehen statt zuzuhören. Ja und Nein verwechseln sie, wenn die Frage etwas Verbotenes nennt.',
        words: 'Lies jeden Zettel zweimal vor, dann langsam die Frage. Frag: „Was sagt der Zettel? Und was machst du deshalb?“ Sag: „Schrift kann sprechen, auch wenn niemand da ist.“ Zeig beim Vorlesen mit dem Finger auf die Wörter, damit die Kinder sehen, wo du liest. Lass die Kinder erzählen, wo sie zu Hause oder auf dem Schulweg Schrift sehen.',
        watch: 'Das leichtere Blatt hat vier Zettel (etwa Einkaufszettel, „Geschlossen“, „Rasen bitte nicht betreten“, eine Einladung) und ein Feld für ein Bild, wo das Kind Schrift gesehen hat. Das Blatt für alle hat sechs Zettel, darunter „Vorsicht, bissiger Hund“ und „Bin gleich zurück!“. Das schwerere Blatt hat vier Zettel wie „Frisch gestrichen“ und lässt ein eigenes Schild für die Klassentür schreiben oder malen. Du liest alles vor.',
      },
    },

    // ---------------------------------------------------------------- Klasse 1: de1-erste-buchstaben
    '1:flash-words#blitzwoerter': {
      title: 'Blitzwörter: schnell lesen und wiederfinden',
      objective: 'Die Kinder lesen häufige kleine Wörter wie ein, die, nicht, mit, ist auf einen Blick, unterscheiden sie von ähnlich aussehenden Buchstabenfolgen und finden sie in einem kurzen Text wieder.',
      routine: 'Blitzkarten und Wörterjagd: Du zeigst eine Wortkarte nur eine Sekunde lang und drehst sie um. Die Kinder flüstern das Wort dem Nachbarn zu, dann sprecht ihr es laut. Danach hängt ein großes Bilderbuch oder ein Text auf Plakat an der Tafel: Die Kinder kleben einen Klebezettel an jedes „ein“, das sie finden, auch an „Ein“ am Satzanfang. Zum Schluss zählt ihr gemeinsam die Zettel.',
      note: {
        mistake: 'Die Kinder lesen „eim“ als „ein“ oder „dei“ als „die“, weil sie nur auf den ersten Buchstaben schauen. Beim Zählen übersehen sie das großgeschriebene Wort am Satzanfang oder zählen das Wort in der Frage mit, die mit im Textkasten steht. „nicht“ und „nischt“ halten viele für gleich.',
        words: 'Sag: „Ein Blitzwort erkennst du sofort, aber schau trotzdem bis zum letzten Buchstaben.“ Frag: „Steht da wirklich ein, oder steht da etwas anderes?“ Beim Zählen: „Auch ein großes Ein am Satzanfang ist dasselbe Wort.“ Zeig, wie man den Text Zeile für Zeile mit dem Finger absucht und jedes gefundene Wort einkreist.',
        watch: 'Das leichtere Blatt hat vier Blitzwörter (ein, die, nicht, mit) zwischen ähnlichen Fehlformen und einen kurzen Text, in dem die Kinder ein Wort zählen. Das Blatt für alle hat sechs Blitzwörter und zwei Wörter zum Zählen. Das schwerere Blatt hat sechs Blitzwörter, einen längeren Text und Blitzlesen mit dem Partner, der Striche macht. Sag vorher, dass nur im Text gezählt wird, nicht in der Frage.',
      },
    },

    // ---------------------------------------------------------------- Klasse 1: de1-lesen-ueben
    '1:write-function-words#kleine-woerter': {
      title: 'Kleine Wörter: lesen, abdecken, schreiben, vergleichen',
      objective: 'Die Kinder schreiben häufige kleine Wörter wie der, die, ein, mit, und, ist, nicht auswendig richtig. Sie wählen die richtige Schreibweise, üben mit Lesen, Abdecken, Schreiben, Prüfen und setzen die Wörter in Sätze ein.',
      routine: 'Wischtafel-Runde: Jedes Kind hat eine kleine Tafel oder ein Wischbrett. Du zeigst eine Wortkarte, etwa „mit“. Alle lesen leise, dann laut. Du drehst die Karte um, die Kinder schreiben das Wort aus dem Kopf. Dann drehst du die Karte zurück: Jedes Kind vergleicht Buchstabe für Buchstabe, hakt ab oder wischt und schreibt neu. So spielt ihr die vier Schritte des Blattes fünf- bis sechsmal durch.',
      note: {
        mistake: 'Die Kinder schreiben „unt“ oder „nich“ und am Satzanfang „die“ klein. Beim Abdecken schauen sie unter den Streifen und schreiben ab, statt aus dem Kopf zu schreiben. Beim Vergleichen sagen sie „stimmt“, ohne jeden Buchstaben anzusehen. In den Lücken setzen sie „die“ für „der“ ein, weil sie den Satz nicht zu Ende lesen.',
        words: 'Sag: „Erst lesen, dann abdecken, dann aus dem Kopf schreiben, dann aufdecken und vergleichen.“ Frag beim Prüfen: „Zeig mir jeden Buchstaben mit dem Finger. Fehlt einer?“ Bei den Lücken: „Lies den ganzen Satz mit deinem Wort. Klingt er richtig?“ Sag: „Diese Wörter kann man nicht ganz abhören. Die merkt man sich.“',
        watch: 'Das leichtere Blatt: die richtige Schreibweise ankreuzen (etwa der, ein, mit), drei Wörter mit dem grauen Abdeckfeld üben und einen Satz schreiben. Das Blatt für alle hat vier Wörter zum Ankreuzen, drei Lückensätze und vier Abdeckwörter. Das schwerere Blatt hat drei Lückensätze, in denen das Wort auch am Satzanfang groß stehen muss („Die Sonne …“), und zwei eigene Sätze. Schau, ob die Kinder wirklich abdecken.',
      },
    },

    // ---------------------------------------------------------------- Klasse 2: de2-miteinander-sprechen
    '2:talk-about-my-learning#ueber-mein-lernen-sprechen': {
      title: 'Über mein Lernen sprechen: kann ich, übe ich, hilft mir',
      objective: 'Die Kinder sagen, was sie beim Lesen und Schreiben schon können, was sie noch üben und was ihnen dabei hilft. Sie ordnen Sätze in diese drei Gruppen und sprechen mit Satzanfängen über ihr eigenes Lernen.',
      routine: 'Hilfe-Ausstellung: Auf einem Tisch liegen Dinge, die beim Lernen helfen: die Anlauttabelle, eine Karte mit Silbenbögen, die Wörterkartei, ein Lesepfeil, ein Foto vom Lesepartner. Jedes Kind nimmt ein Ding, das ihm geholfen hat, und sagt einen der drei Satzanfänge von der Tafel: „Ich kann schon …“, „Ich übe noch …“, „Geholfen hat mir …“. Die anderen nicken, wenn es ihnen genauso geht.',
      note: {
        mistake: 'Die Kinder verwechseln „übe ich noch“ und „hilft mir“: „Ich verwechsle oft b und d“ legen sie zu den Hilfen. Andere sagen nur „Ich kann alles“ oder „Ich kann nichts“. Beim eigenen Satz nennen sie ein Fach, aber nichts Genaues: „Ich kann Lesen.“',
        words: 'Frag: „Ist das etwas, was das Kind schon kann, was es noch übt oder was ihm hilft?“ Sag: „Üben ist nichts Schlimmes. Alle üben etwas.“ Hilf beim Genauerwerden: „Was genau kannst du beim Lesen? Lange Wörter? Ganze Sätze?“ Gib ein eigenes Beispiel: „Ich übe noch, mir eure Namen ganz schnell zu merken.“',
        watch: 'Das leichtere Blatt: sechs Sätze den drei Gruppen zuordnen, „Ich kann schon …“ ergänzen und sagen, was das Kind übt und was hilft. Das Blatt für alle hat vier Sätze, eine Frage nach dem besten Übeweg für unsichere Lernwörter und eine kleine Lernlandkarte. Das schwerere Blatt hat drei Sätze, einen Fall zum Abschreiben und einen Rückblick: Was hat geholfen, was ist mein nächster Schritt? Hör, wer schon genau benennt.',
      },
    },
    '2:give-oral-instructions#erklaeren-mit-bildkarten': {
      title: 'Erklären mit Bildkarten: zuerst, dann, zum Schluss',
      objective: 'Die Kinder bringen Bildkarten eines Ablaufs in die richtige Reihenfolge und erklären ihn mündlich und schriftlich mit zuerst, dann, danach und zum Schluss, sodass ein anderes Kind ihn nachmachen kann.',
      routine: 'Eine Blume pflanzen, live erklärt: Auf dem Tisch stehen ein Blumentopf, Erde, eine kleine Schaufel und eine Pflanze. Ein Kind bekommt die Bildkarten und erklärt, ein zweites darf nur tun, was gesagt wird. Vergisst der Erklärer einen Schritt, bleibt die Pflanze eben liegen. Danach tauscht ihr mit einem neuen Paar. Die Klasse hört auf die Ordnungswörter und zeigt bei jedem eine Fingerzahl.',
      note: {
        mistake: 'Die Kinder legen die Karten nach dem Bild, das ihnen gefällt, nicht nach dem Ablauf: Beim Pfannkuchen kommt der Teller vor das Wenden. Beim Erklären sagen sie „und dann … und dann …“ und lassen Schritte weg, die für sie selbstverständlich sind, etwa das Eieraufschlagen.',
        words: 'Frag: „Was muss zuerst passieren, damit der nächste Schritt geht?“ Sag: „Zuerst, dann, danach, zum Schluss: Diese Wörter zeigen dem Zuhörer den Weg.“ Lass das Kind seine Erklärung einem Partner vorspielen: „Kann dein Partner es jetzt ohne Bilder?“ Wenn ein Schritt fehlt: „Was hat dein Partner nicht gewusst?“',
        watch: 'Das leichtere Blatt hat zwei Abläufe mit je drei Karten (eine Blume pflanzen, ein Käsebrot machen) und lässt mit zuerst, dann, danach, zum Schluss schreiben. Das Blatt für alle hat vier Karten zum Pfannkuchenbacken. Das schwerere Blatt hat fünf Karten und lässt drei Sätze schreiben. Hör zu, ob die Kinder beim Sprechen dieselben Ordnungswörter benutzen wie beim Schreiben.',
      },
    },
    '2:listen-with-a-purpose#zuhoeren-und-verbinden': {
      title: 'Zuhören und verbinden: Wer hat wann was gemacht?',
      objective: 'Die Kinder hören eine Geschichte über drei Tage und mehrere Kinder und verbinden beim Zuhören, wer an welchem Tag bei welchem Wetter was gemacht hat. Sie wissen vorher, worauf sie achten müssen.',
      routine: 'Wer-wann-was-Aufstellung: Auf dem Boden liegen drei Wetterkarten (Wind, Regen, Sonne) für Montag, Dienstag und Mittwoch. Drei Kinder bekommen Namenskarten. Du erzählst eine kurze Geschichte aus eurer Klasse: „Am Montag war es windig. Paul hat …“ Wer seinen Namen hört, stellt sich zur richtigen Wetterkarte und macht die Tätigkeit pantomimisch vor. Die Zuschauer prüfen: Stimmen Tag, Wetter und Tat?',
      note: {
        mistake: 'Die Kinder merken sich die Tätigkeit, aber nicht den Tag oder das Kind: Sie kreuzen an, was irgendein Kind gemacht hat. Kommt ein Kind an zwei Tagen vor, nehmen sie die Tat vom falschen Tag. Manche hören beim ersten Vorlesen zu und warten beim zweiten nicht mehr auf die wichtige Stelle.',
        words: 'Lies die Geschichte zweimal. Sag vor dem zweiten Mal: „Jetzt achte auf das Wetter und auf den Namen.“ Frag: „An welchem Tag hat es geregnet? Und was hat Mira da gemacht?“ Lass die Kinder erst den Tag, dann das Kind, dann die Tat sagen. Sag: „Wer gezielt zuhört, weiß vorher, worauf er achten muss.“',
        watch: 'Das leichtere Blatt fragt nach zwei Kindern, jeweils nach Wetter und Tat. Das Blatt für alle hat drei Fragen, bei denen ein Kind an zwei Tagen etwas anderes macht. Das schwerere Blatt hat drei Fragen, in denen Kinder, Tage und Taten wechseln, und lässt zwei Sätze über den Regentag schreiben. Jede Stufe hat ihre eigene Geschichte: Lies die vom Lehrerblatt des Blattes, das die Kinder vor sich haben.',
      },
    },

    // ---------------------------------------------------------------- Klasse 2: de2-schreibschrift
    '2:writing-tools-and-legible-script#schreibgeraete-erproben-und-meine-schrift-pruefen': {
      title: 'Schreibgeräte erproben und meine Schrift prüfen',
      objective: 'Die Kinder probieren Bleistift, Buntstift, Füller und Filzstift aus, wählen das passende Gerät für eine Aufgabe und prüfen ihre eigene Schrift: gleich große Buchstaben, Abstände zwischen den Wörtern, auf der Linie.',
      routine: 'Schwungband an der Tapetenrolle: Ein langer Streifen Tapete liegt auf dem Boden. Jedes Kind zieht eine Girlande mit Bleistift, dann mit Buntstift, Filzstift und Füller. Ihr hängt den Streifen an die Tafel und geht ganz nach hinten: Welche Linie liest man von weitem? Danach schreibst du einen Satz dreimal an, jedes Mal mit einem Fehler: Buchstaben verschieden groß, keine Abstände, Linie nicht gehalten. Die Kinder finden ihn.',
      note: {
        mistake: 'Die Kinder nehmen das Lieblingsgerät statt des passenden, etwa den Filzstift für eine Rechnung, die man wegradieren will. Bei der Schriftprüfung finden sie keinen Fehler, weil sie ihren Text selbst lesen können. Beim eigenen Satz achten sie auf schöne Bögen und vergessen die Abstände.',
        words: 'Frag: „Was willst du damit machen? Muss man es wegradieren können? Soll man es von weitem lesen?“ Sag: „Gut lesbar heißt: Auch jemand anderes kann es lesen, ohne zu fragen.“ Bei der Prüfung: „Leg einen Finger zwischen die Wörter. Passt er hinein?“ Lob konkret: „Deine Buchstaben sind gleich hoch.“',
        watch: 'Das leichtere Blatt: eine Schwungreihe mit vier Geräten, das passende Gerät für vier Aufgaben (Skizze, Rechnung, Ausmalen, Plakat-Überschrift) und das Lieblingsgerät mit „weil“. Das Blatt für alle hat zwei Geräte und lässt zwei Schriftfehler erkennen. Das schwerere Blatt lässt einen Satz in der Schulschrift schreiben, mit einer Liste prüfen und ein Schriftziel setzen. Schulschrift ist die Schrift, die deine Schule lehrt.',
      },
    },

    // ---------------------------------------------------------------- Klasse 2: de2-rechtschreibstrategien
    '2:practise-learning-words#lernwoerter-ueben': {
      title: 'Lernwörter üben: Abschreiben und Partnerdiktat',
      objective: 'Die Kinder üben Lernwörter in fünf Abschreibschritten und im Partnerdiktat. Sie wählen für ein Wort die passende Strategie: Silben schwingen, verlängern oder merken, und berichtigen Fehlerwörter auf einer Karteikarte.',
      routine: 'Partnerdiktat vorspielen: Du schreibst, ein Kind diktiert dir drei Lernwörter von Karten. Du machst absichtlich einen Fehler („Fogel“). Das Kind hebt die Stopp-Karte und sagt „Stopp“; du schaust das Wort noch einmal an und verbesserst selbst. Dann übt jedes Paar mit eigenen Wortkarten und einer Stopp-Karte: Einer diktiert, einer schreibt, dann wird verglichen und getauscht.',
      note: {
        mistake: 'Beim Abschreiben schreiben die Kinder Buchstabe für Buchstabe ab, statt sich das Wort zu merken; die Schritte lesen, merken, abdecken, aufschreiben, vergleichen überspringen sie. Im Partnerdiktat verbessert der Diktierende das Wort selbst, statt „Stopp“ zu sagen. „Berg“ wird geschwungen statt verlängert.',
        words: 'Sag: „Erst lesen, dann merken, dann abdecken, dann aus dem Kopf schreiben, dann vergleichen.“ Im Partnerdiktat: „Du sagst nur Stopp. Dein Partner findet den Fehler selbst.“ Frag: „Hörst du am Ende ein k oder ein g? Wie findest du es heraus?“ Sag: „Vogel und Fuchs muss man sich merken.“',
        watch: 'Das leichtere Blatt: die fünf Abschreibschritte nummerieren, die richtige Schreibweise erkennen (etwa Fahrrad, Schule) und drei Lernwörter abschreiben. Das Blatt für alle ordnet Wörter den Strategien zu (Zwerg und Berg verlängern, Limonade schwingen, Vogel merken) und fragt, wie das Partnerdiktat geht. Das schwerere Blatt hat sechs Strategie-Wörter (etwa Fuchs, Kino, Wald) und drei Fehlerwörter (Blumme, Fogel, Fahrat), zu denen die Kinder die richtige Schreibung einkreisen; dann schreiben sie eine Karteikarte mit einem Fehlerwort und einem Satz.',
      },
    },

    // ---------------------------------------------------------------- Klasse 2: de2-wortschatz
    '2:everyday-and-school-language#alltagssprache-und-schulsprache': {
      title: 'Alltagssprache und Schulsprache',
      objective: 'Die Kinder unterscheiden, wie man auf dem Schulhof spricht und wie man in der Schule genau erzählt oder schreibt. Sie ersetzen ungenaue Wörter wie „das Ding da“ durch genaue Namen und machen aus gesprochenen Sätzen geschriebene.',
      routine: 'Der Ding-Sack: In einem Stoffbeutel liegen ein Lineal, eine Schere, ein Radiergummi, eine Gießkanne und ein Spitzer. Du sagst: „Gib mir mal das Ding da!“ und zeigst ungenau auf den Beutel. Die Kinder merken: Niemand weiß, was gemeint ist. Dann zieht ein Kind ein Ding heraus und sagt den genauen Satz: „Kannst du mir bitte das Lineal geben?“ Sammelt die genauen Wörter an der Tafel.',
      note: {
        mistake: 'Die Kinder halten Schulsprache für „vornehm“ und hängen nur „bitte“ an. Bei den Satzpaaren wählen sie den kürzeren Satz. Bei den erzählten Sätzen kreuzen sie eine Fassung an, die noch „und dann“ oder kleine Anfangsbuchstaben hat, oder eine, in der Teile der Handlung fehlen. „Der Junge hat die Vase kaputt gemacht“ halten manche für genauso genau wie „zerbrochen“.',
        words: 'Frag: „Weiß jemand, der nicht dabei war, was gemeint ist?“ Sag: „Auf dem Schulhof versteht dich dein Freund auch mit dem Ding. Beim Erzählen und Schreiben brauchst du das genaue Wort.“ Gib Wörter vor: zerbrechen statt kaputt machen, gießen statt Wasser drauf machen. Sag: „Beide Sprachen sind gut. Man braucht sie an verschiedenen Orten.“',
        watch: 'Das leichtere Blatt hat vier Satzpaare (etwa Turnbeutel, Vase, Papierflieger) und lässt „Gib mal das Ding da!“ genauer sagen. Das Blatt für alle verlangt zusätzlich das genaue Wort (etwa Lineal, Schere, gießt, zieht). Das schwerere Blatt lässt außerdem zu zwei erzählten Sätzen die richtige geschriebene Fassung ankreuzen: ohne „ähm“ und „und dann und dann“, mit großem Anfangsbuchstaben und Punkt und mit allen Teilen der Handlung. Beim eigenen Satz zu „Gib mal das Ding da!“ gibt es mehrere gute Lösungen; wichtig ist das genaue Wort.',
      },
    },

    // ---------------------------------------------------------------- Klasse 2: de2-erzaehlen-und-briefe
    '2:feedback-and-writing-goal#rueckmeldung': {
      title: 'Rückmeldung: Lob, Tipp und mein Schreibziel',
      objective: 'Die Kinder unterscheiden Lob, hilfreichen Tipp und verletzende Bemerkung. Sie prüfen eine Geschichte an Fragen wie „Steht da, wo sie spielt?“, geben einen passenden Tipp und wählen ein eigenes Schreibziel.',
      routine: 'Der Geschichten-Check: Du liest eine kurze eigene Geschichte vor, in der der Ort fehlt. Drei Kinder halten je eine Karte: „Wo spielt sie?“, „Spricht jemand?“, „Gibt es einen Schluss?“. Nach dem Vorlesen hebt jedes seine Karte und sagt Ja oder Nein. Dann bittest du: „Was hat dir gefallen, und hast du einen Tipp für mich?“ und antwortest auf den Tipp: „Danke, das probiere ich beim nächsten Mal.“',
      note: {
        mistake: 'Die Kinder halten „Lies langsamer“ für verletzend, weil es Kritik ist, oder „Du kannst das einfach nicht“ für einen Tipp. Beim Geschichten-Check antworten sie aus dem Gefühl („Die war gut!“), statt im Text nachzusehen. Beim Ort schließen sie aus der Handlung („Sie backen, also sind sie in der Küche“), statt nach einem genannten Ort zu suchen.',
        words: 'Sag: „Ein Tipp sagt, was man besser machen kann. Verletzend ist, was nur wehtut und nicht hilft.“ Frag: „Wo steht das im Text? Zeig mir das Wort.“ Gib die Satzanfänge vor: „Mir hat gefallen, dass …“ und „Mein Tipp: …“. Sag zum Schreibziel: „Such dir eins aus, nicht alle auf einmal.“',
        watch: 'Das leichtere Blatt: fünf Sätze als Lob, Tipp oder verletzend einordnen, die Frage und die Antwort für eine Rückmeldung finden, dann selbst ein Lob und einen Tipp schreiben. Das Blatt für alle prüft eine Geschichte an drei Fragen und lässt den passenden Tipp wählen. Das schwerere Blatt prüft eine andere Geschichte, lässt ein Schreibziel wählen und einen Anfang schreiben, der es erfüllt. Sprich vorher ab, was als Ort zählt: ein genannter Ort wie „im Garten“.',
      },
    },
    '2:fair-copy#reinschrift': {
      title: 'Reinschrift: sauber abschreiben und gestalten',
      objective: 'Die Kinder lesen Korrekturzeichen (durchgestrichenes Wort, Verbesserung in Rot, rotes Dach für ein fehlendes Wort), wählen die saubere Fassung eines verbesserten Satzes und schreiben Sätze fehlerfrei und ordentlich ab, mit Überschrift.',
      routine: 'Korrekturzeichen-Spiel: Du schreibst einen Satz mit Korrekturen an die Tafel: ein durchgestrichenes Wort, darüber das richtige in Rot, ein rotes Dach, wo ein Wort fehlt. Ein Kind liest den Satz so, wie er gemeint ist. Dann schreibst du ihn daneben ab, absichtlich mit dem durchgestrichenen Wort. Die Kinder rufen „Halt!“ und erklären, was falsch ist. Zum Schluss schreibt ein Kind die Reinschrift an.',
      note: {
        mistake: 'Die Kinder schreiben das durchgestrichene Wort mit ab oder lassen das Wort über dem Dach weg, weil es klein darüber steht. Bei der Wahl der sauberen Fassung schauen sie nur auf den Anfang des Satzes. Beim Abschreiben sind sie so auf Schönschrift aus, dass sie Wörter auslassen.',
        words: 'Sag: „Durchgestrichen heißt: Das gilt nicht mehr. Das Dach heißt: Hier kommt das Wort hin.“ Frag: „Lies den Satz so, wie er jetzt richtig ist.“ Nach dem Abschreiben: „Vergleich Wort für Wort mit dem Satz oben. Fehlt etwas?“ Zur Überschrift: „Sie steht in der Mitte über dem Text.“',
        watch: 'Das leichtere Blatt hat drei verbesserte Sätze; die Kinder wählen die saubere Fassung und schreiben den ersten Satz ab. Das Blatt für alle hat vier Sätze und lässt zwei abschreiben. Das schwerere Blatt hat drei Sätze, ein Bild und eine ganze Reinschrift mit Überschrift in der Mitte. Bewerte die Reinschrift nach Vollständigkeit und Lesbarkeit, nicht nach Schönheit allein.',
      },
    },

    // ---------------------------------------------------------------- Klasse 2: de2-gedichte-und-fluessig-lesen
    '2:my-practice-plan#mein-uebeplan': {
      title: 'Mein Übeplan: Ziel, Übeweg und Ergebnis',
      objective: 'Die Kinder lesen einen Übeplan mit Ziel, Übeweg, Übetagen und Ergebnis, wählen für ein Ziel den passenden Übeweg und schreiben einen eigenen kleinen Plan für eine Woche.',
      routine: 'Die Übeplan-Wand: An der Tafel hängt ein großer Wochenplan mit drei Spalten: Ziel, Übeweg, Ergebnis. Du trägst dein eigenes Ziel ein („Ich will das Gedicht auswendig können“) und deinen Übeweg („jeden Tag zweimal laut“). Jedes Kind bekommt eine Wäscheklammer mit seinem Namen und klammert sie an den Tag, an dem es geübt hat. Am Freitag zählt ihr: An wie vielen Tagen hast du geübt? Was ist dabei herausgekommen?',
      note: {
        mistake: 'Die Kinder zählen die Übetage falsch, weil sie leere Kästchen mitzählen. Bei „5 von 10“ geben sie die richtigen statt der nicht richtigen Wörter an, wenn nach diesen gefragt ist. Beim eigenen Plan schreiben sie ein zu großes Ziel („Ich will alles lesen“) und einen Übeweg, der nicht dazu passt.',
        words: 'Frag: „Was will Ida schaffen? Und wie übt sie dafür?“ Bei den Zahlen: „Von zehn Wörtern waren fünf richtig. Wie viele waren nicht richtig?“ Sag: „Ein gutes Ziel ist klein genug für eine Woche.“ Frag beim Übeweg: „Hilft dir eine Bastelschere, eine lange Geschichte zu verstehen? Was hilft wirklich?“',
        watch: 'Das leichtere Blatt: Idas Plan lesen (ihr Ziel erkennen, Übetage zählen) und einen eigenen Plan mit Ziel und Übeweg schreiben. Das Blatt für alle fragt nach den Übetagen, nach den nicht richtigen Wörtern und nach dem passenden Hilfsmittel für ein Leseziel. Das schwerere Blatt hat Emils Plan und zwei Abschriften aus Woche 1 und Woche 2, in denen die Kinder Fehler zählen und vergleichen. Schau, ob die Kinder „richtig“ und „nicht richtig“ auseinanderhalten.',
      },
    },
    '2:read-aloud-with-marks#vorlesen-mit-zeichen': {
      title: 'Vorlesen mit Zeichen: Takt, Pause, laut und leise',
      objective: 'Die Kinder finden Klangwörter in einem Gedicht, betonen die richtige Silbe eines Wortes und lesen eine wörtliche Rede so, wie das Redeverb es sagt: fragend, laut oder leise.',
      routine: 'Klanggedicht mit dem Körper: Ihr sprecht ein kurzes Regengedicht. Für jedes Klangwort hat die Klasse ein Geräusch: „plitsch“ mit den Fingern auf dem Tisch, „bumm“ mit dem Fuß, „huii“ mit der Stimme. Dann klatscht ihr Wörter und Namen in Silben und klatscht auf der betonten Silbe laut (Ka-NIN-chen). Zum Schluss ziehen Kinder Karten mit flüstert, ruft und fragt und sprechen denselben Satz so, wie die Karte sagt.',
      note: {
        mistake: 'Die Kinder halten jedes auffällige Wort für ein Klangwort: „Pfütze“ oder „Wind“ statt „platsch“. Beim Betonen nehmen sie die erste Silbe, weil das bei vielen Wörtern stimmt (VER-steck statt Ver-STECK). Bei „schreit“ lesen sie leise, weil sie nur auf das Satzzeichen schauen.',
        words: 'Sag: „Ein Klangwort klingt wie das Geräusch selbst.“ Frag: „Sprich das Wort zweimal, einmal so, einmal so. Wie sagt man es richtig?“ Zum Redeverb: „Schau, was vor der wörtlichen Rede steht: flüstert, ruft oder fragt. So liest du sie auch.“ Lies selbst einmal falsch vor und lass dich von den Kindern verbessern.',
        watch: 'Das leichtere Blatt: Klangwörter im Gedicht „Regen“ finden, die betonte Silbe in drei Wörtern wählen (etwa E-le-FANT) und zwei Klangwörter schreiben. Das Blatt für alle hat das Gedicht „Auf dem Hof“ mit Tierlauten und fragt, wie man nach „fragt“ oder „schreit“ liest. Das schwerere Blatt hat schwerere Betonungen (etwa Bal-KON, FE-der-ball) und lässt einen Satz mit flüstert oder ruft schreiben. Lass die Kinder jede Lösung laut sprechen.',
      },
    },

    // ---------------------------------------------------------------- Klasse 2: de2-wortarten-und-saetze
    '2:word-groups#wortgruppen': {
      title: 'Wortgruppen: Was bleibt beim Umstellen zusammen?',
      objective: 'Die Kinder erkennen Wortgruppen, die beim Umstellen zusammenbleiben, wie „die alte Katze“ oder „auf dem weichen Sofa“. Sie trennen Sätze richtig in Gruppen und stellen sie so um, dass das Verb an zweiter Stelle bleibt.',
      routine: 'Satzstreifen mit der Schere: Du schreibst „Die alte Katze schläft auf dem weichen Sofa.“ auf einen langen Streifen. Erst schneidest du falsch („Die alte | Katze schläft auf | dem …“), vier Kinder halten die Teile hoch und stellen um: Das klingt komisch. Dann schneidet ihr richtig und stellt um: „Auf dem weichen Sofa schläft die alte Katze.“ Die Klasse prüft laut: Klingt der Satz richtig?',
      note: {
        mistake: 'Die Kinder trennen nach jedem Wort oder reißen Artikel und Nomen auseinander: „Die | alte Katze“. Beim Umstellen setzen sie das Verb an den Anfang („Schläft die Katze …“), sodass eine Frage entsteht, oder ans Ende. Andere nehmen beim Umstellen einzelne Wörter aus der Gruppe heraus.',
        words: 'Frag: „Welche Wörter gehören zusammen? Kannst du sie zusammen nach vorn stellen?“ Sag: „Das Verb bleibt an der zweiten Stelle, wie ein Anker.“ Lass jede Umstellprobe laut lesen: „Klingt das wie ein richtiger Satz?“ Bei Unsicherheit: „Frag mit wer oder wo: Wer schläft? Die alte Katze. Das ist eine Gruppe.“',
        watch: 'Das leichtere Blatt lässt die richtige Trennung erkennen und einen eigenen Satz trennen. Das Blatt für alle hat zwei Trennungen und zwei Umstellungen, bei denen die Kinder die richtige Fassung wählen. Das schwerere Blatt hat drei Umstellungen und lässt „Mein bester Freund baut am Strand eine hohe Sandburg.“ zweimal umstellen. Jede Umstellung ist richtig, die das Verb an zweiter Stelle und die Gruppen ganz lässt.',
      },
    },

    // ---------------------------------------------------------------- Klasse 2: de2-richtig-schreiben
    '2:spell-frequent-words#haeufige-woerter-sicher-schreiben': {
      title: 'Häufige Wörter sicher schreiben',
      objective: 'Die Kinder schreiben häufige Wörter wie war, kommt, auch, sind, sehr, viel, sie richtig, die man nicht ganz nach Gehör schreiben kann. Sie wählen die richtige Schreibweise, setzen Wörter in Lückensätze ein und üben mit Lesen, Abdecken, Schreiben.',
      routine: 'Laufdiktat: An der Tür hängt ein Zettel mit vier häufigen Wörtern (sehr, viel, kommt, sind). Die Kinder sitzen an ihrem Platz. Jedes läuft zur Tür, liest ein Wort, merkt es sich, läuft zurück und schreibt es aus dem Kopf auf. Erst wenn alle vier Wörter dastehen, holen sie den Zettel und vergleichen Buchstabe für Buchstabe. Wer mehrmals laufen muss, darf das; es zählt, dass das Wort im Kopf ist.',
      note: {
        mistake: 'Die Kinder schreiben nach Gehör: „fiel“ statt „viel“, „ser“ statt „sehr“, „komt“ statt „kommt“, „sint“ statt „sind“. In den Lücken setzen sie „sie“ und „sind“ falsch ein, weil sie den Satz nicht zu Ende lesen. „Wir“ am Satzanfang schreiben manche klein.',
        words: 'Sag: „Diese Wörter hört man nicht ganz. Die schaut man genau an und merkt sie sich.“ Zeig die Stolperstellen: das v in viel, das h in sehr, mm in kommt, d in sind. Frag: „Wo ist die Stelle, die man nicht hört?“ Lass die Kinder die schwierige Stelle mit einer Farbe nachspuren.',
        watch: 'Das leichtere Blatt: die richtige Schreibweise für drei Wörter (etwa war, kommt, auch) und drei Wörter mit dem Abdeckfeld. Das Blatt für alle hat vier Wörter, drei Lückensätze und vier Abdeckwörter. Das schwerere Blatt hat drei Lückensätze (etwa „Der Kuchen schmeckt sehr lecker“) und zwei eigene Sätze mit den Wörtern. Sammle Fehlerwörter, die bei mehreren Kindern vorkommen, für die Wörterkartei.',
      },
    },

    // ---------------------------------------------------------------- Klasse 2: de2-lesestrategien (neue Einheit)
    '2:predict-and-check#vor-dem-lesen': {
      title: 'Vor dem Lesen: Überschrift, Bild und Textform',
      objective: 'Die Kinder erkennen vor dem Lesen an Überschrift und Bild, ob ein Text eine Geschichte, ein Sachtext oder eine Tabelle ist. Sie sagen voraus, was im Text steht, lesen und prüfen, ob ihre Vermutung stimmte.',
      routine: 'Der Textsorten-Tisch: Auf dem Tisch liegen ein Bilderbuch, ein Sachbuch über Igel und eine Bücherliste der Klasse. Alles ist bis auf Überschrift und Titelbild mit Papier abgedeckt. Ein Kind wählt eins und sagt: „Ich glaube, das ist eine Geschichte, weil …“ Dann deckt ihr auf und blättert. Zum Schluss liest du die Überschrift eines Sachtextes vor; die Kinder sagen voraus, was darin steht, und du liest weiter.',
      note: {
        mistake: 'Die Kinder halten „Wie lebt der Igel?“ für eine Geschichte, weil ein Tier vorkommt. Die Vorhersage schreiben sie erst nach dem Lesen und schreiben dann die Antwort aus dem Text hin. Stimmte die Vermutung nicht, wollen sie sie ändern, statt „stimmte nicht“ anzukreuzen.',
        words: 'Frag: „Woran erkennst du, dass das eine Geschichte ist? Ein Name? Ein Erlebnis?“ Sag: „Ein Sachtext erklärt, wie etwas ist. Eine Geschichte erzählt, was jemand erlebt.“ Vor dem Lesen: „Was glaubst du, was der Igel im Garten macht?“ Danach: „Eine Vermutung, die nicht stimmt, ist kein Fehler. Gute Leser prüfen ihre Vermutung.“',
        watch: 'Das leichtere Blatt ordnet fünf Überschriften drei Textformen zu und fragt, welchen Text das Kind lesen würde und warum. Das Blatt für alle hat zwei Formen, eine Vorhersage zu „Ein Igel im Garten“, den Text und die Prüfung „stimmte / stimmte nicht“. Das schwerere Blatt macht das mit „Der Specht klopft“ und fragt nach einem ruhigen Leseort. Die Vorhersage wird nicht bewertet, nur ob die Prüfung zum Text passt.',
      },
    },
    '2:hard-words-detective#unklare-woerter-klaeren': {
      title: 'Unklare Wörter klären: Satz, Bild oder Nachfragen',
      objective: 'Die Kinder klären ein unbekanntes Wort auf drei Wegen: aus dem Satz, aus dem Bild oder durch Nachfragen. Sie entscheiden bei jedem Wort, welcher Weg hilft, und erklären ein Wort mit eigenen Worten.',
      routine: 'Wörter-Detektive: Jedes Kind hat drei Karten: ein Satz-Zeichen, ein Bild-Zeichen und ein Fragezeichen. Du liest einen Satz vor und zeigst dazu ein Bild, etwa eine Brezel: „Im Korb liegt eine Brezel.“ Die Kinder halten die Karte hoch, die hilft. Dann ein Satz, der das Wort selbst erklärt: „Im Teich liegt Laich, also viele kleine Froscheier.“ Bei „Hefe“ hilft weder Satz noch Bild, nur Nachfragen.',
      note: {
        mistake: 'Die Kinder kreuzen immer „ich frage nach“ an, weil das am sichersten scheint, und übersehen die Erklärung im Satz nach „also“ oder „Das heißt“. Andere meinen, ein Bild helfe immer, auch wenn das Wort nicht abgebildet ist. Bei „gehen“ im Bäckertext denken sie ans Laufen.',
        words: 'Sag: „Lies den Satz weiter. Manchmal erklärt der Text das Wort selbst. Achte auf also und das heißt.“ Frag: „Siehst du das Wort auf dem Bild?“ Sag: „Wenn weder Satz noch Bild helfen, fragst du jemanden oder schaust im Lexikon nach. Das ist klug, nicht peinlich.“ Lass die Kinder das geklärte Wort mit eigenen Worten erklären.',
        watch: 'Das leichtere Blatt hat den Text „Am Teich“ mit vier Wörtern (etwa Schilf, Libelle, Laich) und fragt, wen man fragen kann. Das Blatt für alle hat „Beim Bäcker“ mit Hefe, Backstube, gehen und Brezel und lässt erklären, was „gehen“ beim Teig heißt. Das schwerere Blatt hat „Im Wald“ mit Förster, Rinde, Revier und Specht und ein eigenes unklares Wort. Wer ein Wort schon kennt, darf das sagen; der Weg zählt.',
      },
    },
    '2:what-i-knew-what-i-learned#was-weiss-ich-jetzt-neues-vorher-und-nachher': {
      title: 'Was weiß ich jetzt Neues? Vorher und nachher',
      objective: 'Die Kinder trennen beim Lesen eines Sachtextes, was sie vorher schon wussten und was sie neu erfahren. Sie prüfen, ob eine Aussage im Text steht, und sagen, was ihnen beim Verstehen geholfen hat.',
      routine: 'Das Vorher-nachher-Plakat: Ein Plakat hat zwei Spalten, „Das wusste ich schon“ und „Das weiß ich jetzt neu“. Vor dem Lesen sammelt ihr auf gelben Zetteln, was die Kinder über Eichhörnchen wissen. Du liest eine Seite aus einem Sachbuch vor. Danach kommen neue Dinge auf grüne Zettel. Prüft gemeinsam die gelben: Stand das auch im Text? Was nicht im Text stand, kommt an den Rand.',
      note: {
        mistake: 'Die Kinder schreiben bei „neu“ alles hin, was im Text steht, auch das, was sie vorher schon wussten. Bei „steht im Text oder nicht“ antworten sie mit ihrem Wissen: Eichhörnchen fressen auch Pilze, also kreuzen sie „steht im Text“ an. Manche geben nichts als bekannt an, um viel Neues zu haben.',
        words: 'Frag: „Wusstest du das schon, bevor du gelesen hast?“ Sag: „Es ist nicht schlimm, wenn du schon viel weißt. Und nicht schlimm, wenn alles neu ist.“ Bei der Prüfung: „Zeig mir den Satz im Text.“ Sag: „Etwas kann stimmen und trotzdem nicht im Text stehen.“ Frag am Ende: „Was hat dir geholfen, den Text zu verstehen?“',
        watch: 'Das leichtere Blatt: was Tom über Igel schon weiß, ein Text mit fünf Sätzen, Neues und Bekanntes trennen. Das Blatt für alle hat einen Eichhörnchentext und Aussagen, die im Text stehen oder nicht. Das schwerere Blatt hat einen Bienentext, fragt, was beim Verstehen geholfen hat (etwa Wörter markieren, die Überschrift), und lässt zu einem eigenen Thema notieren, was das Kind weiß und wissen will.',
      },
    },
    '2:research-questions-and-sources#wo-finde-ich-das-lexikon-sachbuch-kinderseite-plakat': {
      title: 'Wo finde ich das? Lexikon, Sachbuch, Kinderseite, Plakat',
      objective: 'Die Kinder entscheiden, wo man die Antwort auf eine Frage findet: im Kinderlexikon, im Sachbuch, auf einer Kinderseite, im Fahrplan oder auf einem Plakat. Sie suchen in einer Quelle eine Antwort und stellen eine eigene Frage.',
      routine: 'Der Quellen-Tisch: Auf dem Tisch liegen ein Kinderlexikon, ein Sachbuch über Dinosaurier, ein Busfahrplan, ein Plakat vom Schulfest und eine ausgedruckte Wetterseite für Kinder. Jedes Kind zieht eine Fragekarte („Wann fährt der Bus?“, „Was ist Laich?“, „Wann ist das Schulfest?“) und legt sie zur Quelle, in der die Antwort steht. Dann schlagt ihr eine Antwort wirklich nach; du liest dabei vor.',
      note: {
        mistake: 'Die Kinder wählen bei jeder Frage das Lexikon oder das Internet, weil „da alles drinsteht“. Beim Fahrplan lesen sie die erste Zahl der Tabelle statt der Zeile des richtigen Busses. Im Lexikon lesen sie nur den ersten Satz und schreiben ihn ab, auch wenn die Antwort weiter unten steht.',
        words: 'Frag: „Was willst du wissen? Eine Erklärung, eine Uhrzeit oder ein Datum?“ Sag: „Für jede Frage gibt es einen guten Ort zum Nachschauen.“ Beim Fahrplan: „Fahr mit dem Finger die Zeile von Bus 7 entlang.“ Beim Lexikon: „Lies den ganzen Eintrag. Wo steht die Antwort genau?“',
        watch: 'Das leichtere Blatt ordnet vier Fragen den Quellen zu (Dinosaurier, Bus, Laich, Schulfest) und lässt eine eigene Frage stellen. Das Blatt für alle hat zwei Zuordnungen und zwei kurze Quellen, in denen die Kinder die Antwort finden (ein Lexikoneintrag zu Laich, eine Kinderseite zum Wetter). Das schwerere Blatt fragt außerdem nach der ersten Abfahrt von Bus 7 und lässt eine eigene Frage mit dem passenden Ort zum Nachschauen notieren.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: de3-gespraeche-fuehren
    '3:dialect-colloquial-standard#dialekt-umgangssprache-standardsprache': {
      title: 'Dialekt, Umgangssprache, Standardsprache: Wann spricht man wie?',
      objective: 'Die Kinder unterscheiden Dialekt, Umgangssprache und Standardsprache an Beispielen aus dem Sächsischen, übersetzen Dialektwörter in die Standardsprache und entscheiden, wann welche Sprache passt.',
      routine: 'Drei Ecken, drei Stimmen: In drei Ecken hängen die Schilder Dialekt, Umgangssprache und Standardsprache. Du sagst denselben Satz dreimal: „Ich hab e bissl Hunger.“, „Ich hab n bisschen Hunger.“, „Ich habe ein bisschen Hunger.“ Nach jedem Satz gehen die Kinder in die passende Ecke. Danach nennt jedes Kind, das mag, ein Wort, das man in seiner Familie oder Gegend sagt, auch aus einer anderen Sprache, und alle suchen das Wort der Standardsprache.',
      note: {
        mistake: 'Die Kinder halten Dialekt für „falsch“ oder Umgangssprache für Dialekt: „Klappe“ und „jep“ ordnen sie dem Sächsischen zu, weil es nicht nach Schule klingt. Bei „Gusche“ oder „Nischel“ raten sie, statt im Satz nach Hinweisen zu suchen. Kinder aus anderen Gegenden kennen die sächsischen Wörter nicht und fühlen sich ausgeschlossen.',
        words: 'Sag: „Dialekt ist nicht falsch. Er ist die Sprache einer Gegend. Umgangssprache spricht man locker mit Freunden. Standardsprache verstehen alle, auch im Brief und im Radio.“ Frag: „Mit wem sprichst du so? Würde dich ein Kind aus Hamburg verstehen?“ Sag: „Die Blätter zeigen Sächsisch. Wie sagt man es bei uns?“',
        watch: 'Das leichtere Blatt ordnet sechs Wörter (etwa e bissl, Klappe, Gusche, Mund) den drei Sprachformen zu und lässt zwei Wörter aus Familie oder Gegend sammeln. Das Blatt für alle lässt Dialektwörter übersetzen (etwa Plinse, Gusche, nu). Das schwerere Blatt fragt außerdem, wo Standardsprache wichtig ist (einem Kind aus Hamburg den Weg erklären, ein Brief an den Bürgermeister) und wo Dialekt passt. Ein Wort aus einer anderen Familiensprache zählt genauso.',
      },
    },
    '3:clear-up-misunderstandings#missverstaendnisse-klaeren': {
      title: 'Missverständnisse klären: Worte, Tonfall, Mimik',
      objective: 'Die Kinder erkennen, dass Worte, Tonfall und Mimik etwas anderes meinen können als das, was wörtlich gesagt wird. Sie deuten Äußerungen wie „Na toll, super gemacht!“ und klären Missverständnisse mit einer freundlichen Nachfrage.',
      routine: '„Na toll!“ in drei Tönen: Du sagst „Na toll!“ dreimal: begeistert mit Lächeln, enttäuscht mit hängenden Schultern, ärgerlich mit verschränkten Armen. Die Kinder zeigen mit dem Daumen, was du meinst. Dann gibst du einem Kind eine Bitte, die es absichtlich wörtlich nimmt: „Kannst du mal das Fenster aufmachen?“ Es sagt „Ja, kann ich“ und bleibt sitzen. Sammelt Nachfragen an der Tafel: „Meinst du, ich soll …?“',
      note: {
        mistake: 'Die Kinder nehmen alles wörtlich: „Na toll, super gemacht!“ nach dem umgekippten Saft halten sie für ein Lob. Bei „Mir geht es gut“ mit gesenktem Kopf glauben sie den Worten und übersehen die Haltung. Ihr Nachfragen klingt wie ein Vorwurf: „Was soll das denn heißen?“',
        words: 'Frag: „Was hat sie gesagt, und was hat sie gemeint? Woran merkst du das?“ Sag: „Wenn Worte und Gesicht nicht zusammenpassen, frag freundlich nach.“ Gib Nachfragen vor: „Meinst du das ernst, oder machst du einen Spaß?“ und „Du siehst traurig aus. Ist wirklich alles gut?“ Sag: „Nachfragen zeigt, dass du dich kümmerst.“',
        watch: 'Das leichtere Blatt fragt bei drei Äußerungen, was gemeint ist (etwa Opas „Zieh dir was Warmes an!“, die Bitte um den Stift, das „Na toll“ nach dem Saft). Das Blatt für alle verlangt zusätzlich die passende Nachfrage, etwa zu „Ihr könnt jetzt einpacken“. Das schwerere Blatt hat Lena, die leise „Mir geht es gut“ sagt, und lässt in zwei Sätzen erklären, wie man ein Missverständnis klärt. Sprich jede Äußerung mit Tonfall vor.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: g3-words-and-their-meanings
    '3:compound-nouns-and-linking-letters#zusammengesetzte-nomen': {
      title: 'Zusammengesetzte Nomen: Grundwort und Fugenlaute',
      objective: 'Die Kinder setzen Nomen zusammen, finden das Grundwort und seinen Artikel und erkennen Fugenlaute wie -n-, -s-, -e-, -er- zwischen den Wortteilen. Sie bestimmen, ob das Bestimmungswort ein Nomen oder ein Verb ist.',
      routine: 'Der Fugen-Kleber: Auf Karten stehen Wortteile wie Blume, Topf, Hund, Hütte, Arbeit, Platz, Kind, Garten, Fuß, Ball. Dazu gibt es kleine Kleber-Karten mit n, s, e, er und eine leere. Zwei Kinder legen ihre Wörter aneinander, sprechen das neue Wort laut und probieren, welcher Kleber dazwischen muss: Blume-n-topf, Hund-e-hütte, Fuß-ball. Ein drittes Kind hält die Artikelkarte des letzten Teils hoch: der, die oder das.',
      note: {
        mistake: 'Die Kinder nehmen den Artikel vom ersten Teil: „die Blumentopf“ wegen „die Blume“. Fugenlaute lassen sie weg („Blumetopf“) oder setzen überall ein s. Bei „Spielplatz“ halten sie „Spiel“ für das Bestimmungswort aus einem Nomen, obwohl das Blatt nach dem Verb spielen fragt.',
        words: 'Sag: „Das letzte Wort ist das Grundwort. Es bestimmt den Artikel.“ Frag: „Was ist es für ein Ding? Ein Platz. Der Platz, also der Spielplatz.“ Zur Fuge: „Sprich das Wort laut. Hörst du zwischen den Teilen noch einen Laut?“ Zum Bestimmungswort: „Kann man das tun? Dann kommt es von einem Verb.“',
        watch: 'Das leichtere Blatt lässt fünf Nomen zusammensetzen und den Artikel wählen (etwa die Kleinstadt, das Schwimmbad, der Schreibtisch). Das Blatt für alle fragt nach dem Fugenlaut (etwa Blumentopf, Fußball ohne Fuge, Arbeitsplatz, Kindergarten) und nach der Wortart des Bestimmungswortes. Das schwerere Blatt hat Fugen mit e (Hundehütte, Schweinestall) und weitere Artikel (etwa das Hochhaus). Lass jedes Wort laut sprechen.',
      },
    },
    '3:superordinate-words#oberbegriffe-und-unterbegriffe': {
      title: 'Oberbegriffe und Unterbegriffe',
      objective: 'Die Kinder finden zu einer Gruppe von Wörtern den Oberbegriff, erkennen das Wort, das nicht in die Gruppe passt, und sammeln Unterbegriffe zu einem Oberbegriff wie Möbel, Werkzeug oder Fahrzeuge.',
      routine: 'Begriffe-Pyramide an der Tafel: Oben hängt eine leere Karte, darunter vier Magnetkarten: Apfel, Birne, Banane, Kirsche. Die Kinder finden den Oberbegriff Obst und schreiben ihn auf die Karte oben. Dann das Kofferspiel: „Ich packe in meinen Werkzeugkasten einen Hammer.“ Das nächste Kind wiederholt und fügt ein Werkzeug hinzu. Wer etwas einpackt, das nicht passt (eine Möhre), wird von der Klasse mit „Passt nicht!“ gestoppt.',
      note: {
        mistake: 'Die Kinder nennen statt des Oberbegriffs einen weiteren Unterbegriff („Apfel“ für Obst) oder einen zu weiten Begriff („Essen“ statt Gemüse). Beim Ausreißer streichen sie ein Wort, das ihnen fremd ist, statt eines, das nicht zur Gruppe gehört. Bei Paprika und Erbse sind sie unsicher, ob das Gemüse ist.',
        words: 'Frag: „Was haben alle Wörter gemeinsam? Wie nennt man sie alle zusammen?“ Sag: „Der Oberbegriff ist wie ein Koffer, die Unterbegriffe sind darin.“ Beim Ausreißer: „Welches Wort passt nicht in den Koffer? Warum?“ Lass die Kinder mit „weil“ begründen. Gibt es mehrere passende Oberbegriffe, frag nach dem genauesten.',
        watch: 'Das leichtere Blatt hat fünf Gruppen (etwa Obst, Musikinstrumente, Gemüse, Blumen, Möbel) und lässt einen eigenen Oberbegriff mit drei Unterbegriffen schreiben. Das Blatt für alle hat zwei Gruppen (Werkzeug, Insekten) und Reihen mit je einem Wort, das nicht passt. Das schwerere Blatt hat Fahrzeuge und Kleidung, zwei Ausreißer und vier Unterbegriffe zu „Möbel“. Achte darauf, ob die Kinder ihren Ausreißer begründen können.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: de3-wortarten-genauer
    '3:past-tense-verbs#zeitstufen': {
      title: 'Zeitstufen: gestern, früher, jetzt, morgen',
      objective: 'Die Kinder ordnen Zeitangaben wie gestern, früher, im Moment, nächste Woche der Vergangenheit, Gegenwart oder Zukunft zu und kreisen die Verbform ein, die zur Zeitangabe passt: „Gestern spielten wir“, „Jetzt mache ich“.',
      routine: 'Drei Zeitkisten: Drei Kisten tragen die Schilder Vergangenheit, Gegenwart und Zukunft. Du hast Dinge dabei: ein altes Foto aus deiner Kindheit, den Stundenplan von heute und eine Einladung für nächste Woche. Kinder legen jedes Ding in die passende Kiste und sagen einen Satz dazu: „Früher wohnte meine Lehrerin in …“, „Jetzt haben wir Deutsch.“ Danach ziehen sie Karten mit Zeitangaben (gestern, übermorgen, im Moment) und legen sie dazu.',
      note: {
        mistake: 'Die Kinder hören bei „Letzte Woche“ nur „Woche“ und wählen die Gegenwart. Beim Ankreuzen der Zeitangaben nehmen sie auch „schnell“ oder „laufen“ mit, weil die Wörter nach Bewegung und Zeit klingen. „Früher“ und „vorhin“ ordnen sie unsicher zu. Im eigenen Satz über gestern steht das Verb in der Gegenwart.',
        words: 'Frag: „Wann passiert das? Schon vorbei, gerade jetzt oder erst noch?“ Sag: „Die Zeitangabe verrät, welche Verbform passt.“ Lies jeden Satz mit der gewählten Form laut: „Gestern spielen wir? Klingt das richtig?“ Sag: „Gestern, früher, vorhin, letzte Woche: schon vorbei. Morgen, übermorgen, nächste Woche: kommt noch.“',
        watch: 'Das leichtere Blatt lässt in fünf Sätzen die passende Verbform einkreisen (etwa „Gestern spielten …“, „Im Moment klingelt …“). Das Blatt für alle hat drei Verbformen, lässt unter mehreren Wörtern die Zeitangaben ankreuzen und drei Zeitangaben den Zeitstufen zuordnen. Das schwerere Blatt ordnet sechs Zeitangaben zu und lässt je einen Satz über gestern und über jetzt schreiben. Prüfe beim Satz über gestern die Verbform.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: de3-saetze-untersuchen
    '3:sentence-types-and-effect#satzarten-und-ihre-wirkung': {
      title: 'Vier Satzarten: Aussage, Frage, Ausruf, Aufforderung',
      objective: 'Die Kinder erkennen Aussage, Frage, Ausruf und Aufforderung, setzen das passende Satzzeichen und beschreiben, was ein Satz bewirkt: Er teilt etwas mit, fragt, zeigt ein starkes Gefühl oder will, dass jemand etwas tut.',
      routine: 'Drei Reifen, vier Satzarten: Auf dem Boden liegen drei Reifen mit Punkt, Fragezeichen und Ausrufezeichen. Du sprichst Sätze mit deutlicher Stimme: „Das Meer ist blau.“ „Wie spät ist es?“ „Hurra, Ferien!“ „Komm schnell her!“ Ein Kind springt in den passenden Reifen. Landet es beim Ausrufezeichen, fragt die Klasse: „Zeigt der Satz ein Gefühl, oder soll jemand etwas tun?“ Das Kind jubelt oder führt die Aufforderung aus.',
      note: {
        mistake: 'Die Kinder halten jeden Satz mit Ausrufezeichen für einen Ausruf, auch „Gib mir sofort den Ball zurück!“. Fragen ohne Fragewort („Kommst du mit?“) erkennen sie schlechter. Bei „Igitt, eine Spinne“ setzen sie einen Punkt, weil der Satz kurz ist. Bei der Wirkung wiederholen sie nur den Namen der Satzart.',
        words: 'Sag: „Ausruf und Aufforderung haben beide ein Ausrufezeichen. Der Ausruf zeigt ein Gefühl. Die Aufforderung will, dass jemand etwas tut.“ Frag: „Muss jetzt jemand etwas tun?“ Lies jeden Satz mit passender Stimme vor und lass die Kinder ihn nachsprechen. Frag zur Wirkung: „Was soll der Zuhörer fühlen oder tun?“',
        watch: 'Das leichtere Blatt ordnet sechs Sätze den vier Satzarten zu und lässt eine Aussage und eine Frage schreiben. Das Blatt für alle lässt Sätze drei Satzarten zuordnen und das fehlende Satzzeichen setzen (etwa nach „Igitt, eine Spinne“). Das schwerere Blatt fragt nach der Wirkung (etwa bei „Hurra“ und „Komm schnell her“) und lässt eine Aufforderung und eine Frage schreiben. Lass die Kinder ihre Sätze mit passender Stimme vorlesen.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: de3-berichten-und-beschreiben
    '3:write-a-letter-or-invitation#eine-bitte-an-die-schulleitung-schreiben': {
      title: 'Eine Bitte an die Schulleitung schreiben',
      objective: 'Die Kinder kennen die Teile eines förmlichen Briefes: Ort und Datum, Anrede, Bitte mit Begründung, Gruß und Unterschrift. Sie wählen eine überzeugende Begründung und schreiben eine eigene Bitte an die Schulleitung.',
      routine: 'Die Schulleitung am Pult: Ein Kind sitzt mit einem Namensschild „Schulleitung“ am Pult. Zwei Kinder tragen dieselbe Bitte vor, eins mit schwacher Begründung („Wir wollen ein Regal, weil wir das wollen“), eins mit einer guten („weil unsere Bücher auf dem Boden liegen und kaputtgehen“). Die Schulleitung sagt, welche Bitte sie überzeugt, und warum. Danach legt ihr die fünf Teile eines zerschnittenen Briefes in die richtige Reihenfolge.',
      note: {
        mistake: 'Die Kinder schreiben „Hallo Frau Schulz“ oder „Liebe Frau Schulz“ und schließen mit „Tschüss“. Ort und Datum setzen sie ans Ende oder vergessen sie. Die Begründung bleibt allgemein: „weil das toll wäre“. Die höfliche Anrede im Brieftext schreiben sie klein.',
        words: 'Sag: „An die Schulleitung schreibst du förmlich: Sehr geehrte Frau Schulz, und am Schluss Mit freundlichen Grüßen.“ Frag: „Warum sollte sie Ja sagen? Was hat die ganze Klasse davon?“ Lass die Kinder die Begründung mit „weil“ prüfen. Sag: „Im Brief an Erwachsene schreibt man die höfliche Anrede groß.“',
        watch: 'Das leichtere Blatt lässt fünf Briefteile ordnen (Ort und Datum, Anrede, Bitte, Gruß, Unterschrift „Ihre Klasse 3b“), die förmliche Anrede wählen und eine eigene Bitte mit Begründung schreiben. Das Blatt für alle fragt nach der überzeugenden Begründung (etwa für ein Regal oder einen Zoobesuch) und nach dem passenden Gruß. Das schwerere Blatt lässt einen ganzen Brief schreiben. Wenn die Schulleitung wirklich antwortet, erleben die Kinder, wozu Briefe da sind.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: de3-buecher-vorstellen
    '3:book-presentation#vortrag-vorbereiten': {
      title: 'Vortrag vorbereiten: Mittel, Pausen und Haltung',
      objective: 'Die Kinder wählen für einen Vortrag das passende Mittel (Diagramm, Gegenstand, Stichwortkarte, Landkarte), wissen, was beim Vortragen hilft, und üben eine Atemübung und Pausen an den Satzenden.',
      routine: 'Die Mittel-Kiste: In einer Kiste liegen ein Säulendiagramm auf Papier, ein Kreisel, ein Stapel Stichwortkarten und eine Weltkarte. Du nennst Themen: „Unsere Haustiere“, „So dreht sich ein Kreisel“, „Australien“. Ein Kind holt das passende Mittel und sagt, warum. Dann macht ihr gemeinsam die Atemübung: gerade hinstellen, durch die Nase einatmen, kurz anhalten, durch den Mund ausatmen. Zum Schluss liest ein Kind einen Satz ohne und mit Pause am Punkt.',
      note: {
        mistake: 'Die Kinder wählen das Mittel, das am schönsten aussieht, statt das, das dem Zuhörer hilft. Viele glauben, schnelles Ablesen vom Blatt zeige gute Vorbereitung. Auf die Stichwortkarte schreiben sie ganze Sätze, und die Schrägstriche für Pausen setzen sie mitten in den Satz statt an das Satzende.',
        words: 'Frag: „Was hilft deinen Zuhörern, dich zu verstehen?“ Sag: „Ein Stichwort erinnert dich. Den Satz sagst du dann frei.“ Zu den Pausen: „Am Satzende atmest du, schaust hoch und machst weiter.“ Sag vor dem Vortrag: „Aufregung ist normal. Die Atemübung hilft.“ Lob genau: „Du hast nach jedem Satz eine Pause gemacht.“',
        watch: 'Das leichtere Blatt lässt für drei Themen das passende Mittel wählen und eine Wahl mit „weil“ begründen. Das Blatt für alle fragt, was beim Vortragen hilft (etwa laut und deutlich sprechen, Pausen) und was nicht (Kaugummi, schnell ablesen), und lässt die Karte ankreuzen, auf der die Pausenstriche an den Satzenden stehen. Das schwerere Blatt lässt die Schritte der Atemübung ordnen und einen eigenen Vortrag planen: Thema, Mittel, drei Stichwörter.',
      },
    },
    '3:find-a-book-in-the-library#in-der-buecherei': {
      title: 'In der Bücherei: Plan, Regalschild und Signatur',
      objective: 'Die Kinder lesen einen Büchereiplan, finden das Regal für ein Buch und verstehen eine Signatur aus Regalbuchstaben und den ersten drei Buchstaben vom Nachnamen der Autorin oder des Autors. Sie ordnen Namen nach dem Alphabet.',
      routine: 'Die Klassenbücherei: Ihr baut aus euren Klassenbüchern eine kleine Bücherei mit Regalschildern wie Tiere, Comics, Märchen und Sachbücher. Jedes Buch bekommt einen Zettel mit seiner Signatur: Regalbuchstaben und die ersten drei Buchstaben des Nachnamens. Dann ist Bücherei-Rallye: Jedes Kind zieht eine Karte mit Titel und Autor, findet das Regal, dann nach dem Alphabet das Buch, und bringt es dir. Danach besucht ihr, wenn es geht, die Schul- oder Stadtbücherei.',
      note: {
        mistake: 'Die Kinder suchen nach dem Titel statt nach dem Nachnamen, oder sie nehmen die ersten Buchstaben vom Vornamen. Beim Ordnen nach dem Alphabet schauen sie nur auf den ersten Buchstaben: Bauer und Becker sind für sie gleich. Den Plan lesen sie nur über die Bilder und verwechseln Regale mit ähnlichen Bildern.',
        words: 'Sag: „Die Signatur ist die Adresse des Buches. Erst das Regal, dann die ersten drei Buchstaben vom Nachnamen.“ Frag: „Bauer und Becker fangen beide mit B an. Welcher Buchstabe entscheidet jetzt?“ Sag: „Wenn du ein Buch zu einem Thema suchst, gehst du zum passenden Regal oder fragst in der Bücherei nach.“',
        watch: 'Das leichtere Blatt hat einen Plan mit fünf Regalen und lässt für vier Bücher das Regal finden. Das Blatt für alle hat einen anderen Plan und lässt Namen nach dem Alphabet ordnen (etwa Bauer, Becker, Fischer). Das schwerere Blatt fragt außerdem, wo Richter zwischen Hoffmann und Schmidt steht, und wie man ein Buch zu einem Thema findet. Der Plan ändert sich je Blatt: Lass die Kinder immer zuerst den Plan lesen.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: de3-gedichte-vorlesen-theater
    '3:perform-a-play#rollenbiografie-und-geraeuschepartitur': {
      title: 'Rollenbiografie und Geräuschepartitur',
      objective: 'Die Kinder lesen eine Rollenbiografie, füllen einen Steckbrief und überlegen, wie sie die Figur spielen. Sie lesen eine Geräuschepartitur, beschreiben, wie die Geräusche wirken, und machen sie selbst.',
      routine: 'Der heiße Stuhl: Du setzt dich als Gans Greta auf einen Stuhl, mit einem gelben Tuch um den Hals, und sprichst laut und aufgeregt. Die Kinder fragen: „Wie alt bist du? Wo wohnst du? Was magst du nicht?“ Du antwortest nach der Rollenbiografie. Danach sitzt ein Kind auf dem heißen Stuhl. Zum Schluss dirigierst du eine Geräuschepartitur nur mit dem Körper: Fingerkuppen für Regen, Füße für Schritte, Summen für eine Glocke.',
      note: {
        mistake: 'Die Kinder schreiben in den Steckbrief, was sie selbst über Gänse wissen, statt was die Rollenbiografie sagt. Beim Spielen ahmen sie nur das Tier nach und achten nicht auf Angaben wie „spricht laut und aufgeregt“. Bei der Partitur nennen sie das Geräusch, aber nicht seine Wirkung: dass das Knarren der Tür unheimlich macht.',
        words: 'Frag: „Was steht in der Rollenbiografie? Zeig mir die Stelle.“ Sag: „Eine Rolle spielst du so, wie die Biografie sie beschreibt: wie sie spricht, was sie mag.“ Zur Partitur: „Welches Gefühl macht das Geräusch? Wird es gemütlich oder gruselig?“ Frag: „Womit kannst du das Geräusch machen, ohne Instrument?“',
        watch: 'Das leichtere Blatt hat die Rollenbiografie der Gans Greta, einen Steckbrief und ein Bild der Figur zum Malen. Das Blatt für alle lässt zwei Steckbriefzeilen füllen, ordnet Geräusche der Partitur „Der Morgen auf dem Land“ zu und fragt, wie man Greta spielt. Das schwerere Blatt hat die Partitur „Das alte Haus“ mit Wirkung und Geräuschmachern und lässt den Bären Bruno mit sich selbst vergleichen. Jede passende Spielidee zählt.',
      },
    },
    '3:measure-reading-fluency#lesetempo-und-lesepass': {
      title: 'Lesetempo und Lesepass: Wörter pro Minute',
      objective: 'Die Kinder lesen ab, wie viele Wörter ein Kind in einer Minute gelesen hat, ziehen Fehler ab und vergleichen mit der Vorwoche. Sie lesen selbst eine Minute und tragen das Ergebnis in einen Lesepass ein.',
      routine: 'Die Minute mit der Stoppuhr: Zu zweit mit einer Stoppuhr. Ein Kind liest einen Übungstext mit Wortzahlen am Zeilenende eine Minute laut vor, das andere tippt bei jedem Fehler leise auf den Tisch und legt beim Signal den Finger auf das letzte Wort. Dann zählt ihr: Zahl am Ende der letzten ganzen Zeile, dazu die Wörter bis zum Finger, minus Fehler. Jeder trägt sein Ergebnis in seinen eigenen Lesepass ein.',
      note: {
        mistake: 'Die Kinder zählen alle Wörter vom Anfang an neu, statt die Zahl am Zeilenende zu nutzen. Fehler ziehen sie nicht ab oder zählen sie doppelt. Beim Vergleich mit der Vorwoche rechnen sie die neue Zahl plus die alte. Manche lesen so schnell, dass sie nichts mehr verstehen, nur um viele Wörter zu schaffen.',
        words: 'Sag: „Die Zahl am Ende der Zeile sagt dir, wie viele Wörter bis dahin stehen. Dann zählst du nur noch die letzten.“ Frag: „Wie viele Wörter hast du richtig gelesen?“ Sag: „Du vergleichst dich nur mit dir selbst von letzter Woche.“ Und: „Schnell ist nur gut, wenn du noch verstehst, was du liest.“',
        watch: 'Das leichtere Blatt: Noah liest eine Minute; die Kinder lesen ab, wie viele Wörter es waren, zählen den Fehler und lesen dann selbst eine Minute. Das Blatt für alle zieht bei Elif die Fehler ab und vergleicht mit der Vorwoche. Das schwerere Blatt liest einen Lesepass mit Säulen für vier Wochen (schnellste Woche, Zuwachs) und lässt eigene Werte eintragen und überlegen, wie man flüssiger liest. Häng keine Ergebnisse aus.',
      },
    },
    '3:read-aloud-in-tandem#lautlese-tandem': {
      title: 'Lautlese-Tandem: Chor, Echo, Partner',
      objective: 'Die Kinder kennen die Rollen im Lautlese-Tandem: Der Trainer liest leise mit, zeigt mit dem Finger, lobt und hilft; der Leser liest allein weiter, sobald er klopft. Sie unterscheiden Chor-, Echo-, Tandem- und stilles Lesen und schätzen ihr Lesen ein.',
      routine: 'Drei Leseweisen vorgemacht, mit einem kurzen Gedicht an der Tafel. Chorlesen: Alle lesen gleichzeitig mit dir. Echolesen: Du liest eine Zeile, die Klasse wiederholt sie wie ein Echo. Tandem: Du bist Trainerin, ein Kind ist Leser. Ihr lest zusammen, bis das Kind auf den Tisch klopft und allein weiterliest; bei einem Stolperwort sagst du es leise vor, und am Ende lobst du eine Stelle.',
      note: {
        mistake: 'Die Kinder verwechseln die Rollen: Der Trainer liest laut weiter, obwohl der Leser allein lesen will, oder verbessert jeden kleinen Fehler mit lauter Stimme. Das Klopfzeichen vergessen sie. Stilles Lesen halten sie für Tandemlesen, weil der Trainer still mitliest. Bei der Selbsteinschätzung kreuzen viele vorher und nachher dasselbe an.',
        words: 'Sag: „Der Leser bestimmt. Wenn er klopft, liest er allein. Der Trainer hört zu und hilft nur bei einem Stolperwort.“ Frag nach dem Lesen: „Was hat dein Leser gut gemacht?“ Gib einen Satzanfang vor: „Du hast schön betont bei …“ Bei der Selbsteinschätzung: „Stockst du jetzt weniger als vorher? Hör auf dich selbst.“',
        watch: 'Das leichtere Blatt lässt sechs Sätze den Rollen Leser oder Trainer zuordnen. Das Blatt für alle hat vier Rollensätze und lässt Chorlesen, stilles Lesen und Echolesen erkennen. Das schwerere Blatt fragt nach Tandemlesen und stillem Lesen, lässt Partner und Text planen und das eigene Lesen vorher und nachher einschätzen (Stocken, Betonung, Tempo). Bilde die Paare so, dass der Trainer etwas sicherer liest als der Leser.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: de3-medien-und-quellen
    '3:search-words#mit-der-kindersuchmaschine-suchen-und-notieren': {
      title: 'Mit der Kindersuchmaschine suchen und notieren',
      objective: 'Die Kinder machen aus einer Frage Suchwörter, wählen in einer Trefferliste den Treffer, der die Frage beantwortet, statt Werbung oder eines anderen Themas, und notieren die Antwort mit der Angabe, wo sie sie gefunden haben.',
      routine: 'Trefferliste aus Papier: Für die Frage „Wie machen Bienen Honig?“ hast du sechs Karten wie Suchtreffer gestaltet: eine Kinderseite mit Sachwissen, eine Anzeige für einen Honigladen, ein Liedtext über Bienen, eine Seite über Hummeln, eine Werbung für Malkästen, ein Lexikoneintrag. Zu dritt sortieren die Kinder die Karten in drei Stapel: beantwortet die Frage, Werbung, anderes Thema. Danach sucht ihr gemeinsam am Whiteboard in einer Kindersuchmaschine wie fragFINN oder Blinde Kuh.',
      note: {
        mistake: 'Die Kinder tippen die ganze Frage ein oder nur ein Wort („Spinne“) und bekommen zu viele Treffer. Sie nehmen den obersten Treffer, auch wenn es eine Anzeige ist, oder den mit dem schönsten Bild. Beim Notieren schreiben sie ganze Sätze ab und vergessen, wo sie die Antwort gefunden haben.',
        words: 'Frag: „Welche zwei oder drei Wörter sind in deiner Frage am wichtigsten?“ Sag: „Eine Anzeige will dir etwas verkaufen. Sie beantwortet deine Frage nicht.“ Beim Notieren: „Schreib kurz auf, was du gelernt hast, und darunter: Gefunden bei …“ Sag: „Kindersuchmaschinen zeigen Seiten, die für Kinder geprüft sind.“',
        watch: 'Das leichtere Blatt lässt zu drei Fragen die Suchwörter wählen (etwa Spinne Beine) und für eine eigene Frage Suchwörter finden. Das Blatt für alle hat eine Trefferliste zu „Warum ist der Himmel blau?“ mit einem passenden Treffer, einer Anzeige für Malkästen und einem Treffer zum Himmel-Malen. Das schwerere Blatt hat eine Trefferliste zu Bienen und Honig (Sachwissen, Liedtext, Anzeige), lässt die richtige Information für ein Plakat ankreuzen und sie mit „Gefunden bei“ notieren. Prüfe, ob die Kinder den Treffer nach dem Inhalt wählen, nicht nach dem Platz in der Liste.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: de3-lernen-und-praesentieren
    '3:compare-solutions-and-team-feedback#loesungen-vergleichen-und-feedback-im-team': {
      title: 'Lösungen vergleichen und Feedback im Team',
      objective: 'Die Kinder vergleichen zwei Lösungen derselben Aufgabe, finden, was fehlt oder zu viel ist, und übernehmen Gutes. Sie unterscheiden hilfreiches von verletzendem Feedback und geben einem Team Lob und Tipp zu Lösung, Lernweg oder Zusammenarbeit.',
      routine: 'Zwei Plakate nebeneinander: Zwei Gruppen haben dieselbe Aufgabe gelöst, alle Nomen in einem Satz zu finden; ihre Plakate hängen nebeneinander. Die Klasse vergleicht: Was haben beide? Was fehlt bei einem? Was ist zu viel? Dann sagt jede Gruppe der anderen einen Satz mit „Uns gefällt, dass …“ und einen mit „Unser Tipp: …“. Du schreibst mit, und die Gruppe entscheidet, was sie übernimmt.',
      note: {
        mistake: 'Die Kinder finden nur, was fehlt, aber nicht, was zu viel ist: dass „einen“ kein Nomen ist, übersehen sie. Feedback wie „Das war total schlecht“ halten manche für ehrlich und deshalb hilfreich. Beim Sortieren verwechseln sie Lernweg und Lösung: „Wir haben farbig unterstrichen“ ordnen sie der Lösung zu.',
        words: 'Sag: „Hilfreich ist ein Feedback, wenn das Team danach weiß, was es besser machen kann.“ Frag: „Was hat das Team gemacht, und was ist dabei herausgekommen?“ Erklär: „Lernweg ist, wie ihr gearbeitet habt. Lösung ist, was herauskam. Zusammenarbeit ist, wie ihr miteinander umgegangen seid.“ Schreib die Satzanfänge an die Tafel.',
        watch: 'Das leichtere Blatt vergleicht die Lösungen von Pia und Finn zu einem Nomen-Satz (bei einer fehlt etwas, bei der anderen ist etwas zu viel) und fragt, was das Kind übernimmt. Das Blatt für alle lässt hilfreiches Feedback erkennen und einen Feedbackbogen ausfüllen. Das schwerere Blatt sortiert sechs Aussagen nach Lernweg, Lösung und Zusammenarbeit und lässt ein Lob und einen Tipp an ein Team schreiben.',
      },
    },
    '3:reflect-on-learning#lernberatung-uebeplan-und-lerntagebuch': {
      title: 'Lernberatung, Übeplan und Lerntagebuch',
      objective: 'Die Kinder lesen ein Lerngespräch und nehmen die Tipps heraus, wählen zu einem Lernziel die passende Hilfe, führen einen Übeplan für eine Woche und ordnen Lerntagebuch-Einträge nach dem Datum. Sie schreiben einen eigenen Eintrag.',
      routine: 'Das Lerngespräch vorspielen: Du bist Lernberaterin, ein Kind spielt Jonas, der beim Vorlesen stockt. Du fragst: „Was fällt dir schwer? Was hast du schon probiert?“ und gibst zwei Tipps. Die Klasse hält bei jedem Tipp den Daumen hoch. Danach spannt ihr eine Lerntagebuch-Wäscheleine: Kinder klammern Karten mit Datum und Eintrag in der richtigen Reihenfolge auf, von September bis November.',
      note: {
        mistake: 'Die Kinder nennen als Tipp alles, was im Gespräch gesagt wird, auch das, was Jonas selbst erzählt. Beim Ordnen nach dem Datum sortieren sie nur nach dem Tag (3., 12., 21., 27.) und übersehen den Monat. Ihr eigener Eintrag bleibt allgemein: „Heute war gut.“',
        words: 'Frag: „Was soll Jonas jetzt anders machen? Welche zwei Tipps bekommt er?“ Sag: „Ordne zuerst nach dem Monat, dann im selben Monat nach dem Tag.“ Zum eigenen Eintrag: „Was hast du geübt? Wie hast du geübt? Was hat geholfen?“ Sag: „Im Lerntagebuch siehst du später, wie viel du schon gelernt hast.“',
        watch: 'Das leichtere Blatt lässt zwei Tipps aus dem Lerngespräch finden und einen nächsten Schritt wählen. Das Blatt für alle verbindet Lernziele mit Hilfen (etwa Satzzeichen: laut vorlesen und hören, wo die Stimme sinkt) und lässt einen Übeplan von Montag bis Donnerstag führen. Das schwerere Blatt ordnet vier Einträge aus September und November nach dem Datum und lässt einen eigenen Eintrag schreiben.',
      },
    },
    '3:describe-thinking-steps#denkschritte': {
      title: 'Denkschritte: Ich beobachte, ich vermute, ich schließe',
      objective: 'Die Kinder unterscheiden beobachten, vermuten und schließen, lösen Logikrätsel Schritt für Schritt mit einer Tabelle und beschreiben ihren Denkweg mit „Ich beobachte …, ich vermute …, also …“.',
      routine: 'Das Haustier-Rätsel live: Drei Kinder stehen vorn, jedes hält verdeckt eine Karte mit einem Tier: Hase, Katze, Fisch. Du liest Hinweise vor, etwa: „Ali hat kein Tier mit Fell.“ An der Tafel steht eine Tabelle; die Klasse setzt ein Kreuz, wo es nicht passt, und einen Haken, wo es sicher ist. Erst danach decken die Kinder auf. Zum Schluss sagt die Klasse den Denkweg mit den Satzbausteinen „Ich beobachte …“, „Ich vermute …“, „Also …“.',
      note: {
        mistake: 'Die Kinder halten eine Vermutung für einen Schluss: „Ich glaube, der Ball …“ ordnen sie dem Schließen zu. „Die Straße ist nass“ ordnen sie dem Vermuten zu, weil sie gleich an Regen denken. Beim Rätsel raten sie das Ergebnis, ohne die Tabelle zu füllen, und können ihren Weg dann nicht erklären.',
        words: 'Sag: „Beobachten heißt: Das sehe ich. Vermuten heißt: Das könnte sein. Schließen heißt: Das muss so sein, weil …“ Frag: „Woher weißt du das sicher?“ Beim Rätsel: „Was ist ganz sicher nicht? Mach dort ein Kreuz.“ Sag: „Ein Kreuz ist auch ein Ergebnis. Es hilft dir beim nächsten Schritt.“',
        watch: 'Das leichtere Blatt sortiert sechs Sätze nach beobachten, vermuten und schließen (etwa „Die Straße ist nass“, „Vielleicht hat es geregnet“). Das Blatt für alle hat ein Rätsel mit drei Kindern und drei Tieren und einen Schluss zum Montag. Das schwerere Blatt hat ein Rätsel mit vier Kindern und vier Tieren und lässt die Denkschritte aufschreiben. Prüfe den Denkweg, nicht nur das Ergebnis.',
      },
    },
    '3:class-survey#was-liest-du-gern-umfrage-und-buchtipp': {
      title: 'Was liest du gern? Umfrage und Buchtipp',
      objective: 'Die Kinder lesen eine Strichliste mit Fünferbündeln aus, finden die beliebteste Buchart, vergleichen Anzahlen und schreiben einen Buchtipp mit Titel, Buchart und Begründung.',
      routine: 'Bücher-Säulen: Jedes Kind bringt ein Lieblingsbuch mit oder holt eins aus der Leseecke. Auf dem Boden liegen Karten: Krimi, Comic, Sachbuch, Tiergeschichte, Abenteuer, Märchen. Die Kinder stapeln ihre Bücher bei der passenden Karte, und so entsteht ein Säulendiagramm aus Büchern: Welcher Stapel ist am höchsten? Dann schreibt ihr dieselben Zahlen als Strichliste mit Fünferbündeln an die Tafel. Zum Schluss stellt ein Kind sein Buch in einer halben Minute vor.',
      note: {
        mistake: 'Die Kinder zählen ein Fünferbündel als vier Striche, weil sie den Querstrich nicht mitzählen, oder als sechs. Bei „Wie viele mehr?“ geben sie eine der beiden Zahlen an statt des Unterschieds. Bei der Gesamtzahl vergessen sie eine Zeile. Im Buchtipp steht nur „weil es gut ist“.',
        words: 'Sag: „Ein Bündel sind fünf Striche: vier senkrecht, einer quer.“ Frag: „Wie viele Kinder mögen Krimis, wie viele Tiergeschichten? Wie viele sind das mehr?“ Zum Buchtipp: „Was genau gefällt dir? Spannung, eine lustige Figur, viele Bilder?“ Sag: „Ein guter Buchtipp macht anderen Lust zu lesen.“',
        watch: 'Das leichtere Blatt fragt nach der beliebtesten Buchart und nach zwei Anzahlen und lässt das Lieblingsbuch mit Grund nennen. Das Blatt für alle vergleicht zwei Bucharten und ordnet einen Buchtipp einer Buchart zu. Das schwerere Blatt fragt außerdem, wie viele Kinder insgesamt befragt wurden, und lässt einen ganzen Buchtipp schreiben (Titel, Buchart, weil). Die Zahlen sind auf jedem Blatt andere.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: de3-rechtschreibung-trainieren
    '3:frequent-words-by-heart#merkwoerter-sicher-schreiben': {
      title: 'Merkwörter sicher schreiben: denn, wenn, weil, nämlich',
      objective: 'Die Kinder schreiben Merkwörter wie nämlich, plötzlich, vielleicht, denn, wenn und weil richtig. Sie setzen weil, denn und wenn passend in Sätze ein und achten dabei auf die Stellung des Verbs.',
      routine: 'Bindewort-Brücken: Zwei Satzstreifen liegen auf dem Boden: „Wir bleiben drinnen.“ und „Es stürmt draußen.“ Dazwischen legt ein Kind eine Brückenkarte: weil oder denn. Bei „weil“ wandert das Verb ans Ende: Ein Kind schneidet „stürmt“ ab und legt es hinter „draußen“: „weil es draußen stürmt“. Bei „denn“ bleibt alles, wie es ist: „denn es stürmt draußen“. Ihr sprecht beide Sätze laut. Dann schreibst du „nämlich“ groß an die Tafel und streichst ein falsches h durch: Es gehört nicht hinein.',
      note: {
        mistake: 'Die Kinder schreiben „nähmlich“ mit h, „plözlich“ ohne t, „fieleicht“ mit f oder „wen“ statt „wenn“. Sie setzen „denn“ ein, obwohl das Verb am Ende steht, oder „weil“ vor einen Satz mit dem Verb an zweiter Stelle. „Wenn“ und „wen“ klingen gleich, und die Kinder unterscheiden sie nicht.',
        words: 'Sag: „Nämlich hat kein h, auch wenn man das ä lang spricht.“ Frag: „Wo steht das Verb, am Ende oder an zweiter Stelle? Dann weißt du, ob weil oder denn passt.“ Sag: „Wenn mit zwei n: Wenn es regnet. Wen mit einem n fragt nach einer Person.“ Lass die Kinder die schwierige Stelle in jedem Merkwort farbig markieren.',
        watch: 'Das leichtere Blatt lässt die richtige Schreibweise von nämlich, weil und denn wählen und drei Merkwörter mit dem Abdeckfeld üben (etwa vielleicht, plötzlich). Das Blatt für alle hat Lückensätze, in denen die Stellung des Verbs zwischen weil und denn entscheidet. Das schwerere Blatt hat Lückensätze mit Wenn, denn und Plötzlich und achtet auf Großschreibung am Satzanfang. Lies jeden fertigen Lückensatz laut; das Ohr hilft bei weil und denn.',
      },
    },
    '3:lengthen-for-every-case#verlaengern-und-doppelkonsonant': {
      title: 'Verlängern und Doppelkonsonant: gemischt trainieren',
      objective: 'Die Kinder entscheiden am Wortende durch Verlängern, ob b oder p, d oder t, g oder k steht, und hören am kurzen oder langen Vokal, ob ein doppelter Konsonant folgt. Sie wählen das passende Werkzeug und begründen es.',
      routine: 'Zwei Werkzeug-Stationen: An Station 1 sagt ein Kind das kurze Wort und hüpft beim Verlängern einen Schritt vor: „Kind – Kin-der, ich höre d.“ An Station 2 sprechen die Kinder das Wort deutlich und zeigen den Vokal: kurz mit einer schnellen Faust, lang mit einem langen Arm. Teller: kurz, also ll. Rose: lang, also ein s. Dann bekommt jede Gruppe Lückenwort-Karten wie Kin_, Te__er, Ro_e und muss erst die Station wählen, dann lösen.',
      note: {
        mistake: 'Die Kinder wenden jedes Werkzeug auf jedes Wort an: Bei „Teller“ verlängern sie, statt auf den kurzen Vokal zu hören. Bei „Nase“ und „Rose“ schreiben sie ss, weil sie den Vokal nicht genau hören. „Dieb“ schreiben sie mit p und „rund“ mit t, weil sie nur auf das Wortende hören. Als Begründung nennen sie die Regel, aber nicht das verlängerte Wort.',
        words: 'Frag zuerst: „Wo ist die unsichere Stelle? Am Wortende oder in der Mitte nach dem Vokal?“ Sag: „Am Wortende hilft verlängern: eine Silbe mehr, dann hörst du es.“ Und: „Klingt der Vokal kurz, kommen oft zwei Konsonanten.“ Lass die Kinder ihre Begründung so sagen: „Dieb, weil: die Diebe.“',
        watch: 'Das leichtere Blatt übt nur das Verlängern (etwa Kind, Korb, Zug, rund, Brot). Das Blatt für alle hat drei Verlängerwörter und vier Wörter, bei denen die Kinder entscheiden, ob ein Konsonant doppelt steht (etwa Nase, Teller, Rose, Boden). Das schwerere Blatt mischt beides und verlangt für jedes Wort die Begründung: verlängern oder kurzer Vokal. Achte darauf, ob die Kinder erst die Stelle bestimmen und dann das Werkzeug wählen.',
      },
    },
  },
};
