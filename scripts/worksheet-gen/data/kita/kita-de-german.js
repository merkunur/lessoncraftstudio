/**
 * Batch DE-KITA (German Kita-Themen year, Daily Teaching System G5d, 2026-12-16): the German texts of the English pre-K
 * types the Kita units hand out (types/_shared/kita-de-german.js germanKita). For each type: the German bank fields that
 * stand in the factory's bank for ONE German build (stories, names, pictures a German Kita knows), the labels (a fixed
 * English text of the page -> the German a Kita team writes: du-form to the child, Sie-form to the adults; the adult
 * reads every word aloud, the child works with pictures, lines, circles and colours) and the rules (a text the factory
 * composes from bank texts). A page text missing here makes the German page refuse (throw), never print English.
 * Titles and instructions live in i18n/strings.de.json and level-instructions.json.
 */
'use strict';

const TX6 = 'data/curr-en/tx6.js', T4 = 'data/curr-en/t4.js', TX3 = 'data/curr-en/tx3.js';
const KA = require('../../types/_shared/kita-de-art.js');
/** every library picture `key` on the page replaced by a drawing in code of the same size (draw(size) -> <svg>) */
const drawnFor = (h, key, draw) => h.replace(new RegExp('<img class="ws-icon"[^>]*data-c3-pic="' + key.replace(/[/]/g, '\\/') + '"[^>]*style="width:(\\d+)px;height:(\\d+)px;[^"]*"[^>]*>', 'g'), (x, w) => draw(Number(w)));
/** K-885: the pictures of one choice drawn the same size (a pair: the bigger of the two; the three to order: their middle size) */
function sameSize(h) {
  const PIC = /(<img class="ws-icon"[^>]*data-c3-pic="[^"]+"[^>]*style="width:)(\d+)px;height:(\d+)px;/g;
  const fit = (seg, pick) => { const ws = [...seg.matchAll(PIC)].map((x) => Number(x[2])); if (ws.length < 2) return seg; const s = pick(ws); return seg.replace(PIC, (x, a) => `${a}${s}px;height:${s}px;`); };
  const cut = h.indexOf('data-c3-item="o1"');
  // the three to put in order sit in one row after the pairs: from the row's start (the last flex row before o1)
  const rowAt = cut < 0 ? -1 : h.lastIndexOf('<div style="display:flex;justify-content:space-around;align-items:flex-end;margin:auto 0">', cut);
  let head = rowAt < 0 ? h : h.slice(0, rowAt), tail = rowAt < 0 ? '' : h.slice(rowAt);
  head = head.split('data-c3-item="h').map((seg, i) => (i ? fit(seg, (ws) => Math.max(...ws)) : seg)).join('data-c3-item="h');
  if (tail) tail = fit(tail, (ws) => ws.slice().sort((a, b) => a - b)[1]);
  return (head + tail).replace(/ data-tx6-rank="[^"]*"/g, '');
}
const forTitle = (en, de) => ({ ['For the teacher: ' + en]: 'Für die Erwachsenen: ' + de });
/** the frame words every English teacher's page of these factories prints */
const FRAME = { 'How to use the page': 'So geht es', 'How to play': 'So wird gespielt', Key: 'Lösung', 'No wrong answer': 'Kein Richtig und Falsch', 'writing lines': 'Schreiblinien' };
const RX = (s, f) => new RegExp(s, f);

const GERMAN = {};

/* ================================================================ K-870 Ich probiere es nochmal (Baustelle) */
GERMAN['K-870'] = {
  ids: ['id', 'he'],
  banks: [
    { file: TX6, field: 'TRY_STORIES', value: [
      { id: 'tower', name: 'Mia', he: 'she', lines: ['Mia baut einen hohen Turm.', 'Oh nein! Der Turm fällt um.', 'Mia probiert es anders: die großen Steine nach unten.', 'Der Turm steht. Mia hat es geschafft!'] },
      { id: 'bridge', name: 'Leo', he: 'he', lines: ['Leo baut eine Brücke für sein Auto.', 'Oh nein! Die Brücke fällt um.', 'Leo probiert es anders: Er schiebt die Steine näher zusammen.', 'Die Brücke steht. Das Auto kann darüber fahren!'] },
      { id: 'puzzle', name: 'Anna', he: 'she', lines: ['Anna macht ein Puzzle.', 'Oh nein! Das Teil passt nicht.', 'Anna probiert es anders: Sie dreht das Teil.', 'Das Teil passt. Anna hat es geschafft!'] },
    ] },
    { file: TX6, field: 'TRY_WORDS', value: ['Ich übe weiter.', 'Ich probiere es nochmal.', 'Ich hole mir Hilfe.', 'Ich probiere es anders.'] },
    { file: TX6, field: 'STOP_WORDS', value: ['Ich gebe auf.', 'Das kann ich nicht.', 'Ich höre auf.'] },
  ],
  labels: { ...FRAME, ...forTitle('I Keep Trying', 'Ich probiere es nochmal'),
    'Draw a hard thing you kept trying to do.': 'Male etwas Schweres, das du immer wieder probiert hast.',
    'Your turn! Draw a hard thing you kept trying to do.': 'Jetzt du! Male etwas Schweres, das du immer wieder probiert hast.',
    'First I tried …': 'Zuerst habe ich …', 'Then I tried another way …': 'Dann habe ich es anders probiert …',
    'I kept trying! Color the star.': 'Ich habe nicht aufgegeben! Male den Stern an.',
    'Read aloud': 'Zum Vorlesen' },
  // level 2: the four mixed-up pictures are named A, B, C, D (review 2026-12-16: a picture number beside the box the child
  // writes 1 to 4 into read as a given answer); the key says „Bild A → 2“
  html: (h, args) => (Number(args && args.difficulty) !== 2 ? h : h
    .replace(/(<div style="display:flex;align-items:center;gap:8px"><span class="c3-num" data-dk-box>)([1-4])(<\/span>)/g, (x, a, n, b) => a + 'ABCD'[Number(n) - 1] + b)
    .replace(/Bild ([1-4]) → (\d)/g, (x, n, k) => `Bild ${'ABCD'[Number(n) - 1]} → ${k}`)),
  rules: [
    [RX('^Listen to the story of (\\w+)\\. Look at each picture\\.$'), 'Hör die Geschichte von $1. Schau dir jedes Bild an.'],
    [RX('^Listen to the story of (\\w+)\\. The pictures are mixed up\\. Write 1, 2, 3, 4 to put them in order\\.$'), 'Hör die Geschichte von $1. Die Bilder sind durcheinander. Schreib 1, 2, 3, 4 in der richtigen Reihenfolge.'],
    [RX('^(\\w+) wants to keep trying\\. What can (she|he) say\\? Circle each one\\.$'), '$1 will es weiter probieren. Was kann $1 sagen? Kreise alle ein, die passen.'],
    // the adults' page
    [RX('^Read the story aloud, one line for each picture(, pointing to it| \\(read it in order; the pictures on the page are mixed up\\))\\. Ask: "How does (\\w+) feel when it goes wrong\\? What does (she|he) do next\\?"'),
      (m, how, n, p) => `Lesen Sie die Geschichte vor, eine Zeile zu jedem Bild${how.startsWith(',') ? ', und zeigen Sie dabei auf das Bild' : ' (in der richtigen Reihenfolge; die Bilder auf dem Blatt sind durcheinander)'}. Fragen Sie: „Wie fühlt sich ${n}, wenn etwas schiefgeht? Was macht ${p === 'she' ? 'sie' : 'er'} dann?“`],
    [RX(' Then read each speech bubble: the children circle every bubble that helps (\\w+) keep trying\\. Last, each child draws a hard thing they kept at; write the child’s words beside it\\.'),
      ' Lesen Sie dann jede Sprechblase vor: Die Kinder kreisen jede Sprechblase ein, die $1 hilft, weiterzumachen. Zum Schluss malt jedes Kind etwas Schweres, das es immer wieder probiert hat; schreiben Sie seine Worte dazu.'],
    [RX(' The children write 1, 2, 3, 4 under the pictures \\(you may write the numbers with a child who is not yet writing them\\)\\. Then read each speech bubble: they circle every one that helps (\\w+) keep trying\\.'),
      ' Die Kinder schreiben 1, 2, 3, 4 unter die Bilder (ein Kind, das noch keine Zahlen schreibt, malt Punkte oder Sie schreiben zusammen). Lesen Sie dann jede Sprechblase vor: Die Kinder kreisen jede ein, die $1 hilft, weiterzumachen.'],
    [RX(' The children write 1, 2, 3, 4 under the pictures\\. Then each child draws their own story: what they tried first, and the other way they tried; write their words\\.'),
      ' Die Kinder schreiben 1, 2, 3, 4 unter die Bilder. Dann malt jedes Kind seine eigene Geschichte: was es zuerst probiert hat und wie es danach anders probiert hat; schreiben Sie seine Worte dazu.'],
    [RX(' Then put out a tricky floor puzzle or a tall block build: when a child says "Not yet" or "I can try another way", name it\\.$'),
      ' Legen Sie danach ein schwieriges Bodenpuzzle hin oder bauen Sie einen hohen Turm: Wenn ein Kind sagt „Ich übe weiter“ oder „Ich probiere es anders“, greifen Sie es auf und loben Sie: „Du probierst es anders – toll!“'],
    [RX('Order: '), 'Reihenfolge: '], [RX('picture (\\d) → (\\d)', 'g'), 'Bild $1 → $2'],
    [RX('Keep-trying words \\(circle\\): '), 'Diese Sätze helfen weiterzumachen (einkreisen): '], [RX(' Not these: '), ' Diese nicht: '],
    [RX('Drawing: any hard thing the child kept at\\.'), 'Bild: etwas Schweres, das das Kind immer wieder probiert hat.'],
    [RX('Drawings: the child’s own story \\(no wrong answer\\)\\.'), 'Bilder: die eigene Geschichte des Kindes (kein Richtig und Falsch).'],
  ],
};

