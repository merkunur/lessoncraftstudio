/**
 * German texts of Batch DE-SU-D (German Sachunterricht Klasse 3, 2026-12-17), part B: the bank-driven English types
 * (curr-en tx1, tx2, tx3, tx5, tx7b: their German bank entry in su-de-3d-banks.js and the frames of the Vorschule batch,
 * data/sach/su-de-k-german.js TX1F …), and the label pages of the t1, t4 and noso types. Read by su-de-3d-german.js.
 */
'use strict';
const path = require('path');
const K = require('./su-de-k-german.js');
const BK = require('./su-de-3d-banks.js');
const TX1 = 'data/curr-en/tx1.js', TX2 = 'data/curr-en/tx2.js', TX3 = 'data/curr-en/tx3.js', TX5 = 'data/curr-en/tx5.js', TX7B = 'data/curr-en/tx7b.js';

/** the lead lines a grade-3 page prints */
const G3L = {
  'Read each problem. Check the best answer.': 'Lies jede Aufgabe. Kreuze die beste Antwort an.',
  'Read each problem. Circle the best answer.': 'Lies jede Aufgabe. Kreise die beste Antwort ein.',
  'Read each one. Check the better answer.': 'Lies jede Aufgabe. Kreuze die bessere Antwort an.',
};
/** what counts on an open part: never «there is no wrong answer» where the key expects a content (review DE-SU-B) */
const OWN = [[/^There is no wrong answer here: accept (.+)\.$/, 'Es zählt: $1.']];
/** an order part's key: the cards in their right order, then the numbers as the boxes read them (review DE-SU-C) */
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const ORDER_KEYS = [];
for (const grp of Object.values(BK)) if (grp && typeof grp === 'object') for (const e of Object.values(grp)) if (e && typeof e === 'object') for (const p of Object.values(e)) if (p && Array.isArray(p.lists)) for (const L of p.lists) if (L.steps) ORDER_KEYS.push(L);
const ORDER = ORDER_KEYS.map((L) => [new RegExp(reEsc(L.head) + ':? ((?:\\d+, )+\\d+) \\(top to bottom\\)', 'g'),
  (m, nums) => `${L.head} ${L.steps.map((s, i) => `${i + 1} ${s}`).join(' ')} (in den Kästchen von oben nach unten: ${nums})`]);
const ORDER_ALLOW = ['in den Kästchen von oben nach unten'];
const frame = (F, more = {}) => ({ ...F, labels: { ...F.labels, ...G3L, ...(more.labels || {}) }, rules: [...OWN, ...ORDER, ...(more.rules || []), ...F.rules], allow: [...(F.allow || []), ...ORDER_ALLOW, ...(more.allow || [])] });
const F1 = frame(K.TX1F), F2 = frame(K.TX2F), F3 = frame(K.TX3F), F5 = frame(K.TX5F), F7 = frame(K.TX7F);

const GERMAN_TX = {};
/** G3-915: the questions and the table the ramp part writes (the thing in its case: der Ball, die Murmel, das Spielzeugauto) */
const THING = { 'toy car': ['das Spielzeugauto', 'das Spielzeugauto'], marble: ['die Murmel', 'die Murmel'], ball: ['der Ball', 'der Ball'] };
const TH = '(toy car|marble|ball)';
const bk = (n) => (Number(n) === 1 ? '1 Buch' : n + ' Bücher');
const bkD = (n) => (Number(n) === 1 ? '1 Buch' : n + ' Büchern');
const RAMP = {
  labels: { 'Ramp height': 'Höhe der Rampe', 'Read the question. Check the best answer.': 'Lies die Frage. Kreuze die beste Antwort an.', 'How far the toy car rolled': 'So weit ist das Spielzeugauto gerollt', 'How far the marble rolled': 'So weit ist die Murmel gerollt', 'How far the ball rolled': 'So weit ist der Ball gerollt' },
  rules: [
    [new RegExp('From which ramp height did the ' + TH + ' roll the farthest\\?', 'g'), (m, t) => `Von welcher Höhe ist ${THING[t][0]} am weitesten gerollt?`],
    [new RegExp('From which ramp height did the ' + TH + ' roll the shortest distance\\?', 'g'), (m, t) => `Von welcher Höhe ist ${THING[t][0]} am wenigsten weit gerollt?`],
    [new RegExp('From which ramp height was the ' + TH + ' moving the fastest at the bottom\\?', 'g'), (m, t) => `Von welcher Höhe war ${THING[t][0]} unten am schnellsten?`],
    [new RegExp('How much farther did the ' + TH + ' roll from (\\d+) books? than from (\\d+) books?\\?', 'g'), (m, t, a, b) => `Wie viel weiter ist ${THING[t][0]} von ${bkD(a)} gerollt als von ${bkD(b)}?`],
    [new RegExp('Now the ramp is (\\d+) books? high\\. How far will the ' + TH + ' most likely roll\\?', 'g'), (m, n, t) => `Jetzt ist die Rampe ${bk(n)} hoch. Wie weit rollt ${THING[t][0]} wohl?`],
    [/\bexactly (\d+) cm\b/g, 'genau $1 cm'], [/\bless than (\d+) cm\b/g, 'weniger als $1 cm'], [/\bmore than (\d+) cm\b/g, 'mehr als $1 cm'],
    [/\b(\d+) books\b/g, '$1 Bücher'], [/\b1 book\b/g, '1 Buch'],
  ],
  allow: ['Von welcher Höhe ist war das Spielzeugauto die Murmel der Ball am weitesten wenigsten weit gerollt unten schnellsten Wie viel weiter als Jetzt Rampe hoch rollt wohl genau weniger mehr cm Buch Bücher Büchern'],
};
/* ================================================================ curr-en tx1, tx2 */
Object.assign(GERMAN_TX, {
  'G3-881': K.banked(TX1, BK.TX1['G3-881'], F1, 'Every Child Deserves Care: Needs, Safety and Telling', 'Jedes Kind hat ein Recht auf Schutz'),
  'G3-882': K.banked(TX1, BK.TX1['G3-882'], F1, 'Safe Online: Keep Personal Information Private', 'Sicher im Internet: persönliche Daten schützen'),
  'G3-883': K.banked(TX1, BK.TX1['G3-883'], F1, 'Nutrients and Fats: What They Do', 'Nährstoffe und Fette: Was sie im Körper tun'),
  'G3-877': K.banked(TX1, BK.TX1['G3-877'], F1, 'Healthy and Unhealthy Friendships', 'Was tut einer Freundschaft gut?'),
  'G3-875': K.banked(TX1, BK.TX1['G3-875'], F1, 'Medicine: Proper Use and Misuse', 'Medikamente richtig und falsch benutzt'),
  'G3-876': K.banked(TX1, BK.TX1['G3-876'], F1, 'Friends, Pressure and Saying No', 'Freunde, Gruppendruck und Nein sagen'),
  'G2-837': K.banked(TX2, BK.TX2['G2-837'], F2, 'From Natural Resource to Product', 'Vom Rohstoff zum Produkt'),
  'G3-898': K.banked(TX2, BK.TX2['G3-898'], F2, 'Nonprofits and Civic Groups Serve the Common Good', 'Vereine und Hilfsorganisationen helfen allen'),
});
/* ================================================================ curr-en tx3 */
Object.assign(GERMAN_TX, {
  'G3-919': K.banked(TX3, BK.TX3['G3-919'], F3, 'Solids, Liquids, Gases, and Changes', 'Fest, flüssig, gasförmig: Stoffe verändern sich'),
  'G3-920': K.banked(TX3, BK.TX3['G3-920'], F3, 'Energy All Around Us', 'Energie um uns herum: Licht, Schall, Wärme, Bewegung'),
  'G3-924': K.banked(TX3, BK.TX3['G3-924'], F3, 'Migration, Hibernation, and Dormancy', 'Wie Tiere und Pflanzen den Winter überstehen'),
  'G3-915': K.banked(TX3, BK.TX3['G3-915'], F3, 'Ramps, Speed, and Energy', 'Rampen, Tempo und Energie', RAMP),
  'G3-921': K.banked(TX3, BK.TX3['G3-921'], F3, 'Combine Materials to Make Things', 'Materialien verbinden: Dinge bauen'),
  'G3-916': K.banked(TX3, BK.TX3['G3-916'], F3, 'Models of the Sun, Earth, and Moon', 'Modelle von Sonne, Erde und Mond'),
  'G2-860': K.banked(TX3, BK.TX3['G2-860'], F3, 'The Sun, the Moon, and Telescopes', 'Sonne, Mond und Fernrohre'),
});
/* ================================================================ curr-en tx5, tx7b */
Object.assign(GERMAN_TX, {
  'G3-954': K.banked(TX5, BK.TX5['G3-954'], F5, 'Four Body Systems: Skeletal, Muscular, Circulatory, Respiratory', 'Vier Körpersysteme: Skelett, Muskeln, Blutkreislauf, Atmung', { labels: { muscles: 'Muskeln', heart: 'Herz', skeleton: 'Skelett', brain: 'Gehirn', ear: 'Ohr', eye: 'Auge', nose: 'Nase' } }),
  'G3-965': K.banked(TX7B, BK.TX7B['G3-965'], F7, 'Desert, Mountain, Wetland, Plain', 'Wüste, Gebirge, Küste, Ebene: So leben Menschen dort', { allow: ['gemeinsam muss verschieden Lawinenschutz Häusern gegen'] }),
  'G3-969': K.banked(TX7B, BK.TX7B['G3-969'], F7, 'Bullying and Cyberbullying: What to Do', 'Mobbing und Cybermobbing: Was tun?'),
  'G3-967': K.banked(TX7B, BK.TX7B['G3-967'], F7, 'People, Goods, and Ideas on the Move', 'Menschen, Waren und Ideen unterwegs'),
});

