'use strict';
/**
 * Lehrerhinweise, Deutsch, Deutsch Klasse 3: die 55 Stunden der Stage F-4 (Daily Teaching System), die das ganze
 * dritte Schuljahr füllen: Gespräche führen (Klassenrat, Ich-Botschaften, Diskutieren, Meinung, Nachfragen, du oder Sie),
 * Nachsilben, Zeitformen und Steigerung, Satzglieder, Komma und wörtliche Rede, das Wörterbuch und der Fehlerdetektiv,
 * die Erzählung von der Spannungskurve bis zur Reinschrift, Bericht und Beschreibung, Sachtexte und Lesestrategien,
 * Bücher, Referat und Interview, Gedichte, Vorlesen und Theater, die Lernlandkarte. Geschrieben aus dem, was die
 * deutschen Blätter jeder Stufe DRUCKEN (batch-de-3a G3-653 bis G3-669, batch-de-3b G3-670 bis G3-690, batch-de-3c
 * G3-691 bis G3-707, gerendert gelesen) und aus dem, was die Werkzeuge wirklich tun (ihre deutschen Seiten). Anrede: du.
 * Keine Übersetzung der englischen Hinweise. Wo die Kopien einer Stufe verschiedene Texte drucken, steht „zum Beispiel“.
 * `node scripts/units/notes/apply.js` führt diese Datei in frontend/content/units/points/de.json zusammen.
 */
