/**
 * lit-de-3c.js — the texts and facts of Batch DE-3c (German Klasse 3 Deutsch, Daily Teaching System Stage F-3,
 * 2026-12-07; lines de-3-220 … de-3-225 and de-3-243 … de-3-253): talking in class (Klassenrat, Ich-Botschaften,
 * discussing, giving reasons, asking back, du or Sie), planning and revising a story (the tension curve, the group
 * plan, suspense, the checklist, the writing conference, the fair copy) and reporting and describing (the report, the
 * reader, the lost object, the procedure, spoken and written language).
 *
 * Every text is original (written for this batch). Every closed item rests on a fact stated here AND read again by the
 * gate (qa/verify-f-de-3c.js), which holds its own reading and never trusts this file.
 */
'use strict';

/* ================================================================ G3-691 Klassenrat */
/** example concerns: [sentence, kind] (lob, problem, vorschlag) */
const ANLIEGEN = [
  ['Elif hat mir in der Pause geholfen, als ich hingefallen bin. Das fand ich sehr nett.', 'lob'],
  ['Jonas hat mir sein Lineal geliehen, als ich meins vergessen hatte. Danke, Jonas!', 'lob'],
  ['Die Tischgruppe am Fenster hat heute ganz leise gearbeitet. Das hat mir gefallen.', 'lob'],
  ['Mats hat den neuen Jungen in der Pause mitspielen lassen. Das war freundlich.', 'lob'],
  ['Lea hat mir die Hausaufgabe noch einmal erklärt. Jetzt verstehe ich sie.', 'lob'],
  ['Unser Ordnungsdienst hat die Leseecke heute besonders schön aufgeräumt.', 'lob'],
  ['In der Garderobe liegen jeden Tag Jacken auf dem Boden. Ich trete oft darauf.', 'problem'],
  ['Beim Fußballspielen in der Pause gibt es fast jeden Tag Streit um den Ball.', 'problem'],
  ['In der Leseecke ist es oft so laut, dass ich nicht lesen kann.', 'problem'],
  ['Mein Radiergummi ist schon zum dritten Mal von meinem Tisch verschwunden.', 'problem'],
  ['Beim Anstellen vor der Turnhalle drängeln sich immer einige Kinder vor.', 'problem'],
  ['Die Stifte in der Malkiste sind fast alle kaputt oder leer.', 'problem'],
  ['Wir könnten jeden Freitag eine Geschichte vorlesen, die ein Kind ausgesucht hat.', 'vorschlag'],
  ['Wie wäre es, wenn wir ein Beet im Schulgarten anlegen?', 'vorschlag'],
  ['Wir könnten einen Plan machen, welche Klasse an welchem Tag auf den Fußballplatz darf.', 'vorschlag'],
  ['Wie wäre es, wenn wir am letzten Schultag vor den Ferien zusammen frühstücken?', 'vorschlag'],
  ['Wir könnten eine Kiste für Fundsachen in unsere Klasse stellen.', 'vorschlag'],
  ['Wie wäre es, wenn jede Woche zwei Kinder die Pflanzen gießen?', 'vorschlag'],
];
const ANLIEGEN_KINDS = { lob: 'Lob', problem: 'Problem', vorschlag: 'Vorschlag' };

/* ================================================================ G3-692 Ich-Botschaften */
/** quarrel scenes: the Du-Botschaft, the thing in the scene (a colour library picture or a drawing), the weil-brick,
 * the wish-brick (each names the thing of its own scene, so each brick fits one scene only) and a model answer */
const STREIT = [
  { id: 'stift', du: 'Du nimmst immer meinen Stift!', pic: 'classroom/pencil', thing: 'Stift',
    weil: 'ich meinen Stift gerade selbst zum Schreiben brauche', wish: 'du mich fragst, bevor du meinen Stift nimmst',
    answer: 'Das wusste ich nicht. Ich frage dich beim nächsten Mal, bevor ich deinen Stift nehme.' },
  { id: 'mitspielen', du: 'Du lässt mich nie mitspielen!', pic: 'toys/ball', thing: 'Ball',
    weil: 'ich auch gern mit dir Ball spielen möchte', wish: 'ich morgen beim Ballspielen mitmachen darf',
    answer: 'Du hast recht, das war nicht fair. Morgen spielst du in unserer Mannschaft mit.' },
  { id: 'bild', du: 'Du lachst immer über meine Bilder!', drawn: 'bild', thing: 'Bild',
    weil: 'ich mir mit meinem Bild viel Mühe gegeben habe', wish: 'du nicht mehr über meine Bilder lachst',
    answer: 'Entschuldigung, ich wollte dich nicht kränken. Dein Bild hat schöne Farben.' },
  { id: 'turm', du: 'Du machst immer meinen Turm kaputt!', pic: 'toys/blocks', thing: 'Turm',
    weil: 'ich lange an meinem Turm gebaut habe', wish: 'du beim Spielen auf meinen Turm aufpasst',
    answer: 'Das tut mir leid. Ich helfe dir, den Turm wieder aufzubauen.' },
  { id: 'lesen', du: 'Du störst mich immer beim Lesen!', pic: 'classroom/book', thing: 'Buch',
    weil: 'ich in der Lesezeit in Ruhe lesen möchte', wish: 'du in der Lesezeit leise bist',
    answer: 'Oh, das habe ich nicht gemerkt. Ich flüstere jetzt nur noch.' },
  { id: 'platz', du: 'Du nimmst mir immer meinen Platz weg!', pic: 'classroom/chair', thing: 'Stuhl',
    weil: 'ich mich auf meinen Platz im Sitzkreis gefreut habe', wish: 'du dir einen anderen Platz im Sitzkreis suchst',
    answer: 'Ich wusste nicht, dass das dein Platz ist. Ich setze mich woanders hin.' },
  { id: 'muetze', du: 'Du versteckst immer meine Mütze!', pic: 'clothing/beanie', thing: 'Mütze',
    weil: 'ich nach der Pause lange nach meiner Mütze suchen muss', wish: 'du meine Mütze an meinem Haken hängen lässt',
    answer: 'Das sollte nur ein Spaß sein. Ich höre damit auf, versprochen.' },
];
const GEFUEHLE = ['traurig', 'enttäuscht', 'gekränkt', 'verletzt', 'genervt', 'ausgeschlossen', 'wütend', 'gestört'];

