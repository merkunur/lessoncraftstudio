'use strict';
/**
 * Hinweise für Erzieherinnen, Deutsch, Kita-Themen (grade P, 3 bis 6 Jahre): die sieben Angebote, die C3 (2026-12-17)
 * zu laufenden Themenwochen hinzufügt (Gefühle, Beim Bäcker, Im Weltall, Freundschaft, Gesund essen, Sommer).
 * Jedes Angebot nennt genau die Blätter, die die Woche zeigt (Liste: lcs-stage-d/stage-f/vorschule-de/notes-c3/
 * lessons-dema.json), und ist aus dem geschrieben, was diese Blätter drucken. Form wie de-theme-p.js: title, objective,
 * routine, week (eine Zeile je Tag), check (die Zeile im Beobachtungsbogen), note { mistake, words, watch }.
 * Die Kinder lesen und schreiben nicht: Du liest vor, die Kinder zeigen, sagen, kreuzen an und malen.
 */
const points = {};
function add(key, title, objective, routine, week, check, mistake, words, watch) {
  points[key] = { title, objective, routine, week, check, note: { mistake, words, watch } };
}

// ───────────── 3. Gefühle: Sprache ─────────────
add('K:big-questions#grosse-fragen-gefuehle',
  'Große Fragen: Was ist Glück? Was macht mich froh?',
  'Die Kinder denken im Stuhlkreis über große Fragen nach (Was ist Glück? Was macht mich froh? Warum sind Menschen verschieden?), sagen einen eigenen Gedanken, hören anderen zu und malen.',
  'Philosophier-Runde im Stuhlkreis: In der Mitte liegt ein glatter Glücksstein. Du fragst: „Was ist Glück?“ Wer den Stein hält, sagt einen Gedanken, die anderen hören zu. Danach holt jedes Kind ein Ding aus dem Raum, das es froh macht (Kuscheltier, Ball, Buch), und legt es in die Mitte. Frag: „Macht das alle froh? Warum nicht?“',
  ['Philosophier-Runde: Was ist Glück? Der Glücksstein geht reihum, jeder Gedanke zählt.',
    'Arbeitsblatt (das leichtere): „Was ist Glück?“ vorlesen, malen, erzählen.',
    'Froh-Mitte: Was mich froh macht; macht es alle froh?',
    'Arbeitsblatt (für alle): zwei Fragen, zwei Bilder.',
    'Gedanken-Galerie: Bilder aufhängen, jedes Kind erzählt zu einem.'],
  'Sagt einen eigenen Gedanken zu einer großen Frage und hört den Gedanken der anderen zu',
  'Die Kinder suchen die richtige Antwort und schauen dich dabei an, oder sie sagen nach, was das Kind vor ihnen gesagt hat. Bei „Warum sind Menschen verschieden?“ zeigen Kinder auf das Aussehen eines anderen Kindes.',
  'Sag: „Bei großen Fragen gibt es keine falsche Antwort. Ich will wissen, was du denkst.“ Frag nach: „Wie meinst du das?“ „Wer denkt etwas anderes?“ „Woran merkst du, dass du froh bist?“',
  'Das leichtere Blatt hat eine Frage, „Was ist Glück?“, und ein Feld zum Malen. Das Blatt für alle hat zwei Fragen: „Warum sind Menschen verschieden?“ und „Was macht mich froh?“. Du liest jede Frage vor und schreibst unter das Bild, was das Kind dazu sagt. Unterschiede sind etwas Gutes (Sprachen, Lieblingsessen); kein Kind wird vorgeführt. Achte darauf, wer einen eigenen Gedanken sagt: Die Dreijährigen zeigen und malen, die Älteren sagen „weil …“.');

