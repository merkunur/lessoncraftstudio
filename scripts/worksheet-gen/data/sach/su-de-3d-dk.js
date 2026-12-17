/**
 * German texts of the Klasse-3 dk pages of Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17), part A: the
 * English dk-g3, dk-g3-health, dk-g2, dk-social-3 and dk-social-2 layouts made German by germanK / germanTwin
 * (types/_shared/su-de-k-german.js). Each entry maps every printed source text to its German; a page with a source text
 * missing here refuses, it never prints the source. LOESUNG_DK holds the German teacher page («Lösung») of each type whose
 * source build has none. Read by data/sach/su-de-3d-german.js; nothing else reads this file.
 *
 * German facts changed on purpose (each also said on the teacher page where it matters):
 *  - inches become centimetres (G3-582 pendulum strings 30 / 23 / 15 / 8 cm, G3-583 distances, G3-594 length): the class
 *    measures, the page names the unit; no number on the page depends on the inch.
 *  - G3-601: deer, foxes and turtles become Rehe, Füchse und Kröten (the German Krötenwanderung); the wildlife bridge is a
 *    Grünbrücke, the tunnel a Amphibientunnel with Leitzäunen.
 *  - G3-607: 911 becomes 112; the window as the second way out is where one waits for the Feuerwehr, never a jump.
 *  - G3-623: the city council is the Gemeinderat, the Supreme Court the Bundestag (the Bundesverfassungsgericht ran past the row), the governor the
 *    Ministerpräsident, city workers the Gemeindeverwaltung with its Bauhof; the crossing guard a Schülerlotse.
 *  - G3-860 (twin of G3-625): the line «The United States» becomes «Deutschland» with three German events of 1860-1940.
 *  - G3-862 (twin of G2-622): the United States become Germany (Autos and Flugzeuge out, Kakao, Bananen, Kaffee in); the
 *    US map in the middle becomes the outline of Germany (data/sach/de-outline.js).
 */
'use strict';
const path = require('path');
const K = require('./su-de-k-german.js');
const WGD = path.join(__dirname, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WGD] }));

const WL = { 'writing lines': 'Schreiblinien' };
const WB = { 'Word bank:': 'Wörter:' };
const LETTERS = Object.fromEntries('ABCDEFG'.split('').map((x) => [x, x]));
const clean = (s) => String(s).replace(/\s+/g, ' ').trim();

/* ================================================================ dk-g3 */
const FORCE_SCENES = {
  'Two children pull a rope. Both pull equally hard.': 'Zwei Kinder ziehen an einem Seil. Beide ziehen gleich stark.',
  'Two children push a box from opposite sides. One pushes much harder.': 'Zwei Kinder schieben eine Kiste von zwei Seiten. Ein Kind schiebt viel stärker.',
  'A foot kicks a ball that was sitting still.': 'Ein Fuß tritt gegen einen Ball, der ruhig dalag.',
  'A child pulls a wagon hard. Only a small force pulls back on it.': 'Ein Kind zieht kräftig einen Bollerwagen. Nur eine kleine Kraft hält ihn zurück.',
  'A book rests on a table.': 'Ein Buch liegt auf einem Tisch.',
  'A bag hangs from a hook.': 'Eine Tasche hängt an einem Haken.',
};
const FORCE_ID = { tug: 'Two children pull a rope. Both pull equally hard.', box: 'Two children push a box from opposite sides. One pushes much harder.', kick: 'A foot kicks a ball that was sitting still.', wagon: 'A child pulls a wagon hard. Only a small force pulls back on it.', book: 'A book rests on a table.', bag: 'A bag hangs from a hook.' };