/* ================================================================ G3-693 Diskutieren */
/** a class discussion: the question, then contributions [name, text, onTopic] */
const DISKUSSION = [
  { id: 'spielkiste', frage: 'Soll unsere Klasse eine Pausenspielkiste anschaffen?', beitraege: [
    ['Lena', 'Ich finde, wir sollten eine Spielkiste anschaffen. Dann haben alle Kinder in der Pause etwas zum Spielen.', true],
    ['Ben', 'Ich stimme Lena zu, weil viele Kinder in der Pause nur herumstehen.', true],
    ['Aylin', 'Gestern war ich mit meiner Oma im Schwimmbad. Das Wasser war ganz schön kalt.', false],
    ['Jonas', 'Ich sehe das anders, weil die Spiele in der Kiste bestimmt schnell kaputtgehen.', true],
    ['Mia', 'Weiß eigentlich jemand, was es heute zum Mittagessen gibt?', false],
    ['Emil', 'Dazu möchte ich ergänzen, dass wir eine Liste machen können, wer die Kiste aufräumt.', true],
  ] },
  { id: 'beet', frage: 'Soll jede Klasse ein Beet im Schulgarten bekommen?', beitraege: [
    ['Nele', 'Ich finde ein Beet gut. Dann können wir sehen, wie Bohnen und Kresse wachsen.', true],
    ['Paul', 'Ich sehe das anders, weil in den Sommerferien niemand die Pflanzen gießen kann.', true],
    ['Tim', 'Mein Fahrrad hat seit gestern einen Platten.', false],
    ['Sara', 'Dazu möchte ich ergänzen, dass vielleicht Eltern in den Ferien gießen könnten.', true],
    ['Leon', 'Am Wochenende spielt mein Lieblingsverein gegen Bremen.', false],
    ['Ida', 'Ich stimme Nele zu, weil man am Beet auch Bienen und Käfer beobachten kann.', true],
  ] },
  { id: 'vorlesen', frage: 'Soll es in unserer Klasse jeden Freitag eine Vorlesestunde geben?', beitraege: [
    ['Merve', 'Ich bin dafür, weil wir dann viele neue Bücher kennenlernen.', true],
    ['Finn', 'Ich sehe das anders, weil manche Kinder nicht gern vor der Klasse lesen.', true],
    ['Noah', 'Meine Katze hat heute Nacht auf meinem Kopfkissen geschlafen.', false],
    ['Clara', 'Dazu möchte ich ergänzen, dass man auch zu zweit vorlesen könnte.', true],
    ['Ali', 'Habt ihr gesehen, dass es draußen schneit?', false],
    ['Lotta', 'Ich stimme Finn zu, weil ich beim Vorlesen immer ganz aufgeregt bin.', true],
  ] },
];
/** the starters of the Beitragsleiter (from the lowest rung) */
const LEITER = ['Ich habe eine Frage zu dem, was … gesagt hat: …', 'Dazu möchte ich ergänzen, dass …', 'Ich sehe das anders, weil …', 'Ich stimme … zu, weil …'];

/* ================================================================ G3-694 Meinung begründen */
/** a school question and statements [text, side] (dafuer, dagegen, kein) */
const MEINUNG = [
  { id: 'freitag', frage: 'Sollen am Freitag die Hausaufgaben ausfallen?', saetze: [
    ['Am Wochenende haben wir dann mehr Zeit für unsere Familie.', 'dafuer'],
    ['Nach einer langen Schulwoche sind viele Kinder müde.', 'dafuer'],
    ['Viele Kinder haben am Freitagnachmittag Sport oder Musik.', 'dafuer'],
    ['Ohne Hausaufgaben vergessen wir über das Wochenende, was wir geübt haben.', 'dagegen'],
    ['Mit den Hausaufgaben üben wir noch einmal, was wir in der Woche gelernt haben.', 'dagegen'],
    ['Am Montag müssen wir dann umso mehr üben.', 'dagegen'],
    ['In der Mensa gibt es am Freitag oft Nudeln.', 'kein'],
    ['Mein Lieblingsfach ist Sport.', 'kein'],
  ] },
  { id: 'regen', frage: 'Sollen wir in der Pause im Klassenzimmer bleiben dürfen, wenn es regnet?', saetze: [
    ['Im Klassenzimmer werden unsere Sachen nicht nass.', 'dafuer'],
    ['Bei Regen ist der Schulhof rutschig.', 'dafuer'],
    ['Drinnen können wir in Ruhe Brettspiele spielen.', 'dafuer'],
    ['Nach dem Sitzen im Unterricht brauchen wir frische Luft und Bewegung.', 'dagegen'],
    ['Mit Regenjacke und Gummistiefeln kann man auch draußen spielen.', 'dagegen'],
    ['Im Klassenzimmer wird es in der Pause schnell laut.', 'dagegen'],
    ['Regenwürmer kommen bei Regen aus der Erde.', 'kein'],
    ['Meine Gummistiefel sind gelb.', 'kein'],
  ] },
  { id: 'klassentier', frage: 'Soll unsere Klasse ein Klassentier bekommen?', saetze: [
    ['Wir lernen, für ein Tier zu sorgen.', 'dafuer'],
    ['Ein Tier in der Klasse macht viele Kinder froh.', 'dafuer'],
    ['Wir können jeden Tag beobachten, wie ein Tier lebt.', 'dafuer'],
    ['Manche Kinder sind gegen Tierhaare allergisch.', 'dagegen'],
    ['In den Ferien ist niemand in der Schule, der das Tier füttert.', 'dagegen'],
    ['In einem Klassenzimmer ist es für ein Tier oft zu laut.', 'dagegen'],
    ['Mein Onkel hat einen großen Garten.', 'kein'],
    ['Elefanten sind die größten Landtiere.', 'kein'],
  ] },
];
const SIDE_NAME = { dafuer: 'dafür', dagegen: 'dagegen', kein: 'kein Grund' };