// ───────────── 12. Beim Bäcker: Mathe ─────────────
add('K:plan-count-measure#rezept-mengen',
  'Wir planen: Wie viele Äpfel braucht der Apfelkuchen?',
  'Die Kinder planen wie in der Backstube: Sie prüfen eins zu eins, ob für jedes Kind ein Becher da ist, finden die Punktekarte mit so vielen Punkten wie Äpfeln im Rezept und vergleichen, welche Papierkette am längsten ist.',
  'Rezept mit Punkten: Auf einer großen Rezeptkarte stehen statt Zahlen Punkte, fünf Punkte bei den Äpfeln. Die Kinder waschen die Hände und legen echte Äpfel in die Schüssel, zu jedem Punkt einen Apfel, und zeigen auf den Punkt. Dann legst du einen Apfel zu viel hinein: Stimmt es noch? Geschnitten wird später, das machst du.',
  ['Rezept mit Punkten: echte Äpfel abzählen, zu jedem Punkt ein Apfel.',
    'Tisch decken: Für jedes Kind ein Becher; fehlt einer?',
    'Arbeitsblatt: Becher, Äpfel, Papierketten.',
    'Papierketten kleben und nebeneinanderlegen: Welche ist am längsten?',
    'Apfelkuchen nach der Punktekarte backen (Allergien klären).'],
  'Prüft eins zu eins, ob es reicht, und findet die Punktekarte mit gleich vielen Punkten',
  'Die Kinder kreuzen die Punktekarte mit den meisten Punkten an, weil viel Kuchen gut ist, oder zählen Äpfel doppelt. Bei den Bechern schauen sie, ob die Reihe gleich lang aussieht, statt jedem Kind einen Becher zuzuordnen.',
  'Sag: „Zu jedem Kind ein Becher. Zieh einen Strich vom Kind zum Becher.“ Bei den Äpfeln: „Zeig auf jeden Apfel und zähl laut. Jetzt such die Karte mit genauso vielen Punkten.“ Bei den Ketten: „Welche ist am längsten? Leg den Finger an jeden Ring.“',
  'Das Blatt der Woche ist das Blatt für alle: Vier Kinder und vier Becher, ein lachendes Gesicht heißt ja, ein trauriges nein. Dann zwei Apfelkuchen mit fünf und drei Äpfeln und je drei Punktekarten, drei Papierketten mit verschieden vielen Ringen und zum Schluss ein Feld: Male eine Papierkette, die länger ist als deine Hand. Es gibt keine Ziffern; du liest vor. Achte darauf, wer jeden Apfel nur einmal antippt.');

// ───────────── 17. Im Weltall: Sprache ─────────────
add('K:big-questions#grosse-fragen-himmel',
  'Große Fragen unterm Sternenhimmel: Was ist Zeit?',
  'Die Kinder denken über große Fragen nach: Was ist Zeit? Können Tiere denken? Sie sagen, was sie meinen, hören anderen zu und malen ihre Gedanken.',
  'Eine Minute Stille: Ihr sitzt im abgedunkelten Raum unter dem Sternentuch, in der Mitte steht eine Sanduhr. Alle sind still, bis der Sand durchgelaufen ist. Dann fragst du: „Wie lang war das? Kann man Zeit sehen? Kann man sie hören?“ Du zeigst mit der Taschenlampe und einem Ball: Die Erde dreht sich einmal, dann ist ein Tag und eine Nacht vorbei.',
  ['Eine Minute Stille mit der Sanduhr: Wie lang war das?',
    'Arbeitsblatt (das leichtere): „Was ist Zeit?“ vorlesen, malen.',
    'Lang oder kurz: Ein Lied singen, auf einem Bein stehen, bis zehn zählen; was dauert länger?',
    'Arbeitsblatt (für alle): zwei Fragen, zwei Bilder.',
    'Gedankenkreis: Jedes Kind erzählt zu seinem Bild.'],
  'Sagt einen eigenen Gedanken zu einer großen Frage und begründet ihn mit „weil“',
  'Die Kinder antworten mit der Uhr: „Zeit ist, wenn es acht Uhr ist.“ Das ist ein guter Anfang, aber sie bleiben dort stehen. Bei „Können Tiere denken?“ erzählen viele nur von ihrem Haustier, ohne zu sagen, was sie meinen.',
  'Sag: „Hier gibt es keine falsche Antwort.“ Frag weiter: „Und wenn es keine Uhr gäbe, wäre dann keine Zeit?“ „Woran merkst du, dass Zeit vergeht?“ Beim Tier: „Woran merkst du, dass dein Hund etwas denkt?“ „Wer meint etwas anderes?“',
  'Das leichtere Blatt hat eine Frage, „Was ist Zeit?“. Das Blatt für alle hat zwei: „Können Tiere denken?“ und noch einmal „Was ist Zeit?“; wer beide Blätter malt, darf beim zweiten Mal etwas Neues malen. Zeit lässt sich schwer malen: Eine Uhr, ein Baby und eine Oma, Tag und Nacht oder ein Kind, das wartet, sind gute Bilder. Schreib unter jedes Bild, was das Kind sagt.');

