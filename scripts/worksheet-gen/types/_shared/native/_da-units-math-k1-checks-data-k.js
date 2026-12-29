/** Cards of the observations in matematisk opmærksomhed, børnehaveklassen (da-units-math-k1, 2026-12-29). The adult reads the question, the child
 *  circles. In every list the first half belongs to form A, the second half to form B; the first answer of a card is the right one, its place is set
 *  by the engine. Written figures come first in the observation of the unit »Tallene fra 0 til 10« (after New Year); before it amounts are drawn. */
'use strict';
const F = require('./_da-units-math-k1-checks-figs.js');
/** numbers to choose from */
const N = (q, fig, right, ...w) => ({ q, fig, o: [right, ...w].map((x) => ({ t: String(x), c: String(x) })) });
/** amounts to choose from: frames of ten with so many dots (no written figure) */
const A = (q, fig, right, ...w) => ({ q, fig, o: [right, ...w].map((n) => ({ h: () => F.ten(n, 14), c: n === 1 ? '1 prik' : n + ' prikker' })) });
/** drawings to choose from: [drawing, name] */
const C = (q, fig, ...l) => ({ q, fig, o: l.map(([h, c]) => ({ h, c })) });
const L = (q, ...l) => ({ q, col: 1, o: l.map(([h, c]) => ({ h, c })) });
const pic = (p, c, px = 52) => [() => F.P(p, px), c];
const pl = (th, p, how, c) => [() => F.place(th, p, how), c];
const B = 'poyta', S = 'tuoli', K = 'laatikko', PAA = 'paalla', ALLA = 'alla', VED = 'vieressa', I = 'sisalla';
const seq = (s, a, b) => [...s].map((x) => (x === 'a' ? a : b));
const G = (p, l, px = 34, per = 5) => () => F.many(p, l, px, per);
const bal = (k, a, b) => [() => F.mix(a, b), `${a} og ${b}`];
const cr = (...l) => [() => F.money(l, 71, 1.15), l.map((x) => x + ' kr.').join(' og ')];

