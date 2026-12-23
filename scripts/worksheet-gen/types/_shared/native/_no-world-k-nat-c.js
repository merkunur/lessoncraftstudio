/**
 * _no-world-k-nat-c.js: the Norwegian pages of batch no-world-k (last year of barnehage), nature part c: building and inventing, the
 * garden box and the small animals, animals, repairing and taking care, stones. The same form as part a.
 */
'use strict';
const K = require('./_no-world-k-kit.js');
const { kies, tabel, oordeel, klopt, orde, lijn, teken, vrij, add, pic, cell, wOf, V } = K;
add(require('../../../data/sach/no-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, doel, spec, nieuw) => LIST.push({ id, mode, title, lv, doel, spec: { doel, ...spec }, ...(nieuw ? { nieuw } : {}) });
const nr = (env) => K.SV.noOf(env.ctx);
const T = K.T;
const strook = (fn, h = 150) => vrij((env) => { const l = fn(nr(env)); return { html: `<div style="display:flex;justify-content:center;gap:24px;width:${V}px;height:${h}px">${l.map((q) => cell(pic(q, 236, h - 14), `width:250px;height:${h}px;padding:4px`)).join('')}</div>`, words: l }; });

/* ================================================================ 9. bygge og finne opp */
const STOTT = [['x:toren#breed', true, 'Tårnet er breit nederst.'], ['x:toren#recht', true, 'Tre klosser ligger rett oppå hverandre.'], ['x:toren#brug', true, 'Brua ligger på to klosser.'], ['x:toren#huis', true, 'Huset er breit og har et tak på toppen.'], ['x:toren#punt', false, 'En stor kloss ligger på en spiss topp.'], ['x:toren#scheef', false, 'Hver kloss stikker langt ut over den under.'], ['x:toren#brugkort', false, 'Fjøla ligger på bare én kloss, helt i enden.'], ['x:toren#bal', false, 'Fjøla ligger på en ball.']];
const BYGG = [['Bygg ei bru som en lekebil kan kjøre under.', 'o:defi-pont'], ['Bygg et tårn som er høyere enn en stol.', 'o:defi-tour'], ['Bygg en garasje der bilen får plass.', 'x:opdracht#garage'], ['Bygg en mur som stopper en ball.', 'x:opdracht#muur'], ['Bygg et hus med tak som bamsen får plass i.', 'x:opdracht#huis']];
p('K-749', 'bygg', 'Vi bygger tårn og bruer: Blir det stående?',
  ['Blir det stående? Sett ring rundt tommel opp eller ned.', 'Tell klossene. Hvilken eske passer? Sett ring rundt den.', 'Tegn planen. Bygg. Tegn det dere bygde. Står det? Sett ring rundt tommelen.'],
  'Finne ut hva som gjør at et tårn eller ei bru blir stående.',
  {
    letop: 'Bygg ikke høyere enn nesa, og ikke der folk går. Bare den som har bygd, river.',
    lv: [
      { zo: 'Snakk sammen om hvordan det er bygd. Hva tror barnet: Blir det stående, eller faller det? Bygg det etterpå, og se om det stemte.',
        b: [oordeel({ n: 6, cols: 3, h: 690, bank: STOTT.map(([q, ok, say]) => ({ p: q, ok, say })) })], praat: 'Hva kan vi forandre så det vinglete tårnet blir stødig?' },
      { zo: 'Barnet teller klossene i byggverket og finner eska med akkurat så mange klosser.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 140, leadW: 170, free: true, namen: false, bank: [['breed', 6], ['recht', 3], ['huis', 5], ['poort', 4], ['trap', 7], ['muur', 8]].map(([b, n]) => ({ say: 'Tell klossene. Hvilken eske har akkurat nok?', lead: 'x:bouw#' + b, r: [`eska med ${n} klosser`, 'x:doos#' + n], x: [n - 1, n + 1, n + 2, n - 2].filter((q) => q > 1 && q < 10).map((q) => [`eska med ${q} klosser`, 'x:doos#' + q]) })) })], praat: 'Hva mer kan vi bygge av de samme klossene?' },
      { zo: (v) => `Les oppgaven: «${BYGG[(v - 1) % 5][0]}» I ruta med blyanten tegner barnet planen sin. I ruta med klossene tegner det det dere bygde. Nederst setter det ring rundt en tommel: Ble det stående?`,
        b: [strook((v) => [BYGG[(v - 1) % 5][1]], 170), teken({ n: 2, h: 400, bij: ['x:plan', 'x:klaar'] }), vrij(() => ({ html: `<div style="display:flex;justify-content:center;gap:30px;width:${V}px;height:90px">${[true, false].map((u) => cell(K.duim(u, 66), 'width:130px;height:88px;padding:4px')).join('')}</div>` }))], key: 'Det finnes mange måter å bygge det på. Byggverket gir svaret.', praat: 'Hva forandret du underveis? Hvorfor?' },
    ],
  });

add({ stige: ['en stige', 'tools/ladder'], potteplante: ['en potteplante', 'x:potteplante'], hengelaas: ['en hengelås', 'w:losenord'], komfyr: ['en komfyr', 'around the house/stove'], skrubb: ['et skrubbsår på kneet', 's:genou'], flasketom: ['ei tom flaske', 'o:bouteillefermee'], garnnoste: ['et garnnøste', 'w:garn'] });
const BRUK = [['saks', 'Vi skal klippe ut en papirfisk.', ['hammer', 'skje', 'kost']], ['nokkel', 'Vi skal låse døra.', ['kam', 'gaffel', 'lim']], ['paraply', 'Det regner, og vi vil ikke bli våte på håret.', ['stearinlys', 'visp', 'stige']], ['lommelykt', 'Vi leter etter noe i mørket.', ['visker', 'spade', 'skje']], ['hammer', 'Vi slår en spiker i ei fjøl sammen med en voksen.', ['kam', 'pensel', 'vannkanne']], ['kost', 'Det er smuler på gulvet.', ['saks', 'linjal', 'nokkel']], ['vannkanne', 'Plantene er tørste.', ['kost', 'hammer', 'visp']], ['visp', 'Vi skal lage krem av fløte.', ['nokkel', 'skrutrekker', 'blyant']], ['stige', 'En voksen skal hente noe høyt oppe.', ['botte', 'saks', 'visker']], ['lim', 'To papirbiter skal henge sammen.', ['vannkanne', 'gaffel', 'lommelykt']]];
p('K-748', 'bruk', 'Hva bruker vi det til?',
  ['Hva trenger vi? Sett ring rundt det.', 'Hva hører sammen? Tegn en strek.', 'Hva kan vi bruke i stedet? Sett ring rundt det. Finn opp en ting selv, og tegn den.'],
  'Fortelle hva vi bruker ting til, og finne en smart løsning.',
  {
    letop: 'Hammer, saks og andre skarpe ting bruker barnet sammen med en voksen.',
    lv: [
      { zo: 'Legg noen ekte ting på gulvet i samlingen. Les hva vi skal gjøre, og si navnet på de tre tingene. Barnet setter ring rundt det vi trenger.',
        b: [kies({ n: 4, h: 690, picMax: 138, free: true, bank: BRUK.map(([r, say, x]) => ({ say, r, x })) })], praat: 'Finn en ting i rommet som du ikke vet hva er til.' },
      { zo: 'Si navnet på alle bildene, først til venstre og så til høyre. Hvilke to bruker vi sammen? Barnet tegner en strek fra prikk til prikk.',
        b: [lijn({ n: 5, h: 700, picMax: 120, noem: true, paren: [{ l: 'tannborste', r: 'tannkrem' }, { l: 'hammer', r: 'spiker' }, { l: 'blyant', r: 'ark' }, { l: 'vannkanne', r: 'potteplante' }, { l: 'saape', r: 'haandkle' }, { l: 'fjernkontroll', r: 'tv' }, { l: 'kjele', r: 'komfyr' }, { l: 'plaster', r: 'skrubb' }, { l: 'hjelm', r: 'sykkel' }, { l: 'hengelaas', r: 'nokkel' }] })], praat: 'Hvilken av tingene kan vi bruke alene?' },
      { zo: 'Les hva som mangler. Hva av dette kan gjøre nesten samme jobben? La barnet forklare. I ruta nederst tegner det en ting det har funnet opp selv.',
        b: [kies({ n: 4, k: 3, h: 480, picMax: 108, leadW: 130, free: true, bank: [{ say: 'Spaden er borte. Hva kan vi grave i sanda med?', lead: 'o:c-sable', r: 'kopp', x: ['kam', 'tau', 'ark'] }, { say: 'Ballen er borte. Hva kan vi kaste og ta imot?', lead: 'a:mTunna', r: 'garnnoste', x: ['glass', 'saks', 'stige'] }, { say: 'Linjalen er borte. Hva kan vi tegne en rett strek langs?', lead: 'x:rechtelijn', r: 'pappeske', x: ['eple', 'tau', 'ball'] }, { say: 'Hagekanna er borte. Hva kan vi vanne planten med?', lead: 'x:potteplante', r: 'kopp', x: ['gaffel', 'kost', 'ark'] }, { say: 'Tromma er borte. Hva kan vi tromme på?', lead: 'x:trommelkind', r: 'kjele', x: ['pute', 'skjerf', 'garnnoste'] }, { say: 'Kjevla er borte. Hva kan vi rulle deigen flat med?', lead: 'a:p1', r: 'flasketom', x: ['gaffel', 'kam', 'saks'] }] }), teken({ h: 200 })], praat: 'Finn enda en løsning sammen. Det er som regel flere enn én.' },
    ],
  });

const LEDNING = ['stovsuger', 'kjoleskap', 'vaskemaskin', 'brodrister', 'tv', 'strykejern'], BATT = ['lommelykt', 'fjernkontroll', 'vekkerklokke', 'armbandsur', 'robot'], UTEN = ['saks', 'bok', 'kost', 'floyte', 'ball', 'visp', 'stearinlys', 'skje'];
p('K-975', 'strom', 'Strømdetektivene: Støpsel, batteri eller ingen strøm?',
  ['Trenger det strøm? Fargelegg ringen.', 'Støpsel, batteri eller ingen strøm? Fargelegg ringen.', 'Er det trygt? Sett ring rundt tommelen. Tegn noe som trenger strøm.'],
  'Oppdage hva som trenger strøm fra støpselet eller fra et batteri.',
  {
    letop: 'Barn rører aldri stikkontakter eller ødelagte ledninger. Knappebatterier er svært farlige å svelge: Bare en voksen bytter batteri.',
    lv: [
      { zo: 'Let med øynene i rommet først: Hva går på strøm? Si hva som er på bildet. Barnet fargelegger én ring.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 84, kop: [['strom', 'trenger strøm', 'o:ampoule#1'], ['uten', 'trenger ikke strøm', 'o:ampoule#0']], bak: [LEDNING.concat(['lommelykt', 'fjernkontroll']), UTEN] })], praat: 'Strømmen er gått. Hva virker ikke lenger hos oss?' },
      { zo: 'Vis fram et batteri, og pek på en stikkontakt på avstand. Si hva som er på bildet. Har det en ledning med støpsel, er det et batteri i det, eller trenger det ingen strøm?',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 80, kop: [['stopsel', 'støpsel', 'o:prise'], ['batteri', 'batteri', 'a:batteri'], ['ingen', 'ingen strøm', 'o:ampoule#0']], bak: [LEDNING, BATT, UTEN] })], weten: 'Noen ting finnes i flere slag: støvsugere med batteri, vekkerklokker med ledning og gamle klokker som trekkes opp. Sier barnet det, har det rett. Her gjelder bildet.', praat: 'Hvorfor har ikke lommelykta ledning?' },
      { zo: 'Les det barnet forteller. Er det trygt? Da setter barnet ring rundt tommel opp. Snakk om hva vi kan gjøre i stedet. I ruta nederst tegner barnet noe som trenger strøm.',
        b: [klopt({ n: 4, h: 440, bank: [
          { t: 'Stikkontakten er ødelagt. Jeg rører den ikke og roper på en voksen.', ok: true }, { t: 'Vi går ut alle sammen. Jeg slår av lyset.', ok: true }, { t: 'Lommelykta lyser ikke. Jeg ber en voksen bytte batteri.', ok: true }, { t: 'Jeg er våt på hendene. Jeg tørker dem før jeg slår på lampa.', ok: true },
          { t: 'Jeg åpner roboten og leker med batteriet.', ok: false }, { t: 'Jeg drar i ledningen for å få ut støpselet.', ok: false }, { t: 'Jeg setter vannglasset mitt ved siden av datamaskinen.', ok: false }, { t: 'Det er et hull i ledningen. Jeg teiper over det selv.', ok: false },
        ] }), teken({ h: 230 })], praat: 'Hvordan kan vi bruke litt mindre strøm her?' },
    ],
  });

add({ iTromme: ['ei tromme av en boks', 'a:burktrumma'], iGitar: ['en gitar av ei eske', 'a:gummilada'], iRasle: ['en rasleboks', 'a:skallra'], iPinner: ['rytmepinner', 'a:klangpinnar'], iRegn: ['en regnmaker', 'x:regenkoker'], ballong: ['en bit av en ballong', 'a:ballongskinn'], pinner2: ['to pinner', 'a:pinnar2'], riskorn: ['riskorn', 'a:ris'], papprør: ['et langt papprør', 'x:koker'], svamp: ['en svamp', 'kitchen tools/sponge'], maracas: ['maracas', 'x:sambabal'] });
p('K-784', 'instrument', 'Vi lager instrumenter',
  ['Hva trenger vi for å lage dette? Sett ring rundt det.', 'Hva hører til hvilket instrument? Tegn en strek.', 'Hvordan får vi lyd i det? Sett ring rundt bildet. Tegn instrumentet ditt.'],
  'Lage et instrument av vanlige ting og høre hvordan det låter.',
  {
    letop: 'Ballongbiter og løse korn er farlige i munnen: En voksen rydder dem bort med en gang. Teip lokket på rasleboksen godt.',
    lv: [
      { zo: 'La barna høre et hjemmelaget instrument først. Hva er det laget av? Si navnet på de tre tingene; barnet setter ring rundt det vi trenger.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 160, bank: [{ say: 'Ei tromme av en boks. Hva strekker vi over boksen?', lead: 'a:burktrumma', r: 'ballong', x: ['stein', 'bok', 'binders'] }, { say: 'En gitar av ei eske. Hva strekker vi rundt eska?', lead: 'a:gummilada', r: 'strikk', x: ['ark', 'eikenott', 'svamp'] }, { say: 'En rasleboks. Hva har vi inni?', lead: 'a:skallra', r: 'riskorn', x: ['garn', 'vannglass', 'fjaer'] }, { say: 'Rytmepinner. Hva slår vi mot hverandre?', lead: 'a:klangpinnar', r: 'pinner2', x: ['sokker', 'skjerf', 'lue'] }, { say: 'En regnmaker. Hva renner risen gjennom?', lead: 'x:regenkoker', r: 'papprør', x: ['pute', 'visker', 'eple'] }] })], praat: 'Låter ei stor tromme annerledes enn ei lita?' },
      { zo: 'Si navnet på instrumentene til venstre og tingene til høyre. Hva trenger vi for å lage hvert instrument? Barnet tegner en strek fra prikk til prikk.',
        b: [lijn({ n: 4, h: 690, picMax: 140, noem: true, paren: [{ l: 'iTromme', r: 'ballong' }, { l: 'iGitar', r: 'strikk' }, { l: 'iRasle', r: 'riskorn' }, { l: 'iPinner', r: 'pinner2' }, { l: 'iRegn', r: 'papprør' }], niet: (x, o) => ['iRasle', 'iRegn'].includes(x.l) && ['iRasle', 'iRegn'].includes(o.l) })], praat: 'Hvilket instrument kan låte både svakt og sterkt? Prøv.' },
      { zo: 'Gjør de fire bevegelsene sammen først: slå, knipse på strengene, blåse, riste. Si navnet på instrumentet. Barnet setter ring rundt bevegelsen. I ruta nederst tegner det instrumentet det vil lage.',
        b: [kies({ n: 4, k: 3, h: 470, picMax: 104, leadW: 140, free: true, dubbel: 1, namen: true, bank: [['tromme', 'slå'], ['gitar', 'knipse på strengene'], ['floyte', 'blåse'], ['trompet', 'blåse'], ['iRasle', 'riste'], ['xylofon', 'slå'], ['iGitar', 'knipse på strengene'], ['maracas', 'riste']].map(([d, r]) => { const G = { 'slå': 'o:g-frappe', 'knipse på strengene': 'o:g-pince', 'blåse': 'o:g-souffle', riste: 'o:g-secoue' }; return { say: `Hvordan får vi lyd i ${{ tromme: 'tromma', gitar: 'gitaren', floyte: 'fløyta', trompet: 'trompeten', iRasle: 'boksen med ris', xylofon: 'xylofonen', iGitar: 'gitaren av ei eske', maracas: 'maracasene' }[d]}?`, lead: K.pOf(d), g: r, r: [r, G[r]], x: Object.keys(G).filter((q) => q !== r).map((q) => [q, G[q]]) }; }) }), teken({ h: 210 })], praat: 'Spill en sang sammen. Hvem begynner, og hvem holder takten?' },
    ],
  });

/* ================================================================ 10. spire, så og høste */
const BONNE = ['bønna ligger på våt bomull', 'ei lita rot kommer ut', 'stilken bøyer seg opp', 'stilken retter seg ut', 'de to første bladene åpner seg', 'planten er stor og har mange blad'];
const bonne = (idx) => idx.map((i) => ({ w: BONNE[i], p: 'o:haricot#' + (i + 1) }));
p('K-702', 'spire', 'Spiredagboka mi',
  ['Hva kommer først? Skriv 1, 2, 3 og 4 under bildene.', 'Tegn planten fire ganger. Er den høyere eller like høy? Fargelegg ringen.', 'Hva kommer først? Skriv 1 til 6. Tegn hva som skjer etterpå.'],
  'Følge et frø som spirer, tegne det og se hva som forandrer seg.',
  {
    letop: 'Rå bønner spiser vi ikke; de kan gi vondt i magen. Frø skal ikke i nesa eller øret.',
    lv: [
      { zo: 'Legg noen tørre bønner på våt bomull i et glass i vinduskarmen. Se på bildene sammen, og finn frøet som ennå ikke har rot. Det er nummer 1.',
        b: [orde({ cols: 2, h: 690, rijen: [[0, 1, 3, 5], [0, 1, 2, 4], [0, 2, 4, 5], [1, 2, 3, 5], [0, 1, 4, 5]].map(bonne) })], key: 'Det tar omtrent to uker fra tørr bønne til plante med blad.', praat: 'Rota kommer først. Hva tror du planten bruker den til?' },
      { zo: 'Skriv datoen sammen med barnet. Tegn den dagen dere legger bønna på våt bomull, og så hver tredje eller fjerde dag. Barnet tegner det det ser, ikke det det tror skal komme. Under de tre siste rutene fargelegger det ringen: høyere enn sist, eller like høy?',
        b: [vrij((env) => { const ix = [[1, 2, 1], [2, 1, 2], [1, 1, 2], [2, 2, 1], [1, 2, 2]][(nr(env) - 1) % 5]; return { html: `<div data-vk-open="1" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;width:${V}px">${[0, 1, 2, 3].map((i) => `<div style="display:flex;flex-direction:column;gap:6px"><div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;height:256px"><div style="position:absolute;left:8px;top:8px">${K.num(i + 1)}</div></div>${i ? `<div style="display:flex;gap:8px">${(ix[i - 1] % 2 ? ['o:ico-grandit', 'o:ico-pareil'] : ['o:ico-pareil', 'o:ico-grandit']).map((q) => cell(pic(q, 56, 56, K.again) + K.RING(T.ink), 'flex:1 1 0;height:70px;gap:14px;padding:3px')).join('')}</div>` : `<div style="display:flex;gap:8px;justify-content:center">${cell(pic('o:haricot#1', 60, 60, K.again), 'flex:1 1 0;height:70px;padding:3px')}</div>`}</div>`).join('')}</div>`, words: ix }; })], key: 'Dagboka har ikke fasit. Tegn det dere ser, også når ingenting har skjedd.', praat: 'Hvor mange blad har planten nå? Hva har den fått siden sist?' },
      { zo: 'Barnet forteller hva som skjer på de seks bildene, og skriver tallene. I ruta nederst tegner det hva som skjer etterpå, når planten får stå i jord.',
        b: [orde({ cols: 3, h: 480, rijen: [bonne([0, 1, 2, 3, 4, 5])] }), teken({ h: 186 })], weten: 'I jord blir planten høy. Den blomstrer og får belger med nye bønner i. Da kan alt begynne på nytt.', praat: 'Hvor mange nye bønner tror du det blir av én?' },
    ],
  });

const REDD = [{ w: 'vi sår reddikfrø', p: 'a:o1' }, { w: 'vi vanner', p: 'a:o2' }, { w: 'det kommer blad', p: 'a:o3' }, { w: 'reddikene er store nok til å høstes', p: 'a:o4' }], JORD = [{ w: 'vi lager ei renne i jorda', p: 'w:sa1' }, { w: 'vi legger frøene i renna', p: 'w:sa2' }, { w: 'vi dekker frøene med jord', p: 'w:sa3' }, { w: 'vi vanner over jorda', p: 'w:sa4' }];
add({ fropose: ['en frøpose', 'o:sachetgraines'], plantespade: ['en plantespade', 'su/pflanzkelle'], rive: ['ei rive', 'o:rateaufer'], potte: ['ei potte med jord', 'o:pot'], kurv: ['en kurv', 'o:paniervide'], hansker: ['hagehansker', 'w:handskar'] });
p('K-972', 'pallekarm', 'Så, vanne og høste i pallekarmen',
  ['Hva gjør vi først? Skriv 1, 2 og 3. Tegn det du vil så, i den tomme ruta.', 'Hva gjør vi først? Skriv 1, 2, 3 og 4 i hver rekke. Tegn det dere vil høste.', 'Hva trenger vi til jobben? Sett ring rundt det. Tegn hagen deres.'],
  'Fortelle hva vi gjør fra frø til høst, og finne redskapet vi trenger.',
  {
    letop: 'Vask hendene etter arbeidet i jorda, og skyll grønnsakene før dere smaker. Riva ligger alltid med tennene ned.',
    lv: [
      { zo: 'Så noe på ordentlig først. Reddik er klar etter fire til seks uker, også i ei potte i vinduet. Barnet forteller hva som skjer på bildene, og skriver tallene.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[REDD[0], REDD[2], REDD[3]], [JORD[0], JORD[1], JORD[3]], [REDD[0], REDD[1], REDD[2]], [JORD[1], JORD[2], JORD[3]], [REDD[1], REDD[2], REDD[3]]] })], key: 'I den tomme ruta tegner barnet det det selv vil så.', praat: 'Hvordan vet vi at frøet vokser under jorda når vi ikke ser det?' },
      { zo: 'La barna fortelle først hvordan vi gjør det. Øverst sår vi og venter til vi kan høste. Nederst ser vi på nært hold hva vi gjør i jorda. Hver rekke har sin egen nummer 1. I ruta nederst tegner barnet noe dere vil høste.',
        b: [orde({ cols: 4, h: 250, nr: false, rijen: [REDD] }), orde({ cols: 4, h: 250, nr: false, rijen: [JORD] }), teken({ h: 206 })], key: 'I ruta nederst: Barnet velger selv.', praat: 'Hvorfor må vi vanne også når vi ikke ser noe grønt?' },
      { zo: 'Les hva vi skal gjøre. Hva trenger vi da? I ruta nederst tegner barnet pallekarmen, åkeren eller krukka deres slik den ser ut i dag.',
        b: [kies({ n: 4, h: 480, picMax: 104, free: true, bank: [{ say: 'Jorda er tørr.', r: 'vannkanne', x: ['rive', 'kurv', 'saks'] }, { say: 'Vi graver et lite hull til en settepotet.', r: 'plantespade', x: ['vannkanne', 'kurv', 'kost'] }, { say: 'Vi samler sammen bladene som ligger på jorda.', r: 'rive', x: ['fropose', 'vannkanne', 'skje'] }, { say: 'Vi høster reddiker. Hva legger vi dem i?', r: 'kurv', x: ['rive', 'fropose', 'vannkanne'] }, { say: 'Vi vil så noe nytt. Hva trenger vi?', r: 'fropose', x: ['stein', 'kost', 'kurv'] }, { say: 'Vi drar opp brennesler. Hva tar vi på først?', r: 'hansker', x: ['fropose', 'vannkanne', 'solhatt'] }, { say: 'Vi skal flytte en stor haug med jord.', r: 'trillebaar', x: ['vannkanne', 'fropose', 'skje'] }, { say: 'Den lille planten skal stå i vinduet. Hva setter vi den i?', r: 'potte', x: ['rive', 'plantespade', 'hansker'] }] }), teken({ h: 200 })], praat: 'Hvem kan vanne når barnehagen er stengt?' },
    ],
  });

const SEKS = ['marihone', 'maur', 'sommerfugl', 'humle', 'libelle'], NULL = ['snegl', 'brunsnegl', 'meitemark'], AATTE = ['edderkopp', 'skrukketroll', 'tusenbein'];
p('K-973', 'smaakryp', 'Småkryp: Hvor mange bein teller du?',
  ['Tell beina. Hvem har seks? Sett ring rundt småkrypet.', 'Ingen bein, seks bein eller åtte og flere? Fargelegg ringen.', 'Hør gåta. Hvem er jeg? Sett ring rundt småkrypet. Tegn et småkryp.'],
  'Se på småkryp på nært hold og sortere dem etter antall bein.',
  {
    letop: 'Vi ser på dyrene og lar dem leve. Løft steinen rolig, og legg den tilbake akkurat slik den lå. Vask hendene etterpå.',
    lv: [
      { zo: 'Let ute først, under en stein eller en planke. Ta gjerne med lupe. Si navnet på småkrypene i raden. Barnet teller beina med fingeren og setter ring rundt den som har seks.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 138, free: true, bank: SEKS.map((r, i) => ({ say: ['Hvem har seks bein?', 'Tell nøye: Hvem har seks?', 'Tell beina. Hvem har akkurat seks?', 'Finn den som har seks bein.', 'Hvilket av dyrene har seks bein?'][i], r, x: NULL.concat(AATTE) })) })], praat: 'Småkryp med seks bein er insekter. Hvilke har du sett her ute?' },
      { zo: 'Si navnet på småkrypet. Barnet teller beina og fargelegger ringen: ingen bein, seks bein, eller åtte og flere.',
        b: [tabel({ n: 6, h: 690, headH: 112, kop: [['null', 'ingen bein', 'x:poten#0'], ['seks', 'seks bein', 'x:poten#6'], ['aatte', 'åtte eller flere', 'x:poten#8']], bak: [NULL, SEKS, AATTE] })], weten: 'Skrukketrollet har fjorten bein. Det er ikke et insekt, men i slekt med krabben. Edderkoppen har åtte bein.', praat: 'Hvordan kommer sneglen seg fram uten bein?' },
      { zo: 'Les gåta to ganger. Barnet kan telle beina på fingrene mens det hører etter. I ruta nederst tegner det et småkryp, med så mange bein det skal ha.',
        b: [kies({ n: 4, k: 4, h: 510, picMax: 112, free: true, bank: [
          { say: 'Jeg har åtte bein, og jeg spinner nett.', r: 'edderkopp', x: ['maur', 'snegl', 'libelle', 'meitemark'] }, { say: 'Jeg har seks bein. Jeg er rød med svarte prikker.', r: 'marihone', x: ['edderkopp', 'humle', 'brunsnegl', 'skrukketroll'] },
          { say: 'Jeg har ingen bein, og jeg bærer huset mitt på ryggen.', r: 'snegl', x: ['meitemark', 'maur', 'skrukketroll', 'edderkopp'] }, { say: 'Jeg har ingen bein, og jeg graver ganger i jorda.', r: 'meitemark', x: ['tusenbein', 'snegl', 'maur', 'libelle'] },
          { say: 'Jeg har seks bein. Jeg er rund og lodden, og jeg brummer fra blomst til blomst.', r: 'humle', x: ['libelle', 'edderkopp', 'maur', 'skrukketroll'] }, { say: 'Jeg har fjorten bein, og jeg liker meg under en fuktig stein.', r: 'skrukketroll', x: ['maur', 'edderkopp', 'marihone', 'brunsnegl'] },
          { say: 'Jeg har seks bein og fire lange, blanke vinger. Jeg flyr over vannet.', r: 'libelle', x: ['snegl', 'marihone', 'tusenbein', 'meitemark'] }, { say: 'Jeg er bitte liten og har seks bein. Vi er mange, og vi bor i ei tue.', r: 'maur', x: ['sommerfugl', 'edderkopp', 'libelle', 'snegl'] },
        ] }), teken({ h: 160 })], praat: 'Lag en gåte om et småkryp sammen.' },
    ],
  });

/* ================================================================ 11. dyrene */
add({ hundemat: ['hundemat', 'w:torrfoder'], vannskaal: ['ei skål med friskt vann', 'w:vattenskal'], hoy: ['høy', 'w:ho'], bur: ['et reint bur', 'w:bur'], hundekurv: ['en kurv å sove i', 'x:mand'], akvarium: ['et akvarium med planter', 'o:aquariumvide'], fiskefor: ['fiskefôr', 'o:flocons'], klorestolpe: ['en klorestolpe', 'w:klosbrada'], kattedo: ['en kattedo', 'w:kattlada'], sjokolade: ['en sjokolade', 'At the Supermarket/chocolate_bar'], iskrem: ['en is', 'beach/ice_cream'] });
p('K-971', 'dyrestell', 'Vi er forsiktige med dyrene',
  ['Er det bra for dyret? Sett ring rundt tommel opp eller ned.', 'Hva trenger dyret? Sett ring rundt det.', 'Ville dyret ha likt det? Sett ring rundt tommelen. Tegn et dyr.'],
  'Se rolig på dyr og fortelle hva de trenger fra oss.',
  {
    letop: 'Spør alltid eieren før du klapper et dyr. La dyr som spiser, sover eller går sin vei, være i fred. Vask hendene etterpå, og husk allergi i gruppa.',
    lv: [
      { zo: 'Se på en snegl i en boks med lufthull en dag, og sett den så tilbake der dere fant den. Fortell hva barnet på bildet gjør. Er det bra for sneglen?',
        b: [oordeel({ n: 4, h: 690, bank: [{ p: 's:e-salade#1', ok: true, say: 'Barnet gir sneglen et salatblad.' }, { p: 's:e-eau#4', ok: true, say: 'Barnet spruter litt vann i boksen.' }, { p: 's:e-regarde#3', ok: true, say: 'Barnet ser på sneglen med lupe.' }, { p: 's:e-pose#5', ok: true, say: 'Barnet setter sneglen rolig ned.' }, { p: 's:e-secoue#*', ok: false, say: 'Barnet rister boksen.' }, { p: 's:e-tape#*', ok: false, say: 'Barnet banker hardt på glasset.' }, { p: 's:e-bonbon#*', ok: false, say: 'Barnet gir sneglen et sukkertøy.' }, { p: 's:e-soleil#*', ok: false, say: 'Barnet går fra boksen i den sterke sola.' }] })], praat: 'Hvordan ser du at et dyr er redd? En snegl trekker inn følehornene.' },
      { zo: 'Si navnet på dyret og de tre bildene. Hva trenger dyret? Barnet setter ring rundt det.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 160, free: true, bank: [{ say: 'Hunden er sulten. Hva får den?', lead: 'pets/dog', r: 'hundemat', x: ['sjokolade', 'hoy', 'fiskefor'] }, { say: 'Kaninen gnager hele dagen. Hva trenger den mye av?', lead: 'farm animals/rabbit', r: 'hoy', x: ['fiskefor', 'iskrem', 'sjokolade'] }, { say: 'Katten vil klore. Hva kan den klore på?', lead: 'pets/cat', r: 'klorestolpe', x: ['sofa', 'sko', 'bok'] }, { say: 'Hvor bor gullfisken?', lead: 'pets/goldfish', r: 'akvarium', x: ['hundekurv', 'bur', 'pappeske'] }, { say: 'Hvor kan marsvinet sove og spise?', lead: 'pets/guinea_pig', r: 'bur', x: ['akvarium', 'botte', 'sekk'] }, { say: 'Katten må tisse inne. Hvor går den?', lead: 'farm animals/cat', r: 'kattedo', x: ['seng', 'akvarium', 'sko'] }, { say: 'Det er en varm dag. Hva trenger hunden?', lead: 'farm animals/dog', r: 'vannskaal', x: ['iskrem', 'skjerf', 'hoy'] }, { say: 'Fisken får bitte litt mat. Hva?', lead: 'pets/fish', r: 'fiskefor', x: ['ost', 'hundemat', 'hoy'] }] })], praat: 'Hvem steller dyrene når eieren er på ferie?' },
      { zo: 'Les setningen, og tenk som dyret: Ville jeg ha likt det? I ruta nederst tegner barnet et dyr med alt det trenger rundt seg.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Jeg spør eieren: Får jeg klappe hunden din?', ok: true }, { t: 'Katten går sin vei. Jeg lar den gå.', ok: true }, { t: 'Jeg snakker lavt og sitter stille.', ok: true }, { t: 'Hunden spiser. Jeg venter til den er ferdig.', ok: true }, { t: 'Jeg setter marihøna tilbake på et blad.', ok: true }, { t: 'Hunden sover. Jeg klatrer opp på ryggen dens.', ok: false }, { t: 'Jeg løfter kaninen etter ørene.', ok: false }, { t: 'Jeg tar med meg frosken hjem i lomma.', ok: false }, { t: 'Jeg løper hylende mot sauene.', ok: false }, { t: 'Jeg gir hunden en bit sjokolade.', ok: false, key: 'hunden kan bli veldig syk av det' }] }), teken({ h: 230 })], praat: 'Dyr kan ikke si hva de vil. Hvordan viser de det?' },
    ],
  });

add({ gras: ['gras', 'spring/grass'], fisk: ['en fisk', 'n:stekelbaars'], notter: ['nøtter', 'x:hasselnott'], nektar: ['en blomst med nektar', 'su/pflanze-rotklee'], lauv: ['et grønt blad', 'o:fhetre#vert'], bladlus: ['bladlus på en stilk', 'su/rosier-pucerons'], oter: ['en oter', 'w:utter'] });
const MENY = [['ku', 'gras', ['mus', 'fisk', 'pizza'], 'kua'], ['oter', 'fisk', ['hoy', 'sjokolade', 'gras'], 'oteren'], ['ekorn', 'notter', ['fisk', 'sjokolade', 'gras'], 'ekornet'], ['svarttrost', 'meitemark', ['hoy', 'pizza', 'mus'], 'svarttrosten'], ['bie', 'nektar', ['mus', 'pizza', 'notter'], 'bia'], ['ugle', 'mus', ['gras', 'nektar', 'sjokolade'], 'ugla'], ['larve', 'lauv', ['fisk', 'sjokolade', 'mus'], 'larven'], ['marihone', 'bladlus', ['hoy', 'pizza', 'fisk'], 'marihøna']];
p('K-691', 'dyremat', 'Hva spiser dyrene?',
  ['Hva spiser dyret? Sett ring rundt det.', 'Hvem spiser hva? Tegn en strek.', 'Planter, dyr eller begge deler? Fargelegg ringen.'],
  'Oppdage hva dyr spiser: planter, andre dyr eller begge deler.',
  {
    letop: 'Mat til mennesker er ikke mat til dyr. Spør alltid før dere gir dyr på en gård noe å spise.',
    lv: [
      { zo: 'Si navnet på dyret til venstre og de tre bildene. Hva spiser dyret der det lever? Barnet setter ring rundt det.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 160, free: true, bank: MENY.map(([d, r, x, best]) => ({ say: `Hva spiser ${best}?`, lead: K.pOf(d), r, x })) })], praat: 'Hvilket dyr har du sett spise? Vis hvordan det gjorde.' },
      { zo: 'Si først navnet på alle dyrene til venstre og all maten til høyre. Barnet tegner en strek fra dyret til maten.',
        b: [lijn({ n: 5, h: 700, picMax: 118, noem: true, paren: MENY.map(([l, r]) => ({ l, r })) })], praat: 'Hvordan får ugla tak i musa? Og hvordan klarer musa å gjemme seg?' },
      { zo: 'Les hva dyret spiser. Barnet velger: bare planter, bare dyr eller begge deler. Mennesker kan også spise begge deler; noen spiser ikke kjøtt.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 80, kop: [['planter', 'planter', 'su/pflanze-weissklee'], ['dyr', 'dyr', 'x:dierhap'], ['begge', 'begge deler', 'x:allebei']], bak: [[{ t: 'ku', say: 'Kua spiser gras.' }, { t: 'elg', say: 'Elgen spiser kvister og blad.' }, { t: 'sau', say: 'Sauen spiser gras og urter.' }, { t: 'larve', say: 'Larven spiser blad.' }, { t: 'hare', say: 'Haren spiser gras, og bark om vinteren.' }], [{ t: 'ugle', say: 'Ugla spiser mus.' }, { t: 'oter', say: 'Oteren spiser fisk og krabber.' }, { t: 'svale', say: 'Svala spiser fluer og mygg.' }, { t: 'flaggermus', say: 'Flaggermusa spiser mygg og nattsommerfugler.' }, { t: 'edderkopp', say: 'Edderkoppen spiser fluer.' }], [{ t: 'svarttrost', say: 'Svarttrosten spiser meitemark og bær.' }, { t: 'gris', say: 'Grisen spiser korn, røtter og meitemark.' }, { t: 'hone', say: 'Høna spiser korn og småkryp.' }, { t: 'bjorn', say: 'Bjørnen spiser bær, maur og kjøtt.' }, { t: 'rev', say: 'Reven spiser mus og bær.' }]] })], praat: 'Hva skjer med ugla hvis det blir få mus en vinter?' },
    ],
  });

/* ================================================================ 12. ta vare på */
const HULL = [['sokken med hull', 'o:chaussettetrou', 'naal', 'Det er hull i sokken.'], ['boka som er revet', 'o:livredechire', 'teip', 'Ei side i boka er revet.'], ['jakka uten knapp', 'o:manteaubouton', 'naal', 'Knappen har falt av jakka.'], ['stolen med løs skrue', 'o:chaisevis', 'skrutrekker', 'Stolen vingler. En skrue er løs.'], ['den myke ballen', 'o:air#football.0', 'pumpe', 'Ballen er myk. Det er ikke hull i den.'], ['koppen uten hank', 'o:tassecarton', 'lim', 'Hanken har falt av koppen.'], ['roboten som står stille', 'o:robotpile', 'batterier', 'Roboten står stille. Det er tomt for strøm.'], ['fuglekassa', 'o:nichoircasse', 'hammer', 'Taket på fuglekassa har løsnet.']];
add({ naal: ['nål og tråd', 'o:aiguillefil'], pumpe: ['ei pumpe', 'a:pump'], batterier: ['nye batterier', 'a:batteri'] });
p('K-976', 'reparere', 'Reparere i stedet for å kaste',
  ['Hva kan vi reparere det med? Sett ring rundt det.', 'Hva hører sammen? Tegn en strek fra ødelagt til reparert.', 'Er det lurt? Sett ring rundt tommelen. Tegn noe dere kan lage av ei tom eske.'],
  'Finne ut hvordan vi kan reparere ødelagte ting eller bruke dem på nytt.',
  {
    letop: 'Nål, hammer og lim bruker barnet sammen med en voksen. Bare en voksen bytter batterier.',
    weten: 'Mange steder finnes det fiksefester og utlånssentraler. Der kan dere få hjelp til å reparere, eller låne ting i stedet for å kjøpe.',
    lv: [
      { zo: 'Let sammen: Er noe ødelagt hos oss? Les så hva som har skjedd i hver rad. Hva kan vi reparere det med?',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 170, free: true, bank: HULL.map(([, lead, r, say], i) => ({ say: say + ' Hva trenger vi?', lead, r, g: r, x: ['naal', 'teip', 'skrutrekker', 'pumpe', 'lim', 'batterier', 'hammer', 'vannkanne', 'skje', 'kam'].filter((q) => q !== r && !(r === 'lim' && q === 'teip') && !(r === 'teip' && q === 'lim') && !(r === 'hammer' && /lim|skru/.test(q)) && !(r === 'skrutrekker' && /hammer|lim/.test(q))).slice(i % 3, i % 3 + 4) })) })], praat: 'Hvem i barnehagen er flink til å reparere ting?' },
      { zo: 'Til venstre er tingen ødelagt, til høyre er den reparert. Barnet finner de to som er den samme tingen, og tegner en strek.',
        b: [lijn({ n: 5, h: 700, picMax: 122, paren: [{ l: ['en sokk med hull', 'o:chaussettetrou'], r: ['den stoppede sokken', 'x:heel#sok'] }, { l: ['ei bok som er revet', 'o:livredechire'], r: ['den teipede boka', 'x:heel#boek'] }, { l: ['en vinglete stol', 'o:chaisevis'], r: ['den stødige stolen', 'x:heel#stoel'] }, { l: ['en myk ball', 'o:air#football.0'], r: ['den oppblåste ballen', 'o:air#football.1'] }, { l: ['en kopp uten hank', 'o:tassecarton'], r: ['den limte koppen', 'x:heel#mok'] }, { l: ['en brukket blyant', 'o:crayoncasse'], r: ['den spissede blyanten', 'x:heel#potlood'] }] })], praat: 'Hva tar mest tid: å reparere eller å kjøpe nytt? Hva er best for jorda?' },
      { zo: 'Les setningen. Tar vi vare på tingene da? Da setter barnet ring rundt tommel opp. I ruta nederst tegner det noe dere kan lage av ei tom eske.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Jakka er for liten. Jeg gir den til fetteren min.', ok: true }, { t: 'Baksiden av arket er tom. Der kan jeg tegne.', ok: true }, { t: 'Vi har lagt puslespillet mange ganger. Vi bytter med naboen.', ok: true }, { t: 'Sykkelen er punktert. Vi lapper slangen.', ok: true }, { t: 'Av den tomme eska lager jeg en garasje.', ok: true }, { t: 'Én tusj er borte. Jeg kaster hele esken med tusjer.', ok: false }, { t: 'Buksa har en flekk. Jeg kaster den.', ok: false }, { t: 'Boka er revet. Da river jeg litt til.', ok: false }, { t: 'Batteriet er tomt. Jeg kaster hele leken.', ok: false }, { t: 'Stolen vingler. Vi kaster den og kjøper en ny.', ok: false }] }), teken({ h: 230 })], praat: 'Hva kan vi reparere sammen denne uka?' },
    ],
  });