module.exports = {
  loc: 'de',
  points: {
    // ── Wortfelder, Wortfamilien und Pronomen (die sechste Stunde der laufenden Einheit) ─────────────────────────
    '3:noun-suffixes-ung-heit-keit': {
      title: 'Nachsilben -ung, -heit und -keit: aus Verben und Adjektiven werden Nomen',
      objective: 'Die Kinder hängen an Verben die Nachsilbe -ung und an Adjektive -heit oder -keit, schreiben das neue Nomen groß und mit „die“ auf und bilden in Sätzen das Nomen aus dem Wort, das am Anfang der Zeile steht.',
      routine: 'Tag 1: Du schreibst „wohnen“ und „krank“ an die Tafel und legst vor den Augen der Klasse bei „wohnen“ die Karte „-ung“ über das „-en“ und hängst an „krank“ die Karte „-heit“. Die Kinder lesen das neue Wort, machen die Begleiterprobe („die Wohnung“), und ein Kind schreibt den großen Anfangsbuchstaben farbig darüber. Sammelt weitere Wörter auf einer Wortleiste. Tag 2: Die Kinder arbeiten auf ihrem Blatt, danach liest jedes Paar zwei seiner Sätze vor.',
      note: {
        mistake: 'Die Kinder hängen die Nachsilbe an und schreiben das Nomen trotzdem klein, weil das Wort vorher klein war („die übung“). Bei Verben bleibt die ganze Grundform stehen („die Übenung“) statt des Wortstamms. Auf dem schwereren Blatt nehmen sie -heit, wo -keit hingehört: nach -lich, -ig, -bar und -sam (Höflichkeit, Flüssigkeit, Einsamkeit).',
        words: 'Sag: „Mit -ung, -heit und -keit wird aus einem Verb oder einem Adjektiv ein Nomen. Ein Nomen schreibst du groß.“ Frage: „Kannst du ‚die‘ davor sagen? Dann schreibst du groß.“ Zum Verb: „Nimm das -en oder das -n am Ende weg und häng -ung an: üb-en, die Üb-ung; wander-n, die Wander-ung.“ Zu -keit: „Endet das Adjektiv auf -lich, -ig, -bar oder -sam? Dann kommt -keit.“',
        watch: 'Das leichtere Blatt hat nur Verben mit -ung, die Nachsilbe steht schon da. Auf dem Blatt für alle kreisen die Kinder -ung oder -heit ein (zum Beispiel „klug“ zu „die Klugheit“), auf dem schwereren kommt -keit dazu und am Ende ein Satz, warum sie diese Wörter großschreiben. Bei „zeichnen“ und „rechnen“ bleibt das n vor -ung stehen (Zeichnung, Rechnung): Das ist keine Ausnahme, das n gehört zum Stamm.',
      },
    },
    // ── Wortarten genauer: Zeitformen und Steigerung ────────────────────────────────────────────────────────────
    '3:past-tense-verbs': {
      title: 'Präsens und Präteritum: Was ist jetzt, was war?',
      objective: 'Die Kinder schreiben zu regelmäßigen Verben die Form von heute (Präsens) und die von gestern (Präteritum) in eine Tabelle, setzen das Verb in Sätze mit „Heute“ oder „Gestern“ in der richtigen Zeitform ein und schreiben auf dem schwereren Blatt einen kurzen Text in die Vergangenheit um.',
      routine: 'Tag 1: Ihr legt zwei Karten auf den Boden, „gestern“ links und „heute“ rechts. Ein Kind steht bei „heute“, hüpft und sagt: „Heute hüpfe ich.“ Dann geht es zur Karte „gestern“ und sagt: „Gestern hüpfte ich.“ Sammelt die Paare an der Tafel und unterstreicht das -te. Tag 2: Die Kinder arbeiten auf ihrem Blatt; wer fertig ist, erzählt einem Partner drei Dinge von gestern.',
      note: {
        mistake: 'Die Kinder hängen das -te an die ganze Grundform („ich machente“) oder vergessen bei „du“ die Endung („du klebtet“ statt „du klebtest“). In den Sätzen lesen sie das erste Wort nicht und schreiben überall die Vergangenheit, auch hinter „Heute“. Beim Umschreiben ändern sie das erste Verb und lassen die anderen im Präsens stehen.',
        words: 'Sag: „Lies zuerst das erste Wort: Heute oder Gestern? Das sagt dir die Zeit.“ Zum Präteritum: „Nimm ‚ich mache‘ und schieb ein t hinein: ich machte.“ Zum Umschreiben: „Kreise zuerst jedes Verb ein. Dann schreibst du Satz für Satz, und jedes eingekreiste Verb kommt in die Vergangenheit.“',
        watch: 'Auf dem leichteren Blatt steht vor jedem Schreibfeld „ich“, und alle Sätze sind mit „ich“. Das Blatt für alle wechselt die Person (wir, du, er), und das schwerere endet mit einem kurzen Text, der mit „Gestern“ beginnen soll (zum Beispiel „Heute spiele ich im Garten. Ich baue eine Hütte aus Ästen.“). Alle Verben dieses Blattes sind regelmäßig; die unregelmäßigen kommen in der nächsten Stunde.',
      },
    },
    '3:past-tense-verbs#unregelmaessige-verben': {
      title: 'Unregelmäßige Verben: ging, sah, kam',
      objective: 'Die Kinder spielen mit ausgeschnittenen Karten Memory aus Grundform und Präteritum unregelmäßiger Verben (finden – fand), schreiben die Paare auf und setzen auf dem Blatt für alle und dem schwereren die Verben im Präteritum in eine kurze Geschichte ein.',
      routine: 'Tag 1: Du liest eine kurze Erzählung von gestern vor und klopfst bei jedem Verb, das kein -te hat (ging, sah, lief). Die Kinder sagen dir die Formen, du schreibst die Grundform daneben, und ihr seht: Hier ändert sich der Wortstamm. Tag 2: Die Kinder schneiden die Memory-Karten aus und spielen zu zweit; wer ein Paar findet, sagt einen Satz mit dem Präteritum. Danach füllen sie das Blatt aus.',
      note: {
        mistake: 'Die Kinder bilden das Präteritum nach der Regel der letzten Stunde: „er findete“, „sie laufte“, „ich schwimmte“. Manche nehmen das Partizip („gefunden“) oder mischen beides („gefand“). In der Geschichte schreiben sie die Grundform aus der Klammer ab, statt sie zu verändern.',
        words: 'Sag: „Bei diesen Verben hilft kein -te. Hör hin, wie es klingt, wenn du von gestern erzählst.“ Frage: „Wie heißt es in einer Geschichte: Er findete oder er fand?“ Lass das Verb im ganzen Satz sprechen: „Gestern … ich in den Zoo.“ Wer unsicher ist, sucht die passende Karte im Memory.',
        watch: 'Das leichtere Blatt hat sechs Paare, nach dem Memory schreiben die Kinder zu jeder Grundform das Präteritum. Auf dem Blatt für alle sind es zwölf Paare, und die Verben kommen in eine Geschichte (zum Beispiel „Der Ball“ oder „Am See“). Das schwerere Blatt hat dazu drei eigene Sätze im Präteritum. Kinder mit einer anderen Familiensprache kennen viele dieser Formen nicht vom Hören: Lass sie die Paare laut sagen, nicht nur legen.',
      },
    },
    '3:perfect-tense': {
      title: 'Das Perfekt: ich habe gespielt, ich bin gelaufen',
      objective: 'Die Kinder entscheiden in Sprechblasen und in einer Tabelle, ob ein Verb das Perfekt mit „habe“ oder mit „bin“ bildet, unterstreichen die Form von haben oder sein blau und das Partizip rot und schreiben auf dem schwereren Blatt Sätze aus dem Präteritum ins Perfekt um.',
      routine: 'Tag 1: Die Kinder erzählen im Sitzkreis, was sie am Wochenende gemacht haben, und du schreibst drei Sätze genau so an die Tafel, wie sie gesagt wurden („Ich bin geschwommen.“, „Ich habe gespielt.“). Ihr markiert habe und bin blau, das Partizip rot, und sortiert: Wer von einem Ort zum anderen geht, fährt oder fällt, sagt meist „bin“. Tag 2: Die Kinder arbeiten auf ihrem Blatt und lesen einem Partner ihre Sätze laut vor.',
      note: {
        mistake: 'Die Kinder nehmen bei allen Verben „habe“ („ich habe gefallen“, „ich habe gekommen“) oder bilden das Partizip nach dem regelmäßigen Muster („getrinkt“, „gesingt“, „gerennt“). Beim Umschreiben vergessen sie das Partizip am Satzende und schreiben „Am Samstag habe ich mit Lea Fußball.“',
        words: 'Sag: „Im Perfekt hat das Verb zwei Teile: habe oder bin vorn, das Partizip am Ende.“ Frage: „Bewegst du dich von einem Ort zum anderen, oder fällst du? Dann heißt es meistens ‚bin‘.“ Bei Zweifeln: „Sag den Satz laut. Klingt ‚ich habe gefallen‘ richtig?“ Zum Partizip: „Hör auf das Ende: getrunken, gesungen, gefahren.“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder in sechs Sprechblasen „habe“ oder „bin“ ein und unterstreichen das Partizip. Das Blatt für alle hat zwei Sprechblasen und eine Tabelle, in die das Partizip selbst geschrieben wird; auf dem schwereren schreiben die Kinder drei Sätze aus dem Präteritum ins Perfekt um (zum Beispiel „Ich fuhr mit dem Rad zur Schule.“). Die Regel mit der Bewegung hilft fast immer, aber nicht bei jedem Verb: „bleiben“ hat „bin“, obwohl man sich nicht bewegt.',
      },
    },
    '3:comparing-adjectives-adverbs': {
      title: 'Adjektive steigern: groß, größer, am größten',
      objective: 'Die Kinder schreiben zu Adjektiven die Vergleichsstufe und die Höchststufe unter Bildtreppen und in eine Tabelle, achten auf den Umlaut und setzen in Vergleichssätze „als“ oder „wie“ ein.',
      routine: 'Tag 1: Du legst einen Stift, ein Lineal und einen Zeigestock nebeneinander, und die Klasse vergleicht: „Der Stift ist lang, das Lineal ist länger, der Zeigestock ist am längsten.“ Ihr schreibt die drei Formen auf eine Treppe, die du an die Tafel malst. Dann sagst du Paare: „so groß wie“, wenn beide gleich sind, „größer als“, wenn sie verschieden sind. Tag 2: Die Kinder arbeiten auf ihrem Blatt; danach schreibt jedes Kind einen Vergleich über zwei Dinge im Klassenzimmer.',
      note: {
        mistake: 'Die Kinder vergessen den Umlaut („groser“, „langer“, „kalter“) oder hängen bei gut und viel die Endung an („guter“, „am gutesten“, „vieler“). Nach der Vergleichsstufe schreiben sie „wie“ („schwerer wie“), weil man es so oft hört. Bei der Höchststufe steht „am“ schon da, und manche schreiben es ein zweites Mal.',
        words: 'Sag: „Sind beide gleich, nimmst du ‚wie‘. Sind sie verschieden, nimmst du ‚als‘: so groß wie, größer als.“ Frage: „Hörst du einen Umlaut? Sprich laut: groß, größer.“ Zu gut und viel: „Diese beiden machen es ganz anders. Merk sie dir: gut, besser, am besten; viel, mehr, am meisten.“',
        watch: 'Das leichtere Blatt hat Adjektive ohne Umlaut (klein, schnell, leise, dick). Auf dem Blatt für alle kommt der Umlaut dazu (groß, lang, jung, klug), und „flach“ bleibt ohne Umlaut, damit die Kinder hinhören. Kommt „hoch“ vor: „höher“ hat kein c mehr. Das schwerere hat gut und viel und einen eigenen Satz mit „als“. Jede Treppe hat Bilder, zum Beispiel ein Fahrrad, ein Auto und ein Flugzeug für „schnell“.',
      },
    },
    '3:abstract-nouns': {
      title: 'Nomen, die man nicht anfassen kann',
      objective: 'Die Kinder lesen kurze Situationen mit Gesichtern, schreiben das passende Nomen für das Gefühl mit Begleiter aus dem Wortspeicher auf (die Wut, die Angst) und schreiben auf dem Blatt für alle und dem schwereren Sätze ohne große Buchstaben richtig ab: Sie machen die Begleiterprobe und schreiben jedes Nomen groß.',
      routine: 'Tag 1: Du stellst zwei Kisten hin: In die eine kommen Dinge, die man anfassen kann (ein Stift, ein Ball), in die andere Karten mit Wörtern, die man nicht anfassen kann (die Freude, die Angst). Kinder ziehen eine Wortkarte und spielen das Gefühl ohne Worte vor, die anderen raten das Nomen mit Begleiter. Tag 2: Die Kinder arbeiten auf ihrem Blatt und lesen danach einem Partner eine Situation und ihr Nomen vor.',
      note: {
        mistake: 'Die Kinder schreiben das Adjektiv statt des Nomens („wütend“, „traurig“, „müde“), weil sie spüren, wie sich das Kind fühlt, und nicht nach dem Wort fragen. Beim Abschreiben schreiben sie nur Dinge groß, die man anfassen kann (Baum, Augen), und lassen „wut“, „müdigkeit“ oder „idee“ klein.',
        words: 'Sag: „Auch Gefühle können Nomen sein. Du kannst sie nicht anfassen, aber du kannst ‚die‘ davor sagen: die Wut, die Freude.“ Frage: „Kannst du einen Begleiter davor setzen? Dann ist es ein Nomen und wird großgeschrieben.“ Zum Abschreiben: „Prüfe jedes Wort mit der Begleiterprobe, nicht nur die Dinge.“',
        watch: 'Auf dem leichteren Blatt sind es sechs Gesichter mit Situationen (zum Beispiel „Ben hat seinen Ball verloren. Ben weint.“), und im Wortspeicher stehen acht Nomen; „der Mut“ und „die Idee“ bleiben übrig. Das Blatt für alle hat drei Gesichter und zwei Sätze zum Abschreiben, das schwerere dazu zwei eigene Sätze mit Nomen für Gefühle. Auf dem schwereren Blatt kann ein Nomen vorkommen, das nicht im Wortspeicher steht (zum Beispiel „die Enttäuschung“).',
      },
    },
    // ── Sätze untersuchen: Satzglieder, Komma und wörtliche Rede ────────────────────────────────────────────────
    '3:sentence-parts': {
      title: 'Die Umstellprobe: Satzglieder finden',
      objective: 'Die Kinder schneiden Satzglieder (auf dem leichteren Blatt) oder einzelne Wörter aus, legen daraus Sätze, stellen sie um, ohne dass das Verb seine zweite Stelle verlässt, schreiben den neuen Satz auf und rahmen die Wörter ein, die beim Umstellen zusammenbleiben.',
      note: {
        mistake: 'Die Kinder reißen Wortgruppen auseinander („Schule spielen nach der“) oder stellen das Verb an den Anfang und machen eine Frage daraus. Beim Aufschreiben übernehmen sie die Kleinschreibung der Karten („am Himmel scheint die Sonne.“) und vergessen den großen Anfangsbuchstaben.',
        words: 'Sag: „Wörter, die beim Umstellen zusammenbleiben, sind ein Satzglied. Das Verb bleibt an der zweiten Stelle.“ Frage: „Klingt der Satz noch richtig, und sagt er noch dasselbe?“ An der Sinnschritt-Tafel tippst du „Die Katze schläft auf dem Sofa.“ ein; die Klasse sagt, wo die Bögen hingehören, und ihr hört den Satz in Bögen. Dann tippst du „Auf dem Sofa schläft die Katze.“ ein, und die Klasse setzt die Bögen wieder um dieselben Wortgruppen.',
        watch: 'Auf dem leichteren Blatt sind die Satzglieder schon getrennt, und die Kinder legen jeden Satz einmal anders. Auf dem Blatt für alle liegen die Wörter einzeln durcheinander; die Kinder finden die Satzglieder selbst und rahmen sie ein. Das schwerere fragt nach Wann oder Wo, und der Satz beginnt mit der Antwort (zum Beispiel „Am Sonntag backt Oma in der Küche.“). Die Tafel liest genau, was ihr setzt, und sagt nie, ob ein Bogen richtig ist: Das entscheidet die Klasse mit der Umstellprobe. Hat das Gerät keine deutsche Stimme, zeigt die Tafel nur die Bögen, und du liest den Satz selbst vor.',
      },
    },
    '3:predicate': {
      title: 'Das Prädikat: das Verb im Satz',
      objective: 'Die Kinder malen in Sätzen das Prädikat rot an, schreiben seine Grundform auf, finden zweiteilige Prädikate (räumt … auf) und entdecken, dass das Prädikat im Aussagesatz an der zweiten Stelle steht und in Fragen ohne Fragewort an der ersten.',
      routine: 'Tag 1: Du schreibst „Tim räumt sein Zimmer auf.“ auf Satzstreifen, die Klasse stellt die Satzglieder um („Sein Zimmer räumt Tim auf.“), und ein Kind malt jedes Mal rot an, was an seinem Platz bleibt: räumt an der zweiten Stelle, auf am Ende. Dann macht ihr eine Frage daraus: „Räumt Tim sein Zimmer auf?“ Tag 2: Die Kinder arbeiten auf ihrem Blatt und lesen danach einem Partner einen Satz vor; der Partner sagt das Prädikat.',
      note: {
        mistake: 'Die Kinder malen das erste Wort an oder die Person, die etwas tut („Opa“ statt „repariert“). Bei zweiteiligen Prädikaten malen sie nur „räumt“ an und vergessen „auf“ am Satzende; dann heißt die Grundform „räumen“ statt „aufräumen“. Beim Zählen der Stelle zählen sie Wörter statt Satzglieder („Am Abend“ ist für sie Stelle eins und zwei).',
        words: 'Sag: „Das Prädikat sagt, was jemand tut oder was geschieht.“ Frage: „Welches Wort verändert sich, wenn du ‚ich‘, ‚du‘ oder ‚wir‘ einsetzt?“ Zum zweiten Teil: „Lies bis zum Punkt. Steht am Ende noch ein kleines Wort wie auf, an, ab oder zu? Das gehört zum Prädikat.“ Zur Stelle: „Zähle die Satzglieder, nicht die Wörter.“',
        watch: 'Auf dem leichteren Blatt sind alle Prädikate einteilig, und am Ende steht die Regel mit der zweiten Stelle. Auf dem Blatt für alle haben manche zwei Teile (zum Beispiel „Mama holt mich von der Schule ab.“). Auf dem schwereren stehen Fragen dazwischen: Mit Fragewort steht das Prädikat an der zweiten Stelle, ohne Fragewort an der ersten („Kommt Oma heute?“); am Ende stellen die Kinder zwei Sätze um. Auf allen Blättern stehen die Satzglieder in gestrichelten Rahmen: Lass die Kinder Rahmen zählen, nicht Wörter.',
      },
    },
    '3:subject': {
      title: 'Das Subjekt: Wer oder was?',
      objective: 'Die Kinder fragen mit dem Verb „Wer oder was …?“, malen das Subjekt blau und das Prädikat rot an, schreiben das Subjekt auf, finden es auch, wenn es hinter dem Verb steht, und setzen auf dem schwereren Blatt das Verb so ein, dass es zum Subjekt passt.',
      routine: 'Tag 1: Du sagst Sätze, und die Klasse fragt im Chor: „Am Morgen kräht der Hahn.“ – „Wer oder was kräht?“ – „Der Hahn.“ Du schreibst den Satz auf Satzstreifen, das Subjekt auf einen blauen Streifen. Dann stellt ihr den Satz um, und der blaue Streifen wandert mit, an welcher Stelle er auch steht. Tag 2: Die Kinder arbeiten auf ihrem Blatt und zeichnen in einem Satz den Pfeil vom Subjekt zum Prädikat.',
      note: {
        mistake: 'Die Kinder nehmen immer das erste Satzglied als Subjekt („Den Ball“, „Im Teich“, „Nach der Schule“). Sie schreiben nur das Nomen ohne Begleiter auf („Hahn“, „Schwester“). Beim Einsetzen passen sie die Endung nicht an: „Die Vögel fliegt“, „Oma kochen“.',
        words: 'Sag: „Frag mit dem Verb: Wer oder was wirft? Die Antwort ist das Subjekt, mit allen Wörtern, die dazugehören.“ Frage: „Steht das Subjekt vorn oder hinter dem Verb?“ Zum Einsetzen: „Ist es einer, oder sind es mehrere? Ein Vogel fliegt, zwei Vögel fliegen.“',
        watch: 'Auf dem leichteren Blatt steht das Subjekt immer vorn. Auf dem Blatt für alle steht es manchmal hinter dem Verb (zum Beispiel „Den Ball wirft Tim.“). Das schwerere hat einen zweiten Teil, in dem die Kinder das Verb im Präsens passend zum Subjekt einsetzen. Achte auf das kleine Wort am Anfang des Subjekts: Steht es hinter dem Verb, wird es kleingeschrieben („der Hahn“), am Satzanfang groß („Der Bus“).',
      },
    },
    '3:commas-in-lists': {
      title: 'Das Komma bei Aufzählungen',
      objective: 'Die Kinder schreiben zu Bildern von einem Werkzeugkasten und einem Rucksack Sätze, die den Inhalt mit Kommas aufzählen, und setzen in Sätzen Kommas in Kästchen, wobei das Kästchen vor „und“ leer bleibt; auf dem schwereren Blatt werden auch Tätigkeiten aufgezählt.',
      routine: 'Tag 1: Du packst vor der Klasse einen Rucksack und zählst laut auf, was hineinkommt: „ein Heft, ein Buch, eine Schere und ein Lineal“. Bei jedem Komma klatscht die Klasse einmal, bei „und“ nicht. Ein Kind schreibt den Satz an die Tafel, die anderen prüfen die Kommas. Tag 2: Die Kinder arbeiten auf ihrem Blatt und lesen danach einem Partner ihre Aufzählung vor.',
      note: {
        mistake: 'Die Kinder setzen auch vor „und“ ein Komma oder gar keins und reihen alles mit „und“ aneinander. In den Kästchensätzen machen sie in jedes Kästchen ein Komma, obwohl in jedem Satz eins leer bleibt. Werden Tätigkeiten aufgezählt („stehe ich auf, ziehe mich an und frühstücke“), erkennen sie die Aufzählung nicht.',
        words: 'Sag: „Das Komma trennt die Teile einer Aufzählung. Vor ‚und‘ und ‚oder‘ steht kein Komma.“ Frage: „Was zählst du auf? Zeig es mit den Fingern: eins, zwei, drei.“ Bei Tätigkeiten: „Was macht das Kind alles? Auch Tätigkeiten kann man aufzählen.“',
        watch: 'Das leichtere Blatt hat drei Dinge in jedem Behälter und in jedem Satz ein Komma. Auf dem Blatt für alle sind es vier Dinge und in den Sätzen zwei oder drei Kommas. Das schwerere hat Sätze, in denen Tätigkeiten aufgezählt werden (zum Beispiel „Die Kinder singen, klatschen und tanzen im Kreis.“). Die Satzanfänge „Im Werkzeugkasten liegen“ und „Im Rucksack sind“ stehen schon da; die Kinder schreiben die Dinge mit Begleiter dahinter.',
      },
    },
    '3:dialogue-and-description': {
      title: 'Wörtliche Rede: Redezeichen setzen',
      objective: 'Die Kinder malen in Bildern mit Sprechblasen das Gesagte gelb an, spuren die Redezeichen nach oder setzen sie in Kästchen (Doppelpunkt, Anführungszeichen unten und oben, das Satzzeichen im Gesagten) und schreiben auf dem schwereren Blatt ganze Sätze mit Begleitsatz.',
      routine: 'Tag 1: Zwei Kinder spielen eine kurze Szene mit Sprechblasen aus Pappe. Du schreibst an die Tafel, was gesagt wurde, und die Klasse sagt dir, wo die Zeichen hingehören: wer spricht, der Doppelpunkt, unten die Anführungszeichen, das Gesagte mit seinem Zeichen, oben die Anführungszeichen. Malt das Gesagte gelb an. Tag 2: Die Kinder arbeiten auf ihrem Blatt und spielen danach eine Sprechblase ihres Blattes vor.',
      note: {
        mistake: 'Die Kinder setzen beide Anführungszeichen oben oder schreiben das Fragezeichen hinter die Anführungszeichen statt davor. Den Doppelpunkt nach dem Begleitsatz vergessen sie oft, und das Gesagte beginnen sie klein.',
        words: 'Sag: „Das Gesagte steht zwischen den Anführungszeichen: unten am Anfang, oben am Ende.“ Frage: „Wer spricht? Was sagt er genau?“ Zum Satzzeichen: „Das Fragezeichen gehört zum Gesagten. Darum steht es vor den Anführungszeichen oben.“',
        watch: 'Auf dem leichteren Blatt sind alle Zeichen vorgedruckt und werden nachgespurt. Auf dem Blatt für alle setzen die Kinder die Zeichen in Kästchen; das Satzzeichen finden sie in der Sprechblase. Das schwerere hat zwei Sprechblasen, zu denen die Kinder den ganzen Satz schreiben (zum Beispiel beginnend mit „Lena ruft“). Der Begleitsatz steht in dieser Stunde immer vorn; nach hinten kommt er in der nächsten.',
      },
    },
    '3:dialogue-and-description#begleitsatz-vorn-und-hinten': {
      title: 'Wörtliche Rede: Begleitsatz vorn und hinten',
      objective: 'Die Kinder malen Begleitsatz und Gesagtes in zwei Farben an, bestimmen, ob der Begleitsatz vorn (A) oder hinten (B) steht, stellen Begleitsätze nach hinten und setzen Wörter aus dem Wortfeld „sagen“ (rufen, flüstern, fragen, antworten, schimpfen) passend ein.',
      routine: 'Tag 1: Ein Kind sagt einen Satz, und du schreibst ihn zweimal an die Tafel, einmal mit dem Begleitsatz vorn, einmal hinten. Die Klasse vergleicht: Hinten folgt ein Komma, der Punkt des Gesagten fällt weg, Fragezeichen und Ausrufezeichen bleiben. Dann spielt ihr das Wortfeld: Ein Kind sagt einen Satz laut, leise, böse oder fragend, die anderen nennen das passende Verb. Tag 2: Die Kinder arbeiten auf ihrem Blatt.',
      note: {
        mistake: 'Beim Umstellen lassen die Kinder den Punkt im Gesagten stehen und setzen kein Komma dahinter, oder sie behalten den Doppelpunkt. Den Begleitsatz hinten beginnen sie groß („Sagt Mia.“). Bei Fragen streichen sie das Fragezeichen, weil ja auch der Punkt wegfällt. Im Wortfeld nehmen sie überall „sagt“.',
        words: 'Sag: „Steht der Begleitsatz hinten, kommt nach dem Gesagten ein Komma, und der Punkt fällt weg. Fragezeichen und Ausrufezeichen bleiben.“ Frage: „Wie wird das gesagt: laut, leise, böse? Welches Wort passt besser als ‚sagt‘?“',
        watch: 'Auf dem leichteren Blatt wird ein Begleitsatz nach hinten gestellt. Auf allen Blättern hat das Wortfeld eine Hilfe (laut: rufen, leise: flüstern, böse: schimpfen). Das Blatt für alle fragt bei vier Sätzen A oder B und stellt zwei um. Das schwerere endet mit einem kurzen Gespräch zwischen zwei Kindern, in dem der Begleitsatz einmal vorn und einmal hinten steht.',
      },
    },
    // ── Nachschlagen und richtig schreiben: das Wörterbuch ──────────────────────────────────────────────────────
    '3:dictionary-glossary': {
      title: 'Das Wörterbuch kennenlernen: nach dem Abc suchen',
      objective: 'Die Kinder lesen eine gedruckte Wörterbuchseite (Stichwort, Begleiter, Mehrzahl), beantworten Suchaufträge, ordnen Wörter nach dem ersten, zweiten oder dritten Buchstaben und schlagen dieselben Wörter in ihrem eigenen Wörterbuch nach und schreiben die Seite auf.',
      routine: 'Tag 1: Jedes Kind hat sein Wörterbuch auf dem Tisch. Ihr sucht gemeinsam das Daumenregister und die Leitwörter oben auf der Seite. Du rufst ein Wort, alle suchen, und wer es gefunden hat, legt den Finger darauf; ein Kind erklärt, wie es gesucht hat, und liest die Seitenzahl vor. Tag 2: Die Kinder arbeiten auf ihrem Blatt und mit ihrem eigenen Wörterbuch.',
      note: {
        mistake: 'Die Kinder blättern von vorn Seite für Seite, statt das Daumenregister zu nutzen. Beim Ordnen schauen sie nur auf den ersten Buchstaben, auch wenn er bei allen gleich ist (Tasse, Teller, Tiger). Wörter mit ä, ö, ü suchen sie am Ende des Abc statt bei a, o, u.',
        words: 'Sag: „Fang beim ersten Buchstaben an. Ist er gleich, entscheidet der zweite, dann der dritte.“ Frage: „Steht das B vorn, in der Mitte oder hinten im Wörterbuch?“ Zu den Leitwörtern: „Oben stehen das erste und das letzte Wort der Seite. Passt dein Wort dazwischen?“',
        watch: 'Das leichtere Blatt ordnet nach dem ersten Buchstaben, das Blatt für alle nach dem zweiten, das schwerere nach dem dritten und mit Leitwörtern (zum Beispiel: Passt „Herz“ zwischen „Hafen“ und „Haut“?). Alle Blätter haben eine Zeile für das eigene Wörterbuch. Die Seitenzahlen hängen vom Wörterbuch des Kindes ab: Prüfe sie stichprobenartig in seinem Buch. Jedes Kind braucht ein Grundschulwörterbuch.',
      },
    },
    '3:look-up-base-form': {
      title: 'Wörter in der Grundform nachschlagen',
      objective: 'Die Kinder schreiben zu markierten Wörtern eines Textes die Grundform auf (Nomen in der Einzahl, Verben in der Grundform, Adjektive ohne Vergleich), schlagen sie im eigenen Wörterbuch nach, schreiben die Seite auf und machen ein Häkchen.',
      routine: 'Tag 1: Ein Kind sucht vor der Klasse „Bäume“ im Wörterbuch und findet es nicht. Ihr fragt gemeinsam: Wie heißt das Wort, wenn es nur einer ist? Dann sucht ihr „Baum“. Mit „er schläft“ und „kälter“ macht ihr es genauso und schreibt die drei Wege an die Tafel: Nomen in die Einzahl, Verb in die Grundform, Adjektiv ohne Vergleich. Tag 2: Die Kinder arbeiten auf ihrem Blatt mit dem eigenen Wörterbuch.',
      note: {
        mistake: 'Die Kinder suchen das Wort so, wie es im Text steht („Kühe“, „wirft“, „ging“), und geben auf. Bei Umlauten bleibt der Umlaut in der Grundform stehen („Händ“, „Bäum“). Zu „ging“ oder „fand“ schreiben sie „gingen“ oder „fanden“ statt „gehen“ und „finden“, und zu „beste“ schreiben sie „best“ statt „gut“.',
        words: 'Sag: „Im Wörterbuch steht das Wort in seiner Grundform.“ Frage: „Ist es ein Nomen? Wie heißt es, wenn es nur eins ist? Ist es ein Verb? Wie heißt es mit ‚wir‘, heute?“ Zu Adjektiven: „Nimm den Vergleich weg: kälter, kalt.“',
        watch: 'Auf dem leichteren Blatt sind nur Nomen markiert (zum Beispiel „Blätter“, „Kühe“, „Vögel“). Auf dem Blatt für alle kommen Verben dazu („wirft“, „hilft“, „nimmt“), auf dem schwereren Adjektive und unregelmäßige Verben im Präteritum (zum Beispiel „kühler“, „ging“, „fand“ oder „beste“ zu „gut“): Es baut auf der Stunde über unregelmäßige Verben auf. Die Seitenzahlen hängen vom Wörterbuch des Kindes ab.',
      },
    },
    '3:tricky-words-enough-though-ocean': {
      title: 'Fremdwörter richtig schreiben',
      objective: 'Die Kinder lesen Merkwortkarten zu Fremdwörtern (zum Beispiel Orange, Computer, Pizza, Klavier), kreisen die Stelle ein, die anders geschrieben wird, als man sie hört, und üben mit Lesen, Abdecken, Aufschreiben und Vergleichen; auf dem schwereren Blatt setzen sie die Wörter in Sätze ein und schlagen drei im Wörterbuch nach.',
      routine: 'Tag 1: Du zeigst Bilder oder Gegenstände (eine Orange, einen Pizzakarton, ein Foto von einem Baby) und fragst, aus welcher Sprache das Wort kommt. Die Klasse spricht jedes Wort deutlich, du schreibst es richtig an die Tafel, und die Kinder zeigen, wo die Schrift anders ist, als man hört: Das ist die besondere Stelle. Kinder, die eine andere Sprache sprechen, sagen, wie das Wort bei ihnen heißt. Tag 2: Die Kinder schneiden die Karten aus und üben mit Abdecken und Aufschreiben.',
      note: {
        mistake: 'Die Kinder schreiben, was sie hören: „Oransche“, „Kompjuter“, „Pitza“, „Klawier“, „Bebi“. Beim Abdecken schauen sie heimlich auf die Karte oder schreiben nur die Lücke und nicht das ganze Wort. Die besondere Stelle kreisen sie irgendwo ein, nicht dort, wo Hören und Schreiben auseinandergehen.',
        words: 'Sag: „Fremdwörter kommen aus anderen Sprachen und behalten oft ihre Schreibweise. Diese Stelle musst du dir merken.“ Frage: „Was hörst du, und was steht da?“ Zum Üben: „Lies, deck zu, schreib, vergleiche. Stimmt jeder Buchstabe?“',
        watch: 'Das leichtere Blatt hat sechs Karten und Lücken, in die zuerst nur die besondere Stelle kommt, dann das ganze Wort. Auf dem Blatt für alle sind es zwölf Lücken (zum Beispiel „Rest … rant“). Das schwerere setzt die Wörter in Sätze ein und lässt drei im Wörterbuch nachschlagen. Auf jeder Karte steht, aus welcher Sprache das Wort kommt und was man hört (zum Beispiel „aus dem Französischen, du hörst sch“).',
      },
    },
    '3:proofread-own-text': {
      title: 'Meinen Text auf Fehler prüfen',
      objective: 'Die Kinder prüfen einen kurzen Text mit einer Checkliste aus sechs Schritten (Satzanfänge groß, Nomen groß, Satzzeichen, in Silben mitsprechen, verlängern oder ableiten, im Wörterbuch nachschlagen), schreiben das richtige Wort über jeden Fehler und die Nummer des Schritts daneben; auf dem schwereren Blatt prüfen sie danach einen eigenen Text.',
      routine: 'Tag 1: Du zeigst groß einen kurzen Text mit Fehlern und spielst den Fehlerdetektiv: Du gehst laut denkend die Checkliste durch und liest den Text für jeden Schritt einmal neu. Bei „Walt“ verlängerst du laut: „die Wälder, also d“. Die Klasse findet die nächsten Fehler. Tag 2: Die Kinder arbeiten auf ihrem Blatt; wer das schwerere hat, schreibt auf der zweiten Seite einen eigenen Text und prüft ihn.',
      note: {
        mistake: 'Die Kinder lesen den Text einmal durch und finden nur die Fehler, die ins Auge springen; kleingeschriebene Nomen und fehlende Punkte übersehen sie. Sie verbessern Wörter, die richtig sind, oder schreiben eine Schrittnummer, ohne zu wissen, warum. Bei „Fater“ oder „fiel“ statt „viel“ versuchen sie zu verlängern, obwohl nur das Wörterbuch hilft.',
        words: 'Sag: „Ein Detektiv sucht nicht alles auf einmal. Lies den Text für jeden Schritt einmal.“ Frage: „Welcher Schritt hilft dir hier? Kannst du das Wort verlängern: der Wald, die Wälder?“ Zu Merkwörtern: „Das V in Vater kann man nicht hören. Da hilft nur das Wörterbuch.“',
        watch: 'Auf dem leichteren Blatt steckt in jeder Zeile mit einem Stift genau ein Fehler, fünf im Text. Das Blatt für alle hat zehn Fehler ohne Hinweis, das schwerere sechs, dazu eine zweite Seite für einen eigenen Text und eine Tabelle für die eigenen Fehlerwörter. Die Lehrerseite nennt jeden Fehler mit Zeile und Schritt. Kommt ein Kind mit einem anderen Schritt zum richtigen Wort, zählt das richtige Wort.',
      },
    },
    '3:prefixes-ver-vor': {
      title: 'Wörter mit ver- und vor-',
      objective: 'Die Kinder bauen Verben aus ver- oder vor- und einem Verb, schreiben sie auf, malen das v farbig an, setzen „ver“ oder „vor“ in Sätze ein und entscheiden auf dem schwereren Blatt zwischen f und v am Wortanfang.',
      routine: 'Tag 1: Du legst Wortkarten mit Verben (stecken, kaufen, sagen, turnen) und zwei große Karten „ver“ und „vor“ in die Mitte. Kinder legen Paare, lesen das neue Wort, und die Klasse prüft, ob es das Wort gibt und was es bedeutet: kaufen, verkaufen; sagen, vorsagen. Das v wird jedes Mal farbig nachgefahren. Tag 2: Die Kinder arbeiten auf ihrem Blatt.',
      note: {
        mistake: 'Die Kinder schreiben „fer-“ und „for-“, weil man ein f hört („ferstecken“, „forlesen“). In den Sätzen nehmen sie „vor“, wo „ver“ passt, weil sie den Satz nicht laut lesen („Tim vorspricht“). Auf dem schwereren Blatt übertragen sie die Regel auf alle Wörter und schreiben „vertig“ und „Visch“.',
        words: 'Sag: „ver- und vor- schreibst du immer mit v, auch wenn du ein f hörst.“ Frage: „Lies den Satz einmal mit ver und einmal mit vor. Welches Wort gibt es?“ Zum f: „Sonst schreibst du am Wortanfang meistens f. Mit v nur die Merkwörter: Vogel, Vater, viel, vier, voll.“',
        watch: 'Das leichtere Blatt hat nur das Bauen und Anmalen. Das Blatt für alle hat Sätze mit Lücken, und manchmal steht das vor am Satzende (zum Beispiel „Der Trainer macht die Übung ___.“). Das schwerere hat dazu f oder v am Wortanfang mit Merkwörtern wie „Vogel“, „Vater“ und „vier“. Wörter wie „fertig“ beginnen mit f und haben keine Vorsilbe: Darum gilt die Regel nur für ver- und vor-.',
      },
    },
    // ── Sachtexte erschließen: Lesestrategien und Informationen ─────────────────────────────────────────────────
    '3:prior-knowledge': {
      title: 'Vor dem Lesen: Was weiß ich schon?',
      objective: 'Die Kinder lesen vor dem Sachtext über Fledermäuse nur die Überschrift und schauen die Bilder an, legen ein Leseziel fest, kreuzen an oder notieren, was sie schon zu wissen glauben, lesen dann den Text und prüfen, was wirklich darin steht (auf dem Blatt für alle und dem schwereren mit einer Tabelle: K, W und L).',
      routine: 'Tag 1: Du zeigst nur die Überschrift „Fledermäuse – Jäger der Nacht“ und das Bild. Die Kinder sagen, was sie schon wissen, und du schreibst jede Aussage auf einen Zettel an die Tafel, auch die falschen. Danach sagt jedes Kind, was es wissen will. Tag 2: Die Kinder arbeiten auf ihrem Blatt und lesen den Text auf Seite 2; dann hängt ihr die Zettel an der Tafel um: stimmt, stimmt nicht, steht nicht im Text.',
      note: {
        mistake: 'Die Kinder lesen den Text sofort, bevor sie ankreuzen, weil sie nichts Falsches ankreuzen wollen. Nach dem Lesen kreuzen sie an, was sie vorher geglaubt haben, statt nachzusehen. In die Spalte K schreiben sie Fragen und in die Spalte W schon Antworten. Dass Fledermäuse nicht blind sind, glauben viele erst, wenn sie die Stelle im Text zeigen können.',
        words: 'Sag: „Vor dem Lesen darfst du dich irren. Du kreuzt an, was du glaubst, nicht was richtig ist.“ Frage nach dem Lesen: „Wo steht das im Text? Zeig mir die Zeile.“ Zum Leseziel: „Was willst du wissen? Mit diesem Ziel liest du anders.“',
        watch: 'Auf dem leichteren Blatt wählen die Kinder ein Leseziel aus drei und kreuzen bei fünf Sätzen vorher ja oder nein an und nachher stimmt oder stimmt nicht (zum Beispiel „Fledermäuse sind Vögel.“). Auf dem Blatt für alle schreiben sie das Leseziel selbst und füllen die Spalten K, W und L in Stichwörtern. Das schwerere fragt am Ende, welche Fragen der Text nicht beantwortet und wo man nachsehen kann. Der Text steht auf Seite 2: Lass erst umblättern, wenn die Aufgabe es sagt.',
      },
    },
    '3:mark-key-words': {
      title: 'Beim Lesen: Wichtiges markieren, unbekannte Wörter klären',
      objective: 'Die Kinder lesen einen Sachtext über den Biber mit einem Leseziel, kreisen nur die Schlüsselwörter ein, die das Leseziel beantworten, entscheiden, in welchem Absatz die Antwort steht, und unterstreichen unbekannte Wörter, um sie am Rand zu erklären.',
      routine: 'Tag 1: Du liest einen Absatz über den Igel vor, der nicht auf dem Blatt steht, und denkst laut: „Mein Leseziel ist: Wie sieht der Igel aus? Gehört ‚Laub‘ dazu? Nein. ‚Stacheln‘? Ja.“ Du markierst auf der großen Vorlage nur diese Wörter. Dann probiert die Klasse einen zweiten Igel-Absatz, und ihr vergleicht: Wer hat mehr als fünf Wörter markiert? Tag 2: Die Kinder arbeiten auf ihrem Blatt und lesen jeden Absatz zweimal, erst lesen, dann markieren.',
      note: {
        mistake: 'Die Kinder kreisen alles ein, was sie wichtig oder interessant finden, und am Ende ist der halbe Absatz markiert. In einem Absatz ohne Antwort kreisen sie trotzdem etwas ein, weil sie glauben, jeder Absatz habe eine Antwort. Unbekannte Wörter lesen sie einfach weg, statt sie zu unterstreichen.',
        words: 'Sag: „Ein Schlüsselwort beantwortet dein Leseziel. Höchstens fünf in einem Absatz.“ Frage: „Beantwortet dieses Wort deine Frage, oder ist es nur spannend?“ Zum Absatz ohne Antwort: „Es ist richtig, auch einmal nichts einzukreisen.“',
        watch: 'Auf dem leichteren Blatt stehen unter jedem Absatz sechs Wörter zur Wahl, und die Kinder kreuzen an, ob die Antwort im Absatz steht; in einem der zwei Absätze steht sie nicht. Das Blatt für alle und das schwerere haben vier Absätze, zwei davon auf Seite 2, und die Kinder schreiben die Nummer des Absatzes mit der Antwort auf. Die Leseziele wechseln von Kopie zu Kopie (zum Beispiel „Warum baut der Biber einen Damm?“). Auf dem schwereren schreiben die Kinder neben jeden Absatz, worum es geht. Die schwierigen Wörter (Nagetier, Kelle, Schwimmhäute) erklärt die Lehrerseite.',
      },
    },
    '3:main-idea-key-details': {
      title: 'Nach dem Lesen: das Wichtigste wiedergeben',
      objective: 'Die Kinder ordnen den drei Absätzen eines Sachtextes über das Eichhörnchen eine Zwischenüberschrift zu oder finden eine eigene, unterstreichen die Wörter, die das Wichtigste sagen, schreiben fünf Stichwörter auf einen Stichwortzettel und erzählen damit einem Partnerkind, was sie wissen.',
      routine: 'Tag 1: Du liest einen Absatz aus einem anderen Sachtext vor (zum Beispiel über den Maulwurf), und die Klasse sucht gemeinsam eine Überschrift, die in wenigen Wörtern sagt, worum es geht. Dann schreibst du drei Stichwörter auf einen Zettel und erzählst den Absatz, ohne in den Text zu schauen. Tag 2: Die Kinder arbeiten auf ihrem Blatt; danach erzählen sie einem Partner mit ihrem Stichwortzettel, was sie wissen, und der Partner kreuzt an, was erzählt wurde.',
      note: {
        mistake: 'Die Kinder nehmen als Überschrift einen Satz aus dem Absatz oder eine Einzelheit („Der Kobel“). Die Überschrift, die übrig bleibt, ordnen sie trotzdem einem Absatz zu. Auf den Stichwortzettel schreiben sie ganze Sätze oder Wörter, die nichts sagen („Eichhörnchen“, „Baum“), und beim Erzählen lesen sie ab.',
        words: 'Sag: „Eine Zwischenüberschrift sagt, worum es im ganzen Absatz geht.“ Frage: „Steht das im ganzen Absatz oder nur in einem Satz?“ Zum Stichwortzettel: „Ein Stichwort erinnert dich an etwas: Nüsse, Kobel, Winterschlaf.“ Beim Erzählen: „Schau kurz auf den Zettel, dann schau dein Partnerkind an.“',
        watch: 'Auf dem leichteren Blatt wählen die Kinder zwischen vier Zwischenüberschriften; eine passt zu keinem Absatz (zum Beispiel „So alt wird ein Eichhörnchen“). Auf dem Blatt für alle schreiben sie die Überschriften selbst und unterstreichen. Auf dem schwereren steht statt der Liste zum Ankreuzen für das Partnerkind eine Zusammenfassung in drei Sätzen, einer zu jedem Absatz. Mögliche Überschriften stehen auf der Lehrerseite; andere sind richtig, wenn sie zum ganzen Absatz passen.',
      },
    },
    '3:text-purposes': {
      title: 'Texte, die informieren, anleiten oder regeln',
      objective: 'Die Kinder lesen kurze Texte (Anleitungen, Sachtexte und Regeln, auf dem Blatt für alle auch einen Tiersteckbrief, auf dem schwereren manchmal ein Rezept), entscheiden mit drei Zeichen, ob ein Text informiert, anleitet oder regelt, und unterstreichen die Merkmale: in Anleitungen die Wörter, die sagen, was man tun soll, in Regeln die Formen von müssen und dürfen.',
      routine: 'Tag 1: Du bringst drei echte Texte mit: ein Rezept, eine Pausen- oder Hausordnung und eine Seite aus einem Kinderlexikon. Die Klasse liest von jedem zwei Sätze und sagt, was der Text will: etwas erklären, sagen, was ich tun soll, oder sagen, was erlaubt ist? Hängt die drei Zeichen an die Tafel: die Glühbirne, das Werkzeug, das Schild. Tag 2: Die Kinder arbeiten auf ihrem Blatt.',
      note: {
        mistake: 'Die Kinder entscheiden nach dem Thema statt nach dem Zweck: „Regeln im Schwimmbad“ handelt vom Schwimmen, also informiert der Text. Den Steckbrief halten sie für eine Anleitung, weil er in Zeilen steht. In den Regeln unterstreichen sie nur „musst“ und übersehen „darfst“, „darf nur“ und „ist erlaubt“.',
        words: 'Sag: „Frag, was der Text von dir will: dass du etwas weißt, dass du etwas machst, oder dass du dich an etwas hältst.“ Zu Anleitungen: „Schau auf die Satzanfänge: Falte, Lege, Streue. Der Text sagt dir, was du tun sollst.“ Zu Regeln: „Such müssen, dürfen und erlaubt.“',
        watch: 'Das leichtere Blatt hat drei Texte, das Blatt für alle und das schwerere je sechs. Auf dem Blatt für alle ist immer ein Tiersteckbrief dabei; auf dem schwereren gibt es keinen Steckbrief, in manchen Kopien aber ein Rezept (zum Beispiel für einen Becherkuchen). Auf der zweiten Seite des schwereren Blattes schreiben die Kinder einen kurzen Regeltext mit zwei oder drei Regeln für die Klasse (zum Beispiel für die Leseecke). Ein Steckbrief informiert, auch wenn er keine ganzen Sätze hat.',
      },
    },
    '3:information-sources': {
      title: 'Wo finde ich Informationen?',
      objective: 'Die Kinder lernen sechs Quellen kennen (Kinderlexikon, Sachbuch, Kindersuchmaschine, Kinderzeitschrift, Radio, eine Expertin), schreiben zu Fragen ein oder zwei passende Quellen in Kästchen, begründen eine Wahl und schlagen auf den schwereren Blättern eine Frage im Kinderlexikon nach und geben die Quelle an.',
      routine: 'Tag 1: Du legst echte Quellen aus der Schulbücherei auf einen Tisch (ein Kinderlexikon, ein Sachbuch, eine Kinderzeitschrift) und schreibst „Radio“, „Kindersuchmaschine“ und „Expertin“ auf Karten. Die Klasse stellt Fragen, und ein Kind legt jede Frage zu der Quelle, die sie beantwortet; die anderen sagen, ob sie zustimmen und warum. Tag 2: Die Kinder arbeiten auf ihrem Blatt, das Kinderlexikon der Klasse liegt bereit.',
      note: {
        mistake: 'Die Kinder nehmen bei jeder Frage die Kindersuchmaschine, weil sie „alles weiß“. Bei „Wie wird das Wetter morgen?“ wählen sie das Kinderlexikon, das kein Wetter von morgen kennt, und bei „Welche Bäume wachsen in unserem Stadtwald?“ das Sachbuch, das diesen Wald nicht kennt. Sie begründen mit „weil es da steht“.',
        words: 'Sag: „Jede Quelle weiß etwas anderes. Das Lexikon weiß, was immer gilt, das Radio, was heute passiert, die Expertin, wie es hier bei uns ist.“ Frage: „Gilt das immer, ist es neu, oder ist es nur bei uns so?“ Zur Begründung: „Sag, was die Quelle weiß, das die anderen nicht wissen.“',
        watch: 'Oft passen mehrere Quellen; die Lehrerseite nennt alle gut passenden. Das leichtere Blatt hat vier Fragen, das Blatt für alle und das schwerere acht, dazu eine Seite zum Nachschlagen im Kinderlexikon mit Titel und Seite. Das schwerere endet mit einer eigenen Frage und dem Ort, an dem das Kind suchen würde. Die Buchstaben der Quellen wechseln von Kopie zu Kopie: Vergleiche mit der Lehrerseite derselben Kopie.',
      },
    },
    '3:introduce-and-group': {
      title: 'Einen Sachtext schreiben',
      objective: 'Die Kinder schneiden acht Faktenkarten über ein Tier aus (zum Beispiel über das Eichhörnchen oder den Maulwurf), kleben sie an die passenden Äste eines Clusters (Aussehen, Nahrung, Lebensraum, Besonderes) und schreiben daraus einen Sachtext mit Überschrift, einem Absatz mit Zwischenüberschrift zu jedem Ast, einem Bild und einer Bildunterschrift.',
      routine: 'Tag 1: Ihr sortiert an der Tafel gemeinsam die Karten eines Tieres in den Cluster: Ein Kind liest eine Karte vor, die Klasse nennt den Ast, und du klebst sie an. Dann schreibst du aus einem Ast vor den Augen der Klasse einen Absatz und überlegst laut, wie die Zwischenüberschrift heißt. Tag 2: Die Kinder arbeiten auf ihrem Blatt und schreiben ihren Sachtext auf Seite 2.',
      note: {
        mistake: 'Die Kinder kleben Karten nach einem einzelnen Wort statt nach dem Inhalt: „Es springt weit von Ast zu Ast.“ kommt zu Lebensraum, weil ein Baum darin vorkommt. Im Text schreiben sie alle Sätze hintereinander ohne Absätze. Beim Schreiben mit eigenen Worten schreiben sie die Karten doch nur ab.',
        words: 'Sag: „Jeder Ast wird ein Absatz. Die Zwischenüberschrift sagt, worum es im Absatz geht.“ Frage: „Sagt diese Karte, wie das Tier aussieht, was es frisst, wo es lebt oder was es Besonderes kann?“ Zum eigenen Text: „Lies die beiden Karten, leg sie weg und schreib es so, wie du es einem Freund erklären würdest.“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder die Sätze der Karten ab, immer zwei unter die passende Zwischenüberschrift. Auf dem Blatt für alle schreiben sie mit eigenen Worten, auf dem schwereren suchen sie dazu im Kinderlexikon eine weitere Tatsache über das Tier. Zu jedem Ast gehören genau zwei Karten. Ein Sachtext erzählt keine Geschichte: kein „Es war einmal“, kein „ich“.',
      },
    },
    // ── Bücher lesen, vorstellen und präsentieren ───────────────────────────────────────────────────────────────
    '3:choose-a-book': {
      title: 'Ein Buch auswählen: Cover und Klappentext',
      objective: 'Die Kinder kreuzen an, was sie gern lesen, schauen vier Cover an, lesen die Klappentexte, finden das Sachbuch unter den Geschichten, wählen ein Buch und schreiben auf, was ihnen Cover und Klappentext verraten; auf dem schwereren Blatt prüfen sie so ein echtes Buch aus der Bücherei.',
      routine: 'Tag 1: Du bringst vier echte Bücher mit und liest nur die Klappentexte vor, ohne die Cover zu zeigen. Die Kinder raten, worum es geht und für wen das Buch sein könnte. Dann zeigst du die Cover und fragst: Was verrät das Bild, was der Text nicht sagt? Tag 2: Die Kinder arbeiten auf ihrem Blatt; wer das schwerere hat, sucht in der Bücherei ein Buch und prüft es.',
      note: {
        mistake: 'Die Kinder wählen nach dem schönsten Bild und lesen den Klappentext nicht. Beim Sachbuch entscheiden sie nach dem Klang des Titels: „Reise zu den Planeten“ klingt nach Abenteuer. Bei „Das verrät mir der Klappentext“ schreiben sie den Titel noch einmal ab.',
        words: 'Sag: „Das Cover macht neugierig, der Klappentext verrät, worum es geht, aber nicht das Ende.“ Frage: „Erzählt das Buch eine Geschichte, oder erklärt es Dinge, die es wirklich gibt?“ Zur Wahl: „Passt das Buch zu dem, was du angekreuzt hast?“',
        watch: 'Die vier Bücher sind erfunden: eine Detektivgeschichte, ein Abenteuer, eine Tiergeschichte und das Sachbuch „Reise zu den Planeten“; ihre Reihenfolge wechselt von Kopie zu Kopie. Das Blatt für alle verlangt eine Begründung („Ich wähle das Buch, weil …“), das schwerere dazu eine Seite für ein echtes Buch aus der Bücherei mit Titel, Autorin oder Autor, Cover und Klappentext. Plane für das schwerere Blatt einen Gang in die Bücherei ein.',
      },
    },
    '3:book-presentation': {
      title: 'Eine Buchvorstellung',
      objective: 'Die Kinder planen die Vorstellung eines Buches, das sie gelesen haben, auf sechs Karten (Titel und Autorin oder Autor, Hauptfiguren, worum es geht, ohne das Ende zu verraten, Lieblingsstelle zum Vorlesen, warum sie es empfehlen, eine Frage an die Klasse), geben dem Buch Sterne und üben mit einer Checkliste.',
      routine: 'Tag 1: Du stellst selbst ein Kinderbuch vor, genau nach den sechs Karten, die du sichtbar in der Hand hältst. Die Klasse sagt danach, welche Karte sie wiedererkannt hat und ob du das Ende verraten hast. Tag 2: Die Kinder planen auf ihrem Blatt und üben zu zweit; die Vorstellungen verteilst du über die nächsten Wochen, zwei an einem Tag, mit dem Klassen-Timer.',
      note: {
        mistake: 'Die Kinder erzählen das ganze Buch nach, mit dem Ende, und brauchen dafür zehn Minuten. Auf die Karten schreiben sie ganze Sätze und lesen sie vor, ohne aufzuschauen. Die Lieblingsstelle haben sie nicht geübt und lesen sie stockend.',
        words: 'Sag: „Mach die anderen neugierig. Verrate nicht das Ende.“ Frage: „Was soll die Klasse über das Buch wissen, damit sie es lesen will?“ Zu den Karten: „Ein Stichwort reicht, den Rest erzählst du frei.“ Zur Lieblingsstelle: „Lies sie dreimal laut, bevor du sie vor der Klasse liest.“',
        watch: 'Auf dem leichteren Blatt stehen auf jeder Karte Satzanfänge (zum Beispiel „Mein Buch heißt … Es ist von …“). Auf dem Blatt für alle und dem schwereren schreiben die Kinder nur Stichwörter; auf dem schwereren notieren sie dazu, wie oft sie geübt haben, einen Tipp des Partnerkindes und packen auf Seite 2 eine Buchkiste mit drei Gegenständen. Jedes Kind braucht ein Buch, das es schon gelesen hat: Kläre das ein bis zwei Wochen vorher. Die Höchstdauer tragen die Kinder selbst ein; leg sie vorher fest (zum Beispiel drei Minuten).',
      },
    },
    '3:story-discussion': {
      title: 'Das literarische Gespräch',
      objective: 'Die Kinder lesen die Geschichte „Der Zettel in der Eiche“ mit offenem Ende, wählen eine oder zwei Gesprächskarten (Was hat dich überrascht? Welche Figur möchtest du sein und warum? Was verstehst du nicht? Wie könnte es weitergehen?), schreiben vor dem Gespräch auf, was sie denken, und danach, was ein anderes Kind gesagt hat.',
      routine: 'Tag 1: Ihr lest die Geschichte, und jedes Kind schreibt zu seiner Karte auf, was es denkt. Tag 2: Ihr sitzt im Kreis, du leitest das Gespräch, sagst aber selbst keine Deutung. Ein Kind beginnt mit seiner Karte, die anderen knüpfen an mit „Ich denke auch …“ oder „Ich sehe das anders, weil …“. Mit den Namensstäbchen holst du stille Kinder dazu. Am Ende schreiben alle auf, was neu für sie war.',
      note: {
        mistake: 'Die Kinder suchen die eine richtige Lösung und fragen dich, wer die Zettel geschrieben hat. Manche halten die Krähe für den Schreiber, ohne zu begründen, oder erfinden etwas, von dem im Text nichts steht. Im Gespräch lesen sie nacheinander ihre Notizen vor, ohne auf das Kind davor einzugehen.',
        words: 'Sag: „Bei dieser Geschichte gibt es keine richtige Lösung, nur gute Gründe.“ Frage: „Woran im Text merkst du das?“ Zum Anknüpfen: „Was hat Lea gerade gesagt? Siehst du das auch so?“ Erfindet ein Kind etwas: „Wo steht das in der Geschichte?“',
        watch: 'Im Text stecken Hinweise, aber keine Lösung: der Zettel in Kinderschrift, das Bild von einem Haus mit rotem Dach und am Ende der Umzugswagen vor einem Haus mit rotem Dach. Die Krähe kann in die Irre führen. Auf dem leichteren Blatt wählen die Kinder eine Karte, auf dem Blatt für alle zwei; das schwerere verlangt dazu, den Gedanken eines anderen Kindes in zwei Sätzen weiterzudenken. Jede gut begründete Deutung ist richtig.',
      },
    },
    '3:characters-actions': {
      title: 'Wie fühlt sich die Figur? Ein Brief an eine Figur',
      objective: 'Die Kinder lesen die Geschichte „Lotta liest vor“, versetzen sich in Lotta in dem Augenblick, in dem sie neben der Bühne sitzt, kreisen ein oder schreiben auf, wie sie sich fühlt und was sie denkt, begründen mit Stellen aus dem Text und schreiben auf dem schwereren Blatt Lotta einen Brief.',
      routine: 'Tag 1: Ihr lest die Geschichte, und an der Stelle „Lotta sitzt neben der Bühne“ hörst du auf. Ein Kind setzt sich auf einen Stuhl vor die Klasse und spielt Lotta, ohne zu sprechen: Hände, Gesicht, Haltung. Die Klasse sagt, was Lotta denken könnte, und zeigt die Stelle im Text, die dazu passt. Dann lest ihr das Ende. Tag 2: Die Kinder arbeiten auf ihrem Blatt.',
      note: {
        mistake: 'Die Kinder beschreiben, wie Lotta sich am Ende fühlt (froh, stolz), nicht in dem Augenblick neben der Bühne. Sie kreisen „müde“ oder „wütend“ ein, weil Lotta weglaufen will. Bei „Das merke ich im Text daran“ schreiben sie ihre eigene Meinung statt einer Stelle aus dem Text („weil man vor vielen Leuten Angst hat“).',
        words: 'Sag: „Wir schauen nur auf einen Augenblick: Lotta sitzt neben der Bühne und ist gleich dran.“ Frage: „Was steht im Text über ihre Hände, ihr Herz, ihre Gedanken?“ Zum Brief: „Lotta soll merken, dass du die Geschichte gelesen hast. Schreib, was du ihr an diesem Tag sagen würdest.“',
        watch: 'Die Geschichte zeigt das Gefühl an Zeichen: feuchte Hände, ein Herz, das laut klopft, „Am liebsten würde sie weglaufen“. Auf dem leichteren Blatt kreisen die Kinder alle passenden Gefühlswörter ein (drei passen, zum Beispiel aufgeregt, unsicher und ängstlich) und schreiben eins in das Herz. Auf dem Blatt für alle schreiben sie Denkblase und Herz selbst, auf dem schwereren dazu einen Brief mit Satzanfängen („An deiner Stelle würde ich …“).',
      },
    },
    '3:audiobook-log': {
      title: 'Ein Hörbuch hören',
      objective: 'Die Kinder hören ein Kapitel eines Hörbuchs oder Hörspiels und füllen ein Hörprotokoll zu vier Zeichen aus (Stimmen, Geräusche, Musik, Erzählerin oder Erzähler), malen ihre Lieblingsszene und schreiben auf, was beim Hören anders ist als beim Lesen.',
      routine: 'Tag 1: Du spielst einen kurzen Ausschnitt eines Hörspiels zweimal vor: einmal mit geschlossenen Augen, einmal mit Blick auf die vier Zeichen an der Tafel. Danach sammelt die Klasse, welche Stimmen, Geräusche und welche Musik sie gehört hat und wer erzählt. Tag 2: Du spielst ein Kapitel von etwa zehn Minuten zweimal vor: Beim ersten Mal hören die Kinder nur zu, beim zweiten Mal füllen sie das Protokoll aus. Danach malen sie ihre Lieblingsszene.',
      note: {
        mistake: 'Die Kinder schreiben während des Hörens so viel, dass sie den Faden verlieren. Bei „Stimmen“ schreiben sie nur die Namen der Figuren, nicht wie sie klingen. Bei „Was ist anders als beim Lesen?“ schreiben sie „Es ist lauter“ oder „Man muss nicht lesen“.',
        words: 'Sag: „Zuerst hörst du, dann schreibst du. Am Anfang liegt der Stift auf dem Tisch.“ Frage: „Wie klingt die Stimme: tief, hoch, ängstlich, lustig?“ Zum Vergleich: „Wer macht beim Lesen die Bilder in deinem Kopf, und wer macht sie beim Hören?“',
        watch: 'Das Blatt nennt kein bestimmtes Hörbuch: Wähle ein Kapitel mit Geräuschen und Musik aus der Schul- oder Stadtbücherei. Auf dem leichteren Blatt kreuzen die Kinder bei jedem Zeichen nur an, ob sie es gehört haben. Auf dem Blatt für alle schreiben sie zu jedem Zeichen ein Stichwort und listen die Geräusche auf, auf dem schwereren schreiben sie zwei Sätze: einen über das Hören, einen über das Lesen.',
      },
    },
    '3:short-talk': {
      title: 'Ein Kurzreferat planen und halten',
      objective: 'Die Kinder bereiten ein Kurzreferat von höchstens drei Minuten in vier Schritten vor (Thema wählen, Informationen sammeln, Stichwortkarten schreiben, üben), haken jeden geschafften Schritt ab und üben vor dem Spiegel, mit einem Partnerkind und mit dem Timer.',
      routine: 'Tag 1: Du hältst selbst ein Kurzreferat von drei Minuten mit vier Stichwortkarten (Einleitung, zwei Teile, Schluss), der Klassen-Timer läuft sichtbar mit. Danach zeigst du die Karten: nur Stichwörter, keine Sätze. Tag 2: Die Kinder wählen ihr Thema, sammeln Informationen und schreiben ihre Karten. Die Referate verteilst du auf die folgenden Tage.',
      note: {
        mistake: 'Die Kinder schreiben den Text aus dem Sachbuch auf die Karten ab und lesen ihn vor. Sie sammeln zu viel und reden zehn Minuten, oder sie sind nach einer halben Minute fertig. Die Fragen, die sie stellen, sind so groß, dass kein Kinderlexikon sie beantwortet, oder so klein, dass die Antwort ein Wort ist.',
        words: 'Sag: „Auf die Karte kommen nur Stichwörter. Den Satz sagst du selbst.“ Frage: „Was willst du herausfinden? Welche drei Fragen soll dein Referat beantworten?“ Zum Üben: „Stell den Timer auf drei Minuten. Bist du fertig, bevor er klingelt?“',
        watch: 'Auf dem leichteren Blatt wählen die Kinder eines von drei Themen (Igel, Honigbiene, Mond), und die Informationen stehen auf Infokarten auf Seite 2. Auf dem Blatt für alle wählen sie ein eigenes Thema mit drei Fragen und suchen selbst in Sachbuch, Kinderlexikon oder Kindersuchmaschine. Das schwerere plant dazu, was das Kind zeigt (Bild, Plakat oder Gegenstand), und eine Frage an die Zuhörer. Die Rückmeldung zu den Vorträgen ist die nächste Stunde.',
      },
    },
    '3:feedback-on-a-talk': {
      title: 'Rückmeldung zum Vortrag geben',
      objective: 'Die Kinder hören einem Vortrag zu, kreisen zu Sätzen über Inhalt, Sprechen und Zeigen ein Gesicht ein und geben die Rückmeldung mündlich: zuerst ein Lob, dann einen freundlichen Tipp für das nächste Mal; auf dem schwereren Blatt sagen sie auch, an welcher Stelle der Tipp hilft und warum.',
      routine: 'Tag 1: Du hältst einen kurzen Vortrag mit zwei Schwächen, die man bemerken kann: Du sprichst zu leise und schaust nur auf die Karte. Die Klasse gibt dir eine Rückmeldung, und ihr übt die Reihenfolge: zuerst „Besonders gut war …“, dann „Mein Tipp für das nächste Mal: …“. Tag 2: Bei den Referaten füllen ein oder zwei Kinder für jeden Vortrag den Bogen aus und sagen ihre Rückmeldung.',
      note: {
        mistake: 'Die Kinder kreisen bei allen Sätzen das fröhliche Gesicht ein, weil sie dem Freund nicht wehtun wollen, oder sie geben nur Tipps und kein Lob. Ihr Tipp ist ein Urteil („Das war langweilig.“) statt eines Vorschlags. Den Bogen füllen sie während des Vortrags aus und hören nicht mehr zu.',
        words: 'Sag: „Zuerst das Lob, dann der Tipp. Ein Tipp sagt, was man beim nächsten Mal anders machen kann.“ Frage: „Was genau war gut? Nicht ‚alles‘, sondern eine Sache.“ Übe den Satzanfang: „Beim nächsten Mal könntest du …“',
        watch: 'Alle Blätter haben dieselben sieben Sätze in drei Bereichen (Inhalt, Sprechen, Zeigen) mit Gesichtern zum Einkreisen. Auf dem leichteren Blatt malen die Kinder, was ihnen am besten gefallen hat; auf dem Blatt für alle schreiben sie ein Lob und einen Tipp, auf dem schwereren dazu die Stelle im Vortrag und den Grund. Die Sätze sprechen das vortragende Kind mit „du“ an: Lass sie ihm direkt sagen.',
      },
    },
    '3:interview': {
      title: 'Ein Interview führen',
      objective: 'Die Kinder unterscheiden offene Fragen von Ja-Nein-Fragen, stellen einer erwachsenen Person an der Schule (zum Beispiel dem Hausmeister oder der Sekretärin) Fragen mit der Anrede „Sie“, notieren die Antworten in Stichwörtern und schreiben auf dem schwereren Blatt einen Bericht für die Klassenzeitung.',
      routine: 'Tag 1: Du lässt dich von der Klasse interviewen. Zuerst stellen die Kinder Ja-Nein-Fragen, und du antwortest nur mit Ja oder Nein; dann offene Fragen, und du erzählst. Die Klasse merkt, welche Fragen mehr bringen. Übt dabei die Anrede mit „Sie“. Tag 2: Kleine Gruppen führen das Interview mit der Person, die du vorher gefragt hast, und notieren die Antworten.',
      note: {
        mistake: 'Die Kinder stellen fast nur Ja-Nein-Fragen und bekommen kurze Antworten. Sie fallen mitten im Interview ins „du“ zurück oder schreiben die Anrede klein („sie“). Beim Notieren versuchen sie, alles wörtlich mitzuschreiben, und kommen nicht mit.',
        words: 'Sag: „Eine offene Frage beginnt mit einem Fragewort: Wer, Was, Wann, Wo, Wie, Warum. Darauf kann man nicht nur Ja sagen.“ Frage: „Wie sprichst du einen Erwachsenen an, den du nicht gut kennst?“ Zum Notieren: „Schreib nur das wichtigste Wort. Den Satz bildest du später.“',
        watch: 'Kläre vorher, wer an der Schule interviewt werden darf, und vereinbare einen Termin. Das leichtere Blatt gibt fünf Fragen vor, das Blatt für alle und das schwerere geben Fragewörter als Anfänge für acht eigene Fragen. Das schwerere endet mit einem Bericht für die Klassenzeitung, in dem die wichtigsten Antworten zuerst kommen.',
      },
    },
    // ── Gedichte, Vorlesen und Theater ──────────────────────────────────────────────────────────────────────────
    '3:chapters-scenes-stanzas': {
      title: 'Geschichte, Gedicht oder Theaterszene?',
      objective: 'Die Kinder lesen dieselbe Fabel „Der Fuchs und der Rabe“ dreimal, als Geschichte, als Gedicht und als Theaterszene, kreuzen in einer Tabelle an, welcher Text Absätze, Verse, Strophen, Reime, Rollennamen, Regieanweisungen in Klammern und Redezeichen hat, benennen jede Textart und begründen mit einem Merkmal.',
      routine: 'Tag 1: Drei Kinder lesen die drei Fassungen der Fabel vor, eine nach der anderen, die Theaterszene mit verteilten Rollen. Die Klasse sagt, was gleich ist (die Handlung) und was anders (wie der Text aussieht und klingt). Hängt die drei Fassungen nebeneinander und markiert in jeder ein Merkmal in Farbe. Tag 2: Die Kinder arbeiten auf ihrem Blatt.',
      note: {
        mistake: 'Die Kinder entscheiden nach dem Inhalt und sagen, alle drei seien Geschichten, weil derselbe Fuchs vorkommt. Verse und Strophen verwechseln sie, und die Zeilen der Theaterszene halten sie für Verse. Beim Vorlesen lesen sie die Regieanweisungen in Klammern mit.',
        words: 'Sag: „Die Geschichte ist dieselbe. Achte darauf, wie der Text aussieht.“ Frage: „Wer spricht in der Theaterszene? Woran siehst du das?“ Zu Vers und Strophe: „Ein Vers ist eine Zeile im Gedicht, eine Strophe ist eine Gruppe von Versen.“ Zu den Klammern: „Was in Klammern steht, spricht niemand. Es sagt, was man tut.“',
        watch: 'Die Reihenfolge der drei Fassungen wechselt von Kopie zu Kopie: Prüfe mit der Lehrerseite derselben Kopie. Auf dem Blatt für alle begründen die Kinder jede Textart mit einem Merkmal; auf dem schwereren schreiben sie zwei Sätze aus der Geschichte als Zeilen für ein Theaterstück („Rollenname (Regieanweisung): Das sagt die Rolle.“). Das leichtere Blatt endet mit einem Bild zu dem Text, der dem Kind am besten gefällt.',
      },
    },
    '3:poem-rhyme-simile-repetition': {
      title: 'Gedichte untersuchen: Reim, Wiederholung und Vergleich',
      objective: 'Die Kinder lesen zwei Gedichte, malen Reimwörter in gleicher Farbe an, bestimmen Paarreim und Kreuzreim mit Reimbuchstaben, unterstreichen einen Vergleich mit „wie“ und eine Wiederholung, schreiben eigene Vergleiche und auf dem schwereren Blatt eine Strophe im Kreuzreim weiter.',
      routine: 'Tag 1: Du bringst ein kurzes Gedicht mit, das nicht auf dem Blatt steht (zum Beispiel aus dem Lesebuch), liest es vor, und die Klasse klatscht bei jedem Reimwort. Ihr schreibt die letzten Wörter der Verse untereinander an die Tafel und gebt Buchstaben: Was gleich klingt, bekommt denselben. Dann denkt ihr euch gemeinsam einen Vergleich mit „wie“ aus („so leise wie eine Maus“) und sprecht eine Zeile mehrmals im Chor: So klingt eine Wiederholung. Tag 2: Die Kinder arbeiten auf ihrem Blatt.',
      note: {
        mistake: 'Die Kinder malen Wörter an, die gleich anfangen statt gleich aufhören, oder Wörter mitten im Vers. Beim Kreuzreim geben sie jedem Vers einen neuen Buchstaben, weil die Reimwörter nicht direkt untereinander stehen. Beim Vergleich unterstreichen sie nur das Wort „wie“ oder den ganzen Vers.',
        words: 'Sag: „Reimwörter klingen am Ende gleich. Lies nur die letzten Wörter der Verse.“ Frage: „Reimt sich dieser Vers auf den direkt darunter oder auf den übernächsten?“ Zum Vergleich: „Was wird womit verglichen? Warum gerade damit?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder Reimwörter an, schreiben zu zwei Wörtern das Reimwort auf und unterstreichen einen Satz mit „wie“. Auf dem Blatt für alle schreiben sie hinter jeden Vers den Reimbuchstaben, kreuzen an, was die Wiederholung bewirkt, und schreiben drei eigene Vergleiche. Das schwerere hat eine zweite Seite, auf der die Kinder eine Strophe im Kreuzreim weiterschreiben, mit Reimwörtern zur Auswahl. Die Gedichte wechseln von Kopie zu Kopie (zum Beispiel „Der Mond“ und „Der Regentag“ oder „Der Wind“ und „Der Frosch“).',
      },
    },
    '3:prepare-reading-aloud': {
      title: 'Einen Text zum Vorlesen vorbereiten',
      objective: 'Die Kinder bereiten eine kurze Geschichte zum Vorlesen vor: Sie setzen Vorlesezeichen (kurze und lange Pause, Betonung, die Stimme hebt sich, lauter und leiser werden), üben dreimal mit einem Partnerkind, das ankreuzt, und überlegen auf dem schwereren Blatt, wie zwei Figuren klingen.',
      note: {
        mistake: 'Die Kinder setzen Pausen nach jedem Wort oder mitten in eine Wortgruppe („Die ersten Tropfen | trommeln“). Sie unterstreichen fast jedes Wort zum Betonen und betonen dann keins. Beim Vorlesen lesen sie über ihre Zeichen hinweg genauso schnell wie vorher.',
        words: 'Sag: „Eine Pause kommt zwischen zwei Sinnschritte, nie mitten in eine Wortgruppe.“ Frage: „Welches Wort ist in diesem Satz das wichtigste?“ An der Sinnschritt-Tafel tippst du einen Satz ein, der nicht in der Geschichte steht (zum Beispiel „Am Abend sitzt die Katze leise vor der Tür.“), lässt ihn zuerst wie ein Roboter vorlesen, setzt mit der Klasse die Bögen und hört ihn in Bögen. Hat das Gerät keine deutsche Stimme, zeigt die Tafel nur die Bögen, und du liest selbst. So sehen die Kinder, wo ein Pausenstrich hingehört.',
        watch: 'Auf dem leichteren Blatt sind die Pausen schon eingezeichnet; die Kinder setzen Betonung und Pfeile. Auf dem Blatt für alle setzen sie alle Zeichen selbst, auf dem schwereren schreiben sie dazu auf, wie zwei Figuren klingen (zum Beispiel „Mia spricht …“). Die Lehrerseite zeigt einen Vorschlag für die Pausen; andere Pausen sind richtig, wenn sie zwischen Sinnschritten stehen. Die Tafel misst kein Tempo und sagt nicht, wo ein Bogen hingehört.',
      },
    },
    '3:read-aloud-to-an-audience': {
      title: 'Meinen Lieblingstext vorlesen',
      objective: 'Die Kinder wählen einen Text, den sie gern vorlesen (ein kurzes Gedicht oder eine Stelle aus ihrem Lieblingsbuch), planen eine kurze Einleitung, üben nach einem Plan und lesen vor; zwei Zuhörer füllen einen Zuhörerbogen aus.',
      routine: 'Tag 1: Die Kinder bringen ihren Text mit und üben nach dem Plan: zweimal still lesen, Vorlesezeichen setzen, vor dem Spiegel, einem Partnerkind. Du gehst herum und hörst bei schwierigen Wörtern zu. Tag 2: Vorleserunde in kleinen Gruppen oder vor der Klasse; zwei Zuhörer füllen für jedes Kind den Bogen aus. Wer das schwerere Blatt hat, liest danach in einer ersten Klasse vor.',
      note: {
        mistake: 'Die Kinder wählen einen zu langen Text und lesen hastig, um fertig zu werden. Die Einleitung vergessen sie und beginnen mitten in der Handlung, sodass die Zuhörer nicht wissen, wer vorkommt. Die Zuhörer kreuzen alles an, ohne zuzuhören.',
        words: 'Sag: „Wähle einen Text, den du so gut kennst, dass du beim Lesen aufschauen kannst.“ Frage: „Was müssen die Zuhörer wissen, bevor du anfängst?“ Zu den Zuhörern: „Schau auf das Kind, nicht auf den Bogen. Kreuz erst an, wenn es fertig ist.“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder ein kurzes Gedicht vor, auf dem Blatt für alle eine Stelle aus dem Lieblingsbuch (etwa eine Seite) mit Einleitung. Das schwerere plant das Vorlesen in einer ersten Klasse mit einer Frage, die die Erstklässler beantworten können; zwei Kinder der eigenen Klasse hören beim Üben zu. Sprich das Vorlesen in der ersten Klasse vorher mit der Kollegin oder dem Kollegen ab. Der Zuhörerbogen hat zwei Teile für zwei Zuhörer.',
      },
    },
    '3:freeze-frames': {
      title: 'Standbilder zu einer Geschichte',
      objective: 'Die Kinder lesen kurze Szenen (zum Beispiel „Streit um die Schaukel“), planen in Gruppen Standbilder mit Strichfiguren, verteilen die Rollen, zeigen das Gefühl mit Gesicht und Haltung und lassen die Zuschauer beschreiben, wer wer ist, was die Figuren fühlen und was gleich passiert.',
      routine: 'Tag 1: Du baust mit drei Kindern vor der Klasse ein Standbild zu einer Szene, die nicht auf dem Blatt steht (zum Beispiel: Ein Kind lässt in der Mensa sein Tablett fallen): Alle stehen still wie auf einem Foto. Die Zuschauer beschreiben, was sie sehen, und du tippst eine Figur an: Sie sagt einen Gedankensatz. Tag 2: Die Gruppen planen ihre Standbilder auf dem Blatt, proben und zeigen sie; die Zuschauer fragen, wer wer ist, was die Figuren fühlen und was gleich passiert.',
      note: {
        mistake: 'Die Kinder bewegen sich und sprechen im Standbild oder spielen die ganze Szene nach, statt einen Augenblick einzufrieren. Sie zeigen das Gefühl nur mit dem Gesicht, die Haltung bleibt gleich. Beim Planen malen sie die Figuren nebeneinander, ohne dass sie einander anschauen oder sich zueinander wenden.',
        words: 'Sag: „Ein Standbild ist ein Foto. Niemand bewegt sich, niemand spricht.“ Frage: „Wie steht jemand, der wütend ist? Und jemand, der Angst hat?“ Zu den Zuschauern: „Was siehst du, und woran siehst du es?“',
        watch: 'Auf dem leichteren Blatt planen die Gruppen ein Standbild zu einer Szene. Auf dem Blatt für alle sind es drei Szenen; auf dem schwereren auch, und die Kinder schreiben auf Seite 2 zu jeder Figur einen Gedankensatz. Die Szenen wechseln von Kopie zu Kopie (zum Beispiel „Der verlorene Rucksack“ mit Nora, Tim und Frau Berg). Drei Kinder in einer Gruppe reichen; wer keine Rolle hat, schaut zu.',
      },
    },
    '3:perform-a-play': {
      title: 'Ein kleines Theaterstück aufführen',
      objective: 'Die Kinder lesen das Theaterheft „Der Löwe und die Maus“, zählen, wie oft jede Rolle spricht, verteilen die Rollen, markieren ihre Sätze, kreuzen an, welche Dinge auf die Bühne kommen, planen vier Proben und führen das Stück auf; auf dem schwereren Blatt schreiben sie eine eigene Schlussszene.',
      routine: 'Tag 1: Ihr lest das Stück mit verteilten Rollen, und die Klasse klärt: Was in Klammern steht, spricht niemand. Dann arbeiten die Kinder auf ihrem Blatt: Sie zählen selbst, wie oft jede Rolle spricht, verteilen die Rollen und kreuzen an, welche Dinge auf die Bühne kommen. Tag 2: Die Gruppen basteln oder bringen die Dinge mit, die sie angekreuzt haben, proben nach ihrem Probenplan und spielen das Stück einander vor.',
      note: {
        mistake: 'Die Kinder zählen die Regieanweisungen mit oder jede Zeile statt jeden Einsatz der Rolle. Beim Ankreuzen der Dinge nehmen sie den Käse, weil er in einer anderen Fabel vorkommt. Beim Spielen lesen sie die Regieanweisungen laut vor oder sprechen ins Heft.',
        words: 'Sag: „Eine Rolle spricht, wenn ihr Name vorn steht. Was in Klammern steht, macht ihr, ihr sagt es nicht.“ Frage: „Was braucht ihr, damit die Zuschauer verstehen, was passiert?“ Bei den Proben: „Sprich zu den Zuschauern, nicht zum Heft.“',
        watch: 'Auf dem leichteren Blatt spielt das Kind die kleine Rolle des Jägers. Auf dem Blatt für alle und dem schwereren wählt es eine große Rolle; auf dem schwereren schreibt es auf Seite 4 eine neue Schlussszene im Format „Rollenname (Regieanweisung): Das sagt die Rolle.“. Die Lösungen stehen auf der Lehrerseite: Erzählerin 3-mal, Löwe 4-mal, Maus 4-mal, Jäger 2-mal; auf die Bühne kommen Baum aus Pappe, Nuss und Netz. Plane die vier Proben über mehrere Tage.',
      },
    },
    '3:reflect-on-learning': {
      title: 'Über das Lernen sprechen: Das kann ich jetzt',
      objective: 'Die Kinder schauen am Ende des Schuljahres auf eine Lernlandkarte mit sechs Inseln (Gespräche, Wortarten und Sätze, Rechtschreiben und Wörterbuch, Erzählen und Berichten, Lesen, Vortragen und Theater), malen jede in der Farbe an, die zu ihnen passt, und schreiben auf, worauf sie stolz sind, was ihnen geholfen hat und was sie noch üben möchten.',
      routine: 'Tag 1: Ihr legt Hefte, Plakate und Blätter aus dem Schuljahr zu den sechs Inseln auf Tische. Die Kinder gehen herum, schauen ihre alten Arbeiten an und erzählen einem Partner, woran sie sich erinnern. Tag 2: Die Kinder malen ihre Lernlandkarte an und schreiben dazu; im Sitzkreis sagt, wer möchte, einen Satz: „Darauf bin ich stolz.“',
      note: {
        mistake: 'Die Kinder malen alles grün, weil sie Rot für eine schlechte Note halten, oder alles rot, weil sie nicht wissen, was eine Insel meint. Bei „Ich habe gelernt, dass“ schreiben sie ein Thema („Wörterbuch“) statt etwas, das sie jetzt können.',
        words: 'Sag: „Es gibt kein Richtig und kein Falsch. Rot heißt nur: Das übe ich noch.“ Frage: „Woran erinnerst du dich bei dieser Insel? Was hast du da gemacht?“ Zum Satz: „Schreib, was du jetzt kannst: Ich kann im Wörterbuch …“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder, worauf sie stolz sind und was ihnen am meisten Spaß gemacht hat. Das Blatt für alle hat drei Satzanfänge, das schwerere dazu einen Tipp für die Kinder der neuen dritten Klasse. Die Lernlandkarte ist kein Test: Bewerte sie nicht, aber nutze sie für das Gespräch mit dem Kind oder den Eltern.',
      },
    },
    // ── Gespräche führen: Klassenrat, Diskussion und Meinung (DE-3c) ────────────────────────────────────────────
    '3:class-council': {
      title: 'Der Klassenrat: ein Anliegen vorbereiten',
      objective: 'Die Kinder lernen den Ablauf des Klassenrats in fünf Schritten und die drei Ämter kennen (die Leitung, die Protokollantin oder den Protokollanten, den Zeitwächter), ordnen Anliegen als Lob, Problem oder Vorschlag ein und bereiten auf einem Zettel ihr eigenes Anliegen vor; auf dem schwereren Blatt schreiben sie, wenn sie ein Problem nennen, zwei Lösungen, die sie der Klasse vorschlagen.',
      routine: 'Tag 1: Ihr richtet den Klassenrat ein: einen Briefkasten für die Zettel, einen festen Termin in der Woche, den Sitzkreis. Drei Kinder übernehmen die Ämter, und du spielst mit ihnen eine kurze Sitzung zu einem harmlosen Anliegen vor, etwa „Wie wäre es, wenn wir die Pflanzen gießen?“. Tag 2: Die Kinder arbeiten auf ihrem Blatt und werfen ihren Zettel in den Briefkasten; die erste echte Sitzung leitet ein Kind, der Klassen-Timer achtet mit auf die Zeit.',
      note: {
        mistake: 'Die Kinder schreiben ein Problem als Vorwurf an ein bestimmtes Kind („Tim ist immer gemein.“) statt als Sache, die die Klasse lösen kann. Einen Vorschlag halten sie für ein Problem, wenn hinter dem „Wir könnten …“ ein Ärgernis steht. Ein Lob schreiben sie fast nie, weil sie den Klassenrat für eine Beschwerdestunde halten.',
        words: 'Sag: „Im Klassenrat dürft ihr loben, ein Problem nennen oder etwas vorschlagen.“ Frage: „Sagt der Satz, was gut war, was stört, oder was wir anders machen könnten?“ Zum Problem: „Schreib, was passiert ist, nicht wer schuld ist. Dann können alle zusammen eine Lösung finden.“',
        watch: 'Auf dem leichteren Blatt ordnen die Kinder drei Anliegen ein, unter denen immer ein Lob steht, und schreiben ihr eigenes in einem Satz auf. Auf dem Blatt für alle fragt der Zettel „Worum geht es?“ und „Was wünsche ich mir?“; auf dem schwereren gibt es keine Übung, und wer ein Problem nennt, schreibt zwei Lösungen auf. Die Anliegen wechseln von Kopie zu Kopie (zum Beispiel das Drängeln vor der Turnhalle oder die laute Leseecke). Wechselt die Ämter jede Woche, damit jedes Kind einmal leitet; ein Anliegen über ein bestimmtes Kind besprichst du vorher allein mit den Beteiligten.',
      },
    },
    '3:i-messages': {
      title: 'Auf andere eingehen: Ich-Botschaften',
      objective: 'Die Kinder lesen kurze Streitszenen mit einer Du-Botschaft („Du machst immer meinen Turm kaputt!“) und formen sie zu einer Ich-Botschaft um: wie ich mich fühle, warum, und was ich mir wünsche; auf dem schwereren Blatt schreiben sie dazu die Antwort des anderen Kindes, die zeigt, dass es zugehört hat.',
      note: {
        mistake: 'Die Kinder schreiben die Du-Botschaft nur höflicher („Du sollst bitte nicht meinen Turm kaputt machen.“) und sagen nichts über sich. Als Gefühl nehmen sie „schlecht“ oder „doof“, und hinter „weil“ steht wieder ein Vorwurf („weil du gemein bist“). Der Wunsch wird zum Befehl.',
        words: 'Sag: „Eine Du-Botschaft sagt, was der andere falsch macht. Eine Ich-Botschaft sagt, wie es dir geht.“ Frage: „Wie fühlst du dich, wenn dein Turm kaputtgeht? Warum gerade so?“ Am Gefühlswetter tippt ein Kind zu einer Szene das Gesicht an, das seinem Gefühl am nächsten kommt; die Tafel antwortet freundlich. Dann sucht die Klasse ein genaueres Wort (gekränkt statt traurig, genervt statt wütend), das in die Ich-Botschaft kommt. „Was könnte helfen?“ zeigt nur, was dem Kind selbst guttut; den Wunsch an das andere Kind formuliert die Klasse selbst.',
        watch: 'Auf dem leichteren Blatt setzen die Kinder ein Gefühlswort ein und wählen die Gründe und Wünsche als Bausteine mit Buchstaben und Zahlen. Auf dem Blatt für alle schreiben sie die ganze Ich-Botschaft selbst, auf dem schwereren auch die Antwort des anderen Kindes. Die Gefühlswörter sind frei; jedes passt, das das Kind begründen kann. Das Gefühlswetter vergibt keine Punkte und zeigt nicht an, welches Gefühl richtig ist.',
      },
    },
    '3:discussion-stay-on-topic': {
      title: 'Diskutieren: beim Thema bleiben',
      objective: 'Die Kinder lesen Beiträge aus einer Diskussion (zum Beispiel zur Frage „Soll unsere Klasse eine Pausenspielkiste anschaffen?“), entscheiden, ob ein Beitrag beim Thema bleibt oder abschweift, üben die Satzanfänge der Beitragsleiter („Ich stimme … zu, weil …“) und diskutieren dann selbst, während ein Beobachterkind auf einem Bogen festhält, wer beim Thema bleibt und an andere anknüpft.',
      routine: 'Tag 1: Du liest zu einer anderen Frage (zum Beispiel „Sollen wir im Sommer einen Ausflug an den See machen?“) vier Beiträge vor, die du dir ausgedacht hast, und die Klasse sortiert: Wer bleibt beim Thema? Dann übt ihr die Satzanfänge der Beitragsleiter im Kreis: Jedes Kind beginnt mit einem Satzanfang und nennt das Kind, auf das es antwortet. Tag 2: Diskussion im Sitzkreis, etwa zehn Minuten mit dem Klassen-Timer; zwei Beobachterkinder füllen den Bogen aus und sagen am Ende, was ihnen aufgefallen ist.',
      note: {
        mistake: 'Die Kinder halten jeden Beitrag, der etwas Neues sagt, für abschweifend, auch wenn er die Frage weiterbringt (zum Beispiel „Wir können eine Liste machen, wer die Kiste aufräumt.“). In der Diskussion sagen sie nacheinander ihre eigene Meinung, ohne auf das Kind davor einzugehen. Beim Beobachten machen sie Striche für die Kinder, die sie mögen.',
        words: 'Sag: „Beim Thema bleibt, wer etwas zu unserer Frage sagt. Anknüpfen heißt: Du sagst, auf wen du antwortest.“ Frage: „Hilft dieser Satz, die Frage zu beantworten?“ Kommt die Diskussion vom Weg ab: „Was war noch einmal unsere Frage?“',
        watch: 'Ein Beitrag, der an einen anderen anknüpft, bleibt auch beim Thema: Das Beobachterkind macht bei jedem Beitrag einen Strich bei „bleibt beim Thema“ oder „schweift ab“ und, wenn er anknüpft, zusätzlich einen bei „knüpft an“. Auf dem leichteren Blatt schreiben die Kinder einen Beitrag mit einem Satzanfang der Leiter, auf dem Blatt für alle notieren sie Meinung und Grund vorher und in der Diskussion, an wessen Beitrag sie anknüpfen, auf dem schwereren dazu einen Gegengrund und ihre Antwort darauf; das Beobachterkind fasst dort das Ergebnis in zwei Sätzen zusammen. Die Fragen wechseln von Kopie zu Kopie (zum Beispiel ein Beet im Schulgarten).',
      },
    },
    '3:opinion-and-reasons': {
      title: 'Meinung sagen und begründen',
      objective: 'Die Kinder stimmen über eine Frage ab (zum Beispiel „Sollen am Freitag die Hausaufgaben ausfallen?“), sortieren auf dem leichteren Blatt Sätze in dafür, dagegen oder kein Grund und bauen ihren Argumente-Burger: oben die Meinung, in der Mitte zwei Gründe, unten der Schluss mit „Deshalb“; danach stimmen sie noch einmal ab und sehen, ob Gründe etwas verändert haben.',
      routine: 'Tag 1: Ihr stimmt über die Frage ab, und du hältst das Ergebnis in einem Klassendiagramm fest. Dann baust du an der Tafel einen Burger aus Brötchen, Belag und Brötchen: Meinung, zwei Gründe, Schluss. Zu einer anderen Frage (zum Beispiel „Sollen wir einen Klassenhamster haben?“) sortiert die Klasse ein paar Sätze, die du vorliest: dafür, dagegen oder kein Grund. Tag 2: Die Kinder bauen ihren Burger auf dem Blatt, einige lesen ihn vor, und ihr stimmt noch einmal ab; vergleicht die beiden Diagramme.',
      note: {
        mistake: 'Die Kinder schreiben als Grund ihre Meinung noch einmal mit anderen Worten („Ich finde es gut, weil es gut ist.“). Sätze, die nur zum Thema passen, aber nichts begründen (zum Beispiel „Mein Lieblingsfach ist Sport.“), halten sie für Gründe. Den Schluss lassen sie weg oder beginnen ihn mit einem neuen Grund.',
        words: 'Sag: „Ein Grund sagt, warum. Er muss für oder gegen die Frage sprechen.“ Frage: „Würde jemand wegen dieses Satzes seine Meinung ändern?“ Zum Schluss: „Mit ‚Deshalb‘ sagst du deine Meinung am Ende noch einmal.“ Wechselt ein Kind nachher die Seite, frag: „Welcher Grund hat dich überzeugt?“',
        watch: 'Auf dem leichteren Blatt kommen beide Gründe aus dem Gründekasten. Auf dem Blatt für alle finden die Kinder zwei eigene Gründe und ein Beispiel, auf dem schwereren dazu einen Gegengrund („Manche sagen, dass … Aber …“). Im Gründekasten stehen immer zwei Sätze, die gar keine Gründe sind. Beide Meinungen sind richtig, wenn sie gut begründet sind; bewerte die Begründung, nie die Seite.',
      },
    },
    '3:ask-and-summarize': {
      title: 'Nachfragen und zusammenfassen',
      objective: 'Die Kinder lesen, was andere Kinder erzählen (zum Beispiel von den Ferien), wählen oder schreiben eine Zusammenfassung, die genau das Wichtigste wiedergibt und nichts dazuerfindet, stellen eine Nachfrage mit einem Fragewort und geben auf dem schwereren Blatt eine freundliche Rückmeldung.',
      routine: 'Tag 1: Ein Kind erzählt der Klasse kurz von seinem Wochenende. Ein zweites Kind fasst zusammen („Du hast also erzählt, dass …“), und das erste sagt, ob es stimmt. Dann stellt ein drittes Kind eine Frage mit Wie, Warum oder Was. Übt die drei Schritte mehrmals. Tag 2: Die Kinder arbeiten auf ihrem Blatt und üben danach zu dritt mit eigenen Erzählungen.',
      note: {
        mistake: 'Die Kinder wählen die Zusammenfassung, die am meisten Wörter aus der Erzählung wiederholt, oder eine, die etwas dazuerfindet. Beim Zusammenfassen sagen sie ihre eigene Meinung („Du hast also erzählt, dass Ferien toll sind.“). Auch ihre Nachfragen lassen sich mit Ja oder Nein beantworten oder fragen nach etwas, das schon erzählt wurde.',
        words: 'Sag: „Zusammenfassen heißt: das Wichtigste mit deinen Worten, nichts dazu.“ Frage: „Hat das Kind das wirklich erzählt? Wo steht es?“ Zur Nachfrage: „Frag nach etwas, das du noch nicht weißt, und beginne mit Wie, Warum oder Was.“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder zu jedem Beitrag eine von drei Zusammenfassungen an und schreiben eine Frage. Auf dem Blatt für alle fassen sie selbst zusammen, auf dem schwereren geben sie zusätzlich eine Rückmeldung („Ich finde gut, dass …“). Der Anfang passt zur Art des Beitrags: Wer von den Ferien erzählt, hört „Du hast also erzählt, dass …“, wer einen Vorschlag für den Ausflug macht, „Du meinst also, dass …“, wer ein Spiel erklärt, „Habe ich richtig verstanden, dass …?“. Die falschen Zusammenfassungen erfinden etwas dazu oder lassen das Wichtigste weg: Lass die Kinder sagen, was an ihnen nicht stimmt.',
      },
    },
    '3:du-or-sie': {
      title: '„Du“ oder „Sie“? So spreche ich mit wem',
      objective: 'Die Kinder entscheiden bei Personen aus ihrem Alltag (der Tante, der Nachbarin, der Schulleiterin, dem Freund), ob sie mit „du“ oder mit „Sie“ angesprochen werden, setzen in Sätzen die passende Form ein und schreiben auf dem schwereren Blatt dieselbe Bitte an zwei Personen und formen Sätze in die Höflichkeitsform um.',
      routine: 'Tag 1: Ihr spielt kurze Szenen: Ein Kind bittet einmal seinen Freund und einmal die Verkäuferin in der Bäckerei um Hilfe. Die Klasse achtet darauf, was sich ändert: „Hallo“ wird „Guten Tag“, „kannst du“ wird „können Sie“. Sammelt an der Tafel zwei Spalten mit Personen. Tag 2: Die Kinder arbeiten auf ihrem Blatt und spielen danach zu zweit eine Bitte an eine Person, zu der sie „Sie“ sagen.',
      note: {
        mistake: 'Die Kinder entscheiden nach dem Wort davor: „mein“ heißt für sie „du“, „die“ heißt „Sie“. Bei Nachbarn und bei Lehrerinnen sind sie unsicher, weil sie sie gut kennen. In der Höflichkeitsform ändern sie nur das Pronomen und lassen das Verb stehen („Kannst Sie mir helfen?“) oder schreiben „sie“ klein.',
        words: 'Sag: „Kinder, deine Familie und gute Freunde sprichst du mit du an. Erwachsene, die nicht zu deiner Familie gehören und die du nicht gut kennst, sprichst du mit Sie an.“ Frage: „Wer ist das? Gehört sie zu deiner Familie?“ Zur Höflichkeitsform: „Mit Sie ändert sich auch das Verb: können Sie, haben Sie. Und Sie schreibst du groß.“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei jeder Person die Fassung A oder B an. Auf dem Blatt für alle kommen Sätze dazu, in denen sie das passende Wort einkreisen, auf dem schwereren schreiben sie die Bitte selbst und formen Sätze für die Schulleiterin um. Die Listen brechen das Muster mit dem kleinen Wort davor absichtlich: „meine Lehrerin Frau Berg“ bekommt die Fassung mit „Sie“, „das Nachbarskind Mia“ die mit „du“. Bei Lehrkräften gilt an deutschen Schulen meist „Sie“, auch wenn die Kinder sie gut kennen; gibt es an deiner Schule eine andere Regel, sag es den Kindern vorher.',
      },
    },
    // ── Eine Erzählung schreiben: vom Aufbau bis zur Reinschrift (DE-3c) ────────────────────────────────────────
    '3:story-arc': {
      title: 'Der Aufbau einer Erzählung: Einleitung, Hauptteil, Schluss',
      objective: 'Die Kinder ordnen die Abschnitte einer Geschichte (zum Beispiel „Der verschwundene Rucksack“) in die Kästchen einer Spannungskurve, finden den Höhepunkt als spannendsten Moment und schreiben auf dem schwereren Blatt die fehlende Einleitung: wer, wo, wann.',
      note: {
        mistake: 'Die Kinder halten den Abschnitt mit „Plötzlich“ für den Höhepunkt, ohne zu lesen, ob dort wirklich das Spannendste passiert. Die Einleitung erkennen sie nicht, wenn sie nicht mit „Es war einmal“ beginnt. In der eigenen Einleitung erzählen sie schon die halbe Geschichte.',
        words: 'Sag: „Eine Erzählung ist wie ein Berg: Die Einleitung sagt, wer, wo und wann; dann steigt die Spannung bis zum Höhepunkt; im Schluss löst sich alles.“ Frage: „Wo ist es am spannendsten? Wo weißt du nicht, wie es ausgeht?“ An der Geschichtenleine hängt ein Kind die vier Karten vom „Backtag“ auf, und die Leine erzählt sie mit „Zuerst“, „Dann“, „Danach“ und „Zum Schluss“ (ohne deutsche Stimme auf dem Gerät liest du die Karten vor). Frag: „Wo ist hier der spannendste Moment? Was könnte beim Backen schiefgehen?“ So merkt die Klasse, dass eine Erzählung einen Höhepunkt braucht. Die Leine sagt nie, ob eine Reihenfolge stimmt.',
        watch: 'Auf dem leichteren Blatt sind es drei Abschnitte: Einleitung, Höhepunkt und Schluss. Auf dem Blatt für alle bringen die Kinder sechs Abschnitte in die richtige Reihenfolge und malen einen Stern an den Höhepunkt. Das schwerere hat fünf Abschnitte, und die Einleitung schreiben die Kinder selbst; sie muss zu den Abschnitten passen (zum Beispiel zu Lara im Streichelzoo). Auf dem Blatt für alle und dem schwereren steht „plötzlich“ auch in einem Abschnitt, der nicht der Höhepunkt ist: Das Wort allein verrät ihn nicht. Die Lösungen jeder Kopie stehen auf ihrer Lehrerseite.',
      },
    },
    '3:plan-a-story': {
      title: 'Gemeinsam eine Geschichte planen',
      objective: 'Die Kinder planen in Vierergruppen eine Geschichte zu einem Reizwort (zum Beispiel „Gewitter“ oder „Zauberstein“): Jedes Kind schreibt zuerst still seine Ideen in seine Ecke eines Placemats, dann einigt sich die Gruppe auf Figuren, Ort und Zeit, das Problem, den Höhepunkt und die Lösung; auf dem schwereren Blatt denkt sie sich zwei Schlüsse aus und begründet ihre Wahl.',
      routine: 'Tag 1: Du vergrößerst Seite 1 auf A3 und legst sie in die Mitte jeder Gruppe. Jedes Kind schreibt drei Minuten lang still in seine Ecke, was ihm zum Reizwort einfällt; danach liest jedes Kind seine Ideen vor, und die Gruppe unterstreicht, was sie nehmen will. Tag 2: Die Gruppe füllt den Schreibplan auf Seite 2 aus und erzählt ihre Geschichte der Klasse in fünf Sätzen.',
      note: {
        mistake: 'Ein Kind bestimmt den ganzen Plan, und die Ideen der anderen gehen verloren. Die Gruppe nimmt alle Ideen auf einmal und hat am Ende fünf Probleme und keinen Höhepunkt. Das Problem ist zu klein, um spannend zu werden („Es regnet.“), oder es wird schon im Problem gelöst.',
        words: 'Sag: „Erst schreibt jeder still, dann hört ihr einander zu, dann entscheidet ihr gemeinsam.“ Frage: „Welche Idee macht die Geschichte am spannendsten?“ Zum Problem: „Was geht schief? Wie wird es noch schlimmer, bevor es gut ausgeht?“',
        watch: 'Auf dem leichteren Blatt kreuzt die Gruppe im Plan Figuren und Orte an oder schreibt eigene dazu. Auf dem Blatt für alle schreibt sie den Plan in Stichwörtern, auf dem schwereren denkt sie sich zwei Schlüsse aus und begründet, welchen sie nimmt. Es gibt keine festen Lösungen; achte darauf, dass das Problem im Höhepunkt am größten ist und der Schluss es löst. Aus diesem Plan schreiben die Kinder in den nächsten Stunden ihre eigene Erzählung.',
      },
    },
    '3:words-for-effect': {
      title: 'Spannend erzählen: Satzanfänge und treffende Wörter',
      objective: 'Die Kinder überarbeiten einen langweiligen Text, in dem jeder Satz mit „Dann“ beginnt und die Figuren nur „gehen“ und „sagen“: Sie nehmen neue Satzanfänge aus einer Werkzeugkiste, wählen treffende Verben (schlich, flüsterte, rannte) und schreiben den Text auf Seite 2 spannend neu; auf dem schwereren Blatt kommen wörtliche Rede und ein Satz mit einem Gefühl dazu.',
      routine: 'Tag 1: Du liest den langweiligen Text mit gleichförmiger Stimme vor, und die Klasse zählt die „Dann“. Danach liest du einen Satz zweimal, der nicht im Text steht: „Dann ging Max über die Brücke.“ und „Langsam stapfte Max über die alte Brücke.“ Die Klasse sagt, was anders klingt. Spielt ein paar Verben aus der zweiten Schublade pantomimisch vor. Tag 2: Die Kinder arbeiten auf ihrem Blatt und lesen danach einem Partner ihren neuen Text vor.',
      note: {
        mistake: 'Die Kinder ersetzen „Dann“ durch „Plötzlich“ in jedem Satz, und der Text ist wieder gleichförmig. Nach dem neuen Satzanfang lassen sie das Verb hinter dem Subjekt stehen („Langsam Max stapfte …“). Ein treffendes Verb nehmen sie, auch wenn es nicht passt: Wer leise sein will, „schreit“ nicht.',
        words: 'Sag: „Beginne die Sätze verschieden. Jeder Satzanfang aus der Kiste darf nur einmal vorkommen.“ Frage: „Wie bewegt sich Lea, wenn sie Angst hat? Wie spricht Tom, wenn niemand ihn hören soll?“ Zur Satzstellung: „Nach dem neuen Anfang kommt das Verb gleich an die zweite Stelle: Langsam stapfte Max.“',
        watch: 'Auf dem leichteren Blatt ersetzen die Kinder nur die Satzanfänge. Auf dem Blatt für alle kreuzen sie in Sätzen das treffende Verb an und nehmen in ihrem Text auch Verben aus der zweiten Schublade; auf dem schwereren steht das Gesagte im Text nur berichtet (zum Beispiel „Dann sagte Lea, dass sie ein Geräusch hört.“), und die Kinder machen daraus wörtliche Rede und schreiben einen Satz mit einem Gefühl aus der dritten Schublade. Die Texte wechseln von Kopie zu Kopie (zum Beispiel „Die Nachtwanderung“). Achte auf die Verbzweitstellung: Sie ist der häufigste Fehler dieser Stunde.',
      },
    },
    '3:revise-a-story': {
      title: 'Die Checkliste für die Erzählung',
      objective: 'Die Kinder prüfen den Entwurf eines anderen Kindes mit einer Checkliste (Überschrift, Einleitung mit wer, wo und wann, ein spannender Höhepunkt, ein klarer Schluss, Präteritum, wechselnde Satzanfänge, wörtliche Rede, Gefühle), kreuzen ja oder noch nicht an, schreiben einen Tipp und prüfen danach ihre eigene Erzählung.',
      routine: 'Tag 1: Du zeigst groß einen kurzen Entwurf, den du selbst geschrieben hast und der nicht auf dem Blatt steht, und die Klasse geht die Checkliste Frage für Frage durch: Bei jeder Frage zeigt ihr die Stelle im Text, die dafür oder dagegen spricht. Formuliert zusammen einen freundlichen Tipp. Tag 2: Jedes Kind prüft seine eigene Erzählung aus den letzten Stunden mit der Checkliste auf Seite 2 und markiert, was es noch ändern will.',
      note: {
        mistake: 'Die Kinder kreuzen überall „ja“ an, weil sie dem Text nichts Schlechtes nachsagen wollen, oder „noch nicht“, ohne die Stelle zu nennen. Ihr Tipp ist ein Urteil („Das ist langweilig.“) oder so allgemein, dass der Autor nichts damit anfangen kann („Schreib schöner.“). Bei der eigenen Erzählung sehen sie dieselben Lücken nicht.',
        words: 'Sag: „‚Noch nicht‘ ist kein Fehler. Es heißt: Das kannst du beim Überarbeiten noch verbessern.“ Frage: „Wo im Text siehst du das? Zeig mir die Stelle.“ Zum Tipp: „Sag genau, was der Autor tun kann: Schreib, wann es passiert.“',
        watch: 'Auf dem leichteren Blatt prüfen die Kinder den fremden Entwurf und ihren eigenen Text nur mit den ersten vier Fragen zum Aufbau. Auf dem Blatt für alle nehmen sie die ganze Checkliste, auf dem schwereren schreiben sie dazu ein Ziel für die nächste Fassung. Die Entwürfe wechseln von Kopie zu Kopie und haben absichtlich Lücken (zum Beispiel hat Tariks Entwurf keine Überschrift, und in Ellas beginnt fast jeder Satz mit „Dann“). Die Checkliste brauchen die Kinder wieder in der Schreibkonferenz.',
      },
    },
    '3:revise-a-story#schreibkonferenz': {
      title: 'Die Schreibkonferenz',
      objective: 'Die Kinder halten in Dreiergruppen eine Schreibkonferenz: Das Autorenkind liest seinen Entwurf vor, die anderen hören zu, loben zuerst und geben dann Tipps zu Inhalt, Aufbau und auf dem schwereren Blatt zur Wortwahl; das Autorenkind entscheidet, welche Tipps es übernimmt, und schreibt auf, was es ändert.',
      routine: 'Tag 1: Du spielst mit zwei Kindern vor der Klasse eine Konferenz vor, mit deinem eigenen kurzen Text als Entwurf: Die Kinder loben, geben einen Tipp, und du entscheidest laut, ob du ihn übernimmst und warum. Die Klasse sammelt, welche Rückmeldungen geholfen haben. Tag 2: Auf dem leichteren Blatt und dem Blatt für alle kreuzen die Kinder zuerst an, welche Rückmeldung hilft; dann halten alle ihre Konferenzen; jedes Kind ist einmal Autorenkind.',
      note: {
        mistake: 'Die Konferenzkinder beginnen mit Kritik oder geben nur Lob, das nichts sagt („Alles gut.“). Das Autorenkind verteidigt seinen Text, statt zuzuhören, oder übernimmt jeden Tipp, auch wenn er nicht zu seiner Geschichte passt. Die Konferenzkinder schreiben den Text des anderen selbst um.',
        words: 'Sag: „Zuerst sagt ihr, was gut ist. Dann gebt ihr einen Tipp, der genau sagt, was man ändern kann.“ Frage das Autorenkind: „Hilft dir der Tipp? Passt er zu deiner Geschichte?“ Zu den Konferenzkindern: „Ihr gebt Tipps. Schreiben und entscheiden tut das Autorenkind.“',
        watch: 'Auf dem leichteren Blatt kreuzt jedes Konferenzkind einen Smiley an und schreibt einen Tipp; das Autorenkind entscheidet bei jedem Tipp, ob es ihn übernimmt; auf den anderen Blättern kann es Tipps auch zum Teil übernehmen. Auf dem Blatt für alle gibt es Tipps zu Inhalt und Aufbau, auf dem schwereren auch zur Wortwahl, und das Autorenkind überarbeitet seinen Text mit einer anderen Stiftfarbe, damit man sieht, was es geändert hat. Plane für jede Konferenz etwa zehn Minuten ein; der Klassen-Timer hilft, dass alle drei Kinder drankommen.',
      },
    },
    '3:final-copy': {
      title: 'Die Reinschrift: Überschrift, Rand und Absätze',
      objective: 'Die Kinder lernen die Regeln der Reinschrift (links einen Rand, die Überschrift in die Mitte, jeden Absatz in einer neuen Zeile eingerückt, saubere Schrift), finden in einer Geschichte Einleitung, Hauptteil und Schluss als Absätze und schreiben einen Text ins Reine; auf dem schwereren Blatt ist es die eigene überarbeitete Erzählung.',
      routine: 'Tag 1: Du zeigst groß zwei Fassungen einer Geschichte, die nicht auf dem Blatt steht, eine ohne Absätze und Rand, eine als Reinschrift. Die Klasse sagt, welche sie lieber liest und warum, und ihr sammelt die Regeln. Dann sucht ihr gemeinsam, wo in der Geschichte ein neuer Teil beginnt. Tag 2: Die Kinder arbeiten auf ihrem Blatt und schreiben ins Reine; die fertigen Reinschriften hängt ihr aus oder legt sie in ein Klassenbuch.',
      note: {
        mistake: 'Die Kinder beginnen jeden Satz in einer neuen Zeile oder schreiben alles in einem Block. Beim Einrücken rücken sie jede Zeile ein, nicht nur die erste des Absatzes. Den Hauptteil lassen sie beim ersten „Plötzlich“ beginnen statt dort, wo die Handlung anfängt. Beim Abschreiben übertragen sie Fehler aus dem Entwurf, die sie längst verbessert hatten.',
        words: 'Sag: „Ein neuer Absatz beginnt, wo ein neuer Teil der Geschichte anfängt.“ Frage: „Wo ist die Einleitung zu Ende? Wo beginnt das, was passiert?“ Zum Verschreiben: „Streich das Wort mit einem Strich durch und schreib es richtig dahinter.“',
        watch: 'Auf dem leichteren Blatt bringen die Kinder drei Absätze in die richtige Reihenfolge und schreiben die Geschichte ab. Auf dem Blatt für alle steht der Text ohne Absätze, und die Kinder schreiben auf, mit welchem Satz Hauptteil und Schluss beginnen (zum Beispiel beim „Kuchen für Mama“ mit Satz 3 und Satz 8). Auf dem schwereren schreiben sie ihre eigene überarbeitete Erzählung ins Reine. Der rote Strich auf Seite 2 zeigt den Rand.',
      },
    },
    // ── Berichten und beschreiben (DE-3c) ───────────────────────────────────────────────────────────────────────
    '3:write-a-report': {
      title: 'Ein Bericht: Wer? Was? Wann? Wo? Wie? Warum?',
      objective: 'Die Kinder schauen Bilder von einem Unfall in der großen Pause an, lesen die Notiz der Pausenaufsicht, beantworten die W-Fragen und die Frage nach den Folgen, kreisen auf dem Blatt für alle Wörter ein, die nicht in einen Bericht gehören (plötzlich, schrecklich), und schreiben einen sachlichen Bericht im Präteritum; auf dem schwereren Blatt für die Schülerzeitung.',
      routine: 'Tag 1: Ein Kind erzählt spannend, wie in einer Geschichte, von einem anderen kleinen Ereignis (zum Beispiel: Beim Turnen ist der Ball auf den Schrank geflogen). Dann liest du einen kurzen Bericht über dasselbe Ereignis vor. Die Klasse sammelt, was anders ist: keine Gefühle, keine spannenden Wörter, die richtige Reihenfolge, alle W-Fragen. Tag 2: Die Kinder arbeiten auf ihrem Blatt und lesen danach einem Partner ihren Bericht vor; der Partner prüft, ob alle W-Fragen beantwortet sind.',
      note: {
        mistake: 'Die Kinder schreiben eine Erzählung mit Spannung und Gefühlen statt eines Berichts. Sie lassen die Zeitangabe oder den Grund weg, weil beides auf den Bildern selbstverständlich scheint. Bei „Wie?“ schreiben sie, was danach geschah, statt wie der Unfall passiert ist. Sie wechseln zwischen Perfekt und Präteritum.',
        words: 'Sag: „Ein Bericht sagt sachlich und in der richtigen Reihenfolge, was passiert ist. Der Leser war nicht dabei.“ Frage: „Hat der Leser alle Antworten auf die W-Fragen? Wann war das? Warum ist das Kind gestolpert? Was geschah danach?“ Zu den Gefühlen: „Was du gefühlt hast, gehört in eine Erzählung, nicht in einen Bericht.“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder die richtigen Antworten auf die W-Fragen an und setzen Wörter in einen Lückenbericht ein. Auf dem Blatt für alle schreiben sie Stichwörter und den Bericht mit Satzanfängen, auf dem schwereren einen Bericht für die Schülerzeitung ohne Hilfen. Die Kinder in der Geschichte wechseln von Kopie zu Kopie (Tim und Ela oder Jonas und Mira). „Wie?“ fragt, wie der Unfall passiert ist; was danach geschah (die Pausenaufsicht wird geholt, ein Pflaster kommt aufs Knie), gehört zu „Welche Folgen?“. Auf dem Blatt für alle kreisen die Kinder in einem fremden Bericht die Wörter ein, die nicht hineingehören.',
      },
    },
    '3:write-for-a-reader': {
      title: 'Für wen schreibe ich? Leser bedenken',
      objective: 'Die Kinder lesen, was auf einem Klassenausflug passiert ist (zum Beispiel in den Zoo), kreuzen bei zwei Lesern an, was jeder wissen will (Oma will hören, wie es war; die Parallelklasse plant selbst einen Ausflug), und schreiben für beide Leser einen eigenen Text; auf dem schwereren Blatt erklären sie, warum die Texte verschieden sind.',
      routine: 'Tag 1: Du liest zwei kurze Texte über dasselbe Erlebnis vor, einen Brief an eine Freundin und einen Hinweis für eine andere Klasse, und die Klasse rät, für wen jeder geschrieben ist. Sammelt an der Tafel, woran man es merkt: die Anrede, die Gefühle, die Auskünfte. Tag 2: Die Kinder arbeiten auf ihrem Blatt und lesen danach einem Partner einen ihrer Texte vor; der Partner rät, für wen er ist.',
      note: {
        mistake: 'Die Kinder schreiben zweimal fast denselben Text und ändern nur die Anrede. In den Brief an Oma schreiben sie Preise und Abfahrtszeiten, in den Text für die Parallelklasse ihre Gefühle. Bei den Fragen kreuzen sie für beide Leser alles an.',
        words: 'Sag: „Bevor du schreibst, überleg: Wer liest das, und was will er wissen?“ Frage: „Braucht Oma den Preis für den Eintritt? Braucht die andere Klasse dein schönstes Erlebnis?“ Zum Ton: „Wie beginnst du einen Brief an Oma? Wie einen Tipp für andere Kinder?“',
        watch: 'Manche Fragen passen zu beiden Lesern, zum Beispiel welche Tiere es gibt; wichtig ist, dass die Kinder ihre Wahl begründen. Auf dem leichteren Blatt schreiben die Kinder für jeden Leser zwei Sätze. Auf dem Blatt für alle schreiben sie auf Seite 2 einen Brief an Oma und einen Tipp für die Klasse 3c mit vorgegebenen Anfängen, auf dem schwereren dazu einen Satz, warum die Texte verschieden sind. Der Ausflug wechselt von Kopie zu Kopie (zum Beispiel auf den Bauernhof).',
      },
    },
    '3:describe-an-object': {
      title: 'Einen Gegenstand beschreiben: die Fundsache',
      objective: 'Die Kinder schauen sich die Sachen in einer Fundkiste genau an (Rucksäcke und Mützen, die sich nur in einem Merkmal unterscheiden), ordnen auf dem leichteren Blatt Suchanzeigen dem richtigen Gegenstand zu und schreiben auf den anderen selbst eine Suchanzeige, so genau, dass nur ihre Sache passt: Farbe, Muster, Form, Größe und was sie besonders macht.',
      routine: 'Tag 1: Du legst drei ähnliche Gegenstände aus der Fundkiste der Schule auf den Tisch, etwa drei Mützen. Ein Kind beschreibt eine davon, ohne sie zu zeigen, und die Klasse rät. Passt die Beschreibung auf mehr als eine Mütze, fragt die Klasse nach, bis nur noch eine übrig bleibt. Tag 2: Die Kinder arbeiten auf ihrem Blatt und tauschen danach ihre Anzeigen: Der Partner sucht die passende Sache in der Fundkiste auf dem Blatt.',
      note: {
        mistake: 'Die Kinder beschreiben nur die Farbe, obwohl zwei Rucksäcke dieselbe Farbe haben. Sie schreiben, was ihnen an der Sache gefällt („Er ist sehr schön.“), statt was man sehen kann. Beim Zuordnen lesen sie nur das erste Merkmal der Anzeige und nehmen den ersten Gegenstand, der passt.',
        words: 'Sag: „Eine Suchanzeige muss so genau sein, dass nur eine Sache passt.“ Frage: „Welche andere Sache in der Kiste sieht fast genauso aus? Was ist bei deiner anders?“ Zum Zuordnen: „Lies Merkmal für Merkmal und streich jede Sache weg, die nicht passt.“',
        watch: 'Auf dem leichteren Blatt ordnen die Kinder zwei Anzeigen den Sachen in der Fundkiste zu und schreiben, warum eine andere Sache nicht passt. Auf dem Blatt für alle füllen sie für einen bestimmten Rucksack ein Anzeigenformular aus, auf dem schwereren schreiben sie die Anzeige in ganzen Sätzen. Zu jeder gesuchten Sache liegen zwei ähnliche in der Kiste, die sich jeweils nur in einem Merkmal unterscheiden: Daran merken die Kinder, welches Merkmal sie unbedingt nennen müssen.',
      },
    },
    '3:write-instructions': {
      title: 'Eine Vorgangsbeschreibung: Schritt für Schritt',
      objective: 'Die Kinder bringen Bilder zum Kresse-Säen in die richtige Reihenfolge, schreiben die Anleitung ab oder selbst, mit dem Material zuerst und den Schritten in der Du-Form (Lege …, Gieße …), und beschreiben auf dem schwereren Blatt ein Spiel, das sie gut kennen, sodass ein anderes Kind es spielen kann.',
      routine: 'Tag 1: Ein Kind schmiert vor der Klasse ein Butterbrot, und die Klasse sagt zu jedem Schritt den Satz in der Du-Form („Nimm eine Scheibe Brot.“); du schreibst Material und Schritte an die Tafel. Dann arbeiten die Kinder auf ihrem Blatt. Tag 2: Ihr sät die Kresse genau nach den Anleitungen der Kinder und merkt, wo ein Schritt fehlt; die Schale bleibt im Klassenzimmer, und ihr gießt sie jeden Tag. Wer das schwerere Blatt hat, liest seine Spielanleitung einem Partner vor.',
      note: {
        mistake: 'Die Kinder bringen die Bilder nach dem Aussehen in eine Reihe und übersehen, dass die Kresse erst wächst, nachdem gesät wurde. In ihrer Anleitung wechseln sie zwischen „man“, „ich“ und der Du-Form. Das Material lassen sie weg, oder sie beginnen jeden Schritt mit „Dann“.',
        words: 'Sag: „Eine Vorgangsbeschreibung erklärt Schritt für Schritt, wie man etwas macht, sodass ein anderer es nachmachen kann.“ Frage: „Was muss zuerst passieren? Was kann erst danach kommen?“ Zur Form: „Sprich das andere Kind direkt an: Lege, Gieße, Stelle.“',
        watch: 'Auf dem leichteren Blatt ordnen die Kinder die Bilder und schreiben die vorgegebenen Sätze in der richtigen Reihenfolge ab. Auf dem Blatt für alle schreiben sie die Schritte selbst und beginnen jeden mit dem Wort, das davorsteht (Zuerst, Dann, Danach, Anschließend, Jeden Tag, Zum Schluss). Auf dem schwereren schreiben sie zusätzlich eine Spielanleitung mit Mitspielern, Material, Ablauf und wer gewinnt. Die Bilder zeigen, wie die Kresse wächst: Daran erkennen die Kinder die Reihenfolge.',
      },
    },
    '3:spoken-and-written': {
      title: 'Gesprochen und geschrieben: Was ist anders?',
      objective: 'Die Kinder lesen, wie ein Kind vom Sportfest erzählt (mit „äh“, „halt“, „ham“ und vielen „und dann“), vergleichen es mit dem geschriebenen Anfang seines Berichts, kreisen die Wörter ein, die man nur beim Sprechen sagt, und schreiben gesprochene Sätze so, wie man sie in einem Bericht schreibt; auf dem schwereren Blatt halten sie die Unterschiede in einer Tabelle fest.',
      routine: 'Tag 1: Du liest die Sprechblasen genau so vor, wie das Kind erzählt, mit allen Pausen und Füllwörtern, und danach den geschriebenen Anfang. Die Klasse sagt, was ihr auffällt. Dann erzählt ein Kind frei von seiner Pause, und die anderen zählen leise die „und dann“. Tag 2: Die Kinder arbeiten auf ihrem Blatt und lesen danach einem Partner einen umgeschriebenen Satz vor.',
      note: {
        mistake: 'Die Kinder halten gesprochene Sprache für falsch und finden, man dürfe so nicht reden. Beim Einkreisen nehmen sie auch Sachwörter (zum Beispiel „Staffellauf“ oder „Medaille“), weil sie in der Sprechblase stehen, oder sie kreisen nur „voll“ ein, das allein auch geschrieben vorkommt. Beim Umschreiben streichen sie „äh“, lassen aber „ham“ und „so ’ne“ stehen oder behalten das Perfekt.',
        words: 'Sag: „Beim Sprechen ist das ganz normal. Beim Schreiben hat der Leser dich nicht vor sich, deshalb schreiben wir ganze Sätze.“ Frage: „Würdest du dieses Wort auch in einen Bericht schreiben?“ Zum Umschreiben: „Schreib das ganze Wort aus und setze den Satz ins Präteritum: Wir rannten.“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder die gesprochenen Wörter ein, „voll schnell“ oder „voll weit“ als Ganzes, und schreiben einen Satz um. Auf dem Blatt für alle schreiben sie drei Sätze um, auf dem schwereren füllen sie dazu auf Seite 2 eine Tabelle aus: Füllwörter, Satzanfänge, Zeitform, ganze Sätze. Die Erzählungen wechseln von Kopie zu Kopie (Jonas beim Staffellauf oder Sophie beim Weitsprung). Achte darauf, dass vor Namen im Bericht kein Artikel steht (zum Beispiel „Malte“, nicht „der Malte“).',
      },
    },
  },
};
