'use strict';
/**
 * Lehrerhinweise, Deutsch Vorschule und Klasse 1-3 (dazu eine Denken-Stunde): die Stunden, die C3 (2026-12-17) zu
 * laufenden Einheiten hinzufügt, und die Stunden der neuen Einheiten de3-medien-und-quellen,
 * de3-lernen-und-praesentieren und de3-rechtschreibung-trainieren (Liste:
 * lcs-stage-d/stage-f/vorschule-de/notes-c3/lessons-dema.json). Geschrieben aus dem, was die deutschen Blätter jeder
 * Stufe drucken (Titel, Aufgabe, Wörter und Bilder jeder Stufe, die Seite für die Lehrkraft), nicht aus den englischen
 * Hinweisen. Anrede: du. `node scripts/units/notes/apply.js` führt die Datei in points/de.json zusammen.
 */
module.exports = {
  loc: 'de',
  points: {
    // ---------------------------------------------------------------- Klasse 1: de1-ankommen
    'K:books-screens-sounds#meine-lesegeschichte': {
      title: 'Meine Lieblingsmedien: Lesen, Hören, Bildschirm',
      objective: 'Die Kinder erzählen, welche Bücher, Hörspiele und Sendungen sie kennen, und ordnen Medien danach, wie man sie nutzt: zum Lesen und Anschauen, zum Hören oder am Bildschirm. Sie malen ihr Lieblingsmedium und erzählen dazu.',
      routine: 'Medienkiste im Sitzkreis: In der Mitte liegen ein Bilderbuch, eine Kinderzeitschrift, ein Brief, ein Radio oder eine Hörspiel-Box, Kopfhörer und ein Tablet. Ihr legt drei Reifen mit den Karten Lesen, Hören und Bildschirm. Jedes Kind nimmt ein Ding, legt es in den passenden Reifen und erzählt: „Das habe ich zu Hause. Das hat mir jemand vorgelesen.“',
      note: {
        mistake: 'Die Kinder ordnen nach dem, was sie selbst schon damit gemacht haben, nicht nach dem Bild: Das Tablet kommt zu Lesen, weil man darauf auch Bücher lesen kann. Die Kopfhörer halten manche für einen Bildschirm, weil sie zum Tablet gehören. Andere kreuzen an, was sie selbst am liebsten mögen, statt was das Bild zeigt.',
        words: 'Frag: „Was machst du damit? Liest du, hörst du oder schaust du auf einen Bildschirm?“ Sag: „Kein Medium ist besser als ein anderes. Jedes Kind kennt andere Bücher, Hörspiele und Sendungen.“ Nenn jedes Bild und lies die drei Wörter Lesen, Hören, Bildschirm vor, bevor die Kinder ankreuzen. Frag am Ende: „Was machst du gern ohne Bildschirm?“',
        watch: 'Das leichtere Blatt hat drei Bilder (Tablet, Kinderzeitschrift, Kopfhörer) und ein Feld für das Lieblingsmedium: ein Buch, ein Hörspiel oder eine Sendung. Das Blatt für alle hat vier Bilder, darunter einen Brief und einen Computer. Das schwerere hat sechs Bilder und ein Feld für etwas, das das Kind ohne Bildschirm gern macht. Jedes gemalte Bild zählt. Hör zu, wer schon von Büchern zu Hause erzählt und wer kaum welche kennt.',
      },
    },
    'K:print-around-us#schrift-um-uns': {
      title: 'Schrift um uns herum',
      objective: 'Die Kinder entdecken Schrift im Alltag: auf Schildern, Buchdeckeln, Packungen und Briefen. Sie unterscheiden Bilder mit und ohne Schrift, verbinden vorgelesene Schrift mit dem passenden Bild und schreiben selbst einen Einkaufszettel, so wie sie es können.',
      routine: 'Schrift-Spaziergang: Ihr geht durch das Schulhaus und über den Schulhof. Wo steht etwas geschrieben? An der Tür des Sekretariats, am Schild der Turnhalle, auf dem Feuerlöscher, auf einer Saftpackung im Frühstücksregal. Jedes Kind zeigt eine Schrift, du liest vor, was dort steht, und ihr überlegt: „Wozu ist diese Schrift da?“',
      note: {
        mistake: 'Die Kinder kreisen auch Bilder ohne Schrift ein, weil auf einem Ball oder einer Mütze ein Muster ist. Beim Verbinden raten sie nach dem Bild, das ihnen gefällt, statt auf das Schild zu schauen, das du vorliest. Beim Einkaufszettel trauen sich manche nicht zu schreiben, weil sie die Buchstaben noch nicht kennen.',
        words: 'Frag: „Steht hier etwas geschrieben, oder ist es ein Bild?“ Zeig beim Vorlesen mit dem Finger auf die Schrift. Sag: „Schrift sagt uns etwas: wo der Bäcker ist, wem der Brief gehört.“ Beim Einkaufszettel: „Schreib so, wie du es schon kannst. Jeder Buchstabe zählt.“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder bei acht Bildern jede Schrift ein, fünf haben Schrift (Bäckerei, Bilderbuch, Spielplatz, Brief, Eis). Auf dem Blatt für alle liest du fünf Schriften vor, die Kinder verbinden sie mit Brot, Bär, Briefumschlag, Apfel und Eis. Auf dem schwereren malen sie ihren eigenen Einkaufszettel und schreiben daneben, so wie sie es können: mit Anlauten, ersten Buchstaben oder ganzen Wörtern. Das Blatt gibt es nur zum Drucken.',
      },
    },
    '1:pictures-numbers-letters#bild-zahl-buchstabe': {
      title: 'Bild, Zahl oder Buchstabe?',
      objective: 'Die Kinder unterscheiden Bilder, Zahlen und Buchstaben und auf dem schwereren Blatt Buchstaben, Wörter und Zahlen. Sie lernen: Mit Buchstaben schreibt man Wörter, mit Ziffern schreibt man Zahlen, ein Bild zeigt etwas.',
      routine: 'Zeichen-Sortieren: An der Tafel hängen drei Plakate mit Bild, Zahl und Buchstabe. Auf dem Boden liegen Karten: Holzbuchstaben, Zahlenkarten, kleine Bilder, dazu die Namensschilder der Kinder und eine Hausnummer. Jedes Kind zieht eine Karte, sagt, was es ist, und hängt sie zum passenden Plakat. Bei den Namensschildern zählt ihr: Wie viele Buchstaben hat dein Name?',
      note: {
        mistake: 'Die Kinder verwechseln Ziffern und Buchstaben, die ähnlich aussehen: 6 und b, 0 und O, 1 und I. Auf dem schwereren Blatt halten sie ein Wort für einen Buchstaben, weil es kurz ist, oder 40 m für ein Wort. Beim eigenen Namen schreiben manche Buchstaben gespiegelt.',
        words: 'Frag: „Kann man das lesen wie ein Wort, zählen wie eine Zahl, oder zeigt es etwas?“ Sag: „Ein Wort hat mehrere Buchstaben. Eine Zahl schreibt man mit Ziffern.“ Beim Namen: „Jede Schreibweise ist ein Anfang. Schau auf dein Namensschild.“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder bei fünf Zeichen an (Apfel, K, 7, Hund, 6) und schreiben die Buchstaben ihres Namens. Auf dem Blatt für alle sind es sechs Zeichen, darunter F, 9, A und 6. Auf dem schwereren unterscheiden sie Buchstabe, Wort und Zahl (zum Beispiel 25, Ball, K, Hut) und schreiben ein Wort und eine Zahl. Bei 40 m steht eine Zahl mit Einheit; sag den Kindern, dass hier die Zahl gemeint ist.',
      },
    },
    '1:sit-and-hold-the-pencil#so-sitze-ich': {
      title: 'So sitze ich, so halte ich den Stift',
      objective: 'Die Kinder lernen eine gute Schreibhaltung: gerade sitzen, der Rücken am Stuhl, beide Füße auf dem Boden, den Stift locker mit drei Fingern halten. Sie beurteilen Bilder von Haltungen und üben danach Schwünge auf Linien.',
      routine: 'Haltung zum Ausprobieren: Alle Kinder setzen sich einmal krumm, mit baumelnden Füßen und dem Kopf fast auf dem Tisch, und malen eine Welle. Dann setzen sie sich gerade, stellen beide Füße flach auf den Boden und halten den Stift locker zwischen Daumen, Zeige- und Mittelfinger. Sie malen dieselbe Welle noch einmal und vergleichen: Wann ging es leichter?',
      note: {
        mistake: 'Die Kinder halten den Stift mit der ganzen Faust oder drücken so fest, dass die Finger weiß werden. Bei den Bildern kreuzen sie das Gesicht an, das ihnen gefällt, und hören nicht auf das, was du vorliest. Bei den Schwüngen malen sie von rechts nach links oder setzen oft ab.',
        words: 'Lies jedes Bild vor: „Die Füße baumeln in der Luft. Ist das gut?“ Sag: „Füße auf den Boden, Rücken an den Stuhl, der Stift liegt locker.“ Frag beim Schwingen: „Wo fängst du an? Links, beim Rand.“ Lob lockere Hände, nicht nur schöne Bögen.',
        watch: 'Auf dem leichteren Blatt beurteilen die Kinder zwei Bilder mit dem fröhlichen oder traurigen Gesicht (baumelnde Füße, Füße flach auf dem Boden), auf dem Blatt für alle vier, darunter ein Kind, das halb auf dem Tisch liegt, und einen locker gehaltenen Stift. Das schwerere hat sechs Bilder. Jedes Blatt endet mit Wellen und Bögen auf Linien. Geh herum und schau bei jedem Kind auf Füße, Rücken und Stifthaltung. Linkshänder legen das Blatt links von der Körpermitte und leicht nach rechts gedreht; achte darauf, dass sie die Hand unter der Zeile führen und nicht von oben um die Zeile herumkrümmen.',
      },
    },
    // ---------------------------------------------------------------- Klasse 1: de1-erste-buchstaben
    'K:write-for-a-reason#schreiben-mit-grund': {
      title: 'Ich male und schreibe einen Brief',
      objective: 'Die Kinder schreiben mit einem Grund: einen Brief an ein anderes Kind, einen Einkaufszettel, ein Schild für den Kaufladen. Sie schreiben so, wie sie es schon können, fangen am grünen Punkt an und wählen am Ende einen Punkt oder ein Fragezeichen.',
      routine: 'Klassenpost: Du zeigst einen echten Brief, den du an die Klasse geschrieben hast, und liest ihn vor. Dann bekommt jedes Kind einen Umschlag mit dem Namen eines anderen Kindes. In der Schreibecke liegen Buntstifte, Filzstifte und Bleistifte. Jedes Kind malt und schreibt eine Nachricht und wirft sie in den Klassenbriefkasten. Am Ende verteilt der Briefträger die Post.',
      note: {
        mistake: 'Die Kinder schreiben nichts, weil sie meinen, sie müssten richtig schreiben. Andere schreiben von rechts nach links oder kreuz und quer über das Feld. Beim Zeichen am Ende kreisen sie immer den Punkt ein, auch wenn ihr Satz eine Frage ist.',
        words: 'Sag: „Schreib so, wie du es schon kannst. Hier gibt es kein Richtig und Falsch.“ Zeig den grünen Punkt: „Hier fängst du an und schreibst nach rechts.“ Frag: „Was steht da? Lies es mir vor.“ Beim Zeichen: „Fragt dein Satz etwas oder erzählt er etwas?“',
        watch: 'Das leichtere Blatt hat zwei Felder: einen Brief an ein Kind und ein Schild für den Kaufladen. Das Blatt für alle hat vier Felder, dazu einen Einkaufszettel und ein Etikett. Auf dem schwereren schreiben die Kinder zweimal und kreisen dann bei zwei vorgelesenen Sätzen das Zeichen ein: „Magst du Brot?“ braucht ein Fragezeichen, „Unser Laden ist offen.“ einen Punkt. Schreib bei jedem Kind darunter, was es dir vorliest. Achte darauf, wer am grünen Punkt anfängt und nach rechts schreibt.',
      },
    },
    // ---------------------------------------------------------------- Klasse 2: de2-miteinander-sprechen
    '2:listen-with-a-purpose#hoeren-und-verknuepfen': {
      title: 'Gut zuhören: Worauf achte ich?',
      objective: 'Die Kinder hören mit einem Ziel zu: Sie achten nur auf das, wonach gefragt ist (was eingepackt wird, wer was isst), und lassen sich von Dingen, die genannt, aber nicht gemeint sind, nicht täuschen. Auf dem schwereren Blatt verbinden sie zwei Angaben: wer wann wo ist.',
      routine: 'Rucksack packen: Du hast einen echten Rucksack und einen Tisch voller Dinge (Ball, Eimer, Schal, Brot, Hut). Bevor du erzählst, sagst du den Hörauftrag: „Hört genau: Was kommt in den Rucksack?“ Du erzählst: „Lena packt einen Ball und einen Hut ein. Den Schal vergisst sie.“ Ein Kind packt danach genau das ein, die Klasse prüft.',
      note: {
        mistake: 'Die Kinder kreuzen alles an, was in der Geschichte vorkommt, auch das, was vergessen wird. Bei „Wer isst was?“ vertauschen sie die Namen, weil sie sich nur die Speisen merken. Beim Verbinden von Tag und Ort wählen sie das Kind, das zuerst genannt wurde.',
        words: 'Sag vor dem Vorlesen: „Dein Hörauftrag ist: Was packt das Kind ein? Nur darauf achtest du.“ Frag nach dem Hören: „Was wurde vergessen? Kommt das in den Rucksack?“ Lies jeden Text zweimal: beim ersten Mal zuhören, beim zweiten Mal ankreuzen.',
        watch: 'Auf dem leichteren Blatt hören die Kinder einen Satz über Sofia, kreuzen zwei Dinge an und malen, wohin sie fährt. Auf dem Blatt für alle packt Lena drei Dinge ein, und drei Kinder essen in der Pause verschiedene Dinge. Auf dem schwereren kommt eine dritte Aufgabe dazu: Wer ist am Montag bei Oma, wer am Dienstag im Wald? Dazu schreiben die Kinder drei Stichwörter aus dem Text. Die Texte zum Vorlesen stehen auf der Seite für die Lehrkraft.',
      },
    },
    '2:observe-guess-conclude#beobachten-und-vermuten': {
      title: 'Beobachten und vermuten',
      objective: 'Die Kinder unterscheiden, was sie sehen (Beobachtung), von dem, was sie daraus schließen (Vermutung). Sie wählen die beste Vermutung, begründen sie mit „weil“ und lösen auf dem schwereren Blatt ein Rätsel, indem sie aus Hinweisen Schlüsse ziehen.',
      routine: 'Detektivkiste: Du stellst einen nassen Regenschirm und ein Paar schmutzige Gummistiefel vor die Klasse. Die Kinder sagen zuerst nur, was sie sehen: „Der Schirm ist nass. An den Stiefeln ist Matsch.“ Du schreibst es links an die Tafel. Dann sagen sie, was sie vermuten: „Es hat geregnet.“ Das kommt nach rechts. Zum Schluss begründet ein Kind: „Ich vermute …, weil ich sehe …“',
      note: {
        mistake: 'Die Kinder halten eine Vermutung für eine Beobachtung, wenn sie sehr wahrscheinlich ist: „Tim hat Fußball gespielt“ halten sie für sicher. Umgekehrt nennen sie etwas, das im Text steht, eine Vermutung, weil es eine Folgerung sein könnte. Beim Rätsel raten sie, statt mit dem sicheren Hinweis anzufangen.',
        words: 'Frag: „Steht das im Text, oder denkst du es dir dazu?“ Sag: „Was ich sehe, kann ich zeigen. Was ich vermute, kann ich begründen.“ Beim Rätsel: „Fang mit dem Hinweis an, der sicher ist. Was bleibt dann noch übrig?“',
        watch: 'Das leichtere Blatt hat eine Szene mit Tim und drei Sätzen zum Ankreuzen, eine Frage nach der besten Vermutung und ein freies Feld: „Schau aus dem Fenster: Was siehst du? Was vermutest du?“ Das Blatt für alle hat zwei Szenen und eine Vermutung mit „weil“. Auf dem schwereren lösen die Kinder ein Rätsel mit drei Kindern und drei Tieren aus zwei Hinweisen, entscheiden bei einer Szene, was sie sehen und was sie vermuten, und schreiben auf, wie sie das Rätsel gelöst haben.',
      },
    },
    '2:body-language-and-views#mimik-gestik-meinungen': {
      title: 'Mimik, Gestik und Meinungen',
      objective: 'Die Kinder verstehen, was Gesten und Gesichter ohne Worte sagen, unterscheiden Meinungen mit und ohne Grund und schreiben eine eigene Meinung mit „weil“. Auf dem schwereren Blatt passen Worte und Gesicht nicht zusammen, und die Kinder finden eine Frage, die hilft.',
      routine: 'Pantomime-Raten: Du zeigst ohne Worte: Kopf schütteln, nicken, mit dem Fuß aufstampfen, die Nase zuhalten, den Bauch reiben. Die Kinder sagen, was du meinst. Dann sagst du „Mir ist das egal“ und ballst dabei die Fäuste. Was glauben die Kinder: die Worte oder das Gesicht? Danach spielen Paare eigene Gesten vor.',
      note: {
        mistake: 'Die Kinder deuten eine Geste so, wie sie sie selbst benutzen, und übersehen den Zusammenhang. Bei Meinungen halten sie einen Satz mit „ich finde“ schon für begründet, auch wenn kein Grund folgt. Eine Meinung, die sie nicht teilen, kreuzen sie als „ohne Grund“ an.',
        words: 'Frag: „Was sagt der Körper? Was sagen die Worte?“ Sag: „Ein Grund beginnt oft mit weil oder denn.“ Frag bei jeder Meinung: „Steht ein Grund dabei? Ob du der Meinung bist, ist eine andere Frage.“ Zur eigenen Meinung: „Ich finde …, weil …“',
        watch: 'Auf dem leichteren Blatt ordnen die Kinder vier Gesten einer Bedeutung zu und malen ihr Gesicht, wenn sie sich freuen. Auf dem Blatt für alle deuten sie drei Gesten, entscheiden bei vier Meinungen, ob ein Grund dabei ist, und schreiben eine eigene Meinung zur Pause. Auf dem schwereren erkennen sie, dass Tom wütend ist, obwohl er „Das ist mir egal“ sagt, wählen die hilfreiche Frage und schreiben ihre Meinung zu Hausaufgaben. Jede begründete Meinung zählt, auch eine andere als deine.',
      },
    },
    '2:give-oral-instructions#erklaeren-zuerst-dann': {
      title: 'Erklären: zuerst, dann, zum Schluss',
      objective: 'Die Kinder bringen die Schritte eines Ablaufs in die richtige Reihenfolge, wählen das passende Ordnungswort (zuerst, dann, zum Schluss) und schreiben eine eigene Anleitung, die ein Partnerkind nachmachen kann.',
      routine: 'Brot schmieren live: Auf dem Tisch liegen Brot, Butter, ein Messer und Käse. Ein Kind erklärt, ein anderes macht genau das, was gesagt wird, und nichts anderes. Fehlt ein Schritt, bleibt das Brot ohne Butter, und die Klasse lacht. Danach schreibst du die Schritte mit zuerst, dann, danach und zum Schluss an die Tafel.',
      note: {
        mistake: 'Die Kinder lassen Schritte weg, die ihnen selbstverständlich scheinen, etwa die Hände nass machen. Beim Nummerieren schreiben sie die Zahlen in der Reihenfolge, in der die Sätze stehen. „Dann“ steht bei ihnen vor jedem Satz, auch vor dem ersten und dem letzten.',
        words: 'Frag: „Was machst du als Allererstes? Und was ganz am Ende?“ Sag: „Zuerst für den ersten Schritt, zum Schluss für den letzten, dazwischen dann und danach.“ Beim Partnerspiel: „Mach nur, was gesagt wird. Fehlt etwas?“',
        watch: 'Auf dem leichteren Blatt ordnen die Kinder vier Sätze zum Brotschmieren, wählen beim Zähneputzen die Ordnungswörter und schreiben Wörter für eine Erklärung auf. Auf dem Blatt für alle ordnen sie fünf Schritte zum Händewaschen, wählen Ordnungswörter für das Brotschmieren und schreiben, wie sie sich anziehen. Auf dem schwereren falten sie in Gedanken einen Papierflieger, finden den fehlenden Schritt beim Zähneputzen und schreiben eine eigene Anleitung mit mindestens vier Schritten. Lass jede Anleitung vorspielen.',
      },
    },
    '3:feedback-on-a-talk#rueckmeldung-zum-redebeitrag': {
      title: 'Rückmeldung geben: erst Lob, dann Tipp',
      objective: 'Die Kinder geben Rückmeldungen, die helfen: zuerst etwas Gutes mit Grund, dann einen freundlichen, genauen Tipp. Sie unterscheiden hilfreiche von verletzenden oder leeren Rückmeldungen, nach einem Vortrag und zu einem kurzen Text.',
      routine: 'Lob-Tipp-Hand: Du malst eine große Hand an die Tafel, der Daumen steht für das Lob, der Zeigefinger für den Tipp. Du trägst einen kurzen, absichtlich leisen Vortrag über deine Katze vor. Die Kinder geben dir Rückmeldung: erst den Daumen („Mir hat gefallen, dass …, weil …“), dann den Zeigefinger („Du könntest …“). Rückmeldungen wie „langweilig“ wischst du weg.',
      note: {
        mistake: 'Die Kinder loben ohne Grund („Das war gut“) oder geben einen Tipp, der nichts mit dem Text zu tun hat, etwa ihre eigene Meinung über Hunde. Andere halten eine ehrliche, aber verletzende Rückmeldung für hilfreich, weil sie stimmt.',
        words: 'Sag: „Erst Lob, dann Tipp.“ Frag: „Kann das Kind mit deinem Tipp etwas besser machen? Was genau?“ Beim Lob: „Was war gut, und warum?“ Bei Rückmeldungen wie „Alles falsch“: „Hilft das? Wie fühlt sich das an?“',
        watch: 'Auf dem leichteren Blatt entscheiden die Kinder bei vier Rückmeldungen zu einem Vortrag, ob sie helfen, wählen einen Tipp für Bens Text über seinen Hund und schreiben ein Lob mit Grund. Auf dem Blatt für alle prüfen sie vier Rückmeldungen und wählen einen Tipp für Lias Text „Ich war im Wald. Es war schön.“ Auf dem schwereren schreiben sie Lia ein Lob und einen Tipp und erzählen von einer Rückmeldung, die ihnen selbst geholfen hat. Lass die Regel nach jedem Vortrag in der Klasse anwenden.',
      },
    },
    '3:reflect-on-learning#ueber-das-lernen-sprechen': {
      title: 'Das kann ich schon: über das Lernen sprechen',
      objective: 'Die Kinder schätzen ehrlich ein, was sie schon können, erkennen, was beim Lernen hilft und was nicht, und beschreiben ihren eigenen Lernweg. Sie üben, im Lerngespräch zu sagen, was sie gelernt haben und was sie noch üben wollen.',
      routine: 'Lerntreppe: Auf dem Boden liegt eine Treppe aus drei Tüchern: noch nicht, manchmal, kann ich gut. Du nennst Dinge aus dem Deutschunterricht („Ich kann am Satzende einen Punkt setzen.“), und jedes Kind stellt sich ehrlich auf eine Stufe. Danach erzählen zwei Kinder, wie sie etwas Schweres gelernt haben: geübt, nachgefragt, noch einmal probiert.',
      note: {
        mistake: 'Die Kinder kreuzen überall das lachende Gesicht an, weil sie glauben, es gebe eine richtige Antwort. Bei „hilft beim Lernen“ wählen sie, was bequem ist, etwa abschreiben. Den Lernweg beschreiben sie nur mit „Ich habe geübt“, ohne zu sagen wie.',
        words: 'Sag: „Hier gibt es keine falsche Antwort. Ehrlich ist richtig.“ Frag: „Wie genau hast du geübt? Was hat dir geholfen?“ Zu einem Kind, das sagt „Ich kann das nicht“: „Du kannst es noch nicht. Wir üben zusammen.“',
        watch: 'Das leichtere Blatt hat vier Sätze zur Selbsteinschätzung mit drei Gesichtern, vier Sätze zu „hilft beim Lernen“ und ein Feld für das nächste Lernziel. Das Blatt für alle fragt, was hilft, was man im Lerngespräch sagt und wie das Kind etwas Schweres gelernt hat. Das schwerere lässt den Lernweg zu vier Satzanfängen aufschreiben. Sprich die Selbsteinschätzung im Einzelgespräch durch.',
      },
    },
    // ---------------------------------------------------------------- Klasse 2: de2-buecher-und-maerchen
    '3:characters-actions#figuren-beschreiben': {
      title: 'Wie fühlt sich Lotta? Mich in eine Figur hineinversetzen',
      objective: 'Die Kinder lesen die Geschichte „Lotta liest vor“ und versetzen sich in Lotta in dem Augenblick, als sie neben der Bühne sitzt und gleich vorlesen soll. Sie finden passende Gefühlswörter, schreiben, was Lotta denkt, und belegen es mit Stellen aus dem Text.',
      routine: 'Gefühls-Stuhl: Vorn steht ein Stuhl neben einem Tuch als Bühne. Du liest die Geschichte bis zu der Stelle, an der Lotta neben der Bühne wartet. Ein Kind setzt sich auf den Stuhl und zeigt mit Gesicht und Haltung, wie Lotta sich fühlt. Die Klasse sagt Gefühlswörter, du schreibst sie an. Dann fragst du: „Woran merkst du das im Text?“ Ein Kind liest die Stelle vor.',
      note: {
        mistake: 'Die Kinder schreiben, wie sie sich selbst fühlen würden, oder wie Lotta sich am Ende der Geschichte fühlt, nicht im Augenblick neben der Bühne. Sie nennen Gefühle ohne Beleg oder schreiben einen ganzen Absatz ab, statt die passende Stelle zu nennen.',
        words: 'Frag: „Wo ist Lotta gerade? Was passiert gleich?“ Sag: „Wir schauen nur auf diesen einen Augenblick.“ Beim Beleg: „Welcher Satz verrät dir das? Zeig ihn mit dem Finger.“ Mehrere Gefühle können gleichzeitig passen: aufgeregt und ängstlich.',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder alle passenden Gefühlswörter ein (aufgeregt, unsicher, ängstlich passen; wütend, müde, gelangweilt nicht), schreiben eines ins Herz und notieren, woran sie es merken. Auf dem Blatt für alle schreiben sie in eine Denkblase, was Lotta denkt, ins Herz, wie sie sich fühlt, und den Beleg aus dem Text. Das schwerere fügt eine dritte Seite an: einen Brief an Lotta mit Satzanfängen. Lies die Geschichte gemeinsam mit der Klasse.',
      },
    },
    '2:play-a-character#eine-figur-spielen': {
      title: 'Eine Figur spielen: Stimme und Bewegung',
      objective: 'Die Kinder überlegen, wie eine Figur spricht, sich bewegt und fühlt, und wie Stimme, Tempo und Lautstärke ein Gefühl zeigen. Auf dem schwereren Blatt schreiben sie eine Rollenkarte und einen Satz für ihre Figur.',
      routine: 'Märchenfiguren-Parade: Jedes Kind zieht eine Karte mit einer Figur: Hexe, Riese, König, Frosch, Vogel, Bär. Es geht einmal quer durch den Raum, wie die Figur geht, und sagt dabei „Guten Morgen“ mit ihrer Stimme. Die Klasse rät die Figur. Danach sagt ihr alle „Pssst, das Baby schläft“ einmal laut und einmal leise: Was passt?',
      note: {
        mistake: 'Die Kinder wählen die Stimme, die ihnen am meisten Spaß macht, und nicht die, die zur Figur passt. Beim Satz achten sie nur auf die Wörter und übersehen das Gefühl: Ein wütender Satz wird fröhlich gesprochen. Auf der Rollenkarte schreiben sie nur den Namen der Figur.',
        words: 'Frag: „Wie groß ist die Figur? Wie schwer? Wie klingt dann ihre Stimme?“ Sag: „Die Stimme zeigt, wie die Figur sich fühlt.“ Lass jede Antwort einmal vorspielen: „Klingt das wie ein Riese?“',
        watch: 'Auf dem leichteren Blatt wählen die Kinder, wie Hexe, Riese und König sprechen und wie Vogel und Frosch sich bewegen, und malen eine Figur, die sie gern spielen. Auf dem Blatt für alle sagen sie drei Sätze mit passendem Gefühl, wählen Stimmen für Riese und Bär und schreiben, wie ihre Figur spricht und geht. Auf dem schwereren schreiben sie eine Rollenkarte (so spricht, bewegt, fühlt sie sich) und einen Satz in wörtlicher Rede. Spiel jede Antwort vor; erst dann wird sie klar.',
      },
    },
    '3:freeze-frames#standbilder': {
      title: 'Standbilder bauen',
      objective: 'Die Kinder bauen zu einer Szene ein Standbild: Alle stehen still wie auf einem Foto. Sie planen mit Strichfiguren, wer wo steht, verteilen die Rollen und überlegen, wie Gesicht und Haltung das Gefühl zeigen. Die Zuschauer deuten das Bild.',
      routine: 'Foto-Spiel: Du sagst „Klick!“, und alle Kinder erstarren mitten in einer Bewegung, die du ansagst: „Ihr habt gerade ein Tor geschossen.“ Dann: „Euer Eis ist heruntergefallen.“ Die Kinder schauen sich um: Woran sieht man das Gefühl? Danach baut eine Gruppe die Szene mit dem Streit um die Schaukel, die anderen fragen: „Wer ist wer? Was fühlen sie?“',
      note: {
        mistake: 'Die Kinder bewegen sich im Standbild weiter oder reden. Sie stellen sich nebeneinander in eine Reihe, statt zu zeigen, wer wem zugewandt ist. Beim Planen malen sie ausführliche Bilder statt Strichfiguren und kommen nicht zum Spielen.',
        words: 'Sag: „Ein Standbild ist wie ein Foto: Niemand bewegt sich, niemand spricht.“ Frag: „Wohin schaut Ben? Wie hält Lea die Hände?“ Beim Planen: „Strichfiguren reichen. Wichtig ist, wer wo steht.“ Die Wörter auf dem Blatt helfen: wütend, erschrocken, erleichtert.',
        watch: 'Das leichtere Blatt hat eine Szene „Streit um die Schaukel“ mit Ben, Ali und Lea, ein Feld für das Standbild, die Rollen und eine Wortliste mit Gefühlen. Das Blatt für alle hat drei Szenen nacheinander. Auf dem schwereren planen die Kinder allein und schreiben auf der zweiten Seite zu jeder Figur in jeder Szene einen Gedankensatz. Lass jede Gruppe ihr Standbild zeigen; die Zuschauer fragen: Was passiert gleich?',
      },
    },
    '3:tell-with-a-story-card#nacherzaehlen-weitererzaehlen': {
      title: 'Erzählkarte: Anfang, Höhepunkt, Schluss',
      objective: 'Die Kinder erkennen den Aufbau einer Geschichte (Anfang, Hauptteil mit Höhepunkt, Schluss), ordnen die Sätze einer Geschichte und schreiben Stichwörter auf eine Erzählkarte, mit der sie frei erzählen.',
      routine: 'Spannungsbogen mit dem Seil: Ein Seil liegt als Bogen auf dem Boden, links tief, in der Mitte hoch, rechts wieder tief. Du erzählst „Der Drachen im Baum“. Bei jedem Satz geht ein Kind auf dem Seil weiter. Beim Windstoß steht es ganz oben: Das ist der Höhepunkt. Danach erzählen zwei Kinder die Geschichte mit drei Stichwörtern auf einer Karte nach.',
      note: {
        mistake: 'Die Kinder halten den ersten spannenden Satz für den Höhepunkt, auch wenn danach noch Spannenderes passiert. Auf die Erzählkarte schreiben sie ganze Sätze und lesen sie dann ab. Beim Ordnen achten sie nicht auf Wörter wie „auf einmal“ oder „zum Glück“.',
        words: 'Frag: „Wann ist es am spannendsten? Wann wird alles gut?“ Sag: „Auf die Erzählkarte kommen Stichwörter, keine ganzen Sätze.“ Zeig auf Signalwörter: „Auf einmal zeigt, dass etwas passiert. Zum Glück zeigt, dass es gut ausgeht.“',
        watch: 'Auf dem leichteren Blatt ordnen die Kinder fünf Sätze von „Der Drachen im Baum“, ordnen drei Sätze einer Zeltgeschichte Anfang, Höhepunkt und Schluss zu und malen den Höhepunkt. Auf dem Blatt für alle ordnen sie „Der Ausflug in die Höhle“, schreiben Stichwörter auf die Erzählkarte und erfinden einen anderen Höhepunkt und Schluss. Auf dem schwereren planen sie „Das Geheimnis im Keller“ und erzählen sie einem anderen Kind. Lass mit der Karte in der Hand erzählen, nicht ablesen.',
      },
    },
    // ---------------------------------------------------------------- Klasse 2: de2-schreibschrift
    '3:check-my-handwriting#schrift-und-schreibgeraete': {
      title: 'Handschrift-Check: Größe, Lage, Abstand, Linie',
      objective: 'Die Kinder prüfen Schriftproben auf Größe, Lage, Abstände und Linie, wählen die passende Schrift und das passende Schreibgerät und schreiben einen Satz in ihrer schönsten Schrift. Sie achten auf eine gute Schreibhaltung.',
      routine: 'Schreibgeräte-Tisch: Auf dem Tisch liegen ein Bleistift, ein Füller, ein dicker Filzstift und ein Buntstift. Du hältst Aufgaben hoch: „Ein Entwurf“, „Ein Plakat“, „Ein Bild ausmalen“, „Ein Text sauber ins Heft“. Die Kinder wählen das Gerät und begründen. Dann schreibt jedes Kind seinen Namen einmal schnell und einmal schön und vergleicht: Größe, Linie, Abstand.',
      note: {
        mistake: 'Die Kinder sehen, dass eine Probe unordentlich ist, finden aber nicht, was genau nicht stimmt, und kreuzen alles an. Lage und Abstand verwechseln sie. Beim Schreibgerät nehmen sie immer den Füller, weil er „schön“ ist, auch für einen Entwurf.',
        words: 'Frag: „Sind alle Buchstaben gleich groß? Stehen sie auf der Linie? Ist zwischen den Wörtern ein Abstand?“ Sag: „Jede Probe hat genau einen Fehler. Zeig ihn mit dem Finger.“ Beim Gerät: „Willst du noch etwas verbessern? Dann nimm den Bleistift.“',
        watch: 'Das leichtere Blatt fragt, was beim Schreiben gut ist (Blatt schieben, Füße auf dem Boden, nicht zu fest drücken), welches Gerät zu einem Entwurf und zu einer Reinschrift passt, und lässt einen Satz schön abschreiben. Auf dem Blatt für alle finden die Kinder den Fehler in zwei Schriftproben und wählen die passende Schrift: Druckschrift für eine Beschriftung, Schreibschrift im Schreibheft. Das schwerere hat dazu ein Schreibgerät und einen Satz, den die Kinder abschreiben und selbst prüfen.',
      },
    },
    // ---------------------------------------------------------------- Klasse 2: de2-rechtschreibstrategien
    '2:spelling-talk#lernwoerter-nach-strategien': {
      title: 'Lernwörter nach Strategien ordnen',
      objective: 'Die Kinder ordnen Lernwörter einer Rechtschreibstrategie zu: schwingen (Mitsprechwörter), verlängern (Hund, Hunde), ableiten (Bäume, Baum) oder merken (Boot, Uhr). Im Rechtschreibgespräch erklären sie, warum man ein Wort so schreibt.',
      routine: 'Vier Strategie-Ecken: Die Ecken des Raumes tragen die Schilder Schwingen, Verlängern, Ableiten und Merken. Du zeigst eine Wortkarte, die schwierige Stelle ist farbig: Kino, Bild, Mäuse, Boot. Die Kinder gehen in die Ecke der Strategie, die hilft, und eines erklärt: „Ich verlängere: Bilder. Ich höre das d.“',
      note: {
        mistake: 'Die Kinder wählen „merken“ für jedes schwere Wort, auch wenn eine Strategie hilft. Bei Wörtern mit ä oder äu verlängern sie, statt verwandte Wörter zu suchen. Im Gespräch begründen sie mit der Bedeutung: „Hund mit d, weil er bellt.“',
        words: 'Frag: „Wo musst du aufpassen? Was hilft an dieser Stelle?“ Sag: „Verlängern hilft am Wortende, ableiten bei ä und äu, schwingen bei Wörtern, die man so schreibt, wie man sie spricht. Merken nur, wenn nichts anderes hilft.“',
        watch: 'Auf dem leichteren Blatt ordnen die Kinder vier Wörter (Bild, Boot, Stuhl, Kino) einer Strategie zu, wählen die beste Erklärung für „Hund“ und schreiben drei Lernwörter mit Strategie. Auf dem Blatt für alle sind es fünf Wörter (Kind, Stuhl, Mäuse, Räder, Sofa) und zwei Gesprächsfragen. Das schwerere hat Rakete, Hände, Meer, Uhr und Vogel, zwei Fragen und eine eigene Erklärung, wie man „Wald“ schreibt. Eigene Lernwörter zählen, wenn die Strategie passt.',
      },
    },
    // ---------------------------------------------------------------- Klasse 2: de2-wortschatz
    '3:spoken-and-written#sprechen-oder-schreiben': {
      title: 'Gesprochen und geschrieben: Was ist anders?',
      objective: 'Die Kinder vergleichen, wie Jonas vom Sportfest erzählt und wie er darüber schreibt. Sie finden Wörter, die man nur beim Sprechen sagt (äh, halt, ham, is), und schreiben gesprochene Sätze so, wie man sie in einem Bericht aufschreibt.',
      routine: 'Erzählen und aufschreiben: Ein Kind erzählt frei, was es gestern nach der Schule gemacht hat. Du schreibst mit, Wort für Wort, mit jedem „äh“ und „und dann“. Die Klasse liest es danach an der Tafel. Klingt das wie in einem Buch? Gemeinsam streicht ihr die Füllwörter, schreibt „ham“ als „haben“ und lasst nicht jeden Satz mit „und dann“ anfangen.',
      note: {
        mistake: 'Die Kinder kreisen Wörter ein, die nach Alltag klingen, aber in einem Text stehen dürfen, wie Sportfest oder Medaille. Beim Umschreiben streichen sie nur das „äh“ und lassen „halt“ und „voll“ stehen. Manche halten gesprochene Sprache für falsch statt für passend beim Sprechen.',
        words: 'Sag: „Beim Sprechen ist das richtig. Beim Schreiben braucht man es anders.“ Frag: „Würde das so in einem Buch stehen? Was würdest du weglassen?“ Lies die Sprechblasen so vor, wie Jonas erzählt, mit Pausen und „äh“.',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder die Wörter ein, die man nur beim Sprechen sagt (äh, ham, is, halt, voll schnell, ’ne), und schreiben einen Satz so, wie man ihn aufschreibt. Auf dem Blatt für alle schreiben sie drei Sätze für einen Bericht um. Das schwerere hat auf der zweiten Seite eine Tabelle: Was ist beim Sprechen anders als beim Schreiben? Zähl beim Umschreiben nicht jedes Wort: Der Satz muss vollständig und ohne Füllwörter sein.',
      },
    },
    // ---------------------------------------------------------------- Klasse 2: g2-stories-facts-and-writing
    '3:choose-a-reading-strategy#was-hilft-beim-verstehen': {
      title: 'Lesestrategien: Was hilft beim Verstehen?',
      objective: 'Die Kinder erkennen, warum ein Text schwer ist (ein unbekanntes Wort, ein sehr langer Satz, ein Fachwort, ein Dialektwort), und wählen eine passende Lesestrategie: nachschlagen, noch einmal langsam lesen, Überschrift und Bilder ansehen, nachfragen.',
      routine: 'Wörterbuch-Probe: Du schreibst an die Tafel: „Die Raupe spinnt einen Kokon.“ Wer weiß, was ein Kokon ist? Ein Kind schlägt im Kinderwörterbuch nach und liest vor. Dann liest du einen sehr langen Satz schnell vor. Wer hat ihn verstanden? Ihr lest ihn langsam noch einmal, Stück für Stück, und ein Kind sagt ihn mit eigenen Worten.',
      note: {
        mistake: 'Die Kinder lesen bei einem unbekannten Wort einfach weiter und merken nicht, dass sie nicht verstanden haben. Bei der Strategie wählen sie immer dieselbe, auch wenn sie nicht passt: ein langer Satz im Wörterbuch. Fachwörter und Dialektwörter verwechseln sie, weil beide fremd klingen.',
        words: 'Frag: „Wo hakt es? Bei einem Wort oder beim ganzen Satz?“ Sag: „Ein Wort schlägst du nach oder fragst nach. Einen langen Satz liest du langsam noch einmal.“ Zum Dialekt: „So sagt man es in manchen Gegenden. In Büchern steht dafür oft ein anderes Wort. Weißt du, welches?“',
        watch: 'Auf dem leichteren Blatt wählen die Kinder für drei Stellen eine Strategie und schreiben, welche ihnen am meisten hilft. Auf dem Blatt für alle entscheiden sie, ob ein Fachwort, ein Dialektwort oder ein langer Satz das Problem ist, und klären „Amphibie“. Auf dem schwereren unterscheiden sie Fachwörter und Dialektwörter (Nischel, Grumbeere) und beantworten eine Frage zu einem langen Satz. Leg ein Kinderwörterbuch bereit. Frag, welche Dialektwörter die Kinder kennen.',
      },
    },
    '2:read-a-kids-web-page#kinder-webseite-lesen': {
      title: 'Eine Kinder-Webseite lesen',
      objective: 'Die Kinder lernen die Teile einer Kinderseite im Internet kennen: Menü, Suchfeld, Link, Zurück-Pfeil und Bildunterschrift. Sie finden auf der Seite eine Antwort im Text und überlegen, welches Suchwort sie eingeben würden.',
      routine: 'Webseite auf Papier: An der Tafel hängt eine große, selbst gemalte Kinderseite mit Menü, Suchfeld, Bild, Text und einem Zurück-Pfeil. Du zeigst eine echte Kinderseite am Bildschirm, und die Kinder kleben Klebezettel mit den Namen der Teile an die Papierseite: Hier wähle ich ein Thema, hier gebe ich ein Suchwort ein, hier komme ich zurück.',
      note: {
        mistake: 'Die Kinder verwechseln Link und Menü, weil man auf beide klicken kann. Die Bildunterschrift halten sie für den Text der Seite. Beim Suchwort schreiben sie eine ganze Frage oder ein Wort, das zu allgemein ist, etwa „Tier“.',
        words: 'Frag: „Was passiert, wenn du hier klickst?“ Sag: „Das Menü zeigt die Themen. Ein Link bringt dich zu einer neuen Seite. Der Pfeil bringt dich zurück.“ Beim Suchwort: „Welches Wort sagt genau, was du wissen willst? Der Tiername und Winter.“',
        watch: 'Auf dem leichteren Blatt ordnen die Kinder drei Teile der Eichhörnchen-Seite zu, beantworten eine Frage zum Text und malen ein Tier, über das sie lesen wollen. Auf dem Blatt für alle ordnen sie vier Teile der Igel-Seite zu, beantworten zwei Fragen und schreiben ein Suchwort. Auf dem schwereren kommt bei der Eulen-Seite dazu: Was tust du, wenn ein Spiel nach Namen und Adresse fragt? Nichts eintragen und einen Erwachsenen fragen. Die Adresse auf dem Blatt ist ausgedacht.',
      },
    },
    '3:prior-knowledge#teach-prior-knowledge': {
      title: 'Vor dem Lesen: Was weiß ich schon über Fledermäuse?',
      objective: 'Die Kinder aktivieren vor dem Lesen ihr Vorwissen: Sie lesen nur die Überschrift, schauen die Bilder an, setzen sich ein Leseziel und notieren, was sie schon wissen und wissen wollen. Nach dem Lesen prüfen sie ihre Vermutungen am Text.',
      routine: 'Fledermaus-Kiste: Du hältst ein Bild einer Fledermaus hoch und deckst den Text ab. Die Kinder sagen, was sie schon wissen oder glauben: „Fledermäuse sind blind.“ „Sie hängen kopfüber.“ Du schreibst jede Aussage auf einen Zettel und hängst sie an die Tafel, ohne zu sagen, ob sie stimmt. Nach dem Lesen nehmt ihr jeden Zettel ab und prüft ihn.',
      note: {
        mistake: 'Die Kinder lesen den Text gleich, bevor sie ihr Vorwissen aufschreiben. Sie halten ihre Vermutungen vor dem Lesen für falsche Antworten und ändern sie nachträglich. In die Spalten schreiben sie ganze Sätze statt Stichwörter.',
        words: 'Sag: „Vor dem Lesen gibt es kein Richtig oder Falsch. Du schreibst, was du glaubst.“ Frag nach dem Lesen: „Was hat dich überrascht? Was wusstest du schon?“ Zur letzten Spalte „Das habe ich gelernt“: „Was hast du Neues gelernt? Zwei Stichwörter reichen.“',
        watch: 'Auf dem leichteren Blatt kreuzen die Kinder ein Leseziel an, entscheiden vor dem Lesen bei vier Sätzen ja oder nein, prüfen sie nach dem Lesen und schreiben, was sie Neues gelernt haben. Auf dem Blatt für alle schreiben sie ein eigenes Leseziel und füllen eine Tabelle mit drei Spalten: Das weiß ich schon, Das will ich wissen, Das habe ich gelernt. Auf dem schwereren schreiben sie dazu Fragen, die der Text nicht beantwortet, und wo sie nachsehen können. Der Text steht auf der zweiten Seite.',
      },
    },
    '3:mark-key-words#teach-mark-key-words': {
      title: 'Beim Lesen: Schlüsselwörter markieren',
      objective: 'Die Kinder lesen einen Sachtext über den Biber mit einem Leseziel („Wie sieht der Biber aus?“) und kreisen nur die Wörter ein, die dieses Ziel beantworten. Sie merken, wenn ein Absatz keine Antwort enthält, und klären unbekannte Wörter.',
      routine: 'Leseziel-Brille: Du setzt dir eine Papierbrille auf, auf der steht: „Wie sieht der Biber aus?“ Du liest einen Absatz laut und hebst nur bei passenden Wörtern die Hand: braunes Fell, Nagezähne. Dann liest du den Absatz über die Biberburg und hebst gar nicht die Hand. Die Klasse erklärt, warum. Danach markieren die Kinder einen Absatz mit Folienstift auf einer Folie.',
      note: {
        mistake: 'Die Kinder kreisen alles ein, was ihnen wichtig oder interessant scheint, und markieren am Ende den ganzen Absatz. Bei einem Absatz ohne Antwort markieren sie trotzdem etwas. Unbekannte Wörter überlesen sie, statt sie zu unterstreichen.',
        words: 'Sag: „Lies den Absatz zweimal: beim ersten Mal nur lesen, beim zweiten Mal markieren.“ Frag bei jedem Wort: „Sagt dieses Wort, wie der Biber aussieht?“ Sag: „Höchstens fünf Wörter in einem Absatz. Wenn nichts passt, kreist du nichts ein.“',
        watch: 'Auf dem leichteren Blatt haben die Kinder zwei Absätze und Wörter zur Auswahl; im ersten Absatz steht keine Antwort, im zweiten sind es braunes Fell, Nagezähne, breit und flach, Schwimmhäute. Auf dem Blatt für alle lesen sie vier Absätze, zwei auf der zweiten Seite, und schreiben, in welchem die Antwort steht. Auf dem schwereren schreiben sie zu jedem Absatz, worum es geht. Lies das Leseziel gemeinsam, bevor die Kinder anfangen.',
      },
    },
    '3:information-sources#teach-information-sources': {
      title: 'Wo finde ich Informationen? Quellen nutzen',
      objective: 'Die Kinder lernen sechs Quellen kennen (Kinderlexikon, Sachbuch, Kinderzeitschrift, Kindersuchmaschine, Radio, eine Expertin) und entscheiden, wo sie die Antwort auf eine Frage finden. Sie begründen eine Wahl und schlagen eine Frage im Kinderlexikon nach.',
      routine: 'Quellen-Tisch: Auf dem Tisch liegen ein Kinderlexikon, ein Sachbuch über Tiere, eine Kinderzeitschrift, ein Radio und ein Tablet mit einer Kindersuchmaschine; eine Försterin ist auf einem Foto zu sehen. Du stellst Fragen: „Wie wird das Wetter morgen?“ „Wie schwer ist ein Elefant?“ Die Kinder stellen sich zu der Quelle, die hilft, und begründen.',
      note: {
        mistake: 'Die Kinder wählen für jede Frage die Suchmaschine, weil man dort alles findet. Bei Fragen zu heute (Wetter, Nachrichten) wählen sie das Lexikon, das nicht weiß, was heute passiert. Fragen zum eigenen Ort, etwa zum Stadtwald, ordnen sie dem Sachbuch zu.',
        words: 'Frag: „Was weiß ein Kinderlexikon, was ein Radio nicht weiß? Und umgekehrt?“ Sag: „Für Neues von heute brauchst du eine Quelle, die jeden Tag neu ist.“ Bei der Begründung: „Bei Frage … nehme ich …, weil …“ Oft passen zwei Quellen.',
        watch: 'Das leichtere Blatt hat sechs Quellen und Fragen wie „Wie schwer ist ein Elefant?“ und „Wie wird das Wetter morgen?“; die Kinder schreiben ein oder zwei Buchstaben und begründen eine Wahl. Das Blatt für alle hat acht Fragen, darunter eine zum Stadtwald (die Expertin), und eine zweite Seite zum Nachschlagen im Kinderlexikon. Auf dem schwereren geben die Kinder Titel und Seite an und schreiben eine eigene Frage. Die Buchstaben der Quellen sind auf jedem Blatt anders verteilt. Stell echte Bücher aus der Schulbücherei bereit.',
      },
    },
    // ---------------------------------------------------------------- Klasse 2: de2-erzaehlen-und-briefe
    '3:feedback-on-a-talk#mein-schreibziel': {
      title: 'Rückmeldung zum Text: mein nächstes Schreibziel',
      objective: 'Die Kinder unterscheiden Rückmeldungen, die beim Überarbeiten eines Textes helfen, von verletzenden oder leeren. Sie geben zu einem kurzen Text erst ein Lob, dann einen genauen Tipp und machen aus einem Tipp, den sie selbst bekommen, ihr nächstes Schreibziel.',
      routine: 'Zwei Sätze, viele Tipps: Du schreibst an die Tafel: „Ich war im Wald. Es war schön.“ Die Kinder geben dir Tipps. Du schreibst jeden Tipp auf einen Zettel, auch „Schlecht“ oder „Schreib in Großbuchstaben“. Gemeinsam sortiert ihr: Mit welchem Tipp kann ich den Text besser machen? Dann schreibst du mit dem besten Tipp einen dritten Satz dazu.',
      note: {
        mistake: 'Die Kinder geben Tipps, die nichts mit dem Inhalt zu tun haben (Schrift, Länge), oder sagen, was sie selbst lieber mögen. Ein ehrliches Lob fällt ihnen schwer, darum schreiben sie „Alles gut“. Den Tipp, den sie bekommen, nehmen sie als Kritik und nicht als Ziel.',
        words: 'Frag: „Was kann das Kind mit deinem Tipp genau besser machen?“ Sag: „Erst Lob, dann Tipp. Ein Lob sagt, was schon gut ist: Du schreibst in ganzen Sätzen mit Punkt.“ Zum Ziel: „Welcher Tipp hilft dir beim nächsten Text? Schreib ihn als dein Schreibziel auf.“',
        watch: 'Auf dem leichteren Blatt entscheiden die Kinder bei vier Rückmeldungen, ob sie helfen, wählen einen Tipp für Bens Text über seinen Hund Bruno und schreiben ein Lob. Auf dem Blatt für alle wählen sie den Tipp für Lias Text „Ich war im Wald. Es war schön.“ und schreiben ihr, was schon gut ist. Auf dem schwereren schreiben sie Lia ein Lob und einen Tipp. Halte nach der Stunde bei jedem Kind ein Schreibziel fest und schau beim nächsten Text darauf.',
      },
    },
    '3:revise-a-story#schreibkonferenz-klasse-2': {
      title: 'Checkliste und Schreibkonferenz',
      objective: 'Die Kinder prüfen einen fremden Entwurf mit einer Checkliste für Erzählungen (Überschrift, Einleitung mit wer, wo, wann, Höhepunkt, Schluss), kreuzen ja oder noch nicht an und schreiben einen Tipp. In einer Schreibkonferenz zu dritt geben sie Lob und Tipps, und das Autorenkind entscheidet, was es übernimmt.',
      routine: 'Konferenz im Fischglas: Drei Kinder sitzen in der Mitte, die Klasse im Kreis drumherum. Das Autorenkind liest einen kurzen Entwurf vor, den du vorbereitet hast. Die zwei anderen sagen erst, was ihnen gefällt, dann einen Tipp mit „Probier doch …“. Das Autorenkind sagt: „Das übernehme ich“ oder „Das nicht, weil …“. Die Zuschauer achten auf die Reihenfolge.',
      note: {
        mistake: 'Die Kinder kreuzen bei der Checkliste überall ja an, weil der Entwurf ordentlich aussieht. „Noch nicht“ halten sie für eine schlechte Note. In der Konferenz geben sie gleich Tipps ohne Lob oder verbessern nur Rechtschreibfehler. Das Autorenkind übernimmt jeden Tipp, auch wenn er nicht passt.',
        words: 'Sag: „Noch nicht heißt: Hier kannst du noch etwas besser machen.“ Frag bei jeder Frage der Liste: „Wo im Text steht das?“ In der Konferenz: „Zuerst loben, dann Tipps. Du bist das Autorenkind, du entscheidest.“',
        watch: 'Auf dem leichteren Blatt prüfen die Kinder Tariks Entwurf mit vier Fragen (nur die Einleitung ist schon gut) und schauen auf der zweiten Seite die eigene Erzählung an. Das Blatt für alle prüft Ninas Entwurf mit der ganzen Liste. Auf dem schwereren hat Ellas Entwurf viele Sätze mit „Dann“. Das Konferenzblatt übt vier Rückmeldungen und gibt jedem Konferenzkind ein Feld: einen Tipp, auf dem Blatt für alle zu Inhalt und Aufbau, auf dem schwereren auch zur Wortwahl.',
      },
    },
    '3:final-copy#reinschrift': {
      title: 'Die Reinschrift: Überschrift, Rand und Absätze',
      objective: 'Die Kinder lernen die Regeln der Reinschrift: links einen Rand lassen, die Überschrift in die Mitte schreiben, jeden Absatz in einer neuen Zeile beginnen und einrücken, sauber schreiben. Sie erkennen Einleitung, Hauptteil und Schluss und schreiben eine Geschichte ins Reine.',
      routine: 'Zwei Fassungen an der Tafel: Du hängst dieselbe Geschichte zweimal auf, einmal als Block ohne Rand und Absätze, einmal mit Überschrift in der Mitte, rotem Rand und eingerückten Absätzen. Die Kinder sagen, welche sie lieber lesen und warum. Dann zeigen sie mit drei Farbstreifen, wo Einleitung, Hauptteil und Schluss beginnen.',
      note: {
        mistake: 'Die Kinder beginnen einen neuen Absatz bei jedem Satz oder gar nicht. Sie schreiben über den Rand hinaus oder setzen die Überschrift an den Rand statt in die Mitte. Beim Ordnen der Absätze halten sie den Absatz mit dem meisten Text für den Hauptteil, ohne auf den Inhalt zu achten.',
        words: 'Frag: „Wo fängt ein neuer Teil der Geschichte an? Was passiert jetzt Neues?“ Sag: „Ein Absatz beginnt in einer neuen Zeile und ein Stück weiter rechts.“ Bei der Reinschrift: „Der rote Strich ist der Rand. Dort fängt jede Zeile an.“',
        watch: 'Auf dem leichteren Blatt bringen die Kinder drei Absätze von „Der Schneemann“ in die richtige Reihenfolge und schreiben die Geschichte auf der zweiten Seite ab. Auf dem Blatt für alle lesen sie den Text ohne Absätze und schreiben, mit welchem Satz Hauptteil und Schluss beginnen (Satz 2 und Satz 6). Auf dem schwereren schreiben sie ihre eigene überarbeitete Erzählung ins Reine, erfinden eine Überschrift und kreuzen an, welche Regeln sie geschafft haben. Gib genug Zeit; eine Reinschrift wird nicht schnell geschrieben.',
      },
    },
    // ---------------------------------------------------------------- Klasse 2: de2-gedichte-und-fluessig-lesen
    '3:prepare-reading-aloud#vorlesen-vorbereiten': {
      title: 'Einen Text zum Vorlesen vorbereiten',
      objective: 'Die Kinder bereiten die Geschichte „Gewitter im Garten“ zum Vorlesen vor. Sie setzen Vorlesezeichen für kurze und lange Pausen, betonte Wörter, eine Stimme, die sich hebt, lauter und leiser, und üben dreimal mit einem Partnerkind.',
      routine: 'Vorlesen wie im Radio: Du liest den Anfang der Geschichte zweimal vor, einmal ohne Pausen in einem Ton und einmal mit Pausen, Betonung und leiser Stimme bei „Hast du das gehört?“. Die Kinder sagen, was anders war. Dann zeigst du an der Tafel die Zeichen: ein Strich für eine kurze Pause, zwei Striche für eine lange, unterstreichen für betonen.',
      note: {
        mistake: 'Die Kinder setzen Pausen mitten in eine Wortgruppe oder unterstreichen fast jedes Wort. Beim Üben lesen sie schnell, um fertig zu werden, und achten nicht auf ihre Zeichen. Das Partnerkind kreuzt alles an, ohne zuzuhören.',
        words: 'Sag: „Eine Pause steht zwischen Sinnschritten, nicht mitten in einer Wortgruppe.“ Frag: „Welches Wort ist in diesem Satz am wichtigsten?“ Beim Üben: „Lies so, als würdest du es jemandem erzählen.“ Zum Partnerkind: „Hör genau hin und kreuze ehrlich an.“',
        watch: 'Auf dem leichteren Blatt sind die Pausen schon eingezeichnet; die Kinder unterstreichen Wörter zum Betonen und setzen Pfeile, wo die Stimme sich hebt. Auf dem Blatt für alle setzen sie alle Zeichen selbst. Auf dem schwereren schreiben sie dazu, wie Mia und Paul klingen. Jedes Blatt hat eine Übetabelle für drei Runden: Pausen gemacht, Wörter betont, nicht zu schnell. Lies den Text einmal betont vor, bevor die Kinder Zeichen setzen.',
      },
    },
    '3:reflect-on-learning#mein-uebeplan': {
      title: 'Mein Übeplan: Was hilft mir beim Lesenlernen?',
      objective: 'Die Kinder schätzen ein, was sie beim Lesen und Schreiben schon können, und erkennen, was beim Üben hilft und was nicht. Im Lerngespräch legen sie mit dir fest, was sie als Nächstes üben wollen und wie: So wird aus der Selbsteinschätzung ein kleiner Übeplan.',
      routine: 'Übe-Ideen sammeln: Du erzählst, wie du als Kind schwimmen gelernt hast: jeden Tag ein bisschen, mit Pausen, mit Hilfe. Die Kinder sammeln, was beim Lesenüben hilft: jeden Tag zehn Minuten im Lesetandem, Wörter in Silben schwingen, nachfragen. Jede Idee kommt auf einen Streifen an die Tafel. Danach wählt jedes Kind einen Streifen für seinen Übeplan.',
      note: {
        mistake: 'Die Kinder schreiben als Lernziel „besser lesen“, ohne zu sagen, was genau. Bei „hilft beim Lernen“ halten sie Raten oder Abschreiben für hilfreich, weil es schnell geht. Die Selbsteinschätzung geben sie zu gut oder zu schlecht an, weil sie glauben, dass du sie bewertest.',
        words: 'Sag: „Ehrlich ist richtig. Es gibt keine falschen Kreuze.“ Frag: „Was genau willst du üben? Wie oft? Mit wem?“ Ein gutes Ziel ist klein: „Ich lese jeden Tag eine Seite im Lesetandem.“ Zu „Ich kann das nicht“: „Noch nicht. Wie könntest du es üben?“',
        watch: 'Das leichtere Blatt hat vier Sätze zur Selbsteinschätzung (Wörterbuch, Text prüfen, Punkt setzen, vorlesen), vier Sätze zu „hilft beim Lernen“ und ein Feld für das nächste Ziel. Auf dem Blatt für alle prüfen die Kinder fünf Sätze, wählen, was sie im Lerngespräch sagen, und schreiben, wie sie etwas Schweres gelernt haben. Das schwerere lässt den Lernweg zu vier Satzanfängen aufschreiben. Schau den Übeplan nach zwei Wochen mit jedem Kind an.',
      },
    },
    // ---------------------------------------------------------------- Klasse 3: de3-gespraeche-fuehren
    '2:body-language-and-views#missverstaendnisse': {
      title: 'Missverständnisse: Worte, Gesicht und Meinung',
      objective: 'Die Kinder erkennen, was Gesten und Gesichter ohne Worte sagen, und bemerken, wenn Worte und Gesicht nicht zusammenpassen. Sie klären ein Missverständnis mit einer Frage und unterscheiden Meinungen mit und ohne Grund.',
      routine: 'Missverständnis-Theater: Zwei Kinder spielen eine Szene, die du vorbereitet hast: Lea sagt „Ist schon gut“ und dreht sich mit verschränkten Armen weg. Ben geht fröhlich weiter. Die Klasse stoppt die Szene: Was ist schiefgegangen? Welche Frage hätte geholfen? Ben spielt die Szene noch einmal und fragt: „Du siehst traurig aus. Was ist los?“',
      note: {
        mistake: 'Die Kinder glauben den Worten und übersehen Gesicht und Haltung. Als klärende Frage wählen sie eine, die etwas unterstellt, statt nachzufragen. Bei Meinungen halten sie „Ich finde“ schon für eine Begründung.',
        words: 'Frag: „Was sagt der Körper, was sagen die Worte? Was glaubst du mehr?“ Sag: „Wenn du unsicher bist, frag nach, statt zu raten.“ Bei Meinungen: „Wo ist der Grund? Er beginnt oft mit weil oder denn.“',
        watch: 'Für Klasse 3 ist das schwerere Blatt der Kern: Tom sagt „Das ist mir egal“, ballt aber die Fäuste; die Kinder erkennen, dass er wütend ist, wählen die Frage „Tom, was ärgert dich?“, prüfen Meinungen auf Gründe und schreiben ihre Meinung zu Hausaufgaben. Das leichtere Blatt deutet vier Gesten, das Blatt für alle drei Gesten und vier Meinungen. Jede begründete Meinung zählt, auch eine andere als deine. Spiel zuerst mit der Klasse vor.',
      },
    },
    '3:deciding-together#gemeinsam-entscheiden': {
      title: 'Gemeinsam entscheiden',
      objective: 'Die Kinder entscheiden als Klasse über eine echte Frage (zum Beispiel, wie die Regenpause genutzt wird oder wo die Leseecke hinkommt). Sie sammeln Möglichkeiten, nennen Gründe dafür und dagegen, hören jede Seite an und finden eine Einigung, mit der alle leben können.',
      routine: 'Eine echte Frage: Ihr wählt eine Frage, die die Klasse wirklich betrifft, etwa „Was machen wir in der Regenpause?“ Drei Möglichkeiten kommen an die Tafel. In drei Ecken des Raumes sammeln Gruppen Gründe dafür und dagegen. Jede Gruppe stellt ihre Gründe vor, die anderen fragen nach. Dann einigt ihr euch, zum Beispiel auf einen Wechsel nach Wochentagen.',
      note: {
        mistake: 'Die Kinder stimmen sofort ab, ohne Gründe zu hören, und die Mehrheit gewinnt. Gegengründe zu ihrer eigenen Möglichkeit finden sie nicht. „Damit kann ich leben“ verwechseln sie mit „Das ist meine Lieblingslösung“.',
        words: 'Sag: „Erst sammeln, dann begründen, dann entscheiden.“ Frag: „Was spricht dagegen? Auch bei deiner eigenen Idee?“ Zur Einigung: „Du musst nicht begeistert sein. Kannst du damit leben? Warum?“',
        watch: 'Das Blatt begleitet eine echte Entscheidung der Klasse. Auf dem leichteren schreiben die Kinder die Frage, drei Möglichkeiten mit je einem Grund und die Einigung auf. Auf dem Blatt für alle kommen je ein Grund dafür und dagegen dazu, eine eigene Frage an eine andere Gruppe und warum sie mit der Einigung leben können. Auf dem schwereren schreiben sie zusätzlich, ob sich ihre Meinung geändert hat. Die Antworten hängen von eurer Frage ab; eine vorgegebene richtige Lösung gibt es nicht.',
      },
    },
    '2:observe-guess-conclude#denkschritte-beschreiben': {
      title: 'Denkschritte beschreiben: beobachten, vermuten, schließen',
      objective: 'Die Kinder unterscheiden, was sie sehen, von dem, was sie vermuten, lösen ein Logikrätsel aus Hinweisen und beschreiben ihren Denkweg in eigenen Worten: Welchen Hinweis habe ich zuerst genutzt, und was folgt daraus?',
      routine: 'Laut denken: Du löst an der Tafel ein kleines Rätsel und sprichst jeden Gedanken aus: „Ali hat den Hund. Ben hat keinen Hasen. Also bleibt für Ben nur die Katze. Dann hat Emma den Hasen.“ Die Kinder zählen deine Denkschritte an den Fingern mit. Danach löst ein Paar ein neues Rätsel, ein Kind denkt laut, das andere schreibt die Schritte mit.',
      note: {
        mistake: 'Die Kinder finden die Lösung, können aber nicht sagen, wie: „Ich wusste es einfach.“ Sie beginnen mit dem verneinenden Hinweis und kommen durcheinander. Beim Unterscheiden halten sie eine naheliegende Vermutung für eine Beobachtung.',
        words: 'Frag: „Welchen Hinweis hast du zuerst benutzt? Was wusstest du danach?“ Sag: „Ein Denkschritt beginnt oft mit also oder weil.“ Beim Unterscheiden: „Steht das da, oder schließt du es daraus?“',
        watch: 'Für Klasse 3 ist das schwerere Blatt der Kern: ein Rätsel mit drei Kindern und drei Tieren, eine Szene zum Unterscheiden und ein Feld, in dem die Kinder aufschreiben, wie sie das Rätsel gelöst haben, mit „weil“. Das leichtere und das Blatt für alle üben das Unterscheiden und die beste Vermutung mit Begründung. Eigene Worte zählen, wenn die Schritte stimmen. Lass einzelne Kinder ihren Weg vorlesen.',
      },
    },
    '3:tell-with-a-story-card#mit-der-erzaehlkarte': {
      title: 'Mit der Erzählkarte frei erzählen',
      objective: 'Die Kinder planen eine Geschichte mit einer Erzählkarte in Stichwörtern (Anfang mit wer, wo, wann, Hauptteil, Höhepunkt, Schluss), erzählen sie einem anderen Kind frei und nehmen eine Rückmeldung auf.',
      routine: 'Erzählkreis mit Karte: Du hältst eine Karteikarte mit vier Stichwörtern hoch: „Keller, Taschenlampe, Geräusch, Katze“. Du erzählst daraus eine kurze Geschichte, ohne abzulesen, und schaust die Kinder dabei an. Die Klasse sagt, wo der Höhepunkt war. Danach erzählt ein Kind mit derselben Karte eine eigene Fassung.',
      note: {
        mistake: 'Die Kinder schreiben ganze Sätze auf die Karte und lesen sie dann vor. Der Höhepunkt kommt zu früh, und danach passiert nichts mehr. Der Schluss löst die Spannung nicht auf oder fehlt.',
        words: 'Sag: „Auf die Karte kommen Stichwörter, damit du frei erzählen kannst.“ Frag: „Wann ist es am spannendsten? Wie wird es danach gut?“ Beim Erzählen: „Schau deine Zuhörer an. Die Karte ist nur eine Hilfe.“',
        watch: 'Für Klasse 3 ist das schwerere Blatt der Kern: Die Kinder ordnen drei Sätze Anfang, Höhepunkt und Schluss zu, planen „Das Geheimnis im Keller“ mit vier Teilen und erzählen die Geschichte einem anderen Kind, das eine Rückmeldung gibt. Das Blatt für alle übt die Erzählkarte an „Der Ausflug in die Höhle“ und lässt einen anderen Höhepunkt erfinden. Das leichtere ordnet „Der Drachen im Baum“. Lass mit der Karte in der Hand erzählen.',
      },
    },
    '3:choose-a-reading-strategy#warum-verstehe-ich-das-nicht': {
      title: 'Warum verstehe ich das nicht? Nachfragen und nachschlagen',
      objective: 'Die Kinder merken, an welcher Stelle sie etwas nicht verstehen, und sagen, woran es liegt: an einem Fachwort, einem Dialektwort oder einem langen Satz. Sie wählen, was hilft: nachfragen, nachschlagen oder den Satz langsam noch einmal lesen.',
      routine: 'Stopp-Karte: Jedes Kind hat eine rote Karte. Du liest einen Text vor, in den du ein Fachwort (Amphibie), ein Dialektwort (Grumbeere) und einen sehr langen Satz eingebaut hast. Wer etwas nicht versteht, hebt die Karte. Du hältst an und fragst: „Woran liegt es?“ Die Klasse sagt, was jetzt hilft, und probiert es gleich aus.',
      note: {
        mistake: 'Die Kinder merken nicht, dass sie etwas nicht verstanden haben, und lesen weiter. Sie trauen sich nicht nachzufragen, weil sie glauben, die anderen verstünden alles. Fachwörter und Dialektwörter verwechseln sie.',
        words: 'Sag: „Nicht verstehen ist kein Fehler. Es ist ein Zeichen: Jetzt brauche ich eine Strategie.“ Frag: „Wo genau hakt es?“ Gib Satzanfänge zum Nachfragen: „Was bedeutet …?“ „Kannst du das noch einmal sagen?“',
        watch: 'Für Klasse 3 ist das schwerere Blatt der Kern: Die Kinder unterscheiden vier Wörter in Sätzen als Fachwort oder Dialektwort (Nischel, Grumbeere, Mikrobe, Amphibie), lesen einen langen Satz langsam und beantworten eine Frage dazu und schreiben, was sie tun, wenn sie ein Wort nicht verstehen. Das Blatt für alle lässt das Problem benennen und „Amphibie“ klären. Leg ein Kinderwörterbuch bereit und frag nach Dialektwörtern aus den Familien.',
      },
    },
    '3:spoken-and-written#dialekt-und-standardsprache': {
      title: 'Dialekt, Umgangssprache, Standardsprache',
      objective: 'Die Kinder lernen, dass es Dialektwörter, Umgangssprache (unter Freunden, in der Familie) und Standardsprache (in der Schule, in Briefen, bei Vorträgen) gibt. Sie übertragen Dialektwörter und umgangssprachliche Sätze in die Standardsprache und überlegen, wo sie wie sprechen.',
      routine: 'Wörter aus der Familie: Du fragst: „Wie sagt ihr zu Hause zum Brötchen?“ Die Kinder nennen Wörter: Semmel, Weckle, Schrippe, Rundstück. Jedes kommt auf einen Zettel an eine Deutschlandkarte. Dann sagst du einen Satz in Umgangssprache: „Ich krieg gleich ’nen Keks.“ Wie schreibt man ihn in einem Brief an die Bürgermeisterin?',
      note: {
        mistake: 'Die Kinder halten Dialekt und Umgangssprache für falsches Deutsch und schämen sich für Wörter aus ihrer Familie. Andere halten jeden höflichen Satz für Standardsprache und jeden lockeren für Dialekt. Beim Übertragen ändern sie nur ein Wort und lassen „krieg“ oder „is“ stehen.',
        words: 'Sag: „Dialekt ist kein Fehler, sondern eine eigene Sprachform. Es kommt darauf an, wo und mit wem du sprichst.“ Frag: „Würdest du das so in einem Brief schreiben?“ Ermutige jedes Kind, ein Wort aus seiner Familie zu nennen.',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder zu vier Dialektwörtern das Standardwort ein (Gusche und Schnüss heißen Mund, Hinkel Huhn, Pänz Kinder), entscheiden bei vier Sätzen und schreiben ein eigenes Dialektwort auf. Auf dem Blatt für alle sind es Hinkel, Bemme und Gugummer und ein Satz zum Übertragen. Auf dem schwereren kreuzen sie an, wo sie wie sprechen, übertragen zwei Sätze und erklären, wann sie welche Sprache nutzen. Andere richtige Fassungen zählen auch.',
      },
    },
    // ---------------------------------------------------------------- Klasse 3: g3-words-and-their-meanings
    '2:compound-words#zusammengesetzte-nomen': {
      title: 'Zusammengesetzte Nomen: Das Grundwort bestimmt',
      objective: 'Die Kinder bilden zusammengesetzte Nomen aus Bestimmungswort und Grundwort, zerlegen sie wieder und lernen: Das Grundwort, das letzte Wort, bestimmt den Artikel. Das Bestimmungswort kann ein Nomen, ein Verb oder ein Adjektiv sein; das ganze Wort schreibt man groß.',
      routine: 'Wörter-Zug: Du hast große Wortkarten mit Artikel auf der Rückseite: der Apfel, der Baum, die Hand, der Schuh, das Haus, die Tür. Zwei Kinder halten je eine Karte und stellen sich nebeneinander: „Apfel“ und „Baum“ werden „Apfelbaum“. Welcher Artikel? Die Klasse dreht die Karte des hinteren Kindes um: der Baum, also der Apfelbaum. Dann tauscht ihr die Reihenfolge: Baumapfel?',
      note: {
        mistake: 'Die Kinder nehmen den Artikel des ersten Wortes: die Hand, also „die Handschuh“. Bei Verben als Bestimmungswort schreiben sie „waschenmaschine“ oder schreiben das ganze Wort klein. Beim Zerlegen trennen sie an der falschen Stelle, etwa „Backo + fen“.',
        words: 'Sag: „Das letzte Wort ist das Grundwort. Es bestimmt den Artikel.“ Frag: „Was ist ein Handschuh? Eine Hand oder ein Schuh?“ Beim Verb: „Aus lesen wird Lese-: Das Lesebuch.“ Und: „Ein zusammengesetztes Nomen schreibst du immer groß.“',
        watch: 'Auf dem leichteren Blatt bilden die Kinder vier Nomen aus zwei Nomen (Handschuh, Zahnbürste), wählen drei Artikel und erfinden ein lustiges Wort mit Bild. Auf dem Blatt für alle bilden sie Wörter auch aus Verb und Nomen (Lesebuch, Waschmaschine), zerlegen Zahnbürste und Backofen und schreiben zwei Wörter aus ihrem Zimmer. Auf dem schwereren zerlegen sie Haustür, Fahrrad und Hochhaus und bestimmen, ob das Bestimmungswort ein Nomen oder ein Adjektiv ist.',
      },
    },
    '3:prefix-stem-suffix#wortbausteine': {
      title: 'Wortbausteine: Vorsilbe, Wortstamm, Nachsilbe',
      objective: 'Die Kinder zerlegen Wörter in Vorsilbe, Wortstamm und Nachsilbe, finden den Wortstamm, der die Bedeutung trägt, und bauen aus Bausteinen echte Wörter. Sie lernen: Nachsilben wie -ung, -heit, -keit, -er, -in machen ein Nomen, und Nomen schreibt man groß.',
      routine: 'Baustein-Würfel: Auf drei Kisten stehen Vorsilbe, Wortstamm und Nachsilbe. Darin liegen Karten wie un-, ver-, be-, spiel, fahr, glück, -er, -in, -lich, -ung. Ein Kind zieht aus jeder Kiste eine Karte und baut ein Wort. Die Klasse entscheidet: Gibt es das Wort wirklich? „Unglücklich“ ja, „Befahrlich“ nein. Echte Wörter kommen an die Tafel, mit dem Stamm in Rot.',
      note: {
        mistake: 'Die Kinder halten eine Nachsilbe für den Stamm, etwa „lich“ in „unehrlich“. Erfundene Wörter halten sie für echt, weil sie gut klingen. Wörter mit -ung oder -er schreiben sie klein, weil der Stamm aus einem Verb kommt.',
        words: 'Frag: „Welcher Teil sagt, worum es geht? Das ist der Stamm.“ Sag: „Die Bausteine davor und dahinter verändern die Bedeutung.“ Bei der Nachsilbe: „-ung, -heit, -keit, -er, -in machen ein Nomen. Schreib es groß.“ Schreibt ein Kind den Stamm allein klein oder groß (fahr oder Fahr), ist beides richtig.',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder den Stamm von vier Wörtern, deren Bausteine schon getrennt sind (Mit|spiel|er), kreisen echte Wörter ein und bilden Wörter mit „ver-“. Auf dem Blatt für alle finden sie den Stamm im ganzen Wort (Freiheit, Erfahrung, Verkäuferin) und zerlegen „Unaufmerksamkeit“. Auf dem schwereren bauen sie Wörter aus Bausteinen mit Großschreibung (Lehrerin, Besucher) und bilden vier Wörter zum Stamm „spiel“.',
      },
    },
    // ---------------------------------------------------------------- Klasse 3: de3-wortarten-genauer
    '1:verb-tense#gestern-oder-jetzt': {
      title: 'Gestern oder jetzt? Die passende Verbform',
      objective: 'Die Kinder erkennen an der Zeitangabe (gestern, vorgestern, letzte Woche / jetzt, gerade, im Moment), ob etwas schon vorbei ist oder gerade geschieht, und wählen die passende Verbform im Präsens oder Präteritum, die auch zur Person passt.',
      routine: 'Zeitstrahl auf dem Boden: Ein Seil liegt quer durch den Raum, links liegt die Karte „gestern“, in der Mitte „jetzt“. Du rufst einen Satz: „Gerade … ich.“ Ein Kind stellt sich zu „jetzt“ und sagt: „Gerade springe ich.“ Bei „Gestern …“ geht es nach links: „Gestern sprang ich.“ Die Klasse prüft, ob die Form passt.',
      note: {
        mistake: 'Die Kinder achten auf die Zeit, aber nicht auf die Person, und wählen „kaufte“ zu „wir“. Andere lesen die Zeitangabe nicht und wählen die Form, die am bekanntesten klingt. Bei unregelmäßigen Verben bilden sie „lesete“ oder „fahrte“.',
        words: 'Frag: „Woran erkennst du, wann es passiert? Unterstreiche die Zeitangabe.“ Frag dann: „Wer macht es? Passt die Endung zu ich, er oder wir?“ Sag: „Manche Verben ändern in der Vergangenheit ihren Selbstlaut: lesen, las; fahren, fuhr.“',
        watch: 'Auf dem leichteren Blatt wählen die Kinder fünf Verbformen, entscheiden bei drei Sätzen „schon vorbei“ oder „gerade jetzt“ und schreiben einen Satz über gestern. Auf dem Blatt für alle kommen unregelmäßige Formen dazu (liefen, sangen), und sie schreiben die Form von gestern zu lese, baue und fahre. Auf dem schwereren wählen sie sechs Formen, setzen zwei Sätze in die Vergangenheit und erzählen vom Wochenende. Die falschen Formen gehören zur anderen Zeit oder zu einer anderen Person.',
      },
    },
    '3:parts-of-speech#quatschwoerter': {
      title: 'Quatschwörter: Welche Wortart ist das?',
      objective: 'Die Kinder bestimmen die Wortart von Quatschwörtern nur an ihren Signalen im Satz: Artikel und großer Anfangsbuchstabe zeigen ein Nomen, die Personalendung ein Verb, die Vergleichsform oder die Stellung zwischen Artikel und Nomen ein Adjektiv.',
      routine: 'Grompf-Spiel: Du schreibst an die Tafel: „Der Grompf schläft.“ „Wir grompfen im Hof.“ „Ben ist grompfer als ich.“ Niemand weiß, was ein Grompf ist, und trotzdem wissen die Kinder, welche Wortart es ist. Sie unterstreichen das Signal in Farbe: den Artikel, die Endung -en nach „wir“, „-er als“. Danach erfindet jedes Kind ein Quatschwort und benutzt es in drei Wortarten.',
      note: {
        mistake: 'Die Kinder suchen eine Bedeutung und raten, statt auf die Form zu achten. Ein Wort mit großem Anfangsbuchstaben am Satzanfang halten sie immer für ein Nomen. Adjektive vor einem Nomen erkennen sie schwer, weil keine Vergleichsform da ist.',
        words: 'Sag: „Das Wort hat keine Bedeutung. Du musst auf die Form schauen.“ Frag: „Steht ein Artikel davor? Passt die Endung zu einer Person? Steht -er als oder am -sten?“ Bei „einen fnorken Ball“: „Was steht zwischen Artikel und Nomen?“',
        watch: 'Auf dem leichteren Blatt bestimmen die Kinder in fünf Sätzen mit „Grompf“ die Wortart, kreuzen an, woran sie Adjektiv und Nomen erkennen, und erfinden ein eigenes Quatschwort. Auf dem Blatt für alle sind es sechs Sätze mit „flumpf“ und „mipp“, und sie schreiben „drulm“ einmal als Nomen und einmal als Verb. Auf dem schwereren machen sie aus „knimm“ drei Wortarten, bestimmen sechs Sätze und erklären einem Kind, woran man ein Verb erkennt.',
      },
    },
    '3:endings-that-agree#artikelwoerter': {
      title: 'Endungen, die zusammenpassen: Verben und Artikelwörter',
      objective: 'Die Kinder schreiben Verbendungen, die zur Person passen (ich spiele, du spielst, er spielt, wir spielen, ihr spielt), und wählen Artikelwörter, die zum Nomen passen (mein Ball, meine Mütze, dieses Fahrrad, kein Stift).',
      routine: 'Endungs-Klatschen: Ihr konjugiert „hüpfen“ im Stehen. Bei „ich hüpfe“ hüpft ein Kind, bei „wir hüpfen“ hüpfen alle, bei „ihr hüpft“ zeigst du auf eine Gruppe. Die Klasse ruft die Endung: e, st, t, en. Danach legst du Gegenstände auf den Tisch (einen Ball, eine Mütze, ein Heft) und die Kinder sagen: „Das ist mein Ball, meine Mütze, mein Heft.“',
      note: {
        mistake: 'Die Kinder hängen an jedes Verb -en, weil der Infinitiv so endet: „Lena springen“. Bei „ihr“ schreiben sie -en wie bei „wir“. Bei Artikelwörtern wählen sie die Form ohne Endung für jedes Nomen: „mein Tasche“.',
        words: 'Frag: „Wer macht es? Eine Person oder mehrere? Ich, du, er, wir oder ihr?“ Sag: „Bei Artikelwörtern frag zuerst: der, die oder das? Die Tasche, also meine Tasche.“ Lass Sätze laut sprechen: Das Ohr hört falsche Endungen oft.',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder fünf Verbendungen in Sätze (Die Kinder hol-en, Opa schreib-t), wählen drei Artikelwörter und schreiben einen Satz mit „wir“ und einen mit „ich“. Auf dem Blatt für alle kommt „ihr“ dazu, vier Artikelwörter und Sätze mit „du“ und „ihr“. Auf dem schwereren schreiben sie alle Endungen von „hüpfen“, wählen drei Artikelwörter und verbessern „Lena spielen im Garten.“',
      },
    },
    // ---------------------------------------------------------------- Klasse 3: de3-saetze-untersuchen
    '2:sentence-types#satzarten-und-wirkung': {
      title: 'Satzarten und ihre Wirkung',
      objective: 'Die Kinder unterscheiden Aussagesatz, Fragesatz, Ausrufesatz und Aufforderungssatz an Satzzeichen, Wortstellung und Absicht. Sie setzen das passende Satzzeichen, sagen, was ein Satz will, und machen aus einem Aussagesatz eine Frage und eine Aufforderung.',
      routine: 'Ein Satz, vier Stimmen: Du sagst „Du räumst dein Pult auf“ viermal: als Aussage, als Frage mit Stimme nach oben, als Aufforderung mit strengem Blick und als Ausruf voller Staunen. Die Kinder halten jedes Mal eine Karte hoch: Punkt, Fragezeichen oder Ausrufezeichen. Danach spricht ein Kind einen Satz, und die Klasse sagt, was der Satz will.',
      note: {
        mistake: 'Die Kinder setzen bei jedem Satz mit Gefühl ein Ausrufezeichen und verwechseln Ausrufesatz und Aufforderungssatz: „Gib mir den Ball!“ halten sie für einen Ausruf. Fragesätze mit Fragewort erkennen sie, Fragen ohne Fragewort („Spielst du mit mir?“) übersehen sie.',
        words: 'Frag: „Was will der Satz? Etwas erzählen, etwas wissen, ein Gefühl zeigen oder jemanden zu etwas bringen?“ Sag: „Wo steht das Verb? Am Anfang oft bei einer Frage oder einer Aufforderung.“ Sprich jeden Satz mit passender Betonung vor: Die Stimme verrät die Satzart.',
        watch: 'Auf dem leichteren Blatt setzen die Kinder bei fünf Sätzen Punkt, Fragezeichen oder Ausrufezeichen, bestimmen drei Satzarten und schreiben eine Frage an ihr Partnerkind. Auf dem Blatt für alle bestimmen sie fünf Satzarten, auch den Aufforderungssatz, und sagen, was „Spielst du heute mit mir?“ will. Auf dem schwereren machen sie aus „Du liest mir die Geschichte vor.“ eine Frage und eine Aufforderung und schreiben einen Ausrufesatz, der ein Gefühl zeigt.',
      },
    },
    '3:endings-that-agree#auf-den-satz-achten': {
      title: 'Auf den Satz achten: Endungen, die zusammenpassen',
      objective: 'Die Kinder prüfen in Sätzen, ob die Verbendung zum Subjekt passt (Lena spielt, die Kinder spielen, ihr spielt) und ob das Artikelwort zum Nomen passt. Sie finden falsche Endungen in einem Satz und verbessern sie.',
      routine: 'Satzpolizei: Du schreibst drei Sätze an die Tafel, in jedem ist eine Endung falsch: „Lena spielen im Garten.“ „Wir trinkt Tee.“ „Mein Tasche ist neu.“ Die Kinder lesen jeden Satz laut. Wer einen Fehler hört, ruft „Stopp!“, zeigt die Stelle und sagt, wer oder was im Satz handelt. Dann verbessert ein Kind den Satz mit Kreide in einer anderen Farbe.',
      note: {
        mistake: 'Die Kinder schauen auf das Wort direkt vor dem Verb statt auf das Subjekt. Bei „Die Kinder“ schreiben sie -t, weil „die“ nach einer Person klingt. Bei „ihr“ schreiben sie -en wie bei „wir“. Sätze, die gesprochen richtig klingen, prüfen sie nicht mehr.',
        words: 'Frag: „Wer oder was macht etwas in diesem Satz? Ist es eine Person oder sind es mehrere?“ Sag: „Das Verb richtet sich nach dem Subjekt.“ Bei Artikelwörtern: „Frag zuerst: der, die oder das?“',
        watch: 'Auf dem leichteren Blatt schreiben die Kinder fünf Verbendungen in Sätze, wählen drei Artikelwörter und schreiben Sätze mit „wir“ und „ich“. Auf dem Blatt für alle kommt „ihr“ dazu und Sätze mit „du“ und „ihr“. Auf dem schwereren schreiben sie alle Endungen von „hüpfen“ und verbessern „Lena spielen im Garten.“ Lass nach der Stunde in eigenen Texten nach einem solchen Fehler suchen.',
      },
    },
    // ---------------------------------------------------------------- Klasse 3: de3-erzaehlung-schreiben
    '3:collect-ideas-before-writing#wortspeicher-und-cluster': {
      title: 'Wortspeicher und Cluster: Ideen sammeln',
      objective: 'Die Kinder sammeln Ideen und Wörter, bevor sie schreiben: Im Cluster steht das Reizwort in der Mitte, im Wortspeicher ordnen sie Wörter nach Orten, Gefühlen, spannenden Verben und Satzanfängen. Sie lernen, wann ein Cluster, ein Wortspeicher, ein Schreibplan oder eine Checkliste hilft.',
      routine: 'Klassen-Cluster: In die Mitte eines großen Papiers schreibst du das Reizwort „Gewitter“. Die Kinder rufen, was ihnen einfällt, und du schreibst jedes Wort mit einem Strich zur Mitte: Blitz, Donner, Angst, Zelt. Dann ordnet ihr die Wörter in vier Kästen: Orte, Gefühle, Verben, Satzanfänge. Das Plakat bleibt als Wortspeicher hängen und wird ergänzt.',
      note: {
        mistake: 'Die Kinder schreiben im Cluster ganze Sätze statt Wörter. Beim Ordnen halten sie Gefühlswörter für Verben, weil man sie fühlt, oder ordnen „Auf einmal“ als Ort ein. Wörter, die nicht zum Reizwort gehören, lassen sie im Cluster stehen.',
        words: 'Sag: „Im Cluster schreibst du nur Wörter, so schnell, wie sie dir einfallen.“ Frag beim Ordnen: „Ist das ein Ort, ein Gefühl, etwas, das man tut, oder ein Satzanfang?“ Zum Werkzeug: „Was brauchst du jetzt: Ideen, Wörter, eine Reihenfolge oder eine Prüfung?“',
        watch: 'Auf dem leichteren Blatt kreisen die Kinder in zwei Clustern (Ritterburg, Meer) das Wort ein, das nicht passt, ordnen vier Wörter in den Wortspeicher und machen einen Cluster zum Reizwort „Zoo“. Auf dem Blatt für alle ordnen sie fünf Wörter, wählen das passende Werkzeug und sammeln spannende Wörter zum Thema „Winter“. Auf dem schwereren legen sie einen Wortspeicher zum Zoo an und schreiben den ersten Satz ihrer Geschichte damit.',
      },
    },
    '3:check-my-handwriting#handschrift-check': {
      title: 'Handschrift-Check vor der Reinschrift',
      objective: 'Die Kinder prüfen Schriftproben auf Größe, Lage, Abstände und Linie, wählen die passende Schrift und das passende Schreibgerät und prüfen vor der Reinschrift ihrer Erzählung die eigene Schrift an denselben vier Punkten.',
      routine: 'Schriftprobe unter der Lupe: Jedes Kind schreibt den Satz „Der Hund spielt im Garten.“ auf einen Streifen. Die Streifen werden gemischt, jedes Kind bekommt einen fremden. Mit einer Lupe aus Pappe prüft es die vier Punkte: Sind die Buchstaben gleich groß? Neigen sie sich gleich? Sind Abstände zwischen den Wörtern? Stehen sie auf der Linie? Es klebt einen grünen Punkt zu dem, was gut ist.',
      note: {
        mistake: 'Die Kinder sehen, dass eine Schrift unordentlich ist, können aber nicht sagen, was genau. Lage und Abstand verwechseln sie. Bei der eigenen Schrift sind sie zu streng oder sehen keinen Fehler.',
        words: 'Sag: „Jede Probe hat genau einen Fehler. Zeig ihn mit dem Finger.“ Frag: „Welcher der vier Punkte stimmt nicht?“ Bei der eigenen Schrift: „Welchen Punkt willst du in deiner Reinschrift besonders üben?“',
        watch: 'Auf dem leichteren Blatt prüfen die Kinder vier Sätze zur Schreibhaltung, wählen ein Schreibgerät für einen Entwurf und eine Reinschrift und schreiben einen Satz in ihrer schönsten Schrift. Auf dem Blatt für alle finden sie den Fehler in zwei Schriftproben und wählen Druckschrift oder Schreibschrift. Auf dem schwereren schreiben sie einen Satz ab, prüfen sich an den vier Punkten und kreisen einen Punkt ein, den sie noch üben wollen. Nimm diesen Punkt in die Reinschrift der Erzählung mit.',
      },
    },
    // ---------------------------------------------------------------- Klasse 3: de3-berichten-und-beschreiben
    '3:story-report-opinion#erzaehlung-bericht-meinung': {
      title: 'Erzählung, Bericht oder Meinungstext?',
      objective: 'Die Kinder unterscheiden drei Textsorten: Eine Erzählung ist spannend und erzählt Gefühle, ein Bericht informiert sachlich über wann, wo, wer und was, ein Meinungstext sagt, was jemand denkt, und begründet es. Sie schreiben selbst einen Bericht-Satz und einen Meinungs-Satz.',
      routine: 'Ein Ereignis, drei Texte: Am Morgen ist ein Ast im Schulhof heruntergefallen. Du liest drei kurze Texte dazu vor: einen spannend erzählt („Plötzlich krachte es …“), einen sachlich („Am Freitag um 10 Uhr fiel …“) und einen mit Meinung („Ich finde, der Baum sollte …, weil …“). Die Kinder stellen sich zu drei Schildern: Erzählung, Bericht, Meinung, und begründen.',
      note: {
        mistake: 'Die Kinder halten jeden Text über ein echtes Ereignis für einen Bericht, auch wenn er spannend erzählt ist. Meinungstexte erkennen sie nur an „Ich finde“ und übersehen „Meiner Meinung nach“ oder „Deshalb sollten wir“. Beim Bericht-Satz schreiben sie „Es war toll“.',
        words: 'Frag: „Will der Text mich unterhalten, informieren oder überzeugen?“ Sag: „Ein Bericht beantwortet wann, wo, wer, was, ohne Gefühle.“ Beim Meinungs-Satz: „Ich finde …, weil …“',
        watch: 'Auf dem leichteren Blatt bestimmen die Kinder drei Texte, ordnen Merkmale zu und schreiben den ersten Satz eines Berichts über ihren Schultag. Auf dem Blatt für alle sind es vier Texte und Merkmale wie „Der Text endet mit Deshalb sollten wir …“. Auf dem schwereren schreiben sie zu „Am Freitag hat die Klasse 3b einen Baum gepflanzt.“ einen Bericht-Satz, einen Meinungs-Satz und den Anfang einer Geschichte. Lies die Texte gemeinsam laut, bevor die Kinder ankreuzen.',
      },
    },
    '3:write-a-letter-or-invitation#bittbrief': {
      title: 'Ein Bittbrief an die Schulleitung',
      objective: 'Die Kinder lernen den Aufbau eines Bittbriefes (Anrede, Bitte, Begründung, Gruß) und die höfliche Sie-Form gegenüber Erwachsenen, die sie nicht duzen. Sie schreiben einen eigenen Bittbrief mit einer echten Bitte der Klasse.',
      routine: 'Eine echte Bitte: Die Klasse sammelt, was sie sich in der Schule wünscht: eine Leseecke, einen Schulgarten, einen Ausflug. Ihr wählt eine Bitte. Du zeigst zwei Briefanfänge an die Schulleitung: „Hey Herr Yilmaz!“ und „Sehr geehrter Herr Yilmaz,“. Welcher passt, und warum? Gemeinsam sammelt ihr Gründe, die die Schulleitung überzeugen könnten.',
      note: {
        mistake: 'Die Kinder schreiben die Bitte ohne Begründung oder mischen „du“ und „Sie“. Den Gruß schreiben sie wie unter Freunden. Bitte und Begründung verwechseln sie, wenn die Bitte als Frage formuliert ist („Dürfen wir bitte …?“).',
        words: 'Frag: „Was möchtest du? Und warum sollte die Schulleitung ja sagen?“ Sag: „In einem Brief an Erwachsene, die du siezt, schreibst du Sie und Ihnen, mit großem Anfangsbuchstaben.“ Zur Begründung: „Mit weil oder denn wird sie stark.“',
        watch: 'Auf dem leichteren Blatt ordnen die Kinder die vier Teile eines Briefes um einen Schulgarten, wählen die passende Anrede für Herrn Yilmaz und Frau Becker und schreiben, worum sie bitten möchten. Auf dem Blatt für alle unterscheiden sie Bitte und Begründung, wählen den Gruß und schreiben einen ganzen Bittbrief. Auf dem schwereren benennen sie die vier Teile und schreiben einen Brief in der Sie-Form mit mindestens einer Begründung. Wenn die Bitte echt ist, schick den besten Brief mit der Klasse ab.',
      },
    },
    '3:check-my-handwriting#welche-schrift-passt': {
      title: 'Welche Schrift passt? Schrift und Schreibgerät wählen',
      objective: 'Die Kinder wählen für einen Zweck die passende Schrift (Großbuchstaben in Blockschrift, Druckschrift, verbundene Schreibschrift) und das passende Schreibgerät. Sie prüfen Schriftproben auf Größe, Lage, Abstand und Linie, damit ihre Texte für andere gut lesbar sind.',
      routine: 'Schrift für Leser: Du zeigst drei Dinge: ein Plakat für das Schulfest, eine beschriftete Skizze von einem Käfer und eine Seite aus einem Schreibheft. Die Kinder sagen, welche Schrift jeweils passt und warum: Großbuchstaben, damit man das Plakat von weitem liest, Druckschrift für die Beschriftung, verbundene Schrift im Heft. Danach wählen sie ein Schreibgerät für jedes.',
      note: {
        mistake: 'Die Kinder nehmen für alles ihre Lieblingsschrift oder Großbuchstaben, weil sie „schön deutlich“ sind. Beim Schreibgerät nehmen sie auch für einen Entwurf den Füller, obwohl sie dort noch verbessern wollen. Die Fehler in den Proben finden sie nur, wenn sie groß sind.',
        words: 'Frag: „Wer liest das? Aus welcher Entfernung? Wie schnell muss es gehen?“ Sag: „Die Schrift richtet sich nach dem Leser.“ Bei den Proben: „Jede hat genau einen Fehler. Welcher der vier Punkte ist es?“',
        watch: 'Auf dem Blatt für alle finden die Kinder den Fehler in zwei Schriftproben und wählen Druckschrift für eine Beschriftung und Schreibschrift im Schreibheft. Auf dem schwereren bestimmen sie zwei Fehler, wählen Schrift und Schreibgerät (Buntstift zum Ausmalen) und schreiben einen Satz ab, den sie selbst prüfen. Das leichtere fragt nach guter Schreibhaltung und dem Gerät für Entwurf und Reinschrift. Lass die Kinder für ihren nächsten Bericht bewusst eine Schrift wählen.',
      },
    },
    // ---------------------------------------------------------------- Klasse 3: de3-sachtexte-und-lesestrategien
    '3:choose-a-reading-strategy#wo-hakt-es': {
      title: 'Lesestrategien im Sachtext: Wo hakt es?',
      objective: 'Die Kinder erkennen beim Lesen von Sachtexten, warum eine Stelle schwer ist (ein Fachwort, ein Dialektwort, ein sehr langer Satz), und wählen die passende Strategie: Überschrift und Bilder ansehen, nachschlagen, nachfragen oder den Satz langsam noch einmal lesen.',
      routine: 'Strategie-Fächer: Jedes Kind bastelt einen Fächer aus vier Streifen: nachschlagen, langsam noch einmal lesen, Überschrift und Bilder ansehen, nachfragen. Du liest einen kurzen Sachtext über die Kröte vor. Bei jeder schweren Stelle hältst du an; die Kinder zeigen den Streifen, der hilft, und eines probiert die Strategie sofort aus, etwa mit dem Kinderlexikon bei „Amphibie“.',
      note: {
        mistake: 'Die Kinder lesen über schwierige Stellen hinweg und merken nicht, dass sie den Sachtext nicht verstanden haben. Sie schlagen jeden langen Satz im Wörterbuch nach, statt ihn in Stücken zu lesen. Fachwörter halten sie für Dialekt, weil sie fremd klingen.',
        words: 'Frag nach jedem Absatz: „Kannst du in eigenen Worten sagen, was da steht?“ Sag: „Ein Fachwort gehört zum Thema, ein Dialektwort zu einer Gegend.“ Bei einem langen Satz: „Lies bis zum Komma. Was weißt du jetzt? Lies weiter.“',
        watch: 'Auf dem leichteren Blatt wählen die Kinder für drei Stellen eine Strategie (bei „Kokon“ nachschlagen) und begründen ihre Lieblingsstrategie. Auf dem Blatt für alle benennen sie, was an drei Sätzen schwer ist, und klären „Amphibie“. Auf dem schwereren unterscheiden sie vier Wörter als Fachwort oder Dialektwort, lesen einen langen Satz über den Bauernhof und beantworten eine Frage dazu. Leg ein Kinderlexikon und ein Wörterbuch bereit.',
      },
    },
    '3:check-statements-against-text#lesedetektiv': {
      title: 'Lesedetektiv: Stimmt das?',
      objective: 'Die Kinder prüfen Aussagen an einem Sachtext: Stimmt die Aussage, widerspricht ihr der Text, oder steht davon nichts im Text? Sie belegen ihre Antwort mit der Satznummer und schließen auf dem schwereren Blatt auf etwas, das nicht wörtlich dasteht.',
      routine: 'Beweis-Zettel: Du hängst einen kurzen Text über den Igel mit nummerierten Sätzen auf. Dann liest du Aussagen vor: „Igel fressen Käfer.“ „Igel können fliegen.“ „Igel mögen Musik.“ Die Kinder halten grün (stimmt), rot (stimmt nicht) oder gelb (steht nicht im Text) hoch. Bei grün und rot muss ein Kind die Satznummer als Beweis nennen.',
      note: {
        mistake: 'Die Kinder antworten aus ihrem Wissen statt aus dem Text: Eine Aussage, die sie selbst für richtig halten, kreuzen sie als „stimmt“ an, obwohl der Text nichts dazu sagt. Sie geben eine Satznummer an, in der nur ein gleiches Wort steht, nicht die Aussage. Beim Erschließen wählen sie eine Antwort, die stimmt, aber nicht die Frage beantwortet.',
        words: 'Sag: „Ein Detektiv glaubt nur, was er beweisen kann. Der Beweis steht im Text.“ Frag: „In welchem Satz steht das? Zeig ihn.“ Beim Erschließen: „Es steht nicht wörtlich da. Welcher Satz gibt dir den Hinweis?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder fünf Sätze über das Eichhörnchen, entscheiden bei vier Aussagen stimmt oder stimmt nicht und schreiben eine Frage zum Text. Auf dem Blatt für alle kommt beim Text über den Biber „steht nicht im Text“ dazu, und sie schreiben die Satznummer zu zwei Aussagen. Auf dem schwereren erschließen sie, warum die Burg ein sicheres Versteck ist, und nennen den Satz mit dem Hinweis. Die kleinen Zahlen vor den Sätzen sind die Satznummern.',
      },
    },
    '3:reflect-on-learning#lernweg-dokumentieren': {
      title: 'Meinen Lernweg aufschreiben',
      objective: 'Die Kinder beschreiben ihren eigenen Lernweg: was sie lernen wollten, wie sie geübt haben, was geholfen hat und was sie noch üben. Sie unterscheiden, was beim Lernen hilft und was nicht, und sprechen im Lerngespräch darüber.',
      routine: 'Lernweg aus Fußspuren: Du legst fünf Papier-Fußspuren auf den Boden: Ich wollte lernen, So habe ich geübt, Das war schwer, Das hat geholfen, Das übe ich noch. Du gehst den Weg einmal vor und erzählst von etwas, das du gelernt hast. Dann geht ein Kind den Weg mit seinem Beispiel aus dem Lesen von Sachtexten, etwa Schlüsselwörter markieren.',
      note: {
        mistake: 'Die Kinder schreiben „Ich habe geübt“ ohne zu sagen wie, oder nennen nur, was sie schon können. Was nicht hilft, kreuzen sie als hilfreich an, wenn es bequem ist. Ihr Lernziel ist zu groß („alles besser lesen“).',
        words: 'Frag: „Wie genau hast du geübt? Mit wem? Wie oft?“ Sag: „Ein Lernweg hat auch schwere Stellen. Die gehören dazu.“ Zum Ziel: „Was willst du in den nächsten zwei Wochen üben? Mach es so klein, dass du es schaffst.“',
        watch: 'Für Klasse 3 ist das schwerere Blatt der Kern: Die Kinder schreiben ihren Lernweg zu vier Satzanfängen, prüfen vier Sätze zu „hilft beim Lernen“ und schreiben, was sie jetzt besser können als am Anfang des Schuljahres. Das leichtere Blatt hat eine Selbsteinschätzung mit drei Gesichtern, das Blatt für alle Sätze zum Lerngespräch. Jede ehrliche Antwort zählt. Sprich den Lernweg im Einzelgespräch durch.',
      },
    },
    // ---------------------------------------------------------------- Klasse 3: de3-gedichte-vorlesen-theater
    '3:perform-a-play#rollenbiografie-und-geraeusche': {
      title: 'Theater: Rollenbiografie und Geräusche',
      objective: 'Die Kinder bereiten ein Theaterspiel vor: Sie lesen eine Rollenbiografie (wer die Figur ist, was sie will, wovor sie Angst hat), überlegen, wie die Figur spricht und sich bewegt, und machen mit Alltagsdingen Geräusche, die eine Stimmung hörbar machen.',
      routine: 'Geräusche-Werkstatt: Auf dem Tisch liegen ein Backblech, Reis, zwei Becher, ein dünnes Blech und ein Säckchen mit Speisestärke. Die Kinder schließen die Augen, ein Kind macht ein Geräusch: Reis rieselt auf das Blech. Was ist das? Regen. Zwei Becher klopfen abwechselnd: Pferde. Danach vertonen Gruppen eine kurze Szene: „Der Dieb schleicht in das alte Schloss.“',
      note: {
        mistake: 'Die Kinder wählen Geräusche, die Spaß machen, aber nicht zur Stimmung passen. In der Rollenbiografie überlesen sie Wunsch und Angst und beschreiben nur das Aussehen. Bei der eigenen Rollenbiografie fehlt der Wunsch oder die Angst.',
        words: 'Frag: „Wie soll die Szene klingen: spannend, fröhlich, unheimlich?“ Zur Rolle: „Was wünscht sich die Figur? Wovor hat sie Angst? Wie spricht sie dann?“ Sag: „Eine Rollenbiografie hilft dir, die Figur von innen zu spielen.“',
        watch: 'Auf dem leichteren Blatt ordnen die Kinder drei Geräusche ihrem Gegenstand zu (Becher klopfen: Pferdegetrappel), wählen Geräusche für eine spannende Szene und überlegen ein eigenes Geräusch. Auf dem Blatt für alle lesen sie die Rollenbiografie der kleinen Hexe Fritzi und schreiben, wie sie sich bewegt und spricht. Auf dem schwereren lesen sie Lottes Rollenbiografie und schreiben eine für eine eigene Figur mit Name, Alter, Wunsch und Angst. Probiert die Geräusche wirklich aus.',
      },
    },
    // ---------------------------------------------------------------- Klasse 1: de1-kleine-detektive (Denken)
    '1:picture-sudoku#teach-picture-sudoku': {
      title: 'Bilder-Sudoku',
      objective: 'Die Kinder füllen ein Bilder-Sudoku mit vier mal vier Feldern: In jeder Reihe, jeder Spalte und jeder Box mit vier Feldern kommt jedes der vier Bilder genau einmal vor. Sie suchen das Feld, in das nur noch ein Bild passt, und prüfen Reihe für Reihe.',
      routine: 'Sudoku auf dem Teppich: Mit Klebeband legst du ein großes Raster mit vier mal vier Feldern und vier Boxen auf den Boden. Auf einigen Feldern liegen schon Bildkarten (Apfel, Ball, Fisch, Stern). Ein Kind sucht ein Feld, in dem in Reihe, Spalte und Box nur noch ein Bild fehlt, legt es hin und erklärt: „In dieser Reihe fehlt nur noch der Ball.“ Die Klasse prüft.',
      note: {
        mistake: 'Die Kinder prüfen nur die Reihe und vergessen Spalte und Box. Sie raten in einem Feld, in das noch zwei Bilder passen, und merken den Fehler erst viel später. Manche malen ein Bild in ein Feld, das schon besetzt ist.',
        words: 'Sag: „Jedes Bild kommt in jeder Reihe, jeder Spalte und jeder Box einmal vor.“ Frag: „Wo fehlt nur noch ein Bild? Fang dort an.“ Beim Prüfen: „Fahr mit dem Finger die Reihe entlang. Ist jedes Bild einmal da?“ Lass mit Bleistift arbeiten.',
        watch: 'Alle drei Blätter haben dasselbe Raster mit vier Bildern. Auf dem leichteren sind schon zehn Felder besetzt, auf dem Blatt für alle acht, auf dem schwereren sechs; je weniger Bilder dastehen, desto mehr müssen die Kinder Reihe, Spalte und Box zusammen denken. Die Kinder malen das fehlende Bild oder schreiben seinen Namen. Achte darauf, wer mit dem leichtesten Feld anfängt und wer rät.',
      },
    },
    // ---------------------------------------------------------------- Vorschule: dek-sachbuch-und-medien
    'K:books-screens-sounds#meine-lieblingsmedien': {
      title: 'Meine Lieblingsmedien: Lesen, Hören, Bildschirm',
      objective: 'Die Kinder ordnen Medien danach, wie man sie nutzt: zum Anschauen und Vorlesen (Buch, Zeitschrift, Brief), zum Hören (Radio, Hörspiel, Kopfhörer) oder am Bildschirm (Fernseher, Tablet, Computer). Sie erzählen von ihrem Lieblingsmedium und davon, was sie gern ohne Bildschirm machen.',
      routine: 'Medien-Korb im Morgenkreis: In einem Korb liegen ein Bilderbuch, eine Kinderzeitschrift, ein Brief, Kopfhörer, eine Hörspiel-Box und ein ausgeschaltetes Tablet. Drei Reifen liegen in der Mitte, mit einem Auge, einem Ohr und einem Bildschirm gekennzeichnet. Jedes Kind nimmt ein Ding, legt es in den Reifen und erzählt: „Das habe ich zu Hause.“',
      note: {
        mistake: 'Die Kinder ordnen nach dem Gerät, nicht nach dem Gebrauch: Die Kopfhörer kommen zum Bildschirm, weil sie oft am Tablet hängen. Viele kreuzen ihr Lieblingsding an statt dessen, was das Bild zeigt. Manche sagen, Bildschirme seien schlecht, weil sie das von Erwachsenen hören.',
        words: 'Frag: „Was machst du damit? Schaust du ein Buch oder ein Heft an, hörst du zu, oder schaust du auf einen Bildschirm?“ Sag: „Kein Medium ist besser als ein anderes.“ Nenn jedes Bild, bevor die Kinder ankreuzen; sie müssen die Wörter darunter nicht lesen. Frag am Ende: „Was machst du gern ohne Bildschirm?“',
        watch: 'Das leichtere Blatt hat drei Bilder (Tablet, Kinderzeitschrift, Kopfhörer) und ein Feld, in das die Kinder ihr Lieblingsmedium malen. Das Blatt für alle hat vier Bilder, darunter Brief und Computer. Das schwerere hat sechs Bilder und ein Feld für etwas, das das Kind ohne Bildschirm gern macht. Die Kinder kreuzen nur an und malen; jedes gemalte Bild zählt, und das Kind erzählt dazu. Hör zu, wer schon von Büchern zu Hause erzählt.',
      },
    },
    // ---------------------------------------------------------------- Klasse 1: de1-lesen-ueben
    'K:spell-first-words#haeufige-woerter': {
      title: 'Häufige Wörter: und, ist, die …',
      objective: 'Die Kinder lernen Wörter, die in fast jedem Text vorkommen (und, ist, die, wir, auf, nicht), sicher zu erkennen und zu schreiben. Sie unterscheiden sie von ähnlich aussehenden Wörtern und setzen sie passend in Sätze ein.',
      routine: 'Wortwand-Jagd: An der Wand hängen große Karten mit „und“, „ist“, „die“, „wir“, „auf“. Du liest eine Seite aus einem Leseheft vor, und jedes Mal, wenn eines der Wörter kommt, steht die Gruppe auf, die das Wort auf ihrer Karte hat. Danach suchen die Kinder die Wörter im Leseheft und zählen: Wie oft steht „und“ auf einer Seite?',
      note: {
        mistake: 'Die Kinder verwechseln Wörter, die sich nur in einem Buchstaben unterscheiden: wir und wer, ist und isst, die und der, nicht und nichts. Beim Abschreiben lassen sie Buchstaben aus oder vertauschen sie. Beim Einsetzen wählen sie „ist“ auch nach „ich“ oder „du“.',
        words: 'Sag: „Schau jeden Buchstaben an, von links nach rechts.“ Frag: „Ist es dasselbe Wort? Fahr mit dem Finger unter jedem Buchstaben entlang.“ Beim Einsetzen: „Lies den ganzen Satz mit dem Wort. Klingt er richtig? Ich bin, du bist, er ist.“',
        watch: 'Auf dem leichteren Blatt finden die Kinder fünf Wörter unter ähnlichen wieder (wir, ist, die, auf, nicht) und schreiben vier Wörter ab. Auf dem Blatt für alle setzen sie in fünf Sätze das passende Wort ein (und, bist, auf, bin, sind) und schreiben einen Satz mit „und“ und „ist“. Das schwerere übt Merkwörter mit v (vor, von, Vater, Vogel, vielleicht) mit lesen, abdecken, schreiben, prüfen; gib es Kindern, die die häufigen Wörter schon sicher schreiben. Häng die Wörter als Wortwand auf.',
      },
    },
    // ---------------------------------------------------------------- Klasse 2: de2-wortarten-und-saetze
    '2:describe-precisely-with-adjectives#genauer-beschreiben': {
      title: 'Genauer beschreiben mit Adjektiven',
      objective: 'Die Kinder lesen Rätsel genau, in denen jedes Adjektiv zählt (Größe, Farbe, Form), und finden die beschriebene Form. Sie wählen das Adjektiv mit der richtigen Endung (ein blauer Hund, ein großes Buch, eine kleine Jacke) und lernen, dass genaue Adjektive mehr sagen als ungenaue.',
      routine: 'Fühlsack-Rätsel: Ein Kind greift in einen Stoffsack, fühlt einen Gegenstand und beschreibt ihn mit drei Adjektiven: „Er ist klein, rund und weich.“ Die Klasse rät. Dann sagt ein Kind ungenau: „Er ist schön.“ Kann man das raten? Ihr sammelt an der Tafel genaue Adjektive für Farbe, Form, Größe, Geschmack und Gefühl.',
      note: {
        mistake: 'Die Kinder lesen nur das erste oder das letzte Adjektiv und kreuzen eine Form an, die in einem Merkmal nicht passt. Bei den Endungen wählen sie immer dieselbe Form oder die, die sie zuletzt gelesen haben. Beim eigenen Rätsel nehmen sie Adjektive wie „toll“ oder „schön“.',
        words: 'Sag: „Jedes Adjektiv zählt. Prüf alle drei.“ Frag: „Welche Form ist groß? Welche davon ist grün? Welche davon ist viereckig?“ Bei der Endung: „Sag es laut: der Hund, ein blauer Hund. Das Buch, ein großes Buch.“',
        watch: 'Auf dem leichteren Blatt lösen die Kinder drei Rätsel mit drei Formen zur Wahl und beschreiben ihren Lieblingsgegenstand mit drei Adjektiven. Auf dem Blatt für alle lösen sie zwei Rätsel mit vier Formen, wählen drei Adjektivendungen und beschreiben ihr Pausenbrot. Auf dem schwereren entscheiden sie zusätzlich, welcher von zwei Sätzen genauer beschreibt („Der Ball ist rot und weich.“), und schreiben ein eigenes Rätsel, das genau ein Ding beschreibt.',
      },
    },
    '3:sentence-parts#satzglieder-umstellen': {
      title: 'Die Umstellprobe: Satzglieder finden',
      objective: 'Die Kinder stellen Sätze mit ausgeschnittenen Wörtern um und entdecken: Wörter, die beim Umstellen zusammenbleiben, sind ein Satzglied, und das Verb bleibt an der zweiten Stelle. Auf dem schwereren Blatt beginnen sie einen Satz mit der Antwort auf eine Frage.',
      routine: 'Satzmenschen: Vier Kinder halten Karten: „Die Katze“, „schläft“, „auf dem Sofa“, und ein Kind hält den Punkt. Die Klasse stellt die Kinder um: „Auf dem Sofa schläft die Katze.“ Das Kind mit „schläft“ bleibt immer an der zweiten Stelle. Dann zerschneidest du „auf dem Sofa“ in drei Wörter und zeigst: „Sofa auf schläft …“ geht nicht. Die drei bleiben zusammen.',
      note: {
        mistake: 'Die Kinder stellen einzelne Wörter um und zerreißen Satzglieder: „Dem Sofa schläft auf die Katze.“ Das Verb setzen sie an den Anfang oder ans Ende. Beim Aufschreiben lassen sie das Wort vom alten Satzanfang groß, auch wenn es jetzt in der Mitte steht („Am Himmel scheint Die Sonne.“), oder schreiben den neuen Satzanfang klein.',
        words: 'Sag: „Was beim Umstellen zusammenbleibt, kommt in einen Rahmen.“ Frag: „Klingt der Satz noch richtig? Sagt er noch dasselbe?“ Zum Verb: „Das Verb steht an zweiter Stelle. Zähl die Satzglieder, nicht die Wörter.“',
        watch: 'Auf dem leichteren Blatt sind die Satzglieder schon getrennt; die Kinder schneiden sie aus und legen vier Sätze anders, etwa „Am Himmel scheint die Sonne.“ Auf dem Blatt für alle schneiden sie einzelne Wörter aus, legen drei Sätze, schreiben zwei auf und rahmen die Satzglieder ein. Auf dem schwereren beginnen sie den Satz mit der Antwort auf eine Frage („Wann backt Oma?“: „Am Sonntag …“). Leg Scheren und Umschläge für die Wortkarten bereit.',
      },
    },
    // ---------------------------------------------------------------- Klasse 2: de2-richtig-schreiben
    '2:hear-r-after-vowel#r-nach-vokal': {
      title: 'Hörst du das r? -er oder -a am Ende',
      objective: 'Die Kinder lernen: Nach einem Vokal klingt das r oft wie ein a (Garten, Korb), und am Wortende klingt -er wie -a (Eimer, Fenster). Sie unterscheiden Wörter, die wirklich auf -a enden (Pizza, Sofa), von Wörtern mit -er, und vergessen das r in der Wortmitte nicht.',
      routine: 'Pilotsprache: Die Klasse spricht Wörter erst so, wie man sie im Alltag sagt, „Fensta“, „Gaaten“, und dann übertrieben deutlich wie ein Roboter: „Fens-ter“, „Gar-ten“. Bei jedem r, das man jetzt hört, klopfen die Kinder auf den Tisch. Dann legst du Bildkarten: Butter, Pizza, Hammer, Sofa. Die Kinder legen sie auf zwei Teller mit -er und -a.',
      note: {
        mistake: 'Die Kinder schreiben „Fensta“ und „Butta“, weil sie so sprechen. Umgekehrt schreiben sie „Sofer“ oder „Pizzer“, wenn sie die Regel übertragen. In der Wortmitte lassen sie das r weg: „Kez“ statt „Kerze“, „Gaten“ statt „Garten“.',
        words: 'Sag: „Sprich es in Pilotsprache: Fens-ter. Jetzt hörst du das r.“ Frag: „Ist das ein Wort, das immer mit -a endet, wie Pizza, Sofa, Lama, Panda?“ Bei der Wortmitte: „Sprich langsam: Ker-ze. Hörst du das r?“',
        watch: 'Auf dem leichteren Blatt sprechen die Kinder sechs Bildwörter und kreisen -er oder -a ein (Fenster, Pizza, Butter, Hammer, Sofa, Lama) und schreiben Wörter mit -er am Ende. Auf dem Blatt für alle sind es vier Bildwörter, dazu schreiben sie Birne, Stern und Kerze zu Bildern und einen Satz mit „Garten“. Auf dem schwereren schreiben sie vier Wörter mit r in der Mitte (Birne, Kerze, Korb, Garten) und sammeln eigene. Nenn die Bildwörter, wenn ein Bild unklar ist.',
      },
    },
    'K:spell-first-words#haeufige-woerter-klasse-2': {
      title: 'Häufige Wörter und Merkwörter sicher schreiben',
      objective: 'Die Kinder schreiben häufige Wörter sicher (und, ist, bist, bin, sind, auf) und üben häufige Merkwörter mit der Methode lesen, abdecken, schreiben, prüfen (vor, von, wieder, vielleicht, Vater, viel, Vogel).',
      routine: 'Lesen, abdecken, schreiben, prüfen: Du zeigst an der Tafel die vier Schritte als Bilder: Auge, Hand, Stift, Haken. Du schreibst „vielleicht“ an, die Kinder lesen es, du klappst die Tafel zu. Alle schreiben das Wort auf ein kleines Whiteboard. Du klappst auf, jedes Kind vergleicht Buchstabe für Buchstabe und setzt einen Haken oder verbessert.',
      note: {
        mistake: 'Die Kinder schreiben Merkwörter so, wie sie sie hören: „for“, „fiel“ statt „viel“, „wider“ statt „wieder“. Beim Prüfen schauen sie nur, ob das Wort ungefähr stimmt, und übersehen ein fehlendes l in „vielleicht“. Beim Einsetzen verwechseln sie „bin“, „bist“ und „ist“.',
        words: 'Sag: „Merkwörter kann man nicht hören. Man muss sie sich merken.“ Beim Prüfen: „Leg das Wort neben deins und vergleiche jeden Buchstaben.“ Frag: „Welche Stelle ist schwer? Male sie farbig an.“',
        watch: 'Für Klasse 2 sind das Blatt für alle und das schwerere der Kern. Auf dem Blatt für alle setzen die Kinder in fünf Sätze das passende Wort ein und schreiben einen Satz mit „und“ und „ist“. Auf dem schwereren kreisen sie die richtige Schreibung von vor, von, wieder und vielleicht ein, üben Vater, viel und Vogel mit dem Klappfeld und schreiben einen Satz. Das leichtere Blatt übt, gleiche Wörter zu finden. Zeig das Falten am Klappfeld einmal vor.',
      },
    },
    // ---------------------------------------------------------------- Klasse 3: de3-maerchen-fabeln-sagen
    '3:comics-and-picture-books#fabel-als-comic': {
      title: 'Eine Fabel als Comic erzählen',
      objective: 'Die Kinder lesen eine Fabel und erzählen sie als Comic: Bilder zeigen, was passiert, Sprechblasen, was die Figuren sagen, Denkblasen, was sie denken. Sie erkennen die Lehre der Fabel und überlegen, was ein Comic zeigt, was im Text nicht so genau steht.',
      routine: 'Fabel in vier Bildern: Du erzählst „Der Fuchs und der Rabe“ und spielst sie mit zwei Kindern nach: Der Rabe sitzt auf einem Stuhl mit einem Stück Papier-Käse im Schnabel, der Fuchs schmeichelt. Danach zeigst du einen kurzen Kindercomic unter der Kamera und benennst mit der Klasse: Bild, Sprechblase, Denkblase, Erzählkasten. Die Klasse überlegt, welche vier Augenblicke der Fabel in vier Bilder gehören.',
      note: {
        mistake: 'Die Kinder schreiben ganze Absätze in die Sprechblasen oder lassen sie leer. Sie zeichnen sehr genau und kommen nicht zu allen Bildern. Wer was sagt, verwechseln sie, wenn sie nicht zurück in den Text schauen. Die Lehre halten sie für einen Satz einer Figur.',
        words: 'Frag: „Was passiert in diesem Bild? Was sagt die Figur dabei?“ Sag: „In die Sprechblase kommt nur, was die Figur sagt, kurz.“ Strichfiguren reichen. Zur Lehre: „Was sollen wir aus der Geschichte lernen?“',
        watch: 'Auf dem leichteren Blatt lesen die Kinder „Der Fuchs und der Rabe“, wählen für zwei Bilder, was die Figur sagt, und zeichnen das letzte Bild mit Sprechblase. Auf dem Blatt für alle bestimmen sie bei drei Sätzen, wer sie sagt, überlegen, was der Comic besser zeigt als der Text, und zeichnen zwei Bilder. Auf dem schwereren lesen sie „Die Grille und die Ameise“, wählen die Lehre („Wer vorsorgt, hat in der Not genug.“), planen vier Bilder in einer Tabelle und zeichnen den Comic.',
      },
    },
    // ---------------------------------------------------------------- Klasse 3: de3-medien-und-quellen
    '2:read-a-kids-web-page': {
      title: 'Eine Kinder-Webseite lesen und sicher nutzen',
      objective: 'Die Kinder finden sich auf einer Kinderseite im Internet zurecht: Menü, Suchfeld, Link, Zurück-Pfeil, Bildunterschrift. Sie entnehmen dem Text Informationen und wissen, was sie tun, wenn ein Spiel oder eine Seite nach Namen und Adresse fragt.',
      routine: 'Seite am Bildschirm: Du öffnest eine echte Kinderseite, etwa ein Kinderlexikon, am Bildschirm. Die Kinder sagen dir, wohin du klicken sollst, um etwas über die Eule zu erfahren: erst das Menü, dann das Suchfeld. Dann zeigst du ein Feld „Gib deinen Namen und deine Adresse ein“. Was tun wir? Die Klasse sammelt die Regel: nichts eintragen und einen Erwachsenen fragen.',
      note: {
        mistake: 'Die Kinder verwechseln Link und Menü und klicken auf alles, was blinkt. Die Bildunterschrift lesen sie als Teil des Textes. Wenn ein Spiel nach Name und Adresse fragt, wollen sie die Felder ausfüllen, weil das Spiel freundlich fragt.',
        words: 'Frag: „Was passiert, wenn du hier klickst?“ Sag: „Deinen Namen, deine Adresse und Fotos gibst du nie ein, ohne einen Erwachsenen zu fragen.“ Beim Text: „Was hast du auf der Seite erfahren? Sag es in zwei Sätzen.“',
        watch: 'Für Klasse 3 ist das schwerere Blatt das Ziel: Die Kinder ordnen vier Teile der Eulen-Seite zu, entscheiden, was sie tun, wenn ein Spiel nach Namen und Adresse fragt, und schreiben zwei Sätze mit Informationen aus dem Text. Das Blatt für alle übt an der Igel-Seite Teile, zwei Fragen und ein Suchwort; das leichtere an der Eichhörnchen-Seite drei Teile. Die Adresse auf dem Blatt ist ausgedacht.',
      },
    },
    '3:search-words': {
      title: 'Kindersuchmaschine: Suchwörter und Treffer',
      objective: 'Die Kinder wählen treffende Suchwörter für eine Frage, lesen eine Trefferliste einer Kindersuchmaschine und unterscheiden den passenden Treffer von Werbung und von Treffern zu einer anderen Frage. Sie schreiben die Antwort in einem ganzen Satz.',
      routine: 'Suchwort-Probe: Du stellst eine Frage: „Was fressen Eichhörnchen?“ Die Kinder rufen Suchwörter, du schreibst sie an: „Wald“, „Eichhörnchen“, „Eichhörnchen Nahrung“. Dann gibst du sie nacheinander in eine Kindersuchmaschine am Bildschirm ein. Welche Suche bringt die besten Treffer? Bei einer Anzeige hältst du an: Woran erkennt man Werbung?',
      note: {
        mistake: 'Die Kinder geben die ganze Frage oder ein sehr allgemeines Wort ein (Wald, Insekten). In der Trefferliste wählen sie den ersten Treffer, auch wenn er Werbung ist oder eine andere Frage beantwortet. Treffer zum richtigen Tier halten sie für passend, auch wenn sie etwas anderes erklären.',
        words: 'Sag: „Gute Suchwörter nennen die Sache und das, was du wissen willst: Eichhörnchen Nahrung.“ Frag beim Treffer: „Beantwortet er genau meine Frage?“ Zur Werbung: „Steht da Anzeige? Will jemand etwas verkaufen?“',
        watch: 'Auf dem leichteren Blatt wählen die Kinder für zwei Fragen die besten Suchwörter, finden unter drei Treffern den passenden und schreiben eine eigene Frage mit Suchwörtern. Auf dem Blatt für alle kreisen sie Antwort und Werbung ein, wählen Suchwörter für zwei Fragen und schreiben die Antwort auf. Auf dem schwereren schreiben sie eigene Suchwörter und unterscheiden in der Trefferliste zum Igel Antwort, Werbung und einen Treffer zu einer anderen Frage.',
      },
    },
    '3:check-sources': {
      title: 'Quellen prüfen: Information, Werbung oder Meinung?',
      objective: 'Die Kinder unterscheiden Information (aus einem Sachbuch oder Lexikon), Werbung (will etwas verkaufen) und Meinung (sagt, was jemand mag oder denkt). Sie vergleichen zwei Quellen zum selben Thema und erklären, warum es hilft, in zwei Quellen nachzulesen.',
      routine: 'Drei Stapel: Du bringst einen Werbeprospekt, ein Sachbuch und einen Zettel mit einem Satz eines Kindes mit („Fahrradhelme sehen doof aus.“). Die Kinder sortieren weitere Sätze auf drei Stapel: Information, Werbung, Meinung. Gemeinsam sammelt ihr Merkmale von Werbung: Ausrufezeichen, „jetzt kaufen“, Preise, „der beste“. Dann fragst du: „Warum soll man einen Helm tragen? Wem glaubst du?“',
      note: {
        mistake: 'Die Kinder halten eine Meinung für Information, wenn sie ihnen gefällt oder wenn ein Erwachsener sie sagt. Werbung erkennen sie nur am Preis. Beim Vergleich zweier Quellen wählen sie einen Satz, der nur in einer steht, weil er ihnen bekannt vorkommt.',
        words: 'Frag: „Will der Text mir etwas erklären, mir etwas verkaufen oder mir sagen, was jemand denkt?“ Sag: „Eine Meinung darf jeder haben. Eine Information kann man nachprüfen.“ Beim Vergleich: „Zeig mir die Stelle in beiden Texten.“',
        watch: 'Auf dem leichteren Blatt bestimmen die Kinder sechs Sätze als Information, Werbung oder Meinung und schreiben, wem sie bei der Frage nach dem Fahrradhelm glauben und warum. Auf dem Blatt für alle vergleichen sie zwei Quellen zur Honigbiene, finden den Satz, der in beiden steht, und schreiben, was sie Neues erfahren haben. Auf dem schwereren ordnen sie drei Sätze „in beiden Quellen“, „nur im Sachbuch“ oder „nur im Kinderlexikon“ zu und begründen, warum man in zwei Quellen nachliest.',
      },
    },
    '3:media-and-what-they-are-for': {
      title: 'Medien als Werkzeug: Was nutze ich wofür?',
      objective: 'Die Kinder ordnen Geräte und Medien dem Zweck zu, für den sie sie brauchen (sprechen, suchen, lesen, ansehen), und unterscheiden Sendungen, die vor allem informieren, von Sendungen, die vor allem unterhalten. Sie schreiben, welches Medium sie wofür nutzen.',
      routine: 'Werkzeug-Tisch: Auf dem Tisch liegen ein Buch, ein Radio, ein Telefon, ein Tablet und eine Fernbedienung. Du nennst Aufgaben: „Mit Oma sprechen, die weit weg wohnt.“ „Eine Geschichte lesen, ganz ohne Strom.“ „Im Kinderlexikon im Internet suchen.“ Ein Kind holt das passende Werkzeug. Dann nennst du Sendungen: Kindernachrichten, Zeichentrickserie. Informieren oder unterhalten?',
      note: {
        mistake: 'Die Kinder wählen für alles das Tablet, weil man damit fast alles kann. Sendungen ordnen sie danach, ob sie ihnen gefallen: Was Spaß macht, unterhält, was langweilig ist, informiert. Dass eine Sendung beides will, verwirrt sie.',
        words: 'Frag: „Was willst du tun? Welches Gerät hilft genau dabei?“ Sag: „Viele Sendungen wollen beides. Wir fragen: Was will sie vor allem?“ Beim eigenen Medium: „Wofür nutzt du es? Zum Lernen, zum Mitteilen, zum Spielen?“',
        watch: 'Auf dem leichteren Blatt wählen die Kinder für zwei Aufgaben das Gerät, entscheiden bei drei Sendungen „informieren“ oder „unterhalten“ und schreiben, wofür sie ein Tablet oder einen Computer benutzen. Auf dem Blatt für alle sind es drei Aufgaben (auch Telefon und Buch ohne Strom) und vier Sendungen. Auf dem schwereren schreiben sie zu „um etwas zu lernen“ und „um jemandem etwas mitzuteilen“ ein Medium mit Grund und was sie gern ohne Bildschirm machen. Jede ehrliche Antwort zählt.',
      },
    },
    '3:sleep-screens-play': {
      title: 'Schlafen, Bildschirm und Bewegung',
      objective: 'Die Kinder schauen auf ihren eigenen Tag: Sie malen jede halbe Stunde an, zählen ihre Stunden Schlaf und ihre Minuten Bewegung und vergleichen mit dem, was Kinder in ihrem Alter brauchen: 9 bis 12 Stunden Schlaf und jeden Tag mindestens 60 Minuten Bewegung. Auf dem schwereren Blatt planen sie eine Änderung.',
      routine: 'Ein Tag als Uhrenband: An der Tafel hängt ein langer Papierstreifen mit 48 Kästchen, eines für jede halbe Stunde. Ihr malt gemeinsam den Tag eines erfundenen Kindes an: blau für Schlaf, grün für Bewegung, gelb für Bildschirm, weiß für alles andere. Dann zählt ihr: Wie viele Stunden Schlaf? Wie viele Minuten Bewegung, zusammen mit Pausen, Sport und Nachmittag?',
      note: {
        mistake: 'Die Kinder zählen Kästchen und vergessen, dass ein Kästchen eine halbe Stunde ist. Bei der Bewegung zählen sie nur den Sportunterricht und vergessen Pausen und Nachmittag. Manche schämen sich für viel Bildschirmzeit und malen ihren Tag so, wie er sein sollte.',
        words: 'Sag: „Zwei Kästchen sind eine Stunde.“ Frag: „Wann hast du dich heute bewegt? In der Pause, beim Sport, nach der Schule?“ Sag: „Hier gibt es keine falschen Antworten. Es ist dein Tag.“ Zur Änderung: „Was willst du ausprobieren? Mach es klein.“',
        watch: 'Auf dem leichteren Blatt malen die Kinder nur die halben Stunden an, in denen sie schlafen, und die, in denen sie sich viel bewegen. Auf dem Blatt für alle malen sie jede halbe Stunde in der Farbe der Legende an und zählen Stunden Schlaf und Minuten Bewegung. Auf dem schwereren schreiben sie dazu, was sie ändern wollen. Die Kästchen mit dem dicken Rand zeigen 9 bis 12 Stunden Schlaf. Die Kinder malen einen gewöhnlichen Schultag; sprich die Ergebnisse nicht vor der Klasse aus.',
      },
    },
    // ---------------------------------------------------------------- Klasse 3: de3-lernen-und-praesentieren
    '3:reflect-on-learning#lernberatung-klasse-3': {
      title: 'Lernberatung: Meine Lernlandkarte für Klasse 3',
      objective: 'Die Kinder schauen auf ihr Lernen in Deutsch zurück: Sie schätzen auf einer Lernlandkarte ehrlich ein, was sie sicher können, was ein bisschen und was sie noch üben, beschreiben ihren Lernweg und bereiten so ein Lernberatungsgespräch vor.',
      routine: 'Inselrundgang: Auf sechs Tischen liegen Hefte, Plakate und Blätter aus dem Schuljahr, je ein Tisch für eine Insel der Lernlandkarte: Gespräche, Wortarten und Sätze, Rechtschreiben und Wörterbuch, Erzählen und Berichten, Lesen, Vortragen und Theater. Die Kinder gehen herum, blättern in ihren eigenen Arbeiten und legen an jedem Tisch eine grüne, gelbe oder rote Karte mit ihrem Namen ab.',
      note: {
        mistake: 'Die Kinder malen alle Inseln grün, weil sie meinen, das werde erwartet, oder alle rot, weil ihnen einzelne Fehler im Kopf sind. Beim Lernweg schreiben sie nur „geübt“. Bei „hilft beim Lernen“ wählen sie, was bequem ist.',
        words: 'Sag: „Ehrlich ist richtig. Rot heißt nicht schlecht, sondern: Das übe ich noch.“ Frag: „Woran merkst du, dass du das sicher kannst? Zeig mir eine Arbeit.“ Im Gespräch: „Was hat dir geholfen? Was nimmst du dir als Nächstes vor?“',
        watch: 'Das erste Blatt übt das Sprechen über Lernen: auf dem leichteren eine Selbsteinschätzung mit Gesichtern, auf dem Blatt für alle Sätze zum Lerngespräch, auf dem schwereren der Lernweg zu vier Satzanfängen. Auf der Lernlandkarte malen die Kinder sechs Inseln grün, gelb oder rot und schreiben, worauf sie stolz sind (leichteres Blatt), zu Satzanfängen (Blatt für alle) und einen Tipp für die neue 3. Klasse (schwereres Blatt). Führ die Gespräche einzeln.',
      },
    },
    '3:feedback-on-a-talk#feedback-im-team': {
      title: 'Feedback im Team: erst Lob, dann Tipp',
      objective: 'Die Kinder geben einander nach einem Vortrag oder zu einem Text Rückmeldungen, die helfen: zuerst ein Lob mit Grund, dann ein freundlicher, genauer Tipp. Sie unterscheiden hilfreiche von verletzenden oder leeren Rückmeldungen und üben im Team, Feedback anzunehmen.',
      routine: 'Feedback-Runde im Team: Gruppen zu viert. Ein Kind stellt in einer Minute etwas vor, das es gut kann. Die anderen haben je eine Karte: Daumen für das Lob, Glühbirne für den Tipp, Ohr für eine Frage. Reihum gibt jedes Kind seine Rückmeldung mit Satzanfang: „Mir hat gefallen, dass …, weil …“, „Du könntest …“. Das vortragende Kind sagt danach nur: „Danke.“',
      note: {
        mistake: 'Die Kinder loben allgemein („gut gemacht“) oder geben Tipps, die nichts mit dem Vortrag zu tun haben, etwa über das Thema selbst. Im Team schonen sie Freunde und sind zu anderen streng. Wer Feedback bekommt, rechtfertigt sich sofort.',
        words: 'Sag: „Erst Lob, dann Tipp. Beides genau.“ Frag: „Was genau war gut? Was genau kann das Kind beim nächsten Mal besser machen?“ Zum Annehmen: „Hör zu, sag Danke und entscheide später, was du übernimmst.“',
        watch: 'Für Klasse 3 ist das schwerere Blatt das Ziel: Die Kinder wählen den hilfreichen Tipp für Lias Text, schreiben ihr ein Lob und einen Tipp, prüfen drei Rückmeldungen zu einem Vortrag und erzählen, welche Rückmeldung ihnen selbst geholfen hat. Auf dem Blatt für alle prüfen sie vier Rückmeldungen zu einem Vortrag über Bienen und wählen den Tipp für Lias Text; auf dem leichteren prüfen sie vier Rückmeldungen, wählen einen Tipp für Bens Text und schreiben ein Lob mit Grund. Halte die Regel „Lob – Tipp“ an der Tafel fest.',
      },
    },
    '2:present-with-cue-cards#vortrag-vorbereiten': {
      title: 'Einen Vortrag vorbereiten: Haltung und Stichwörter',
      objective: 'Die Kinder bereiten einen kurzen Vortrag vor: Sie schreiben Stichwortkarten statt ganzer Sätze, wählen ein passendes Anschauungsmittel (Säulendiagramm, Plakat mit beschriftetem Bild, kurzes Video) und üben eine gute Haltung: fest stehen, zu den Zuhörern schauen, laut und langsam sprechen.',
      routine: 'Zwei Vorträge: Du hältst einen Vortrag über den Igel zweimal. Beim ersten Mal hältst du einen vollgeschriebenen Zettel vors Gesicht, wippst und sprichst leise. Beim zweiten Mal stehst du fest, hast eine Karte mit fünf Stichwörtern und zeigst ein Bild. Die Kinder sagen, was anders war, und ihr sammelt an der Tafel: So stehe ich, so spreche ich, das zeige ich.',
      note: {
        mistake: 'Die Kinder schreiben ganze Sätze auf die Karte und lesen dann ab. Sie wählen das Anschauungsmittel, das am meisten Spaß macht, nicht das, was zum Inhalt passt. Beim Üben schauen sie nur auf die Karte.',
        words: 'Sag: „Auf die Karte kommen Stichwörter, damit du frei sprechen kannst.“ Frag: „Was willst du zeigen? Einen Vergleich, einen Ablauf, die Teile von etwas?“ Beim Üben: „Schau nach jedem Stichwort hoch zu deinem Partnerkind.“',
        watch: 'Auf dem leichteren Blatt entscheiden die Kinder bei fünf Sätzen, ob sie beim Vortragen helfen, wählen das Anschauungsmittel für zwei Themen (drei Tiere vergleichen: Säulendiagramm) und malen sich vor der Klasse. Auf dem Blatt für alle wählen sie die gute Stichwortkarte zum Igel und schreiben eine eigene zu ihrem Lieblingstier. Auf dem schwereren planen sie ihren Vortrag mit Thema, Stichwörtern und Anschauungsmittel und schreiben ihren ersten Satz. Übt zuerst zu zweit.',
      },
    },
    '3:class-survey': {
      title: 'Leseinteressen: eine Umfrage mit Strichliste',
      objective: 'Die Kinder lesen eine Strichliste zu den Leseinteressen einer Klasse aus, zählen Fünferbündel, vergleichen die Ergebnisse und empfehlen Bücher passend zu den Interessen eines Kindes. Danach machen sie eine eigene Umfrage in der Klasse.',
      routine: 'Unsere Leseumfrage: An der Tafel steht „Was lest ihr am liebsten?“ mit vier Spalten: Abenteuer, Tierbücher, Witzebücher, Comics. Jedes Kind kommt nach vorn und macht einen Strich; beim fünften Strich zeigst du das Fünferbündel. Gemeinsam zählt ihr: Was lesen die meisten? Die wenigsten? Das Ergebnis hängt danach in der Leseecke.',
      note: {
        mistake: 'Die Kinder zählen das Fünferbündel als vier oder sechs. Beim Vergleich lesen sie die längste Zeile ab, ohne zu zählen. Bei der Buchempfehlung wählen sie ein Buch, das ihnen selbst gefällt, statt eines, das zu dem Kind passt.',
        words: 'Sag: „Vier Striche und einer quer sind fünf. Zähl in Fünfern weiter.“ Frag: „Wie viele mehr? Rechne: größere Zahl minus kleinere Zahl.“ Bei der Empfehlung: „Was mag Ben? Welches Buch passt zu ihm?“',
        watch: 'Auf dem leichteren Blatt zählen die Kinder vier Strichlisten (bis 9), kreisen ein, was die meisten lesen, und machen eine eigene Umfrage. Auf dem Blatt für alle zählen sie fünf Strichlisten, finden „am meisten“ und „am wenigsten“ und empfehlen Ben ein Buch über Pferde. Auf dem schwereren rechnen sie, wie viele Kinder mehr Tierbücher als Comics gewählt haben und wie viele insgesamt gefragt wurden, empfehlen Tim ein Buch und schreiben zwei Sätze über ihre Leseinteressen.',
      },
    },
    // ---------------------------------------------------------------- Klasse 3: de3-rechtschreibung-trainieren
    '2:lengthen-to-spell#verlaengern-klasse-3': {
      title: 'Verlängern: d oder t, b oder p, g oder k?',
      objective: 'Die Kinder verlängern Wörter, um am Wortende den richtigen Buchstaben zu hören: Nomen in die Mehrzahl (der Hund, die Hunde), Adjektive in die Vergleichsform (stark, stärker). Auf dem schwereren Blatt hilft das Verlängern auch bei doppelten Mitlauten (der Ball, die Bälle) und beim Finden von Fehlern.',
      routine: 'Gummiband-Wörter: Jedes Kind hat ein Gummiband. Du sagst ein Wort mit hartem Ende: „Wald“. Die Kinder ziehen das Gummiband auseinander und sprechen das lange Wort in Silben: „Wäl-der“. Wer das d hört, hebt die Hand. Danach liegen Wortkarten mit Lücke am Ende auf dem Boden (Ber_, Kor_, Zwer_). Paare verlängern, schreiben den Buchstaben ein und legen das lange Wort daneben.',
      note: {
        mistake: 'Die Kinder schreiben, was sie am Wortende hören: Hunt, Korp, Zwerk. Beim Verlängern bilden sie eine Form, in der man den Laut nicht hört, etwa „Hündchen“ statt „Hunde“. Bei Adjektiven vergessen sie, dass man auch sie verlängern kann.',
        words: 'Sag: „Am Wortende klingt es hart. Verlängere das Wort, dann hörst du es.“ Frag: „Wie heißt die Mehrzahl? Und bei Adjektiven: Wie heißt es mit -er?“ Lass das lange Wort in Silben schwingen: Zwer-ge.',
        watch: 'Auf dem leichteren Blatt steht die lange Form schon in Klammern; die Kinder kreisen bei sechs Wörtern den Buchstaben ein (Hund, Weg, Hut, Wald, Kind, stark) und schreiben drei eigene Wörter. Auf dem Blatt für alle schreiben sie die lange Form selbst (Brote, Zwerge, Hemden, Schränke, Hunde) und einen Satz. Auf dem schwereren kommen doppelte Mitlaute dazu (Schwan oder Ball?), sie verbessern zwei Fehler (Schrang, Zwerk) und erklären, warum „Hund“ ein d hat.',
      },
    },
    '3:double-consonant-or-ie': {
      title: 'Kurzer oder langer Vokal? tt oder t, ie oder i',
      objective: 'Die Kinder hören beim Schwingen, ob der Vokal kurz oder lang ist, und lernen: Nach einem kurzen Vokal folgen oft zwei gleiche Mitlaute (Mitte, Sonne), ein langes i schreibt man meist ie (Miete, Wiese). Sie unterscheiden Wortpaare wie Mitte und Miete, Stall und Stahl, Kamm und kam.',
      routine: 'Gummiband und Piks: Bei einem langen Vokal ziehen die Kinder ein unsichtbares Gummiband lang auseinander, bei einem kurzen piksen sie mit dem Finger kurz in die Luft. Du sprichst Wortpaare: Mie-te, Mit-te; Hü-te, Hüt-te; Stahl, Stall. Die Kinder zeigen ziehen oder piksen. Dann schreibt ihr jedes Paar an die Tafel und kreist die Stelle nach dem Vokal ein: ein Mitlaut oder zwei?',
      note: {
        mistake: 'Die Kinder hören die Länge nicht, weil sie das Wort zu schnell sprechen. Sie verdoppeln nach jedem Vokal („Hosse“, „Tomatte“) oder schreiben ie auch bei kurzem i („Kiessen“). Bei Wortpaaren wählen sie das Wort, das sie öfter sehen, ohne den Satz zu lesen.',
        words: 'Sag: „Schwing das Wort langsam. Ist der Vokal kurz wie ein Piks oder lang wie ein Gummiband?“ Frag: „Ist der Vokal kurz, und hörst du danach nur einen Mitlaut, der zu beiden Silben gehört (Son-ne, Mit-te)? Dann schreibst du ihn doppelt.“ Beim Satz: „Lies den Satz mit beiden Wörtern. Welches ergibt Sinn?“',
        watch: 'Auf dem leichteren Blatt entscheiden die Kinder bei sechs Wörtern kurz oder lang, setzen Bett, still und kam in Sätze ein und schreiben je zwei Wörter mit ie und mit tt, ll oder mm. Auf dem Blatt für alle wählen sie aus Wortpaaren (Mitte oder Miete, Hüte oder Hütte), setzen ie oder i ein und schreiben einen Satz mit Mitte und Miete. Auf dem schwereren entscheiden sie zwischen doppeltem Mitlaut oder nicht (Hose, Tomate, Puppe, Sonne) und schreiben die Regel in eigenen Worten.',
      },
    },
    '3:derive-from-the-word-stem': {
      title: 'Wortstamm und Ableiten: ä oder e, äu oder eu?',
      objective: 'Die Kinder erkennen Wortfamilien am gemeinsamen Wortstamm und leiten ab: Gibt es ein verwandtes Wort mit a oder au, schreibt man ä oder äu (fahren, Fähre; Haus, Häuser), sonst e oder eu (Bett, heute). Sie finden Wörter, die nur ähnlich aussehen, aber nicht zur Wortfamilie gehören.',
      routine: 'Wortfamilien-Haus: An der Tafel steht ein Haus mit dem Stamm „fahr“ auf dem Dach. Die Kinder rufen Familienmitglieder: Fahrer, Fahrrad, Fähre, abfahren. Du schreibst auch „Farbe“ dazu. Gehört es zur Familie? Die Klasse prüft: Bedeutet es etwas mit fahren? Dann sortiert ihr Wortkarten mit Lücke (B_me, R_ber, H_te) und sucht für jedes ein verwandtes Wort mit au.',
      note: {
        mistake: 'Die Kinder halten jedes ähnlich aussehende Wort für verwandt: Lunge zu lang, Welt zu Wald. Sie schreiben ä, wo kein verwandtes Wort mit a existiert („Hämd“, „Bätt“), oder eu, obwohl es ein Wort mit au gibt („Beume“). Beim Wortstamm schreiben sie das ganze Wort ab.',
        words: 'Frag: „Gibt es ein verwandtes Wort mit a oder au? Sag es mir.“ Sag: „Nur dann schreibst du ä oder äu. Sonst e oder eu.“ Bei der Wortfamilie: „Hat das Wort etwas mit der Bedeutung des Stamms zu tun, oder sieht es nur ähnlich aus?“',
        watch: 'Auf dem leichteren Blatt finden die Kinder in drei Wortfamilien (lang, Wald, kalt) das Kuckucksei, setzen ä, e, äu oder eu in vier Wörter ein und sammeln Wörter zur Familie „spielen“. Auf dem Blatt für alle setzen sie fünf Lücken ein (Mäuse, Hemd, Bäcker, Häuser, Heft), finden zwei Kuckuckseier und schreiben zu Bäume und Hände das verwandte Wort. Auf dem schwereren schreiben sie den Stamm von Kälte, Hände und Länge und erklären, warum man „Räuber“ mit äu schreibt.',
      },
    },
    '3:hyphenate-at-line-end': {
      title: 'Trennen am Zeilenende',
      objective: 'Die Kinder trennen Wörter nach Sprechsilben, die sie beim Schwingen hören. Sie lernen die Regeln: Ein einzelner Mitlaut kommt auf die neue Zeile (Ta-sche), von mehreren der letzte (Kat-ze, Fens-ter), ck bleibt zusammen (Zu-cker), und ein einzelner Vokal am Wortanfang wird nicht abgetrennt.',
      routine: 'Silbenschritte: Die Kinder stehen im Kreis. Du sagst ein Wort, und alle machen bei jeder Silbe einen Schritt: „Schmet-ter-ling“, drei Schritte. Dann schreibst du ein langes Wort auf einen Papierstreifen und schneidest es an der Silbengrenze durch. Bei „Zucker“ schneidet ein Kind zwischen c und k: Die Klasse prüft, ob ck zusammenbleibt, und klebt neu.',
      note: {
        mistake: 'Die Kinder trennen nach Buchstaben statt nach Silben („Kirs-che“, „Ka-sten“) oder trennen ck auseinander („Zuc-ker“). Bei langen Wörtern lassen sie Silben aus oder setzen Striche an zu vielen Stellen. Einzelne Vokale am Anfang trennen sie ab.',
        words: 'Sag: „Schwing das Wort. Wo deine Hand neu ansetzt, darfst du trennen.“ Frag: „Wie viele Silben hörst du? Dann hat das Wort so viele Teile.“ Zur Regel: „ck bleibt zusammen, st wird getrennt.“',
        watch: 'Auf dem leichteren Blatt trennen die Kinder vier Wörter mit zwei Silben (Sonne, Apfel, Tasche, Mitte), wählen bei drei Wörtern die richtige Trennung und trennen ihren Namen und Wohnort. Auf dem Blatt für alle trennen sie Wörter mit ck und tz (Socke, Schnecke, Pfütze) und wählen Kas-ten und Zu-cker. Auf dem schwereren trennen sie lange Wörter (Pa-pa-gei, Re-gen-bo-gen), wählen unter drei Trennungen und schreiben die Regel für ck und st auf.',
      },
    },
    'K:spell-first-words': {
      title: 'Merkwörter sicher schreiben: lesen, abdecken, schreiben, prüfen',
      objective: 'Die Kinder üben häufige Wörter und Merkwörter, die man nicht hören kann (vor, von, wieder, vielleicht, Vater, viel, Vogel), mit der Methode lesen, abdecken, schreiben, prüfen. Sie wählen die richtige Schreibung unter ähnlichen Fehlschreibungen und schreiben die Wörter in Sätzen.',
      routine: 'Klappfeld-Training: Jedes Kind faltet ein Blatt in drei Spalten. In die erste schreibst du an der Tafel Merkwörter mit v vor: Vater, Vogel, viel, vielleicht. Die Kinder lesen das Wort, klappen die Spalte um, schreiben es auswendig in die zweite, klappen auf und vergleichen Buchstabe für Buchstabe. Ein Fehler wird in der dritten Spalte richtig geschrieben und farbig markiert.',
      note: {
        mistake: 'Die Kinder schreiben Merkwörter, wie sie sie hören: „fiel“, „for“, „fielleicht“, „wiedr“. Beim Vergleichen sehen sie nur, ob das Wort ungefähr stimmt, und übersehen ein fehlendes l in „vielleicht“.',
        words: 'Sag: „Merkwörter kann man nicht hören, man muss sie sich merken.“ Frag: „Welche Stelle ist schwer? Male sie an.“ Beim Prüfen: „Leg dein Wort neben das richtige und vergleiche jeden Buchstaben.“ Zu vielleicht: „viel und leicht: zwei l.“',
        watch: 'Für Klasse 3 ist das schwerere Blatt das Ziel: Die Kinder kreisen die richtige Schreibung von vor, von, wieder und vielleicht ein, üben Vater, viel und Vogel mit dem Klappfeld und schreiben einen Satz. Das Blatt für alle setzt häufige Wörter in Sätze ein (und, bist, auf, bin, sind); das leichtere übt, gleiche Wörter zu finden. Nimm die Wörter, die ein Kind falsch schreibt, in seine Lernwörterkartei auf.',
      },
    },
    '3:practise-with-a-word-card-file': {
      title: 'Lernwörterkartei und richtig abschreiben',
      objective: 'Die Kinder üben Rechtschreibung selbstständig: Sie schreiben in fünf Schritten ab (lesen, merken, abdecken, aufschreiben, vergleichen), finden Fehler in einer Abschrift, ordnen Lernwörter einer Strategie zu und arbeiten mit einer Lernwörterkartei mit drei Fächern.',
      routine: 'Kartei aus dem Schuhkarton: Jedes Kind teilt einen Schuhkarton mit zwei Pappen in drei Fächer. Du zeigst mit einer Wortkarte, wie die Kartei funktioniert: Richtig geschrieben wandert die Karte ein Fach weiter, falsch geschrieben geht sie zurück in Fach 1. Dann schreibt jedes Kind drei eigene Lernwörter auf Karten und übt sie zu zweit: Ein Kind diktiert, das andere schreibt.',
      note: {
        mistake: 'Die Kinder schreiben ab, indem sie Buchstabe für Buchstabe hinschauen, statt sich einen Teil zu merken. Beim Vergleichen sehen sie Fehler wie „gärn“ oder „Beumen“ nicht, weil das Wort ungefähr stimmt. Bei der Kartei schieben sie falsch geschriebene Karten trotzdem weiter.',
        words: 'Sag: „Merk dir einen ganzen Teil, deck ab und schreib ihn auswendig.“ Frag beim Vergleichen: „Stimmt jedes Wort Buchstabe für Buchstabe?“ Zur Kartei: „Falsch geschrieben heißt: zurück in Fach 1. Das ist kein Fehler, das ist Üben.“',
        watch: 'Auf dem leichteren Blatt ordnen die Kinder die fünf Schritte des Abschreibens, finden in zwei Abschriften den Fehler (gärn, wier) und schreiben einen Satz ab. Auf dem Blatt für alle entscheiden sie, wohin eine Karte aus Fach 1 kommt, ordnen Uhr, Vater, Tomate und Gläser einer Strategie zu und schreiben drei Lernwörter in Sätzen. Auf dem schwereren finden sie „Beumen“, ordnen vier Wörter zu und arbeiten mit Karten aus Fach 2.',
      },
    },
  },
};
