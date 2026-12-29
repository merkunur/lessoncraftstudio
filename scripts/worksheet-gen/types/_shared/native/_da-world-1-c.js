/**
 * _da-world-1-c.js: 1. klasse, vinteren (dyrene, foderbrættet, sporene, tøjet) og lys og lyd.
 */
'use strict';
const D = require('./_da-world-1-art.js');
module.exports = (K) => {
  const P = [], JN = ['ja', 'nej'];

  P.push({ id: 'G1-753', per: 2, title: 'Dyrene om vinteren: Hvem sover, og hvem er vågen?', but: 'Fortælle, hvordan danske dyr klarer vinteren.',
    ins: ['Sover dyret, eller er det vågent om vinteren? Sæt kryds. Tegn.', 'Sover dyret, eller er det vågent? Sæt kryds. Hvad gør det? Træk streger.', 'Hvem er det? Skriv. Rigtigt eller forkert? Sæt ring om. Skriv om et dyr.'],
    how: 'Leg dyrene: Pindsvinet ruller sig sammen under bladene, egernet henter en nød, og rådyret spiser knopper. De andre gætter, hvem det er.',
    know: 'Pindsvin og flagermus går i dvale: Kroppen bliver kold, og hjertet slår meget langsomt. Man siger også, at de går i hi. Egernet går ikke i dvale. Det henter mad fra sit forråd. Rådyr, ræv og hare får tyk vinterpels.',
    safe: 'Finder I et pindsvin eller en rede, så lad dyret være i fred.',
    lv: (lv, c) => {
      const sov = [['forest creatures/hedgehog', 'pindsvin'], ['animals/bat', 'flagermus'], ['P:groda', 'tudse']], vaag = [['su/hare', 'hare'], ['animals/fox', 'ræv'], ['su/radjur', 'rådyr'], ['su/ekorre', 'egern']];
      const goer = [['su/hare', 'haren', '', 'hopper på marken i tyk vinterpels'], ['su/ekorre', 'egernet', '', 'spiser nødder fra sit forråd'], ['animals/bat', 'flagermusen', '', 'hænger stille i dvale'], ['forest creatures/hedgehog', 'pindsvinet', '', 'ligger i hi under blade'], ['animals/fox', 'ræven', '', 'jager mus hele vinteren'], ['w:talgoxe', 'musvitten', '', 'spiser frø på foderbrættet']];
      const hvem = [['su/hare', 'Jeg har lange ører og er vågen:', 'hare'], ['forest creatures/hedgehog', 'Jeg har pigge og er i hi:', 'pindsvin'], ['animals/fox', 'Jeg jager mus om vinteren:', 'ræv'], ['su/ekorre', 'Jeg har gemt nødder:', 'egern'], ['su/radjur', 'Jeg spiser knopper i skoven:', 'rådyr']];
      const ja = ['Pindsvinet går i hi om vinteren.', 'Ræven er vågen hele vinteren.', 'Egernet samler mad om efteråret.', 'Rådyret får tyk vinterpels.', 'Flagermusen går i dvale.'], nej = ['Rådyret går i dvale.', 'Pindsvinet leger i sneen hele vinteren.', 'Ræven flyver til Afrika om vinteren.', 'Haren gemmer nødder til vinteren.', 'Flagermusen fanger myg juleaften.'];
      const h = 'Sover dyret, eller er det vågent om vinteren? Sæt kryds.';
      if (lv === 1) return [c.tri(h, [['o:manen', 'sover'], ['o:sol', 'er vågent']], [sov, vaag], 5, { min: 60, max: 78 }), c.dessine(c.un(['Tegn et pindsvin i sit hi.', 'Tegn et egern og dets forråd.', 'Tegn et rådyr i vinterskoven.', 'Tegn en ræv på jagt.', 'Tegn et dyr om vinteren.']), '', { min: 140, max: 260 })];
      if (lv === 2) return [c.tri(h, ['sover', 'er vågent'], [sov, vaag], 4, { min: 56, max: 66, table: true }), c.relie('Hvad gør dyret om vinteren? Træk streger.', goer, 4, { min: 56, max: 72, lw: 240, rw: 340 })];
      return [c.mots('Hvem er det? Skriv.', hvem, 3, { min: 60, max: 74 }), c.vf('Rigtigt eller forkert? Sæt ring om.', ja, nej, 4, { min: 42, max: 52 }), c.ecris('Vælg et dyr. Hvad gør det om vinteren?', 2, 'Om vinteren')];
    } });

  P.push({ id: 'G1-957', per: 2, title: 'Fuglene på foderbrættet', but: 'Kende fuglene på foderbrættet og tælle dem.',
    ins: ['Tæl fuglene, og skriv tallet. Hvad giver vi dem? Sæt kryds.', 'Tæl fuglene, og skriv tallet. Hvilken fugl er det? Sæt kryds.', 'Skriv fuglens navn. Rigtigt eller forkert? Sæt ring om. Skriv, hvad I så.'],
    how: 'Hæng et foderbræt op tæt på vinduet. Tæl fuglene i ti minutter hver dag, og skriv op, hvor mange I så på én gang af hver slags.',
    know: 'Musvitten har sort hoved og en sort stribe ned over maven. Blåmejsen er mindre og har blå isse. Skaden er sort og hvid med lang hale. Gråspurven bor tæt på huse og gårde.',
    safe: 'Gør foderbrættet rent tit, så fuglene ikke smitter hinanden. Giv ikke salt eller muggen mad. Vask hænder bagefter.',
    lv: (lv, c) => {
      const B = { talgoxe: ['musvit', 'w:talgoxe', 'musvitter'], blames: ['blåmejse', 'P:blames', 'blåmejser'], spurv: ['gråspurv', '!graspurv', 'gråspurve'], skade: ['skade', '!skjaere', 'skader'] }, val = c.prends(Object.keys(B), 3), tal = [[3, 1, 2], [1, 4, 2], [2, 3, 1], [4, 2, 1], [2, 1, 4]][(c.no - 1) % 5];
      const billede = { ...c.grand('Se på fuglene på foderbrættet.', 'foderbraet', [600, 260], () => D.foderbraet(K, val.map((v, i) => [B[v][1], tal[i]]), c.no), { min: lv === 1 ? 250 : 220, max: 275, words: [val.join(), tal.join()] }), plain: true };
      const taelle = c.lettres('Tæl fuglene på hele billedet. Skriv tallet.', val.map((v, i) => [B[v][2], String(tal[i]), B[v][0], B[v][1]]), { cols: 3, min: 62, max: 80 });
      const ja = [['w:talgboll', 'fedtkugle'], ['su/sonnenblumenkerne', 'solsikkefrø'], ['fruits/apple', 'æble'], ['su/notter', 'nødder uden salt']], nej = [['w:mogligt', 'muggent brød'], ['w:chips', 'chips'], ['At the Supermarket/candy', 'slik'], ['!saltnotter', 'saltede nødder']];
      const q = [['Jeg har gul mave med en sort stribe.', 'musvit', ['skade', 'gråspurv']], ['Jeg er sort og hvid og har lang hale.', 'skade', ['blåmejse', 'musvit']], ['Jeg er lille og har blå isse.', 'blåmejse', ['skade', 'gråspurv']], ['Jeg er brun og grå og bor tæt på huse.', 'gråspurv', ['blåmejse', 'skade']]];
      if (lv === 1) return [billede, taelle, c.coche('Hvad giver vi fuglene? Sæt to krydser.', ja, nej, 2, 2, { cols: 2, min: 92, max: 130 })];
      if (lv === 2) return [billede, taelle, c.q('Hvilken fugl er jeg? Læs, og sæt kryds.', q, 2)];
      return [c.mots('Hvilken fugl er det? Skriv navnet.', Object.values(B).map(([n, f]) => [f, '', n]), 4, { cols: 2, min: 62, max: 76 }), c.vf('Rigtigt eller forkert? Sæt ring om.', ['Et beskidt foderbræt kan gøre fuglene syge.', 'Musvitten er her hele vinteren.', 'Solsikkefrø er god fuglemad.', 'Fuglene har brug for mad, når det er koldt.'], ['Salt er godt for fuglene.', 'Skaden flyver til Afrika om vinteren.', 'Muggent brød er god fuglemad.', 'Blåmejsen sover hele vinteren.'], 4, { min: 42, max: 52 }), c.ecris('Hvilke fugle har I set i skolegården? Skriv.', 2, 'Vi har set')];
    } });

  P.push({ id: 'G1-772', per: 2, title: 'Spor i mudder og sne: Hvem har gået her?', but: 'Kende spor fra dyr og læse, hvad de fortæller.',
    ins: ['Hvem har lavet sporet? Træk streger. Tegn et spor.', 'Hvem har lavet sporet? Træk streger. Læs om sporet, og sæt kryds.', 'Hvem har lavet sporet? Skriv. Læs, og sæt kryds. Tegn, og skriv.'],
    how: 'Gå ud, når jorden er blød, og led efter spor på en sti eller i kanten af en vandpyt. Lav først jeres egne: Gå, hop og løb. Hvordan ændrer sporet sig?',
    know: 'Når haren hopper, lander de lange bagfødder foran forfødderne. Rådyret har klove, som laver to aflange mærker. Hund og ræv har begge fire tæer med kløer. Rævens spor er smallere og står tit på en lige linje.',
    safe: 'Følg kun sporet et lille stykke, og vend så om. Dyrene skal have ro, især om vinteren.',
    lv: (lv, c) => {
      const RR = [['j:jalki-hare', 'su/hare', 'hare', 'haren'], ['s:sorkanjaljet', 'su/raadyr-hun', 'rådyr', 'rådyret'], ['j:jalki-varis', '!varis', 'krage', 'kragen'], ['j:jalki-koira', 'animals/dog', 'hund', 'hunden']], par = RR.map(([a, d, n, b]) => [a, '', d, n, `${b}s spor`, n]);
      const q = [['To lange mærker er foran, og to små er bagved.', 'hare', ['rådyr', 'krage']], ['Hvert mærke har to halvdele fra en klov.', 'rådyr', ['hund', 'hare']], ['Tre tæer peger fremad, og én peger bagud.', 'krage', ['hare', 'hund']], ['Hvert mærke har en stor trædepude og fire tæer.', 'hund', ['rådyr', 'krage']]];
      const nv = RR.map(([a, , n]) => [a, '', n]), felt = c.un(['Tegn et spor i mudderet.', 'Tegn et spor i sneen.', 'Tegn et spor på stranden.', 'Tegn to spor, der mødes.', 'Tegn sporet fra et dyr, der hopper.']);
      const h = 'Hvem har lavet sporet? Træk streger.';
      if (lv === 1) return [c.relie(h, par, 4, { min: 76, max: 100, lw: 200, rw: 300 }), c.dessine(c.un(['Tegn sporet fra din egen sko.', 'Tegn sporet fra en støvle.', 'Tegn sporet fra din bare fod.', 'Tegn sporene, når du hopper på ét ben.', 'Tegn sporet fra en cykel.']), '', { min: 170, max: 260 })];
      if (lv === 2) return [c.relie(h, par, 4, { min: 66, max: 84, lw: 200, rw: 300 }), c.q('Læs om sporet. Hvem har gået her? Sæt kryds.', q, 2)];
      return [c.mots('Hvem har lavet sporet? Skriv dyrets navn.', nv, 4, { cols: 2, min: 66, max: 80 }), c.q('Læs om sporet. Hvem har gået her? Sæt kryds.', q, 1), c.dessine(felt, '', { min: 110, max: 200 }), c.ecris('Hvem har gået der? Hvor skal den hen?', 2, '')];
    } });

  P.push({ id: 'G1-042', per: 2, title: 'En våd vinterdag: tøj i flere lag', but: 'Vælge tøj i tre lag, der passer til en våd og kold dag.',
    ins: ['3 grader og regn. Hvad tager barnet på? Sæt kryds. Skriv 1, 2 og 3.', 'Passer det til en våd vinterdag? Sæt ring om. Hvilket lag? Sæt kryds.', 'Hvilket lag er det? Sæt kryds. Hvad gør du? Sæt kryds. Skriv.'],
    how: 'Læg tøj på gulvet, og lav tre bunker: inderst, i midten og yderst. Se så på vejret, og find ud af, hvad I skal bruge i dag.',
    know: 'Det inderste lag er tæt på huden og holder den tør. Det midterste lag varmer. Det yderste lag holder vind og regn ude. Mellem lagene er der luft, og luften holder på varmen. Vådt tøj gør, at man hurtigt fryser.',
    safe: 'En halsedisse er mere sikker end et halstørklæde, når børnene leger på legepladsen. Skolen har gerne ekstra vanter og sokker. Sig ikke højt, hvem der mangler tøj.',
    lv: (lv, c) => {
      const vin = [['w:regnstall', 'regntøj'], ['w:mossvant', 'hue og vanter'], ['!villasukat', 'uldsokker'], ['w:stovlar', 'gummistøvler'], ['w:stickad', 'en varm trøje']], som = [['w:keps', 'kasket'], ['w:shorts', 'shorts'], ['w:sandaler', 'sandaler'], ['clothing/swimsuit', 'badedragt']];
      const ind = [['!kerrasto', 'uldundertøj'], ['w:linne', 'undertrøje']], mid = [['w:stickad', 'striktrøje'], ['clothing/hoodie', 'hættetrøje']], yd = [['w:regnstall', 'regntøj'], ['g:flyverdragt', 'flyverdragt'], ['clothing/coat', 'vinterjakke']];
      const lag = (n, a, b) => c.tri('Hvilket lag er det? Sæt kryds.', ['inderst', 'i midten', 'yderst'], [ind, mid, yd], n, { min: a, max: b, colW: 104 });
      if (lv === 1) { const [x, y, z] = c.un([[0, 0, 0], [1, 1, 1], [0, 1, 0], [1, 0, 2], [0, 0, 1]]), navn = c.un(['Alma', 'Noah', 'Amina', 'Emil', 'Sofia']); return [c.coche(`Der er 3 grader, og det regner. Hvad tager ${navn} på? Sæt fire krydser.`, vin, som, 4, 2, { cols: 3, min: 190, max: 260 }), c.ordre('Hvad tager man på først? Skriv 1, 2 og 3.', [ind[x], mid[y], yd[z]], { min: 150, max: 220 })]; }
      if (lv === 2) return [c.vf('Passer det til en våd og kold vinterdag? Sæt ring om.', vin, som, 4, { labels: JN, min: 54, max: 70 }), lag(4, 54, 68)];
      const q = [['Vanterne er blevet våde. Hvad gør du?', 'Jeg tager tørre vanter på.', ['Jeg leger videre med våde vanter.', 'Jeg gemmer dem våde i skabet.']], ['Du sveder, fordi du løber. Hvad gør du?', 'Jeg tager et lag af.', ['Jeg tager et lag mere på.', 'Jeg lukker jakken helt til.']], ['Støvlerne klemmer tæerne. Hvad gør du?', 'Jeg siger det til en voksen.', ['Jeg tager et par sokker mere på.', 'Jeg siger det ikke til nogen.']], ['Det blæser og regner. Hvad skal være yderst?', 'regntøjet', ['uldsokkerne', 'undertrøjen']]];
      return [lag(4, 54, 62), c.q('Hvad gør du? Sæt kryds.', q, 1, { stack: true }), c.ecris('Hvad er godt at have på en kold vinterdag? Skriv om alle lag.', 2, 'Inderst er det godt med')];
    } });

  P.push({ id: 'G1-629', replaces: true, per: 2, title: 'Kighullet: Kan man se i mørke?', but: 'Undersøge med en kasse, om øjnene har brug for lys.',
    ins: ['Kan du se, hvad der er i kassen? Sæt ring om. Kig, og tegn.', 'Kig to gange, og tegn. Rigtigt eller forkert? Sæt ring om. Skriv.', 'Skriv 1, 2, 3 og 4. Lav forsøget, og tegn. Skriv, hvorfor.'],
    how: 'Lav et lille kighul i enden af en skoæske og en klap i låget. Læg et stykke legetøj i æsken. Kig først med klappen lukket og derefter med klappen åben.',
    know: 'Vi ser en ting, når der kommer lys fra den og ind i øjet. I helt mørke kan man ikke se noget, heller ikke selv om man venter længe. I svagt lys kan øjet vænne sig til mørket, fordi der stadig er lidt lys.',
    safe: 'Lys aldrig nogen i øjnene med en lommelygte. Er et barn bange for mørke, så lad klappen stå åben.',
    lv: (lv, c) => {
      const ja = [['c:lada1', 'Klappen er åben.'], ['w:ficklampa', 'Der er en tændt lygte i kassen.'], ['o:lampa', 'Lampen lyser ind i kassen.']], nej = [['c:lada0', 'Klappen er lukket.'], ['P:lada', 'Hullerne er lukket med tape.'], ['w:dorr', 'Kassen står i et mørkt skab.']];
      const teg = (a, b) => (c.no % 2 ? c.dessine('Kig i hullet. Hvad ser du? Tegn.', ['klappen er lukket', 'klappen er åben'], { min: a, max: b }) : c.dessine('Læg en ny ting i kassen. Hvad ser du nu? Tegn.', ['klappen er lidt åben', 'klappen er helt åben'], { min: a, max: b }));
      const r = ['Jeg skal bruge lys for at se.', 'En lommelygte hjælper mig med at se.', 'Om dagen kommer lyset fra solen.', 'En kat skal også bruge lidt lys for at se.'], f = ['Uden lys kan jeg stadig se farver.', 'Der kommer lys ud af øjnene som fra en lampe.', 'Et spejl laver selv lys.', 'Uden lys kan jeg se, når jeg venter længe.'];
      if (lv === 1) return [c.vf('Kan du se, hvad der er i kassen? Sæt ring om.', ja, nej, 4, { labels: JN, min: 60, max: 80 }), teg(190, 300)];
      if (lv === 2) return [teg(190, 270), c.vf('Rigtigt eller forkert? Sæt ring om.', r, f, 4, { min: 44, max: 54 }), c.ecris('Hvornår kunne du se tingen i kassen? Skriv.', 1, 'Jeg kunne se den, da')];
      const T = c.no % 2 ? [['toys/teddy_bear', 'Jeg lægger en bamse i kassen.'], ['c:lada0', 'Jeg lukker klappen og kigger.'], ['c:lada1', 'Jeg åbner klappen og kigger igen.'], ['classroom/pencil', 'Jeg tegner det, jeg så.']] : [['toys/ball', 'Jeg lægger en bold i kassen.'], ['c:lada0', 'Klappen er lukket. Alt er mørkt.'], ['c:lada1', 'Jeg åbner. Nu ser jeg bolden.'], ['classroom/pencil', 'Jeg tegner bolden.']];
      return [c.ordre('Hvordan laver man forsøget? Skriv 1, 2, 3 og 4.', T, { cols: 4, min: 150, max: 180 }), teg(170, 230), c.ecris(c.no % 2 ? 'Hvorfor kunne du ikke se noget, da klappen var lukket?' : 'Hvornår kunne du bedst se tingen? Hvorfor?', 2, c.no % 2 ? 'Jeg kunne ikke se noget, fordi' : 'Jeg så den bedst, da')];
    } });

  P.push({ id: 'G1-630', replaces: true, per: 2, title: 'Går lyset igennem?', but: 'Prøve, hvad lyset kan gå igennem, og fortælle, hvad jeg så.',
    ins: ['Går lyset igennem? Sæt ring om. Prøv med en lygte, og sæt kryds.', 'Prøv med en lygte. Sæt kryds ved det, du så. Hvad er rigtigt? Sæt kryds.', 'Gæt først. Prøv med en lygte, og sæt kryds. Skriv om forsøget.'],
    how: 'Lys på tingen med en lommelygte, og hold et hvidt papir bagved. Kommer der meget lys på papiret, lidt lys eller slet intet lys?',
    know: 'Klart glas lader næsten alt lyset gå igennem. Madpapir lader lidt lys komme igennem, og tykt karton stopper lyset. Når lyset bliver stoppet, kommer der en skygge bag tingen.',
    safe: 'Lys aldrig nogen i øjnene.',
    lv: (lv, c) => {
      const T = [['su/glas', 'et glas'], ['!matpapir', 'madpapir'], ['P:lada', 'karton'], ['su/aluminiumrulle', 'sølvpapir'], ['P:tygbit', 'tyndt stof'], ['w:kasse', 'en plastpose']];
      const ja = [['around the house/window', 'en ren rude'], ['su/glas', 'et tomt glas'], ['2:skyddsglas', 'beskyttelsesbriller']], nej = [['w:dorr', 'en trædør'], ['classroom/book', 'en tyk bog'], ['w:sten', 'en sten'], ['2:planka', 'et bræt']];
      const ark = (k, a, b, h = 'Prøv med en lygte. Hvad så du? Sæt kryds.') => c.ark(h, c.prends(T, k), [['!lysalt', 'meget lys'], ['!lyslitt', 'lidt lys'], ['!lysikke', 'intet lys']], { min: a, max: b });
      const q = [['Lyset kan ikke gå igennem tingen. Hvad kommer der bag den?', 'en skygge', ['en regnbue', 'et ekko']], ['Værelset skal være mørkt om natten. Hvad er bedst til vinduet?', 'et tykt gardin', ['klar plast', 'tyndt glas']], ['Hvorfor laver man ruder af glas?', 'Lyset kan komme ind.', ['Så bliver værelset mørkt.', 'Så bliver vinduet tungt.']], ['Lygtens lys skinner lidt gennem papiret. Hvordan er papiret?', 'tyndt', ['tykt', 'sort']]];
      if (lv === 1) return [c.vf('Går lyset lige igennem? Sæt ring om.', ja, nej, 4, { labels: JN, min: 62, max: 80 }), ark(3, 58, 76)];
      if (lv === 2) return [ark(5, 56, 70), c.q('Hvad er rigtigt? Sæt kryds.', q, 1)];
      return [ark(4, 56, 66, 'Gæt først inde i hovedet. Prøv så, og sæt kryds ved det, du så.'), c.q('Hvad er rigtigt? Sæt kryds.', q, 1), c.ecris('Hvad opdagede I? Skriv.', 2, 'Vi opdagede, at')];
    } });

  P.push({ id: 'G2-689', per: 2, title: 'Sådan bliver en skygge til', but: 'Fortælle, hvordan en skygge bliver til, og hvor den falder.',
    ins: ['Er skyggen på det rigtige sted? Sæt ring om. Tegn din skygge ude.', 'Er skyggen på det rigtige sted? Sæt ring om. Hvad sker der? Sæt kryds.', 'Skriv de ord, der mangler. Sæt kryds. Tegn skyggen på væggen.'],
    how: 'Gå ud på en solskinsdag, og find skygger. Hvor er solen, og hvor er skyggen? Inde kan I prøve med en lommelygte, en bamse og en væg.',
    know: 'En skygge bliver til, når en ting stopper lyset. Skyggen falder altid på den side af tingen, der vender væk fra lyset. Når tingen kommer tættere på lampen, bliver skyggen på væggen større. Om vinteren står solen lavt, og så er skyggerne lange.',
    safe: 'Kig ikke direkte på solen. Lys aldrig nogen i øjnene.',
    lv: (lv, c) => {
      const X = ['tre', 'barn', 'stein'], NM = { tre: 'træets', barn: 'barnets', stein: 'stenens' }, tx = (L) => L.map(([f]) => [f, `Se på ${NM[/_(\w+)_/.exec(f)[1]]} skygge.`]), ja = tx(X.flatMap((x) => [['!sk_' + x + '_v'], ['!sk_' + x + '_h']])), nej = tx(X.flatMap((x) => [['!skf_' + x + '_v'], ['!skf_' + x + '_h']]));
      const q = [['Bamsen kommer tættere på lampen. Hvad sker der med skyggen på væggen?', 'Den bliver større.', ['Den forsvinder.', 'Den ændrer sig ikke.']], ['Du har solen bag dig. Hvor er din skygge?', 'foran mig', ['bag mig', 'over mit hoved']], ['Der er helt mørkt. Hvor er skyggen?', 'Der er ingen skygge.', ['på væggen ved døren', 'i loftet under lampen']], ['Hvornår er din skygge lang?', 'når solen står lavt', ['når solen er gået ned', 'når solen er bag en sky']]];
      if (lv === 1) return [c.vf('Er skyggen på det rigtige sted? Sæt ring om.', ja, nej, 4, { labels: JN, min: 74, max: 96, figMax: 90 }), c.dessine(c.un(['Gå ud i solen. Tegn solen, dig selv og din skygge.', 'Gå ud i solen. Tegn et træ og dets skygge.', 'Gå ud i solen. Tegn flagstangen eller en pæl og dens skygge.', 'Gå ud i solen. Tegn en ven og jeres skygger.', 'Gå ud i solen. Tegn din skoletaske og dens skygge.']), '', { min: 170, max: 270 })];
      if (lv === 2) return [c.vf('Er skyggen på det rigtige sted? Sæt ring om.', ja, nej, 4, { labels: JN, min: 70, max: 84 }), c.q('Hvad er rigtigt? Sæt kryds.', q, 1, { stack: true })];
      const f = D.form(c.no);
      return [c.mots('Skriv det ord, der mangler.', [['o:sol', 'Lyset kommer fra', 'solen'], ['w:sten', 'Lyset bliver stoppet af', 'stenen'], ['!sk_stein_v', 'Bag stenen er der en', 'skygge']], 3, { min: 62, max: 64 }), c.q('Hvad er rigtigt? Sæt kryds.', q, 1, { stack: true }), c.grand(`Lampen lyser på ${f}. Tegn skyggen på væggen.`, 'lampevaeg', [660, 190], () => D.skygge(c.no), { min: 142, max: 192, key: `en skygge på væggen lige bag ${f}, set fra lampen; den har samme form`, words: [c.no] })];
    } });

  P.push({ id: 'G1-626', replaces: true, per: 2, title: 'Lydstationer: Mærk, at det dirrer', but: 'Opdage, at noget dirrer, når der kommer en lyd.',
    ins: ['Prøv. Sæt kryds ved det, du opdagede. Tegn en station.', 'Prøv, og sæt kryds. Hvad sker der? Sæt kryds.', 'Prøv, og sæt kryds. Hvad sker der? Sæt kryds. Skriv.'],
    how: 'Lav stationer: elastikker om en æske, en lineal på kanten af bordet, ris på en tromme, en triangel og en hånd på halsen, mens man nynner. Hver gruppe er to minutter ved hver station.',
    know: 'En lyd bliver til, når noget svinger hurtigt frem og tilbage. Vi siger, at det dirrer. Når man stopper svingningerne med hånden, holder lyden op.',
    safe: 'Slå ikke hårdt, og råb aldrig ind i nogens øre. Elastikker skydes ikke af.',
    lv: (lv, c) => {
      const S = [['P:gummilada', 'elastikker om en æske'], ['!linjalbord', 'en lineal på bordkanten'], ['!ristromme', 'ris på en tromme'], ['!nynne', 'nyn med hånden på halsen'], ['!triangel', 'en triangel']];
      const ark = (k, a, b) => c.ark('Hvad opdagede du? Sæt kryds.', Array.isArray(k) ? k : c.prends(S, k), [['body parts/hand', 'mærkede'], ['body parts/eye', 'så'], ['body parts/ear', 'hørte']], { min: a, max: b, colW: 96 });
      const q = [['Hvornår laver elastikken lyd?', 'når den dirrer', ['når den ligger stille', 'når den er knækket']], ['Du slår på trommen. Hvad sker der med risene?', 'De hopper.', ['De ligger helt stille.', 'De bliver til mel.']], ['Du tager fat i en triangel, der klinger. Hvad sker der?', 'Lyden holder op.', ['Lyden bliver højere.', 'Lyden ændrer sig ikke.']], ['Du nynner. Hvor kan du mærke, at det dirrer?', 'på halsen', ['i knæene', 'i tæerne']], ['Linealen svinger ikke mere. Hvad sker der med lyden?', 'Den er væk.', ['Den bliver til musik.', 'Den bliver højere.']]];
      if (lv === 1) return [ark([0, 1, 2].map((i) => S[(c.no + i) % 5]), 66, 92), c.dessine('Tegn den station, du bedst kunne lide.', '', { min: 200, max: 330 })];
      if (lv === 2) return [ark(5, 60, 72), c.q('Hvad sker der? Sæt kryds.', q, 1)];
      return [ark(4, 59, 66), c.q('Hvad sker der? Sæt kryds.', q, 1), c.ecris('Hvad dirrede mest? Fortæl.', 1, 'Det, der dirrede mest, var')];
    } });

  P.push({ id: 'G1-628', replaces: true, per: 2, title: 'Bægertelefonen', but: 'Lave en bægertelefon og prøve, hvornår man hører bedst.',
    ins: ['Hvad gør du først? Skriv 1, 2 og 3. Læs, og sæt kryds. Tegn.', 'Skriv 1, 2 og 3. Rigtigt eller forkert? Sæt ring om. Mål snoren.', 'Rigtigt eller forkert? Sæt ring om. Sæt kryds. Mål, og skriv.'],
    how: 'I skal bruge to papbægre og fem meter snor. Gå så langt fra hinanden, at snoren bliver stram. Den ene taler stille, og den anden lytter. Byt derefter. Nogle kalder den en snoretelefon.',
    know: 'Stemmen får bunden af bægeret til at dirre. Det går gennem snoren til det andet bæger. Snoren skal være stram og må ikke røre ved noget.',
    safe: 'En voksen laver hullerne. Brug papbægre og ikke skarpe dåser. Snoren må aldrig om halsen, og man råber ikke i bægeret.',
    lv: (lv, c) => {
      const S = c.no % 2 ? [['!bt1', 'En voksen laver et hul i bunden.', 'hul'], ['!bt2', 'Jeg stikker snoren igennem og binder en knude.', 'knude'], ['!purkkipuhe', 'Vi taler og lytter på skift.', 'taler']] : [['!kaksimukia', 'Vi finder to bægre og en snor.', 'finder'], ['!bt2', 'Vi binder snoren til bægrene.', 'binder'], ['!purkkipuhe', 'Vi prøver telefonen.', 'prøver']], st = c.ordre('Hvad gør du først? Skriv 1, 2 og 3.', S, { max: 210 });
      const bedst = c.coche('Hvornår hører man bedst? Sæt ét kryds.', [['2:burkspant', 'Snoren er stram.']], [['2:burkslak', 'Snoren er slap.'], ['2:burkstol', 'Snoren rører en stol.']], 1, 2, { cols: 3, min: 130, max: 180 });
      const Q = [null, ['En ven går rundt om hjørnet. Hvad sker der med snoren?', 'Den rører ved muren.', ['Den bliver usynlig.', 'Den bliver til lyd.']], ['Snoren rører ved døren. Hvad sker der?', 'Man hører dårligt.', ['Man hører bedre.', 'Snoren bliver varm.']], ['Begge taler på samme tid. Hvad sker der?', 'Ingen lytter.', ['Snoren knækker.', 'Begge hører bedre.']], ['En ven holder om snoren på midten. Hvad sker der?', 'Lyden bliver stoppet.', ['Lyden bliver højere.', 'Lyden bliver til lys.']]];
      const anden = (k) => { const x = Q[(c.no - 1 + k) % 5]; return x ? c.q('Læs, og sæt kryds.', [x], 1, { max: 150 }) : bedst; };
      const r = ['En bægertelefon virker uden strøm.', 'Snoren fører lyden fra det ene bæger til det andet.', 'Bunden af bægeret dirrer.', 'Man kan godt høre nogen, der taler stille.'], f = ['En bægertelefon virker bedst uden snor.', 'En slap snor er bedst.', 'En bægertelefon skal have et batteri.', 'En bægertelefon virker kun, når man råber.'];
      const maal = c.mots('Mål snoren med et målebånd.', [['', 'Snoren er så mange meter lang:', '']], 1, { nobank: true, min: 52, max: 60 }); maal.key = 'gruppens egen måling';
      if (lv === 1) return [st, anden(0), c.dessine('Tegn jeres bægertelefon.', '', { min: 110, max: 330 })];
      if (lv === 2) return [st, c.vf('Rigtigt eller forkert? Sæt ring om.', r, f, 4, { min: 44, max: 56 }), maal];
      return [c.vf('Rigtigt eller forkert? Sæt ring om.', r, f, 3, { min: 42, max: 52 }), anden(2), maal, c.ecris('Hvad fandt I ud af?', 2, 'Vi hørte bedst, da')];
    } });

  return P;
};
