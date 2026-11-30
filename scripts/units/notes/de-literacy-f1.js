'use strict';
/**
 * Lehrerhinweise, Deutsch, Deutsch Klasse 1: die 42 Stunden der Stage F-4 (Daily Teaching System), die das ganze erste
 * Schuljahr füllen: Ankommen, die Buchstaben nach dem Lesescope scripts/readers/scope.de.js (M A bis X Y Qu C),
 * Zuhören, Erzählen, Gedicht, Bilderbuchkino, Sätze schreiben und Nomen groß. Geschrieben aus dem, was die deutschen
 * Blätter jeder Stufe DRUCKEN (batch-de-1 G1-679 bis G1-709 und die älteren K-Blätter, gerendert gelesen) und aus dem,
 * was die Werkzeuge wirklich tun (mini tools/<key>.js). Anrede: du. Keine Übersetzung der englischen Hinweise.
 * Die Lautgebärde zeichnet kein Blatt vor: Jede Fibel hat ihre eigene, das Kästchen mit der Hand ist dafür leer.
 * `node scripts/units/notes/apply.js` führt diese Datei in frontend/content/units/points/de.json zusammen.
 */
module.exports = {
  loc: 'de',
  points: {
    '1:syllable-vowel': {
      title: 'Silbenkönige: Jede Silbe hat einen Selbstlaut',
      objective: 'Die Kinder finden in jedem gedruckten Silbenbogen den König, den Selbstlaut oder Zwielaut, setzen einen Punkt darauf und merken: So viele Bögen, so viele Könige.',
      routine: 'Tag 1: Namen schwingen im Stuhlkreis. Bei jedem Bogen steht ein Kind auf und hält eine Papierkrone hoch, die Klasse ruft nur den König: „Ma-ri-a: a, i, a.“ Tag 2: Wortkarten mit Silbenbögen liegen in der Kreismitte. Die Kinder legen auf jeden König einen Muggelstein, zählen Steine und Bögen und vergleichen; dann das Blatt.',
      note: {
        mistake: 'In den Endsilben -el, -er und -en hört man das e kaum (Ei-mer, Schau-kel): Die Kinder finden dort keinen König oder setzen den Punkt auf das l oder r. Bei ei, au und eu setzen sie zwei Punkte, als wären es zwei Könige.',
        words: 'Sag: „Der König ist der Laut, den du lange klingen lassen kannst: Tooo-maaa-teee.“ Zu den Zwielauten: „Ei, au und eu sind zwei Buchstaben, aber ein König. Sie bekommen zusammen einen Punkt.“ Zu -el und -er: „Sprich die Silbe langsam: Ta-fel. Das e in fel ist leise, aber es ist da.“ Frage: „Wie viele Bögen? Wie viele Könige?“',
        watch: 'Das Blatt sagt Vokal: Sag Selbstlaut und Vokal, damit beide Wörter bekannt sind. Das leichtere Blatt hat vier Wörter mit zwei Silben, das Blatt für alle sechs, das schwerere acht, auch mit drei Silben. Die Bildwörter wechseln mit dem Thema des Blattes; manche tragen ü oder eu, die erst später kommen: Lies sie gemeinsam. Wer einen Bogen ohne Punkt lässt, spricht die Silbe noch einmal gedehnt.',
      },
    },
    'K:story-sequencing': {
      title: 'Erzählen: zuerst, dann, zum Schluss',
      objective: 'Die Kinder bringen Bildergeschichten in die richtige Reihenfolge, nummerieren die Bilder oder kleben sie an die Leine und erzählen die Geschichte mit zuerst, dann und zum Schluss.',
      note: {
        mistake: 'Die Kinder nummerieren von links nach rechts, so wie die Bilder gedruckt sind, statt zu schauen, was sich verändert. Bei Geschichten, in denen etwas weniger wird (ein Kuchen wird gegessen), drehen sie die Reihenfolge um. Beim Erzählen reihen sie „und dann, und dann“ aneinander.',
        words: 'Frage: „Was ist auf allen Bildern gleich? Was wird mehr, was wird weniger?“ und „Welches Bild kann nur am Anfang stehen?“ Gib die Wörter vor: „Zuerst …, dann …, zum Schluss …“. In der Geschichtenleine (zum Beispiel „Regen und Regenbogen“ oder „Der Backtag“) hängen die Kinder Bildkarten auf, und jede Klammer erzählt mit Zuerst, Dann und Zum Schluss.',
        watch: 'Beim Nummerieren hat das leichtere Blatt zwei Geschichten mit drei Bildern, das Blatt für alle zwei mit vier, das schwerere drei mit vier. Beim Ausschneiden hat das leichtere Blatt eine Geschichte mit drei Bildern; das Blatt für alle hat zwei, und jedes Bild kommt an die Leine mit demselben Zeichen; das schwerere hat zwei Geschichten mit vier Bildern und dem Wort Danach. Prüfe die Reihenfolge, bevor geklebt wird.',
      },
    },
    '1:write-a-sentence': {
      title: 'Einen Satz zu einem Bild schreiben',
      objective: 'Die Kinder schreiben zu Bildern, auf denen ein Kind etwas tut, einen Satz mit großem Satzanfang und Punkt: zuerst mit Satzanfang und Wortkasten, dann frei und mit einem zweiten Satz.',
      routine: 'Tag 1: Ein Kind spielt pantomimisch etwas vor (hüpfen, winken, klatschen), die Klasse sagt den Satz im Chor: „Lea hüpft.“ Du schreibst ihn auf einen Satzstreifen, ein Kind fährt den großen Anfangsbuchstaben farbig nach und klebt einen roten Klebepunkt als Punkt dahinter. Tag 2: Paare spielen sich Sätze vor und schreiben sie auf Streifen; dann das Blatt.',
      note: {
        mistake: 'Im Wortkasten steht der Begleiter klein (der Junge, das Mädchen). Auf dem Blatt für alle schreiben die Kinder ihn so ab: „der Junge radelt“, ohne großen Anfang und oft ohne Punkt. Auf dem schwereren Blatt reihen sie mit „und dann“ ein ganzes Erlebnis aneinander oder schreiben nur ein Wort zum Bild.',
        words: 'Sag: „Ein Satz sagt, wer etwas tut und was er tut. Er fängt groß an und hört mit einem Punkt auf.“ Frage am Bild: „Wer ist das? Was macht das Kind?“ Das Kind spricht den Satz erst ganz, dann schreibt es. Zum Wortkasten: „Die Wörter helfen dir. Am Satzanfang wird der erste Buchstabe groß.“ Danach: „Lies deinen Satz einem Partner vor. Klingt er fertig?“',
        watch: 'Auf dem leichteren Blatt steht der Satzanfang schon da, das Kind ergänzt das Tunwort und den Punkt; auf dem Blatt für alle schreibt es den ganzen Satz mit dem Wortkasten; auf dem schwereren ohne Kasten und mit einem zweiten Satz: Was passiert danach? Prüfe zuerst den großen Anfang und den Punkt, dann die Wörter. Beim freien Schreiben sind lauttreue Schreibungen erlaubt; lies, was dasteht.',
      },
    },
    '1:capital-nouns': {
      title: 'Nomen schreibt man groß',
      objective: 'Die Kinder machen bei klein geschriebenen Wortkarten die Begleiterprobe, kreisen die Nomen ein und schreiben sie mit Begleiter und großem Anfangsbuchstaben auf; auf dem schwereren Blatt schreiben sie klein gedruckte Sätze richtig ab.',
      routine: 'Tag 1: Zeigerunde im Klassenzimmer: Ein Kind zeigt auf etwas, die Klasse sagt es mit Begleiter (der Stuhl, die Tafel, das Fenster), ein Kind schreibt das Wort mit großem Anfangsbuchstaben auf eine Karte und klebt sie daran. Dann hüpft ein Kind durch den Kreis: „Kann man auf hüpft zeigen?“ Tag 2: Wortkarten in zwei Reifen sortieren, Nomen und andere Wörter; dann das Blatt.',
      note: {
        mistake: 'Die Kinder sagen „die rennt“ oder „der liest“ und halten das Verb für ein Nomen: Im Gespräch geht das, denn „die rennt“ heißt „sie rennt“. Beim Abschreiben der Sätze schreiben sie das Nomen groß und vergessen den Satzanfang, oder umgekehrt. Manche schreiben auch den Begleiter groß.',
        words: 'Sag: „Nomen sind Namen für Menschen, Tiere, Pflanzen und Dinge. Davor passt der, die oder das, so wie bei der Hund. Wir schreiben sie groß.“ Zur Probe: „Sag den Begleiter und das Wort zusammen: der Stuhl. Kannst du auf einen Stuhl zeigen? Dann ist es ein Nomen.“ Bei „die kommt“: „Zeig mir ein Kommt.“ Zum Abschreiben: „Wo fängt der Satz an? Welches Wort ist ein Nomen?“',
        watch: 'Das leichtere Blatt hat Bilder auf den Karten und nur Nomen und Verben; das Blatt für alle hat keine Bilder und dazu Adjektive (kalt, warm, schnell); auf dem schwereren schreibt das Kind drei klein gedruckte Sätze richtig ab. Prüfe, ob der Begleiter klein bleibt und nur das Nomen groß wird. Wer alles groß schreibt, macht die Probe laut für jedes Wort.',
      },
    },
    '1:talk-rules': {
      title: 'Gesprächsregeln für unsere Klasse',
      objective: 'Die Kinder vereinbaren vier Gesprächsregeln für den Sitzkreis (melden, zuhören, ausreden lassen, leise sprechen), erkennen auf Bildern, wer eine Regel einhält, und schätzen nach dem Erzählkreis mit der Ampel ein, wie gut es geklappt hat.',
      routine: 'Tag 1: Erzählkreis mit Erzählstein: Nur wer den Stein hält, spricht. Du spielst mit einem Kind zwei Szenen vor, einmal rufst du dazwischen, einmal hörst du gut zu. Die Klasse sagt, was anders war, und formuliert daraus die Regeln; die vier Regelkarten kommen groß an die Tafel. Tag 2: Nach dem Erzählkreis zeigen alle für jede Regel Daumen hoch, Mitte oder runter; dann die Ampeln auf dem Blatt.',
      note: {
        mistake: 'Die Kinder kreisen ein, sobald jemand spricht, oder lassen jedes Bild mit Sprechblase aus. Es kommt nur auf das Kind rechts an: Spricht es leise (kleine Sprechblase), hält es eine Regel ein; redet es, während das andere noch spricht (zwei Sprechblasen), oder ruft es laut (Zackenblase), nicht. Melden halten viele für die ganze Regel und melden sich, während andere noch sprechen. Bei der Ampel malen fast alle Grün.',
        words: 'Formuliere die Regeln als das, was man tut: „Ich melde mich. Ich schaue das Kind an, das spricht. Ich lasse es ausreden. Ich spreche leise.“ Zu den Bildern: „Schau auf das Kind rechts. Was macht es gerade?“ Zur Ampel: „Grün heißt: Das hat heute gut geklappt. Gelb: manchmal. Rot: noch nicht. Rot ist keine Strafe, sondern ein Ziel für morgen.“',
        watch: 'Auf dem leichteren Blatt stehen die vier Regeln nur als große Bilder, ohne Wörter und Ampeln, und die Kinder kreisen die sechs Bilder ein; auf dem Blatt für alle spuren die Kinder die Regelwörter nach und malen die Ampeln; auf dem schwereren malen sie dazu eine eigene Regel in die leere Karte. Lass Kinder ihre eigene Regel vorstellen; die Klasse entscheidet, ob sie an die Tafel kommt.',
      },
    },
    'K:all-about-me-personal': {
      title: 'Das bin ich: sich vorstellen',
      objective: 'Die Kinder stellen sich im Sitzkreis in ganzen Sätzen vor (Ich heiße …, Ich bin … Jahre alt, Ich mag …), malen sich, ihre Familie und ihre Lieblingsdinge und haken ab, was sie schon können.',
      note: {
        mistake: 'Die Kinder antworten mit einem Wort („Lena.“, „Sechs.“) statt mit einem Satz. Auf dem Blatt „Ich kann das schon“ haken manche alles ab, was sie mögen, andere nichts, weil sie die Sätze noch nicht lesen können. Beim Namen schreiben viele nur Großbuchstaben.',
        words: 'Gib den Satzanfang vor und sprich ihn selbst zuerst: „Ich heiße Frau Klein. Ich mag Erdbeeren.“ Dann reihum: „Ich heiße …, ich bin … Jahre alt.“ Frage nach: „Was magst du am liebsten?“, und lass das Kind den ganzen Satz sagen. Zu „Meine Familie“: „Male die Menschen, die zu dir gehören.“',
        watch: '„Das bin ich“ gibt es als Blatt für alle: Name, Alter, ein Bild von sich, die Familie und Lieblingstier, Lieblingsessen, Lieblingsfarbe. „Ich kann das schon“: Auf dem Blatt für alle stehen Bilder neben den Sätzen, auf dem schwereren nicht; lies die Sätze in den ersten Wochen vor. „Ich möchte noch lernen“ darf ein Bild sein, oder du schreibst, was das Kind sagt. Familien sehen verschieden aus: Kein Kind muss erklären, wer zu seiner gehört.',
      },
    },
    '1:language-portrait': {
      title: 'Meine Sprachen: das Sprachenporträt',
      objective: 'Die Kinder wählen für jede Sprache, die sie sprechen, eine Farbe, malen jede Sprache in den Körperumriss dorthin, wo sie für sie wohnt, und erzählen davon; sie hören „Hallo“ in den Sprachen der Klasse.',
      routine: 'Tag 1: Hallo-Runde im Sitzkreis: Jedes Kind sagt Hallo in einer Sprache, die es kennt, auch im Dialekt, und die Klasse spricht es nach. Du schreibst die Sprachen auf Karten an die Tafel. Tag 2: Die Kinder malen ihr Porträt; im Kreis zeigt, wer möchte, sein Bild: „Türkisch wohnt in meinem Herzen, weil …“ Die Porträts kommen an eine Sprachenwand.',
      note: {
        mistake: 'Die Kinder malen nur Deutsch, weil sie meinen, in der Schule zähle nur Deutsch, oder sie malen Flaggen statt Sprachen. Dialekt und Sprachen, die man nur ein bisschen kann, halten sie nicht für Sprachen. Manche malen die Kästchen bunt an, ohne jede Farbe einer Sprache zuzuordnen.',
        words: 'Erzähle von dir: „Ich spreche Deutsch und ein bisschen Englisch. Plattdeutsch verstehe ich, weil mein Opa es spricht. Das wohnt in meinem Bauch.“ Sag: „Jede Sprache zählt, auch eine, die du nur mit Oma sprichst oder gerade lernst.“ Frage beim Erzählen: „Wo wohnt diese Sprache in dir? Warum gerade da?“',
        watch: 'Kein Kind muss zeigen oder erklären, was es nicht möchte; manche Sprachen hängen an schweren Erinnerungen. Es gibt keine richtige Stelle für eine Sprache. Auf dem leichteren Blatt malen und erzählen die Kinder; auf dem Blatt für alle schreibst du die Namen ihrer Sprachen vor, und sie schreiben sie ab; auf dem schwereren ergänzen sie dazu „Ich spreche …“. Die Hallo-Leiste unten zeigt sechs Sprachen; fehlt die Sprache eines Kindes, ergänzt es sie mündlich.',
      },
    },
    'K:pre-writing-strokes': {
      title: 'Schwungübungen: Linien, Bögen und Schleifen',
      objective: 'Die Kinder spuren Wellen, Bögen, Zacken, Schleifen, liegende Achten und Spiralen vom orangen Startpunkt aus in Pfeilrichtung nach und schwingen sie dann selbst weiter; so üben sie die Bewegungen und die Stifthaltung für die Druckschrift.',
      note: {
        mistake: 'Die Kinder malen die Bögen Stück für Stück mit vielen Absetzern statt in einem Schwung. Sie fangen rechts an oder fahren gegen den Pfeil. Aus Girlanden (unten rund) und Arkaden (oben rund) werden Zacken. Die Faust umklammert den Stift, das Handgelenk liegt nicht auf.',
        words: 'Zuerst groß in der Luft und an der Tafel: „Wir schwingen wie eine Welle, ohne anzuhalten.“ Benenne die Formen: „Das ist eine Girlande wie eine Blumenkette, das ist eine Arkade wie eine Brücke.“ Zur Stifthaltung: „Der Stift liegt auf dem Mittelfinger, Daumen und Zeigefinger halten ihn wie eine Pinzette.“ Beim Blatt: „Fang am orangen Punkt an und folge dem Pfeil.“',
        watch: 'Es gibt zwei Blätter, Wellen und Bögen sowie Schleifen und Spiralen. Auf dem leichteren sind alle Linien gestrichelt; auf dem Blatt für alle steht vorn ein durchgezogenes Muster; auf dem schwereren spuren die Kinder nur ein Stück nach und schwingen ab jedem weiteren orangen Punkt selbst weiter. Beobachte die Hand, nicht das Blatt: lockeres Handgelenk, ein Schwung von links nach rechts. Linkshänder sitzen links am Tisch, damit ihr Arm frei ist.',
      },
    },
    'K:rhyme': {
      title: 'Reime hören und finden',
      objective: 'Die Kinder sprechen zwei Bildwörter laut, entscheiden, ob sie sich reimen, verbinden Reimpaare und erfinden mündlich eigene Reimwörter, auch Quatschwörter.',
      note: {
        mistake: 'Die Kinder hören nur auf den letzten Laut: Hut und Brot enden auf t, also reimt es für sie. Fastreime wie Mund und Mond, bei denen nur der Selbstlaut anders ist, nehmen sie als Reim. Wer ein Bild anders nennt (Schiff statt Boot, Lok statt Zug), findet den Reim nicht.',
        words: 'Benenne alle Bilder gemeinsam, bevor gearbeitet wird. Sag: „Ein Reim klingt ab dem Selbstlaut gleich: B-all, St-all.“ Spielt Reimketten mit Quatschwörtern: „Maus, Haus, Klaus, Paus. Paus gibt es nicht? Egal, es reimt sich.“ Frage: „Sprich beide Wörter. Hör auf das Ende ab dem Selbstlaut. Klingt es gleich?“ Zu einem Bildwort erfindet jedes Kind ein eigenes Reimwort.',
        watch: '„Reimt sich das?“: Das leichtere Blatt hat sechs Paare mit deutlichen Reimen, das Blatt für alle acht, das schwerere acht mit Fastreimen. „Reimpaare“ gibt es als Blatt für alle: Die Kinder verbinden je zwei Bilder. Höre bei Kindern mit Deutsch als Zweitsprache, ob sie das Bildwort kennen; ein unbekanntes Wort kann man nicht reimen.',
      },
    },
    'K:count-syllables': {
      title: 'Silben klatschen und zählen',
      objective: 'Die Kinder sprechen Bildwörter deutlich in Silben, klatschen oder schwingen jede Silbe mit, schreiben die Zahl der Silben auf und verbinden Bilder mit 1, 2 oder 3 Silben.',
      note: {
        mistake: 'Die Kinder klatschen schneller, als sie sprechen, oder klatschen bei einsilbigen Wörtern zweimal („Wa-al“). Bei Wörtern mit drei Silben (Him-bee-re, Li-bel-le) verlieren sie den Faden. Nennen sie ein Bild anders (Landkarte statt Karte), ändert sich die Zahl.',
        words: 'Sprecht zuerst gemeinsam, wie jedes Bild heißt. Sag: „Wir sprechen das Wort in Silben und klatschen dazu: Ta-fel. Wie oft hast du geklatscht?“ Variiere: Silben gehen, ein Schritt für jede Silbe. Im Silbenklatschen zeigt die Karte zuerst nur das Bild: Die Klasse klatscht, ein Kind tippt für jedes Klatschen einmal auf die Trommel, erst dann zeigst du das Wort mit seinen Silbenbögen.',
        watch: 'Beide Blätter gibt es als Blatt für alle: Auf „Silben zählen“ schreibt das Kind die Zahl in das Kästchen unter jedem Bild, auf „Nach Silben sortieren“ verbindet es jedes Bild mit 1, 2 oder 3. Achte bei einsilbigen Wörtern darauf, ob das Kind wirklich nur einmal klatscht. Das Klatschen gelingt erst, wenn das Kind das Bildwort sicher kennt.',
      },
    },
    'K:beginning-sounds': {
      title: 'Anlaute hören: die Anlauttabelle',
      objective: 'Die Kinder hören den ersten Laut von Bildwörtern, suchen das Bild mit demselben Anfang in der Anlauttabelle, finden so den Buchstaben und schreiben ihn zum Bild oder verbinden das Bild mit B, K oder S.',
      routine: 'Tag 1: Anlaut-Koffer: Du ziehst Dinge aus einem Koffer (Socke, Murmel, Löffel, Feder), die Klasse spricht das Wort und hält den ersten Laut lange: sss-ocke. Die Kinder suchen das Bild mit demselben Anfang in der Anlauttabelle und legen das Ding darunter. Zum Schluss findet jedes Kind ein Ding im Raum, das wie sein Name anfängt. Tag 2: die Blätter.',
      note: {
        mistake: 'Die Kinder nennen den Buchstabennamen („be“) oder die ganze erste Silbe („Ba“) statt des Lautes. Bei Vogel hören sie f und schreiben F. Ein Bild, das sie anders nennen (Schiff statt Boot), landet beim falschen Buchstaben.',
        words: 'Sag: „Sprich das Wort und halte den ersten Laut fest: Mmm-elone. Welches Bild in der Anlauttabelle fängt genauso an? Daneben steht der Buchstabe.“ Sprich Dauerlaute lang (sss, mmm) und b oder k kurz, ohne e dahinter. Hört ein Kind am Anfang f und findet das Bild in der Tabelle nicht beim F: „Such das Bild in der ganzen Tabelle. Manchmal hören wir f und schreiben einen anderen Buchstaben.“',
        watch: 'Beide Blätter gibt es als Blatt für alle: Auf „Anlaute“ schreibt das Kind den Buchstaben unter jedes Bild, auf „Nach Anlaut sortieren“ verbindet es neun Bilder mit B, K oder S. Benenne vorher alle Bilder gemeinsam. In den ersten Schulwochen kennen viele Kinder kaum Buchstaben: Die Anlauttabelle liegt auf jedem Tisch, und es zählt, dass das Kind den Laut hört und das Bild findet. Wer den Laut hört, aber den Buchstaben nicht findet, sucht mit dir in der Tabelle.',
      },
    },
    '1:letter-sound-intro#m-und-a': {
      title: 'Die Buchstaben M m und A a',
      objective: 'Die Kinder lernen M m und A a mit den Anlautbildern Maus und Ameise, spuren die Buchstaben auf der Lineatur nach, kreisen Bilder ein, die mit M oder A beginnen, und lesen die Silben Ma, ma, am und das Wort Ma-ma.',
      routine: 'Tag 1: Laut-Säckchen: Im Stoffbeutel liegen Dinge mit M und A (Murmel, Milchtüte, Ast, Armband); jedes Kind zieht eines, sagt das Wort und hält den ersten Laut lang. Das M legt die Klasse mit einem Seil auf den Boden und läuft es in Schreibrichtung ab; danach spuren die Kinder und suchen die Bilder auf dem Blatt. Tag 2: ma und am an den Magnetbuchstaben, dann der Rest des Blattes.',
      note: {
        mistake: 'Die Kinder sagen „em“ statt mmm und lesen dann „ema“. Am und ma verwechseln sie, weil dieselben Buchstaben darin stehen. Beim kleinen m machen sie drei Bögen oder setzen zwischen den Bögen ab. Den Astronauten nennen manche Raumfahrer und lassen ihn aus.',
        words: 'Sag: „Das ist der Laut mmm wie bei Maus. Halte ihn lange, bis die Lippen kitzeln.“ und „aaa wie Ameise, der Mund geht weit auf.“ Beim Lesen: „Fang links an und rutsch ohne Pause: mmmaaa, Ma.“ Bei am: „Welcher Laut steht vorn?“ Mit den Magnetbuchstaben legt ein Kind m und a nebeneinander, dann a und m; die Klasse liest beide. Tippt es auf eine Kachel, nennt sie ihr Anlautwort (a wie Affe; auf dem Blatt ist es die Ameise).',
        watch: 'Das Kästchen mit der Hand neben dem Anlautbild ist leer: Dort malt oder klebt das Kind die Lautgebärde deiner Fibel ein, oder ihr macht sie vor. Das leichtere Blatt hat statt der Silben je eine Schreibzeile für M, m, A und a; das Blatt für alle hat Silben und Mama; auf dem schwereren schreiben die Kinder Mama dazu. Folgt deine Fibel einer anderen Reihenfolge, nimm das Blatt, sobald M und A dran sind. Benenne die acht Bilder vorher gemeinsam.',
      },
    },
    '1:letter-sound-intro#l-und-i': {
      title: 'Die Buchstaben L l und I i',
      objective: 'Die Kinder lernen L l und I i mit den Anlautbildern Löwe und Igel, schreiben sie auf der Lineatur, kreisen Bilder mit L oder I am Anfang ein und lesen Silben und Wörter nur aus M, A, L und I (La-ma, li-la, Lamm).',
      routine: 'Tag 1: Zwei Kinder legen sich als L auf den Boden, eines allein als I; die anderen schreiben l und i mit dem Finger auf den Rücken des Nachbarn, der rät. Danach spuren die Kinder und suchen die Bilder auf dem Blatt. Tag 2: Namenskarten Mi-la, Li-li und A-li: Die Klasse klatscht die Bögen und liest; dann der Leseteil des Blattes.',
      note: {
        mistake: 'In vielen Büchern sind das große I und das kleine l beide nur ein senkrechter Strich: Die Kinder verwechseln sie. Lamm und La-ma lesen sie gleich, weil sie nur auf den Anfang schauen. Beim kleinen i vergessen sie den Punkt. Die Libelle nennen manche Fliege und lassen sie aus.',
        words: 'Sag: „lll wie Löwe, die Zunge liegt oben hinter den Zähnen. iii wie Igel, dabei lächelst du.“ Zum Unterschied: „Das große I hat auf dem Blatt oben und unten einen kleinen Querstrich, das kleine l ist nur ein Strich.“ Zum Lesen: „Lamm hat einen Bogen, La-ma zwei. Zähl die Bögen.“ In der Buchstabenwerkstatt zeigt das Glühwürmchen, wo der Strich anfängt; dann fährt ein Kind am Whiteboard mit dem Finger nach.',
        watch: 'Das Kästchen mit der Hand ist für die Lautgebärde deiner Fibel. Das leichtere Blatt hat Schreibzeilen statt Silben; das Blatt für alle hat Silben und vier Wörter zum Verbinden; auf dem schwereren schreiben die Kinder zwei Wörter ab. Die Lesezeilen brauchen nur M, A, L und I; kommen L oder I in deiner Fibel später, nimm das Blatt dann. Das Bild zu li-la ist ein lila Tropfen: Sag vorher, dass es um die Farbe geht. Die Buchstabenwerkstatt spricht den Buchstabennamen; lautiert deine Klasse, schalte die Stimme in den Einstellungen aus.',
      },
    },
    '1:word-families-syllable-reading#ma-mi-la-li': {
      title: 'Ma, mi, la, li: die ersten Silben lesen',
      objective: 'Die Kinder schieben einen Streifen mit a und i hinter das Fenster neben M und L, ziehen Mitlaut und Selbstlaut gedehnt zu einer Silbe zusammen (mmmaaa, Ma), spuren Silbenbögen nach und lesen erste Wörter und Namen aus Silben.',
      routine: 'Tag 1: Silbenschieber an der Tafel: Links hängen M und L, rechts Karten mit a und i. Ein Kind schiebt eine Selbstlautkarte neben einen Mitlaut, die Klasse zieht gedehnt zusammen (mmmaaa, ma) und klatscht die Silbe; dann zeigt ein Kind am und im mit dem Selbstlaut vorn. Tag 2: das Blatt; zum Schluss lesen Paare einander die Silben und Namen vor.',
      note: {
        mistake: 'Die Kinder sprechen die Laute einzeln mit Pause, „m, a“, und finden die Silbe nicht. Manche hängen an das m einen Selbstlaut („mö-a“) und hören dann ein ganz anderes Wort. Bei am und im lesen sie von der falschen Seite: „ma“, „mi“.',
        words: 'Sag: „Rutsch vom M ins a, ohne Pause, wie auf einer Rutsche: mmmmaaa, Ma.“ Der Finger fährt unter dem Silbenbogen so lange, wie der Laut klingt. Bei am: „Hier steht das a vorn. Fang beim a an: aaammm, am.“ Schieb an der Tafel eine Karte mit a oder i neben das M oder L; die Klasse zieht mit, ohne dass du vorsprichst.',
        watch: 'Das Fenster neben dem Buchstaben schneidest du vorher mit dem Cutter aus; die Kinder schneiden nur den Streifen. Das leichtere Blatt übt nur Silben mit M, das Blatt für alle Silben mit M und L; auf dem schwereren lesen die Kinder dazu Wörter mit Bild (Lamm, li-la, La-ma, Ma-ma) und drei Namen. Höre, ob ein Kind Mi-la in einem Zug liest oder zwei einzelne Silben sagt.',
      },
    },
    '1:letter-sound-intro#o-und-s': {
      title: 'Die Buchstaben O o und S s',
      objective: 'Die Kinder lernen O o und S s mit den Anlautbildern Ohr und Sonne, kreisen Bilder mit O oder S am Anfang ein, hören, ob das s summt (Sonne) oder zischt (Kreis), und lesen Wörter wie al-so und Li-sa und den Satz „Li-sa ist li-la.“',
      routine: 'Tag 1: Summen und Zischen: Die Kinder fliegen summend als Bienen durch den Raum; sagst du ein Wort mit zischendem s am Ende (Kreis, Fuchs, los), erstarren alle als Schlangen. Danach spuren sie und suchen die Bilder auf dem Blatt. Tag 2: Das s fahren sie mit dem Finger in einer Schale mit Sand nach; in den Magnetbuchstaben legt die Klasse so und al-so und liest; dann der Leseteil.',
      note: {
        mistake: 'Das summende s am Anfang und das zischende am Ende halten die Kinder für zwei verschiedene Buchstaben. Die Orange heißt im Norden oft Apfelsine und landet beim A. Im Satz versuchen sie „ist“ Laut für Laut zu lesen, obwohl das t noch fehlt.',
        words: 'Sag: „Bei Sonne summt das s wie eine Biene, bei Kreis zischt es wie eine Schlange. Es ist trotzdem derselbe Buchstabe.“ Lass die Kinder eine Hand an den Hals legen: „Summt es? Dann brummt der Hals.“ Zu O: „ooo wie Ohr, der Mund wird rund.“ Lege in den Magnetbuchstaben o, m, a und dann l, i, s, a; die Klasse liest Oma und Lisa. Ist liest ihr als Merkwort, als Ganzes.',
        watch: 'Das Kästchen mit der Hand ist für die Lautgebärde deiner Fibel. Das leichtere Blatt hat Schreibzeilen; auf dem Blatt für alle kommen Silben, Summen oder Zischen und vier Wörter zum Verbinden dazu; auf dem schwereren lesen die Kinder den Satz, malen das Kind in der Farbe an und schreiben Oma und Lisa. In Süddeutschland sprechen viele auch am Wortanfang ein zischendes s; dann summt Sonne nicht. Zeig das Summen als hochdeutsche Aussprache, ohne das Kind zu verbessern. Die Lesezeilen brauchen nur M, A, L, I, O und S.',
      },
    },
    'K:spoken-written-words': {
      title: 'Buchstabe, Wort und Satz',
      objective: 'Die Kinder sortieren Karten nach Buchstabe, Wort und Satz, zählen die Wörter in kurzen Sätzen und lassen beim Abschreiben Platz zwischen den Wörtern.',
      routine: 'Tag 1: Satzmenschen: Für „Mila ist lila.“ hält jedes Kind eine Wortkarte, ein weiteres Kind den Punkt. Sie stellen sich mit Lücken nebeneinander, die Klasse liest und zählt die Wörter, nicht das Kind mit dem Punkt. Dann kommt ein Satz mit „mal“: Wie viele Kinder brauchen wir jetzt? Tag 2: Sätze aus Wortkarten legen, zwischen die Karten passt ein Finger; dann das Blatt.',
      note: {
        mistake: 'Die Kinder zählen die Silbenbögen statt der Wörter: „Mi-la ist li-la.“ hat für sie fünf. Einen einzelnen Buchstaben halten sie für ein Wort, ein langes Wort für einen Satz. Beim Abschreiben schreiben sie alles in einem Zug, ohne Lücke.',
        words: 'Sag: „Ein Buchstabe ist ein Zeichen. Ein Wort steht zwischen zwei Lücken. Ein Satz ist wie ein Zug aus Wörtern und hört mit einem Punkt auf.“ Zeig auf die Symbole der Kästen: Punkt, Kästchen, Zug. Zum Zählen: „Leg für jedes Wort einen Finger auf das Blatt, nicht für jeden Bogen.“',
        watch: 'Das leichtere Blatt hat nur Buchstabe oder Wort, das Blatt für alle auch Sätze, das schwerere dazu das Wörterzählen und einen Satz zum Abschreiben. Die Kästen haben einen roten, einen blauen und einen grünen Punkt; kopierst du schwarzweiß, malt jedes Kind die drei Punkte vorher an. Alle Karten brauchen nur M, A, L, I, O, S und das Merkwort ist.',
      },
    },
    '1:letter-sound-intro#e-und-r': {
      title: 'Die Buchstaben E e und R r',
      objective: 'Die Kinder lernen E e und R r mit den Anlautbildern Elefant und Rakete, kreisen Bilder mit E oder R am Anfang ein, lesen Silben und Wörter wie Ro-se, E-sel und Le-o und auf dem schwereren Blatt Sätze mit die, ist, lila und rosa.',
      routine: 'Tag 1: Die Kinder lassen das r rollen wie einen Motor oder kratzen es hinten, wie es in ihrer Familie klingt, und suchen Dinge mit E und R im Raum (Radiergummi, Regal, Etui). Das e schreiben sie groß in die Luft, den Querstrich zuerst; danach spuren sie und suchen die Bilder auf dem Blatt. Tag 2: Silbentreppe an der Tafel: Re, Ro, Ra, Ri, immer schneller; dann der Leseteil.',
      note: {
        mistake: 'Das e hat drei Klänge: lang in E-sel, kurz in Ente, ganz leise am Ende von Ro-se. Das kurze e erkennen die Kinder nicht als E. Am Wortende hören sie statt r ein a und lesen oder schreiben „Rolla“, „Messa“. Das kleine e beginnen sie oben statt mit dem Querstrich.',
        words: 'Sag: „Das e kann lang klingen wie bei Esel, kurz wie bei Ente und ganz leise wie am Ende von Rose. Unter einer leisen Silbe ist der Bogen heller.“ Zum r: „Am Ende hören wir fast ein a, geschrieben wird er: Rol-ler.“ In der Buchstabenwerkstatt zeigt das Glühwürmchen das kleine e: Es beginnt mit dem Querstrich in der Mitte.',
        watch: 'Das Kästchen mit der Hand ist für die Lautgebärde deiner Fibel. Das leichtere Blatt hat Schreibzeilen; auf dem Blatt für alle lesen die Kinder Silben und Wörter und verbinden vier mit Bildern; auf dem schwereren kreuzen sie zu zwei Sätzen über eine Rose die passende Rose an. Diese Seite brauchst du farbig, die Farbe entscheidet. Die und ist liest die Klasse als Merkwörter. Die Lesezeilen brauchen nur die Buchstaben bis E und R. Die Buchstabenwerkstatt spricht den Buchstabennamen; lautiert deine Klasse, schalte die Stimme in den Einstellungen aus.',
      },
    },
    'K:sight-words-reading': {
      title: 'Die ersten Merkwörter: ist, und, der, die, das',
      objective: 'Die Kinder lernen die häufigen Wörter ist, und, der, die und das als Merkwörter auf einen Blick zu lesen, finden ein Merkwort unter ähnlichen Wörtern und setzen es in Sätze ein.',
      note: {
        mistake: 'Die Kinder verwechseln Wörter, die ähnlich aussehen: und mit uns, um oder unter, der, die und das untereinander. Sie malen jedes Kästchen an, das mit demselben Buchstaben anfängt. Beim Einsetzen schreiben sie das Wort, ohne den Satz zu hören.',
        words: 'Sag: „Merkwörter kommen in fast jedem Satz vor. Wir lesen sie mit einem Blick, wie ein Bild.“ Zeig das Wort kurz und deck es zu: „Welches Wort war das? Schreib es in die Luft.“ Beim Suchen: „Schau jeden Buchstaben an, nicht nur den ersten: u, n, d oder u, n, s?“ Im Werkzeug Merkwörter steht die im ersten Regal, das ie trägt ein Herz; und legst du unter „Meine Wörter“ an und setzt das Herz auf das d, denn man hört t.',
        watch: 'Jedes Blatt übt ein einziges Merkwort; es gibt die Blätter für alle fünf Wörter. „Finde das Wort“: Das Kind malt jedes Kästchen mit dem Wort an und schreibt auf, wie viele es sind; auf dem schwereren stehen lauter ähnliche Wörter daneben. „Häufige Wörter in Sätzen“: Auf dem leichteren spuren die Kinder das Wort in vier Sätzen nach, auf dem Blatt für alle schreiben sie es in fünf, auf dem schwereren in sechs. Viele Wörter der Sätze kennen die Kinder noch nicht: Lies die Sätze vor.',
      },
    },
    'K:story-questions': {
      title: 'Eine Geschichte hören und verstehen',
      objective: 'Die Kinder hören die Geschichte „Hoppel und der Ball“, kreuzen die drei Bilder an, die darin vorkommen, beantworten zwei Fragen mit einem Bild und malen auf dem schwereren Blatt, wie die Geschichte ausgeht.',
      routine: 'Tag 1: Ein Ball liegt in der Kreismitte: „Was könnte mit diesem Ball passieren?“ Du liest die Geschichte zweimal vor; beim zweiten Mal halten die Kinder einen Daumen hoch, sobald ein Tier vorkommt. Danach spielen zwei Kinder die Geschichte im Kreis nach, die anderen erzählen dazu. Tag 2: das Blatt; wer das Ende gemalt hat, erzählt es im Kreis.',
      note: {
        mistake: 'Die Kinder kreuzen Tiere an, die sie mögen oder die oft in Geschichten vorkommen. Bei „Wo lag der Ball?“ nehmen sie einen Ort, an dem Hoppel gesucht hat, weil sie ihn gehört haben. Wer nur die Bilder anschaut und nicht zuhört, rät.',
        words: 'Sag vor dem Vorlesen: „Hör gut zu. Danach erzählst du mir, wer in der Geschichte vorkommt.“ Lies langsam und zweimal. Frage danach: „Wo hat Hoppel überall gesucht? Und wo lag der Ball wirklich?“ Mach den Unterschied deutlich: „Suchen und finden sind zwei verschiedene Stellen in der Geschichte.“',
        watch: 'Den Vorlesetext findest du auf der Seite für die Lehrkraft; die zwei Fragen liest du vor. Das leichtere Blatt hat nur die sechs Bilder zum Ankreuzen, das Blatt für alle dazu die zwei Fragen; auf dem schwereren malen die Kinder das Ende und erzählen es im Kreis. Lass ein Kind, das falsch ankreuzt, die Geschichte nacherzählen: So hörst du, was es verstanden hat.',
      },
    },
    '1:letter-sound-intro#u-und-n': {
      title: 'Die Buchstaben U u und N n',
      objective: 'Die Kinder lernen U u und N n mit den Anlautbildern Uhr und Nest, kreisen Bilder mit U oder N am Anfang ein und lesen Wörter mit zwei und drei Silben wie Lu-na, Son-ne, In-sel, A-na-nas und Li-ne-al.',
      routine: 'Tag 1: Die Kinder biegen u und n aus Pfeifenputzern und drehen sie um: Aus n wird u. Danach spuren sie und suchen die Bilder auf dem Blatt. Tag 2: Silben gehen mit langen Wörtern (To-ma-te, Me-lo-ne): ein Schritt für jede Silbe, dann wird gelesen; danach der Leseteil des Blattes.',
      note: {
        mistake: 'Das kleine u und das kleine n sind dieselbe Form, einmal oben offen, einmal unten: Die Kinder vertauschen sie beim Lesen und Schreiben. Bei Wörtern mit drei Silben lesen sie zwei und raten den Rest. Die Unterhose nennen manche Hose, das U-Boot Schiff, und lassen sie aus.',
        words: 'Halte eine Karte mit n hoch und dreh sie um: „Jetzt ist es ein u. Beim n kommt zuerst der Strich nach unten, dann die Brücke. Beim u zuerst die Schale, dann der Strich.“ Zu langen Wörtern: „Lies Silbe für Silbe, der Finger bleibt unter jedem Bogen, bis die Silbe fertig ist: A-na-nas.“ In den Magnetbuchstaben legt ein Kind n, u, n; die Klasse liest nun.',
        watch: 'Das Kästchen mit der Hand ist für die Lautgebärde deiner Fibel. Das leichtere Blatt hat Schreibzeilen; das Blatt für alle hat eine Lesezeile und vier Wörter mit zwei Silben zum Verbinden; auf dem schwereren verbinden die Kinder Wörter mit drei Silben und schreiben zwei Wörter ab. Die Lesezeilen brauchen nur die Buchstaben bis U und N; doppelte Mitlaute wie in Son-ne liest die Klasse mit dem Silbenbogen. Achte beim Schreiben darauf, dass n und u auf der Grundlinie stehen.',
      },
    },
    'K:cvc-build': {
      title: 'Lauttreue Wörter bauen',
      objective: 'Die Kinder sprechen lauttreue Bildwörter langsam, hören jeden Laut und setzen den fehlenden Buchstaben ein (_ose, Me_one) oder bauen das ganze Wort aus den Buchstaben in einem Kasten.',
      note: {
        mistake: 'Die Kinder schreiben am Wortanfang einen kleinen Buchstaben. Bei Lin_al setzen viele ein i ein, weil sie „Linial“ sprechen. Beim Bauen nehmen sie die Buchstaben in der Reihenfolge des Kastens oder lassen einen doppelten übrig, etwa eines der zwei a in Ananas.',
        words: 'Zeig es an einem anderen Wort: „Sprich ganz langsam und dehne jeden Laut: Nnn-aaa-sss-eee. Vier Laute, vier Buchstaben.“ Dann zum Blatt: „Wo fehlt etwas?“ Zum Bauen: „Welchen Laut hörst du zuerst? Such ihn im Kasten und streich ihn durch. Und dann?“ Mit den Magnetbuchstaben legt ein Kind ein Bildwort an die Tafel; „Wort vorlesen“ liest genau vor, was liegt, auch ein Quatschwort, und das Kind hört selbst, was fehlt.',
        watch: 'Auf dem leichteren Blatt fehlt der erste Buchstabe, und er ist groß; auf dem Blatt für alle fehlt einer in der Mitte oder am Ende; auf dem schwereren baut das Kind vier Wörter aus den Buchstaben im Kasten. Benenne die Bilder vorher: Die halbe Melone halten manche für einen Kürbis. Alle Wörter kommen mit den Buchstaben bis U und N aus.',
      },
    },
    '1:letter-sound-intro#t-und-ei': {
      title: 'Die Buchstaben T t und Ei ei',
      objective: 'Die Kinder lernen T t und den Zwielaut Ei ei, der aus zwei Buchstaben besteht, kreisen Bilder mit T oder Ei am Anfang ein, lesen Wörter wie Seil, Lei-ter und Tor und prüfen auf dem schwereren Blatt, ob ein Satz zum Bild passt.',
      routine: 'Tag 1: Ei-Rätsel: In einem Eierkarton liegen Bildkarten (Eis, Brei, Kreis, Tor, Rad); die Kinder ziehen eine, sagen das Wort und rufen „Ei!“, wenn ei darin steckt. Ein t legen sie aus zwei Stiften; danach spuren sie und suchen die Bilder auf dem Blatt. Tag 2: Passt der Satz? Du hältst einen Gegenstand hoch und liest einen Satz dazu, die Kinder zeigen Daumen hoch oder runter; dann der Leseteil des Blattes.',
      note: {
        mistake: 'Die Kinder lesen ei als e und i nacheinander: „Se-il“. Beim Schreiben setzen sie ai, weil sie es so hören (Aimer). Beim kleinen t setzen sie den Querstrich zu hoch oder schreiben ihn wie ein Pluszeichen.',
        words: 'Sag: „E und i stehen zusammen und klingen zusammen anders: ei wie in Ei. Zwei Buchstaben, ein Laut.“ Lass die Kinder ei mit zwei Fingern einrahmen: „Wir lesen es als Paar.“ Zu ai: „Wir hören ai, schreiben aber meistens ei.“ In der Buchstabenwerkstatt zeigt das Glühwürmchen beim ei erst das e, dann das i; beim t kommt erst der lange Strich, dann der Querstrich.',
        watch: 'Das Kästchen mit der Hand ist für die Lautgebärde deiner Fibel. Das leichtere Blatt hat Schreibzeilen; auf dem Blatt für alle lesen die Kinder eine Wortreihe (Reis, Eis, Seil …) und verbinden vier Wörter mit Bildern; auf dem schwereren kreuzen sie an, ob ein Satz wie „Das ist ein Nest.“ zum Bild passt. Eichel und Eichhörnchen kennen nicht alle Kinder: Benenne die Bilder vorher. Die Lesezeilen brauchen nur die Buchstaben bis T und Ei. Die Buchstabenwerkstatt spricht den Buchstabennamen; lautiert deine Klasse, schalte die Stimme in den Einstellungen aus.',
      },
    },
    'K:word-picture-match': {
      title: 'Wörter lesen: Wort und Bild verbinden',
      objective: 'Die Kinder schneiden Bildkarten mit Wort aus, decken das Bild zu, lesen das Wort und prüfen dann am Bild, ob sie richtig gelesen haben; zu zweit lesen sie sich die Karten gegenseitig vor.',
      note: {
        mistake: 'Die Kinder lesen gar nicht, sondern sagen, was das Bild zeigt, und nennen es anders, als das Wort darunter heißt (Henne statt Huhn, Hase statt Kaninchen, Küken statt Entchen, Kuh statt Ochse). Andere lesen nur den ersten Buchstaben und raten: Huhn und Hahn fangen gleich an.',
        words: 'Sag: „Deck das Bild mit der Hand zu und lies das Wort. Dann schau nach, ob es stimmt.“ Zu zweit: Ein Kind hält eine Karte so, dass nur das Wort zu sehen ist, das andere liest; dann wird das Bild gezeigt. An der Bilder-Wortwand tippt ein Kind eine Karte an: Sie wird groß und sagt ihr Wort mit Begleiter; die Klasse liest das Wort mit.',
        watch: 'Die Karten gibt es zu vielen Themen; viele Wörter haben Buchstaben, die noch nicht dran sind. Die Kinder lesen mit den Buchstaben, die sie kennen, und prüfen am Bild. Das leichtere Blatt hat vier große Karten, das Blatt für alle acht, das schwerere zwölf; auf dem schwereren steht das Wort groß über einem kleinen Bild: Das Kind liest zuerst und prüft dann am Bild. Wort und Bild stehen immer auf derselben Karte.',
      },
    },
    '1:letter-sound-intro#f-und-h': {
      title: 'Die Buchstaben F f und H h',
      objective: 'Die Kinder lernen F f und H h mit den Anlautbildern Fisch und Hase, hören das gehauchte h am Silbenanfang, kreisen Bilder mit F oder H am Anfang ein, lesen Wörter wie Ha-fen, O-fen und So-fa und kreuzen auf dem schwereren Blatt zu einem Satz das passende Bild an.',
      routine: 'Tag 1: Hauchprobe: Bei h hauchen die Kinder gegen einen kalten Spiegel oder die Fensterscheibe und sehen den Beschlag; bei f pusten sie einen Wattebausch über den Tisch. Danach spuren sie und suchen die Bilder auf dem Blatt. Tag 2: In den Magnetbuchstaben baut die Klasse Hase, tauscht das h gegen ein n und liest Nase; dann der Leseteil.',
      note: {
        mistake: 'Das h ist nur ein Hauch: Die Kinder hören es nicht und lesen „Ose“, oder sie sprechen es als „ha“ mit und lesen „Ha-ose“. Kinder, deren Familiensprache kein h kennt (zum Beispiel Französisch oder Italienisch), lassen es weg. Beim kleinen f setzen sie den Querstrich zu tief.',
        words: 'Sag: „Das h ist ein warmer Hauch. Halte die Hand vor den Mund: h, du spürst die Luft.“ und „fff wie Fisch, die Zähne liegen auf der Unterlippe.“ Beim Lesen: „Rutsch vom h direkt in den Selbstlaut: hhhooo, Ho-se.“ In den Magnetbuchstaben baut ein Kind Ho-se und Ha-fen; tippt es auf das h, nennt die Kachel ihr Anlautwort Haus.',
        watch: 'Das Kästchen mit der Hand ist für die Lautgebärde deiner Fibel. Das leichtere Blatt hat Schreibzeilen; auf dem Blatt für alle lesen die Kinder eine Wortreihe (hat, Fass, Ha-fen …) und verbinden vier Wörter mit Bildern; auf dem schwereren kreuzen sie zu Sätzen wie „Das ist ein Ham-mer.“ das passende von zwei Bildern an. Lass dort den ganzen Satz lesen, nicht nur das letzte Wort. Die Lesezeilen brauchen nur die Buchstaben bis F und H.',
      },
    },
    '1:recite-poem': {
      title: 'Ein Gedicht auswendig sprechen',
      objective: 'Die Kinder lernen ein vierzeiliges Wintergedicht mit Hilfe von Bildern Zeile für Zeile auswendig, finden die Reimwörter und sprechen es allein oder in der Gruppe vor.',
      routine: 'Tag 1: Du sprichst das Gedicht zwei- oder dreimal vor. Zu jeder Zeile erfindet die Klasse eine Bewegung (schlafen: Kopf auf die Hände; Eis: mit der flachen Hand glatt streichen) und spricht im Echo nach, Zeile für Zeile, mit Bewegung. Tag 2: Vier Gruppen sprechen je eine Zeile, dann wird getauscht; zum Schluss trägt vor, wer möchte, und die anderen klatschen bei jedem Reimwort.',
      note: {
        mistake: 'Die Kinder sagen das Bildwort statt des Gedichtwortes, wenn sie nur auf die Bilder schauen (Schneeflocke statt Schnee). Am Zeilenende sprechen sie zu schnell weiter und verschlucken den Reim. Beim Anmalen färben sie zwei Bilder gleich, die nebeneinanderstehen, nicht die, die sich reimen.',
        words: 'Sag: „Am Ende von zwei Zeilen klingen die Wörter gleich, wie bei Hut und Mut. Das sind Reimwörter.“ Frage nach jeder zweiten Zeile: „Welches Wort reimt sich auf das letzte Wort davor?“ Zum Vortragen: „Sprich langsam, mach am Zeilenende eine kleine Pause und schau die anderen an.“',
        watch: 'Du sprichst das Gedicht vor; auf dem leichteren Blatt und dem Blatt für alle steht es für dich zum Mitlesen, beim schwereren auf der Seite für die Lehrkraft. Das leichtere Blatt hat das Gedicht mit Bildern und eine Fassung, in der die Reimwörter Bilder sind; auf dem Blatt für alle malen die Kinder die Rahmen zweier Reimwörter in einer Farbe an; auf dem schwereren hilft für jede Zeile nur noch ein Anfangsbild. Die Blätter wechseln zwischen zwei Gedichten: „Winter“ („Es fällt ganz leis der erste Schnee …“) und „Im Winter“ („Im Winter friert die kleine Maus …“). Schau vor dem Kopieren nach, welches auf jedem Blatt steht, und lerne mit der Klasse das Gedicht vom Blatt für alle.',
      },
    },
    '1:letter-sound-intro#w-und-d': {
      title: 'Die Buchstaben W w und D d',
      objective: 'Die Kinder lernen W w und D d mit den Anlautbildern Wal und Dino, kreisen Bilder mit W oder D am Anfang ein, lesen Wörter wie Wol-le, Da-me und Wald und hören, dass d am Wortende wie t klingt (Hund, Rad).',
      routine: 'Tag 1: Die Kinder sprechen www und spüren das Summen an der Unterlippe; dann formen sie ein d aus der rechten Faust mit dem Daumen nach oben. Danach spuren sie und suchen die Bilder auf dem Blatt. Tag 2: Wörter mit d am Ende (Bild, Kind, Geld): Die Kinder sprechen sie, hören t und kreisen an der Tafel das d ein; dann der Leseteil.',
      note: {
        mistake: 'Am Wortende schreiben die Kinder t, weil sie t hören: „Hunt“, „Rat“. Das kleine d verwechseln sie mit dem b, das sie aus Namen und Büchern kennen. Kinder, die Englisch kennen, sprechen das w wie im Englischen.',
        words: 'Sag: „Am Ende von Hund hörst du t, geschrieben wird d. Sag zwei Hun-de, dann hörst du das d.“ Zum d: „Beim d kommt zuerst der Bauch, dann der lange Strich; der Bauch sitzt links.“ Zum w: „www, die Zähne liegen auf der Unterlippe, und es summt.“ In der Buchstabenwerkstatt zeigt das Glühwürmchen das d Strich für Strich, dann fährt ein Kind nach.',
        watch: 'Das Kästchen mit der Hand ist für die Lautgebärde deiner Fibel. Das leichtere Blatt hat Schreibzeilen; auf dem Blatt für alle ist das d am Wortende farbig markiert, und darunter steht, bei welchen Wörtern man t hört und d schreibt; auf dem schwereren kreuzen die Kinder zu „Der Mond ist rund.“ und zwei weiteren Sätzen das passende Bild an. Der und das kennt die Klasse als Merkwörter; mit dem d kann sie sie jetzt auch Laut für Laut erlesen. Den Delfin nennen manche Fisch: Benenne die Bilder vorher. Die Buchstabenwerkstatt spricht den Buchstabennamen; lautiert deine Klasse, schalte die Stimme in den Einstellungen aus.',
      },
    },
    'K:letter-formation': {
      title: 'Druckschrift: Buchstaben auf der Lineatur',
      objective: 'Die Kinder spuren Groß- und Kleinbuchstaben in Druckschrift vom orangen Startpunkt aus in Pfeilrichtung auf der Lineatur nach, schreiben sie selbst und vergleichen ihre Buchstaben mit der Vorlage.',
      note: {
        mistake: 'Die Kinder schreiben Buchstaben von unten nach oben oder in Einzelteilen, wie es ihnen gerade einfällt. Kleine Buchstaben wachsen in den oberen Raum, Bäuche zeigen in die falsche Richtung (d wie b). Bei a und d fangen sie mit dem Strich an statt mit dem Bogen.',
        words: 'Sag: „Jeder Buchstabe hat einen Startpunkt und einen Weg. Fang am orangen Punkt an und folge den Pfeilen.“ Zur Lineatur: „Die kleinen Buchstaben wohnen im Mittelband, manche haben einen langen Strich nach oben. Die großen reichen bis oben.“ Danach: „Kreise deinen schönsten Buchstaben ein.“ In der Buchstabenwerkstatt zeigt das Glühwürmchen den Weg eines Buchstabens; ein Kind fährt am Whiteboard mit dem Finger nach, die anderen schreiben in die Luft.',
        watch: 'Jedes Blatt übt einen Buchstaben groß und klein, den die Klasse schon kennt: das Blatt für alle das M, das leichtere das L (mit nummerierten Strichen), das schwerere das D, das die Kinder am Zeilenende zweimal selbst schreiben. Fehlt deiner Klasse ein anderer Buchstabe, nimm sein Blatt aus derselben Reihe. Die Buchstabenwerkstatt sagt den Buchstaben laut; lautiert deine Klasse, schalte die Stimme in den Einstellungen aus.',
      },
    },
    '1:letter-sound-intro#au-und-p': {
      title: 'Die Buchstaben Au au und P p',
      objective: 'Die Kinder lernen den Zwielaut Au au und den Buchstaben P p, kreisen Bilder ein, in denen sie au hören oder die mit P beginnen, lesen Wörter wie Pau-se, Tul-pe und O-pa und beantworten auf dem schwereren Blatt eine Frage zu einem kleinen Text mit einem Bild.',
      routine: 'Tag 1: Au-Spiel: Du tippst Kindern sanft auf die Schulter, sie rufen „Au!“; dann sammelt die Klasse Wörter mit au (Bauch, Baum, laut). Beim p pusten die Kinder einen Papierschnipsel vom Handrücken; danach spuren sie und suchen die Bilder auf dem Blatt. Tag 2: Drei Sätze und eine Frage an der Tafel: Ein Kind zeigt die Antwort im Text; dann der Leseteil des Blattes.',
      note: {
        mistake: 'Die Kinder lesen au als a und u nacheinander: „A-u-to“. Bei der Bildersuche suchen sie au nur am Wortanfang und übersehen es in der Mitte und am Ende. Beim kleinen Text kreuzen sie an, was zuerst genannt wird, statt was die Frage meint.',
        words: 'Sag: „a und u stehen zusammen und klingen zusammen: au, wie wenn du dich stößt. Zwei Buchstaben, ein Laut.“ Zum p: „ppp, ein kleiner Knall mit den Lippen. Halte ein Blatt Papier vor den Mund, es wackelt.“ In den Magnetbuchstaben ist au eine einzige Kachel: Legt ein Kind au und s, liest die Klasse aus.',
        watch: 'Das Kästchen mit der Hand ist für die Lautgebärde deiner Fibel. Das leichtere Blatt hat Schreibzeilen; auf dem Blatt für alle lesen die Kinder Pu-del, auch und Pau-se und verbinden vier Wörter mit Bildern; auf dem schwereren lesen sie drei kurze Sätze und eine Frage und kreuzen die Antwort als Bild an. Lies die Frage dort mit dem Kind zweimal. Wer b und p beim Sprechen nicht unterscheidet, schreibt Buppe für Puppe; das übt eine eigene Stunde dieser Einheit.',
      },
    },
    '1:letter-sound-intro#k-und-b': {
      title: 'Die Buchstaben K k und B b',
      objective: 'Die Kinder lernen K k und B b mit den Anlautbildern Kamel und Banane, kreisen Bilder mit K oder B am Anfang ein, lesen Wörter wie Ka-mel, Ki-no und Ball und malen auf dem schwereren Blatt zu zwei Sätzen ein Bild.',
      routine: 'Tag 1: b oder d? Alle machen zwei Fäuste mit dem Daumen nach oben und legen sie nebeneinander: Die linke Hand ist ein b, die rechte ein d. Beim k klopfen sie im Takt und sprechen k, k, k; danach spuren sie und suchen die Bilder auf dem Blatt. Tag 2: Satz malen: Einige Kinder lesen einen Satz von einer Karte (Die Kanne ist bunt.) und malen ihn groß an die Tafel, die anderen raten den Satz; dann der Leseteil des Blattes.',
      note: {
        mistake: 'Seit das d da ist, verwechseln die Kinder b und d: Beide haben einen Bauch und einen Strich. Bei Br, Bl und Kr lassen sie den zweiten Mitlaut weg und lesen „Bot“ für Brot. Beim großen K setzen sie die zwei Schrägstriche nicht am Strich an.',
        words: 'Sag: „Beim b kommt zuerst der lange Strich, dann der Bauch rechts. Beim d kommt zuerst der Bauch links, dann der Strich.“ Zu Kr und Br: „Sprich langsam: k-rrr-aaa-nnn, Kran. Wie viele Laute hörst du vor dem a?“ In der Buchstabenwerkstatt schreiben die Kinder b und d nacheinander: zuerst dem Glühwürmchen zuschauen, dann mit dem Finger nachfahren.',
        watch: 'Das Kästchen mit der Hand ist für die Lautgebärde deiner Fibel. Das leichtere Blatt hat Schreibzeilen; auf dem Blatt für alle lesen die Kinder Ball, Ka-mel, Ba-na-ne und Ki-no und verbinden vier Wörter mit Bildern; auf dem schwereren lesen sie zwei Sätze wie „Die Blu-me ist rot.“ und malen zu jedem ein Bild. Ein Bild ist richtig, wenn es zeigt, was der Satz sagt, auch die Farbe. Die Lesezeilen brauchen nur die Buchstaben bis K und B. Die Buchstabenwerkstatt spricht den Buchstabennamen; lautiert deine Klasse, schalte die Stimme in den Einstellungen aus.',
      },
    },
    'K:pictures-and-words': {
      title: 'Bilderbuchkino: Bild, Text und Ton',
      objective: 'Die Kinder hören eine Bildergeschichte Bild für Bild mit Geräuschen, verbinden Bilder mit ihren Geräuschen und finden auf großen Bildern, was das Bild zeigt, der Text aber nicht sagt.',
      routine: 'Tag 1: Bilderbuchkino: Die sechs Bilder werden groß gezeigt, du liest zu jedem Bild den Text, die Klasse macht die Geräusche (Regen mit den Fingerspitzen auf dem Tisch, Bellen, Platschen, die Türklingel). Beim zweiten Durchgang zeigst du ein Bild ohne Text; die Kinder machen das Geräusch und erzählen, was sie sehen. Tag 2: das Blatt; danach erfinden Gruppen ein Geräusch zum letzten Bild.',
      note: {
        mistake: 'Die Kinder kreisen auf den großen Bildern ein, was der Text schon sagt, statt was nur das Bild zeigt. Bild und Geräusch verbinden sie nach dem Symbol, ohne an die Geschichte zu denken: Der Regentropfen passt für sie dann auch zur Pfütze.',
        words: 'Frage nach jedem Bild: „Was hast du gehört? Was hast du gesehen?“ Zu den großen Bildern: „Der Text sagt nur: Da fängt es an zu regnen. Was siehst du noch auf dem Bild, das der Text nicht sagt?“ Zum Geräusch: „Welches Geräusch gehört zu diesem Bild? Mach es mit dem Mund.“',
        watch: 'Die sechs Bilder zum Zeigen und den Vorlesetext findest du bei den Seiten für die Lehrkraft. Das leichtere Blatt hat nur Bild und Geräusch; auf dem Blatt für alle kreisen die Kinder auf zwei großen Bildern ein; auf dem schwereren erfinden sie zum letzten Bild ein Geräusch und malen es. Beim Einkreisen ist alles richtig, was der Text zu diesem Bild nicht nennt.',
      },
    },
    '1:letter-sound-intro#sch-und-g': {
      title: 'Die Buchstaben Sch sch und G g',
      objective: 'Die Kinder lernen sch als einen Laut aus drei Buchstaben und den Buchstaben G g mit den Anlautbildern Schere und Gabel, kreisen Bilder ein, in denen sie sch hören oder die mit G beginnen, lesen Wörter wie Ta-sche und Re-gen und unterstreichen auf dem schwereren Blatt jedes sch in Sätzen.',
      routine: 'Tag 1: Leise-Laut-Spiel: Du sagst Wörter; hört die Klasse sch, legen alle den Finger auf den Mund, beginnt ein Wort mit G, klopfen sie auf den Tisch. Das sch bauen sie aus drei Buchstabenkarten, die eine Büroklammer zusammenhält; danach spuren sie und suchen die Bilder auf dem Blatt. Tag 2: In einem kurzen Tafeltext unterstreichen Kinder jedes sch; dann der Leseteil des Blattes.',
      note: {
        mistake: 'Die Kinder lesen s, c und h einzeln und kommen nicht auf den Laut. Beim Unterstreichen finden sie sch nur am Wortanfang und übersehen es in der Wortmitte und am Ende. G und K klingen für manche gleich: Gurke wird zu „Kurke“.',
        words: 'Sag: „Drei Buchstaben, ein Laut: sch. Wir lesen sie als Dreierpack.“ In den Magnetbuchstaben ist sch eine einzige Kachel: Ein Kind legt sch, u, l und e, die Klasse liest Schule. Zum g: „ggg, ganz hinten im Mund, kurz und leise. Das k ist ein Knall, das g ist weicher.“ Beim Unterstreichen: „Lies jedes Wort bis zum Ende. Wo steckt ein sch?“',
        watch: 'Das Kästchen mit der Hand ist für die Lautgebärde deiner Fibel. Das leichtere Blatt hat Schreibzeilen; auf dem Blatt für alle lesen die Kinder drei Wörter und verbinden vier mit Bildern, darunter Wörter, die fast gleich aussehen, wie Fisch und Tisch oder Schaf und Schal; auf dem schwereren unterstreichen sie jedes sch in drei Sätzen, manchmal zwei in einem Satz. Geist und Geige kennen nicht alle: Benenne die Bilder vorher.',
      },
    },
    '1:letter-sound-intro#ch-und-z': {
      title: 'Die Buchstabengruppe ch und der Buchstabe Z z',
      objective: 'Die Kinder lernen die Buchstabengruppe ch mit ihren zwei Lauten (wie in Buch und wie in ich) und den Buchstaben Z z, hören ch in Bildwörtern, ordnen es einem der beiden Laute zu und lesen Wörter wie Zelt, Herz und Zi-tro-ne.',
      routine: 'Tag 1: Zwei Ecken im Raum: In der einen gilt das raue ch wie in Buch, in der anderen das zarte wie in ich. Du sagst Wörter (Loch, Bach, Licht, Becher), die Kinder laufen in die passende Ecke. Beim z zischen sie wie eine Lokomotive: tss, tss. Danach spuren sie und ordnen die Bilder auf dem Blatt. Tag 2: Jedes Kind sagt einen Satz mit ich; dann liest die Klasse die Wörter und Sätze des Blattes.',
      note: {
        mistake: 'Viele Kinder sagen „isch“ statt ich und schreiben dann sch. Den Laut in Buch und den in ich halten sie für zwei verschiedene Buchstaben. Das z schreiben sie als ts oder c.',
        words: 'Sag: „Nach a, o, u und au klingt das ch rau wie in Buch, nach allen anderen Lauten zart wie in ich. Geschrieben wird es immer gleich.“ Sprecht Paare im Wechsel: Loch und Licht, Bach und Becher. Zum z: „z klingt wie t und s zusammen: tsss wie Zebra.“ In der Buchstabenwerkstatt schreiben sie c und h hintereinander.',
        watch: 'Das Kästchen mit der Hand ist für die Lautgebärde deiner Fibel. Auf dem leichteren Blatt kreisen die Kinder ch-Bilder ein und schreiben Reihen; auf dem Blatt für alle kreisen sie unter jedem Bild Buch oder ich ein und verbinden Z-Wörter mit Bildern; auf dem schwereren lesen sie Sätze mit ich und kreuzen das passende Bild an. Die Buchstabenwerkstatt spricht den Buchstabennamen; lautiert deine Klasse, schalte die Stimme in den Einstellungen aus.',
      },
    },
    '1:similar-sounds': {
      title: 'Deutlich sprechen: b oder p, d oder t, g oder k?',
      objective: 'Die Kinder sprechen Bildwörter mit b, d, g und p, t, k deutlich, spüren mit der Hand vor dem Mund den Luftstoß bei p, t und k und kreisen den Anfangsbuchstaben ein; auf dem schwereren Blatt auch den Laut in der Wortmitte.',
      routine: 'Tag 1: Papierstreifen-Probe: Jedes Kind hält einen Papierstreifen vor den Mund und spricht Paare wie backen und packen, dir und Tier, Garten und Karten: Bei p, t und k flattert der Streifen, bei b, d und g bleibt er still. Dann sagst du Wörter, und die Kinder heben die Hand, wenn es pustet. Tag 2: das Blatt, jedes Bildwort wird laut gesprochen.',
      note: {
        mistake: 'Kinder, die b und p beim Sprechen nicht unterscheiden, hören keinen Unterschied und raten. Wenn nach p, t oder k ein r folgt, ist der Luftstoß schwach, und die Probe täuscht. Beim Laut in der Wortmitte suchen sie am Wortanfang.',
        words: 'Sag: „Halte die Hand vor den Mund. Sprich p: Spürst du den Wind? Jetzt b: kein Wind.“ Frage bei jedem Bild: „Pustet es oder pustet es nicht?“ Zur Wortmitte: „Sprich das Wort in Silben: Bo-den. Wo ist der Laut? Am Anfang der zweiten Silbe.“',
        watch: 'In Sachsen, Thüringen, Franken und Teilen Süddeutschlands sprechen viele Menschen p, t und k am Wortanfang ohne Luftstoß; ebenso Kinder mit Russisch, Polnisch oder Italienisch als Familiensprache, und wer Arabisch spricht, sagt oft b für p. Bei diesen Kindern täuscht die Probe mit der Hand, und manche hören den Unterschied kaum; sie lernen die Schreibung am Wortbild. Das leichtere Blatt hat nur b oder p am Wortanfang, das Blatt für alle alle drei Paare, das schwerere dazu vier Wörter mit dem Laut in der Mitte.',
      },
    },
    'K:story-who-where': {
      title: 'Zu einer Geschichte malen: So stelle ich mir das vor',
      objective: 'Die Kinder hören eine Geschichte, in der ein Ort genau beschrieben wird, kreuzen an, was darin vorkommt, malen den Ort, wie sie ihn sich vorstellen, und erklären ihr Bild im Sitzkreis.',
      routine: 'Tag 1: Die Kinder schließen die Augen, du liest „Ein Bett für den Winter“ langsam vor. Danach sagt jedes Kind ein Ding, das es vor sich gesehen hat; du zeichnest es klein an die Tafel. Beim zweiten Vorlesen stehen die Kinder auf, wenn ein Ding von der Tafel vorkommt. Tag 2: das Blatt; im Sitzkreis zeigen die Kinder ihr Bild: „Hier ist …, weil in der Geschichte …“',
      note: {
        mistake: 'Die Kinder malen, was sie mit Herbst oder Igeln verbinden, nicht was der Text sagt. Beim Ankreuzen kreuzen sie alles an, was irgendwie zur Natur passt. Manche malen den ganzen Weg des Igels in mehreren Bildern statt eines Ortes.',
        words: 'Sag vor dem Vorlesen: „Mach einen Film in deinem Kopf. Was siehst du?“ Frage beim Malen: „Wo steht das in der Geschichte? Hast du das gehört oder dazuerfunden?“ Erlaube Erfundenes: „Du darfst mehr malen, als in der Geschichte steht. Aber was darin vorkommt, muss auf dein Bild.“',
        watch: 'Den Vorlesetext findest du auf der Seite für die Lehrkraft; lies ihn zweimal und langsam. Auf dem leichteren Blatt kreuzen die Kinder an und malen ein Bild; auf dem Blatt für alle soll alles Angekreuzte im Bild sein; auf dem schwereren schreiben sie dazu die Wörter Igel und Laub. Es zählt, ob die Dinge aus der Geschichte im Bild sind, nicht wie schön gemalt ist. Die Geschichte spielt im Herbst: Erinnert euch vorher gemeinsam, wie es draußen aussah, als die Blätter fielen.',
      },
    },
    '1:letter-sound-intro#umlaute': {
      title: 'Die Umlaute Ä ä, Ö ö und Ü ü',
      objective: 'Die Kinder lernen die Umlaute Ä, Ö und Ü mit den Bildern Bär, Löwe und Tür, hören, welcher Umlaut in einem Bildwort steckt, lesen Wörter wie Kö-nig und mü-de und unterscheiden auf dem schwereren Blatt eins und mehrere.',
      routine: 'Tag 1: Punkte-Zauber: An der Tafel stehen Kamm, Topf und Kuh; ein Kind klebt zwei Punkte auf und hängt das Ende an: Kämme, Töpfe, Kühe. Die Klasse spricht beide Wörter; danach spuren die Kinder und kreisen auf dem Blatt die Umlaute ein. Tag 2: Eins oder mehrere? Du liest Wörter wie Bär, Bälle, Käfer, Hunde und Hüte, die Kinder zeigen einen Finger oder die ganze Hand; dann der Rest des Blattes.',
      note: {
        mistake: 'Ä und e klingen gleich: Die Kinder schreiben „Hende“ oder „Kefer“. Wer zu Hause Sächsisch, Schwäbisch oder Pfälzisch spricht, sagt oft „Kiche“ statt Küche und hört ü und ö nicht. Die zwei Punkte vergessen viele beim Schreiben; manche halten sie für ein Zeichen für mehrere.',
        words: 'Sag: „Die Punkte verändern den Laut: Aus a wird ä, aus o wird ö, aus u wird ü.“ Zum ü: „Sag i und mach dabei einen Kussmund: ü.“ Zum ö: „Sag e mit Kussmund: ö.“ In den Magnetbuchstaben sind ä, ö und ü eigene Kacheln; tippt ein Kind darauf, hört es Bär, Löwe und Tür.',
        watch: 'Bei Bär, Löwe und Tür steht der Umlaut in der Mitte, nicht am Anfang. Das leichtere Blatt hat Schreibzeilen; auf dem Blatt für alle lesen die Kinder Wörter und verbinden vier mit Bildern; auf dem schwereren kreuzen sie bei Wörtern wie Bäl-le oder Zug an: eins oder mehrere. Achte dort darauf, dass das Kind liest und nicht nach den Punkten entscheidet: Bär hat Punkte und ist nur einer. Kinder mit Türkisch als Familiensprache kennen ö und ü schon.',
      },
    },
    '1:letter-sound-intro#eu-aeu-und-j': {
      title: 'Eu eu, äu und J j',
      objective: 'Die Kinder lernen die gleich klingenden Zwielaute eu und äu und den Buchstaben J j mit den Bildern Eule, Mäuse und Jacke, kreisen Bilder mit eu, äu oder J ein, lesen Wörter wie Eu-le, neun und Jä-ger und schreiben auf dem schwereren Blatt zu äu-Wörtern das Wort mit au.',
      routine: 'Tag 1: Wortfamilien-Kette: Du sagst ein au-Wort (Raum, Traum, Schlauch), die Kinder antworten mit dem äu-Wort (Räume, Träume, Schläuche) und schwingen es in Silben. Beim J springen alle einmal hoch; danach spuren sie und suchen die Bilder auf dem Blatt. Tag 2: Die Paare kommen an die Tafel, au oben, äu darunter; dann der Rest des Blattes.',
      note: {
        mistake: 'Die Kinder schreiben „oi“, weil sie es so hören, oder verwechseln eu mit ei. Ob eu oder äu, raten sie. Das j sprechen Kinder, die Englisch kennen, wie dsch, andere lesen es als i.',
        words: 'Sag: „eu und äu klingen gleich. Äu schreiben wir, wenn es ein verwandtes Wort mit au gibt: Raum, Räume.“ Frage: „Gibt es dazu ein Wort mit au?“ Zum j: „jjj wie Jacke, fast wie ein kurzes i am Anfang.“ In der Buchstabenwerkstatt schreiben die Kinder eu als e und dann u, äu als ä und dann u.',
        watch: 'Das leichtere Blatt hat Schreibzeilen; auf dem Blatt für alle lesen die Kinder eine Wortreihe (Eu-le, neun, ja …); auf dem schwereren schreiben sie zu drei äu-Wörtern das Wort mit au. Eu und äu suchen die Kinder überall im Wort, J nur am Anfang; das einzige J-Bild ist der Junge. Lies zweisilbige Wörter wie Bäu-me Silbe für Silbe mit, damit das äu nicht zerfällt. Die Buchstabenwerkstatt spricht den Buchstabennamen; lautiert deine Klasse, schalte die Stimme in den Einstellungen aus.',
      },
    },
    '1:letter-sound-intro#ie-und-v': {
      title: 'ie und V v',
      objective: 'Die Kinder lernen ie als langes i und V v, das meist wie f und manchmal wie w klingt, kreisen Bilder mit langem i ein, lesen ie-Wörter wie Bie-ne und Wie-se, ordnen V-Wörter nach f oder w und lesen auf dem schwereren Blatt Sätze mit die, sie, wie und vie-le.',
      routine: 'Tag 1: Lang oder kurz? Du sagst Wörter (Liebe, Kiste, Wiese, Kinn); bei langem i strecken die Kinder die Arme weit aus, bei kurzem klatschen sie einmal. V-Wörter (Vulkan, vier, Video, Vogel) ordnen sie einer f-Ecke und einer w-Ecke zu. Tag 2: das Blatt und die Sätze mit die, sie und wie.',
      note: {
        mistake: 'Die Kinder lesen ie als i und e: „Bi-e-ne“. Beim Schreiben setzen sie ie auch bei kurzem i (Fiesch) oder lassen das e weg (Bine). V schreiben sie als F oder W (Fater, Wase). Beim Einkreisen nehmen sie jedes Bild mit i, auch Fisch und Tisch.',
        words: 'Sag: „ie sind zwei Buchstaben für ein langes i. Hör hin: Biiie-ne, langes i. Kinn, kurzes i, kein ie.“ Zum v: „Vogel, vier und viel sprechen wir mit f, Vulkan und Video mit w. Bei jedem V-Wort hören wir genau hin.“ Eine ie-Kachel haben die Magnetbuchstaben nicht: Legt i und e dicht nebeneinander. Die Kachel v nennt beim Tippen ihr Anlautwort Vogel.',
        watch: 'Die, sie und wie hat die Klasse bisher als Merkwörter gelesen; jetzt kann sie sie erlesen. Das leichtere Blatt hat Schreibzeilen; auf dem Blatt für alle verbinden die Kinder ie-Wörter mit Bildern und kreisen bei V-Wörtern f oder w ein; auf dem schwereren lesen sie drei Sätze und malen zu einem ein Bild. Lass jedes V-Wort laut sprechen, bevor das Kind einkreist.',
      },
    },
    '1:letter-sound-intro#st-und-sp': {
      title: 'St st und Sp sp am Wortanfang',
      objective: 'Die Kinder hören, dass st und sp am Wortanfang wie scht und schp klingen (Stern, Spinne), aber mit St und Sp geschrieben werden, ordnen Bilder nach St, Sp oder Sch und schreiben St oder Sp in Lückenwörter.',
      routine: 'Tag 1: Stolperspiel: Die Kinder gehen im Kreis; bei Wörtern, die mit scht oder schp anfangen (Stange, Spatz), stolpern sie und bleiben stehen, bei sch-Wörtern (Schule) gehen sie weiter. Danach sagst du drei Wörter an (Stern, Spinne, Schule), jedes Kind schreibt sie auf, dann schreibst du sie an die Tafel, und jedes Kind vergleicht selbst. Tag 2: das Blatt.',
      note: {
        mistake: 'Die Kinder schreiben, was sie hören: „Schtern“, „Schpinne“. Haben sie die Regel, lassen sie das ch auch dort weg, wo es hingehört: „Snecke“, „Slange“. In Kis-te und Fens-ter lesen sie das st plötzlich als scht.',
        words: 'Sag: „Am Wortanfang hören wir scht und schp, aber wir schreiben nur St und Sp. Das sch ist versteckt.“ Frage bei jedem Bild: „Hörst du scht, schp oder nur sch?“ Bei Kiste: „Hier steht st in der Mitte: Wir hören s und t einzeln.“ Beim Vergleichen an der Tafel: „Wo hörst du scht? Was steht dort geschrieben?“',
        watch: 'Das leichtere Blatt hat nur St oder Sp und Schreibzeilen; auf dem Blatt für alle kommt Sch dazu und eine Wortreihe; auf dem schwereren schreiben die Kinder St oder Sp in Lücken und schreiben einen Satz ab. Prüfe beim Abschreiben den großen Satzanfang und den Punkt. Lass jedes Bildwort laut sprechen: Wer still auf die Bilder schaut, ordnet nach dem Aussehen.',
      },
    },
    '1:letter-sound-intro#pf-und-ck': {
      title: 'Pf pf und ck',
      objective: 'Die Kinder lernen pf, bei dem man p und f hört (Pferd, Kopf), und ck als Zeichen für k nach kurzem Selbstlaut (Ja-cke, Zu-cker), kreisen unter jedem Bild pf oder ck ein, lesen Wörter in Silben und schreiben pf oder ck in Lücken.',
      routine: 'Tag 1: Die Kinder galoppieren auf der Stelle und rufen pf, pf, pf. Wörter mit ck (Zucker, Decke, Ecke) schwingen sie in Silben und sehen an der Tafel: Das ck bleibt in der zweiten Silbe zusammen. Tag 2: das Blatt.',
      note: {
        mistake: 'Im Norden sagen viele „Ferd“ und „Fanne“: Die Kinder hören kein p und schreiben F. Bei ck schreiben sie k oder kk (Rok, Sokke). Beim Trennen reißen sie ck auseinander (Soc-ke) oder hängen es an die erste Silbe (Sock-e); pf lassen sie zusammen (Apf-el).',
        words: 'Sag: „Bei pf machst du zwei Laute schnell hintereinander: p und f, die Lippen knallen und reiben.“ Zu ck: „Hör auf den Selbstlaut vor dem k: Ist er kurz wie in Zucker, schreiben wir ck. Beim Trennen bleibt ck zusammen: So-cke. Pf wird getrennt: Zip-fel.“ In der Buchstabenwerkstatt schreiben die Kinder p und f hintereinander, dann c und k.',
        watch: 'Das leichtere Blatt hat Schreibzeilen; auf dem Blatt für alle lesen die Kinder Wörter in Silben und verbinden vier mit Bildern; auf dem schwereren schreiben sie pf oder ck in Lücken. Lass jedes Bildwort laut sprechen, bevor das Kind einkreist: Wer Pflaster mit f spricht, hört das p nicht. Hocker, Wecker und Pfau kennen nicht alle Kinder: Benenne die Bilder vorher. Die Buchstabenwerkstatt spricht den Buchstabennamen; lautiert deine Klasse, schalte die Stimme in den Einstellungen aus.',
      },
    },
    '1:letter-sound-intro#ss-ng-und-nk': {
      title: 'ß, ng und nk',
      objective: 'Die Kinder lernen ß, das oft nach langem Selbstlaut und nach au, ei, eu steht (Fuß, Stra-ße, Strauß), und die Laute ng und nk (Ring, Bank), kreisen unter jedem Bild ng oder nk ein, lesen Wörter wie Jun-ge, An-ker und Stra-ße und schreiben auf dem schwereren Blatt ng oder nk in Lücken.',
      routine: 'Tag 1: Nasenprobe: Die Kinder legen einen Finger an die Nase und sprechen „Riiing“: Die Nase brummt. Wörter mit nk (trinken, winken, danken) sprechen sie langsam und hören das k; danach spuren sie und ordnen die Bilder auf dem Blatt. Tag 2: Lange Selbstlaute vor ß: Die Kinder sprechen Gruß, Kloß und Soße und strecken beim langen Laut die Arme aus; dann der Rest des Blattes.',
      note: {
        mistake: 'Die Kinder lesen ng als n und g, „Fing-ger“ mit hartem g. Bei nk schreiben sie ngk oder nck. Das ß schreiben sie wie ein großes B oder setzen ss, weil es gleich klingt.',
        words: 'Sag: „ng ist ein Laut, der hinten in der Nase klingt: Riiing. Das g hörst du nicht einzeln.“ und „Bei nk kommt nach dem Nasenlaut ein k: Bank.“ Zum ß: „Nach einem langen Selbstlaut oder nach au, ei, eu steht oft ß: Fuß, Strauß. Aber nicht immer: Haus und Eis schreiben wir mit s. Die Wörter mit ß merken wir uns.“ In den Magnetbuchstaben gibt es eine Kachel ß, sie nennt beim Tippen Fuß; ng und nk legen die Kinder aus zwei Kacheln.',
        watch: 'Ein Wort mit ß selbst schreiben müssen die Kinder auf diesen Blättern nicht: Sie spuren ß nach, schreiben eine Reihe und lesen ß-Wörter. Das leichtere Blatt hat Schreibzeilen; auf dem Blatt für alle lesen die Kinder eine Wortreihe und verbinden vier Wörter mit Bildern; auf dem schwereren schreiben sie ng oder nk in Lücken. Sprecht nk-Wörter langsam: Am Ende hört man deutlich ein k.',
      },
    },
    '1:letter-sound-intro#x-y-qu-und-c': {
      title: 'Seltene Buchstaben: X x, Y y, Qu qu und C c',
      objective: 'Die Kinder lernen die seltenen Buchstaben X, Y, Qu und C an Merkbildern (Xylophon, Baby, Qualle, Computer) und wie sie klingen, finden den seltenen Buchstaben in Bildwörtern, lesen Wörter wie He-xe und Quark und schreiben auf dem schwereren Blatt zu jedem Buchstaben ein Wort.',
      routine: 'Tag 1: Jagd nach seltenen Buchstaben: Die Kinder suchen in Bilderbüchern und auf Verpackungen im Raum X, Y, Qu und C und legen die gefundenen Wörter auf vier Tücher. Tag 2: das Blatt; die gesammelten Wörter kommen an das Abc-Plakat.',
      note: {
        mistake: 'Die Kinder schreiben, was sie hören: „Taksi“, „Kwark“, „Bebi“. Q schreiben sie ohne u. Das c sprechen sie wie im Abc „tse“ und lesen Popcorn falsch.',
        words: 'Sag: „Diese Buchstaben kommen selten vor, oft in Wörtern aus anderen Sprachen. x klingt wie ks, qu wie kw, y wie i oder ü, c wie k oder z.“ Zum qu: „Das Q kommt nie allein, das u ist immer dabei.“ In der Buchstabenwerkstatt schreiben die Kinder x, y und c und das qu als q und dann u.',
        watch: 'Unter jedem Merkbild steht klein, wie der Buchstabe klingt: Lies es vor. Das leichtere Blatt hat vier Bilder und Schreibzeilen; auf dem Blatt für alle kommt eine Wortreihe dazu; auf dem schwereren schreiben die Kinder zu jedem seltenen Buchstaben ein Wort, ein Wort aus der Wortreihe gilt. Für C steht dort kein Wort: Schreib Computer und Popcorn an die Tafel. Mit diesen vier Buchstaben ist das Abc vollständig: Ergänzt das Abc-Plakat der Klasse. Die Buchstabenwerkstatt spricht den Buchstabennamen; lautiert deine Klasse, schalte die Stimme in den Einstellungen aus.',
      },
    },
    'K:alphabet-order': {
      title: 'Das Abc: alle Buchstaben der Reihe nach',
      objective: 'Die Kinder sagen und singen das Abc, schreiben fehlende Buchstaben in die Abc-Reihe und verbinden Punkte in der Reihenfolge des Abc.',
      note: {
        mistake: 'Beim Singen verschmelzen die Kinder Buchstaben (l, m, n, o, p wie ein Wort) und lassen beim Schreiben einen aus. Sie verwechseln b und d, p und q. Beim Punktebild verbinden sie den Punkt, der am nächsten liegt, statt des nächsten Buchstabens.',
        words: 'Sing oder sprich das Abc langsam und zeig auf der Abc-Leiste mit: „Bei jedem Buchstaben ein Finger.“ Frage: „Welcher Buchstabe kommt nach k? Welcher vor m?“ Beim Punktebild: „Sprich das Abc leise mit und such den nächsten Buchstaben, bevor du den Stift ansetzt.“',
        watch: '„Fehlende Buchstaben“ gibt es als Blatt für alle: das Abc in kleinen Buchstaben mit Lücken, am Ende ä, ö und ü wie auf vielen Abc-Leisten. Beim Punktebild geht das leichtere Blatt von a bis j, das Blatt für alle von a bis t, das schwerere von a bis z; auf den ersten beiden steht unten eine Buchstabenreihe als Hilfe. Lass Kinder, die lange suchen, mit einer Abc-Leiste am Tisch arbeiten.',
      },
    },
  },
};