/* ================================================================ G3-695 Nachfragen und zusammenfassen */
/** a child's contribution and three summaries [text, right] (the wrong two each contradict the contribution) */
const BEITRAEGE = [
  { id: 'ostsee', kind: 'ferien', who: 'Ole', text: 'In den Ferien war ich mit meinen Eltern an der Ostsee. Jeden Morgen haben wir am Strand Muscheln gesammelt. Am letzten Tag hat es so stark geregnet, dass wir im Ferienhaus Karten gespielt haben.', sums: [
    ['Du hast also erzählt, dass du an der Ostsee Muscheln gesammelt hast.', true],
    ['Du hast also erzählt, dass du in den Ferien in den Bergen gewandert bist.', false],
    ['Du hast also erzählt, dass es an der Ostsee jeden Tag geregnet hat.', false]] },
  { id: 'kaelbchen', kind: 'ferien', who: 'Hanna', text: 'Ich war in den Ferien bei meiner Tante auf dem Bauernhof. Ich durfte jeden Abend die Kälbchen füttern. Am liebsten mochte ich das kleinste, es heißt Flocke.', sums: [
    ['Du hast also erzählt, dass du auf dem Bauernhof Kälbchen gefüttert hast.', true],
    ['Du hast also erzählt, dass du bei deiner Tante jeden Tag Pferde geritten bist.', false],
    ['Du hast also erzählt, dass Flocke das größte Kälbchen auf dem Hof ist.', false]] },
  { id: 'vogelhaus', kind: 'ferien', who: 'Can', text: 'In den Ferien habe ich mit meinem Opa ein Vogelhaus gebaut. Wir haben es an den Apfelbaum im Garten gehängt. Schon am nächsten Tag kam eine Meise.', sums: [
    ['Du hast also erzählt, dass du mit deinem Opa ein Vogelhaus gebaut hast.', true],
    ['Du hast also erzählt, dass ihr das Vogelhaus in einem Laden gekauft habt.', false],
    ['Du hast also erzählt, dass noch kein Vogel zu eurem Vogelhaus gekommen ist.', false]] },
  { id: 'kletterwald', kind: 'ausflug', who: 'Lina', text: 'Ich schlage vor, dass wir zum Schuljahresende in den Kletterwald fahren. Dort gibt es einen Parcours für Kinder ab acht Jahren. Mit dem Bus sind wir in einer halben Stunde da.', sums: [
    ['Du meinst also, dass wir zum Schuljahresende in den Kletterwald fahren sollen.', true],
    ['Du meinst also, dass wir zum Schuljahresende mit dem Zug in den Zoo fahren sollen.', false],
    ['Du meinst also, dass der Kletterwald nur für Kinder ab zwölf Jahren ist.', false]] },
  { id: 'planetarium', kind: 'ausflug', who: 'Theo', text: 'Ich möchte, dass wir ins Planetarium gehen. Dort sieht man an der Kuppel, wie die Sterne am Himmel stehen. Das passt gut zu unserem Thema Weltall.', sums: [
    ['Du meinst also, dass wir ins Planetarium gehen sollen, weil es zum Thema passt.', true],
    ['Du meinst also, dass wir uns nachts draußen die Sterne anschauen sollen.', false],
    ['Du meinst also, dass wir das Thema Weltall noch gar nicht hatten.', false]] },
  { id: 'bauernhof', kind: 'ausflug', who: 'Emma', text: 'Ich bin dafür, dass wir zum Bauernhof von Familie Krüger wandern. Dort können wir beim Melken zuschauen. Der Weg dauert zu Fuß nur eine Stunde.', sums: [
    ['Du meinst also, dass wir zum Bauernhof wandern und beim Melken zuschauen sollen.', true],
    ['Du meinst also, dass wir mit dem Bus zum Bauernhof von Familie Krüger fahren sollen.', false],
    ['Du meinst also, dass der Weg zum Bauernhof zu Fuß einen ganzen Tag dauert.', false]] },
  { id: 'feuerwasser', kind: 'spiel', who: 'Malik', text: 'Ich erkläre euch „Feuer, Wasser, Blitz“. Alle laufen in der Halle herum. Bei „Feuer“ lauft ihr zur Wand, bei „Wasser“ klettert ihr auf eine Bank. Bei „Blitz“ legt ihr euch flach auf den Boden.', sums: [
    ['Habe ich richtig verstanden, dass man bei jedem Ruf etwas anderes tun muss?', true],
    ['Habe ich richtig verstanden, dass man bei „Blitz“ schnell auf eine Bank klettert?', false],
    ['Habe ich richtig verstanden, dass bei diesem Spiel alle still auf ihrem Platz sitzen?', false]] },
  { id: 'stillepost', kind: 'spiel', who: 'Jule', text: 'Bei „Stille Post“ sitzen alle im Kreis. Das erste Kind flüstert seinem Nachbarn ein Wort ins Ohr. Das Wort geht so durch den ganzen Kreis. Das letzte Kind sagt laut, was es gehört hat.', sums: [
    ['Habe ich richtig verstanden, dass ein geflüstertes Wort durch den ganzen Kreis wandert?', true],
    ['Habe ich richtig verstanden, dass bei „Stille Post“ alle Kinder das Wort laut rufen?', false],
    ['Habe ich richtig verstanden, dass das erste Kind das Wort aufschreibt und herumzeigt?', false]] },
  { id: 'koffer', kind: 'spiel', who: 'Ben', text: 'Bei „Ich packe meinen Koffer“ nennt jedes Kind eine Sache. Vorher muss es alle Sachen wiederholen, die schon genannt wurden. Wer etwas vergisst, scheidet aus.', sums: [
    ['Habe ich richtig verstanden, dass jedes Kind alle Sachen wiederholt und eine neue dazu sagt?', true],
    ['Habe ich richtig verstanden, dass jedes Kind immer nur seine eigene Sache sagt?', false],
    ['Habe ich richtig verstanden, dass man die Sachen wirklich in einen echten Koffer packt?', false]] },
];
/** how a summary starts: what the child told, proposed or explained */
const SUM_START = { ferien: 'Du hast also erzählt, dass …', ausflug: 'Du meinst also, dass …', spiel: 'Habe ich richtig verstanden, dass …?' };
const BEITRAG_KINDS = { ferien: '{who} erzählt von den Ferien', ausflug: '{who} macht einen Vorschlag für den Ausflug', spiel: '{who} erklärt ein Spiel' };

