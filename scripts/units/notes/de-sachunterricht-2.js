'use strict';
/**
 * Lehrerhinweise, Sachunterricht Klasse 2: die 36 Stunden der neun Einheiten der deutschen Jahresplanung
 * (scripts/units/year/design.de.sachunterricht.json): Familie, Wünsche und Werbung; Unser Ort; Luft, Wind und Wetter;
 * Feuer, Notruf 112 und Berufe; Licht, Schatten und Magnete; Wasser und andere Stoffe; Achtsam mit der Umwelt; Wiese
 * und Hecke; Werkzeuge, Türme und Fahrzeuge. Geschrieben aus dem, was die deutschen Blätter jeder Stufe DRUCKEN (Batch
 * SU-2 G2-676 bis G2-702 und die deutsch gemachten oder schon deutschen Blätter der Lernziele, gebaut und gelesen) und
 * aus dem, was die Geldmatte wirklich tut (ihre deutsche Seite). Anrede: du. Keine Übersetzung englischer Hinweise.
 * Sicherheitsangaben (Notruf, Feuer, Gewitter, Giftpflanzen, Gefahrstoffe, Werkzeug) stehen so, wie sie in Deutschland
 * gelten. `node scripts/units/notes/apply.js` führt diese Datei in frontend/content/units/points/de.json zusammen.
 */
