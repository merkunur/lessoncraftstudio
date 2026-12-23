/**
 * _no-world-k-nat-a.js: the Norwegian pages of batch no-world-k (last year of barnehage), nature part a: autumn, food, the body. One
 * entry: p(type, mode, title, [the instruction on level 1, 2, 3], the skill sentence, the page). The words stand in
 * data/sach/no-world-k.js, the drawings in _no-world-k-art.js, the blocks in _no-world-k-kit.js.
 */
'use strict';
const K = require('./_no-world-k-kit.js');
const { kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, eigen, teken, vrij, add, wOf } = K;
add(require('../../../data/sach/no-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, doel, spec, nieuw) => LIST.push({ id, mode, title, lv, doel, spec: { doel, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ================================================================ 1. høst */
const BLAD = ['bEik', 'bBjork', 'bLonn', 'bRogn', 'bHassel', 'bOsp'], FRO = ['eikenott', 'grankongle', 'furukongle', 'rognebaer', 'hasselnott', 'lonnefro'], ANNET = ['fjaer', 'stein', 'sneglehus', 'mose', 'nett', 'pinne'];
/** a leaf and a fruit are announced with the same words, so the child looks to tell which it is */
const FRA = { bEik: 'eika', bBjork: 'bjørka', bLonn: 'lønna', bRogn: 'rogna', bHassel: 'hasselen', bOsp: 'ospa', eikenott: 'eika', grankongle: 'grana', furukongle: 'furua', rognebaer: 'rogna', hasselnott: 'hasselen', lonnefro: 'lønna' };
const falt = (l) => l.map((t) => ({ t, say: `Dette kommer fra ${FRA[t]}.` }));
p('K-745', 'hosttur', 'Høsttur: Hva har vi funnet?',
  ['Er det et blad eller noe med frø i? Fargelegg ringen.', 'Blad, noe med frø i eller noe annet? Fargelegg ringen.', 'Hva vokser på samme tre? Tegn en strek. Tegn det du fant.'],
  'Se nøye på høstfunn og sortere dem: blader, frø og andre ting.',
  {
    letop: 'Ingenting fra naturen går i munnen på turen. Sopp ser vi bare på; den voksne avgjør hva som blir med hjem. Vask hendene etterpå, og be familiene se etter flått om kvelden.',
    lv: [
      { zo: 'Gå på tur først, med ei bøtte eller en sekk. Legg funnene på et laken og se på dem sammen. På arket: Si hvilket tre det kommer fra. Barnet ser etter: Er dette et blad, eller er det noe treet lager frø i? Kongler, nøtter og bær er alle gjemmesteder for frø.',
        b: [tabel({ n: 6, h: 690, kop: [['blad', 'blad', 'o:feuilles'], ['fro', 'noe med frø i', 'o:graines-arbre']], bak: [falt(BLAD), falt(FRO)] })],
        praat: 'Hva skjer hvis ekornet gjemmer en nøtt og glemmer den?' },
      { zo: 'Den tredje kolonnen er for alt som verken er blad eller frø. Barnet fargelegger én ring i hver rad og forteller hvorfor.',
        b: [tabel({ n: 6, h: 690, kop: [['blad', 'blad', 'o:feuilles'], ['fro', 'noe med frø i', 'o:graines-arbre'], ['annet', 'noe annet', 'o:trouvailles']], bak: [falt(BLAD), falt(FRO), ANNET] })],
        praat: 'Hva på arket kommer ikke fra et tre? Hvor kan det komme fra?' },
      { zo: 'Legg fram ekte blader, kongler og nøtter, og let etter parene sammen. Si treet i raden. Barnet finner det som vokser på det samme treet, og tegner en strek fra prikk til prikk. Nederst tegner barnet noe det har funnet selv.',
        b: [lijn({ n: 3, h: 440, picMax: 130, paren: [{ l: 'bEik', r: 'eikenott', say: 'Dette bladet har runde bukter. Det kommer fra eika.' }, { l: 'granbar', r: 'grankongle', say: 'Dette treet har korte nåler. Det er grana.' }, { l: 'furubar', r: 'furukongle', say: 'Dette treet har lange nåler. Det er furua.' }, { l: 'bRogn', r: 'rognebaer', say: 'Dette bladet er satt sammen av mange små. Det kommer fra rogna.' }, { l: 'bHassel', r: 'hasselnott', say: 'Dette bladet er rundt og mykt. Det kommer fra hasselen.' }, { l: 'bLonn', r: 'lonnefro', say: 'Dette bladet har fem spisser. Det kommer fra lønna.' }] }), teken({ h: 230 })],
        praat: 'Hvilke trær står det rundt barnehagen vår? Hva slipper de ned om høsten?' },
    ],
  });

const AAR = ['host', 'vinter', 'var', 'sommer'], AARN = { host: 'høsten', vinter: 'vinteren', var: 'våren', sommer: 'sommeren' }, AARL = { host: 'automne', vinter: 'hiver', var: 'printemps', sommer: 'ete' };
const TRE = { bjork: ['bjørka', (s) => `x:bjork#${s}`], eple: ['epletreet', (s) => `t:pommier-${AARL[s]}`] };
add(Object.fromEntries(Object.entries(TRE).flatMap(([b, [w, t]]) => AAR.map((s) => [`${b}-${s}`, [`${w} om ${AARN[s]}`, t(s)]]))));
const tre = (b, s, more) => ({ say: `Hvordan ser ${TRE[b][0]} ut når det er slik ute?`, r: `${b}-${s}`, x: AAR.filter((q) => q !== s).map((q) => `${b}-${q}`), ...more });
p('K-962', 'treet', 'Treet vårt gjennom året',
  ['Se på været. Hvilket tre passer? Sett ring rundt det.', 'Høsten er nummer 1. Hva kommer så? Skriv 2, 3 og 4.', 'Hør etter. Hvilket tre er det? Sett ring rundt det. Tegn treet vårt.'],
  'Følge et tre gjennom året og se hva som forandrer seg.',
  {
    zonder: ['lov'],
    lv: [
      { zo: 'Velg et tre ved barnehagen sammen. Besøk det hver årstid og ta et bilde fra samme sted. På arket: Se på bildet til venstre. Hvilken årstid er det? Barnet setter ring rundt treet som passer til været.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 176, free: true, namen: false, bank: AAR.flatMap((s, i) => [tre('bjork', s, { lead: `s:${AARL[s]}#${i}`, g: s }), tre('eple', s, { lead: `s:${AARL[s]}#${i + 3}`, g: s })]) })],
        praat: 'Hvordan ser treet vårt ut i dag? Hva er annerledes enn sist?' },
      { zo: 'Barnehageåret begynner om høsten, så den har fått nummer 1. Barnet finner vinteren, våren og sommeren og skriver 2, 3 og 4. Spør til slutt hva som kommer etter sommeren.',
        b: [orde({ cols: 2, h: 690, given: 1, rijen: Object.values(TRE).map(([, t]) => AAR.map((s) => ({ w: AARN[s], p: t(s) }))) })],
        praat: 'Hvorfor begynner det på nytt etter sommeren?' },
      { zo: 'Les hele setningen før barnet begynner å lete. Det må huske to ting: hvilket tre det er, og hvilken årstid. Nederst tegner barnet treet ved barnehagen slik det ser ut nå.',
        b: [kies({ n: 3, k: 4, h: 440, picMax: 126, free: true, namen: false, bank: [
          { say: 'Det henger røde frukter på treet. Noen har falt ned.', r: 'eple-host', x: ['eple-var', 'eple-vinter', 'bjork-host', 'bjork-sommer'] },
          { say: 'Stammen er hvit med svarte flekker, og bladene er gule.', r: 'bjork-host', x: ['eple-host', 'bjork-vinter', 'bjork-sommer', 'eple-sommer'] },
          { say: 'Treet er fullt av lyse blomster. Humlene har mye å gjøre.', r: 'eple-var', x: ['bjork-var', 'eple-sommer', 'eple-vinter', 'bjork-host'] },
          { say: 'Stammen er hvit, og de små bladene er helt lysegrønne.', r: 'bjork-var', x: ['eple-var', 'bjork-host', 'bjork-vinter', 'eple-sommer'] },
          { say: 'Stammen er hvit, og det ligger snø på greinene.', r: 'bjork-vinter', x: ['eple-vinter', 'bjork-host', 'eple-var'] },
          { say: 'Stammen er brun og heller litt. Alle bladene er borte.', r: 'eple-vinter', x: ['bjork-vinter', 'eple-host', 'bjork-var'] },
        ] }), teken({ h: 230 })],
        weten: 'Et bart tre er ikke dødt. Knoppene til de nye bladene sitter klare allerede om vinteren. Gå ut og se på dem sammen.',
        praat: 'Hvordan tror du treet vårt ser ut neste gang vi besøker det?' },
    ],
  });

const SOVER = ['piggsvin', 'flaggermus', 'frosk', 'snegl', 'bjorn'], REISER = ['svale', 'gjok', 'trane'], VAAKEN = ['ekorn', 'kjottmeis', 'hare', 'elg', 'rev', 'skjaere'];
p('K-963', 'vinterklar', 'Vinteren kommer: Hva gjør dyrene?',
  ['Hør etter. Hvilket dyr er det? Sett ring rundt det.', 'Sover det, reiser det eller er det våkent? Fargelegg ringen.', 'Hør spørsmålet. Sett ring rundt riktig tall. Tegn et dyr om vinteren.'],
  'Fortelle hvordan dyr klarer vinteren: sove, reise bort eller holde seg våkne.',
  {
    zonder: ['lov'],
    lv: [
      { zo: 'Les setningen og navngi de tre dyrene i raden. Barnet setter ring rundt dyret som passer.',
        b: [kies({ n: 4, h: 690, picMax: 138, bank: [
          { say: 'Dette dyret sover hele vinteren, rullet sammen under en haug med løv.', r: 'piggsvin', x: ['kjottmeis', 'rev', 'ku', 'elg'] }, { say: 'Dette dyret flyr til Afrika før vinteren kommer.', r: 'svale', x: ['hone', 'kjottmeis', 'piggsvin', 'skjaere'] },
          { say: 'Dette dyret har gjemt nøtter og kongler. Det leter dem fram når det er sultent.', r: 'ekorn', x: ['svale', 'frosk', 'hone', 'hund'] }, { say: 'Dette dyret sover opp ned i en kjølig kjeller eller ei gruve.', r: 'flaggermus', x: ['elg', 'sau', 'hund', 'kjottmeis'] },
          { say: 'Dette dyret bytter pels og blir nesten usynlig i snøen.', r: 'vinterhare', x: ['elg', 'frosk', 'svale', 'katt'] }, { say: 'Dette store dyret spiser kvister og bark når bakken er dekket av snø.', r: 'elg', x: ['frosk', 'svale', 'piggsvin', 'katt'] },
          { say: 'Dette dyret flyr til fuglebrettet når det er kaldt.', r: 'kjottmeis', x: ['gjok', 'ku', 'piggsvin', 'frosk'] }, { say: 'Dette store dyret sover i hiet sitt nesten hele vinteren.', r: 'bjorn', x: ['elg', 'sau', 'ku', 'hest'] },
          { say: 'Dette dyret lytter etter mus under snøen.', r: 'rev', x: ['frosk', 'sau', 'geit', 'snegl'] },
        ] })],
        praat: 'Hva gjør vi mennesker når det blir kaldt?' },
      { zo: 'Si navnet på dyret og la barnet gjette først. Hjelp med et spørsmål: Finner dette dyret mat om vinteren? Barnet fargelegger én ring i hver rad.',
        b: [tabel({ n: 6, h: 690, sizes: [[2, 2, 2], [2, 1, 3], [1, 2, 3]], headH: 124, colPx: 78, kop: [['sover', 'det sover', 'o:h-dort'], ['reiser', 'det reiser bort', 'o:h-part'], ['vaaken', 'det er våkent', 'o:h-reste']], bak: [SOVER, REISER, VAAKEN] })],
        weten: 'Ekornet holder seg mye i reiret når det er kaldt, men det går ikke i dvale. Bjørnen sover lett og kan våkne, så et bjørnehi må få være i fred.',
        praat: 'Svala spiser fluer og mygg. Hvorfor kan den ikke være her om vinteren?' },
      { zo: 'Les spørsmålet og de tre svarene, og hold opp en finger for hvert svar. Barnet setter ring rundt tallet og forklarer hvorfor. Etterpå tegner barnet et dyr på vinterplassen sin.',
        b: [hoor({ n: 4, h: 500, leadW: 130, bank: [
          { v: 'Hvorfor spiser piggsvinet så mye om høsten?', r: 'fordi det ikke spiser noe om vinteren', x: ['fordi det skal på en lang reise til Afrika', 'fordi det da kan løpe fortere'], lead: 'forest creatures/hedgehog' },
          { v: 'Hvorfor reiser svala fra Norge?', r: 'fordi det nesten ikke er insekter å spise her da', x: ['fordi den vil bygge et nytt reir', 'fordi den ikke liker sol'], lead: 'birds 2/swallow' },
          { v: 'Hvorfor gjemmer ekornet nøtter og kongler?', r: 'da har det mat om vinteren', x: ['det leker gjemsel med fuglene', 'det vil bygge et hus av dem'], lead: 'su/ekorre' },
          { v: 'Hvordan holder kjøttmeisen varmen?', r: 'den bruser med fjærene', x: ['den sover hele vinteren under løvet', 'den kryper inn til piggsvinet'], lead: 'o:talgoxe' },
          { v: 'Du finner et piggsvin som sover under løvet. Hva gjør du?', r: 'jeg lar det sove og rører det ikke', x: ['jeg tar det med inn i varmen', 'jeg vekker det og gir det mat'], lead: 'o:h-dort' },
          { v: 'Hva er lurt med hvit pels om vinteren?', r: 'det er vanskelig å se haren i snøen', x: ['haren løper fortere når den er hvit', 'da trenger haren ikke mat'], lead: 'w:vithare' },
          { v: 'Hvorfor legger vi ut mat på fuglebrettet når det er kaldt?', r: 'da finner småfuglene nok mat', x: ['da ser treet finere ut', 'da kommer svalene tilbake'], lead: 'w:talgboll' },
          { v: 'Hvordan reiser tranene sørover?', r: 'mange sammen i en flokk', x: ['én og én, på hver sin dag', 'bare når det regner'], lead: 'su/kranich' },
        ] }), teken({ h: 170 })],
        praat: 'Hvordan kan vi hjelpe dyrene rundt barnehagen? Tenk på en løvhaug i et hjørne, vann og fuglemat.' },
    ],
  });

add({ gaaSkog: ['gå tur i skogen', 'x:turskog'], baerplukk: ['plukke bær sammen med en voksen', 'x:baertur'], leireLangt: ['sette opp telt langt fra husene', 'x:teltlangt'], bade: ['bade sammen med en voksen', 'x:badevoksen'], blomster: ['plukke noen vanlige blomster', 'x:blomstereng'], ski: ['gå på ski over jordet når det er snø', 'x:skijorde'], stein: ['en stein', 'o:caillou'] });
const LOV = [['gaaSkog', 'Barna går tur i skogen. Er det greit?'], ['baerplukk', 'De plukker blåbær i skogen og spiser dem. Er det greit?'], ['leireLangt', 'De setter opp teltet langt fra husene. Er det greit?'], ['bade', 'De bader fra stranda, og en voksen er med. Er det greit?'], ['ski', 'De går på ski over jordet når det ligger snø. Er det greit?'], ['blomster', 'De plukker noen få blomster på enga. Er det greit?']].map(([k, say]) => ({ p: K.pOf(k), say, ok: true }));
const ULOV = [['x:soppel', 'De lar søppelet ligge igjen etter turen. Er det greit?', 'søppelet blir med hjem'], ['x:reirjag', 'De jager fuglen vekk fra reiret. Er det greit?', 'dyr og reir får være i fred'], ['x:kornjorde', 'De går midt i kornet på jordet om sommeren. Er det greit?', 'bonden mister kornet, gå på kanten eller på veien'], ['x:knekktre', 'De knekker greiner av et levende tre. Er det greit?', 'bruk tørre pinner som ligger på bakken'], ['x:telthage', 'De setter opp teltet i hagen til noen de ikke kjenner. Er det greit?', 'hagen er privat, vi spør først'], ['x:grindaapen', 'De lar grinda stå åpen etter seg. Er det greit?', 'da kan sauene gå ut på veien']].map(([q, say, key]) => ({ p: q, say, key, ok: false }));
const TUR = [['Vi kan gå tur i skogen selv om vi ikke eier den.', true], ['Vi tar med oss søppelet hjem igjen.', true], ['På tur er vi gjester hos dyrene.', true], ['En voksen må kjenne soppen før vi spiser den.', true], ['Når åkeren er grønn, går vi rundt den.', true], ['Vi lukker grinda etter oss når det er dyr på beite.', true], ['Appelsinskallet kan vi kaste i lyngen.', false], ['Alt vi finner i skogen, kan vi ta med hjem.', false], ['Vi kan slå opp teltet rett utenfor vinduet til noen.', false], ['Fugleunger i et reir kan vi ta med oss hjem.', false], ['Om sommeren kan vi tenne bål hvor som helst.', false]].map(([t, ok]) => ({ t, ok }));
p('K-746', 'naturen', 'Allemannsretten: Hva får vi gjøre i naturen?',
  ['Er det greit? Sett ring rundt tommel opp eller ned.', 'Er det greit i naturen? Sett ring rundt tommel opp eller ned.', 'Stemmer det? Lytt, og sett ring rundt tommelen. Tegn det du liker på tur.'],
  'Vite hva alle får gjøre i naturen, og hvordan vi tar vare på den på tur.',
  {
    letop: 'Barna bader aldri uten en voksen som følger med hele tida. Sopp og bær spiser vi bare når en voksen kjenner dem helt sikkert. Fra 15. april til 15. september er bål i og nær skogen forbudt uten tillatelse. Be familiene se etter flått om kvelden.',
    weten: 'Allemannsretten gjelder i utmark: skog, fjell, myr og strand. Der får alle gå, ta en pause og plukke bær, og sette opp telt minst 150 meter fra hus og hytter. Dyrket mark er innmark: Der går vi bare når bakken er frossen eller dekket av snø, fra 15. oktober til 29. april. Fredede blomster lar vi stå.',
    lv: [
      { zo: 'Fortell først: I Norge får alle gå på tur i skogen og på fjellet, også når skogen tilhører noen andre. Det kalles allemannsretten. Les spørsmålet ved bildet. Barnet setter ring rundt tommel opp eller tommel ned.',
        b: [oordeel({ n: 4, h: 690, bank: LOV.slice(0, 4).concat(LOV[5], ULOV[0], ULOV[1], ULOV[3], ULOV[4]) })], praat: 'Hvor pleier vi å gå på tur? Hva liker du best der?' },
      { zo: 'Les spørsmålet ved bildet. Snakk om hvorfor etter hvert bilde: Hvem eller hva passer regelen på?',
        b: [oordeel({ n: 6, cols: 2, h: 690, bank: LOV.concat(ULOV) })], praat: 'Hvem bor i skogen når vi har gått hjem?' },
      { zo: 'Les setningen. La barnet forklare med egne ord før det svarer. I ruta nederst tegner barnet noe det liker å gjøre på tur.',
        b: [klopt({ n: 5, h: 470, bank: TUR }), teken({ h: 200 })], praat: 'Hvilken turregel er viktigst, synes du? Lag gjerne en turregel for gruppa.' },
    ],
  });

/* ================================================================ 2. mat */
const UNDER = ['gulrot', 'potet', 'rodbete', 'reddik', 'kaalrot', 'lok'], PLANTE = ['jordbaer', 'ert', 'agurk', 'tomat', 'gresskar', 'brokkoli', 'blaabaer'], PAATRE = ['eple', 'paere', 'plomme', 'moreller'];
p('K-964', 'hoste', 'Vi høster: Hvor vokste maten?',
  ['Under jorda eller på et tre? Fargelegg ringen.', 'Under jorda, på en lav plante eller på et tre? Fargelegg ringen.', 'Hvilken vokser et annet sted enn de andre? Sett ring rundt den.'],
  'Fortelle hvor maten vokser: under jorda, på en lav plante eller på et tre.',
  {
    lv: [
      { zo: 'Vis fram ei ekte gulrot med bladene på, hvis dere kan. Si navnet på bildet i raden. Barnet fargelegger ringen under riktig sted.',
        b: [tabel({ n: 5, h: 690, headH: 130, colPx: 88, kop: [['under', 'under jorda', 'o:sousterre'], ['tre', 'på et tre', 'o:surarbre']], bak: [UNDER, PAATRE] })],
        praat: 'Hvordan høster vi ei gulrot? Og hvordan høster vi ei pære?' },
      { zo: 'Kolonnen i midten er for lave planter i åkeren, i drivhuset og i skogen. Si navnet på bildet; barnet fargelegger én ring.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 80, kop: [['under', 'under jorda', 'o:sousterre'], ['plante', 'på en lav plante', 'o:surplante'], ['tre', 'på et tre', 'o:surarbre']], bak: [UNDER, PLANTE.filter((x) => x !== 'tomat'), PAATRE] })],
        praat: 'Hva har du plukket eller dratt opp av jorda selv?' },
      { zo: 'Si navnet på de fire bildene i raden og tenk sammen: Hvor vokser hver av dem? Tre vokser på samme måte, én gjør det ikke. Barnet setter ring rundt den ene og forklarer.',
        b: [kies({ n: 4, k: 4, h: 690, picMax: 112, free: true, bank: [
          { r: 'gulrot', x: ['eple', 'paere', 'moreller'], key: 'gulrota vokser under jorda, de andre på et tre' }, { r: 'tomat', x: ['rodbete', 'reddik', 'kaalrot'], key: 'tomaten vokser på en plante, de andre under jorda' },
          { r: 'plomme', x: ['gresskar', 'ert', 'agurk'], key: 'plomma vokser på et tre, de andre på en lav plante' }, { r: 'potet', x: ['jordbaer', 'brokkoli', 'blaabaer'], key: 'poteten vokser under jorda, de andre på en plante over jorda' },
          { r: 'jordbaer', x: ['eple', 'plomme', 'paere'], key: 'jordbæret vokser på en lav plante, de andre på et tre' }, { r: 'reddik', x: ['plomme', 'moreller', 'eple'], key: 'reddiken vokser under jorda, de andre på et tre' },
          { r: 'moreller', x: ['tomat', 'jordbaer', 'agurk'], key: 'morellene vokser på et tre, de andre på en lav plante' }, { r: 'gresskar', x: ['potet', 'gulrot', 'lok'], key: 'gresskaret vokser på en plante over jorda, de andre under jorda' },
          { r: 'paere', x: ['lok', 'rodbete', 'gulrot'], key: 'pæra vokser på et tre, de andre under jorda' }, { r: 'eple', x: ['ert', 'brokkoli', 'gresskar'], key: 'eplet vokser på et tre, de andre på en lav plante' },
        ].map((x) => ({ say: 'Hvilken vokser et annet sted enn de andre?', ...x })) })],
        weten: 'Den delen av løken vi spiser, sitter i jorda med toppen så vidt oppe. Noen barn har sett det og kan si begge deler.', praat: 'Blåbær finner vi i skogen. Hvilken annen mat vokser vilt i Norge?' },
    ],
  });

const FISK = [{ w: 'fisken blir dratt opp av havet', p: 'x:fiskebaat' }, { w: 'fisken ligger på is', p: 'x:fiskis' }, { w: 'en voksen steker fisken', p: 'x:fiskpanne' }, { w: 'fisk, potet og gulrot på tallerkenen', p: 'x:fiskmiddag' }];
add({ fiskekaker: ['fiskekaker', 'm:fiskekaker'], laksestykke: ['et stykke laks', 'x:laksestykke'], fiskesuppe: ['fiskesuppe', 'x:fiskesuppe'], fiskepinner: ['fiskepinner', 'x:fiskepinner'], makrellitomat: ['makrell i tomat på brødskive', 'x:makrellskive'], reker: ['reker', 'ocean life/shrimp'], fiskeboller: ['fiskeboller i hvit saus', 'x:fiskeboller'], torskmiddag: ['kokt torsk med potet', 'x:torskpotet'] });
const SMAKT = { lead: 'x:knivgaffel', say: 'Hva har du smakt?', o: ['fiskekaker', 'laksestykke', 'fiskesuppe', 'fiskepinner'] }, SMAKT2 = { lead: 'x:knivgaffel', say: 'Hva har du smakt i denne raden?', o: ['makrellitomat', 'reker', 'fiskeboller', 'torskmiddag'] };
const KAKER = [FISK[0], FISK[1], { w: 'en voksen rører fisken til en deig', p: 'x:farse' }, { w: 'en voksen steker fiskekakene', p: 'x:kakepanne' }, { w: 'fiskekaker på brødskiva', p: 'x:kakebord' }];
p('K-312', 'fisk', 'Fra fjorden til middagsbordet',
  ['Hva skjer først? Skriv 1, 2 og 3. Tegn deg selv ved bordet.', 'Skriv 1, 2, 3 og 4. Fargelegg ringen under det du har smakt.', 'Hvordan blir det fiskekaker? Skriv 1 til 5. Tegn din egen fiskemiddag.'],
  'Følge fisken fra båten til tallerkenen og fortelle om fisk vi spiser.',
  {
    letop: 'Fisk og skalldyr kan gi allergi. Se på allergilista før dere smaker. Den voksne bruker kniven og steker fisken, og ser etter bein.',
    weten: 'Torsk, sei, makrell og sild fisker vi i havet. Laks kommer oftest fra merder i fjorden, der den blir fôret. I noen familier spiser man ikke fisk eller skalldyr. Det er like fint.',
    lv: [
      { zo: 'Se gjerne på en hel fisk først, kjent fra butikken eller kaia. Fortell sammen til hvert bilde. Barnet finner det som skjer først, og skriver 1, 2 og 3 i rutene.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[FISK[0], FISK[1], FISK[3]], [FISK[0], FISK[2], FISK[3]], [FISK[1], FISK[2], FISK[3]]] })], key: 'I den tomme ruta tegner barnet seg selv ved bordet.', praat: 'Hvem jobber for at vi skal få fisk til middag?' },
      { zo: 'Barnet setter tall på de fire bildene først. Deretter ser dere på fiskerettene: Barnet fargelegger ringen under alt det har smakt. En rad uten ring er også riktig.',
        b: [orde({ cols: 2, h: 400, nr: true, rijen: [FISK] }), eigen({ n: 2, h: 290, picMax: 96, rijen: [SMAKT, SMAKT2] })], key: 'I radene med fiskeretter er alle svar riktige.', praat: 'Hvilken fiskerett vil du smake en gang?' },
      { zo: 'Nå er det fem bilder, og fisken blir til fiskekaker. Barnet setter tall på bildene og forteller historien med egne ord: først, så, etterpå, til slutt. I ruta nederst tegner barnet en fiskemiddag det selv vil lage.',
        b: [orde({ cols: 3, h: 440, rijen: [KAKER] }), teken({ h: 236 })], letop: 'Fisk kan gi allergi. Se på allergilista før dere smaker. Den voksne bruker kniven, kvernen og komfyren.', praat: 'Hva hører til fisken på din tallerken?' },
    ],
  }, { slug: 'fish-to-table', name: 'From the Fjord to the Dinner Table' });

add(Object.fromEntries([2, 3, 4, 5, 6, 7].map((n) => ['tall' + n, [`${['', '', 'to', 'tre', 'fire', 'fem', 'seks', 'sju'][n]} tallerkener`, `x:borden#${n}`]])));
const BRUKER = [['skje', 'Du skal spise suppe. Hva trenger du?', 'x:suppe', ['gaffel', 'saks', 'kniv', 'linjal']], ['kniv', 'Du skal smøre smør på brødskiva. Hva bruker du?', 'x:smor', ['linjal', 'saks', 'visp', 'hammer']], ['glass', 'Du vil drikke vann. Hva heller du det i?', 'o:robinet', ['tallerken', 'gaffel', 'kjele', 'botte']], ['saape', 'Du skal vaske hendene før maten. Hva bruker du?', 'o:rg-mains', ['tannkrem', 'tallerken', 'lim', 'kam']], ['skaal', 'Du skal ha yoghurt med bær. Hva har du den i?', 'breakfast/yoghurt', ['botte', 'saks', 'linjal']], ['gaffel', 'Du skal spise fiskekaker. Hva spiser du dem med?', 'm:fiskekaker', ['visp', 'pensel', 'kam']]];
p('K-969', 'dekkebord', 'Vi spiser sammen: Vi dekker bordet',
  ['Hva trenger vi på bordet når vi skal spise? Sett ring rundt alt som passer.', 'Hva trenger vi? Sett ring rundt én ting i hver rad.', 'Én tallerken til hvert barn. Hvor mange? Sett ring rundt dem. Tegn plassen din.'],
  'Hjelpe til med måltidet: vaske hender, dekke bordet og telle tallerkener.',
  {
    letop: 'Håndvask kommer rett før maten. Se på lista over allergier, og på hva familiene spiser og ikke spiser, før dere smører mat sammen.',
    lv: [
      { zo: 'Dekk et ordentlig bord sammen først, i gruppa eller i dukkekroken. Si navnet på bildene. Barnet setter ring rundt alt vi setter fram for å spise og drikke.',
        b: [alle({ need: 5, n: 9, cols: 3, h: 690, picMax: 150, say: 'Hva setter vi på bordet for å spise og drikke?', ja: ['tallerken', 'gaffel', 'skje', 'kopp', 'glass', 'skaal', 'kniv'], nee: ['hammer', 'saks', 'spade', 'kost', 'tannborste', 'lommelykt', 'lim', 'kam'] })], praat: 'Hva liker du å hjelpe til med når vi skal spise?' },
      { zo: 'Les spørsmålet i raden. Barnet setter ring rundt det vi trenger.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 150, free: true, bank: BRUKER.map(([r, say, lead, x]) => ({ say, lead, r, x })) })], praat: 'Spiser du noen ganger med hendene eller med pinner? Det er også fint.' },
      { zo: 'Barnet teller barna rundt bordet og finner stabelen med like mange tallerkener: én til hver. I ruta nederst tegner barnet sin egen plass ved bordet.',
        b: [kies({ n: 3, h: 480, picMax: 130, leadW: 190, free: true, namen: false, bank: [3, 4, 5, 6].map((n) => ({ say: 'Hvor mange tallerkener trenger vi?', lead: `s:assis-${n}`, r: 'tall' + n, x: [n - 1, n + 1, n === 3 ? 5 : n - 2, n === 6 ? 4 : n + 2 > 7 ? 3 : n + 2].filter((q, i, a) => q > 1 && q < 8 && q !== n && a.indexOf(q) === i).map((q) => 'tall' + q) })) }), teken({ h: 190 })], praat: 'Det kommer ett barn til. Hvor mange tallerkener trenger vi da?' },
    ],
  });

add({ notterI: ['nøtter', 'a:notter'], peanottsmor: ['peanøttsmør', 'At the Supermarket/peanut_butter'], omelett: ['en omelett', 'o:omelette'], eggerore: ['eggerøre', 'm:eggerore'], pannekaker: ['pannekaker', 'o:pannkakor'], fisken: ['en fisk', 'At the Supermarket/fish'] });
const MELKI = ['melk', 'ost', 'yoghurt', 'smor'], UTENM = ['eple', 'gulrot', 'ris', 'banan', 'potet', 'blaabaer'], EGGI = ['egg', 'omelett', 'eggerore', 'pannekaker'], UTENE = ['agurk', 'paere', 'ris', 'druer', 'brokkoli'], FISKI = ['fiskekaker', 'laksestykke', 'fiskepinner', 'fiskesuppe'], UTENF = ['egg', 'eple', 'gulrot', 'ost', 'grot'];
p('K-802', 'allergi', 'Matallergi: Vi passer på hverandre',
  ['Hva er det melk i? Sett ring rundt fire bilder.', 'Hva kan dette barnet ikke spise? Sett ring rundt det.', 'Er det riktig? Sett ring rundt tommel opp eller ned.'],
  'Forstå at noen blir syke av vanlig mat, og vite hvordan vi passer på dem.',
  {
    letop: 'Snakk om allergi uten å peke på et barn i gruppa. Et barn med allergi bytter aldri mat med andre. Blir et barn alvorlig dårlig: Bruk medisinen i planen til barnet, og ring 113.',
    weten: 'Vanlige årsaker til matallergi hos små barn er melk, egg, fisk, nøtter, peanøtter og hvete. Følg den skriftlige planen for barnet i barnehagen. Barnet skal kunne være med på alt sammen med de andre.',
    lv: [
      { zo: 'Fortell: Noen barn blir dårlige av melk. Da må vi vite hva melka gjemmer seg i. Si navnet på bildene. Barnet setter ring rundt det som er laget av melk.',
        b: [alle({ need: 4, n: 9, cols: 3, h: 690, picMax: 150, say: 'Hva er det melk i?', ja: MELKI, nee: UTENM.concat('jordbaer', 'plomme') })], praat: 'Hva kan vi servere i stedet, så alle kan kose seg sammen ved bordet?' },
      { zo: 'Les hva barnet ikke tåler, og si navnet på bildene. Én av de tre rettene er laget av akkurat det. Barnet setter ring rundt den.',
        b: [kies({ n: 4, h: 664, picMax: 132, leadW: 130, bank: [
          { say: 'Noah blir dårlig av melk. Hva kan han ikke spise?', lead: 'x:barn#0', r: 'ost', x: ['eple', 'ris', 'gulrot'] }, { say: 'Noah blir dårlig av melk. Hva kan han ikke spise?', lead: 'x:barn#0', r: 'yoghurt', x: ['banan', 'potet', 'blaabaer'] },
          { say: 'Awa blir dårlig av egg. Hva kan hun ikke spise?', lead: 'x:barn#3', r: 'omelett', x: ['agurk', 'paere', 'ris'] }, { say: 'Awa blir dårlig av egg. Hva kan hun ikke spise?', lead: 'x:barn#3', r: 'eggerore', x: ['druer', 'brokkoli', 'banan'] },
          { say: 'Lea blir dårlig av fisk. Hva kan hun ikke spise?', lead: 'x:barn#4', r: 'fiskekaker', x: ['gulrot', 'ert', 'plomme'] }, { say: 'Lea blir dårlig av fisk. Hva kan hun ikke spise?', lead: 'x:barn#4', r: 'fiskepinner', x: ['eple', 'potet', 'tomat'] },
          { say: 'Karim blir dårlig av nøtter. Hva kan han ikke spise?', lead: 'x:barn#5', r: 'hasselnott', x: ['jordbaer', 'appelsin', 'ost'] }, { say: 'Karim tåler ikke peanøtter. Hva kan han ikke ha på brødskiva?', lead: 'x:barn#5', r: 'peanottsmor', x: ['agurk', 'smor', 'egg'] },
        ] })], praat: 'Hvordan kan et barn si fra at det ikke tåler noe?' },
      { zo: 'Les hva de gjør, og spør: Er det riktig? Barnet setter ring rundt tommel opp eller ned og forklarer.',
        b: [klopt({ n: 5, h: 690, bank: [
          { t: 'Ali tåler ikke egg. Han spør en voksen før han smaker på kaka.', ok: true }, { t: 'Vi vasker hendene etter at vi har spist nøtter på tur.', ok: true }, { t: 'Mia tåler ikke melk. Hun har med sin egen mat til bursdagen.', ok: true }, { t: 'Vennen din klør i munnen og er rar i stemmen. Du henter en voksen med én gang.', ok: true }, { t: 'Vi spør familien hva alle tåler før vi lager suppe sammen.', ok: true },
          { t: 'Even bytter brødskive med ei jente som ikke tåler melk.', ok: false, key: 'vi bytter ikke mat' }, { t: 'Det er bare et lite stykke nøtt, så det gjør nok ingenting.', ok: false, key: 'litt kan være nok til å bli syk' }, { t: 'Vi bruker den samme skjeen i nøttesmøret og i syltetøyet.', ok: false, key: 'da kommer det nøtter i syltetøyet' }, { t: 'Venninna di sier at hun ikke tåler fisk. Du sier at hun må smake likevel.', ok: false, key: 'vi hører på den som sier fra' }, { t: 'Jonas får vondt i magen etter maten. Han sier det ikke til noen.', ok: false, key: 'si fra til en voksen' },
        ] })], praat: 'Hva sier du til en venn som ikke tåler det du har i matpakka?' },
    ],
  });

add({ pinner: ['spisepinner', 'a:pinnar'], fingre: ['fingrene', 'a:fingrar'], skjeen: ['ei skje', 'a:sked'], gaffelen: ['kniv og gaffel', 'x:knivgaffel'], wok: ['wok med nudler', 'x:wok'], injera: ['injera fra Etiopia og Eritrea', 'a:injera'], taco: ['taco', 'x:taco'], nudler: ['nudler', 'x:nudler'], pizza: ['pizza', 'At the Supermarket/pizza'], linse: ['linsesuppe', 'x:linsesuppe'], grotfat: ['grøt', 'breakfast/oatmeal'], lefse: ['lefse', 'x:lefse'], spagetti: ['spagetti', 'su/spaghetti'], maiskolbe: ['en maiskolbe', 'vegetables/corn'], flatbrod: ['naanbrød', 'x:naan'], risbolle: ['ris', 'su/schale-reis'], kjottkaker: ['kjøttkaker med potet', 'x:kjottkaker'], tomatsuppe: ['tomatsuppe', 'x:suppe'] });
const REDSK = [['skje', 'ei skje', 'a:sked'], ['pinner', 'spisepinner', 'a:pinnar'], ['fingre', 'fingrene', 'a:fingrar']];
p('K-779', 'spisemate', 'Skje, pinner eller fingre? Mat fra hele verden',
  ['Med skje eller med fingrene? Fargelegg ringen.', 'Skje, pinner eller fingre? Fargelegg ringen.', 'Hva har du smakt? Fargelegg ringen under det. Tegn mat du liker godt.'],
  'Vite at vi spiser på ulike måter, og at alle måtene er like bra.',
  {
    zonder: ['lov'], letop: 'Vask hendene før dere spiser med fingrene. Se på allergilista før dere smaker. Spør ikke i ringen hva hver familie spiser; la den fortelle som vil.',
    weten: 'Mange retter spiser vi på flere måter. Nudler kan man spise med pinner eller gaffel, og ris med skje, pinner eller hånden. Svar som et barn kjenner hjemmefra, er riktige.',
    lv: [
      { zo: 'Prøv først i dukkekroken: skje, pinner og fingre. Si navnet på maten. Hvordan spiser man den oftest? Barnet fargelegger én ring.',
        b: [tabel({ n: 5, h: 690, headH: 124, colPx: 90, kop: [REDSK[0], REDSK[2]], bak: [['tomatsuppe', 'linse', 'grotfat', 'yoghurt'], ['taco', 'injera', 'lefse', 'pizza', 'maiskolbe']] })], praat: 'Hvorfor er det vanskelig å spise suppe med fingrene?' },
      { zo: 'Nå er pinnene med også. Millioner av mennesker spiser med pinner hver dag, for eksempel i Kina, Japan, Korea og Vietnam. Si navnet på maten; barnet fargelegger én ring.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 80, kop: REDSK, bak: [['tomatsuppe', 'linse', 'grotfat', 'yoghurt'], ['wok', 'nudler'], ['taco', 'injera', 'lefse', 'pizza', 'maiskolbe']], sizes: [[2, 2, 2], [2, 1, 3], [3, 1, 2]] })], praat: 'Vil du prøve å spise med pinner? Hva er lett å ta, og hva glipper?' },
      { zo: 'Si navnet på maten. Barnet fargelegger ringen under det det har smakt. I ruta nederst tegner barnet mat det liker godt, og det det spiser den med.',
        b: [eigen({ n: 3, h: 450, picMax: 100, rijen: [{ lead: 'a:sked', say: 'Hva har du spist med skje?', o: ['tomatsuppe', 'linse', 'grotfat', 'yoghurt', 'risbolle'] }, { lead: 'a:fingrar', say: 'Hva har du spist med fingrene?', o: ['taco', 'injera', 'lefse', 'pizza', 'maiskolbe', 'flatbrod'] }, { lead: 'x:knivgaffel', say: 'Hva har du spist med gaffel?', o: ['kjottkaker', 'spagetti', 'fiskekaker', 'pannekaker'] }] }), teken({ h: 230 })], key: 'Alle svar er riktige.', praat: 'Hvilken mat vil du at vi skal lage sammen i barnehagen?' },
    ],
  });

/* ================================================================ 3. kroppen */
add({ sovBarn: ['et barn som sover', 's:sover#1'], godteri: ['godteri', 'At the Supermarket/candy'], krone: ['ei krone', 'accessories/crown'], sokk: ['en sokk', 'accessories/sock'], tepet: ['et teppe', 'x:teppe'] });
const TRENGER = [['Dette barnet er sultent.', 'a:hungrig', 'brodskive', ['saape', 'lue', 'ball']], ['Dette barnet er tørst.', 'a:torstig', 'vannglass', ['pute', 'skjerf', 'bok']], ['Dette barnet fryser.', 'a:fryser', 'vinterjakke', ['badedrakt', 'glass', 'vannkanne']], ['Dette barnet er trøtt og gjesper.', 'x:moe', 'seng', ['tromme', 'sykkel', 'spade']], ['Dette barnet er skittent på hendene.', 'a:smutsiga', 'saape', ['eple', 'blyant', 'hjelm']], ['Dette barnet er vått etter regnet.', 'a:blot', 'haandkle', ['solhatt', 'gitar', 'skje']], ['Dette barnet har et sår på fingeren.', 'x:snee', 'plaster', ['kam', 'ball', 'sokk']]];
p('K-687', 'trenger', 'Hva trenger kroppen min hver dag?',
  ['Hva trenger alle kropper hver dag? Sett ring rundt fire bilder.', 'Hva trenger dette barnet? Sett ring rundt det.', 'Hør spørsmålet. Sett ring rundt riktig tall. Tegn noe som er godt for deg.'],
  'Fortelle hva kroppen trenger hver dag: mat, drikke, søvn og lek.',
  {
    letop: 'Sammenlign aldri kroppene til barna, og snakk ikke om tykk og tynn. Er et barn ofte sultent eller trøtt, ta det rolig opp med foreldrene, ikke i samlingsstunden.',
    lv: [
      { zo: 'Spør i samlingsstunden: Hva har du gjort for kroppen din i dag? Si navnet på bildene. Barnet setter ring rundt de fire tingene alle kropper trenger hver dag.',
        b: [alle({ need: 4, n: 9, cols: 3, h: 690, picMax: 150, say: 'Hva trenger alle kropper hver dag?', ja: [['å spise', 'x:brodskive'], ['å drikke', 'o:verreeau'], ['å sove', 'x:slaapbed'], ['å leke og røre seg', 'x:rennen'], ['å vaske seg', 'o:rg-mains']], nee: ['robot', 'armbandsur', 'trompet', 'tv', 'lommelykt', 'godteri', 'krone'] })], praat: 'Hva har du lyst på, men kan klare deg uten en dag?' },
      { zo: 'Les hvordan barnet har det. Hvilken ting hjelper? Barnet setter ring rundt den og forteller hva som skjer etterpå.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 180, bank: TRENGER.map(([say, lead, r, x]) => ({ say, lead, r, x })) })], praat: 'Hvor i kroppen kjenner du at du er trøtt? Og at du er tørst?' },
      { zo: 'Les spørsmålet og de tre svarene, og hold opp en finger for hvert svar. Etterpå tegner barnet noe som er godt for kroppen dets.',
        b: [hoor({ n: 4, h: 480, bank: [
          { v: 'Hvorfor drikker vi mer vann når det er varmt?', r: 'vi svetter, og da mister kroppen vann', x: ['da blir vi fortere brune', 'da kan vi leke lenger uten mat'] }, { v: 'Hvorfor sover vi så lenge om natta?', r: 'da hviler kroppen og vokser', x: ['da ser vi bedre i mørket', 'da trenger vi ikke frokost'] },
          { v: 'Du har sittet lenge stille. Hva er godt for kroppen?', r: 'å løpe og hoppe litt', x: ['å sitte en time til på samme stol', 'å se en film til'] }, { v: 'Magen rumler. Hva prøver kroppen å si?', r: 'jeg er sulten', x: ['jeg er varm', 'jeg må sove'] },
          { v: 'Du står ute og skjelver. Hva vil kroppen ha?', r: 'tørre, varme klær og litt fart', x: ['et glass kaldt vann', 'at du står helt stille en stund til'] }, { v: 'Du har falt og slått deg, og det blør. Hva gjør du?', r: 'jeg går til en voksen', x: ['jeg gjemmer såret og sier ingenting', 'jeg venter til vi er hjemme'] },
          { v: 'Hvorfor går vi på do når vi må?', r: 'ellers kan vi få vondt i magen', x: ['ellers blir vi veldig tørste av det', 'ellers begynner vi å fryse'] }, { v: 'Hva hjelper kroppen å bli sterk?', r: 'å spise litt av hvert og leke hver dag', x: ['å spise det samme hver dag og sitte mest mulig stille', 'å drikke mye saft'] },
        ] }), teken({ h: 190 })], praat: 'Hva gjør du når du ikke får sove?' },
    ],
  });

const HINDRE = [['a:hostut', 'Barnet hoster i albuen. Er det lurt?'], ['a:tvatta', 'Barnet vasker hendene med såpe. Er det lurt?'], ['x:smitte#kast', 'Barnet kaster papiret i søpla etterpå. Er det lurt?'], ['a:hemmasjuk', 'Barnet har feber og er hjemme i dag. Er det lurt?']].map(([q, say]) => ({ p: q, say, ok: true }));
const PASSER = [['x:smitte#nys', 'Barnet nyser rett ut i lufta. Er det lurt?', 'nys i papir eller i albuen'], ['x:smitte#kopp', 'To barn drikker av samme kopp. Er det lurt?', 'hver sin kopp'], ['x:smitte#neshand', 'Barnet tørker nesa med hånden og tar på lekene. Er det lurt?', 'bruk papir og vask hendene'], ['x:smitte#skje', 'To barn spiser med samme skje. Er det lurt?', 'hver sin skje']].map(([q, say, key]) => ({ p: q, say, key, ok: false }));
const VASK = [{ w: 'skylle hendene i vann', p: 'x:vask#1' }, { w: 'såpe på hendene', p: 'x:vask#2' }, { w: 'gni godt, også mellom fingrene', p: 'x:vask#3' }, { w: 'skylle bort såpa', p: 'x:vask#4' }, { w: 'tørke hendene', p: 'x:vask#5' }];
p('K-901', 'smitte', 'Hvordan smitter forkjølelse?',
  ['Er det lurt når vi er forkjølet? Sett ring rundt tommel opp eller ned.', 'Hvordan vasker vi hendene? Skriv 2, 3 og 4.', 'Er det lurt? Sett ring rundt tommelen. Skriv så 2, 3 og 4 på håndvasken.'],
  'Vite hvordan forkjølelse smitter, og hva vi gjør for å passe på andre.',
  {
    letop: 'Å bli syk er ingens skyld. Snakk om hva alle kan gjøre, aldri om hvem som smittet.',
    weten: 'Forkjølelse kommer av virus. De følger med små dråper når vi hoster og nyser, og med hendene. Barnet kan komme tilbake til barnehagen når allmenntilstanden er god og det orker å være med på en vanlig dag. Vi vasker hendene når vi kommer inn, før mat, etter dobesøk og når vi har pusset nesa.',
    lv: [
      { zo: 'Vis med litt glitter på hendene hvordan virus flytter seg fra hånd til hånd og til lekene. Les spørsmålet ved bildet. Barnet setter ring rundt tommelen.',
        b: [oordeel({ n: 4, h: 690, bank: HINDRE.concat(PASSER) })], praat: 'Hva gjør du når du må nyse og ikke har papir?' },
      { zo: 'Vask hendene sammen først, så lenge at dere rekker å synge en liten sang. Det første bildet har fått nummer 1. Barnet finner resten av rekkefølgen.',
        b: [orde({ cols: 2, h: 690, given: 1, rijen: [[VASK[0], VASK[1], VASK[2], VASK[3]], [VASK[1], VASK[2], VASK[3], VASK[4]], [VASK[0], VASK[1], VASK[3], VASK[4]]] })], praat: 'Når på dagen må vi vaske hendene? Tell gangene sammen.' },
      { zo: 'Les spørsmålet ved bildene øverst. Barnet setter ring rundt tommelen og forklarer hvordan det kan gjøres bedre. Nederst setter barnet håndvasken i rekkefølge.',
        b: [oordeel({ n: 6, h: 500, bank: HINDRE.concat(PASSER) }), orde({ cols: 4, h: 230, given: 1, nr: true, rijen: [[VASK[0], VASK[1], VASK[2], VASK[3]], [VASK[1], VASK[2], VASK[3], VASK[4]], [VASK[0], VASK[1], VASK[3], VASK[4]]] })], praat: 'Hva er fint å ha rundt seg når man er syk?' },
    ],
  });

const PUSS = [{ w: 'tannkrem på børsten', p: 'a:smorjtandkram#5' }, { w: 'barnet pusser', p: 'a:borsta#5' }, { w: 'en voksen pusser etter', p: 'x:napoetsen' }, { w: 'barnet spytter', p: 'a:spotta#5' }];
p('K-968', 'tannpuss', 'Tannpuss morgen og kveld',
  ['Hva gjør vi først? Skriv 1, 2 og 3. Tegn tannbørsten din.', 'Hva bruker vi når vi pusser tennene? Sett ring rundt fire ting.', 'Hvor pusser børsten? Fargelegg ringen. Skriv så 1, 2 og 3.'],
  'Fortelle hvordan og når vi pusser tennene: to ganger om dagen, morgen og kveld.',
  {
    weten: 'Rådet er to ganger om dagen med fluortannkrem. Foresatte hjelper til med pussen til barnet er omtrent ti år. Spytt ut, men skyll ikke etterpå, så blir litt fluor igjen på tennene. Melketenner løsner av seg selv når de nye kommer.',
    letop: 'Hvert barn bruker bare sin egen børste. Forteller et barn at det ikke har tannbørste, ordne det stille sammen med foreldrene.',
    lv: [
      { zo: 'Vis det først med en stor børste og en bamse eller et gebiss. Er det en voksen som pusser på et av bildene, sier du: «Først pusser barnet selv, så pusser en voksen.» Barnet finner det vi gjør først, og skriver 1, 2 og 3.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[PUSS[0], PUSS[1], PUSS[3]], [PUSS[0], PUSS[1], PUSS[2]]] })], key: 'I den tomme ruta tegner barnet tannbørsten sin.', praat: 'Hvor lenge er to minutter? Syng sammen til timeglasset er tomt.' },
      { zo: 'Si navnet på bildene. Barnet setter ring rundt de fire tingene vi bruker når vi pusser tennene.',
        b: [alle({ need: 4, n: 9, cols: 3, h: 690, picMax: 150, say: 'Hva bruker vi når vi pusser tennene?', ja: ['tannborste', 'tannkrem', ['ei kran med vann', 'o:robinet'], 'timeglass', 'speil'], nee: ['kam', 'saks', 'kost', 'skje', 'pensel', 'hammer', 'lommelykt', 'visp'] })], praat: 'Når pusser du tennene? Hvem hjelper deg?' },
      { zo: 'Vis på et gebiss: innsida, utsida og der vi tygger. Barnet ser hvor børsten er, og fargelegger ringen. Etterpå setter det bildene i rekkefølge. Er det en voksen på et av dem, sier du: «Først pusser barnet selv, så pusser en voksen.»',
        b: [tabel({ n: 3, h: 380, headH: 104, colPx: 78, leadW: 160, kop: [['inni', 'innsida', 'x:kies#binnen'], ['uti', 'utsida', 'x:kies#buiten'], ['oppa', 'der vi tygger', 'x:kies#boven']], bak: [['binnen', 'innsida'], ['buiten', 'utsida'], ['boven', 'der vi tygger']].map(([k, w]) => [1, 2].map((n) => ({ t: [`tannbørsten: ${w}`, `x:poets#${k}${n}`], say: 'Hvor pusser børsten?', key: w }))) }), orde({ cols: 3, h: 230, rijen: [[PUSS[0], PUSS[1], PUSS[3]], [PUSS[0], PUSS[1], PUSS[2]]] })], praat: 'Hvilket sted er det lett å glemme?' },
    ],
  });

const NATT = [{ w: 'ta på pysjen', p: 's:pyjama#5' }, { w: 'pusse tennene', p: 's:cou-dents#5' }, { w: 'høre ei bok', p: 'x:nattbok' }, { w: 'sove', p: 'x:nattsov' }];
p('K-706', 'sovelek', 'Søvn og lek: Slik får kroppen det godt',
  ['God natt! Hva gjør barnet først? Skriv 1, 2 og 3. Tegn noe du gjør.', 'Rører kroppen seg mye, eller hviler den? Fargelegg ringen.', 'Sover vi godt av det? Sett ring rundt tommelen. Tegn at du leker, og tegn at du sover.'],
  'Fortelle hvorfor søvn, hvile og lek ute er godt for kroppen.',
  {
    weten: 'Barn på fem og seks år trenger omtrent ti til elleve timer søvn i døgnet. Barn bør røre på seg minst en time hver dag. Skjerm rett før leggetid kan gjøre det vanskeligere å sovne.',
    letop: 'Ikke alle barn har eget rom eller egen seng. Spør ikke om det i samlingsstunden.',
    lv: [
      { zo: 'Si: Alle gjør kvelden på sin måte. Slik gjør barnet på arket det. Les setningen under en gang eller to. Barnet setter bildene i rekkefølge: 1, 2 og 3.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [{ s: [NATT[0], NATT[2], NATT[3]], say: 'Barnet tar først på pysjen, så hører det ei bok, og så sover det.' }, { s: [NATT[1], NATT[2], NATT[3]], say: 'Barnet pusser først tennene, så hører det ei bok, og så sover det.' }, { s: [{ w: 'bade', p: 's:h-bain2' }, NATT[0], NATT[3]], say: 'Barnet bader først, så tar det på pysjen, og så sover det.' }] })], key: 'I den tomme ruta tegner barnet noe det selv gjør før det sover. Andre rekkefølger er mulige når barnet kan forklare dem.', praat: 'Hva hjelper deg å sovne?' },
      { zo: 'Prøv det først: Løp på stedet, legg dere så ned og bli helt stille. Se på raden: Rører kroppen seg mye, eller hviler den? Vi trenger begge deler hver dag.',
        b: [tabel({ n: 6, h: 690, headH: 128, colPx: 96, leadW: 170, kop: [['rorer', 'rører seg mye', 'x:rennen'], ['hviler', 'hviler', 'x:slaapbed']], bak: [[['spille fotball', 'a:fotboll'], ['sykle', 'a:cyklar'], ['hoppe tau', 'a:mRep'], ['klatre', 'w:klattra'], ['danse', 'a:dansar'], ['leke sisten', 'w:springa']], [['sove', 'a:sover'], ['høre på ei bok i sofaen', 'a:saga'], ['se stille i ei bok', 'a:lashorna'], ['ligge på matta', 'a:vilar'], ['høre ei bok på senga', 's:saga'], ['ligge i badekaret', 's:h-bain2']]] })], praat: 'Når blir du gladest: når du løper, eller når du hviler?' },
      { zo: 'Les setningen. Hjelper det oss å sove godt? Barnet setter ring rundt tommelen. Etterpå tegner det seg selv: til venstre når det leker, til høyre når det sover.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Barnet har lekt ute om dagen.', ok: true }, { t: 'Barnet hører på ei rolig bok på senga.', ok: true }, { t: 'Det er rolig og stille i rommet.', ok: true }, { t: 'Barnet legger seg omtrent til samme tid hver kveld.', ok: true }, { t: 'Barnet ser en skummel film rett før det skal sove.', ok: false }, { t: 'Barnet drikker et stort glass brus rett før det legger seg.', ok: false }, { t: 'Barnet hopper lenge i senga med lyset på.', ok: false }, { t: 'Barnet er redd i mørket, men sier det ikke til noen.', ok: false, key: 'si det til en voksen' }] }), teken({ n: 2, h: 240, bij: ['x:rennen', 'x:slaapbed'] })], praat: 'Hvordan kjennes det når du har sovet for lite?' },
    ],
  });

add({ sangbok: ['ei bok', 'classroom/book'] });
const ALDER = [['en baby', 0], ['et lite barn', 1], ['et barn i barnehagen', 2], ['en ungdom', 3], ['en voksen', 4], ['et gammelt menneske', 5]], liv = (L) => [1, 3, 5].map((v) => L.map((i) => ({ w: ALDER[i][0], p: `x:livet#${i}${v}` })));
const lp = (i, v) => [ALDER[i][0], `x:livet#${i}${v}`], SIER = [['«Jeg kan ikke gå ennå. Jeg drikker melk.»', 0, [2, 3, 4, 5]], ['«Jeg har nettopp lært å gå. Noen ganger ramler jeg.»', 1, [0, 3, 4, 5]], ['«Snart begynner jeg på skolen. Jeg gleder meg!»', 2, [0, 1, 4, 5]], ['«Jeg går på ungdomsskolen. Snart er jeg voksen.»', 3, [0, 1, 2, 5]], ['«I dag har jeg vært på jobb. Nå henter jeg i barnehagen.»', 4, [0, 1, 2]], ['«Jeg har levd lenge. Håret mitt har blitt grått.»', 5, [0, 1, 2, 3]]].flatMap(([say, i, x], j) => [1, 3].map((v) => ({ g: i, say, r: lp(i, v), x: x.map((q) => lp(q, v)) })));
p('K-471', 'livet', 'Fra baby til gammel: Et menneskeliv',
  ['Den yngste har fått nummer 1. Hvem kommer så? Skriv 2, 3 og 4.', 'Skriv 1 til 6, fra yngst til eldst. Sett ring rundt den som er like gammel som deg.', 'Hvem sier det? Lytt, og sett ring rundt den som sier det. Tegn deg selv som voksen.'],
  'Sette bilder av et menneskeliv i rekkefølge og se seg selv i det.',
  {
    letop: 'Barna ser forskjellige ut og vokser i sitt eget tempo. Sammenlign dem ikke. Har et barn nylig mistet noen, ta en prat med familien før dere bruker arket.',
    weten: 'Bildene viser den samme personen gjennom livet. Alle vokser og blir eldre, og ingen liv er like. Ikke alle får barn, og ikke alle voksne bor med noen.',
    lv: [
      { zo: 'Vis barna et bilde av deg selv som baby. På arket er det den samme personen på alle bildene. Babyen har fått nummer 1. Barnet skriver 2, 3 og 4.',
        b: [orde({ cols: 2, h: 690, given: 1, rijen: liv([0, 2, 4, 5]) })], praat: 'Hva kunne du ikke gjøre da du var baby, som du kan nå?' },
      { zo: 'Barnet finner den yngste og skriver 1, og fortsetter til 6 hos den eldste. Etterpå setter barnet ring rundt bildet av den som er omtrent like gammel som det selv.',
        b: [orde({ cols: 3, h: 660, rijen: liv([0, 1, 2, 3, 4, 5]) })], key: 'Ring rundt barnet i barnehagen (nummer 3).', praat: 'Kjenner du noen som er gamle? Hva kan de lære oss?' },
      { zo: 'Les det personen sier. Hvem kan det være: babyen, barnet, den voksne eller den gamle? Barnet setter ring rundt bildet. I ruta nederst tegner det seg selv som voksen, i gang med noe det gleder seg til å kunne.',
        b: [kies({ n: 3, k: 3, h: 450, picMax: 130, free: true, bank: SIER }), teken({ h: 226 })], praat: 'Hva vil du kunne når du blir stor?' },
    ],
  }, { slug: 'human-life-cycle', name: 'From Baby to Old Age: A Human Life' });
module.exports = LIST;