// ───────────── 19. Freundschaft: Sprache ─────────────
add('K:big-questions#grosse-fragen-freundschaft',
  'Große Fragen: Was ist ein guter Freund?',
  'Die Kinder denken darüber nach, was einen guten Freund ausmacht. Die Älteren sagen mit Daumen hoch oder runter, was sie meinen, und begründen es: Ist Teilen immer gut? Können Tiere traurig sein?',
  'Freundschaftsnetz im Stuhlkreis: Du hältst ein Wollknäuel und sagst: „Ein guter Freund ist jemand, der …“ Dann hältst du den Faden fest und rollst das Knäuel einem Kind zu. Es sagt seinen Satz und rollt weiter, bis ein Netz entsteht. Zum Schluss Daumen-Runde: Du stellst eine Frage, alle zeigen Daumen hoch oder runter, zwei Kinder sagen warum.',
  ['Freundschaftsnetz: Mit dem Wollknäuel sagt jedes Kind, was ein guter Freund ist.',
    'Arbeitsblatt (das leichtere): vorlesen, malen.',
    'Daumen-Runde: Ist Teilen immer gut? Daumen hoch oder runter, dann sagen zwei Kinder warum.',
    'Arbeitsblatt (das schwerere, Vorschulkinder): Daumen ankreuzen, malen.',
    'Freundschaftsbuch: Bilder sammeln, erzählen.'],
  'Sagt, was einen guten Freund ausmacht, und begründet eine eigene Meinung',
  'Die Kinder nennen nur einen Namen („Mein Freund ist Ben“) statt zu sagen, was ein guter Freund tut. Bei Daumen hoch oder runter zeigen sie, was die Nachbarin zeigt.',
  'Frag: „Was macht Ben, dass er ein guter Freund ist?“ Sag: „Du darfst etwas anderes denken als die anderen. Sag uns, warum.“ Bei „Ist Teilen immer gut?“: „Gibt es etwas, das du nicht teilen möchtest?“ Bei Tieren: „Woran merkst du, dass ein Tier traurig ist?“',
  'Das leichtere Blatt hat eine Frage, „Was ist ein guter Freund?“, und ein Malfeld. Das schwerere hat zuerst zwei Fragen mit Daumen hoch (ja) und Daumen runter (nein): „Ist Teilen immer gut?“ und „Können Tiere traurig sein?“, dann wieder „Was ist ein guter Freund?“ zum Malen. Jede Meinung zählt, wenn das Kind sagt, warum; du liest alles vor. Achte darauf, wer bei seinem Daumen bleibt, wenn andere anders zeigen.');