/* ================================================================ K-871 Aufräumen: Wo gehört es hin? (Ankommen) */
GERMAN['K-871'] = {
  banks: [{ file: TX6, field: 'MATERIALS', value: [
    ['toys/crayons', 'Wachsmalstifte', 'Stiftekiste'],
    ['classroom/scissors', 'Scheren', 'Scherenbecher'],
    ['classroom/glue', 'Kleber', 'Kleberdose'],
    ['toys/blocks', 'Bausteine', 'Bausteinkiste'],
    ['classroom/book', 'Bücher', 'Bücherkiste'],
    ['tools/paint_brush', 'Pinsel', 'Pinselbecher'],
    ['classroom/marker', 'Filzstifte', 'Filzstiftdose'],
    ['classroom/paper', 'Papier', 'Papierfach'],
  ] }],
  labels: { ...FRAME, ...forTitle('Where Does It Live? Clean-Up Time', 'Aufräumen: Wo gehört es hin?'),
    'Clean-up time! Draw a line from each thing to its bin.': 'Aufräumzeit! Verbinde jedes Ding mit seiner Kiste.',
    'Which is the safe way to carry scissors? Circle it.': 'Wie trägt man eine Schere richtig? Kreise es ein.',
    'One thing is in the wrong bin. Circle it.': 'Ein Ding liegt in der falschen Kiste. Kreise es ein.',
    'The safe way to carry scissors? Circle it.': 'Wie trägt man eine Schere richtig? Kreise es ein.',
    'walk, points down': 'gehen, Spitze nach unten', 'run, points up': 'rennen, Spitze nach oben',
    'Scissors: the child who walks with the points down (not the child who runs).': 'Schere: das Kind, das geht und die Spitze nach unten hält (nicht das Kind, das rennt).',
    'Name each thing and each bin with the children. They draw a line from each thing to the bin it goes back to (the bin shows the same picture as its label). Then read: "Which is the safe way to carry scissors?" The children circle the child who walks with the scissors closed and pointing down. Label your own bins with the same pictures, and check the bins together at clean-up.':
      'Benennen Sie mit den Kindern jedes Ding und jede Kiste. Die Kinder verbinden jedes Ding mit der Kiste, in die es zurückgehört (auf der Kiste klebt dasselbe Bild). Dann fragen Sie: „Wie trägt man eine Schere richtig?“ Die Kinder kreisen das Kind ein, das langsam geht und die geschlossene Schere mit der Spitze nach unten hält. Kleben Sie dieselben Bilder auf Ihre Kisten im Gruppenraum und schauen Sie beim Aufräumen gemeinsam nach.',
    'Name each thing and each bin with the children. They draw a line from each thing to the bin it goes back to (the bin shows the same picture as its label). Then read: "Which is the safe way to carry scissors?" The children circle the child who walks with the scissors closed and pointing down. In the box of three bins, one thing was put back in the wrong bin: the children circle it and tell where it goes. Label your own bins with the same pictures, and check the bins together at clean-up.':
      'Benennen Sie mit den Kindern jedes Ding und jede Kiste. Die Kinder verbinden jedes Ding mit der Kiste, in die es zurückgehört (auf der Kiste klebt dasselbe Bild). Dann fragen Sie: „Wie trägt man eine Schere richtig?“ Die Kinder kreisen das Kind ein, das langsam geht und die geschlossene Schere mit der Spitze nach unten hält. Im Kasten mit den drei Kisten liegt ein Ding in der falschen Kiste: Die Kinder kreisen es ein und sagen, wo es hingehört. Kleben Sie dieselben Bilder auf Ihre Kisten im Gruppenraum und schauen Sie beim Aufräumen gemeinsam nach.' },
  rules: [
    [RX('Wrong bin: the (.+?) in (\\S+) \\(it goes in (\\S+)\\)\\.'), 'Falsche Kiste: $1 liegen in: $2 (richtig: $3).'],
    [RX('^bin (\\d)$'), 'Kiste $1'],
    [RX('Scissors: the child who walks with the points down \\(not the child who runs\\)\\.'), 'Schere: das Kind, das geht und die Spitze nach unten hält (nicht das Kind, das rennt).'],
  ],
};

/* ================================================================ K-872 Ein Moment, zwei Gefühle (Gefühle) */
GERMAN['K-872'] = {
  ids: ['id', 'g', 'feel'],
  banks: [
    { file: TX6, field: 'SCENES', value: [
      { id: 'rain', event: 'weather/rainy', eventWord: 'der Regen', story: 'Es regnet.', kids: [
        { name: 'Leo', g: 'm', feel: 'happy', why: 'Leo springt gern in Pfützen.', pic: 'spring/puddle' },
        { name: 'Anna', g: 'f', feel: 'sad', why: 'Anna wollte im Sandkasten eine Burg bauen, aber der Sand ist ganz nass.', pic: 'toys/sandbox' }] },
      { id: 'dog', event: 'animals/dog', eventWord: 'ein Hund', story: 'Ein Hund läuft über die Wiese zu den Kindern.', kids: [
        { name: 'Paul', g: 'm', feel: 'happy', why: 'Paul mag Hunde. Er freut sich und lacht.', pic: null },
        { name: 'Mia', g: 'f', feel: 'scared', why: 'Mia hat Angst vor Hunden. Sie versteckt sich schnell hinter der Erzieherin.', pic: null }] },
      { id: 'slide', event: 'activities/playground', eventWord: 'die große Rutsche', story: 'Die Gruppe geht zur großen, hohen Rutsche.', kids: [
        { name: 'Lina', g: 'f', feel: 'happy', why: 'Lina rutscht gern ganz schnell.', pic: null },
        { name: 'Ben', g: 'm', feel: 'scared', why: 'Ben findet die Rutsche zu hoch.', pic: null }] },
      { id: 'balloon', event: 'toys/balloon', eventWord: 'ein Luftballon', story: 'Der Wind trägt einen Luftballon hoch in den Himmel.', kids: [
        { name: 'Emma', g: 'f', feel: 'sad', why: 'Es war Emmas Luftballon. Jetzt ist er weg.', pic: null },
        { name: 'Max', g: 'm', feel: 'happy', why: 'Max weiß nicht, wem der Ballon gehört. Er ruft: „Schau mal, wie hoch er fliegt!“', pic: null }] },
    ] },
    { file: TX6, field: 'FEEL_ACTIONS', value: [
      { feel: 'wütend', face: 'emotions/angry', good: ['breathe', 'Tief durchatmen.'], bad: ['knock', 'Den Turm umtreten und umwerfen.'] },
      { feel: 'traurig', face: 'emotions/sad', good: ['tell', 'Einem Erwachsenen sagen: „Ich bin traurig.“'], bad: ['throw', 'Alle Spielsachen auf den Boden werfen.'] },
      { feel: 'ängstlich', face: 'emotions/scared', good: ['hold', 'Die Hand von einem Erwachsenen halten.'], bad: ['run', 'Weglaufen und sich allein verstecken.'] },
    ] },
  ],
  labels: { ...FRAME, ...forTitle('One Moment, Two Feelings', 'Ein Moment, zwei Gefühle'),
    happy: 'fröhlich', sad: 'traurig', scared: 'ängstlich', breathe: 'durchatmen', knock: 'umwerfen', tell: 'sagen', throw: 'werfen', hold: 'Hand halten', run: 'weglaufen',
    'What do you do when you feel angry? Draw it.': 'Was machst du, wenn du wütend bist? Male es.',
    'Say it kindly': 'Gut zu wissen',
    'Every feeling is OK; what we DO with it can help or hurt. A grown-up is always there to help with a big feeling.': 'Jedes Gefühl ist in Ordnung; was wir damit TUN, kann helfen oder wehtun. Bei einem großen Gefühl ist immer ein Erwachsener da und hilft.',
    'Drawing: any safe way to calm down (no wrong answer).': 'Bild: jede sichere Art, sich zu beruhigen (kein Richtig und Falsch).' },
  rules: [
    [RX('^When you feel (\\S+), what helps\\? Circle it\\.$'), 'Wenn du $1 bist: Was hilft? Kreise es ein.'],
    [RX('When you feel (\\S+): (.+?) \\(not: (.+?)\\)'), 'Wenn du $1 bist: $2 (nicht: $3)'],
    [RX('(\\w+): happy\\b', 'g'), '$1: fröhlich'], [RX('(\\w+): sad\\b', 'g'), '$1: traurig'], [RX('(\\w+): scared\\b', 'g'), '$1: ängstlich'],
    [RX('Drawing: any safe way to calm down \\(no wrong answer\\)\\.'), 'Bild: jede sichere Art, sich zu beruhigen (kein Richtig und Falsch).'],
    [RX('^Read each box aloud\\. For each child, ask: "How does (\\w+) feel\\? Why\\?" The children circle the face \\(happy, sad or scared\\) and tell why\\. Point out that the SAME thing happened to both children, but they feel differently: "\\w+ feels (\\w+), and (\\w+) feels (\\w+)\\. People can feel differently about the same thing\\." Then read the feeling and the two cards: the children circle what helps\\.'),
      (m, a, fa, b, fb) => `Lesen Sie jeden Kasten vor. Fragen Sie bei jedem Kind: „Wie fühlt sich ${a}? Warum?“ Die Kinder kreisen das Gesicht ein (fröhlich, traurig oder ängstlich) und erzählen, warum. Zeigen Sie: Beiden Kindern ist DASSELBE passiert, aber sie fühlen sich verschieden: „${a} ist ${{ happy: 'fröhlich', sad: 'traurig', scared: 'ängstlich' }[fa]}, und ${b} ist ${{ happy: 'fröhlich', sad: 'traurig', scared: 'ängstlich' }[fb]}. Menschen können sich bei derselben Sache verschieden fühlen.“ Lesen Sie dann das Gefühl und die zwei Karten vor: Die Kinder kreisen ein, was hilft.`],
    [RX(' Last, each child draws what they do when they feel angry; write their words, and praise every safe idea\\.$'), ' Zum Schluss malt jedes Kind, was es macht, wenn es wütend ist; schreiben Sie seine Worte dazu und loben Sie jede sichere Idee.'],
  ],
};

