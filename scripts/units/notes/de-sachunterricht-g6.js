'use strict';
/**
 * Lehrerhinweise, G6 (2026-12-21): die neuen deutschen Stunden für die letzten offenen Lehrplanzeilen, 21 Stunden
 * Sachunterricht Klasse 1-3, eine Deutschstunde Klasse 2 (G2-412), eine Stunde der Logik-Werkstatt Klasse 3 (G3-210)
 * und eine Vorschulstunde (K-183). Liste: lcs-stage-d/stage-f/vorschule-de/g6/notes/lessons-g6.json. Geschrieben aus
 * dem, was die deutschen Blätter jeder Stufe drucken. Anrede: du. `node scripts/units/notes/apply.js` führt die Datei
 * in points/de.json zusammen.
 */
module.exports = {
  loc: 'de',
  points: {
    // ---------------------------------------------------------------- Deutsch Klasse 2: de2-buecher-und-maerchen
    '2:describe-a-character#eine-figur': {
      title: 'Eine Figur: Aussehen und Eigenschaften',
      objective: 'Die Kinder lesen eine kurze Geschichte, trennen Sätze zum Aussehen einer Figur von Sätzen zu ihren Eigenschaften und belegen eine Eigenschaft mit dem passenden Satz aus dem Text.',
      routine: 'Figur raten im Stuhlkreis: Du beschreibst eine Märchenfigur erst nur nach dem Aussehen („Sie trägt eine rote Kappe und einen Korb.“), dann nach dem, was sie tut. An der Tafel hängen zwei Plakate: „So sieht sie aus“ und „So ist sie“. Zu Rotkäppchen und zum Wolf legen die Kinder Karten und zu jeder Eigenschaft eine Tat: „Der Wolf ist listig: Er verkleidet sich als Großmutter.“',
      note: {
        mistake: 'Die Kinder halten „Emma ist groß“ für eine Eigenschaft, weil es mit „ist“ gebaut ist. Als Beweis wählen sie einen Aussehen-Satz („Noah hat kurze, schwarze Haare“) statt einer Tat. „Ausdauernd“ ist für viele ein neues Wort.',
        words: 'Frag: „Kann man das sehen, wenn die Figur still dasteht? Dann ist es Aussehen.“ „Woran merkst du, dass sie so ist? Was tut sie?“ Erklär: „Ausdauernd heißt: Sie gibt nicht auf, auch wenn es schwer ist.“ Lass Aussehen und Taten in zwei Farben unterstreichen.',
        watch: 'Das leichtere Blatt hat „Emma spielt Fußball“ und vier Sätze: Aussehen oder Eigenschaft. Das Blatt für alle hat Fritz, den Igel, oder Lotta und den Drachen, drei Sätze zum Sortieren und den Satz, der eine Eigenschaft zeigt. Das schwerere Blatt lässt zwei Eigenschaften belegen (etwa mutig, hilfsbereit) und einen Steckbrief zu einer Figur aus dem eigenen Buch oder einer Kinderserie schreiben.',
      },
    },

    // ---------------------------------------------------------------- Klasse 1: su1-zeit-tag-jahr-frueher-heute
    '1:weather-through-the-seasons#wetter-im-jahreslauf': {
      title: 'Wetter im Jahreslauf',
      objective: 'Die Kinder ordnen typisches Wetter den vier Jahreszeiten zu, zählen im Wetterkalender mit Bildsymbolen und vergleichen, wann die Sonne am meisten schien oder es am häufigsten regnete.',
      routine: 'Vier Jahreszeiten-Reifen: Auf dem Boden liegen vier Reifen mit den Schildern Frühling, Sommer, Herbst und Winter. Die Kinder legen Dinge und Bildkarten hinein: Handschuhe, Badehose, ein buntes Blatt, eine Schneeflocke aus Papier, ein Gänseblümchen, einen Schal. Dann schaut ein Wetterkind aus dem Fenster und klebt das heutige Symbol in den Klassen-Wetterkalender. Zum Schluss zählt ihr: Wie oft gab es diese Woche Sonne?',
      note: {
        mistake: 'Die Kinder ordnen nach einem Wort statt nach dem ganzen Satz: „kühl“ heißt für sie Winter, „Regen“ Herbst. Beim Zählen tippen sie in die falsche Reihe. Bei „mehr als“ nennen sie nur eine der beiden Zahlen. Am Thermometer meinen manche, die lange Säule heiße kalt.',
        words: 'Sag: „Lies beide Sätze. Welche Jahreszeit passt zu allem, was da steht?“ Bei „kühl und neblig“: „Und die bunten Blätter? Wann werden sie bunt?“ Beim Zählen: „Finger auf die Reihe Frühling. Zähl nur die Regenbilder.“ Bei „mehr als“: „Zähl beide Reihen. Leg die Bilder paarweise nebeneinander: Wie viele bleiben übrig?“ Am Thermometer: „Je wärmer es ist, desto höher steigt die rote Säule.“ Lies Kindern, die noch nicht lesen, die Sätze vor.',
        watch: 'Das leichtere Blatt hat vier Wettersätze zur Jahreszeit und eine Zählfrage im Wetterkalender (etwa: Wie viele Regentage im Frühling?). Das Blatt für alle fragt dazu, wann die Sonne am meisten schien oder es am meisten regnete, und welches Thermometer zum Winter oder Sommer passt. Das schwerere Blatt vergleicht zwei Jahreszeiten (Wie viele Regentage mehr?) und lässt das Wetter der Lieblingsjahreszeit malen.',
      },
    },

    // ---------------------------------------------------------------- Klasse 1: de1-su-hoeren-und-schall
    '1:sounds-from-moving-air#toene-aus-luft': {
      title: 'Töne aus Luft: blasen, pfeifen, quietschen',
      objective: 'Die Kinder erzeugen Töne mit bewegter Luft, trennen Instrumente zum Blasen von solchen zum Schlagen oder Zupfen und finden heraus: Die Flasche mit viel Wasser und der kurze Strohhalm klingen am höchsten.',
      routine: 'Die Luft-Werkstatt: Drei gleiche Glasflaschen mit wenig, etwas und viel gefärbtem Wasser stehen fest auf dem Tisch. Die Kinder pusten über den Flaschenhals und hören. Jedes Kind bekommt einen Strohhalm, du schneidest das Ende spitz zu, das Kind drückt es flach und pustet. Dann kürzt du ihn: Wie klingt er jetzt? Zum Schluss quietscht ein Luftballon. Jedes Kind pustet nur in seinen Halm und über seine Flasche; Scherben räumst nur du weg.',
      note: {
        mistake: 'Die Kinder meinen, die volle Flasche klinge tief, weil sie schwer ist, und der lange Strohhalm pfeife höher, weil er größer ist. Beim Sortieren gehen sie nach der Form des Instruments statt danach, wie der Ton entsteht. „Am höchsten“ und „am tiefsten“ überlesen sie.',
        words: 'Frag: „Was machst du mit dem Instrument? Blasen, schlagen oder zupfen?“ Lass die Kinder die Hand vor den Mund halten: „Spürst du die Luft? Sie macht den Ton.“ An den Flaschen: „Viel Wasser, wenig Luft: hoher Ton.“ Beim Strohhalm: „Kurz pfeift hoch, lang pfeift tief.“',
        watch: 'Das leichtere Blatt hat fünf Instrumente (mit Luft oder schlagen, zupfen) und eine Flaschenfrage. Das Blatt für alle hat vier Instrumente, etwa die Trillerpfeife, und fragt nach Flaschen und Strohhalmen. Das schwerere Blatt hat nur die Flaschen- und die Strohhalmfrage, dazu drei Sätze richtig oder falsch (etwa zum quietschenden Luftballon), und lässt ein Instrument malen, das mit Luft klingt. Mach den Versuch vor dem Blatt und lies die Sätze vor.',
      },
    },

    // ---------------------------------------------------------------- Klasse 2: su2-feuer-notruf-berufe
    '2:remove-accident-sources#stolperfallen-check': {
      title: 'Stolperfallen-Check: Unfallquellen beseitigen',
      objective: 'Die Kinder finden Stolperfallen und andere Unfallquellen in Klassenzimmer und Wohnung, sagen, wie man sie beseitigt, und unterscheiden, was sie selbst tun und wofür sie einen Erwachsenen holen.',
      routine: 'Der Detektiv-Rundgang: Vor der Stunde baust du fünf Fallen auf: ein Ranzen in der Tür, ein Springseil quer im Gang, eine offene Schublade, eine hochstehende Teppichecke, ein Stuhl mitten im Weg. Die Kinder gehen langsam herum, zeigen die Fallen und räumen sie weg. Dann zeigst du Bildkarten: Scherben, eine kaputte Steckdose, ein wackelndes Regal. Hier fasst niemand an: Strom und Glasscherben sind immer Sache eines Erwachsenen.',
      note: {
        mistake: 'Die Kinder wollen alles selbst richten, auch Scherben oder das wackelnde Regal, weil sie helfen möchten. Andere kreuzen die Jacke an der Garderobe an, weil sie zu Hause oft herumliegt. Beim Kabel quer über dem Weg wollen manche einfach am Kabel ziehen.',
        words: 'Frag bei jeder Falle: „Kann ich das ohne Gefahr selbst wegräumen?“ Sag: „Scherben, Strom und Messer fasse ich nicht an. Ich hole einen Erwachsenen.“ „Was an seinem Platz ist, ist keine Falle.“ Lob, wenn ein Kind einen Erwachsenen holt: Das ist klug.',
        watch: 'Das leichtere Blatt verbindet vier Fallen mit dem, was man tut (etwa zuschieben, aufrollen, an den Haken hängen), und lässt alle Unfallquellen ankreuzen. Das Blatt für alle fragt bei vier Fällen: „Das mache ich“ oder „Ich hole einen Erwachsenen“ (etwa kaputte Lampe, wackelndes Regal, Scherben). Das schwerere Blatt hat vier Dinge zum Ankreuzen, vier Fälle, darunter eine kaputte Steckdose, und den Check zu Hause; sag den Eltern vorher Bescheid.',
      },
    },

    // ---------------------------------------------------------------- Klasse 2: su2-wiese-und-hecke
    '2:meadow-and-hedge-adaptations#angepasst': {
      title: 'Angepasst: Tiere und Pflanzen in Wiese und Hecke',
      objective: 'Die Kinder ordnen Tieren und Pflanzen von Wiese und Hecke ein Körpermerkmal zu und erklären, wie es ihnen dort hilft: graben, springen, Nektar saugen, Blütenstaub sammeln, klettern, Samen verbreiten.',
      routine: 'Unterrichtsgang an Wiese oder Hecke: Die Kinder suchen mit Becherlupen Tiere und Pflanzen, schauen ein Merkmal genau an und sagen, wozu es hilft: die Klette am Pulli, die Pusteblume, die Stacheln der Heckenrose. Tiere werden nur kurz beobachtet und zurückgesetzt, niemand nimmt etwas in den Mund, alle bleiben in Sichtweite und waschen danach die Hände. Ohne Wiese bringst du Klette, Pusteblume und Efeuzweig mit.',
      note: {
        mistake: 'Die Kinder nennen das Merkmal, aber nicht, wozu es hilft: „Der Grashüpfer hat lange Beine.“ Bei Igel und Klette geben manche der Klette die Stacheln, weil ihre Früchte stachelig aussehen, und dem Igel die Haken. Viele glauben, nur Tiere seien angepasst, Pflanzen nicht.',
        words: 'Frag immer: „Wozu hilft ihm das, gerade auf der Wiese oder in der Hecke?“ Gib den Satz vor: „Der … hat …, damit er …“ Zeig an der Klette am Ärmel: „So nimmt ein Tier die Frucht mit, und die Pflanze kommt weiter.“',
        watch: 'Das leichtere Blatt verbindet fünf Tiere und Pflanzen mit ihrem Merkmal (etwa Schmetterling und Rollrüssel, Efeu und Haftwurzeln) und lässt ein Tier malen mit dem, was ihm hilft. Das Blatt für alle hat vier Paare und fragt: „Wozu hilft das?“ Das schwerere Blatt hat zwei Wozu-Fragen und lässt zu einem Tier oder einer Pflanze schreiben: „Der Igel hat Stacheln. Sie schützen ihn vor dem Fuchs.“',
      },
    },

    // ---------------------------------------------------------------- Klasse 2: de2-su-gesund-bleiben
    '2:my-free-time-week#meine-freizeitwoche': {
      title: 'Meine Freizeitwoche: Was mache ich am Nachmittag?',
      objective: 'Die Kinder ordnen Freizeitbeschäftigungen nach Bildschirm, Bewegung und ruhigem Spiel, werten eine Freizeitwoche in einer Tabelle aus und wählen den Tipp, der die Woche abwechslungsreicher macht.',
      routine: 'Die Freizeit-Ecken: In drei Ecken hängen Schilder: Bildschirm, Bewegung, ruhig spielen. Du nennst Tätigkeiten (Fußball spielen, Puzzle legen, fernsehen, auf Bäume klettern, basteln, am Tablet spielen), und die Kinder laufen in die passende Ecke. Dann zeigst du an der Tafel eine Woche mit fünf Nachmittagen, vier davon am Bildschirm, und fragst: „Was fehlt hier?“ Kein Kind muss seine eigene Woche vorstellen.',
      note: {
        mistake: 'Die Kinder halten den Bildschirm für verboten und wollen ihn ganz streichen; manche verschweigen ihr Tablet. Andere ordnen ein Fußballspiel am Tablet zur Bewegung. Beim Tipp nehmen sie den mit der Lieblingssache statt den, der das Fehlende bringt.',
        words: 'Sag: „Keine Freizeit ist schlecht. Gut ist eine gemischte Woche.“ Frag: „Bewegst du dich dabei, ist es ruhig, oder schaust du auf einen Bildschirm?“ Beim Tipp: „Was fehlt in der Woche? Welcher Tipp bringt genau das?“ Bewerte keine Familie.',
        watch: 'Das leichtere Blatt ordnet vier Tätigkeiten und lässt in Pauls oder Ellas Woche zählen, wie oft das Kind am Bildschirm war. Das Blatt für alle fragt dazu in Mias oder Pauls Woche, was fehlt und welcher Tipp sie abwechslungsreicher macht. Das schwerere Blatt hat dieselben Fragen und lässt schreiben, was das Kind gern am Nachmittag macht und was es nächste Woche Neues ausprobiert.',
      },
    },

    // ---------------------------------------------------------------- Klasse 2: de2-su-frueher-heute-morgen
    '2:history-brings-visitors#denkmal-fest-und-jubilaeum': {
      title: 'Denkmal, Fest und Jubiläum: Warum kommen Besucher?',
      objective: 'Die Kinder unterscheiden Baudenkmal, Fest wie früher, Ausstellung, Jubiläum und Gedenktag und erklären, warum sie Besucher in den Ort bringen und Menschen im Ort dadurch Arbeit haben.',
      routine: 'Unser Ort im Prospekt: Du bringst Prospekte der Gemeinde, Fotos und Plakate mit: die Kirche, eine Burg oder Mühle, das Stadtfest, das Heimatmuseum. Gruppen sortieren sie auf ein Lernplakat: Baudenkmal, Fest wie früher, Ausstellung, Jubiläum. Dann spielt ihr: Ein Kind kommt als Tourist an. Die anderen sind Stadtführerin, Bäcker, Hotelchefin. Was braucht der Besucher, und wer hat durch ihn Arbeit?',
      note: {
        mistake: 'Die Kinder halten alles Alte für ein Baudenkmal, auch den Mittelaltermarkt. Jubiläum und Gedenktag verwechseln sie, weil beide an einem bestimmten Tag sind. Bei „Warum kommen Besucher?“ wählen manche das Einkaufen, weil sie es von Ausflügen kennen.',
        words: 'Frag: „Ist es ein Gebäude, ein Fest oder eine Schau im Museum?“ Sag: „Ein Jubiläum ist ein runder Geburtstag, etwa 800 Jahre Stadt. Ein Gedenktag erinnert an etwas, das passiert ist, etwa an ein Hochwasser.“ Frag: „Wer im Ort freut sich über Besucher, und warum?“',
        watch: 'Das leichtere Blatt ordnet vier Dinge (Baudenkmal, Fest wie früher, Ausstellung) und hat zwei Sätze richtig oder falsch, etwa ob man ein Baudenkmal einfach abreißen darf. Das Blatt für alle nimmt das Jubiläum dazu und fragt, warum Besucher zum Ritterfest oder zur Burg kommen. Das schwerere Blatt hat den Gedenktag und lässt über ein Denkmal, Fest oder Jubiläum des eigenen Ortes schreiben; eines aus der Umgebung zählt auch.',
      },
    },
    '2:my-school-memory-book#mein-schulerinnerungsbuch': {
      title: 'Mein Schulerinnerungsbuch',
      objective: 'Die Kinder ordnen Erinnerungen nach dem Datum, unterscheiden gemeinsame Höhepunkte der Klasse von eigenen, bewerten sie mit Sternen und halten fest, welche Tiere und Pflanzen ihnen in Klasse 1 und 2 wichtig waren.',
      routine: 'Die Erinnerungsleine: Quer durch den Raum hängt eine Wäscheleine, am Anfang die Karte „Erster Schultag“. Du bringst Klassenfotos von Ausflug, Sankt Martin und Sommerfest mit, die Kinder freiwillig eigene Fotos oder Erinnerungsstücke. Gemeinsam hängt ihr alles nach dem Datum auf. Dann klebt jedes Kind einen Punkt an das Ereignis, das ihm am meisten bedeutet. Wer mag, erzählt, warum.',
      note: {
        mistake: 'Die Kinder ordnen nach Tag oder Monat und übersehen das Jahr: Der 14. Juni 2026 kommt nach dem 4. Juli 2025. Bei „mit der Klasse oder nur ich“ halten sie Eigenes für gemeinsam, wenn es in der Schule war. Bei den Sternen schauen sie zum Nachbarn.',
        words: 'Sag: „Schau zuerst auf das Jahr, dann auf den Monat, dann auf den Tag.“ Frag: „Haben das alle zusammen erlebt, oder hast nur du das geschafft?“ Sag: „Bei den Sternen gibt es kein Richtig. Es zählt, wie schön es für dich war.“ Neue Kinder erzählen von ihrer alten Schule.',
        watch: 'Das leichtere Blatt hat drei Erinnerungen zum Nummerieren, vier Höhepunkte (mit der Klasse oder nur ich) und ein Feld für den ersten Schultag. Das Blatt für alle hat vier Erinnerungen, Sterne für zwei Höhepunkte und fragt nach einem Tier oder einer Pflanze aus Klasse 1 und 2. Das schwerere Blatt lässt dazu einen gemeinsamen und einen eigenen Höhepunkt mit Grund schreiben und eine Erinnerung an den ersten Schultag oder das erste Zeugnis malen.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: su3-kinderrechte-mitbestimmung-medien
    '3:research-customs-and-food#feste-und-essen': {
      title: 'Feste und Essen: Wir recherchieren und präsentieren',
      objective: 'Die Kinder lesen Recherchekarten zu Festen (Zuckerfest, Weihnachten, Diwali, Sankt Martin), ordnen die Schritte einer Recherche, wählen zu jeder Frage eine passende Quelle und wissen, was auf ein gutes Plakat gehört.',
      routine: 'Das Interview: Eine Mutter, ein Vater oder eine Kollegin erzählt von einem Fest der eigenen Familie und bringt etwas mit, etwa eine Lampe oder ein Gebäck. Vorher schreibt ihr Fragen auf Karten: Wann feiert ihr? Was esst ihr? Was machen die Kinder? Zwei Kinder notieren Stichworte an der Tafel. Probieren darf nur, wer keine Allergie dagegen hat; das klärst du vorher mit den Eltern. Danach prüft ihr eine Antwort mit fragFINN oder einem Sachbuch.',
      note: {
        mistake: 'Die Kinder schreiben ganze Sätze ab statt Stichworte. Sie suchen alles im Internet, auch was nur die Familie weiß, etwa wie Elif das Zuckerfest feiert. Viele bunte Bilder und Schriften halten sie für eine gute Folie. Manche bewerten ein fremdes Fest: „Das ist komisch.“',
        words: 'Frag: „Wer weiß das am besten? Ein Mensch, ein Buch, ein Kalender oder die Kindersuchmaschine?“ Sag: „Stichworte sind wenige Wörter mit dem Wichtigsten.“ „Auf die Folie: große Überschrift, wenige Stichworte, ein Bild, die Quelle.“ Bei Abwertung: „Wir finden heraus, wir bewerten nicht.“',
        watch: 'Das leichtere Blatt hat eine Recherchekarte (Zuckerfest oder Weihnachten) mit zwei Sätzen richtig oder falsch und vier Schritte der Recherche zum Nummerieren. Das Blatt für alle hat Diwali oder Sankt Martin und verbindet drei Fragen mit einer guten Quelle. Das schwerere Blatt fragt, was auf eine gute Folie gehört, und lässt eine eigene Recherchekarte schreiben: Fest oder Essen, zwei Fragen, zwei Quellen. Jedes Kind erzählt nur, was es erzählen mag.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: su3-der-wald
    '3:identify-meadow-plants#wiesenpflanzen-bestimmen': {
      title: 'Wiesenpflanzen bestimmen',
      objective: 'Die Kinder bestimmen häufige Wiesenpflanzen wie Löwenzahn, Gänseblümchen, Margerite und Rotklee mit einem Bestimmungsschlüssel Schritt für Schritt nach Blütenfarbe, Blütenform und Höhe.',
      routine: 'Der Schlüssel zum Gehen: In der Turnhalle oder auf dem Schulhof liegen die Schritte des Schlüssels als Karten auf dem Boden, Schritt 1 mit Pfeilen zu gelb, weiß, rosarot oder blau. Ein Kind bekommt ein Pflanzenfoto, geht von Karte zu Karte und sagt laut, welches Merkmal passt, bis es beim Namen ankommt. Danach bestimmt ihr auf der Wiese mit Lupe, ohne auszureißen. Niemand nimmt Pflanzen in den Mund, der Scharfe Hahnenfuß ist giftig; danach Hände waschen.',
      note: {
        mistake: 'Die Kinder lesen den ganzen Schlüssel auf einmal und springen zu einem Namen, den sie kennen. Bei Weiß mit gelber Mitte entscheiden sie nach dem Bild statt nach der Höhe und verwechseln Gänseblümchen und Margerite. Löwenzahn und Hahnenfuß sind für viele dasselbe, weil beide gelb sind.',
        words: 'Sag: „Lies nur die Zeilen des Schritts, bei dem du bist. Dann folg dem Pfeil.“ Frag: „Welche Farbe hat die Blüte? Wie viele Blütenblätter? Wie hoch ist die Pflanze?“ Zeig am Zollstock, wie hoch 15 cm sind und wie hoch 50 cm, und lass die Kinder die Höhe an ihrem Bein abmessen.',
        watch: 'Das leichtere Blatt hat den Schlüssel mit Bildern der neun Pflanzen und zwei Beschreibungen zum Bestimmen (etwa Schafgarbe und Rotklee). Das Blatt für alle hat drei Beschreibungen, oft Margerite und Gänseblümchen, die sich nur in Höhe und Blättern unterscheiden. Das schwerere Blatt hat zwei Beschreibungen und fragt, welche Pflanzen das Kind gefunden hat und woran es sie erkennt. Kinder mit Insektenstich-Allergie haben ihr Notfallset dabei.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: su3-gesund-bleiben
    '3:active-leisure-nearby#freizeit-in-unserer-umgebung': {
      title: 'Freizeit in unserer Umgebung: Angebote finden',
      objective: 'Die Kinder lernen Freizeitangebote ihrer Umgebung kennen, lesen einen Freizeitplan mit Tag, Uhrzeit und Kosten aus, rechnen Dauer und Kosten und planen, ein Angebot auszuprobieren.',
      routine: 'Die Angebotsbörse: Du bringst Flyer, das Gemeindeblatt und Programmhefte von Sportverein, Bücherei, Musikschule und Jugendhaus mit. Jede Gruppe sucht ein Angebot heraus und schreibt Tag, Uhrzeit, Kosten und Weg auf eine Karte. Die Karten hängen an einem Wochenplan an der Tafel. Dann fragst du: „Wer hat am Dienstag Zeit? Was passt?“ Kinder, die schon in einem Verein sind, erzählen, wenn sie mögen.',
      note: {
        mistake: 'Die Kinder lesen nur die Zeile ihres Lieblingsangebots und übersehen den Tag. Bei der Dauer rechnen sie 15.00 bis 16.30 Uhr wie Zahlen (130 statt 90 Minuten). Bei zwei Bedingungen prüfen sie nur eine. „Höchstens 11 €“ lesen manche als „mindestens“.',
        words: 'Sag: „Lies zuerst die Frage, dann fahr mit dem Finger die Spalte entlang.“ Bei der Dauer: „Erst bis zur vollen Stunde, dann den Rest.“ „Höchstens 11 € heißt: 11 € oder weniger.“ Sprich nicht darüber, was sich eine Familie leisten kann; Bücherei und Jugendhaus zählen genauso.',
        watch: 'Das leichtere Blatt verbindet drei Angebote mit dem, was man dort macht (etwa Pfadfinder, Bücherei), und hat eine Frage zum Plan. Das Blatt für alle fragt nach dem passenden Tag und dem teuersten Angebot und lässt eine Dauer in Minuten rechnen. Das schwerere Blatt hat zwei Bedingungen auf einmal, rechnet die Kosten für drei Monate und lässt ein echtes Angebot planen: wann, und wie das Kind sicher hinkommt.',
      },
    },
    '3:what-our-senses-do#wozu-wir-unsere-sinne-brauchen': {
      title: 'Wozu wir unsere Sinne brauchen',
      objective: 'Die Kinder ordnen Situationen dem Sinnesorgan zu, erklären, ob der Sinn warnt, beim Zurechtfinden oder beim Verständigen hilft, und wissen, was hilft, wenn ein Sinn fehlt: Brille, Lupe, Hörgerät, Blindenstock, Blindenschrift, Gebärdensprache.',
      routine: 'Sinnesstationen: Fühlsäckchen, Geräusche-Memory, Riechdosen und eine Glocke. An der Glocke findet ein Kind mit locker angelegter Augenbinde den Weg zum Klang, ein Partner passt auf; niemand wird gegen seinen Willen verbunden. An den Riechdosen wird nur gefächelt. Nach jeder Station legen die Kinder eine Karte dazu: warnen, zurechtfinden oder verständigen.',
      note: {
        mistake: 'Die Kinder ordnen nach dem Organ statt nach dem Zweck: Alles mit den Augen heißt für sie zurechtfinden, auch der Brief von Oma oder das Winken. Die Haut vergessen viele als Sinnesorgan. Bei Mara, die gehörlos ist, wählen manche die Blindenschrift.',
        words: 'Frag: „Was tut der Sinn hier für dich? Schützt er dich, zeigt er dir den Weg, oder bekommst du eine Nachricht?“ Sag: „Wer gehörlos ist, hört nicht; wer blind ist, sieht nicht.“ Kinder mit Brille oder Hörgerät sind Fachleute, wenn sie erzählen mögen.',
        watch: 'Das leichtere Blatt verbindet vier Situationen mit Nase, Ohren, Augen, Haut oder Zunge und fragt bei drei Sätzen: warnen, zurechtfinden oder verständigen. Das Blatt für alle hat vier solche Sätze und zwei Fälle, in denen ein Sinn fehlt (etwa: Opa hört schlecht). Das schwerere Blatt hat drei Fälle und lässt schreiben, welcher Sinn dem Kind am wichtigsten ist, mit Grund und Beispiel; jede begründete Wahl zählt.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: su3-orientierung
    '3:model-and-reality#unser-klassenzimmer-als-modell': {
      title: 'Unser Klassenzimmer als Modell',
      objective: 'Die Kinder unterscheiden Modell, Plan und Foto, rechnen Maße im Maßstab 1 : 20 um und begründen, warum ein Modell Kleinigkeiten weglässt: Es ist vereinfacht, aber überall gleich stark verkleinert.',
      routine: 'Wir bauen das Klassenzimmer: Paare messen mit dem Zollstock Tafel, Schrank, Tisch und Stuhl und teilen die Maße durch 20. Aus Schachteln und Pappe entsteht das Modell auf einer Grundplatte, die du im Maßstab vorbereitet hast (8 m Länge sind 40 cm). Den Cutter benutzt nur du, die Kinder schneiden mit der Schere. Dann legt ihr ein Foto und einen Plan von oben daneben: Was zeigt was?',
      note: {
        mistake: 'Die Kinder bauen Lieblingsdinge zu groß, den Stuhl so hoch wie den Schrank. Beim Umrechnen teilen sie durch 10 oder ziehen 20 ab. Bei der Rückrechnung (7 cm im Modell) teilen sie wieder, statt mal 20 zu rechnen. Plan und Foto verwechseln manche, weil beide flach sind.',
        words: 'Sag: „Alles wird gleich stark kleiner: 20 cm im Raum sind 1 cm im Modell.“ Frag: „Wird es kleiner oder größer? Also teilen oder malnehmen?“ „Von wo schaust du beim Plan? Von oben. Und beim Foto?“',
        watch: 'Das leichtere Blatt verbindet Modell, Plan, Foto und echten Raum mit dem, was sie zeigen, und hat drei Sätze richtig oder falsch. Das Blatt für alle hat dazu zwei Maße zum Umrechnen (etwa Stuhl 80 cm, Regal 160 cm). Das schwerere Blatt hat drei Rechnungen, eine davon vom Modell zurück zur Wirklichkeit, und fragt, was das Kind in seinem Modell weglässt und warum.',
      },
    },
    '3:cycling-signs-and-rules#verkehrszeichen-und-regeln-fuer-radfahrer': {
      title: 'Verkehrszeichen und Regeln für Radfahrer',
      objective: 'Die Kinder kennen Verkehrszeichen für Radfahrer (Radweg, Geh- und Radweg, Vorfahrtstraße, Einfahrt verboten, Kreuzung mit rechts vor links), wenden rechts vor links an einer Kreuzung an und zeigen das Abbiegen mit dem Arm an.',
      routine: 'Die Kreuzung auf dem Schulhof: Mit Kreide malt ihr eine Kreuzung ohne Zeichen. Kinder mit Pappschildern stellen Verkehrszeichen auf, andere sind Radfahrer und Autos. Du rufst: „Auto von rechts!“ Die Kinder entscheiden, wer fährt, und strecken vor dem Abbiegen den Arm aus. Wer mit dem eigenen Rad übt, trägt einen Helm, und ihr bleibt auf dem Schulhof. Die Radfahrausbildung mit Prüfung kommt in Klasse 4.',
      note: {
        mistake: 'Die Kinder meinen, wer schneller oder größer ist, darf zuerst. Rechts und links verwechseln sie, wenn sie sich in den Radfahrer auf dem Plan hineinversetzen. Bei Rot halten manche das Fahren für erlaubt, wenn kein Auto kommt. Radweg und Geh- und Radweg sehen für viele gleich aus.',
        words: 'Sag: „Ohne Zeichen und Ampel gilt rechts vor links: Wer von rechts kommt, fährt zuerst.“ Lass die Kinder sich in Fahrtrichtung drehen und die rechte Hand heben. Sag: „Blau und rund heißt: Das musst du tun. Rund mit rotem Rand oder ganz rot heißt: Das ist verboten. Ein Dreieck mit rotem Rand heißt: Pass auf! Steht es auf der Spitze, lässt du die anderen zuerst fahren.“',
        watch: 'Das leichtere Blatt fragt bei zwei Zeichen, was sie bedeuten, und hat zwei Regeln richtig oder falsch. Das Blatt für alle hat ein Zeichen, eine gezeichnete Kreuzung (Wer fährt zuerst?) und das Handzeichen fürs Linksabbiegen. Das schwerere Blatt hat die Kreuzung und drei Regeln, etwa „Kinder unter 10 Jahren dürfen auf dem Gehweg fahren“, und lässt eine gefährliche Stelle des eigenen Schulwegs beschreiben.',
      },
    },

    // ---------------------------------------------------------------- Vorschule: dek-oben-unten-links-rechts
    'K:treasure-map-for-a-friend#meine-schatzkarte-fuer-dich': {
      title: 'Meine Schatzkarte für dich',
      objective: 'Die Kinder prüfen, mit welcher Karte ein anderes Kind den Schatz findet (die Dinge des Raumes an ihrem Platz und ein Kreuz), und malen selbst eine Schatzkarte, mit der ein Freund den Schatz findet.',
      routine: 'Schatzsuche im Gruppenraum: Du hast einen Plan des Raumes von oben auf ein großes Blatt gemalt: Tisch, Teppich, Regal, die Puppenecke. Ein Kind versteckt ein Kuscheltier unter einem Ding und malt ein rotes Kreuz an diese Stelle im Plan. Ein anderes Kind schaut auf die Karte und sucht. Dann probiert ihr eine Karte ohne Kreuz und eine mit zwei Kreuzen: Findet das Kind den Schatz jetzt? Was hat gefehlt?',
      note: {
        mistake: 'Die Kinder wählen die Karte mit den meisten oder schönsten Dingen, nicht die mit dem Kreuz. Bei zwei Kreuzen merken sie nicht, dass der Freund nicht weiß, wo er suchen soll. Auf der eigenen Karte malen manche nur den Schatz, ohne die Dinge des Raumes.',
        words: 'Frag bei jeder Karte: „Findet dein Freund damit den Schatz? Wo soll er suchen?“ Sag: „Eine Schatzkarte braucht die Sachen im Raum und ein Kreuz für den Schatz.“ Lass ein Kind mit der eigenen Karte suchen und frag: „Was hat noch gefehlt?“',
        watch: 'Das leichtere Blatt hat zwei Pläne (mit Kreuz, ohne Kreuz) und einen Plan, auf dem das Kind ein rotes Kreuz auf ein Ding malt, dazu den eigenen Schatz. Das Blatt für alle hat drei Pläne (einer zeigt nur das Kreuz, ohne Dinge), fragt, unter welchem Ding der Schatz liegt, und lässt eine Schatzkarte vom eigenen Zimmer oder vom Gruppenraum malen. Das schwerere Blatt hat drei Karten (eine mit zwei Kreuzen, eine ohne Kreuz), eine Karte, auf der etwas fehlt („Was braucht dein Freund?“), und eine eigene Karte, die ein Freund testet. Du liest jede Aufgabe vor.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: de3-logik-werkstatt
    '3:program-a-sequence#wir-programmieren': {
      title: 'Wir programmieren: Befehle für den Roboter',
      objective: 'Die Kinder lesen Pfeilprogramme für einen Roboter auf einem Feld, führen sie Schritt für Schritt aus, vergleichen Programme, finden einen falschen Befehl und schreiben ein eigenes Programm.',
      routine: 'Der Mensch-Roboter: Mit Klebeband klebst du ein Raster aus 5 mal 5 Feldern auf den Boden, legst Apfel, Ball und Stern hinein und stellst Hütchen als Bäume auf. Ein Kind ist der Roboter, ein anderes legt Pfeilkarten zu einem Programm und liest es vor. Der Roboter macht nur genau, was dasteht: ein Feld pro Pfeil, und er dreht sich nie, oben ist immer die Tafel. Geht etwas schief, sucht die Klasse den falschen Befehl.',
      note: {
        mistake: 'Die Kinder drehen sich mit dem Roboter und verwechseln dann links und rechts. Sie zählen das Startfeld mit oder gehen bei einem Pfeil zwei Felder. Beim Vergleichen prüfen sie nur das Ziel und übersehen, dass ein Programm unterwegs gegen einen Baum fährt.',
        words: 'Sag: „Ein Pfeil, ein Feld. Der Finger bleibt stehen, bevor du den nächsten Pfeil liest.“ „Oben heißt zum oberen Rand des Blattes.“ Beim Fehlersuchen: „Geh Befehl für Befehl. Wo kommt der Roboter vom Weg ab?“ Jeder Schritt bekommt einen Strich ins Feld.',
        watch: 'Das leichtere Blatt hat zwei Programme mit Raster: Kommt der Roboter beim Apfel, beim Stern oder beim Ball an? Das Blatt für alle hat ein Programm und drei Programme zum Vergleichen: Welches führt zum Stern, ohne gegen einen Baum zu fahren? Das schwerere Blatt hat sechs Befehle, von denen einer falsch ist, und lässt ein eigenes Programm zum Ball malen; jedes zählt, das ohne Baum und im Feld ankommt.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: de3-su-medien-und-konsum
    '3:code-or-encryption#code-oder-geheimschrift-daten-schuetzen': {
      title: 'Code oder Geheimschrift? Daten schützen',
      objective: 'Die Kinder unterscheiden eine Codierung, deren Regel alle kennen dürfen (Zahlenschrift, Strichcode, Blindenschrift), von einer Verschlüsselung mit geheimem Schlüssel, ver- und entschlüsseln mit der Caesar-Verschiebung und wissen, wie man ein Passwort schützt.',
      routine: 'Die Geheimbotschaft: Du schreibst „13 – 1 – 21 – 19“ an die Tafel, die Kinder lesen mit der Reihe A = 1 das Wort MAUS. „Das kann jeder lesen, die Regel ist bekannt.“ Dann basteln Paare eine Caesar-Scheibe aus zwei Pappkreisen und vereinbaren heimlich eine Verschiebung. Ein Kind verschlüsselt ein Wort, das andere entschlüsselt. Eine Gruppe ohne Schlüssel versucht es auch: Wie schwer ist es? So wird klar, warum ein Passwort geheim bleibt.',
      note: {
        mistake: 'Die Kinder halten jede fremde Schrift für geheim, auch Strichcode und Blindenschrift. Beim Entschlüsseln rücken sie vorwärts statt rückwärts. Am Ende des Alphabets kommen sie nicht weiter: Bei zwei Plätzen wird Y zu A. „Mein Passwort ist mein Vorname“ kreuzen manche an, weil man es sich gut merkt.',
        words: 'Frag: „Darf jeder die Regel kennen? Dann ist es eine Codierung. Braucht man einen geheimen Schlüssel? Dann ist es eine Verschlüsselung.“ Sag: „Verschlüsseln heißt vorwärts rücken, entschlüsseln rückwärts.“ „Dein Passwort verrätst du keinem Freund und keinem Fremden, nur deinen Eltern.“',
        watch: 'Das leichtere Blatt erklärt Codierung und Verschlüsselung, lässt drei Beispiele ankreuzen und ein Wort mit der Zahlenschrift lesen (etwa FISCH). Das Blatt für alle hat einen geheimen Schlüssel (2 oder 4 Plätze weiter), ein Wort zum Entschlüsseln und vier Sätze zum Datenschutz. Das schwerere Blatt lässt ein Wort entschlüsseln und eines verschlüsseln und hat sechs Sätze zum Datenschutz.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: de3-su-unsere-gemeinde
    '3:community-role-play#unser-ort-im-jahr-2040': {
      title: 'Unser Ort im Jahr 2040: Rollenspiel Gemeinderat',
      objective: 'Die Kinder spielen eine Gemeinderatssitzung über die freie Wiese am Ortsrand, vertreten eine Rolle mit Gründen dafür und dagegen, werten eine Abstimmung aus und sagen, wie es war, für eine andere Meinung zu sprechen.',
      routine: 'Die Sitzung: Tische stehen im Halbkreis, vorn sitzt die Bürgermeisterin, ein Kind mit Glocke. Gruppen ziehen Rollenkarten: Kinder, ältere Menschen, Naturschutzverein, Feuerwehr, Ladenbesitzerin. Jede Gruppe überlegt, was sie sich für die Wiese wünscht und warum. Die Bürgermeisterin eröffnet, jede Gruppe stellt ihren Vorschlag vor, alle nennen Gründe dafür und dagegen, dann stimmt ihr per Handzeichen ab. Ein Kind schreibt das Ergebnis an die Tafel.',
      note: {
        mistake: 'Die Kinder sprechen für sich statt für ihre Rolle: Wer die älteren Menschen spielt, wünscht sich den Kletterturm. Gründe dafür und dagegen verwechseln sie, wenn ein Grund für die einen gut, für die anderen schlecht ist. Bei der Auswertung lesen sie nur die höchste Zahl.',
        words: 'Frag: „Was würde sich ein älterer Mensch wünschen? Warum?“ Sag: „Ein Grund dafür spricht für den Vorschlag, ein Grund dagegen spricht gegen ihn.“ Bei der Abstimmung: „Zähl alle Stimmen zusammen.“ Erklär: „Im echten Gemeinderat stimmen die gewählten Gemeinderätinnen und Gemeinderäte ab. Vorher hören sie, was sich die Menschen im Ort wünschen.“ Danach: „Wie war es, für etwas zu sprechen, das du selbst nicht willst?“',
        watch: 'Das leichtere Blatt hat den Ablauf der Sitzung zum Nummerieren und drei Rollen, die mit ihrem Wunsch verbunden werden. Das Blatt für alle hat Gründe für und gegen einen Spielplatz auf der Wiese und eine Abstimmung: Welcher Vorschlag hat gewonnen? Das schwerere Blatt lässt die Abstimmung auswerten (wie viele Kinder, wie viele Stimmen Vorsprung) und eine eigene Rolle mit Wunsch und Grund schreiben, dazu einen Satz zum Rollenspiel.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: de3-su-spuren-der-vergangenheit
    '3:what-our-place-remembers#woran-erinnert-unser-ort-denkmal-tafel-strassenname': {
      title: 'Woran erinnert unser Ort? Denkmal, Tafel, Straßenname',
      objective: 'Die Kinder lernen Formen der Erinnerung in ihrem Ort kennen (Denkmal, Gedenktafel, Stolperstein, Straßenname, Heimatmuseum, Gedenktag), finden heraus, woran ein Straßenname erinnert, und sagen, warum Erinnern wichtig ist.',
      routine: 'Erinnerungsgang durch den Ort: Mit einer zweiten Begleitperson geht ihr los, über die Straße nur an Ampel oder Zebrastreifen. Ihr sammelt Straßennamen, Gedenktafeln und Denkmäler mit Foto und Notiz und lest die Tafeln gemeinsam. Bei einem Stolperstein sagst du ruhig: „Hier hat ein Mensch gewohnt, dem die Nationalsozialisten großes Unrecht getan haben. Der Stein erinnert an ihn.“ Zurück in der Klasse ordnet ihr die Namen auf einem Lernplakat.',
      note: {
        mistake: 'Die Kinder meinen, Straßennamen seien zufällig ausgedacht. Bei „Schmiedgasse“ wählen sie „einen Menschen“, weil Schmied auch ein Nachname ist; beim „Mühlenweg“ denken sie an den Beruf statt an das Bauwerk. Denkmal und Gedenktafel verwechseln viele.',
        words: 'Frag: „Was steckt im Namen? Ein Mensch, ein Bauwerk, ein Beruf, eine Pflanze?“ Erklär: „Ein Färber hat Stoffe gefärbt, ein Schmied Eisen geformt.“ Sag: „Wir erinnern uns, damit niemand vergisst, was geschah.“ Beantworte Fragen zu Stolpersteinen ehrlich und kurz, ohne Einzelheiten.',
        watch: 'Das leichtere Blatt verbindet vier Formen der Erinnerung mit ihrer Beschreibung und fragt bei zwei Straßennamen, woran sie erinnern (etwa Beethovenstraße). Das Blatt für alle hat drei Formen, einen Straßennamen und zwei Sätze richtig oder falsch, etwa ob man ein Denkmal bemalen darf. Das schwerere Blatt hat zwei Straßennamen, zwei Sätze und lässt über ein echtes Erinnerungszeichen des eigenen Ortes schreiben: woran es erinnert, warum das wichtig ist.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: de3-su-bruecken-und-balance
    '3:write-building-instructions#bauanleitung-fuer-mein-modell': {
      title: 'Bauanleitung für mein Modell',
      objective: 'Die Kinder ordnen Bauschritte, wissen, was eine gute Bauanleitung hat (Material, nummerierte genaue Schritte, Maße, Zeichnung), finden einen fehlenden Schritt und schreiben eine Anleitung, mit der ein anderes Kind ihr Modell nachbaut.',
      routine: 'Der Nachbau-Test: Hinter einem Sichtschutz baust du einen Turm aus sechs gerollten Zeitungsröhren und Klebeband. Dann beschreibst du ihn absichtlich ungenau: „Mach Röhren und kleb sie zusammen.“ Paare bauen nach und vergleichen mit deinem Turm: Was ging schief? Gemeinsam schreibt ihr die Anleitung neu, Material zuerst, dann nummerierte Schritte, und ein anderes Paar baut damit nach. Geschnitten wird nur mit der Kinderschere.',
      note: {
        mistake: 'Die Kinder schreiben „Dann kleben“, ohne zu sagen, was woran. Sie vergessen das Material oder einen Schritt, der für sie selbstverständlich ist, etwa das Zukleben der Röhren. Beim fehlenden Schritt wählen manche einen Satz, der gut klingt, aber das Material nicht nutzt.',
        words: 'Frag: „Könnte jemand, der dein Modell nie gesehen hat, es damit bauen?“ Sag: „Ein Schritt, ein Satz, ein Tunwort vorn: Rolle, Klebe, Stelle.“ Beim fehlenden Schritt: „Lies das Material. Wird alles benutzt? Wo springt die Anleitung?“',
        watch: 'Das leichtere Blatt hat vier Schritte des Zeitungsturms zum Nummerieren und lässt ankreuzen, was eine gute Anleitung hat. Das Blatt für alle hat eine Anleitung (Brücke aus Papier oder Waage aus einem Kleiderbügel), fragt nach dem fehlenden Schritt und lässt das eigene Modell zeichnen und beschriften. Das schwerere Blatt hat den Zeitungsturm mit einer Lücke und lässt eine eigene Anleitung schreiben: Material und mindestens drei nummerierte Schritte.',
      },
    },
    '3:landmarks-nature-and-technique#bauwerke-unserer-region': {
      title: 'Bauwerke unserer Region: Natur, Technik, Kultur',
      objective: 'Die Kinder erklären an Beispielen, wie Lage und Baustoffe einer Gegend mit einem Bauwerk zusammenhängen (Burg auf dem Berg, Mühle am Bach, Ziegel aus Lehm), und kennen bedeutende Bauwerke wie die Göltzschtalbrücke, die Steinerne Brücke in Regensburg und den Kölner Dom.',
      routine: 'Die Bauwerke-Karte: An der Tafel hängen eine Deutschlandkarte und eine Karte eurer Region. Die Kinder heften Fotos an ihren Ort: Göltzschtalbrücke, Steinerne Brücke, Kölner Dom, Frauenkirche Dresden und Bauwerke aus eurer Gegend. Auf dem Tisch liegen Baustoffe zum Anfassen: ein Ziegel, ein Stück Sandstein, Holz, ein Klumpen Lehm. Bei jedem Bauwerk fragst du: „Warum steht es gerade hier? Woraus ist es gebaut, und warum?“',
      note: {
        mistake: 'Die Kinder glauben, Bauwerke stehen zufällig, wo sie stehen. Den Baustoff verbinden sie nicht mit der Gegend: Bei „viel Lehm, wenig Stein“ wählen sie Häuser aus Holz, statt an Ziegel aus gebranntem Lehm zu denken. Eine Bauzeit von über 600 Jahren wie beim Kölner Dom halten viele für einen Fehler.',
        words: 'Frag: „Was gab es in der Gegend? Wald, Stein, Lehm, einen Bach, einen Berg?“ Sag: „Früher holte man den Baustoff aus der Nähe, weil der Transport mühsam war.“ Mach die Bauzeit greifbar: „Am Dom haben viele Generationen gebaut, Urgroßeltern, Großeltern, Eltern, Kinder und noch viel mehr. Dazwischen lag eine Pause von fast 300 Jahren. Erst 1880 war er fertig.“',
        watch: 'Das leichtere Blatt verbindet vier Lagen mit dem passenden Bauwerk (tiefes Tal und hohe Bogenbrücke, Lehm und Ziegel) und fragt, warum eine Burg oder Mühle dort steht. Das Blatt für alle hat drei Lagen und drei Sätze richtig oder falsch zu Göltzschtalbrücke, Kölner Dom oder Frauenkirche. Das schwerere Blatt hat drei Sätze, eine Warum-Frage und lässt über ein Bauwerk der eigenen Region schreiben: was die Natur damit zu tun hat, was die Technik.',
      },
    },

    // ---------------------------------------------------------------- Klasse 3: de3-su-arbeit-und-technik
    '3:mass-production-and-resources#ein-t-shirt-aus-der-fabrik': {
      title: 'Ein T-Shirt aus der Fabrik: Was braucht es?',
      objective: 'Die Kinder verfolgen den Weg eines Baumwoll-T-Shirts vom Feld über Spinnerei, Stricken, Färben und Nähen bis ins Geschäft, erkennen, wie viel Wasser, Energie und Rohstoffe es braucht, und bewerten, was der Umwelt hilft.',
      routine: 'Die T-Shirt-Reise: Die Kinder lesen die Etiketten ihrer Kleidung, Material und Herstellungsland, und stecken Fähnchen auf eine Weltkarte. Dann stellst du einen 10-Liter-Eimer hin: „Für ein Baumwoll-T-Shirt braucht man etwa 2.700 Liter Wasser. Wie viele Eimer sind das?“ Die Kinder rechnen: 270. Zum Schluss legt ihr Bildkarten der Schritte in eine Reihe: Feld, Spinnerei, Strickmaschine, Färberei, Nähen, Schiff.',
      note: {
        mistake: 'Die Kinder glauben, das T-Shirt entstehe in einem Schritt in der Fabrik, und vergessen Feld und Schiff. Beim Ordnen setzen sie das Färben vor das Stricken. Bei „Was hilft der Umwelt?“ kreuzen manche das billigste T-Shirt an, weil man dann mehr kaufen kann.',
        words: 'Frag: „Was braucht dieser Schritt? Wasser, Strom, Farbe, Treibstoff?“ Beim Ordnen: „Lies genau: Was wird gefärbt? Der Stoff. Den gibt es erst nach dem Stricken.“ Sag: „Wer ein T-Shirt lange trägt, flickt, tauscht oder gebraucht kauft, spart all das.“ Beim T-Shirt für 3 Euro: „Wer bekommt wohl wie viel davon?“ Jede begründete Meinung zählt. Kein Kind wird nach seiner Kleidung bewertet.',
        watch: 'Das leichtere Blatt hat vier Schritte des T-Shirts zum Nummerieren und verbindet drei Schritte mit dem, was sie brauchen (etwa Baumwolle anbauen: Felder und viel Wasser). Das Blatt für alle hat die Schritte von der Spinnerei bis zum Nähen und lässt alles ankreuzen, was der Umwelt hilft. Das schwerere Blatt verbindet vier Schritte, fragt nach der Umwelt und lässt zum T-Shirt für 3 Euro eine Meinung mit zwei Gründen schreiben.',
      },
    },
    '3:levers-spin-and-gears#hebel-fliehkraft-und-zahnraeder-im-haushalt': {
      title: 'Hebel, Fliehkraft und Zahnräder im Haushalt',
      objective: 'Die Kinder erkennen Hebel, Fliehkraft und Zahnräder in Geräten aus Haushalt und Alltag, finden die Stelle, an der ein Hebel am leichtesten geht, rechnen Umdrehungen von Zahnrädern aus und erklären, wie die Geräte die Arbeit erleichtern.',
      routine: 'Die Geräte-Werkstatt: An Stationen liegen Nussknacker, Locher, Flaschenöffner, Salatschleuder und ein umgedrehtes Fahrrad mit Gangschaltung. Am Nussknacker drücken die Kinder einmal nah am Gelenk, einmal am Griffende: Wo geht es leichter? Am Fahrrad markieren sie einen Zahn mit Kreide und zählen die Umdrehungen; die Kurbel drehst nur du, die Finger bleiben weg von Kette und Zahnrädern. Nüsse knacken nur Kinder ohne Nussallergie.',
      note: {
        mistake: 'Die Kinder drücken den Hebel nah am Drehpunkt, weil es dort fester aussieht. Sie meinen, das kleine Zahnrad drehe sich seltener, weil es klein ist. Bei zwei Umdrehungen des großen Rades vergessen sie zu verdoppeln. Fliehkraft verwechseln sie mit Wind oder Wärme.',
        words: 'Sag: „Je weiter vom Drehpunkt du drückst, desto weniger Kraft brauchst du.“ Beim Zahnrad: „Teil die Zähne des großen Rades durch die des kleinen: 28 durch 14 sind 2.“ „Zwei Umdrehungen: das Doppelte.“ An der Salatschleuder: „Wohin fliegt das Wasser? Nach außen.“',
        watch: 'Das leichtere Blatt ordnet fünf Geräte (etwa Kettenkarussell, Locher, Uhrwerk) Hebel, Fliehkraft oder Zahnrädern zu und fragt am Hebel mit Kiste, wo man mit der wenigsten Kraft drückt. Das Blatt für alle hat vier Geräte und zwei Zahnräder, deren Zähne man abliest. Das schwerere Blatt hat zwei Umdrehungen des großen Rades, eine Warum-Frage (Salatschleuder oder Nussknacker) und lässt ein Gerät aus der Küche beschreiben.',
      },
    },
    '3:input-processing-output#eingabe-verarbeitung-ausgabe': {
      title: 'Eingabe, Verarbeitung, Ausgabe: So arbeitet ein Automat',
      objective: 'Die Kinder spielen einen Getränkeautomaten nach, ordnen die Schritte von Geräten nach dem EVA-Prinzip (Eingabe, Verarbeitung, Ausgabe), rechnen das Wechselgeld aus und beschreiben ein eigenes Gerät mit allen drei Schritten.',
      routine: 'Der Klassen-Automat: Ein großer Karton mit Schlitz und Klappe ist der Getränkeautomat, ein Kind sitzt dahinter. Vorn kleben Preise: Wasser 1,50 €, Kakao 1,70 €. Ein Kunde wirft Spielgeld ein und drückt eine Taste. Der Automat prüft das Geld, rechnet laut das Wechselgeld und gibt eine leere Flasche und die Münzen aus. Drei Kinder halten die Karten Eingabe, Verarbeitung und Ausgabe hoch, sobald ihr Schritt dran ist.',
      note: {
        mistake: 'Die Kinder halten den Tastendruck für die Verarbeitung, weil dann etwas passiert. Was im Gerät geschieht, sehen sie nicht und lassen es weg. Beim Wechselgeld ergänzen sie nicht bis 2 € oder schreiben 70 € statt 0,70 €.',
        words: 'Frag: „Was tue ich? Das ist die Eingabe. Was tut das Gerät innen? Die Verarbeitung. Was kommt heraus? Die Ausgabe.“ Beim Wechselgeld: „Wie viel fehlt von 1,30 € bis 2 €?“ Lass die Kinder mit Spielgeld nachlegen.',
        watch: 'Das leichtere Blatt hat vier Schritte zum Ankreuzen (etwa Geld einwerfen, Fahrkarte kommt heraus) und eine Wechselgeld-Aufgabe. Das Blatt für alle hat drei Schritte (Fußgängerampel, Fahrkartenautomat, Taschenrechner) und zwei Wechselgeld-Aufgaben. Das schwerere Blatt fragt nach der Verarbeitung beim Taschenrechner und der Ausgabe am Fahrkartenautomaten und lässt ein eigenes Gerät beschreiben, etwa die Mikrowelle: Zeit einstellen, erwärmen, piepen.',
      },
    },
  },
};