const UNIT = {
  'hvor-er-den': { 'K-064': [
    C('På hvilket billede ligger bolden under bordet?', null, pl(B, 'toys/ball', ALLA, 'under bordet'), pl(B, 'toys/ball', VED, 'ved siden af bordet'), pl(B, 'toys/ball', PAA, 'på bordet')),
    C('På hvilket billede er katten på stolen?', null, pl(S, 'animals/cat', PAA, 'på stolen'), pl(S, 'animals/cat', ALLA, 'under stolen'), pl(S, 'animals/cat', VED, 'ved siden af stolen')),
    C('På hvilket billede er bamsen ved siden af bordet?', null, pl(B, 'toys/teddy_bear', VED, 'ved siden af bordet'), pl(B, 'toys/teddy_bear', PAA, 'på bordet'), pl(B, 'toys/teddy_bear', ALLA, 'under bordet')),
    C('På hvilket billede er hunden under stolen?', null, pl(S, 'animals/dog', ALLA, 'under stolen'), pl(S, 'animals/dog', PAA, 'på stolen'), pl(S, 'animals/dog', VED, 'ved siden af stolen'))],
  'K-032': [
    C('Hvilken bold er størst?', null, [() => F.P('toys/ball', 60), 'den største'], [() => F.P('toys/ball', 24), 'den mindste'], [() => F.P('toys/ball', 40), 'den mellemste']),
    C('Hvilken fisk er mindst?', null, [() => F.P('animals/fish', 28), 'den mindste'], [() => F.P('animals/fish', 62), 'den største'], [() => F.P('animals/fish', 44), 'den mellemste']),
    C('Hvilken bil er størst?', null, [() => F.P('toys/car', 62), 'den største'], [() => F.P('toys/car', 28), 'den mindste'], [() => F.P('toys/car', 44), 'den mellemste']),
    C('Hvilket æble er mindst?', null, [() => F.P('fruits/apple', 26), 'det mindste'], [() => F.P('fruits/apple', 60), 'det største'], [() => F.P('fruits/apple', 42), 'det mellemste'])],
  'K-037': [
    L('Hvilken blyant er længst?', [() => F.long('kyna', 172), 'den længste'], [() => F.long('kyna', 78), 'den korteste'], [() => F.long('kyna', 120), 'den mellemste']),
    L('Hvilket halstørklæde er kortest?', [() => F.long('huivi', 84), 'det korteste'], [() => F.long('huivi', 180), 'det længste'], [() => F.long('huivi', 128), 'det mellemste']),
    L('Hvilken regnorm er længst?', [() => F.long('mato', 176), 'den længste'], [() => F.long('mato', 90), 'den korteste'], [() => F.long('mato', 134), 'den mellemste']),
    L('Hvilket bånd er kortest?', [() => F.long('nauha', 80), 'det korteste'], [() => F.long('nauha', 170), 'det længste'], [() => F.long('nauha', 124), 'det mellemste'])] },
  'antal-0-10': { 'K-002': [
    A('Tæl papegøjerne. Hvor er der lige så mange prikker?', () => F.loose('birds/parrot', 6), 6, 5, 7),
    A('Tæl æblerne. Hvor er der lige så mange prikker?', () => F.loose('fruits/apple', 9, 32, 190), 9, 8, 7),
    A('Tæl fiskene. Hvor er der lige så mange prikker?', () => F.loose('animals/fish', 8, 34, 184), 8, 7, 9),
    A('Tæl tulipanerne. Hvor er der lige så mange prikker?', () => F.loose('flowers/tulip', 7), 7, 6, 8)],
  'K-018': [
    C('Se hurtigt på dem alle. Hvor er der fem prikker?', null, [() => F.die(5), '5 prikker'], [() => F.die(4), '4 prikker'], [() => F.die(6), '6 prikker']),
    C('Se hurtigt på dem alle. Hvor er der fire prikker?', null, [() => F.dots(4), '4 prikker'], [() => F.dots(5), '5 prikker'], [() => F.dots(3), '3 prikker']),
    C('Se hurtigt på dem alle. Hvor er der seks prikker?', null, [() => F.die(6), '6 prikker'], [() => F.die(5), '5 prikker'], [() => F.die(4), '4 prikker']),
    C('Se hurtigt på dem alle. Hvor er der tre prikker?', null, [() => F.dots(3), '3 prikker'], [() => F.dots(4), '4 prikker'], [() => F.dots(5), '5 prikker'])],
  'K-129': [
    C('I hvilken kurv er der nul æbler?', null, [() => F.inThing('kori', 'fruits/apple', 0), 'en tom kurv'], [() => F.inThing('kori', 'fruits/apple', 3), '3 æbler'], [() => F.inThing('kori', 'fruits/apple', 1), '1 æble']),
    C('På hvilken tallerken er der ingen småkager?', null, [() => F.inThing('lautanen', 'bakery/cookie', 0), 'en tom tallerken'], [() => F.inThing('lautanen', 'bakery/cookie', 1), '1 småkage'], [() => F.inThing('lautanen', 'bakery/cookie', 2), '2 småkager']),
    C('I hvilken kasse er der nul bolde?', null, [() => F.inThing('laatikko', 'toys/ball', 0), 'en tom kasse'], [() => F.inThing('laatikko', 'toys/ball', 2), '2 bolde'], [() => F.inThing('laatikko', 'toys/ball', 1), '1 bold']),
    C('I hvilket glas er der ingen jordbær?', null, [() => F.glass('fruits/strawberry', 0), 'et tomt glas'], [() => F.glass('fruits/strawberry', 3), '3 jordbær'], [() => F.glass('fruits/strawberry', 1), '1 jordbær'])] },
  'flere-faerre': { 'K-008': [
    C('Hvor er der flest tulipaner?', null, [() => F.many('flowers/tulip', 7, 22, 4, 2), '7 tulipaner'], [() => F.loose('flowers/tulip', 5, 26, 116, 84), '5 tulipaner']),
    C('Hvor er der færrest æbler?', null, [() => F.loose('fruits/apple', 4, 34, 118, 84), '4 æbler'], [() => F.many('fruits/apple', 6, 20, 3, 3), '6 æbler']),
    C('Hvor er der flest bolde?', null, [() => F.many('toys/ball', 8, 21, 4, 2), '8 bolde'], [() => F.loose('toys/ball', 6, 28, 118, 84), '6 bolde']),
    C('Hvor er der færrest fisk?', null, [() => F.loose('animals/fish', 5, 32, 118, 84), '5 fisk'], [() => F.many('animals/fish', 7, 22, 4, 2), '7 fisk'])],
  'K-010': [
    C('Hvor er der lige så mange tallerkener som krus?', () => F.row(Array(5).fill('kitchen tools/mug'), 32), ...[5, 4, 6].map((n) => [() => F.many('kitchen tools/plate', n, 22, 3, 3), n + ' tallerkener'])),
    C('Hvor er der lige så mange gulerødder som kaniner?', () => F.row(Array(4).fill('animals/rabbit'), 34), ...[4, 5, 3].map((n) => [() => F.many('vegetables/carrot', n, 22, 3, 3), n + ' gulerødder'])),
    C('Hvor er der lige så mange æbler som heste?', () => F.row(Array(4).fill('farm animals/horse'), 36), ...[4, 3, 5].map((n) => [() => F.many('fruits/apple', n, 22, 3, 3), n + ' æbler'])),
    C('Hvor er der lige så mange bolde som hunde?', () => F.row(Array(5).fill('animals/dog'), 32), ...[5, 4, 6].map((n) => [() => F.many('toys/ball', n, 22, 3, 3), n + ' bolde']))],
  'K-443': [
    A('Der er fem ænder. Så kommer der en mere. Hvor mange er der nu?', G('animals/duck', 5), 6, 5, 4),
    A('Der er otte småkager. En bliver spist. Hvor mange er der nu?', G('bakery/cookie', 8, 30, 4), 7, 8, 9),
    A('Der er seks biler. Så kommer der en mere. Hvor mange er der nu?', G('toys/car', 6, 32, 3), 7, 6, 5),
    A('Der er ni balloner. En springer. Hvor mange er der nu?', G('toys/balloon', 9, 28), 8, 9, 10)] },
  'former-byggeri': { 'K-368': [
    C('Hvilken af dem er en trekant?', null, [() => F.shape('kolmio'), 'en trekant'], [() => F.shape('nelio2'), 'et kvadrat'], [() => F.shape('viisi'), 'en femkant']),
    C('Hvilken af dem er et kvadrat?', null, [() => F.shape('nelio3'), 'et kvadrat'], [() => F.shape('suorakulmio'), 'en lang firkant'], [() => F.shape('kolmio2'), 'en trekant']),
    C('Hvilken af dem er en cirkel?', null, [() => F.shape('ympyra'), 'en cirkel'], [() => F.shape('soikio'), 'en oval'], [() => F.shape('viisi'), 'en femkant']),
    C('Hvilken af dem er en firkant?', null, [() => F.shape('suorakulmio2'), 'en firkant'], [() => F.shape('soikio'), 'en oval'], [() => F.shape('kolmio2'), 'en trekant'])],
  'K-075': [
    A('Følg kanten med fingeren. Hvor mange sider har formen?', () => F.shape('kolmio', 78), 3, 4, 5),
    A('Kør fingeren hele vejen rundt om huset. Hvor mange sider har det?', () => F.shape('talo', 78), 5, 4, 6),
    A('Følg hele kanten med fingeren. Hvor mange sider har denne form?', () => F.shape('nelio3', 78), 4, 5, 3),
    A('Kør fingeren hele vejen rundt om formen. Hvor mange sider har den?', () => F.shape('kuusi', 78), 6, 5, 7)],
  'K-644': [
    C('Hvilken ting har samme form som figuren?', () => F.solid('cylinder'), pic('At the Supermarket/can', 'en dåse'), pic('toys/ball', 'en bold'), pic('toys/dice', 'en terning')),
    C('Se på figuren. Hvilken ting har den samme form?', () => F.solid('cube'), pic('toys/dice', 'en terning'), pic('accessories/party_hat', 'en festhat'), pic('fruits/orange', 'en appelsin')),
    C('Hvilken ting ligner figuren?', () => F.solid('cone'), pic('accessories/party_hat', 'en festhat'), pic('At the Supermarket/can', 'en dåse'), pic('toys/dice', 'en terning')),
    C('Se på figuren. Hvilken ting ligner den?', () => F.solid('sphere'), pic('fruits/orange', 'en appelsin'), pic('toys/dice', 'en terning'), pic('At the Supermarket/can', 'en dåse'))] },
  'moenstre': { 'K-046': [
    C('Se på rækken med frugt. Hvad kommer nu?', () => F.row(seq('abababa', 'fruits/apple', 'fruits/banana').concat([null]), 28), pic('fruits/banana', 'en banan', 42), pic('fruits/apple', 'et æble', 42), pic('fruits/pear', 'en pære', 42)),
    C('Se på rækken med dyr. Hvem kommer nu?', () => F.row(seq('abbabb', 'animals/cat', 'animals/dog').concat([null]), 30), pic('animals/cat', 'en kat', 42), pic('animals/dog', 'en hund', 42), pic('animals/rabbit', 'en kanin', 42)),
    C('Se, hvad der kører forbi. Hvad kommer nu?', () => F.row(seq('abababa', 'vehicles/bus', 'vehicles/bicycle').concat([null]), 28), pic('vehicles/bicycle', 'en cykel', 42), pic('vehicles/bus', 'en bus', 42), pic('vehicles/train', 'et tog', 42)),
    C('Se på rækken med legetøj. Hvad kommer nu?', () => F.row(seq('aabaab', 'toys/ball', 'toys/teddy_bear').concat([null]), 30), pic('toys/ball', 'en bold', 42), pic('toys/teddy_bear', 'en bamse', 42), pic('toys/doll', 'en dukke', 42))],
  'K-048': [
    C('Se på rækken med blomster. Hvad mangler?', () => F.row(['flowers/tulip', 'flowers/sunflower', 'flowers/tulip', null, 'flowers/tulip', 'flowers/sunflower'], 32), pic('flowers/sunflower', 'en solsikke', 42), pic('flowers/tulip', 'en tulipan', 42), pic('flowers/rose', 'en rose', 42)),
    C('Se på dyrene i rækken. Hvem mangler?', () => F.row(['animals/duck', 'animals/duck', 'animals/pig', 'animals/duck', null, 'animals/pig'], 32), pic('animals/duck', 'en and', 42), pic('animals/pig', 'en gris', 42), pic('animals/sheep', 'et får', 42)),
    C('Se på rækken med grøntsager. Hvad mangler?', () => F.row(['vegetables/carrot', 'vegetables/tomato', null, 'vegetables/tomato', 'vegetables/carrot', 'vegetables/tomato'], 32), pic('vegetables/carrot', 'en gulerod', 42), pic('vegetables/tomato', 'en tomat', 42), pic('vegetables/onion', 'et løg', 42)),
    C('Se på rækken med tøj. Hvad mangler?', () => F.row(['clothing/hat', 'clothing/mitten', 'clothing/mitten', 'clothing/hat', null, 'clothing/mitten'], 32), pic('clothing/mitten', 'en vante', 42), pic('clothing/hat', 'en hat', 42), pic('clothing/shirt', 'en trøje', 42))],
  'K-050': [
    C('Se, hvordan boldene skifter. Hvilken bold kommer nu?', () => F.row([1, 0, 1, 0, 1].map((b) => ({ html: F.P('toys/ball', b ? 38 : 20) })).concat([null]), 36), [() => F.P('toys/ball', 20), 'en lille bold'], [() => F.P('toys/ball', 38), 'en stor bold']),
    C('Se på pilene. Hvilken pil kommer nu?', () => F.row(['ylos', 'oikealle', 'ylos', 'oikealle', 'ylos'].map((d) => ({ html: F.arrow(d) })).concat([null]), 34), [() => F.arrow('oikealle', 40), 'en pil til højre'], [() => F.arrow('ylos', 40), 'en pil op'], [() => F.arrow('vasemmalle', 40), 'en pil til venstre']),
    C('Se, hvordan fiskene skifter. Hvilken fisk kommer nu?', () => F.row([1, 0, 0, 1, 0, 0].map((b) => ({ html: F.P('animals/fish', b ? 38 : 20) })).concat([null]), 36), [() => F.P('animals/fish', 38), 'en stor fisk'], [() => F.P('animals/fish', 20), 'en lille fisk']),
    C('Pilene skifter. Hvilken pil er den næste?', () => F.row(['alas', 'vasemmalle', 'alas', 'vasemmalle', 'alas'].map((d) => ({ html: F.arrow(d) })).concat([null]), 34), [() => F.arrow('vasemmalle', 40), 'en pil til venstre'], [() => F.arrow('alas', 40), 'en pil ned'], [() => F.arrow('oikealle', 40), 'en pil til højre'])] },
  'tallene-skrives': { 'K-019': [
    N('Rækken begynder med to. Hvilket tal mangler?', () => F.numRow([2, 3, null, 5, 6]), 4, 7, 1), N('Rækken begynder med seks. Hvilket tal mangler?', () => F.numRow([6, 7, 8, null, 10]), 9, 5, 4),
    N('Rækken begynder med tre. Hvilket tal mangler?', () => F.numRow([3, 4, 5, null, 7]), 6, 8, 2), N('Rækken begynder med fem. Hvilket tal mangler?', () => F.numRow([5, 6, null, 8, 9]), 7, 4, 10)],
  'K-021': [
    N('Hvilket tal kommer lige efter fem?', null, 6, 4, 7), N('Hvilket tal kommer lige før otte?', null, 7, 9, 6),
    N('Hvilket tal kommer lige efter syv?', null, 8, 6, 9), N('Hvilket tal kommer lige før seks?', null, 5, 7, 4)],
  'K-030': [
    C('Køen begynder ved huset. Hvem er den tredje i køen?', () => F.queue(['animals/cat', 'animals/pig', 'animals/dog', 'animals/sheep', 'animals/duck']), pic('animals/dog', 'hunden', 42), pic('animals/cat', 'katten', 42), pic('animals/sheep', 'fåret', 42)),
    C('Køen begynder ved huset. Hvem er den fjerde i køen?', () => F.queue(['animals/rabbit', 'farm animals/horse', 'farm animals/chicken', 'animals/fox', 'animals/pig']), pic('animals/fox', 'ræven', 42), pic('farm animals/horse', 'hesten', 42), pic('farm animals/chicken', 'hønen', 42)),
    C('Køen begynder ved huset. Hvem er den anden i køen?', () => F.queue(['animals/duck', 'animals/rabbit', 'animals/cat', 'animals/dog', 'animals/sheep']), pic('animals/rabbit', 'kaninen', 42), pic('animals/dog', 'hunden', 42), pic('animals/duck', 'anden', 42)),
    C('Køen begynder ved huset. Hvem er den femte i køen?', () => F.queue(['animals/pig', 'animals/fox', 'animals/dog', 'farm animals/chicken', 'farm animals/horse']), pic('farm animals/horse', 'hesten', 42), pic('farm animals/chicken', 'hønen', 42), pic('animals/pig', 'grisen', 42))] },
  'talvenner-gemmeleg': { 'K-635': [
    N('Der er fem bolde i alt. To kan du se. Hvor mange er i kassen?', () => F.closed(5, 'toys/ball', 2), 3, 2, 5), N('Der er syv biler i alt. Fem kan du se. Hvor mange er i kassen?', () => F.closed(7, 'toys/car', 5), 2, 5, 7),
    N('Der er seks æbler i alt. Fire kan du se. Hvor mange er i kassen?', () => F.closed(6, 'fruits/apple', 4), 2, 4, 6), N('Der er fem bamser i alt. En kan du se. Hvor mange er i kassen?', () => F.closed(5, 'toys/teddy_bear', 1), 4, 5, 1)],
  'K-457': [
    N('Syv felter er fyldt. Hvor mange mangler der, før der er ti?', () => F.ten(7), 3, 7, 2), N('Ni felter er fyldt. Hvor mange mangler der, før der er ti?', () => F.ten(9), 1, 9, 2),
    N('Seks felter er fyldt. Hvor mange mangler der, før der er ti?', () => F.ten(6), 4, 6, 5), N('Otte felter er fyldt. Hvor mange mangler der, før der er ti?', () => F.ten(8), 2, 8, 3)],
  'K-454': [
    C('Hvor er der seks kugler i alt?', null, bal(0, 4, 2), bal(0, 3, 2), bal(0, 4, 3)), C('Hvor er der syv kugler i alt?', null, bal(0, 5, 2), bal(0, 5, 3), bal(0, 4, 2)),
    C('Hvor er der fem kugler i alt?', null, bal(0, 4, 1), bal(0, 4, 2), bal(0, 3, 1)), C('Hvor er der otte kugler i alt?', null, bal(0, 5, 3), bal(0, 6, 1), bal(0, 6, 3))] },
  'laeg-til-tag-vaek': { 'K-028': [
    ['fruits/apple', 'æbler', 3, 4, 2, 2, 8, 4], ['classroom/book', 'bøger', 6, 2, 3, 1, 9, 6], ['flowers/tulip', 'tulipaner', 4, 2, 2, 1, 7, 4], ['toys/car', 'biler', 5, 4, 3, 2, 8, 5]].map(([p, w, a, b, x, y, w1, w2]) => N(`Hvor mange ${w} er der i alt?`, () => F.flex([F.frame(F.many(p, a, 28, x)), F.frame(F.many(p, b, 28, y))], 12), a + b, w1, w2)),
  'K-451': [
    N('Der sad seks papegøjer på en gren. To fløj væk. Hvor mange er der tilbage?', () => F.crossed('birds/parrot', 6, 2), 4, 2, 6), N('Der lå otte småkager på et fad. Tre blev spist. Hvor mange er der tilbage?', () => F.crossed('bakery/cookie', 8, 3), 5, 8, 3),
    N('Der lå syv bolde i gården. To blev båret ind. Hvor mange er der tilbage?', () => F.crossed('toys/ball', 7, 2), 5, 2, 7), N('Der lå ni æbler i en kurv. Tre blev spist. Hvor mange er der tilbage?', () => F.crossed('fruits/apple', 9, 3), 6, 3, 9)],
  'K-087': [
    ['pizza', 'Hvilken pizza er delt i to halve?'], ['leipa', 'Hvilket brød er delt i to halve?'], ['kakku', 'Hvilken kage er delt i to halve?'], ['voileipa', 'Hvilken sandwich er delt i to halve?']].map(([k, q]) => C(q, null, [() => F.cut(k, 'puolet'), 'to halve'], [() => F.cut(k, 'vino'), 'to stykker, et stort og et lille'], [() => F.cut(k, 'kolme'), 'tre stykker'])) },
  'tallene-11-20': { 'K-640': [
    N('Hvor mange tulipaner er der?', () => F.many('flowers/tulip', 13, 27), 13, 14, 12), N('Hvor mange fisk er der?', () => F.many('animals/fish', 17, 27), 17, 16, 7),
    N('Hvor mange æbler er der?', () => F.many('fruits/apple', 16, 27), 16, 15, 6), N('Hvor mange biler er der?', () => F.many('toys/car', 14, 27), 14, 4, 13)],
  'K-627': [
    ['tretten', 13, 15, 10], ['elleve', 11, 10, 12], ['fjorten', 14, 16, 10], ['tolv', 12, 13, 10]].map(([w, ...l]) => C(`Hvor er der ${w} kugler?`, null, ...l.map((n) => [() => F.twoTens(n), n + ' kugler']))),
  'K-444': [
    N('Der er seks bolde i kassen. Tæl videre. Hvor mange er der i alt?', () => F.lid(6, 'toys/ball', 2), 8, 7, 2), N('Der er ni biler i kassen. Tæl videre. Hvor mange er der i alt?', () => F.lid(9, 'toys/car', 3), 12, 11, 3),
    N('Der er syv æbler i kassen. Tæl videre. Hvor mange er der i alt?', () => F.lid(7, 'fruits/apple', 2), 9, 8, 2), N('Der er otte bamser i kassen. Tæl videre. Hvor mange er der i alt?', () => F.lid(8, 'toys/teddy_bear', 3), 11, 10, 3)] },
  'maal': { 'K-956': [
    L('Hvor er blyanten målt rigtigt med klodser?', [() => F.measured('kyna', 'oikein'), 'klodserne ligger tæt fra ende til ende'], [() => F.measured('kyna', 'raot'), 'der er huller mellem klodserne'], [() => F.measured('kyna', 'alku'), 'klodserne begynder for sent']),
    N('Hvor mange klodser langt er halstørklædet?', () => F.frame(F.ruler('huivi', 7)), 7, 6, 8),
    L('Hvor er båndet målt rigtigt med klodser?', [() => F.measured('nauha', 'oikein'), 'klodserne ligger tæt fra ende til ende'], [() => F.measured('nauha', 'alku'), 'klodserne begynder for sent'], [() => F.measured('nauha', 'raot'), 'der er huller mellem klodserne']),
    N('Hvor mange klodser lang er pinden?', () => F.frame(F.ruler('keppi', 8)), 8, 9, 7)],
  'K-135': [
    C('Se på vægten. Hvad vejer mest, æblet eller kruset?', () => F.scale('fruits/apple', 'kitchen tools/mug', false), pic('kitchen tools/mug', 'kruset', 44), pic('fruits/apple', 'æblet', 44)),
    C('Se på vægten. Hvad er lettest, bogen eller bolden?', () => F.scale('classroom/book', 'toys/ball', true), pic('toys/ball', 'bolden', 44), pic('classroom/book', 'bogen', 44)),
    C('Se på vægten. Hvad vejer mest, skoen eller pæren?', () => F.scale('clothing/shoe', 'fruits/pear', true), pic('clothing/shoe', 'skoen', 44), pic('fruits/pear', 'pæren', 44)),
    C('Se på vægten. Hvad er lettest, ballonen eller kartoflen?', () => F.scale('toys/balloon', 'vegetables/potato', false), pic('toys/balloon', 'ballonen', 44), pic('vegetables/potato', 'kartoflen', 44))],
  'K-885': [
    ['Hvor er der plads til mest vand?', ['sanko', 7, 'en spand'], ['pullo', 4, 'en flaske'], ['lasi', 2, 'et glas']], ['Hvor er der plads til mindst vand?', ['maljakko', 3, 'en vase'], ['vati', 6, 'et fad'], ['kannu', 5, 'en kande']],
    ['Tæl krusene. Hvor er der plads til mest?', ['vati', 8, 'et fad'], ['pullo', 5, 'en flaske'], ['kannu', 6, 'en kande']], ['Tæl krusene. Hvor er der plads til mindst?', ['maljakko', 4, 'en vase'], ['sanko', 7, 'en spand'], ['kannu', 5, 'en kande']]].map(([q, ...l]) => C(/^Tæl/.test(q) ? q : 'Tæl krusene under tingene. ' + q, null, ...l.map(([k, n, w]) => [() => F.vessel(k, n), `${w}, ${n} krus`]))) },
  'dag-uge-data': { 'K-886': [
    ['Solen står op. Ada vågner og spiser havregrød. Er det morgen, dag eller nat?', 'morning'], ['Månen skinner. Alle i huset sover. Er det morgen, dag eller nat?', 'night'], ['Solen står højt på himlen. Børnene leger i skolegården. Er det morgen, dag eller nat?', 'afternoon'], ['Ude er det helt mørkt. Uglen flyver, og Karl drømmer. Er det morgen, dag eller nat?', 'night']]
    .map(([q, r]) => C(q, null, ...[r, ...['morning', 'afternoon', 'night'].filter((x) => x !== r)].map((k) => [() => F.sky(k), { morning: 'morgen', afternoon: 'dag', night: 'nat' }[k]]))),
  'K-015': [
    ['Hvor mange papegøjer blev der talt? Læs stregerne.', 'birds/parrot', 7, 6, 8], ['Hvor mange cykler kørte forbi? Læs stregerne.', 'vehicles/bicycle', 9, 5, 10], ['Hvor mange hunde kom forbi? Læs stregerne.', 'animals/dog', 6, 5, 7], ['Hvor mange busser kørte forbi? Læs stregerne.', 'vehicles/bus', 8, 9, 5]]
    .map(([q, p, n, a, b]) => N(q, () => F.flex([F.P(p, 42), F.tally(n)], 14), n, a, b)),
  'K-823': [
    C('Hvad fandt vi flest af?', () => F.stacks([['miscellaneous/leaf', 3], ['miscellaneous/pinecone', 5], ['miscellaneous/acorn', 2]]), pic('miscellaneous/pinecone', 'kogler', 40), pic('miscellaneous/leaf', 'blade', 40), pic('miscellaneous/acorn', 'agern', 40)),
    C('Hvad fandt vi færrest af?', () => F.stacks([['miscellaneous/pinecone', 4], ['miscellaneous/leaf', 6], ['miscellaneous/acorn', 1]]), pic('miscellaneous/acorn', 'agern', 40), pic('miscellaneous/leaf', 'blade', 40), pic('miscellaneous/pinecone', 'kogler', 40)),
    C('Hvilket legetøj valgte flest?', () => F.stacks([['toys/ball', 2], ['toys/train', 3], ['toys/doll', 6]]), pic('toys/doll', 'dukken', 40), pic('toys/train', 'toget', 40), pic('toys/ball', 'bolden', 40)),
    C('Hvilket legetøj valgte færrest?', () => F.stacks([['toys/car', 5], ['toys/teddy_bear', 2], ['toys/kite', 4]]), pic('toys/teddy_bear', 'bamsen', 40), pic('toys/kite', 'dragen', 40), pic('toys/car', 'bilen', 40))] },
  'spil-butik': { 'K-016': [
    ['På hvilket billede har alle ænder en makker?', 'animals/duck', 'ænder', 6, 5, 7], ['På hvilket billede er der en vante uden makker?', 'clothing/mitten', 'vanter', 7, 4, 8], ['På hvilket billede har alle katte en makker?', 'animals/cat', 'katte', 8, 7, 5], ['På hvilket billede er der en sko uden makker?', 'clothing/shoe', 'sko', 5, 6, 8]]
    .map(([q, p, w, ...l]) => C(q, null, ...l.map((n) => [() => F.pairs(p, n), `${n} ${w}`]))),
  'K-181': [
    ['De slog med terningen og satte streger. Hvad kom flest gange?', [[1, 2], [4, 5], [6, 3]], 4, 1, 6], ['De slog med terningen og satte streger. Hvad kom færrest gange?', [[2, 4], [3, 6], [5, 2]], 5, 2, 3], ['Tæl stregerne ved hver terning. Hvad kom flest gange?', [[2, 6], [5, 1], [6, 4]], 2, 5, 6], ['Tæl stregerne ved hver terning. Hvad kom færrest gange?', [[1, 3], [3, 1], [6, 5]], 3, 1, 6]]
    .map(([q, rows, ...l]) => C(q, () => F.diceRows(rows), ...l.map((n) => [() => F.die(n, 42), String(n)]))),
  'K-139': [
    C('Bolden koster fire kroner. Hvor er der præcis fire kroner?', () => F.priced('toys/ball', 4), cr(2, 2), cr(2, 1), cr(2, 2, 1)), C('Bogen koster syv kroner. Hvor er der præcis syv kroner?', () => F.priced('classroom/book', 7), cr(5, 2), cr(5, 1), cr(5, 2, 1)),
    C('Bilen koster fem kroner. Hvor er der præcis fem kroner?', () => F.priced('toys/car', 5), cr(2, 2, 1), cr(2, 1, 1), cr(2, 2)), C('Dukken koster otte kroner. Hvor er der præcis otte kroner?', () => F.priced('toys/doll', 8), cr(5, 2, 1), cr(5, 2), cr(5, 2, 2))] },
};

