/**
 * lit-de-c4-k.js — words, texts and facts of the Kita/Vorschule and Klasse-1 pages of Batch DE-LIT-C4 (2026-12-17).
 * Pictures: 'theme/noun' (library, colour), '@noun' (accepted page drawing), 'svg:<key>' (drawn in code).
 */
'use strict';

// K-789 my favourite media (open: no judging)
// media only (to read, to hear, to watch), no toys: the line BG.10.2.4 asks about media
const MEDIA = [['classroom/book', 'Bilderbuch'], ['@hoerspiel', 'Hörspiel'], ['around the house/television', 'Fernseher'], ['@kopfhoerer-leise', 'Musik mit Kopfhörern'], ['@kinderzeitschrift', 'Kinderzeitschrift'], ['@radio', 'Radio'], ['classroom/tablet', 'Tablet']];

// K-790 one big question, many answers (the teacher reads them side by side; every answer is taken seriously)
const BIGQ = [
  { q: 'Wer hat die Welt gemacht?', a: [
    'Lena erzählt: „In meiner Familie sagen wir: Gott hat die Welt gemacht. So steht es in der Bibel.“',
    'Emir erzählt: „Bei uns sagen wir: Allah hat die Welt und alles Leben erschaffen. So steht es im Koran.“',
    'Noa erzählt: „Meine Familie sagt: Gott hat die Welt gemacht und am siebten Tag geruht. Daran denken wir am Schabbat.“',
    'Finn erzählt: „Bei uns sagen wir: Die Welt ist vor sehr, sehr langer Zeit von selbst entstanden. Forscherinnen und Forscher finden immer mehr darüber heraus.“'] },
  { q: 'Was ist, wenn ein Mensch stirbt?', a: [
    'Lena erzählt: „Bei uns sagen wir: Wer stirbt, ist bei Gott. Wir zünden eine Kerze an und denken an ihn.“',
    'Emir erzählt: „Wir sagen: Wer stirbt, kommt zu Allah. Wir beten für ihn.“',
    'Noa erzählt: „Meine Familie spricht ein Gebet für den Menschen und erzählt von ihm. So bleibt er bei uns.“',
    'Finn erzählt: „Bei uns sagen wir: Der Körper hört auf zu leben. Der Mensch bleibt in unseren Gedanken und in unserem Herzen.“'] },
  { q: 'Wer passt auf uns auf?', a: [
    'Lena erzählt: „Bei uns sagen wir: Gott passt auf uns auf. Abends beten wir.“',
    'Emir erzählt: „Wir sagen: Allah sieht uns und beschützt uns.“',
    'Noa erzählt: „Meine Familie sagt: Gott beschützt unser Haus. An unserer Tür hängt eine Mesusa.“',
    'Finn erzählt: „Bei uns sagen wir: Die Menschen, die uns lieb haben, passen auf uns auf, und wir passen auf sie auf.“'] },
];
// neutral card signs with no religious meaning (never a moon or a star, which stand for faiths and would wander between the families)
const BIGQ_CARDS = [['spring/leaf', 'Blatt'], ['shapes/heart', 'Herz'], ['tree/oak', 'Baum'], ['summer/flower', 'Blume']];

