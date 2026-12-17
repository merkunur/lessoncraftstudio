/**
 * Batch DE-SU-B (German Sachunterricht Klasse 1 additions, G5c, 2026-12-16): the German texts of the English (and
 * Swedish) grade-1 types made German for the Klasse-1 Sachunterricht year, and of their German-only twins
 * (types/_shared/su-de-k-german.js germanK / germanTwin; that module reads this file for a G1/G2/G3 id it does not find in
 * su-de-k-german.js). The contract is the one of su-de-k-german.js: a page text missing here makes the German page
 * refuse, never print English or Swedish. Titles and instructions live in i18n/strings.de.json and level-instructions.json.
 * The bank-driven types (curr-en tx1, tx2, tx3, tx5, tx7b) take their German bank entry from su-de-1b-banks.js and the
 * factory frames of the Vorschule batch (su-de-k-german.js: TX1F …); the dk and noso types take labels collected over
 * 300 seeds a level (lcs-stage-d/stage-f/vorschule-de/sub/work/collect.js).
 */
'use strict';
const K = require('./su-de-k-german.js');
const BK = require('./su-de-1b-banks.js');

const TX1 = 'data/curr-en/tx1.js';
const GERMAN = {};
/** the grade-1 frame of curr-en-tx1: the TX1F frame and the lead lines a grade-1 page prints */
const G1L = {
  'Read each problem. Check the best answer.': 'Lies jede Aufgabe. Kreuze die beste Antwort an.',
  'Read each problem. Circle the best answer.': 'Lies jede Aufgabe. Kreise die beste Antwort ein.',
  'Read each one. Check the better answer.': 'Lies jede Aufgabe. Kreuze die bessere Antwort an.',
};
/** the names of the library pictures a grade-1 page prints beside or under a picture (the Vorschule PIC map has the rest) */
const PIC1 = {
  sponge: 'Schwamm', refrigerator: 'Kühlschrank', spoon: 'Löffel', sunglasses: 'Sonnenbrille', sunscreen: 'Sonnencreme', 'oven mitt': 'Ofenhandschuh',
  'sun hat': 'Sonnenhut', 'safety goggles': 'Schutzbrille', hammer: 'Hammer',
  heavier: 'schwerer', lighter: 'leichter', 'Group A': 'Gruppe A', 'Group B': 'Gruppe B', 'Sam sorted by:': 'Sam hat sortiert nach:',
};
const G1F = { ...K.TX1F, labels: { ...K.TX1F.labels, ...G1L, ...PIC1 } };

/* ================================================================ curr-en tx1 */
Object.assign(GERMAN, {
  'G1-837': K.banked(TX1, BK.TX1['G1-837'], G1F, 'Different Ways to Learn: Helpful or Hurtful?', 'Voneinander lernen, aus Fehlern lernen'),
  'G2-815': K.banked(TX1, BK.TX1['G2-815'], G1F, 'My Safety Plan: Two Trusted Adults', 'Zwei Vertrauenspersonen für mich'),
  'G1-833': K.banked(TX1, BK.TX1['G1-833'], G1F, 'Find the Added Sugar', 'Wie viel Zucker steckt darin?'),
  'G1-835': K.banked(TX1, BK.TX1['G1-835'], G1F, 'Big Feelings and Stress: Good Stress, Hard Stress', 'Wut und Stress: Was mir hilft'),
  'G1-836': K.banked(TX1, BK.TX1['G1-836'], G1F, 'Making Friends and Solving Conflicts', 'Freunde finden und Streit lösen'),
  'G1-838': K.banked(TX1, BK.TX1['G1-838'], G1F, 'Teasing, Joking, Playing or Bullying?', 'Spaß, Ärgern oder Mobbing?'),
  'G1-840': K.banked(TX1, BK.TX1['G1-840'], G1F, 'Safe or Unsafe? Stay Away and Tell', 'Sicher oder gefährlich?'),
  'G1-841': K.banked(TX1, BK.TX1['G1-841'], G1F, 'Medicine Safety and Harmful Things', 'Medikamente nur von Erwachsenen'),
  'G1-950': K.banked(TX1, BK.TX1['G1-950'], G1F, 'My Emergency Card (German)', 'Meine Notfallkarte'),
});

/* ================================================================ curr-en tx2: the classroom plan (the place in the dative) */
const DAT1 = { 'Tür': 'der Tür', 'Fenster': 'dem Fenster', 'Lehrertisch': 'dem Lehrertisch', 'Bücherregal': 'dem Bücherregal', 'Leseteppich': 'dem Leseteppich', 'Waschbecken': 'dem Waschbecken', 'Computer': 'dem Computer', 'Tafel': 'der Tafel' };
const dat1 = (x) => { if (!DAT1[x]) throw new Error('su-de-1b-german: no dative for ' + x); return DAT1[x]; };
const G2F = {
  labels: { ...G1F.labels },
  allow: ['Was ist neben auf dem Plan direkt links rechts zwischen und der dem'],
  rules: [
    [/^What is next to the (.+)\?$/, (m, a) => 'Was ist neben ' + dat1(a) + '?'],
    [/^What is just (left|right) of the (.+)\?$/, (m, w, a) => 'Was ist auf dem Plan direkt ' + (w === 'left' ? 'links' : 'rechts') + ' neben ' + dat1(a) + '?'],
    [/^What is between the (.+) and the (.+)\?$/, (m, a, b) => 'Was ist zwischen ' + dat1(a) + ' und ' + dat1(b) + '?'],
    ...G1F.rules,
  ],
  split: G1F.split,
};
const TX2 = 'data/curr-en/tx2.js', TX3 = 'data/curr-en/tx3.js', TX5 = 'data/curr-en/tx5.js', TX7B = 'data/curr-en/tx7b.js';
const G3F = { ...K.TX3F, labels: { ...K.TX3F.labels, ...G1L, ...PIC1 } };
const G5F = { ...K.TX5F, labels: { ...K.TX5F.labels, ...G1L, ...PIC1 } };
/** the balance question of G1-898 (the thing's article: der Stein, das Buch …) */
const ART1 = { Stein: 'der', Buch: 'das', Apfel: 'der', Ananas: 'die', Feder: 'die', 'Büroklammer': 'die', Knopf: 'der', Blatt: 'das' };
/** the picture names of G1-898's rule key (English library nouns in brackets): their German names */
const NOUN1 = { ball: 'Ball', orange: 'Orange', book: 'Buch', crayon: 'Buntstift', dice: 'Würfel', die: 'Würfel', feather: 'Feder', rock: 'Stein', pinecone: 'Kiefernzapfen', pineapple: 'Ananas', pillow: 'Kissen', 'teddy bear': 'Teddy', eraser: 'Radiergummi', log: 'Baumstamm', Murmel: 'Murmel', Knopf: 'Knopf', Baustein: 'Baustein', 'Büroklammer': 'Büroklammer' };
const noun1 = (x) => { const t = x.trim(); if (/^(ein|eine) /.test(t)) return t; if (!NOUN1[t]) throw new Error('su-de-1b-german: no German for the picture ' + t); return NOUN1[t]; };
const art1 = (x) => { if (!ART1[x]) throw new Error('su-de-1b-german: no article for ' + x); return ART1[x]; };
const G7F = { ...K.TX7F, labels: { ...K.TX7F.labels, ...G1L, ...PIC1 },
  allow: [...K.TX7F.allow, 'Ist ist der die das schwerer oder leichter als Baustein', Object.values(NOUN1).join(' ')],
  rules: [[/^Is the (.+) heavier or lighter than the Baustein\?$/, (m, a) => 'Ist ' + art1(a) + ' ' + a + ' schwerer oder leichter als der Baustein?'],
    [/\(([^()|]*)\|([^()]*)\)/g, (m, a, b) => '(' + a.split(',').map(noun1).join(', ') + ' | ' + b.split(',').map(noun1).join(', ') + ')'],
    [/\bthe ([\wÄÖÜäöüß]+) is (heavier|lighter) than the Baustein/g, (m, a, w) => art1(a) + ' ' + a + ' ist ' + (w === 'heavier' ? 'schwerer' : 'leichter') + ' als der Baustein'], ...K.TX7F.rules] };
