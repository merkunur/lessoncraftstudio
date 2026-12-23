#!/usr/bin/env node
/**
 * verify-sv-world-2.js: the gate of batch sv-world-2 (Swedish årskurs 2 in NO, teknik, SO and idrott, Daily Teaching System,
 * 2026-12-22): the 36 native pages of types/_shared/native/sv.world-2.js and the new types G2-016 to G2-036.
 *
 *   node qa/verify-sv-world-2.js [--seeds=400] [--sweep=5] [--no-render] [--no-poison] [--only=G2-016,...]
 *
 *   1  registry  every type loads and prints Swedish; the new ones refuse other languages; title at most 70 characters and used once
 *                in the Swedish strings; three different level instructions; skill sentence 120-170 characters
 *   2  pages     SEEDS seeds a level, read from the finished page and its page "Till läraren": every answer is judged by the facts
 *                written in THIS file (never by the bank); order numbers follow SEQ; letters and numbers stand where the thing is in
 *                the picture (PLACE; the provinces by their latitude and longitude); degrees are read from the drawn thermometer,
 *                hours from the blue squares, tones from the water in the bottles, mirrors from the torch and the star, the dance from
 *                its signs; money, ages, years and the rising land are worked out again; the key names the marked answers; the text
 *                is whole; copies 1 to 5 differ, copy 1 and 2 of a pair have other answer places
 *   3  tells     over the seeds every place holds the right answer in its share; "stämmer" and "stämmer inte" are even; where the
 *                answers are numbers the right one is not always the largest or the smallest
 *   4  render    SWEEP copies of every level through the type's own print check (behind the render slot)
 *   5  poison    each check must fail on a page made wrong for it, and be quiet on the same page untouched
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const cheerio = require('cheerio'), { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { NATIVE, NEW } = require(path.join(WG, 'types/_shared/native/_sv-world-2-pages.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 5)), ONLY = opt('only', '').split(',').filter(Boolean);
const REG = { ...NATIVE, ...NEW }, IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x));
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'sv' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });

/* ---------------------------------------------------------------- the facts, written here a second time and read one by one
 * kind|what is asked -> the answer~wrong answers that may stand beside it */