// K-791 songs from around the world: picture song cards (the teacher sings; lyrics on the teacher page)
const SONGS = [
  // (Head, Shoulders, Knees and Toes left the bank on 2026-12-17: the library has no true picture of a knee or a shoulder)
  { land: 'Amerika', title: 'Old MacDonald Had a Farm', de: 'Old MacDonald hat ’ne Farm',
    seq: [['occupations/farmer', 'Bauer'], ['farm animals/cow', 'Kuh'], ['farm animals/duck', 'Ente'], ['farm animals/pig', 'Schwein'], ['farm animals/sheep', 'Schaf'], ['farm animals/horse', 'Pferd']],
    other: [['zoo animals/elephant', 'Elefant'], ['zoo animals/giraffe', 'Giraffe'], ['zoo animals/lion', 'Löwe'], ['zoo animals/camel', 'Kamel'], ['zoo animals/koala', 'Koala']],
    lyrics: 'Old MacDonald had a farm, E-I-E-I-O. And on his farm he had a cow, E-I-E-I-O. With a moo moo here and a moo moo there … And on his farm he had a duck … quack quack … And on his farm he had a pig … oink oink … And on his farm he had a sheep … baa baa … And on his farm he had a horse … neigh neigh … Old MacDonald had a farm, E-I-E-I-O.' },
  { land: 'Amerika', title: 'The Itsy Bitsy Spider', de: 'Die kleine Spinne',
    seq: [['forest creatures/spider', 'Spinne'], ['spring/rain', 'Regen'], ['space/sun', 'Sonne'], ['forest creatures/spider', 'Spinne']],
    other: [['weather/rainbow', 'Regenbogen'], ['forest creatures/ant', 'Ameise'], ['space/moon', 'Mond'], ['easter/butterfly', 'Schmetterling']],
    lyrics: 'The itsy bitsy spider climbed up the water spout. Down came the rain and washed the spider out. Out came the sun and dried up all the rain, and the itsy bitsy spider climbed up the spout again.' },
];

// K-793 photo, name, recording: may one show it? (the teacher reads the situation; ja = green tick, nein = red cross).
// Each situation has its own picture of what happens in it; two situations that share a picture never stand on one page.
const ASK = [
  { fig: 'occupations/photographer', yes: false, say: 'Du machst ein Foto von deinem Freund Paul. Paul möchte das nicht. Darfst du das Foto anderen zeigen?' },
  { fig: '@tablet-klick', yes: false, say: 'Ein Spiel auf dem Tablet fragt nach deinem Namen und wo du wohnst. Darfst du das einfach eintippen?' },
  { fig: 'classroom/tablet', yes: false, say: 'Du nimmst mit dem Tablet auf, wie Lea singt. Lea weiß nichts davon. Darfst du die Aufnahme allen vorspielen?' },
  { fig: '@kind-hingefallen', yes: false, say: 'Dein Freund ist hingefallen und weint. Darfst du ein Foto von ihm machen und es in den Familienchat schicken?' },
  { fig: 'classroom/computer', yes: false, say: 'Du möchtest den Namen deiner Freundin in ein Spiel im Internet schreiben. Ihr habt niemanden gefragt. Darfst du das?' },
  { fig: 'music/singer', yes: true, say: 'Lea sagt: „Ja, du darfst mein Lied aufnehmen und der Gruppe vorspielen.“ Darfst du es der Gruppe vorspielen?' },
  { fig: 'activities/painting', yes: true, say: 'Du hast ein Bild gemalt. Darfst du dein eigenes Bild der Erzieherin zeigen?' },
  { fig: '@foto-verschicken', yes: true, say: 'Mama fotografiert dich beim Spielen. Sie fragt dich, ob sie das Foto der Oma schicken darf. Du sagst ja. Darf Mama das Foto schicken?' },
  { fig: 'around the house/picture_frame', yes: true, say: 'Die Kinder malen Bilder für die Wand im Flur. Die Erzieherin fragt alle Kinder, und alle sagen ja. Dürfen die Bilder im Flur hängen?' },
  { fig: 'toys/dinosaur', yes: true, say: 'Du hast eine Frage zu Dinosauriern. Papa sucht mit dir zusammen im Internet. Darfst du mit Papa suchen?' },
];
const ASK_WHO = [['classroom/teacher', 'Erzieherin'], ['toys/girl', 'Freundin']];

// K-794 the room from above (lit-de-c2-art topView kinds) and their side view (library)
const TOPS = [['around the house/cup', 'Tasse', 'tasse'], ['toys/ball', 'Ball', 'ball'], ['vehicles/car', 'Auto', 'auto'], ['around the house/table', 'Tisch', 'tisch'], ['around the house/pot', 'Topf', 'topf'], ['around the house/bed', 'Bett', 'bett']];
const PLAN_SPOTS = [[24, 22], [146, 22], [268, 22], [24, 116], [146, 116], [268, 116]];