const LOESUNG_TX = {};
/* ================================================================ curr-en t1 (labels collected over 150 seeds a level) */
const WL = { 'writing lines': 'Schreiblinien' };
GERMAN_TX['G3-790'] = { labels: { ...WL,
  'Mia has $10. She can buy a book or go to a movie with friends. Each costs $10.': 'Mia hat 10 €. Sie kann sich ein Buch kaufen oder mit Freunden ins Kino gehen. Beides kostet 10 €.',
  'A benefit is something good you get. A cost is what you give up when you choose.': 'Ein Nutzen ist etwas Gutes, das du bekommst. Kosten sind das, worauf du verzichtest, wenn du dich entscheidest.',
  'For each card, circle the choice Mia makes when this happens. Then circle benefit or cost.': 'Kreise bei jeder Karte Mias Wahl ein. Kreise dann ein: Nutzen oder Kosten.',
  'For each card, circle the choice Leo makes when this happens. Then circle benefit or cost.': 'Kreise bei jeder Karte Leos Wahl ein. Kreise dann ein: Nutzen oder Kosten.',
  'She can lend it to her cousin later.': 'Sie kann es später ihrer Cousine leihen.', 'If she picks:': 'Wahl:', 'If he picks:': 'Wahl:', 'the book': 'das Buch', 'the movie': 'das Kino', 'it is a': 'ist das',
  benefit: 'Nutzen', cost: 'Kosten', 'She will have no new story to read at home.': 'Sie hat zu Hause keine neue Geschichte zum Lesen.', 'She laughs with her friends at a funny movie.': 'Sie lacht mit ihren Freunden über einen lustigen Film.',
  'She can read it again and again.': 'Sie kann es immer wieder lesen.', 'Saturday morning, Leo can go to soccer practice or help at the community garden.': 'Am Samstag kann Leo zum Training gehen oder im Gemeinschaftsgarten helfen.',
  'He gets better at passing the ball.': 'Er lernt, den Ball besser zuzuspielen.', 'soccer practice': 'das Training', 'the garden': 'der Garten', 'He will not practice passing before the big game.': 'Er übt vor dem großen Spiel nicht das Zuspielen.',
  'He helps grow food for the whole street.': 'Er hilft, Gemüse für die ganze Straße anzubauen.', 'He gets ready for Sunday’s game with his team.': 'Er übt mit seiner Mannschaft für das Spiel am Sonntag.', 'He learns how seeds sprout.': 'Er lernt, wie Samen keimen.',
  'He gives up planting beans with his neighbors.': 'Er verzichtet darauf, mit den Nachbarn Bohnen zu pflanzen.', 'She misses the movie with her friends.': 'Sie verpasst den Kinobesuch mit ihren Freunden.', 'She sees the movie on a giant screen.': 'Sie sieht den Film auf einer riesigen Leinwand.',
  'I would choose': 'Ich würde wählen:', because: 'weil', 'I would give up': 'Ich verzichte auf:', 'Someone else might choose the other one because': 'Jemand anderes wählt vielleicht das andere, weil',
} };
GERMAN_TX['G3-789'] = { labels: { ...WL,
  'A question for a made-up town': 'Eine Frage in einem ausgedachten Ort', 'Should our town add a dog park next to the soccer field?': 'Soll unser Ort neben dem Fußballplatz eine Hundewiese bekommen?', 'Who says what': 'Wer sagt was', 'What shapes the view': 'Was dahintersteckt',
  'Ana, age 10: “Yes. Neighbors with dogs could meet each other.”': 'Ana, 10 Jahre: „Ja. Nachbarn mit Hunden könnten sich kennenlernen.“', 'a bad thing from long ago': 'ein schlimmes Erlebnis von früher',
  'Mr. Kim, who was bitten as a boy: “No. Big dogs off a leash scare me.”': 'Herr Kraus, der als Junge gebissen wurde: „Nein. Große Hunde ohne Leine machen mir Angst.“', 'caring for a pet': 'sich um ein Haustier kümmern',
  'Mrs. Patel, who has a big dog: “Yes. My dog needs a fenced place to run.”': 'Frau Petrović, die einen großen Hund hat: „Ja. Mein Hund braucht einen eingezäunten Platz zum Rennen.“', 'people getting to know one another': 'dass Menschen sich kennenlernen',
  'Should our town build a skate park in Elm Park?': 'Soll unser Ort im Lindenpark einen Skatepark bauen?', 'Ms. Rivera, a nurse: “Yes. Kids skate in the street now, right next to the cars.”': 'Frau Roth, Krankenpflegerin: „Ja. Jetzt fahren die Kinder direkt neben den Autos Skateboard.“',
  'a favorite sport': 'ein Lieblingssport', 'Mr. Chen, who lives next door to Elm Park: “No. The noise would wake my baby.”': 'Herr Wagner, der neben dem Lindenpark wohnt: „Nein. Der Lärm würde mein Baby wecken.“',
  'keeping people from getting hurt': 'dass sich niemand verletzt', 'Jada, age 12: “Yes! I ride my board every day, and I have nowhere to go.”': 'Jana, 12 Jahre: „Ja! Ich fahre jeden Tag Skateboard und habe keinen Platz dafür.“',
  'a calm, quiet home': 'ein ruhiges Zuhause', 'room for team sports': 'Platz für Mannschaftssport', 'Mr. Brown, a soccer coach: “No. It would take half of our field.”': 'Herr Braun, ein Fußballtrainer: „Nein. Dann wäre unser halber Platz weg.“',
  'Mr. Olsen, who helps plan the town budget: “No. Fix the broken roads first.”': 'Herr Olsen, der im Gemeinderat über das Geld mitbestimmt: „Nein. Erst müssen die kaputten Straßen repariert werden.“',
  'spending tax money wisely': 'Steuergeld klug ausgeben', 'My view:': 'Ich finde:', because: 'weil', 'Someone who disagrees might care about': 'Wer anders denkt, dem ist vielleicht wichtig:',
} };
GERMAN_TX['G3-804'] = { labels: { ...WL,
  'Maya has a peanut allergy.': 'Maya hat eine Erdnussallergie.', 'Eating even a little peanut can make Maya very sick.': 'Schon ein bisschen Erdnuss kann Maya sehr krank machen.', 'She reads food labels and does not share food.': 'Sie liest auf jeder Packung nach, was drin ist, und teilt kein Essen.',
  'If she feels sick after eating, a grown-up helps right away.': 'Fühlt sie sich nach dem Essen schlecht, hilft sofort ein Erwachsener.', 'The school nurse keeps her medicine ready.': 'In der Schule liegt ihr Notfallset bereit, und die Lehrerin weiß, was zu tun ist.',
  'Does it help Maya stay healthy and safe? Circle.': 'Hilft das Maya, gesund und sicher zu bleiben? Kreise ein.', 'A friend says one bite of the peanut cookie is okay.': 'Ein Freund sagt, ein Bissen vom Erdnusskeks ist schon in Ordnung.', helps: 'hilft', 'does not help': 'hilft nicht',
  'Maya’s friend washes peanut butter off his hands before they play.': 'Mayas Freund wäscht sich die Erdnussbutter von den Händen, bevor sie spielen.', 'Maya eats the lunch she brought from home.': 'Maya isst das Pausenbrot, das sie von zu Hause mitgebracht hat.',
  'Maya feels itchy after lunch but tells no one.': 'Maya juckt es nach dem Essen, aber sie sagt es niemandem.', 'A classmate tells the teacher right away when Maya looks sick.': 'Ein Mitschüler sagt sofort der Lehrerin Bescheid, als Maya krank aussieht.',
  'Maya trades lunches with a friend at the table.': 'Maya tauscht am Tisch ihr Pausenbrot mit einer Freundin.', 'Maya reads each label before she eats a snack.': 'Maya liest vor dem Naschen auf jeder Packung, was drin ist.',
  'Leo has asthma.': 'Leo hat Asthma.', 'Sometimes the airways in Leo’s lungs get tight, and breathing is hard.': 'Manchmal werden die Atemwege in Leos Lunge eng, und das Atmen fällt schwer.', 'Smoke, dust and cold air can set off a flare-up.': 'Rauch, Staub und kalte Luft können einen Anfall auslösen.',
  'Leo follows his asthma plan and uses his inhaler when it says to.': 'Leo hält sich an seinen Asthmaplan und nimmt sein Spray, wenn es dort steht.', 'With his plan, Leo can run and play like everyone else.': 'Mit seinem Plan kann Leo rennen und spielen wie alle anderen.',
  'Does it help Leo stay healthy and safe? Circle.': 'Hilft das Leo, gesund und sicher zu bleiben? Kreise ein.', 'Leo leaves his inhaler at home on field day.': 'Leo lässt sein Asthmaspray beim Sportfest zu Hause.', 'Leo shakes out the dusty rugs for his grandpa.': 'Leo schüttelt für seinen Opa die staubigen Teppiche aus.',
  'A friend laughs and keeps playing when Leo starts to wheeze.': 'Ein Freund lacht und spielt weiter, als Leo anfängt zu keuchen.', 'Leo follows each step of his asthma plan.': 'Leo hält sich an jeden Schritt seines Asthmaplans.',
  'A friend runs to get a grown-up when Leo cannot catch his breath.': 'Eine Freundin holt schnell einen Erwachsenen, als Leo keine Luft bekommt.', 'Leo warms up slowly before a race.': 'Leo wärmt sich vor einem Wettlauf langsam auf.', 'Leo moves away from the smoke of a grill.': 'Leo geht weg vom Rauch eines Grills.',
  'A friend can help Maya by': 'Ein Freund hilft Maya so:', 'A friend can help Leo by': 'Ein Freund hilft Leo so:', 'Why:': 'Warum:', 'Many people have health conditions.': 'Viele Menschen leben lange mit einer Krankheit.', 'They stay healthy by': 'So bleiben sie gesund:',
} };
GERMAN_TX['G3-813'] = { labels: { ...WL,
  'An active listener shows the speaker they care. Circle one for each.': 'Wer aktiv zuhört, zeigt dem anderen, dass er ihm wichtig ist. Kreise bei jedem eins ein.', 'Say back what you heard in your own words.': 'Mit eigenen Worten wiederholen, was du gehört hast.', listening: 'zuhören', 'not listening': 'nicht zuhören',
  'Nod or say, “Mm-hmm.”': 'Nicken oder „Mhm“ sagen.', 'Ask a question about what they said.': 'Eine Frage zu dem stellen, was der andere gesagt hat.', 'Finish their sentences for them.': 'Die Sätze des anderen zu Ende sprechen.', 'Wait until they finish talking.': 'Warten, bis der andere fertig ist.',
  'Tap your pencil on the desk.': 'Mit dem Stift auf den Tisch klopfen.', 'Look at the speaker’s face.': 'Dem anderen ins Gesicht schauen.', 'Look around the room at other things.': 'Sich im Raum nach anderen Dingen umschauen.', 'Think about recess while they talk.': 'An die Pause denken, während der andere spricht.',
  'Start telling your own story right away.': 'Sofort die eigene Geschichte erzählen.', 'Role play: my partner checks each step I do.': 'Rollenspiel: Ich erzähle, mein Partnerkind hört zu. Ich hake ab, was es tut:', 'looks at me': 'schaut mich an', 'nods or says “mm-hmm”': 'nickt oder sagt „mhm“',
  'says back what I said': 'sagt mit eigenen Worten, was ich gesagt habe', 'asks me a question': 'stellt mir eine Frage', 'Say it back in your own words.': 'Sag es mit eigenen Worten.', '“I don’t understand the math homework.”': '„Ich verstehe die Mathe-Hausaufgabe nicht.“', You: 'Du',
  '“I’m nervous about the class play.”': '„Ich bin wegen unseres Theaterstücks aufgeregt.“', '“I finally learned to ride my bike!”': '„Ich kann endlich Fahrrad fahren!“', '“My dog is sick, and I’m worried.”': '„Mein Hund ist krank, und ich mache mir Sorgen.“',
} };
GERMAN_TX['G3-815'] = { labels: { ...WL,
  'A boundary tells others what is okay with you. Circle the clear, kind way to set it.': 'Eine Grenze zeigt, was für dich okay ist. Kreise die klare, freundliche Antwort ein.', 'A friend reads your notebook without asking.': 'Ein Freund liest in deinem Heft, ohne zu fragen.',
  'Hide the notebook and never say why.': 'Das Heft verstecken und schweigen.', 'You’re so nosy! Go away!': 'Bist du neugierig! Hau ab!', 'My notebook is private. Please ask first.': 'Mein Heft ist privat. Frag vorher.',
  'A friend takes your markers without asking.': 'Ein Freund nimmt deine Filzstifte, ohne zu fragen.', 'Ask me before you use my markers, okay?': 'Frag bitte, bevor du sie nimmst.', 'Give my markers back, you thief!': 'Gib meine Stifte her, du Dieb!',
  'Say nothing and feel upset all day.': 'Nichts sagen und sauer sein.', 'Respect a boundary. Circle what to do.': 'Achte die Grenze eines anderen. Kreise ein, was du tust.', 'Your friend says, “Please stop tickling me.”': 'Deine Freundin sagt: „Bitte hör auf, mich zu kitzeln.“',
  'Keep going. It’s just a joke.': 'Weitermachen. Ist doch nur Spaß.', 'Stop right away.': 'Sofort aufhören.', 'Someone keeps kicking the back of your seat.': 'Jemand tritt immer wieder hinten gegen deinen Stuhl.', 'Change seats without saying a word.': 'Ohne ein Wort den Platz wechseln.',
  'Stop kicking my seat, please.': 'Bitte hör auf zu treten.', 'Kick it again and you’ll be sorry!': 'Noch einmal, und du bereust es!', 'Your friend says, “Please don’t post my picture.”': 'Dein Freund sagt: „Bitte stell mein Foto nicht ins Internet.“',
  'Don’t post it.': 'Es nicht ins Internet stellen.', 'Post it, since it’s a nice picture.': 'Es trotzdem hochladen, weil es ein schönes Foto ist.', 'A classmate hugs you, and you do not want a hug.': 'Ein Mitschüler umarmt dich. Du magst das nicht.',
  'Let it happen and feel bad.': 'Es zulassen und sich mies fühlen.', 'Get away from me! Gross!': 'Geh weg von mir! Igitt!', 'No hugs for me. How about a high five?': 'Ich mag keine Umarmung. Abklatschen?',
  'A classmate says, “I don’t want to play right now.”': 'Ein Mitschüler sagt: „Ich will gerade nicht spielen.“', 'Keep asking until he says yes.': 'So lange fragen, bis er Ja sagt.', 'Say, “Okay,” and ask someone else.': '„Okay“ sagen und jemand anderen fragen.',
  'A boundary of mine:': 'Eine Grenze von mir:', 'If someone does not respect my boundary, I can': 'Wenn jemand meine Grenze nicht achtet, kann ich',
} };
GERMAN_TX['G3-798'] = { labels: { ...WL,
  'Diary of Lucy, age 11': 'Tagebuch von Luise, 11 Jahre', 'May 6, 1905': '6.5.1905', 'Today the new bridge opened!': 'Heute wurde die neue Brücke eröffnet!', 'A band played, and Papa bought me a lemon ice.': 'Eine Kapelle hat gespielt, und Papa hat mir ein Zitroneneis gekauft.',
  'I was scared when the bridge shook a little.': 'Ich hatte Angst, als die Brücke ein bisschen gewackelt hat.', 'Now we can walk to Grandma’s house across the river.': 'Jetzt können wir über den Fluss zu Omas Haus laufen.', 'The Riverton Times': 'Flussheimer Tageblatt', 'May 7, 1905': '7.5.1905',
  'NEW BRIDGE OPENS': 'NEUE BRÜCKE ERÖFFNET', 'The iron bridge over the Blue River opened on Saturday.': 'Am Samstag ist die eiserne Brücke über die Blau eröffnet worden.', 'About 500 people came, and a band played.': 'Etwa 500 Menschen kamen, und eine Kapelle spielte.',
  'The mayor cut a red ribbon.': 'Der Bürgermeister zerschnitt ein Band.', 'Workers took two years to build the bridge.': 'Die Arbeiter haben zwei Jahre an der Brücke gebaut.', 'Which source says it? Circle one.': 'Welche Quelle sagt das? Kreise eins ein.',
  'A new bridge opened.': 'Die Brücke wurde eröffnet.', both: 'beide', 'only the diary': 'nur das Tagebuch', 'only the newspaper': 'nur die Zeitung', 'A family can now visit Grandma more easily.': 'Luise kann jetzt zu Oma laufen.',
  'Building the bridge took two years.': 'Der Bau dauerte zwei Jahre.', 'Diary of Sam, age 10': 'Tagebuch von Paul, 10 Jahre', 'October 12, 1912': '12.10.1912', 'Our town got its first fire truck today!': 'Unsere Stadt hat heute ihr erstes Feuerwehrauto bekommen!',
  'It is bright red, and it has a loud bell.': 'Es ist leuchtend rot und hat eine laute Glocke.', 'Fireman Joe let me ring the bell.': 'Feuerwehrmann Josef hat mich die Glocke läuten lassen.', 'Now the old horses can rest.': 'Jetzt können die alten Pferde sich ausruhen.', 'October 13, 1912': '13.10.1912',
  'MOTOR FIRE TRUCK ARRIVES': 'ERSTES FEUERWEHRAUTO MIT MOTOR IST DA', 'Riverton’s first motor fire truck came by train on Saturday.': 'Das erste Feuerwehrauto mit Motor kam am Samstag mit dem Zug nach Flussheim.', 'It is red, and it can carry ten firemen.': 'Es ist rot und kann zehn Feuerwehrmänner mitnehmen.',
  'The town paid for it with taxes.': 'Die Stadt hat es mit Steuergeld bezahlt.', 'Children crowded around the station.': 'Viele Kinder drängten sich am Bahnhof.', 'The truck’s bell is loud.': 'Die Glocke ist laut.', 'The fire truck is red.': 'Das Feuerwehrauto ist rot.',
  'The truck came on a train.': 'Das Auto kam mit dem Zug.', 'The old horses will get to rest.': 'Die Pferde können ausruhen.', 'Taxes paid for the truck.': 'Das Auto wurde mit Steuergeld bezahlt.', 'The fire truck can carry ten firemen.': 'Zehn Feuerwehrleute passen hinein.',
  'A girl got a lemon ice.': 'Ein Mädchen bekam ein Eis.', 'About 500 people came.': 'Etwa 500 Menschen kamen.', 'Someone felt scared on the bridge.': 'Jemand hatte auf der Brücke Angst.', 'A band played music.': 'Eine Kapelle spielte.',
  'The town got a fire truck.': 'Die Stadt hat ein Feuerwehrauto bekommen.', 'The mayor cut a ribbon.': 'Ein Band wurde zerschnitten.', 'Someone got to ring the truck’s bell.': 'Jemand durfte die Glocke des Feuerwehrautos läuten.',
  The: 'Mehr über Gefühle erzählt', 'tells more about feelings because': ', weil',
} };
/* G3-861 (twin of G3-799): five German sources of 1890-1952, no war poster and no army letter */
const AUDIENCE_DE = [
  { id: 'fair', kind: 'poster', year: 1910, lines: ['SCHÜTZENFEST!', '14. bis 16. Juli', 'Mit Umzug, Karussell und Blasmusik!', 'Bringt die ganze Familie mit.'],
    audience: 'Familien aus dem Ort', purpose: 'Leute zum Schützenfest einladen', wrongAud: ['Soldaten in einer Kaserne', 'Ladenbesitzer in einer großen Stadt'], wrongPur: ['die Regeln beim Schießen erklären', 'ein Karussell verkaufen'] },
  { id: 'club', kind: 'newspaper ad', year: 1925, lines: ['KINDER!', 'Jeden Mittwoch liest Fräulein Berg in der Stadtbücherei Märchen vor.', 'Eintritt frei.'],
    audience: 'Kinder', purpose: 'Kinder in die Bücherei holen', wrongAud: ['Lehrerinnen und Lehrer', 'die Leute, die in der Bücherei arbeiten'], wrongPur: ['Bücher im Laden verkaufen', 'sagen, wann die Bücherei schließt'] },
  { id: 'socks', kind: 'letter', year: 1925, lines: ['Liebe Mama,', 'mir geht es gut bei Tante Grete auf dem Hof.', 'Bitte schick mir meine warme Jacke. Es ist kalt hier.', 'Deine Anna'],
    audience: 'Annas Mutter', purpose: 'um ihre warme Jacke bitten', wrongAud: ['Annas Lehrerin', 'Tante Grete'], wrongPur: ['von einer neuen Freundin erzählen', 'Tante Grete einladen'] },
  { id: 'train', kind: 'sign', year: 1890, lines: ['AN ALLE REISENDEN', 'Die Züge nach Berlin fahren um 9 Uhr und um 4 Uhr nachmittags.', 'Fahrkarten gibt es am Schalter.'],
    audience: 'Leute, die mit dem Zug fahren', purpose: 'sagen, wann die Züge fahren', wrongAud: ['die Lokführer', 'Leute, die Züge bauen'], wrongPur: ['sagen, wie schnell die Züge fahren', 'Karten für ein Theater verkaufen'] },
  { id: 'garden', kind: 'poster', year: 1952, lines: ['FRISCHE ÄPFEL!', 'Direkt vom Baum aus dem Alten Land.', 'Kauft sie auf dem Wochenmarkt!'],
    audience: 'Leute, die auf dem Markt einkaufen', purpose: 'Leute dazu bringen, Äpfel zu kaufen', wrongAud: ['die Bauern, die Äpfel pflücken', 'Kinder in der Schule'], wrongPur: ['erklären, wie Äpfel wachsen', 'Bauern für die Apfelernte suchen'] },
];
const KIND_DE = { poster: 'Ein Plakat', letter: 'Ein Brief', sign: 'Ein Schild', 'newspaper ad': 'Eine Zeitungsanzeige' };
GERMAN_TX['G3-861'] = {
  swap: K.swapField('data/curr-en/t1.js', 'AUDIENCE_SOURCES', () => AUDIENCE_DE),
  allow: AUDIENCE_DE.flatMap((s) => [...s.lines, s.audience, s.purpose, ...s.wrongAud, ...s.wrongPur]),
  labels: { ...WL, 'Who was it made for?': 'Für wen wurde die Quelle gemacht?', 'Why was it made?': 'Warum wurde sie gemacht?', 'The clue:': 'Hinweis:' },
  rules: [[/^A (poster|letter|sign|newspaper ad), (\d{4})$/, (m, k, y) => `${KIND_DE[k]}, ${y}`]],
};
GERMAN_TX['G3-861'].allow.push('Ein Plakat Brief Schild Eine Zeitungsanzeige');