add('K:helping-others#ich-bin-pate',
  'Wir sind Paten: Wer braucht Hilfe, und was hilft?',
  'Die Kinder erkennen, wer Hilfe braucht und was hilft: einem Kind aufhelfen, das hingefallen ist, Kaputtes kleben, Futter für das Tierheim sammeln. Sie zählen gesammelte Futterdosen an einer Strichliste und helfen als Paten einem jüngeren Kind.',
  'Hilfe-Kiste im Stuhlkreis: In einer Kiste liegen ein Pflaster, ein Kleber, eine leere Futterdose und ein Taschentuch. Du beschreibst eine Situation: „Lena ist hingefallen.“ „Das Spielzeugauto ist kaputt.“ „Der Hund im Tierheim hat Hunger.“ Ein Kind holt, was hilft, und spielt die Hilfe mit dir vor. Danach sucht sich jedes Vorschulkind ein jüngeres Patenkind für die Woche.',
  ['Hilfe-Kiste: eine Situation hören, das Passende holen und die Hilfe vorspielen.',
    'Arbeitsblatt (das leichtere): ankreuzen, eine Hilfe malen.',
    'Patentag: Die Großen helfen beim Anziehen und Händewaschen.',
    'Arbeitsblatt (für alle): ankreuzen, Striche zählen, malen.',
    'Rückschau: Wem hast du geholfen? Wer hat dir geholfen?'],
  'Erkennt, wer Hilfe braucht, und nennt oder zeigt eine passende Hilfe',
  'Die Kinder kreuzen das Bild an, das ihnen am besten gefällt, etwa die spielenden Kinder, statt das Kind, das Hilfe braucht. Bei der Strichliste zählen sie die Dosen auf dem Bild statt der Striche, oder sie zählen einen Strich doppelt.',
  'Frag: „Wer von den Kindern braucht jetzt Hilfe? Woran siehst du das?“ Dann: „Was würdest du tun?“ Bei der Strichliste: „Jede Dose ist ein Strich. Tipp jeden Strich einmal an und zähl.“',
  'Das leichtere Blatt hat zwei Fragen: Wer braucht Hilfe? (ein Kind mit Buch, ein Kind, das hingefallen ist, Kinder, die spielen) und Was braucht der Hund im Tierheim? (Kerze, Sonnenbrille, Futter). Das Blatt für alle fragt dazu: Was hilft, wenn ein Spielzeug kaputt ist? (Birne, Socke, Kleber) und hat eine Strichliste mit drei Strichen und drei Punktekarten. Du liest alle Fragen vor.');

// ───────────── 20. Gesund essen: Natur und Forschen ─────────────
add('K:food-from-around-the-world#essen-aus-aller-welt',
  'Essen aus aller Welt: Womit isst man das?',
  'Die Kinder lernen, dass Menschen mit verschiedenen Dingen essen: mit Löffel, Gabel, Stäbchen oder mit der Hand, und dass jede Art richtig ist. Sie kreuzen an, womit man ein Essen oft isst, und malen ihr Lieblingsessen.',
  'Besteck-Tisch: Auf dem Tisch liegen Löffel, Gabel, Messer, Stäbchen und eine Tasse, daneben eine Schale gekochter Reis und kleine Brezelstücke. Vorher fragst du nach Allergien, alle waschen die Hände. Die Kinder probieren, wer möchte: Reis mit Stäbchen, dann mit dem Löffel, die Brezel mit der Hand. Frag: „Womit geht es am besten? Womit esst ihr zu Hause?“',
  ['Besteck-Tisch: Reis mit Stäbchen und Löffel probieren, Brezel mit der Hand.',
    'Arbeitsblatt (das leichtere): Brezel und Reis.',
    'Familien erzählen: Was esst ihr gern, und womit?',
    'Arbeitsblatt (für alle): Spaghetti, Brezel, Suppe.',
    'Weltfrühstück: probieren und sagen, womit man es isst.'],
  'Sagt, womit man ein Essen oft isst, und weiß, dass Menschen verschieden essen',
  'Die Kinder suchen das Ding, mit dem sie selbst essen; finden sie es nicht (beim Reis gibt es keine Gabel), kreuzen sie irgendetwas an, etwa die Tasse. Manche finden Essen mit der Hand oder mit Stäbchen komisch und lachen darüber.',
  'Sag: „Menschen essen mit Löffel, Gabel, Stäbchen oder mit der Hand. Alles ist richtig.“ Frag bei jedem Bild: „Womit isst man das oft?“ Bei der Tasse: „Kann man aus einer Tasse Spaghetti essen?“ Wer zu Hause mit Stäbchen oder mit der Hand isst, darf zeigen, wie das geht, wenn er möchte.',
  'Das leichtere Blatt hat zwei Essen: Brezel (Löffel, Tasse, Hand) und Reis in der Schale (Stäbchen, Tasse, Messer). Das Blatt für alle hat drei: Spaghetti (Tasse, Messer, Gabel), Brezel (Tasse, Hand, Löffel) und Suppe (Löffel, Messer, Gabel). Du nennst jedes Essen und jedes Ding, bevor die Kinder ankreuzen. Gefragt ist, womit man es oft isst. Dann malt jedes Kind sein Lieblingsessen.');

