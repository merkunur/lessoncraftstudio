/**
 * _nl-world-1-checks-data.js: the questions of the checks of the Dutch groep 3 world units (batch nl-units-world-1, 2026-12-23),
 * read by nl.world-1-checks.js. Written for these checks; none stands on a worksheet. The teacher reads the question and the
 * answers aloud.
 *   V(true|false, 'Zin.', fig?)           waar / niet waar
 *   P('Vraag?', 'right wrong …', fig?)    pictures, the right one first, separated by ' | '
 *   Q('Vraag?', 'right | wrong | …', fig?) a few words, the right ones first (from January on)
 * 'theme/noun=woord' prints the word under the picture, '=(woord)' keeps it for the key.
 */
'use strict';
const T = {};
const V = (yn, q, f) => ({ q, yn, f });
const P = (q, s, f, o) => ({ q, pics: s.split('|').map((x) => x.trim()), f, ...o });
const Q = (q, s, f, o) => { const [right, ...wrong] = s.split('|').map((x) => x.trim()); return { q, right, wrong, f, ...o }; };
const add = (id, ...items) => { T[id] = items; };

/* ================================================================ natuur en techniek */
/* 1 dieren dichtbij (week 1 tot en met 4) */
add('G1-761',
  P('Waar kan een kat goed aan krabben?', 'w:klosbrada=(de krabpaal) | su/poisson-aquarium=(het aquarium) | 1:foin=(het hooi)'),
  P('Wat drinkt een konijn?', '1:eau=(water) | breakfast/juice=(sap) | w:mjolk=(melk)'),
  P('Het konijn is ziek. Wie kan helpen?', 'occupations/veterinarian=(de dierenarts) | occupations/baker=(de bakker) | occupations/teacher=(de juf)'),
  P('Waarin woont een goudvis?', 'su/poisson-aquarium=(het aquarium) | w:bur=(het hok) | w:kattlada=(de kattenbak)'),
  V(true, 'Een huisdier moet ook in de vakantie eten krijgen.'), V(false, 'Een konijn woont graag in zijn eentje.'), V(true, 'Ik was mijn handen als ik een dier heb geaaid.'), V(false, 'Een cavia kan een dag zonder water.'));
add('G1-768',
  P('Welke hond is blij?', 'su/hund-freut-sich=(hij kwispelt) | su/hund-knurrt=(hij gromt) | su/hund-hat-angst=(hij kruipt weg)'),
  P('Welke kat heeft het naar haar zin?', 'su/katze-schnurrt=(zij spint) | su/katze-faucht=(zij blaast) | su/katze-hat-angst=(zij is bang)'),
  P('Welke hond is bang?', 'su/hund-hat-angst=(hij kruipt weg) | su/hund-freut-sich=(hij kwispelt) | su/hund-knurrt=(hij gromt)'),
  P('Welke kat zegt: kom niet dichterbij?', 'su/katze-faucht=(zij blaast) | su/katze-schnurrt=(zij spint)'),
  V(false, 'Een hond die kwispelt, mag je altijd aaien.'), V(true, 'Ik moet eerst aan de baas vragen of ik de hond mag aaien.'), V(false, 'Een hond die gromt, wil spelen.'), V(true, 'Als een hond eet, laat je hem met rust.'));
add('G1-201',
  P('Welk dier is een vogel?', 'birds 2/seagull=(de meeuw) | animals/bat=(de vleermuis) | insects and bugs/butterfly=(de vlinder)'),
  P('Welk dier heeft schubben?', 'reptiles and Amphibians/iguana=(de leguaan) | forest creatures/fox=(de vos) | birds 2/owl=(de uil)'),
  P('Welk dier heeft veren?', 'birds 2/penguin=(de pinguïn) | animals/bat=(de vleermuis) | ocean life/fish=(de vis)'),
  P('Welk dier heeft een vacht?', 'forest creatures/fox=(de vos) | birds 2/duck=(de eend) | reptiles and Amphibians/gecko=(de gekko)'),
  V(true, 'Alle vogels hebben veren.'), V(false, 'Alle dieren die vliegen, zijn vogels.'), V(false, 'Een schildpad heeft een vacht.'), V(true, 'Alle zoogdieren drinken melk als ze jong zijn.'));
add('G1-202',
  P('Welk dier leeft in het water?', 'ocean life/octopus=(de octopus) | animals/rabbit=(het konijn) | farm animals/horse=(het paard)'),
  P('Welk dier leeft op het land?', 'zoo animals/elephant=(de olifant) | ocean life/jellyfish=(de kwal) | ocean life/shark=(de haai)'),
  P('Welk dier woont in het bos?', 'su/ekorre=(de eekhoorn) | ocean life/crab=(de krab) | zoo animals/lion=(de leeuw)'),
  P('Welk dier kan in het water en op het land leven?', 'forest creatures/frog=(de kikker) | ocean life/shark=(de haai) | su/ekorre=(de eekhoorn)'),
  V(true, 'Een dier woont waar het eten kan vinden.'), V(false, 'Een eend kan niet op het land lopen.'), V(true, 'Een vis kan niet lang buiten het water.'), V(false, 'Een regenworm woont in een nest in de boom.'));
add('G1-206',
  P('Welk dier is een planteneter?', 'farm animals/cow=(de koe) | zoo animals/lion=(de leeuw) | ocean life/shark=(de haai)'),
  P('Welk dier eet vlees?', 'zoo animals/tiger=(de tijger) | zoo animals/giraffe=(de giraf) | farm animals/horse=(het paard)'),
  P('Wat eet een konijn?', '1:foin=(hooi) | At the Supermarket/ham=(ham) | At the Supermarket/cheese=(kaas)'),
  P('Welk dier vangt andere dieren?', 'animals/cat=(de kat) | farm animals/sheep=(het schaap) | animals/rabbit=(het konijn)'),
  V(false, 'Een kikker eet gras.'), V(true, 'Een vos eet ook muizen.'), V(true, 'Een geit eet bladeren en gras.'), V(false, 'Een groot dier is altijd een vleeseter.'));
add('G1-751',
  P('Wat geeft de koe?', 'breakfast/milk=(melk) | breakfast/honey=(honing) | su/wollfaden=(wol)'),
  P('Van welk dier krijgen we wol?', 'farm animals/sheep=(het schaap) | farm animals/hen=(de kip) | farm animals/cow=(de koe)'),
  P('Wat maken bijen?', 'breakfast/honey=(honing) | bakery/egg=(een ei) | breakfast/milk=(melk)'),
  P('Wat wordt van melk gemaakt?', 'At the Supermarket/cheese=(kaas) | breakfast/honey=(honing) | bakery/egg=(een ei)'),
  V(false, 'Boter maken we van eieren.'), V(true, 'Van melk kunnen we ook yoghurt maken.'), V(false, 'Uit elk ei komt een kuiken.'), V(true, 'Een schaap wordt een keer per jaar geschoren.'));

