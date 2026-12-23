/**
 * _nl-world-2-facts.js: the right answer (a) and the wrong answers (w) of every question of batch nl-world-2 that a drawing or
 * a table on the page does not decide, read row by row by the author. qa/verify-nl-world-2.js compares each printed page
 * with it; a row or an answer that is not here fails. Picture names stand behind #: another picture beside a word fails too.
 */
'use strict';
module.exports = {
  "G2-696": {
    "match|Welk kenmerk hoort erbij? Trek een lijn.": {
      "boterbloem #pflanze-hahnenfuss": { a: "vijf gele blaadjes die glimmen" },
      "paardenbloem #pflanze-loewenzahn": { a: "geel en rond, blad met grote tanden" },
      "witte klaver #pflanze-weissklee": { a: "wit bolletje, blad in drie stukjes" },
      "madeliefje #pflanze-gaensebluemchen": { a: "kleine witte bloem met een geel hart" },
      "pinksterbloem #wiesenschaumkraut": { a: "vier lichtpaarse blaadjes, dunne steel" },
      "rode klaver #pflanze-rotklee": { a: "roze bol, blad in drie stukjes" },
      "duizendblad #pflanze-schafgarbe": { a: "plat wit scherm, blad als een veertje" },
      "weegbree #pflanze-spitzwegerich": { a: "bruine aar op een kale steel" }
    },
    "tf|Kijk naar de plaatjes. Is het waar?": {
      "De witte klaver heeft een ronde bloem.": { a: "waar", w: ["niet waar"] },
      "De boterbloem is geel.": { a: "waar", w: ["niet waar"] },
      "Het madeliefje is rood.": { a: "niet waar", w: ["waar"] },
      "De pinksterbloem heeft gele bloemen.": { a: "niet waar", w: ["waar"] },
      "De rode klaver heeft een ronde bloem.": { a: "waar", w: ["niet waar"] },
      "De weegbree heeft lange, smalle bladeren.": { a: "waar", w: ["niet waar"] },
      "De paardenbloem is blauw.": { a: "niet waar", w: ["waar"] },
      "Het madeliefje heeft veel witte blaadjes.": { a: "waar", w: ["niet waar"] },
      "Duizendblad heeft rode bloemen.": { a: "niet waar", w: ["waar"] },
      "De pinksterbloem heeft meer dan één bloem.": { a: "waar", w: ["niet waar"] },
      "De rode klaver heeft lange doorns.": { a: "niet waar", w: ["waar"] },
      "De witte klaver heeft een gele bloem.": { a: "niet waar", w: ["waar"] },
      "Het blad van de paardenbloem is groen.": { a: "waar", w: ["niet waar"] },
      "Duizendblad heeft veel kleine bloemen bij elkaar.": { a: "waar", w: ["niet waar"] },
      "De boterbloem is paars.": { a: "niet waar", w: ["waar"] },
      "De weegbree heeft grote rode bloemen.": { a: "niet waar", w: ["waar"] }
    },
    "fill|Welke plant is het? Schrijf de naam op.": {
      "#pflanze-gaensebluemchen": { a: "madeliefje" },
      "#pflanze-schafgarbe": { a: "duizendblad" },
      "#pflanze-loewenzahn": { a: "paardenbloem" },
      "#wiesenschaumkraut": { a: "pinksterbloem" },
      "#pflanze-hahnenfuss": { a: "boterbloem" },
      "#pflanze-spitzwegerich": { a: "weegbree" },
      "#pflanze-weissklee": { a: "witte klaver" },
      "#pflanze-rotklee": { a: "rode klaver" }
    },
    "ask|Wie ben ik? Kruis aan.": {
      "Mijn vijf gele blaadjes glimmen.": { a: "boterbloem", w: ["paardenbloem","witte klaver"] },
      "Mijn blad bestaat uit drie stukjes. Mijn bloem is een wit bolletje.": { a: "witte klaver", w: ["madeliefje","weegbree"] },
      "Mijn blad heeft grote tanden. Na de bloei word ik een pluizenbol.": { a: "paardenbloem", w: ["madeliefje","boterbloem"] },
      "Ik blijf laag. Rond mijn gele hart zitten witte blaadjes.": { a: "madeliefje", w: ["paardenbloem","weegbree"] },
      "Ik sta op vochtig gras. Mijn bloemen zijn lichtpaars.": { a: "pinksterbloem", w: ["boterbloem","duizendblad"] },
      "Mijn bruine aar staat op een kale steel.": { a: "weegbree", w: ["pinksterbloem","rode klaver"] }
    },
  },
  "G2-602": {
    "ask|Hoeveel soorten? Kruis aan.": {
      "Je ziet drie madeliefjes. Hoeveel soorten zijn dat?": { a: "1 soort", w: ["2 soorten","3 soorten"] },
      "Je ziet vijf mieren en één spin. Hoeveel soorten zijn dat?": { a: "2 soorten", w: ["5 soorten","6 soorten"] },
      "Je ziet twee lieveheersbeestjes en vier mieren. Hoeveel soorten zijn dat?": { a: "2 soorten", w: ["4 soorten","6 soorten"] },
      "Je ziet een slak, een mier en een pissebed. Hoeveel soorten zijn dat?": { a: "3 soorten", w: ["1 soort","2 soorten"] }
    },
    "ask|Eerst even oefenen. Kruis aan.": {
      "Je ziet vijf mieren en één spin. Hoeveel soorten zijn dat?": { a: "2 soorten", w: ["5 soorten","6 soorten"] },
      "Je ziet drie madeliefjes. Hoeveel soorten zijn dat?": { a: "1 soort", w: ["2 soorten","3 soorten"] },
      "Je ziet een slak, een mier en een pissebed. Hoeveel soorten zijn dat?": { a: "3 soorten", w: ["1 soort","2 soorten"] },
      "Je ziet twee lieveheersbeestjes en vier mieren. Hoeveel soorten zijn dat?": { a: "2 soorten", w: ["4 soorten","6 soorten"] }
    },
  },
  "G2-682": {
    "pick|Waar zit lucht in? Kruis er drie aan.": {
      "de fietsband #nl1-ox3-cykeldack": "ja",
      "de ballon #toys/balloon": "ja",
      "de steen #nl1-oy1-caillou": "nee",
      "de bal #toys/ball": "ja",
      "de spijker #nl1-ox3-spik": "nee",
      "de lege fles #nl1-oy6-bouteillefermee": "ja",
      "het waskrijtje #nl1-op-krita": "nee"
    },
    "ask|Wat gebeurt er? Kruis aan.": {
      "Het glas gaat recht het water in. Wat gebeurt er met het papier? #nl1-sy4-verresec": { a: "Het blijft droog.", w: ["Het wordt nat.","Het blijft aan het water plakken."] },
      "Het glas staat scheef. Wat komt eruit? #nl1-sy4-verrepenche": { a: "luchtbellen", w: ["papier","zand"] },
      "Je laat een open ballon los. Wat gebeurt er? #toys/balloon": { a: "De lucht duwt hem weg.", w: ["Hij wordt groter.","Hij blijft stil hangen."] },
      "Je pompt een band op. Wat gaat erin? #nl1-ox3-cykeldack": { a: "lucht", w: ["water","rubber"] }
    },
    "steps|Hoe doe je de proef? Zet de stappen op volgorde.": {
      "Voel of het papier droog is.": { a: "5" },
      "Prop een papiertje onder in het glas.": { a: "1" },
      "Houd het glas ondersteboven.": { a: "2" },
      "Haal het glas recht omhoog.": { a: "4" },
      "Duw het glas recht in het water.": { a: "3" }
    },
    "ask|Voorspel. Kruis aan.": {
      "Het glas staat scheef. Wat komt eruit? #nl1-sy4-verrepenche": { a: "luchtbellen", w: ["papier","zand"] },
      "Het glas gaat recht het water in. Wat gebeurt er met het papier? #nl1-sy4-verresec": { a: "Het blijft droog.", w: ["Het wordt nat.","Het blijft aan het water plakken."] },
      "Je pompt een band op. Wat gaat erin? #nl1-ox3-cykeldack": { a: "lucht", w: ["water","rubber"] },
      "Je laat een open ballon los. Wat gebeurt er? #toys/balloon": { a: "De lucht duwt hem weg.", w: ["Hij wordt groter.","Hij blijft stil hangen."] }
    },
    "gap|Hoe komt dat? Vul in.": {
      "1| In het glas zit …. Die neemt … in. Daardoor kan het … er niet bij.": { a: "lucht" },
      "2| In het glas zit …. Die neemt … in. Daardoor kan het … er niet bij.": { a: "ruimte" },
      "3| In het glas zit …. Die neemt … in. Daardoor kan het … er niet bij.": { a: "water" },
      "1| Een leeg glas zit vol …. Het … kan er pas in als die ….": { a: "lucht" },
      "2| Een leeg glas zit vol …. Het … kan er pas in als die ….": { a: "water" },
      "3| Een leeg glas zit vol …. Het … kan er pas in als die ….": { a: "ontsnapt" },
      "1| De … houdt het water tegen. Kantel je het glas, dan ontsnappen er …. Daarna wordt het … nat.": { a: "lucht" },
      "2| De … houdt het water tegen. Kantel je het glas, dan ontsnappen er …. Daarna wordt het … nat.": { a: "bellen" },
      "3| De … houdt het water tegen. Kantel je het glas, dan ontsnappen er …. Daarna wordt het … nat.": { a: "papier" },
      "1| Het papier blijft …. In het glas zit … en die neemt … in.": { a: "droog" },
      "2| Het papier blijft …. In het glas zit … en die neemt … in.": { a: "lucht" },
      "3| Het papier blijft …. In het glas zit … en die neemt … in.": { a: "ruimte" },
      "1| Een glas is nooit echt …. Er zit … in, en die duwt het … weg.": { a: "leeg" },
      "2| Een glas is nooit echt …. Er zit … in, en die duwt het … weg.": { a: "lucht" },
      "3| Een glas is nooit echt …. Er zit … in, en die duwt het … weg.": { a: "water" }
    },
  },
  "G2-689": {
    "tf|Is het waar? Kruis aan.": {
      "Voor een schaduw heb je licht nodig.": { a: "waar", w: ["niet waar"] },
      "Hoe dichter bij de lamp, hoe kleiner de schaduw.": { a: "niet waar", w: ["waar"] },
      "Een schaduw heeft dezelfde kleur als het ding.": { a: "niet waar", w: ["waar"] },
      "In een pikdonkere kamer zie je veel schaduwen.": { a: "niet waar", w: ["waar"] },
      "De schaduw ligt achter het ding, van de lamp af.": { a: "waar", w: ["niet waar"] },
      "Jouw schaduw beweegt met je mee.": { a: "waar", w: ["niet waar"] }
    },
    "sort|Geeft het een donkere schaduw? Kruis aan.": {
      "een glazen ruit #nl1-oy6-vitre": { a: "nee", w: ["ja"] },
      "een T-shirt #nl1-ox3-tshirt": { a: "ja", w: ["nee"] },
      "een boek #nl1-op-bok": { a: "ja", w: ["nee"] },
      "een pan #kitchen tools/pan": { a: "ja", w: ["nee"] },
      "een plank #nl1-oy1-planche": { a: "ja", w: ["nee"] },
      "huishoudfolie #nl1-oy6-film": { a: "nee", w: ["ja"] },
      "karton #nl1-oy6-cartonplat": { a: "ja", w: ["nee"] },
      "een drinkglas #nl1-oy1-verre": { a: "nee", w: ["ja"] }
    },
    "gap|Kijk naar de proef. Vul in.": {
      "1| Bij A staat de pop … bij de lamp. Zijn schaduw is ….": { a: "dicht" },
      "2| Bij A staat de pop … bij de lamp. Zijn schaduw is ….": { a: "groot" },
      "1| Bij B staat de pop … van de lamp. Zijn schaduw is ….": { a: "ver" },
      "2| Bij B staat de pop … van de lamp. Zijn schaduw is ….": { a: "klein" },
      "1| De pop houdt het … tegen. Bij B is de schaduw ….": { a: "licht" },
      "2| De pop houdt het … tegen. Bij B is de schaduw ….": { a: "groot" },
      "1| Schuift de pop … de lamp toe, dan wordt de schaduw ….": { a: "naar" },
      "2| Schuift de pop … de lamp toe, dan wordt de schaduw ….": { a: "groter" },
      "1| Schuift de pop weg van de …, dan wordt de schaduw ….": { a: "lamp" },
      "2| Schuift de pop weg van de …, dan wordt de schaduw ….": { a: "kleiner" }
    },
    "ask|Denk na. Kruis aan.": {
      "Waarom geeft een raam bijna geen schaduw?": { a: "Het glas laat licht door.", w: ["Het glas is te koud.","Het glas is te glad."] },
      "Je wilt een reus op de muur. Waar zet je de pop?": { a: "dicht bij de lamp", w: ["dicht bij de muur","achter de lamp"] },
      "Je schuift de pop naar de muur toe. Wat doet de schaduw?": { a: "Hij wordt kleiner.", w: ["Hij wordt groter.","Hij krijgt een kleur."] },
      "Wat heb je allemaal nodig voor een schaduw?": { a: "licht en een ding dat het tegenhoudt", w: ["alleen een muur","water en licht"] },
      "Je hebt twee lampen aan, elk aan een andere kant. Wat zie je op de muur?": { a: "twee schaduwen", w: ["geen enkele schaduw meer","een schaduw met een kleur"] }
    },
  },
  "G2-596": {
    "match|Wat wordt het als het warm wordt? Trek een lijn.": {
      "boter #nl1-ox2-smorfast": { a: "boter" },
      "chocolade #nl1-ox2-chokladfast": { a: "chocolade" },
      "kaarsvet #nl1-ox2-stearinfast": { a: "kaarsvet" },
      "ijs #nl1-ox2-isbit": { a: "ijs" }
    },
    "sort|Smelt het of wordt het hard? Kruis aan.": {
      "Een ijsje valt op een heet terras.": { a: "smelt", w: ["wordt hard"] },
      "Water staat in de vriezer.": { a: "wordt hard", w: ["smelt"] },
      "Warme chocolade gaat in een vorm in de koelkast.": { a: "wordt hard", w: ["smelt"] },
      "Een sneeuwpop staat in de zon.": { a: "smelt", w: ["wordt hard"] },
      "Kaarsvet druipt op een koud bord.": { a: "wordt hard", w: ["smelt"] },
      "Chocolade zit in je warme broekzak.": { a: "smelt", w: ["wordt hard"] },
      "Boter ligt in een warme pan.": { a: "smelt", w: ["wordt hard"] },
      "Gesmolten boter komt terug in de koelkast.": { a: "wordt hard", w: ["smelt"] }
    },
    "order|Zet de plaatjes op volgorde.": {
      "De chocolade is hard. #nl1-ox2-chokladfast": { a: "1" },
      "De chocolade is vloeibaar. #nl1-ox2-chokladsmalt": { a: "3" },
      "We maken de chocolade warm. #nl2-panwarm": { a: "2" },
      "In de vorm wordt hij weer hard. #nl2-vormpje": { a: "4" }
    },
    "gap|Smelt of stolt? Vul het goede woord in. Een woord mag twee keer.": {
      "1| Boter in een hete pan …. Kaarsvet op een koud bord …. Een ijsje in de zon ….": { a: "smelt" },
      "2| Boter in een hete pan …. Kaarsvet op een koud bord …. Een ijsje in de zon ….": { a: "stolt" },
      "3| Boter in een hete pan …. Kaarsvet op een koud bord …. Een ijsje in de zon ….": { a: "smelt" },
      "1| Vloeibare chocolade in de koelkast …. Sneeuw bij de kachel …. Vet in een koude pan ….": { a: "stolt" },
      "2| Vloeibare chocolade in de koelkast …. Sneeuw bij de kachel …. Vet in een koude pan ….": { a: "smelt" },
      "3| Vloeibare chocolade in de koelkast …. Sneeuw bij de kachel …. Vet in een koude pan ….": { a: "stolt" },
      "1| Een ijsje in je hand …. Vet in een koude pan …. Boter op warme toast ….": { a: "smelt" },
      "2| Een ijsje in je hand …. Vet in een koude pan …. Boter op warme toast ….": { a: "stolt" },
      "3| Een ijsje in je hand …. Vet in een koude pan …. Boter op warme toast ….": { a: "smelt" },
      "1| Kaarsvet onder de vlam …. Het kaarsvet dat naast de kaars druipt …. Boter in de zon ….": { a: "smelt" },
      "2| Kaarsvet onder de vlam …. Het kaarsvet dat naast de kaars druipt …. Boter in de zon ….": { a: "stolt" },
      "3| Kaarsvet onder de vlam …. Het kaarsvet dat naast de kaars druipt …. Boter in de zon ….": { a: "smelt" },
      "1| Chocolade in warm water …. In de koelkast … hij weer. Een ijsblokje op tafel ….": { a: "smelt" },
      "2| Chocolade in warm water …. In de koelkast … hij weer. Een ijsblokje op tafel ….": { a: "stolt" },
      "3| Chocolade in warm water …. In de koelkast … hij weer. Een ijsblokje op tafel ….": { a: "smelt" }
    },
    "tf|Is het waar? Kruis aan.": {
      "Dingen smelten doordat ze kouder worden.": { a: "niet waar", w: ["waar"] },
      "Voor smelten is warmte nodig.": { a: "waar", w: ["niet waar"] },
      "Chocolade kun je vaak smelten en weer hard maken.": { a: "waar", w: ["niet waar"] },
      "Gesmolten boter is water geworden.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Denk na. Kruis aan.": {
      "Hoe maak je een ijslolly van sap?": { a: "Je zet het sap in de vriezer.", w: ["Je zet het sap in de zon.","Je roert heel lang in het sap."] },
      "Een chocolaatje is gesmolten en weer hard. Wat is er veranderd?": { a: "de vorm", w: ["de stof","de hoeveelheid chocolade"] },
      "Kaarsvet loopt langs de kaars omlaag en wordt hard. Hoe komt dat?": { a: "Het koelt af.", w: ["Het wordt warmer.","Het wordt nat."] },
      "Waarom hoort chocolade niet op de verwarming?": { a: "Daar smelt hij.", w: ["Daar bevriest hij.","Daar wordt hij te hard."] }
    },
  },
  "G2-691": {
    "sort|Lost het op in water? Kruis aan.": {
      "zout #salz": { a: "lost op", w: ["lost niet op"] },
      "zand #nl1-oy6-c-sable": { a: "lost niet op", w: ["lost op"] },
      "suiker #zucker": { a: "lost op", w: ["lost niet op"] },
      "olie #nl1-om-olie": { a: "lost niet op", w: ["lost op"] },
      "rijst #nl1-oy6-c-riz": { a: "lost niet op", w: ["lost op"] },
      "limonadesiroop #nl1-oy6-s-grenadine": { a: "lost op", w: ["lost niet op"] },
      "steentjes #nl1-oy1-caillou": { a: "lost niet op", w: ["lost op"] }
    },
    "tf|Is het waar? Kruis aan.": {
      "Zand zakt naar de bodem.": { a: "waar", w: ["niet waar"] },
      "Suiker drijft op het water.": { a: "niet waar", w: ["waar"] },
      "Een steen lost op als je lang roert.": { a: "niet waar", w: ["waar"] },
      "Olie drijft op water.": { a: "waar", w: ["niet waar"] },
      "Opgelost zout is weg uit het water.": { a: "niet waar", w: ["waar"] },
      "Roeren helpt bij het oplossen.": { a: "waar", w: ["niet waar"] }
    },
    "match|Wat zag groep 4 in het glas? Trek een lijn.": {
      "zout #nl1-ox3-mix-salt": { a: "Het water is weer helder." },
      "limonadesiroop #nl2-mixsiroop": { a: "Het hele glas krijgt een kleur." },
      "zand #nl1-ox3-mix-sand": { a: "Er ligt een laagje op de bodem." },
      "olie #nl1-ox3-mix-olja": { a: "Er drijft een laagje bovenop." }
    },
    "ask|Denk na. Kruis aan.": {
      "Je roert suiker door warme thee. Waar is de suiker?": { a: "overal in het glas, in heel kleine deeltjes", w: ["nergens meer","op de bodem van de theepot"] },
      "Zeewater is zout. Hoe komt dat?": { a: "Er is zout in opgelost.", w: ["Er drijft olie op.","Er ligt zand op de bodem."] },
      "Er zit zand in je emmer water. Hoe krijg je het eruit?": { a: "Je giet het door een filter.", w: ["Je roert harder.","Je doet er suiker bij."] },
      "Suiker lost in koud water langzaam op. Hoe gaat het sneller?": { a: "met warm water", w: ["met ijsblokjes","met minder water"] },
      "Hoe zie je dat olie niet mengt met water?": { a: "De olie drijft bovenop.", w: ["Het water wordt helder.","De olie wordt zout."] }
    },
  },
  "G2-589": {
    "sort|Zoet of zout? Kruis aan.": {
      "de Noordzee #nl1-sm-l-zee": { a: "zout", w: ["zoet"] },
      "het ijs op een berg #nl1-sy1-glacier": { a: "zoet", w: ["zout"] },
      "het IJsselmeer #nl2-ijsselmeer": { a: "zoet", w: ["zout"] },
      "de Waddenzee #nl2-waddenzee": { a: "zout", w: ["zoet"] },
      "de Rijn #nl2-rijn": { a: "zoet", w: ["zout"] },
      "de sloot #nl1-om-slootje": { a: "zoet", w: ["zout"] },
      "het water van de oceaan #ocean life/whale": { a: "zout", w: ["zoet"] }
    },
    "tf|Is het waar? Kruis aan.": {
      "Een gletsjer is een berg van wit gesteente.": { a: "niet waar", w: ["waar"] },
      "Een gletsjer is bevroren water.": { a: "waar", w: ["niet waar"] },
      "Op de wereldbol is meer blauw dan groen.": { a: "waar", w: ["niet waar"] },
      "Vissen leven in zout water, zoet water is voor kikkers.": { a: "niet waar", w: ["waar"] },
      "IJs is een andere stof dan water.": { a: "niet waar", w: ["waar"] },
      "Regen is zoet water.": { a: "waar", w: ["niet waar"] }
    },
    "order|Volg het water van de Rijn. Zet op volgorde.": {
      "Het water stroomt als een beek. #nl1-sy1-torrent": { a: "2" },
      "IJs in de bergen smelt. #nl1-sy1-glacier": { a: "1" },
      "De rivier komt in Nederland. #nl2-rijn": { a: "3" },
      "Het water komt in zee. #nl1-sm-l-zee": { a: "4" }
    },
    "ask|Denk na. Kruis aan.": {
      "Is er meer zoet of meer zout water op aarde?": { a: "meer zout water", w: ["meer zoet water","evenveel"] },
      "Waar is water het hele jaar bevroren?": { a: "op hoge bergen en bij de polen", w: ["in het IJsselmeer","in een sloot"] },
      "Welk water geeft een boer aan zijn planten?": { a: "water uit de sloot", w: ["water uit de Noordzee","water uit de Waddenzee"] },
      "Waarom kun je zeewater niet drinken?": { a: "Er zit te veel zout in.", w: ["Er zit te weinig water in.","Er zitten te veel vissen in."] },
      "Uit welk water maken we in Nederland kraanwater?": { a: "uit de grond en uit rivieren", w: ["uit de Noordzee","uit het zwembad"] },
      "Het IJsselmeer was vroeger zee. Wat voor water zit er nu in?": { a: "zoet water", w: ["zout water","half zoet en half zout water"] }
    },
    "letters|Tel in de tekening.": {
      "zoet water": { a: "1" },
      "zoet ijs": { a: "2" },
      "zout water": { a: "97" }
    },
  },
  "G2-800": {
    "sort|Kan een ander hierdoor ziek worden? Kruis aan.": {
      "hoesten in de lucht #hostut": { a: "ja", w: ["nee"] },
      "niezen in een zakdoek #nysduk": { a: "nee", w: ["ja"] },
      "niezen in je elleboog #nysarm": { a: "nee", w: ["ja"] },
      "niezen naar een ander #nysut": { a: "ja", w: ["nee"] },
      "samen eten met één lepel #delasked": { a: "ja", w: ["nee"] },
      "handen wassen met zeep #tvatta": { a: "nee", w: ["ja"] }
    },
    "tf|Is het waar? Kruis aan.": {
      "Een virus kun je met een loep goed zien.": { a: "niet waar", w: ["waar"] },
      "Zeep helpt om je handen schoon te krijgen.": { a: "waar", w: ["niet waar"] },
      "Alle bacteriën zijn heel klein.": { a: "waar", w: ["niet waar"] },
      "Een virus is zo groot als een mier.": { a: "niet waar", w: ["waar"] },
      "In yoghurt zitten goede bacteriën.": { a: "waar", w: ["niet waar"] },
      "Koud water zonder zeep maakt je handen het schoonst.": { a: "niet waar", w: ["waar"] },
      "Elke bacterie maakt je ziek.": { a: "niet waar", w: ["waar"] },
      "Een virus kan je verkouden maken.": { a: "waar", w: ["niet waar"] }
    },
    "ask|Wat staat er in de tekst? Kruis aan.": {
      "Wat doet je lijf na een prik?": { a: "Het oefent.", w: ["Het slaapt een week.","Het groeit sneller."] },
      "Waarom word je later minder snel ziek?": { a: "Je lijf herkent het virus.", w: ["Het virus is dan op.","Je huid is dikker."] },
      "Wat kan er na een prik gebeuren?": { a: "Je arm doet even pijn.", w: ["Je verliest je stem.","Je gaat ervan groeien."] },
      "Wat moet je lijf eerst leren kennen?": { a: "het virus of de bacterie", w: ["de dokter met de prik","het gebouw van de dokter"] },
      "Hoelang kan je arm pijn doen na een prik?": { a: "een dag", w: ["een maand","een jaar"] },
      "Wat zit er in een prik?": { a: "een stukje van een virus of een zwak virus", w: ["een beetje zeep","een vitamine"] }
    },
    "letters|Wat gebeurt er? Nummer de zinnen van 1 tot 4.": {
      "Je lijf oefent met het zwakke virus.": { a: "2" },
      "Je krijgt een prik.": { a: "1" },
      "Je lijf ruimt het virus snel op.": { a: "4" },
      "Later komt het echte virus.": { a: "3" }
    },
  },
  "G2-601": {
    "order|Hoe helpt de bij? Zet op volgorde.": {
      "Er blijft stuifmeel aan haar lijf plakken. #nl1-sy4-abe2": { a: "2" },
      "Daar valt stuifmeel op de stamper. #nl1-sy4-abe4": { a: "4" },
      "De bij landt op een bloem. #nl1-sy4-abe1": { a: "1" },
      "Ze vliegt naar een andere bloem. #nl1-sy4-abe3": { a: "3" }
    },
    "tf|Is het waar? Kruis aan.": {
      "Stuifmeel is geel poeder.": { a: "waar", w: ["niet waar"] },
      "Een bij eet blaadjes, net als een rups.": { a: "niet waar", w: ["waar"] },
      "Een appel groeit uit een blad.": { a: "niet waar", w: ["waar"] },
      "Een bij drinkt nectar uit een bloem.": { a: "waar", w: ["niet waar"] },
      "Stuifmeel is een soort honing.": { a: "niet waar", w: ["waar"] },
      "Elke appel begint als een bloem.": { a: "waar", w: ["niet waar"] },
      "Uit een bloem kan een vrucht groeien.": { a: "waar", w: ["niet waar"] },
      "Een bij maakt honing van stuifmeel en water.": { a: "niet waar", w: ["waar"] }
    },
    "gap|Vul in.": {
      "1| De bij drinkt …. Aan haar haartjes blijft … hangen. Dat komt op de volgende …. Daarna groeit er een ….": { a: "nectar" },
      "2| De bij drinkt …. Aan haar haartjes blijft … hangen. Dat komt op de volgende …. Daarna groeit er een ….": { a: "stuifmeel" },
      "3| De bij drinkt …. Aan haar haartjes blijft … hangen. Dat komt op de volgende …. Daarna groeit er een ….": { a: "bloem" },
      "4| De bij drinkt …. Aan haar haartjes blijft … hangen. Dat komt op de volgende …. Daarna groeit er een ….": { a: "vrucht" },
      "1| In de bloem zit zoete …. De bij neemt … mee op haar …. Na het bestuiven groeit de ….": { a: "nectar" },
      "2| In de bloem zit zoete …. De bij neemt … mee op haar …. Na het bestuiven groeit de ….": { a: "stuifmeel" },
      "3| In de bloem zit zoete …. De bij neemt … mee op haar …. Na het bestuiven groeit de ….": { a: "haartjes" },
      "4| In de bloem zit zoete …. De bij neemt … mee op haar …. Na het bestuiven groeit de ….": { a: "vrucht" },
      "1| Het gele poeder heet …. De … brengt het naar een andere bloem. Daar groeit een …. Daarin zitten ….": { a: "stuifmeel" },
      "2| Het gele poeder heet …. De … brengt het naar een andere bloem. Daar groeit een …. Daarin zitten ….": { a: "bij" },
      "3| Het gele poeder heet …. De … brengt het naar een andere bloem. Daar groeit een …. Daarin zitten ….": { a: "vrucht" },
      "4| Het gele poeder heet …. De … brengt het naar een andere bloem. Daar groeit een …. Daarin zitten ….": { a: "zaden" },
      "1| Een bij zoekt …. Het … plakt aan haar lijf. Op de … van de volgende bloem valt het eraf. Dat heet ….": { a: "nectar" },
      "2| Een bij zoekt …. Het … plakt aan haar lijf. Op de … van de volgende bloem valt het eraf. Dat heet ….": { a: "stuifmeel" },
      "3| Een bij zoekt …. Het … plakt aan haar lijf. Op de … van de volgende bloem valt het eraf. Dat heet ….": { a: "stamper" },
      "4| Een bij zoekt …. Het … plakt aan haar lijf. Op de … van de volgende bloem valt het eraf. Dat heet ….": { a: "bestuiven" },
      "1| Zonder … groeien er minder …. Zij brengen … van de ene … naar de andere.": { a: "bijen" },
      "2| Zonder … groeien er minder …. Zij brengen … van de ene … naar de andere.": { a: "appels" },
      "3| Zonder … groeien er minder …. Zij brengen … van de ene … naar de andere.": { a: "stuifmeel" },
      "4| Zonder … groeien er minder …. Zij brengen … van de ene … naar de andere.": { a: "bloem" }
    },
    "ask|Denk na. Kruis aan.": {
      "Waarom komt een bij op een bloem?": { a: "Ze zoekt nectar en stuifmeel.", w: ["Ze wil de bloem helpen met groeien.","Ze zoekt een plek om te slapen in de winter."] },
      "Wat groeit er uit een bestoven bloem?": { a: "een vrucht", w: ["een blad","een nieuwe bij"] },
      "Wat neemt een bij per ongeluk mee naar de volgende bloem?": { a: "stuifmeel", w: ["een blaadje","honing"] },
      "Er zijn weinig bijen in de boomgaard. Wat merkt de teler?": { a: "Er groeien minder appels.", w: ["De appels worden zuurder.","De bomen krijgen meer blad."] },
      "Wat helpt bijen in de tuin?": { a: "bloemen die na elkaar bloeien", w: ["alleen tegels","een grasveld dat elke dag wordt gemaaid"] },
      "Waar blijft het stuifmeel aan de bij hangen?": { a: "aan de haartjes op haar lijf", w: ["aan haar angel","aan haar tong"] }
    },
  },
  "G2-586": {
    "tf|Is het waar? Kruis aan.": {
      "Een toren is gemaakt van meer blokken dan een brug.": { a: "niet waar", w: ["waar"] },
      "Schroeven kun je losdraaien en weer gebruiken.": { a: "waar", w: ["niet waar"] },
      "Van een huis van blokken kun je een trein maken.": { a: "waar", w: ["niet waar"] },
      "Het huis en de trein hebben evenveel blokken.": { a: "waar", w: ["niet waar"] },
      "Als je iets nieuws bouwt, worden de blokken groter.": { a: "niet waar", w: ["waar"] },
      "Gelijmde dingen haal je het makkelijkst uit elkaar.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Denk na. Kruis aan.": {
      "Je maakt van tien blokken een toren. Daarna maak je er een slang van. Hoeveel blokken heb je nodig?": { a: "tien", w: ["vijf","twintig"] },
      "Wat verandert er als je iets nieuws bouwt van dezelfde blokken?": { a: "de vorm", w: ["het aantal blokken","de kleur van de blokken"] },
      "Een oude schuur van bakstenen wordt afgebroken. Wat kun je met de stenen doen?": { a: "een nieuwe muur bouwen", w: ["er hout van maken","ze weer tot klei kneden"] },
      "Je haalt een speelgoedauto uit elkaar. Wat moet je bewaren?": { a: "alle onderdelen", w: ["alleen de wielen","alleen de doos"] },
      "Je bouwt van dezelfde blokken eerst een brug en dan een toren. Wat is zwaarder?": { a: "Ze zijn even zwaar.", w: ["de toren","de brug"] }
    },
  },
  "G2-702": {
    "steps|Hoe bouw je het na? Zet op volgorde.": {
      "Bouw de onderste laag.": { a: "3" },
      "Tel de blokken en leg ze klaar.": { a: "2" },
      "Bekijk de hele tekening.": { a: "1" },
      "Bouw de lagen erboven.": { a: "4" },
      "Vergelijk je bouwwerk met de tekening.": { a: "5" }
    },
    "ask|Denk na. Kruis aan.": {
      "Wat zie je op een plattegrond?": { a: "het bouwwerk van boven", w: ["het bouwwerk van binnen","hoeveel het kost"] },
      "Je mist drie blokken. Wat doe je eerst?": { a: "nog eens tellen met de tekening erbij", w: ["zomaar verder bouwen tot alles op is","de tekening weggooien"] },
      "Waarom maakt een bouwer eerst een tekening?": { a: "Dan weet iedereen hoe het moet worden.", w: ["Dan is het papier op.","Dan hoeft niemand te bouwen."] }
    },
  },
  "G2-885": {
    "sort|Wat doe je hier? Kruis aan.": {
      "Je drinkt kraanwater in plaats van een pakje.": { a: "minder", w: ["nog een keer","recyclen"] },
      "Je levert een blikje met statiegeld in.": { a: "recyclen", w: ["minder","nog een keer"] },
      "Je pakt maar één servet in plaats van vijf.": { a: "minder", w: ["nog een keer","recyclen"] },
      "Je gooit een lege jampot in de glasbak.": { a: "recyclen", w: ["minder","nog een keer"] },
      "Je laat de band van je fiets plakken.": { a: "nog een keer", w: ["minder","recyclen"] },
      "Je brengt een kleine jas naar de kringloop.": { a: "nog een keer", w: ["minder","recyclen"] },
      "Je maakt een pennenbak van een blik.": { a: "nog een keer", w: ["minder","recyclen"] },
      "Je koopt alleen wat je nodig hebt.": { a: "minder", w: ["nog een keer","recyclen"] },
      "Je ruilt een puzzel met je buurmeisje.": { a: "nog een keer", w: ["minder","recyclen"] },
      "Je doet oud papier in de papierbak.": { a: "recyclen", w: ["minder","nog een keer"] }
    },
    "ask|Wat is het beste plan? Kruis aan.": {
      "De ketting van je fiets ligt eraf. Wat doe je?": { a: "repareren", w: ["een nieuwe fiets kopen","de fiets wegbrengen"] },
      "Je trui is te klein, maar nog heel. Wat is het beste plan?": { a: "Ik geef hem door aan iemand.", w: ["Ik gooi hem bij het restafval.","Ik knip hem in heel kleine stukjes."] },
      "Een glas is stuk en kan niet meer worden gelijmd. Wat doe je?": { a: "Een volwassene doet het bij het afval.", w: ["Ik drink er voorzichtig uit.","Ik ruil het met een vriend."] },
      "Je hebt vandaag een springtouw nodig. Wat is het zuinigst?": { a: "er een lenen", w: ["er drie kopen","er een bestellen uit een ver land"] }
    },
  },
  "G2-748": {
    "tf|Is dit eerlijk? Kruis aan.": {
      "Om iemands naam wordt gelachen.": { a: "nee", w: ["ja"] },
      "De groep lacht een jongen uit omdat hij danst.": { a: "nee", w: ["ja"] },
      "Een kind in een rolstoel gaat via de helling naar binnen.": { a: "ja", w: ["nee"] },
      "Meisjes en jongens spelen allebei voetbal.": { a: "ja", w: ["nee"] },
      "Kinderen met dure schoenen mogen eerst.": { a: "nee", w: ["ja"] },
      "Je mag een ander geloof hebben dan ik.": { a: "ja", w: ["nee"] },
      "Wie anders praat, moet buiten het spel blijven.": { a: "nee", w: ["ja"] },
      "De langste kinderen krijgen een beurt.": { a: "nee", w: ["ja"] },
      "Iedereen mag meepraten in de kring.": { a: "ja", w: ["nee"] },
      "Een nieuw kind krijgt een plek aan tafel.": { a: "ja", w: ["nee"] }
    },
    "match|Hoe wordt het eerlijk? Trek een lijn.": {
      "Lena leert nog Nederlands.": { a: "We leren haar elke dag een nieuw woord." },
      "Noor hoort niet goed.": { a: "We kijken haar aan als we praten." },
      "Sam zit in een rolstoel. Er is een trap.": { a: "We nemen de ingang met de helling." },
      "Bram ziet niet goed.": { a: "We maken een blad met grote letters." },
      "Een kind heeft geen gymschoenen bij zich.": { a: "We lenen een paar uit de kast." }
    },
  },
  "G2-611": {
    "match|Wat beschermt je hierbij? Trek een lijn.": {
      "fietsen in het donker #nl2-fietsdonker": { a: "een lamp voor en achter" },
      "skeeleren #nl2-skeeleren": { a: "een helm en kniestukken" },
      "meerijden in de auto #vehicles/car": { a: "een gordel en een zitje" },
      "varen op het meer #vehicles/sailboat": { a: "een zwemvest" }
    },
    "tf|Is dit een veilige keuze? Kruis aan.": {
      "Wachten tot de schommel stilhangt.": { a: "ja", w: ["nee"] },
      "In onbekend water duiken.": { a: "nee", w: ["ja"] },
      "Op het spoor lopen.": { a: "nee", w: ["ja"] },
      "Van een muurtje springen omdat een ander het zegt.": { a: "nee", w: ["ja"] },
      "Mijn helm dichtklikken voor ik ga skeeleren.": { a: "ja", w: ["nee"] },
      "Op dun ijs lopen.": { a: "nee", w: ["ja"] },
      "Een zwemvest dragen in de boot.": { a: "ja", w: ["nee"] },
      "Eerst kijken hoe diep het water is.": { a: "ja", w: ["nee"] },
      "Mijn gordel losmaken tijdens het rijden.": { a: "nee", w: ["ja"] },
      "Vragen of het ijs dik genoeg is.": { a: "ja", w: ["nee"] }
    },
    "ask|Stop en denk na. Wat kies je? Kruis aan.": {
      "Een vriend zegt: “Spring maar van het dak van de schuur!” Wat doe je?": { a: "Ik zeg nee.", w: ["Ik spring, anders ben ik een baby.","Ik spring als hij ook springt."] },
      "Je wilt skeeleren, maar je helm ligt thuis. Wat doe je?": { a: "Ik haal eerst mijn helm.", w: ["Ik ga gewoon een klein stukje, dat merkt toch niemand.","Ik leen de helm van mijn kleine broertje."] },
      "Je zwemvest zit los. Wat doe je?": { a: "Ik laat het vastmaken voor we gaan.", w: ["Ik houd het vast met mijn hand.","Ik doe het uit."] },
      "Je ziet een bal in de gracht. Wat doe je?": { a: "Ik haal een volwassene.", w: ["Ik klim langs de kant naar beneden om hem te pakken.","Ik leun met een stok over de rand."] }
    },
  },
  "G2-817": {
    "sort|Wat is het als je dit vertelt? Kruis aan.": {
      "Zij loopt met één sok aan.": { a: "klikken", w: ["hulp halen"] },
      "Twee kinderen spelen met lucifers.": { a: "hulp halen", w: ["klikken"] },
      "Iemand is van het klimrek gevallen.": { a: "hulp halen", w: ["klikken"] },
      "Zij heeft haar jas scheef opgehangen.": { a: "klikken", w: ["hulp halen"] },
      "Een kind wordt de hele tijd uitgelachen.": { a: "hulp halen", w: ["klikken"] },
      "Hij zit op de verkeerde stoel.": { a: "klikken", w: ["hulp halen"] },
      "Hij heeft een blauwe stift gebruikt in plaats van een rode.": { a: "klikken", w: ["hulp halen"] },
      "Iemand wil dat je een naar geheim bewaart.": { a: "hulp halen", w: ["klikken"] },
      "Een kind wordt elke dag geduwd.": { a: "hulp halen", w: ["klikken"] }
    },
    "sort|Zelf oplossen of hulp halen? Kruis aan.": {
      "Een kind wordt elke dag geduwd.": { a: "hulp", w: ["zelf"] },
      "Een kind dringt voor in de rij.": { a: "zelf", w: ["hulp"] },
      "Jullie willen dezelfde bal.": { a: "zelf", w: ["hulp"] },
      "Twee kinderen spelen met lucifers.": { a: "hulp", w: ["zelf"] },
      "Een kind wordt de hele tijd uitgelachen.": { a: "hulp", w: ["zelf"] },
      "Iemand is van het klimrek gevallen.": { a: "hulp", w: ["zelf"] },
      "Het kind naast je pakt jouw gum.": { a: "zelf", w: ["hulp"] },
      "Iemand wil dat je een naar geheim bewaart.": { a: "hulp", w: ["zelf"] },
      "Iemand praat door je heen.": { a: "zelf", w: ["hulp"] }
    },
    "match|Wat zeg je? Trek een lijn.": {
      "Iemand pakt steeds jouw pen.": { a: "Stop. Ik wil dat je het eerst vraagt." },
      "Een kind dringt voor in de rij.": { a: "Hé, ik stond hier. Wil je achter mij gaan staan?" },
      "Een kind bloedt aan zijn knie.": { a: "Juf, kom snel, er is iemand gevallen!" },
      "Een kind wordt gepest.": { a: "Meester, ik maak me zorgen over iemand." }
    },
    "sort|Klikken of hulp halen? Kruis aan.": {
      "Zij heeft haar jas scheef opgehangen.": { a: "klikken", w: ["hulp halen"] },
      "Hij zit op de verkeerde stoel.": { a: "klikken", w: ["hulp halen"] },
      "Een kind wordt de hele tijd uitgelachen.": { a: "hulp halen", w: ["klikken"] },
      "Twee kinderen spelen met lucifers.": { a: "hulp halen", w: ["klikken"] },
      "Hij heeft een blauwe stift gebruikt in plaats van een rode.": { a: "klikken", w: ["hulp halen"] },
      "Zij loopt met één sok aan.": { a: "klikken", w: ["hulp halen"] },
      "Iemand is van het klimrek gevallen.": { a: "hulp halen", w: ["klikken"] },
      "Een kind wordt elke dag geduwd.": { a: "hulp halen", w: ["klikken"] },
      "Iemand wil dat je een naar geheim bewaart.": { a: "hulp halen", w: ["klikken"] }
    },
  },
  "G2-751": {
    "match|Hoe heet het gebouw? Trek een lijn.": {
      "#moske": { a: "moskee" },
      "#kirche": { a: "kerk" },
      "#nl2-mandir": { a: "tempel" },
      "#synagoge": { a: "synagoge" }
    },
    "tf|Is het waar? Kruis aan.": {
      "In een kerk hangt vaak een orgel.": { a: "waar", w: ["niet waar"] },
      "Om te bidden moet je naar een kerk.": { a: "niet waar", w: ["waar"] },
      "Je mag lachen om wat een ander gelooft.": { a: "niet waar", w: ["waar"] },
      "Je mag vragen hoe je je gedraagt in een gebouw.": { a: "waar", w: ["niet waar"] },
      "De vier gebouwen zien er gelijk uit.": { a: "niet waar", w: ["waar"] },
      "In Nederland kiest iedereen zelf of hij gelooft.": { a: "waar", w: ["niet waar"] },
      "Mensen kunnen in elk van deze gebouwen bidden.": { a: "waar", w: ["niet waar"] },
      "De meeste mensen in Nederland gaan elke week naar de kerk.": { a: "niet waar", w: ["waar"] }
    },
    "match|Welk gebouw past bij de zin? Trek een lijn.": {
      "Joden lezen hier uit de Thora.": { a: "synagoge" },
      "Moslims lezen hier uit de Koran.": { a: "moskee" },
      "Hindoes brengen hier bloemen en licht.": { a: "tempel" },
      "Christenen lezen hier uit de Bijbel.": { a: "kerk" }
    },
    "gap|Vul in.": {
      "1| In een kerk speelt vaak iemand op het …. De smalle toren bij een moskee heet een ….": { a: "orgel" },
      "2| In een kerk speelt vaak iemand op het …. De smalle toren bij een moskee heet een ….": { a: "minaret" },
      "1| De Thora in de synagoge is een lange …. Bij de moskee doe je je … uit.": { a: "rol" },
      "2| De Thora in de synagoge is een lange …. Bij de moskee doe je je … uit.": { a: "schoenen" },
      "1| In een hindoetempel staan … met bloemen ervoor. In een kerktoren hangen ….": { a: "beelden" },
      "2| In een hindoetempel staan … met bloemen ervoor. In een kerktoren hangen ….": { a: "klokken" },
      "1| Op de vloer van een moskee ligt zacht …. In een kerk zitten mensen vaak op lange ….": { a: "tapijt" },
      "2| Op de vloer van een moskee ligt zacht …. In een kerk zitten mensen vaak op lange ….": { a: "banken" },
      "1| In een synagoge hangt een … die altijd brandt. In een tempel ruik je vaak ….": { a: "lamp" },
      "2| In een synagoge hangt een … die altijd brandt. In een tempel ruik je vaak ….": { a: "wierook" }
    },
  },
  "G2-912": {
    "letters|Hoe oud was Sem? Lees af en schrijf het getal op.": {
      "De eerste tand van Sem viel uit.": { a: "5" },
      "Sem ging naar groep 1.": { a: "4" },
      "Sem kon lopen.": { a: "1" },
      "Sem kreeg een nieuwe fiets.": { a: "7" }
    },
    "letters|Hoe oud was Noor? Lees af en schrijf het getal op.": {
      "Noor kon lopen.": { a: "1" },
      "De eerste tand van Noor viel uit.": { a: "6" },
      "Noor kreeg een nieuwe fiets.": { a: "8" },
      "Noor ging naar groep 1.": { a: "4" }
    },
    "letters|Hoe oud was Amir? Lees af en schrijf het getal op.": {
      "Amir kon lopen.": { a: "1" },
      "Amir kreeg een nieuwe fiets.": { a: "8" },
      "Amir ging naar groep 1.": { a: "4" },
      "De eerste tand van Amir viel uit.": { a: "5" }
    },
    "letters|Hoe oud was Julia? Lees af en schrijf het getal op.": {
      "Julia kon lopen.": { a: "1" },
      "Julia ging naar groep 1.": { a: "4" },
      "Julia kreeg een nieuwe fiets.": { a: "7" },
      "De eerste tand van Julia viel uit.": { a: "6" }
    },
    "letters|Hoe oud was Kai? Lees af en schrijf het getal op.": {
      "Kai kreeg een nieuwe fiets.": { a: "6" },
      "Kai kon lopen.": { a: "1" },
      "Kai ging naar groep 1.": { a: "4" },
      "De eerste tand van Kai viel uit.": { a: "5" }
    },
    "letters|Reken uit met de tijdlijn.": {
      "Hoeveel jaar na het lopen ging Sem naar groep 1?": { a: "3" },
      "Hoeveel jaar na het lopen ging Noor naar groep 1?": { a: "3" },
      "Hoeveel jaar na het lopen ging Amir naar groep 1?": { a: "3" },
      "Hoeveel jaar na het lopen ging Julia naar groep 1?": { a: "3" },
      "Hoeveel jaar na het lopen ging Kai naar groep 1?": { a: "3" }
    },
    "letters|Wat was het eerst? Nummer van 1 tot 4.": {
      "De nieuwe school wordt gebouwd.": { a: "2" },
      "Lina is geboren.": { a: "4" },
      "Oma is geboren.": { a: "1" },
      "Papa is geboren.": { a: "3" },
      "Mama is geboren.": { a: "3" },
      "Opa begint een winkel.": { a: "2" },
      "Omar is geboren.": { a: "4" },
      "Opa is geboren.": { a: "1" },
      "Fleur is geboren.": { a: "4" },
      "Oma verhuist naar een nieuw huis.": { a: "2" },
      "Daan is geboren.": { a: "4" },
      "Opa koopt een boot.": { a: "2" },
      "Oma maakt een verre reis.": { a: "2" },
      "Yara is geboren.": { a: "4" }
    },
  },
  "G2-624": {
    "sort|Wie zegt het? Kruis aan.": {
      "Ik heb geschaatst.": { a: "Tim", w: ["Sara","allebei"] },
      "Er lag ijs op de sloot.": { a: "allebei", w: ["Tim","Sara"] },
      "Het was de mooiste dag van het jaar.": { a: "Tim", w: ["Sara","allebei"] },
      "Ik wilde naar huis.": { a: "Sara", w: ["Tim","allebei"] },
      "Ik had koude voeten.": { a: "Sara", w: ["Tim","allebei"] },
      "Ik won met zaklopen.": { a: "Omar", w: ["Fleur","allebei"] },
      "Ik gaf mijn juf een tekening.": { a: "Fleur", w: ["Omar","allebei"] },
      "Ik was een beetje verdrietig.": { a: "Fleur", w: ["Omar","allebei"] },
      "De dag was super.": { a: "Omar", w: ["Fleur","allebei"] },
      "Er was een feest op het plein.": { a: "allebei", w: ["Omar","Fleur"] },
      "Ik zat achterin.": { a: "Bas", w: ["Mila","allebei"] },
      "De apen waren het grappigst.": { a: "Bas", w: ["Mila","allebei"] },
      "Ik vond de pinguïns leuk.": { a: "Mila", w: ["Bas","allebei"] },
      "Ik werd misselijk.": { a: "Mila", w: ["Bas","allebei"] },
      "We gingen met de bus.": { a: "allebei", w: ["Bas","Mila"] },
      "Het sneeuwde.": { a: "allebei", w: ["Lars","Aya"] },
      "Ik was blij dat ik binnen was.": { a: "Aya", w: ["Lars","allebei"] },
      "Mijn fiets gleed weg.": { a: "Aya", w: ["Lars","allebei"] },
      "Ik maakte een sneeuwpop.": { a: "Lars", w: ["Aya","allebei"] },
      "Ik wilde buiten blijven.": { a: "Lars", w: ["Aya","allebei"] },
      "Mijn toren viel om.": { a: "Evi", w: ["Stijn","allebei"] },
      "Dit mag van mij elke dag.": { a: "Stijn", w: ["Evi","allebei"] },
      "Ik luisterde naar een spookverhaal.": { a: "Stijn", w: ["Evi","allebei"] },
      "Ik schrok van elk geluid.": { a: "Evi", w: ["Stijn","allebei"] },
      "De stroom viel uit.": { a: "allebei", w: ["Stijn","Evi"] }
    },
    "ask|Denk na. Kruis aan.": {
      "Waarom zijn de verhalen niet gelijk?": { a: "Ze beleefden de dag anders.", w: ["Een van de twee liegt.","Het was een andere dag."] },
      "Hoe kom je nog meer te weten over die dag?": { a: "Ik vraag het aan nog iemand.", w: ["Ik kies het langste verhaal.","Ik verzin de rest."] }
    },
  },
  "G2-618": {
    "order|Van wei naar wijk. Zet op volgorde.": {
      "Machines maken een weg. #nl2-plek2": { a: "2" },
      "Er worden huizen gebouwd. #nl2-plek3": { a: "3" },
      "Er wonen mensen. De bomen zijn klein. #nl2-plek4": { a: "4" },
      "Er grazen koeien in de wei. #nl2-plek1": { a: "1" }
    },
    "tf|Is dit hier gebeurd? Kruis aan.": {
      "Er zijn jonge bomen geplant.": { a: "ja", w: ["nee"] },
      "Er staat een pretpark met een achtbaan.": { a: "nee", w: ["ja"] },
      "Er is een kasteel gebouwd.": { a: "nee", w: ["ja"] },
      "Er wonen nu mensen.": { a: "ja", w: ["nee"] },
      "De zee is over het land gestroomd.": { a: "nee", w: ["ja"] },
      "Er zijn huizen gebouwd.": { a: "ja", w: ["nee"] },
      "Er is een weg gekomen.": { a: "ja", w: ["nee"] },
      "Er is een vulkaan gekomen.": { a: "nee", w: ["ja"] }
    },
    "match|Wat is de oplossing? Trek een lijn.": {
      "De oude fabriek staat leeg.": { a: "Er komen huizen in het gebouw." },
      "De rivier stroomt steeds over.": { a: "De dijk wordt verder weg gelegd." },
      "Het plein is in de zomer te heet.": { a: "De tegels gaan eruit, er komen bomen." },
      "De kinderen vervelen zich na school.": { a: "Er komt een speeltuin." },
      "Fietsers steken gevaarlijk over.": { a: "Er komt een tunnel onder de weg." }
    },
  },
  "G2-777": {
    "ask|Over wie gaat het? Lees de tabel en kruis aan.": {
      "Wie eet soep, rijst en vis in de klas?": { a: "Yuki", w: ["Salma","Daan","Ravi"] },
      "Wie loopt met haar broer naar school?": { a: "Salma", w: ["Yuki","Ravi","Daan"] },
      "Wie gaat met de bus naar school?": { a: "Ravi", w: ["Yuki","Salma","Daan"] },
      "Wie woont waar het vaak waait en regent?": { a: "Daan", w: ["Salma","Ravi","Yuki"] },
      "Wie speelt voetbal?": { a: "Salma", w: ["Ravi","Yuki","Daan"] },
      "Wie woont in Japan?": { a: "Yuki", w: ["Salma","Daan","Ravi"] }
    },
    "ask|Over wie gaat het? Kruis aan.": {
      "Wie eet soep, rijst en vis in de klas?": { a: "Yuki", w: ["Salma","Daan","Ravi"] },
      "Wie gaat met de bus naar school?": { a: "Ravi", w: ["Salma","Yuki","Daan"] },
      "Wie woont waar het vaak waait en regent?": { a: "Daan", w: ["Yuki","Ravi","Salma"] },
      "Wie loopt met haar broer naar school?": { a: "Salma", w: ["Yuki","Ravi","Daan"] },
      "Wie speelt voetbal?": { a: "Salma", w: ["Ravi","Daan","Yuki"] },
      "Wie woont in Japan?": { a: "Yuki", w: ["Daan","Ravi","Salma"] }
    },
  },
  "G2-835": {
    "sort|Maakt of gebruikt deze persoon iets? Kruis aan.": {
      "De schrijver schrijft een boek.": { a: "maakt", w: ["gebruikt"] },
      "De timmervrouw timmert een kast.": { a: "maakt", w: ["gebruikt"] },
      "Opa draagt een nieuwe jas.": { a: "gebruikt", w: ["maakt"] },
      "Jij eet een boterham.": { a: "gebruikt", w: ["maakt"] },
      "De naaister naait een jas.": { a: "maakt", w: ["gebruikt"] },
      "Papa rijdt op zijn fiets.": { a: "gebruikt", w: ["maakt"] },
      "De bakker bakt brood.": { a: "maakt", w: ["gebruikt"] },
      "De boer verbouwt aardappels.": { a: "maakt", w: ["gebruikt"] },
      "Mijn zus leest een boek.": { a: "gebruikt", w: ["maakt"] },
      "De kinderen eten soep.": { a: "gebruikt", w: ["maakt"] }
    },
    "match|Van wie komt het? Trek een lijn.": {
      "een boek #classroom/book": { a: "geschreven door de schrijver" },
      "brood #At the Supermarket/bread": { a: "gemaakt door de bakker" },
      "een stoel #furniture/chair": { a: "gemaakt door de timmervrouw" },
      "een tulp #flowers/tulip": { a: "gekweekt door de bollenkweker" },
      "melk #At the Supermarket/milk": { a: "komt van de boer en zijn koeien" }
    },
    "ask|Denk na. Kruis aan.": {
      "De bakker koopt een fiets. Wat is hij nu?": { a: "gebruiker", w: ["maker van de fiets","verkoper van de fiets"] },
      "Er komen geen klanten bij de bakker. Wat gebeurt er?": { a: "Er blijft brood over.", w: ["Er komt vanzelf meer geld.","De bakker krijgt minder werk en meer geld."] },
      "Wie maakt een schooltas voordat jij hem gebruikt?": { a: "mensen in een fabriek of atelier", w: ["de juf","de brandweer"] }
    },
  },
  "G2-607": {
    "sort|Kun je het nakijken of is het overdreven? Kruis aan.": {
      "Het spel is voor twee tot vier spelers.": { a: "nakijken", w: ["overdreven"] },
      "De lekkerste limonade van de wereld!": { a: "overdreven", w: ["nakijken"] },
      "De bal is 20 centimeter breed.": { a: "nakijken", w: ["overdreven"] },
      "Er zitten twaalf stiften in de doos.": { a: "nakijken", w: ["overdreven"] },
      "Wie dit eet, wordt nooit meer moe.": { a: "overdreven", w: ["nakijken"] },
      "Met deze schoenen vlieg je!": { a: "overdreven", w: ["nakijken"] },
      "De beker is van staal.": { a: "nakijken", w: ["overdreven"] },
      "Zonder deze pet heb je geen vrienden.": { a: "overdreven", w: ["nakijken"] },
      "De tas heeft drie vakken.": { a: "nakijken", w: ["overdreven"] },
      "Dit potlood maakt vanzelf je sommen.": { a: "overdreven", w: ["nakijken"] }
    },
    "match|Welke zin is de eerlijke versie? Trek een lijn.": {
      "Deze jas houdt alles tegen!": { a: "Je blijft er droog in als het regent." },
      "Dit potlood maakt vanzelf je sommen!": { a: "Je kunt er duidelijk mee schrijven." },
      "De lekkerste limonade van de wereld!": { a: "Er zit aardbei in." },
      "Met deze schoenen vlieg je!": { a: "In het echt: licht en fijn om op te lopen." }
    },
  },
  "G2-617": {
    "sort|Regelt de gemeente dit? Kruis aan.": {
      "jullie tv #around the house/television": { a: "nee", w: ["ja"] },
      "de bibliotheek #nl1-om-bieb": { a: "ja", w: ["nee"] },
      "de lantaarns in de straat #nl1-oy5-lampadaire3": { a: "ja", w: ["nee"] },
      "jouw bed #sang": { a: "nee", w: ["ja"] },
      "jouw pyjama #clothing/pajamas": { a: "nee", w: ["ja"] },
      "het ophalen van het afval #nl1-oy1-poubelle": { a: "ja", w: ["nee"] },
      "jouw pop #toys/doll": { a: "nee", w: ["ja"] },
      "de speeltuin in de wijk #nl1-om-t-speeltuin": { a: "ja", w: ["nee"] }
    },
    "match|Wat doe je dan? Trek een lijn.": {
      "De lantaarn in onze straat is stuk.": { a: "Je meldt het op de website van de gemeente." },
      "Ik wil een boek lenen.": { a: "Je gaat naar de bibliotheek." },
      "Mijn vader heeft een nieuw paspoort nodig.": { a: "Dat vraag je aan bij de balie van het gemeentehuis." },
      "Er is een baby geboren.": { a: "De ouders laten de naam opschrijven bij de gemeente." }
    },
    "ask|Wie doet wat? Kruis aan.": {
      "Wie is de voorzitter van de gemeenteraad?": { a: "de burgemeester", w: ["de tandarts","de meester van groep 8"] },
      "Wie kiest de gemeenteraad?": { a: "de inwoners die mogen stemmen", w: ["de koning","de politie"] },
      "Er is geld voor een speeltuin of voor een fietspad. Wie beslist?": { a: "de gemeenteraad", w: ["het kind dat het hardst roept","de winkel op de hoek"] },
      "Waar komt het geld van de gemeente vandaan?": { a: "onder andere uit belasting", w: ["uit een schatkist op zee","uit de geldautomaat op de hoek, elke dag opnieuw"] },
      "Wie voert de plannen van de gemeente uit?": { a: "de burgemeester en de wethouders", w: ["de juffen en meesters","de kinderen van groep 4"] }
    },
  },
  "G2-115": {
    "match|Wat doet de molen? Trek een lijn.": {
      "de poldermolen #nl2-poldermolen": { a: "schept water uit de sloot" },
      "de korenmolen #nl2-korenmolen": { a: "maakt meel van graan" },
      "de zaagmolen #nl2-zaagmolen": { a: "maakt planken van bomen" },
      "de windturbine #windrad": { a: "maakt stroom" }
    },
    "order|Hoe gaat de kracht door de molen? Zet op volgorde.": {
      "de wieken draaien #nl2-mwiek": { a: "2" },
      "de steen maalt #nl2-msteen": { a: "4" },
      "de wind blaast #nl2-wind": { a: "1" },
      "de tandwielen draaien #nl2-mtand": { a: "3" }
    },
    "steps|Hoe wordt graan meel? Zet de vijf stappen op volgorde.": {
      "De as draait mee.": { a: "3" },
      "De tandwielen draaien de steen.": { a: "4" },
      "De wind duwt tegen de wieken.": { a: "1" },
      "De steen maalt het graan fijn.": { a: "5" },
      "De wieken draaien rond.": { a: "2" }
    },
    "ask|Denk na. Kruis aan.": {
      "Het is windstil. Wat doet de molen?": { a: "Hij staat stil.", w: ["Hij draait achteruit.","Hij draait langzaam op stroom."] },
      "Wat schept een poldermolen omhoog?": { a: "water", w: ["meel","planken"] },
      "Waarvan maakt een zaagmolen planken?": { a: "boomstammen", w: ["graan","stroom"] },
      "Wat maakt een windturbine?": { a: "stroom", w: ["meel","wind"] },
      "Wat duwt de wieken rond?": { a: "de wind", w: ["de molenaar","het water in de sloot"] }
    },
  },
  "G2-119": {
    "match|Toen en nu. Trek een lijn.": {
      "de olielamp #fotogen": { a: "het licht met een knopje" },
      "de teil #tvattbalja": { a: "de wasmachine" },
      "de waterpomp #nl2-handpomp": { a: "de kraan" },
      "de kachel #nl1-oy1-poele": { a: "de verwarming" },
      "de po onder het bed #nl2-po": { a: "de wc" }
    },
    "tf|Is het waar? Kruis aan.": {
      "Het huis staat in een grote stad.": { a: "niet waar", w: ["waar"] },
      "Neeltje haalt water bij de pomp.": { a: "waar", w: ["niet waar"] },
      "De kinderen slapen in de bedstee.": { a: "waar", w: ["niet waar"] },
      "Moeder draait de kraan in de keuken open.": { a: "niet waar", w: ["waar"] },
      "Op zaterdag gaan de kinderen in bad.": { a: "waar", w: ["niet waar"] },
      "Er wonen acht mensen in één kamer.": { a: "waar", w: ["niet waar"] },
      "Er brandt een elektrische lamp.": { a: "niet waar", w: ["waar"] },
      "Jan heeft een eigen slaapkamer.": { a: "niet waar", w: ["waar"] }
    },
  },
  "G2-123": {
    "order|Van melk tot kaas. Zet op volgorde.": {
      "De dikke melk wordt in stukjes gesneden. #nl2-kaas2": { a: "2" },
      "De melk gaat in een grote ketel. #nl2-kaas1": { a: "1" },
      "De kazen rijpen op een plank. #nl2-kaas4": { a: "4" },
      "De stukjes worden in een vorm geperst. #nl2-kaas3": { a: "3" }
    },
    "tf|Is het waar? Kruis aan.": {
      "De kaas ligt een tijd in zout water.": { a: "waar", w: ["niet waar"] },
      "De gaten in kaas zijn erin geboord.": { a: "niet waar", w: ["waar"] },
      "De kaas krijgt een ronde vorm door de wind.": { a: "niet waar", w: ["waar"] },
      "Oude kaas is harder dan jonge kaas.": { a: "waar", w: ["niet waar"] },
      "Kaas wordt gemaakt van eieren.": { a: "niet waar", w: ["waar"] },
      "Ook van geitenmelk kun je kaas maken.": { a: "waar", w: ["niet waar"] },
      "Elke kaas is gemaakt van melk.": { a: "waar", w: ["niet waar"] },
      "Een kaas rijpt in de vriezer.": { a: "niet waar", w: ["waar"] }
    },
    "match|Wat betekent het woord? Trek een lijn.": {
      "wei": { a: "het vocht dat overblijft" },
      "stremsel": { a: "maakt de melk dik" },
      "wrongel": { a: "de dikke stukjes in de ketel" },
      "rijpen": { a: "wachten tot de kaas op smaak is" },
      "korst": { a: "de harde buitenkant" }
    },
    "ask|Denk na. Kruis aan.": {
      "Waarom is een oude kaas duurder?": { a: "Hij heeft lang gelegen en is vaak gekeerd.", w: ["Hij komt van een oude koe.","Hij is veel groter."] },
      "Waarvoor is de korst?": { a: "De korst beschermt de kaas.", w: ["De korst maakt de kaas zoet als honing.","Aan de korst zie je hoe oud de koe is."] }
    },
    "letters|Van melk tot kaas. Nummer van 1 tot 6.": {
      "De kaas ligt in een bad met zout water.": { a: "5" },
      "De stukjes worden in een vorm geperst.": { a: "4" },
      "Er komt stremsel bij: de melk wordt dik.": { a: "2" },
      "De dikke melk wordt in stukjes gesneden.": { a: "3" },
      "De melk gaat in een grote ketel.": { a: "1" },
      "De kaas rijpt op een plank.": { a: "6" }
    },
  },
  "G2-697": {
    "match|Wie zegt dit? Trek een lijn.": {
      "de koe #farm animals/cow": { a: "Ik graas de hele dag en geef melk." },
      "de haas #hare": { a: "Ik ren heel hard en slaap in een kuiltje." },
      "de egel #forest creatures/hedgehog": { a: "Ik rol me op als er gevaar is." },
      "de kievit #nl2-kievit": { a: "Ik heb een kuif en leg eieren op de grond." },
      "de sprinkhaan #nl1-oy5-criquet": { a: "Ik ben groen, spring ver en eet gras." },
      "de mol #mol": { a: "Ik graaf gangen en maak bergjes aarde." }
    },
    "sort|Waar leeft het dier het meest? Kruis aan.": {
      "de haas #hare": { a: "boven de grond", w: ["onder de grond"] },
      "de kievit #nl2-kievit": { a: "boven de grond", w: ["onder de grond"] },
      "de regenworm #forest creatures/earthworm": { a: "onder de grond", w: ["boven de grond"] },
      "de mol #mol": { a: "onder de grond", w: ["boven de grond"] },
      "de koe #farm animals/cow": { a: "boven de grond", w: ["onder de grond"] },
      "de sprinkhaan #nl1-oy5-criquet": { a: "boven de grond", w: ["onder de grond"] }
    },
    "ask|Wie ben ik? Kruis aan.": {
      "Ik eet gras en ik heb een lang achterlijf en springpoten.": { a: "de sprinkhaan", w: ["de mol","de kievit"] },
      "Ik woon in het donker en eet regenwormen.": { a: "de mol", w: ["de haas","de sprinkhaan"] },
      "Ik slaap overdag in de heg. ’s Nachts zoek ik slakken en kevers.": { a: "de egel", w: ["de haas","de koe"] },
      "Ik kauw mijn eten twee keer: ik herkauw.": { a: "de koe", w: ["de egel","de haas"] },
      "Mijn jongen kunnen meteen lopen als ze uit het ei komen.": { a: "de kievit", w: ["de mol","de egel"] },
      "Ik heb lange oren en woon boven de grond.": { a: "de haas", w: ["de mol","de koe"] }
    },
    "match|Wat heeft het dier nodig? Trek een lijn.": {
      "de egel #forest creatures/hedgehog": { a: "een hoop blad om in te slapen" },
      "de kievit #nl2-kievit": { a: "een kale plek op de grond voor het nest" },
      "de mol #mol": { a: "losse grond met wormen" },
      "de koe #farm animals/cow": { a: "een stal voor de winter" },
      "de haas #hare": { a: "hoog gras om in te schuilen" }
    },
  },
  "G2-742": {
    "match|Welk kenmerk hoort erbij? Trek een lijn.": {
      "het mos #mossa": { a: "zacht en groen, laag bij de grond" },
      "de varen #nl2-varen": { a: "groot blad als een veer" },
      "de eik #ek": { a: "brede boom, golvend blad" },
      "de den #tall": { a: "boom met lange naalden" },
      "de beuk #nl2-beukenblad": { a: "blad met een gladde rand, gladde stam" },
      "de vliegenzwam #nl2-vliegenzwam": { a: "rode hoed met witte stippen" },
      "de eekhoorn #ekorre": { a: "rood dier met een pluimstaart" },
      "de specht #forest creatures/woodpecker": { a: "hakt een nest in een stam" }
    },
    "sort|Plant of dier? Kruis aan.": {
      "het hert #forest creatures/deer": { a: "dier", w: ["plant"] },
      "de eekhoorn #ekorre": { a: "dier", w: ["plant"] },
      "de eik #ek": { a: "plant", w: ["dier"] },
      "de specht #forest creatures/woodpecker": { a: "dier", w: ["plant"] },
      "de varen #nl2-varen": { a: "plant", w: ["dier"] },
      "de mier #myra-ovan": { a: "dier", w: ["plant"] },
      "het mos #mossa": { a: "plant", w: ["dier"] },
      "de den #tall": { a: "plant", w: ["dier"] }
    },
    "ask|Wat heb je gevonden? Kruis aan.": {
      "Ik raak een tak aan. De lange naalden prikken.": { a: "een den", w: ["een eik","een beuk"] },
      "Ik zie een rode hoed met witte stippen.": { a: "een vliegenzwam", w: ["een specht","een beuk"] },
      "Ik zie een groot blad dat op een veer lijkt.": { a: "een varen", w: ["een eik","mos"] },
      "Ik vind een aangevreten dennenappel onder een boom.": { a: "een eekhoorn", w: ["een mier","een hert"] },
      "Ik voel iets zachts en groens op een steen.": { a: "mos", w: ["een varen","een den"] },
      "Ik zie een brede boom. Eronder liggen eikels.": { a: "een eik", w: ["een den","een varen"] },
      "Ik hoor geklop hoog in een stam.": { a: "een specht", w: ["een eekhoorn","een hert"] },
      "Ik aai de stam: hij is glad. Het blad is ook glad.": { a: "een beuk", w: ["een den","een varen"] }
    },
    "fill|Schrijf de naam op.": {
      "de #nl2-varen": { a: "varen" },
      "de #ekorre": { a: "eekhoorn" },
      "de #ek": { a: "eik" },
      "de #forest creatures/woodpecker": { a: "specht" },
      "het #mossa": { a: "mos" },
      "de #tall": { a: "den" },
      "de #nl2-beukenblad": { a: "beuk" },
      "de #nl2-vliegenzwam": { a: "vliegenzwam" }
    },
  },
  "G2-902": {
    "match|Wat trek je aan? Trek een lijn.": {
      "0 graden": { a: "dikke winterjas, muts en sjaal" },
      "28 graden": { a: "korte broek en T-shirt" },
      "14 graden": { a: "dunne jas" }
    },
    "letters|Reken uit.": {
      "Van 8 naar 16 graden: hoeveel graden warmer?": { a: "8" },
      "Van 23 graden wordt het 3 graden kouder. Hoeveel graden?": { a: "20" },
      "Het is 1 graad boven nul. Het wordt 4 graden kouder. Hoeveel graden onder nul is het dan?": { a: "3" },
      "Het is 2 graden onder nul. Het wordt 5 graden warmer. Hoeveel graden is het dan?": { a: "3" },
      "Het is 3 graden onder nul. Het wordt 2 graden kouder. Hoeveel graden onder nul is het dan?": { a: "5" }
    },
  },
  "G2-860": {
    "sort|Zon of maan? Kruis aan.": {
      "Zien we soms maar half.": { a: "de maan", w: ["de zon"] },
      "Daar hebben mensen gelopen.": { a: "de maan", w: ["de zon"] },
      "Maakt ons overdag warm.": { a: "de zon", w: ["de maan"] },
      "Draait om de aarde.": { a: "de maan", w: ["de zon"] },
      "Is een ster.": { a: "de zon", w: ["de maan"] },
      "Maakt zelf licht.": { a: "de zon", w: ["de maan"] },
      "Is een bol van heel heet gas.": { a: "de zon", w: ["de maan"] },
      "Heeft kraters.": { a: "de maan", w: ["de zon"] }
    },
    "tf|Is het waar? Kruis aan.": {
      "De zon is groter dan de maan.": { a: "waar", w: ["niet waar"] },
      "Op de maan regent het vaak.": { a: "niet waar", w: ["waar"] },
      "De maan geeft licht, net als een lamp.": { a: "niet waar", w: ["waar"] },
      "Met een telescoop lijkt de maan dichterbij.": { a: "waar", w: ["niet waar"] },
      "Door een telescoop zie je bergen op de maan.": { a: "waar", w: ["niet waar"] },
      "De zon en de maan zijn even groot.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Wat staat er in de tekst? Kruis aan.": {
      "Wat was het werk van Hans Lipperhey?": { a: "Hij maakte brillen.", w: ["Hij was molenaar.","Hij voer naar de maan."] },
      "Wat zit er in een verrekijker?": { a: "lenzen", w: ["spiegels van water","batterijen"] },
      "Wat is een krater?": { a: "een kuil", w: ["een ster","een lens"] },
      "Waardoor ontstaat een krater?": { a: "Er valt een steen op de maan.", w: ["Er groeit een berg op de maan.","Er barst een ster uit elkaar."] },
      "In welk jaar liet hij de verrekijker zien?": { a: "1608", w: ["1908","2008"] },
      "In welke stad werkte Lipperhey?": { a: "Middelburg", w: ["Amsterdam","Groningen"] },
      "Wat zagen mensen op de maan?": { a: "bergen en kraters", w: ["bomen en rivieren","huizen en wegen"] },
      "Hoe leek alles door de verrekijker?": { a: "dichterbij", w: ["donkerder","kleiner"] }
    },
  },
  "G2-597": {
    "sort|Kan het terug? Kruis aan.": {
      "Papier wordt gevouwen. #nl2-vouw": { a: "kan terug", w: ["voor altijd"] },
      "IJs smelt. #nl1-ox2-isbit": { a: "kan terug", w: ["voor altijd"] },
      "Papier verbrandt. #nl2-verbrandpapier": { a: "voor altijd", w: ["kan terug"] },
      "Brood wordt geroosterd. #bakery/toast": { a: "voor altijd", w: ["kan terug"] },
      "Een ballon wordt opgeblazen. #toys/balloon": { a: "kan terug", w: ["voor altijd"] },
      "Hout verbrandt. #miscellaneous/bonfire": { a: "voor altijd", w: ["kan terug"] },
      "De was wordt droog. #nl1-oy5-linge3": { a: "kan terug", w: ["voor altijd"] },
      "Een ei wordt gebakken. #nl2-gebakkenei": { a: "voor altijd", w: ["kan terug"] },
      "Beslag wordt een taart. #bakery/cake": { a: "voor altijd", w: ["kan terug"] },
      "Chocolade smelt. #nl1-ox2-chokladsmalt": { a: "kan terug", w: ["voor altijd"] }
    },
    "match|Hoe krijg je het terug? Trek een lijn.": {
      "Het ijs is gesmolten.": { a: "Zet het in de vriezer." },
      "De boter is vloeibaar.": { a: "Zet hem in de koelkast." },
      "Het T-shirt is nat.": { a: "Hang het aan de lijn." },
      "Het papier is gevouwen.": { a: "Strijk het weer glad." },
      "De modder is droog en hard.": { a: "Doe er water bij." }
    },
    "ask|Denk na. Kruis aan.": {
      "Waarom kan een gebakken ei niet terug?": { a: "Het ei is van binnen veranderd.", w: ["Het ei is te koud.","Het ei is op een bord gelegd."] },
      "Wat blijft er over als papier verbrandt?": { a: "as en rook", w: ["nieuw papier","water en zand"] },
      "Welke verandering kan terug?": { a: "Water wordt ijs.", w: ["Deeg wordt brood.","Hout wordt as."] },
      "Welke verandering is voor altijd?": { a: "Een boterham wordt geroosterd.", w: ["Een sok wordt nat.","Een ijsje smelt."] },
      "Je bakt een pannenkoek van beslag. Kun je het beslag terugkrijgen?": { a: "nee, nooit", w: ["ja, in de vriezer","ja, met water"] }
    },
  },
  "G2-744": {
    "ask|Lees de tabel. Kruis aan.": {
      "Op welke dag is er het minst water in het open glas?": { a: "vrijdag", w: ["maandag","woensdag"] },
      "In welk glas verandert er iets?": { a: "in het open glas", w: ["in het glas met deksel","in allebei de glazen"] }
    },
    "ask|Denk na. Kruis aan.": {
      "Waardoor blijft er in het glas met deksel evenveel water?": { a: "De damp kan niet weg.", w: ["Het water is zwaarder.","Het deksel maakt nieuw water."] },
      "Waar droogt de was het snelst?": { a: "buiten in de zon en de wind", w: ["in een koude kelder","in een dichte plastic zak"] },
      "Er ligt een plas op het plein. De zon schijnt. Wat gebeurt er?": { a: "De plas wordt kleiner.", w: ["De plas wordt dieper.","De plas wordt zout."] },
      "Je ademt op een koude ruit. Wat zie je op het glas?": { a: "kleine druppels", w: ["kleine korrels zand","een laagje olie"] },
      "Overal zit evenveel water in. Waar is er na een week het minst?": { a: "in een brede, open bak", w: ["in een smalle, open fles","in een fles met een dop"] },
      "Waar is het water uit het open glas gebleven?": { a: "in de lucht", w: ["in het glas zelf","in de tafel"] }
    },
  },
  "G2-605": {
    "sort|Waar zorg je vooral voor? Kruis aan.": {
      "Ik slaap elke nacht genoeg.": { a: "lijf", w: ["gevoel","vrienden"] },
      "Ik eet groente en fruit.": { a: "lijf", w: ["gevoel","vrienden"] },
      "Ik vraag of je mee wilt doen.": { a: "vrienden", w: ["lijf","gevoel"] },
      "Ik doe iets waar ik rustig van word.": { a: "gevoel", w: ["lijf","vrienden"] },
      "Ik schrijf op hoe ik me voel.": { a: "gevoel", w: ["lijf","vrienden"] },
      "Ik deel mijn speelgoed met jou.": { a: "vrienden", w: ["lijf","gevoel"] },
      "Ik beweeg elke dag.": { a: "lijf", w: ["gevoel","vrienden"] },
      "Ik zeg sorry na een ruzie.": { a: "vrienden", w: ["lijf","gevoel"] },
      "Ik poets mijn tanden.": { a: "lijf", w: ["gevoel","vrienden"] },
      "Ik denk aan iets waar ik trots op ben.": { a: "gevoel", w: ["lijf","vrienden"] }
    },
    "match|Wat helpt? Trek een lijn.": {
      "Ik ben moe in de klas.": { a: "Ga vanavond op tijd naar bed." },
      "Mijn mond is droog na het rennen.": { a: "Drink een glas water." },
      "Ik kan niet slapen, want ik ben boos.": { a: "Praat er thuis even over." },
      "Ik heb de hele middag stilgezeten.": { a: "Ga buiten spelen." },
      "Ik sta alleen op het plein.": { a: "Vraag of je mee mag doen." }
    },
    "tf|Is het waar? Kruis aan.": {
      "Wie veel sport, heeft minder slaap nodig.": { a: "niet waar", w: ["waar"] },
      "Praten over je gevoel kan opluchten.": { a: "waar", w: ["niet waar"] },
      "Elke nacht genoeg slaap helpt je bij het leren.": { a: "waar", w: ["niet waar"] },
      "Verdrietig zijn is een ziekte.": { a: "niet waar", w: ["waar"] },
      "Hoe minder je slaapt, hoe sterker je wordt.": { a: "niet waar", w: ["waar"] },
      "Samen lachen is goed voor je.": { a: "waar", w: ["niet waar"] }
    },
  },
  "G2-802": {
    "tf|Kan daar een teek zitten? Kruis aan.": {
      "op een ijsblokje": { a: "nee", w: ["ja"] },
      "op je buik": { a: "ja", w: ["nee"] },
      "in je lies": { a: "ja", w: ["nee"] },
      "in de koelkast": { a: "nee", w: ["ja"] },
      "op het digibord": { a: "nee", w: ["ja"] },
      "achter je oor": { a: "ja", w: ["nee"] },
      "onder je arm": { a: "ja", w: ["nee"] },
      "in het zwembad": { a: "nee", w: ["ja"] },
      "in je knieholte": { a: "ja", w: ["nee"] }
    },
    "order|Je hebt in het bos gespeeld. Wat doe je? Zet op volgorde.": {
      "Je kijkt thuis je hele lijf na. #nl2-tkijk": { a: "1" },
      "Jullie schrijven de datum op. #nl2-tdatum": { a: "4" },
      "Je ziet een teek en roept een volwassene. #nl2-troep": { a: "2" },
      "De volwassene haalt de teek eruit. #pincett": { a: "3" }
    },
    "tf|Is dit verstandig? Kruis aan.": {
      "Een teek zo snel mogelijk laten weghalen.": { a: "ja", w: ["nee"] },
      "Hard in de teek knijpen.": { a: "nee", w: ["ja"] },
      "Na het buiten spelen je lijf nakijken.": { a: "ja", w: ["nee"] },
      "Olie of zeep op de teek smeren.": { a: "nee", w: ["ja"] },
      "Een teek een week laten zitten.": { a: "nee", w: ["ja"] },
      "De teek dicht bij de huid pakken.": { a: "ja", w: ["nee"] },
      "De huisarts bellen als een rode plek groter wordt.": { a: "ja", w: ["nee"] },
      "De beet geheim houden.": { a: "nee", w: ["ja"] },
      "De teek kapotwrijven met je vinger.": { a: "nee", w: ["ja"] },
      "De datum van de beet opschrijven.": { a: "ja", w: ["nee"] }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Je vindt na het bos een zwart stipje met pootjes op je been. Wat doe je?": { a: "Ik laat het meteen aan een volwassene zien.", w: ["Ik krab het eraf.","Ik wacht tot het eraf valt."] },
      "Na twee weken is er een rode kring rond de beet. Wat doet jouw familie?": { a: "de huisarts bellen", w: ["de brandweer bellen","er een pleister op plakken"] },
      "Hoe maak je de kans op een teek kleiner?": { a: "op het pad blijven en een lange broek dragen", w: ["door hoog gras kruipen","blote voeten in het bos"] },
      "Waar wacht een teek op je?": { a: "in hoog gras en tussen bladeren", w: ["in de sloot tussen de vissen","op de stoep in de zon"] }
    },
  },
  "G2-857": {
    "match|Waarvoor is dat handig? Trek een lijn.": {
      "de ooievaar: lange snavel #storkbo": { a: "een kikker of worm pakken" },
      "de zeehond: gladde vacht en vinnen #ocean life/seal": { a: "snel zwemmen in zee" },
      "de eend: zwemvliezen #farm animals/duck": { a: "hard peddelen in de sloot" },
      "de karper: kieuwen #nl2-karper": { a: "ademen onder water" },
      "de kikker: lange achterpoten #forest creatures/frog": { a: "ver wegspringen" }
    },
    "tf|Is het waar? Kruis aan.": {
      "Een zeehond is een vis.": { a: "niet waar", w: ["waar"] },
      "Elke vis ademt met kieuwen.": { a: "waar", w: ["niet waar"] },
      "Een eend heeft zwemvliezen.": { a: "waar", w: ["niet waar"] },
      "Een kikker heeft schubben.": { a: "niet waar", w: ["waar"] },
      "Een karper haalt adem met longen.": { a: "niet waar", w: ["waar"] },
      "Een ooievaar eet kikkers en wormen.": { a: "waar", w: ["niet waar"] }
    },
    "sort|Waarmee ademt het dier? Kruis aan.": {
      "de zeehond #ocean life/seal": { a: "longen", w: ["kieuwen"] },
      "de stekelbaars #nl2-stekelbaars": { a: "kieuwen", w: ["longen"] },
      "het kikkervisje #grodyngel": { a: "kieuwen", w: ["longen"] },
      "de eend #farm animals/duck": { a: "longen", w: ["kieuwen"] },
      "de snoek #gadda": { a: "kieuwen", w: ["longen"] },
      "de ooievaar #birds 2/stork": { a: "longen", w: ["kieuwen"] },
      "de dolfijn #ocean life/dolphin": { a: "longen", w: ["kieuwen"] },
      "de karper #nl2-karper": { a: "kieuwen", w: ["longen"] }
    },
    "fill|Welk deel gebruikt het dier? Schrijf op.": {
      "pakt eten met zijn #storkbo": { a: "snavel" },
      "haalt lucht uit het water met zijn #nl2-karper": { a: "kieuwen" },
      "springt met zijn #forest creatures/frog": { a: "achterpoten" },
      "peddelt met zijn #farm animals/duck": { a: "zwemvliezen" }
    },
    "ask|Denk na. Kruis aan.": {
      "Waarom komt een zeehond steeds even boven water?": { a: "om adem te halen", w: ["om te slapen in de lucht","om zijn vacht te laten drogen"] },
      "Waarom heeft een eend zwemvliezen?": { a: "Daarmee duwt hij veel water weg.", w: ["Daarmee houdt hij zijn eieren droog tijdens het vliegen.","Daarmee hoort hij beter."] },
      "Een kikkervisje groeit op. Waarmee ademt de kikker later?": { a: "met longen en door de huid", w: ["alleen met kieuwen","met zijn tong"] },
      "Waarom staat een ooievaar op lange poten?": { a: "Zo loopt hij droog door nat gras.", w: ["Zo kan hij sneller zwemmen.","Zo ziet hij er mooi uit voor de andere vogels."] }
    },
  },
  "G2-699": {
    "match|Waarvoor gebruik je het? Trek een lijn.": {
      "de hamer #tools/hammer": { a: "een spijker in het hout slaan" },
      "de schroevendraaier #tools/screwdriver": { a: "een schroef vastdraaien" },
      "de tang #tools/pliers": { a: "een spijker eruit trekken" },
      "de zaag #tools/handsaw": { a: "een plank korter maken" },
      "het schuurpapier #nl1-om-schuurpapier": { a: "het hout glad maken" }
    },
    "tf|Is het veilig? Kruis aan.": {
      "Het hout zit goed vast.": { a: "ja", w: ["nee"] },
      "Je praat met een ander terwijl je zaagt.": { a: "nee", w: ["ja"] },
      "Je rent met een zaag in je hand.": { a: "nee", w: ["ja"] },
      "Je werkt rustig en kijkt naar je handen.": { a: "ja", w: ["nee"] },
      "Je zwaait met de hamer.": { a: "nee", w: ["ja"] },
      "Je draagt een bril bij het zagen.": { a: "ja", w: ["nee"] },
      "Je ruimt het gereedschap op.": { a: "ja", w: ["nee"] },
      "Je houdt je vingers onder de hamer.": { a: "nee", w: ["ja"] }
    },
    "fill|Wat heb je nodig? Schrijf op.": {
      "De plank is te lang. Je pakt de": { a: "zaag" },
      "Er moet een spijker in. Je pakt de": { a: "hamer" },
      "De spijker moet er weer uit. Je pakt de": { a: "tang" },
      "Een schroef zit los. Je pakt de": { a: "schroevendraaier" },
      "Het hout is ruw. Je pakt het": { a: "schuurpapier" }
    },
    "ask|Denk na. Kruis aan.": {
      "Hoe geef je een zaag aan iemand?": { a: "met het handvat naar hem toe", w: ["met de tanden naar hem toe","je gooit hem voorzichtig"] },
      "Waarom zet je het hout vast?": { a: "Dan schiet de zaag minder snel weg.", w: ["Dan wordt het hout langer.","Dan kan niemand het pakken als jij pauze hebt."] },
      "Je hebt een splinter. Wat doe je?": { a: "Ik stop en vraag hulp.", w: ["Ik werk gewoon door.","Ik duw hem dieper."] }
    },
  },
  "G2-746": {
    "sort|Wat is het? Kruis aan.": {
      "een glijbaan #toys/slide": { a: "helling", w: ["hefboom","wiel"] },
      "een step #nl2-step": { a: "wiel", w: ["hefboom","helling"] },
      "een wip #nl1-oy5-balancoire3": { a: "hefboom", w: ["wiel","helling"] },
      "een flesopener #nl1-oy5-decapsuleur": { a: "hefboom", w: ["wiel","helling"] },
      "een skateboard #toys/skateboard": { a: "wiel", w: ["hefboom","helling"] },
      "een oprit voor een rolstoel #ramp": { a: "helling", w: ["hefboom","wiel"] },
      "een laadplank bij een vrachtwagen #nl2-laadklep": { a: "helling", w: ["hefboom","wiel"] },
      "een notenkraker #nl1-oy5-cassenoix": { a: "hefboom", w: ["wiel","helling"] },
      "een skeeler #nl2-skeeler": { a: "wiel", w: ["hefboom","helling"] }
    },
    "match|Wat helpt bij het karwei? Trek een lijn.": {
      "Een zware steen moet een stukje omhoog.": { a: "een lange stok eronder" },
      "De dop zit vast op het flesje.": { a: "een opener" },
      "Een piano moet de vrachtwagen in.": { a: "een schuine plank" },
      "Een kast moet naar de andere kamer.": { a: "een plankje met wieltjes" },
      "Een berg zand moet naar achter in de tuin.": { a: "een kruiwagen" }
    },
    "ask|Denk na. Kruis aan.": {
      "Je zit op de wip met iemand die zwaarder is. Waar gaat de zwaarste zitten?": { a: "dichter bij het midden", w: ["helemaal aan het eind","op de grond"] },
      "Je tilt met een stok een steen op. Waar duw je?": { a: "ver van de steen", w: ["vlak naast de steen","op de steen zelf"] },
      "Je duwt een doos omhoog. Wat gaat het lichtst?": { a: "een lange, flauwe helling", w: ["een korte, steile helling","recht omhoog tillen"] },
      "Waarom zitten er wielen onder een koffer?": { a: "Rollen gaat lichter dan slepen.", w: ["Dan past er meer in.","Dan is de koffer minder zwaar op de weegschaal."] }
    },
  },
  "G2-614": {
    "sort|Feit of mening? Kruis aan.": {
      "Voetbal is de leukste sport.": { a: "mening", w: ["feit"] },
      "Onze school heeft een deur.": { a: "feit", w: ["mening"] },
      "Spinazie is lekker.": { a: "mening", w: ["feit"] },
      "De maandag is een vervelende dag.": { a: "mening", w: ["feit"] },
      "Een jaar heeft twaalf maanden.": { a: "feit", w: ["mening"] },
      "Buiten spelen is fijner dan binnen.": { a: "mening", w: ["feit"] },
      "Een week heeft zeven dagen.": { a: "feit", w: ["mening"] },
      "Rood is mooier dan blauw.": { a: "mening", w: ["feit"] },
      "Een voetbal is rond.": { a: "feit", w: ["mening"] },
      "Een hond is een dier.": { a: "feit", w: ["mening"] }
    },
    "match|Welke afspraak past erbij? Trek een lijn.": {
      "Jij wilt stilte, ik wil zingen.": { a: "Binnen fluisteren we, buiten mag het hard." },
      "We willen allebei op de schommel.": { a: "Om de beurt, twintig keer heen en weer." },
      "We willen allebei het rode krijtje.": { a: "We breken het in twee stukken." },
      "Jij wilt voetballen, ik wil tikkertje doen.": { a: "Eerst het ene spel, dan het andere." },
      "Jij wilt een hond tekenen, ik een kat.": { a: "Er komen twee dieren op het blad." }
    },
  },
  "G2-812": {
    "match|Wat helpt? Trek een lijn.": {
      "Ik kan niet lang stilzitten.": { a: "een wiebelkussen" },
      "Er is te veel lawaai om me heen.": { a: "een koptelefoon" },
      "Ik vergeet wat ik moest doen.": { a: "een lijstje op mijn tafel" },
      "Ik snap de som nog niet.": { a: "nog een keer uitleg" },
      "De letters zijn te klein.": { a: "mijn bril of een vergrootglas" }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Je zit vast bij een som. Wat probeer je eerst?": { a: "Ik lees de som nog een keer.", w: ["Ik schrijf zomaar een getal op.","Ik scheur het blad door."] },
      "Hoe vraag je om hulp?": { a: "Ik snap stap twee niet. Wilt u die nog eens uitleggen?", w: ["Dit is een stom blad.","Ik zeg niks en teken er een poppetje op."] },
      "Je bent moe van het lezen. Wat helpt?": { a: "even bewegen en dan verder", w: ["nog een uur doorgaan zonder pauze","je boek verstoppen"] },
      "Morgen is er een dictee. Wat helpt?": { a: "elke dag een paar woorden oefenen", w: ["pas morgenochtend even kijken","het blad onder je kussen leggen"] },
      "Je hebt een bladzijde gelezen. Hoe merk je of je hem snapt?": { a: "Ik vertel in mijn eigen woorden wat er stond.", w: ["Ik tel hoeveel woorden er staan.","Ik kijk of de bladzijde mooi is."] }
    },
  },
  "G2-808": {
    "match|Welk gevoel past erbij? Trek een lijn.": {
      "Iemand dringt steeds voor.": { a: "boos" },
      "Mijn oma gaat weer weg.": { a: "verdrietig" },
      "Er is een hard geluid in het donker.": { a: "bang" },
      "Morgen gaan we op schoolreis.": { a: "blij" }
    },
    "tf|Helpt deze zin? Kruis aan.": {
      "Jij bent altijd oneerlijk.": { a: "nee", w: ["ja"] },
      "Ik wil graag ook een beurt.": { a: "ja", w: ["nee"] },
      "Ik ben verdrietig, want mijn tekening is stuk.": { a: "ja", w: ["nee"] },
      "Ga toch weg, sukkel.": { a: "nee", w: ["ja"] },
      "Ik schrik als je zo hard roept.": { a: "ja", w: ["nee"] },
      "Door jou gaat alles fout.": { a: "nee", w: ["ja"] },
      "Hou je mond!": { a: "nee", w: ["ja"] },
      "Ik word boos als je duwt.": { a: "ja", w: ["nee"] },
      "Jij doet altijd stom.": { a: "nee", w: ["ja"] },
      "Ik heb even rust nodig.": { a: "ja", w: ["nee"] }
    },
    "match|Maak de zin af. Trek een lijn.": {
      "Ik vind het niet fijn": { a: "als je aan mijn haar trekt." },
      "Ik ben blij": { a: "met jouw lieve kaart." },
      "Ik wil graag": { a: "dat je op je beurt wacht." },
      "Ik heb hulp nodig": { a: "bij deze moeilijke som." },
      "Ik ben boos,": { a: "want je pakte mijn stift zonder te vragen." }
    },
  },
  "G2-813": {
    "sort|Wat doe je? Kruis aan.": {
      "Je loopt met je zus naar huis, dat weten ze thuis.": { a: "dat is al afgesproken", w: ["eerst vragen"] },
      "Je vader haalt je op. Dat zei hij vanmorgen.": { a: "dat is al afgesproken", w: ["eerst vragen"] },
      "Iemand die je niet kent, wil je zijn hondje laten zien.": { a: "eerst vragen", w: ["dat is al afgesproken"] },
      "Oma komt je halen. Mama heeft dat vanmorgen gezegd.": { a: "dat is al afgesproken", w: ["eerst vragen"] },
      "De buurvrouw vraagt of je meegaat zwemmen.": { a: "eerst vragen", w: ["dat is al afgesproken"] },
      "Een vriend vraagt of je bij hem komt spelen.": { a: "eerst vragen", w: ["dat is al afgesproken"] },
      "De moeder van een klasgenoot wil je naar huis brengen.": { a: "eerst vragen", w: ["dat is al afgesproken"] },
      "Je gaat met de juf en de klas naar de gymzaal.": { a: "dat is al afgesproken", w: ["eerst vragen"] },
      "Een oom wil een ijsje met je gaan eten.": { a: "eerst vragen", w: ["dat is al afgesproken"] }
    },
    "steps|Iemand vraagt of je meegaat. Wat doe je? Zet op volgorde.": {
      "Ik zeg: “Ik moet het eerst vragen.”": { a: "2" },
      "Ik blijf staan.": { a: "1" },
      "Ik ga naar huis of naar de juf.": { a: "3" },
      "Ik vertel wie het vroeg.": { a: "4" }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Een man vraagt of je helpt zoeken naar zijn kat. Wat doe je?": { a: "Ik zeg nee en ga naar iemand die ik vertrouw.", w: ["Ik loop mee naar het park.","Ik geef hem mijn adres."] },
      "Iemand zegt: “Je moeder heeft gevraagd of ik je ophaal.” Jij weet van niets. Wat doe je?": { a: "Ik ga terug naar de juf en vraag het na.", w: ["Ik stap in.","Ik loop een stukje mee om te kijken waar we naartoe gaan."] },
      "Iemand zegt: “Dit is ons geheim, verder tegen niemand zeggen.” Wat doe je?": { a: "Ik vertel het meteen thuis.", w: ["Ik houd mijn mond, want beloofd is beloofd.","Ik vertel het over een jaar."] },
      "Je wilt na school met een vriend mee. Wat doe je?": { a: "Ik vraag het eerst thuis.", w: ["Ik ga mee en vertel het vanavond.","Ik laat een ander kind zeggen waar ik ben."] },
      "De buurvrouw wil je een lift geven. Je ouders weten van niets. Wat doe je?": { a: "Ik bel of vraag het eerst thuis.", w: ["Ik stap in, want ik ken haar goed.","Ik stap in en bel als ik er ben."] }
    },
  },
  "G2-750": {
    "order|Zet de platen op volgorde.": {
      "Het regent en het water stijgt. #bibel-noa-3": { a: "3" },
      "Noach bouwt een grote boot. #bibel-noa-1": { a: "1" },
      "De dieren gaan aan boord. #bibel-noa-2": { a: "2" },
      "Het water zakt. Er staat een regenboog. #bibel-noa-4": { a: "4" }
    },
    "ask|Wat staat er in het verhaal? Kruis aan.": {
      "Hoe heet de boot in het verhaal?": { a: "de ark", w: ["de duif","de regenboog"] },
      "Welk dier laat Noach los?": { a: "een duif", w: ["een olifant","een kikker"] },
      "Wat brengt de duif mee?": { a: "een blaadje", w: ["een vis","een steen"] },
      "Hoelang regent het in het verhaal?": { a: "veertig dagen", w: ["één dag","honderd jaar"] },
      "Hoeveel dieren van elke soort gaan er aan boord?": { a: "twee", w: ["tien","één"] }
    },
  },
  "G2-625": {
    "pick|Wat zie je op de foto? Kruis er vier aan.": {
      "een auto #vehicles/car": "nee",
      "een tram #nl2-tramwagen": "ja",
      "een paard #nl2-paard": "ja",
      "een telefoon #nl1-oy1-smartphone": "nee",
      "een pet #nl2-pet": "ja",
      "een lantaarn #nl2-lantaarn": "ja",
      "een laptop #laptop": "nee",
      "een vliegtuig #vehicles/airplane": "nee"
    },
    "sort|Kun je het zien, of denk je het? Kruis aan.": {
      "De kinderen wachten op hun vader.": { a: "Ik denk het.", w: ["Ik zie het."] },
      "Er staan twee kinderen op de stoep.": { a: "Ik zie het.", w: ["Ik denk het."] },
      "Een paard trekt de tram.": { a: "Ik zie het.", w: ["Ik denk het."] },
      "Het paard is moe.": { a: "Ik denk het.", w: ["Ik zie het."] },
      "De lantaarn staat op de hoek.": { a: "Ik zie het.", w: ["Ik denk het."] },
      "De kinderen zijn broer en zus.": { a: "Ik denk het.", w: ["Ik zie het."] },
      "De mensen in de tram gaan naar de markt.": { a: "Ik denk het.", w: ["Ik zie het."] },
      "Een kind draagt een pet.": { a: "Ik zie het.", w: ["Ik denk het."] }
    },
  },
  "G2-678": {
    "ask|Lees de plattegrond. Kruis aan.": {
      "Hoe kijk je naar een plattegrond?": { a: "van boven", w: ["van voren","van opzij"] },
      "Wat lees je in de legenda?": { a: "wat de tekens betekenen", w: ["wie er in de klas zit","hoe laat het is"] },
      "Wat zie je in het vak direct links van de deur?": { a: "de kraan", w: ["de kast","de boekenhoek","het digibord","de tafel van de leerkracht"] },
      "Wat zie je in het vak direct rechts van de deur?": { a: "de kraan", w: ["de kast","de boekenhoek"] }
    },
  },
  "G2-753": {
    "sort|Hebben mensen dit gemaakt? Kruis aan.": {
      "een dijk #nl2-dijk": { a: "ja", w: ["nee"] },
      "een wolk #nl1-oy6-nuage": { a: "nee", w: ["ja"] },
      "de bliksem #weather/lightning": { a: "nee", w: ["ja"] },
      "een poldermolen #nl2-poldermolen": { a: "ja", w: ["nee"] },
      "een regenboog #weather/rainbow": { a: "nee", w: ["ja"] },
      "een weg #nl1-sy1-route": { a: "ja", w: ["nee"] },
      "een brug #nl1-om-brug": { a: "ja", w: ["nee"] },
      "een kei #nl1-oy1-caillou": { a: "nee", w: ["ja"] },
      "een golf in zee #beach/wave": { a: "nee", w: ["ja"] },
      "een sloot #nl1-sm-sloot": { a: "ja", w: ["nee"] }
    },
    "match|Waarvoor is het gemaakt? Trek een lijn.": {
      "een dijk #nl2-dijk": { a: "het water tegenhouden" },
      "een poldermolen #nl2-poldermolen": { a: "water omhoog scheppen" },
      "een sloot #nl1-sm-sloot": { a: "water uit het land laten weglopen" },
      "een brug #nl1-om-brug": { a: "droog naar de overkant gaan" },
      "een geluidswal #nl2-geluidswal": { a: "het lawaai van de weg tegenhouden" }
    },
  },
  "G2-621": {
    "sort|Wordt het in Nederland gemaakt of geteeld, of groeit het alleen ver weg? Kruis aan.": {
      "een mango #fruits/mango": { a: "ver weg", w: ["Nederland"] },
      "cacao #kakaopulver": { a: "ver weg", w: ["Nederland"] },
      "een peer #fruits/pear": { a: "Nederland", w: ["ver weg"] },
      "een ananas #fruits/pineapple": { a: "ver weg", w: ["Nederland"] },
      "een aardappel #vegetables/potato": { a: "Nederland", w: ["ver weg"] },
      "een wortel #vegetables/carrot": { a: "Nederland", w: ["ver weg"] },
      "een kokosnoot #fruits/coconut": { a: "ver weg", w: ["Nederland"] },
      "kaas #nl1-om-kaas": { a: "Nederland", w: ["ver weg"] },
      "een banaan #fruits/banana": { a: "ver weg", w: ["Nederland"] }
    },
    "match|Uit welk land komt dit? Trek een lijn.": {
      "de Goudse kaas #nl1-om-kaas": { a: "Nederland" },
      "de banaan #fruits/banana": { a: "Ecuador" },
      "de sinaasappel #fruits/orange": { a: "Spanje" },
      "de basmatirijst #At the Supermarket/rice": { a: "India" },
      "de cacao #kakaopulver": { a: "Ivoorkust" }
    },
    "order|De reis van de banaan. Zet op volgorde.": {
      "De bananen worden geplukt. #nl2-bplant": { a: "1" },
      "Een vrachtwagen brengt ze naar de winkel. #nl2-bwagen": { a: "3" },
      "Een schip brengt ze naar de haven. #nl2-bschip": { a: "2" },
      "Je koopt ze in de winkel. #nl1-om-supermarkt": { a: "4" }
    },
    "ask|Denk na. Kruis aan.": {
      "Waarom groeien er buiten in Nederland geen bananen?": { a: "Het is hier te koud.", w: ["Er is hier te weinig regen.","Niemand lust ze hier."] },
      "Hoe weet je uit welk land je appel komt?": { a: "Ik lees het etiket of de sticker.", w: ["Ik kijk naar de kleur.","Ik schud ermee."] },
      "Waarom worden bananen groen geplukt?": { a: "Dan zijn ze na de lange reis precies rijp.", w: ["Dan zijn ze in de winkel nog lekker hard en bitter.","Dan past er meer in het schip."] }
    },
  },
  "G2-676": {
    "ask|Denk na. Kruis aan.": {
      "Je hebt net te weinig geld voor de bal. Wat kun je doen?": { a: "wachten en sparen", w: ["hem stiekem meenemen","de prijs doorstrepen"] },
      "Wat koop je het eerst?": { a: "iets wat je echt nodig hebt", w: ["het eerste wat je ziet","wat het duurst is"] },
      "Je hebt geld over. Wat is slim?": { a: "een deel bewaren", w: ["alles meteen uitgeven","het op straat leggen"] }
    },
    "tick|Heb je genoeg? Zet een kruisje bij ja of nee.": {
      "een stripboek € 3 #classroom/book": { a: "ja", w: ["nee"] },
      "een bal € 7 #toys/ball": { a: "nee", w: ["ja"] },
      "een stripboek € 4 #classroom/book": { a: "ja", w: ["nee"] },
      "een bal € 8 #toys/ball": { a: "nee", w: ["ja"] },
      "een bal € 6 #toys/ball": { a: "nee", w: ["ja"] },
      "een stripboek € 5 #classroom/book": { a: "ja", w: ["nee"] },
      "een bal € 9 #toys/ball": { a: "nee", w: ["ja"] },
      "een stripboek € 6 #classroom/book": { a: "ja", w: ["nee"] },
      "een bal € 10 #toys/ball": { a: "nee", w: ["ja"] },
      "krijtjes € 9 #nl1-op-kritor": { a: "nee", w: ["ja"] }
    },
    "letters|Reken uit. Schrijf het getal op.": {
      "Een bal kost 7 euro. Hoeveel euro kom je tekort?": { a: "2" },
      "Krijtjes kosten 6 euro. Hoeveel euro kom je tekort?": { a: "1" },
      "Een bal kost 8 euro. Hoeveel euro kom je tekort?": { a: "2" },
      "Krijtjes kosten 5 euro. Hoeveel euro houd je over?": { a: "1" },
      "Een stripboek kost 4 euro. Hoeveel euro houd je over?": { a: "2" },
      "Krijtjes kosten 5 euro. Hoeveel euro kom je tekort?": { a: "1" },
      "Een bal kost 6 euro. Hoeveel euro kom je tekort?": { a: "2" },
      "Krijtjes kosten 6 euro. Hoeveel euro houd je over?": { a: "1" },
      "Een stripboek kost 5 euro. Hoeveel euro houd je over?": { a: "2" },
      "Een bal kost 9 euro. Hoeveel euro kom je tekort?": { a: "2" },
      "Krijtjes kosten 9 euro. Hoeveel euro kom je tekort?": { a: "1" },
      "Een bal kost 10 euro. Hoeveel euro kom je tekort?": { a: "2" },
      "Een stripboek kost 6 euro. Hoeveel euro houd je over?": { a: "2" }
    },
  },
  "G2-686": {
    "sort|Bel je 112? Kruis aan.": {
      "Iemand is door het ijs gezakt.": { a: "ja", w: ["nee"] },
      "Mijn fiets heeft een lekke band.": { a: "nee", w: ["ja"] },
      "Oma ligt op de grond en wordt niet wakker.": { a: "ja", w: ["nee"] },
      "Er komt vuur uit een raam.": { a: "ja", w: ["nee"] },
      "De tv doet het niet.": { a: "nee", w: ["ja"] },
      "Ik heb een schaafwond op mijn knie.": { a: "nee", w: ["ja"] },
      "Er is een ongeluk met gewonden.": { a: "ja", w: ["nee"] },
      "Mijn broer pakt mijn boek af.": { a: "nee", w: ["ja"] }
    },
    "match|Wie komt er helpen? Trek een lijn.": {
      "de ambulance #ziekenauto-nl": { a: "Iemand is erg gewond." },
      "de brandweer #nl2-brandweer": { a: "Er komen vlammen uit een dak." },
      "de politie #nl2-politieauto": { a: "Er wordt nu ingebroken." }
    },
    "steps|Je belt 112. Zet op volgorde.": {
      "Ik toets 112.": { a: "2" },
      "Daarna vertel ik wat er is gebeurd.": { a: "4" },
      "Ik zeg eerst wie er moet komen en waar ik ben.": { a: "3" },
      "Ik ga naar een veilige plek.": { a: "1" },
      "Ik hang pas op als het mag.": { a: "5" }
    },
  },
  "G2-757": {
    "match|Wat is de oplossing? Trek een lijn.": {
      "Iedereen krijgt trek.": { a: "De een bakt, de ander schenkt limonade in." },
      "Niemand weet wanneer het feest is.": { a: "Een groepje brengt uitnodigingen rond." },
      "Na afloop ligt er afval.": { a: "De ploeg met prikkers ruimt op." },
      "Er rijden auto’s door de straat.": { a: "Twee mensen zetten hekken neer." },
      "Het is zo stil op het plein.": { a: "De buurvrouw speelt accordeon." }
    },
    "tf|Is het waar? Kruis aan.": {
      "Iemand die opruimt is net zo belangrijk als iemand die muziek maakt.": { a: "waar", w: ["niet waar"] },
      "De slimste van de groep doet het best alles zelf.": { a: "niet waar", w: ["waar"] },
      "Een afspraak telt pas als hij op papier staat.": { a: "niet waar", w: ["waar"] },
      "Iedereen in de klas kan wel iets doen.": { a: "waar", w: ["niet waar"] },
      "Je kunt een taak met z’n tweeën doen.": { a: "waar", w: ["niet waar"] },
      "Kinderen zijn te jong om te helpen.": { a: "niet waar", w: ["waar"] }
    },
    "steps|Het buurtfeest. Zet op volgorde.": {
      "Kies samen een dag.": { a: "1" },
      "Zet de tafels klaar.": { a: "4" },
      "Vier het feest.": { a: "5" },
      "Vraag de gemeente of de straat dicht mag.": { a: "2" },
      "Ruim samen op.": { a: "6" },
      "Het mag! Breng de uitnodigingen rond.": { a: "3" }
    },
  },
  "G2-116": {
    "tf|Is het waar? Kruis aan.": {
      "Zonder dijken stond een groot deel van Nederland onder water.": { a: "waar", w: ["niet waar"] },
      "Een dijk is van binnen hol.": { a: "niet waar", w: ["waar"] },
      "Limburg ligt lager dan de zee.": { a: "niet waar", w: ["waar"] },
      "Een dijk houdt water tegen.": { a: "waar", w: ["niet waar"] },
      "In de zomer worden de dijken weggehaald.": { a: "niet waar", w: ["waar"] },
      "Mensen van het waterschap controleren de dijken.": { a: "waar", w: ["niet waar"] },
      "De wortels van gras houden de klei vast.": { a: "waar", w: ["niet waar"] },
      "Een dijk is een brug over de rivier.": { a: "niet waar", w: ["waar"] }
    },
    "steps|Zo test je een dijkje. Zet op volgorde.": {
      "Druk de dijk goed aan.": { a: "2" },
      "Wacht vijf minuten.": { a: "4" },
      "Bouw een dijk dwars door de bak.": { a: "1" },
      "Giet aan één kant langzaam water.": { a: "3" },
      "Voel of het zand aan de andere kant droog is.": { a: "5" }
    },
    "ask|Waarom is dat zo? Kruis aan.": {
      "Waarom ligt er klei op het zand?": { a: "Klei laat bijna geen water door.", w: ["Klei is lichter dan water.","Klei heeft een mooiere kleur dan zand."] },
      "Wat doet het gras op de dijk?": { a: "De wortels houden de grond vast.", w: ["Het gras houdt de wind tegen.","Het gras maakt de dijk lichter."] },
      "Er komt een scheur in de dijk. Wie moet dat snel weten?": { a: "het waterschap", w: ["de tandarts","de postbode"] },
      "Een schaap loopt op de dijk. Waarom is dat handig?": { a: "Het houdt het gras kort en trapt de grond vast.", w: ["Het maakt de dijk warmer.","Het graaft gaten."] },
      "Waarom gooit de vloed een dijk van zand en klei niet zomaar om?": { a: "De dijk is breed en zwaar.", w: ["De dijk is hoog en dun.","De dijk drijft op het water."] }
    },
  },
  "G2-120": {
    "match|Hoe heet dit landschap? Trek een lijn.": {
      "#nl2-heide": { a: "heide" },
      "#nl1-sm-l-polder": { a: "polder" },
      "#nl1-sm-l-duin": { a: "duinen" },
      "#nl1-sm-l-heuvel": { a: "heuvelland" },
      "#nl2-bos": { a: "bos" },
      "#nl2-rivierland": { a: "rivierenland" }
    },
    "tf|Is het waar? Kruis aan.": {
      "In Zuid-Limburg zijn heuvels.": { a: "waar", w: ["niet waar"] },
      "Duinen zijn door mensen gebouwd.": { a: "niet waar", w: ["waar"] },
      "In een polder is het land hoog en droog.": { a: "niet waar", w: ["waar"] },
      "Heide bloeit paars aan het eind van de zomer.": { a: "waar", w: ["niet waar"] },
      "De heide is een ander woord voor bos.": { a: "niet waar", w: ["waar"] },
      "In een polder liggen veel sloten.": { a: "waar", w: ["niet waar"] },
      "De hoogste heuvels liggen in Zeeland.": { a: "niet waar", w: ["waar"] },
      "Langs de hele Noordzeekust liggen duinen of dijken.": { a: "waar", w: ["niet waar"] }
    },
    "match|Welke zin past bij het landschap? Trek een lijn.": {
      "#nl2-rivierland": { a: "rivierenland" },
      "#nl1-sm-l-duin": { a: "duinen" },
      "#nl2-heide": { a: "heide" },
      "#nl1-sm-l-heuvel": { a: "heuvelland" },
      "#nl2-bos": { a: "bos" },
      "#nl1-sm-l-polder": { a: "polder" }
    },
    "fill|Schrijf de naam van het landschap op.": {
      "#nl1-sm-l-duin": { a: "duinen" },
      "#nl2-bos": { a: "bos" },
      "#nl2-rivierland": { a: "rivierenland" },
      "#nl2-heide": { a: "heide" },
      "#nl1-sm-l-heuvel": { a: "heuvelland" },
      "#nl1-sm-l-polder": { a: "polder" }
    },
  },
  "G2-743": {
    "sort|Is het een insect? Tel en kruis aan.": {
      "de duizendpoot #nl1-oy5-lithobie": { a: "ander dier", w: ["insect"] },
      "de vlinder #fjaril-ovan": { a: "insect", w: ["ander dier"] },
      "de sprinkhaan #nl1-oy5-criquet": { a: "insect", w: ["ander dier"] },
      "de regenworm #forest creatures/earthworm": { a: "ander dier", w: ["insect"] },
      "de spin #spindel-ovan": { a: "ander dier", w: ["insect"] },
      "de mier #myra-ovan": { a: "insect", w: ["ander dier"] },
      "het lieveheersbeestje #nyckelpiga-ovan": { a: "insect", w: ["ander dier"] },
      "de slak #forest creatures/snail": { a: "ander dier", w: ["insect"] },
      "de libel #trollslanda-ovan": { a: "insect", w: ["ander dier"] },
      "de kever #nl1-oy5-scarabee6": { a: "insect", w: ["ander dier"] },
      "de pissebed #nl1-oy1-cloporteA": { a: "ander dier", w: ["insect"] },
      "de honingbij #honungsbi": { a: "insect", w: ["ander dier"] }
    },
    "cell|Hoeveel poten? Schrijf het getal op.": {
      "de mier – poten #myra-ovan": { a: "6" },
      "de pissebed – poten #nl1-oy1-cloporteA": { a: "14" },
      "de bij – poten #honungsbi": { a: "6" },
      "de spin – poten #spindel-ovan": { a: "8" },
      "de sprinkhaan – poten #nl1-oy5-criquet": { a: "6" },
      "de kever – poten #nl1-oy5-scarabee6": { a: "6" },
      "het lieveheersbeestje – poten #nyckelpiga-ovan": { a: "6" }
    },
    "tf|Is het waar? Kruis aan.": {
      "Elke bij is een insect.": { a: "waar", w: ["niet waar"] },
      "Een duizendpoot heeft duizend poten.": { a: "niet waar", w: ["waar"] },
      "Een wesp is een insect.": { a: "waar", w: ["niet waar"] },
      "Een slak heeft zes poten.": { a: "niet waar", w: ["waar"] },
      "Elk insect heeft zes poten.": { a: "waar", w: ["niet waar"] },
      "Een vlinder heeft een kop, een borststuk en een achterlijf.": { a: "waar", w: ["niet waar"] },
      "Een spin is een insect.": { a: "niet waar", w: ["waar"] },
      "Een pissebed is een insect.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Welk dier is het? Kruis aan.": {
      "Ik heb veertien poten en rol me soms op.": { a: "de pissebed", w: ["de spin","de bij"] },
      "Ik heb acht poten en maak een web.": { a: "de spin", w: ["de mier","de kever"] },
      "Ik kruip op één voet en draag mijn huisje mee.": { a: "de slak", w: ["de pissebed","de mier"] },
      "Ik heb zes poten en draag een rood schild met stippen.": { a: "het lieveheersbeestje", w: ["de regenworm","de spin"] },
      "Ik woon met heel veel zussen in een nest onder de grond.": { a: "de mier", w: ["de regenworm","de slak"] }
    },
  },
  "G2-600": {
    "sort|Hoe reist het zaad? Kruis aan.": {
      "de kokosnoot #fruits/coconut": { a: "water", w: ["wind","dier"] },
      "de klit #nl2-klit": { a: "dier", w: ["wind","water"] },
      "de hazelnoot #nl1-oy5-noisette": { a: "dier", w: ["wind","water"] },
      "de paardenbloem #pusteblume": { a: "wind", w: ["water","dier"] },
      "de esdoorn #ahornfrucht": { a: "wind", w: ["water","dier"] },
      "de linde #lindenfrucht": { a: "wind", w: ["water","dier"] },
      "de eikel #nl1-oy1-gland": { a: "dier", w: ["wind","water"] },
      "de lisdodde #nl1-op-kaveldun": { a: "wind", w: ["water","dier"] },
      "de gele lis #nl2-gelelis": { a: "water", w: ["wind","dier"] },
      "de lijsterbes #ronnbar": { a: "dier", w: ["wind","water"] }
    },
    "match|Hoe reist het zaad? Trek een lijn.": {
      "de gele lis #nl2-gelelis": { a: "drijft over de sloot" },
      "de klit #nl2-klit": { a: "haakt vast in een vacht" },
      "de esdoorn #ahornfrucht": { a: "draait als een propeller" },
      "de eikel #nl1-oy1-gland": { a: "wordt verstopt door een gaai" },
      "de paardenbloem #pusteblume": { a: "zweeft aan een parachute" },
      "de lijsterbes #ronnbar": { a: "zit in de poep van een vogel" }
    },
    "tf|Is het waar? Kruis aan.": {
      "Zaden groeien het best vlak naast de moederplant.": { a: "niet waar", w: ["waar"] },
      "Een merel neemt zaden mee in zijn buik.": { a: "waar", w: ["niet waar"] },
      "Elk zaad heeft een eigen plek nodig.": { a: "waar", w: ["niet waar"] },
      "Een klit heeft kleine haakjes.": { a: "waar", w: ["niet waar"] },
      "Een eikel vliegt met vleugels.": { a: "niet waar", w: ["waar"] },
      "Een zaadje van de paardenbloem heeft haakjes.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Denk na. Kruis aan.": {
      "Waarom is een lijsterbes felrood?": { a: "Dan ziet een vogel hem goed.", w: ["Dan blijft hij goed drijven op het water.","Dan waait hij verder weg."] },
      "Waarom is pluis zo licht?": { a: "Dan neemt de wind het makkelijk mee.", w: ["Dan zinkt het snel naar de bodem.","Dan vindt een muis het lekker."] },
      "Waarom is het goed dat een zaad reist?": { a: "Verderop is meer licht en ruimte.", w: ["Onder de moederplant is het te droog en te licht.","Een zaad kiest zelf een mooie plek uit."] },
      "Waarom heeft een klit haakjes?": { a: "Dan lift hij mee met een dier.", w: ["Dan kan hij zwemmen.","Dan blijft hij voor altijd aan de plant."] }
    },
  },
  "G2-683": {
    "match|Wat doe je bij dit weer? Trek een lijn.": {
      "onweer #weather/thunderstorm": { a: "schuilen tot je geen donder meer hoort" },
      "gladheid #glaette": { a: "langzaam lopen" },
      "hitte #weather/hot": { a: "water drinken in de schaduw" },
      "storm #stormen": { a: "de parasol dichtdoen en opruimen" }
    },
    "tf|Is dit verstandig? Kruis aan.": {
      "Bij hitte speel je in de schaduw.": { a: "ja", w: ["nee"] },
      "Bij onweer schuil je onder een hoge boom.": { a: "nee", w: ["ja"] },
      "Bij storm speel je onder oude bomen in het bos.": { a: "nee", w: ["ja"] },
      "Bij hitte drink je vaak water.": { a: "ja", w: ["nee"] },
      "Bij gladheid fiets je zo hard je kunt.": { a: "nee", w: ["ja"] },
      "Bij onweer schuil je in een gebouw.": { a: "ja", w: ["nee"] },
      "Vóór de storm haal je losse spullen uit de tuin naar binnen.": { a: "ja", w: ["nee"] },
      "Bij onweer schuil je onder een boom.": { a: "nee", w: ["ja"] },
      "Bij gladheid loop je rustig.": { a: "ja", w: ["nee"] },
      "Bij hitte trek je een dikke trui aan.": { a: "nee", w: ["ja"] }
    },
    "match|Wat betekent de kleurcode? Trek een lijn.": {
      "code oranje #nl2-codeoranje": { a: "Grote kans op gevaarlijk weer." },
      "code geel #nl2-codegeel": { a: "Kans op gevaarlijk weer: let extra op." },
      "code rood #nl2-coderood": { a: "Weeralarm: extreem weer." }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Je zwemt en je hoort het donderen. Wat doe je? #weather/thunderstorm": { a: "Ik ga uit het water.", w: ["Ik zwem naar het midden van het meer.","Ik ga onder een boom staan."] },
      "Het heeft geijzeld. Hoe ga je naar school? #glaette": { a: "Ik loop en neem kleine stapjes.", w: ["Ik fiets hard, dan ben ik er sneller.","Ik glijd over de weg."] },
      "Het is 34 graden. Wanneer speel je het best buiten? #weather/hot": { a: "vroeg in de ochtend", w: ["midden op de dag","na school, om drie uur"] },
      "Het stormt. Waar blijf je weg? #stormen": { a: "bij hoge bomen", w: ["in de woonkamer","op school"] },
      "Je bent buiten en je ziet een bliksemflits. Wat doe je? #weather/thunderstorm": { a: "Ik ga een huis of gebouw in.", w: ["Ik ga onder de hoogste boom staan.","Ik steek mijn paraplu omhoog."] }
    },
  },
  "G3-585": {
    "sort|Wat denk je? Test het daarna met een echte magneet.": {
      "de stalen moer #nl1-oy6-ecrou": { a: "trekt aan", w: ["doet niets"] },
      "de ijzeren sleutel #nl1-oy6-clefer": { a: "trekt aan", w: ["doet niets"] },
      "de plastic liniaal #plastiklineal": { a: "doet niets", w: ["trekt aan"] },
      "de stalen paperclip #bueroklammer": { a: "trekt aan", w: ["doet niets"] },
      "de aluminiumfolie #alufolie": { a: "doet niets", w: ["trekt aan"] },
      "het waskrijtje #nl1-op-krita": { a: "doet niets", w: ["trekt aan"] },
      "het koperdraad #nl2-koperdraad": { a: "doet niets", w: ["trekt aan"] },
      "de stalen kogel #nl1-oy6-billeacier": { a: "trekt aan", w: ["doet niets"] },
      "het gum #classroom/eraser": { a: "doet niets", w: ["trekt aan"] },
      "het glas #nl1-oy1-verre": { a: "doet niets", w: ["trekt aan"] },
      "de ijzeren spijker #tools/nail": { a: "trekt aan", w: ["doet niets"] },
      "het houten blok #nl1-oy6-cubebois": { a: "doet niets", w: ["trekt aan"] }
    },
    "cell|Voorspel: ja of nee? Test daarna.": {
      "de aluminiumfolie – test #alufolie": { a: "nee" },
      "de stalen kogel – test #nl1-oy6-billeacier": { a: "ja" },
      "de stalen moer – test #nl1-oy6-ecrou": { a: "ja" },
      "het houten blok – test #nl1-oy6-cubebois": { a: "nee" },
      "de ijzeren spijker – test #tools/nail": { a: "ja" },
      "de ijzeren sleutel – test #nl1-oy6-clefer": { a: "ja" },
      "het waskrijtje – test #nl1-op-krita": { a: "nee" },
      "de plastic liniaal – test #plastiklineal": { a: "nee" },
      "de stalen paperclip – test #bueroklammer": { a: "ja" },
      "het gum – test #classroom/eraser": { a: "nee" },
      "het glas – test #nl1-oy1-verre": { a: "nee" }
    },
    "gap|Maak de regel af.": {
      "1| Een … trekt dingen van ijzer aan. Ook … trekt hij aan. Maar … blijft liggen.": { a: "magneet" },
      "2| Een … trekt dingen van ijzer aan. Ook … trekt hij aan. Maar … blijft liggen.": { a: "staal" },
      "3| Een … trekt dingen van ijzer aan. Ook … trekt hij aan. Maar … blijft liggen.": { a: "hout" },
      "1| Een spijker is van …. Daarom trekt de … hem aan. Een … blijft liggen.": { a: "ijzer" },
      "2| Een spijker is van …. Daarom trekt de … hem aan. Een … blijft liggen.": { a: "magneet" },
      "3| Een spijker is van …. Daarom trekt de … hem aan. Een … blijft liggen.": { a: "gum" },
      "1| Niet elk … blijft hangen. Een spijker van … blijft hangen, een draad van … valt.": { a: "metaal" },
      "2| Niet elk … blijft hangen. Een spijker van … blijft hangen, een draad van … valt.": { a: "ijzer" },
      "3| Niet elk … blijft hangen. Een spijker van … blijft hangen, een draad van … valt.": { a: "koper" },
      "1| Een paperclip is van …. Die blijft hangen. Folie van … blijft ….": { a: "staal" },
      "2| Een paperclip is van …. Die blijft hangen. Folie van … blijft ….": { a: "aluminium" },
      "3| Een paperclip is van …. Die blijft hangen. Folie van … blijft ….": { a: "liggen" },
      "1| De … pakt de spijker, want die is van …. Het … pakt hij niet.": { a: "magneet" },
      "2| De … pakt de spijker, want die is van …. Het … pakt hij niet.": { a: "ijzer" },
      "3| De … pakt de spijker, want die is van …. Het … pakt hij niet.": { a: "glas" }
    },
    "ask|Denk na. Kruis aan.": {
      "Er liggen paperclips in een bak zand. Hoe krijg je ze er snel uit?": { a: "met een magneet", w: ["met een krijtje","met een spiegel"] },
      "De magneet pakt een paperclip door papier heen. Wat leer je daarvan?": { a: "De kracht gaat door papier heen.", w: ["Papier is van ijzer.","De paperclip is van papier."] },
      "Waarom plakt een magneet aan een koelkast?": { a: "In de deur zit staal.", w: ["De deur is koud.","De deur is wit."] },
      "Waarom blijft een spijker aan de magneet hangen?": { a: "Hij is van ijzer.", w: ["Hij is puntig.","Hij is klein."] },
      "Koperdraad is van metaal. Wat doet de magneet?": { a: "Hij trekt het koper niet aan.", w: ["Hij smelt het koper.","Hij trekt het koper sterk aan."] }
    },
  },
  "G2-612": {
    "sort|Zon of kou? Kruis aan.": {
      "een dikke jas #winter/coat": { a: "kou", w: ["zon"] },
      "wanten #winter/mittens": { a: "kou", w: ["zon"] },
      "een pet #keps": { a: "zon", w: ["kou"] },
      "zonnebrand #beach/sunscreen": { a: "zon", w: ["kou"] },
      "een muts #accessories/beanie": { a: "kou", w: ["zon"] },
      "een parasol #nl2-parasol": { a: "zon", w: ["kou"] },
      "warme laarzen #winter/boots": { a: "kou", w: ["zon"] },
      "een luchtig T-shirt #nl1-ox3-tshirt": { a: "zon", w: ["kou"] },
      "een sjaal #accessories/scarf": { a: "kou", w: ["zon"] },
      "een zonnebril #accessories/sunglasses": { a: "zon", w: ["kou"] }
    },
    "tf|Is het verstandig? Kruis aan.": {
      "In de sneeuw lopen op blote voeten.": { a: "nee", w: ["ja"] },
      "Bij hitte veel water drinken.": { a: "ja", w: ["nee"] },
      "Een muts opzetten als het vriest.": { a: "ja", w: ["nee"] },
      "Tussen twaalf en drie in de felle zon slapen.": { a: "nee", w: ["ja"] },
      "Met een natte trui op de fiets in de vrieskou.": { a: "nee", w: ["ja"] },
      "Opnieuw smeren na het zwemmen.": { a: "ja", w: ["nee"] }
    },
    "ask|Wat kies je? Kruis aan.": {
      "Je speelt de hele middag op het strand. Wat doe je eerst? #beach/sunscreen": { a: "Ik smeer me in.", w: ["Ik ga in de zon slapen.","Ik doe een wollen trui aan."] },
      "Het vriest en je gaat op de fiets. Wat mag je niet vergeten? #vehicles/bicycle": { a: "mijn handschoenen", w: ["mijn zonnebril","mijn zwembroek"] },
      "Het is 32 graden en je voetbalt. Wat doe je tussendoor? #weather/hot": { a: "water drinken in de schaduw", w: ["harder rennen in de zon","een muts opzetten"] },
      "Je voeten zijn nat van de sneeuw. Wat doe je? #winter/boots": { a: "Ik trek droge sokken aan.", w: ["Ik loop door tot ze droog zijn.","Ik trek mijn laarzen uit in de sneeuw."] }
    },
    "match|Welke raad past erbij? Trek een lijn.": {
      "Mijn neus wordt rood van de zon.": { a: "Smeer je in." },
      "Mijn vingers zijn ijskoud.": { a: "Doe wanten aan en beweeg." },
      "De wind blaast in mijn nek.": { a: "Doe een sjaal om." },
      "Ik ben duizelig van de hitte.": { a: "Ga in de schaduw zitten, drink water en roep een volwassene." },
      "De zon schijnt fel in mijn ogen.": { a: "Zet een zonnebril op." }
    },
  },
  "G2-745": {
    "steps|Hoe maak je het filter? Zet de stappen op volgorde.": {
      "Zet de bovenkant omgekeerd in de onderkant.": { a: "1" },
      "Giet het vieze water er langzaam in.": { a: "5" },
      "Leg het koffiefilter erin.": { a: "2" },
      "Doe er schoon zand op.": { a: "3" },
      "Leg het grind bovenop.": { a: "4" }
    },
    "tf|Is het waar? Kruis aan.": {
      "Je giet eerst het water en maakt dan het filter.": { a: "niet waar", w: ["waar"] },
      "Na het filteren is het water helderder.": { a: "waar", w: ["niet waar"] },
      "Grind houdt blaadjes tegen.": { a: "waar", w: ["niet waar"] },
      "Een filter haalt ook de bacteriën uit het water.": { a: "niet waar", w: ["waar"] }
    },
    "match|Wat houdt de laag tegen? Trek een lijn.": {
      "het zand #nl2-l-zand": { a: "de meeste modder" },
      "het koffiefilter #nl2-l-filter": { a: "de fijnste korreltjes" },
      "het grind #nl2-l-grind": { a: "blaadjes en takjes" }
    },
    "ask|Denk na. Kruis aan.": {
      "Het water is helder na het filteren. Mag je het drinken?": { a: "nee, er kunnen bacteriën in zitten", w: ["ja, want het is helder","ja, als je het eerst roert"] },
      "Het water loopt veel te snel door. Wat verbeter je?": { a: "een dikkere laag zand", w: ["een grotere fles met een gat","meer vies water"] },
      "Waarom ligt het grind bovenop?": { a: "Dan blijven grote stukken meteen liggen.", w: ["Dan ziet het er mooier uit.","Dan kan het water niet weg."] },
      "Wie maakt ons kraanwater schoon?": { a: "het drinkwaterbedrijf", w: ["de brandweer","de bakker"] }
    },
    "gap|Vul in.": {
      "1| Een filter houdt … tegen. Het … loopt er langzaam uit.": { a: "vuil" },
      "2| Een filter houdt … tegen. Het … loopt er langzaam uit.": { a: "water" },
      "1| Eerst gaat het … in de fles. Als laatste komt het ….": { a: "koffiefilter" },
      "2| Eerst gaat het … in de fles. Als laatste komt het ….": { a: "grind" },
      "1| Bacteriën zijn heel …. Ze gaan door het … heen.": { a: "klein" },
      "2| Bacteriën zijn heel …. Ze gaan door het … heen.": { a: "filter" },
      "1| Giet het water er … in. Dan blijft er meer … achter.": { a: "langzaam" },
      "2| Giet het water er … in. Dan blijft er meer … achter.": { a: "modder" },
      "1| Na de proef was je je … met water en ….": { a: "handen" },
      "2| Na de proef was je je … met water en ….": { a: "zeep" }
    },
  },
  "G2-608": {
    "tf|Kun je het precies tellen of meten? Kruis aan.": {
      "Ik word de sterkste van de wereld.": { a: "nee", w: ["ja"] },
      "Ik fiets deze week drie keer naar school.": { a: "ja", w: ["nee"] },
      "Ik poets twee keer per dag mijn tanden.": { a: "ja", w: ["nee"] },
      "Ik ga heel erg gezond doen.": { a: "nee", w: ["ja"] },
      "Ik drink elke dag twee bekers water op school.": { a: "ja", w: ["nee"] },
      "Ik wil vrolijker zijn.": { a: "nee", w: ["ja"] },
      "Ik word een beetje sportiever.": { a: "nee", w: ["ja"] },
      "Ik speel elke dag een half uur buiten.": { a: "ja", w: ["nee"] },
      "Ik lig om acht uur in bed.": { a: "ja", w: ["nee"] },
      "Ik ga beter mijn best doen.": { a: "nee", w: ["ja"] }
    },
    "tf|Is het doel klein en duidelijk? Kruis aan.": {
      "Ik lig om acht uur in bed.": { a: "ja", w: ["nee"] },
      "Ik wil vrolijker zijn.": { a: "nee", w: ["ja"] },
      "Ik fiets deze week drie keer naar school.": { a: "ja", w: ["nee"] },
      "Ik poets twee keer per dag mijn tanden.": { a: "ja", w: ["nee"] },
      "Ik drink elke dag twee bekers water op school.": { a: "ja", w: ["nee"] },
      "Ik ga heel erg gezond doen.": { a: "nee", w: ["ja"] },
      "Ik word een beetje sportiever.": { a: "nee", w: ["ja"] },
      "Ik speel elke dag een half uur buiten.": { a: "ja", w: ["nee"] },
      "Ik word de sterkste van de wereld.": { a: "nee", w: ["ja"] },
      "Ik ga beter mijn best doen.": { a: "nee", w: ["ja"] }
    },
    "match|Wie of wat helpt? Trek een lijn.": {
      "Ik wil op tijd naar bed.": { a: "Ik vraag of iemand mij om acht uur roept." },
      "Ik wil vaker buiten spelen.": { a: "Ik spreek af met een vriend." },
      "Ik wil elke dag fruit mee naar school.": { a: "Ik vraag of we samen appels en peren kopen." },
      "Ik wil leren zwemmen.": { a: "Ik vraag of ik op les mag." }
    },
  },
  "G2-803": {
    "sort|In welk vak hoort het? Kruis aan.": {
      "rijst #At the Supermarket/rice": { a: "brood, graan, aardappel", w: ["groente en fruit","vis, ei, bonen, zuivel"] },
      "een tomaat #vegetables/tomato": { a: "groente en fruit", w: ["brood, graan, aardappel","vis, ei, bonen, zuivel"] },
      "sla #vegetables/lettuce": { a: "groente en fruit", w: ["brood, graan, aardappel","vis, ei, bonen, zuivel"] },
      "pasta #At the Supermarket/pasta": { a: "brood, graan, aardappel", w: ["groente en fruit","vis, ei, bonen, zuivel"] },
      "linzen #linsen": { a: "vis, ei, bonen, zuivel", w: ["groente en fruit","brood, graan, aardappel"] },
      "melk #At the Supermarket/milk": { a: "vis, ei, bonen, zuivel", w: ["groente en fruit","brood, graan, aardappel"] },
      "kaas #nl1-om-kaas": { a: "vis, ei, bonen, zuivel", w: ["groente en fruit","brood, graan, aardappel"] },
      "yoghurt #breakfast/yoghurt": { a: "vis, ei, bonen, zuivel", w: ["groente en fruit","brood, graan, aardappel"] },
      "een wortel #vegetables/carrot": { a: "groente en fruit", w: ["brood, graan, aardappel","vis, ei, bonen, zuivel"] },
      "een appel #fruits/apple": { a: "groente en fruit", w: ["brood, graan, aardappel","vis, ei, bonen, zuivel"] },
      "havermout #breakfast/oatmeal": { a: "brood, graan, aardappel", w: ["groente en fruit","vis, ei, bonen, zuivel"] },
      "broccoli #vegetables/broccoli": { a: "groente en fruit", w: ["brood, graan, aardappel","vis, ei, bonen, zuivel"] }
    },
    "match|Wat haalt je lijf er vooral uit? Trek een lijn.": {
      "water #nl1-oy6-verreeau": { a: "vocht, want je zweet en plast" },
      "groente #vegetables/carrot": { a: "vitamines, om gezond te blijven" },
      "brood #At the Supermarket/bread": { a: "energie om te rennen en te denken" },
      "melk #At the Supermarket/milk": { a: "bouwstof voor je botten" }
    },
    "tf|Is het waar? Kruis aan.": {
      "In fruit zitten vitamines.": { a: "waar", w: ["niet waar"] },
      "Vitamines zijn een soort snoep.": { a: "niet waar", w: ["waar"] },
      "Bonen zijn goed voor je spieren.": { a: "waar", w: ["niet waar"] },
      "Als je stilzit, kan je lijf zonder eten.": { a: "niet waar", w: ["waar"] },
      "Je lijf heeft elke dag drinken nodig.": { a: "waar", w: ["niet waar"] },
      "Van pasta krijg je energie.": { a: "waar", w: ["niet waar"] },
      "Water geeft je grote spieren.": { a: "niet waar", w: ["waar"] },
      "Een banaan geeft je lijf genoeg voor de dag.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Denk na. Kruis aan.": {
      "Je gaat straks een uur zwemmen. Wat geeft je energie?": { a: "een boterham", w: ["een glas water","een schoon badpak"] },
      "Het is warm en je zweet. Wat heb je het eerst nodig?": { a: "water", w: ["een droge cracker","een kommetje rijst"] },
      "Waarom eet je verschillende dingen?": { a: "Elk product geeft je lijf iets anders.", w: ["Dan duurt de lunch langer.","Dan is je trommel voller en zwaarder."] }
    },
  },
  "G2-584": {
    "sort|Hard of zacht? Kruis aan.": {
      "het watje #nl2-watje": { a: "zacht", w: ["hard"] },
      "het houten blok #nl1-oy6-cubebois": { a: "hard", w: ["zacht"] },
      "de spijker #nl1-ox3-spik": { a: "hard", w: ["zacht"] },
      "de spons #kitchen tools/sponge": { a: "zacht", w: ["hard"] },
      "de baksteen #ziegel": { a: "hard", w: ["zacht"] },
      "de gebreide trui #stickad": { a: "zacht", w: ["hard"] },
      "de zakdoek #nl1-oy1-mouchoir": { a: "zacht", w: ["hard"] },
      "de steen #nl1-oy1-caillou": { a: "hard", w: ["zacht"] }
    },
    "pick|Wat kun je buigen? Kruis er drie aan.": {
      "de wollen draad #wollfaden": "ja",
      "het glas #nl1-oy1-verre": "nee",
      "het elastiek #gummibaender": "ja",
      "het papier #nl1-op-papper": "ja",
      "de sleutel #nl1-oy6-clefer": "nee",
      "het touw #nl1-op-rep": "ja",
      "de baksteen #ziegel": "nee",
      "de plank #nl1-oy1-planche": "nee"
    },
    "sort|Stijf of buigzaam? Kruis aan.": {
      "de sleutel #nl1-oy6-clefer": { a: "stijf", w: ["buigzaam"] },
      "het touw #nl1-op-rep": { a: "buigzaam", w: ["stijf"] },
      "de wollen draad #wollfaden": { a: "buigzaam", w: ["stijf"] },
      "de plank #nl1-oy1-planche": { a: "stijf", w: ["buigzaam"] },
      "het papier #nl1-op-papper": { a: "buigzaam", w: ["stijf"] },
      "de baksteen #ziegel": { a: "stijf", w: ["buigzaam"] },
      "het glas #nl1-oy1-verre": { a: "stijf", w: ["buigzaam"] },
      "het elastiek #gummibaender": { a: "buigzaam", w: ["stijf"] }
    },
    "ask|Waarom past dit materiaal? Kruis aan.": {
      "Waarom is een kussen zacht?": { a: "Dan ligt je hoofd lekker.", w: ["Dan breekt het niet als je het laat vallen op de grond.","Dan past het in een koffer."] },
      "Waarom is een hamerkop van staal?": { a: "Staal is heel hard.", w: ["Staal is zacht en warm.","Staal drijft op water."] },
      "Waarom is de zool van je gymschoen van rubber?": { a: "Rubber buigt met je voet mee.", w: ["Rubber is hard als steen.","Door rubber kun je heen kijken."] },
      "Waarom is een raam van glas?": { a: "Je kunt erdoorheen kijken.", w: ["Je kunt het makkelijk oprollen.","Het voelt zacht aan je hand."] }
    },
  },
  "G2-700": {
    "tf|Is het waar? Kruis aan.": {
      "Zware blokken kun je het best onderaan zetten.": { a: "waar", w: ["niet waar"] },
      "Als een toren omvalt, kun je er weinig van leren.": { a: "niet waar", w: ["waar"] },
      "Een brede voet maakt een toren steviger.": { a: "waar", w: ["niet waar"] },
      "Een driehoek is een sterke vorm.": { a: "waar", w: ["niet waar"] },
      "Na een test kun je de toren verbeteren.": { a: "waar", w: ["niet waar"] },
      "Wind duwt harder tegen een lage toren dan tegen een hoge.": { a: "niet waar", w: ["waar"] },
      "Een toren op één smalle poot staat het stevigst.": { a: "niet waar", w: ["waar"] },
      "De zwaarste steen hoort bovenaan.": { a: "niet waar", w: ["waar"] }
    },
    "letters|Reken uit met de tabel.": {
      "Hoeveel cm hoger is de toren met de smalle voet dan die met de brede voet?": { a: "25" }
    },
  },
  "G2-693": {
    "sort|Kun je het vaker gebruiken? Kruis aan.": {
      "een drinkfles #trinkflasche": { a: "vaker", w: ["één keer"] },
      "een pleister #pflaster": { a: "één keer", w: ["vaker"] },
      "een papieren servet #nl1-oy6-serviette": { a: "één keer", w: ["vaker"] },
      "een broodtrommel #brotdose": { a: "vaker", w: ["één keer"] },
      "een drinkpakje #nl1-op-mjolk": { a: "één keer", w: ["vaker"] },
      "een metalen lepel #nl1-oy1-cuilleremetal": { a: "vaker", w: ["één keer"] },
      "een stoffen doekje #nl1-op-tygbit": { a: "vaker", w: ["één keer"] },
      "aluminiumfolie #alufolie-knaeuel": { a: "één keer", w: ["vaker"] }
    },
    "sort|In welke bak hoort het? Kruis aan.": {
      "een korst brood #nl1-ox2-brod": { a: "gft", w: ["papier","pmd"] },
      "een kartonnen doosje #nl1-oy6-cartonboite": { a: "papier", w: ["gft","pmd"] },
      "een leeg conservenblik #nl1-op-burktom": { a: "pmd", w: ["gft","papier"] },
      "een kladblaadje #nl1-oy1-papier": { a: "papier", w: ["gft","pmd"] },
      "een klokhuis #nl1-oy1-trognon": { a: "gft", w: ["papier","pmd"] },
      "een leeg drinkpak #nl1-op-mjolk": { a: "pmd", w: ["gft","papier"] },
      "een oude krant #nl2-krant": { a: "papier", w: ["gft","pmd"] },
      "een plastic zakje #plastikbeutel": { a: "pmd", w: ["gft","papier"] },
      "een bananenschil #nl2-bananenschil": { a: "gft", w: ["papier","pmd"] }
    },
  },
  "G2-747": {
    "tally|Hoeveel stemmen? Tel en schrijf op.": {
      "de dierentuin": { a: "11" },
      "het bos": { a: "7" },
      "het museum": { a: "6" },
      "een film": { a: "8" },
      "een spel": { a: "12" },
      "een verhaal": { a: "5" },
      "de speeltuin": { a: "9" },
      "het strand": { a: "13" },
      "het zwembad": { a: "4" },
      "pannenkoeken": { a: "14" },
      "soep": { a: "3" },
      "wraps": { a: "8" },
      "een konijn": { a: "6" },
      "een vis": { a: "5" },
      "een hond": { a: "13" }
    },
    "tf|Is dit eerlijk? Kruis aan.": {
      "Je vraagt wat de anderen belangrijk vinden.": { a: "ja", w: ["nee"] },
      "Elk kind heeft één stem.": { a: "ja", w: ["nee"] },
      "Je lacht om een andere keuze.": { a: "nee", w: ["ja"] },
      "De winnaar beslist voortaan voor de klas.": { a: "nee", w: ["ja"] },
      "Je telt de stemmen twee keer.": { a: "ja", w: ["nee"] },
      "Je stemt in stilte.": { a: "ja", w: ["nee"] },
      "Wie het hardst roept, heeft twee stemmen.": { a: "nee", w: ["ja"] },
      "Je verstopt een paar briefjes.": { a: "nee", w: ["ja"] }
    },
    "letters|Reken uit.": {
      "Hoeveel stemmen verschil is er tussen de dierentuin en het bos?": { a: "4" },
      "Hoeveel stemmen verschil is er tussen een spel en een film?": { a: "4" },
      "Hoeveel stemmen verschil is er tussen het strand en de speeltuin?": { a: "4" },
      "Hoeveel stemmen verschil is er tussen pannenkoeken en wraps?": { a: "6" },
      "Hoeveel stemmen verschil is er tussen een hond en een konijn?": { a: "7" }
    },
  },
  "G2-615": {
    "sort|Regel van thuis of school, of een wet? Kruis aan.": {
      "In de auto draag je een gordel.": { a: "wet", w: ["thuis of school"] },
      "In de klas steek je je vinger op.": { a: "thuis of school", w: ["wet"] },
      "Je schoenen gaan uit in de gang.": { a: "thuis of school", w: ["wet"] },
      "Een auto stopt voor rood licht.": { a: "wet", w: ["thuis of school"] },
      "Vanaf vijf jaar moet je naar school.": { a: "wet", w: ["thuis of school"] },
      "Na het spelen ruim je de blokken op.": { a: "thuis of school", w: ["wet"] },
      "Op een snorfiets draag je een helm.": { a: "wet", w: ["thuis of school"] },
      "Je mag niets stelen uit een winkel.": { a: "wet", w: ["thuis of school"] },
      "Tijdens het eten blijft de tablet uit.": { a: "thuis of school", w: ["wet"] }
    },
    "match|Waarom is die regel er? Trek een lijn.": {
      "In deze straat rijd je hooguit 30 kilometer per uur.": { a: "Zo is het rustig en veilig langs de huizen." },
      "Afval gaat in de prullenbak.": { a: "Zo blijft de straat schoon." },
      "Auto’s moeten stoppen bij het zebrapad.": { a: "Zo kun je veilig naar de overkant." },
      "De hond moet aan de lijn.": { a: "Zo schrikt niemand van hem." },
      "Elk kind gaat naar school.": { a: "Zo leert iedereen lezen en rekenen." }
    },
    "tf|Is het waar? Kruis aan.": {
      "Wetten gelden pas als je achttien bent.": { a: "niet waar", w: ["waar"] },
      "Een wet geldt voor iedereen in Nederland.": { a: "waar", w: ["niet waar"] },
      "Een regel van school kan op een andere school anders zijn.": { a: "waar", w: ["niet waar"] },
      "De politie maakt de wetten.": { a: "niet waar", w: ["waar"] },
      "De gemeente mag regels maken voor een park.": { a: "waar", w: ["niet waar"] },
      "De koning kan zelf een wet verzinnen.": { a: "niet waar", w: ["waar"] },
      "Wie rijk is, heeft andere wetten.": { a: "niet waar", w: ["waar"] },
      "De politie let op of mensen zich aan de wet houden.": { a: "waar", w: ["niet waar"] }
    },
  },
  "G2-809": {
    "match|Welk gevoel zie je? Trek een lijn.": {
      "#nl1-oy1-surprise": { a: "verbaasd" },
      "#nl1-oy1-colere": { a: "boos" },
      "#nl1-oy1-peur": { a: "bang" },
      "#nl1-oy1-joie": { a: "blij" },
      "#nl1-oy1-tristesse": { a: "verdrietig" },
      "#nl1-oy1-degout": { a: "vindt het vies" }
    },
    "ask|Wat zeg of doe je? Kruis aan.": {
      "Een kind zit alleen en kijkt naar de grond. Wat zeg je?": { a: "Hoe gaat het met je?", w: ["Doe niet zo raar.","Waarom lach je niet, dat is veel leuker."] },
      "Je vriend kijkt boos. Je weet niet waarom. Wat zeg je?": { a: "Is er iets gebeurd?", w: ["Doe normaal!","Dan speel ik ook nooit meer met jou."] },
      "Een kind huilt. Wat kun je het best doen?": { a: "vragen of je kunt helpen", w: ["erom lachen","er een filmpje van maken"] }
    },
    "fill|Welk gevoel is het? Schrijf op.": {
      "#nl1-oy1-peur": { a: "bang" },
      "#nl1-oy1-joie": { a: "blij" },
      "#nl1-oy1-tristesse": { a: "verdrietig" },
      "#nl1-oy1-surprise": { a: "verbaasd" },
      "#nl1-oy1-colere": { a: "boos" }
    },
    "ask|Hoe voelt het kind zich? Kruis aan.": {
      "Lotte krijgt een brief van haar opa.": { a: "blij", w: ["boos","bang"] },
      "De kat van Sofie is al twee dagen weg.": { a: "verdrietig", w: ["blij","trots"] },
      "Iemand trapt expres op de zandtaart van Amir.": { a: "boos", w: ["blij","slaperig"] },
      "Achter de deur roept iedereen ineens: “Gefeliciteerd!”": { a: "verbaasd", w: ["boos","verdrietig"] },
      "Er zit een grote spin naast het bed van Daan. Hij durft niet te bewegen.": { a: "bang", w: ["blij","slaperig"] }
    },
  },
  "G2-816": {
    "sort|Mag je dit op internet delen met iemand die je niet kent? Kruis aan.": {
      "de naam van mijn lievelingsboek": { a: "ja", w: ["nee"] },
      "een tekening van een draak": { a: "ja", w: ["nee"] },
      "mijn wachtwoord": { a: "nee", w: ["ja"] },
      "hoe je een vliegtuigje vouwt": { a: "ja", w: ["nee"] },
      "hoe laat ik alleen thuis ben": { a: "nee", w: ["ja"] },
      "de naam van mijn school": { a: "nee", w: ["ja"] },
      "een foto van mij in zwembroek": { a: "nee", w: ["ja"] },
      "mijn lievelingskleur": { a: "ja", w: ["nee"] },
      "mijn adres": { a: "nee", w: ["ja"] }
    },
    "steps|Je krijgt een rare vraag. Wat doe je? Zet op volgorde.": {
      "Ik leg het apparaat neer.": { a: "2" },
      "Samen blokkeren we de afzender.": { a: "4" },
      "Ik lees de vraag, maar ik antwoord niet.": { a: "1" },
      "Ik laat het bericht zien aan een volwassene.": { a: "3" }
    },
    "ask|Je krijgt dit bericht. Wat doe je? Kruis aan.": {
      "“Stuur je een foto? Vertel het aan niemand.”": { a: "Ik stuur niets en laat het zien.", w: ["Ik stuur een foto van mijn kamer.","Ik zeg dat ik het geheim zal houden."] },
      "“Je hebt een telefoon gewonnen! Typ je adres.”": { a: "Ik typ niets en vraag het thuis.", w: ["Ik typ snel mijn adres.","Ik typ het adres van mijn opa."] },
      "“Hoi, ik ben ook acht. In welke straat woon je?”": { a: "Ik vertel het niet en zeg het thuis.", w: ["Ik typ mijn straat, want hij is net zo oud als ik.","Ik vraag of hij langskomt."] },
      "“Wat een mooie tekening!” Het komt van je tante.": { a: "Ik bedank haar.", w: ["Ik stuur haar mijn wachtwoord.","Ik word boos."] }
    },
    "steps|Een rare vraag! Zet op volgorde.": {
      "Samen blokkeren we de afzender.": { a: "4" },
      "Ik lees de vraag, maar ik antwoord niet.": { a: "1" },
      "Ik leg het apparaat neer.": { a: "2" },
      "Ik laat het bericht zien aan een volwassene.": { a: "3" }
    },
  },
  "G2-620": {
    "match|Welk licht hoort bij welk feest? Trek een lijn.": {
      "een klein olielampje #diya": { a: "Divali" },
      "een boom met lichtjes #nl2-lichtboom": { a: "Kerst" },
      "een kandelaar met negen kaarsen #chanukkia": { a: "Chanoeka" },
      "een lampion aan een stokje #lampion-kind": { a: "Sint-Maarten" }
    },
    "ask|Lees de tabel. Kruis aan.": {
      "Welk feest duurt acht dagen?": { a: "Chanoeka", w: ["Kerst","Sint-Maarten"] },
      "Welk feest is altijd op 11 november?": { a: "Sint-Maarten", w: ["Divali","Chanoeka"] },
      "Wat hoort bij alle vier de feesten?": { a: "licht", w: ["een boom","een lampion"] },
      "Bij welk feest branden olielampjes?": { a: "Divali", w: ["Kerst","Chanoeka"] }
    },
    "match|Bij welk feest hoort de zin? Trek een lijn.": {
      "Elke avond brandt er een kaars meer, acht dagen lang.": { a: "Chanoeka" },
      "Kinderen zingen op 11 november bij de deuren.": { a: "Sint-Maarten" },
      "Rijen kleine lampjes staan bij de deur en het raam.": { a: "Divali" },
      "Christenen vieren dat Jezus werd geboren.": { a: "Kerst" }
    },
  },
  "G2-830": {
    "sort|Van toen of van nu? Kruis aan.": {
      "intercity #nl1-oy4-tgv": { a: "nu", w: ["toen"] },
      "teil met water #tvattbalja": { a: "toen", w: ["nu"] },
      "locomotief op stoom #nl1-oy6-av-loco": { a: "toen", w: ["nu"] },
      "fiets met een accu #e-bike": { a: "nu", w: ["toen"] },
      "hoge bi #hochrad": { a: "toen", w: ["nu"] },
      "telefoon met een slinger #telefon-vev": { a: "toen", w: ["nu"] },
      "verwarming #nl1-oy1-radiateur": { a: "nu", w: ["toen"] },
      "kolenkachel #nl1-oy1-poele": { a: "toen", w: ["nu"] },
      "wasmachine #tvattmaskin": { a: "nu", w: ["toen"] },
      "mobieltje #nl1-oy1-smartphone": { a: "nu", w: ["toen"] }
    },
    "match|Wat gebruiken we nu? Trek een lijn.": {
      "telefoon met een slinger #telefon-vev": { a: "mobieltje" },
      "kolenkachel #nl1-oy1-poele": { a: "verwarming" },
      "locomotief op stoom #nl1-oy6-av-loco": { a: "intercity" },
      "teil met water #tvattbalja": { a: "wasmachine" },
      "hoge bi #hochrad": { a: "fiets met een accu" }
    },
    "ask|Wat is er veranderd? Kruis aan.": {
      "Een stoomtrein reed op steenkool. Waarop rijden de meeste treinen in Nederland nu?": { a: "op stroom", w: ["op hout","op benzine"] },
      "Een brief ging vroeger met paard en wagen naar een ander land. Hoelang duurde dat?": { a: "dagen of weken", w: ["een paar seconden","een minuut"] },
      "Wat doen kinderen nu nog net als honderd jaar geleden?": { a: "tikkertje spelen", w: ["een filmpje kijken op een telefoon","gamen met iemand in een ander land"] },
      "Wat is er veranderd door de wasmachine?": { a: "Wassen kost minder werk.", w: ["Kleren worden niet meer vies.","Niemand draagt nog kleren van wol."] },
      "Vroeger stookten mensen kolen in een kachel. Wat was daar lastig aan?": { a: "Iemand moest ze steeds halen en de as wegbrengen.", w: ["Je kon er geen eten op warm houden.","De kachel werkte alleen in de zomer."] }
    },
  },
  "G2-833": {
    "ask|Lees de kaart. Kruis aan.": {
      "Wat ligt er in vak A4?": { a: "het station", w: ["de kerk","de molen"] },
      "Wat staat er in de legenda?": { a: "de betekenis van de tekens", w: ["de namen van alle straten van Nederland","het weer"] },
      "Wat ligt er in vak E2?": { a: "het park", w: ["het station","de molen"] },
      "Wat ligt er in vak C1?": { a: "de kerk", w: ["de markt","de school"] },
      "Wat ligt er in vak D2?": { a: "de markt", w: ["het station","het park","de kerk","de molen"] },
      "Wat ligt er in vak C2?": { a: "de markt", w: ["het station","de molen"] },
      "Wat ligt er in vak E3?": { a: "de school", w: ["het park","de kerk"] },
      "Wat ligt er in vak B4?": { a: "de school", w: ["het station","het park"] },
      "Wat ligt er in vak D1?": { a: "de markt", w: ["het park","de kerk"] }
    },
    "ask|Volg de route. Waar kom je uit? Kruis aan.": {
      "Start bij het park. Ga 1 vak naar rechts en dan 2 vakken naar beneden.": { a: "de school", w: ["het station","de molen"] },
      "Start bij de kerk. Ga 3 vakken naar rechts en dan 1 vak naar boven.": { a: "de molen", w: ["het park","het station"] },
      "Start bij de school. Ga 3 vakken naar rechts en dan 1 vak naar boven.": { a: "de markt", w: ["het park","de molen","de kerk"] },
      "Start bij het station. Ga 4 vakken naar links en dan 1 vak naar boven.": { a: "de school", w: ["de molen","het park","de kerk"] },
      "Start bij de markt. Ga 2 vakken naar links en dan 1 vak naar boven.": { a: "het station", w: ["de molen","het park","de kerk"] },
      "Start bij de markt. Ga 2 vakken naar links en dan 1 vak naar beneden.": { a: "de kerk", w: ["de molen","het park","het station"] },
      "Start bij het station. Ga 1 vak naar links en dan 3 vakken naar beneden.": { a: "de school", w: ["de kerk","het park"] },
      "Start bij de molen. Ga 3 vakken naar rechts en dan 3 vakken naar boven.": { a: "de markt", w: ["het station","de kerk"] },
      "Start bij het park. Ga 4 vakken naar links en dan 2 vakken naar beneden.": { a: "de molen", w: ["de school","de markt","het station"] },
      "Start bij het park. Ga 3 vakken naar links en dan 3 vakken naar beneden.": { a: "het station", w: ["de school","de markt"] },
      "Start bij de molen. Ga 3 vakken naar links en dan 1 vak naar beneden.": { a: "de kerk", w: ["de markt","het park"] },
      "Start bij het station. Ga 2 vakken naar links en dan 2 vakken naar boven.": { a: "de kerk", w: ["de school","het park","de markt"] },
      "Start bij de molen. Ga 2 vakken naar links en dan 1 vak naar beneden.": { a: "de kerk", w: ["het station","het park","de markt"] },
      "Start bij de kerk. Ga 1 vak naar links en dan 1 vak naar beneden.": { a: "de school", w: ["de molen","het park"] },
      "Start bij de school. Ga 3 vakken naar links en dan 3 vakken naar boven.": { a: "de molen", w: ["de kerk","de markt","het park"] },
      "Start bij de molen. Ga 4 vakken naar rechts en dan 2 vakken naar boven.": { a: "het park", w: ["de markt","het station"] },
      "Start bij de kerk. Ga 2 vakken naar links en dan 1 vak naar beneden.": { a: "de school", w: ["het park","het station"] },
      "Start bij de kerk. Ga 3 vakken naar rechts en dan 1 vak naar beneden.": { a: "de school", w: ["de markt","de molen"] },
      "Start bij het park. Ga 2 vakken naar links en dan 1 vak naar beneden.": { a: "de kerk", w: ["het station","de school"] },
      "Start bij de markt. Ga 3 vakken naar links en dan 1 vak naar beneden.": { a: "de school", w: ["het station","het park","de kerk","de molen"] },
      "Start bij de kerk. Ga 2 vakken naar links en dan 1 vak naar boven.": { a: "het park", w: ["de markt","de school","het station","de molen"] },
      "Start bij de markt. Ga 1 vak naar links en dan 2 vakken naar beneden.": { a: "de school", w: ["de kerk","het park"] },
      "Start bij de molen. Ga 3 vakken naar rechts en dan 3 vakken naar beneden.": { a: "de school", w: ["het park","de markt","de kerk"] },
      "Start bij de kerk. Ga 2 vakken naar rechts en dan 1 vak naar boven.": { a: "de markt", w: ["het station","het park"] },
      "Start bij het park. Ga 2 vakken naar links en dan 1 vak naar boven.": { a: "de kerk", w: ["de molen","het station","de school"] },
      "Start bij de markt. Ga 1 vak naar links en dan 1 vak naar beneden.": { a: "het station", w: ["de school","de kerk","de molen"] },
      "Start bij de school. Ga 4 vakken naar rechts en dan 2 vakken naar boven.": { a: "de molen", w: ["het station","de kerk"] },
      "Start bij de molen. Ga 1 vak naar links en dan 1 vak naar beneden.": { a: "de markt", w: ["de kerk","het park"] },
      "Start bij het station. Ga 1 vak naar rechts en dan 3 vakken naar beneden.": { a: "de school", w: ["het park","de markt","de molen"] },
      "Start bij de molen. Ga 2 vakken naar rechts en dan 3 vakken naar boven.": { a: "de kerk", w: ["het park","de school","de markt"] },
      "Start bij het station. Ga 1 vak naar rechts en dan 2 vakken naar boven.": { a: "het park", w: ["de school","de molen"] },
      "Start bij de school. Ga 3 vakken naar links en dan 1 vak naar boven.": { a: "de kerk", w: ["het station","de molen"] },
      "Start bij het station. Ga 4 vakken naar rechts en dan 1 vak naar boven.": { a: "de school", w: ["het park","de molen","de markt"] },
      "Start bij het station. Ga 4 vakken naar links en dan 3 vakken naar boven.": { a: "het park", w: ["de markt","de kerk"] },
      "Start bij de markt. Ga 2 vakken naar rechts en dan 2 vakken naar beneden.": { a: "het park", w: ["de kerk","het station"] },
      "Start bij de kerk. Ga 1 vak naar links en dan 2 vakken naar boven.": { a: "de molen", w: ["het station","de markt"] },
      "Start bij de school. Ga 2 vakken naar links en dan 1 vak naar boven.": { a: "de kerk", w: ["de markt","het station"] },
      "Start bij de markt. Ga 1 vak naar rechts en dan 1 vak naar beneden.": { a: "het park", w: ["het station","de school"] },
      "Start bij de school. Ga 4 vakken naar rechts en dan 1 vak naar beneden.": { a: "het station", w: ["het park","de markt"] },
      "Start bij de markt. Ga 1 vak naar rechts en dan 1 vak naar boven.": { a: "de molen", w: ["de kerk","de school"] },
      "Start bij het park. Ga 2 vakken naar links en dan 2 vakken naar boven.": { a: "de markt", w: ["de molen","de kerk"] },
      "Start bij de kerk. Ga 2 vakken naar rechts en dan 1 vak naar beneden.": { a: "het park", w: ["het station","de markt"] },
      "Start bij het park. Ga 1 vak naar rechts en dan 1 vak naar boven.": { a: "de kerk", w: ["de molen","de school","het station"] },
      "Start bij het station. Ga 1 vak naar links en dan 3 vakken naar boven.": { a: "de kerk", w: ["het park","de markt"] },
      "Start bij de kerk. Ga 1 vak naar links en dan 2 vakken naar beneden.": { a: "het station", w: ["de molen","de school"] },
      "Start bij de school. Ga 1 vak naar links en dan 2 vakken naar boven.": { a: "het park", w: ["de markt","het station"] },
      "Start bij het station. Ga 4 vakken naar rechts en dan 1 vak naar beneden.": { a: "de molen", w: ["het park","de school"] },
      "Start bij de school. Ga 3 vakken naar rechts en dan 2 vakken naar beneden.": { a: "het station", w: ["de kerk","de molen"] },
      "Start bij de kerk. Ga 2 vakken naar links en dan 3 vakken naar beneden.": { a: "de molen", w: ["de markt","het park"] },
      "Start bij het park. Ga 2 vakken naar links en dan 2 vakken naar beneden.": { a: "de markt", w: ["de school","de molen"] },
      "Start bij het station. Ga 4 vakken naar rechts en dan 3 vakken naar beneden.": { a: "het park", w: ["de school","de markt"] },
      "Start bij het park. Ga 3 vakken naar rechts en dan 2 vakken naar boven.": { a: "de markt", w: ["de school","de molen"] },
      "Start bij de school. Ga 1 vak naar rechts en dan 3 vakken naar boven.": { a: "het station", w: ["het park","de markt"] },
      "Start bij de school. Ga 2 vakken naar rechts en dan 1 vak naar boven.": { a: "de kerk", w: ["het park","de markt"] }
    },
  },
  "G2-906": {
    "letters|Reken uit. Schrijf het getal op.": {
      "Je verkoopt alle vier de dingen. Hoeveel euro heb je?": { a: "14" },
      "Je koopt de auto en de puzzel. Je betaalt met 10 euro. Hoeveel euro krijg je terug?": { a: "2" }
    },
    "sort|Koop je of verkoop je? Kruis aan.": {
      "Je zegt: “Deze pop kost twee euro.”": { a: "Ik verkoop.", w: ["Ik koop."] },
      "Je krijgt het geld.": { a: "Ik verkoop.", w: ["Ik koop."] },
      "Je vraagt: “Wat kost dit boek?”": { a: "Ik koop.", w: ["Ik verkoop."] },
      "Je neemt de puzzel mee naar huis.": { a: "Ik koop.", w: ["Ik verkoop."] },
      "Je legt je spullen op het kleed.": { a: "Ik verkoop.", w: ["Ik koop."] },
      "Je geeft het geld.": { a: "Ik koop.", w: ["Ik verkoop."] }
    },
    "ask|Denk na. Kruis aan.": {
      "Niemand koopt je spel van 10 euro. Wat kun je doen?": { a: "de prijs lager maken", w: ["de prijs hoger maken","het spel weggooien"] },
      "Twee kinderen willen jouw bal. Wat is eerlijk?": { a: "Wie het eerst kwam, mag hem kopen.", w: ["Ik kies wie de mooiste trui heeft.","Ik neem geld aan van allebei."] },
      "Wanneer kun je iets goed verkopen?": { a: "als het heel en schoon is", w: ["als er een stuk af is","als je niet vertelt dat het kapot is"] }
    },
  },
  "G2-687": {
    "match|Welk beroep zie je? Trek een lijn.": {
      "#nl2-lasser": { a: "de lasser" },
      "#nl1-sm-bollenkweker": { a: "de bollenkweker" },
      "#nl2-thuiszorg": { a: "de thuiszorgmedewerker" },
      "#nl1-sm-buschauffeur": { a: "de buschauffeur" },
      "#nl1-sm-boer": { a: "de boer" },
      "#nl1-sm-kapper": { a: "de kapper" }
    },
    "sort|Maken, telen of helpen? Kruis aan.": {
      "een brand blussen": { a: "helpen", w: ["maken","telen"] },
      "appels plukken in de boomgaard": { a: "telen", w: ["maken","helpen"] },
      "kinderen leren lezen": { a: "helpen", w: ["maken","telen"] },
      "brood bakken": { a: "maken", w: ["telen","helpen"] },
      "een brug lassen": { a: "maken", w: ["telen","helpen"] },
      "aardappels poten": { a: "telen", w: ["maken","helpen"] },
      "een jurk naaien": { a: "maken", w: ["telen","helpen"] },
      "een stoel timmeren": { a: "maken", w: ["telen","helpen"] },
      "mensen met de bus wegbrengen": { a: "helpen", w: ["maken","telen"] },
      "een zieke verzorgen": { a: "helpen", w: ["maken","telen"] },
      "tulpen kweken": { a: "telen", w: ["maken","helpen"] },
      "tomaten kweken in een kas": { a: "telen", w: ["maken","helpen"] }
    },
    "match|Wat heb je nodig bij dit werk? Trek een lijn.": {
      "de buschauffeur": { a: "een groot stuur en een rijbewijs" },
      "de kapper": { a: "een schaar en een kam" },
      "de lasser": { a: "een helm met donker glas" },
      "de bollenkweker": { a: "een spade en laarzen" },
      "de bakker": { a: "meel en een oven" }
    },
  },
  "G2-836": {
    "sort|Verdienen, uitgeven of sparen? Kruis aan.": {
      "Ik poets de auto van de buren voor twee euro.": { a: "verdienen", w: ["uitgeven","sparen"] },
      "Opa zet geld op de bank voor later.": { a: "sparen", w: ["verdienen","uitgeven"] },
      "Ik bewaar mijn geld voor een fiets.": { a: "sparen", w: ["verdienen","uitgeven"] },
      "Ik koop een ijsje.": { a: "uitgeven", w: ["verdienen","sparen"] },
      "Ik verkoop mijn oude puzzel op de vrijmarkt.": { a: "verdienen", w: ["uitgeven","sparen"] },
      "Ik koop een cadeautje voor oma.": { a: "uitgeven", w: ["verdienen","sparen"] },
      "Mama betaalt de boodschappen.": { a: "uitgeven", w: ["verdienen","sparen"] },
      "Papa krijgt loon voor zijn werk.": { a: "verdienen", w: ["uitgeven","sparen"] },
      "Ik doe elke week een euro in een potje.": { a: "sparen", w: ["verdienen","uitgeven"] }
    },
  },
  "G2-684": {
    "sort|Is dit vuur handig of gevaarlijk? Kruis aan.": {
      "een kaars vlak bij het gordijn #kerze-am-vorhang": { a: "gevaarlijk", w: ["handig"] },
      "lucifers op de grond in de speelhoek #streichhoelzer": { a: "gevaarlijk", w: ["handig"] },
      "een kampvuur met een volwassene erbij #camping/campfire": { a: "handig", w: ["gevaarlijk"] },
      "een pan op het gasfornuis met papa erbij #nl2-gasfornuis": { a: "handig", w: ["gevaarlijk"] },
      "een theedoek op het fornuis #nl2-pangordijn": { a: "gevaarlijk", w: ["handig"] },
      "een kaars op tafel met mama erbij #nl1-oy5-bougie3": { a: "handig", w: ["gevaarlijk"] },
      "een barbecue met een volwassene erbij #nl2-barbecue": { a: "handig", w: ["gevaarlijk"] }
    },
    "ask|Wat doe je? Kruis aan.": {
      "De rookmelder piept hard. Je ruikt rook. Wat doe je?": { a: "Ik ga meteen naar buiten.", w: ["Ik zoek eerst mijn schoenen en mijn spelcomputer.","Ik ga kijken waar het brandt."] },
      "Je vindt een aansteker op het plein. Wat doe je?": { a: "Ik breng hem naar een volwassene.", w: ["Ik kijk of hij het nog doet.","Ik stop hem in mijn tas."] },
      "Je bent buiten. Je konijn is nog binnen. Wat doe je?": { a: "Ik vertel het aan de brandweer.", w: ["Ik ren terug.","Ik klim door het raam."] },
      "Er komt rook onder de deur van de gang door. Wat doe je?": { a: "Ik houd de deur dicht en roep bij het raam om hulp.", w: ["Ik doe de deur open om te kijken.","Ik kruip in de kast."] }
    },
    "tf|Is dit veilig? Kruis aan.": {
      "Een kaars laten branden als je slaapt.": { a: "nee", w: ["ja"] },
      "Met een aansteker spelen.": { a: "nee", w: ["ja"] },
      "De kaars uitblazen voordat je weggaat.": { a: "ja", w: ["nee"] },
      "Bij rook laag blijven en naar buiten gaan.": { a: "ja", w: ["nee"] },
      "Bij brand onder je bed kruipen.": { a: "nee", w: ["ja"] },
      "De rookmelder elke maand testen.": { a: "ja", w: ["nee"] },
      "Lucifers aan een volwassene geven.": { a: "ja", w: ["nee"] },
      "Teruggaan voor je knuffel.": { a: "nee", w: ["ja"] },
      "Een doek over een lamp hangen.": { a: "nee", w: ["ja"] },
      "Buiten 112 bellen.": { a: "ja", w: ["nee"] }
    },
    "match|Waarom is die regel er? Trek een lijn.": {
      "Hang een rookmelder op.": { a: "Die maakt je ’s nachts wakker." },
      "Blijf laag bij de grond.": { a: "Daar is minder rook." },
      "Ga niet terug naar binnen.": { a: "Het vuur wordt snel groter." },
      "Houd kaarsen weg van gordijnen.": { a: "Stof vliegt snel in brand." },
      "Doe de deur achter je dicht.": { a: "Dan komt er minder rook in de gang." }
    },
  },
  "G2-413": {
    "ask|Lees het schema. Kruis aan.": {
      "Op welke dag is Zoë bij opa en oma?": { a: "maandag", w: ["woensdag","donderdag","dinsdag"] },
      "Op welke dag is Fien bij opa en oma?": { a: "maandag", w: ["donderdag","woensdag"] },
      "Op welke dag heeft Teun zwemles?": { a: "woensdag", w: ["vrijdag","dinsdag"] },
      "Wat doet Bilal op de dag na dinsdag?": { a: "bso", w: ["buiten spelen","zwemles"] },
      "Wat doet Fien op de dag voor woensdag?": { a: "naar de bieb", w: ["zwemles","bij opa en oma"] }
    },
  },
  "G2-117": {
    "match|Wat betekent het bord? Trek een lijn.": {
      "#nl2-b-fietspad": { a: "Hier fiets je op het fietspad." },
      "#nl2-b-voorrang": { a: "Laat het andere verkeer eerst gaan." },
      "#nl2-b-voetpad": { a: "Dit pad is voor voetgangers." },
      "#nl2-b-inrijden": { a: "Hier mag je niet inrijden." },
      "#nl2-b-stop": { a: "Sta altijd even stil, ook als er niemand is." }
    },
    "pick|Wat moet er op een veilige fiets zitten? Kruis er vier aan.": {
      "remmen #nl2-f-rem": "ja",
      "een bel #nl2-f-bel": "ja",
      "een ballon #toys/balloon": "nee",
      "een trommel #music/drum": "nee",
      "een wit licht voor #nl2-f-voor": "ja",
      "reflectoren #nl2-f-reflector": "ja",
      "een vlieger #toys/kite": "nee",
      "een kroon #accessories/crown": "nee",
      "een rood licht achter #nl2-f-achter": "ja"
    },
    "order|Je wilt linksaf. Wat doe je? Zet op volgorde.": {
      "Sla rustig linksaf. #nl2-fsla": { a: "4" },
      "Kijk nog een keer of het kan. #nl2-fnog": { a: "3" },
      "Steek je linkerhand uit. #nl2-fhand": { a: "2" },
      "Kijk links achterom. #nl2-fkijk": { a: "1" }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Je ziet witte driehoeken op de weg: haaientanden. Wat doe je? #nl2-haaientanden": { a: "Ik laat het andere verkeer voorgaan.", w: ["Ik ga snel, want ik heb voorrang.","Ik stap over naar de stoep."] },
      "Er loopt iemand op het fietspad. Wat doe je? #nl2-f-bel": { a: "Ik bel en rem af.", w: ["Ik rijd er vlak langs, zonder te bellen.","Ik roep iets lelijks."] },
      "Het wordt donker. Wat doe je eerst? #nl2-f-voor": { a: "Ik zet mijn licht aan.", w: ["Ik fiets harder.","Ik fiets zonder handen."] },
      "Aan welke kant van de weg fiets je? #vehicles/bicycle": { a: "rechts", w: ["links","in het midden"] },
      "Je achterwiel voelt zacht aan. Wat doe je voor je gaat fietsen? #vehicles/bicycle": { a: "Ik pomp de band op.", w: ["Ik rijd extra snel.","Ik ga achterop zitten."] }
    },
  },
  "G2-121": {
    "match|Welk plaatje hoort bij de dag? Trek een lijn.": {
      "#nl2-lichtboom": { a: "Kerst" },
      "#nl2-vuurwerk": { a: "Nieuwjaarsdag" },
      "#nl1-om-mijter": { a: "Sinterklaas" },
      "#nl1-om-tompouce": { a: "Koningsdag" },
      "#nl2-vlagtop": { a: "Bevrijdingsdag" }
    },
    "letters|Wat komt het eerst in het jaar? Nummer van 1 tot 4.": {
      "Nieuwjaarsdag, 1 januari": { a: "1" },
      "Kerst, 25 december": { a: "4" }
    },
    "letters|Zet op volgorde van het jaar. Nummer van 1 tot 5.": {
      "Nieuwjaarsdag, 1 januari": { a: "1" },
      "Bevrijdingsdag, 5 mei": { a: "3" },
      "Kerst, 25 december": { a: "5" }
    },
    "match|Waarom is die dag er? Trek een lijn.": {
      "Keti Koti #nl2-ketikoti": { a: "We denken aan het einde van de slavernij." },
      "Koningsdag #nl1-om-tompouce": { a: "Willem-Alexander viert zijn verjaardag." },
      "Sinterklaas #nl1-om-mijter": { a: "Families geven elkaar cadeautjes en gedichten." },
      "Dodenherdenking #nl2-halfstok": { a: "We zijn twee minuten stil voor mensen die door oorlog zijn gestorven." },
      "Nieuwjaarsdag #nl2-vuurwerk": { a: "De kalender begint weer bij de eerste bladzijde." },
      "Kerst #nl2-lichtboom": { a: "Christenen vieren de geboorte van Jezus." },
      "Bevrijdingsdag #nl2-vlagtop": { a: "Op deze dag was de oorlog in Nederland voorbij." },
      "Dodenherdenking, 4 mei": { a: "We zijn twee minuten stil voor mensen die door oorlog zijn gestorven." },
      "Koningsdag, 27 april": { a: "Willem-Alexander viert zijn verjaardag." },
      "Nieuwjaarsdag, 1 januari": { a: "De kalender begint weer bij de eerste bladzijde." },
      "Keti Koti, 1 juli": { a: "We denken aan het einde van de slavernij." },
      "Kerst, 25 december": { a: "Christenen vieren de geboorte van Jezus." },
      "Bevrijdingsdag, 5 mei": { a: "Op deze dag was de oorlog in Nederland voorbij." },
      "Sinterklaas, 5 december": { a: "Families geven elkaar cadeautjes en gedichten." }
    },
    "sort|Is het een feest of een dag om te gedenken? Kruis aan.": {
      "Bevrijdingsdag": { a: "feest", w: ["gedenken"] },
      "4 mei, twee minuten stilte": { a: "gedenken", w: ["feest"] },
      "Nieuwjaarsdag": { a: "feest", w: ["gedenken"] },
      "Koningsdag": { a: "feest", w: ["gedenken"] },
      "Sinterklaas": { a: "feest", w: ["gedenken"] }
    },
  },
  "G2-698": {
    "order|Zet de keten op volgorde. Schrijf 1 bij de plant.": {
      "stekelbaars #nl2-stekelbaars": { a: "3" },
      "reiger #nl2-reiger": { a: "4" },
      "kikkervisje #grodyngel": { a: "2" },
      "algen #nl1-oy5-algues": { a: "1" },
      "veldmuis #nl2-veldmuis": { a: "2" },
      "gras #spring/grass": { a: "1" },
      "buizerd #nl2-buizerd": { a: "3" },
      "rups #forest creatures/caterpillar": { a: "2" },
      "pimpelmees #meise": { a: "3" },
      "blad #eichenblatt": { a: "1" },
      "vos #forest creatures/fox": { a: "3" },
      "haas #hare": { a: "2" },
      "merel #amsel": { a: "3" },
      "slak #forest creatures/snail": { a: "2" },
      "sla #vegetables/lettuce": { a: "1" }
    },
    "ask|Wie eet wat? Kruis aan.": {
      "Wat eet een rups?": { a: "blad", w: ["een merel","een slak"] },
      "Wat eet een veldmuis?": { a: "gras", w: ["een vos","een reiger"] },
      "Wat eet een reiger?": { a: "vis", w: ["gras","eikels"] },
      "Wat eet een buizerd?": { a: "muizen", w: ["sla","algen"] },
      "Wat eet een kikkervisje?": { a: "algen", w: ["een vos","een buizerd"] },
      "Wat eet een haas?": { a: "gras", w: ["muizen","vis"] }
    },
    "order|Keten 1: zet op volgorde. Begin bij de plant.": {
      "algen #nl1-oy5-algues": { a: "1" },
      "stekelbaars #nl2-stekelbaars": { a: "3" },
      "reiger #nl2-reiger": { a: "4" },
      "kikkervisje #grodyngel": { a: "2" },
      "veldmuis #nl2-veldmuis": { a: "2" },
      "gras #spring/grass": { a: "1" },
      "buizerd #nl2-buizerd": { a: "3" },
      "blad #eichenblatt": { a: "1" },
      "pimpelmees #meise": { a: "3" },
      "rups #forest creatures/caterpillar": { a: "2" },
      "vos #forest creatures/fox": { a: "3" },
      "haas #hare": { a: "2" },
      "slak #forest creatures/snail": { a: "2" },
      "merel #amsel": { a: "3" },
      "sla #vegetables/lettuce": { a: "1" }
    },
    "order|Keten 2: zet op volgorde. Begin bij de plant.": {
      "buizerd #nl2-buizerd": { a: "3" },
      "veldmuis #nl2-veldmuis": { a: "2" },
      "gras #spring/grass": { a: "1" },
      "blad #eichenblatt": { a: "1" },
      "pimpelmees #meise": { a: "3" },
      "rups #forest creatures/caterpillar": { a: "2" },
      "haas #hare": { a: "2" },
      "vos #forest creatures/fox": { a: "3" },
      "kikkervisje #grodyngel": { a: "2" },
      "reiger #nl2-reiger": { a: "4" },
      "algen #nl1-oy5-algues": { a: "1" },
      "stekelbaars #nl2-stekelbaars": { a: "3" }
    },
    "ask|Denk na over de keten. Kruis aan.": {
      "Alle rupsen zijn weg. Wie heeft het eerst te weinig eten?": { a: "de pimpelmees", w: ["de haas","de veldmuis"] },
      "Er zijn dit jaar heel veel veldmuizen. Wie heeft het makkelijk?": { a: "de buizerd", w: ["de rups","de merel"] },
      "De sloot is leeg. Wie moet ergens anders vis zoeken?": { a: "de reiger", w: ["de rups","de haas"] },
      "Het gras is weg door een lange droogte. Wie merkt het als eerste?": { a: "de haas", w: ["de stekelbaars","de pimpelmees"] }
    },
    "gap|Lees de keten van plant naar dier. Vul in.": {
      "1| Een kikkervisje eet …. De stekelbaars eet het …. De reiger eet de ….": { a: "algen" },
      "2| Een kikkervisje eet …. De stekelbaars eet het …. De reiger eet de ….": { a: "kikkervisje" },
      "3| Een kikkervisje eet …. De stekelbaars eet het …. De reiger eet de ….": { a: "stekelbaars" }
    },
    "ask|Denk na. Kruis aan.": {
      "Er zijn dit jaar heel veel veldmuizen. Wie heeft het makkelijk?": { a: "de buizerd", w: ["de rups","de merel"] },
      "Alle rupsen zijn weg. Wie heeft het eerst te weinig eten?": { a: "de pimpelmees", w: ["de haas","de veldmuis"] },
      "Het gras is weg door een lange droogte. Wie merkt het als eerste?": { a: "de haas", w: ["de stekelbaars","de pimpelmees"] },
      "De sloot is leeg. Wie moet ergens anders vis zoeken?": { a: "de reiger", w: ["de rups","de haas"] }
    },
  },
  "G2-414": {
    "match|Waarvoor is dat handig? Trek een lijn.": {
      "de egel: stekels #forest creatures/hedgehog": { a: "zich beschermen tegen een vos" },
      "de haas: lange achterpoten #hare": { a: "hard wegrennen" },
      "de grutto: lange snavel #nl1-om-grutto": { a: "wormen uit natte grond trekken" },
      "de braam: doorns op de takken #nl2-braamtak": { a: "dieren van zijn blad afhouden" },
      "de mol: brede, sterke voorpoten #mol": { a: "gangen graven" },
      "de reiger: lange, dunne poten #nl2-reiger": { a: "in de sloot staan" },
      "het schaap: dikke vacht #farm animals/sheep": { a: "warm blijven in de winter" }
    },
    "tf|Is het waar? Kruis aan.": {
      "Een doorn helpt een plant om water te drinken.": { a: "niet waar", w: ["waar"] },
      "Met een lange snavel kom je diep in de grond.": { a: "waar", w: ["niet waar"] },
      "Met brede poten kun je goed graven.": { a: "waar", w: ["niet waar"] },
      "Met lange poten graaf je een hol.": { a: "niet waar", w: ["waar"] },
      "Een vacht houdt warm.": { a: "waar", w: ["niet waar"] },
      "Een egel gebruikt zijn stekels om eten te vangen.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Waarvoor is het? Kruis aan.": {
      "Waarvoor heeft de mol brede, sterke voorpoten? #mol": { a: "om gangen te graven", w: ["om te vliegen","om op een tak te zitten"] },
      "Waarvoor heeft de grutto een lange snavel? #nl1-om-grutto": { a: "om wormen uit natte grond te trekken", w: ["om noten open te hakken","om mee te zwemmen"] },
      "Waarvoor heeft de egel stekels? #forest creatures/hedgehog": { a: "om zich te beschermen", w: ["om eten op te prikken","om sneller te lopen"] },
      "Waarvoor heeft de reiger lange, dunne poten? #nl2-reiger": { a: "om in de sloot te staan", w: ["om hard te kunnen springen","om in bomen te klimmen"] },
      "Waarvoor heeft het schaap een dikke vacht? #farm animals/sheep": { a: "om warm te blijven", w: ["om te drijven","om harder te lopen"] },
      "Waarvoor heeft de haas lange achterpoten? #hare": { a: "om hard weg te rennen", w: ["om bomen te beklimmen in het bos","om te zwemmen"] },
      "Waarvoor heeft de braam doorns op de takken? #nl2-braamtak": { a: "om dieren van zijn blad af te houden", w: ["om water op te zuigen","om bijen te lokken"] }
    },
    "fill|Welk deel helpt? Schrijf op.": {
      "springt ver met zijn #hare": { a: "achterpoten" },
      "blijft warm door zijn #farm animals/sheep": { a: "vacht" },
      "prikt in de grond met zijn #nl1-om-grutto": { a: "snavel" },
      "is veilig door zijn #forest creatures/hedgehog": { a: "stekels" }
    },
  },
  "G2-900": {
    "sort|Kijk goed. Kruis aan.": {
      "rook uit een fabriek #nl2-fabriek": { a: "vies", w: ["schoon"] },
      "een boom #bjork": { a: "schoon", w: ["vies"] },
      "lopen naar school #nl1-sm-lopen": { a: "schoon", w: ["vies"] },
      "een groot vuur #miscellaneous/bonfire": { a: "vies", w: ["schoon"] },
      "een vliegtuig #vehicles/airplane": { a: "vies", w: ["schoon"] },
      "op de fiets #vehicles/bicycle": { a: "schoon", w: ["vies"] },
      "auto’s in een lange rij #strasse-mit-abgasen": { a: "vies", w: ["schoon"] },
      "stroom van de zon #solaranlage": { a: "schoon", w: ["vies"] },
      "stroom van de wind #windrad": { a: "schoon", w: ["vies"] },
      "een brommende motor #vehicles/motorcycle": { a: "vies", w: ["schoon"] }
    },
    "match|Wat kun je doen? Trek een lijn.": {
      "Het vuur in de tuin rookt.": { a: "Steek het liever niet aan." },
      "Er staan veel auto’s bij school.": { a: "Kom lopend of op de fiets." },
      "De lucht in het lokaal is muf.": { a: "Zet de ramen open." },
      "Een auto staat stil met draaiende motor.": { a: "Vraag samen met een volwassene of hij uit mag." }
    },
    "tf|Is het waar? Kruis aan.": {
      "Vieze lucht kun je zien.": { a: "niet waar", w: ["waar"] },
      "Bomen vangen een beetje stof uit de lucht.": { a: "waar", w: ["niet waar"] },
      "Rook kan prikken in je keel.": { a: "waar", w: ["niet waar"] },
      "In een dicht lokaal blijft de lucht fris.": { a: "niet waar", w: ["waar"] },
      "Een fiets rijdt zonder benzine.": { a: "waar", w: ["niet waar"] },
      "Een file maakt de lucht schoner.": { a: "niet waar", w: ["waar"] }
    },
  },
  "G2-595": {
    "order|Waar was het ijs het eerst weg? Zet op volgorde.": {
      "in de koelkast #kyl": { a: "3" },
      "bij de verwarming #nl1-oy1-radiateur": { a: "1" },
      "op tafel #furniture/table": { a: "2" }
    },
    "tf|Is het waar? Kruis aan.": {
      "Een groot blok ijs smelt langzamer dan een klein blokje.": { a: "waar", w: ["niet waar"] },
      "IJs smelt sneller als het vriest.": { a: "niet waar", w: ["waar"] },
      "Water uit een smeltend ijsblokje is heet.": { a: "niet waar", w: ["waar"] },
      "Op een warme plek smelt ijs snel.": { a: "waar", w: ["niet waar"] },
      "In de koelkast is het warmer dan bij de verwarming.": { a: "niet waar", w: ["waar"] },
      "Elk blokje ijs wordt water als het smelt.": { a: "waar", w: ["niet waar"] }
    },
    "gap|Maak de regel af.": {
      "1| Op een warme plek … het ijs snel. In de … blijft het ijs.": { a: "smelt" },
      "2| Op een warme plek … het ijs snel. In de … blijft het ijs.": { a: "vriezer" },
      "1| Bij de … smelt ijs snel. Daar is het ….": { a: "verwarming" },
      "2| Bij de … smelt ijs snel. Daar is het ….": { a: "warm" },
      "1| IJs wordt … als het warmer wordt. Dat heet ….": { a: "water" },
      "2| IJs wordt … als het warmer wordt. Dat heet ….": { a: "smelten" }
    },
    "ask|Denk na. Kruis aan.": {
      "Wat moet in deze proef overal hetzelfde zijn?": { a: "de grootte van de blokjes", w: ["de plek","de kleur van de tafel"] },
      "Je legt een blokje in de vriezer. Wat gebeurt er?": { a: "Het blijft ijs.", w: ["Het wordt damp.","Het smelt in een minuut."] },
      "Je hakt het ijs in kleine stukjes. Wat gebeurt er?": { a: "Het smelt sneller.", w: ["Het wordt weer één blok.","Het duurt langer."] },
      "Je wikkelt een blokje in een wollen want. Wat doet de want?": { a: "Hij houdt de warmte van de kamer tegen.", w: ["Hij maakt het ijs warm.","Hij drinkt het ijs op."] },
      "Er waait warme lucht langs het ijsblokje. Wat gebeurt er?": { a: "Het smelt sneller.", w: ["Het vriest harder vast.","Het wordt groter."] }
    },
  },
  "G2-690": {
    "sort|Vloeibaar of vast? Kruis aan.": {
      "een steen #nl1-oy1-caillou": { a: "vast", w: ["vloeibaar"] },
      "water #nl1-oy6-verreeau": { a: "vloeibaar", w: ["vast"] },
      "olie #nl1-om-olie": { a: "vloeibaar", w: ["vast"] },
      "een spijker #tools/nail": { a: "vast", w: ["vloeibaar"] },
      "melk #At the Supermarket/milk": { a: "vloeibaar", w: ["vast"] },
      "een houten blok #nl1-oy6-cubebois": { a: "vast", w: ["vloeibaar"] },
      "een waskrijtje #nl1-op-krita": { a: "vast", w: ["vloeibaar"] },
      "limonade #nl1-om-limonade": { a: "vloeibaar", w: ["vast"] }
    },
    "ask|Wat doet het water? Kruis aan.": {
      "Je giet water van een smal glas in een brede bak. Wat verandert er?": { a: "de vorm van het water", w: ["de hoeveelheid water","de kleur van het water"] },
      "Je morst water op een schuine tafel. Waar gaat het heen?": { a: "naar beneden", w: ["omhoog","het blijft liggen"] },
      "Een druppel valt op folie. Hoe ligt hij daar?": { a: "als een bolletje", w: ["als een vierkantje","hij verdwijnt in de folie"] },
      "Je dept water met keukenpapier. Waar gaat het water heen?": { a: "in het papier", w: ["in de tafel","terug in de kraan"] },
      "Je zet een glas water scheef. Hoe staat het water erin?": { a: "recht, net als de tafel", w: ["scheef, net als het glas","als een berg in het midden"] }
    },
    "sort|Zuigt het water op? Kruis aan.": {
      "een spijker #tools/nail": { a: "nee", w: ["ja"] },
      "een theedoek #nl1-oy4-serviettetissu": { a: "ja", w: ["nee"] },
      "een glas #nl1-oy1-verre": { a: "nee", w: ["ja"] },
      "een plastic liniaal #plastiklineal": { a: "nee", w: ["ja"] },
      "een spons #kitchen tools/sponge": { a: "ja", w: ["nee"] },
      "een sok #accessories/sock": { a: "ja", w: ["nee"] }
    },
    "ask|Denk na. Kruis aan.": {
      "Je giet water van een smal glas in een brede bak. Wat verandert er?": { a: "de vorm van het water", w: ["de hoeveelheid water","de kleur van het water"] },
      "Je morst water op een schuine tafel. Waar gaat het heen?": { a: "naar beneden", w: ["omhoog","het blijft liggen"] },
      "Een druppel valt op folie. Hoe ligt hij daar?": { a: "als een bolletje", w: ["als een vierkantje","hij verdwijnt in de folie"] },
      "Je dept water met keukenpapier. Waar gaat het water heen?": { a: "in het papier", w: ["in de tafel","terug in de kraan"] },
      "Je zet een glas water scheef. Hoe staat het water erin?": { a: "recht, net als de tafel", w: ["scheef, net als het glas","als een berg in het midden"] }
    },
  },
  "G2-692": {
    "sort|Mag jij dit zelf pakken? Kruis aan.": {
      "een beker #nl1-ox2-plastmugg": { a: "Dat mag ik.", w: ["Ik vraag het."] },
      "capsules voor de vaatwasser #nl1-oy6-capsules": { a: "Ik vraag het.", w: ["Dat mag ik."] },
      "handzeep #nl1-oy6-savon": { a: "Dat mag ik.", w: ["Ik vraag het."] },
      "water uit de kraan #nl1-oy6-robinet": { a: "Dat mag ik.", w: ["Ik vraag het."] },
      "schoonmaakspray #nl1-oy6-spray": { a: "Ik vraag het.", w: ["Dat mag ik."] },
      "wasmiddel #nl1-oy6-lessive": { a: "Ik vraag het.", w: ["Dat mag ik."] },
      "bleekmiddel #nl1-oy6-javel": { a: "Ik vraag het.", w: ["Dat mag ik."] },
      "ontstopper #nl2-ontstopper": { a: "Ik vraag het.", w: ["Dat mag ik."] },
      "tandpasta #around the house/toothpaste": { a: "Dat mag ik.", w: ["Ik vraag het."] }
    },
    "match|Wat betekent het teken? Trek een lijn.": {
      "#nl1-om-g-vlam": { a: "Brandbaar: blijf weg met vuur." },
      "#nl1-om-g-doodshoofd": { a: "Giftig: levensgevaarlijk als je het inslikt." },
      "#nl1-om-g-bijtend": { a: "Bijtend: het verbrandt je huid en je ogen." }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Er staat een fles zonder etiket in de schuur. Wat doe je?": { a: "Ik laat hem staan en vertel het thuis.", w: ["Ik ruik even wat erin zit.","Ik giet hem leeg in de sloot."] },
      "Je kleine zus heeft een capsule in haar hand. Wat doe je?": { a: "Ik roep meteen een volwassene.", w: ["Ik wacht tot ze hem weglegt.","Ik neem er zelf ook een."] },
      "Er zit schoonmaakspray in je oog. Wat eerst?": { a: "spoelen met veel water en hulp roepen", w: ["hard wrijven met je mouw","je ogen dichtdoen en gaan slapen"] },
      "Waarom giet je bleek nooit in een limonadefles?": { a: "Iemand kan zich vergissen en drinken.", w: ["De fles wordt dan te zwaar.","De fles past dan niet in de kast."] }
    },
  },
  "G2-904": {
    "sort|Wie of wat helpt? Kruis aan.": {
      "Je hebt een klein sneetje in je vinger.": { a: "thuis", w: ["huisarts","tandarts"] },
      "Je hebt één muggenbult.": { a: "thuis", w: ["huisarts","tandarts"] },
      "Je oor doet heel erg pijn.": { a: "huisarts", w: ["thuis","tandarts"] },
      "Er is een stuk van je tand af.": { a: "tandarts", w: ["thuis","huisarts"] },
      "Je hoest al weken.": { a: "huisarts", w: ["thuis","tandarts"] },
      "Je hebt een gaatje in je kies.": { a: "tandarts", w: ["thuis","huisarts"] },
      "De rode plek rond een tekenbeet wordt groter.": { a: "huisarts", w: ["thuis","tandarts"] },
      "Je kies doet pijn bij koud water.": { a: "tandarts", w: ["thuis","huisarts"] },
      "Je hebt een snotneus.": { a: "thuis", w: ["huisarts","tandarts"] },
      "Je hebt al drie dagen hoge koorts.": { a: "huisarts", w: ["thuis","tandarts"] },
      "Je tandvlees is dik en rood.": { a: "tandarts", w: ["thuis","huisarts"] },
      "Je hebt een schaafwond op je knie.": { a: "thuis", w: ["huisarts","tandarts"] }
    },
    "tf|Is het waar? Kruis aan.": {
      "De huisarts mag je alles vragen.": { a: "waar", w: ["niet waar"] },
      "Voor een snotneus bel je 112.": { a: "niet waar", w: ["waar"] },
      "Naar de tandarts ga je pas als je pijn hebt.": { a: "niet waar", w: ["waar"] },
      "De tandarts kijkt of je gaatjes hebt.": { a: "waar", w: ["niet waar"] }
    },
    "steps|Naar de huisarts. Zet op volgorde.": {
      "De huisarts vraagt wat er is.": { a: "3" },
      "Je wacht in de wachtkamer.": { a: "2" },
      "De huisarts onderzoekt je.": { a: "4" },
      "Iemand thuis belt de praktijk voor een afspraak.": { a: "1" }
    },
  },
  "G2-903": {
    "ask|Kijk naar de bakjes. Kruis aan.": {
      "Welke tuinkers is geel en slap?": { a: "die uit de kast", w: ["die van de vensterbank","allebei"] },
      "Welke tuinkers is het langst?": { a: "die uit de kast", w: ["die van de vensterbank","Ze zijn even lang."] },
      "Welke tuinkers is mooi groen?": { a: "die van de vensterbank", w: ["die uit de kast","allebei"] },
      "Welk bakje kreeg het meeste licht?": { a: "dat van de vensterbank", w: ["dat uit de kast","allebei evenveel"] }
    },
    "steps|Hoe doe je de proef? Zet op volgorde.": {
      "Zet één bakje in het licht en één in de kast.": { a: "3" },
      "Leg natte watten in twee bakjes.": { a: "1" },
      "Strooi op elk bakje evenveel zaadjes.": { a: "2" },
      "Vergelijk de plantjes na een week.": { a: "4" }
    },
    "sort|Proef met licht: wat blijft gelijk, wat wordt anders?": {
      "de watten #nl1-om-watten": { a: "gelijk", w: ["anders"] },
      "het licht #weather/sun": { a: "anders", w: ["gelijk"] },
      "het aantal zaadjes #nl1-om-zaadjes": { a: "gelijk", w: ["anders"] },
      "het water #nl1-oy1-arrosoir": { a: "gelijk", w: ["anders"] },
      "de warmte #nl1-oy1-thermo": { a: "gelijk", w: ["anders"] }
    },
    "ask|Denk na. Kruis aan.": {
      "Hoelang groeit tuinkers voor je hem kunt knippen?": { a: "ongeveer een week", w: ["een uur","een jaar"] },
      "Waarom zet je één bakje in de kast?": { a: "Daar komt bijna geen licht.", w: ["Daar groeit het onkruid niet.","Daar krijgt het meer water."] },
      "Waarom geef je allebei evenveel water?": { a: "Dan komt het verschil door het licht.", w: ["Dan groeien ze allebei even hard.","Dan is de gieter snel leeg."] },
      "Wat heeft een zaadje tuinkers altijd nodig om te ontkiemen?": { a: "water", w: ["aarde","zonlicht"] },
      "Je wilt weten wat licht doet. Wat maak je anders bij de twee bakjes?": { a: "alleen het licht", w: ["het licht en het water","alles"] }
    },
  },
  "G2-585": {
    "sort|Houdt het water tegen? Kruis aan.": {
      "een plastic zak #plastikbeutel": { a: "ja", w: ["nee"] },
      "aluminiumfolie #alufolie": { a: "ja", w: ["nee"] },
      "een lapje katoen #nl1-op-tygbit": { a: "nee", w: ["ja"] },
      "een theedoek #nl1-oy4-serviettetissu": { a: "nee", w: ["ja"] },
      "een regenlaars #barnstovel": { a: "ja", w: ["nee"] },
      "een regenjas #clothing/raincoat": { a: "ja", w: ["nee"] },
      "een wollen trui #clothing/sweater": { a: "nee", w: ["ja"] },
      "keukenpapier #nl1-oy6-essuietout": { a: "nee", w: ["ja"] }
    },
    "ask|Lees de tabel. Kruis aan.": {
      "Welk materiaal houdt het meeste water tegen?": { a: "de paraplustof", w: ["het katoen","het keukenpapier"] },
      "Welk materiaal laat de meeste druppels door?": { a: "het keukenpapier", w: ["het katoen","de paraplustof"] }
    },
    "ask|Denk na. Kruis aan.": {
      "Welk materiaal houdt het meeste water tegen?": { a: "de paraplustof", w: ["het katoen","het keukenpapier"] },
      "Welk materiaal laat de meeste druppels door?": { a: "het keukenpapier", w: ["het katoen","de paraplustof"] },
      "Wat moet bij elke test hetzelfde zijn?": { a: "het aantal druppels", w: ["het materiaal","de kleur van de lap"] },
      "Een plank houdt water tegen. Waarom is een paraplu niet van hout?": { a: "Dan is hij zwaar en stijf.", w: ["Dan regent het harder.","Dan is hij te goedkoop."] }
    },
  },
  "G2-701": {
    "pick|Wat heb je nodig voor een wagentje? Kruis er vier aan.": {
      "een emmer #nl1-op-hink": "nee",
      "een as #nl2-asje": "ja",
      "een doosje #nl1-oy6-cartonboite": "ja",
      "een lepel #nl1-oy1-cuilleremetal": "nee",
      "een rietje voor de as #nl2-rietje": "ja",
      "wielen #roue": "ja",
      "een ei #nl2-kippenei": "nee",
      "een sjaal #accessories/scarf": "nee"
    },
    "tf|Is het waar? Kruis aan.": {
      "Een as verbindt twee wielen.": { a: "waar", w: ["niet waar"] },
      "Een wiel moet strak vastgelijmd zitten aan de doos.": { a: "niet waar", w: ["waar"] },
      "Op dik tapijt rolt een wagentje het verst.": { a: "niet waar", w: ["waar"] },
      "Een vierkant wiel rolt het best.": { a: "niet waar", w: ["waar"] },
      "Op een gladde vloer rolt een wagentje ver.": { a: "waar", w: ["niet waar"] },
      "Een rond wiel rolt goed.": { a: "waar", w: ["niet waar"] }
    },
    "ask|Hoe maak je het beter? Kruis aan.": {
      "Het wagentje rijdt een bocht. Wat controleer je?": { a: "of de assen recht zitten", w: ["of de doos mooi is geverfd","of het buiten regent"] },
      "Het wiel schuurt langs de doos. Wat doe je?": { a: "Ik zet het wiel iets verder van de doos.", w: ["Ik plak het wiel vast aan de doos.","Ik maak de doos zwaarder en natter."] },
      "Waarom meet je drie keer?": { a: "Dan weet je het zekerder.", w: ["Dan wordt het wagentje warm en rolt het verder.","Dan is de les sneller voorbij."] },
      "Hoe weet je of een verbetering helpt?": { a: "Ik meet opnieuw, op dezelfde vloer.", w: ["Ik vraag wie het een mooi wagentje vindt.","Ik laat het van een hogere plank rollen."] },
      "Op tapijt rolt het minder ver. Hoe komt dat?": { a: "Het tapijt remt de wielen af.", w: ["Het tapijt duwt de wielen vooruit.","Het wagentje is op tapijt zwaarder."] }
    },
  },
  "G2-694": {
    "sort|Spaar je water of stroom? Kruis aan.": {
      "regenwater voor de planten #regentonne": { a: "water", w: ["stroom"] },
      "het licht uitdoen #taklampa": { a: "stroom", w: ["water"] },
      "de tv helemaal uitzetten #around the house/television": { a: "stroom", w: ["water"] },
      "de kraan goed dichtdraaien #wasserhahn-zudrehen": { a: "water", w: ["stroom"] },
      "de computer uitzetten #classroom/computer": { a: "stroom", w: ["water"] },
      "korter douchen #dusche": { a: "water", w: ["stroom"] },
      "de kleine knop van de wc #spueltaste-klein": { a: "water", w: ["stroom"] }
    },
    "tf|Is dat zuinig? Kruis aan.": {
      "De lampen aan als de zon schijnt.": { a: "nee", w: ["ja"] },
      "Een trui aandoen als je het koud hebt.": { a: "ja", w: ["nee"] },
      "De kraan dicht bij het tandenpoetsen.": { a: "ja", w: ["nee"] },
      "Elke dag een uur onder de douche.": { a: "nee", w: ["ja"] },
      "De was buiten drogen.": { a: "ja", w: ["nee"] },
      "De koelkast een uur open laten.": { a: "nee", w: ["ja"] }
    },
    "match|Welke oplossing past erbij? Trek een lijn.": {
      "De verwarming staat hoog en het raam is open.": { a: "Kies: frisse lucht of warmte, maar niet samen." },
      "Het licht brandt in een lege kamer.": { a: "Doe het uit als je weggaat." },
      "De kraan loopt tijdens het tandenpoetsen.": { a: "Draai hem dicht en open hem weer bij het spoelen." },
      "Je doucht een kwartier.": { a: "Zet een zandloper van vijf minuten neer." },
      "De koelkast staat open terwijl je nadenkt.": { a: "Bedenk eerst wat je wilt pakken." }
    },
    "letters|Reken uit.": {
      "Mila douchte altijd 10 minuten. Nu doucht ze 5 minuten. Hoeveel minuten is dat korter?": { a: "5" },
      "Mila douchte altijd 9 minuten. Nu doucht ze 4 minuten. Hoeveel minuten is dat korter?": { a: "5" },
      "Mila douchte altijd 8 minuten. Nu doucht ze 5 minuten. Hoeveel minuten is dat korter?": { a: "3" },
      "Mila douchte altijd 12 minuten. Nu doucht ze 6 minuten. Hoeveel minuten is dat korter?": { a: "6" },
      "Mila douchte altijd 10 minuten. Nu doucht ze 4 minuten. Hoeveel minuten is dat korter?": { a: "6" }
    },
  },
  "G2-811": {
    "tf|Is het vriendelijk? Kruis aan.": {
      "Kom, ik help je met opruimen.": { a: "ja", w: ["nee"] },
      "Wat een stomme trui.": { a: "nee", w: ["ja"] },
      "Fijn dat je er weer bent.": { a: "ja", w: ["nee"] },
      "Wat knap dat je het nog eens probeert.": { a: "ja", w: ["nee"] },
      "Haha, je hebt het fout.": { a: "nee", w: ["ja"] },
      "Met jou wil niemand spelen.": { a: "nee", w: ["ja"] },
      "Ga weg, wij waren hier eerst.": { a: "nee", w: ["ja"] },
      "Je mag met ons meedoen.": { a: "ja", w: ["nee"] },
      "Wat rot voor je, ik blijf bij je.": { a: "ja", w: ["nee"] },
      "Jij kunt ook niks.": { a: "nee", w: ["ja"] }
    },
    "match|Wat zeg je tegen jezelf? Trek een lijn.": {
      "Mijn tekening is mislukt.": { a: "Ik pak een nieuw vel papier en probeer het nog eens." },
      "Ik was onaardig tegen mijn zus.": { a: "Ik zeg sorry en doe het anders." },
      "Ik kan nog niet zo goed schaatsen.": { a: "Elke keer val ik minder vaak." },
      "Ik durf mijn spreekbeurt niet te houden.": { a: "Spannend, maar ik heb goed geoefend." },
      "Ik had drie woorden fout in het dictee.": { a: "Die schrijf ik nog een paar keer op." }
    },
  },
  "G2-680": {
    "order|Hoe gaat de busreis? Zet op volgorde.": {
      "Je drukt op de stopknop. #nl2-stopknop": { a: "4" },
      "Je houdt je goed vast. #im-bus-festhalten": { a: "3" },
      "Je wacht bij de halte. #nl2-halte": { a: "1" },
      "Je stapt in en checkt in. #nl2-incheck": { a: "2" }
    },
    "tf|Is het veilig? Kruis aan.": {
      "Je staat pas op als de bus stilstaat.": { a: "ja", w: ["nee"] },
      "Je rent achter een rijdende bus aan.": { a: "nee", w: ["ja"] },
      "Je duwt om als eerste binnen te zijn.": { a: "nee", w: ["ja"] },
      "Eerst laat je mensen uitstappen.": { a: "ja", w: ["nee"] },
      "Je steekt vlak voor de bus over.": { a: "nee", w: ["ja"] },
      "Je steekt pas over als de bus weg is.": { a: "ja", w: ["nee"] },
      "In de bus houd je je vast.": { a: "ja", w: ["nee"] },
      "Je hangt uit het raam.": { a: "nee", w: ["ja"] }
    },
    "steps|Hoe gaat de busreis? Zet op volgorde.": {
      "Je wacht op de stoep, een grote stap van de rand.": { a: "1" },
      "Je wacht tot de bus weg is en steekt over.": { a: "6" },
      "Je checkt uit en stapt uit.": { a: "5" },
      "Je drukt op de stopknop.": { a: "4" },
      "Je checkt in.": { a: "3" },
      "Je stapt voorin in.": { a: "2" }
    },
    "letters|Reken uit.": {
      "De zwemles begint om 8.30 uur. Hoeveel minuten heb je nog als de bus aankomt?": { a: "5" },
      "De zwemles begint om 9.35 uur. Hoeveel minuten heb je nog als de bus aankomt?": { a: "10" },
      "De zwemles begint om 14.45 uur. Hoeveel minuten heb je nog als de bus aankomt?": { a: "5" },
      "De zwemles begint om 10.50 uur. Hoeveel minuten heb je nog als de bus aankomt?": { a: "15" },
      "De zwemles begint om 14.00 uur. Hoeveel minuten heb je nog als de bus aankomt?": { a: "10" }
    },
  },
  "G2-810": {
    "tf|Doet een goede vriend dit? Kruis aan.": {
      "Een vriend dwingt je om iets te doen.": { a: "nee", w: ["ja"] },
      "Een vriend gunt je ook andere vrienden.": { a: "ja", w: ["nee"] },
      "Een vriend luistert naar je.": { a: "ja", w: ["nee"] },
      "Een vriend bepaalt met wie jij mag spelen.": { a: "nee", w: ["ja"] },
      "Een vriend helpt je als je valt.": { a: "ja", w: ["nee"] },
      "Een vriend lacht je uit.": { a: "nee", w: ["ja"] },
      "Een vriend vertelt jouw geheim door.": { a: "nee", w: ["ja"] },
      "Een vriend is eerlijk tegen je.": { a: "ja", w: ["nee"] },
      "Een vriend mag ook een keer nee zeggen.": { a: "ja", w: ["nee"] },
      "Een vriend is aardig als hij snoep krijgt.": { a: "nee", w: ["ja"] }
    },
    "match|Hoe maak je het goed? Trek een lijn.": {
      "Ik heb je potlood gebroken.": { a: "Je mag er een van mij houden." },
      "Ik heb je buitengesloten.": { a: "Doe je nu met ons mee?" },
      "Ik heb je toren omgegooid.": { a: "Ik help je om hem weer op te bouwen." },
      "Ik heb je uitgescholden.": { a: "Ik noem je voortaan bij je echte naam." }
    },
    "steps|Ruzie! Hoe lossen jullie het op? Zet op volgorde.": {
      "Stop en word eerst rustig.": { a: "1" },
      "Vertel om de beurt wat er is gebeurd.": { a: "2" },
      "Speel weer samen verder.": { a: "4" },
      "Bedenk samen een oplossing.": { a: "3" }
    },
  },
  "G2-815": {
    "sort|Fijn of naar geheim? Kruis aan.": {
      "Iemand doet mij pijn en zegt: niet vertellen.": { a: "naar", w: ["fijn"] },
      "Wat papa voor zijn verjaardag krijgt.": { a: "fijn", w: ["naar"] },
      "Iemand raakt mij aan en ik wil dat niet.": { a: "naar", w: ["fijn"] },
      "Een groot kind pakt mijn eten af en zegt: mondje dicht.": { a: "naar", w: ["fijn"] },
      "De tekening die ik voor mama heb verstopt.": { a: "fijn", w: ["naar"] },
      "De taart die we oma gaan brengen.": { a: "fijn", w: ["naar"] },
      "Het liedje dat we voor de juf oefenen.": { a: "fijn", w: ["naar"] },
      "Iemand laat mij enge filmpjes zien.": { a: "naar", w: ["fijn"] }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Je hebt iets verteld, maar de volwassene had geen tijd. Wat doe je?": { a: "Ik vertel het aan mijn tweede persoon.", w: ["Ik vertel het nooit meer aan iemand.","Ik denk dat het mijn schuld is."] },
      "Je hebt beloofd dat je niets zegt, maar je slaapt er slecht van. Wat mag je?": { a: "het toch vertellen", w: ["niets zeggen","het pas zeggen als je groot bent"] },
      "Je weet niemand om het aan te vertellen. Wat kun je doen?": { a: "de Kindertelefoon bellen", w: ["wachten tot het vanzelf overgaat","het in mijn eentje oplossen"] },
      "Iemand zegt: “Als je het vertelt, word ik heel boos.” Wat doe je?": { a: "Ik vertel het toch aan iemand die ik vertrouw.", w: ["Ik zeg er tegen niemand meer iets over.","Ik wacht tot diegene het zelf vertelt."] },
      "Hoe merk je vaak dat een geheim naar is?": { a: "Je krijgt er buikpijn van.", w: ["Je moet er steeds om lachen.","Het duurt maar één dag."] }
    },
  },
  "G2-911": {
    "sort|Wanneer is het? Kruis aan.": {
      "Morgen ga ik zwemmen.": { a: "later", w: ["vroeger","nu"] },
      "Oma ging te voet naar school.": { a: "vroeger", w: ["nu","later"] },
      "Vandaag schrijf ik op dit blad.": { a: "nu", w: ["vroeger","later"] },
      "Ik zit in groep 4.": { a: "nu", w: ["vroeger","later"] },
      "Volgend jaar zit ik in groep 5.": { a: "later", w: ["vroeger","nu"] },
      "Gisteren regende het.": { a: "vroeger", w: ["nu","later"] },
      "Straks gaan we naar huis.": { a: "later", w: ["vroeger","nu"] },
      "Ik lees deze zin.": { a: "nu", w: ["vroeger","later"] },
      "Ik lag in de wieg.": { a: "vroeger", w: ["nu","later"] },
      "Als ik groot ben, word ik kok.": { a: "later", w: ["vroeger","nu"] },
      "Ik leerde lopen.": { a: "vroeger", w: ["nu","later"] }
    },
    "sort|Bij welke tijd hoort het woord? Kruis aan.": {
      "toen": { a: "vroeger", w: ["nu","later"] },
      "vorige week": { a: "vroeger", w: ["nu","later"] },
      "op dit moment": { a: "nu", w: ["vroeger","later"] },
      "over een jaar": { a: "later", w: ["vroeger","nu"] },
      "lang geleden": { a: "vroeger", w: ["nu","later"] },
      "vandaag": { a: "nu", w: ["vroeger","later"] },
      "gisteren": { a: "vroeger", w: ["nu","later"] },
      "volgende week": { a: "later", w: ["vroeger","nu"] },
      "in deze minuut": { a: "nu", w: ["vroeger","later"] },
      "straks": { a: "later", w: ["vroeger","nu"] },
      "morgen": { a: "later", w: ["vroeger","nu"] }
    },
    "gap|Vul in: verleden, heden of toekomst.": {
      "1| Wat gisteren gebeurde, is het …. Wat morgen komt, is de ….": { a: "verleden" },
      "2| Wat gisteren gebeurde, is het …. Wat morgen komt, is de ….": { a: "toekomst" },
      "1| Wat nu gebeurt, is het …. Wat lang geleden was, is het ….": { a: "heden" },
      "2| Wat nu gebeurt, is het …. Wat lang geleden was, is het ….": { a: "verleden" },
      "1| Volgend jaar hoort bij de …. Vandaag hoort bij het ….": { a: "toekomst" },
      "2| Volgend jaar hoort bij de …. Vandaag hoort bij het ….": { a: "heden" },
      "1| Toen oma klein was, dat is het …. Als ik groot ben, dat is de ….": { a: "verleden" },
      "2| Toen oma klein was, dat is het …. Als ik groot ben, dat is de ….": { a: "toekomst" },
      "1| Op dit moment lees ik: dat is het …. Morgen ga ik fietsen: dat is de ….": { a: "heden" },
      "2| Op dit moment lees ik: dat is het …. Morgen ga ik fietsen: dat is de ….": { a: "toekomst" }
    },
  },
  "G2-754": {
    "order|Van vroeger naar nu. Zet op volgorde.": {
      "Mensen betalen met guldens. #nl2-gulden": { a: "3" },
      "De Romeinen betalen met munten. #silvermynt": { a: "2" },
      "Mensen pinnen met een pas in euro’s. #nl2-pinnen": { a: "4" },
      "Mensen ruilen spullen. #byteshandel": { a: "1" }
    },
    "tf|Is het waar? Kruis aan.": {
      "De euro is ouder dan de gulden.": { a: "niet waar", w: ["waar"] },
      "Vroeger betaalde je in Nederland met de gulden.": { a: "waar", w: ["niet waar"] },
      "Met een pas betaal je zonder munten.": { a: "waar", w: ["niet waar"] },
      "Een geldautomaat maakt zelf nieuw geld.": { a: "niet waar", w: ["waar"] },
      "In 2002 kwamen de munten en briefjes van de euro.": { a: "waar", w: ["niet waar"] },
      "Een briefje van vijf is groter dan een briefje van vijftig.": { a: "niet waar", w: ["waar"] },
      "Munten zijn jonger dan de telefoon.": { a: "niet waar", w: ["waar"] },
      "Op een bankrekening staat geld.": { a: "waar", w: ["niet waar"] }
    },
    "ask|Denk na. Kruis aan.": {
      "Jij hebt een appel en wilt een pen. De ander wil geen appel. Wat is het probleem?": { a: "Ruilen lukt niet.", w: ["De appel is te klein.","De pen is al gebruikt."] },
      "Waarom is geld handig?": { a: "Iedereen neemt het aan.", w: ["Je kunt er veel van krijgen.","Het is mooi om te zien."] },
      "Je pint in de winkel. Waar komt het geld vandaan?": { a: "van je bankrekening", w: ["uit de kassa","uit het apparaat, dat maakt het zelf"] },
      "Wat doet een bank?": { a: "Die bewaart geld voor mensen.", w: ["Die maakt meubels voor de winkel.","Die geeft iedereen geld cadeau."] },
      "Je wilt een step van 60 euro. Je hebt nu 35 euro. Wat is slim?": { a: "verder sparen", w: ["de step meteen meenemen","het geld weggeven"] }
    },
    "gap|Vul in.": {
      "1| Je bewaart munten in een …. Je kunt ook geld op de … zetten.": { a: "portemonnee" },
      "2| Je bewaart munten in een …. Je kunt ook geld op de … zetten.": { a: "bank" },
      "1| Voor de euro hadden we de …. Nu betaal je vaak met een ….": { a: "gulden" },
      "2| Voor de euro hadden we de …. Nu betaal je vaak met een ….": { a: "pas" },
      "1| In 2002 kwam de …. Daarvoor betaalden we met de ….": { a: "euro" },
      "2| In 2002 kwam de …. Daarvoor betaalden we met de ….": { a: "gulden" },
      "1| Een pas gebruik je om te …. Het geld gaat van je ….": { a: "pinnen" },
      "2| Een pas gebruik je om te …. Het geld gaat van je ….": { a: "bankrekening" },
      "1| Op een munt staat een …. Zo weet je hoeveel hij … is.": { a: "getal" },
      "2| Op een munt staat een …. Zo weet je hoeveel hij … is.": { a: "waard" }
    },
  },
  "G2-679": {
    "match|Hoe heet dit huis? Trek een lijn.": {
      "#nl2-woonboot": { a: "een woonboot" },
      "#nl1-oy6-hab-tour": { a: "een flat" },
      "#nl1-oy6-hab-ferme": { a: "een boerderij" },
      "#nl1-om-rijtjeshuis": { a: "een rijtjeshuis" },
      "#nl1-oy6-hab-pavillon": { a: "een vrijstaand huis" }
    },
    "sort|Past dit het best bij een stad of een dorp? Kruis aan.": {
      "Er is een groot ziekenhuis.": { a: "stad", w: ["dorp"] },
      "Bijna iedereen kent elkaar.": { a: "dorp", w: ["stad"] },
      "De trekker rijdt door de straat.": { a: "dorp", w: ["stad"] },
      "Er rijden trams en veel bussen.": { a: "stad", w: ["dorp"] },
      "Achter ons huis liggen weilanden.": { a: "dorp", w: ["stad"] },
      "Er zijn heel veel winkels.": { a: "stad", w: ["dorp"] },
      "Er staan hoge flats.": { a: "stad", w: ["dorp"] },
      "Er is één kleine winkel.": { a: "dorp", w: ["stad"] }
    },
    "match|Waar wil dit kind wonen? Trek een lijn.": {
      "Ik wil heel hoog wonen en ver kijken.": { a: "boven in een flat" },
      "Ik wil op het water wonen.": { a: "op een woonboot" },
      "Ik wil ’s nachts de uilen horen.": { a: "aan de rand van het bos" },
      "Ik wil een schaap in mijn wei.": { a: "op een boerderij" }
    },
  },
  "G2-590": {
    "ask|Kijk naar de streepjes en denk na. Kruis aan.": {
      "In welk werelddeel ligt Nederland?": { a: "Europa", w: ["Afrika","Azië"] },
      "Wat kwam het vaakst onder de vinger?": { a: "water", w: ["land","allebei even vaak"] }
    },
    "match|Bij welk werelddeel staat de rode stip? Trek een lijn.": {
      "#nl1-oy1-gEurope": { a: "Europa" },
      "#nl1-oy1-gAmS": { a: "Zuid-Amerika" },
      "#nl1-oy1-gAfrique": { a: "Afrika" },
      "#nl1-oy1-gAsieP": { a: "Azië" },
      "#nl1-oy1-gAustr": { a: "Australië" }
    },
    "sort|Werelddeel of land? Kruis aan.": {
      "Zuid-Amerika": { a: "werelddeel", w: ["land"] },
      "Azië": { a: "werelddeel", w: ["land"] },
      "België": { a: "land", w: ["werelddeel"] },
      "Nederland": { a: "land", w: ["werelddeel"] },
      "Afrika": { a: "werelddeel", w: ["land"] },
      "Japan": { a: "land", w: ["werelddeel"] },
      "Antarctica": { a: "werelddeel", w: ["land"] },
      "Europa": { a: "werelddeel", w: ["land"] },
      "Suriname": { a: "land", w: ["werelddeel"] }
    },
    "ask|Denk na. Kruis aan.": {
      "In welk werelddeel ligt Nederland?": { a: "Europa", w: ["Afrika","Azië"] },
      "Welke oceaan is het grootst?": { a: "de Stille Oceaan", w: ["de Atlantische Oceaan","de Indische Oceaan"] },
      "Welk werelddeel is bijna helemaal met ijs bedekt?": { a: "Antarctica", w: ["Afrika","Zuid-Amerika"] },
      "Welk werelddeel is het grootst?": { a: "Azië", w: ["Europa","Australië"] }
    },
  },
  "G2-627": {
    "sort|Gereedschap of vaardigheid? Kruis aan.": {
      "goed luisteren": { a: "vaardigheid", w: ["gereedschap"] },
      "zwemmen": { a: "vaardigheid", w: ["gereedschap"] },
      "een zaag": { a: "gereedschap", w: ["vaardigheid"] },
      "een som uitrekenen": { a: "vaardigheid", w: ["gereedschap"] },
      "een hamer": { a: "gereedschap", w: ["vaardigheid"] },
      "een schaar": { a: "gereedschap", w: ["vaardigheid"] },
      "rustig blijven": { a: "vaardigheid", w: ["gereedschap"] },
      "haren knippen": { a: "vaardigheid", w: ["gereedschap"] },
      "een liniaal": { a: "gereedschap", w: ["vaardigheid"] },
      "een garde": { a: "gereedschap", w: ["vaardigheid"] },
      "noten lezen": { a: "vaardigheid", w: ["gereedschap"] }
    },
    "match|Wat moet deze persoon kunnen? Trek een lijn.": {
      "de tandarts": { a: "heel voorzichtig in een mond werken" },
      "de zwemjuf": { a: "goed opletten en iemand uit het water halen" },
      "de timmerman of timmervrouw": { a: "precies meten en zagen" },
      "de kok": { a: "groente snijden en proeven" },
      "de muzikant": { a: "noten lezen en veel oefenen" }
    },
  },
  "G2-677": {
    "tf|Wil iemand hier iets verkopen? Kruis aan.": {
      "Een poster: “Koop nu Zoef-schoenen!”": { a: "ja", w: ["nee"] },
      "Een brief van school over de sportdag.": { a: "nee", w: ["ja"] },
      "Een boek over dinosaurussen uit de bieb.": { a: "nee", w: ["ja"] },
      "Een folder met aanbiedingen in de bus.": { a: "ja", w: ["nee"] },
      "Een bord: “Pas op, spelende kinderen.”": { a: "nee", w: ["ja"] },
      "Een vlogger krijgt geld om limonade te laten zien.": { a: "ja", w: ["nee"] },
      "De weersverwachting in de krant.": { a: "nee", w: ["ja"] },
      "Een filmpje voor een spel dat je kunt kopen.": { a: "ja", w: ["nee"] }
    },
    "ask|Denk na. Kruis aan.": {
      "Wie betaalt voor een reclame?": { a: "het bedrijf dat iets wil verkopen", w: ["de brandweer","de kinderen op de foto"] },
      "Wat vertelt een reclame meestal niet?": { a: "wat er minder goed aan is", w: ["hoe het heet","dat het leuk is"] },
      "Je ziet een mooie reclame. Wat doe je eerst?": { a: "nadenken of ik het nodig heb", w: ["meteen op kopen drukken","huilen tot ik het krijg"] }
    },
    "tf|Is dit reclame? Kruis aan.": {
      "Een brief van school over de sportdag.": { a: "nee", w: ["ja"] },
      "De weersverwachting in de krant.": { a: "nee", w: ["ja"] },
      "Een folder met aanbiedingen in de bus.": { a: "ja", w: ["nee"] },
      "Een bord: “Pas op, spelende kinderen.”": { a: "nee", w: ["ja"] },
      "Een filmpje voor een spel dat je kunt kopen.": { a: "ja", w: ["nee"] },
      "Een boek over dinosaurussen uit de bieb.": { a: "nee", w: ["ja"] },
      "Een poster: “Koop nu Zoef-schoenen!”": { a: "ja", w: ["nee"] },
      "Een vlogger krijgt geld om limonade te laten zien.": { a: "ja", w: ["nee"] }
    },
    "match|Waarom werkt deze truc? Trek een lijn.": {
      "Een beroemde voetballer lacht erbij.": { a: "Je wilt zijn zoals iemand die je bewondert." },
      "Een vrolijk liedje dat blijft hangen.": { a: "Je onthoudt de naam vanzelf." },
      "“Met een gratis sticker!”": { a: "Je krijgt er iets kleins bij." },
      "“Alleen vandaag!”": { a: "Je moet snel beslissen." },
      "“Iedereen heeft er al een.”": { a: "Je bent bang dat je er niet bij hoort." }
    },
  },
  "G2-685": {
    "steps|Hoe gaat een ontruiming? Zet op volgorde.": {
      "Het alarm gaat.": { a: "1" },
      "We laten alles liggen.": { a: "2" },
      "We gaan naar de verzamelplaats.": { a: "4" },
      "We lopen in de rij naar buiten.": { a: "3" },
      "De juf of meester leest de namen op.": { a: "5" }
    },
    "match|Wat betekent het bord? Trek een lijn.": {
      "#nl2-blusser": { a: "Hier hangt de brandblusser." },
      "#nl2-verzamelplaats": { a: "Hier wachten we met elkaar." },
      "#nl2-nooduitgang": { a: "Hier is de uitgang." }
    },
    "tf|Is dat goed bij een ontruiming? Kruis aan.": {
      "Ik loop rustig achter de ander aan.": { a: "ja", w: ["nee"] },
      "Ik verstop me op de wc.": { a: "nee", w: ["ja"] },
      "Ik zeg het als ik iemand mis.": { a: "ja", w: ["nee"] },
      "Ik ren naar voren.": { a: "nee", w: ["ja"] },
      "Ik loop terug om te kijken.": { a: "nee", w: ["ja"] },
      "Ik laat mijn tas liggen.": { a: "ja", w: ["nee"] },
      "Ik ga alleen naar huis.": { a: "nee", w: ["ja"] },
      "Ik blijf bij mijn groep.": { a: "ja", w: ["nee"] },
      "Ik haal eerst mijn jas uit de gang.": { a: "nee", w: ["ja"] },
      "Ik luister naar de juf of meester.": { a: "ja", w: ["nee"] }
    },
  },
  "G2-417": {
    "steps|Ons schooljaar. Zet op volgorde.": {
      "Het schooljaar begint.": { a: "1" },
      "De blaadjes vallen van de bomen.": { a: "2" },
      "De zomervakantie begint.": { a: "5" },
      "We vieren Kerst op school.": { a: "3" },
      "Het is herfstvakantie.": { a: "2" },
      "We doen mee aan de Koningsspelen.": { a: "4" },
      "Het is kerstvakantie.": { a: "3" },
      "De tulpen bloeien.": { a: "4" },
      "De kinderen lopen met lampionnen.": { a: "2" }
    },
  },
  "G2-118": {
    "tf|Is het veilig? Kruis aan.": {
      "Samen met een volwassene gaan zwemmen.": { a: "ja", w: ["nee"] },
      "Rennen op de natte rand van het zwembad.": { a: "nee", w: ["ja"] },
      "Bij onweer het water uitgaan.": { a: "ja", w: ["nee"] },
      "Alleen gaan zwemmen in de sloot.": { a: "nee", w: ["ja"] },
      "Ver de zee in zwemmen achter een bal aan.": { a: "nee", w: ["ja"] },
      "Een zwemvest dragen op een boot.": { a: "ja", w: ["nee"] },
      "Je vriend onder water duwen.": { a: "nee", w: ["ja"] },
      "Zwemmen waar de reddingsbrigade kijkt.": { a: "ja", w: ["nee"] },
      "Van een brug springen.": { a: "nee", w: ["ja"] },
      "Eerst voelen hoe koud het water is.": { a: "ja", w: ["nee"] }
    },
    "match|Wat betekent de vlag op het strand? Trek een lijn.": {
      "#nl2-v-rood": { a: "Verboden te zwemmen." },
      "#nl2-v-geel": { a: "Gevaarlijk: blijf aan de kant." },
      "#nl2-v-roodgeel": { a: "Hier kijkt de reddingsbrigade." }
    },
    "letters|Een kind valt in het water. Wat doe je? Nummer van 1 tot 4.": {
      "Trek hem naar de kant.": { a: "3" },
      "Houd hem warm tot er hulp is.": { a: "4" },
      "Roep zo hard je kunt om hulp.": { a: "1" },
      "Ga op je buik liggen en reik een stok aan.": { a: "2" }
    },
    "ask|Wat doe je? Kruis aan.": {
      "De rode vlag hangt op het strand. Wat doe je?": { a: "Ik blijf uit het water.", w: ["Ik ga tot mijn nek de zee in.","Ik zwem extra ver."] },
      "Je kunt je ouders niet vinden op het strand. Wat doe je?": { a: "Ik ga naar de post van de reddingsbrigade.", w: ["Ik zoek ze in zee.","Ik loop een heel stuk door de duinen naar de parkeerplaats."] },
      "Je bent moe in het diepe bad. Wat doe je?": { a: "Ik ga op mijn rug drijven en roep.", w: ["Ik zwem nog drie banen.","Ik duik naar de bodem."] },
      "Jullie zwemmen in het meer en het begint te onweren. Wat doen jullie?": { a: "We gaan meteen uit het water.", w: ["We zwemmen snel naar het midden.","We gaan onder een boom staan."] },
      "Je wilt zwemmen in een plas die je niet kent. Wat doe je eerst?": { a: "Ik vraag het aan een volwassene.", w: ["Ik duik erin om te voelen hoe diep het is.","Ik ga alleen een klein stukje."] },
      "Je ziet een kind in de sloot vallen. Wat doe je het eerst?": { a: "Ik roep om hulp.", w: ["Ik spring erin.","Ik loop naar huis en vertel het bij het avondeten."] }
    },
  },
  "G2-122": {
    "sort|Is het 4 mei of 5 mei? Kruis aan.": {
      "De vlag hangt in top. #nl2-vlagtop": { a: "5 mei", w: ["4 mei"] },
      "Mensen leggen bloemen bij het monument. #nl2-bloemen": { a: "4 mei", w: ["5 mei"] },
      "De vlag hangt halfstok. #nl2-halfstok": { a: "4 mei", w: ["5 mei"] },
      "We zijn twee minuten stil. #nl2-stil": { a: "4 mei", w: ["5 mei"] },
      "Mensen eten samen en vieren dat ze vrij zijn. #nl2-vrijeten": { a: "5 mei", w: ["4 mei"] },
      "Er is muziek in het park. #nl2-muziek": { a: "5 mei", w: ["4 mei"] }
    },
    "ask|Wat staat er in de tekst? Kruis aan.": {
      "Waarom zijn we op 4 mei stil?": { a: "om te denken aan mensen die door oorlog zijn gestorven", w: ["omdat iedereen dan slaapt","omdat de koning jarig is"] },
      "Hoe laat zijn we op 4 mei stil?": { a: "om acht uur ’s avonds", w: ["om acht uur ’s ochtends","om twaalf uur ’s middags"] },
      "Wat vieren we op 5 mei?": { a: "dat we vrij zijn", w: ["dat de zomer begint","dat het nieuwe jaar begint"] },
      "Wat mochten mensen in de oorlog niet?": { a: "zeggen wat ze dachten", w: ["brood eten","in een bed slapen"] }
    },
    "letters|De avond van 4 mei. Nummer van 1 tot 4.": {
      "Daarna klinkt het Wilhelmus.": { a: "4" },
      "Iedereen is twee minuten stil.": { a: "3" },
      "Het wordt acht uur.": { a: "2" },
      "De mensen komen bij het monument.": { a: "1" }
    },
  },
};