Object.assign(GERMAN, {
  'G1-852': K.banked(TX2, BK.TX2['G1-852'], G2F, 'Where Is It in Our Classroom?', 'Wo ist was in unserem Klassenzimmer?'),
  'G1-854': K.banked(TX2, BK.TX2['G1-854'], G1F, 'Landforms, Water, Resources and Weather', 'Berge, Flüsse, Felder: Landschaften und Wetter'),
  'G1-876': K.banked(TX3, BK.TX3['G1-876'], G3F, 'Living and Nonliving in a Terrarium', 'Lebendes und Nichtlebendes im Terrarium'),
  'G1-867': K.banked(TX3, BK.TX3['G1-867'], G3F, 'Safe Sound Scientists', 'Sicher forschen mit Schall'),
  'G2-859': K.banked(TX3, BK.TX3['G2-859'], G3F, 'Quiet and Loud Sounds', 'Laute und leise Töne'),
  'G1-870': K.banked(TX3, BK.TX3['G1-870'], G3F, 'Light Inventions That Help', 'Lampen und andere Licht-Erfindungen'),
  'G1-868': K.banked(TX3, BK.TX3['G1-868'], G3F, 'Models of the Sky', 'Modelle vom Himmel'),
  'G1-874': K.banked(TX3, BK.TX3['G1-874'], G3F, 'Soil Detectives', 'Boden-Detektive'),
  'G1-875': K.banked(TX3, BK.TX3['G1-875'], G3F, 'Rocks, Soil, and Water Help Us', 'Wozu wir Steine, Boden und Wasser brauchen'),
  'G2-884': K.banked(TX5, BK.TX5['G2-884'], G5F, 'Protect Your Five Senses', 'Meine Sinne schützen', { labels: { goggles: 'Schwimmbrille' } }),
  'G1-896': K.banked(TX5, BK.TX5['G1-896'], G5F, 'Something Online Feels Wrong: How to Get Help', 'Wenn mir online etwas komisch vorkommt'),
  'G1-898': K.banked(TX7B, BK.TX7B['G1-898'], G7F, 'Sort by Property', 'Sortieren nach Form, Farbe, Oberfläche, Größe und Gewicht'),
  // the key line names each column by its head in lower case (English style): German nouns are written with a capital
  'G1-899': K.banked(TX7B, BK.TX7B['G1-899'], G7F, 'Puddle to Ocean: Compare Bodies of Water', 'Von der Pfütze bis zum Meer', {
    rules: [[/(^|[:;] )farbe /g, '$1Farbe: '], [/(^|[:;] )siehst du den grund\? /g, '$1Grund zu sehen: '], [/(^|[:;] )wasser /g, '$1Wasser: '], [/(^|[:;] )größe /g, '$1Größe: '], [/(^|[:;] )form /g, '$1Form: ']],
    allow: ['Farbe Grund zu sehen Wasser Größe Form'] }),
  'G1-900': K.banked(TX7B, BK.TX7B['G1-900'], G7F, 'Life Cycles: Bird, Mammal, and Fish', 'Vogel, Säugetier, Fisch: wie sie aufwachsen'),
});

/* ================================================================ dk-social-1 (labels) */
const WL = { 'writing lines': 'Schreiblinien' };
Object.assign(GERMAN, {
  'G1-653': { labels: { ...WL,
    'Raise your hand to talk.': 'Melde dich, bevor du sprichst.', 'the classroom': 'das Klassenzimmer', 'A B C': 'A B C',
    'Wait for the walk sign.': 'Warte, bis die Fußgängerampel grün ist.', 'the street': 'die Straße',
    'Use a quiet voice with books.': 'Sprich leise, damit alle lesen können.', 'the library': 'die Bücherei',
    'Walk, do not run. The floor is wet.': 'Geh langsam, renn nicht. Der Boden ist nass.', 'the pool': 'das Schwimmbad',
    'A rule for the playground:': 'Eine Regel für den Schulhof:', We: 'Wir', 'so that': ', damit',
  } },
  // the English label box is 290 px wide (its sentence is long); the German one is short, so the box gives the chips its room
  // the heard frame «___ hat gesagt:» (the review of 2026-12-16, row 71): the English «I heard ___ say:» loses its first word
  'G1-669': { html: (h) => h.replace(/style="width:290px">Die Dienste wechseln</g, 'style="width:190px">Die Dienste wechseln<').replace(/<span class="g1-text" data-dk-box="" style="padding-bottom:5px">Ich hörte<\/span>/g, ''), labels: { ...WL,
    'Our talking rules: check each rule you followed.': 'Unsere Gesprächsregeln: Kreuze jede Regel an, an die du dich gehalten hast.',
    'One voice at a time.': 'Es spricht immer nur einer.', 'Look at the speaker.': 'Schau das Kind an, das spricht.', 'Wait for your turn.': 'Warte, bis du dran bist.',
    'my idea for our class jobs': 'meine Idee für unsere Klassendienste', 'I heard': 'Ich hörte', say: 'hat gesagt:', 'I think': 'Ich denke,',
    'Our class job chart: circle a job you would like.': 'Klassendienste: Kreise einen Dienst ein, den du magst.',
    'line leader': 'Ordnungsdienst', 'door holder': 'Türdienst', 'paper passer': 'Austeildienst', 'board cleaner': 'Tafeldienst', 'supply helper': 'Materialdienst', messenger: 'Botendienst',
    'We will change class jobs every': 'Die Dienste wechseln', day: 'jeden Tag', week: 'jede Woche', month: 'jeden Monat',
    'Our class job chart': 'Unser Dienstplan', 'Circle one:': 'Kreise ein:', 'A job I would like:': 'Mein Wunschdienst:', 'Our class decided': 'Unser Beschluss:',
  } },
  'G1-654': { labels: { ...WL,
    'It is Lee’s day to feed the class fish.': 'Heute ist Leon dran, die Fische der Klasse zu füttern.', or: 'oder',
    responsible: 'zuverlässig', honest: 'ehrlich', kind: 'freundlich', fair: 'gerecht',
    'Sam sees a child sitting alone at recess.': 'Ben sieht ein Kind, das in der Pause allein sitzt.', 'Ana’s group has one ball.': 'Anas Gruppe hat nur einen Ball.',
    'Maya spills the paint. The teacher asks who did it.': 'Maja kippt die Farbe um. Die Lehrerin fragt, wer das war.', 'I did it.': 'Ich war es.', 'Not me.': 'Ich nicht.',
    'He asks the child to play.': 'Er fragt das Kind, ob es mitspielt.', 'He runs off to play.': 'Er läuft allein zum Spielen weg.',
    'Lee plays and forgets.': 'Leon spielt und vergisst es.', 'Lee feeds the fish.': 'Leon füttert die Fische.',
    'She says, “I did it.”': 'Sie sagt: „Ich war es.“', 'She says, “Not me.”': 'Sie sagt: „Ich nicht.“',
    'They take turns.': 'Sie wechseln sich ab.', 'Ana keeps the ball.': 'Ana behält den Ball.',
    'One more: A friend drops a box of crayons.': 'Noch eine: Einem Freund fällt die Schachtel mit den Buntstiften herunter.', 'I would': 'Ich würde',
  } },
  /* G1-656 alte Postkarten als Quelle: the shops and the towns German (made-up small towns) */
  'G1-656': { labels: { ...WL,
    'the front': 'die Vorderseite', 'the back': 'die Rückseite', 'POST CARD': 'POSTKARTE', 'Photo by': 'Foto:',
    'MAIN STREET DINER': 'GASTHAUS AM MARKT', 'MAIN STREET TOYS': 'SPIELWAREN AM MARKT', 'MAIN STREET SHOES': 'SCHUHHAUS AM MARKT', 'MAIN STREET BAKERY': 'BÄCKEREI AM MARKT',
    'Main Street Diner': 'Gasthaus am Markt', 'Main Street Toys': 'Spielwaren am Markt', 'Main Street Shoes': 'Schuhhaus am Markt', 'Main Street Bakery': 'Bäckerei am Markt',
    'Hill Photo Studio,': 'Fotostudio Berger,', 'Rosa Photo Shop,': 'Foto Rosa,', 'Park Photo Studio,': 'Fotostudio Park,', 'Lee Studio,': 'Atelier Lehmann,',
    'Hill Photo Studio': 'Fotostudio Berger', 'Rosa Photo Shop': 'Foto Rosa', 'Park Photo Studio': 'Fotostudio Park', 'Lee Studio': 'Atelier Lehmann',
    'Cedar Hill, 1958': 'Lindental, 1958', 'Maple Falls, 1952': 'Ahornfeld, 1952', 'Bayside, 1950': 'Seedorf, 1950', 'Riverton, 1955': 'Flussheim, 1955',
    'Cedar Hill': 'Lindental', 'Maple Falls': 'Ahornfeld', Bayside: 'Seedorf', Riverton: 'Flussheim', 'Elm Creek': 'Ulmenbach', 'Rock Ridge': 'Felsberg',
    Lakeview: 'Seeblick', 'Pine Hill': 'Kiefernberg', 'Oak Falls': 'Eichenau', 'Sandy Bay': 'Sandhafen', 'Fox Run': 'Fuchsweg',
    'Who took the photo?': 'Wer hat das Foto gemacht?', 'When was the photo taken?': 'Wann wurde es gemacht?', 'Where was the photo taken?': 'Wo wurde das Foto gemacht?',
    'In 1950, people': '1950 haben die Menschen', 'In 1952, people': '1952 haben die Menschen', 'In 1955, people': '1955 haben die Menschen', 'In 1958, people': '1958 haben die Menschen',
  } },
  'G1-660': { labels: { ...WL,
    'a person who fishes': 'eine Fischerin', 'a forest': 'ein Wald', 'a lumber worker': 'ein Förster', 'the ocean coast': 'die Küste am Meer',
    'a wheat farmer': 'ein Bauer, der Weizen anbaut', 'flat farmland': 'flache Felder', 'snowy mountains': 'Berge mit Schnee', 'a ski teacher': 'eine Skilehrerin',
    'Place:': 'Ort:', 'People can': 'Dort können die Menschen', there: ',', 'because the land has': 'denn dort gibt es',
  } },
});

