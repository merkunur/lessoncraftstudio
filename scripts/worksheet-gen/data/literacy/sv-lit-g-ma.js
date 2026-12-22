/** sv-lit-g-ma.js — the problems of Batch sv-lit-g (problemlösning, årskurs 2-3). Every number is computed or checked in types/_shared/sv-lit-g-ma.js. git-ignored: git add -f. */
'use strict';

/* G2-961: q = [question, calculation, unit] (can be worked out) · no = questions the text gives no answer to */
const FRAGOR = [
  { t: 'Loppisen', s: 'Moa har 50 kronor. En bok kostar 12 kronor. Ett pussel kostar 20 kronor. Loppisen stänger klockan tre.', q: [['Vad kostar boken och pusslet tillsammans?', '12 + 20', 'kronor'], ['Hur mycket har Moa kvar om hon köper pusslet?', '50 − 20', 'kronor'], ['Hur mycket dyrare är pusslet än boken?', '20 − 12', 'kronor']], no: ['Vilken bok tycker Moa bäst om?', 'Hur många kommer till loppisen?', 'Vem har lagt pusslet förut?'] },
  { t: 'Bullarna', s: 'Klassen bakar 24 bullar. 10 bullar har kanel, och resten har kardemumma. På varje plåt får 12 bullar plats.', q: [['Hur många bullar har kardemumma?', '24 − 10', 'bullar'], ['Hur många plåtar behövs?', '24 / 12', 'plåtar'], ['Hur många bullar blir kvar om klassen äter 18?', '24 − 18', 'bullar']], no: ['Hur lång tid tar det att baka?', 'Vem äter den största bullen?', 'Hur mycket socker går det åt?'] },
  { t: 'Bussen', s: 'På bussen sitter 26 personer. Vid torget går 8 personer av och 5 personer på. Bussen har 40 platser.', q: [['Hur många sitter på bussen efter torget?', '26 − 8 + 5', 'personer'], ['Hur många fler går av än på vid torget?', '8 − 5', 'personer'], ['Hur många platser är lediga före torget?', '40 − 26', 'platser']], no: ['Hur gammal är chauffören?', 'Vart är alla på väg?', 'Hur mycket kostar biljetten?'] },
  { t: 'Biblioteket', s: 'Ali har lånat 6 böcker, och Vera har lånat 9 böcker. Ali lämnar tillbaka 2 böcker. Man får låna 10 böcker var.', q: [['Hur många böcker har Ali kvar?', '6 − 2', 'böcker'], ['Hur många böcker har de lånat tillsammans?', '6 + 9', 'böcker'], ['Hur många böcker till får Vera låna?', '10 − 9', 'bok']], no: ['Vilken bok är tjockast?', 'När stänger biblioteket?', 'Hur många böcker finns i biblioteket?'] },
  { t: 'Odlingen', s: 'I odlingen växer 18 morötter och 12 rädisor. Klassen drar upp 5 morötter. I varje påse får 6 rädisor plats.', q: [['Hur många morötter är kvar i jorden?', '18 − 5', 'morötter'], ['Hur många grönsaker växte där från början?', '18 + 12', 'grönsaker'], ['Hur många påsar behövs till rädisorna?', '12 / 6', 'påsar']], no: ['Hur mycket väger den största moroten?', 'Vem ska vattna i morgon?', 'Hur länge har rädisorna vuxit?'] },
];

