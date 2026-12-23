/**
 * _no-world-k-sam-b.js: the Norwegian pages of batch no-world-k (last year of barnehage), society part b: our place then and now, feasts
 * and buildings, big questions, helping, rights, fair, voting, quarrels, my own space. The same form as part a.
 */
'use strict';
const K = require('./_no-world-k-kit.js');
const { kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, teken, vrij, plaat, eigen, add, pic, cell, wOf, V } = K;
const Z = require('./_no-world-k-blok.js');
add(require('../../../data/sach/no-world-k.js').D);
const LIST = [], T = K.T;
const p = (id, mode, title, lv, doel, spec, nieuw) => LIST.push({ id, mode, title, lv, doel, spec: { doel, ...spec }, ...(nieuw ? { nieuw } : {}) });
const nr = (env) => K.SV.noOf(env.ctx);

/* ================================================================ 7. stedet vårt før og nå */
const STED = { butikk: ['Butikken: Hvordan får folk tak i varene her?', 'en butikk med disk', 'en butikk der vi finner varene selv'], melk: ['Melka: Hvordan kommer den fra gården her?', 'melkespann ved veien', 'en melkebil'], vei: ['Veien: Hvem bruker den?', 'en hest med kjerre på en grusvei', 'en buss på en asfaltert vei'], skole: ['Skolen: Hvordan ser den ut?', 'en gammel skole', 'en ny skole'] };
const SP = (k, i) => [STED[k][1 + i], `x:stedet#${k}${i ? 'n' : 'f'}`], SK = Object.keys(STED);
const FN2 = [['før', (px) => pic('o:ico-autrefois', px, px, K.again)], ['nå', (px) => pic('o:ico-aujourdhui', px, px, K.again)]];
/** two big pictures beside each other: the same place then and now; on every copy other things have stayed */
const TINGN = { fjell: 'fjellet', kirke: 'kirka', vann: 'vannet', hus: 'det røde huset', gjerde: 'gjerdet', tre: 'treet', kjerre: 'hesten med kjerra', blokk: 'boligblokka', butikk: 'butikken', bil: 'bilen' }, STAAR = require('./_no-world-k-art-5.js').STED, stt = (k) => [TINGN[k], 'x:stedting#' + k];
const toBilder = (h) => vrij((env) => { const c = (nr(env) - 1) % 5 + 1; const w = Math.floor((V - 14) / 2); return { html: `<div style="display:flex;gap:14px;width:${V}px;height:${h}px;flex-shrink:0">${[[`x:stedtid#${c}f`, 'o:ico-autrefois'], [`x:stedtid#${c}n`, 'o:ico-aujourdhui']].map(([q, ic]) => cell(`<div style="display:flex;align-items:center;gap:6px">${pic(ic, 52, 52, K.again)}${pic(q, h - 14, h - 14)}</div>`, `width:${w}px;height:${h}px;padding:4px`, 'data-vk-look="1"')).join('')}</div>`, words: [], namen: '' }; });
p('K-105', 'stedetfor', 'Stedet vårt da besteforeldrene var små',
  ['Er bildet fra før eller nå? Sett ring rundt riktig bilde.', 'Samme sted, før og nå: Tegn en strek mellom de to som hører sammen.', 'Hva finnes fortsatt? Sett ring rundt tre ting. Tegn noe som var her før.'],
  'Se hva som er nytt, og hva som er som før, på et sted man kjenner.',
  {
    weten: 'Biblioteket, kommunen og historielaget har ofte gamle bilder fra stedet der dere bor. Finn ett bilde, gå til det samme stedet og se: Hva står der fortsatt?',
    lv: [
      { zo: 'Fortell først: «Dette gamle bildet betyr før, og dette nye bildet betyr nå.» Se på bildet i hver rad. Barnet setter ring rundt det gamle eller det nye bildet.', b: [oordeel({ n: 4, h: 690, tekens: FN2, bank: SK.flatMap((k) => [0, 1].map((i) => ({ ok: i === 0, p: SP(k, i)[1], say: STED[k][0], key: SP(k, i)[0] }))) })], praat: 'Hva på bildet er annerledes enn hos oss?' },
      { zo: 'Til venstre er fire bilder fra gamle dager. Til høyre er det samme nå. Spør: Hva gjør de på bildet? Så finner barnet bildet som hører til.', b: [lijn({ n: 4, h: 690, paren: SK.map((k) => ({ say: STED[k][0], l: SP(k, 0), r: SP(k, 1) })) })], praat: 'Hva savner de som er gamle, tror du? Spør en av dem.' },
      { zo: 'Se godt på de to bildene øverst. Det er det samme stedet, først for lenge siden og så nå. Barnet setter ring rundt tre ting som er på begge bildene. Snakk så med en eldre person om hva som var her før, og la barnet tegne det.', b: [toBilder(210), K.wissel(...[1, 2, 3, 4, 5].map((c) => alle({ need: 3, n: 6, cols: 6, h: 150, picMax: 88, say: 'Hva er på begge bildene?', ja: STAAR[c][0].map(stt), nee: STAAR[c][1].concat(STAAR[c][2]).map(stt) }))), teken({ h: 290 })], letop: 'Noen barn har besteforeldre som vokste opp et helt annet sted. Deres steder teller like mye: «Hvordan var det der?»', praat: 'Hva tror du er her fortsatt når du er gammel?' },
    ],
  });

/* ================================================================ 8. høytider og livssyn */
const FEST = [
  ['bursdag', 'Noor fyller fem år i dag.', ['ei kake med fem lys', 'x:taartje#5'], 'en bursdag'], ['jul', 'Til jul tar mange noe grønt inn i stua og pynter det.', ['et juletre med lys', 'm:juletre'], 'jul'],
  ['id', 'Til id kommer gjestene, og alle får noe søtt.', ['småkaker og te', 'n:koekjesthee'], 'id'], ['divali', 'Til divali lyser det i mørket foran husene.', ['små oljelamper', 'n:lampjes'], 'divali'],
  ['hanukka', 'Til hanukka tenner mange jøder ett lys mer for hver kveld.', ['en lysestake med mange lys', 'n:kaarsen8'], 'hanukka'], ['paske', 'Til påske pynter mange med noe gult.', ['en gul kylling', 'easter/chick'], 'påske'],
  ['mai17', 'Den 17. mai er barna ute og feirer hele dagen.', ['barn med is og flagg', 'm:is17'], '17. mai'], ['fastelavn', 'Til fastelavn ser mange barn helt annerledes ut.', ['barn som har kledd seg ut', 's:fr-carnaval'], 'fastelavn'],
  ['lucia', 'På luciadagen synger barna tidlig om morgenen.', ['et luciatog', 'w:luciakid'], 'lucia'], ['nouruz', 'Nouruz er nyttår om våren. Hjemme pynter de bordet.', ['et bord med spirer, egg og epler', 'w:nouruzbord'], 'nouruz'],
];
// pictures that can belong to more than one feast never stand beside each other
const SAMMEN = { bursdag: ['id', 'divali', 'hanukka', 'mai17'], jul: ['id', 'hanukka', 'divali', 'lucia'], id: ['bursdag', 'jul', 'divali', 'nouruz'], divali: ['id', 'hanukka', 'jul', 'lucia', 'bursdag'], hanukka: ['divali', 'id', 'jul', 'lucia', 'bursdag'], paske: ['nouruz'], mai17: ['bursdag'], fastelavn: ['lucia'], lucia: ['jul', 'divali', 'hanukka', 'fastelavn'], nouruz: ['id', 'paske'] };
const fx = (g) => FEST.filter((q) => q[0] !== g && !SAMMEN[g].includes(q[0])).map((q) => q[2]);
p('K-965', 'hoytider', 'Høytider i familiene våre: Hva hører til?',
  ['Lytt. Hva hører til denne festen? Sett ring rundt bildet.', 'Lytt til navnet på festen. Hvilket bilde hører til? Sett ring rundt det.', 'Hva gjør folk ofte på fest? Sett ring rundt fire ting. Tegn en fest.'],
  'Kjenne til høytider i mange familier og fortelle om en fest jeg feirer.',
  {
    zonder: ['mane', 'stjarna'],
    letop: 'Alle høytider er like viktige, og noen familier feirer ikke. Be aldri et barn om å fortelle på vegne av en religion eller et livssyn. Den som vil, forteller.',
    weten: 'Id, divali og hanukka kommer på forskjellige datoer fra år til år. Se i kalenderen når de er i år. Kristne feirer jul fordi Jesus ble født; mange andre feirer jul som en familiefest.',
    lv: [
      { zo: 'Les setningen. Barnet finner det som hører til. Fortell gjerne litt mer om festen.', b: [kies({ n: 3, k: 3, h: 690, picMax: 160, bank: FEST.map(([g, say, r]) => ({ g, say, r, x: fx(g) })) })], praat: 'Hvilken fest gleder du deg til?' },
      { zo: 'Fortell først kort hvordan folk feirer festene (se under). Les så spørsmålene; nå er det fire bilder i raden.', weten: 'Bursdag: kake med lys. Jul: tre med lys. Id: besøk, småkaker og te. Divali: små oljelamper. Hanukka: ett lys mer hver kveld. Påske: gule kyllinger. 17. mai: flagg og is. Fastelavn: utkledning. Lucia: tog i hvite klær. Nouruz: et bord med spirer, egg og epler.', b: [kies({ n: 4, k: 4, h: 690, picMax: 130, free: true, bank: FEST.map(([g, , r, w]) => ({ g, say: `Hvilket bilde hører til ${w}?`, r, x: fx(g) })) })], praat: 'På hvilke fester er det mange lys? Hvorfor tenner vi lys når det er mørkt ute?' },
      { zo: 'Snakk først om festene barna kjenner. Hva gjør folk ofte når de feirer? Barnet setter ring rundt fire ting. I ruta tegner barnet en fest: hjemme, hos noen det er glad i, eller i barnehagen.', b: [alle({ need: 4, n: 8, cols: 4, h: 350, picMax: 124, say: 'Hva gjør folk ofte på fest?', ja: [['spise sammen', 's:sab-gouter'], ['synge', 'a:sjunger'], ['danse', 'a:dansar'], ['gi gaver', 'x:geef'], ['få besøk', 'w:halsapa']], nee: [['lappe et sykkelhjul', 'x:bandplak'], ['krangle om en bil', 'a:drarbil'], ['ligge syk i senga', 'a:hemmasjuk'], ['pusse tenner', 'a:borsta']] }), teken({ h: 330 })], praat: 'Hvordan kan en fest bli fin for alle som er der?' },
    ],
  });

const BYGG = { kirke: ['ei kirke', 'x:kerk'], moske: ['en moské', 'x:moskee'], synagoge: ['en synagoge', 'x:synagoge'], tempel: ['et hindutempel', 'x:mandir'] };
const TEGN = { kirke: ['en hane', 'x:top#haan'], moske: ['en halvmåne', 'x:top#maan'], synagoge: ['en stjerne med seks spisser', 'x:top#ster'], tempel: ['et oransje flagg', 'x:top#vlag'] };
const ANDRE = [['en skole', 'm:skolen'], ['en butikk', 'w:affar'], ['et naust', 'm:naust'], ['en brannstasjon', 'm:brannstasjon']];
p('K-780', 'bygninger', 'Kirke, moské, synagoge og tempel',
  ['Lytt. Hvilken bygning er det? Sett ring rundt den.', 'Hvilket tegn ser du på bygningen? Tegn en strek.', 'Hvordan er vi på besøk? Sett ring rundt tommelen. Tegn en fin bygning.'],
  'Kjenne igjen bygninger der folk møtes, og vite hvordan vi er på besøk.',
  {
    zonder: ['mane', 'stjarna'],
    weten: 'Ikke alle kirker har en hane, og ikke alle moskeer har kuppel. Mange steder i Norge møtes folk i helt vanlige hus. Humanister har seremonier, for eksempel navnefest og konfirmasjon, ofte i et kulturhus eller et rådhus.',
    lv: [
      { zo: 'Les det vi kan se utenpå. Barnet finner bygningen. Fortell at folk møtes der for å synge, be, lytte eller være stille.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 146, free: true, bank: [{ say: 'Dette er ei kirke. Finn det høye tårnet med ei klokke på.', r: BYGG.kirke, g: 1 }, { say: 'Dette er en moské. Finn den runde kuppelen og det tynne tårnet.', r: BYGG.moske, g: 2 }, { say: 'Dette er en synagoge. Finn stjerna over døra.', r: BYGG.synagoge, g: 3 }, { say: 'Dette er et hindutempel. Finn de tre spisse tårnene.', r: BYGG.tempel, g: 4 }].map((q) => ({ ...q, x: Object.values(BYGG).filter((z) => z !== q.r).concat(ANDRE) })) })], praat: 'Hvilken av bygningene har du sett? Hvor?' },
      { zo: 'Se godt på hver bygning. Hva er det på den? Til høyre er det samme tegnet stort. Barnet tegner en strek. Si at det ofte er slik, men ikke alltid.', b: [lijn({ n: 4, h: 690, picMax: 150, vast: true, paren: Object.keys(BYGG).map((k) => ({ say: 'Hvilket tegn ser du på bygningen?', l: k === 'kirke' ? [BYGG.kirke[0], 'x:kerk#haan'] : BYGG[k], r: TEGN[k] })) })], praat: 'Er det et tegn på barnehagen vår? Hvilket tegn kunne vi hatt?' },
      { zo: 'Fortell: «Vi skal på besøk med gruppa.» Les setningene. I ruta nederst tegner barnet en fin bygning der alle er velkommen.', b: [klopt({ n: 4, h: 440, bank: [{ t: 'Jeg snakker lavt når andre er stille.', ok: true }, { t: 'Jeg tar av meg skoene når noen ber om det.', ok: true }, { t: 'Jeg spør om det jeg ikke forstår.', ok: true }, { t: 'Jeg ser med øynene og spør før jeg tar på noe.', ok: true }, { t: 'Jeg venter når noen sitter stille og ber.', ok: true }, { t: 'Jeg løper rundt mellom folk.', ok: false }, { t: 'Jeg ler av det jeg ikke har sett før.', ok: false }, { t: 'Jeg tar lysene og leker med dem.', ok: false }, { t: 'Jeg roper for å høre ekkoet.', ok: false }] }), teken({ h: 236 })], praat: 'Hvor blir du stille og rolig?' },
    ],
  });

/* ---- store spørsmål: ingen fasit */
const STORE = [['a:leker', 'Hva er en venn?'], ['pets/cat', 'Hva tenker en katt på?'], ['w:stjarnorna', 'Hvor slutter himmelen?'], ['o:ico-coeurvite', 'Hvordan vet du at noen er glad i deg?'], ['o:rep-arbre', 'Kan et tre ha det godt?'], ['christmas/present', 'Er det best å gi eller å få?'], ['a:sover', 'Hvor kommer drømmene fra?'], ['toys/dinosaur', 'Hvordan var verden før det fantes mennesker?']];
/** the questions with their pictures; boxes: how many empty boxes stand beside each picture */
const spm = ({ n, boxes, h, iks = [] }) => (env) => {
  const got = K.deal(STORE, n, env.ctx, env.tag), gap = 12, rh = Math.floor((h - (n - 1) * gap) / n), lw = 158, bw = Math.floor((V - lw - boxes * 10 - 50) / boxes);
  return { rows: n, say: got.map((q) => q[1]), key: [], words: got.map((q) => q[1]), namen: '', html: `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${V}px;flex-shrink:0">${got.map((q, i) => `<div style="display:flex;align-items:center;gap:10px;width:${V}px;height:${rh}px">${K.num(i + 1 + env.first)}${cell(pic(q[0], lw - 14, Math.min(rh - 12, 150), K.again), `width:${lw}px;height:${rh}px;padding:4px;background:${T.tealSoft};border-color:${T.tealSoft};flex-shrink:0`)}${Array.from({ length: boxes }, (_, j) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;width:${bw}px;height:${rh}px;flex-shrink:0">${iks[j] ? `<div style="position:absolute;left:6px;top:6px">${pic(iks[j], 56, 56, K.again)}</div>` : ''}</div>`).join('')}</div>`).join('')}</div>` };
};
p('K-785', 'store', 'Store spørsmål: Hva tenker du?',
  ['Lytt til de to spørsmålene. Tegn det du tenker, i ruta ved siden av.', 'Lytt til spørsmålene. Tegn det du tenker, og det en venn tenker.', 'Lytt til spørsmålet. Tegn det du tenker. Tegn et spørsmål du lurer på.'],
  'Undre seg over et stort spørsmål og fortelle hva jeg selv tenker.',
  {
    letop: 'Disse spørsmålene har ingen fasit. Ikke fortell hva du selv mener, men spør: «Hvordan kom du på det? Er det noen som tenker noe annet?» Et barn kan også la være å svare.',
    lv: [
      { zo: 'Les det ene spørsmålet, og vær stille litt så alle får tenke. Barnet tegner tanken sin. Skriv ned det barnet sier.', b: [spm({ n: 2, boxes: 1, h: 690 })], key: 'Det finnes ikke noe riktig eller galt svar.', praat: 'Hva sa en annen som du ikke hadde tenkt på?' },
      { zo: 'Barnet tegner sin egen tanke i ruta med ett barn. Så spør det en venn og tegner tanken til vennen i ruta med to barn.', b: [spm({ n: 2, boxes: 2, h: 690, iks: ['x:ettbarn', 'x:tovenner'] })], key: 'Det finnes ikke noe riktig eller galt svar.', praat: 'Kan to tenke forskjellig og være venner likevel?' },
      { zo: 'Les spørsmålet i samlingen. Barnet tegner tanken sin i den øverste ruta. I ruta nederst tegner barnet noe det selv lurer på. Skriv ned spørsmålet.', b: [spm({ n: 1, boxes: 1, h: 380 }), teken({ h: 290, bij: ['o:ico-pense'] })], key: 'Det finnes ikke noe riktig eller galt svar.', praat: 'Hvem kan vi spørre om det du lurer på?' },
    ],
  });

const TRE = [['ja', 'm:tommel'], ['nei', 'x:duimneer'], ['jeg vet ikke ennå', 'o:ico-pense']];
const STORT = [{ lead: 'o:caillou', say: 'Kan en stein være glad?' }, { lead: 'toys/teddy_bear', say: 'Kan en bamse være en venn?' }, { lead: 'pets/dog', say: 'Kan en hund tenke?' }, { lead: 'winter/snowman', say: 'Kan en snømann ha det bra eller vondt?' }, { lead: 'w:stjarnorna', say: 'Bor det noen langt der ute blant stjernene?' }, { lead: 'o:ico-coeurvite', say: 'Kan du være glad i noen du aldri ser?' }, { lead: 'accessories/crown', say: 'Er en konge alltid glad?' }, { lead: 'christmas/present', say: 'Er en gave du har laget selv, en ordentlig gave?' }].map((q) => ({ ...q, o: TRE }));
p('K-790', 'mangesvar', 'Ett spørsmål, mange svar',
  ['Hva tenker du? Fargelegg én ring, og fortell hvorfor.', 'Fargelegg én ring hver. Du: svart ring. Vennen din: oransje ring.', 'Tenk først, og snakk så sammen. Fargelegg én ring. Tegn svaret ditt.'],
  'Ta stilling til et spørsmål, si hvorfor og lytte til andres svar.',
  {
    letop: 'Barna får ulike svar hjemme, og svarene kan stå side om side. Si ikke hvem som har rett, men spør: «Hvorfor tenker du det? Er det noen som tenker noe annet?»',
    lv: [
      { zo: 'Les ett spørsmål, og gi barnet god tid. Tommel opp er ja, tommel ned er nei, og fjeset med spørsmålstegn er «jeg vet ikke ennå». Alle tre er gode svar.', b: [eigen({ rijen: STORT, n: 3, k: 3, h: 690, leadW: 170, picMax: 130 })], key: 'Det finnes ikke noe riktig eller galt svar.', praat: 'Er det noen som tenkte ja først og nei nå? Det er lov å ombestemme seg.' },
      { zo: 'Barnet som eier arket, bruker den svarte ringen, vennen bruker den oransje. Så forteller de hverandre hvorfor.', b: [eigen({ rijen: STORT, n: 4, k: 3, h: 690, leadW: 140, picMax: 100, twee: true })], key: 'Det finnes ikke noe riktig eller galt svar.', praat: 'Hva sa vennen din som du ikke hadde tenkt på?' },
      { zo: 'Les spørsmålet i samlingen. Først er alle stille og tenker. Etter samtalen fargelegger barnet én ring og tegner i den store ruta hvorfor det tenker det.', b: [eigen({ rijen: STORT, n: 1, k: 3, h: 210, leadW: 190, picMax: 130 }), teken({ h: 470 })], key: 'Det finnes ikke noe riktig eller galt svar. Skriv ned det barnet forteller til tegningen.', praat: 'Hvilket spørsmål vil du at vi skal snakke om neste gang?' },
    ],
  });

/* ================================================================ 9. hjelpe, rettigheter, rettferdig */
const HJELP = [
  { say: 'Barnet har falt og slått kneet.', l: ['et skrubbsår på kneet', 's:genou'], r: ['et plaster', 'su/pflaster'] }, { say: 'Barnet får ikke jakka på.', l: ['et erme som sitter fast', 's:manchecoincee'], r: ['hjelpe med ermet', 'o:ai-manche'] },
  { say: 'Posene er tunge.', l: ['tunge poser', 'a:tung'], r: ['bære sammen', 'o:ai-porter'] }, { say: 'Glasset har veltet.', l: ['melk på bordet', 's:laitrenverse'], r: ['en klut', 'x:doek'] }, { say: 'Barnet står alene og vil være med.', l: ['stå alene', 'a:ensam'], r: ['ta med i leken', 'o:ai-main'] },
  { say: 'Barnet blir vått av regnet.', l: ['stå ute i regnet', 'a:blot'], r: ['dele paraply', 'o:ai-parapluie'] }, { say: 'Barnet er tørst.', l: ['være tørst', 'a:torstig'], r: ['et glass vann', 'o:verreeau'] },
];
p('K-786', 'hjelpe', 'Å hjelpe: Hvem trenger hva?',
  ['Hva hjelper her? Sett ring rundt det.', 'Hvem trenger hva? Tegn en strek.', 'Hvordan hjelper du best? Sett ring rundt 1, 2 eller 3.'],
  'Se hva en annen trenger, spørre først og hjelpe på en god måte.',
  {
    lv: [
      { zo: 'Fortell hva som har hendt. Spør først: «Hva ville du sagt?» Så setter barnet ring rundt det som hjelper.', b: [kies({ n: 4, k: 2, h: 690, picMax: 150, leadW: 210, free: true, bank: HJELP.map((q) => ({ say: q.say, lead: q.l[1], r: q.r, x: HJELP.map((z) => z.r).filter((z) => z !== q.r && !(/pflaster|doek/.test(q.r[1]) && /ai-(manche|main|porter)$/.test(z[1])) && !(q.r[1] === 'o:ai-main' && z[1] === 'o:ai-parapluie') && !(q.r[1] === 'o:ai-parapluie' && /ai-main|doek/.test(z[1]))) })) })], praat: 'Hvem har hjulpet deg i dag?' },
      { zo: 'Til venstre er det noen som trenger hjelp. Til høyre er det som hjelper. Les, og la barnet tegne strekene.', b: [lijn({ n: 5, h: 700, picMax: 124, paren: HJELP })], praat: 'Hva sier du når noen ikke vil ha hjelp?' },
      { zo: 'Les det som hender, og les så de tre setningene. Hvilken passer best for den andre?', b: [hoor({ n: 4, h: 690, leadW: 190, bank: [
        { v: 'Vennen din får ikke igjen jakka.', lead: 's:blousonbloque', r: 'Jeg spør: «Skal jeg hjelpe deg?»', x: ['Jeg drar glidelåsen opp så hardt jeg kan.', 'Jeg sier: «Det klarte jeg da jeg var fire.»', 'Jeg går ut uten ham.'] }, { v: 'Et barn har slått kneet sitt.', lead: 's:genou', r: 'Jeg blir hos barnet og roper på en voksen.', x: ['Jeg løper vekk, for det blør.', 'Jeg sier at han må slutte å gråte så høyt.', 'Jeg gnir jord på såret.'] },
        { v: 'Et barn bygger og sier: «Jeg vil klare det selv.»', lead: 'a:t1', r: 'Jeg ser på og hjelper når hun spør.', x: ['Jeg legger på den siste klossen fort.', 'Jeg sier at jeg er mye bedre til å bygge.', 'Jeg tar en kloss nederst.'] }, { v: 'Et barn er lei seg.', lead: 'a:nashand', r: 'Jeg spør om jeg skal sitte hos ham.', x: ['Jeg sier: «Ikke tull sånn.»', 'Jeg forteller alle at han gråter.', 'Jeg klemmer ham selv om han ikke vil ha en klem.'] },
        { v: 'Naboen bærer tunge poser.', lead: 'a:tung', r: 'Jeg spør: «Kan jeg bære noe for deg?»', x: ['Jeg drar en pose ut av hånden hennes.', 'Jeg kikker etter noe godt i posen.', 'Jeg sier at hun må kjøpe mindre.'] }, { v: 'Et barn har veltet melka si.', lead: 's:laitrenverse', r: 'Jeg henter en klut og tørker med ham.', x: ['Jeg roper: «Se, for et søl!»', 'Jeg skyver glasset bort til en annen.', 'Jeg venter og ser hva som skjer.'] },
      ] })], praat: 'Når vil du helst klare noe selv?' },
    ],
  });

const RETT = [['leke', 'a:leker'], ['gå på skole', 'a:forskola'], ['få hjelp når jeg er syk', 'm:legebesok'], ['si hva jeg mener', 'm:mening'], ['hvile og sove', 'a:sover'], ['ha et trygt sted å bo', 'o:hab-pavillon'], ['få nok mat', 'a:lunch'], ['ha voksne som passer på meg', 'a:kram']];
const ONSKE = [['en leketøysrobot', 'toys/robot'], ['en ny sykkel', 'vehicles/bicycle'], ['en hundevalp', 'pets/dog'], ['godteri hver dag', 'At the Supermarket/candy'], ['mange gaver', 'christmas/present'], ['ei gullkrone', 'accessories/crown'], ['en stor dinosaur', 'toys/dinosaur'], ['en tv på rommet', 'o:fil#tele']];
const ROB = [['alle', 'en rettighet', 'x:kring'], ['onske', 'et ønske', 'christmas/present']];
p('K-751', 'rettigheter', 'Alle barn har rettigheter',
  ['Er det noe alle barn har rett til, eller et ønske? Fargelegg riktig ring.', 'Rettighet eller ønske? Fargelegg riktig ring.', 'Hva har alle barn rett til? Sett ring rundt fire ting. Tegn den viktigste.'],
  'Vite noe alle barn har rett til, og skille det fra noe man ønsker seg.',
  {
    weten: 'FNs barnekonvensjon gjelder for alle barn i Norge og i nesten alle andre land. Den gjelder uansett hva barnet kan, hvor det kommer fra, og hva familien tror på.',
    letop: 'Et barn kan fortelle at det mangler noe viktig. Lytt, takk for at det forteller, og snakk med barnet alene etterpå. De voksne i barnehagen har plikt til å følge det opp.',
    lv: [
      { zo: 'Forklar bildene øverst: Barna i ring betyr «alle barn har rett til det». Gaven betyr «det er et ønske». Les ett bilde om gangen. Det er lov å ønske seg noe, men en rettighet har alle.', b: [tabel({ n: 4, h: 690, headH: 124, colPx: 100, leadW: 200, kop: ROB, bak: [RETT, ONSKE] })], praat: 'Hvem kan hjelpe et barn som ikke får det det har rett til?' },
      { zo: 'Barna i ring betyr «alle barn har rett til det». Gaven betyr «det er et ønske». Nå er det seks rader. Les, og la barnet bestemme.', b: [tabel({ n: 6, h: 690, headH: 114, colPx: 84, leadW: 160, kop: ROB, bak: [RETT, ONSKE] })], praat: 'Hva hadde skjedd hvis barn ikke fikk lov til å leke?' },
      { zo: 'Les spørsmålet. Fire av bildene er rettigheter, resten er ønsker. I ruta tegner barnet rettigheten det synes er viktigst.', b: [alle({ need: 4, n: 8, cols: 4, h: 400, picMax: 130, say: 'Hva har alle barn rett til?', ja: RETT, nee: ONSKE }), teken({ h: 280 })], key: 'I ruta: Alt er riktig. La barnet fortelle hvorfor.', praat: 'Når får du være med og bestemme i barnehagen?' },
    ],
  });

const kj = (a, b) => [`${a} og ${b} kjeks`, `x:verdeeld#${a}-${b}`];
p('K-721', 'rettferdig', 'Hva er rettferdig? Vi deler kjeks',
  ['Hvor får begge like mange? Sett ring rundt bildet.', 'Del kjeksene så alle får like mange. Tegn dem på tallerkenene.', 'Er dette rettferdig? Sett ring rundt tommelen. Tegn noe du deler.'],
  'Dele likt og snakke om hva som er rettferdig når vi trenger ulike ting.',
  {
    weten: 'Rettferdig er ikke alltid at alle får det samme. Den som har brukket beinet, trenger stolen, og den som er kortest, trenger å stå foran. Prøv først med ekte klosser.',
    lv: [
      { zo: 'Tell kjeksene på begge tallerkenene sammen. På ett av bildene har de to barna like mange.', b: [kies({ n: 4, k: 2, h: 690, picMax: 156, free: true, dubbel: 4, namen: false, bank: [[2, [3, 1], [1, 3]], [3, [2, 4], [5, 1]], [1, [2, 1], [1, 2]], [4, [3, 5], [5, 3]], [2, [1, 3], [2, 3]], [3, [4, 2], [3, 4]], [5, [4, 5], [5, 4]], [4, [5, 4], [4, 2]]].map(([n, a, b]) => ({ say: 'Hvor får begge like mange?', g: n, r: kj(n, n), x: [kj(...a), kj(...b)] })) })], praat: 'Hva kan dere gjøre når det er én kjeks igjen?' },
      { zo: 'Legg først ut ekte klosser: «en til deg, en til deg». Så tegner barnet kjeksene på tallerkenene, slik at alle får like mange.', b: [Z.verdeel({ h: 330, aantal: [6, 8, 4, 10, 6], k: 2 }), Z.verdeel({ h: 350, aantal: [6, 3, 9, 6, 9], k: 3 })], praat: 'Hvordan kan du være sikker på at alle fikk like mange?' },
      { zo: 'Les, og snakk om det: Er det greit for alle? Så setter barnet ring rundt tommelen. I ruta nederst tegner barnet noe det deler med andre.', b: [klopt({ n: 5, h: 480, bank: [{ t: 'Det er fire epler og fire barn. Alle får ett hver.', ok: true }, { t: 'Den som har brukket beinet, får sitte på stolen.', ok: true }, { t: 'De korteste står foran, så alle kan se.', ok: true }, { t: 'Vi trekker et navn for å finne ut hvem som begynner.', ok: true }, { t: 'Vi bruker et timeglass, så alle får like lang tid.', ok: true }, { t: 'Den som roper høyest, får alt.', ok: false }, { t: 'Vi har seks kjeks sammen. Jeg tar fem av dem.', ok: false }, { t: 'Bare bestevennen min får være med.', ok: false }, { t: 'De største barna får alltid begynne.', ok: false }] }), teken({ h: 196 })], praat: 'Fortell om noe du syntes var urettferdig. Hva kunne dere gjort i stedet?' },
    ],
  });

const STEM = { voetbal: 'spille fotball', zandbak: 'leke i sandkassa', schommel: 'huske', glijbaan: 'skli', stoepkrijt: 'tegne med kritt ute', bosje: 'gå i skogen', appel: 'epler', peer: 'pærer', banaan: 'bananer' };
const sw = (k) => [STEM[k], 'x:keus#' + k];
const valg = (l) => { const m = l.reduce((a, b) => (b[1] > a[1] ? b : a)); return { say: 'Hva fikk flest stemmer?', lead: 'x:stem#' + l.map(([k, n]) => k + n).join('-'), g: l.map((q) => q[0]).join(), r: sw(m[0]), x: l.filter((q) => q !== m).map((q) => sw(q[0])) }; };
p('K-966', 'barnemote', 'Barnemøte: Vi stemmer',
  ['Hver røde prikk er én stemme. Hva fikk flest? Sett ring rundt det.', 'Tell stemmene i hver rad. Hva fikk flest? Sett ring rundt det.', 'Vi stemmer. Fargelegg én ring hver. Tell sammen. Tegn det gruppa valgte.'],
  'Si hva jeg mener i et barnemøte, stemme og godta det de fleste velger.',
  {
    weten: 'Slik holder dere barnemøte: Én leder møtet, alle som vil, får si noe, og så stemmer dere. Hvert barn har én stemme. Slik stemmer voksne i Norge også, når de velger kommunestyre og Storting.',
    lv: [
      { zo: 'Hver røde prikk er stemmen til ett barn. Tell prikkene i hver rad. Hva fikk flest stemmer?', b: [kies({ n: 4, k: 2, h: 690, leadW: 250, picMax: 130, free: true, dubbel: 2, bank: [[['zandbak', 5], ['schommel', 2]], [['voetbal', 3], ['glijbaan', 6]], [['stoepkrijt', 4], ['bosje', 1]], [['appel', 2], ['banaan', 4]], [['schommel', 6], ['stoepkrijt', 4]], [['peer', 5], ['appel', 3]], [['glijbaan', 1], ['zandbak', 3]], [['bosje', 6], ['voetbal', 5]]].map(valg) })], praat: 'Hvordan er det når det du stemte på, ikke vinner?' },
      { zo: 'Nå er det tre ting å velge mellom. Tell de røde prikkene i hver rad. Barnet setter ring rundt det som fikk flest stemmer.', b: [kies({ n: 4, k: 3, h: 690, leadW: 230, picMax: 104, free: true, dubbel: 2, bank: [[['zandbak', 4], ['schommel', 6], ['voetbal', 3]], [['glijbaan', 5], ['bosje', 4], ['stoepkrijt', 2]], [['appel', 3], ['peer', 1], ['banaan', 5]], [['voetbal', 2], ['stoepkrijt', 5], ['zandbak', 6]], [['schommel', 5], ['glijbaan', 3], ['bosje', 4]], [['peer', 6], ['banaan', 5], ['appel', 4]], [['stoepkrijt', 1], ['voetbal', 4], ['schommel', 3]], [['bosje', 2], ['zandbak', 3], ['glijbaan', 5]]].map(valg) })], praat: 'Hva kan vi gjøre for dem som ville noe annet?' },
      { zo: 'Spør: «Hva skal vi gjøre sammen på fredag?» Heng arket opp stort eller send det rundt. Hvert barn fargelegger én ring ved det det vil. Tell sammen. I ruta tegner barnet det gruppa skal gjøre.', b: [Z.stemblad({ n: 3, h: 420, keus: [['spille fotball', 'x:keus#voetbal'], ['tegne med kritt ute', 'x:keus#stoepkrijt'], ['gå i skogen', 'x:keus#bosje'], ['spille på trommer', 'music/drum'], ['se film', 'o:fil#tele'], ['bake', 'o:ac-gateau'], ['kle oss ut', 'clothing/dress'], ['spille spill', 'toys/dice']] }), teken({ h: 256 })], key: 'Gruppa bestemmer: Raden med flest fargelagte ringer vinner.', praat: 'Fikk alle som ville, si noe før vi stemte?' },
    ],
  });

/* ================================================================ 10. løse en krangel, grenser */
const ST6 = ['krangle', 'si stopp', 'si hva du vil', 'finne på noe sammen', 'velge en løsning', 'gjøre det sammen'], st6 = (l) => l.map((i) => ({ w: ST6[i - 1], p: 'a:b' + i }));
const SOL = { tire: 'begge drar', parle: 'snakke om det', tour: 'bytte på', ensemble: 'sykle sammen' };
p('K-900', 'krangel', 'Vi løser en krangel: seks steg',
  ['Hva skjer først? Skriv 1, 2 og 3. Tegn hvordan dere løste det.', 'Fra krangel til lek: Skriv 1, 2, 3, 4, 5 og 6 i riktig rekkefølge.', 'Skriv 1, 2 og 3. Hva kan de si? Sett ring rundt 1, 2 eller 3.'],
  'Løse en krangel steg for steg: stoppe, si hva jeg vil, finne på og velge.',
  {
    letop: 'Er noen redd, eller er det alltid den samme som blir plaget, er det ikke en krangel. Da må en voksen stoppe det.',
    weten: 'Stegene: stopp, si hva du vil, lytt, finn på noe sammen, velg, og gjør det. De voksne går stegene sammen med barna mange ganger; i begynnelsen er tre steg nok.',
    lv: [
      { zo: 'Se på bildene sammen, og spør: Hva skjer først? Hva skjer så? Og hva skjer til slutt? Barnet skriver tallene. I den tomme ruta tegner barnet hvordan det selv løste en krangel.', b: [orde({ cols: 2, h: 690, last: true, rijen: [st6([1, 3, 6]), st6([1, 2, 6]), st6([1, 4, 6]), st6([1, 2, 5]), st6([2, 4, 6])] })], key: 'I den tomme ruta: barnets egen løsning. Alt er riktig.', praat: 'Hva hjalp så krangelen tok slutt?' },
      { zo: 'Se først på alle seks bildene. Hvilket hører hjemme først, og hvilket sist? Så finner dere det som kommer imellom.', b: [orde({ cols: 2, h: 710, rijen: [st6([1, 2, 3, 4, 5, 6])] })], praat: 'Hvilket steg er vanskeligst for deg?' },
      { zo: 'Øverst er en annen krangel. Barnet skriver tallene. Les så det som hender, og de tre setningene barna kan si.', b: [orde({ cols: 3, h: 210, nr: true, rijen: [['tire', 'parle', 'tour'], ['tire', 'parle', 'ensemble']].map((l) => l.map((k) => ({ w: SOL[k], p: 's:sol-' + k }))) }), hoor({ n: 3, h: 460, leadW: 170, bank: [
        { v: 'Du begynner å snakke om krangelen.', lead: 'a:b3', r: 'Jeg er sint, for jeg vil også huske.', x: ['Du er den dummeste i hele gruppa.', 'Du gjør alltid alt feil.', 'Jeg sier ingenting til deg.'] }, { v: 'Du lytter til den andre.', lead: 'o:rg-ecoute', r: 'Fortell, hva vil du?', x: ['Jeg vil ikke høre på deg.', 'Først meg, og så meg igjen.', 'Det har du sagt hundre ganger.'] },
        { v: 'Dere finner på noe sammen.', lead: 'a:b4', r: 'Vi kan telle til tjue og så bytte.', x: ['Det finnes bare én idé, og den er min.', 'Jeg finner på, og du gjør som jeg sier.', 'Da får ingen huske mer.'] }, { v: 'Dere velger en løsning.', lead: 'a:b5', r: 'Synes vi begge at dette er bra?', x: ['Jeg er eldst, så jeg bestemmer.', 'Bare si ja, da.', 'Jeg bryr meg ikke om hva du synes.'] }, { v: 'Krangelen er slutt.', lead: 'a:b6', r: 'Så bra at vi løste det sammen.', x: ['Neste gang vinner jeg igjen.', 'Jeg er fortsatt sjefen.', 'Der ser du, det var du som tok feil.'] },
      ] })], praat: 'Hvordan vet du at krangelen er helt slutt?' },
    ],
  });

p('K-710', 'sporforst', 'Jeg spør først: kroppen min bestemmer jeg over',
  ['Vil begge dette? Se på ansiktene. Sett ring rundt tommelen.', 'Hvordan kan vi hilse uten å ta på hverandre? Sett ring rundt tre bilder.', 'Er det riktig? Sett ring rundt tommelen. Tegn hvordan du liker å hilse.'],
  'Se om en annen synes noe er greit, spørre først og stoppe når noen sier nei.',
  {
    letop: 'Press aldri et barn til å gi en klem eller ta noen i hånden, heller ikke i familien. Å vinke er også å hilse. Forteller et barn om noe vondt, så lytt rolig. De voksne i barnehagen har plikt til å melde fra.',
    weten: 'La hvert barn lage sin egen ring med en rokkering eller kritt. Kan den andre komme inn? Bare når den som eier ringen, sier ja.',
    lv: [
      { zo: 'Les setningen. Se sammen på ansiktene og hendene. Vil begge to? Da blir det ring rundt tommel opp. Hvis ikke, blir det ring rundt tommel ned.', b: [oordeel({ n: 4, h: 690, bank: [{ ok: true, p: 'a:villja', say: 'To barn og en klem.', key: 'begge vil' }, { ok: true, p: 'a:high', say: 'To barn og en high five.', key: 'begge vil' }, { ok: true, p: 'a:knyt', say: 'To barn og en knokehilsen.', key: 'begge vil' }, { ok: true, p: 'a:leker', say: 'Barna leker sammen.', key: 'alle vil' }, { ok: false, p: 'a:villnej#*', say: 'To barn og en klem.', key: 'det ene barnet vil ikke' }, { ok: false, p: 'a:kittlanej#*', say: 'To barn og kiling.', key: 'det ene barnet sier stopp' }, { ok: false, p: 'a:drarbil#*', say: 'To barn og en bil.', key: 'ingen av dem har det gøy' }, { ok: false, p: 'a:brottas#*', say: 'To barn som brytes.', key: 'det ene barnet vil løs' }] })], praat: 'Hvordan kan vi se at noen ikke vil?' },
      { zo: 'Fortell: «Ikke alle vil bli tatt på hele tida.» Barnet finner tre måter å hilse på uten å ta på hverandre.', b: [alle({ need: 3, n: 6, cols: 2, h: 690, say: 'Hvordan kan vi hilse uten å ta på hverandre?', ja: [['vinke til hverandre', 'a:hej'], ['legge hånden på sitt eget hjerte', 'a:buga'], ['gi et slengkyss', 'x:groet#kushand'], ['vise tommel opp', 'x:groet#duim']], nee: [['en klem', 'a:kramas'], ['en high five', 'a:high'], ['en knokehilsen', 'a:knyt'], ['et klapp på skulderen', 'x:groet#klop'], ['et håndtrykk', 'x:groet#hand']] })], praat: 'Hvilken hilsen vil du bruke når du kommer i dag?' },
      { zo: 'Les setningene. I ruta nederst tegner barnet hvordan det selv liker å hilse.', b: [klopt({ n: 5, h: 480, bank: [{ t: 'Jeg spør først: «Kan jeg få gi deg en klem?»', ok: true }, { t: 'Når noen sier nei, stopper jeg med én gang.', ok: true }, { t: 'Det er lov å si ja i dag og nei i morgen.', ok: true }, { t: 'Jeg kan si nei til et kyss, også fra noen jeg er glad i.', ok: true }, { t: 'Når noen snur seg vekk, kan det bety nei.', ok: true }, { t: 'Er du vennen min, kan jeg holde deg fast når jeg vil.', ok: false }, { t: 'Vi kan kile selv om den andre roper stopp.', ok: false }, { t: 'Et barn må gi alle voksne en klem.', ok: false }, { t: 'Det er feil å si nei.', ok: false }] }), teken({ h: 196 })], praat: 'Øv sammen: «Nei, det vil jeg ikke.» Hvordan høres stemmen din ut da?' },
    ],
  });

module.exports = LIST;