/* ================================================================ dk-g1 (labels) */
const FELT = { 'I felt it shake': 'Zittern gespürt', 'I saw it shake': 'Zittern gesehen', 'I did not feel it shake': 'kein Zittern gespürt' };
const MONTHS1 = { September: 'September', October: 'Oktober', November: 'November', December: 'Dezember', January: 'Januar', April: 'April' };
Object.assign(GERMAN, {
  'G1-626': { labels: { ...WL, ...FELT,
    'a ruler on a desk': 'ein Lineal auf dem Tisch', 'humming, fingers on my throat': 'summen, die Finger am Hals', 'rubber bands on a box': 'Gummibänder auf einer Schachtel',
    'a drum with rice on it': 'eine Trommel mit Reis darauf', 'the part that moved': 'der Teil, der sich bewegt hat', 'The sound came when the': 'Der Ton kam, als', 'shook.': 'zitterte.',
  } },
  'G1-627': { labels: { ...WL, ...FELT,
    'a pan banged near a drum with rice on it': 'ein Schlag auf einen Topf neben einer Trommel mit Reis', before: 'vorher', 'with the sound': 'beim Ton',
    'the rice moved': 'der Reis hat sich bewegt', 'the rice stayed still': 'der Reis ist liegen geblieben', 'a ringing tuning fork in water': 'eine klingende Stimmgabel im Wasser',
    'the water moved': 'das Wasser hat sich bewegt', 'the water stayed still': 'das Wasser ist ruhig geblieben', 'my hand on a speaker playing music': 'meine Hand auf einem Lautsprecher, der Musik spielt',
    'The sound made the': 'Der Ton hat', 'move.': 'bewegt.',
  } },
  'G1-628': { labels: { ...WL,
    'Our plan: circle the cups and the string we used.': 'Unser Plan: Kreise die Becher und die Schnur ein, die wir benutzt haben.', 'paper cups': 'Pappbecher', 'plastic cups': 'Plastikbecher',
    string: 'Schnur', yarn: 'Wollfaden', 'Our tests': 'Unsere Versuche', 'string tight': 'Schnur gespannt', 'string loose': 'Schnur locker', 'I heard it': 'ich habe es gehört', 'I did not hear it': 'ich habe es nicht gehört',
    'our telephone': 'unser Bechertelefon', 'string touching a chair': 'Schnur berührt einen Stuhl', 'One change that made our telephone work better:': 'Das haben wir geändert, damit unser Bechertelefon besser geht:',
  } },
  'G1-629': { labels: { ...WL,
    'flap closed': 'Klappe zu', 'flap open': 'Klappe auf', 'I saw it': 'gesehen', 'I did not see it': 'nicht gesehen',
    'what I saw through the hole': 'was ich durch das Loch gesehen habe', 'I could see the toy when': 'Ich konnte das Spielzeug sehen, wenn',
  } },
  'G1-633': { labels: { ...WL,
    'Our flash code: color one circle for each flash.': 'Unser Blink-Code: Male für jedes Aufblinken einen Kreis aus.', yes: 'ja', no: 'nein', 'come here': 'komm her',
    'our signal light': 'Unsere Signallampe', 'Our tests': 'Unsere Versuche', 'the message we sent': 'gesendet', 'the message our friend read': 'gelesen',
    'right?': 'Stimmt es?', right: 'ja', wrong: 'nein', 'message 1': 'Nachricht 1', 'message 2': 'Nachricht 2', 'message 3': 'Nachricht 3',
    'One change that made our message easier to see:': 'Das haben wir geändert, damit man unsere Nachricht besser sieht:',
  } },
  'G1-636': { labels: { ...WL,
    'You may see:': 'Du siehst vielleicht:', Sun: 'Sonne', Moon: 'Mond', stars: 'Sterne', day: 'Tag', night: 'Nacht',
    'The stars are still there in the day, but': 'Am Tag sind die Sterne auch da, aber',
  } },
  'G1-635': { labels: { ...WL,
    'Moon shapes: color the bright part': 'Mondformen: Male den hellen Teil aus.', 'new Moon': 'Neumond', Day: 'Tag', cloudy: 'bewölkt', 'not in the sky': 'nicht am Himmel',
    'X = clouds hid the Moon': 'X = Wolken haben den Mond verdeckt', '– = the Moon was not in the sky': '– = der Mond war nicht am Himmel',
    'my guess for the next shape': 'meine Vermutung für die nächste Form', 'the Moon I saw': 'der Mond, den ich gesehen habe', 'the same': 'gleich', 'not the same': 'nicht gleich',
  } },
  'G1-637': { labels: { ...WL, ...MONTHS1,
    'hours of daylight on the 21st of the month (to the nearest hour)': 'Stunden mit Tageslicht am 21. des Monats (Mitte Deutschlands, in vollen Stunden)',
    'Circle the month with the shortest day. If months are the same, circle all of them.': 'Kreise den Monat mit dem kürzesten Tag ein. Sind Monate gleich, kreise alle ein.',
    'my guess': 'meine Vermutung',
  } },
  'G1-638': { labels: { ...WL,
    'cat (baby: kittens)': 'Katze (Junges: Kätzchen)', 'kangaroo (baby: joey)': 'Känguru (Junges: Beutel­junges)', 'penguin (baby: chick)': 'Pinguin (Junges: Küken)', 'robin (baby: chicks)': 'Rotkehlchen (Junges: Küken)',
    'the parent': 'Elterntier', 'the baby': 'Junges', feeds: 'füttert', carries: 'trägt', 'keeps warm': 'wärmt', protects: 'beschützt', calls: 'ruft', follows: 'folgt',
    'Circle the parent that never takes care of its babies.': 'Kreise das Elterntier ein, das sich nie um seine Jungen kümmert.',
    penguin: 'Pinguin', cat: 'Katze', 'sea turtle': 'Meeresschildkröte', robin: 'Rotkehlchen', kangaroo: 'Känguru',
    'The parent': 'Das Tier', 'so the baby': ', damit das Junge',
  } },
  'G1-640': { labels: { ...WL,
    'horse and foal': 'Pferd und Fohlen', 'hen and chick': 'Huhn und Küken', 'sheep and lamb': 'Schaf und Lamm', size: 'Größe', color: 'Farbe',
    'has four legs': 'hat vier Beine', 'has a mane': 'hat eine Mähne', 'has two legs': 'hat zwei Beine', 'has a beak': 'hat einen Schnabel', 'has wool': 'hat Wolle',
    // the review of 2026-12-16 (rows 77, 78): every animal one clue that differs besides the size; the sentence «Das Lamm ist wie seine Mutter: es hat ___. Es ist anders: es ist ___.»
    'drinks milk from its mother': 'trinkt Milch bei der Mutter', 'has fluffy down': 'hat Flaum',
    The: 'Das', 'is like its parent because': 'ist wie seine Mutter: es hat', ',': '.', 'but different because': 'Es ist anders: es ist',
  } },
  'G1-641': { labels: { ...WL,
    'our grown bean plant': 'unsere große Bohnenpflanze', 'seedling 1': 'Keimling 1', 'seedling 2': 'Keimling 2', 'seedling 3': 'Keimling 3', leaves: 'Blätter',
    'Compare each seedling with our grown bean plant: circle same or different.': 'Vergleiche jeden Keimling mit unserer großen Bohnenpflanze: Kreise gleich oder anders ein.',
    'leaf shape': 'Blattform', same: 'gleich', different: 'anders', size: 'Größe', color: 'Farbe',
    'My seedlings are different from each other because': 'Meine Keimlinge sind verschieden, weil',
  } },
  'G1-652': { labels: { ...WL,
    'Trace the reminder. Say it in a friendly voice.': 'Spure die Erinnerung nach. Sag sie freundlich.', 'Circle one way you helped a friend this week.': 'Kreise ein, wie du diese Woche einem Kind geholfen hast.',
    'wash before lunch': 'ans Hände­waschen erinnern', 'sit in the shade': 'ein Kind in den Schatten holen', 'ask a friend to play': 'ein Kind zum Spielen holen', 'get a grown-up': 'einen Erwachsenen holen',
    'how I helped a friend': 'so habe ich geholfen', 'trace word Let\'s wash our hands!': 'Nachspurwort Hände waschen!', 'Let\'s wash our hands!': 'Hände waschen!',
    'a hot day at recess': 'ein heißer Tag in der Pause', 'Get out of the sun!': 'Komm sofort raus aus der Sonne!', 'Come sit with me in the shade!': 'Setz dich doch zu mir in den Schatten!',
    'after running': 'nach dem Rennen', 'Let’s get a drink of water!': 'Wollen wir zusammen Wasser trinken?', 'Go drink water. Hurry!': 'Geh Wasser trinken. Schnell!',
    'before lunch': 'vor dem Mittagessen', 'Let’s wash our hands before lunch!': 'Komm, wir waschen vor dem Essen die Hände!', 'Wash your hands. Now!': 'Wasch dir die Hände. Sofort!',
    'one way I helped a friend this week': 'so habe ich diese Woche einem Kind geholfen', 'a friend sits alone': 'ein Kind sitzt allein',
    'Do you want to play ball with us?': 'Willst du mit uns Ball spielen?', 'Stop sitting there. Play!': 'Sitz nicht rum. Spiel!',
    'A friendly voice works better because': 'Freundlich sprechen hilft mehr, weil',
  } },
});

