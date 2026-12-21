'use strict';
/**
 * Guest teacher scripts, language de: the teaching points of the German week lessons (Vertretungsstunden) that had
 * no script after the C3 rebuild of lists/build-de-weeks.js (2026-12-17): Mathe, Deutsch and Sachunterricht, Klasse 1
 * to 3. New points get their whole script, written for the type the lessons use first; every further type of the point
 * gets '<type>@w' when its task differs. Every script is true of EVERY page of its type (a week lesson may hand out the
 * easier, the core or the harder page): no answer, word, number or picture that only one page has; written from the
 * printed instruction and the page text. The lesson reviews what the class was taught; nothing here teaches something
 * new. Nothing is tried out for real: no fire, no electricity, no heat, no knives, nothing to taste, no medicines.
 * Body, feelings, secrets and safety use the prevention wording of German schools (Nein sagen, weggehen, einer
 * Vertrauensperson erzählen; gute und schlechte Geheimnisse). Merged into frontend/content/sub-plans/scripts/de.json
 * by scripts/sub-plans/apply-texts.js.
 */

module.exports = {
  loc: 'de',
  points: {
    // ======== Deutsch ========
    'K:story-sequencing': {
      say: '„Auf diesem Blatt sind die Bilder einer Geschichte durcheinandergeraten. Schaut genau, was sich von Bild zu Bild verändert, und schreibt die Zahlen der Reihe nach in die Kästchen: 1 für das erste Bild, dann 2, 3 und so weiter.“',
      first: 'Nehmen Sie die erste Geschichte gemeinsam. Fragen Sie: „Was passiert ganz am Anfang? Und was ist am Ende anders?“ Die Kinder schreiben zuerst die 1 unter das Anfangsbild und die letzte Zahl unter das Schlussbild, dann ordnen alle die Bilder dazwischen.',
      stuck: 'Das Kind sucht zuerst das Bild, auf dem noch nichts passiert ist, und dann das Bild, auf dem alles fertig ist. Fragen Sie bei den übrigen Bildern: „Was muss vorher geschehen sein?“ Lassen Sie das Kind die Geschichte zum Schluss in der richtigen Reihenfolge erzählen.',
      byType: {
        'K-379': {
          first: 'Nehmen Sie die erste Geschichte gemeinsam. Fragen Sie: „Was passiert ganz am Anfang? Und was ist am Ende anders?“ Die Kinder schreiben zuerst die 1 in das Kästchen des Anfangsbildes und die letzte Zahl in das Kästchen des Schlussbildes, dann ordnen alle die Bilder dazwischen.',
        },
      },
    },
    'K:singular-plural': {
      say: '„Ist nur eins zu sehen, sagen wir die Einzahl. Sind es mehrere, sagen wir die Mehrzahl, und das Wort heißt anders. Spurt bei jedem Bild das Wort für viele nach.“',
      first: 'Halten Sie einen Stift hoch und sagen Sie „ein Stift“, dann zwei Stifte: „zwei Stifte“. Die Kinder hören, was am Wort dazukommt. Nehmen Sie das erste Bild des Blattes gemeinsam: Alle sagen die Einzahl, dann die Mehrzahl, dann spuren sie.',
      stuck: 'Das Kind zeigt auf das Bild, auf dem nur eins ist, und sagt das Wort, dann auf das Bild mit mehreren und sagt: „zwei …“. Fragen Sie: „Was hörst du anders?“ Dann spurt es das Wort für viele langsam nach und spricht es dabei leise mit.',
    },
    '2:articles-definite-indefinite': {
      say: '„Jedes Nomen hat einen Begleiter: der, die oder das, oder ein und eine. Schreibt zu jedem Bild das Nomen mit der, die oder das und mit ein oder eine. Steht eine Form schon da, schreibt ihr nur die andere.“',
      first: 'Schreiben Sie an die Tafel: der → ein, die → eine, das → ein. Lassen Sie die Kinder zu jeder Zeile ein Nomen aus dem Klassenzimmer nennen. Lösen Sie das erste Bild des Blattes gemeinsam.',
      stuck: 'Das Kind sagt das Nomen laut mit der, mit die und mit das und hört, was richtig klingt. Erinnern Sie an die Tafel: Zu der und das gehört ein, zu die gehört eine. Bei unsicheren Wörtern darf es im Wörterbuch nachschauen, wenn eines in der Klasse ist.',
    },
    '2:spelling-rules': {
      say: '„Sprecht jedes Wort in Silben. Ist der erste Selbstlaut kurz, macht ihr einen Punkt darunter, ist er lang, einen Strich. Hört ihr nach einem kurzen Selbstlaut nur einen Mitlaut, schreibt ihr ihn doppelt. Nach einem langen Selbstlaut steht nur ein Mitlaut.“',
      first: 'Lesen Sie das Beispiel im Kasten vor und klatschen Sie die Silben: Rit-ter, kurz, zwei t; Na-se, lang, ein s. Nehmen Sie das erste Wort des Blattes gemeinsam: Silben sprechen, Punkt oder Strich, dann ein oder zwei Mitlaute in die Lücke. Zeigen Sie bei den kurzen Wörtern unten: Erst verlängern, dann hört man es.',
      stuck: 'Das Kind schwingt das Wort in Silben und hält beim ersten Selbstlaut an: „Klingt er kurz und schnell oder lang und gedehnt?“ Kurz, und es hört nur einen Mitlaut: Punkt, und der Mitlaut wird doppelt geschrieben. Lang: Strich und ein Mitlaut. Bei einem kurzen Wort sucht es zuerst die Mehrzahl oder ein längeres Wort.',
    },
    '3:dialogue-and-description': {
      say: '„In jedem Satz spricht jemand. Sucht zuerst, was genau gesagt wird. Dann setzt ihr die Redezeichen: Doppelpunkt nach dem Begleitsatz, Anführungszeichen unten am Anfang und oben am Ende des Gesagten. Macht dabei genau, was auf eurem Blatt steht: gelb anmalen, nachspuren oder den ganzen Satz schreiben.“',
      first: 'Lesen Sie das Beispiel im Kasten vor und zeigen Sie an der Tafel die Reihenfolge: Begleitsatz, Doppelpunkt, Anführungszeichen unten, das Gesagte mit seinem Satzzeichen, Anführungszeichen oben. Nehmen Sie den ersten Satz des Blattes gemeinsam: Wer spricht? Was sagt die Person genau?',
      stuck: 'Fragen Sie: „Welche Wörter würde die Person in einer Sprechblase sagen?“ Genau diese malt das Kind gelb an. Dann geht es mit dem Finger die Reihenfolge an der Tafel ab und setzt Zeichen für Zeichen. Das Satzzeichen des Gesagten steht in der Sprechblase.',
    },
    '3:proofread-own-text': {
      say: '„Heute seid ihr Fehlerdetektive. Prüft den Text mit der Checkliste, Schritt für Schritt. Schreibt das richtige Wort über den Fehler und die Nummer des Schritts daneben.“',
      first: 'Lesen Sie die Checkliste mit der Klasse und zeigen Sie: Jeder Schritt ist eine eigene Suche. Lesen Sie den ersten Satz des Textes gemeinsam und gehen Sie die Schritte der Reihe nach durch: Satzanfang groß? Nomen groß? Satzzeichen gesetzt? Lassen Sie die Kinder am Ende zählen, wie viele Fehler sie gefunden haben, und das Ergebnis eintragen.',
      stuck: 'Das Kind sucht nicht alles auf einmal, sondern nimmt einen Schritt der Checkliste und liest den ganzen Text nur dafür durch, zum Beispiel nur die Satzanfänge. Bei einem Wort, bei dem es unsicher ist, spricht es in Silben, verlängert es oder schaut im Wörterbuch nach.',
    },
    '1:words-by-category': {
      say: '„Wörter, die zusammengehören, haben einen Oberbegriff. In jeder Gruppe hat sich ein Kuckucksei versteckt: ein Wort, das nicht dazugehört. Streicht es durch und schreibt den Oberbegriff auf die Linie.“',
      first: 'Lesen Sie die Wörter im Wortspeicher vor. Lesen Sie die erste Gruppe gemeinsam und fragen Sie: „Was sind diese Dinge alle? Welches Wort passt nicht dazu?“ Zeigen Sie dann unten: Zu jedem Oberbegriff sammeln die Kinder eigene Wörter.',
      stuck: 'Das Kind liest jedes Wort der Gruppe und fragt sich: „Was ist das: etwas zum Anziehen, zum Essen, zum Fahren?“ Das Wort, bei dem die Antwort anders ist, ist das Kuckucksei. Den Oberbegriff findet es im Wortspeicher.',
    },
    // (2026-12-20, C4 rebuild of the weeks: the Klasse-3 morning pool had no other page left for week 40)
    '3:prefixes-ver-vor': {
      say: '„Baut die Wörter aus ver- oder vor- und dem Verb und schreibt sie auf. Wo Sätze mit einer Lücke stehen, lest ihr jeden Satz und setzt ver oder vor ein.“',
      first: 'Schreiben Sie „ver + packen“ und „vor + lesen“ an die Tafel und setzen Sie die beiden Wörter gemeinsam zusammen: verpacken, vorlesen. Zeigen Sie: ver- und vor- schreibt man immer mit v. Dann löst jedes Kind die erste Aufgabe des Blattes allein.',
      stuck: 'Das Kind setzt beide Bausteine ein und spricht beide Wörter laut, zum Beispiel „verpacken, vorpacken“. Fragen Sie: „Welches Wort passt zum Sinn des Satzes?“ Oft gibt es beide Wörter, aber sie bedeuten etwas anderes (vorlesen: jemandem laut lesen; sich verlesen: falsch lesen). Ist es unsicher, sieht es im Wörterbuch nach, was das Wort bedeutet.',
    },
    '3:abc-order-third-letter': {
      say: '„Nummeriert die Wörter jeder Reihe nach dem Abc. Sind die ersten zwei Buchstaben gleich, entscheidet der dritte.“',
      first: 'Lesen Sie das Beispiel im Kasten vor und sprechen Sie das Abc gemeinsam. Nehmen Sie die erste Reihe des Blattes: Die Kinder unterstreichen die gleichen Anfangsbuchstaben und kreisen den ersten Buchstaben ein, der anders ist. Dann wird nummeriert.',
      stuck: 'Das Kind vergleicht die Wörter Buchstabe für Buchstabe und kreist den ersten verschiedenen Buchstaben ein. Dann sagt es das Abc leise auf und hört, welcher dieser Buchstaben zuerst kommt. Das Abc an der Tafel oder auf einer Leiste hilft.',
    },

    // ======== Mathe ========
    '2:fraction-of-a-set': {
      say: '„Ein Bruch sagt, in wie viele gleich große Teile wir aufteilen. Die Zahl unten sagt, in wie viele gleich große Teile ihr die Bilder aufteilt, die Zahl oben, wie viele dieser Teile ihr nehmt. Kreist alle Bilder in diesen Teilen ein und schreibt auf, wie viele Bilder es sind.“',
      first: 'Legen Sie zum Beispiel sechs Stifte in eine Reihe und fragen Sie: „Wie bekomme ich die Hälfte?“ Die Kinder teilen in zwei gleich große Gruppen. Nehmen Sie die erste Aufgabe des Blattes gemeinsam: Bilder zählen, gerecht aufteilen, einen Teil einkreisen, Anzahl aufschreiben.',
      stuck: 'Das Kind zählt alle Bilder der Aufgabe. Dann teilt es sie mit Strichen oder kleinen Kreisen in so viele gleich große Gruppen auf, wie die untere Zahl sagt, und prüft, ob alle Gruppen gleich viele haben. Es kreist so viele Gruppen ein, wie die obere Zahl sagt.',
    },
    '2:symmetry-line': {
      say: '„Ein symmetrisches Bild sieht auf beiden Seiten gleich aus, wie im Spiegel. Kreist in jeder Aufgabe das Bild ein, das links und rechts gleich ist.“',
      first: 'Falten Sie ein Blatt Papier in der Mitte und zeigen Sie die Faltlinie: „Wenn beide Hälften genau aufeinanderpassen, ist das Bild symmetrisch.“ Nehmen Sie die erste Aufgabe des Blattes gemeinsam und vergleichen Sie bei jedem Bild die linke und die rechte Seite.',
      stuck: 'Das Kind legt einen Stift senkrecht in die Mitte des Bildes und vergleicht beide Seiten Stück für Stück: Form, Muster, Farbe. Ist auf einer Seite etwas anders, ist das Bild nicht symmetrisch. Ein kleiner Spiegel an der Mitte hilft, wenn einer da ist.',
      byType: {
        'G2-247@w': {
          say: '„Eine Spiegelachse teilt ein Bild in zwei Hälften, die genau gleich sind, wie im Spiegel. Prüft bei jedem Bild: Ist die gestrichelte Linie eine Spiegelachse? Kreist den Haken oder das Kreuz ein.“',
          first: 'Falten Sie ein Blatt Papier und zeigen Sie: Die Faltlinie ist eine Spiegelachse, wenn beide Hälften aufeinanderpassen. Nehmen Sie das erste Bild des Blattes gemeinsam: Die Kinder vergleichen die beiden Seiten der gestrichelten Linie und stimmen ab, Haken oder Kreuz.',
          stuck: 'Das Kind stellt sich vor, das Bild an der gestrichelten Linie zu falten. Fragen Sie: „Würden beide Teile genau aufeinanderliegen? Sind sie gleich groß und gleich geformt?“ Wenn ja, kreist es den Haken ein, sonst das Kreuz.',
        },
      },
    },
    '3:add-subtract-time': {
      say: '„Lest zuerst ab, wie spät es auf der Uhr ist. Dann rechnet ihr so viele Stunden und Minuten dazu oder zieht sie ab, wie am Pfeil steht, und schreibt die neue Uhrzeit auf.“',
      first: 'Zeichnen Sie eine Uhr an die Tafel und wiederholen Sie: Der kurze Zeiger zeigt die Stunde, der lange die Minuten. Nehmen Sie die erste Aufgabe gemeinsam: Uhrzeit ablesen, auf das Zeichen am Pfeil achten, plus oder minus, dann erst die Stunden und danach die Minuten rechnen.',
      stuck: 'Das Kind schreibt die Startzeit zuerst als Zahl auf. Dann rechnet es nur die Stunden, mit den Fingern Stunde für Stunde vor oder zurück, danach die Minuten. Erinnern Sie: Eine halbe Stunde sind 30 Minuten, und nach 60 Minuten beginnt eine neue Stunde.',
    },
    '3:balance-equations': {
      say: '„Bei einer Waage im Gleichgewicht sind beide Seiten gleich schwer. Rechnet aus, wie viel auf der einen Seite liegt, und schreibt die Zahl, die auf der anderen Seite fehlt.“',
      first: 'Zeichnen Sie eine Waage an die Tafel und schreiben Sie auf eine Seite eine kleine Aufgabe, auf die andere eine Zahl und eine Lücke. Fragen Sie: „Wie viel liegt links? Wie viel fehlt rechts noch, damit es gleich viel ist?“ Lösen Sie die erste Aufgabe des Blattes gemeinsam.',
      stuck: 'Das Kind rechnet zuerst die Seite aus, auf der alles steht, und schreibt das Ergebnis klein darüber. Dann fragt es: „Wie viel muss ich zu der Zahl auf der anderen Seite noch dazutun, damit es genauso viel ist?“ Zum Schluss prüft es, ob beide Seiten gleich viel ergeben.',
    },
    '3:chance-more-likely': {
      say: '„Ihr zieht ohne hinzusehen ein Plättchen aus einem Beutel. Schaut euch das Plättchen links an. Kreuzt den Beutel an, aus dem ihr dieses Plättchen wahrscheinlicher zieht.“',
      first: 'Fragen Sie: „In einem Beutel sind fast nur rote Plättchen, in einem anderen fast nur blaue. Aus welchem ziehe ich eher ein rotes?“ Nehmen Sie die erste Aufgabe des Blattes gemeinsam: Die Kinder zählen in jedem Beutel die passenden und die anderen Plättchen und vergleichen: In welchem Beutel gibt es viele passende und wenige andere?',
      stuck: 'Das Kind zählt in jedem Beutel die Plättchen, die genauso aussehen wie das Plättchen links, und die anderen Plättchen, und schreibt beide Zahlen daneben. Fragen Sie: „In welchem Beutel hat dein Plättchen die besten Chancen, weil es viele davon gibt und wenige andere?“',
    },

    // ======== Sachunterricht ========
    '1:safe-or-unsafe-stay-away': {
      say: '„An einem sicheren Ort passen Erwachsene auf, und es gibt Regeln. Kreist bei jedem Ort ein, ob er sicher oder gefährlich ist. Dann nummeriert ihr, was ihr tut, wenn ihr etwas Gefährliches findet.“',
      first: 'Lesen Sie den Kasten oben vor und sprechen Sie die vier Schritte gemeinsam: „Stopp! Nicht anfassen. Weggehen. Einem Erwachsenen Bescheid sagen.“ Lesen Sie den ersten Ort des Blattes vor und fragen Sie: „Passt hier ein Erwachsener auf? Kann man sich schwer verletzen?“',
      stuck: 'Das Kind prüft jeden Ort mit zwei Fragen: „Ist ein Erwachsener da, der aufpasst? Gibt es etwas, das mich schwer verletzen kann?“ Bei den Schritten sagt es die Regel aus dem Kasten laut auf und sucht jeden Schritt in dieser Reihenfolge.',
    },
    '1:class-meeting': {
      say: '„Wenn wir miteinander reden, helfen uns Gesprächsregeln. Kreuzt jede Regel an, an die ihr euch gehalten habt, und schreibt auf, was ein anderes Kind gesagt hat und was ihr selbst denkt. Unten kreist ihr einen Klassendienst ein, den ihr gern macht.“',
      first: 'Lesen Sie die Gesprächsregeln vor und halten Sie mit der Klasse ein kurzes Gespräch im Kreis, zum Beispiel: „Was hat euch in dieser Woche Freude gemacht?“ Achten Sie gemeinsam auf die Regeln: Einer spricht, die anderen schauen das Kind an, das spricht, und warten, bis sie dran sind. Fragt das Blatt, wie oft die Dienste wechseln, fragen Sie die Klasse: „Wie oft wechseln bei euch die Dienste?“ Danach füllen die Kinder das Blatt aus.',
      stuck: 'Sagen Sie dem Kind: Hier gibt es keine falsche Antwort, es kreuzt ehrlich an. Fragen Sie: „Was hat ein Kind im Kreis gesagt? Was denkst du darüber?“ Das Kind darf seinen Satz zuerst sagen und dann aufschreiben; bei den Diensten liest es die Wörter mit Ihnen.',
    },
    '1:where-in-the-classroom': {
      say: '„Der Plan zeigt ein Klassenzimmer von oben. Links und rechts heißt: so, wie ihr auf den Plan schaut. Lest jede Frage und kreist die richtige Antwort ein.“',
      first: 'Lesen Sie mit der Klasse die Namen auf dem Plan und lassen Sie die Kinder jeden Ort mit dem Finger zeigen. Erklären Sie an der Tafel: „Direkt links neben“ ist der nächste Platz links, „zwischen“ ist der Platz in der Mitte von zwei Orten. Lösen Sie die erste Frage gemeinsam.',
      stuck: 'Das Kind legt einen Finger auf den Ort, der in der Frage genannt ist, und schiebt ihn einen Platz weiter nach links oder rechts. Bei „zwischen“ legt es zwei Finger auf die beiden Orte und schaut, was in der Mitte liegt. Das Blatt bleibt dabei gerade vor ihm liegen.',
    },
    '1:landforms-water-weather': {
      say: '„Eine Landschaft hat Formen wie Berge, Hügel und Täler. Gewässer sind Flüsse, Seen, Teiche und das Meer. Wetter ist, wie die Luft heute draußen ist: Kreist bei jedem Wort ein, wozu es gehört, und kreuzt dann die besten Antworten an.“',
      first: 'Lesen Sie den Kasten oben vor und schreiben Sie die drei Wörter an die Tafel: Landschaft, Gewässer, Wetter. Lassen Sie die Kinder zu jedem Wort ein Beispiel nennen. Nehmen Sie die erste Aufgabe des Blattes gemeinsam.',
      stuck: 'Fragen Sie: „Kann man darauf stehen oder hinaufsteigen? Dann ist es eine Landschaft. Ist es Wasser? Dann ist es ein Gewässer. Ändert es sich von Tag zu Tag am Himmel und in der Luft? Dann ist es Wetter.“ Bei den Fragen unten liest das Kind den Satz noch einmal und streicht die Antworten, die nicht passen.',
    },
    '1:light-inventions': {
      say: '„Menschen haben viele Dinge erfunden, die Licht machen oder Licht zurückwerfen. Jedes hilft auf seine Weise. Kreuzt bei jeder Erfindung an, wie sie den Menschen hilft.“',
      first: 'Zeigen Sie auf eine Lampe im Raum und fragen Sie: „Wem hilft diese Lampe? Wie?“ Lesen Sie die erste Erfindung des Blattes und ihre Antworten gemeinsam vor. Die Kinder überlegen, wo sie so etwas schon gesehen haben, und kreuzen an.',
      stuck: 'Fragen Sie das Kind: „Wo steht oder hängt das? Drinnen, an der Straße, am Fahrrad, am Meer? Wer schaut darauf?“ Dann liest es die Antworten einzeln vor und streicht die, die nicht dazu passen.',
    },
    '1:weather': {
      say: '„Wettersymbole zeigen mit einem kleinen Bild, wie das Wetter ist. Sucht zu jedem Symbol das Wort im Kasten und schreibt es auf, in jedes Kästchen einen Buchstaben.“',
      first: 'Lesen Sie die Wörter im Kasten mit der Klasse vor. Zeichnen Sie ein Symbol an die Tafel, zum Beispiel eine Sonne, und fragen Sie, welches Wort dazugehört. Nehmen Sie das erste Symbol des Blattes gemeinsam und zählen Sie die Kästchen: So viele Buchstaben hat das Wort.',
      stuck: 'Das Kind sagt, was es auf dem Symbol sieht, und sucht das Wort im Kasten. Es zählt die Buchstaben des Wortes und die Kästchen: Passt es? Dann schreibt es Buchstabe für Buchstabe ab und vergleicht zum Schluss mit dem Kasten.',
      byType: {
        'G1-363@w': {
          say: '„Auf diesem Blatt seht ihr das Wetter einer ganzen Woche. Lest jede Frage und kreist den Tag ein, an dem es dieses Wetter gibt.“',
          first: 'Lesen Sie die Wochentage mit der Klasse vor und lassen Sie die Kinder bei jedem Tag sagen, welches Wetter das Symbol zeigt. Lesen Sie die erste Frage vor; die Kinder suchen das passende Symbol und kreisen den Tag darunter ein.',
          stuck: 'Das Kind liest die Frage und überlegt, welches Symbol zu diesem Wetter gehört. Dann fährt es mit dem Finger die Woche entlang, bis es das Symbol findet, und liest den Tag darüber oder darunter. Diesen Tag kreist es in der Zeile der Frage ein.',
        },
      },
    },
    '1:sun-earth-moon': {
      say: '„Die Sonne, die Erde und der Mond erzählen etwas über sich. Lest jeden Satz und kreuzt an, wer ihn sagt: die Sonne, die Erde oder der Mond.“',
      first: 'Sammeln Sie an der Tafel, was die Klasse weiß: Die Sonne ist ein Stern und macht ihr eigenes Licht; die Erde ist ein Planet, auf dem wir leben; der Mond kreist um die Erde. Lesen Sie den ersten Satz des Blattes gemeinsam und lassen Sie die Kinder abstimmen.',
      stuck: 'Das Kind liest den Satz und schaut an die Tafel: Zu wem passt das? Fragen Sie: „Kann das die Sonne von sich sagen? Die Erde? Der Mond?“ Bei „am größten“ oder „am kleinsten“ hilft es, die drei nach der Größe zu ordnen: Sonne, Erde, Mond.',
      byType: {
        'G1-391@w': {
          say: '„Der Mond sieht nicht jeden Abend gleich aus. Wenn er zunimmt, wird der helle Teil jeden Abend größer; wenn er abnimmt, wird er kleiner. Schaut in jeder Reihe, ob der Mond zu- oder abnimmt, und schreibt 1 bis 5 unter die Monde.“',
          first: 'Zeichnen Sie an der Tafel eine schmale Mondsichel, einen halben Mond und einen Vollmond. Fragen Sie: „Wenn der Mond zunimmt, welcher kommt zuerst?“ Nehmen Sie die erste Reihe des Blattes gemeinsam: Zuerst schauen, ob er zu- oder abnimmt, dann den ersten Mond suchen.',
          stuck: 'Das Kind schaut zuerst, ob der Mond in dieser Reihe zu- oder abnimmt. Nimmt er zu, sucht es den Mond mit dem kleinsten hellen Teil und schreibt die 1; nimmt er ab, beginnt es mit dem größten hellen Teil. Dann sucht es immer den nächsten.',
        },
      },
    },
    '1:find-the-added-sugar': {
      say: '„Zugesetzter Zucker kommt beim Herstellen in ein Essen oder Getränk. Kreist bei jedem Bild ein, ob Zucker zugesetzt ist oder nicht. Dann lest ihr die Zutatenlisten und sucht die Wörter Zucker, Sirup, Honig oder Traubenzucker.“',
      first: 'Lesen Sie den Kasten oben vor. Fragen Sie: „Kommt das so aus der Natur, wie es ist, oder hat jemand beim Herstellen Zucker hineingetan?“ Lösen Sie das erste Bild gemeinsam. Lesen Sie dann die erste Zutatenliste mit der Klasse und lassen Sie die Kinder die Zuckerwörter unterstreichen.',
      stuck: 'Beim Bild fragt das Kind: „Kommt das so aus der Natur? Oder wird es in einer Fabrik gemacht und gesüßt?“ Bei der Zutatenliste fährt es mit dem Finger jedes Wort entlang und vergleicht mit den Zuckerwörtern aus dem Kasten. Findet es eines, ist Zucker zugesetzt.',
    },
    '1:good-citizen': {
      say: '„In jeder Geschichte kann ein Kind sich so oder so verhalten. Lest jede Geschichte, kreist ein, was richtig ist, und kreist dann das Wort ein, das dazu passt: zuverlässig, ehrlich, freundlich oder gerecht.“',
      first: 'Schreiben Sie die vier Wörter an die Tafel und lassen Sie die Kinder zu jedem ein Beispiel aus der Klasse nennen: Wer zuverlässig ist, macht, was er versprochen hat; wer ehrlich ist, sagt die Wahrheit. Lesen Sie die erste Geschichte gemeinsam und sprechen Sie über beide Möglichkeiten.',
      stuck: 'Das Kind liest beide Möglichkeiten und fragt sich: „Wie fühlt sich das andere Kind danach?“ Dann schaut es auf die vier Wörter an der Tafel: Geht es um die Wahrheit, um eine Aufgabe, um Teilen oder darum, nett zu jemandem zu sein?',
    },
    '1:models-of-the-sky': {
      say: '„Ein Modell zeigt etwas, das zu groß oder zu weit weg ist, um es in die Hand zu nehmen. Jedes Modell kann manches zeigen und manches nicht. Lest jede Frage und kreuzt die beste Antwort an.“',
      first: 'Wenn ein Globus im Raum ist, zeigen Sie ihn und fragen Sie: „Was können wir daran sehen? Was nicht?“ Sonst nennen Sie ein Spielzeugauto als Modell. Lesen Sie die erste Frage des Blattes mit allen Antworten vor und lassen Sie die Kinder begründen, welche am besten passt.',
      stuck: 'Das Kind liest jede Antwort einzeln und fragt: „Kann das Modell das wirklich zeigen?“ Bei einer Frage mit NICHT sucht es die eine Antwort, die das Modell nicht kann. Erinnern Sie: Ein Modell ist kleiner als das Echte und bewegt sich nicht von allein.',
    },
    '1:make-friends-solve-conflicts': {
      say: '„Freunde findet man, wenn man Hallo sagt, fragt, ob man mitspielen darf, teilt und sich abwechselt. Kreist bei jeder Karte ein, ob sie der Freundschaft guttut oder schadet. Dann kreuzt ihr bei jedem Streit einen fairen Weg an.“',
      first: 'Lesen Sie den Kasten oben vor und schreiben Sie die fairen Wege an die Tafel: teilen, sich abwechseln, darüber reden, einen Erwachsenen holen. Lesen Sie die erste Karte vor und fragen Sie: „Wie fühlt sich der Freund dabei?“ Die Kinder kreisen ein.',
      stuck: 'Fragen Sie das Kind: „Würdest du dich freuen, wenn ein Freund das mit dir macht?“ Beim Streit liest es jede Antwort und prüft an der Tafel, ob es ein fairer Weg ist. Fair ist, was für beide gut ist und niemandem wehtut.',
    },
    '1:animal-parents': {
      say: '„Viele Tiereltern kümmern sich um ihre Jungen: Sie füttern, wärmen, tragen und beschützen sie, und die Jungen rufen und folgen ihnen. Kreist bei jedem Tier ein, was das Elterntier tut und was das Junge tut. Es dürfen mehrere Kreise sein.“',
      first: 'Lesen Sie die Tunwörter auf dem Blatt mit der Klasse vor und lassen Sie die Kinder sie vormachen: füttern, tragen, rufen, folgen. Nehmen Sie das erste Tier gemeinsam und fragen Sie: „Was tut die Mutter oder der Vater? Was tut das Junge?“ Zeigen Sie zum Schluss die letzte Aufgabe: Ein Tier kümmert sich nie um seine Jungen.',
      stuck: 'Das Kind stellt sich das Tier mit seinem Jungen vor und fragt bei jedem Wort: „Macht das Elterntier das?“ Dann fragt es: „Und das Junge?“ Bei der letzten Aufgabe überlegt es, welches Tier seine Eier nur ablegt und dann weggeht.',
    },
    '1:teasing-or-bullying': {
      say: '„Spaß ist, wenn alle lachen. Mobbing ist, wenn jemand absichtlich und immer wieder gemein zu einem Kind ist. Kreist bei jeder Karte Spaß, Ärgern oder Mobbing ein und kreuzt dann an, was ein Kind tun kann.“',
      first: 'Lesen Sie den Kasten oben vor. Sagen Sie deutlich: „Wer gemobbt wird oder Mobbing sieht, sagt es einem Erwachsenen, dem er vertraut. Das ist kein Petzen, das ist Hilfe holen.“ Lesen Sie die erste Karte vor und fragen Sie: „Lachen alle? Passiert es immer wieder?“',
      stuck: 'Das Kind prüft jede Karte mit drei Fragen: „Lachen alle mit? Tut es jemandem weh? Passiert es absichtlich immer wieder?“ Erzählt ein Kind dabei von sich selbst, hören Sie ruhig zu, danken Sie ihm und geben Sie es an die Klassenlehrerin oder den Klassenlehrer weiter.',
    },
    '3:grain-to-bread': {
      say: '„Bis aus einem Korn ein Brot wird, passiert vieles: auf dem Feld, in der Mühle und beim Backen. Schreibt 1 bis 6 in der richtigen Reihenfolge. Dann kreuzt ihr an, ob das Brot in der Bäckerei oder in der Brotfabrik gemacht wird.“',
      first: 'Fragen Sie: „Was braucht man für ein Brot? Woher kommt das Mehl?“ Zeichnen Sie an der Tafel drei Stationen: Feld, Mühle, Backstube. Lesen Sie die Sätze des Blattes vor; die Kinder suchen zuerst, was ganz am Anfang auf dem Feld passiert.',
      stuck: 'Das Kind ordnet jeden Satz zuerst einer Station an der Tafel zu: Feld, Mühle oder Backen. Dann fragt es sich bei jeder Station: „Was muss zuerst passieren?“ Bei Bäckerei oder Brotfabrik helfen zwei Fragen: „Machen das Menschen mit den Händen oder viele Maschinen auf einmal?“ und „Ist das Brot für den eigenen Laden oder für viele Supermärkte?“',
    },
    '2:where-it-comes-from': {
      say: '„Viele Früchte werden bei uns nur zu bestimmten Zeiten geerntet. Lest im Erntekalender ab, in welchen Monaten geerntet wird, und kreuzt bei jeder Frage ja oder nein an. Dann kreuzt ihr an, was bei uns wächst und was von weit her kommt.“',
      first: 'Lesen Sie die Monate im Kalender gemeinsam vor und erklären Sie: Grün heißt, jetzt wird geerntet. Lesen Sie die erste Frage vor und zeigen Sie, wie man liest: in der Zeile der Frucht entlang bis zur Spalte des Monats. Ist das Feld grün, heißt die Antwort ja.',
      stuck: 'Das Kind legt einen Finger auf die Zeile der Frucht und einen auf die Spalte des Monats und führt beide zusammen. Beim zweiten Teil fragt es sich: „Kann das bei uns draußen wachsen? Oder braucht es das ganze Jahr Wärme?“',
    },
    '3:solve-a-conflict': {
      say: '„Einen Streit kann man fair lösen, Schritt für Schritt. Bringt die Schritte in die richtige Reihenfolge, kreist jede faire Lösung ein und ergänzt die Ich-Botschaft. Zum Schluss malt ihr eure Lösung.“',
      first: 'Lesen Sie die Schritte vor, wie sie auf dem Blatt stehen, und fragen Sie: „Was muss man zuerst tun, wenn man wütend ist?“ Ist genug Zeit, schneiden die Kinder die Schritte aus und kleben sie auf; sonst schreiben sie die Zahlen 1 bis 5 daneben. Schreiben Sie den Satzanfang der Ich-Botschaft an die Tafel: „Ich fühle mich …, wenn … Wir könnten …“',
      stuck: 'Fragen Sie: „Kann man reden, wenn man noch ganz wütend ist? Was kommt also zuerst? Und was kommt ganz am Ende, wenn beide eine Lösung haben?“ Bei den Lösungen fragt das Kind: „Ist das für beide gut?“ Bei der Ich-Botschaft sagt es zuerst laut, wie es sich fühlen würde, und schreibt es dann.',
    },
    '3:civic-virtues': {
      say: '„Im Wörterkasten stehen fünf Werte und was sie bedeuten. Lest jede Situation, schreibt den Wert auf, der passt, und nehmt jedes Wort nur einmal. Dann schreibt ihr auf, was richtig wäre.“',
      first: 'Lesen Sie die fünf Werte und ihre Bedeutung mit der Klasse vor. Lesen Sie die erste Situation vor und fragen Sie: „Worum geht es hier: um die Wahrheit, um eine Aufgabe, um gleiche Chancen, um andere gut behandeln oder um das Richtige tun, auch wenn man Angst hat?“ Erinnern Sie: Mutig ist auch, wer Hilfe bei einem Erwachsenen holt.',
      stuck: 'Das Kind liest die Situation und dann die Bedeutungen im Wörterkasten, eine nach der anderen, und fragt: „Passt das?“ Werte, die es schon benutzt hat, streicht es im Kasten leicht durch. Für „Richtig wäre es“ sagt es zuerst laut, was es selbst tun würde.',
    },
    '3:active-listening': {
      say: '„Wer aktiv zuhört, zeigt dem anderen, dass er ihm wichtig ist. Kreist bei jedem Satz ein, ob das zuhören ist oder nicht zuhören. Dann spielt ihr mit einem Partnerkind: Einer erzählt, der andere hört zu, und der Erzähler hakt ab.“',
      first: 'Spielen Sie kurz mit einem Kind vor: Das Kind erzählt etwas, Sie schauen es an, nicken und stellen eine Frage. Fragen Sie die Klasse: „Woran habt ihr gemerkt, dass ich zuhöre?“ Lesen Sie den ersten Satz des Blattes gemeinsam und lassen Sie abstimmen.',
      stuck: 'Fragen Sie das Kind: „Wenn du etwas erzählst und dein Freund macht das, merkst du dann, dass er dir zuhört?“ Beim Rollenspiel darf es sich etwas Einfaches zum Erzählen aussuchen, zum Beispiel sein Lieblingsspiel. Nach dem Erzählen tauschen die beiden.',
    },
    '3:friends-pressure-say-no': {
      say: '„Freunde können dich zu etwas drängen, das nicht gut ist, oder dir helfen, gut zu entscheiden. Kreist bei jedem Satz ein, ob er ein guter oder ein schlechter Einfluss ist, und kreuzt dann die beste Antwort an.“',
      first: 'Lesen Sie den Kasten oben vor und schreiben Sie die Schritte an die Tafel: Nein sagen, einen Grund nennen, etwas anderes vorschlagen, weggehen, einem Erwachsenen erzählen, dem du vertraust. Sagen Sie: „Das ist kein Petzen, das ist Hilfe holen.“ Lesen Sie den ersten Satz des Blattes vor und fragen Sie: „Hilft dieser Freund, gut zu entscheiden?“',
      stuck: 'Fragen Sie das Kind: „Drängt dich dieser Satz zu etwas, das dir oder anderen schadet, oder holt er dich davon weg?“ Bei den Antworten prüft es an der Tafel: Sagt die Antwort Nein und schützt dich? Wird ein Erwachsener eingeweiht? Dann ist sie die beste.',
    },
    '3:healthy-unhealthy-friendships': {
      say: '„Gute Freunde respektieren dich, sagen die Wahrheit und lassen dich auch andere Freunde haben. Kreist bei jeder Karte ein, ob sie der Freundschaft guttut, und kreuzt dann die beste Antwort an. Wenn euch in einer Freundschaft etwas Sorgen macht, sprecht mit einem Erwachsenen, dem ihr vertraut.“',
      first: 'Lesen Sie den Kasten oben vor. Sammeln Sie an der Tafel zwei Spalten: „tut der Freundschaft gut“ und „tut ihr nicht gut“. Erinnern Sie: Ein gutes Geheimnis macht Freude, wie eine Überraschung; ein schlechtes Geheimnis macht Sorgen, und das darf man immer einem Erwachsenen erzählen. Lösen Sie die erste Karte gemeinsam.',
      stuck: 'Fragen Sie das Kind: „Wie fühlst du dich, wenn ein Freund das tut: froh und sicher, oder klein, traurig oder unter Druck?“ Bei den Antworten unten sucht es die eine, bei der beide Freunde gut behandelt werden.',
    },
    '2:reading-feelings-clues': {
      say: '„Wie sich jemand fühlt, sieht man oft am Gesicht, am Körper und hört es an den Worten. Lest die Hinweise und kreist das Gefühl ein, das passt. Dann kreuzt ihr die beste Antwort an.“',
      first: 'Machen Sie ein Gefühl vor, ohne es zu nennen, zum Beispiel verschränkte Arme und ein Stampfen. Die Kinder raten und sagen, woran sie es erkannt haben. Lesen Sie dann den ersten Hinweis des Blattes vor und lassen Sie die Kinder ihn nachmachen.',
      stuck: 'Das Kind macht den Hinweis selbst nach, zum Beispiel gähnen oder große Augen machen, und fragt sich: „Wie fühle ich mich, wenn ich das tue?“ Bei den Fragen unten sucht es die Antwort, bei der es selbst gern so behandelt würde.',
    },
    '2:good-friends-fix-a-friendship': {
      say: '„Ein guter Freund ist freundlich, ehrlich, gerecht, hört zu und hält Versprechen. Kreist bei jeder Karte ein, ob das ein guter Freund ist. Dann kreuzt ihr an, wie man eine Freundschaft erhält oder nach einem Streit wieder gutmacht.“',
      first: 'Lesen Sie den Kasten oben vor und schreiben Sie an die Tafel, was nach einem Streit hilft: sich beruhigen, reden, zuhören, sich entschuldigen, zusammen eine Lösung finden. Lesen Sie die erste Karte vor und fragen Sie: „Möchtest du so einen Freund haben?“',
      stuck: 'Fragen Sie das Kind: „Wie würdest du dich fühlen, wenn ein Freund das mit dir macht?“ Bei den Antworten unten prüft es mit der Tafel: Wird es danach für beide wieder gut? Diese Antwort kreuzt es an.',
    },
    '2:three-ways-healthy': {
      say: '„Gesund sein heißt: Es geht meinem Körper gut, meinen Gefühlen und meinen Freundschaften. Ordnet jede Karte dem Teil zu, dem sie guttut: meinem Körper, meinen Gefühlen oder meinen Freundschaften.“',
      first: 'Lesen Sie die drei Überschriften vor und lassen Sie die Kinder zu jeder ein Beispiel nennen. Lesen Sie die Karten gemeinsam vor. Ist genug Zeit, schneiden die Kinder die Karten aus und kleben sie auf; sonst schreiben sie die Wörter der Karten unter die passende Überschrift.',
      stuck: 'Das Kind liest eine Karte und fragt sich: „Tut das meinem Körper gut, zum Beispiel beim Bewegen, Essen oder Schlafen? Hilft es mir, wenn ich traurig, wütend oder besorgt bin? Oder ist es etwas, das ich mit anderen zusammen tue?“',
    },
    '2:thoughts-feelings-i-message': {
      say: '„Was ihr denkt, verändert, wie ihr euch fühlt. Verbindet jeden Gedanken mit dem Gefühl, das er macht. Dann kreuzt ihr an, wie man ruhig sagt, was man fühlt und braucht.“',
      first: 'Lesen Sie den Kasten oben vor und schreiben Sie den Satzanfang an die Tafel: „Ich fühle mich …, wenn … Ich brauche …“ Lesen Sie den ersten Gedanken des Blattes vor und fragen Sie: „Wie fühlt sich jemand, der das denkt?“',
      stuck: 'Das Kind sagt den Gedanken leise mit Gefühl, so als würde es ihn selbst denken, und fragt sich, wie es sich dabei fühlt. Bei den Antworten unten sucht es die, bei der man ruhig sagt, was man fühlt oder braucht, ohne jemandem zu schaden.',
    },

    // ======== Sachunterricht, after the 2026-12-17 rebuild (no review of points only the "weitere Themen" plans hold) ========
    '1:rules-in-places': {
      say: '„An jedem Ort gibt es Regeln, die uns schützen oder das Zusammensein leichter machen. Lest jede Regel und verbindet sie mit dem Ort, an den sie gehört.“',
      first: 'Lesen Sie die Namen der Orte vor und fragen Sie, wer schon einmal dort war. Lesen Sie die erste Regel vor und fragen Sie: „Wo braucht man diese Regel? Wen schützt sie, und was passiert ohne sie?“ Die Kinder ziehen die erste Linie gemeinsam.',
      stuck: 'Lesen Sie dem Kind die Regel noch einmal vor und fragen Sie: „Wo bist du, wenn jemand das zu dir sagt?“ Das Kind sucht nach einem Wort in der Regel, das zum Ort passt, zum Beispiel etwas zum Lesen, zum Wasser oder zur Straße.',
    },
    '1:my-way-to-school-map': {
      say: '„Heute malt ihr euren Schulweg als Karte, so, als würdet ihr von oben daraufschauen. Malt einen roten Punkt an eine gefährliche Stelle und einen grünen Punkt an eine sichere Stelle.“',
      first: 'Fragen Sie: „An welchen Stellen auf dem Schulweg muss man besonders aufpassen? Wo ist es sicher?“ Sammeln Sie an der Tafel: gefährlich sind zum Beispiel Kreuzungen ohne Ampel, Einfahrten und Stellen zwischen parkenden Autos; sicher sind Zebrastreifen und Ampeln, aber auch dort erst schauen. Sagen Sie: Wer seinen Weg nicht zeigen möchte, malt einen ausgedachten Weg.',
      stuck: 'Fragen Sie das Kind: „Was siehst du, wenn du aus der Tür gehst? Und dann?“ Es malt Stück für Stück von zu Hause bis zur Schule. Für die Punkte fragt es sich: „Wo muss ich stehen bleiben und schauen?“ Dort kommt der rote Punkt hin.',
    },
    '1:old-postcard-clues': {
      say: '„Eine alte Postkarte verrät viel über früher, wenn man genau hinschaut. Schaut euch die Vorderseite und die Rückseite an, sucht die Hinweise und kreist bei jeder Frage die Antwort ein.“',
      first: 'Zeigen Sie auf dem Blatt, wo die Vorderseite und wo die Rückseite ist. Fragen Sie: „Wo könnte auf einer Postkarte stehen, wer das Foto gemacht hat, wann und wo?“ Lesen Sie die erste Frage gemeinsam und lassen Sie die Kinder den Hinweis auf der Karte mit dem Finger suchen.',
      stuck: 'Das Kind liest die Frage und überlegt: Suche ich einen Namen, eine Jahreszahl oder einen Ort? Dann fährt es mit dem Finger über beide Seiten der Karte, bis es so etwas findet, und vergleicht mit den Antworten. Fragen Sie bei einem Namen: „Steht da, wer das Foto gemacht hat, oder nur, wie ein Laden auf dem Bild heißt?“',
    },
    '1:different-ways-to-learn': {
      say: '„Alle Kinder lernen auf ihre eigene Weise, und aus Fehlern lernen wir alle. Kreist bei jeder Karte ein, ob sie hilft oder wehtut. Dann kreuzt ihr an, was hilft.“',
      first: 'Lesen Sie den Kasten oben vor. Fragen Sie: „Was hilft dir, wenn dir etwas schwerfällt?“ Sprechen Sie über die Kinder auf dem Blatt, nicht über Kinder der Klasse. Lesen Sie die erste Karte vor und lassen Sie abstimmen.',
      stuck: 'Fragen Sie das Kind: „Wie würdest du dich fühlen, wenn jemand das zu dir sagt oder mit dir macht?“ Bei den Antworten unten sucht es die, bei der alle freundlich behandelt werden und mitmachen können.',
    },
    '3:potato': {
      say: '„Die Kartoffel ist eine Pflanze mit vielen Teilen, über und unter der Erde. Verbindet jeden Teil mit dem Satz, der ihn beschreibt. Dann nummeriert ihr, was im Jahr auf dem Kartoffelfeld passiert.“',
      first: 'Zeichnen Sie an die Tafel eine Linie für den Boden und fragen Sie: „Welche Teile der Kartoffelpflanze sind über der Erde, welche darunter?“ Lesen Sie die Teile und die Sätze des Blattes vor und lösen Sie den ersten Teil gemeinsam.',
      stuck: 'Das Kind fragt bei jedem Satz: „Ist das über oder unter der Erde? Ist es grün, bunt oder braun?“ Beim Jahr auf dem Feld sucht es zuerst, was ganz am Anfang passiert, wenn noch nichts wächst, und was ganz am Ende passiert, wenn geerntet wird.',
    },
    '3:production-and-price': {
      say: '„Die erste Ziffer auf einem Ei verrät, wie die Hühner leben. Verbindet jede Ziffer mit der Haltung. Dann lest ihr die Codes und prüft die Sätze.“',
      first: 'Schreiben Sie an die Tafel die Ziffern 0, 1, 2 und 3 und lesen Sie die Haltungen vom Blatt vor. Schreiben Sie einen Eiercode an die Tafel und kreisen Sie die erste Ziffer ein: Nur sie zählt für die Haltung. Sagen Sie: Hier geht es ums Lesen des Codes, nicht darum, welche Eier eine Familie kauft.',
      stuck: 'Das Kind sucht im Code die allererste Ziffer und kreist sie ein. Dann schaut es im ersten Teil des Blattes nach, welche Haltung zu dieser Ziffer gehört. Bei den Sätzen fragt es: „Passt der Satz zu dem, was ich verbunden habe?“',
    },
    '2:places-change': {
      say: '„Orte verändern sich mit der Zeit. Manchmal verändert sie die Natur, manchmal verändern sie Menschen. Kreist ein, wer den Ort verändert hat, und schreibt auf, warum.“',
      first: 'Fragen Sie: „Was verändert die Natur, zum Beispiel im Lauf des Jahres? Was verändern Menschen?“ Sammeln Sie Beispiele an der Tafel in zwei Spalten. Nehmen Sie das erste Bilderpaar gemeinsam: vorher und nachher vergleichen, einkreisen, dann den Satz mit „weil“ gemeinsam sagen.',
      stuck: 'Das Kind vergleicht vorher und nachher und sagt, was anders ist. Fragen Sie: „Hat das jemand gebaut, gepflanzt oder angelegt? Oder ist es von allein passiert, durch Wetter, Wasser oder die Jahreszeit?“ Den Grund sagt es zuerst laut und schreibt ihn dann auf.',
    },
    '2:sun-heat-cold': {
      say: '„Bei jedem Wetter schützt uns etwas anderes: vor Sonne, vor Hitze oder vor Kälte. Verbindet jedes Wetter mit allem, was euch dabei schützt. Manches passt zu mehr als einem Wetter, zieht alle Linien, die ihr findet.“',
      first: 'Lesen Sie die Wetter und die Dinge auf dem Blatt vor. Fragen Sie beim ersten Wetter: „Was ziehst du an, was nimmst du mit?“ Zeigen Sie, dass von einem Wetter mehrere Linien ausgehen dürfen.',
      stuck: 'Das Kind stellt sich vor, es ist an diesem Tag draußen: „Ist mir kalt, ist mir heiß, scheint die Sonne auf meine Haut?“ Dann prüft es jedes Ding einzeln: „Hilft mir das dabei?“ Erinnern Sie: Die Sonne scheint auch an einem bewölkten Tag auf die Haut.',
    },
    '2:clean-air': {
      say: '„Manches macht die Luft schmutzig, anderes hält sie sauber. Kreuzt bei jedem Satz an, was er mit der Luft macht. Dann kreuzt ihr richtig oder falsch an.“',
      first: 'Fragen Sie: „Was kommt hinten aus einem Auto heraus, wenn der Motor läuft?“ Erklären Sie: Wo etwas verbrannt wird, entstehen Abgase oder Rauch. Lesen Sie den ersten Satz des Blattes gemeinsam. Niemand wird dafür bewertet, wie seine Familie unterwegs ist.',
      stuck: 'Das Kind fragt bei jedem Satz: „Wird hier etwas verbrannt, zum Beispiel Benzin, Kohle oder Holz, oder fährt oder fliegt etwas mit einem Motor? Dann macht es die Luft schmutzig. Kommt die Kraft aus Wind, Sonnenlicht oder aus den eigenen Beinen? Dann hält es die Luft sauber.“ Pflanzen geben Sauerstoff an die Luft ab.',
    },
    '2:body-language-and-views': {
      say: '„Mit Gesten und dem Gesicht sagen wir etwas, auch ohne Worte. Lest jede Aufgabe auf eurem Blatt und kreist ein oder kreuzt an, was gemeint ist. Werdet ihr nach einer Meinung gefragt, prüft ihr, ob sie einen Grund hat. Eure eigene Meinung schreibt ihr immer mit Grund: Ich finde …, weil …“',
      first: 'Machen Sie eine Geste vor, zum Beispiel den Daumen nach oben, und lassen Sie die Kinder sagen, was sie bedeutet. Schreiben Sie an die Tafel: „Ich finde, …, weil …“ Zeigen Sie: Eine Meinung mit Grund hat ein „weil“ oder ein „denn“.',
      stuck: 'Das Kind macht die Geste oder das Gesicht selbst nach und fragt sich, was es damit sagen will. Passen Worte und Gesicht nicht zusammen, fragt es: „Was zeigt das Gesicht wirklich?“ Bei den Meinungen sucht es das Wort „weil“ oder „denn“. Für die eigene Meinung sagt es zuerst laut den Satz mit „Ich finde“ und hängt dann „weil“ an.',
    },
    '2:equal-worth': {
      say: '„Alle Menschen sind gleich viel wert, egal woher sie kommen, wie sie aussehen, welche Sprache sie sprechen oder woran sie glauben. Kreuzt bei jedem Satz an, ob er stimmt. Dann kreuzt ihr an, was ihr am besten tun könnt, wenn jemand schlecht behandelt wird.“',
      first: 'Lesen Sie die Sätze des Blattes laut vor und sprechen Sie kurz darüber. Schreiben Sie an die Tafel, was hilft, wenn jemand schlecht behandelt wird: Stopp sagen, das Kind zum Mitspielen holen, einem Erwachsenen erzählen, dem man vertraut. Lösen Sie den ersten Satz gemeinsam.',
      stuck: 'Das Kind fragt sich bei jedem Satz: „Ist das gerecht für alle Kinder?“ Bei der Aufgabe unten fragt es: „Wie fühlt sich das Kind, das nicht mitspielen darf? Welche Antwort hilft ihm?“ Beim Malen darf es zeigen, wie es Hilfe holt.',
    },
    '3:states-of-matter-changes': {
      say: '„Stoffe können fest, flüssig oder gasförmig sein, und beim Erwärmen oder Abkühlen verändern sie sich. Kreist bei jeder Karte ein, ob der Stoff fest, flüssig oder gasförmig ist. Dann kreuzt ihr an, was am wahrscheinlichsten passiert.“',
      first: 'Zeigen Sie etwas Festes, zum Beispiel einen Radiergummi, und, wenn eines da ist, ein Glas Wasser, und fragen Sie: „Was behält seine Form? Was nimmt die Form des Glases an? Und was ist in einem aufgeblasenen Ballon?“ Erinnern Sie: Wärme lässt manches Feste schmelzen, Kälte macht Flüssiges wieder fest, und an etwas Kaltem wird Wasserdampf aus der Luft zu Tropfen. Lösen Sie die erste Karte gemeinsam.',
      stuck: 'Das Kind fragt bei jedem Stoff: „Kann ich ihn in die Hand nehmen, und er behält seine Form? Fließt er? Oder sieht man ihn kaum, und er füllt alles aus?“ Bei den Aufgaben unten fragt es: „Wird es hier wärmer oder kälter?“',
    },
    // G6 (2026-12-21): the week packs of Klasse 3 Sachunterricht draw this point since the G6 lessons moved the plan
    '3:energy-all-around': {
      say: '„Energie begegnet uns überall: Licht lässt uns sehen, Schall hören wir, wenn etwas schwingt, Wärme macht Dinge warm, und alles, was sich bewegt, hat Bewegungsenergie. Lest jede Karte und kreist die Energieform ein. Wo Fragen auf dem Blatt stehen, kreuzt ihr die beste Antwort an.“',
      first: 'Schreiben Sie die vier Wörter Licht, Schall, Wärme und Bewegung an die Tafel. Zeigen Sie im Raum auf die Deckenlampe, klopfen Sie leise auf den Tisch, zeigen Sie auf die Heizung und rollen Sie einen Stift über den Tisch; die Kinder nennen jedes Mal das passende Wort. Lesen Sie den Kasten oben auf dem Blatt vor, falls es einen gibt, und lösen Sie die erste Karte gemeinsam.',
      stuck: 'Das Kind fragt bei jeder Karte: „Sehe ich etwas, höre ich etwas, wird etwas warm, oder bewegt sich etwas?“ Passen zwei Wörter, nimmt es das, worum es auf der Karte vor allem geht; fragt eine Frage nach zwei Energieformen, kreuzt es die Antwort mit beiden an. Beim Schreiben geht es in Gedanken durch sein Zuhause und schreibt zwei Dinge mit ihrer Energieform auf.',
    },
    '2:discussion-roles': {
      say: '„In einer Gesprächsrunde hat jedes Kind eine Rolle: Gesprächsleitung, Zeitwächter, Regelwächter und Zuhörprofi. Jeder sagt die Sätze von seiner Karte. Der Regelwächter macht einen Strich, wenn ein Kind eine Regel einhält.“',
      first: 'Lesen Sie die vier Rollenkarten gemeinsam vor. Bilden Sie Gruppen mit vier Kindern; jedes Kind bekommt eine Rolle. Ist genug Zeit, werden die Karten ausgeschnitten, sonst zeigen die Kinder auf ihre Karte. Geben Sie ein leichtes Thema vor, zum Beispiel „Was spielen wir am liebsten in der Pause?“, und achten Sie auf die Zeit.',
      stuck: 'Das Kind liest nur seine eigene Karte und sagt den ersten Satz laut. Helfen Sie ihm mit der Frage: „Wann sagst du diesen Satz in der Runde?“ Der Regelwächter achtet immer nur auf eine Regel.',
    },
    '2:ask-to-clarify': {
      say: '„Wenn ihr etwas nicht versteht, dürft ihr nachfragen. Schaut euch jede Szene an: Was versteht das zweite Kind nicht? Schreibt die Nummer der passenden Fragekarte in das Kästchen; eine Karte kann mehrmals passen.“',
      first: 'Schreiben Sie die Fragekarten an die Tafel und lesen Sie sie gemeinsam. Erklären Sie die Zeichen auf dem Blatt: Wörter ohne Lücke heißen „zu schnell“, ganz kleine, blasse Schrift heißt „zu leise“, ein buntes Wort ist unbekannt. Nehmen Sie die erste Szene gemeinsam.',
      stuck: 'Das Kind schaut zuerst, wie der Satz in der Szene geschrieben ist: zusammengeklebt, ganz klein oder mit einem bunten Wort? Steht nichts davon da, fragt es sich: „Weiß ich, wo das ist oder was gemeint ist?“ Dann passt oft die Karte „Kannst du es mir zeigen?“',
    },

    // ======== Week versions of types whose point's script was written for the 18 fixed lessons ========
    // (the point's script lives in de-1.js / de-2.js / de-3.js; here only the '<type>@w' a week lesson needs)
    '1:word-problems': {
      byType: {
        'G1-213@w': {
          say: '„Auf diesem Blatt stehen Rechengeschichten mit Bildern. Lest jede Geschichte genau: Kommt etwas dazu, oder geht etwas weg? Die Bilder helfen euch; schreibt die Antwort in das Kästchen.“',
          first: 'Lesen Sie die erste Rechengeschichte vor, während die Kinder mit dem Finger mitlesen. Fragen Sie: „Was wissen wir? Was wollen wir herausfinden? Wird es mehr oder weniger?“ Rechnen Sie gemeinsam, mit den Bildern oder durch Weiterzählen, und schreiben Sie die Antwort in das Kästchen.',
          stuck: 'Lesen Sie dem Kind die Geschichte Satz für Satz vor. Es zeigt bei jeder Zahl auf die Bilder und sagt, ob etwas dazukommt oder weggeht. Dann legt oder malt es die Menge und zählt das Ergebnis ab.',
        },
        'G1-567@w': {
          say: '„In jeder Sachaufgabe kennt ihr das Ganze und einen Teil; ein Teil fehlt. Tragt die zwei Zahlen, die ihr kennt, in das Streifenmodell ein und ein Fragezeichen für den fehlenden Teil. Dann schreibt ihr eine Rechnung und die Antwort.“',
          first: 'Zeichnen Sie einen Streifen an die Tafel: oben das Ganze, unten zwei Teile. Lesen Sie die erste Aufgabe vor und fragen Sie: „Wie viele sind es zusammen? Welchen Teil kennen wir? Welcher fehlt?“ Tragen Sie die Zahlen und das Fragezeichen gemeinsam ein.',
          stuck: 'Das Kind sucht im Text zuerst das Wort „zusammen“ oder „insgesamt“: Diese Zahl ist das Ganze. Dann sucht es den Teil, den es kennt. Fragen Sie: „Wie viel fehlt vom Teil bis zum Ganzen?“ Es darf vom Teil aus weiterzählen.',
        },
      },
    },
    '1:word-families-syllable-reading': {
      byType: {
        'G1-334@w': {
          say: '„Diese Wörter sind in Silben geschrieben. Lest jedes Wort Silbe für Silbe und dann ganz. Sucht sein Bild oben in der Bildleiste und schreibt die Nummer des Bildes in das Kästchen.“',
          first: 'Lesen Sie mit der Klasse die Nummern der Bildleiste und lassen Sie die Kinder sagen, was sie auf den Bildern sehen. Lesen Sie das erste Wort gemeinsam: Silbe für Silbe mit Klatschen, dann zusammen. Die Kinder suchen das Bild und schreiben die Nummer.',
          stuck: 'Das Kind deckt alle Silben bis auf die erste ab, liest sie, schiebt den Finger weiter und liest die nächste dazu. Dann spricht es das ganze Wort schnell und fragt sich: „Was ist das?“ Erst danach sucht es das Bild.',
        },
      },
    },
    '1:number-walls': {
      byType: {
        'G1-246@w': {
          say: '„Das sind Zahlenmauern. Jeder Stein ist die Summe der beiden Steine darunter. Tragt die fehlenden Zahlen ein.“',
          first: 'Zeichnen Sie eine kleine Mauer an die Tafel und zeigen Sie: Zwei Steine nebeneinander ergeben zusammen den Stein darüber. Nehmen Sie die erste Mauer des Blattes gemeinsam und fragen Sie bei jedem leeren Stein: „Welche zwei Steine gehören dazu?“',
          stuck: 'Das Kind legt zwei Finger auf zwei Steine nebeneinander und rechnet sie zusammen. Fehlt unten ein Stein, fragt es: „Was muss ich zu dem anderen Stein dazutun, damit der obere herauskommt?“ Es arbeitet von unten nach oben.',
        },
        'G1-289@w': {
          say: '„Bei diesen Zahlenmauern steht der oberste Stein schon da. Rechnet nach unten: Der obere Stein ist die Summe der beiden Steine darunter, also fehlt unten, was ihr noch dazutun müsst.“',
          first: 'Zeichnen Sie eine kleine Mauer an die Tafel, mit dem obersten Stein und einem Stein darunter. Fragen Sie: „Was muss zu dieser Zahl dazukommen, damit der obere Stein herauskommt?“ Lösen Sie die erste Mauer des Blattes gemeinsam von oben nach unten.',
          stuck: 'Das Kind sucht einen Stein, über dem eine Zahl steht und neben dem eine Zahl steht. Es fragt: „Wie viel fehlt von der kleinen Zahl bis zur oberen?“ und zählt weiter oder rechnet minus. Zum Schluss prüft es jeden Stein: Ergeben die beiden unteren zusammen den oberen?',
        },
      },
    },
    '1:fluency-within-20': {
      byType: {
        'G1-216@w': {
          say: '„Das sind Plusaufgaben bis 20. Rechnet jede Aufgabe im Kopf und schreibt die fehlende Zahl in das Kästchen. Rechnet zuerst die, die ihr sofort wisst.“',
          first: 'Schreiben Sie zwei Aufgaben an die Tafel und zeigen Sie Tricks, die die Klasse kennt: mit der größeren Zahl anfangen und weiterzählen, oder erst bis zur 10 und dann weiter. Lösen Sie die erste Aufgabe des Blattes gemeinsam.',
          stuck: 'Das Kind beginnt mit der größeren Zahl und zählt die kleinere mit den Fingern weiter. Liegt die 10 dazwischen, rechnet es zuerst bis zur 10 und dann den Rest dazu. Ein Zwanzigerfeld oder eine Zahlenreihe hilft, wenn eine da ist.',
        },
      },
    },
    '1:unscramble-sentence': {
      byType: {
        'G1-302@w': {
          say: '„Hier sind die Wörter eines Satzes durcheinandergeraten. Das Satzzeichen steht schon auf einem Kärtchen. Findet den Satzanfang, ordnet die Wörter und schreibt den Satz auf.“',
          first: 'Schreiben Sie drei Wortkarten ungeordnet an die Tafel, das erste Wort klein, eine Karte mit Punkt, zum Beispiel: „lacht.“ „Lea“ „heute“. Fragen Sie: „Welches Wort steht am Ende? Welches passt an den Anfang?“ Zeigen Sie: Der große Buchstabe bei „Lea“ verrät nicht den Anfang, denn Namen und Nomen schreibt man immer groß. Lösen Sie den ersten Satz des Blattes gemeinsam, schreiben Sie das erste Wort groß und lesen Sie den Satz laut vor.',
          stuck: 'Das Kind sucht das Wort mit dem Satzzeichen: Es steht am Ende. Dann probiert es laut, welches Wort am Anfang passt; ein großer Buchstabe auf einem Kärtchen verrät das nicht, denn auch Nomen und Namen schreibt man groß. Es legt die Wörter in Gedanken nacheinander und liest den Satz vor: Klingt er richtig? Beim Aufschreiben schreibt es das erste Wort groß.',
        },
      },
    },
    '3:times-tables': {
      byType: {
        'G3-482@w': {
          say: '„Auf diesem Blatt rechnet ihr schwere Malaufgaben mit einem Trick. In jeder Zeile steht, wie ihr die Aufgabe in leichte Aufgaben zerlegt. Füllt die Kästchen der Reihe nach aus.“',
          first: 'Schreiben Sie die erste Zeile des Blattes an die Tafel und lesen Sie sie gemeinsam: Zuerst kommt eine leichte Aufgabe, die die Kinder kennen, dann kommt der Rest dazu. Rechnen Sie die Zeile Kästchen für Kästchen mit der Klasse. Fragen Sie zum Schluss: „Warum ist das leichter als die ganze Aufgabe auf einmal?“',
          stuck: 'Das Kind rechnet nur das erste Kästchen der Zeile, die leichte Aufgabe, und schreibt das Ergebnis hin. Dann rechnet es den Teil, der dazukommt, und zum Schluss beides zusammen. Es liest die Zeile laut von links nach rechts.',
        },
      },
    },
    '3:arithmetic-patterns': {
      byType: {
        'G3-329@w': {
          say: '„In jeder Zahlenreihe geht es immer um denselben Schritt weiter. Findet die Zählregel der Reihe und schreibt jede fehlende Zahl auf.“',
          first: 'Lesen Sie die erste Reihe des Blattes vor. Suchen Sie gemeinsam zwei Zahlen, die nebeneinanderstehen, und fragen Sie: „Wie viel kommt von der einen zur nächsten dazu?“ Zählen Sie dann mit diesem Schritt weiter und füllen Sie die Lücken gemeinsam.',
          stuck: 'Das Kind sucht zwei Zahlen direkt nebeneinander und rechnet, wie viel dazwischen liegt. Es schreibt den Schritt über die Reihe. Dann zählt es von der Zahl vor der Lücke mit diesem Schritt weiter und prüft an der nächsten Zahl, ob es stimmt.',
        },
      },
    },
    '2:word-classes': {
      byType: {
        'G2-287@w': {
          say: '„Nomen sind Namen für Menschen, Tiere, Pflanzen und Dinge. Verben sagen, was jemand tut. Adjektive sagen, wie etwas ist. Sortiert jedes Wort in den richtigen Kasten.“',
          first: 'Lesen Sie die Wörter des Blattes mit der Klasse vor. Zeigen Sie an der Tafel drei Proben: „der, die, das davor? Nomen. Ich … oder wir …? Verb. Wie ist etwas? Adjektiv.“ Sortieren Sie das erste Wort gemeinsam.',
          stuck: 'Das Kind probiert jede Probe laut mit dem Wort: Passt ein Begleiter davor, ist es ein Nomen. Kann man „wir …“ sagen, ist es ein Verb. Kann man „Das ist …“ oder „ein … Ding“ sagen, ist es ein Adjektiv.',
        },
      },
    },
    '2:read-and-answer': {
      byType: {
        'G2-273@w': {
          say: '„Lest die Geschichte genau, bis zum letzten Satz. Kreist dann bei jeder Frage die richtige Antwort ein. Alle Antworten stehen in der Geschichte.“',
          first: 'Lesen Sie die Überschrift vor und fragen Sie: „Worum könnte es gehen?“ Die Kinder lesen die Geschichte leise; wer fertig ist, liest sie ein zweites Mal. Lösen Sie die erste Frage gemeinsam und lassen Sie die Kinder die Stelle in der Geschichte zeigen, an der die Antwort steht.',
          stuck: 'Das Kind liest die Frage und sucht ein wichtiges Wort daraus, zum Beispiel einen Namen. Dann sucht es dieses Wort in der Geschichte und liest den Satz davor und danach. Erst dann vergleicht es mit den Antworten.',
        },
      },
    },
    // week versions of two points whose script lives in another file (2026-12-17, main session): true of EVERY page
    // of the type, naming only what each page shows
    '2:describe-a-picture': {
      byType: {
        'G2-278@w': {
          say: '„Schaut euch das Bild genau an und schreibt auf, was ihr seht und was passiert. Der Anfang der Sätze steht schon auf den Linien. Die Wörter im Kasten helfen euch, die Dinge richtig zu schreiben.“',
          first: 'Betrachten Sie das Bild gemeinsam und lesen Sie die Wörter im Kasten vor; die Kinder zeigen jedes Wort im Bild. Bilden Sie mündlich einen Satz zum ersten Satzanfang und schreiben Sie ihn an die Tafel. Dann schreibt jedes Kind seine eigenen Sätze und setzt am Ende einen Punkt.',
          stuck: 'Fragen Sie: „Was siehst du? Was passiert gerade? Was passiert dann?“ Das Kind sagt den Satz zuerst laut, dann schreibt es ihn. Für die Namen der Dinge schaut es in den Wortkasten.',
        },
      },
    },
    'K:human-body': {
      byType: {
        'K-354@w': {
          say: '„Wir kennen die Teile unseres Körpers. Lest die Wörter im Kasten und schreibt jedes auf die Linie, die auf diesen Körperteil zeigt.“',
          first: 'Lesen Sie die Wörter im Kasten vor; bei jedem Wort zeigen die Kinder an sich selbst auf diesen Körperteil. Lösen Sie dann die erste Linie gemeinsam: Linie verfolgen, Körperteil nennen, Wort im Kasten suchen.',
          stuck: 'Das Kind fährt die Linie mit dem Finger bis zum Körperteil, zeigt an sich selbst auf diese Stelle und sagt den Namen. Dann sucht es das Wort im Kasten, schreibt es ab und streicht es im Kasten durch.',
        },
      },
    },
  },
};