/* 2 het bos in de herfst (week 5 tot en met 8) */
add('G1-754',
  P('Wat zit als een jas om het hout?', '1:ecorce=(de schors) | su/eichenblatt=(het blad) | su/buchenzweig=(het takje)'),
  P('Wat vangt het licht van de zon?', 'su/eichenblatt=(het blad) | 1:ecorce=(de schors) | 1:gland=(de eikel)'),
  P('Wat is geen deel van een boom?', 'forest creatures/snail=(de slak) | su/buchenzweig=(het takje) | 1:ecorce=(de schors)'),
  P('Omcirkel het takje.', 'su/buchenzweig=(het takje) | su/eichenblatt=(het blad) | 1:ecorce=(de schors)'),
  V(true, 'De wortels nemen water op.'), V(false, 'De kroon van de boom zit onder de grond.'), V(false, 'De bladeren groeien aan de wortels.'), V(true, 'De stam draagt de takken.'));
add('G1-764',
  P('Welk blad hoort bij de eikel?', 'su/eichenblatt=(het blad van de eik) | su/kastanienblatt=(het blad van de kastanjeboom) | su/lindenblatt=(het blad van de linde)', '1:gland'),
  P('Welk blad lijkt op een hand met vingers?', 'su/kastanienblatt=(het blad van de kastanjeboom) | su/lindenblatt=(het blad van de linde) | su/buchenblatt=(het blad van de beuk)'),
  P('Omcirkel het beukennootje.', 'su/buchecker=(het beukennootje) | 1:gland=(de eikel) | su/kastanie=(de kastanje)'),
  P('Welk blad heeft de vorm van een hart?', 'su/lindenblatt=(het blad van de linde) | su/eichenblatt=(het blad van de eik) | 1:feuilleErable=(het blad van de esdoorn)'),
  V(false, 'Kastanjes van de paardenkastanje kun je eten.'), V(true, 'Uit een eikel kan een nieuwe eik groeien.'), V(true, 'Aan het blad kun je een boom herkennen.'), V(false, 'Aan een eik groeien kastanjes.'));
add('G1-951',
  P('Welke naalden staan met twee bij elkaar?', '!naaldden=(de den) | !naaldspar=(de spar) | !naaldlariks=(de lariks)'),
  P('Welke naalden staan in een bosje?', '!naaldlariks=(de lariks) | !naaldden=(de den) | !naaldspar=(de spar)'),
  P('Wat groeit er aan een den?', 'w:tallkotte=(een dennenappel) | su/kastanie=(een kastanje) | breakfast/apple=(een appel)'),
  P('Wat komt van een loofboom?', 'su/eichenblatt=(het blad) | su/fichtenzweig=(het takje van de spar) | su/tallkvist=(het takje van de den)'),
  V(true, 'De spar blijft in de winter groen.'), V(false, 'Een dennenappel is fruit.'), V(true, 'De lariks verliest in de herfst zijn naalden.'), V(false, 'Een eik houdt in de winter zijn groene bladeren.'));
add('G1-769',
  P('Je ziet een paddenstoel in het bos. Wat mag je doen?', 'o:lupp=(met een loep kijken) | !proeven=(een hapje nemen) | !trappen=(hem omtrappen)'),
  P('Je wilt de paddenstoel onthouden. Wat doe je?', 'classroom/pencil=(hem tekenen) | w:kasse=(een tas vol plukken) | !proeven=(een hapje nemen)'),
  P('Een klein kind wil een paddenstoel pakken. Wat is slim?', 'P:svampvisa=(een volwassene erbij halen) | !proeven=(zelf proeven) | !trappen=(hem omtrappen)'),
  V(false, 'Als een slak van een paddenstoel eet, kan ik hem ook eten.'), V(true, 'Paddenstoelen helpen om dode bladeren op te ruimen.'), V(false, 'Aan de kleur zie je of een paddenstoel giftig is.'), V(true, 'Van een paddenstoel zie je niet alles: er zit ook een deel onder de grond.'));
add('G1-763',
  P('Wat oogsten we in de herfst?', 'vegetables/pumpkin=(de pompoen) | fruits/strawberry=(de aardbei) | su/spargel=(de asperge)'),
  P('Wat is in juni rijp?', 'fruits/strawberry=(de aardbei) | vegetables/pumpkin=(de pompoen) | su/gruenkohl=(de boerenkool)'),
  P('Wat staat er in de winter nog op het land?', 'su/gruenkohl=(de boerenkool) | fruits/cherry=(de kers) | fruits/strawberry=(de aardbei)'),
  P('Wat groeit onder de grond?', 'vegetables/potato=(de aardappel) | fruits/apple=(de appel) | vegetables/pumpkin=(de pompoen)'),
  V(true, 'Nederlandse appels worden in de herfst geplukt.'), V(false, 'Alle groenten zijn op hetzelfde moment rijp.'), V(false, 'Boerenkool gaat dood zodra het koud wordt.'), V(true, 'Aardbeien in december komen vaak van ver of uit een kas.'));
add('G1-753',
  P('Welk dier slaapt de hele winter?', 'forest creatures/hedgehog=(de egel) | su/hare=(de haas) | w:talgoxe=(de koolmees)'),
  P('Welke vogel vliegt in de herfst naar een warm land?', 'P:svala=(de boerenzwaluw) | w:talgoxe=(de koolmees) | su/amsel=(de merel)'),
  P('Welk dier verstopt in de herfst eten voor de winter?', 'su/ekorre=(de eekhoorn) | forest creatures/frog=(de kikker) | P:svala=(de boerenzwaluw)'),
  P('Welk dier blijft in de winter wakker?', 'forest creatures/fox=(de vos) | forest creatures/hedgehog=(de egel) | animals/bat=(de vleermuis)'),
  V(false, 'Alle vogels gaan in de herfst weg.'), V(true, 'Als een egel slaapt, laat je hem rustig liggen.'), V(true, 'Een kikker kruipt in de winter weg.'), V(false, 'Een eekhoorn slaapt de hele winter door.'));

/* 3 licht en schaduw (week 9 tot en met 12) */
add('G1-629',
  P('In welke doos kun je iets zien?', 'c:lada1=(de doos met licht) | c:lada0=(de doos zonder licht)'),
  P('Wat geeft zelf licht?', 'o:sol=(de zon) | furniture/mirror=(de spiegel) | o:lupp=(de loep)'),
  P('Wat helpt je om in het donker iets te zien?', 'camping/flashlight=(de zaklamp) | o:lupp=(de loep) | summer/sunglasses=(de zonnebril)'),
  P('Wat geeft zelf geen licht?', 'furniture/mirror=(de spiegel) | 6:bougie=(de kaars) | camping/flashlight=(de zaklamp)'),
  V(true, 'Zonder licht kun je niets zien.'), V(false, 'Een kat kan ook zien zonder licht.'), V(true, 'Overdag krijgen we licht van de zon.'), V(false, 'In een dichte doos zie je na lang wachten toch iets.'));
