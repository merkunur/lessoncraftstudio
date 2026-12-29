/**
 * _da-world-k-krop.js: the Danish pages of the børnehaveklasse for the unit "Kroppen: sund og i bevægelse" (dak-nat-krop). The form of
 * an entry: _da-world-k-efteraar.js.
 */
'use strict';
const K = require('./_da-world-k-kit.js'), Z = require('./_da-world-k-blok.js');
const { wissel, SV, T, V, tabel, oordeel, klopt, hoor, orde, alle, teken, vrij, add, pic, cell, num, again, RING, liste } = K;
add(require('../../../data/sach/da-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ---------------------------------------------------------------- K-901 */
const GOD = [['a:nysarm', 'Et barn nyser i ærmet.', 'dråberne bliver i ærmet'], ['a:nysduk', 'Et barn nyser i et papirlommetørklæde.', 'dråberne bliver i papiret'], ['a:tvatta', 'Et barn vasker hænder med sæbe.', 'sæbe og vand skyller smitten væk'], ['x:smitte#kast', 'Et barn smider det brugte papir ud.', 'papiret er brugt'], ['a:hemmasjuk', 'Et barn er sygt og bliver i sengen derhjemme.', 'kroppen skal hvile']].map(([q, say, key]) => ({ p: q, say, key, ok: true }));
const DAARLIG = [['x:smitte#nys', 'Et barn nyser lige mod en ven.', 'nys i ærmet'], ['a:hostut', 'Et barn hoster ud over frugten.', 'host i ærmet'], ['x:smitte#kopp', 'To børn drikker af det samme krus.', 'hver sit krus'], ['x:smitte#neshand', 'Et barn tørrer næsen i hånden og rører ved klodserne.', 'brug papir, og vask hænder'], ['x:smitte#skje', 'To børn spiser med den samme ske.', 'hver sin ske']].map(([q, say, key]) => ({ p: q, say, key, ok: false }));
const VASKE = [{ w: 'gør hænderne våde', p: 'x:vask#1' }, { w: 'tag sæbe', p: 'x:vask#2' }, { w: 'gnid hænderne, også mellem fingrene', p: 'x:vask#3' }, { w: 'skyl sæben af', p: 'x:vask#4' }, { w: 'tør hænderne', p: 'x:vask#5' }];
p('K-901', 'forkolet', 'Hvordan smitter en forkølelse?',
  ['Er det en god vane? Sæt ring om tommel op eller tommel ned.', 'Sådan vasker vi hænder. Skriv 1, 2, 3, 4 og 5. Lyt så: Skal du vaske hænder nu? Sæt ring om en tommel.', 'Lyt til spørgsmålet. Sæt ring om 1, 2 eller 3. Tegn nederst, hvad du selv gør.'],
  'Barnet lærer, at en forkølelse smitter med små dråber og med hænderne, og at man passer på andre ved at hoste i ærmet, vaske hænder og blive hjemme, når man er syg.', 'Jeg hoster i ærmet og vasker hænder, så jeg ikke smitter.',
  {
    letop: 'Ingen er skyld i, at de bliver syge, og alle bliver forkølede en gang imellem. Sig det tydeligt, så intet barn bliver kaldt klamt.',
    weten: 'En forkølelse kommer af virus, som er så små, at vi ikke kan se dem. Andre sygdomme kommer af bakterier. Sundhedsstyrelsen råder til at hoste i ærmet, vaske hænder og blive hjemme, når man er syg.',
    lv: [
      { zo: 'Kom lidt glimmer på hænderne, og giv hinanden hånden. Nu kan alle se, hvordan noget småt flytter med. Læs så sætningen til billedet. Barnet sætter ring om tommel op eller tommel ned og fortæller, hvad man ellers kan gøre.',
        b: [oordeel({ n: 4, h: 690, bank: GOD.concat(DAARLIG) })], praat: 'Hvad gør du, når du kan mærke, at du skal nyse?' },
      { zo: 'Vask hænder sammen først, og sig højt, hvad I gør. Vask så længe, at I når at synge en kort sang. Barnet finder bagefter det første billede og skriver 1 til 5. Læs så sætningerne nederst: Tommel op betyder ja, tommel ned betyder nej.',
        b: [orde({ cols: 3, h: 400, nr: true, rijen: [VASKE] }), klopt({ n: 3, h: 280, bank: [{ t: 'Du har lige pudset næse.', ok: true, lead: 'a:nysduk' }, { t: 'Du har gravet i jorden.', ok: true, lead: 'toys/shovel~1' }, { t: 'Nu skal du spise.', ok: true, lead: 'a:lunch' }, { t: 'Du har klappet en hest.', ok: true, lead: 'animals/horse' }, { t: 'Du har lige været på toilettet.', ok: true, lead: 's:salle-toilettes' }, { t: 'Du har lyttet til en historie.', ok: false, lead: 'a:saga' }, { t: 'Du har danset.', ok: false, lead: 'a:dansar' }, { t: 'Du har kigget på månen.', ok: false, lead: 'o:manen' }] })], praat: 'Hvornår på dagen vasker vi hænder i klassen?' },
      { zo: 'Læs spørgsmålet og de tre svar. Barnet sætter ring om svarets nummer. Nederst tegner barnet, hvad det selv gør for at passe på de andre.',
        b: [hoor({ n: 4, h: 500, leadW: 140, bank: [
          { v: 'Hvorfor hoster vi i ærmet og ikke i hånden?', r: 'hånden rører ved så mange ting', x: ['hånden bliver kold af det', 'så kan de andre høre det bedre'], lead: 'a:nysarm' },
          { v: 'Hvordan kan en forkølelse komme fra et legetøj til dig?', r: 'et barn, der var forkølet, har rørt ved legetøjet', x: ['legetøjet stod for tæt på vinduet', 'legetøjet var for gammelt'], lead: 'x:smitte#neshand' },
          { v: 'Hvorfor bruger vi sæbe og ikke kun vand?', r: 'sæben tager det snavs og den smitte med, der sidder fast', x: ['sæben gør vandet varmere', 'sæben får hænderne til at vokse'], lead: 'x:vask#3' },
          { v: 'Du har feber. Hvad er bedst for dig og for de andre?', r: 'at blive hjemme, til du er rask', x: ['at gå i skole og sidde tæt ved de andre', 'at lege udenfor hele dagen'], lead: 'a:hemmasjuk' },
          { v: 'Hvorfor skal hver have sit eget krus?', r: 'der kan være smitte på kanten', x: ['der kan være for meget vand i', 'ellers går kruset i stykker'], lead: 'x:smitte#kopp' },
          { v: 'Hvad gør du med papiret, når du har pudset næse?', r: 'smider det ud og vasker hænder', x: ['lægger det på bordet til næste gang', 'giver det til en ven'], lead: 'x:smitte#kast' },
          { v: 'Hvad er en vaccine?', r: 'noget, der hjælper kroppen med at øve sig mod en sygdom', x: ['noget, der gør en forkølelse længere', 'en slags sæbe til hænderne'], lead: 'g:vaccine' },
        ] }), teken({ h: 170 })], weten: 'I Danmark bliver børn vaccineret hos lægen, når forældrene ønsker det. Spørg ikke i klassen, hvem der er vaccineret.', praat: 'Hvad er rart, når man er syg?' },
    ],
  });

/* ---------------------------------------------------------------- K-968 */
const TB = [{ w: 'barnet kommer tandpasta på børsten', p: 'a:smorjtandkram#5' }, { w: 'barnet børster selv', p: 'a:borsta#5' }, { w: 'en voksen børster efter', p: 'x:napoetsen' }, { w: 'barnet spytter ud', p: 'a:spotta#5' }];
add({ vandhane: ['en vandhane', 'o:robinet~2'], slik: ['slik', 'At the Supermarket/candy~2'], tidsglas: ['et timeglas', 'o:sablier'] });
p('K-968', 'taender', 'Tandbørstning morgen og aften',
  ['Hvad gør vi først? Skriv 1, 2 og 3 under billederne. Tegn din tandbørste i det tomme felt.', 'Hvad hjælper os, når vi børster tænder? Sæt ring om fire ting.', 'Hvor på tanden børster børsten? Farv den rigtige ring. Skriv så 1, 2, 3 og 4 under billederne.'],
  'Barnet kan rækkefølgen i tandbørstningen, ved, hvor på tanden der skal børstes, og ved, at en voksen hjælper morgen og aften.', 'Jeg børster tænder morgen og aften, og en voksen hjælper mig.',
  {
    weten: 'Tænderne børstes to gange om dagen med tandpasta med fluor. Tag så meget tandpasta, som barnets lillefingernegl er stor. En voksen børster efter, til barnet er omkring 10 år.',
    letop: 'Ikke alle børn får børstet tænder hver dag. Spørg ikke hver enkelt foran de andre. Hos tandplejen i kommunen er det gratis for børn.',
    lv: [
      { zo: 'Vis først med en stor tandbørste og en bamse. Fortæl sammen, hvad der sker på billederne. Barnet skriver 1, 2 og 3 og tegner sin egen tandbørste i det tomme felt.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[TB[0], TB[1], TB[3]], [TB[0], TB[2], TB[3]], [TB[1], TB[2], TB[3]], [TB[0], TB[1], TB[2]], [{ w: 'barnet finder tandpastaen', p: K.pOf('tandpasta') + '~2' }, TB[1], TB[3]]] })], key: 'I det tomme felt tegner barnet sin egen tandbørste.', praat: 'Hvilken sang er lige så lang som din tandbørstning?' },
      { zo: 'Sæt navn på de ni billeder. Barnet sætter ring om de fire ting, der hjælper os, når vi børster tænder. Snak om, hvad de andre ting er til.',
        b: [alle({ need: 4, n: 9, cols: 3, h: 690, picMax: 150, say: 'Hvilke fire ting hjælper os, når vi børster tænder?', altijd: ['tandborste', 'tandpasta'], ja: ['vandhane', 'tidsglas', 'spejl'], nee: ['kam', 'saks', 'kost', 'ske', 'pensel', 'hammer', 'lommelygte', 'piskeris', 'lim', 'slik'] })], praat: 'Hvornår børster du tænder? Hvem hjælper dig?' },
      { zo: 'Vis tandens tre sider på en stor tand eller i spejlet: indersiden mod tungen, ydersiden mod kinden og tyggefladen. Den orange streg viser, hvor børsten er. Barnet farver ringen under den samme side. Til sidst skriver det tal under de fire billeder.',
        b: [wissel(...[[1, 1, 2], [2, 1, 1], [1, 2, 1], [2, 2, 2], [2, 1, 2]].map((nn) => tabel({ n: 3, h: 496, headH: 100, colPx: 64, leadW: 230, kop: [['inde', 'indersiden', 'x:kies#binnen'], ['ude', 'ydersiden', 'x:kies#buiten'], ['tygge', 'tyggefladen', 'x:kies#boven']], bak: [['binnen', 'indersiden'], ['buiten', 'ydersiden'], ['boven', 'tyggefladen']].map(([k, w], q) => [{ t: [w, `g:poets#${k}${nn[q]}`], say: 'Hvor er børsten?', key: w }]) }))), orde({ cols: 4, h: 190, nr: true, rijen: [TB] })], praat: 'Hvilken side er sværest at nå?' },
    ],
  });

/* ---------------------------------------------------------------- K-706 */
const N = { mad: { w: 'barnet spiser aftensmad', p: 'a:lunch' }, bad: { w: 'barnet er i bad', p: 's:h-bain2' }, tojet: { w: 'barnet tager nattøj på', p: 's:pyjama#5' }, tand: { w: 'barnet børster tænder', p: 's:cou-dents#5' }, bog: { w: 'barnet hører godnathistorie', p: 'x:nattbok' }, sov: { w: 'barnet sover', p: 'x:nattsov' } };
const AFTEN = [[N.bad, N.tojet, N.sov, 'Barnet er først i bad. Så tager det nattøj på, og til sidst sover det.'], [N.tojet, N.bog, N.sov, 'Barnet tager først nattøj på. Så hører det en historie, og til sidst sover det.'], [N.tand, N.bog, N.sov, 'Barnet børster først tænder. Så hører det en historie, og til sidst sover det.'], [N.bad, N.tand, N.bog, 'Barnet er først i bad. Så børster det tænder, og til sidst hører det en historie.'], [N.tojet, N.tand, N.sov, 'Barnet tager først nattøj på. Så børster det tænder, og til sidst sover det.']];
const LEG = [['barnet spiller fodbold', 'a:fotboll'], ['barnet cykler', 'a:cyklar'], ['barnet sjipper', 'a:mRep'], ['barnet klatrer', 'w:klattra'], ['barnet danser', 'a:dansar'], ['barnet løber', 'w:springa'], ['barnet kører på løbehjul', 'w:kickbike']], HVIL = [['barnet sover', 'a:sover'], ['barnet hører en historie i sofaen', 'a:saga'], ['barnet kigger i en bog', 'a:lashorna'], ['barnet ligger på en madras', 'a:vilar'], ['barnet hører en historie i sengen', 's:saga'], ['barnet ligger i badekarret', 's:h-bain2']];
p('K-706', 'sovnleg', 'Søvn og leg giver kræfter',
  ['Godnat! Lyt til historien. Skriv 1, 2 og 3 under billederne. Tegn dig selv i seng i det tomme felt.', 'Bevæger kroppen sig meget, eller hviler den? Farv den rigtige ring.', 'Lyt. Hjælper det barnet med at sove? Sæt ring om en tommel. Tegn din leg og din hvile i de to felter.'],
  'Barnet lægger mærke til, at kroppen har brug for både bevægelse og søvn, og fortæller, hvad der hjælper det med at falde til ro om aftenen.', 'Jeg kan fortælle, hvorfor kroppen skal bruge både leg og søvn.',
  {
    weten: 'Børn på 6 til 13 år har brug for 9 til 11 timers søvn, og børn på 3 til 5 år har brug for 10 til 13 timer. Nogle skal bruge lidt mere eller mindre. Børn på 5 til 17 år skal bevæge sig mindst 60 minutter om dagen.',
    pligt: true,
    letop: 'Der er altid en voksen på badeværelset, når et barn er i bad. Ikke alle børn har deres eget værelse eller en voksen, der læser højt. Der er mange gode aftener, og alle er rigtige.',
    lv: [
      { zo: 'Sig først: Alle har deres egen aften. Her er aftenen for ét barn. Læs de to sætninger langsomt, mens barnet ser på billederne, og læs dem én gang til. Barnet skriver 1, 2 og 3.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: AFTEN.map(([a, b, c, say]) => ({ s: [a, b, c], say })) })], key: 'I det tomme felt tegner barnet sig selv i seng.', praat: 'Hvad hjælper dig med at falde i søvn?' },
      { zo: 'Prøv først: Løb på stedet, og læg hånden på hjertet. Læg jer så ned, og mærk igen. Læs, hvad barnet på billedet gør. Barnet farver ringen under løberen eller under den, der hviler.',
        b: [tabel({ n: 6, h: 690, headH: 128, colPx: 96, leadW: 170, kop: [['leg', 'bevæger sig', 'x:rennen'], ['hvil', 'hviler', 'x:slaapbed']], bak: [LEG, HVIL] })], praat: 'Hvornår slog dit hjerte sidst rigtig hurtigt?' },
      { zo: 'Læs sætningen, og spørg: Hjælper det barnet med at sove? Barnet sætter ring om en tommel og siger hvorfor. Nederst tegner barnet i det ene felt noget, hvor det bevæger sig meget, og i det andet noget, hvor det hviler.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Barnet har leget udenfor om dagen.', ok: true }, { t: 'Barnet hører en rolig historie i sengen.', ok: true }, { t: 'Der er stille og mørkt i værelset.', ok: true }, { t: 'Barnet går i seng på samme tid hver aften.', ok: true }, { t: 'Barnet krammer sin bamse og trækker vejret langsomt.', ok: true }, { t: 'Barnet ser en spændende film lige før sengetid.', ok: false }, { t: 'Barnet hopper i sengen med lyset tændt.', ok: false }, { t: 'Barnet spiller på en tablet under dynen.', ok: false }, { t: 'Der spiller høj musik ved siden af sengen.', ok: false }, { t: 'Barnet er bange i mørket, men siger det ikke til nogen.', ok: false, key: 'sig det til en voksen' }] }), teken({ n: 2, h: 226, bij: ['x:rennen', 'x:slaapbed'] })], praat: 'Hvordan har du det om morgenen, når du har sovet godt?' },
    ],
  });