// ───────────── 35. Sommer, Sonne, Wasser: Mathe ─────────────
add('K:plan-count-measure#picknick-planen',
  'Wir planen ein Picknick: Reichen die Becher?',
  'Die Kinder planen ein Picknick: Sie ordnen jedem Kind einen Becher zu und sagen, ob die Becher reichen, finden die Punktekarte mit so vielen Punkten wie Äpfeln, dann die längste Papierkette, und malen eine Kette, die länger ist als ihre Hand.',
  'Picknick auf der Decke im Garten: Auf der Decke sitzen Kuscheltiere. Ein Kind stellt vor jedes Kuscheltier einen Becher. Reicht es? Dann kommt noch ein Kuscheltier dazu: Jetzt fehlt ein Becher, wer merkt es? Zum Schluss legt ihr zwei Papierketten nebeneinander und messt sie an einer Kinderhand: Welche ist länger?',
  ['Picknickdecke: Für jedes Kuscheltier ein Becher; reicht es, fehlt einer?',
    'Arbeitsblatt (das leichtere): Becher, Ketten.',
    'Papierkette basteln: Jedes Kind klebt Ringe, bis seine Kette länger ist als seine Hand.',
    'Echtes Picknick: Becher eins zu eins verteilen.',
    'Ketten-Weg: Alle Ketten aneinander; reichen sie bis zur Tür?'],
  'Ordnet eins zu eins zu und sagt, ob es reicht; vergleicht Längen',
  'Die Kinder schauen, ob die Reihe der Becher so lang aussieht wie die Reihe der Kinder, statt jedem Kind einen Becher zuzuordnen. Bei den Ketten nehmen sie die, die oben steht, oder sie zählen die Ringe nicht.',
  'Sag: „Zu jedem Kind ein Becher. Zieh einen Strich vom Kind zum Becher. Bleibt ein Kind übrig?“ Lachendes Gesicht heißt ja, trauriges Gesicht heißt nein. Bei den Ketten: „Welche ist am längsten? Fahr mit dem Finger an den Ringen entlang.“',
  'Das Blatt der Woche: Erst ordnen die Kinder jedem Kind einen Becher zu (lachendes Gesicht heißt ja, trauriges nein), dann kreuzen sie die Punktekarte mit so vielen Punkten wie Äpfeln an, dann finden sie die längste Papierkette und malen eine Kette, die länger ist als ihre Hand. Reichen auf dem Blatt die Becher, zeig beim Picknick auf der Decke auch den Fall, in dem ein Becher fehlt. Es gibt keine Ziffern; du liest alles vor. Achte darauf, wer Striche zieht und wer nur schätzt.');

module.exports = { loc: 'de', points };