const GERMAN_DK = {
  /* ---------------------------------------------------------------- G3-581 Kräfte im Gleichgewicht */
  'G3-581': { labels: { ...WL, ...FORCE_SCENES,
    balanced: 'im Gleichgewicht', unbalanced: 'nicht im Gleichgewicht', 'stays still': 'bleibt in Ruhe', 'starts to move': 'kommt in Bewegung',
    'Draw an arrow on each picture for every push or pull. A stronger push or pull gets a longer arrow.': 'Zeichne in jedes Bild für jedes Schieben oder Ziehen einen Pfeil. Eine stärkere Kraft bekommt einen längeren Pfeil.',
    'The book does not fall because the table': 'Das Buch fällt nicht herunter, weil der Tisch', 'The two forces on the book are': 'Die Kräfte auf das Buch sind', ', so it stays still.': ', darum bleibt es liegen.',
  } },
  /* ---------------------------------------------------------------- G3-582 Das Pendel (cm) */
  'G3-582': { labels: { ...WL,
    'Tie a washer to a string. Hold the top of the string still. Pull the washer out to the side the same small distance every time, and let go. Count the swings for 15 seconds. One swing = over and back.':
      'Binde eine Metallscheibe an einen Faden. Halte das obere Ende ruhig. Zieh die Scheibe jedes Mal gleich weit zur Seite und lass los. Zähle 15 Sekunden lang die Schwingungen. Eine Schwingung = hin und zurück.',
    'Tie a washer to a string. Hold the top of the string still. Pull the washer out to the side the same small distance every time, and let go. Use the same washer for every string. Count the swings for 15 seconds. One swing = over and back.':
      'Binde eine Metallscheibe an einen Faden. Halte das obere Ende ruhig. Zieh die Scheibe jedes Mal gleich weit zur Seite und lass los. Nimm für jeden Faden dieselbe Scheibe. Zähle 15 Sekunden lang die Schwingungen. Eine Schwingung = hin und zurück.',
    '12-inch string': 'Faden 30 cm', '6-inch string': 'Faden 15 cm', '9-inch string': 'Faden 23 cm', '12 inches': '30 cm', '9 inches': '23 cm', '6 inches': '15 cm',
    'swings in 15 seconds': 'Schwingungen in 15 Sekunden', 'trial 1': 'Versuch 1', 'trial 2': 'Versuch 2', 'trial 3': 'Versuch 3',
    'Were the three counts close to each other?': 'Waren die drei Zahlen nah beieinander?', yes: 'ja', no: 'nein',
    'Draw your pendulum. Show one swing with an arrow: over and back.': 'Male dein Pendel. Zeige eine Schwingung mit einem Pfeil: hin und zurück.',
    'Test the 12-inch string first. Then write your prediction. Then test the 6-inch string.': 'Teste zuerst den Faden mit 30 cm. Schreibe dann deine Vermutung auf. Teste danach den Faden mit 15 cm.',
    string: 'Faden', 'middle count': 'mittlere Zahl', 'Put the three counts in order. The middle one is the middle count.': 'Ordne die drei Zahlen der Größe nach. Die mittlere ist die mittlere Zahl.',
    'Before we test it: I predict the 6-inch string will swing': 'Vor dem Test: Ich vermute, der Faden mit 15 cm schwingt', 'times.': 'Mal.', 'Its middle count was': 'Seine mittlere Zahl war', 'swings.': 'Schwingungen.',
    'My prediction was:': 'Meine Vermutung war:', close: 'nah dran', 'not close': 'nicht nah dran',
    'Put the three counts in order. The middle one is the middle count. Color each bar up to its middle count.': 'Ordne die drei Zahlen der Größe nach. Die mittlere ist die mittlere Zahl. Male jede Säule bis zu ihrer mittleren Zahl aus.',
    'When the string is shorter,': 'Wenn der Faden kürzer ist,', 'it swings': 'schwingt er', 'A 3-inch string would swing': 'Ein Faden mit 8 cm schwingt wohl', about: 'etwa',
  } },
  /* ---------------------------------------------------------------- G3-583 Reibung bremst (cm) */
  'G3-583': { labels: { ...WL,
    'Lean a board on one book to make a low ramp. Start the car at the top of the board every time, and let it roll down by itself (no push). Measure in inches how far it goes past the end of the board.':
      'Lehne ein Brett an ein Buch: Das ist eine flache Rampe. Setze das Auto jedes Mal oben auf das Brett und lass es von allein hinunterrollen (nicht anschieben). Miss in Zentimetern, wie weit es hinter dem Brett noch rollt.',
    surface: 'Boden', 'distance (inches)': 'Strecke (cm)', 'tile floor': 'Fliesenboden', carpet: 'Teppich', 'The car went farther on:': 'Das Auto ist weiter gerollt auf:', 'the same': 'gleich weit',
    'Draw the ramp. Mark where the car stopped on each surface.': 'Male die Rampe. Zeichne ein, wo das Auto auf jedem Boden hielt.',
    'trial 1': 'Versuch 1', 'trial 2': 'Versuch 2', 'trial 3': 'Versuch 3', 'middle distance': 'mittlere Strecke', sandpaper: 'Schleifpapier',
    'Put the three distances in order. The middle one is the middle distance.': 'Ordne die drei Strecken der Größe nach. Die mittlere ist die mittlere Strecke.',
    'The car went farthest on': 'Am weitesten ist das Auto gerollt auf', because: 'weil', 'middle distance (inches)': 'mittlere Strecke (cm)',
    'Put the three distances in order: the middle one is the middle distance. Round it to the nearest 10 inches and color up to that line. If it went past 160, color to the top and write the number on the bar.':
      'Ordne die drei Strecken der Größe nach: Die mittlere ist die mittlere Strecke. Runde sie auf 10 cm und male bis zu dieser Linie aus. Ist es weiter als 160 cm gerollt, male bis oben und schreibe die Zahl an die Säule.',
    'Friction is a force that': 'Reibung ist eine Kraft, die', 'The car went the shortest': 'Am kürzesten war die', 'distance on': 'Strecke auf',
  } },
  /* ---------------------------------------------------------------- G3-584 Luftballon-Tricks */
  'G3-584': { labels: { ...WL,
    'Rub the balloon on a wool sweater or scarf for 10 seconds. Then hold it close to each thing. Do not touch it.': 'Reibe den Luftballon 10 Sekunden lang an einem Wollpullover oder Wollschal. Halte ihn dann nah an jedes Ding. Berühre es nicht.',
    test: 'Versuch', 'what happened': 'was passiert ist', 'a rubbed balloon near tiny bits of paper': 'ein geriebener Ballon nah an kleinen Papierschnipseln', 'moved toward': 'kam näher',
    'moved away': 'ging weg', 'did not move': 'bewegte sich nicht', 'a rubbed balloon near a thin stream of tap water': 'ein geriebener Ballon nah an einem dünnen Wasserstrahl aus dem Hahn',
    'a rubbed balloon near another rubbed balloon': 'ein geriebener Ballon nah an einem anderen geriebenen Ballon', 'my prediction': 'meine Vermutung',
    'a balloon we did NOT rub, near tiny bits of paper': 'ein Ballon, den wir NICHT gerieben haben, nah an Papierschnipseln', 'What happened when we did not rub the balloon?': 'Was ist passiert, als wir den Ballon nicht gerieben haben?',
    'When I rubbed the balloon,': 'Als ich den Ballon gerieben habe,', 'This happened because': 'Das ist passiert, weil',
  } },
  /* ---------------------------------------------------------------- G3-594 Mehlwürmer */
  'G3-594': { labels: { ...WL, ...WB,
    date: 'Datum', 'my drawing': 'meine Zeichnung', stage: 'Stadium', larva: 'Larve', pupa: 'Puppe', 'adult beetle': 'Käfer',
    'The life cycle: write the stages in order, going around the arrows from the eggs.': 'Der Lebenskreislauf: Schreibe die Stadien den Pfeilen nach in die Kästen, von den Eiern an.',
    'larva, pupa, adult beetle': 'Larve, Puppe, Käfer', eggs: 'Eier', 'length in inches (nearest quarter inch)': 'Länge in cm (auf den halben Zentimeter)',
    'A mealworm is a': 'Ein Mehlwurm ist eine', ', like a caterpillar.': ', so wie eine Raupe.', 'Both life cycles have': 'Jeder Kreislauf hat', 'stages:': 'Stadien:', 'One way they are different:': 'Ein Unterschied:',
  } },
  /* ---------------------------------------------------------------- G3-597 Tiere in Gruppen */
  'G3-597': { labels: { ...WL,
    wolves: 'Wölfe', 'Wolves live in a pack. They hunt together, so they can catch big animals like deer that one wolf could not catch alone.': 'Wölfe leben in einem Rudel. Sie jagen gemeinsam und fangen so große Tiere wie Hirsche, die ein Wolf allein nicht schafft.',
    'How the group works:': 'So lebt die Gruppe:', 'It helps them (circle all the text says):': 'Das hilft ihnen (kreise alles ein, was im Text steht):',
    'find food': 'Futter finden', 'stay safe': 'sich schützen', 'save energy': 'Kraft sparen', 'Canada geese': 'Wildgänse',
    'Canada geese fly in a V. Each goose flies just behind and beside another goose, where the air is pushed up. This helps the flock use less energy.': 'Wildgänse fliegen in einer V-Form. Jede Gans fliegt schräg hinter einer anderen, wo die Luft nach oben gedrückt wird. So braucht der Schwarm weniger Kraft.',
    The: 'Die', 'live in a group because': 'leben in Gruppen, weil', 'a school of fish': 'ein Fischschwarm',
    'Small fish swim close together in a school. A hunting fish has trouble picking out one fish to catch.': 'Kleine Fische schwimmen dicht zusammen in einem Schwarm. Ein Raubfisch kann sich schwer einen einzelnen Fisch herauspicken.',
    honeybees: 'Honigbienen', 'Honeybees live in a hive. Some bees gather food for all of them, and others guard the door from enemies.': 'Honigbienen leben in einem Bienenstock. Manche Bienen sammeln Futter für alle, andere bewachen den Eingang vor Feinden.',
    'Claim: living in a group helps': 'Behauptung: Das Leben in der Gruppe hilft', 'survive.': 'zu überleben.', 'Evidence 1:': 'Beleg 1:', 'Evidence 2:': 'Beleg 2:',
  } },
  /* ---------------------------------------------------------------- G3-598 Tarnen und Verstecken */
  'G3-598': { labels: { ...WL,
    'Put 10 paper moths of each color on the green lawn. A "bird" picks up as many moths as it can in 30 seconds. Count the moths of each color that were found. The moths that were not found survived.':
      'Legt von jeder Farbe 10 Falter aus Papier auf den grünen Rasen. Ein „Vogel“ sammelt in 30 Sekunden so viele Falter wie möglich ein. Zählt die gefundenen Falter jeder Farbe. Die Falter, die nicht gefunden wurden, haben überlebt.',
    'Put 10 paper moths of each color on a sheet of newspaper and 10 of each color on the green lawn. A "bird" picks up as many moths as it can in 30 seconds. Count the moths of each color that were found. The moths that were not found survived.':
      'Legt von jeder Farbe 10 Falter aus Papier auf Zeitungspapier und 10 von jeder Farbe auf den grünen Rasen. Ein „Vogel“ sammelt in 30 Sekunden so viele Falter wie möglich ein. Zählt die gefundenen Falter jeder Farbe. Die Falter, die nicht gefunden wurden, haben überlebt.',
    'moth color': 'Farbe der Falter', 'found on green lawn (tally)': 'gefunden auf dem Rasen (Striche)', total: 'Summe', green: 'grün', red: 'rot', gray: 'grau', yellow: 'gelb',
    The: 'Die', 'moths survived best on the green lawn.': 'Falter überlebten auf dem grünen Rasen am besten.', 'I think this happened because': 'Ich glaube, das war so, weil',
    'found on newspaper (tally)': 'gefunden auf dem Zeitungspapier (Striche)', 'moths survived best on the': 'Falter haben am besten überlebt auf dem', because: 'weil',
    'moths found': 'gefundene Falter', 'green on paper': 'grün auf Papier', 'gray on paper': 'grau auf Papier', 'red on paper': 'rot auf Papier', 'yellow on paper': 'gelb auf Papier',
    'green on lawn': 'grün auf Rasen', 'gray on lawn': 'grau auf Rasen', 'red on lawn': 'rot auf Rasen', 'yellow on lawn': 'gelb auf Rasen', 'survived = 10 − found': 'überlebt = 10 − gefunden',
    'A short bar means many moths of that color survived.': 'Eine kurze Säule heißt: Viele Falter dieser Farbe haben überlebt.',
    'Moths of one kind can be different colors. This matters because': 'Falter einer Art können verschiedene Farben haben. Das ist wichtig, weil',
  } },
  /* ---------------------------------------------------------------- G3-601 Wenn sich ein Lebensraum verändert */
  'G3-601': { labels: { ...WL,
    'A new highway was built through a forest. Deer, foxes and turtles live on both sides. When they try to cross the road, many are hit by cars, and the animals on one side cannot reach the pond on the other side.':
      'Durch einen Wald wurde eine neue Autobahn gebaut. Auf beiden Seiten leben Rehe, Füchse und Kröten. Wenn sie über die Straße wollen, werden viele überfahren, und die Tiere auf der einen Seite kommen nicht mehr zum Teich auf der anderen Seite.',
    'solution 1': 'Vorschlag 1', 'a wildlife bridge over the highway, covered with soil and plants': 'eine Grünbrücke über die Autobahn, mit Erde und Pflanzen bedeckt',
    'Can the animals cross without meeting cars?': 'Kommen die Tiere hinüber, ohne Autos zu begegnen?', yes: 'ja', no: 'nein', 'Do the animals still have to walk on the road?': 'Müssen die Tiere noch über die Fahrbahn laufen?',
    'Can the animals on one side reach the pond?': 'Kommen die Tiere von der einen Seite zum Teich?', 'Does building it cost money?': 'Kostet der Bau Geld?',
    'I think the bridge is a good solution because': 'Ich finde die Grünbrücke gut, weil', 'solution 2': 'Vorschlag 2',
    'a tunnel under the highway, with fences that lead the animals to it': 'ein Tunnel unter der Autobahn, mit Zäunen, die die Tiere zum Tunnel leiten',
    'how it helps the animals': 'so hilft es den Tieren', 'what it costs or limits': 'was es kostet oder was nicht geht', 'I think solution': 'Ich finde Vorschlag', 'is better because': 'besser, weil',
    'Claim: the better solution is': 'Meine Behauptung: Der bessere Vorschlag ist', 'Evidence:': 'Beleg:', 'A limit of my choice:': 'Ein Nachteil meiner Wahl:',
  } },

  /* ================================================================ dk-g3-health */
  /* ---------------------------------------------------------------- G3-605 Was beeinflusst meine Wahl? */
  'G3-605': { labels: { ...WL,
    'A TV ad shows kids laughing while they drink a big, sugary drink.': 'Eine Fernsehwerbung zeigt lachende Kinder mit einem großen, süßen Getränk.', 'The influence:': 'Der Einfluss:',
    family: 'Familie', friends: 'Freunde', ads: 'Werbung', 'online videos': 'Online-Videos', 'It pushes toward a choice that is:': 'Die Wahl ist:', healthy: 'gesund', 'less healthy': 'weniger gesund',
    'I could:': 'Ich kann:', 'Max rides his bike to the park without a helmet. He tells Jay, "Helmets are for babies."': 'Max sagt zu Jan: „Lass das Rad stehen. Wir zocken lieber drinnen.“',
    'After dinner, Rosa\'s family goes for a walk around the block.': 'Nach dem Abendessen geht Rosas Familie spazieren.', 'Influence:': 'Einfluss:',
    'At lunch, Mia shares orange slices with Kai and says they taste great.': 'Beim Mittagessen teilt Mia Orangenstücke mit Kai: „Die schmecken super!“',
    'Sam watches an online video that shows an easy way to make a fruit smoothie.': 'Sam sieht ein Online-Video: So macht man einen Obst-Smoothie ohne Zucker.',
    'An online video says staying up very late to play a game is fun.': 'Ein Online-Video sagt, es macht Spaß, lange wach zu bleiben und zu spielen.',
    'This week, an influence I noticed was': 'Diese Woche ist mir dieser Einfluss aufgefallen:', 'What I did about it:': 'Was ich getan habe:',
  } },
  /* ---------------------------------------------------------------- G3-610 Einen Streit fair lösen */
  'G3-610': { labels: { ...WL,
    'The steps on our talk-it-out mat:': 'Die Schritte auf unserem Streitschlichter-Teppich:', 'Cool down.': 'Beruhigt euch.', 'Each tell your side with an': 'Jeder sagt seine Sicht als',
    'I-message': 'Ich-Botschaft', 'Listen to the other side.': 'Sagt nach, was der andere sagt.', 'Think of solutions together.': 'Sucht Lösungen zusammen.', 'Choose one that is fair to both.': 'Wählt eine, die für beide fair ist.',
    'My turn!': 'Ich bin dran!', 'Two friends both want the same swing at recess.': 'Zwei Kinder wollen beide dieselbe Schaukel.', 'Circle every fair solution:': 'Kreise jede faire Lösung ein:',
    'play together': 'einer schubst an', 'take turns': 'sich abwechseln', 'use a timer and switch': 'mit der Sanduhr tauschen', 'grab it first': 'sie sich schnappen', 'tell them to go away': 'den anderen wegschicken', 'say something mean': 'Gemeines sagen',
    'Draw the two friends after they work it out.': 'Male die beiden Freunde, nachdem sie sich geeinigt haben.', 'Glue the steps in order, 1 to 5.': 'Klebe die Schritte der Reihe nach auf, von 1 bis 5.', '✂ cut out': '✂ ausschneiden',
    'I feel': 'Ich fühle mich', when: 'wenn', 'We could': 'Wir könnten', 'Draw your solution.': 'Male eure Lösung.',
    'We can work it out': 'Das klären wir selbst', 'Get a grown-up right away': 'Sofort einen Erwachsenen holen', 'Someone got hurt.': 'Jemand hat sich verletzt.',
    'Someone says they will hurt someone.': 'Jemand droht, einem anderen wehzutun.', 'We both want the same swing.': 'Wir wollen beide dieselbe Schaukel.', 'Someone is hitting or pushing.': 'Jemand schlägt oder schubst.',
    'We cannot agree on which game to play.': 'Wir können uns nicht auf ein Spiel einigen.', 'My friend keeps changing the rules of the game.': 'Mein Freund ändert dauernd die Spielregeln.',
    'When I coached a pair, I helped them': 'Beim Schlichten habe ich geholfen:',
  } },
  /* ---------------------------------------------------------------- G3-607 Unser Fluchtplan für zu Hause (112) */
  'G3-607': { labels: { ...WL,
    'Draw one room of your home. Mark two ways out with arrows. Draw the smoke alarm and your meeting place outside.': 'Male ein Zimmer bei dir zu Hause. Zeichne zwei Wege nach draußen mit Pfeilen ein. Male den Rauchmelder und euren Treffpunkt draußen.',
    'Key:': 'Legende:', door: 'Tür', window: 'Fenster', 'a way out': 'Fluchtweg', 'smoke alarm': 'Rauchmelder', 'meeting place': 'Treffpunkt',
    'one room in my home: two ways out': 'ein Zimmer bei mir zu Hause: zwei Wege nach draußen', 'The room I drew is the': 'Ich habe dieses Zimmer gemalt:', 'Way out 1:': 'Weg 1:', 'Way out 2:': 'Weg 2:',
    'Our meeting place outside:': 'Unser Treffpunkt draußen:', 'Take home: our family checklist': 'Für zu Hause: unsere Liste für die Familie',
    'We practice our escape plan two times a year.': 'Wir üben unseren Fluchtplan zweimal im Jahr.', 'A grown-up tests our smoke alarms every month.': 'Ein Erwachsener prüft jeden Monat unsere Rauchmelder.',
    'If there is a fire, get out and stay out. Never go back inside.': 'Wenn es brennt: raus und draußen bleiben. Nie zurück ins Haus gehen.', 'Call 911 from outside.': 'Von draußen die 112 anrufen.',
    'Draw every room of your home. Mark two ways out of every room with arrows. Draw the smoke alarms and your meeting place outside.': 'Male alle Zimmer bei dir zu Hause. Zeichne aus jedem Zimmer zwei Wege nach draußen mit Pfeilen ein. Male die Rauchmelder und euren Treffpunkt draußen.',
    'my home: two ways out of every room': 'mein Zuhause: zwei Wege aus jedem Zimmer', 'Our day:': 'Unser Übungstag:', 'Who:': 'Wer:',
  } },

  /* ================================================================ dk-g2 */
  /* ---------------------------------------------------------------- G2-592 Wasser formt das Land */
  'G2-592': { labels: { ...WL, ...WB,
    'our sand hill before': 'unser Sandhügel vorher', 'our sand hill after': 'unser Sandhügel nachher', 'cups of water we poured:': 'gegossene Becher Wasser:', total: 'zusammen',
    'Circle what you saw in the tray.': 'Kreise ein, was du in der Wanne gesehen hast.', 'a path cut into the hill': 'eine Rinne im Hügel', 'sand spread out at the bottom': 'unten breit verteilter Sand', 'the hill got lower': 'der Hügel ist niedriger geworden',
    'millions of years': 'sehr vielen tausend Jahren', minutes: 'Minuten', 'Our tray changed in': 'Unsere Wanne hat sich verändert in', 'The Colorado River made the Grand Canyon in': 'Die Donau hat bei Weltenburg ein tiefes Tal geformt in',
  } },

  /* ================================================================ dk-social-3 */
  /* ---------------------------------------------------------------- G3-612 Rechte und Pflichten in der Klasse */
  'G3-612': { labels: { ...WL,
    'Word box: three virtues and what they mean': 'Wörterkasten: drei Werte und was sie bedeuten', 'Word box: five virtues and what they mean': 'Wörterkasten: fünf Werte und was sie bedeuten',
    honesty: 'Ehrlichkeit', 'telling the truth': 'die Wahrheit sagen', responsibility: 'Verantwortung', 'doing a job you agreed to do': 'eine Aufgabe erledigen, die man übernommen hat',
    respect: 'Respekt', 'treating people well when their ways are different from yours': 'andere gut behandeln, auch wenn sie anders sind als man selbst',
    fairness: 'Fairness', 'giving everyone the same chance': 'allen die gleiche Chance geben', courage: 'Mut', 'doing what is right even when you feel afraid': 'das Richtige tun, auch wenn man Angst hat',
    'Virtue:': 'Wert:', 'A good citizen would': 'Richtig wäre es,',
    'This week, your chore is to water a plant by the window.': 'Diese Woche hast du Blumendienst: Du sollst die Pflanze am Fenster gießen.',
    'After a race, your coach asks if you started too soon. You did.': 'Beim Wettlauf bist du zu früh losgelaufen. Die Lehrerin fragt dich danach.',
    'In your group, a boy shares an idea quite unlike your own.': 'In deiner Gruppe hat ein Junge eine ganz andere Idee als du.',
    'At your table, a girl opens a lunch you have never seen before.': 'Ein Mädchen an deinem Tisch isst etwas, das du noch nie gesehen hast.',
    'Today, you said you would feed your class fish. Recess starts in a minute.': 'Du hast versprochen, heute die Fische zu füttern. Gleich ist Pause.',
    'At recess, five children want to play with a new red ball from the gym.': 'In der Pause wollen fünf Kinder mit dem neuen roten Ball spielen.',
    'Three kids in your group all need a turn on one computer.': 'Drei Kinder in deiner Gruppe brauchen alle den einen Computer.',
    'A new student says hello to you with words that you do not know yet.': 'Ein neues Kind grüßt dich mit Wörtern, die du noch nicht kennst.',
    'A fifth grader grabs a classmate\'s snack. Your hands start to shake.': 'Ein großes Kind reißt einem Jungen das Pausenbrot weg. Deine Hände zittern.',
    'Your classmates think the poster is your work, but a friend drew it.': 'Alle denken, das Plakat ist von dir. Aber eine Freundin hat es gemalt.',
    'Your group needs markers, and you promised to bring them on Monday morning.': 'Du hast versprochen, am Montag Filzstifte für deine Gruppe mitzubringen.',
    'Your table has ten crackers, and you and four friends would like some.': 'Auf dem Tisch liegen zehn Kekse. Du und vier Freunde möchten welche.',
    'Older kids tease a little boy on the bus. Your heart beats fast.': 'Ältere Kinder ärgern im Bus einen kleinen Jungen. Dein Herz klopft schnell.',
    'The teacher wants to know who spilled the water. You knocked over the cup.': 'Die Lehrerin fragt, wer das Wasser verschüttet hat. Du warst es.',
    'You hear some girls say a new girl cannot sit with them. Your stomach gets tight.': 'Ein paar Mädchen lassen die Neue nicht bei sich sitzen. Dir wird mulmig.',
    'My own situation for a partner:': 'Eine eigene Situation für mein Partnerkind:',
  } },
  /* ---------------------------------------------------------------- G3-616 Eine Gitterkarte unseres Ortes */
  'G3-616': { labels: { ...WL, ...LETTERS,
    Street: 'Straße', Title: 'Titel', 'Compass rose': 'Windrose', N: 'N', Scale: 'Maßstab', '1 square = 1 block': '1 Kästchen = 100 m', 'Key: copy these symbols': 'Legende: Zeichne diese Zeichen ab',
    '= school': '= Schule', '= house': '= Haus', '= park': '= Park', '= store': '= Laden', '= a place to eat': '= Imbiss oder Café', 'Checklist:': 'Das gehört auf die Karte:',
    'our school': 'unsere Schule', 'two streets': 'zwei Straßen', 'a park or playground': 'ein Park oder Spielplatz', 'a store': 'ein Laden', 'a house': 'ein Haus', 'a place to eat': 'ein Imbiss oder Café',
    'For my partner: four places and their squares': 'Für mein Partnerkind: vier Orte und ihre Kästchen', 'is in square': 'liegt in', '1 square =': '1 Kästchen =', 'block(s)': 'm', 'Key:': 'Legende:',
    'From the': 'Von', ', go': ', gehe', 'to the': 'bis',
  } },
  /* ---------------------------------------------------------------- G3-626 Leben früher und heute */
  'G3-626': { labels: { ...WL,
    'a sample photo, about 1900': 'ein Beispielbild, um 1900', 'Lighting at home': 'Licht zu Hause', 'About 1900': 'Um 1900', Today: 'Heute', School: 'Schule',
    'Most homes had no electric lights. Families used oil lamps and candles. Some homes had gas lamps.': 'Die meisten Häuser hatten kein elektrisches Licht, sondern Öllampen, Kerzen oder Gaslampen.',
    'Many children went to a one-room school. Children of all ages learned in one room with one teacher.': 'Viele Kinder gingen in eine Dorfschule mit nur einem Raum. Alle Jahrgänge lernten dort bei einer Lehrkraft.',
    'What changed most:': 'Größte Veränderung:', 'Something that stayed the same:': 'Was gleich geblieben ist:', HARDWARE: 'EISENWAREN', BANK: 'BANK', 'Getting around': 'Unterwegs sein',
    'Most people walked or rode in wagons pulled by horses. In towns, streetcars and trains carried people. Few people had cars.': 'Die meisten gingen zu Fuß oder fuhren mit dem Pferdewagen. In Städten fuhren Straßenbahnen. Kaum jemand hatte ein Auto.',
    TELEGRAPH: 'TELEGRAF', 'Sending messages': 'Nachrichten schicken', 'People wrote letters. Few homes had a telephone. The telegraph carried urgent news fast.': 'Die Menschen schrieben Briefe. Kaum ein Haus hatte Telefon. Eilige Nachrichten kamen mit dem Telegrafen.',
    'The change that mattered most:': 'Die wichtigste Veränderung:', because: 'weil',
  } },
  /* ---------------------------------------------------------------- G3-627 Rohstoffe und Arbeit in unserer Region */
  'G3-627': { labels: { ...WL,
    BAKERY: 'BÄCKEREI', 'Cards:': 'Karten:', 'wheat grown on a farm': 'Weizen vom Hof', 'a cashier\'s work': 'die Verkäuferin', 'a van that delivers bread': 'ein Lieferwagen',
    'the water for the dough': 'Wasser für den Teig', 'the skill of the baker': 'der Bäcker', 'the bakery building': 'das Haus der Bäckerei',
    'Write each card in its column: the resources of the bakery.': 'Schreibe jede Karte in ihre Spalte: Was braucht die Bäckerei?', Natural: 'Aus der Natur', 'things found in nature': 'Dinge, die es in der Natur gibt',
    Human: 'Menschen', 'people and what they do on the job': 'Menschen und was sie bei der Arbeit tun', Capital: 'Hilfsmittel', 'things people made that help make goods': 'Gebaute Dinge für die Arbeit',
    salt: 'Salz', 'an oven': 'ein Backofen', 'the mixer': 'die Knetmaschine', 'A business in our town:': 'Ein Betrieb in unserem Ort:',
  } },
  /* ---------------------------------------------------------------- G3-623 Ein Problem in unserer Gemeinde lösen */
  'G3-623': { labels: { ...WL,
    'A problem in a sample town': 'Ein Problem in einem Beispielort', 'In a sample town, a busy street runs between the homes and the park.': 'In einem Beispielort führt eine viel befahrene Straße zwischen den Häusern und dem Park entlang.',
    'There is no crosswalk, and cars go fast.': 'Es gibt keinen Zebrastreifen, und die Autos fahren schnell.', 'Children want a safe way to cross.': 'Die Kinder wollen sicher über die Straße kommen.', PARK: 'PARK',
    'Three solutions. Circle the one you choose.': 'Drei Vorschläge. Kreise den ein, den du wählst.', Solution: 'Vorschlag', Cost: 'Kosten', Benefit: 'Nutzen',
    'a sign that says SLOW': 'ein Schild „Achtung, Kinder!“', 'costs the least': 'kostet am wenigsten', 'warns drivers to slow down': 'warnt die Autofahrer, langsam zu fahren',
    'a crossing guard': 'ein Schülerlotse', 'the town pays a worker each day': 'jeden Tag muss jemand dort Dienst machen', 'helps children cross before and after school': 'hilft Kindern vor und nach der Schule über die Straße',
    'a crosswalk with a light': 'eine Fußgängerampel', 'costs the most to build': 'kostet am meisten', 'stops cars whenever people need to cross, all day and night': 'hält die Autos an, wann immer jemand hinüber will, Tag und Nacht',
    'Dear City Council members,': 'Liebe Mitglieder des Gemeinderats,', 'We noticed': 'Uns ist aufgefallen:', 'We suggest': 'Wir schlagen vor:', because: 'weil', 'Sincerely,': 'Mit freundlichen Grüßen',
    'Write three solutions, a cost and a benefit for each.': 'Schreibe drei Vorschläge und zu jedem die Kosten und den Nutzen.', 'Thank you for': 'Vielen Dank für',
    'Who would carry out the plan the city council agrees to? Circle one.': 'Wer setzt den Plan um, den der Gemeinderat beschließt? Kreise ein.', 'the Supreme Court': 'der Bundestag', 'the governor': 'der Ministerpräsident', 'city workers': 'die Gemeindeverwaltung',
  } },
  /* ---------------------------------------------------------------- G3-628 Ursachen und Folgen in der Geschichte eines Ortes */
  'G3-628': { labels: { ...WL, ...(() => {
    const T = { 'Maple Falls': 'Ahornfelden', 'Cedar Creek': 'Birkenbach', 'Willow Bend': 'Weidenbrück' };
    const Y = { 'Maple Falls': [1880, 1902, 1925, 1975], 'Cedar Creek': [1872, 1911, 1931, 1982], 'Willow Bend': [1886, 1908, 1922, 1968] };
    const o = {};
    for (const [en, de] of Object.entries(T)) {
      const [r, f, op, c] = Y[en];
      Object.assign(o, {
        [`The story of ${en}, a sample town`]: `Die Geschichte von ${de}, einem Beispielort`,
        [`${en} began as a small farm town by a river.`]: `${de} war zuerst ein kleines Bauerndorf an einem Fluss.`,
        [`In ${r}, the railroad came to ${en}. Farmers could now ship their crops to cities.`]: `${r} kam die Eisenbahn nach ${de}. Nun schickten die Bauern ihre Ernte in die Städte.`,
        [`In ${f}, the river flooded the low streets. After that, people built new houses on the hill.`]: `${f} überschwemmte der Fluss die Straßen am Ufer. Danach baute man neue Häuser auf dem Hügel.`,
        [`In ${op}, a shoe factory opened. Many families moved to town to work there.`]: `${op} eröffnete eine Schuhfabrik. Viele Familien zogen her, um dort zu arbeiten.`,
        [`In ${c}, the factory closed. Many families moved away to find new jobs.`]: `${c} schloss die Fabrik. Viele Familien zogen weg, um Arbeit zu finden.`,
      });
    }
    return o;
  })(),
    Cause: 'Ursache', Effect: 'Folge', 'The factory closed.': 'Die Fabrik schloss.', 'Many families moved in.': 'Viele Familien zogen zu.', 'A factory opened.': 'Eine Fabrik eröffnete.', 'Many families moved away.': 'Viele Familien zogen weg.',
    'The railroad came.': 'Die Eisenbahn kam.', 'Farmers shipped crops to cities.': 'Die Bauern schickten ihre Ernte in die Städte.', 'The river flooded.': 'Der Fluss trat über die Ufer.', 'Houses were built on the hill.': 'Auf dem Hügel wurden Häuser gebaut.',
    'In our town,': 'Bei uns', 'It happened because': 'Das geschah, weil', 'My source:': 'Meine Quelle:',
  } },
};