/* ================================================================ G3-696 Du oder Sie */
/** the people (drawn): label, du or Sie, and the look of the drawing */
const PERSONEN = [
  { id: 'freundin', label: 'meine Freundin Lina', form: 'du', look: { age: 'child', skin: 's2', hair: 'braids', hairColor: 'blond', top: 'purple', bottom: 'skirt', bottomColor: 'navy' } },
  { id: 'opa', label: 'mein Opa', form: 'du', look: { age: 'elder', skin: 's2', hair: 'bald', hairColor: 'grey', top: 'green', glasses: true } },
  { id: 'bruder', label: 'mein kleiner Bruder', form: 'du', look: { age: 'toddler', skin: 's3', hair: 'short', hairColor: 'brown', top: 'yellow' } },
  { id: 'tante', label: 'meine Tante Gül', form: 'du', look: { age: 'adult', skin: 's4', hair: 'long', hairColor: 'black', top: 'teal', bottom: 'skirt', bottomColor: 'navy' } },
  { id: 'freund', label: 'mein Freund Jonas', form: 'du', look: { age: 'child', skin: 's5', hair: 'curly', hairColor: 'black', top: 'coral' } },
  { id: 'schulleiterin', label: 'die Schulleiterin Frau Weber', form: 'Sie', look: { age: 'adult', skin: 's1', hair: 'bun', hairColor: 'blond', top: 'blue', bottom: 'skirt', bottomColor: 'dark', glasses: true } },
  { id: 'busfahrer', label: 'der Busfahrer', form: 'Sie', look: { age: 'adult', skin: 's3', hair: 'cap', hairColor: 'dark', top: 'navy', beard: true } },
  { id: 'verkaeuferin', label: 'die Verkäuferin in der Bäckerei', form: 'Sie', look: { age: 'adult', skin: 's6', hair: 'puffs', hairColor: 'black', top: 'coral', apron: '#F7F4EE' } },
  { id: 'arzt', label: 'der Kinderarzt Dr. Brandt', form: 'Sie', look: { age: 'adult', skin: 's2', hair: 'short', hairColor: 'grey', top: '#FFFFFF', stetho: true } },
  { id: 'lehrerin', label: 'meine Lehrerin Frau Berg', form: 'Sie', look: { age: 'adult', skin: 's3', hair: 'long', hairColor: 'brown', top: 'green', bottom: 'skirt', bottomColor: 'navy' } },
  { id: 'zahnarzt', label: 'mein Zahnarzt Dr. Sommer', form: 'Sie', look: { age: 'adult', skin: 's1', hair: 'short', hairColor: 'dark', top: '#FFFFFF', glasses: true } },
  { id: 'nachbarskind', label: 'das Nachbarskind Mia', form: 'du', look: { age: 'child', skin: 's6', hair: 'puffs', hairColor: 'black', top: 'yellow', bottom: 'skirt', bottomColor: 'denim' } },
  { id: 'freundjonas', label: 'der Freund von Jonas, Paul', form: 'du', look: { age: 'child', skin: 's1', hair: 'short', hairColor: 'blond', top: 'blue' } },
  { id: 'nachbarin', label: 'die Nachbarin Frau Kaya', form: 'Sie', look: { age: 'elder', skin: 's4', hair: 'bun', hairColor: 'grey', top: 'lilac', bottom: 'skirt', bottomColor: 'navy' } },
];
/** the one request in two forms (the same words, only du or Sie) */
const BITTEN = [
  { id: 'helfen', du: 'Hallo! Kannst du mir bitte helfen?', sie: 'Guten Tag! Können Sie mir bitte helfen?' },
  { id: 'tasche', du: 'Hallo! Kannst du mir bitte meine Tasche halten?', sie: 'Guten Tag! Können Sie mir bitte meine Tasche halten?' },
];
/** gap sentences: who is spoken to, the sentence with a gap ("_"), the du word and the Sie word */
const LUECKEN = [
  ['darf ich _ etwas fragen?', 'dich', 'Sie'],
  ['ich bringe _ das Buch morgen zurück.', 'dir', 'Ihnen'],
  ['ist das _ Regenschirm?', 'dein', 'Ihr'],
  ['danke für _ Hilfe!', 'deine', 'Ihre'],
  ['ich habe _ gestern im Park gesehen.', 'dich', 'Sie'],
  ['kann ich _ beim Tragen helfen?', 'dir', 'Ihnen'],
];
const ANREDE = { du: ['Opa', 'Lina', 'Mama', 'Jonas', 'Tante Gül', 'Papa'], sie: ['Frau Weber', 'Herr Schulz', 'Frau Kaya', 'Herr Dr. Brandt', 'Frau Özkan', 'Herr Fischer'] };
/** Stufe 3: one request for two people */
const ZWEI_PERSONEN = [
  { bitte: 'Du möchtest dir ein Buch über Pferde ausleihen.', du: 'deine Freundin Lina', sie: 'die Frau in der Bücherei' },
  { bitte: 'Du suchst den Weg zum Schwimmbad.', du: 'deinen Opa', sie: 'einen Mann an der Bushaltestelle' },
  { bitte: 'Du hast deine Trinkflasche vergessen und hast Durst.', du: 'deinen Freund Jonas', sie: 'die Schulsekretärin Frau Kaya' },
];

/* ================================================================ G3-697 Aufbau einer Erzählung */
/** three stories of six paragraphs (in order); the Höhepunkt is paragraph 4 (index 3) of each */
const GESCHICHTEN = [
  { id: 'bach', title: 'Der verschwundene Rucksack', peak: 3, parts: [
    'Am Mittwoch machte die Klasse 3b einen Ausflug in den Stadtwald. Die Sonne schien, und alle freuten sich auf den Bach. Paul trug seinen roten Rucksack. Darin waren sein Pausenbrot, eine Trinkflasche und seine Lieblingsmütze.',
    'Am Bach machten alle eine Pause. Paul stellte seinen Rucksack auf einen großen, nassen Stein am Ufer. Dann lief er mit Mia zu den Fröschen im Schilf.',
    'Als Frau Berg zum Weitergehen rief, war der Stein plötzlich leer. Paul suchte hinter den Büschen und unter der Holzbank. Der Rucksack war weg! Sein Herz klopfte immer schneller.',
    'Plötzlich zeigte Mia auf den Bach. „Da hängt etwas Rotes!“, rief sie. Der Rucksack war von einem nassen Stein gerutscht und hing an einem Ast über dem Wasser. Vorsichtig zog Paul ihn mit einem langen Stock heran.',
    'Der Rucksack war nur ein bisschen nass. Das Pausenbrot war in der Dose trocken geblieben, und auch die Mütze war noch da. Paul atmete erleichtert auf.',
    'Auf dem Rückweg trug Paul seinen Rucksack fest auf dem Rücken. „Den stelle ich nie wieder auf einen nassen Stein“, sagte er und lachte.',
  ] },
  { id: 'ziege', title: 'Die freche Ziege', peak: 3, parts: [
    'Am Freitag fuhr die Klasse 3a mit dem Bus zum Tierpark am Stadtrand. Lara hatte ihren blauen Rucksack mit dem Fuchs-Anhänger dabei. Darin steckte auch ihr Geldbeutel für ein Eis.',
    'Im Streichelzoo stellte Lara den Rucksack auf den Boden und holte eine Tüte mit Futter heraus. Plötzlich drängten sich die Ziegen um sie herum.',
    'Nach einer Weile wollte Lara weitergehen. Doch auf dem Boden lag kein Rucksack mehr. Sie schaute hinter jeden Futtertrog. Ihr Gesicht wurde ganz heiß.',
    'Plötzlich hörte sie ein lautes Meckern. Eine kleine Ziege zog den blauen Rucksack am Riemen hinter den Stall! „Halt, der gehört mir!“, rief Lara und rannte los.',
    'Der Tierpfleger kam ihr zu Hilfe. Er nahm der Ziege den Rucksack ab und gab ihn Lara zurück. Nur am Riemen waren ein paar Bissspuren.',
    'Am Abend erzählte Lara ihren Eltern von der frechen Ziege. Von da an behielt sie ihren Rucksack im Streichelzoo immer auf dem Rücken.',
  ] },
  { id: 'museum', title: 'Der Rucksack im Museum', peak: 3, parts: [
    'Am Dienstag besuchte die Klasse 3c das Naturkundemuseum in der Stadt. Ediz hatte seinen grünen Rucksack mit dem Dino-Aufnäher dabei. Am Morgen fuhren alle mit der Straßenbahn los.',
    'Im Museum bestaunten die Kinder das riesige Skelett eines Dinosauriers. Ediz stellte seinen Rucksack ab und zeichnete den langen Schwanz in sein Heft. Danach gingen alle in den Pausenraum, um zu frühstücken.',
    'Ediz griff nach hinten, aber da war kein Rucksack. Er suchte im Pausenraum und in der Garderobe. Ihm wurde plötzlich ganz flau im Magen. Hatte er ihn in der Straßenbahn vergessen?',
    'Plötzlich klingelte das Handy von Herrn Lorenz. Ein Museumswärter war am Telefon: „Bei dem Dinosaurier steht ein grüner Rucksack mit einem Dino darauf!“',
    'Ediz lief mit Herrn Lorenz zurück in den großen Saal. Da stand sein Rucksack, direkt neben dem Fuß des Dinosauriers.',
    'Beim Frühstück lachten alle. „Der Dinosaurier hat gut auf meinen Rucksack aufgepasst“, sagte Ediz und biss in sein Brot.',
  ] },
];

