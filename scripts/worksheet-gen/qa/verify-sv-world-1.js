#!/usr/bin/env node
/**
 * verify-sv-world-1.js: the gate of batch sv-world-1 (Swedish årskurs 1 in NO, teknik, SO and idrott, Daily Teaching System,
 * 2026-12-22): the 32 native pages of types/_shared/native/sv.world-1.js and the new types G1-011 to G1-029.
 *
 *   node qa/verify-sv-world-1.js [--seeds=400] [--sweep=5] [--no-render] [--no-poison] [--only=G1-951,...]
 *
 *   1  registry  every type loads and prints Swedish; the new ones refuse other languages; title at most 70 characters and used once
 *                in the Swedish strings; three different level instructions; skill sentence 120-170 characters
 *   2  pages     SEEDS seeds a level, read from the finished page and its page "Till läraren": every answer is judged by the facts
 *                written in THIS file (never by the bank); order numbers follow SEQ; the letters stand where the thing is in the
 *                picture (PLACE); hours of daylight are worked out again; money, rhythm, shapes and the classroom map are read from
 *                the page; the key names the marked answers; the text is whole; copies 1 to 5 differ, copy 1 and 2 of a pair have
 *                other answer places
 *   3  tells     over the seeds every place holds the right answer in its share; "stämmer" and "stämmer inte" are even
 *   4  render    SWEEP copies of every level through the type's own print check (behind the render slot)
 *   5  poison    each check must fail on a page made wrong for it, and be quiet on the same page untouched
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const cheerio = require('cheerio'), { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { NATIVE, NEW } = require(path.join(WG, 'types/_shared/native/_sv-world-1-pages.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 5)), ONLY = opt('only', '').split(',').filter(Boolean);
const REG = { ...NATIVE, ...NEW }, IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x));
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'sv' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });

/* ---------------------------------------------------------------- the facts, written here a second time and read one by one
 * kind|what is asked -> the answer~wrong answers that may stand beside it */