/* ================================================================ K-873 Zwei Kinder, ein Spielzeug (Freundschaft) */
GERMAN['K-873'] = {
  ids: ['id'],
  banks: [
    { file: TX6, field: 'TOYS', value: [['toys/car', 'das Spielzeugauto'], ['toys/ball', 'den Ball'], ['toys/teddy_bear', 'den Teddy'], ['toys/swing', 'die Schaukel'], ['toys/train', 'die Spielzeugeisenbahn']] },
    { file: TX6, field: 'FIXES', value: [
      { id: 'turns', short: 'Abwechseln', fair: true, say: 'Abwechseln: Erst spielt das eine Kind, dann das andere.' },
      { id: 'timer', short: 'Sanduhr nehmen', fair: true, say: 'Eine Sanduhr nehmen. Wenn der Sand durchgelaufen ist, wird getauscht.' },
      { id: 'adult', short: 'Erwachsene fragen', fair: true, say: 'Einen Erwachsenen um Hilfe bitten.' },
      { id: 'grab', short: 'Wegreißen', fair: false, say: 'Dem anderen Kind das Spielzeug wegreißen.' },
      { id: 'mine', short: '„Meins!“ rufen', fair: false, say: '„Meins!“ rufen und es behalten.' },
    ] },
  ],
  labels: { ...FRAME, ...forTitle('Two Friends, One Toy', 'Zwei Kinder, ein Spielzeug'),
    'Mine!': 'Meins!', turns: 'abwechseln', timer: 'Sanduhr', adult: 'Erwachsene fragen', grab: 'wegreißen', mine: '„Meins!“',
    'Two friends want one toy. Circle the fair way.': 'Zwei Kinder wollen ein Spielzeug. Kreise ein, was fair ist.',
    'Two friends want one toy. Circle each fair way.': 'Zwei Kinder wollen ein Spielzeug. Kreise alles ein, was fair ist.',
    'Draw your own fair way to share a toy.': 'Male, wie ihr ein Spielzeug fair teilen könnt.',
    'The cards (read aloud)': 'Die Karten (zum Vorlesen)',
    'Drawing: any fair way (no wrong answer).': 'Bild: jede faire Lösung (kein Richtig und Falsch).' },
  rules: [
    [RX('^Two friends want the (.+)\\. Circle each fair way\\.$'), 'Zwei Kinder wollen $1. Kreise alles ein, was fair ist.'],
    [RX('(\\d+)\\. (?:den |das |die )([^:]+?): ', 'g'), '$1. $2: '],
    [RX(' \\(not fair\\)', 'g'), ' (nicht fair)'],
    [RX('Drawing: any fair way \\(no wrong answer\\)\\.'), 'Bild: jede faire Lösung (kein Richtig und Falsch).'],
    [RX('^Look at each problem: two friends want one toy\\. Read each card aloud \\(see below\\) and ask: "Is that fair\\? How would each friend feel\\?" The children circle (the fair way|every fair way)\\. Then partners act one fair way out with a real toy and a sand timer\\.'),
      (m, w) => `Schauen Sie jedes Problem an: Zwei Kinder wollen ein Spielzeug. Lesen Sie jede Karte vor (siehe unten) und fragen Sie: „Ist das fair? Wie fühlt sich jedes Kind?“ Die Kinder kreisen ${w === 'the fair way' ? 'die faire Lösung' : 'jede faire Lösung'} ein. Dann spielen zwei Kinder eine faire Lösung mit einem echten Spielzeug und einer Sanduhr nach.`],
    [RX(' Last, the children draw their own fair way; write their words\\.'), ' Zum Schluss malen die Kinder ihre eigene faire Lösung; schreiben Sie ihre Worte dazu.'],
    [RX(' When a problem is too big to solve alone, children can always ask a grown-up for help\\.$'), ' Wenn ein Streit zu groß ist, können Kinder immer einen Erwachsenen um Hilfe bitten.'],
  ],
};

/* ================================================================ K-875 Eins oder viele? (Haustiere) */
// German plurals the children hear in the article and the ending: die Katze / die Katzen; with Umlaut: die Maus / die Mäuse.
// Only feminine and neuter nouns (the accusative a sentence asks for is the same as the nominative).
GERMAN['K-875'] = {
  banks: [
    { file: TX6, field: 'PLURALS', value: [
      ['pets/cat', 'die Katze', 'die Katzen'], ['farm animals/duck', 'die Ente', 'die Enten'], ['farm animals/sheep', 'das Schaf', 'die Schafe'], ['animals/horse', 'das Pferd', 'die Pferde'],
      ['pets/mouse', 'die Maus', 'die Mäuse', true], ['body parts/hand', 'die Hand', 'die Hände', true], ['farm animals/cow', 'die Kuh', 'die Kühe', true], ['birds 2/goose', 'die Gans', 'die Gänse', true],
    ] },
    { file: TX6, field: 'PAST', value: [
      ['activities/jumping', 'Sie springt.', 'Gestern ist sie', 'gesprungen'],
      ['activities/painting', 'Er malt.', 'Gestern hat er', 'gemalt'],
      ['activities/baking', 'Sie backt.', 'Gestern hat sie', 'gebacken'],
      ['activities/dancing', 'Sie tanzt.', 'Gestern hat sie', 'getanzt'],
      ['activities/soccer', 'Sie schießt den Ball.', 'Gestern hat sie', 'den Ball geschossen'],
    ] },
    { file: TX6, field: 'OWN_THINGS', value: [['toys/ball', 'Ball'], ['accessories/hat', 'Hut'], ['toys/teddy_bear', 'Teddy'], ['toys/car', 'Auto']] },
  ],
  labels: { ...FRAME, ...forTitle('Say It Right: One or More?', 'Eins oder viele? Eine Maus, zwei Mäuse'),
    one: 'eins', more: 'mehrere', girl: 'Mädchen', boy: 'Junge', two: 'zwei', 'They jump.': 'Sie springen.', 'He jumps.': 'Er springt.',
    'Listen: one or more? Circle the picture you hear.': 'Hör gut zu: eins oder mehrere? Kreise das Bild ein, das du hörst.',
    'Today and yesterday: say the whole sentence. Then color the star.': 'Heute und gestern: Sag den ganzen Satz. Male dann den Stern an.',
    'Listen. Circle the picture that fits.': 'Hör gut zu. Kreise das Bild ein, das passt.',
    'Read aloud, one at a time': 'Zum Vorlesen, eins nach dem anderen' },
  rules: [
    [RX('^Today: '), 'Heute: '],
    [RX('^Model each sentence, then the children say the WHOLE sentence back to you \\("one mouse, two mice"\\)\\. For each picture pair, read the line below once; the children circle the picture they hear: one, or more than one\\.'),
      'Sprechen Sie jeden Satz vor; die Kinder sprechen den GANZEN Satz nach („eine Maus, zwei Mäuse“). Lesen Sie zu jedem Bilderpaar die Zeile unten einmal vor; die Kinder kreisen das Bild ein, das sie hören: eins oder mehrere. Achten Sie auf den Artikel und die Endung (das Pferd, die Pferde; die Katze, die Katzen) und auf den Umlaut (die Maus, die Mäuse).'],
    [RX(' For "today and yesterday", read the first sentence; the children finish the second one aloud \\("Yesterday she jumped"\\) and color the star\\.'), ' Bei „heute und gestern“ lesen Sie den ersten Satz vor; die Kinder sprechen den zweiten Satz zu Ende („Gestern ist sie gesprungen“) und malen den Stern an.'],
    [RX(' Last, read "(.+?)" and "(.+?)": the children circle the picture that fits\\.$'), ' Zum Schluss lesen Sie „$1“ und „$2“ vor: Die Kinder kreisen das Bild ein, das passt.'],
    // the lines to read and the key (after the frame rules: they also reach the quoted lines above)
    [RX('Circle the (die|das) ([^.]+?)\\.', 'g'), 'Kreise $1 $2 ein.'],
    [RX('Circle her (Ball|Hut|Teddy)\\.', 'g'), 'Kreise ihren $1 ein.'], [RX('Circle his (Ball|Hut|Teddy)\\.', 'g'), 'Kreise seinen $1 ein.'],
    [RX('Circle her Auto\\.', 'g'), 'Kreise ihr Auto ein.'], [RX('Circle his Auto\\.', 'g'), 'Kreise sein Auto ein.'],
    [RX('They jump\\.', 'g'), 'Sie springen.'], [RX('He jumps\\.', 'g'), 'Er springt.'],
    [RX('(\\d+)\\. one (die|das) ', 'g'), '$1. eins: $2 '], [RX('(\\d+)\\. more: ', 'g'), '$1. mehrere: '],
    [RX('(\\d+)\\. the girl’s', 'g'), '$1. das Mädchen'], [RX('(\\d+)\\. the boy’s', 'g'), '$1. der Junge'],
    [RX('(\\d+)\\. two children', 'g'), '$1. zwei Kinder'], [RX('(\\d+)\\. one boy', 'g'), '$1. ein Junge'],
  ],
};

