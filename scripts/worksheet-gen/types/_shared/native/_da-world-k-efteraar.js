/**
 * _da-world-k-efteraar.js: the Danish pages of the børnehaveklasse for the unit "Efterår i skoven" (dak-nat-efteraar) and the bingo of
 * the spring wood. One entry: p(type, mode, title, [the instruction on level 1, 2, 3], the full skill sentence, the short one, the page).
 * Words: data/sach/da-world-k.js, blocks: _da-world-k-kit.js and -blok.js, facts: stage-p/da/world-k/SOURCES.md.
 */
'use strict';
const K = require('./_da-world-k-kit.js'), Z = require('./_da-world-k-blok.js');
const { kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, eigen, teken, wissel, add } = K;
add(require('../../../data/sach/da-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ---------------------------------------------------------------- K-745 */
const BLADE = ['bBog', 'bBogB', 'bEg', 'bEgB', 'bBirk', 'bBirkG', 'bAhorn', 'bKastanje'], KOGLER = ['kGran', 'kFyr', 'kFyr3'], FROE = ['bog', 'kastanje', 'ahornfro', 'hasselnod'];
const UNDER = { bBog: 'et bøgetræ', bBogB: 'et bøgetræ', bEg: 'et egetræ', bEgB: 'et egetræ', bBirk: 'et birketræ', bBirkG: 'et birketræ', bAhorn: 'et ahorntræ', bKastanje: 'et kastanjetræ', kGran: 'et grantræ', kFyr: 'et fyrretræ', kFyr2: 'et fyrretræ', kFyr3: 'et fyrretræ', hasselnod: 'en hasselbusk', bog: 'et bøgetræ', kastanje: 'et kastanjetræ', ahornfro: 'et ahorntræ' };
const fund = (l) => l.map((t) => ({ t, say: `Det her lå under ${UNDER[t]}.` }));
p('K-745', 'skovfund', 'Skovtur: Vi samler og sorterer',
  ['Se på fundet. Er det et blad eller en kogle? Farv den rigtige ring.', 'Blad, kogle eller frø? Farv den rigtige ring i hver række.', 'Hvad hører til samme træ? Tegn en streg fra prik til prik. Tegn dit eget fund nederst.'],
  'Barnet samler efterårets fund i skoven, ser på dem tæt på, sorterer blade, kogler og frø og finder det frø eller den kogle, der hører til bladets træ.', 'Jeg sorterer blade, kogler og frø, som jeg finder i skoven.',
  {
    letop: 'Rønnebær og hyldebær ser vi på, men vi spiser dem ikke. Intet fra skoven kommer i munden, før en voksen har sagt ja. Vask hænder, når I er tilbage.',
    lv: [
      { zo: 'Gå en tur i skoven eller parken først, og læg jeres fund på et lagen. Spørg: Hvilke fund ligner hinanden? Læs så op, hvor hvert fund lå. Barnet ser på formen og farver ringen under bladet eller under koglen.',
        b: [tabel({ n: 5, h: 690, colPx: 84, kop: [['blad', 'blad', 'o:feuilles'], ['kogle', 'kogle', 'camping/pinecone']], bak: [fund(BLADE), fund(KOGLER)] })],
        praat: 'Hvordan føles en kogle i hånden? Hvordan føles et blad?' },
      { zo: 'Nu er træernes frø også med, for eksempel bog, kastanjer og hasselnødder. Læs op, hvor fundet lå. Barnet farver én ring i hver række og fortæller, hvordan det kunne se det.',
        b: [tabel({ n: 6, h: 690, kop: [['blad', 'blad', 'o:feuilles'], ['kogle', 'kogle', 'camping/pinecone'], ['fro', 'frø', 'miscellaneous/acorn']], bak: [fund(BLADE), fund(KOGLER), fund(FROE)] })],
        weten: 'Bog er bøgetræets frø, og hasselnødden er hasselbuskens. Koglen gemmer også på frø, men her har den sin egen ring.', praat: 'Hvad sker der med et agern, som ingen finder?' },
      { zo: 'Læg rigtige blade og frø frem, og find dem, der hører sammen. Læs så sætningen om bladet eller grenen. Barnet finder træets frø eller kogle til højre og tegner en streg fra prik til prik. Nederst tegner det sit eget fund.',
        b: [lijn({ n: 3, h: 440, picMax: 130, paren: [{ l: 'granGren', r: 'kGran', say: 'Nålene er korte og stikker. Træet er et grantræ.' }, { l: 'fyrGren', r: 'kFyr2', say: 'Nålene er lange. Træet er et fyrretræ.' }, { l: 'bBog', r: 'bog', say: 'Bladet har næsten glat kant. Træet er et bøgetræ.' }, { l: 'bEg', r: 'agern', say: 'Bladets kant går ind og ud i bløde buer. Træet er et egetræ.' }, { l: 'bKastanje', r: 'kastanje', say: 'Bladet ligner en stor hånd. Træet er et kastanjetræ.' }, { l: 'bAhorn', r: 'ahornfro', say: 'Bladet har mange spidser. Træet er et ahorntræ.' }] }), teken({ h: 230 })],
        weten: 'I statens skove må man samle til sig selv, cirka hvad der kan være i en bærepose. Tag kogler og små grene fra jorden, aldrig fra træet.', praat: 'Hvilke træer står i nærheden af skolen? Hvad falder ned fra dem?' },
    ],
  });

/* ---------------------------------------------------------------- K-962 */
const TID = ['efteraar', 'vinter', 'foraar', 'sommer'], OM = { efteraar: 'om efteråret', vinter: 'om vinteren', foraar: 'om foråret', sommer: 'om sommeren' }, FRV = { efteraar: 'automne', vinter: 'hiver', foraar: 'printemps', sommer: 'ete' }, NOV = { efteraar: 'host', vinter: 'vinter', foraar: 'var', sommer: 'sommer' };
const TRAE = { boeg: ['et bøgetræ', 'bøgetræet', (s) => `g:boeg#${s}`], birk: ['et birketræ', 'birketræet', (s) => `x:bjork#${NOV[s]}`], aeble: ['et æbletræ', 'æbletræet', (s) => `t:pommier-${FRV[s]}`] };
add(Object.fromEntries(Object.entries(TRAE).flatMap(([b, [w, , t]]) => TID.map((s) => [`${b}-${s}`, [`${w} ${OM[s]}`, t(s)]]))));
const trae = (b, s, more) => ({ say: `Hvordan ser ${TRAE[b][1]} ud, når vejret er sådan?`, r: `${b}-${s}`, x: TID.filter((q) => q !== s).map((q) => `${b}-${q}`), ...more });
p('K-962', 'vorestrae', 'Vores træ året rundt',
  ['Se på vejret i det lille billede. Sæt ring om det træ, der passer.', 'Ét billede har allerede fået nummer 1. Skriv 2, 3 og 4 i de andre, så året går i den rigtige rækkefølge.', 'Lyt. Sæt ring om det træ, du hører om. Tegn vores eget træ nederst.'],
  'Barnet følger det samme træ fra efterår til sommer, lægger mærke til, hvad der forandrer sig, og finder træet, som det ser ud på hver årstid.', 'Jeg følger et træ hele året og ser, hvad der forandrer sig.',
  {
    zonder: ['lov', 'stjarna', 'moln', 'trekant'],
    lv: [
      { zo: 'Vælg sammen et træ tæt på skolen, gerne et bøgetræ. Besøg det i oktober, januar, maj og juni, og tag et billede fra det samme sted. På arket ser barnet først på vejret til venstre og sætter så ring om træet, der passer.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 176, free: true, namen: false, bank: TID.flatMap((s, i) => [trae('boeg', s, { lead: `s:${FRV[s]}#${i}`, g: s }), trae('aeble', s, { lead: `s:${FRV[s]}#${i + 3}`, g: s })]) })],
        praat: 'Hvordan så vores træ ud i dag? Hvad var anderledes sidste gang?' },
      { zo: (v) => (v % 4 === 1 ? 'Skoleåret er lige begyndt, når efteråret kommer. Derfor har efteråret nummer 1. Barnet finder vinter, forår og sommer og skriver 2, 3 og 4 i de tomme felter. Spørg til sidst, hvad der kommer efter sommeren.' : 'Årstiderne kommer altid i samme rækkefølge, lige meget hvor man begynder. Barnet skriver 2, 3 og 4 i de tomme felter. Spørg til sidst, hvad der kommer efter det sidste billede.'),
        b: [orde({ cols: 2, h: 690, given: 1, rijen: [['boeg', 0], ['birk', 1], ['boeg', 2], ['aeble', 3], ['aeble', 0]].map(([b, fra]) => TID.slice(fra).concat(TID.slice(0, fra)).map((s) => ({ w: OM[s], p: TRAE[b][2](s) }))) })],
        praat: 'Hvornår har du fødselsdag? Hvordan ser vores træ ud den dag?' },
      { zo: 'Læs hele sætningen, før barnet begynder at lede. Der er to ting at huske: hvilket træ det er, og hvilken årstid det er. Nederst tegner barnet vores eget træ, som det ser ud nu.',
        b: [kies({ n: 3, k: 4, h: 440, picMax: 126, free: true, namen: false, bank: [
          { say: 'Der er røde frugter på træet. Nogle af dem er faldet ned.', r: 'aeble-efteraar', x: ['aeble-foraar', 'aeble-vinter', 'boeg-efteraar', 'birk-sommer'] },
          { say: 'Stammen er grå og glat. Bladene er brune og gule, og nogle ligger på jorden.', r: 'boeg-efteraar', x: ['birk-efteraar', 'boeg-vinter', 'boeg-foraar', 'aeble-sommer'] },
          { say: 'Træet er fuldt af lyse blomster. Bierne har travlt.', r: 'aeble-foraar', x: ['boeg-foraar', 'aeble-sommer', 'aeble-vinter', 'birk-efteraar'] },
          { say: 'Stammen er grå. Bladene er helt nye og lysegrønne.', r: 'boeg-foraar', x: ['birk-foraar', 'boeg-sommer', 'boeg-efteraar', 'aeble-foraar'] },
          { say: 'Stammen er hvid, og bladene er gule.', r: 'birk-efteraar', x: ['boeg-efteraar', 'birk-sommer', 'birk-vinter', 'aeble-efteraar'] },
          { say: 'Stammen er grå og glat. Det regner, og der er ingen blade på grenene.', r: 'boeg-vinter', x: ['birk-vinter', 'boeg-sommer', 'boeg-efteraar', 'aeble-foraar'] },
          { say: 'Stammen er hvid, og alle grenene er bare.', r: 'birk-vinter', x: ['boeg-vinter', 'birk-foraar', 'birk-efteraar', 'aeble-sommer'] },
          { say: 'Stammen er grå, og bladene er store og mørkegrønne.', r: 'boeg-sommer', x: ['birk-sommer', 'boeg-foraar', 'boeg-vinter', 'aeble-efteraar'] },
        ] }), teken({ h: 230 })],
        weten: 'Et træ uden blade er ikke dødt. Knopperne til de nye blade sidder klar på grenene allerede om vinteren. Bøgen springer ud omkring 1. maj.',
        praat: 'Hvordan tror du, vores træ ser ud, næste gang vi besøger det?' },
    ],
  });

/* ---------------------------------------------------------------- K-746 */
const JA = [['x:turskog', 'To børn går tur ad stien i skoven.', 'alle må gå tur i skoven'], ['g:samler#2', 'Et barn samler kogler, der ligger på jorden.', 'kogler fra jorden må man samle'], ['x:baertur', 'Et barn plukker bær sammen med en voksen.', 'bær må man plukke til sig selv'], ['x:blomstereng', 'Et barn plukker en lille buket almindelige blomster.', 'en lille buket må man plukke'], ['g:skovleg#5', 'Børnene leger og balancerer på en træstamme, der ligger på jorden.', 'i skoven må man lege']].map(([q, say, key]) => ({ p: q, say, key, ok: true }));
const NEJ = [['x:soppel', 'Børnene går hjem og lader deres affald ligge.', 'affaldet tager vi med hjem'], ['x:reirjag', 'Et barn tager en fuglerede ned fra træet.', 'reden er fuglens hjem'], ['x:knekktre', 'Et barn brækker en gren af et levende træ.', 'træet lever; brug grene fra jorden'], ['g:loshund', 'Hunden løber løs og jager et rådyr.', 'i skoven er hunden i snor'], ['g:skovbaal', 'Børnene tænder selv et bål mellem træerne.', 'bål tændes af voksne på en bålplads']].map(([q, say, key]) => ({ p: q, say, key, ok: false }));
const SKOV = [['Vi tager madpapiret med hjem i rygsækken.', true], ['Vi går stille forbi en fugl, der ruger.', true], ['Vi leger med pinde, der ligger på jorden.', true], ['Vi siger det til en voksen, før vi går et andet sted hen.', true], ['Vi samler tomme sneglehuse og kogler til os selv.', true], ['Vi løfter en sten, kigger på dyrene og lægger stenen tilbage.', true], ['Hunden er i snor, når den er med i skoven.', true], ['Vi gemmer den tomme saftkarton under en busk.', false, 'den skal med hjem'], ['Vi tager en fugleunge med hjem.', false, 'fugleungen skal blive, hvor den er'], ['Børn må selv tænde bål i skoven.', false, 'det gør en voksen på en bålplads'], ['Vi stikker pinde ned i myretuen.', false, 'myrerne bor der'], ['Vi knækker et lille træ for at få en vandrestok.', false, 'brug en gren fra jorden'], ['Vi råber så højt, vi kan, ved siden af en fuglerede.', false, 'fuglen bliver bange']].map(([t, ok, key]) => ({ t, ok, key }));
add({ aFlaske: ['en tom flaske', 'o:bouteillefermee'], aPose: ['en plastpose', 'o:sachet'], aPapir: ['madpapir', 'g:madpapir'], aKarton: ['en tom mælkekarton', 'su/mjolkpaket-ensam~1'], aDaase: ['en tom dåse', 'o:canette'] });
p('K-746', 'maajeg', 'Hvad må jeg i skoven?',
  ['Se på billedet. Må man gøre sådan? Sæt ring om tommel op eller tommel ned.', 'Sæt ring om tommel op eller tommel ned. Sæt til sidst ring om det affald, der skal med hjem.', 'Lyt. Er det rigtigt? Sæt ring om tommel op eller tommel ned. Tegn din egen skovtur nederst.'],
  'Barnet lærer, hvad man må i skoven, og hvad man lader være med: gå, lege og samle til sig selv, men ikke skade træer og dyr eller efterlade affald.', 'Jeg ved, hvad jeg må i skoven, og hvad jeg lader være med.',
  {
    letop: 'Reglerne her gælder i statens skove. I private skove er der flere regler: Bliv på veje og stier, og tag kun det, I kan nå derfra. De er åbne fra klokken 6, til solen går ned.',
    lv: [
      { zo: 'Fortæl først, at skoven er for alle: både for dyrene og for os. Læs sætningen til hvert billede, og spørg: Må man det? Barnet sætter ring om tommel op eller tommel ned og siger hvorfor.',
        b: [oordeel({ n: 4, h: 690, bank: JA.concat(NEJ) })], praat: 'Hvilken skov kender du? Hvad kan du bedst lide at lave der?' },
      { zo: 'Læs sætningen til billedet. Barnet sætter ring om en tommel. Nederst ligger seks ting i skoven, og tre af dem er affald. Barnet sætter ring om de tre ting, der skal med hjem i posen.',
        b: [oordeel({ n: 4, cols: 2, h: 420, bank: JA.concat(NEJ) }), alle({ need: 3, n: 6, cols: 3, h: 250, say: 'Hvilke tre ting er affald?', ja: ['aFlaske', 'aPose', 'aPapir', 'aKarton', 'aDaase'], nee: ['kFyr', 'mos', 'fjer', 'pind', 'stenen', 'karljohan'] })], praat: 'Hvad sker der med en plastpose, der bliver liggende i skoven?' },
      { zo: 'Nu er der ingen billeder at støtte sig til. Læs sætningen to gange. Barnet sætter ring om en tommel og fortæller, hvad man skal gøre i stedet, når tommelen peger ned. Nederst tegner barnet sin egen skovtur.',
        b: [klopt({ n: 5, h: 470, bank: SKOV }), teken({ h: 200 })], praat: 'Hvilken regel er den vigtigste på vores tur?' },
    ],
  });

/* ---------------------------------------------------------------- K-145 */
add({ sKantarel: ['en kantarel', 'su/kantarell~1'] });
const SER = { w: 'barnet finder en svamp', p: 'a:svamphitta' }, VISER = { w: 'barnet viser svampen til en voksen', p: 'a:svampvisa' }, TUR = { w: 'de går tur i skoven med en voksen', p: 'a:skogvuxen' }, VASK = { w: 'barnet vasker hænder', p: 'a:tvatta' }, TEGN = { w: 'svampen er tegnet på papir', p: 'm:sopptegning' };
const SVAMPE = ['kantarel', 'karljohan', 'fluesvamp', 'parasolhat'];
const SVAMP = [['Hele svampen er gul som en æggeblomme og ligner en lille tragt.', 'kantarel'], ['Hatten er rød med hvide prikker.', 'fluesvamp'], ['Hatten er brun og glat som en bolle, og stokken er tyk.', 'karljohan'], ['Stokken er lang og tynd, og der sidder en ring på den.', 'parasolhat'], ['Der løber gule ribber ned ad stokken. Svampen har ingen ring.', 'kantarel'], ['Hatten er bred som en åben paraply med brune skæl.', 'parasolhat'], ['Svampen er tyk forneden og har en rund, brun hat uden prikker.', 'karljohan'], ['Den kan ses på lang afstand, for hatten er rød.', 'fluesvamp']].map(([say, r]) => ({ say, r, g: r, x: SVAMPE.filter((q) => q !== r) }));
p('K-145', 'svamp', 'Svampe: Kig, og vis en voksen',
  ['Hvad sker først? Skriv 1, 2 og 3 under billederne. Tegn en svamp i det tomme felt.', 'Lyt. Sæt ring om den svamp, du hører om.', 'Lyt. Gør barnet det rigtige? Sæt ring om tommel op eller tommel ned. Tegn en svamp nederst.'],
  'Barnet ser nøje på en svamp uden at spise af den og henter en voksen. Reglen er: Kig, peg, og hent en voksen.', 'Jeg kigger på svampen, peger og henter en voksen.',
  {
    letop: 'Sig aldrig til børnene, at en svamp kan spises. Smag aldrig på en svamp. Har et barn spist af en ukendt svamp, så ring straks til Giftlinjen på 82 12 12 12. Vent ikke på, at barnet bliver dårligt, og gem resten af svampen. Er barnet bevidstløst, så ring 1-1-2.',
    lv: [
      { zo: 'Leg det først: Læg en svamp af papir på gulvet. Barnet peger og kalder på en voksen. Læs så, hvad der sker på billederne. Barnet skriver 1, 2 og 3 og tegner en svamp i det tomme felt. De yngste peger, og I skriver tallene sammen.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[SER, VISER, VASK], [TUR, SER, VISER], [SER, VISER, TEGN], [TUR, VISER, VASK], [TUR, SER, TEGN]] })], key: 'I det tomme felt tegner barnet en svamp.', praat: 'Hvorfor skal en voksen se svampen først?' },
      { zo: 'Se først på svampens dele: hatten øverst og stokken nedenunder. Læs sætningen to gange. Barnet ser på hat, stok og farve og sætter ring om svampen. Navnene er til jer voksne; barnet behøver ikke at huske dem.',
        b: [kies({ n: 4, h: 690, picMax: 150, free: true, dubbel: 1, bank: SVAMP })], weten: 'Nogle giftige svampe ligner spiselige svampe meget. Derfor er reglen den samme for alle svampe.', praat: 'Hvor har du set en svamp?' },
      { zo: 'Læs, hvad barnet gør. Tommel op, når barnet gør det rigtige, og tommel ned, når det ikke gør. Lad barnet fortælle, hvad man skal gøre i stedet. Nederst tegner barnet en svamp med hat og stok.',
        b: [klopt({ n: 5, h: 470, bank: [
          { t: 'Asger ser en svamp. Han kalder på en voksen.', ok: true }, { t: 'Freja tegner svampen og lader den stå.', ok: true }, { t: 'Amir spørger en voksen: Hvad hedder den svamp?', ok: true }, { t: 'Ella vasker hænder efter svampeturen.', ok: true }, { t: 'Yusuf kender ikke svampen. Han peger på den og venter på en voksen.', ok: true }, { t: 'Sofie siger til sin ven: Du må ikke smage på den!', ok: true },
          { t: 'Oscar smager på svampen, bare en lille smule.', ok: false, key: 'vi smager aldrig på en svamp' }, { t: 'Ida spiser svampen, fordi den er så fin.', ok: false, key: 'en fin svamp kan være giftig' }, { t: 'Malthe gemmer svampen i lommen og siger det ikke til nogen.', ok: false, key: 'vis den til en voksen' }, { t: 'Aya spiser sin mad lige efter svampeturen uden at vaske hænder.', ok: false, key: 'vask hænder først' }, { t: 'William giver svampen til sin lillebror, som vil smage.', ok: false, key: 'ingen må smage' }, { t: 'Alma sparker alle svampene i stykker.', ok: false, key: 'svampene skal have lov at stå' },
        ] }), teken({ h: 200 })], praat: 'Hvad siger du til en ven, der vil smage på en svamp?' },
    ],
  });

/* ---------------------------------------------------------------- K-963 */
const SOVER = ['pindsvin', 'flagermus', 'fro', 'sneglhus'], REJSER = ['svale', 'gog', 'stork'], VAAGEN = ['egern', 'musvit', 'hare', 'raadyr', 'raev', 'solsort', 'skade'];
p('K-963', 'vinterklar', 'Dyrene gør sig klar til vinter',
  ['Lyt. Sæt ring om det dyr, du hører om.', 'Sover dyret, rejser det væk, eller er det ude hele vinteren? Farv den rigtige ring.', 'Lyt til spørgsmålet. Sæt ring om 1, 2 eller 3. Tegn et dyr om vinteren nederst.'],
  'Barnet lærer, hvordan dyr i Danmark klarer vinteren: Nogle sover, nogle rejser sydpå, og nogle er ude hele vinteren og finder mad.', 'Jeg ved, hvilke dyr der sover, rejser eller er ude om vinteren.',
  {
    zonder: ['lov'],
    lv: [
      { zo: 'Læs sætningen, og sæt navn på dyrene i rækken. Barnet sætter ring om det dyr, der passer. Leg bagefter dyrene: rul jer sammen som pindsvinet, flyv som svalen, og gem en nød som egernet.',
        b: [kies({ n: 4, h: 690, picMax: 138, bank: [
          { say: 'Dyret ruller sig sammen og sover vinteren igennem under blade og kviste.', r: 'pindsvin', x: ['musvit', 'raev', 'ko', 'hest'] }, { say: 'Fuglen flyver helt til Afrika, når det bliver efterår.', r: 'svale', x: ['hone', 'musvit', 'skade'] },
          { say: 'Dyret har gemt nødder i jorden og graver dem op om vinteren.', r: 'egern', x: ['svale', 'fro', 'faar', 'hest'] }, { say: 'Dyret hænger med hovedet nedad og sover.', r: 'flagermus', x: ['raadyr', 'faar', 'hund', 'musvit'] },
          { say: 'Dyret går rundt i skoven hele vinteren og spiser knopper og kviste.', r: 'raadyr', x: ['fro', 'svale', 'pindsvin', 'raev'] }, { say: 'Den lille gule fugl kommer hen til vores solsikkefrø, når det er koldt.', r: 'musvit', x: ['gog', 'ko', 'pindsvin', 'fro'] },
          { say: 'Dyret lister rundt i mørket hele vinteren og fanger mus.', r: 'raev', x: ['fro', 'faar', 'hone', 'regnorm'] }, { say: 'Fuglen har lange, røde ben. Den rejser sydpå, før vinteren kommer.', r: 'stork', x: ['hone', 'skade', 'egern'] },
          { say: 'Dyret er grønt eller brunt og kan hoppe. Om vinteren ligger det helt stille og gemmer sig.', r: 'fro', x: ['skade', 'hest', 'kat', 'egern'] },
        ] })],
        praat: 'Hvad gør vi mennesker, når det bliver koldt?' },
      { zo: 'Læs dyrets navn, og lad barnet fortælle, hvad det ved. Barnet farver ringen under det sovende dyr, under fuglen, der flyver væk, eller under dyret, der er vågent.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 78, kop: [['sover', 'sover', 'o:h-dort'], ['rejser', 'rejser væk', 'o:h-part'], ['ude', 'er ude', 'o:h-reste']], bak: [SOVER, REJSER, VAAGEN] })],
        weten: 'Egernet sover ikke hele vinteren. Når det er meget koldt eller blæser, bliver det i reden, og bagefter leder det efter sine nødder igen.', praat: 'Svalen spiser insekter. Hvorfor bliver det svært for den om vinteren?' },
      { zo: 'Læs spørgsmålet og de tre svar. Barnet sætter ring om svarets nummer. Læs svarene igen, hvis barnet er i tvivl. Nederst tegner barnet et dyr, som det er om vinteren.',
        b: [hoor({ n: 4, h: 500, leadW: 130, bank: [
          { v: 'Hvorfor spiser pindsvinet så meget om efteråret?', r: 'det spiser næsten ikke, mens det sover', x: ['det skal på en lang rejse sydpå', 'det skal have mad med til ungerne'], lead: 'forest creatures/hedgehog' },
          { v: 'Hvorfor rejser svalen væk fra Danmark?', r: 'der er næsten ingen insekter om vinteren', x: ['den vil bygge en ny rede i sneen oppe mod nord', 'den kan ikke lide solen'], lead: 'birds 2/swallow' },
          { v: 'Hvorfor gemmer egernet nødder?', r: 'så har det mad om vinteren', x: ['så kan det bygge en rede af dem', 'så kan de andre dyr finde dem'], lead: 'su/ekorre' },
          { v: 'Hvordan holder musvitten varmen, når det fryser?', r: 'den puster sine fjer op', x: ['den sover under bladene hele vinteren', 'den flyver sydpå om aftenen'], lead: 'o:talgoxe' },
          { v: 'Du finder et sovende pindsvin under bladene. Hvad gør du?', r: 'jeg lader det sove', x: ['jeg bærer det ind i varmen', 'jeg vækker det og giver det mad'], lead: 'o:h-dort' },
          { v: 'Hvorfor lægger vi frø ud til fuglene?', r: 'det er svært for dem at finde mad i frost', x: ['så bliver svalerne og storkene her hele vinteren', 'så lægger de æg om vinteren'], lead: 'su/lintulauta' },
          { v: 'Hvad spiser rådyret om vinteren?', r: 'knopper og kviste', x: ['fisk fra søen', 'mus og fugle'], lead: 'su/raadyr-hun' },
          { v: 'Hvor er storken, når der er vinter i Danmark?', r: 'i et varmere land', x: ['i sin rede under sneen', 'i et hul i jorden'], lead: 'birds 2/stork' },
          { v: 'Hvor er frøen, når det fryser?', r: 'den gemmer sig og ligger helt stille', x: ['den hopper rundt på isen', 'den er rejst til Afrika'], lead: 'su/buttsnutefrosk' },
        ] }), teken({ h: 170 })],
        praat: 'Hvordan kan vi hjælpe dyrene ved skolen om vinteren?' },
    ],
  });

/* ---------------------------------------------------------------- K-998 */
add({ anemone: ['en anemone', 'su/vitsippa'], udspring: ['bøgeblade, der springer ud', 'g:bogknop'], myretue: ['en myretue', 'su/myrstack'], padde: ['en tudse', 'w:padda'], mosB: ['blødt mos', 'su/mossa~1'], fugl: ['en fugl, der synger', 'su/amsel~1'], froaeg: ['frøæg i en sø', 'su/sammakonkutu'], bark: ['bark på et træ', 'g:bark'], stor: ['en stor sten', 'o:stenar'], vinden: ['vinden', 'o:vind'], spaette: ['en flagspætte', 'g:flagspaette'], kvist: ['en kvist', 'o:pinne'], humlen: ['en humlebi', 'su/humla-ovan~1'] });
const SKOVEN = ['anemone', 'udspring', 'humlebi', 'myretue', 'fugl', 'padde', 'mosB', 'regnorm', 'sneglhus', 'mariehone', 'takvinge', 'edderkop', 'froaeg', 'kFyr'];
const SE = ['anemone', 'udspring', 'myretue', 'takvinge', 'mariehone', 'froaeg'], HOER = ['fugl', 'humlen', 'vinden', 'spaette'], ROER = ['mosB', 'bark', 'stor', 'kvist', 'kFyr2'];
p('K-998', 'skovbingo', 'Forårsbingo i skoven',
  ['Find det, du ser på billederne, ude i skoven. Farv ringen, når du har fundet noget.', 'Se, lyt og føl. Farv ringen under det, du finder.', 'Hvad ser, hører og føler du? Farv ringene, og tegn noget nyt i det tomme felt.'],
  'Barnet undersøger skoven om foråret med øjne, ører og hænder og viser og fortæller, hvad det har fundet.', 'Jeg undersøger skoven om foråret: Jeg ser, lytter og føler.',
  {
    letop: 'Tag ikke dyr og frøæg med hjem. Er skoven privat, så lad anemonerne stå. Rør ikke ved døde fugle. Aftal, hvor langt man må gå, og hvilket signal der samler alle. Vask hænder efter turen. Sig til hjemmet, at barnet skal ses efter for flåter.',
    lv: [
      { zo: 'Tag arket med ud på en skrivplade. Gå sammen, og stop ofte. Barnet farver ringen, når det har set tingen. Ingen skal nå det hele, og ingen skal være først.',
        b: [Z.bingo({ n: 6, cols: 2, h: 690, pool: SKOVEN })], key: 'Alle fund er rigtige. Der er ikke noget facit.', praat: 'Hvad blev du overrasket over?' },
      { zo: 'Stop tre gange. Første gang ser I jer om, anden gang lukker I øjnene og lytter, og tredje gang føler I med hænderne. Barnet farver ringen under det, det finder. Dyr rører vi ikke; dem ser vi på.',
        b: [eigen({ h: 690, k: 3, picMax: 124, leadW: 120, rijen: [{ lead: 'x:oog', say: 'Hvad ser du?', o: SE }, { lead: 'x:oor', say: 'Hvad hører du?', o: HOER }, { lead: 'x:hand', say: 'Hvad føler du med hånden?', o: ROER }] })], key: 'Alle svar er rigtige.', praat: 'Hvilken lyd kom længst væk fra?' },
      { zo: 'I hver række er der et tomt felt. Der tegner barnet noget, som ikke er på arket: noget, det så, noget, det hørte, og noget, det følte. Bagefter fortæller I hinanden om jeres tegninger.',
        b: [eigen({ h: 690, k: 2, picMax: 130, leadW: 120, leeg: true, rijen: [{ lead: 'x:oog', say: 'Hvad ser du? Tegn noget mere, du ser.', o: SE }, { lead: 'x:oor', say: 'Hvad hører du? Tegn noget mere, du hører.', o: HOER }, { lead: 'x:hand', say: 'Hvad føler du? Tegn noget mere, du føler.', o: ROER }] })], key: 'Alle svar er rigtige.', praat: 'Fortæl en ven om ét af dine fund. Hvor var det?' },
    ],
  });
module.exports = LIST;
