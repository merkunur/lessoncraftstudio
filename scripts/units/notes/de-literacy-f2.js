'use strict';
/**
 * Lehrerhinweise, Deutsch, Deutsch Klasse 2: die 43 Stunden der Stage F-4 (Daily Teaching System), die das ganze
 * zweite Schuljahr füllen: Miteinander sprechen und zuhören, Satzarten und Begleiter, Rätseltier, Tiervergleich,
 * Sachtext, Tierplakat und Vortrag, Bücherei und Märchen, die Schreibschrift, die Rechtschreibstrategien, Oberbegriffe,
 * Teekesselchen und Wörter in vielen Sprachen, Erlebnis, Überarbeiten, Rückmeldung, Einladung und Brief, Gedichte,
 * Sinnschritte und Lesetandem. Geschrieben aus dem, was die deutschen Blätter jeder Stufe DRUCKEN (batch-de-2a G2-638 bis
 * G2-654, batch-de-2b G2-655 bis G2-675 und die älteren Blätter G2-343, G2-342, G2-387, G3-401, K-350, gerendert
 * gelesen) und aus dem, was die Werkzeuge wirklich tun (ihre deutschen Seiten). Anrede: du. Keine Übersetzung der
 * englischen Hinweise. Wo die Kopien einer Stufe verschiedene Texte drucken, steht „zum Beispiel“.
 * `node scripts/units/notes/apply.js` führt diese Datei in frontend/content/units/points/de.json zusammen.
 */