/* ================================================================ K-880 Wir sagen Danke (Erntedank) */
GERMAN['K-880'] = {
  banks: [
    { file: TX6, field: 'THANK_WHO', value: [
      ['occupations/farmer', 'unseren Bauern', 'das Obst und das Gemüse vom Feld', 'Herrn Beck'],
      ['occupations/baker', 'unseren Bäcker', 'das frische Brot', 'Herrn Wolf'],
      ['occupations/cook', 'unseren Koch', 'das leckere Mittagessen', 'Herrn Klein'],
      ['occupations/janitor', 'unseren Hausmeister', 'den schönen Garten unserer Kita', 'Herrn Roth'],
    ] },
    // words of the note, no made-up names (review 2026-12-16): the name of the person stays the group's own
    { file: TX6, field: 'CAPITALS', value: [['Danke', 'danke'], ['Liebe Grüße', 'liebe Grüße'], ['Brot', 'brot'], ['Garten', 'garten'], ['Obst', 'obst'], ['Mittagessen', 'mittagessen']] },
  ],
  // the German page is 4 px taller than the English one at level 3 (longer words): the drawing box (it grows to fill the
  // page) may start 12 px lower
  // the names are short (at most 13 letters with "An Herrn"): a capital-letter choice holds "An Herrn Roth" on one line
  html: (h) => h.replace(/min-height:(\d+)px;flex:1 1 auto/g, (m, n) => 'min-height:' + (Number(n) - 12) + 'px;flex:1 1 auto'),
  // no fixed person's name on the page: the capital-letter choices never name the person (the English page adds two)
  accept: (out) => !/(Herrn|Frau) [A-ZÄÖÜ]/.test(String(out.bodyHtml).replace(/thank-you note to [^<]*/g, '')),
  labels: { ...FRAME, ...forTitle('Our Class Thank-You Note', 'Wir sagen Danke'),
    To: 'An', 'Thank you for': 'Danke für', From: 'Von', big: 'groß', red: 'rot', hat: 'Hut', t: 'd', T: 'D',
    'My idea for our note: draw it. Tell your teacher.': 'Meine Idee für unseren Brief: Male sie. Erzähl sie einem Erwachsenen.',
    'We made our note better! Circle what our class did.': 'Wir haben unseren Brief besser gemacht! Kreise ein, was wir gemacht haben.',
    'We added a word.': 'Wir haben ein Wort ergänzt.', 'We took a word out.': 'Wir haben ein Wort gestrichen.',
    'We changed the order.': 'Wir haben Wörter getauscht.', 'We fixed a capital letter.': 'Wir haben großgeschrieben.',
    'Which one starts with a capital letter? Circle it.': 'Was fängt mit einem großen Buchstaben an? Kreise es ein.' },
  rules: [
    [RX('^Our class thank-you note to (.+), (Herrn|Frau) (\\w+)$'), 'Unser Dankesbrief an $1'],
    [RX('\\bTo (Herrn|Frau) ', 'g'), 'An $1 '], [RX('\\bto (Herrn|Frau) ', 'g'), 'an $1 '],
    [RX('^Shared writing: the class writes ONE note together on chart paper to (.+?)\\. Ask: "What do we want to thank them for\\?" \\(for example, (.+?)\\)\\. Each child draws or says an idea; write the ideas the class chooses on the chart, saying each word as you write it\\. Each child keeps this page: fill in the frame with the class\'s words, or let the children copy one word\\.'),
      'Gemeinsam schreiben: Die Gruppe schreibt EINEN Dankesbrief auf ein großes Plakat – zum Beispiel zu Erntedank, zum Jahresende oder einfach so – an $1. Fragen Sie: „Wofür wollen wir Danke sagen?“ (zum Beispiel für $2). Jedes Kind malt oder sagt eine Idee; Sie schreiben die Ideen, die die Gruppe aussucht, auf das Plakat und sprechen jedes Wort beim Schreiben mit. Jedes Kind behält dieses Blatt: Schreiben Sie die Worte der Gruppe in den Rahmen, oder ein Kind malt ein Wort ab.'],
    [RX(' Then read the note back and ask: "Can we make it better\\? What word can we add\\? What can we take out\\? Should we change the order\\?" Make the changes on the chart while the children watch; they circle what the class did\\.'), ' Lesen Sie den Brief danach vor und fragen Sie: „Können wir ihn besser machen? Welches Wort schreiben wir dazu? Was nehmen wir weg? Ändern wir die Reihenfolge?“ Ändern Sie das Plakat, während die Kinder zuschauen; die Kinder kreisen ein, was die Gruppe gemacht hat.'],
    [RX(' Last, look at the start of each line and each name: "A name and the start of a sentence get a capital letter\\." The children circle the one that starts right\\.'), ' Zum Schluss schauen Sie auf den Anfang jeder Zeile und jeden Namen: „Namen, Namenwörter (Brot, Garten) und der Anfang eines Satzes beginnen mit einem großen Buchstaben.“ Die Kinder kreisen ein, was richtig anfängt.'],
    [RX(' Then give the note to (.+?) together\\.$'), ' Dann bringen alle zusammen den Brief hin.'],
    [RX('^Every idea counts; the children’s drawings and words are their own\\.( \\(Only the capital letter boxes have a key\\.\\))?$'), (m, x) => 'Jede Idee zählt; die Bilder und Worte gehören den Kindern.' + (x ? ' (Nur die Kästchen mit dem großen Buchstaben haben eine Lösung.)' : '')],
  ],
};

