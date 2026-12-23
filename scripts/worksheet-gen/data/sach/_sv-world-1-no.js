/**
 * _sv-world-1-no.js: the words of the Swedish årskurs 1 pages in NO, teknik and idrott och hälsa (batch sv-world-1). Written in
 * Swedish for Swedish seven-year-olds; every fact with its source in stage-p/sv/world-1/SOURCES.md. { q, a, w } = a question,
 * its one right answer, its wrong ones.
 */
'use strict';
const P = (pic) => ({ pic }), A = (art) => ({ art }), O = (own) => ({ own }), S = (osc) => ({ osc });
const it = (f, text) => ({ f, text });

module.exports = {
  TRAD: {
    namn: [{ id: 'gran', w: 'gran', best: 'granen', tree: P('tree/spruce'), kvist: A('fichtenzweig'), kotte: A('grankotte'), kv: 'korta barr, ett och ett', ko: 'en lång kotte' }, { id: 'tall', w: 'tall', best: 'tallen', tree: A('tall'), kvist: A('tallkvist'), kotte: O('tallkotte'), kv: 'långa barr, två och två', ko: 'en liten rund kotte' }, { id: 'en', w: 'en', best: 'enen', tree: A('en'), kvist: O('enkvist'), kotte: O('enbar'), kv: 'vassa barr och blå bär', ko: 'blå enbär' }],
    gran: ['Barren är korta och sitter ett och ett runt hela kvisten.', 'Kottarna är långa och hänger nedåt.', 'Många tar in det här trädet till jul.', 'Det är ett högt träd med grenar nästan ända ner till marken.'],
    tall: ['Barren är långa och sitter två och två.', 'Kottarna är små och runda.', 'Barken är orange högt upp på stammen.', 'Stammen är ofta kal långt upp.'],
    en: ['Barren sitter tre och tre.', 'Den har blå bär.', 'Den kan se ut som en låg buske.', 'Bären är gröna först och blå senare.'],
    fraga: [{ q: 'Barren är långa och sitter två och två.', a: 'tall', w: ['gran', 'en'] }, { q: 'Barren sitter tre och tre och bären är blå.', a: 'en', w: ['tall', 'gran'] }, { q: 'Trädet har långa kottar som hänger nedåt.', a: 'gran', w: ['en', 'tall'] }, { q: 'Barren är korta och sitter ett och ett runt hela kvisten.', a: 'gran', w: ['tall', 'en'] }, { q: 'Barken är orange högt upp på stammen.', a: 'tall', w: ['en', 'gran'] }],
  },
  FAGEL: {
    flyttar: [it(P('birds 2/swallow'), 'ladusvala'), it(O('tofsvipa'), 'tofsvipa'), it(A('kranich'), 'trana'), it(O('sadesarla'), 'sädesärla'), it(O('tornseglare'), 'tornseglare'), it(A('kuckuck'), 'gök')],
    stannar: [it(O('talgoxe'), 'talgoxe'), it(A('meise'), 'blåmes'), it(O('domherre'), 'domherre'), it(P('birds 2/magpie'), 'skata'), it(P('birds 2/sparrow'), 'gråsparv'), it(O('notvacka'), 'nötväcka')],
    ja: ['Många flyttfåglar äter insekter.', 'På vintern finns det få insekter här.', 'Tranor flyger ofta tillsammans i en flock.', 'Flyttfåglarna kommer tillbaka på våren.'],
    nej: ['Svalor brukar sova på sjöns botten på vintern.', 'Talgoxen flyttar till Afrika på hösten.', 'Skatan sover hela vintern.', 'Flyttfåglarna kommer tillbaka mitt i vintern.'],
  },
  LADA: {
    ja: ['Det behövs ljus för att vi ska kunna se.', 'I en helt mörk låda ser man ingenting.', 'Leksaken finns kvar i lådan fast vi inte ser den.', 'Ljuset från ficklampan lyser på leksaken.'],
    nej: ['Ljuset kommer ut ur våra ögon.', 'Leksaken lyser själv.', 'Man ser bra i en helt mörk låda om man väntar.', 'Katter kan se utan något ljus alls.'],
    steg: ['Lägg leksaken i lådan och stäng locket och luckan.', 'Titta genom hålet.', 'Öppna luckan och lys med ficklampan.', 'Titta genom hålet igen. Vad ser du nu?'],
  },
  HIMMEL: {
    dag: [it(O('dagsol'), 'solen'), it(O('blahimmel'), 'blå himmel'), it(O('regnbage'), 'en regnbåge')],
    natt: [it(O('stjarnorna'), 'stjärnorna'), it(O('karlavagnen'), 'Karlavagnen'), it(O('norrsken'), 'norrsken'), it(O('stjarnfall'), 'ett stjärnfall')],
    ja: ['Månen kan synas på dagen också.', 'Solen är en stjärna.', 'Solen är mycket större än jorden.', 'Stjärnorna finns kvar på dagen.'],
    nej: ['Solen kan slockna när det regnar.', 'Månen är större än solen.', 'Månen är en stjärna.', 'Solen är lika stor som månen.', 'Molnen är högre upp än månen.'],
  },
  DAGEN: {
    /* name, latitude, longitude: the hours are worked out from them (checked against the almanac's 21 December in the gate) */
    ORT: [['Stockholm', 59.33], ['Malmö', 55.61], ['Umeå', 63.83], ['Göteborg', 57.71], ['Sundsvall', 62.39]],
    MAN: [['september', 'sep', 264], ['oktober', 'okt', 294], ['november', 'nov', 325], ['december', 'dec', 355], ['januari', 'jan', 21], ['februari', 'feb', 52]],
  },
  MANE: { former: [{ f: O('mane4'), text: 'fullmåne', d: 'Hela månen lyser.' }, { f: O('mane2'), text: 'halvmåne', d: 'Halva månen lyser.' }, { f: O('mane1'), text: 'månskära', d: 'Bara en smal kant lyser.' }, { f: O('mane0'), text: 'nymåne', d: 'Månen syns inte.' }],
    ja: ['Månen får sitt ljus från solen.', 'Månen snurrar runt jorden.', 'Från en fullmåne till nästa är det ungefär fyra veckor.', 'Vid nymåne kan vi inte se månen.'], nej: ['Månen lyser själv, precis som solen.', 'Månen ser likadan ut varje kväll.', 'Månen går sönder när den blir smal.', 'Det finns en ny måne varje månad.'] },
  BORD: {
    fagel: [{ f: O('talgoxe'), text: 'talgoxe', d: 'Jag har gul mage och ett svart streck mitt på den.' }, { f: A('meise'), text: 'blåmes', d: 'Jag är liten och har en blå mössa.' }, { f: O('domherre'), text: 'domherre', d: 'Hanen har röd mage och svart mössa.' }, { f: A('amsel'), text: 'koltrast', d: 'Hanen är svart och har gul näbb.' }, { f: P('birds 2/sparrow'), text: 'gråsparv', d: 'Jag är brun och grå och bor gärna nära hus.' }, { f: O('notvacka'), text: 'nötväcka', d: 'Jag kan klättra nedåt med huvudet först.' }],
    bra: [it(A('sonnenblumenkerne'), 'solrosfrön'), it(O('havre'), 'havre'), it(O('talgboll'), 'talgboll'), it(P('fruits/apple'), 'äpple')],
    inte: [it(O('saltnotter'), 'salta nötter'), it(O('mogligt'), 'mögligt bröd'), it(O('chips'), 'chips')],
  },
  FLOTTE: {
    material: [it(O('pinnar'), 'pinnar'), it(O('korkar'), 'korkar'), it(O('tomkartong'), 'mjölkpaket'), it(O('snore'), 'snöre'), it(O('tejp'), 'tejp'), it(O('kasse'), 'plastpåse')],
    fraga: [{ q: 'Vad håller ihop pinnarna?', a: 'snöret', w: ['vattnet'] }, { q: 'Vilken sak flyter?', a: 'en kork', w: ['en sten'] }, { q: 'Vilken flotte välter lättast?', a: 'en smal flotte', w: ['en bred flotte'] }, { q: 'Vad händer om lasten blir för tung?', a: 'Flotten sjunker.', w: ['Flotten flyter högre upp.'] }, { q: 'Varför ska mjölkpaketet vara stängt?', a: 'Då kommer det inte in vatten.', w: ['Då blir det tyngre.'] }, { q: 'Hur ligger mynten bäst?', a: 'utspridda över hela flotten', w: ['alla i samma hörn'] }],
  },
  HUNDKATT: {
    glad: [it(A('hund-freut-sich'), 'Hunden viftar stort på svansen och har munnen lite öppen.'), it(A('katze-schnurrt'), 'Katten sitter lugnt och spinner.')],
    radd: [it(A('hund-hat-angst'), 'Hunden kryper ihop med svansen mellan benen.'), it(A('katze-hat-angst'), 'Katten kryper ihop och lägger öronen bakåt.')],
    arg: [it(A('hund-knurrt'), 'Hunden visar tänderna och morrar.'), it(O('kattrygg'), 'Katten skjuter rygg och fräser.')],
    bra: ['Man frågar ägaren först.', 'Man låter hunden komma och nosa.', 'Man låter katten vara när den sover.', 'Man går lugnt därifrån när hunden morrar.', 'En hund som du inte känner kommer fram. Du står stilla och är lugn.'],
    inte: ['Man springer fram till en hund man inte känner.', 'Man drar katten i svansen.', 'Man kramar en hund som morrar.', 'Man tar maten från hunden när den äter.', 'Man jagar katten när den går undan.'],
  },
  HUSDJUR: {
    djur: { kanin: { f: P('pets/rabbit'), best: 'kaninen', bra: [it(O('ho'), 'hö'), it(P('pets/rabbit'), 'en kompis'), it(O('bur'), 'en ren bur')] }, marsvin: { f: P('pets/guinea_pig'), best: 'marsvinet', bra: [it(O('ho'), 'hö'), it(P('pets/guinea_pig'), 'en kompis'), it(O('bur'), 'en ren bur')] }, katt: { f: P('pets/cat'), best: 'katten', bra: [it(O('kattlada'), 'en ren kattlåda'), it(O('klosbrada'), 'en klöspelare'), it(O('torrfoder'), 'kattmat')] } },
    vatten: it(O('vattenskal'), 'vatten'),
    fel: [it(P('easter/chocolate'), 'choklad'), it(O('chips'), 'chips'), it(P('At the Supermarket/candy'), 'godis'), it(P('desserts and sweets/ice_cream'), 'glass')],
    dag: ['ge djuret mat', 'byta vatten', 'se efter att djuret mår bra', 'umgås med djuret'], dagX: { kanin: 'ge nytt hö', marsvin: 'ge nytt hö', katt: 'ta bort bajset ur kattlådan' },
    ibland: ['gå till veterinären', 'klippa klorna', 'köpa en ny påse mat', 'köpa en ny borste'], iblandX: { kanin: 'städa hela buren', marsvin: 'städa hela buren', katt: 'tvätta kattlådan med vatten' },
    ja: ['Marsvin vill bo tillsammans med andra marsvin.', 'En vuxen har alltid ansvar för djuret.', 'Ett husdjur behöver mat varje dag.', 'Kaniner trivs bäst med en annan kanin.'], nej: ['En katt kan klara sig själv när familjen reser bort.', 'Kaniner mår bra av att äta choklad.', 'Efter en vecka sköter djuret sig självt.'],
    nejX: { kanin: 'Man behöver inte städa buren.', marsvin: 'Man behöver inte städa buren.', katt: 'Man behöver inte göra rent kattlådan.' },
  },
  FRANDJUR: {
    par: [{ l: it(P('farm animals/cow'), 'ko'), r: it(P('breakfast/milk'), 'mjölk') }, { l: it(P('farm animals/hen'), 'höna'), r: it(P('At the Supermarket/egg'), 'ägg') }, { l: it(P('farm animals/sheep'), 'får'), r: it(O('ullkorg'), 'ull') }, { l: it(A('honungsbi'), 'bi'), r: it(O('honungsburk'), 'honung') }, { l: it(P('zoo animals/reindeer'), 'ren'), r: it(null, 'kött och skinn') }],
    fraga: [{ q: 'Vad gör man av mjölk?', a: 'ost', w: ['sylt'], f: P('breakfast/milk') }, { q: 'Vad gör man av ull?', a: 'garn', w: ['papper'], f: O('ullkorg') }, { q: 'Vad samlar biet för att göra honung?', a: 'nektar från blommor', w: ['socker från affären'], f: A('honungsbi') }, { q: 'Vad gör man smör av?', a: 'grädde från mjölk', w: ['vete från åkern'], f: P('breakfast/butter') }, { q: 'Vad händer när man har klippt fåret?', a: 'Ullen växer ut igen.', w: ['Ullen är slut.'], f: O('farklipp') }],
    kedja: [{ id: 'ull', h: 'Från får till tröja', s: [it(P('farm animals/sheep'), 'Fåret har ull.'), it(O('farklipp'), 'Man klipper ullen.'), it(A('wollfaden'), 'Ullen blir garn.'), it(O('rodtroja'), 'Garnet blir en tröja.')] }, { id: 'agg', h: 'Från höna till pannkaka', s: [it(P('farm animals/hen'), 'Hönan värper.'), it(P('At the Supermarket/egg'), 'Vi får ägg.'), it(O('smet'), 'Man vispar smeten.'), it(O('pannkakspanna'), 'Man steker i pannan.')] }],
  },
  UNGAR: {
    par: [{ l: it(O('algko'), 'Älgkon'), r: it(null, 'ger mjölk och har kalven hos sig i ett år.') }, { l: it(A('zwaan-jongen'), 'Svanen'), r: it(null, 'tar hand om ungarna tillsammans med pappan.') }, { l: it(O('vargspindel'), 'Vargspindeln'), r: it(null, 'bär ungarna på ryggen.') }, { l: it(O('padda'), 'Paddan'), r: it(null, 'lägger ägg i vattnet och går sin väg.') }, { l: it(P('farm animals/hen'), 'Hönan'), r: it(null, 'ligger på äggen i tre veckor.') }, { l: it(A('kuckuck'), 'Göken'), r: it(null, 'lägger ett ägg i en annan fågels bo.') }],
    tar: [it(O('algko'), 'älgko'), it(A('zwaan-jongen'), 'svan'), it(O('vargspindel'), 'vargspindel'), it(P('farm animals/hen'), 'höna'), it(A('talgoxe-holk'), 'talgoxe'), it(P('pets/cat'), 'katt')],
    inte: [it(O('padda'), 'padda'), it(A('buttsnutefrosk'), 'vanlig groda'), it(A('kuckuck'), 'gök'), it(O('nasselfjaril'), 'fjäril')],
    fraga: [{ q: 'Vem har åtta ben och bär ungarna på ryggen?', a: 'vargspindeln', w: ['svanen', 'paddan'] }, { q: 'Vem lägger äggen och går sin väg?', a: 'paddan', w: ['hönan', 'svanen'] }, { q: 'Vems ungar dricker mjölk?', a: 'älgkons', w: ['hönans', 'paddans'] }, { q: 'Vems ungar växer upp hos andra fåglar?', a: 'gökens', w: ['svanens', 'hönans'] }],
  },
  SA: {
    steg: [it(O('sa1'), 'Gör ett hål.'), it(O('sa2'), 'Lägg i frön.'), it(O('sa3'), 'Täck med jord.'), it(O('sa4'), 'Vattna.'), it(O('sa5'), 'Skörda.')],
    redskap: [{ l: it(P('around the house/watering_can'), 'vattenkanna'), r: it(null, 'Den ger växterna vatten.') }, { l: it(P('around the house/rake'), 'kratta'), r: it(null, 'Den gör jorden jämn.') }, { l: it(O('spadelang'), 'spade'), r: it(null, 'Den gräver djupt i jorden.') }, { l: it(O('planteringsspade'), 'planteringsspade'), r: it(null, 'Den gör små hål i en kruka.') }],
    fraga: [{ q: 'Vilket frö är krokigt?', a: 'ringblommans', w: ['rädisans'] }, { q: 'Vilken del av rädisan äter vi oftast?', a: 'den röda knölen', w: ['blomman'] }, { q: 'Vad händer om jorden blir helt torr?', a: 'Växterna vissnar.', w: ['Växterna växer fortare.'] }, { q: 'När kan man så ute?', a: 'när snön är borta', w: ['när det är snö på jorden'] }, { q: 'Vad behöver fröet för att gro?', a: 'vatten och värme', w: ['torr jord och kyla'] }, { q: 'Var ska krukan stå när växten är liten?', a: 'där det är ljust', w: ['i ett mörkt skåp'] }],
  },
  FASTING: {
    steg: [{ f: O('byxstrumpa'), text: 'Stoppa byxorna i strumporna.' }, { f: P('camping/forest'), text: 'Lek i skogen.' }, { f: O('fasting'), text: 'Leta efter fästingar på kroppen med en vuxen.' }, { f: O('pincett'), text: 'Hittar ni en? En vuxen tar bort den.' }],
    plats: { armhala: 'i armhålan', knaveck: 'i knävecket', harfaste: 'vid hårfästet' },
    fraga: [{ q: 'Du hittar en fästing på magen. Vad gör du?', a: 'Jag säger till en vuxen.', w: ['Jag låter den sitta kvar.', 'Jag klämmer på den.'] }, { q: 'Vem tar bort fästingen?', a: 'en vuxen', w: ['en kompis', 'hunden'] }, { q: 'Var sitter fästingar ofta och väntar?', a: 'i högt gräs', w: ['på asfalten', 'i badkaret'] }, { q: 'Huden får en röd ring några veckor senare. Vad gör man?', a: 'En vuxen ringer till vården.', w: ['Man sätter på plåster.', 'Man väntar till våren.'] }, { q: 'När letar ni efter fästingar på kroppen?', a: 'samma kväll', w: ['nästa vecka', 'bara på vintern'] }, { q: 'Hur går du i högt gräs?', a: 'i långa byxor och strumpor', w: ['barfota i shorts', 'i shorts och sandaler'] }],
  },
  RUTA: { tid: [['Hösten', 'höst'], ['Vintern', 'vinter'], ['Våren', 'vår'], ['Sommaren', 'sommar'], ['En dag till', 'extra']],
    finns: [it(A('bjorklov'), 'löv'), it(P('spring/grass'), 'gräs'), it(P('winter/snowflake'), 'snö'), it(O('knoppkvist'), 'knoppar'), it(P('spring/flower'), 'blommor'), it(P('spring/snail'), 'småkryp'), it(A('traces-lievre'), 'spår av djur'), it(A('karljohan'), 'svampar')] },
  PANT: {
    steg: [it(O('tomburk'), 'Töm burken.'), it(A('pantautomat'), 'Panta den i automaten.'), it(O('lastbil'), 'Lastbilen hämtar burkarna.'), it(O('smaltugn'), 'Metallen smälts.'), it(O('nyburk'), 'Det blir nya burkar.')],
    pant: [it(O('laskburk'), 'läskburk'), it(O('petliten'), 'liten plastflaska'), it(O('petstor'), 'stor plastflaska')], ej: [it(O('mjolk'), 'mjölkpaket'), it(O('glasburk'), 'glasburk'), it(O('konserv'), 'konservburk'), it(O('tub'), 'tub')],
    paser: { 2: [['b', 'b', 's'], ['l', 's', 's'], ['b', 'l', 'l'], ['s', 's', 's'], ['b', 's', 'l', 'b']], 3: [['b', 'b', 'l', 's', 's', 'b'], ['s', 's', 's', 'b', 'l', 's'], ['b', 'b', 'b', 'l', 'l', 's'], ['s', 's', 'b', 's', 's', 's'], ['l', 'l', 'b', 'b', 'b', 'b']] },
  },
  OPPNA: {
    par: [{ l: it(O('dorr'), 'dörr'), r: it(O('gangjarn'), 'gångjärn') }, { l: it(O('jackzip'), 'jacka'), r: it(O('kuggar'), 'dragkedja') }, { l: it(O('kardsko'), 'sko'), r: it(O('krokar'), 'kardborre') }, { l: it(O('skruvflaska'), 'flaska'), r: it(O('ganga'), 'skruvkork') }, { l: it(O('byra'), 'låda'), r: it(O('spar'), 'spår') }, { l: it(O('ryggsack'), 'ryggsäck'), r: it(O('spanne'), 'spänne som klickar') }],
    fraga: [{ q: 'Hur öppnar du flaskan?', a: 'Jag vrider.', w: ['Jag drar uppåt.', 'Jag viker.'] }, { q: 'Hur öppnar du lådan?', a: 'Jag drar ut den.', w: ['Jag vrider.', 'Jag lyfter.'] }, { q: 'Vilken del låter dörren svänga?', a: 'gångjärnen', w: ['mattan', 'fönstret'] }, { q: 'Vad hör du när kardborren öppnas?', a: 'ett ratsch', w: ['ett klick', 'ett pip'] }],
  },
  GARD: {
    fam: [{ f: P('farm animals/calf'), hona: 'ko', hane: 'tjur', unge: 'kalv', mor: P('farm animals/cow'), far: P('farm animals/bull') }, { f: P('farm animals/chick'), hona: 'höna', hane: 'tupp', unge: 'kyckling', mor: P('farm animals/hen'), far: P('farm animals/rooster') }, { f: P('farm animals/lamb'), hona: 'tacka', hane: 'bagge', unge: 'lamm', mor: P('farm animals/sheep') }, { f: O('kulting'), hona: 'sugga', hane: 'galt', unge: 'kulting', mor: O('sugga') }, { f: O('fol'), hona: 'sto', hane: 'hingst', unge: 'föl', mor: O('sto') }],
    gata: [{ q: 'Min mamma är en tacka. Vem är jag?', a: 'ett lamm', w: ['ett föl', 'en kalv'] }, { q: 'Jag gal tidigt på morgonen. Vem är jag?', a: 'en tupp', w: ['en höna', 'en galt'] }, { q: 'Min mamma är ett sto. Vem är jag?', a: 'ett föl', w: ['en kulting', 'ett lamm'] }, { q: 'Jag är pappa till kalven. Vem är jag?', a: 'en tjur', w: ['en bagge', 'en hingst'] }, { q: 'Jag värper ägg. Vem är jag?', a: 'en höna', w: ['en tupp', 'en ko'] }, { q: 'Min mamma är en sugga. Vem är jag?', a: 'en kulting', w: ['en kyckling', 'en kalv'] }],
  },
  BANA: { ror: [it(S('springa'), 'springa'), it(S('hoppa'), 'hoppa'), it(S('krypa'), 'krypa'), it(S('rulla'), 'rulla'), it(S('klattra'), 'klättra'), it(S('balansera'), 'balansera'), it(S('kasta'), 'kasta'), it(S('fanga'), 'fånga')], fel: { springa: ['krypa', 'rulla'], hoppa: ['springa', 'krypa'], krypa: ['klättra', 'springa'], rulla: ['hoppa', 'balansera'], klättra: ['rulla', 'kasta'], balansera: ['krypa', 'fånga'], kasta: ['rulla', 'klättra'], fånga: ['hoppa', 'klättra'] },
    saker: [it(O('matta'), 'matta'), it(O('bank'), 'bänk'), it(O('rockring'), 'rockring'), it(O('bollen'), 'boll')] },
  TAKT: { slag: { K: it(O('klapp'), 'klapp'), S: it(O('stamp'), 'stamp'), O: it(O('snurr'), 'snurr'), P: it(O('paus'), 'paus') },
    /* one bar of four beats that is danced again and again */
    lv: { 1: ['KKSK', 'SSKS', 'KSSK', 'SKKS', 'KKKS', 'SSSK'], 2: ['KKSP', 'SSKP', 'KSKO', 'SKSO', 'KKOP', 'SSOP', 'KOSK', 'SOKS'], 3: ['KPKS', 'SPSK', 'KSOP', 'SKOP', 'KPSO', 'SPKO'] } },
  GYMPA: { fel: { sko: 'Knyt skorna.', matta: 'Lägg mattorna tätt ihop.', kvar: 'Vänta tills mattan är tom.', boll: 'Lägg bollen i korgen.', troja: 'Häng undan tröjan.' },
    fraga: [{ q: 'Läraren ropar stopp. Vad gör du?', a: 'Jag stannar direkt.', w: ['Jag gör ett hopp till.'] }, { q: 'Någon ligger på mattan. Vad gör du?', a: 'Jag väntar på min tur.', w: ['Jag hoppar bredvid.'] }, { q: 'En kompis slår i knät. Vad gör du?', a: 'Jag hämtar läraren.', w: ['Jag leker vidare.'] }, { q: 'Vad gör du med halsbandet på gympan?', a: 'Jag tar av det.', w: ['Jag låter det vara på.'] }, { q: 'Läraren samlar alla. Vad gör du?', a: 'Jag kommer på en gång.', w: ['Jag springer ett varv till.'] }, { q: 'Hur springer du i salen?', a: 'Jag tittar framåt.', w: ['Jag tittar bakåt.'] }] },
  PACKA: {
    vader: { sol: { f: P('weather/sunny'), t: 'sol och 18 grader', k: 'sol 18°' }, regn: { f: P('weather/rainy'), t: 'regn och 9 grader', k: 'regn 9°' }, sno: { f: S('snon'), t: 'snö och minus 4 grader', k: 'snö −4°' } },
    klader: { sol: [it(O('shortstroja'), 't-shirt och shorts'), it(O('keps'), 'keps'), it(O('gympaskor'), 'gympaskor')], regn: [it(O('regnstall'), 'regnkläder'), it(O('stovlar'), 'gummistövlar'), it(O('sydvast'), 'sydväst')], sno: [it(O('overall'), 'vinteroverall'), it(O('mossvant'), 'mössa och vantar'), it(O('vinterskor'), 'vinterskor')] },
    lager: [it(O('underdel'), 'underställ'), it(O('stickad'), 'varm tröja'), it(O('overall'), 'vinteroverall')],
    med: [it(O('skruvflaska'), 'vattenflaska'), it(O('matlada'), 'matsäck'), it(O('sittdyna'), 'sittunderlag'), it(O('strumpor'), 'extra strumpor'), it(O('skrappase'), 'skräppåse')], hemma: [it(O('kudde'), 'kudde'), it(P('classroom/tablet'), 'surfplatta'), it(P('around the house/lamp'), 'lampa')],
  },
  ISEN: {
    plats: { vass: 'vid vassen', brygga: 'vid bryggan', back: 'där bäcken rinner ut' },
    bra: ['Alma åker skridskor med sin mamma. Mamma har kollat isen.', 'Nils stannar på land och väntar på en vuxen.', 'Samira går på isen med sin pappa. Pappa har kollat isen.', 'Leo står på land och ser ett hål i isen. Han berättar det för en vuxen.', 'Någon har gått genom isen. Alva ropar på hjälp från stranden.'],
    inte: ['Hugo går ut på isen själv.', 'Moa hoppar på isen vid bryggan.', 'Adam går ut själv på isen och hämtar en boll.', 'Vera går på isen bredvid vassen.', 'Omar tror att isen håller för att det är snö på den.'],
    fraga: [{ q: 'Vad kan snön på isen göra?', a: 'dölja ett hål', w: ['göra isen starkare'] }, { q: 'Någon har gått genom isen. Vad gör du?', a: 'Jag ropar på hjälp och ringer 112.', w: ['Jag går ut på isen.'] }, { q: 'Vem bestämmer om isen är säker?', a: 'en vuxen som har kollat den', w: ['den som är modigast'] }, { q: 'När får barn gå ut på isen?', a: 'när en vuxen är med och har kollat isen', w: ['när vi är två barn och isen ser tjock ut'] }],
  },
  SORTERA: { namn: { form: 'formen', farg: 'färgen', storlek: 'storleken' } },
};