add({ drikkeflaske: ['ei drikkeflaske', 'su/trinkflasche'], kartong: ['en drikkekartong', 'n:chocomel'], stoffpose: ['en handlepose av stoff', 'o:sactissu'], plastpose: ['en ny plastpose', 'w:kasse'], tørkepapir: ['tørkepapir', 'o:essuietout'], matboks: ['en matboks', 'su/brotdose'], liten: ['en liten plastpose', 'o:sachet'] });
p('K-778', 'jorda', 'Vi tar vare på jorda: Hva er lurt?',
  ['Er det bra for jorda? Sett ring rundt tommel opp eller ned.', 'Hva er best for jorda? Sett ring rundt bildet.', 'Hva hjalp vi med i dag? Fargelegg dagens ring. Tegn hvordan dere hjelper.'],
  'Velge det som er bra for jorda: rydde, spare og bruke om igjen.',
  {
    letop: 'Barna har ingen skyld i hvordan jorda har det. Hold dere til det de selv kan gjøre, og gled dere over det som lykkes.',
    weten: 'Kildesortering er ikke lik i alle kommuner. Se sammen hvilke dunker som står hos dere, og sjekk nettsidene til kommunen.',
    lv: [
      { zo: 'Fortell hva som skjer på bildet. Er det bra for jorda? Da setter barnet ring rundt tommel opp.',
        b: [oordeel({ n: 4, h: 690, bank: [{ p: 's:ferme-robinet#1', ok: true, say: 'Barnet skrur igjen vannkrana.' }, { p: 's:eteint#5', ok: true, say: 'Alle går ut. Barnet trykker på lysbryteren.' }, { p: 's:deuxcotes#2', ok: true, say: 'Barnet tegner på baksiden av arket også.' }, { p: 'a:sorterar#4', ok: true, say: 'Barna sorterer søpla.' }, { p: 's:jette#3', ok: true, say: 'Barnet legger papiret i søppelkassa.' }, { p: 's:lumiereseule', ok: false, say: 'Ingen er i rommet. Lampa lyser.' }, { p: 's:dechetparc#*', ok: false, say: 'Barnet går fra den tomme kartongen på bakken.' }, { p: 's:feuilleajetee#*', ok: false, say: 'Det er bare en liten ring på arket. Barnet kaster det.' }, { p: 's:fenetrechauffe', ok: false, say: 'Ovnen er på, og vinduet står åpent lenge.' }, { p: 'a:kranrinner#*', ok: false, say: 'Barnet går. Vannet renner.' }] })], praat: 'Hva kan vi gjøre her i dag?' },
      { zo: 'Si navnet på de to bildene i raden. Hva er best for jorda? Barnet setter ring rundt det og forteller hvorfor.',
        b: [kies({ n: 5, k: 2, h: 690, picMax: 116, namen: true, bank: [{ say: 'Vi skal ha med drikke på tur. Hva tar vi med det i?', r: 'drikkeflaske', x: ['kartong'] }, { say: 'Butikken er rett i nærheten. Hvordan kommer vi dit?', r: 'sykkel', x: [['en bil', 'vehicles/car']] }, { say: 'Vi handler. Hva bærer vi maten hjem i?', r: 'stoffpose', x: ['plastpose'] }, { say: 'Du er våt på hendene. Hva tørker du dem med?', r: 'haandkle', x: ['tørkepapir'] }, { say: 'Vi har lyst på ei ny bok. Hvor går vi?', r: ['biblioteket', 'm:bibliotek'], x: [['butikken', 'w:affar']] }, { say: 'Vi har med brødskiver. Hva ligger de i?', r: 'matboks', x: ['liten'] }, { say: 'Brusflaska er tom. Hvor går vi med den?', r: ['panteautomaten', 'm:pantautomat'], x: [['søppelkassa', 'around the house/trash_can']] }, { say: 'Du leker ikke med leken lenger. Hva gjør du?', r: ['gir den bort', 'o:ico-donne'], x: [['kaster den', 'x:kaster']] }, { say: 'Ingen er i rommet om kvelden. Hvordan skal lampa være?', r: ['av', 'o:ampoule#0'], x: [['på', 'o:ampoule#1']] }] })], praat: 'Noen ganger går det ikke, for eksempel når det er for langt å sykle. Hva gjør vi da?' },
      { zo: 'Velg én ting gruppa vil gjøre denne uka, for eksempel å rydde ute i fem minutter hver dag. De fem ringene er mandag til fredag. Hver dag fargelegger barnet dagens ring i de radene der dere fikk det til. I ruta nederst tegner det hvordan dere hjelper.',
        b: [vrij((env) => { const l = [['s:jette#1', 'a:sorterar#2', 's:ferme-robinet#3'], ['s:deuxcotes#4', 's:eteint#6', 'a:sorterar#5'], ['s:ferme-robinet#2', 's:jette#5', 's:deuxcotes#0'], ['a:sorterar#7', 's:eteint#1', 's:jette#4'], ['s:eteint#3', 's:deuxcotes#5', 's:ferme-robinet#6']][(nr(env) - 1) % 5]; return { html: `<div data-vk-open="1" style="display:flex;flex-direction:column;gap:12px;width:${V}px">${l.map((q) => `<div style="display:flex;align-items:center;gap:12px;height:116px;width:${V}px">${cell(pic(q, 144, 106), 'width:156px;height:116px;padding:3px', 'data-vk-look="1"')}${[0, 1, 2, 3, 4].map((i) => cell(pic('x:weekdag#' + i, 44, 44, K.again) + K.RING(T.ink), 'flex:1 1 0;height:116px;flex-direction:column;gap:8px;padding:4px')).join('')}</div>`).join('')}</div>`, words: l }; }), teken({ h: 306 })], key: 'Alle svar er riktige. Det gjør ikke noe om en dag blir borte.', praat: 'Hva gikk bra denne uka? Hva vil vi prøve neste uke?' },
    ],
  });