const FACTS = {
  vaccin: {
    "sort|nysa i armvecket": "stoppar smitta",
    "sort|dricka ur samma glas": "sprider smitta",
    "sort|nysa rakt ut": "sprider smitta",
    "sort|vara hemma när man är sjuk": "stoppar smitta",
    "sort|tvätta händerna med tvål": "stoppar smitta",
    "sort|få vaccin": "stoppar smitta",
    "sort|lägga den använda näsduken på bordet": "sprider smitta",
    "ask|Hur länge ska du tvätta händerna med tvål?": "minst 20 sekunder~5 sekunder/10 sekunder",
    "ask|Vad gör du när du behöver nysa?": "Jag nyser i armvecket.~Jag nyser i handen./Jag nyser rakt fram.",
    "ask|Du ska äta lunch. När tvättar du händerna?": "innan jag äter~när jag har ätit klart/bara om de ser smutsiga ut",
    "ask|Vad gör ett vaccin?": "Det lär kroppen att känna igen en sjukdom.~Det dödar bakterier i maten./Det gör att man aldrig blir förkyld.",
    "ask|Vad är minst?": "ett virus~en bakterie/ett sandkorn",
    "tf|Vaccin är till för den som redan är sjuk.": "stämmer inte~stämmer",
    "tf|Alla människor har bakterier på huden.": "stämmer~stämmer inte",
    "tf|Tvål och vatten tar bort bakterier från händerna.": "stämmer~stämmer inte",
    "tf|Alla bakterier är farliga.": "stämmer inte~stämmer",
    "tf|Man blir förkyld av våta strumpor.": "stämmer inte~stämmer",
    "tf|Många bakterier i tarmarna är nyttiga.": "stämmer~stämmer inte",
    "tf|Kallt väder gör att man inte kan smitta någon.": "stämmer inte~stämmer",
    "tf|Man kan ha bakterier på händerna fast de ser rena ut.": "stämmer~stämmer inte",
    "tf|Man kan se virus om man tittar noga.": "stämmer inte~stämmer",
    "tf|Man kan smitta andra genom att hosta.": "stämmer~stämmer inte",
  },
  skydda: {
    "match|Musiken är så hög att det gör ont.": "lägre volym",
    "match|Någon sågar med motorsåg.": "hörselkåpor",
    "match|Solen lyser starkt på snön.": "solglasögon",
    "match|Plåten i ugnen är het.": "grytvante",
    "match|Ni bygger och små flisor flyger.": "skyddsglasögon",
    "match|Du ska cykla till skolan.": "cykelhjälm",
    "tf|Jag har skyddsglasögon när jag slår i en spik.": "bra~inte bra",
    "tf|Jag skriker i min kompis öra.": "inte bra~bra",
    "tf|Jag smakar på något okänt i förrådet.": "inte bra~bra",
    "tf|Jag spänner hjälmen innan jag cyklar.": "bra~inte bra",
    "tf|Jag går till ett tyst rum när öronen är trötta.": "bra~inte bra",
    "tf|Jag sänker ljudet i hörlurarna.": "bra~inte bra",
    "tf|Jag petar i örat med en penna.": "inte bra~bra",
    "tf|Jag tittar rakt på solen en stund.": "inte bra~bra",
    "tf|Jag tar på mig solglasögon på skidturen.": "bra~inte bra",
    "tf|Jag har hörlurarna på högsta volym.": "inte bra~bra",
    "tf|Jag känner med handen om spisen är varm.": "inte bra~bra",
    "ask|Vad skyddar hörselkåporna?": "hörseln~synen/smaken",
    "ask|Vad skyddar hjälmen?": "huvudet och hjärnan~händerna/knäna",
    "ask|Vad skyddar grytvanten?": "huden på handen~öronen/ögonen",
    "ask|Vad skyddar solglasögonen?": "ögonen~öronen/näsan",
  },
  maabra: {
    "sort|bjuda in någon i leken": "kompisarna",
    "sort|berätta för en vuxen att man är orolig": "tankarna",
    "sort|borsta tänderna": "kroppen",
    "sort|röra på sig ute": "kroppen",
    "sort|dricka vatten": "kroppen",
    "sort|hjälpa någon som har ramlat": "kompisarna",
    "sort|måla det man känner": "tankarna",
    "sort|äta frukost": "kroppen",
    "sort|sova hela natten": "kroppen",
    "sort|ta det lugnt med en bok": "tankarna",
    "sort|lyssna på lugn musik": "tankarna",
    "sort|heja på någon annan": "kompisarna",
    "sort|trösta någon som är ledsen": "kompisarna",
    "sort|dela med sig av pennorna": "kompisarna",
    "sort|andas lugnt när man är arg": "tankarna",
  },
  naring: {
    "sort|gröt": "kolhydrater",
    "sort|kyckling": "protein",
    "sort|ost": "protein",
    "sort|bröd": "kolhydrater",
    "sort|ägg": "protein",
    "sort|ris": "kolhydrater",
    "sort|pasta": "kolhydrater",
    "sort|fisk": "protein",
    "sort|paprika": "vitaminer",
    "sort|blåbär": "vitaminer",
    "sort|morot": "vitaminer",
    "sort|apelsin": "vitaminer",
    "ask|Vad behöver skelettet och tänderna mycket av?": "kalcium~socker/salt",
    "ask|Varför äter vi mat av olika slag?": "Olika mat ger kroppen olika saker.~All mat ger kroppen samma sak./Kroppen behöver bara en sak.",
    "ask|Du dricker inte mjölk. Var kan du också få kalcium?": "i berikad havredryck~i vanligt vatten/i äppeljuice",
    "ask|Vilken mat har mycket kalcium?": "mjölk och yoghurt~ris och pasta/morot och äpple",
    "ask|Vad ger kolhydraterna i brödet dig?": "energi~kalcium/vatten",
    "ask|Var finns det mycket protein?": "i kött och tofu~i äpple och gurka/i saft och honung",
  },
  smalta: {
    "match|choklad": "smält choklad",
    "match|smör": "smält smör",
    "match|is": "vatten",
    "match|stearin": "smält stearin",
    "ask|Vad händer med isen i ett varmt rum?": "Den smälter till vatten.~Den stelnar mer./Den blir större.",
    "ask|Vad gör stearinet när ljuset har slocknat?": "Det stelnar igen.~Det smälter mer./Det blir till vatten.",
    "ask|Vad händer med den smälta chokladen i kylen?": "Den stelnar.~Den kokar./Den blir till vatten.",
    "ask|Vad händer med smöret i det varma vattenbadet?": "Det smälter.~Det stelnar./Det försvinner.",
    "tf|Smör smälter när det blir varmt.": "stämmer~stämmer inte",
    "tf|Allt som blir varmt smälter.": "stämmer inte~stämmer",
    "tf|Smält smör stelnar när man värmer det.": "stämmer inte~stämmer",
    "tf|Is smälter snabbast i frysen.": "stämmer inte~stämmer",
    "tf|Smält choklad är inte choklad längre.": "stämmer inte~stämmer",
    "tf|Vatten kan bli till is.": "stämmer~stämmer inte",
    "tf|Choklad blir fast igen när den blir kall.": "stämmer~stämmer inte",
    "tf|Is, smör och choklad kan smälta och stelna flera gånger.": "stämmer~stämmer inte",
    "sort|ett ägg som har kokat": "nej",
    "sort|vatten som fryser till is": "ja",
    "sort|ved som har brunnit": "nej",
    "sort|bröd som har gräddats i ugnen": "nej",
    "sort|stearin som smälter i ljuset": "ja",
    "sort|is som smälter": "ja",
    "sort|smör som smälter i pannan": "ja",
    "sort|papper som har brunnit upp": "nej",
    "sort|en pannkaka som är stekt": "nej",
    "sort|choklad som smälter i skålen": "ja",
  },
  termo: {
    "ask|Vilket är varmast?": "8 grader~minus 18 grader/0 grader",
    "ask|Vilket är kallast?": "minus 12 grader~minus 2 grader/2 grader",
    "ask|Vid hur många grader fryser vatten till is?": "0 grader~10 grader/20 grader",
    "ask|Hur kallt är det ungefär i frysen?": "minus 18 grader~18 grader/4 grader",
  },
  spegel: {
    "tf|En blank sked kan också spegla ljus.": "stämmer~stämmer inte",
    "tf|Spegeln skickar ljuset åt ett nytt håll.": "stämmer~stämmer inte",
    "tf|Spegeln gör eget ljus.": "stämmer inte~stämmer",
    "tf|Ljuset går rakt fram tills det träffar något.": "stämmer~stämmer inte",
    "tf|Ljuset stannar inne i spegeln.": "stämmer inte~stämmer",
    "tf|Vänder man på spegeln går ljuset åt ett annat håll.": "stämmer~stämmer inte",
    "tf|Ljus kan gå rakt igenom en tjock bok.": "stämmer inte~stämmer",
    "tf|Ett svart papper speglar bättre än en spegel.": "stämmer inte~stämmer",
  },
  burk: {
    "pick|Snöret hänger ner.": "nej",
    "pick|Snöret rör vid stolen.": "nej",
    "pick|Snöret är spänt.": "ja",
    "tf|En pratar och en lyssnar, sedan byter man.": "stämmer~stämmer inte",
    "tf|Ljudet går bara genom luften mellan muggarna.": "stämmer inte~stämmer",
    "tf|Man hör bäst när snöret hänger löst.": "stämmer inte~stämmer",
    "tf|Muggens botten skakar när någon pratar.": "stämmer~stämmer inte",
    "tf|Det finns batterier i muggen.": "stämmer inte~stämmer",
    "tf|Ljudet går genom det spända snöret.": "stämmer~stämmer inte",
    "tf|Snöret skakar lite när du pratar i muggen.": "stämmer~stämmer inte",
    "tf|Man hör bäst när någon håller i mitten av snöret.": "stämmer inte~stämmer",
  },
  ljud: {
    "sort|en mus som tassar": "tyst",
    "sort|en motorsåg": "starkt",
    "sort|en borrmaskin": "starkt",
    "sort|en klocka som tickar": "tyst",
    "sort|en ambulans med siren": "starkt",
    "sort|löv som prasslar": "tyst",
    "sort|en katt som spinner": "tyst",
    "sort|musik på en konsert": "starkt",
    "sort|en viskning": "tyst",
    "sort|någon som slår hårt på en trumma": "starkt",
    "ask|Hur blir ett ljud när du går längre bort?": "svagare~starkare/likadant",
    "ask|Du har varit på en konsert. Vad behöver öronen?": "tyst vila~starkare musik/hörlurar",
    "ask|Det piper i öronen länge. Vad gör du?": "Jag berättar för en vuxen.~Jag höjer musiken./Jag petar i örat.",
    "ask|Du ska vara nära en motorsåg. Vad har du på dig?": "hörselkåpor~solglasögon/grytvantar",
  },
  luftljud: {
    "sort|trumma": "slå eller knäppa",
    "sort|trombon": "blåsa",
    "sort|trumpet": "blåsa",
    "sort|gitarr": "slå eller knäppa",
    "sort|visselpipa": "blåsa",
    "sort|piano": "slå eller knäppa",
    "sort|harpa": "slå eller knäppa",
    "sort|flöjt": "blåsa",
    "sort|xylofon": "slå eller knäppa",
    "sort|grässtrå": "blåsa",
    "tf|Flaskan låter bäst när den är full med vatten.": "stämmer inte~stämmer",
    "tf|Det är luften i flöjten som låter när du blåser.": "stämmer~stämmer inte",
    "tf|Luften i flaskan börjar skaka när du blåser.": "stämmer~stämmer inte",
    "tf|Trumman låter för att man blåser i den.": "stämmer inte~stämmer",
    "tf|När du visslar är det luft som låter.": "stämmer~stämmer inte",
    "tf|Luft kan inte ge något ljud.": "stämmer inte~stämmer",
    "tf|Fingrarna på flöjtens hål ändrar tonen.": "stämmer~stämmer inte",
    "tf|Man måste slå på flöjten för att få ljud.": "stämmer inte~stämmer",
  },
  material: {
    "match|vante": "ull",
    "match|planka": "trä",
    "match|bälte": "läder",
    "match|nyckel": "metall",
    "match|dricksglas": "glas",
    "match|mugg": "plast",
    "sort|en nalle": "mjukt",
    "sort|en sten": "hårt",
    "sort|ett hammarhuvud": "hårt",
    "sort|en tygbit": "mjukt",
    "sort|ett dricksglas": "hårt",
    "sort|en ullvante": "mjukt",
    "sort|en strumpa": "mjukt",
    "sort|en planka": "hårt",
    "sort|en nyckel": "hårt",
    "sort|en halsduk": "mjukt",
    "ask|Det är segt och böjligt. Det kommer från djurens hud.": "läder~trä/metall",
    "ask|Det är lätt och tål vatten. Det görs i en fabrik, ofta av olja.": "plast~trä/ull",
    "ask|Det kommer från ett träd. Man kan såga i det.": "trä~läder/glas",
    "ask|Det är mjukt och varmt. Det kommer från får.": "ull~metall/plast",
    "ask|Det är genomskinligt och kan gå i bitar.": "glas~ull/läder",
    "ask|Det är hårt, blankt och känns kallt. En magnet kan fästa på vissa sorter.": "metall~trä/ull",
  },
  tyg: {
    "ask|Droppen ligger kvar som en kula på tyget. Hur är tyget?": "Det håller vatten ute.~Det suger upp vatten./Det är genomblött.",
    "ask|Varför torkar vi händerna på en handduk av bomull?": "Bomull suger upp vatten.~Bomull är hårt./Bomull håller vatten ute.",
    "ask|Vad ska vara lika för alla bitar i provet?": "antalet droppar~färgen på biten/vem som gissar",
    "ask|Droppen försvinner in i tyget. Hur är tyget?": "Det suger upp vatten.~Det håller vatten ute./Det är av plast.",
    "ask|Det regnar hela dagen. Vad tar du på dig ytterst?": "en jacka av galon~en tröja av bomull/en stickad kofta",
  },
  verktyg: {
    "match|skruvmejsel": "dra åt en skruv",
    "match|täljkniv": "vässa en pinne",
    "match|såg": "dela en planka",
    "match|tång": "hålla fast eller dra ut något",
    "match|hammare": "slå i en spik",
    "match|måttband": "mäta hur långt något är",
    "pick|kniven är i slidan": "ja",
    "pick|springer med saxen": "nej",
    "pick|går och täljer mot sig": "nej",
    "pick|plankan sitter fast": "ja",
    "pick|sitter och täljer bort från sig": "ja",
    "tf|Jag täljer när jag går.": "inte säkert~säkert",
    "tf|Jag täljer mot min tumme.": "inte säkert~säkert",
    "tf|Jag sitter ner när jag täljer.": "säkert~inte säkert",
    "tf|Jag springer med sågen i handen.": "inte säkert~säkert",
    "tf|Jag har skyddsglasögon när jag slår i spik.": "säkert~inte säkert",
    "tf|Jag håller fingret under hammaren.": "inte säkert~säkert",
    "tf|Jag lägger tillbaka verktyget när jag är klar.": "säkert~inte säkert",
    "tf|Jag kastar kniven till min kompis.": "inte säkert~säkert",
    "tf|Jag lägger kniven på golvet utan slida.": "inte säkert~säkert",
    "tf|Jag täljer bort från kroppen.": "säkert~inte säkert",
    "tf|Kniven ligger i slidan när jag går.": "säkert~inte säkert",
    "tf|Plankan sitter fast när jag sågar.": "säkert~inte säkert",
  },
  byggom: {
    "tf|Bygge 2 väger lika mycket som bygge 1.": "stämmer~stämmer inte",
    "tf|Klossarna blir andra klossar i bygge 2.": "stämmer inte~stämmer",
    "tf|Man måste köpa nya klossar till varje bygge.": "stämmer inte~stämmer",
    "tf|Tar man isär tornet finns alla klossar kvar.": "stämmer~stämmer inte",
    "tf|Ett högt torn väger mer än en låg mur av samma klossar.": "stämmer inte~stämmer",
    "tf|Samma klossar kan bli olika saker.": "stämmer~stämmer inte",
    "tf|Klossarna är lika många hela tiden.": "stämmer~stämmer inte",
    "tf|Klossarna blir fler när man bygger högt.": "stämmer inte~stämmer",
  },
  krasse: {
    "pick|kruka C": "nej",
    "pick|kruka D": "nej",
    "pick|kruka A": "ja",
    "pick|kruka B": "nej",
    "ask|Vad är olika mellan kruka A och kruka B?": "vattnet~ljuset/fröna",
    "ask|Vad är olika mellan kruka A och kruka C?": "ljuset~vattnet/jorden",
    "ask|Vad ska vara lika i alla fyra krukorna?": "jorden och krassen~ljuset och vattnet/bara vattnet",
    "ask|Vilka krukor jämför du för att se om krassen behöver ljus?": "A och C~A och B/A och D",
    "ask|Vilka krukor jämför du för att se om krassen behöver vatten?": "A och B~A och C/B och C",
  },
  ang: {
    "match|#pflanze-loewenzahn": "maskros",
    "match|#pflanze-wiesenglockenblume": "blåklocka",
    "match|#midsommarblomster": "midsommarblomster",
    "match|#pflanze-rotklee": "rödklöver",
    "match|#pflanze-margerite": "prästkrage",
    "match|#pflanze-hahnenfuss": "smörblomma",
    "match|prästkrage": "Blomman är vit runt om och gul i mitten.",
    "match|midsommarblomster": "Blomman är lila. Den blommar runt midsommar.",
    "match|blåklocka": "Blommorna är blå och ser ut som små klockor.",
    "match|rödklöver": "Blomman är en rund, rosaröd boll.",
    "match|smörblomma": "Blomman är gul och blank med fem blad.",
    "match|maskros": "Blomman är gul. Sedan blir den en lätt, grå boll.",
    "ask|Varför är blommorna på ängen viktiga för bin?": "De ger bina mat.~De ger bina värme./De ger bina ljus.",
    "ask|Du plockar en bukett prästkragar. Hur gör du?": "Jag lämnar många kvar.~Jag tar alla./Jag tar rötterna också.",
    "ask|En blomma är fridlyst. Vad gör du?": "Jag tittar men låter den stå.~Jag plockar bara tre stycken./Jag gräver upp den.",
    "ask|Vilken blomma ser ut som en liten klocka?": "blåklockan~maskrosen/rödklövern",
    "ask|Vilken blomma blir en grå boll med frön?": "maskrosen~blåklockan/prästkragen",
    "art|#pflanze-wiesenglockenblume": "blåklocka",
    "art|#midsommarblomster": "midsommarblomster",
    "art|#pflanze-loewenzahn": "maskros",
    "art|#pflanze-rotklee": "rödklöver",
    "art|#pflanze-margerite": "prästkrage",
    "art|#pflanze-hahnenfuss": "smörblomma",
  },
  kickbike: {
    "pick|åker om en kompis": "nej",
    "pick|provar bromsen": "ja",
    "pick|spänner hjälmen": "ja",
    "pick|tar av skorna": "nej",
    "tf|Jag åker barfota.": "nej~ja",
    "tf|Vi åker en i taget på banan.": "ja~nej",
    "tf|Jag håller båda händerna på styret.": "ja~nej",
    "tf|Vi åker två på samma kickbike.": "nej~ja",
    "tf|Jag övar på en väg med bilar.": "nej~ja",
    "tf|Jag spänner hjälmen under hakan.": "ja~nej",
    "tf|Jag åker tätt bakom en kompis.": "nej~ja",
    "tf|Jag provar bromsen innan jag åker.": "ja~nej",
    "tf|Jag låter hjälmen hänga på styret.": "nej~ja",
    "tf|Jag tittar framåt.": "ja~nej",
  },
  orientera: {
    "tf|Vi går tillsammans och stannar innanför gränsen.": "stämmer~stämmer inte",
    "tf|Gul färg på kartan betyder vatten.": "stämmer inte~stämmer",
    "tf|Norr är alltid där solen står.": "stämmer inte~stämmer",
    "tf|På en orienteringskarta är vatten blått.": "stämmer~stämmer inte",
    "tf|Jag vänder kartan så att den stämmer med marken.": "stämmer~stämmer inte",
    "tf|Vid varje kontroll sitter en skärm i orange och vitt.": "stämmer~stämmer inte",
    "tf|Jag går vidare själv om min kompis stannar.": "stämmer inte~stämmer",
    "tf|Jag tar med mig skärmen hem.": "stämmer inte~stämmer",
    "tf|Kartan visar marken sedd från sidan.": "stämmer inte~stämmer",
    "tf|Vit färg på kartan betyder skog.": "stämmer~stämmer inte",
  },
  overens: {
    "tf|Vi skrattar åt den som säger fel.": "nej~ja",
    "tf|Vi får tycka olika.": "ja~nej",
    "tf|Alla får vara med i leken.": "ja~nej",
    "tf|Pojkarna bestämmer på rasten.": "nej~ja",
    "tf|Vi hjälper den som ber om hjälp.": "ja~nej",
    "tf|Bara de snabba får vara med.": "nej~ja",
    "tf|Den som tycker annorlunda får gå.": "nej~ja",
    "tf|Vi lyssnar på varandra.": "ja~nej",
    "tf|Vi säger förlåt när vi har gjort fel.": "ja~nej",
    "tf|Vi väntar på vår tur.": "ja~nej",
    "tf|Den som pratar högst bestämmer.": "nej~ja",
    "ask|Du och Tova tycker olika. Vad säger du?": "Jag tycker inte som du, men berätta.~Du har fel./Tyst, nu bestämmer jag.",
    "ask|Klassen ska välja en lek. Vad är rättvist?": "Alla får säga vad de tycker.~Den längsta bestämmer./De två första i kön bestämmer.",
    "ask|Någon har en annan åsikt än du. Vad gör du?": "Jag lyssnar till slut.~Jag går därifrån./Jag pratar högre.",
    "ask|Vad är en åsikt?": "det som jag tycker~det som alla måste tycka/det som är förbjudet",
  },
  lagar: {
    "sort|Vi ställer undan tallriken efter maten.": "regel i skolan",
    "sort|Alla i bilen ska ha bälte.": "lag för alla",
    "sort|Man får inte slänga skräp i naturen.": "lag för alla",
    "sort|Skorna ska stå i hallen.": "regel i skolan",
    "sort|Barn i Sverige ska gå i skolan.": "lag för alla",
    "sort|Bollen ska tillbaka i lådan efter rasten.": "regel i skolan",
    "sort|Vi läser tyst efter lunchen.": "regel i skolan",
    "sort|Ingen får slå ett barn.": "lag för alla",
    "sort|Barn under 15 år ska ha hjälm när de cyklar.": "lag för alla",
    "sort|Vi räcker upp handen.": "regel i skolan",
    "ask|Vem bestämmer reglerna i ett klassrum?": "läraren och klassen~riksdagen/polisen",
    "ask|Vem gäller en lag för?": "alla i landet~bara barn/bara klassen",
    "ask|Vem bestämmer Sveriges lagar?": "riksdagen~skolans rektor/kungen",
    "match|cykelhjälm": "Huvudet skyddas om du ramlar.",
    "match|bilbälte": "Du sitter kvar om bilen krockar.",
    "match|inget skräp i naturen": "Djur och människor skadar sig inte.",
    "match|gå i skolan": "Alla barn får lära sig saker.",
  },
  van: {
    "tf|En vän håller sina löften.": "ja~nej",
    "tf|En vän viskar om dig.": "nej~ja",
    "tf|En vän skrattar när du ramlar.": "nej~ja",
    "tf|En vän lyssnar när du berättar.": "ja~nej",
    "tf|En vän säger att du måste välja bort andra.": "nej~ja",
    "tf|En vän blir glad när det går bra för dig.": "ja~nej",
    "tf|En vän låter dig vara med.": "ja~nej",
    "tf|En vän lånar saker utan att fråga.": "nej~ja",
    "tf|En vän knuffas för att få komma först.": "nej~ja",
    "tf|En vän säger förlåt.": "ja~nej",
    "tf|En vän tröstar när du är ledsen.": "ja~nej",
    "ask|Två kompisar vill leka var sin lek. Vad kan de göra?": "leka båda lekarna, först den ena och sedan den andra~bråka tills en ger sig/sluta vara vänner",
    "ask|Du råkade säga ett elakt ord till Omar. Vad lagar vänskapen?": "Jag säger förlåt och frågar hur han mår.~Jag väntar tills han glömmer./Jag säger att det var ett skämt.",
    "ask|Du och Lova vill inte alltid leka samma sak. Är ni vänner ändå?": "Ja, vänner får vilja olika.~Nej, vänner tycker lika./Nej, då får ni byta vänner.",
    "ask|Nova sa förlåt, men du är fortfarande ledsen. Vad säger du?": "Tack. Jag behöver en liten stund.~Du får aldrig leka med mig./Det gör inget, fast det gör ont.",
  },
  jagbud: {
    "tf|Jag blir ledsen när jag aldrig får vara med.": "ja~nej",
    "tf|Du förstör alltid allt.": "nej~ja",
    "tf|Du lyssnar dåligt på mig.": "nej~ja",
    "tf|Jag behöver lite lugn och ro.": "ja~nej",
    "tf|Du är taskig.": "nej~ja",
    "tf|Jag vill att vi turas om.": "ja~nej",
    "tf|Jag blir trött när det är högt ljud.": "ja~nej",
    "tf|Det är ditt fel.": "nej~ja",
    "tf|Du är så dum.": "nej~ja",
    "tf|Jag blir arg när någon tar min penna.": "ja~nej",
    "tf|Jag blir rädd när du skriker.": "ja~nej",
    "ask|Tova viskar om dig. Vad är ett jag-budskap?": "Jag blir ledsen när du viskar.~Du är falsk./Du är ingen att lita på.",
    "ask|Lo tar din boll. Vad är ett jag-budskap?": "Jag blir arg när du tar bollen.~Du är en tjuv./Du tar mina saker.",
    "ask|Det är för högt ljud i klassrummet. Vad är ett jag-budskap?": "Jag behöver mer lugn.~Ni är hemska./Du låter värst.",
    "ask|Din kompis kommer för sent. Vad är ett jag-budskap?": "Jag blir orolig när du inte kommer.~Du kan inte klockan./Du kommer alltid för sent.",
  },
  skvallra: {
    "sort|Någon klättrar på skolans tak.": "berätta för en vuxen",
    "sort|Elis sitter på en annan stol än i går.": "låt det vara",
    "sort|Omar har målat en blå sol.": "låt det vara",
    "sort|Någon hotar en kompis på nätet.": "berätta för en vuxen",
    "sort|Sixten hoppade över en rad i boken.": "låt det vara",
    "sort|En liten pojke gråter och har slagit huvudet.": "berätta för en vuxen",
    "sort|Någon säger: ”Du får inte berätta det här för någon.” Det känns fel.": "berätta för en vuxen",
    "sort|Vera har två olika strumpor.": "låt det vara",
    "sort|Någon hittar en burk med tabletter på gården.": "berätta för en vuxen",
    "sort|Ett barn blir knuffat varje rast.": "berätta för en vuxen",
    "sort|Lova tog två knäckebröd.": "låt det vara",
    "ask|En kompis har ont och ber dig hålla tyst. Vad gör du?": "Jag berättar för en vuxen.~Jag håller tyst./Jag berättar för alla i klassen.",
    "ask|Vad ska du göra om en vuxen inte lyssnar?": "berätta för en annan vuxen~hålla tyst/vänta till nästa vecka",
    "ask|Någon har fel färg på sin sol. Vad gör du?": "Jag låter det vara.~Jag säger det till läraren./Jag säger det till hela klassen.",
    "ask|Vad betyder det att skvallra?": "att säga något bara för att någon ska få skäll~att be om hjälp/att prata med en vuxen",
  },
  natvett: {
    "ask|”Ge mig ditt lösenord, så får du guld i spelet.”": "Nej. Lösenordet är hemligt.~Jag ger halva lösenordet./Jag byter mot ett annat lösenord.",
    "ask|”Jag är också åtta. Ska vi ses i parken?”": "Nej. Jag berättar för en vuxen.~Ja, om det är nära./Ja, om jag tar med en kompis.",
    "ask|”Berätta inte för någon att vi skriver.”": "Jag berättar för en vuxen direkt.~Jag lovar att vara tyst./Jag tar bort allt och säger inget.",
    "ask|”Vad heter du och var bor du?”": "Jag svarar inte. Jag visar en vuxen.~Jag skriver min adress./Jag skriver bara gatan.",
    "ask|”Skicka en bild på dig!”": "Nej. Jag visar en vuxen.~Jag skickar en gammal bild./Jag skickar en bild på min kompis.",
    "ask|”Du är sämst! Ingen gillar dig.”": "Jag sparar det och visar en vuxen.~Jag skriver något ännu värre./Jag tänker att det är sant.",
    "tf|Det är aldrig ditt fel om någon är elak på nätet.": "stämmer~stämmer inte",
    "tf|Alla på nätet säger sin riktiga ålder.": "stämmer inte~stämmer",
    "tf|En bästa kompis ska få ditt lösenord.": "stämmer inte~stämmer",
    "tf|En vuxen på nätet kan låtsas vara ett barn.": "stämmer~stämmer inte",
    "tf|Man får lägga ut vilka bilder man vill på andra.": "stämmer inte~stämmer",
    "tf|Ett lösenord är hemligt för kompisar också.": "stämmer~stämmer inte",
    "tf|Man bör svara även den man inte känner.": "stämmer inte~stämmer",
    "tf|Man frågar innan man lägger ut en bild på en kompis.": "stämmer~stämmer inte",
    "tf|Man får skäll om man visar en vuxen.": "stämmer inte~stämmer",
    "tf|Man kan blockera någon som är elak.": "stämmer~stämmer inte",
  },
  modell: {
    "match|#asen": "ås",
    "match|#fjall": "fjäll",
    "match|#oo": "ö",
    "match|#dal": "dal",
    "match|#slatt": "slätt",
    "match|#sjo": "sjö",
    "match|sjö": "Vatten med land runt om.",
    "match|slätt": "Platt och öppen mark.",
    "match|ås": "Lång och smal höjd av grus och sand.",
    "match|fjäll": "Högt berg. Högst upp växer inga träd.",
    "match|dal": "Låg mark mellan två höjder.",
    "match|ö": "Land med vatten runt om.",
    "ask|Du öser upp sand till en lång och smal höjd. Vad bygger du?": "en ås~en sjö/en dal",
    "ask|Var rinner en bäck i din modell?": "från fjället ner i dalen~från dalen upp på fjället/uppe på åsen",
    "ask|Du gör en grop och häller i vatten. Vad bygger du?": "en sjö~ett fjäll/en slätt",
    "ask|Det är land i mitten och vatten runt om. Vad är det?": "en ö~en sjö/en ås",
    "ask|Vad är en modell av ett landskap?": "något stort som man bygger i liten storlek~något litet som man bygger i stor storlek/en platt teckning på ett papper",
  },
  tid: {
    "sort|När jag blir vuxen ska jag resa.": "framtid",
    "sort|Förra veckan var jag sjuk.": "dåtid",
    "sort|Nästa år ska jag börja trean.": "framtid",
    "sort|Jag går i tvåan nu.": "nutid",
    "sort|I går åt vi soppa.": "dåtid",
    "sort|När mormor var liten hade hon inte mobil.": "dåtid",
    "sort|I morgon ska vi baka.": "framtid",
    "sort|I morse regnade det.": "dåtid",
    "sort|I kväll ska jag titta på film.": "framtid",
    "sort|Vi har lektion just nu.": "nutid",
    "sort|Just nu läser jag en mening.": "nutid",
    "sort|Jag är åtta år nu.": "nutid",
    "sort|Jag gick på förskolan när jag var fyra.": "dåtid",
    "sort|Nu sitter jag på en stol.": "nutid",
    "sort|I somras badade jag i sjön.": "dåtid",
    "sort|På lördag ska jag träffa farfar.": "framtid",
    "fill|Nu springer jag. I går": "sprang jag",
    "fill|Nu sjunger jag. I går": "sjöng jag",
    "fill|Nu simmar jag. I går": "simmade jag",
    "fill|Nu ritar jag. I går": "ritade jag",
    "fill|Nu skriver jag. I går": "skrev jag",
    "fill|Nu äter jag. I går": "åt jag",
    "fill|Nu läser jag. I går": "läste jag",
    "fill|Nu leker jag. I går": "lekte jag",
    "fill|I går simmade jag. I morgon": "ska jag simma",
    "fill|I går lekte jag. I morgon": "ska jag leka",
    "fill|I går läste jag. I morgon": "ska jag läsa",
    "fill|I går sprang jag. I morgon": "ska jag springa",
    "fill|I går sjöng jag. I morgon": "ska jag sjunga",
    "fill|I går ritade jag. I morgon": "ska jag rita",
    "fill|I går åt jag. I morgon": "ska jag äta",
    "fill|I går skrev jag. I morgon": "ska jag skriva",
  },
  teknik: {
    "match|telefon med vev": "mobil",
    "match|tjock tv": "platt tv",
    "match|brev": "sms",
    "match|kassettband": "musik i mobilen",
    "match|ångtåg": "eltåg",
    "sort|docka": "leka",
    "sort|häst": "resa",
    "sort|telefon med vev": "prata och skriva",
    "sort|sms": "prata och skriva",
    "sort|vykort": "prata och skriva",
    "sort|tv-spel": "leka",
    "sort|ångtåg": "resa",
    "sort|brev": "prata och skriva",
    "sort|domino": "leka",
    "sort|eltåg": "resa",
    "sort|snurra": "leka",
    "sort|cykel": "resa",
    "ask|Var får ett eltåg sin kraft?": "från ledningen ovanför tåget~från kol i en ugn/från bensin i en tank",
    "ask|När var kassettband vanligast?": "för ungefär 40 år sedan~för 5 år sedan/för 200 år sedan",
    "ask|Vad driver ett ångtåg?": "ånga från kokande vatten~el från en ledning/ett stort batteri",
    "ask|Vad är likadant med brev och sms?": "Man skickar ord till någon.~Man behöver frimärke./Man behöver ström.",
    "ask|Vad är snabbast?": "ett sms~ett brev/ett vykort",
  },
  gora: {
    "ask|Vad gör en producent?": "gör en vara~köper en vara/slänger en vara",
    "ask|Vad gör en konsument?": "köper och använder en vara~odlar en vara/bygger en affär",
    "ask|Mjöl blir bröd. Vem är producent av brödet?": "bagaren~den som äter brödet/den som säljer brödet i affären",
    "ask|Bonden köper en ny mössa. Vad är bonden då?": "konsument~producent/säljare",
    "sort|Någon sätter prislappar i butiken.": "säljer",
    "sort|Snickaren bygger en stol.": "gör",
    "sort|Skolan betalar för nya böcker.": "köper",
    "sort|Fabriken tillverkar pennor.": "gör",
    "sort|Nova lägger ett äpple i korgen och betalar.": "köper",
    "sort|Farmor betalar för en ny lampa.": "köper",
    "sort|Någon tar betalt för blommor på torget.": "säljer",
    "sort|Skräddaren syr en jacka.": "gör",
    "sort|Bagaren bakar bullar.": "gör",
    "sort|Pappa betalar för mjölk.": "köper",
    "sort|Någon står i kassan i affären.": "säljer",
    "sort|Någon tar betalt för korv i kiosken.": "säljer",
    "sort|Bonden odlar potatis.": "gör",
  },
  reklam: {
    "sort|Skylten visar nödutgången.": "inte reklam",
    "sort|”Kalles favoritspel. Han får pengar för att visa det.”": "reklam",
    "sort|”Solsaft: köp två, betala för en!”": "reklam",
    "sort|Sagan handlar om ett troll.": "inte reklam",
    "sort|”Köp Blixtbilen innan den tar slut!”": "reklam",
    "sort|”I morgon blir det regn.”": "inte reklam",
    "sort|Kartan visar vägen till badet.": "inte reklam",
    "sort|”Skorna som alla vill ha!”": "reklam",
    "sort|Biblioteket har öppet till klockan 18.": "inte reklam",
    "sort|”Köp Kraftkakan! Då blir du starkast!”": "reklam",
    "ask|Vad ska man kunna se på reklam?": "att det är reklam~att den är sann/att den är för barn",
    "ask|Någon får pengar för att visa ett spel i en film. Vad är det?": "reklam~en nyhet/en saga",
    "ask|Vad vill reklamen?": "att du ska köpa något~att du ska sova gott/att du ska lära dig läsa",
    "ask|En reklam säger: ”Du blir starkast av kakan.” Vad tänker du?": "Det stämmer nog inte.~Då måste jag köpa den./Kakan gör musklerna större.",
    "match|”Då blir du starkast!”": "lovar för mycket",
    "match|”Alla vill ha dem!”": "säger att alla andra har",
    "match|”Köp två, betala för en!”": "lockar med lågt pris",
    "match|”Snart är den slut!”": "vill att du ska ha bråttom",
  },
  loppis: {
    "ask|Hur bestämmer klassen vad pengarna går till?": "Vi röstar.~Den som sålde mest bestämmer./Den som är äldst bestämmer.",
    "ask|Ingen köper muggen för 10 kronor. Vad kan ni göra?": "sänka priset~höja priset/ta bort skylten",
    "ask|Vad gör ni innan ni säljer en sak hemifrån?": "frågar hemma~gömmer den/lovar bort den",
  },
  buss: {
    "pick|stå stilla en bit från vägen": "ja",
    "pick|hålla i sig": "ja",
    "pick|knuffas vid bussen": "nej",
    "tf|Jag väntar tills bussen har åkt innan jag går över vägen.": "ja~nej",
    "tf|Jag springer över vägen framför bussen.": "nej~ja",
    "tf|Ryggsäcken står på golvet framför mig.": "ja~nej",
    "tf|Jag har reflex på jackan när det är mörkt.": "ja~nej",
    "tf|Jag tar på bältet om det finns.": "ja~nej",
    "tf|Jag går ut på vägen för att se om bussen kommer.": "nej~ja",
    "tf|Jag väntar tills bussen har stannat.": "ja~nej",
    "tf|Jag pratar med föraren medan bussen kör.": "nej~ja",
    "tf|Jag leker kull vid hållplatsen.": "nej~ja",
    "tf|Jag står upp fast det finns en ledig plats.": "nej~ja",
    "ask|Bussen är sen. Vad gör du?": "Jag väntar på hållplatsen.~Jag går längs vägen./Jag åker med någon jag inte känner.",
    "ask|Du går av bussen och ska över vägen. Vad gör du?": "Jag väntar tills bussen har åkt.~Jag går framför bussen./Jag går tätt bakom bussen.",
    "ask|Varför är det farligt att gå framför bussen?": "Bilförarna ser mig inte.~Då blir bussen försenad./Då kommer jag för sent.",
    "ask|Din mössa blåser ut på vägen. Vad gör du?": "Jag ber en vuxen om hjälp.~Jag springer efter den./Jag kryper fram till den.",
  },
  eld: {
    "sort|grilla korv med en vuxen": "nytta",
    "sort|en handduk på en varm spis": "fara",
    "sort|ett ljus nära gardinen": "fara",
    "sort|värma huset med en kamin": "nytta",
    "sort|barn som leker med tändstickor": "fara",
    "sort|lysa upp när det är mörkt": "nytta",
    "sort|laga mat på grillen med en vuxen": "nytta",
    "sort|barn som leker med en tändare": "fara",
    "ask|Det är torrt i skogen och eldningsförbud. Vad gör ni?": "äter kall matsäck~gör en liten eld/eldar vid en stubbe",
    "ask|Vilket nummer ringer du när det brinner?": "112~116 111/1177",
    "ask|Vad frågar 112 om?": "vad som har hänt och var~vem som gjorde fel/vilken klass du går i",
    "ask|Det brinner i köket. Vad gör du?": "Jag varnar alla och går ut.~Jag hämtar mina leksaker./Jag gömmer mig under sängen.",
    "tf|Man tar batteriet ur brandvarnaren för att få det tyst.": "stämmer inte~stämmer",
    "tf|Man släcker alla ljus innan man går ut ur rummet.": "stämmer~stämmer inte",
    "tf|Hittar jag en tändare ger jag den till en vuxen.": "stämmer~stämmer inte",
    "tf|Man hämtar sina leksaker först när det brinner.": "stämmer inte~stämmer",
    "tf|En brandvarnare piper när det blir rök.": "stämmer~stämmer inte",
    "tf|Man leker med tändstickor om man har vatten bredvid.": "stämmer inte~stämmer",
    "tf|Man får elda överallt när det är torrt ute.": "stämmer inte~stämmer",
    "tf|Vid brand ringer man 112.": "stämmer~stämmer inte",
    "tf|Man gömmer sig under sängen när det brinner.": "stämmer inte~stämmer",
    "tf|En vuxen är med när man tänder ljus.": "stämmer~stämmer inte",
    "tf|Ljus ska stå en bit från gardinen.": "stämmer~stämmer inte",
  },
  utrym: {
    "ask|Vad betyder den gröna skylten med en springande gubbe?": "Här är nödutgången.~Här får man springa./Här är gympasalen.",
    "ask|Du kommer på att boken ligger kvar inne. Vad gör du?": "Jag låter den ligga.~Jag springer in snabbt./Jag skickar en kompis.",
    "ask|Varför räknar läraren alla ute?": "för att veta att ingen är kvar inne~för att se vem som var först/för att dela in lag",
    "ask|Larmet går när du är på toaletten. Vad gör du?": "Jag går ut och hittar en vuxen.~Jag stannar kvar./Jag går till klassrummet och väntar.",
    "tf|Vi går in igen när det blir tyst.": "nej~ja",
    "tf|Vi går lugnt i led.": "ja~nej",
    "tf|Vi stannar på samlingsplatsen.": "ja~nej",
    "tf|Vi hämtar jackan i hallen först.": "nej~ja",
    "tf|Vi lyssnar på läraren.": "ja~nej",
    "tf|Vi gömmer oss i kapprummet.": "nej~ja",
    "tf|Vi springer och knuffas.": "nej~ja",
    "tf|Vi lämnar väskor och jackor.": "ja~nej",
    "tf|Vi går hem utan att säga till.": "nej~ja",
    "tf|Vi säger till om någon saknas.": "ja~nej",
  },
  vard: {
    "match|#skolskoterska": "skolsköterska",
    "match|#body parts/tooth": "tandläkare",
    "match|#vardcentral": "vårdcentral",
    "sort|Alma har haft ont i örat i två dagar.": "vårdcentral",
    "sort|En bit av Elis framtand har gått av.": "tandläkare",
    "sort|Tvåan ska testa synen i skolan.": "skolsköterska",
    "sort|Noor skrapar knät på rasten.": "skolsköterska",
    "sort|Nova får veta hur hon ska borsta längst bak.": "tandläkare",
    "sort|Lillebror har fått utslag på hela magen.": "vårdcentral",
    "sort|Tova ska få tänderna undersökta.": "tandläkare",
    "sort|Farmor vill prata med en läkare om sitt knä.": "vårdcentral",
    "sort|Alla i klassen ska mäta hur långa de är.": "skolsköterska",
    "sort|Sixten får ont i magen på lektionen.": "skolsköterska",
    "sort|Det gör ont i en tand när Omar tuggar.": "tandläkare",
    "sort|Pappa har hostat i tre veckor.": "vårdcentral",
    "ask|Vart ringer en vuxen för att fråga om sjukdom?": "1177~112/116 111",
    "ask|Någon har ramlat och vaknar inte. Vart ringer du?": "112~1177/tandläkaren",
    "ask|Vem kan du prata med i skolan om du är orolig?": "skolsköterskan~bussföraren/tandläkaren",
    "ask|Vad kostar det för barn att gå till tandläkaren?": "ingenting~hundra kronor/en veckopeng",
  },
  bar: {
    "match|#hjortron": "hjortron",
    "match|#hallon": "hallon",
    "match|#smultron": "smultron",
    "match|#lingon": "lingon",
    "match|#blabarsris": "blåbär",
    "pick|trolldruva": "ja",
    "pick|hallon": "nej",
    "pick|blåbär": "nej",
    "pick|hjortron": "nej",
    "pick|smultron": "nej",
    "pick|liljekonvalj": "ja",
    "pick|lingon": "nej",
    "match|hjortron": "Växer på myren, där marken är blöt.",
    "match|hallon": "Växer på hygget. Stjälkarna har små taggar.",
    "match|blåbär": "Låga ris i barrskogen. Bladen faller av på hösten.",
    "match|lingon": "Bladen är tjocka, blanka och gröna hela vintern.",
    "match|smultron": "Växer i soliga backar, lågt i gräset.",
    "ask|Bäret är rött. Bladen är blanka och sitter kvar hela vintern.": "lingon~hallon/blåbär",
    "ask|Bäret liknar en pytteliten jordgubbe.": "smultron~lingon/hallon",
    "ask|Bäret är rött först och gulorange när det är moget. Det växer på myren.": "hjortron~hallon/lingon",
    "ask|Bäret är blått. Riset tappar sina blad på hösten.": "blåbär~lingon/hjortron",
    "ask|Bäret växer på hygget. Stjälkarna har taggar.": "hallon~smultron/lingon",
    "ask|Man plockar det i september, när bladen på björken blir gula.": "lingon~smultron/hjortron",
    "ask|Bäret är rött och mjukt. Det lossnar lätt från sin tapp.": "hallon~lingon/blåbär",
    "ask|Bäret växer blött, långt ute på myren.": "hjortron~blåbär/smultron",
    "ask|Bäret är blått och färgar tungan blå.": "blåbär~lingon/smultron",
    "ask|Bäret är litet och rött. Plantan växer lågt i en solig backe.": "smultron~hallon/hjortron",
  },
  plats: {
    "match|mullvad: breda framfötter": "gräver gångar i jorden",
    "match|ekorre: vassa klor": "klättrar i träd",
    "match|älg: långa ben": "går i djup snö",
    "match|hackspett: rak och stark näbb": "hackar hål i trädstammen",
    "match|korsnäbb: näbb i kors": "plockar frön ur kottar",
    "match|gräsand: simhud mellan tårna": "paddlar i sjön",
    "pick|haren med vit päls": "ja¤nej",
    "pick|haren med brun päls": "nej¤ja",
    "sort|Gräsanden paddlar i sjön.": "fötterna",
    "sort|Bävern håller värmen i kallt vatten.": "pälsen",
    "sort|Bävern simmar i ån.": "fötterna",
    "sort|Skogsharen syns knappt på marken i juli.": "pälsen",
    "sort|Gräsanden äter växter under vattnet.": "näbben",
    "sort|Skogsharen syns knappt i snön.": "pälsen",
    "sort|Mullvaden gräver en gång i jorden.": "fötterna",
    "sort|Ekorren håller värmen på vintern.": "pälsen",
    "sort|Hackspetten hackar ut ett bo i stammen.": "näbben",
    "sort|Ekorren klättrar upp i granen.": "fötterna",
    "sort|Korsnäbben plockar frön ur kotten.": "näbben",
    "ask|Vad har mullvaden på framfötterna för att gräva?": "starka klor~simhud/mjuka fjädrar",
    "ask|Vad har gräsanden mellan tårna?": "simhud~vassa klor/tjock päls",
    "ask|Vad gör att älgen lätt kan gå i djup snö?": "de långa benen~de stora öronen/den korta svansen",
    "ask|Hur är hackspettens näbb?": "rak och stark~platt och mjuk/kort och rund",
    "ask|Hur ser korsnäbbens näbb ut?": "med spetsarna i kors~platt som en sked/böjd uppåt",
    "ask|Hur är ekorrens klor?": "vassa och krökta~breda och platta/korta och runda",
    "ask|Jag har breda framfötter med starka klor. Jag gräver gångar i jorden.": "mullvaden~bävern/skogsharen",
    "ask|Mina ben är långa. Därför går jag lätt i djup snö.": "älgen~mullvaden/ekorren",
    "ask|Jag har simhud på bakfötterna och tät päls. Jag fäller träd vid ån.": "bävern~mullvaden/gräsanden",
    "ask|Min näbb går i kors i spetsen. Jag plockar frön ur grankottar.": "korsnäbben~hackspetten/gräsanden",
    "ask|Min näbb är rak och stark. Jag hackar ut mitt bo i en trädstam.": "hackspetten~korsnäbben/gräsanden",
    "ask|Jag har vassa klor. Svansen hjälper mig att hålla balansen på grenen.": "ekorren~skogsharen/mullvaden",
    "ask|Jag har simhud mellan tårna. Jag tippar framåt i vattnet när jag äter.": "gräsanden~hackspetten/bävern",
    "ask|Min päls är vit när det är snö och brun på sommaren.": "skogsharen~ekorren/bävern",
  },
  spar: {
    "match|#bavertrad": "bäver",
    "match|#kotthack": "hackspett",
    "match|#kottekorre": "ekorre",
    "match|#harplutt": "hare",
    "match|#algplutt": "älg",
    "match|#kottmus": "mus",
    "match|Högen har stora, avlånga kulor.": "älg",
    "match|Kotten är jämnt gnagd.": "mus",
    "match|Högen har små, runda kulor.": "hare",
    "match|Kotten är sönderhackad.": "hackspett",
    "match|Kotten är fransig och slarvigt gnagd.": "ekorre",
    "match|Trädet är gnagt som ett timglas.": "bäver",
    "ask|Trädet vid ån är gnagt runt om, som ett timglas. Vem har gnagt?": "bävern~älgen/ekorren",
    "ask|Kotten ligger under ett träd. Den är fransig. Vem har ätit?": "ekorren~musen/älgen",
    "ask|Kotten är jämn och slät där fjällen satt. Vem har ätit?": "musen~ekorren/hackspetten",
    "ask|En hög med sönderhackade kottar ligger vid en stam. Vem har varit där?": "hackspetten~haren/musen",
    "ask|På marken ligger en hög med små, runda, torra kulor. Vem har gått där?": "haren~älgen/bävern",
  },
  organ: {
    "ask|Vad gör lungorna?": "De fylls med luft.~De pumpar blod.",
    "ask|Vad gör hjärtat?": "Det pumpar blod.~Det tar emot mat.",
    "ask|Var sitter lungorna?": "i bröstet~i huvudet",
    "pick|hjärnan": "nej",
    "pick|lungorna": "ja",
    "pick|hjärtat": "ja",
    "pick|magsäcken": "nej",
  },
  somn: {
    "tf|Kroppen vilar när vi sover.": "stämmer~stämmer inte",
    "tf|Hjärnan är avstängd hela natten.": "stämmer inte~stämmer",
    "tf|Barn i din ålder klarar sig bra med 4 timmar.": "stämmer inte~stämmer",
    "tf|Vuxna behöver sova mer än barn.": "stämmer inte~stämmer",
    "tf|En enda kort natt är inte farlig.": "stämmer~stämmer inte",
    "tf|Hjärtat slutar slå när vi sover.": "stämmer inte~stämmer",
    "tf|Hjärnan sparar det vi har lärt oss under dagen.": "stämmer~stämmer inte",
    "tf|Barn i din ålder behöver ofta sova 9 till 11 timmar.": "stämmer~stämmer inte",
    "tf|Barn växer när de sover.": "stämmer~stämmer inte",
    "ask|Vad är bäst den sista timmen före sömnen?": "att läsa en bok~att spela spel/att titta på mobilen",
    "ask|Vad gör det lättare att somna på kvällen?": "att ha varit ute på dagen~att ha suttit inne hela dagen/att hoppa i sängen",
    "ask|Hur vill kroppen helst ha det i sovrummet?": "tyst, mörkt och svalt~ljust, varmt och fullt av ljud/som mitt på dagen",
    "ask|Vad gör det lättare att somna?": "ett mörkt och svalt rum~ett varmt och ljust rum/en film i sängen",
    "ask|Vad hjälper kroppen att bli trött i rätt tid?": "att lägga sig samma tid varje kväll~att lägga sig olika tider varje kväll/att ha lampan tänd",
    "ask|Var ska mobilen vara när du ska sova?": "utanför sovrummet~i handen/under kudden",
  },
  havarm: {
    "ask|Du trycker upp remsans vänstra ände. Vart går fisken i den högra?": "nedåt~uppåt/ingenstans",
    "ask|Du drar ner remsans vänstra ände. Vart går fisken i den högra?": "uppåt~nedåt/ingenstans",
    "tf|Bilden rör sig mest när den sitter precis vid påsniten.": "stämmer inte~stämmer",
    "tf|Bilden rör sig mer när den sitter långt från påsniten.": "stämmer~stämmer inte",
    "tf|När du drar ner ena änden går den andra upp.": "stämmer~stämmer inte",
    "tf|Remsan sitter fast med lim i bakgrunden.": "stämmer inte~stämmer",
    "tf|Remsan snurrar runt påsniten.": "stämmer~stämmer inte",
    "tf|Påsniten behöver ett batteri.": "stämmer inte~stämmer",
    "tf|När du drar ner ena änden går båda ner.": "stämmer inte~stämmer",
    "tf|Remsan är en hävarm.": "stämmer~stämmer inte",
    "ask|Du flyttar fisken längre bort från påsniten. Hur rör den sig?": "mer än förut~mindre än förut/inte alls",
    "ask|Vad kallas punkten som remsan snurrar runt?": "vridpunkt~slutpunkt/startpunkt",
  },
  foga: {
    "match|pinne och pinne": "snöre",
    "match|tyg och tyg": "nål och tråd",
    "match|en arm av kartong som ska röra sig": "påsnit",
    "match|papper och papper": "lim",
    "match|planka och planka": "spik",
    "ask|Du ska laga ett hål i en strumpa. Vad väljer du?": "nål och tråd~spik/en påsnit",
    "ask|Du ska sätta ihop två tunna papper för alltid. Vad väljer du?": "lim~snöre/spik",
    "ask|Du bygger en koja av pinnar. Den ska kunna tas isär. Vad väljer du?": "snöre~lim/nål och tråd",
    "ask|Delarna ska kunna röra sig. Vad väljer du?": "en påsnit~lim/spik",
    "pick|en påsnit": "ja",
    "pick|en bit tejp på plast": "ja",
    "pick|två papper med torrt lim": "nej",
    "pick|två träbitar med torrt lim": "nej",
    "pick|en bult med mutter": "ja",
    "pick|en knut på ett snöre": "ja",
  },
  formultna: {
    "ask|Vad blir inte till jord?": "plast~äppelkärnhus/papper/löv",
    "ask|Vad kan daggmasken göra till jord?": "löv¤äppelkärnhus¤papper~plast",
    "match|daggmask": "drar ner löv i jorden och äter dem",
    "match|svamp": "växer med tunna trådar in i ved och löv",
    "match|gråsugga": "tuggar gamla löv i små bitar",
    "match|bakterier": "är för små för att synas och bryter ner det sista",
    "tf|Småkrypen i jorden gör ingen nytta.": "stämmer inte~stämmer",
    "tf|Det är bra att lämna plast i skogen.": "stämmer inte~stämmer",
    "tf|Daggmaskar hjälper till att göra jord.": "stämmer~stämmer inte",
    "tf|Plast ska vi ta med och sortera.": "stämmer~stämmer inte",
    "tf|Plast blir till jord på några veckor.": "stämmer inte~stämmer",
    "tf|Löven på marken försvinner av sig själva över en natt.": "stämmer inte~stämmer",
    "tf|Svampar kan bryta ner gammal ved.": "stämmer~stämmer inte",
    "tf|Löv som multnar ger näring åt nya växter.": "stämmer~stämmer inte",
  },
  lekbank: {
    "ask|När blir alla fria?": "när burken sparkas omkull~när vakten räknar/när det blir mörkt",
    "ask|Vad gör vakten först?": "räknar till trettio~gömmer sig/sparkar på burken",
    "ask|Vem räknar nästa gång?": "den som hittas först~den som hittas sist/den som är yngst",
    "ask|Vad gör den som räknar?": "blundar~gömmer sig/springer",
    "ask|Vad kastar man i rutan?": "en sten~en boll/en sko",
    "ask|Vilken ruta hoppar man över?": "den med stenen~den sista/den största",
    "ask|Hur blir man fri?": "En kompis springer under armen.~Man räknar till tio./Man ropar på kullaren.",
    "ask|När är leken slut?": "när alla står still~när någon ramlar/när en är fri",
    "ask|Var står höken i början?": "på mitten~på linjen/bakom ett träd",
    "ask|Vad händer med den som blir tagen?": "Den hjälper höken.~Den går in./Den börjar om.",
    "ask|Vad ropar man innan man letar?": "”Nu kommer jag!”~”Var är du?”/”Jag ger upp!”",
    "ask|Hur står den som blir kullad?": "med armarna ut~på ett ben/på händer",
    "ask|Vem får gå över i lugn och ro?": "den som har färgen~den som är snabbast/den som är äldst",
    "ask|När är det nästa persons tur?": "när man trampar på en linje~när man skrattar/efter en minut",
    "ask|Vad behöver man till leken?": "en burk~en boll/ett rep",
  },
  vattenvana: {
    "tf|Jag går lugnt på kanten.": "ja~nej",
    "tf|Jag springer på den våta kanten.": "nej~ja",
    "tf|Jag håller fast någon under vattnet.": "nej~ja",
    "tf|Jag håller mig där en vuxen ser mig.": "ja~nej",
    "tf|Jag badar själv när kompisen har gått hem.": "nej~ja",
    "tf|Jag väntar på signalen innan jag går i.": "ja~nej",
    "tf|Jag säger till en vuxen om någon behöver hjälp.": "ja~nej",
    "tf|Jag hoppar i där någon annan simmar.": "nej~ja",
    "art|#simrygg": "ryggläge",
    "art|#simmage": "magläge",
    "art|#flytrygg": "ryggläge",
    "art|#glid": "magläge",
    "ask|Vad gör du för att flyta bra på rygg?": "ligger rak och avslappnad~sitter ihopkrupen/sparkar hårt nedåt",
    "ask|Du glider på mage från kanten. Vart tittar du?": "ner mot botten~upp mot taket/bakåt mot fötterna",
    "ask|Hur ligger du när du flyter på rygg?": "med magen uppåt~med magen nedåt/med fötterna uppåt",
  },
  kandes: {
    "ask|Leo vann inte bolleken. Vad kan du säga?": "”Du sprang bra!”~”Du var för långsam.”/”Det var ditt fel.”",
    "ask|Alma tycker att dansen är rolig. Vad tycker Ivar?": "Det vet bara Ivar.~Samma som Alma./Han tycker inte om något.",
    "ask|Noor säger att balansen var läskig. Vad säger du?": "”Vill du att jag går bredvid?”~”Det där var väl inte läskigt!”/”Det gick ju bra för mig.”",
    "ask|Vera har aldrig badat i djupt vatten. Vad kan hon göra?": "börja där hon når botten~hoppa i ensam/låtsas att hon kan",
  },
  sorg: {
    "ask|Hur kändes det först?": "Det kändes tomt.~Det kändes roligt./Det kändes som vanligt.",
    "ask|Vad gjorde det lite lättare?": "Hon ritade Missan.~Hon glömde Missan./Hon fick en leksak.",
    "ask|Vad sa pappa?": "Det är okej att vara arg.~Sluta vara arg./Prata inte om farmor.",
    "ask|Vad gjorde de i trädgården?": "De begravde Snö och sjöng.~De letade efter Snö./De byggde en bur.",
    "ask|Hur kände sig Elis?": "Han kände olika saker.~Han kände inget./Han var bara glad.",
    "ask|Vad gör familjen på lördagar?": "De lagar soppa och berättar.~De glömmer morfar./De får inte prata om honom.",
    "ask|Vem berättade Samira för?": "sin lärare~ingen/en granne",
    "ask|Vad gjorde de sedan?": "De tände ett ljus.~De köpte en sten./De gick och badade.",
    "ask|Var det Noors fel?": "Nej, Snö var gammal.~Ja, det var hennes fel./Ja, för hon var arg.",
    "ask|Vad har Elis på väggen?": "en bild av Bosse~en karta/en ny hund",
    "match|#berattar": "berätta om den som dog",
    "match|#album": "titta på bilder",
    "match|#toys/crayons": "rita ett minne",
    "match|#ljusgrav": "tända ljus vid graven",
    "match|#music/note": "sjunga en sång",
    "match|#lagarmat": "laga favoritmaten",
    "tf|Alla sörjer på samma sätt.": "stämmer inte~stämmer",
    "tf|Det är barnsligt att gråta.": "stämmer inte~stämmer",
    "tf|Ingen dör för att du har varit arg.": "stämmer~stämmer inte",
    "tf|Det är okej att skratta ibland också.": "stämmer~stämmer inte",
    "tf|Man måste vara ledsen hela tiden.": "stämmer inte~stämmer",
    "tf|Den som är död kan känna kyla.": "stämmer inte~stämmer",
    "tf|Det är barnets fel när någon dör.": "stämmer inte~stämmer",
    "tf|Man kan sakna någon länge.": "stämmer~stämmer inte",
    "tf|Man får prata om den som har dött.": "stämmer~stämmer inte",
    "tf|Det är okej att gråta.": "stämmer~stämmer inte",
    "tf|Den som är död kan inte vakna igen.": "stämmer~stämmer inte",
  },
  norden: {
    "match|#flIsland": "Island",
    "match|#flSverige": "Sverige",
    "match|#flDanmark": "Danmark",
    "match|#flNorge": "Norge",
    "match|#flFinland": "Finland",
    "ask|Vad heter Finlands huvudstad?": "Helsingfors~Oslo",
    "ask|Vad heter Norges huvudstad?": "Oslo~Bergen",
    "ask|Vad heter Danmarks huvudstad?": "Köpenhamn~Reykjavik",
    "ask|Vad heter Islands huvudstad?": "Reykjavik~Köpenhamn",
    "ask|Vad heter Sveriges huvudstad?": "Stockholm~Göteborg",
    "fill|Island": "Reykjavik",
    "fill|Danmark": "Köpenhamn",
    "fill|Sverige": "Stockholm",
    "fill|Norge": "Oslo",
    "fill|Finland": "Helsingfors",
    "ask|”Kiitos” betyder tack. Vilket språk är det?": "finska~danska/norska",
    "ask|Vilket språk är inte släkt med svenskan?": "finska~norska/danska",
    "ask|Vilka språk liknar varandra mest?": "norska och danska~finska och danska/finska och norska",
    "tf|Island är en ö.": "stämmer~stämmer inte",
    "tf|Oslo ligger i Danmark.": "stämmer inte~stämmer",
    "tf|Danmark ligger norr om Sverige.": "stämmer inte~stämmer",
    "tf|Finland ligger öster om Sverige.": "stämmer~stämmer inte",
    "tf|Finska är ett av Sveriges nationella minoritetsspråk.": "stämmer~stämmer inte",
    "tf|En bro går mellan Sverige och Danmark.": "stämmer~stämmer inte",
    "tf|Island har en gräns mot Sverige.": "stämmer inte~stämmer",
    "tf|Finska är nästan samma språk som svenska.": "stämmer inte~stämmer",
    "tf|Finland ligger väster om Norge.": "stämmer inte~stämmer",
    "tf|Norge och Sverige har en lång gräns mot varandra.": "stämmer~stämmer inte",
    "tf|Danmark ligger söder om Norge.": "stämmer~stämmer inte",
  },
  landskap: {
    "tf|Landskapen blev till i fjol.": "stämmer inte~stämmer",
    "tf|Landskapen är mycket gamla.": "stämmer~stämmer inte",
    "tf|Landskapen är lika stora.": "stämmer inte~stämmer",
    "tf|Landskapen bestämmer över sjukhusen.": "stämmer inte~stämmer",
    "tf|Alla landskap har samma djur.": "stämmer inte~stämmer",
    "tf|Gränserna för län och landskap är inte alltid desamma.": "stämmer~stämmer inte",
    "tf|Landskap är ett annat ord för stad.": "stämmer inte~stämmer",
    "tf|Sverige har 25 landskap.": "stämmer~stämmer inte",
    "tf|Vi använder landskapens namn när vi berättar var vi bor.": "stämmer~stämmer inte",
    "tf|Regionerna sköter sjukhus och bussar i länen.": "stämmer~stämmer inte",
    "tf|Varje landskap har ett eget djur.": "stämmer~stämmer inte",
  },
  abraham: {
    "ask|Vart ska Abraham flytta?": "till ett nytt land~till en ö i norr",
    "ask|Vad lovar Gud när Abraham ser stjärnorna?": "en stor släkt~ett stort hus",
    "ask|Vad heter sonen som Sara får?": "Isak~Ibrahim",
    "match|islam": "Ibrahim",
    "match|judendomen": "Avraham",
    "match|kristendomen": "Abraham",
    "match|Bibeln": "kristendomen",
    "match|Toran": "judendomen",
    "match|Koranen": "islam",
    "tf|Abraham finns i både Toran och Bibeln.": "stämmer~stämmer inte",
    "tf|Ibrahim och Abraham är två olika personer.": "stämmer inte~stämmer",
    "tf|Toran är muslimernas heliga bok.": "stämmer inte~stämmer",
    "tf|I Koranen heter Abraham Ibrahim.": "stämmer~stämmer inte",
    "tf|De tre religionerna har samma heliga bok.": "stämmer inte~stämmer",
    "tf|Berättelsen om Abraham är mycket gammal.": "stämmer~stämmer inte",
    "tf|De tre religionerna tror på en enda gud.": "stämmer~stämmer inte",
    "tf|Judar, kristna och muslimer berättar om Abraham.": "stämmer~stämmer inte",
    "tf|Koranen är judarnas heliga bok.": "stämmer inte~stämmer",
    "tf|Bara en religion berättar om Abraham.": "stämmer inte~stämmer",
  },
  muhammad: {
    "ask|I vilken stad växte Muhammad upp?": "Mecka~Jerusalem/Betlehem",
    "ask|Vem kom till Muhammad i grottan, enligt muslimer?": "ängeln Gabriel~Mose/en kung",
    "ask|Vad heter muslimernas heliga bok?": "Koranen~Toran/Bibeln",
    "ask|Vad blev orden till?": "en bok~en stad/en grotta",
    "tf|Muslimer berättar om ängeln Gabriel.": "stämmer~stämmer inte",
    "tf|Muhammad växte upp i Jerusalem.": "stämmer inte~stämmer",
    "tf|Muslimer tror att Muhammad är Gud.": "stämmer inte~stämmer",
    "tf|Muhammad växte upp i Mecka.": "stämmer~stämmer inte",
    "tf|Koranen skrevs först på svenska.": "stämmer inte~stämmer",
    "tf|Koranen är muslimernas heliga bok.": "stämmer~stämmer inte",
    "tf|Toran är muslimernas heliga bok.": "stämmer inte~stämmer",
    "tf|Många muslimer vill inte att man ritar Muhammad.": "stämmer~stämmer inte",
    "tf|Koranen är en ny bok.": "stämmer inte~stämmer",
    "tf|Muslimer kallar Muhammad för profet.": "stämmer~stämmer inte",
    "pick|Maria": "ja",
    "pick|Buddha": "nej",
    "pick|Luther": "nej",
    "pick|Abraham": "ja",
    "pick|Jesus": "ja",
    "pick|Mose": "ja",
    "pick|Lucia": "nej",
    "pick|Noa": "ja",
  },
  gyllene: {
    "ask|En ny elev hittar inte matsalen. Vad gör du?": "Jag visar vägen.~Jag pekar åt fel håll./Jag väntar på att någon annan hjälper.",
    "ask|En kompis tappar sina böcker. Vad gör du?": "Jag hjälper till att plocka upp.~Jag går förbi./Jag säger: skyll dig själv.",
    "ask|Lo står ensam på rasten. Vad gör du om du följer regeln?": "Jag frågar om Lo vill vara med.~Jag låtsas att jag inte ser./Jag säger att alla platser är upptagna.",
    "ask|Du och Omar vill ha samma boll. Vad gör du?": "Jag föreslår att vi turas om.~Jag tar den först./Jag gömmer bollen.",
    "ask|Din bänkkamrat har glömt sin penna. Vad gör du?": "Jag lånar ut en.~Jag säger att det är synd./Jag säger att jag inte har någon.",
    "ask|Du har sagt något som gjorde Tova ledsen. Vad gör du?": "Jag säger förlåt.~Jag säger det igen./Jag säger att det var Tovas fel.",
  },
  skola100: {
    "sort|titta på en whiteboard": "i dag¤bara i dag",
    "sort|vara ledig för att plocka potatis": "förr¤bara förr",
    "sort|söka fakta på en dator": "i dag¤bara i dag",
    "sort|skriva på griffeltavla": "förr¤bara förr",
    "sort|elda i klassrummets kamin": "förr¤bara förr",
    "sort|ta med lunch hemifrån varje dag": "förr¤bara förr",
    "sort|skriva på surfplatta": "i dag¤bara i dag",
    "sort|få gratis lunch i skolan": "i dag¤bara i dag",
    "sort|sjunga en psalm varje morgon": "förr¤bara förr",
    "sort|räkna matte": "båda",
    "sort|leka på rasten": "båda",
    "sort|ha slöjd": "båda",
    "sort|skriva med penna": "båda",
    "sort|läsa i en bok": "båda",
    "ask|Varför skrev många barn på griffeltavla förr?": "Papper var dyrt.~Det fanns inga pennor./Det var lag på det.",
    "ask|Förr fick en lärare slå barn. För ungefär 70 år sedan blev det förbjudet i folkskolan. Vilket år var det?": "1958~1858/2018",
    "ask|Sedan 1979 säger lagen: ingen får slå barn. Var gäller det?": "överallt~bara i skolan/bara hemma",
  },
  landhojning: {
    "tf|Landet stiger en meter om året.": "stämmer inte~stämmer",
    "tf|Där det är äng nu kan det ha varit vatten förr.": "stämmer~stämmer inte",
    "tf|Isen täckte en gång hela Sverige.": "stämmer~stämmer inte",
    "tf|Isen gjorde landet lättare.": "stämmer inte~stämmer",
    "tf|Ringen i berget var till för båtar.": "stämmer~stämmer inte",
    "tf|Någon har burit upp ringen till ängen.": "stämmer inte~stämmer",
    "tf|Landet slutade stiga när isen smälte.": "stämmer inte~stämmer",
    "tf|Vid Höga kusten har landet stigit nästan 300 meter sedan isen smälte.": "stämmer~stämmer inte",
    "tf|Ängen var alltid en äng.": "stämmer inte~stämmer",
    "tf|Landet stiger fortfarande på många platser.": "stämmer~stämmer inte",
  },
};
/** what comes before what: a page may leave a step out, never turn two round. An array of arrays = several rows of their own */
const SEQ = {
  burk: ['Gör ett litet hål i botten på varje mugg.', 'Trä i snöret och knyt en knut på insidan.', 'Gå isär tills snöret är spänt. Prata och lyssna.'],
  tyg: ['Lägg först ut bitarna på bordet.', 'Titta på bitarna på bordet. Gissa vilken som håller tätt.', 'Droppa tre droppar på varje bit.', 'Vänta en minut och se vad som har hänt.'],
  verktyg: ['Fråga först en vuxen om du får tälja.', 'Sätt dig så att ingen sitter nära.', 'Ta kniven ur slidan och tälj bort från dig.', 'Stoppa till sist tillbaka kniven i slidan.'],
  kickbike: ['Ta först på hjälmen och spänn den.', 'Prova bromsen innan du ställer dig i kön.', 'Vänta på din tur vid starten.', 'Åk genom banan.', 'Bromsa och stanna vid stopplinjen.'],
  van: ['Börja: säg vad som hände.', 'Lyssna på din kompis innan du säger förlåt.', 'Säg förlåt och mena det.', 'Fråga till sist: Vad kan jag göra nu?'],
  modell: ['Titta först på en bild av ett landskap.', 'Bygg berg, dal och ås av fuktig sand.', 'Häll vatten i sjön när sanden är klar.', 'Sätt till sist ut skyltar med namnen.'],
  loppis: ['Bestäm först var och när loppisen ska vara.', 'Samla in saker som ni får sälja.', 'Skriv prislappar till sakerna ni har samlat in.', 'Sälj och räkna pengarna.', 'Rösta till sist om vad pengarna ska användas till.'],
  buss: ['Gå till hållplatsen i god tid.', 'Stå stilla vid hållplatsen tills bussen har stannat.', 'Gå på en i taget.', 'Sätt dig och ta på bältet.', 'Sitt kvar tills bussen har stannat vid skolan.'],
  eld: ['Rädda den som är i fara.', 'Varna alla andra.', 'Larma: ring 112.', 'En vuxen släcker, om det går utan fara.'],
  utrym: ['Larmet låter. Lyssna på läraren.', 'Gå lugnt ut. Lämna sakerna.', 'Ställ er på samlingsplatsen.', 'Läraren räknar alla.'],
  havarm: ['Klipp ut en bild, en bakgrund och en remsa av kartong.', 'Gör hål i bakgrunden och i remsan.', 'Sätt en påsnit genom båda hålen.', 'Sätt till sist bilden på remsan. Dra i andra änden.'],
  formultna: ['Ett löv faller till marken.', 'Småkryp och svampar bryter ner lövet.', 'Lövet blir till ny jord.', 'En ny växt får näring av jorden.'],
  abraham: ['De flyttar till ett nytt land.', 'Gud visar stjärnorna.', 'Isak föds.'],
  muhammad: ['Muhammad bor i Mecka.', 'I grottan får han höra Guds ord.', 'Orden skrivs ner.', 'Orden blir en bok, Koranen.'],
  landhojning: ['Tjock is trycker ner landet.', 'Isen har smält. Vattnet står högt.', 'Landet har stigit. Båten ligger vid ringen.', 'Viken är en äng. Ringen sitter kvar.'],
};
/** how the key shortens a step */
const KORT = { 'Gör ett litet hål i botten på varje mugg.': 'hål i muggarna', 'Trä i snöret och knyt en knut på insidan.': 'snöre och knut', 'Gå isär tills snöret är spänt. Prata och lyssna.': 'spänn och prata', 'Klipp ut en bild, en bakgrund och en remsa av kartong.': 'klipp ut', 'Gör hål i bakgrunden och i remsan.': 'gör hål', 'Sätt en påsnit genom båda hålen.': 'sätt i påsniten', 'Sätt till sist bilden på remsan. Dra i andra änden.': 'dra i remsan', 'Ett löv faller till marken.': 'lövet faller', 'Småkryp och svampar bryter ner lövet.': 'småkryp äter', 'Lövet blir till ny jord.': 'ny jord', 'En ny växt får näring av jorden.': 'ny växt' };
/** one good, one worker, one buyer: who makes, who sells, who buys (the names of the buyers change) */
const KEDJA = { mössan: 'stickar', morötterna: 'odlar', bordet: 'bygger', tröjan: 'syr', brödet: 'bakar' };
/** how loud it is, in steps: 1 under 35 dB, 2 about 60 to 90 dB, 3 over 100 dB */
/** the last step says that the thing HAS been bought, so buying and selling cannot be turned round */
const KOPT = { 'Lo har köpt brödet och bär hem det.': 'brödet', 'Omar har köpt mössan. Nu tar han på sig den.': 'mössan', 'Vera har köpt morötterna. Nu äter hon en.': 'morötterna', 'Familjen har köpt bordet. Nu äter de vid det.': 'bordet', 'Elis har köpt tröjan. Nu tar han på sig den.': 'tröjan' };
/** a page about something hard says whom the child can talk to; mode: from which level */
const HELP = { sorg: 1, skola100: 2, skvallra: 1, natvett: 1 };
/** the example in the key fits what stands on the same page: [on the page, in the key] */
const EXEMPEL = { plats: [['Ekorren klättrar upp', 'ekorren passar'], ['Gräsanden paddlar', 'gräsanden passar'], ['Mullvaden gräver', 'mullvaden passar'], ['Bävern simmar', 'bävern passar']], jagbud: [['tränger sig före', 'tränger dig före'], ['avbryter dig', 'avbryter mig'], ['Du får inte vara med', 'inte får vara med'], ['ritar på ditt papper', 'ritar på mitt papper'], ['lämna tillbaka din bok', 'glömmer min bok']], byggom: [['2: en lång mur', 'muren kan'], ['2: ett hus med dörr', 'i huset kan'], ['2: ett torn', 'tornet når'], ['2: en bil', 'bilen kan'], ['2: en port', 'genom porten']] };