/* ---------------------------------------------------------------- G3-860 (twin of G3-625) Eine doppelte Zeitleiste: der Ort und Deutschland */
const TIMELINE_DE = [
  { id: 'school', line: 'town', year: 1870, word: 'Die erste Schule des Ortes öffnet.' },
  { id: 'station', line: 'town', year: 1885, word: 'Der Ort bekommt einen Bahnhof.' },
  { id: 'library', line: 'town', year: 1920, word: 'Die Bücherei des Ortes öffnet.' },
  { id: 'road', line: 'town', year: 1930, word: 'Die erste geteerte Straße des Ortes wird gebaut.' },
  { id: 'railroad', line: 'us', year: 1886, word: 'Carl Benz baut das erste Auto mit Benzinmotor.' },
  { id: 'flight', line: 'us', year: 1891, word: 'Otto Lilienthal fliegt mit seinem Gleitflieger.' },
  { id: 'vote', line: 'us', year: 1919, word: 'Frauen wählen in Deutschland zum ersten Mal.' },
];
GERMAN_DK['G3-860'] = {
  swap: K.swapField('data/social/dk-social-3.js', 'TIMELINE_EVENTS', () => TIMELINE_DE),
  allow: TIMELINE_DE.map((e) => e.word),
  labels: { ...WL, ...LETTERS, 'Our sample town': 'Unser Beispielort', 'The United States': 'Deutschland', 'Write each letter above its year on its timeline.': 'Schreibe jeden Buchstaben über sein Jahr auf der richtigen Zeitleiste.',
    'Two events from our town (find them with your teacher):': 'Zwei Ereignisse aus unserem Ort (sucht sie mit eurer Lehrkraft):', In: 'Im Jahr' },
};