/* ---------------------------------------------------------------- K-172 */
const ANSIGT = [['glad', 'emotions/happy'], ['træt', 'emotions/tired'], ['ked af det', 'emotions/sad']], DAG = ['ma', 'ti', 'on', 'to', 'fr'], DAGE = { ma: 'mandag', ti: 'tirsdag', on: 'onsdag', to: 'torsdag', fr: 'fredag' };
/** dagbog: a row for every day: its two letters, the moon and the shoe to colour, three faces with a circle each */
const dagbog = ({ n, sko, h, fra }) => vrij((env) => {
  const v = SV.noOf(env.ctx), gap = 10, rh = Math.floor((h - (n - 1) * gap) / n), faces = [[1, 2, 0], [2, 0, 1], [0, 1, 2], [2, 1, 0], [1, 0, 2]][(v - 1) % 5].map((i) => ANSIGT[i]), start = (fra || [0])[(v - 1) % (fra || [0]).length], days = Array.from({ length: n }, (_, i) => DAG[(start + i) % 5]), px = Math.min(rh - 16, 108), fpx = Math.min(rh - 48, 84), w = sko ? 128 : 168;
  const row = (d) => `<div style="display:flex;align-items:center;gap:10px;width:${V}px;height:${rh}px" data-dwk-dag="${d}"><div data-dk-box style="width:62px;height:${Math.min(rh, 62)}px;border-radius:10px;background:${T.teal};color:#fff;font-family:'Baloo 2',cursive;font-weight:700;font-size:30px;line-height:30px;display:flex;align-items:center;justify-content:center;flex-shrink:0">${d}</div>${cell(pic('j:kuuviiva', px, px, again), `width:${w}px;height:${rh}px;padding:4px;flex-shrink:0`)}${sko ? cell(pic('j:kenkaviiva', px, px, again), `width:${w}px;height:${rh}px;padding:4px;flex-shrink:0`) : ''}<div style="display:flex;flex:1 1 0;gap:8px;height:${rh}px">${faces.map(([, q]) => cell(pic(q, fpx, fpx, again) + RING(T.ink), `flex:1 1 0;height:${rh}px;padding:4px;flex-direction:column;gap:4px;justify-content:center`)).join('')}</div></div>`;
  return { html: `<div data-dwk-uge="1" style="display:flex;flex-direction:column;gap:${gap}px;width:${V}px;flex-shrink:0">${days.map(row).join('')}</div>`, words: days.concat(faces.map((q) => q[0])), namen: `Først i rækken står ugedagen: ${days.map((d) => `${d} er ${DAGE[d]}`).join(', ')}. Ansigterne fra venstre mod højre: ${liste(faces.map((q) => q[0]))}.` };
});
const HJORNE = ['a:sover', 's:saga', 'a:vilar', 'a:saga', 'x:nattsov'];
p('K-172', 'sovnuge', 'Min uge med søvn og bevægelse',
  ['Farv månen, hvis du har sovet godt. Farv ringen under det ansigt, der passer. Tegn nederst, hvad der hjælper dig med at sove.', 'Farv månen om morgenen og skoen efter leg. Farv ringen under det ansigt, der passer.', 'Farv månen, skoen og en ring i fem dage. Tegn så noget rart og noget, der var svært.'],
  'Barnet fører dagbog sammen med en voksen og lægger mærke til, hvordan søvn og bevægelse hænger sammen med, hvordan det har det.', 'Jeg lægger mærke til, hvordan søvn og leg gør mig glad.',
  {
    pligt: true,
    letop: 'Dagbogen er barnets egen. Den bliver ikke hængt op, og ingen sammenligner. Der er ingen point og intet mål, og en umalet måne er ikke en fejl.',
    weten: 'Print arket på tykt papir, og læg det i barnets mappe. Udfyld det på samme tid hver dag, for eksempel til samling. Så tager det to minutter.',
    lv: [
      { zo: 'Udfyld dagbogen tre dage i træk til samling. Barnet farver månen, hvis det har sovet godt, og ringen under det ansigt, der passer til morgenen. Den tredje dag tegner det nederst, hvad der hjælper det med at sove.',
        b: [dagbog({ n: 3, h: 470, fra: [0, 1, 2, 0, 1] }), teken({ h: 200, bij: (v) => [HJORNE[(v - 1) % 5]] })], key: 'Alle svar er rigtige.', praat: 'Hvilken morgen var det nemmest at stå op?' },
      { zo: 'Udfyld dagbogen i fem skoledage: Den første ugedag står øverst. Om morgenen farver barnet månen, hvis det har sovet godt. Senere på dagen farver det skoen, hvis det har leget, så hjertet bankede: cyklet, spillet bold, gået tur eller leget tagfat.',
        b: [dagbog({ n: 5, h: 690, sko: true, fra: [0, 1, 2, 3, 4] })], key: 'Alle svar er rigtige.', praat: 'Hvad legede du den dag, hvor du farvede skoen?' },
      { zo: 'Udfyld fem skoledage som før: Den første ugedag står øverst. Se på dem alle den sidste dag: Hvilke dage er både månen og skoen farvet? Hvilket ansigt står der de dage? Nederst tegner barnet noget, der gjorde det glad, ved det glade hjerte, og noget, der var svært, ved det andet.',
        b: [dagbog({ n: 5, h: 530, sko: true, fra: [2, 3, 4, 0, 1] }), teken({ n: 2, h: 156, bij: ['o:coeur', 'o:coeurtriste'] })], key: 'Alle svar er rigtige.', praat: 'Hvad vil du gerne gøre mere af i næste uge?' },
    ],
  });