// K-795 pictures for the sky (an impulse only)
const SKY = [['weather/sun', 'Sonne'], ['space/moon', 'Mond'], ['christmas/star', 'Stern'], ['weather/cloud', 'Wolke'], ['weather/rainbow', 'Regenbogen']];

// K-796 the kitchen as a lab: a picture recipe (picture, name, unit word)
const INGR = [['svg:becher-mehl', 'Becher Mehl'], ['bakery/egg', 'Eier'], ['kitchen tools/spoon', 'Löffel Zucker'], ['At the Supermarket/butter', 'Stück Butter']];
// what is heavier on the balance (each pair: heavier first, a child knows it from the kitchen)
// (every picture shows ONE thing: the egg is bakery/egg, never the carton of three; the pan is a frying pan, so «Pfanne»)
const HEAVY = [[['At the Supermarket/milk', 'Milchflasche'], ['kitchen tools/spoon', 'Löffel']], [['kitchen tools/pan', 'Pfanne'], ['bakery/egg', 'Ei']], [['fruits/apple', 'Apfel'], ['kitchen tools/spoon', 'Löffel']], [['kitchen tools/bowl', 'Schüssel'], ['bakery/egg', 'Ei']]];

// G1-966 my reading story
const STORY_KINDS = [['classroom/book', 'Bilderbuch'], ['@hoerspiel', 'Hörbuch'], ['around the house/television', 'Film']];

// G1-967 flash words: the word and look-alikes (never the word itself)
const FLASH = { und: ['nud', 'unb', 'umd'], ist: ['its', 'ift', 'iet'], ein: ['eni', 'ien', 'eim'], die: ['dei', 'bie', 'dle'], der: ['dre', 'ber', 'dor'], das: ['dsa', 'bas', 'dos'], mit: ['wit', 'mil', 'tim'], nicht: ['nischt', 'nicth', 'nichl'], im: ['in', 'mi', 'um'] };
// every text holds at least two of the flash words 2-4 times each (never once: the count is a real count), and no flash
// word stands inside a longer word of its text that would be counted with it (no «im» in «Tim»)
const FLASH_TEXTS = [
  ['Ela und Ben spielen im Garten.', 'Der Ball ist rot und groß.', 'Ben wirft den Ball, und Ela fängt ihn.', 'Im Garten ist es schön.'],
  ['Lea backt mit Mama.', 'Der Teig ist süß.', 'Lea rührt mit dem Löffel.', 'Der Kuchen ist im Ofen.', 'Er ist noch nicht fertig.'],
  ['Die Katze ist müde.', 'Sie liegt im Korb und schläft.', 'Der Hund ist wach und bellt.', 'Die Katze bleibt im Korb.'],
  ['Ali hat ein Fahrrad.', 'Das Rad ist blau und neu.', 'Ali fährt mit Papa in den Park.', 'Im Park ist ein See.', 'Das Wasser ist kalt.'],
  ['Das Schaf ist im Stall.', 'Ein Lamm ist bei dem Schaf.', 'Das Lamm trinkt Milch.', 'Es ist nicht groß und hat ein weiches Fell.'],
];
// level 3: longer texts of their own (six or seven sentences), never a text of levels 1 and 2
const FLASH_TEXTS3 = [
  ['Heute ist Sportfest.', 'Die Kinder laufen um die Wette.', 'Mia ist schnell und gewinnt.', 'Der kleine Ben fällt hin, aber er weint nicht.', 'Die Lehrerin hilft ihm und lobt ihn.', 'Am Ende essen alle ein Eis.', 'Das Fest ist toll.'],
  ['Ida geht mit Opa in den Wald.', 'Im Wald ist es still.', 'Opa zeigt auf ein Nest.', 'Im Nest sitzt ein kleiner Vogel.', 'Der Vogel ist noch nicht groß.', 'Ida flüstert: „Psst, nicht so laut!“', 'Dann gehen sie mit leisen Schritten nach Hause.'],
  ['Am Morgen packt Lukas seine Schultasche.', 'Das Heft und das Buch kommen in die Tasche.', 'Die Brotdose ist auch dabei.', 'Mama ruft: „Hast du die Turnschuhe?“', 'Lukas sucht unter dem Bett.', 'Da sind sie!', 'Nun ist alles fertig.'],
  ['Im Sommer fährt die Familie an das Meer.', 'Das Wasser ist warm und blau.', 'Lena baut eine Burg aus Sand.', 'Ihr Bruder schwimmt mit Papa.', 'Die Sonne scheint, und der Himmel ist blau.', 'Am Abend essen alle Fisch.', 'Das war ein schöner Tag.'],
];

