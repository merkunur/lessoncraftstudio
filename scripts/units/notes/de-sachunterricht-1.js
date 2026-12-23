'use strict';
/**
 * Lehrerhinweise, Sachunterricht Klasse 1: die 34 Stunden der acht Einheiten der deutschen Jahresplanung
 * (scripts/units/year/design.de.sachunterricht.json): Wir sind eine Klasse, Sicher auf dem Schulweg, Herbst, Mein Körper
 * und meine Sinne, Gesund essen und Zähne putzen, Zeit, Frühling, Tiere um uns. Geschrieben aus dem, was die deutschen
 * Blätter jeder Stufe DRUCKEN (Batch SU-1 G1-751 bis G1-768 und die deutsch gemachten oder schon deutschen Blätter der
 * Lernziele, gebaut und gelesen) und aus dem, was die Werkzeuge wirklich tun (ihre deutschen Seiten). Anrede: du. Keine
 * Übersetzung englischer Hinweise. Wo die Kopien einer Stufe verschiedene Bilder drucken, steht „zum Beispiel“.
 * Stunden mit drei Sitzungen (ein Versuch über drei Tage) beschreiben Tag 1 bis Tag 3.
 * `node scripts/units/notes/apply.js` führt diese Datei in frontend/content/units/points/de.json zusammen.
 */
