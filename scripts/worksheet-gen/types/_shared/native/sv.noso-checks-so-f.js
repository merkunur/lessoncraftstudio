/** Kontrollkort SO, förskoleklass (Jag, du och vi; Rättigheter och familj; Vår hemort).
 *  Läraren läser allt högt; barnet ringar in en bild, bocken eller krysset. Motor och former: _sv-noso-check-kit.js. */
'use strict';
const { batch, Y, P, pic } = require('./_sv-noso-check-kit.js');
const INK = '#3A3530';
const svg = (w, body) => ({ w, html: (px) => `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true">${body}</svg>` });
/** två kompisars favoritsaker bredvid varandra */
const pair = (a, b, w) => ({ w, html: (px) => `<div style="display:flex;gap:2px;align-items:center">${pic(a, Math.floor(px / 2) - 1)}${pic(b, Math.floor(px / 2) - 1)}</div>` });
/** en delning: två tallrikar med a och b kakor */
const share = (a, b) => { const plate = (cx, n) => `<circle cx="${cx}" cy="50" r="23" fill="#fff" stroke="${INK}" stroke-width="2"/>` + Array.from({ length: n }, (_, i) => { const c = [[0, 0], [-9, -8], [9, 8], [9, -8], [-9, 8], [0, -14]].slice(n === 1 ? 0 : 1, n === 1 ? 1 : 7); const [x, y] = c[i % c.length]; return `<circle cx="${cx + x}" cy="${50 + y}" r="5.4" fill="#C98A3C" stroke="#7A4E1C" stroke-width="1.4"/>`; }).join(''); return svg(`(${a} och ${b})`, plate(25, a) + plate(75, b)); };
/** en sak med sina röster som prickar */
const votes = (p, n, w) => ({ w: `(${w}, ${n} röster)`, html: (px) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px;width:78px">${pic(p, px - 22)}<svg width="76" height="20" viewBox="0 0 76 20" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<circle cx="${6 + (i % 6) * 12.6}" cy="${i < 6 ? 5 : 15}" r="4.2" fill="#C0392B"/>`).join('')}</svg></div>` });
/** samma sak från sidan och uppifrån, ritad i kod */
const O = `stroke="${INK}" stroke-width="2.4"`;
const V = {
  muggS: svg('(muggen från sidan)', `<path d="M70 38 h10 a10 10 0 0 1 10 10 v8 a14 14 0 0 1 -14 14 h-6" fill="none" stroke="${INK}" stroke-width="9"/><path d="M70 38 h10 a10 10 0 0 1 10 10 v8 a14 14 0 0 1 -14 14 h-6" fill="none" stroke="#4AA3E8" stroke-width="5"/><path d="M20 24 H72 V78 a8 8 0 0 1 -8 8 H28 a8 8 0 0 1 -8 -8 Z" fill="#4AA3E8" ${O}/>`),
  muggT: svg('(muggen uppifrån)', `<rect x="68" y="44" width="26" height="12" rx="5" fill="#4AA3E8" ${O}/><circle cx="44" cy="50" r="32" fill="#4AA3E8" ${O}/><circle cx="44" cy="50" r="24" fill="#fff" ${O}/>`),
  hattS: svg('(hatten från sidan)', `<path d="M28 66 V38 Q28 24 50 24 Q72 24 72 38 V66 Z" fill="#E8B54A" ${O}/><rect x="28" y="56" width="44" height="9" fill="#C0392B"/><ellipse cx="50" cy="68" rx="44" ry="7" fill="#E8B54A" ${O}/>`),
  hattT: svg('(hatten uppifrån)', `<circle cx="50" cy="50" r="44" fill="#E8B54A" ${O}/><circle cx="50" cy="50" r="23" fill="#C0392B" ${O}/><circle cx="50" cy="50" r="18" fill="#E8B54A" ${O}/>`),
  bordS: svg('(bordet från sidan)', `<rect x="12" y="40" width="8" height="46" fill="#A9713A" ${O}/><rect x="80" y="40" width="8" height="46" fill="#A9713A" ${O}/><rect x="6" y="30" width="88" height="11" rx="2" fill="#C98A4B" ${O}/>`),
  bordT: svg('(bordet uppifrån)', `<rect x="6" y="22" width="88" height="56" rx="3" fill="#C98A4B" ${O}/>`),
};
const EMO = { glad: 'emotions/happy=(glad)', ledsen: 'emotions/sad=(ledsen)', arg: 'emotions/angry=(arg)', radd: 'emotions/scared=(rädd)', trott: 'emotions/tired=(trött)' };
/** en platt teve (den gamla med tjock skärm känner barnen inte igen) */
const TEVE = { w: '(teve)', html: (px) => `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true"><rect x="3" y="16" width="94" height="58" rx="4" fill="#2F2A26" stroke="#3A3530" stroke-width="2"/><rect x="8" y="21" width="84" height="48" fill="#BFE3F6"/><path d="M8 58 Q30 44 52 56 T92 52 V69 H8 Z" fill="#7DBE6F"/><circle cx="78" cy="32" r="6" fill="#F6C945"/><path d="M30 60 V48 M30 60 L25 67 M30 60 L35 67 M22 50 L38 50" stroke="#C0392B" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="42" r="6" fill="#F6CFA8" stroke="#3A3530" stroke-width="1.6"/><path d="M50 74 V84 M32 86 H68" stroke="#3A3530" stroke-width="5" stroke-linecap="round"/></svg>` };

module.exports = batch('so-f', 'f', {
  /* ------------------------------------------------ Jag, du och vi */
  'K-750': { lv: [1, 2], items: [
    P('Var kan du se ditt eget ansikte?', ['around the house/mirror=(spegel)', 'classroom/book=(bok)', 'around the house/clock=(klocka)']),
    P('Bilden visar vad två kompisar gillar. Vilka två gillar samma sak?', [pair('toys/ball', 'toys/ball', '(båda gillar bollen)'), pair('classroom/book', 'toys/car', '(bok och bil)'), pair('toys/kite', 'toys/ball', '(drake och boll)')]),
    P('Bilden visar vad två kompisar gillar. Vilka två gillar olika saker?', [pair('classroom/book', 'toys/kite', '(bok och drake)'), pair('toys/car', 'toys/car', '(båda gillar bilen)'), pair('toys/ball', 'toys/ball', '(båda gillar bollen)')]),
    P('Elsa och Ali tycker båda om att spela boll. Vad har de gemensamt?', ['toys/ball=(boll)', 'classroom/book=(bok)', 'toys/kite=(drake)']),
    P('Nora kan cykla. Adam kan också cykla. Vad har de gemensamt?', ['vehicles/bicycle=(cykel)', 'music/guitar=(gitarr)', 'toys/skateboard=(skateboard)']),
    Y('Två kompisar kan inte gilla olika saker.', false),
    Y('Man kan se olika ut och ändå vara bra kompisar.', true),
    Y('Du får fråga en ny kompis vad hen tycker om.', true),
    Y('En bra kompis skrattar åt någon som tycker om något annat.', false),
    Y('Alla har inte samma hårfärg.', true),
  ], more: [
    P('Mia tycker om att läsa. Leo tycker också om att läsa. Vad har de gemensamt?', ['classroom/book=(bok)', 'toys/ball=(boll)', 'toys/kite=(drake)']),
    P('Sam gillar att bygga torn. Det gör du också. Vad kan ni leka med tillsammans?', ['toys/blocks=(klossar)', 'music/guitar=(gitarr)', 'vehicles/bicycle=(cykel)']),
    P('Du ska rita dig själv. Vad behöver du?', ['classroom/pencil=(penna)', 'around the house/spoon=(sked)', 'toys/ball=(boll)']),
    P('Bilden visar vad två kompisar gillar. Vilka två gillar samma sak?', [pair('classroom/book', 'classroom/book', '(båda gillar boken)'), pair('toys/kite', 'toys/car', '(drake och bil)'), pair('toys/ball', 'classroom/book', '(boll och bok)')]),
    Y('Två kompisar kan gilla olika mat.', true),
    Y('Den som ser annorlunda ut får inte vara med.', false),
    Y('Du och din kompis är bra på olika saker.', true),
    Y('Alla människor har samma färg på ögonen.', false),
    P('Noa flyger gärna med drake. Mira gör det också. Vad har de gemensamt?', ['toys/kite=(drake)', 'music/guitar=(gitarr)', 'vehicles/bicycle=(cykel)']),
    P('Elin spelar gitarr. Hugo spelar också gitarr. Vad har de gemensamt?', ['music/guitar=(gitarr)', 'toys/ball=(boll)', 'toys/blocks=(klossar)']),
    Y('Du får vara glad för att du är du.', true),
    Y('Den som är yngre än du kan inte vara din kompis.', false),
  ] },
  'K-331': { items: [
    P('Vem är glad?', [EMO.glad, EMO.ledsen, EMO.arg]),
    P('Vem är arg?', [EMO.arg, EMO.glad, EMO.trott]),
    P('Vem är rädd?', [EMO.radd, EMO.glad, EMO.trott]),
    P('Kim har tappat sitt gosedjur och gråter. Hur känner sig Kim?', [EMO.ledsen, EMO.glad, EMO.arg]),
    P('Ali får en present och skrattar. Hur känner sig Ali?', [EMO.glad, EMO.radd, EMO.arg]),
    P('Mia gäspar och vill gå och lägga sig. Hur känner sig Mia?', [EMO.trott, EMO.arg, EMO.glad]),
    Y('En kompis är ledsen. Du kan sätta dig bredvid och fråga vad som har hänt.', true),
    Y('En bra kompis skrattar åt den som är ledsen.', false),
    Y('Alla blir rädda ibland.', true),
    Y('Det är förbjudet att känna sig arg.', false),
  ], more: [
    P('Leo hör en hög smäll och gömmer sig. Hur känner sig Leo?', [EMO.radd, EMO.glad, EMO.trott]),
    P('Någon rev sönder Saras teckning. Hon stampar i golvet. Hur känner sig Sara?', [EMO.arg, EMO.glad, EMO.trott]),
    Y('Ofta syns det på ansiktet hur någon känner sig.', true),
    Y('Stora barn blir aldrig ledsna.', false),
    Y('När du är rädd är det bra att berätta det för en vuxen.', true),
  ] },
  'K-713': { items: [
    P('Två barn delar fyra kakor. Båda ska få lika många. Vilken bild visar det?', [share(2, 2), share(3, 1), share(4, 0)]),
    P('Två barn delar sex kakor. Båda ska få lika många. Vilken bild visar det?', [share(3, 3), share(5, 1), share(4, 2)]),
    Y('Två barn vill gunga på samma gunga. De kan turas om.', true, 'toys/swing'),
    Y('En bra kompis springer iväg när någon frågar: Får jag vara med?', false),
    Y('Det är snällt att låna ut kritorna till en kompis.', true, 'classroom/crayon'),
    Y('Det är rättvist att den som är störst får gunga mest.', false, 'toys/swing'),
    Y('Det är snällt att rycka spaden ur kompisens hand.', false, 'toys/shovel'),
    Y('Du vill leka med de andra. Då kan du fråga: Får jag vara med?', true),
    Y('Du har gungat länge och någon väntar. Nu är det den andras tur.', true),
    P('Det finns en gunga och många barn. Vad hjälper er att byta efter två minuter?', ['around the house/clock=(klocka)', 'clothing/shoe=(sko)', 'classroom/book=(bok)']),
  ], write: [{ id: 'spaden', prompt: 'Du och en kompis vill ha samma spade i sandlådan. Spela upp hur ni gör så att det blir bra för båda.' }, { id: 'vara-med', prompt: 'Du leker med tåget. En kompis står bredvid och ser ledsen ut. Spela upp vad du säger och gör.' }] },
  'K-712': { lv: [1, 2], items: [
    P('Vad får du inte springa med i handen?', ['classroom/scissors=(sax)', 'toys/teddy_bear=(nalle)', 'clothing/scarf=(halsduk)']),
    P('Regeln är: Vi lyssnar på varandra. Vad lyssnar du med?', ['body parts/ear=(öra)', 'body parts/foot=(fot)', 'body parts/hand=(hand)']),
    P('Regeln är: Vi springer bara ute. Vad ska vi inte göra inne?', ['activities/running=(springer)', 'activities/reading=(läser)', 'activities/painting=(målar)']),
    Y('Vi lyssnar när någon annan pratar.', true),
    Y('I matkön får man knuffas.', false),
    Y('Regler hjälper oss att ha det bra tillsammans.', true),
    Y('I kull behöver alla veta hur man blir fri.', true),
    Y('Leken blir bäst om var och en hittar på egna regler.', false),
    Y('Vi får bestämma en regel tillsammans.', true),
    Y('Vi ställer tillbaka sakerna när vi har lekt klart.', true),
  ], more: [
    P('Du vill säga något i samlingen. Vad räcker du upp?', ['body parts/hand=(hand)', 'body parts/nose=(näsa)', 'body parts/foot=(fot)']),
    P('Ni har byggt torn på mattan. Vad ska ni plocka undan?', ['toys/blocks=(klossar)', 'around the house/window=(fönster)', 'around the house/door=(dörr)']),
    P('Regeln är: Vi tvättar händerna före maten. Vart går du?', ['around the house/faucet=(kranen)', 'toys/ball=(bollen)', 'classroom/book=(boken)']),
    Y('I en kö väntar man på sin tur.', true),
    Y('Du får rycka en leksak ur handen på en kompis.', false),
    Y('Reglerna gäller de minsta barnen men inte de andra.', false),
    Y('Om du inte förstår en regel får du fråga.', true),
  ] },
  /* ------------------------------------------------ Rättigheter och familj */
  'K-751': { lv: 2, items: [
    P('Vilken bild visar en rättighet som alla barn har?', ['art:recht-bildung=(att gå i skolan)', 'At the Supermarket/candy=(godis)', 'classroom/tablet=(surfplatta)']),
    P('Alla barn har rätt att få vård när de är sjuka. Vilken bild visar det?', ['art:recht-gesundheit=(vård)', 'art:recht-spiel=(lek)', 'toys/car=(leksaksbil)']),
    P('Alla barn har rätt att leka. Vilken bild visar det?', ['art:recht-spiel=(lek)', 'art:recht-gesundheit=(vård)', 'classroom/tablet=(surfplatta)']),
    P('Vad är ingen rättighet, bara något man kan vilja ha?', ['classroom/tablet=(surfplatta)', 'art:recht-bildung=(att gå i skolan)', 'art:recht-gesundheit=(vård)']),
    Y('Man måste vara snäll för att ha rättigheter.', false),
    Y('Alla barn har rätt att känna sig trygga.', true),
    Y('Barn har rätt att säga vad de tycker.', true),
    Y('Att få godis varje dag är en rättighet.', false, 'At the Supermarket/candy'),
    Y('Barnkonventionen är lag i Sverige.', true),
    Y('Alla barn har rätt att få vila.', true, 'furniture/bed'),
  ], more: [
    P('Alla barn har rätt att gå i skolan. Vilken bild visar det?', ['art:recht-bildung=(att gå i skolan)', 'art:recht-spiel=(lek)', 'At the Supermarket/candy=(godis)']),
    P('Alla barn har rätt att få mat. Vilken bild visar mat?', ['At the Supermarket/bread=(bröd)', 'toys/ball=(boll)', 'classroom/tablet=(surfplatta)']),
    Y('Alla barn har samma rättigheter.', true),
    Y('En vuxen får slå ett barn.', false),
  ] },
  'K-726': { lv: [1, 2], items: [
    P('Varje prick är en röst. Vilken bok fick flest röster?', [votes('toys/rocket', 8, 'raketen'), votes('toys/dinosaur', 5, 'dinosaurien'), votes('pets/cat', 3, 'katten')]),
    P('Varje prick är en röst. Vilken lek fick flest röster?', [votes('toys/ball', 9, 'bollen'), votes('toys/kite', 4, 'draken'), votes('toys/blocks', 6, 'klossarna')]),
    P('Varje prick är en röst. Vilken frukt fick färre röster än de andra?', [votes('fruits/banana', 2, 'bananen'), votes('fruits/apple', 7, 'äpplet'), votes('fruits/pear', 5, 'päronet')]),
    P('Boken om dinosaurien fick flest röster. Vilken bok läser vi?', ['toys/dinosaur=(dinosaurien)', 'toys/rocket=(raketen)', 'pets/cat=(katten)']),
    Y('Varje barn har en röst.', true),
    Y('I en omröstning vinner den som ropar högst.', false),
    Y('Två lekar fick lika många röster. Då kan vi rösta en gång till.', true),
    Y('Din lek vann inte. Då får du förstöra leken för de andra.', false),
    Y('När två barn är osams är det bra att båda får berätta.', true),
    Y('Vi räknar rösterna för att se vad som vann.', true),
  ], more: [
    P('Varje prick är en röst. Vilken frukt fick flest röster?', [votes('fruits/pear', 7, 'päronet'), votes('fruits/apple', 3, 'äpplet'), votes('fruits/banana', 5, 'bananen')]),
    P('Varje prick är en röst. Vilken leksak fick färre röster än de andra?', [votes('toys/kite', 2, 'draken'), votes('toys/ball', 6, 'bollen'), votes('toys/blocks', 8, 'klossarna')]),
    Y('Den som är längst får rösta flera gånger.', false),
    Y('Innan vi röstar behöver alla veta vad man kan rösta på.', true),
  ] },
  'K-370': { items: [
    P('Vem är farmor?', [{ who: ['elder', 'f'], w: '(farmor)' }, { who: ['child', 'm'], w: '(lillebror)' }, { who: ['adult', 'm'], w: '(pappa)' }]),
    P('Vem är pappa?', [{ who: ['adult', 'm'], w: '(pappa)' }, { who: ['elder', 'f'], w: '(farmor)' }, { who: ['child', 'f'], w: '(storasyster)' }]),
    P('Vem är farfar?', [{ who: ['elder', 'm'], w: '(farfar)' }, { who: ['adult', 'f'], w: '(mamma)' }, { who: ['child', 'm'], w: '(bror)' }]),
    P('Storasyster är ett barn. Vem är det?', [{ who: ['child', 'f'], w: '(storasyster)' }, { who: ['elder', 'm'], w: '(farfar)' }, { who: ['adult', 'f'], w: '(mamma)' }]),
    P('Farmor, mamma och ett barn. Vem är äldst?', [{ who: ['elder', 'f'], w: '(farmor)' }, { who: ['adult', 'f'], w: '(mamma)' }, { who: ['child', 'f'], w: '(barnet)' }]),
    Y('Farfar är pappas pappa.', true),
    Y('Alla familjer är lika stora.', false),
    Y('En familj kan ha två mammor.', true),
    Y('Ett barn kan ha två hem.', true),
    Y('Lillebror är äldre än mamma.', false),
  ] },
  'K-716': { items: [
    P('Vilken telefon är från förr?', ['art:telefon-vev=(väggtelefon med vev)', 'sym:mobil=(mobiltelefon)']),
    P('Vad lyste man med innan det fanns lampor?', ['christmas/candle=(stearinljus)', 'camping/flashlight=(ficklampa)', 'around the house/lamp=(lampa)']),
    P('Vad tvättar man kläder i i dag?', ['around the house/washing_machine=(tvättmaskin)', 'around the house/refrigerator=(kylskåp)', 'around the house/toaster=(brödrost)']),
    P('Vilken cykel är från förr?', ['art:hochrad=(höghjuling)', 'art:e-bike=(elcykel)', 'vehicles/bicycle=(cykel)']),
    P('Vad fanns inte för hundra år sedan?', ['classroom/tablet=(surfplatta)', 'toys/ball=(boll)', 'christmas/candle=(stearinljus)']),
    Y('Förr tvättade man kläder för hand.', true),
    Y('Förr i tiden lekte barnen aldrig.', false),
    Y('Hoppa hage är en gammal lek som vi kan leka i dag.', true),
    Y('Förr ringde barnen varandra på mobilen.', false, 'sym:mobil'),
    Y('Gamla saker berättar hur människor levde förr.', true),
  ] },
  /* ------------------------------------------------ Vår hemort */
  'K-213': { items: [
    P('Vem släcker bränder?', ['occupations/firefighter=(brandman)', 'occupations/teacher=(lärare)', 'occupations/chef=(kock)']),
    P('Vem lagar maten i skolköket?', ['occupations/chef=(kock)', 'occupations/carpenter=(snickare)', 'occupations/nurse=(sjuksköterska)']),
    P('Vem odlar potatis och sköter kor?', ['occupations/farmer=(bonde)', 'occupations/doctor=(läkare)', 'occupations/teacher=(lärare)']),
    P('Vad använder snickaren?', ['tools/hammer=(hammare)', 'hospital/syringe=(spruta)', 'kitchen tools/whisk=(visp)'], 'occupations/carpenter'),
    P('Vad använder kocken?', ['kitchen tools/whisk=(visp)', 'tools/hammer=(hammare)', 'vehicles/tractor=(traktor)'], 'occupations/chef'),
    P('Vad använder läkaren när någon har feber?', ['hospital/thermometer=(termometer)', 'tools/ladder=(stege)', 'kitchen tools/whisk=(visp)'], 'occupations/doctor'),
    P('Vad kör bonden på åkern?', ['vehicles/tractor=(traktor)', 'vehicles/bus=(buss)', 'vehicles/ambulance=(ambulans)'], 'occupations/farmer'),
    Y('Läraren arbetar i skolan.', true, 'occupations/teacher'),
    Y('Brandmannen har en lång stege på brandbilen.', true, 'occupations/firefighter'),
    Y('Kocken använder en spruta när hen lagar mat.', false, 'occupations/chef'),
  ], more: [
    P('Vem tar hand om sjuka djur?', ['occupations/veterinarian=(veterinär)', 'occupations/chef=(kock)', 'occupations/carpenter=(snickare)']),
    P('Vem hjälper dig att lära dig läsa i skolan?', ['occupations/teacher=(lärare)', 'occupations/farmer=(bonde)', 'occupations/firefighter=(brandman)']),
    Y('Bonden släcker bränder i staden.', false, 'occupations/farmer'),
  ] },
  'K-210': { items: [
    P('Vad färdas på vattnet?', ['vehicles/canoe=(kanot)', 'vehicles/bus=(buss)', 'vehicles/helicopter=(helikopter)']),
    P('Vad färdas i luften?', ['vehicles/airplane=(flygplan)', 'vehicles/car=(bil)', 'vehicles/ship=(fartyg)']),
    P('Vad färdas på land?', ['vehicles/bus=(buss)', 'vehicles/sailboat=(segelbåt)', 'vehicles/airplane=(flygplan)']),
    P('Vad kan flyga?', ['vehicles/helicopter=(helikopter)', 'vehicles/train=(tåg)', 'vehicles/canoe=(kanot)']),
    P('Vad kör på räls?', ['vehicles/train=(tåg)', 'vehicles/sailboat=(segelbåt)', 'vehicles/airplane=(flygplan)']),
    P('I vilket får flest människor plats?', ['vehicles/bus=(buss)', 'vehicles/bicycle=(cykel)', 'vehicles/car=(bil)']),
    Y('Man kan gå till skolan.', true),
    Y('Kanoten kör på vägen.', false, 'vehicles/canoe'),
    Y('En båt kan ta människor över en sjö.', true, 'vehicles/boat'),
    Y('Bussen flyger från hållplats till hållplats.', false, 'vehicles/bus'),
  ] },
  'K-377': { items: [
    P('Du tittar rakt ner på muggen. Vilken bild ser du?', [V.muggT, V.muggS, V.hattT]),
    P('Du tittar rakt ner på hatten. Vilken bild ser du?', [V.hattT, V.hattS, V.bordT]),
    P('Du tittar rakt ner på bordet. Vilken bild ser du?', [V.bordT, V.bordS, V.muggT]),
    P('Du ligger på golvet och ser muggen från sidan. Vilken bild ser du?', [V.muggS, V.muggT, V.hattS]),
    P('Du sitter på golvet och ser bordet från sidan. Vilken bild ser du?', [V.bordS, V.bordT, V.muggS]),
    P('Du ser hatten från sidan. Vilken bild ser du?', [V.hattS, V.hattT, V.bordS]),
    Y('En karta visar hur det ser ut uppifrån.', true),
    Y('Kartan över klassrummet måste vara lika stor som klassrummet.', false),
    Y('En fågel som flyger ser husens tak.', true),
    Y('En karta hjälper dig att hitta en gömd sak.', true),
  ] },
  'K-212': { items: [
    P('Vad behöver alla människor för att leva?', ['At the Supermarket/water=(vatten)', TEVE, 'toys/balloon=(ballong)']),
    P('Vad behöver alla människor?', ['miscellaneous/house=(ett hus att bo i)', 'toys/doll=(docka)', 'toys/ball=(boll)']),
    P('Vad behöver alla människor för att leva?', ['At the Supermarket/bread=(bröd)', 'At the Supermarket/candy=(godis)', 'toys/car=(leksaksbil)']),
    P('Vad är bara något man vill ha?', ['At the Supermarket/candy=(godis)', 'At the Supermarket/water=(vatten)', 'At the Supermarket/bread=(bröd)']),
    P('Vad är bara något man vill ha?', [TEVE, 'clothing/shirt=(tröja)', 'miscellaneous/house=(hus)']),
    P('Det är kallt ute. Vad behöver du?', ['clothing/jacket=(jacka)', 'toys/balloon=(ballong)', 'toys/ball=(boll)']),
    Y('Skjortan har ett hål. Man kan laga den.', true, 'clothing/shirt'),
    Y('Man kan låna en bok i stället för att köpa den.', true, 'classroom/book'),
    Y('Alla måste ha en teve för att leva.', false, TEVE),
    Y('En leksak som är trasig ska man slänga direkt.', false),
  ] },
});