/* ================================================================ K-879 Ich male und schreibe einen Brief (Post) */
GERMAN['K-879'] = {
  ids: ['id', 'art'],
  // level 3: which sentence comes first goes by the copy (odd copies ask first), so item 1 is not always a telling
  // sentence (review 2026-12-16)
  accept: (out, args, ctx) => Number(args && args.difficulty) !== 3 || !out.meta || !out.meta.end ||
    out.meta.end[0] === (Math.max(1, Number(ctx && (ctx.seedVariant || ctx.variant)) || 1) % 2 ? '?' : '.'),
  banks: [
    { file: TX6, field: 'PURPOSES', value: [
      { id: 'card', pic: 'post office/envelope', name: 'einen Brief', for: 'Ein Brief an ein Kind', idea: 'Einem Kind schreiben: Ich mag dich. Spielst du mit mir?', mark: true },
      { id: 'list', pic: 'At the Supermarket/basket', name: 'einen Einkaufszettel', for: 'Ein Einkaufszettel', idea: 'Aufschreiben, was wir kaufen: Milch, Brot, Eier.' },
      { id: 'sign', art: 'open-sign', name: 'ein Schild', for: 'Ein Schild für unseren Kaufladen', idea: 'Ein Schild schreiben: OFFEN, Brot, Kekse.' },
      { id: 'label', pic: 'kitchen tools/jar', name: 'ein Etikett', for: 'Ein Etikett für ein Glas', idea: 'Aufschreiben, was drin ist: Kekse, Knöpfe, Wachsmalstifte.' },
    ] },
    { file: TX6, field: 'END_SENTENCES', value: [
      ['Ich habe einen Kuchen gebacken', '.'], ['Unser Laden ist offen', '.'], ['Ich hab dich lieb', '.'], ['Das Brot ist warm', '.'],
      ['Magst du Brot', '?'], ['Kommst du zu meinem Fest', '?'], ['Ist es heiß', '?'], ['Möchtest du einen Keks', '?'],
    ] },
  ],
  labels: { ...FRAME, ...forTitle('Write It My Way', 'Ich male und schreibe einen Brief'), OPEN: 'OFFEN', Ideas: 'Ideen',
    'My end mark:': 'Mein Zeichen:', 'Start at the green dot.': 'Fang am grünen Punkt an.', 'It says:': 'Da steht:',
    'Listen. Does it tell or ask? Circle the end mark it needs.': 'Hör gut zu. Erzählt der Satz oder fragt er? Kreise das passende Zeichen ein.',
    'The writing and its end mark: no wrong answer. Look for marks that start at the green dot and go left to right.': 'Das Geschriebene und sein Zeichen am Ende: kein Richtig und Falsch. Achten Sie darauf, ob das Kind am grünen Punkt anfängt und von links nach rechts schreibt.' },
  rules: [
    [RX('^Writing center: put out crayons, markers and pencils, and let each child choose\\. Talk about why we write: (.+?)\\. Show the green dot: "We start here, at the top on the left, and go this way \\(left to right\\), then down to the next line\\." The children write with marks, letters or words they know(, and they may draw too\\.|, starting at the green dot\\.)'),
      (m, list, end) => `Schreibecke: Legen Sie Wachsmalstifte, Filzstifte und Bleistifte hin; jedes Kind sucht sich etwas aus. Sprechen Sie darüber, wozu wir schreiben: ${list}. Zeigen Sie den grünen Punkt: „Hier fangen wir an, oben links, und schreiben in diese Richtung (von links nach rechts), dann geht es in der nächsten Zeile weiter.“ Die Kinder schreiben mit Kritzeln, Buchstaben oder Wörtern, die sie kennen${end.startsWith(', and') ? '; sie dürfen auch malen.' : ', und fangen am grünen Punkt an.'} Kritzelschrift zählt.`],
    [RX(' When a child finishes the card, ask: "Does your card tell something or ask something\\?" A card has sentences, so it ends with a period or a question mark; the child circles the mark they used\\. A sign, a list and a label do not need an end mark\\. Then each child tells you what it says, and you write their words on the line "It says:"\\.'),
      ' Wenn ein Kind mit dem Brief fertig ist, fragen Sie: „Erzählt dein Brief etwas, oder fragt er etwas?“ Ein Brief hat Sätze, darum steht am Ende ein Punkt oder ein Fragezeichen; das Kind kreist das Zeichen ein, das es benutzt hat. Ein Schild, ein Einkaufszettel und ein Etikett brauchen kein Zeichen am Ende. Dann erzählt jedes Kind, was da steht, und Sie schreiben seine Worte auf die Zeile „Da steht:“.'],
    [RX(' Last, read each sentence aloud with its voice \\(telling, or asking with your voice going up at the end\\)\\. The children circle the end mark it needs: a period when it tells, a question mark when it asks\\.$'), ' Zum Schluss lesen Sie jeden Satz mit der passenden Stimme vor (erzählend, oder fragend: die Stimme geht am Ende nach oben). Die Kinder kreisen das Zeichen ein, das der Satz braucht: einen Punkt, wenn er erzählt, ein Fragezeichen, wenn er fragt.'],
    [RX('(einen Brief|einen Einkaufszettel|ein Schild|ein Etikett): ', 'g'), (m, n) => ({ 'einen Brief': 'Ein Brief', 'einen Einkaufszettel': 'Ein Einkaufszettel', 'ein Schild': 'Ein Schild', 'ein Etikett': 'Ein Etikett' })[n] + ': '],
    [RX('\\(it asks: a question mark\\)', 'g'), '(er fragt: ein Fragezeichen)'],
    [RX('\\(it tells: a period\\)', 'g'), '(er erzählt: ein Punkt)'],
    [RX('The writing and its end mark: no wrong answer\\. Look for marks that start at the green dot and go left to right\\.'), 'Das Geschriebene und sein Zeichen am Ende: kein Richtig und Falsch. Achten Sie darauf, ob das Kind am grünen Punkt anfängt und von links nach rechts schreibt.'],
  ],
};

/* ================================================================ K-885 Wo passt mehr hinein? (Sommer) */
GERMAN['K-885'] = {
  // the Schüssel is ranked with the Krug (3): it is never paired with the Eimer, which a child may call as big (review
  // 2026-12-16); the Spüle (a kitchen sink) is ranked above the sand Eimer, so three to order always exist. Both pictures of a pair, and the three pictures to put in order, are drawn the SAME size, so the size on
  // the page never gives the answer away; the child answers from what the thing is (the English check that the bigger
  // container is drawn bigger, data-tx6-rank, does not apply to this page).
  html: (h, args, ctx, where) => (where !== 'body' ? h : sameSize(h)),
  banks: [{ file: TX6, field: 'CONTAINERS', value: [
    ['kitchen tools/spoon', 'Löffel', 0], ['kitchen tools/cup', 'Tasse', 1], ['kitchen tools/bowl', 'Schüssel', 3], ['kitchen tools/pitcher', 'Krug', 3],
    ['beach/bucket', 'Eimer', 4], ['around the house/sink', 'Spüle', 5], ['around the house/bathtub', 'Badewanne', 6], ['summer/pool', 'Schwimmbecken', 8],
  ] }],
  labels: { ...FRAME, ...forTitle('Which Holds More?', 'Wo passt mehr hinein?'),
    'Which one holds more? Circle it.': 'Wo passt mehr hinein? Kreise es ein.',
    'Put them in order: write 1 under the one that holds the least, then 2, then 3 under the one that holds the most.': 'Ordne: Schreib 1 unter das, wo am wenigsten hineinpasst, dann 2, dann 3 unter das, wo am meisten hineinpasst.',
    'At the sand or water table, pour from one real container into another: "Will all the water from the cup fit in the bucket? Will the bucket’s water fit in the cup?" Use the words "holds more", "holds less", "full", "empty". Then name the pictures: the children circle the one that holds more.':
      'Schütten Sie am Wassertisch oder im Sandkasten von einem echten Gefäß in ein anderes um: „Passt das ganze Wasser aus der Tasse in den Eimer? Passt das Wasser aus dem Eimer in die Tasse?“ Benutzen Sie die Wörter „da passt mehr hinein“, „da passt weniger hinein“, „voll“, „leer“. Benennen Sie dann die Bilder: Die Kinder kreisen das Gefäß ein, in das mehr hineinpasst.',
    'At the sand or water table, pour from one real container into another: "Will all the water from the cup fit in the bucket? Will the bucket’s water fit in the cup?" Use the words "holds more", "holds less", "full", "empty". Then name the pictures: the children circle the one that holds more, and put three in order from the one that holds the least (1) to the one that holds the most (3).':
      'Schütten Sie am Wassertisch oder im Sandkasten von einem echten Gefäß in ein anderes um: „Passt das ganze Wasser aus der Tasse in den Eimer? Passt das Wasser aus dem Eimer in die Tasse?“ Benutzen Sie die Wörter „da passt mehr hinein“, „da passt weniger hinein“, „voll“, „leer“. Benennen Sie dann die Bilder: Die Kinder kreisen das Gefäß ein, in das mehr hineinpasst, und ordnen drei Gefäße: 1 für das, wo am wenigsten hineinpasst, bis 3 für das, wo am meisten hineinpasst.' },
  rules: [
    [RX('(\\d+)\\. the (\\S+) \\(not the (\\S+)\\)', 'g'), '$1. $2 (nicht $3)'],
    [RX(' \\(1 = holds the least\\)', 'g'), ' (1 = da passt am wenigsten hinein)'],
  ],
};

