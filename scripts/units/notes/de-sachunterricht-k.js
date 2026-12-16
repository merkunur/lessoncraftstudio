'use strict';
/**
 * Lehrerhinweise, Deutsch, Sachthemen Vorschule (das letzte Kita-Jahr): die 104 Angebote der 16 Einheiten dek-*
 * (Stage F, G5c). Geschrieben aus dem, was die deutschen Blätter jeder Stufe DRUCKEN (Anweisungen, Karten, Bilder,
 * Lösungen, die Seite für die Erwachsenen) und aus den Bildungsplänen der Länder für den Elementarbereich. Anrede: du.
 * Vorschule heißt: zuerst erleben, ausprobieren, draußen beobachten, dann das Blatt; bei jedem Versuch steht die
 * Sicherheitsregel in der `routine`. Jede Stunde hat eine `routine`: das Angebot vor dem Blatt.
 * `node scripts/units/notes/apply.js` führt diese Datei in frontend/content/units/points/de.json zusammen.
 */
module.exports = {
  "loc": "de",
  "points": {
    "K:feelings#wie-fuehle-ich-mich": {
      "title": "Wie fühle ich mich? Gefühle in Gesichtern",
      "objective": "Die Kinder erkennen sechs Gefühle an Gesichtern (glücklich, traurig, wütend, ängstlich, überrascht, müde), benennen sie und zeichnen selbst ein Gesicht zu einem Gefühl. Sie hören: Jedes Gefühl ist in Ordnung.",
      "routine": "Gefühle-Spiegel im Sitzkreis: Du nennst ein Gefühl, alle machen das Gesicht dazu und schauen sich im Handspiegel an. Dann zieht ein Kind eine Gefühlskarte und spielt das Gefühl ohne Worte vor; die anderen raten. Zum Schluss liest du ein Bilderbuch über Gefühle (etwa „Das Farbenmonster“) und fragst: „Wie fühlt sich das Monster jetzt? Woran siehst du das?“",
      "note": {
        "mistake": "Die Kinder verwechseln überrascht und ängstlich, weil bei beiden die Augen groß sind, oder wütend und traurig, weil beide nicht lachen. Beim Zeichnen malen sie fast immer ein lachendes Gesicht, auch bei „traurig“. Manche sagen, man darf nicht wütend sein.",
        "words": "Lies das Gefühlswort vor; die Kinder lesen es nicht selbst. Frag: „Wie sieht der Mund aus? Und die Augenbrauen?“ Zeig mit deinem Gesicht: „Wütend: Die Augenbrauen gehen nach unten, der Mund ist fest zu.“ Sag: „Alle Gefühle sind in Ordnung. Wichtig ist, was wir dann tun.“",
        "watch": "Bei „Welches Gesicht zeigt das Gefühl?“ hat das leichtere Blatt sechs Reihen mit zwei Gesichtern, das Blatt für alle und das schwerere sechs Reihen mit drei Gesichtern, darunter ähnliche. Bei „Zeichne das Gefühlsgesicht“ zeichnet das Kind auf dem leichteren Blatt ein kleines Vorbild groß ab; auf dem Blatt für alle und dem schwereren zeichnet es das Gesicht ohne Vorbild. Achte darauf, wer ein Gefühl auch im Alltag benennt: „Ich bin wütend.“"
      }
    },
    "K:calm-down": {
      "title": "Zur Ruhe kommen und um Hilfe bitten",
      "objective": "Die Kinder üben Ruhe-Tricks (an der Blume riechen und die Kerze auspusten, langsam bis fünf zählen, die Hände fest drücken und loslassen) und sagen: „Ich brauche bitte eine Pause.“ oder „Kannst du mir helfen?“",
      "routine": "Übe die Ruhe-Tricks im Kreis mit echten Dingen: Die Kinder riechen an einer Blume (tief einatmen) und pusten eine Kerze aus (langsam ausatmen; der hochgehaltene Zeigefinger ist die Kerze). Dann drücken alle die Hände fest zu Fäusten und lassen los. Richtet eine Ruheecke mit Kissen und Kuscheltier ein, in die ein Kind gehen darf, wenn es eine Pause braucht.",
      "note": {
        "mistake": "Die Kinder kreisen alle Ruhe-Tricks ein oder keinen, weil sie gerade nicht wütend sind. Manche denken, eine Pause zu wollen heißt, sie haben etwas falsch gemacht. Beim Atmen pusten sie so fest, dass sie danach aufgeregter sind.",
        "words": "Sag: „Riech an der Blume … und jetzt puste ganz langsam die Kerze aus.“ Frag: „Was hilft dir, wenn du wütend oder traurig bist?“ Übt die Sätze laut: „Ich brauche bitte eine Pause.“ – „Kannst du mir helfen?“ Lob, wenn ein Kind im Alltag einen Trick benutzt.",
        "watch": "Auf dem leichteren Blatt gibt es einen Ruhe-Trick (Blume und Kerze) und einen Satz. Auf dem Blatt für alle kommen langsam bis fünf zählen und die Hände drücken dazu, und ein zweiter Satz. Auf dem schwereren malt das Kind dazu, wie es einem anderen Kind einen Ruhe-Trick zeigt. Für jeden Versuch malt es einen Stern an; hängt das Blatt in der Ruheecke auf. Es gibt kein Falsch: Jedes Kind wählt, was ihm hilft."
      }
    },
    "K:i-can": {
      "title": "Das kann ich schon!",
      "objective": "Die Kinder malen etwas, das sie gut können, und etwas, das sie gerade lernen, und zeigen, wer ihnen beim Lernen und Großwerden hilft.",
      "routine": "Könner-Kreis: Jedes Kind zeigt etwas, das es schon kann (auf einem Bein hüpfen, die Schuhe zubinden, bis zehn zählen, einen Purzelbaum). Die anderen klatschen. Dann erzählt jedes Kind, was es gerade lernt, und du erzählst, was du gerade lernst. Sprecht darüber, wer euch hilft: Mama, Papa, Oma, die Erzieherin, ein Freund.",
      "note": {
        "mistake": "Die Kinder malen, was andere können, oder sagen „Ich kann nichts“. Manche verwechseln „Das lerne ich gerade“ mit einem Wunsch („Ich will fliegen“). Beim Einkreisen kreisen sie nur Familie ein und vergessen andere Helfer.",
        "words": "Frag: „Was kannst du heute, was du als kleines Kind noch nicht konntest?“ Beim Lernen: „Was übst du gerade? Wer hilft dir dabei?“ Erinnere an etwas, das du beim Kind beobachtet hast: „Ich habe gesehen, wie du die Jacke selbst zugemacht hast.“",
        "watch": "Auf dem leichteren Blatt malt das Kind etwas, das es gut kann, kreist einen Helfer ein und malt seine Familie. Auf dem Blatt für alle malt es auch, was es gerade lernt, und kreist alle Helfer ein. Auf dem schwereren schreibt ein Erwachsener auf, was das Kind sagt, und das Kind fährt die Wörter nach. Hier gibt es kein Falsch; achte darauf, ob das Kind sich etwas zutraut, und stärke es."
      }
    },
    "K:kind-words": {
      "title": "Freundliche Worte, freundliche Hände",
      "objective": "Die Kinder üben freundliche Worte (bitte, danke, „Geht es dir gut?“, „Willst du mit mir spielen?“), erkennen auf Bildern, was ein guter Freund tut, und zeigen, wie sich ein Kind nach der Hilfe fühlt.",
      "routine": "Zwei Handpuppen spielen kleine Szenen: Die eine nimmt der anderen den Ball weg, dann fragt sie „Willst du mit mir spielen?“. Die Kinder rufen „freundlich“ oder „nicht freundlich“ und zeigen der Puppe, wie es besser geht. Danach übt ihr freundliche Hände: Hand geben, abklatschen, beim Aufstehen helfen.",
      "note": {
        "mistake": "Die Kinder kreisen das Bild ein, auf dem viel los ist, statt das freundliche. Manche halten „bitte“ und „danke“ für Zauberwörter, die alles erlauben. Auf dem schwereren Blatt kreisen sie das Gesicht ein, das ihnen gefällt, statt zu überlegen, wie sich das Kind fühlt.",
        "words": "Frag bei jedem Bild: „Was macht das Kind? Wie fühlt sich das andere Kind dabei?“ Sag: „Ein guter Freund hilft, teilt und fragt nach.“ Lies die freundlichen Worte vor und lass sie nachsprechen. Lob konkret: „Du hast ‚danke‘ gesagt, das hat Lena gefreut.“",
        "watch": "Auf dem leichteren Blatt fährt das Kind die freundlichen Worte nach und malt jedes Mal ein Herz an, wenn es eines sagt. Auf dem Blatt für alle kreist es in jeder Reihe das Kind ein, das freundlich ist. Auf dem schwereren kreist es dazu das Gesicht ein, das zeigt, wie sich das Kind nach der Hilfe fühlt. Achte in den nächsten Tagen darauf, wer die Worte von sich aus benutzt."
      }
    },
    "K:everyone-learns-their-way": {
      "title": "Jeder lernt auf seine Weise",
      "objective": "Die Kinder erfahren: Manche Kinder brauchen mehr Zeit, manche fahren im Rollstuhl oder tragen ein Hörgerät, manche lernen gerade Deutsch. Sie entscheiden, was freundlich ist, und überlegen, wie sie helfen können.",
      "routine": "Spielt kleine Erfahrungsspiele: Die Kinder versuchen, mit Handschuhen einen Knopf zu schließen, oder hören einer Geschichte mit Ohrenschützern zu. Danach sprecht ihr: „Wie war das? Was hätte dir geholfen?“ Lest ein Bilderbuch, in dem ein Kind mit Rollstuhl oder ein Kind, das eine neue Sprache lernt, vorkommt.",
      "note": {
        "mistake": "Die Kinder halten Helfen und Wegnehmen für dasselbe („Ich mach das schnell für sie“). Sie lachen über Nachmachen, weil es lustig wirkt. Bei „noch einmal sagen“ und „auf das Bild zeigen“ wissen sie nicht, dass das einem Kind hilft, das Deutsch lernt.",
        "words": "Lies jede Karte vor und frag: „Wie fühlt sich das Kind? Ist das freundlich?“ Sag: „Wir haben Geduld. Alle dürfen mitmachen. Wir lachen nie über ein Kind.“ Frag: „Was kannst du tun, wenn ein Kind dich nicht versteht?“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei vier Karten das lachende oder das traurige Gesicht ein. Auf dem Blatt für alle kreist es dazu ein, was einem Kind hilft (etwa auf etwas zeigen, es noch einmal sagen). Auf dem schwereren malt es, wie es einem Freund hilft. Achte darauf, wie die Kinder über Unterschiede sprechen, und nimm Fragen ernst und sachlich auf („Warum fährt Sam im Rollstuhl?“)."
      }
    },
    "K:making-a-new-friend": {
      "title": "Einen neuen Freund finden",
      "objective": "Die Kinder üben die Schritte, mit denen man einen neuen Freund findet: hingehen und lächeln, Hallo sagen und den eigenen Namen sagen, nach dem Namen fragen, dann fragen: „Spielst du mit mir?“",
      "routine": "Neue Kinder in der Gruppe? Spielt die Schritte mit zwei Handpuppen vor, dann probieren die Kinder es zu zweit: hingehen, lächeln, „Hallo, ich heiße …“, „Wie heißt du?“, „Spielst du mit mir?“ Tauscht die Partner mehrmals. Wer sich nicht traut, macht es zuerst mit der Puppe.",
      "note": {
        "mistake": "Die Kinder vergessen das Fragen und ziehen das andere Kind einfach zum Spiel. Bei den Karten halten sie „Geh weg, wenn das Kind Hallo sagt“ für in Ordnung, weil sie den Satz nicht zu Ende hören. Beim Nummerieren stellen sie „Spielst du mit?“ an den Anfang.",
        "words": "Lies den Kasten und die Karten langsam vor. Frag: „Was machst du zuerst? Was sagst du dann?“ Sag die Sätze vor und lass sie nachsprechen. Bei einem traurigen Gesicht: „Wie fühlt sich das neue Kind, wenn du weggehst?“",
        "watch": "Auf dem leichteren Blatt kreist das Kind das freundliche Gesicht ein und bei drei Karten das lachende oder traurige Gesicht. Auf dem Blatt für alle schreibt es 1, 2 und 3 zu den drei Schritten und beurteilt drei Karten. Auf dem schwereren malt es dazu, wie es einem neuen Kind Hallo sagt. Achte im Freispiel darauf, wer auf neue Kinder zugeht; schüchterne Kinder brauchen oft einen Spielpartner, den du vorschlägst."
      }
    },
    "K:me-and-a-friend": {
      "title": "Ich und mein Freund: gleich und anders",
      "objective": "Die Kinder vergleichen zwei Kinder (Haarfarbe, Frisur, Kleidung), sagen „gleich“ oder „anders“, malen sich und einen Freund und erzählen, was bei ihnen gleich und was anders ist.",
      "routine": "Spiegelspiel zu zweit: Zwei Kinder setzen sich gegenüber und schauen sich genau an. Was ist gleich? Was ist anders? Dann bilden alle mit Wollfäden Gruppen: alle mit braunen Haaren, alle, die gern Nudeln essen, alle, die zwei Sprachen sprechen. Jedes Kind merkt: Ich bin mal in derselben Gruppe wie du, mal nicht.",
      "note": {
        "mistake": "Die Kinder kreisen bei allen Zeilen „anders“ ein, weil die zwei Kinder verschiedene Namen haben. Sie verwechseln Haarfarbe und Frisur. Manche malen sich und den Freund ganz gleich, weil sie Freunde sind.",
        "words": "Erkläre die Zeichen: „Zwei gleiche Kreise heißt gleich, Kreis und Dreieck heißt anders.“ Frag: „Schau nur auf die Haare. Haben beide dieselbe Farbe?“ Bei den Hallo-Wörtern: „Wie sagt ihr zu Hause Hallo?“ Sag: „Verschieden sein ist gut. Wir können trotzdem Freunde sein.“",
        "watch": "Bei „Wie ich und anders als ich“ vergleicht das Kind auf jeder Stufe zwei Kinder in drei Zeilen; auf dem Blatt für alle und dem schwereren kreist es auch ein, wie es zu Hause Hallo sagt. Bei „Ich und mein Freund“ malt es sich selbst; auf dem Blatt für alle kreist es seine Haar- und Augenfarbe ein; auf dem schwereren sagt es Sätze zu Ende („Ein guter Freund ist …“), ein Erwachsener schreibt sie auf. Lass Kinder mit einer anderen Familiensprache ihr Hallo beibringen."
      }
    },
    "K:space-bubble": {
      "title": "Meine Wohlfühlblase: erst fragen",
      "objective": "Die Kinder spüren ihren eigenen Raum (ihre Wohlfühlblase), fragen vor einer Umarmung „Darf ich dich umarmen?“, nehmen „Ja!“ und „Nein, danke.“ beide an und hören auf, wenn ein Kind „Stopp, bitte.“ sagt.",
      "routine": "Jedes Kind stellt sich in einen Reifen: Das ist seine Wohlfühlblase. Die Kinder gehen mit ihrem Reifen durch den Raum, ohne einen anderen anzustoßen. Dann übt ihr zu zweit: „Darf ich dich umarmen?“ Das andere Kind sagt „Ja!“ oder „Nein, danke.“ und zeigt, wie es lieber begrüßt wird: abklatschen, winken, Faust an Faust.",
      "note": {
        "mistake": "Die Kinder denken, ein „Nein, danke“ heißt, das andere Kind mag sie nicht. Manche hören nach „Stopp“ nicht auf, weil das Spiel lustig ist. Beim Einkreisen wählen sie die Umarmung, weil sie selbst gern umarmen.",
        "words": "Sag: „Beide Antworten sind in Ordnung. Dein Körper gehört dir.“ Übt den Satz „Stopp, bitte.“ mit fester Stimme und ausgestreckter Hand. Frag: „Was machst du, wenn ein Kind Stopp sagt?“ – „Ich höre sofort auf.“ Und: „Wenn jemand nicht aufhört, holst du einen Erwachsenen.“",
        "watch": "Auf dem leichteren Blatt malt das Kind seine Wohlfühlblase an und kreist ein, wie das andere Kind begrüßt werden möchte. Auf dem Blatt für alle kreist es dazu ein, was es macht, wenn ein Kind „Stopp, bitte.“ sagt. Auf dem schwereren kommt hinzu, was es macht, wenn jemand nicht aufhört. Achte darauf, ob „Stopp“ im Alltag respektiert wird, und stärke Kinder, die es sagen."
      }
    },
    "K:kita-group-rules": {
      "title": "Unsere Gruppenregeln",
      "objective": "Die Kinder kennen die Regeln ihrer Gruppe (am Maltisch teilen, im Morgenkreis zuhören, Bausteine wegräumen), entscheiden bei kleinen Szenen, ob etwas okay ist oder Stopp, und überlegen sich gemeinsam eine neue Regel.",
      "routine": "Geht durch die Räume eurer Kita: Am Maltisch, in der Bauecke, im Waschraum und auf dem Spielplatz fragt ihr: „Was gilt hier? Warum?“ Die Kinder spielen eine Regel vor, die Handpuppe spielt das Gegenteil, und alle rufen „Stopp!“. Macht von jeder Regel ein Foto und hängt die Fotos als Regelplakat auf.",
      "note": {
        "mistake": "Die Kinder kreuzen „okay“ an, wenn der Satz lustig klingt („Ich spritze die anderen Kinder nass“). Manche kennen die Regel, aber nicht den Grund. Eure Regeln sind vielleicht anders als die auf dem Blatt.",
        "words": "Lies jede Karte vor und frag: „Ist das okay oder Stopp? Warum gibt es diese Regel?“ Die Antwort kommt von den Kindern: „Damit niemand verletzt wird“, „Damit alle etwas haben“. Sag: „Regeln helfen uns, dass sich alle wohlfühlen.“",
        "watch": "Auf dem leichteren Blatt kreuzt das Kind bei drei Karten die Regel an (von zwei Sätzen). Auf dem Blatt für alle entscheidet es bei sechs Sätzen: okay oder Stopp. Auf dem schwereren sind es vier Sätze, dann malt es eine neue Regel für eure Gruppe. Die Lösungen stehen auf der Seite für die Erwachsenen. Haben eure Regeln andere Namen oder Orte, sprich darüber; nehmt neue Regeln der Kinder ernst."
      }
    },
    "K:take-turns-share": {
      "title": "Abwechseln, teilen, helfen",
      "objective": "Die Kinder erkennen auf Bildern Kinder, die sich abwechseln, teilen oder helfen, streichen Bilder durch, auf denen ein Kind nicht freundlich ist, und üben Abwechseln und Teilen im Spiel.",
      "routine": "Spielt mit einer Namensdose: Jedes Kind zieht einen Namen, und das gezogene Kind ist als Nächstes an der Rutsche oder am Instrument dran. Am Maltisch liegen absichtlich weniger Scheren als Kinder: Wie können wir teilen? Die Kinder probieren aus, wechseln sich ab und sagen „Du bist dran“.",
      "note": {
        "mistake": "Die Kinder kreisen Bilder ein, auf denen Kinder zusammen sind, auch wenn eines etwas wegnimmt. Durchstreichen verstehen sie als „Das Bild ist schlecht gemalt“. Manche streichen alles durch, was nach Streit aussieht, auch wenn ein Kind gerade hilft.",
        "words": "Frag bei jedem Bild: „Was passiert hier? Teilt jemand? Wartet jemand, bis er dran ist? Hilft jemand?“ Sag: „Einkreisen heißt: So ist es freundlich. Durchstreichen heißt: So ist es nicht freundlich.“ Lass das Kind sagen, was es anders machen würde.",
        "watch": "Auf dem leichteren Blatt kreist das Kind freundliche Kinder ein und streicht unfreundliche Bilder durch. Auf dem Blatt für alle sucht es gezielt Kinder, die sich abwechseln, teilen oder helfen. Auf dem schwereren malt es dazu, wie es einem anderen Kind hilft. Achte im Freispiel darauf, wer schon von sich aus abwechselt, und benenne es laut."
      }
    },
    "K:school-helpers": {
      "title": "Wer hilft uns in der Kita?",
      "objective": "Die Kinder lernen die Menschen kennen, die in der Kita arbeiten (Erzieherin, Koch oder Köchin, Hausmeister, Kita-Leitung), und wissen, wer bei welchem Problem hilft.",
      "routine": "Macht einen Rundgang durch die Kita: Die Kinder besuchen die Küche, das Büro der Kita-Leitung und die Werkstatt des Hausmeisters und stellen jedem eine Frage („Was machst du den ganzen Tag?“). Macht Fotos. Zurück in der Gruppe legt ihr die Fotos aus und spielt: „Mein Stuhl wackelt. Wen frage ich?“",
      "note": {
        "mistake": "Die Kinder nennen für alles die Erzieherin, weil sie sie am besten kennen. Die Kita-Leitung kennen sie oft nur vom Sehen. In eurer Kita heißen die Menschen vielleicht anders, oder das Essen kommt von einem Caterer.",
        "words": "Lies jede Karte vor und frag: „Wer kann da helfen? Woher weißt du das?“ Nenne die Menschen mit ihrem Namen aus eurer Kita: „Das ist Herr Yilmaz, unser Hausmeister.“ Sag: „Alle Erwachsenen hier helfen uns, auf verschiedene Weise.“",
        "watch": "Auf dem leichteren Blatt verbindet das Kind drei Karten mit dem Menschen, der hilft. Auf dem Blatt für alle sind es mehr Karten und vier Menschen, dazu die Kita-Leitung. Auf dem schwereren malt es dazu, wer ihm hilft, wenn es traurig ist. Die Lösungen stehen auf der Seite für die Erwachsenen. Passe die Antworten an eure Kita an; wichtig ist, dass jedes Kind weiß, wen es fragen kann."
      }
    },
    "K:helpers-who-keep-rules": {
      "title": "Helfer, die auf Regeln achten",
      "objective": "Die Kinder wissen, dass manche Erwachsene darauf achten, dass Regeln eingehalten werden (die Erzieherin, Schülerlotsen an der Straße, die Polizei, die Bibliothekarin), und warum das alle schützt.",
      "routine": "Spielt im Flur oder im Garten Straße: Ein Kind ist Schülerlotse mit einer Kelle aus Pappe und hält die „Autos“ (Kinder mit Bobbycars) an, damit die anderen über den Zebrastreifen gehen. Dann besucht ihr die Bücherei und fragt, warum man dort leise ist. Sprecht danach: „Wer passt bei uns auf die Regeln auf?“",
      "note": {
        "mistake": "Die Kinder halten Polizei und Erwachsene, die auf Regeln achten, für Menschen, die schimpfen und bestrafen. Bei den Schritten auf dem schwereren Blatt (ein Kind rennt im Flur) stellen sie die Erinnerung ans Ende.",
        "words": "Lies den Kasten und jede Frage vor. Frag: „Warum achtet sie darauf? Was könnte sonst passieren?“ Sag: „Regeln sind dafür da, dass alle sicher sind und es fair zugeht. Die Helfer erinnern uns daran.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei drei Fragen den Menschen ein, der hilft. Auf dem Blatt für alle sind es zwei Fragen, dann schreibt es 1, 2 und 3 zu den Schritten einer kleinen Geschichte. Auf dem schwereren ordnet es die Schritte und malt einen Menschen, der auf eine Regel aufpasst. Achte darauf, dass die Kinder Helfer nicht als Strafe erleben, sondern als Schutz."
      }
    },
    "K:birds-eye-view#unser-gruppenraum-von-oben": {
      "title": "Unser Gruppenraum von oben",
      "objective": "Die Kinder erfahren, wie Dinge von der Seite und von oben aussehen, verbinden jedes Ding mit seinem Bild von oben und legen einen ersten Plan ihres Gruppenraums.",
      "routine": "Stellt euch auf einen Stuhl (du sicherst) und schaut von oben auf einen Tisch, einen Stuhl und einen Teller: Wie sehen sie von oben aus? Dann legt ihr Bauklötze, einen Becher und ein Buch auf ein großes Papier und umfahrt sie mit dem Stift: So sehen sie von oben aus. Zum Schluss legt ihr mit Papierformen einen Plan von eurem Gruppenraum auf den Boden.",
      "note": {
        "mistake": "Die Kinder verbinden nach der Farbe oder der Größe statt nach der Form von oben. Ein runder Tisch und ein Teller sehen von oben beide rund aus; das verwirrt. Manche suchen im Raumplan die Seitenansicht.",
        "words": "Sag: „Stell dir vor, du bist ein Vogel und fliegst über das Zimmer. Was siehst du?“ Zeig auf ein Ding: „Von der Seite siehst du die Beine. Von oben siehst du nur die Platte.“ Frag: „Welche Form hat das Ding von oben?“",
        "watch": "Auf dem leichteren Blatt verbindet das Kind vier Dinge (A bis D) mit ihrem Platz im Zimmer von oben, auf dem Blatt für alle und dem schwereren sechs. Die Dinge auf dem schwereren sind ähnlicher. Achte darauf, wer schon versteht, dass der Plan das Zimmer von oben zeigt; das ist die Grundlage für jede Karte."
      }
    },
    "K:places-on-the-school-map": {
      "title": "Unsere Kita auf dem Plan",
      "objective": "Die Kinder finden Räume auf dem Plan einer Kita (Büro, Bücherei, Schlafraum, Malraum, Essraum, Turnraum, Musikraum, Garten) und sagen mit Lagewörtern, wo sie liegen: neben, gegenüber, zwischen.",
      "routine": "Geht zuerst durch eure Kita und zählt die Räume am Flur. Dann zeichnest du mit den Kindern einen großen Plan auf Packpapier: Jeder Raum ist ein Kasten mit einem Bild. Die Kinder setzen eine Spielfigur in einen Raum und sagen: „Der Turnraum ist neben dem Essraum.“ Zum Schluss sucht ein Kind auf dem Plan den Weg zum Garten.",
      "note": {
        "mistake": "Die Kinder verwechseln „neben“ und „gegenüber“ (auf der anderen Seite vom Flur). Auf dem schwereren Blatt sind links und rechts schwer, weil sie den Plan drehen. Sie verwechseln den Plan auf dem Blatt mit ihrer eigenen Kita.",
        "words": "Zeig auf den Plan: „Das ist eine Kita von oben, so wie ein Vogel sie sieht.“ Lies die Frage und die drei Räume vor. Erkläre mit den Händen: „Neben: Seite an Seite. Gegenüber: auf der anderen Seite vom Flur. Zwischen: in der Mitte von zwei.“",
        "watch": "Auf dem leichteren Blatt beantwortet das Kind zwei Fragen mit neben und gegenüber. Auf dem Blatt für alle sind es drei Fragen, dazu zwischen. Auf dem schwereren geht es um links und rechts neben einem Raum, dann malt es einen Weg auf dem Plan. Die Lösungen stehen auf der Seite für die Erwachsenen. Achte darauf, ob das Kind die Lagewörter auch im Raum benutzt."
      }
    },
    "K:autumn-finds-sort": {
      "title": "Herbstspaziergang: Was wir gefunden haben",
      "objective": "Die Kinder sammeln auf einem Herbstspaziergang Blätter, Samen und Zapfen (Kastanie, Eichel, Kiefernzapfen, Ahornsamen, Eichenblatt, Ahornblatt), kreuzen an, was sie finden, sortieren die Funde in Blätter und in Samen und Zapfen und ordnen sie ihrem Baum zu.",
      "routine": "Macht einen Herbstspaziergang in den Park oder Wald, jedes Kind mit einem Stoffbeutel. Vorher gilt: Wir pflücken keine Pilze und essen keine Beeren. Zurück in der Kita legt ihr alle Funde auf ein großes Tuch und sortiert: Blätter auf die eine Seite, Samen und Zapfen auf die andere. Lasst die Ahornsamen als Propeller fliegen.",
      "note": {
        "mistake": "Die Kinder halten die Kastanie für eine Frucht zum Essen oder den Zapfen für ein Blatt. Eichel und Kastanie verwechseln sie. Beim Zuordnen zum Baum schauen sie nur auf die Farbe.",
        "words": "Lies jedes Wort vor und zeig auf den echten Fund. Frag: „Ist das ein Blatt, ein Samen oder ein Zapfen? Was kann aus einem Samen wachsen?“ Erzähl: „Aus der Eichel wächst eine Eiche, aus der Kastanie ein Kastanienbaum.“ Sag auch: „Diese Kastanien und Eicheln essen wir nicht.“ Erinnere an die Regel: „Pilze und Beeren lassen wir stehen.“",
        "watch": "Auf dem leichteren Blatt kreuzt das Kind an, was es gefunden hat, und malt seinen schönsten Fund. Auf dem Blatt für alle sortiert es sechs Funde in Blätter oder Samen und Zapfen. Auf dem schwereren sortiert es und verbindet jeden Fund mit seinem Baum (Kiefer, Ahorn, Kastanienbaum, Eiche). Die Wörter liest du vor. Achte darauf, wer den Unterschied zwischen Blatt und Samen erklären kann."
      }
    },
    "K:seasons#welche-jahreszeit-ist-es": {
      "title": "Welche Jahreszeit ist es? Was ziehen wir an?",
      "objective": "Die Kinder ordnen Bilder den vier Jahreszeiten zu, finden das Bild, das zu einer anderen Jahreszeit gehört, und sortieren Kleidung für Sommer und Winter.",
      "routine": "Packt eine Jahreszeiten-Kiste: Sonnenbrille, Mütze, Gummistiefel, Handschuhe, Badehose, eine Kastanie, eine Tulpe aus Papier. Die Kinder ziehen ein Ding, sagen die Jahreszeit und legen es auf eines von vier Tüchern (gelb Sommer, braun Herbst, weiß Winter, grün Frühling). Danach ziehen sie sich zum Spaß für eine Jahreszeit an.",
      "note": {
        "mistake": "Die Kinder verwechseln Frühling und Herbst, weil es in beiden regnet und Blätter vorkommen. Ein Bild wie das Nest oder der Pilz passt für sie zu mehreren Jahreszeiten. Bei der Kleidung legen sie die Mütze immer zum Winter, auch die Schirmmütze.",
        "words": "Frag bei jeder Karte: „Was siehst du auf allen drei Bildern? Wann ist das?“ Sag: „Im Frühling blüht es, Tiere bekommen Junge. Im Herbst fallen die Blätter, und wir ernten.“ Bei der Kleidung: „Wann ziehst du das an? Wenn es heiß ist oder kalt?“",
        "watch": "Bei „Welche Jahreszeit ist das?“ kreist das Kind auf vier Karten mit je drei Bildern das Zeichen der Jahreszeit ein. Bei „Was passt nicht dazu?“ streicht es in vier Reihen das Bild durch, das zu einer anderen Jahreszeit gehört. Bei „Sommer- und Winterkleidung“ verbindet es auf dem leichteren Blatt vier, auf dem Blatt für alle sechs und auf dem schwereren acht Kleidungsstücke. Die Bilder werden von Stufe zu Stufe weniger eindeutig. Lass die Kinder begründen."
      }
    },
    "K:our-tree-through-the-year": {
      "title": "Unser Baum durch das Jahr",
      "objective": "Die Kinder beobachten einen Laubbaum in der Nähe der Kita in jeder Jahreszeit, malen ihn, kreuzen an, was sie sehen (grüne Blätter, bunte Blätter, keine Blätter, Blüten, Früchte), und ordnen Bilder eines Baums den Jahreszeiten zu.",
      "routine": "Sucht euch mit der Gruppe einen Laubbaum aus, den ihr gut erreicht, und gebt ihm einen Namen. Besucht ihn: Die Kinder fassen die Rinde an, umarmen den Stamm, sammeln ein Blatt und machen ein Foto. Das Blatt bleibt in der Kita und wird bei jedem Besuch ergänzt, bis zum nächsten Herbst.",
      "note": {
        "mistake": "Die Kinder malen den Baum so, wie sie ihn sich vorstellen, nicht wie er heute aussieht. Blüten und Früchte verwechseln sie. Den Baum ohne Blätter halten sie für tot.",
        "words": "Frag beim Besuch: „Was hat sich seit dem letzten Mal verändert? Hat er noch Blätter? Welche Farbe?“ Sag: „Im Winter ruht der Baum. Er ist nicht tot, im Frühling bekommt er neue Blätter.“ Lass die Kinder vor Ort malen und ankreuzen.",
        "watch": "Auf dem leichteren Blatt verbindet das Kind drei Bäume mit Frühling, Herbst und Winter und malt euren Baum im Herbst und im Winter. Auf dem Blatt für alle sind es vier Jahreszeiten, und das Kind malt euren Baum zu jeder Jahreszeit und kreuzt auch Blüten und Früchte an. Auf dem schwereren malt es dazu ein Tier, das es an eurem Baum gesehen hat. Das Blatt begleitet das ganze Jahr."
      }
    },
    "K:animals-prepare-for-winter": {
      "title": "Wie Tiere sich auf den Winter vorbereiten",
      "objective": "Die Kinder erfahren, was heimische Tiere im Winter machen: Der Igel und die Fledermaus halten Winterschlaf, das Eichhörnchen sammelt Vorräte, Schwalbe und Storch fliegen in den Süden.",
      "routine": "Spielt die Tiere: Die Kinder sammeln wie Eichhörnchen Nüsse oder Kastanien und verstecken sie im Garten; sie fliegen als Schwalben durch den Raum in den „Süden“ (eine warme Ecke mit gelbem Tuch); sie rollen sich als Igel unter einem Laubhaufen aus Tüchern zusammen und schlafen. Baut im Garten einen echten Laubhaufen für Igel und lasst ihn liegen.",
      "note": {
        "mistake": "Die Kinder denken, das Eichhörnchen hält Winterschlaf wie der Igel. Fledermäuse halten sie für Vögel, die wegfliegen. Manche glauben, alle Vögel fliegen weg.",
        "words": "Frag: „Was macht der Igel, wenn es kalt wird? Und das Eichhörnchen?“ Erzähl: „Das Eichhörnchen schläft viel, aber es wacht auf und frisst von seinen Vorräten.“ Sag: „Manche Tiere bleiben bei uns, andere fliegen weg.“ Igel, die man findet, fasst man nicht an; man sagt es einem Erwachsenen.",
        "watch": "Auf dem leichteren Blatt verbindet das Kind drei Tiere (Schwalbe, Eichhörnchen, Igel) mit dem, was sie im Winter machen. Auf dem Blatt für alle kommen Fledermaus und Storch dazu, und das Kind kreuzt an, welche Tiere bei uns bleiben. Auf dem schwereren malt es, wo der Igel im Winter schläft. Die Lösungen und Wissen dazu stehen auf der Seite für die Erwachsenen."
      }
    },
    "K:harvest-festival": {
      "title": "Erntedank: Was auf Feld und Baum gewachsen ist",
      "objective": "Die Kinder erfahren, wo Obst, Gemüse und Getreide wachsen (am Baum, in der Erde, auf dem Feld), und feiern ein kleines Erntedankfest.",
      "routine": "Bringt einen Korb mit echtem Obst und Gemüse mit: Apfel, Pflaume, Walnüsse, Kartoffel, Möhre mit Grün, Zwiebel, Radieschen, eine Ähre oder Maiskolben. Die Kinder fühlen, riechen und sortieren: Was wächst am Baum, was in der Erde, was auf dem Feld? Wascht die Möhren und Äpfel und esst sie gemeinsam (vorher Hände waschen). Schmückt einen Erntedanktisch.",
      "note": {
        "mistake": "Die Kinder legen die Kartoffel zum Baum, weil sie sie nur aus dem Supermarkt kennen. Walnüsse halten sie für etwas aus der Erde. Mais und Hafer kennen sie nicht als Getreide.",
        "words": "Frag: „Wo ist das gewachsen? Hast du das schon einmal an einem Baum gesehen?“ Zeig die Möhre mit Grün: „Das Grüne ist oben, die Möhre wächst in der Erde.“ Erkläre: „Aus Getreide machen wir Brot und Haferflocken.“",
        "watch": "Auf dem leichteren Blatt kreuzt das Kind bei vier Bildern an: am Baum oder in der Erde. Auf dem Blatt für alle kommt „Getreide vom Feld“ dazu, und das Kind malt die Bilder an. Auf dem schwereren malt es dazu, was es zum Erntedank mitbringt. Die Lösungen und Wissenswertes zum Fest stehen auf der Seite für die Erwachsenen. Achte darauf, ob die Kinder echtes Gemüse wiedererkennen."
      }
    },
    "K:family": {
      "title": "Wer gehört zu meiner Familie?",
      "objective": "Die Kinder finden auf einem Bild-Stammbaum die Familienmitglieder (Mama, Papa, Schwester, Oma, Opa, Onkel), wenn du die Wörter vorliest, geben jedem seine Zahl und erzählen von ihrer eigenen Familie.",
      "routine": "Jedes Kind bringt ein Familienfoto mit. Im Kreis zeigt es das Foto und sagt: „Das ist meine Oma. Sie wohnt …“ Dann baut ihr mit Kegelfiguren oder Bauklötzen einen Stammbaum: Oma und Opa oben, Mama und Papa in der Mitte, die Kinder unten. Sprecht dazu das Fingerspiel „Das ist die Mutter, lieb und gut“.",
      "note": {
        "mistake": "Die Kinder können die Familienwörter nicht lesen und raten. Oma und Mama verwechseln sie, wenn beide ähnlich gezeichnet sind. Die Zahl schreiben sie in ein falsches Kästchen, weil sie das Wort, auf das du zeigst, aus den Augen verlieren.",
        "words": "Lies jedes Familienwort vor und zeig darauf. Frag: „Wer ist die Mama von Papa? Die Oma.“ Dann: „Such die Oma im Stammbaum. Welche Zahl hat sie? Schreib die Zahl in das Kästchen neben dem Wort, auf das ich zeige.“ Wer die Zahl noch nicht schreiben kann, malt so viele Punkte.",
        "watch": "Bei „Wer ist wer?“ hat das leichtere Blatt vier Menschen (Kind, Schwester, Mama, Papa), das Blatt für alle dazu Oma und Opa, das schwerere auch den Onkel. Familien sind verschieden: Sag, dass der Stammbaum eine Familie zeigt, nicht jede, und lass jedes Kind von seiner erzählen."
      }
    },
    "K:many-kinds-of-families": {
      "title": "Familien sind verschieden",
      "objective": "Die Kinder sehen viele Arten von Familien (mit einem Elternteil, zwei Elternteilen, Großeltern, Pflegefamilie, groß und klein) und erfahren: Jede ist eine Familie. Sie malen, wer bei ihnen zu Hause wohnt.",
      "routine": "Lies ein Bilderbuch, das verschiedene Familien zeigt. Danach baut jedes Kind seine Familie aus Knete, Holzfiguren oder Steinen und stellt sie vor: „Bei mir wohnen Mama, mein Bruder und ich.“ Alle Familien stehen zum Schluss nebeneinander auf einem Tisch: so viele verschiedene!",
      "note": {
        "mistake": "Kinder sagen, eine Familie ohne Papa „ist keine richtige Familie“, oder schämen sich, weil ihre anders ist. Manche malen alle Verwandten, auch die, die woanders wohnen.",
        "words": "Sag: „Jede Familie ist anders, und jede ist eine richtige Familie. In einer Familie sorgen Menschen füreinander.“ Frag: „Wer wohnt bei dir zu Hause? Wer sorgt für dich?“ Schreib die Namen auf, wenn das Kind es möchte.",
        "watch": "Auf dem leichteren Blatt malt das Kind einen Menschen, der für es sorgt. Auf dem Blatt für alle malt es alle, die bei ihm zu Hause wohnen. Auf dem schwereren malt es dazu, was die Familie zusammen macht. Die Namen schreibt ein Erwachsener oder das Kind, so gut es kann. Hier gibt es kein Falsch. Achte behutsam auf Kinder in schwierigen Lagen (Trennung, Pflegefamilie) und frag nicht nach."
      }
    },
    "K:family-traditions": {
      "title": "Das machen wir in unserer Familie",
      "objective": "Die Kinder erfahren, dass Familien Bräuche haben (Geburtstag, Diwali mit Öllämpchen, das Chinesische Neujahr mit dem roten Umschlag), ordnen Dinge dem Familienbild zu und erzählen, was ihre Familie immer wieder zusammen macht.",
      "routine": "Erzählkreis mit einem Ding von zu Hause: Jedes Kind bringt etwas mit, das zu einem Familienbrauch gehört (eine Geburtstagskerze, ein Foto vom Sonntagsfrühstück, ein Lämpchen, ein Gericht). Es erzählt, wann die Familie es benutzt. Ladet eine Familie ein, einen Brauch zu zeigen, etwa Lämpchen für Diwali.",
      "note": {
        "mistake": "Die Kinder denken, ein Brauch muss ein großes Fest sein; das tägliche Vorlesen oder der Sonntagsausflug zählen auch. Diwali und das Chinesische Neujahr kennen viele nicht und raten.",
        "words": "Erzähl: „Diwali ist ein Lichterfest, viele Familien aus Indien stellen kleine Öllämpchen auf. Zum Chinesischen Neujahr bekommen Kinder einen roten Umschlag mit etwas Geld.“ Frag: „Was macht ihr in eurer Familie immer wieder zusammen?“",
        "watch": "Auf dem leichteren Blatt verbindet das Kind zwei Dinge mit dem Familienbild (Öllämpchen zu Diwali, roter Umschlag zum Chinesischen Neujahr). Auf dem Blatt für alle kommt der Geburtstag dazu. Auf dem schwereren malt es, was seine Familie immer wieder zusammen macht. Wissen zu den Festen steht auf der Seite für die Erwachsenen. Jeder Brauch der Kinder ist gleich viel wert."
      }
    },
    "K:long-ago-today": {
      "title": "Früher und heute",
      "objective": "Die Kinder vergleichen Dinge von früher mit Dingen, die heute dieselbe Arbeit machen (Waschbrett und Waschmaschine, Öllampe und elektrische Lampe), und fragen zu Hause nach einem Spielzeug von früher.",
      "routine": "Bring alte Dinge mit oder bitte Großeltern darum: ein Waschbrett, eine Kerze in einem Halter, ein altes Telefon mit Wählscheibe, ein Spielzeug aus Holz. Die Kinder probieren aus: Wäsche auf dem Waschbrett waschen. Dann fragt ihr: „Was benutzen wir heute dafür?“ Ladet eine Oma oder einen Opa zum Erzählen ein.",
      "note": {
        "mistake": "Die Kinder verbinden nach dem Aussehen statt nach der Arbeit, die das Ding macht. „Früher“ verstehen sie als „letzte Woche“. Manche denken, früher gab es gar nichts.",
        "words": "Frag: „Was macht man mit diesem Ding? Und was benutzen wir heute für dieselbe Arbeit?“ Sag: „Früher heißt: als Oma und Opa klein waren oder noch länger her.“ Als Frage für zu Hause: „Frag deine Oma, deinen Opa oder deine Eltern: Womit hast du als Kind gespielt?“",
        "watch": "Auf dem leichteren Blatt verbindet das Kind wenige Dinge von früher mit dem Ding von heute; auf dem Blatt für alle sind es mehr. Auf dem schwereren fragt es zu Hause nach einem Spielzeug von früher und malt es. Achte darauf, wer die Arbeit des Dinges benennt („Damit wäscht man“) und nicht nur das Aussehen."
      }
    },
    "K:festivals-of-the-world": {
      "title": "Feste bei uns und in anderen Familien",
      "objective": "Die Kinder erkennen Feste an ihren Dingen (Geburtstag, Weihnachten, Ostern, Sankt Martin, Fasching, Silvester, Zuckerfest, Chanukka) und erzählen, welches Fest sie zu Hause feiern.",
      "routine": "Festekiste: Darin liegen eine Laterne, ein Osterei, ein Geburtstagskerzchen, eine Faschingsmaske, ein Chanukka-Leuchter (Bild oder echt) und Süßigkeiten mit einer Mondsichel für das Zuckerfest. Die Kinder ziehen ein Ding und raten das Fest. Wer das Fest kennt, erzählt. Singt ein Laternenlied oder ein Geburtstagslied.",
      "note": {
        "mistake": "Die Kinder kennen nur die Feste ihrer Familie und halten die anderen für falsch oder komisch. Silvester und Fasching verwechseln sie, weil beide laut und bunt sind. Manche wissen nicht, wie ihr Fest heißt.",
        "words": "Erzähl kurz zu jedem Fest: „Sankt Martin: Wir gehen mit Laternen. Zuckerfest: Am Ende des Fastenmonats feiern viele muslimische Familien mit Süßem.“ Frag: „Welches Fest feiert ihr zu Hause? Wie feiert ihr?“ Sag: „Jede Familie feiert anders, und das ist schön.“",
        "watch": "Auf dem leichteren Blatt verbindet das Kind drei Feste (Geburtstag, Weihnachten, Zuckerfest) mit ihrem Bild. Auf dem Blatt für alle sind es sechs (Silvester, Geburtstag, Ostern, Chanukka, Fasching, Sankt Martin), und das Kind kreist ein Fest ein, das die Familie feiert. Auf dem schwereren malt es etwas von seinem Lieblingsfest. Wissen zu allen Festen steht auf der Seite für die Erwachsenen."
      }
    },
    "K:how-needs-and-wants-are-met": {
      "title": "Was wir brauchen und was wir uns wünschen",
      "objective": "Die Kinder unterscheiden, was wir zum Leben brauchen (Essen, Wasser, Kleidung, ein Zuhause), von dem, was wir uns wünschen (Spielsachen), und erfahren, wie Familien es bekommen: kaufen, ernten, nähen, bauen oder Geld sparen.",
      "routine": "Packt einen Rucksack für einen Tag im Wald: Die Kinder dürfen aus einem Haufen Dinge wählen (Wasserflasche, Brot, Jacke, Spielzeugauto, Puppe, Mütze). Der Rucksack ist klein. Was muss hinein, was ist schön, aber nicht nötig? Danach sprecht ihr: Woher kommt das Brot? Wer hat die Jacke genäht?",
      "note": {
        "mistake": "Die Kinder sagen, sie „brauchen“ ihr Lieblingsspielzeug. Beim Ernten kreisen sie Brot ein, weil es zum Essen ist, statt die Möhre aus dem Garten. Wasser halten manche nicht für etwas, das man braucht, weil es aus dem Hahn kommt.",
        "words": "Frag: „Kannst du ohne das leben? Dann wünschst du es dir.“ Lies den Kasten und jede Frage vor und betone die großen Wörter: „Was kann eine Familie im Garten ERNTEN?“ Sag: „Wünsche sind schön. Brauchen heißt: Ohne das geht es nicht.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei drei Fragen das richtige Bild ein. Auf dem Blatt für alle sind es zwei Fragen, dann entscheidet es bei Dingen: brauche ich oder wünsche ich mir. Auf dem schwereren entscheidet es bei vier Dingen und malt. Die Lösungen stehen auf der Seite für die Erwachsenen. Sprich ohne Wertung über Wünsche; Familien haben verschieden viel Geld."
      }
    },
    "K:choosing-one-thing": {
      "title": "Ich darf mir eins aussuchen",
      "objective": "Die Kinder wählen zwischen zwei Dingen, die sie nicht beide haben können, kreisen ihre Wahl ein, streichen das andere durch und sagen etwas Gutes über ihre Wahl.",
      "routine": "Echte Wahl im Alltag: Zum Nachtisch gibt es heute einen Apfel oder eine Birne, am Nachmittag Malen oder Bauen. Jedes Kind wählt eins und sagt: „Ich nehme …, weil …“. Dann sprecht ihr: „Was hast du dafür nicht bekommen? Ist das schlimm?“ Spielt das Ein-Ding-Spiel mit zwei Spielsachen in zwei Händen.",
      "note": {
        "mistake": "Die Kinder kreisen beide Dinge ein, weil sie beide mögen, oder streichen nichts durch. Manche glauben, es gibt eine richtige Antwort, und schauen beim Nachbarn. Das Durchstreichen fällt schwer, weil es nach Wegwerfen aussieht.",
        "words": "Sag: „Du darfst nur eins haben. Hier gibt es kein Richtig oder Falsch.“ Frag: „Was nimmst du? Was ist gut daran?“ Erkläre das Durchstreichen: „Den Strich machst du bei dem, was du diesmal nicht nimmst. Du kannst es ein anderes Mal wählen.“",
        "watch": "Auf dem leichteren Blatt wählt das Kind in zwei Reihen, auf dem Blatt für alle in drei Reihen (etwa Drachen oder Ball, Laster oder Dinosaurier). Auf dem schwereren sind es drei Reihen, dann malt es sich mit der Sache aus der letzten Reihe. Achte darauf, wer seine Wahl begründet und wer es aushält, etwas nicht zu bekommen."
      }
    },
    "K:goods-and-services": {
      "title": "Wer stellt es her? Wer hilft uns?",
      "objective": "Die Kinder verbinden Menschen mit dem, was sie herstellen oder für uns tun: Die Bäckerin backt Brot, der Bauarbeiter baut ein Haus, die Briefträgerin bringt Briefe.",
      "routine": "Besucht eine Bäckerei in der Nähe oder ladet einen Elternteil ein, der von seinem Beruf erzählt und ein Werkzeug mitbringt. Danach spielt ihr Berufe-Raten: Ein Kind spielt eine Arbeit vor (Teig kneten, einen Brief einwerfen, mauern), die anderen raten. Sammelt dazu Bilder an einer Berufewand.",
      "note": {
        "mistake": "Die Kinder verbinden nach dem Ort (die Briefträgerin zum Haus, weil sie dort klingelt) statt nach der Arbeit. Dass manche Menschen nichts herstellen, sondern helfen (Briefe bringen, Haare schneiden), ist für sie neu.",
        "words": "Frag: „Was macht dieser Mensch bei der Arbeit? Was stellt er her, oder wobei hilft er uns?“ Sag: „Manche machen Dinge, die wir kaufen. Andere helfen uns.“ Frag nach den Berufen der Familien.",
        "watch": "Auf dem leichteren Blatt verbindet das Kind zwei Menschen mit ihrer Arbeit (Brot, Brief), auf dem Blatt für alle drei (dazu das Haus). Auf dem schwereren malt es dazu einen Beruf, den es gern lernen möchte, und was man dabei macht. Achte darauf, wer erzählen kann, was Menschen in seiner Familie arbeiten."
      }
    },
    "K:pretend-bakery": {
      "title": "Wir spielen Bäckerei: kaufen und verkaufen",
      "objective": "Die Kinder spielen Bäckerei mit verteilten Rollen (Bäcker, Kunde, Verkäuferin), bezahlen für jeden Punkt am Preisschild eine Münze und überlegen, was sie brauchen und was sie sich wünschen.",
      "routine": "Richtet die Bäckerecke ein: Spielbrot, Brötchen, Muffins, Kekse aus Salzteig, eine Kasse, Spielgeld und Tüten. An jedem Ding hängt ein Preisschild mit Punkten. Die Kinder wählen eine Rolle: Der Kunde sucht aus, die Verkäuferin sagt den Preis, der Kunde zählt die Münzen hin, alle sagen „bitte“ und „danke“. Dann wechseln die Rollen.",
      "note": {
        "mistake": "Die Kinder bezahlen mit einer Handvoll Münzen, ohne zu zählen. Auf dem schwereren Blatt rechnen sie nicht zusammen, ob das Geld für beides reicht. Den Kuchen halten sie für etwas, das man braucht.",
        "words": "Sag: „Zeig auf jeden Punkt und leg für jeden Punkt eine Münze hin.“ Beim schwereren Blatt: „Du hast fünf Münzen. Zähl die Punkte von beiden zusammen. Reicht es?“ Frag: „Brauchst du das, oder wünschst du es dir?“",
        "watch": "Auf dem leichteren Blatt bezahlt das Kind für zwei Dinge und kreist ein, was wir brauchen (etwa Milch statt Kuchen). Auf dem Blatt für alle bezahlt es für drei Dinge. Auf dem schwereren hat es fünf Münzen und entscheidet zweimal, ob es beides kaufen kann; dann kreist es ein, was es braucht und was es sich wünscht. Achte darauf, wer Punkt und Münze eins zu eins zuordnet."
      }
    },
    "K:fair-for-everyone": {
      "title": "Was ist fair für alle?",
      "objective": "Die Kinder vergleichen zwei Bilder vom selben Moment (ein Kind behält die Schaukel, die Kinder wechseln sich ab), kreisen das ein, das für alle gerecht ist, und spielen vor, wie man eine ungerechte Lage gerecht macht.",
      "routine": "Spielt mit einer Schale Weintrauben oder Gummibärchen: Die Handpuppe verteilt ungerecht (einer bekommt fünf, die anderen eins). Die Kinder protestieren und verteilen neu, bis es gerecht ist. Dann spielt ihr Schaukel-Szenen: Wie lange darf jeder? Die Kinder schlagen eine Sanduhr oder Zählen bis zehn vor.",
      "note": {
        "mistake": "Die Kinder kreisen das Bild ein, auf dem ein Kind am meisten Spaß hat. Gerecht heißt für sie oft „Ich bekomme, was ich will“. Auf dem schwereren Blatt malen sie das ungerechte Bild noch einmal ab, statt eine Lösung.",
        "words": "Frag bei jeder Reihe: „Was passiert hier? Ist das für alle gerecht? Wie fühlen sich die anderen Kinder?“ Sag: „Gerecht ist, wenn alle eine Chance bekommen.“ Bei der Lösung: „Was könnten die Kinder machen, damit es gerecht wird?“",
        "watch": "Auf dem leichteren Blatt vergleicht das Kind zwei Bilderpaare, auf dem Blatt für alle drei. Auf dem schwereren kreist es in den Reihen das gerechte Bild ein, schaut ein ungerechtes Bild an und malt, wie es gerecht wird. In jeder Reihe ist genau ein Bild gerecht. Achte im Alltag auf die Ideen der Kinder für Gerechtigkeit und probiert sie aus."
      }
    },
    "K:solve-it-in-six-steps": {
      "title": "Ein Problem gemeinsam lösen: Schritt für Schritt",
      "objective": "Die Kinder lösen ein Problem der Gruppe in sechs Schritten: das Problem benennen, mehr herausfinden, Ideen sammeln, überlegen, was an jeder Idee gut und schlecht ist, eine Idee aussuchen und ausprobieren, prüfen, ob es geklappt hat.",
      "routine": "Nehmt ein echtes Problem aus eurer Gruppe (zu wenig Platz in der Bauecke, Streit um das Bobbycar). Im Stuhlkreis geht ihr die Schritte mit sechs Bildkarten an einer Leine durch. Die Kinder sammeln Ideen, du schreibst sie auf; jede Idee bekommt einen Daumen für Gutes und Schlechtes. Ihr probiert eine Idee eine Woche lang aus und prüft dann gemeinsam.",
      "note": {
        "mistake": "Die Kinder springen sofort zur Lösung, ohne das Problem genau zu benennen. Das Ordnen von sechs Schritten auf dem Blatt ist für viele zu lang; sie ordnen nur die ersten zwei. Bei den Ideen sehen sie nur das Gute.",
        "words": "Lies die Geschichte und die Schritte vor; die Kinder lesen nicht selbst. Frag: „Was genau ist das Problem? Was ist gut an dieser Idee? Was könnte schiefgehen?“ Sag: „Wir probieren es aus, und dann schauen wir, ob es geklappt hat.“",
        "watch": "Auf dem leichteren Blatt hört das Kind die Geschichte „Ein Ball für alle“ (zwanzig Kinder, ein Ball), kreuzt das Problem an und ordnet mit dir die sechs Schritte. Auf dem Blatt für alle hört es Karten und kreist ein, um welche Idee es geht (abwechseln, ein Spiel für alle, Bälle von zu Hause). Auf dem schwereren sagt es zu einer neuen Geschichte alle sechs Schritte, ein Erwachsener schreibt. Das Ordnen von sechs Schritten machst du mit dem Kind zusammen."
      }
    },
    "K:children-conference": {
      "title": "Unsere Kinderkonferenz: wir stimmen ab",
      "objective": "Die Kinder stimmen in einer Kinderkonferenz ab, zählen die Punkte unter jeder Wahl und erkennen, was die meisten Punkte hat; sie erfahren, dass jede Stimme gleich viel zählt.",
      "routine": "Haltet eine echte Kinderkonferenz: Die Frage ist „Wohin machen wir einen Ausflug?“ oder „Was spielen wir draußen?“. Zu jeder Wahl liegt ein Bild auf dem Boden. Jedes Kind bekommt einen Klebepunkt oder einen Muggelstein und legt ihn zu seiner Wahl. Ihr zählt gemeinsam laut, und was die meisten Stimmen hat, wird gemacht. Haltet euch an das Ergebnis.",
      "note": {
        "mistake": "Die Kinder kreuzen ihre eigene Lieblingswahl an statt der mit den meisten Punkten. Beim Zählen springen sie oder zählen einen Punkt zweimal. Kinder, deren Wahl verloren hat, sind enttäuscht und wollen noch einmal abstimmen.",
        "words": "Sag: „Jeder Punkt ist ein Kind. Zähl die Punkte und tipp jeden einmal an.“ Frag: „Wo sind die meisten Punkte?“ Sag nach der Abstimmung: „Deine Stimme hat genauso viel gezählt. Diesmal haben mehr Kinder etwas anderes gewählt.“",
        "watch": "Auf dem leichteren Blatt entscheidet das Kind zweimal zwischen zwei Wahlen. Auf dem Blatt für alle sind es zweimal drei Wahlen. Auf dem schwereren zählt es eine Wahl aus und malt, was eure Gruppe beschlossen hat, und eine Regel dazu. Achte darauf, wer die meisten Punkte sicher findet, auch wenn es knapp ist."
      }
    },
    "K:rights-of-every-child": {
      "title": "Rechte, die jedes Kind hat",
      "objective": "Die Kinder erfahren, dass jedes Kind Rechte hat (gehört werden, ein Zuhause haben, spielen und sich ausruhen dürfen, Hilfe vom Arzt bekommen, lernen), und unterscheiden Rechte von Wünschen (ein Spielzeugauto, Süßigkeiten, ein Tablet).",
      "routine": "Lies ein Bilderbuch über Kinderrechte vor oder erzähl vom Internationalen Tag der Kinderrechte am 20. November. Dann legt ihr zwei Reifen auf den Boden: „Das brauchen alle Kinder“ und „Das wünsche ich mir“. Die Kinder legen Bildkarten hinein und begründen. Zum Schluss malt jedes Kind ein Recht für ein gemeinsames Plakat.",
      "note": {
        "mistake": "Die Kinder halten das Tablet oder Süßigkeiten für ein Recht, weil sie es sich sehr wünschen. „Gehört werden“ ist für sie schwer zu verstehen. Manche denken, Rechte gibt es nur bei uns.",
        "words": "Lies jedes Wort vor und frag: „Braucht jedes Kind auf der Welt das? Oder wünschst du es dir?“ Erkläre: „Gehört werden heißt: Erwachsene hören dir zu, wenn du etwas sagst.“ Sag: „Diese Rechte haben alle Kinder, überall.“",
        "watch": "Auf dem leichteren Blatt entscheidet das Kind bei sechs Dingen: ein Recht oder ein Wunsch. Auf dem Blatt für alle sind es acht Dinge. Auf dem schwereren sind es fünf, dann sagt es, welches Recht ihm am wichtigsten ist, und ein Erwachsener schreibt es auf. Wissen zur UN-Kinderrechtskonvention steht auf der Seite für die Erwachsenen. Achte darauf, dass jedes Kind in eurer Gruppe wirklich gehört wird."
      }
    },
    "K:weather-temperature#wetterzeichen-kalt-warm-sonnig": {
      "title": "Wetterzeichen: kalt, warm, sonnig, nass",
      "objective": "Die Kinder schauen jeden Morgen nach dem Wetter, wählen das passende Wetterzeichen (Sonne, Wolke, Regen, Schnee, Gewitter, Regenbogen) und ordnen Dinge nach heiß und kalt.",
      "routine": "Richtet eine Wetterecke ein: Jeden Morgen schaut ein Wetterkind aus dem Fenster oder geht kurz hinaus, fühlt die Luft und hängt das Wetterzeichen an die Wettertafel. Haltet ein großes Thermometer hinaus: Steigt die rote Säule hoch, ist es warm. Zum Schluss fühlen die Kinder einen Eiswürfel und eine warme Wärmflasche: kalt und heiß.",
      "note": {
        "mistake": "Die Kinder wählen das Wetter, das sie sich wünschen, statt das, was sie sehen. Wolke und Regen verwechseln sie, wenn es grau ist, aber nicht regnet. Beim Ordnen nach heiß und kalt legen sie den Toaster zu kalt, weil er gerade aus ist.",
        "words": "Sag: „Schau hinaus. Was siehst du? Was fühlst du auf der Haut?“ Lies jedes Wort vor und zeig auf das Zeichen. Beim Ordnen: „Wenn das Ding an ist: Ist es dann heiß oder kalt? Vorsicht, Heißes fassen wir nicht an.“",
        "watch": "Bei „Wettersymbole“ verbindet das Kind auf dem leichteren Blatt vier Zeichen mit ihrem Wort, auf dem Blatt für alle sechs. Die Wörter liest du vor und zeigst auf jedes. Bei „Heiß und kalt“ verbindet es vier, sechs und acht Bilder mit heiß oder kalt (etwa Backofen, Lagerfeuer, Eiszapfen, Iglu). Führt die Wettertafel eine Woche lang und zählt am Freitag die Sonnentage."
      }
    },
    "K:rain-gauge": {
      "title": "Wir messen den Regen",
      "objective": "Die Kinder bauen einen Regenmesser, lesen nach Regentagen ab, wie hoch das Wasser steht, und vergleichen: An welchem Tag ist am meisten Regen gefallen?",
      "routine": "Baut gemeinsam einen Regenmesser: ein hohes Glas oder eine Flasche ohne Hals mit geraden Wänden, außen alle zwei Zentimeter ein Strich aus Klebeband. Stellt ihn frei auf, nicht unter einen Baum oder ein Dach. Nach jedem Regentag schauen die Kinder nach, zeigen, bis wohin das Wasser reicht, malen es an und leeren das Glas wieder.",
      "note": {
        "mistake": "Die Kinder schauen von oben in das Glas statt von der Seite, auf Höhe des Wassers. Sie malen das Wasser bis zum Rand oder bis zu irgendeinem Strich. Vergessen sie das Ausleeren, misst der nächste Tag zwei Tage.",
        "words": "Sag: „Geh in die Hocke, bis deine Augen so hoch sind wie das Wasser. Welcher Strich ist am nächsten?“ Frag: „An welchem Tag war es mehr Wasser? Woran siehst du das?“ Erinnere: „Nach dem Messen leeren wir das Glas.“",
        "watch": "Auf dem leichteren Blatt vergleicht das Kind zwei Regentage. Auf dem Blatt für alle sind es drei Tage, und es kreist den Tag mit dem meisten Regen ein (bei gleich viel beide). Auf dem schwereren schreibt es dazu, bis zu wie vielen Strichen das Wasser reicht. Die Bauanleitung steht auf der Seite für die Erwachsenen. Achte darauf, wer auf Augenhöhe abliest."
      }
    },
    "K:weather-ready#gut-angezogen-bei-jedem": {
      "title": "Gut angezogen bei jedem Wetter",
      "objective": "Die Kinder überlegen für Hitze, Regen, Schnee und Gewitter, was sie anziehen, mitnehmen oder tun, und wissen: Bei Gewitter gehen wir ins Haus, nicht unter einen Baum.",
      "routine": "Verkleidungsspiel mit einer Kleiderkiste: Du sagst ein Wetter („Es schneit!“), und die Kinder ziehen sich passend an: Mütze, Handschuhe, Schneehose. Bei „Es ist heiß!“ kommen Sonnenhut und Wasserflasche. Bei „Gewitter!“ laufen alle schnell ins „Haus“ (eine Decke über Stühlen). Sprecht über die Regel: Bei Gewitter nie unter einen Baum.",
      "note": {
        "mistake": "Die Kinder nehmen bei Hitze den Mantel, weil er ihnen gefällt, oder bei Regen die Sonnenbrille. Bei Gewitter wählen sie den Baum, weil man dort trocken bleibt. Manche verwechseln Schnee und Regen auf dem Zeichen.",
        "words": "Frag bei jeder Reihe: „Wie ist das Wetter? Was brauchst du da?“ Beim Gewitter: „Unter einem Baum bist du nicht sicher, der Blitz schlägt gern in hohe Bäume ein. Geh in ein Haus.“ Bei Hitze: „Was schützt dich vor der Sonne? Was brauchst du zum Trinken?“",
        "watch": "Auf dem leichteren Blatt gibt es zwei Wetter (heiß, Regen) mit je drei Bildern zur Wahl. Auf dem Blatt für alle sind es vier Wetter (Regen, Gewitter, heiß, Schnee). Auf dem schwereren malt das Kind dazu, was es für das Wetter morgen mitnimmt. In jeder Reihe passt nur ein Bild. Schaut vor dem Rausgehen gemeinsam aus dem Fenster und lasst die Kinder sagen, was sie brauchen."
      }
    },
    "K:snow-ice-melt": {
      "title": "Schnee und Eis: Wo schmilzt es zuerst?",
      "objective": "Die Kinder vermuten, wo Schnee am schnellsten schmilzt (drinnen, draußen, am Fenster), prüfen es mit drei Bechern und malen den Becher vorher und nachher.",
      "routine": "Holt an einem Schneetag drei gleiche Becher voll Schnee herein (oder nehmt Eiswürfel). Ein Becher bleibt draußen, einer steht drinnen auf dem Tisch, einer am Fenster in der Sonne. Die Kinder legen vorher einen Muggelstein zu ihrer Vermutung. Sicherheit: Nur Schnee und Eis anfassen, nichts Heißes; den Schnee nicht essen. Nach einer Stunde schaut ihr nach.",
      "note": {
        "mistake": "Die Kinder ändern ihre Vermutung, nachdem sie das Ergebnis gesehen haben, oder denken, eine falsche Vermutung ist ein Fehler. Manche glauben, draußen schmilzt es am schnellsten, weil dort die Sonne scheint, auch wenn es kalt ist.",
        "words": "Sag: „Eine Vermutung ist, was du vorher denkst. Sie darf falsch sein.“ Frag nach dem Nachschauen: „Wo ist am meisten Wasser? Warum, glaubst du, war es dort schneller?“ Hilf mit Wörtern: warm, kalt, schmelzen, Wasser.",
        "watch": "Auf dem leichteren Blatt kreist das Kind seine Vermutung ein und malt den Becher vorher und nachher. Auf dem Blatt für alle kreist es dazu ein, wo der Schnee wirklich am schnellsten geschmolzen ist. Auf dem schwereren malt oder erzählt es auch, warum. Die Antwort finden die Kinder beim Nachschauen; meist schmilzt der Schnee dort am schnellsten, wo es am wärmsten ist. Ohne Schnee nehmt ihr Eiswürfel."
      }
    },
    "K:day-night": {
      "title": "Tag und Nacht",
      "objective": "Die Kinder ordnen Bilder dem Tag oder der Nacht zu (Sonne, Regenbogen, Drachen, Vogel am Tag; Eule, Fledermaus, Sterne in der Nacht) und erfahren, dass die Sonne den Tag hell und warm macht.",
      "routine": "Spielt Tag und Nacht im Bewegungsraum: Bei „Tag!“ ist das Licht an, die Kinder fliegen als Vögel und lassen Drachen steigen; bei „Nacht!“ geht das Licht aus, sie werden Eulen und Fledermäuse und schlafende Kinder. Schaut an einem klaren Morgen nach dem Mond am Himmel: Er ist manchmal auch am Tag zu sehen.",
      "note": {
        "mistake": "Die Kinder legen den Mond immer zur Nacht und staunen, wenn sie ihn am Tag sehen. Eule und Vogel verwechseln sie, weil beide fliegen. Den Kometen kennen viele nicht.",
        "words": "Frag: „Wann siehst du das? Wenn es hell ist oder dunkel?“ Sag: „Die Eule und die Fledermaus sind nachts wach und schlafen am Tag.“ Erkläre: „Am Tag scheint die Sonne. Sie macht es hell und warm.“",
        "watch": "Das leichtere Blatt hat vier Bilder, das Blatt für alle sechs, das schwerere acht, die das Kind mit Tag oder Nacht verbindet. Auf den schwereren Stufen kommen Bilder wie Komet und Stern dazu. Achte darauf, wer begründet („Die Eule ist nachts wach“); die Kinder können auch eigene Tag- und Nachtbilder dazu malen."
      }
    },
    "K:light-helps-us-see": {
      "title": "Hell, dämmrig, dunkel: Licht hilft uns sehen",
      "objective": "Die Kinder erfahren, dass wir nur sehen, wenn es Licht gibt: In hellem Licht leuchten die Farben, im dämmrigen Licht sieht alles grau aus, im Dunkeln sehen wir nichts. Sie unterscheiden, was Licht gibt und was nicht.",
      "routine": "Setzt einen bunten Teddy erst ans sonnige Fenster, dann in eine dämmrige Ecke, dann in einen Schrank mit geschlossener Tür. Die Kinder schauen jedes Mal: „Welche Farbe hat sein Schal? Siehst du ihn noch?“ Dann baut ihr eine Höhle aus Decken und schaut, was man mit und ohne Taschenlampe sieht. Nie in die Lampe oder in die Sonne schauen.",
      "note": {
        "mistake": "Die Kinder denken, die Farben sind im Dunkeln weg, statt dass wir sie nicht sehen. Den Mond halten sie für etwas, das selbst Licht gibt. Beim Apfel oder Schuh fragen sie, ob er glänzt.",
        "words": "Frag: „Ist hier viel Licht, wenig Licht oder gar keins? Was kannst du sehen?“ Sag: „Unsere Augen brauchen Licht. Ohne Licht sehen wir nichts.“ Bei „gibt Licht“: „Leuchtet das Ding von selbst?“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei drei Fragen das Zimmer ein (hell, dämmrig, dunkel). Auf dem Blatt für alle kreist es ein, wie der Teddy in jedem Raum aussieht, und ob Dinge Licht geben. Auf dem schwereren entscheidet es bei fünf Dingen (Sonne, Lampe, Apfel, Schuh, Kerze) und malt, was eine Taschenlampe in einem dunklen Zelt zeigt. Die Lösungen stehen auf der Seite für die Erwachsenen."
      }
    },
    "K:flashlight-shadows": {
      "title": "Schattenspiel mit der Taschenlampe",
      "objective": "Die Kinder machen mit einer Taschenlampe Schatten an die Wand und finden heraus: Der Schatten fällt auf die Seite, die von der Lampe weg zeigt, und wird größer, wenn das Ding näher an die Lampe kommt.",
      "routine": "Dunkelt den Raum ab. Ein Kind hält die Taschenlampe, ein anderes stellt einen Teddy vor eine helle Wand. Die Lampe wandert nach links und nach rechts: Wohin springt der Schatten? Dann geht der Teddy näher zur Lampe und weiter weg. Spielt Schattentiere mit den Händen. Regel: Nie mit der Taschenlampe in die Augen leuchten, auch nicht in die eigenen.",
      "note": {
        "mistake": "Die Kinder malen den Schatten auf die Seite, wo die Lampe steht. Auf dem schwereren Blatt denken sie, der Schatten wird kleiner, wenn der Teddy näher an die Lampe geht, weil er dann weiter von der Wand weg ist.",
        "words": "Sag: „Die Lampe scheint auf den Teddy. Wo kommt das Licht nicht hin? Dort ist der Schatten.“ Frag: „Wenn die Lampe links steht, wohin fällt der Schatten?“ Probiert die Frage erst mit echter Lampe aus, dann malt das Kind.",
        "watch": "Auf dem leichteren Blatt kreuzt das Kind bei zwei Bildern an, wo der Schatten hinfällt. Auf dem Blatt für alle malt es den Schatten an die Wand und kreuzt die Seite an, links oder rechts. Auf dem schwereren kreuzt es dazu an, ob der Schatten groß oder klein wird, wenn der Teddy näher zur Lampe oder weiter weg geht. Die Lösungen stehen auf der Seite für die Erwachsenen."
      }
    },
    "K:five-senses": {
      "title": "Meine fünf Sinne",
      "objective": "Die Kinder erleben ihre fünf Sinne einzeln (sehen, hören, riechen, schmecken, fühlen), nennen den Körperteil, den sie dafür brauchen, und verbinden Bilder mit Auge, Ohr, Nase, Zunge oder Hand.",
      "routine": "Sinnesparcours an fünf Stationen: eine Fühlkiste mit Feder, Stein und Sand (Hand), Riechdöschen mit Zitrone, Rose und Kaffee (Nase), eine Trommel und ein Glöckchen hinter einem Tuch (Ohr), ein Bilderbuch mit Lupe (Auge), kleine Stücke Apfel und Zitrone zum Schmecken (Zunge; vorher Hände waschen, auf Allergien achten). An jeder Station zeigen die Kinder den Körperteil.",
      "note": {
        "mistake": "Die Kinder verbinden die Zitrone nur mit dem Mund, obwohl man sie auch riecht, oder die Rose nur mit dem Auge. Sie verwechseln Mund und Zunge. Manche denken, man fühlt nur mit den Händen.",
        "words": "Frag: „Womit merkst du das am meisten? Mit den Augen, den Ohren, der Nase, der Zunge oder den Händen?“ Sag: „Manche Dinge spüren wir mit mehreren Sinnen. Welcher passt am besten?“ Lass das Kind den Körperteil an sich zeigen.",
        "watch": "Auf dem leichteren Blatt verbindet das Kind vier Bilder (etwa Trommel, Feder, Licht, Blume) mit dem Körperteil. Auf dem Blatt für alle sind es fünf Bilder und alle fünf Sinne, dazu die Zunge. Auf dem schwereren stehen die Wörter hören, schmecken, fühlen, sehen, riechen dabei, die du vorliest. Achte darauf, wer begründet, warum ein Ding zu einem Sinn passt."
      }
    },
    "K:human-body#das-ist-mein-koerper": {
      "title": "Das ist mein Körper",
      "objective": "Die Kinder zeigen und benennen Teile ihres Körpers (Kopf, Schulter, Arm, Ellbogen, Hand, Finger, Knie, Fuß, Zeh, Auge, Ohr) und finden heraus, welche Teile sie zweimal haben.",
      "routine": "Singt „Kopf, Schulter, Knie und Fuß“ und zeigt mit. Dann legt sich ein Kind auf ein großes Packpapier, und ihr umfahrt seinen Umriss. Die Kinder kleben Wortkärtchen an die Körperteile, die du vorliest, und malen Augen, Ohren und Haare dazu. Zum Schluss sucht jedes Kind an sich: Was habe ich zweimal?",
      "note": {
        "mistake": "Die Kinder verwechseln Ellbogen und Knie, Schulter und Arm. Bei „Was gibt es zweimal?“ kreisen sie die Hand nicht ein, weil sie an die Finger denken, oder die Nase, weil sie zwei Nasenlöcher hat.",
        "words": "Lass das Kind jeden Teil an sich zeigen: „Zeig mir deinen Ellbogen. Wie viele hast du?“ Benenne jeden Körperteil auf dem Blatt und lass das Kind ihn an sich zeigen und zählen, bevor es einkreist.",
        "watch": "Bei „Was gibt es zweimal?“ kreist das Kind unter acht Körperteilen die ein, die es zweimal hat. Achte darauf, wer am eigenen Körper nachprüft, statt zu raten, und wer die Körperteile auch beim Spielen benennt."
      }
    },
    "K:human-body#was-fehlt-koerperteile-zaehlen": {
      "title": "Was fehlt? Körperteile zählen und ergänzen",
      "objective": "Die Kinder finden an einem gezeichneten Körper den fehlenden Teil, kreisen ihn ein und zeichnen ihn dazu; sie zählen an ihrem eigenen Körper, wie viele Augen, Finger, Ohren oder Knie sie haben.",
      "routine": "Spielt „Was fehlt?“ an der Tafel: Du zeichnest ein Strichmännchen ohne Arm oder ohne Ohr, die Kinder rufen, was fehlt, und ein Kind zeichnet es dazu. Dann zählt ihr gemeinsam am eigenen Körper: Finger an beiden Händen, Zehen, Knie. Das Zählen der Finger macht ihr mit einem Fingerspiel.",
      "note": {
        "mistake": "Die Kinder sehen den fehlenden Teil nicht, wenn es ein kleiner ist (ein Zeh, ein Ellbogen). Beim Zählen der Finger zählen sie nur eine Hand. Bei „Wie viele Köpfe?“ oder „Wie viele Münder?“ sind sie unsicher, weil die Antwort eins ist.",
        "words": "Sag: „Schau den Körper von oben nach unten an: Kopf, Haare, Augen, Ohren, Arme, Hände, Beine, Füße. Was fehlt?“ Beim Zählen: „Zähl an dir selbst. Tipp jeden Finger einmal an.“ Bestätige: „Einen Mund, ja. Das ist auch eine Zahl.“",
        "watch": "Bei „Was fehlt?“ hat jede Stufe vier Körper mit je drei Bildern zur Wahl; unter den fehlenden Teilen sind auch kleine wie Zeh, Finger oder Ellbogen. Bei „Wie viele?“ zählt das Kind auf jeder Stufe sechs Körperteile an sich selbst und schreibt die Zahl; die Finger sind zehn. Wer die Zahl noch nicht schreibt, malt Punkte. Achte darauf, wer am eigenen Körper zählt und nicht rät."
      }
    },
    "K:body-needs": {
      "title": "Was mein Körper zum Leben braucht",
      "objective": "Die Kinder unterscheiden, was der Körper zum Leben braucht (Essen, Wasser, Luft), von Dingen, die nur schön sind (Ball, Puppe, Fernseher), und sagen, warum jedes davon wichtig ist.",
      "routine": "Luft spüren: Die Kinder halten kurz die Hand vor den Mund und spüren ihren Atem, sie pusten eine Feder über den Tisch. Dann trinkt jeder einen Schluck Wasser und isst ein Stück Brot oder Apfel. Sprecht darüber: „Was würde passieren, wenn wir nichts essen, trinken oder keine Luft hätten?“ Dann sortiert ihr Dinge aus der Spielkiste: schön, aber nicht nötig.",
      "note": {
        "mistake": "Die Kinder kreisen Lieblingsspielzeug ein, weil sie es „brauchen“. Luft sehen sie nicht und vergessen sie. Manche streichen das Wasser durch, weil es kein Essen ist.",
        "words": "Frag bei jedem Bild: „Kannst du ohne das leben? Oder ist es nur schön?“ Sag: „Essen, Wasser und Luft braucht jeder Körper, jeden Tag.“ Bei der Luft: „Halt kurz die Luft an. Merkst du, wie dein Körper Luft will?“",
        "watch": "Auf dem leichteren Blatt sind es sechs Bilder, auf dem Blatt für alle acht. Auf dem schwereren sind es acht Bilder, und das Kind malt noch ein Essen oder Getränk dazu, das der Körper braucht. Einkreisen heißt brauchen, Durchstreichen heißt nur schön. Achte darauf, wer die Luft erkennt; das ist für viele Kinder neu."
      }
    },
    "K:hygiene-habits": {
      "title": "Richtig Hände waschen",
      "objective": "Die Kinder waschen sich die Hände in der richtigen Reihenfolge (nass machen, einseifen, reiben, abspülen, abtrocknen) und ordnen jedem Kind zu, was es zur Körperpflege benutzt: Seife, Zahnbürste, Kamm, Taschentuch, Bett.",
      "routine": "Händewaschen im Waschraum mit Ansage: Hände nass machen, Seife nehmen, reiben, auch zwischen den Fingern und die Daumen, abspülen, abtrocknen. Wer mag, malt sich vorher mit wasserlöslicher Farbe einen Punkt auf die Hand: Ist er nach dem Waschen weg? Dann legt ihr eine Körperpflegekiste aus: Zahnbürste, Kamm, Seife, Taschentücher.",
      "note": {
        "mistake": "Die Kinder vergessen das Reiben und spülen die Seife gleich ab, oder sie trocknen vor dem Abspülen ab. Beim Verbinden ziehen sie die Linie zum Ding, das ihnen am besten gefällt, statt zu dem, was das Kind gerade braucht.",
        "words": "Sag die Schritte immer gleich: „Nass, Seife, reiben, abspülen, abtrocknen.“ Frag: „Was kommt zuerst? Was kommt danach?“ Beim Verbinden: „Was macht das Kind gerade? Was braucht es dafür?“",
        "watch": "Bei „Gesunde Gewohnheiten“ verbindet das Kind auf dem leichteren Blatt vier Kinder mit Bett, Seife, Kamm und Zahnbürste, auf dem Blatt für alle fünf (dazu die Mütze), auf dem schwereren sechs (dazu das Taschentuch). Bei „Richtig Hände waschen“ schreibt es auf jeder Stufe 1 bis 5 zu den fünf Bildern. Wer die Zahlen nicht schreibt, legt Kärtchen. Achte im Waschraum, wer die Schritte allein schafft."
      }
    },
    "K:germ-busters": {
      "title": "Keime vertreiben: Wann wasche ich die Hände?",
      "objective": "Die Kinder wissen, wann sie sich die Hände waschen (vor dem Essen, nach der Toilette, nach dem Spielen draußen, nach dem Naseputzen), seifen 20 Sekunden lang ein und husten in die Armbeuge.",
      "routine": "Glitzer-Versuch: Du streust ein wenig Glitzer auf deine Hand und gibst einem Kind die Hand, das gibt sie weiter. Schaut: Der Glitzer wandert wie Keime. Nur Wasser und Seife waschen ihn ab. Dann seifen alle 20 Sekunden ein und singen zweimal „Zum Geburtstag viel Glück“. Übt das Husten in die Armbeuge.",
      "note": {
        "mistake": "Die Kinder kreisen auch „nach einer Geschichte“ oder „beim Regenbogen“ ein, weil sie immer einkreisen. Beim Singen werden sie schneller, damit es kürzer ist. Beim Husten halten sie die Hand vor den Mund statt die Armbeuge.",
        "words": "Lies jedes Bild vor und frag: „Kommen da Keime an deine Hände?“ Sag: „Keime sind so klein, dass wir sie nicht sehen. Seife und Wasser waschen sie ab.“ Zeig die Armbeuge: „Hier hinein husten und niesen, nicht in die Hand.“",
        "watch": "Auf dem leichteren Blatt malt das Kind vier Bilder an, wann es die Hände wäscht, und malt beim Singen die Kuchen an; die Schritte bei „So stoppe ich Keime“ macht es mit einem Erwachsenen. Auf dem Blatt für alle sind es sechs Bilder, zwei davon passen nicht. Auf dem schwereren malt es dazu, wie es einem anderen Kind das Händewaschen zeigt. Hängt das Blatt im Waschraum auf."
      }
    },
    "K:tooth-brushing": {
      "title": "Zähne putzen: morgens und abends",
      "objective": "Die Kinder kennen die Schritte beim Zähneputzen (Zahnpasta auf die Bürste, so viel wie eine Erbse, putzen, ausspucken, Bürste ausspülen), putzen morgens und abends und wissen, was gut für die Zähne ist.",
      "routine": "Putzt nach dem Frühstück gemeinsam die Zähne: Jedes Kind nimmt eine erbsengroße Menge Kinderzahnpasta mit Fluorid und putzt zwei Minuten (eine Sanduhr oder ein Zahnputzlied hilft). An einem großen Gebissmodell oder einem gemalten Mund zeigst du, wie man oben, unten, außen und innen putzt. Spült danach die Bürsten aus und stellt sie in den Becher.",
      "note": {
        "mistake": "Die Kinder nehmen viel zu viel Zahnpasta oder spülen danach den Mund aus, statt nur auszuspucken. Beim Nummerieren stellen sie das Putzen an den Anfang. Bei „Was ist gut für die Zähne?“ kreuzen sie Saft an, weil Obst gesund ist.",
        "words": "Zeig eine Erbse: „So viel Zahnpasta, nicht mehr.“ Frag: „Was machst du zuerst? Und dann?“ Sag: „Morgens und abends putzen, jedes Mal zwei Minuten.“ Bei den Lebensmitteln: „Süßes klebt an den Zähnen. Gurke, Möhre und Käse sind gut für sie.“",
        "watch": "Auf dem leichteren Blatt schreibt das Kind 1 bis 3 zu drei Schritten, kreuzt die richtige Menge Zahnpasta an und malt drei Tage lang morgens und abends einen Zahn an. Auf dem Blatt für alle sind es vier Schritte und eine ganze Woche. Auf dem schwereren kreuzt es dazu an, was gut für die Zähne ist. Gib das Blatt mit nach Hause; die Eltern helfen beim Ausmalen."
      }
    },
    "K:germs-spread-vaccines-help": {
      "title": "Keime: Wie wir uns vor Krankheiten schützen",
      "objective": "Die Kinder erfahren, wie sich Keime verbreiten (schmutzige Hände, Husten und Niesen, aus einem Becher trinken) und was sie stoppt (Hände waschen, in die Armbeuge husten, den eigenen Becher benutzen); sie hören, dass Impfungen beim Kinderarzt helfen.",
      "routine": "Pfeffer-Versuch: Streut Pfeffer auf Wasser in einer Schale; der Pfeffer spielt die Keime. Ein Kind taucht einen Finger hinein: Der Pfeffer bleibt dran. Dann taucht ein Kind den Finger mit etwas Spülmittel ein: Der Pfeffer flieht an den Rand. So können wir uns vorstellen, wie Seife Keime von der Haut löst. Danach waschen alle die Hände und reiben sich nicht die Augen. Spielt dann den Arztbesuch mit dem Arztkoffer: Die Puppe bekommt eine Impfung und ist tapfer.",
      "note": {
        "mistake": "Die Kinder denken, Keime sieht man, oder nur schmutzige Kinder werden krank. Dass Teilen eines Bechers Keime verbreitet, verstehen sie nicht, weil Teilen sonst gut ist. Bei den Sätzen über das Impfen raten sie.",
        "words": "Lies jede Karte vor und frag: „Stoppt das die Keime, oder verbreitet es sie?“ Sag: „Teilen ist gut, aber jeder trinkt aus seinem eigenen Becher.“ Zum Impfen: „Eine Impfung hilft deinem Körper, bestimmte Keime zu besiegen, bevor du krank wirst.“",
        "watch": "Auf dem leichteren Blatt entscheidet das Kind bei sechs Karten: stoppt Keime oder verbreitet Keime. Auf dem Blatt für alle hört es drei Wege, wie Keime wandern, und kreist die Gewohnheit ein, die sie stoppt, dann malt es eine. Auf dem schwereren entscheidet es bei Sätzen über das Impfen: stimmt oder stimmt nicht. Antworte auf Fragen zum Impfen sachlich und verweise bei Sorgen der Eltern an die Kinderärztin."
      }
    },
    "K:bug-bites-and-head-lice": {
      "title": "Zecken, Mücken und Läuse",
      "objective": "Die Kinder wissen: Mücken und Zecken können stechen; nach einem Stich sagen sie es einem Erwachsenen und kratzen nicht. Läuse leben in den Haaren, deshalb teilen wir Kamm, Bürste und Mütze nicht.",
      "routine": "Schaut euch mit der Becherlupe eine Ameise oder Mücke an, die ihr draußen gefunden habt (danach freilassen), und vergleicht mit großen Bildern von Mücke und Zecke. Nach dem Spielen im hohen Gras sucht ihr euch gegenseitig nach Zecken ab: Arme, Beine, Nacken. Findet ihr eine, sagt ihr es einem Erwachsenen und fasst sie nicht an.",
      "note": {
        "mistake": "Die Kinder halten Läuse für etwas, das nur schmutzige Kinder haben, und lachen über ein Kind mit Läusen. Manche denken, man darf eine Zecke selbst herausziehen. Beim Einkreisen wählen sie die Biene als Stechtier, auch wenn nach Mücken gefragt ist.",
        "words": "Lies den Kasten und jede Frage vor. Sag: „Läuse kann jeder bekommen. Das ist nicht schlimm, man wäscht sie mit einem Mittel aus.“ Und: „Eine Zecke entfernt ein Erwachsener. Du sagst Bescheid.“ Frag: „Was teilst du nicht mit anderen?“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei drei Fragen das richtige Bild ein. Auf dem Blatt für alle sind es zwei Fragen und drei Karten, bei denen es ein lachendes oder trauriges Gesicht einkreist. Auf dem schwereren beurteilt es vier Karten und schreibt die Zahlen zu den Schritten in die Kästchen. Mehr Wissen steht auf der Seite für die Erwachsenen. Informiere bei Läusen die Eltern nach den Regeln eurer Kita."
      }
    },
    "K:foods-that-help-me-grow": {
      "title": "Essen, das mir beim Wachsen hilft",
      "objective": "Die Kinder kennen drei Gruppen von Essen, die beim Wachsen helfen: Obst und Gemüse; Milch und Milchprodukte (Milch, Käse, Joghurt); Fisch, Fleisch und Eier. Sie finden Beispiele und stellen einen Teller zum Großwerden zusammen.",
      "routine": "Einkaufsspiel mit echtem oder Spielzeug-Essen: Drei Körbe stehen bereit, einer für Obst und Gemüse, einer für Milch und Milchprodukte, einer für Fisch, Fleisch und Eier. Die Kinder sortieren und benennen. Dann bereitet ihr einen Gemüseteller mit Gurke, Möhre und Käsewürfeln zu und esst ihn zusammen (Hände waschen, auf Allergien achten).",
      "note": {
        "mistake": "Die Kinder halten Käse nicht für ein Milchprodukt, weil er nicht flüssig ist. Eier legen sie zur Milch, weil beides vom Bauernhof kommt. Manche Kinder essen kein Fleisch; das ist in Ordnung.",
        "words": "Lies den Kasten und jede Frage vor. Frag: „Woraus wird Käse gemacht? Aus Milch!“ Sag: „Obst und Gemüse, Milch und Käse, Fisch, Fleisch oder Eier helfen dem Körper beim Wachsen. Brot, Nudeln und Kartoffeln geben uns Kraft zum Spielen.“ Bei Kindern, die kein Fleisch essen: „Es gibt viele Wege, groß und stark zu werden.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei drei Fragen das richtige Essen ein. Auf dem Blatt für alle sind es fünf Fragen. Auf dem schwereren sind es vier Fragen, dann malt es seinen Teller zum Großwerden: Obst oder Gemüse, etwas aus Milch und etwas aus der dritten Gruppe. Sprich wertschätzend über das Essen der Familien."
      }
    },
    "K:water-and-just-right-portions": {
      "title": "Wasser trinken und satt werden",
      "objective": "Die Kinder erfahren, dass der Körper zum größten Teil aus Wasser besteht und dass wir jeden Tag Wasser trinken, vor allem wenn es heiß ist oder wir toben; sie wählen eine passende Portion, nicht zu viel und nicht zu wenig.",
      "routine": "Nach dem Toben im Garten trinkt jeder ein Glas Wasser: Wie fühlt sich der Körper an? Dann füllt ihr gemeinsam eine Wasserflasche für den Tag und markiert mit Klebeband, wie viel getrunken ist. Beim Frühstück legen die Kinder mit Spielzeug-Essen drei Teller: zu wenig, zu viel, genau richtig.",
      "note": {
        "mistake": "Die Kinder wählen bei Keksen und Süßigkeiten die größte Portion, weil sie gern mehr möchten. Dass beim Spielen Wasser verloren geht, ist für sie neu. Manche halten Saft für dasselbe wie Wasser.",
        "words": "Lies den Kasten und jede Frage vor. Frag: „Wie viel passt in deinen Bauch, ohne dass er wehtut?“ Sag: „Eine Portion ist so viel, wie du auf einmal isst.“ Beim Wasser: „Wann hast du heute schon getrunken? Wann brauchst du mehr?“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei drei Fragen das richtige Bild ein (eine Portion Kekse, eine Nascherei, Wasser). Auf dem Blatt für alle sind es zwei Fragen und drei Karten mit lachendem oder traurigem Gesicht. Auf dem schwereren beurteilt es vier Karten und malt. Die Lösungen stehen auf der Seite für die Erwachsenen. Sprich ohne Druck über Essen; kein Kind muss aufessen."
      }
    },
    "K:shared-meal": {
      "title": "Wir essen gemeinsam: Tisch decken und Brote schmieren",
      "objective": "Die Kinder decken den Tisch (Gabel links, Messer rechts, Teller in der Mitte, Becher oben rechts) und schmieren sich ein Brot in der richtigen Reihenfolge: Hände waschen, Brot auf den Teller, Butter darauf, Käse darauf.",
      "routine": "Macht ein gemeinsames Frühstück: Jedes Kind hat ein Platzdeckchen mit aufgemalten Umrissen und deckt seinen Platz. Nach dem Händewaschen schmieren sich die Kinder ein Brot mit einem stumpfen Buttermesser. Sprecht dabei jeden Schritt: „Zuerst …, dann …“. Nach dem Essen räumt jeder seinen Platz ab.",
      "note": {
        "mistake": "Die Kinder legen Gabel und Messer vertauscht oder den Becher in die Mitte. Beim Nummerieren vergessen sie das Händewaschen oder stellen den Käse vor die Butter. Linkshänder sind bei links und rechts unsicher.",
        "words": "Sag: „Die Gabel liegt links, das Messer rechts. Der Becher steht oben rechts.“ Zeig die Seiten am Kind: „Das ist deine linke Hand.“ Frag: „Was machst du zuerst, bevor du das Brot anfasst?“",
        "watch": "Auf dem leichteren Blatt schreibt das Kind 1 bis 3 zu drei Schritten und kreuzt an, wohin Messer und Becher gehören. Auf dem Blatt für alle sind es vier Schritte (dazu Hände waschen) und vier Dinge auf dem Platzdeckchen. Auf dem schwereren malt es dazu sein Frühstücksbrot. Die Lösungen stehen auf der Seite für die Erwachsenen. Hängt das Blatt beim Frühstückstisch auf."
      }
    },
    "1:habit-to-grow": {
      "title": "Welche gute Gewohnheit nehme ich mir vor?",
      "objective": "Die Kinder schauen, welche guten Gewohnheiten sie gestern geschafft haben (Hände waschen, Wasser trinken, zweimal Zähne putzen, viel bewegen, rechtzeitig ins Bett gehen), und wählen eine, die sie öfter machen wollen.",
      "routine": "Morgenkreis mit Gewohnheiten-Karten: Du legst Bilder in die Mitte (Zahnbürste, Wasserglas, Seife, Ball, Bett). Jedes Kind legt einen Muggelstein auf alles, was es gestern gemacht hat. Dann wählt jedes Kind eine Gewohnheit für diese Woche und sagt sie laut. Am Freitag erzählen alle, wie es geklappt hat.",
      "note": {
        "mistake": "Die Kinder malen alle Sonnen aus, weil sie keinen Fehler machen wollen. Bei „gestern“ erinnern sie sich nicht genau. Sie wählen eine Gewohnheit, die sie schon jeden Tag machen.",
        "words": "Sag: „Es ist nicht schlimm, wenn du etwas nicht gemacht hast. Wir schauen nur.“ Frag: „Was möchtest du öfter machen? Wer kann dir dabei helfen?“ Beim Satz: „Jeden Tag will ich …“",
        "watch": "Auf dem leichteren Blatt stehen drei Gewohnheiten, auf dem Blatt für alle fünf. Auf dem schwereren sind es fünf, dann sagt das Kind den Satz „Jeden Tag will ich …“ zu Ende, und ein Erwachsener schreibt ihn auf. Die Sätze liest du vor. Gib das Blatt mit nach Hause, damit die Familie mitmacht; achte ohne Bewertung auf Kinder, deren Alltag zu Hause schwer ist."
      }
    },
    "K:trusted-adults": {
      "title": "Meine Vertrauenspersonen",
      "objective": "Die Kinder nennen Erwachsene, die ihnen helfen können (die Familie, die Erzieherin, die Ärztin, die Feuerwehr, die Polizei), und lernen die Regel: Frag immer zuerst deine Eltern, bevor du mit jemandem mitgehst.",
      "routine": "Jedes Kind malt oder bringt ein Foto von einem Erwachsenen mit, dem es vertraut, und erzählt: „Das ist meine Tante. Sie hilft mir, wenn …“ Dann übt ihr mit der Handpuppe: Ein Fremder will die Puppe mitnehmen. Die Kinder rufen: „Erst Mama oder Papa fragen!“ Sprecht darüber, wo man in der Stadt Hilfe findet.",
      "note": {
        "mistake": "Die Kinder kreisen auch Kinder ein (ein Mädchen, ein Baby), weil sie freundlich aussehen. Manche denken, jeder freundliche Erwachsene ist eine Vertrauensperson. Die Regel vom Fragen halten sie nicht für Bekannte.",
        "words": "Frag: „Ist das ein Erwachsener? Kann er dir helfen, wenn du Hilfe brauchst?“ Lies den Satz unten vor und sprecht ihn gemeinsam: „Frag immer zuerst deine Eltern, bevor du mit jemandem mitgehst.“ Sag: „Das gilt auch, wenn du die Person kennst.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind unter sechs Bildern die Erwachsenen ein, die helfen können. Auf dem Blatt für alle sind es acht Bilder, und das Kind malt seine eigene Vertrauensperson. Auf dem schwereren malt es dazu, wo es diese Person findet. Unter den Bildern sind auch Kinder; sie werden nicht eingekreist. Sprich behutsam, ohne Angst zu machen."
      }
    },
    "K:what-makes-a-grown-up-trusted": {
      "title": "Woran erkenne ich eine Vertrauensperson?",
      "objective": "Die Kinder erfahren, was ein Erwachsener tut, dem sie vertrauen können (passt auf sie auf, hilft, wenn sie sich wehgetan haben oder traurig sind, sagt die Wahrheit, fragt die Familie), und was er nicht tut (beschimpfen, Geheimnisse verlangen, die Sorgen machen).",
      "routine": "Sprecht im Sitzkreis über gute und schlechte Geheimnisse: Ein gutes Geheimnis ist eine Überraschung, die bald alle erfahren (ein Geschenk für Oma). Ein schlechtes Geheimnis macht Bauchweh. Die Kinder zeigen mit Daumen hoch oder runter. Dann malt jedes Kind seine Vertrauensperson und hängt das Bild an eine Wand „Diese Menschen helfen mir“.",
      "note": {
        "mistake": "Die Kinder denken, ein Erwachsener, den sie kennen, macht immer alles richtig. Bei „Will, dass du ein Geheimnis behältst“ sind sie unsicher, weil Geheimnisse spannend sind. Manche kreisen bei „Beschimpft dich“ das lachende Gesicht ein, weil sie die Zeile nicht zu Ende hören.",
        "words": "Lies jede Zeile langsam vor und frag: „Macht ein Erwachsener, dem du vertraust, so etwas?“ Sag: „Ein Geheimnis, das dir Sorgen macht, darfst du immer erzählen. Das ist kein Petzen.“ Und: „Du kannst es mir oder einem anderen Erwachsenen sagen.“",
        "watch": "Auf dem leichteren Blatt sind es vier Zeilen, auf dem Blatt für alle sechs, auf dem schwereren sechs und ein Kasten mit der besten Antwort („Ich sage es einem Erwachsenen, dem ich vertraue“). Auf jeder Stufe malt das Kind einen Erwachsenen, dem es vertraut. Erzählt dir ein Kind etwas, das dich beunruhigt, hör ruhig zu, frag nicht aus und handle nach dem Schutzkonzept eurer Kita."
      }
    },
    "K:sharp-and-dangerous-things": {
      "title": "Das kann wehtun: liegen lassen und Bescheid sagen",
      "objective": "Die Kinder erkennen Dinge, die wehtun können (Messer, Säge, Schere, Schraubenzieher, Nagel, Kerzenflamme, heißes Bügeleisen), sagen, wie sie wehtun (schneiden, stechen, verbrennen, schlagen), und wissen: liegen lassen und einem Erwachsenen Bescheid sagen.",
      "routine": "Zeig aus sicherem Abstand, in deinen eigenen Händen, ein Messer, eine Kinderschere und einen Schraubenzieher. Die Kinder sagen, wie das Ding wehtun kann. Dann übt ihr, eine Kinderschere richtig zu tragen: geschlossen, die Spitze nach unten. Spielt: Auf dem Boden liegt ein Bild von einem Messer. Was machst du? Liegen lassen und Bescheid sagen.",
      "note": {
        "mistake": "Die Kinder halten die Schere für sicher, weil sie sie jeden Tag benutzen. Den Hammer verbinden sie mit „schneiden“. Beim Heben der Scherben denken sie, mit Vorsicht geht es.",
        "words": "Lies jede Karte vor und frag: „Kann es dir wehtun? Wie?“ Sag: „Scharfe Dinge schneiden, spitze Dinge stechen, heiße Dinge verbrennen.“ Übt den Satz: „Da liegt ein Messer. Kannst du bitte kommen?“",
        "watch": "Auf dem leichteren Blatt entscheidet das Kind bei sechs Bildern: kann wehtun oder sicher. Auf dem Blatt für alle kreist es bei sechs Dingen ein, wie sie wehtun können (stechen, schneiden, verbrennen, schlagen). Auf dem schwereren beurteilt es sechs Sätze mit Gesichtern und malt etwas, das nur ein Erwachsener benutzt. Die Lösungen stehen auf der Seite für die Erwachsenen."
      }
    },
    "K:keep-away-from-harmful-things": {
      "title": "Finger weg: Das schadet dem Körper",
      "objective": "Die Kinder erfahren, dass Rauch von Zigaretten und E-Zigaretten Lunge und Herz schadet, dass Alkohol ein Kind sehr krank machen kann und dass Medizin nur von einem vertrauten Erwachsenen kommt; gefundene Tabletten fassen sie nicht an.",
      "routine": "Sprecht im Kreis über Medizin: Ein Erwachsener zeigt eine leere Tablettenschachtel und eine Packung Bonbons. Sie sehen ähnlich aus. Wer darf dir Medizin geben? Dann spielt ihr: Ein Kind findet etwas auf dem Spielplatz (ein Bild von Tabletten). Alle üben: nicht anfassen, weggehen, einem Erwachsenen Bescheid sagen.",
      "note": {
        "mistake": "Die Kinder verwechseln Tabletten mit Süßigkeiten. Manche sagen, ihr Papa raucht, und sind verunsichert. Beim Einkreisen wählen sie Saft statt Wasser, weil er süß ist.",
        "words": "Lies den Kasten und jede Karte vor. Sag: „Medizin bekommst du nur von deiner Familie, der Erzieherin oder der Ärztin.“ Wenn ein Kind von Rauchern zu Hause erzählt: „Erwachsene entscheiden selbst. Wir sprechen hier darüber, was für Kinderkörper gut ist.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei zwei Fragen das richtige Bild ein (Wasser, die Ärztin) und beurteilt zwei Karten mit Gesichtern. Auf dem Blatt für alle sind es zwei Fragen und drei Karten. Auf dem schwereren beurteilt es vier Karten und schreibt die Zahlen zu den Schritten, wenn es etwas findet. Sprich ohne Schuld über Familien; das Thema ist für manche Kinder heikel."
      }
    },
    "K:food-allergies-keep-friends-safe": {
      "title": "Allergien: Wir passen aufeinander auf",
      "objective": "Die Kinder erfahren, dass manche Kinder eine Allergie haben und ein Essen wie Erdnüsse, Eier, Milch, Weizen oder Fisch sie sehr krank machen kann; sie teilen und tauschen kein Essen ohne zu fragen und spielen mit allen Kindern.",
      "routine": "Spielt im Kreis mit Spielzeug-Essen: Die Handpuppe hat eine Allergie gegen Milch. Die Kinder helfen ihr, ein Frühstück zu packen, ohne Milch, Käse oder Joghurt. Dann übt ihr: „Darf ich dir etwas abgeben?“ – „Ich frage zuerst eine Erzieherin.“ Gibt es in eurer Gruppe ein Kind mit Allergie, besprecht mit den Eltern, was ihr erzählt.",
      "note": {
        "mistake": "Die Kinder denken, eine Allergie ist ansteckend, oder ein Kind mit Allergie ist krank und darf nicht mitspielen. Sie kreisen das Lieblingsessen ein statt das, was das Kind nicht essen darf. Käse als Milch erkennen nicht alle.",
        "words": "Lies den Kasten und jede Frage vor. Frag: „Leo hat eine Allergie gegen Milch. Was ist aus Milch gemacht?“ Sag: „Eine Allergie steckt nicht an. Das Kind kann mit dir spielen, nur nicht alles essen.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei drei Fragen das Essen ein, das ein Kind nicht essen darf (Erdnüsse, Brot bei Weizen, Käse bei Milch). Auf dem Blatt für alle sind es zwei Fragen und drei Karten mit Gesichtern. Auf dem schwereren beurteilt es vier Karten und malt. Die Lösungen stehen auf der Seite für die Erwachsenen. Halte dich an die Absprachen eurer Kita zu Allergien."
      }
    },
    "K:bullying-say-stop-help-tell": {
      "title": "Stopp sagen, helfen, Bescheid sagen",
      "objective": "Die Kinder unterscheiden ein Versehen von Ärgern, das immer wieder und mit Absicht passiert, und wissen, was sie tun: Stopp sagen, weggehen, einem vertrauten Erwachsenen Bescheid sagen; wenn sie es sehen: nicht mitmachen und zum Kind halten.",
      "routine": "Lies ein Bilderbuch über ein Kind, das immer wieder geärgert wird, oder spiel die Szene mit Handpuppen. Hält die Puppe an, fragst du: „Wie fühlt sich das Kind? Was kann es tun? Was können die anderen tun?“ Übt das Stopp-Sagen: aufrecht stehen, Hand nach vorn, laut „Stopp!“, dann weggehen.",
      "note": {
        "mistake": "Die Kinder halten jedes Missgeschick (ein Kind rempelt aus Versehen) für Ärgern. Andere denken, Bescheid sagen ist Petzen. Wer zusieht, glaubt, er kann nichts tun.",
        "words": "Sag: „Wenn jemand immer wieder und mit Absicht gemein ist, ist das nie in Ordnung.“ Und: „Hilfe holen ist kein Petzen. Petzen will jemandem schaden, Hilfe holen will jemanden schützen.“ Frag: „Was kannst du tun, wenn du es siehst?“",
        "watch": "Auf dem leichteren Blatt hört das Kind vier Sätze und kreist ein Gesicht ein: hilft es oder tut es weh. Auf dem Blatt für alle schreibt es 1, 2 und 3 zu den Schritten (Stopp sagen, weggehen, Bescheid sagen) und beurteilt drei Karten. Auf dem schwereren ordnet es, beurteilt und malt einen vertrauten Erwachsenen. Nimm jedes Erzählen eines Kindes ernst und handle sofort."
      }
    },
    "K:emergency-112": {
      "title": "Hilfe holen: der Notruf 112",
      "objective": "Die Kinder unterscheiden einen Notfall (es brennt, dicker Rauch, ein Mensch liegt am Boden und bewegt sich nicht) von etwas, das kein Notfall ist (ein kleiner Kratzer, Nasenbluten, ein Streit), kennen die Nummer 112 und üben den Anruf mit einem Spieltelefon.",
      "routine": "Ladet die Feuerwehr ein oder besucht die Feuerwache. Danach übt ihr mit einem Spieltelefon: 1, 1, 2 drücken, dann sagen: „Wo bin ich? Was ist passiert? Wie heiße ich?“ Dann nicht auflegen, sondern zuhören und die Fragen beantworten. Regel: Die 112 nie zum Spaß wählen, nur am Spieltelefon üben. Immer zuerst einem Erwachsenen Bescheid sagen; ist keiner da, ruft das Kind selbst an.",
      "note": {
        "mistake": "Die Kinder halten jedes Blut oder jeden Streit für einen Notfall. Manche wollen die 112 ausprobieren. Die Zahlen drücken sie in falscher Reihenfolge, oder sie sagen nicht, wo sie sind.",
        "words": "Lies jede Karte vor und frag: „Ist das ein Notfall? Brauchen wir die Feuerwehr oder den Rettungswagen?“ Sag: „Ein Pflaster hilft beim Kratzer. Die 112 ist für große Gefahr.“ Übt mit dem Spieltelefon: „Wo bist du? Sag deine Adresse.“",
        "watch": "Auf dem leichteren Blatt entscheidet das Kind bei drei Karten (Notfall oder kein Notfall) und malt die Tasten für die 112 rot an. Auf dem Blatt für alle sind es fünf Karten, dann kreuzt es die Notrufnummer an. Auf dem schwereren sind es vier Karten, dann spielt es den Anruf mit dem Spieltelefon. Sicherheit und Lösungen stehen auf der Seite für die Erwachsenen."
      }
    },
    "K:animal-groups-homes": {
      "title": "Haustiere, Bauernhoftiere, Wildtiere und wo sie wohnen",
      "objective": "Die Kinder sortieren Tiere in Haustiere, Bauernhoftiere und Wildtiere und verbinden Tiere mit ihrem Zuhause (Vogel und Nest, Kaninchen und Bau, Biber und Biberburg, Biene und Bienenstock, Spinne und Netz, Ameise und Ameisenhaufen).",
      "routine": "Baut mit Spieltieren drei Welten: eine Wohnung mit Teppich (Haustiere), einen Bauernhof aus Bauklötzen mit Stall, einen Wald und eine Savanne aus Tüchern (Wildtiere). Die Kinder setzen jedes Tier dorthin, wo es lebt, und sagen: „Die Ziege lebt auf dem Bauernhof.“ Dann sucht ihr im Garten ein Spinnennetz oder einen Ameisenhaufen und schaut nur.",
      "note": {
        "mistake": "Die Kinder legen die Ziege oder das Pferd zu den Wildtieren, weil sie draußen leben. Rennmaus und Hamster kennen sie nicht. Bei den Wohnungen verwechseln sie Nest und Bienenstock.",
        "words": "Frag: „Wo lebt das Tier? Bei Menschen in der Wohnung, auf dem Bauernhof oder frei in der Natur?“ Sag: „Wildtiere sorgen selbst für sich.“ Bei den Wohnungen: „Wo schläft das Tier? Wo bekommt es seine Jungen?“",
        "watch": "Bei „Haustiere und Wildtiere“ und „Bauernhof- und Wildtiere“ verbindet das Kind auf dem leichteren Blatt vier Tiere, auf dem Blatt für alle sechs und auf dem schwereren acht mit der Gruppe. Bei „Tierwohnungen“ verbindet es auf jeder Stufe sechs Tiere mit ihrem Zuhause. Achte darauf, wer begründen kann, warum ein Tier zu einer Gruppe gehört."
      }
    },
    "K:animal-food": {
      "title": "Was fressen die Tiere?",
      "objective": "Die Kinder beobachten Tiere beim Fressen und finden heraus, dass jedes Tier Futter braucht: Manche fressen Pflanzen (Kuh, Kaninchen), manche andere Tiere (Löwe, Frosch), manche beides (Rotkehlchen).",
      "routine": "Hängt ein Vogelhaus oder einen Meisenknödel vor das Fenster und beobachtet eine Woche lang, wer kommt und was er frisst; malt es auf. Habt ihr ein Gruppentier, füttert ihr es gemeinsam. Dann spielt ihr „Wer frisst was?“ mit Bildkarten: Das Kind mit dem Kaninchen sucht sich die Möhre.",
      "note": {
        "mistake": "Die Kinder denken, alle Tiere fressen das, was sie selbst essen. Dass der Frosch Insekten frisst, ekelt manche. Beim Rotkehlchen kreisen sie nur eins ein, obwohl es Beeren und Raupen frisst.",
        "words": "Frag bei jedem Tier: „Was frisst es? Pflanzen, andere Tiere oder beides?“ Sag: „Manche Tiere fressen Pflanzen und Tiere. Dann kreist du beides ein.“ Nach der Beobachtung: „Was hast du am Futterhaus gesehen?“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei vier Tieren ein Futter ein (von drei). Auf dem Blatt für alle frisst manches Tier zwei Dinge, und das Kind kreist jedes Futter ein. Auf dem schwereren malt es dazu, was die Vögel am Futterhaus (oder euer Gruppentier) gefressen haben. Achte darauf, wer zwischen Pflanzenfressern und Fleischfressern unterscheidet."
      }
    },
    "K:animal-home": {
      "title": "Ein Zuhause für den Frosch",
      "objective": "Die Kinder bauen ein Modell eines Ortes, an dem ein Frosch leben kann, mit Futter, Wasser und einem Versteck, und erklären, warum ein Frosch dort leben könnte.",
      "routine": "Besucht einen Teich und beobachtet Frösche oder Kaulquappen vom Ufer aus. Am Wasser bleiben alle mit Abstand zum Ufer und in Sichtweite eines Erwachsenen; nah ans Wasser geht ein Kind nur an der Hand. Frösche und Laich sind geschützt, wir fassen sie nicht an und nehmen nichts mit. Zurück in der Kita baut ihr in einer Kiste ein Froschzuhause: ein Spiegel oder blaues Papier als Teich, Steine als Versteck, Gras, Moos und Spielzeuginsekten als Futter.",
      "note": {
        "mistake": "Die Kinder kleben alles ein, was ihnen gefällt (das Nest, den Honig), statt zu überlegen, was ein Frosch braucht. Sie vergessen das Versteck. Manche wollen einen echten Frosch mitnehmen.",
        "words": "Frag: „Was braucht der Frosch zum Leben? Wo findet er Wasser, wo Futter, wo kann er sich verstecken?“ Sag: „Ein Nest ist für Vögel. Was macht der Frosch damit?“ Erkläre: „Wir lassen echte Frösche, wo sie sind. Unser Froschzuhause ist ein Modell.“",
        "watch": "Auf dem leichteren Blatt schneidet das Kind die Bilder aus und klebt sie in das Zuhause vom Frosch. Auf dem Blatt für alle sind auch Bilder dabei, die ein Frosch nicht braucht (etwa Honig, ein Nest); das Kind klebt nur ein, was er braucht. Auf dem schwereren malt es selbst ein Zuhause und verbindet die Wörter Futter, Wasser und Versteck mit dem Bild. Achte darauf, wer begründet."
      }
    },
    "K:what-a-model-shows": {
      "title": "Was zeigt uns ein Modell?",
      "objective": "Die Kinder erfahren, dass ein Modell zeigt, wie etwas Echtes aussieht (seine Form, seine Farbe), aber kleiner oder größer ist und nicht alles kann, was das Echte kann; Beispiele sind Globus, Spielzeugdino, Spielzeugauto, Plastikapfel.",
      "routine": "Lege Paare auf den Tisch: einen echten Apfel und einen Plastikapfel, ein Foto von einem Auto und ein Spielzeugauto, einen Globus. Die Kinder vergleichen: Was ist gleich? Was ist anders? Was kann das Echte, was das Modell nicht kann? Probiert es aus: Den echten Apfel kann man essen, den aus Plastik nicht.",
      "note": {
        "mistake": "Die Kinder glauben, das Modell kann alles, was das Echte kann (das Spielzeugflugzeug trägt Menschen). Beim Globus wählen sie „Er hat echtes Wasser“, weil er blau ist. Die Wörter der Antworten können sie nicht lesen.",
        "words": "Lies jede Frage und die drei Antworten vor. Frag: „Ist das am Modell auch so? Kann es das wirklich?“ Sag: „Ein Modell zeigt uns etwas, das zu groß, zu klein oder zu weit weg ist.“",
        "watch": "Auf dem leichteren Blatt hört das Kind drei Fragen zu Modellen (Globus, Spielzeugdino und ein drittes) und kreist die beste Antwort ein. Auf dem Blatt für alle sind es vier Fragen, darunter „Was kannst du damit NICHT machen?“. Auf dem schwereren sind es drei Fragen, dann malt das Kind ein Modell und erzählt davon. Die Lösungen stehen auf der Seite für die Erwachsenen. Euer Froschzuhause ist auch ein Modell."
      }
    },
    "K:animals-change-land": {
      "title": "Tiere verändern ihre Umgebung",
      "objective": "Die Kinder suchen Spuren, wie Tiere ihre Umgebung verändern, um zu bekommen, was sie brauchen (ein Ameisenhaufen, ein Nest, ein Loch im Boden, eine Biberburg), und sagen, welches Tier was verändert hat.",
      "routine": "Spurensuche im Garten oder Park: Wo hat ein Tier etwas verändert? Ein Maulwurfshügel, ein Nest im Baum, ein Ameisenhaufen, angefressene Blätter, Löcher im Boden. Fotografiert jede Spur. Zurück in der Kita baut ihr in der Sandkiste nach, wie ein Kaninchen einen Bau gräbt oder ein Biber Äste zu einer Burg stapelt.",
      "note": {
        "mistake": "Die Kinder verbinden den Ort mit einem Tier, das dort lebt, aber nichts verändert hat. Biber kennen viele nur aus Büchern. Sie sehen nur das Nachher-Bild und vergleichen nicht mit dem Vorher.",
        "words": "Sag: „Schau das Bild vorher an und das Bild nachher. Was ist anders?“ Frag: „Welches Tier hat das gemacht? Warum?“ Erkläre: „Der Biber baut aus Ästen eine Burg im Wasser. Dort ist er sicher.“",
        "watch": "Auf dem leichteren Blatt verbindet das Kind drei Orte mit dem Tier (Biber, Rotkehlchen, Ameise), auf dem Blatt für alle vier (dazu das Kaninchen). Auf dem schwereren malt es dazu, was ein Tier in eurem Garten verändert hat, und das Tier. Achte darauf, ob das Kind vorher und nachher vergleicht."
      }
    },
    "K:caring-for-animals": {
      "title": "Tiere achtsam beobachten und versorgen",
      "objective": "Die Kinder lernen, wie sie gut mit Tieren umgehen: kleine Tiere vorsichtig anschauen und zurücksetzen, Vögel aus der Ferne beobachten, einem Haustier frisches Wasser und Futter geben, eine Katze nur streicheln, wenn sie kommt.",
      "routine": "Geht mit Becherlupen in den Garten und sucht kleine Tiere (Asseln, Schnecken, Regenwürmer). Jedes Tier wird kurz angeschaut und genau dort zurückgesetzt, wo ihr es gefunden habt, der Regenwurm auf feuchte Erde. Habt ihr ein Gruppentier, macht einen Versorgungsplan: Wer gibt heute Wasser und Heu? Nach dem Anfassen Hände waschen.",
      "note": {
        "mistake": "Die Kinder wollen die Schnecke mitnehmen oder den Spatz fangen, weil sie ihn lieb haben. Dass ein Tier zappelt, weil es Angst hat, merken sie nicht. Einen Regenwurm legen sie auf den warmen Weg, damit er Sonne hat.",
        "words": "Frag bei jedem Satz: „Wie fühlt sich das Tier dabei?“ Sag: „Kleine Tiere sind schnell verletzt. Wir schauen vorsichtig und setzen sie zurück.“ Beim Gruppentier: „Was braucht es jeden Tag?“",
        "watch": "Auf dem leichteren Blatt wählt das Kind bei drei Tieren zwischen zwei Sätzen den guten. Auf dem Blatt für alle sind es drei Sätze, nur einer stimmt. Auf dem schwereren sind es drei Sätze bei mehreren Tieren, dann malt es, wie eure Gruppe ein Tier oder eine Pflanze versorgt. Lösungen und Sicherheit stehen auf der Seite für die Erwachsenen."
      }
    },
    "K:kita-garden": {
      "title": "Säen, gießen, ernten im Kita-Beet",
      "objective": "Die Kinder säen Radieschen oder Sonnenblumen in der richtigen Reihenfolge (ein Loch machen, den Samen hineinlegen, mit Erde zudecken, gießen), wissen, dass der Samen Wasser und Erde braucht, und gießen jeden Tag.",
      "routine": "Legt ein Beet im Garten an oder füllt Blumenkästen mit Erde. Jedes Kind macht mit dem Finger ein Loch, legt einen Radieschen- oder Sonnenblumensamen hinein, deckt ihn zu und gießt vorsichtig. Steckt ein Namensschild dazu. Samen nicht in den Mund nehmen; nach der Gartenarbeit Hände waschen. Ein Gießplan an der Tür zeigt, wer heute gießt.",
      "note": {
        "mistake": "Die Kinder gießen zu viel, bis alles schwimmt, oder vergessen es tagelang. Beim Nummerieren stellen sie das Gießen an den Anfang. Manche graben nach zwei Tagen nach, ob schon etwas wächst.",
        "words": "Frag: „Was machst du zuerst? Und dann?“ Sag: „Der Samen braucht Erde und Wasser, dann wächst er. Die Erde soll feucht sein, nicht nass.“ Beim Warten: „Radieschen keimen nach ein paar Tagen. Wir schauen jeden Tag, ohne zu graben.“",
        "watch": "Auf dem leichteren Blatt schreibt das Kind 1 bis 3 zu drei Schritten und kreuzt an, was der Samen braucht (Wasser, Erde). Auf dem Blatt für alle sind es vier Schritte (dazu gießen); das Kind kreuzt an, was ihr sät, und zwei Wochen lang jeden Tag, an dem es gegossen hat. Auf dem schwereren malt es die Pflanze nach zwei Wochen. Wissen zum Keimen steht auf der Seite für die Erwachsenen."
      }
    },
    "K:predict-and-observe": {
      "title": "Mein Bohnen-Tagebuch: Ich vermute, ich sehe",
      "objective": "Die Kinder vermuten, was mit einer Bohne in Erde passiert, beobachten sie an Tag 1, 5 und 10, malen, was sie sehen, und sagen, was sie jetzt wissen; auf dem schwereren Blatt vergleichen sie eine Bohne mit und eine ohne Wasser.",
      "routine": "Legt mit den Kindern eine trockene Bohne in einen durchsichtigen Becher mit Erde, dicht an die Becherwand, damit sie die Wurzel sehen. Gießt sie und stellt den Becher in die Sonne. Vorher fragt ihr: „Was glaubst du, passiert?“ Jeder legt einen Muggelstein zu „wächst“ oder „wächst nicht“. Sicherheit: Rohe Bohnen nicht essen, sie sind giftig; nach dem Pflanzen Hände waschen.",
      "note": {
        "mistake": "Die Kinder malen, was sie erwarten, statt was sie sehen (an Tag 1 schon eine Pflanze). Sie ändern die Vermutung, wenn sie das Ergebnis kennen. Beim Vergleich zweier Bohnen gießen sie aus Mitleid auch Bohne B.",
        "words": "Sag: „Ich vermute heißt: Ich denke, dass … Das darf falsch sein.“ Bei jedem Beobachten: „Schau genau. Was ist neu seit dem letzten Mal?“ Am Ende: „Was weißt du jetzt? Woher weißt du das?“",
        "watch": "Auf dem leichteren Blatt kreist das Kind seine Vermutung ein, malt die Bohne an einem Tag und erzählt, was es herausgefunden hat. Auf dem Blatt für alle malt es die Bohne an Tag 1, Tag 5 und Tag 10. Auf dem schwereren vergleicht es zwei Bohnen: A bekommt Wasser, B nicht; es malt beide und erzählt, warum. Ein Erwachsener schreibt die Sätze auf. Die Anleitung steht auf der Seite für die Erwachsenen."
      }
    },
    "K:garden-minibeasts": {
      "title": "Kleine Tiere im Garten: Regenwurm, Schnecke, Käfer",
      "objective": "Die Kinder suchen kleine Tiere im Garten, schauen sie mit der Becherlupe an und zählen ihre Beine: Regenwurm und Schnecke haben keine, Käfer und Ameise sechs, die Spinne acht.",
      "routine": "Forschertour mit Becherlupen: Unter Steinen, im Laub und am Beetrand sucht ihr Regenwürmer, Schnecken, Asseln, Käfer und Ameisen. Jedes Tier kommt nur kurz in die Becherlupe; die Kinder zählen die Beine und setzen es dorthin zurück, wo sie es gefunden haben. Hebt Steine vorsichtig an und legt sie zurück. Nach dem Suchen Hände waschen.",
      "note": {
        "mistake": "Die Kinder zählen die Fühler als Beine oder zählen nur eine Seite. Die Spinne halten sie für ein Insekt mit sechs Beinen. Dass Schnecke und Regenwurm sich ohne Beine bewegen, verwundert sie.",
        "words": "Sag: „Zähl die Beine auf einer Seite und dann auf der anderen.“ Frag: „Wie bewegt sich die Schnecke ohne Beine?“ Erkläre: „Käfer, Ameisen und Bienen haben sechs Beine. Die Spinne hat acht, sie ist kein Insekt. Die Assel hat vierzehn Beine, sie ist auch kein Insekt.“",
        "watch": "Auf dem leichteren Blatt kreuzt das Kind bei vier Tieren an: Beine oder keine Beine, und welche Tiere ihr gefunden habt. Auf dem Blatt für alle zählt es genau: keine Beine, sechs oder acht. Auf dem schwereren malt es dazu das Tier, das es am längsten beobachtet hat. Wissen zu den Tieren steht auf der Seite für die Erwachsenen. Achte auf behutsamen Umgang mit den Tieren."
      }
    },
    "K:living-nonliving": {
      "title": "Lebendig oder nicht lebendig?",
      "objective": "Die Kinder beobachten Lebendiges und nicht Lebendiges (eine Pflanze, einen Regenwurm, einen Stein, einen Becher Wasser, ein Spielzeug), fragen „Wächst es? Braucht es Futter oder Wasser?“ und sortieren Bilder.",
      "routine": "Legt auf einen Tisch eine Topfpflanze, eine Bohne, einen Stein, einen Becher Wasser, ein Spielzeugauto und, wenn ihr habt, ein Gruppentier im Terrarium. Bei jedem Ding fragt ihr: „Wächst es? Braucht es Futter oder Wasser? Kann es Junge bekommen?“ Legt die Dinge auf zwei Tücher: lebendig und nicht lebendig.",
      "note": {
        "mistake": "Die Kinder halten alles, was sich bewegt, für lebendig (das Auto, die Uhr, die Schneeflocke) und Pflanzen für nicht lebendig, weil sie sich nicht bewegen. Den Samen halten sie für tot.",
        "words": "Frag nicht „Bewegt es sich?“, sondern: „Wächst es? Braucht es Wasser und Futter?“ Sag: „Pflanzen leben auch. Sie wachsen und brauchen Wasser.“ Bei der Uhr: „Sie bewegt sich, aber sie wächst nicht und frisst nicht.“",
        "watch": "Das leichtere Blatt hat vier Bilder, das Blatt für alle sechs, das schwerere acht, die das Kind mit lebendig oder nicht lebendig verbindet. Auf den schwereren Stufen sind Dinge dabei, die sich bewegen, aber nicht leben (Auto, Uhr, Schneeflocke), und Lebewesen, die stillhalten (Blume, Frosch). Achte darauf, ob das Kind mit Wachsen und Fressen begründet."
      }
    },
    "K:safe-scientists": {
      "title": "Sicher forschen",
      "objective": "Die Kinder kennen die Forscherregeln (Schutzbrille aufsetzen, nie probieren, was wir untersuchen, Handschuhe beim Graben, langsam gehen, Hände waschen, Bescheid sagen, wenn etwas kaputtgeht) und entscheiden, was sicher ist.",
      "routine": "Richtet eine Forscherecke ein und führt den Forscherausweis ein: Wer die Regeln kennt, bekommt einen. Die Kinder probieren Schutzbrillen und Handschuhe an und spielen die Regeln vor. Die Handpuppe macht Fehler (sie leckt am Stein, rennt mit der Lupe), und die Kinder rufen „Stopp!“ und zeigen, wie es sicher geht.",
      "note": {
        "mistake": "Die Kinder kreisen beim Stein im Mund das lachende Gesicht ein, weil sie nur „Stein“ hören. Sie denken, die Schutzbrille ist nur zum Verkleiden. Bei der heißen Kochplatte wissen sie es, beim Rennen in der Forscherecke nicht.",
        "words": "Lies den Kasten und jede Karte vor. Frag: „Ist das sicher? Was könnte passieren?“ Sag: „Forscher probieren nie mit dem Mund. Sie schauen, hören, riechen vorsichtig und fühlen.“ Lass das Kind die sichere Regel vormachen.",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei vier Karten ein Gesicht ein: sicher oder nicht sicher. Auf dem Blatt für alle sind es fünf Karten. Auf dem schwereren sind es vier Karten und zwei Fragen, bei denen es das richtige Bild einkreist (etwa Lupe und Waschbecken). Hängt die Forscherregeln mit Bildern in der Forscherecke auf und wiederholt sie vor jedem Versuch."
      }
    },
    "K:scientist-tools": {
      "title": "Forscherwerkzeug: Lupe, Waage, Lineal, Becher",
      "objective": "Die Kinder lernen vier Forscherwerkzeuge kennen und was sie tun: Die Lupe macht Dinge größer, die Balkenwaage zeigt, was schwerer ist, das Lineal misst, wie lang etwas ist, der Messbecher zeigt, wie viel Wasser es ist. Sie wählen das passende Werkzeug.",
      "routine": "Legt eine echte Lupe, eine Balkenwaage, ein Lineal und einen Messbecher auf den Forschertisch. An vier Stationen probieren die Kinder aus: ein Blatt durch die Lupe anschauen, einen Stein und eine Feder auf die Waage legen, einen Stift messen, Wasser in den Messbecher gießen. Regel: Mit der Lupe nie in die Sonne schauen und nichts in der Sonne brennen lassen.",
      "note": {
        "mistake": "Die Kinder verwechseln Waage und Messbecher, weil beide „wie viel“ zeigen. Beim Messen mit dem Lineal fangen sie nicht am Anfang an. Die Lupe halten sie zu nah ans Auge oder zu weit weg.",
        "words": "Nenne jedes Werkzeug mit seiner Arbeit: „Die Lupe macht klein groß. Die Waage zeigt, was schwerer ist.“ Lies jede Frage vor und frag: „Womit finden wir das heraus?“ Bei der Waage: „Welche Seite geht nach unten? Die ist schwerer.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei vier Fragen das Werkzeug ein. Auf dem Blatt für alle schaut es mit einer echten Lupe ein Blatt oder einen Käfer an und malt ihn groß, legt zwei Dinge auf die echte Waage, malt sie und beantwortet zwei Fragen. Auf dem schwereren sind es vier Fragen, dann probiert es ein Werkzeug aus, und ein Erwachsener schreibt auf, was es herausgefunden hat."
      }
    },
    "K:good-science-listeners": {
      "title": "Gute Forscher hören einander zu",
      "objective": "Die Kinder üben das Zuhören im Forschergespräch: das Kind anschauen, das spricht, warten, bis sie dran sind, nicht dazwischenreden, nachfragen: „Woher weißt du das?“ Sie sagen, was ein anderes Kind herausgefunden hat.",
      "routine": "Nach einem Versuch (etwa schwimmt oder sinkt) setzt ihr euch in den Forscherkreis. Ein Kind erzählt mit dem Forscherstein in der Hand, was es gesehen hat. Die anderen hören zu und antworten mit einem Satzanfang: „Ich habe auch gesehen …“, „Woher weißt du das?“ Dann sagt ein Kind, was das erste herausgefunden hat.",
      "note": {
        "mistake": "Die Kinder erzählen sofort ihr eigenes Ergebnis, statt zuzuhören. Beim Nacherzählen sagen sie, was sie selbst gesehen haben, nicht das andere Kind. „Woher weißt du das?“ halten sie für unhöflich.",
        "words": "Lies jede Karte vor und frag: „Hört das Kind gut zu?“ Sag: „Die Frage ‚Woher weißt du das?‘ ist eine Forscherfrage. Sie zeigt, dass du es genau wissen willst.“ Bei den Antworten: „Was hat Mia gesagt? Nicht du, Mia.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei fünf Karten ein Gesicht ein. Auf dem Blatt für alle sind es vier Karten, dann hört es, was zwei Kinder bemerkt haben, und kreist es ein. Auf dem schwereren sind es drei Karten und ein Kind, und danach spricht es mit einem anderen Kind darüber. Achte im nächsten Forscherkreis darauf, wer nachfragt."
      }
    },
    "K:push-pull": {
      "title": "Schieben oder ziehen?",
      "objective": "Die Kinder schieben und ziehen Dinge im Raum (einen Bollerwagen, ein Spielzeugauto, eine Schublade, einen Stuhl) und sortieren Bilder von Alltagsbewegungen in Schieben und Ziehen.",
      "routine": "Bewegungsbaustelle: Die Kinder schieben einen Kasten mit Bausteinen über den Boden, ziehen einen Schlitten oder Bollerwagen mit einem Seil, öffnen eine Schublade, schieben eine Tür zu. Bei jeder Bewegung sagen sie: „Ich schiebe, es geht von mir weg“ oder „Ich ziehe, es kommt zu mir“. Achtet auf freie Wege, damit niemand umgefahren wird.",
      "note": {
        "mistake": "Die Kinder verwechseln die Wörter, weil beides „bewegen“ ist. Beim Rasenmäher oder Einkaufswagen denken sie an Ziehen, weil man ihn festhält. Beim Schlitten ist es je nach Bild Ziehen oder Schieben.",
        "words": "Sag: „Schieben: Es geht von dir weg. Ziehen: Es kommt zu dir her.“ Frag bei jedem Bild: „Wo ist die Hand? Geht das Ding von ihr weg oder zu ihr hin?“ Lass das Kind die Bewegung mit dem Körper machen.",
        "watch": "Auf dem leichteren Blatt verbindet das Kind vier Bilder mit „schieben“ oder „ziehen“, auf dem Blatt für alle acht (etwa Laster, Ball, Rasenmäher, Schlitten, Zug, Bollerwagen, Baumstamm). Auf dem schwereren sind es sechs Bilder, dann malt es, was es heute geschoben und gezogen hat. Die Wörter liest du vor."
      }
    },
    "K:push-strength": {
      "title": "Fester geschubst, weiter gerollt",
      "objective": "Die Kinder schubsen einen Ball sanft, mittel und fest an, sehen, wo er liegen bleibt, und finden heraus: Je fester der Schubs, desto schneller und weiter rollt der Ball.",
      "routine": "Klebt auf einem glatten Fliesenboden eine Startlinie mit Kreppband. Ein Kind schubst den Ball von der Linie aus, einmal sanft, einmal mittel, einmal fest; ein anderes legt einen Bauklotz dorthin, wo der Ball liegen bleibt. Die anderen stehen an der Seite, nicht vor dem Ball. Zählt die Fliesen bis zum Klotz.",
      "note": {
        "mistake": "Die Kinder schubsen jedes Mal unterschiedlich und vergleichen dann nicht. Auf dem Blatt malen sie den Ball irgendwo hin, statt dorthin, wo er wirklich lag. Manche werfen statt zu schubsen.",
        "words": "Sag: „Der Ball liegt still. Erst der Schubs bringt ihn ins Rollen.“ Frag: „Wo ist er beim sanften Schubs liegen geblieben? Und beim festen?“ Am Ende: „Was hast du herausgefunden? Je fester …“",
        "watch": "Auf dem leichteren Blatt schubst das Kind zweimal (sanft, fest), malt den Pfeil aus und den Ball dorthin, wo er liegen blieb; rollt er über das Ende, malt es das Endfeld aus. Auf dem Blatt für alle sind es drei Schubse (sanft, mittel, fest). Auf dem schwereren schreibt es dazu, wie viele Fliesen der Ball gerollt ist. Die Anleitung steht auf der Seite für die Erwachsenen."
      }
    },
    "K:change-direction": {
      "title": "Der Ball ändert die Richtung",
      "objective": "Die Kinder rollen einen Ball gegen eine Wand, einen Bauklotz und die Hand eines Freundes und sehen: Ein Schubs aus einer anderen Richtung lenkt den Ball ab oder schickt ihn zurück.",
      "routine": "Setzt euch auf den Boden in einen Kreis und rollt euch einen Ball zu. Dann stellt ihr Hindernisse auf: eine Bank als Wand, einen großen Bauklotz. Die Kinder rollen den Ball dagegen und schauen, wohin er abprallt. Zum Schluss rollt ein Kind den Ball, und ein anderes gibt ihm mit der Hand einen Schubs zur Seite.",
      "note": {
        "mistake": "Die Kinder denken, der Ball rollt nach dem Schubs weiter geradeaus. Auf dem Blatt verstehen sie die Ansicht von oben nicht und malen den Pfeil nach oben, wenn der Ball nach vorn rollen soll.",
        "words": "Sag: „Wir schauen von oben auf den Boden, wie ein Vogel.“ Frag: „Von wo kommt der Schubs? Wohin rollt der Ball dann?“ Probiert jede Aufgabe mit einem echten Ball aus, bevor das Kind den Pfeil malt.",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei zwei Bildern den Pfeil ein, der zeigt, wohin der Ball rollt. Auf dem Blatt für alle malt es den Pfeil selbst. Auf dem schwereren malt es für jeden Ball einen Pfeil und dann ein eigenes Ballspiel mit einem Pfeil für jeden Schubs. Achte darauf, wer die Ansicht von oben mit dem echten Versuch verbindet."
      }
    },
    "K:ramp-to-target": {
      "title": "Der Ball soll den Becher treffen",
      "objective": "Die Kinder bauen eine Rampe aus einem Brett und Bausteinen, rollen einen Ball hinunter, um einen Becher umzuwerfen, und ändern die Rampe (höher, gedreht, mit Wänden), bis es klappt.",
      "routine": "Gebt jeder Kleingruppe ein Brett oder eine Papprolle, Bausteine, einen Ball und einen Plastikbecher. Der Becher steht ein Stück vor der Rampe. Die Kinder lassen den Ball rollen: Trifft er? Wenn nicht, ändern sie eine Sache und versuchen es noch einmal. Sicherheit: Rampen auf dem Boden bauen, nicht auf Tischen; Bälle nicht werfen.",
      "note": {
        "mistake": "Die Kinder ändern mehrere Dinge auf einmal und wissen dann nicht, was geholfen hat. Sie schubsen den Ball an, statt ihn rollen zu lassen. Wenn es nicht klappt, geben sie schnell auf.",
        "words": "Frag: „Was ist passiert? Was willst du ändern? Nur eine Sache.“ Sag: „Ingenieure probieren immer wieder. Noch mal versuchen ist kein Fehler.“ Lob das Ausprobieren: „Du hast die Rampe gedreht, und jetzt rollt er gerader.“",
        "watch": "Auf dem leichteren Blatt malt das Kind seine Rampe, kreist ein, ob es geklappt hat oder ob es noch einmal versucht, und kreist ein, was es ändert (höher, gedreht, Wände). Auf dem Blatt für alle malt es die Änderung selbst. Auf dem schwereren malt es den ersten und den zweiten Versuch und kreist den ein, der getroffen hat. Die Anleitung steht auf der Seite für die Erwachsenen."
      }
    },
    "K:compare-ramps": {
      "title": "Welche Rampe ist besser?",
      "objective": "Die Kinder testen eine flache und eine steile Rampe, zählen, wie viele Bauklötze der Ball umwirft, und sagen, welche Rampe besser ist und warum.",
      "routine": "Baut zwei Rampen nebeneinander, eine flache und eine steile, und stellt am Ende jeder Rampe gleich viele Bauklötze auf. Ein Kind lässt den Ball einmal (später dreimal) jede Rampe hinunterrollen, ohne anzuschubsen. Nach jedem Rollen zählen alle die umgefallenen Klötze und stellen sie wieder auf. Die anderen sitzen an der Seite.",
      "note": {
        "mistake": "Die Kinder schubsen den Ball auf einer Rampe an und auf der anderen nicht. Beim Zählen vergessen sie einen Klotz oder zählen die stehenden. Nach einem Versuch steht für sie schon fest, welche Rampe besser ist.",
        "words": "Sag: „Damit es fair ist, lassen wir den Ball auf beiden Rampen gleich los, ohne Schubs.“ Frag: „Wie viele Klötze sind umgefallen? Mach für jeden einen Strich.“ Am Ende: „Welche Rampe hat mehr umgeworfen? Warum, glaubst du?“",
        "watch": "Auf dem leichteren Blatt rollt das Kind den Ball einmal jede Rampe hinunter, malt die umgefallenen Klötze aus und kreist die bessere Rampe ein (bei Gleichstand beide). Auf dem Blatt für alle sind es drei Versuche je Rampe mit einem Strich für jeden Klotz. Auf dem schwereren schreibt es die Zahl dazu und malt, wie die Rampe besser wird. Die Anleitung steht auf der Seite für die Erwachsenen."
      }
    },
    "K:magnets-push-and-pull": {
      "title": "Was zieht der Magnet an?",
      "objective": "Die Kinder vermuten und prüfen, was ein Magnet anzieht: Dinge aus Eisen oder Stahl (Nagel, Büroklammer, Sicherheitsnadel, Haarklemme, Schraube), nicht Holz, Plastik, Papier, Stoff oder Gummi; auf dem schwereren Blatt sehen sie, dass sich zwei Magnete anziehen oder abstoßen.",
      "routine": "Stellt eine Schale mit echten Dingen bereit: Nagel, Büroklammern, Schraube, Haarklemme, Radiergummi, Feder, Ball, Holzklotz, Wachsmalstift. Jedes Kind vermutet zuerst und legt das Ding auf „ja“ oder „nein“, dann prüft es mit einem großen Magneten. Sicherheit: nur große Magnete benutzen; kleine Magnete und Magnetkugeln nie in den Mund nehmen.",
      "note": {
        "mistake": "Die Kinder denken, ein Magnet zieht alles aus Metall an, oder alles Glänzende. Manche glauben, schwere Dinge werden nicht angezogen. Beim schwereren Blatt verwechseln sie N und S oder anziehen und abstoßen.",
        "words": "Sag: „Erst vermuten, dann ausprobieren.“ Frag: „Woraus ist das Ding gemacht? Hat der Magnet es angezogen?“ Beim Abstoßen: „Halt zwei gleiche Enden zusammen. Was spürst du? Sie schieben sich weg.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei sechs Dingen ja oder nein ein. Auf dem Blatt für alle kreist es bei jedem Ding zuerst seine Vermutung ein und dann, was beim Prüfen passiert ist. Auf dem schwereren schaut es bei vier Magnetpaaren auf die Enden (N und S) und kreist ein: stoßen sich ab oder ziehen sich an; dann malt es, wobei ein Magnet hilft. Achte darauf, wer die Vermutung ehrlich stehen lässt."
      }
    },
    "K:sink-float": {
      "title": "Was schwimmt, was sinkt?",
      "objective": "Die Kinder testen Dinge aus dem Raum in einer Wanne mit Wasser, sortieren sie in schwimmt und sinkt und malen je zwei Dinge, die schwimmen, und zwei, die untergehen.",
      "routine": "Füllt eine Wanne mit Wasser und legt Dinge bereit: Korken, Löffel, Stein, Holzklotz, Plastikdeckel, Murmel, Apfel, Schlüssel. Jedes Kind vermutet zuerst und legt das Ding dann vorsichtig ins Wasser. Ihr sortiert auf zwei Tücher: schwimmt oben, geht unter. Sicherheit: Kinder am Wasser nie allein lassen, Verschüttetes gleich aufwischen, Murmeln nicht in den Mund.",
      "note": {
        "mistake": "Die Kinder denken, große Dinge sinken und kleine schwimmen (der Apfel überrascht sie). Sie werfen die Dinge hinein, statt sie hinzulegen. Auf dem Blatt malen sie Dinge in die Kästchen, die sie gar nicht getestet haben.",
        "words": "Frag: „Was glaubst du: schwimmt es oder geht es unter? Warum?“ Sag nach dem Test: „Was ist passiert? War es so, wie du gedacht hast?“ Auf dem Blatt: „Male nur Dinge, die wir getestet haben.“",
        "watch": "Auf jeder Stufe malt das Kind zwei Dinge, die schwimmen, in die Kästchen auf dem Wasser und zwei, die untergehen, in die Kästchen am Boden. Die Stufen unterscheiden sich wenig; der Unterschied liegt darin, was ihr vorher getestet habt. Bewahrt die Ergebnisse auf: Ihr braucht sie, wenn ihr ein Boot für den Teddy baut."
      }
    },
    "K:boat-problem": {
      "title": "Was muss das Boot können?",
      "objective": "Die Kinder hören ein Problem (der Spielzeugbär muss trocken über das Wasser, später zehn Münzen) und sagen, was das Boot können muss: schwimmen, kein Wasser hereinlassen, groß genug sein; sie wählen die Frage, die beim Lösen hilft.",
      "routine": "Der Teddy der Gruppe sitzt am Rand der Wasserwanne und will auf die andere Seite, ohne nass zu werden. Die Kinder überlegen: „Was braucht er? Was muss sein Boot können?“ Schreibt jede Idee auf ein Kärtchen. Dann fragt ihr: „Was müssen wir noch wissen?“ (Wie schwer ist der Teddy? Wie groß?)",
      "note": {
        "mistake": "Die Kinder wollen sofort bauen, ohne das Problem zu klären. Bei der hilfreichen Frage wählen sie die nach der Farbe der Schleife, weil sie sie lustig finden. Sie vergessen, dass das Boot groß genug sein muss.",
        "words": "Lies das Problem und die Sätze vor. Frag: „Was muss das Boot können, damit der Bär trocken bleibt?“ Und: „Welche Frage hilft uns beim Bauen: die Farbe der Schleife oder wie schwer der Bär ist?“",
        "watch": "Auf dem leichteren Blatt kreist das Kind zu zwei Sätzen das Bild ein, das zeigt, was das Boot können muss. Auf dem Blatt für alle sind es drei Sätze und die Frage, die hilft. Auf dem schwereren geht es um zehn Münzen; das Kind sagt den Satz „Das Boot muss …“ zu Ende, und ein Erwachsener schreibt ihn auf. Haltet die Ideen für die nächsten Angebote fest."
      }
    },
    "K:boat-plan": {
      "title": "Ein Boot für unseren Teddy planen",
      "objective": "Die Kinder erinnern sich, was beim Versuch geschwommen ist, und zeichnen ein Boot, das den Teddy tragen kann; sie wählen ein Material, das schwimmt, und sagen, wie die Form den Teddy trocken hält.",
      "routine": "Legt die Ergebnisse vom Schwimm-Versuch noch einmal auf den Tisch: Korken, Holz und Plastikdeckel schwimmen, Stein und Löffel gehen unter. Die Kinder fassen Alufolie, Schalen und Knete an und überlegen: Woraus bauen wir das Boot? Jedes Kind zeigt mit den Händen, wie sein Boot aussehen soll: flach, mit Rand, groß.",
      "note": {
        "mistake": "Die Kinder malen ein schönes Boot mit Segel und Fahne, aber ohne Rand, oder ein Boot, das viel kleiner ist als der Teddy. Sie wählen Dinge, die untergegangen sind, weil sie stabil aussehen.",
        "words": "Frag: „Was ist bei unserem Versuch geschwommen? Daraus kann das Boot sein.“ Dann: „Wie bleibt der Teddy trocken? Braucht das Boot einen Rand?“ Sag: „Ein Plan zeigt, was wir bauen wollen. Er muss nicht schön sein.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind ein, was bei eurem Versuch geschwommen ist, malt andere getestete Dinge dazu und malt das vorgezeichnete Boot für den Teddy aus. Auf dem Blatt für alle zeichnet es selbst ein Boot, das den Teddy tragen kann. Auf dem schwereren kreist es dazu ein, ob der Rand flach oder hoch ist, und sagt ein Wort dazu. Hebt die Pläne für das Bauen auf."
      }
    },
    "K:boat-test": {
      "title": "Wir testen unsere Boote",
      "objective": "Die Kinder bauen ihr Boot aus Alufolie, Schalen oder Knete, setzen es mit dem Teddy in die Wanne, schauen, ob er trocken bleibt, und überlegen, was helfen würde: ein flacherer, breiterer Boden oder ein höherer Rand.",
      "routine": "Baut nach den Plänen: Jedes Kind formt sein Boot aus Alufolie, einer Schale oder Knete. Dann kommt der Teddy (oder ein kleiner Spielzeugbär) hinein, und das Boot wird vorsichtig in die Wanne gesetzt. Bleibt er trocken? Wird er nass, baut das Kind um und testet noch einmal. Sicherheit: Kinder am Wasser nie allein lassen, Verschüttetes gleich aufwischen.",
      "note": {
        "mistake": "Die Kinder drücken das Boot ins Wasser, um zu sehen, ob es hält. Wenn der Teddy nass wird, sind sie enttäuscht und wollen nicht weitermachen. Sie ändern beim zweiten Boot alles statt einer Sache.",
        "words": "Sag: „Setz es ganz vorsichtig auf das Wasser.“ Frag: „Ist der Teddy trocken geblieben? Wenn nicht: Wo kam das Wasser herein?“ Und: „Was ändern wir: einen flacheren Boden oder einen höheren Rand?“ Lob: „Jeder Test bringt uns etwas bei.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind nach dem Test ein, ob der Teddy trocken geblieben oder nass geworden ist, und wenn nass, was helfen würde. Auf dem Blatt für alle malt es dazu sein Boot mit dem Teddy im Wasser. Auf dem schwereren malt es sein erstes und sein neues Boot mit einer Änderung. Die Anleitung steht auf der Seite für die Erwachsenen."
      }
    },
    "K:boat-compare": {
      "title": "Welches Boot trägt mehr?",
      "objective": "Die Kinder legen Murmeln einzeln in zwei Boote aus Alufolie (ein flaches Floß und ein Boot mit Rand), zählen, wie viele jedes trägt, bevor es sinkt, und sagen, welche Form besser war.",
      "routine": "Jedes Kind formt aus einem gleich großen Stück Alufolie ein Boot und setzt es in die Wanne. Dann legt es eine Murmel nach der anderen hinein und zählt laut, bis das Boot sinkt. Vergleicht die Boote: flach oder mit Rand? Sicherheit: Murmeln nicht in den Mund nehmen; nach dem Versuch alle Murmeln einsammeln und zählen; Verschüttetes gleich aufwischen.",
      "note": {
        "mistake": "Die Kinder werfen die Murmeln hinein oder legen alle an eine Stelle, sodass das Boot kippt. Beim Zählen zählen sie die Murmel mit, bei der das Boot gesunken ist. Den Vergleich machen sie mit verschieden großen Folienstücken.",
        "words": "Sag: „Leg jede Murmel vorsichtig hinein und verteil sie im Boot. Zähl laut mit.“ Frag: „Wie viele hat es getragen, bevor es gesunken ist?“ Am Ende: „Welches Boot hat mehr getragen? Was war an seiner Form anders?“",
        "watch": "Auf dem leichteren Blatt zählt das Kind die Murmeln in einem gemalten Boot und malt beim Versuch für jede Murmel ein Kästchen an, bis sein Boot sinkt (bis zehn). Auf dem Blatt für alle vergleicht es zwei Boote und kreuzt das an, das mehr getragen hat. Auf dem schwereren malt es dazu, was das bessere Boot stark gemacht hat. Sicherheit und Anleitung stehen auf der Seite für die Erwachsenen."
      }
    },
    "K:sun-warms": {
      "title": "Sonne oder Schatten: Was ist wärmer?",
      "objective": "Die Kinder legen gleiche Dinge in die Sonne und in den Schatten, fühlen sie nach einer Weile und finden heraus: Die Sonne wärmt, was sie bescheint.",
      "routine": "Legt an einem sonnigen Tag Paare gleicher Dinge hinaus: zwei Steine, zwei Löffel, zwei Tücher, zwei Becher Wasser, je eins in die Sonne und eins in den Schatten. Nach einer Stunde fühlen die Kinder mit der Hand. Sicherheit: Zuerst vorsichtig mit einem Finger fühlen, Metall kann in der Sonne heiß werden; nie in die Sonne schauen; Sonnenhut auf.",
      "note": {
        "mistake": "Die Kinder fühlen nur ein Ding und raten beim anderen. Manche denken, das dunkle Tuch ist immer wärmer, auch im Schatten. Rot und Blau beim Anmalen verwechseln sie.",
        "words": "Sag: „Fühl zuerst das in der Sonne, dann das im Schatten. Welches ist wärmer?“ Erkläre die Farben: „Rot heißt wärmer, Blau heißt kühler.“ Frag: „Warum ist es in der Sonne wärmer?“",
        "watch": "Auf dem leichteren Blatt vergleicht das Kind wenige Paare und malt den Kreis beim wärmeren Ding rot, beim kühleren blau. Auf dem Blatt für alle sind es mehr Paare. Auf dem schwereren malt es dazu Thermometer bis zu dem Strich aus, den ein Erwachsener zeigt, und kreist das wärmere ein. Die Anleitung steht auf der Seite für die Erwachsenen."
      }
    },
    "K:make-shade": {
      "title": "Schatten für einen Eiswürfel",
      "objective": "Die Kinder bauen mit Papier, Tuch, Karton oder einem großen Blatt einen Schatten über einen Eiswürfel in der Sonne und vergleichen nach einer halben Stunde, unter welchem Schatten am meisten Eis übrig ist.",
      "routine": "Legt an einem sonnigen Tag Eiswürfel auf Teller in die Sonne. Jedes Kind baut mit einem Ding (Papier, Tuch, Karton, ein großes Blatt) einen Schatten über seinen Eiswürfel; ein Eiswürfel bleibt ohne Schatten. Nach etwa einer halben Stunde schauen alle nach. Sicherheit: Sonnenhut auf, Eis nicht in den Mund nehmen.",
      "note": {
        "mistake": "Die Kinder legen das Tuch direkt auf den Eiswürfel statt darüber. Sie schauen zu früh nach und heben den Schatten immer wieder hoch. Beim Vergleich vergessen sie den Eiswürfel ohne Schatten.",
        "words": "Frag: „Womit kannst du Schatten machen? Wie hoch muss er sein?“ Nach dem Test: „Wie viel Eis ist noch da: alles, die Hälfte, nichts?“ Und: „Was ist mit dem Eiswürfel ohne Schatten passiert?“",
        "watch": "Auf dem leichteren Blatt kreist das Kind ein, womit es Schatten macht (oder malt etwas anderes), malt seinen Schatten über den Eiswürfel und malt nach dem Test aus, wie viel Eis übrig ist. Auf dem Blatt für alle vergleicht es zwei Schatten. Auf dem schwereren malt es dazu einen besseren Schatten für das nächste Mal. Die Anleitung steht auf der Seite für die Erwachsenen."
      }
    },
    "K:observe-rocks": {
      "title": "Steine genau anschauen",
      "objective": "Die Kinder beschreiben Steine mit vier Arten von Wörtern: Größe (groß, klein), Form (rund, flach, spitz), Farbe (schwarz, grau, weiß, rosa) und Oberfläche (glatt, rau), und finden den Stein, zu dem ein oder zwei Hinweise passen.",
      "routine": "Macht einen Steine-Spaziergang oder stellt auf jeden Tisch eine Schale mit Steinen. Jedes Kind sucht sich einen Stein aus, fühlt ihn mit geschlossenen Augen und beschreibt ihn: „Mein Stein ist klein, rund und glatt.“ Die anderen raten, welcher es ist. Sicherheit: Steine nicht in den Mund nehmen und nicht werfen.",
      "note": {
        "mistake": "Die Kinder beschreiben nur die Farbe. Rund und glatt verwechseln sie. Bei zwei Hinweisen achten sie nur auf den ersten und kreisen den falschen Stein ein.",
        "words": "Frag: „Ist er groß oder klein? Rund, flach oder spitz? Welche Farbe hat er? Glatt oder rau?“ Lies jede Frage vor. Bei zwei Hinweisen: „Er muss zu beiden passen: groß und flach.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei fünf Fragen einen von zwei Steinen ein. Auf dem Blatt für alle wählt es bei fünf Fragen aus drei Steinen. Auf dem schwereren hört es sechsmal zwei Hinweise und sucht den Stein, der zu beiden passt. Die Lösungen stehen auf der Seite für die Erwachsenen. Achte darauf, wer mehrere Wörter benutzt, wenn er einen Stein beschreibt."
      }
    },
    "K:uses-of-rocks-soil-water": {
      "title": "Wir brauchen Steine, Erde und Wasser",
      "objective": "Die Kinder erfahren, wofür Menschen Steine, Erde und Wasser nutzen: Steine für Mauern, Wege und Feuerstellen, Erde zum Anbauen von Gemüse und Blumen, Wasser zum Trinken, Waschen und Gießen.",
      "routine": "Bring einen Stein, einen Becher Erde und einen Becher Wasser in den Kreis. Die Kinder schauen alles an, fassen es an und überlegen: „Wofür brauchen Menschen das?“ Dann geht ihr hinaus und sucht: eine Mauer, einen Weg aus Steinen, ein Beet, einen Wasserhahn. Legt zum Schluss mit Steinen einen kleinen Weg im Garten.",
      "note": {
        "mistake": "Die Kinder kreisen beim Säen Wasser ein, weil man danach gießt. Steine halten sie für unnütz. Manche denken, Erde ist Schmutz.",
        "words": "Lies den Kasten und jede Karte mit den drei Wörtern vor. Frag: „Was brauchen wir dafür: Steine, Erde oder Wasser?“ Sag: „Erde ist kein Schmutz. In ihr wächst unser Essen.“",
        "watch": "Auf dem leichteren Blatt hört das Kind vier Karten und kreist Steine, Erde oder Wasser ein. Auf dem Blatt für alle sind es vier Karten, dann malt es, wofür es eines davon nutzt. Auf dem schwereren sind es fünf Karten, dann malt es zwei Dinge, wofür wir sie nutzen. Die Lösungen stehen auf der Seite für die Erwachsenen. Achte darauf, wer eigene Beispiele aus dem Alltag findet."
      }
    },
    "K:natural-made": {
      "title": "Aus der Natur oder von Menschen gemacht?",
      "objective": "Die Kinder sortieren Dinge in natürlich (Stein, Blatt, Blume, Sonne) und von Menschen gemacht (Ball, Becher, Stuhl, Auto, Buch) und sagen, woraus etwas gemacht ist.",
      "routine": "Sammelt im Garten Naturdinge (Stein, Blatt, Zapfen, Stock) und holt Dinge aus dem Raum (Becher, Wachsmalstift, Papiertüte, Löffel). Legt zwei Reifen: Natur und von Menschen gemacht. Die Kinder sortieren und begründen. Sprecht über Grenzfälle: Das Papier ist aus Holz gemacht, aber ein Mensch hat es hergestellt.",
      "note": {
        "mistake": "Die Kinder legen den Stuhl zur Natur, weil er aus Holz ist, oder das Haus zur Natur, weil es draußen steht. Die Sonne halten manche für etwas, das man nicht sortieren kann.",
        "words": "Frag: „Hat ein Mensch das gemacht, oder war es schon da?“ Sag: „Auch wenn etwas aus Holz ist: Wenn ein Mensch es gebaut hat, ist es von Menschen gemacht.“",
        "watch": "Das leichtere Blatt hat vier Bilder, das Blatt für alle sechs, das schwerere acht, die das Kind mit natürlich oder von Menschen gemacht verbindet. Die Wörter liest du vor. Achte darauf, wer begründet und nicht nach dem Ort (draußen, drinnen) sortiert."
      }
    },
    "K:recycling#muelltrennung-welche-tonne": {
      "title": "Mülltrennung: Welche Tonne?",
      "objective": "Die Kinder lernen die Tonnen kennen (blau für Papier, gelb für Verpackungen, braun für Biomüll, grau für Restmüll; Glas bringen wir zum Glascontainer), malen sie in der Farbe der Legende an und sortieren Müll richtig.",
      "routine": "Sammelt sauberen, leeren Müll: Zeitung, Joghurtbecher, Apfelreste, ein leeres Marmeladenglas, eine kaputte Zahnbürste. Stellt fünf Kisten in den Tonnenfarben auf. Die Kinder sortieren und begründen. Sicherheit: kein Glas mit Scherben, nur saubere Dinge, danach Hände waschen. Schaut euch die echten Tonnen der Kita an.",
      "note": {
        "mistake": "Die Kinder werfen die Marmelade mit dem Glas zum Biomüll oder die Zahnbürste zur Verpackung, weil sie aus Plastik ist. Die Wörter auf den Tonnen können sie nicht lesen. In eurer Gemeinde sind die Farben vielleicht anders.",
        "words": "Lies den Namen jeder Tonne vor und zeig die Farbe in der Legende. Frag: „Woraus ist das Ding? Papier, Verpackung, Essensrest oder Glas?“ Sag: „Was nicht passt, kommt in den Restmüll.“ Beim Glas: „Leere Gläser bringen wir zum Glascontainer, nach Farben getrennt.“ Passe die Farben an eure Gemeinde an.",
        "watch": "Auf jeder Stufe malt das Kind fünf Tonnen in der Farbe an, die die Legende zeigt, und darunter sind Dinge abgebildet; besprecht bei jedem, in welche Tonne es gehört (etwa Brief, Heft, Shampoo, Dose, Blatt, Kartoffel, Marmelade, Zahnbürste). Die Reihenfolge der Tonnen wechselt. Achte darauf, ob die Kinder im Alltag selbst trennen, etwa nach dem Frühstück."
      }
    },
    "K:build-towers-bridges": {
      "title": "Wir bauen Türme und Brücken",
      "objective": "Die Kinder bauen Türme und eine Brücke zwischen zwei Türmen aus Bauklötzen, Milchtüten oder Papier und Klebeband, zählen die Stockwerke und sagen, was ihren Bau stabil gemacht hat: eine breite Grundfläche, das Schwere unten.",
      "routine": "Bauwettbewerb ohne Gewinner: Jede Kleingruppe baut aus Bauklötzen den höchsten Turm, der allein stehen bleibt. Dann bauen zwei Gruppen eine Brücke aus Pappe zwischen ihren Türmen und testen, ob ein Spielzeugauto darüberfahren kann. Sicherheit: Scheren nur am Tisch und mit einem Erwachsenen benutzen; hohe Türme nicht umwerfen, wenn jemand daneben steht.",
      "note": {
        "mistake": "Die Kinder bauen schmale Türme, die schnell umfallen, und probieren nicht, unten breiter zu bauen. Beim Zählen der Stockwerke zählen sie Klötze statt Etagen. Die Brücke legen sie lose auf, ohne zu befestigen.",
        "words": "Frag: „Was hält deinen Turm? Wie kannst du ihn fester machen?“ Sag: „Unten breit, oben schmal, das Schwere nach unten.“ Beim Zählen: „Jedes Stockwerk ist eine Etage, zähl von unten.“",
        "watch": "Auf dem leichteren Blatt malt das Kind seinen Turm und die Brücke zwischen zwei Türmen. Auf dem Blatt für alle kreuzt es dazu für jedes Stockwerk ein Kästchen an. Auf dem schwereren malt es auch, was den Bau stabil gemacht hat. Fotografiert die Bauten, damit die Kinder beim Malen hinschauen können."
      }
    },
    "K:what-things-are-for": {
      "title": "Alltagsdinge: Wozu sind sie da?",
      "objective": "Die Kinder verbinden Alltagsdinge mit dem, was sie tun (die Schere schneidet, die Schaufel gräbt, die Lampe leuchtet, der Rucksack trägt Sachen, der Regenschirm schützt vor Regen), finden den Teil, der sich bewegt, und überlegen sich eine Verbesserung.",
      "routine": "Fühlsack mit Alltagsdingen: eine Kinderschere, eine kleine Schaufel, eine Taschenlampe, ein Rucksack, ein Regenschirm. Die Kinder ziehen ein Ding, zeigen, wie man es benutzt, und zeigen, welcher Teil sich bewegt. Dann erfinden sie: „Wie könnte der Rucksack noch besser werden?“",
      "note": {
        "mistake": "Die Kinder verbinden die Schaufel mit „trägt Sachen“, weil man Sand darauf trägt. Beim Teil, der sich bewegt, kreisen sie das ganze Ding ein. Die Wörter können sie nicht lesen.",
        "words": "Lies jedes Wort vor und zeig die Bewegung mit den Händen. Frag: „Was macht das Ding? Wofür brauchst du es?“ Beim beweglichen Teil: „Was dreht sich, was klappt auf, was geht hoch und runter?“",
        "watch": "Auf dem leichteren Blatt verbindet das Kind vier Dinge mit dem, was sie tun, und malt etwas, das es jeden Tag benutzt. Auf dem Blatt für alle sind es fünf Dinge, dann kreist es den Teil ein, der sich bewegt (Wasserhahn, Uhr, Spielzeugauto). Auf dem schwereren malt es dazu eine eigene Erfindung. Die Lösungen stehen auf der Seite für die Erwachsenen."
      }
    },
    "K:electricity-detectives": {
      "title": "Strom-Detektive: Was braucht Strom?",
      "objective": "Die Kinder entscheiden, welche Dinge Strom brauchen (Toaster, Waschmaschine, Tablet, Taschenlampe) und welche ohne Strom gehen (Schere, Löffel, Besen, Buch), woher der Strom kommt (Steckdose oder Batterie) und wie man Strom sparen kann.",
      "routine": "Strom-Detektive gehen durch die Kita und suchen Dinge mit Kabel oder Batterie: die Lampe, den Kühlschrank, den CD-Spieler, die Taschenlampe. Für jedes Ding klebt ihr einen gelben Blitz-Punkt daneben. Dann probiert ihr: Wie spielt man ohne Strom? Sicherheit: Nie etwas in eine Steckdose stecken; Geräte mit Kabel nur mit einem Erwachsenen benutzen, nie mit nassen Händen.",
      "note": {
        "mistake": "Die Kinder denken, die Fernbedienung braucht keinen Strom, weil sie kein Kabel hat. Die Taschenlampe halten sie für ein Ding ohne Strom. Bei „Strom sparen“ malen sie etwas, das sie gar nicht ausschalten dürfen.",
        "words": "Frag: „Was passiert, wenn der Strom weg ist? Geht es dann noch?“ Sag: „Manche Dinge haben eine Batterie in sich, die gibt auch Strom.“ Und: „Licht aus, wenn wir rausgehen, das spart Strom.“",
        "watch": "Auf dem leichteren Blatt kreuzt das Kind bei sechs Dingen an: braucht Strom oder ohne Strom. Auf dem Blatt für alle sind es zehn Dinge, dann kreuzt es bei drei Geräten an, ob der Strom aus der Steckdose oder aus einer Batterie kommt. Auf dem schwereren sind es zehn Dinge, dann malt es etwas, das man ausschalten kann. Sicherheit und Lösungen stehen auf der Seite für die Erwachsenen."
      }
    },
    "K:repair-not-throw-away": {
      "title": "Reparieren statt wegwerfen",
      "objective": "Die Kinder überlegen, womit man kaputte Dinge reparieren kann (der Reifen mit der Luftpumpe, das Loch im Teddy mit Nadel und Faden, die eingerissene Seite mit Klebefilm, die lockere Schraube mit dem Schraubenzieher), und machen aus etwas Altem etwas Neues.",
      "routine": "Macht eine Reparaturwerkstatt: Sammelt kaputtes Spielzeug und Bücher aus der Gruppe. Die Kinder überlegen, was kaputt ist und was hilft, und reparieren gemeinsam mit dir: Seiten kleben, einen Reifen aufpumpen. Sicherheit: Nadel, Schraubenzieher und Schere nur mit einem Erwachsenen benutzen. Baut aus alten Kartons etwas Neues.",
      "note": {
        "mistake": "Die Kinder wollen alles Kaputte wegwerfen und etwas Neues kaufen. Sie verbinden das Loch im Teddy mit dem Klebefilm, weil Kleben schneller geht. Bei zwei Rissen (Kleid und Teddy) merken sie nicht, dass ein Werkzeug zweimal passt.",
        "words": "Lies jede Karte und jedes Werkzeug vor. Frag: „Was ist kaputt? Womit kann man das heil machen?“ Sag: „Reparieren spart Geld und Müll. Und das Ding bleibt uns erhalten.“",
        "watch": "Auf dem leichteren Blatt verbindet das Kind drei kaputte Dinge mit dem Werkzeug. Auf dem Blatt für alle sind es fünf, und ein Werkzeug brauchst du zweimal (Nadel und Faden für Kleid und Teddy). Auf dem schwereren sind es vier, dann malt es etwas Altes, aus dem ihr etwas Neues gemacht habt. Die Lösungen und Sicherheit stehen auf der Seite für die Erwachsenen."
      }
    },
    "K:digital-tools-safely": {
      "title": "Unsere Tablet-Zeit",
      "objective": "Die Kinder lernen digitale Geräte und ihre Aufgaben kennen (Tablet, Kamera, Tastatur, Kopfhörer), üben die Tablet-Regeln (zuerst fragen, nur öffnen, was die Erzieherin öffnet, mit einem Finger tippen, am Ende zumachen) und sagen einem Erwachsenen Bescheid, wenn etwas Komisches erscheint.",
      "routine": "Zeig die echten Geräte nacheinander und benenne sie. Die Kinder dürfen mit der Kamera ein Foto vom Gruppenraum machen und es auf dem Tablet anschauen. Übt die Regeln: Vor jedem Schritt sagst du ihn, die Kinder machen ihn. Begrenzt die Zeit mit einer Sanduhr. Sprecht ab: Erscheint etwas Gruseliges, sagst du es sofort.",
      "note": {
        "mistake": "Die Kinder tippen wild mit allen Fingern oder öffnen andere Spiele. Bei „etwas Gruseliges“ kreisen sie „Behalte es als Geheimnis“ ein, weil sie Ärger fürchten. Kopfhörer und Tastatur verwechseln sie.",
        "words": "Sag die Regeln immer gleich: „Zuerst fragen. Nur öffnen, was ich öffne. Mit einem Finger. Am Ende zumachen.“ Frag: „Wobei hilft uns die Kamera? Und die Kopfhörer?“ Sag: „Wenn dich etwas erschreckt, ist es nie deine Schuld. Sag es mir.“",
        "watch": "Auf dem leichteren Blatt verbindet das Kind zwei Geräte (Kopfhörer, Tastatur) mit dem, wobei sie helfen, malt für jeden Tablet-Schritt einen Stern aus und kreist ein, was es bei etwas Gruseligem macht. Auf dem Blatt für alle sind es vier Geräte. Auf dem schwereren schreibt es dazu 1 bis 4 zu den Tablet-Schritten. Achte darauf, dass jedes Kind die Regeln selbst sagen kann."
      }
    },
    "K:screen-feels-bad-get-help": {
      "title": "Der Bildschirm macht mir Angst? Ausschalten und Bescheid sagen",
      "objective": "Die Kinder erkennen, wann sie am Bildschirm aufhören und einen vertrauten Erwachsenen holen (ein fremder Spieler schreibt gemeine Wörter, ein gruseliges Video geht auf, eine Nachricht sagt „Erzähl niemandem davon“), und wissen: Das ist nie ein Geheimnis.",
      "routine": "Sprecht im Kreis: „Tablet und Handy können Spaß machen. Was macht ihr gern damit?“ Dann spielt ihr mit einem Pappbildschirm Szenen vor: Ein Kind malt in einer Mal-App (in Ordnung), ein Fremder schreibt etwas Gemeines (aufhören, Hilfe holen). Übt den Ablauf: Hände weg, nicht antworten, Erwachsenen holen, zeigen.",
      "note": {
        "mistake": "Die Kinder kreisen beim Videoanruf mit Oma das traurige Gesicht ein, weil sie denken, jeder Anruf ist gefährlich. Bei „Erzähl niemandem davon“ glauben sie, sie müssen das Geheimnis halten. Manche wollen nichts erzählen, aus Angst, das Tablet zu verlieren.",
        "words": "Lies den Kasten und jede Karte vor. Frag: „Ist das in Ordnung, oder hörst du auf und holst Hilfe?“ Sag: „Wenn dir etwas Angst macht, ist es nie deine Schuld. Du bekommst keinen Ärger, wenn du es erzählst.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei vier Karten das lachende oder das traurige Gesicht ein. Auf dem Blatt für alle sind es drei Karten, dann schreibt es die Zahlen zu den Schritten (aufhören, Erwachsenen holen, zeigen). Auf dem schwereren sind es drei Karten und zwei Fragen, dann malt es, wem es es erzählen würde. Erzählt ein Kind von einem echten Erlebnis, hör ruhig zu und informiere die Eltern."
      }
    },
    "K:neighborhood-map": {
      "title": "Ein Plan von unserem Viertel",
      "objective": "Die Kinder lesen eine Bildkarte von einem Wohnviertel von oben, finden die Schule, den Park, die Feuerwache und den Laden an ihren Zeichen in der Legende und zeichnen einen Weg auf den Straßen von einem Haus zur Schule.",
      "routine": "Macht einen Spaziergang durch euer Viertel und merkt euch wichtige Orte: die Schule, den Spielplatz, die Bäckerei, die Feuerwache. Zurück in der Kita legt ihr mit Bauklötzen und Spielzeughäusern einen Plan auf den Boden, Straßen aus Kreppband. Die Kinder fahren mit einem Spielzeugauto von der Kita zum Spielplatz und erzählen den Weg.",
      "note": {
        "mistake": "Die Kinder malen den Weg quer über Häuser und Wiesen statt auf den Straßen. Die Legende verstehen sie nicht und suchen nach echten Bildern. Den Park und den Laden verwechseln sie, wenn die Zeichen klein sind.",
        "words": "Zeig auf die Legende: „Hier steht, welches Zeichen was bedeutet. Such das Zeichen für die Schule.“ Sag beim Weg: „Autos und Fußgänger bleiben auf der Straße und dem Gehweg, sie gehen nicht durch Häuser.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind die Schule ein, macht ein X auf den Park und fährt den Weg vom Haus mit der roten Tür zur Schule nach. Auf dem Blatt für alle hat die Legende mehr Zeichen (Feuerwache, Laden), und es malt den Weg selbst. Auf dem schwereren malt es sein Haus auf einen leeren Platz und einen Weg zum Park. Achte darauf, wer die Legende benutzt."
      }
    },
    "K:school-way-practice": {
      "title": "Mein Schulweg: üben, bevor die Schule beginnt",
      "objective": "Die Vorschulkinder üben den Schulweg: am Bordstein stehen bleiben, nach links, nach rechts und noch einmal nach links schauen, am Zebrastreifen oder an der Ampel bei Grün über die Straße gehen, nie zwischen parkenden Autos, in einer Kurve oder vor einem haltenden Bus.",
      "routine": "Geht den Weg zur nächsten Grundschule mit den Vorschulkindern ab, in kleinen Gruppen und mit genug Erwachsenen. Am Bordstein bleiben alle stehen und schauen links, rechts, links. Am Zebrastreifen und an der Ampel übt ihr das Überqueren. Zeigt gefährliche Stellen: parkende Autos, Kurven. Bittet die Eltern, den Weg mit ihrem Kind ebenfalls zu üben.",
      "note": {
        "mistake": "Die Kinder denken, der kürzeste Weg ist der beste. Sie gehen los, sobald die Ampel grün wird, ohne zu schauen. Zwischen parkenden Autos sehen sie die Gefahr nicht, weil sie selbst die Straße sehen.",
        "words": "Sag den Ablauf immer gleich: „Stehen bleiben. Links schauen, rechts schauen, noch einmal links. Kommt kein Auto? Dann gehen.“ Erkläre: „Zwischen parkenden Autos sieht dich der Fahrer nicht, weil du kleiner bist als die Autos.“",
        "watch": "Auf dem leichteren Blatt kreuzt das Kind bei zwei Sätzen ja oder nein an und fährt den Weg zur Schule über den Zebrastreifen nach. Auf dem Blatt für alle sind es vier Sätze (Ampel, Kurve, Zebrastreifen, Bus), und es malt den Weg grün und einen Kreis um den Zebrastreifen. Auf dem schwereren schreibt es 1 bis 4 zu den Schritten am Bordstein. Der sicherste Weg ist nicht immer der kürzeste."
      }
    },
    "K:safety-gear": {
      "title": "Gurt, Kindersitz und Helm",
      "objective": "Die Kinder wissen, was Schutzausrüstung schützt: Der Helm schützt den Kopf auf dem Fahrrad, dem Roller und dem Skateboard; im Auto sitzen sie im Kindersitz und schnallen sich bei jeder Fahrt an.",
      "routine": "Bringt Fahrradhelme mit und übt, sie richtig aufzusetzen: gerade auf dem Kopf, der Riemen ist zu, zwei Finger passen darunter. Ein rohes Ei im Plastikbecher mit und ohne Polster aus kleiner Höhe fallen lassen zeigt, wie Polster schützt (du machst den Versuch). Dann baut ihr aus Stühlen ein Auto und übt das Anschnallen mit einem Gürtel.",
      "note": {
        "mistake": "Die Kinder denken, auf kurzen Wegen braucht man keinen Helm oder keinen Gurt. Den Gurt legen sie hinter den Rücken, weil er drückt. Manche sagen, sie sind zu groß für den Kindersitz.",
        "words": "Lies den Kasten und jede Frage vor. Sag: „Bei jeder Fahrt, auch bei kurzen.“ Frag: „Welchen Teil deines Körpers schützt der Helm?“ Erkläre: „Der Kindersitz bleibt, bis du groß genug bist; das sagen dir deine Eltern.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei drei Fragen das richtige Bild ein (Kindersitz, Auto, Kopf). Auf dem Blatt für alle sind es zwei Fragen und drei Karten mit lachendem oder traurigem Gesicht. Auf dem schwereren beurteilt es vier Karten und schreibt die Zahlen zu den Schritten beim Helmaufsetzen. Die Lösungen stehen auf der Seite für die Erwachsenen."
      }
    },
    "K:safe-places-to-play": {
      "title": "Wo kann ich sicher spielen?",
      "objective": "Die Kinder unterscheiden sichere Spielorte (ein Erwachsener ist in der Nähe, keine Autos, kein Feuer, kein tiefes Wasser, keine Bahngleise), etwa Spielplatz, Park und Gruppenraum, von unsicheren Orten und fragen einen Erwachsenen, bevor sie woanders spielen.",
      "routine": "Spaziergang mit Fotoapparat: Die Kinder zeigen Orte, an denen sie spielen würden, und ihr prüft gemeinsam: Ist ein Erwachsener in der Nähe? Fahren hier Autos? Gibt es tiefes Wasser? Macht von sicheren Orten ein Foto mit grünem Punkt. Zurück in der Kita legt ihr Bilder auf zwei Decken: sicher und nicht sicher.",
      "note": {
        "mistake": "Die Kinder halten jeden Ort mit Spielzeug für sicher, auch die Straße mit dem Ball. Am Schwimmbecken denken sie an Spaß, nicht an Gefahr. Manche glauben, mit einem älteren Geschwister ist es immer sicher.",
        "words": "Lies den Kasten und jede Frage vor. Frag: „Ist ein Erwachsener in der Nähe? Kann dich hier etwas verletzen?“ Sag: „Wenn du woanders spielen willst, fragst du zuerst einen Erwachsenen.“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei drei Fragen den sicheren Ort ein (Rutsche, Spielplatz, Bauklötze). Auf dem Blatt für alle sind es zwei Fragen und drei Orte mit Gesichtern. Auf dem schwereren beurteilt es vier Orte und malt einen sicheren Ort. Die Lösungen stehen auf der Seite für die Erwachsenen. Achte darauf, wer den Grund nennt."
      }
    },
    "K:my-home-address": {
      "title": "Meine Adresse kenne ich",
      "objective": "Die Kinder sagen die Teile ihrer Adresse in der richtigen Reihenfolge (Straße, Hausnummer, Ort), üben sie mit den Eltern auswendig und wissen, wem sie sie sagen dürfen: der Erzieherin, einer Polizistin, einer Verkäuferin an der Kasse, wenn sie sich verlaufen haben, nicht einem Fremden, der sie anspricht.",
      "routine": "Schreibt jedem Kind seine Adresse auf eine Karte (die Eltern helfen). Im Kreis spielt ihr: „Ich habe mich im Supermarkt verlaufen. Wen frage ich?“ Die Kinder üben mit dem Spieltelefon und mit der Handpuppe als Polizistin: „Ich heiße … und wohne in der …straße Nummer … in …“ Die Karte nehmen sie mit nach Hause zum Üben.",
      "note": {
        "mistake": "Die Kinder kennen ihre Straße, aber nicht die Hausnummer oder den Ort. Sie sagen ihre Adresse jedem, der freundlich fragt. Manche verwechseln Ort und Stadtteil.",
        "words": "Lies den Kasten und jede Frage vor. Sag: „Deine Adresse sagt, wo du zu Hause bist.“ Frag: „Wem darfst du sie sagen? Einem Menschen, der dort arbeitet und helfen kann, oder einem Erwachsenen, den du kennst.“ Übt die Adresse in kleinen Teilen.",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei zwei Fragen das richtige Bild ein und füllt mit einem Erwachsenen seine Karte aus. Auf dem Blatt für alle beurteilt es vier Karten (darf ich sagen oder sage ich nicht). Auf dem schwereren kreist es Gesichter ein, schreibt 1, 2 und 3 zu Straße, Hausnummer und Ort und füllt seine Sicherheitskarte mit den Eltern aus. Die Adressen bleiben bei den Familien."
      }
    },
    "K:transport-flying": {
      "title": "Zu Land, zu Wasser und in der Luft",
      "objective": "Die Kinder sortieren Fahrzeuge danach, wo sie fahren (zu Land, zu Wasser, in der Luft), und Dinge danach, ob sie fliegen können, und erzählen, wie sie selbst unterwegs sind.",
      "routine": "Fahrzeug-Parcours im Bewegungsraum: Ein blaues Tuch ist das Wasser, die Matte das Land, ein Kasten ist der Himmel. Die Kinder ziehen eine Fahrzeugkarte und bewegen sich so: Sie fahren als Bus über die Matte, paddeln als Kanu über das Tuch, fliegen als Hubschrauber. Danach erzählt jedes Kind, womit es heute zur Kita gekommen ist.",
      "note": {
        "mistake": "Die Kinder legen das U-Boot zur Luft, weil es aussieht wie eine Rakete, oder den Heißluftballon zum Land. Bei „Was kann fliegen?“ halten sie das Auto für fliegend, weil es schnell ist, und vergessen die Biene.",
        "words": "Frag: „Wo fährt das Fahrzeug? Auf der Straße, auf dem Wasser oder in der Luft?“ Sag: „Das U-Boot fährt unter Wasser, es gehört zum Wasser.“ Bei den Tieren: „Hat es Flügel? Kann es damit fliegen?“",
        "watch": "Bei „Zu Land, zu Wasser und in der Luft“ hat das leichtere Blatt sechs, das Blatt für alle neun und das schwerere zwölf Fahrzeuge. Bei „Was kann fliegen?“ sortiert das Kind vier, sechs und acht Bilder in „kann fliegen“ und „kann nicht fliegen“. Die Wörter liest du vor. Achte darauf, wer begründet."
      }
    },
    "K:what-is-this-place-like": {
      "title": "Wie ist es dort? Land, Wasser und Wetter",
      "objective": "Die Kinder beschreiben Orte an ihrem Land (Berg, Hügel, Ebene, Insel), ihrem Wasser (Fluss, See, Meer) und ihrem Wetter und vergleichen zwei Orte in Deutschland: am Meer und in den Bergen.",
      "routine": "Baut in der Sandkiste eine Landschaft: einen hohen Berg, einen runden Hügel, einen Fluss aus Wasser, einen See, eine Insel. Die Kinder benennen jeden Teil. Dann zeigt ihr Fotos von der Nordsee und den Alpen oder von Urlaubsorten der Familien: Wie ist es dort? Was gibt es da? Welches Wetter?",
      "note": {
        "mistake": "Die Kinder verwechseln Berg und Hügel oder See und Meer. Den Fluss halten sie für einen See, weil beides Wasser ist. Beim Wetter oder Nutzen verstehen sie die Frage nicht.",
        "words": "Lies den Kasten und jede Frage vor. Sag: „Ein Berg ist sehr hoch, ein Hügel niedrig und rund. Ein Fluss fließt, ein See liegt still mit Land rundherum.“ Frag: „Wo warst du schon einmal: am Meer oder in den Bergen?“",
        "watch": "Auf dem leichteren Blatt kreist das Kind bei vier Fragen das Bild ein (Meer, Hügel, See, Berg). Auf dem Blatt für alle entscheidet es: Land oder Wasser, und Wetter oder etwas, das wir nutzen. Auf dem schwereren vergleicht es einen Ort am Meer mit einem in den Bergen (Wellen und Strand, Leuchtturm, Seilbahn) und malt etwas aus seinem eigenen Ort. Die Lösungen stehen auf der Seite für die Erwachsenen."
      }
    },
    "K:land-and-water": {
      "title": "Land und Wasser auf dem Globus",
      "objective": "Die Kinder schauen einen Globus an, finden heraus, dass Blau Wasser und Grün oder Braun Land zeigt, merken, dass es mehr Wasser als Land gibt, und malen Land und Wasser auf einem Bild der Erde an.",
      "routine": "Bring einen Globus oder einen aufblasbaren Wasserball-Globus mit. Werft ihn euch im Kreis zu: Wo der rechte Daumen landet, sagt ihr „Wasser“ oder „Land“. Macht eine Strichliste. Nach zwanzig Würfen zählt ihr: Was kam öfter? Zum Schluss sucht ihr Deutschland auf dem Globus und zeigt, wo die Familien der Kinder herkommen.",
      "note": {
        "mistake": "Die Kinder malen über die Grenzen hinaus oder alles blau. Manche denken, auf dem Globus ist die Erde flach, weil sie nur eine Seite sehen. Beim Vergleich mehr Wasser oder mehr Land raten sie.",
        "words": "Sag: „Blau ist Wasser, Grün ist Land. Fang bei den blauen Punkten an.“ Frag: „Dreh den Globus. Siehst du mehr Blau oder mehr Grün?“ Erkläre: „Die Erde ist rund wie eine Kugel. Der Globus ist ihr Modell.“",
        "watch": "Auf dem leichteren Blatt malt das Kind das Wasser blau und das Land grün an und fängt bei den farbigen Punkten an. Auf dem Blatt für alle malt es ohne Punkte und kreuzt an, ob es mehr Wasser oder mehr Land gibt. Auf dem schwereren kreist es dazu die Welle oder den Baum ein und sucht Deutschland auf dem Globus. Achte darauf, wer den Globus als Modell der Erde versteht."
      }
    },
    "K:hot-cold-places": {
      "title": "Heiße Orte, kalte Orte",
      "objective": "Die Kinder vergleichen einen verschneiten Ort in den Bergen mit einem heißen Ort am Strand, ordnen Kleidung und Spielsachen dem Ort zu, an dem man sie braucht, und erzählen, wie das Wetter bei uns bestimmt, was wir anziehen.",
      "routine": "Packt zwei Koffer für zwei Reisen: einen für den Strand (Badeanzug, Sandalen, Wasserball, Sonnenhut) und einen für den Schnee (Mantel, Fäustlinge, Schneestiefel, Schlitten). Die Kinder ziehen Dinge aus einem Berg und packen sie in den richtigen Koffer. Dann schaut ihr aus dem Fenster: Welchen Koffer brauchen wir heute?",
      "note": {
        "mistake": "Die Kinder legen die Sandalen zum Schnee, weil sie sie gern tragen, oder den Mantel zum Strand. Flip-Flops und Sandalen sind für sie beides Sommerschuhe; das stimmt. Den Schlitten kennen Kinder aus warmen Ländern vielleicht nicht.",
        "words": "Frag: „Wo brauchst du das: am heißen Strand oder im kalten Schnee?“ Sag: „Das Wetter bestimmt, was wir anziehen.“ Frag nach den Erfahrungen der Kinder: „Warst du schon einmal im Schnee oder an einem heißen Strand?“",
        "watch": "Auf dem leichteren Blatt verbindet das Kind vier Dinge mit dem heißen oder dem kalten Ort, auf dem Blatt für alle sechs. Auf dem schwereren sind es sechs, dann malt es, was es heute draußen anzieht. Achte darauf, wer die Wahl mit dem Wetter begründet."
      }
    }
  }
};