const FACTS = {
  trad: {
    "match|vassa barr och blå bär": "en",
    "match|korta barr, ett och ett": "gran",
    "match|långa barr, två och två": "tall",
    "match|en lång kotte": "gran",
    "match|blå enbär": "en",
    "match|en liten rund kotte": "tall",
    "ask|Barren är korta och sitter ett och ett runt hela kvisten.": "gran~tall/en",
    "ask|Barren sitter tre och tre och bären är blå.": "en~tall/gran",
    "ask|Barken är orange högt upp på stammen.": "tall~en/gran",
    "ask|Trädet har långa kottar som hänger nedåt.": "gran~en/tall",
    "ask|Barren är långa och sitter två och två.": "tall~gran/en",
    "sort|Barren är långa och sitter två och två.": "tall",
    "sort|Den har blå bär.": "en",
    "sort|Barren sitter tre och tre.": "en",
    "sort|Många tar in det här trädet till jul.": "gran",
    "sort|Barken är orange högt upp på stammen.": "tall",
    "sort|Barren är korta och sitter ett och ett runt hela kvisten.": "gran",
    "sort|Kottarna är små och runda.": "tall",
    "sort|Bären är gröna först och blå senare.": "en",
    "sort|Stammen är ofta kal långt upp.": "tall",
    "sort|Det är ett högt träd med grenar nästan ända ner till marken.": "gran",
    "sort|Kottarna är långa och hänger nedåt.": "gran",
    "sort|Den kan se ut som en låg buske.": "en",
  },
  faglar: {
    "sort|nötväcka": "stannar",
    "sort|gök": "flyttar",
    "sort|tornseglare": "flyttar",
    "sort|skata": "stannar",
    "sort|sädesärla": "flyttar",
    "sort|domherre": "stannar",
    "sort|gråsparv": "stannar",
    "sort|tofsvipa": "flyttar",
    "sort|trana": "flyttar",
    "sort|talgoxe": "stannar",
    "sort|blåmes": "stannar",
    "sort|ladusvala": "flyttar",
    "tf|Talgoxen flyttar till Afrika på hösten.": "stämmer inte~stämmer",
    "tf|Tranor flyger ofta tillsammans i en flock.": "stämmer~stämmer inte",
    "tf|På vintern finns det få insekter här.": "stämmer~stämmer inte",
    "tf|Skatan sover hela vintern.": "stämmer inte~stämmer",
    "tf|Flyttfåglarna kommer tillbaka på våren.": "stämmer~stämmer inte",
    "tf|Flyttfåglarna kommer tillbaka mitt i vintern.": "stämmer inte~stämmer",
    "tf|Svalor brukar sova på sjöns botten på vintern.": "stämmer inte~stämmer",
    "tf|Många flyttfåglar äter insekter.": "stämmer~stämmer inte",
  },
  titthal: {
    "ask|Luckan är stängd. Ser barnet leksaken?": "nej~ja",
    "ask|Luckan är öppen och lampan lyser. Ser barnet leksaken?": "ja~nej",
    "tf|Ljuset från ficklampan lyser på leksaken.": "stämmer~stämmer inte",
    "tf|Leksaken lyser själv.": "stämmer inte~stämmer",
    "tf|Katter kan se utan något ljus alls.": "stämmer inte~stämmer",
    "tf|I en helt mörk låda ser man ingenting.": "stämmer~stämmer inte",
    "tf|Leksaken finns kvar i lådan fast vi inte ser den.": "stämmer~stämmer inte",
    "tf|Man ser bra i en helt mörk låda om man väntar.": "stämmer inte~stämmer",
    "tf|Det behövs ljus för att vi ska kunna se.": "stämmer~stämmer inte",
    "tf|Ljuset kommer ut ur våra ögon.": "stämmer inte~stämmer",
  },
  himmel: {
    "sort|norrsken": "på natten",
    "sort|solen": "på dagen",
    "sort|en regnbåge": "på dagen",
    "sort|ett stjärnfall": "på natten",
    "sort|stjärnorna": "på natten",
    "sort|Karlavagnen": "på natten",
    "sort|blå himmel": "på dagen",
    "tf|Månen kan synas på dagen också.": "stämmer~stämmer inte",
    "tf|Solen är mycket större än jorden.": "stämmer~stämmer inte",
    "tf|Månen är större än solen.": "stämmer inte~stämmer",
    "tf|Månen är en stjärna.": "stämmer inte~stämmer",
    "tf|Solen är en stjärna.": "stämmer~stämmer inte",
    "tf|Solen kan slockna när det regnar.": "stämmer inte~stämmer",
    "tf|Stjärnorna finns kvar på dagen.": "stämmer~stämmer inte",
    "tf|Molnen är högre upp än månen.": "stämmer inte~stämmer",
    "tf|Solen är lika stor som månen.": "stämmer inte~stämmer",
  },
  mane: {
    "match|#mane2": "halvmåne",
    "match|#mane4": "fullmåne",
    "match|#mane1": "månskära",
    "match|nymåne": "Månen syns inte.",
    "match|halvmåne": "Halva månen lyser.",
    "match|fullmåne": "Hela månen lyser.",
    "match|månskära": "Bara en smal kant lyser.",
  },
  fagelbord: {
    "match|Jag är brun och grå och bor gärna nära hus.": "gråsparv",
    "match|Jag kan klättra nedåt med huvudet först.": "nötväcka",
    "match|Jag har gul mage och ett svart streck mitt på den.": "talgoxe",
    "match|Hanen är svart och har gul näbb.": "koltrast",
    "match|Hanen har röd mage och svart mössa.": "domherre",
    "match|Jag är liten och har en blå mössa.": "blåmes",
    "pick|havre": "ja",
    "pick|äpple": "ja",
    "pick|mögligt bröd": "nej",
    "pick|chips": "nej",
    "pick|solrosfrön": "ja",
    "pick|talgboll": "ja",
    "pick|salta nötter": "nej",
  },
  flotte: {
    "ask|Vilken sak flyter?": "en kork~en sten",
    "ask|Hur ligger mynten bäst?": "utspridda över hela flotten~alla i samma hörn",
    "ask|Vilken flotte välter lättast?": "en smal flotte~en bred flotte",
    "ask|Varför ska mjölkpaketet vara stängt?": "Då kommer det inte in vatten.~Då blir det tyngre.",
    "ask|Vad händer om lasten blir för tung?": "Flotten sjunker.~Flotten flyter högre upp.",
    "ask|Vad håller ihop pinnarna?": "snöret~vattnet",
  },
  hundkatt: {
    "sort|Katten skjuter rygg och fräser.": "vill vara i fred¤rädd eller arg",
    "sort|Hunden viftar stort på svansen och har munnen lite öppen.": "vill leka¤glad och lugn",
    "sort|Hunden visar tänderna och morrar.": "vill vara i fred¤rädd eller arg",
    "sort|Hunden kryper ihop med svansen mellan benen.": "vill vara i fred¤rädd eller arg",
    "sort|Katten kryper ihop och lägger öronen bakåt.": "vill vara i fred¤rädd eller arg",
    "tf|Man jagar katten när den går undan.": "inte bra~bra",
    "tf|Man drar katten i svansen.": "inte bra~bra",
    "tf|Man går lugnt därifrån när hunden morrar.": "bra~inte bra",
    "tf|Man kramar en hund som morrar.": "inte bra~bra",
    "tf|Man låter hunden komma och nosa.": "bra~inte bra",
    "tf|Man springer fram till en hund man inte känner.": "inte bra~bra",
    "tf|Man frågar ägaren först.": "bra~inte bra",
    "tf|Man låter katten vara när den sover.": "bra~inte bra",
    "tf|En hund som du inte känner kommer fram. Du står stilla och är lugn.": "bra~inte bra",
    "tf|Man tar maten från hunden när den äter.": "inte bra~bra",
    "sort|Katten sitter lugnt och spinner.": "glad och lugn",
  },
  husdjur: {
    "pick|vatten": "ja",
    "pick|chips": "nej",
    "pick|hö": "ja",
    "pick|choklad": "nej",
    "pick|en ren bur": "ja",
    "pick|en kompis": "ja",
    "pick|glass": "nej",
    "pick|godis": "nej",
    "tf|Man behöver inte städa buren.": "stämmer inte~stämmer",
    "tf|Ett husdjur behöver mat varje dag.": "stämmer~stämmer inte",
    "tf|Kaniner mår bra av att äta choklad.": "stämmer inte~stämmer",
    "tf|En vuxen har alltid ansvar för djuret.": "stämmer~stämmer inte",
    "tf|Efter en vecka sköter djuret sig självt.": "stämmer inte~stämmer",
    "tf|En katt kan klara sig själv när familjen reser bort.": "stämmer inte~stämmer",
    "tf|Kaniner trivs bäst med en annan kanin.": "stämmer~stämmer inte",
    "tf|Marsvin vill bo tillsammans med andra marsvin.": "stämmer~stämmer inte",
    "tf|Man behöver inte göra rent kattlådan.": "stämmer inte~stämmer",
    "pick|en klöspelare": "ja",
    "pick|en ren kattlåda": "ja",
    "pick|kattmat": "ja",
    "sort|ge djuret mat": "varje dag",
    "sort|klippa klorna": "ibland",
    "sort|köpa en ny påse mat": "ibland",
    "sort|byta vatten": "varje dag",
    "sort|gå till veterinären": "ibland",
    "sort|ta bort bajset ur kattlådan": "varje dag",
    "sort|se efter att djuret mår bra": "varje dag",
    "sort|tvätta kattlådan med vatten": "ibland",
    "sort|umgås med djuret": "varje dag",
    "sort|städa hela buren": "ibland",
    "sort|ge nytt hö": "varje dag",
    "sort|köpa en ny borste": "ibland",
  },
  frandjur: {
    "match|höna": "ägg",
    "match|bi": "honung",
    "match|ko": "mjölk",
    "match|får": "ull",
    "match|ren": "kött och skinn",
    "ask|Vad gör man smör av?": "grädde från mjölk~vete från åkern",
    "ask|Vad samlar biet för att göra honung?": "nektar från blommor~socker från affären",
    "ask|Vad händer när man har klippt fåret?": "Ullen växer ut igen.~Ullen är slut.",
    "ask|Vad gör man av ull?": "garn~papper",
    "ask|Vad gör man av mjölk?": "ost~sylt",
  },
  ungar: {
    "sort|vanlig groda": "nej",
    "sort|talgoxe": "ja",
    "sort|höna": "ja",
    "sort|fjäril": "nej",
    "sort|svan": "ja",
    "sort|padda": "nej",
    "sort|gök": "nej",
    "sort|katt": "ja",
    "sort|vargspindel": "ja",
    "sort|älgko": "ja",
    "match|Vargspindeln": "bär ungarna på ryggen.",
    "match|Älgkon": "ger mjölk och har kalven hos sig i ett år.",
    "match|Hönan": "ligger på äggen i tre veckor.",
    "match|Göken": "lägger ett ägg i en annan fågels bo.",
    "match|Paddan": "lägger ägg i vattnet och går sin väg.",
    "match|Svanen": "tar hand om ungarna tillsammans med pappan.",
    "ask|Vems ungar växer upp hos andra fåglar?": "gökens~svanens/hönans",
    "ask|Vems ungar dricker mjölk?": "älgkons~hönans/paddans",
    "ask|Vem har åtta ben och bär ungarna på ryggen?": "vargspindeln~svanen/paddan",
    "ask|Vem lägger äggen och går sin väg?": "paddan~hönan/svanen",
  },
  sa: {
    "match|spade": "Den gräver djupt i jorden.",
    "match|kratta": "Den gör jorden jämn.",
    "match|vattenkanna": "Den ger växterna vatten.",
    "match|planteringsspade": "Den gör små hål i en kruka.",
    "ask|Vad behöver fröet för att gro?": "vatten och värme~torr jord och kyla",
    "ask|Vad händer om jorden blir helt torr?": "Växterna vissnar.~Växterna växer fortare.",
    "ask|När kan man så ute?": "när snön är borta~när det är snö på jorden",
    "ask|Vilken del av rädisan äter vi oftast?": "den röda knölen~blomman",
    "ask|Vilket frö är krokigt?": "ringblommans~rädisans",
    "ask|Var ska krukan stå när växten är liten?": "där det är ljust~i ett mörkt skåp",
  },
  fasting: {
    "ask|Hur går du i högt gräs?": "i långa byxor och strumpor~barfota i shorts/i shorts och sandaler",
    "ask|Du hittar en fästing på magen. Vad gör du?": "Jag säger till en vuxen.~Jag låter den sitta kvar./Jag klämmer på den.",
    "ask|När letar ni efter fästingar på kroppen?": "samma kväll~nästa vecka/bara på vintern",
    "ask|Vem tar bort fästingen?": "en vuxen~en kompis/hunden",
    "ask|Var sitter fästingar ofta och väntar?": "i högt gräs~på asfalten/i badkaret",
    "ask|Huden får en röd ring några veckor senare. Vad gör man?": "En vuxen ringer till vården.~Man sätter på plåster./Man väntar till våren.",
  },
  regler: {
    "match|Ställ skorna på hyllan.": "hallen",
    "match|Viska så att andra kan läsa.": "biblioteket",
    "match|Ta på dig bältet.": "bussen",
    "match|Hjälp till att duka bordet.": "köket",
    "match|Räck upp handen när du vill prata.": "klassrummet",
    "match|Duscha innan du badar.": "badhuset",
    "ask|Varför viskar man i biblioteket?": "för att andra läser~för att det är mörkt",
    "ask|Varför springer man inte i badhuset?": "för att det är halt~för att golvet är kallt",
    "ask|Varför har man bälte i bussen?": "för att sitta säkert~för att se bättre genom fönstret",
    "ask|Varför duschar man innan man badar?": "för att vattnet ska vara rent~för att vattnet är varmt",
    "ask|Varför räcker man upp handen?": "för att alla ska få prata i tur och ordning~för att det ska gå fortare",
    "ask|Varför ställer man skorna på hyllan?": "för att ingen ska snubbla~för att de ska bli varma",
  },
  retas: {
    "sort|Alva härmar Sam. Sam vill inte det.": "retas",
    "sort|Nora och Leo tävlar. Båda vill vara med.": "lek",
    "sort|Hugo skrattar en gång åt Idas mössa. Ida blir ledsen.": "retas",
    "sort|Hela veckan puttar två barn Adam i kön.": "mobbning",
    "sort|Vera kallar Omar för snigel. Omar blir ledsen.": "retas",
    "sort|Några barn skrattar åt Samira varje morgon.": "mobbning",
    "sort|Max gömmer Liams boll en gång. Liam blir arg.": "retas",
    "sort|Ali och Moa jagar varandra. Båda skrattar.": "lek",
    "sort|Varje dag säger samma barn elaka ord till Leo.": "mobbning",
    "sort|Moa får aldrig vara med, fast hon frågar varje rast.": "mobbning",
    "sort|Elsa berättar en rolig historia. Alla skrattar.": "lek",
    "sort|Tre barn brottas. Alla tycker att det är roligt.": "lek",
    "ask|Ett nytt barn står ensamt. Vad säger du?": "Kom och var med oss!~Leken är full./Vänta till i morgon.",
    "ask|Du ser att ett barn blir retat. Vad gör du?": "Jag hämtar en vuxen.~Jag skrattar med./Jag tittar bort.",
    "ask|En kompis säger sluta. Vad gör du?": "Jag slutar direkt.~Jag gör det en gång till./Jag säger att det var på skoj.",
    "ask|Någon är elak mot dig varje dag. Vad gör du?": "Jag berättar för en vuxen.~Jag håller det hemligt./Jag är elak tillbaka.",
  },
  korsa: {
    "sort|bakom en lastbil som backar": "farlig plats",
    "sort|vid ett trafikljus med grön gubbe": "bra plats",
    "sort|vid ett övergångsställe": "bra plats",
    "sort|i en kurva där man ser dåligt": "farlig plats",
    "sort|vid en utfart där en bil kommer ut": "farlig plats",
    "sort|nära toppen av en backe": "farlig plats",
    "sort|där det finns en refug": "bra plats",
    "sort|mellan parkerade bilar": "farlig plats",
    "ask|En lastbil backar och piper. Vad gör du?": "Jag håller mig långt borta.~Jag går snabbt bakom den.",
    "ask|Gubben är grön. Vad gör du först?": "Jag tittar åt båda hållen.~Jag springer rakt ut.",
    "ask|Bollen rullar ut på vägen. Vad gör du?": "Jag stannar och hämtar en vuxen.~Jag springer efter den.",
    "ask|Bilen har inte stannat. Vad gör du?": "Jag väntar.~Jag går ändå.",
    "ask|Det är mörkt ute. Vad har du på dig?": "reflexer~en svart jacka utan reflex",
    "ask|Hur går du över gatan?": "rakt över och utan mobil~snett över med mobilen",
  },
  nodkort: {
    "sort|Ni är osams om en leksak.": "nej, säg till en vuxen",
    "sort|Du hittar inte din bok.": "nej, säg till en vuxen",
    "sort|Det brinner i ett hus.": "ja, ring 112",
    "sort|En man ligger stilla och svarar inte.": "ja, ring 112",
    "sort|Cykeln har fått punktering.": "nej, säg till en vuxen",
    "sort|Du har tappat din mössa.": "nej, säg till en vuxen",
    "sort|Någon har ramlat i sjön.": "ja, ring 112",
    "sort|Två bilar har krockat och någon är skadad.": "ja, ring 112",
    "ask|Lappen är från mamma.": "070-174 06 12~den 3 mars/Björkvägen 4",
    "ask|Lappen är från farfar.": "070-174 06 35~Skolgatan 12/den 12 maj",
    "ask|Lappen är från moster Anna.": "070-174 06 48~Ängsvägen 7/den 24 juni",
    "ask|Lappen är från pappa.": "070-174 06 71~den 9 oktober/Storgatan 21",
    "ask|Lappen är från mormor.": "070-174 06 90~Sjövägen 3/den 1 april",
    "tf|på en lapp i parken": "nej~ja",
    "tf|i ett spel på nätet": "nej~ja",
    "tf|till personalen i affären när du har gått vilse": "ja~nej",
    "tf|till en polis när du har gått vilse": "ja~nej",
    "tf|till någon i en bil som du inte känner": "nej~ja",
    "tf|i en chatt med någon du aldrig har träffat": "nej~ja",
    "tf|till din lärare": "ja~nej",
    "tf|till den som svarar på 112": "ja~nej",
    "ask|Du är osäker på om det är farligt. Vad gör du?": "Jag ringer ändå.~Jag väntar till i morgon./Jag går hem.",
    "ask|Vilket nummer ringer du när någon är i fara?": "112~211/121",
    "ask|Den som svarar på 112 frågar var du är. Vad säger du?": "adressen eller vad jag ser~vad jag heter i ett spel/vad klockan är",
    "ask|Vad frågar de först när du ringer 112?": "Vad har inträffat?~Vad heter din lärare?/Vilken klass går du i?",
    "ask|Får du lägga på innan de säger till?": "nej, inte förrän de säger till~ja, när jag har sagt vad jag heter/ja, när jag har sagt vad som har hänt",
  },
  arshjul: {
    "match|#flaggstang": "nationaldagen",
    "match|#luciatag": "lucia",
    "match|#ljusgrav": "alla helgons dag",
    "match|#jul": "jul",
    "match|#agg": "påsk",
    "match|#midsommarstang": "midsommarafton",
    "match|#majbrasa": "valborg",
    "match|nationaldagen": "6 juni",
    "match|midsommarafton": "en fredag i juni",
    "match|lucia": "13 december",
    "match|valborg": "30 april",
    "match|jul": "24 december",
    "match|alla helgons dag": "en lördag på hösten",
    "match|påsk": "i mars eller april",
  },
  nyar: {
    "sort|firar när våren börjar": "Karimi",
    "sort|säger Gott nytt år": "Lind",
    "sort|bjuder hem släkten": "båda",
    "sort|säger Nouruz mobarak": "Karimi",
    "sort|firar i december": "Lind",
    "sort|dukar med sju saker på s": "Karimi",
    "sort|äter god mat": "båda",
    "sort|räknar ner till klockan tolv": "Lind",
    "sort|firar att ett nytt år börjar": "båda",
    "ask|När firar familjen Karimi nouruz?": "när våren börjar~mitt i vintern/på hösten",
    "ask|Vad står på familjen Karimis bord?": "sju saker~fem saker/tolv saker",
    "ask|När firar familjen Lind nyår?": "den 31 december~den 21 mars/den 6 juni",
    "ask|Vad är lika hos familjerna?": "De bjuder hem släkten.~De firar samma dag./De räknar ner till klockan tolv.",
  },
  pirr: {
    "sort|Sam ska få en hundvalp i dag. Han kan inte sitta still.": "kul pirr",
    "sort|Ida är orolig varje kväll och sover dåligt.": "jobbig stress",
    "sort|Nora har oroat sig i flera veckor. Hon vill inte leka.": "jobbig stress",
    "sort|Alma längtar till sitt kalas. Det pirrar i magen.": "kul pirr",
    "sort|Leo har ont i magen varje morgon före skolan.": "jobbig stress",
    "sort|Omar ska snart åka karusell. Han skrattar och hoppar.": "kul pirr",
    "sort|Vera hejar på sitt lag. Hon är glad och hjärtat slår fort.": "kul pirr",
    "sort|Adam har så mycket att göra att han aldrig vilar.": "jobbig stress",
    "ask|Du är så arg att hjärtat slår fort. Vad hjälper?": "att andas långsamt~att skrika på någon",
    "ask|Du är orolig varje kväll. Vad hjälper?": "att berätta för en vuxen~att hålla det hemligt",
    "ask|Du har ont i magen för att du är orolig. Vem berättar du för?": "någon vuxen som lyssnar~ingen",
    "ask|Du vill vara i fred en stund. Vad säger du?": "Jag vill vara själv lite.~Gå härifrån, du är dum!",
    "ask|Du har haft mycket att göra hela dagen. Vad behöver du?": "en lugn stund~ännu mer att göra",
    "ask|Din kompis är ledsen. Vad gör du?": "Jag frågar hur det är.~Jag skrattar åt hen.",
  },
  lara: {
    "sort|Du väntar medan Ali läser klart.": "hjälper",
    "sort|Du skrattar när Mia läser fel.": "gör ledsen",
    "sort|Du säger: Ge hit, jag gör det själv!": "gör ledsen",
    "sort|Du visar en ny kompis var matsalen ligger.": "hjälper",
    "sort|Du säger: Skynda dig, vad långsam du är!": "gör ledsen",
    "sort|Du frågar: Vill du ha hjälp?": "hjälper",
    "sort|Du flyttar stolen så att rullstolen kommer fram.": "hjälper",
    "sort|Du säger: Du kan inte vara med oss.": "gör ledsen",
    "ask|Du skriver ett ord fel. Vad gör du?": "Jag försöker en gång till.~Jag slutar skriva./Jag gömmer boken.",
    "ask|Zoe sitter i rullstol och vill leka kull. Vad gör ni?": "Vi ändrar leken så att alla kan vara med.~Vi säger att Zoe får titta på./Vi leker någon annanstans.",
    "ask|Ava behöver mer tid att tänka. Vad gör du?": "Jag arbetar tyst och väntar.~Jag säger svaret högt./Jag tar hennes papper.",
    "ask|Noa hör dåligt. Hur pratar du med Noa?": "Jag tittar på Noa när jag pratar.~Jag pratar bakom Noas rygg./Jag låter bli att prata med Noa.",
  },
  kropp: {
    "tf|Dumma hemligheter måste man hålla.": "stämmer inte~stämmer",
    "tf|En vuxen får göra vad som helst med min kropp.": "stämmer inte~stämmer",
    "tf|En dum hemlighet får jag alltid berätta.": "stämmer~stämmer inte",
    "tf|Gör någon mig illa är det aldrig mitt fel.": "stämmer~stämmer inte",
    "tf|Jag måste krama alla som vill ha en kram.": "stämmer inte~stämmer",
    "tf|Den som är snäll får alltid ta på mig.": "stämmer inte~stämmer",
    "tf|Jag får säga stopp fast jag har sagt ja.": "stämmer~stämmer inte",
    "tf|Jag får säga nej till en kram.": "stämmer~stämmer inte",
    "tf|Man får alltid ändra sig.": "stämmer~stämmer inte",
    "tf|Min kropp är min.": "stämmer~stämmer inte",
    "pick|rumpan": "ja",
    "pick|tån": "nej",
    "pick|knät": "nej",
    "pick|snippan": "ja",
    "pick|snoppen": "ja",
    "pick|armbågen": "nej",
    "pick|örat": "nej",
    "pick|näsan": "nej",
    "pick|handen": "nej",
  },
  medier: {
    "sort|brev": "läsa på papper",
    "sort|bok": "läsa på papper",
    "sort|radio": "lyssna",
    "sort|tv": "titta på skärm",
    "sort|dator": "titta på skärm",
    "sort|högtalare": "lyssna",
    "sort|tidning": "läsa på papper",
    "sort|surfplatta": "titta på skärm",
    "sort|ljudbok": "lyssna",
    "ask|Du vill höra en saga och vila ögonen. Vad väljer du?": "en ljudbok~ett dataspel",
    "ask|Det är snart läggdags. Vad är lugnast?": "en saga~ett snabbt spel på surfplattan",
    "ask|Vad kan du göra med en bok fast strömmen har gått?": "läsa i dagsljus~ladda den",
    "ask|Du har suttit länge vid skärmen. Vad behöver kroppen?": "röra på sig~sitta längre",
  },
  natet: {
    "ask|Någon du inte känner frågar var du bor. Vad gör du?": "Jag svarar inte.~Jag skriver adressen./Jag skriver bara gatan.",
    "ask|Någon vill ha en bild på dig. Vad gör du?": "Jag skickar ingen och säger till en vuxen.~Jag skickar en bild på en kompis./Jag skickar en bild där jag ser glad ut.",
    "ask|Vem får veta ditt lösenord?": "bara en vuxen hemma~alla i klassen/den som frågar snällt",
    "ask|Någon skriver: Berätta inget hemma. Vad gör du?": "Jag visar en vuxen.~Jag håller det hemligt./Jag svarar snabbt.",
    "ask|Någon är elak mot dig i ett spel. Vems fel är det?": "inte mitt~mitt/min kompis",
    "ask|En otäck bild kommer upp. Vad gör du?": "Jag vänder ner skärmen och hämtar en vuxen.~Jag visar den för mina kompisar i skolan./Jag tittar en gång till för att se bättre.",
  },
  sant: {
    "sort|Tomten blev arg när gröten var utan smör.": "saga och sägen",
    "sort|Man hämtade vatten i en brunn.": "så var det förr",
    "sort|Man lagade mat på en vedspis.": "så var det förr",
    "sort|En vätte gjorde sig osynlig när någon kom.": "saga och sägen",
    "sort|De flesta bodde på landet.": "så var det förr",
    "sort|En tomte såg till att djuren fick mat på natten.": "saga och sägen",
    "sort|Hästen berättade en saga för tomten.": "saga och sägen",
    "sort|En fotogenlampa lyste på kvällen.": "så var det förr",
    "sort|Små vättar bodde under huset.": "saga och sägen",
    "sort|Barnen hjälpte till med korna.": "så var det förr",
  },
  orten: {
    "match|kyrka": "Här kan man gifta sig och lyssna på orgel.",
    "match|affär": "Här köper man mat.",
    "match|bibliotek": "Här lånar man böcker.",
    "match|brandstation": "Här står brandbilarna.",
    "match|vårdcentral": "Hit går man när man är sjuk.",
    "match|badhus": "Här simmar man.",
    "match|idrottsplats": "Här spelar man fotboll på gräs.",
    "match|återvinningsstation": "Hit tar man tomma förpackningar av papper, plast och glas.",
  },
  vara: {
    "sort|en tröja": "vara",
    "sort|Vaktmästaren lagar dörren.": "tjänst",
    "sort|Brevbäraren delar ut posten.": "tjänst",
    "sort|en bok": "vara",
    "sort|Chauffören kör dig med bussen.": "tjänst",
    "sort|äpplen": "vara",
    "sort|bröd": "vara",
    "sort|Frisören klipper dig.": "tjänst",
    "sort|Läkaren undersöker dig.": "tjänst",
    "sort|en stol": "vara",
    "sort|en boll": "vara",
    "ask|Veterinären hjälper din katt. Vad är det?": "en tjänst~en vara",
    "ask|Tandläkaren lagar din tand. Vad är det?": "en tjänst~en vara",
    "ask|Snickaren bygger ett bord och säljer det. Vad är bordet?": "en vara~en tjänst",
    "ask|Bagaren säljer bröd. Vad är brödet?": "en vara~en tjänst",
  },
  vatten: {
    "ask|Vad finns runt en sjö?": "land åt alla håll~bara hav",
    "ask|Vart rinner älven till sist?": "till havet~upp på fjället",
    "ask|Vad är en bäck?": "ett litet vatten som rinner~ett stort vatten som ligger stilla",
    "ask|Vad kan torka bort på en solig dag?": "en vattenpöl~en sjö",
    "ask|Vilken är Sveriges största sjö?": "Vänern~Vättern",
    "ask|Var smakar vattnet salt?": "i havet~i en bäck",
    "sort|sjö": "ligger stilla",
    "sort|bäck": "rinner",
    "sort|å": "rinner",
    "sort|vattenpöl": "ligger stilla",
    "sort|älv": "rinner",
  },
  land: {
    "sort|snöfall": "väder",
    "sort|bäck": "vatten",
    "sort|fjäll": "land",
    "sort|slätt": "land",
    "sort|älv": "vatten",
    "sort|skog": "land",
    "sort|storm": "väder",
    "sort|sjö": "vatten",
    "sort|hav": "vatten",
    "sort|ö": "land",
    "sort|regn": "väder",
    "ask|Gotland ligger ute i havet. Vad är Gotland?": "en ö~en älv/ett fjäll",
    "ask|Det blåser så hårt att träd faller. Vad heter det?": "storm~regn/slätt",
    "ask|Marken är platt med stora åkrar. Vad heter det?": "en slätt~ett fjäll/en skog",
    "ask|Kebnekaise är högst i Sverige. Vad är Kebnekaise?": "ett fjäll~en sjö/en ö",
  },
  panta: {
    "pick|tub": "nej",
    "pick|glasburk": "nej",
    "pick|läskburk": "ja",
    "pick|liten plastflaska": "ja",
    "pick|konservburk": "nej",
    "pick|stor plastflaska": "ja",
    "pick|mjölkpaket": "nej",
  },
  oppna: {
    "match|ryggsäck": "spänne som klickar",
    "match|sko": "kardborre",
    "match|låda": "spår",
    "match|flaska": "skruvkork",
    "match|dörr": "gångjärn",
    "match|jacka": "dragkedja",
    "ask|Vad hör du när kardborren öppnas?": "ett ratsch~ett klick/ett pip",
    "ask|Hur öppnar du flaskan?": "Jag vrider.~Jag drar uppåt./Jag viker.",
    "ask|Hur öppnar du lådan?": "Jag drar ut den.~Jag vrider./Jag lyfter.",
    "ask|Vilken del låter dörren svänga?": "gångjärnen~mattan/fönstret",
  },
  gard: {
    "match|ko": "kalv",
    "match|sugga": "kulting",
    "match|höna": "kyckling",
    "match|sto": "föl",
    "match|tacka": "lamm",
    "ask|Jag är pappa till kalven. Vem är jag?": "en tjur~en bagge/en hingst",
    "ask|Min mamma är en sugga. Vem är jag?": "en kulting~en kyckling/en kalv",
    "ask|Min mamma är ett sto. Vem är jag?": "ett föl~en kulting/ett lamm",
    "ask|Jag gal tidigt på morgonen. Vem är jag?": "en tupp~en höna/en galt",
    "ask|Min mamma är en tacka. Vem är jag?": "ett lamm~ett föl/en kalv",
    "ask|Jag värper ägg. Vem är jag?": "en höna~en tupp/en ko",
    "fill|sugga och galt:": "kulting",
    "fill|tacka och bagge:": "lamm",
    "fill|ko och tjur:": "kalv",
    "fill|höna och tupp:": "kyckling",
    "fill|sto och hingst:": "föl",
    "fill|sugga och kulting. Pappan heter": "galt",
    "fill|tupp och kyckling. Mamman heter": "höna",
    "fill|sto och hingst. Ungen heter": "föl",
    "fill|ko och kalv. Pappan heter": "tjur",
    "fill|höna och kyckling. Pappan heter": "tupp",
    "fill|galt och kulting. Mamman heter": "sugga",
    "fill|tacka och lamm. Pappan heter": "bagge",
    "fill|ko och tjur. Ungen heter": "kalv",
    "fill|tjur och kalv. Mamman heter": "ko",
    "fill|sugga och galt. Ungen heter": "kulting",
    "fill|sto och föl. Pappan heter": "hingst",
    "fill|tacka och bagge. Ungen heter": "lamm",
    "fill|hingst och föl. Mamman heter": "sto",
    "fill|höna och tupp. Ungen heter": "kyckling",
    "fill|bagge och lamm. Mamman heter": "tacka",
  },
  bana: {
    "ask|#springa": "springa~krypa/rulla",
    "ask|#fanga": "fånga~hoppa/klättra",
    "ask|#balansera": "balansera~krypa/fånga",
    "ask|#rulla": "rulla~hoppa/balansera",
    "ask|#kasta": "kasta~rulla/klättra",
    "ask|#krypa": "krypa~klättra/springa",
    "ask|#hoppa": "hoppa~springa/krypa",
    "ask|#klattra": "klättra~rulla/kasta",
  },
  gympa: {
    "ask|Någon ligger på mattan. Vad gör du?": "Jag väntar på min tur.~Jag hoppar bredvid.",
    "ask|Läraren samlar alla. Vad gör du?": "Jag kommer på en gång.~Jag springer ett varv till.",
    "ask|En kompis slår i knät. Vad gör du?": "Jag hämtar läraren.~Jag leker vidare.",
    "ask|Vad gör du med halsbandet på gympan?": "Jag tar av det.~Jag låter det vara på.",
    "ask|Hur springer du i salen?": "Jag tittar framåt.~Jag tittar bakåt.",
    "ask|Läraren ropar stopp. Vad gör du?": "Jag stannar direkt.~Jag gör ett hopp till.",
  },
  packa: {
    "sort|t-shirt och shorts": "sol 18°",
    "sort|keps": "sol 18°",
    "sort|regnkläder": "regn 9°",
    "sort|gympaskor": "sol 18°",
    "sort|sydväst": "regn 9°",
    "sort|gummistövlar": "regn 9°",
    "sort|vinterskor": "snö −4°",
    "sort|vinteroverall": "snö −4°",
    "sort|mössa och vantar": "snö −4°",
  },
  isen: {
    "tf|Nils stannar på land och väntar på en vuxen.": "rätt~fel",
    "tf|Vera går på isen bredvid vassen.": "fel~rätt",
    "tf|Adam går ut själv på isen och hämtar en boll.": "fel~rätt",
    "tf|Moa hoppar på isen vid bryggan.": "fel~rätt",
    "tf|Någon har gått genom isen. Alva ropar på hjälp från stranden.": "rätt~fel",
    "tf|Omar tror att isen håller för att det är snö på den.": "fel~rätt",
    "tf|Alma åker skridskor med sin mamma. Mamma har kollat isen.": "rätt~fel",
    "tf|Leo står på land och ser ett hål i isen. Han berättar det för en vuxen.": "rätt~fel",
    "tf|Hugo går ut på isen själv.": "fel~rätt",
    "tf|Samira går på isen med sin pappa. Pappa har kollat isen.": "rätt~fel",
    "ask|Någon har gått genom isen. Vad gör du?": "Jag ropar på hjälp och ringer 112.~Jag går ut på isen.",
    "ask|När får barn gå ut på isen?": "när en vuxen är med och har kollat isen~när vi är två barn och isen ser tjock ut",
    "ask|Vem bestämmer om isen är säker?": "en vuxen som har kollat den~den som är modigast",
    "ask|Vad kan snön på isen göra?": "dölja ett hål~göra isen starkare",
  },
  alla: {
    "sort|bestämma i leken": "alla",
    "sort|gråta": "alla",
    "sort|spela fotboll": "alla",
    "sort|ha långt hår": "alla",
    "sort|vara lucia": "alla",
    "sort|laga mat": "alla",
    "sort|dansa": "alla",
    "sort|arbeta som brandman": "alla",
    "ask|Nora vill bestämma i leken. Vad säger en bra kompis?": "Vi turas om att bestämma.~Flickor får inte bestämma./Då går vi härifrån.",
    "ask|Omar gråter. Vad säger en bra kompis?": "Vill du ha sällskap?~Pojkar gråter inte./Sluta genast.",
    "ask|Alva vill vara med i fotbollen. Vad säger en bra kompis?": "Kom, du är med i vårt lag!~Bara pojkar får spela./Du kan hålla koll på bollen.",
    "ask|Leo har en rosa tröja. Vad säger en bra kompis?": "Vad fin den är!~Rosa är bara för flickor./Ta av dig den.",
  },
  forr: {
    "match|fotogenlampa": "elektrisk lampa",
    "match|tvättbalja": "tvättmaskin",
    "match|kökssoffa": "säng",
    "match|utedass": "toalett",
    "match|vattenhink": "kran",
    "match|vedspis": "spis",
    "pick|passa småsyskon": "ja",
    "pick|hämta vatten": "ja",
    "pick|titta på tv": "nej",
    "pick|bära ved": "ja",
    "pick|starta tvättmaskinen": "nej",
    "pick|ladda surfplattan": "nej",
  },
  ramadan: {
    "ask|Vilka ger familjen något till?": "dem som behöver~bara varandra",
    "ask|Vem behöver inte fasta?": "små barn~Aminas pappa",
    "ask|Vad heter festen när månaden är slut?": "id al-fitr~ramadan",
    "ask|När äter familjen tillsammans under ramadan?": "när solen har gått ner~mitt på dagen",
    "sort|De äter före gryningen.": "fastan",
    "sort|De säger: Id mubarak!": "festen",
    "sort|Barnen får presenter och sötsaker.": "festen",
    "sort|De äter dadlar när solen har gått ner.": "fastan",
    "sort|De tar på sig fina kläder.": "festen",
    "sort|De vuxna äter inte på dagen.": "fastan",
    "sort|De hälsar på släkt och vänner.": "festen",
  },
  pask: {
    "sort|kors": "berättelsen",
    "sort|påskris": "sed i Sverige",
    "sort|påskkärring": "sed i Sverige",
    "sort|bröd och vin": "berättelsen",
    "sort|tom grav": "berättelsen",
    "sort|målat ägg": "sed i Sverige",
  },
  mose: {
    "ask|Matza är ett platt bröd. Vad minns man?": "att brödet inte hann jäsa~att folket var mätt",
    "ask|Örterna är bittra. Vad minns man?": "att det var svårt att vara slav~att det var varmt i havet",
    "ask|Vad frågar det yngsta barnet vid bordet?": "Varför är den här kvällen inte som andra kvällar?~Varför äter vi så sent?/Vem har lagat maten?",
  },
  valborg: {
    "match|#midsommarstang": "midsommarafton",
    "match|#flaggstang": "nationaldagen",
    "match|#majbrasa": "valborg",
    "match|#forstamaj": "första maj",
    "match|midsommarafton": "en fredag i juni",
    "match|valborg": "30 april",
    "match|nationaldagen": "6 juni",
    "match|första maj": "1 maj",
    "ask|I vilken månad är både nationaldagen och midsommar?": "juni~maj/augusti",
    "ask|Var står barnen när brasan brinner?": "en bit bort med en vuxen~nära elden/bakom brasan själva",
    "ask|Vilken av dagarna kommer först på våren?": "valborg~första maj/nationaldagen",
    "ask|Hur lång tid är det från valborg till första maj?": "en dag~en vecka/en månad",
  },
  karta: {
    "tf|Sverige är en ö.": "stämmer inte~stämmer",
    "tf|I norr finns höga fjäll.": "stämmer~stämmer inte",
    "tf|Gotland är en ö.": "stämmer~stämmer inte",
    "tf|Sverige är runt som en boll.": "stämmer inte~stämmer",
    "tf|Sverige är bredare än det är långt.": "stämmer inte~stämmer",
    "tf|Vintern är längre i norr än i söder.": "stämmer~stämmer inte",
    "tf|Sverige har kust mot havet.": "stämmer~stämmer inte",
    "tf|Det är hav på alla sidor om Sverige.": "stämmer inte~stämmer",
  },
  flagga: {
    "ask|Vad är lika på flaggorna?": "De har ett kors.~De är röda./De har en krona.",
    "ask|Vilken av dagarna är en flaggdag?": "den 6 juni~varje måndag/den 1 april",
    "ask|Vem väljer vilka som ska bestämma i Sverige?": "folket, genom att rösta~kungen/skolan",
    "ask|Vad brukar man göra med flaggan när det blir kväll?": "Man tar ner den.~Man målar den./Man vänder den upp och ner.",
    "match|flaggan": "flaggan",
    "match|tre kronor": "tre kronor",
    "match|kungakronan": "kungakronan",
  },
};
/** what comes before what: a page may leave a step out, never turn two round */
const SEQ = {
  titthal: ['Lägg leksaken i lådan och stäng locket och luckan.', 'Titta genom hålet.', 'Öppna luckan och lys med ficklampan.', 'Titta genom hålet igen. Vad ser du nu?'],
  mane: ['#mane1', '#mane2', '#mane3', '#mane4'],
  frandjur: ['Fåret har ull.', 'Man klipper ullen.', 'Ullen blir garn.', 'Garnet blir en tröja.', 'Hönan värper.', 'Vi får ägg.', 'Man vispar smeten.', 'Man steker i pannan.'],
  sa: ['Gör ett hål.', 'Lägg i frön.', 'Täck med jord.', 'Vattna.', 'Skörda.'],
  fasting: ['Stoppa byxorna i strumporna.', 'Lek i skogen.', 'Leta efter fästingar på kroppen med en vuxen.', 'Hittar ni en? En vuxen tar bort den.'],
  korsa: ['Stanna vid kanten.', 'Titta åt vänster.', 'Titta åt höger.', 'Titta åt vänster igen.', 'Gå över när det är fritt.'],
  arshjul: ['alla helgons dag', 'lucia', 'jul', 'påsk', 'valborg', 'nationaldagen', 'midsommar'],
  natet: ['Sluta. Svara inte.', 'Sluta. Svara inte och klicka inte.', 'Visa en vuxen.', 'Gå till en vuxen som du litar på.', 'Visa skärmen och berätta vad som har hänt.', 'Blockera tillsammans.', 'Blockera och anmäl tillsammans.'],
  vatten: ['vattenpöl', 'sjö', 'hav', 'bäck', 'å', 'älv'],
  panta: ['Töm burken.', 'Panta den i automaten.', 'Lastbilen hämtar burkarna.', 'Metallen smälts.', 'Det blir nya burkar.'],
  packa: ['underställ', 'varm tröja', 'vinteroverall'],
  ramadan: ['Familjen äter före gryningen.', 'På dagen fastar de vuxna.', 'När solen har gått ner äter alla tillsammans.', 'Månaden är slut. Nu är det fest!'],
  pask: ['Palmsöndag: Jesus rider in i Jerusalem.', 'Skärtorsdag: Jesus äter med sina vänner.', 'Långfredag: Jesus dör på korset.', 'Påskdagen: Graven är tom.'],
  mose: ['Den lille Mose ligger i en korg i vassen.', 'Mose säger till farao: Släpp mitt folk!', 'Folket går genom havet och blir fritt.', 'I dag minns många judiska familjer det vid sederbordet.'],
};
/** where the thing is in the picture (share of the width, of the height), looked at on the printed page */
const PLACE = {
  kropp: { foten: [0.85, 0.87], magen: [0.86, 0.60], huvudet: [0.19, 0.125], axeln: [0.115, 0.34], armbågen: [0.86, 0.45], knät: [0.115, 0.74] },
  fasting: { 'i armhålan': [0.105, 0.51], 'i knävecket': [0.115, 0.74], 'vid hårfästet': [0.86, 0.22] },
  gympa: { 'Vänta tills mattan är tom.': [0.65, 0.78], 'Häng undan tröjan.': [0.94, 0.74], 'Knyt skorna.': [0.37, 0.39], 'Lägg bollen i korgen.': [0.11, 0.84], 'Lägg mattorna tätt ihop.': [0.48, 0.68] },
  isen: { 'vid bryggan': [0.72, 0.80], 'vid vassen': [0.24, 0.65], 'där bäcken rinner ut': [0.58, 0.27] },
  forr: { 'Här sover två barn.': [0.52, 0.45], 'Hit går man när man behöver kissa.': [0.92, 0.19], 'Här tvättar man kläder.': [0.77, 0.69], 'Härifrån tar man vatten att dricka.': [0.37, 0.96], 'Den lyser.': [0.40, 0.45], 'Här lagar man mat.': [0.23, 0.34] },
  karta: { 'Kiruna ligger långt norrut.': [0.58, 0.12], 'Malmö ligger långt söderut.': [0.11, 0.94], 'Stockholm ligger i öster.': [0.59, 0.68], 'Göteborg ligger i väster.': [0.08, 0.76] },
};
/** hours of light in the middle of the solar month, whole hours (21 December: SMHI's and the almanac's values for these places) */
const DEC = { Stockholm: 6, Malmö: 7, Umeå: 4, Göteborg: 7, Sundsvall: 5 }, LAT = { Stockholm: 59.33, Malmö: 55.61, Umeå: 63.83, Göteborg: 57.71, Sundsvall: 62.39 }, DAY = { september: 264, oktober: 294, november: 325, december: 355, januari: 21, februari: 52 };
const light = (lat, n) => { const r = Math.PI / 180, dec = -23.44 * r * Math.cos(2 * Math.PI / 365 * (n + 10)), c = (Math.sin(-0.833 * r) - Math.sin(lat * r) * Math.sin(dec)) / (Math.cos(lat * r) * Math.cos(dec)); return 24 / Math.PI * Math.acos(Math.max(-1, Math.min(1, c))); };
const KR = { pantburk: 2, pantliten: 2, pantstor: 3 }, NEEDS = { sol: ['t-shirt och shorts', 'keps', 'gympaskor'], regn: ['regnkläder', 'gummistövlar', 'sydväst'], snö: ['vinteroverall', 'mössa och vantar', 'vinterskor'] };
const BAG = ['matsäck', 'sittunderlag', 'vattenflaska', 'extra strumpor', 'skräppåse'], HOME = ['lampa', 'surfplatta', 'kudde'];
/** every answer of these pages is the same on purpose, or the page asks for the child's own thoughts */
const SAMEKEY = ['alla'], OWN = ['ruta', 'kompis', 'platser'];