/* ================================================================ the teacher pages of the t1 types (their source has none) */
const cheerio = require(require.resolve('cheerio', { paths: [path.join(__dirname, '..', '..')] }));
const clean = (s) => String(s).replace(/\s+/g, ' ').trim();
/** every one-answer group in reading order: the text of the card around it (its options taken out) and its right options */
function cardKeys(de) {
  const $ = cheerio.load(de.bodyHtml, null, false); $('style').remove();
  const out = [];
  $('[data-dk-item]').each((i, e) => {
    const g = $(e);
    const right = g.find('[data-dk-answer="right"]').map((j, x) => clean($(x).text())).get();
    if (!right.length) return;
    let host = g.parent(), ctx = '';
    for (let k = 0; k < 4 && host.length; k++, host = host.parent()) {
      const c = host.clone(); c.find('[data-dk-item],[data-t1-opt],[data-dk-answer]').remove();
      ctx = clean(c.text()); if (/\p{L}{3}/u.test(ctx)) break;
    }
    out.push([ctx, right]);
  });
  return out;
}
/** every card of a t1 page ([data-t1-card]): its own text (options and fixed lead words taken out) and its right options */
function cardKey(de, strip = []) {
  const $ = cheerio.load(de.bodyHtml, null, false); $('style').remove();
  const out = [];
  $('[data-t1-row]').each((i, e) => {
    const c = $(e).clone(); const right = c.find('[data-dk-answer="right"]').map((j, x) => clean($(x).text())).get();
    c.find('[data-t1-opt],[data-dk-answer],.s3-letter').remove();
    let t = clean(c.text()); for (const w of strip) t = clean(t.split(w).join(' '));
    if (right.length) out.push(`${out.length + 1}. ${t} – ${right.join(', ')}`);
  });
  if (!out.length) throw new Error('su-de-3d-tx: no card with an answer');
  return { label: 'Lösung', text: out.join(' ') };
}
const KEYP = (de, map = (c) => c) => ({ label: 'Lösung', text: cardKeys(de).map(([c, r], i) => `${i + 1}. ${map(c) ? map(c) + ' – ' : ''}${r.join(', ')}`).join('; ') + '.' });
const OWNP = (text) => ({ label: 'Der eigene Teil des Kindes', text });
const NOTEP = (text) => ({ label: 'Hinweis für die Lehrkraft', text });
const hasP = (de, s) => de.bodyHtml.includes(s);
const WHY804 = {
  'Maya liest vor dem Naschen auf jeder Packung, was drin ist.': 'So isst sie nichts mit Erdnuss.', 'Maya tauscht am Tisch ihr Pausenbrot mit einer Freundin.': 'Im fremden Brot kann Erdnuss sein.',
  'Ein Freund sagt, ein Bissen vom Erdnusskeks ist schon in Ordnung.': 'Schon ein bisschen Erdnuss macht sie sehr krank.', 'Maya juckt es nach dem Essen, aber sie sagt es niemandem.': 'Ein Erwachsener muss sofort helfen können.',
  'Mayas Freund wäscht sich die Erdnussbutter von den Händen, bevor sie spielen.': 'So kommt keine Erdnuss an Maya.', 'Maya isst das Pausenbrot, das sie von zu Hause mitgebracht hat.': 'Darin ist sicher keine Erdnuss.',
  'Ein Mitschüler sagt sofort der Lehrerin Bescheid, als Maya krank aussieht.': 'Dann kann ein Erwachsener sofort helfen.', 'Leo lässt sein Asthmaspray beim Sportfest zu Hause.': 'Ohne Spray fehlt ihm die Hilfe, wenn die Luft knapp wird.',
  'Leo schüttelt für seinen Opa die staubigen Teppiche aus.': 'Staub kann einen Anfall auslösen.', 'Ein Freund lacht und spielt weiter, als Leo anfängt zu keuchen.': 'Leo braucht dann sofort Hilfe.',
  'Leo hält sich an jeden Schritt seines Asthmaplans.': 'So bleibt sein Asthma ruhig.', 'Eine Freundin holt schnell einen Erwachsenen, als Leo keine Luft bekommt.': 'Ein Erwachsener kann sofort helfen.',
  'Leo wärmt sich vor einem Wettlauf langsam auf.': 'So werden die Atemwege nicht plötzlich eng.', 'Leo geht weg vom Rauch eines Grills.': 'Rauch kann einen Anfall auslösen.',
};
Object.assign(LOESUNG_TX, {
  'G3-790': (de) => [cardKey(de, ['Wenn sie wählt:', 'Wenn er wählt:', 'ist das']), hasP(de, 'Ich würde wählen') && OWNP('Es zählt eine Wahl mit einem Grund und dem, worauf das Kind dafür verzichtet, z. B. ' + (hasP(de, 'Leo') ? '„Ich würde das Training wählen, weil ich mit meiner Mannschaft übe. Ich verzichte auf den Garten.“' : '„Ich würde das Buch wählen, weil ich es immer wieder lesen kann. Ich verzichte auf das Kino.“')
    + (hasP(de, 'Jemand anderes wählt vielleicht') ? ' Bei „Jemand anderes wählt vielleicht das andere, weil“ z. B. ' + (hasP(de, 'Leo') ? '„… weil ihm Pflanzen und die Nachbarn wichtig sind.“' : '„… weil sie lieber mit Freunden zusammen ist.“') : ''))],
  'G3-789': (de) => [viewsKey(de), hasP(de, 'Ich finde:') && OWNP('Es zählt eine eigene Meinung mit Grund und ein Gedanke, was einem Menschen mit anderer Meinung wichtig sein könnte (z. B. „ein ruhiges Zuhause“).')],
  'G3-804': (de) => [cardKey(de), hasP(de, 'Warum:') && OWNP('Bei „Warum:“ zählt ein Grund wie: ' + Object.entries(WHY804).filter(([c]) => hasP(de, c)).map(([c, w]) => `„${c}“ – ${w}`).join(' ') + (hasP(de, 'So bleiben sie gesund:') ? ' Bei „So bleiben sie gesund:“ z. B. „Sie nehmen ihre Medizin, halten sich an ihren Plan und gehen zur Ärztin.“' : '')),
    OWNP('Es zählt eine Hilfe, die zur Krankheit passt, z. B. „… indem er kein Essen mit Maya tauscht“ oder „… indem er sofort einen Erwachsenen holt, wenn Leo keine Luft bekommt“.'),
    NOTEP('Kinder mit Asthma oder einer Allergie haben einen Notfallplan, den die Eltern mit der Schule absprechen. Ob eine Lehrkraft Medikamente gibt, regelt eine schriftliche Vereinbarung mit den Eltern.')],
  'G3-813': (de) => [cardKey(de), hasP(de, 'Rollenspiel') && OWNP('Beim Rollenspiel erzählt ein Kind und hakt ab, was das Partnerkind beim Zuhören tut; danach tauschen die beiden.'),
    hasP(de, 'Sag es mit eigenen Worten') && OWNP('Beim Wiederholen zählt ein Satz in eigenen Worten, z. B. ' + [['Mathe-Hausaufgabe', '„Du verstehst die Mathe-Hausaufgabe nicht.“'], ['Theaterstücks', '„Du bist wegen des Theaterstücks aufgeregt.“'], ['Fahrrad fahren', '„Du freust dich, weil du jetzt Fahrrad fahren kannst.“'], ['Mein Hund ist krank', '„Du machst dir Sorgen, weil dein Hund krank ist.“']].filter(([k]) => hasP(de, k)).map(([, t]) => t).join(' oder ') + '.')],
  'G3-815': (de) => [cardKey(de), NOTEP('Grenzen gelten auch gegenüber Erwachsenen: Nein sagen, weggehen, Hilfe holen. Erzählt ein Kind von Berührungen, die es nicht will, hören Sie ruhig zu und wenden sich an die Schulleitung bzw. an eine insoweit erfahrene Fachkraft.'), hasP(de, 'Eine Grenze von mir') && OWNP('Es zählt eine eigene Grenze in einem freundlichen, klaren Satz, z. B. „Bitte frag mich, bevor du meine Sachen nimmst.“, und was man tun kann: noch einmal deutlich sagen, weggehen, einem Erwachsenen Bescheid sagen.')],
  'G3-798': (de) => [cardKey(de), hasP(de, 'Mehr über Gefühle') && OWNP('Es zählt: das Tagebuch, weil darin steht, wie sich das Kind gefühlt hat (z. B. ' + (hasP(de, 'Luise') ? 'Angst, als die Brücke wackelte' : 'Freude, als es die Glocke läuten durfte') + ').'),
    NOTEP('Flussheim und die Quellen sind ausgedacht. Ein Tagebuch erzählt, was ein Mensch erlebt und fühlt; eine Zeitung berichtet Tatsachen für alle.')],
  'G3-861': (de) => [KEYP(de, () => ''), hasP(de, 'Hinweis:') && OWNP('Beim Hinweis zählt eine Zeile aus der Quelle, die die Antwort zeigt, z. B. ' + [['SCHÜTZENFEST!', '„Bringt die ganze Familie mit.“'], ['KINDER!', '„KINDER!“'], ['Liebe Mama,', '„Liebe Mama,“'], ['AN ALLE REISENDEN', '„AN ALLE REISENDEN“'], ['FRISCHE ÄPFEL!', '„Kauft sie auf dem Wochenmarkt!“']].filter(([k]) => hasP(de, k)).map(([, t]) => t).join(' oder ') + '.'), NOTEP('Die Quellen sind ausgedacht, aber so, wie sie damals hätten aussehen können.')],
});