/* ================================================================ noso-sv-1 (Swedish source; labels, split at « · » and «: ») */
const SVK = /( · |: )/;
const SVT = { Facit: 'Lösung', 'Till läraren': 'Für die Lehrkraft', 'Säkerhet': 'Sicherheit', 'writing lines': 'Schreiblinien' };
// a German word longer than its Swedish twin carries a soft hyphen; the one-line word box may break it there (only boxes holding one)
const softWrap = (h) => h.replace(/<span class="(s1-word|c3-label)"([^>]*?)(?: style="([^"]*)")?>([^<]*\u00ad[^<]*)<\/span>/g, (m, c, a, st, txt) => `<span class="${c}"${a} style="${st ? st + ';' : ''}white-space:normal;hyphens:manual">${txt}</span>`);
Object.assign(GERMAN, {
  'G1-773': { split: SVK, html: softWrap, labels: { ...SVT,
    Dagordning: 'Tagesordnung', 'Vad har hänt sedan sist?': 'Was ist seit dem letzten Mal passiert?', 'Förslag att rösta om': 'Vorschläge zum Abstimmen', 'Övrigt': 'Sonstiges',
    'Förslaget': 'Der Vorschlag', 'Skriv eller rita förslaget': 'Schreibe oder male den Vorschlag.', 'Rita ett streck för varje röst.': 'Mach für jede Stimme einen Strich.',
    ja: 'ja', nej: 'nein', 'Ringa in det som fick flest röster.': 'Kreise ein, was die meisten Stimmen bekommen hat.', 'Flest röster:': 'Die meisten Stimmen:', 'lika många': 'gleich viele',
    'Eleverna turas om att vara ordförande och sekreterare. Ordföranden läser dagordningen och bockar av varje punkt, alla får säga sin mening, och sedan röstar klassen. Det som får flest röster blir klassens beslut.':
      'Die Kinder übernehmen abwechselnd die Gesprächsleitung und das Protokoll. Die Gesprächsleitung liest die Tagesordnung vor und hakt jeden Punkt ab, alle dürfen ihre Meinung sagen, dann stimmt die Klasse ab. Was die meisten Stimmen bekommt, ist der Beschluss der Klasse.',
    'Den som inte fick sin vilja igenom har ändå blivit lyssnad på. Prata om det.': 'Wer sich nicht durchsetzen konnte, wurde trotzdem angehört. Sprechen Sie mit den Kindern darüber.',
    'Klassråd': 'Klassenrat', 'Rita ett streck för varje röst. Räkna rösterna.': 'Mach für jede Stimme einen Strich. Zähle die Stimmen.',
    'Ordförande': 'Gesprächs\u00adleitung', 'Sekreterare': 'Protokoll', Beslut: 'Beschluss', 'vad bestämde klassen?': 'Was hat die Klasse beschlossen?',
  } },
  'G1-777': { split: SVK, labels: { ...SVT,
    skolan: 'die Schule', 'mitt hem': 'mein Zuhause', 'Rita din väg från hemmet till skolan.': 'Male deinen Weg von zu Hause zur Schule.',
    'Klassen går en del av skolvägen och stannar vid övergångsställen och korsningar. Sedan ritar barnen sin egen väg som en karta sedd uppifrån.':
      'Die Klasse geht einen Teil des Schulwegs ab und hält an Zebrastreifen, Ampeln und Kreuzungen. Danach malen die Kinder ihren eigenen Weg als Karte von oben.',
    'Barn som inte vill eller får visa var de bor ritar en påhittad väg.': 'Kinder, die nicht zeigen möchten oder dürfen, wo sie wohnen, malen einen ausgedachten Weg.',
    'Ha gärna en vuxen per fem barn under promenaden.': 'Nehmen Sie für den Gang möglichst einen Erwachsenen für je fünf Kinder mit.', 'Min skolväg': 'Mein Schulweg',
    'övergångsställe': 'Zebrastreifen', 'en farlig plats': 'eine gefährliche Stelle', 'en trygg plats': 'eine sichere Stelle',
    'Rita din väg. Måla en röd prick vid en farlig plats och en grön prick vid en trygg plats.': 'Male deinen Weg. Male einen roten Punkt an eine gefährliche Stelle und einen grünen Punkt an eine sichere Stelle.',
    'Varför är platsen farlig? Skriv.': 'Warum ist die Stelle gefährlich? Schreibe.',
  } },
  /* the church of the Swedish walk -> das Rathaus (a church picture only where the page is about a Fest) */
  'G1-778': { split: SVK, html: softWrap, swap: K.swapField('data/noso/noso-sv-1.js', 'NAROMRADE', (all) => all.map((x) => (x.text === 'kyrka' ? { text: 'rådhus', f: { art: 'rathaus' } } : x))), labels: { ...SVT,
    'Pricka av det du ser.': 'Hake ab, was du siehst.', 'rådhus': 'Rathaus', hus: 'Haus', bibliotek: 'Bücherei', bro: 'Brücke', lekplats: 'Spiel\u00adplatz', skog: 'Wald', gunga: 'Schaukel',
    'hållplats': 'Halte\u00adstelle', 'åker': 'Feld', 'Rita det mest spännande du såg.': 'Male das Spannendste, was du gesehen hast.',
    'Vi går på trottoaren och går bara över gatan vid övergångsställen.': 'Wir gehen auf dem Gehweg und gehen nur am Zebrastreifen oder an der Ampel über die Straße.',
    'Klassen går en runda i närområdet. Barnen prickar av det de ser och fotograferar gärna.': 'Die Klasse macht einen Rundgang rund um die Schule. Die Kinder haken ab, was sie sehen, und dürfen gern fotografieren.',
    'Ha gärna en vuxen per fem barn. Klassen går på trottoaren och går bara över gatan vid övergångsställen.': 'Nehmen Sie möglichst einen Erwachsenen für je fünf Kinder mit. Die Klasse geht auf dem Gehweg und nur am Zebrastreifen oder an der Ampel über die Straße.',
    'Upptäcktsfärd i närområdet': 'Erkundung rund um die Schule', 'Pricka av det du ser. Skriv var du såg det.': 'Hake ab, was du siehst. Schreibe, wo du es gesehen hast.',
    'Pricka av det du ser. Skriv vad man gör där.': 'Hake ab, was du siehst. Schreibe, was man dort macht.',
  } },
  /* the karljohan out: its German name (Steinpilz, Herrenpilz) ends in -pilz and gives the answer away */
  'G1-769': { split: SVK, swap: K.swapField('data/noso/noso-sv-1.js', 'SVAMP_SORT', (all) => all.filter((x) => x.text !== 'karljohan')), labels: { ...SVT,
    'Skriv rätt siffra vid ordet.': 'Schreibe die richtige Zahl zum Wort.', skivor: 'Lamellen', fot: 'Stiel', hatt: 'Hut', '1 hatt': '1 Hut', '2 skivor': '2 Lamellen', '3 fot': '3 Stiel',
    'Är det en svamp eller en växt? Kryssa.': 'Ist es ein Pilz oder eine Pflanze? Kreuze an.', svamp: 'Pilz', 'växt': 'Pflanze',
    kantarell: 'Pfifferling', 'fjällskivling': 'Parasol', 'blåbärsris': 'Heidelbeerstrauch', mossa: 'Moos',
    'Titta, rör inte, smaka aldrig på svamp.': 'Pilze nur anschauen, nicht anfassen, nie probieren!',
    'En svamp är varken en växt eller ett djur. Många svampar har hatt och fot, och skivor eller rör under hatten.': 'Ein Pilz ist weder eine Pflanze noch ein Tier. Viele Pilze haben einen Hut und einen Stiel und unter dem Hut Lamellen oder Röhren.',
    'Titta, rör inte, smaka aldrig. Barnen tvättar händerna om de har rört en svamp.': 'Anschauen, nicht anfassen, nie probieren. Kinder, die doch einen Pilz angefasst haben, waschen sich die Hände.',
    'Svampar i skogen': 'Pilze im Wald', 'Skriv svampens delar.': 'Schreibe die Teile des Pilzes.',
    'Varför smakar man aldrig på en svamp man hittar? Skriv.': 'Warum probiert man nie einen Pilz, den man findet? Schreibe.',
    'Varför smakar man aldrig på en svamp man hittar? Den kan vara giftig.': 'Warum probiert man nie einen Pilz, den man findet? Er kann giftig sein.',
  } },
  'G1-772': { split: SVK, html: softWrap, labels: { ...SVT,
    'Vem har gått här? Dra streck från spåret till djuret.': 'Wer ist hier gelaufen? Verbinde die Spur mit dem Tier.',
    'rådjur': 'Reh', ekorre: 'Eich\u00adhörnchen', hare: 'Hase', 'kråka': 'Krähe', hund: 'Hund', 'räv': 'Fuchs',
    'Rita ett spår du har sett på skolgården.': 'Male eine Spur, die du auf dem Schulhof gesehen hast.',
    'Rävens tassavtryck går på en rak rad. Hunden går hit och dit. Haren hoppar': 'Die Pfotenabdrücke des Fuchses liegen in einer geraden Reihe. Der Hund läuft hin und her. Der Hase hoppelt',
    'de stora bakfötterna hamnar framför de små framfötterna. Rådjuret har klövar i två delar. Ekorren hoppar med fötterna bredvid varandra. Fågeln har tre tår framåt och en bakåt.':
      'Die großen Hinterpfoten landen vor den kleinen Vorderpfoten. Das Reh hat Hufe aus zwei Teilen. Das Eichhörnchen hüpft mit den Füßen nebeneinander. Der Vogel hat drei Zehen nach vorn und eine nach hinten.',
    'spår 1': 'Spur 1', 'spår 2': 'Spur 2', 'spår 3': 'Spur 3', 'spår 4': 'Spur 4', 'spår 5': 'Spur 5', 'spår 6': 'Spur 6',
    'Spår i snön': 'Spuren im Schnee', 'Välj ett spår. Vart tror du att djuret var på väg? Skriv.': 'Wähle eine Spur. Wohin wollte das Tier wohl? Schreibe.',
  } },
});

