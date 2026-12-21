'use strict';
/**
 * Lehrerhinweise, Sachunterricht und Sachthemen: die Vorschul-Stunden, die C4 (2026-12-20) zu den Sachthemen
 * dek-meine-familie, dek-bauen-und-erfinden und dek-unser-kindergarten hinzufügt, und die Klasse-1-Stunde in
 * su1-wir-sind-eine-klasse (Liste: lcs-stage-d/stage-f/vorschule-de/notes-c4/lessons-deutsch.json). Geschrieben aus
 * dem, was die deutschen Blätter jeder Stufe drucken. In der Vorschule liest du vor; die Kinder zeigen, kreuzen an
 * und malen. Anrede: du. `node scripts/units/notes/apply.js` führt die Datei in points/de.json zusammen.
 */
module.exports = {
  loc: 'de',
  points: {
    // ---------------------------------------------------------------- Vorschule: dek-meine-familie
    'K:many-answers-to-big-questions#eine-grosse-frage-viele-antworten': {
      title: 'Eine große Frage, viele Antworten',
      objective: 'Die Kinder hören, was vier Kinder aus verschiedenen Familien zu einer großen Frage sagen: jüdisch, muslimisch, christlich und ohne Religion. Sie zeigen, welche Antwort sie schon kennen, und erzählen oder malen ihren eigenen Gedanken.',
      routine: 'Der Hörkreis: Auf einem Tuch in der Mitte liegen vier Bildkarten: Baum, Herz, Blume, Blatt. Du erzählst zu jeder Karte, was das Kind sagt: Noa, Emir, Finn und Lena. Wer eine Antwort schon von zu Hause kennt, legt leise einen Muggelstein auf die Karte; niemand muss etwas sagen. Dann fragst du: „Wer passt auf uns auf? Was meinst du?“ Jede Antwort bekommt ein „Danke, dass du das erzählst“. Keine Antwort ist richtiger als eine andere.',
      note: {
        mistake: 'Die Kinder suchen die richtige Antwort und schauen auf dich, welche du meinst. Andere sagen über eine fremde Antwort „Das stimmt nicht“ oder lachen über ein fremdes Wort wie Allah oder Mesusa. Kinder ohne Religion glauben, sie hätten nichts zu sagen; Kinder mit Religion meinen, sie müssten ihre verteidigen.',
        words: 'Sag: „Bei dieser Frage gibt es viele Antworten. Jede Familie denkt etwas anderes, und alle werden hier gehört.“ Wenn ein Kind eine Antwort abwertet: „Für Emir ist das wichtig. Wir hören zu.“ Frag: „Was sagt man bei dir zu Hause?“ und „Und was denkst du selbst?“ Sag nicht, welche Antwort du selbst glaubst.',
        watch: 'Das leichtere Blatt fragt „Wer passt auf uns auf?“: Die Kinder zeigen auf eine Karte und malen ihren eigenen Gedanken. Das Blatt für alle lässt dazu ankreuzen, welche Antworten das Kind schon gehört hat. Das schwerere Blatt fragt „Was ist, wenn ein Mensch stirbt?“ und lässt malen, was die Familie sagt; das Feld darf leer bleiben. Frag vor dem schwereren Blatt nach Trauerfällen in den Familien und sag den Eltern Bescheid.',
      },
    },
    'K:songs-from-around-the-world#lieder-aus-aller-welt': {
      title: 'Lieder aus aller Welt: unsere Liedkarte',
      objective: 'Die Kinder singen ein Lied mit einer Liedkarte aus Bildern, finden, was in der Reihenfolge fehlt oder als Nächstes kommt, und malen eine Liedkarte für ein Lied aus ihrer Familie, egal in welcher Sprache.',
      routine: 'Die Liedkarten-Leine: Ihr singt „Old MacDonald“. Bei jeder Strophe hängt ein Kind die Bildkarte des Tieres an eine Wäscheleine: Kuh, Ente, Schwein, Schaf. Dann schließen alle die Augen, du nimmst eine Karte weg, und die Kinder singen das Lied an der Leine entlang, bis sie merken, welches Tier fehlt. Zum Schluss fragst du: „Welches Lied singt ihr zu Hause?“ Ein Kind singt oder summt es vor, wenn es mag, in seiner Sprache.',
      note: {
        mistake: 'Die Kinder wählen das Tier, das sie am liebsten mögen (Löwe, Giraffe), statt das, das im Lied vorkommt. Bei „Was kommt als Nächstes?“ nehmen sie ein Tier, das schon dran war. Kinder, die das Lied nicht kennen, raten. Bei der eigenen Liedkarte malen manche nur ein Instrument statt der Dinge, von denen das Lied erzählt.',
        words: 'Sing das Lied vor dem Blatt mindestens zweimal mit den Bildkarten. Frag: „Welches Tier kam im Lied vor? Wohnt ein Löwe auf dem Bauernhof?“ Zeig mit dem Finger die Reihenfolge: „Erst …, dann …, und dann?“ Sag: „Jede Familie hat andere Lieder, in jeder Sprache. Alle sind schön.“',
        watch: 'Das leichtere Blatt hat eine Liedkarte zu „Old MacDonald“ mit einer Lücke; das Kind kreuzt das fehlende Tier an und malt eine Bewegung zum Lied. Das Blatt für alle hat zwei Fragen: Was fehlt, und was kommt als Nächstes? Das schwerere Blatt hat „Die kleine Spinne“ (Itsy Bitsy Spider) mit Spinne, Regen und Sonne und lässt eine Liedkarte für ein Familienlied malen. Beide Lieder kommen aus dem Englischen; sing in der Woche auch Lieder aus euren Familien.',
      },
    },

    // ---------------------------------------------------------------- Vorschule: dek-bauen-und-erfinden
    'K:measure-material-for-crafts#bastelwerkstatt': {
      title: 'Bastelwerkstatt: Wie viele Streifen braucht die Kette?',
      objective: 'Die Kinder vergleichen Papierketten, zählen die Ringe (ein Ring ist ein geklebter Streifen), finden die passende Punktekarte und überlegen, wie viele Streifen eine Kette oder eine Krone braucht.',
      routine: 'Kronen anpassen: Jedes Kind misst mit einem Wollfaden den Kopf eines Partners und legt den Faden gerade auf den Tisch. Dann legt es Papierstreifen der Länge nach am Faden entlang, bis er bedeckt ist, und zählt: „Ich brauche sechs Streifen.“ Mit Kinderschere und Kleber wird die Krone gebastelt und aufprobiert. Passt sie? Zwei Kinder vergleichen: Wessen Krone braucht mehr Streifen?',
      note: {
        mistake: 'Die Kinder vergleichen die Ketten nach dem Augenschein, statt zu zählen. Beim Zählen tippen sie einen Ring doppelt an oder überspringen einen in der Mitte. Bei der Kette mit Lücke zählen sie nur die vorhandenen Ringe und nicht die, die noch fehlen. Bei der Punktekarte nehmen sie die, die am vollsten aussieht.',
        words: 'Sag: „Ein Ring ist ein Streifen, zu einem Kreis geklebt.“ Frag: „Wie viele Ringe hat die gelbe Kette? Zähl mit dem Finger und tipp jeden Ring nur einmal an.“ Bei der Lücke: „Wie viele Streifen brauchen wir noch, bis die Kette fertig ist?“ Lass die Kinder echte Streifen legen, wenn sie unsicher sind.',
        watch: 'Das leichtere Blatt vergleicht zwei Ketten (welche hat mehr Ringe?), lässt die Ringe einer Kette zählen und die passende Punktekarte ankreuzen; dazu malt das Kind etwas, das es basteln möchte. Das Blatt für alle hat dazu eine Kette mit Lücke: Wie viele Ringe braucht sie ganz? Das schwerere Blatt hat andere Zahlen und fragt, wie viele Streifen zwei Kronen brauchen. Die Zahlen bleiben klein, etwa bis 8. Du liest jede Aufgabe vor.',
      },
    },
    'K:what-to-share-online#foto-name-tonaufnahme': {
      title: 'Foto, Name, Tonaufnahme: Darf man das zeigen?',
      objective: 'Die Kinder entscheiden an Situationen, ob man ein Foto, einen Namen oder eine Tonaufnahme zeigen oder weitergeben darf. Sie lernen die Regel: Erst fragen, und ein Nein gilt.',
      routine: 'Die Pappkamera: Ihr bastelt aus einer kleinen Schachtel eine Kamera. Ein Kind will ein anderes „fotografieren“ und muss zuerst fragen: „Darf ich ein Foto von dir machen?“ Das andere Kind darf Ja oder Nein sagen; ein Nein gilt, ohne Begründung. Spielt mehrere Runden, auch mit Nein. Dann eine echte Situation: Du möchtest ein Lied der Gruppe aufnehmen. Du fragst alle Kinder, und wer nicht will, wird nicht aufgenommen.',
      note: {
        mistake: 'Die Kinder denken, ein Foto von sich selbst dürfe man überall zeigen. Beim Freund, der hinfällt und weint, finden sie das Foto für den Familienchat lustig. Den Namen der Freundin in einem Internetspiel halten sie für harmlos. Manche meinen, wenn ein Erwachsener etwas will, müsse man Ja sagen.',
        words: 'Sag: „Bevor man ein Foto, einen Namen oder eine Aufnahme weitergibt, fragt man das Kind, um das es geht. Wenn es Nein sagt, gilt das.“ Frag: „Wie würdest du dich fühlen, wenn alle ein Foto sehen, auf dem du weinst?“ Sag: „Deinen Namen und wo du wohnst, tippst du nie allein ins Internet. Frag immer zuerst einen Erwachsenen aus deiner Familie oder die Erzieherin.“',
        watch: 'Das leichtere Blatt hat vier Situationen mit grünem Haken oder rotem Kreuz (etwa Paul will kein Foto, Bilder im Flur, zu denen alle Ja gesagt haben) und ein Bild „Ich frage zuerst“. Das Blatt für alle hat sechs Situationen, auch zur Tonaufnahme und zum Foto für Oma. Das schwerere Blatt fragt außerdem nach Name und Wohnort in einem Spiel und lässt malen, wen man fragt. Du liest jede Situation vor, die Kinder entscheiden.',
      },
    },

    // ---------------------------------------------------------------- Vorschule: dek-unser-kindergarten
    'K:birds-eye-view#schatzkarte': {
      title: 'Schatzkarte: Ich zeichne unseren Raum von oben',
      objective: 'Die Kinder erkennen Dinge von oben, etwa Topf, Auto, Bett, Ball und Tasse, lesen einen einfachen Raumplan, finden den Schatz unter dem Ding mit dem roten Kreuz und zeichnen einen eigenen Plan.',
      routine: 'Das Schuhkarton-Zimmer: In einem Schuhkarton steht ein kleines Zimmer aus Spielzeug: ein Puppenbett, ein Spielzeugauto, ein Tisch aus einer Streichholzschachtel. Die Kinder schauen von oben hinein: Wie sieht das Bett von oben aus? Dann versteckst du einen Glitzerstein unter einem Ding und zeichnest einen Plan mit rotem Kreuz. Ein Kind sucht nach dem Plan. Danach sucht ihr im Gruppenraum einen echten Schatz nach einem großen Plan.',
      note: {
        mistake: 'Die Kinder kennen die Dinge nur von der Seite: Den runden Topf halten sie von oben für einen Teller oder einen Ball. Weil alles grau ist, hilft keine Farbe. Auf dem Plan finden sie das Kreuz, merken aber nicht, unter welchem Ding es liegt. Beim eigenen Plan malen sie Dinge von der Seite, den Tisch mit Beinen.',
        words: 'Frag: „Wenn du ein Vogel wärst und von oben schaust, was siehst du dann?“ Sag: „Von oben sieht man nur das Dach eines Dings, keine Beine.“ Beim Plan: „Wo ist das rote Kreuz? Welches Ding steht dort?“ Lass die Kinder ihren Plan einem Partner geben: „Findet er deinen Schatz?“',
        watch: 'Das leichtere Blatt lässt drei Dinge von oben erkennen (etwa Topf, Auto, Bett) und einen Tisch von oben malen. Das Blatt für alle hat zwei Dinge von oben und einen Raumplan, auf dem das Kind den Schatz unter dem Ding mit dem roten Kreuz findet. Das schwerere Blatt hat schwierigere Dinge (etwa Ball, Tasse), einen Plan und einen eigenen Raumplan mit Schatz, den ein Partner suchen soll. Die Bilder sind grau: Die Kinder erkennen die Form.',
      },
    },

    // ---------------------------------------------------------------- Klasse 1: su1-wir-sind-eine-klasse
    '1:meet-tell-share-feelings#gefuehle-zeigen': {
      title: 'Gefühle zeigen: Wie fühle ich mich heute?',
      objective: 'Die Kinder erkennen an Gesichtern die Gefühle froh, wütend, traurig und ängstlich, ordnen Situationen einem Gefühl zu und sagen oder schreiben, wie sie sich heute fühlen und warum: „Ich bin …, weil …“',
      routine: 'Der Gefühle-Spiegel: Jedes Kind bekommt einen Handspiegel, oder zwei Kinder sitzen sich gegenüber. Du nennst ein Gefühl, die Kinder machen das Gesicht und schauen hin: Wie sehen meine Augenbrauen bei wütend aus, wie mein Mund bei traurig? Dann erzählst du kurze Situationen, etwa: Jemand tritt deinen Turm um. Die Kinder zeigen das Gesicht. Zum Schluss eine Gefühlsrunde: „Ich bin heute …, weil …“; wer nicht mag, sagt „weiter“.',
      note: {
        mistake: 'Die Kinder verwechseln wütend und ängstlich, weil beide Gesichter angespannt aussehen. Bei Tim, der vordrängelt und über Ali lacht, wählen manche froh, weil jemand lacht, statt auf Ali zu schauen. Beim eigenen Gefühl wählen fast alle froh, weil sie glauben, das werde erwartet.',
        words: 'Sag: „Alle Gefühle sind erlaubt. Auch wütend und traurig.“ Frag: „Woran erkennst du das Gefühl? Schau auf die Augen und den Mund.“ Bei den Situationen: „Wie fühlt sich das Kind, dem das passiert?“ Hilf beim Satz: „Ich bin froh, weil …“ Kinder, die noch nicht schreiben, sagen den Satz, und du schreibst ihn auf.',
        watch: 'Das leichtere Blatt hat vier Gesichter zum Benennen; dann kreist das Kind das Gesicht ein, das heute zu ihm passt, und ergänzt „Ich bin …, weil …“, lautgetreu geschrieben oder diktiert. Das Blatt für alle ordnet dazu drei Situationen einem Gefühl zu (etwa den umgetretenen Turm). Das schwerere Blatt hat vier Situationen, fragt, was hilft, wenn man traurig ist, und lässt zwei weil-Sätze schreiben. Erzählt ein Kind etwas Belastendes, sprich später allein mit ihm.',
      },
    },
  },
};