/* ---- the observations of the year: own cards, none of them in the observation of a unit */
const YEAR = {
  'year-k-math-beginning': { 'K-064': [
    C('På hvilket billede er hunden i kassen?', null, pl(K, 'animals/dog', I, 'i kassen'), pl(K, 'animals/dog', VED, 'ved siden af kassen')), C('På hvilket billede ligger bolden på bordet?', null, pl(B, 'toys/ball', PAA, 'på bordet'), pl(B, 'toys/ball', ALLA, 'under bordet')),
    C('På hvilket billede er katten ved siden af kassen?', null, pl(K, 'animals/cat', VED, 'ved siden af kassen'), pl(K, 'animals/cat', I, 'i kassen')), C('På hvilket billede er bamsen under stolen?', null, pl(S, 'toys/teddy_bear', ALLA, 'under stolen'), pl(S, 'toys/teddy_bear', PAA, 'på stolen'))],
  'K-032': [
    C('Hvilket tårn er højest?', null, [() => F.tower(5), 'det højeste'], [() => F.tower(2), 'det laveste'], [() => F.tower(3), 'det mellemste']), C('Hvilket tårn er lavest?', null, [() => F.tower(2), 'det laveste'], [() => F.tower(4), 'det mellemste'], [() => F.tower(6), 'det højeste']),
    C('Hvilket af tårnene er højest?', null, [() => F.tower(6), 'det højeste'], [() => F.tower(3), 'det laveste'], [() => F.tower(4), 'det mellemste']), C('Hvilket af tårnene er lavest?', null, [() => F.tower(1), 'det laveste'], [() => F.tower(5), 'det højeste'], [() => F.tower(4), 'det mellemste'])],
  'K-002': [
    ['Hvor er der tre æbler?', 'fruits/apple', 'æbler', 3, 5, 2], ['Hvor er der fem bolde?', 'toys/ball', 'bolde', 5, 4, 3], ['Hvor er der fire fisk?', 'animals/fish', 'fisk', 4, 5, 3], ['Hvor er der fem tulipaner?', 'flowers/tulip', 'tulipaner', 5, 4, 6]]
    .map(([q, p, w, ...l]) => C(q, null, ...l.map((n) => [() => F.many(p, n, 26, n > 4 ? 3 : 2), `${n} ${w}`]))),
  'K-008': [
    C('På hvilken tallerken er der flest småkager?', null, [() => F.inThing('lautanen', 'bakery/cookie', 4, 17), '4 småkager'], [() => F.inThing('lautanen', 'bakery/cookie', 2), '2 småkager']), C('I hvilken kurv er der færrest æbler?', null, [() => F.inThing('kori', 'fruits/apple', 1), '1 æble'], [() => F.inThing('kori', 'fruits/apple', 3), '3 æbler']),
    C('I hvilken kasse er der flest bolde?', null, [() => F.inThing('laatikko', 'toys/ball', 4, 14), '4 bolde'], [() => F.inThing('laatikko', 'toys/ball', 3), '3 bolde']), C('På hvilken tallerken er der færrest jordbær?', null, [() => F.inThing('lautanen', 'fruits/strawberry', 2), '2 jordbær'], [() => F.inThing('lautanen', 'fruits/strawberry', 4, 17), '4 jordbær'])],
  'K-368': [
    C('Hvilken figur er en cirkel?', null, [() => F.shape('ympyra'), 'en cirkel'], [() => F.shape('nelio'), 'et kvadrat']), C('Hvilken figur er en trekant?', null, [() => F.shape('kolmio2'), 'en trekant'], [() => F.shape('ympyra'), 'en cirkel'], [() => F.shape('nelio'), 'et kvadrat']),
    C('Hvor er trekanten?', null, [() => F.shape('kolmio'), 'en trekant'], [() => F.shape('suorakulmio'), 'en firkant']), C('Hvor er firkanten?', null, [() => F.shape('nelio'), 'en firkant'], [() => F.shape('kolmio'), 'en trekant'], [() => F.shape('ympyra'), 'en cirkel'])] },
  'year-k-math-middle': { 'K-010': [
    C('Hvor er der lige så mange hatte som katte?', () => F.row(Array(4).fill('animals/cat'), 34), ...[4, 5, 3].map((n) => [() => F.many('clothing/hat', n, 22, 3, 3), n + ' hatte'])),
    C('Hvor er der lige så mange bananer som elefanter?', () => F.row(Array(5).fill('animals/elephant'), 32), ...[5, 6, 4].map((n) => [() => F.many('fruits/banana', n, 22, 3, 3), n + ' bananer'])),
    C('Hvor er der lige så mange citroner som ænder?', () => F.row(Array(5).fill('animals/duck'), 32), ...[5, 4, 6].map((n) => [() => F.many('fruits/lemon', n, 22, 3, 3), n + ' citroner'])),
    C('Hvor er der lige så mange pærer som grise?', () => F.row(Array(4).fill('animals/pig'), 34), ...[4, 3, 5].map((n) => [() => F.many('fruits/pear', n, 22, 3, 3), n + ' pærer']))],
  'K-037': [
    L('Hvilken pind er længst?', [() => F.long('keppi', 160), 'den længste'], [() => F.long('keppi', 132), 'den mellemste'], [() => F.long('keppi', 104), 'den korteste']), L('Hvilken af blyanterne er kortest?', [() => F.long('kyna', 100), 'den korteste'], [() => F.long('kyna', 128), 'den mellemste'], [() => F.long('kyna', 160), 'den længste']),
    L('Hvilket af båndene er længst?', [() => F.long('nauha', 164), 'det længste'], [() => F.long('nauha', 106), 'det korteste'], [() => F.long('nauha', 134), 'det mellemste']), L('Hvilken regnorm er kortest?', [() => F.long('mato', 104), 'den korteste'], [() => F.long('mato', 162), 'den længste'], [() => F.long('mato', 132), 'den mellemste'])],
  'K-018': [
    C('Kig hurtigt. Hvor er der seks prikker?', null, [() => F.dots(6), '6 prikker'], [() => F.dots(7), '7 prikker'], [() => F.dots(4), '4 prikker']), C('Kig hurtigt. Hvor er der fire prikker?', null, [() => F.die(4), '4 prikker'], [() => F.die(5), '5 prikker'], [() => F.die(3), '3 prikker']),
    C('Kig hurtigt. Hvor er der fem prikker?', null, [() => F.dots(5), '5 prikker'], [() => F.dots(6), '6 prikker'], [() => F.dots(4), '4 prikker']), C('Kig hurtigt. Hvor er der tre prikker?', null, [() => F.die(3), '3 prikker'], [() => F.die(4), '4 prikker'], [() => F.die(2), '2 prikker'])],
  'K-443': [
    A('Der er syv drager. Så kommer der en mere. Hvor mange er der nu?', G('toys/kite', 7, 30, 4), 8, 7, 6), A('Der er seks jordbær. Et bliver spist. Hvor mange er der nu?', G('fruits/strawberry', 6, 32, 3), 5, 6, 7),
    A('Der er otte får. Så kommer der et mere. Hvor mange er der nu?', G('animals/sheep', 8, 32, 4), 9, 8, 7), A('Der er fem bøger. En bliver lånt. Hvor mange er der nu?', G('classroom/book', 5), 4, 5, 6)],
  'K-368': [
    C('Hvad har form som en cirkel?', null, pic('kitchen tools/plate', 'en tallerken'), pic('classroom/book', 'en bog'), pic('toys/kite', 'en drage')), C('Hvad har form som en firkant?', null, pic('around the house/door', 'en dør'), pic('toys/ball', 'en bold'), pic('around the house/clock', 'et ur')),
    C('Hvad har form som en cirkel, ligesom en mønt?', null, pic('around the house/clock', 'et ur'), pic('around the house/door', 'en dør'), pic('classroom/tablet', 'en tablet')), C('Hvad har form som en firkant, ligesom et stykke papir?', null, pic('classroom/tablet', 'en tablet'), pic('kitchen tools/plate', 'en tallerken'), pic('toys/ball', 'en bold'))],
  'K-046': [
    C('Se på fuglene. Hvem kommer nu?', () => F.row(seq('abbabb', 'animals/owl', 'animals/duck').concat([null]), 30), pic('animals/owl', 'en ugle', 42), pic('animals/duck', 'en and', 42), pic('farm animals/chicken', 'en høne', 42)), C('Se på instrumenterne. Hvad kommer nu?', () => F.row(seq('aabaab', 'music/drum', 'music/guitar').concat([null]), 30), pic('music/drum', 'en tromme', 42), pic('music/guitar', 'en guitar', 42), pic('music/piano', 'et klaver', 42)),
    C('Se på dyrene fra gården. Hvem kommer nu?', () => F.row(seq('abbabb', 'farm animals/horse', 'animals/sheep').concat([null]), 30), pic('farm animals/horse', 'en hest', 42), pic('animals/sheep', 'et får', 42), pic('animals/pig', 'en gris', 42)), C('Se på værktøjet. Hvad kommer nu?', () => F.row(seq('aabaab', 'tools/hammer', 'tools/handsaw').concat([null]), 30), pic('tools/hammer', 'en hammer', 42), pic('tools/handsaw', 'en sav', 42), pic('tools/screwdriver', 'en skruetrækker', 42))] },
  'year-k-math-end': { 'K-021': [
    N('Hvilket tal kommer lige efter otte?', null, 9, 7, 10), N('Hvilket tal kommer lige før syv?', null, 6, 8, 5), N('Hvilket tal kommer lige efter seks?', null, 7, 5, 8), N('Hvilket tal kommer lige før ni?', null, 8, 10, 7)],
  'K-075': [
    N('Hvor mange sider har formen her?', () => F.shape('viisi', 78), 5, 6, 4), N('Formen står skævt. Hvor mange sider har den?', () => F.shape('kolmio2', 78), 3, 4, 2),
    N('Tæl siderne på formen. Hvor mange er der?', () => F.shape('kuusi2', 78), 6, 5, 4), N('Formen står på spidsen. Hvor mange sider har den?', () => F.shape('nelio2', 78), 4, 5, 3)],
  'K-454': [
    C('Hvor er der syv kugler, når du tæller dem alle?', null, bal(0, 4, 3), bal(0, 3, 3), bal(0, 6, 2)), C('Hvor er der ni kugler, når du tæller dem alle?', null, bal(0, 6, 3), bal(0, 5, 3), bal(0, 6, 4)),
    C('Hvor er der otte kugler, når du tæller dem alle?', null, bal(0, 6, 2), bal(0, 4, 3), bal(0, 5, 4)), C('Hvor er der ti kugler, når du tæller dem alle?', null, bal(0, 6, 4), bal(0, 6, 3), bal(0, 5, 3))],
  'K-451': [
    N('Der svømmede fem ænder i søen. To gik på land. Hvor mange er der tilbage?', () => F.crossed('animals/duck', 5, 2), 3, 2, 5), N('Der stod otte får på marken. To gik i stalden. Hvor mange er der tilbage?', () => F.crossed('animals/sheep', 8, 2), 6, 2, 8),
    N('Der lå seks jordbær i bakken. Et blev spist. Hvor mange er der tilbage?', () => F.crossed('fruits/strawberry', 6, 1), 5, 1, 6), N('Der stod ni biler på hylden. To blev taget ned. Hvor mange er der tilbage?', () => F.crossed('toys/car', 9, 2), 7, 2, 9)],
  'K-627': [
    C('Den øverste ramme er fuld. Hvor er der seksten kugler?', null, ...[16, 14, 18].map((n) => [() => F.twoTens(n), n + ' kugler'])), C('Den øverste ramme er fuld. Hvor er der tolv kugler?', null, ...[12, 11, 15].map((n) => [() => F.twoTens(n), n + ' kugler'])),
    C('Den øverste ramme er fuld. Hvor er der sytten kugler?', null, ...[17, 19, 15].map((n) => [() => F.twoTens(n), n + ' kugler'])), C('Den øverste ramme er fuld. Hvor er der tretten kugler?', null, ...[13, 12, 16].map((n) => [() => F.twoTens(n), n + ' kugler']))],
  'K-135': [
    C('Se på vægten. Hvad vejer mest, legetøjsbilen eller bananen?', () => F.scale('toys/car', 'fruits/banana', false), pic('fruits/banana', 'bananen', 44), pic('toys/car', 'legetøjsbilen', 44)), C('Se på vægten. Hvad er lettest, panden eller huen?', () => F.scale('kitchen tools/frying_pan', 'accessories/beanie', true), pic('accessories/beanie', 'huen', 44), pic('kitchen tools/frying_pan', 'panden', 44)),
    C('Se på vægten. Hvad vejer mest, guleroden eller løget?', () => F.scale('vegetables/carrot', 'vegetables/onion', false), pic('vegetables/onion', 'løget', 44), pic('vegetables/carrot', 'guleroden', 44)), C('Se på vægten. Hvad er lettest, vanten eller bogen?', () => F.scale('clothing/mitten', 'classroom/book', false), pic('clothing/mitten', 'vanten', 44), pic('classroom/book', 'bogen', 44))],
  'K-823': [
    C('Hvilket instrument prøvede flest børn?', () => F.stacks([['music/drum', 4], ['music/guitar', 2], ['music/piano', 3]]), pic('music/drum', 'trommen', 40), pic('music/piano', 'klaveret', 40), pic('music/guitar', 'guitaren', 40)), C('Hvilket dyr så vi færrest af?', () => F.stacks([['animals/dog', 3], ['animals/cat', 5], ['animals/rabbit', 2]]), pic('animals/rabbit', 'kaninen', 40), pic('animals/cat', 'katten', 40), pic('animals/dog', 'hunden', 40)),
    C('Hvilken grøntsag kan flest børn lide?', () => F.stacks([['vegetables/carrot', 6], ['vegetables/tomato', 4], ['vegetables/onion', 1]]), pic('vegetables/carrot', 'guleroden', 40), pic('vegetables/tomato', 'tomaten', 40), pic('vegetables/onion', 'løget', 40)), C('Hvilken frugt spiste vi færrest af?', () => F.stacks([['fruits/apple', 5], ['fruits/banana', 3], ['fruits/pear', 4]]), pic('fruits/banana', 'bananen', 40), pic('fruits/apple', 'æblet', 40), pic('fruits/pear', 'pæren', 40))],
  'K-139': [
    C('Dragen koster seks kroner. Hvor er der præcis seks kroner?', () => F.priced('toys/kite', 6), cr(5, 1), cr(2, 2, 1), cr(5, 2)), C('Toget koster ni kroner. Hvor er der præcis ni kroner?', () => F.priced('toys/train', 9), cr(5, 2, 2), cr(5, 2, 1), cr(5, 5)),
    C('Båden koster tre kroner. Hvor er der præcis tre kroner?', () => F.priced('vehicles/boat', 3), cr(2, 1), cr(2, 2), cr(1, 1)), C('Robotten koster syv kroner. Hvor er der præcis syv kroner?', () => F.priced('toys/robot', 7), cr(5, 1, 1), cr(5, 1), cr(2, 2, 2))] },
  'year-1-math-beginning': { 'G1-114': [
    N('Hvilket tal er størst?', null, 9, 6, 7), N('Hvilket tal er mindst?', null, 3, 5, 8), N('Hvilket tal er størst?', null, 8, 5, 7), N('Hvilket tal er mindst?', null, 2, 4, 9)],
  'G1-106': [
    N('Fem felter er fyldt. Hvor mange mangler der for at få ti?', () => F.ten(5), 5, 4, 10), N('Otte felter er fyldt. Hvor mange mangler der for at få ti?', () => F.ten(8), 2, 8, 1), N('Tre felter er fyldt. Hvor mange mangler der for at få ti?', () => F.ten(3), 7, 3, 10), N('Ni felter er fyldt. Hvor mange mangler der for at få ti?', () => F.ten(9), 1, 9, 2)],
  'G1-444': [
    N('Der var syv balloner. Tre sprang. Hvor mange er der tilbage?', () => F.crossed('toys/balloon', 7, 3), 4, 3, 7), N('Der holdt seks busser. En kørte. Hvor mange er der tilbage?', () => F.crossed('vehicles/bus', 6, 1), 5, 1, 6), N('Der sad otte katte på muren. Fire hoppede ned. Hvor mange er der tilbage?', () => F.crossed('animals/cat', 8, 4), 4, 8, 3), N('Der lå syv pærer i skålen. To blev spist. Hvor mange er der tilbage?', () => F.crossed('fruits/pear', 7, 2), 5, 7, 2)],
  'G1-564': [
    N('Tæl bamserne. Hvor mange er der?', () => F.many('toys/teddy_bear', 12, 27), 12, 11, 2), N('Tæl bananerne. Hvor mange er der?', () => F.many('fruits/banana', 15, 27), 15, 14, 5), N('Tæl bøgerne. Hvor mange er der?', () => F.many('classroom/book', 11, 27), 11, 10, 12), N('Tæl hundene. Hvor mange er der?', () => F.many('animals/dog', 14, 27), 14, 15, 4)],
  'G1-381': [
    C('Hvilken form er en trekant?', null, [() => F.shape('kolmio2'), 'en trekant'], [() => F.shape('viisi'), 'en femkant'], [() => F.shape('nelio3'), 'et kvadrat']), C('Hvilken form er et kvadrat?', null, [() => F.shape('nelio2'), 'et kvadrat'], [() => F.shape('kolmio'), 'en trekant'], [() => F.shape('suorakulmio'), 'en lang firkant']),
    C('Hvilken form er en cirkel?', null, [() => F.shape('ympyra'), 'en cirkel'], [() => F.shape('soikio'), 'en oval'], [() => F.shape('kuusi'), 'en sekskant']), C('Hvilken form er en firkant?', null, [() => F.shape('suorakulmio'), 'en firkant'], [() => F.shape('kolmio2'), 'en trekant'], [() => F.shape('viisi'), 'en femkant'])],
  'G1-146': [
    N('Hvor mange biler er der?', () => F.picto([['toys/train', 3], ['toys/car', 6], ['vehicles/boat', 4]]), 6, 4, 3), N('Hvor mange kaniner er der?', () => F.picto([['animals/pig', 5], ['animals/rabbit', 2], ['animals/sheep', 4]]), 2, 5, 4),
    N('Hvor mange får er der?', () => F.picto([['animals/horse', 2], ['animals/sheep', 5], ['animals/dog', 3]]), 5, 3, 2), N('Hvor mange drager er der?', () => F.picto([['toys/ball', 6], ['toys/doll', 3], ['toys/kite', 4]]), 4, 6, 3)] },
};
/** the part the adult watches: two tasks (A, B) of the lesson's type */
const WRITE = {
  'K-013': [['sten', 'Sortér sten og kogler. Fortæl, hvor de ligger.'], ['klodser', 'Sortér klodser og skeer. Fortæl, hvor de ligger.']], 'K-011': [['syv', 'Tag præcis syv kogler op af kurven.'], ['otte', 'Tag præcis otte klodser op af kurven.']],
  'K-641': [['bamser', 'Er der et krus til hver bamse? Find ud af det.'], ['dukker', 'Er der en ske til hver dukke? Find ud af det.']], 'K-153': [['hus', 'Byg et hus af klodser, der ligner mit.'], ['bro', 'Byg en bro af klodser, der ligner min.']],
  'K-154': [['kogler', 'Læg dit eget mønster af kogler og sten.'], ['klodser', 'Læg dit eget mønster af klodser og skeer.']], 'K-249': [['to-tre', 'Tegn tallene 2 og 3 i sandet.'], ['et-fire', 'Tegn tallene 1 og 4 i sandet.']],
  'K-456': [['seks', 'Leg gemmeleg med seks sten sammen med mig. Først gemmer du, så gemmer jeg.'], ['syv', 'Leg gemmeleg med syv sten sammen med mig. Først gemmer du, så gemmer jeg.']], 'K-639': [['seks', 'Del seks kogler mellem to bamser, så de får lige mange.'], ['otte', 'Del otte klodser mellem to dukker, så de får lige mange.']],
  'K-020': [['elleve', 'Tæl videre fra elleve, og find de rigtige kort.'], ['tolv', 'Tæl videre fra tolv, og find de rigtige kort.']], 'K-180': [['taeppe', 'Hvor mange fødder langt er tæppet? Gæt, og mål.'], ['baenk', 'Hvor mange hænder lang er bænken? Gæt, og mål.']],
  'K-321': [['i-dag', 'Hvilken dag er det i dag? Fortæl, hvilke dage der kommer bagefter.'], ['i-gaar', 'Hvilken dag var det i går? Fortæl, hvilke dage der kommer bagefter.']], 'K-160': [['bane-a', 'Spil et lille brætspil med mig. Der er et kryds på to af felterne.'], ['bane-b', 'Spil et lille brætspil med mig. Krydserne står andre steder nu.']],
};
module.exports = { UNIT, YEAR, WRITE };