add('G1-630',
  P('Waar gaat het licht goed doorheen?', '1:verre=(een leeg glas) | 6:cartonplat=(karton) | 6:planchette=(een plankje)'),
  P('Wat houdt het licht helemaal tegen?', '6:brique1=(een baksteen) | 6:vitre=(een raam) | 1:verre=(een leeg glas)'),
  P('Waar gaat maar een beetje licht doorheen?', '6:calque=(overtrekpapier) | 6:cartonplat=(karton) | 6:brique1=(een baksteen)'),
  P('Wat maakt de donkerste schaduw?', 'toys/teddy_bear=(een knuffelbeer) | 1:verre=(een leeg glas) | 6:vitre=(een raam)'),
  V(false, 'Licht gaat door elk ding heen.'), V(true, 'Achter een plankje ontstaat een schaduw.'), V(false, 'Een dunne sjaal houdt al het licht tegen.'), V(true, 'Een schaduw is een plek waar minder licht komt.'));
add('G1-631',
  P('Waarin kun je jezelf goed zien?', 'furniture/mirror=(een spiegel) | 6:cartonplat=(karton) | 6:brique1=(een baksteen)'),
  P('Je hebt geen spiegel. Waarin zie je toch je gezicht?', '5:tasseeau=(stil water) | w:kudde=(een kussen) | 6:planchette=(een plankje)'),
  P('Wat kaatst het licht van de zaklamp goed terug?', 'o:sked=(een nieuwe lepel) | clothing/sweater=(een trui) | w:kudde=(een kussen)'),
  P('Wat kaatst het licht niet goed terug?', 'clothing/sweater=(een trui) | furniture/mirror=(een spiegel) | o:sked=(een nieuwe lepel)'),
  V(false, 'Een spiegel maakt zelf licht.'), V(true, 'Iets wat glad en glanzend is, spiegelt goed.'), V(true, 'Met een spiegel kun je een lichtvlek op de muur laten dansen.'), V(false, 'In een ruwe muur kun je jezelf zien.'));
add('G1-633',
  P('We spreken af: één flits is nee, één flits meer is ja. Wat is ja?', '!flits2=(twee flitsen) | !flits1=(één flits) | !flits3=(drie flitsen)'),
  P('We spreken af: twee flitsen is ja, één flits minder is nee. Wat is nee?', '!flits1=(één flits) | !flits3=(drie flitsen) | !flits2=(twee flitsen)'),
  P('Waarmee kun je in het donker een bericht seinen?', 'camping/flashlight=(de zaklamp) | o:lupp=(de loep) | classroom/pencil=(het potlood)'),
  V(true, 'Je spreekt eerst af wat een flits betekent.'), V(false, 'De ander begrijpt de flitsen ook zonder afspraak.'), V(false, 'Een zaklamp zie je in de felle zon het best.'), V(true, 'Met licht kun je iets zeggen zonder te praten.'));
add('G1-870',
  P('Welke lamp helpt schepen in de nacht?', '!vuurtoren=(de vuurtoren) | 5:lampebureau=(de bureaulamp) | camping/flashlight=(de zaklamp)'),
  P('Welke lamp heb je nodig bij het lezen aan tafel?', '5:lampebureau=(de bureaulamp) | !vuurtoren=(de vuurtoren) | !fietslamp=(de fietslamp)'),
  P('Welke lamp gebruikten mensen toen er nog geen stroom was?', 'w:fotogen=(de petroleumlamp) | 5:lampebureau=(de bureaulamp) | camping/flashlight=(de zaklamp)'),
  P('Welke lamp verlicht de straat?', '5:lampadaire3=(de lantaarnpaal) | 5:lampefront=(de hoofdlamp) | w:fotogen=(de petroleumlamp)'),
  V(false, 'Een kind van zes mag zelf een kaars aansteken.'), V(true, 'In het donker heeft een fiets voor en achter licht nodig.'), V(false, 'Als je weggaat, laat je de lamp branden.'), V(true, 'Mensen maakten licht met vuur voor er stroom was.'));

/* 4 geluid (week 13 tot en met 16) */
add('G1-626',
  P('Welk ding maakt geluid als een snaar trilt?', 'music/guitar=(de gitaar) | music/drum=(de trommel) | christmas/bell=(de bel)'),
  P('Welk ding maakt geluid als het vel trilt?', 'music/drum=(de trommel) | music/guitar=(de gitaar) | music/flute=(de fluit)'),
  P('Wat laat je trillen op de rand van de tafel?', '!liniaal=(de liniaal) | christmas/bell=(de bel) | music/drum=(de trommel)'),
  P('Wat hoor je nog even nadat je erop tikt?', 'christmas/bell=(de bel) | w:kudde=(het kussen) | toys/teddy_bear=(de knuffelbeer)'),
  V(true, 'Als je praat, trilt er iets in je keel.'), V(false, 'Een trommel is stil en trilt niet als je erop slaat.'), V(true, 'Als je de bel vastpakt, stopt het geluid.'), V(false, 'Een snaar maakt geluid zonder te bewegen.'));
add('G1-627',
  P('De proef met de rijst. Wat doe je eerst?', '!kom1=(folie spannen) | !kom2=(rijst strooien) | !kom3=(geluid maken)'),
  P('De proef met de rijst. Wat zie je als je geluid maakt?', '!kom4=(de rijst springt) | !kom2=(de rijst ligt stil)'),
  P('De rijst ligt op de folie. Wat doe je nu?', '!kom3=(geluid maken) | !kom1=(folie spannen)'),
  V(false, 'De rijst springt omdat je de kom aanraakt.'), V(true, 'Bij harder geluid springt de rijst hoger.'), V(false, 'Geluid kan niet door de lucht.'), V(true, 'Geluid kan iets laten bewegen zonder dat je het aanraakt.'));
add('G1-628',
  P('Bij welk touw hoor je de ander goed?', '!touwstrak=(het touw is strak) | !touwslap=(het touw hangt slap) | !touwvast=(iemand houdt het touw vast)'),
  P('Je maakt een bekertelefoon. Wat doe je eerst?', '!beker1=(gaatjes prikken) | !beker3=(een knoop leggen) | !beker4=(praten)'),
  P('Je maakt een bekertelefoon. Wat doe je het laatst?', '!beker4=(praten) | !beker2=(het touw erdoor halen) | !beker1=(gaatjes prikken)'),
  V(true, 'Het geluid gaat door het touw naar de andere beker.'), V(false, 'Je hoort de ander beter als iemand het touw vastpakt.'), V(true, 'De één praat en de ander luistert.'), V(false, 'Met een slap touw werkt de bekertelefoon ook goed.'));