/* ---------------------------------------------------------------- G3-862 (twin of G2-622) Hier hergestellt, dort verkauft: Deutschland */
const TRADE_DE = [
  { id: 'banana', word: 'Bananen', way: 'in', fact: 'Bananen wachsen, wo es das ganze Jahr warm ist, zum Beispiel in Ecuador.', pic: { theme: 'fruits', noun: 'banana' } },
  { id: 'cocoa', word: 'Kakaobohnen', way: 'in', fact: 'Kakaobohnen für Schokolade wachsen in Ghana.', pic: null },
  { id: 'coffee', word: 'Kaffee', way: 'in', fact: 'Kaffeebohnen wachsen in Brasilien und Kolumbien.', pic: null },
  { id: 'airplane', word: 'Flugzeuge', way: 'out', fact: 'In Hamburg, in Deutschland, werden viele Flugzeuge gebaut.', pic: { theme: 'vehicles', noun: 'airplane' } },
  { id: 'car', word: 'Autos', way: 'out', fact: 'Autos aus Deutschland fahren in vielen Ländern der Welt.', pic: { theme: 'vehicles', noun: 'car' } },
  { id: 'tractor', word: 'Traktoren', way: 'out', fact: 'Traktoren aus Deutschland fahren auf Feldern in aller Welt.', pic: { theme: 'vehicles', noun: 'tractor' } },
];
GERMAN_DK['G3-862'] = {
  swap: K.swapField('data/social/dk-social-2.js', 'TRADE_GOODS', () => TRADE_DE),
  allow: TRADE_DE.flatMap((x) => [x.word, x.fact]),
  labels: { ...WL, 'Write each thing in the right arrow.': 'Schreibe jedes Ding in den richtigen Pfeil.', 'Made in other countries, sold here': 'Kommt aus anderen Ländern',
    'Made here, sold in other countries': 'Geht in andere Länder', 'the United States': 'Deutschland', 'other countries': 'andere Länder',
    'The United States sells': 'Deutschland verkauft', 'to other countries.': 'an andere Länder.', 'The United States buys': 'Deutschland kauft', 'from other countries.': 'aus anderen Ländern.' },
  html: (h) => deMapInto(h),
};
/** the US map in the middle of the trade page becomes the outline of Germany (same box) */
function deMapInto(h) {
  const O = require('./de-outline.js');
  return h.replace(/(<svg[^>]*data-s2-art="us-map"[^>]*>)[\s\S]*?(<\/svg>)/, (m, open, close) => {
    const vb = /viewBox="([^"]+)"/.exec(open)[1].split(/\s+/).map(Number);
    const s = Math.min((vb[2] - 10) / O.header.w, (vb[3] - 10) / O.header.h), dx = vb[0] + (vb[2] - O.header.w * s) / 2, dy = vb[1] + (vb[3] - O.header.h * s) / 2;
    return open.replace('data-s2-art="us-map"', 'data-s2-art="de-map"') + `<g transform="translate(${dx.toFixed(1)} ${dy.toFixed(1)}) scale(${s.toFixed(4)})"><path d="${O.outline}" fill="#B9DC9E" stroke="#3A3530" stroke-width="${(2 / s).toFixed(1)}" stroke-linejoin="round"/></g>` + close;
  });
}