/** G3-789: the pairs of the match (person → what shapes the view), from the English data, through the page's labels */
function viewsKey(de) {
  const T1 = require('../curr-en/t1.js'), lab = GERMAN_TX['G3-789'].labels;
  const tr = (x) => { if (!(x in lab)) throw new Error('su-de-3d-tx: no German for ' + x); return lab[x]; };
  const Q = T1.VIEWS.find((v) => v.id === de.meta.q);
  const ps = de.meta.items.slice(1).map((id) => Q.people.find((p) => p.id === id));
  return { label: 'Lösung', text: ps.map((p, i) => `${i + 1}. ${tr(p.who + ': ' + p.says).replace(/:.*$/, '')} – ${tr(p.value)}`).join('; ') + '.' };
}
const MORE_TX = {};

/* ================================================================ curr-en t4: G3-841 (fair test, model house in the wind) and G2-777 (three places) */
const CM = Object.fromEntries([20, 30, 40, 50, 60].map((n) => [n + ' cm', n + ' cm']));
GERMAN_TX['G3-841'] = { inner: 12, labels: { ...WL, ...CM, '______ cm': '______ cm',
  'In a fair test, the fan stays the same distance away and on the same speed. Only the house changes.': 'Fair heißt: Abstand und Stufe bleiben gleich. Nur das Haus wird verändert.',
  'Is it a fair test? Check one.': 'Ist es ein fairer Versuch? Kreuze an.', 'a.': 'a.', 'b.': 'b.', 'c.': 'c.', 'd.': 'd.', fair: 'fair', 'not fair': 'nicht fair',
  'Kai tested on speed 1. After adding a heavier base, he tested again on speed 3.': 'Kai testet auf Stufe 1. Mit einem schwereren Boden testet er dann auf Stufe 3.',
  'Ben added tape to the roof. He tested again with the same fan, at the same speed and the same distance.': 'Ben klebt das Dach fest. Er testet noch einmal: gleicher Ventilator, gleiche Stufe, gleicher Abstand.',
  'Zoe glued the house to a heavy base. Then she tested it again with the same fan, at the same distance and speed.': 'Zoe klebt das Haus auf einen schweren Boden. Sie testet noch einmal: gleicher Ventilator, Abstand und Stufe.',
  'Ana tested the house with the fan 50 cm away. For the next test, she moved the fan closer, to 20 cm.': 'Ana testet mit dem Ventilator in 50 cm Abstand. Beim zweiten Versuch stellt sie ihn näher, auf 20 cm.',
  'Rosa made the door smaller. She tested again with everything else the same.': 'Rosa macht die Tür kleiner. Sonst bleibt alles gleich, und sie testet noch einmal.',
  'Max changed the roof and also moved the fan farther away.': 'Max verändert das Dach und stellt auch den Ventilator weiter weg.',
  'Lucy changed the walls to thicker paper. She kept the fan at the same distance and speed.': 'Lucy macht die Wände aus dickerem Papier. Abstand und Stufe des Ventilators bleiben gleich.',
  'Omar used a bigger fan for his second test.': 'Omar nimmt beim zweiten Versuch einen größeren Ventilator.',
  'Test your own model house. Keep the fan the same each time.': 'Teste dein eigenes Modellhaus. Lass den Ventilator jedes Mal gleich.', Test: 'Versuch', 'Fan distance': 'Abstand', 'Fan speed': 'Stufe', 'What we changed': 'Unsere Änderung',
  'What failed first?': 'Was gab zuerst nach?', '(first test)': '(erster Versuch)', 'roof · walls · slid · tipped · nothing': 'Dach · Wand · Rutschen · Kippen · nichts',
  'The one change we will try next, and why:': 'Das ändern wir als Nächstes, und warum:', 'How to use the page': 'So wird das Blatt genutzt', Key: 'Lösung',
  'The class builds model houses (index cards, cups, or straws and tape) that should stand up to wind. To test a model, put a fan at a measured distance and speed, turn it on for ten seconds, and record the first part that fails (the failure point). A fair test changes only one thing at a time: the house. The fan, its distance, and its speed stay the same. After each test, choose one change that fixes the failure point, and test again.':
    'Die Klasse baut Modellhäuser (aus Karteikarten, Bechern oder Strohhalmen und Klebeband), die dem Wind standhalten sollen. Für einen Versuch stellt man einen Ventilator in einem gemessenen Abstand auf eine bestimmte Stufe, schaltet ihn zehn Sekunden lang ein und notiert, welches Teil zuerst nachgibt (die Schwachstelle). Ein fairer Versuch verändert immer nur eine Sache: das Haus. Der Ventilator, sein Abstand und seine Stufe bleiben gleich. Nach jedem Versuch wählen die Kinder eine Veränderung, die die Schwachstelle behebt, und testen noch einmal.',
  'Our own tests and our next change: any careful record (no wrong answer); the next change should fix the part that failed first.': 'Unsere eigenen Versuche und unsere nächste Veränderung: Jede sorgfältige Aufzeichnung zählt (hier gibt es kein Falsch); die nächste Veränderung soll das Teil verbessern, das zuerst nachgegeben hat.',
  'For the teacher: A Fair Test: Make Our Model House Stand Up to Wind': 'Für die Lehrkraft: Ein fairer Versuch: Unser Modellhaus soll dem Wind standhalten',
  'Our class tested a straw-frame house. Read the table.': 'Unsere Klasse hat ein Haus aus Strohhalmen getestet. Lies die Tabelle.', 'Our class tested an index-card house. Read the table.': 'Unsere Klasse hat ein Haus aus Karteikarten getestet. Lies die Tabelle.',
  'Our class tested a paper-cup house. Read the table.': 'Unsere Klasse hat ein Haus aus einem Pappbecher getestet. Lies die Tabelle.', Distance: 'Abstand', Speed: 'Stufe', 'What they changed': 'Was sie verändert haben', 'What failed first': 'Was zuerst nachgab',
  'the walls bent over': 'die Wände knickten um', 'added straws across the walls': 'Strohhalme quer an die Wände', 'a wall came loose': 'eine Wand löste sich', 'taped every corner twice': 'jede Ecke doppelt geklebt', 'nothing failed': 'nichts gab nach',
  'What failed first in Test 1?': 'Was hat bei Versuch 1 zuerst nachgegeben?', 'Which change fixed the first problem (the walls bent over)?': 'Welche Veränderung hat das erste Problem behoben (die Wände knickten um)?',
  'Which change fixed the first problem (the roof blew off)?': 'Welche Veränderung hat das erste Problem behoben (das Dach flog weg)?', 'Which change fixed the first problem (the house tipped over)?': 'Welche Veränderung hat das erste Problem behoben (das Haus kippte um)?',
  'moved the fan farther away': 'Ventilator weiter weg', 'Your own model house: what failed first, and the one change you will try next:': 'Dein Modellhaus: Was gab zuerst nach? Was änderst du als Nächstes?',
  'the roof blew off': 'das Dach flog weg', 'taped the roof to the walls': 'Dach festgeklebt', 'the house slid off the table': 'rutschte vom Tisch', 'glued the house to a heavy base': 'Haus auf schweren Boden geklebt',
  'the house tipped over': 'das Haus kippte um', 'put clay in the bottom of the cup': 'Knete unten in den Becher', 'the paper roof tore': 'das Papierdach riss', 'made the roof from thicker paper': 'Dach aus dickerem Papier',
  'Which test was not fair?': 'Welcher Versuch war nicht fair?', 'Why was it not fair?': 'Warum war er nicht fair?', 'The fan speed changed.': 'Die Stufe des Ventilators war anders.', 'The fan moved closer.': 'Der Ventilator stand näher.', 'The house changed.': 'Das Haus war verändert.',
  'One class test was not fair. What should the class do now? Write it.': 'Ein Versuch war nicht fair. Was soll die Klasse jetzt tun? Schreibe.',
  '(Accept: test it again the same way as Test 1.)': '(Gilt auch: noch einmal genauso testen wie bei Versuch 1.)',
},
  rules: [
    [/Test it again with the fan at (\d+) cm, on speed (\d)\./g, 'Noch einmal testen, mit dem Ventilator bei $1 cm auf Stufe $2.'],
    [/\(Test (\d): the fan was at (\d+) cm, not (\d+) cm\.\)/g, '(Versuch $1: Der Ventilator stand bei $2 cm statt bei $3 cm.)'],
    [/\bnot fair\b/g, 'nicht fair'], [/\bTest (\d)\b/g, 'Versuch $1'],
    [/\b(\d)\. (?=Noch)/g, '$1. '],
  ],
  allow: ['Noch einmal testen mit dem Ventilator bei auf Stufe Versuch Der stand statt fair nicht cm 1a 1b 1c 1d'],
};
const OWN_TX = (text) => ({ label: 'Der eigene Teil des Kindes', text });
MORE_TX['G2-742'] = (de) => (/Schreibe/.test(de.bodyHtml) ? [OWN_TX('Es zählt der Name jeder Art, die die Gruppe im Wald wirklich gefunden hat (z. B. Fichte, Moos, Ameise)'
  + (/Schreibe einen Satz/.test(de.bodyHtml) ? '; im Satz die Art, von der sie am meisten gefunden hat' : '') + '. Die Rechtschreibung zählt hier nicht.')] : []);