add('G1-161',
  P('Welk instrument bespeel je met je adem?', 'music/trumpet=(de trompet) | music/drum=(de trommel) | music/guitar=(de gitaar)'),
  P('Welk instrument heeft snaren?', 'music/harp=(de harp) | music/trumpet=(de trompet) | music/cymbals=(de bekkens)'),
  P('Op welk instrument sla je met stokjes?', 'music/xylophone=(de xylofoon) | music/flute=(de fluit) | music/saxophone=(de saxofoon)'),
  P('Waar blaas je op?', 'o:visselpipa=(het fluitje) | music/harp=(de harp) | music/drum=(de trommel)'),
  V(false, 'Je blaast in een trommel om geluid te maken.'), V(true, 'In een fluit trilt de lucht.'), V(true, 'Je kunt over de rand van een lege fles blazen en iets horen.'), V(false, 'Een volle fles klinkt precies hetzelfde als een lege fles.'));
add('G2-859',
  P('Wat maakt heel zacht geluid?', 'c:viska=(fluisteren) | vehicles/fire_truck=(een sirene) | 2:motorsag=(een kettingzaag)'),
  P('Wat maakt heel hard geluid?', 'tools/electric_drill=(een boor) | insects and bugs/butterfly=(een vlinder) | 2:lovbrunt=(een blad dat valt)'),
  P('Wat beschermt je oren tegen hard geluid?', 'w:horselkapor=(oorkappen) | summer/sunglasses=(een zonnebril) | winter/mittens=(wanten)'),
  P('Bij welk werk heb je oorkappen nodig?', '2:motorsag=(zagen met een kettingzaag) | c:viska=(fluisteren) | classroom/book=(lezen)'),
  V(true, 'Van heel hard geluid kunnen je oren kapotgaan.'), V(false, 'Geluid klinkt harder als je verder weg gaat staan.'), V(false, 'Oren die kapot zijn door lawaai, worden altijd vanzelf weer goed.'), V(true, 'De muziek zachter zetten is goed voor je oren.'));

/* 5 winter: weer en vogels (week 17 tot en met 20) */
add('G1-362',
  P('Bij welk weer neem je een paraplu mee?', 'weather/rainy=(regen) | weather/sunny=(zon) | weather/rainbow=(een regenboog)'),
  P('Welk teken hoort bij onweer?', 'weather/thunderstorm=(onweer) | weather/snowflake=(sneeuw) | weather/sunny=(zon)'),
  P('Wat kan er vallen als het vriest?', 'weather/snowflake=(sneeuw) | weather/rainbow=(een regenboog) | weather/sunny=(zon)'),
  P('De hele dag is de lucht grijs. Welk teken past?', 'weather/cloudy=(bewolkt) | weather/sunny=(zon) | weather/rainbow=(een regenboog)'),
  V(false, 'In de winter schijnt de zon niet.'), V(true, 'Het weerbericht vertelt wat voor weer we kunnen verwachten.'), V(true, 'Een regenboog zie je als het regent en de zon schijnt.'), V(false, 'Het weerbericht klopt altijd precies.'));
add('G1-772',
  P('Wie liep hier door de sneeuw?', 'su/amsel=(de merel) | animals/cat=(de kat) | su/radjur=(de ree)', '4:trmerle'),
  P('Wie heeft dit spoor gemaakt?', 'animals/cat=(de kat) | su/radjur=(de ree) | su/amsel=(de merel)', '4:trchat'),
  P('Van welk dier is dit spoor?', 'su/radjur=(de ree) | su/amsel=(de merel) | animals/cat=(de kat)', '4:trchevreuil'),
  P('Welk dier sprong hier?', 'su/hare=(de haas) | su/amsel=(de merel) | animals/cat=(de kat)', '4:trlievre'),
  V(true, 'In sneeuw en modder zie je sporen goed.'), V(false, 'In het spoor van een kat zie je de nagels.'), V(true, 'Aan een spoor zie je welke kant een dier op ging.'), V(false, 'Een vogel laat ronde kussentjes achter in de sneeuw.'));
add('G1-952',
  P('Welke vogel zie je hier de hele winter?', 'su/meise=(de pimpelmees) | w:tornseglare=(de gierzwaluw) | su/kuckuck=(de koekoek)'),
  P('Welke vogel vertrekt voor de winter?', 'P:svala=(de boerenzwaluw) | !huismus=(de huismus) | P:skata=(de ekster)'),
  Q('Waarom vertrekt de zwaluw in de herfst?', 'er zijn hier te weinig insecten | ze heeft geen nest meer | de nachten zijn te donker', 'P:svala'),
  Q('Wanneer komen de trekvogels terug?', 'in de lente | in de herfst | in de winter'),
  V(false, 'Een huismus is een trekvogel.'), V(true, 'De grutto is een trekvogel.'), V(false, 'Een trekvogel slaapt de hele winter in zijn nest.'), V(true, 'Een standvogel blijft het hele jaar.'));
add('G1-162',
  P('Welke boom hoort bij de winter?', '6:hiver=(de winter) | 6:ete=(de zomer) | 6:printemps=(de lente)'),
  P('Welke boom hoort bij de herfst?', '6:automne=(de herfst) | 6:ete=(de zomer) | 6:hiver=(de winter)'),
  P('Op welke thermometer is het het koudst?', '!therm1=(bijna nul graden) | !therm14=(een beetje warm) | !therm28=(heel warm)'),
  P('Het is een warme zomerdag. Welke thermometer past?', '!therm28=(heel warm) | !therm1=(bijna nul graden)'),
  V(true, 'In de zomer is het ’s avonds lang licht.'), V(false, 'In de lente vallen de bladeren van de bomen.'), V(false, 'In de herfst wordt het elke week een beetje warmer.'), V(true, 'Na de winter komt de lente.'));
add('G1-957',
  P('Omcirkel de roodborst.', '!roodborst=(de roodborst) | w:talgoxe=(de koolmees) | !huismus=(de huismus)'),
  P('Omcirkel de koolmees.', 'w:talgoxe=(de koolmees) | P:skata=(de ekster) | su/amsel=(de merel)'),
  P('Ik zag vier mussen en één ekster. Welke vogel zag ik het vaakst?', '!huismus=(de huismus) | P:skata=(de ekster)'),
  P('Wat hang je op voor de mezen?', 'w:talgboll=(een vetbol) | easter/candy=(snoep) | bakery/cookie=(een koekje)'),
  V(false, 'Vogels tel je het best terwijl je naar ze toe rent.'), V(false, 'Een merel die vier keer terugkomt, telt als vier merels.'), V(true, 'De voederplank maak je vaak schoon.'), V(true, 'Je schrijft op hoeveel vogels je van elke soort zag.'));

