/**
 * _da-world-k-lys.js: the Danish pages of the børnehaveklasse for the unit about light, dark and sky (dak-nat-lys). The form of an entry:
 * _da-world-k-efteraar.js.
 */
'use strict';
const K = require('./_da-world-k-kit.js'), TH = require('./_sv-p-themes-art.js');
const { SV, V, cell, pic, kies, tabel, oordeel, klopt, orde, alle, teken, vrij, wissel, add, wOf } = K;
add(require('../../../data/sach/da-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ---------------------------------------------------------------- K-898 */
const RUM = [['bamse', 'bamsen'], ['bold', 'bolden'], ['bogen', 'bogen'], ['cykel', 'cyklen'], ['and', 'badeanden']], LYSET = [['lyst', 'et lyst rum'], ['tus', 'et rum med tusmørke'], ['moerkt', 'et mørkt rum']];
add(Object.fromEntries(RUM.flatMap(([d], i) => LYSET.map(([l, w], j) => [`r-${d}-${l}`, [w, `x:kamer#${i * 3 + j}`]]))));
add({ solen: ['solen', 'o:soleil'], natlampe: ['en natlampe', 'g:natlampe'], clygte: ['en cykellygte', 'n:f-voor'], gadelygte: ['en gadelygte', 'm:lyktestolpe'], baal: ['et bål', 'camping/campfire'], });
p('K-898', 'tusmorke', 'Lyst, tusmørke og mørkt: Lyset hjælper os',
  ['Lyt. Hvilket rum er det? Sæt ring om ét rum i hver række.', 'Kommer der lys fra det? Farv den rigtige ring.', 'Det mørkeste er nummer 1. Skriv 1, 2 og 3. Lyt så, og sæt ring om det lys, der passer.'],
  'Barnet undersøger med en lommelygte, hvordan lyset hjælper os med at se, lærer ordene lyst, tusmørke og mørkt og fortæller, hvad der giver lys.', 'Jeg kan fortælle, hvad der giver lys, og hvornår det er mørkt.',
  {
    letop: 'Se aldrig direkte på solen, og lys ikke nogen i øjnene. Bål og stearinlys passer den voksne.',
    lv: [
      { zo: 'Gør rummet mørkt. Tænd først en lille lommelygte og så lyset i loftet. Sig sammen, hvornår det er mørkt, hvornår der er tusmørke, og hvornår det er lyst. Læs spørgsmålet til rækken. Barnet sætter ring om rummet.',
        b: [wissel(...RUM.map((_, c) => kies({ n: 4, h: 690, picMax: 150, namen: false, bank: ['lyst', 'moerkt', 'lyst', 'tus'].map((l, j) => { const [d, w] = RUM[(c + j) % 5]; return { say: l === 'lyst' ? `I hvilket rum kan du bedst se ${w}?` : l === 'moerkt' ? `I hvilket rum er det sværest at se ${w}?` : 'I hvilket rum er der tusmørke?', r: `r-${d}-${l}`, x: LYSET.map(([q]) => q).filter((q) => q !== l).map((q) => `r-${d}-${q}`) }; }) })))], praat: 'Hvad gør du, hvis du vågner om natten og skal tisse?' },
      { zo: 'Læs navnet på billedet. Spørg: Hvis rummet var helt mørkt, ville det her så lyse? Barnet farver én ring i hver række.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 86, kop: [['lys', 'giver lys', 'o:ampoule#1'], ['ikke', 'giver ikke lys', 'o:ampoule#0']], bak: [['solen', 'lampe', 'lommelygte', 'stearinlys', 'baal', 'gadelygte', 'clygte'], ['bogen', 'bold', 'stol', 'krus', 'spejl', 'refleks', 'bamse', 'paraply', 'pung']] })],
        weten: 'Et spejl og en refleks skinner, men de giver ikke selv lys: De sender lampens lys tilbage. Det gør månen også med solens lys. Prøv med en lommelygte i et mørkt hjørne.', praat: 'Hvilke lys ser vi på vej i skole en morgen i december?' },
      { zo: 'Barnet skriver tal under de tre rum fra det mørkeste til det lyseste. Læs så spørgsmålene. Barnet finder det lys, der passer bedst til det, der sker på billedet.',
        b: [orde({ cols: 3, h: 250, nr: true, namen: false, rijen: RUM.map(([d], i) => ({ say: 'Hvilket rum er mørkest? Det er nummer 1.', s: [2, 1, 0].map((j) => ({ w: LYSET[j][1], p: `x:kamer#${i * 3 + j}` })) })) }),
          kies({ n: 3, h: 430, leadW: 180, picMax: 124, free: true, bank: [{ say: 'Det er mørkt, og storebror cykler hjem. Hvad lyser på vejen foran cyklen?', lead: 'n:fietsdonker', r: 'clygte', x: ['stearinlys', 'natlampe', 'spejl'] }, { say: 'Barnet skal sove, men vil ikke have helt mørkt. Hvad tænder vi?', lead: 'x:slaapkamer', r: 'natlampe', x: ['baal', 'clygte', 'solen'] }, { say: 'Barnet leder efter bolden under skabet, og der er mørkt. Hvad er bedst at tage i hånden?', lead: 'x:onderkast', r: 'lommelygte', x: ['baal', 'solen', 'spejl'] }, { say: 'Børnene leger udenfor midt på dagen. Hvor kommer lyset fra?', lead: 's:toboggan', r: 'solen', x: ['gadelygte', 'natlampe', 'lommelygte'] }, { say: 'Vi vil læse i sofaen, men der er tusmørke. Hvad tænder vi?', lead: 'a:saga', r: 'lampe', x: ['gadelygte', 'clygte', 'baal'] }, { say: 'Det bliver aften. Hvad tænder helt af sig selv ude på gaden?', lead: 's:nuitetoiles', r: 'gadelygte', x: ['solen', 'stearinlys', 'natlampe'] }, { say: 'Vi er på lejr, og der er mørkt i teltet. Hvad tager vi i hånden?', lead: 'camping/tent', r: 'lommelygte', x: ['baal', 'gadelygte', 'solen'] }] })],
        weten: 'Tusmørke er den tid, hvor det hverken er helt lyst eller helt mørkt. I december er det lyst i omkring syv timer om dagen i Danmark, og mange børn går i skole, før det er blevet lyst.', praat: 'Kan du se farver, når det næsten er mørkt?' },
    ],
  });

/* ---------------------------------------------------------------- K-967 */
const SKY = [['saks', 'en saks', 'schaar'], ['nogle', 'en nøgle', 'sleutel'], ['cykel', 'en cykel', 'fiets'], ['vandkande', 'en vandkande', 'gieter'], ['paraply', 'en paraply', 'paraplu'], ['ske', 'en ske', 'lepel'], ['gaffel', 'en gaffel', 'vork'], ['and', 'en and', 'eend'], ['kanin', 'en kanin', 'konijn'], ['hammer', 'en hammer', 'hamer'], ['sofa', 'en sofa', 'bank'], ['kam', 'en kam', 'kam']];
add({ sofa: ['en sofa', 'furniture/couch'], and: ['en and', 'farm animals/duck'] });
add(Object.fromEntries(SKY.map(([k, w, d]) => ['s-' + k, ['skyggen af ' + w, 'x:schaduw#' + d]])));
const LEG = [['bamsens', 'ours'], ['andens', 'canard'], ['kaninens', 'lapin']];
p('K-967', 'skygge', 'Skyggeleg med lommelygte',
  ['Hvilken skygge hører til billedet? Sæt ring om én skygge i hver række.', 'Er skyggen på den rigtige side? Sæt ring om tommel op eller tommel ned.', 'Bliver skyggen stor eller lille? Sæt ring om den. Tegn nederst dit eget skyggedyr.'],
  'Barnet laver skygger med hænder og en lommelygte og lægger mærke til, hvilken side skyggen falder på, og hvornår den bliver større eller mindre.', 'Jeg ved, hvordan en skygge bliver til og bliver større.',
  {
    letop: 'Lys aldrig nogen i øjnene med lommelygten.',
    weten: 'En skygge kommer, når noget står i vejen for lyset. Den falder altid på den side, der vender væk fra lampen. Når legetøjet er tæt på lampen, bliver skyggen stor. Er det langt fra lampen, bliver skyggen mindre.',
    lv: [
      { zo: 'Gør rummet mørkt, og lav først en skygge på væggen: en hånd, en saks, en kop. Se på kanten sammen: Hvor er der huller, hvor er der spidser? Barnet sætter ring om den skygge, der har samme form som billedet.',
        b: [kies({ n: 4, h: 690, picMax: 134, leadW: 150, namen: false, bank: SKY.map(([k], i) => ({ say: `Det er ${wOf(k)}. Hvilken skygge hører til?`, lead: K.pOf(k), r: 's-' + k, x: [3, 5, 7, 8].map((d) => 's-' + SKY[(i + d) % SKY.length][0]) })) })], praat: 'Har din skygge øjne? Er der farver i den?' },
      { zo: 'Stil et stykke legetøj på bordet, og lys på det. Hvilken side falder skyggen på? Flyt lampen, og prøv igen. Tommel op: Skyggen er på den rigtige side. Tommel ned: Sådan kan skyggen ikke falde.',
        b: [oordeel({ n: 4, h: 690, bank: LEG.flatMap(([w, f]) => ['g', 'd'].flatMap((s) => ['ok', 'non'].map((q) => ({ p: `s:lampe-${f}-${s}-${q}`, ok: q === 'ok', say: `Se, hvor lampen er. Er ${w} skygge på den rigtige side?` })))) })], praat: 'Hvor skal lampen stå, for at skyggen kommer på den anden side?' },
      { zo: 'Sæt lampen helt tæt på legetøjet og så langt væk. Hvad sker der med skyggen? Den orange streg på billedet viser, hvor langt der er til lampen. Barnet sætter ring om skyggen og tegner nederst et dyr, det selv har lavet med hænderne.',
        b: [kies({ n: 3, k: 2, h: 470, picMax: 138, leadW: 206, namen: false, bank: LEG.flatMap(([, f]) => ['pres', 'loin'].map((d) => ({ say: d === 'pres' ? 'Lampen er tæt på legetøjet. Hvordan bliver skyggen på væggen?' : 'Lampen er langt fra legetøjet. Hvordan bliver skyggen på væggen?', lead: `s:dist-${f}-${d}`, r: [d === 'pres' ? 'en stor skygge' : 'en lille skygge', `o:mur-ombre#${f}.${d === 'pres' ? 'grande' : 'petite'}.${d[0]}`], x: [[d === 'pres' ? 'en lille skygge' : 'en stor skygge', `o:mur-ombre#${f}.${d === 'pres' ? 'petite' : 'grande'}.${d[0]}`]] }))) }), teken({ h: 200 })], praat: 'Kan du lave en ræv eller en fugl med hænderne?' },
    ],
  });

/* ---------------------------------------------------------------- K-997 */
add({ bVest: ['et barn med refleksvest', 'su/barn-vast'], bRefl: ['et barn med refleks', 'su/barn-reflex'], bMork: ['et barn i mørkt tøj', 'su/barn-morkt'], bLys: ['et barn i lyst tøj', 'su/barn-ljust'], rVest: ['en refleksvest', 'a:reflexvast'], rBaand: ['et refleksbånd', 'a:reflexband'], pung: ['en sæk med mønter', 'accessories/purse'] });
const SES = [['bVest', ['bMork', 'bLys'], 'Det er mørkt, og der kommer en bil. Hvem ser føreren bedst?'], ['bRefl', ['bMork', 'bLys'], 'Det er aften, og børnene går hjem sammen med en voksen. Hvem kan man se bedst?'], ['bVest', ['bLys', 'bMork'], 'Klassen går på tur i tusmørke. Hvem kan man se bedst?'], ['bRefl', ['bLys', 'bMork'], 'Det er tidlig morgen og mørkt. Hvem ser cyklisten bedst?'], ['refleks', ['hue', 'bold', 'bogen'], 'Bilens lys rammer de her ting. Hvad lyser op?'], ['rVest', ['troje', 'bukser', 'tshirt'], 'Bilens lys rammer tøjet. Hvad lyser op?'], ['rBaand', ['stromper', 'paraply', 'bamse'], 'Vi lyser med lommelygten på de her ting. Hvad lyser op?'], ['clygte', ['paraply', 'lineal', 'rygsaek'], 'Barnet cykler hjem om aftenen sammen med en voksen. Hvad giver selv lys?']];
/** two children in outline, to draw reflectors on; beside them the two kinds the child may draw */
const refleksboern = ({ h }) => vrij((env) => { const v = SV.noOf(env.ctx), w = 200, kids = [[1, 2], [2, 0], [0, 1], [4, 2], [1, 0]][(v - 1) % 5], box = (k) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;flex-shrink:0;border-style:solid">${TH.outlineKid(k, w - 20, h - 16)}</div>`; return { html: `<div style="display:flex;gap:14px;width:${V}px;height:${h}px;flex-shrink:0;justify-content:space-between">${kids.map(box).join('')}<div style="display:flex;flex-direction:column;gap:10px;width:${V - 2 * w - 28}px">${['refleks', 'rVest'].map((q) => cell(pic(K.pOf(q), 140, Math.floor((h - 10) / 2) - 16), `height:${Math.floor((h - 10) / 2)}px;padding:6px`, 'data-vk-look="1"')).join('')}</div></div>`, words: kids.map((k) => 'barn ' + k) }; });
p('K-997', 'refleks', 'Refleksen lyser, når lyset rammer den',
  ['Hvem eller hvad kan man se bedst i mørke? Sæt ring om ét billede i hver række.', 'Hvad hjælper andre med at se dig i mørke? Sæt ring om tre ting.', 'Er det et godt råd? Sæt ring om en tommel. Tegn så reflekser på børnene.'],
  'Barnet undersøger med en lommelygte, hvordan en refleks lyser op, og lærer, hvor den skal sidde, og hvorfor vi bruger den, når det er mørkt.', 'Jeg ved, hvordan jeg bliver set i mørke, og hvor refleksen skal sidde.',
  {
    weten: 'En refleks giver ikke selv lys: Den sender bilens lys tilbage. Sæt en refleks på hver side af overtøjet, så lavt at bilens lygter rammer den. Reflekser er gode i mørke, regn og tåge.',
    letop: 'Hav et par reflekser liggende i klassen, så ingen behøver at mangle en. Lys ikke nogen i øjnene.',
    lv: [
      { zo: 'Gør rummet mørkt. Lys med lommelygten på en mørk jakke og så på en refleks. Læs spørgsmålet til rækken. Barnet sætter ring om ét billede.',
        b: [kies({ n: 3, k: 3, h: 690, picMax: 176, namen: false, free: true, dubbel: 1, bank: SES.map(([r, x, say], i) => ({ say, r, x, g: i < 4 ? 'barn' : 'ting' + i })) })], praat: 'Hvor sidder refleksen på din jakke eller din taske?' },
      { zo: 'Sæt navn på de ni billeder, og prøv med rigtige ting, hvis I har dem. Barnet sætter ring om tre ting: De lyser op, når bilens lys rammer dem, eller de giver selv lys.',
        b: [alle({ need: 3, n: 9, cols: 3, h: 690, picMax: 150, say: 'Hvilke tre ting hjælper andre med at se dig i mørke?', ja: ['refleks', 'rVest', 'rBaand', 'lommelygte', 'clygte'], nee: ['hue', 'paraply', 'bold', 'bogen', 'bukser', 'troje', 'bamse', 'stol', 'lineal'] })], praat: 'Hvad sker der, når bilens lys rammer refleksen?' },
      { zo: 'Læs rådet, og spørg: Er det et godt råd? Barnet sætter ring om en tommel. Nederst tegner det reflekser på begge børn, lavt og på begge sider.',
        b: [klopt({ n: 3, h: 330, bank: [{ t: 'Der sidder en refleks på hver side af Asgers jakke.', ok: true }, { t: 'Refleksen sidder så lavt, at bilens lys rammer den.', ok: true }, { t: 'På tur i mørke har hvert barn en refleksvest på.', ok: true }, { t: 'Aya bruger også refleks, når hun går sammen med en voksen.', ok: true }, { t: 'Malthe bruger også refleks, når det regner, og når der er tåge.', ok: true }, { t: 'Ella har refleksen i lommen, så den ikke bliver væk.', ok: false, key: 'lyset skal kunne ramme den' }, { t: 'Refleksen lyser helt af sig selv.', ok: false, key: 'der skal lys på den' }, { t: 'Storm behøver ikke refleks, for han kan jo se bilen.', ok: false, key: 'føreren skal også kunne se Storm' }, { t: 'Refleksen sidder under jakken.', ok: false, key: 'lyset skal kunne ramme den' }] }), refleksboern({ h: 330 })], key: 'Reflekserne sidder lavt, en på hver side.', praat: 'Hvilken side kan bilen komme fra?' },
    ],
  });

/* ---------------------------------------------------------------- K-097 */
add({ jorden: ['jorden', 'o:jorden'], maanen: ['månen', 'o:manen'], stjernerne: ['stjernerne', 'o:stjarnor'], vognen: ['Karlsvognen', 'w:karlavagnen'], skyen: ['en sky', 'weather/cloudy'] });
const HIM = [['solen', 'Jeg er den stjerne, der er tættest på jorden, og jeg varmer dig. Hvem er jeg?', ['maanen', 'jorden', 'stjernerne']], ['solen', 'Når jeg står op, bliver det morgen. Hvem er jeg?', ['vognen', 'maanen', 'stjernerne']], ['jorden', 'Jeg har have og skove. Du bor på mig. Hvem er jeg?', ['maanen', 'solen', 'stjernerne']], ['jorden', 'Jeg er rund som en appelsin, og alle mennesker bor på mig. Hvem er jeg?', ['solen', 'maanen', 'vognen']], ['maanen', 'Jeg kredser om jorden. Nogle gange kan du kun se det halve af mig. Hvem er jeg?', ['solen', 'jorden', 'vognen']], ['maanen', 'Mennesker har gået på mig. De kom med en raket. Hvem er jeg?', ['solen', 'stjernerne', 'vognen']], ['stjernerne', 'Vi er rigtig mange. Vi ser små ud, fordi vi er langt væk. Hvem er vi?', ['maanen', 'solen', 'jorden']], ['stjernerne', 'Vi blinker om natten, når der ingen skyer er. Hvem er vi?', ['jorden', 'solen', 'maanen']], ['vognen', 'Jeg er syv stjerner, der ligner en vogn med en lang stang. Hvem er jeg?', ['jorden', 'maanen', 'solen']]];
p('K-097', 'himlen', 'Himlen: solen, jorden, månen og stjernerne',
  ['Lyt til gåden. Hvad er det? Sæt ring om ét billede i hver række.', 'Lyt til gåderne, og sæt ring om billederne. Tegn nederst himlen om dagen og om natten.', 'Lyt. Passer det? Sæt ring om en tommel. Tegn nederst dit eget stjernebillede.'],
  'Barnet genkender solen, jorden, månen og stjernerne ud fra gåder og fortæller, hvad man kan se på himlen om dagen og om natten.', 'Jeg kan fortælle, hvad man ser på himlen dag og nat.',
  {
    zonder: ['stjarna', 'mane'],
    letop: 'Se aldrig direkte på solen, heller ikke med solbriller.',
    weten: 'Solen er en stjerne, og jorden er vores planet. Solen er meget større end jorden, og jorden er større end månen; billederne er altså ikke i rigtig størrelse. Månen kan tit ses om dagen. Karlsvognen kan ses fra Danmark hele året, når det er mørkt og klart.',
    lv: [
      { zo: 'Læs gåden to gange. Barnet hvisker svaret til en kammerat først. Så sætter det ring om billedet.',
        b: [kies({ n: 4, h: 690, picMax: 150, free: true, bank: HIM.filter((_, i) => i % 2 === 0).concat([HIM[3]]).map(([r, say, x]) => ({ say, r, x })) })], praat: 'Hvad kan vi se på himlen lige nu?' },
      { zo: 'Barnet løser først tre gåder. Nederst tegner det himlen om dagen til venstre og himlen om natten til højre.',
        b: [kies({ n: 3, h: 450, picMax: 116, free: true, bank: HIM.filter((_, i) => i % 2 || i === 8).map(([r, say, x]) => ({ say, r, x })) }), teken({ n: 2, h: 230, bij: ['o:ico-apresmidi', 'o:ico-nuit'] })], praat: 'Kan man også se månen om dagen? Kig efter, næste gang himlen er klar.' },
      { zo: 'Læs sætningen to gange. Tommel op: Det passer. Tommel ned: Det passer ikke. Nederst tegner barnet stjerner, sætter streger imellem dem og giver sit stjernebillede et navn.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Solen er en stjerne.', ok: true }, { t: 'Solen er større end jorden.', ok: true }, { t: 'Månen kredser om jorden.', ok: true }, { t: 'Nogle gange kan man se månen om dagen.', ok: true }, { t: 'Solen skinner også, når den er bag skyerne.', ok: true }, { t: 'Stjernerne er der også om dagen, men vi kan ikke se dem.', ok: true }, { t: 'Solen slukker om natten.', ok: false, key: 'jorden drejer rundt' }, { t: 'Månen er større end jorden.', ok: false, key: 'månen er mindre' }, { t: 'Der er kun ti stjerner på himlen.', ok: false, key: 'der er mange flere' }, { t: 'Der vokser skov på månen.', ok: false, key: 'der er sten og støv' }, { t: 'Jorden er flad som en tallerken.', ok: false, key: 'jorden er rund som en bold' }] }), teken({ h: 240 })], praat: 'Hvad ville du tage med til månen?' },
    ],
  });
module.exports = LIST;