// lacs: read, cover, write, compare (G1-968, G2-921, G3-436): words with wrong spellings (never another real word) and
// gap sentences with one right word (the wrong ones do not fit the sentence)
const LACS = {
  G1: {
    words: { und: ['unt', 'udn'], ist: ['isd', 'izt'], nicht: ['nich', 'nicth'], mit: ['mitt', 'mid'], der: ['dea', 'dr'], die: ['di', 'dii'], das: ['dahs', 'tas'], ein: ['eihn', 'ain'] },
    gaps: [['Der Hund ___ groß.', 'ist', ['und', 'nicht']], ['Ich spiele ___ Tim.', 'mit', ['ist', 'eine']], ['Mama ___ Papa lachen.', 'und', ['ist', 'nicht']], ['Das ist ___ Ball.', 'ein', ['und', 'eine']],
      ['Der Fisch kann ___ fliegen.', 'nicht', ['und', 'ein']], ['___ Katze schläft.', 'Die', ['Der', 'Das']], ['___ Hund bellt.', 'Der', ['Die', 'Das']], ['___ Auto ist rot.', 'Das', ['Der', 'Die']]],
    // level 3: longer sentences of their own (level 2 draws only from gaps)
    gaps3: [['Der kleine Hund ___ heute sehr müde.', 'ist', ['und', 'nicht']], ['Ich gehe am Nachmittag ___ Papa in den Park.', 'mit', ['ist', 'nicht']], ['Die Katze ist ___ im Haus, sie ist im Garten.', 'nicht', ['und', 'kommen']],
      ['Lea hat einen Ball ___ eine Puppe.', 'und', ['ist', 'immer']], ['Auf dem Tisch liegt ___ rotes Heft.', 'ein', ['und', 'nicht']], ['___ Sonne scheint heute ganz warm.', 'Die', ['Der', 'Einen']]],
  },
  G2: {
    words: { sind: ['sint', 'sindt'], sie: ['si', 'sii'], auch: ['auh', 'aug'], hat: ['hatt', 'had'], wir: ['wier', 'wia'], war: ['wa', 'warr'], viel: ['vil', 'vihl'], sehr: ['ser', 'seer'], kommt: ['komt', 'kommd'], nicht: ['nich', 'nichd'] },
    gaps: [['Die Kinder ___ im Garten.', 'sind', ['ist', 'hat']], ['Lena ___ einen Hund.', 'hat', ['sind', 'wir']], ['Gestern ___ es kalt.', 'war', ['sind', 'hat']], ['Mia ___ heute zu Besuch.', 'kommt', ['sind', 'wir']],
      ['___ spielen Fußball.', 'Wir', ['Hat', 'Ist']], ['Das Eis ist ___ kalt.', 'sehr', ['sind', 'hat']], ['Opa ist krank. ___ liegt im Bett.', 'Er', ['Wir', 'Sind']], ['Tom und Ela lachen. ___ haben Spaß.', 'Sie', ['Er', 'Hat']]],
    gaps3: [['Am Nachmittag ___ die Kinder im Schwimmbad.', 'sind', ['hat', 'kommt']], ['Gestern ___ es sehr kalt, darum blieben wir drinnen.', 'war', ['sind', 'hat']], ['Lena ___ einen kleinen braunen Hund.', 'hat', ['sind', 'wir']],
      ['Heute Nachmittag ___ Oma mit dem Zug zu Besuch.', 'kommt', ['sind', 'kommen']], ['Der Kuchen schmeckt ___ lecker, ich nehme noch ein Stück.', 'sehr', ['sind', 'haben']], ['Tom und Ela spielen im Garten, und ___ lachen dabei laut.', 'sie', ['er', 'hat']]],
  },
  G3: {
    words: { nämlich: ['nemlich', 'nähmlich'], vielleicht: ['vieleicht', 'fielleicht'], plötzlich: ['plözlich', 'plötzlig'], immer: ['imer', 'ihmer'], dann: ['dan', 'dahn'], weil: ['weihl', 'wail'], wenn: ['wänn', 'wenne'], denn: ['dänn', 'dehn'] },
    gaps: [['Ich gehe nach Hause, ___ es regnet.', 'weil', ['dann', 'nämlich']], ['Erst essen wir, ___ spielen wir.', 'dann', ['weil', 'nämlich']], ['Ich komme mit, ___ du mich abholst.', 'wenn', ['dann', 'nämlich']],
      ['Ich bin müde, ___ ich habe schlecht geschlafen.', 'denn', ['wenn', 'deshalb']], ['___ ging das Licht aus.', 'Plötzlich', ['Weil', 'Wenn']], ['Wir bleiben drinnen, ___ es draußen stürmt.', 'weil', ['dann', 'denn']],
      ['Ich übe heute. Wir schreiben ___ morgen ein Diktat.', 'nämlich', ['weil', 'wenn']], ['Wenn es dunkel wird, ___ gehen die Lampen an.', 'dann', ['denn', 'weil']]],
    gaps3: [['Wir nehmen einen Schirm mit, ___ der Himmel ist ganz grau.', 'denn', ['wenn', 'obwohl']], ['Ich ziehe mir eine Jacke an, ___ es draußen sehr kalt ist.', 'weil', ['denn', 'obwohl']], ['Zuerst machen wir die Hausaufgaben, ___ gehen wir auf den Spielplatz.', 'dann', ['weil', 'obwohl']],
      ['___ es morgen regnet, bleiben wir zu Hause.', 'Wenn', ['Denn', 'Damit']], ['Mein Bruder ist ___ pünktlich, er kommt nie zu spät.', 'immer', ['weil', 'nachdem']], ['Wir gingen durch den dunklen Wald. ___ knackte hinter uns ein Ast.', 'Plötzlich', ['Weil', 'Wenn']]],
  },
};