/* ================================================================ the German review of 2026-12-16 (DE-SU-B fix round)
 * Swaps that need the level (spec.swap gets { args, ctx, type }), and spec.post: the last German step of every page of
 * this batch. Every page: the teacher page's head «Für die Lehrkraft»; on a bank page the line «Lesen Sie den Kasten
 * vor.» only where the level has the box (Stufe 1: the child listens). The 17 dk types that had no teacher page get one:
 * the answer of every closed item, what counts on the open ones, the safety rule. */
const path = require('path');
const WGD = path.join(__dirname, '..', '..');
const KIT = require(path.join(WGD, 'types', '_shared', 'lit-de-3c-kit.js'));
const cheerio = require(require.resolve('cheerio', { paths: [WGD] }));
const titleOf = (id) => { const s = require(path.join(WGD, 'i18n', 'strings.de.json'))[id]; if (!s || !s.title) throw new Error('su-de-1b-german: no German title for ' + id); return s.title; };
const keyText = (pairs) => pairs.map(([a, b], i) => `${i + 1}. ${a}${/[.?!“]$/.test(a) ? ' –' : ':'} ${b}`).join('; ') + '.';
const addPage = (de, id, parts) => { de.extraPages = [...(de.extraPages || []), KIT.teacherPage(titleOf(id), parts.filter((x) => x && x.text))]; return de; };
/** a part added to the type's own teacher page (its last part) */
const addPart = (de, part) => {
  const inner = KIT.teacherPage('x', [part]).bodyHtml.replace(/^<div data-c3-teacherpage="1"[^>]*>/, '').replace(/<\/div>$/, '');
  let done = false;
  de.extraPages = (de.extraPages || []).map((p) => (!done && /data-c3-teacherpage="1"/.test(p.bodyHtml) ? (done = true, { ...p, bodyHtml: p.bodyHtml.replace(/<\/div>$/, inner + '</div>') }) : p));
  if (!done) throw new Error('su-de-1b-german: no teacher page to add to');
  return de;
};
const HOW = /(data-c3-teacherlabel="1">So wird das Blatt genutzt<\/div><div [^>]*data-c3-teacher="1"[^>]*>)([^<]*)(<\/div>)/;
const how = (de, fn) => { de.extraPages = (de.extraPages || []).map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(HOW, (m, a, t, b) => a + fn(t) + b) })); return de; };
/** every page of the batch: one head for the teacher; the box read aloud only where the level has one */
function common(de, lv, spec) {
  de.extraPages = (de.extraPages || []).map((p) => ({ ...p, title: p.title && p.title.replace(/^Für die Erwachsenen: /, 'Für die Lehrkraft: '), bodyHtml: p.bodyHtml.replace(/Hinweis für die Erwachsenen/g, 'Hinweis für die Lehrkraft') }));
  if (spec.bank) {
    const box = /data-tx-part="learn"/.test(de.bodyHtml);
    how(de, (t) => {
      let x = box ? t : t.replace(/ ?Lesen Sie den Kasten vor\.(?= |$)/g, '').trim();
      if (box && lv === 1 && !/Kasten vor/.test(x)) x = 'Lesen Sie den Kasten vor. ' + x;
      return x;
    });
  }
  return de;
}
const tx = (de, sel) => { const $ = cheerio.load(de.bodyHtml, null, false); const e = $(sel).first(); if (!e.length) throw new Error('su-de-1b-german: nothing at ' + sel); return e.text().trim(); };
const has = (de, s) => de.bodyHtml.includes(s);
const NOFALSE = 'Hier gibt es keine falsche Antwort.';

