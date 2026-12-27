/** Havainnointikortit, matematiikka ja ajattelutaidot esiopetuksessa (fi-units-math-k, 2026-12-27). Aikuinen lukee kysymyksen, lapsi ympyröi.
 *  Jokaisella arkkityypillä ensin kaksi korttia havainnointiin A, sitten kaksi havainnointiin B, ja sen jälkeen neljä kerrallaan vuoden havainnointeihin
 *  (A, A, B, B). Väärät vaihtoehdot ovat virheitä, joita kuusivuotiaat oikeasti tekevät. */
'use strict';
const F = require('./_fi-units-math-k-checks-figs.js');
/** numbers to choose from: question, drawing, [numbers], the right one */
const N = (q, fig, l, right) => { if (l.filter((x) => x === right).length !== 1) throw new Error('fi-math-k: ' + q); return { q, fig, o: l.map((x) => ({ t: String(x), c: String(x) })), r: l.indexOf(right) }; };
/** drawings to choose from: question, drawing or null, [[drawing, name] …], place of the right one */
const C = (q, fig, l, r, more) => ({ q, fig, o: l.map(([h, c]) => ({ h, c })), r, ...more });
const pic = (p, c, px = 52) => [() => F.P(p, px), c];

const T = {
  /* 1. Missä ja minkä kokoinen? */
  'K-064': [
    C('Missä kuvassa pallo on pöydän alla?', null, [[() => F.place('poyta', 'toys/ball', 'alla'), 'pöydän alla'], [() => F.place('poyta', 'toys/ball', 'vieressa'), 'pöydän vieressä'], [() => F.place('poyta', 'toys/ball', 'paalla'), 'pöydän päällä']], 0),
    C('Missä kuvassa kissa on tuolin päällä?', null, [[() => F.place('tuoli', 'animals/cat', 'alla'), 'tuolin alla'], [() => F.place('tuoli', 'animals/cat', 'vieressa'), 'tuolin vieressä'], [() => F.place('tuoli', 'animals/cat', 'paalla'), 'tuolin päällä']], 2),
    C('Missä kuvassa nalle on pöydän vieressä?', null, [[() => F.place('poyta', 'toys/teddy_bear', 'paalla'), 'pöydän päällä'], [() => F.place('poyta', 'toys/teddy_bear', 'vieressa'), 'pöydän vieressä'], [() => F.place('poyta', 'toys/teddy_bear', 'alla'), 'pöydän alla']], 1),
    C('Missä kuvassa koira on tuolin alla?', null, [[() => F.place('tuoli', 'animals/dog', 'alla'), 'tuolin alla'], [() => F.place('tuoli', 'animals/dog', 'paalla'), 'tuolin päällä'], [() => F.place('tuoli', 'animals/dog', 'vieressa'), 'tuolin vieressä']], 0)],
  'K-032': [
    C('Mikä pallo on suurin?', null, [[() => F.P('toys/ball', 40), 'keskikokoinen'], [() => F.P('toys/ball', 60), 'suurin'], [() => F.P('toys/ball', 24), 'pienin']], 1),
    C('Mikä kala on pienin?', null, [[() => F.P('animals/fish', 28), 'pienin'], [() => F.P('animals/fish', 62), 'suurin'], [() => F.P('animals/fish', 44), 'keskikokoinen']], 0),
    C('Mikä auto on suurin?', null, [[() => F.P('toys/car', 44), 'keskikokoinen'], [() => F.P('toys/car', 28), 'pienin'], [() => F.P('toys/car', 62), 'suurin']], 2),
    C('Mikä omena on pienin?', null, [[() => F.P('fruits/apple', 60), 'suurin'], [() => F.P('fruits/apple', 26), 'pienin'], [() => F.P('fruits/apple', 42), 'keskikokoinen']], 1)],
  'K-037': [
    C('Mikä kynä on pisin?', null, [[() => F.long('kyna', 120), 'keskipitkä'], [() => F.long('kyna', 78), 'lyhyin'], [() => F.long('kyna', 172), 'pisin']], 2, { col: 1 }),
    C('Mikä huivi on lyhyin?', null, [[() => F.long('huivi', 180), 'pisin'], [() => F.long('huivi', 84), 'lyhyin'], [() => F.long('huivi', 128), 'keskipitkä']], 1, { col: 1 }),
    C('Mikä mato on pisin?', null, [[() => F.long('mato', 176), 'pisin'], [() => F.long('mato', 90), 'lyhyin'], [() => F.long('mato', 134), 'keskipitkä']], 0, { col: 1 }),
    C('Mikä nauha on lyhyin?', null, [[() => F.long('nauha', 124), 'keskipitkä'], [() => F.long('nauha', 170), 'pisin'], [() => F.long('nauha', 80), 'lyhyin']], 2, { col: 1 })],
  /* 2. Lukumäärät 0–10 */
  'K-002': [
    N('Montako lintua kuvassa on?', () => F.loose('birds/parrot', 6), [5, 6, 7], 6),
    N('Montako omenaa kuvassa on?', () => F.loose('fruits/apple', 9, 32, 190), [7, 8, 9], 9),
    N('Montako kalaa kuvassa on?', () => F.loose('animals/fish', 8, 34, 184), [8, 7, 9], 8),
    N('Montako kukkaa kuvassa on?', () => F.loose('flowers/tulip', 7), [6, 7, 8], 7)],
  'K-018': [
    C('Vilkaise vain. Missä on viisi pistettä?', null, [[() => F.die(4), '4'], [() => F.die(6), '6'], [() => F.die(5), '5']], 2),
    C('Vilkaise vain. Missä on neljä pistettä?', null, [[() => F.dots(4), '4'], [() => F.dots(5), '5'], [() => F.dots(3), '3']], 0),
    C('Vilkaise vain. Missä on kuusi pistettä?', null, [[() => F.die(5), '5'], [() => F.die(6), '6'], [() => F.die(4), '4']], 1),
    C('Vilkaise vain. Missä on kolme pistettä?', null, [[() => F.dots(4), '4'], [() => F.dots(5), '5'], [() => F.dots(3), '3']], 2)],
  'K-129': [
    C('Missä korissa ei ole yhtään omenaa?', null, [[() => F.inThing('kori', 'fruits/apple', 3), '3 omenaa'], [() => F.inThing('kori', 'fruits/apple', 0), 'tyhjä kori'], [() => F.inThing('kori', 'fruits/apple', 1), '1 omena']], 1),
    N('Montako keksiä lautasella on?', () => F.inThing('lautanen', 'bakery/cookie', 0), [0, 1, 10], 0),
    C('Missä laatikossa ei ole yhtään palloa?', null, [[() => F.inThing('laatikko', 'toys/ball', 0), 'tyhjä laatikko'], [() => F.inThing('laatikko', 'toys/ball', 1), '1 pallo'], [() => F.inThing('laatikko', 'toys/ball', 2), '2 palloa']], 0),
    N('Montako leijaa laatikossa on?', () => F.inThing('laatikko', 'toys/kite', 0), [1, 10, 0], 0)],
  /* 3. Enemmän, vähemmän, yhtä monta */
  'K-008': [
    C('Kummassa on enemmän kukkia?', null, [[() => F.loose('flowers/tulip', 5, 26, 116, 84), '5 kukkaa'], [() => F.many('flowers/tulip', 7, 22, 4, 2), '7 kukkaa']], 1),
    C('Kummassa on vähemmän omenoita?', null, [[() => F.loose('fruits/apple', 4, 34, 118, 84), '4 omenaa'], [() => F.many('fruits/apple', 6, 20, 3, 3), '6 omenaa']], 0),
    C('Kummassa on enemmän palloja?', null, [[() => F.many('toys/ball', 8, 21, 4, 2), '8 palloa'], [() => F.loose('toys/ball', 6, 28, 118, 84), '6 palloa']], 0),
    C('Kummassa on vähemmän kaloja?', null, [[() => F.many('animals/fish', 7, 22, 4, 2), '7 kalaa'], [() => F.loose('animals/fish', 5, 32, 118, 84), '5 kalaa']], 1)],
  'K-010': [
    C('Missä on lautasia yhtä monta kuin mukeja?', () => F.row(Array(5).fill('kitchen tools/mug'), 32), [[() => F.many('kitchen tools/plate', 4, 22, 3, 3), '4 lautasta'], [() => F.many('kitchen tools/plate', 6, 22, 3, 3), '6 lautasta'], [() => F.many('kitchen tools/plate', 5, 22, 3, 3), '5 lautasta']], 2),
    C('Missä on porkkanoita yhtä monta kuin kaneja?', () => F.row(Array(4).fill('animals/rabbit'), 34), [[() => F.many('vegetables/carrot', 5, 22, 3, 3), '5 porkkanaa'], [() => F.many('vegetables/carrot', 4, 22, 3, 3), '4 porkkanaa'], [() => F.many('vegetables/carrot', 3, 22, 3, 3), '3 porkkanaa']], 1),
    C('Missä on omenoita yhtä monta kuin hevosia?', () => F.row(Array(4).fill('farm animals/horse'), 36), [[() => F.many('fruits/apple', 4, 22, 3, 3), '4 omenaa'], [() => F.many('fruits/apple', 3, 22, 3, 3), '3 omenaa'], [() => F.many('fruits/apple', 5, 22, 3, 3), '5 omenaa']], 0),
    C('Missä on palloja yhtä monta kuin koiria?', () => F.row(Array(5).fill('animals/dog'), 32), [[() => F.many('toys/ball', 4, 22, 3, 3), '4 palloa'], [() => F.many('toys/ball', 5, 22, 3, 3), '5 palloa'], [() => F.many('toys/ball', 6, 22, 3, 3), '6 palloa']], 1)],
  'K-443': [
    N('Ankkoja on viisi. Yksi tulee lisää. Montako ankkaa on sitten?', () => F.many('animals/duck', 5, 34), [4, 5, 6], 6),
    N('Keksejä on kahdeksan. Yksi syödään. Montako keksiä jää?', () => F.many('bakery/cookie', 8, 30, 4), [7, 8, 9], 7),
    N('Autoja on kuusi. Yksi ajaa vielä pihaan. Montako autoa on sitten?', () => F.many('toys/car', 6, 32, 3), [5, 7, 6], 7),
    N('Ilmapalloja on yhdeksän. Yksi puhkeaa. Montako ilmapalloa jää?', () => F.many('toys/balloon', 9, 28), [10, 9, 8], 8),
    N('Leijoja on seitsemän. Yksi tulee lisää. Montako leijaa on sitten?', () => F.many('toys/kite', 7, 30, 4), [7, 8, 6], 8),
    N('Mansikoita on kuusi. Yksi syödään. Montako mansikkaa jää?', () => F.many('fruits/strawberry', 6, 32, 3), [6, 7, 5], 5),
    N('Lampaita on kahdeksan. Yksi tulee lisää. Montako lammasta on sitten?', () => F.many('animals/sheep', 8, 32, 4), [9, 7, 8], 9),
    N('Kirjoja on viisi. Yksi lainataan pois. Montako kirjaa jää?', () => F.many('classroom/book', 5, 34), [6, 4, 5], 4)],
  /* 4. Muodot ja rakentelu */
  'K-368': [
    C('Mikä näistä on kolmio?', null, [[() => F.shape('nelio2'), 'neliö'], [() => F.shape('kolmio'), 'kolmio'], [() => F.shape('viisi'), 'viisikulmio']], 1),
    C('Mikä näistä on neliö?', null, [[() => F.shape('suorakulmio'), 'pitkä suorakulmio'], [() => F.shape('kolmio2'), 'kolmio'], [() => F.shape('nelio3'), 'neliö']], 2),
    C('Mikä näistä on ympyrä?', null, [[() => F.shape('soikio'), 'soikio'], [() => F.shape('viisi'), 'viisikulmio'], [() => F.shape('ympyra'), 'ympyrä']], 2),
    C('Mikä näistä on suorakulmio?', null, [[() => F.shape('suorakulmio2'), 'suorakulmio'], [() => F.shape('soikio'), 'soikio'], [() => F.shape('kolmio2'), 'kolmio']], 0)],
  'K-075': [
    N('Kulje sormella kuvion reunaa. Montako sivua kuviolla on?', () => F.shape('kolmio', 78), [3, 4, 5], 3),
    N('Kulje sormella koko kuvion ympäri. Montako sivua siinä on?', () => F.shape('talo', 78), [4, 5, 6], 5),
    N('Kulje sormella reunaa pitkin. Montako sivua kuviolla on?', () => F.shape('nelio3', 78), [5, 4, 3], 4),
    N('Kulje sormella tämän kuvion ympäri. Montako sivua kuviolla on?', () => F.shape('kuusi', 78), [6, 5, 7], 6)],
  'K-644': [
    C('Mikä näistä on lieriön muotoinen niin kuin tämä kappale?', () => F.solid('cylinder'), [pic('toys/ball', 'pallo'), pic('toys/dice', 'noppa'), pic('At the Supermarket/can', 'purkki')], 2),
    C('Mikä näistä on kuution muotoinen niin kuin tämä kappale?', () => F.solid('cube'), [pic('toys/dice', 'noppa'), pic('accessories/party_hat', 'juhlahattu'), pic('fruits/orange', 'appelsiini')], 0),
    C('Mikä näistä on kartion muotoinen niin kuin tämä kappale?', () => F.solid('cone'), [pic('At the Supermarket/can', 'purkki'), pic('accessories/party_hat', 'juhlahattu'), pic('toys/dice', 'noppa')], 1),
    C('Mikä näistä on pallon muotoinen niin kuin tämä kappale?', () => F.solid('sphere'), [pic('fruits/orange', 'appelsiini'), pic('toys/dice', 'noppa'), pic('At the Supermarket/can', 'purkki')], 0)],
  /* 5. Säännönmukaiset jonot ja nuolireitit */
  'K-046': [
    C('Katso hedelmäjonoa. Mikä tulee seuraavaksi?', () => F.row([...'abababa'].map((x) => ({ a: 'fruits/apple', b: 'fruits/banana' }[x])).concat([null]), 28), [pic('fruits/apple', 'omena', 42), pic('fruits/pear', 'päärynä', 42), pic('fruits/banana', 'banaani', 42)], 2),
    C('Katso eläinjonoa. Kuka tulee seuraavaksi?', () => F.row([...'abbabb'].map((x) => ({ a: 'animals/cat', b: 'animals/dog' }[x])).concat([null]), 30), [pic('animals/dog', 'koira', 42), pic('animals/cat', 'kissa', 42), pic('animals/rabbit', 'kani', 42)], 1),
    C('Katso ajoneuvojonoa. Mikä tulee seuraavaksi?', () => F.row([...'abababa'].map((x) => ({ a: 'vehicles/bus', b: 'vehicles/bicycle' }[x])).concat([null]), 28), [pic('vehicles/bicycle', 'polkupyörä', 42), pic('vehicles/bus', 'bussi', 42), pic('vehicles/train', 'juna', 42)], 0),
    C('Katso lelujonoa. Mikä tulee seuraavaksi?', () => F.row([...'aabaab'].map((x) => ({ a: 'toys/ball', b: 'toys/teddy_bear' }[x])).concat([null]), 30), [pic('toys/teddy_bear', 'nalle', 42), pic('toys/doll', 'nukke', 42), pic('toys/ball', 'pallo', 42)], 2)],
  'K-048': [
    C('Katso kukkajonoa. Mikä puuttuu tyhjästä kohdasta?', () => F.row(['flowers/tulip', 'flowers/sunflower', 'flowers/tulip', null, 'flowers/tulip', 'flowers/sunflower'], 32), [pic('flowers/sunflower', 'auringonkukka', 42), pic('flowers/tulip', 'tulppaani', 42), pic('flowers/rose', 'ruusu', 42)], 0),
    C('Katso eläinjonoa. Kuka puuttuu tyhjästä kohdasta?', () => F.row(['animals/duck', 'animals/duck', 'animals/pig', 'animals/duck', null, 'animals/pig'], 32), [pic('animals/pig', 'sika', 42), pic('animals/sheep', 'lammas', 42), pic('animals/duck', 'ankka', 42)], 2),
    C('Katso vihannesjonoa. Mikä puuttuu tyhjästä kohdasta?', () => F.row(['vegetables/carrot', 'vegetables/tomato', null, 'vegetables/tomato', 'vegetables/carrot', 'vegetables/tomato'], 32), [pic('vegetables/onion', 'sipuli', 42), pic('vegetables/carrot', 'porkkana', 42), pic('vegetables/tomato', 'tomaatti', 42)], 1),
    C('Katso vaatejonoa. Mikä puuttuu tyhjästä kohdasta?', () => F.row(['clothing/hat', 'clothing/mitten', 'clothing/mitten', 'clothing/hat', null, 'clothing/mitten'], 32), [pic('clothing/mitten', 'lapanen', 42), pic('clothing/shirt', 'paita', 42), pic('clothing/hat', 'hattu', 42)], 0)],
  'K-050': [
    C('Katso, miten pallot vaihtelevat. Mikä pallo tulee seuraavaksi?', () => F.row([1, 0, 1, 0, 1].map((b) => ({ html: F.P('toys/ball', b ? 38 : 20) })).concat([null]), 36), [[() => F.P('toys/ball', 38), 'iso pallo'], [() => F.P('toys/ball', 20), 'pieni pallo']], 1),
    C('Katso, mihin nuolet osoittavat. Mikä nuoli tulee seuraavaksi?', () => F.row(['ylos', 'oikealle', 'ylos', 'oikealle', 'ylos'].map((d) => ({ html: F.arrow(d) })).concat([null]), 34), [[() => F.arrow('ylos', 40), 'nuoli ylös'], [() => F.arrow('oikealle', 40), 'nuoli oikealle'], [() => F.arrow('vasemmalle', 40), 'nuoli vasemmalle']], 1),
    C('Katso, miten kalat vaihtelevat. Mikä kala tulee seuraavaksi?', () => F.row([1, 0, 0, 1, 0, 0].map((b) => ({ html: F.P('animals/fish', b ? 38 : 20) })).concat([null]), 36), [[() => F.P('animals/fish', 38), 'iso kala'], [() => F.P('animals/fish', 20), 'pieni kala']], 0),
    C('Katso nuolijonoa. Mihin seuraava nuoli osoittaa?', () => F.row(['alas', 'vasemmalle', 'alas', 'vasemmalle', 'alas'].map((d) => ({ html: F.arrow(d) })).concat([null]), 34), [[() => F.arrow('alas', 40), 'nuoli alas'], [() => F.arrow('oikealle', 40), 'nuoli oikealle'], [() => F.arrow('vasemmalle', 40), 'nuoli vasemmalle']], 2)],
  /* 6. Numerot ja lukujono */
  'K-019': [
    N('Rivi alkaa luvusta kaksi. Mikä luku puuttuu?', () => F.numRow([2, 3, null, 5, 6]), [7, 4, 1], 4),
    N('Rivi alkaa luvusta kuusi. Mikä luku puuttuu?', () => F.numRow([6, 7, 8, null, 10]), [5, 4, 9], 9),
    N('Rivi alkaa luvusta kolme. Mikä luku puuttuu?', () => F.numRow([3, 4, 5, null, 7]), [8, 2, 6], 6),
    N('Rivi alkaa luvusta viisi. Mikä luku puuttuu?', () => F.numRow([5, 6, null, 8, 9]), [7, 4, 10], 7)],
  'K-021': [
    N('Mikä luku tulee heti viiden jälkeen?', null, [4, 6, 7], 6),
    N('Mikä luku on juuri ennen kahdeksaa?', null, [7, 9, 6], 7),
    N('Mikä luku tulee heti seitsemän jälkeen?', null, [8, 6, 9], 8),
    N('Mikä luku on juuri ennen kuutta?', null, [7, 5, 4], 5)],
  'K-030': [
    C('Jono alkaa talon luota. Kuka on jonossa kolmas?', () => F.queue(['animals/cat', 'animals/pig', 'animals/dog', 'animals/sheep', 'animals/duck']), [pic('animals/dog', 'koira', 42), pic('animals/cat', 'kissa', 42), pic('animals/sheep', 'lammas', 42)], 0),
    C('Jono alkaa talon luota. Kuka on jonossa neljäs?', () => F.queue(['animals/rabbit', 'farm animals/horse', 'farm animals/chicken', 'animals/fox', 'animals/pig']), [pic('farm animals/horse', 'hevonen', 42), pic('farm animals/chicken', 'kana', 42), pic('animals/fox', 'kettu', 42)], 2),
    C('Jono alkaa talon luota. Kuka on jonossa toinen?', () => F.queue(['animals/duck', 'animals/rabbit', 'animals/cat', 'animals/dog', 'animals/sheep']), [pic('animals/dog', 'koira', 42), pic('animals/rabbit', 'kani', 42), pic('animals/duck', 'ankka', 42)], 1),
    C('Jono alkaa talon luota. Kuka on jonossa viides?', () => F.queue(['animals/pig', 'animals/fox', 'animals/dog', 'farm animals/chicken', 'farm animals/horse']), [pic('animals/pig', 'sika', 42), pic('farm animals/chicken', 'kana', 42), pic('farm animals/horse', 'hevonen', 42)], 2)],
  /* 7. Hajotelmat */
  'K-635': [
    N('Palloja on yhteensä viisi. Kaksi näkyy. Montako on laatikossa?', () => F.closed(5, 'toys/ball', 2), [2, 3, 5], 3),
    N('Autoja on yhteensä seitsemän. Viisi näkyy. Montako on laatikossa?', () => F.closed(7, 'toys/car', 5), [5, 7, 2], 2),
    N('Omenoita on yhteensä kuusi. Neljä näkyy. Montako on laatikossa?', () => F.closed(6, 'fruits/apple', 4), [2, 4, 6], 2),
    N('Nalleja on yhteensä viisi. Yksi näkyy. Montako on laatikossa?', () => F.closed(5, 'toys/teddy_bear', 1), [5, 4, 1], 4)],
  'K-457': [
    N('Seitsemän ruutua on täynnä. Montako puuttuu kymmenestä?', () => F.ten(7), [7, 2, 3], 3),
    N('Yhdeksän ruutua on täynnä. Montako puuttuu kymmenestä?', () => F.ten(9), [1, 9, 2], 1),
    N('Kuusi ruutua on täynnä. Montako puuttuu kymmenestä?', () => F.ten(6), [6, 5, 4], 4),
    N('Kahdeksan ruutua on täynnä. Montako puuttuu kymmenestä?', () => F.ten(8), [3, 2, 8], 2)],
  'K-454': [
    C('Missä on yhteensä kuusi palloa?', null, [[() => F.mix(4, 2), '4 ja 2'], [() => F.mix(3, 2), '3 ja 2'], [() => F.mix(4, 3), '4 ja 3']], 0),
    C('Missä on yhteensä seitsemän palloa?', null, [[() => F.mix(5, 3), '5 ja 3'], [() => F.mix(5, 2), '5 ja 2'], [() => F.mix(4, 2), '4 ja 2']], 1),
    C('Missä on yhteensä viisi palloa?', null, [[() => F.mix(4, 2), '4 ja 2'], [() => F.mix(3, 1), '3 ja 1'], [() => F.mix(4, 1), '4 ja 1']], 2),
    C('Missä on yhteensä kahdeksan palloa?', null, [[() => F.mix(6, 1), '6 ja 1'], [() => F.mix(5, 3), '5 ja 3'], [() => F.mix(6, 3), '6 ja 3']], 1)],
  /* 8. Lisää, ota pois ja jaa tasan */
  'K-028': [
    N('Montako omenaa on yhteensä?', () => F.flex([F.frame(F.many('fruits/apple', 3, 30, 2)), F.frame(F.many('fruits/apple', 4, 30, 2))], 12), [8, 4, 7], 7),
    N('Montako kirjaa on yhteensä?', () => F.flex([F.frame(F.many('classroom/book', 6, 28, 3)), F.frame(F.many('classroom/book', 2, 28, 1))], 12), [8, 6, 9], 8),
    N('Montako kukkaa on yhteensä?', () => F.flex([F.frame(F.many('flowers/tulip', 4, 30, 2)), F.frame(F.many('flowers/tulip', 2, 30, 1))], 12), [4, 6, 7], 6),
    N('Montako autoa on yhteensä?', () => F.flex([F.frame(F.many('toys/car', 5, 28, 3)), F.frame(F.many('toys/car', 4, 28, 2))], 12), [5, 8, 9], 9)],
  'K-451': [
    N('Oksalla oli kuusi lintua. Kaksi lensi pois. Montako jäi?', () => F.crossed('birds/parrot', 6, 2), [2, 4, 6], 4),
    N('Lautasella oli kahdeksan keksiä. Kolme syötiin. Montako jäi?', () => F.crossed('bakery/cookie', 8, 3), [8, 3, 5], 5),
    N('Pihalla oli seitsemän palloa. Kaksi vietiin sisään. Montako jäi?', () => F.crossed('toys/ball', 7, 2), [5, 2, 7], 5),
    N('Korissa oli yhdeksän omenaa. Kolme syötiin. Montako jäi?', () => F.crossed('fruits/apple', 9, 3), [3, 6, 9], 6),
    N('Lammessa ui viisi ankkaa. Kaksi nousi maalle. Montako jäi?', () => F.crossed('animals/duck', 5, 2), [2, 5, 3], 3),
    N('Pellolla oli kahdeksan lammasta. Kaksi meni navettaan. Montako jäi?', () => F.crossed('animals/sheep', 8, 2), [6, 2, 8], 6),
    N('Rasiassa oli kuusi mansikkaa. Yksi syötiin. Montako jäi?', () => F.crossed('fruits/strawberry', 6, 1), [1, 5, 6], 5),
    N('Hyllyllä oli yhdeksän autoa. Kaksi otettiin leikkiin. Montako jäi?', () => F.crossed('toys/car', 9, 2), [2, 9, 7], 7)],
  'K-087': [
    C('Mikä pitsa on jaettu kahteen yhtä suureen palaan?', null, [[() => F.cut('pizza', 'vino'), 'kaksi erikokoista palaa'], [() => F.cut('pizza', 'puolet'), 'kaksi puolikasta'], [() => F.cut('pizza', 'kolme'), 'kolme palaa']], 1),
    C('Mikä leipä on jaettu kahteen yhtä suureen palaan?', null, [[() => F.cut('leipa', 'kolme'), 'kolme palaa'], [() => F.cut('leipa', 'vino'), 'kaksi erikokoista palaa'], [() => F.cut('leipa', 'puolet'), 'kaksi puolikasta']], 2),
    C('Mikä kakku on jaettu kahteen yhtä suureen palaan?', null, [[() => F.cut('kakku', 'puolet'), 'kaksi puolikasta'], [() => F.cut('kakku', 'kolme'), 'kolme palaa'], [() => F.cut('kakku', 'vino'), 'kaksi erikokoista palaa']], 0),
    C('Mikä voileipä on jaettu kahteen yhtä suureen palaan?', null, [[() => F.cut('voileipa', 'vino'), 'kaksi erikokoista palaa'], [() => F.cut('voileipa', 'puolet'), 'kaksi puolikasta'], [() => F.cut('voileipa', 'kolme'), 'kolme palaa']], 1)],
  /* 9. Mittaa keholla ja välineillä */
  'K-956': [
    C('Missä kynä on mitattu oikein palikoilla?', null, [[() => F.measured('kyna', 'raot'), 'palikoiden välissä on rakoja'], [() => F.measured('kyna', 'oikein'), 'palikat kynän päästä päähän'], [() => F.measured('kyna', 'alku'), 'palikat alkavat liian myöhään']], 1, { col: 1 }),
    N('Montako palikkaa pitkä huivi on?', () => F.frame(F.ruler('huivi', 7)), [6, 8, 7], 7),
    C('Missä nauha on mitattu oikein palikoilla?', null, [[() => F.measured('nauha', 'oikein'), 'palikat nauhan päästä päähän'], [() => F.measured('nauha', 'alku'), 'palikat alkavat liian myöhään'], [() => F.measured('nauha', 'raot'), 'palikoiden välissä on rakoja']], 0, { col: 1 }),
    N('Montako palikkaa pitkä keppi on?', () => F.frame(F.ruler('keppi', 8)), [9, 8, 7], 8)],
  'K-135': [
    C('Katso vaakaa. Kumpi on painavampi, omena vai muki?', () => F.scale('fruits/apple', 'kitchen tools/mug', false), [pic('fruits/apple', 'omena', 44), pic('kitchen tools/mug', 'muki', 44)], 1),
    C('Katso vaakaa. Kumpi on kevyempi, kirja vai pallo?', () => F.scale('classroom/book', 'toys/ball', true), [pic('toys/ball', 'pallo', 44), pic('classroom/book', 'kirja', 44)], 0),
    C('Katso vaakaa. Kumpi on painavampi, kenkä vai päärynä?', () => F.scale('clothing/shoe', 'fruits/pear', true), [pic('clothing/shoe', 'kenkä', 44), pic('fruits/pear', 'päärynä', 44)], 0),
    C('Katso vaakaa. Kumpi on kevyempi, ilmapallo vai peruna?', () => F.scale('toys/balloon', 'vegetables/potato', false), [pic('vegetables/potato', 'peruna', 44), pic('toys/balloon', 'ilmapallo', 44)], 1),
    C('Katso vaakaa. Kumpi on painavampi, leikkiauto vai banaani?', () => F.scale('toys/car', 'fruits/banana', false), [pic('toys/car', 'leikkiauto', 44), pic('fruits/banana', 'banaani', 44)], 1),
    C('Katso vaakaa. Kumpi on kevyempi, paistinpannu vai pipo?', () => F.scale('kitchen tools/frying_pan', 'accessories/beanie', true), [pic('accessories/beanie', 'pipo', 44), pic('kitchen tools/frying_pan', 'paistinpannu', 44)], 0),
    C('Katso vaakaa. Kumpi on painavampi, porkkana vai sipuli?', () => F.scale('vegetables/carrot', 'vegetables/onion', false), [pic('vegetables/onion', 'sipuli', 44), pic('vegetables/carrot', 'porkkana', 44)], 0),
    C('Katso vaakaa. Kumpi on kevyempi, lapanen vai kirja?', () => F.scale('clothing/mitten', 'classroom/book', false), [pic('classroom/book', 'kirja', 44), pic('clothing/mitten', 'lapanen', 44)], 1)],
  'K-727': [
    C('Laske mukit. Mihin astiaan mahtuu eniten?', null, [[() => F.vessel('pullo', 4), 'pullo, 4 mukillista'], [() => F.vessel('lasi', 2), 'lasi, 2 mukillista'], [() => F.vessel('sanko', 7), 'ämpäri, 7 mukillista']], 2),
    C('Laske mukit. Mihin astiaan mahtuu vähiten?', null, [[() => F.vessel('vati', 6), 'vati, 6 mukillista'], [() => F.vessel('maljakko', 3), 'maljakko, 3 mukillista'], [() => F.vessel('kannu', 5), 'kannu, 5 mukillista']], 1),
    C('Laske mukit. Mikä astia vetää eniten vettä?', null, [[() => F.vessel('vati', 8), 'vati, 8 mukillista'], [() => F.vessel('pullo', 5), 'pullo, 5 mukillista'], [() => F.vessel('kannu', 6), 'kannu, 6 mukillista']], 0),
    C('Laske mukit. Mikä astia vetää vähiten vettä?', null, [[() => F.vessel('sanko', 7), 'ämpäri, 7 mukillista'], [() => F.vessel('kannu', 5), 'kannu, 5 mukillista'], [() => F.vessel('maljakko', 4), 'maljakko, 4 mukillista']], 2)],
  /* 10. Päivä, viikko ja kerätyt tiedot */
  'K-886': [
    C('Aurinko nousee. Aada herää, pukee ja syö puuroa. Onko nyt aamu, päivä vai yö?', null, [[() => F.sky('night'), 'yö'], [() => F.sky('morning'), 'aamu'], [() => F.sky('afternoon'), 'päivä']], 1),
    C('Kuu ja tähdet näkyvät. Kaikki talossa nukkuvat. Onko nyt aamu, päivä vai yö?', null, [[() => F.sky('morning'), 'aamu'], [() => F.sky('afternoon'), 'päivä'], [() => F.sky('night'), 'yö']], 2),
    C('Aurinko on korkealla. Lapset syövät lounasta. Onko nyt aamu, päivä vai yö?', null, [[() => F.sky('afternoon'), 'päivä'], [() => F.sky('night'), 'yö'], [() => F.sky('morning'), 'aamu']], 0),
    C('Ulkona on pimeää. Pöllö lentää, ja Eino näkee unta. Onko nyt aamu, päivä vai yö?', null, [[() => F.sky('morning'), 'aamu'], [() => F.sky('night'), 'yö'], [() => F.sky('afternoon'), 'päivä']], 1)],
  'K-015': [
    N('Montako lintua laskettiin? Lue viivat.', () => F.flex([F.P('birds/parrot', 40), F.tally(7)], 14), [6, 7, 8], 7),
    N('Montako polkupyörää meni ohi? Lue viivat.', () => F.flex([F.P('vehicles/bicycle', 44), F.tally(9)], 14), [9, 5, 10], 9),
    N('Montako koiraa näkyi pihalla? Lue viivat.', () => F.flex([F.P('animals/dog', 42), F.tally(6)], 14), [5, 7, 6], 6),
    N('Montako bussia meni ohi? Lue viivat.', () => F.flex([F.P('vehicles/bus', 44), F.tally(8)], 14), [8, 9, 5], 8)],
  'K-823': [
    C('Mitä kävelyllä löytyi eniten?', () => F.stacks([['miscellaneous/leaf', 3], ['miscellaneous/pinecone', 5], ['miscellaneous/acorn', 2]]), [pic('miscellaneous/pinecone', 'käpy', 40), pic('miscellaneous/leaf', 'lehti', 40), pic('miscellaneous/acorn', 'tammenterho', 40)], 0),
    C('Mitä kävelyllä löytyi vähiten?', () => F.stacks([['miscellaneous/pinecone', 4], ['miscellaneous/leaf', 6], ['miscellaneous/acorn', 1]]), [pic('miscellaneous/leaf', 'lehti', 40), pic('miscellaneous/pinecone', 'käpy', 40), pic('miscellaneous/acorn', 'tammenterho', 40)], 2),
    C('Millä lelulla leikittiin eniten?', () => F.stacks([['toys/ball', 2], ['toys/train', 3], ['toys/doll', 6]]), [pic('toys/train', 'juna', 40), pic('toys/ball', 'pallo', 40), pic('toys/doll', 'nukke', 40)], 2),
    C('Millä lelulla leikittiin vähiten?', () => F.stacks([['toys/car', 5], ['toys/teddy_bear', 2], ['toys/kite', 4]]), [pic('toys/kite', 'leija', 40), pic('toys/teddy_bear', 'nalle', 40), pic('toys/car', 'auto', 40)], 1)],
  /* 11. Luvut 11–20 */
  'K-640': [
    N('Montako kukkaa kuvassa on?', () => F.many('flowers/tulip', 13, 27), [13, 14, 12], 13),
    N('Montako kalaa kuvassa on?', () => F.many('animals/fish', 17, 27), [16, 7, 17], 17),
    N('Montako omenaa kuvassa on?', () => F.many('fruits/apple', 16, 27), [15, 6, 16], 16),
    N('Montako autoa kuvassa on?', () => F.many('toys/car', 14, 27), [14, 4, 13], 14)],
  'K-627': [
    C('Missä on kolmetoista palloa?', null, [[() => F.twoTens(15), '15'], [() => F.twoTens(13), '13'], [() => F.twoTens(10), '10']], 1),
    C('Missä on yksitoista palloa?', null, [[() => F.twoTens(11), '11'], [() => F.twoTens(10), '10'], [() => F.twoTens(12), '12']], 0),
    C('Missä on neljätoista palloa?', null, [[() => F.twoTens(16), '16'], [() => F.twoTens(10), '10'], [() => F.twoTens(14), '14']], 2),
    C('Missä on kaksitoista palloa?', null, [[() => F.twoTens(12), '12'], [() => F.twoTens(13), '13'], [() => F.twoTens(10), '10']], 0)],
  'K-444': [
    N('Laatikossa on kuusi palloa. Montako palloa on yhteensä?', () => F.lid(6, 'toys/ball', 2), [2, 7, 8], 8),
    N('Laatikossa on yhdeksän autoa. Montako autoa on yhteensä?', () => F.lid(9, 'toys/car', 3), [11, 12, 3], 12),
    N('Laatikossa on seitsemän omenaa. Montako omenaa on yhteensä?', () => F.lid(7, 'fruits/apple', 2), [8, 9, 2], 9),
    N('Laatikossa on kahdeksan nallea. Montako nallea on yhteensä?', () => F.lid(8, 'toys/teddy_bear', 3), [11, 3, 10], 11)],
  /* 12. Lautapelit ja kauppaleikki */
  'K-016': [
    C('Missä kuvassa jokaisella ankalla on pari?', null, [[() => F.pairs('animals/duck', 5), '5 ankkaa'], [() => F.pairs('animals/duck', 7), '7 ankkaa'], [() => F.pairs('animals/duck', 6), '6 ankkaa']], 2),
    C('Missä kuvassa yksi lapanen jää ilman paria?', null, [[() => F.pairs('clothing/mitten', 7), '7 lapasta'], [() => F.pairs('clothing/mitten', 4), '4 lapasta'], [() => F.pairs('clothing/mitten', 8), '8 lapasta']], 0),
    C('Missä kuvassa jokaisella kissalla on pari?', null, [[() => F.pairs('animals/cat', 7), '7 kissaa'], [() => F.pairs('animals/cat', 8), '8 kissaa'], [() => F.pairs('animals/cat', 5), '5 kissaa']], 1),
    C('Missä kuvassa yksi kenkä jää ilman paria?', null, [[() => F.pairs('clothing/shoe', 6), '6 kenkää'], [() => F.pairs('clothing/shoe', 8), '8 kenkää'], [() => F.pairs('clothing/shoe', 5), '5 kenkää']], 2)],
  'K-181': [
    C('Noppaa heitettiin kymmenen kertaa. Mikä näistä luvuista tuli useimmin?', () => F.diceRows([[1, 2], [4, 5], [6, 3]]), [[() => F.die(6, 42), '6'], [() => F.die(4, 42), '4'], [() => F.die(1, 42), '1']], 1),
    C('Noppaa heitettiin kaksitoista kertaa. Mikä näistä luvuista tuli harvimmin?', () => F.diceRows([[2, 4], [3, 6], [5, 2]]), [[() => F.die(2, 42), '2'], [() => F.die(3, 42), '3'], [() => F.die(5, 42), '5']], 2),
    C('Noppaa heitettiin yksitoista kertaa. Mikä näistä luvuista tuli useimmin?', () => F.diceRows([[2, 6], [5, 1], [6, 4]]), [[() => F.die(2, 42), '2'], [() => F.die(6, 42), '6'], [() => F.die(5, 42), '5']], 0),
    C('Noppaa heitettiin yhdeksän kertaa. Mikä näistä luvuista tuli harvimmin?', () => F.diceRows([[1, 3], [3, 1], [6, 5]]), [[() => F.die(1, 42), '1'], [() => F.die(3, 42), '3'], [() => F.die(6, 42), '6']], 1)],
  'K-139': [
    C('Pallo maksaa neljä euroa. Missä on tasan neljä euroa?', () => F.priced('toys/ball', 4), [[() => F.money([2, 2]), '2 € ja 2 €'], [() => F.money([2, 1]), '2 € ja 1 €'], [() => F.money([2, 2, 1]), '2 €, 2 € ja 1 €']], 0),
    C('Kirja maksaa seitsemän euroa. Missä on tasan seitsemän euroa?', () => F.priced('classroom/book', 7), [[() => F.money([5, 1]), '5 € ja 1 €'], [() => F.money([5, 2]), '5 € ja 2 €'], [() => F.money([5, 2, 1]), '5 €, 2 € ja 1 €']], 1),
    C('Auto maksaa viisi euroa. Missä on tasan viisi euroa?', () => F.priced('toys/car', 5), [[() => F.money([2, 2]), '2 € ja 2 €'], [() => F.money([2, 1, 1]), '2 €, 1 € ja 1 €'], [() => F.money([2, 2, 1]), '2 €, 2 € ja 1 €']], 2),
    C('Nukke maksaa kahdeksan euroa. Missä on tasan kahdeksan euroa?', () => F.priced('toys/doll', 8), [[() => F.money([5, 2, 1]), '5 €, 2 € ja 1 €'], [() => F.money([5, 2, 2]), '5 €, 2 € ja 2 €'], [() => F.money([5, 2]), '5 € ja 2 €']], 0),
    C('Leija maksaa kuusi euroa. Missä on tasan kuusi euroa?', () => F.priced('toys/kite', 6), [[() => F.money([5, 2]), '5 € ja 2 €'], [() => F.money([2, 2, 1]), '2 €, 2 € ja 1 €'], [() => F.money([5, 1]), '5 € ja 1 €']], 2),
    C('Juna maksaa yhdeksän euroa. Missä on tasan yhdeksän euroa?', () => F.priced('toys/train', 9), [[() => F.money([5, 2, 1]), '5 €, 2 € ja 1 €'], [() => F.money([5, 2, 2]), '5 €, 2 € ja 2 €'], [() => F.money([5, 5]), '5 € ja 5 €']], 1),
    C('Vene maksaa kolme euroa. Missä on tasan kolme euroa?', () => F.priced('toys/boat', 3), [[() => F.money([2, 1]), '2 € ja 1 €'], [() => F.money([2, 2]), '2 € ja 2 €'], [() => F.money([1, 1]), '1 € ja 1 €']], 0),
    C('Robotti maksaa seitsemän euroa. Missä on tasan seitsemän euroa?', () => F.priced('toys/robot', 7), [[() => F.money([2, 2, 2]), '2 €, 2 € ja 2 €'], [() => F.money([5, 1]), '5 € ja 1 €'], [() => F.money([5, 1, 1]), '5 €, 1 € ja 1 €']], 2)],
  /* Ajattelutaidot: katso, vertaa ja päättele */
  'K-039': [
    C('Mikä kala on erilainen kuin muut?', null, [0, 1, 2, 3].map((i) => [() => F.turned('animals/fish', 44, i === 2), i === 2 ? 'toiseen suuntaan uiva kala' : `sama kala (${i + 1})`]), 2),
    C('Mikä talo on erilainen kuin muut?', null, [0, 1, 2, 3].map((i) => [() => F.cottage(i === 0 ? 'piippu' : '', 46), i === 0 ? 'talo ilman piippua' : `sama talo (${i + 1})`]), 0),
    C('Mikä auto on erilainen kuin muut?', null, [0, 1, 2, 3].map((i) => [() => F.turned('toys/car', 44, i === 1), i === 1 ? 'toiseen suuntaan ajava auto' : `sama auto (${i + 1})`]), 1),
    C('Mikä kukka on erilainen kuin muut?', null, [0, 1, 2, 3].map((i) => [() => F.daisy(i === 3 ? 'lehti' : '', 46), i === 3 ? 'kukka, jossa on vain yksi lehti' : `sama kukka (${i + 1})`]), 3)],
  'K-057': [
    C('Kenen varjo tämä on?', () => F.shadow('animals/rabbit'), [pic('animals/cat', 'kissa', 48), pic('animals/rabbit', 'kani', 48), pic('animals/fox', 'kettu', 48)], 1),
    C('Minkä soittimen varjo tämä on?', () => F.shadow('music/guitar'), [pic('music/guitar', 'kitara', 48), pic('music/violin', 'viulu', 48), pic('music/trumpet', 'trumpetti', 48)], 0),
    C('Minkä linnun varjo tämä on?', () => F.shadow('animals/duck'), [pic('animals/duck', 'ankka', 48), pic('animals/owl', 'pöllö', 48), pic('animals/swan', 'joutsen', 48)], 0),
    C('Minkä astian varjo tämä on?', () => F.shadow('kitchen tools/teapot'), [pic('kitchen tools/kettle', 'vedenkeitin', 48), pic('kitchen tools/mug', 'muki', 48), pic('kitchen tools/teapot', 'teekannu', 48)], 2)],
  'K-068': [
    C('Katso hedelmäruudukkoa. Mikä kuva puuttuu?', () => F.grid3(['fruits/apple', 'fruits/apple', 'fruits/apple', 'fruits/banana', 'fruits/banana', 'fruits/banana', 'fruits/pear', 'fruits/pear', 'fruits/pear'], 5), [pic('fruits/pear', 'päärynä', 42), pic('fruits/apple', 'omena', 42), pic('fruits/banana', 'banaani', 42)], 2),
    C('Katso leluruudukkoa. Mikä kuva puuttuu?', () => F.grid3(['toys/ball', 'toys/car', 'toys/kite', 'toys/ball', 'toys/car', 'toys/kite', 'toys/ball', 'toys/car', 'toys/kite'], 6), [pic('toys/ball', 'pallo', 42), pic('toys/kite', 'leija', 42), pic('toys/car', 'auto', 42)], 0),
    C('Katso eläinruudukkoa. Kuka puuttuu?', () => F.grid3(['animals/cat', 'animals/cat', 'animals/cat', 'animals/duck', 'animals/duck', 'animals/duck', 'animals/pig', 'animals/pig', 'animals/pig'], 1), [pic('animals/pig', 'sika', 42), pic('animals/cat', 'kissa', 42), pic('animals/duck', 'ankka', 42)], 1),
    C('Katso vaateruudukkoa. Mikä kuva puuttuu?', () => F.grid3(['clothing/hat', 'clothing/shirt', 'clothing/shoe', 'clothing/hat', 'clothing/shirt', 'clothing/shoe', 'clothing/hat', 'clothing/shirt', 'clothing/shoe'], 5), [pic('clothing/hat', 'hattu', 42), pic('clothing/shirt', 'paita', 42), pic('clothing/shoe', 'kenkä', 42)], 2)],

  /* ---------- vain vuoden havainnoissa: syksy ---------- */
  'K-066': [
    C('Missä kuvassa koira on laatikon sisällä?', null, [[() => F.place('laatikko', 'animals/dog', 'vieressa'), 'laatikon vieressä'], [() => F.place('laatikko', 'animals/dog', 'sisalla'), 'laatikossa']], 1),
    C('Missä kuvassa pallo on pöydän päällä?', null, [[() => F.place('poyta', 'toys/ball', 'paalla'), 'pöydän päällä'], [() => F.place('poyta', 'toys/ball', 'alla'), 'pöydän alla']], 0),
    C('Missä kuvassa kissa on laatikon vieressä?', null, [[() => F.place('laatikko', 'animals/cat', 'vieressa'), 'laatikon vieressä'], [() => F.place('laatikko', 'animals/cat', 'sisalla'), 'laatikossa']], 0),
    C('Missä kuvassa nalle on tuolin alla?', null, [[() => F.place('tuoli', 'toys/teddy_bear', 'paalla'), 'tuolin päällä'], [() => F.place('tuoli', 'toys/teddy_bear', 'alla'), 'tuolin alla']], 1)],
  'K-035': [
    C('Mikä torni on korkein?', null, [[() => F.tower(3), 'keskimmäinen'], [() => F.tower(2), 'matalin'], [() => F.tower(5), 'korkein']], 2),
    C('Mikä torneista on matalin?', null, [[() => F.tower(4), 'keskimmäinen'], [() => F.tower(2), 'matalin'], [() => F.tower(6), 'korkein']], 1),
    C('Mikä näistä torneista on korkein?', null, [[() => F.tower(6), 'korkein'], [() => F.tower(3), 'matalin'], [() => F.tower(4), 'keskimmäinen']], 0),
    C('Mikä näistä torneista on matalin?', null, [[() => F.tower(5), 'korkein'], [() => F.tower(4), 'keskimmäinen'], [() => F.tower(1), 'matalin']], 2)],
  'K-007': [
    C('Missä on kolme omenaa?', null, [[() => F.many('fruits/apple', 3, 26, 2), '3 omenaa'], [() => F.many('fruits/apple', 5, 26, 2, 3), '5 omenaa'], [() => F.many('fruits/apple', 2, 26, 2), '2 omenaa']], 0),
    C('Missä on viisi palloa?', null, [[() => F.many('toys/ball', 4, 26, 2), '4 palloa'], [() => F.many('toys/ball', 5, 26, 2, 3), '5 palloa'], [() => F.many('toys/ball', 3, 26, 2), '3 palloa']], 1),
    C('Missä on neljä kalaa?', null, [[() => F.many('animals/fish', 5, 26, 2, 3), '5 kalaa'], [() => F.many('animals/fish', 3, 26, 2), '3 kalaa'], [() => F.many('animals/fish', 4, 26, 2), '4 kalaa']], 2),
    C('Missä on viisi kukkaa?', null, [[() => F.many('flowers/tulip', 5, 26, 2, 3), '5 kukkaa'], [() => F.many('flowers/tulip', 4, 26, 2), '4 kukkaa'], [() => F.many('flowers/tulip', 6, 26, 2, 3), '6 kukkaa']], 0)],
  'K-009': [
    C('Kummalla lautasella on enemmän keksejä?', null, [[() => F.inThing('lautanen', 'bakery/cookie', 2), '2 keksiä'], [() => F.inThing('lautanen', 'bakery/cookie', 4, 17), '4 keksiä']], 1),
    C('Kummassa korissa on vähemmän omenoita?', null, [[() => F.inThing('kori', 'fruits/apple', 1), '1 omena'], [() => F.inThing('kori', 'fruits/apple', 3), '3 omenaa']], 0),
    C('Kummassa laatikossa on enemmän palloja?', null, [[() => F.inThing('laatikko', 'toys/ball', 4, 17), '4 palloa'], [() => F.inThing('laatikko', 'toys/ball', 3), '3 palloa']], 0),
    C('Kummalla lautasella on vähemmän mansikoita?', null, [[() => F.inThing('lautanen', 'fruits/strawberry', 4, 17), '4 mansikkaa'], [() => F.inThing('lautanen', 'fruits/strawberry', 2), '2 mansikkaa']], 1)],
  'K-265': [
    C('Kumpi on ympyrä?', null, [[() => F.shape('ympyra'), 'ympyrä'], [() => F.shape('nelio'), 'neliö']], 0),
    C('Mikä on kolmio?', null, [[() => F.shape('ympyra'), 'ympyrä'], [() => F.shape('nelio'), 'neliö'], [() => F.shape('kolmio2'), 'kolmio']], 2),
    C('Kumpi on kolmio?', null, [[() => F.shape('suorakulmio'), 'suorakulmio'], [() => F.shape('kolmio'), 'kolmio']], 1),
    C('Mikä on neliö?', null, [[() => F.shape('kolmio'), 'kolmio'], [() => F.shape('nelio'), 'neliö'], [() => F.shape('ympyra'), 'ympyrä']], 1)],
  /* ---------- talvi ---------- */
  'K-040': [
    C('Mikä keppi on pisin?', null, [[() => F.long('keppi', 160), 'pisin'], [() => F.long('keppi', 132), 'keskipitkä'], [() => F.long('keppi', 104), 'lyhyin']], 0, { col: 1 }),
    C('Mikä kynistä on lyhyin?', null, [[() => F.long('kyna', 128), 'keskipitkä'], [() => F.long('kyna', 160), 'pisin'], [() => F.long('kyna', 100), 'lyhyin']], 2, { col: 1 }),
    C('Mikä nauhoista on pisin?', null, [[() => F.long('nauha', 106), 'lyhyin'], [() => F.long('nauha', 164), 'pisin'], [() => F.long('nauha', 134), 'keskipitkä']], 1, { col: 1 }),
    C('Mikä mato on lyhyin?', null, [[() => F.long('mato', 104), 'lyhyin'], [() => F.long('mato', 162), 'pisin'], [() => F.long('mato', 132), 'keskipitkä']], 0, { col: 1 })],
  'K-017': [
    C('Vilkaise nopeasti. Missä on kuusi pistettä?', null, [[() => F.dots(7), '7'], [() => F.dots(6), '6'], [() => F.dots(4), '4']], 1),
    C('Vilkaise nopeasti. Missä on neljä pistettä?', null, [[() => F.die(5), '5'], [() => F.die(3), '3'], [() => F.die(4), '4']], 2),
    C('Vilkaise nopeasti. Missä on viisi pistettä?', null, [[() => F.dots(5), '5'], [() => F.dots(6), '6'], [() => F.dots(4), '4']], 0),
    C('Vilkaise nopeasti. Missä on kolme pistettä?', null, [[() => F.die(4), '4'], [() => F.die(3), '3'], [() => F.die(2), '2']], 1)],
  'K-070': [
    C('Mikä näistä on ympyrän muotoinen?', null, [pic('kitchen tools/plate', 'lautanen'), pic('classroom/book', 'kirja'), pic('toys/kite', 'leija')], 0),
    C('Mikä näistä on suorakulmion muotoinen?', null, [pic('toys/ball', 'pallo'), pic('around the house/clock', 'kello'), pic('around the house/door', 'ovi')], 2),
    C('Mikä näistä on ympyrän muotoinen niin kuin kolikko?', null, [pic('around the house/door', 'ovi'), pic('around the house/clock', 'kello'), pic('classroom/tablet', 'tabletti')], 1),
    C('Mikä näistä on suorakulmion muotoinen niin kuin paperi?', null, [pic('classroom/tablet', 'tabletti'), pic('kitchen tools/plate', 'lautanen'), pic('toys/ball', 'pallo')], 0)],
  'K-047': [
    C('Katso lintujonoa. Kuka tulee seuraavaksi?', () => F.row([...'abbabb'].map((x) => ({ a: 'animals/owl', b: 'animals/duck' }[x])).concat([null]), 30), [pic('animals/duck', 'ankka', 42), pic('animals/owl', 'pöllö', 42), pic('farm animals/chicken', 'kana', 42)], 1),
    C('Katso soitinjonoa. Mikä tulee seuraavaksi?', () => F.row([...'aabaab'].map((x) => ({ a: 'music/drum', b: 'music/guitar' }[x])).concat([null]), 30), [pic('music/drum', 'rumpu', 42), pic('music/guitar', 'kitara', 42), pic('music/piano', 'piano', 42)], 0),
    C('Katso maatilan eläimiä. Kuka tulee seuraavaksi?', () => F.row([...'abbabb'].map((x) => ({ a: 'farm animals/horse', b: 'animals/sheep' }[x])).concat([null]), 30), [pic('animals/pig', 'sika', 42), pic('animals/sheep', 'lammas', 42), pic('farm animals/horse', 'hevonen', 42)], 2),
    C('Katso työkalujonoa. Mikä tulee seuraavaksi?', () => F.row([...'aabaab'].map((x) => ({ a: 'tools/hammer', b: 'tools/handsaw' }[x])).concat([null]), 30), [pic('tools/handsaw', 'saha', 42), pic('tools/hammer', 'vasara', 42), pic('tools/screwdriver', 'ruuvimeisseli', 42)], 1)],
  'K-022': [
    N('Mikä luku tulee heti kahdeksan jälkeen?', null, [7, 10, 9], 9),
    N('Mikä luku on juuri ennen seitsemää?', null, [8, 6, 5], 6),
    N('Mikä luku tulee heti kuuden jälkeen?', null, [7, 5, 8], 7),
    N('Mikä luku on juuri ennen yhdeksää?', null, [10, 7, 8], 8)],
  /* ---------- kevät ---------- */
  'K-637': [
    N('Kymppiruudukko on täynnä, ja vielä on lisää. Montako palloa on?', () => F.twoTens(12, 24), [12, 2, 13], 12),
    N('Montako palloa kahdessa ruudukossa on yhteensä?', () => F.twoTens(16, 24), [6, 15, 16], 16),
    N('Ylempi ruudukko on täynnä. Montako palloa on yhteensä?', () => F.twoTens(14, 24), [4, 14, 13], 14),
    N('Montako palloa näissä ruudukoissa on?', () => F.twoTens(17, 24), [17, 7, 18], 17)],
  'K-636': [
    C('Missä on kaikkiaan seitsemän palloa?', null, [[() => F.mix(3, 3), '3 ja 3'], [() => F.mix(4, 3), '4 ja 3'], [() => F.mix(6, 2), '6 ja 2']], 1),
    C('Missä on kaikkiaan yhdeksän palloa?', null, [[() => F.mix(5, 3), '5 ja 3'], [() => F.mix(6, 4), '6 ja 4'], [() => F.mix(6, 3), '6 ja 3']], 2),
    C('Missä on kaikkiaan kahdeksan palloa?', null, [[() => F.mix(6, 2), '6 ja 2'], [() => F.mix(4, 3), '4 ja 3'], [() => F.mix(5, 4), '5 ja 4']], 0),
    C('Missä on kaikkiaan kymmenen palloa?', null, [[() => F.mix(6, 3), '6 ja 3'], [() => F.mix(6, 4), '6 ja 4'], [() => F.mix(5, 3), '5 ja 3']], 1)],
  'K-076': [
    N('Montako sivua tällä kuviolla on? Kulje reunaa pitkin.', () => F.shape('viisi', 78), [6, 4, 5], 5),
    N('Kuvio on kallellaan. Montako sivua sillä on?', () => F.shape('kolmio2', 78), [3, 2, 4], 3),
    N('Montako sivua näet tämän kuvion reunalla?', () => F.shape('kuusi2', 78), [5, 6, 4], 6),
    N('Kuvio seisoo kulmallaan. Montako sivua sillä on?', () => F.shape('nelio2', 78), [3, 5, 4], 4)],
  'K-823+': [
    C('Minkä soittimen luona käytiin eniten?', () => F.stacks([['music/drum', 4], ['music/guitar', 2], ['music/piano', 3]]), [pic('music/piano', 'piano', 40), pic('music/drum', 'rumpu', 40), pic('music/guitar', 'kitara', 40)], 1),
    C('Mitä eläintä pihalla nähtiin vähiten?', () => F.stacks([['animals/dog', 3], ['animals/cat', 5], ['animals/rabbit', 2]]), [pic('animals/rabbit', 'kani', 40), pic('animals/cat', 'kissa', 40), pic('animals/dog', 'koira', 40)], 0),
    C('Mitä vihannesta maistettiin eniten?', () => F.stacks([['vegetables/carrot', 6], ['vegetables/tomato', 4], ['vegetables/onion', 1]]), [pic('vegetables/tomato', 'tomaatti', 40), pic('vegetables/onion', 'sipuli', 40), pic('vegetables/carrot', 'porkkana', 40)], 2),
    C('Mitä hedelmää syötiin vähiten?', () => F.stacks([['fruits/apple', 5], ['fruits/banana', 3], ['fruits/pear', 4]]), [pic('fruits/apple', 'omena', 40), pic('fruits/banana', 'banaani', 40), pic('fruits/pear', 'päärynä', 40)], 1)],
};
/** parts the adult watches: the task of form A and of form B (what to look for: scripts/assessments/rubrics/fi.json) */
const WRITE = {
  'K-013': [['kivet', 'Lajittele kivet ja kävyt. Kerro, missä mikäkin on.'], ['palikat', 'Lajittele palikat ja lusikat. Kerro, missä mikäkin on.']],
  'K-011': [['seitseman', 'Ota korista tasan seitsemän käpyä.'], ['kahdeksan', 'Ota korista tasan kahdeksan palikkaa.']],
  'K-641': [['nallet', 'Saako jokainen nalle mukin? Ota selvää.'], ['nuket', 'Saako jokainen nukke lusikan? Ota selvää.']],
  'K-153': [['torni', 'Rakenna palikoista samanlainen talo kuin minulla.'], ['silta', 'Rakenna palikoista samanlainen silta kuin minulla.']],
  'K-154': [['kapy', 'Tee oma jono kävyistä ja kivistä.'], ['lehti', 'Tee oma jono palikoista ja lusikoista.']],
  'K-249': [['kaksi-viisi', 'Piirrä hiekkaan numerot 2 ja 5.'], ['kolme-seitseman', 'Piirrä hiekkaan numerot 3 ja 7.']],
  'K-456': [['kuusi', 'Leikitään piiloa kuudella kivellä. Ensin piilotat sinä, sitten minä.'], ['seitseman', 'Leikitään piiloa seitsemällä kivellä. Ensin piilotat sinä, sitten minä.']],
  'K-639': [['kuusi', 'Jaa kuusi käpyä kahdelle nallelle niin, että molemmat saavat yhtä monta.'], ['kahdeksan', 'Jaa kahdeksan palikkaa kahdelle nukelle niin, että molemmat saavat yhtä monta.']],
  'K-180': [['matto', 'Montako jalkaasi pitkä matto on? Arvioi ja mittaa.'], ['penkki', 'Montako kättäsi pitkä penkki on? Arvioi ja mittaa.']],
  'K-321': [['eteenpain', 'Mikä päivä tänään on? Kerro, mitkä päivät tulevat sen jälkeen.'], ['kortit', 'Mikä päivä oli eilen? Kerro, mitkä päivät tulevat sen jälkeen.']],
  'K-020': [['yksitoista', 'Jatka laskemista luvusta yksitoista ja löydä oikeat kortit.'], ['kaksitoista', 'Jatka laskemista luvusta kaksitoista ja löydä oikeat kortit.']],
  'K-160': [['rata-a', 'Heitä noppaa ja siirrä nappulaa kanssani. Radalla on kaksi punaista ruutua.'], ['rata-b', 'Heitä noppaa ja siirrä nappulaa kanssani. Radalla on kaksi punaista ruutua.']],
  'K-768': [['nelja', 'Katso neljää tavaraa. Mikä niistä katosi?'], ['toiset', 'Katso toisia neljää tavaraa. Mikä niistä katosi?']],
};
/** the right answer of a card moved to another place, so that no observation keeps a pattern: [type, card, place] */
for (const [t, i, to] of [['K-032', 1, 1], ['K-032', 3, 0], ['K-644', 0, 1], ['K-627', 1, 2], ['K-181', 0, 0], ['K-181', 3, 2], ['K-007', 1, 2], ['K-265', 3, 0]]) { const x = T[t][i], [o] = x.o.splice(x.r, 1); x.o.splice(to, 0, o); x.r = to; }
/** the cards of the year stand with the worksheet type the unit's own observation takes (a part of the year is always such a part) */
const HOME = { 'K-066': 'K-064', 'K-035': 'K-032', 'K-007': 'K-002', 'K-009': 'K-008', 'K-265': 'K-368', 'K-040': 'K-037', 'K-017': 'K-018', 'K-070': 'K-368', 'K-047': 'K-046', 'K-022': 'K-021', 'K-076': 'K-075', 'K-636': 'K-454', 'K-823+': 'K-823', 'K-637': 'K-627' }, SET = {};
for (const [k, to] of Object.entries(HOME)) { SET[k] = T[k]; T[to] = T[to].concat(T[k]); delete T[k]; }
for (const k of ['K-443', 'K-451', 'K-135', 'K-139']) SET[k] = T[k].slice(4);
module.exports = { T, WRITE, SET, HOME };