// G1-969 feelings: situations with one feeling and an opposite one
const FEEL_WORDS = ['froh', 'traurig', 'wütend', 'ängstlich'];
const FEEL_KEY = { froh: 'froh', traurig: 'traurig', wütend: 'wuetend', ängstlich: 'aengstlich' };
const FEEL_SIT = [
  ['Lea bekommt zum Geburtstag ein Fahrrad.', 'froh', 'traurig'], ['Ben hat sein Kuscheltier verloren.', 'traurig', 'froh'],
  ['Ein großer Hund bellt laut und rennt auf Emma zu.', 'ängstlich', 'froh'], ['Jonas hat lange an einem Turm gebaut. Jemand tritt ihn absichtlich um.', 'wütend', 'froh'],
  ['Mila darf mit Opa in den Zirkus. Sie klatscht laut.', 'froh', 'ängstlich'], ['Paul ist im Dunkeln allein und hört ein Knarren.', 'ängstlich', 'froh'],
  ['Idas Opa ist weit weggezogen. Ida vermisst ihn sehr.', 'traurig', 'froh'], ['Jemand drängelt sich vor Ali und lacht ihn aus.', 'wütend', 'froh'],
  ['Die ganze Klasse singt für Nele ein Geburtstagslied.', 'froh', 'wütend'], ['Max hat Fieber und darf nicht mit zum Ausflug.', 'traurig', 'froh'],
  ['Oma kommt zu Besuch und bringt einen Kuchen mit.', 'froh', 'wütend'], ['Elif findet ihren verlorenen Schal wieder.', 'froh', 'traurig'],
  ['Finn kann endlich ohne Hilfe schwimmen. Er strahlt.', 'froh', 'ängstlich'], ['Die Sonne scheint, und Lotta darf in den Garten.', 'froh', 'ängstlich'],
];
// level 3: four feelings to choose from, so each situation shows its feeling in what the child does (one answer of four)
const FEEL_SIT4 = [
  ['Finn kann endlich ohne Hilfe schwimmen. Er strahlt und lacht.', 'froh'], ['Mila darf mit Opa in den Zirkus. Sie hüpft vor Freude.', 'froh'], ['Oma kommt zu Besuch. Elif lacht und klatscht in die Hände.', 'froh'],
  ['Ben hat sein Kuscheltier verloren. Er weint leise.', 'traurig'], ['Idas Opa ist weit weggezogen. Ida vermisst ihn und weint.', 'traurig'], ['Max hat Fieber und darf nicht mit zum Ausflug. Er lässt den Kopf hängen.', 'traurig'],
  ['Jemand tritt Jonas’ Turm absichtlich um. Jonas stampft mit dem Fuß.', 'wütend'], ['Jemand drängelt sich vor Ali und lacht ihn aus. Ali ballt die Fäuste.', 'wütend'],
  ['Ein großer Hund bellt laut und rennt auf Emma zu. Emma zittert.', 'ängstlich'], ['Ein Gewitter donnert laut. Lena hält sich die Ohren zu und zittert.', 'ängstlich'], ['Paul ist im Dunkeln allein und hört ein Knarren. Er zieht die Decke über den Kopf.', 'ängstlich'],
];

