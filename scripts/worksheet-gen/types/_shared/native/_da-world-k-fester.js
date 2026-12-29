/**
 * _da-world-k-fester.js: the Danish pages of the børnehaveklasse for feasts and big questions: feasts in our families, big questions, one question and
 * many answers, songs, Dannebrog, fastelavn (a type of its own). Feasts are customs here; faith only as "muslimer fejrer".
 */
'use strict';
const K = require('./_da-world-k-kit.js'), Z = require('./_da-world-k-blok.js');
const { SV, V, T, kies, tabel, klopt, orde, alle, lijn, eigen, teken, vrij, wissel, plaat, add, pic, again, num, cell } = K;
add(require('../../../data/sach/da-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });
const S = (L) => L.map(([t, ok, key]) => ({ t, ok: !!ok, ...(key ? { key } : {}) }));
const nr = (env) => SV.noOf(env.ctx);

/* ================================================================ K-965 */
const FEST = [
  ['foedsel', 'Et barn fylder seks år. Der er lys at puste ud.', ['kagen med seks lys', 'x:taartje#6'], 'fødselsdag', ['nytaar', 'hanukka', 'diwali', 'eid', 'jul']], ['jul', 'Det er jul hos Freja. De danser om noget grønt, der er pyntet.', ['træet med stjernen', 'm:juletre'], 'jul', ['hanukka', 'diwali', 'nytaar', 'foedsel']], ['eid', 'Fastemåneden er slut, og Amirs familie fejrer eid al-fitr. Gæsterne får noget sødt.', ['fadet med søde kager', 'su/gateaux-aid'], 'eid al-fitr', ['foedsel', 'fastelavn', 'nowruz', 'nytaar']], ['diwali', 'Hos Asha fejrer de diwali. De tænder små lys i skåle af ler.', ['olielampen af ler', 'su/diya'], 'diwali', ['hanukka', 'jul', 'foedsel', 'nytaar', 'sankthans']],
  ['hanukka', 'Hos David fejrer de hanukka. Der er et nyt lys, der bliver tændt, hver aften i otte dage.', ['lysestagen med ni lys', 'su/chanukkia'], 'hanukka', ['diwali', 'jul', 'foedsel', 'nytaar', 'sankthans']], ['nytaar', 'Det gamle år er slut. Klokken er tolv om natten, og det knalder og lyser på himlen.', ['fyrværkeriet', 'su/neujahr'], 'nytår', ['foedsel', 'jul', 'diwali', 'hanukka', 'eid', 'nowruz', 'sankthans']], ['fastelavn', 'Børnene er klædt ud. De slår på noget, til det går i stykker.', ['tønden med billedet af en kat', 'su/fastelavn-toende'], 'fastelavn', ['eid', 'foedsel']],
  ['nowruz', 'Hos Zara fejrer de nowruz, når foråret begynder. Alle er samlet og får noget godt.', ['familien ved det pyntede bord', 'k:nouruz'], 'nowruz', ['eid', 'foedsel', 'nytaar', 'jul']], ['sankthans', 'Det er en lys aften i juni. Mange mennesker synger ved vandet.', ['bålet på stranden', 'su/sankthans-baal'], 'Sankt Hans', ['nytaar', 'diwali', 'hanukka']],
  ['lucia', 'En mørk morgen i december går nogle i optog og synger.', ['de tre børn i hvidt', 'su/luciatag'], 'luciadag', ['jul', 'diwali', 'hanukka', 'sankthans', 'foedsel']], ['paaske', 'Solen står højere på himlen. Børnene klipper mønstre i papir og skriver en hemmelig besked.', ['gækkebrevet med vintergækken', 'su/da-gaekkebrev'], 'påske', ['nowruz', 'jul']],
];
const FX = (q) => FEST.filter((z) => z !== q && !q[4].includes(z[0]) && !z[4].includes(q[0])).map((z) => z[2]);
const F2 = { foedsel: [['foedsel', 'fødselsdag', 'x:taartje#6'], [['den spidse hat', 'accessories/party_hat'], ['bordet med boller og flag', 'su/da-foedselsdagsbord'], ['ballonen', 'toys/balloon']]], jul: [['jul', 'jul', 'm:juletre'], [['hjertet af flettet papir', 'su/julehjerte'], ['nissen', 'su/da-nisse'], ['risengrøden', 'su/risengrod'], ['adventskransen', 'su/adventskrans-fire-lys']]], fast: [['fast', 'fastelavn', 'su/fastelavn-toende'], [['bollen med fyld', 'su/fastelavnsbolle'], ['riset med pynt', 'g:ris'], ['piratens udklædning', 'g:fast#11']]], paaske: [['paaske', 'påske', 'easter/bunny'], [['gækkebrevet', 'su/da-gaekkebrev'], ['de malede æg', 'easter/egg'], ['kyllingen', 'farm animals/chick']]] };
const TO = (a, b, h) => tabel({ n: 4, h, headH: 112, colPx: 82, leadW: 150, kop: [F2[a][0], F2[b][0]], bak: [F2[a][1], F2[b][1]] });
p('K-965', 'fester', 'Fester i vores familier',
  ['Lyt. Hvilket billede passer til festen? Sæt ring om det.', 'Lyt til festens navn. Hvilket billede hører til den? Sæt ring om det.', 'Hvilken fest hører tingen til? Farv den rigtige ring. Tegn en fest, du kan lide.'],
  'Barnet kender nogle af de fester, som familier i Danmark holder, og finder det billede, der hører til festen.', 'Jeg kender familiers fester og fortæller om en af dem.',
  {
    zonder: ['mane', 'stjarna'],
    letop: 'Alle fester er lige meget værd, og nogle familier holder ingen. Bed aldrig et barn om at forklare en religion. Den, der har lyst, fortæller. Navnene i sætningerne er opfundet: Har et barn i klassen samme navn, så skift det ud.',
    weten: 'Muslimer fejrer eid al-fitr, når fastemåneden ramadan er slut. Jøder fejrer hanukka, og hinduer fejrer diwali. Dagene skifter fra år til år: Slå dem op i en kalender. Kristne fejrer jul til minde om Jesu fødsel, og for mange andre er jul en familiefest.',
    lv: [
      { zo: 'Læs, hvad der sker. Barnet finder det billede, der hører til festen.', b: [kies({ n: 4, k: 2, h: 690, picMax: 156, free: true, bank: FEST.map((q) => ({ g: q[0], say: q[1], r: q[2], x: FX(q) })) })], praat: ['Hvilken fest glæder du dig til?', 'Hvad gør man for at være en god gæst?', 'Hvad kan man synge til en fest?'] },
      { zo: 'Nu hører barnet kun festens navn. Har det ikke hørt om festen før, så fortæl kort om den bagefter.', b: [kies({ n: 4, k: 3, h: 690, picMax: 140, free: true, bank: FEST.map((q) => ({ g: q[0], say: `Hvad hører til ${q[3]}?`, r: q[2], x: FX(q) })) })], praat: ['Til hvilke fester er der lys? Hvorfor mon?', 'Hvad er ens ved mange fester?', 'Hvem kunne vi invitere til en fest i klassen?'] },
      { zo: 'Øverst er der to fester. Se på tingene i rækkerne: Hvilken fest hører de til? Barnet farver ringen. I feltet tegner det en fest, det kan lide. Det må også være en, det selv finder på.', b: [wissel(TO('jul', 'fast', 480), TO('paaske', 'foedsel', 480), TO('fast', 'paaske', 480), TO('foedsel', 'jul', 480), TO('jul', 'paaske', 480)), teken({ h: 200 })], key: 'I feltet er en fest efter barnets eget valg.', praat: ['Hvad hører altid med til en god fest?', 'Hvad kan man pynte med, som ikke koster noget?', 'Hvordan ville du fejre den første dag i foråret?'] },
    ],
  });

/* ================================================================ K-785 */
const STORE = [['k:pimea', 'Hvornår er man modig?'], ['pets/dog', 'Kan man være venner med et dyr?'], ['o:ico-pense', 'Hvor er tanken, før jeg tænker den?'], ['emotions/happy', 'Hvad skal der til, for at man er glad?'], ['christmas/present', 'Hvad er det bedste, man kan give væk?'], ['w:stjarnorna', 'Hvad er der længere væk end stjernerne?'], ['a:sover', 'Hvor er man henne, når man drømmer?'], ['farm animals/cow', 'Hvad tænker en ko på?'], ['emotions/sad', 'Hvorfor bliver man ked af det?'], ['a:hej', 'Hvordan ved man, at nogen er ens ven?'], ['k:kalenteri', 'Hvor bliver dagen i går af?'], ['flowers/tulip', 'Hvornår er noget smukt?']];
const HVORFOR = [['o:ico-pense', 'Er det bedst at vide alt eller at undre sig? Hvorfor?'], ['christmas/present', 'Er det bedst at give eller at få? Hvorfor?'], ['k:pimea', 'Kan man være modig, selv om man er bange? Hvorfor?'], ['m:mening', 'Skal man altid sige højt, hvad man tænker? Hvorfor?'], ['x:kring', 'Hvilken regel ville gøre hele verden bedre? Hvorfor?'], ['toys/robot', 'Kan en robot være en ven? Hvorfor?']];
const undre = ({ n, boxes, h, iks = [], bank = STORE }) => (env) => {
  const got = K.deal(bank, n, env.ctx, env.tag), gap = 12, rh = Math.floor((h - (n - 1) * gap) / n), lw = 158, bw = Math.floor((V - lw - boxes * 10 - 50) / boxes);
  return { rows: n, say: got.map((q) => q[1]), key: [], words: got.map((q) => q[1]), namen: '', html: `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${V}px;flex-shrink:0">${got.map((q, i) => `<div style="display:flex;align-items:center;gap:10px;width:${V}px;height:${rh}px">${num(i + 1 + env.first)}${cell(pic(q[0], lw - 14, Math.min(rh - 12, 150), again), `width:${lw}px;height:${rh}px;padding:4px;background:${T.tealSoft};border-color:${T.tealSoft};flex-shrink:0`)}${Array.from({ length: boxes }, (_, j) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;width:${bw}px;height:${rh}px;flex-shrink:0">${iks[j] ? `<div style="position:absolute;left:6px;top:6px">${pic(iks[j], 56, 56, again)}</div>` : ''}</div>`).join('')}</div>`).join('')}</div>` };
};
p('K-785', 'storespoergsmaal', 'Store spørgsmål: Hvad tænker du?',
  ['Lyt til de to spørgsmål. Tegn, hvad du tænker, ved siden af billedet.', 'Lyt til spørgsmålene. Tegn, hvad du tænker, og hvad en ven tænker.', 'Lyt. Hvad tænker du, og hvorfor? Tegn det. Tegn så noget, du selv undrer dig over.'],
  'Barnet tænker over et stort spørgsmål, som ikke har ét rigtigt svar, fortæller sin tanke og lytter til de andres.', 'Jeg undrer mig, fortæller min tanke og lytter.',
  {
    pligt: true,
    zonder: ['hjarta', 'stjarna'],
    letop: 'Der er ikke noget rigtigt eller forkert svar. Sig ikke, hvad du selv mener, men spørg: »Hvad får dig til at tænke det?« Et barn må godt nøjes med at lytte.',
    lv: [
      { zo: 'Læs det første spørgsmål. Vent lidt, før nogen svarer. Så tegner barnet i feltet, hvad det tænker. Skriv en kort sætning under tegningen, hvis barnet vil have det.', b: [undre({ n: 2, boxes: 1, h: 690 })], key: 'Alle tanker er gode.', praat: ['Hvem tænkte noget andet end dig?', 'Hvordan er det at tænke længe over noget?', 'Hvem kan man spørge, når man undrer sig?'] },
      { zo: 'Der er to felter ved hvert spørgsmål. I det første, med ét ansigt, tegner barnet sin egen tanke. I det andet, med to mennesker, tegner det, hvad en ven tænker. Lad børnene spørge hinanden først.', b: [undre({ n: 3, boxes: 2, h: 690, iks: ['o:ico-moi', 'o:ico-avec'] })], key: 'Alle tanker er gode.', praat: ['Var I enige? Skal man være det?', 'Fik din ven dig til at tænke noget nyt?', 'Hvordan viser man, at man lytter?'] },
      { zo: 'Læs spørgsmålet. Barnet tegner sin tanke og fortæller hvorfor. I feltet med tankeboblen tegner det noget, det selv undrer sig over. Skriv spørgsmålet ned.', b: [undre({ n: 1, boxes: 1, h: 330, bank: HVORFOR }), teken({ h: 340, bij: ['o:ico-pense'] })], key: 'Alle tanker er gode. Saml børnenes egne spørgsmål i en krukke, og træk et hver uge.', praat: ['Er der spørgsmål, som ingen kan svare på?', 'Hvorfor er det godt at spørge hvorfor?', 'Har du nogensinde ændret mening om noget?'] },
    ],
  });

/* ================================================================ K-790 */
const JNV = [['tommel op: ja', 'm:tommel'], ['tommel ned: nej', 'x:duimneer'], ['tankeboblen: jeg ved det ikke endnu', 'o:ico-pense']];
const SVAR = [['o:caillou', 'Kan en sten være glad?'], ['toys/teddy_bear', 'Kan en bamse være en ven?'], ['pets/dog', 'Ville en hund være gladere, hvis den kunne tale?'], ['winter/snowman', 'Kan en snemand være bange for solen?'], ['w:stjarnorna', 'Bor der nogen langt ude ved stjernerne?'], ['o:ico-coeurvite', 'Kan man holde af en, man aldrig har set?'], ['accessories/crown', 'Er en konge altid glad?'], ['christmas/present', 'Er en gave, man selv har lavet, bedre end en købt?'], ['o:rep-arbre', 'Kan et træ have et navn?'], ['toys/robot', 'Kan en robot være ked af det?'], ['a:sover', 'Er en drøm rigtig?'], ['k:kalenteri', 'Findes dagen i går endnu?']].map(([lead, say]) => ({ lead, say, o: JNV }));
p('K-790', 'mangesvar', 'Ét spørgsmål, mange svar',
  ['Hvad tænker du? Farv én ring i hver række. Fortæl hvorfor.', 'Farv én ring til venstre i hver række. Din ven farver én ring til højre.', 'Tænk først, og tal så sammen. Farv én ring. Tegn dit svar.'],
  'Barnet fortæller, hvad det mener om et stort spørgsmål, siger hvorfor og lytter, når en anden mener noget andet.', 'Jeg siger min mening og lytter til en andens.',
  {
    pligt: true,
    zonder: ['hjarta', 'stjarna'],
    letop: 'Børn hører forskellige svar derhjemme, og der er plads til dem alle. Et barn må sige: »Hjemme hos os tænker vi sådan.« Fortæl ikke, hvem der har ret. Spørg, om nogen tænker noget andet.',
    lv: [
      { zo: 'Læs ét spørgsmål, og giv tid. Tommel op betyder ja, tommel ned betyder nej, og tankeboblen betyder: Jeg ved det ikke endnu. Alle tre er gode svar.', b: [eigen({ rijen: SVAR, n: 3, k: 3, h: 690, leadW: 170, picMax: 130 })], key: 'Der er ikke noget rigtigt eller forkert svar.', praat: ['Er der nogen, der har skiftet mening? Det må man altid.', 'Hvordan ved du, at du mener det?', 'Hvem tænkte det samme som dig?'] },
      { zo: 'To børn arbejder sammen. Under hvert billede er der to ringe. Den til venstre er til barnet, der ejer arket. Den til højre er til vennen. Den ene svarer og siger hvorfor, og den anden gentager det med egne ord. Så bytter de.', b: [eigen({ rijen: SVAR, n: 4, k: 3, h: 690, leadW: 130, twee: true })], key: 'Der er ikke noget rigtigt eller forkert svar. Se bagefter: Hvor var I enige, og hvor var I uenige?', praat: ['Hvordan kan man være uenige og stadig være venner?', 'Hvad er svært ved at lytte?', 'Hvad sagde din ven, som du ikke selv havde tænkt på?'] },
      { zo: 'Læs spørgsmålet. Nu går to og to sammen og taler, før de svarer. Barnet farver én ring og tegner i feltet, hvad det mener. Hæng tegningerne op ved siden af hinanden, hvis børnene vil: ét spørgsmål, mange svar.', b: [eigen({ rijen: SVAR, n: 1, k: 3, h: 220, leadW: 170, picMax: 120 }), teken({ h: 456 })], key: 'Der er ikke noget rigtigt eller forkert svar.', praat: ['Hvor mange forskellige svar fik vi?', 'Hvilket svar overraskede dig?', 'Hvilket spørgsmål skal vi tale om næste gang?'] },
    ],
  });

/* ================================================================ K-791 */
const HEJ = [['Hello', 'Hallo', 'Salam'], ['Salam', 'Cześć', 'Hej'], ['Hallo', 'Hello', 'Cześć'], ['Hej', 'Salam', 'Hello'], ['Cześć', 'Hej', 'Hallo']], SPROG = { Hello: 'engelsk: hello', Hallo: 'tysk: hallo', Salam: 'arabisk: salam', Cześć: 'polsk: cześć, det lyder næsten som tjæsjtj', Hej: 'dansk: hej' };
const HILS = (v) => ({ lead: 'x:tovenner', say: `Lyt til de tre hilsner. Hvad vil du sige til din ven?`, o: HEJ[v].map((w, i) => [SPROG[w], `k:terve#${w}-${[5, 1, 4, 2, 0, 6][(v * 2 + i) % 6]}`]) });
const LYD = [['en tromme', 'music/drum'], ['en guitar', 'music/guitar'], ['en fløjte', 'music/flute'], ['en violin', 'music/violin'], ['en harmonika', 'music/accordion'], ['en trompet', 'music/trumpet'], ['kun stemmer', 'a:sjunger']], GOER = [['klappe', 'o:tp-clap'], ['trampe', 'x:stamp'], ['danse', 'a:dansar'], ['lytte stille', 's:histoirelue'], ['gå i rundkreds', 'a:ringdans']];
const HOER = { lead: 'music/note', say: 'Hvad hører du i sangen?', o: LYD }, GR = { lead: 'w:snurr', say: 'Hvad har du lyst til at gøre, mens sangen lyder?', o: GOER }, FOEL = { lead: 'o:rg-ecoute', say: 'Hvordan lyder sangen?', o: [['glad', 'emotions/happy'], ['trist', 'emotions/sad'], ['spændende', 'emotions/surprised'], ['søvnig', 'emotions/tired']] };
const RW = { k: ['klappe', 'o:tp-clap'], s: ['trampe', 'x:stamp'], h: ['vinke', 'o:bj-main'] }, R2 = [['ks', 4], ['sk', 5], ['kh', 5], ['hk', 4], ['sh', 4], ['hs', 5]], R3 = [['kks', 6], ['ssk', 7], ['khs', 7], ['shk', 6], ['hhk', 6], ['kss', 7], ['skh', 7], ['hks', 6]];
const rytme = (L) => L.map(([m, len]) => { const t = (m + m + m).slice(0, len), z = (m + m + m)[len]; return { say: `Gør rytmen med: ${[...t].map((c) => ({ k: 'klap', s: 'tramp', h: 'vink' }[c])).join(', ')}. Hvad kommer så?`, t, g: z, r: RW[z], x: ['k', 's', 'h'].filter((q) => q !== z).map((q) => RW[q]) }; });
/** takt: the rhythm stands large above its row, with the same hands and foot as in the choices; under it the child circles what comes next */
const takt = ({ n, h, px, bank }) => (env) => {
  const got = K.deal(bank, n, env.ctx, env.tag, (x, out) => !out.some((o) => o.g === x.g)), pos = K.spots(n, 3, env.ctx, env.tag), rh = Math.floor((h - (n - 1) * 12) / n) - px - 22;
  const spm = (q) => `<span data-dk-box style="box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:${q}px;height:${q}px;border:3px dashed ${T.coral};border-radius:10px;font-weight:800;font-size:${Math.round(q * 0.6)}px;line-height:${Math.round(q * 0.6)}px;color:${T.coral}">?</span>`, o = (q) => ({ w: q[0], html: (a, b) => pic(q[1], Math.min(a, b), Math.min(a, b), again) });
  return { rows: n, namen: '', say: got.map((q) => q.say), key: got.map((q) => q.r[0]), words: got.map((q, i) => `${q.t}=${q.g}@${pos[i]}`), html: `<div style="display:flex;flex-direction:column;gap:12px;width:${V}px;flex-shrink:0">${got.map((q, i) => `<div><div data-dk-box style="display:flex;align-items:center;gap:6px;height:${px + 10}px;margin:0 0 6px 46px;padding:0 8px;box-sizing:border-box;background:${T.tealSoft};border-radius:12px">${[...q.t].map((c) => pic(RW[c][1], px, px, again)).join('')}${spm(px - 4)}</div>${SV.rows([{ lead: null, opts: SV.withRight(o(q.r), env.rng.shuffle(q.x.map(o)), pos[i]) }], { k: 3, avail: rh, picMax: rh - 8, wide: true, first: env.first + i })}</div>`).join('')}</div>` };
};
p('K-791', 'sange', 'Sange fra hele verden: vores sangkort',
  ['Lyt til hilsnerne og til sangen. Farv én ring i hver række.', 'Hvad kommer så? Sæt ring om det. Lyt til sangen. Farv én ring i række 3 og 4.', 'Hvad kommer så? Sæt ring om det. Farv ringen under din hilsen. Tegn, hvad sangen handler om.'],
  'Barnet hilser på flere sprog, lytter til en sang på et sprog, det måske ikke kender, og fortæller, hvad det hørte.', 'Jeg hilser og synger på flere sprog og hører forskel.',
  {
    zonder: ['stjarna'],
    weten: 'Begynd med »Mester Jakob«: Melodien kommer fra Frankrig, hvor sangen hedder »Frère Jacques«, og den findes på mange sprog. Spørg familierne, om de vil synge eller indspille en børnesang, og bed om lov til at gemme den.',
    letop: 'Bed ikke et barn om at sige noget på sit eget sprog, hvis det ikke selv har lyst. Sig altid, hvilket sprog sangen er på.',
    lv: [
      { zo: 'Sig hilsnerne tydeligt, og lad alle prøve dem. Syng eller spil så en sang på et andet sprog. Barnet farver én ring i hver række.', b: [wissel(...[0, 1, 2, 3, 4].map((v) => eigen({ rijen: [HILS(v), v % 2 ? FOEL : HOER, GR], n: 3, k: 3, h: 690, leadW: 140, picMax: 150 })))], key: 'Alle valg er rigtige. Hør sangen igen: Hvilke instrumenter er der med?', praat: ['Hvilke sprog har I hørt?', 'Hvad kan man forstå, selv om man ikke kender ordene?', 'Hvilken sang vil du gerne høre igen?'] },
      { zo: 'Øverst er der to rytmer. Hænderne betyder klap, foden betyder tramp, og hånden betyder vink. Alle gør rytmen sammen, og barnet finder det næste. Hør så en sang på et andet sprog. Barnet farver én ring i række 3 og én i række 4.', b: [takt({ n: 2, h: 372, px: 80, bank: rytme(R2) }), wissel(...[[HOER, GR], [FOEL, GR], [HOER, FOEL], [GR, HOER], [FOEL, HOER]].map((q) => eigen({ rijen: q, n: 2, k: 4, h: 310, leadW: 120 })))], key: 'I række 3 og 4 er alle valg rigtige.', praat: ['Var sangen hurtig eller langsom?', 'Hvem mon synger denne sang?', 'Hvilken rytme kan I selv finde på?'] },
      { zo: 'Rytmerne er længere nu. Derefter vælger barnet en hilsen. I feltet tegner det, hvad det tror, sangen handler om. Fortæl bagefter, hvad ordene betyder, og saml tegningerne som klassens sangkort.', b: [takt({ n: 2, h: 336, px: 68, bank: rytme(R3) }), wissel(...[0, 1, 2, 3, 4].map((v) => eigen({ rijen: [HILS(v)], n: 1, k: 3, h: 140, leadW: 120 }))), teken({ h: 200 })], key: 'Hilsenen og tegningen er frie valg.', praat: ['Hvad gættede du, og hvad handlede sangen så om?', 'Hvilket ord fra sangen kan du huske?', 'Hvad kan man lære af at synge på et andet sprog?'] },
    ],
  });

/* ================================================================ K-156 */
const LAND = { dk: 'Danmarks flag', se: 'Sveriges flag', no: 'Norges flag', fi: 'Finlands flag', is: 'Islands flag', de: 'Tysklands flag', pl: 'Polens flag', fr: 'Frankrigs flag', ua: 'Ukraines flag' };
const FLJA = [['flaget i flagstangen', 'su/dannebrog-flagstang'], ['barnet og den voksne ved flaget', 'su/dannebrog-barn'], ['fødselsdagsbordet', 'su/da-foedselsdagsbord'], ['færgen', 'g:faerge'], ['juletræet', 'g:flagtrae'], ['familien i lufthavnen', 'g:lufthavn'], ['bordflaget', 'g:bordflag#dk']], FLNEJ = ['se', 'no', 'fi', 'is', 'de', 'pl', 'ua'].map((k, i) => [LAND[k], `g:${i % 2 ? 'bordflag' : 'flag'}#${k}`]);
const FLAGPAR = (k) => ({ l: [LAND[k], 'g:flag#' + k], r: [LAND[k] + ' på en stang', 'g:bordflag#' + k], say: `Hvor er ${LAND[k]} igen?` });
p('K-156', 'dannebrog', 'Dannebrog: det rød-hvide flag',
  ['Hvor er Dannebrog? Sæt ring om fire billeder. Farv så flaget rødt. Korset er hvidt.', 'Hvilke flag er ens? Tegn en streg mellem dem.', 'Lyt. Er det rigtigt? Sæt ring om en tommel. Tegn en dag, hvor flaget er fremme.'],
  'Barnet kan kende Danmarks flag mellem andre flag, og det ved, hvornår man flager, og hvordan man passer på flaget.', 'Jeg kan kende Dannebrog og ved, hvornår man flager.',
  {
    weten: 'Et gammelt sagn fortæller, at Dannebrog faldt ned fra himlen i 1219. Flaget hejses, når solen står op, dog tidligst klokken 8, og det tages ned, når solen går ned. I Danmark bruger mange også flaget til at sige: I dag er der fest.',
    letop: 'Børn i klassen kan have et andet flag, som de holder af. Det er lige så godt. Lad dem fortælle om det, hvis de har lyst.',
    lv: [
      { zo: 'Vis et rigtigt flag: Det er rødt med et hvidt kors og hedder Dannebrog. Barnet leder efter det på billederne og sætter ring om fire. Nederst farver det flaget med en rød farveblyant. Korset får lov at være hvidt.', b: [alle({ need: 4, n: 8, cols: 4, h: 400, picMax: 140, vol: true, ja: FLJA, nee: FLNEJ }), plaat({ p: 'g:flag#tom', h: 276 })], key: 'Flaget nederst bliver rødt med et hvidt kors.', praat: ['Hvor har du set Dannebrog?', 'Hvad kan man fejre med flag?', 'Hvilke farver har andre flag, du kender?'] },
      { zo: 'Til venstre er der flag, og til højre står de samme flag på en stang. Sæt navn på landene. Barnet ser godt på farverne og på korset og finder to, der er ens.', b: [lijn({ n: 5, h: 690, picMax: 118, altijd: FLAGPAR('dk'), paren: Object.keys(LAND).filter((k) => k !== 'fr' && k !== 'dk').map(FLAGPAR) })], weten: 'Danmark, Sverige, Norge, Finland og Island har alle et kors i flaget. Det er kun farverne, der er forskellige.', praat: ['Hvilke flag har et kors?', 'Hvilke flag ligner hinanden mest?', 'Hvordan skulle et flag for vores klasse se ud?'] },
      { zo: 'Læs sætningen. Er det rigtigt? Barnet sætter ring om tommelen. I feltet tegner det en dag, hvor flaget er fremme.', b: [klopt({ n: 5, h: 470, bank: S([['Danmarks flag hedder Dannebrog.', 1], ['Dannebrog er rødt med et hvidt kors.', 1], ['Flaget bliver taget ned, når solen går ned.', 1], ['Når Ida har fødselsdag, står der et lille flag på bordet.', 1], ['Amir vifter med et flag i lufthavnen, da bedstefar kommer.', 1], ['Man kan pynte et juletræ med små flag.', 1], ['Skolen kan hejse flaget, når der er noget at fejre.', 1],
        ['Dannebrog er blåt med et gult kors.', 0], ['Flaget skal blive oppe hele natten.', 0], ['Malthe tørrer sine mudrede støvler af i flaget.', 0], ['Det er kun kongen, der må have et flag.', 0], ['Der er en stjerne midt i Dannebrog.', 0], ['Man må kun flage til jul.', 0], ['Dannebrog er grønt og hvidt.', 0]]) }), teken({ h: 206 })], key: 'I feltet er en dag, hvor flaget er fremme.', praat: ['Hvem i klassen er den næste, der har fødselsdag?', 'Hvordan passer man på et flag?', 'Hvad ville du selv gerne flage for?'] },
    ],
  });

/* ================================================================ K-178 (new) */
const FT = ['tager udklædning på', 'står i kø', 'slår på tønden', 'deler det, der faldt ud'], FN = ['piraten', 'barnet med krone', 'heksen', 'katten', 'bien'];
const FS = (steps) => [1, 2, 3, 4, 5].map((v) => steps.map((s) => ({ w: `${FN[v - 1]} ${FT[s - 1]}`, p: `g:fast#${v}${s}` })));
const FJA = [['fastelavnsriset', 'g:ris'], ['fastelavnsbollen', 'su/fastelavnsbolle'], ['tønden', 'su/fastelavn-toende'], ['piraten, der slår på tønden', 'su/toendeslagning'], ['kongekronen', 'accessories/crown']], FNEJ = [['juletræet', 'm:juletre'], ['de malede æg', 'easter/egg'], ['gækkebrevet', 'su/da-gaekkebrev'], ['adventskransen', 'su/adventskrans-fire-lys'], ['bålet på stranden', 'su/sankthans-baal'], ['julehjertet', 'su/julehjerte'], ['nissen', 'su/da-nisse'], ['påskeharen', 'easter/bunny']];
p('K-178', 'fastelavn', 'Fastelavn: Vi slår katten af tønden',
  ['Hvad sker først? Skriv 1, 2 og 3. Pynt tønden med farver.', 'Hvad sker først? Skriv 1, 2, 3 og 4. Hvad hører til fastelavn? Sæt ring om tre billeder.', 'Skriv 1, 2, 3 og 4. Sæt ring om fire ting til fastelavn. Tegn din udklædning, og skriv, hvad du er.'],
  'Barnet fortæller, hvad der sker til fastelavn, lægger billederne i rækkefølge og ved, hvad der hører til festen.', 'Jeg fortæller, hvad vi gør, når vi slår på tønden.',
  {
    weten: 'Fastelavn ligger i februar eller marts, syv uger før påske. Børnene synger »Fastelavn er mit navn, boller vil jeg have«. I gamle dage var der en levende kat i tønden. Nu er katten kun et billede. Den, der slår tønden ned, bliver tit kåret som kattekonge eller kattedronning.',
    letop: 'Ingen skal købe en udklædning. En gammel skjorte, papir og farver er nok, og man må også komme uden. Alle får lige meget af det, der falder ud. Sæt en streg på gulvet: Bag den står de, der venter, for køllen svinger langt. Tænk på børn med allergi, når I fylder tønden.',
    lv: [
      { zo: 'Fortæl om de tre billeder: Hvad gør barnet? Hvad sker først, og hvad sker til sidst? Barnet skriver tallene. Nederst pynter det sin egen tønde med farver.', b: [orde({ cols: 3, h: 250, rijen: FS([1, 3, 4]) }), plaat({ p: 'g:tomtoende', h: 426 })], praat: ['Hvad vil du gerne være klædt ud som?', 'Hvad kan der være i tønden?', 'Hvordan lyder det, når man slår på tønden?'] },
      { zo: 'Nu er der fire billeder. Barnet skriver tallene og fortæller historien. Derefter finder det tre ting, der hører til fastelavn. De andre hører til andre fester.', b: [orde({ cols: 2, h: 440, nr: true, rijen: FS([1, 2, 3, 4]) }), alle({ need: 3, n: 6, cols: 3, h: 256, picMax: 112, vol: true, ja: FJA, nee: FNEJ })], praat: ['Hvad gør man, mens man venter på sin tur?', 'Hvordan deler man, så alle får noget?', 'Hvilke fester hører de andre ting til?'] },
      { zo: 'Barnet skriver tallene og finder fire ting til fastelavn. I feltet tegner det sin udklædning. På linjen skriver det, hvad det er, så godt det kan, eller efter et ord, du har skrevet for.', b: [orde({ cols: 4, h: 190, nr: true, rijen: FS([1, 2, 3, 4]) }), alle({ need: 4, n: 8, cols: 8, h: 116, picMax: 72, ja: FJA, nee: FNEJ }), teken({ h: 268 }), Z.regels({ rijen: ['classroom/pencil'], h: 80 })], key: 'I feltet er barnets udklædning, og på linjen står, hvad det er.', praat: ['Hvordan kan man lave en udklædning af papir?', 'Hvad gør vi, hvis et barn er bange for masker?', 'Kan du sangen »Fastelavn er mit navn«? Syng den for de andre.'] },
    ],
  }, { slug: 'fastelavn', name: 'Fastelavn: Knocking the Barrel', exerciseType: 'story-sequencing' });
module.exports = LIST;