/* ================================================================ G3-698 Gruppenschreibplan */
/** a Reizwort with choice pictures for the figures and the place and three problems to choose from */
const REIZWOERTER = [
  { word: 'Gewitter', figuren: [['pets/dog', 'ein Hund'], ['pets/cat', 'eine Katze'], ['farm animals/horse', 'ein Pferd']],
    orte: [['camping/tent', 'im Zelt'], ['camping/cabin', 'in einer Hütte'], ['camping/forest', 'im Wald']],
    probleme: ['Das Zelt wird nass.', 'Der Hund hat Angst und läuft weg.', 'Ein Blitz schlägt ganz in der Nähe ein.'] },
  { word: 'Zauberstein', figuren: [['forest creatures/frog', 'ein Frosch'], ['forest creatures/owl', 'eine Eule'], ['forest creatures/fox', 'ein Fuchs']],
    orte: [['camping/river', 'am Fluss'], ['camping/mountain', 'auf dem Berg'], ['camping/forest', 'im Wald']],
    probleme: ['Der Zauberstein ist verschwunden.', 'Der Zauber geht schief.', 'Ein Tier will den Stein haben.'] },
  { word: 'verlaufen', figuren: [['forest creatures/squirrel', 'ein Eichhörnchen'], ['forest creatures/deer', 'ein Reh'], ['pets/dog', 'ein Hund']],
    orte: [['camping/forest', 'im Wald'], ['camping/mountain', 'auf dem Berg'], ['camping/lake', 'am See']],
    probleme: ['Der Weg ist plötzlich zu Ende.', 'Es wird schon dunkel.', 'Die Taschenlampe geht aus.'] },
];

/* ================================================================ G3-699 Spannend erzählen */
/** a dull model text (every sentence starts with Dann, the only verbs are gehen and sagen) and choose-the-verb items
 * [sentence with ___, right verb, two verbs the sentence rules out] */
const LANGWEILIG = [
  { id: 'keller', title: 'Das Geräusch im Keller', saetze: [
    'Dann ging Lea am Abend mit Tom in den Keller.',
    'Dann sagte Lea: „Hörst du das Geräusch?“',
    'Dann gingen die beiden langsam zum alten Regal.',
    'Dann sagte Tom: „Da hinten bewegt sich etwas!“',
    'Dann ging Lea ganz nah an das Regal heran.',
    'Dann ging die Katze Minka an ihnen vorbei.',
    'Dann sagten beide: „Puh, das ist ja nur Minka!“',
    'Dann gingen die drei wieder nach oben.'],
    indirekt: { 2: 'Dann sagte Lea, dass sie ein Geräusch hört.', 4: 'Dann sagte Tom, dass sich da hinten etwas bewegt.', 7: 'Dann sagten beide, dass das ja nur Minka ist.' },
    verben: [
      ['Leise ___ Lea die Kellertreppe hinunter, damit niemand sie hörte.', 'schlich', ['rannte', 'stampfte']],
      ['„Da ist etwas!“, ___ Tom so leise, dass nur Lea es hörte.', 'flüsterte', ['brüllte', 'rief']],
      ['So schnell sie konnte, ___ Minka die Treppe hinauf.', 'rannte', ['schlich', 'schlenderte']],
      ['„Hilfe!“, ___ Lea so laut, dass man es bis oben hörte.', 'schrie', ['flüsterte', 'murmelte']]] },
  { id: 'nachtwanderung', title: 'Die Nachtwanderung', saetze: [
    'Dann gingen die Kinder mit Herrn Weber in den dunklen Wald.',
    'Dann sagte Ben: „Ich sehe gar nichts mehr.“',
    'Dann gingen alle ganz dicht hintereinander.',
    'Dann sagte Emma: „Da leuchten zwei Augen!“',
    'Dann gingen alle ein Stück zurück.',
    'Dann ging ein Igel langsam über den Weg.',
    'Dann sagte Herr Weber: „Das ist doch nur ein Igel.“',
    'Dann gingen alle zurück zur Hütte.'],
    indirekt: { 2: 'Dann sagte Ben, dass er gar nichts mehr sieht.', 4: 'Dann sagte Emma, dass dort zwei Augen leuchten.', 7: 'Dann sagte Herr Weber, dass das doch nur ein Igel ist.' },
    verben: [
      ['Auf Zehenspitzen ___ Emma an dem Igel vorbei.', 'schlich', ['polterte', 'raste']],
      ['„Psst, ein Igel!“, ___ Ben seiner Freundin ins Ohr.', 'flüsterte', ['schrie', 'brüllte']],
      ['Vor Schreck ___ Emma laut auf.', 'schrie', ['flüsterte', 'murmelte']],
      ['Als es zu regnen begann, ___ alle, so schnell sie konnten, zur Hütte.', 'rannten', ['schlichen', 'schlenderten']]] },
  { id: 'nachbargarten', title: 'Der Ball im Nachbargarten', saetze: [
    'Dann ging Mira mit ihrem Bruder Anton in den Garten.',
    'Dann sagte Anton: „Wir spielen Fußball!“',
    'Dann ging der Ball über den hohen Zaun.',
    'Dann sagte Mira: „Oh nein, das ist der Garten von Herrn Grimm!“',
    'Dann gingen die beiden zum Gartentor von Herrn Grimm.',
    'Dann sagte Herr Grimm: „Sucht ihr vielleicht diesen Ball?“',
    'Dann sagte Mira: „Ja, danke!“',
    'Dann gingen die beiden zurück in ihren Garten.'],
    indirekt: { 2: 'Dann sagte Anton, dass sie Fußball spielen.', 4: 'Dann sagte Mira, dass das der Garten von Herrn Grimm ist.', 6: 'Dann fragte Herr Grimm, ob sie vielleicht diesen Ball suchen.', 7: 'Dann bedankte sich Mira bei Herrn Grimm.' },
    verben: [
      ['Ganz vorsichtig ___ Anton zum Gartentor, damit ihn niemand bemerkte.', 'schlich', ['stampfte', 'raste']],
      ['„Wo ist bloß der Ball?“, ___ Mira leise vor sich hin.', 'murmelte', ['brüllte', 'kreischte']],
      ['„Vorsicht, ein Hund!“, ___ Anton, so laut er konnte.', 'schrie', ['flüsterte', 'murmelte']],
      ['Mit dem Ball unter dem Arm ___ Mira, so schnell sie konnte, nach Hause.', 'rannte', ['schlich', 'schlenderte']]] },
];
/** the toolbox: three drawers */
const WERKZEUG = {
  anfaenge: ['Plötzlich', 'Kurz darauf', 'Am Abend', 'Nach einer Weile', 'Zum Glück', 'Vorsichtig', 'Auf einmal'],
  verben: [['rennen', 'rannte'], ['schleichen', 'schlich'], ['flüstern', 'flüsterte'], ['schreien', 'schrie'], ['murmeln', 'murmelte'], ['huschen', 'huschte'], ['rufen', 'rief'], ['stapfen', 'stapfte']],
  gefuehle: ['froh', 'erleichtert', 'ängstlich', 'mutig', 'neugierig', 'erschrocken', 'aufgeregt'],
};