/* ---------------------------------------------------------------- K-605 (new) */
const BEV = { reb: ['sjippe', 'a:mRep'], ben: ['stå på ét ben', 'g:etben#2'], lob: ['løbe til træet og tilbage', 'g:loebtrae#4'], dans: ['danse', 'a:dansar'], hop: ['hoppe', 'w:hoppa'], kravl: ['kravle', 'w:krypa'], balance: ['gå balance', 'a:balans'] };
add(BEV);
/** hjerter: a movement in each row, three hearts with a ring each; fav: a last ring beside a star for the ones the child likes best */
const hjerter = ({ sets, h, fav = false }) => vrij((env) => {
  const got = sets[(SV.noOf(env.ctx) - 1) % sets.length], n = got.length, gap = 12, rh = Math.floor((h - (n - 1) * gap) / n), lw = Math.min(210, Math.floor((rh - 12) / 0.75) + 12), fw = fav ? 84 : 0, cw = Math.floor((V - 36 - 8 - lw - 8 - (fav ? fw + 8 : 0) - 16) / 3), px = Math.min(cw - 14, rh - 48, 110);
  const row = (q, i) => `<div style="display:flex;align-items:center;gap:8px;width:${V}px;height:${rh}px" data-dwk-hjerte="1">${num(i + 1 + env.first)}${cell(pic(K.pOf(q), lw - 12, rh - 12), `width:${lw}px;height:${rh}px;padding:3px;flex-shrink:0`, 'data-vk-look="1"')}${[1, 2, 3].map((k) => cell(pic('g:hjerte#' + k, px, px, again) + RING(T.ink), `width:${cw}px;height:${rh}px;padding:4px;flex-direction:column;gap:4px;justify-content:center;flex-shrink:0`)).join('')}${fav ? cell(pic('o:sg-etoile', 50, 50, again) + RING(T.coral), `width:${fw}px;height:${rh}px;padding:4px;flex-direction:column;gap:4px;justify-content:center;flex-shrink:0;background:${T.tealSoft};border-color:${T.tealSoft}`) : ''}</div>`;
  return { rows: n, html: `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${V}px;flex-shrink:0">${got.map(row).join('')}</div>`, say: got.map((q) => K.cap(K.wOf(q)) + '.'), words: got.map((q) => K.wOf(q)), namen: 'Hjerterne fra venstre mod højre: slår roligt, slår hurtigt, slår meget hurtigt.' };
});
p('K-605', 'bevaeg', 'Bevægelsesbånd: Jeg vælger, hvordan jeg bevæger mig',
  ['Prøv bevægelsen. Læg hånden på hjertet, og farv ringen under det hjerte, der passer. Tegn dig selv nederst.', 'Prøv de fire bevægelser. Farv ringen under det hjerte, der passer. Farv ringen ved stjernen ud for det, du bedst kan lide.', 'Prøv de fire bevægelser, og farv ringene. Tegn nederst din egen bevægelse, som de andre kan prøve.'],
  'Barnet prøver flere måder at bevæge sig på, mærker på sit eget hjerte, hvad de gør ved kroppen, og vælger selv det, det bedst kan lide.', 'Jeg prøver bevægelser, mærker mit hjerte og vælger selv.',
  {
    letop: 'Der er ingen tid og ingen vinder. Et barn, der sidder i kørestol eller har ondt, finder sin egen udgave af bevægelsen sammen med en voksen.',
    weten: 'Børn og unge på 5 til 17 år skal bevæge sig mindst 60 minutter om dagen, og tiden i skole og SFO tæller med. Det må gerne være delt op i små stykker.',
    lv: [
      { zo: 'Lav den første bevægelse sammen i kort tid. Stop, læg hånden på brystet, og mærk efter: Slår hjertet roligt, hurtigt eller meget hurtigt? Barnet farver ringen under hjertet. Gør det samme med den anden bevægelse. Nederst tegner barnet sig selv i bevægelse.',
        b: [hjerter({ h: 440, sets: [['reb', 'ben'], ['lob', 'balance'], ['hop', 'ben'], ['dans', 'balance'], ['kravl', 'ben']] }), teken({ h: 230 })], key: 'Alle svar er rigtige. Hjerter slår forskelligt.', praat: 'Hvor på kroppen kan du ellers mærke, at du har bevæget dig?' },
      { zo: 'Lav de fire bevægelser på fire steder i gården eller salen. Hold en lille pause efter hver, og mærk efter. Barnet farver ringen under hjertet. Til sidst farver det ringen ved stjernen ud for det, det bedst kan lide. Det må gerne være mere end én.',
        b: [hjerter({ h: 690, fav: true, sets: [['reb', 'ben', 'lob', 'dans'], ['balance', 'hop', 'dans', 'kravl'], ['lob', 'kravl', 'ben', 'reb'], ['dans', 'lob', 'balance', 'hop'], ['kravl', 'hop', 'ben', 'balance']] })], key: 'Alle svar er rigtige.', praat: 'Hvornår slog hjertet hurtigst? Hvorfor tror du det?' },
      { zo: 'Lad barnet gætte først: Hvad får hjertet til at slå hurtigst? Prøv så de fire bevægelser, og farv ringene. Nederst finder barnet på sin egen bevægelse og tegner den. Prøv alle børns bevægelser på skift.',
        b: [hjerter({ h: 500, fav: true, sets: [['dans', 'balance', 'reb', 'kravl'], ['ben', 'lob', 'hop', 'dans'], ['reb', 'hop', 'kravl', 'ben'], ['balance', 'lob', 'ben', 'dans'], ['lob', 'reb', 'balance', 'hop']] }), teken({ h: 170 })], key: 'Alle svar er rigtige.', praat: 'Gættede du rigtigt? Hvad skal de andre gøre, når de prøver din bevægelse?' },
    ],
  }, { slug: 'choose-how-i-move', name: 'Movement Time: I Choose How I Move', exerciseType: 'healthy-habits' });
module.exports = LIST;