/* ================================================================ the teacher pages of the dk types (their source has none) */
const KEY = (text) => ({ label: 'Lösung', text });
const OWN = (text) => ({ label: 'Der eigene Teil des Kindes', text });
const HOWTO = (text) => ({ label: 'So geht es', text });
const SAFE = (text) => ({ label: 'Sicherheit', text });
const NOTE = (text) => ({ label: 'Hinweis für die Lehrkraft', text });
const has = (de, s) => de.bodyHtml.includes(s);
/** every one-answer group of a dk page in reading order: [the text around it, the right chip's text] */
function groups(de) {
  const $ = cheerio.load(de.bodyHtml, null, false); $('style').remove();
  const out = [];
  $('[data-dk-item]').each((i, e) => {
    const g = $(e);
    const right = g.find('[data-dk-answer="right"]').map((j, x) => clean($(x).text())).get();
    if (!right.length) return;
    const host = g.parent(); const c = host.clone(); c.find('[data-dk-item]').remove();
    out.push([clean(c.text()), right]);
  });
  return out;
}
const keyList = (pairs) => pairs.map(([q, r], i) => `${i + 1}. ${q ? q.replace(/[:.]?$/, '') + ': ' : ''}${r.join(', ')}`).join('; ') + '.';

const SCENE_DE = Object.fromEntries(Object.entries(FORCE_ID).map(([k, en]) => [k, FORCE_SCENES[en]]));
const STAGE_DE = { egg: 'Eier', larva: 'Larve', pupa: 'Puppe', 'adult beetle': 'Käfer' };
const GROUP_DE = { wolves: 'Wölfe', geese: 'Wildgänse', fish: 'Fischschwarm', bees: 'Honigbienen' };
const HELP_DE = { 'find food': 'Futter finden', 'stay safe': 'sich schützen', 'save energy': 'Kraft sparen' };
const LIFE_DE = { wolves: 'leben im Rudel und jagen gemeinsam', geese: 'fliegen in V-Form', fish: 'schwimmen dicht zusammen', bees: 'leben im Bienenstock und teilen die Arbeit' };
const VIRTUE_DE = { honesty: 'Ehrlichkeit', responsibility: 'Verantwortung', respect: 'Respekt', fairness: 'Fairness', courage: 'Mut' };
const RES_DE = { natural: 'Aus der Natur', human: 'Menschen', capital: 'Hilfsmittel' };
const RES_CARD = { wheat: 'Weizen vom Hof', cashier: 'die Verkäuferin', van: 'ein Lieferwagen', water: 'Wasser für den Teig', skill: 'der Bäcker', building: 'das Haus der Bäckerei', salt: 'Salz', oven: 'ein Backofen', mixer: 'die Knetmaschine' };
const CAUSE_DE = { railroad: ['Die Eisenbahn kam.', 'Die Bauern schickten ihre Ernte in die Städte.'], flood: ['Der Fluss trat über die Ufer.', 'Auf dem Hügel wurden Häuser gebaut.'], opened: ['Eine Fabrik eröffnete.', 'Viele Familien zogen zu.'], closed: ['Die Fabrik schloss.', 'Viele Familien zogen weg.'] };
const TRADE_WORD = Object.fromEntries(TRADE_DE.map((x) => [x.id, x.word]));

