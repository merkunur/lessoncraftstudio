/**
 * _da-world-k-snart.js: the Danish pages of the børnehaveklasse for the end of the year: what I can do, I try once more, what I look forward to in
 * 1. klasse, thank you for the year. Nobody is compared.
 */
'use strict';
const K = require('./_da-world-k-kit.js'), Z = require('./_da-world-k-blok.js');
const { SV, V, oordeel, klopt, orde, eigen, proef, teken, vrij, wissel, add, pic, again, num } = K;
add(require('../../../data/sach/da-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });
const S = (L) => L.map(([t, ok, key]) => ({ t, ok: !!ok, ...(key ? { key } : {}) }));
const O = (L) => L.map(([q, ok, say, key]) => ({ p: q, ok: !!ok, say, key }));
const nr = (env) => SV.noOf(env.ctx);

/* ================================================================ K-705 */
const KAN = [['binde snørebånd', 'k:sarja#nauhat3-2'], ['tage jakke på', 'a:kladerpa'], ['skrive mit navn', 'x:skrive'], ['klippe med saks', 's:act-coupe'], ['cykle', 'a:cyklar'], ['børste tænder', 'a:borsta'], ['hælde op i et glas', 'a:haller'], ['rydde op', 's:range-caisse'], ['sjippe', 'a:mRep'], ['dække bord', 's:metlatable'], ['bygge et højt tårn', 'a:t1#0'], ['holde balancen', 'w:balansera'], ['gribe en bold', 'w:fanga'], ['trøste en ven', 'a:trostar'], ['vente på min tur', 'k:jono'], ['spørge, om en anden vil være med', 'a:bjuder']];
const KANQ = KAN.map(([w, q]) => [`Kan du ${w.replace('mit navn', 'dit navn').replace('min tur', 'din tur')}?`, q]);
p('K-705', 'detkanjeg', 'Det kan jeg!',
  ['Kan du det, eller øver du dig på det? Farv én ring i hver række.', 'Kan du det selv, med hjælp, eller øver du dig? Farv én ring i hver række.', 'Tegn dig selv dengang og nu. Hvad vil du gerne lære? Farv én ring.'],
  'Barnet fortæller, hvad det kan, og hvad det øver sig på, opdager, at det har lært noget, og vælger noget nyt at lære.', 'Jeg fortæller, hvad jeg kan, og hvad jeg øver mig på.',
  {
    letop: 'Der er ingen rigtige svar, og arket er ikke en prøve. Børn lærer i hver sit tempo, og vi sammenligner dem ikke. Sig: »Kan du huske, hvordan det var i august?« Arket hører til i barnets egen mappe og ikke på væggen.',
    lv: [
      { zo: 'Tal om hvert billede. Det glade ansigt betyder: Det kan jeg. Planten i potten betyder: Det vokser, jeg øver mig. Læs spørgsmålet, og barnet farver en ring.', b: [proef({ n: 4, h: 690, headH: 104, leadW: 220, keer: ['x:kijk'], kop: [['det kan jeg', 'w:hallermed'], ['det øver jeg mig på', 'o:planta']], bank: KANQ })], key: 'Alle svar er rigtige.', praat: ['Hvordan lærte du det?', 'Hvad har du lært for nylig?', 'Hvad kan du, som de andre måske ikke ved?'] },
      { zo: 'Nu er der tre ringe. Det glade ansigt betyder: Det kan jeg selv. Billedet med den voksne betyder: Det kan jeg med hjælp. Planten betyder: Det øver jeg mig på.', b: [proef({ n: 5, h: 690, headH: 96, leadW: 190, keer: ['x:kijk'], kop: [['det kan jeg selv', 'w:hallermed'], ['med hjælp', 'o:ico-avec'], ['det øver jeg mig på', 'o:planta']], bank: KANQ })], key: 'Alle svar er rigtige.', praat: ['Hvad vil du gerne lære før sommerferien? Hvem kan hjælpe dig?', 'Hvad var svært først og er let nu?', 'Hvad kan du lære en ven?'] },
      { zo: 'Tal om, hvad barnet ikke kunne, da det var mindre. I feltet med babyen tegner det sig selv dengang, og i det andet felt sig selv nu. Nederst farver det ringen under det, det gerne vil lære.', b: [teken({ n: 2, h: 440, bij: ['o:ico-bebe', 'o:ico-moi'] }), eigen({ rijen: [0, 3, 6, 9, 12].map((i) => ({ lead: 'o:planta', say: 'Hvad vil du gerne lære?', o: [0, 1, 2, 3].map((j) => KAN[(i + j * 5) % KAN.length]) })), n: 1, k: 4, h: 230 })], key: 'Alle svar er rigtige.', praat: ['Hvordan føles det, når noget lykkes for første gang?', 'Hvordan øver man sig på noget svært?', 'Hvad kan du nu, som du ikke kunne i august?'] },
    ],
  });

/* ================================================================ K-870 */
const IGEN = O([['a:t3#*', 1, 'Tårnet væltede. Se på barnet.', 'tænker på en ny måde'], ['a:l3#*', 1, 'Det er svært at gå på stammen. Se på vennen.', 'får en ven til at hjælpe'], ['k:kori3#*', 1, 'Bolden ramte ikke kurven. Se, hvor barnet står nu.', 'går tættere på og prøver igen'], ['a:andas', 1, 'Puslespillet er svært. Barnet holder en lille pause.', 'trækker vejret roligt'], ['a:grater', 1, 'Barnet kan ikke finde ud af det. Det går hen til en voksen.', 'beder om hjælp'], ['a:bygger', 1, 'Det var svært at bygge alene. Se nu.', 'bygger sammen'],
  ['a:kastar#*', 0, 'Tårnet vil ikke stå. Se på klodsen.', 'kaster med klodsen'], ['x:expres#scheur*', 0, 'Tegningen lykkedes ikke. Se på papiret.', 'river tegningen i stykker'], ['a:river#*', 0, 'Den anden kan allerede bygge højt. Se på tårnet.', 'vælter den andens tårn'], ['s:feuilleajetee#*', 0, 'Bogstavet blev skævt. Se på papiret.', 'smider det væk'], ['a:slar#*', 0, 'Det gik ikke for barnet. Se på hånden.', 'slår'], ['a:skrattar#*', 0, 'Et barn kunne ikke finde ud af det. Se på de andre.', 'griner ad barnet']]);
const sr = (L, f) => L.map((w, i) => ({ w, p: f(i + 1) }));
const TAARN = (v) => sr(['barnet bygger et tårn', 'tårnet vælter', 'barnet tænker på en ny måde', 'tårnet bliver stående'], (i) => `a:t${i}#${v}`), STAMME = (v) => sr(['barnet vakler på stammen', 'barnet falder ned', 'en ven holder i hånden', 'barnet går alene på stammen'], (i) => `a:l${i}#${v}`), KURV = (v) => sr(['bolden rammer ved siden af', 'barnet tænker', 'barnet kaster tættere på', 'bolden går i kurven'], (i) => `k:kori${i}#${v}`), SNOER = (v) => sr(['snørebåndene er gået op', 'en voksen viser, hvordan man binder dem', 'barnet øver sig i at binde', 'sløjfen lykkes'], (i) => `k:sarja#nauhat${i}-${v}`), BOGST = (v) => sr(['bogstavet er skævt', 'en voksen viser det', 'barnet øver bogstavet', 'bogstavet lykkes'], (i) => `k:sarja#kirjain${i}-${v}`);
p('K-870', 'engangtil', 'Jeg prøver en gang til',
  ['Noget er svært. Hjælper det her? Sæt ring om en tommel.', 'Skriv 1, 2, 3 og 4 i hver række. Tegn noget, du ikke kan endnu.', 'Et barn siger det til sig selv. Hjælper det? Sæt ring om en tommel. Tegn det, du øver dig på.'],
  'Barnet prøver igen, når noget ikke lykkes med det samme: Det finder en ny måde, beder om hjælp eller holder en pause.', 'Når jeg ikke kan det endnu, prøver jeg på en ny måde.',
  {
    weten: 'Det lille ord »endnu« hjælper: »Jeg kan ikke« bliver til »Jeg kan ikke endnu«. Ros det, barnet gør, og ikke kun det, der lykkes: »Du fandt en ny måde.«',
    lv: [
      { zo: 'Læs, hvad der sker. Spørg: Hjælper det barnet med at lære det? Barnet sætter ring om tommelen op eller tommelen ned.', b: [oordeel({ n: 4, h: 690, bank: IGEN })], praat: ['Hvad kunne du ikke før, som du kan nu?', 'Hvem hjalp dig?', 'Hvad siger du til en ven, der ikke kan det endnu?'] },
      { zo: 'Der er to historier, en i hver række. Barnet skriver 1, 2, 3 og 4 i den rækkefølge, tingene sker. I feltet tegner det noget, det ikke kan endnu.', b: [orde({ cols: 4, h: 220, nr: true, rijen: [TAARN(3), SNOER(5), BOGST(0), KURV(6), STAMME(2)] }), orde({ cols: 4, h: 220, nr: true, rijen: [STAMME(1), KURV(4), SNOER(3), BOGST(1), KURV(5)] }), teken({ h: 220 })], key: 'I feltet er noget, barnet ikke kan endnu.', praat: ['Hvad gjorde barnet anderledes anden gang?', 'Hvordan har barnet det i begyndelsen? Og til sidst?', 'Hvor mange gange må man prøve?'] },
      { zo: 'Læs sætningen. Sådan siger et barn til sig selv, når noget er svært. Spørg: Får det lyst til at prøve igen? I feltet tegner barnet det, det øver sig på lige nu.', b: [klopt({ n: 5, h: 480, bank: S([['»Jeg kan ikke endnu, men jeg øver mig.«', 1], ['»Jeg beder nogen om at vise mig det.«', 1], ['»Man lærer også af sine fejl.«', 1], ['»Jeg holder en pause, og så går jeg videre.«', 1], ['»Jeg begynder med en lille del.«', 1], ['»Jeg prøver på en anden måde.«', 1], ['»Jeg kan mere i dag end i går.«', 1],
        ['»Jeg lærer det aldrig.«', 0], ['»Alle andre kan, men ikke mig.«', 0], ['»Hvis det er svært, så holder jeg op.«', 0], ['»Jeg skal kunne det første gang.«', 0], ['»Det er kun babyer, der beder om hjælp.«', 0], ['»Jeg siger ikke til nogen, at jeg ikke kan.«', 0], ['»Det er de andres skyld, at det gik galt.«', 0]]) }), teken({ h: 196 })], key: 'I feltet er noget, barnet øver sig på.', praat: ['Hvilken af sætningerne vil du prøve i dag?', 'Hvad er let nu, men var svært før?', 'Hvordan kan man hjælpe en ven uden at gøre det for ham eller hende?'] },
    ],
  });

/* ================================================================ K-589 */
const GLAED = [['nye venner', 'a:hej'], ['skoletasken', 'accessories/backpack'], ['frikvarteret', 'x:skolegaard'], ['at lære at læse', 'a:lashorna'], ['tallene', 'x:time#tall'], ['idrætssalen', 'x:gymsal'], ['biblioteket', 's:salle-biblio'], ['SFO', 'x:sforom'], ['at male', 'o:ac-peinture'], ['at synge', 'a:sjunger'], ['mine egne bøger', 'x:bokstabel'], ['at undersøge ting', 'o:lupp']], GR = [[0, 2, 4, 6, 1, 5, 8, 11], [3, 7, 9, 10, 0, 4, 6, 8], [1, 5, 2, 11, 3, 6, 7, 9], [0, 8, 3, 5, 2, 4, 9, 10], [6, 1, 7, 11, 0, 3, 8, 2]];
const TAENK = [['hvem læreren er', 'x:time#abc'], ['hvor toilettet er', 's:salle-toilettes'], ['hvor jakken skal hænge', 'x:garderobe'], ['hvad der skal i tasken', 'accessories/backpack~1'], ['hvem jeg skal sidde ved siden af', 'a:ser'], ['hvad jeg skal have i madpakken', 'su/madpakke-rugbrod'], ['hvem der hjælper mig', 's:qui-atsem'], ['hvilken vej jeg skal gå', 'x:kaart#route']], TQ = [[0, 1, 5, 6], [2, 3, 4, 6], [1, 4, 5, 0], [6, 2, 0, 5], [3, 1, 6, 4]];
const glr = (v, i, say) => ({ lead: 'g:skole~' + (i + 1), say, o: GR[v].slice(i * 4, i * 4 + 4).map((j) => GLAED[j]) }), tq = (v) => ({ lead: 'o:ico-pense', say: 'Hvad tænker du på?', o: TQ[v].map((j) => TAENK[j]) });
p('K-589', 'glaedermig', 'Jeg glæder mig, og jeg tænker på …',
  ['Hvad glæder du dig til i 1. klasse? Farv én ring i hver række. Tegn det bedste.', 'Hvad glæder du dig til? Hvad tænker du på? Farv én ring i hver række. Tegn dit spørgsmål.', 'Skriv dit navn. Hvad tænker du på? Farv én ring. Tegn en hilsen til 1. klasse.'],
  'Barnet fortæller, hvad det glæder sig til i 1. klasse, hvad det tænker på, og finder på et spørgsmål til dem, der går der.', 'Jeg fortæller, hvad jeg glæder mig til, og spørger.',
  {
    pligt: true,
    letop: 'Man må gerne være spændt. Sig: »Mange glæder sig og er lidt nervøse på samme tid.« Lov ikke, at alt bliver sjovt, men fortæl, hvem der hjælper. Tal med hjemmet, hvis et barn er meget bekymret.',
    weten: 'I 1. klasse får børnene fag, blandt andet dansk, matematik, natur/teknologi, kristendomskundskab, musik og idræt.',
    lv: [
      { zo: 'Se på billederne sammen. I hver række farver barnet ringen under det, det glæder sig til. I feltet tegner barnet det, det glæder sig allermest til.', b: [wissel(...[0, 1, 2, 3, 4].map((v) => eigen({ rijen: [glr(v, 0, 'Hvad glæder du dig til i 1. klasse?'), glr(v, 1, 'Hvad glæder du dig ellers til?')], n: 2, k: 4, h: 360 }))), teken({ h: 310 })], key: 'Alle svar er rigtige. Skriv ned, hvad barnet fortæller.', praat: ['Hvem kender du, der går i 1. klasse?', 'Hvad bliver det samme som nu?', 'Hvad tror du, man leger i frikvarteret?'] },
      { zo: 'I den øverste række farver barnet ringen under det, det glæder sig til. I rækken med tankeboblen farver det ringen under det, det gerne vil vide mere om. I feltet tegner det sit eget spørgsmål, og du skriver det.', b: [wissel(...[0, 1, 2, 3, 4].map((v) => eigen({ rijen: [glr(v, 0, 'Hvad glæder du dig til i 1. klasse?'), tq(v)], n: 2, k: 4, h: 360 }))), teken({ h: 310, bij: ['o:ico-pense'] })], key: 'Alle svar er rigtige. Saml spørgsmålene, og find svarene sammen.', praat: ['Hvem kan svare på dit spørgsmål?', 'Hvad hjælper, når man er spændt?', 'Hvad tænker din ven på?'] },
      { zo: 'Barnet skriver sit navn, så godt det kan. Så farver det ringen under det, det tænker på. I feltet tegner det en hilsen til dem, der går i 1. klasse nu, og du skriver barnets spørgsmål.', b: [Z.naam({ h: 96, p: 'o:ico-moi' }), wissel(...[2, 3, 4, 0, 1].map((v) => eigen({ rijen: [tq(v)], n: 1, k: 4, h: 190 }))), teken({ h: 380, bij: ['g:skole'] })], key: 'Alle svar er rigtige. Gå på besøg i 1. klasse med hilsnerne, og hør svarene.', praat: ['Hvad kan 1. klasse fortælle os?', 'Hvordan siger man goddag til en ny lærer?', 'Hvad vil du gerne vise din nye lærer?'] },
    ],
  });

/* ================================================================ K-590 */
const MIND = { sted: ['o:rep-arbre', 'dit bedste sted på skolen'], ven: ['o:ico-avec', 'en, du godt kan lide at være sammen med'], laert: ['o:planta', 'noget, du har lært'], leg: ['toys/ball', 'den sjoveste leg'], tur: ['a:gaut', 'en tur, vi har været på'], mad: ['o:couvert', 'noget godt, vi har lavet eller spist'], sang: ['music/note', 'en sang, vi har sunget'], fest: ['accessories/party_hat', 'en fest, vi har holdt'], tak: ['o:ico-coeurvite', 'en, du gerne vil sige tak til'], haand: ['k:kadenjalki', ''] };
const RAM = { 1: ['sted', 'leg', 'tur', 'sang', 'mad'].map((q) => [q, 'tak']), 2: [['sted', 'laert', 'tak'], ['leg', 'fest', 'tak'], ['sang', 'tur', 'tak'], ['mad', 'ven', 'tak'], ['fest', 'laert', 'tak']], 3: [['laert', 'ven', 'tak', 'haand'], ['tur', 'leg', 'tak', 'haand'], ['mad', 'sted', 'tak', 'haand'], ['sang', 'laert', 'tak', 'haand'], ['leg', 'fest', 'tak', 'haand']] };
const rammer = ({ lv, h }) => vrij((env) => { const L = RAM[lv][(nr(env) - 1) % 5], c = lv === 3 ? 2 : 1, rw = Math.ceil(L.length / c), g = 12, w = Math.floor((V - (c - 1) * g) / c), rh = Math.floor((h - (rw - 1) * g) / rw);
  return { rows: L.length, words: [L.join('+')], say: L.map((k) => (k === 'haand' ? 'Her sætter du et aftryk af din hånd.' : `Tegn ${MIND[k][1]}.`)), html: `<div style="display:grid;grid-template-columns:repeat(${c},${w}px);gap:${g}px;width:${V}px;flex-shrink:0">${L.map((k, i) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;width:${w}px;height:${rh}px"><div style="position:absolute;left:8px;top:8px;display:flex;align-items:center;gap:8px">${num(i + 1 + env.first)}${pic(MIND[k][0], 66, 58, again)}</div></div>`).join('')}</div>` }; });
p('K-590', 'takforaaret', 'Tak for et godt år i 0. klasse',
  ['Lyt. Tegn et minde og en, du vil sige tak til. Billedet i hjørnet hjælper dig.', 'Lyt. Tegn to minder og en, du vil sige tak til. Billedet i hjørnet hjælper dig.', 'Lyt, og tegn i tre af felterne. Sæt et aftryk af din hånd i det sidste.'],
  'Barnet ser tilbage på året i børnehaveklassen, tegner det, det husker, og siger tak på den måde, der føles rigtig.', 'Jeg tegner det, jeg husker, og siger tak.',
  {
    letop: 'Et farvel kan være glad og lidt trist på samme tid. Et barn, der lige er begyndt i klassen, har også minder, og de tæller lige så meget. Arket er barnets eget og kommer med hjem.',
    lv: [
      { zo: 'Se først på billeder fra året. Læs, hvad der skal tegnes i hvert felt. Skriv barnets ord under tegningen, præcis som det siger dem.', b: [rammer({ lv: 1, h: 690 })], key: 'Alle minder er rigtige.', praat: ['Hvad var sjovt i år? Hvad var svært i begyndelsen?', 'Hvad har fået dig til at grine?', 'Hvad håber du, de andre husker?'] },
      { zo: 'Læs, hvad der skal tegnes, ét felt ad gangen. I kan bruge tre dage. Skriv barnets ord ved siden af tegningen.', b: [rammer({ lv: 2, h: 690 })], key: 'Alle minder er rigtige.', praat: ['Hvordan kan man sige tak uden ord?', 'Hvad har du lært af en ven?', 'Hvad vil du gerne nå før sommerferien?'] },
      { zo: 'Læs, hvad der skal tegnes i de tre første felter. I det sidste felt maler I barnets hånd og trykker den på papiret, eller I tegner rundt om hånden. Skriv datoen og barnets ord.', b: [rammer({ lv: 3, h: 690 })], key: 'Alle minder er rigtige.', praat: ['Hvad vil du sige til de børn, der begynder i 0. klasse efter sommerferien?', 'Hvordan skal vi sige farvel til hinanden?', 'Hvad tager du med til 1. klasse, som ikke kan være i tasken?'] },
    ],
  });
module.exports = LIST;