/* G3-290: u = the calculation; b + f = the start and the question that fit; fel = a story that needs another calculation; s = the answer sentence with ___ */
const EGNA = [
  { u: '345 + 120', b: 'På tåget sitter 345 personer. I Örebro stiger 120 till på.', f: 'Hur många är de nu?', fel: 'På tåget sitter 345 personer. I Örebro stiger 120 av. Hur många är kvar?', s: 'Det sitter ___ personer på tåget.' },
  { u: '500 − 175', b: 'Klassen har 500 kronor. De köper ett spel för 175 kronor.', f: 'Hur mycket pengar är kvar?', fel: 'Klassen köper ett spel för 500 kronor och ett för 175 kronor. Vad kostar spelen tillsammans?', s: 'Det är ___ kronor kvar.' },
  { u: '6 · 8', b: 'I matsalen står 6 bord. Vid varje bord sitter 8 barn.', f: 'Hur många barn sitter i matsalen?', fel: 'Vid ett bord sitter 6 barn. Vid ett annat sitter 8 barn. Hur många är de tillsammans?', s: 'Det sitter ___ barn i matsalen.' },
  { u: '42 / 7', b: '7 barn delar lika på 42 kulor.', f: 'Hur många kulor får varje barn?', fel: 'I en burk ligger 42 kulor. Ali lägger i 7 till. Hur många kulor blir det?', s: 'Varje barn får ___ kulor.' },
  { u: '260 + 85', b: 'Familjen kör 260 kilometer före lunch och 85 kilometer efter lunch.', f: 'Hur långt kör familjen?', fel: 'Familjen ska köra 260 kilometer. De har 85 kilometer kvar. Hur långt har de kört?', s: 'Familjen kör ___ kilometer.' },
  { u: '3 · 25', b: 'En biljett till badhuset kostar 25 kronor. Vera köper 3 biljetter.', f: 'Vad kostar biljetterna?', fel: 'En biljett kostar 25 kronor. I dag är den 3 kronor billigare. Vad kostar den?', s: 'Biljetterna kostar ___ kronor.' },
  { u: '402 − 398', b: 'Den ena eken är 402 år. Den andra är 398 år.', f: 'Hur många år äldre är den ena eken?', fel: 'Biblioteket har 402 sagoböcker och 398 faktaböcker. Hur många är det tillsammans?', s: 'Den ena eken är ___ år äldre.' },
  { u: '36 / 4', b: '36 elever delas in i 4 lika stora lag.', f: 'Hur många elever blir det i varje lag?', fel: '36 elever spelar brännboll. 4 elever går hem. Hur många är kvar?', s: 'Det blir ___ elever i varje lag.' },
];

/* G2-002: two unknowns a and b. Each try keeps the first condition (b = f(a)); the check column shows the other number.
 * rel: 'mer' b = a + d · 'antal' b = n − a (n things) · 'dubbel' b = 2a ; ck: 'summa' a + b · 'varde' wa·a + wb·b ; mal = what the check must be */