/* ================================================================ G3-700 Erzähl-Checkliste */
/** the eight checklist questions (Stufe 1 asks the first four) */
const CHECK = [
  ['ueber', 'Hat die Geschichte eine passende Überschrift?'],
  ['einl', 'Sagt die Einleitung, wer, wo und wann?'],
  ['hoeh', 'Gibt es einen spannenden Höhepunkt?'],
  ['schluss', 'Ist der Schluss klar?'],
  ['praet', 'Steht alles im Präteritum?'],
  ['anf', 'Wechseln die Satzanfänge?'],
  ['rede', 'Gibt es wörtliche Rede?'],
  ['gef', 'Kommen Gefühle vor?'],
];
/** four drafts by children of the class, each with what the checklist finds (ja / nn = noch nicht) */
const ENTWUERFE = [
  { id: 'floss', author: 'Nina', title: 'Das Floß auf dem Badesee', text: 'Am Samstag fuhren Papa und ich an den Badesee. Dort bauten wir aus Ästen ein kleines Floß. Ich war sehr stolz darauf. Mit einer Schnur zogen wir es am Ufer entlang. Plötzlich reißt die Schnur. Das Floß treibt immer weiter auf den See hinaus. Ich bekomme große Angst.',
    keys: { ueber: 'ja', einl: 'ja', hoeh: 'ja', schluss: 'nn', praet: 'nn', anf: 'ja', rede: 'nn', gef: 'ja' } },
  { id: 'bello', author: 'Tarik', title: null, text: 'Ben und ich wollten am Samstag auf dem Bolzplatz Fußball spielen. Wir suchten den Ball. Wir fanden ihn nicht. Wir schauten unter die Bank. Wir sahen dann Bello mit dem Ball im Maul. Wir riefen: „Bello, gib den Ball her!“',
    keys: { ueber: 'nn', einl: 'ja', hoeh: 'nn', schluss: 'nn', praet: 'ja', anf: 'nn', rede: 'ja', gef: 'nn' } },
  { id: 'oma', author: 'Ella', title: 'Mein Besuch bei Oma', text: 'Ich besuchte meine Oma. Dann backten wir zusammen einen Apfelkuchen. Dann gingen wir in den Park. Dann fütterten wir die Enten. Dann spielten wir am Abend Karten. Dann fuhr ich mit Mama wieder nach Hause. Ich war ein bisschen traurig, aber auch froh, weil es so schön war.',
    keys: { ueber: 'ja', einl: 'nn', hoeh: 'nn', schluss: 'ja', praet: 'ja', anf: 'nn', rede: 'nn', gef: 'ja' } },
  { id: 'versteck', author: 'Mats', title: null, text: 'Meine Freundin Lina und ich spielten Verstecken. Lina zählte laut bis zwanzig. Ich kroch schnell in die alte Hundehütte. Auf einmal knackt es über mir. Das Dach der Hütte bricht ein Stück ab! Lina hört das Krachen und findet mich sofort. „Gefunden!“, ruft sie. Seitdem verstecke ich mich nur noch hinter dem Apfelbaum.',
    keys: { ueber: 'nn', einl: 'nn', hoeh: 'ja', schluss: 'ja', praet: 'nn', anf: 'ja', rede: 'ja', gef: 'nn' } },
];

/* ================================================================ G3-701 Schreibkonferenz */
/** feedback sentences: [text, helps] (a help is friendly and says exactly what; the others are not) */
const RUECKMELDUNGEN = [
  ['Dein Anfang ist spannend, weil du mit einem lauten Knall beginnst.', true],
  ['Mir gefällt, wie du beschreibst, dass Tim Angst hat.', true],
  ['Ich habe nicht verstanden, warum der Hund auf einmal weg war.', true],
  ['Mein Tipp: Schreib in der Einleitung, wo die Geschichte spielt.', true],
  ['Viele Sätze fangen mit „Dann“ an. Probier doch auch „Plötzlich“ oder „Kurz darauf“.', true],
  ['Die wörtliche Rede am Schluss macht deine Geschichte lebendig.', true],
  ['Das ist langweilig.', false],
  ['Deine Geschichte ist doof.', false],
  ['Meine Geschichte ist viel besser.', false],
  ['Ich mag keine Geschichten über Hunde.', false],
  ['Das hätte ich ganz anders geschrieben.', false],
];

/* ================================================================ G3-702 Reinschrift */
/** short stories of three paragraphs: the sentences in order and the sentence (1-based) that starts the Hauptteil and the
 * Schluss */