/* G2-746 (review 2026-12-17): the note names only the tasks of its own page */
MORE_TX['G2-746'] = (de) => {
  const b = de.bodyHtml, own = [];
  if (/Male etwas, das Räder hat/.test(b)) own.push('Teil 2: Es zählt jedes Ding mit Rädern, die sich auf einer Achse drehen, z. B. Fahrrad, Kinderwagen, Rollkoffer, Bürostuhl.');
  if (/Rad und Achse hat\./.test(b)) own.push('Es zählt jeder Gegenstand von zu Hause, dessen Räder sich auf einer Achse drehen, z. B. Fahrrad, Kinderwagen, Rollkoffer, Bürostuhl.');
  if (/Wie hilft dir eine Rampe/.test(b)) own.push('Bei der Rampe zählt: Man rollt oder schiebt etwas Schweres hinauf, statt es hochzuheben; das braucht weniger Kraft.');
  return own.length ? [OWN_TX(own.join(' '))] : [];
};
/* G2-747 (review 2026-12-17): the note names only the tasks of its own page */
MORE_TX['G2-747'] = (de) => {
  const b = de.bodyHtml, own = [];
  if (/für die Kinder tun, die für etwas anderes gestimmt haben/.test(b)) own.push('Es zählt jede faire Idee für die anderen Kinder, z. B. dass beim nächsten Mal ihr Vorschlag zum Zug kommt, oder abwechseln.');
  if (/Warum sollen alle sagen dürfen/.test(b)) own.push('Bei „Warum“ zählt: Jede Meinung ist wichtig, und jeder darf sagen, was er denkt, auch wer in der Minderheit ist.');
  return own.length ? [OWN_TX(own.join(' '))] : [];
};
/* G2-748 (review 2026-12-17): the line beside the picture of level 1 no longer prints the answer of a «richtig/falsch» item */
MORE_TX['G2-748'] = (de) => (/Schreibe/.test(de.bodyHtml) ? [OWN_TX('Es zählt jeder klare, freundliche Satz, der dem anderen Kind hilft, z. B. „Stopp, hör auf!“, „Lass ihn in Ruhe!“ oder „Komm, spiel mit uns.“ Gut ist, wenn das Kind dazu schreibt, dass es einem Erwachsenen Bescheid sagt.')] : []);
MORE_TX['G3-841'] = () => [{ label: 'Sicherheit', text: 'Nur ein Ventilator mit Schutzgitter; niemand steckt Finger oder Stifte hinein. Das Kabel liegt so, dass niemand darüber stolpert, und nur ein Erwachsener steckt den Stecker ein.' }];