const GISSA = {
  1: [
    { s: 'Sam och Mira har 10 kulor tillsammans. Mira har 2 fler än Sam.', a: 'Sam', b: 'Mira', rel: ['mer', 2], ck: ['summa'], col: 'tillsammans', mal: 10, g: 3 },
    { s: 'Två tal är tillsammans 9. Det ena talet är 1 större än det andra.', a: 'mindre tal', b: 'större tal', rel: ['mer', 1], ck: ['summa'], col: 'tillsammans', mal: 9, g: 5 },
    { s: 'I skålen ligger 11 frukter. Det är 3 fler äpplen än päron.', a: 'päron', b: 'äpplen', rel: ['mer', 3], ck: ['summa'], col: 'tillsammans', mal: 11, g: 2 },
    { s: 'Ali och Ida har 12 klistermärken tillsammans. Ida har 4 fler än Ali.', a: 'Ali', b: 'Ida', rel: ['mer', 4], ck: ['summa'], col: 'tillsammans', mal: 12, g: 5 },
    { s: 'Två tal är tillsammans 14. Det ena talet är 2 större än det andra.', a: 'mindre tal', b: 'större tal', rel: ['mer', 2], ck: ['summa'], col: 'tillsammans', mal: 14, g: 4 },
    { s: 'Leo och Tuva har läst 15 böcker tillsammans. Tuva har läst 5 fler än Leo.', a: 'Leo', b: 'Tuva', rel: ['mer', 5], ck: ['summa'], col: 'tillsammans', mal: 15, g: 6 },
  ],
  2: [
    { s: 'I hagen går hästar och höns. Det är 5 djur och 14 ben.', a: 'hästar', b: 'höns', rel: ['antal', 5], ck: ['varde', 4, 2], col: 'antal ben', mal: 14 },
    { s: 'Två tal är tillsammans 12. Det ena talet är 4 större än det andra.', a: 'mindre tal', b: 'större tal', rel: ['mer', 4], ck: ['summa'], col: 'tillsammans', mal: 12 },
    { s: 'På skolgården står cyklar och trehjulingar. Det är 6 stycken, och de har 14 hjul.', a: 'cyklar', b: 'trehjulingar', rel: ['antal', 6], ck: ['varde', 2, 3], col: 'antal hjul', mal: 14 },
    { s: 'Elsa har 5 mynt. Det är femkronor och tiokronor. De är värda 35 kronor.', a: 'femkronor', b: 'tiokronor', rel: ['antal', 5], ck: ['varde', 5, 10], col: 'kronor', mal: 35 },
    { s: 'Två tal är tillsammans 20. Det ena talet är 6 större än det andra.', a: 'mindre tal', b: 'större tal', rel: ['mer', 6], ck: ['summa'], col: 'tillsammans', mal: 20 },
    { s: 'I hagen går kor och gäss. Det är 6 djur och 16 ben.', a: 'kor', b: 'gäss', rel: ['antal', 6], ck: ['varde', 4, 2], col: 'antal ben', mal: 16 },
  ],
  3: [
    { s: 'I hagen går får och höns. Det är 8 djur och 22 ben.', a: 'får', b: 'höns', rel: ['antal', 8], ck: ['varde', 4, 2], col: 'antal ben', mal: 22 },
    { s: 'En penna och ett sudd kostar 15 kronor tillsammans. Pennan kostar 5 kronor mer än suddet.', a: 'sudd', b: 'penna', rel: ['mer', 5], ck: ['summa'], col: 'tillsammans', mal: 15 },
    { s: 'På parkeringen står bilar och cyklar. Det är 9 stycken, och de har 26 hjul.', a: 'bilar', b: 'cyklar', rel: ['antal', 9], ck: ['varde', 4, 2], col: 'antal hjul', mal: 26 },
    { s: 'En bok och ett bokmärke kostar 60 kronor tillsammans. Boken kostar 40 kronor mer än bokmärket.', a: 'bokmärke', b: 'bok', rel: ['mer', 40], ck: ['summa'], col: 'tillsammans', mal: 60 },
    { s: 'Spindlar har 8 ben, och myror har 6 ben. Det är 7 djur och 46 ben.', a: 'spindlar', b: 'myror', rel: ['antal', 7], ck: ['varde', 8, 6], col: 'antal ben', mal: 46 },
    { s: 'Två tal är tillsammans 30. Det ena talet är dubbelt så stort som det andra.', a: 'mindre tal', b: 'större tal', rel: ['dubbel'], ck: ['summa'], col: 'tillsammans', mal: 30 },
  ],
};