// G1-970 writing tells something: signs and notes (kind, lines, question the teacher reads, answer)
const SIGNS = [
  ['hanger', ['Geöffnet'], 'Darfst du jetzt in den Laden hineingehen?', true], ['hanger', ['Geschlossen'], 'Kannst du jetzt in dem Laden einkaufen?', false],
  ['board', ['Bitte klingeln'], 'Sollst du klingeln, bevor du hineingehst?', true], ['board', ['Vorsicht,', 'bissiger Hund!'], 'Sollst du einfach in den Garten laufen?', false],
  ['note', ['Einkaufszettel', 'Milch', 'Eier', 'Brot'], 'Sollst du Milch kaufen?', true], ['board', ['Bitte nicht', 'füttern!'], 'Darfst du den Tieren Brot geben?', false],
  ['note', ['Bin gleich zurück!', 'Mama'], 'Kommt Mama bald wieder?', true], ['invite', ['Einladung', 'zu meinem Geburtstag!', 'Deine Ella'], 'Wirst du zu einem Fest eingeladen?', true],
  ['board', ['Rasen bitte', 'nicht betreten'], 'Darfst du auf dem Rasen spielen?', false], ['board', ['Frisch', 'gestrichen!'], 'Darfst du dich gleich auf die Bank setzen?', false],
  ['board', ['Ausgang'], 'Kommst du durch diese Tür nach draußen?', true], ['note', ['Bitte leise!', 'Das Baby schläft.'], 'Darfst du jetzt laut Musik machen?', false],
];

module.exports = { MEDIA, BIGQ, BIGQ_CARDS, SONGS, ASK, ASK_WHO, TOPS, PLAN_SPOTS, SKY, INGR, HEAVY, STORY_KINDS, FLASH, FLASH_TEXTS, FLASH_TEXTS3, LACS, FEEL_WORDS, FEEL_KEY, FEEL_SIT, FEEL_SIT4, SIGNS };
