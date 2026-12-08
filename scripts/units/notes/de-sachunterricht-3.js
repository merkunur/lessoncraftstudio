'use strict';
/**
 * Lehrerhinweise, Sachunterricht Klasse 3: die 33 Stunden der acht Einheiten der deutschen Jahresplanung
 * (scripts/units/year/design.de.sachunterricht.json): Kinderrechte, Mitbestimmung und Medien; Der Wald; Vom Korn zum
 * Brot; Wasser: fest, flüssig, gasförmig; Magnete und elektrischer Strom; Gesund bleiben; Orientierung; Früher und
 * heute. Geschrieben aus dem, was die deutschen Blätter jeder Stufe DRUCKEN (Batch SU-3 G3-708 bis G3-736 und die
 * deutsch gemachten oder schon deutschen Blätter der Lernziele, gebaut und gelesen). Anrede: du. Keine Übersetzung
 * englischer Hinweise. Sicherheitsangaben (Strom, Fahrrad nach StVZO, Notruf, Nummer gegen Kummer, Verkehr) stehen
 * so, wie sie in Deutschland gelten. `node scripts/units/notes/apply.js` führt diese Datei in
 * frontend/content/units/points/de.json zusammen.
 */
module.exports = {
  loc: 'de',
  points: {
    // ── Kinderrechte, Mitbestimmung und Medien ─────────────────────────────────────────────────────────────────────
    '3:childrens-rights': {
      title: 'Kinder haben Rechte',
      objective: 'Die Kinder kennen Kinderrechte aus der UN-Kinderrechtskonvention (Gleichbehandlung, Bildung, Gesundheit, Spiel und Freizeit, Privatsphäre, Mitbestimmung, Schutz vor Gewalt), ordnen ihnen Beispiele zu und unterscheiden ein Recht für alle Kinder von einem Wunsch.',
      routine: 'Tag 1: Ihr lest gemeinsam eine kindgerechte Fassung einiger Kinderrechte (zum Beispiel von UNICEF oder dem Bundesfamilienministerium). In Gruppen bekommt jede ein Recht und spielt eine kurze Szene dazu; die anderen raten, welches Recht gemeint ist. Ihr sammelt an der Tafel, wo eure Schule ein Recht umsetzt (Klassenrat, Pausen, Schulsanitäter). Tag 2: Die Kinder verbinden auf dem Blatt Beispiele mit ihren Rechten, kreuzen an, was ein Recht und was ein Wunsch ist, und schreiben, wo sie in der Schule mitbestimmen.',
      note: {
        mistake: 'Kinder halten alles, was sie gern hätten, für ein Recht („Ich habe ein Recht auf ein Handy“). Sie verstehen das Recht auf Privatsphäre als Recht, Regeln zu brechen, wenn niemand hinschaut. Manche denken, Kinderrechte gälten nur in anderen Ländern.',
        words: 'Sag: „Ein Kinderrecht gilt für alle Kinder auf der Welt. Ein Wunsch ist etwas, das du gern hättest.“ Frage: „Brauchen alle Kinder das, um gut aufzuwachsen?“ Zur Gewalt: „Niemand darf ein Kind schlagen, auch kein Erwachsener. Das steht in den Kinderrechten und in unseren Gesetzen.“',
        watch: 'Das leichtere Blatt hat drei Rechte und vier Beispiele für Recht oder Wunsch, das Blatt für alle vier Rechte und sechs Beispiele, das schwerere prüft Sätze über die Kinderrechte und hat vier weitere Rechte, darunter den Schutz vor Gewalt. Erzählt ein Kind dabei von Gewalt zu Hause, höre ruhig zu, versprich kein Geheimnis und wende dich an die Schulleitung.',
      },
    },
    '3:ways-to-decide': {
      title: 'Wählen und mitbestimmen: Klasse und Gemeinde',
      objective: 'Die Kinder führen eine geheime Klassensprecherwahl durch (vorstellen, Stimmzettel, geheim ankreuzen, Wahlurne, öffentlich auszählen), zählen Stimmen mit Strichlisten, wissen, dass in der Gemeinde der Gemeinderat entscheidet und die Bürgermeisterin oder der Bürgermeister sie leitet, und finden in Streitfällen einen Kompromiss.',
      routine: 'Tag 1: Ihr wählt eure Klassensprecherin oder euren Klassensprecher, falls noch nicht geschehen, oder ihr wählt das Ziel eines Ausflugs. Wer sich bewirbt, stellt sich vor; jedes Kind kreuzt in einer Wahlkabine aus einem aufgestellten Karton geheim an und wirft den Zettel in die Urne; zwei Kinder zählen mit Strichliste an der Tafel aus. Tag 2: Die Kinder ordnen auf dem Blatt die Schritte der Wahl, zählen Stimmen und vergleichen die Wahl in der Klasse mit den Aufgaben des Gemeinderats.',
      note: {
        mistake: 'Kinder schauen beim Ankreuzen zum Nachbarn oder sagen laut, wen sie wählen; dann ist die Wahl nicht geheim. Beim Zählen der Strichlisten verzählen sie sich bei den Fünferbündeln. Wer verliert, fühlt sich abgelehnt, und manche finden, wer am lautesten ruft, solle gewählt sein.',
        words: 'Sag: „Bei einer geheimen Wahl sieht niemand, wen du ankreuzt.“ Frage: „Wie viele Striche sind ein Bündel? Wie viele Stimmen hat das Kind auf dem ersten Platz mehr als das auf dem zweiten?“ Zum Kompromiss: „Ein Kompromiss heißt: Jeder gibt ein bisschen nach, und beide können damit leben.“',
        watch: 'Das leichtere Blatt ordnet vier Schritte und zählt drei Strichlisten, das Blatt für alle ordnet fünf Schritte und rechnet den Abstand zwischen dem ersten und dem zweiten Platz, das schwerere prüft Sätze über Wahlen und die Gemeinde und lässt einen Kompromiss schreiben. Achte bei der echten Wahl darauf, dass Kinder ohne Stimmen nicht bloßgestellt werden: Nenne nur das Ergebnis, nicht jede einzelne Zahl, wenn ein Kind sehr wenige Stimmen hat.',
      },
    },
    '3:festivals-religions': {
      title: 'Feste und Bräuche verschiedener Kulturen',
      objective: 'Die Kinder ordnen Bräuche ihren Festen zu (Weihnachten, Ostern, Sankt Martin, Zuckerfest, Pessach, Chanukka, Diwali, Holi, Silvester) und die Feste den Religionen Christentum, Islam, Judentum und Hinduismus, und sie befragen ein anderes Kind nach seinem Lieblingsfest.',
      routine: 'Tag 1: Ihr legt einen Jahreskreis mit Festen auf den Boden. Kinder, die mögen, erzählen von einem Fest ihrer Familie und zeigen etwas dazu (ein Foto, ein Rezept, ein Lied). Du ergänzt Feste, die in der Klasse niemand feiert, mit Bildern. Ihr sucht Gemeinsamkeiten: gemeinsam essen, Familie besuchen, Licht, Geschenke. Tag 2: Die Kinder verbinden auf dem Blatt Bräuche und Feste, ordnen die Religionen zu und führen ein kurzes Interview mit einem anderen Kind.',
      note: {
        mistake: 'Kinder meinen, nur Christen feierten Feste, oder halten Silvester für ein religiöses Fest. Sie ordnen das Zuckerfest dem Judentum zu, weil sie die Namen nicht kennen. Manche bewerten fremde Bräuche als „komisch“.',
        words: 'Sag: „In jeder Religion gibt es Feste, und viele feiern ähnlich: mit Familie, Essen und Licht.“ Frage: „Was macht deine Familie an diesem Fest? Was ist bei uns gleich?“ Zum Zuckerfest: „Muslime feiern es am Ende des Fastenmonats Ramadan.“',
        watch: 'Das leichtere Blatt hat drei Feste und lässt das eigene Fest beschreiben, das Blatt für alle vier Bräuche und fünf Feste zu Religionen, das schwerere prüft Sätze über Feste, ordnet die Religionen zu und hat das Interview. Kein Kind muss über seinen Glauben sprechen; Kinder ohne Religion feiern Geburtstag oder Silvester. Lass Kinder nur über ihre eigene Familie berichten, nicht über die Familie eines anderen.',
      },
    },
    '3:media-safety': {
      title: 'Medien klug nutzen',
      objective: 'Die Kinder wissen, welche Angaben im Internet geheim bleiben (Adresse, Telefonnummer, Name der Schule, Passwort, Fotos von sich), was sie bei einer Beleidigung im Netz tun (blockieren, Bildschirmfoto als Beweis, einem Erwachsenen zeigen), dass nicht alles im Internet wahr ist und dass man eine Nachricht in einer zweiten Quelle prüfen kann.',
      routine: 'Tag 1: Jedes Kind bekommt Kärtchen mit Angaben über ein ausgedachtes Kind (Lieblingsfarbe, Adresse, Lieblingstier, Passwort, Name der Schule). Die Kinder legen sie auf zwei Stapel: „darf ich sagen“ und „bleibt geheim“, und begründen. Dann sprecht ihr über eine gemeine Nachricht: Was hilft, was nicht? Tag 2: Die Kinder bearbeiten das Blatt und schreiben eine Regel für ihre Bildschirmzeit.',
      note: {
        mistake: 'Kinder halten den Namen der Schule für harmlos, weil er „jeder weiß“; mit ihm kann ein Fremder sie finden. Ein Foto von sich halten sie für unbedenklich, wenn es lustig ist. Bei einer Beleidigung antworten sie zurück oder behalten sie aus Scham für sich.',
        words: 'Sag: „Was zeigt, wo du wohnst, zur Schule gehst oder wie du aussiehst, bleibt geheim.“ Frage: „Könnte ein Fremder dich damit finden?“ Bei Beleidigungen: „Nicht zurückschreiben. Blockieren, ein Bildschirmfoto machen und einem Erwachsenen zeigen.“',
        watch: 'Das leichtere Blatt fragt nach zwei Medien und vier Angaben, das Blatt für alle sechs Angaben und vier Sätze zu Beleidigungen im Netz, das schwerere Sätze über Medien und eine eigene Regel für die Bildschirmzeit. Die Regel ist persönlich: Bewerte nicht, wie viel Zeit ein Kind zu Hause am Bildschirm verbringt. Bei Hinweisen auf Mobbing im Klassenchat sprich mit den Eltern und der Schulleitung.',
      },
    },
    // ── Der Wald ───────────────────────────────────────────────────────────────────────────────────────────────────
    '2:habitats-adaptations': {
      title: 'Die Stockwerke des Waldes',
      objective: 'Die Kinder benennen die Stockwerke des Waldes von unten nach oben (Wurzelschicht, Moosschicht, Krautschicht, Strauchschicht, Baumschicht), ordnen Pflanzen und Pilze ihnen zu und erklären, wie Tiere an ihren Lebensraum angepasst sind (der Specht mit dem Schnabel, das Eichhörnchen mit dem buschigen Schwanz).',
      routine: 'Tag 1: Ihr geht in einen Wald in der Nähe oder an einen Waldrand. In Gruppen sucht jede ein Stockwerk: Moos befühlen, Farn und Kräuter suchen, Sträucher messen, an Bäumen hochschauen, an einer umgefallenen Wurzel die Wurzelschicht sehen. Jede Gruppe sammelt etwas Erlaubtes vom Boden (ein Blatt, ein Stück Moos, einen Zapfen). Tag 2: Ihr baut mit den Funden ein Stockwerk-Plakat, dann tragen die Kinder auf dem Blatt die Buchstaben der Stockwerke ein.',
      note: {
        mistake: 'Kinder halten die Baumschicht für die unterste, weil die Bäume am Boden anfangen. Den Haselstrauch ordnen sie der Baumschicht zu, weil er hoch ist. Pilze kennen sie nicht als Teil der Moosschicht oder Bodenschicht.',
        words: 'Sag: „Wir zählen die Stockwerke wie in einem Haus von unten nach oben.“ Frage: „Wie hoch wird es? Bis zu deinem Knie, bis über deinen Kopf oder bis weit über das Dach?“ Zum Moos: „Es hält Wasser fest wie ein Schwamm.“',
        watch: 'Die Buchstaben im Waldbild sind auf jeder Stufe anders verteilt: Lass die Kinder immer im Bild nachsehen, nicht aus dem Gedächtnis eintragen. Das leichtere Blatt hat drei Stockwerke und drei Tiere, das Blatt für alle fünf Stockwerke und vier Pflanzen oder Pilze, das schwerere prüft Sätze und fragt, warum das Moos wichtig ist. Im Wald werden keine Pilze angefasst oder gegessen, und es wird nichts von lebenden Pflanzen abgerissen.',
      },
    },
    '3:forest-food-web': {
      title: 'Nahrungsnetz im Wald und der Mensch',
      objective: 'Die Kinder legen Nahrungsketten im Wald (Eichel, Maus, Fuchs oder Eule), verbinden sie zu einem Nahrungsnetz mit Pfeilen vom Gefressenen zum Fresser, sagen voraus, was passiert, wenn ein Glied fehlt, und unterscheiden, was den Wald schützt und was ihm schadet.',
      routine: 'Tag 1: Jedes Kind hängt sich eine Karte um (Eiche, Maus, Eichhörnchen, Eule, Fuchs). Mit einem Wollknäuel verbindet ihr, wer wen frisst, bis ein Netz entsteht. Dann lässt das Mäusekind seinen Faden los: Welche Fäden werden locker? Ihr sammelt, was Menschen im Wald tun, das schützt oder schadet. Tag 2: Die Kinder ordnen auf dem Blatt die Ketten, kreuzen an, was passiert, und zeichnen ein eigenes Nahrungsnetz.',
      note: {
        mistake: 'Kinder zeichnen die Pfeile vom Fresser zum Futter. Sie glauben, ohne Mäuse gäbe es mehr Eulen, weil die Eulen dann „Platz haben“. Manche meinen, die Eule fresse Eicheln.',
        words: 'Sag: „Der Pfeil zeigt vom Gefressenen zum Fresser. Lies ihn als ‚wird gefressen von‘.“ Frage: „Wenn die Mäuse fehlen, was fressen dann die Eulen?“ Zum Schutz: „Was tun wir, damit der Wald gesund bleibt?“',
        watch: 'Das leichtere Blatt hat eine Kette und vier Taten zum Ankreuzen, das Blatt für alle eine Kette, die Frage, was passiert, wenn ein Tier fehlt, und sechs Taten, das schwerere prüft drei Sätze und lässt ein Netz aus fünf Gliedern zeichnen. Im Wald gilt: kein Feuer, Müll wieder mitnehmen, auf den Wegen bleiben.',
      },
    },
    '3:compare-habitats': {
      title: 'Lebensräume vergleichen: Wald, Wiese und Teich',
      objective: 'Die Kinder messen an drei Lebensräumen die Temperatur, lesen Thermometer in °C ab, rechnen Unterschiede aus, beobachten kleine Tiere mit der Becherlupe und setzen sie wieder zurück.',
      routine: 'Tag 1: Ihr messt mit drei Thermometern zur gleichen Zeit im Schatten der Bäume, auf der offenen Wiese und am Ufer eines Teichs oder Bachs (mit Abstand zum Wasser) und schreibt die Werte auf. Mit Becherlupen beobachten die Kinder ein kleines Tier und setzen es genau dort zurück. Tag 2: Ihr vergleicht die Messungen an der Tafel und überlegt, warum es im Wald kühler ist. Die Kinder bearbeiten das Blatt und zeichnen ihr Tier.',
      note: {
        mistake: 'Kinder lesen das Thermometer am oberen Ende ab statt dort, wo die Flüssigkeit endet. Sie halten das Thermometer in die Sonne, wenn sie den Schatten messen sollen, oder lesen sofort ab, ohne zu warten. Beim Unterschied rechnen sie die beiden Temperaturen zusammen.',
        words: 'Sag: „Warte eine Minute, bis die Säule stillsteht. Dann liest du ab, wo sie endet.“ Frage: „Um wie viel Grad ist es auf der Wiese wärmer als im Wald? Rechne: größere Zahl minus kleinere.“ Zu den Tieren: „Wir schauen sie an und bringen sie zurück.“',
        watch: 'Das leichtere Blatt liest drei Thermometer ab, das Blatt für alle rechnet zwei Unterschiede, das schwerere rechnet einen Unterschied, prüft Sätze über Thermometer, Becherlupe und Tiere und lässt ein Tier zeichnen. Am Wasser gehen die Kinder nur mit Erwachsenen und mit Abstand zum Ufer; nach dem Ausflug Hände waschen.',
      },
    },
    '3:life-cycles-compare': {
      title: 'Vom Laich zum Frosch',
      objective: 'Die Kinder beschreiben die Entwicklung des Frosches vom Laich über die Kaulquappe ohne Beine bis zum Frosch, vergleichen sie mit der Entwicklung des Schmetterlings (Ei, Raupe, Puppe, Schmetterling) und entscheiden bei Sätzen, ob sie für den Frosch, den Schmetterling oder beide stimmen.',
      routine: 'Tag 1: Du zeigst Fotos oder einen kurzen Film von Froschlaich, Kaulquappen mit und ohne Beine und jungen Fröschen. Die Kinder legen Bildkarten in die Reihenfolge und daneben die Karten vom Schmetterling. Ihr sucht gemeinsam: Was ist gleich, was ist anders? Tag 2: Die Kinder kreuzen auf dem Blatt bei jedem Satz Frosch, Schmetterling oder beide an.',
      note: {
        mistake: 'Kinder kreuzen bei Sätzen wie „Es schlüpft aus einem Ei“ nur ein Tier an, obwohl der Satz für beide stimmt. Sie denken, die Kaulquappe sei ein Fisch, weil sie im Wasser lebt und keine Beine hat. Die Puppe ordnen sie dem Frosch zu.',
        words: 'Sag: „Lies jeden Satz zweimal: einmal für den Frosch, einmal für den Schmetterling.“ Frage: „Stimmt der Satz für beide? Dann kreuzt du beide an.“ Zur Kaulquappe: „Sie atmet zuerst mit Kiemen wie ein Fisch und bekommt später Beine und Lungen.“',
        watch: 'Das Blatt gibt es als ein Blatt für alle mit Sätzen zu Ei, Puppe, Beinen, Wasser und Futter. Laich und Kaulquappen dürfen in Deutschland nicht aus der Natur geholt werden: Alle heimischen Amphibien stehen unter Schutz. Beobachtet sie am Teich oder auf Fotos.',
      },
    },
    // ── Vom Korn zum Brot: Getreide und Kartoffel ──────────────────────────────────────────────────────────────────
    '3:grain-types': {
      title: 'Getreidearten erkennen',
      objective: 'Die Kinder erkennen Weizen, Roggen, Gerste, Hafer und Mais an ihren Ähren oder Rispen, benennen die Teile der Getreidepflanze (Wurzel, Halm mit Knoten, Blatt, Ähre, Korn) und wissen, dass Getreide ein Gras ist.',
      routine: 'Tag 1: Du bringst Ähren von Weizen, Roggen und Gerste und eine Haferrispe mit (vom Feldrand nach Rücksprache mit dem Landwirt, aus dem Bastelladen oder als Bild) und dazu die Körner in Schälchen. Die Kinder befühlen die Grannen, zählen Knoten am Halm, reiben Körner aus und vergleichen. Ihr legt die Körner auf ein Plakat zu den Ähren. Tag 2: Die Kinder verbinden auf dem Blatt die Ähren mit ihren Namen und beschriften die Getreidepflanze.',
      note: {
        mistake: 'Kinder verwechseln Gerste und Roggen, weil beide lange Grannen haben: Die Gerste hat die längsten, sehr dicht stehenden Grannen. Den Hafer erkennen sie nicht, weil er keine Ähre, sondern eine Rispe hat. Getreide halten sie für ein Gemüse.',
        words: 'Sag: „Getreide ist ein Gras. Seine Körner essen wir als Mehl, Flocken oder Brot.“ Frage: „Sitzen die Körner eng an einer Ähre, oder hängen sie einzeln an feinen Ästchen wie beim Hafer?“ Zum Halm: „Fühl die Knoten. Sie machen den Halm stabil.“',
        watch: 'Das leichtere Blatt hat drei Getreidearten und vier Teile der Pflanze, das Blatt für alle sechs Teile und drei Getreidearten, das schwerere vier Getreidearten, Sätze über Getreide und die Frage, welches Getreide eine Rispe hat. Grannen können pieken: nicht in die Nähe der Augen. Kinder mit Zöliakie oder Getreideallergie fassen Körner nur nach Absprache an und essen nichts.',
      },
    },
    '3:grain-to-bread': {
      title: 'Vom Korn zum Brot',
      objective: 'Die Kinder ordnen den Weg vom Korn zum Brot (säen, wachsen und reifen, Mähdrescher, Mühle, Teig kneten, backen), vergleichen die Bäckerei mit der Brotfabrik und backen oder mahlen selbst ein Stück dieses Weges.',
      routine: 'Tag 1: Ihr mahlt Weizenkörner mit einer Handmühle oder zerreibt sie zwischen zwei Steinen und vergleicht das grobe Mehl mit Mehl aus der Tüte. Wenn eine Küche da ist, knetet ihr aus Mehl, Wasser, Salz und Hefe einen Teig und backt kleine Brötchen; sonst besucht ihr eine Bäckerei. Tag 2: Die Kinder ordnen auf dem Blatt die Schritte und kreuzen an, was in der Bäckerei und was in der Brotfabrik geschieht.',
      note: {
        mistake: 'Kinder setzen die Mühle vor den Mähdrescher oder lassen das Wachsen weg. Sie denken, in der Bäckerei werde alles mit Maschinen gemacht und in der Fabrik alles mit der Hand. Manche meinen, der Mähdrescher backe das Brot.',
        words: 'Sag: „Zuerst wächst das Korn auf dem Feld, dann wird es geerntet, gemahlen, zu Teig geknetet und gebacken.“ Frage: „Was passiert in der Mühle? Was macht der Mähdrescher?“ Zur Fabrik: „Woran erkennst du die Fabrik: an vielen gleichen Broten und an Maschinen.“',
        watch: 'Das leichtere Blatt ordnet vier Schritte, das Blatt für alle sechs, das schwerere prüft drei Sätze und lässt einen Unterschied zwischen Bäckerei und Brotfabrik aufschreiben. Beim Backen: heißer Ofen nur durch dich, Kinder mit Allergien oder Zöliakie essen nichts, Hände vorher waschen.',
      },
    },
    '2:plant-parts': {
      title: 'Die Kartoffel: Anbau und Verwendung',
      objective: 'Die Kinder benennen die Teile der Kartoffelpflanze (Knolle, Stängel, Blatt, Blüte, Frucht, Wurzel), wissen, dass nur die gekochte Knolle essbar ist und die grünen Früchte, die Blätter und grüne Stellen der Knolle giftig sind, ordnen den Anbau vom Frühling bis zur Ernte und ordnen auch bei anderen Lebensmitteln zu, welchen Teil der Pflanze wir essen.',
      routine: 'Tag 1: Ihr legt im Frühling eine Saatkartoffel in einen großen Eimer mit Erde oder ins Schulbeet, oder du bringst eine ganze Kartoffelpflanze mit Knollen mit. Die Kinder suchen die Augen an einer Kartoffel, sehen Triebe an einer alten Kartoffel und beschriften eine gezeichnete Pflanze. Tag 2: Die Kinder bearbeiten das Blatt und sortieren mitgebrachte Lebensmittel danach, ob wir Wurzel, Stängel, Blatt, Blüte, Frucht oder Samen essen.',
      note: {
        mistake: 'Kinder halten die Kartoffel für die Wurzel oder für die Frucht der Pflanze; die Knolle ist ein verdickter unterirdischer Spross, und die Früchte sind die kleinen grünen Beeren nach der Blüte. Sie glauben, Pommes frites und Popcorn seien beide aus Kartoffeln.',
        words: 'Sag: „Die Kartoffel, die wir essen, ist die Knolle. Sie wächst unter der Erde.“ Frage: „Was ist an der Pflanze nach der Blüte gewachsen? Darf man das essen?“ Zu den grünen Stellen: „Grüne Stellen an der Kartoffel schneidet man großzügig weg.“',
        watch: 'Das leichtere Blatt hat vier Teile der Pflanze und drei Fragen zum Essen, das Blatt für alle sechs Teile und vier Fragen, das schwerere ordnet den Anbau in fünf Schritten und fragt, was aus Kartoffeln gemacht wird. Rohe Kartoffeln nicht essen; die grünen Beeren der Pflanze nicht anfassen, sie sind giftig. Das Blatt „Welche Teile der Pflanze essen wir?“ übt dasselbe an anderen Lebensmitteln.',
      },
    },
    '2:where-it-comes-from': {
      title: 'Woher unsere Lebensmittel kommen',
      objective: 'Die Kinder lesen einen Erntekalender, sagen, was bei uns wächst und was von weit her kommt (Ananas, Orange, Banane), und begründen, warum regionales Obst und Gemüse der Jahreszeit einen kurzen Weg hat und besser für die Umwelt ist.',
      routine: 'Tag 1: Du bringst Obst und Gemüse mit Herkunftsschildern mit oder ihr schaut im Supermarkt-Prospekt nach, woher Äpfel, Bananen und Erdbeeren kommen. Auf einer großen Karte stecken die Kinder Fähnchen in die Herkunftsländer und verbinden sie mit eurem Ort. Tag 2: Die Kinder lesen auf dem Blatt den Erntekalender, kreuzen an, was bei uns wächst, und stellen einen Einkaufskorb für den Herbst zusammen.',
      note: {
        mistake: 'Kinder denken, alles im Supermarkt wachse auch bei uns, weil es dort das ganze Jahr liegt. Beim Erntekalender lesen sie die falsche Zeile oder den falschen Monat ab. Äpfel im Januar halten sie für importiert; sie kommen oft aus dem Lager der Region.',
        words: 'Sag: „Grün im Kalender heißt: Jetzt wird bei uns geerntet.“ Frage: „Wie weit war der Weg bis zu uns? Mit welchem Fahrzeug kam es?“ Zum Lager: „Äpfel werden im Herbst geerntet und kühl gelagert. So gibt es sie den ganzen Winter aus der Region.“',
        watch: 'Das leichtere Blatt hat den Kalender mit Bildern und drei Fragen, das Blatt für alle den Kalender ohne Bilder und vier Fragen, das schwerere zwei Fragen, Sätze und den Einkaufskorb. Sprich wertfrei: Bananen und Orangen sind nicht verboten, sie wachsen nur nicht bei uns.',
      },
    },
    // ── Wasser: fest, flüssig, gasförmig ───────────────────────────────────────────────────────────────────────────
    '3:changes-of-state': {
      title: 'Eis, Wasser, Wasserdampf',
      objective: 'Die Kinder beobachten in einem Versuch, wie Eis schmilzt, Wasser verdunstet und Wasserdampf an einer kalten Fläche kondensiert, benennen die drei Zustände (fest, flüssig, gasförmig) und die vier Fachwörter (schmelzen, gefrieren, verdunsten, kondensieren) und wissen, dass Wasser bei 0 °C gefriert und bei 100 °C kocht.',
      routine: 'Tag 1: Jede Gruppe legt einen Eiswürfel auf einen Teller und schreibt ihre Vermutung auf. Nach einer Stunde schaut ihr nach. Du hältst über eine Schüssel mit heißem Wasser einen kalten Topfdeckel: Tropfen bilden sich. Tag 2: Ihr stellt eine flache Schale mit Wasser auf die Fensterbank und markiert den Wasserstand mit einem Stift; ein Glas Wasser kommt ins Gefrierfach. Tag 3: Ihr vergleicht den Wasserstand in der Schale und holt das Eis heraus. Die Kinder füllen das Versuchsprotokoll aus und ordnen die Fachwörter zu.',
      note: {
        mistake: 'Kinder glauben, Wasser verdunste nur, wenn es kocht. Wasserdampf halten sie für den weißen Nebel über dem Topf; der ist aber schon wieder kondensiertes Wasser, der echte Wasserdampf ist unsichtbar. Die Tropfen am kalten Deckel halten sie für Wasser, das durch den Deckel gekommen ist.',
        words: 'Sag: „Wasser verdunstet auch ohne zu kochen, nur langsamer. Die Pfütze verschwindet in der Sonne.“ Frage: „Woher kommen die Tropfen am kalten Deckel?“ Zu den Fachwörtern: „Schmelzen: fest wird flüssig. Gefrieren: flüssig wird fest.“',
        watch: 'Das leichtere Blatt verbindet die vier Fachwörter und hat drei Beispiele, das Blatt für alle sechs Beispiele und vier Sätze, das schwerere ist ein Versuchsprotokoll mit Vermutung, Beobachtung und Fachwort und hat vier Sätze. Heißes Wasser und den Deckel über dem Dampf hältst nur du; Wasserdampf verbrüht.',
      },
    },
    '3:water-cycle': {
      title: 'Der Wasserkreislauf und das Wetter',
      objective: 'Die Kinder beschreiben den Wasserkreislauf mit den Fachwörtern verdunsten, kondensieren, Niederschlag und versickern, beschriften ein Bild des Kreislaufs und lesen eine Wettervorhersage mit Symbolen und Höchsttemperaturen.',
      routine: 'Tag 1: Ihr baut einen Wasserkreislauf im Glas: etwas warmes Wasser in ein großes Glas, Frischhaltefolie darüber, obendrauf Eiswürfel. Nach einigen Minuten bilden sich unter der Folie Tropfen, die zurückfallen. Ihr zeichnet den Weg des Wassers an der Tafel. Tag 2: Die Kinder lesen auf dem Blatt eine Wettervorhersage, verbinden die Fachwörter mit ihrer Bedeutung und beschriften das Bild des Wasserkreislaufs.',
      note: {
        mistake: 'Kinder denken, Wolken seien aus Rauch oder Watte oder bestünden aus Wasserdampf; sie bestehen aus winzigen Wassertröpfchen. Grundwasser halten sie für Wasser in der Luft. Bei der Vorhersage lesen sie die Temperatur eines anderen Tages ab.',
        words: 'Sag: „Das Wasser geht nicht verloren. Es verdunstet, bildet Wolken, fällt als Niederschlag und versickert oder fließt ins Meer.“ Frage: „Woraus bestehen Wolken?“ Zur Vorhersage: „Fahr mit dem Finger in der Spalte des Tages nach unten.“',
        watch: 'Das leichtere Blatt hat drei Tage Vorhersage und drei Fachwörter, das Blatt für alle fünf Tage, eine Rechnung und vier Fachwörter, das schwerere die Fachwörter, drei Sätze und drei Tage. Das Beschriftungsblatt hat einen Wörterkasten mit Verdunstung, Kondensation, Niederschlag und Sammlung. Heißes Wasser für das Glas nur so warm, dass man es anfassen kann.',
      },
    },
    '3:investigation': {
      title: 'Schwimmen und Sinken: einen Versuch planen',
      objective: 'Die Kinder planen einen eigenen Versuch zum Schwimmen und Sinken: Sie wählen eine Frage (Schwimmt eine Orange mit und ohne Schale? Wie viele Würfel trägt ein Knetboot?), schreiben eine Vermutung, führen den Versuch durch, halten fest, was passiert ist, und schreiben auf, was sie herausgefunden haben.',
      routine: 'Tag 1: Jede Gruppe hat eine Wanne mit Wasser, eine Orange, Knete und kleine Würfel. Die Gruppen wählen eine der Fragen und schreiben ihre Vermutung auf. Dann führen sie den Versuch durch: die Orange erst mit Schale, dann geschält ins Wasser legen, oder aus Knete ein Boot formen und Würfel hineinlegen, bis es sinkt. Tag 2: Die Gruppen stellen ihr Ergebnis vor und erklären, was sie herausgefunden haben.',
      note: {
        mistake: 'Kinder schreiben die Vermutung erst nach dem Versuch oder passen sie an. Beim Knetboot ändern sie die Form zwischen den Versuchen und vergleichen dann nicht dasselbe. Sie denken, schwere Dinge gingen immer unter.',
        words: 'Sag: „Erst vermuten, dann prüfen. Deine Vermutung darf falsch sein.“ Frage: „Was hast du beobachtet? Was hast du daraus herausgefunden?“ Zur Orange: „Die Schale hat viele kleine Luftbläschen. Was passiert ohne sie?“',
        watch: 'Das Protokoll gibt es als ein Blatt für alle: Frage, Vermutung, Bild und Ergebnis. Achte darauf, dass die Kinder ihr Ergebnis aus dem Versuch begründen, nicht aus dem, was sie schon wussten. Verschüttetes Wasser sofort aufwischen.',
      },
    },
    '3:save-water': {
      title: 'Wasser ist kostbar: schützen und sparen',
      objective: 'Die Kinder unterscheiden, was Wasser spart oder verschwendet, rechnen mit Litern (Vollbad etwa 150 Liter, kurze Dusche etwa 40 bis 50 Liter), wissen, dass nur ein kleiner Teil des Wassers der Erde Süßwasser ist, und kennen Wege, Wasser nicht zu verschmutzen (Altöl und alte Medikamente nie in Toilette oder Gully).',
      routine: 'Tag 1: Ihr füllt eimerweise Wasser ab, bis ihr euch vorstellen könnt, wie viel 50 Liter sind (fünf Zehn-Liter-Eimer), und vergleicht mit einem Vollbad. Du zeigst mit einer großen Flasche Wasser und einem Teelöffel, wie wenig davon Süßwasser ist, das wir trinken können. Tag 2: Die Kinder kreuzen auf dem Blatt an, was Wasser spart, rechnen und schreiben drei Sparideen für zu Hause.',
      note: {
        mistake: 'Kinder meinen, bei uns gebe es Wasser ohne Ende, weil es immer aus dem Hahn kommt. Beim Rechnen vergessen sie, die Anzahl der Spülungen oder Duschen zu multiplizieren. Medikamente in die Toilette zu werfen, halten sie für ordentliches Entsorgen.',
        words: 'Sag: „Das meiste Wasser der Erde ist Salzwasser im Meer. Nur ein kleiner Teil ist Süßwasser.“ Frage: „Wie viele Liter sparst du bei einer Spülung? Und bei drei?“ Zum Verschmutzen: „Was in die Toilette oder den Gully kommt, landet im Abwasser.“',
        watch: 'Das leichtere Blatt hat vier Taten und eine Rechnung mit Bad und Dusche, das Blatt für alle fünf Taten und zwei Rechnungen mit Litern, das schwerere fragt, was Wasser verschmutzt oder schützt, prüft Sätze und lässt drei Sparideen schreiben. Bewerte nicht, wie oft eine Familie badet.',
      },
    },
    // ── Magnete und elektrischer Strom ─────────────────────────────────────────────────────────────────────────────
    '3:magnet-poles': {
      title: 'Magnete: Pole und Kraft',
      objective: 'Die Kinder zeigen, dass gleiche Pole sich abstoßen und verschiedene sich anziehen, dass die Kraft eines Magneten durch Papier wirkt und mit der Entfernung schwächer wird, dass ein Magnet nicht alle Metalle anzieht, und lesen eine Messung ab, welcher Magnet am stärksten zieht.',
      routine: 'Tag 1: Jedes Paar hat zwei Stabmagnete mit rot markiertem Nordpol und grün markiertem Südpol. Die Kinder schieben Nord an Nord, Süd an Süd und Nord an Süd und spüren, was passiert. Dann ziehen sie eine Büroklammer durch ein Blatt Papier und durch das Tischbrett. Tag 2: Jede Gruppe misst mit einem Lineal, aus welcher Entfernung ihr Magnet eine Büroklammer anzieht, und trägt die Werte in eine Tabelle; danach bearbeiten die Kinder das Blatt.',
      note: {
        mistake: 'Kinder denken, ein größerer Magnet sei immer stärker. Sie glauben, ein Magnet ziehe aus der Ferne stärker, weil die Büroklammer dann schneller „fliegt“. Dass ein Magnet alle Metalle anzieht, halten sie für sicher.',
        words: 'Sag: „Gleiche Pole stoßen sich ab, verschiedene Pole ziehen sich an.“ Frage: „Was passiert, wenn du den Magneten umdrehst?“ Zur Messung: „Welcher Magnet zieht die Büroklammer schon aus der größten Entfernung an? Der ist am stärksten, auch wenn er klein ist.“',
        watch: 'Das leichtere Blatt hat drei Magnetpaare und zwei Sätze, das Blatt für alle vier Paare und eine Messtabelle, das schwerere zwei Paare, zwei Sätze und eine zweite Messtabelle. Die Werte der Tabelle wechseln von Blatt zu Blatt: Lass die Kinder immer die Zentimeter vergleichen, nicht die Größe der Magnete. Magnete weg von Tablets, Handys und Bankkarten; kleine starke Magnete nicht in Reichweite jüngerer Geschwister, zähle sie nach der Stunde.',
      },
    },
    '3:electric-circuit': {
      title: 'Ein Stromkreis: Leiter und Nichtleiter',
      objective: 'Die Kinder bauen mit Batterie, Lämpchen, Kabeln und Schalter einen geschlossenen Stromkreis, erkennen, dass das Lämpchen nur bei geschlossenem Kreis leuchtet, testen, welche Stoffe den Strom leiten, und kennen die Schaltzeichen für Lampe, Batterie, offenen und geschlossenen Schalter.',
      routine: 'Tag 1: Jede Gruppe hat eine 4,5-Volt-Flachbatterie, ein Lämpchen in einer Fassung und zwei Kabel mit Krokodilklemmen. Die Kinder probieren, bis das Lämpchen leuchtet, und zeichnen ihren Stromkreis. Tag 2: Ihr baut einen Schalter aus einer Büroklammer und zwei Musterklammern auf Pappe ein und zeichnet den Kreis mit Schaltzeichen. Tag 3: Die Gruppen bauen eine Prüfstrecke mit einer Lücke und testen Wollfaden, Plastiklineal, Holz, Glas, Büroklammer, Alufolie und Bleistiftmine. Die Kinder tragen die Ergebnisse auf dem Blatt ein.',
      note: {
        mistake: 'Kinder schließen nur ein Kabel an und erwarten, dass Strom aus der Batterie „in die Lampe läuft“. Den offenen Schalter halten sie für „an“, weil er offen steht wie eine Tür. Manche denken, Strom fließe auch durch Holz, weil Bäume Wasser enthalten.',
        words: 'Sag: „Strom fließt nur in einem geschlossenen Kreis: von der Batterie durch die Lampe und zurück.“ Frage: „Wo ist die Lücke im Kreis?“ Zum Schalter: „Ist der Schalter offen, ist der Kreis unterbrochen, und das Lämpchen geht aus.“',
        watch: 'Das leichtere Blatt hat drei Schaltzeichen und zwei Stromkreise, das Blatt für alle vier Stromkreise und das Zeichen der Batterie, das schwerere fragt bei fünf Stoffen, ob sie leiten, und prüft vier Sätze über den Stromkreis und die Sicherheit. Experimentiert nur mit Batterien bis 4,5 Volt. Eine Batterie nie mit einem Kabel direkt von Pol zu Pol verbinden: Sie wird heiß.',
      },
    },
    '3:electricity-safety': {
      title: 'Sicher mit Strom umgehen',
      objective: 'Die Kinder finden Gefahren durch Strom im Alltag (ein Föhn neben der vollen Badewanne, ein Drachen nahe an einer Stromleitung, ein Kind auf einem Strommast oder Bahnwaggon), kennen die Regeln dazu, ziehen einen Stecker am Stecker heraus und unterscheiden die ungefährliche Spielzeugbatterie von der lebensgefährlichen Steckdose.',
      routine: 'Tag 1: Du zeigst ein großes Wimmelbild oder Fotos mit Gefahren durch Strom. Die Kinder suchen sie in Paaren und begründen. Ihr sprecht über die Bahn: Die Oberleitung hat 15.000 Volt, und der Strom kann schon ohne Berührung überspringen. Du zeigst, wie man einen Stecker richtig herauszieht. Tag 2: Die Kinder suchen auf dem Blatt die vier Gefahren, verbinden sie mit den Regeln und schreiben, warum ein Drachen nicht nahe an eine Stromleitung gehört.',
      note: {
        mistake: 'Kinder glauben, auf einen abgestellten Bahnwaggon zu klettern sei sicher, weil kein Zug fährt; die Oberleitung steht trotzdem unter Strom. Sie halten die Batterie im Spielzeug für so gefährlich wie die Steckdose oder umgekehrt die Steckdose für so harmlos wie die Batterie. Ein kaputtes Gerät wollen sie selbst aufschrauben.',
        words: 'Sag: „Die Steckdose und Stromleitungen sind lebensgefährlich. Mit einer kleinen Batterie darfst du Versuche machen.“ Frage: „Warum ist ein Föhn neben der vollen Badewanne gefährlich?“ Zur Bahn: „Auf Waggons und Masten klettere ich nie, auch wenn kein Zug fährt.“',
        watch: 'Alle Stufen beginnen mit dem Suchbild der vier Gefahren; das leichtere Blatt verbindet drei Gefahren mit ihren Regeln, das Blatt für alle dazu zwei Sätze, das schwerere vier Sätze und eine schriftliche Begründung. Hängt ein Drachen in einer Stromleitung, holt ihn niemand selbst herunter; Erwachsene rufen den Netzbetreiber, bei Gefahr die 112.',
      },
    },
    '3:energy-sources': {
      title: 'Strom erzeugen und Energie sparen',
      objective: 'Die Kinder unterscheiden erneuerbare Energiequellen (Sonne, Wind, Wasser) von solchen, die einmal zu Ende gehen (Kohle, Erdöl, Erdgas), erklären, wie ein Windrad Strom macht, und finden Wege, Energie zu sparen (Licht aus, kurz und kräftig lüften, Fahrrad statt Auto).',
      routine: 'Tag 1: Ihr pustet ein Papierwindrad an und verbindet, wenn vorhanden, ein kleines Solarmodul mit einem Motor oder einem Lämpchen: Es läuft nur, wenn Licht darauf fällt. Ihr sammelt, woraus in Deutschland Strom gemacht wird, und sortiert die Karten in „erneuerbar“ und „geht einmal zu Ende“. Tag 2: Die Kinder bearbeiten das Blatt und schreiben eine Sparidee für die Schule auf ein Klassenplakat.',
      note: {
        mistake: 'Kinder denken, der Wind puste Strom direkt in die Steckdose, oder eine Solaranlage mache nachts Strom. Kohle und Erdöl halten sie für unerschöpflich, weil es sie schon immer gibt. Kippfenster halten sie für sparsames Lüften.',
        words: 'Sag: „Der Wind dreht die Flügel, und ein Generator im Windrad macht daraus Strom.“ Frage: „Kann das eines Tages zu Ende gehen?“ Zum Lüften: „Lieber kurz und kräftig mit ganz offenem Fenster als den ganzen Tag gekippt.“',
        watch: 'Das leichtere Blatt hat vier Energiequellen und vier Taten, das Blatt für alle fünf Quellen, die Frage nach dem Windrad und drei Taten, das schwerere prüft drei Sätze über Energiequellen, hat vier Taten und fragt nach einer Sparidee für die Schule. Solarmodul und Motor nur mit Kleinspannung.',
      },
    },
    // ── Gesund bleiben: Sinne, Erste Hilfe, Grenzen ────────────────────────────────────────────────────────────────
    '3:the-eye': {
      title: 'Das Auge',
      objective: 'Die Kinder benennen die Teile des Auges (Augenbraue, Wimpern, Lid, Iris, Pupille), beobachten, dass die Pupille im Dunkeln groß und im Hellen klein wird, wissen, dass die Pupille Licht ins Auge lässt, und kennen Regeln zum Schutz der Augen.',
      routine: 'Tag 1: Die Kinder schauen sich in Paaren gegenseitig in die Augen, während eines die Augen eine halbe Minute mit den Händen bedeckt und dann öffnet: Die Pupille ist erst groß und wird dann schnell kleiner. Mit einem Handspiegel benennen sie die Teile ihres eigenen Auges. Tag 2: Die Kinder beschriften das Auge auf dem Blatt und kreuzen an, welches Auge gerade im Dunkeln ist.',
      note: {
        mistake: 'Kinder halten die Pupille für einen schwarzen Fleck auf dem Auge statt für eine Öffnung. Die Iris nennen sie „das Bunte“ und verwechseln sie mit der Pupille. Wenn etwas ins Auge fliegt, reiben sie kräftig.',
        words: 'Sag: „Die Pupille ist ein Loch, durch das Licht ins Auge fällt. Im Dunkeln wird sie groß, damit mehr Licht hineinkommt.“ Frage: „Welcher Teil hat die Farbe deiner Augen?“ Zum Fremdkörper: „Nicht reiben. Blinzeln und einem Erwachsenen Bescheid sagen.“',
        watch: 'Das leichtere Blatt hat drei Teile des Auges und zwei Sätze, das Blatt für alle fünf Teile und die Frage, was die Pupille macht, das schwerere drei Sätze über das Auge und dieselbe Frage zur Pupille. Mit Taschenlampen nicht in Augen leuchten, mit Laserpointern nie: Ein Laserpointer kann das Auge dauerhaft schädigen.',
      },
    },
    '2:healthy-habits-why': {
      title: 'Den Körper schützen: Lärm, Sonne, Drogen',
      objective: 'Die Kinder begründen, warum gesunde Gewohnheiten helfen (Händewaschen, Zähneputzen, Schlaf, Bewegung, Sonnenschutz), schützen Ohren, Haut und Augen vor Lärm und Sonne und wissen, dass Rauchen und Alkohol für Kinder besonders schädlich sind und Kinder in Deutschland keine Zigaretten kaufen dürfen.',
      routine: 'Tag 1: Du spielst über einen Lautsprecher leise Musik und drehst langsam lauter; die Kinder zeigen mit der Hand, ab wann es unangenehm wird. Ihr sammelt, was die Ohren, die Haut und die Augen schützt. Danach sprecht ihr darüber, was ihr sagen könnt, wenn euch jemand eine Zigarette anbietet, und übt einen Satz. Tag 2: Die Kinder bearbeiten das Blatt und verbinden Gewohnheiten mit ihrem Grund.',
      note: {
        mistake: 'Kinder halten laute Musik im Kopfhörer für harmlos, weil niemand anderes sie hört. Einen leichten Sonnenbrand finden sie gesund, „weil man dann braun wird“. Beim Thema Rauchen erzählen manche von Eltern, die rauchen, und schämen sich.',
        words: 'Sag: „Lärm kann die Ohren für immer schädigen. Stell die Musik leise.“ Frage: „Was schützt die Haut, was die Augen, was den Kopf?“ Zum Anbieten: „Du kannst einfach Nein sagen: ‚Nein danke, ich rauche nicht.‘“',
        watch: 'Das leichtere Blatt verbindet Sonnenschutz und Körperteil und hat vier Taten und das Rauchverbotsschild, das Blatt für alle sechs Taten und zwei Sätze, das schwerere drei Sätze zu Alkohol und Sonnenbrand und den eigenen Satz. Sprich über Rauchen ohne die Eltern einzelner Kinder zu bewerten: Erwachsene treffen ihre eigenen Entscheidungen, die Gefahr ist für Kinder aber besonders groß.',
      },
    },
    '2:emergency-call#erste-hilfe': {
      title: 'Erste Hilfe bei kleinen Verletzungen',
      objective: 'Die Kinder helfen bei kleinen Verletzungen richtig (Schürfwunde: Pflaster auf die saubere Wunde; Beule: mit einem kalten, nassen Tuch kühlen; Nasenbluten: Kopf nach vorn, Nase zusammendrücken), holen bei größeren Verletzungen einen Erwachsenen und wählen im Notfall die 112.',
      routine: 'Tag 1: Ihr lasst euch von der Schulsanitätsgruppe, der Sekretärin mit dem Erste-Hilfe-Kasten oder einer Mutter oder einem Vater aus einem Gesundheitsberuf den Verbandskasten zeigen. In Paaren üben die Kinder an Kuscheltieren: Pflaster kleben, kühlen, das Nasenbluten-Kind richtig hinsetzen. Ihr wiederholt die fünf W-Fragen des Notrufs. Tag 2: Die Kinder verbinden auf dem Blatt jede Verletzung mit der Hilfe und malen das Telefon mit der 112.',
      note: {
        mistake: 'Bei Nasenbluten legen Kinder den Kopf in den Nacken, dann läuft das Blut in den Rachen. Sie kleben ein Pflaster auf eine schmutzige Wunde. Bei einer Beule nehmen sie Eis direkt auf die Haut.',
        words: 'Sag: „Bei Nasenbluten: Kopf nach vorn, Nase zusammendrücken, ein kaltes Tuch in den Nacken.“ Frage: „Was tust du zuerst, bevor du ein Pflaster klebst?“ Zum Holen: „Wenn es stark blutet oder jemand nicht antwortet, holst du sofort einen Erwachsenen oder wählst die 112.“',
        watch: 'Diese Stunde hat ein Blatt für alle: drei kleine Verletzungen, die Nummer bei Feuer und das Telefon mit der 112. Kinder dürfen kleine Wunden versorgen, aber bei Blut tragen sie Einmalhandschuhe oder holen einen Erwachsenen. Kühlpacks nur in ein Tuch gewickelt auflegen.',
      },
    },
    '3:good-and-bad-secrets': {
      title: 'Mein Körper gehört mir: Gefühle und Grenzen',
      objective: 'Die Kinder unterscheiden gute Geheimnisse, die Freude machen, von schlechten Geheimnissen, die Angst machen oder bedrücken, wissen, dass sie ein schlechtes Geheimnis weitererzählen dürfen, ohne zu petzen, nennen Vertrauenspersonen und kennen die Nummer gegen Kummer 116 111.',
      routine: 'Tag 1: Ihr sammelt Geheimnisse auf Karten, die du vorbereitet hast (eine Überraschung für Oma, ein Versteck mit der Freundin, jemand droht: „Sag es keinem“). Die Kinder legen sie zu einem lachenden oder einem traurigen Gesicht und begründen, wie sie sich dabei fühlen. Ihr übt ein klares Nein mit fester Stimme. Tag 2: Die Kinder bearbeiten das Blatt, schreiben die Nummer gegen Kummer ab und notieren zwei Vertrauenspersonen.',
      note: {
        mistake: 'Kinder halten jedes Geheimnis für etwas, das man nie verraten darf, auch wenn es ihnen Angst macht. Sie glauben, wer Hilfe holt, sei eine Petze. Manche denken, sie müssten jede Umarmung von Verwandten erlauben.',
        words: 'Sag: „Ein gutes Geheimnis macht Freude und wird irgendwann gelüftet. Ein schlechtes Geheimnis macht Angst. Das darfst du immer erzählen.“ Frage: „Wie fühlt sich dieses Geheimnis an?“ Zur Umarmung: „Du darfst Nein sagen, auch zu Verwandten. Du kannst stattdessen winken oder die Hand geben.“',
        watch: 'Alle Stufen haben die Nummer gegen Kummer für Kinder, 116 111, montags bis samstags von 14 bis 20 Uhr, der Anruf kostet nichts und man muss seinen Namen nicht sagen. Das leichtere Blatt hat vier Geheimnisse und zwei Vertrauenspersonen, das Blatt für alle sechs Geheimnisse und zwei Sätze, das schwerere drei Sätze und einen eigenen Satz zum Nein-Gefühl. Erzählt ein Kind etwas Belastendes, höre ruhig zu, versprich nicht, es für dich zu behalten, und wende dich an die Schulleitung und die Kinderschutzfachkraft.',
      },
    },
    // ── Orientierung: Himmelsrichtungen, Karten und Verkehr ────────────────────────────────────────────────────────
    '2:cardinal-directions': {
      title: 'Himmelsrichtungen und Kompass',
      objective: 'Die Kinder ergänzen die Windrose mit Norden, Osten, Süden und Westen, bestimmen mit einem Kompass die Himmelsrichtungen auf dem Schulhof und finden auf einer Karte, was in einer Himmelsrichtung von einem Ort aus liegt.',
      routine: 'Tag 1: Auf dem Schulhof zeigt ein Kompass Norden. Die Kinder legen mit Kreide eine große Windrose auf den Boden und stellen sich auf N, O, S und W. Ihr lernt einen Merksatz für die Reihenfolge im Uhrzeigersinn (zum Beispiel „Nie ohne Seife waschen“). Jedes Kind sagt, was in seiner Richtung liegt. Tag 2: Die Kinder ergänzen auf dem Blatt die Windrosen und finden auf der Karte, was in einer Richtung liegt.',
      note: {
        mistake: 'Kinder vertauschen Osten und Westen, weil sie Westen „links“ und Osten „rechts“ merken, und das gilt nur, wenn Norden oben ist. Sie halten den Kompass schräg oder neben Metall, dann zeigt er falsch.',
        words: 'Sag: „Norden, Osten, Süden, Westen: im Uhrzeigersinn. Nie ohne Seife waschen.“ Frage: „Wo ist Norden? Dann ist Osten rechts davon, wenn du nach Norden schaust.“ Zum Kompass: „Halte ihn flach und weit weg von Metall.“',
        watch: 'Auf der Windrose zeigt die orange Spitze immer nach Norden, auch wenn sie nicht nach oben zeigt: Lass die Kinder zuerst Norden suchen. Das Karten-Blatt hat auf dem leichteren zwei, auf den anderen drei Bilder zur Auswahl. Die Sonne steht mittags bei uns im Süden: Das ist eine gute Kontrolle ohne Kompass.',
      },
    },
    '3:map-scale': {
      title: 'Vom Modell zur Karte: Legende und Maßstab',
      objective: 'Die Kinder lesen Kartenzeichen mit Hilfe der Legende, messen auf einer Karte mit Maßstab (ein Kästchen sind 100 Meter) Entfernungen in Luftlinie, bestimmen Himmelsrichtungen zwischen Orten und beschreiben einen Weg mit Himmelsrichtungen.',
      routine: 'Tag 1: Ihr baut euren Schulhof oder eine Straße mit Bauklötzen als Modell auf einem großen Papier. Von oben zeichnet ihr die Umrisse nach, entfernt die Klötze und erfindet Zeichen für eine Legende. Mit einem Raster auf Folie messt ihr Entfernungen in Kästchen. Tag 2: Die Kinder bearbeiten auf dem Blatt die Karte eines Ortes: Zeichen lesen, Entfernungen bestimmen, Himmelsrichtungen ankreuzen.',
      note: {
        mistake: 'Kinder zählen beim Messen die Kästchen, auf denen die Orte stehen, mit, oder zählen Kästchen schräg. Den Maßstab halten sie für das Alter der Karte oder die Größe des Papiers. Luftlinie verwechseln sie mit dem Weg auf der Straße.',
        words: 'Sag: „Luftlinie heißt: der gerade Weg, wie ein Vogel fliegt.“ Frage: „Wie viele Kästchen liegen zwischen den beiden Zeichen? Wie viele Meter sind das?“ Zum Maßstab: „Er sagt, wie groß die Wirklichkeit im Vergleich zur Karte ist.“',
        watch: 'Das leichtere Blatt hat drei Kartenzeichen und zwei Entfernungen, das Blatt für alle zwei Entfernungen und zwei Himmelsrichtungen, das schwerere eine Entfernung, eine Himmelsrichtung, zwei Sätze zur Karte und einen Weg zum Beschreiben.',
      },
    },
    '3:continents-oceans': {
      title: 'Unser Ort im Landkreis, Land und in Europa',
      objective: 'Die Kinder ordnen ihren Ort vom Kleinsten zum Größten ein (Ort, Landkreis, Bundesland, Deutschland, Europa), wissen, dass Deutschland 16 Bundesländer und neun Nachbarländer hat und Berlin die Hauptstadt ist, unterscheiden Bundesland, Nachbarland und Kontinent und finden die Kontinente und Ozeane auf einer Weltkarte.',
      routine: 'Tag 1: Ihr legt ineinander geschachtelte Kreise aus Seilen auf den Boden: innen euer Ort, dann der Landkreis, euer Bundesland, Deutschland, Europa. Die Kinder stellen sich mit Namenskarten in den richtigen Kreis. Auf einer Deutschlandkarte sucht ihr euer Bundesland und die neun Nachbarländer, auf dem Globus Europa und die anderen Kontinente. Tag 2: Die Kinder ordnen auf dem Blatt die Stufen und kreuzen bei Namen an: Bundesland, Nachbarland oder Kontinent.',
      note: {
        mistake: 'Kinder halten den Landkreis für größer als das Bundesland oder Europa für ein Land. Österreich und die Schweiz ordnen sie als Bundesländer ein, weil dort Deutsch gesprochen wird. Auf der Weltkarte suchen sie Deutschland, ohne Europa zu finden.',
        words: 'Sag: „Unser Ort liegt im Landkreis, der Landkreis im Bundesland, das Bundesland in Deutschland, Deutschland in Europa.“ Frage: „Ist das ein Teil von Deutschland, ein Land neben Deutschland oder ein ganzer Erdteil?“ Zu Österreich: „Dort spricht man Deutsch, aber es ist ein eigenes Land.“',
        watch: 'Das leichtere Blatt hat drei Stufen und fragt nach Hauptstadt und Zahl der Bundesländer, das Blatt für alle fünf Stufen und fünf Namen, das schwerere ordnet die fünf Stufen vom Kleinsten zum Größten, prüft Sätze und hat vier Namen. In kreisfreien Städten gibt es keinen Landkreis: Erkläre das, wenn eure Schule in einer solchen Stadt liegt. Das Weltkarten-Blatt hat sieben Kontinente und fünf Ozeane.',
      },
    },
    '3:safe-bicycle': {
      title: 'Das verkehrssichere Fahrrad',
      objective: 'Die Kinder benennen die Teile eines verkehrssicheren Fahrrads nach der StVZO (zwei voneinander unabhängige Bremsen, Klingel, weißes Vorderlicht, rotes Rücklicht, roter Rückstrahler hinten, weißer Rückstrahler vorn, gelbe Pedal- und Speichenrückstrahler), prüfen ein Fahrrad auf Mängel und kennen Zeichen für Radfahrer.',
      routine: 'Tag 1: Ein Kind oder du bringt ein Fahrrad in die Klasse oder auf den Schulhof. Mit einer Prüfliste geht ihr Teil für Teil durch: Klingel betätigen, beide Bremsen ziehen, Licht einschalten, Rückstrahler mit der Taschenlampe anleuchten. Auf ein Fahrrad mit einem Mangel klebt ihr einen Zettel. Tag 2: Die Kinder beschriften das Fahrrad auf dem Blatt, verbinden die Zeichen und prüfen Sätze.',
      note: {
        mistake: 'Kinder halten den Helm für ein vorgeschriebenes Teil des Fahrrads; er ist nicht Pflicht, schützt aber den Kopf. Sie glauben, eine Bremse reiche. Pedal- und Speichenrückstrahler verwechseln sie oder halten sie für Lichter.',
        words: 'Sag: „Ein verkehrssicheres Fahrrad hat zwei Bremsen, eine Klingel, vorn ein weißes und hinten ein rotes Licht und viele Rückstrahler.“ Frage: „Leuchtet der Rückstrahler selbst, oder wirft er Licht zurück?“ Zum Helm: „Er gehört nicht zum Fahrrad, aber auf deinen Kopf.“',
        watch: 'Das leichtere Blatt hat drei Teile und drei Zeichen, das Blatt für alle fünf Teile, die Frage nach den Bremsen und zwei Sätze, das schwerere ein Fahrrad, dem ein Teil fehlt, dazu die Zeichen und zwei Sätze. Kinder bis acht Jahre müssen mit dem Fahrrad auf dem Gehweg fahren, Kinder bis zehn dürfen es; die Radfahrprüfung kommt meist in Klasse 4. Auf dem Schulhof fahren die Kinder nur nach Absprache.',
      },
    },
    '3:anticipate-traffic-dangers': {
      title: 'Gefahren im Verkehr vorausdenken',
      objective: 'Die Kinder erkennen den toten Winkel eines rechts abbiegenden Lkw, wissen, dass sie dann mit Abstand hinter dem Lkw warten, und sagen voraus, was gleich passieren kann (ein Ball rollt auf die Straße, ein Auto mit weißen Rückfahrlichtern fährt rückwärts, ein Kind auf Inlinern wackelt).',
      routine: 'Tag 1: Auf dem Schulhof stellt ihr mit Kreide einen Lkw in Lebensgröße dar; ein Kind sitzt auf einem Stuhl als Fahrer und hält zwei Handspiegel als Außenspiegel. Die anderen stellen sich rechts neben das Fahrerhaus, davor und dahinter: Wen sieht der Fahrer, wen nicht? Wo es geht, lasst euch von der Polizei oder einem Lkw-Fahrer den toten Winkel an einem echten Fahrzeug zeigen. Tag 2: Die Kinder kreuzen auf dem Blatt an, welches Kind der Fahrer nicht sieht, und verbinden Situationen mit dem, was gleich passieren könnte.',
      note: {
        mistake: 'Kinder glauben, ein Lkw-Fahrer sehe sie, weil sie ihn sehen. Neben dem Fahrerhaus fühlen sie sich sicher, weil sie nah dran sind. Bei Grün gehen sie los, ohne nach abbiegenden Fahrzeugen zu schauen.',
        words: 'Sag: „Siehst du den Fahrer im Spiegel nicht, sieht er dich auch nicht.“ Frage: „Wo wartest du, wenn der Lkw rechts abbiegen will?“ Zum Vorausdenken: „Was könnte gleich passieren? Was machst du dann?“',
        watch: 'Das Bild des abbiegenden Lkw ist auf jeder Stufe anders besetzt: Das Kind im toten Winkel steht nicht immer an derselben Stelle. Das leichtere Blatt hat drei Situationen, das Blatt für alle fragt, wo man wartet, das schwerere prüft Sätze und fragt nach einem Schulweg ohne Abgase. Übt den toten Winkel nur an stehenden Fahrzeugen mit abgeschaltetem Motor.',
      },
    },
    // ── Früher und heute: Zeit und Geschichte ──────────────────────────────────────────────────────────────────────
    '3:timeline-decades': {
      title: 'Zeitleiste: Jahr, Jahrzehnt, Jahrhundert',
      objective: 'Die Kinder ordnen Ereignisse aus ihrer Familie und der Geschichte (der Fall der Berliner Mauer 1989) Jahrzehnten auf einer Zeitleiste zu, rechnen mit Jahren und Jahrzehnten und wissen, dass ein Jahrzehnt 10 und ein Jahrhundert 100 Jahre hat.',
      routine: 'Tag 1: Ihr spannt ein langes Seil durch die Klasse und hängt Karten für die Jahrzehnte von 1930 bis 2030 auf. Die Kinder fragen vorher zu Hause nach Geburtsjahren von Eltern und Großeltern und hängen Zettel an die passende Stelle. Ihr hängt dazu ein Ereignis wie den Fall der Mauer 1989. Tag 2: Die Kinder tragen auf dem Blatt die Buchstaben der Jahrzehnte ein und rechnen mit Jahren.',
      note: {
        mistake: 'Kinder halten ein Jahrhundert für kürzer als ein Jahrzehnt, weil das Wort „hundert“ an viele kleine Dinge erinnert. Bei 1986 schauen sie auf die letzte Ziffer statt auf die vorletzte und landen in den Sechzigern. Beim Alter rechnen sie 2029 minus 2017 falsch, weil sie die Tausender mitrechnen.',
        words: 'Sag: „Ein Jahrzehnt sind 10 Jahre, ein Jahrhundert 100 Jahre.“ Frage: „Welche Zahl sagt das Jahrzehnt? Schau auf die vorletzte Ziffer: 1986 gehört zu den Achtzigern.“ Zum Rechnen: „Wie alt wird das Kind? Zähle vom Geburtsjahr bis zum gefragten Jahr weiter.“',
        watch: 'Das leichtere Blatt hat drei Ereignisse und zwei Sätze, das Blatt für alle vier Ereignisse und zwei Rechnungen, das schwerere zwei Ereignisse, drei Rechnungen und zwei Sätze. Familien sind verschieden: Ein Kind muss keine Geburtsjahre aus der Familie nennen, es kann Personen aus einem Buch nehmen.',
      },
    },
    '3:stone-age': {
      title: 'Leben in der Steinzeit',
      objective: 'Die Kinder vergleichen das Leben in der Steinzeit mit heute (Feuer mit Feuerstein, Kleidung aus Fellen, Werkzeuge aus Stein, Knochen und Holz) und beschreiben, wie die Menschen in der Jungsteinzeit sesshaft wurden: vom Jäger und Sammler über Ackerbau und Viehzucht zu festen Häusern.',
      routine: 'Tag 1: Du bringst Feuerstein, Knochen, Fell- oder Lederstücke und Holz mit, oder ihr besucht ein Museum oder einen Steinzeitpfad. Die Kinder probieren, mit einem scharfen Stein (Kanten abgeklebt) ein Stück Leder zu schneiden, und vergleichen mit einer Schere. Ihr legt Bildkarten vom umherziehenden Jäger bis zum festen Haus in eine Reihe. Tag 2: Die Kinder kreuzen auf dem Blatt an, was in der Steinzeit war und was heute so ist, und ordnen den Weg zur Sesshaftigkeit.',
      note: {
        mistake: 'Kinder glauben, Menschen der Steinzeit hätten mit Dinosauriern gelebt. Sie denken, die Menschen hätten schon lesen und schreiben können oder in Höhlen gewohnt, weil das in Filmen so ist; die meisten lebten in Zelten und später in Häusern aus Holz und Lehm. Die Reihenfolge Jagen, Ackerbau, feste Häuser vertauschen sie.',
        words: 'Sag: „Erst zogen die Menschen umher, dann bauten sie Getreide an und blieben an einem Ort.“ Frage: „Warum blieben sie an einem Ort, als sie Felder hatten?“ Zu den Dinosauriern: „Die waren schon viele Millionen Jahre ausgestorben.“',
        watch: 'Das leichtere Blatt hat vier Sätze, das Blatt für alle sechs, das schwerere drei Sätze, die Reihenfolge und eine Frage an ein Kind aus der Steinzeit. Scharfe Steine nur mit abgeklebten Kanten in Kinderhand; Feuer schlägst nur du vor, im Freien.',
      },
    },
    '3:primary-secondary': {
      title: 'Spuren der Vergangenheit in unserem Ort',
      objective: 'Die Kinder unterscheiden Sagen, die erfunden sind, von Quellen, die etwas über früher belegen, ordnen Quellen den Arten Schriftquelle, Bildquelle, Sachquelle und mündliche Quelle zu und suchen in ihrem Ort Spuren der Vergangenheit.',
      routine: 'Tag 1: Ihr geht durch euren Ort und sucht alte Spuren: eine Jahreszahl über einer Tür, ein Denkmal, ein altes Haus, einen Straßennamen. Du erzählst eine Sage aus eurer Gegend. Tag 2: Ihr legt mitgebrachte Dinge (ein altes Foto, eine Postkarte, eine alte Münze) auf einen Tisch und ordnet sie den Arten von Quellen zu. Ein Großelternteil erzählt als Zeitzeugin oder Zeitzeuge. Die Kinder bearbeiten das Blatt.',
      note: {
        mistake: 'Kinder halten eine Sage für wahr, weil sie alt ist und an einem echten Ort spielt. Sie denken, Quellen müssten aus Papier sein oder nur Bücher erzählten etwas über früher. Ein Gemälde halten sie für eine Schriftquelle, weil es im Museum hängt.',
        words: 'Sag: „Eine Quelle zeigt, dass etwas wirklich so war. Eine Sage ist eine alte Geschichte, die man sich erzählt hat.“ Frage: „Ist es geschrieben, ein Bild, ein Gegenstand, oder erzählt es jemand?“ Zur Zeitzeugin: „Oma und Opa sind auch eine Quelle.“',
        watch: 'Das leichtere Blatt unterscheidet vier Beispiele in Sage oder Quelle, das Blatt für alle ordnet fünf Quellen ihrer Art zu, das schwerere prüft Sätze und hat eine Quellenkarte. Wertvolle Familienstücke bleiben zu Hause: Ein Foto davon genügt.',
      },
    },
    '3:inventions': {
      title: 'Erfindungen verändern den Alltag',
      objective: 'Die Kinder ordnen die Entwicklung des Fahrrads (Laufmaschine von Karl Drais 1817, Hochrad, Niederrad mit Kette, Elektrofahrrad), vergleichen das Wäschewaschen mit Waschbrett und Waschmaschine und erkennen einfache Hilfen, die Arbeit erleichtern (Rad, Hebel, Motor).',
      routine: 'Tag 1: Ihr legt Bilder der Fahrräder in eine Reihe und probiert aus, was das Rad leichter macht: einen schweren Karton tragen, dann auf einem Rollbrett schieben, dann mit einer langen Stange als Hebel anheben. Wenn möglich, waschen die Kinder ein Tuch auf einem Waschbrett in einer Schüssel. Tag 2: Die Kinder ordnen auf dem Blatt die Fahrräder und schreiben, was mit der Waschmaschine oder dem Elektrofahrrad leichter geworden ist.',
      note: {
        mistake: 'Kinder glauben, die ersten Fahrräder hätten schon Pedale und Kette gehabt. Die Laufmaschine halten sie für ein Kinderspielzeug. Dass die Waschmaschine Zeit und Kraft spart, nennen sie nicht; sie sagen nur „sie wäscht“.',
        words: 'Sag: „Die erste Laufmaschine hatte keine Pedale. Man stieß sich mit den Füßen ab.“ Frage: „Was war früher schwer und ist heute leichter? Was hat die Erfindung gespart: Zeit, Kraft oder beides?“',
        watch: 'Alle Stufen ordnen die vier Fahrräder; das leichtere Blatt vergleicht dazu Waschbrett und Waschmaschine, das Blatt für alle verbindet Rad, Hebel und Motor mit ihrer Hilfe, das schwerere prüft vier Sätze über die Erfindungen. Beim Hebelversuch nur leichte Lasten und Abstand zu den Füßen.',
      },
    },
  },
};