/* G3-006: s, a = the answer (words), t = two strategies that fit, v = the way */
const STRAT = {
  1: [
    { s: 'En rabatt är 6 meter lång. Det står en blomma varje meter, också i båda ändarna. Hur många blommor är det?', a: '7 blommor', t: [0, 1], v: 'Rita: på 6 meter blir det 6 mellanrum och därför 7 blommor.' },
    { s: 'Fem barn hälsar på varandra. Alla tar i hand med alla en gång. Hur många handslag blir det?', a: '10 handslag', t: [0, 2], v: '4 + 3 + 2 + 1 = 10' },
    { s: 'En snigel kryper uppför en mur som är 5 meter. Varje dag kryper den 2 meter upp. Varje natt glider den 1 meter ner. Vilken dag når den toppen?', a: 'dag 4', t: [0, 2], v: 'Efter dag 1, 2 och 3 är den på 2, 3 och 4 meter. Dag 4 börjar den på 3 meter och når 5.' },
    { s: 'Nora klipper ett rep i 4 lika långa bitar. Hur många gånger klipper hon om hon klipper av en bit i taget?', a: '3 gånger', t: [0, 1], v: 'Rita repet: 3 klipp ger 4 bitar.' },
    { s: 'En buss går var femtonde minut. Den första går klockan 8.00. Hur många bussar har gått när bussen klockan 9.00 har åkt?', a: '5 bussar', t: [0, 2], v: '8.00, 8.15, 8.30, 8.45, 9.00' },
    { s: 'Ett staket är 10 meter långt. Det står en stolpe varannan meter, också i båda ändarna. Hur många stolpar är det?', a: '6 stolpar', t: [0, 1], v: '10 / 2 = 5 mellanrum, och då blir det 6 stolpar.' },
  ],
  2: [
    { s: 'Ella tänker på ett tal. Hon lägger till 6 och dubblar sedan. Det blir 30. Vilket tal tänkte hon på?', a: '9', t: [3, 1], v: '30 / 2 = 15, 15 − 6 = 9' },
    { s: 'Ada har 20 kronor och sparar 15 kronor varje vecka. Efter hur många veckor har hon 95 kronor?', a: 'efter 5 veckor', t: [2, 3], v: '20, 35, 50, 65, 80, 95' },
    { s: 'Vera ger bort hälften av sina kulor. Sedan ger hon bort 3 till. Då har hon 7 kvar. Hur många hade hon från början?', a: '20 kulor', t: [3, 1], v: '7 + 3 = 10, 2 · 10 = 20' },
    { s: 'Leo läser 2 sidor den första dagen, 4 den andra, 6 den tredje och så vidare. Boken har 42 sidor. Hur många dagar tar den?', a: '6 dagar', t: [2, 1], v: '2 + 4 + 6 + 8 + 10 + 12 = 42' },
    { s: 'Mira har 8 mynt. Det är femkronor och tiokronor. De är värda 55 kronor. Hur många har hon av varje sort?', a: '5 femkronor och 3 tiokronor', t: [1, 2], v: '5 · 5 + 3 · 10 = 55' },
    { s: 'Filmen slutar klockan 16.10. Den är 90 minuter lång, och före filmen är det 10 minuters reklam. När börjar reklamen?', a: 'klockan 14.30', t: [3, 0], v: '90 + 10 = 100 minuter är 1 timme och 40 minuter. 16.10 minus 1.40 är 14.30.' },
  ],
  3: [
    { s: '24 elever ska på teater. En biljett kostar 30 kronor, och bussen kostar 200 kronor. Vad kostar allt tillsammans?', a: '920 kronor', v: '24 · 30 = 720, 720 + 200 = 920' },
    { s: 'Tuva köper 3 häften för 15 kronor styck. Hon betalar med en hundralapp. Hur mycket får hon tillbaka?', a: '55 kronor', v: '3 · 15 = 45, 100 − 45 = 55' },
    { s: 'En bonde har 96 ägg. Hon packar 12 ägg i varje kartong och säljer 5 kartonger. Hur många kartonger har hon kvar?', a: '3 kartonger', v: '96 / 12 = 8, 8 − 5 = 3' },
    { s: 'Sam har 40 kort. Han får 3 paket med 8 kort i varje och ger bort 14 kort. Hur många kort har han då?', a: '50 kort', v: '3 · 8 = 24, 40 + 24 − 14 = 50' },
    { s: 'Ett tåg har 4 vagnar med 60 platser i varje. 185 platser är upptagna. Hur många platser är lediga?', a: '55 platser', v: '4 · 60 = 240, 240 − 185 = 55' },
    { s: 'Tre vänner delar lika på notan. De har ätit pizza för 96 kronor och glass för 24 kronor. Hur mycket betalar var och en?', a: '40 kronor', v: '96 + 24 = 120, 120 / 3 = 40' },
  ],
};
const ORIM = [
  { s: '28 barn ska åka minibuss. I varje buss får 8 barn plats. Hur många bussar behövs?', f: '3 bussar', r: 'Tre bussar räcker bara till 24 barn. Det behövs 4 bussar.' },
  { s: 'Ett pennfodral kostar 45 kronor. Ali betalar med en hundralapp. Hur mycket får han tillbaka?', f: '145 kronor', r: 'Han kan inte få tillbaka mer än han betalade. Rätt svar är 55 kronor.' },
  { s: 'Elsa är 9 år. Hennes mamma är 4 gånger så gammal. Hur gammal är mamma?', f: '13 år', r: 'En mamma kan inte vara 4 år äldre än sitt barn. Rätt svar är 36 år.' },
];
const SNAMN = ['rita', 'pröva', 'göra en tabell', 'börja bakifrån'];