const PLACE_DE = { classroom: 'das Klassenzimmer', street: 'die Straße', library: 'die Bücherei', pool: 'das Schwimmbad' };
const CITIZEN_DE = { fish: ['Leon und die Fische', 'Leon füttert die Fische', 'zuverlässig'], alone: ['Ben und das Kind, das allein sitzt', 'Er fragt das Kind, ob es mitspielt', 'freundlich'],
  paint: ['Maja und die Farbe', 'Sie sagt: „Ich war es.“', 'ehrlich'], ball: ['Anas Gruppe und der Ball', 'Sie wechseln sich ab', 'gerecht'] };
const WORK_DE = { fisher: 'eine Fischerin', lumber: 'ein Förster', farmer: 'ein Bauer, der Weizen anbaut', ski: 'eine Skilehrerin' };
const LAND_DE = { coast: 'die Küste am Meer', forest: 'ein Wald', farmland: 'flache Felder', mountains: 'Berge mit Schnee' };
const STATION_DE = { ruler: ['ein Lineal auf dem Tisch', 'gespürt und gesehen (das Ende des Lineals zittert)'], hum: ['summen, die Finger am Hals', 'gespürt (der Hals zittert)'],
  'band-box': ['Gummibänder auf einer Schachtel', 'gesehen (und gespürt, wenn der Finger daran ist)'], drum: ['eine Trommel mit Reis darauf', 'gesehen (der Reis hüpft)'] };
const MOVE_DE = { 'pan-drum': ['der Topf neben der Trommel mit Reis', 'der Reis hat sich bewegt'], 'fork-water': ['die Stimmgabel im Wasser', 'das Wasser hat sich bewegt (es spritzt)'],
  speaker: ['die Hand auf dem Lautsprecher', 'Zittern gespürt'] };
const PHONE_DE = { tight: ['Schnur gespannt', 'gehört'], loose: ['Schnur locker', 'nicht gehört'], chair: ['Schnur berührt einen Stuhl', 'nicht gehört (oder viel leiser)'] };
const FAM_DE = { cat: ['Katze', 'füttert, trägt (im Maul), wärmt, beschützt', 'ruft, folgt'], kangaroo: ['Känguru', 'füttert, trägt (im Beutel), wärmt, beschützt', 'ruft, folgt'],
  penguin: ['Pinguin', 'füttert, wärmt, beschützt (manche tragen das Küken auf den Füßen)', 'ruft, folgt'], robin: ['Rotkehlchen', 'füttert, wärmt, beschützt', 'ruft, folgt (wenn es fliegen kann)'] };
const PAIR_DE = { horse: 'Pferd und Fohlen', sheep: 'Schaf und Lamm', hen: 'Huhn und Küken' };
const CLUE_DE = { size: 'Größe', color: 'Farbe', 'has four legs': 'hat vier Beine', 'has a mane': 'hat eine Mähne', 'has two legs': 'hat zwei Beine', 'has a beak': 'hat einen Schnabel', 'has wool': 'hat Wolle',
  'drinks milk from its mother': 'trinkt Milch bei der Mutter', 'has fluffy down': 'hat Flaum' };
const FRIEND_DE = { lunch: ['vor dem Mittagessen', 'Komm, wir waschen vor dem Essen die Hände!'], shade: ['ein heißer Tag in der Pause', 'Setz dich doch zu mir in den Schatten!'],
  play: ['ein Kind sitzt allein', 'Willst du mit uns Ball spielen?'], water: ['nach dem Rennen', 'Wollen wir zusammen Wasser trinken?'] };
const DAY_DE = { September: 12, October: 10, November: 9, December: 8, January: 9 };
const MONTH_DE = { September: 'September', October: 'Oktober', November: 'November', December: 'Dezember', January: 'Januar' };
const SAFE = (text) => ({ label: 'Sicherheit', text });