module.exports = {
  loc: 'de',
  points: {
    // ── Miteinander sprechen und zuhören ────────────────────────────────────────────────────────────────────────
    '2:ask-to-clarify': {
      title: 'Nachfragen, wenn ich etwas nicht verstehe',
      objective: 'Die Kinder erkennen in kleinen Gesprächsszenen, warum ein Kind nichts versteht (zu schnell, zu leise, ein fremdes Wort, kein Ort genannt), verbinden jede Szene mit der passenden Rückfrage und spielen sie mit einem Partner nach.',
      routine: 'Tag 1: Du sprichst drei Sätze absichtlich so, dass man nachfragen muss: einen viel zu schnell, einen geflüstert und einen mit einem Wort, das kaum jemand kennt. Mit den Namensstäbchen ziehst du ein Kind, das freundlich nachfragt. Tag 2: Paare spielen die Szenen des Blattes, eins spricht, eins fragt mit der passenden Karte nach, dann wird getauscht.',
      note: {
        mistake: 'Die Kinder lesen nur, was gesagt wird, und nicht, wie es gedruckt ist: Dass die Wörter ohne Abstand zusammenkleben (zu schnell) oder winzig und blass stehen (zu leise), übersehen sie und nehmen „Was bedeutet das Wort …?“. Bei „da drüben“ merken sie nicht, dass kein Ort genannt ist. Im echten Gespräch fragen viele nur „Hä?“.',
        words: 'Sag: „Nachfragen ist kein Fehler. Wer nachfragt, hat gut zugehört.“ Frage bei jeder Szene: „Was ist hier das Problem? Zu schnell, zu leise, ein Wort, das du nicht kennst, oder weißt du nicht, wo?“ Dann: „Welche Karte hilft?“ Übe den Ton mit: „Kannst du das noch einmal langsam sagen?“, freundlich und nicht genervt.',
        watch: 'Das leichtere Blatt hat vier Szenen und vier Karten. Auf dem Blatt für alle sind es sechs Szenen, eine Karte passt zweimal. Das schwerere hat zwei leere Sprechblasen für eigene Rückfragen; in einer passt keine Karte, weil man nicht weiß, wer gemeint ist (zum Beispiel „Sie hat gesagt, dass wir heute früher gehen.“). Lest zuerst gemeinsam die Zeile über den Szenen: Sie sagt, wie die Probleme gedruckt sind (zusammengeklebte Wörter, winzige blasse Schrift, ein buntes Wort).',
      },
    },
    '2:listen-with-a-purpose': {
      title: 'Mit einem Hörauftrag zuhören',
      objective: 'Die Kinder lesen vor dem Zuhören den Hörauftrag, hören einen vorgelesenen Sachtext über den Igel zweimal, kreisen ein, was er frisst und wo er im Winter schläft, notieren Stichwörter und kreuzen an, was ihnen beim Zuhören geholfen hat.',
      routine: 'Tag 1: Ein Kind bekommt vor einer kurzen Erzählung einen geheimen Auftrag auf einer Karte („Merk dir, wohin der Hund läuft.“), die anderen nicht. Danach vergleicht ihr: Wer den Auftrag kannte, wusste die Antwort. Tag 2: Lest gemeinsam den Hörauftrag oben auf dem Blatt, dann liest du den Igeltext von der Lehrerseite zweimal vor, langsam und mit Blick zur Klasse.',
      note: {
        mistake: 'Die Kinder kreisen ein, was sie vom Igel zu wissen glauben, nicht was im Text vorkommt: Kartoffel oder Karotte werden genommen, weil Igel im Bilderbuch Äpfel und Pilze auf den Stacheln tragen, manchmal sogar der Fisch. Andere kreisen vorsichtshalber alle Tiere ein. Bei den Stichwörtern schreiben sie ganze Sätze und hören dabei nicht mehr zu.',
        words: 'Sag vor dem Vorlesen: „Lies den Auftrag. Jetzt weißt du, worauf du hören musst.“ Nach dem ersten Hören: „Was hast du gehört? Nicht, was du schon weißt.“ Zum Stichwort: „Ein oder zwei Wörter reichen, wie auf einem Einkaufszettel: Milch, Brot.“ Am Ende: „Was hat dir geholfen: hinschauen, den Auftrag vorher lesen, zweimal hören?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder nur Bilder ein: was der Igel frisst und wo er im Winter schläft. Das Blatt für alle hat dazu eine Frage mit einem Stichwort, das schwerere drei Fragen mit Stichwörtern und eine eigene Frage. Alle enden mit drei Sätzen zum Ankreuzen, was beim Zuhören geholfen hat. Lies beide Male gleich vor: Beim ersten Hören wird eingekreist, beim zweiten kommen die Stichwörter dazu.',
      },
    },
    '2:discussion-roles': {
      title: 'Gesprächsrollen: Gesprächsleitung, Zeitwächter und Regelwächter',
      objective: 'Die Kinder übernehmen in einer Gesprächsrunde eine Rolle mit ihrer Rollenkarte, sagen die Sätze ihrer Rolle, und der Regelwächter macht auf dem Beobachtungsbogen Striche, wie die drei Gesprächsregeln eingehalten werden.',
      routine: 'Tag 1: Eine Gruppe spricht vor der Klasse fünf Minuten über die Frage „Was machen wir in der Pause am liebsten?“, der Klassen-Timer läuft für alle sichtbar. Die anderen beobachten, was jede Rolle tut, und sagen es danach. Tag 2: Alle Gruppen schneiden die Rollenkarten aus, verteilen sie, sprechen fünf Minuten und zählen am Ende die Striche auf dem Bogen.',
      note: {
        mistake: 'Der Regelwächter schimpft, statt Striche zu machen, und die Gesprächsleitung redet selbst am meisten. Der Zeitwächter meldet sich erst, wenn die Zeit schon vorbei ist. Kinder mit einer Rolle glauben oft, sie dürften nicht mehr mitreden, und die anderen warten, bis die Gesprächsleitung sie aufruft, auch wenn niemand spricht.',
        words: 'Sag: „Jede Rolle hilft dem Gespräch. Keine bestimmt, was gesagt wird.“ Gib die Sätze der Karten vor: „Wer möchte etwas sagen?“ und „Noch eine Minute.“ Für den Regelwächter: „Du sagst nichts, du machst einen Strich.“ Nach der Runde: „Welche Regel hat am besten geklappt? Woran sieht man das auf dem Bogen?“',
        watch: 'Das leichtere Blatt hat drei Rollen: Gesprächsleitung, Zeitwächter und Regelwächter. Das Blatt für alle und das schwerere haben dazu den Zuhörprofi; auf dem schwereren schreibt jedes Kind nach der Runde einen Satz, was in seiner Rolle gut gelungen ist. Der Bogen hat drei Regeln: melden, ausreden lassen, beim Thema bleiben. Wechselt die Rollen in den nächsten Runden.',
      },
    },
    '2:voice-and-effect': {
      title: 'So klingt meine Stimme: laut, leise, schnell, langsam',
      objective: 'Die Kinder entscheiden zu kurzen Sätzen, ob man sie laut oder leise, schnell oder langsam, fröhlich, traurig oder ängstlich spricht, probieren sie mit einem Partner aus und hören, wie sich die Wirkung verändert.',
      routine: 'Tag 1: Du sagst „Pst, das Baby schläft.“ einmal leise und einmal laut; die Klasse zeigt mit dem Daumen, was passt, und erklärt, warum das laute Pst komisch wirkt. Tag 2: Paare ziehen Satzstreifen, sprechen den Satz erst absichtlich falsch und dann richtig, die anderen raten: laut oder leise, Schnecke oder Hase, fröhlich, traurig oder ängstlich.',
      note: {
        mistake: 'Die Kinder entscheiden nach dem Satzzeichen statt nach der Lage: Jeder Satz mit Ausrufezeichen ist für sie laut, auch „Da knackt etwas im Dunkeln!“, den man eher leise und ängstlich sagt. Gefühl und Lautstärke halten sie für dasselbe (traurig heißt für sie immer leise), und beim Tempo verwechseln sie die Schnecke und den Hasen.',
        words: 'Frage: „Wo bist du, wenn du das sagst? Wer hört dir zu?“ Sag: „Deine Stimme hat drei Knöpfe: wie laut, wie schnell, welches Gefühl.“ Lass den Satz zweimal sprechen: „Klingt es so, wie das Kind sich fühlt?“ Beim Ausprobieren: „Sag es extra falsch. Was denkt dann der, der zuhört?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder nur laut oder leise ein. Das Blatt für alle fragt dazu nach dem Tempo (Schnecke für langsam, Hase für schnell) und nach dem Gefühl. Das schwerere hat zum Schluss einen eigenen Satz, zu dem das Kind Lautstärke, Tempo und Gefühl einträgt. Lass jeden Satz zuerst laut probieren und erst dann einkreisen.',
      },
    },
    '2:polite-requests': {
      title: 'Höflich bitten: Wie wirkt mein Satz?',
      objective: 'Die Kinder vergleichen zu Bildsituationen einen Befehl mit einer höflichen Bitte, malen ein freundliches oder ärgerliches Gesicht dazu und formulieren Befehle mit bitte, Kannst du …? und Würdest du …? selbst höflich.',
      routine: 'Tag 1: Zwei Handpuppen wollen denselben Kleber. Die eine sagt „Gib her!“, die andere „Kannst du mir bitte den Kleber geben?“. Die Klasse sagt, wem sie ihn lieber gibt und warum. Tag 2: Paare bekommen echte Dinge (Lineal, Buch, Wachsmaler) und sagen abwechselnd einen Befehl und eine Bitte; der Partner gibt das Ding nur bei der Bitte und sagt danach „Bitte“ zurück.',
      note: {
        mistake: 'Die Kinder halten jeden Satz mit „bitte“ für höflich, auch wenn er im Befehlston gesagt wird, und jede Frage für eine Bitte. Beim Umschreiben ändern sie nur ein Wort und lassen den Ausrufesatz stehen, oder sie schreiben die Frage mit Punkt: „Kannst du mir die Schere geben.“ Das Danke am Ende fehlt fast immer.',
        words: 'Frage: „Wie fühlst du dich, wenn jemand so mit dir spricht?“ Sag: „Eine Bitte fragt. Der andere darf auch nein sagen.“ Zeig die Bausteine: bitte, Kannst du …?, Würdest du …?, danke. Beim Umschreiben: „Mach aus dem Befehl eine Frage und setz bitte hinein: Aus Gib mir die Schere! wird Kannst du mir bitte die Schere geben?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder zu jeder Situation zwei Gesichter, freundlich neben die Bitte und ärgerlich neben den Befehl. Das Blatt für alle hat dazu eine Bitte zum Abschreiben, das schwerere drei Befehle, die die Kinder mit den Bausteinen umschreiben. Prüfe Fragezeichen und großen Satzanfang und sprecht darüber, dass auch Ton und Gesicht wirken.',
      },
    },
    // ── Sätze und Grammatik (angehängt) ─────────────────────────────────────────────────────────────────────────
    '2:sentence-types': {
      title: 'Satzarten: Aussagesatz, Fragesatz und Ausrufesatz',
      objective: 'Die Kinder lesen Sätze zu Geburtstag, Zoo und Feuerwehr laut mit der passenden Satzmelodie, setzen Punkt, Fragezeichen oder Ausrufezeichen und schreiben zu einem Bild je einen Satz jeder Art.',
      routine: 'Tag 1: Drei Kinder halten große Karten mit Punkt, Fragezeichen und Ausrufezeichen. Du sprichst Sätze aus dem Klassenalltag mit deutlicher Melodie („Wo ist mein Mäppchen?“, „Hilfe, der Kakao läuft aus!“), und das Kind mit dem passenden Zeichen steht auf. Tag 2: Paare sagen sich Sätze zu einem Wimmelbild, der Partner malt das Zeichen mit dem Finger in die Luft.',
      note: {
        mistake: 'Die Kinder erkennen die Frage nur am W-Wort: Fragen wie „Darf ich die Kerzen auspusten“ oder „Hast du ein Geschenk für Lena“ bekommen einen Punkt, weil kein Wer, Was oder Wo vorne steht. Das Ausrufezeichen setzen sie überall, wo etwas Aufregendes vorkommt, auch hinter einer Aussage wie „Die Feuerwehr hat eine lange Leiter“. Aufforderungen wie „Füttere die Tiere nicht“ halten sie für Aussagen.',
        words: 'Sag: „Lies den Satz laut. Hör auf deine Stimme.“ Frage: „Erzählt der Satz etwas, fragt er, oder ruft, bittet oder befiehlt er?“ Zu Fragen ohne W-Wort: „Steht das Tunwort ganz vorne, wie bei Hast du Hunger? Dann ist es eine Frage, und deine Stimme geht am Ende nach oben.“ Zu W-Fragen: „Fängt der Satz mit Wer, Was, Wo oder Warum an und will etwas wissen, ist er auch eine Frage, selbst wenn die Stimme am Ende nach unten geht.“',
        watch: 'Das leichtere Blatt fragt nur nach Punkt oder Fragezeichen. Auf dem Blatt für alle kommt das Ausrufezeichen dazu, für Ausrufe (zum Beispiel „Oh, der Luftballon ist geplatzt“) und Aufforderungen (zum Beispiel „Komm schnell her“). Das schwerere hat zum Schluss ein Bild, zu dem die Kinder einen Aussagesatz, einen Fragesatz und einen Ausrufesatz schreiben. Die Sätze stehen nach Themen: Lies erst die Überschrift.',
      },
    },
    '2:articles-definite-indefinite': {
      title: 'Der Begleiter: der, die, das und ein, eine',
      objective: 'Die Kinder schreiben zu Bildern das Nomen mit dem bestimmten Begleiter der, die oder das und mit dem unbestimmten ein oder eine und setzen in kurzen Texten zuerst ein oder eine, dann der, die oder das ein.',
      note: {
        mistake: 'Die Kinder schreiben „ein“ vor jedes Nomen: „ein Biene“, „ein Kuh“. Sie merken nicht, dass der und das beide zu ein werden und nur die zu eine. In den kleinen Texten setzen sie sofort der, die oder das, obwohl das Ding zum ersten Mal genannt wird, und schreiben den Begleiter am Satzanfang klein.',
        words: 'Sag: „Der und das werden zu ein. Die wird zu eine.“ Sprecht im Chor: „der Hut, ein Hut; das Haus, ein Haus; die Tür, eine Tür.“ Zum Text: „Kennen wir das Ding schon? Beim ersten Mal heißt es ein oder eine: Ein Kater schläft. Danach wissen alle, welcher gemeint ist: Der Kater heißt Moritz.“ In der Bilder-Wortwand sagt jede Karte der Themen Tiere, Früchte und Fahrzeuge ihr Wort mit dem Artikel, der, die und das in Farbe.',
        watch: 'Auf dem leichteren Blatt steht der bestimmte Begleiter schon da, die Kinder schreiben das Nomen mit ein oder eine. Auf dem Blatt für alle schreiben sie zu jedem Bild das Nomen zweimal, mit beiden Begleitern. Das schwerere hat dazu kleine Texte mit Lücken: erst ein oder eine, dann der, die oder das, am Satzanfang groß. Wer bei einem Tier, einer Frucht oder einem Fahrzeug unsicher ist, schaut an der Wortwand nach.',
      },
    },
    // ── Geschichten, Steckbriefe und Schreibschrift (angehängt) ─────────────────────────────────────────────────
    '2:mystery-animal': {
      title: 'Wer bin ich? Das Rätseltier',
      objective: 'Die Kinder lesen auf jeder Rätselkarte fünf Hinweise Satz für Satz, schließen nach jedem Hinweis Tiere der Bildleiste aus, finden das gesuchte Tier, schreiben seinen Namen auf und zeichnen es in den Kasten.',
      routine: 'Tag 1: Ein Kind denkt sich ein Tier der Bildleiste aus und gibt einen Hinweis nach dem anderen („Ich habe Federn.“). Die Klasse dreht nach jedem Hinweis die Bildkarten um, die nicht mehr passen, bis nur eine liegen bleibt. Tag 2: Paare schreiben auf Karten eigene Rätsel mit drei Hinweisen und tauschen sie mit einem anderen Paar.',
      note: {
        mistake: 'Die Kinder lesen den ersten Hinweis und schreiben sofort das erste passende Tier auf, ohne die anderen vier zu prüfen: Bei „Ich bin ein Säugetier“ steht schnell Bär da. Andere suchen den Namen im Hinweis selbst. Beim Zeichnen malen sie ein anderes Tier als das, dessen Namen sie geschrieben haben.',
        words: 'Sag: „Jeder Hinweis streicht Tiere weg. Am Ende bleibt nur eins.“ Frage nach jedem Satz: „Welche Tiere passen jetzt nicht mehr? Leg den Finger auf die, die noch bleiben.“ Am Schluss: „Prüf dein Tier mit allen fünf Hinweisen. Stimmt jeder?“',
        watch: 'Das Blatt druckt drei Karten mit je fünf Hinweisen, die Bildleiste oben zeigt die Tiere mit ihren Namen zum Abschreiben. Auf einer Karte passen nach den Hinweisen zwei Tiere, zum Beispiel Kaninchen und Bär bei „Säugetier, frisst Pflanzen, hat Fell“: Lass die Kinder streiten und begründen, und sag dann, dass der Bär auch Fleisch und Fisch frisst, das Kaninchen nur Pflanzen. Die Namen in der Leiste helfen beim richtigen Schreiben.',
      },
    },
    '2:compare-two-animals': {
      title: 'Zwei Tiere vergleichen',
      objective: 'Die Kinder lesen zwei Tier-Steckbriefe, vergleichen Tiergruppe, Lebensraum, Nahrung und Körperhülle Zeile für Zeile, kreisen gleich oder verschieden ein und schreiben zwei Gemeinsamkeiten und zwei Unterschiede in Sätzen auf.',
      routine: 'Tag 1: Zwei Kuscheltiere oder Bildkarten stehen vorne. Die Klasse legt zu jeder Frage (Welche Tiergruppe? Was frisst es? Was hat es auf der Haut?) eine Karte „gleich“ oder „verschieden“ in die Mitte und sagt einen Satz: „Beide fressen Fleisch.“ Tag 2: Paare vergleichen zwei Tiere aus einem Sachbuch mit denselben Fragen, dann das Blatt.',
      note: {
        mistake: 'Die Kinder vergleichen die Tiere nach dem Bild, nicht nach den Zeilen, und kreisen bei allem „verschieden“ ein, weil die Tiere verschieden aussehen. Beim Schreiben setzen sie nur ein Wort hinter „Gleich:“ („Fleisch“) statt eines Satzes, der beide Tiere nennt.',
        words: 'Sag: „Lies die Zeile bei beiden Tieren. Steht dasselbe Wort da? Dann ist es gleich.“ Zum Schreiben gib Satzanfänge: „Beide …“, „Der Marienkäfer …, aber der Adler …“. Frage: „Was haben die zwei gemeinsam, obwohl sie so verschieden aussehen?“',
        watch: 'Das Blatt hat ein Tierpaar mit vier Zeilen, zum Beispiel Marienkäfer und Adler. Beim Lebensraum steht bei Tieren, die fliegen, „Luft“: Sprich darüber, wo sie wirklich leben (der Marienkäfer auf Pflanzen, der Adler auf Felsen und hohen Bäumen). Beim Marienkäfer heißt Fleisch: Er frisst Blattläuse. Die Schreibzeilen beginnen mit „Gleich:“ und „Verschieden:“; verlange einen ganzen Satz.',
      },
    },
    '2:text-features': {
      title: 'Ein Sachtext: Überschriften und Bilder helfen',
      objective: 'Die Kinder verschaffen sich mit Überschrift, Zwischenüberschriften und Bildern einen Überblick über einen Sachtext über den Fuchs und finden darin gezielt Antworten auf Fragen.',
      routine: 'Tag 1: Zeig ein echtes Sachbuch über Tiere groß unter der Kamera. Ihr blättert gemeinsam und sucht nur mit Überschriften und Bildern: „Wo steht, was das Tier frisst?“ Die Kinder zeigen auf die Überschrift, bevor gelesen wird. Tag 2: Gruppen bekommen kopierte Sachbuchseiten, decken alles außer den Überschriften ab und sagen voraus, was in jedem Teil steht.',
      note: {
        mistake: 'Die Kinder lesen den ganzen Text von vorne, statt zuerst die passende Zwischenüberschrift zu suchen, und geben bei den späteren Fragen auf. Die Frage nach der Wohnung des Fuchses suchen sie unter „Das frisst er“. Auf dem schwereren Blatt schreiben sie als Überschrift einen ganzen Satz aus dem Absatz ab.',
        words: 'Sag: „Erst die Überschrift, dann der Text. Die Überschrift sagt dir, in welchem Teil die Antwort steht.“ Frage: „Geht es in der Frage um das Aussehen, das Futter oder den Wohnort? Unter welcher Nummer suchst du?“ Zu den Bildern: „Was sagt die Bildunterschrift?“ Für die eigene Überschrift: „Ein paar Wörter, die sagen, worum es geht.“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei drei Fragen die richtige Antwort an. Auf dem Blatt für alle schreiben sie bei jeder Frage zuerst die Nummer des Teils auf und unterstreichen dann die Antwort im Text. Das schwerere hat dazu einen letzten Absatz ohne Überschrift, für den die Kinder eine finden. Lass nur die Antwort unterstreichen, nicht den ganzen Satz.',
      },
    },
    '2:animal-poster': {
      title: 'Ein Tierplakat gestalten',
      objective: 'Die Kinder planen aus ihrem Steckbrief ein Plakat mit großer Überschrift, beschriftetem Bild und kurzen Stichwörtern zu Aussehen, Futter, Wohnort und Besonderem, prüfen es mit der Checkliste und übertragen es auf ein großes Plakat.',
      routine: 'Tag 1: Häng zwei Plakate auf, eins voll mit kleiner Schrift und ganzen Sätzen, eins mit großer Überschrift und wenigen Stichwörtern. Die Kinder stellen sich an die Tür und sagen, welches sie von dort lesen können. Tag 2: Nach dem Plan auf dem Blatt gestalten Paare ihr Plakat auf großem Papier und prüfen es von der Tür aus mit der Checkliste.',
      note: {
        mistake: 'Die Kinder schreiben ganze Sätze aus dem Steckbrief ab und füllen jedes Feld bis zum Rand, sodass man das Plakat nur von nah lesen kann. Beim Sortieren der Wortliste legen sie ein Futter wie „Käfer“ zum Aussehen oder einen Wohnort wie „Waldrand“ zum Futter. Die Überschrift wird so klein wie der Rest, das Bild bleibt ohne Beschriftung.',
        words: 'Sag: „Ein Plakat liest man im Vorbeigehen. Wenige Wörter, groß geschrieben.“ Frage bei jedem Stichwort: „Sagt es, wie das Tier aussieht, was es frisst, wo es wohnt, oder was besonders ist?“ Vor dem großen Plakat: „Stell dich an die Tür. Kannst du die Überschrift lesen? Weißt du, was das Bild zeigt?“',
        watch: 'Auf dem leichteren Blatt sortieren die Kinder Stichwörter aus einer Wortliste zu einem vorgegebenen Tier, zum Beispiel dem Igel, in die vier Felder. Auf dem Blatt für alle planen sie ihr eigenes Tier mit zwei Stichwörtern pro Feld und nehmen den Tier-Steckbrief zu Hilfe. Das schwerere hat dazu ein Feld „Wusstest du schon?“ mit einem Satz. Das Plakat braucht die nächste Stunde, den Vortrag.',
      },
    },
    '2:present-with-cue-cards': {
      title: 'Mein Tier vorstellen: frei sprechen mit Stichwortkarten',
      objective: 'Die Kinder stellen ihr Tier mit drei Stichwortkarten und ihrem Plakat frei vor, sprechen laut und deutlich, schauen die Zuhörer an, und ein Partnerkind kreuzt auf der Vortrags-Checkliste an.',
      routine: 'Tag 1: Du stellst ein Tier zweimal vor: einmal liest du einen Zettel Wort für Wort ab, einmal sprichst du frei mit drei Karten und zeigst auf ein Plakat. Die Klasse sagt, was besser war und warum. Tag 2: Jedes Kind hält seinen Vortrag vor einer kleinen Gruppe, der Klassen-Timer zeigt zwei Minuten, ein Partnerkind kreuzt auf der Checkliste an.',
      note: {
        mistake: 'Die Kinder schreiben auf die Karten ganze Sätze und lesen sie dann mit dem Gesicht im Zettel ab. Auf dem leichteren Blatt kreisen sie Wörter ein, die zum Tier passen, aber nicht zur Karte, etwa einen Wohnort wie „Wald“ auf der Karte „So sieht es aus“. Beim Vortrag sprechen sie zur Tafel statt zu den Zuhörern.',
        words: 'Sag: „Das Stichwort erinnert dich, den Rest erzählst du.“ Übe mit einer Karte: „Lies das Stichwort, schau hoch, sag einen ganzen Satz.“ Für das Partnerkind: „Du kreuzt nur an, was du gesehen hast, und sagst danach eine Sache, die schon gut war.“ Zur Frage an die Klasse: „Frag etwas, das die anderen jetzt wissen können.“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder auf jeder Karte die passenden Stichwörter zu einem vorgegebenen Tier ein, zum Beispiel zum Fuchs. Auf dem Blatt für alle schreiben sie eigene Stichwörter, auf dem schwereren kommt eine vierte Karte „Meine Frage an euch“ dazu. Alle drei haben die Vortrags-Checkliste. Wer zu leise spricht, übt vorher mit einem Partner am anderen Ende des Raums.',
      },
    },
    // ── Bücher, Bücherei und Märchen ────────────────────────────────────────────────────────────────────────────
    '2:library-visit': {
      title: 'Wir besuchen die Bücherei',
      objective: 'Die Kinder orientieren sich auf dem Plan einer Kinderbücherei, finden zu jeder Aufgabe das Regal mit dem passenden Themenschild, lösen Aufgaben in der echten Bücherei und lesen die Ausleihregeln.',
      routine: 'Tag 1: Ihr spielt Bücherei im Klassenzimmer: Die Klassenbücher stehen nach Themen in Kisten mit Schildern (Tiere, Weltraum, Märchen), ein Kind ist an der Ausleihe und gibt Bücher mit einer Karte aus. Tag 2: Ihr besucht die Schul- oder Stadtbücherei; jedes Kind sucht ein Buch zu seinem Thema, schreibt den Titel ab und bringt es zur Ausleihe.',
      note: {
        mistake: 'Die Kinder suchen auf dem Plan nach dem Buch selbst statt nach dem Regal: Bei einem Buch über Pferde finden sie kein Pferd und geben auf, statt zum Regal „Tiere“ zu gehen. Märchen suchen sie bei den Bilderbüchern. In die Kästchen schreiben sie den Namen des Regals statt seiner Nummer.',
        words: 'Frage: „Zu welchem Thema gehört dein Buch? Welches Schild hat dieses Regal?“ Sag: „In der Bücherei suchst du zuerst das Regal, dann das Buch.“ Zur Ausleihe: „Wie viele Bücher darfst du mitnehmen? Wie lange darfst du sie behalten?“ Beim Zurückstellen: „Weißt du nicht, wohin es gehört, gib es an der Ausleihe ab.“',
        watch: 'Auf dem leichteren Blatt lösen die Kinder vier Aufgaben nur mit den Regalschildern. Das Blatt für alle hat dazu Aufgaben, die in der echten Bücherei gelöst werden. Das schwerere hat zusätzlich die Ausleihregeln mit zwei Fragen dazu. Frag vor dem Besuch nach, wie eure Bücherei ihre Regale beschriftet, und passe die Aufgaben für die Bücherei an.',
      },
    },
    '2:book-profile': {
      title: 'Bücher aus der Klassenbücherei: Titel, Autorin und Figuren',
      objective: 'Die Kinder finden am Musterumschlag, wo Titel, Autorin oder Autor und Illustratorin oder Illustrator stehen, und füllen zu einem Buch aus der Klassenbücherei einen Steckbrief mit Hauptfigur und Ort der Geschichte aus.',
      routine: 'Tag 1: Zeig drei echte Bücher aus der Klassenbücherei. Die Kinder kommen nach vorn und zeigen mit dem Finger: Wo steht der Titel? Wer hat es geschrieben, wer gemalt? Klebt kleine Zettel daneben. Tag 2: Jedes Kind wählt ein Buch aus der Klassenbücherei, blättert darin und stellt seiner Gruppe Titel und Hauptfigur vor, bevor es den Steckbrief schreibt.',
      note: {
        mistake: 'Die Kinder verwechseln Autorin und Illustratorin oder schreiben den Verlag als Autor ab, weil er auch auf dem Umschlag steht. Als Hauptfigur nennen sie die Figur, die auf dem Umschlag am größten ist, oder ein Tier aus dem Titel, auch wenn die Geschichte von einem Kind handelt.',
        words: 'Sag: „Die Autorin schreibt die Wörter, die Illustratorin malt die Bilder.“ Frage: „Um wen geht es auf fast jeder Seite? Das ist die Hauptfigur.“ Zum Ort: „Wo spielt die Geschichte? Schau auf die Bilder.“ Beim schwereren Blatt: „Erzähl in zwei Sätzen, worum es geht, ohne das Ende zu verraten.“',
        watch: 'Alle drei Blätter zeigen einen Musterumschlag mit beschrifteten Teilen, zum Beispiel „Die Ente im Regen“. Auf dem leichteren Blatt schreiben die Kinder Titel, Autorin oder Autor und Illustratorin oder Illustrator auf und malen die Hauptfigur. Das Blatt für alle fragt dazu, wo die Geschichte spielt, und nach dem Lieblingsbild; das schwerere nach zwei Sätzen, worum es geht.',
      },
    },
    '2:reading-journal': {
      title: 'Mein Lesetagebuch',
      objective: 'Die Kinder führen zu ihrem eigenen Buch ein Lesetagebuch: Sie schreiben Datum, Buchtitel und gelesene Seiten auf, malen einen Daumen und ein Bild an und schreiben, was passiert ist, was ihnen gefällt und was sie sich fragen.',
      routine: 'Tag 1: Ihr heftet die Seiten zu einem Lesetagebuch mit eigenem Umschlag. Du zeigst an deinem eigenen Buch, wie ein Eintrag entsteht: lesen, Seiten aufschreiben, Daumen anmalen, ein Satz. Tag 2: Nach einer stillen Lesezeit von zehn Minuten schreibt jedes Kind seinen Eintrag; zwei Kinder lesen ihren der Klasse vor.',
      note: {
        mistake: 'Die Kinder schreiben bei „Seiten“ nur eine Zahl oder die Seitenzahl des ganzen Buches statt von–bis. Bei „Das ist passiert“ erzählen sie das ganze Buch neu, statt nur die heute gelesenen Seiten. Der Daumen wird immer nach oben gemalt, weil sie glauben, dass man ein Buch gut finden muss.',
        words: 'Sag: „Das Tagebuch erzählt, was du heute gelesen hast, nicht das ganze Buch.“ Zu den Seiten: „Auf welcher Seite hast du angefangen, auf welcher aufgehört?“ Zum Daumen: „Ein Daumen nach unten ist eine ehrliche Antwort.“ Zur Frage: „Was möchtest du wissen, wie es weitergeht?“',
        watch: 'Die Seiten einer Stufe sind gleich, damit sie zu einem Heft geheftet werden können. Auf dem leichteren Blatt malt das Kind zu Datum, Titel und Seiten ein Bild; das Blatt für alle fragt dazu, was passiert ist; das schwerere hat die Satzanfänge „Am besten gefällt mir …“ und „Ich frage mich, …“. Ein Eintrag pro Lesezeit reicht, mehr nicht.',
      },
    },
    '2:fairy-tale-features': {
      title: 'Märchen erkennen: Es war einmal …',
      objective: 'Die Kinder lesen Märchen wie Hänsel und Gretel, Rotkäppchen oder Die Bremer Stadtmusikanten, kreuzen in einer Tabelle an, welche Märchenmerkmale darin vorkommen, und schreiben Märchenanfang und Märchenende ab.',
      routine: 'Tag 1: Eine Märchenkiste mit Gegenständen (ein Apfel, ein Korb, ein Krönchen, drei Kieselsteine) steht im Kreis. Die Kinder ziehen einen Gegenstand, sagen, aus welchem Märchen er stammt, und ihr sammelt an der Tafel, was in Märchen immer wieder vorkommt. Tag 2: Du liest ein Märchen vor; bei jedem Merkmal heben die Kinder die passende Karte.',
      note: {
        mistake: 'Die Kinder kreuzen „Es war einmal …“ bei jedem Märchen an, weil sie glauben, dass jedes Märchen so anfängt; bei Hänsel und Gretel steht es nicht. Bei „die Zahl 3 oder 7“ suchen sie die Ziffer statt des Wortes („Drei Tage lang …“). Sprechende Tiere kreuzen sie auch an, wenn Tiere nur vorkommen, aber nicht sprechen.',
        words: 'Sag: „Kreuz nur an, was du im Text zeigen kannst.“ Frage bei jeder Zeile: „Wo steht das? Zeig mir die Stelle.“ Zur Zahl: „Drei kann als Wort im Text stehen.“ Zur Formel: „So fangen Märchen oft an und so hören sie oft auf. Oft, nicht immer.“',
        watch: 'Das leichtere Blatt hat ein Märchen, das Blatt für alle zwei, jeweils auf eigenen Seiten. Auf dem schwereren schreiben die Kinder zusätzlich ein Märchen auf, das sie kennen, kreuzen dafür in der letzten Spalte an und malen ein Bild. Die Texte sind kürzer als bei den Brüdern Grimm; keins endet mit „… und wenn sie nicht gestorben sind“. Die Lösungen stehen auf der Lehrerseite.',
      },
    },
    '2:retell-with-starters#maerchen-nacherzaehlen': {
      title: 'Ein Märchen nacherzählen',
      objective: 'Die Kinder legen Bilder zum Märchen Rotkäppchen in die richtige Reihenfolge, kleben sie ein, schreiben Stichwörter dazu und erzählen das Märchen mit Zuerst, Dann, Danach, Plötzlich und Zum Schluss nach.',
      note: {
        mistake: 'Die Kinder legen die Bilder so, wie sie auf der zweiten Seite gedruckt sind, oder verwechseln die Begegnung im Wald mit dem Wolf im Bett der Großmutter. Beim Nacherzählen erfinden sie Neues dazu oder hören beim Wolf auf und vergessen den Jäger. Jeder Satz beginnt mit „und dann“.',
        words: 'Frage: „Was passiert zuerst? Wen trifft Rotkäppchen im Wald? Wo ist der Wolf danach?“ Sag: „Nacherzählen heißt: so, wie es im Märchen war, nicht anders.“ Gib die Wörter aus dem Kasten vor: „Zuerst … Dann … Danach … Plötzlich … Zum Schluss …“. Übt das Erzählen mit Reihenfolgewörtern vorher an der Geschichtenleine, zum Beispiel mit der Geschichte vom Backtag: Die Kinder hängen die Bildkarten auf, und jede Klammer erzählt mit dem Reihenfolgewort ihrer Stelle.',
        watch: 'Das leichtere Blatt hat vier Bilder zum Ausschneiden und Einkleben. Das Blatt für alle hat sechs Bilder, unter jedes schreiben die Kinder ein Stichwort und erzählen dann mit den Wörtern aus dem Kasten. Auf dem schwereren schreiben sie zu den zwei wichtigsten Stellen je einen Satz. Prüfe die Reihenfolge, bevor geklebt wird.',
      },
    },
    '1:opinion-and-reason': {
      title: 'Wie hat dir die Geschichte gefallen? Meine Meinung',
      objective: 'Die Kinder bewerten eine vorgelesene Geschichte mit Sternen, wählen passende Wörter aus dem Wortspeicher und schreiben ihre Meinung mit „weil“ auf, auf dem schwereren Blatt auch, wem sie die Geschichte empfehlen würden.',
      routine: 'Tag 1: Nach dem Vorlesen stellen sich die Kinder an einer Linie im Raum auf, von einem Stern bis fünf Sterne. Du fragst zwei Kinder an verschiedenen Stellen: „Warum stehst du hier?“ Die Antwort beginnt mit „weil“. Tag 2: Ihr hört eine zweite Geschichte, jedes Kind schreibt seine Meinung, und Paare mit verschiedenen Sternen lesen sich ihre Gründe vor.',
      note: {
        mistake: 'Die Kinder geben fünf Sterne, weil sie glauben, dass man eine Geschichte loben muss, und schreiben als Grund nur „weil sie schön ist“. Viele erzählen nach „weil“ die Geschichte nach, statt zu sagen, was ihnen gefallen hat. Nach „weil“ stellen sie das Verb nach vorn: „weil sie ist lustig“.',
        words: 'Sag: „Deine Meinung darf anders sein als meine. Wichtig ist, dass du sagst, warum.“ Frage: „Was genau war spannend? Welche Stelle?“ Zum Satzbau: „Nach weil kommt das Tunwort ans Ende: weil der Fuchs so schlau war.“ Für das schwerere Blatt: „Wem würde die Geschichte gefallen, und warum?“',
        watch: 'Auf dem leichteren Blatt malen die Kinder Sterne an, kreisen ein Wort ein (spannend, lustig, traurig, gruselig, schön erzählt, zu lang) und malen ihre Lieblingsstelle. Auf dem Blatt für alle kreuzen sie einen Satzanfang an und schreiben mit „weil“ weiter. Das schwerere fragt, was gut und was nicht so gut war und wem man die Geschichte empfiehlt.',
      },
    },
    // ── Die Schreibschrift ──────────────────────────────────────────────────────────────────────────────────────
    '2:cursive-writing#kleine-buchstaben': {
      title: 'Schreibschrift: die kleinen Buchstaben',
      objective: 'Die Kinder schreiben die ersten kleinen Buchstaben der Vereinfachten Ausgangsschrift vom grünen Startpunkt an in Pfeilrichtung, spuren graue Buchstaben nach, schreiben sie verbunden weiter und schreiben kurze Wörter ab.',
      routine: 'Tag 1: Du schreibst i, u und t groß an die Tafel, jeder Strich mit Pfeil. Die Kinder schreiben in die Luft und mit dem Finger auf den Rücken des Partners, der rät, welcher Buchstabe es war. Tag 2: Mit Wasserpinsel oder Kreide auf dem Schulhof schreiben sie die Buchstaben groß und verbunden, bevor sie auf dem Blatt in die Lineatur schreiben.',
      note: {
        mistake: 'Die Kinder beginnen den Buchstaben irgendwo statt am grünen Punkt und malen ihn von unten nach oben. Zwischen den Buchstaben setzen sie den Stift ab, sodass ui wie zwei Druckbuchstaben aussieht. Beim t vergessen sie den Querstrich oder setzen ihn, bevor das Wort fertig ist, und den i-Punkt malen sie mitten in die Verbindung.',
        words: 'Sag: „Der grüne Punkt ist der Start, die Pfeile zeigen den Weg.“ Beim Verbinden: „Der Stift bleibt auf dem Papier, bis das ganze Wort fertig ist. Punkte und Striche kommen zum Schluss.“ Sprich die Bewegung mit: „Hoch, runter, Bogen, hoch.“ Lob genau: „Deine Verbindung zum nächsten Buchstaben ist ganz glatt.“',
        watch: 'Auf dem leichteren Blatt spuren die Kinder drei Buchstaben nach, zum Beispiel i, u und t, auch die blassen am Ende der Zeile. Auf dem Blatt für alle schreiben sie dazu jeden Buchstaben verbunden in die leere Zeile. Das schwerere übt drei weitere Buchstaben, zum Beispiel n, m und r, und endet mit drei Wörtern wie nur, mir und nimm, die verbunden abgeschrieben werden. Die Blätter zeigen die Vereinfachte Ausgangsschrift; schreibt eure Klasse eine andere Schrift, zeig die Unterschiede.',
      },
    },
    '2:cursive-writing#grosse-buchstaben': {
      title: 'Schreibschrift: die großen Buchstaben',
      objective: 'Die Kinder schreiben Großbuchstaben der Vereinfachten Ausgangsschrift mit Startpunkt und Pfeil, spuren Namen und Nomen nach, die damit beginnen, erkennen am Zeichen, ob sie zum nächsten Buchstaben verbinden oder absetzen, und schreiben einen Satz mit zwei Namen.',
      routine: 'Tag 1: Jedes Kind schreibt den großen Anfangsbuchstaben seines Namens mit dem Finger in eine Schale mit Sand oder Salz, die anderen raten den Namen. Tag 2: Die Kinder schreiben ihren Namen in Schreibschrift auf ein Namensschild, du zeigst bei jedem Großbuchstaben, ob die Feder zum nächsten Buchstaben weiterläuft oder absetzt.',
      note: {
        mistake: 'Die Kinder schreiben den Großbuchstaben in Druckschrift und hängen die Schreibschrift danach an, oder sie verbinden auch dort, wo das Zeichen „absetzen“ zeigt. Ä schreiben sie ohne Punkte oder setzen die Punkte, bevor das Wort fertig ist. Den Satz mit den zwei Namen beginnen sie mit einem kleinen Buchstaben.',
        words: 'Sag: „Schau auf das Zeichen neben dem Großbuchstaben: Verbinden oder absetzen?“ Frage: „Wo ist der Startpunkt? Wohin zeigt der Pfeil?“ Zum Satz: „Namen und Satzanfang schreibst du groß, auch in Schreibschrift.“ Lass das Kind den eigenen Namen als Bonus schreiben.',
        watch: 'Auf dem leichteren Blatt spuren die Kinder sechs Großbuchstaben nach, zum Beispiel A, Ä, B, C, D und E, neben jedem einen Namen oder ein Nomen. Auf dem Blatt für alle schreiben sie Buchstabe und Wort selbst in die leere Zeile. Das schwerere endet mit einem Satz mit zwei Namen, zum Beispiel „Bruno und Amelie lesen.“. Die Blätter zeigen die Vereinfachte Ausgangsschrift.',
      },
    },
    '2:read-cursive': {
      title: 'Eine zweite Schrift lesen: die Lateinische Ausgangsschrift',
      objective: 'Die Kinder lesen Wörter in der Lateinischen Ausgangsschrift, einer Schreibschrift, die anders aussieht als ihre eigene, und verbinden jedes Wort mit seinem Bild. Geschrieben wird in dieser Schrift nicht.',
      routine: 'Tag 1: Du schreibst die Namen von fünf Kindern in Schreibschrift an die Tafel, ohne sie vorzulesen. Wer seinen Namen erkennt, steht auf und liest ihn vor. Tag 2: Die Kinder bekommen kurze Zettel in Schreibschrift (eine Nachricht von dir, zum Beispiel „Hol bitte die Kreide.“), lesen sie still und tun, was darauf steht.',
      note: {
        mistake: 'Die Kinder raten das Wort nach dem ersten Buchstaben und der Länge: zum Beispiel werden Schwein und Schaf verwechselt, weil beide mit Sch beginnen. Großbuchstaben der Schreibschrift wie T, S oder Z erkennen sie nicht, weil sie anders aussehen als in der Druckschrift.',
        words: 'Sag: „Lies jeden Buchstaben, nicht nur den ersten.“ Frage: „Wie viele Buchstaben hat das Wort? Welcher Buchstabe kommt nach Sch?“ Zeig an der Tafel Großbuchstaben in Druck- und Schreibschrift nebeneinander: „Das ist dasselbe S.“ Danach: „Lies das Wort laut, dann zieh die Linie.“',
        watch: 'Die Wörter stehen in der Lateinischen Ausgangsschrift; eure Klasse schreibt in der Vereinfachten, wie auf den anderen Blättern der Einheit. Die Kinder lesen hier nur, sie schreiben die fremde Schrift nicht nach: So lesen sie später auch einen Brief oder eine Karte von Oma, die anders schreibt. Das leichtere Blatt hat vier Wörter in großen Karten, das Blatt für alle und das schwerere je sechs. Die Bilder stehen gemischt: Lass erst lesen, dann suchen.',
      },
    },
    '3:cursive-sentences': {
      title: 'Sätze in Schreibschrift abschreiben',
      objective: 'Die Kinder spuren einen Satz in Schreibschrift nach und schreiben gedruckte Sätze Wort für Wort in der Vereinfachten Ausgangsschrift ab, mit Wortabständen, großem Satzanfang und Punkt.',
      routine: 'Tag 1: Du schreibst einen Satz in Schreibschrift an die Tafel und zählst laut, wie oft du den Stift absetzt: nur zwischen den Wörtern und für Punkte. Die Kinder schreiben denselben Satz mit Kreide auf kleine Tafeln. Tag 2: Paare diktieren sich einen gedruckten Satz Wort für Wort, das andere Kind schreibt ihn in Schreibschrift, dann wird getauscht.',
      note: {
        mistake: 'Die Kinder verbinden den letzten Buchstaben eines Wortes mit dem ersten des nächsten, sodass der Satz eine einzige Schlange wird. Sie schreiben Buchstabe für Buchstabe ab und verlieren dabei die Stelle im Satz. Großbuchstaben am Satzanfang schreiben sie in Druckschrift, den Punkt vergessen sie.',
        words: 'Sag: „Lies das ganze Wort, merk es dir, dann schreib es in einem Zug.“ Zum Abstand: „Zwischen zwei Wörtern hebst du den Stift. Ein Finger passt in die Lücke.“ Frage am Ende jeder Zeile: „Fängt dein Satz groß an? Steht der Punkt?“',
        watch: 'Auf dem leichteren und dem Blatt für alle ist der erste Satz grau zum Nachspuren gedruckt, dann folgen kurze Sätze zum Abschreiben, auf dem leichteren die kürzesten. Das schwerere hat längere Sätze ohne Spurvorlage, mit ß und Umlauten. Unter jedem Satz stehen zwei Zeilen in der Lineatur, genug Platz auch für einen langen Satz.',
      },
    },
    '2:copy-correctly': {
      title: 'Richtig abschreiben in fünf Schritten',
      objective: 'Die Kinder schreiben Wörter, Wortgruppen und Sätze in fünf Schritten ab (lesen, merken, abdecken, aufschreiben, vergleichen), streichen Fehler durch, schreiben das Wort richtig daneben und zählen, was ohne Fehler ist.',
      routine: 'Tag 1: Du spielst die fünf Schritte groß vor: Ein Wort steht auf einem Zettel, du liest es, sprichst es, drehst den Zettel um, schreibst es an die Tafel und vergleichst laut Buchstabe für Buchstabe. Die Kinder machen jeden Schritt mit einer Bewegung mit. Tag 2: Paare üben mit Wortkarten, ein Kind deckt ab, das andere schreibt und vergleicht.',
      note: {
        mistake: 'Die Kinder schreiben ab, ohne abzudecken: Sie schauen nach jedem Buchstaben zurück und merken sich nichts. Beim Vergleichen schauen sie nur, ob das Wort ungefähr gleich aussieht, und übersehen doppelte Buchstaben, ie oder ß. Einen Fehler verbessern sie, indem sie im Wort herummalen, statt es durchzustreichen und neu zu schreiben.',
        words: 'Sag: „Erst merken, dann abdecken. Wenn du schreibst, siehst du das Wort nicht.“ Zum Vergleichen: „Fahr mit dem Finger unter beiden Wörtern entlang, Buchstabe für Buchstabe.“ Bei einem Fehler: „Streich das ganze Wort durch und schreib es neu daneben. Durchstreichen ist erlaubt: So sieht man, dass du selbst verbessert hast.“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder einzelne Wörter ab, auf dem Blatt für alle Wortgruppen, auf dem schwereren ganze Sätze in Schreibschrift. Auf dem leichteren und dem Blatt für alle wird die Vorlage an der Linie „Hier knicken“ umgeklappt; auf dem schwereren deckt das Kind den Satz mit einem Streifen Papier ab. Am Ende zählen die Kinder, was ohne Fehler war: Freu dich über die Zahl, nicht über null Fehler.',
      },
    },
    // ── Rechtschreibstrategien ──────────────────────────────────────────────────────────────────────────────────
    '2:lengthen-to-spell': {
      title: 'Verlängern: Hund oder Hunt?',
      objective: 'Die Kinder entscheiden am Wortende zwischen d oder t, b oder p und g oder k, indem sie das Wort verlängern (Hund, Hun-de; er lebt, wir le-ben; lieb, das lie-be Kind) und in Silben sprechen.',
      routine: 'Tag 1: Ihr spielt „Verlängern“ mit Bewegung: Du sagst ein Wort wie Bild, die Kinder ziehen die Hände auseinander und rufen das lange Wort in Silben: „Bil-der!“, dann klatscht ihr den Laut am Silbenanfang. Tag 2: Paare ziehen Bildkarten (Rad, Weg, Sand, Kalb), sagen das lange Wort und legen die Karte zum Buchstaben d, t, b, p, g oder k.',
      note: {
        mistake: 'Die Kinder schreiben, was sie am Wortende hören: Hunt, Korp, Zuk. Beim Verlängern bilden sie ein Wort, das den Laut wieder verschluckt (Hand und Handschuh statt Hände). Bei Wörtern ohne Bild wissen sie nicht, wie man verlängert: Ein Tunwort braucht „wir“, ein Wiewort ein Nomen dahinter.',
        words: 'Sag: „Am Ende eines Wortes klingen d und t gleich. Mach das Wort länger, dann hörst du es.“ Gib die drei Wege vor: „Nomen: mehr davon (ein Rad, viele Rä-der). Tunwort: mit wir (er lebt, wir le-ben). Wiewort: mit einem Nomen (lieb, das lie-be Kind).“ Frage: „Hörst du am Anfang der zweiten Silbe ein d oder ein t?“',
        watch: 'Auf dem leichteren Blatt geht es nur um d oder t, mit Bildern. Auf dem Blatt für alle kommen b oder p und g oder k dazu und unten Tunwörter ohne Bild. Das schwerere hat auch Wiewörter, zum Beispiel alt, rund, kalt und wild, die man mit einem Nomen verlängert. Die Kinder schreiben jedes Mal das lange Wort auf die Linie: Prüfe, dass es wirklich länger ist.',
      },
    },
    '2:derive-to-spell': {
      title: 'Ableiten: Bäume kommt von Baum',
      objective: 'Die Kinder entscheiden zwischen ä und e, äu und eu, indem sie ein verwandtes Wort mit a oder au suchen (Bälle von Ball, Bäume von Baum), und erkennen Wörter, die kein solches Wort haben.',
      routine: 'Tag 1: Wortkarten mit a und au liegen auf einer Seite des Kreises (Kamm, Gans, Haut, Bauch), Karten mit ä und äu auf der anderen. Die Kinder bauen Brücken: Sie legen jedes Paar mit einem Seil oder Streifen zusammen und sagen „Kämme kommt von Kamm“. Tag 2: Ihr sammelt Wörter mit ä aus Klassenbüchern und sucht zu jedem das verwandte Wort.',
      note: {
        mistake: 'Die Kinder schreiben Becher und Heft mit ä, weil sie gelernt haben, dass ä wie e klingt, ohne ein verwandtes Wort zu prüfen. Bei äu und eu raten sie: „Mäuse“ schreiben sie mit eu. Sie finden ein Wort mit a, das gar nicht verwandt ist, nur ähnlich klingt.',
        words: 'Sag: „Ä und e klingen gleich. Ä schreibst du nur, wenn es ein verwandtes Wort mit a gibt.“ Frage: „Gibt es dazu ein Wort mit a oder au? Ist es wirklich verwandt, oder klingt es nur ähnlich?“ Bei Wörtern ohne Partner: „Dann bleibt es e oder eu, und du machst einen Strich.“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder unter jedes Bild links das Wort mit a, setzen rechts ä ein und malen die Brücke an. Das Blatt für alle bringt äu dazu und unten Wörter, zum Beispiel Heft, Räuber oder Freund, bei denen man prüft, ob es ein verwandtes Wort gibt. Auf dem schwereren entscheiden die Kinder e oder ä und eu oder äu selbst und schreiben das verwandte Wort dazu.',
      },
    },
    '2:spelling-rules#doppelte-mitlaute': {
      title: 'Doppelte Mitlaute nach kurzem Selbstlaut',
      objective: 'Die Kinder sprechen Wörter in Silben, markieren den ersten Selbstlaut als kurz (Punkt) oder lang (Strich) und schreiben nach einem kurzen Selbstlaut zwei gleiche Mitlaute (Sonne, Teller), nach einem langen einen (Rabe, Vase).',
      routine: 'Tag 1: Ihr sprecht Wörter in Silben und schwingt dabei: Bei einem kurzen Selbstlaut stampfen die Kinder einmal kurz (Mut-ter), bei einem langen gehen sie langsam in die Hocke (Na-se). Tag 2: Mit Silbenkarten bauen Paare Wörter; bei kurzem Selbstlaut legen sie zwei gleiche Buchstabenkarten zwischen die Silben, eine ans Ende der ersten, eine an den Anfang der zweiten.',
      note: {
        mistake: 'Die Kinder hören den Unterschied zwischen kurz und lang nicht und verdoppeln nach Gefühl: „Hosse“, „Kisen“. Bei Einsilbern wie Ball oder Schiff schreiben sie einen Buchstaben, weil sie das Wort nicht verlängern. Ein Wort mit zwei verschiedenen Mitlauten nach dem kurzen Selbstlaut (Hemd, Kante) verdoppeln sie auch.',
        words: 'Sag: „Sprich das Wort in Silben: Mut-ter. Hörst du? Die erste Silbe hört mit t auf, die zweite fängt mit t an.“ Frage: „Ist der Selbstlaut kurz wie ein Klatschen oder lang wie ein Gähnen?“ Bei Einsilbern: „Mach das Wort länger: Fell, Fel-le.“',
        watch: 'Auf dem leichteren Blatt setzen die Kinder unter den ersten Selbstlaut Punkt oder Strich und schreiben einen oder zwei Mitlaute in die Lücke. Das Blatt für alle hat dazu Einsilber, die verlängert werden. Das schwerere ist ein Diktat: Du liest zwölf Wörter von der Lehrerseite zweimal vor, die Kinder ordnen sie in zwei Spalten ein. Sprich deutlich, aber nicht übertrieben.',
      },
    },
    '2:spelling-rules#ck-und-tz': {
      title: 'ck und tz nach kurzem Selbstlaut',
      objective: 'Die Kinder entscheiden nach dem Selbstlaut vor der Lücke, ob ck oder k und tz oder z geschrieben wird: nach kurzem Selbstlaut ck und tz (Socke, Katze), nach Mitlaut, langem Selbstlaut oder au, ei, eu k und z (Bank, Brezel, Kreuz).',
      routine: 'Tag 1: Die Klasse spricht Wörter in Silben und schaut auf den Laut direkt vor ck oder k: Bei einem kurzen Selbstlaut tippen die Kinder zweimal schnell auf den Tisch (ck, tz), sonst einmal (k, z). Tag 2: Paare sortieren Bildkarten (Decke, Park, Blitz, Salz) in zwei Kisten und begründen jede Karte mit dem Laut davor.',
      note: {
        mistake: 'Die Kinder schreiben tz nach einem Mitlaut („Piltz“, „Krantz“) oder nach au, ei, eu („Kreutz“), und ck nach einem Mitlaut („Banck“), weil sie nur auf den Klang von z und k hören. Bei Wörtern mit langem Selbstlaut wie Brezel oder Schaukel schreiben sie tz oder ck, weil das Wort lang ist. Manche schreiben „zz“ und „kk“.',
        words: 'Sag: „Schau auf den Laut direkt vor der Lücke. Ist er ein kurzer Selbstlaut? Dann ck oder tz.“ Frage: „Steht davor ein Mitlaut wie n, l oder r? Oder au, ei, eu? Dann nur k oder z.“ Merksatz: „Nach l, n, r, das merke ja, steht nie tz und nie ck.“',
        watch: 'Das leichtere Blatt übt nur ck oder k, das Blatt für alle nur tz oder z. Das schwerere mischt beides und hat unten Sätze mit Lücken. Lass bei jedem Wort zuerst in Silben sprechen und auf den Laut vor der Lücke zeigen, dann einkreisen.',
      },
    },
    '2:spelling-rules#langes-ie': {
      title: 'Langes i: Wörter mit ie',
      objective: 'Die Kinder hören bei Bildwörtern ein langes oder kurzes i, schreiben das lange i als ie (Ziege, Brief) und das kurze als i (Fisch, Ring) und merken sich Wörter mit langem i ohne e, wie Igel und Tiger, als Merkwörter.',
      routine: 'Tag 1: Ihr sprecht Bildwörter in Silben, bei einem langen i ziehen die Kinder ein Gummiband lang auseinander (Wie-se), bei einem kurzen schnipsen sie (Kind). Tag 2: An der Tafel hängen drei Plakate, langes i mit ie, kurzes i und ein Herz für Merkwörter; die Kinder kleben Bildkarten auf das passende Plakat und schreiben das Wort darunter.',
      note: {
        mistake: 'Die Kinder schreiben ie auch bei kurzem i („Fiesch“, „Tiesch“), weil sie gelernt haben, dass i oft mit e kommt. Igel und Tiger schreiben sie mit ie, weil das i lang ist. In den Sätzen schreiben sie „ligt“ oder „spriengen“, weil sie das Wort nicht langsam sprechen und auf das i hören.',
        words: 'Sag: „Sprich das Wort in Silben. Kannst du das i lang ziehen? Dann schreibst du meist ie.“ Frage: „Ist das i kurz wie bei Kind?“ Zu den Merkwörtern: „Manche Wörter haben ein langes i ohne e, wie Kino oder Krokodil. Die kommen zum Herz, die merken wir uns.“',
        watch: 'Auf dem leichteren Blatt setzen die Kinder ie in die Lücke und schreiben das ganze Wort. Auf dem Blatt für alle sortieren sie zwölf Bildwörter in drei Spalten: langes i mit ie, kurzes i, Merkwörter. Das schwerere hat dazu Sätze, in die ie oder i eingesetzt wird. Merkwörter auf dem Blatt sind zum Beispiel Igel, Tiger oder Kiwi: langes i ohne e.',
      },
    },
    '2:tricky-words-could-would-should': {
      title: 'Merkwörter mit Dehnungs-h',
      objective: 'Die Kinder schneiden Merkwortkarten mit Dehnungs-h aus (Möhre, Zahn, Uhr, Fahrrad), üben jedes Wort mit ansehen, abdecken, auswendig schreiben und vergleichen, legen sie in die Wörterkiste und setzen sie in Sätze ein.',
      note: {
        mistake: 'Die Kinder schreiben das h an der Stelle, wo sie es zu hören glauben, oder lassen es weg: „Zan“, „Ur“, „Möre“. Sie setzen ein h auch in andere Wörter mit langem Selbstlaut („Tohr“, „Rahbe“), weil sie eine Regel erwarten, wo es keine gibt.',
        words: 'Sag: „Das h hörst du nicht. Es zeigt nur, dass der Selbstlaut davor lang ist. Darum ist es ein Merkwort.“ Frage: „Wo steckt das stumme h? Zeig mit dem Finger.“ Beim Üben: „Ansehen, abdecken, auswendig schreiben, vergleichen und abhaken.“ Zum Partnerdiktat: „Vergleicht mit der Karte, nicht mit dem Nachbarn.“',
        watch: 'Auf dem leichteren Blatt sind es fünf Karten mit Bild und Übungsfeldern. Das Blatt für alle hat zehn Karten (zum Beispiel auch Huhn, Stuhl, Lehrerin, Hahn) und Sätze mit Lücken; das schwerere hat sechs Karten, dazu Merkwörter ohne Bild, zum Beispiel ihr, fahren und wohnen, und Sätze mit Lücken. Alle enden mit dem Partnerdiktat. Die Karten bleiben in der Wörterkiste und werden wiederholt.',
      },
    },
    '2:spelling-rules#eszett': {
      title: 'Wörter mit ß',
      objective: 'Die Kinder hören, was vor dem s-Laut steht, und schreiben nach langem Selbstlaut oder au, ei, eu ß (Fuß, Strauß, heiß) und nach kurzem Selbstlaut ss (Fluss, Kissen), Einsilber prüfen sie durch Verlängern.',
      routine: 'Tag 1: Die Kinder sprechen Wörter mit s-Laut und zeigen mit den Armen: lang ausgebreitet für einen langen Selbstlaut oder au, ei, eu (Grö-ße), kurz geklatscht für einen kurzen (Tas-se). Tag 2: Paare legen Wortkarten mit Lücke an zwei Schilder, „ß“ und „ss“, und verlängern jeden Einsilber laut, bevor sie ihn legen.',
      note: {
        mistake: 'Die Kinder schreiben ß, wo ein kurzer Selbstlaut steht („Flüße“, „Waßer“), oder ss nach au und ei („Strauss“, „heiss“). Bei Einsilbern wie Fuß und Fluss können sie nicht entscheiden, weil sie das Wort nicht verlängern. Das ß schreiben sie wie ein B.',
        words: 'Sag: „Hör auf den Laut vor dem s. Lang oder au, ei, eu: ß. Kurz: ss.“ Frage: „Wie klingt der Selbstlaut, lang wie bei Flöße oder kurz wie bei Pässe?“ Bei Einsilbern: „Mach das Wort länger: Floß, Flö-ße. Pass, Päs-se.“ Zeig, wie man ß in einem Zug schreibt.',
        watch: 'Auf dem leichteren Blatt geht es nur um ß: Die Kinder kreisen ein, was sie vor dem s hören, und schreiben ß. Auf dem Blatt für alle entscheiden sie zwischen ß und ss. Auf dem schwereren verlängern sie zuerst Einsilber und setzen dann in Sätze ß oder ss ein. Sprich die Wörter vor, wenn ein Kind den Selbstlaut nicht hört.',
      },
    },
    '2:spelling-talk': {
      title: 'Das Rechtschreibgespräch: Wie schreibt man das?',
      objective: 'Die Kinder schauen auf die schwierige Stelle eines Wortes, wählen die Strategie, die hilft (mitsprechen, verlängern, ableiten, merken), und erklären einem Partner in einem Satz, warum das Wort so geschrieben wird.',
      routine: 'Tag 1: Vier Ecken des Raumes bekommen Schilder: Mitsprechen, Verlängern, Ableiten, Merken. Du zeigst ein Wort mit farbiger Stelle (Kämme, Zwerg, Mutter, Sohn), die Kinder gehen in die Ecke der Strategie und eine Ecke erklärt ihre Wahl. Tag 2: Paare schreiben eigene Fehlerwörter aus dem Heft auf Karten und erklären sie sich mit „Ich schreibe …, weil …“.',
      note: {
        mistake: 'Die Kinder nennen eine Strategie, ohne sie auszuführen: Sie sagen „Verlängern“, aber bilden kein langes Wort. Bei Ball wählen sie „Mitsprechen“, weil sie das Wort hören, obwohl man es erst verlängern muss. Die Erklärungen der Kinder bleiben bei „weil man das so schreibt“.',
        words: 'Gib den Satz vor: „Ich schreibe …, weil …“, zum Beispiel: „Ich schreibe g, weil ich in Zwerge ein g höre.“ Frage: „Welche Stelle ist schwierig? Was hilft genau bei dieser Stelle?“ Sag: „Merken ist die letzte Strategie. Erst prüfen wir die anderen drei.“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder bei vier Wörtern die Strategie ein und sagen ihrem Partnerkind warum. Das Blatt für alle hat sechs Wörter mit einer Sprechblase für die Erklärung, das schwerere dazu drei eigene Fehlerwörter. Die Lösungen und Beispielsätze stehen auf der Lehrerseite. Bei Ball oder Fuß hilft das Verlängern, auch wenn man das Wort gut hört.',
      },
    },
    // ── Wortschatz (angehängt) ──────────────────────────────────────────────────────────────────────────────────
    '1:words-by-category': {
      title: 'Oberbegriffe: Was gehört zusammen?',
      objective: 'Die Kinder finden in Wortgruppen das Kuckucksei, das nicht dazugehört, schreiben den Oberbegriff aus dem Wortspeicher auf (Kleidung, Werkzeug, Obst) und sammeln zu weiteren Oberbegriffen eigene Wörter.',
      routine: 'Tag 1: In einem Korb liegen echte Dinge und Bildkarten gemischt (ein Handschuh, eine Mandarine, ein Schraubenzieher, ein Löffel). Die Kinder legen sie in Reifen und geben jedem Reifen ein Schild mit dem Oberbegriff. Tag 2: Ein Kind schmuggelt in eine fertige Gruppe ein Kuckucksei, die anderen finden es und sagen, zu welchem Oberbegriff es eigentlich gehört.',
      note: {
        mistake: 'Die Kinder streichen das Ding durch, das anders aussieht oder das sie nicht mögen, statt nach dem Oberbegriff zu fragen. Beim Oberbegriff schreiben sie ein Wort aus der Gruppe hin („Hose“ statt Kleidung) oder ein Wort, das nichts sagt, wie „Sachen“ oder „Dinge“. Beim Sammeln nennen sie Wörter, die zu einem anderen Oberbegriff passen.',
        words: 'Frage: „Was sind vier von diesen Dingen zusammen? Wie heißt das Wort für alle?“ Sag: „Der Oberbegriff ist ein Dach für alle Wörter darunter.“ Zum Kuckucksei: „Zu welchem Oberbegriff gehört das Kuckucksei stattdessen?“ Beim Sammeln: „Passt dein Wort unter dieses Dach?“',
        watch: 'Auf dem leichteren Blatt hat jede Gruppe Bilder und Wörter, auf dem Blatt für alle nur Wörter. Das schwerere endet mit einer eigenen Gruppe mit Kuckucksei für das Partnerkind. Unten sammeln die Kinder zu drei weiteren Oberbegriffen je vier Wörter, zum Beispiel Getränke, Tiere und Gemüse. Der Wortspeicher hat mehr Oberbegriffe, als gebraucht werden: Nicht jeder passt zu einer Gruppe.',
      },
    },
    'K:two-meanings': {
      title: 'Teekesselchen: ein Wort, zwei Bedeutungen',
      objective: 'Die Kinder verbinden Bilder, die gleich heißen (der Hahn auf dem Hof und der Wasserhahn), malen zu einem Bild ohne Partner seine zweite Bedeutung, lesen kleine Witze, in denen ein Teekesselchen steckt, und spielen das Ratespiel Teekesselchen.',
      routine: 'Tag 1: Ihr spielt Teekesselchen im Kreis: Zwei Kinder einigen sich heimlich auf ein Wort wie Bank und beschreiben abwechselnd ihre Bedeutung: „Auf meinem Teekesselchen sitzt man im Park.“ „In meinem Teekesselchen liegt Geld.“ Die Klasse rät. Tag 2: Paare erfinden eigene Teekesselchen-Rätsel und spielen sie einer anderen Gruppe vor.',
      note: {
        mistake: 'Die Kinder verbinden Bilder, die ähnlich aussehen, statt gleich zu heißen. Beim Bild ohne Partner malen sie dasselbe noch einmal, statt die zweite Bedeutung zu suchen. Die Witze verstehen sie nicht, weil sie nur die erste Bedeutung kennen: Bei der Maus neben dem Laptop denken sie an ein Tier.',
        words: 'Frage: „Wie heißt das Bild? Gibt es noch etwas, das genauso heißt?“ Sag: „Ein Teekesselchen ist ein Wort mit zwei Bedeutungen.“ Zu den Witzen: „Was hat das eine Kind gemeint, was hat das andere verstanden?“ Zum Spiel: „Sag nur, was dein Teekesselchen tut oder wo es ist, nicht das Wort selbst.“',
        watch: 'Auf dem leichteren Blatt verbinden die Kinder die Paare und malen zum Bild ohne Partner, zum Beispiel der Birne, die zweite Bedeutung. Auf dem Blatt für alle schreiben sie das Wort neben das Bild, auf dem schwereren zum Schluss zwei Sätze, die beide Bedeutungen zeigen. Alle Blätter haben die Witze und das Spiel „Mein Teekesselchen kräht. Mein Teekesselchen tropft.“',
      },
    },
    'K:bilingual-cards': {
      title: 'Wörter in vielen Sprachen',
      objective: 'Die Kinder sprechen Wörter auf Deutsch und auf Englisch, sammeln dieselben Wörter in ihren Familiensprachen und entdecken Wörter, die in beiden Sprachen ähnlich klingen (Koala, koala; Otter, otter), und solche, die ganz verschieden sind (Löwe, lion).',
      routine: 'Tag 1: Ihr legt die ausgeschnittenen Bildkarten in die Kreismitte. Zu jeder Karte sagen Kinder, die eine weitere Sprache sprechen, das Wort in ihrer Sprache, und die Klasse spricht es nach. Tag 2: Die Kinder fragen zu Hause nach zwei Wörtern in einer Familiensprache, schreiben sie auf die Rückseite der Karte und hängen sie an die Wörterwand.',
      note: {
        mistake: 'Die Kinder lesen das englische Wort wie ein deutsches: lion als „Li-on“, bear als „Be-ar“. Kinder mit einer weiteren Familiensprache trauen sich nicht, ihr Wort zu sagen, oder schämen sich für eine Sprache, die sonst niemand in der Klasse spricht. Ähnliche Wörter halten manche für dasselbe Wort.',
        words: 'Sag: „Jede Sprache hat ihre eigenen Wörter. Wer zwei Sprachen spricht, hat zwei Wörter für ein Ding.“ Frage: „Klingt das Wort in deiner Sprache ähnlich wie auf Deutsch oder ganz anders?“ Lade ein: „Wer kann uns das Wort in einer anderen Sprache beibringen?“ Sprich das englische Wort vor, bevor die Kinder es lesen.',
        watch: 'Die deutschen Blätter drucken Deutsch und Englisch: Das leichtere hat vier große Karten, das Blatt für alle acht, das schwerere zwölf kleinere. Weitere Sprachen kommen von den Kindern; sammelt sie auf der Rückseite der Karten. Frag vorher, welche Sprachen in den Familien gesprochen werden, und zwinge kein Kind, etwas vorzusagen.',
      },
    },
    // ── Erzählen, einladen und Briefe schreiben ─────────────────────────────────────────────────────────────────
    '2:true-story-plan-draft': {
      title: 'Ein Erlebnis erzählen und aufschreiben',
      objective: 'Die Kinder planen ein eigenes Erlebnis mit Anfang (Wann? Wo? Wer?), Mitte und Schluss mit einem Gefühl, erzählen es einem Partner und schreiben es mit Überschrift und Wörtern für die Reihenfolge auf.',
      routine: 'Tag 1: Ihr sitzt im Erzählkreis. Du erzählst ein kleines Erlebnis und hältst dabei drei Finger hoch: Anfang, Mitte, Schluss. Danach erzählen zwei Kinder ihr Erlebnis, und die Klasse fragt nach: Wann war das? Wo? Wie hast du dich gefühlt? Tag 2: Jedes Kind erzählt sein Erlebnis einem Partner, bevor es den Schreibplan ausfüllt.',
      note: {
        mistake: 'Die Kinder schreiben über den ganzen Tag statt über ein Erlebnis: Aufstehen, Frühstück, Schule, Abendessen. Jeder Satz beginnt mit „Dann“. Der Schluss fehlt oder heißt nur „Das war schön.“, ohne zu sagen, wie sie sich gefühlt haben. Die Überschrift verrät alles („Ich bin ins Wasser gefallen“).',
        words: 'Sag: „Ein Erlebnis ist ein kleiner Moment, nicht der ganze Tag.“ Frage zum Anfang: „Wann war das? Wo warst du? Wer war dabei?“ Zur Mitte: „Was ist passiert? Was war das Besondere?“ Zum Schluss: „Wie hast du dich gefühlt?“ Zeig den Wortspeicher: zuerst, dann, plötzlich, danach, zum Schluss.',
        watch: 'Auf dem leichteren Blatt helfen Satzanfänge in jedem Teil des Schreibplans. Auf dem Blatt für alle schreiben die Kinder Stichwörter und nehmen die Wortspeicher für die Reihenfolge und für Gefühle (froh, stolz, erschrocken, traurig). Auf dem schwereren müssen „plötzlich“ und ein Gefühl im Text vorkommen. Der Text selbst steht auf der zweiten Seite mit Überschrift.',
      },
    },
    '2:revise-edit-story': {
      title: 'Meinen Text laut vorlesen und verbessern',
      objective: 'Die Kinder lesen einen Mustertext laut, prüfen ihn mit einer Checkliste (gleiche Satzanfänge, ein fehlendes Wort, die Reihenfolge, ein Schluss) und verbessern ihn; auf dem schwereren Blatt prüfen sie danach ihren eigenen Text.',
      routine: 'Tag 1: Du liest einen eigenen kurzen Text vor, in dem jeder Satz mit „Dann“ beginnt. Die Kinder heben die Hand bei jedem Dann. Gemeinsam ersetzt ihr die Anfänge an der Tafel und lest den Text noch einmal: Was klingt jetzt besser? Tag 2: Jedes Kind liest seinen Text vom letzten Mal einem Partner laut vor und hört dabei selbst, wo etwas fehlt.',
      note: {
        mistake: 'Die Kinder lesen still statt laut und finden darum das fehlende Wort nicht, weil das Auge es ergänzt. Sie ersetzen jedes Dann durch „Und dann“. Beim Verbessern schreiben sie den ganzen Text noch einmal ab, statt nur die Stellen zu ändern. Die Reihenfolge prüfen sie nicht, weil sie nicht fragen, was zuerst passiert ist.',
        words: 'Sag: „Lies laut. Dein Ohr findet, was dein Auge überliest.“ Frage bei jedem Punkt der Checkliste: „Fangen die Sätze verschieden an? Fehlt ein Wort? Stimmt die Reihenfolge? Gibt es einen Schluss?“ Zeig, wie man verbessert: „Streich durch und schreib darüber. Fehlt ein Wort, setz an die Stelle das Einfügezeichen und schreib das Wort darüber.“',
        watch: 'Auf dem leichteren Blatt beginnen alle Sätze von Mias Text mit „Dann“, die Kinder schreiben neue Satzanfänge in die Kästchen und nehmen den Wortspeicher. Auf dem Blatt für alle prüfen sie einen Text wie „Im Schwimmbad“ mit der Checkliste. Auf dem schwereren prüfen sie danach ihren eigenen Text und zählen, wie viele Sätze sie verbessert haben.',
      },
    },
    '2:revise-edit-story#rueckmeldung-geben': {
      title: 'Was mir an deinem Text gefällt: Rückmeldung geben',
      objective: 'Die Kinder hören zu, wenn ein anderes Kind seinen Text vorliest, und geben eine freundliche, genaue Rückmeldung: Was gefällt mir? Welches Wort ist schön? Welchen Wunsch habe ich? Auf dem schwereren Blatt stellen sie eine Frage zum Text.',
      routine: 'Tag 1: Ihr spielt eine Schreibkonferenz vor: Du liest einen kurzen Text vor, zwei Kinder geben Rückmeldung, eins mit „Das ist gut“, eins mit „Mir gefällt das Wort plötzlich, weil es spannend ist“. Die Klasse sagt, welche Rückmeldung mehr hilft. Tag 2: In Dreiergruppen liest jedes Kind seinen Text vor, die anderen schreiben ihre Rückmeldung auf den Bogen.',
      note: {
        mistake: 'Die Rückmeldungen bleiben allgemein („Schön!“, „Gut gemacht.“) oder werden zur Kritik an der Schrift und an Fehlern. Beim Wunsch schreiben die Kinder, was sie selbst anders gemacht hätten, statt was dem Text helfen würde. Das Kind, das vorliest, verteidigt sich, statt zuzuhören.',
        words: 'Sag: „Ein Stern sagt genau, was gut ist: ein Wort, ein Satz, eine Stelle.“ Gib die Satzanfänge des Bogens vor: „Mir gefällt besonders …“, „Ein schönes Wort ist …“, „Ich wünsche mir noch …“. Zum Kind, das vorliest: „Du hörst zu und sagst danke. Was du änderst, entscheidest du selbst.“',
        watch: 'Auf dem leichteren Blatt malen die Kinder zu drei Sätzen ein Gesicht an (Ich habe deinen Text verstanden; Dein Text ist spannend oder lustig; Die Sätze fangen verschieden an) und schreiben, was ihnen gefällt. Das Blatt für alle hat zwei Sterne und einen Wunsch, das schwerere dazu eine Frage an den Text. Der Tipp für die Autorin oder den Autor steht auf jedem Blatt.',
      },
    },
    '2:write-an-invitation': {
      title: 'Eine Einladung schreiben',
      objective: 'Die Kinder lesen eine Muster-Einladung, erkennen die fünf Angaben (Wer lädt ein? Wozu? Wann? Wo? Was soll man mitbringen?) und schreiben eine Einladung mit Anrede, allen fünf Angaben und Gruß.',
      routine: 'Tag 1: Du zeigst eine echte Einladung, bei der etwas fehlt (die Uhrzeit). Die Kinder spielen Gäste und fragen nach: „Wann sollen wir kommen?“ Ihr sammelt an der Tafel die fünf Fragen, die eine Einladung beantworten muss. Tag 2: Die Klasse plant ein kleines Fest (zum Beispiel einen Vorlesenachmittag) und schreibt die Einladung an eine andere Klasse.',
      note: {
        mistake: 'Die Kinder vergessen eine der fünf Angaben, meist das Wozu oder die Uhrzeit. Wenn die Einladung an die Eltern geht, schreiben sie wie im Muster „euch“ statt „Sie“. Nach der Anrede fehlt das Komma oder das nächste Wort wird großgeschrieben, und der Gruß steht in derselben Zeile wie der Text.',
        words: 'Sag: „Lies deine Einladung wie ein Gast. Weißt du, wohin du wann kommen sollst und was du mitbringst?“ Frage: „Wem schreibst du? Sagst du du, ihr oder Sie?“ Zur Anrede: „Nach der Anrede kommt ein Komma, und es geht klein weiter.“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder eine Einladung an die Eltern fertig: Die Angaben stehen auf einem Notizzettel, Zeichen zeigen, was wohin gehört. Auf dem Blatt für alle planen sie eine eigene Einladung. Das schwerere vergleicht zwei Geburtstagseinladungen, die Kinder kreuzen an, was in der zweiten fehlt, bevor sie ihre planen.',
      },
    },
    '2:friendly-letter': {
      title: 'Einen Brief schreiben',
      objective: 'Die Kinder benennen die Teile eines Briefes (Ort und Datum, Anrede, Brieftext, Gruß, Unterschrift), schreiben einen eigenen Brief an jemanden, den sie mögen, und schreiben die Adresse auf den Umschlag.',
      routine: 'Tag 1: Du bringst einen echten Brief mit Umschlag mit und zerschneidest eine Kopie in seine fünf Teile. Die Kinder legen die Teile an der Tafel in die richtige Reihenfolge und benennen sie. Tag 2: Jedes Kind schreibt einen Brief an jemanden, den es mag, zum Beispiel an Oma, Opa oder eine Freundin; wer will, nimmt ihn zum Verschicken mit nach Hause.',
      note: {
        mistake: 'Die Kinder schreiben nach der Anrede groß weiter oder setzen kein Komma. Ort und Datum vergessen sie oder schreiben sie unter den Gruß. Gruß und Unterschrift stehen in derselben Zeile. Auf dem Umschlag tauschen sie Absender und Empfänger, und im Brief fehlt eine Frage, auf die man antworten kann.',
        words: 'Sag: „Ein Brief hat fünf Teile, immer in derselben Reihenfolge.“ Zur Anrede: „Liebe Oma, mit Komma, dann geht es klein weiter.“ Frage: „Was möchtest du erzählen? Was möchtest du fragen, damit du eine Antwort bekommst?“ Zum Umschlag: „Wer bekommt den Brief? Das steht unten rechts. Wer schickt ihn? Das steht oben links.“',
        watch: 'Auf dem leichteren Blatt ordnen die Kinder den Teilen eines Briefes Buchstaben zu und schreiben selbst eine Anrede, einen Gruß und eine Unterschrift. Auf dem Blatt für alle schreiben sie auf der zweiten Seite einen eigenen Brief mit Satzanfängen und die Adresse auf den Umschlag, auf dem schwereren mit allen Teilen und einer Frage. Der Musterbrief richtet sich zum Beispiel an Oma oder Opa.',
      },
    },
    // ── Gedichte und flüssig lesen ──────────────────────────────────────────────────────────────────────────────
    '2:poem-parts': {
      title: 'Ein Gedicht: Strophe, Vers und Reim',
      objective: 'Die Kinder lesen ein Frühlingsgedicht, nummerieren die Verse, malen die Reimwörter in der gleichen Farbe an, beantworten Fragen zu Strophen, Versen und Reimen und schreiben auf dem schwereren Blatt eine dritte Strophe.',
      routine: 'Tag 1: Du hängst ein Gedicht auf Streifen an die Tafel, jeder Vers ein Streifen. Die Kinder lesen jeden Vers mit, zählen die Verse und schieben Strophen auseinander; zwei Kinder suchen mit Klebepunkten in gleicher Farbe die Reimwörter. Tag 2: Paare legen ein zerschnittenes Gedicht wieder zusammen und begründen die Reihenfolge mit den Reimen.',
      note: {
        mistake: 'Die Kinder zählen Sätze statt Verse oder halten jede Zeile für eine Strophe. Als Reim malen sie Wörter an, die ähnlich anfangen statt gleich zu enden. In der eigenen Strophe schreiben sie Zeilen, die nicht zum Reimwort am Ende passen, oder die Zeile hat keinen Sinn mehr, nur damit es sich reimt.',
        words: 'Sag: „Ein Vers ist eine Zeile des Gedichts. Eine Strophe sind mehrere Verse, die zusammenstehen.“ Frage: „Wie viele Verse hat die Strophe? Wie viele Strophen hat das Gedicht?“ Zum Reim: „Hör auf das Ende: Hund und Mund klingen am Ende gleich.“ Zur eigenen Strophe: „Das Reimwort steht schon am Zeilenende. Was passiert davor?“',
        watch: 'Auf dem leichteren Blatt steht eine Strophe mit vier Versen, dazu Fragen und ein Bild. Auf dem Blatt für alle hat das Gedicht zwei Strophen. Auf dem schwereren schreiben die Kinder eine dritte Strophe, die Reimwörter stehen schon am Ende der Zeilen. Lest das Gedicht vorher laut, damit die Reime hörbar werden.',
      },
    },
    '1:recite-poem#gedicht-auswendig-lernen': {
      title: 'Ein Gedicht auswendig lernen',
      objective: 'Die Kinder lernen ein Gedicht Stufe für Stufe auf der Lern-Treppe auswendig (lesen, mit Bildern sprechen, mit Anfangswörtern sprechen, ganz frei sprechen) und tragen es auf dem schwereren Blatt mit Betonung vor.',
      routine: 'Tag 1: Ihr lernt gemeinsam eine Strophe mit Bewegungen: Zu jedem Vers gibt es eine Geste, die Klasse spricht im Chor, dann nur noch mit den Gesten, dann flüsterst nur noch du die Anfangswörter. Tag 2: Paare üben auf der Lern-Treppe, und wer die oberste Stufe schafft, trägt das Gedicht im Stuhlkreis vor.',
      note: {
        mistake: 'Die Kinder lernen das Gedicht Wort für Wort von vorne, bis sie stecken bleiben, statt Vers für Vers mit den Bildern. Beim Vortrag sprechen sie so schnell wie möglich, ohne Pause am Versende, und betonen jedes Wort gleich. Sie springen auf der Treppe nach oben, bevor die Stufe darunter sicher ist.',
        words: 'Sag: „Eine Stufe nach der anderen. Erst wenn du sie sicher kannst, gehst du weiter.“ Frage: „Welches Bild gehört zu diesem Vers? Welches Wort kommt am Anfang?“ Zum Vortrag: „Am Ende jedes Verses machst du eine kleine Pause. Die unterstrichenen Wörter sagst du stärker.“',
        watch: 'Auf dem leichteren Blatt lernen die Kinder eine Strophe, zum Beispiel aus „Mein Opa“. Auf dem Blatt für alle ein ganzes Gedicht, auf dem schwereren zusätzlich den Vortrag mit Betonung, bei dem ein Partnerkind ankreuzt: laut und deutlich, langsam, Pause am Versende, anschauen, unterstrichene Wörter betonen. Gib für das Auswendiglernen mehrere Tage Zeit.',
      },
    },
    '2:reading-in-phrases': {
      title: 'Über das Zeilenende lesen: Sinnschritte und Satzgrenzen',
      objective: 'Die Kinder lesen einen Text, in dem jeder Satz über ein Zeilenende läuft, ziehen am Zeilenende einen Bogen zum nächsten Zeilenanfang, kreisen jeden Punkt rot ein und lesen in Sinnschritten vor: Sie halten am Satzende an, nicht am Zeilenende.',
      note: {
        mistake: 'Die Kinder machen am Ende jeder Zeile eine Pause, auch mitten im Satz, und lesen über den Punkt hinweg, ohne anzuhalten. Sie lesen Wort für Wort wie ein Roboter. Auf dem schwereren Blatt setzen sie die Striche zwischen jedes Wort oder nur an das Zeilenende.',
        words: 'Sag: „Der Satz hört nicht am Rand auf, er hört am Punkt auf.“ Frage: „Geht der Satz in der nächsten Zeile weiter? Dann zieh den Bogen und lies weiter.“ Zu Sinnschritten: „Welche Wörter gehören zusammen? Die liest du in einem Zug: Am Morgen / läuft der Hund / über die Wiese.“ In der Sinnschritt-Tafel teilt ihr einen Satz in Bögen und hört den Unterschied zum Roboter.',
        watch: 'Auf dem leichteren Blatt ziehen die Kinder die Bögen und kreisen die Punkte ein. Auf dem Blatt für alle sind die Sinnschritte schon mit Strichen markiert und werden in einem Zug gelesen. Auf dem schwereren setzen die Kinder die Striche selbst. Die Lösung, an welchen Zeilenenden ein Bogen gehört, steht auf der Lehrerseite. Zum Schluss liest jedes Kind einem Partner vor.',
      },
    },
    '2:partner-reading': {
      title: 'Lesetandem: zu zweit flüssiger lesen',
      objective: 'Die Kinder lesen einen kurzen Text im Lesetandem nach vier Regeln (zusammen halblaut lesen, das Trainerkind zeigt mit, bei einem Fehler wird leise geklopft, dann liest das Lesekind allein) und tragen nach jedem Durchgang ein, wie viele Wörter in einer Minute gelesen wurden.',
      routine: 'Tag 1: Du spielst mit einem Kind das Lesetandem vor: Ihr lest zusammen, du zeigst mit dem Finger mit, bei einem Fehler klopfst du leise, und das Kind liest das Wort noch einmal. Die Klasse sagt die vier Regeln nach. Tag 2: Feste Paare lesen ihren Text im Tandem, der Klassen-Timer läuft eine Minute, und das Paar trägt Datum und Wortzahl ein. An zwei weiteren Tagen lest ihr denselben Text noch einmal und tragt jedes Mal ein, wie viele Wörter es waren.',
      note: {
        mistake: 'Das Trainerkind sagt das richtige Wort sofort vor, statt zu klopfen und zu warten. Die Paare lesen um die Wette und so schnell, dass Fehler nicht mehr auffallen. Beim Zählen der Wörter verzählen sie sich oder zählen die Zeilen statt der Wörter. Wer vor der Minute fertig ist, hört auf, statt oben weiterzulesen.',
        words: 'Sag zum Trainerkind: „Du klopfst, du sagst nichts. Das Lesekind findet das Wort selbst.“ Zum Lesekind: „Lies so, als ob du jemandem etwas erzählst, nicht so schnell wie möglich.“ Nach jedem Durchgang: „Wie viele Wörter waren es diesmal? Mehr als beim ersten Mal?“',
        watch: 'Das leichtere Blatt hat einen Text mit etwa 60 Wörtern und bunten Silben. Auf dem Blatt für alle sind es etwa 100 Wörter, dazu wird ein Gesicht eingekreist; auf dem schwereren etwa 145, gelesen mit Betonung. Wer vor der Minute fertig ist, fängt oben wieder an und zählt weiter. Wechselt die Rollen, sodass jedes Kind einmal Lesekind ist.',
      },
    },
  },
};