/* G3-007: [statement, 0 alltid | 1 ibland | 2 aldrig, the reason (ibland: an example and a counterexample)] */
const PAST = {
  1: [
    ['Ett jämnt tal plus ett jämnt tal blir ett jämnt tal.', 0, 'till exempel 4 + 6 = 10'], ['En triangel har fyra hörn.', 2, 'en triangel har alltid tre hörn'], ['En fyrhörning är en kvadrat.', 1, 'en kvadrat är det, men en avlång rektangel är det inte'], ['Ett tal i tians tabell slutar på 0.', 0, 'till exempel 7 · 10 = 70'],
    ['Ett tal som slutar på 5 är större än 50.', 1, '75 är det, men 15 är det inte'], ['Ett tal gånger 1 blir samma tal.', 0, 'till exempel 8 · 1 = 8'], ['Ett tal i tvåans tabell slutar på 5.', 2, 'talen i tvåans tabell är jämna'], ['En månad har 30 dagar.', 1, 'april har det, men maj har 31'],
  ],
  2: [
    ['Ett udda tal plus ett jämnt tal blir ett jämnt tal.', 2, 'svaret blir udda, till exempel 3 + 4 = 7'], ['Om man dubblar ett heltal blir svaret större än 10.', 1, 'dubbelt av 8 är 16, men dubbelt av 3 är 6'], ['Man kan byta plats på talen i en addition och få samma svar.', 0, 'till exempel 2 + 7 = 7 + 2'], ['Ett udda tal plus ett udda tal blir ett jämnt tal.', 0, 'till exempel 3 + 5 = 8'],
    ['Ett tresiffrigt tal är större än ett tvåsiffrigt tal.', 0, 'det minsta tresiffriga talet är 100, det största tvåsiffriga är 99'], ['En rektangel har fyra lika långa sidor.', 1, 'en kvadrat har det, men en avlång rektangel har det inte'], ['Hälften av ett jämnt tal är ett jämnt tal.', 1, 'hälften av 8 är 4, men hälften av 6 är 3'], ['En cirkel har hörn.', 2, 'kanten på en cirkel är rund hela vägen'],
  ],
  3: [
    ['Man kan byta plats på talen i en subtraktion och få samma svar.', 1, '5 − 5 går bra, men 7 − 3 och 3 − 7 är inte lika'], ['Summan av två tal är större än båda talen.', 1, '3 + 4 = 7 är det, men 5 + 0 = 5 är inte större än 5'], ['Ett tal i fyrans tabell är ett jämnt tal.', 0, 'till exempel 3 · 4 = 12 och 7 · 4 = 28'], ['Summan av tre tal i rad, till exempel 4, 5 och 6, går jämnt att dela med 3.', 0, '4 + 5 + 6 = 15 och 15 / 3 = 5; flytta en från det största talet till det minsta, så blir alla tre lika'], ['Ett tresiffrigt tal minus ett tvåsiffrigt tal blir ett tresiffrigt tal.', 1, '500 − 20 = 480 stämmer, men 105 − 20 = 85 gör det inte'], ['Ett udda tal går att dela i två lika stora heltal.', 2, 'det blir alltid 1 över, till exempel 7 = 3 + 3 + 1'], ['Ett tal delat med 1 blir 1.', 1, '1 / 1 = 1, men 6 / 1 = 6'],
  ],
};

/* G3-008 */
const FYRA1 = [[[24, 13], [30, 12], [8, 7]], [[32, 15], [20, 7], [9, 6]], [[41, 26], [25, 9], [7, 5]], [[13, 25], [28, 14], [8, 5]], [[35, 12], [30, 16], [9, 8]]];
// [groups a·b] [grid a·b] [division t/n] [division t/n]; no total comes twice on a copy
const FYRA2 = [[[3, 4], [2, 5], [15, 3], [8, 4]], [[2, 6], [3, 7], [20, 4], [9, 3]], [[4, 3], [4, 4], [14, 2], [18, 3]], [[5, 3], [2, 8], [20, 5], [12, 2]], [[3, 6], [4, 5], [16, 4], [10, 2]]];
const FYRA3 = [['4 · 6', '20 / 5'], ['3 · 8', '18 / 3'], ['5 · 4', '24 / 4'], ['6 · 3', '16 / 2'], ['7 · 2', '30 / 5']];
const SAK = [['påsar', 'kulor', 'påse'], ['burkar', 'pärlor', 'burk'], ['askar', 'pennor', 'ask'], ['korgar', 'äpplen', 'korg'], ['lådor', 'bollar', 'låda']];

// the fourth and fifth text of each pool
const MER = require('./sv-lit-g-4.js');
ORIM.push(...MER.ORIM);
module.exports = { FRAGOR, EGNA, GISSA, STRAT, ORIM, SNAMN, PAST, FYRA1, FYRA2, FYRA3, SAK };