const P777 = {
  'The city sits in a valley with tall mountains all around it.': 'Die Stadt liegt in einem Tal, rundherum stehen hohe Berge.',
  'People eat tortillas made from corn with many meals.': 'Zu vielen Mahlzeiten essen die Menschen Tortillas aus Mais.',
  'The island has big volcanoes, and the sea is all around it.': 'Die Insel hat große Vulkane, und rundherum ist das Meer.',
  'People eat poke, a dish of fresh fish from the ocean.': 'Die Menschen essen Poke, ein Gericht aus frischem Fisch aus dem Meer.',
  'It is never cold, and rain falls on most days, so the land is very green.': 'Es wird nie kalt und regnet oft, darum ist das Land sehr grün.',
  'It is warm and sunny most of the year.': 'Meist ist es warm und sonnig.', 'The rainy months are in the summer.': 'Im Sommer regnet es viel.',
  'On Lei Day, May 1, people give each other leis, necklaces made of flowers.': 'Am 1. Mai, dem Lei-Tag, schenkt man sich Blumenketten.',
  'Many houses have a lanai, a covered porch, for sitting outside in the warm air.': 'Viele Häuser haben eine Lanai, eine überdachte Veranda zum Draußensitzen.',
  'Many houses and buildings are painted bright colors, like yellow, pink, and blue.': 'Viele Häuser sind bunt gestrichen, etwa gelb, rosa und blau.',
  'The land is flat, no trees grow, and deep down the ground stays frozen all year.': 'Das Land ist flach und ohne Bäume. Tief unten ist der Boden immer gefroren.',
  'Families hunt whales and share the meat with their neighbors.': 'Familien jagen Wale und teilen das Fleisch mit ihren Nachbarn.',
  'Winters are long, dark, and very cold.': 'Die Winter sind lang, dunkel und sehr kalt.', 'For about two months, the sun does not come up.': 'Etwa zwei Monate lang geht die Sonne nicht auf.',
  'Houses stand on posts, so the warm house does not melt the frozen ground.': 'Die Häuser stehen auf Pfählen, damit ihre Wärme den Boden nicht auftaut.',
  'After a good whale hunt, the town has a summer festival with a blanket toss.': 'Nach einer guten Waljagd gibt es ein Fest, bei dem man auf einer Decke hochfliegt.',
  'For the Day of the Dead, families decorate with orange marigold flowers to remember people they loved.': 'Zum Tag der Toten schmücken Familien mit Studentenblumen, um an geliebte Verstorbene zu denken.',
  'Mountains stand all around the city.': 'Rund um die Stadt stehen Berge.', 'People share whale meat after a hunt.': 'Nach einer Jagd teilen die Menschen Walfleisch.',
  'Corn tortillas are part of many meals.': 'Maistortillas gehören zu vielen Mahlzeiten.', 'The town is on an island with volcanoes.': 'Der Ort liegt auf einer Insel mit Vulkanen.',
  'Poke is made from fresh fish from the ocean.': 'Poke wird aus frischem Fisch aus dem Meer gemacht.', 'Homes are built up on posts above the ground.': 'Die Häuser sind auf Pfählen über dem Boden gebaut.',
  'It is warm all year, and it rains on most days.': 'Es ist das ganze Jahr warm, und an den meisten Tagen regnet es.', 'Many homes have a covered porch called a lanai.': 'Viele Häuser haben eine überdachte Veranda, die Lanai heißt.',
  'Many buildings are bright yellow, pink, or blue.': 'Viele Gebäude sind leuchtend gelb, rosa oder blau.', 'On May 1, people give each other flower necklaces.': 'Am 1. Mai schenken sich die Menschen Blumenketten.',
  'In winter, the sun stays down for about two months.': 'Im Winter bleibt die Sonne ungefähr zwei Monate lang unter dem Horizont.', 'It is warm and sunny, and the rain comes in summer.': 'Es ist warm und sonnig, und der Regen kommt im Sommer.',
  'At a summer festival, people bounce high on a big blanket.': 'Bei einem Sommerfest werden Menschen auf einer großen Decke hoch in die Luft geworfen.',
  'Families use orange marigolds to remember people they loved.': 'Mit Studentenblumen denken Familien an Menschen, die sie geliebt haben.',
  'There are no trees, and deep down the ground is frozen all year.': 'Es gibt keine Bäume, und tief unten ist der Boden das ganze Jahr gefroren.',
  'In Hilo, the land is very green because …': 'In Hilo ist das Land sehr grün, weil …', 'In Utqiaġvik, houses stand on posts because …': 'In Utqiaġvik stehen die Häuser auf Pfählen, weil …',
  'In Oaxaca, families decorate with orange marigolds on the Day of the Dead because …': 'In Oaxaca schmücken Familien am Tag der Toten mit Studentenblumen, weil …',
  'In Hilo, the land is very green because': 'In Hilo ist das Land sehr grün, weil', 'In Utqiaġvik, houses stand on posts because': 'In Utqiaġvik stehen die Häuser auf Pfählen, weil',
  'In Oaxaca, families decorate with orange marigolds on the Day of the Dead because': 'In Oaxaca schmücken Familien am Tag der Toten mit Studentenblumen, weil',
  'it is warm all year and it rains on most days': 'es das ganze Jahr warm ist und an den meisten Tagen regnet', 'a warm house would melt the frozen ground': 'ein warmes Haus den gefrorenen Boden auftauen würde',
  'they remember people they loved': 'sie an Menschen denken, die sie geliebt haben', '(Accept the same idea in the child’s words.)': '(Gilt auch, wenn das Kind es mit eigenen Worten sagt.)',
};
const E777 = (verb) => `Find the three places on the map with the class: Utqiaġvik (oot-KEE-ah-vik), Alaska, in the far north; Oaxaca (wah-HAH-kah), Mexico; and Hilo (HEE-low), Hawaii. Read the cards together. Point out what the land and the weather are like (environmental characteristics) and how people live there: homes, food, celebrations (cultural characteristics). Then the children ${verb} the letter of the place each sentence tells about. The sentences say the card facts in new words: the children match the meaning.`;
/* G2-777 (review 2026-12-17): two of three US places were US-centred for a German class: the German page reads
 * Longyearbyen (Spitzbergen) and Teneriffa beside Oaxaca, under the source's keys (arctic, hilo, oaxaca) and with their
 * own map points; the facts are German, each item says its card's fact in other words */
const PLACES_DE = {
  arctic: { name: 'Longyearbyen, Spitzbergen', short: 'Longyearbyen', lon: 15.6, lat: 78.2,
    intro: 'Longyearbyen ist ein Ort auf Spitzbergen, ganz im Norden, am Nordpolarmeer.',
    facts: [['land', 'Das Land ist kahl und ohne Bäume. Tief unten ist der Boden immer gefroren.', 'Es gibt keine Bäume, und tief unten ist der Boden das ganze Jahr gefroren.', null],
      ['weather', 'Die Winter sind lang, dunkel und sehr kalt. Fast vier Monate geht die Sonne nicht auf.', 'Im Winter bleibt die Sonne fast vier Monate lang weg.', null],
      ['home', 'Die Häuser stehen auf Pfählen, damit ihre Wärme den Boden nicht auftaut.', 'Die Häuser sind auf Pfählen über dem Boden gebaut.', null],
      ['food', 'Gemüse wächst dort nicht. Das Essen kommt mit Schiff und Flugzeug.', 'Obst und Gemüse werden mit dem Schiff oder dem Flugzeug gebracht.', null],
      ['celebration', 'Im März feiert der Ort eine Woche lang, dass die Sonne wiederkommt.', 'Mit einem Fest im März begrüßen die Menschen die Sonne.', null]] },
  oaxaca: { name: 'Oaxaca, Mexiko', short: 'Oaxaca', lon: -96.7, lat: 17.1,
    intro: 'Oaxaca ist eine Stadt im Süden von Mexiko.',
    facts: [['land', 'Die Stadt liegt in einem Tal, rundherum stehen hohe Berge.', 'Rund um die Stadt stehen Berge.', null],
      ['weather', 'Meist ist es warm und sonnig. Im Sommer regnet es viel.', 'Es ist warm und sonnig, und der Regen kommt im Sommer.', 'weather/sun'],
      ['home', 'Viele Häuser sind bunt gestrichen, etwa gelb, rosa und blau.', 'Viele Gebäude sind leuchtend gelb, rosa oder blau.', null],
      ['food', 'Zu vielen Mahlzeiten essen die Menschen Tortillas aus Mais.', 'Maistortillas gehören zu vielen Mahlzeiten.', 'At the Supermarket/corn'],
      ['celebration', 'Zum Tag der Toten schmücken Familien mit Studentenblumen, um an geliebte Verstorbene zu denken.', 'Mit Studentenblumen denken Familien an Menschen, die sie geliebt haben.', 'flowers/marigold']] },
  hilo: { name: 'Teneriffa, Spanien', short: 'Teneriffa', lon: -16.6, lat: 28.3,
    intro: 'Teneriffa ist eine Insel im Atlantik, vor der Küste Afrikas. Sie gehört zu Spanien.',
    facts: [['land', 'Die Insel hat einen hohen Vulkan, den Teide, und rundherum ist das Meer.', 'Der Ort liegt auf einer Insel mit einem Vulkan.', 'beach/island'],
      ['weather', 'Das ganze Jahr ist es mild: nie sehr heiß und nie richtig kalt.', 'Es ist das ganze Jahr weder sehr heiß noch kalt.', null],
      ['home', 'Viele alte Häuser haben Balkone aus dunklem Holz.', 'An vielen alten Häusern hängen Holzbalkone.', null],
      ['food', 'Man isst „Papas arrugadas“: kleine Kartoffeln mit einer Kruste aus Salz.', 'Kleine Kartoffeln mit Salzkruste sind ein beliebtes Essen.', null],
      ['celebration', 'Im Februar feiert die Insel einen großen Karneval mit bunten Kostümen.', 'Im Februar ziehen Menschen in bunten Kostümen durch die Straßen.', null]] },
};
const PLACES_WHY_DE = [
  ['arctic', 'In Longyearbyen stehen die Häuser auf Pfählen, weil', 'ihre Wärme sonst den gefrorenen Boden auftauen würde', ['land', 'home']],
  ['hilo', 'Auf Teneriffa kann man das ganze Jahr draußen spielen, weil', 'es nie sehr heiß und nie richtig kalt ist', ['weather']],
  ['oaxaca', 'In Oaxaca schmücken Familien am Tag der Toten mit Studentenblumen, weil', 'sie an Menschen denken, die sie geliebt haben', ['celebration']],
];
const swap777 = () => { const a = K.swapField('data/curr-en/t4.js', 'PLACES', () => PLACES_DE)(), b = K.swapField('data/curr-en/t4.js', 'PLACES_WHY', () => PLACES_WHY_DE)(); return () => { b(); a(); }; };
const T777_DE = (verb) => `Suchen Sie die drei Orte mit der Klasse auf der Weltkarte oder dem Globus: Longyearbyen auf Spitzbergen, ganz im Norden; Oaxaca (sprich: wa-HA-ka) in Mexiko; und Teneriffa, eine Insel im Atlantik, die zu Spanien gehört. Lesen Sie die Karten gemeinsam. Zeigen Sie, wie Landschaft und Wetter dort sind (die Natur des Ortes) und wie die Menschen dort leben: Wohnen, Essen, Feste (die Kultur). Dann ${verb} die Kinder den Buchstaben des Ortes, von dem jeder Satz erzählt. Die Sätze sagen die Fakten der Karten mit anderen Worten: Die Kinder ordnen nach der Bedeutung zu.`;
GERMAN_TX['G2-777'] = { inner: 14, swap: swap777, labels: { ...WL, ...P777, A: 'A', B: 'B', C: 'C', Hilo: 'Hilo', Oaxaca: 'Oaxaca', 'Utqiaġvik': 'Utqiaġvik', Place: 'Ort', 'Three places': 'Drei Orte', 'Talk about it': 'Gesprächsanlass',
  'Hilo, Hawaii': 'Hilo, Hawaii', 'Oaxaca, Mexico': 'Oaxaca, Mexiko', 'Utqiaġvik, Alaska': 'Utqiaġvik, Alaska', 'How to use the page': 'So wird das Blatt genutzt', Key: 'Lösung',
  'Finish the sentence. Use the cards.': 'Beende den Satz. Nutze die Karten.', 'Which place is it? Write A, B, or C.': 'Welcher Ort ist es? Schreibe A, B oder C.', 'Which place is it? Circle A, B, or C.': 'Welcher Ort ist es? Kreise A, B oder C ein.',
  'Ask: "What is the weather like where we live? What do we eat at a celebration?" Compare our place with one of the three.': 'Fragen Sie: „Wie ist das Wetter bei uns? Was essen wir bei einem Fest?“ Vergleichen Sie unseren Ort mit einem der drei Orte.',
  [E777('circle')]: T777_DE('kreisen'), [E777('write')]: T777_DE('schreiben'), [E777('write') + ' Last, they finish a "because" sentence from the cards.']: T777_DE('schreiben') + ' Zum Schluss beenden sie einen „weil“-Satz mit den Karten.',
  'For the teacher: Places Around the World and How People Live There': 'Für die Lehrkraft: Orte auf der Welt und wie Menschen dort leben',
},
  rules: [[/\b([ABC]) \((Teneriffa|Oaxaca|Longyearbyen)\)/g, '$1 ($2)']],
  allow: Object.values(PLACES_DE).flatMap((p) => [p.name, p.short, p.intro, ...p.facts.flatMap((f) => [f[1], f[2]])]).concat(PLACES_WHY_DE.flatMap((w) => [w[1], w[2]])),
};