/** the teacher page of each of the 17 dk types (review row 68): key, what counts, safety */
const LOESUNG = {
  'G1-653': (de, lv) => [{ label: 'Lösung', text: keyText(de.meta.pairs.map((p) => { const [r, pl] = p.split('>'); return [tx(de, `[data-s1-rule="${r}"]`), PLACE_DE[pl]]; })) },
    lv === 3 && { label: 'Der eigene Teil des Kindes', text: 'Es zählt jede Regel für den Schulhof mit einem passenden Grund, z. B. „Wir warten an der Rutsche, bis wir dran sind, damit keiner herunterfällt.“' },
    { label: 'So geht es', text: 'Lesen Sie die Regeln vor. Sprechen Sie darüber, warum eine Regel an ihren Ort gehört: wer wird geschützt, was passiert ohne sie?' }],
  'G1-669': () => [{ label: 'Lösung', text: NOFALSE + ' Die Kreuze bei den Gesprächsregeln sagen ehrlich, woran sich das Kind gehalten hat. „___ hat gesagt:“ gibt wieder, was ein anderes Kind gesagt hat; „Ich denke, …“ ist die eigene Meinung. Beim Dienstplan zählt jeder Dienst, den das Kind gern macht.' },
    { label: 'So geht es', text: 'Führen Sie den Klassenrat mit den drei Gesprächsregeln durch und hängen Sie den Dienstplan sichtbar auf. Lesen Sie Kindern, die noch nicht sicher lesen, die Regeln vor.' }],
  'G1-654': (de, lv) => [{ label: 'Lösung', text: keyText(de.meta.items.map((i) => [CITIZEN_DE[i][0], `${CITIZEN_DE[i][1]} (${CITIZEN_DE[i][2]})`])) },
    has(de, 'Noch eine:') && { label: 'Der eigene Teil des Kindes', text: 'Es zählt jede hilfreiche Antwort, z. B. „Ich würde ihm helfen, die Buntstifte aufzuheben.“' }],
  'G1-656': (de) => { const L = GERMAN['G1-656'].labels, T = { who: 'Wer hat das Foto gemacht?', when: 'Wann wurde es gemacht?', where: 'Wo wurde das Foto gemacht?' };
    return [{ label: 'Lösung', text: keyText(de.meta.items.map((x) => { const [k, v] = [x.slice(0, x.indexOf(':')), x.slice(x.indexOf(':') + 1)]; return [T[k], L[v] || v]; })) },
      has(de, 'haben die Menschen') && { label: 'Der eigene Teil des Kindes', text: 'Es zählt, was man auf dem Foto wirklich sieht (z. B. „… sind mit dem Fahrrad gefahren.“).' },
      { label: 'So geht es', text: 'Die Antworten stehen auf der Postkarte: der Name des Fotostudios und der Ort mit der Jahreszahl auf der Rückseite. Zeigen Sie, wo man auf einer echten alten Postkarte nachschaut.' }]; },
  'G1-660': (de, lv) => [{ label: 'Lösung', text: keyText(de.meta.pairs.map((p) => { const [w, l] = p.split('>'); return [WORK_DE[w], LAND_DE[l]]; })) },
    lv === 3 && { label: 'Der eigene Teil des Kindes', text: 'Es zählt ein Ort mit einer Arbeit, die zu seiner Landschaft passt, z. B. „Ort: am Meer. Dort können die Menschen fischen, denn dort gibt es das Meer und seine Fische.“' }],
  'G1-626': (de) => [{ label: 'Lösung', text: 'Erwartet: ' + keyText(de.meta.items.map((i) => STATION_DE[i])) + ' Es zählt, was das Kind an der Station wirklich beobachtet hat.' },
    has(de, 'Der Ton kam, als') && { label: 'Der eigene Teil des Kindes', text: 'Es zählt jeder Teil, der gezittert hat (das Lineal, der Hals, die Gummibänder, das Trommelfell).' },
    SAFE('Gummibänder nur wenig dehnen und nicht schnipsen lassen; nie in Richtung Gesicht. Die Kinder summen leise.')],
  'G1-627': (de) => [{ label: 'Lösung', text: 'Erwartet: ' + keyText(de.meta.items.map((i) => MOVE_DE[i])) },
    has(de, 'Der Ton hat') && { label: 'Der eigene Teil des Kindes', text: 'Es zählt, was sich bewegt hat: den Reis, das Wasser oder meine Hand.' },
    SAFE('Die Stimmgabel nur auf eine weiche Unterlage schlagen, nicht an Zähne, Ohren oder Augen halten. Den Lautsprecher leise stellen.')],
  'G1-628': (de) => [{ label: 'Lösung', text: 'Erwartet: ' + keyText(de.meta.items.map((i) => PHONE_DE[i])) + ' Der Plan (welche Becher, welche Schnur) hat keine falsche Antwort.' },
    has(de, 'Das haben wir geändert') && { label: 'Der eigene Teil des Kindes', text: 'Es zählt z. B. „Wir haben die Schnur gespannt.“ oder „Die Schnur darf nichts berühren.“' },
    SAFE('Die Löcher in die Becher sticht ein Erwachsener vor. Nicht an der gespannten Schnur ziehen, bis sie reißt.')],
  'G1-629': (de) => [{ label: 'Lösung', text: 'Erwartet: 1. Klappe zu: nicht gesehen; 2. Klappe auf: gesehen. Ohne Licht sehen wir nichts.' },
    has(de, 'Ich konnte das Spielzeug sehen, wenn') && { label: 'Der eigene Teil des Kindes', text: 'Es zählt z. B. „… die Klappe offen war.“ oder „… Licht in den Kasten kam.“' }],
  'G1-633': () => [{ label: 'Lösung', text: NOFALSE + ' Jedes Paar denkt sich seinen eigenen Blink-Code aus. „Stimmt es?“ ist „ja“, wenn die gelesene Nachricht dieselbe ist wie die gesendete.' },
    SAFE('Die Taschenlampe nie in die Augen richten, auch nicht kurz.')],
  'G1-636': (de) => [{ label: 'Lösung', text: 'Am Tag: die Sonne (manchmal auch der Mond). In der Nacht: der Mond und die Sterne.' },
    has(de, 'Am Tag sind die Sterne auch da, aber') && { label: 'Der eigene Teil des Kindes', text: 'Es zählt z. B. „… die Sonne ist so hell, dass wir sie nicht sehen.“' },
    SAFE('Nie direkt in die Sonne schauen, auch nicht mit einer Sonnenbrille.')],
  'G1-635': () => [{ label: 'Lösung', text: NOFALSE + ' Es zählt, was das Kind am Abend gesehen hat. Erwartet: Nach dem Neumond wird der helle Teil von Tag zu Tag größer bis zum Vollmond, danach wieder kleiner.' },
    SAFE('Den Mond am Abend mit den Eltern beobachten, nicht allein draußen.')],
  'G1-637': (de, lv) => [{ label: 'Lösung', text: 'Die Säulen: ' + de.meta.months.map((m) => `${MONTH_DE[m]} ${DAY_DE[m]} Stunden`).join(', ') + '. Der Dezember hat den kürzesten Tag.' + (lv === 3 ? ' Die Vermutung für April zählt, wenn sie begründet ist; wirklich sind es etwa 14 Stunden.' : '') },
    { label: 'So geht es', text: 'Die Zahlen stehen auf dem Blatt (am 21. des Monats, Mitte Deutschlands, gerundet). Im Norden sind die Tage im Winter etwas kürzer, im Süden etwas länger.' }],
  'G1-638': (de) => [{ label: 'Lösung', text: keyText(de.meta.families.map((f) => [FAM_DE[f][0], `Elterntier ${FAM_DE[f][1]}; Junges ${FAM_DE[f][2]}`])) + (has(de, 'nie um seine Jungen') ? ' Das Elterntier, das sich nie um seine Jungen kümmert: die Meeresschildkröte.' : '') },
    has(de, 'damit das Junge') && { label: 'Der eigene Teil des Kindes', text: 'Es zählt jeder Satz, der zum Tier passt, z. B. „Die Katze trägt das Kätzchen, damit das Junge sicher ist.“' },
    { label: 'So geht es', text: 'Bei den Tieren kreisen die Kinder alles ein, was stimmt; mehrere Kreise sind richtig. Sprechen Sie über jedes Bild.' }],
  'G1-640': (de) => [{ label: 'Lösung', text: keyText(de.meta.clueOrder.map((c) => { const [id, rest] = [c.slice(0, c.indexOf(':')), c.slice(c.indexOf(':') + 1)]; const cl = rest.split(',').map((x) => x.split('=')); return [PAIR_DE[id], 'gleich: ' + cl.filter((x) => x[1] === 'same').map((x) => CLUE_DE[x[0]]).join(', ') + '; anders: ' + cl.filter((x) => x[1] === 'different').map((x) => CLUE_DE[x[0]]).join(', ')]; })) },
    has(de, 'ist wie seine Mutter') && { label: 'Der eigene Teil des Kindes', text: 'Es zählt z. B. „Das Lamm ist wie seine Mutter: es hat Wolle. Es ist anders: es ist kleiner.“' }],
  'G1-641': (de) => [{ label: 'Lösung', text: NOFALSE + ' Es zählt, was das Kind an seinem Keimling sieht. Erwartet: die Größe ist anders, die Farbe meist gleich; die ersten Blätter einer Bohne sind oft anders geformt als die späteren.' }],
  'G1-652': (de, lv) => [{ label: 'Lösung', text: lv === 1 ? NOFALSE + ' Das Kind kreist ein, wie es wirklich geholfen hat.' : 'Ein Freund hört auf die freundliche Erinnerung: ' + keyText(de.meta.items.map((x) => FRIEND_DE[x.split('@')[0]])) },
    has(de, 'Freundlich sprechen hilft mehr, weil') && { label: 'Der eigene Teil des Kindes', text: 'Es zählt z. B. „… dann macht der andere gern mit.“' }],
};
/** a level's own reading of the page (review row 40): the general text names only the tasks the level has */
const HOWLV = {
  'G1-852': (lv) => (t) => (lv < 3 ? t.replace(' Danach schreibt das Kind, wo sein eigener Platz ist, mit Lagewörtern (neben, nah bei, links von, rechts von, zwischen, hinter, vor).', '') : t),
  'G1-875': (lv) => (t) => (lv === 1 ? t.replace('Das Kind wählt aus, was jedes nutzt, und sortiert, was gut oder schlecht für das Wasser ist.', 'Das Kind wählt aus, was jedes nutzt.') : lv === 3 ? t + ' Danach schreibt es zwei Gründe.' : t),
};
/** a part added to a teacher page that exists (review rows 81, 82, 86, 87) */
const EXTRA = {
  'G1-769': (lv) => [lv > 1 && { label: 'Die Teile des Pilzes', text: 'Es zählt jedes Wort am richtigen Platz; die Wörter stehen auf dem Blatt zum Abschreiben.' },
    lv === 3 && { label: 'Der eigene Teil des Kindes', text: 'Es zählt: Der Pilz kann giftig sein; man kann davon sehr krank werden.' }],
  'G1-773': (lv) => [lv === 3 && { label: 'Der eigene Teil des Kindes', text: 'Es zählt der Beschluss, den die Klasse wirklich gefasst hat.' }],
  'G1-777': (lv) => [lv === 3 && { label: 'Der eigene Teil des Kindes', text: 'Es zählt jeder Grund, der zur Stelle passt: viele Autos, keine Ampel, man sieht die Autos schlecht, eine Einfahrt.' }],
  'G1-778': (lv) => [lv === 2 && { label: 'Der eigene Teil des Kindes', text: 'Es zählt jede Ortsangabe, die zum Rundgang passt (z. B. „neben der Schule“, „am Bach“).' },
    lv === 3 && { label: 'Der eigene Teil des Kindes', text: 'Es zählt, was man dort macht, z. B. Bücherei: Bücher ausleihen; Feld: dort wächst Getreide; Haltestelle: auf den Bus warten.' }],
  'G1-772': (lv) => [lv === 3 && { label: 'Der eigene Teil des Kindes', text: 'Es zählt jede passende Vermutung: Futter suchen, nach Hause in den Bau, vor einem Hund weglaufen, zu den anderen Tieren.' },
    { label: 'Ohne Schnee', text: 'Liegt kein Schnee, suchen die Kinder Spuren im Sand oder im Matsch, oder Sie machen Stempelspuren.' }],
};
const level = (at) => Number(at && at.args && at.args.difficulty);
for (const [id, spec] of Object.entries(GERMAN)) {
  const own = spec.post;
  spec.post = (de, lv, out) => {
    de = common(de, lv, spec);
    if (HOWLV[id]) how(de, HOWLV[id](lv));
    if (LOESUNG[id]) addPage(de, id, LOESUNG[id](de, lv, out));
    if (EXTRA[id]) EXTRA[id](lv).filter(Boolean).forEach((p) => addPart(de, p));
    return own ? own(de, lv, out) : de;
  };
}
/* the swaps that need the level */
// G1-653 Stufe 1: three rules and three places (review row 70), so the last line is not given away by the first
GERMAN['G1-653'].swap = (at) => {
  if (level(at) !== 1 || !at.type) return null;
  const B = require(path.join(WGD, 'data', 'social', 'dk-social-1.js'));
  const sR = B.RULES, sD = at.type.difficulty[1];
  B.RULES = at.ctx.rng.sample(sR, 3); at.type.difficulty[1] = { n: 3 };
  return () => { B.RULES = sR; at.type.difficulty[1] = sD; };
};
// G1-778: Stufe 3 asks «what does one do there?»: the swing (a thing, not a place) is left out (review row 84)
{ const church = GERMAN['G1-778'].swap;
  GERMAN['G1-778'].swap = (at) => { const u1 = church(at); const u2 = level(at) === 3 ? K.swapField('data/noso/noso-sv-1.js', 'NAROMRADE', (all) => all.filter((x) => x.text !== 'gunga'))() : null; return () => { if (u2) u2(); u1(); }; }; }