const REIN = [
  { id: 'schneemann', title: 'Der Schneemann', saetze: [
    'Am Sonntag lag endlich Schnee, und Jan und seine Schwester Ida liefen sofort in den Garten.',
    'Zuerst rollten sie eine große Kugel für den Bauch.', 'Dann setzten sie eine kleinere Kugel als Kopf darauf.', 'Plötzlich rutschte der Kopf herunter und zerbrach.', 'Ida formte schnell einen neuen Kopf und drückte ihn fest an.',
    'Am Abend stand ein stolzer Schneemann mit einer Möhrennase im Garten.', 'Jan und Ida tranken in der Küche einen warmen Kakao.'], breaks: [2, 6] },
  { id: 'kuchen', title: 'Der Kuchen für Mama', saetze: [
    'Am Samstag hatte Mama Geburtstag.', 'Lotta und Papa wollten ihr heimlich einen Kuchen backen.',
    'Sie rührten Mehl, Eier, Zucker und Butter zu einem Teig.', 'Lotta durfte die Schokoladenstückchen hineinwerfen.', 'Während der Kuchen im Ofen war, deckten sie den Tisch.', 'Doch auf einmal roch es verbrannt!', 'Zum Glück war nur der Rand ein bisschen schwarz.',
    'Am Nachmittag aß Mama ein großes Stück und sagte: „Das ist der beste Kuchen der Welt!“'], breaks: [3, 8] },
  { id: 'hallenbad', title: 'Der Ring im Hallenbad', saetze: [
    'Am Freitag fuhr die Klasse 3b ins Hallenbad.', 'Emil hatte zum ersten Mal seine neue Taucherbrille dabei.', 'Er freute sich schon die ganze Woche darauf.',
    'Im Wasser übte er, mit offenen Augen zu tauchen.', 'Auf dem Boden des Beckens entdeckte er etwas Glänzendes.', 'Er tauchte noch einmal hinunter und holte einen Ring herauf.', 'Der Ring gehörte der Schwimmlehrerin, die ihn schon lange gesucht hatte.',
    'Auf der Rückfahrt im Bus erzählte Emil allen von seinem Fund.', 'Er war ein bisschen stolz.'], breaks: [4, 8] },
];

/* ================================================================ G3-703 Bericht */
/** the names and the day change from copy to copy; the pictures show the same accident */
const BERICHT_VARIANTEN = [
  { kind: 'Tim', helfer: 'Ela', lehrerin: 'Frau Brandt', tag: 'Dienstag', klasse: '3a', andererTag: 'Freitag' },
  { kind: 'Jonas', helfer: 'Mira', lehrerin: 'Frau Yilmaz', tag: 'Montag', klasse: '3b', andererTag: 'Mittwoch' },
  { kind: 'Luca', helfer: 'Sophie', lehrerin: 'Frau Keller', tag: 'Donnerstag', klasse: '3c', andererTag: 'Dienstag' },
  { kind: 'Emil', helfer: 'Lina', lehrerin: 'Frau Wagner', tag: 'Mittwoch', klasse: '3a', andererTag: 'Montag' },
];
/** the W-questions with the right answer and two the pictures and the note rule out ({k} child, {h} helper, {l}
 * teacher, {t} day, {a} other day) */
const W_FRAGEN = [
  ['Wer', 'Wer hat sich verletzt?', '{k}', ['{h}', '{l}']],
  ['Was', 'Was ist passiert?', '{k} ist hingefallen und hat sich das Knie aufgeschürft.', ['{k} ist vom Klettergerüst gefallen und hat sich den Arm gebrochen.', '{k} ist mit {h} zusammengestoßen und hat eine Beule am Kopf.']],
  ['Wann', 'Wann ist es passiert?', 'am {t} in der großen Pause', ['am {a} nach der Schule', 'am {t} im Sportunterricht']],
  ['Wo', 'Wo ist es passiert?', 'auf dem Schulhof', ['in der Turnhalle', 'im Klassenzimmer']],
  ['Wie', 'Wie ist es passiert?', 'Beim Fangenspielen ist {k} über eine Schultasche gestolpert.', ['Beim Klettern ist {k} vom obersten Balken abgerutscht.', 'Beim Ballspielen hat {h} {k} aus Versehen umgestoßen.']],
  ['Warum', 'Warum ist {k} gestolpert?', 'Eine Schultasche lag mitten auf dem Weg.', ['Auf dem Schulhof war es nach dem Regen sehr glatt.', '{k} hatte die Schnürsenkel nicht zugebunden.']],
  ['Folgen', 'Welche Folgen hatte der Unfall?', '{h} holte {l}. {l} klebte {k} ein Pflaster auf das Knie.', ['Ein Krankenwagen kam und brachte {k} ins Krankenhaus.', '{k} ging allein ins Klassenzimmer und weinte dort lange.']],
];
/** the gap report (Stufe 1): the text with [gaps]; the word box is the words of the gaps */
const LUECKENBERICHT = 'Am [{t}] spielten die Kinder in der großen Pause auf dem [Schulhof] Fangen. Dabei stolperte [{k}] über eine [Schultasche], die mitten auf dem Weg lag. Er fiel hin und schürfte sich das [Knie] auf. [{h}] holte die Pausenaufsicht [{l}]. Sie klebte ein [Pflaster] auf die Wunde.';
/** the mentor report with words that do not belong in a report (Stufe 2) */
const MUSTERBERICHT = 'Am {t} spielten die Kinder der Klasse {c} in der großen Pause auf dem Schulhof Fangen. Dabei stolperte {k} plötzlich über eine Schultasche. Die Tasche lag mitten auf dem Weg. {k} fiel schrecklich hin und schürfte sich das Knie auf. Ich hatte solche Angst! {h} holte die Pausenaufsicht {l}. {l} klebte ein Pflaster auf das Knie.';
const STREICHEN = { weg: ['plötzlich', 'schrecklich', 'Ich hatte solche Angst!'], bleibt: ['in der großen Pause', 'Schulhof', 'Pflaster', 'Knie'] };

/* ================================================================ G3-704 Leser bedenken */
const AUSFLUEGE = [
  { id: 'zoo', name: 'Unser Klassenausflug in den Zoo', pics: ['zoo animals/elephant', 'zoo animals/giraffe', 'birds/penguin', 'zoo animals/meerkat'],
    fakten: ['Am Dienstag sind wir mit dem Bus in den Zoo gefahren. Der Bus fuhr um 8 Uhr an der Schule ab.', 'Der Eintritt kostet für Kinder 4 Euro.', 'Wir haben Elefanten, Giraffen, Pinguine und Erdmännchen gesehen.', 'Mittags haben wir am Spielplatz ein Picknick gemacht.', 'Am Nachmittag hat es geregnet. Zum Glück hatten wir Regenjacken dabei.'] },
  { id: 'bauernhof', name: 'Unser Klassenausflug auf den Bauernhof', pics: ['farm animals/cow', 'farm animals/goat', 'farm animals/pig', 'farm animals/chick'],
    fakten: ['Am Donnerstag sind wir mit dem Fahrrad zum Bauernhof gefahren. Die Fahrt dauerte eine halbe Stunde.', 'Der Eintritt kostet für Kinder 3 Euro.', 'Wir haben Kühe gemolken, Ziegen gefüttert, Schweine beobachtet und kleine Küken gestreichelt.', 'Mittags gab es frische Milch und Brot.', 'Im Stall war es schmutzig. Zum Glück hatten wir Gummistiefel an.'] },
];
const LESER_FRAGEN = ['Wie war es?', 'Was kostet der Eintritt?', 'Welche Tiere gibt es?', 'Wie hast du dich gefühlt?', 'Wie kommt man hin?', 'Was sollte man mitnehmen?', 'Was war dein schönstes Erlebnis?'];