const LJUD = { 'en mus tassar': 1, 'någon viskar': 1, 'löv prasslar': 1, 'en klocka tickar': 1, 'någon pratar': 2, 'en hund skäller': 2, 'en hårtork': 2, 'en dammsugare': 2, 'en helikopter nära': 3, 'en konsert': 3, 'en motorsåg': 3, 'en siren nära': 3 };
/** the way of the child in the swimming text: read from the page (KEDJAN = what the text says in this order) */
const VATTEN = ['doppa huvudet', 'glida från kanten', 'flyta på rygg', 'simma på rygg', 'blåsa bubblor', 'simma på mage'];
/** where the thing is in the picture (share of the width, of the height), looked at on the printed page */
const PLACE = {
  kickbike: { 'Här är du framme.': [0.15, 0.39], 'Här svänger du mellan konerna.': [0.33, 0.61], 'Här svänger du runt hörnet.': [0.87, 0.62], 'Här väntar du på din tur.': [0.14, 0.88], 'Här bromsar du och stannar.': [0.54, 0.19], 'Här åker du rakt fram på en smal bana.': [0.62, 0.61] },
  organ: { lungorna: [0.08, 0.41], hjärnan: [0.14, 0.12], tarmarna: [0.08, 0.78], hjärtat: [0.92, 0.41], magsäcken: [0.92, 0.63] },
  norden: { Island: [0.16, 0.12], Danmark: [0.17, 0.90], Sverige: [0.41, 0.63], Norge: [0.15, 0.60], Finland: [0.80, 0.50] },
  orientera: { 'vid bryggan': [0.65, 0.76], 'vid vindskyddet': [0.37, 0.19], 'vid bron': [0.51, 0.50], 'vid den stora stenen': [0.22, 0.66], 'där stigen delar sig': [0.71, 0.42], 'vid stugan': [0.84, 0.30], 'på ängen': [0.90, 0.66], 'på kullen': [0.16, 0.26] },
};
const ORGAN = { 'De fylls med luft när du andas in.': 'lungorna', 'De tar upp näring ur maten.': 'tarmarna', 'Det pumpar blod till hela kroppen.': 'hjärtat', 'Den tar emot maten och blandar den.': 'magsäcken', 'Den tänker och styr kroppen.': 'hjärnan' }, OBEST = { magsäck: 'magsäcken', hjärta: 'hjärtat', tarmar: 'tarmarna', lungor: 'lungorna', hjärna: 'hjärnan' };
/** the provinces: latitude and longitude of the middle, and their animal (landskapsdjur) */
const LANDSKAP = { Västergötland: [58.1, 13.1, 'trana'], Östergötland: [58.4, 15.6, 'knölsvan'], Småland: [57.1, 14.8, 'utter'], Gotland: [57.5, 18.6, 'igelkott'], Bohuslän: [58.4, 11.6, 'knubbsäl'], Värmland: [59.8, 13.2, 'varg'], Västmanland: [59.7, 16.1, 'rådjur'], Uppland: [60.0, 17.8, 'havsörn'], Hälsingland: [61.6, 16.2, 'lodjur'], Härjedalen: [62.2, 13.6, 'brunbjörn'], Jämtland: [63.3, 14.6, 'älg'], Ångermanland: [63.4, 17.8, 'bäver'] };
const place = ([lat, lon]) => [0.10 + (lon - 11.5) * 0.0635, 0.856 - (lat - 57.1) * 0.068];
const PENG = { 'en glass': 20, 'en drake': 35, 'en kaka': 15, kritor: 25, 'ett äpple': 5, 'en bok': 40, 'en ballong': 10, 'en reflexväst': 45, 'en kortlek': 30 - 10, 'en boll': 30 };
const LOPP = { 'en bok': 5, 'en boll': 10, 'ett pussel': 8, 'en bil': 4, 'en mugg': 3, 'ett spel': 12, 'ett gosedjur': 6, 'en burk pärlor': 7 }, FLER = { böcker: 'en bok', bollar: 'en boll', pussel: 'ett pussel', bilar: 'en bil', muggar: 'en mugg', spel: 'ett spel', gosedjur: 'ett gosedjur', 'burkar pärlor': 'en burk pärlor' };
/** every answer of these pages is the same on purpose, or the page asks for the child's own thoughts */
const OWN = ['huvudkarta'];