/* ---------------------------------------------------------------- one page */
const norm = (s) => String(s).replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim();
function read(html, extra) {
  const $ = cheerio.load(`<div id="c">${html.replace(/<style>[\s\S]*?<\/style>/g, '')}</div><div id="t">${extra}</div>`), tx = (e) => norm($(e).text()), root = $('#c [data-dk]');
  const marks = {}; $('#c svg').each((_, v) => { const vb = ($(v).attr('viewBox') || '').split(/[ ,]+/).map(Number); if (!(vb[2] > 150)) return; $(v).find('text').each((__, e) => { const x = $(e).text().trim(); if (/^[a-f]$/.test(x)) (marks[x] = marks[x] || []).push([$(e).attr('x') / vb[2], $(e).attr('y') / vb[3]]); }); });
  const words = $('#c').clone(); words.find('svg').remove(); words.find('*').append(' '); $('#c svg text').remove();
  const items = []; $('#c [data-w1-part]').each((_, p) => { const h = tx($(p).find('.l2-head').first()), kind = $(p).attr('data-w1-part');
    $(p).find('[data-c3-item]').each((__, e) => { const id = $(e).attr('data-c3-item'), key = $(e).attr('data-c3-key'), opts = $(e).find('.c3-opt').map((i, x) => ({ w: norm($(x).attr('data-c3-opt')), right: $(x).attr('data-c3-right') === '1' })).get();
      if ($(e).attr('data-c3-multi')) { items.push({ kind, h, id, key, multi: true, opts, cards: $(e).find('.c3-opt').closest('.l2-card').map((i, x) => tx(x) || norm($(x).find('.c3-opt').attr('data-c3-opt'))).get() }); return; }
      const card = ($(e).closest('.l2-card').length ? $(e).closest('.l2-card') : $(e)).clone(); card.find('.c3-opt').remove(); const pe = card.find('[data-w1-own], [data-w1-scene], [data-swk-scene], [data-c3-pic], [data-s1-art], [data-swk-obj]').first(), pic = ['data-w1-own', 'data-w1-scene', 'data-swk-scene', 'data-c3-pic', 'data-s1-art', 'data-swk-obj'].map((a) => pe.attr(a)).find(Boolean) || '';
      if (/^[rqs]\d/.test(id)) card.find('.s1-letter, .c3-letter, .l2-letter').first().remove();
      items.push({ kind, h, id, key: norm(key), opts, q: tx(card) || (pic ? '#' + pic : ''), el: e }); }); });
  const parts = {}; let lab = ''; $('#t [data-c3-teacherpage]').children().each((_, e) => { if ($(e).attr('data-c3-teacherlabel')) { lab = tx(e); parts[lab] = ''; } else if (lab) parts[lab] += (parts[lab] ? '\n' : '') + $(e).text().replace(/\u00A0/g, ' '); });
  return { $, tx, root, mode: String(root.attr('data-dk') || '').replace('c3-s1-noso-w1-', ''), lv: Number(root.attr('data-c3-level')), items, marks, parts, child: norm(words.text()), teacher: norm(Object.entries(parts).map((x) => x.join(' ¶ ')).join(' ¶ ')) };
}
function faults(html, extra) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), m = p.mode, $ = p.$, $raw = [...html.matchAll(/<text[^>]*>(\d+)<\/text>/g)].map((x) => x[1]), all = p.child + ' ¶ ' + p.teacher, facit = p.parts.Facit || '', flat = norm(facit), T = FACTS[m] || {};
  if (!m || !p.lv) bad('no page');
  if (/undefined|NaN|\[object|\bnull\b|””|\s,|\.\.(?!\.)|\$\{| \./.test(all)) bad('the text has a hole: ' + (all.match(/.{0,20}(undefined|NaN|\[object|\bnull\b|””|\s,|\.\.(?!\.)|\$\{| \.).{0,20}/) || [''])[0]);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji');
  if (!(p.parts['Så gör ni'] || '').trim() || Object.values(p.parts).some((x) => !x.trim())) bad('the page for the teacher is not whole');
  if (/¶ 0 |\b0 till\b/.test(all) || $('#c .c3-num').filter((_, e) => p.tx(e) === '0').length) bad('a part with the number 0');
  if (p.items.length && !facit) bad('no key');
  // the key is read in one breath: no full stop before a colon, a comma or a dash, and no pair that says the same thing twice
  if (/[.!?][:,;](?!\))|[.] –/.test(facit)) bad('two marks beside each other in the key: ' + facit.match(/.{0,20}([.!?][:,;]|[.] –)/)[0]); for (const x of facit.split(/ · |\n/)) { const [a, b] = norm(x).replace(/^\S+[.:] /, '').split(' – '); if (b && norm(a).toLowerCase() === norm(b).toLowerCase()) bad('the key says the same on both sides: ' + x); }
  if (/Skriva:/.test(facit)) bad('an example without the word example');
  const nums = {}, grid = m === 'rum' ? $('#c [data-w1-part="art"] .l2-card').map((_, e) => p.tx(e)).get() : null;
  const inKey = (w, what) => { if (!flat.toLowerCase().includes(norm(w).toLowerCase().replace(/\.$/, ''))) bad(`the key does not name ${what || w}`); };
  for (const it of p.items) {
    const R = it.opts.filter((o) => o.right).map((o) => o.w);
    if (new Set(it.opts.map((o) => o.w)).size !== it.opts.length && it.kind !== 'sort') bad('an answer twice: ' + (it.q || it.h));
    if (it.multi) {
      it.cards.forEach((c, i) => { const w = it.opts[i].w, yes = it.opts[i].right; if ((it.key[i] === '1') !== yes) bad('the marks and the boxes differ: ' + w); let t = null;
        if (m === 'packa') { if (/ryggsäcken/.test(it.h)) t = BAG.includes(w) ? true : HOME.includes(w) ? false : null; else { const v = ['sol', 'regn', 'snö'].filter((x) => new RegExp('(^| )' + x + ' och', '').test(p.child)); const fit = v.length === 1 && NEEDS[v[0]].includes(w), known = Object.values(NEEDS).flat().includes(w); t = v.length === 1 && known ? fit : null; } } else { const a = (T['pick|' + c] || T['pick|' + w] || '').split('~')[0]; t = a ? a === 'ja' : null; }
        if (t === null) bad('no fact for: ' + w); else if (t !== yes) bad(`wrong: ${w} is ${t ? 'right' : 'not right'}`); if (yes) inKey(w); });
      const n = { tre: 3, fyra: 4, fem: 5, två: 2 }[(it.h.match(/Kryssa (två|tre|fyra|fem)/) || [])[1]]; if (n !== R.length) bad(`${R.length} right, the heading says ${n}`); continue;
    }
    if (it.opts.length && it.kind !== 'sort') { if (R.length !== 1) bad(`${R.length} right answers: ${it.q}`); else if (norm(it.key) !== R[0]) bad(`the stamp says ${it.key}, the box ${R[0]}: ${it.q}`); }
    if (it.kind === 'sort') { if (R.length !== 1) bad('a row with ' + R.length + ' right boxes: ' + it.q); else if (R[0] !== it.key) bad('the row and its box differ: ' + it.q); }
    // numbers
    if (/^n\d/.test(it.id)) { const S = SEQ[m]; (nums[it.kind + it.h] = nums[it.kind + it.h] || []).push([Number(it.key), it.q]); if (!S || !S.includes(it.q)) bad('no place in the order for: ' + it.q); continue; }
    // letters in a picture
    if (/^b\d/.test(it.id)) { const P = (PLACE[m] || {})[it.q], c = (p.marks[it.key] || []); if (!P) bad('no place known for: ' + it.q); else if (c.length !== 1) bad(`the letter ${it.key} stands ${c.length} times in the picture`); else if (Math.hypot(c[0][0] - P[0], c[0][1] - P[1]) > 0.03) bad(`${it.q} is not at ${it.key}`); if (!new RegExp('(: |' + it.q.split(' ')[0] + ' )' + it.key + '\\b').test(flat)) bad('the key does not give the letter of ' + it.q); continue; }
    if (m === 'rum') { const q = it.q.match(/^Vad finns (närmast till höger om|närmast till vänster om|rakt nedanför|mellan) (\S+?)(?: och (\S+?))?(?: på kartan)?\?$/), ix = (w) => grid.indexOf(w); if (!q || grid.length !== 8) { bad('the map or the question cannot be read: ' + it.q); continue; }
      const i = ix(q[2]), a = q[1].includes('höger') ? (i % 4 < 3 ? grid[i + 1] : '') : q[1].includes('vänster') ? (i % 4 ? grid[i - 1] : '') : q[1] === 'rakt nedanför' ? (i < 4 ? grid[i + 4] : '') : (() => { const j = ix(q[3]); return Math.floor(i / 4) === Math.floor(j / 4) && Math.abs(i - j) === 2 ? grid[(i + j) / 2] : ''; })(); if (!a || a !== R[0]) bad(`the map says ${a}: ${it.q} ${R[0]}`); inKey(R[0]); continue; }
    if (m === 'dagen') { const ort = Object.keys(LAT).find((o) => p.child.includes('ljust i ' + o)), tab = [...p.child.matchAll(/(september|oktober|november|december|januari|februari) ?(\d+) timmar/g)].map((x) => [x[1], Number(x[2])]); if (!ort || tab.length < 4) { bad('no table of hours'); continue; }
      tab.forEach(([mo, h]) => { if (Math.abs(light(LAT[ort], DAY[mo]) - h) > 0.75) bad(`${ort} in ${mo}: ${h} hours`); }); const d = tab.find((x) => x[0] === 'december'); if (!d || d[1] !== DEC[ort]) bad(`21 December in ${ort} is about ${DEC[ort]} hours`);
      const top = Math.max(...$raw.map(Number).filter((x) => x <= 24)), need = Math.max(light(LAT[ort], p.lv === 3 ? 111 : 0), ...tab.map((x) => x[1])); if (!(top >= Math.ceil(need) + 1)) bad(`the bars end at ${top}, an answer may be ${Math.ceil(need)}`);
      const by = tab.slice().sort((a, b) => a[1] - b[1]), mo = (it.q.match(/i (\S+)\?$/) || [])[1]; let a; if (/Hur många/.test(it.q)) a = `${(tab.find((x) => x[0] === mo) || [])[1]} timmar`; else if (/kortaste/.test(it.q)) a = by[0][1] < by[1][1] ? by[0][0] : 'two'; else if (/längsta/.test(it.q)) a = by[by.length - 1][1] > by[by.length - 2][1] ? by[by.length - 1][0] : 'two'; else if (/längre i december/.test(it.q)) a = 'natten'; else if (/september till december/.test(it.q)) a = 'De blir kortare.'; if (a !== R[0]) bad(`${it.q} ${a}, not ${R[0]}`); inKey(R[0]); continue; }
    if (m === 'panta' && /^p/.test(it.id)) { const own = $(it.el).closest('.l2-card').find('[data-w1-own]').map((_, e) => $(e).attr('data-w1-own')).get(), s = own.reduce((a, x) => a + (KR[x] || NaN), 0); if (s !== Number(it.key)) bad(`the money is ${s}, not ${it.key}`); if (!flat.includes(`= ${s} kr`)) bad('the key gives another sum'); if (s > 20) bad('more than 20'); continue; }
    if (m === 'takt') { const row = $(it.el).closest('.l2-card').parent(), cells = row.children('.l2-card').map((_, c) => { const k = $(c).find('[data-c3-key]').attr('data-c3-key'); return k ? '?' + k : p.tx(c); }).get(), i = Number(it.id.slice(-1)); if (cells.length !== 8 || cells.slice(0, 4).some((x) => x[0] === '?')) bad('the first four beats are not all shown'); else if (cells[i - 4] !== it.key) bad(`beat ${i + 1} is ${cells[i - 4]}, not ${it.key}`); const pics = { K: 'klapp', S: 'stamp', O: 'snurr', P: 'paus' }; row.children('.l2-card').each((_, c) => { const o = $(c).find('[data-w1-own]').attr('data-w1-own'); if (o && pics[p.tx(c)] !== o) bad('the picture and the letter differ'); }); continue; }
    if (m === 'sorterar') { const svgs = $(it.el).find('svg').filter((_, v) => !$(v).closest('.c3-opt').length && !$(v).closest('[data-ns-tick]').length).map((_, v) => { const g = $(v).children().first(), tag = g.prop('tagName').toLowerCase(), w = Number(g.attr('width') || 0), h = Number(g.attr('height') || 0), d = g.attr('d') || ''; const form = /circle|ellipse/.test(tag) ? 'cirkel' : tag === 'path' || tag === 'polygon' ? 'triangel' : Math.abs(w - h) < 1 ? 'kvadrat' : 'rektangel'; const size = tag === 'rect' ? w : /circle|ellipse/.test(tag) ? 2 * Number(g.attr('r') || g.attr('rx')) : (() => { const x = [...d.matchAll(/[ML ](\d+(?:\.\d+)?),/g)].map((q) => Number(q[1])); return Math.max(...x) - Math.min(...x); })(); return { form, farg: g.attr('fill'), storlek: size > (form === 'rektangel' ? 60 : 50) ? 'stor' : 'liten' }; }).get();
      const K3 = { formen: 'form', färgen: 'farg', storleken: 'storlek' };
      if (/^l/.test(it.id)) { const same = Object.entries(K3).filter(([, k]) => new Set(svgs.map((x) => x[k])).size === 1).map((x) => x[0]).filter((x) => it.opts.some((o) => o.w === x)); if (svgs.length !== 3 || same.join() !== R[0]) bad(`the three are alike in ${same.join(' and ') || 'nothing'}, the page says ${R[0]}`); }
      else { const odd = [0, 1, 2, 3].filter((i) => Object.values(K3).some((k) => svgs.filter((x) => x[k] === (svgs[i] || {})[k]).length === 1 && new Set(svgs.map((x) => x[k])).size === 2)); if (svgs.length !== 4 || odd.length !== 1 || R[0] !== 'nummer ' + (odd[0] + 1)) bad(`number ${odd.map((x) => x + 1)} does not fit, the page says ${R[0]}`); } continue; }
    if (/^f\d/.test(it.id)) { const svgs = $(it.el).find('.l2-card').map((_, c) => { const r = $(c).find('svg').first().find('rect').map((__, e) => $(e).attr('fill')).get(); return r.slice(0, 2).join(); }).get(); if (R.length !== 1 || R[0] !== 'Sverige' || svgs.filter((x) => x === '#1F6BB0,#F7C80E').length !== 1 || svgs.indexOf('#1F6BB0,#F7C80E') !== it.opts.findIndex((o) => o.right)) bad('the Swedish flag is not the marked one'); continue; }
    // everything else: the facts above
    const fact = T[it.kind + '|' + it.q]; if (!fact) { bad(`no fact for: ${it.kind} ${it.q}`); continue; }
    const [a, wrong] = fact.split('~'); if (!a.split('¤').includes(it.key)) bad(`wrong: ${it.q} is ${a}, not ${it.key}`);
    if (it.kind === 'ask' || it.kind === 'tf') { const W = (wrong || '').split('/'); it.opts.forEach((o) => { if (o.w !== a && !W.includes(o.w)) bad(`an answer nobody has read: ${it.q} ${o.w}`); }); if (it.kind === 'ask') inKey(a); }
    if (it.kind === 'match' || it.kind === 'fill') inKey(a);
    if (it.kind === 'match') { const right = $(it.el).parent().children('.l2-card').last().closest('.w1-body').find('.l2-card').not('[data-c3-item]').map((_, c) => p.tx(c)).get(); if (m !== 'flagga' && right.filter((x) => x === a || x.startsWith(a + ' ') || x.startsWith(a + '.') || x.startsWith(a + ':')).length !== 1) bad(`the partner of ${it.q} stands ${right.filter((x) => x === a).length} times on the right`); }
  }
  for (const n of Object.values(nums)) { const s = n.slice().sort((x, y) => x[0] - y[0]); if (s.some((x, i) => x[0] !== i + 1)) bad('the numbers are not 1 to ' + s.length); const S = SEQ[m] || [], at = s.map((x) => S.indexOf(x[1])); if (at.some((x, i) => i && x <= at[i - 1])) bad('the steps are out of order: ' + s.map((x) => x[1]).join(' > ')); if (n.every((x, i) => x[0] === i + 1)) bad('the steps already stand in the right order'); s.forEach((x) => { if (!x[1].startsWith('#')) inKey(x[0] + ' ' + x[1].replace(/\.$/, '')); }); }
  const lets = p.items.filter((x) => /^b\d/.test(x.id)).map((x) => x.key); if (new Set(lets).size !== lets.length) bad('a letter twice');
  return { f: [...f], p };
}
/** who reads? What the teacher reads aloud, the instruction of the child does not ask the child to read */
function reads(ins, how) { const h = (how.match(/[^.]*\b[Ll]äs(?:er)? (?:sedan )?(texten|rutan|regeln|reglerna|berättelsen|gåtan)[^.]*högt/) || [])[1]; if (!h) return ''; if (/(^|\. )Läs /.test(ins)) return `the teacher reads «${h}» aloud, the instruction says «Läs»`; return /texten|rutan|berättelsen/.test(h) && !/yssna/.test(ins) ? `the teacher reads «${h}» aloud, the instruction does not say so` : ''; }
/** where the answers sit on a page */
const places = (p) => p.items.map((it) => (it.multi ? it.key : it.opts.length ? it.opts.findIndex((o) => o.right) : it.kind === 'match' ? it.q : it.key)).join('|');

(async () => {
  const t0 = Date.now(), types = {}, sv = require(path.join(WG, 'i18n/strings.sv.json')), titles = {};
  for (const x of Object.values(sv.types || sv)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t;
    const S = resolveStrings(id, 'sv', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'sv').instruction), sk = t.skillSentence && t.skillSentence.sv;
    ok(norm(S.title) === REG[id].title && S.title.length <= 70, `${id} title: ${S.title}`); ok(titles[REG[id].title] === 1, `${id} title used ${titles[REG[id].title]} times`);
    ok(new Set(ins).size === 3 && ins.join() === REG[id].lv.join(), `${id} level instructions`); ok(sk && sk.full.length >= 120 && sk.full.length <= 170, `${id} skill sentence ${sk && sk.full.length}`);
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng('1') }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.includes('sv'), `${id} prints another language`); }
  }
  let pages = 0; const clean = {};
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const seen = {}, pos = {}, sigs = [], at = []; let yes = 0, tfs = 0, m = '';
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5 * lv); if (w.bodyHtml !== b.bodyHtml || w.extraPages[0].bodyHtml !== b.extraPages[0].bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); m = p.mode; f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) { clean[id + '|' + lv] = b; const r = reads(REG[id].lv[lv - 1], p.parts['Så gör ni'] || ''); if (r) seen[r] = s; }
      if (s < 6) { sigs.push(b.bodyHtml + b.extraPages[0].bodyHtml); at.push(places(p)); }
      p.items.forEach((it) => { if (it.multi || !it.opts.length || it.kind === 'sort') return; const k = it.opts.length, i = it.opts.findIndex((o) => o.right); if (it.kind === 'tf') { tfs++; if (i === 0) yes++; } else if (!/^(ja|nej)$/.test(it.opts[0].w) && !/^l/.test(it.id)) (pos[k] = pos[k] || Array(k).fill(0))[i]++; });
    }
    ok(!Object.keys(seen).length, `${id} level ${lv}: ` + Object.entries(seen).slice(0, 4).map(([k, s]) => `${k} (seed ${s})`).join('; '));
    ok(new Set(sigs).size === sigs.length, `${id} level ${lv}: copies 1 to 5 repeat a page`);
    if (!OWN.includes(m) && !(SAMEKEY.includes(m) && lv === 3)) ok(at[0] !== at[1], `${id} level ${lv}: copies 1 and 2 have the same answer places`);
    if (SEEDS >= 200) { for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 200) ok(a.every((x) => Math.abs(x / n - 1 / k) < 0.09), `${id} level ${lv}: the right answer sits ${a.map((x) => Math.round(100 * x / n)).join('/')} %`); } if (tfs >= 200) ok(Math.abs(yes / tfs - 0.5) < 0.09, `${id} level ${lv}: ${Math.round(100 * yes / tfs)} % are true`); }
  }
  /* render */
  /* HEAD reads the printed heading and looks for a word that stands on two lines */
  const HEAD = (title, poison) => { const nb = (t) => t.replace(/[\s\u00A0\u200B\u00AD]+/g, ' ').trim(), els = [...document.querySelectorAll('body *')].filter((e) => nb(e.textContent) === nb(title) && e.getClientRects().length), h = els[els.length - 1]; if (!h) return 'no heading on the page'; if (poison) h.textContent = poison; const W = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); let t; while ((t = W.nextNode())) for (const m of t.data.matchAll(/[^\s\u00A0\u200B]+/g)) { const g = document.createRange(); g.setStart(t, m.index); g.setEnd(t, m.index + m[0].length); if (new Set([...g.getClientRects()].map((q) => Math.round(q.top / 6))).size > 1) return 'the heading breaks inside the word ' + m[0]; } return ''; };
  let shots = 0; if (!args.includes('--no-render')) {
    const puppeteer = require('puppeteer'), fs = require('fs'), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'svw1-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    try { for (const id of IDS) for (const lv of [1, 2, 3]) for (let s = 1; s <= SWEEP; s++) { const S = resolveStrings(id, 'sv', types[id]), w = withLevelInstruction(S, id, lv, 'sv'); try { const r = await renderInstance({ type: types[id], theme: null, difficulty: lv, locale: 'sv', strings: { title: w.title, instruction: w.instruction, ...(w.printTitle ? { printTitle: w.printTitle } : {}), source: 'locale' }, variant: s, page, outDir: OUT, baseName: 'x' }); shots++; const bad = [].concat(r.qa.lints || [], r.qa.verify || [], (await page.evaluate(HEAD, w.title)) || []); if (s === 1 && lv === 1 && id === 'G1-026' && !args.includes('--no-poison')) { const z = await page.evaluate(HEAD, w.title, 'nationaldagen\u00A0och\u00A0midsommar'); ok(/breaks/.test(z || ''), 'poison G1-026: a heading that breaks inside a word is not found (' + z + ')'); } ok(!bad.length, `${id} level ${lv} copy ${s}: ${JSON.stringify(bad).slice(0, 200)}`); } catch (e) { ok(false, `${id} level ${lv} copy ${s}: ${e.message.slice(0, 200)}`); } } } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
  }
  /* poison */
  let poisons = 0; if (!args.includes('--no-poison') && !ONLY.length) {
    const swap2 = (s, a, b) => s.split(a).join('\u0001').split(b).join(a).split('\u0001').join(b);
    const flip = (h, re) => { const x = h.match(re); if (!x) return h; return h.replace(x[0], x[0].replace(/data-c3-right="(\d)"/g, (_, d) => `data-c3-right="${d === '1' ? 0 : 1}"`)); };
    const first = (id, lv, fn, want, extraFn) => { const b = clean[id + '|' + lv]; if (!b) return ok(false, `poison ${id}: no page`); const e = b.extraPages[0].bodyHtml; const c = faults(b.bodyHtml, e).f, h = fn ? fn(b.bodyHtml) : b.bodyHtml, x = extraFn ? extraFn(e) : e, d = faults(h, x).f; poisons++; ok(!c.length, `poison ${id}: the clean page fails: ${c[0]}`); ok((h !== b.bodyHtml || x !== e) && d.some((q) => want.test(q)), `poison ${id} level ${lv} ${want}: not found (${d.slice(0, 2).join('; ')}${h === b.bodyHtml && x === e ? 'nothing changed' : ''})`); };
    const keyOf = (re) => (h) => { const k = [...h.matchAll(re)]; const set = (x, w) => x.replace(/data-c3-key="[^"]*"/, `data-c3-key="${w}"`); return k.length > 1 ? h.replace(k[0][0], set(k[0][0], k[1][1])).replace(k[1][0], set(k[1][0], k[0][1])) : h; };
    first('G1-951', 3, (h) => h.replace(/data-c3-key="(gran|tall|en)"/, (z, a) => `data-c3-key="${a === 'gran' ? 'tall' : 'gran'}"`), /differ|wrong:/);
    first('G1-951', 1, keyOf(/data-c3-item="v\d" data-c3-key="(\S+?)"/g), /wrong:/);
    first('G1-952', 2, (h) => h.replace('Alla fåglar', 'Inga fåglar').replace(/Tranor|Talgoxen|Skatan|Många flytt|Flyttf|På vintern/, 'Undulaten'), /no fact/);
    first('G1-642', 3, (h) => h.replace(/data-c3-opt="en sten"/, 'data-c3-opt="en ek"').replace(/data-c3-opt="en bred flotte"/, 'data-c3-opt="en ny flotte"'), /nobody has read/);
    first('G1-642', 3, (h) => flip(h, /data-c3-item="q1"[\s\S]*?(?=data-c3-item="q2")/), /stamp says|wrong:/);
    first('G1-767', 3, keyOf(/data-c3-item="n\d" data-c3-key="(\d)"/g), /out of order|does not name/);
    first('G1-766', 2, keyOf(/data-c3-item="n\d" data-c3-key="(\d)"/g), /out of order/);
    first('G1-953', 1, keyOf(/data-c3-item="b\d" data-c3-key="(\w)"/g), /is not at/);
    first('G1-017', 1, keyOf(/data-c3-item="b\d" data-c3-key="(\w)"/g), /is not at/);
    first('G1-019', 1, keyOf(/data-c3-item="b\d" data-c3-key="(\w)"/g), /is not at/);
    first('G1-022', 1, keyOf(/data-c3-item="b\d" data-c3-key="(\w)"/g), /is not at/);
    first('G1-027', 2, keyOf(/data-c3-item="b\d" data-c3-key="(\w)"/g), /is not at/);
    first('G3-872', 1, keyOf(/data-c3-item="b\d" data-c3-key="(\w)"/g), /is not at/);
    first('G1-852', 1, (h) => swap2(h, '>dörren<', '>mattan<'), /the map says|cannot be read/);
    first('G1-637', 1, (h) => h.replace(/(\d+) timmar/, (z, n) => `${Number(n) + 2} timmar`), /hours/);
    first('G1-637', 2, (h) => flip(h, /data-c3-item="q1"[\s\S]*?(?=data-c3-item="q2")/), /right answers|not/);
    first('G1-012', 2, (h) => h.replace('data-w1-own="pantstor"', 'data-w1-own="pantburk"'), /the money is/);
    first('G1-012', 2, (h) => h.replace(/data-c3-multi="1" data-c3-key="([01]+)"/, (z, k) => z.replace(k, k.split('').reverse().join('') === k ? '1' + k.slice(1).replace('1', '0') : k.split('').reverse().join(''))), /marks and the boxes/);
    first('G1-016', 2, (h) => h.replace(/data-c3-item="t05" data-c3-key="(\w)"/, (z, k) => z.replace(`key="${k}"`, `key="${k === 'K' ? 'S' : 'K'}"`)), /beat 6/);
    first('G1-898', 2, (h) => flip(h, /data-c3-item="l1"[\s\S]*?(?=data-c3-item="l2")/), /alike|right answers/);
    first('G1-898', 3, (h) => { const x = h.match(/data-c3-item="o1"[\s\S]*?(?=data-c3-item="o2")/)[0]; const r = [...x.matchAll(/data-c3-right="(\d)"/g)].map((q) => q[1]); let i = 0; const n = r.slice(1).concat(r[0]); return h.replace(x, x.replace(/data-c3-right="\d"/g, () => `data-c3-right="${n[i++]}"`)); }, /does not fit|stamp/);
    first('G1-028', 1, (h) => h.split('#1F6BB0').join('#1F6BB1'), /Swedish flag/);
    first('G1-018', 1, (h) => h.replace(/data-c3-opt="kudde"|data-c3-opt="lampa"|data-c3-opt="surfplatta"/, 'data-c3-opt="matsäck"'), /wrong:|twice/);
    first('G1-957', 2, (h) => h.replace('Kryssa tre', 'Kryssa fyra'), /heading says/);
    first('G1-957', 2, (h) => h.replace(/(data-c3-item="v\d" data-c3-key=")[^"]+"/, '$1gråsparv"').replace(/(data-c3-item="v2" data-c3-key=")[^"]+"/, '$1koltrast"'), /wrong:/);
    first('G1-014', 3, keyOf(/data-c3-item="w\d" data-c3-key="(\S+?)"/g), /wrong:/);
    first('G1-898', 1, (h) => h.replace('class="c3-num" data-dk-box>1<', 'class="c3-num" data-dk-box>0<').replace('class="c3-num" data-dk-box="">1<', 'class="c3-num">0<').replace(/(class="c3-num"[^>]*>)1</, '$10<'), /number 0/);
    first('G1-838', 1, (h) => h.replace('Alla', 'undefined').replace('Båda', 'undefined').replace('vill', 'undefined'), /hole/);
    first('G1-838', 1, (h) => h.replace('Kryssa', 'Kryssa \u{1F600}'), /emoji/);
    first('G1-026', 1, null, /same on both sides/, (e) => e.replace(/(?:bild|rad) \d – (\S+)/, '$1 – $1'));
    first('G1-835', 1, null, /two marks/, (e) => e.replace('kul pirr: ', 'kul pirr.: '));
    first('G1-768', 1, null, /two marks/, (e) => e.replace(/(fräser|morrar|öppen|spinner|benen|bakåt), /, '$1., '));
    first('G1-637', 3, (h) => h.replace(/<text[^>]*>1[4-9]<\/text>/g, ''), /the bars end/);
    { const how = 'Läs texten högt två gånger. Barnen kryssar.'; poisons++; ok(/says «Läs»/.test(reads('Läs texten. Vem gör det? Kryssa.', how)) && /does not say so/.test(reads('Vem gör det? Kryssa.', how)) && !reads('Lyssna på texten. Kryssa.', how), 'poison: «Läs» where the teacher reads aloud'); }
    first('G1-838', 1, null, /not whole/, (e) => e.replace(/(data-c3-teacher="1"[^>]*>)[^<]*</, '$1<'));
    first('G1-767', 2, null, /does not name|no key/, (e) => e.replace(/Jag [^<·]*/g, 'x'));
    first('G1-666', 2, (h) => { const x = h.match(/data-c3-item="r1"[\s\S]*?(?=data-c3-item="r2")/)[0]; return h.replace(x, x.replace(/data-c3-right="0"/, 'data-c3-right="1"')); }, /right boxes/);
  }
  /* no word tells the answer in the rows of statements (qa/_vf-words.js, 23 December 2026); the order in a row of four belongs to the kit, so no rule of rhythm here */
  { const v = require('./_vf-words.js').gate('wave-yfz-sv', { only: ONLY, rhythm: false, poison: !args.includes('--no-poison') }); ok(true); v.faults.forEach((x) => ok(false, x)); v.poisons.forEach(([name, found]) => { poisons++; ok(found, 'poison: not found: ' + name); }); }
  console.log(`verify-sv-world-1: ${pass} passed, ${fails.length} failed | ${IDS.length} types, ${pages} pages read, ${shots} rendered, ${poisons} poisons | ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, 60).forEach((f) => console.log('  FAIL ' + f.slice(0, 420))); process.exit(fails.length ? 1 : 0);
})();