/* ================================================================ 13. steiner */
const FORM = { rund: 'rund', kant: 'kantete', flat: 'flat', liten: 'liten' }, FLATE = { graa: 'grå', stripe: 'stripete', prikk: 'prikkete', glitter: 'glitrende', rod: 'rød', svart: 'svart', hvit: 'hvit' };
const st = (k) => { const [f, m] = k.split('-'); return [`en ${FORM[f]}, ${FLATE[m]} stein`, 'x:steinen#' + k]; };
const sten = (say, r, x) => ({ g: r, say, r: st(r), x: x.map(st), key: st(r)[0] });
p('K-829', 'steiner', 'Vi ser nøye på steiner',
  ['Hør etter. Hvilken av de to steinene er det? Sett ring rundt den.', 'Hør etter. Hvilken av de tre steinene er det? Sett ring rundt den.', 'Hør to hint. Hvilken stein passer til begge? Sett ring rundt den. Tegn steinen din.'],
  'Se på steiner og fortelle om form, farge, striper og prikker.',
  {
    letop: 'Vi kaster aldri stein mot noen, og små steiner skal ikke i munnen.',
    lv: [
      { zo: 'La barna finne hver sin stein ute og kjenne på den først. Les så hintet til raden. Barnet ser på begge steinene før det setter ring rundt den ene.',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 160, free: true, namen: false, bank: [sten('Steinen har kanter du kan kjenne med fingeren.', 'kant-graa', ['rund-graa', 'rund-svart']), sten('Steinen har striper.', 'rund-stripe', ['rund-graa', 'rund-prikk']), sten('Steinen er så flat at vi kan kaste fiskesprett med den.', 'flat-rod', ['kant-rod', 'rund-hvit']), sten('Steinen har mange små prikker.', 'rund-prikk', ['rund-stripe', 'rund-graa']), sten('Steinen er mørk som natta.', 'rund-svart', ['rund-hvit', 'rund-graa']), sten('Steinen glitrer når vi snur på den.', 'kant-glitter', ['kant-graa', 'kant-rod']), sten('Steinen er den minste av de to.', 'liten-hvit', ['rund-hvit', 'kant-graa'])] })], praat: 'Hvordan kjennes steinen din: glatt eller ru, kald eller varm?' },
      { zo: 'Nå er det tre steiner. Les hintet to ganger. Barnet peker på hver stein og sier om den passer.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 138, free: true, namen: false, bank: [sten('Steinen har kanter.', 'kant-rod', ['rund-graa', 'flat-rod', 'rund-prikk']), sten('Steinen har striper.', 'flat-stripe', ['flat-rod', 'rund-prikk', 'kant-graa']), sten('Steinen er flat.', 'flat-rod', ['kant-rod', 'rund-stripe', 'rund-svart']), sten('Steinen har prikker.', 'rund-prikk', ['rund-stripe', 'kant-glitter', 'rund-hvit']), sten('Steinen er helt svart.', 'rund-svart', ['rund-graa', 'kant-graa', 'rund-stripe']), sten('Steinen glitrer.', 'kant-glitter', ['kant-graa', 'rund-prikk', 'kant-rod']), sten('Steinen er minst av alle.', 'liten-hvit', ['rund-hvit', 'kant-graa', 'rund-prikk'])] })], praat: 'Hvordan kan vi sortere steinene våre på en annen måte?' },
      { zo: 'Les begge hintene. Én stein passer til det ene, en annen til det andre; bare én passer til begge. I ruta nederst tegner barnet en stein det har funnet, med alle striper og prikker.',
        b: [kies({ n: 4, k: 4, h: 500, picMax: 108, free: true, namen: false, bank: [sten('Steinen er flat, og den har striper.', 'flat-stripe', ['flat-rod', 'rund-stripe', 'kant-graa']), sten('Steinen har kanter, og den er rød.', 'kant-rod', ['kant-graa', 'flat-rod', 'rund-svart']), sten('Steinen er hvit, og den er liten.', 'liten-hvit', ['rund-hvit', 'rund-graa', 'kant-graa']), sten('Steinen er rund, og den har striper.', 'rund-stripe', ['flat-stripe', 'rund-graa', 'kant-rod']), sten('Steinen har kanter, og den glitrer.', 'kant-glitter', ['kant-graa', 'rund-prikk', 'kant-rod']), sten('Steinen er rund, og den er svart.', 'rund-svart', ['rund-hvit', 'rund-graa', 'kant-graa']), sten('Steinen er rund, og den har prikker.', 'rund-prikk', ['rund-stripe', 'rund-svart', 'flat-rod'])] }), teken({ h: 180 })], weten: 'Steiner i elva og i fjæra er ofte runde: Vannet har rullet dem mot hverandre i veldig lang tid.', praat: 'Hvor fant du steinen din? Hvordan tror du den kom dit?' },
    ],
  });
module.exports = LIST;