/* ---------------------------------------------------------------- the review of 2026-12-17: page hooks */
/** G3-582: «schwingt er ___ Mal.» read «öfter Mal»: that line ends with a full stop after the blank */
GERMAN_DK['G3-582'].html = (h) => {
  const i = h.indexOf('>schwingt er<'); if (i < 0) return h;
  const j = h.indexOf('>Mal.<', i); if (j < 0 || j - i > 1500) return h;
  return h.slice(0, j) + '>.<' + h.slice(j + 6);
};
/** G3-607: the second way out from an upper floor gets its rule in the family list on every level */
GERMAN_DK['G3-607'].html = (h) => {
  const a = '>Von draußen die 112 anrufen.</span></div>', i = h.indexOf(a); if (i < 0) return h;
  const s = h.lastIndexOf('<div class="dk-row"', i), e = i + a.length;
  return h.slice(0, e) + h.slice(s, e).replace('>Von draußen die 112 anrufen.<', '>Ist der Weg voller Rauch: Tür zumachen, ans Fenster gehen, rufen und winken. Nie springen.<') + h.slice(e);
};
/** G2-592 level 1: two observation ticks under the two drawings (the drawings give up the room) */
GERMAN_DK['G2-592'].html = (h) => {
  if (!/data-dk-level="1"/.test(h)) return h;
  const box = '<div data-dk-box="" style="flex-shrink:0;width:22px;height:22px;display:block;border:2.5px solid #3A3530;border-radius:4px"></div>';
  const tick = (t) => `<div class="dk-row" style="gap:10px;justify-content:flex-start;align-items:center"><span class="g1-text" data-dk-box="" style="font-size:18px;width:330px">${t}</span>${box}<span class="g1-text" data-dk-box="" style="font-size:18px">ja</span>${box}<span class="g1-text" data-dk-box="" style="font-size:18px">nein</span></div>`;
  const tile = `<div class="dk-tile dk-tile--white" data-dk-box="" data-su-ticks="1" style="width:675px;flex-shrink:0;padding:10px 16px;flex-direction:column;align-items:flex-start;gap:10px"><span class="dk-head" style="font-size:19px;line-height:23px">Kreuze an, was du gesehen hast.</span>${tick('Das Wasser nimmt Sand mit.')}${tick('Es entsteht eine Rinne.')}</div>`;
  const out = h.replace(/(data-dk-prompt="(?:before|after)" style="flex-shrink:0;width:[\d.]+px;height:)640px;/g, '$1590px;');
  const end = out.lastIndexOf('</div></div></div>'); if (end < 0) return h;
  return out.slice(0, end) + '</div>' + tile + out.slice(end + 6);
};
/** G3-860: the pairs, one event on each line, at most five years apart (computed from the dates, not written by hand) */
const pairsOf = (letters) => {
  const on = TIMELINE_DE.filter((e) => letters[e.id]);
  const p = [];
  for (const a of on.filter((e) => e.line === 'town')) for (const b of on.filter((e) => e.line === 'us')) if (Math.abs(a.year - b.year) <= 5) p.push(`${letters[a.id]} – ${letters[b.id]} (${a.year} und ${b.year})`);
  return p.length ? 'Verbunden werden: ' + p.join(', ') + '.' : '';
};
const LOESUNG_DK = {
  'G3-581': (de) => [KEY(de.meta.items.map((x, i) => { const [k, id] = x.split(':'); return `${i + 1}. ${SCENE_DE[id]} – ${k === 'balanced' ? 'im Gleichgewicht, bleibt in Ruhe' : 'nicht im Gleichgewicht, kommt in Bewegung'}`; }).join(' ')),
    has(de, 'Zeichne in jedes Bild') && OWN('Bei jedem Bild zählen zwei Pfeile in entgegengesetzte Richtungen; sind die Kräfte gleich, sind die Pfeile gleich lang, sonst ist der Pfeil der stärkeren Kraft länger. Beim Ball zählt ein Pfeil (der Tritt).'),
    has(de, 'Das Buch fällt nicht herunter') && OWN('Es zählt z. B. „… weil der Tisch das Buch nach oben drückt.“ und „Die Kräfte auf das Buch sind gleich stark (im Gleichgewicht), darum bleibt es liegen.“')],
  'G3-582': (de) => [KEY('Hier gibt es keine falsche Zahl: Es zählt, was die Klasse gezählt hat. Erwartet: Je kürzer der Faden, desto mehr Schwingungen in 15 Sekunden (etwa 14 beim Faden mit 30 cm, 16 mit 23 cm, 19 mit 15 cm, 27 mit 8 cm).'),
    has(de, 'Wenn der Faden kürzer ist') && OWN('Es zählt z. B. „Wenn der Faden kürzer ist, schwingt er öfter.“ und für „Ein Faden mit 8 cm schwingt wohl etwa ___ Mal.“ eine Zahl, die größer ist als die mittlere Zahl des Fadens mit 15 cm.'),
    HOWTO('Hängen Sie den Faden an einen Stift, der zwischen zwei Tischen liegt, oder an einen Stativstab. Ein Kind zählt, eines schaut auf die Uhr. Die Scheibe immer gleich weit auslenken, nicht anstoßen.'),
    SAFE('Die Metallscheibe schwingt nur in der Luft; niemand steht in ihrer Bahn.')],
  'G3-583': (de) => [KEY('Hier gibt es keine falsche Zahl: Es zählt, was die Klasse gemessen hat. Erwartet: Auf dem Fliesenboden rollt das Auto am weitesten, auf dem Teppich weniger weit' + (has(de, 'Schleifpapier') ? '; am kürzesten auf dem Teppich oder dem Schleifpapier (beides ist rau und bremst)' : '') + ', weil die Reibung dort größer ist.'),
    has(de, 'Reibung ist eine Kraft') && OWN('Es zählt z. B. „Reibung ist eine Kraft, die eine Bewegung bremst.“ und „Am kürzesten war die Strecke auf dem Teppich“ oder „… auf dem Schleifpapier“, je nachdem, was die Klasse gemessen hat.'),
    has(de, 'Am weitesten ist das Auto gerollt auf') && OWN('Ein guter Grund nennt die Reibung, z. B. „Am weitesten ist das Auto gerollt auf dem Fliesenboden, weil der Boden glatt ist und wenig bremst (wenig Reibung).“'),
    has(de, 'Am kürzesten war die') && OWN('Ein guter Grund nennt den rauen Boden, z. B. „… auf dem Schleifpapier, weil es sehr rau ist und am stärksten bremst.“'),
    has(de, 'Schleifpapier') && HOWTO('Kleben Sie mehrere Bögen Schleifpapier zu einem Streifen von mindestens 1 m zusammen, damit das Auto ganz auf dem Papier ausrollt.'),
    SAFE('Das Brett liegt sicher am Buch; niemand tritt auf das rollende Auto.')],
  'G3-584': (de) => [KEY('Erwartet: Die Papierschnipsel kommen näher (sie springen zum Ballon), der Wasserstrahl biegt sich zum Ballon hin, zwei geriebene Ballons stoßen sich ab (gehen weg).' + (has(de, 'NICHT gerieben') ? ' Der nicht geriebene Ballon bewegt die Schnipsel nicht.' : '') + ' Es zählt, was die Kinder wirklich beobachtet haben.'),
    has(de, 'Das ist passiert, weil') && OWN('Es zählt z. B. „Als ich den Ballon gerieben habe, ist er elektrisch geladen worden. Das ist passiert, weil beim Reiben Ladung von der Wolle auf den Ballon gegangen ist.“'),
    SAFE('Wasserstrahl nur am Waschbecken; danach den Boden trocken wischen. Geplatzte Ballonreste sofort einsammeln.')],
  'G3-594': (de) => [KEY('Der Lebenskreislauf, von den Eiern an: ' + de.meta.stages.map((s) => STAGE_DE[s]).join(' → ') + ' → wieder Eier.' + (has(de, 'Ein Mehlwurm ist eine') ? ' Ein Mehlwurm ist eine Larve, so wie eine Raupe. Jeder Kreislauf hat 4 Stadien.' : '')),
    has(de, 'Ein Unterschied') && OWN('Es zählt ein echter Unterschied, z. B. „Aus der Raupe wird ein Schmetterling, aus dem Mehlwurm ein Käfer.“'),
    OWN('Bei ' + ['Datum', has(de, 'meine Zeichnung') && 'Zeichnung', has(de, 'Länge in cm') && 'Länge', 'Stadium'].filter(Boolean).join(', ').replace(/, ([^,]+)$/, ' und $1') + ' zählt, was das Kind wirklich beobachtet und gemessen hat.'),
    SAFE('Nach dem Anfassen der Mehlwürmer die Hände waschen. Die Tiere bekommen Haferflocken und ein Stück Möhre.')],
  'G3-597': (de) => [KEY(de.meta.items.map((x, i) => { const [h, a] = x.split(':'); return `${i + 1}. ${GROUP_DE[a]}: ${has(de, 'So lebt die Gruppe:') ? LIFE_DE[a] + '; ' : ''}${h.split('+').map((w) => HELP_DE[w]).join(' und ')}`; }).join('; ') + '.'),
    has(de, 'leben in Gruppen, weil') && OWN('Es zählt ein Grund aus dem Text, z. B. „Die Wölfe leben in einer Gruppe, weil sie gemeinsam große Tiere fangen können.“'),
    has(de, 'Behauptung:') && OWN('Es zählt eine Behauptung mit zwei Belegen aus den Texten, z. B. „Das Leben in der Gruppe hilft Tieren zu überleben. Beleg 1: Wölfe fangen gemeinsam Hirsche. Beleg 2: Bienen bewachen den Eingang vor Feinden.“')],
  'G3-598': (de) => [KEY('Hier gibt es keine falsche Zahl: Es zählt, was die Klasse gezählt hat. Erwartet: Auf dem grünen Rasen werden die grünen Falter am seltensten gefunden; sie überleben am besten.' + (has(de, 'Zeitungspapier') ? ' Auf dem Zeitungspapier überleben die grauen Falter am besten.' : '')),
    OWN('Ein guter Grund nennt die Tarnung, z. B. „… weil die grünen Falter auf dem Rasen schwer zu sehen sind.“'),
    has(de, 'Das ist wichtig, weil') && OWN('Bei „Das ist wichtig, weil“ zählt z. B. „… weil dann auf jedem Untergrund einige Falter gut getarnt sind und überleben.“'),
    HOWTO('Schneiden Sie Falter aus farbigem Papier aus, je 10 pro Farbe. Ein Kind ist der „Vogel“ und sammelt mit einer Pinzette oder zwei Fingern; ein anderes Kind stoppt die Zeit.')],
  'G3-601': (de) => { const g = groups(de); return [g.length ? KEY(keyList(g)) : KEY('Hier gibt es keine falsche Antwort: Beide Vorschläge helfen den Tieren, beide kosten Geld.' + (has(de, 'so hilft es den Tieren') ? ' Grünbrücke: Die Tiere gehen oben sicher hinüber / sehr teuer. Tunnel mit Leitzäunen: Kröten und kleine Tiere gehen hindurch / Rehe meiden enge Tunnel, und auch er kostet Geld.' : '')),
    OWN('Es zählt eine Meinung mit einem Grund aus dem Text, z. B. ' + (has(de, 'Ich finde Vorschlag') ? '„Ich finde Vorschlag 1 besser, weil auch große Tiere hinüberkommen.“' : '„Ich finde die Grünbrücke gut, weil die Tiere ohne Autos hinüberkommen.“') + (has(de, 'Ein Nachteil') ? ' Bei der Behauptung z. B. „Meine Behauptung: Der bessere Vorschlag ist die Grünbrücke. Beleg: Auch Rehe gehen hinüber. Ein Nachteil meiner Wahl: Sie ist teuer.“' : '')),
    NOTE('In Deutschland gibt es an vielen Autobahnen Grünbrücken und an Straßen Krötentunnel mit Leitzäunen; im Frühling sammeln Freiwillige Kröten an Krötenzäunen ein.')]; },
  'G3-605': (de) => { const g = groups(de); return [KEY(keyList(g)),
    OWN('Bei „Ich kann:“ zählt eine gesunde Wahl, die das Kind selbst treffen kann, z. B. „Wasser statt Limo trinken“ oder „trotzdem mit dem Rad fahren“.')]; },
  'G3-610': (de) => { const $ = cheerio.load(de.bodyHtml, null, false); const steps = []; $('[data-dk-answer^="step-"]').each((i, e) => steps.push([Number($(e).attr('data-dk-answer').slice(5)), clean($(e).text())]));
    const g = groups(de).filter(([, r]) => r.length);
    const sort = (de.meta.sort || []).map((x) => x.split(':'));
    const SIT = { swing: 'Wir wollen beide dieselbe Schaukel.', rules: 'Mein Freund ändert dauernd die Spielregeln.', game: 'Wir können uns nicht auf ein Spiel einigen.', hurt: 'Jemand hat sich verletzt.', hitting: 'Jemand schlägt oder schubst.', threat: 'Jemand droht, einem anderen wehzutun.' };
    return [KEY((steps.length ? 'Die Schritte: 1. Beruhigt euch. 2. Jeder sagt seine Sicht als Ich-Botschaft. 3. Sagt nach, was der andere sagt. 4. Sucht Lösungen zusammen. 5. Wählt eine, die für beide fair ist. ' : '') +
      'Faire Lösungen: sich abwechseln, mit der Sanduhr tauschen' + (has(de, 'einer schubst an') ? ', einer schaukelt und der andere schubst an, dann tauschen' : '') + '. Nicht fair: sie sich schnappen, den anderen wegschicken, Gemeines sagen.' +
      (sort.length ? ' Das klären wir selbst: ' + sort.filter(([k]) => k === 'self').map(([, s]) => SIT[s]).join(' ') + ' Sofort einen Erwachsenen holen: ' + sort.filter(([k]) => k !== 'self').map(([, s]) => SIT[s]).join(' ') : '')),
    has(de, 'Ich fühle mich') && OWN('Es zählt eine Ich-Botschaft mit Gefühl und Grund, z. B. „Ich fühle mich traurig, wenn du mir die Schaukel wegnimmst.“ und ein Vorschlag, der beiden hilft.'),
    has(de, 'Beim Schlichten habe ich') && OWN('Es zählt, was das Kind beim Schlichten wirklich getan hat, z. B. „Beim Schlichten habe ich geholfen: Ich habe beide ausreden lassen und gefragt, was sie sich wünschen.“'),
    NOTE('Viele Grundschulen haben Streitschlichter oder einen „Friedensteppich“: Die Schritte hängen gut sichtbar im Klassenraum.')]; },
  'G3-607': (de) => [KEY('Hier gibt es keine falsche Antwort: Es zählt der Plan der eigenen oder einer ausgedachten Wohnung.'),
    OWN('Ein guter Plan zeigt zwei Wege aus dem Zimmer (meist die Tür und das Fenster), den Rauchmelder an der Decke und einen festen Treffpunkt draußen (z. B. die Laterne vor dem Haus).'),
    NOTE('Ein Fenster im oberen Stockwerk ist der zweite Rettungsweg: Dort wartet man, ruft um Hilfe und winkt, bis die Feuerwehr mit der Leiter kommt. Nie springen. Ist der Flur voller Rauch, die Tür schließen. Notruf in Deutschland: 112.'),
    SAFE('Ist der Weg voller Rauch: Tür zumachen, ans Fenster gehen, rufen und winken. Nie springen. Über Feuer zu Hause sprechen manche Kinder ungern; niemand muss seine Wohnung zeigen, ein ausgedachtes Zimmer zählt auch.')],
  'G2-592': (de) => [KEY(has(de, 'tausend Jahren') ? 'Unsere Wanne hat sich in Minuten verändert. Die Donau hat ihr Tal bei Weltenburg (den Donaudurchbruch) in sehr vielen tausend Jahren geformt.' : 'Hier gibt es keine falsche Antwort: Es zählt, was die Kinder gesehen haben.' + (has(de, 'Das Wasser nimmt Sand mit') ? ' Erwartet: Das Wasser nimmt Sand mit – ja; es entsteht eine Rinne – ja.' : '')),
    HOWTO('Bauen Sie in einer Wanne einen Sandhügel aus feuchtem Sand. Die Kinder gießen von oben langsam Becher für Becher Wasser darüber, zählen die Becher und beobachten, wo eine Rinne entsteht.'),
    has(de, 'Kreise ein, was du in der Wanne gesehen hast') && NOTE('Erwartet: eine Rinne im Hügel, unten breit verteilter Sand, der Hügel ist niedriger geworden. Es zählt, was die Kinder wirklich gesehen haben.'),
    SAFE('Wasser nur in der Wanne; Verschüttetes sofort aufwischen.')],
  'G3-612': (de) => [KEY(de.meta.items.map((x, i) => `${i + 1}. ${VIRTUE_DE[x.split(':')[1]]}`).join('; ') + '.'),
    OWN('Bei „Richtig wäre es,“ zählt ein Handeln, das zum Wert passt, z. B. „… die Wahrheit zu sagen.“'),
    has(de, 'Eine eigene Situation') && OWN('Es zählt eine Situation aus dem Schulalltag, zu der genau einer der Werte passt.')],
  'G3-616': (de) => [KEY('Hier gibt es keine falsche Antwort: Es zählt die Karte des eigenen Ortes.'),
    OWN('Eine gute Karte hat einen Titel, eine Windrose mit N, einen Maßstab und eine Legende; jeder Ort der Liste steht in einem Kästchen. Das Partnerkind findet jeden Ort an seinem Kästchen (z. B. B3).')],
  'G3-626': (de) => [KEY('Heute: ' + [['Unterwegs sein', 'Auto, Bus, Bahn, Fahrrad'], ['Licht zu Hause', 'elektrisches Licht, Lampen'], ['Nachrichten schicken', 'Telefon, Handy, E-Mail'], ['Schule', 'Klassen nach Jahrgängen, viele Lehrkräfte']].filter(([h]) => has(de, h)).map(([h, a]) => h + ': ' + a).join('; ') + '. Es zählt jede richtige Antwort von heute.'),
    OWN('Es zählt ein Vergleich mit einem Grund aus dem Text, z. B. „Am meisten verändert hat sich das Licht: Heute haben alle Häuser Strom.“ und etwas Gleiches, z. B. „Kinder gehen zur Schule.“')],
  'G3-627': (de) => [KEY(Object.entries(RES_DE).map(([k, n]) => `${n}: ${de.meta.items.filter((x) => x.split(':')[1] === k).map((x) => RES_CARD[x.split(':')[0]]).join(', ')}`).join('; ') + '.'),
    has(de, 'Ein Betrieb in unserem Ort') && OWN('Es zählt ein echter Betrieb aus dem Ort mit je einem Beispiel aus der Natur, von Menschen und an Hilfsmitteln.')],
  'G3-623': (de) => { const g = groups(de); return [KEY((g.length ? 'Den Plan setzt die Gemeindeverwaltung mit dem Bauhof um. ' : '') + 'Beim Brief gibt es keine falsche Antwort.'),
    OWN('Ein guter Brief nennt das Problem und einen Vorschlag mit Grund' + (has(de, 'Vielen Dank für') ? ' und bedankt sich' : '') + ', z. B. „Wir schlagen eine Fußgängerampel vor, weil die Autos dort zu schnell fahren.“'),
    NOTE('In Deutschland entscheidet über eine Ampel oder einen Zebrastreifen die Straßenverkehrsbehörde der Gemeinde oder des Landkreises; der Gemeinderat kann den Antrag stellen. Schülerlotsen sind ältere Schülerinnen und Schüler oder Eltern, die ehrenamtlich helfen.')]; },
  'G3-628': (de) => [KEY(de.meta.pairs.map((p, i) => `${i + 1}. Ursache: ${CAUSE_DE[p][0]} Folge: ${CAUSE_DE[p][1]}`).join(' ')),
    has(de, 'Bei uns') && OWN('Es zählt ein echtes Ereignis aus dem Ort mit seiner Ursache und einer Quelle (Chronik, Heimatmuseum, Zeitung, Gespräch mit Großeltern).')],
  'G3-860': (de) => [KEY('Die Jahre: ' + de.meta.items.map((x) => { const [L, id] = x.split(':'); const e = TIMELINE_DE.find((t) => t.id === id); return `${L} = ${e.year} (${e.line === 'town' ? 'Beispielort' : 'Deutschland'})`; }).join(', ') + '. ' + pairsOf(de.meta.letters)),
    has(de, 'Zwei Ereignisse aus unserem Ort') && OWN('Es zählen zwei echte Ereignisse aus dem eigenen Ort mit Jahreszahl (Chronik der Gemeinde, Heimatmuseum, Festschrift).')],
  'G3-862': (de) => [KEY('Kommt aus anderen Ländern: ' + de.meta.items.filter((x) => /:in$/.test(x)).map((x) => TRADE_WORD[x.split(':')[0]]).join(', ') + '. Geht in andere Länder: ' + de.meta.items.filter((x) => /:out$/.test(x)).map((x) => TRADE_WORD[x.split(':')[0]]).join(', ') + '.'),
    has(de, 'Deutschland verkauft') && OWN('Es zählt ein Ding aus der richtigen Spalte, z. B. „Deutschland verkauft Autos an andere Länder.“ und „Deutschland kauft Kakaobohnen aus anderen Ländern.“')],
};

module.exports = { GERMAN_DK, LOESUNG_DK, groups, keyList, KEY, OWN, HOWTO, SAFE, NOTE, has, WL, WB, deMapInto, TRADE_DE, TIMELINE_DE };