/* 6 mijn lichaam en gezond eten (week 21 tot en met 26) */
add('G1-356',
  P('Omcirkel de elleboog.', 'body parts/elbow=(de elleboog) | body parts/knee=(de knie) | body parts/shoulder=(de schouder)'),
  P('Omcirkel de enkel.', 'body parts/ankle=(de enkel) | body parts/wrist=(de pols) | body parts/knee=(de knie)'),
  P('Omcirkel de pols.', 'body parts/wrist=(de pols) | body parts/ankle=(de enkel) | body parts/elbow=(de elleboog)'),
  P('Omcirkel de schouder.', 'body parts/shoulder=(de schouder) | body parts/elbow=(de elleboog) | body parts/neck=(de nek)'),
  V(true, 'De knie zit in het midden van het been.'), V(false, 'De pols zit tussen het been en de voet.'), V(false, 'De tenen zitten aan de hand.'), V(true, 'De nek zit tussen het hoofd en de schouders.'));
add('G1-357',
  P('Waarmee ruik je een bloem?', 'body parts/nose=(met de neus) | body parts/ear=(met het oor) | body parts/hand=(met de hand)'),
  P('Waarmee proef je de soep?', 'body parts/tongue=(met de tong) | body parts/eye=(met het oog) | body parts/ear=(met het oor)'),
  P('Wat kun je horen?', 'music/violin=(de viool) | weather/rainbow=(de regenboog) | easter/chocolate=(de chocola)'),
  P('Waarmee merk je of een steen glad is?', 'body parts/hand=(met de hand) | body parts/nose=(met de neus) | body parts/tongue=(met de tong)'),
  V(false, 'Je proeft met je tanden.'), V(true, 'Met je ogen dicht kun je nog horen.'), V(true, 'Met je huid voel je of iets koud is.'), V(false, 'Als je neus verstopt is, proef je meer.'));
add('G2-884',
  P('Wat is goed voor je ogen in de felle zon?', 'summer/sunglasses=(een zonnebril) | o:lupp=(een loep) | classroom/book=(een boek)'),
  Q('Hoe vaak is buiten spelen goed voor je ogen?', 'elke dag | één keer per week | alleen in de zomer'),
  Q('Je ziet de letters op het bord niet goed. Wat doe je?', 'ik zeg het tegen de juf of meester | ik raad wat er staat | ik kijk bij mijn buurkind af'),
  Q('De muziek op je koptelefoon staat hard. Wat doe je?', 'ik zet de muziek zachter | ik doe één kant af | ik ga harder praten'),
  V(false, 'Van een bril gaan je ogen achteruit.'), V(true, 'Na een tijd dichtbij kijken geef je je ogen rust en kijk je ver weg.'), V(false, 'Met een wattenstaafje maak je je oor diep vanbinnen schoon.'), V(true, 'Bij veel lawaai kun je oorkappen dragen.'));
add('G1-752',
  Q('Welke kant van de kiezen poetst dit kind?', 'de binnenkant | de buitenkant | de bovenkant', '!poetsbinnen'),
  Q('Welke kant van de kiezen poetst dit kind?', 'de bovenkant | de binnenkant | de buitenkant', '!poetsboven'),
  Q('Hoelang poets je je tanden?', 'twee minuten | tien tellen | een halfuur'),
  Q('Wanneer poets je in elk geval?', 'voor het slapen | na elk glas water | alleen als er iets pijn doet'),
  V(true, 'Een volwassene poetst nog een keer na.'), V(false, 'Melktanden hoef je niet te poetsen, die vallen toch uit.'), V(true, 'De tandpasta spuug je uit.'), V(false, 'Na het poetsen voor het slapen mag er nog een koekje.'));
add('G1-404',
  P('Je moet niezen. Hoe doe je dat?', 'k:nysarm=(in je elleboog) | k:nysut=(in de lucht)'),
  P('Waarmee snuit je je neus?', 'hospital/tissue=(met een zakdoekje) | clothing/sweater=(met je mouw) | body parts/hand=(met je hand)'),
  Q('Wanneer was je altijd je handen?', 'na de wc | na het rekenen | na het zingen'),
  Q('Waar gaat een gebruikt zakdoekje heen?', 'in de afvalbak | terug in je zak | op de tafel'),
  V(false, 'Als je handen er schoon uitzien, zitten er geen bacteriën op.'), V(true, 'Water met zeep haalt bacteriën van je handen.'), V(false, 'Na het plassen hoef je je handen niet te wassen.'), V(true, 'Je drinkt niet uit de beker van iemand die ziek is.'));
add('G1-930',
  P('Wat hoort in het vak groente en fruit?', 'vegetables/carrot=(de wortel) | bakery/bread=(het brood) | At the Supermarket/fish=(de vis)'),
  P('Wat hoort in het vak bij brood en aardappels?', 'su/schale-reis=(de rijst) | fruits/apple=(de appel) | bakery/egg=(het ei)'),
  P('Wat staat niet in de Schijf van Vijf?', 'bakery/cookie=(het koekje) | 2:bonor=(de bonen) | breakfast/yoghurt=(de yoghurt)'),
  P('Wat drink je het best als je dorst hebt?', 'o:glasvatten=(water) | !glascola=(cola) | !limonade=(limonade)'),
  V(true, 'Uit elk vak van de schijf eet je elke dag iets.'), V(false, 'Wat niet in de schijf staat, mag je nooit eten.'), V(true, 'Bonen en noten staan in hetzelfde vak als vis en ei.'), V(false, 'Drinken staat niet in de Schijf van Vijf.'));
add('G1-833',
  P('Waar zit geen suiker in?', 'o:glasvatten=(water) | !glasappel=(appelsap) | !chocomel=(chocolademelk)'),
  P('Waar zit veel suiker in?', '!glascola=(cola) | kitchen tools/teapot=(thee zonder suiker) | o:glasvatten=(water)'),
  Q('Hoe kom je erachter hoeveel suiker er in een pak zit?', 'ik kijk op de verpakking | ik voel aan het pak | ik ruik eraan'),
  Q('Je hebt dorst na de gymles. Wat kies je het best?', 'water | frisdrank | een pakje sap'),
  V(false, 'In appelsap zit geen suiker, want het komt van fruit.'), V(true, 'Van vaak suiker eten en drinken kun je gaatjes krijgen.'), V(true, 'In een glas cola zit meer suiker dan in een glas water.'), V(false, 'In een klein pakje kan geen suiker zitten.'));