/** one more swap for a type (after the one it has) */
const swapAlso = (id, sw) => { const was = GERMAN[id].swap; GERMAN[id].swap = (at) => { const u1 = was ? was(at) : null; const u2 = sw(at); return () => { if (u2) u2(); if (u1) u1(); }; }; };
// G1-627: the library «pan» is a frying pan; the text says Topf (review row 73): a pot with two handles
swapAlso('G1-627', () => K.swapField('data/science/dk-g1.js', 'SOUND_TESTS', (all) => all.map((x) => (x.id === 'pan-drum' ? { ...x, pics: [{ theme: 'kitchen tools', noun: 'pot' }, x.pics[1]] } : x)))());
// G1-640: every animal one clue that differs besides the size (review row 77): the foal and the lamb drink milk, the chick has down
swapAlso('G1-640', () => K.swapField('data/science/dk-g1.js', 'PARENT_YOUNG', (all) => all.map((p) => (p.id === 'hen'
  ? { ...p, clues: { size: 'different', 'has two legs': 'same', 'has a beak': 'same', 'has fluffy down': 'different' } }
  : { ...p, clues: { ...p.clues, 'drinks milk from its mother': 'different' } })))());
// G1-652: «ein Kind ans Händewaschen erinnern» beside a tap, not a lunch box (review row 79)
swapAlso('G1-652', () => K.swapField('data/science/dk-g1.js', 'HELP_WAYS', (all) => [{ theme: 'around the house', noun: 'faucet' }, ...all.slice(1)])());
// G1-769: more things to sort, in a new order every copy (review row 85): Champignon, Klee, Löwenzahn
swapAlso('G1-769', () => K.swapField('data/noso/noso-sv-1.js', 'SVAMP_SORT', (all) => [...all, { text: 'champinjon', f: { pic: 'vegetables/mushroom' }, k: 0 }, { text: 'klöver', f: { pic: 'flowers/clover' }, k: 1 }, { text: 'maskros', f: { pic: 'flowers/dandelion' }, k: 1 }])());
Object.assign(GERMAN['G1-769'].labels, { champinjon: 'Champignon', 'klöver': 'Klee', maskros: 'Löwenzahn' });
// G1-772 Stufe 3: six tracks, as many as Stufe 2 (review row 86)
swapAlso('G1-769', () => K.swapField('data/noso/noso-sv-1.js', 'SVAMP_MIN', 1)());
swapAlso('G1-769', () => K.swapField('data/noso/noso-sv-1.js', 'SVAMP_SHUFFLE', true)()); // a free order: the anti-pattern order of four things always gives the same shape (abba)
swapAlso('G1-772', () => K.swapField('data/noso/noso-sv-1.js', 'SPAR_LAYOUT', { n: { 1: 4, 2: 6, 3: 6 }, cardH: { 1: 112, 2: 100, 3: 74 }, figSize: { 1: 96, 2: 86, 3: 64 } })());
// the teacher's notes the review asked for (rows 81, 82, 83)
{ const add = (id, key, more) => { const L = GERMAN[id].labels; if (!L[key]) throw new Error('su-de-1b-german: no label ' + key.slice(0, 40)); L[key] = L[key] + more; };
  add('G1-773', 'Den som inte fick sin vilja igenom har ändå blivit lyssnad på. Prata om det.', ' Bei Gleichstand: noch einmal darüber sprechen und neu abstimmen; bleibt es gleich, wird der Vorschlag nicht angenommen.');
  add('G1-777', 'Ha gärna en vuxen per fem barn under promenaden.', ' Gefährlich sind zum Beispiel Kreuzungen ohne Ampel, Einfahrten und Stellen zwischen parkenden Autos. Auch am Zebrastreifen gilt: erst schauen, ob die Autos halten.');
  const L = GERMAN['G1-778'].labels, k = 'Klassen går en runda i närområdet. Barnen prickar av det de ser och fotograferar gärna.';
  L[k] = L[k].replace('und dürfen gern fotografieren.', 'und dürfen fotografieren, aber keine fremden Menschen.'); }
// G1-637: the daylight hours on the page (decision 3 of the fix brief): the middle of Germany, the 21st, rounded
GERMAN['G1-637'].html = (h) => {
  const ms = [...new Set([...h.matchAll(/data-g1-month="(September|October|November|December|January)"/g)].map((m) => m[1]))];
  const line = ms.map((m) => `${MONTH_DE[m]} ${DAY_DE[m]}`).join(' · ');
  const at = '>Stunden mit Tageslicht am 21. des Monats (Mitte Deutschlands, in vollen Stunden)</span></div>';
  if (!h.includes(at)) return h;
  return h.replace(at, at + `<div class="dk-row" style="gap:0px;justify-content:flex-start;width:100%"><span class="dk-word" data-dk-box="" data-g1-values="1" style="font-size:16px;font-weight:800">${line}</span></div>`);
};

module.exports = { GERMAN };