/* ================================================================ G3-705 Fundsache */
const FARBEN = ['rot', 'blau', 'grün', 'gelb'];
/** the drawn colours of the objects */
const FARBE_HEX = { rot: '#D9483B', blau: '#3E7CC9', grün: '#4E9F4A', gelb: '#F2C230' };
const FUND_WOERTER = ['rund', 'eckig', 'groß', 'klein', 'weich', 'gestreift', 'gepunktet', 'einfarbig'];
const FINDER = [['Lea', '3b'], ['Ben', '3a'], ['Aylin', '3c'], ['Noah', '3b'], ['Mila', '3a'], ['Jan', '3c']];

/* ================================================================ G3-706 Vorgangsbeschreibung */
/** the six steps in their one order: the drawing and the sentence brick */
const KRESSE = [
  { id: 'watte', brick: 'Lege Watte in eine flache Schale.' },
  { id: 'nass', brick: 'Gieße etwas Wasser auf die Watte, bis sie ganz nass ist.' },
  { id: 'samen', brick: 'Streue die Kressesamen auf die nasse Watte.' },
  { id: 'fenster', brick: 'Stelle die Schale auf eine helle Fensterbank.' },
  { id: 'giessen', brick: 'Gieße die kleinen Pflanzen jeden Tag mit etwas Wasser.' },
  { id: 'ernten', brick: 'Schneide die Kresse nach etwa einer Woche mit einer Schere ab.' },
];
const KRESSE_MATERIAL = ['eine flache Schale', 'Watte', 'Wasser', 'Kressesamen', 'eine kleine Gießkanne', 'eine Schere'];
const REIHENFOLGE = ['Zuerst', 'Dann', 'Danach', 'Anschließend', 'Jeden Tag', 'Zum Schluss'];

/* ================================================================ G3-707 Gesprochen und geschrieben */
/** a child tells about the sports day; the spoken words (the marks of spoken language to circle) and words that are
 * fine in writing too; the start of the written report; three spoken sentences to rewrite */
const SPORTFEST = [
  { id: 'staffel', who: 'Jonas', girl: false, topic: 'den Staffellauf', bubbles: [
    'Also, äh, beim Sportfest, da ham wir den Staffellauf gemacht, und dann …',
    '… und dann hat der Malte den Stab, äh, der is ihm runtergefallen.',
    'Und dann sind wir halt trotzdem voll schnell gerannt.',
    'Am Ende ham wir echt den zweiten Platz gemacht. Und dann gab’s für jeden so ’ne Medaille.'],
    spoken: ['äh', 'ham', 'is', 'halt', 'voll schnell', '’ne'], fine: ['Sportfest', 'Staffellauf', 'Stab', 'gerannt', 'Platz', 'Medaille'],
    written: 'Beim Sportfest am Freitag liefen wir den Staffellauf. Beim zweiten Wechsel fiel Malte der Stab herunter.',
    extra: '„echt“ fällt weg; „den zweiten Platz gemacht“ wird zu „belegten den zweiten Platz“; „so ’ne Medaille“ wird zu „eine Medaille“; vor Namen steht kein Artikel („Malte“).',
    rewrite: ['Und dann sind wir halt trotzdem voll schnell gerannt.', 'Am Ende ham wir echt den zweiten Platz gemacht.', 'Und dann gab’s für jeden so ’ne Medaille.'] },
  { id: 'weitsprung', who: 'Sophie', girl: true, topic: 'den Weitsprung', bubbles: [
    'Ähm, also ich war beim Weitsprung, und dann bin ich so angelaufen, und …',
    '… und dann bin ich, äh, am Balken abgesprungen.',
    'Ich bin voll weit gesprungen, so drei Meter oder so.',
    'Die Frau Mertens hat gesagt, das is Rekord. Und dann ham alle geklatscht, voll laut halt.'],
    spoken: ['ähm', 'äh', 'voll weit', 'is', 'ham', 'halt'], fine: ['Weitsprung', 'Balken', 'gesprungen', 'Meter', 'Rekord', 'geklatscht'],
    written: 'Beim Sportfest machte ich beim Weitsprung mit. Ich nahm einen langen Anlauf und sprang am Balken ab.',
    extra: '„so drei Meter oder so“ wird zu „etwa drei Meter“; vor Namen steht kein Artikel („Frau Mertens“); was jemand gesagt hat, steht in Anführungszeichen: Frau Mertens sagte: „Das ist ein Rekord!“',
    rewrite: ['Ich bin voll weit gesprungen, so drei Meter oder so.', 'Die Frau Mertens hat gesagt, das is Rekord.', 'Und dann ham alle geklatscht, voll laut halt.'] },
  { id: 'sackhuepfen', who: 'Luis', topic: 'das Sackhüpfen', bubbles: [
    'Und dann beim Sackhüpfen, äh, da war ich mit dem Tom, also wir …',
    '… der Tom is dauernd umgefallen.',
    'Und ich halt auch, das war voll lustig.',
    'Und dann ham wir uns einfach wieder hochgerappelt und sind ins Ziel gehüpft. Am Ende hat der Tom so: „Nochmal!“'],
    spoken: ['äh', 'is', 'halt', 'voll lustig', 'ham'], fine: ['Sackhüpfen', 'umgefallen', 'wieder', 'Ziel', 'gehüpft'],
    written: 'Beim Sportfest traten Tom und ich beim Sackhüpfen gegeneinander an. Tom fiel immer wieder um.',
    extra: '„einfach“ fällt weg; „hochgerappelt“ wird zu „standen wieder auf“; vor Namen steht kein Artikel („Tom“); „hat der Tom so: …“ wird zu „rief Tom: „Nochmal!““.',
    rewrite: ['Und ich halt auch, das war voll lustig.', 'Und dann ham wir uns einfach wieder hochgerappelt und sind ins Ziel gehüpft.', 'Am Ende hat der Tom so: „Nochmal!“'] },
];

module.exports = { ANLIEGEN, ANLIEGEN_KINDS, STREIT, GEFUEHLE, DISKUSSION, LEITER, MEINUNG, SIDE_NAME, BEITRAEGE, BEITRAG_KINDS,
  SUM_START, PERSONEN, BITTEN, LUECKEN, ANREDE, ZWEI_PERSONEN, GESCHICHTEN, REIZWOERTER, LANGWEILIG, WERKZEUG, CHECK, ENTWUERFE,
  RUECKMELDUNGEN, REIN, BERICHT_VARIANTEN, W_FRAGEN, LUECKENBERICHT, MUSTERBERICHT, STREICHEN, AUSFLUEGE, LESER_FRAGEN,
  FARBEN, FARBE_HEX, FUND_WOERTER, FINDER, KRESSE, KRESSE_MATERIAL, REIHENFOLGE, SPORTFEST };