/* 7 bol, zaad en bloem (week 24 tot en met 29) */
add('G1-765',
  P('Omcirkel het sneeuwklokje.', 'su/schneegloeckchen=(het sneeuwklokje) | su/krokus=(de krokus) | flowers/daffodil=(de narcis)'),
  P('Omcirkel de narcis.', 'flowers/daffodil=(de narcis) | flowers/tulip=(de tulp) | su/krokus=(de krokus)'),
  Q('Welke bloem bloeit als eerste in het nieuwe jaar?', 'het sneeuwklokje | de tulp | de zonnebloem'),
  P('Omcirkel de krokus.', 'su/krokus=(de krokus) | su/gaensebluemchen=(het madeliefje) | flowers/daffodil=(de narcis)'),
  V(true, 'Vroege bloemen geven eten aan de eerste bijen.'), V(false, 'Alle bloemen bloeien in de lente.'), V(false, 'Een sneeuwklokje kan niet tegen kou.'), V(true, 'Een krokus groeit uit een knol onder de grond.'));
add('G1-376',
  Q('Welk deel houdt de plant vast in de grond?', 'de wortel | het blad | de bloem'),
  Q('Langs welk deel gaat het water naar boven?', 'de stengel | de bloem | het zaadje'),
  Q('Welk deel vangt het licht van de zon?', 'het blad | de wortel | het zaadje'),
  Q('Welk deel lokt bijen?', 'de bloem | de wortel | de stengel'),
  V(false, 'De wortels groeien naar de zon toe.'), V(true, 'In de bloem kunnen zaadjes ontstaan.'), V(true, 'Zonder water gaat een plant slap hangen.'), V(false, 'Een plant zonder bloem is dood.'));
add('G1-955',
  P('Je gaat radijsjes zaaien. Wat doe je eerst?', 'w:sa1=(een gleuf maken) | w:sa4=(water geven) | w:sa3=(aarde erop doen)'),
  P('Waarmee geef je de zaadjes water?', '1:arrosoir=(de gieter) | 1:rateau=(de hark) | 1:beche=(de spade)'),
  P('Welke stap komt helemaal aan het eind?', 'w:sa5=(oogsten) | w:sa2=(de zaadjes erin leggen) | w:sa3=(aarde erop doen)'),
  P('Waarmee breng je een berg aarde weg?', '6:brouette=(de kruiwagen) | 1:plantoir=(het pootstokje) | 1:rateau=(de hark)'),
  V(true, 'De zaadjes hebben ruimte nodig om te groeien.'), V(false, 'Hoe meer water een zaadje krijgt, hoe beter.'), V(false, 'De dag na het zaaien kun je oogsten.'), V(true, 'Een klein zaadje leg je niet diep in de grond.'));
add('G1-931',
  P('Wat zie je in april?', '!tulp4=(de tulp bloeit) | !tulp2=(de wortels groeien) | !tulp1=(de bol gaat in de grond)'),
  P('Wat doe je in de herfst met de bol?', '!tulp1=(in de grond stoppen) | !tulp5=(uit de grond halen)'),
  Q('Wat heeft een tulpenbol nodig om te gaan bloeien?', 'een koude winter | een warme kamer | een lamp'),
  Q('Waar haalt de jonge tulp haar eerste eten vandaan?', 'uit de bol | uit de bloem | uit de lucht'),
  V(false, 'In de winter gebeurt er niets met de bol onder de grond.'), V(true, 'In de zomer haalt de kweker de bollen uit de grond.'), V(true, 'Een tulpenbol is niet om te eten.'), V(false, 'Een tulp bloeit het hele jaar door.'));
add('G1-388',
  Q('Wat komt er het eerst uit het zaadje?', 'een worteltje | een bloem | een zaadje'),
  Q('Waar vind je de nieuwe zaadjes?', 'in de uitgebloeide bloem | aan de wortel | in de stengel'),
  Q('Wat heeft een zaadje nodig om te ontkiemen?', 'water | een vaas | een bloem'),
  Q('Wat komt er na het kiemplantje?', 'een plant met bladeren | een bol | een zaadje'),
  V(true, 'Uit het zaad van een zonnebloem groeit een zonnebloem.'), V(false, 'Een droog zaadje is dood en kan niet meer groeien.'), V(true, 'Een plant kan zelf weer zaadjes maken.'), V(false, 'Een zaadje groeit in één nacht uit tot een plant.'));

/* 8 dieren groeien op (week 30 tot en met 32) */
add('G1-389',
  P('Wat komt er uit het kikkerdril?', 'lf:frog.tadpole=(het kikkervisje) | lf:frog.adult=(de kikker) | lf:frog.froglet=(het kleine kikkertje)'),
  P('Wat komt er na het kikkervisje met achterpoten?', 'lf:frog.froglet=(het kleine kikkertje) | lf:frog.spawn=(het kikkerdril) | lf:frog.tadpole=(het kikkervisje)'),
  Q('Welke poten krijgt een kikkervisje het eerst?', 'de achterpoten | de voorpoten | alle vier tegelijk'),
  Q('Waar legt een kikker haar eitjes?', 'in het water | in een nest | in een boom'),
  V(true, 'Een kikkervisje kan onder water ademen.'), V(false, 'Een kikkervisje is een jonge vis.'), V(false, 'Kikkerdril mag je mee naar huis nemen.'), V(true, 'De staart van een kikkertje verdwijnt.'));
add('G1-203',
  P('Wat komt er uit het ei van een kip?', 'farm animals/chick=(het kuiken) | farm animals/duckling=(het eendje) | farm animals/hen=(de kip)'),
  P('Wat wordt een rups voordat hij een vlinder is?', 'lf:butterfly.pupa=(een pop) | lf:butterfly.adult=(een vlinder) | lf:butterfly.egg=(een eitje)'),
  P('Wat komt er uit de pop?', 'lf:butterfly.adult=(de vlinder) | lf:butterfly.larva=(de rups) | lf:butterfly.egg=(het eitje)'),
  Q('Hoe houdt de kip haar eieren warm?', 'zij gaat erop zitten | zij stopt ze in de grond | zij legt ze in de zon'),
  V(false, 'Uit het eitje van een vlinder komt een klein vlindertje.'), V(true, 'Een kuiken pikt zelf het ei open.'), V(true, 'Een rups eet veel bladeren.'), V(false, 'Een kuiken blijft geel, ook als het groot is.'));