module.exports = {
  loc: 'de',
  points: {
    // ── Wir sind eine Klasse ───────────────────────────────────────────────────────────────────────────────────────
    'K:human-body': {
      title: 'Ich bin ich: Das macht mich besonders',
      objective: 'Die Kinder stellen sich mit Namen, Lieblingssachen und Stärken vor, beschriften ein Gesicht und malen ihr eigenes Gesicht in ihren Steckbrief.',
      routine: 'Tag 1: Ihr sitzt im Kreis, ein Kuscheltier wandert herum. Wer es hält, sagt: „Ich heiße … Ich spiele gern … Ich kann gut …“. Du hängst einen leeren Spiegel aus Papier an die Tafel und sammelst dabei, was Kinder gleich und was verschieden macht. Tag 2: Die Kinder beschriften auf ihrem Blatt die Teile des Gesichts, malen ihr eigenes Gesicht dazu und stellen ihr Bild einem Partnerkind vor.',
      note: {
        mistake: 'Kinder malen ein „schönes“ Gesicht von einer Vorlage statt ihr eigenes, oder sie sagen nur, was sie haben („ein Fahrrad“), nicht, was sie können oder mögen. Beim Beschriften verwechseln manche Ohr und Haare, weil die Linie nahe am Kopfrand endet.',
        words: 'Sag: „Schau in den Spiegel: Welche Farbe haben deine Augen? Hast du lange oder kurze Haare?“ Frage: „Was kannst du gut? Das darf auch etwas Kleines sein, zum Beispiel trösten oder schnell rennen.“ Zum Abschluss: „Jeder von uns ist anders, und jeder gehört zu unserer Klasse.“',
        watch: 'Das leichtere Blatt hat drei Wörter, das Blatt für alle fünf, das schwerere sechs. Achte darauf, dass kein Kind wegen seines Aussehens ausgelacht wird; manche Kinder mögen nicht über ihre Familie oder ihr Zuhause sprechen, das muss niemand.',
      },
    },
    'K:feelings': {
      title: 'Gefühle erkennen und zeigen',
      objective: 'Die Kinder benennen Gefühle an Gesichtern (glücklich, traurig, wütend, müde, ängstlich, überrascht), sagen, wie sie sich in einer Lage fühlen würden, und zeigen am Gefühlswetter, wie es ihnen heute geht.',
      routine: 'Tag 1: Ihr startet mit dem Gefühlswetter am Whiteboard: Jedes Kind tippt das Gesicht an, das heute passt, und hört den freundlichen Satz der Figur. Danach spielt ein Kind ein Gefühl nur mit dem Gesicht vor, die anderen raten. Tag 2: Die Kinder verbinden Gesichter und Gefühlswörter und kreisen bei Bildern (zum Beispiel Gewitter, Spritze, Geschenk) ein, wie sie sich fühlen würden. Besprecht zwei verschiedene Antworten auf dasselbe Bild.',
      note: {
        mistake: 'Kinder halten nur „glücklich“ für ein gutes Gefühl und schämen sich für Wut oder Angst. Bei den Bildern suchen sie die eine richtige Antwort, obwohl zwei Kinder vor einem Gewitter ganz verschieden fühlen dürfen. „Überrascht“ und „ängstlich“ verwechseln sie, weil beide Gesichter große Augen haben.',
        words: 'Sag: „Alle Gefühle sind erlaubt. Wichtig ist, was wir dann tun.“ Frage: „Woran siehst du, dass das Kind wütend ist? Schau auf die Augenbrauen und den Mund.“ Bei verschiedenen Antworten: „Du würdest dich freuen, Lea hätte Angst. Beides kann stimmen.“',
        watch: 'Auf dem schwereren Blatt mit Gesicht und Wort bleiben zwei Wörter übrig: Die Kinder dürfen nicht jedes Wort verbrauchen. Beim Gefühlswetter muss kein Kind erklären, warum es traurig ist; die Vorschläge der Tafel (Wasser trinken, Ruhe-Ecke, dreimal atmen, einem Erwachsenen Bescheid sagen) sind ein Angebot. Ein Kind, das mehrere Tage traurig oder wütend tippt, sprichst du allein an.',
      },
    },
    'K:class-rules': {
      title: 'Unsere Klassenregeln',
      objective: 'Die Kinder unterscheiden auf Bildern, wo ein Kind eine Klassenregel einhält und wo nicht, sagen, wozu die Regel gut ist, und vereinbaren gemeinsam die Regeln ihrer Klasse.',
      routine: 'Tag 1: Ihr sammelt im Sitzkreis, was in der Klasse stört und was hilft. Aus den Vorschlägen formuliert ihr höchstens fünf Regeln als Ich-Sätze („Ich höre zu, wenn jemand spricht.“), jedes Kind malt zu einer Regel ein Bild, und alle unterschreiben das Regelplakat. Tag 2: Auf dem Blatt kreisen die Kinder in jeder Reihe das Bild ein, auf dem die Regel eingehalten wird, und streichen das andere durch; danach spielen zwei Kinder eine Regel vor.',
      note: {
        mistake: 'Regeln werden als lange Verbotsliste gesammelt („Nicht rennen, nicht schreien, nicht …“), die sich niemand merkt. Kinder streichen auf dem Blatt das Bild durch, das ihnen nicht gefällt, statt auf das Verhalten zu achten. Manche halten eine Regel für eine Strafe statt für eine Hilfe für alle.',
        words: 'Sag: „Eine Regel sagt, was wir tun, nicht nur, was wir lassen.“ Frage: „Wem hilft diese Regel? Was wäre ohne sie?“ Beim Blatt: „Schau, was das Kind macht. Hält es sich an unsere Regel?“',
        watch: 'Auf dem schwereren Blatt malen die Kinder zusätzlich ein eigenes Beispiel in den leeren Kasten: Daran siehst du, ob sie die Regel verstanden haben. Achte darauf, dass die Regeln der Klasse sichtbar hängen bleiben und dass ihr später gemeinsam prüft, ob sie helfen.',
      },
    },
    'K:class-vote': {
      title: 'Abstimmen und Streit fair lösen',
      objective: 'Die Kinder stimmen einmal geheim oder offen ab, zählen die Stimmen gemeinsam, erkennen die Mehrheit und vereinbaren, wie sie bei Gleichstand oder Streit fair weitermachen.',
      routine: 'Tag 1: Du legst die Bücher vom Blatt aus, jedes Kind legt einen Muggelstein oder eine Wäscheklammer zu seinem Buch. Gemeinsam zählt ihr die Stimmen und malt für jede Stimme ein Kästchen an die Tafel. Das Buch mit den meisten Stimmen wird vorgelesen. Tag 2: Die Kinder tragen dieselbe Abstimmung auf ihrem Blatt ein. Danach spielt ihr einen Streit um ein Spielzeug vor und sucht Wege: abwechseln, teilen, abstimmen.',
      note: {
        mistake: 'Kinder stimmen zweimal ab oder ändern ihre Stimme, wenn sie sehen, wo die meisten liegen. Wer verloren hat, ist beleidigt und hält die Abstimmung für ungerecht. Beim Ausmalen färben manche mehr Kästchen, als Stimmen gezählt wurden.',
        words: 'Sag: „Jedes Kind hat genau eine Stimme.“ Nach der Auszählung: „Die meisten wollten dieses Buch. Das andere lesen wir ein anderes Mal.“ Bei Gleichstand: „Gleich viele Stimmen? Dann stimmen wir neu ab.“ Im Streit: „Was ist eine Lösung, mit der beide leben können?“',
        watch: 'Das Blatt für alle fragt zusätzlich, ob das eigene Buch gewonnen hat; auf dem schwereren schreiben die Kinder die Zahl der Stimmen auf und malen zwei Vorschläge für eine neue Abstimmung. Prüfe, ob die gemalten Kästchen zur Strichliste an der Tafel passen.',
      },
    },
    // ── Sicher auf dem Schulweg ────────────────────────────────────────────────────────────────────────────────────
    'K:road-safety': {
      title: 'Die Fußgängerampel: Rot heißt stehen',
      objective: 'Die Kinder lesen die Fußgängerampel (rotes Männchen: stehen, grünes Männchen: gehen) und die Autoampel, und sie wissen, dass sie auch bei Grün erst schauen, ob alle Autos halten.',
      routine: 'Tag 1: Ihr baut im Flur oder auf dem Schulhof eine Straße mit Kreppband und einer Pappampel. Ein Kind ist die Ampel und hält Rot oder Grün hoch, die anderen sind Fußgänger und Autos. Bei Grün schauen die Fußgänger trotzdem nach links und rechts, bevor sie gehen. Tag 2: Auf dem Blatt kreisen die Kinder ein, was man bei der leuchtenden Lampe tun muss, und malen die leuchtenden Lampen in ihrer Farbe an.',
      note: {
        mistake: 'Kinder rennen los, sobald es Grün wird, ohne zu schauen, ob ein abbiegendes Auto kommt. Manche gehen bei Rot, „wenn kein Auto kommt“. Auf dem Blatt verwechseln sie die Autoampel (halten, fahren) mit der Fußgängerampel (stehen, gehen).',
        words: 'Sag: „Bei Rot bleibe ich stehen, auch wenn kein Auto kommt. Bei Grün schaue ich zuerst, dann gehe ich.“ Frage: „Ist das die Ampel für Autos oder für Fußgänger? Hat sie drei Lampen oder zwei?“',
        watch: 'Auf dem Blatt für alle stehen bei der Autoampel „halten“ und „fahren“, bei der Fußgängerampel „stehen“ und „gehen“: Lass die Kinder zuerst die Zahl der Lampen zählen. Auf dem Ausmalblatt ist nur die Lampe mit den Strahlen anzumalen. Erinnere daran, dass Erwachsene ein Vorbild sind und Kinder nicht mit über Rot gehen.',
      },
    },
    'K:road-safety#zebrastreifen-und-luecken': {
      title: 'Sicher über die Straße: Zebrastreifen und Lücken',
      objective: 'Die Kinder unterscheiden sichere und gefährliche Stellen zum Überqueren (Zebrastreifen, Ampel bei Grün; zwischen parkenden Autos, an Einfahrten, in Kurven) und gehen in den Schritten Bordstein, links, rechts, noch einmal links, zügig hinüber.',
      routine: 'Tag 1: Ihr übt am echten Bordstein vor der Schule oder an einer Kreppband-Straße: am Bordstein stehen bleiben, nach links schauen, nach rechts schauen, noch einmal nach links, dann zügig und ohne zu rennen geradeaus hinübergehen. Am Zebrastreifen warten die Kinder, bis das Auto wirklich steht und der Fahrer sie anschaut. Tag 2: Die Kinder kreuzen auf dem Blatt sichere und gefährliche Stellen an und ordnen die Schritte.',
      note: {
        mistake: 'Kinder glauben, am Zebrastreifen dürften sie sofort losgehen, weil Fußgänger Vorrang haben, auch wenn das Auto noch fährt. Zwischen parkenden Autos sehen sie selbst die Straße nicht, halten die Stelle aber für sicher, weil sie nahe ist. Beim Schauen drehen sie nur den Kopf einmal hin und her.',
        words: 'Sag: „Am Bordstein ist Stopp. Links, rechts, noch einmal links.“ Am Zebrastreifen: „Ich gehe erst, wenn das Auto steht und der Fahrer mich sieht.“ Frage: „Siehst du hier die ganze Straße? Sieht der Autofahrer dich?“',
        watch: 'Das schwerere Blatt verlangt die fünf Schritte in der Reihenfolge (am Bordstein stehen bleiben, links, rechts, noch einmal links, zügig hinübergehen); das Blatt mit vier Schritten zum Ordnen ist dazu die Vorübung. Prüfe beim Üben, ob die Kinder vor dem Losgehen wirklich still stehen und nicht im Gehen schauen.',
      },
    },
    '1:be-seen-in-the-dark': {
      title: 'Sehen und gesehen werden',
      objective: 'Die Kinder erklären, warum ein Autofahrer ein Kind in heller Kleidung mit Reflektoren und Licht im Dunkeln früher sieht, und wählen aus, was ihnen auf dem Schulweg im Herbst und Winter hilft.',
      routine: 'Tag 1: Ihr verdunkelt den Raum. Du legst ein dunkles Tuch, ein helles Tuch und einen Reflektor auf einen Stuhl und leuchtest mit einer Taschenlampe von der Tür aus wie ein Autoscheinwerfer. Die Kinder sagen, was sie zuerst sehen. Dann probieren sie Leuchtbänder und den eigenen Ranzen aus. Tag 2: Die Kinder kreuzen auf dem Blatt an, was hilft, und prüfen, ob die Sätze stimmen.',
      note: {
        mistake: 'Kinder denken: „Wenn ich das Auto sehe, sieht der Fahrer mich auch.“ Das Auto hat helle Scheinwerfer, das Kind aber nicht. Manche glauben, ein Reflektor leuchte von selbst; er leuchtet nur, wenn Licht auf ihn fällt.',
        words: 'Sag: „Im Dunkeln sieht der Fahrer helle Sachen viel früher als dunkle. Reflektoren leuchten zurück, wenn das Licht des Autos sie trifft.“ Frage: „Welches Kind siehst du zuerst, wenn ich leuchte?“',
        watch: 'Das Blatt für alle hat die Sätze zum Ankreuzen, darunter genau diesen Irrtum. Auf dem schwereren malen die Kinder ein Kind so an, dass man es gut sieht, und kreuzen an, ob ihre eigene Jacke hell ist. Sprich mit den Eltern, wenn ein Kind im Winter ohne Reflektoren kommt, nicht vor der Klasse.',
      },
    },
    '1:road-signs': {
      title: 'Mein Schulweg: Zeichen und gefährliche Stellen',
      objective: 'Die Kinder erkennen die Zeichen ihres Schulwegs (Fußgängerüberweg, Gehweg, Achtung Kinder, Ampel), verbinden sie mit ihrer Bedeutung und zeichnen auf ihrem eigenen Schulweg die Stellen ein, an denen sie aufpassen müssen.',
      routine: 'Tag 1: Ihr geht zusammen ein Stück des Schulwegs ab und sucht Verkehrszeichen. Jedes Kind sagt bei einem Zeichen, was es bedeutet; du fotografierst die Zeichen und die Stelle, an der die Klasse über die Straße geht. Tag 2: Mit den Fotos an der Tafel bearbeiten die Kinder ihr Blatt: Zeichen und Sätze verbinden, auf dem Plan den sicheren Weg über den Zebrastreifen finden und ihren eigenen Weg zeichnen.',
      note: {
        mistake: 'Kinder halten das Zeichen „Achtung Kinder“ für eine Erlaubnis, dort über die Straße zu gehen. Auf dem Plan wählen sie den kürzesten Weg statt des sicheren. Den blauen Gehweg-Kreis verwechseln sie mit dem Radweg, weil beide blau und rund sind.',
        words: 'Sag: „Das Dreieck warnt die Autofahrer: Hier sind oft Kinder. Es ist kein Zebrastreifen.“ Frage: „Wo gehst du über die Straße? Ist das der kürzeste oder der sicherste Weg?“ Beim runden blauen Zeichen: „Schau genau: Ist ein Mensch oder ein Fahrrad darauf?“',
        watch: 'Das leichtere Blatt hat drei Zeichen, das Blatt für alle und das schwerere vier mit dem Warnzeichen. Das Verkehrszeichen-Blatt der Stunde ordnet zusätzlich das STOP-Schild und den Radweg zu. Beim eigenen Schulweg schreiben manche Kinder viele Stellen auf: Wichtig ist, dass sie die Stelle zum Überqueren und eine gefährliche Stelle zeigen. Gib die Wege an die Eltern weiter, damit sie den Weg mit dem Kind üben.',
      },
    },
    // ── Herbst: Bäume, Blätter und Früchte ─────────────────────────────────────────────────────────────────────────
    '1:tree-parts': {
      title: 'Der Baum: Wurzel, Stamm und Krone',
      objective: 'Die Kinder benennen die Teile eines Baumes (Wurzel, Stamm, Ast, Zweig, Blatt, Krone) und unterscheiden Laubbäume mit breiten Blättern von Nadelbäumen mit Nadeln und Zapfen.',
      routine: 'Tag 1: Ihr geht zu einem Baum auf dem Schulhof. Die Kinder umarmen den Stamm, fühlen die Rinde, suchen die Stelle, an der sich der Stamm in Äste teilt, und zeigen, wo die Wurzeln unter der Erde sein müssen. Ihr sammelt Blätter und, wenn es geht, einen Zapfen. Tag 2: Im Klassenzimmer beschriften die Kinder den Baum auf dem Blatt mit den Zahlen oder Wörtern und kreuzen an: Laubbaum oder Nadelbaum.',
      note: {
        mistake: 'Kinder nennen den ganzen oberen Teil „Blätter“ und kennen das Wort Krone nicht. Die Wurzel halten sie für unwichtig, weil man sie nicht sieht. Einen Tannenzapfen ordnen sie dem Laubbaum zu, weil er im Herbst herunterfällt wie die Blätter.',
        words: 'Sag: „Die Krone ist alles oben: Äste, Zweige und Blätter zusammen.“ Frage: „Was hält den Baum fest im Boden? Was trägt die Krone?“ Beim Zapfen: „Hat dieser Baum Nadeln oder breite Blätter?“',
        watch: 'Auf dem leichteren Blatt ordnen die Kinder vier Wörter Zahlen zu, auf dem Blatt für alle schreiben sie sechs Wörter zu den Zahlen und kreuzen bei Sätzen und Bildern an. Das schwerere Blatt fragt zusätzlich, welche Blätter im Herbst bunt werden. Die Lärche ist ein Nadelbaum, der im Herbst seine Nadeln verliert: Wenn ein Kind sie kennt, lobe die genaue Beobachtung.',
      },
    },
    '1:tree-leaves-fruits': {
      title: 'Laubbäume an ihren Blättern erkennen',
      objective: 'Die Kinder sammeln Blätter und Früchte, bestimmen Eiche, Kastanie, Ahorn, Buche und Linde an Blatt und Frucht und legen ein Blätterbuch der Klasse an.',
      routine: 'Tag 1: Ihr sammelt auf dem Schulhof oder im Park Blätter und Früchte (Eicheln, Kastanien, Bucheckern, Ahornnasen). Jedes Kind sammelt mindestens drei verschiedene Blätter. Tag 2: Im Klassenzimmer sortiert ihr die Funde auf Tischen nach Bäumen, vergleicht Blattrand und Form und legt die Blätter zum Pressen zwischen Zeitungspapier unter Bücher. Tag 3: Die Kinder bearbeiten ihr Blatt, kleben gepresste Blätter in das Blätterbuch der Klasse und schreiben den Baumnamen dazu.',
      note: {
        mistake: 'Kinder halten die Kastanie für die Frucht der Eiche oder nennen jede braune Frucht „Kastanie“. Ahorn- und Platanenblätter sehen sich ähnlich; ohne Frucht ist das schwer. Manche stecken Früchte in den Mund.',
        words: 'Sag: „Schau auf den Rand: Ist er gezackt, gebuchtet oder glatt?“ Zur Eiche: „Das Eichenblatt hat runde Buchten, die Frucht ist die Eichel mit Hütchen.“ Zur Kastanie: „Fünf bis sieben große Blätter an einem Stiel, wie eine Hand.“',
        watch: 'Das leichtere Blatt verbindet drei Blätter mit ihrem Baum und lässt ein gesammeltes Blatt einkleben; auf dem Blatt für alle verbinden die Kinder Frucht und Baum, auf dem schwereren schreiben sie zu fünf Bäumen den Namen. Rosskastanien und Eicheln sind nicht zum Essen; Kinder sollen gesammelte Früchte nicht in den Mund nehmen. Nach dem Sammeln Hände waschen.',
      },
    },
    'K:fruit-vegetable': {
      title: 'Obst und Gemüse: Was im Herbst reif ist',
      objective: 'Die Kinder ordnen Obst und Gemüse und sagen, in welcher Jahreszeit es bei uns geerntet wird (Erdbeere und Kirsche im Sommer, Apfel, Birne und Kürbis im Herbst, Grünkohl im Winter, Spargel im Frühling).',
      routine: 'Tag 1: Du bringst einen Korb mit Äpfeln, Birnen, einem Kürbis, Karotten und Kartoffeln mit. Die Kinder fühlen, riechen und sortieren: Obst oder Gemüse? Ihr schneidet einen Apfel quer auf und findet den Stern mit den Kernen. Tag 2: Auf dem Blatt kreuzen die Kinder an, wann bei uns geerntet wird, und verbinden Obst und Gemüse mit seiner Gruppe; zum Schluss malt jedes Kind seinen Erntekorb.',
      note: {
        mistake: 'Kinder meinen, alles Obst werde im Sommer geerntet, weil es im Supermarkt das ganze Jahr Erdbeeren gibt. Beim Sortieren legen sie die Wassermelone zum Gemüse, weil sie groß ist und auf dem Feld wächst, und die Zwiebel zum Obst, weil sie rund ist wie ein Apfel.',
        words: 'Sag: „Im Supermarkt gibt es vieles das ganze Jahr. Auf dem Feld bei uns wächst es nur zu seiner Zeit.“ Frage: „Wann pflücken wir bei uns Erdbeeren vom Feld?“ Zum Sortieren: „Ist es süß und wächst meist an einem Baum oder Strauch? Dann ist es meist Obst.“',
        watch: 'Das leichtere Erntekalender-Blatt fragt nur Sommer oder Herbst, das Blatt für alle alle vier Jahreszeiten mit Grünkohl und Spargel, das schwerere hat dazu eine Frage zu frischen Erdbeeren. Das Obst-und-Gemüse-Blatt hat auf dem leichteren vier, auf dem Blatt für alle sechs und auf dem schwereren acht Bilder. Achte bei Allergien darauf, dass niemand vom mitgebrachten Obst probieren muss.',
      },
    },
    'K:seasons': {
      title: 'Wie Bäume und Tiere sich auf den Winter vorbereiten',
      objective: 'Die Kinder beschreiben, wie ein Baum durch die vier Jahreszeiten aussieht, und ordnen Tieren zu, wie sie den Winter verbringen (Zugvögel ziehen in den Süden, Igel und Fledermaus halten Winterschlaf, Eichhörnchen und Dachs Winterruhe, andere bleiben wach).',
      routine: 'Tag 1: Ihr spielt „Wer bleibt da?“: Du zeigst Bildkarten von Igel, Schwalbe, Storch, Eichhörnchen, Fuchs und Elster. Bei Zugvögeln fliegen die Kinder mit ausgebreiteten Armen zur Tür, beim Winterschlaf rollen sie sich zusammen, wer wach bleibt, läuft auf der Stelle. Tag 2: Die Kinder kreuzen auf dem Blatt an, wie jedes Tier den Winter verbringt, und zeichnen den Baum in den vier Jahreszeiten.',
      note: {
        mistake: 'Kinder sagen, alle Vögel flögen im Winter weg; Elster und Meise bleiben da. Winterschlaf und Winterruhe halten sie für dasselbe: Der Igel schläft tief bis zum Frühling, das Eichhörnchen wacht auf und holt sich Nüsse aus seinem Versteck. Den Grund des Wegziehens erklären sie mit der Kälte statt mit dem fehlenden Futter.',
        words: 'Sag: „Störche ziehen weg, weil sie im Winter hier kein Futter finden.“ Frage: „Wacht das Tier im Winter manchmal auf und frisst?“ Zum Baum: „Was passiert mit den Blättern im Herbst? Wann kommen sie wieder?“',
        watch: 'Das leichtere Blatt fragt nur „fliegt weg“ oder „bleibt hier“, das Blatt für alle unterscheidet Zug in den Süden, Winterschlaf und Winterruhe, das schwerere hat zusätzlich „bleibt wach“ für Tiere, die den Winter wach verbringen. Findet ein Kind im Herbst einen Igel, gilt: nicht mitnehmen; Hilfe holen nur bei einem verletzten oder sehr kleinen Tier.',
      },
    },
    // ── Mein Körper und meine Sinne ────────────────────────────────────────────────────────────────────────────────
    '1:body-parts': {
      title: 'Mein Körper: Teile benennen',
      objective: 'Die Kinder benennen die Teile des Körpers an einer Figur und an sich selbst und schreiben die Namen der Körperteile Buchstabe für Buchstabe auf.',
      routine: 'Tag 1: Ein Kind legt sich auf ein großes Packpapier, ein anderes fährt seinen Umriss nach. Gemeinsam schreibt ihr Wortkarten (Kopf, Hals, Schulter, Arm, Ellenbogen, Hand, Bauch, Knie, Bein, Fuß) und klebt sie an die richtige Stelle. Dazu spielt ihr „Kopf, Schulter, Knie und Fuß“. Tag 2: Die Kinder suchen auf dem Blatt jeden nummerierten Körperteil an der Figur und schreiben seinen Namen in die Kästchen.',
      note: {
        mistake: 'Kinder verwechseln Ellenbogen und Knie oder Schulter und Hals, wenn die Linie nahe an einer Gelenkstelle endet. Beim Schreiben lassen sie Buchstaben weg, weil sie das Wort nur sprechen („Elbogen“).',
        words: 'Sag: „Zeig an dir selbst: Wo ist dein Ellenbogen? Wo knickt dein Bein?“ Beim Schreiben: „Sprich das Wort langsam und zähle die Kästchen: Für jeden Buchstaben gibt es eins.“',
        watch: 'Das Blatt hat für jeden Buchstaben ein Kästchen: Passt die Zahl der Buchstaben nicht, hat das Kind meist ein anderes Wort im Kopf. Manche Kinder möchten nicht auf das Papier gelegt werden; dann nimmt ihr eine Puppe oder dich als Modell.',
      },
    },
    '1:five-senses': {
      title: 'Unsere fünf Sinne',
      objective: 'Die Kinder nennen die fünf Sinne (sehen, hören, riechen, schmecken, fühlen) mit ihren Sinnesorganen und ordnen Dinge dem Sinn zu, mit dem sie sie vor allem wahrnehmen.',
      routine: 'Tag 1: Ihr stellt fünf Stationen auf: ein Bilderbuch zum Sehen, eine Rassel hinter einem Tuch zum Hören, eine Zitrone zum Riechen, Apfelstücke zum Schmecken und einen Fühlbeutel. An jeder Station zeigen die Kinder auf das Sinnesorgan, das sie gerade brauchen. Tag 2: Auf den Blättern ziehen die Kinder Linien vom Bild zum Sinn und kreisen bei jedem Bild das passende Sinnesorgan ein.',
      note: {
        mistake: 'Kinder sagen, man schmecke mit dem Mund und rieche mit dem Mund, und sie kennen die Zunge nicht als Sinnesorgan. Beim Bild eines Kekses wählen sie „sehen“, weil sie ihn ja sehen: Gefragt ist der Sinn, für den das Ding vor allem da ist.',
        words: 'Sag: „Wir haben fünf Sinne: Mit den Augen sehen wir, mit den Ohren hören wir, mit der Nase riechen wir, mit der Zunge schmecken wir und mit der Haut fühlen wir.“ Frage: „Wofür ist das Ding vor allem da? Zum Anschauen, zum Hören, zum Essen?“',
        watch: 'Auf beiden Blättern gibt es Bilder, die zu zwei Sinnen passen könnten (zum Beispiel Sand: sehen oder fühlen). Lass das Kind seine Wahl begründen und nimm eine gut begründete Antwort an. Achte an der Schmeckstation auf Allergien und Hygiene: jedes Kind ein eigenes Stück, vorher Hände waschen.',
      },
    },
    '1:five-senses#sinne-erforschen': {
      title: 'Sinne erforschen: tasten, riechen, hören, schmecken',
      objective: 'Die Kinder erforschen an Stationen mit verbundenen Augen, was sie nur durch Tasten, Riechen, Hören und Schmecken erkennen, halten ihre Beobachtungen in Sätzen fest („Ich höre …“) und merken, dass ein Sinn den anderen hilft.',
      routine: 'Tag 1: Ihr richtet vier Stationen ein: ein Fühlkasten (Schwamm, Löffel, Tannenzapfen), Riechdosen (Zimt, Zitrone, Kaffee), Hördosen mit Reis, Sand und Murmeln und eine Schmeckstation mit Apfel, Brot und Gurke. Die Kinder arbeiten in Paaren, eines hat die Augen verbunden. Tag 2: Die Paare tauschen die Rollen und vergleichen: Was war leicht, was schwer? Tag 3: Die Kinder schreiben auf ihr Blatt, was sie gehört, gesehen, gerochen, geschmeckt und gefühlt haben, und stellen einen Satz vor.',
      note: {
        mistake: 'Kinder raten, statt genau zu prüfen, und linsen unter der Augenbinde. Beim Riechen halten sie die Nase direkt an die Dose; beim Schreiben bleiben sie bei „Ich sehe etwas“ stehen, ohne zu sagen, was.',
        words: 'Sag: „Riechen geht so: Mit der Hand die Luft zur Nase fächeln, nicht hineinstecken.“ Frage: „Woran hast du es erkannt? War es hart oder weich, rau oder glatt?“ Beim Schreiben: „Sag mir genau, was du hörst: das Rascheln von Reis? die Uhr?“',
        watch: 'Jede Augenbinde gehört einem Kind; ein Kind, das die Augen nicht verbinden mag, schließt sie nur. An der Schmeckstation nur Lebensmittel, die alle essen dürfen, und keine Nüsse; frage vorher nach Allergien. Das Blatt hat fünf Satzanfänge: Wer schnell fertig ist, schreibt zu einem Sinn zwei Sachen.',
      },
    },
    '1:say-no-go-tell': {
      title: 'Mein Körper gehört mir: Nein sagen',
      objective: 'Die Kinder wissen, dass ihr Körper ihnen gehört, sagen laut und deutlich Nein, wenn sich eine Berührung oder eine Lage falsch anfühlt, gehen weg und holen sich Hilfe bei einer Person, der sie vertrauen.',
      routine: 'Tag 1: Ihr übt im Kreis ein lautes „Nein!“ mit fester Stimme und ausgestreckter Hand, erst leise, dann laut. In kleinen Spielszenen (jemand will das Pausenbrot wegnehmen, jemand kitzelt weiter, obwohl das Kind Stopp gesagt hat) üben die Kinder die drei Schritte: Nein sagen, weggehen, Hilfe holen. Tag 2: Auf dem Blatt ordnen die Kinder die drei Schritte und schreiben auf, wem sie in der Schule, in der Pause und zu Hause davon erzählen können.',
      note: {
        mistake: 'Kinder glauben, sie dürften Erwachsenen oder Verwandten nicht Nein sagen. Manche finden, Hilfe holen sei Petzen. Beim Spielen werden die Szenen schnell albern, und das Nein klingt wie ein Witz.',
        words: 'Sag: „Dein Körper gehört dir. Wenn sich etwas komisch anfühlt, darfst du Nein sagen, auch zu Erwachsenen.“ Frage: „Wem erzählst du es, wenn du Hilfe brauchst?“ Zum Petzen: „Hilfe holen ist kein Petzen. Petzen will jemandem schaden, Hilfe holen schützt dich.“',
        watch: 'Das leichtere Blatt lässt die drei Schritte nachspuren, die anderen fragen nach Vertrauenspersonen an drei Orten, das schwerere hat zusätzlich einen Satz zum Beenden: Wenn der erste Erwachsene nicht hilft, erzählt das Kind es einem anderen. Spiele keine Szenen mit Berührungen an echten Körperstellen. Wenn ein Kind etwas Belastendes erzählt, höre ruhig zu, versprich kein Geheimnis und wende dich an die Schulleitung.',
      },
    },
    // ── Gesund essen, Zähne putzen, fit bleiben ────────────────────────────────────────────────────────────────────
    'K:healthy-food': {
      title: 'Ein gesundes Frühstück und Pausenbrot',
      objective: 'Die Kinder unterscheiden Lebensmittel, die sie oft essen sollen, von solchen, die es nur manchmal gibt, und stellen sich ein gesundes Frühstück und eine Brotdose zusammen.',
      routine: 'Tag 1: Ihr schaut euch die eigenen Brotdosen an, ohne zu bewerten, und sammelt: Was macht lange satt, was ist süß? Gemeinsam bereitet ihr ein Klassenfrühstück mit Vollkornbrot, Käse, Gurke, Apfel und Wasser vor. Tag 2: Auf dem Blatt verbinden die Kinder jedes Lebensmittel mit „Jeden Tag“ oder „Nur manchmal“ und malen danach ihre Wunschbrotdose.',
      note: {
        mistake: 'Kinder sagen „ungesund“ und meinen „verboten“; manche schämen sich dann für ihr Pausenbrot. Saft und Milch halten sie für Durstlöscher wie Wasser. Ein Kind, das Süßes mitbringt, wird von anderen ausgelacht.',
        words: 'Sag: „Kuchen und Bonbons sind nicht verboten. Wir essen sie nur manchmal, Obst, Gemüse und Brot jeden Tag.“ Frage: „Was macht dich bis zur Pause satt?“ Zum Trinken: „Am meisten trinken wir Wasser.“',
        watch: 'Die Bilder des Blattes wechseln je Kopie (zum Beispiel Cupcake, Brokkoli, Limonade): Das Blatt hat zwei Kästen, „Jeden Tag“ und „Nur manchmal“; besprecht danach, dass es auf die Menge ankommt. Bewerte nie die Brotdose eines einzelnen Kindes vor der Klasse und denke an Allergien und Essensregeln von Familien.',
      },
    },
    '1:nutrition-circle': {
      title: 'Der Ernährungskreis',
      objective: 'Die Kinder ordnen Lebensmittel den sieben Feldern des Ernährungskreises zu (Getränke, Gemüse und Obst, Hülsenfrüchte und Nüsse, Getreide und Kartoffeln, Öle und Fette, Milch und Milchprodukte, Fleisch, Fisch und Eier) und sagen, wovon wir viel und wovon wir wenig essen sollen.',
      routine: 'Tag 1: Du legst auf den Boden einen großen Kreis mit sieben Feldern aus Tüchern oder Papier, nummeriert wie auf dem Blatt. Die Kinder legen Verpackungen und Bildkarten ins passende Feld und vergleichen: Welches Feld ist groß, welches klein? Tag 2: Auf dem Blatt schreiben die Kinder zu jedem Lebensmittel die Zahl seines Feldes; danach legt jedes Kind seine Lieblingsmahlzeit in den Kreis.',
      note: {
        mistake: 'Kinder legen Käse und Joghurt zu Fleisch und Eiern, weil sie aus dem Kühlschrank kommen, und Nüsse zum Obst. Die Kartoffel ordnen sie dem Gemüse zu; im Ernährungskreis steht sie bei Getreide. Dass ein großes Feld bedeutet „viel davon essen“, verstehen manche nicht.',
        words: 'Sag: „Je größer das Feld, desto mehr davon essen wir. Am meisten trinken wir Wasser.“ Frage: „Woraus wird Käse gemacht? In welches Feld gehört Milch?“ Zur Kartoffel: „Sie macht satt wie Brot und Nudeln. Darum steht sie im Feld von Getreide und Kartoffeln.“',
        watch: 'Alle Stufen zeigen den Kreis mit sieben nummerierten Feldern: Das leichtere Blatt hat sechs Lebensmittel, das Blatt für alle acht mit Eiern, Öl und Walnüssen, das schwerere fragt zusätzlich, was man am meisten trinkt und wovon man viel oder wenig braucht. Erwähne vegetarische und religiöse Essensregeln wertfrei: Das Feld mit Fleisch kann man auch mit Eiern und Fisch oder Hülsenfrüchten füllen.',
      },
    },
    '1:healthy-habits': {
      title: 'Zähne putzen mit KAI',
      objective: 'Die Kinder putzen ihre Zähne nach der KAI-Reihenfolge (Kauflächen, Außenflächen, Innenflächen), morgens und abends etwa zwei Minuten, und unterscheiden Essen und Trinken, das gut oder schlecht für die Zähne ist.',
      routine: 'Tag 1: Du zeigst an einem großen Gebissmodell oder einem Bild die drei Flächen und putzt mit einer großen Zahnbürste vor: K wie Kauflächen hin und her, A wie Außenflächen in kleinen Kreisen, I wie Innenflächen von Rot nach Weiß. Die Kinder putzen mit dem Finger in der Luft mit und singen dabei. Tag 2: Auf dem Blatt ordnen die Kinder KAI und kreuzen an, was gut für die Zähne ist; danach ordnen sie, was vor, beim und nach dem Putzen kommt.',
      note: {
        mistake: 'Kinder schrubben nur die vorderen Zähne, die sie im Spiegel sehen, und vergessen die Innenflächen. Sie halten die Reihenfolge für egal oder sprechen „KAI“, ohne zu wissen, wofür die Buchstaben stehen. Cola halten manche für harmlos, weil sie flüssig ist und nicht klebt.',
        words: 'Sag: „K wie Kauflächen, A wie Außenflächen, I wie Innenflächen. Erst kauen, dann außen, dann innen.“ Frage: „Welche Zähne siehst du im Spiegel nicht? Die putzen wir auch.“ Zum Essen: „Was klebt lange an den Zähnen?“',
        watch: 'Das leichtere Blatt hat die drei Flächen mit Namen zum Ordnen, das Blatt für alle lässt die Fläche ankreuzen und ordnen, das schwerere verlangt Buchstabe und Zahl und Sätze wie „Man putzt etwa zwei Minuten lang“ (richtig). Putzen in der Schule nur mit eigener Zahnbürste und nach Absprache mit den Eltern.',
      },
    },
    'K:sleep-play': {
      title: 'Bewegung, Schlaf und Freizeit',
      objective: 'Die Kinder ordnen ihr Zubettgehen, unterscheiden Spiele, bei denen sich der ganze Körper bewegt, von ruhigen Beschäftigungen und erklären, warum Schlaf und Bewegung beim Wachsen helfen.',
      routine: 'Tag 1: Ihr macht eine Bewegungspause mit Hüpfen, Balancieren und Tanzen und fühlt danach den Herzschlag. Dann legt ihr euch eine Minute ganz ruhig hin und vergleicht. Im Kreis erzählen die Kinder, was sie abends vor dem Schlafen machen. Tag 2: Die Kinder schneiden die Bilder für das Zubettgehen aus, kleben sie in ihrer Reihenfolge auf und kreisen die Spiele ein, bei denen sich der ganze Körper bewegt.',
      note: {
        mistake: 'Kinder zählen Videospiele zur Bewegung, weil die Spielfigur rennt. Beim Zubettgehen ordnen sie nach ihrem eigenen Abend, der anders sein darf, und meinen dann, ihre Reihenfolge sei falsch.',
        words: 'Sag: „Bewegt sich bei diesem Spiel dein ganzer Körper oder nur deine Finger?“ Zum Schlafen: „Im Schlaf wächst dein Körper und ruht sich aus.“ Bei der Reihenfolge: „Erst baden, dann Schlafanzug, dann ins Bett: So ist es auf dem Blatt. Bei dir kann es anders sein.“',
        watch: 'Die Bilder wechseln je Stufe (zum Beispiel Puzzle, Lesen, Radfahren, Turnen); auf dem schwereren Blatt malen die Kinder sich zusätzlich schlafend. Frage nicht nach Bettzeiten einzelner Kinder vor der Klasse: Familien leben verschieden.',
      },
    },
    // ── Zeit: Tag, Jahr, früher und heute ──────────────────────────────────────────────────────────────────────────
    '1:my-day': {
      title: 'Mein Tag: morgens, mittags, abends',
      objective: 'Die Kinder ordnen die Teile ihres Tages (aufstehen, frühstücken, Schule, nachmittags spielen, schlafen gehen) und sagen, was morgens, mittags, nachmittags und abends geschieht.',
      routine: 'Tag 1: Ihr baut am Whiteboard mit Unser Tag den Tagesstreifen der Klasse aus Bildkarten (Ankommen, Morgenkreis, Pause und so weiter); die Sonne wandert im Lauf des Tages weiter, ein Kind tippt sie an. Dann legt ihr mit großen Bildkarten den Tag eines Kindes von morgens bis abends in eine Reihe auf den Boden. Tag 2: Die Kinder schreiben auf ihrem Blatt die Reihenfolge und kreuzen bei Sätzen an: morgens oder abends?',
      note: {
        mistake: 'Kinder ordnen nach ihrem Lieblingsteil des Tages statt nach der Zeit. „Mittags“ und „nachmittags“ verwechseln sie, und das Abendbrot setzen sie vor die Schule, weil es ein Essen ist wie das Frühstück.',
        words: 'Sag: „Was machst du, gleich nachdem du aufgestanden bist? Und was ganz zum Schluss?“ Frage: „Ist es da hell oder dunkel draußen?“ Zum Streifen: „Die Sonne zeigt, was gerade dran ist.“',
        watch: 'Das leichtere Blatt hat vier Bilder zum Ordnen, das Blatt für alle fünf und Sätze zu morgens und abends, das schwerere lässt die Kinder ihren eigenen Schultag zu vier Tageszeiten malen und beschreiben. Unser Tag zeigt den Tag der Klasse; die Sonne geht nur weiter, wenn ein Mensch sie antippt, nie nach der Uhr.',
      },
    },
    'K:seasons#jahreskreis': {
      title: 'Woche, Monat, Jahr: der Jahreskreis',
      objective: 'Die Kinder legen die vier Jahreszeiten in ihrer Reihenfolge im Kreis, ordnen ihnen typische Bilder zu und wissen, dass auf jede Jahreszeit die nächste folgt und das Jahr wieder von vorn beginnt.',
      routine: 'Tag 1: Ihr legt mit Seilen einen großen Kreis auf den Boden und teilt ihn in vier Teile. Die Kinder legen die zwölf Monatskarten der Reihe nach hinein, legen Bilder zu jeder Jahreszeit dazu (Schlitten, Blüte, Badehose, Kürbis) und stellen sich bei ihrem Geburtstagsmonat auf. Gemeinsam lauft ihr einmal im Kreis durch das Jahr. Tag 2: Die Kinder verbinden auf dem Blatt jedes Bild mit seiner Jahreszeit und zeichnen auf der Jahreszeitenuhr die fehlenden Zeichen ein.',
      note: {
        mistake: 'Kinder halten das Jahr für eine Linie mit Anfang und Ende und wissen nicht, was nach dem Winter kommt. Auf der Jahreszeitenuhr zeichnen sie die Zeichen gegen die Richtung ein. Manche ordnen den Herbst dem Winter zu, weil es kalt wird.',
        words: 'Sag: „Nach dem Winter kommt wieder der Frühling. Das Jahr ist wie ein Kreis.“ Frage: „Welche Jahreszeit kommt nach dem Sommer? Was siehst du dann draußen?“ An der Uhr: „Folge dem Pfeil: Was kommt als Nächstes?“',
        watch: 'Auf der Jahreszeitenuhr steht eine Jahreszeit schon da: Die Kinder müssen von ihr aus in Pfeilrichtung weiterzeichnen. Das Zuordnungsblatt hat auf dem leichteren vier, auf dem Blatt für alle acht und auf dem schwereren zwölf Bilder. Hänge den Jahreskreis der Klasse auf und lass die Kinder jeden Monat den Zeiger weiterstellen.',
      },
    },
    '1:festivals-of-the-year': {
      title: 'Feste im Jahreslauf',
      objective: 'Die Kinder erkennen Feste des Schuljahres (Erntedank, Sankt Martin, Nikolaus, Weihnachten, Fasching, Ostern), ordnen sie in ihre Reihenfolge ab den Sommerferien und erzählen von einem Fest ihrer Familie.',
      routine: 'Tag 1: Ihr hängt eine Wäscheleine quer durch die Klasse, das Schuljahr beginnt links mit den Sommerferien. Die Kinder hängen Bilder der Feste in der richtigen Reihenfolge auf und erzählen, was sie an diesem Fest machen. Fragt dabei auch nach Festen anderer Religionen und Kulturen, die Kinder der Klasse feiern, und hängt sie an ihre Stelle. Tag 2: Die Kinder ordnen auf dem Blatt die Feste und malen ein Fest ihrer Familie.',
      note: {
        mistake: 'Kinder ordnen Weihnachten an den Anfang, weil das Kalenderjahr im Januar beginnt, das Schuljahr aber nach den Sommerferien. Nikolaus und Weihnachten halten sie für denselben Tag. Ein Kind, dessen Familie andere Feste feiert, fühlt sich ausgeschlossen.',
        words: 'Sag: „Unser Schuljahr beginnt nach den Sommerferien. Welches Fest kommt dann zuerst?“ Frage: „Was feiert deine Familie, und wann im Jahr ist das?“ Zum Nikolaus: „Der Nikolaustag ist am 6. Dezember, Weihnachten kommt danach.“',
        watch: 'Das leichtere Blatt verbindet vier Feste mit Bildern, das Blatt für alle ordnet fünf, das schwerere sechs und fragt nach dem Geburtstagsmonat. Die Reihenfolge auf dem Blatt beginnt mit Erntedank. Das Familienfest darf jedes Fest sein, auch ein Geburtstag; kein Kind muss über Religion sprechen.',
      },
    },
    '1:my-timeline': {
      title: 'Meine Zeitleiste: von der Geburt bis heute',
      objective: 'Die Kinder ordnen die Abschnitte eines Lebens (Baby, Kindergartenkind, Schulkind, Erwachsener, alter Mensch) auf einer Zeitleiste und zeigen ihr eigenes Leben vom Baby bis heute.',
      routine: 'Tag 1: Die Kinder bringen, wenn die Familie mag, ein Babyfoto oder einen kleinen Gegenstand aus der Babyzeit mit (Söckchen, Schnuller). Ihr ratet, welches Foto zu wem gehört, und spannt ein Seil als Zeitleiste quer durch die Klasse: links die Geburt, rechts heute. Jedes Kind hängt eine Karte mit seinem Alter beim Laufenlernen, im Kindergarten und heute auf. Tag 2: Die Kinder ordnen auf dem Blatt die Lebensabschnitte und malen sich als Baby und heute.',
      note: {
        mistake: 'Kinder ordnen nach Körpergröße statt nach Alter oder setzen den Erwachsenen ans Ende, ohne den alten Menschen zu kennen. Manche denken, die Zeitleiste müsse für alle gleich lang sein.',
        words: 'Sag: „Auf der Zeitleiste steht links, was früher war, rechts, was später kommt.“ Frage: „Was konntest du als Baby noch nicht? Was kannst du heute?“',
        watch: 'Das leichtere Blatt hat vier Lebensabschnitte, das Blatt für alle fünf mit dem alten Menschen und fragt, welches Bild heute passt; auf dem schwereren malt das Kind sich viermal und schreibt sein Alter dazu. Nicht jede Familie hat Babyfotos, manche Kinder sind in einer Pflegefamilie oder adoptiert: Fotos sind freiwillig, ein gemaltes Bild ist genauso gut.',
      },
    },
    '1:school-play-long-ago': {
      title: 'Spielzeug früher und heute',
      objective: 'Die Kinder vergleichen Spielzeug und Schule früher und heute (Reifen und Stock, Feder und Tinte, eine Schule mit einem Klassenzimmer, Computer und Tablet) und befragen ältere Menschen, womit sie als Kinder gespielt haben.',
      routine: 'Tag 1: Ihr bittet Großeltern oder ältere Nachbarn um ein altes Spielzeug oder ein Foto aus ihrer Kindheit. Ihr stellt eine kleine Ausstellung auf: Kreisel, Murmeln, Springseil, Holzpuppe neben heutigem Spielzeug. Die Kinder probieren die alten Spiele aus, zum Beispiel Reifen treiben oder Himmel und Hölle. Tag 2: Auf dem Blatt kreisen die Kinder bei jedem Bild und Satz ein: früher oder heute?',
      note: {
        mistake: 'Kinder halten „früher“ für die Zeit der Ritter und Dinosaurier und werfen alles Alte zusammen. Manche meinen, früher hätten Kinder gar nicht gespielt. Spielzeug, das es heute noch gibt (Murmeln, Seilspringen), ordnen sie nur „früher“ zu.',
        words: 'Sag: „Früher heißt hier: als eure Großeltern Kinder waren.“ Frage: „Gibt es das heute noch? Was war damals anders?“ Zur Befragung: „Frag deine Oma oder deinen Opa: Womit hast du gespielt, als du so alt warst wie ich?“',
        watch: 'Das leichtere Blatt hat nur Bilder mit früher oder heute, das Blatt für alle Bilder und Sätze, das schwerere lässt die Kinder zusätzlich schreiben, in welche Schule sie gehen möchten und warum. Manche Kinder haben keine Großeltern in der Nähe: Ein älterer Mensch aus der Schule oder ein Bilderbuch geht auch.',
      },
    },
    '1:fact-or-fiction': {
      title: 'Wahr oder erfunden? Sachbuch und Märchen',
      objective: 'Die Kinder unterscheiden Sätze über Dinge, die es wirklich gibt oder gab, von erfundenen Sätzen, wie sie im Märchen stehen, und wissen, dass ein Sachbuch über echte Dinge informiert.',
      routine: 'Tag 1: Du legst ein Sachbuch über Burgen oder Tiere und ein Märchenbuch nebeneinander. Du liest aus beiden je zwei Sätze vor, die Kinder halten eine grüne Karte für „gibt es wirklich“ oder eine rote für „ist erfunden“ hoch. Gemeinsam sammelt ihr, woran man ein Sachbuch erkennt (Fotos, Erklärungen, Inhaltsverzeichnis). Tag 2: Die Kinder kreuzen auf dem Blatt jeden Satz an und malen ein Märchentier oder eine Burg.',
      note: {
        mistake: 'Kinder halten alles, was alt ist, für erfunden („Ritter gibt es nicht“). Umgekehrt glauben sie, ein Drache sei echt, weil sie ihn in einem Buch gesehen haben. Sätze in der Vergangenheit verwirren sie, obwohl es Ritter wirklich gab.',
        words: 'Sag: „Ritter gab es wirklich, vor langer Zeit. Einen Drachen gab es nie.“ Frage: „Kann das in echt passieren? Hast du das schon einmal gesehen, oder kann es nur im Märchen sein?“',
        watch: 'Das leichtere Blatt hat Sätze über Tiere, das Blatt für alle Sätze über Burgen, Ritter, Könige und Märchen, das schwerere mischt beides; auf dem schwereren schreiben die Kinder selbst einen erfundenen und einen wahren Satz. Höre bei den eigenen Sätzen genau hin: Ein Satz wie „Mein Hund kann sprechen“ ist erfunden, auch wenn das Kind es gern hätte.',
      },
    },
    // ── Frühling: Frühblüher und Samen ─────────────────────────────────────────────────────────────────────────────
    '1:spring-flowers': {
      title: 'Frühblüher erkennen',
      objective: 'Die Kinder erkennen Schneeglöckchen, Krokus, Osterglocke und Tulpe, benennen die Teile einer Zwiebelpflanze und erklären, dass die Zwiebel Nahrung speichert und die Blume darum so früh blühen kann.',
      routine: 'Tag 1: Ihr sucht auf dem Schulhof oder in einem Park Frühblüher, ohne sie zu pflücken. Danach schneidest du vor den Augen der Klasse eine Küchenzwiebel und eine Tulpenzwiebel aus dem Gartenmarkt der Länge nach auf: Die Kinder sehen die Schichten und darin die kleine Pflanze. Ihr setzt Zwiebeln in einen Topf und stellt ihn ans Fenster. Tag 2: Die Kinder verbinden auf dem Blatt Blume und Namen und beschriften die Zwiebelpflanze.',
      note: {
        mistake: 'Kinder verwechseln Krokus und Tulpe oder nennen jede gelbe Blume Osterglocke. Die Zwiebel halten sie für eine Frucht oder für die Wurzel; die Wurzeln sind aber die feinen Fäden unten an der Zwiebel.',
        words: 'Sag: „In der Zwiebel ist Nahrung für die Pflanze gespeichert. Darum kann sie blühen, wenn es draußen noch kalt ist.“ Frage: „Wo sind die Wurzeln? Was ist die Zwiebel?“ Zum Erkennen: „Das Schneeglöckchen ist weiß und hängt wie eine Glocke.“',
        watch: 'Das leichtere Blatt verbindet vier Blumen mit ihren Namen, das Blatt für alle beschriftet zusätzlich die Zwiebelpflanze, das schwerere lässt die Namen schreiben und fragt, warum diese Blumen so früh blühen. Zwiebeln von Tulpen und Osterglocken sind giftig: Die Kinder fassen sie nur mit Handschuhen an oder waschen danach die Hände, und niemand nimmt sie in den Mund. Schneeglöckchen am Standort stehen lassen.',
      },
    },
    '1:plant-parts': {
      title: 'Die Teile einer Pflanze',
      objective: 'Die Kinder benennen Wurzel, Stängel, Blatt und Blüte, dazu Frucht und Samen, und sagen, wozu jeder Teil der Pflanze da ist.',
      routine: 'Tag 1: Jedes Paar bekommt eine ganze Pflanze mit Wurzeln (zum Beispiel ein Gänseblümchen mit Erde oder eine Topfkräuterpflanze, die ihr danach wieder einpflanzt). Mit der Lupe suchen die Kinder Wurzel, Stängel, Blätter und Blüte; du stellst einen weißen Blumenstängel in gefärbtes Wasser, damit die Klasse am nächsten Tag sieht, wie das Wasser nach oben steigt. Tag 2: Ihr schaut euch die gefärbte Blüte an, dann beschriften die Kinder die Pflanze auf dem Blatt.',
      note: {
        mistake: 'Kinder nennen den Stängel „Stamm“ und denken, die Pflanze trinke durch die Blätter. Frucht und Samen verwechseln sie oder halten den Samen für eine kleine Blüte.',
        words: 'Sag: „Die Wurzel holt Wasser aus der Erde und hält die Pflanze fest. Der Stängel bringt das Wasser nach oben.“ Frage: „Wo steckt der Samen, aus dem eine neue Pflanze wird?“ Am gefärbten Stängel: „Wie ist die Farbe in die Blüte gekommen?“',
        watch: 'Das leichtere Blatt hat vier Wörter im Kasten, das Blatt für alle sechs mit Frucht und Samen, auf dem schwereren schreiben die Kinder die Namen ohne Wörterkasten. Achte darauf, dass die Kinder der Linie von der Zahl bis zur Pflanze folgen und nicht nach der Lage raten.',
      },
    },
    'K:seed-journal': {
      title: 'Bohnen keimen lassen und beobachten',
      objective: 'Die Kinder lassen Bohnen keimen, beobachten über zwei Wochen, wie Wurzel, Spross und Blätter wachsen, und halten in einem Bohnen-Tagebuch fest, was sich ändert.',
      routine: 'Tag 1: Jedes Kind legt eine Feuerbohne an den Rand eines Glases mit feuchtem Küchenpapier, sodass es die Bohne von außen sieht; die Gläser stehen hell, aber nicht in der prallen Sonne. Ihr klebt einen Namen und das Datum auf. Tag 2 (nach einigen Tagen): Die Kinder messen und malen die erste Wurzel und tragen sie ins Tagebuch ein. Tag 3 (nach etwa zwei Wochen): Ihr vergleicht die Pflanzen, zählt die Blätter und sprecht darüber, warum manche Bohnen nicht gekeimt sind.',
      note: {
        mistake: 'Kinder gießen zu viel, bis die Bohne schimmelt, oder vergessen das Papier, bis es trocken ist. Beim Malen zeichnen sie eine fertige Pflanze, die sie erwarten, statt der, die sie sehen. Manche sind traurig, wenn ihre Bohne nicht keimt, und halten das für ihren Fehler.',
        words: 'Sag: „Male genau das, was du heute siehst, auch wenn es nur eine kleine Wurzel ist.“ Frage: „Was ist zuerst gewachsen: die Wurzel oder der grüne Spross? Ist es größer als beim letzten Mal?“ Wenn eine Bohne nicht keimt: „Nicht jeder Samen keimt. Das gehört zum Versuch.“',
        watch: 'Das leichtere Tagebuch lässt nur Tag und Bild eintragen, das Blatt für alle zusätzlich „größer oder gleich“, das schwerere am Ende die Zahl der Blätter. Rohe Bohnen sind giftig: Kinder dürfen sie nicht essen, nach dem Hantieren Hände waschen. Halte ein paar Ersatzbohnen bereit, damit jedes Kind etwas beobachten kann.',
      },
    },
    'K:plant-needs': {
      title: 'Säen und pflegen: Was Pflanzen zum Wachsen brauchen',
      objective: 'Die Kinder säen Kresse in drei Töpfe, verändern nur eine Bedingung (kein Licht, kein Wasser, beides) und erkennen nach einer Woche, dass Pflanzen Licht und Wasser zum Wachsen brauchen.',
      routine: 'Tag 1: Ihr sät Kresse auf feuchte Watte in drei Schalen: Topf A kommt in einen dunklen Schrank und wird gegossen, Topf B steht am Fenster und wird nicht gegossen, Topf C steht am Fenster und wird gegossen. Jedes Kind kreuzt seine Vermutung an. Tag 2 (nach einer Woche): Ihr holt Topf A aus dem Schrank und vergleicht alle drei: gelb, lang und dünn, welk und vertrocknet, grün und kräftig. Die Kinder verbinden auf dem Blatt jeden Topf mit dem Ergebnis.',
      note: {
        mistake: 'Kinder ändern mehr als eine Sache, zum Beispiel stellen sie Topf A dunkel und gießen ihn nicht. Die Kresse aus dem Schrank halten sie für „gut gewachsen“, weil sie lang ist; sie ist aber gelb und dünn, weil ihr das Licht fehlt. Manche Vermutungen werden nachträglich „verbessert“.',
        words: 'Sag: „Wir ändern immer nur eine Sache. Sonst wissen wir nicht, was gefehlt hat.“ Frage: „Ist lang und gelb gesund? Welche Kresse würdest du essen?“ Zur Vermutung: „Deine Vermutung darf falsch sein. Forscher prüfen ihre Vermutung.“',
        watch: 'Das leichtere Blatt fragt nach der Vermutung und dem Ergebnis, das Blatt für alle lässt bei jedem Topf Licht und Wasser ankreuzen, das schwerere ist ein Versuchsprotokoll mit Tag 1, Tag 4 und Tag 7. Das Bildblatt „Was Pflanzen zum Wachsen brauchen“ übt dasselbe an Bildern. Die gesunde Kresse darf die Klasse am Ende auf Brot essen.',
      },
    },
    // ── Tiere um uns: Haustiere und Bauernhof ──────────────────────────────────────────────────────────────────────
    '1:pet-care': {
      title: 'Haustiere richtig pflegen',
      objective: 'Die Kinder sagen, was Hund, Katze, Kaninchen und Goldfisch zum Leben brauchen, wie oft etwas erledigt werden muss (jeden Tag oder einmal in der Woche), und führen eine Woche lang einen Pflegeplan.',
      routine: 'Tag 1: Ihr bekommt Besuch von einem ruhigen Haustier einer Familie oder schaut einen Kaninchenstall mit Heu, Wassernapf und Unterschlupf an, den du aufbaust. Die Kinder sammeln: Was braucht das Tier jeden Tag, was einmal in der Woche? Tag 2: Auf dem Blatt kreuzen die Kinder an, wie oft eine Aufgabe nötig ist, und legen einen Pflegeplan an, den sie eine Woche lang für ein Tier zu Hause oder ein gedachtes Tier abhaken.',
      note: {
        mistake: 'Kinder denken, ein Kaninchen lebe gern allein in einem kleinen Käfig und fresse vor allem Karotten. Einen Goldfisch halten sie für ein Spielzeug im Glas. Die Pflege sehen sie als Aufgabe der Eltern.',
        words: 'Sag: „Ein Tier ist kein Spielzeug. Es braucht jeden Tag frisches Wasser, Futter und jemanden, der nachsieht, ob es ihm gut geht.“ Frage: „Was muss man jeden Tag machen, was einmal in der Woche?“ Zum Kaninchen: „Kaninchen leben nicht gern allein. Sie fressen vor allem Heu.“',
        watch: 'Das leichtere Blatt verbindet vier Tiere mit ihrem Bedarf, das Blatt für alle hat einen Wochenplan für ein Tier, auf dem schwereren schreibt das Kind seinen eigenen Pflegeplan. Kinder ohne Haustier wählen ein Tier, das sie gern hätten. Ein Tierbesuch nur nach Absprache mit Schulleitung und Eltern und mit Blick auf Allergien und Angst vor Tieren.',
      },
    },
    '1:dog-cat-body-language': {
      title: 'Hund und Katze verstehen',
      objective: 'Die Kinder lesen an der Körpersprache von Hund und Katze, ob das Tier sich freut, warnt oder Angst hat, und wissen, wie sie sich einem fremden Tier gegenüber sicher verhalten.',
      routine: 'Tag 1: Ihr spielt Körpersprache: Ein Kind ist ein Hund oder eine Katze und zeigt mit Händen als Ohren und einem Arm als Schwanz ein Gefühl (wedeln, Schwanz einziehen, Ohren anlegen); die anderen raten. Dann übt ihr: Fremden Hund nur nach Fragen streicheln, ruhig stehen bleiben wie ein Baum, wenn ein Hund herläuft, nicht wegrennen. Tag 2: Die Kinder kreuzen auf dem Blatt an, was das Tier zeigt, und prüfen die Sätze zum richtigen Verhalten.',
      note: {
        mistake: 'Kinder halten ein Knurren oder das Fauchen einer Katze für ein Spiel. Sie laufen auf fremde Hunde zu, umarmen sie oder stören sie beim Fressen. Wenn ein Hund auf sie zurennt, laufen sie schreiend weg.',
        words: 'Sag: „Ich frage immer zuerst den Besitzer, bevor ich einen fremden Hund streichle.“ Frage: „Was zeigt die Katze, wenn sie faucht? Was zeigt der Hund, wenn er knurrt?“ Bei Gefahr: „Bleib still stehen wie ein Baum, schau den Hund nicht an und warte.“',
        watch: 'Das leichtere Blatt hat drei Hunde-Sätze und Verhaltenssätze, das Blatt für alle sechs Sätze zu Hund und Katze, das schwerere fragt zusätzlich, was das Kind tut, wenn ein fremder Hund auf es zurennt. Kinder mit Angst vor Hunden nicht drängen; sie lernen hier gerade, wie sie sich sicher fühlen können.',
      },
    },
    'K:animal-babies': {
      title: 'Tiere auf dem Bauernhof und ihre Kinder',
      objective: 'Die Kinder ordnen Bauernhoftieren ihre Tierkinder zu (Kuh und Kalb, Pferd und Fohlen, Schaf und Lamm, Huhn und Küken) und beschreiben, worin Tierkinder ihren Eltern gleichen und worin nicht.',
      routine: 'Tag 1: Ihr besucht einen Bauernhof oder Kinderbauernhof, oder du zeigst Fotos und kurze Filme. Die Kinder sammeln die Namen der Tierkinder auf Wortkarten und spielen Tiermemory: Ein Kind ahmt die Mutter nach, ein anderes das passende Kind. Tag 2: Auf dem Blatt verbinden die Kinder jedes erwachsene Tier mit seinem Tierkind und sagen bei einem Paar, was gleich und was anders ist.',
      note: {
        mistake: 'Kinder nennen alle Tierkinder „Baby“ oder sagen „Kuh-Baby“. Die Raupe ordnen sie nicht dem Schmetterling zu, weil sie ihm nicht ähnlich sieht. Fohlen und Kalb verwechseln sie.',
        words: 'Sag: „Das Kind der Kuh heißt Kalb, das Kind des Pferdes Fohlen.“ Frage: „Was hat das Fohlen schon wie seine Mutter, und was ist anders?“ Zur Raupe: „Aus der Raupe wird ein Schmetterling. Sie sieht ganz anders aus als ihre Eltern.“',
        watch: 'Das leichtere Blatt hat vier Paare, das Blatt für alle fünf mit Huhn und Küken. Die Raupe ist ein Sonderfall: Sie sieht dem Schmetterling nicht ähnlich und gehört trotzdem dazu. Beim Hofbesuch Hände waschen und die Hofregeln beachten.',
      },
    },
    '1:animal-products': {
      title: 'Was uns die Tiere geben',
      objective: 'Die Kinder ordnen zu, was uns die Tiere geben (Milch, Butter und Joghurt von der Kuh, Eier vom Huhn, Wolle vom Schaf, Honig von der Biene, Schinken vom Schwein), und legen eine Kette vom Tier auf den Teller.',
      routine: 'Tag 1: Du bringst Milch, Butter, Käse, ein Ei, Honig und ein Wollknäuel mit. Die Kinder raten, von welchem Tier es kommt, und legen die Dinge zu Tierbildern. Ihr schüttelt Sahne in einem gut verschlossenen Glas, bis Butter entsteht, und probiert sie auf Brot. Tag 2: Auf dem Blatt kreuzen die Kinder an, von welchem Tier es kommt, und ordnen, wie aus Gras über Kuh und Milch der Käse wird.',
      note: {
        mistake: 'Kinder meinen, Milch komme aus dem Supermarkt oder Eier von jedem Vogel im Garten. Butter und Käse kennen sie nicht als Milchprodukte. Manche denken, Wolle wachse an Pflanzen wie Baumwolle.',
        words: 'Sag: „Butter, Käse und Joghurt werden aus Milch gemacht. Die Milch kommt von der Kuh.“ Frage: „Was frisst die Kuh, damit sie Milch geben kann?“ Bei der Kette: „Was kommt zuerst: die Blume, die Biene oder der Honig?“',
        watch: 'Das leichtere Blatt verbindet vier Tiere mit ihren Gaben, das Blatt für alle hat sechs Lebensmittel und die Frage nach der Wolle, auf dem schwereren ordnen die Kinder zwei Ketten vom Futter des Tieres bis zum Lebensmittel. Denke an vegane, vegetarische und religiöse Essensregeln: Die Butter ist ein Angebot, niemand muss probieren; bei Milchallergie gibt es Brot ohne Butter.',
      },
    },
  },
};