/* ---------------------------------------------------------------- one page */
const norm = (s) => String(s).replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim(), deg = (s) => Number(String(s).replace('−', '-').replace(/[^\d-]/g, ''));
const PICS = ['data-w1-own', 'data-w1-scene', 'data-swk-scene', 'data-c3-pic', 'data-s1-art', 'data-swk-obj'];
function read(html, extra) {
  const $ = cheerio.load(`<div id="c">${html.replace(/<style>[\s\S]*?<\/style>/g, '')}</div><div id="t">${extra}</div>`), tx = (e) => norm($(e).text()), root = $('#c [data-dk]');
  const marks = {}; $('#c svg').each((_, v) => { const vb = ($(v).attr('viewBox') || '').split(/[ ,]+/).map(Number); if (!(vb[2] > 150)) return; $(v).find('text').each((__, e) => { const x = $(e).text().trim(); if (/^[a-f1-5]$/.test(x)) (marks[x] = marks[x] || []).push([$(e).attr('x') / vb[2], $(e).attr('y') / vb[3]]); }); });
  const svgtext = $('#c svg text').map((_, e) => $(e).text()).get().join(' '), blue = $('#c rect[fill="#7FA8D6"]').length, words = $('#c').clone(); words.find('svg').remove(); words.find('*').append(' '); $('#c svg text').remove();
  const items = []; $('#c [data-w1-part]').each((_, p) => { const h = tx($(p).find('.l2-head').first()), kind = $(p).attr('data-w1-part');
    $(p).find('[data-c3-item]').addBack('[data-c3-item]').each((__, e) => { const id = $(e).attr('data-c3-item'), key = $(e).attr('data-c3-key'), opts = $(e).find('.c3-opt').map((i, x) => ({ w: norm($(x).attr('data-c3-opt')), right: $(x).attr('data-c3-right') === '1' })).get();
      if ($(e).attr('data-c3-multi')) { items.push({ kind, h, id, key, multi: true, opts, el: e, cards: $(e).find('.c3-opt').closest('.l2-card').map((i, x) => tx(x) || norm($(x).find('.c3-opt').attr('data-c3-opt'))).get() }); return; }
      const own = $(e).closest('.l2-card').length ? $(e).closest('.l2-card') : $(e), let1 = tx(own.find('.s1-letter, .c3-letter, .l2-letter').first()), card = own.clone(); card.find('.c3-opt').remove(); const pe = card.find(PICS.map((a) => '[' + a + ']').join(',')).first(), pic = PICS.map((a) => pe.attr(a)).find(Boolean) || '';
      if (/^[rqs]\d/.test(id)) card.find('.s1-letter, .c3-letter, .l2-letter').first().remove();
      items.push({ kind, h, id, key: norm(key), opts, q: tx(card) || (pic ? '#' + pic : ''), let1, el: e }); }); });
  const parts = {}; let lab = ''; $('#t [data-c3-teacherpage]').children().each((_, e) => { if ($(e).attr('data-c3-teacherlabel')) { lab = tx(e); parts[lab] = ''; } else if (lab) parts[lab] += (parts[lab] ? '\n' : '') + $(e).text().replace(/\u00A0/g, ' '); });
  return { $, tx, root, mode: String(root.attr('data-dk') || '').replace('c3-s1-noso-w2-', ''), lv: Number(root.attr('data-c3-level')), items, marks, parts, svgtext, blue, child: norm(words.text()), teacher: norm(Object.entries(parts).map((x) => x.join(' ¶ ')).join(' ¶ ')) };
}
/** the degrees a drawn thermometer shows: the top of the red bar on its scale (30 at 14, -20 at 176) */
const shows = ($, svg) => { const r = $(svg).find('rect').filter((_, e) => $(e).attr('x') === '41').first(); return Math.round((176 - Number(r.attr('y'))) * 50 / 162 - 20); };
const SIGN = {};
function faults(html, extra) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), m = p.mode, $ = p.$, all = p.child + ' ¶ ' + p.teacher, facit = p.parts.Facit || '', flat = norm(facit), T = FACTS[m] || {};
  if (!m || !p.lv) bad('no page');
  if (/undefined|NaN|\[object|\bnull\b|””|\s,|\.\.(?!\.)|\$\{| \./.test(all)) bad('the text has a hole: ' + (all.match(/.{0,20}(undefined|NaN|\[object|\bnull\b|””|\s,|\.\.(?!\.)|\$\{| \.).{0,20}/) || [''])[0]);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji');
  if (!(p.parts['Så gör ni'] || '').trim() || Object.values(p.parts).some((x) => !x.trim())) bad('the page for the teacher is not whole');
  if (/¶ 0 |\b0 till\b/.test(all) || $('#c .c3-num').filter((_, e) => p.tx(e) === '0').length) bad('a part with the number 0');
  if (p.items.length && !facit) bad('no key');
  const nums = {}, inKey = (w, what) => { if (!flat.toLowerCase().includes(norm(w).replace(/\.$/, '').toLowerCase())) bad(`the key does not name ${what || w}`); };
  const at = (mk, pl, q, tol = 0.03) => { const c = p.marks[mk] || []; if (!pl) bad('no place known for: ' + q); else if (c.length !== 1) bad(`${mk} stands ${c.length} times in the picture`); else if (Math.hypot(c[0][0] - pl[0], c[0][1] - pl[1]) > tol) bad(`${q} is not at ${mk}`); };
  const terms = m === 'termo' ? $('#c svg').filter((_, v) => $(v).attr('viewBox') === '0 0 100 220').map((_, v) => shows($, v)).get() : [], goal = m === 'termo' ? p.items.filter((x) => /^t\d/.test(x.id)).map((x) => deg(x.key)) : [];
  const dance = m === 'dans' ? (() => { const look = (e) => $(e).find('svg').filter((_, v) => !$(v).closest('.c3-opt').length && !$(v).closest('[data-ns-tick]').length).map((_, v) => $(v).html().replace(/\s+/g, ' ')).get(), rows = $('#c [data-w1-part="art"]').map((_, e) => ({ h: p.tx($(e).find('.l2-head').first()), s: look(e), t: $(e).find('.w1-cap').map((__, c) => p.tx(c)).get() })).get(); const leg = rows.find((r) => r.t.length === r.s.length && r.t.length > 2 && !r.h), name = (x) => (leg ? leg.t[leg.s.indexOf(x)] || '?' : '?'); return { rows, name, choose: $('#c [data-w1-part="ask"]').map((_, e) => $(e).find('.l2-card').map((__, c) => look(c).join('|')).get()).get(), look }; })() : null;
  for (const it of p.items) {
    const R = it.opts.filter((o) => o.right).map((o) => o.w);
    if (new Set(it.opts.map((o) => o.w)).size !== it.opts.length && it.kind !== 'sort') bad('an answer twice: ' + (it.q || it.h));
    if (it.multi) {
      if (m === 'dans') { const row = dance.rows.find((r) => /fel/.test(r.h)), unit = $('#c [data-w1-part="ask"]').first().find('.l2-card').first(), u = dance.look(unit).slice(0, 3), wrong = row.s.map((x, i) => (x === u[i % 3] ? 0 : 1)).join(''); if (u.length !== 3 || row.s.length !== 9 || (wrong.match(/1/g) || []).length !== 1 || wrong !== it.key) bad(`the wrong step is ${wrong}, the page says ${it.key}`); if (!flat.includes(`bild ${wrong.indexOf('1') + 1}`)) bad('the key names another picture'); continue; }
      it.cards.forEach((c, i) => { const w = it.opts[i].w, yes = it.opts[i].right; if ((it.key[i] === '1') !== yes) bad('the marks and the boxes differ: ' + w); const a = m === 'plats' ? ((/vinter/.test(it.h) ? /vit päls/ : /sommar/.test(it.h) ? /brun päls/ : /x^/).test(w) ? 'ja' : 'nej') : T['pick|' + c] || T['pick|' + w], t = a === 'ja' ? true : a === 'nej' ? false : null;
        if (t === null) bad('no fact for: ' + w); else if (t !== yes) bad(`wrong: ${w} is ${t ? 'right' : 'not right'}`); if (yes) inKey(w); });
      const n = { tre: 3, fyra: 4, fem: 5, två: 2 }[(it.h.match(/(?:Kryssa|Vilka) (två|tre|fyra|fem)/) || [])[1]] || (/^(Vilken|När) /.test(it.h) ? 1 : 0); if (n ? n !== R.length : !R.length) bad(`${R.length} right, the heading says ${n}`); if (R.length === it.opts.length) bad('all are right'); continue;
    }
    if (it.opts.length && it.kind !== 'sort') { if (R.length !== 1) bad(`${R.length} right answers: ${it.q}`); else if (norm(it.key) !== R[0] && !/^t\d/.test(it.id)) bad(`the stamp says ${it.key}, the box ${R[0]}: ${it.q}`); }
    if ((it.kind === 'ask' || it.kind === 'tf') && R.length === 1 && it.id !== 'v1') { const L = 'abcdefgh'[Number(it.id.slice(1)) - 1]; if (it.let1 !== L) bad(`question ${L} has no letter on the page: ${it.q}`); if (!flat.includes(`${L} ${R[0].replace(/\.(?=$)/, '')}`)) bad(`the key has no answer ${L} ${R[0]}`); }
    if (it.kind === 'sort') { if (R.length !== 1) bad('a row with ' + R.length + ' right boxes: ' + it.q); else if (R[0] !== it.key) bad('the row and its box differ: ' + it.q); }
    /* the order of things */
    if (it.kind === 'order' || it.kind === 'steps') { (nums[it.kind + it.h] = nums[it.kind + it.h] || []).push([Number(it.key), it.q]); continue; }
    /* letters and numbers in a picture */
    if (m === 'kickbike' && /^b\d/.test(it.id)) { at(it.key, PLACE.kickbike[it.q], it.q); if (!flat.includes(`${it.q}: ${it.key}`) && !new RegExp(': ' + it.key + '\\b').test(flat)) bad('the key does not give the letter of ' + it.q); continue; }
    if (m === 'organ' && it.kind === 'letters') { at(it.key, PLACE.organ[ORGAN[it.q] || it.q], it.q); continue; }
    if (m === 'organ' && it.kind === 'fill') { at(it.q, PLACE.organ[OBEST[it.key]], it.key); inKey(it.key); continue; }
    if (m === 'norden' && it.kind === 'art') { at(it.key, PLACE.norden[it.q], it.q); if (!flat.includes(`${it.q}: ${it.key}`)) bad('the key does not give the letter of ' + it.q); continue; }
    if (m === 'landskap' && it.kind === 'art') { const line = !/^\d$/.test(it.key), n = line ? it.id.slice(1) : it.key, L = line ? it.key : it.q.split(':')[0]; at(n, LANDSKAP[L] && place(LANDSKAP[L]), L, 0.045); if (!line && norm(it.q.split(':')[1]) !== (LANDSKAP[L] || [])[2]) bad(`${it.q} is not its animal`); inKey(L); continue; }
    if (m === 'landskap' && it.kind === 'match') { if ((LANDSKAP[it.key] || [])[2] !== it.q) bad(`wrong: ${it.q} is not the animal of ${it.key}`); inKey(it.key); continue; }
    if (m === 'orientera' && it.kind === 'ask') { at((it.q.match(/kontroll (\d)/) || [])[1], PLACE.orientera[it.key], it.key); it.opts.forEach((o) => { if (!PLACE.orientera[o.w]) bad('an answer nobody has read: ' + o.w); }); inKey(it.key); continue; }
    if (m === 'orientera' && it.kind === 'letters') { at(it.key, PLACE.orientera[it.q], it.q); if (!flat.includes(`${it.q}: ${it.key}`)) bad('the key does not give the number of ' + it.q); continue; }
    if (m === 'orientera' && it.kind === 'match') { const s = $(it.el).find('svg').first().html(); if (SIGN[it.key] === undefined) SIGN[it.key] = s; if (SIGN[it.key] !== s || Object.entries(SIGN).some(([k, x]) => k !== it.key && x === s)) bad('one sign, two words: ' + it.key); inKey(it.key); continue; }
    /* the thermometer */
    if (m === 'termo' && it.kind === 'art' && /^t\d/.test(it.id)) { const i = Number(it.id.slice(1)) - 1, v = deg(it.key), empty = p.lv === 3; if (terms.length !== goal.length) bad('a thermometer without its degrees'); if (empty ? terms[i] !== -20 : terms[i] !== v) bad(`the thermometer shows ${terms[i]}, the page says ${v}`); if (it.opts.length && deg(R[0]) !== v) bad('the box and the thermometer differ'); inKey(it.key); continue; }
    if (m === 'termo' && it.kind === 'art') { const s = goal.slice().sort((a, b) => a - b).join(); if (it.key.split(',').map(deg).join() !== s || new Set(goal).size !== 4) bad(`from cold to warm: ${s}, not ${it.key}`); continue; }
    if (m === 'termo' && /Vilken termometer visar/.test(it.q)) { const v = /kallast/.test(it.q) ? Math.min(...terms) : Math.max(...terms); if (terms.filter((x) => x === v).length !== 1 || 'abcd'[terms.indexOf(v)] !== R[0]) bad(`${it.q} is ${'abcd'[terms.indexOf(v)]}, not ${R[0]}`); continue; }
    if (m === 'termo' && /skiljer det/.test(it.q)) { const d = it.q.match(/−?\d+/g).map(deg), a = Math.abs(d[1] - d[0]); if (parseInt(R[0], 10) !== a) bad(`the difference is ${a}, not ${R[0]}`); if (d.some((x) => !goal.includes(x)) || a > 30) bad('a difference that is not on the page: ' + it.q); inKey(R[0]); continue; }
    if (m === 'spegel' && /^m\d/.test(it.id)) { const sv = $(it.el).closest('.l2-card').find('svg').first().html(), g = [...sv.matchAll(/translate\((-?[\d.]+)[ ,](-?[\d.]+)\)/g)].map((x) => [Number(x[1]), Number(x[2])]), side = ([x, y]) => (x < 30 ? 'v' : x > 70 ? 'h' : y < 30 ? 'u' : 'n'); if (g.length < 2) { bad('no torch or no star'); continue; } const w = [side(g[0]), side(g[1])].sort().join(''), a = { uv: 'snett uppåt', hn: 'snett uppåt', nv: 'snett nedåt', hu: 'snett nedåt' }[w]; if (a !== R[0]) bad(`the mirror must lie ${a}, not ${R[0]}`); continue; }
    if (m === 'luftljud' && /tonen\?$/.test(it.q)) { const w = $('#c [data-w1-own]').map((_, e) => $(e).attr('data-w1-own')).get().filter((x) => /^flaska\d/.test(x)).slice(-3).map((x) => Number(x.slice(6))), v = /ljusaste/.test(it.q) ? Math.max(...w) : Math.min(...w); if (w.length !== 3 || 'abc'[w.indexOf(v)] !== R[0]) bad(`${it.q} is ${'abc'[w.indexOf(v)]}, not ${R[0]}`); continue; }
    if (m === 'byggom' && it.kind === 'ask') { const n = Number((p.child.match(/samma (\d+) klossar/) || [])[1]); if (R[0] !== `${n} klossar`) bad(`there are ${n} bricks, not ${R[0]}`); inKey(R[0]); continue; }
    if (m === 'somn' && /^(När|Hur många timmar sov)/.test(it.q)) { const hrs = p.blue, first = $('#c svg').filter((_, v) => $(v).find('rect[fill="#7FA8D6"]').length).first().find('rect').map((_, e) => $(e).attr('fill')).get(), fr = 19 + first.indexOf('#7FA8D6'), to = fr + hrs - 24, a = /timmar/.test(it.q) ? `${hrs} timmar` : /somnade/.test(it.q) ? `klockan ${fr}` : `klockan ${to}`; if (R[0] !== a) bad(`the squares say ${a}, the page ${R[0]}: ${it.q}`); if (hrs < 9 || hrs > 11) bad('a night outside 9 to 11 hours'); inKey(R[0]); continue; }
    if (m === 'dans') { if (it.id === 'v1' && p.lv === 2) { const long = dance.rows.find((r) => /långa/.test(r.h)).s, u = long.slice(0, 3).join('|'), hit = dance.choose.map((x) => x === u); if (long.some((x, i) => x !== long[i % 3]) || hit.filter(Boolean).length !== 1 || 'abc'[hit.indexOf(true)] !== it.key) bad(`the short program is ${'abc'[hit.indexOf(true)]}, not ${it.key}`); }
      else { const row = dance.rows.find((r) => /^Dansa/.test(r.h)).s, i = { först: 0, 'som nummer två': 1, 'som nummer tre': 2, sist: row.length - 1 }[(it.q.match(/^Vad gör du (.+)\?$/) || [])[1]], a = dance.name(row[i]); if (a !== R[0]) bad(`the sign says ${a}, the page ${R[0]}: ${it.q}`); inKey(R[0]); } continue; }
    if (m === 'vattenvana' && it.kind === 'art') { const a = { '#simrygg': 'ryggläge', '#flytrygg': 'ryggläge', '#simmage': 'magläge', '#glid': 'magläge' }[it.q]; if (a !== it.key) bad(`${it.q} is ${a}, not ${it.key}`); inKey(it.key); continue; }
    /* years and ages, money, the rising land */
    if (m === 'tidslinje' && it.kind === 'letters') { (nums.tid = nums.tid || []).push(['abcde'.indexOf(it.key) + 1, it.q, Number(it.q.slice(0, 4))]); continue; }
    if (m === 'tidslinje' && it.kind === 'art') { const y = it.key.split(',').map(Number); if (y.some((x, i) => i && x <= y[i - 1]) || y.length !== 5 || y.some((x, i) => (i === 1 ? x !== y[0] + 7 || !/När h[oa]n var 7 år/.test(p.child) : !p.child.includes(String(x)))) || !y.includes(1967)) bad('the years are not in order, or not in the text: ' + it.key); continue; }
    if (m === 'tidslinje' && it.kind === 'ask') { const b = Number((p.child.match(/föddes (\d{4})/) || [])[1]), barn = Number((p.child.match(/fick barn år (\d{4})/) || [])[1]), blev = Number((p.child.match(/barn år \d{4} och blev \S+ år (\d{4})/) || p.child.match(/blev (?:mormor|morfar|farmor|farfar) år (\d{4})/) || [])[1]), a = (/fick barn/.test(it.q) ? barn : blev) - b; if (R[0] !== `${a} år`) bad(`the age is ${a}, not ${R[0]}`); if (!/1967/.test(p.child)) bad('no 1967'); inKey(R[0]); continue; }
    if (m === 'veckopeng' && it.kind !== 'ask') { const q = it.q.toLowerCase();
      if (it.kind === 'tf') { const [a, b] = q.split(' och '); if (PENG[a] === undefined || PENG[b] === undefined || a === b) { bad('no price for: ' + q); continue; } const s = PENG[a] + PENG[b]; if ((s <= 50 ? 'ja' : 'nej') !== R[0]) bad(`${q} costs ${s}, the page says ${R[0]}`); }
      else if (/^du köper/.test(q)) { const a = q.replace('du köper ', '').replace(':', ''); if (it.key !== `${50 - PENG[a]} kronor`) bad(`the change is ${50 - PENG[a]}, not ${it.key}`); inKey(it.key); }
      else { const [k, s] = q.match(/\d+(?= kr)/g).map(Number); if (it.key !== `${k / s} veckor`) bad(`${k / s} weeks, not ${it.key}`); inKey(it.key); }
      Object.keys(PENG).forEach((k) => { const r = p.child.toLowerCase().match(new RegExp('(?:^| )' + k + ' (\\d+) kr')); if (r && Number(r[1]) !== PENG[k]) bad(`${k} costs ${r[1]} on the page`); }); continue; }
    if (m === 'loppis' && (it.kind === 'fill' || /^Vad kostar/.test(it.q))) { const q = it.q.replace(/^Vad kostar /, '').replace(/ tillsammans\?$/, '').replace(/:$/, ''); let s;
      if (/^Du köper/.test(q)) s = 20 - LOPP[q.replace(/^Du köper /, '').replace(/ och betalar.*/, '')]; else s = q.split(' och ').reduce((a, w) => { const x = w.match(/^(två|tre) (.+)$/); return a + (x ? { två: 2, tre: 3 }[x[1]] * LOPP[FLER[x[2]]] : LOPP[w]); }, 0);
      const said = it.opts.length ? R[0] : it.key; if (said !== `${s} kronor`) bad(`${q} is ${s} kronor, not ${said}`); inKey(said); Object.keys(LOPP).forEach((k) => { const r = p.child.match(new RegExp(k + ' (\\d+) kr\\b')); if (r && Number(r[1]) !== LOPP[k]) bad(`${k} costs ${r[1]} on the page`); }); continue; }
    if (m === 'landhojning' && it.kind === 'fill') { const y = Number(it.q.match(/\d+/)[0]); if (it.key !== `${y * 8 / 10} cm`) bad(`in ${y} years ${y * 8 / 10} cm, not ${it.key}`); inKey(it.key); continue; }
    /* everything else: the facts above */
    const fact = T[it.kind + '|' + it.q]; if (!fact) { bad(`no fact for: ${it.kind} ${it.q}`); continue; }
    const [a, wrong] = fact.split('~'); if (!a.split('¤').includes(it.key)) bad(`wrong: ${it.q} is ${a}, not ${it.key}`);
    if (it.kind === 'ask' || it.kind === 'tf') { const W = (wrong || '').split('/'), A = a.split('¤'); it.opts.forEach((o) => { if (!o.right && A.includes(o.w)) bad(`two right answers: ${it.q} ${o.w}`); if (!A.includes(o.w) && !W.includes(o.w)) bad(`an answer nobody has read: ${it.q} ${o.w}`); }); if (it.kind === 'ask') inKey(it.key); }
    if (it.kind === 'match' || it.kind === 'fill' || it.kind === 'art') inKey(a);
    if (it.kind === 'match') { const right = $(it.el).parent().parent().find('.l2-card').not('[data-c3-item]').map((_, c) => p.tx(c)).get(); if (right.filter((x) => x === a || x.startsWith(a)).length !== 1) bad(`the partner of ${it.q} stands ${right.filter((x) => x === a).length} times on the right`); }
  }
  if (HELP[m] && p.lv >= HELP[m] && !p.child.includes('116 111')) bad('the page does not say whom the child can talk to');
  if (m === 'gyllene') { if (/islam ”/.test(p.child)) bad('the words from islam stand as a quotation without a source'); if (/förhatligt/.test(p.child) && !/Med enkla ord/.test(p.child)) bad('a hard quotation without easy words'); }
  if (m === 'eld' && /(^|[\d ])Släck/.test(p.child)) bad('the child is told to put out the fire');
  for (const [on, inK] of EXEMPEL[m] || []) if ((m !== 'byggom' || p.lv === 3) && (m !== 'jagbud' || p.lv > 1)) { const here = p.child.includes(on); if (m === 'plats' ? p.lv === 2 && !here && flat.includes(inK) : here !== flat.includes(inK)) bad(`the example in the key ${here ? 'does not fit' : 'fits something that is not on'} the page: ${inK}`); }
  const ledger = Object.entries(nums);
  for (const [k, n] of ledger) { const s = n.slice().sort((x, y) => x[0] - y[0]); if (s.some((x, i) => x[0] !== i + 1)) bad('the numbers are not 1 to ' + s.length); if (n.length > 2 && n.every((x, i) => x[0] === i + 1)) bad('the steps already stand in the right order');
    let rank;
    if (m === 'tidslinje') rank = (x) => Number(x[1].slice(0, 4));
    else if (m === 'ljud') rank = (x) => (LJUD[x[1]] === undefined ? NaN : LJUD[x[1]]);
    else if (m === 'gora') rank = (x) => { const w = x[1].replace('.', '').split(' '), t = w[w.length - 1], v = w[1]; return KEDJA[t] === v ? 1 : v === 'säljer' && KEDJA[t] ? 2 : KOPT[x[1]] && s.some((y) => y[1].endsWith(KOPT[x[1]] + '.')) ? 3 : NaN; };
    else if (m === 'vattenvana') { const txt = p.child.toLowerCase(), stem = { 'doppa huvudet': /doppar/, 'glida från kanten': /glider/, 'flyta på rygg': /flyter/, 'simma på rygg': /simmar [^.]*rygg/, 'blåsa bubblor': /blåser/, 'simma på mage': /simmar [^.]*mage/ }; rank = (x) => (VATTEN.includes(x[1]) ? txt.search(stem[x[1]]) : NaN); }
    else rank = (x) => { const i = (SEQ[m] || []).indexOf(x[1]); return i < 0 ? NaN : i; };
    const r = s.map(rank); if (r.some((x) => Number.isNaN(x) || x < 0)) bad('no place in the order for: ' + s.filter((x, i) => Number.isNaN(r[i]) || r[i] < 0).map((x) => x[1]).join(', ')); else if (r.some((x, i) => i && x <= r[i - 1])) bad('the steps are out of order: ' + s.map((x) => x[1]).join(' > '));
    if (k !== 'tid') s.forEach((x) => { if (!x[1].startsWith('#')) inKey(x[0] + ' ' + (m === 'tidslinje' ? x[1].slice(0, 4) : KORT[x[1]] || x[1].replace(/\.$/, ''))); }); }
  const lets = p.items.filter((x) => /^b\d/.test(x.id)).map((x) => x.key); if (new Set(lets).size !== lets.length) bad('a letter twice');
  return { f: [...f], p };
}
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
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); m = p.mode; f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = b;
      if (s < 6) { sigs.push(b.bodyHtml + b.extraPages[0].bodyHtml); at.push(places(p)); }
      p.items.forEach((it) => { if (it.multi || !it.opts.length || it.kind === 'sort') return; const k = it.opts.length, i = it.opts.findIndex((o) => o.right); if (it.kind === 'tf') { tfs++; if (i === 0) yes++; } else if (!/^(ja|nej)$/.test(it.opts[0].w) && !/^l/.test(it.id)) (pos[k] = pos[k] || Array(k).fill(0))[i]++; });
    }
    ok(!Object.keys(seen).length, `${id} level ${lv}: ` + Object.entries(seen).slice(0, 4).map(([k, s]) => `${k} (seed ${s})`).join('; '));
    ok(new Set(sigs).size === sigs.length, `${id} level ${lv}: copies 1 to 5 repeat a page`);
    if (!OWN.includes(m) && at[0] + at[1]) ok(at[0] !== at[1], `${id} level ${lv}: copies 1 and 2 have the same answer places`);
    if (SEEDS >= 200) { for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 200) ok(a.every((x) => Math.abs(x / n - 1 / k) < 0.09), `${id} level ${lv}: the right answer sits ${a.map((x) => Math.round(100 * x / n)).join('/')} %`); } if (tfs >= 200) ok(Math.abs(yes / tfs - 0.5) < 0.09, `${id} level ${lv}: ${Math.round(100 * yes / tfs)} % are true`); }
  }
  /* render */
  let shots = 0; if (!args.includes('--no-render')) {
    const puppeteer = require('puppeteer'), fs = require('fs'), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'svw2-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    try { for (const id of IDS) for (const lv of [1, 2, 3]) for (let s = 1; s <= SWEEP; s++) { const S = resolveStrings(id, 'sv', types[id]), w = withLevelInstruction(S, id, lv, 'sv'); try { const r = await renderInstance({ type: types[id], theme: null, difficulty: lv, locale: 'sv', strings: { title: w.title, instruction: w.instruction, ...(w.printTitle ? { printTitle: w.printTitle } : {}), source: 'locale' }, variant: s, page, outDir: OUT, baseName: 'x' }); shots++; const bad = [].concat(r.qa.lints || [], r.qa.verify || []); ok(!bad.length, `${id} level ${lv} copy ${s}: ${JSON.stringify(bad).slice(0, 200)}`); } catch (e) { ok(false, `${id} level ${lv} copy ${s}: ${e.message.slice(0, 200)}`); } } } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
  }
  /* poison */
  let poisons = 0; if (!args.includes('--no-poison') && !ONLY.length) {
    const swap2 = (s, a, b) => s.split(a).join('\u0001').split(b).join(a).split('\u0001').join(b);
    const flip = (h, re) => { const x = h.match(re); if (!x) return h; return h.replace(x[0], x[0].replace(/data-c3-right="(\d)"/g, (_, d) => `data-c3-right="${d === '1' ? 0 : 1}"`)); };
    const first = (id, lv, fn, want, extraFn) => { const b = clean[id + '|' + lv]; if (!b) return ok(false, `poison ${id}: no page`); const e = b.extraPages[0].bodyHtml; const c = faults(b.bodyHtml, e).f, h = fn ? fn(b.bodyHtml) : b.bodyHtml, x = extraFn ? extraFn(e) : e, d = faults(h, x).f; poisons++; ok(!c.length, `poison ${id}: the clean page fails: ${c[0]}`); ok((h !== b.bodyHtml || x !== e) && d.some((q) => want.test(q)), `poison ${id} level ${lv} ${want}: not found (${d.slice(0, 2).join('; ')}${h === b.bodyHtml && x === e ? 'nothing changed' : ''})`); };
    const keyOf = (re) => (h) => { const k = [...h.matchAll(re)]; const set = (x, w) => x.replace(/data-c3-key="[^"]*"/, `data-c3-key="${w}"`); return k.length > 1 ? h.replace(k[0][0], set(k[0][0], k[1][1])).replace(k[1][0], set(k[1][0], k[0][1])) : h; };
    const turn = (h, id) => { const re = new RegExp(`data-c3-item="${id}"[\\s\\S]*?(?=data-c3-item="|$)`), x = h.match(re); if (!x) return h; const r = [...x[0].matchAll(/data-c3-right="(\d)"/g)].map((q) => q[1]); let i = 0; const n = r.slice(1).concat(r[0]); return h.replace(x[0], () => x[0].replace(/data-c3-right="\d"/g, () => `data-c3-right="${n[i++]}"`)); };
    const LETTER = /data-c3-item="b\d" data-c3-key="(\w)"/g, NUM = /data-c3-item="n\d+" data-c3-key="(\d)"/g, MATCH = /data-c3-item="v\d" data-c3-key="([^"]+)"/g;
    for (const [id, lv, re] of [['G2-681', 1, LETTER], ['G2-018', 1, LETTER], ['G2-018', 2, LETTER], ['G2-833', 2, LETTER], ['G2-028', 2, /data-c3-item="n\d" data-c3-key="([a-e])"/g], ['G2-029', 2, NUM], ['G2-029', 3, /data-c3-item="n\d" data-c3-key="([^"]+)"/g]]) first(id, lv, keyOf(re), /is not at/);
    for (const [id, lv] of [['G2-699', 3], ['G2-681', 3], ['G2-680', 2], ['G2-684', 2], ['G2-685', 1], ['G2-023', 3], ['G2-030', 1], ['G2-031', 2], ['G2-035', 2], ['G2-810', 2], ['G2-020', 2], ['G2-835', 1], ['G2-859', 2], ['G2-912', 1]]) first(id, lv, keyOf(NUM), /out of order|does not name/);
    first('G2-025', 2, keyOf(NUM), /out of order/);
    for (const [id, lv] of [['G2-016', 1], ['G2-017', 1], ['G2-022', 1], ['G2-027', 2], ['G2-029', 1], ['G2-030', 3], ['G2-028', 1], ['G2-615', 3], ['G2-588', 1], ['G2-904', 1], ['G2-884', 1], ['G2-696', 1]]) first(id, lv, keyOf(MATCH), /wrong:/);
    first('G2-028', 3, keyOf(/data-c3-item="w\d" data-c3-key="([^"]+)"/g), /wrong:/);
    first('G2-018', 3, keyOf(/data-c3-item="w\d" data-c3-key="([^"]+)"/g), /is not at/);
    for (const [id, lv] of [['G2-032', 1], ['G2-816', 1], ['G2-026', 3], ['G2-912', 3], ['G2-019', 1], ['G2-586', 1], ['G2-677', 3], ['G2-902', 2], ['G2-906', 1]]) first(id, lv, (h) => turn(h, 'q1'), /stamp says|wrong:/);
    first('G2-833', 3, keyOf(/data-c3-item="q\d" data-c3-key="([^"]+)"/g), /is not at|stamp/);
    first('G2-902', 2, (h) => h.replace(/data-c3-item="t1" data-c3-key="[^"]+"/, 'data-c3-item="t1" data-c3-key="21"'), /thermometer shows/);
    first('G2-902', 3, (h) => h.replace(/(data-c3-item="o1" data-c3-key=")([^,"]+), ([^,"]+)/, '$1$3, $2'), /from cold to warm/);
    first('G2-902', 3, (h) => h.replace(/skiljer det mellan (\S+)/, 'skiljer det mellan −17'), /the difference is|not on the page/);
    first('G2-902', 1, (h) => h.replace(/(<rect x="41" y=")([\d.]+)/, (z, a, y) => a + (Number(y) + 9.7)), /thermometer shows/);
    first('G1-631', 1, (h) => turn(h, 'm1'), /mirror must lie|stamp/);
    first('G1-161', 2, (h) => h.replace(/flaska1/g, 'flaskaX').replace(/flaska3/g, 'flaska1').replace(/flaskaX/g, 'flaska3'), /tonen\? is/);
    first('G2-021', 2, (h) => h.replace(/data-c3-item="v1" data-c3-key="(\w)"/, (z, k) => z.replace(`key="${k}"`, `key="${k === 'a' ? 'b' : 'a'}"`)), /short program/);
    first('G2-021', 3, (h) => h.replace(/data-c3-key="([01]{9})"/, (z, k) => `data-c3-key="${k.slice(1)}${k[0]}"`), /wrong step/);
    first('G2-021', 1, (h) => turn(h, 'q1'), /the sign says|stamp/);
    first('G2-019', 1, (h) => h.replace('fill="#7FA8D6"', 'fill="#FFFFFF"'), /squares say/);
    first('G2-586', 1, (h) => h.replace(/samma (\d+) klossar/, (z, n) => `samma ${Number(n) + 1} klossar`), /there are/);
    first('G2-912', 3, (h) => h.replace(/föddes 19(\d\d)/, (z, y) => `föddes 19${Number(y) - 1}`), /the age is|not in order/);
    first('G2-912', 2, keyOf(/data-c3-item="b\d" data-c3-key="(\w)"/g), /out of order/);
    first('G2-676', 1, (h) => turn(h, 's1'), /costs|stamp/);
    first('G2-676', 2, (h) => h.replace(/data-c3-key="\d+ kronor"/, 'data-c3-key="13 kronor"'), /the change is/);
    first('G2-676', 3, (h) => h.replace(/data-c3-key="\d+ veckor"/, 'data-c3-key="9 veckor"'), /weeks, not/);
    first('G2-906', 2, (h) => h.replace(/data-c3-key="\d+ kronor"/, 'data-c3-key="1 kronor"'), /kronor, not/);
    first('G2-906', 3, (h) => h.replace(/data-c3-key="\d+ kronor"/, 'data-c3-key="1 kronor"'), /kronor, not/);
    first('G2-035', 3, (h) => h.replace(/data-c3-key="\d+ cm"/, 'data-c3-key="7 cm"'), /years/);
    first('G2-016', 2, (h) => h.replace(/data-c3-multi="1" data-c3-key="([01]+)"/, (z, k) => z.replace(k, k.replace(/[01]/g, (d) => 1 - d))), /marks and the boxes/);
    first('G2-022', 3, (h) => h.replace('Kryssa två', 'Kryssa tre'), /heading says/);
    first('G2-031', 3, (h) => h.split('Buddha').join('Zeus').split('Luther').join('Zeus'), /no fact|twice/);
    first('G2-025', 3, keyOf(/data-c3-item="p\d" data-c3-key="([^"]+)"/g), /is (rygg|mag)läge/);
    first('G2-800', 1, (h) => { const x = h.match(/data-c3-item="r1"[\s\S]*?(?=data-c3-item="r2")/)[0]; return h.replace(x, x.replace(/data-c3-right="0"/, 'data-c3-right="1"')); }, /right boxes/);
    first('G2-833', 1, (h) => { const k = [...h.matchAll(MATCH)]; return h.replace(k[0][0], k[0][0].replace(k[0][1], k[1][1])); }, /one sign, two words/);
    first('G2-808', 3, (h) => h.replace('Vad är ett jag-budskap?', 'Vad är undefined?'), /hole/);
    first('G2-808', 1, (h) => h.replace('Kryssa', 'Kryssa \u{1F600}'), /emoji/);
    first('G2-036', 1, (h) => swap2(h, 'med vit päls', 'med brun päls'), /wrong: haren/); first('G2-036', 2, (h) => turn(h, 'q1'), /stamp says/); first('G2-036', 3, (h) => turn(h, 'q2'), /stamp says/); first('G2-036', 1, keyOf(MATCH), /wrong:/);
    first('G2-032', 1, null, /the key has no answer/, (e) => e.replace(/a Jag/, '1 Jag')); first('G2-816', 1, (h) => h.replace(/(class="[^"]*(?:s1|c3|l2)-letter[^"]*"[^>]*>)a</, '$1x<'), /no letter on the page/);
    first('G2-808', 3, null, /the example in the key/, (e) => e.replace(/tränger dig före|avbryter mig|inte får vara med|ritar på mitt papper|glömmer min bok/, 'sjunger')); first('G2-036', 2, null, /the example in the key/, (e) => { const on = ['ekorren', 'gräsanden', 'mullvaden', 'bävern'], x = on.find((y) => e.includes(y + ' passar')), z = on.find((y) => !e.includes(y[0].toUpperCase() + y.slice(1) + ' ')); return x && z ? e.replace(x + ' passar', z + ' passar') : e; }); first('G2-586', 3, null, /the example in the key/, (e) => e.replace(/muren kan|i huset kan|tornet når|bilen kan|genom porten/, 'det går'));
    for (const [id, lv] of [['G2-027', 1], ['G2-027', 2], ['G2-027', 3], ['G2-033', 2], ['G2-816', 1]]) first(id, lv, (h) => h.replace(/116[\s\u00A0]111/g, '0').replace(/116&nbsp;111/g, '0'), /whom the child can talk to/);
    first('G2-032', 2, (h) => h.replace(/(islam<\/div>[^>]*>)/, '$1”'), /as a quotation/); first('G2-684', 2, (h) => h.replace('En vuxen släcker, om', 'Släck, om'), /put out the fire/);
    first('G2-808', 1, null, /not whole/, (e) => e.replace(/(data-c3-teacher="1"[^>]*>)[^<]*</, '$1<'));
    first('G2-684', 2, null, /does not name|no key/, (e) => e.replace(/(Rädda|Varna|Larma|Släck)[^<·]*/g, 'x'));
    first('G2-808', 1, (h) => h.replace(/(class="c3-num"[^>]*>)1</, '$10<'), /number 0/);
  }
  /* no word tells the answer in the rows of statements (qa/_vf-words.js, 23 December 2026); the order in a row of four belongs to the kit, so no rule of rhythm here */
  { const v = require('./_vf-words.js').gate('wave-yha-sv', { only: ONLY, rhythm: false, poison: !args.includes('--no-poison') }); ok(true); v.faults.forEach((x) => ok(false, x)); v.poisons.forEach(([name, found]) => { poisons++; ok(found, 'poison: not found: ' + name); }); }
  console.log(`verify-sv-world-2: ${pass} passed, ${fails.length} failed | ${IDS.length} types, ${pages} pages read, ${shots} rendered, ${poisons} poisons | ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, 60).forEach((f) => console.log('  FAIL ' + f.slice(0, 420))); process.exit(fails.length ? 1 : 0);
})();