add('G1-900',
  P('Welk dier legt eieren?', 'su/amsel=(de merel) | animals/cat=(de kat) | farm animals/cow=(de koe)'),
  P('Welk jong drinkt melk bij zijn moeder?', 'farm animals/calf=(het kalf) | farm animals/chick=(het kuiken) | farm animals/duckling=(het eendje)'),
  Q('Waar leggen de meeste vissen hun eitjes?', 'in het water | op het gras | in een holletje op het land'),
  P('Wat gebeurt er het eerst in het nest?', '!nest1=(er liggen eitjes) | !nest2=(de jongen krijgen wormen)'),
  V(false, 'Een jonge merel drinkt melk.'), V(true, 'Niet alle jonge dieren komen uit een ei.'), V(false, 'Alle dieren zorgen lang voor hun jongen.'), V(true, 'Jonge vogels krijgen eten van hun ouders.'));
add('G1-640',
  P('Welk jong hoort bij het paard?', 'w:fol=(het veulen) | farm animals/calf=(het kalf) | farm animals/lamb=(het lam)', 'farm animals/horse'),
  P('Welk jong hoort bij de zwaan?', '!jongezwaan=(de jonge zwaan) | farm animals/chick=(het kuiken) | farm animals/duckling=(het eendje)', 'animals/swan'),
  P('Welk jong hoort bij het varken?', 'w:kulting=(de big) | farm animals/lamb=(het lam) | farm animals/calf=(het kalf)', 'w:sugga'),
  P('Welk jong hoort bij het schaap?', 'farm animals/lamb=(het lam) | farm animals/calf=(het kalf) | w:fol=(het veulen)', 'farm animals/sheep'),
  V(true, 'Een jonge zwaan is grijs en wordt later wit.'), V(false, 'Een jong dier ziet er altijd precies zo uit als zijn ouders.'), V(true, 'Een veulen kan al snel na de geboorte staan.'), V(false, 'Een big is het jong van een geit.'));
add('G1-877',
  P('Welk dier eet rupsen?', 'w:talgoxe=(de koolmees) | animals/rabbit=(het konijn) | farm animals/sheep=(het schaap)'),
  P('Welk dier vangt kikkers?', '6:heroncendre=(de reiger) | animals/rabbit=(het konijn) | su/ekorre=(de eekhoorn)'),
  P('Gras, konijn, vos: wat staat vooraan in de voedselketen?', 'spring/grass=(het gras) | forest creatures/fox=(de vos) | animals/rabbit=(het konijn)'),
  Q('Waar begint een voedselketen bijna altijd mee?', 'met een plant | met het grootste dier | met een vogel'),
  V(false, 'Een egel eet vooral gras.'), V(true, 'Als er geen planten zijn, heeft de vos ook niets te eten.'), V(true, 'Een uil eet muizen.'), V(false, 'Een voedselketen begint met het dier dat het hardst rent.'));

/* 9 drijven, zinken en materialen (week 33 tot en met 36) */
add('G1-364',
  Q('Waarvan is dit gemaakt?', 'van metaal | van glas | van papier', 'kitchen tools/pan'),
  Q('Waarvan is dit gemaakt?', 'van papier | van plastic | van metaal', 'classroom/notebook'),
  Q('Waarvan is dit gemaakt?', 'van glas | van karton | van metaal', 'w:glasburk'),
  Q('Waar breng je een oude krant heen?', 'naar het oud papier | naar de glasbak | naar het restafval'),
  V(true, 'Van oud glas kan nieuw glas worden gemaakt.'), V(false, 'Een pizzadoos vol kaas en olie hoort bij het oud papier.'), V(false, 'In elke gemeente zijn de afvalbakken precies hetzelfde.'), V(true, 'Een leeg flesje met statiegeld lever je in.'));
add('G1-898',
  P('Wat voelt ruw?', '!schuurpapier=(het schuurpapier) | 6:vitre=(het raam) | toys/balloon=(de ballon)'),
  P('Wat voelt glad?', '6:vitre=(het raam) | 1:ecorce=(de schors) | !schuurpapier=(het schuurpapier)'),
  P('Wat is het lichtst?', '6:plume=(de veer) | 6:brique1=(de baksteen) | vehicles/bicycle=(de fiets)'),
  P('Wat is het zwaarst?', 'vehicles/bicycle=(de fiets) | 2:lovbrunt=(het blad) | su/nasduk=(het zakdoekje)'),
  V(false, 'Een groot ding is altijd zwaarder dan een klein ding.'), V(true, 'Dezelfde spullen kun je op meer manieren sorteren.'), V(true, 'Of iets ruw is, merk je met je vingers.'), V(false, 'Een ballon is zwaarder dan een ijzeren kogel.'));
add('G1-204',
  P('Wat zinkt in een bak water?', 'tools/bolt=(de bout) | breakfast/apple=(de appel) | 2:lovbrunt=(het blad)'),
  P('Wat drijft in een bak water?', 'w:korkar=(de kurken) | tools/hammer=(de hamer) | w:sten=(de steen)'),
  P('We leggen alles in een bak water. Wat ligt straks op de bodem?', 'tools/nail=(de spijker) | w:pinnar=(de stokjes) | w:korkar=(de kurken)'),
  P('Wat blijft drijven?', '2:lovbrunt=(het blad) | 6:clefer=(de sleutel) | tools/spanner=(de moersleutel)'),
  V(true, 'Eerst zeg je wat je verwacht, daarna probeer je het uit.'), V(false, 'Als je verwachting niet uitkomt, is de proef mislukt.'), V(false, 'Een steentje drijft, want het is klein.'), V(true, 'Je kunt met een proef laten zien of iets drijft.'));
add('G1-408',
  P('Welke weegschaal zegt: het blok is zwaarder dan de bal?', 'bal:l=(het blok hangt laag) | bal:r=(de bal hangt laag) | bal:e=(ze hangen even hoog)'),
  P('Welke weegschaal zegt: ze zijn even zwaar?', 'bal:e=(ze hangen even hoog) | bal:l=(het blok hangt laag) | bal:r=(de bal hangt laag)'),
  P('Wat drijft, ook al is het zwaar?', 'camping/log=(de boomstam) | camping/rock=(de rots) | tools/hammer=(de hamer)'),
  P('Welke weegschaal zegt: de bal is zwaarder dan het blok?', 'bal:r=(de bal hangt laag) | bal:e=(ze hangen even hoog) | bal:l=(het blok hangt laag)'),
  V(false, 'Zware dingen zinken altijd.'), V(true, 'Een kleine, lichte spijker zinkt.'), V(false, 'Op de weegschaal gaat het zwaarste ding omhoog.'), V(true, 'Of iets drijft, hangt ook af van het materiaal.'));