module.exports = {
  loc: 'de',
  points: {
    // ── Familie, Wünsche und Werbung ───────────────────────────────────────────────────────────────────────────────
    '1:family-generations': {
      title: 'Familien sind verschieden',
      objective: 'Die Kinder lesen einen Stammbaum über drei Generationen, tragen Namen nach Hinweisen ein und zeichnen die Menschen, die ihnen wichtig sind.',
      routine: 'Tag 1: Du zeichnest an der Tafel den Stammbaum einer Bilderbuchfamilie über drei Generationen. Die Kinder sagen, wer zu wem gehört, und ihr sammelt Wörter: Oma, Opa, Tante, Onkel, Cousin, Geschwister. Dann sprecht ihr darüber, wie verschieden Familien sind. Tag 2: Die Kinder tragen auf dem Blatt die Namen nach den Hinweisen ein und zeichnen auf der Vorlage die Menschen, die ihnen wichtig sind.',
      note: {
        mistake: 'Kinder lesen einen Hinweis wie „Paul ist Annas Papa“ und schreiben Paul in Annas Feld, statt eine Reihe höher. Tante und Oma verwechseln sie, weil beide Frauen in der älteren Reihe sein könnten. Manche fühlen sich ausgeschlossen, wenn ihre Familie anders aussieht als die auf dem Blatt.',
        words: 'Sag: „Oben im Stammbaum stehen die Ältesten, unten die Jüngsten.“ Frage: „Um welches Kind geht es? Wo steht es? Sein Papa steht eine Reihe darüber.“ Zur Vorlage: „Male, wer dir wichtig ist, auch eine Nachbarin oder einen Freund.“',
        watch: 'Das leichtere Blatt hat zwei Hinweise, das Blatt für alle vier, das schwerere fünf. Die Vorlage für den eigenen Stammbaum ist offen: Kein Kind muss Mutter und Vater eintragen, jedes Kind zeichnet, wen es möchte, und niemand fragt vor der Klasse nach Familien.',
      },
    },
    'K:wants-needs': {
      title: 'Was wir brauchen und was wir uns wünschen',
      objective: 'Die Kinder unterscheiden Bedürfnisse, ohne die man nicht gut leben kann (Essen, Wasser, Kleidung, ein Zuhause), von Wünschen, die schön, aber nicht nötig sind (Spielzeug, Fernseher, Süßigkeiten).',
      routine: 'Tag 1: Ihr spielt „Die Insel“: Die Klasse strandet auf einer Insel und darf nur sechs Dinge mitnehmen. Aus Bildkarten wählt jede Gruppe sechs aus und begründet die Wahl. Gemeinsam sortiert ihr an der Tafel in zwei Spalten: brauchen wir zum Leben, wünschen wir uns. Tag 2: Die Kinder verbinden auf dem Blatt jedes Bild mit „Bedürfnisse“ oder „Wünsche“ und sprechen über ein Bild, bei dem sie unsicher waren.',
      note: {
        mistake: 'Kinder ordnen alles, was sie sehr gern haben, den Bedürfnissen zu („Ich brauche meinen Fernseher“). Kleidung halten sie für einen Wunsch, weil sie an neue Lieblingskleidung denken. Manche schämen sich, weil sie zu Hause wenig Spielzeug haben.',
        words: 'Sag: „Ein Bedürfnis brauchst du, um gesund zu leben. Einen Wunsch hättest du gern.“ Frage: „Kannst du ohne das leben und gesund bleiben?“ Zur Kleidung: „Etwas zum Anziehen brauchen wir. Die Jacke mit dem Lieblingsbild wünschen wir uns.“',
        watch: 'Die Bilder wechseln je Stufe; das schwerere Blatt hat acht Bilder, darunter Fahrrad und Bonbons. Achte darauf, dass die Rede über Wünsche nicht zum Vergleich wird, wer zu Hause was hat.',
      },
    },
    '2:pocket-money': {
      title: 'Einkaufen mit Taschengeld',
      objective: 'Die Kinder bestimmen Geldbeträge aus Scheinen und Münzen, entscheiden, ob 5 € für einen Einkauf reichen, rechnen aus, was übrig bleibt, und überlegen vor dem Kaufen, ob sie etwas brauchen oder sich wünschen.',
      routine: 'Tag 1: Am Whiteboard legt ein Kind mit der Geldmatte einen Preis passend mit Euro-Münzen auf die Matte; die Geldmatte zählt den Betrag mit, und danach fragt sie, ob es auch anders geht. Dann baut ihr mit Spielgeld einen Kaufladen mit Preisschildern auf: Jedes Kind hat 5 € und überlegt vor dem Kaufen, ob das Geld reicht. Tag 2: Die Kinder bearbeiten ihr Blatt und erzählen, wofür sie ihr Geld ausgeben würden und warum.',
      note: {
        mistake: 'Kinder zählen die Münzen statt ihres Wertes („Das sind drei Münzen, also 3 €“). Beim Rest-Rechnen ziehen sie vom Preis ab statt vom Geld, das sie haben. Manche denken, eine große Münze sei mehr wert als eine kleine: Das 50-Cent-Stück ist größer als das 1-Euro-Stück und trotzdem weniger wert.',
        words: 'Sag: „Lies auf jeder Münze die Zahl. Fang beim Schein oder bei der größten Münze an und zähle weiter.“ Frage: „Du hast 5 €. Reicht das für beides? Wie viel bleibt dir übrig?“ Vor dem Kauf: „Brauchst du das, oder wünschst du es dir?“',
        watch: 'Das leichtere Blatt zählt Beträge bis 8 € und fragt „brauche ich“ oder „wünsche ich mir“, das Blatt für alle prüft, ob 5 € reichen, und rechnet den Rest, das schwerere rechnet Einkäufe zusammen und fragt Sätze wie „100 Cent sind 1 Euro“. Die Geldmatte zeigt alle Euro-Münzen und kleine Preise bis 1 Euro; Scheine gibt es dort nicht, die kommen aus dem Spielgeld.',
      },
    },
    '2:ad-detective': {
      title: 'Werbung und Medien in meinem Alltag',
      objective: 'Die Kinder benennen Medien (Buch, Tablet, Fernsehen, Hörspiel), führen eine Woche lang ein Medientagebuch und prüfen als Werbedetektive, ob ein Werbeversprechen stimmen kann und was Werbung von ihnen will.',
      routine: 'Tag 1: Du zeigst zwei Werbeanzeigen aus Kinderzeitschriften oder Prospekten. Die Kinder suchen das Versprechen („macht dich stark“, „die schnellsten Schuhe“) und entscheiden mit Daumen hoch oder runter: Kann das stimmen? Ihr sammelt, woran man Werbung erkennt. Tag 2: Die Kinder bearbeiten ihr Blatt; das Medientagebuch nehmen sie mit nach Hause und füllen es eine Woche lang aus.',
      note: {
        mistake: 'Kinder glauben, was im Fernsehen gezeigt wird, stimme immer, und halten Werbung für eine Information. Ein Versprechen, das möglich klingt („Dieser Saft ist aus Orangen gemacht“), lehnen sie ab, weil es Werbung ist; nicht jede Werbeaussage ist falsch, aber jede will verkaufen.',
        words: 'Sag: „Werbung will, dass du etwas kaufst. Darum zeigt sie die Dinge oft schöner, als sie sind.“ Frage: „Kann das wirklich passieren? Woher weißt du das?“ Zum Saft: „Das kann stimmen. Trotzdem will die Werbung, dass du ihn kaufst.“',
        watch: 'Das leichtere Blatt hat die vier Medien und das Medientagebuch, das Blatt für alle zwei Werbeversprechen und Sätze über Werbung, das schwerere drei Versprechen und einen eigenen Satz, was Werbung will. Das Tagebuch bewertet nicht: Wer viel fernsieht, wird nicht getadelt.',
      },
    },
    // ── Unser Ort: Pläne und Wege ──────────────────────────────────────────────────────────────────────────────────
    'K:birds-eye-view': {
      title: 'Von oben gesehen: Pläne lesen und zeichnen',
      objective: 'Die Kinder erkennen Dinge von oben, lesen den Plan eines Klassenzimmers mit einer Legende (Tisch, Stuhl, Fenster, Pult), finden Dinge auf dem Plan wieder und zeichnen einen Tisch mit zwei Stühlen von oben.',
      routine: 'Tag 1: Die Kinder stellen sich auf einen Stuhl und schauen von oben auf einen Tisch mit Becher, Buch und Schere: Was sehen sie jetzt? Dann legt ihr auf dem Boden mit Bauklötzen und Papier euer Klassenzimmer nach und vergleicht mit dem echten Raum. Die Tafel liegt auf dem Plan oben. Tag 2: Die Kinder verbinden auf dem Blatt die Zeichen mit ihrer Bedeutung, zählen Tische und Stühle und ordnen Dinge von der Seite und von oben zu.',
      note: {
        mistake: 'Kinder zeichnen Tische und Stühle von der Seite, mit Beinen, auch wenn sie den Plan von oben zeichnen sollen. Links und rechts auf dem Plan vertauschen sie, wenn sie im Raum anders herum sitzen. Die Legende überspringen sie und raten.',
        words: 'Sag: „Von oben siehst du nur die Platte des Tisches, keine Beine.“ Frage: „Wo ist die Tafel auf dem Plan? Dann ist dort vorn im Raum.“ Zur Legende: „Schau zuerst in die Legende: Welches Zeichen ist der Stuhl?“',
        watch: 'Das leichtere Blatt verbindet vier Zeichen und zählt Tische und Stühle, das Blatt für alle fragt, wo Dinge im Raum liegen, das schwerere prüft Sätze am Plan und lässt einen Tisch mit zwei Stühlen von oben zeichnen. Die Pläne sind von Blatt zu Blatt anders eingerichtet: Lass die Kinder jeden Satz am Plan nachprüfen, statt sich an ein anderes Blatt zu erinnern.',
      },
    },
    '1:city-suburb-town': {
      title: 'Unser Wohnort: Stadt oder Land?',
      objective: 'Die Kinder vergleichen Dorf und Stadt (Felder, Kühe und wenige Menschen; hohe Häuser, Straßenbahn und viele Autos), ordnen Orte wie Rathaus, Bücherei und Feuerwehr ihren Aufgaben zu und beschreiben ihren eigenen Wohnort.',
      routine: 'Tag 1: Du zeigst je ein Foto von einem Dorf und einer Stadt, die Kinder sammeln Unterschiede an der Tafel. Danach macht ihr einen kurzen Gang um die Schule und notiert, was es in eurem Ort gibt (Bäckerei, Spielplatz, Bushaltestelle, Kirche, Rathaus). Tag 2: Die Kinder kreuzen auf dem Blatt an, was eher im Dorf und eher in der Stadt zu finden ist, und verbinden die Orte mit dem, was dort passiert.',
      note: {
        mistake: 'Kinder halten „im Dorf“ für schlechter oder langweiliger als „in der Stadt“ und umgekehrt. Sie meinen, im Dorf gebe es gar keine Autos oder in der Stadt gar keine Wiesen. Das Rathaus kennen viele nicht.',
        words: 'Sag: „Auf dem Blatt steht ‚eher‘: Es gibt das öfter dort, aber nicht nur dort.“ Frage: „Was gibt es bei uns? Wohnen wir eher in einem Dorf oder in einer Stadt?“ Zum Rathaus: „Dort arbeiten die Bürgermeisterin oder der Bürgermeister und viele, die sich um unseren Ort kümmern.“',
        watch: 'Das leichtere Blatt hat vier Sätze und lässt den eigenen Ort malen, das Blatt für alle sechs Sätze und vier Orte, das schwerere fünf Orte und die Frage, wo das Kind wohnt. Kinder, die zwischen zwei Wohnorten pendeln, wählen einen.',
      },
    },
    '2:safe-by-bus': {
      title: 'Unterwegs zu Fuß, mit Bus und Bahn',
      objective: 'Die Kinder kennen das Haltestellenschild, warten mit Abstand zum Bordstein, steigen erst ein, wenn die Tür offen ist, halten sich im Bus fest und gehen nach dem Aussteigen erst über die Straße, wenn der Bus weggefahren ist und sie alles sehen können.',
      routine: 'Tag 1: Ihr baut mit Stühlen einen Bus und mit Kreppband eine Bordsteinkante. Die Kinder spielen die Fahrt: an der Haltestelle mit Abstand warten, nicht drängeln, Ranzen abnehmen, hinsetzen oder festhalten, aussteigen, warten, bis der Bus weg ist. Wer an der Straße wohnt, an der ein Schulbus hält, kann die Haltestelle beschreiben. Tag 2: Die Kinder ordnen auf dem Blatt die Schritte und prüfen die Sätze.',
      note: {
        mistake: 'Kinder gehen direkt vor oder hinter dem haltenden Bus über die Straße, weil sie es eilig haben; dort sieht sie der Autofahrer nicht. Sie rennen dem Bus nach, wenn er schon losfährt. Im Bus bleiben sie stehen, ohne sich festzuhalten.',
        words: 'Sag: „Erst wenn der Bus weggefahren ist, kann ich die Straße sehen, und die Autofahrer sehen mich.“ Frage: „Wo wartest du an der Haltestelle? Wie weit weg vom Bordstein?“ Zum Nachrennen: „Der nächste Bus kommt. Hinterherrennen ist gefährlich.“',
        watch: 'Das leichtere Blatt fragt nach dem Haltestellenschild und vier Sätzen, das Blatt für alle ordnet vier Schritte und fragt, wann man nach dem Aussteigen über die Straße geht, das schwerere ordnet fünf Schritte mit „hinsetzen oder festhalten“. Kinder, die nie Bus fahren, lernen hier für Ausflüge; sprich auch über die Straßenbahn, wenn es sie bei euch gibt.',
      },
    },
    '2:scooter-course': {
      title: 'Mit dem Roller durch den Parcours',
      objective: 'Die Kinder fahren einen Roller-Parcours mit fünf Stationen (Slalom, Bremsen an einer Linie, Engstelle, Schulterblick, Handzeichen), wissen, wie sie mit dem Fuß auf der Bremse über dem Hinterrad bremsen, und halten ihre geschafften Stationen auf einer Laufkarte fest.',
      routine: 'Tag 1: Auf dem Schulhof baut ihr mit Hütchen, Kreide und Seilen die fünf Stationen auf. Jedes Kind fährt mit einem Roller und Helm durch den Parcours; du zeigst an jeder Station vor, was zu tun ist. Kinder ohne Roller wechseln sich mit Schulrollern ab. Tag 2: Ihr übt die Stationen ein zweites Mal, dann malen die Kinder auf ihrer Laufkarte aus, was sie geschafft haben, und schreiben, welche Station schwer war.',
      note: {
        mistake: 'Kinder bremsen mit dem Schuh auf dem Boden statt mit der Fußbremse und rutschen über die Linie. Durch die Engstelle fahren sie schnell, um sie hinter sich zu haben. Beim Schulterblick lenken sie mit und fahren eine Kurve.',
        words: 'Sag: „Bremsen geht mit dem Fuß auf der Bremse über dem Hinterrad.“ An der Engstelle: „Langsam ist hier sicher.“ Zum Schulterblick: „Halte den Lenker gerade und schau nur mit dem Kopf nach hinten.“',
        watch: 'Das leichtere Blatt verbindet drei Stationen mit ihrem Namen, das Blatt für alle fünf mit dem, was man dort tut, und hat zwei Sätze, das schwerere sechs Sätze zu den Regeln mit dem Roller. Ein Helm ist beim Rollerfahren nicht Pflicht, schützt aber den Kopf: Im Parcours fahren alle mit Helm. Frage vorher, ob die Familien Roller und Helm mitgeben können.',
      },
    },
    // ── Luft, Wind und Wetter ──────────────────────────────────────────────────────────────────────────────────────
    '2:air-takes-space': {
      title: 'Luft ist nicht nichts',
      objective: 'Die Kinder zeigen in Versuchen, dass Luft Platz braucht (das Taschentuch im umgedrehten Glas bleibt trocken, der Ballon in der Flasche wird kaum größer) und dass Luftblasen im Wasser nach oben steigen; sie notieren zuerst ihre Vermutung, dann ihre Beobachtung.',
      routine: 'Tag 1: Jede Gruppe hat eine durchsichtige Schüssel mit Wasser, ein Glas, ein Taschentuch und eine leere Flasche. Die Kinder knüllen das Taschentuch fest in den Boden des Glases, vermuten, drücken das Glas mit der Öffnung nach unten gerade ins Wasser und ziehen es gerade wieder heraus. Danach kippen sie die Flasche unter Wasser. Tag 2: Du steckst einen Luftballon in eine Flasche und stülpst die Öffnung über den Flaschenhals; einzelne Kinder versuchen, ihn aufzublasen. Die Kinder halten Vermutung und Beobachtung auf dem Blatt fest.',
      note: {
        mistake: 'Kinder kippen das Glas schräg, dann entweicht Luft, Wasser dringt ein, und das Taschentuch wird nass: Sie schließen daraus, Luft sei doch nichts. Beim Ballon pusten sie so fest, dass sie die Erklärung übersehen. Manche „verbessern“ ihre Vermutung nachträglich.',
        words: 'Sag: „Das Glas ist nicht leer. Es ist voller Luft, und die Luft braucht Platz.“ Frage: „Warum wird der Ballon in der Flasche nicht größer? Was ist schon in der Flasche?“ Zur Vermutung: „Deine Vermutung bleibt stehen, auch wenn es anders kommt. Genau das wollen wir herausfinden.“',
        watch: 'Das leichtere Blatt hat einen Versuch (das Taschentuch im Glas), das Blatt für alle zwei der drei Versuche, das schwerere alle drei; mach mit der Klasse alle drei. Prüfe vor dem Versuch, dass das Taschentuch fest im Glas sitzt und nicht herausfällt. Wasser verschüttet: Handtücher bereithalten. Ein Ballon aus Latex nur, wenn kein Kind eine Latexallergie hat.',
      },
    },
    'K:wind-watch': {
      title: 'Wind ist bewegte Luft',
      objective: 'Die Kinder beobachten eine Woche lang mit einem Windfähnchen den Wind, unterscheiden windstill, leichten und starken Wind und finden am Ende der Woche den windigsten und den ruhigsten Tag.',
      routine: 'Tag 1: Jedes Kind bastelt ein Windfähnchen aus einem Stab und einem Streifen Krepppapier, oder ihr befestigt ein Fähnchen der Klasse draußen am Fenster. Ihr spürt Wind mit einem Fächer und pustet Wattebäusche über den Tisch: Wind ist bewegte Luft. Danach schaut ihr jeden Tag zur gleichen Zeit auf das Fähnchen. Tag 2 (am Ende der Woche): Die Kinder kreisen auf ihrem Blatt jeden Tag ein und finden den windigsten und den ruhigsten Tag.',
      note: {
        mistake: 'Kinder schauen zu verschiedenen Zeiten und vergleichen dann nicht dasselbe. Leichten und starken Wind unterscheiden sie nach dem Gefühl im Gesicht statt nach dem Fähnchen. An einem Tag ohne Beobachtung tragen sie etwas „Passendes“ ein.',
        words: 'Sag: „Wir schauen jeden Tag zur gleichen Zeit auf unser Fähnchen.“ Frage: „Hängt das Fähnchen herunter, flattert es ein bisschen oder steht es fast waagrecht?“ Zum fehlenden Tag: „Wenn wir nicht geschaut haben, bleibt das Feld leer.“',
        watch: 'Das leichtere Blatt hat drei Tage, das Blatt für alle fünf und eine gemalte Fahne, das schwerere dazu den windigsten und den ruhigsten Tag; haben zwei Tage gleich viel Wind, kreisen die Kinder beide ein. Bei Sturm oder Gewitter beobachtet ihr nur durch das Fenster.',
      },
    },
    'K:weather-temperature': {
      title: 'Das Thermometer: Temperatur messen',
      objective: 'Die Kinder lesen an einem Thermometer mit Legende ab, ob es kalt, warm oder heiß ist, ordnen passende Kleidung zu und zeichnen eine Woche lang das Wetter mit Wettersymbolen auf.',
      routine: 'Tag 1: Ihr hängt ein Thermometer draußen in den Schatten und eines ins Klassenzimmer. Die Kinder sehen, wie die rote oder blaue Säule steigt, wenn du das Thermometer kurz in eine Schüssel mit warmem Wasser hältst, und fällt, wenn du es in kaltes Wasser hältst. Gemeinsam lest ihr ab, ob es draußen kalt, warm oder heiß ist, und sucht passende Kleidung aus. Tag 2: Die Kinder kreisen auf dem Blatt zu jedem Thermometer das passende Bild ein und beginnen das Wetterprotokoll für die Woche.',
      note: {
        mistake: 'Kinder lesen am oberen Ende des Thermometers ab statt dort, wo die Säule endet. Sie denken, das Thermometer mache warm oder kalt. Das Thermometer in der Sonne zeigt viel mehr an als das im Schatten, und das halten sie für die Lufttemperatur.',
        words: 'Sag: „Schau, wo die Säule aufhört. Dort liest du ab.“ Frage: „Was ziehst du an, wenn die Säule so hoch steht?“ Zum Messen: „Wir hängen das Thermometer in den Schatten, sonst misst es die Sonne mit.“',
        watch: 'Das Thermometer-Blatt und das Wetterprotokoll gibt es je als ein Blatt für alle. Das Protokoll hat Wettersymbole für Sonne, Wolken, Regen, Gewitter, Schnee und Regenbogen; die Kinder zeichnen jeden Tag selbst das passende ein. Glasthermometer nur von dir anfassen lassen.',
      },
    },
    'K:weather-ready': {
      title: 'Bei Gewitter, Hitze und Glätte richtig handeln',
      objective: 'Die Kinder wissen, was sie bei Gewitter tun (in ein Haus oder ein Auto gehen, nicht unter einen einzelnen Baum, nicht schwimmen), bei Hitze (viel Wasser trinken, mittags in den Schatten, Sonnencreme) und bei Glätte (langsam mit kleinen Schritten, am Geländer festhalten).',
      routine: 'Tag 1: Ihr sammelt Erlebnisse mit Gewitter, Hitze und Glatteis. Zu jedem Wetter hängst du ein Bild an die Tafel, die Kinder legen Regelkarten dazu und spielen sie vor: auf dem Glatteis mit kleinen Schritten gehen, sich bei Hitze in den Schatten setzen. Bei Gewitter zeigst du an einem Bild, warum ein einzelner hoher Baum gefährlich ist. Tag 2: Die Kinder ordnen auf dem Blatt die Regeln dem Wetter zu und kreuzen an, wo man bei Gewitter am sichersten ist.',
      note: {
        mistake: 'Kinder stellen sich bei Gewitter unter einen großen Baum, weil er vor Regen schützt. Bei Hitze trinken sie erst, wenn sie großen Durst haben. Bei Glätte rennen sie, um schnell wieder im Warmen zu sein.',
        words: 'Sag: „Bei Gewitter gehe ich in ein Haus oder in ein Auto. Unter einem einzelnen Baum ist es gefährlich, weil der Blitz oft in hohe Dinge einschlägt.“ Zur Hitze: „Trink, bevor du Durst hast.“ Zur Glätte: „Kleine Schritte, langsam, und am Geländer festhalten.“',
        watch: 'Das leichtere Blatt verbindet drei Regeln mit dem Wetter, das Blatt für alle ordnet sechs Regeln zu, das schwerere prüft sechs Sätze und lässt eine eigene Regel für Glätte schreiben. Bei Gewitter gilt auch: nicht im See oder Freibad baden. Wer im Freien vom Gewitter überrascht wird und kein Haus erreicht, hockt sich mit geschlossenen Füßen hin, weg von Bäumen und Masten.',
      },
    },
    // ── Feuer, Notruf 112 und Berufe ───────────────────────────────────────────────────────────────────────────────
    '2:fire-useful-dangerous': {
      title: 'Feuer: nützlich und gefährlich',
      objective: 'Die Kinder unterscheiden, wo Feuer uns hilft (Licht, Wärme, Kochen) und wann es gefährlich ist (eine Kerze ohne Aufsicht, Streichhölzer oder Feuerzeug in Kinderhand), kennen die Kerzenregeln und sehen, dass eine Flamme unter einem Glas ausgeht, weil ihr die Luft fehlt.',
      routine: 'Tag 1: Ihr sitzt im Kreis um eine Kerze, die in einer Schale mit Sand steht; du zündest sie an. Die Kinder beschreiben die Flamme und sammeln, wozu Menschen Feuer brauchen. Du stülpst ein Glas über die Kerze: Die Flamme geht aus. Ihr vereinbart die Kerzenregeln: nur mit Erwachsenen anzünden, nie allein lassen, lange Haare zusammenbinden, weite Ärmel weg von der Flamme. Tag 2: Die Kinder kreuzen auf dem Blatt an, ob Feuer hilft oder gefährlich ist, und prüfen die Regeln.',
      note: {
        mistake: 'Kinder glauben, wenn es brennt, könnten sie sich unter dem Bett oder im Schrank verstecken. Sie denken, mit Streichhölzern könne man spielen, wenn man vorsichtig ist. Beim Glas über der Kerze sagen sie, das Glas habe die Flamme „erdrückt“.',
        words: 'Sag: „Wenn es brennt, verstecke ich mich nie. Ich gehe raus, mache die Tür zu und hole Hilfe. Die Feuerwehr ruft man mit der 112.“ Frage: „Was braucht die Flamme, damit sie brennt? Was passiert, wenn das Glas die Luft wegnimmt?“',
        watch: 'Das leichtere Blatt hat vier Sätze und die Kerze, das Lagerfeuer und den Kamin als Beispiele, das Blatt für alle sechs Sätze und drei Regeln, das schwerere fünf Regeln und die Frage nach der Kerze unter dem Glas. Den Versuch mit dem Glas machst nur du, mit einer Kerze in einer Schale mit Sand, einem Eimer Wasser in der Nähe und weit weg von Papier; kein Kind zündet selbst an.',
      },
    },
    '2:fire-protection-school': {
      title: 'Brandschutz in unserer Schule',
      objective: 'Die Kinder finden in ihrer Schule Rauchmelder, Feuerlöscher, die grünen Notausgang-Schilder und die Sammelstelle, kennen den Ablauf beim Probealarm (alles liegen lassen, ruhig in einer Reihe, dem grünen Schild nach draußen, an der Sammelstelle warten, bis alle gezählt sind) und nehmen nichts mit.',
      routine: 'Tag 1: Ihr macht einen Rundgang durch die Schule und sucht Rauchmelder, Feuerlöscher, Notausgänge und den Weg zur Sammelstelle. Jedes Kind darf ein grünes Fluchtweg-Schild zeigen. Auf dem Schulhof stellt ihr euch an der Sammelstelle auf, und du zählst alle. Tag 2: Ihr übt den Weg aus der Klasse nach draußen in Ruhe, danach bearbeiten die Kinder ihr Blatt und zeichnen ihren Fluchtweg.',
      note: {
        mistake: 'Kinder packen beim Alarm schnell ihren Ranzen oder laufen zurück, um die Jacke zu holen. Sie rennen und schubsen auf der Treppe. Das Schild mit dem Feuerlöscher halten sie für den Weg nach draußen.',
        words: 'Sag: „Beim Alarm lässt du alles liegen. Du nimmst nichts mit.“ Frage: „Welche Farbe hat das Schild, das den Weg nach draußen zeigt? Wo treffen wir uns?“ An der Sammelstelle: „Wir bleiben zusammen, bis alle gezählt sind.“',
        watch: 'Das leichtere Blatt verbindet vier Zeichen mit ihrem Namen und fragt, was man mitnimmt, das Blatt für alle verbindet die Zeichen mit ihrer Aufgabe und ordnet den Probealarm, das schwerere ordnet den Ablauf und prüft fünf Sätze. Kläre vorher mit der Schulleitung den Weg und die Sammelstelle eurer Schule. Kinder, die vor dem lauten Alarm Angst haben, bereite auf den nächsten Probealarm vor.',
      },
    },
    '2:emergency-call': {
      title: 'Notruf 112 und erste Hilfe',
      objective: 'Die Kinder wählen bei Feuer und bei einer schweren Verletzung die 112 und für die Polizei die 110, beantworten die fünf W-Fragen (Wo? Was? Wie viele? Welche Verletzungen? Warten auf Rückfragen) und wissen, was bei einer Schürfwunde, einer Beule und Nasenbluten hilft.',
      routine: 'Tag 1: Mit einem ausgeschalteten Telefon oder einem Papptelefon üben die Kinder in Paaren den Notruf: Ein Kind ist die Leitstelle und fragt, das andere meldet einen Unfall auf dem Schulhof. Die Adresse der Schule steht groß an der Tafel. Du zeigst, wie man bei Nasenbluten den Kopf nach vorn beugt und die Nase zusammendrückt. Tag 2: Die Kinder bearbeiten ihr Blatt und schreiben ihre eigene Adresse auf eine Notfallkarte.',
      note: {
        mistake: 'Kinder legen nach dem ersten Satz auf, statt auf Rückfragen zu warten. Sie wissen ihre eigene Adresse nicht. Bei Nasenbluten legen sie den Kopf in den Nacken, dann läuft das Blut in den Rachen. Manche wählen zum Ausprobieren die 112.',
        words: 'Sag: „Die 112 holt die Feuerwehr und den Rettungsdienst, die 110 die Polizei.“ Frage: „Wo ist es passiert? Was ist passiert?“ Zum Auflegen: „Du legst erst auf, wenn man es dir sagt.“ Zum Nasenbluten: „Kopf nach vorn, Nase zusammendrücken, ein kaltes Tuch in den Nacken.“',
        watch: 'Das leichtere Blatt fragt die Nummer bei Feuer, verbindet drei kleine Verletzungen mit der Hilfe und lässt die 112 auf ein Telefon malen; das Blatt für alle verbindet die fünf W-Fragen und fragt 112 und 110; das schwerere prüft Sätze und übt den Notruf schriftlich. Mach klar: Die 112 ist kein Spiel, ein Anruf aus Spaß hält Hilfe von anderen ab. Die 112 erreicht man auch von einem Handy ohne Guthaben. Das Üben findet nie an einem eingeschalteten Telefon statt.',
      },
    },
    'K:community-helpers': {
      title: 'Berufe in unserem Ort',
      objective: 'Die Kinder sagen, was Menschen in Berufen ihres Ortes tun und was sie dafür brauchen, und ordnen Berufe den Bereichen Handwerk, Landwirtschaft, Dienstleistung und Industrie zu.',
      routine: 'Tag 1: Du lädst eine Mutter, einen Vater oder jemanden aus dem Ort ein, der von seinem Beruf erzählt und ein Werkzeug mitbringt, oder ihr besucht die Bäckerei oder die Feuerwehr in der Nähe. Die Kinder stellen vorbereitete Fragen: Was machst du? Was brauchst du dafür? Was stellst du her? Tag 2: Die Kinder verbinden auf dem Blatt Berufe mit ihrer Arbeit und ordnen sie den Bereichen zu.',
      note: {
        mistake: 'Kinder halten nur Berufe für Arbeit, bei denen man etwas baut, und meinen, Pflegerin oder Verkäuferin stellten „nichts“ her und seien darum keine richtigen Berufe. Den Mechaniker ordnen sie der Industrie zu, weil er an Autos arbeitet. Manche denken, ein Beruf gehöre nur zu Männern oder nur zu Frauen.',
        words: 'Sag: „Bei einer Dienstleistung hilft man anderen, stellt aber nichts her. Das ist genauso wichtig.“ Frage: „Macht die Person etwas mit den Händen in einer Werkstatt, auf dem Feld, in einer Fabrik oder hilft sie Menschen?“ Zu Berufen: „Jeden Beruf können Frauen und Männer lernen.“',
        watch: 'Das leichtere Blatt verbindet vier Berufe mit ihrer Arbeit, das Blatt für alle ordnet fünf Berufe drei Bereichen zu und fragt, was eine Dienstleistung ist, das schwerere hat sieben Sätze mit dem vierten Bereich Industrie. Das Werkzeug-Blatt der Stunde ordnet Berufen ihr Werkzeug zu. Kinder, deren Eltern keine Arbeit haben, sollen nicht vor der Klasse über den Beruf der Eltern sprechen müssen.',
      },
    },
    // ── Licht, Schatten und Magnete ────────────────────────────────────────────────────────────────────────────────
    '2:day-and-night': {
      title: 'Die Sonne: Licht, Wärme, Tag und Nacht',
      objective: 'Die Kinder unterscheiden Lichtquellen (Sonne, Kerze, Lagerfeuer, Taschenlampe) von Dingen, die nur Licht zurückwerfen (Mond, Spiegel), und erklären Tag und Nacht damit, dass sich die Erde in einem Tag einmal um sich selbst dreht.',
      routine: 'Tag 1: Ihr verdunkelt den Raum. Eine Lampe ist die Sonne, ein Globus oder ein Ball mit einem Klebepunkt für euren Ort ist die Erde. Ein Kind dreht die Erde langsam: Zeigt der Punkt zur Lampe, ist bei uns Tag, zeigt er weg, ist Nacht. Dann vergleicht ihr Dinge, die selbst leuchten, mit Dingen, die nur angeleuchtet glänzen. Tag 2: Die Kinder kreuzen auf dem Blatt an, was eine Lichtquelle ist, und tragen auf dem Erde-Blatt Tag und Nacht ein.',
      note: {
        mistake: 'Kinder sagen, der Mond leuchte selbst und die Sonne gehe abends schlafen oder drehe sich um die Erde. Den Spiegel halten sie für eine Lichtquelle, weil er hell glänzt. Bei der Drehung bewegen sie die Lampe statt der Erde.',
        words: 'Sag: „Eine Lichtquelle leuchtet selbst. Der Mond und der Spiegel werfen nur Licht zurück.“ Frage: „Bewegt sich hier die Sonne oder die Erde?“ Zur Nacht: „Unser Ort zeigt von der Sonne weg. Dann ist bei uns Nacht, auf der anderen Seite der Erde Tag.“',
        watch: 'Das leichtere Blatt hat sechs Dinge zum Ankreuzen, das Blatt für alle sieben und fragt, warum es Nacht wird, das schwerere prüft Sätze, fragt, wie lange eine Drehung dauert (einen Tag), und lässt die Tagseite gelb malen. Das Tag-und-Nacht-Blatt lässt für Punkte auf der Erde Tag oder Nacht einkreisen. Sprich dabei die Regel an: Nie direkt in die Sonne schauen, auch nicht mit Sonnenbrille.',
      },
    },
    '1:light-through-materials': {
      title: 'Licht geht durch – oder nicht',
      objective: 'Die Kinder prüfen mit der Taschenlampe, ob Licht durch ein Material geht, und ordnen Frischhaltefolie und Trinkglas als durchsichtig, Butterbrotpapier als durchscheinend und Pappe, Alufolie und dicken Stoff als undurchsichtig ein.',
      routine: 'Tag 1: Jede Gruppe hat eine Taschenlampe und eine Kiste mit Frischhaltefolie, Butterbrotpapier, Trinkglas, Pappe, Alufolie und dickem Stoff. Die Kinder halten jedes Material vor die Lampe und schauen auf die Wand oder ein weißes Blatt: Kommt alles Licht durch, etwas oder keins? Ihr sortiert die Dinge in drei Kisten. Tag 2: Die Kinder malen auf dem Blatt an, was das Licht macht, und testen ein eigenes Material.',
      note: {
        mistake: 'Kinder halten Butterbrotpapier für undurchsichtig, weil man durch es nicht hindurchschauen kann, obwohl Licht durchkommt. Alufolie halten sie für durchsichtig, weil sie glänzt. Sie leuchten zu nah oder zu weit und sehen dann keinen Unterschied.',
        words: 'Sag: „Durchsichtig: Du siehst hindurch. Durchscheinend: Licht kommt durch, aber du siehst nicht klar hindurch. Undurchsichtig: Kein Licht kommt durch.“ Frage: „Wie hell ist die Wand hinter dem Material?“',
        watch: 'Das leichtere Blatt hat vier Materialien und drei Kästchen zum Anmalen, das Blatt für alle sechs, auf dem schwereren schreiben die Kinder die Fachwörter und testen ein eigenes Ding. Lass die Kinder nicht in die Taschenlampe schauen.',
      },
    },
    '1:shadows-near-far': {
      title: 'Wie ein Schatten entsteht',
      objective: 'Die Kinder erklären, dass ein Schatten entsteht, wo ein Ding das Licht abhält, dass er auf der Seite liegt, die von der Lampe weg zeigt, dass er größer wird, je näher das Ding an der Lampe ist, und dass ihr eigener Schatten morgens lang und mittags kurz ist.',
      routine: 'Tag 1: Im verdunkelten Raum leuchtest du mit einer Lampe auf eine Wand. Die Kinder halten eine Figur oder ihre Hand dazwischen, gehen näher zur Lampe und weiter weg und beobachten den Schatten. Dann stellst du einen Becher auf den Tisch und leuchtest von links und von rechts: Wo liegt der Schatten? Tag 2: Draußen umfahren sich die Kinder morgens gegenseitig den Schatten mit Kreide und wiederholen das mittags an derselben Stelle; danach bearbeiten sie das Blatt.',
      note: {
        mistake: 'Kinder zeichnen den Schatten auf die Seite der Lampe oder zwischen Lampe und Ding. Sie denken, ein Ding weiter weg von der Lampe mache einen größeren Schatten, weil es „mehr Platz“ hat. Mittags erwarten sie den längsten Schatten, weil die Sonne dann am stärksten scheint.',
        words: 'Sag: „Der Schatten liegt immer auf der Seite, die von der Lampe weg zeigt.“ Frage: „Was passiert mit dem Schatten, wenn du näher zur Lampe gehst?“ Draußen: „Steht die Sonne hoch oder tief? Wie lang ist dann dein Schatten?“',
        watch: 'Das leichtere Blatt fragt zweimal, wo der Schatten richtig liegt, das Blatt für alle dazu, wo der Schatten an der Wand größer ist, und drei Sätze, das schwerere fünf Sätze und den eigenen Schatten morgens und mittags. Beim Schatten-Umfahren draußen gilt: nie in die Sonne schauen.',
      },
    },
    '3:what-magnets-pull': {
      title: 'Was zieht der Magnet an?',
      objective: 'Die Kinder vermuten, ob ein Magnet ein Ding anzieht, testen es und finden heraus, dass Magnete Dinge aus Eisen und Stahl anziehen, aber nicht Aluminium, Kunststoff, Holz oder das 20-Cent-Stück.',
      routine: 'Tag 1: Jede Gruppe hat einen Magneten und eine Kiste: Büroklammer, Nagel, Schraube, Alufolie, Holzklotz, Knopf aus Kunststoff, Radiergummi, 1-Cent-Stück, 20-Cent-Stück. Die Kinder kreisen zuerst ihre Vermutung ein und testen dann jedes Ding. Tag 2: Ihr sortiert die Dinge gemeinsam in „zieht an“ und „zieht nicht an“ und sucht nach dem, was die angezogenen Dinge gemeinsam haben. Die Kinder tragen Vermutung und Ergebnis auf dem Blatt ein.',
      note: {
        mistake: 'Kinder vermuten, ein Magnet ziehe alles aus Metall an, und sind überrascht bei Alufolie und dem 20-Cent-Stück. Das 1-Cent-Stück wird angezogen, das 20-Cent-Stück nicht: Das verwirrt sie, weil beide Geld sind. Sie ändern ihre Vermutung nach dem Test.',
        words: 'Sag: „Der Magnet zieht Dinge aus Eisen und Stahl an, nicht jedes Metall.“ Frage: „Was haben alle Dinge in der Kiste ‚zieht an‘ gemeinsam?“ Zu den Münzen: „Das 1-Cent-Stück hat innen Stahl. Das 20-Cent-Stück ist aus einem Metall, das der Magnet nicht anzieht.“',
        watch: 'Das Blatt warnt: Magnete weg von Computern, Tablets und Handys, und nie einen Magneten in den Mund. Kleine starke Magnete sind gefährlich, wenn ein Kind mehrere verschluckt; zähle die Magnete nach der Stunde. Das leichtere Blatt hat wenige Dinge zum Testen, das Blatt für alle lässt am Ende sortieren, das schwerere stellt eine Frage, die das Kind mit seinem Ergebnis beantwortet.',
      },
    },
    // ── Wasser und andere Stoffe untersuchen ───────────────────────────────────────────────────────────────────────
    '2:water-is-liquid': {
      title: 'Wasser ist flüssig',
      objective: 'Die Kinder zeigen, dass Wasser fließt, sich umfüllen lässt und die Form seines Gefäßes annimmt, ohne mehr oder weniger zu werden, und prüfen, welche Dinge Wasser aufsaugen und welche nicht.',
      routine: 'Tag 1: Du füllst vor der Klasse genau einen Messbecher Wasser nacheinander in ein hohes Glas, eine breite Schüssel und eine Flasche und zurück in den Messbecher. Die Kinder sagen vorher, wo mehr Wasser drin ist, und prüfen es am Messbecher. Tag 2: In Gruppen tropfen die Kinder Wasser auf Taschentuch, Schwamm, Teller, Regenjacke und Butterbrotpapier und sortieren: saugt auf oder saugt nicht auf. Danach bearbeiten sie das Blatt.',
      note: {
        mistake: 'Kinder sagen, in der breiten Schüssel sei mehr Wasser, weil es mehr Platz einnimmt, oder im hohen Glas, weil es höher steht. Den Regenschirm halten sie für saugfähig, weil er nass wird. Den Tropfen auf Butterbrotpapier erwarten sie im Papier verschwunden.',
        words: 'Sag: „Es ist das gleiche Wasser. Wir haben nichts dazu- und nichts weggegossen.“ Frage: „Wenn wir es zurück in den Becher gießen, steht es wieder an der gleichen Stelle?“ Zum Saugen: „Ist das Wasser im Ding verschwunden, oder liegt es noch obendrauf?“',
        watch: 'Das leichtere Blatt fragt nach dem Umfüllen und vier Dingen, das Blatt für alle nach sechs Dingen, dem Tropfen und zwei Sätzen, das schwerere prüft fünf Sätze über Wasser. Halte Lappen bereit und lass verschüttetes Wasser sofort aufwischen, damit niemand ausrutscht.',
      },
    },
    '2:dissolving': {
      title: 'Was löst sich in Wasser?',
      objective: 'Die Kinder rühren Salz, Zucker, Sand, Reis, Steine und Öl in Wasser, unterscheiden, was sich löst und was nicht, sehen, dass Öl oben schwimmt, und bekommen das Salz zurück, indem sie das Wasser verdunsten lassen.',
      routine: 'Tag 1: Jede Gruppe hat sechs durchsichtige Becher mit Wasser, einen Löffel und je einen Teelöffel Salz, Zucker, Sand, Reis, Steinchen und Öl. Die Kinder vermuten, rühren gleich lange um und warten eine Minute. Ein Becher Salzwasser kommt in eine flache Schale auf die Fensterbank. Tag 2 (nach einigen Tagen): Ihr schaut in die Schale, wo nach dem Verdunsten Salzkristalle liegen. Die Kinder tragen ihre Ergebnisse auf dem Blatt ein.',
      note: {
        mistake: 'Kinder sagen, das Salz sei „weg“ oder „kaputt“, wenn es sich löst. Manche probieren das Wasser, um es zu prüfen. Öl halten sie für gelöst, weil es durchsichtig ist. Das Salz wollen sie mit einem Sieb zurückholen.',
        words: 'Sag: „Das Salz ist noch da, nur so fein verteilt, dass du es nicht mehr siehst.“ Frage: „Wie bekommst du es zurück? Was passiert, wenn das Wasser verdunstet?“ Zum Öl: „Siehst du eine Schicht oben? Dann hat es sich nicht gelöst.“',
        watch: 'Das leichtere Blatt hat vier Stoffe und die Frage nach dem Öl, das Blatt für alle sechs, das schwerere fragt dazu, wie man das Salz zurückbekommt. Im Sachunterricht wird nichts probiert, was im Versuch war, auch nicht das Zuckerwasser: So lernen die Kinder die Regel für alle Versuche.',
      },
    },
    '1:materials-recycling': {
      title: 'Stoffe mit allen Sinnen untersuchen',
      objective: 'Die Kinder untersuchen Gegenstände aus Plastik, Metall, Glas, Pappe und Papier mit Händen, Augen und Ohren (hart, biegsam, durchsichtig, klingt hell) und schreiben auf, woraus jedes Ding gemacht ist.',
      routine: 'Tag 1: Ihr baut einen Materialtisch mit einem Marmeladenglas, einem Topf, einem Paket aus Pappe, einer Zahnbürste, einem Briefumschlag und einer Schraube auf. Die Kinder fühlen, klopfen vorsichtig mit einem Löffel, biegen und sagen, woraus jedes Ding ist. Ein Ding aus zwei Stoffen (Glas mit Deckel aus Metall) besprecht ihr gemeinsam. Tag 2: Die Kinder schreiben auf dem Blatt zu jedem Bild den Stoff aus dem Kasten.',
      note: {
        mistake: 'Kinder halten Pappe und Papier für dasselbe oder ordnen eine Dose dem Plastik zu, weil sie bunt bedruckt ist. Bei Dingen aus zwei Stoffen (Honigglas mit Metalldeckel) suchen sie den einen richtigen und streiten.',
        words: 'Sag: „Pappe ist dick und fest, Papier ist dünn.“ Frage: „Wie klingt es, wenn du mit dem Löffel klopfst? Kannst du es biegen? Kannst du hindurchschauen?“ Bei zwei Stoffen: „Das Glas ist aus Glas, der Deckel aus Metall. Auf dem Blatt geht es um das Glas.“',
        watch: 'Das Blatt hat einen Kasten mit fünf Stoffwörtern; die Kinder schreiben das Wort ab. Beim Klopfen auf Glas sanft bleiben, zerbrochenes Glas räumst nur du weg.',
      },
    },
    '1:ask-a-grown-up': {
      title: 'Vorsicht: gefährliche Flüssigkeiten',
      objective: 'Die Kinder unterscheiden Getränke von gefährlichen Flüssigkeiten (Reiniger, Spiritus, Gift für Ungeziefer), kennen die Gefahrenzeichen Totenkopf, Flamme und Ausrufezeichen und wissen: Finger weg, Erwachsene fragen, und sofort Bescheid sagen, wenn man etwas geschluckt hat.',
      routine: 'Tag 1: Du zeigst leere, gründlich ausgespülte Flaschen von Spülmittel, Reiniger und Spiritus neben einer Saftflasche und suchst mit den Kindern die Gefahrenzeichen. Ihr übt das Sprüchlein „Finger weg, Erwachsene fragen“. Du erzählst, dass Reiniger in eine Saftflasche umgefüllt genau wie Saft aussehen kann. Tag 2: Die Kinder kreuzen auf dem Blatt an, was sie trinken dürfen, und verbinden die Zeichen mit ihrer Bedeutung.',
      note: {
        mistake: 'Kinder halten eine Flüssigkeit für trinkbar, wenn sie bunt ist oder nach Zitrone riecht. Sie riechen an jeder Flasche, um herauszufinden, was drin ist. Wenn sie etwas geschluckt haben, schweigen sie aus Angst vor Ärger.',
        words: 'Sag: „Was wie Saft aussieht, ist nicht immer Saft. Bei einer fremden Flasche heißt es: Finger weg, Erwachsene fragen.“ Frage: „Was sagt der Totenkopf? Was sagt die Flamme?“ Zum Verschlucken: „Sag es sofort einem Erwachsenen. Du bekommst keinen Ärger.“',
        watch: 'Das leichtere Blatt hat sechs Flaschen zum Ankreuzen, das Blatt für alle vier und die drei Gefahrenzeichen, das schwerere die Zeichen und fünf Sätze über gefährliche Flüssigkeiten. Bring keine vollen Putzmittel in die Klasse. Hat ein Kind etwas Giftiges geschluckt, ruft ein Erwachsener den Giftnotruf des Bundeslandes oder die 112.',
      },
    },
    // ── Achtsam mit der Umwelt: Müll, Wasser, Energie ──────────────────────────────────────────────────────────────
    'K:recycling': {
      title: 'Müll trennen: Welche Tonne?',
      objective: 'Die Kinder sortieren leere oder aufgebrauchte Dinge in Papier, Verpackung, Biomüll, Glas und Restmüll und wissen, dass Mülltrennung hilft, Stoffe wiederzuverwenden.',
      routine: 'Tag 1: Du stellst fünf beschriftete Kisten oder Körbe in den Farben eurer Gemeinde auf. Die Kinder sortieren sauberen Müll: Zeitung, Joghurtbecher, Bananenschale, leeres Marmeladenglas, kaputte Zahnbürste. Bei Glas besprecht ihr, dass es nach Farben in den Container kommt. Tag 2: Die Kinder ziehen auf dem Blatt Linien zur richtigen Tonne und kreisen auf dem zweiten Blatt die Tonne ein.',
      note: {
        mistake: 'Kinder werfen jedes Plastik in die Verpackung, auch eine kaputte Zahnbürste oder einen Eimer, die keine Verpackung sind. Ein leeres Honigglas kommt bei ihnen in den Restmüll, weil es klebt. Den Saftkarton legen sie zum Papier, weil er aus Pappe aussieht.',
        words: 'Sag: „In die Verpackungstonne kommen nur Verpackungen: Becher, Dosen, Folien, Saftkartons.“ Frage: „War das eine Verpackung, oder hat man es benutzt, bis es kaputt war?“ Zum Glas: „Das leere Glas kommt in den Glascontainer, auch wenn es noch ein bisschen klebt.“',
        watch: 'Die Tonnen heißen auf dem Blatt Papier, Verpackung, Biomüll, Glas und Restmüll. Die Farben der Tonnen und manche Regeln sind nicht in jeder Gemeinde gleich: Zeig die Tonnen eures Ortes. Das Linien-Blatt hat auf dem leichteren sechs, auf dem Blatt für alle acht Dinge; das Einkreis-Blatt gibt es als ein Blatt für alle. Sortiert nur sauberen Müll, und waschen danach die Hände.',
      },
    },
    '2:avoid-waste': {
      title: 'Müll vermeiden und wiederverwenden',
      objective: 'Die Kinder unterscheiden ein Pausenbrot, das Müll macht (Saftpäckchen, Plastikbeutel, Alufolie), von einem ohne Müll (Brotdose, Trinkflasche), wissen, dass der leere Saftkarton in die Gelbe Tonne kommt, und sammeln Ideen für weniger Müll in der Klasse.',
      routine: 'Tag 1: Ihr sammelt eine Woche lang den Pausenmüll der Klasse in einer durchsichtigen Tüte und wiegt oder betrachtet ihn am Freitag gemeinsam. Die Kinder überlegen, welcher Müll sich vermeiden ließe. Tag 2: Die Kinder kreuzen auf dem Blatt an, was Müll vermeidet, und schreiben Ideen für weniger Müll auf ein Klassenplakat.',
      note: {
        mistake: 'Kinder denken, Müll trennen und Müll vermeiden sei dasselbe. Den Saftkarton legen sie in die Papiertonne. Kinder mit Saftpäckchen fühlen sich angeklagt.',
        words: 'Sag: „Der beste Müll ist der, der gar nicht entsteht.“ Frage: „Was kannst du jeden Tag wieder benutzen?“ Zum Saftkarton: „Er ist innen mit Folie beschichtet. Darum kommt er in die Gelbe Tonne.“',
        watch: 'Das leichtere Blatt hat vier Dinge, das Blatt für alle sechs mit Alufolie und die Frage nach der Tonne für den Saftkarton, das schwerere drei Sätze und drei eigene Ideen. Die Ideen richten sich an die Klasse, nicht an einzelne Familien: Was in die Brotdose kommt, entscheiden die Eltern.',
      },
    },
    '2:save-water-energy': {
      title: 'Wasser und Strom sparen',
      objective: 'Die Kinder ordnen Geräten zu, ob sie Strom oder Wasser brauchen, finden Wege, beides zu sparen (Licht aus, Wasserhahn beim Zähneputzen zu, Gerät ganz ausschalten statt Stand-by, duschen statt baden), und kennen die Regel: In die Steckdose kommt nur ein Stecker.',
      routine: 'Tag 1: Ihr geht als Energiedetektive durch die Schule und schreibt auf, wo Licht brennt, obwohl niemand im Raum ist, wo ein Wasserhahn tropft und welche Geräte im Stand-by stehen. Mit einem Messbecher fangt ihr eine Minute lang einen laufenden Wasserhahn auf und seht, wie viel Wasser beim Zähneputzen wegläuft. Tag 2: Die Kinder bearbeiten das Blatt und schreiben ein Sparversprechen für eine Woche.',
      note: {
        mistake: 'Kinder denken, ein Gerät im Stand-by sei aus. Den Kühlschrank ordnen sie dem Wasser zu, weil er kalte Getränke enthält. Sie glauben, ein einziger tropfender Hahn mache nichts aus.',
        words: 'Sag: „Leuchtet ein kleines Lämpchen, braucht das Gerät noch Strom.“ Frage: „Was passiert, wenn du den Stecker ziehst oder den Schalter ganz ausmachst?“ Zur Steckdose: „In die Steckdose kommt nie etwas anderes als ein Stecker.“',
        watch: 'Das leichtere Blatt hat sechs Geräte, das Blatt für alle sechs andere und die Frage, wie man Strom spart, das schwerere fünf Sätze und das Sparversprechen. Lass die Kinder Stecker nicht selbst aus der Steckdose ziehen; das macht ein Erwachsener am Stecker, nie am Kabel.',
      },
    },
    '1:caring-for-places': {
      title: 'Unser Schulhof: nutzen und schützen',
      objective: 'Die Kinder lesen den Plan eines Schulhofs, finden dort Baum, Beet, Sandkasten, Klettergerüst und Bänke, unterscheiden, was einen Ort schützt und was ihm schadet, und schreiben einen Vorschlag für den Klassenrat.',
      routine: 'Tag 1: Ihr geht mit einem Klemmbrett über euren Schulhof und haltet fest, was euch gefällt und was kaputt, schmutzig oder zertrampelt ist. Ihr sammelt Müll mit Handschuhen und Greifzangen auf. Tag 2: Mit dem Plan auf dem Blatt üben die Kinder, Orte zu finden; danach vergleichen sie zwei Bilder eines Parks am Morgen und am Abend und schreiben einen Vorschlag für euren Schulhof.',
      note: {
        mistake: 'Kinder finden einen Ort auf dem Plan nicht, weil sie das Bild von der Seite erwarten. Beim Vorschlag schreiben sie nur Verbote („Keiner darf …“) oder Wünsche, die die Schule nicht erfüllen kann („ein Schwimmbad“).',
        words: 'Sag: „Der Plan zeigt den Schulhof von oben. Jede Zahl steht für einen Ort.“ Frage: „Was können wir selbst tun, damit unser Schulhof schön bleibt?“ Zum Vorschlag: „Schreib, was wir tun wollen, nicht nur, was verboten ist.“',
        watch: 'Das leichtere Blatt hat drei Fragen zum Plan, das Blatt für alle fünf, das schwerere lässt Bänke und Bäume zählen, prüft drei Sätze und fragt nach einem Vorschlag für den Klassenrat. Das Park-Blatt lässt Veränderungen auf zwei oder drei Bildern einkreisen. Beim Müllsammeln nur mit Handschuhen und Zangen; Scherben, Spritzen und Zigarettenreste fasst kein Kind an, die zeigt es dir.',
      },
    },
    // ── Wiese und Hecke: Pflanzen und Tiere ────────────────────────────────────────────────────────────────────────
    '2:meadow-plants': {
      title: 'Pflanzen der Wiese bestimmen',
      objective: 'Die Kinder bestimmen Löwenzahn, Gänseblümchen, Schafgarbe, Spitzwegerich, Klee und Wiesenschaumkraut an Blüte und Blatt und kennen Hahnenfuß und Herbstzeitlose als giftige Pflanzen, die sie nicht anfassen und nicht essen.',
      routine: 'Tag 1: Ihr geht auf eine Wiese in der Nähe. Jedes Paar bekommt Bildkarten der sechs Pflanzen und sucht sie, ohne sie auszureißen; nur von Pflanzen, die es dort reichlich gibt, darf ein Paar ein Blatt mitnehmen. Ihr zeigt euch gegenseitig, was ihr gefunden habt. Den Hahnenfuß zeigst du nur von weitem. Tag 2: Die Kinder verbinden auf dem Blatt die Pflanzen mit ihren Namen und schauen sich das Warnfeld an.',
      note: {
        mistake: 'Kinder halten jede gelbe Blume für Löwenzahn, auch den Hahnenfuß. Sie pflücken alles und nehmen es mit. Manche glauben, eine schöne Blume könne nicht giftig sein, und probieren Blüten.',
        words: 'Sag: „Bei Pflanzen, die du nicht kennst, gilt: nicht anfassen und nicht essen.“ Frage: „Hat die gelbe Blume einen hohlen Stängel mit weißem Saft und viele schmale Blütenblätter? Dann ist es Löwenzahn.“ Zum Spitzwegerich: „Er hat lange, schmale Blätter.“',
        watch: 'Das leichtere Blatt hat vier Pflanzen und die Frage, was man bei giftigen Pflanzen tut, das Blatt für alle sechs, das schwerere prüft Sätze über Wiesenpflanzen und Giftpflanzen. Die Herbstzeitlose ist sehr giftig, auch der Hahnenfuß ist giftig: Keine der beiden kommt in die Klasse. Nach dem Wiesengang Hände waschen; Kinder mit Allergie gegen Gräser oder Pollen gehen nur nach Absprache mit.',
      },
    },
    '1:habitats-needs': {
      title: 'Tiere in Wiese und Hecke',
      objective: 'Die Kinder erkennen Tiere der Wiese und der Hecke an ihren Merkmalen (Igel, Marienkäfer, Schnecke, Spinne, Heuschrecke, Biene, Regenwurm, Rotkehlchen), wissen, dass ein Insekt sechs Beine hat und eine Spinne acht, und ordnen Tiere ihrem Lebensraum zu.',
      routine: 'Tag 1: Ihr sucht auf der Wiese und an der Hecke mit Becherlupen Tiere. Jedes Kind beobachtet ein Tier eine Minute lang und setzt es danach genau dorthin zurück, wo es war. Ihr zählt die Beine von Käfer und Spinne. Tag 2: Die Kinder lösen auf dem Blatt die Rätsel „Wer bin ich?“ und ordnen Tiere ihren Lebensräumen zu.',
      note: {
        mistake: 'Kinder zählen die Spinne zu den Insekten, weil sie klein ist und krabbelt. Die Schnecke halten sie für ein Insekt. Beim Fangen drücken sie die Tiere zu fest oder lassen sie zu lange in der Becherlupe.',
        words: 'Sag: „Ein Insekt hat sechs Beine. Die Spinne hat acht, darum ist sie kein Insekt.“ Frage: „Wie viele Beine zählst du? Hat das Tier Flügel?“ Zum Zurücksetzen: „Wir sind nur zu Besuch. Das Tier kommt genau dorthin zurück, wo es war.“',
        watch: 'Das leichtere Blatt hat vier Rätsel, das Blatt für alle sechs und die Frage nach den Beinen eines Insekts, das schwerere sortiert acht Tiere in Insekt und kein Insekt. Das Lebensraum-Blatt ordnet Tiere Wald, Wiese, Teich und Meer zu. Bienen und Wespen nicht fangen; ein Kind mit Insektengiftallergie bleibt mit Abstand dabei, und sein Notfallset ist dabei.',
      },
    },
    '2:food-chains': {
      title: 'Wer frisst wen? Nahrungsketten',
      objective: 'Die Kinder legen Nahrungsketten, die mit einer Pflanze beginnen (Salat, Schnecke, Igel; Gras, Heuschrecke, Rotkehlchen; Eichel, Maus, Eule), und lesen den Pfeil als „wird gefressen von“.',
      routine: 'Tag 1: Jedes Kind bekommt eine Karte mit einer Pflanze oder einem Tier. Die Kinder suchen sich zu Ketten zusammen und halten sich an den Händen: Die Pflanze steht vorn. Ihr legt die Ketten mit Pfeilen auf den Boden und lest sie laut: „Das Gras wird gefressen von der Heuschrecke.“ Tag 2: Die Kinder ordnen auf dem Blatt die Ketten und prüfen Sätze zum Pfeil.',
      note: {
        mistake: 'Kinder zeichnen den Pfeil vom Fresser zum Futter („die Schnecke frisst den Salat“, also Pfeil zum Salat). Sie beginnen die Kette mit dem größten Tier. Manche vertauschen Fresser und Futter beim Sprechen („Das Gras frisst die Heuschrecke“).',
        words: 'Sag: „Am Anfang jeder Kette steht eine Pflanze. Der Pfeil zeigt zu dem, der frisst.“ Frage: „Wer wird hier gefressen? Wohin zeigt dann der Pfeil?“ Zum Lesen: „Lies den Pfeil als ‚wird gefressen von‘.“',
        watch: 'Das leichtere Blatt hat zwei Ketten und die Frage nach dem Pfeil, das Blatt für alle drei Ketten, das schwerere eine Kette mit vier Gliedern und Sätze zum Prüfen. Achte auf die Pfeilrichtung: Sie ist der häufigste Fehler und wird später bei Nahrungsnetzen wichtig.',
      },
    },
    '2:seeds-on-the-move': {
      title: 'Wie Pflanzen sich ausbreiten',
      objective: 'Die Kinder testen an einem Fell-Modell, welche Samen hängen bleiben (Klette, Klebkraut) und welche abfallen, und erklären, dass Samen durch Tiere, den Wind (Ahorn, Löwenzahn) oder durch Fressen und Ausscheiden (Kirschen) an neue Orte kommen.',
      routine: 'Tag 1: Ihr baut ein Fell-Modell aus einem Stück Kunstfell oder einer Wollsocke über der Hand. Die Kinder drücken gesammelte Samen dagegen und schütteln: Was bleibt hängen? Dann lasst ihr Ahornsamen und Löwenzahnsamen vom Stuhl fallen und pustet sie an. Tag 2: Die Kinder tragen auf dem Blatt ein, was hängen bleibt und was abfällt, und sortieren die Samen nach ihrem Weg.',
      note: {
        mistake: 'Kinder denken, alle Samen fielen einfach unter die Mutterpflanze. Den Ahornsamen halten sie für ein Blatt. Bei Kirschen verstehen sie nicht, wie der Kern weit weg kommt.',
        words: 'Sag: „Samen reisen. Manche fliegen mit dem Wind, manche halten sich am Fell fest, manche werden gefressen.“ Frage: „Was hat dieser Samen, damit er reisen kann: Haken, Flügel oder einen Schirm?“ Zur Kirsche: „Ein Vogel frisst die Kirsche und scheidet den Kern woanders aus.“',
        watch: 'Das leichtere Blatt testet drei Samen, das Blatt für alle lässt die Samen ausschneiden und sortieren, das schwerere hat den Löwenzahnsamen und einen Satz zum Beenden. Kletten und Klebkraut nicht in die Haare drücken; nach dem Sammeln Hände waschen.',
      },
    },
    // ── Werkzeuge, Türme und Fahrzeuge ─────────────────────────────────────────────────────────────────────────────
    '2:tool-safety': {
      title: 'Werkzeuge sicher benutzen',
      objective: 'Die Kinder benennen Werkzeuge und ihren Zweck (Säge, Hammer, Schraubendreher, Schere, Maßband, Wasserwaage), tragen eine Schere geschlossen mit der Spitze nach unten, spannen ein Brett vor dem Sägen fest ein und legen Werkzeug nach der Arbeit an seinen Platz zurück.',
      routine: 'Tag 1: Du stellst einen Werkzeugtisch auf. Die Kinder probieren in kleinen Gruppen unter deiner Aufsicht: mit dem Maßband messen, mit der Wasserwaage prüfen, ob der Tisch gerade ist, eine Schraube in ein vorgebohrtes Loch drehen, einen Nagel in ein Brett schlagen. Ihr übt, wie man eine Schere trägt und weitergibt. Tag 2: Die Kinder bearbeiten das Blatt und vereinbart eine Werkzeugregel für die Klasse.',
      note: {
        mistake: 'Kinder tragen die Schere offen oder geben eine Säge mit den Zähnen zum anderen Kind weiter. Beim Hämmern schauen sie auf den Hammer statt auf den Nagel. Den Schraubendreher benutzen sie als Hammer oder Hebel.',
        words: 'Sag: „Die Schere trägst du geschlossen, mit der Spitze nach unten.“ Frage: „Wohin zeigen die Zähne der Säge, wenn du sie weitergibst?“ Beim Sägen: „Erst einspannen, dann sägen, und nur, wenn ein Erwachsener dabei ist.“',
        watch: 'Das leichtere Blatt verbindet vier Werkzeuge mit ihrer Aufgabe, das Blatt für alle sechs und fragt, was man vor dem Sägen tut, das schwerere prüft fünf Sätze. Echte Sägen nur mit Kindersäge, eingespanntem Holz und Schutzbrille; jedes Kind arbeitet mit Abstand zu den anderen.',
      },
    },
    '2:stable-tower': {
      title: 'Ein Turm, der stehen bleibt',
      objective: 'Die Kinder bauen Türme und prüfen mit einem Wackeltest, was sie stabil macht (eine breite Grundfläche, versetzte Steine, schwere Steine unten), und halten zwei Versuche in einem Protokoll fest, beim zweiten mit einer Verbesserung.',
      routine: 'Tag 1: Jede Gruppe baut mit Bauklötzen, Joghurtbechern oder Kartons einen Turm auf einem Tablett. Für den Wackeltest schiebt ein Kind das Tablett dreimal gleich stark hin und her. Ihr vergleicht: Welche Türme stehen noch? Tag 2: Die Gruppen verbessern eine Sache und testen wieder, dann füllen die Kinder ihr Protokoll aus.',
      note: {
        mistake: 'Kinder bauen nur hoch und schmal, weil der höchste Turm gewinnen soll. Beim zweiten Versuch ändern sie alles auf einmal und wissen dann nicht, was geholfen hat. Den Wackeltest machen sie verschieden stark.',
        words: 'Sag: „Unten breit, oben schmal. Die schweren Steine kommen nach unten.“ Frage: „Was hast du beim zweiten Mal verändert? Nur eine Sache?“ Zum Test: „Wir wackeln bei jedem Turm gleich stark.“',
        watch: 'Das leichtere Blatt vergleicht zwei Turmpaare und lässt einen Turm zeichnen, das Blatt für alle fragt, was geholfen hat, und hat ein Protokoll, das schwerere prüft fünf Sätze und fragt nach der Verbesserung. Höhe zählen die Kinder in Steinen, nicht in Zentimetern.',
      },
    },
    '2:rolling-vehicles': {
      title: 'Fahrzeuge bauen, die rollen',
      objective: 'Die Kinder bauen ein Fahrzeug mit runden Rädern, lassen es von einer Rampe rollen, messen die Rollweite von derselben Stelle aus und ändern bei jedem Versuch nur eine Sache, damit der Test fair ist.',
      routine: 'Tag 1: Jede Gruppe baut aus einer Saftpackung, zwei Holzspießen als Achsen und Flaschendeckeln als Rädern ein Auto. Ihr legt ein Brett auf einen Bücherstapel als Rampe und markiert mit Kreppband den Startpunkt und die Stelle, ab der gemessen wird. Tag 2: Die Gruppen lassen ihr Auto von einer flachen und einer hohen Rampe rollen, ändern danach eine Sache (größere Räder, mehr Gewicht) und tragen jede Rollweite ein.',
      note: {
        mistake: 'Kinder ändern Rampe und Räder zugleich und sagen dann, „es“ habe geholfen. Sie messen mal ab dem Ende der Rampe, mal ab dem Startpunkt. Manche schubsen das Auto an, statt es loszulassen.',
        words: 'Sag: „Bei einem fairen Test ändern wir nur eine Sache.“ Frage: „Was hast du diesmal geändert? Alles andere bleibt gleich?“ Zum Messen: „Wir messen immer ab der Kreppbandlinie.“',
        watch: 'Das leichtere Blatt vergleicht runde und eckige Räder und zwei Rampen und hat zwei Versuche, das Blatt für alle drei Versuche und die Frage nach einem Kind, das zwei Dinge zugleich ändert, das schwerere dazu fünf Sätze. Holzspieße haben Spitzen: Knipse sie vorher ab oder stecke Korken darauf.',
      },
    },
    '2:build-to-plan': {
      title: 'Nach Plan bauen: Modellzeichnung und Bauwerke',
      objective: 'Die Kinder ordnen die Schritte einer Bauanleitung, bauen ein Modell danach, zeichnen es von vorn oder in ein Raster und erkennen, woraus Bauwerke gebaut sind (eine Kirche aus Ziegel, eine Brücke aus Holz, eine Burg aus Naturstein).',
      routine: 'Tag 1: Du legst Bauklötze und eine Bauanleitung mit vier Schritten bereit. Die Kinder bauen das Modell in Paaren nach, dann tauschen sie: Ein Kind baut ein eigenes Modell, das andere zeichnet es von vorn. Ihr schaut Fotos von Bauwerken eures Ortes an und sucht, woraus sie gebaut sind. Tag 2: Die Kinder ordnen auf dem Blatt die Schritte, kreuzen die Baustoffe an und zeichnen ihr eigenes Modell.',
      note: {
        mistake: 'Kinder bauen nach dem fertigen Bild statt Schritt für Schritt und vergessen dabei verdeckte Steine. Beim Zeichnen von vorn malen sie die Seiten mit. Holz und Naturstein unterscheiden sie auf Fotos schlecht, wenn die Wand verputzt ist.',
        words: 'Sag: „Eine Bauanleitung liest man Schritt für Schritt. Was liegt ganz unten?“ Frage: „Was siehst du, wenn du nur von vorn schaust?“ Zu Bauwerken: „Sind die Steine alle gleich groß und rot? Dann sind es Ziegel.“',
        watch: 'Alle Stufen ordnen dieselben vier Schritte; das leichtere Blatt hat drei Bauwerke, das Blatt für alle fünf, auf dem schwereren zeichnen die Kinder ihr Modell in ein Raster. Wenn ein Bauwerk eures Ortes nicht zum Blatt passt (eine Brücke aus Stein), ist das kein Fehler des Kindes: Das Blatt fragt nach dem gezeichneten Bauwerk.',
      },
    },
  },
};
