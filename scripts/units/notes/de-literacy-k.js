'use strict';
/**
 * Lehrerhinweise, Deutsch, Sprache und Literacy Vorschule (das letzte Kita-Jahr): die 85 Angebote der 14 Einheiten dek-*
 * (Stage F, G5b). Geschrieben aus dem, was die deutschen Blätter jeder Stufe DRUCKEN (Anweisungen, Wörter, Bilder,
 * Lösungen) und aus den Bildungsplänen der Länder für den Elementarbereich. Anrede: du. Vorschule heißt: kurze,
 * spielerische Angebote (15-25 Minuten) in der Kleingruppe, zuerst sprechen, hören, spielen, dann das Blatt;
 * kein Lesenlernen, Buchstaben nur als Anlaut und im eigenen Namen. Jede Stunde hat eine `routine`: das Angebot vor dem Blatt.
 * `node scripts/units/notes/apply.js` führt diese Datei in frontend/content/units/points/de.json zusammen.
 */
module.exports = {
  "loc": "de",
  "points": {
    "K:all-about-me-personal#das-bin-ich": {
      "title": "Das bin ich",
      "objective": "Die Kinder stellen sich vor: Sie malen sich und ihre Familie, zeigen ihr Lieblingstier, ihr Lieblingsessen und ihre Lieblingsfarbe und schreiben ihren Namen, so wie sie es schon können. Danach erzählen sie der Gruppe von sich.",
      "routine": "Sitzkreis mit einem Handspiegel: Jedes Kind schaut hinein und sagt „Ich heiße … und bin … Jahre alt“; dabei zeigt es sein Alter mit den Fingern. Dann legt jedes Kind ein Lieblingsding oder ein Foto von zu Hause in die Mitte und sagt einen Satz dazu. Ein Wollknäuel wandert zum Kind, das als Nächstes erzählt; am Ende hält die ganze Gruppe den Faden.",
      "note": {
        "mistake": "Die Kinder schreiben den Namen nur in Großbuchstaben oder mit vertauschten Buchstaben, die Zahl für das Alter fehlt oder steht gespiegelt. Auf „Meine Lieblingsdinge“ kreisen sie in einer Reihe zwei Bilder ein oder gar keins, weil sie alles mögen.",
        "words": "Leg das Namensschild des Kindes daneben: „Dein Name fängt mit einem großen Buchstaben an, die anderen sind klein.“ Zum Bild: „Erzähl mir von deinem Bild. Wer gehört zu deiner Familie?“ Bei den Lieblingsdingen: „Welches magst du am liebsten? Ich schreibe dir das Wort auf die Linie.“ Schreib auf Wunsch unter das Bild, was das Kind sagt.",
        "watch": "„Das bin ich“ hat auf jeder Stufe Name, Alter, ein Bild von sich, die Familie und drei Felder für Lieblingstier, Lieblingsessen und Lieblingsfarbe; das leichtere Blatt hat größere Schreibfelder. Auf „Meine Lieblingsdinge“ kreist das Kind in drei Reihen mit je sechs Bildern oder Farben sein liebstes ein, und du schreibst das Wort auf die Linie. Über das Leben des Kindes gibt es kein Falsch; beim Namen hilfst du so, wie das Kind es möchte."
      }
    },
    "K:write-my-name": {
      "title": "Mein Name: Buchstaben, die mir gehören",
      "objective": "Die Kinder malen sich selbst, suchen die Buchstaben ihres Vornamens in der Buchstabenreihe und malen sie an; auf den schwereren Stufen schreiben sie ihren Namen in Kästchen und malen etwas, das so anfängt wie ihr Name.",
      "routine": "Jedes Kind bekommt sein Namensschild. Im Kreis klatscht ihr die Namen in Silben (Ma-ri-a, Tim) und hört auf den ersten Laut: „Wer fängt so an wie Mmmila?“ Dann legen die Kinder den ersten Buchstaben ihres Namens mit Wolle, Bohnen oder Knete nach und fahren ihn mit dem Finger ab. Zum Schluss sucht jedes Kind seinen Buchstaben an der Buchstabenleiste im Raum.",
      "note": {
        "mistake": "Die Kinder malen einen Buchstaben an, der ähnlich aussieht (b statt d, M statt N), oder nur den ersten ihres Namens. Beim Schreiben in die Kästchen lassen sie Buchstaben weg oder schreiben alles groß. Bei Namen wie Charlotte, Philipp oder Yusuf passt der erste Laut nicht zum Buchstaben, und das Kind sucht den falschen.",
        "words": "Schreib den Vornamen groß und deutlich auf das Namensschild des Blattes: den ersten Buchstaben groß, die anderen klein. Sag: „Fahr mit dem Finger unter deinem Namen entlang. Welcher Buchstabe kommt zuerst? Such ihn in der Reihe.“ Bei Charlotte: „Charlotte fängt mit C an, man hört Sch.“",
        "watch": "Auf dem leichteren Blatt sucht das Kind nur den ersten Buchstaben seines Namens und malt sich selbst. Auf dem Blatt für alle malt es alle Buchstaben seines Namens an und schreibt ihn in die Kästchen, einen Buchstaben in jedes. Auf dem schwereren malt es dazu etwas, das so anfängt wie sein Name, und sammelt Kinder mit demselben ersten Buchstaben. Ä, Ö und Ü stehen am Ende der Reihe. Achte darauf, dass das Kind links anfängt."
      }
    },
    "K:greet-ask-and-tell": {
      "title": "Hallo, ich heiße …: begrüßen, fragen, erzählen",
      "objective": "Die Kinder hören kleine Szenen aus dem Alltag und entscheiden, ob der Satz dazu passt (Daumen hoch oder runter); sie sagen, was besser passt, und üben Begrüßen, Fragen und Verabschieden mit einem anderen Kind.",
      "routine": "Begrüßungsrunde mit der Handpuppe: Die Puppe sagt mal „Guten Morgen!“, mal beim Ankommen „Gute Nacht!“. Die Kinder zeigen Daumen hoch oder runter und verbessern die Puppe. Dann geht ihr durch den Raum: Bei jedem Kind, dem ihr begegnet, sagt ihr „Hallo, ich heiße … Wie heißt du?“ und winkt oder gebt euch die Hand.",
      "note": {
        "mistake": "Die Kinder malen den Daumen hoch an, weil der Satz freundlich klingt, auch wenn er nicht zur Lage passt („Guten Appetit!“ für eine Freundin, die Fieber hat). Manche sagen ihren Namen so leise, dass das andere Kind ihn nicht versteht.",
        "words": "Lies jede Szene und den Satz langsam vor und frag: „Passt das? Was würdest du sagen?“ Sammelt die Sätze, die passen: „Guten Morgen!“, „Tschüss, bis morgen!“, „Gute Besserung!“, „Gesundheit!“, „Alles Gute zum Geburtstag!“, „Entschuldigung!“. Ermutige: „Sag deinen Namen so, dass ich ihn hinten am Fenster höre.“",
        "watch": "Das leichtere Blatt hat vier Szenen mit Daumen hoch oder runter, unten malt sich das Kind selbst. Das Blatt für alle hat sechs Szenen. Auf dem schwereren hört das Kind zu jeder von vier Szenen drei Sätze und kreist die Nummer des passenden ein; dann malt es sich und ein Kind, das es gefragt hat. Bei Daumen runter zählt, dass das Kind einen besseren Satz findet. Kinder mit einer anderen Familiensprache dürfen den Satz zuerst in ihrer Sprache sagen."
      }
    },
    "K:talk-rules": {
      "title": "Unsere Gesprächsregeln im Morgenkreis",
      "objective": "Die Kinder kennen drei Gesprächsregeln (zuhören, sich melden und warten, das Kind anschauen, das spricht), prüfen auf Bildern, ob sich ein Kind daran hält, und malen den Daumen hoch oder runter an.",
      "routine": "Hängt im Morgenkreis drei Bildkarten auf: Ohr, Hand, Auge. Ein Erzählstein geht herum; nur wer ihn hält, spricht. Dann macht die Handpuppe Fehler: Sie redet dazwischen, spielt mit einem Auto, schaut weg. Die Kinder zeigen auf die Karte mit der vergessenen Regel und zeigen der Puppe, wie es richtig geht.",
      "note": {
        "mistake": "Die Kinder schauen auf das Kind links, das erzählt, statt auf das Kind rechts. Manche malen den Daumen hoch an, weil das Kind fröhlich aussieht, auch wenn es mit dem Spielzeug spielt oder dazwischenredet.",
        "words": "Sag: „Schau das Kind rechts an. Was macht es? Hört es zu? Meldet es sich?“ Nenne die Regel immer mit ihrem Zeichen: „Ohr: Ich höre zu, wenn ein Kind erzählt. Hand: Ich melde mich und warte, bis ich dran bin. Auge: Ich schaue das Kind an, das spricht.“ Bei Daumen runter: „Welche Regel hat es vergessen?“",
        "watch": "Das leichtere Blatt hat vier Bilder, das Blatt für alle sechs, darunter Kinder, die dazwischenreden oder sich abwenden. Auf dem schwereren sind es vier Bilder, und das Kind malt sich im Morgenkreis, wie es sich an die Regeln hält. Wer das Blatt richtig hat, hält die Regeln im echten Kreis noch lange nicht immer ein: Lobe im nächsten Morgenkreis gezielt, wer sich meldet und wartet."
      }
    },
    "K:whole-body-listening": {
      "title": "Zuhören mit Augen, Ohren und Körper",
      "objective": "Die Kinder hören Sätze über gutes Zuhören und zeigen, welcher Teil des Körpers dabei hilft: Augen, Ohren und Mund, auf den schwereren Stufen auch Hände und Füße.",
      "routine": "Spielt „Ich spitze meine Ohren wie ein Hase“: Alle machen Hasenohren, die Augen schauen zu dir, der Mund ist still (Finger an die Lippen), die Hände liegen im Schoß, die Füße stehen ruhig auf dem Boden. Dann erzählt die Handpuppe eine kurze Geschichte, und die Kinder zeigen mit dem ganzen Körper, dass sie zuhören. Wer zappelt, probiert es noch einmal.",
      "note": {
        "mistake": "Die Kinder malen bei jedem Satz die Ohren an, weil man ja mit den Ohren hört. Sätze mit „nicht“ („Ich trete nicht gegen den Stuhl vor mir“) verwechseln sie: Sie denken an das Treten statt an die Füße, die ruhig bleiben.",
        "words": "Lies jeden Satz vor und frag: „Wer hilft hier: die Augen, die Ohren oder der Mund?“ Zeig dabei auf deinen eigenen Körperteil. Bei Sätzen mit „nicht“: „Was machen die Füße stattdessen? Sie bleiben ruhig stehen.“ Lass das Kind den Satz vormachen, bevor es den Punkt anmalt.",
        "watch": "Das leichtere Blatt hat vier Sätze und drei Bilder: Augen, Ohren, Mund. Auf dem Blatt für alle kommen die Hände dazu (fünf Sätze), auf dem schwereren auch die Füße (sechs Sätze), und mehr Sätze sagen, was man nicht tut. Achte danach im Alltag darauf, ob ein Kind die Haltung von sich aus einnimmt, wenn ein anderes erzählt."
      }
    },
    "K:bilingual-cards#meine-sprachen": {
      "title": "Meine Sprachen: ein Ding, viele Wörter",
      "objective": "Die Kinder sagen zu jedem Bild das deutsche Wort und das Wort in ihrer Familiensprache; ein Erwachsener schreibt es auf. Sie erleben, dass jede Sprache in der Gruppe zählt.",
      "routine": "Legt echte Dinge in die Mitte: eine Banane, einen Apfel, ein Spielzeugauto, eine Blume. Zu jedem Ding sagt ihr das deutsche Wort, dann fragt ihr: „Wer kennt es in einer anderen Sprache?“ Alle sprechen das neue Wort nach. Bittet Eltern, Wörter aufzuschreiben oder in die Kita zu kommen, und hängt die Wörter mit einem Foto an eine Sprachenwand.",
      "note": {
        "mistake": "Kinder, die nur Deutsch sprechen, glauben, sie können nichts eintragen; mehrsprachige Kinder trauen sich nicht oder sagen zweimal das deutsche Wort. Manche Erwachsene verbessern die Aussprache des Familienwortes oder schreiben es nach dem deutschen Klang.",
        "words": "Frag: „Wie heißt das bei dir zu Hause?“ Schreib das Wort so auf, wie die Familie es schreibt; frag nach, wenn du es nicht weißt, oder gib das Blatt nach Hause mit. Kinder ohne zweite Sprache nehmen ein Wort von einem Freund, aus dem Urlaub oder aus dem Dialekt der Oma. Sag das deutsche Wort mit Artikel: „die Banane“.",
        "watch": "Das leichtere Blatt hat vier Bildkarten, das Blatt für alle sechs, das schwerere sechs und unten eine Karte für das Lieblingswort, die das Kind selbst malt. Jede Karte hat eine Zeile „Deutsch:“ und eine Zeile „Meine Sprache:“. Hier gibt es kein Falsch. Achte darauf, wie stolz die Kinder ihre Wörter sagen, und lass jedes Kind der Gruppe ein Wort beibringen."
      }
    },
    "K:pre-writing-strokes#wo-fange-ich-an": {
      "title": "Wo fange ich an? Vom Punkt dem Pfeil nach",
      "objective": "Die Kinder setzen den Stift am orangen Punkt an, folgen dem Pfeil und spuren einen Weg von einem Bild zum anderen nach, in einem Zug und ohne abzusetzen.",
      "routine": "Klebt mit Kreppband Wege auf den Boden: gerade, mit Kurven, mit Ecken. Am Anfang liegt ein roter Bierdeckel, am Ende sitzt ein Kuscheltier. Die Kinder gehen, krabbeln oder schieben ein Spielzeugauto den Weg entlang, immer vom Deckel aus. Danach malen sie mit dem Finger Wege in eine Sandschale oder in Rasierschaum auf dem Tisch.",
      "note": {
        "mistake": "Die Kinder fangen irgendwo auf dem Weg an oder beim Zielbild, fahren von rechts nach links oder setzen in jeder Kurve ab. Viele halten den Stift in der Faust und drücken so fest, dass die Hand müde wird.",
        "words": "Zeig auf den orangen Punkt: „Hier setzt dein Stift an. Der Pfeil zeigt dir, wohin.“ Sag beim Nachspuren: „Langsam, wie eine Schnecke. Bleib auf der Linie.“ Am Ende: „Ist dein Stift beim Bild angekommen?“ Zeig den Dreipunktgriff: Daumen, Zeigefinger und Mittelfinger halten den Stift.",
        "watch": "Bei „Von Bild zu Bild“ hat jede Stufe vier Wege: auf dem leichteren Blatt gerade Linien und sanfte Wellen, auf dem Blatt für alle Zacken, Bögen und Berge, auf dem schwereren Schleifen, Burgmauern und Wege mit vielen Kurven. Bei „Wo fange ich an?“ beginnt jedes Bild an einem Punkt, und das Kind geht die Treppe hinunter, ein Bild nach dem anderen. Achte auf Sitzhaltung, Stifthaltung und einen lockeren Arm."
      }
    },
    "K:pre-writing-strokes#striche-runter-quer-schraeg": {
      "title": "Runter, quer und schräg: gerade Striche",
      "objective": "Die Kinder spuren senkrechte Striche, Pluszeichen, Schrägstriche und Kreuze nach, jeden Strich von oben, und finden dieselben Striche in einem Bild wieder.",
      "routine": "Regenspiel im Kreis: Mit den Fingern lasst ihr es von oben nach unten auf den Rücken des Nachbarkindes regnen, dann schräg wie bei Wind. Mit Straßenkreide oder an einer großen Tafel ziehen die Kinder lange Striche: runter, quer, schräg. Zum Schluss legen sie mit Mikadostäben oder Eisstielen ein Plus und ein Kreuz.",
      "note": {
        "mistake": "Die Kinder ziehen die Striche von unten nach oben, malen ein Kreuz in einem Zug als Haken oder setzen die zwei Striche des Plus nicht in der Mitte übereinander. Schräge Striche werden zu Bögen.",
        "words": "Sag: „Jeder Strich fängt oben an, am orangen Punkt. Runter wie der Regen.“ Beim Plus: „Erst runter, dann quer durch die Mitte.“ Beim Kreuz: „Ein schräger Strich, dann der andere schräge Strich.“ Lass das Kind die Bewegung erst in der Luft machen.",
        "watch": "Bei „Striche und Kreuze“ ist auf dem leichteren Blatt jede Wiederholung gestrichelt, auf dem Blatt für alle gibt es eine durchgezogene Vorlage und gestrichelte Spuren, auf dem schwereren nach der Vorlage nur noch eine Spur und dann Startpunkte zum selbst Zeichnen. Bei „Runter, quer und schräg“ spurt das Kind ein ganzes Bild nach: erst die Linien von oben nach unten, dann die queren, zuletzt die schrägen; das leichtere Bild ist einfacher, das schwerere hat mehr Teile."
      }
    },
    "K:pre-writing-strokes#zacken-und-zickzack": {
      "title": "Zacken und Zickzack",
      "objective": "Die Kinder spuren gerade Linien, Zickzack, Berge und Burgmauern nach, halten an jeder Spitze kurz an und spuren ein Bild mit Zacken nach.",
      "routine": "Ihr baut mit Seilen einen Zickzackweg auf den Boden und hüpft ihn entlang; an jeder Ecke ruft ihr „Stopp!“ und ändert die Richtung. Danach malen die Kinder mit dickem Wachsmalstift auf Packpapier Berge und Blitze, groß aus dem ganzen Arm. Wer mag, legt mit Eisstielen eine Burgmauer.",
      "note": {
        "mistake": "Die Kinder runden die Spitzen ab, sodass aus dem Zickzack eine Welle wird, oder machen die Zacken immer größer. Bei der Burgmauer vergessen sie, an den Ecken die Richtung zu wechseln.",
        "words": "Sag: „Rauf, Spitze, halt! Runter, Spitze, halt!“ Zeig auf den orangen Punkt: „Hier fängst du an.“ Bei der Burg: „Hoch, rüber, runter, rüber.“ Lob genaue Spitzen: „Da ist eine richtige Spitze, nicht rund.“",
        "watch": "Bei „Zacken und Zickzack“ ist auf dem leichteren Blatt jede Wiederholung gestrichelt; auf dem Blatt für alle folgen auf die Vorlage gestrichelte Spuren; auf dem schwereren spurt das Kind einmal nach und zeichnet dann ab jedem Startpunkt selbst. Das Bild „Gewitter über dem Zeltlager“ hat Berge, Tannen, ein Zelt und Blitze; das leichtere Bild hat weniger und dickere Linien, das schwerere mehr und kleinere Teile. Achte auf das Anhalten an jeder Spitze."
      }
    },
    "K:pre-writing-strokes#wellen-und-boegen": {
      "title": "Wellen und Bögen",
      "objective": "Die Kinder spuren Wellen, Bögen, Girlanden und Schleifen in einem Zug nach und spuren auf einer Postkarte vom Meer die Wellen von links nach rechts nach.",
      "routine": "Mit Chiffontüchern oder Bändern malt ihr zu ruhiger Musik große Wellen in die Luft, erst mit dem rechten, dann mit dem linken Arm. Dann wird ein blaues Tuch zum Meer: Zwei Kinder halten es und machen kleine und große Wellen. Zum Schluss fahren die Kinder mit dem Finger Wellen in eine Schale mit Sand oder Salz.",
      "note": {
        "mistake": "Die Kinder machen aus den Bögen Zacken, setzen bei jedem Bogen ab oder fahren von rechts nach links. Girlanden (unten rund) und Bögen (oben rund) werden verwechselt.",
        "words": "Sag: „Die Welle schaukelt: rauf und runter, ganz weich, ohne Ecke.“ Bei den Bögen: „Wie ein Hase, der über die Wiese hüpft.“ Bei den Girlanden: „Wie eine Schaukel: unten rund.“ Erinnere: „Die Wellen gehen von links nach rechts, wie beim Lesen.“",
        "watch": "Bei „Wellen und Bögen“ ist auf dem leichteren Blatt jede Wiederholung gestrichelt; auf dem Blatt für alle folgen auf die Vorlage gestrichelte Spuren; auf dem schwereren spurt das Kind einmal nach und zeichnet dann ab den Startpunkten selbst. Auf der Postkarte vom Meer spurt es zuerst die Wellen, dann das Boot und alles am Strand; das leichtere Bild hat weniger Linien, das schwerere mehr Teile. Achte auf einen lockeren Arm und gleich hohe Wellen."
      }
    },
    "K:listening-to-noises": {
      "title": "Was hörst du? Geräusche erkennen",
      "objective": "Die Kinder hören mit geschlossenen Augen ein Geräusch und kreisen das Bild ein, das so klingt; auf dem schwereren Blatt hören sie zwei Geräusche und merken sich die Reihenfolge.",
      "routine": "Geräuschekiste: Hinter einem Tuch klingelst du mit einem Schlüsselbund, knüllst Papier, gießt Wasser, schneidest mit der Schere. Die Kinder raten mit geschlossenen Augen. Dann macht ihr einen Lauschspaziergang durch die Kita oder in den Garten: Alle sind eine Minute ganz still und erzählen danach, was sie gehört haben.",
      "note": {
        "mistake": "Die Kinder schauen auf die Bilder und raten, bevor das Geräusch kommt, oder kreisen das Tier ein, das sie mögen. Beim schwereren Blatt vertauschen sie erstes und zweites Geräusch oder schreiben in alle drei Kästchen eine Zahl.",
        "words": "Sag: „Augen zu, Ohren auf. Erst hören, dann schauen.“ Nenne das Ding nie, mach nur das Geräusch. Frag danach: „Wer macht so ein Geräusch? Wie hast du es erkannt?“ Auf dem schwereren Blatt: „Welches Geräusch kam zuerst? Da malst du die 1.“",
        "watch": "Die Geräusche Reihe für Reihe stehen auf der Seite für die Erwachsenen; du machst sie vor oder spielst sie ab. Das leichtere Blatt hat sechs Reihen mit je zwei Bildern, das Blatt für alle sechs Reihen mit drei Bildern. Auf dem schwereren hört das Kind in fünf Reihen zwei Geräusche nacheinander und malt 1 und 2 unter die Bilder; ein Kästchen bleibt leer. Achte darauf, wer die Augen wirklich schließt und wer schon vorher schaut."
      }
    },
    "K:same-or-different-words": {
      "title": "Gleich oder anders? Wörter genau hören",
      "objective": "Die Kinder hören zwei Wörter und entscheiden, ob sie genau gleich oder verschieden klingen; auf den schwereren Stufen unterscheiden sie Wörter, die sich nur in einem Laut unterscheiden (Haus – Maus, Mund – Mond).",
      "routine": "Spielt „Echo“: Du sagst zwei Wörter, die Kinder stehen auf, wenn sie gleich klingen, und bleiben sitzen, wenn nicht. Fangt mit ganz verschiedenen Wörtern an (Ball – Baum), dann mit Reimwörtern (Tisch – Fisch). Die Handpuppe flüstert einem Kind ein Wort ins Ohr, es sagt es laut, die anderen prüfen: Hat es genau dasselbe gesagt?",
      "note": {
        "mistake": "Die Kinder lesen dir das Wort vom Mund ab, statt zu hören. Reimwörter (Haus – Maus) halten sie für gleich, weil sie ähnlich klingen. Manche kreisen das Wort „gleich“ oder „anders“ ein, das sie nicht lesen können, statt der Formen.",
        "words": "Sag die zwei Wörter deutlich nacheinander, während die Kinder auf ihr Blatt schauen. Erkläre die Zeichen: „Zwei gleiche Formen heißt gleich, zwei verschiedene Formen heißt anders.“ Frag bei Fehlern: „Hör noch mal: Haus – Maus. Wie fängt das erste an? Wie das zweite?“",
        "watch": "Die Wortpaare stehen auf der Seite für die Erwachsenen. Das leichtere Blatt hat sechs Paare, die ganz verschieden oder genau gleich sind. Das Blatt für alle hat acht Paare mit Reimwörtern wie Topf – Kopf und Tisch – Fisch; auf dem schwereren ändert sich ein Selbstlaut oder ein Laut in der Mitte (etwa Wind – Wand, Nudel – Nadel, Tasse – Tasche). Achte darauf, wer bei Reimpaaren noch „gleich“ sagt: Dieses Kind braucht mehr Lauschspiele."
      }
    },
    "K:rhyme#reimt-sich-das": {
      "title": "Reimt sich das?",
      "objective": "Die Kinder sprechen die Namen von zwei Bildern laut und entscheiden, ob sie sich reimen: Bei einem Reim kreisen sie den Haken ein, sonst das Kreuz.",
      "routine": "Reimball im Kreis: Du rollst einem Kind den Ball zu und sagst „Haus“, das Kind rollt ihn zurück und sagt ein Wort, das sich reimt (Maus, raus). Dann spielt die Handpuppe „Reimt sich das?“: Sie sagt zwei Wörter, und die Kinder halten den Daumen hoch für einen Reim oder runter, wenn es nicht reimt. Auch Quatschwörter sind beim Reimen erlaubt.",
      "note": {
        "mistake": "Die Kinder entscheiden nach den Bildern (Hai und Fisch gehören zusammen, also Haken) statt nach dem Klang. Andere hören nur auf den Anfang. Bilder, die sie anders nennen, führen zu einem falschen Urteil.",
        "words": "Benennt jedes Bild zuerst gemeinsam laut. Sag: „Hör auf das Ende, zum Beispiel Haus – Maus. Klingt das Ende gleich? Dann reimt es sich.“ Lass das Kind beide Wörter langsam nachsprechen und auf das Ende klatschen.",
        "watch": "Das leichtere Blatt hat sechs Karten, drei davon reimen sich; das Blatt für alle hat acht Karten, die Hälfte reimt sich. Auf dem schwereren klingen auch Paare ähnlich, die sich nicht reimen; da muss das Kind bis zum Ende hören. Achte darauf, welches Kind ein Bild anders nennt: Klärt das Wort, dann stimmt meist auch das Urteil."
      }
    },
    "K:rhyme#reimpaare-finden": {
      "title": "Reimpaare finden",
      "objective": "Die Kinder sprechen alle Bildwörter laut, suchen zwei Bilder, die sich reimen, und verbinden immer zwei miteinander.",
      "routine": "Jedes Kind zieht aus einem Säckchen einen Gegenstand oder eine Bildkarte (Schuh, Haus, Maus, Kuh, Socke, Glocke). Alle laufen herum und sagen ihr Wort laut, bis sie ihren Reimpartner gefunden haben. Die Paare stellen sich nebeneinander und sagen ihren Reim im Chor: „Schuh – Kuh!“",
      "note": {
        "mistake": "Die Kinder verbinden Bilder, die inhaltlich zusammengehören (Maus und Käse) oder gleich anfangen, statt sich zu reimen. Ist ein Paar falsch, bleibt am Ende ein Bild übrig, und das Kind weiß nicht weiter.",
        "words": "Sag: „Sprich jedes Bild laut. Welches Wort klingt am Ende genauso?“ Hilf mit einem Satz: „Die Maus wohnt im … Haus!“ Wenn am Ende Bilder übrig bleiben: „Sprich die zwei, die übrig sind. Reimen sie sich? Dann ist vorher ein Strich falsch.“",
        "watch": "Das leichtere Blatt hat vier Reimpaare, das Blatt für alle und das schwerere je fünf. Jedes Paar hat einen anderen Reimklang, ein Bild passt also nur zu einem anderen. Benennt die Bilder vorher gemeinsam: Wer „Kater“ statt „Katze“ sagt, findet keinen Reim. Achte darauf, ob das Kind laut spricht; leise im Kopf reimen gelingt erst später."
      }
    },
    "K:rhyme#reim-memory": {
      "title": "Reim-Memory",
      "objective": "Die Kinder benennen die Bildkarten, schneiden sie aus und spielen Memory: Wer zwei Bilder aufdeckt, die sich reimen, darf sie behalten.",
      "routine": "Spielt zuerst eine Runde Reim-Memory im großen Kreis mit echten Dingen unter umgedrehten Bechern: einem Schuh, einer Spielzeugkuh, einer Dose, einer Rose. Ein Kind hebt zwei Becher und sagt beide Wörter laut; alle prüfen gemeinsam, ob sie sich reimen. So kennt jedes Kind die Regel, bevor die Karten ausgeschnitten werden.",
      "note": {
        "mistake": "Die Kinder behalten zwei Karten, die zusammenpassen (Kuh und Wiese), aber sich nicht reimen, oder sie sagen die Wörter nicht laut und raten. Beim Ausschneiden schneiden sie in die Bilder.",
        "words": "Benennt vor dem Ausschneiden jede Karte gemeinsam und sprecht das Wort deutlich. Beim Spielen gilt die Regel: „Du darfst die Karten nur behalten, wenn du beide Wörter laut sagst und wir alle den Reim hören.“ Frag: „Wie klingt das Ende? Klingt es bei beiden gleich?“",
        "watch": "Das leichtere Blatt hat sechs Paare, und unter jedem Bild steht das Wort, das du vorlesen kannst; das Blatt für alle hat acht Paare, das schwerere zehn, beide ohne Wörter. Jedes Paar hat einen anderen Reimklang. Lass die Kinder zu zweit oder zu dritt spielen; achte darauf, dass jedes Paar laut gesprochen wird, das ist die eigentliche Übung."
      }
    },
    "K:rhyme-and-beat-in-poems": {
      "title": "Kinderreime und Abzählreime klatschen",
      "objective": "Die Kinder sprechen einen kurzen Reim, klatschen die Silben mit, verbinden die Reimwörter des Gedichts und finden zu einem Bild das Wort, das sich reimt.",
      "routine": "Abzählen im Kreis mit „Ene, mene, muh, und raus bist du!“: Bei jeder Silbe tippt ihr auf ein Kind. Dann sprecht ihr den Reim des Blattes zweimal, klatscht die Silben und stampft beim Reimwort am Zeilenende. Zum Schluss sprecht ihr ihn flüsternd, laut und mit Roboterstimme.",
      "note": {
        "mistake": "Die Kinder klatschen Wörter statt Silben oder klatschen schneller, als sie sprechen. Unten kreisen sie das Bild ein, das zum ersten Bild passt (Schuh und Socke), statt das Reimwort. Manche verbinden oben die Bilder in der Reihenfolge, in der sie im Gedicht vorkommen.",
        "words": "Sprich langsam und klatsche jede Silbe: „Am Mor-gen kräht der Hahn.“ Frag: „Welches Wort klingt wie Hahn? Hahn – Zahn.“ Unten sprichst du das Wort am Anfang der Reihe und dann jedes Bild: „Kuh – Socke? Kuh – Schuh?“",
        "watch": "Jedes Blatt hat einen eigenen kurzen Reim mit vier Reimwörtern, etwa den Hahn, der sich den Zahn putzt, oder den kleinen Igel mit dem Spiegel; er steht auf der Seite für die Erwachsenen. Oben gibt es zwei Reimpaare zu verbinden; unten vier Reihen mit zwei Bildern, auf dem Blatt für alle fünf Reihen mit drei Bildern, auf dem schwereren vier Reihen mit drei. Dort steht auch ein Abzählreim für den Kreis."
      }
    },
    "K:category-sort": {
      "title": "Was gehört in welche Kiste?",
      "objective": "Die Kinder schauen jedes Bild genau an, entscheiden, zu welcher von zwei Gruppen es gehört, und verbinden es mit der richtigen Kiste.",
      "routine": "Aufräumspiel: In der Mitte liegt ein Berg aus Bauklötzen und Kuscheltieren (oder Stiften und Löffeln). Zwei Kisten haben ein Bild vorne. Jedes Kind nimmt ein Ding, sagt „Das ist ein Löffel, der gehört in die Löffelkiste“ und legt es hinein. Danach erfindet die Gruppe eine neue Regel zum Sortieren, etwa weich und hart.",
      "note": {
        "mistake": "Die Kinder verbinden die Bilder der Reihe nach abwechselnd mit beiden Kisten oder ziehen alle Linien zur näheren Kiste. Manche lassen ein Bild aus, weil die Linie dann eine andere kreuzt.",
        "words": "Zeig zuerst auf die Kisten: „Was ist in dieser Kiste? Und in der anderen?“ Dann bei jedem Bild: „Was ist das? In welche Kiste gehört es?“ Lass das Kind den ganzen Satz sagen: „Das gehört in diese Kiste, weil …“ Am Ende: „Hat jedes Bild eine Linie?“",
        "watch": "Das leichtere Blatt hat zwei Kisten und wenige Bilder; auf dem Blatt für alle und dem schwereren werden es mehr, sodass die Linien sich kreuzen. Die Bilder kommen aus einem Thema, das auf jedem Blatt wechselt. Achte darauf, ob das Kind wirklich jedes Bild anschaut oder ein Muster rät, und ob es beim Kreuzen der Linien den Weg zur Kiste mit dem Finger findet."
      }
    },
    "K:category-sort#nach-oberbegriffen": {
      "title": "Oberbegriffe: Tiere, Obst und Fahrzeuge",
      "objective": "Die Kinder nennen jedes Bild, ordnen es einem Oberbegriff zu (Tiere, Obst oder Fahrzeuge) und verbinden es mit der passenden Gruppe.",
      "routine": "Spielt „Ich packe meinen Korb“: Ein Korb ist für Obst, eine Garage für Fahrzeuge, ein Stall für Tiere. Die Kinder ziehen Spielfiguren, Spielzeugautos und Obst aus einem Sack, sagen „Die Banane ist Obst“ und bringen sie an den richtigen Ort. Dann ruft ihr Oberbegriffe in die Runde: Wer nennt noch ein Tier, ein Fahrzeug, ein Obst?",
      "note": {
        "mistake": "Die Kinder kennen einzelne Bilder nicht (Aprikose, Avocado, Antilope, Bulldozer) oder nennen sie nur mit dem Unterbegriff und wissen den Oberbegriff nicht. Manche denken, ein Fahrrad sei kein Fahrzeug, weil es keinen Motor hat.",
        "words": "Nenn jedes Bild zuerst und lass es nachsprechen. Frag: „Ist das ein Tier, ein Obst oder ein Fahrzeug?“ Erkläre die Oberbegriffe: „Tiere fressen, atmen und bewegen sich von selbst. Obst sind süße Früchte von Pflanzen, die wir essen. Mit Fahrzeugen fahren wir.“ Bei der Avocado: „Sie wächst an einem Baum, sie ist eine Frucht.“",
        "watch": "Alle Stufen haben die drei Gruppen Tiere, Obst und Fahrzeuge; das leichtere Blatt hat zwei Bilder für jede Gruppe, das Blatt für alle drei, das schwerere vier. Die Namen der Gruppen stehen als Wörter da; lies sie vor und zeig darauf. Achte darauf, ob das Kind den Oberbegriff im Satz benutzt („Der Bus ist ein Fahrzeug“), nicht nur zuordnet."
      }
    },
    "K:category-sort#ausschneiden-und-sortieren": {
      "title": "Ausschneiden und sortieren",
      "objective": "Die Kinder schneiden Bildkärtchen aus einem Streifen aus, sortieren sie in Gruppen und kleben jedes Bild in ein Kästchen seiner Gruppe.",
      "routine": "Schneidetraining an der Schneideschule: Die Kinder schneiden Papierstreifen in kleine Stücke (Schnipsel für ein Gemeinschaftsbild), dann entlang einer dicken Linie. Danach sortiert ihr echte Dinge auf zwei Teller, etwa Tiere aus Holz und Tiere aus Plastik. Zeigt dabei, wie man die Schere hält: Daumen oben, die Schere zeigt vom Körper weg.",
      "note": {
        "mistake": "Die Kinder schneiden mitten durch die Bilder, kleben, bevor sie sortiert haben, oder kleben zwei Bilder in ein Kästchen. Manche drehen das Blatt nicht und schneiden sich in die Finger der Haltehand.",
        "words": "Sag: „Erst schneidest du den langen Streifen ab, dann die kleinen Bilder.“ Vor dem Kleben: „Leg alle Bilder zuerst hin. Stimmt es? Dann kleben.“ Frag: „Warum gehört das Bild hierher?“ Lass das Kind den Grund sagen.",
        "watch": "Bei „Ausschneiden und Aufkleben“ hat das leichtere Blatt zwei Gruppen mit je zwei Bildern, das Blatt für alle drei Gruppen, das schwerere zwei Gruppen mit je vier Bildern aus zwei Streifen. Bei „Zwei Gruppen“ sind es drei, vier und fünf Bilder pro Gruppe. Die Bilder kommen aus einem Thema, das wechselt. Achte auf die Schere: Wer noch nicht schneiden kann, reißt die Bilder aus, und du hilfst beim Ausschneiden."
      }
    },
    "K:category-odd-one-out": {
      "title": "Was passt nicht?",
      "objective": "Die Kinder vergleichen die Bilder einer Reihe, finden das eine, das anders ist, kreisen es ein und sagen, warum es nicht dazupasst.",
      "routine": "Legt in die Mitte drei Löffel und eine Gabel, dann drei Bauklötze und einen Ball. Die Handpuppe fragt: „Was passt nicht?“ Das Kind nimmt es heraus und sagt den Grund. Dann bauen die Kinder selbst Reihen mit einem Kuckucksei für die anderen; wer es findet, darf die nächste Reihe legen.",
      "note": {
        "mistake": "Die Kinder kreisen das Bild ein, das ihnen am besten gefällt, oder das erste in der Reihe. Wenn das andere Tier ähnlich aussieht, übersehen sie es. Manche kreisen zwei Bilder ein.",
        "words": "Sag: „Schau alle Bilder in der Reihe an, von links nach rechts. Welche sind gleich? Welches ist anders?“ Frag nach dem Einkreisen: „Warum passt es nicht?“ Ein guter Satz ist: „Das ist ein …, die anderen sind …“",
        "watch": "Das leichtere Blatt hat vier Reihen mit vier Bildern, das Blatt für alle vier Reihen mit fünf, das schwerere fünf Reihen mit sechs Bildern. Die Bilder kommen aus einem Thema, das wechselt. In jeder Reihe gibt es genau ein Bild, das anders ist. Achte darauf, ob das Kind die Reihe ganz anschaut und den Grund nennen kann, nicht nur einkreist."
      }
    },
    "K:opposites": {
      "title": "Gegensätze: groß und klein, heiß und kalt",
      "objective": "Die Kinder finden zu einem Bild das Bild, das das Gegenteil zeigt, verbinden die beiden und sagen das Wortpaar (etwa heiß und kalt, voll und leer, schwer und leicht).",
      "routine": "Gegensatz-Kiste: Ein Eiswürfel und eine Wärmflasche, ein volles und ein leeres Glas, eine Feder und ein Stein, ein Kuscheltier und ein Bauklotz. Die Kinder fühlen, heben, schauen und sagen: „Die Feder ist leicht, der Stein ist schwer.“ Dann spielt ihr Gegensätze mit dem Körper: groß machen, klein machen, schnell gehen, langsam gehen.",
      "note": {
        "mistake": "Die Kinder verbinden zwei Bilder, die zusammengehören (Saft und Glas), statt Gegenteile. Gesichter für fröhlich und traurig verwechseln sie, wenn sie nicht genau schauen. Die Wörter können sie nicht lesen.",
        "words": "Lies das Wort zu jedem Bild vor und zeig darauf: „Heiß. Was ist das Gegenteil von heiß?“ Sag das Paar im ganzen Satz: „Das Feuer ist heiß, die Schneeflocke ist kalt.“ Frag umgekehrt: „Und wenn etwas nicht kalt ist?“",
        "watch": "Das leichtere Blatt hat vier Gegensatzpaare (etwa heiß – kalt, fröhlich – traurig, voll – leer), das Blatt für alle sechs (dazu etwa weich – hart, süß – sauer, schnell – langsam). Unter den Bildern stehen die Wörter; lies sie vor. Achte darauf, ob das Kind das Gegenteil auch sagt, ohne das Bild zu sehen; das ist das Ziel."
      }
    },
    "K:two-meanings#teekesselchen-vorschule": {
      "title": "Teekesselchen: ein Wort, zwei Bilder",
      "objective": "Die Kinder hören ein Wort mit zwei Bedeutungen und verbinden die zwei Bilder, die gleich heißen (die Schnecke im Garten und die Schnecke vom Bäcker); auf dem schwereren Blatt malen sie die andere Bedeutung selbst.",
      "routine": "Spielt das Teekesselchen-Spiel: Du hast zwei Dinge in einem Beutel, ein Blatt Papier und ein Blatt vom Baum. Du sagst: „Mein Teekesselchen raschelt, und mein Teekesselchen kann man bemalen.“ Die Kinder raten. Dann holt ihr echte Paare dazu: einen Nagel und einen Fingernagel, eine Zimtschnecke und ein Schneckenhaus.",
      "note": {
        "mistake": "Die Kinder verbinden zwei Bilder, die zusammengehören (Hammer und Nagel), statt zwei, die gleich heißen. Beim Bild ohne Partner suchen sie trotzdem einen und verbinden es mit irgendetwas. Manche kennen die zweite Bedeutung nicht (Hahn als Wasserhahn).",
        "words": "Zeig auf ein Bild links und sag das Wort: „Hahn.“ Frag: „Wo ist noch ein Hahn? Ein ganz anderer, der aber genauso heißt?“ Erkläre: „Teekesselchen sind Wörter mit zwei Bedeutungen.“ Beim Bild ohne Partner: „Wie heißt dieses Bild? Gibt es dazu ein zweites?“",
        "watch": "Das leichtere Blatt hat vier Teekesselchen-Paare, das Blatt für alle vier Paare und rechts ein Bild ohne Partner; das schwerere hat drei Paare, ein Bild ohne Partner und unten ein Bild, zu dem das Kind die andere Bedeutung malt (zum Beispiel beim Vogel Strauß den Blumenstrauß). Die Wörter und Bedeutungen stehen auf der Seite für die Erwachsenen. Sammelt neue Teekesselchen der Kinder an einer Wand."
      }
    },
    "K:picture-dictionary": {
      "title": "Im Bildwörterbuch suchen",
      "objective": "Die Kinder hören auf den ersten Laut eines Bildwortes und finden die Seite im Bildwörterbuch, auf der es steht; jede Seite hat einen Buchstaben und ein Bild (A wie Affe).",
      "routine": "Schaut gemeinsam ein echtes Bildwörterbuch oder ein ABC-Buch an: Auf jeder Seite stehen ein Buchstabe und Bilder, die so anfangen. Dann spielt „Ich sehe was, was du nicht siehst, und das fängt mit Mmm an“. Zum Schluss legt jedes Kind einen Gegenstand aus dem Raum auf die passende ABC-Karte am Boden.",
      "note": {
        "mistake": "Die Kinder hören auf das Ende des Wortes oder kreisen die Seite mit dem Bild ein, das inhaltlich passt (Ente zu Hahn). Buchstabennamen verwirren: Bei „Em“ statt „mmm“ hören sie ein E.",
        "words": "Sprich das Bildwort am Anfang jeder Reihe und dehne den ersten Laut: „Ggggurke.“ Frag: „Was hörst du am Anfang?“ Dann: „Auf welcher Seite steht ein Bild, das auch so anfängt?“ Sag immer den Laut, nicht den Buchstabennamen.",
        "watch": "Das leichtere Blatt hat fünf Reihen mit zwei Seiten zur Wahl, das Blatt für alle sechs Reihen mit drei Seiten. Auf dem schwereren sind es fünf Reihen mit drei Seiten, und unten malt das Kind ein neues Bild für eine der Seiten. Das Kind muss den Buchstaben nicht lesen können: Das Bild auf der Seite hilft. Achte darauf, ob es den ersten Laut abtrennen kann."
      }
    },
    "K:book-parts": {
      "title": "Ein Buch von vorn bis hinten: Titelbild und Rückseite",
      "objective": "Die Kinder kennen die Teile eines Buches (Titelbild vorn, Seiten, Buchrücken, Rückseite), zeigen sie an einem echten Bilderbuch und kreisen auf dem Blatt den Teil ein, nach dem gefragt wird.",
      "routine": "Setzt euch mit einem Stapel Bilderbücher in die Leseecke. Du zeigst an einem Buch das Titelbild, schlägst es auf, zeigst den Buchrücken und die Rückseite mit dem kurzen Text. Dann bekommt jedes Kind ein Buch: „Zeig mir den Buchrücken! Zeig mir das Titelbild!“ Zum Schluss stellt ihr die Bücher ins Regal und schaut, was man dann noch sieht: nur den Rücken.",
      "note": {
        "mistake": "Die Kinder verwechseln die Rückseite mit dem Titelbild, weil beide außen sind, oder halten den Buchrücken für eine Seite. Beim Nummerieren auf dem schwereren Blatt fangen sie mit der Seite an, die ihnen am besten gefällt.",
        "words": "Halte während des Blattes ein echtes Buch in der Hand. Lies die Frage vor und zeig mit: „Wo siehst du, wie das Buch heißt? Da ist auch ein großes Bild.“ Benutze immer dieselben Wörter: Titelbild, Seiten, Buchrücken, Rückseite. Frag: „Was schaust du zuerst an, wenn du ein neues Buch bekommst?“",
        "watch": "Das leichtere Blatt hat vier Fragen mit je zwei Bildern zur Wahl, das Blatt für alle vier Fragen mit allen vier Teilen. Auf dem schwereren beantwortet das Kind zwei Fragen, nummeriert, was es zuerst, dann und zum Schluss anschaut (Titelbild, Seiten, Rückseite), und gestaltet ein eigenes Titelbild mit seinem Lieblingsbild aus einem Buch. Achte beim Vorlesen in der Woche darauf, wer das Buch richtig herum hält und vorn anfängt."
      }
    },
    "K:left-to-right": {
      "title": "Von links nach rechts, von oben nach unten",
      "objective": "Die Kinder zeigen beim Vorlesen mit dem Finger auf jedes Wort, von links nach rechts und Zeile für Zeile, und erfahren, wo ein Satz anfängt und wo er aufhört.",
      "routine": "Lies ein großes Bilderbuch und fahr mit dem Finger unter dem Text mit. Dann legt ihr einen Satz aus Bildkarten auf den Boden (Oma – backt – Kuchen), und ein Kind hüpft beim Vorlesen von Karte zu Karte, immer von links nach rechts. Am Ende der Reihe springt es zurück an den Anfang der nächsten. Ein grüner Punkt zeigt den Anfang, ein roter das Ende.",
      "note": {
        "mistake": "Die Kinder zeigen schneller oder langsamer, als du liest, oder springen auf die Bilder. Am Ende einer Zeile fahren sie zurück, statt an den Anfang der nächsten zu gehen. Lange Wörter bekommen zwei Fingertipper.",
        "words": "Sag: „Dein Finger ist mein Lesefinger. Er wartet auf jedes Wort.“ Lies langsam und mach zwischen den Wörtern eine kleine Pause. Am Zeilenende: „Wo geht es weiter? Ganz links, in der nächsten Zeile.“ Das Kind muss die Wörter nicht lesen können.",
        "watch": "Auf dem leichteren Blatt stehen vier Sätze, das Kind zeigt mit und fährt den Pfeil unter jedem Satz nach. Auf dem Blatt für alle sind es drei Sätze; das Kind malt den Anfangspunkt grün und den Endpunkt rot und fährt den gestrichelten Weg zurück an den Anfang der nächsten Zeile. Auf dem schwereren malt es unter jedes Wort einen Punkt. Die Sätze haben fünf bis sieben Wörter. Achte darauf, ob der Finger mit deiner Stimme Schritt hält."
      }
    },
    "K:story-questions#geschichte-hoeren-vorschule": {
      "title": "Eine Geschichte hören und verstehen",
      "objective": "Die Kinder hören die Geschichte „Hoppel und der Ball“, kreuzen die drei Bilder an, die darin vorkommen, beantworten auf den schwereren Stufen zwei Fragen mit einem Bild und malen, wie die Geschichte ausgeht.",
      "routine": "Ein Ball liegt in der Kreismitte: „Was könnte mit diesem Ball passieren?“ Du liest die Geschichte zweimal vor; beim zweiten Mal halten die Kinder einen Daumen hoch, sobald ein Tier vorkommt. Dann spielen zwei Kinder die Geschichte mit Kuscheltieren nach, die anderen erzählen dazu. Das Blatt kommt danach oder am nächsten Tag.",
      "note": {
        "mistake": "Vorschulkinder erzählen oft ihre eigene Geschichte weiter: Wer selbst einen Hasen hat, kreuzt ihn an, auch wenn er nicht vorkommt. Bei „Wo lag der Ball?“ zeigen viele auf den Ort, der zuletzt genannt wurde. Ein Kind, das in der Gruppe still bleibt, hat die Geschichte nicht unbedingt verpasst.",
        "words": "Vor dem Vorlesen: „Ich lese euch eine Geschichte vor. Spitzt die Ohren: Wer kommt darin vor?“ Nach dem ersten Vorlesen: „Wer war dabei? Zeig es mit dem Kuscheltier.“ Nach dem zweiten: „Hoppel hat an vielen Stellen gesucht. An welcher Stelle hat er den Ball gefunden?“ Lob das Zuhören, nicht das schnelle Ankreuzen.",
        "watch": "Den Vorlesetext und die zwei Fragen („Wer hat Hoppel geholfen?“, „Wo lag der Ball?“) findest du auf der Seite für die Erwachsenen. Das leichtere Blatt reicht für Kinder, die gerade erst in der Vorschulgruppe sind: sechs Bilder, drei kommen vor. Die Fragen auf dem Blatt für alle stellst du einzeln am Tisch, nicht in der ganzen Gruppe. Das gemalte Ende auf dem schwereren Blatt darf das Kind erfinden; es erzählt es dir, du schreibst einen Satz dazu."
      }
    },
    "K:story-who-where#zur-geschichte-malen-vorschule": {
      "title": "Zu einer Geschichte malen: So stelle ich es mir vor",
      "objective": "Die Kinder hören eine Geschichte, in der ein Ort genau beschrieben wird, kreuzen an, was darin vorkommt, malen den Ort, wie sie ihn sich vorstellen, und erklären ihr Bild in der Gruppe.",
      "routine": "Die Kinder legen sich auf Decken und schließen die Augen. Du liest „Ein Bett für den Winter“ langsam vor. Danach sagt jedes Kind ein Ding, das es in seinem Kopf gesehen hat, und legt passendes Naturmaterial aus einem Korb in die Mitte (Laub, Äpfel, einen Stein). Beim zweiten Vorlesen stehen die Kinder auf, wenn ihr Ding vorkommt.",
      "note": {
        "mistake": "Die Kinder malen, was sie mit Herbst oder Igeln verbinden, nicht was die Geschichte sagt, oder kreuzen alles an, was zur Natur passt. Manche malen den ganzen Weg des Igels in vielen kleinen Bildern statt eines Ortes.",
        "words": "Sag vor dem Vorlesen: „Mach einen Film in deinem Kopf. Was siehst du?“ Frag beim Malen: „Kommt das in der Geschichte vor, oder hast du es dazuerfunden?“ Erlaube Erfundenes: „Du darfst mehr malen, als in der Geschichte steht. Aber was darin vorkommt, gehört auf dein Bild.“",
        "watch": "Den Vorlesetext findest du auf der Seite für die Erwachsenen; lies ihn zweimal und langsam. Auf dem leichteren Blatt kreuzt das Kind an und malt den Ort; auf dem Blatt für alle soll alles Angekreuzte im Bild sein. Es zählt, ob die Dinge aus der Geschichte im Bild sind, nicht wie schön gemalt ist. Lass jedes Kind sein Bild mit einem Satz erklären: „Hier ist …, weil in der Geschichte …“"
      }
    },
    "K:pictures-and-words#bilderbuchkino-vorschule": {
      "title": "Bilderbuchkino: Bild, Text und Ton",
      "objective": "Die Kinder erleben eine Bildergeschichte als Bilderbuchkino, machen die Geräusche dazu, verbinden jedes Bild mit seinem Geräusch und finden auf großen Bildern, was das Bild zeigt, der Text aber nicht sagt.",
      "routine": "Bilderbuchkino: Die Bilder der Geschichte werden groß gezeigt (Beamer oder großes Buch), du liest zu jedem Bild den Text, die Kinder machen die Geräusche: Regen mit den Fingerspitzen auf dem Boden, Bellen, Platschen, die Türklingel. Beim zweiten Durchgang zeigst du ein Bild ohne Text; die Kinder machen das Geräusch und erzählen, was sie sehen.",
      "note": {
        "mistake": "Im Bilderbuchkino rufen die Kinder alles, was sie sehen, durcheinander, und hören den Text nicht mehr. Auf dem Blatt ziehen sie die Linie zum Geräusch, das ihnen am besten gefällt, oder zum ersten Zeichen, das sie erkennen. Was das Bild mehr zeigt als der Text, verstehen viele erst, wenn du es einmal vormachst.",
        "words": "Vereinbart ein Zeichen: Hand auf den Mund heißt zuhören, Hand hoch heißt erzählen. „Erst höre ich die Geschichte, dann mache ich das Geräusch.“ Zu einem großen Bild: „Ich lese euch vor, was hier steht. Und jetzt schauen wir: Was ist auf dem Bild, das ich nicht vorgelesen habe?“ Mach es einmal selbst vor, bevor die Kinder suchen.",
        "watch": "Die Bilder zum Zeigen und den Vorlesetext findest du bei den Seiten für die Erwachsenen. Auf dem leichteren Blatt verbindet das Kind nur Bild und Geräusch; auf dem Blatt für alle kreist es auf zwei großen Bildern ein, was nur das Bild zeigt; auf dem schwereren erfindet es zum letzten Bild ein Geräusch und malt es. Richtig ist beim Einkreisen alles, was der Text nicht nennt. Ein Kind, das nichts einkreist, fragst du: „Was siehst du hier?“, und lässt es zeigen."
      }
    },
    "K:story-sequencing#bildergeschichte-ordnen": {
      "title": "Bildergeschichte ordnen",
      "objective": "Die Kinder schauen genau, was sich von Bild zu Bild verändert, bringen die Bilder einer kurzen Geschichte in die richtige Reihenfolge und schreiben 1, 2, 3 (und 4) auf die Schildchen.",
      "routine": "Spannt im Raum eine Wäscheleine. Ihr spielt etwas in drei Schritten vor (ein Kind pflanzt einen Samen, gießt, eine Blume wächst) und macht von jedem Schritt ein Foto oder malt ihn. Die Bilder hängen durcheinander an der Leine; die Kinder hängen sie um, bis die Geschichte stimmt, und erzählen sie mit „zuerst, dann, zum Schluss“.",
      "note": {
        "mistake": "Die Kinder nummerieren von links nach rechts, so wie die Bilder hängen, ohne auf die Geschichte zu achten. Manche schauen nur auf die Figur und übersehen das eine Ding, das sich von Bild zu Bild verändert.",
        "words": "Sag: „Auf jedem Bild ist fast alles gleich. Nur ein Ding verändert sich. Zeig es mir.“ Frag: „Was war am Anfang? Was kommt dann?“ Lass das Kind die Geschichte mit dem Finger auf den Bildern erzählen, bevor es die Zahlen schreibt.",
        "watch": "Auf dem leichteren Blatt gibt es zwei Geschichten mit je drei Bildern, auf dem Blatt für alle zwei Geschichten mit je vier Bildern, auf dem schwereren drei Geschichten mit je vier Bildern. Die Zahlen schreibt das Kind auf die Schildchen unter den Bildern; wer die Zahl noch nicht schreiben kann, malt so viele Punkte, und eine gespiegelte Zahl ist hier kein Fehler. Achte darauf, ob das Kind begründen kann: „Hier ist es noch …, also ist das zuerst.“"
      }
    },
    "K:story-sequencing#zuerst-dann-zum-schluss": {
      "title": "Zuerst, dann, zum Schluss",
      "objective": "Die Kinder schneiden die Bilder einer Geschichte aus, kleben sie in der richtigen Reihenfolge über „Zuerst“, „Dann“ und „Zum Schluss“ und erzählen die Geschichte mit diesen Wörtern.",
      "routine": "Macht zusammen ein Butterbrot und sprecht jeden Schritt: „Zuerst nehme ich das Brot. Dann streiche ich Butter darauf. Zum Schluss lege ich Käse darauf.“ Die Kinder machen es nach und sagen die Wörter mit. Danach bewegen sich alle: „Zuerst stehen wir auf, dann drehen wir uns, zum Schluss setzen wir uns.“",
      "note": {
        "mistake": "Die Kinder kleben die Bilder in der Reihenfolge ein, in der sie sie ausgeschnitten haben. Auf den schwereren Blättern vermischen sie die zwei Geschichten oder kleben ein Bild an die falsche Leine.",
        "words": "Sag: „Leg alle Bilder zuerst hin, ohne Kleber. Erzähl mir die Geschichte: Zuerst …, dann …, zum Schluss …“ Erst wenn die Geschichte stimmt, wird geklebt. Bei zwei Geschichten: „Schau auf das Zeichen an der Leine. Welche Bilder gehören zu diesem Zeichen?“",
        "watch": "Das leichtere Blatt hat eine Geschichte mit drei Bildern. Auf dem Blatt für alle sind es zwei Geschichten mit drei Bildern, jede an einer eigenen Leine mit einem Zeichen. Auf dem schwereren sind es zwei Geschichten mit vier Bildern und den Wörtern Zuerst, Dann, Danach, Zum Schluss. Die Wörter liest du vor. Achte darauf, ob das Kind die Geschichte danach mit den Ordnungswörtern erzählt; das ist wichtiger als das Kleben."
      }
    },
    "K:new-word-in-a-story": {
      "title": "Ein neues Wort aus dem Bilderbuch",
      "objective": "Die Kinder hören einen Satz mit einem neuen Wort, erschließen aus dem Satz, was gemeint ist, kreisen das passende Bild ein und benutzen das Wort selbst.",
      "routine": "Bring einen echten Gegenstand mit, den die Kinder noch nicht kennen (ein Fernglas, einen Kompass, ein Stethoskop), in einem Fühlsäckchen. Die Kinder tasten und raten. Dann erzählst du eine kleine Geschichte, in der das Ding vorkommt, und fragst: „Was macht man damit?“ Erst danach zeigst du es und alle sprechen das Wort und klatschen seine Silben.",
      "note": {
        "mistake": "Die Kinder kreisen ein Bild ein, das sie kennen, statt im Satz nach dem Hinweis zu suchen. Ähnliche Dinge verwechseln sie (Harfe und Xylophon, Kompass und Uhr). Das neue Wort sprechen sie nach, benutzen es aber am nächsten Tag nicht mehr.",
        "words": "Lies den Satz vor und betone das neue Wort. Frag: „Was kann das sein? Was hilft uns im Satz?“ („Sie zupft die Saiten mit den Fingern.“) Danach: „Sag das Wort mit mir. Klatsch die Silben: Hän-ge-mat-te.“ Benutze das Wort in den nächsten Tagen selbst und frag nach.",
        "watch": "Die Sätze stehen auf der Seite für die Erwachsenen. Das leichtere Blatt hat vier Sätze mit zwei Bildern zur Wahl, das Blatt für alle fünf mit drei Bildern, das schwerere vier mit drei Bildern und unten Platz, ein neues Wort zu malen. Die Wörter sind etwa Vogelscheuche, Harfe, Akkordeon, Fernglas, Hängematte, Kompass. Sammle die neuen Wörter mit Bild an einer Wortwand und spielt mit ihnen „Ich sehe was“."
      }
    },
    "K:pre-writing-strokes#immer-rundherum": {
      "title": "Immer rundherum: Kreise und Kringel",
      "objective": "Die Kinder spuren Kreise immer gleich herum nach, wie beim o, und spuren Kringel in Bildern nach: Schnecke, Lutscher, Schleife, Brezel und Windrad.",
      "routine": "Rührt in einer großen Schüssel mit einem Kochlöffel Teig oder Wasser: immer rundherum. Dann malen die Kinder mit beiden Armen große Kreise in die Luft, mit Kreide auf den Boden und zuletzt mit dem Finger auf den Tisch. Zum Schluss rollt ihr Knete zu langen Würsten und legt sie zu Schnecken.",
      "note": {
        "mistake": "Die Kinder fangen den Kreis unten an, drehen mal links, mal rechts herum oder schließen den Kreis nicht. Bei der Schnecke springen sie von einer Runde in die nächste, statt der Linie zu folgen.",
        "words": "Zeig auf den Punkt: „Hier fängst du an, oben. Dann rundherum wie beim o, bis du wieder oben bist.“ Bei den Kringeln: „Fahr die Linie ganz langsam, Runde für Runde, bis in die Mitte.“ Lob, wenn der Kreis geschlossen ist: „Der Kreis ist zu, wie eine Tür.“",
        "watch": "Bei „Immer rundherum“ fängt das Kind an jedem Punkt an und spurt immer gleich herum. Auf der „Kringel-Galerie“ spurt es Schnecke, Lutscher, Schleife, Brezel und Windrad nach. Bei beiden zeigt jede Stufe Bilder zum Nachspuren: das leichtere Blatt einfachere Bilder mit weniger Linien, das schwerere mehr und kleinere Kringel. Achte auf die Drehrichtung und darauf, dass die Hand locker bleibt."
      }
    },
    "K:pre-writing-strokes#schleifen-und-spiralen": {
      "title": "Schleifen und Spiralen",
      "objective": "Die Kinder spuren Schleifen, liegende Achten, Spiralen und Wellen in einem Zug nach und zeichnen sie auf dem schwereren Blatt nach der Vorlage selbst.",
      "routine": "Legt mit einem langen Seil eine Spirale auf den Boden; die Kinder gehen sie langsam bis in die Mitte und wieder hinaus. Mit Bändern tanzen sie Schleifen und liegende Achten in die Luft. Zum Schluss fahren sie mit dem Finger eine liegende Acht auf dem Tisch nach, erst langsam, dann schneller, ohne anzuhalten.",
      "note": {
        "mistake": "Die Kinder machen aus den Schleifen Kreise, die nebeneinander stehen, oder setzen nach jeder Schleife ab. Bei der Spirale springen sie über die Linie, bei der Acht verlieren sie in der Mitte die Richtung.",
        "words": "Sag: „Der Stift bleibt auf dem Papier, bis die Reihe fertig ist.“ Bei der Schleife: „Hoch, rund und wieder runter, wie ein Purzelbaum.“ Bei der Acht: „Fahr in der Mitte durch die Kreuzung und dann auf die andere Seite.“",
        "watch": "Auf beiden Blättern sind auf der leichteren Stufe alle Wiederholungen gestrichelt; auf dem Blatt für alle folgt auf die durchgezogene Vorlage eine gestrichelte Spur; auf dem schwereren spurt das Kind einmal nach und zeichnet dann ab jedem Startpunkt selbst. Bei „Schwungübungen“ hat das leichtere Blatt sanfte Schwünge, das schwerere Schleifen und Burgmauern. Achte auf gleichmäßige Größe und darauf, dass die Linie nicht abreißt."
      }
    },
    "K:pre-writing-strokes#formen-nachspuren": {
      "title": "Kreis, Quadrat und Dreieck nachspuren",
      "objective": "Die Kinder spuren Kreise, Quadrate, Dreiecke und Rauten am richtigen Startpunkt nach und finden die Formen in einem Bild wieder, einer Rakete am Himmel.",
      "routine": "Formen-Fühlbeutel: Die Kinder tasten Holzformen und sagen, ob es ein Kreis, ein Quadrat oder ein Dreieck ist. Dann legen sie die Formen mit Seilen groß auf den Boden und gehen sie ab: beim Quadrat erst nach unten, an jeder Ecke Halt. Zum Schluss sucht ihr Formen im Raum: Die Uhr ist ein Kreis, das Fenster ein Quadrat.",
      "note": {
        "mistake": "Die Kinder runden die Ecken ab, sodass aus dem Quadrat ein Kreis wird, oder fangen irgendwo an. Bei der Raute zeichnen sie ein schiefes Viereck. Auf der Rakete malen sie alle Formen aus statt nur die Kreise.",
        "words": "Sag beim Kreis: „Oben anfangen und rundherum nach links.“ Beim Quadrat: „Oben links anfangen, zuerst nach unten. An jeder Ecke halt!“ Beim Dreieck: „Oben an der Spitze anfangen.“ Benenne die Form immer mit: „Du hast ein Dreieck gemacht, es hat drei Ecken.“",
        "watch": "Bei „Kreise, Quadrate und Dreiecke“ ist auf dem leichteren Blatt jede Form gestrichelt; auf dem Blatt für alle folgen auf die Vorlage gestrichelte Formen; auf dem schwereren spurt das Kind einmal nach und zeichnet die Formen dann ab jedem Startpunkt selbst. Bei der „Formen-Rakete“ spurt es alle Formen der Rakete und am Himmel nach und malt dann jeden Kreis aus; das schwerere Bild hat mehr Teile. Achte auf die Ecken."
      }
    },
    "K:pre-writing-strokes#gross-mittel-klein": {
      "title": "Groß, mittel, klein: genau nachspuren",
      "objective": "Die Kinder spuren dasselbe Bild in drei Größen nach (groß, mittel, klein), führen den Stift dabei immer genauer und spuren ein Weihnachtsbild mit Kugeln und Sternen nach.",
      "routine": "Malt mit Wasser und einem breiten Pinsel große Kreise an die Hauswand oder auf die Pflastersteine, dann mit Kreide mittlere auf den Boden und zuletzt kleine mit dem Finger auf den Tisch. Dieselbe Bewegung wird immer kleiner. Zum Schluss legt ihr drei Tannenzapfen oder Kugeln nach Größe in eine Reihe.",
      "note": {
        "mistake": "Beim kleinen Bild malen die Kinder über die Linie hinaus, weil sie dieselbe große Bewegung machen. Manche spuren zuerst das kleine Bild, weil es am schnellsten geht. Beim Weihnachtsbild lassen sie die Kugeln und Sterne offen.",
        "words": "Sag: „Erst groß, dann mittel, dann klein. Beim kleinen Bild wird deine Bewegung ganz klein und langsam.“ Beim Weihnachtsbild: „Fahr jede Kugel ganz herum, bis du wieder am Anfang bist.“ Lob genaues Arbeiten: „Beim kleinen Stern bist du auf der Linie geblieben.“",
        "watch": "Bei „Groß, mittel, klein“ spurt das Kind in jeder Reihe erst das große, dann das mittlere, dann das kleine Bild nach. Bei „Heiligabend“ spurt es den Baum, die Geschenke, den Sessel, das Fenster und den Teppich nach, dann jede Kugel und jeden Stern ganz herum. Das leichtere Blatt hat einfachere Bilder und weniger Linien, das schwerere mehr und kleinere Teile. Achte darauf, wie das Kind bei den kleinen Bildern das Tempo verringert."
      }
    },
    "K:how-many-words": {
      "title": "Wie viele Wörter hat der Satz?",
      "objective": "Die Kinder hören einen Satz, sprechen ihn nach, klatschen bei jedem Wort einmal und malen für jedes Wort ein Kästchen an; sie erfahren, dass ein Satz aus Wörtern besteht.",
      "routine": "Satzschlange: Du sagst einen Satz („Der Hund bellt.“), und für jedes Wort stellt sich ein Kind in die Reihe. Die Kinder sagen nacheinander ihr Wort. Dann wird der Satz länger („Der große Hund bellt laut.“), und neue Kinder kommen dazu. Zum Schluss legt jedes Kind für jedes Wort eines Satzes einen Baustein in eine Reihe.",
      "note": {
        "mistake": "Die Kinder klatschen Silben statt Wörter (E-le-fant bekommt drei Klatscher) oder überhören kleine Wörter wie „der“, „mit“ und „ein“. Lange Wörter wie Feuerwehrauto halten sie für mehrere Wörter.",
        "words": "Sprich den Satz langsam und mach zwischen den Wörtern eine kleine Pause. Sag: „Wir klatschen jetzt bei jedem Wort einmal, nicht bei jeder Silbe.“ Zähl danach mit den Fingern: „Der – Ball – rollt. Drei Wörter.“ Frag bei Fehlern: „Hast du das kleine Wort ‚der‘ gehört?“",
        "watch": "Die Sätze stehen auf der Seite für die Erwachsenen; jede Stufe hat fünf. Auf dem leichteren Blatt haben die Sätze zwei oder drei Wörter, auf dem Blatt für alle drei bis fünf, auf dem schwereren vier bis sechs, und darin stecken lange Wörter wie Eichhörnchen oder Feuerwehrauto, die nur einen Klatscher bekommen. Das Kind malt die Kästchen von links nach rechts an. Achte darauf, wer Wörter und Silben schon auseinanderhält."
      }
    },
    "K:long-and-short-words": {
      "title": "Lange Wörter, kurze Wörter",
      "objective": "Die Kinder sprechen und klatschen zwei Bildwörter und kreisen das längere Wort ein, auch wenn das Ding klein ist; sie hören, dass die Länge eines Wortes nichts mit der Größe des Dinges zu tun hat.",
      "routine": "Holt einen Spielzeugwal und eine Kerze (oder einen großen Ball und eine Tomate). Frag: „Was ist größer? Und welches Wort ist länger?“ Klatscht beide Wörter: Wal hat einen Klatscher, Ker-ze zwei. Dann sucht jedes Kind ein Ding im Raum, klatscht es, und ihr ordnet die Dinge in einer Reihe vom kürzesten zum längsten Wort.",
      "note": {
        "mistake": "Die Kinder kreisen das größere Ding ein (den Wal statt der Kerze). Andere sprechen das Wort anders als gemeint (Pferdchen statt Pferd) und kommen auf andere Silben.",
        "words": "Sprich jedes Bildwort vor, das Kind spricht genau dieses Wort nach und klatscht. Sag: „Wir hören auf das Wort, nicht auf das Ding. Wer mehr klatscht, ist das längere Wort.“ Auf dem schwereren Blatt: „Welches Wort hat die wenigsten Klatscher? Da kommt die 1 hin.“",
        "watch": "Auf dem leichteren Blatt stehen sechs Reihen mit einem Wort aus einer Silbe und einem aus drei. Auf dem Blatt für alle stehen sechs Reihen mit einer und zwei Silben, und oft ist das große Ding das kurze Wort. Auf dem schwereren schreibt das Kind in vier Reihen 1, 2 und 3 unter das kürzeste, mittlere und längste Wort. Achte darauf, ob das Kind sich vom Bild lösen kann; das ist der Kern der Übung."
      }
    },
    "K:two-words-make-one": {
      "title": "Zwei Wörter, ein neues Wort",
      "objective": "Die Kinder setzen zwei Wörter zu einem neuen zusammen (Fuß und Ball – Fußball) und kreisen das Bild ein; auf dem schwereren Blatt zerlegen sie ein langes Wort in seine zwei Teile.",
      "routine": "Wörterbaustelle: Zwei Kinder halten je ein Bild hoch (Sonne, Blume). Sie gehen aufeinander zu und sagen ihre Wörter immer schneller, bis sie sich treffen: „Sonnenblume!“ Dann geht es rückwärts: Ein Kind ruft „Schneemann!“, und zwei Kinder zeigen die Teile. Erfindet auch lustige Wörter wie Bananenauto.",
      "note": {
        "mistake": "Die Kinder kreisen ein Bild ein, das zu einem der Wörter passt (beim Eisbär das Eis). Auf dem schwereren Blatt kreisen sie nur ein Bild ein oder eines, das zum langen Wort passt, aber kein Teil davon ist.",
        "words": "Sprich beide Wörter deutlich mit einer Pause: „Vogel … Haus.“ Dann: „Sag sie schnell hintereinander. Was wird daraus?“ Auf dem schwereren Blatt: „Sag Eisbär. Welche zwei Wörter hörst du darin?“ Klatscht die Wörter: bei jedem Teil einmal.",
        "watch": "Das leichtere Blatt hat vier Reihen mit zwei Bildern zur Wahl, das Blatt für alle vier Reihen mit drei Bildern, darunter auch andere zusammengesetzte Wörter (etwa Hausschuh). Auf dem schwereren steht links das lange Wort, und das Kind kreist beide Bilder ein, aus denen es gebaut ist. Die Wörter sind etwa Fußball, Sonnenblume, Vogelhaus, Eisbär und Seestern. Achte darauf, wer die Teile auch umgekehrt heraushört."
      }
    },
    "K:count-syllables#silben-klatschen": {
      "title": "Silben klatschen und zählen",
      "objective": "Die Kinder sprechen jedes Bildwort, klatschen seine Silben und schreiben die Zahl der Silben neben das Bild.",
      "routine": "Silbenlauf: Jedes Kind sagt seinen Namen und macht bei jeder Silbe einen Schritt nach vorn (Le-o-nie, drei Schritte). Dann holt jeder ein Ding aus der Bauecke und klatscht es: Bau-klotz, Au-to, Ball. Ihr legt die Dinge auf drei Teppichfliesen mit einem, zwei und drei Punkten.",
      "note": {
        "mistake": "Die Kinder klatschen schneller, als sie sprechen, oder klatschen Laute statt Silben. Bei Wörtern mit einer Silbe schreiben sie 2, weil ihnen ein Klatscher zu wenig vorkommt. Manche nennen das Bild anders (Teddy statt Bär) und zählen dann richtig, aber für das falsche Wort.",
        "words": "Benenne jedes Bild zuerst und lass es nachsprechen. Sag: „Sprich es langsam, wie ein Roboter, und klatsch bei jedem Teil.“ Hilf mit dem Kinn: „Leg die Hand unter das Kinn. Bei jeder Silbe geht der Mund auf.“ Dann: „Wie oft hast du geklatscht? Schreib die Zahl.“",
        "watch": "Das leichtere Blatt hat sechs Bilder, das Blatt für alle und das schwerere je acht, mit kurzen und langen Wörtern. Das Kind schreibt die Zahl; wer die Zahl noch nicht schreiben kann, malt so viele Punkte. Achte darauf, ob das Kind beim Klatschen spricht: Silben werden gesprochen, nicht nur geklatscht."
      }
    },
    "K:count-syllables#nach-silben-sortieren": {
      "title": "Nach Silben sortieren",
      "objective": "Die Kinder klatschen jedes Bildwort und verbinden es mit der Zahl seiner Silben: 1, 2 oder 3.",
      "routine": "Stellt drei Körbe auf, mit einem, zwei und drei Klötzen davor. Die Kinder ziehen Gegenstände aus einem Sack (Ball, Löffel, Banane, Buch, Tomate), klatschen sie und legen sie in den passenden Korb. Am Ende zählt ihr: In welchem Korb liegen die meisten Dinge?",
      "note": {
        "mistake": "Die Kinder verbinden nach dem Aussehen (große Dinge mit der 3) oder klatschen ungenau. Beim Verbinden kreuzen sich die Linien, und das Kind landet bei der falschen Zahl.",
        "words": "Benenne jedes Bild und lass es nachsprechen und klatschen. Sag: „Wie viele Klatscher? Fahr mit dem Finger zu dieser Zahl.“ Wenn das Kind unsicher ist: „Leg für jede Silbe einen Finger auf den Tisch.“",
        "watch": "Das leichtere Blatt hat sechs Bilder, zwei für jede Zahl; das Blatt für alle und das schwerere haben neun, drei für jede Zahl. Achte darauf, ob das Kind Wörter mit drei Silben sicher hört; sie sind am schwersten."
      }
    },
    "K:syllable-blend-take-away-swap": {
      "title": "Silbenspiele: zusammensetzen, weglassen, tauschen",
      "objective": "Die Kinder setzen gesprochene Silben zu einem Wort zusammen, lassen den ersten Teil eines langen Wortes weg und tauschen auf dem schwereren Blatt die erste Silbe aus, sodass ein neues Wort entsteht.",
      "routine": "Die Handpuppe spricht nur in Silben: „Möch-test du ei-ne Ba-na-ne?“ Die Kinder sagen das ganze Wort. Dann spielt ihr „Weglassen“: Du sagst „Fußball“ und hältst den Fuß hoch, die Kinder sagen „Ball“. Zum Schluss tauscht ihr Silben: „Rose: Tausch Ro gegen Ho!“ – „Hose!“ Lacht über Quatschwörter, die dabei entstehen.",
      "note": {
        "mistake": "Die Kinder kreisen ein Bild ein, das mit der ersten gehörten Silbe anfängt, ohne das ganze Wort zu bilden. Beim Weglassen sagen sie den ersten Teil statt den Rest, beim Tauschen behalten sie die alte Silbe.",
        "words": "Sprich die Silben mit kleinen Pausen, wie beim Klatschen: „Trom … pe … te.“ Beim Weglassen: „Sag Ohrring. Jetzt sag es ohne Ohr.“ Beim Tauschen: „Sag Glocke. Tausch Glo gegen So.“ Lass das Kind das neue Wort laut sagen, bevor es einkreist.",
        "watch": "Was du sagst, steht Reihe für Reihe auf der Seite für die Erwachsenen. Das leichtere Blatt hat sechs Wörter zum Zusammensetzen aus zwei oder drei Silben. Auf dem Blatt für alle lässt das Kind in sechs Reihen den ersten Teil eines langen Wortes weg (Kuhglocke ohne Kuh). Auf dem schwereren tauscht es in fünf Reihen die erste Silbe aus. Tauschen ist schwer; es genügt, wenn ein Vorschulkind es mit Hilfe schafft."
      }
    },
    "K:tell-an-experience": {
      "title": "Die Erzählhand: Wer? Wo? Was ist passiert?",
      "objective": "Die Kinder malen etwas, das sie erlebt haben, und erzählen es mit der Erzählhand: Für jede Frage (Wer? Wo? Wann? Was ist passiert? Wie hat es dir gefallen?) tippen sie auf einen Finger.",
      "routine": "Zeig die Erzählhand: Auf einen Handschuh habt ihr Zeichen geklebt (Person, Haus, Sonne und Mond, Ausrufezeichen, Herz). Du erzählst selbst ein kleines Erlebnis und tippst bei jedem Teil auf den Finger. Dann erzählen die Kinder im Kreis vom Wochenende; die anderen fragen mit den Fingern nach: „Wo war das?“",
      "note": {
        "mistake": "Die Kinder erzählen nur, was passiert ist, und vergessen, wer dabei war und wo. Manche zählen alles auf, was sie gemacht haben („und dann … und dann …“), ohne das Wichtigste. Andere malen und erzählen etwas aus einem Film statt einem Erlebnis.",
        "words": "Tipp auf den Daumen: „Wer war dabei?“ Auf den Zeigefinger: „Wo war das?“ Auf den Mittelfinger: „Wann war das?“ Auf den Ringfinger: „Was ist passiert?“ Auf den kleinen Finger: „Wie hat es dir gefallen?“ Wiederhole den Satz des Kindes vollständig: „Du warst mit Papa im Schwimmbad.“",
        "watch": "Oben auf dem Blatt sind Bilder als Ideen; das Kind darf auch von etwas ganz anderem erzählen. Auf dem leichteren Blatt sind drei Finger dran (Wer? Wo? Was ist passiert?), auf dem Blatt für alle alle fünf; auf dem schwereren schreibt ein Erwachsener auf, was das Kind erzählt. Achte darauf, wie viele Fragen das Kind ohne deine Hilfe beantwortet."
      }
    },
    "K:describe-and-say-more": {
      "title": "Ich zeige und erzähle",
      "objective": "Die Kinder hören Rätsel mit mehreren Hinweisen, schauen nach jedem Hinweis, welche Bilder noch passen, kreisen das Ding ein, zu dem alles passt, und beschreiben auf dem schwereren Blatt selbst ein Ding.",
      "routine": "Zeige-und-erzähle-Kreis: Jedes Kind bringt ein Ding von zu Hause in einem Beutel mit. Es beschreibt das Ding, ohne es zu zeigen: Farbe, Größe, was man damit macht. Die anderen raten. Erst dann holt das Kind es heraus. Du hilfst mit Fragen: „Ist es weich oder hart? Wo benutzt man es?“",
      "note": {
        "mistake": "Die Kinder kreisen nach dem ersten Hinweis ein Bild ein und hören nicht weiter zu. Beim eigenen Beschreiben nennen sie sofort den Namen des Dinges oder sagen nur eine Farbe.",
        "words": "Lies die Hinweise einzeln vor und mach nach jedem eine Pause: „Es ist ein Tier.“ – „Welche Bilder passen noch?“ – „Es ist ganz langsam.“ – „Und jetzt?“ Beim eigenen Ding: „Sag drei Sachen darüber, aber nicht den Namen.“",
        "watch": "Die Rätsel stehen auf der Seite für die Erwachsenen. Das leichtere Blatt hat vier Rätsel mit zwei Bildern, das Blatt für alle vier mit drei Bildern, das schwerere drei Rätsel mit vier Bildern und unten Platz für ein Ding, das das Kind zeigen und beschreiben will. Erst nach dem letzten Hinweis passt nur ein Bild. Achte darauf, wer schon mit Eigenschaften beschreibt (Farbe, Form, wozu)."
      }
    },
    "K:keep-a-conversation-going": {
      "title": "Fragen, antworten, nachfragen",
      "objective": "Die Kinder hören, was ein Kind erzählt, und wählen die Frage, die beim Thema bleibt und mehr wissen will; auf dem schwereren Blatt erzählen sie selbst, und ein Partnerkind fragt nach.",
      "routine": "Die Handpuppe erzählt: „Ich war gestern im Zoo.“ Die Kinder stellen Fragen dazu. Passt eine Frage nicht zum Thema („Hast du einen Hund?“), schüttelt die Puppe den Kopf: „Das hat nichts mit meinem Zoo zu tun.“ Dann erzählen die Kinder zu zweit; das andere Kind stellt eine Frage, die passt.",
      "note": {
        "mistake": "Die Kinder wählen eine Frage über etwas, das sie selbst interessiert („Hast du eine Katze?“), statt nachzufragen. Beim Partnerspiel erzählen beide gleichzeitig von sich, statt zu fragen.",
        "words": "Lies vor, was das Kind erzählt, und dann die Fragen mit ihrer Nummer. Frag: „Bleibt die Frage beim Thema? Will sie mehr darüber wissen?“ Beim Partnerspiel: „Du hörst zu, dann fragst du nach. Dann bist du dran.“",
        "watch": "Was das Kind erzählt und die Fragen stehen auf der Seite für die Erwachsenen. Das leichtere Blatt hat vier Reihen mit zwei Fragen, das Blatt für alle fünf Reihen mit drei Fragen. Auf dem schwereren sind es vier Reihen mit drei Fragen, dann malt das Kind, wovon es erzählt, und ein Partnerkind fragt nach. Achte im Morgenkreis darauf, wer nachfragt, statt gleich von sich zu erzählen."
      }
    },
    "K:voice-that-fits": {
      "title": "Leise Stimme, laute Stimme",
      "objective": "Die Kinder unterscheiden die Flüsterstimme, die Zimmerstimme und die Draußenstimme und entscheiden für kleine Szenen, welche Stimme passt.",
      "routine": "Probiert die drei Stimmen aus: Flüstern wie eine Maus, Zimmerstimme wie beim Spielen am Tisch, Draußenstimme wie beim Rufen über die Wiese. Ein Lautstärke-Regler aus Pappe (drei Farben) zeigt, welche gerade dran ist. Dann geht ihr durch die Kita: im Schlafraum flüstern, in der Bauecke Zimmerstimme, im Garten rufen.",
      "note": {
        "mistake": "Die Kinder wählen die Stimme nach dem, was sie gern tun (laut beim Spielen), nicht nach dem Ort. Die Zimmerstimme verwechseln sie mit dem Flüstern. Manche denken, laut sei immer schlecht.",
        "words": "Lies jede Szene vor und frag: „Wo bist du? Wer ist noch da? Wie laut darfst du da sein?“ Sag: „Jede Stimme ist gut, wenn sie zum Ort passt. Draußen auf der Wiese darfst du rufen.“",
        "watch": "Die Szenen stehen auf der Seite für die Erwachsenen. Das leichtere Blatt hat vier Szenen und zwei Stimmen (Flüsterstimme, Draußenstimme). Auf dem Blatt für alle kommen die Zimmerstimme und sechs Szenen dazu, auf dem schwereren sind es vier Szenen mit drei Stimmen, und das Kind malt einen Ort, an dem es flüstert. Achte im Alltag darauf, wer seine Stimme selbst anpasst."
      }
    },
    "K:speak-clearly": {
      "title": "Ich fühle mich …, weil …",
      "objective": "Die Kinder hören einen Satz mit Lücke, wählen das Gefühl, das passt, und sagen den ganzen Satz: „Ich fühle mich traurig, weil …“; auf dem schwereren Blatt malen und sagen sie, wie sie sich heute fühlen.",
      "routine": "Gefühlskarten in der Mitte: fröhlich, traurig, wütend, ängstlich, müde. Du machst ein Gesicht vor, die Kinder raten und machen es nach. Dann erzählt die Handpuppe kleine Erlebnisse („Mein Ball ist kaputtgegangen“), und die Kinder sagen den ganzen Satz: „Die Puppe fühlt sich traurig, weil ihr Ball kaputt ist.“",
      "note": {
        "mistake": "Die Kinder nennen das Gefühl, das sie selbst gerade haben, nicht das, das zum Satz passt. Sie sagen nur ein Wort („traurig“) statt den ganzen Satz mit „weil“. Wütend und traurig werden verwechselt.",
        "words": "Lies den Satz und mach an der Lücke eine Pause: „Ich fühle mich …, weil ich heute Geburtstag habe.“ Frag: „Welches Gesicht passt?“ Dann: „Sag den ganzen Satz.“ Wiederhole ihn vollständig, wenn das Kind nur ein Wort sagt.",
        "watch": "Die Sätze stehen auf der Seite für die Erwachsenen. Das leichtere Blatt hat vier Sätze und zwei Gefühle (fröhlich, traurig), das Blatt für alle fünf Sätze mit fröhlich, wütend und ängstlich. Auf dem schwereren sind es fünf Sätze mit vier Gefühlen (dazu müde), dann malt das Kind, wie es sich heute fühlt. Über das eigene Gefühl gibt es kein Falsch; hör zu und frag nach dem Grund."
      }
    },
    "K:ask-for-help": {
      "title": "Wer kann mir helfen? Ich frage nach",
      "objective": "Die Kinder hören kleine Szenen, entscheiden, wer helfen kann (Feuerwehr, Ärztin, Tierarzt, Bäckerin, Erzieherin, Friseur), und üben, freundlich um Hilfe zu bitten.",
      "routine": "Rollenspiel mit Verkleidungen oder Bildkarten: Feuerwehrhelm, Arztkoffer, Bäckermütze. Ein Kind hat ein Problem („Mein Hund hat sich die Pfote verletzt“), ein anderes ist die Helferin. Das erste Kind fragt: „Können Sie mir bitte helfen?“ Dann tauscht ihr. Zum Schluss sagt jedes Kind, wen es in der Kita fragt, wenn es sich wehgetan hat.",
      "note": {
        "mistake": "Die Kinder wählen die Person, die sie am spannendsten finden (die Feuerwehr), oder verwechseln Arzt und Tierarzt. Beim freundlichen Fragen halten sie einen Befehl („Mach das!“) für eine Bitte.",
        "words": "Lies vor, was passiert, und frag: „Wer kann dir da helfen? Woran erkennst du die Person?“ Übe den Satz: „Können Sie mir bitte helfen?“ Bei Daumen runter: „Wie kannst du es freundlicher sagen?“",
        "watch": "Die Szenen stehen auf der Seite für die Erwachsenen. Das leichtere Blatt hat vier Szenen mit zwei Menschen zur Wahl. Auf dem Blatt für alle stehen oben vier Menschen (Feuerwehr, Ärztin oder Arzt, Friseurin oder Friseur, Bäcker), auf dem schwereren auch die Erzieherin und der Tierarzt, und dazu drei Bitten zum Daumen hoch oder runter. Benenne die Menschen vorher. Achte darauf, ob die Kinder auch im Alltag um Hilfe bitten."
      }
    },
    "K:listen-and-follow-directions": {
      "title": "Mal-Diktat: Hör zu und male",
      "objective": "Die Kinder hören einen Auftrag einmal, merken sich Ding und Farbe und malen danach genau das an; auf dem schwereren Blatt malen sie nach Lagewörtern (oben, neben, über, auf) in ein Bild.",
      "routine": "Spielt „Kofferpacken“ mit Kleidung aus der Verkleidungskiste: Du sagst „Hol die rote Mütze und den blauen Schal“, ein Kind holt beides. Dann zieht ihr eine Puppe an: „Zieh ihr die gelben Socken an.“ Wer etwas vergisst, darf noch einmal fragen. Zum Schluss legt ihr Dinge nach Auftrag auf, neben oder unter einen Stuhl.",
      "note": {
        "mistake": "Die Kinder fangen an zu malen, bevor du fertig gesprochen hast, und malen das falsche Ding. Bei zwei Dingen in einem Auftrag merken sie sich nur das erste. Farben werden vertauscht.",
        "words": "Sag: „Hör erst den ganzen Auftrag. Der Stift wartet.“ Lies jeden Auftrag einmal langsam und höchstens einmal noch. Frag nach: „Was sollst du anmalen? In welcher Farbe?“ Vergleicht zum Schluss gemeinsam mit dem Diktat.",
        "watch": "Das Diktat steht auf der Seite für die Erwachsenen. Auf dem leichteren Blatt malt das Kind sechs Kleidungsstücke in je einer Farbe an. Auf dem Blatt für alle stecken in jedem Auftrag zwei Dinge. Auf dem schwereren malt es in ein Bild mit Haus und Baum, was du sagst, mit Lagewörtern wie oben, neben, über und auf. Achte darauf, wer sich zwei Dinge merken kann."
      }
    },
    "K:follow-steps-in-order": {
      "title": "Hör zu und tu es: Schritt für Schritt",
      "objective": "Die Kinder hören einen Auftrag mit zwei oder drei Schritten bis zum Ende und machen die Schritte dann in der richtigen Reihenfolge; auf dem schwereren Blatt geben sie selbst einem Kind zwei Schritte.",
      "routine": "Spielt „Roboter“: Du gibst zwei Befehle („Zuerst klatschst du in die Hände, dann setzt du dich hin“), die Kinder warten auf „Los!“ und machen es. Dann drei Befehle. Zum Schluss sind die Kinder die Chefs und geben der Handpuppe zwei Schritte; die Puppe macht absichtlich die Reihenfolge falsch, und die Kinder verbessern sie.",
      "note": {
        "mistake": "Die Kinder fangen nach dem ersten Schritt an und vergessen den Rest. Sie verwechseln die Zeichen (Kreuz auf, Strich unter, einkreisen, Punkt ins Kästchen) oder machen den zweiten Schritt zuerst, weil sie ihn zuletzt gehört haben.",
        "words": "Benenne zuerst die vier Bilder der Reihe. Sag: „Hör bis zum Ende. Dann mach es.“ Lies den Auftrag einmal ganz, etwa: „Zuerst malst du ein Kreuz auf den Hund. Dann malst du einen Strich unter die Puppe.“ Zeig die Zeichen vorher an der Tafel.",
        "watch": "Die Aufträge stehen auf der Seite für die Erwachsenen. Das leichtere Blatt hat fünf Reihen mit je zwei Schritten (Kreuz auf, Strich unter). Auf dem Blatt für alle hat jede Reihe drei Schritte, dazu einkreisen und einen Punkt ins Kästchen. Auf dem schwereren sind es vier Reihen mit drei Schritten, dann gibt das Kind einem anderen Kind zwei Schritte. Achte darauf, wer die Reihenfolge einhält."
      }
    },
    "K:beginning-sounds#gleicher-anlaut": {
      "title": "Gleicher Anlaut?",
      "objective": "Die Kinder sprechen die Namen von zwei Bildern, hören auf den ersten Laut und kreisen den Haken ein, wenn beide gleich anfangen, sonst das Kreuz.",
      "routine": "Spielt „Mein rechter Platz ist leer, ich wünsche mir … her“ mit Anlauten: „Ich wünsche mir ein Kind her, das so anfängt wie Mmmaus.“ Dann legt ihr Gegenstände in die Mitte (Ball, Banane, Löffel, Lampe) und sucht Paare, die gleich anfangen. Dehne den ersten Laut immer: „Bbball, Bbbanane.“",
      "note": {
        "mistake": "Die Kinder achten auf das Ende oder auf die Bedeutung (Maus und Käse) statt auf den Anfang. Ähnliche Laute wie G und K oder D und T verwechseln sie auf dem schwereren Blatt. Manche nennen ein Bild anders und hören dann einen anderen Anlaut.",
        "words": "Benennt die Bilder jeder Karte zuerst gemeinsam. Sag: „Sprich beide Wörter langsam und halt den ersten Laut fest: Mmmond, Mmmaus. Hörst du dasselbe am Anfang?“ Sag immer den Laut, nie den Buchstabennamen („mmm“, nicht „em“).",
        "watch": "Das leichtere Blatt hat sechs Karten, drei davon fangen gleich an; das Blatt für alle hat acht Karten, die Hälfte gleich. Auf dem schwereren klingen auch Paare ähnlich, die verschieden anfangen, etwa G und K. Die Kinder lesen keine Buchstaben: Es geht nur ums Hören. Achte darauf, wer den ersten Laut schon abtrennen kann und wer noch das ganze Wort vergleicht."
      }
    },
    "K:beginning-sounds#m-oder-n": {
      "title": "M oder N? Genau hinhören",
      "objective": "Die Kinder sprechen jedes Bildwort laut, hören, ob es mit mmm oder nnn anfängt, und kreisen den Buchstaben m oder n ein.",
      "routine": "Summ-Spiel: Bei mmm sind die Lippen fest geschlossen; die Kinder legen einen Finger auf die Lippen und spüren das Kitzeln. Bei nnn sind die Lippen offen, und die Zungenspitze liegt oben hinter den Zähnen. Dann sagst du Wörter (Mama, Nase, Mond, Nest), und die Kinder zeigen auf die Lippen (mmm) oder auf die Zähne (nnn). Zum Schluss legt ihr M und N aus Seil und hüpft hinein.",
      "note": {
        "mistake": "Die Kinder hören m und n als gleich, weil beide gesummt werden. Manche kreisen den Buchstaben ein, der ihnen besser gefällt, oder verwechseln die Form von m und n.",
        "words": "Sag: „Sprich das Wort und spür nach: Sind die Lippen zu? Dann ist es mmm. Liegt die Zunge oben? Dann ist es nnn.“ Zeig auf den Buchstaben: „Das m hat zwei Bögen, wie zwei Berge; das n hat einen Bogen.“ Benenne jedes Bild zuerst gemeinsam.",
        "watch": "Das leichtere Blatt hat sechs Karten und oben eine Hilfe, die m und n zeigt; das Blatt für alle und das schwerere haben acht Karten. Die Bilder fangen mit m oder n an, etwa Mais, Muschel, Nest oder Nashorn. Achte darauf, wer schon auf den Mund schaut und spürt, statt zu raten; das Spüren hilft den Kindern mehr als das Hinsehen."
      }
    },
    "K:sound-position": {
      "title": "Wo hörst du den Laut? Anfang, Mitte, Ende",
      "objective": "Die Kinder sprechen jedes Bildwort langsam, hören, wo der Laut des Blattes steckt (am Anfang, in der Mitte oder am Ende), und malen das passende Kästchen an.",
      "routine": "Lauteisenbahn: Drei Stühle sind Lok, Wagen und letzter Wagen. Du sagst ein Wort mit dem Laut des Tages ganz langsam, und ein Kind setzt sich auf den Stuhl, wo es ihn hört: auf die Lok für den Anfang, in den Wagen für die Mitte, in den letzten Wagen für das Ende. Fangt mit Anfang und Ende an, die Mitte ist am schwersten.",
      "note": {
        "mistake": "Die Kinder malen immer das erste Kästchen an, weil sie gewohnt sind, auf den Anfang zu hören. Den Laut in der Mitte überhören sie. Manche verwechseln den Laut mit seinem Buchstabennamen.",
        "words": "Sprich das Wort sehr langsam, gedehnt: „Aaarm.“ Frag: „Wo hörst du den Laut? Ganz vorn, in der Mitte oder ganz hinten?“ Zeig dabei die drei Kästchen von links nach rechts. Lass das Kind das Wort selbst dehnen und mit dem Finger mitgehen.",
        "watch": "Jedes Blatt hat einen Laut, der oben steht. Auf dem leichteren Blatt steckt er in sechs Bildern nur am Anfang oder am Ende; auf dem Blatt für alle verteilen sich sechs Bilder auf Anfang, Mitte und Ende; auf dem schwereren sind es acht Bilder, die Hälfte mit dem Laut in der Mitte. Achte darauf, wer die Mitte hört: Das ist für Vorschulkinder ein großer Schritt."
      }
    },
    "K:sound-position#laut-im-wort": {
      "title": "Hörst du den Laut im Wort?",
      "objective": "Die Kinder spuren den Buchstaben des Blattes nach, sprechen jedes Bildwort und kreisen die Bilder ein, in denen sie den Laut hören: am Ende, irgendwo hinter dem Anfang oder in der Mitte.",
      "routine": "Lauschdetektive: Jedes Kind bekommt eine Lupe aus Pappe. Du sagst Wörter, und die Kinder heben die Lupe, wenn sie den Laut des Tages hören, irgendwo im Wort. Dann sucht ihr gemeinsam Dinge im Raum, in denen der Laut steckt, und klatscht in die Hände, wenn er am Ende kommt.",
      "note": {
        "mistake": "Die Kinder kreisen Bilder ein, die mit dem Laut anfangen, weil sie nur auf den Anfang hören. Andere kreisen alles ein. Beim Nachspuren fangen sie unten am Buchstaben an.",
        "words": "Sag: „Heute ist der Laut am Anfang verboten. Wir suchen ihn weiter hinten.“ Sprich das Bildwort gedehnt und frag: „Hast du ihn gehört? Wo?“ Sag immer den Laut, nicht den Buchstabennamen.",
        "watch": "Jedes Blatt hat einen Buchstaben, den das Kind zuerst nachspurt. Auf dem leichteren Blatt kreist es drei von sechs Bildern ein, bei denen der Laut am Ende steht. Auf dem Blatt für alle sind es vier von acht, mit dem Laut irgendwo, aber nicht am Anfang; auf dem schwereren vier von acht mit dem Laut in der Mitte, und andere Bilder fangen mit ihm an. Achte darauf, wer sich vom Anfang lösen kann."
      }
    },
    "K:onset-rime-blend": {
      "title": "Robotersprache: Anlaut und Rest verbinden",
      "objective": "Die Kinder hören ein Wort in Robotersprache (erst den ersten Laut, dann den Rest: „F … isch“), setzen es im Kopf zusammen und kreisen das Bild ein.",
      "routine": "Der Roboter kommt zu Besuch: Du sprichst steif und abgehackt wie ein Roboter und bittest die Kinder: „Bring mir den B … all.“ Wer das Wort zusammensetzt, darf das Ding holen. Dann sind die Kinder die Roboter und geben dir Aufträge. Achte darauf, dass ihr den Laut sagt, nicht den Buchstabennamen.",
      "note": {
        "mistake": "Die Kinder hören nur den ersten Laut und kreisen irgendein Bild ein, das so anfängt (Schuh statt Schal). Auf dem schwereren Blatt nehmen sie ein Bild, das sich reimt (Fisch statt Tisch), weil sie den Anfang überhören.",
        "words": "Sprich wie ein Roboter mit einer deutlichen Pause: „Sch … al.“ Sag dann: „Schieb die Teile zusammen. Was hörst du?“ Sag den Laut, nicht den Buchstabennamen: „mmm“, nicht „em“. Lass das Kind das ganze Wort laut sagen, bevor es einkreist.",
        "watch": "Was der Roboter sagt, steht Reihe für Reihe auf der Seite für die Erwachsenen. Das leichtere Blatt hat sechs Reihen mit drei ganz verschiedenen Bildern. Auf dem Blatt für alle fangen alle drei Bilder einer Reihe gleich an (Schal, Schuh, Schaf), das Kind muss den Rest hören. Auf dem schwereren reimen sich die Bilder (Kuh, Schuh), das Kind muss den Anfang hören. So siehst du, wer Anfang und Rest schon verbindet."
      }
    },
    "K:segment-phonemes": {
      "title": "Laute zählen: Wie viele Laute hörst du?",
      "objective": "Die Kinder sprechen ein Bildwort ganz langsam, malen für jeden Laut einen Punkt in das lange Kästchen und schreiben die Zahl der Laute in das kleine Kästchen.",
      "routine": "Lautetreppe: Du sprichst ein kurzes Wort gedehnt (M-au-s), und für jeden Laut steigt ein Kind eine Stufe oder legt einen Baustein in eine Reihe. Dann zählt ihr die Bausteine. Fangt mit Wörtern aus zwei oder drei Lauten an (Kuh, Eis, Maus). Sch und au sind je ein Laut, auch wenn man sie mit mehreren Buchstaben schreibt.",
      "note": {
        "mistake": "Die Kinder zählen Silben statt Laute oder Buchstaben, die sie kennen. Sch, ch, ei und au zählen sie als zwei Laute. Lange Wörter sprechen sie zu schnell und verlieren einen Laut.",
        "words": "Sag: „Sprich das Wort wie eine Schnecke, ganz langsam: Sch – a – f.“ Tipp für jeden Laut einen Finger auf den Tisch. Frag: „Wie viele Finger? So viele Punkte malst du.“ Erkläre: „Sch ist ein Laut, wir hören ihn nur einmal.“",
        "watch": "Jedes Blatt hat sechs Bilder. Auf dem leichteren haben die Wörter zwei bis vier Laute, auf dem Blatt für alle bis zu fünf, auf dem schwereren vier oder fünf. Die Bilder kommen aus einem Thema, das wechselt. Laute zählen ist das Schwerste in dieser Einheit; es genügt, wenn ein Vorschulkind kurze Wörter mit Hilfe zerlegt. Achte darauf, wer Laute statt Silben zählt."
      }
    },
    "K:push-the-sounds": {
      "title": "Laute legen mit Klötzchen",
      "objective": "Die Kinder hören Laute, schieben sie zu einem Wort zusammen und kreisen das Bild ein; dann sprechen sie selbst ein Bildwort Laut für Laut und malen für jeden Laut ein Kästchen an.",
      "routine": "Jedes Kind hat drei oder vier Holzklötzchen vor sich. Du sprichst ein Wort Laut für Laut (B – a – l), die Kinder schieben für jeden Laut ein Klötzchen nach vorn und dann alle zusammen: „Ball!“ Danach sagt ein Kind ein Wort langsam, und die anderen schieben mit. Sch, au und ei bekommen nur ein Klötzchen.",
      "note": {
        "mistake": "Die Kinder hören die Laute, setzen sie aber nicht zusammen und raten nach dem ersten Laut. Beim Zerlegen malen sie so viele Kästchen an, wie sie Buchstaben vermuten, oder zählen Silben.",
        "words": "Sprich die Laute langsam nacheinander, nicht die Buchstabennamen: „Z – a – n.“ Sag: „Schieb die Laute zusammen. Welches Wort ist das?“ Bei den Bildwörtern unten: „Sprich das Wort ganz langsam und tipp für jeden Laut auf ein Kästchen.“",
        "watch": "Was du sagst, steht auf der Seite für die Erwachsenen. In den ersten drei Reihen setzt das Kind Laute zusammen, in den unteren drei zerlegt es selbst ein Bildwort. Auf dem leichteren Blatt haben die unteren Wörter zwei oder drei Laute, auf dem Blatt für alle drei, auf dem schwereren vier (etwa Hand, Tasse, Dose). Lass Kinder, die unsicher sind, wieder mit echten Klötzchen arbeiten."
      }
    },
    "K:singular-plural": {
      "title": "Eins und viele",
      "objective": "Die Kinder sagen zu einem Bild das Wort für eins und das Wort für viele (ein Schwan, viele Schwäne), legen Kartenpaare zusammen und spuren das Wort für viele nach.",
      "routine": "Einkaufsspiel: Im Kaufladen liegen ein Apfel und viele Äpfel, ein Ei und viele Eier. Die Kinder kaufen ein und sagen genau, was sie wollen: „Ich möchte einen Apfel. Ich möchte viele Äpfel.“ Dann zeigst du Bildkarten, und die Kinder sagen die Mehrzahl im Chor. Achte auf Formen, die sich stark ändern: Haus – Häuser, Kuh – Kühe.",
      "note": {
        "mistake": "Die Kinder hängen überall ein -s an (die Hunds) oder sagen „zwei Maus“. Beim Kartenpaar legen sie zwei Bilder zusammen, die sich ähnlich sehen, ohne das Wort zu sagen. Das Nachspuren geht schneller als das Sprechen.",
        "words": "Sag den ganzen Ausdruck: „Ein Schwan. Viele Schwäne.“ Frag: „Wie heißt es, wenn es viele sind?“ Wiederhole eine falsche Form freundlich richtig, ohne zu verbessern: „Ja, viele Schwäne.“ Lies das Wort zum Nachspuren vor, bevor das Kind spurt.",
        "watch": "Bei den Kartenpaaren hat das leichtere Blatt zwei Paare, das Blatt für alle vier; das Kind sagt zu jedem Paar das Wort für eins und das Wort für viele. Bei „kurze Wörter“ spurt das Kind das Wort für viele nach: drei Reihen auf den ersten Stufen, vier auf dem schwereren. Die Bilder kommen aus einem Thema, das wechselt. Achte darauf, wer die Mehrzahl sagt, nicht nur zuordnet."
      }
    },
    "K:place-words": {
      "title": "Wo ist die Katze? Auf, unter, neben, in",
      "objective": "Die Kinder schauen, wo ein Ding im Verhältnis zu einer Form ist, hören den Satz mit Lücke und kreisen das passende Lagewort ein: in, auf, unter, neben und auf den schwereren Stufen über, zwischen, vor und hinter.",
      "routine": "Ein Kuscheltier und ein Karton: Ein Kind setzt das Tier in, auf, unter oder neben den Karton, die anderen sagen den ganzen Satz: „Die Katze sitzt unter dem Karton.“ Dann umgekehrt: Du sagst den Satz, ein Kind stellt es. Zum Schluss stellen sich alle selbst: neben einen Stuhl, hinter die Tür, zwischen zwei Kinder.",
      "note": {
        "mistake": "Die Kinder verwechseln „über“ und „auf“ (berührt oder schwebt) sowie „vor“ und „hinter“. Die drei Wörter in der Reihe können sie nicht lesen und kreisen das erste ein.",
        "words": "Lies den Satz mit Lücke und dann die drei Wörter vor, und zeig auf jedes: „in, unter, neben.“ Frag: „Wo ist der Hund? Sag den ganzen Satz.“ Bei über und auf: „Berührt es die Form? Dann ist es auf. Schwebt es darüber? Dann ist es über.“",
        "watch": "Das leichtere Blatt hat vier Reihen mit in, auf, unter und neben; das Blatt für alle fünf Reihen, dazu über und zwischen; das schwerere sechs Reihen, dazu vor und hinter. In jeder Reihe passt nur ein Wort zum Bild. Achte darauf, wer das Lagewort auch im eigenen Satz benutzt; vor und hinter sind für Vorschulkinder die schwersten."
      }
    },
    "K:act-out-verbs": {
      "title": "Gehen, schleichen, hüpfen: Bewegungen vorspielen",
      "objective": "Die Kinder hören ein Bewegungswort, spielen die Bewegung mit dem ganzen Körper vor und kreisen das Tier ein, das sich so bewegt.",
      "routine": "Tierbewegungsspiel im Bewegungsraum: Du sagst ein Wort (kriechen, hüpfen, watscheln, stampfen, schleichen), und alle bewegen sich so durch den Raum. Bei „Stopp“ bleiben alle stehen. Dann ruft ein Kind ein Tier, die anderen überlegen, wie es sich bewegt, und benennen die Bewegung: „Die Ente watschelt.“",
      "note": {
        "mistake": "Die Kinder wählen das Tier, das sie mögen, ohne an die Bewegung zu denken. Ähnliche Wörter wie springen und hüpfen, schleichen und kriechen verwechseln sie. Manche kennen ein Wort wie „watscheln“ noch gar nicht.",
        "words": "Sag erst nur das Bewegungswort und spiel es nicht vor: Die Kinder probieren selbst. Dann stellst du die Frage: „Welches Tier watschelt?“ Sag den ganzen Satz: „Die Ente watschelt.“ Benutze die Wörter danach im Alltag: „Wir schleichen leise zum Waschraum.“",
        "watch": "Die Wörter und Fragen stehen auf der Seite für die Erwachsenen. Das leichtere Blatt hat vier Wörter mit zwei Tieren zur Wahl (etwa kriechen, hüpfen, schwimmen, fliegen). Das Blatt für alle und das schwerere haben vier Wörter mit drei Tieren, darunter seltenere (galoppieren, stampfen, watscheln, schleichen, flattern). Achte darauf, welche Wörter die Kinder schon selbst benutzen."
      }
    },
    "K:real-life-word-connections": {
      "title": "Leise und laute Dinge, weiche und harte Dinge",
      "objective": "Die Kinder entscheiden für Dinge aus ihrem Alltag, ob sie laut oder leise sind und ob sie sich weich oder hart anfühlen, und machen das Geräusch nach.",
      "routine": "Fühl- und Hörkiste: Ein Kissen, ein Schal, ein Topf, ein Bauklotz, eine Trommel, eine tickende Uhr. Die Kinder fühlen mit geschlossenen Augen: weich oder hart? Dann macht ihr mit jedem Ding ein Geräusch: laut oder leise? Zum Schluss geht ihr durch die Kita und sucht laute und leise Orte.",
      "note": {
        "mistake": "Die Kinder entscheiden nach der Größe (ein großes Ding ist laut) statt nach dem Geräusch. Ein Bild wie das Flüstern verstehen sie nicht als Geräusch. Weich und hart verwechseln sie bei Dingen, die sie nicht anfassen können.",
        "words": "Benenne jedes Bild zuerst. Frag: „Macht das ein lautes oder ein leises Geräusch? Mach es mal nach.“ Bei weich und hart: „Stell dir vor, du fasst es an. Gibt es nach oder nicht?“ Hol, wenn möglich, das echte Ding dazu.",
        "watch": "Das leichtere Blatt hat sechs Bilder zu laut oder leise. Auf dem Blatt für alle sind es drei Bilder zu laut oder leise und drei zu weich oder hart. Das schwerere hat mehr Bilder in beiden Teilen. Leise heißt hier: Man hört es nur ganz wenig (die Schnecke, die Uhr). Achte darauf, ob das Kind das Wortpaar im Satz benutzt: „Die Trommel ist laut.“"
      }
    },
    "K:make-the-sentence-longer": {
      "title": "Sag mehr: Sätze länger machen",
      "objective": "Die Kinder wählen in jeder Spalte ein Bild und bauen daraus einen Satz, den sie Stück für Stück verlängern: wer spielt, womit, wo und wann.",
      "routine": "Satzzug: Das erste Kind sagt „Der Bär spielt.“ Das nächste hängt einen Wagen an: „Der Bär spielt mit dem Ball.“ Das dritte: „Der Bär spielt mit dem Ball im Garten.“ Für jeden Wagen stellt sich ein Kind hinten an. Wird der Satz zu lang, sprechen alle ihn gemeinsam und klatschen jedes neue Stück.",
      "note": {
        "mistake": "Die Kinder zählen die Bilder auf („Bär, Ball, Garten“) statt einen Satz zu bauen. Sie vergessen kleine Wörter wie „mit dem“ und „im“. Manche sagen einen ganz anderen Satz, der nicht zu den eingekreisten Bildern passt.",
        "words": "Fang kurz an: „Wer spielt? Sag den Satz: Die Ente spielt.“ Frag dann: „Womit spielt sie?“ und wiederhole den längeren Satz vollständig. Klatsch für jedes neue Stück einmal. Lob: „Dein Satz ist ein langer Zug geworden.“",
        "watch": "Auf dem leichteren Blatt gibt es zwei Spalten (Wer? Womit?), auf dem Blatt für alle drei (dazu Wo?), auf dem schwereren vier (dazu Wann?). Ein Beispiel steht auf der Seite für die Erwachsenen. Danach wählt das Kind andere Bilder und baut einen neuen Satz. Achte darauf, wer die kleinen Wörter (mit dem, im, am) richtig setzt; das ist wichtiger als die Länge."
      }
    },
    "K:types-of-texts": {
      "title": "Geschichte, Sachbuch oder Gedicht?",
      "objective": "Die Kinder hören kurze Texte und entscheiden, ob es eine ausgedachte Geschichte, ein Sachbuch, ein Gedicht oder auf dem schwereren Blatt ein Rezept ist.",
      "routine": "Legt drei Bücher in die Mitte: ein Bilderbuch mit einer Geschichte, ein Sachbilderbuch über Tiere und ein Buch mit Kinderreimen. Lies aus jedem ein Stück vor. Die Kinder sagen, was anders klingt: Die Geschichte erzählt, das Sachbuch erklärt, das Gedicht reimt sich. Dann liest du ein Stück, und die Kinder zeigen auf das passende Buch.",
      "note": {
        "mistake": "Die Kinder halten jeden Text über Tiere für ein Sachbuch, auch wenn ein Igel spricht. Gedichte erkennen sie nur, wenn sie sich deutlich reimen. Das Rezept ordnen sie dem Sachbuch zu.",
        "words": "Zeig die Zeichen oben: „Eine Geschichte erzählt etwas, das sich jemand ausgedacht hat. Ein Sachbuch erklärt, wie etwas wirklich ist. Ein Gedicht klingt wie ein Lied und reimt sich oft.“ Frag nach dem Vorlesen: „Ist das ausgedacht oder echt? Reimt es sich?“",
        "watch": "Die Texte stehen auf der Seite für die Erwachsenen. Das leichtere Blatt hat vier Texte: Geschichte oder Sachbuch. Das Blatt für alle hat sechs Texte und dazu das Gedicht, das schwerere sechs Texte und dazu das Rezept („Du brauchst …“). Achte darauf, wer seine Wahl begründen kann: „Das ist ein Sachbuch, weil es erklärt, was Igel fressen.“"
      }
    },
    "K:fairy-tale-fable-rhyme": {
      "title": "Märchen, Fabel oder Kinderreim?",
      "objective": "Die Kinder erkennen bekannte Märchen an einem Ding, das darin vorkommt, und unterscheiden Märchen, Fabeln und Kinderreime an ihren Merkmalen.",
      "routine": "Märchenkoffer: Im Koffer liegen ein Körbchen, eine Rose, ein kleiner Spiegel und ein Topf. Ein Kind zieht ein Ding, und die Gruppe rät das Märchen (Rotkäppchen, Dornröschen, Schneewittchen, Der süße Brei). Dann erzählst du eine Fabel (Der Hase und die Schildkröte) und sprecht einen Kniereiter; die Kinder merken, was anders ist.",
      "note": {
        "mistake": "Die Kinder halten jede Geschichte mit Tieren für eine Fabel, auch Märchen mit Wolf. Kinderreime erkennen sie, aber Fabeln und Märchen verwechseln sie, wenn kein „Es war einmal“ vorkommt.",
        "words": "Erkläre die Zeichen: „Die Krone ist das Märchen: Es beginnt oft mit ‚Es war einmal‘, es gibt Könige, Hexen und Zauber. Die Eule mit der Sprechblase ist die Fabel: Tiere sprechen wie Menschen, und am Ende lernt man etwas. Der Kinderreim klingt und reimt sich.“",
        "watch": "Auf dem leichteren Blatt hört das Kind in vier Reihen ein Stück aus einem Märchen und kreist das Ding ein, das darin vorkommt (etwa die Rose bei Dornröschen). Auf dem Blatt für alle ordnet es sechs Texte Märchen, Fabel oder Kinderreim zu, auf dem schwereren fünf Texte, dann malt es sein Lieblingsmärchen. Die Texte und Quellen stehen auf der Seite für die Erwachsenen. Erzählt die Märchen in dieser Woche ganz."
      }
    },
    "K:predict-and-find-clues": {
      "title": "Was passiert wohl? Vermuten und Hinweise finden",
      "objective": "Die Kinder hören den Anfang einer kleinen Geschichte, schauen den Hinweis an und vermuten, was gleich passiert; sie sagen, woran sie es erkannt haben.",
      "routine": "Lies ein Bilderbuch vor und halte an einer spannenden Stelle an: „Was passiert wohl jetzt? Woran siehst du das?“ Die Kinder vermuten, dann blättert ihr um und prüft. Danach packst du langsam eine Tasche aus (Badehose, Handtuch, Sonnencreme), und die Kinder raten, wohin du gehst.",
      "note": {
        "mistake": "Die Kinder vermuten, was sie sich wünschen, nicht was der Hinweis zeigt. Manche kreisen das Bild ein, das zum Hinweis passt, aber nicht zur Geschichte. Sie können ihre Vermutung oft nicht begründen.",
        "words": "Lies den Anfang vor und mach vor der Frage eine Pause. Frag: „Was weißt du schon? Was passiert wohl?“ Dann: „Woran hast du das erkannt?“ Sag: „Eine Vermutung darf auch falsch sein. Wir prüfen sie.“",
        "watch": "Die Geschichten stehen auf der Seite für die Erwachsenen; das Bild vorne in jeder Reihe ist der Hinweis. Das leichtere Blatt hat vier Reihen mit zwei Bildern, das Blatt für alle fünf mit drei Bildern. Auf dem schwereren sind es vier Reihen mit drei Bildern, dann malt das Kind einen Anfang und was danach wohl passiert. Achte darauf, wer den Hinweis nennt: „Die Wolken sind dunkel, also regnet es gleich.“"
      }
    },
    "K:retell-beginning-middle-end": {
      "title": "Nacherzählen: Anfang, Mitte, Schluss",
      "objective": "Die Kinder hören das Märchen vom Rotkäppchen, bringen Bilder daraus in die richtige Reihenfolge, schreiben die Zahlen darunter und erzählen das Märchen nach.",
      "routine": "Erzähle das Märchen vom Rotkäppchen mit Erzählfiguren oder Handpuppen (Rotkäppchen, Mutter, Großmutter, Wolf, Jäger). Beim zweiten Mal erzählen die Kinder mit: Du hältst an, und ein Kind sagt, was jetzt kommt. Zum Schluss legt ihr mit drei Tüchern Anfang, Mitte und Schluss auf den Boden und stellt die Figuren dazu.",
      "note": {
        "mistake": "Die Kinder nummerieren von links nach rechts oder fangen mit dem spannendsten Bild an (der Wolf im Bett). In der Mitte vertauschen sie zwei Bilder. Beim Nacherzählen springen sie zum Ende.",
        "words": "Frag: „Was passiert am Anfang? Was in der Mitte? Und zum Schluss?“ Lass das Kind auf die Bilder zeigen und erzählen, bevor es die Zahlen schreibt. Hilf mit Satzanfängen: „Zuerst gibt die Mutter …“, „Dann trifft Rotkäppchen …“, „Zum Schluss …“",
        "watch": "Das leichtere Blatt hat drei Bilder (Anfang, Mitte, Schluss), das Blatt für alle vier, das schwerere sechs. Die Lösungen mit einem Satz zu jedem Bild stehen auf der Seite für die Erwachsenen. Erzähle das Märchen vor dem Blatt ganz. Achte beim Nacherzählen darauf, ob das Kind die Teile verbindet („und dann“, „danach“); die Zahlen sind nur die Hilfe dafür."
      }
    },
    "K:problem-and-solution": {
      "title": "Was ist das Problem? Wie wird es gelöst?",
      "objective": "Die Kinder hören kleine Geschichten, sagen, was das Problem ist und wie es gelöst wird, und kreisen das Ding ein, mit dem es gelöst wird.",
      "routine": "Die Handpuppe hat Probleme: Ihr ist kalt, sie findet im Dunkeln nichts, der Turm fällt immer um. Die Kinder überlegen Lösungen und holen etwas aus dem Raum (eine Mütze, eine Taschenlampe, einen breiteren Baustein). Dann sagt ihr gemeinsam: „Das Problem war …, die Lösung ist …“",
      "note": {
        "mistake": "Die Kinder kreisen ein Ding ein, das in der Geschichte vorkommt, aber nicht die Lösung ist (der Teddy, der gesucht wird, statt der Taschenlampe). Problem und Lösung nennen sie in einem Atemzug oder vertauschen sie.",
        "words": "Lies die Geschichte vor und frag nacheinander: „Was ist das Problem?“ und dann: „Wie wird es gelöst? Womit?“ Sag: „Auch die anderen Dinge kommen manchmal in der Geschichte vor. Welches hilft wirklich?“",
        "watch": "Die Geschichten stehen auf der Seite für die Erwachsenen. Das leichtere Blatt hat vier Geschichten mit zwei Bildern, das Blatt für alle vier mit drei Bildern. Auf dem schwereren sind es drei Geschichten, dann malt das Kind selbst ein Problem und wie es gelöst wird. Achte darauf, wer die Lösung mit „weil“ begründet; im Alltag kannst du bei Streit fragen: „Was ist das Problem? Was ist eine Lösung?“"
      }
    },
    "K:compare-two-stories": {
      "title": "Zwei Märchen vergleichen",
      "objective": "Die Kinder vergleichen Rotkäppchen und Der Wolf und die sieben Geißlein: Sie entscheiden, in welchem Märchen etwas vorkommt oder ob es in beiden vorkommt, und sagen, was gleich und was anders ist.",
      "routine": "Erzähle beide Märchen an zwei Tagen, mit Erzählfiguren. Legt dann zwei Reifen auf den Boden, einen für jedes Märchen; dort, wo sie sich überschneiden, liegt alles, was in beiden vorkommt. Die Kinder legen Bildkarten oder Dinge hinein (Korb, Standuhr, Schere, Wolf) und sagen, warum.",
      "note": {
        "mistake": "Die Kinder ordnen den Wolf nur einem Märchen zu, obwohl er in beiden vorkommt. Die Schere vergessen sie, weil sie erst am Ende kommt. Manche kennen die sieben Geißlein nicht genug und raten.",
        "words": "Benenne jedes Bild vorne in der Reihe. Frag: „Kommt das bei Rotkäppchen vor oder bei den sieben Geißlein? Oder in beiden?“ Lass die Kinder die Stelle erzählen: „Wo kommt die Standuhr vor?“ Sag dann: „In beiden Märchen gibt es einen Wolf. Was macht er?“",
        "watch": "Das leichtere Blatt hat vier Dinge und zwei Spalten (Rotkäppchen, Die sieben Geißlein). Auf dem Blatt für alle sind es sechs Dinge, dazu die Spalte „in beiden“ (für die Schere und den Wolf); auf dem schwereren fünf Dinge, dann malt das Kind, wie beide Märchen enden. Die Lösungen mit der Stelle im Märchen stehen auf der Seite für die Erwachsenen. Erzähle beide Märchen vor dem Blatt."
      }
    },
    "K:characters-in-a-play": {
      "title": "Puppenspiel: Die Bremer Stadtmusikanten",
      "objective": "Die Kinder erleben die Bremer Stadtmusikanten als Puppenspiel, erkennen die vier Tiere, ordnen Sätze aus dem Spiel dem Tier zu, das sie sagt, und spielen selbst mit.",
      "routine": "Spiel das Puppenspiel vor (Handpuppen, Stofftiere oder Papierfiguren am Stab); der Text steht auf der Seite für die Erwachsenen. Dann bauen die Kinder die Tierpyramide nach: unten der Esel, dann der Hund, die Katze, oben der Hahn, und alle machen zusammen Musik. Zum Schluss sprechen die Kinder die Sätze der Tiere mit verstellter Stimme.",
      "note": {
        "mistake": "Die Kinder kreisen auch Tiere ein, die auf einen Bauernhof passen (Ziege, Kuh), aber nicht mitspielen. Bei „Wer sagt das?“ achten sie nur auf ein Wort im Satz („Esel“) statt darauf, wer spricht.",
        "words": "Frag nach dem Spiel: „Wer hat mitgespielt? In welcher Reihenfolge stehen sie aufeinander?“ Lies den Satz vor und frag: „Wer sagt das? Wer ist alt und kann nicht mehr auf die Jagd gehen?“ Lass das Kind den Satz mit der Stimme des Tieres nachsprechen.",
        "watch": "Auf dem leichteren Blatt kreist das Kind die vier Tiere ein, die mitspielen, unter sechs Tieren. Auf dem Blatt für alle hört es sechs Sätze und entscheidet: Esel, Hund oder Hahn? Auf dem schwereren sind es vier Sätze mit allen vier Tieren, dann malt es seine Puppe für das Spiel. Achte darauf, wer beim Nachspielen mitspricht; die stillen Kinder trauen sich hinter der Puppe oft mehr."
      }
    },
    "K:pre-writing-strokes#bilder-nachspuren": {
      "title": "Bilder nachspuren und ergänzen",
      "objective": "Die Kinder spuren ein ganzes Bild Linie für Linie nach (den Weg zur Haustür) und ergänzen bei Dingen die fehlenden Teile.",
      "routine": "Ein Bild wird lebendig: Du zeichnest an der Tafel ein Haus, eine Sonne und einen Weg, aber jedem Ding fehlt etwas (der Kanne der Schnabel, dem Auto die Räder). Die Kinder rufen, was fehlt, und ein Kind zeichnet es dazu. Dann fahren alle den Weg vom Himmel bis zur Haustür mit dem Finger in der Luft nach.",
      "note": {
        "mistake": "Die Kinder spuren schnell über alles drüber und verlassen die Linie. Kleine Teile wie Henkel oder Ohren lassen sie aus. Manche malen das Bild gleich bunt aus, bevor alles nachgespurt ist.",
        "words": "Sag: „Fang oben an, bei der Sonne, und arbeite dich nach unten.“ Bei „Was fehlt noch?“: „Schau jedes Ding an. Was gehört noch dazu? Spur es nach.“ Lob genaues Arbeiten: „Du bist beim Henkel ganz auf der Linie geblieben.“",
        "watch": "Bei „Der Weg zur Haustür“ spurt das Kind alle gestrichelten Linien nach, von der Sonne und der Wolke bis hinunter zum Weg und zum Hasen. Bei „Was fehlt noch?“ spurt es die fehlenden Teile nach: Räder, Schnabel, Griff und Henkel, die Spitze und die Ohren. Das leichtere Blatt hat einfachere Bilder und weniger Linien, das schwerere mehr und kleinere Teile. Ausmalen darf es erst danach."
      }
    },
    "K:pre-writing-strokes#schwungprofis": {
      "title": "Schwungübungen für Profis",
      "objective": "Die Kinder spuren alle Schwünge des Jahres nach (Linien, Wellen, Zickzack, Bögen, Girlanden, Burgmauern, Spiralen, Achten, Berge und Schleifen) und zeichnen sie auf dem schwereren Blatt selbst weiter.",
      "routine": "Schwung-Parcours im Bewegungsraum: An fünf Stationen liegt je ein Schwung aus Seil auf dem Boden (Welle, Zickzack, Spirale, Acht, Schleifen). Die Kinder gehen, hüpfen oder rollen einen Ball den Schwung entlang. Dann malen sie die Schwünge mit dicker Kreide auf große Papierbahnen und sagen dazu: „Rauf, runter, rundherum.“",
      "note": {
        "mistake": "Die Kinder verwechseln ähnliche Schwünge (Bögen und Girlanden, Wellen und Schleifen) oder werden zum Ende der Reihe hin immer größer. Beim selbst Zeichnen setzen sie oft ab.",
        "words": "Sag zu jedem Schwung seinen Namen und sprich den Rhythmus: „Zick, zack, zick, zack.“ – „Rund, rund, rund.“ Frag: „Welcher Schwung ist das? Wo hast du ihn schon gesehen?“ Erinnere: „Gleich groß bleiben, wie die Vorlage.“",
        "watch": "Auf beiden Blättern ist auf der leichteren Stufe jede Wiederholung gestrichelt; auf dem Blatt für alle folgen auf die Vorlage gestrichelte Spuren; auf dem schwereren spurt das Kind einmal nach und zeichnet dann ab jedem Startpunkt selbst. „Für Profis“ hat Burgmauer, Spirale, Acht, Berge und Schleifen, „Wiederholung“ Linie, Welle, Zickzack, Girlanden und Bögen. Achte darauf, welcher Schwung einem Kind noch schwerfällt."
      }
    },
    "K:letter-identification": {
      "title": "Buchstaben entdecken: Finde den gleichen",
      "objective": "Die Kinder schauen sich den Buchstaben im Kästchen genau an und kreisen in den Buchstaben daneben jeden ein, der gleich aussieht.",
      "routine": "Buchstabensuche im Raum: Jedes Kind hat eine Karte mit einem Buchstaben, etwa dem ersten seines Namens. Es sucht ihn auf Packungen, Büchern, Plakaten und an der Garderobe und legt einen Muggelstein darauf. Dann tastet ihr Holz- oder Moosgummibuchstaben im Fühlsack und sucht den gleichen.",
      "note": {
        "mistake": "Die Kinder kreisen ähnliche Buchstaben mit ein (b und d, a und ä, n und h) oder hören auf, wenn sie einige gefunden haben. Manche suchen nur in der ersten Zeile.",
        "words": "Zeig auf den Buchstaben im Kästchen und sag seinen Laut: „Das ist ein s, sss wie Sonne.“ Sag: „Fahr mit dem Finger durch jede Reihe. Sieht er genauso aus?“ Bei ä und a: „Hat er Pünktchen? Dann ist es ein ä.“",
        "watch": "Auf dem leichteren Blatt gibt es sechs gleiche Buchstaben zu finden, auf dem Blatt für alle acht, auf dem schwereren zehn; dort kommen auch Umlaute vor (etwa ä neben a und ö). Die Kinder müssen den Buchstaben nicht lesen, nur genau vergleichen. Achte darauf, wer systematisch von links nach rechts sucht."
      }
    },
    "K:letter-formation#grossbuchstaben-vorschule": {
      "title": "Großbuchstaben nachspuren",
      "objective": "Die Kinder spuren Großbuchstaben am orangen Punkt beginnend nach, folgen den Zahlen und Pfeilen und schreiben den Buchstaben, wenn sie mögen, am Ende der Zeile selbst.",
      "routine": "Buchstaben mit dem Körper: Die Kinder legen ein großes A mit Seilen auf den Boden und gehen es in der Schreibrichtung ab. Dann schreiben sie Buchstaben mit dem Finger in Sand oder Rasierschaum und auf den Rücken des Nachbarkindes, das raten darf. Zum Schluss knetet jedes Kind den ersten Buchstaben seines Namens.",
      "note": {
        "mistake": "Die Kinder fangen unten an, malen Striche in der falschen Reihenfolge oder mehrfach über. Beim selbst Schreiben werden die Buchstaben zu groß oder kippen. Manche schreiben spiegelverkehrt.",
        "words": "Zeig auf den orangen Punkt: „Hier fängst du an. Die Zahl sagt dir, welcher Strich zuerst kommt, der Pfeil, wohin.“ Sprich mit: „A: schräg runter, schräg runter, quer durch die Mitte.“ Sag den Laut dazu, nicht nur den Namen.",
        "watch": "Bei „Großbuchstaben nachspuren“ hat das leichtere Blatt A bis D in großer Schrift, das Blatt für alle A bis F, das schwerere die Umlaute Ä, Ö, Ü und weitere Buchstaben. Bei „Meine ersten Buchstaben: A, B, C, D“ gibt es nur das Blatt für alle und das schwerere. Das Schreiben am Ende der Zeile ist in der Vorschule freiwillig: Wer mag, schreibt den Buchstaben selbst, die anderen spuren nur nach. Achte auf den Startpunkt und die Richtung; Schönschrift ist in der Vorschule kein Ziel."
      }
    },
    "K:word-sentence-tracing": {
      "title": "Wörter in Großbuchstaben nachspuren",
      "objective": "Die Kinder spuren ein Bild und sein Wort in Großbuchstaben nach, sagen das Wort dabei laut und erleben, dass ein gesagtes Wort auch geschrieben werden kann.",
      "routine": "Wörterpost: Du hast kleine Karten mit Bildern und Wörtern in Großbuchstaben (MAMA, OPA, BALL, EIS). Jedes Kind zieht eine, ihr sprecht das Wort und klatscht es. Dann legt das Kind das Wort mit Buchstabenkarten nach und stempelt es auf ein Blatt. Wer mag, legt seinen Namen dazu.",
      "note": {
        "mistake": "Die Kinder spuren die Buchstaben in der falschen Reihenfolge oder von rechts nach links nach. Beim Bild sprechen sie ein anderes Wort als das darunter (Kater statt Katze).",
        "words": "Lies das Wort vor und zeig unter jedem Buchstaben mit: „W – O – L – F. Wolf.“ Sag: „Spur von links nach rechts, einen Buchstaben nach dem anderen.“ Beim Bild: „Wie heißt das? Sag es laut. Jetzt spur das Wort darunter nach.“",
        "watch": "Bei „Bild und Wort“ spurt das Kind zuerst das Bild, dann das Wort; das schwerere Bild hat mehr Teile. Das Kind muss das Wort nicht lesen; es spurt und spricht. Achte darauf, ob es das Wort von links nach rechts nachspurt und dabei laut sagt."
      }
    },
    "K:spoken-written-words#gesagt-und-geschrieben": {
      "title": "Ein gesagtes Wort, ein geschriebenes Wort",
      "objective": "Die Kinder unterscheiden ein Wort von einem einzelnen Buchstaben, hören einen Satz und malen unter jedes geschriebene Wort einen Punkt; sie erfahren: Jedes gesagte Wort ist auch ein geschriebenes Wort.",
      "routine": "Sprich einen kurzen Satz („Der Hund bellt.“) und schreib ihn groß an die Tafel, mit deutlichen Lücken zwischen den Wörtern. Drei Kinder stellen sich unter je ein Wort; beim Vorlesen hebt jedes Kind die Hand, wenn sein Wort kommt. Dann zählt ihr: drei Wörter gesagt, drei Wörter geschrieben.",
      "note": {
        "mistake": "Die Kinder halten einen einzelnen Buchstaben für ein Wort oder kreisen den größten Buchstaben ein. Beim Satz malen sie für lange Wörter zwei Punkte oder für jede Silbe einen.",
        "words": "Oben: „Ein Wort hat meistens mehrere Buchstaben. Wo stehen mehrere Buchstaben zusammen?“ Unten: Lies den Satz langsam vor und tipp unter jedes Wort. Sag: „Zwischen zwei Wörtern ist eine Lücke. Für jedes Wort ein Punkt.“",
        "watch": "Oben steht in jeder Reihe ein Wort neben einem Buchstaben, auf dem Blatt für alle und dem schwereren neben zwei Buchstaben. Unten stehen drei Sätze: auf dem leichteren Blatt mit zwei oder drei Wörtern, auf dem Blatt für alle mit vier oder fünf, auf dem schwereren mit langen Wörtern wie Krankenwagen und Schmetterling, die nur einen Punkt bekommen. Achte darauf, wer die Lücken zwischen den Wörtern sieht."
      }
    },
    "K:print-around-us": {
      "title": "Schrift um uns herum",
      "objective": "Die Kinder entdecken Schrift im Alltag (Schilder, Bücher, Briefe, Packungen), sagen, wozu sie da ist, und schreiben auf dem schwereren Blatt einen eigenen Einkaufszettel, so wie sie es können.",
      "routine": "Schriftspaziergang durch die Kita und um den Block: Die Kinder fotografieren oder zeigen jede Schrift, die sie finden (Straßenschild, Bäckerei, Briefkasten, Plakat). Zurück in der Gruppe legt ihr leere Packungen aus dem Kaufladen in die Mitte. Du liest vor, was darauf steht, und fragst: „Woher weißt du, was drin ist?“",
      "note": {
        "mistake": "Die Kinder kreisen Bilder ohne Schrift ein, weil sie ein Muster oder eine Zahl für Schrift halten. Beim Verbinden ordnen sie nach dem Bild auf dem Schild statt nach dem, was du vorliest. Beim Einkaufszettel trauen sich manche nicht zu „schreiben“.",
        "words": "Frag: „Wo steht hier etwas geschrieben? Was könnte da stehen?“ Lies dann vor und fahr mit dem Finger unter der Schrift entlang. Beim Einkaufszettel: „Schreib es so, wie du kannst: mit Kritzeln, Fantasiebuchstaben oder Buchstaben, die du kennst. Alles ist richtig.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind unter acht Bildern jede Schrift ein (ein Schild, ein Buch, ein Brief) und lässt Dinge ohne Schrift aus. Auf dem Blatt für alle liest du fünf Schriften vor, und das Kind verbindet jede mit ihrem Bild (BÄCKEREI mit dem Brot). Auf dem schwereren macht es einen eigenen Einkaufszettel mit Bildern und „Schrift“. Achte darauf, wer schon Buchstaben benutzt; lob jede Schreibidee."
      }
    },
    "K:fact-text-key-details": {
      "title": "Was erfahren wir aus dem Sachbilderbuch?",
      "objective": "Die Kinder hören einen kurzen Sachtext über ein Tier, beantworten Fragen dazu, indem sie das passende Bild einkreisen, und sagen die Antwort in einem Satz.",
      "routine": "Bring ein Sachbilderbuch über ein Tier mit, etwa die Kuh oder das Eichhörnchen. Schaut die Bilder an und sammelt, was die Kinder schon wissen. Dann liest du eine Seite vor, und die Kinder hören, was neu ist. Zum Schluss macht ihr ein Plakat: Was frisst das Tier? Wo lebt es? Was macht es im Winter?",
      "note": {
        "mistake": "Die Kinder antworten mit dem, was sie schon wissen, nicht mit dem, was im Text steht. Sie kreisen ein Bild ein, das zum Tier passt, aber nicht zur Frage. Bei zwei Tieren auf dem schwereren Blatt vermischen sie die Texte.",
        "words": "Lies den Sachtext langsam vor und dann jede Frage. Frag nach: „Woher wissen wir das? Steht das im Text?“ Lass das Kind die Antwort in einem Satz sagen: „Die Kuh frisst Gras.“ Lies den Text bei Unsicherheit noch einmal vor.",
        "watch": "Der Sachtext und die Fragen stehen auf der Seite für die Erwachsenen. Das leichtere Blatt hat ein Tier und drei Fragen mit zwei Bildern zur Wahl, das Blatt für alle ein anderes Tier und drei Fragen mit drei Bildern. Auf dem schwereren geht es um zwei Tiere und vier Fragen. Achte darauf, wer seine Antwort mit dem Text begründet, nicht mit eigenen Erlebnissen."
      }
    },
    "K:pictures-and-text": {
      "title": "Bilder, die etwas erklären: Blume und Baum",
      "objective": "Die Kinder lesen ein Erklärbild: Sie fahren den Pfeil mit dem Finger nach, finden die Nummer zu einem Teil der Blume oder des Baums und malen ihn an oder kreisen die Nummer ein.",
      "routine": "Grabt im Garten eine Blume (etwa ein Gänseblümchen oder Löwenzahn) mit Wurzeln aus, oder bring eine Topfpflanze mit. Die Kinder zeigen Blüte, Blatt, Stängel und Wurzeln und sagen die Wörter. Dann legt ihr Wortkarten mit Pfeilen aus Wolle an die echte Pflanze: So entsteht ein Erklärbild. Draußen sucht ihr an einem Baum Stamm, Äste, Krone und Wurzeln.",
      "note": {
        "mistake": "Die Kinder schauen auf die Nummer, aber nicht, wohin der Pfeil zeigt, und malen den Teil an, der neben der Nummer liegt. Stängel und Stamm, Blüte und Blatt verwechseln sie.",
        "words": "Sag: „Die Nummer sitzt am Ende des Pfeils. Fahr den Pfeil mit dem Finger entlang: Wo kommst du an?“ Benenne die Teile zuerst gemeinsam am Bild. Frag: „Welche Nummer zeigt auf die Wurzeln?“",
        "watch": "Die Aufträge und Fragen stehen auf der Seite für die Erwachsenen. Auf dem leichteren Blatt malt das Kind die Teile der Blume in den Farben an, die du sagst. Auf dem Blatt für alle kreist es zu vier Teilen der Blume die Nummer ein. Auf dem schwereren ist es ein Apfelbaum mit fünf Teilen (Wurzeln, Stamm, Ast, Krone, Äpfel). Achte darauf, wer den Pfeil wirklich verfolgt."
      }
    },
    "K:numbered-steps-how-to": {
      "title": "Schritt für Schritt: eine Bildanleitung",
      "objective": "Die Kinder hören eine Anleitung Schritt für Schritt, finden zu jedem Schritt das Bild und schreiben 1, 2, 3 (und weiter) darunter; auf dem schwereren Blatt malen sie eine eigene Anleitung.",
      "routine": "Macht zusammen einen Obstsalat oder ein Käsebrot nach einer Bildanleitung, die an der Wand hängt. Vor jedem Schritt zeigt ein Kind auf das Bild und sagt die Zahl. Vor dem Schneiden gilt: Das Messer benutzen die Kinder nur mit einem Erwachsenen, und ihr wascht zuerst die Hände. Danach mischst du die Bilder, und die Kinder ordnen sie neu.",
      "note": {
        "mistake": "Die Kinder nummerieren die Bilder so, wie sie auf dem Blatt stehen, nicht nach der Anleitung. Bei zwei Anleitungen auf einem Blatt vermischen sie die Schritte. Beim eigenen Blatt malen sie drei Bilder, die keine Reihenfolge haben.",
        "words": "Lies die Anleitung mit den Zahlen vor: „Erstens … Zweitens …“ Sag: „Die Bilder stehen durcheinander. Such das Bild zum ersten Schritt.“ Frag beim eigenen Blatt: „Was machst du zuerst? Was dann? Kann man es auch anders herum machen?“",
        "watch": "Die Anleitungen stehen auf der Seite für die Erwachsenen. Das leichtere Blatt hat zwei Anleitungen mit je drei Schritten (etwa Käsebrot und Zähne putzen), das Blatt für alle zwei mit je vier Schritten (etwa Pfannkuchenteig und Obstsalat). Auf dem schwereren sind es eine Anleitung mit fünf und eine mit vier Schritten, und das Kind malt eine eigene Anleitung in drei Bildern. Achte darauf, wer erklärt, warum die Reihenfolge wichtig ist."
      }
    },
    "K:books-screens-sounds": {
      "title": "Bilderbuch, Bildschirm, Hörbuch",
      "objective": "Die Kinder unterscheiden Bilderbuch, Film und Hörbuch an ihren Merkmalen (Bilder zum Anschauen, Ton, bewegte Bilder) und ordnen Beschreibungen dem richtigen Medium zu.",
      "routine": "Dieselbe Geschichte dreimal: Ihr schaut ein Bilderbuch an, hört die Geschichte als Hörbuch (Toniebox, CD) mit geschlossenen Augen und seht, wenn ihr habt, einen ganz kurzen Film dazu. Danach fragt ihr: „Was hast du gesehen? Was gehört? Was hat sich bewegt? Was hat dir am besten gefallen?“ Haltet den Film kurz, wenige Minuten genügen.",
      "note": {
        "mistake": "Die Kinder halten das Hörbuch für einen Film, weil beide Ton haben, oder denken, beim Bilderbuch gibt es auch Musik. In der Tabelle auf dem schwereren Blatt malen sie beim Film nur einen Punkt.",
        "words": "Zeig die Zeichen oben: das Bilderbuch, den Fernseher für den Film, die Kopfhörer für das Hörbuch. Lies jeden Satz vor und frag: „Siehst du Bilder? Hörst du etwas? Bewegen sich die Bilder?“ Beim Film: „Er hat alle drei: Bilder, Ton und Bewegung.“",
        "watch": "Die Sätze stehen auf der Seite für die Erwachsenen. Das leichtere Blatt hat vier Sätze: Bilderbuch oder Hörbuch. Das Blatt für alle hat sechs Sätze mit Bilderbuch, Film und Hörbuch. Auf dem schwereren sind es drei Sätze, dann malt das Kind in einer Tabelle an, was jedes Medium hat: Bilder zum Anschauen, Ton, bewegte Bilder. Sprich mit den Kindern auch darüber, wie lange man auf einen Bildschirm schaut."
      }
    },
    "K:posters-persuade": {
      "title": "Was will das Plakat von mir?",
      "objective": "Die Kinder unterscheiden Sätze, die etwas erzählen, von Sätzen, die wollen, dass wir etwas tun; sie finden heraus, wozu ein Plakat einlädt, und gestalten auf dem schwereren Blatt ein eigenes Plakat.",
      "routine": "Bring zwei oder drei echte Plakate mit (Sommerfest, Flohmarkt, Laternenumzug) oder fotografiert Plakate im Ort. Du liest vor, was darauf steht, und die Kinder überlegen: „Was will das Plakat von uns? Kommen, mitmachen, kaufen?“ Dann plant ihr ein Plakat für ein Kita-Fest: Was muss darauf, damit alle kommen?",
      "note": {
        "mistake": "Die Kinder halten jeden Satz, der laut oder fröhlich klingt, für ein Plakat und jeden ruhigen Satz für eine Geschichte. Beim Plakat kreisen sie ein Bild ein, das zum Bild auf dem Plakat passt, nicht zu dem, was man tun soll.",
        "words": "Erkläre: „Ein Plakat will, dass wir etwas tun: kommen, mitmachen, leise sein. Eine Geschichte erzählt uns etwas.“ Lies vor und frag: „Will der Satz etwas von dir? Was sollst du tun?“ Beim eigenen Plakat: „Was sollen die anderen tun? Wie zeigst du es?“",
        "watch": "Auf dem leichteren Blatt hört das Kind sechs Sätze und malt den Punkt unter dem Buch (erzählt etwas) oder dem Plakat (will etwas von mir) an. Auf dem Blatt für alle stehen vier Plakate (etwa Kinderchor, Plätzchen backen, Schwimmkurs, Tanzen), und das Kind kreist ein, was wir tun sollen. Auf dem schwereren sind es zwei Plakate, dann gestaltet es ein eigenes. Lies jeden Plakattext vor."
      }
    },
    "K:class-research-plan": {
      "title": "Unser Projekt: fragen, suchen, finden, zeigen",
      "objective": "Die Kinder wählen ein Thema, stellen eine Frage, überlegen, wo sie die Antwort finden (Sachbuch, jemanden fragen, draußen beobachten, mit einem Erwachsenen im Internet), und zeigen, was sie herausgefunden haben.",
      "routine": "Sammelt im Morgenkreis Fragen der Kinder („Was fressen Igel?“, „Wie wird aus der Raupe ein Schmetterling?“). Die Gruppe stimmt mit Muggelsteinen ab, welcher Frage ihr nachgeht. Dann sucht ihr gemeinsam: in der Bücherei, bei einer Expertin (der Oma mit Bienen), draußen mit der Lupe. Am Ende zeigt ihr die Antwort mit einem Plakat oder einem kleinen Vortrag.",
      "note": {
        "mistake": "Die Kinder wählen ein Thema, haben aber keine Frage dazu, oder ihre Frage lässt sich nicht beantworten („Warum gibt es Igel?“). Beim Herausgefundenen malen sie, was sie schon vorher wussten.",
        "words": "Frag: „Was möchtest du über Igel wissen? Mach eine Frage daraus.“ Schreib die Frage auf die Linie. Dann: „Wo können wir nachschauen? Wen können wir fragen?“ Am Ende: „Was wussten wir vorher? Was wissen wir jetzt?“",
        "watch": "Auf dem leichteren Blatt kreist das Kind ein Thema ein und malt, was die Gruppe herausgefunden hat. Auf dem Blatt für alle kreist es dazu ein, wo ihr sucht. Auf dem schwereren kommt hinzu, wie ihr es zeigt. Fragen, die Kinder oft haben, stehen auf der Seite für die Erwachsenen. Ein Projekt dauert mehrere Tage; das Blatt begleitet es. Achte darauf, dass die Frage von den Kindern kommt."
      }
    },
    "K:choose-a-book-and-read": {
      "title": "Ich suche mir ein Buch aus",
      "objective": "Die Kinder hören, was sich ein Kind wünscht, schauen die Titelbilder an und wählen das Buch, das passt; sie sagen, woran sie es erkannt haben, und erzählen von ihrem Lieblingsbuch.",
      "routine": "Besucht die Stadtbücherei oder baut in der Leseecke eine kleine Bücherei auf: Bücher liegen mit dem Titelbild nach vorn. Jedes Kind sucht sich ein Buch aus und sagt, warum: „Ich will etwas über Dinos wissen.“ Mit einem Ausweis aus Pappe „leiht“ es das Buch aus und schaut es mit einem Freund an.",
      "note": {
        "mistake": "Die Kinder wählen das Buch mit dem schönsten Titelbild, nicht das, das zum Wunsch passt. Ein Sachbuch und eine Geschichte über dasselbe Tier verwechseln sie.",
        "words": "Lies den Wunsch und die Buchtitel vor. Frag: „Was will das Kind wissen oder hören? Welches Buch hilft ihm?“ Dann: „Woran hast du das erkannt? Am Bild vorn oder am Titel?“",
        "watch": "Die Wünsche und Titel stehen auf der Seite für die Erwachsenen. Das leichtere Blatt hat vier Wünsche mit zwei Büchern zur Wahl, das Blatt für alle drei Wünsche mit drei Büchern. Auf dem schwereren sind es zwei Wünsche, dann malt das Kind sein Lieblingsbuch und malt den Daumen an, wie es ihm gefallen hat. Achte darauf, wer schon Sachbuch und Geschichte unterscheidet."
      }
    },
    "K:opinion-favorite-why": {
      "title": "Mein Lieblingsbuch, weil …",
      "objective": "Die Kinder malen das Titelbild ihres Lieblingsbuches, kreisen ein, warum sie es mögen (lustig, spannend, mit Tieren, mit Fahrzeugen), und sagen im Kreis einen Satz mit „weil“.",
      "routine": "Lieblingsbuch-Kreis: Jedes Kind bringt sein Lieblingsbuch von zu Hause mit oder holt es aus der Leseecke. Es zeigt das Titelbild und sagt: „Mein Lieblingsbuch ist …, weil …“ Die anderen dürfen eine Frage stellen. Legt die Bücher danach in eine Ausstellung mit einem Herz für jedes Buch.",
      "note": {
        "mistake": "Die Kinder sagen nur „weil es schön ist“ oder zählen auf, was im Buch passiert, statt einen Grund zu nennen. Manche malen das Titelbild genau ab und vergessen das Einkreisen.",
        "words": "Frag: „Warum magst du das Buch? Ist es lustig? Spannend? Kommen Tiere darin vor?“ Hilf mit dem Satzanfang: „Ich mag das Buch, weil …“ Frag nach: „Was ist deine Lieblingsstelle?“ Es darf mehr als ein Grund eingekreist werden.",
        "watch": "Auf dem leichteren Blatt malt das Kind das Titelbild und kreist ein, warum es das Buch mag. Auf dem Blatt für alle malt es dazu, was im Buch passiert. Auf dem schwereren erzählt es, und ein Erwachsener schreibt mit. Es gibt kein falsches Lieblingsbuch. Achte darauf, wer einen eigenen Grund findet, der nicht auf dem Blatt steht."
      }
    },
    "K:small-moment-draw-write": {
      "title": "Das habe ich erlebt: malen und erzählen",
      "objective": "Die Kinder malen ein eigenes Erlebnis, auf den schwereren Stufen in zwei oder drei Bildern (zuerst, dann, zum Schluss), kreisen ein, wie sie sich gefühlt haben, und erzählen es einem anderen Kind.",
      "routine": "Erinnerungskiste: Jedes Kind bringt ein Foto oder ein kleines Ding mit, das an ein Erlebnis erinnert (eine Muschel vom Urlaub, eine Eintrittskarte). Im Kreis erzählt es mit „zuerst, dann, zum Schluss“ und sagt, wie es sich gefühlt hat. Die anderen fragen nach.",
      "note": {
        "mistake": "Die Kinder malen den ganzen Tag in einem Bild oder etwas, das sie sich wünschen, statt eines Erlebnisses. Bei drei Bildern sind die Bilder gleich oder ohne Reihenfolge. Das Gefühl kreisen sie nach dem Gesicht aus, das sie am liebsten mögen.",
        "words": "Sag: „Denk an einen Moment, den du wirklich erlebt hast. Was war das Wichtigste?“ Bei mehreren Bildern: „Was war zuerst? Was dann? Wie ging es aus?“ Frag: „Wie hast du dich da gefühlt? Warum?“",
        "watch": "Oben sind Ideen (Ausflug, Geburtstag, Spielplatz, Baden); das Kind darf auch etwas anderes erzählen. Das leichtere Blatt hat ein Bild, das Blatt für alle zwei (zuerst, dann), das schwerere drei (zuerst, dann, zum Schluss); dort schreibt ein Erwachsener einen Satz auf. Unten kreist das Kind ein Gefühl ein. Achte darauf, wer schon in der Reihenfolge erzählt."
      }
    },
    "K:dictate-a-story": {
      "title": "Ich erzähle, du schreibst: unser Abschiedsbuch",
      "objective": "Die Kinder malen ein Erlebnis oder eine Geschichte, erzählen dazu, und ein Erwachsener schreibt genau auf, was sie sagen; beim Vorlesen zeigen sie auf jedes Wort. Die Seiten werden zum Abschiedsbuch der Gruppe.",
      "routine": "Schaut gemeinsam Fotos aus dem Kita-Jahr an: das Laternenfest, den Ausflug, den Schnee. Jedes Kind wählt eine Erinnerung für das Abschiedsbuch. Ein Kind diktiert dir einen Satz, du schreibst ihn groß auf und liest ihn langsam vor; das Kind zeigt auf jedes Wort. Zum Schluss heftet ihr alle Seiten zu einem Buch, das in der Leseecke bleibt.",
      "note": {
        "mistake": "Die Kinder erzählen sehr lang oder nur ein Wort. Erwachsene verbessern beim Aufschreiben, was das Kind sagt, oder machen es schöner. Beim Zeigen springt der Finger über kleine Wörter.",
        "words": "Frag: „Was passiert auf deinem Bild? Erzähl es mir, ich schreibe genau mit.“ Schreib Wort für Wort, ohne zu verbessern. Lies dann langsam vor: „Zeig auf jedes Wort, das ich lese.“ Frag: „Möchtest du noch etwas dazu sagen?“",
        "watch": "Oben sind Ideen, wovon das Kind erzählen kann. Auf dem leichteren Blatt malt es ein Bild, auf dem Blatt für alle zwei (was zuerst war, was danach), auf dem schwereren drei (Anfang, Mitte, Schluss). Ein Erwachsener schreibt jedes Mal auf, was das Kind sagt. Achte darauf, wer schon eine kleine Geschichte mit Anfang und Ende erzählt; hebt die Seiten für das Abschiedsbuch auf."
      }
    }
  }
};