add('G1-642',
  P('Wat kun je goed gebruiken voor een vlot?', 'w:korkar=(kurken) | w:sten=(een steen) | 6:billeacier=(een ijzeren kogel)'),
  P('Waarmee maak je de delen van het vlot aan elkaar vast?', 'w:snore=(met touw) | 6:clefer=(met een sleutel) | 6:cuilleremetal=(met een lepel)'),
  Q('Wat doe je voordat je gaat bouwen?', 'ik teken mijn plan | ik leg er munten op | ik test het vlot'),
  Q('Het vlot kantelt. Wat doe je?', 'ik maak het breder | ik leg er meer munten op | ik gooi het weg'),
  V(true, 'Een lege, dichte fles blijft goed drijven.'), V(false, 'Een zwaar vlot drijft beter dan een licht vlot.'), V(true, 'Na het testen mag je je vlot altijd verbeteren.'), V(false, 'Een goed vlot lukt altijd in één keer.'));

/* 10 zon, maan, bodem en water (week 37 tot en met 40) */
add('G1-634',
  Q('Wanneer is je schaduw het kortst?', 'als de zon het hoogst staat | vroeg in de ochtend | aan het eind van de dag'),
  Q('Waar ligt je schaduw?', 'aan de andere kant dan de zon | aan de kant van de zon | altijd achter je rug'),
  P('Op welk plaatje staat de zon het hoogst?', '1:ombreMidi=(korte schaduw) | 1:ombreMatin=(lange schaduw)'),
  Q('Je schaduw is heel lang. Hoe staat de zon?', 'laag | hoog | recht boven je'),
  V(true, 'In de loop van de dag verandert je schaduw.'), V(false, 'Je schaduw is altijd even lang als jij.'), V(true, 'Je mag nooit recht in de zon kijken.'), V(false, 'Als het bewolkt is, is je schaduw het donkerst.'));
add('G1-637',
  Q('In welk seizoen is het het langst licht?', 'in de zomer | in de winter | in de herfst'),
  Q('In welke maand zijn de nachten het langst?', 'in december | in juni | in september'),
  P('Op welk plaatje is het dag bij de speld?', 'jn:jour.g=(de speld staat in het licht) | jn:nuit.g=(de speld staat in het donker)'),
  P('Op welk plaatje is het nacht bij de speld?', 'jn:nuit.d=(de speld staat in het donker) | jn:jour.d=(de speld staat in het licht)'),
  V(false, 'In de winter komt de zon niet op.'), V(true, 'Na de langste dag worden de dagen weer korter.'), V(false, 'In de winter is het om negen uur ’s avonds nog licht.'), V(true, 'In juni is het licht als je naar bed gaat.'));
add('G1-378',
  Q('Wie geeft zelf licht?', 'de zon | de maan | de aarde'),
  Q('Wie draait om de aarde?', 'de maan | de zon | de sterren'),
  Q('Wie is het grootst?', 'de zon | de aarde | de maan'),
  Q('Waar kunnen mensen zomaar ademen?', 'op de aarde | op de maan | op de zon'),
  V(false, '’s Nachts gaat de zon uit.'), V(true, 'De aarde draait, daardoor wordt het dag en nacht.'), V(true, 'We zien de maan omdat de zon erop schijnt.'), V(false, 'De maan ziet er elke nacht hetzelfde uit.'));
add('G1-874',
  Q('Door welke grond loopt water het snelst?', 'zand | klei | veen'),
  Q('Van welke natte grond kun je een bakje maken?', 'klei | zand | veen'),
  Q('Welke grond is gemaakt van oude planten?', 'veen | zand | klei'),
  Q('Welke grond vind je op het strand?', 'zand | veen | klei'),
  V(true, 'In de grond leven wormen en andere kleine dieren.'), V(false, 'De grond is overal in Nederland hetzelfde.'), V(false, 'Droog zand plakt goed aan elkaar.'), V(true, 'Klei blijft lang nat.'));
add('G1-899',
  P('Waar is het water zout?', 'c:hav=(in de zee) | !sloot=(in de sloot) | !rivier=(in de rivier)'),
  P('Welk water is door mensen gegraven?', '!sloot=(de sloot) | c:hav=(de zee) | c:pol=(de plas)'),
  P('Welk water is er alleen na een regenbui?', 'c:pol=(de plas) | !rivier=(de rivier) | c:hav=(de zee)'),
  Q('Waar stroomt een rivier uiteindelijk heen?', 'naar de zee | naar de bergen | terug naar de regen'),
  V(false, 'Zeewater kun je drinken als je dorst hebt.'), V(true, 'Naar de waterkant ga je samen met een volwassene.'), V(true, 'Een rivier stroomt.'), V(false, 'Een plas op het plein blijft altijd liggen.'));
require('./_nl-world-1-checks-data-soc.js')({ add, V, P, Q });

/* ================================================================ the parts the teacher watches */
const WRITE = {
  'G1-760': [{ id: 'droog', prompt: 'Kijk naar de twee bakjes tuinkers: één met water en één zonder water. Vertel wat je ziet. Hoe komt dat?' }, { id: 'donker', prompt: 'Kijk naar de twee bakjes tuinkers: één in het licht en één in het donker. Vertel wat je ziet. Hoe komt dat?' }],
  'G2-909': [{ id: 'munten', prompt: 'Hier staan twee vlotten. Zeg op welk vlot de meeste munten kunnen, probeer het en vertel wat er gebeurde.' }, { id: 'deksel', prompt: 'Hier liggen een deksel en een plankje. Zeg wat de meeste munten draagt, probeer het en vertel wat er gebeurde.' }],
  'G1-767': [{ id: 'stoep', prompt: 'Steek de straat over die op het plein is getekend. Er komt een fiets aan. Zeg hardop wat je doet.' }, { id: 'auto', prompt: 'Steek de straat over die op het plein is getekend. Er komt een auto aan. Zeg hardop wat je doet.' }],
  'G1-969': [{ id: 'spelen', prompt: 'Vraag aan een klasgenoot wat hij graag speelt. Vertel daarna aan de groep wat je hoorde.' }, { id: 'leren', prompt: 'Vraag aan een klasgenoot wat hij dit jaar graag wil leren. Vertel daarna aan de groep wat je hoorde.' }],
  'G1-774': [{ id: 'school', prompt: 'Stel twee vragen over school vroeger. Vertel daarna wat je hebt gehoord.' }, { id: 'spelen', prompt: 'Stel twee vragen over spelen vroeger. Vertel daarna wat je hebt gehoord.' }],
  'G1-530': [{ id: 'klas', prompt: 'Teken een kaart van onze klas. Maak tekens en zet de uitleg erbij.' }, { id: 'plein', prompt: 'Teken een kaart van ons schoolplein. Maak tekens en zet de uitleg erbij.' }],
};
module.exports = { T, WRITE };