/* ================================================================ the Swedish NO/SO types (data/noso/noso-sv-2.js, built in Swedish, read in German) */
const TF = { sant: 'richtig', falskt: 'falsch', Facit: 'Lösung', 'Stämmer det? Kryssa.': 'Stimmt das? Kreuze an.', 'Kryssa.': 'Kreuze an.', 'Till läraren: ': 'Für die Lehrkraft: ' };
const NOSO = (extra, allowWords) => ({ inner: 4, labels: { ...WL, ...TF, ...extra }, rules: [[/\binte\b/g, 'nicht'], [/\bvann:/g, 'gewonnen:'], [/\bsammanlagt\b/g, 'zusammen']], allow: [allowWords + ' gewonnen zusammen nicht'] });
const SKOG = { gran: 'Fichte', tall: 'Kiefer', 'björk': 'Birke', 'blåbärsris': 'Heidelbeerstrauch', mossa: 'Moos', myra: 'Ameise', nyckelpiga: 'Marienkäfer', koltrast: 'Amsel', ekorre: 'Eichhörnchen', hare: 'Hase', hackspett: 'Specht', 'rådjur': 'Reh', kantarell: 'Pfifferling',
  'träd': 'Baum', 'annan växt': 'andere Pflanze', djur: 'Tier', svamp: 'Pilz' };
GERMAN_TX['G2-742'] = NOSO({ ...SKOG,
    "Smaka aldrig på bär eller svampar i skogen. Släpp smådjuren där du hittade dem.": "Probiere im Wald nie Beeren oder Pilze. Lass die kleinen Tiere dort frei, wo du sie gefunden hast.",
    "Haren är ett däggdjur.": "Der Hase ist ein Säugetier.",
    "Mossa växer på marken i skogen.": "Moos wächst im Wald auf dem Boden.",
    "Tallen är en svamp.": "Die Kiefer ist ein Pilz.",
  'Är det ett träd, en annan växt, ett djur eller en svamp? Kryssa.': 'Ist es ein Baum, eine andere Pflanze, ein Tier oder ein Pilz? Kreuze an.',
  'Barnen smakar aldrig på bär eller svampar. Alla smådjur släpps där de hittades. Gör fästingkoll efter skogen.': 'Die Kinder probieren nie Beeren oder Pilze. Alle kleinen Tiere werden dort freigelassen, wo sie gefunden wurden. Nach dem Waldgang suchen alle ihre Haut nach Zecken ab.',
  'Bildnyckel: pricka av varje art du hittar i skogen.': 'Bildschlüssel: Hake jede Art ab, die du im Wald findest.',
  'Björken har barr.': 'Die Birke hat Nadeln.', 'Blåbärsriset är ett träd.': 'Der Heidelbeerstrauch ist ein Baum.', 'Ekorren bor i träden.': 'Das Eichhörnchen wohnt in den Bäumen.', 'En svamp är en växt.': 'Ein Pilz ist eine Pflanze.',
  'Granen har barr.': 'Die Fichte hat Nadeln.', 'Kantarellen är en svamp.': 'Der Pfifferling ist ein Pilz.', 'Mossan växer på marken i skogen.': 'Moos wächst im Wald auf dem Boden.', 'Rådjuret är en fågel.': 'Das Reh ist ein Vogel.',
  'Gå ut i skogen i små grupper. Barnen letar efter arterna på bildnyckeln och prickar av det de hittar. Prata om att svampar inte är växter.': 'Gehen Sie in kleinen Gruppen in den Wald. Die Kinder suchen die Arten vom Bildschlüssel und haken ab, was sie finden. Sprechen Sie darüber, dass Pilze keine Pflanzen sind.',
  'Rita den art du tyckte bäst om.': 'Male die Art, die dir am besten gefallen hat.', 'Rita en art ni hittade.': 'Male eine Art, die ihr gefunden habt.', 'Säkerhet': 'Sicherheit',
  'Skriv namnet på en art ni hittade i skogen.': 'Schreibe den Namen einer Art auf, die ihr im Wald gefunden habt.', 'Smaka aldrig på bär eller svampar i skogen. Släpp djuren där du hittade dem.': 'Probiere im Wald nie Beeren oder Pilze. Lass die Tiere dort frei, wo du sie gefunden hast.',
  'Till läraren: Artjakt i skogen': 'Für die Lehrkraft: Artensuche im Wald', 'Vi hittade:': 'Gefunden:', 'Vilken art hittade ni flest av? Skriv en mening.': 'Von welcher Art habt ihr am meisten gefunden? Schreibe einen Satz.',
}, '');
/* G2-742: «andere Pflanze» takes two lines in its column head (one word is not enough: a tree is a plant too), so the
 * head card of the table is 6 px taller on the German page */
GERMAN_TX['G2-742'].html = (h) => {
  const i = h.indexOf('>andere Pflanze<'), c = h.lastIndexOf('<div class="l2-card', i);
  if (i < 0 || c < 0) return h;
  const head = h.slice(c, i).replace(/height:40px;/, 'height:46px;');
  return h.slice(0, c) + head + h.slice(i);
};
const MEK = { 'gungbräda': 'Wippe', 'kapsylöppnare': 'Flaschenöffner', spett: 'Brechstange', cykel: 'Fahrrad', leksaksbil: 'Spielzeugauto', rutschkana: 'Rutsche', ramp: 'Rampe', 'hävstång': 'Hebel', 'hjul och axel': 'Rad und Achse', 'lutande plan': 'schiefe Ebene', 'skottkärra': 'Schubkarre' };
GERMAN_TX['G2-746'] = NOSO({ ...MEK, sax: 'Schere',
    "Rita en sak som har hjul.": "Male etwas, das Räder hat.",
    "Rampen: det blir lättare att få upp något tungt, man rullar eller skjuter i stället för att lyfta.": "Rampe: Man rollt oder schiebt etwas Schweres hinauf, statt es hochzuheben; das ist leichter.",
    "Visa en gungbräda, en kapsylöppnare och en sax (hävstänger), en cykel och en leksaksbil (hjul och axel) och en ramp och en rutschkana (lutande plan). Visa gärna också hur ett spett lyfter en tung sten. En sak kan ha flera mekanismer: cykeln har också hävstänger (bromshandtagen), och skottkärran har både en hävstång och ett hjul med en axel.": "Zeigen Sie eine Wippe, einen Flaschenöffner und eine Schere (Hebel), ein Fahrrad und ein Spielzeugauto (Rad und Achse) sowie eine Rampe und eine Rutsche (schiefe Ebene). Zeigen Sie gern auch, wie eine Brechstange einen schweren Stein hebt. Ein Gegenstand kann mehrere einfache Maschinen enthalten: Das Fahrrad hat auch Hebel (die Bremsgriffe), und die Schubkarre hat einen Hebel und dazu ein Rad mit einer Achse.",
  'Teckning kommer: gungbräda': 'Zeichnung folgt: Wippe', 'Teckning kommer: kapsylöppnare': 'Zeichnung folgt: Flaschenöffner', 'Teckning kommer: ramp upp till en dörr': 'Zeichnung folgt: Rampe zu einer Tür',
  'Teckning kommer: spett som lyfter en sten': 'Zeichnung folgt: Brechstange, die einen Stein hebt', 'Teckning kommer: skottkärra': 'Zeichnung folgt: Schubkarre',
  'Ett hjul snurrar runt en axel.': 'Ein Rad dreht sich um eine Achse.', 'En hävstång hjälper dig att lyfta något tungt.': 'Ein Hebel hilft dir, etwas Schweres hochzuheben.',
  'En rutschkana är en hävstång.': 'Eine Rutsche ist ein Hebel.', 'Hjul gör det svårare att flytta saker.': 'Räder machen es schwerer, Dinge zu bewegen.', 'Hur hjälper en ramp dig? Skriv.': 'Wie hilft dir eine Rampe? Schreibe.',
  'Rita en sak i klassrummet som har hjul.': 'Male etwas, das Räder hat.', 'Rita saken.': 'Male den Gegenstand.', 'Skottkärran har både en hävstång och ett hjul med en axel.': 'Die Schubkarre hat einen Hebel und dazu ein Rad mit einer Achse.',
  'Skriv en sak hemma som har hjul och axel.': 'Schreibe etwas von zu Hause auf, das Rad und Achse hat.', 'Vad är det? Kryssa.': 'Was ist es? Kreuze an.', 'Vad är det? Kryssa: hävstång, hjul och axel eller lutande plan.': 'Was ist es? Kreuze an: Hebel, Rad und Achse oder schiefe Ebene.',
  'Visa en gungbräda, en kapsylöppnare och ett spett (hävstänger), en cykel och en leksaksbil (hjul och axel) och en ramp och en rutschkana (lutande plan). Skottkärran har både en hävstång och ett hjul med en axel: den sorteras inte, den får en egen mening på nivå 3.':
    'Zeigen Sie eine Wippe, einen Flaschenöffner und eine Brechstange (Hebel), ein Fahrrad und ein Spielzeugauto (Rad und Achse) sowie eine Rampe und eine Rutsche (schiefe Ebene). Die Schubkarre hat einen Hebel und dazu ein Rad mit einer Achse: Sie gehört in keine einzelne Spalte.',
  'Till läraren: Enkla mekanismer': 'Für die Lehrkraft: Einfache Maschinen',
}, 'Rampe Man rollt oder schiebt etwas Schweres hinauf statt es hochzuheben das ist leichter');
GERMAN_TX['G2-746'].rules.push([/\bsax\b/g, 'Schere']);   // three letters: under NOSO's shortest inner label
const VOTE = { fotboll: 'Fußball', 'brännboll': 'Brennball', 'kurragömma': 'Verstecken', Bubbla: 'Blubber', Simon: 'Simon', Glitter: 'Glitzer', 'spökboken': 'das Gespensterbuch', djurboken: 'das Tierbuch', rymdboken: 'das Weltraumbuch',
  solrosor: 'Sonnenblumen', 'morötter': 'Möhren', jordgubbar: 'Erdbeeren' };