/* ================================================================ K-886 Leos Tag (Familie) */
GERMAN['K-886'] = {
  banks: [
    { file: TX6, field: 'DAY', value: [
      ['around the house/alarm_clock', 'Leo wacht auf.', 'morning'],
      ['breakfast/cereal', 'Leo frühstückt.', 'morning'],
      ['clothing/jacket', 'Leo zieht seine Jacke an. Er geht in die Kita.', 'morning'],
      ['activities/playground', 'Nach der Kita spielt Leo auf dem Spielplatz.', 'afternoon'],
      ['toys/ball', 'Nach der Kita spielt Leo mit Opa Ball.', 'afternoon'],
      ['toys/bicycle', 'Nach der Kita fährt Leo Fahrrad.', 'afternoon'],
      ['around the house/bed', 'Leo schläft in seinem Bett. Draußen ist es dunkel.', 'night'],
      ['space/moon', 'Leo schaut aus dem Fenster auf den Mond.', 'night'],
    ] },
    { file: TX6, field: 'LUNCH_ORDER', value: [
      { q: 'Was kommt vor dem Mittagessen?', right: [['breakfast/cereal', 'frühstücken'], ['around the house/alarm_clock', 'aufwachen']], wrong: [['around the house/bed', 'abends ins Bett gehen']] },
      { q: 'Was kommt nach dem Mittagessen?', right: [['around the house/bed', 'abends ins Bett gehen']], wrong: [['around the house/alarm_clock', 'aufwachen'], ['breakfast/cereal', 'frühstücken']] },
    ] },
    { file: TX6, field: 'MONTHS', value: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'] },
  ],
  labels: { ...FRAME, ...forTitle('My Day: Morning, Afternoon, Night', 'Leos Tag: Morgen, Nachmittag und Nacht'),
    morning: 'Morgen', afternoon: 'Nachmittag', night: 'Nacht',
    'Leo’s day: when does he do it? Circle the time.': 'Leos Tag: Wann macht er das? Kreise die Tageszeit ein.',
    'My birthday is in … Color your month.': 'Mein Geburtstag ist im … Male deinen Monat an.',
    'Talk about the parts of a day with the three skies: morning (the sun comes up), afternoon (the sun is high, after school), night (the moon and stars). Read each line about Leo; ask "When does Leo do that?" The children circle the sky. Then ask about their own day: "What do you do in the morning? After school? At night?"':
      'Sprechen Sie mit den drei Himmelsbildern über die Tageszeiten: Morgen (die Sonne geht auf), Nachmittag (nach dem Mittagessen und der Ruhezeit; die Sonne steht schon tiefer), Nacht (Mond und Sterne). Lesen Sie jede Zeile über Leo vor und fragen Sie: „Wann macht Leo das?“ Die Kinder kreisen den Himmel ein. Fragen Sie dann nach ihrem eigenen Tag: „Was machst du am Morgen? Am Nachmittag? In der Nacht?“',
    'Talk about the parts of a day with the three skies: morning (the sun comes up), afternoon (the sun is high, after school), night (the moon and stars). Read each line about Leo; ask "When does Leo do that?" The children circle the sky. Then ask about their own day: "What do you do in the morning? After school? At night?" Read the lunch question: the children circle what comes before or after lunch. Last, read the months aloud; each child colors their birthday month (help them find it), and you can add a family holiday on the same strip.':
      'Sprechen Sie mit den drei Himmelsbildern über die Tageszeiten: Morgen (die Sonne geht auf), Nachmittag (nach dem Mittagessen und der Ruhezeit; die Sonne steht schon tiefer), Nacht (Mond und Sterne). Lesen Sie jede Zeile über Leo vor und fragen Sie: „Wann macht Leo das?“ Die Kinder kreisen den Himmel ein. Fragen Sie dann nach ihrem eigenen Tag: „Was machst du am Morgen? Am Nachmittag? In der Nacht?“ Lesen Sie die Frage zum Mittagessen vor: Die Kinder kreisen ein, was vor oder nach dem Mittagessen kommt. Zum Schluss lesen Sie die Monate vor; jedes Kind malt seinen Geburtstagsmonat an (helfen Sie beim Finden).',
    'Birthday month: the child’s own.': 'Geburtstagsmonat: der eigene Monat des Kindes.' },
  rules: [
    [RX(' Circle it\\.$'), ' Kreise es ein.'],
    [RX(' → morning\\b', 'g'), ' → Morgen'], [RX(' → afternoon\\b', 'g'), ' → Nachmittag'], [RX(' → night\\b', 'g'), ' → Nacht'],
    [RX('Birthday month: the child’s own\\.'), 'Geburtstagsmonat: der eigene Monat des Kindes.'],
  ],
  // the lunch question shows a plate of warm noodles (a German Kita child names the US lunchbox «Brotdose», which is no
  // Mittagessen; review 2026-12-16)
  html: (h) => drawnFor(h, 'classroom/lunchbox', (s) => KA.tellerNudeln(s)),
};

/* ================================================================ K-890 Das haben wir herausgefunden (Am Meer) */
GERMAN['K-890'] = {
  banks: [
    { file: TX6, field: 'WONDER', value: [
      { q: 'Wie groß ist ein Wal?', pic: 'ocean life/whale', found: 'Ein Blauwal kann so lang sein wie zwei Linienbusse hintereinander.' },
      { q: 'Was frisst ein Krake?', pic: 'ocean life/octopus', found: 'Ein Krake frisst Krebse, Muscheln und Fische.' },
      { q: 'Wie viele Arme hat ein Seestern?', pic: 'beach/starfish', found: 'Die meisten Seesterne haben fünf Arme.' },
      { q: 'Wie atmet ein Delfin?', pic: 'ocean life/dolphin', found: 'Ein Delfin schwimmt nach oben und atmet Luft durch ein Loch oben auf dem Kopf.' },
    ] },
    { file: TX6, field: 'LOOK_WHERE', value: [['classroom/tablet', 'ein Tablet'], ['classroom/book', 'ein Buch'], ['occupations/teacher', 'Erwachsene fragen'], ['classroom/computer', 'ein Computer']] },
  ],
  // „Erwachsene fragen“ shows an Erzieherin with a child who asks (the library teacher holds a book or a clipboard, the
  // other two answers; review 2026-12-16)
  html: (h) => drawnFor(h, 'occupations/teacher', (s) => KA.erzieherinKind(s)),
  labels: { ...FRAME, ...forTitle('We Found Out', 'Das haben wir herausgefunden'),
    'Our class question:': 'Unsere Forscherfrage:',
    'We looked it up with our teacher. How did we find out? Circle it.': 'Wir haben es mit einem Erwachsenen nachgeschaut. Wie haben wir es herausgefunden? Kreise es ein.',
    'What did we find out? Draw it.': 'Was haben wir herausgefunden? Male es.',
    'My teacher adds my drawing to our class book on the computer.': 'Mein Bild kommt in unser Forscherbuch.',
    'I told the class what we found out. Color the star.': 'Ich habe im Morgenkreis erzählt, was wir herausgefunden haben. Male den Stern an.',
    'My own question: I wonder …': 'Meine eigene Frage:', 'I wonder': 'Ich frage:',
    'What we can find': 'Was wir herausfinden können',
    'This page records what the class found out together; each drawing is the child’s own.': 'Das Blatt hält fest, was die Gruppe zusammen herausgefunden hat; jedes Bild gehört dem Kind.' },
  rules: [
    [RX('^Ask the class question aloud: "(.+?)" Ask: "How can we find out\\?" Look it up together: a book, a children’s website or video you open on the tablet, or ask a grown-up who knows\\. You hold the tablet and choose the site; the children watch, listen and point\\. Each child circles how we found out and draws what we learned\\. Take a photo of each drawing \\(or scan it\\) and add it to a class digital book or slide show; read it together on the screen\\.'),
      'Stellen Sie die Forscherfrage im Morgenkreis: „$1“ Fragen Sie: „Wie können wir das herausfinden?“ Schauen Sie gemeinsam nach: in einem Sachbuch, auf einer Kinderseite oder in einem Kinderfilm, den Sie auf dem Tablet öffnen, oder fragen Sie einen Erwachsenen, der es weiß. Sie halten das Tablet und wählen die Seite aus; die Kinder schauen, hören zu und zeigen. Jedes Kind kreist ein, wie wir es herausgefunden haben, und malt, was wir gelernt haben. Die Bilder kommen in ein Forscherbuch der Gruppe; schauen Sie es gemeinsam an.'],
    [RX(' Each child tells the class one thing they found out and colors the star\\.'), ' Jedes Kind erzählt im Morgenkreis eine Sache, die es herausgefunden hat, und malt den Stern an.'],
    [RX(' Last, each child says a question of their own \\("I wonder …"\\); write it on the line\\. Look one up next time\\.$'), ' Zum Schluss sagt jedes Kind eine eigene Frage („Ich möchte wissen …“); schreiben Sie sie auf die Zeile. Beim nächsten Mal schauen Sie eine davon nach.'],
  ],
};

/* ================================================================ K-768 Was fehlt? Das Kim-Spiel beim Bäcker (Beim Bäcker) */
GERMAN['K-768'] = {
  banks: [{ file: T4, field: 'BAKE', value: [
    // only what is baked and what bakers bake with (review 2026-12-16: the title says Bäcker; one word per picture)
    ['bakery/cake', 'Torte'], ['bakery/cookie', 'Keks'], ['bakery/bread', 'Brot'], ['bakery/pie', 'Obstkuchen'], ['bakery/bun', 'Brötchen'],
    ['bakery/doughnut', 'Donut'], ['bakery/pretzel', 'Brezel'], ['bakery/croissant', 'Croissant'], ['bakery/egg', 'Ei'], ['bakery/whisk', 'Schneebesen'],
    ['bakery/apron', 'Schürze'], ['kitchen tools/bowl', 'Schüssel'], ['kitchen tools/rolling_pin', 'Nudelholz'], ['bakery/oven', 'Backofen'],
    ['kitchen tools/oven_mitt', 'Topfhandschuh'], ['kitchen tools/measuring_cup', 'Messbecher'],
  ] }],
  labels: { ...FRAME, ...forTitle('What Is Missing? Remember the Baking Pictures', 'Was fehlt? Das Kim-Spiel beim Bäcker'),
    'Look. Say each name. Remember the pictures!': 'Schau genau. Sag jeden Namen. Merk dir die Bilder!',
    'One picture is gone. Look at the empty box.': 'Ein Bild ist weg. Schau auf das leere Feld.',
    'One picture is gone. These are left.': 'Ein Bild ist weg. Diese sind noch da.',
    'Which picture is gone? Circle it.': 'Welches Bild ist weg? Kreise es ein.',
    'Now all the pictures are back, but two changed places. Circle the two.': 'Jetzt sind alle Bilder wieder da, aber zwei haben die Plätze getauscht. Kreise die zwei ein.',
    'Make it easier or harder': 'Leichter oder schwerer',
    "Point to each picture in the top row and say its name with the children. Count slowly to five while they look (\"Take a picture with your eyes!\"). Then fold the top part under along the dashed line, or cover it with a sheet of paper. Ask: \"Which picture is gone?\" The children circle it in part 3. To check, unfold the page and compare.": "Zeigen Sie auf jedes Bild in der oberen Reihe und sagen Sie seinen Namen mit den Kindern. Zählen Sie langsam bis fünf, während die Kinder schauen („Mach ein Foto mit deinen Augen!“). Dann falten Sie den oberen Teil an der gestrichelten Linie nach hinten oder decken ihn mit einem Blatt Papier zu. Fragen Sie: „Welches Bild ist weg?“ Die Kinder kreisen es in Teil 3 ein. Zur Kontrolle das Blatt aufklappen und vergleichen.",
    "Point to each picture in the top row and say its name with the children. Count slowly to five while they look (\"Take a picture with your eyes!\"). Then fold the top part under along the dashed line, or cover it with a sheet of paper. Ask: \"Which picture is gone?\" The children circle it in part 3. Fold part 4 back along the second dashed line too: keep part 4 covered until every child has circled part 3. Then open it: all the pictures are back, but two have changed places, and the children circle the two that moved. To check, unfold the page and compare.": "Zeigen Sie auf jedes Bild in der oberen Reihe und sagen Sie seinen Namen mit den Kindern. Zählen Sie langsam bis fünf, während die Kinder schauen („Mach ein Foto mit deinen Augen!“). Dann falten Sie den oberen Teil an der gestrichelten Linie nach hinten oder decken ihn mit einem Blatt Papier zu. Fragen Sie: „Welches Bild ist weg?“ Die Kinder kreisen es in Teil 3 ein. Falten Sie auch Teil 4 an der zweiten gestrichelten Linie nach hinten: Teil 4 bleibt zugedeckt, bis jedes Kind Teil 3 eingekreist hat. Dann klappen Sie ihn auf: Alle Bilder sind wieder da, aber zwei haben die Plätze getauscht, und die Kinder kreisen die zwei ein. Zur Kontrolle das Blatt aufklappen und vergleichen.", 'Fold here. Fold the top part under.': 'Hier falten. Den oberen Teil nach hinten falten.', 'Fold here too. Keep part 4 folded back until you finish part 3.': 'Hier auch falten. Teil 4 bleibt nach hinten gefaltet, bis du mit Teil 3 fertig bist.',
    'Easier: leave the top row open and play the game with real kitchen things on a tray (take one away while the children close their eyes). Harder: look for only three seconds, or play with five things.':
      'Leichter: Lassen Sie die obere Reihe offen und spielen Sie das Kim-Spiel mit echten Backsachen auf einem Tablett (nehmen Sie eins weg, während die Kinder die Augen zumachen). Schwerer: nur drei Sekunden hinschauen, oder mit fünf Sachen spielen.' },
  rules: [
    [RX('Gone: ([^.]+)\\.'), 'Weg ist: $1.'],
    [RX('Changed places: ([^.]+?) and ([^.]+)\\.'), 'Getauscht haben: $1 und $2.'],
  ],
};

/* ================================================================ K-769 Mein Plan für das Freispiel (Ankommen) */
GERMAN['K-769'] = {
  banks: [{ file: T4, field: 'CENTERS', value: [['toys/blocks', 'Bauecke'], ['activities/painting', 'Maltisch'], ['classroom/book', 'Leseecke'], ['activities/puzzle', 'Puzzles'], ['toys/sandbox', 'Sandkasten'], ['toys/doll', 'Puppenecke'],
    ['music/drum', 'Musikecke'], ['activities/science', 'Forscherecke']] }],
  labels: { ...FRAME, ...forTitle('My Plan for Center Time: Plan, Do, Review', 'Mein Plan für das Freispiel'),
    'PLAN: Where will you play? Circle it.': 'PLANEN: Wo willst du spielen? Kreise es ein.',
    'DO: Go and play!': 'SPIELEN: Los geht’s!',
    'REVIEW: How did it go?': 'ZURÜCKSCHAUEN: Wie war es?',
    'What did you do? Draw it.': 'Was hast du gemacht? Male es.',
    'I told a friend what I did. Color the star.': 'Ich habe einem Kind erzählt, was ich gemacht habe. Male den Stern an.',
    'Draw what you will do there.': 'Male, was du dort machen willst.',
    'Did you do your plan? Circle one.': 'Hast du deinen Plan geschafft? Kreise ein Bild ein.',
    'Yes!': 'Ja!', 'Some of it': 'Ein bisschen', 'I changed my plan': 'Ich habe meinen Plan geändert',
    'Draw what you will do there, and who will play with you.': 'Male, was du dort machen willst und mit wem du spielst.',
    'what I will do': 'Das mache ich', 'who will play with me': 'Mit ihm oder ihr spiele ich',
    'Next time I will … Draw it.': 'Das nächste Mal will ich … Male es.',
    'This page records the child’s own plan; every choice is right. Changing the plan is fine: ask "What made you change your plan?" Praise the child who starts on their own and keeps going when a task is hard.':
      'Das Blatt hält den eigenen Plan des Kindes fest; jede Wahl ist richtig. Den Plan zu ändern ist in Ordnung: Fragen Sie „Warum hast du deinen Plan geändert?“ Loben Sie das Kind, das von sich aus anfängt und dranbleibt, wenn etwas schwer ist.' },
  rules: [
    [RX('^Plan: before center time, name each center with the children\\. Each child circles the center they choose'), 'Planen: Benennen Sie vor dem Freispiel mit den Kindern jeden Spielbereich. Jedes Kind kreist den Bereich ein, den es sich aussucht'],
    [RX('^ and draws what they will do there \\(blocks: "I will build a tall tower"\\)\\.'), ' und malt, was es dort machen will (Bauecke: „Ich baue einen hohen Turm“).'],
    [RX(' and draws what they will do there \\(blocks: "I will build a tall tower"\\)\\.'), ' und malt, was es dort machen will (Bauecke: „Ich baue einen hohen Turm“).'],
    [RX('(Bereich ein, den es sich aussucht)\\.'), '$1.'],
    [RX(' They also draw who they will play with\\.'), ' Es malt auch, mit wem es spielen will.'],
    [RX(' Do: the children play\\. Review: after clean-up, each child (draws what they did|circles one of the three choices for their plan) and tells a friend about it; then they color the star\\.'),
      (m, w) => ` Spielen: Die Kinder spielen. Zurückschauen: Nach dem Aufräumen ${w.startsWith('draws') ? 'malt jedes Kind, was es gemacht hat,' : 'kreist jedes Kind eins von drei Bildern zu seinem Plan ein'} und erzählt es einem anderen Kind; dann malt es den Stern an.`],
    [RX(' The three choices: a happy face for yes, a middle face for some of it, or the turning arrow for "I changed my plan"\\.'), ' Die drei Bilder: ein lachendes Gesicht für ja, ein mittleres Gesicht für ein bisschen, oder der Pfeil für „Ich habe meinen Plan geändert“.'],
    [RX(' Write each child’s words on the page\\.$'), ' Schreiben Sie die Worte jedes Kindes auf das Blatt.'],
  ],
};

/* ================================================================ K-770 Was könnte das sein? (Ich bin ich) */
const SHAPES_DE = { circle: 'Kreis', wavy: 'Welle', triangle: 'Dreieck', zigzag: 'Zickzack', spiral: 'Spirale', halfcircle: 'Halbkreis', square: 'Quadrat', line: 'Strich', dots: 'Punkte', loop: 'Schleife', oval: 'Oval', cross: 'Kreuz' };
GERMAN['K-770'] = {
  banks: [{ file: T4, field: 'STARTER_IDEAS', value: { circle: 'eine Sonne, ein Ball, ein Gesicht, ein Keks', wavy: 'eine Schlange, das Meer, Haare, ein Wurm', triangle: 'ein Stück Pizza, ein Zelt, ein Dach, ein Partyhut',
    zigzag: 'eine Krone, Zähne, ein Berg, ein Blitz', spiral: 'ein Schneckenhaus, ein Lutscher, ein Strudel', halfcircle: 'ein Regenbogen, eine Brücke, eine Schildkröte, ein Hügel',
    square: 'ein Fenster, ein Geschenk, ein Roboterkopf, ein Haus', line: 'eine Rutsche, eine Drachenschnur, ein Stock, ein fallender Regentropfen', dots: 'zwei Augen, zwei Knöpfe, zwei Punkte vom Marienkäfer',
    loop: 'eine Achterbahn, ein Lasso, ein Schwanz, eine Straße', oval: 'ein Ei, ein Luftballon, ein Fisch, ein Gesicht', cross: 'ein Pluszeichen, ein Drachen, ein Fenster, eine Kreuzung' } }],
  ids: ['STARTER_IDEAS'],
  allow: Object.values(SHAPES_DE),
  labels: { ...FRAME, ...forTitle('What Could It Be? Turn a Shape Into a Picture', 'Was könnte das sein? Aus einer Form wird ein Bild'),
    'It is': 'Das ist',
    'Every picture is right, and no two children need the same idea. Praise new ideas, not neat drawing. If a child is stuck, turn the page around: "Does it look like something now?"': 'Jedes Bild ist richtig, und keine zwei Kinder brauchen dieselbe Idee. Loben Sie neue Ideen, nicht ordentliches Malen. Wenn ein Kind nicht weiterweiß, drehen Sie das Blatt: „Sieht es jetzt aus wie etwas?“',
    'Ideas children have had (do not show them first)': 'Ideen, die Kinder schon hatten (nicht vorher zeigen)' },
  rules: [
    [RX('^Point to each shape and ask: "What could it be\\? Add to it and make it into something!" The children draw on and around each shape\\. Ask each child to tell you about it, and write the child’s own words on the line \\("It is …"\\)\\.'), 'Zeigen Sie auf jede Form und fragen Sie: „Was könnte das sein? Mal etwas dazu und mach etwas daraus!“ Die Kinder malen in und um jede Form herum. Jedes Kind erzählt Ihnen davon; schreiben Sie seine eigenen Worte auf die Linie („Das ist …“).'],
    [RX(' In the first two boxes the shape is the same: ask for two different ideas \\("What else could it be\\?"\\)\\.$'), ' In den ersten zwei Kästen ist die Form gleich: Fragen Sie nach zwei verschiedenen Ideen („Was könnte es noch sein?“).'],
    [RX('\\b(half circle|circle|wavy|triangle|zigzag|spiral|square|line|dots|loop|oval|cross): ', 'g'), (m, k) => SHAPES_DE[k === 'half circle' ? 'halfcircle' : k] + ': '],
  ],
};

/* ================================================================ K-776 Tierrätsel: Wer bin ich? (Im Zoo) */
GERMAN['K-776'] = {
  banks: [{ file: T4, field: 'ZOO', value: [['zoo animals/lion', 'Löwe', 'cats', null, 'Er hat eine große, zottelige Mähne um den Kopf'], ['zoo animals/tiger', 'Tiger', 'cats', null, 'Er ist orange und hat schwarze Streifen'],
    ['zoo animals/leopard', 'Leopard', 'cats', null, 'Er hat Flecken und klettert auf Bäume'], ['zoo animals/cheetah', 'Gepard', 'cats', null, 'Er hat Flecken und rennt sehr schnell'],
    ['zoo animals/bear', 'Bär', 'bears', null, 'Er ist braun und hat ein dickes Fell'], ['zoo animals/panda', 'Panda', 'bears', null, 'Er ist schwarz und weiß und frisst Bambus'], ['zoo animals/polar_bear', 'Eisbär', 'bears', 'big', 'Er ist weiß und lebt, wo es kalt ist'],
    ['zoo animals/elephant', 'Elefant', null, 'big'], ['zoo animals/giraffe', 'Giraffe', null, 'big'], ['zoo animals/zebra', 'Zebra', null, null], ['zoo animals/monkey', 'Affe', 'apes', 'small', 'Er ist klein und hat einen langen Schwanz'], ['zoo animals/gorilla', 'Gorilla', 'apes', 'big', 'Er ist groß und schwarz und hat keinen Schwanz'],
    ['zoo animals/kangaroo', 'Känguru', null, null], ['zoo animals/hippopotamus', 'Nilpferd', null, 'big'], ['zoo animals/snake', 'Schlange', null, 'small'], ['zoo animals/koala', 'Koala', null, 'small'], ['zoo animals/seal', 'Robbe', null, null]] }],
  ids: [],
  labels: { ...FRAME, ...forTitle('Describe and Find: Zoo Animals', 'Tierrätsel: Wer bin ich?'),
    'Say it to help your friend find it:': 'Sag es so, dass das andere Kind dein Tier findet:',
    Color: 'Farbe', 'Big or small?': 'Groß oder klein?', 'Body parts': 'Körperteile', 'How it moves': 'Wie es sich bewegt',
    'Listen to your friend. Circle the animal your friend tells about.': 'Hör gut zu. Kreise das Tier ein, von dem das andere Kind erzählt.',
    'Color a star each time your friend finds your animal.': 'Male einen Stern an, wenn das andere Kind dein Tier findet.',
    'Model it first': 'Zuerst vormachen' },
  rules: [
    [RX('^Round (\\d)$'), 'Runde $1'],
    [RX('^Partners sit back to back, each with this page\\. The describer picks one animal on their own page and whispers it to you \\(keep it secret!\\)\\. Then the describer tells about it: its color, (and if it is big or small\\.|big or small, its body parts \\(a long neck, stripes, a trunk\\), and how it moves\\.) The partner circles the animal they think it is\\. If the partner picks the wrong one, the describer adds a detail: "It has spots, not stripes\\." Then switch\\.$'),
      (m, w) => `Zwei Kinder sitzen Rücken an Rücken, jedes mit diesem Blatt. Das erzählende Kind sucht sich ein Tier aus und flüstert es Ihnen ins Ohr (es bleibt geheim!). Dann erzählt es von dem Tier: ${w.startsWith('and') ? 'seine Farbe und ob es groß oder klein ist.' : 'seine Farbe, ob es groß oder klein ist, seine Körperteile (ein langer Hals, Streifen, ein Rüssel) und wie es sich bewegt.'} Das andere Kind kreist das Tier ein, das es meint. Wenn es das falsche Tier ist, erzählt das erzählende Kind noch etwas dazu: „Es hat Flecken, keine Streifen.“ Dann wird getauscht.`],
    [RX('^This page is for talking: there is nothing to mark right or wrong\\. Listen for children who add a detail when their partner is unsure( \\(the look-alike animals on this page need more than a color: "(.+?)" for the (.+?)\\)\\.|\\.)$'),
      (m, x, det, an) => 'Bei diesem Blatt geht es ums Sprechen: Es gibt kein Richtig und Falsch. Achten Sie auf Kinder, die noch etwas dazusagen, wenn das andere Kind unsicher ist' + (det ? ` (bei den ähnlichen Tieren auf diesem Blatt reicht die Farbe allein nicht; Beispiel ${an}: „${det}“).` : '.')],
    [RX('^"My animal is gray\\. It is very big\\. It has big ears and a long trunk\\. It walks slowly\\." \\((the elephant on this page|an elephant)\\)$'), (m, w) => `„Mein Tier ist grau. Es ist sehr groß. Es hat große Ohren und einen langen Rüssel. Es läuft langsam.“ (${w.startsWith('the') ? 'der Elefant auf diesem Blatt' : 'ein Elefant'})`],
  ],
};

/* ================================================================ K-823 Unser Obstkorb: ein Bilddiagramm (Gesund essen) */
GERMAN['K-823'] = {
  banks: [{ file: TX3, field: 'K-823', value: (en) => Object.assign({}, en, {
    lines: '', // (no Texas line on a German page)
    teach: 'Legen Sie zuerst mit den Kindern ein Diagramm aus echtem Obst: Äpfel in eine Reihe, Bananen in eine Reihe. Dann zählt das Kind jede Sorte auf dem Blatt und malt für jedes Bild einen Punkt in ein Kästchen des Diagramms. Danach beantwortet es die Fragen.',
    note: 'Die Kinder können jedes Bild beim Zählen durchstreichen; so zählen sie kein Bild doppelt.',
    pgraph: Object.assign({}, en.pgraph, {
      lead: 'Zähle jede Sorte. Male für jedes Bild einen Punkt in ein Kästchen.',
      sets: [
        { title: 'Unser Obstkorb', kinds: [{ pic: 'fruits/apple', w: 'Äpfel' }, { pic: 'fruits/banana', w: 'Bananen' }, { pic: 'fruits/pear', w: 'Birnen' }, { pic: 'fruits/strawberry', w: 'Erdbeeren' }] },
        { title: 'Unsere Gemüsekiste', kinds: [{ pic: 'vegetables/carrot', w: 'Möhren' }, { pic: 'vegetables/tomato', w: 'Tomaten' }, { pic: 'vegetables/cucumber', w: 'Gurken' }, { pic: 'vegetables/broccoli', w: 'Brokkoli' }] },
      ],
    }),
  }), texts: ['Legen Sie zuerst mit den Kindern ein Diagramm aus echtem Obst: Äpfel in eine Reihe, Bananen in eine Reihe. Dann zählt das Kind jede Sorte auf dem Blatt und malt für jedes Bild einen Punkt in ein Kästchen des Diagramms. Danach beantwortet es die Fragen.',
    'Die Kinder können jedes Bild beim Zählen durchstreichen; so zählen sie kein Bild doppelt.', 'Zähle jede Sorte. Male für jedes Bild einen Punkt in ein Kästchen.',
    'Unser Obstkorb', 'Äpfel', 'Bananen', 'Birnen', 'Erdbeeren', 'Unsere Gemüsekiste', 'Möhren', 'Tomaten', 'Gurken', 'Brokkoli'] }],
  labels: { ...FRAME, ...forTitle('Make a Picture Graph', 'Obst und Gemüse zählen: unser Bilddiagramm'),
    'A note for the teacher': 'Ein Hinweis', 'Which has the most?': 'Wovon gibt es am meisten?', 'Which has the fewest?': 'Wovon gibt es am wenigsten?',
    'Look at your graph. Circle the answer to each question.': 'Schau auf dein Diagramm. Kreise bei jeder Frage die Antwort ein.',
    'Look at your graph. Circle the answer.': 'Schau auf dein Diagramm. Kreise die Antwort ein.' },
  rules: [
    [RX('^How many more (\\S+) than (\\S+)\\?$'), 'Wie viele $1 sind es mehr als $2?'],
    [RX('(\\d+)\\. (\\S+): (\\d+) boxes', 'g'), '$1. $2: $3 Kästchen'], [RX('(\\d+)\\. (\\S+): 1 box\\b', 'g'), '$1. $2: 1 Kästchen'],
    [RX('(\\d+)\\. most: ', 'g'), '$1. am meisten: '], [RX('(\\d+)\\. fewest: ', 'g'), '$1. am wenigsten: '],
    [RX('(\\d+)\\. (\\d+) more (\\S+) than (\\S+)', 'g'), '$1. $2 $3 mehr als $4'],
    [RX('^Read the box, every card and every question aloud; the child circles a face, a word you name or a picture, or writes a number\\. '), 'Lesen Sie jede Aufgabe vor; das Kind kreist ein Bild ein oder malt Punkte. '],
  ],
};

module.exports = { GERMAN };