GERMAN_TX['G2-747'] = NOSO({ ...VOTE,
    "Vad ska klassens fisk heta?": "Wie soll der Fisch der Klasse heißen?",
    "fråga 4, till exempel: de får välja nästa gång; klassen gör deras förslag en annan dag": "Aufgabe 4, zum Beispiel: Sie dürfen das nächste Mal wählen; die Klasse macht ihren Vorschlag an einem anderen Tag",
    "Rösta i klassen med handuppräckning och rita ett streck för varje röst. Prata om att det som får flest röster vinner, och att de som röstade på något annat också får säga vad de tycker (yttrandefrihet). Majoritet betyder mer än hälften. När det finns fler än två förslag kan det som vinner ha färre än hälften av rösterna.": "Stimmen Sie in der Klasse per Handzeichen ab und machen Sie für jede Stimme einen Strich. Sprechen Sie darüber, dass gewinnt, was die meisten Stimmen bekommt, und dass auch die, die für etwas anderes gestimmt haben, sagen dürfen, was sie denken (Meinungsfreiheit). Mehrheit heißt hier: mehr als die Hälfte. Bei mehr als zwei Vorschlägen kann der Gewinner weniger als die Hälfte der Stimmen haben.",
  ...Object.fromEntries(Object.entries(VOTE).flatMap(([sv, de]) => [[`Hur många röstade på ${sv}?`, `Wie viele haben für ${de} gestimmt?`], [`Hur många röstade INTE på ${sv}?`, `Wie viele haben NICHT für ${de} gestimmt?`]])),
  'Vad ska klassen göra på fredag?': 'Was soll die Klasse am Freitag spielen?', 'Vad ska klassens fiskar heta?': 'Wie soll der Fisch der Klasse heißen?', 'Vilken bok ska vi läsa högt?': 'Welches Buch sollen wir vorlesen?', 'Vad ska vi plantera i lådan?': 'Was sollen wir in den Blumenkasten pflanzen?',
  'Varje elev har en röst.': 'Jedes Kind hat eine Stimme.', 'Den som röstar först får två röster.': 'Wer zuerst abstimmt, hat zwei Stimmen.', 'Det som får flest röster vinner.': 'Was die meisten Stimmen bekommt, gewinnt.',
  'Majoriteten är de flesta.': 'Die Mehrheit, das ist mehr als die Hälfte.', 'Minoriteten är de flesta.': 'Die Minderheit, das ist mehr als die Hälfte.', 'Hur många röstade sammanlagt?': 'Wie viele haben insgesamt abgestimmt?', 'Klassen har röstat. Räkna strecken.': 'Die Klasse hat abgestimmt. Zähle die Striche.',
  'Läs omröstningen.': 'Lies die Abstimmung.', 'Räkna.': 'Zähle.', 'Rita det som vann.': 'Male, was gewonnen hat.', 'Till läraren: Majoriteten bestämmer': 'Für die Lehrkraft: Die Mehrheit entscheidet',
  'Rösta i klassen med handuppräckning och rita ett streck för varje röst. Prata om att det som får flest röster vinner, och att de som röstade på något annat också får säga vad de tycker (yttrandefrihet).':
    'Stimmen Sie in der Klasse per Handzeichen ab und machen Sie für jede Stimme einen Strich. Sprechen Sie darüber, dass gewinnt, was die meisten Stimmen bekommt, und dass auch die, die für etwas anderes gestimmt haben, sagen dürfen, was sie denken (Meinungsfreiheit).',
  'Vad kan klassen göra för dem som röstade på något annat? Skriv.': 'Was kann die Klasse für die Kinder tun, die für etwas anderes gestimmt haben? Schreibe.', 'Vad vann omröstningen?': 'Was hat bei der Abstimmung gewonnen?',
  'Varför ska alla få säga vad de tycker? Skriv.': 'Warum sollen alle sagen dürfen, was sie denken? Schreibe.',
}, '');
/* (review 2026-12-23) «das Gespensterbuch» ran into the first tally mark: the column of the vote names is wider in German */
GERMAN_TX['G2-747'].html = (h) => h.replace(/<div style="width:150px">(?=<span class="s1-word")/g, '<div style="width:190px;flex-shrink:0">');
GERMAN_TX['G2-748'] = NOSO({
    "Titta på bilden. Vad är lika och vad är olika? Prata med varandra.": "Schaut euch das Bild an. Was ist gleich und was ist verschieden? Sprecht darüber.",
    "Jag pekar på eleven och skrattar.": "Ich zeige auf das Kind und lache.",
    "Jag säger att hen ska gå därifrån.": "Ich sage, es soll weggehen.",
    "Jag retar också Ella för kläderna.": "Ich ärgere Ella auch wegen der Kleidung.",
    "Jag tar Ellas mössa och springer.": "Ich nehme Ellas Mütze und renne weg.",
    "Jag tar bollen och springer iväg.": "Ich nehme den Ball und renne weg.",
    "Jag säger att hon får gå hem.": "Ich sage, sie soll nach Hause gehen.",
    "Jag säger att Ali får leka någon annanstans.": "Ich sage, Ali soll woanders spielen.",
    "Jag skrattar tillsammans med de andra barnen.": "Ich lache mit den anderen Kindern.",
  'Alla människor är lika mycket värda.': 'Alle Menschen sind gleich viel wert.', 'Den som ser annorlunda ut är mindre värd.': 'Wer anders aussieht, ist weniger wert.', 'Man får behandla någon sämre för vad den tror på.': 'Man darf jemanden schlechter behandeln, weil er an etwas anderes glaubt.',
  'Du kan säga ifrån när någon blir illa behandlad.': 'Du kannst Stopp sagen, wenn jemand schlecht behandelt wird.', 'Den som pratar ett annat språk är lika mycket värd.': 'Wer eine andere Sprache spricht, ist genauso viel wert.',
  'Flickor och pojkar är lika mycket värda.': 'Mädchen und Jungen sind gleich viel wert.', 'Bara den som pratar svenska får vara med i leken.': 'Nur wer Deutsch spricht, darf mitspielen.',
  'Några säger att Ali inte får vara med i leken för att han pratar ett annat språk. Vad gör du?': 'Einige sagen, Ali darf nicht mitspielen, weil er eine andere Sprache spricht. Was tust du?',
  'Jag säger ifrån och berättar för en vuxen.': 'Ich sage: Stopp, Ali soll mitspielen.', 'Jag skrattar med de andra.': 'Ich lache mit den anderen.', 'Jag säger att Ali får gå hem.': 'Ich gehe einfach weg.',
  'Någon retar Ella för hennes kläder. Vad gör du?': 'Jemand ärgert Ella wegen ihrer Kleidung. Was tust du?', 'Jag säger stopp och hjälper Ella.': 'Ich sage Stopp und helfe Ella.', 'Jag retar också.': 'Ich ärgere sie auch.', 'Jag tar Ellas mössa.': 'Ich nehme Ellas Mütze weg.',
  'En ny elev sitter ensam på rasten. Vad gör du?': 'Ein neues Kind sitzt in der Pause allein. Was tust du?', 'Jag frågar om hen vill vara med.': 'Ich frage, ob es mitspielen möchte.', 'Jag pekar och skrattar.': 'Ich zeige auf das Kind und lache.', 'Jag säger att hen ska gå.': 'Ich sage, es soll weggehen.',
  'Någon säger att Noor inte får spela fotboll för att hon är flicka. Vad gör du?': 'Jemand sagt, Noor darf nicht Fußball spielen, weil sie ein Mädchen ist. Was tust du?', 'Jag säger att alla får vara med.': 'Ich sage, dass alle mitspielen dürfen.', 'Jag håller med.': 'Ich stimme zu.',
  'Jag tar bollen och springer.': 'Ich nehme den Ball und renne weg.', 'Rita när du hjälper en kompis.': 'Male, wie du einem anderen Kind hilfst.', 'Rita vad du gör.': 'Male, was du tust.', 'Vad gör du? Kryssa det bästa.': 'Was tust du? Kreuze das Beste an.',
  'Vad kan du säga när någon blir illa behandlad? Skriv.': 'Was kannst du sagen, wenn jemand schlecht behandelt wird? Schreibe.', 'Till läraren: Lika värde': 'Für die Lehrkraft: Alle sind gleich viel wert',
  'Läs meningarna högt och prata om dem. Alla människor är lika mycket värda oavsett var de kommer ifrån, hur de ser ut eller vad de tror på. Den som blir illa behandlad ska få hjälp: säg ifrån och berätta för en vuxen.':
    'Lesen Sie die Sätze laut vor und sprechen Sie darüber. Alle Menschen sind gleich viel wert, egal woher sie kommen, wie sie aussehen oder woran sie glauben. Wer schlecht behandelt wird, bekommt Hilfe: Stopp sagen und es einem Erwachsenen erzählen.',
}, '');
GERMAN_TX['G2-748'].html = (h) => {
  const i = h.indexOf('>Alle Menschen sind gleich viel wert.<'), part = h.indexOf('Stimmt das');
  return i >= 0 && (part < 0 || i < part) ? h.slice(0, i) + '>Wir sind alle verschieden.<' + h.slice(i + '>Alle Menschen sind gleich viel wert.<'.length) : h;
};

module.exports = { GERMAN_TX, LOESUNG_TX, MORE_TX, frame, G3L, cardKeys };
