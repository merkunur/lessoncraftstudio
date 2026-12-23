/**
 * _nl-world-1-facts.js: the right answer (a) and the wrong answers (w) of every question of batch nl-world-1 that a drawing or
 * a table on the page does not decide, read row by row by the author. qa/verify-nl-world-1.js compares each printed page
 * with it; a row or an answer that is not here fails. Picture names stand behind #: another picture beside a word fails too.
 */
'use strict';
module.exports = {
  "G1-753": {
    "tf|Slaapt het dier de hele winter? Kruis aan.": {
      "de vleermuis #animals/bat": { a: "slaapt", w: ["is wakker"] },
      "de koolmees #talgoxe": { a: "is wakker", w: ["slaapt"] },
      "de egel #forest creatures/hedgehog": { a: "slaapt", w: ["is wakker"] },
      "de kikker #forest creatures/frog": { a: "slaapt", w: ["is wakker"] },
      "de haas #hare": { a: "is wakker", w: ["slaapt"] },
      "de vos #forest creatures/fox": { a: "is wakker", w: ["slaapt"] },
      "de merel #amsel": { a: "is wakker", w: ["slaapt"] },
      "de eekhoorn #ekorre": { a: "is wakker", w: ["slaapt"] }
    },
    "sort|Wat doet het dier in de winter? Kruis aan.": {
      "de huisjesslak #forest creatures/snail": { a: "slaapt", w: ["blijft wakker","gaat weg"] },
      "de vleermuis #animals/bat": { a: "slaapt", w: ["blijft wakker","gaat weg"] },
      "de haas #hare": { a: "blijft wakker", w: ["slaapt","gaat weg"] },
      "de gierzwaluw #tornseglare": { a: "gaat weg", w: ["slaapt","blijft wakker"] },
      "de merel #amsel": { a: "blijft wakker", w: ["slaapt","gaat weg"] },
      "de boerenzwaluw #nl1-op-svala": { a: "gaat weg", w: ["slaapt","blijft wakker"] },
      "de kikker #forest creatures/frog": { a: "slaapt", w: ["blijft wakker","gaat weg"] },
      "de egel #forest creatures/hedgehog": { a: "slaapt", w: ["blijft wakker","gaat weg"] },
      "de koolmees #talgoxe": { a: "blijft wakker", w: ["slaapt","gaat weg"] },
      "de koekoek #kuckuck": { a: "gaat weg", w: ["slaapt","blijft wakker"] },
      "de eekhoorn #ekorre": { a: "blijft wakker", w: ["slaapt","gaat weg"] },
      "de vos #forest creatures/fox": { a: "blijft wakker", w: ["slaapt","gaat weg"] }
    },
    "ask|Lees en kruis aan.": {
      "Waarom gaat de zwaluw weg?": { a: "In de winter zijn hier weinig insecten.", w: ["Hij vindt sneeuw niet mooi.","Hier zijn dan te veel vogels."] },
      "Hoe slaapt de egel in de winter?": { a: "Opgerold in een nest van bladeren.", w: ["Boven op een tak.","Onder water."] },
      "Wat eet de eekhoorn in de winter?": { a: "Noten die hij heeft bewaard.", w: ["Verse aardbeien.","Muggen."] },
      "Hoe hangt de vleermuis als hij slaapt?": { a: "Met zijn kop naar beneden.", w: ["Op één poot in het water.","Plat op de grond."] }
    },
  },
  "G2-909": {
    "tf|Is dit eerlijk testen? Kruis aan.": {
      "We testen elk vlot drie keer.": { a: "eerlijk", w: ["niet eerlijk"] },
      "We testen vlot A in water en vlot B op tafel.": { a: "niet eerlijk", w: ["eerlijk"] },
      "We tellen alleen bij vlot A.": { a: "niet eerlijk", w: ["eerlijk"] },
      "We leggen de munten steeds zacht neer.": { a: "eerlijk", w: ["niet eerlijk"] },
      "Vlot A krijgt munten, vlot B krijgt stenen.": { a: "niet eerlijk", w: ["eerlijk"] },
      "We nemen voor beide vlotten dezelfde munten.": { a: "eerlijk", w: ["niet eerlijk"] },
      "We testen in dezelfde bak water.": { a: "eerlijk", w: ["niet eerlijk"] },
      "We gooien de munten op vlot B, maar leggen ze zacht op vlot A.": { a: "niet eerlijk", w: ["eerlijk"] }
    },
  },
  "K-712": {
    "tf|Doet het kind het goed? Kruis aan.": {
      "Ze delen de spullen. #delar": { a: "ja", w: ["nee"] },
      "Dit kind rent op de gang. #nl1-sy6-couloircourt": { a: "nee", w: ["ja"] },
      "Dit kind laat de stiften liggen. #nl1-sy6-feutresparterre": { a: "nee", w: ["ja"] },
      "Dit kind steekt een hand op. #handupp": { a: "ja", w: ["nee"] },
      "Ze praten door elkaar. #nl1-sy6-parlenttous": { a: "nee", w: ["ja"] },
      "Dit kind ruimt op. #nl1-sy6-range-caisse": { a: "ja", w: ["nee"] },
      "Ze lopen rustig op de gang. #nl1-sy6-couloir": { a: "ja", w: ["nee"] },
      "Dit kind gooit met een boek. #kastar": { a: "nee", w: ["ja"] },
      "Ze staan netjes in de rij. #nl1-sy6-doublefile": { a: "ja", w: ["nee"] },
      "Dit kind duwt een ander. #knuffar": { a: "nee", w: ["ja"] }
    },
    "ask|Welke regel helpt? Kruis aan.": {
      "Iemand vertelt in de kring. Welke regel helpt?": { a: "We luisteren naar elkaar.", w: ["We wassen onze handen.","We ruimen de verf op."] },
      "Er liggen potloden op de grond. Welke regel helpt?": { a: "We ruimen samen op.", w: ["We steken onze hand op.","We praten om de beurt."] },
      "Je moet naar de wc, langs een andere klas. Welke regel helpt?": { a: "We lopen rustig op de gang.", w: ["We delen de lijm.","We ruimen de blokken op."] },
      "Twee kinderen willen tegelijk iets zeggen. Welke regel helpt?": { a: "We steken onze hand op.", w: ["We ruimen samen op.","We lopen op de gang."] },
      "Er is één schaar en jullie zijn met z’n tweeën. Welke regel helpt?": { a: "We doen het om de beurt.", w: ["We hangen onze jas op.","We zitten op onze stoel."] }
    },
  },
  "G1-855": {
    "order|Wie werkt eerst aan het brood? Schrijf 1, 2, 3, 4.": {
      "#nl1-sm-molenaar": { a: "2" },
      "#nl1-sm-boer": { a: "1" },
      "#occupations/baker": { a: "3" },
      "#occupations/cashier": { a: "4" },
      "#nl1-sm-vrachtwagen": { a: "4" }
    },
    "steps|Van graan tot brood. Schrijf 1 tot en met 5.": {
      "De kassière verkoopt het brood. #occupations/cashier": { a: "5" },
      "De chauffeur brengt het brood naar de winkel. #nl1-sm-vrachtwagen": { a: "4" },
      "De molenaar maalt het graan tot meel. #nl1-sm-molenaar": { a: "2" },
      "De bakker bakt er brood van. #occupations/baker": { a: "3" },
      "De boer oogst het graan. #nl1-sm-boer": { a: "1" },
      "De bakker bakt er brood van.": { a: "3" },
      "De kassière verkoopt het brood.": { a: "5" },
      "De boer oogst het graan.": { a: "1" },
      "De chauffeur brengt het brood naar de winkel.": { a: "4" },
      "De molenaar maalt het graan tot meel.": { a: "2" }
    },
    "ask|Lees en kruis aan.": {
      "Waar gaat het brood heen na de bakker?": { a: "naar de winkel", w: ["naar de molen","naar de akker"] },
      "Wat maakt de molenaar?": { a: "meel", w: ["melk","boter"] },
      "Wat gebeurt er als de boer niet oogst?": { a: "Dan is er geen graan voor meel.", w: ["Dan komt er meer brood.","Dan maalt de winkel zelf."] },
      "Waar groeit graan?": { a: "op de akker", w: ["in de winkel","in de molen"] },
      "Wat doet de bakker met het meel?": { a: "Hij maakt er deeg van.", w: ["Hij brengt het naar de molen.","Hij geeft het aan de kippen."] }
    },
  },
  "G1-846": {
    "pick|Wat heeft elk kind nodig, waar het ook woont? Kruis vier dingen aan.": {
      "een robot #toys/robot": "nee",
      "slaap #sover": "ja",
      "een huis #nl1-om-rijtjeshuis": "ja",
      "een raceauto #vehicles/race_car": "nee",
      "schoon water #glasvatten": "ja",
      "iemand die voor je zorgt #kram": "ja",
      "een lolly #desserts and sweets/lollipop": "nee",
      "kleren #clothing/shirt": "ja",
      "eten #bakery/bread": "ja"
    },
    "ask|Lees en kruis aan.": {
      "Wie woont in Zwolle?": { a: "Bo", w: ["Jairo","Elif"] },
      "Waar is het het hele jaar warm?": { a: "bij Jairo", w: ["bij Bo","bij Elif"] },
      "Wie eet graag roti?": { a: "Jairo", w: ["Elif","Bo"] },
      "Wat hebben alle drie de kinderen?": { a: "een huis en eten", w: ["een flat","sneeuw"] },
      "Wie woont in een flat?": { a: "Elif", w: ["Bo","Jairo"] }
    },
  },
  "G1-952": {
    "tf|Blijft hij hier of gaat hij weg? Kruis aan.": {
      "de koekoek #kuckuck": { a: "gaat weg", w: ["blijft hier"] },
      "de koolmees #talgoxe": { a: "blijft hier", w: ["gaat weg"] },
      "de pimpelmees #meise": { a: "blijft hier", w: ["gaat weg"] },
      "de gierzwaluw #tornseglare": { a: "gaat weg", w: ["blijft hier"] },
      "de duif #Things That Fly/pigeon": { a: "blijft hier", w: ["gaat weg"] },
      "de boerenzwaluw #nl1-op-svala": { a: "gaat weg", w: ["blijft hier"] },
      "de ekster #nl1-op-skata": { a: "blijft hier", w: ["gaat weg"] },
      "de huismus #nl1-om-huismus": { a: "blijft hier", w: ["gaat weg"] }
    },
    "tf|Trekvogel of standvogel? Kruis aan.": {
      "de boerenzwaluw #nl1-op-svala": { a: "trekvogel", w: ["standvogel"] },
      "de huismus #nl1-om-huismus": { a: "standvogel", w: ["trekvogel"] },
      "de koolmees #talgoxe": { a: "standvogel", w: ["trekvogel"] },
      "de grutto #nl1-om-grutto": { a: "trekvogel", w: ["standvogel"] },
      "de gierzwaluw #tornseglare": { a: "trekvogel", w: ["standvogel"] },
      "de pimpelmees #meise": { a: "standvogel", w: ["trekvogel"] },
      "de koekoek #kuckuck": { a: "trekvogel", w: ["standvogel"] },
      "de ekster #nl1-op-skata": { a: "standvogel", w: ["trekvogel"] },
      "de duif #Things That Fly/pigeon": { a: "standvogel", w: ["trekvogel"] }
    },
    "tf|Is het waar? Kruis aan.": {
      "In de winter zijn hier weinig muggen en vliegen.": { a: "waar", w: ["niet waar"] },
      "De merel gaat weg in de winter.": { a: "niet waar", w: ["waar"] },
      "Een standvogel gaat in de herfst op reis.": { a: "niet waar", w: ["waar"] },
      "De zwaluw vliegt elke herfst naar Afrika.": { a: "waar", w: ["niet waar"] },
      "De zwaluw komt terug met Kerst.": { a: "niet waar", w: ["waar"] },
      "In de lente komt de zwaluw terug.": { a: "waar", w: ["niet waar"] },
      "Een trekvogel vliegt heel ver.": { a: "waar", w: ["niet waar"] },
      "De huismus vliegt in de winter naar Afrika.": { a: "niet waar", w: ["waar"] },
      "De koolmees blijft de hele winter hier.": { a: "waar", w: ["niet waar"] }
    },
    "steps|Het jaar van de zwaluw. Schrijf 1, 2, 3, 4. Begin bij de lente.": {
      "In de winter is hij in Afrika.": { a: "4" },
      "In de zomer vangt hij muggen voor zijn jongen.": { a: "2" },
      "In de herfst vliegt hij naar Afrika.": { a: "3" },
      "In de lente bouwt de zwaluw hier een nest.": { a: "1" }
    },
  },
  "G1-634": {
    "match|Welk plaatje hoort erbij? Trek een lijn.": {
      "De zon zakt, aan de rechterkant.": { a: "eind van de middag" },
      "De zon staat heel hoog.": { a: "zon hoog" },
      "De zon is net op, aan de linkerkant.": { a: "ochtend" }
    },
    "tf|Is het waar? Kruis aan.": {
      "Mijn schaduw ligt tussen mij en de zon.": { a: "niet waar", w: ["waar"] },
      "Mijn schaduw ligt aan de kant waar de zon niet staat.": { a: "waar", w: ["niet waar"] },
      "Mijn schaduw verandert de hele dag.": { a: "waar", w: ["niet waar"] },
      "Staat de zon laag? Dan is mijn schaduw heel kort.": { a: "niet waar", w: ["waar"] },
      "Zonder licht heb ik geen schaduw.": { a: "waar", w: ["niet waar"] },
      "Mijn schaduw heeft de kleur van mijn trui.": { a: "niet waar", w: ["waar"] },
      "Mijn schaduw blijft de hele dag even lang.": { a: "niet waar", w: ["waar"] },
      "Staat de zon hoog? Dan is mijn schaduw kort.": { a: "waar", w: ["niet waar"] }
    },
    "order|De zon komt links op. Zet de dag op volgorde: schrijf 1, 2, 3.": {
      "#nl1-sy1-ombreMidi": { a: "2" },
      "#nl1-sy1-ombreMatin": { a: "1" },
      "#nl1-sy1-ombreSoir": { a: "3" }
    },
  },
  "G1-835": {
    "match|Hoe voelt het kind zich? Trek een lijn.": {
      "#nl1-oy1-joie": { a: "blij" },
      "#nl1-oy1-peur": { a: "bang" },
      "#nl1-oy1-tristesse": { a: "verdrietig" },
      "#nl1-oy1-colere": { a: "boos" }
    },
    "ask|Hoe voel je je dan? Kruis aan.": {
      "Morgen moet je iets vertellen voor de hele klas. Je buik kriebelt.": { a: "zenuwachtig", w: ["boos","moe"] },
      "Je opa gaat weer naar huis. Je moet huilen.": { a: "verdrietig", w: ["blij","boos"] },
      "Je hebt voor het eerst zonder hulp gezwommen. Je staat rechtop en lacht.": { a: "trots", w: ["bang","boos"] },
      "Je hoort een harde knal in het donker. Je hart bonst.": { a: "bang", w: ["trots","verdrietig"] },
      "Je broer pakt je pop af. Je wordt rood en je wilt gillen.": { a: "boos", w: ["blij","slaperig"] }
    },
  },
  "K-563": {
    "match|Hoe ziet het er van bovenaf uit? Trek een lijn.": {
      "de stoel #furniture/chair": { a: "stoel" },
      "de tafel #furniture/table": { a: "tafel" },
      "het bed #furniture/bed": { a: "bed" },
      "de mok #kitchen tools/mug": { a: "mok" },
      "de bal #toys/ball": { a: "bal" }
    },
    "ask|Lees de plattegrond. Kruis aan.": {
      "Wat ligt er in het midden?": { a: "het kleed", w: ["het bed","de stoel","de kast","het bureau"] }
    },
  },
  "G1-854": {
    "tf|Klopt het? Kruis aan.": {
      "Het water in een rivier stroomt.": { a: "klopt", w: ["klopt niet"] },
      "Een rivier staat stil.": { a: "klopt niet", w: ["klopt"] },
      "Een polder is steil.": { a: "klopt niet", w: ["klopt"] },
      "In een polder liggen sloten.": { a: "klopt", w: ["klopt niet"] },
      "Een duin is van sneeuw.": { a: "klopt niet", w: ["klopt"] },
      "Duinen zijn van zand.": { a: "klopt", w: ["klopt niet"] },
      "In Zuid-Limburg zijn heuvels.": { a: "klopt", w: ["klopt niet"] },
      "Bij zee zijn geen duinen in Nederland.": { a: "klopt niet", w: ["klopt"] }
    },
    "sort|Bij welk landschap hoort de zin? Kruis aan.": {
      "Je loopt er door het zand naar zee.": { a: "duin", w: ["polder","rivier","heuvel"] },
      "Een hoge brug gaat over het brede water.": { a: "rivier", w: ["duin","polder","heuvel"] },
      "De wind blaast het zand tot hoge bulten.": { a: "duin", w: ["polder","rivier","heuvel"] },
      "Pompen of molens halen het water weg.": { a: "polder", w: ["duin","rivier","heuvel"] },
      "De weg gaat steil naar boven.": { a: "heuvel", w: ["duin","polder","rivier"] },
      "Het land is heel vlak, met rechte sloten.": { a: "polder", w: ["duin","rivier","heuvel"] },
      "Er varen lange schepen langs.": { a: "rivier", w: ["duin","polder","heuvel"] },
      "Je fietst omhoog en dan omlaag.": { a: "heuvel", w: ["duin","polder","rivier"] },
      "Het water stroomt naar zee.": { a: "rivier", w: ["duin","polder","heuvel"] },
      "Er groeit helm, een soort taai gras.": { a: "duin", w: ["polder","rivier","heuvel"] },
      "De koeien staan tussen de sloten.": { a: "polder", w: ["duin","rivier","heuvel"] },
      "Boven kijk je ver over het dal.": { a: "heuvel", w: ["duin","polder","rivier"] }
    },
  },
  "G1-633": {
  },
  "G1-772": {
    "match|Wie liep hier? Trek een lijn.": {
      "#nl1-oy4-trchat": { a: "de kat" },
      "#nl1-oy4-trmerle": { a: "de merel" },
      "#nl1-om-trmens": { a: "een mens" },
      "#nl1-oy4-trchevreuil": { a: "de ree" },
      "#nl1-oy4-trlievre": { a: "de haas" }
    },
    "ask|Lees en kruis aan.": {
      "Ik zie een zool met strepen. Wie liep hier?": { a: "een mens", w: ["een vos","een haas"] },
      "Ik zie ronde kussentjes, maar geen nagels. Wie liep hier?": { a: "een kat", w: ["een hond","een merel"] },
      "Ik zie twee hoeven naast elkaar. Wie liep hier?": { a: "een ree", w: ["een haas","een kat"] },
      "Ik zie drie lange tenen naar voren. Wie liep hier?": { a: "een vogel", w: ["een kat","een ree"] },
      "Ik zie kussentjes met nagels ervoor. Wie liep hier?": { a: "een hond", w: ["een kat","een ree"] }
    },
    "ask|Lees over het spoor. Wie liep hier? Kruis aan.": {
      "Ik zie twee hoeven naast elkaar. Wie liep hier?": { a: "een ree", w: ["een haas","een kat"] },
      "Ik zie ronde kussentjes, maar geen nagels. Wie liep hier?": { a: "een kat", w: ["een hond","een merel"] },
      "Ik zie drie lange tenen naar voren. Wie liep hier?": { a: "een vogel", w: ["een kat","een ree"] },
      "Ik zie kussentjes met nagels ervoor. Wie liep hier?": { a: "een hond", w: ["een kat","een ree"] },
      "Ik zie een zool met strepen. Wie liep hier?": { a: "een mens", w: ["een vos","een haas"] }
    },
  },
  "G1-773": {
    "tf|Is dat goed vergaderen? Kruis aan.": {
      "Ik lach een ander uit. #skrattar": { a: "nee", w: ["ja"] },
      "Ik zit in de kring en luister. #nl1-sp-samling": { a: "ja", w: ["nee"] },
      "Ik wacht op mijn beurt. #b6": { a: "ja", w: ["nee"] },
      "Ik praat door een ander heen. #nl1-sy6-coupeparole": { a: "nee", w: ["ja"] },
      "Ik steek mijn hand op. #handupp": { a: "ja", w: ["nee"] },
      "We praten allemaal tegelijk. #nl1-sy6-parlenttous": { a: "nee", w: ["ja"] },
      "Ik vertel mijn idee. #b3": { a: "ja", w: ["nee"] }
    },
    "steps|Hoe gaat een vergadering? Schrijf 1, 2, 3, 4.": {
      "We kijken een week later of het werkt.": { a: "4" },
      "We kiezen een idee.": { a: "3" },
      "Iemand vertelt wat het probleem is.": { a: "1" },
      "We bedenken samen ideeën.": { a: "2" }
    },
    "ask|Wat zeg of doe je? Kruis aan.": {
      "Er is ruzie over de voetbal. Wat zeg je in de kring?": { a: "Wat kunnen we afspreken over de bal?", w: ["Het is altijd de schuld van Bas.","Ik pak de bal gewoon."] },
      "Twee kinderen praten tegelijk. Wat zegt de voorzitter?": { a: "Eerst jij, daarna jij.", w: ["Wie het hardst roept, mag.","Niemand mag meer praten."] },
      "Je bent het niet eens met Noor. Wat zeg je?": { a: "Ik denk er anders over, want ik vind rust fijn.", w: ["Jij snapt er niets van.","Hou je mond, Noor."] },
      "Sem durft niets te zeggen. Wat doe je?": { a: "Ik vraag of hij ook een idee heeft.", w: ["Ik zeg dat hij saai is.","Ik praat voor hem."] }
    },
  },
  "G1-776": {
    "order|Luister. Schrijf 1, 2, 3, 4.": {
      "#jul-herdar": { a: "4" },
      "#jul-stall": { a: "3" },
      "#jul-angel": { a: "1" },
      "#jul-resan": { a: "2" }
    },
    "steps|Wat gebeurt er eerst? Schrijf 1 tot en met 5.": {
      "Een engel vertelt het aan de herders. #jul-herdar": { a: "4" },
      "Maria en Jozef gaan op reis naar Betlehem. #jul-resan": { a: "2" },
      "In een stal wordt Jezus geboren. #jul-stall": { a: "3" },
      "Daarna komen wijzen uit het oosten met geschenken. #jul-visemannen": { a: "5" },
      "Een engel vertelt Maria dat ze een kindje krijgt. #jul-angel": { a: "1" }
    },
    "ask|Lees en kruis aan.": {
      "Hoe heet het kindje?": { a: "Jezus", w: ["Jozef","Noach"] },
      "Waar gaan Maria en Jozef naartoe?": { a: "naar Betlehem", w: ["naar Amsterdam","naar zee"] },
      "Waar ligt het kindje?": { a: "in een stal", w: ["in een kasteel","in een boot"] },
      "Wie passen op de schapen?": { a: "de herders", w: ["de wijzen","de engelen"] },
      "Wat brengen de wijzen mee?": { a: "geschenken", w: ["schapen","sneeuw"] }
    },
    "steps|Lees. Wat gebeurt er eerst? Schrijf 1 tot en met 5.": {
      "In een stal wordt Jezus geboren.": { a: "3" },
      "Een engel vertelt het aan de herders.": { a: "4" },
      "Maria en Jozef gaan op reis naar Betlehem.": { a: "2" },
      "Een engel vertelt Maria dat ze een kindje krijgt.": { a: "1" },
      "Daarna komen wijzen uit het oosten met geschenken.": { a: "5" }
    },
  },
  "G1-778": {
    "match|Welk teken op de kaart hoort erbij? Trek een lijn.": {
      "de bieb #nl1-om-bieb": { a: "bieb" },
      "de bushalte #nl1-om-bushalte": { a: "bushalte" },
      "de brievenbus #nl1-om-brievenbus": { a: "brievenbus" },
      "de speeltuin #nl1-sy6-toboggan": { a: "speeltuin" },
      "de brug #nl1-om-brug": { a: "brug" }
    },
    "ask|Lees de kaart. Kruis aan.": {
      "Wat ligt recht tegenover de school?": { a: "de speeltuin", w: ["de winkel","het station","de huisarts","de bieb","het zwembad"] },
      "Wat ligt naast de winkel?": { a: "de school", w: ["de huisarts","het zwembad"] },
      "Wat ligt naast de huisarts?": { a: "de speeltuin", w: ["het station","de bieb"] },
      "Wat ligt recht tegenover de speeltuin?": { a: "de school", w: ["het station","de bieb","de winkel"] },
      "Wat ligt naast de bieb?": { a: "de winkel", w: ["de speeltuin","de school"] },
      "Wat ligt naast de speeltuin?": { a: "de huisarts", w: ["de bieb","de winkel"] },
      "Wat ligt naast de school?": { a: "de bieb", w: ["het station","de huisarts"] },
      "Wat ligt recht tegenover het zwembad?": { a: "de huisarts", w: ["de speeltuin","de bieb"] }
    },
  },
  "G1-751": {
    "match|Wat krijgen we van het dier? Trek een lijn.": {
      "de koe #farm animals/cow": { a: "melk" },
      "de bij #farm animals/bee": { a: "honing" },
      "het schaap #farm animals/sheep": { a: "wol" },
      "de kip #farm animals/hen": { a: "een ei" },
      "#farm animals/hen": { a: "een ei" },
      "#farm animals/cow": { a: "melk" },
      "#farm animals/sheep": { a: "wol" },
      "#farm animals/bee": { a: "honing" }
    },
    "tf|Is het waar? Kruis aan.": {
      "Het schaap maakt honing.": { a: "niet waar", w: ["waar"] },
      "Het schaap geeft wol.": { a: "waar", w: ["niet waar"] },
      "De koe geeft melk.": { a: "waar", w: ["niet waar"] },
      "De bij maakt honing.": { a: "waar", w: ["niet waar"] },
      "De koe legt een ei.": { a: "niet waar", w: ["waar"] },
      "De kip legt een ei.": { a: "waar", w: ["niet waar"] },
      "De kip geeft melk.": { a: "niet waar", w: ["waar"] },
      "De bij geeft wol.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Lees en kruis aan.": {
      "Waar is een warme trui van gemaakt? #winter/sweater": { a: "van wol", w: ["van melk","van een ei"] },
      "Waar is kaas van gemaakt? #At the Supermarket/cheese": { a: "van melk", w: ["van honing","van wol"] },
      "Waar is boter van gemaakt? #breakfast/butter": { a: "van melk", w: ["van wol","van honing"] },
      "Wie maakt honing? #breakfast/honey": { a: "de bij", w: ["de mier","de kip"] }
    },
    "order|Van schaap tot trui. Schrijf 1, 2, 3, 4.": {
      "Het schaap wordt geschoren. #nl1-sy1-tonte": { a: "1" },
      "Van de draad komt een trui. #winter/sweater": { a: "4" },
      "Van wol komt een draad. #wollfaden": { a: "3" },
      "De wol wordt gewassen. #nl1-oy1-laver": { a: "2" }
    },
  },
  "G1-770": {
    "match|Welk plaatje hoort bij het zintuig? Trek een lijn.": {
      "#body parts/hand": { a: "zacht dier" },
      "#body parts/tongue": { a: "ijsje" },
      "#body parts/ear": { a: "trommel" },
      "#body parts/nose": { a: "bloem" }
    },
    "ask|Hoe kom je erachter? Kruis aan.": {
      "Is de steen glad of ruw? Je ogen zijn dicht.": { a: "voelen", w: ["ruiken","proeven"] },
      "Welke kleur heeft de bal?": { a: "kijken", w: ["ruiken","horen"] },
      "Is de appel zoet of zuur?": { a: "proeven", w: ["horen","kijken"] },
      "Zit er rijst of een knoop in het dichte busje? Je schudt.": { a: "horen", w: ["kijken","proeven"] },
      "Zit er koffie of zeep in het dichte potje met gaatjes?": { a: "ruiken", w: ["horen","proeven"] }
    },
  },
  "G1-874": {
    "match|Welke grond is het? Trek een lijn.": {
      "klei #nl1-om-gklei": { a: "Ik plak. Je kunt er een pot van maken." },
      "zand #nl1-om-gzand": { a: "Ik ben korrelig. Je bouwt er een kasteel van." },
      "veen #nl1-om-gveen": { a: "Ik ben donker en zacht als een spons." }
    },
    "ask|Zand, klei of veen? Kruis aan.": {
      "Water loopt er snel doorheen. Welke grond is het?": { a: "zand", w: ["klei","veen"] },
      "In de duinen loop je op deze grond.": { a: "zand", w: ["klei","veen"] },
      "De boot vaart over een plas. Vroeger haalden mensen hier turf uit de grond.": { a: "veen", w: ["zand","klei"] },
      "De grond plakt aan je laarzen als een dikke koek.": { a: "klei", w: ["zand","veen"] },
      "Ik zie resten van oude planten. Welke grond is het?": { a: "veen", w: ["zand","klei"] },
      "Je kunt er een gladde worst van rollen. Welke grond is het?": { a: "klei", w: ["zand","veen"] }
    },
  },
  "G1-959": {
    "match|Waar ga je naartoe? Trek een lijn.": {
      "de bieb #nl1-om-bieb": { a: "Ik wil een boek lenen." },
      "de huisarts #nl1-om-huisarts": { a: "Ik heb al lang pijn in mijn oor." },
      "het gemeentehuis #nl1-om-gemeentehuis": { a: "Mama haalt een paspoort." },
      "het station #nl1-om-station": { a: "We gaan met de trein naar opa." },
      "de supermarkt #nl1-om-supermarkt": { a: "De melk is op." }
    },
    "ask|Waar moet je zijn? Kruis aan.": {
      "Je hebt koorts en je oor doet pijn. Waar ga je heen?": { a: "naar de huisarts", w: ["naar het gemeentehuis","naar het zwembad"] },
      "Papa heeft een nieuw paspoort nodig. Waar moet hij zijn?": { a: "bij het gemeentehuis", w: ["bij de bieb","bij de bakker"] },
      "Er is een baby geboren. Waar schrijven ze zijn naam op?": { a: "bij het gemeentehuis", w: ["bij de bieb","bij de politie"] },
      "De fiets van mama is gestolen. Waar vertelt ze dat?": { a: "bij de politie", w: ["bij de bieb","bij de huisarts"] },
      "Je wilt een boek over haaien lenen. Waar ga je heen?": { a: "naar de bieb", w: ["naar de huisarts","naar het station"] }
    },
    "ask|Lees de kaart. Kruis aan.": {
      "Wat ligt naast de bieb?": { a: "de winkel", w: ["de speeltuin","de school"] },
      "Wat ligt recht tegenover het zwembad?": { a: "de huisarts", w: ["de speeltuin","de bieb"] },
      "Wat ligt recht tegenover de speeltuin?": { a: "de school", w: ["het station","de winkel","de bieb"] },
      "Wat ligt naast de speeltuin?": { a: "de huisarts", w: ["de bieb","de winkel"] },
      "Wat ligt recht tegenover de school?": { a: "de speeltuin", w: ["de huisarts","het zwembad","de winkel","het station","de bieb"] },
      "Wat ligt naast de huisarts?": { a: "de speeltuin", w: ["het station","de bieb"] },
      "Wat ligt naast de school?": { a: "de bieb", w: ["het station","de huisarts"] },
      "Wat ligt naast de winkel?": { a: "de school", w: ["de huisarts","het zwembad"] }
    },
  },
  "G1-955": {
    "order|Hoe zaai je? Schrijf 1, 2, 3, 4.": {
      "Ik geef water. #sa4": { a: "4" },
      "Ik maak een gleuf. #sa1": { a: "1" },
      "Ik leg de zaadjes erin. #sa2": { a: "2" },
      "Ik doe er aarde op. #sa3": { a: "3" }
    },
    "pick|Wat heb je nodig om te zaaien? Kruis drie dingen aan.": {
      "zout #kitchen tools/salt_shaker": "nee",
      "zaadjes #radisfro": "ja",
      "ijs #winter/ice": "nee",
      "aarde #nl1-oy1-terre": "ja",
      "een gieter #nl1-oy1-arrosoir": "ja",
      "chocola #easter/chocolate": "nee",
      "een bal #toys/ball": "nee",
      "lijm #classroom/glue": "nee"
    },
    "steps|Hoe zaai je? Schrijf 1 tot en met 5.": {
      "Ik geef water. #sa4": { a: "4" },
      "Ik leg de zaadjes erin. #sa2": { a: "2" },
      "Ik doe er aarde op. #sa3": { a: "3" },
      "Ik maak een gleuf. #sa1": { a: "1" },
      "Ik oogst de radijs. #sa5": { a: "5" }
    },
    "match|Waarvoor is het? Trek een lijn.": {
      "de kruiwagen #nl1-oy6-brouette": { a: "aarde of blad wegbrengen" },
      "de gieter #nl1-oy1-arrosoir": { a: "water geven" },
      "het pootstokje #nl1-oy1-plantoir": { a: "een gaatje maken" },
      "de spade #nl1-oy1-beche": { a: "de aarde omspitten" },
      "de hark #nl1-oy1-rateau": { a: "de aarde glad maken" }
    },
    "fill|Hoe heet het? Schrijf de naam.": {
      "de #nl1-oy1-arrosoir": { a: "gieter" },
      "het #nl1-oy1-plantoir": { a: "pootstokje" },
      "de #nl1-oy6-brouette": { a: "kruiwagen" },
      "de #nl1-oy1-beche": { a: "spade" },
      "de #nl1-oy1-rateau": { a: "hark" }
    },
  },
  "G1-642": {
    "tf|Drijft het? Kruis aan. Test het daarna in water.": {
      "een plankje #nl1-oy6-planchette": { a: "ja", w: ["nee"] },
      "een spijker #tools/nail": { a: "nee", w: ["ja"] },
      "een steen #sten": { a: "nee", w: ["ja"] },
      "kurken #korkar": { a: "ja", w: ["nee"] },
      "een sleutel #nl1-oy6-clefer": { a: "nee", w: ["ja"] },
      "een lege, dichte fles #nl1-oy6-bouteillefermee": { a: "ja", w: ["nee"] },
      "stokjes #pinnar": { a: "ja", w: ["nee"] },
      "een ijzeren kogel #nl1-oy6-billeacier": { a: "nee", w: ["ja"] },
      "een lepel #nl1-oy6-cuilleremetal": { a: "nee", w: ["ja"] }
    },
  },
  "G1-530": {
    "match|Welk teken hoort erbij? Trek een lijn.": {
      "de bushalte #nl1-om-bushalte": { a: "bushalte" },
      "de speeltuin #nl1-sy6-toboggan": { a: "speeltuin" },
      "de bieb #nl1-om-bieb": { a: "bieb" },
      "de brug #nl1-om-brug": { a: "brug" },
      "de brievenbus #nl1-om-brievenbus": { a: "brievenbus" }
    },
    "ask|Lees de kaart. Kruis aan.": {
      "Wat ligt recht tegenover de school?": { a: "de speeltuin", w: ["de huisarts","het zwembad","de bieb","de winkel","het station"] },
      "Wat ligt naast de school?": { a: "de bieb", w: ["het station","de huisarts"] },
      "Wat ligt recht tegenover de speeltuin?": { a: "de school", w: ["het station","de winkel","de bieb"] },
      "Wat ligt naast de bieb?": { a: "de winkel", w: ["de speeltuin","de school"] },
      "Wat ligt naast de speeltuin?": { a: "de huisarts", w: ["de bieb","de winkel"] },
      "Wat ligt naast de winkel?": { a: "de school", w: ["de huisarts","het zwembad"] },
      "Wat ligt recht tegenover het zwembad?": { a: "de huisarts", w: ["de speeltuin","de bieb"] },
      "Wat ligt naast de huisarts?": { a: "de speeltuin", w: ["het station","de bieb"] }
    },
  },
  "G1-765": {
    "match|Luister. Wie ben ik? Trek een lijn.": {
      "het sneeuwklokje #schneegloeckchen": { a: "Ik ben klein en wit. Mijn kopje hangt naar beneden." },
      "het madeliefje #gaensebluemchen": { a: "Ik sta in het gras. Ik ben geel in het midden en wit eromheen." },
      "de narcis #flowers/daffodil": { a: "Ik ben geel met een toeter in het midden." },
      "de tulp #flowers/tulip": { a: "Ik sta op een lange steel. Mijn bloem lijkt op een beker." },
      "de krokus #krokus": { a: "Ik sta laag bij de grond. Mijn bloem is paars." }
    },
    "tf|Wat doe je bij een bloem in het perk? Kruis aan.": {
      "Ik teken de bloem.": { a: "ja", w: ["nee"] },
      "Ik trek de plant uit de grond.": { a: "nee", w: ["ja"] },
      "Ik loop dwars door het perk.": { a: "nee", w: ["ja"] },
      "Ik kijk er goed naar.": { a: "ja", w: ["nee"] },
      "Ik ruik voorzichtig aan de bloem.": { a: "ja", w: ["nee"] },
      "Ik eet de bol op.": { a: "nee", w: ["ja"] },
      "Ik geef de bloem aan mijn konijn te eten.": { a: "nee", w: ["ja"] },
      "Ik was daarna mijn handen.": { a: "ja", w: ["nee"] }
    },
    "match|Lees. Wie ben ik? Trek een lijn.": {
      "de narcis #flowers/daffodil": { a: "Ik ben geel met een toeter in het midden." },
      "het madeliefje #gaensebluemchen": { a: "Ik sta in het gras. Ik ben geel in het midden en wit eromheen." },
      "het sneeuwklokje #schneegloeckchen": { a: "Ik ben klein en wit. Mijn kopje hangt naar beneden." },
      "de krokus #krokus": { a: "Ik sta laag bij de grond. Mijn bloem is paars." },
      "de tulp #flowers/tulip": { a: "Ik sta op een lange steel. Mijn bloem lijkt op een beker." }
    },
    "fill|Schrijf de naam van de bloem.": {
      "de #flowers/daffodil": { a: "narcis" },
      "de #krokus": { a: "krokus" },
      "de #flowers/tulip": { a: "tulp" },
      "het #gaensebluemchen": { a: "madeliefje" },
      "het #schneegloeckchen": { a: "sneeuwklokje" }
    },
    "ask|Wie ben ik? Lees en kruis aan.": {
      "Ik ben geel met een toeter in het midden.": { a: "de narcis", w: ["de tulp","het sneeuwklokje"] },
      "Ik sta in het gras. Ik ben geel in het midden en wit eromheen.": { a: "het madeliefje", w: ["het sneeuwklokje","de narcis"] },
      "Ik ben klein en wit. Mijn kopje hangt naar beneden.": { a: "het sneeuwklokje", w: ["de krokus","de tulp"] },
      "Ik sta laag bij de grond. Mijn bloem is paars.": { a: "de krokus", w: ["de narcis","het madeliefje"] },
      "Ik sta op een lange steel. Mijn bloem lijkt op een beker.": { a: "de tulp", w: ["het madeliefje","de krokus"] }
    },
  },
  "G1-933": {
    "tf|Is het elk jaar op dezelfde datum? Kruis aan.": {
      "Nieuwjaar #nl1-om-klok12": { a: "zelfde datum", w: ["andere dag"] },
      "Kerst #jul": { a: "zelfde datum", w: ["andere dag"] },
      "Divali #nl1-om-lampjes": { a: "andere dag", w: ["zelfde datum"] },
      "Chanoeka #nl1-om-kaarsen8": { a: "andere dag", w: ["zelfde datum"] },
      "Sinterklaas #kruidnoten": { a: "zelfde datum", w: ["andere dag"] },
      "Suikerfeest #nl1-om-koekjesthee": { a: "andere dag", w: ["zelfde datum"] },
      "Pasen #easter/egg": { a: "andere dag", w: ["zelfde datum"] }
    },
    "ask|Welk feest is het? Kruis aan.": {
      "Welk feest gaat over de geboorte van Jezus?": { a: "Kerst", w: ["Suikerfeest","Nieuwjaar","Chanoeka","Pasen","Sinterklaas","Divali"] },
      "Welk feest is op 1 januari?": { a: "Nieuwjaar", w: ["Chanoeka","Sinterklaas","Divali","Kerst","Suikerfeest","Pasen"] },
      "Welk feest vieren hindoes?": { a: "Divali", w: ["Nieuwjaar","Kerst","Suikerfeest","Pasen","Chanoeka","Sinterklaas"] },
      "Welk feest duurt acht dagen?": { a: "Chanoeka", w: ["Sinterklaas","Nieuwjaar","Kerst","Suikerfeest","Pasen","Divali"] },
      "Welk feest is op 5 december?": { a: "Sinterklaas", w: ["Suikerfeest","Chanoeka","Nieuwjaar","Pasen","Divali","Kerst"] },
      "Welk feest komt na de maand ramadan?": { a: "Suikerfeest", w: ["Sinterklaas","Kerst","Divali","Nieuwjaar","Chanoeka"] },
      "Welk feest begint altijd op een zondag?": { a: "Pasen", w: ["Kerst","Nieuwjaar","Sinterklaas","Chanoeka","Divali"] }
    },
    "tf|Is de datum elk jaar gelijk? Kruis aan.": {
      "Nieuwjaar": { a: "gelijk", w: ["niet gelijk"] },
      "Suikerfeest": { a: "niet gelijk", w: ["gelijk"] },
      "Divali": { a: "niet gelijk", w: ["gelijk"] },
      "Kerst": { a: "gelijk", w: ["niet gelijk"] },
      "Chanoeka": { a: "niet gelijk", w: ["gelijk"] },
      "Sinterklaas": { a: "gelijk", w: ["niet gelijk"] },
      "Pasen": { a: "niet gelijk", w: ["gelijk"] }
    },
    "pick|Welke feesten zijn elk jaar op een andere dag? Kruis er vier aan.": {
      "Pasen": "ja",
      "Suikerfeest": "ja",
      "Nieuwjaar": "nee",
      "Kerst": "nee",
      "Divali": "ja",
      "Chanoeka": "ja",
      "Sinterklaas": "nee"
    },
  },
  "G1-969": {
    "ask|Wat is goed? Kruis aan.": {
      "Je hebt je maatje niet verstaan. Wat zeg je?": { a: "Wil je het nog een keer zeggen?", w: ["Dan maar niet.","Jij praat gek."] },
      "Wat past bij goed luisteren?": { a: "Ik wacht tot mijn maatje klaar is.", w: ["Ik loop weg.","Ik praat erdoorheen."] },
      "Kies een goede vraag over tekenen.": { a: "Wat teken je het liefst?", w: ["Heb je al gegeten?","Tekenen is stom."] }
    },
  },
  "G1-898": {
    "tf|Ruw of glad? Kruis aan.": {
      "boomschors #nl1-oy1-ecorce": { a: "ruw", w: ["glad"] },
      "een raam #nl1-oy6-vitre": { a: "glad", w: ["ruw"] },
      "een kop #nl1-oy5-tasseeau": { a: "glad", w: ["ruw"] },
      "schuurpapier #nl1-om-schuurpapier": { a: "ruw", w: ["glad"] },
      "een ijzeren kogel #nl1-oy6-billeacier": { a: "glad", w: ["ruw"] },
      "een dennenappel #tallkotte": { a: "ruw", w: ["glad"] },
      "een baksteen #nl1-oy6-brique1": { a: "ruw", w: ["glad"] },
      "een liniaal #classroom/ruler": { a: "glad", w: ["ruw"] },
      "een ballon #toys/balloon": { a: "glad", w: ["ruw"] }
    },
    "tf|Zwaar of licht? Kruis aan.": {
      "een zakdoekje #nasduk": { a: "licht", w: ["zwaar"] },
      "een veer #nl1-oy6-plume": { a: "licht", w: ["zwaar"] },
      "een fiets #vehicles/bicycle": { a: "zwaar", w: ["licht"] },
      "een baksteen #nl1-oy6-brique1": { a: "zwaar", w: ["licht"] },
      "een ballon #toys/balloon": { a: "licht", w: ["zwaar"] },
      "een blad #nl1-ox2-lovbrunt": { a: "licht", w: ["zwaar"] },
      "een volle pan #kitchen tools/pan": { a: "zwaar", w: ["licht"] },
      "een emmer water #nl1-oy6-seaueau": { a: "zwaar", w: ["licht"] }
    },
    "ask|Denk na en kruis aan.": {
      "Een grote ballon en een kleine baksteen. Wat is zwaarder?": { a: "de baksteen", w: ["de ballon","even zwaar"] },
      "Een veer en een appel. Wat is zwaarder?": { a: "de appel", w: ["de veer","even zwaar"] },
      "Een kussen vol veren en een zelfde kussen vol zand. Wat is zwaarder?": { a: "het kussen vol zand", w: ["het kussen vol veren","even zwaar"] },
      "Een volle emmer en een lege emmer. Wat is zwaarder?": { a: "de volle emmer", w: ["de lege emmer","even zwaar"] }
    },
  },
  "G1-900": {
    "tf|Komt het jong uit een ei? Kruis aan.": {
      "de eend #farm animals/duck": { a: "ja", w: ["nee"] },
      "de koe #farm animals/cow": { a: "nee", w: ["ja"] },
      "het konijn #animals/rabbit": { a: "nee", w: ["ja"] },
      "de snoek #gadda": { a: "ja", w: ["nee"] },
      "de kip #farm animals/hen": { a: "ja", w: ["nee"] },
      "de kat #animals/cat": { a: "nee", w: ["ja"] },
      "het schaap #farm animals/sheep": { a: "nee", w: ["ja"] },
      "de merel #amsel": { a: "ja", w: ["nee"] }
    },
    "order|De merel wordt groot. Schrijf 1, 2, 3.": {
      "De jonge vogel vliegt uit. #amsel": { a: "3" },
      "Er liggen eitjes in het nest. #nl1-om-nest1": { a: "1" },
      "De jongen krijgen wormen. #nl1-om-nest2": { a: "2" }
    },
    "sort|Wat is het? Kruis aan.": {
      "de snoek #gadda": { a: "vis", w: ["vogel","zoogdier"] },
      "de merel #amsel": { a: "vogel", w: ["zoogdier","vis"] },
      "de eend #farm animals/duck": { a: "vogel", w: ["zoogdier","vis"] },
      "de kat #animals/cat": { a: "zoogdier", w: ["vogel","vis"] },
      "de goudvis #pets/goldfish": { a: "vis", w: ["vogel","zoogdier"] },
      "het konijn #animals/rabbit": { a: "zoogdier", w: ["vogel","vis"] },
      "het schaap #farm animals/sheep": { a: "zoogdier", w: ["vogel","vis"] },
      "de baars #abborre": { a: "vis", w: ["vogel","zoogdier"] },
      "de koe #farm animals/cow": { a: "zoogdier", w: ["vogel","vis"] },
      "de kip #farm animals/hen": { a: "vogel", w: ["zoogdier","vis"] }
    },
    "match|Hoe begint het leven? Trek een lijn.": {
      "een jonge vis": { a: "komt uit een zacht eitje in het water" },
      "een kuiken": { a: "komt uit een ei met een harde schaal" },
      "een lam": { a: "groeit in de buik van het schaap" }
    },
    "ask|Lees en kruis aan.": {
      "Wie legt eitjes in het water?": { a: "de snoek", w: ["de kip","de kat"] },
      "Wie geeft het jong melk?": { a: "het schaap", w: ["de merel","de snoek"] },
      "Wie krijgt jongen met veren?": { a: "de eend", w: ["het konijn","de goudvis"] },
      "Wie heeft een vacht?": { a: "de kat", w: ["de eend","de baars"] },
      "Wie brengt wormen naar het nest?": { a: "de merel", w: ["de koe","de snoek"] }
    },
    "sort|Merel of lam? Kruis aan.": {
      "Kan snel na de geboorte staan.": { a: "het lam", w: ["de merel"] },
      "Eet wormen in het nest.": { a: "de merel", w: ["het lam"] },
      "Komt uit een ei.": { a: "de merel", w: ["het lam"] },
      "Drinkt melk.": { a: "het lam", w: ["de merel"] },
      "Heeft een vacht.": { a: "het lam", w: ["de merel"] },
      "Krijgt veren.": { a: "de merel", w: ["het lam"] }
    },
  },
  "G1-754": {
    "tf|Komt het van een boom? Kruis aan.": {
      "steentjes #smasten": { a: "nee", w: ["ja"] },
      "een blad #eichenblatt": { a: "ja", w: ["nee"] },
      "schors #nl1-oy1-ecorce": { a: "ja", w: ["nee"] },
      "een takje #buchenzweig": { a: "ja", w: ["nee"] },
      "een paddenstoel #nl1-ox2-svamp": { a: "nee", w: ["ja"] },
      "een eikel #nl1-oy1-gland": { a: "ja", w: ["nee"] },
      "een veer #nl1-oy6-plume": { a: "nee", w: ["ja"] },
      "een slak #forest creatures/snail": { a: "nee", w: ["ja"] },
      "een kastanje #kastanie": { a: "ja", w: ["nee"] }
    },
    "match|Wat doet het deel? Trek een lijn.": {
      "de stam": { a: "draagt de zware kroon" },
      "de bladeren": { a: "vangen het licht van de zon" },
      "de wortels": { a: "nemen water op uit de grond" },
      "de schors": { a: "beschermt het hout, als een jas" }
    },
    "tf|Is het waar? Kruis aan.": {
      "De schors zit om de stam.": { a: "waar", w: ["niet waar"] },
      "De stam groeit aan een blad.": { a: "niet waar", w: ["waar"] },
      "De schors zit om een blad.": { a: "niet waar", w: ["waar"] },
      "De wortels zitten in de grond.": { a: "waar", w: ["niet waar"] },
      "De wortels zitten boven aan de boom.": { a: "niet waar", w: ["waar"] },
      "De takken zitten aan de stam.": { a: "waar", w: ["niet waar"] },
      "De kroon zit boven aan de boom.": { a: "waar", w: ["niet waar"] },
      "De kroon zit onder de grond.": { a: "niet waar", w: ["waar"] }
    },
  },
  "G1-957": {
    "match|Luister. Welke vogel is het? Trek een lijn.": {
      "de roodborst #nl1-om-roodborst": { a: "Mijn borst is oranjerood." },
      "de ekster #nl1-op-skata": { a: "Ik ben zwart met wit en heb een lange staart." },
      "de merel #amsel": { a: "Ik ben zwart met een gele snavel." },
      "de koolmees #talgoxe": { a: "Ik ben geel met een zwarte streep." },
      "de pimpelmees #meise": { a: "Ik heb een blauw petje." },
      "de huismus #nl1-om-huismus": { a: "Ik ben bruin met een grijs petje." }
    },
    "match|Lees. Welke vogel is het? Trek een lijn.": {
      "#talgoxe": { a: "Ik ben geel met een zwarte streep." },
      "#nl1-om-huismus": { a: "Ik ben bruin met een grijs petje." },
      "#amsel": { a: "Ik ben zwart met een gele snavel." },
      "#nl1-om-roodborst": { a: "Mijn borst is oranjerood." },
      "#nl1-op-skata": { a: "Ik ben zwart met wit en heb een lange staart." },
      "#meise": { a: "Ik heb een blauw petje." }
    },
    "fill|Hoe heet de vogel? Schrijf de naam.": {
      "de #nl1-om-roodborst": { a: "roodborst" },
      "de #amsel": { a: "merel" },
      "de #nl1-om-huismus": { a: "huismus" },
      "de #meise": { a: "pimpelmees" },
      "de #talgoxe": { a: "koolmees" },
      "de #nl1-op-skata": { a: "ekster" }
    },
  },
  "G1-802": {
    "order|Wat komt eerst? Schrijf 1, 2, 3, 4.": {
      "Ik leer lopen. #nl1-sy6-age-marche": { a: "2" },
      "Ik ben een baby. #nl1-sy6-age-bebe": { a: "1" },
      "Ik leer lezen in groep 3. #lashorna": { a: "4" },
      "Ik zit in groep 1. #nl1-sp-samling": { a: "3" }
    },
  },
  "G1-631": {
    "tf|Kun je jezelf erin zien? Kruis aan.": {
      "een baksteen #nl1-oy6-brique1": { a: "nee", w: ["ja"] },
      "een nieuwe lepel #sked": { a: "ja", w: ["nee"] },
      "karton #nl1-oy6-cartonplat": { a: "nee", w: ["ja"] },
      "een trui #clothing/sweater": { a: "nee", w: ["ja"] },
      "een spiegel #furniture/mirror": { a: "ja", w: ["nee"] },
      "stil water in een kop #nl1-oy5-tasseeau": { a: "ja", w: ["nee"] },
      "een telefoon die uit is #nl1-oy6-telnoir": { a: "ja", w: ["nee"] },
      "een kussen #kudde": { a: "nee", w: ["ja"] },
      "een plankje #nl1-oy6-planchette": { a: "nee", w: ["ja"] }
    },
    "tf|Is het waar? Kruis aan.": {
      "De spiegel eet het licht op.": { a: "niet waar", w: ["waar"] },
      "Een spiegel kaatst het licht terug.": { a: "waar", w: ["niet waar"] },
      "Draai je de spiegel? Dan gaat de vlek ook ergens anders heen.": { a: "waar", w: ["niet waar"] },
      "Een spiegel geeft licht, net als een lamp.": { a: "niet waar", w: ["waar"] },
      "Draai je de spiegel? Dan blijft de vlek op dezelfde plek.": { a: "niet waar", w: ["waar"] },
      "Licht gaat recht vooruit.": { a: "waar", w: ["niet waar"] },
      "Op een ruw blok hout zie je jezelf niet.": { a: "waar", w: ["niet waar"] },
      "Licht gaat met een bocht om de hoek.": { a: "niet waar", w: ["waar"] }
    },
  },
  "G1-626": {
    "match|Wat trilt er? Trek een lijn.": {
      "de gitaar #music/guitar": { a: "de snaar trilt" },
      "je stem #hej": { a: "je keel trilt van binnen" },
      "de bel #christmas/bell": { a: "het metaal trilt" },
      "de trommel #music/drum": { a: "het vel trilt" },
      "de liniaal #nl1-om-liniaal": { a: "het stuk dat uitsteekt trilt" }
    },
    "tf|Is het waar? Kruis aan.": {
      "Met je ogen dicht hoor je minder.": { a: "niet waar", w: ["waar"] },
      "Een stille bel trilt het hardst.": { a: "niet waar", w: ["waar"] },
      "Rijst op een trommel springt als je slaat.": { a: "waar", w: ["niet waar"] },
      "Als iets geluid maakt, trilt het.": { a: "waar", w: ["niet waar"] },
      "Een trommel maakt geluid zonder te trillen.": { a: "niet waar", w: ["waar"] },
      "Stopt de snaar met trillen? Dan stopt het geluid.": { a: "waar", w: ["niet waar"] },
      "De rijst blijft stil liggen als je hard slaat.": { a: "niet waar", w: ["waar"] },
      "Je kunt je stem voelen in je keel.": { a: "waar", w: ["niet waar"] }
    },
  },
  "G1-629": {
    "ask|Kijk mee in de doos. Wat zie je? Kruis aan.": {
      "Het luikje is dicht. #lada0": { a: "niets", w: ["een beertje"] },
      "De lamp schijnt naar binnen. #lada1": { a: "een beertje", w: ["niets"] }
    },
    "tf|Is het waar? Kruis aan.": {
      "Een lamp geeft licht.": { a: "waar", w: ["niet waar"] },
      "In het donker zie je kleuren beter.": { a: "niet waar", w: ["waar"] },
      "Het beertje maakt zelf licht.": { a: "niet waar", w: ["waar"] },
      "Valt er licht op het beertje? Dan zie je het.": { a: "waar", w: ["niet waar"] },
      "Zonder licht zie je niets.": { a: "waar", w: ["niet waar"] },
      "Met het luikje dicht zie je het best.": { a: "niet waar", w: ["waar"] },
      "Als het luikje open is, komt er licht in de doos.": { a: "waar", w: ["niet waar"] },
      "Een dichte doos is van binnen licht.": { a: "niet waar", w: ["waar"] }
    },
    "order|Wat doe je? Schrijf 1, 2, 3.": {
      "Schijn daarna met de lamp door het luikje. #lada1": { a: "3" },
      "Kijk eerst met het luikje dicht. #lada0": { a: "2" },
      "Zet iets in de doos. #nl1-oy1-boitefermee": { a: "1" }
    },
  },
  "G1-630": {
    "tf|Gaat het licht erdoor? Kruis aan.": {
      "karton #nl1-oy6-cartonplat": { a: "nee", w: ["ja"] },
      "een pan #kitchen tools/pan": { a: "nee", w: ["ja"] },
      "huishoudfolie #nl1-oy6-film": { a: "ja", w: ["nee"] },
      "een leeg glas #nl1-oy1-verre": { a: "ja", w: ["nee"] },
      "een baksteen #nl1-oy6-brique1": { a: "nee", w: ["ja"] },
      "een raam #nl1-oy6-vitre": { a: "ja", w: ["nee"] },
      "een knuffelbeer #toys/teddy_bear": { a: "nee", w: ["ja"] },
      "een plankje #nl1-oy6-planchette": { a: "nee", w: ["ja"] },
      "een glas water #nl1-oy6-verreeau": { a: "ja", w: ["nee"] }
    },
    "ask|Lees en kruis aan.": {
      "Je maakt een lampion. Het licht moet zacht schijnen. Wat pak je?": { a: "dun papier", w: ["een plankje","dik karton"] },
      "Je wilt naar buiten kunnen kijken. Waar maak je het raam van?": { a: "van glas", w: ["van hout","van karton"] },
      "Je wilt lekker donker slapen. Waar maak je het gordijn van?": { a: "van dikke stof", w: ["van glas","van huishoudfolie"] },
      "Je wilt een donkere schaduw maken. Wat pak je?": { a: "een stuk karton", w: ["een glas water","huishoudfolie"] }
    },
    "ask|Wat kies je? Kruis aan.": {
      "Je wilt naar buiten kunnen kijken. Waar maak je het raam van?": { a: "van glas", w: ["van hout","van karton"] },
      "Je wilt lekker donker slapen. Waar maak je het gordijn van?": { a: "van dikke stof", w: ["van glas","van huishoudfolie"] },
      "Je wilt een donkere schaduw maken. Wat pak je?": { a: "een stuk karton", w: ["een glas water","huishoudfolie"] },
      "Je maakt een lampion. Het licht moet zacht schijnen. Wat pak je?": { a: "dun papier", w: ["een plankje","dik karton"] }
    },
  },
  "G1-637": {
    "art|Elk geel vakje is een uur licht. Tel en schrijf het getal.": {
      "december uur": { a: "8" },
      "maart uur": { a: "12" },
      "juni uur": { a: "17" },
      "september uur": { a: "12" },
      "februari uur": { a: "10" },
      "april uur": { a: "14" },
      "oktober uur": { a: "10" }
    },
    "ask|Kijk naar de vakjes. Kruis aan.": {
      "In welke maand is het het langst licht?": { a: "juni", w: ["december","maart","september","april","oktober","februari"] },
      "Hoeveel uur is het licht in september?": { a: "12 uur", w: ["15 uur","8 uur"] },
      "Hoeveel uur is het licht in juni?": { a: "17 uur", w: ["20 uur","13 uur"] },
      "Hoeveel uur is het licht in april?": { a: "14 uur", w: ["17 uur","10 uur"] },
      "Hoeveel uur is het licht in oktober?": { a: "10 uur", w: ["13 uur","6 uur"] },
      "Hoeveel uur is het licht in maart?": { a: "12 uur", w: ["15 uur","8 uur"] }
    },
    "ask|Lees het diagram. Kruis aan.": {
      "In welke maand is het het langst licht?": { a: "juni", w: ["december","maart","februari","september","april","oktober"] },
      "Hoeveel uur is het licht in maart?": { a: "12 uur", w: ["15 uur","8 uur"] },
      "Hoeveel uur is het licht in september?": { a: "12 uur", w: ["15 uur","8 uur"] },
      "In welke maand is het het kortst licht?": { a: "december", w: ["september","april","juni","oktober","maart"] },
      "Hoeveel uur is het licht in juni?": { a: "17 uur", w: ["20 uur","13 uur"] },
      "Hoeveel uur is het licht in oktober?": { a: "10 uur", w: ["13 uur","6 uur"] },
      "Hoeveel uur is het licht in april?": { a: "14 uur", w: ["17 uur","10 uur"] }
    },
    "ask|Lees en kruis aan.": {
      "Het is negen uur ’s avonds en nog licht. Welke maand kan het zijn?": { a: "juni", w: ["december","januari"] },
      "Je staat om zeven uur op en het is nog donker. Welke maand kan het zijn?": { a: "december", w: ["juni","juli"] }
    },
    "fill|Reken uit. Een dag en een nacht zijn samen 24 uur.": {
      "zoveel uur langer licht in juni dan in december": { a: "9" },
      "uren donker in maart": { a: "12" },
      "uren donker in september": { a: "12" }
    },
  },
  "G1-640": {
    "match|Welk jong hoort erbij? Trek een lijn.": {
      "het paard #farm animals/horse": { a: "het veulen" },
      "het schaap #farm animals/sheep": { a: "het lam" },
      "de zwaan #animals/swan": { a: "de jonge zwaan" },
      "de kip #farm animals/hen": { a: "het kuiken" },
      "het varken #sugga": { a: "de big" },
      "de koe #farm animals/cow": { a: "het kalf" }
    },
    "tf|Hebben ze het allebei? Kruis aan.": {
      "twee poten": { a: "allebei", w: ["alleen de ouder"] },
      "witte veren": { a: "alleen de ouder", w: ["allebei"] },
      "een oranje snavel": { a: "alleen de ouder", w: ["allebei"] },
      "een uier met melk": { a: "alleen de ouder", w: ["allebei"] },
      "een staart": { a: "allebei", w: ["alleen de ouder"] },
      "zwaar en groot": { a: "alleen de ouder", w: ["allebei"] },
      "heel groot en sterk": { a: "alleen de ouder", w: ["allebei"] },
      "kan een mens dragen": { a: "alleen de ouder", w: ["allebei"] },
      "vier hoeven": { a: "allebei", w: ["alleen de ouder"] },
      "een snavel": { a: "allebei", w: ["alleen de ouder"] },
      "zwemvliezen aan de poten": { a: "allebei", w: ["alleen de ouder"] },
      "twee oren": { a: "allebei", w: ["alleen de ouder"] },
      "vier poten": { a: "allebei", w: ["alleen de ouder"] },
      "een lang hoofd": { a: "allebei", w: ["alleen de ouder"] }
    },
    "fill|Hoe heet het jong? Schrijf op.": {
      "de #kulting": { a: "big" },
      "het #farm animals/lamb": { a: "lam" },
      "het #farm animals/calf": { a: "kalf" },
      "het #fol": { a: "veulen" },
      "het #farm animals/chick": { a: "kuiken" }
    },
  },
  "G1-651": {
    "order|Iets voelt niet goed. Wat doe je? Schrijf 1, 2, 3.": {
      "Ik loop weg. #nl1-sy1-jepars": { a: "2" },
      "Ik zeg nee. #sagerstopp": { a: "1" },
      "Ik vertel het. #berattar": { a: "3" }
    },
    "tf|Is dat een goed geheim of moet je het vertellen? Kruis aan.": {
      "Ik weet wat er in het cadeautje voor oma zit.": { a: "goed", w: ["vertellen"] },
      "Een grote jongen slaat mij. Ik mag het niet zeggen.": { a: "vertellen", w: ["goed"] },
      "Iemand maakt een foto van mij zonder kleren. Dat is geheim.": { a: "vertellen", w: ["goed"] },
      "Iemand raakt mij aan en zegt: “Niets zeggen, hoor.”": { a: "vertellen", w: ["goed"] },
      "We maken een tekening voor juf. Ze ziet hem vrijdag.": { a: "goed", w: ["vertellen"] },
      "Papa krijgt morgen een taart. Hij weet het nog niet.": { a: "goed", w: ["vertellen"] }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Iemand op straat wil dat je meeloopt. Je kent hem niet.": { a: "Ik zeg nee en ga terug naar mijn groep.", w: ["Ik loop even mee om te kijken wat hij wil.","Ik geef hem mijn adres."] },
      "De oppas zegt: “Dit is ons geheim.” Je buik doet raar.": { a: "Ik vertel het aan iemand die ik vertrouw.", w: ["Ik zeg er niets over.","Ik denk dat het mijn eigen schuld is."] },
      "De eerste volwassene luistert niet goed. Wat doe je?": { a: "Ik vertel het aan iemand anders.", w: ["Ik vertel het nooit meer aan iemand.","Ik zeg dat ik loog."] },
      "Een groot kind wil in het wc-hokje kijken.": { a: "Ik roep nee en haal de juf.", w: ["Ik doe de deur open.","Ik zeg er niets over."] }
    },
  },
  "G1-652": {
    "match|Wat heeft het kind nodig? Trek een lijn.": {
      "#ensam": { a: "iemand om mee te spelen" },
      "#torstig": { a: "een glas water" },
      "#fryser": { a: "een warme jas" },
      "#hungrig": { a: "iets te eten" }
    },
    "tf|Helpt dit echt? Kruis aan.": {
      "Ik doe alles voor je, ook als jij dat niet wilt.": { a: "nee", w: ["ja"] },
      "Ik blijf bij je als je verdrietig bent.": { a: "ja", w: ["nee"] },
      "Ik haal een volwassene als je bloedt.": { a: "ja", w: ["nee"] },
      "Ik zeg: “Stel je niet aan.”": { a: "nee", w: ["ja"] },
      "Ik vraag: “Wil je dat ik help?”": { a: "ja", w: ["nee"] },
      "Ik lach omdat je bent gevallen.": { a: "nee", w: ["ja"] },
      "Ik loop snel weg.": { a: "nee", w: ["ja"] },
      "Ik help je zoeken naar je want.": { a: "ja", w: ["nee"] }
    },
    "ask|Wat zeg of doe je? Kruis aan.": {
      "Kaj zegt: “Nee, ik wil het zelf doen.” Wat doe je?": { a: "Dat is goed. Ik laat het hem zelf doen.", w: ["Ik pak het toch uit zijn hand.","Ik word boos op hem."] },
      "Omar zit alleen op de bank. Wat zeg je?": { a: "Wil je met mij spelen?", w: ["Waarom zit je daar zo suf?","Dat is mijn bank."] },
      "Lotte is gevallen. Haar knie bloedt. Wat doe je?": { a: "Ik haal een volwassene en blijf bij haar.", w: ["Ik zeg dat ze niet mag huilen.","Ik ga verder met spelen."] },
      "Pim krijgt zijn rits niet dicht. Wat zeg je?": { a: "Zal ik je helpen?", w: ["Dat kan zelfs een baby.","Dan ga je maar zonder jas."] },
      "Eva mist haar poes, die is doodgegaan. Wat doe je?": { a: "Ik luister naar haar.", w: ["Ik zeg dat het maar een poes was.","Ik zing een vrolijk lied."] }
    },
  },
  "G1-653": {
    "match|Waar ben je dan? Trek een lijn.": {
      "#nl1-om-gymzaal": { a: "Ik trek mijn gymschoenen aan." },
      "#nl1-om-bieb": { a: "Ik kies een boek om te lenen." },
      "#buss": { a: "Ik check in met mijn kaart." },
      "#nl1-om-zwembad": { a: "Ik neem een handdoek mee." }
    },
    "tf|Is dat goed? Kruis aan.": {
      "Ik gil in de bieb.": { a: "nee", w: ["ja"] },
      "Ik loop heen en weer in de rijdende bus.": { a: "nee", w: ["ja"] },
      "Ik praat zacht in de bieb.": { a: "ja", w: ["nee"] },
      "Ik zit stil in de bus.": { a: "ja", w: ["nee"] },
      "Ik ren langs het zwembad.": { a: "nee", w: ["ja"] },
      "Ik douche voor het zwemmen.": { a: "ja", w: ["nee"] }
    },
    "sort|Bij welke plek hoort de regel? Kruis aan.": {
      "Ik blijf bij een volwassene tot ik een diploma heb.": { a: "het zwembad", w: ["de bieb","de bus"] },
      "Ik praat zacht.": { a: "de bieb", w: ["het zwembad","de bus"] },
      "Ik ga eerst onder de douche.": { a: "het zwembad", w: ["de bieb","de bus"] },
      "Ik blijf zitten tot we stilstaan.": { a: "de bus", w: ["het zwembad","de bieb"] },
      "Ik breng het boek op tijd terug.": { a: "de bieb", w: ["het zwembad","de bus"] },
      "Ik ren niet langs het water.": { a: "het zwembad", w: ["de bieb","de bus"] },
      "Ik stoor de chauffeur niet.": { a: "de bus", w: ["het zwembad","de bieb"] },
      "Ik check in met mijn kaart.": { a: "de bus", w: ["het zwembad","de bieb"] },
      "Ik ben zuinig op de boeken.": { a: "de bieb", w: ["het zwembad","de bus"] }
    },
    "match|Waarom is die regel er? Trek een lijn.": {
      "zacht praten in de bieb": { a: "want andere mensen lezen" },
      "langs het zwembad lopen, niet rennen": { a: "want de vloer is glad" },
      "je goed vasthouden in de bus": { a: "want de bus kan hard remmen" },
      "afval in de bak doen in het park": { a: "want dan blijft het gras schoon" }
    },
    "ask|Waarom is de regel er? Kruis aan.": {
      "Waarom doe je je ringen en kettingen af bij gym?": { a: "Je kunt ermee blijven haken.", w: ["Ze worden nat.","Ze maken lawaai."] },
      "Waarom stoor je de chauffeur niet?": { a: "Hij moet op de weg letten.", w: ["Hij kan niet praten.","De bus wordt dan vol."] },
      "Waarom ren je niet langs het zwembad?": { a: "Je kunt uitglijden.", w: ["Het water wordt koud.","Je wordt er moe van."] },
      "Waarom breng je een boek terug naar de bieb?": { a: "Een ander wil het ook lezen.", w: ["Het boek wordt oud.","Je moet het boek nog betalen."] }
    },
  },
  "G1-654": {
    "tf|Is dat fijn voor de ander? Kruis aan.": {
      "Ik gooi je toren om. #river": { a: "nee", w: ["ja"] },
      "We delen de stiften. #delar": { a: "ja", w: ["nee"] },
      "Ik houd het zelf. #tarallt": { a: "nee", w: ["ja"] },
      "Ik pak je muts af. #tarmossan": { a: "nee", w: ["ja"] },
      "Ik help je overeind. #hjalpupp": { a: "ja", w: ["nee"] },
      "Ik troost je. #trostar": { a: "ja", w: ["nee"] },
      "We doen het om de beurt, zoals beloofd. #b6": { a: "ja", w: ["nee"] }
    },
    "sort|Wat laat het kind zien? Kruis aan.": {
      "Ik geef het geld terug dat ik te veel kreeg.": { a: "eerlijk zijn", w: ["helpen","afspraak"] },
      "Ik draag de tas van oma.": { a: "helpen", w: ["eerlijk zijn","afspraak"] },
      "Ik geef het boek op vrijdag terug, zoals beloofd.": { a: "afspraak", w: ["helpen","eerlijk zijn"] },
      "Ik zeg dat ik het glas heb gebroken.": { a: "eerlijk zijn", w: ["helpen","afspraak"] },
      "Ik raap het potlood van Mila op.": { a: "helpen", w: ["eerlijk zijn","afspraak"] },
      "Ik kom om drie uur thuis, zoals beloofd.": { a: "afspraak", w: ["helpen","eerlijk zijn"] },
      "Ik zeg dat ik heb afgekeken.": { a: "eerlijk zijn", w: ["helpen","afspraak"] },
      "Ik doe de rits van mijn zusje dicht.": { a: "helpen", w: ["eerlijk zijn","afspraak"] },
      "Ik voer de vissen op maandag, zoals beloofd.": { a: "afspraak", w: ["helpen","eerlijk zijn"] }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Je vindt een want op het plein. Wat is eerlijk?": { a: "Ik breng hem naar de juf.", w: ["Ik stop hem in mijn tas.","Ik gooi hem over het hek."] },
      "Je hebt verf omgestoten. Juf vraagt wie het was.": { a: "Ik zeg dat ik het heb gedaan en help opruimen.", w: ["Ik wijs naar Tim.","Ik zeg niets."] },
      "Je krijgt bij de bakker een euro te veel terug.": { a: "Ik geef de euro terug.", w: ["Ik koop er een koek van.","Ik ren naar buiten."] },
      "Je hebt beloofd met Aya te spelen. Nu vraagt Daan je ook.": { a: "Ik zeg dat ik eerst met Aya speel.", w: ["Ik doe of ik Aya niet zie.","Ik zeg dat Aya niet mag meedoen."] }
    },
    "ask|Wat is eerlijk? Kruis aan.": {
      "Je hebt beloofd met Aya te spelen. Nu vraagt Daan je ook.": { a: "Ik zeg dat ik eerst met Aya speel.", w: ["Ik doe of ik Aya niet zie.","Ik zeg dat Aya niet mag meedoen."] },
      "Je vindt een want op het plein. Wat is eerlijk?": { a: "Ik breng hem naar de juf.", w: ["Ik stop hem in mijn tas.","Ik gooi hem over het hek."] },
      "Je krijgt bij de bakker een euro te veel terug.": { a: "Ik geef de euro terug.", w: ["Ik koop er een koek van.","Ik ren naar buiten."] },
      "Je hebt verf omgestoten. Juf vraagt wie het was.": { a: "Ik zeg dat ik het heb gedaan en help opruimen.", w: ["Ik wijs naar Tim.","Ik zeg niets."] }
    },
  },
  "G1-657": {
    "tf|Luister. Was dat er al toen oma zes was? Kruis aan.": {
      "een kachel in de klas #nl1-oy1-poele": { a: "ja", w: ["nee"] },
      "een laptop #laptop": { a: "nee", w: ["ja"] },
      "hoepelen op straat #nl1-om-hoepel": { a: "ja", w: ["nee"] },
      "een mobiele telefoon #nl1-oy1-smartphone": { a: "nee", w: ["ja"] },
      "een tablet #tablet-klick": { a: "nee", w: ["ja"] },
      "schrijven met een kroontjespen #nl1-oy1-porteplume": { a: "ja", w: ["nee"] },
      "knikkeren #nl1-oy1-billes": { a: "ja", w: ["nee"] }
    },
    "ask|Kruis het goede antwoord aan.": {
      "Wat hadden ze niet?": { a: "een telefoon", w: ["een krant","een kachel"] },
      "Wie las ’s avonds voor?": { a: "haar vader", w: ["haar juf","haar broer"] },
      "Hoe ging oma naar school?": { a: "lopend", w: ["met de auto","met de bus"] },
      "Wat stond er in de klas?": { a: "een kachel", w: ["een computer","een bed"] },
      "Waarmee speelde oma?": { a: "met knikkers", w: ["met een tablet","met een robot"] }
    },
    "tf|Klopt het? Kruis aan.": {
      "Kinderen spelen nog steeds met knikkers.": { a: "klopt", w: ["klopt niet"] },
      "Oma had een tablet toen ze zes was.": { a: "klopt niet", w: ["klopt"] },
      "Oma ging met een raket naar school.": { a: "klopt niet", w: ["klopt"] },
      "Nu hebben veel mensen een telefoon.": { a: "klopt", w: ["klopt niet"] },
      "Vroeger en nu wordt er voorgelezen.": { a: "klopt", w: ["klopt niet"] },
      "Vroeger speelden kinderen niet.": { a: "klopt niet", w: ["klopt"] }
    },
  },
  "G1-658": {
    "tf|Is het van vroeger of van nu? Kruis aan.": {
      "een tablet #tablet-klick": { a: "nu", w: ["vroeger"] },
      "een laptop #laptop": { a: "nu", w: ["vroeger"] },
      "een lei #nl1-oy1-ardoise": { a: "vroeger", w: ["nu"] },
      "een digibord #nl1-om-digibord": { a: "nu", w: ["vroeger"] },
      "een leesplankje #nl1-om-leesplank": { a: "vroeger", w: ["nu"] },
      "een kachel in de klas #nl1-oy1-poele": { a: "vroeger", w: ["nu"] },
      "klompen naar school #nl1-om-klompen": { a: "vroeger", w: ["nu"] },
      "een kroontjespen #nl1-oy1-porteplume": { a: "vroeger", w: ["nu"] }
    },
    "match|Wat gebruiken we nu? Trek een lijn van vroeger naar nu.": {
      "de klompen #nl1-om-klompen": { a: "de sneakers" },
      "de kroontjespen #nl1-oy1-porteplume": { a: "de balpen" },
      "de kachel #nl1-oy1-poele": { a: "de verwarming" },
      "de petroleumlamp #fotogen": { a: "de bureaulamp" }
    },
    "ask|Lees en kruis aan.": {
      "Waarmee werd de klas vroeger warm?": { a: "met een kachel", w: ["met een lamp","met een tablet"] },
      "Welk spel deden kinderen vroeger, en nu nog?": { a: "knikkeren", w: ["een spel op de computer","racen met een drone"] },
      "Waarop schreven kinderen honderd jaar geleden?": { a: "op een lei", w: ["op een tablet","op het digibord"] },
      "Waarmee leerden kinderen vroeger lezen?": { a: "met een leesplankje", w: ["met een filmpje","met een robot"] }
    },
    "tf|Vroeger of nu? Kruis aan.": {
      "een digibord #nl1-om-digibord": { a: "nu", w: ["vroeger"] },
      "een tablet #tablet-klick": { a: "nu", w: ["vroeger"] },
      "een kachel in de klas #nl1-oy1-poele": { a: "vroeger", w: ["nu"] },
      "een leesplankje #nl1-om-leesplank": { a: "vroeger", w: ["nu"] },
      "een laptop #laptop": { a: "nu", w: ["vroeger"] },
      "klompen naar school #nl1-om-klompen": { a: "vroeger", w: ["nu"] },
      "een lei #nl1-oy1-ardoise": { a: "vroeger", w: ["nu"] },
      "een kroontjespen #nl1-oy1-porteplume": { a: "vroeger", w: ["nu"] }
    },
  },
  "G1-660": {
    "match|Wie werkt waar? Trek een lijn.": {
      "de bollenkweker #nl1-sm-bollenkweker": { a: "op het bollenveld" },
      "de visser #nl1-sm-visser": { a: "op zee" },
      "de boswachter #nl1-sm-boswachter": { a: "in het bos" },
      "de boer #nl1-sm-boer": { a: "in de polder" },
      "de schipper #nl1-sm-schipper": { a: "op de rivier" }
    },
    "ask|Waarom? Kruis aan.": {
      "Waarom groeien er bollen achter de duinen?": { a: "De zandgrond is goed voor bollen.", w: ["Bollen houden van zout zeewater.","Er wonen daar weinig mensen."] },
      "Waarom staan de koeien in de polder?": { a: "Er groeit veel gras.", w: ["Koeien kunnen goed zwemmen.","Het is er lekker warm."] },
      "Waarom vaart de schipper op de rivier?": { a: "Met een schip kun je veel vervoeren.", w: ["Op de weg mag je niet rijden.","Een schip gaat harder dan een auto."] },
      "Waarom woont een visser vaak bij zee?": { a: "Zijn schip ligt in de haven.", w: ["Daar is het altijd lekker warm.","Daar zijn geen huizen."] },
      "Waarom werkt een boswachter in het bos?": { a: "Hij zorgt voor de bomen.", w: ["Hij is graag buiten.","Hij zoekt paddenstoelen voor de winkel."] }
    },
  },
  "G1-666": {
    "sort|Iets maken of iets doen? Kruis aan.": {
      "De schilder schildert een portret. #occupations/artist": { a: "maken", w: ["doen"] },
      "De kleermaker naait een jas. #occupations/tailor": { a: "maken", w: ["doen"] },
      "De postbode brengt de post. #occupations/mail_carrier": { a: "doen", w: ["maken"] },
      "De buschauffeur brengt je weg. #nl1-sm-buschauffeur": { a: "doen", w: ["maken"] },
      "De timmerman timmert een kast. #occupations/carpenter": { a: "maken", w: ["doen"] },
      "De bakker bakt brood. #occupations/baker": { a: "maken", w: ["doen"] },
      "De kapper knipt je haar. #nl1-sm-kapper": { a: "doen", w: ["maken"] },
      "De dokter luistert naar je hart. #occupations/doctor": { a: "doen", w: ["maken"] },
      "De kapper knipt je haar.": { a: "doen", w: ["maken"] },
      "De bakker bakt brood.": { a: "maken", w: ["doen"] },
      "De schilder schildert een portret.": { a: "maken", w: ["doen"] },
      "De dokter luistert naar je hart.": { a: "doen", w: ["maken"] },
      "De kleermaker naait een jas.": { a: "maken", w: ["doen"] },
      "De buschauffeur brengt je weg.": { a: "doen", w: ["maken"] },
      "De postbode brengt de post.": { a: "doen", w: ["maken"] },
      "De timmerman timmert een kast.": { a: "maken", w: ["doen"] }
    },
    "match|Wie maakt of kweekt wat? Trek een lijn.": {
      "de timmerman #occupations/carpenter": { a: "de tafel" },
      "de bollenkweker #nl1-sm-bollenkweker": { a: "de tulpen" },
      "de kleermaker #occupations/tailor": { a: "de jas" },
      "de bakker #occupations/baker": { a: "het brood" }
    },
    "ask|Lees en kruis aan.": {
      "Je haar is te lang. Wie doet iets voor jou?": { a: "de kapper", w: ["de bakker","de timmerman"] },
      "De buschauffeur brengt je weg. Waar betaal je voor?": { a: "voor de rit", w: ["voor de hele bus","voor een brood"] },
      "Wat koop je bij de bakker?": { a: "iets wat hij heeft gemaakt", w: ["een busrit","een pleister"] },
      "Wat maakt een timmerman?": { a: "dingen van hout", w: ["pillen","taart"] }
    },
  },
  "G1-667": {
    "sort|Krijgt hij of zij geld voor dit werk? Kruis aan.": {
      "Noor raapt afval in het park. Zij krijgt er geen geld voor. #nl1-sm-prikker": { a: "geen geld", w: ["wel geld"] },
      "De kassière krijgt loon van de winkel. #occupations/cashier": { a: "wel geld", w: ["geen geld"] },
      "De juf krijgt elke maand loon. #occupations/teacher": { a: "wel geld", w: ["geen geld"] },
      "Joop traint ons team. Hij krijgt er geen geld voor. #nl1-sm-trainer": { a: "geen geld", w: ["wel geld"] },
      "De verpleegkundige krijgt loon van het ziekenhuis. #occupations/nurse": { a: "wel geld", w: ["geen geld"] },
      "Ali deelt eten uit bij de voedselbank. Hij doet het gratis. #nl1-sy1-distribue": { a: "geen geld", w: ["wel geld"] },
      "De chauffeur verdient geld met rijden. #nl1-sm-buschauffeur": { a: "wel geld", w: ["geen geld"] },
      "Oma Ans leest voor op school. Zij doet het gratis. #nl1-sm-voorleesoma": { a: "geen geld", w: ["wel geld"] }
    },
    "sort|Betaald werk of vrijwilliger? Kruis aan.": {
      "Oma Ans leest voor op school. Zij doet het gratis. #nl1-sm-voorleesoma": { a: "vrijwilliger", w: ["betaald"] },
      "De chauffeur verdient geld met rijden. #nl1-sm-buschauffeur": { a: "betaald", w: ["vrijwilliger"] },
      "De kassière krijgt loon van de winkel. #occupations/cashier": { a: "betaald", w: ["vrijwilliger"] },
      "Ali deelt eten uit bij de voedselbank. Hij doet het gratis. #nl1-sy1-distribue": { a: "vrijwilliger", w: ["betaald"] },
      "De juf krijgt elke maand loon. #occupations/teacher": { a: "betaald", w: ["vrijwilliger"] },
      "Noor raapt afval in het park. Zij krijgt er geen geld voor. #nl1-sm-prikker": { a: "vrijwilliger", w: ["betaald"] },
      "Joop traint ons team. Hij krijgt er geen geld voor. #nl1-sm-trainer": { a: "vrijwilliger", w: ["betaald"] },
      "De verpleegkundige krijgt loon van het ziekenhuis. #occupations/nurse": { a: "betaald", w: ["vrijwilliger"] },
      "Ali deelt eten uit bij de voedselbank. Hij doet het gratis.": { a: "vrijwilliger", w: ["betaald"] },
      "De verpleegkundige krijgt loon van het ziekenhuis.": { a: "betaald", w: ["vrijwilliger"] },
      "De kassière krijgt loon van de winkel.": { a: "betaald", w: ["vrijwilliger"] },
      "Joop traint ons team. Hij krijgt er geen geld voor.": { a: "vrijwilliger", w: ["betaald"] },
      "De chauffeur verdient geld met rijden.": { a: "betaald", w: ["vrijwilliger"] },
      "Oma Ans leest voor op school. Zij doet het gratis.": { a: "vrijwilliger", w: ["betaald"] },
      "Noor raapt afval in het park. Zij krijgt er geen geld voor.": { a: "vrijwilliger", w: ["betaald"] },
      "De juf krijgt elke maand loon.": { a: "betaald", w: ["vrijwilliger"] }
    },
    "tf|Klopt het? Kruis aan.": {
      "Een vrijwilliger helpt zonder loon.": { a: "klopt", w: ["klopt niet"] },
      "Iemand kan werken en ook vrijwilliger zijn.": { a: "klopt", w: ["klopt niet"] },
      "Een vrijwilliger krijgt veel geld.": { a: "klopt niet", w: ["klopt"] },
      "Helpen zonder geld is geen echt werk.": { a: "klopt niet", w: ["klopt"] },
      "Met loon betaal je je eten en je huis.": { a: "klopt", w: ["klopt niet"] },
      "Een vrijwilliger verdient het meest.": { a: "klopt niet", w: ["klopt"] }
    },
  },
  "G1-758": {
    "tf|Zie je het goed in het donker? Kruis aan.": {
      "een geel hesje met strepen #nl1-oy5-giletjaune3": { a: "goed", w: ["slecht"] },
      "een donkere jas #nl1-om-donkerejas": { a: "slecht", w: ["goed"] },
      "een kind met een donkere jas #barn-morkt": { a: "slecht", w: ["goed"] },
      "een kind met reflectoren #barn-reflex": { a: "goed", w: ["slecht"] },
      "een reflecterende band #nl1-op-reflexband": { a: "goed", w: ["slecht"] },
      "een kind met een hesje aan #barn-vast": { a: "goed", w: ["slecht"] },
      "een donkere tas #nl1-om-donkeretas": { a: "slecht", w: ["goed"] }
    },
    "tf|Valt het op in het donker? Kruis aan.": {
      "zwarte schoenen #nl1-om-zwarteschoen": { a: "nee", w: ["ja"] },
      "een fietslamp die brandt #nl1-om-fietslamp": { a: "ja", w: ["nee"] },
      "een reflecterende band #nl1-op-reflexband": { a: "ja", w: ["nee"] },
      "een donkere tas #nl1-om-donkeretas": { a: "nee", w: ["ja"] },
      "een zaklamp die aan is #ficklampa": { a: "ja", w: ["nee"] },
      "een donkere jas #nl1-om-donkerejas": { a: "nee", w: ["ja"] },
      "een geel hesje met strepen #nl1-oy5-giletjaune3": { a: "ja", w: ["nee"] }
    },
    "ask|Lees en kruis aan.": {
      "Welke kleur heeft het achterlicht van je fiets?": { a: "rood", w: ["groen","blauw"] },
      "Het wordt donker en je bent op de fiets. Wat doe je?": { a: "Ik doe mijn lampen aan.", w: ["Ik ga harder fietsen.","Ik fiets midden op de weg."] },
      "Welke jas zie je in het donker het best?": { a: "een jas met reflecterende strepen", w: ["een zwarte jas","een donkerblauwe jas"] },
      "Wat doet een reflector?": { a: "Hij kaatst het licht terug.", w: ["Hij geeft zelf licht.","Hij houdt je warm."] }
    },
  },
  "G1-760": {
    "pick|Wat heb je nodig voor de tuinkers? Kruis vier dingen aan.": {
      "zaadjes #nl1-om-zaadjes": "ja",
      "een bal #toys/ball": "nee",
      "licht #sol": "ja",
      "chocola #easter/chocolate": "nee",
      "watten #nl1-om-watten": "ja",
      "water #nl1-oy1-eau": "ja",
      "een knuffelbeer #toys/teddy_bear": "nee",
      "lijm #classroom/glue": "nee"
    },
    "ask|Kijk naar de bakjes. Kruis aan.": {
      "Wat krijgt bakje A? #nl1-om-bakA": { a: "water en licht", w: ["geen water","geen licht"] },
      "Wat krijgt bakje B niet? #nl1-om-bakB": { a: "water", w: ["licht","zaadjes"] },
      "Wat krijgt bakje C niet? #nl1-om-bakC": { a: "licht", w: ["water","zaadjes"] }
    },
    "tf|Is het waar? Kruis aan.": {
      "Een zaadje heeft water nodig om te kiemen.": { a: "waar", w: ["niet waar"] },
      "Een plant groeit het best zonder water.": { a: "niet waar", w: ["waar"] },
      "Bij een proef kijk je maar één keer.": { a: "niet waar", w: ["waar"] },
      "Bij een proef kijk je elke dag.": { a: "waar", w: ["niet waar"] },
      "Een groene plant heeft licht nodig.": { a: "waar", w: ["niet waar"] },
      "Een plant groeit het best in een kast.": { a: "niet waar", w: ["waar"] },
      "Elk bakje krijgt evenveel zaadjes.": { a: "waar", w: ["niet waar"] }
    },
  },
  "G1-761": {
    "pick|Wat heeft het konijn nodig? Kruis vier dingen aan.": {
      "hooi #nl1-oy1-foin": "ja",
      "ruimte om te rennen #nl1-oy1-enclos": "ja",
      "schoenen #clothing/shoe": "nee",
      "schoon water #nl1-oy1-gamelle": "ja",
      "nog een konijn #animals/rabbit": "ja",
      "een schaar #classroom/scissors": "nee",
      "chocola #easter/chocolate": "nee",
      "een telefoon #nl1-oy1-smartphone": "nee",
      "taart #At the Supermarket/cake": "nee"
    },
    "tf|Is dat goed voor het dier? Kruis aan.": {
      "zacht aaien #nl1-sy6-caresse": { a: "ja", w: ["nee"] },
      "heel hard gillen #nl1-sy6-af-bruit": { a: "nee", w: ["ja"] },
      "chocola geven #easter/chocolate": { a: "nee", w: ["ja"] },
      "laten slapen #animals/cat": { a: "ja", w: ["nee"] },
      "naar de dierenarts gaan #occupations/veterinarian": { a: "ja", w: ["nee"] },
      "water geven #nl1-oy1-gamelle": { a: "ja", w: ["nee"] },
      "tegen het glas tikken #nl1-sy6-e-tape": { a: "nee", w: ["ja"] }
    },
    "pick|Wat heeft de kat nodig? Kruis vier dingen aan.": {
      "brokjes #torrfoder": "ja",
      "taart #At the Supermarket/cake": "nee",
      "een schone kattenbak #kattlada": "ja",
      "schoon water #nl1-oy1-gamelle": "ja",
      "chocola #easter/chocolate": "nee",
      "een krabpaal #klosbrada": "ja",
      "schoenen #clothing/shoe": "nee",
      "een schaar #classroom/scissors": "nee",
      "een telefoon #nl1-oy1-smartphone": "nee"
    },
    "pick|Wat heeft de goudvis nodig? Kruis vier dingen aan.": {
      "een groot aquarium #poisson-aquarium": "ja",
      "schoon water #nl1-oy1-eau": "ja",
      "chocola #easter/chocolate": "nee",
      "een telefoon #nl1-oy1-smartphone": "nee",
      "planten in het water #nl1-op-nackros": "ja",
      "vissenvoer #nl1-oy6-flocons": "ja",
      "schoenen #clothing/shoe": "nee",
      "een schaar #classroom/scissors": "nee",
      "taart #At the Supermarket/cake": "nee"
    },
    "pick|Wat heeft de cavia nodig? Kruis vier dingen aan.": {
      "hooi #nl1-oy1-foin": "ja",
      "een schaar #classroom/scissors": "nee",
      "verse groente #easter/carrot": "ja",
      "taart #At the Supermarket/cake": "nee",
      "nog een cavia #nl1-oy1-cobaye": "ja",
      "schoon water #nl1-oy1-gamelle": "ja",
      "een telefoon #nl1-oy1-smartphone": "nee",
      "chocola #easter/chocolate": "nee",
      "schoenen #clothing/shoe": "nee"
    },
    "tf|Je hebt een konijn. Elke dag of elke week? Kruis aan.": {
      "groente geven #easter/carrot": { a: "elke dag", w: ["elke week"] },
      "het konijn wegen #nl1-oy1-balance": { a: "elke week", w: ["elke dag"] },
      "hooi geven #nl1-oy1-foin": { a: "elke dag", w: ["elke week"] },
      "kijken of hij gezond is #animals/rabbit": { a: "elke dag", w: ["elke week"] },
      "het hele hok schoonmaken #bur": { a: "elke week", w: ["elke dag"] },
      "de nagels bekijken #nl1-om-konijnnagels": { a: "elke week", w: ["elke dag"] },
      "vers water geven #nl1-oy1-gamelle": { a: "elke dag", w: ["elke week"] }
    },
    "tf|Is het waar? Kruis aan.": {
      "Een dier is speelgoed.": { a: "niet waar", w: ["waar"] },
      "Ik laat het dier slapen.": { a: "waar", w: ["niet waar"] },
      "Ik aai het dier zacht.": { a: "waar", w: ["niet waar"] },
      "Ik trek aan de staart van de kat.": { a: "niet waar", w: ["waar"] },
      "Een dier wil elke dag eten en drinken.": { a: "waar", w: ["niet waar"] },
      "Een goudvis woont graag in een kleine kom.": { a: "niet waar", w: ["waar"] },
      "Een konijn kan een week zonder water.": { a: "niet waar", w: ["waar"] },
      "De dierenarts helpt een ziek dier.": { a: "waar", w: ["niet waar"] }
    },
  },
  "G1-763": {
    "sort|In welke tijd kun je het oogsten? Kruis aan.": {
      "peren #fruits/pear": { a: "herfst", w: ["zomer"] },
      "bonen #vegetables/green_beans": { a: "zomer", w: ["herfst"] },
      "kersen #fruits/cherry": { a: "zomer", w: ["herfst"] },
      "pompoenen #vegetables/pumpkin": { a: "herfst", w: ["zomer"] },
      "aardbeien #fruits/strawberry": { a: "zomer", w: ["herfst"] },
      "appels #fruits/apple": { a: "herfst", w: ["zomer"] }
    },
    "tf|Klopt het met de kalender? Kruis aan.": {
      "Radijsjes kun je oogsten in april.": { a: "klopt", w: ["klopt niet"] },
      "Radijsjes kun je oogsten in januari.": { a: "klopt niet", w: ["klopt"] },
      "Aardbeien kun je oogsten in januari.": { a: "klopt niet", w: ["klopt"] },
      "Peren kun je oogsten in september.": { a: "klopt", w: ["klopt niet"] },
      "Prei kun je oogsten in september.": { a: "klopt", w: ["klopt niet"] },
      "Radijsjes kun je oogsten in december.": { a: "klopt niet", w: ["klopt"] },
      "Boerenkool kun je oogsten in mei.": { a: "klopt niet", w: ["klopt"] },
      "Pompoenen kun je oogsten in september.": { a: "klopt", w: ["klopt niet"] },
      "Peren kun je oogsten in juni.": { a: "klopt niet", w: ["klopt"] },
      "Asperges kun je oogsten in september.": { a: "klopt niet", w: ["klopt"] },
      "Appels kun je oogsten in september.": { a: "klopt", w: ["klopt niet"] },
      "Pompoenen kun je oogsten in juli.": { a: "klopt niet", w: ["klopt"] },
      "Bonen kun je oogsten in juli.": { a: "klopt", w: ["klopt niet"] },
      "Asperges kun je oogsten in april.": { a: "klopt", w: ["klopt niet"] },
      "Bonen kun je oogsten in maart.": { a: "klopt niet", w: ["klopt"] },
      "Kersen kun je oogsten in december.": { a: "klopt niet", w: ["klopt"] },
      "Boerenkool kun je oogsten in juli.": { a: "klopt niet", w: ["klopt"] },
      "Aardbeien kun je oogsten in december.": { a: "klopt niet", w: ["klopt"] },
      "Aardbeien kun je oogsten in mei.": { a: "klopt", w: ["klopt niet"] },
      "Boerenkool kun je oogsten in november.": { a: "klopt", w: ["klopt niet"] },
      "Bonen kun je oogsten in april.": { a: "klopt niet", w: ["klopt"] },
      "Kersen kun je oogsten in november.": { a: "klopt niet", w: ["klopt"] },
      "Bonen kun je oogsten in februari.": { a: "klopt niet", w: ["klopt"] },
      "Appels kun je oogsten in april.": { a: "klopt niet", w: ["klopt"] },
      "Asperges kun je oogsten in november.": { a: "klopt niet", w: ["klopt"] },
      "Kersen kun je oogsten in juni.": { a: "klopt", w: ["klopt niet"] },
      "Kersen kun je oogsten in januari.": { a: "klopt niet", w: ["klopt"] },
      "Bonen kun je oogsten in december.": { a: "klopt niet", w: ["klopt"] },
      "Kersen kun je oogsten in april.": { a: "klopt niet", w: ["klopt"] },
      "Kersen kun je oogsten in oktober.": { a: "klopt niet", w: ["klopt"] },
      "Bonen kun je oogsten in januari.": { a: "klopt niet", w: ["klopt"] },
      "Aardbeien kun je oogsten in februari.": { a: "klopt niet", w: ["klopt"] },
      "Pompoenen kun je oogsten in mei.": { a: "klopt niet", w: ["klopt"] },
      "Kersen kun je oogsten in maart.": { a: "klopt niet", w: ["klopt"] },
      "Pompoenen kun je oogsten in juni.": { a: "klopt niet", w: ["klopt"] },
      "Pompoenen kun je oogsten in april.": { a: "klopt niet", w: ["klopt"] },
      "Radijsjes kun je oogsten in februari.": { a: "klopt niet", w: ["klopt"] },
      "Kersen kun je oogsten in februari.": { a: "klopt niet", w: ["klopt"] },
      "Aardbeien kun je oogsten in maart.": { a: "klopt niet", w: ["klopt"] },
      "Asperges kun je oogsten in januari.": { a: "klopt niet", w: ["klopt"] }
    },
  },
  "G1-767": {
    "tf|Is dit een veilige plek om over te steken? Kruis aan.": {
      "in de bocht #kurve": { a: "nee", w: ["ja"] },
      "op het zebrapad #passage-pieton": { a: "ja", w: ["nee"] },
      "bij de verkeersbrigadier #nl1-sm-klaarover": { a: "ja", w: ["nee"] },
      "door rood licht #nl1-sm-roodlicht": { a: "nee", w: ["ja"] },
      "tussen geparkeerde auto’s #zwischen-parkenden-autos": { a: "nee", w: ["ja"] },
      "bij groen licht, met een volwassene #nl1-sy6-tv-passagevert": { a: "ja", w: ["nee"] }
    },
    "order|Hoe steek je over? Schrijf 1, 2, 3, 4.": {
      "#st4": { a: "4" },
      "#st2": { a: "2" },
      "#st3": { a: "3" },
      "#st1": { a: "1" }
    },
    "steps|Hoe steek je over? Schrijf 1, 2, 3, 4.": {
      "Ik stop bij de stoeprand. #st1": { a: "1" },
      "Er komt een auto aan. Ik wacht. #st3": { a: "3" },
      "Er komt niets meer aan. Ik steek over. #st4": { a: "4" },
      "Ik kijk links, rechts en weer links. #st2": { a: "2" }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Je bal rolt de straat op. Wat doe je?": { a: "Ik stop en vraag om hulp.", w: ["Ik ren er meteen achteraan.","Ik pak hem vlug zelf."] },
      "Een auto stopt voor het zebrapad. Wat doe je?": { a: "Ik kijk of alle auto’s stilstaan en loop dan.", w: ["Ik ren zonder te kijken.","Ik zwaai en loop meteen."] },
      "Je moet over het fietspad. Wat doe je?": { a: "Ik stop en kijk goed.", w: ["Ik loop zo het fietspad op.","Ik blijf op het fietspad staan."] },
      "Er staan auto’s langs de stoep. Je kunt de weg niet zien. Wat doe je?": { a: "Ik loop door tot ik goed kan kijken.", w: ["Ik ren snel tussen de auto’s door.","Ik luister of ik een auto hoor en loop."] },
      "Het licht is rood, maar er komt niets aan. Wat doe je?": { a: "Ik wacht op groen.", w: ["Ik ren naar de overkant.","Ik loop rustig door."] }
    },
  },
  "G1-768": {
    "tf|Is het dier blij of wil het rust? Kruis aan.": {
      "De kat blaast. #katze-faucht": { a: "wil rust", w: ["blij"] },
      "De kat spint en knijpt haar ogen dicht. #katze-schnurrt": { a: "blij", w: ["wil rust"] },
      "De hond kwispelt. Zijn hele lijf beweegt mee. #hund-freut-sich": { a: "blij", w: ["wil rust"] },
      "De hond gromt. #hund-knurrt": { a: "wil rust", w: ["blij"] },
      "De kat legt haar oren plat. #katze-hat-angst": { a: "wil rust", w: ["blij"] },
      "De hond kruipt weg. #hund-hat-angst": { a: "wil rust", w: ["blij"] }
    },
    "ask|Wat doe jij? Kruis aan.": {
      "Een hond die je niet kent, gromt. Wat doe je?": { a: "Ik ga rustig weg.", w: ["Ik ga gillen en rennen.","Ik aai hem over zijn kop."] },
      "Je wilt de hond van de buurvrouw aaien. Wat doe je eerst?": { a: "Ik vraag het aan de buurvrouw.", w: ["Ik ren naar de hond toe.","Ik pak de hond om zijn nek."] },
      "De hond is aan het eten. Wat doe je?": { a: "Ik laat hem eten.", w: ["Ik pak zijn bak af.","Ik trek aan zijn staart."] },
      "De kat slaapt in haar mand. Wat doe je?": { a: "Ik laat haar slapen.", w: ["Ik til haar op.","Ik maak haar wakker."] }
    },
    "match|Wat zegt het dier? Trek een lijn.": {
      "#hund-knurrt": { a: "“Blijf daar! Ik ben boos.”" },
      "#hund-hat-angst": { a: "“Ik ben bang. Kom niet dichterbij.”" },
      "#katze-schnurrt": { a: "“Wat lig ik hier lekker.”" },
      "#hund-freut-sich": { a: "“Kom, we gaan spelen!”" }
    },
  },
  "G1-769": {
    "tf|Mag dat in het bos? Kruis aan.": {
      "Ik kijk en laat hem staan. #nl1-ox2-svamp": { a: "ja", w: ["nee"] },
      "Ik neem een hapje. #nl1-sm-proeven": { a: "nee", w: ["ja"] },
      "Ik trap hem om. #nl1-sm-trappen": { a: "nee", w: ["ja"] },
      "Ik teken de paddenstoel. #classroom/pencil": { a: "ja", w: ["nee"] },
      "Ik laat hem zien aan een volwassene. #nl1-sp-svampvisa": { a: "ja", w: ["nee"] },
      "Ik kijk met een loep. #lupp": { a: "ja", w: ["nee"] },
      "Ik pluk een tas vol. #kasse": { a: "nee", w: ["ja"] }
    },
    "tf|Is het waar? Kruis aan.": {
      "De draden groeien boven op de hoed.": { a: "niet waar", w: ["waar"] },
      "Een paddenstoel is geen dier.": { a: "waar", w: ["niet waar"] },
      "In de grond zitten dunne draden.": { a: "waar", w: ["niet waar"] },
      "De steel zit boven op de hoed.": { a: "niet waar", w: ["waar"] },
      "Een paddenstoel heeft groene blaadjes.": { a: "niet waar", w: ["waar"] },
      "Elke mooie paddenstoel kun je eten.": { a: "niet waar", w: ["waar"] },
      "De hoed zit boven op de steel.": { a: "waar", w: ["niet waar"] },
      "Een paddenstoel kan heel giftig zijn.": { a: "waar", w: ["niet waar"] }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Je wilt weten hoe de paddenstoel heet. Wat doe je?": { a: "Ik zoek hem op in een boek.", w: ["Ik neem een hapje.","Ik trap hem kapot."] },
      "Je ziet een rode hoed met witte stippen. Wat doe je?": { a: "Ik kijk en laat hem staan.", w: ["Ik pluk hem voor thuis.","Ik stop hem in mijn mond."] },
      "Je broertje wil een paddenstoel eten. Wat doe je?": { a: "Ik zeg stop en roep een volwassene.", w: ["Ik proef eerst zelf.","Ik loop snel door."] }
    },
  },
  "G1-836": {
    "tf|Is dat vriendelijk? Kruis aan.": {
      "Wil je ook een stift? #delar": { a: "ja", w: ["nee"] },
      "Alles is van mij. #tarallt": { a: "nee", w: ["ja"] },
      "Ik sla je. #slar": { a: "nee", w: ["ja"] },
      "Kom, ik help je op. #hjalpupp": { a: "ja", w: ["nee"] },
      "Kan ik je helpen? #trostar": { a: "ja", w: ["nee"] },
      "Doe je mee? #bjuder": { a: "ja", w: ["nee"] },
      "Jij mag niet meedoen. #stangerute": { a: "nee", w: ["ja"] }
    },
    "order|Twee kinderen willen op de schommel. Schrijf 1, 2, 3.": {
      "#b2": { a: "1" },
      "#b6": { a: "3" },
      "#b3": { a: "2" }
    },
    "order|Hoe los je een ruzie op? Schrijf 1, 2, 3, 4.": {
      "We bedenken een plan. #b4": { a: "3" },
      "We vertellen om de beurt wat er is. #b3": { a: "2" },
      "Stop. We worden eerst rustig. #b2": { a: "1" },
      "We doen wat we hebben afgesproken. #b6": { a: "4" }
    },
    "ask|Wat zeg je? Kruis aan.": {
      "Je hebt je vriend pijn gedaan. Wat zeg je?": { a: "Sorry. Gaat het? Wat kan ik doen?", w: ["Stel je niet aan.","Het was jouw schuld."] },
      "Iemand duwt je in de rij. Wat zeg je?": { a: "Stop, ik vind duwen niet leuk.", w: ["Dan duw ik harder.","Jij bent dom."] },
      "Jullie willen allebei een ander spel doen. Wat zeg je?": { a: "Eerst jouw spel, daarna het mijne?", w: ["Dan ben je mijn vriend niet meer.","We doen altijd wat ik zeg."] },
      "Er staat een nieuw kind alleen op het plein. Wat zeg je?": { a: "Hoi, zullen we samen spelen?", w: ["Ga maar ergens anders staan.","Wat heb jij een rare jas."] },
      "Kinderen spelen tikkertje. Jij wilt ook. Wat zeg je?": { a: "Mag ik ook meedoen?", w: ["Ik doe gewoon mee en ik ben de baas.","Jullie spel is stom."] }
    },
  },
  "G1-838": {
    "tf|Vindt iedereen dit leuk? Kruis aan.": {
      "Twee lachen, één huilt. #skrattar": { a: "nee", w: ["ja"] },
      "Ze gooien de bal over en weer. #leker": { a: "ja", w: ["nee"] },
      "Ze zingen samen een gek lied. #nl1-sp-sjunger": { a: "ja", w: ["nee"] },
      "Een kind mag weer niet meedoen. #stangerute": { a: "nee", w: ["ja"] },
      "Ze geven elkaar een high five. #high": { a: "ja", w: ["nee"] },
      "Een kind pakt een muts af. #tarmossan": { a: "nee", w: ["ja"] },
      "Ze maken gekke haren en lachen. #haret": { a: "ja", w: ["nee"] }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Je ziet dat een kind steeds wordt uitgelachen. Wat doe je?": { a: "Ik ga naast het kind staan en haal hulp.", w: ["Ik lach mee.","Ik doe of ik niets zie."] },
      "Je vriend zegt stop bij jouw grapje. Wat doe je?": { a: "Ik stop meteen.", w: ["Ik ga nog even door.","Ik zeg dat hij niet tegen een grapje kan."] },
      "Iemand pest jou. Wat doe je?": { a: "Ik vertel het aan een volwassene.", w: ["Ik zeg er nooit iets over.","Ik ga een ander pesten."] }
    },
    "sort|Is het plagen of pesten? Kruis aan.": {
      "Ravi verstopt één keer de pet van zijn vriend. Hij geeft hem meteen terug.": { a: "plagen", w: ["pesten"] },
      "Elke dag lachen drie kinderen om de jas van Dewi. Ze stoppen niet.": { a: "pesten", w: ["plagen"] },
      "Al weken mag niemand met Koen spelen.": { a: "pesten", w: ["plagen"] },
      "Tom zegt “hé, slak!” en Eva lacht. Als ze stop zegt, stopt hij.": { a: "plagen", w: ["pesten"] },
      "Liv maakt een grapje over Jans gekke sok. Ze lachen er allebei om.": { a: "plagen", w: ["pesten"] },
      "Sven pakt steeds het fruit van Amir af. Amir durft niets te zeggen.": { a: "pesten", w: ["plagen"] }
    },
    "ask|Kruis aan.": {
      "Hoe zie je dat het een grapje is?": { a: "Ze vinden het allebei leuk.", w: ["Eén kind huilt elke dag.","Het is drie tegen één."] },
      "Hoe zie je dat het pesten is?": { a: "Het gaat steeds door.", w: ["Ze lachen allebei.","Het stopt na “stop”."] }
    },
  },
  "G1-841": {
    "tf|Mag je het zelf pakken? Kruis aan.": {
      "een krijtje #classroom/crayon": { a: "ja", w: ["nee"] },
      "wascapsules #nl1-oy6-capsules": { a: "nee", w: ["ja"] },
      "pillen #nl1-oy6-medicament": { a: "nee", w: ["ja"] },
      "een knuffel #toys/teddy_bear": { a: "ja", w: ["nee"] },
      "hoestdrank #nl1-oy6-sirop": { a: "nee", w: ["ja"] },
      "een appel #fruits/apple": { a: "ja", w: ["nee"] },
      "een glas water #glasvatten": { a: "ja", w: ["nee"] },
      "wasmiddel #nl1-oy6-lessive": { a: "nee", w: ["ja"] }
    },
    "ask|Wie mag jou een medicijn geven? Kruis aan.": {
      "Je hebt oorpijn.": { a: "de dokter", w: ["de buurjongen","je vriendin"] },
      "Je bent ziek en ligt in bed.": { a: "papa, mama of de verzorger", w: ["je broertje","een kind uit de klas"] }
    },
    "match|Wat betekent het teken? Trek een lijn.": {
      "#nl1-om-g-vlam": { a: "brandt snel: weg van vuur" },
      "#nl1-om-g-bijtend": { a: "bijt in je huid en je ogen" },
      "#nl1-om-g-doodshoofd": { a: "giftig: niet eten of drinken" }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Je vindt een pil op de grond. Wat doe je?": { a: "Ik laat hem liggen en haal een volwassene.", w: ["Ik proef of het snoep is.","Ik geef hem aan de hond."] },
      "Je vriend is ziek en geeft jou zijn pil. Wat zeg je?": { a: "Nee, die is alleen voor jou.", w: ["Lekker, dank je wel voor je pil.","Geef me er nog een."] },
      "Je zusje drinkt uit een fles schoonmaakmiddel. Wat doe je?": { a: "Ik haal meteen een volwassene.", w: ["Ik wacht af of ze er ziek van wordt.","Ik vertel het morgen."] },
      "Je hebt hoofdpijn. Wat doe je?": { a: "Ik vertel het aan een volwassene.", w: ["Ik pak zelf een pil uit het doosje.","Ik drink de hoestdrank op."] }
    },
  },
  "G1-870": {
    "match|Waar helpt de lamp? Trek een lijn.": {
      "#camping/flashlight": { a: "in de tent" },
      "#nl1-om-fietslamp": { a: "op de fiets" },
      "#nl1-om-vuurtoren": { a: "voor de schepen" },
      "#nl1-oy5-lampebureau": { a: "bij het lezen" }
    },
    "match|Waar helpt de lamp bij? Trek een lijn.": {
      "de hoofdlamp #nl1-oy5-lampefront": { a: "licht hebben met je handen vrij" },
      "de zaklamp #camping/flashlight": { a: "iets zoeken in een donkere tent" },
      "de bureaulamp #nl1-oy5-lampebureau": { a: "lezen en schrijven aan tafel" },
      "de lantaarnpaal #nl1-oy5-lampadaire3": { a: "de straat verlichten" },
      "de vuurtoren #nl1-om-vuurtoren": { a: "de weg wijzen aan schepen" },
      "de fietslamp #nl1-om-fietslamp": { a: "gezien worden op de fiets" }
    },
    "tf|Is het waar? Kruis aan.": {
      "Een kaars werkt op een stekker.": { a: "niet waar", w: ["waar"] },
      "De vuurtoren helpt schepen.": { a: "waar", w: ["niet waar"] },
      "Elke kaars kan brand maken.": { a: "waar", w: ["niet waar"] },
      "Een kaars geeft meer licht dan een lamp.": { a: "niet waar", w: ["waar"] },
      "Achter op je fiets hoort een rood licht.": { a: "waar", w: ["niet waar"] },
      "Een vuurtoren staat in het bos.": { a: "niet waar", w: ["waar"] },
      "Voor op je fiets hoort een rood licht.": { a: "niet waar", w: ["waar"] },
      "Een zaklamp werkt op een batterij.": { a: "waar", w: ["niet waar"] }
    },
    "order|Welke lamp was er het eerst? Schrijf 1, 2, 3.": {
      "de ledlamp #nl1-oy5-lampebureau": { a: "3" },
      "de kaars #nl1-oy6-bougie": { a: "1" },
      "de petroleumlamp #fotogen": { a: "2" }
    },
    "ask|Welke lamp kies je? Kruis aan.": {
      "Een schip vaart in de nacht langs de kust. Wat wijst de weg?": { a: "de vuurtoren", w: ["de bureaulamp","de straatlamp"] },
      "Je fietst naar huis en het wordt donker. Wat doe je aan?": { a: "mijn fietslampen", w: ["een kaars","de vuurtoren"] },
      "In de tent is het donker. Je zoekt je sok. Wat pak je?": { a: "een zaklamp", w: ["een lantaarnpaal","een kaars"] }
    },
  },
  "G1-896": {
    "order|Wat doe je? Schrijf 1, 2, 3.": {
      "Ik ga naar een volwassene. #sk3": { a: "3" },
      "Ik schrik van iets op het scherm. #sk1": { a: "1" },
      "Ik leg de tablet weg. #sk2": { a: "2" }
    },
    "tf|Is dat slim? Kruis aan.": {
      "Ik leg de tablet weg.": { a: "ja", w: ["nee"] },
      "Ik blijf kijken, ook al ben ik bang.": { a: "nee", w: ["ja"] },
      "Ik laat het aan mijn kleine zusje zien.": { a: "nee", w: ["ja"] },
      "Ik roep een volwassene.": { a: "ja", w: ["nee"] },
      "Ik vertel wat ik zag.": { a: "ja", w: ["nee"] },
      "Ik zeg er niets over.": { a: "nee", w: ["ja"] }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Er komt een eng filmpje. Je hart bonst. Wat doe je?": { a: "Ik draai de tablet om en haal iemand.", w: ["Ik kijk tot het eind en zeg niets.","Ik zet het geluid harder."] },
      "Iemand typt iets gemeens over jou. Wat doe je?": { a: "Ik laat het aan een volwassene zien.", w: ["Ik typ iets gemeens terug.","Ik zeg dat er niets is."] },
      "Er staat: “Klik hier! Je wint een fiets!”": { a: "Ik klik niet en vraag het thuis.", w: ["Ik klik meteen, voor het te laat is.","Ik vul mijn naam in."] },
      "In een spel vraagt iemand: “Waar woon je?”": { a: "Ik zeg niets en roep een volwassene.", w: ["Ik typ de naam van mijn straat in.","Ik stuur een foto."] }
    },
    "tf|Is het waar? Kruis aan.": {
      "Ik mag altijd om hulp vragen.": { a: "waar", w: ["niet waar"] },
      "Een volwassene hoeft het niet te weten.": { a: "niet waar", w: ["waar"] },
      "Het is niet mijn schuld als ik iets naars zie.": { a: "waar", w: ["niet waar"] },
      "Een plaatje kan nagemaakt zijn.": { a: "waar", w: ["niet waar"] },
      "Mijn adres vertel ik niet aan een onbekende.": { a: "waar", w: ["niet waar"] },
      "In een spel mag een ander mijn adres weten.": { a: "niet waar", w: ["waar"] },
      "Wie iets engs ziet, krijgt straf.": { a: "niet waar", w: ["waar"] },
      "Alles op het scherm is echt gebeurd.": { a: "niet waar", w: ["waar"] }
    },
  },
  "G1-899": {
    "match|Hoe heet het water? Trek een lijn.": {
      "#nl1-sm-rivier": { a: "de rivier: breed, met schepen" },
      "#nl1-sm-sloot": { a: "de sloot: smal, tussen twee weilanden" },
      "#pol": { a: "de plas: na de regen op straat" },
      "#hav": { a: "de zee: je ziet geen overkant" }
    },
    "order|Van klein naar groot. Schrijf 1, 2, 3, 4.": {
      "#nl1-sm-rivier": { a: "3" },
      "#nl1-sm-sloot": { a: "2" },
      "#hav": { a: "4" },
      "#pol": { a: "1" },
      "de rivier #nl1-sm-rivier": { a: "3" },
      "de sloot #nl1-sm-sloot": { a: "2" },
      "de zee #hav": { a: "4" },
      "de plas #pol": { a: "1" }
    },
    "ask|Lees en kruis aan.": {
      "Welk water is zout?": { a: "de zee", w: ["de sloot","de rivier"] },
      "Waar varen grote schepen naar de stad?": { a: "op de rivier", w: ["in de sloot","in de plas"] },
      "Welk water is de volgende dag vaak weg?": { a: "de plas", w: ["de rivier","de zee"] },
      "Waar grazen koeien vlak langs?": { a: "de sloot", w: ["de zee","de plas op het plein"] }
    },
    "fill|Hoe heet het water? Schrijf op.": {
      "de #nl1-sm-sloot": { a: "sloot" },
      "de #nl1-sm-rivier": { a: "rivier" },
      "de #pol": { a: "plas" },
      "de #hav": { a: "zee" }
    },
    "steps|De reis van een druppel. Schrijf 1, 2, 3, 4.": {
      "De druppel komt in de zee.": { a: "4" },
      "De druppel valt als regen in de wei.": { a: "1" },
      "De druppel stroomt met de rivier mee.": { a: "3" },
      "De druppel loopt in de sloot.": { a: "2" }
    },
  },
  "G1-931": {
    "order|Wat komt eerst? Schrijf 1, 2, 3, 4.": {
      "In de herfst gaat de bol in de grond. #nl1-om-tulp1": { a: "1" },
      "In april bloeit de tulp. #nl1-om-tulp4": { a: "4" },
      "In maart komt het blad boven de grond. #nl1-om-tulp3": { a: "3" },
      "In de winter groeien de wortels. #nl1-om-tulp2": { a: "2" }
    },
    "tf|Is het waar? Kruis aan.": {
      "De wortels groeien onder de grond.": { a: "waar", w: ["niet waar"] },
      "De wortels groeien aan de bloem.": { a: "niet waar", w: ["waar"] },
      "De bloem zit boven aan de stengel.": { a: "waar", w: ["niet waar"] },
      "In de bol zit eten voor de plant.": { a: "waar", w: ["niet waar"] },
      "De bol is een soort ui om te eten.": { a: "niet waar", w: ["waar"] },
      "De tulp bloeit met Kerst buiten in de tuin.": { a: "niet waar", w: ["waar"] }
    },
    "steps|Wat komt eerst? Schrijf 1 tot en met 5.": {
      "In de winter groeien de wortels. #nl1-om-tulp2": { a: "2" },
      "In de zomer komt de bol uit de grond. #nl1-om-tulp5": { a: "5" },
      "In maart komt het blad boven de grond. #nl1-om-tulp3": { a: "3" },
      "In april bloeit de tulp. #nl1-om-tulp4": { a: "4" },
      "In de herfst gaat de bol in de grond. #nl1-om-tulp1": { a: "1" }
    },
    "steps|Lees. Wat komt eerst? Schrijf 1 tot en met 5.": {
      "In april bloeit de tulp.": { a: "4" },
      "In maart komt het blad boven de grond.": { a: "3" },
      "In de zomer komt de bol uit de grond.": { a: "5" },
      "In de winter groeien de wortels.": { a: "2" },
      "In de herfst gaat de bol in de grond.": { a: "1" }
    },
  },
  "G1-935": {
    "tf|Luister. Klopt het? Kruis aan.": {
      "Nederland ligt aan zee.": { a: "klopt", w: ["klopt niet"] },
      "Turkije is een buurland.": { a: "klopt niet", w: ["klopt"] },
      "België ligt boven Nederland.": { a: "klopt niet", w: ["klopt"] },
      "Amsterdam ligt in Nederland.": { a: "klopt", w: ["klopt niet"] },
      "Duitsland is een buurland.": { a: "klopt", w: ["klopt niet"] },
      "Nederland is een eiland.": { a: "klopt niet", w: ["klopt"] },
      "De Waddeneilanden staan bovenaan.": { a: "klopt", w: ["klopt niet"] },
      "Rondom Nederland is zee.": { a: "klopt niet", w: ["klopt"] },
      "België is een buurland.": { a: "klopt", w: ["klopt niet"] },
      "Amsterdam ligt in Duitsland.": { a: "klopt niet", w: ["klopt"] }
    },
    "ask|Lees de kaart. Kruis aan.": {
      "Welk land ligt rechts van Nederland op de kaart?": { a: "Duitsland", w: ["België","Frankrijk"] },
      "Wat ligt links van Nederland op de kaart?": { a: "de zee", w: ["Duitsland","België"] },
      "Welk land ligt onder Nederland op de kaart?": { a: "België", w: ["Duitsland","Denemarken"] }
    },
    "tf|Klopt het? Kruis aan.": {
      "Amsterdam ligt in Duitsland.": { a: "klopt niet", w: ["klopt"] },
      "Rondom Nederland is zee.": { a: "klopt niet", w: ["klopt"] },
      "De Waddeneilanden staan bovenaan.": { a: "klopt", w: ["klopt niet"] },
      "Nederland is een eiland.": { a: "klopt niet", w: ["klopt"] },
      "Duitsland is een buurland.": { a: "klopt", w: ["klopt niet"] },
      "België ligt boven Nederland.": { a: "klopt niet", w: ["klopt"] },
      "Turkije is een buurland.": { a: "klopt niet", w: ["klopt"] },
      "België is een buurland.": { a: "klopt", w: ["klopt niet"] },
      "Amsterdam ligt in Nederland.": { a: "klopt", w: ["klopt niet"] },
      "Nederland ligt aan zee.": { a: "klopt", w: ["klopt niet"] }
    },
  },
  "G1-953": {
    "tf|Is dat fijn? Kruis aan.": {
      "kietelen terwijl ik stop zeg #kittlanej": { a: "niet fijn", w: ["fijn"] },
      "een knuffel die ik zelf wil #kram": { a: "fijn", w: ["niet fijn"] },
      "een high five #high": { a: "fijn", w: ["niet fijn"] },
      "slaan #slar": { a: "niet fijn", w: ["fijn"] },
      "een boks #knyt": { a: "fijn", w: ["niet fijn"] },
      "duwen #knuffar": { a: "niet fijn", w: ["fijn"] }
    },
    "pick|Welke delen zijn privé? Kruis ze aan.": {
      "de billen": "ja",
      "de vulva": "ja",
      "de voet": "nee",
      "de piemel": "ja",
      "de knie": "nee",
      "de borst": "ja",
      "de neus": "nee",
      "het haar": "nee",
      "de hand": "nee",
      "het oor": "nee"
    },
    "ask|Wat is goed? Kruis aan.": {
      "Iemand kietelt je en je vindt het niet leuk.": { a: "Stop, ik wil dit niet.", w: ["Ik mag geen stop zeggen.","Ik lach maar."] },
      "Je bent bij de dokter voor je buik. Wie blijft erbij?": { a: "iemand die ik vertrouw", w: ["niemand","een kind dat ik niet ken"] },
      "Je tante wil een kus. Jij wilt dat niet. Wat zeg je?": { a: "Nee, liever niet. Ik zwaai wel.", w: ["Ik moet het doen.","Ik zeg niets en word boos."] }
    },
    "tf|Is het waar? Kruis aan.": {
      "Als iemand stop zegt, ga ik door.": { a: "niet waar", w: ["waar"] },
      "Een volwassene mag altijd aan mij zitten.": { a: "niet waar", w: ["waar"] },
      "Over mijn privédelen mag ik vragen stellen.": { a: "waar", w: ["niet waar"] },
      "Een ander mag ook nee zeggen tegen mij.": { a: "waar", w: ["niet waar"] },
      "Een naar geheim kan ik beter bewaren.": { a: "niet waar", w: ["waar"] },
      "Ik mag nooit nee zeggen.": { a: "niet waar", w: ["waar"] },
      "Mijn lijf is van mij.": { a: "waar", w: ["niet waar"] },
      "Ik mag nee zeggen tegen een kus.": { a: "waar", w: ["niet waar"] }
    },
  },
  "G1-628": {
    "order|Hoe maak je hem? Schrijf 1, 2, 3, 4.": {
      "Trek het touw strak en praat. #nl1-om-beker4": { a: "4" },
      "Leg een knoop in het touw. #nl1-om-beker3": { a: "3" },
      "Prik een gaatje in elke beker. #nl1-om-beker1": { a: "1" },
      "Haal het touw erdoor. #nl1-om-beker2": { a: "2" }
    },
    "tf|Werkt de telefoon zo goed? Kruis aan.": {
      "We praten om de beurt. #nl1-om-beker4": { a: "ja", w: ["nee"] },
      "Iemand houdt het touw vast. #nl1-om-touwvast": { a: "nee", w: ["ja"] },
      "Het touw is strak. #nl1-om-touwstrak": { a: "ja", w: ["nee"] },
      "Het touw hangt slap. #nl1-om-touwslap": { a: "nee", w: ["ja"] }
    },
    "ask|Kruis aan.": {
      "Je hoort niets. Wat doe je eerst?": { a: "Ik kijk of het touw strak is.", w: ["Ik gooi de beker weg.","Ik schreeuw in het touw."] },
      "Hoe houd je het touw?": { a: "strak", w: ["slap","in een knoop om je arm"] },
      "Jij praat in de beker. Wat doet de ander?": { a: "luisteren", w: ["ook praten","aan het touw schudden"] },
      "Wat brengt je stem naar de andere beker?": { a: "het touw", w: ["de tafel","het licht"] },
      "Hoeveel bekers heb je nodig?": { a: "twee", w: ["één","vijf"] }
    },
  },
  "K-724": {
    "sort|Warm of koud? Kruis aan.": {
      "een palmboom #tree/palm": { a: "warme plek", w: ["koude plek"] },
      "ijs en sneeuw #nl1-sy6-reg-banquise": { a: "koude plek", w: ["warme plek"] },
      "een dromedaris #zoo animals/camel": { a: "warme plek", w: ["koude plek"] },
      "een walrus #nl1-om-walrus": { a: "koude plek", w: ["warme plek"] },
      "een ijsbeer #winter/polar_bear": { a: "koude plek", w: ["warme plek"] },
      "zand en veel zon #nl1-sy6-reg-desert": { a: "warme plek", w: ["koude plek"] },
      "een hoge cactus #nl1-om-cactus": { a: "warme plek", w: ["koude plek"] },
      "een pinguïn #winter/penguin": { a: "koude plek", w: ["warme plek"] }
    },
    "ask|Lees en kruis aan.": {
      "Waarom heeft een ijsbeer een dikke vacht?": { a: "Dan blijft hij warm.", w: ["Dan is hij snel nat.","Dan ziet hij beter."] },
      "Waarom drink je veel op een warme plek?": { a: "Omdat je zweet.", w: ["Er is daar meer water.","Je krijgt dan minder honger."] },
      "Waarom draag je in de woestijn dunne, lange kleren?": { a: "tegen de zon", w: ["tegen de regen","tegen de sneeuw"] },
      "Wat neem je mee naar het ijs?": { a: "een dikke jas en wanten", w: ["een zwembroek","slippers"] }
    },
    "tf|Klopt het? Kruis aan.": {
      "In de woestijn valt weinig regen.": { a: "klopt", w: ["klopt niet"] },
      "Een ijsbeer woont in de woestijn.": { a: "klopt niet", w: ["klopt"] },
      "In de woestijn heb je een slee nodig.": { a: "klopt niet", w: ["klopt"] },
      "Op het ijs is het koud.": { a: "klopt", w: ["klopt niet"] },
      "Mensen wonen op warme en op koude plekken.": { a: "klopt", w: ["klopt niet"] },
      "Op warme plekken heb je geen water nodig.": { a: "klopt niet", w: ["klopt"] }
    },
  },
  "G2-884": {
    "tf|Is het goed voor je ogen of oren? Kruis aan.": {
      "heel hard geluid op de koptelefoon #kopfhoerer-laut": { a: "niet goed", w: ["goed"] },
      "een wattenstaafje diep in je oor #nl1-ox3-tops": { a: "niet goed", w: ["goed"] },
      "elke dag buiten spelen #nl1-sy6-toboggan": { a: "goed", w: ["niet goed"] },
      "met je oor tegen de box #lautsprecher-nah": { a: "niet goed", w: ["goed"] },
      "een zonnebril in de felle zon #summer/sunglasses": { a: "goed", w: ["niet goed"] },
      "oorkappen bij veel lawaai #horselkapor": { a: "goed", w: ["niet goed"] },
      "zacht geluid op de koptelefoon #kopfhoerer-leise": { a: "goed", w: ["niet goed"] },
      "je bril dragen #junge-brille": { a: "goed", w: ["niet goed"] }
    },
    "tf|Is het goed voor je ogen en oren? Kruis aan.": {
      "een zonnebril in de felle zon #summer/sunglasses": { a: "goed", w: ["niet goed"] },
      "met je oor tegen de box #lautsprecher-nah": { a: "niet goed", w: ["goed"] },
      "een wattenstaafje diep in je oor #nl1-ox3-tops": { a: "niet goed", w: ["goed"] },
      "oorkappen bij veel lawaai #horselkapor": { a: "goed", w: ["niet goed"] },
      "je bril dragen #junge-brille": { a: "goed", w: ["niet goed"] },
      "elke dag buiten spelen #nl1-sy6-toboggan": { a: "goed", w: ["niet goed"] },
      "heel hard geluid op de koptelefoon #kopfhoerer-laut": { a: "niet goed", w: ["goed"] },
      "zacht geluid op de koptelefoon #kopfhoerer-leise": { a: "goed", w: ["niet goed"] }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Er komt een ziekenwagen langs met een harde sirene.": { a: "Ik doe mijn handen op mijn oren.", w: ["Ik loop er dichter naartoe.","Ik ga nog harder gillen."] },
      "Je oor doet pijn. Wat doe je?": { a: "Ik vertel het thuis.", w: ["Ik peuter erin met mijn vinger.","Ik zeg er niets over."] },
      "Je leest een boek in bed. Wat helpt je ogen?": { a: "een goede lamp", w: ["een donkere kamer","een zaklamp onder de deken"] },
      "Je kijkt al een poos op de tablet. Wat doe je?": { a: "Ik stop even en kijk naar buiten.", w: ["Ik ga er dichter op zitten.","Ik doe het licht uit."] },
      "Er zit zand in je oog. Wat doe je?": { a: "Ik vraag om water om te spoelen.", w: ["Ik wrijf heel hard.","Ik knijp mijn oog dicht en wacht."] }
    },
  },
  "G2-910": {
    "tf|Luister. Doen ze dat met oud en nieuw? Kruis aan.": {
      "aftellen tot twaalf uur #nl1-om-klok12": { a: "ja", w: ["nee"] },
      "eieren zoeken #easter/egg": { a: "nee", w: ["ja"] },
      "met een lampion lopen #lampion": { a: "nee", w: ["ja"] },
      "appelflappen bakken #nl1-om-appelflap": { a: "ja", w: ["nee"] },
      "je schoen zetten #nl1-om-schoen": { a: "nee", w: ["ja"] },
      "oliebollen eten #nl1-om-oliebol": { a: "ja", w: ["nee"] },
      "naar het vuurwerk kijken #nyar": { a: "ja", w: ["nee"] }
    },
    "sort|Wie doet het? Kruis aan.": {
      "kaart spelen": { a: "Sem", w: ["Meryem","allebei"] },
      "naar het vuurwerk kijken": { a: "allebei", w: ["Sem","Meryem"] },
      "linzensoep eten": { a: "Meryem", w: ["Sem","allebei"] },
      "appelflappen bakken": { a: "Sem", w: ["Meryem","allebei"] },
      "aftellen tot twaalf uur": { a: "allebei", w: ["Sem","Meryem"] },
      "oliebollen eten": { a: "allebei", w: ["Sem","Meryem"] },
      "bellen met Turkije": { a: "Meryem", w: ["Sem","allebei"] }
    },
    "tf|Is dat veilig? Kruis aan.": {
      "Ik kijk van ver naar het vuurwerk.": { a: "ja", w: ["nee"] },
      "Ik raap vuurwerk van de grond op.": { a: "nee", w: ["ja"] },
      "Ik gooi met vuurwerk.": { a: "nee", w: ["ja"] },
      "Een volwassene is erbij.": { a: "ja", w: ["nee"] },
      "Ik laat vuurwerk op straat liggen.": { a: "ja", w: ["nee"] },
      "Ik houd een lucifer vast.": { a: "nee", w: ["ja"] },
      "Ik sta vlak naast het vuurwerk.": { a: "nee", w: ["ja"] },
      "Ik doe oorkappen op.": { a: "ja", w: ["nee"] }
    },
  },
  "G2-859": {
    "tf|Zacht of hard? Kruis aan.": {
      "een blad dat valt #nl1-ox2-lovbrunt": { a: "zacht", w: ["hard"] },
      "fluisteren #viska": { a: "zacht", w: ["hard"] },
      "een sirene #vehicles/fire_truck": { a: "hard", w: ["zacht"] },
      "een kettingzaag #nl1-ox2-motorsag": { a: "hard", w: ["zacht"] },
      "een kat die sluipt #animals/cat": { a: "zacht", w: ["hard"] },
      "een vliegtuig dichtbij #Things That Fly/jet": { a: "hard", w: ["zacht"] },
      "slaan op een trommel #music/drum": { a: "hard", w: ["zacht"] },
      "een vlinder #insects and bugs/butterfly": { a: "zacht", w: ["hard"] },
      "een boor #tools/electric_drill": { a: "hard", w: ["zacht"] }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Iemand boort vlak bij jou in de muur. Wat doe je?": { a: "Ik ga verder weg.", w: ["Ik blijf gewoon zitten.","Ik praat harder."] },
      "Je gaat kijken bij de motorrace. Wat neem je mee?": { a: "oorkappen", w: ["een trommel","een zaklamp"] },
      "Door je koptelefoon hoor je je zusje niet roepen. Wat doe je?": { a: "Ik zet het geluid zachter.", w: ["Ik zet het geluid harder.","Ik roep harder terug."] }
    },
    "steps|Van zacht naar hard. Schrijf 1, 2, 3. Begin bij het zachtste.": {
      "een kettingzaag vlakbij": { a: "3" },
      "praten in de klas": { a: "2" },
      "een blad dat valt": { a: "1" },
      "een sirene naast je": { a: "3" },
      "fluisteren in een oor": { a: "1" },
      "een stofzuiger in de kamer": { a: "2" },
      "twee mensen die praten": { a: "2" },
      "een vliegtuig dat naast je start": { a: "3" },
      "een muis die loopt": { a: "1" },
      "je eigen adem": { a: "1" },
      "vuurwerk vlakbij": { a: "3" },
      "praten aan tafel": { a: "2" },
      "een veer die valt": { a: "1" },
      "een boor in de muur naast je": { a: "3" }
    },
  },
  "G1-950": {
    "tf|Bel je 112? Kruis aan.": {
      "Iemand is door het ijs gezakt. #isvak": { a: "ja", w: ["nee"] },
      "Ik heb honger. #hungrig": { a: "nee", w: ["ja"] },
      "Mijn speelgoed is stuk. #bruten": { a: "nee", w: ["ja"] },
      "Iemand wordt niet wakker. #medvetslos": { a: "ja", w: ["nee"] },
      "Er is een groot ongeluk op straat. #nl1-sm-ongeluk": { a: "ja", w: ["nee"] },
      "Er is brand in huis. #nl1-sy6-feuappart": { a: "ja", w: ["nee"] },
      "Mijn beer is gevallen. #tappat": { a: "nee", w: ["ja"] }
    },
    "ask|Lees en kruis aan.": {
      "Er komt rook uit het huis van de buren. Wie heb je nodig?": { a: "de brandweer", w: ["de huisarts","de postbode"] },
      "Iemand is van de trap gevallen en wordt niet wakker. Wie heb je nodig?": { a: "de ambulance", w: ["de politie","de brandweer"] },
      "De telefonist vraagt: “Waar ben je?” Wat zeg je?": { a: "de straat en de plaats", w: ["hoe laat het is","hoe oud je bent"] }
    },
    "steps|Je belt 112. Schrijf 1, 2, 3, 4.": {
      "Ik luister en hang niet zelf op.": { a: "4" },
      "Ik zeg waar ik ben en wat er is gebeurd.": { a: "3" },
      "Ik toets 112.": { a: "1" },
      "Ik zeg wie ik nodig heb: politie, brandweer of ambulance.": { a: "2" }
    },
  },
  "G1-837": {
    "tf|Het lukt nog niet. Helpt dit jou? Kruis aan.": {
      "Ik gum het blad stuk. #river": { a: "nee", w: ["ja"] },
      "Ik probeer het nog een keer. #bygga": { a: "ja", w: ["nee"] },
      "Ik oefen elke dag een beetje. #cyklar": { a: "ja", w: ["nee"] },
      "Ik gooi met mijn boek. #kastar": { a: "nee", w: ["ja"] },
      "Ik vraag om hulp. #fraga": { a: "ja", w: ["nee"] },
      "Ik duw een ander. #knuffar": { a: "nee", w: ["ja"] },
      "Ik adem rustig en ga verder. #andas": { a: "ja", w: ["nee"] }
    },
    "tf|Helpt deze zin jou? Kruis aan.": {
      "Ik kan het nog niet, maar ik oefen.": { a: "helpt", w: ["helpt niet"] },
      "Iedereen is slimmer dan ik.": { a: "helpt niet", w: ["helpt"] },
      "Ik stop ermee, ik leer het toch niet.": { a: "helpt niet", w: ["helpt"] },
      "Fouten maken mag. Ik kijk wat er misging.": { a: "helpt", w: ["helpt niet"] },
      "Als het fout is, verstop ik het.": { a: "helpt niet", w: ["helpt"] },
      "Ik vraag of iemand het voordoet.": { a: "helpt", w: ["helpt niet"] },
      "Ik probeer het op een andere manier.": { a: "helpt", w: ["helpt niet"] },
      "Ik kan nooit iets.": { a: "helpt niet", w: ["helpt"] }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Je kunt een woord niet lezen. Wat doe je?": { a: "Ik lees de letters een voor een.", w: ["Ik sla het boek dicht.","Ik zeg zomaar iets."] },
      "Je som is fout. Wat doe je?": { a: "Ik kijk waar het misging.", w: ["Ik kras het blad vol.","Ik gooi mijn potlood weg."] },
      "Je vriend maakt een fout bij het voorlezen. Wat zeg je?": { a: "Geeft niet, probeer het nog eens.", w: ["Haha, fout!","Ga maar weg."] },
      "Je valt van je fiets. Wat helpt je om het te leren?": { a: "opstaan en weer oefenen", w: ["nooit meer fietsen","boos zijn op de fiets"] }
    },
    "match|Wat kun je ook zeggen? Trek een lijn.": {
      "Mijn toren valt steeds om.": { a: "Ik maak de onderkant breder." },
      "Ik kan niet fietsen.": { a: "Ik kan nog niet fietsen. Ik oefen." },
      "Ik snap de som niet.": { a: "Ik vraag of je het voordoet." },
      "Mijn letter is scheef.": { a: "Ik schrijf hem nog een keer." }
    },
  },
  "G1-777": {
    "steps|Volg de lijn. Schrijf 1, 2, 3, 4.": {
      "Mats gaat de deur uit.": { a: "1" },
      "Hij komt langs het park en is bij school.": { a: "4" },
      "Hij komt langs de molen en is bij school.": { a: "4" },
      "Hij komt langs de bakker en is bij school.": { a: "4" },
      "Hij komt langs het park.": { a: "3" }
    },
  },
  "G1-774": {
    "tf|Is dat een vraag over vroeger? Kruis aan.": {
      "Hoe laat gaat de bus?": { a: "nee", w: ["ja"] },
      "Waar speelde u als kind mee?": { a: "ja", w: ["nee"] },
      "Hoe ging u naar school?": { a: "ja", w: ["nee"] },
      "Regent het nu?": { a: "nee", w: ["ja"] },
      "Wat at u toen u zes was?": { a: "ja", w: ["nee"] },
      "Mag ik een koekje?": { a: "nee", w: ["ja"] },
      "Wilt u een kopje thee?": { a: "nee", w: ["ja"] },
      "Had u vroeger een televisie?": { a: "ja", w: ["nee"] }
    },
    "ask|Wat zeg je? Kruis aan.": {
      "Je belt aan bij de buurvrouw. Wat zeg je eerst?": { a: "Dag, mag ik u iets vragen?", w: ["Vertel snel wat.","Ik moet dit van juf."] },
      "Je bent klaar met vragen. Wat zeg je?": { a: "Dank u wel voor het vertellen.", w: ["Doei, ik ga.","Is dat alles?"] },
      "Je hebt het antwoord niet goed gehoord. Wat zeg je?": { a: "Wilt u het nog een keer zeggen?", w: ["Laat maar.","U praat raar."] }
    },
  },
  "G1-656": {
    "pick|Wat zie je op de kaart? Kruis vier dingen aan.": {
      "de zee": "ja",
      "een strandstoel": "ja",
      "een telefoon": "nee",
      "een hoed": "ja",
      "een trein": "nee",
      "een badhokje": "ja",
      "een flat": "nee",
      "een hond": "nee",
      "een ezel": "ja",
      "een auto": "nee"
    },
    "tf|Klopt het met de kaart? Kruis aan.": {
      "Er staat een flat op de duinen.": { a: "klopt niet", w: ["klopt"] },
      "De kaart komt uit Zandvoort.": { a: "klopt", w: ["klopt niet"] },
      "Iemand draagt een hoed.": { a: "klopt", w: ["klopt niet"] },
      "Veel mensen kijken op een telefoon.": { a: "klopt niet", w: ["klopt"] },
      "Er loopt een ezel op het strand.": { a: "klopt", w: ["klopt niet"] },
      "Er rijdt een trein door de zee.": { a: "klopt niet", w: ["klopt"] },
      "Het sneeuwt op het strand.": { a: "klopt niet", w: ["klopt"] },
      "Er staan badhokjes op het strand.": { a: "klopt", w: ["klopt niet"] },
      "De kaart komt uit Scheveningen.": { a: "klopt", w: ["klopt niet"] }
    },
    "ask|Lees de kaart. Kruis aan.": {
      "Waar was Kees?": { a: "in Scheveningen", w: ["in het bos","op school"] },
      "Waar was Piet?": { a: "in Scheveningen", w: ["in het bos","op school"] },
      "Waar was Greet?": { a: "in Zandvoort", w: ["in het bos","op school"] },
      "Waar was Truus?": { a: "in Zandvoort", w: ["in het bos","op school"] },
      "Waar was Annie?": { a: "in Zandvoort", w: ["in het bos","op school"] }
    },
  },
  "G1-757": {
    "tf|Bestaat het echt, of heeft het echt bestaan? Kruis aan.": {
      "een olifant #zoo animals/elephant": { a: "echt", w: ["verzonnen"] },
      "een kasteel #nl1-oy5-chateaufort": { a: "echt", w: ["verzonnen"] },
      "een eenhoorn #nl1-om-eenhoorn": { a: "verzonnen", w: ["echt"] },
      "een fee met een toverstok #fee": { a: "verzonnen", w: ["echt"] },
      "een vuurtoren #nl1-om-vuurtoren": { a: "echt", w: ["verzonnen"] },
      "een ridder met een harnas #nl1-oy5-chevalierarmure": { a: "echt", w: ["verzonnen"] },
      "een draak die vuur spuwt #nl1-om-draak": { a: "verzonnen", w: ["echt"] },
      "een vleermuis #animals/bat": { a: "echt", w: ["verzonnen"] }
    },
    "tf|Kan dit echt gebeurd zijn? Kruis aan.": {
      "Opa ging vroeger op klompen naar school.": { a: "echt", w: ["verzonnen"] },
      "Mijn bed vloog vannacht naar de maan.": { a: "verzonnen", w: ["echt"] },
      "De kikker werd na een kus een prins.": { a: "verzonnen", w: ["echt"] },
      "In Artis woont een olifant.": { a: "echt", w: ["verzonnen"] },
      "De beer kocht brood bij de bakker.": { a: "verzonnen", w: ["echt"] },
      "Vroeger woonden er ridders in het Muiderslot.": { a: "echt", w: ["verzonnen"] },
      "De wolf at oma in één hap op.": { a: "verzonnen", w: ["echt"] },
      "Mijn tante werkt op een schip.": { a: "echt", w: ["verzonnen"] }
    },
    "ask|Kruis aan.": {
      "Hoe weet je of iets echt gebeurd is?": { a: "Ik vraag het of zoek het op.", w: ["Ik kies wat het leukst klinkt.","Ik gok maar wat."] },
      "In een boek praat een vos met een haan. Wat is dat?": { a: "een verzonnen verhaal", w: ["het nieuws","een kaart"] },
      "In het museum ligt een oude helm. Wat vertelt die?": { a: "Er zijn echt ridders of soldaten geweest.", w: ["Vroeger waren er draken.","De helm is van een bouwvakker."] },
      "Sem zegt: “Ik heb een dino.” Hoe weet je of het waar is?": { a: "Ik ga bij hem kijken.", w: ["Ik vraag hoe de dino heet.","Ik geloof het gewoon."] }
    },
  },
  "G1-627": {
    "order|Wat doe je eerst? Schrijf 1, 2, 3.": {
      "Span folie over een kom. #nl1-om-kom1": { a: "1" },
      "Maak geluid naast de kom. #nl1-om-kom3": { a: "3" },
      "Leg rijst op de folie. #nl1-om-kom2": { a: "2" }
    },
    "ask|Kruis aan.": {
      "Je slaat harder. Wat doet de rijst?": { a: "De rijst springt hoger.", w: ["De rijst ligt stil.","De rijst springt minder hoog."] },
      "Welk geluid laat de rijst het hoogst springen?": { a: "hard geluid", w: ["zacht geluid","geen geluid"] },
      "Waarmee maak je het geluid?": { a: "met een bakblik", w: ["met de rijst","met de folie"] },
      "Wat laat de rijst springen?": { a: "het geluid", w: ["de wind","de kleur van de kom"] },
      "Je bent stil. Wat doet de rijst?": { a: "De rijst blijft liggen.", w: ["De rijst springt het hoogst.","De rijst springt een beetje."] }
    },
    "order|Wat doe je? Schrijf 1, 2, 3, 4.": {
      "Leg rijst op de folie. #nl1-om-kom2": { a: "2" },
      "Maak geluid naast de kom. #nl1-om-kom3": { a: "3" },
      "Span folie over een kom. #nl1-om-kom1": { a: "1" },
      "Kijk: de rijst springt. #nl1-om-kom4": { a: "4" }
    },
  },
  "G1-932": {
    "sort|Bij welk feest hoort het? Kruis aan.": {
      "een gedicht bij een pakje #nl1-om-gedicht": { a: "Sinterklaas", w: ["Sint-Maarten","Kerst"] },
      "langs de deuren zingen #lampion-kind": { a: "Sint-Maarten", w: ["Sinterklaas","Kerst"] },
      "een mandarijn aan de deur #fruits/clementine": { a: "Sint-Maarten", w: ["Sinterklaas","Kerst"] },
      "een wortel in je schoen #nl1-om-schoen": { a: "Sinterklaas", w: ["Sint-Maarten","Kerst"] },
      "kruidnoten #kruidnoten": { a: "Sinterklaas", w: ["Sint-Maarten","Kerst"] },
      "een chocoladeletter #nl1-om-chocoletter": { a: "Sinterklaas", w: ["Sint-Maarten","Kerst"] },
      "een lampion #lampion": { a: "Sint-Maarten", w: ["Sinterklaas","Kerst"] },
      "een stal met een kindje #jul-stall": { a: "Kerst", w: ["Sint-Maarten","Sinterklaas"] },
      "een glimmende bal #christmas/ornament": { a: "Kerst", w: ["Sint-Maarten","Sinterklaas"] },
      "een versierde boom #jul": { a: "Kerst", w: ["Sint-Maarten","Sinterklaas"] }
    },
    "order|Welk feest komt eerst in het jaar? Schrijf 1, 2, 3.": {
      "Sinterklaas, 5 december #nl1-om-mijter": { a: "2" },
      "Sint-Maarten, 11 november #martinslaterne": { a: "1" },
      "Kerst, 25 december #jul": { a: "3" }
    },
    "sort|Bij welk feest hoort de zin? Kruis aan.": {
      "Het is 25 december.": { a: "Kerst", w: ["Sint-Maarten","Sinterklaas"] },
      "In de stal ligt een kindje.": { a: "Kerst", w: ["Sint-Maarten","Sinterklaas"] },
      "Ik krijg een mandarijn aan de deur.": { a: "Sint-Maarten", w: ["Sinterklaas","Kerst"] },
      "Ik lees een gedicht bij een pakje.": { a: "Sinterklaas", w: ["Sint-Maarten","Kerst"] },
      "Ik loop met een lampion.": { a: "Sint-Maarten", w: ["Sinterklaas","Kerst"] },
      "Ik krijg een chocoladeletter.": { a: "Sinterklaas", w: ["Sint-Maarten","Kerst"] },
      "Ik zet mijn schoen.": { a: "Sinterklaas", w: ["Sint-Maarten","Kerst"] },
      "Ik zing aan de deur.": { a: "Sint-Maarten", w: ["Sinterklaas","Kerst"] },
      "We eten kruidnoten.": { a: "Sinterklaas", w: ["Sint-Maarten","Kerst"] },
      "We versieren een boom.": { a: "Kerst", w: ["Sint-Maarten","Sinterklaas"] }
    },
    "tf|Klopt de zin? Kruis aan.": {
      "Kerst is in de zomer.": { a: "klopt niet", w: ["klopt"] },
      "Kerst komt na Sinterklaas.": { a: "klopt", w: ["klopt niet"] },
      "Niet elk kind viert dezelfde feesten.": { a: "klopt", w: ["klopt niet"] },
      "Pakjesavond is op 5 december.": { a: "klopt", w: ["klopt niet"] },
      "Sinterklaas komt na Kerst.": { a: "klopt niet", w: ["klopt"] },
      "Sint-Maarten is in november.": { a: "klopt", w: ["klopt niet"] },
      "Bij Sint-Maarten zet je je schoen.": { a: "klopt niet", w: ["klopt"] },
      "Sint-Maarten is op 5 december.": { a: "klopt niet", w: ["klopt"] }
    },
  },
  "G1-951": {
    "tf|Naald of blad? Kruis aan.": {
      "van de lariks #nl1-om-lariks": { a: "naald", w: ["blad"] },
      "van de beuk #buchenblatt": { a: "blad", w: ["naald"] },
      "van de den #tallkvist": { a: "naald", w: ["blad"] },
      "van de spar #fichtenzweig": { a: "naald", w: ["blad"] },
      "van de kastanje #kastanienblatt": { a: "blad", w: ["naald"] },
      "van de linde #lindenblatt": { a: "blad", w: ["naald"] },
      "van de eik #eichenblatt": { a: "blad", w: ["naald"] }
    },
    "match|Kijk goed naar de naalden. Welke boom is het? Trek een lijn.": {
      "#nl1-om-naaldspar": { a: "de spar: naalden een voor een" },
      "#nl1-om-naaldlariks": { a: "de lariks: naalden in een bosje" },
      "#nl1-om-naaldden": { a: "de den: naalden met z’n tweeën" }
    },
    "tf|Is het waar? Kruis aan.": {
      "Alle dennen hebben naalden en kegels.": { a: "waar", w: ["niet waar"] },
      "De spar heeft grote, ronde bladeren.": { a: "niet waar", w: ["waar"] },
      "De den maakt eikels.": { a: "niet waar", w: ["waar"] },
      "De lariks verliest zijn naalden.": { a: "waar", w: ["niet waar"] },
      "Een naald is zo breed als je hand.": { a: "niet waar", w: ["waar"] },
      "Een naald is dun en smal.": { a: "waar", w: ["niet waar"] },
      "De spar blijft groen in de winter.": { a: "waar", w: ["niet waar"] },
      "De den is kaal in de winter.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Welke boom ben ik? Lees en kruis aan.": {
      "Mijn naalden zitten een voor een aan de tak. Ze prikken.": { a: "de spar", w: ["de den","de lariks"] },
      "Ik blijf groen. Mijn naalden zijn lang en zitten twee aan twee.": { a: "de den", w: ["de lariks","de spar"] },
      "Mijn naalden zijn zacht. In de winter ben ik kaal.": { a: "de lariks", w: ["de spar","de den"] },
      "Mijn naalden zitten in een bosje. In de herfst worden ze geel.": { a: "de lariks", w: ["de den","de spar"] },
      "Mijn naalden zitten met z’n tweeën bij elkaar.": { a: "de den", w: ["de spar","de lariks"] }
    },
    "fill|Schrijf de naam.": {
      "de #nl1-om-naaldden": { a: "den" },
      "de #nl1-om-naaldspar": { a: "spar" },
      "de #nl1-om-naaldlariks": { a: "lariks" }
    },
  },
  "G2-907": {
    "order|Luister. Schrijf 1 tot en met 5.": {
      "#nl1-sm-sta2": { a: "2" },
      "#nl1-sm-sta5": { a: "5" },
      "#nl1-sm-sta4": { a: "4" },
      "#nl1-sm-sta1": { a: "1" },
      "#nl1-sm-sta3": { a: "3" }
    },
    "steps|Wat gebeurt er eerst? Schrijf 1 tot en met 5.": {
      "Een rijke vrouw woont in Stavoren. #nl1-sm-sta1": { a: "1" },
      "Haar ring komt terug in een vis. #nl1-sm-sta4": { a: "4" },
      "Zand houdt de schepen tegen. Zij wordt arm. #nl1-sm-sta5": { a: "5" },
      "De schipper brengt graan mee. #nl1-sm-sta2": { a: "2" },
      "Boos laat zij het graan in zee gooien. #nl1-sm-sta3": { a: "3" }
    },
    "ask|Lees en kruis aan.": {
      "Waar komt haar ring terug?": { a: "in een vis", w: ["op het strand","in het graan"] },
      "Wat doet de vrouw met het graan?": { a: "Ze laat het in zee gooien.", w: ["Ze bakt er brood van.","Ze geeft het aan de armen."] },
      "Wat brengt de schipper mee?": { a: "graan", w: ["goud","zijde"] },
      "Waarom kunnen er geen schepen meer komen?": { a: "Er ligt zand voor de haven.", w: ["Het water is te koud.","Er is geen wind meer."] }
    },
    "steps|Schrijf 1 tot en met 5.": {
      "rijke vrouw": { a: "1" },
      "zand en arm": { a: "5" },
      "ring in de vis": { a: "4" },
      "schip met graan": { a: "2" },
      "graan in zee": { a: "3" }
    },
    "tf|Echt of verzonnen? Kruis aan.": {
      "De ring kwam precies in haar eigen vis terug.": { a: "verzonnen", w: ["echt"] },
      "Stavoren had vroeger een haven.": { a: "echt", w: ["verzonnen"] },
      "Van graan maak je meel voor brood.": { a: "echt", w: ["verzonnen"] },
      "Een zandbank groeide omdat de vrouw gemeen was.": { a: "verzonnen", w: ["echt"] },
      "Stavoren is een stad in Friesland.": { a: "echt", w: ["verzonnen"] }
    },
  },
  "G2-914": {
    "tf|Heeft iedereen dit nodig? Kruis aan.": {
      "een robot #toys/robot": { a: "nee", w: ["ja"] },
      "een ijsje #desserts and sweets/ice_cream": { a: "nee", w: ["ja"] },
      "brood #bakery/bread": { a: "ja", w: ["nee"] },
      "een ballon #toys/balloon": { a: "nee", w: ["ja"] },
      "een bed #furniture/bed": { a: "ja", w: ["nee"] },
      "medicijnen als je ziek bent #nl1-oy6-medicament": { a: "ja", w: ["nee"] },
      "een lolly #desserts and sweets/lollipop": { a: "nee", w: ["ja"] },
      "een vlieger #toys/kite": { a: "nee", w: ["ja"] },
      "water #glasvatten": { a: "ja", w: ["nee"] },
      "een warme jas in de winter #winter/coat": { a: "ja", w: ["nee"] }
    },
    "sort|Nodig of leuk om te hebben? Kruis aan.": {
      "water #glasvatten": { a: "nodig", w: ["leuk om te hebben"] },
      "brood #bakery/bread": { a: "nodig", w: ["leuk om te hebben"] },
      "een vlieger #toys/kite": { a: "leuk om te hebben", w: ["nodig"] },
      "een ballon #toys/balloon": { a: "leuk om te hebben", w: ["nodig"] },
      "een bed #furniture/bed": { a: "nodig", w: ["leuk om te hebben"] },
      "een robot #toys/robot": { a: "leuk om te hebben", w: ["nodig"] },
      "een ijsje #desserts and sweets/ice_cream": { a: "leuk om te hebben", w: ["nodig"] },
      "een warme jas in de winter #winter/coat": { a: "nodig", w: ["leuk om te hebben"] },
      "medicijnen als je ziek bent #nl1-oy6-medicament": { a: "nodig", w: ["leuk om te hebben"] },
      "een lolly #desserts and sweets/lollipop": { a: "leuk om te hebben", w: ["nodig"] }
    },
    "ask|Lees en kruis aan.": {
      "Je gaat morgen kamperen. Er is nog niets te eten. Wat koop je eerst?": { a: "brood en kaas", w: ["een ballon","een spel"] },
      "Je zusje is ziek. Papa heeft tien euro. Wat koopt hij eerst?": { a: "haar medicijn", w: ["een puzzel","snoep"] },
      "Er is geld voor één ding. Het regent en je krijgt natte voeten. Wat koop je?": { a: "nieuwe laarzen", w: ["een vlieger","stickers"] },
      "Je hebt al drie ballen. Je ziet nog een mooie. Wat is slim?": { a: "Ik speel met de ballen die ik heb.", w: ["Ik koop er nog twee.","Ik gooi mijn oude ballen weg."] }
    },
  },
  "K-779": {
    "match|Waarmee eten ze dit vaak? Trek een lijn.": {
      "noedels #nudlar": { a: "met stokjes" },
      "pasta #spaghetti": { a: "met een vork" },
      "soep #suppe": { a: "met een lepel" },
      "roti #nl1-om-roti": { a: "met je hand" }
    },
    "sort|Waarmee eet je het handigst? Kruis aan.": {
      "pasta": { a: "vork", w: ["lepel","hand"] },
      "roti": { a: "hand", w: ["lepel","vork"] },
      "yoghurt": { a: "lepel", w: ["vork","hand"] },
      "pap": { a: "lepel", w: ["vork","hand"] },
      "een boterham": { a: "hand", w: ["lepel","vork"] },
      "aardappels": { a: "vork", w: ["lepel","hand"] },
      "soep": { a: "lepel", w: ["vork","hand"] },
      "een appel": { a: "hand", w: ["lepel","vork"] },
      "broccoli": { a: "vork", w: ["lepel","hand"] }
    },
    "tf|Is het aardig om dit te zeggen? Kruis aan.": {
      "“Wil jij leren hoe je met stokjes eet?”": { a: "ja", w: ["nee"] },
      "“Met je hand eten is vies.”": { a: "nee", w: ["ja"] },
      "“Zo eet je toch niet, gek!”": { a: "nee", w: ["ja"] },
      "“Dat ken ik niet. Hoe smaakt het?”": { a: "ja", w: ["nee"] },
      "“Bah, wat stinkt dat!”": { a: "nee", w: ["ja"] },
      "“Wat eet jij? Mag ik eens kijken?”": { a: "ja", w: ["nee"] },
      "“Nee, dank je. Ik lust het niet.”": { a: "ja", w: ["nee"] },
      "“Jouw eten is raar.”": { a: "nee", w: ["ja"] }
    },
    "ask|Lees en kruis aan.": {
      "Je gaat eten zonder bestek. Wat doe je eerst?": { a: "mijn handen wassen", w: ["mijn mond afvegen","vast een hap nemen"] },
      "Waarmee eet jij een banaan?": { a: "met mijn hand", w: ["met een soeplepel","met een rietje"] },
      "Jip eet noedels met stokjes. Waarom kan hij dat zo goed?": { a: "Hij heeft veel geoefend.", w: ["Zijn stokjes plakken een beetje.","Noedels zijn plat."] },
      "Je weet niet hoe je iets eet. Wat doe je?": { a: "Ik kijk en vraag hoe het moet.", w: ["Ik zeg dat het vies is.","Ik loop van tafel."] }
    },
  },
  "G1-958": {
    "match|Luister. Wat doe je? Trek een lijn.": {
      "een luisterverhaal #ljudbok": { a: "Ik hoor een stem. De plaatjes bedenk ik zelf." },
      "een boek #classroom/book": { a: "Ik kijk naar de letters en de plaatjes." },
      "een tablet #tablet-klick": { a: "Ik kijk, luister en tik op het scherm." }
    },
    "ask|Wat past het best? Kruis aan.": {
      "Je zit in de auto en wordt misselijk van lezen. Wat past?": { a: "een luisterverhaal", w: ["een boek met kleine letters"] },
      "Je wilt zelf woorden lezen en bladzijden omslaan.": { a: "een boek", w: ["een luisterverhaal"] },
      "Het licht is uit en je ligt in bed. Je wilt nog een verhaal.": { a: "een luisterverhaal", w: ["een boek met veel plaatjes"] },
      "Je wilt opa in een ander land zien en spreken.": { a: "videobellen op de tablet", w: ["een boek over verre landen"] },
      "Je wilt zien hoe een das een hol graaft. Wat past?": { a: "een filmpje op de tablet", w: ["een verhaal zonder plaatjes"] }
    },
    "tf|Slim met de tablet? Kruis aan.": {
      "Ik spreek af hoelang ik kijk.": { a: "slim", w: ["niet slim"] },
      "Ik kijk de hele dag.": { a: "niet slim", w: ["slim"] },
      "Ik druk op alles wat knippert.": { a: "niet slim", w: ["slim"] },
      "Ik vraag eerst of het mag.": { a: "slim", w: ["niet slim"] },
      "Ik kijk stiekem onder mijn deken.": { a: "niet slim", w: ["slim"] },
      "Ik leg de tablet weg als ik ga slapen.": { a: "slim", w: ["niet slim"] },
      "Ik stop als het tijd is.": { a: "slim", w: ["niet slim"] },
      "Ik vul mijn naam en adres in.": { a: "niet slim", w: ["slim"] }
    },
  },
  "G1-833": {
    "art|Tel de klontjes. Schrijf het getal erachter.": {
      "een pakje chocolademelk #nl1-om-chocomel": { a: "6" },
      "een glas limonade #nl1-om-limonade": { a: "5" },
      "een glas cola #nl1-om-glascola": { a: "7" },
      "een glas appelsap #nl1-om-glasappel": { a: "6" }
    },
    "pick|Wat drink je bij dorst? Kruis twee dingen aan zonder suiker.": {
      "appelsap #nl1-om-glasappel": "nee",
      "water #glasvatten": "ja",
      "thee zonder suiker #kitchen tools/teapot": "ja",
      "cola #nl1-om-glascola": "nee",
      "limonade #nl1-om-limonade": "nee"
    },
    "art|Hoeveel klontjes suiker? Tel en schrijf het getal.": {
      "een glas limonade #nl1-om-limonade": { a: "5" },
      "een glas cola #nl1-om-glascola": { a: "7" },
      "een glas appelsap #nl1-om-glasappel": { a: "6" },
      "een pakje chocolademelk #nl1-om-chocomel": { a: "6" }
    },
    "ask|Kijk naar de klontjes. Kruis aan.": {
      "Waar zit de minste suiker in?": { a: "een glas limonade", w: ["een glas cola","een glas appelsap","een pakje chocolademelk"] },
      "Hoeveel klontjes zitten er in een glas water?": { a: "geen", w: ["drie","tien"] },
      "Waar zit de meeste suiker in?": { a: "een glas cola", w: ["een pakje chocolademelk","een glas limonade","een glas appelsap"] },
      "In welke twee zit evenveel suiker?": { a: "appelsap en chocolademelk", w: ["cola en appelsap","cola en chocolademelk","limonade en appelsap","limonade en chocolademelk"] }
    },
    "fill|Reken uit.": {
      "een glas appelsap en een glas limonade samen": { a: "11" },
      "twee keer een glas limonade": { a: "10" },
      "een glas limonade en een pakje chocolademelk samen": { a: "11" },
      "een glas cola en een pakje chocolademelk samen": { a: "13" },
      "een pakje chocolademelk en een glas limonade samen": { a: "11" },
      "een pakje chocolademelk en een glas cola samen": { a: "13" },
      "een glas appelsap en een glas cola samen": { a: "13" },
      "een glas cola en een glas limonade samen": { a: "12" },
      "een pakje chocolademelk en een glas appelsap samen": { a: "12" },
      "twee keer een pakje chocolademelk": { a: "12" },
      "een glas limonade en een glas cola samen": { a: "12" },
      "twee keer een glas appelsap": { a: "12" },
      "een glas limonade en een glas appelsap samen": { a: "11" },
      "een glas cola en een glas appelsap samen": { a: "13" },
      "een glas appelsap en een pakje chocolademelk samen": { a: "12" }
    },
  },
  "G1-669": {
    "tf|Is dat eerlijk stemmen? Kruis aan.": {
      "Je mag kiezen wat jij wilt.": { a: "eerlijk", w: ["niet eerlijk"] },
      "Bram mag drie keer stemmen.": { a: "niet eerlijk", w: ["eerlijk"] },
      "Juf telt alleen de stemmen van haar vrienden.": { a: "niet eerlijk", w: ["eerlijk"] },
      "Meisjes mogen niet stemmen.": { a: "niet eerlijk", w: ["eerlijk"] },
      "Wie het hardst roept, wint.": { a: "niet eerlijk", w: ["eerlijk"] },
      "We tellen alle stemmen.": { a: "eerlijk", w: ["niet eerlijk"] },
      "Ook wie verliest, doet weer mee.": { a: "eerlijk", w: ["niet eerlijk"] },
      "Ieder kind heeft één stem.": { a: "eerlijk", w: ["niet eerlijk"] }
    },
    "fill|Reken uit.": {
      "Hoeveel stemmen heeft “zingen” meer dan “voorlezen”?": { a: "3" },
      "Hoeveel stemmen heeft “schilderen” meer dan “dansen”?": { a: "4" },
      "Hoeveel stemmen heeft “peer” meer dan “banaan”?": { a: "6" },
      "Hoeveel stemmen heeft “speeltuin” meer dan “dierentuin”?": { a: "5" },
      "Hoeveel stemmen heeft “muziek” meer dan “boek”?": { a: "3" }
    },
  },
  "G1-661": {
    "tf|Mag dat in het park? Kruis aan.": {
      "takken van de boom breken #nl1-sm-takbreken": { a: "nee", w: ["ja"] },
      "afval in de bak gooien #nl1-sy6-jette": { a: "ja", w: ["nee"] },
      "afval in het gras laten liggen #nl1-sy6-dechetparc": { a: "nee", w: ["ja"] },
      "afval prikken #nl1-sm-prikker": { a: "ja", w: ["nee"] },
      "op het bankje zitten #nl1-om-bankje": { a: "ja", w: ["nee"] },
      "een blikje in de sloot gooien #nl1-sm-blikjesloot": { a: "nee", w: ["ja"] },
      "planten water geven #nl1-sy1-arrose": { a: "ja", w: ["nee"] }
    },
    "sort|Waar hoort het? Kruis aan.": {
      "een klokhuis": { a: "groente en fruit", w: ["papier","statiegeld"] },
      "een oude krant": { a: "papier", w: ["groente en fruit","statiegeld"] },
      "een leeg blikje fris": { a: "statiegeld", w: ["groente en fruit","papier"] },
      "een leeg waterflesje": { a: "statiegeld", w: ["groente en fruit","papier"] },
      "een aardappelschil": { a: "groente en fruit", w: ["papier","statiegeld"] },
      "een bananenschil": { a: "groente en fruit", w: ["papier","statiegeld"] },
      "een kartonnen doos": { a: "papier", w: ["groente en fruit","statiegeld"] },
      "een oude tekening": { a: "papier", w: ["groente en fruit","statiegeld"] },
      "een grote colafles": { a: "statiegeld", w: ["groente en fruit","papier"] }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Er ligt gebroken glas bij de glijbaan. Wat doe je?": { a: "Ik raak het niet aan en roep een volwassene.", w: ["Ik raap het op met mijn hand.","Ik gooi er zand over."] },
      "Er ligt een lege chipszak in het gras. Wat doe je?": { a: "Ik breng hem naar de afvalbak.", w: ["Ik schop hem in de sloot.","Ik duw hem onder het bankje."] },
      "De afvalbak is vol. Wat doe je?": { a: "Ik neem mijn afval mee naar huis.", w: ["Ik leg het ernaast.","Ik gooi het in de struiken."] },
      "Je hond poept op het gras. Wat doe je?": { a: "Ik ruim het op met een zakje.", w: ["Ik loop snel door.","Ik leg er een blad op."] }
    },
  },
  "G1-162": {
    "match|Welk plaatje hoort bij het weer? Trek een lijn.": {
      "#nl1-sy6-automne": { a: "Het waait. De bladeren vallen." },
      "#nl1-sy6-ete": { a: "Het is warm. We eten een ijsje." },
      "#nl1-sy6-printemps": { a: "Het wordt warmer. De boom staat in bloei." },
      "#nl1-sy6-hiver": { a: "Het vriest. Er ligt sneeuw." }
    },
    "ask|Kijk naar de thermometer. Wat trek je aan? Kruis aan.": {
      "Het is 1 graad. #nl1-om-therm1": { a: "een dikke jas en een muts", w: ["een zwembroek"] },
      "Het is 14 graden. #nl1-om-therm14": { a: "een trui", w: ["een zwembroek"] },
      "Het is 28 graden. #nl1-om-therm28": { a: "een T-shirt en een pet", w: ["een wollen trui"] }
    },
    "ask|Lees de tabel. Kruis aan.": {
      "Wanneer waren er de minste dagen met zon?": { a: "winter", w: ["zomer","herfst"] },
      "Wanneer regende het het minst?": { a: "zomer", w: ["winter","lente"] },
      "Wanneer scheen de zon het vaakst?": { a: "zomer", w: ["winter","lente"] }
    },
    "ask|Lees en kruis aan.": {
      "De krokussen komen op. Welk seizoen begint?": { a: "lente", w: ["herfst","zomer"] },
      "Er ligt ijs op de sloot. Welk seizoen is het?": { a: "winter", w: ["zomer","herfst"] },
      "De bladeren worden bruin en vallen. Welk seizoen is het?": { a: "herfst", w: ["lente","winter"] }
    },
  },
  "G2-905": {
    "fill|Reken uit wat je samen betaalt.": {
      "de haring en het brood: … euro": { a: "7" },
      "het brood en de haring: … euro": { a: "7" }
    },
    "fill|Wat betaal je samen?": {
      "de bloemen en de meloen: … euro": { a: "12" },
      "het brood en de haring: … euro": { a: "7" },
      "de meloen en de haring: … euro": { a: "8" },
      "de haring en het brood: … euro": { a: "7" },
      "de ananas en het brood: … euro": { a: "7" }
    },
    "ask|Lees en kruis aan.": {
      "Een zakje noten kost € 3,50. Hoeveel is dat?": { a: "drie euro en vijftig cent", w: ["vijfendertig euro","vijf euro en drie cent"] },
      "Een bos rozen kost € 4,50. Hoeveel is dat?": { a: "vier euro en vijftig cent", w: ["vijfenveertig euro","vijf euro en vier cent"] },
      "De nectarines kosten € 2,50. Hoeveel is dat?": { a: "twee euro en vijftig cent", w: ["twintig euro en vijf cent","vijf euro en twee cent"] }
    },
  },
  "G2-915": {
    "fill|Kijk in de pot. Schrijf het getal.": {
      "Een step kost … euro.": { a: "20" },
      "Een vlieger kost … euro.": { a: "12" },
      "Een bal kost … euro.": { a: "15" },
      "Een puzzel kost … euro.": { a: "10" },
      "Een knuffel kost … euro.": { a: "16" }
    },
    "fill|Je spaart 2 euro per week. Hoeveel heb je na elke week?": {
      "week 1: … euro": { a: "2" },
      "week 2: … euro": { a: "4" },
      "week 3: … euro": { a: "6" },
      "week 4: … euro": { a: "8" }
    },
    "ask|Kruis aan.": {
      "Je wilt een step van 20 euro. Hoeveel weken spaar je?": { a: "10 weken", w: ["9 weken","12 weken"] },
      "Je wilt een vlieger van 12 euro. Hoeveel weken spaar je?": { a: "6 weken", w: ["5 weken","8 weken"] },
      "Je wilt een bal van 15 euro. Hoeveel weken spaar je?": { a: "5 weken", w: ["4 weken","7 weken"] },
      "Je wilt een puzzel van 10 euro. Hoeveel weken spaar je?": { a: "5 weken", w: ["4 weken","7 weken"] },
      "Je wilt een knuffel van 16 euro. Hoeveel weken spaar je?": { a: "4 weken", w: ["3 weken","6 weken"] }
    },
    "ask|Lees en kruis aan.": {
      "Hoe kun je meer sparen?": { a: "lege flessen inleveren voor statiegeld", w: ["geld uit mama’s tas pakken","alles meteen uitgeven"] },
      "Je spaart, maar je ziet een ijsje. Wat gebeurt er als je het koopt?": { a: "Dan duurt het sparen langer.", w: ["Dan ben je eerder klaar.","Dan wordt de pot voller."] },
      "Waar bewaar je spaargeld goed?": { a: "in een spaarpot of op de bank", w: ["in een la op school","in je open jaszak"] }
    },
    "fill|Je spaart 3 euro per week. Hoeveel heb je na elke week?": {
      "week 1: … euro": { a: "3" },
      "week 2: … euro": { a: "6" },
      "week 3: … euro": { a: "9" },
      "week 4: … euro": { a: "12" }
    },
    "fill|Je spaart 4 euro per week. Hoeveel heb je na elke week?": {
      "week 1: … euro": { a: "4" },
      "week 2: … euro": { a: "8" },
      "week 3: … euro": { a: "12" },
      "week 4: … euro": { a: "16" }
    },
    "fill|Reken uit.": {
      "Je wilt een step van 20 euro. Je spaart … weken.": { a: "10" },
      "Je hebt al 12 euro. Er moet nog … euro bij.": { a: "8" },
      "Je wilt een vlieger van 12 euro. Je spaart … weken.": { a: "6" },
      "Je hebt al 7 euro. Er moet nog … euro bij.": { a: "5" },
      "Je wilt een bal van 15 euro. Je spaart … weken.": { a: "5" },
      "Je hebt al 9 euro. Er moet nog … euro bij.": { a: "6" },
      "Je wilt een puzzel van 10 euro. Je spaart … weken.": { a: "5" },
      "Je hebt al 6 euro. Er moet nog … euro bij.": { a: "4" },
      "Je wilt een knuffel van 16 euro. Je spaart … weken.": { a: "4" },
      "Je hebt al 11 euro. Er moet nog … euro bij.": { a: "5" }
    },
  },
  "G1-934": {
    "pick|Wat hoort bij Koningsdag? Kruis vier dingen aan.": {
      "een tompouce #nl1-om-tompouce": "ja",
      "een paasei #easter/egg": "nee",
      "zaklopen #nl1-sm-zaklopen": "ja",
      "een versierde boom #jul": "nee",
      "muziek in de straat #music/trumpet": "ja",
      "een oranje kroon #oranje-kroon": "ja",
      "een wortel in je schoen #nl1-om-schoen": "nee",
      "de vlag met een wimpel #nl1-om-vlagwimpel": "ja",
      "een letter van chocola #nl1-om-chocoletter": "nee",
      "de vrijmarkt #nl1-sm-kleedje": "ja"
    },
    "pick|Wat hoort bij Koningsdag? Kruis vijf dingen aan.": {
      "een versierde boom #jul": "nee",
      "een oranje kroon #oranje-kroon": "ja",
      "de vlag met een wimpel #nl1-om-vlagwimpel": "ja",
      "een wortel in je schoen #nl1-om-schoen": "nee",
      "een tompouce #nl1-om-tompouce": "ja",
      "een letter van chocola #nl1-om-chocoletter": "nee",
      "zaklopen #nl1-sm-zaklopen": "ja",
      "muziek in de straat #music/trumpet": "ja",
      "een paasei #easter/egg": "nee",
      "de vrijmarkt #nl1-sm-kleedje": "ja"
    },
    "ask|Lees en kruis aan.": {
      "Wat is de vrijmarkt?": { a: "een markt waar je oude spullen verkoopt", w: ["een markt waar alles gratis is","een markt voor de koning"] },
      "Wat vieren we op Koningsdag?": { a: "de verjaardag van de koning", w: ["het begin van de lente","het einde van het schooljaar"] },
      "Wat verkoop je op de vrijmarkt?": { a: "spullen die ik niet meer gebruik", w: ["spullen van de buren","nieuwe spullen uit de winkel"] },
      "Hoe heet de koning?": { a: "Willem-Alexander", w: ["Máxima","Sint-Maarten"] },
      "Welke kleur dragen veel mensen op Koningsdag?": { a: "oranje", w: ["paars","bruin"] }
    },
    "pick|Wat hoort bij Koningsdag? Kruis vijf woorden aan.": {
      "de tompouce": "ja",
      "eieren zoeken": "nee",
      "zaklopen": "ja",
      "de koning": "ja",
      "de letter van chocola": "nee",
      "oranje": "ja",
      "de kerststal": "nee",
      "de vrijmarkt": "ja",
      "de wimpel": "ja",
      "kruidnoten": "nee"
    },
    "steps|Op de vrijmarkt. Schrijf 1, 2, 3, 4.": {
      "Ik rol mijn kleedje uit.": { a: "1" },
      "Ik verkoop mijn oude speelgoed.": { a: "3" },
      "Ik ruim alles weer op.": { a: "4" },
      "Ik leg mijn spullen neer en bedenk een prijs.": { a: "2" }
    },
  },
  "G1-766": {
    "ask|Zoek het feest in de kring. Kruis de maand aan.": {
      "In welke maand is Koningsdag? #oranje-kroon": { a: "april", w: ["oktober","februari"] },
      "In welke maand is Dierendag? #animals/dog": { a: "oktober", w: ["december","april"] },
      "In welke maand is Sint-Maarten? #martinslaterne": { a: "november", w: ["februari","juni"] },
      "In welke maand is Sinterklaas? #nl1-om-mijter": { a: "december", w: ["april","augustus"] },
      "In welke maand is Kerst? #jul": { a: "december", w: ["mei","september"] }
    },
    "ask|Kruis de maand aan.": {
      "In welke maand is Dierendag? #animals/dog": { a: "oktober", w: ["december","april"] },
      "In welke maand is Sinterklaas? #nl1-om-mijter": { a: "december", w: ["april","augustus"] },
      "In welke maand is Kerst? #jul": { a: "december", w: ["mei","september"] },
      "In welke maand is Sint-Maarten? #martinslaterne": { a: "november", w: ["februari","juni"] },
      "In welke maand is Koningsdag? #oranje-kroon": { a: "april", w: ["oktober","februari"] }
    },
    "ask|Lees de kring. Kruis aan.": {
      "Welk feest komt meteen na Dierendag?": { a: "Sint-Maarten", w: ["Koningsdag","Kerst"] },
      "Welke twee feesten staan in dezelfde maand?": { a: "Sinterklaas en Kerst", w: ["Kerst en Koningsdag","Dierendag en Kerst"] },
      "Welk feest komt meteen na Sinterklaas?": { a: "Kerst", w: ["Sint-Maarten","Dierendag"] }
    },
  },
  "G1-752": {
    "match|Waar poetst de borstel? Trek een lijn.": {
      "#nl1-om-poetsboven": { a: "de bovenkant: waar je op kauwt" },
      "#nl1-om-poetsbuiten": { a: "de buitenkant: bij je wang" },
      "#nl1-om-poetsbinnen": { a: "de binnenkant: bij je tong" }
    },
    "tf|Is het goed voor je tanden? Kruis aan.": {
      "steeds een slokje cola #At the Supermarket/soda": { a: "niet goed", w: ["goed"] },
      "poetsen voor het slapen #borsta": { a: "goed", w: ["niet goed"] },
      "water drinken #glasvatten": { a: "goed", w: ["niet goed"] },
      "snoepen in bed #easter/candy": { a: "niet goed", w: ["goed"] },
      "naar de tandarts gaan #tandlak": { a: "goed", w: ["niet goed"] },
      "de hele dag een lolly in je mond #desserts and sweets/lollipop": { a: "niet goed", w: ["goed"] },
      "poetsen na het ontbijt #borsta": { a: "goed", w: ["niet goed"] }
    },
    "fill|Waar poetst de borstel? Schrijf op.": {
      "de #nl1-om-poetsbinnen": { a: "binnenkant" },
      "de #nl1-om-poetsboven": { a: "bovenkant" },
      "de #nl1-om-poetsbuiten": { a: "buitenkant" }
    },
    "order|Wat doe je eerst? Schrijf 1, 2, 3.": {
      "Ik poets twee minuten. #borsta": { a: "2" },
      "Ik doe tandpasta op de borstel. #smorjtandkram": { a: "1" },
      "Ik spuug de tandpasta uit. #spotta": { a: "3" }
    },
    "fill|Schrijf de drie B’s op.": {
      "de #nl1-om-poetsboven": { a: "bovenkant" },
      "de #nl1-om-poetsbuiten": { a: "buitenkant" },
      "de #nl1-om-poetsbinnen": { a: "binnenkant" }
    },
    "ask|Kruis aan.": {
      "Hoelang poets je?": { a: "twee minuten", w: ["twee tellen","twee uur"] },
      "Waar poets je bij de bovenkant?": { a: "waar je op kauwt", w: ["waar je tong ligt","waar je wang zit"] },
      "Wie poetst je tanden nog een keer na?": { a: "een volwassene", w: ["ik zelf","mijn broertje"] },
      "Hoe vaak poets je?": { a: "twee keer op een dag", w: ["een keer in de week","als het regent"] }
    },
  },
  "G1-161": {
    "tf|Maak je geluid door te blazen? Kruis aan.": {
      "het fluitje #visselpipa": { a: "ja", w: ["nee"] },
      "de xylofoon #music/xylophone": { a: "nee", w: ["ja"] },
      "de fluit #music/flute": { a: "ja", w: ["nee"] },
      "de bekkens #music/cymbals": { a: "nee", w: ["ja"] },
      "de harp #music/harp": { a: "nee", w: ["ja"] },
      "de trommel #music/drum": { a: "nee", w: ["ja"] },
      "de trombone #music/trombone": { a: "ja", w: ["nee"] },
      "de gitaar #music/guitar": { a: "nee", w: ["ja"] },
      "de saxofoon #music/saxophone": { a: "ja", w: ["nee"] },
      "de trompet #music/trumpet": { a: "ja", w: ["nee"] }
    },
    "sort|Wat doe je? Kruis aan.": {
      "de trommel #music/drum": { a: "slaan", w: ["blazen","tokkelen"] },
      "de bekkens #music/cymbals": { a: "slaan", w: ["blazen","tokkelen"] },
      "de fluit #music/flute": { a: "blazen", w: ["slaan","tokkelen"] },
      "de gitaar #music/guitar": { a: "tokkelen", w: ["blazen","slaan"] },
      "de saxofoon #music/saxophone": { a: "blazen", w: ["slaan","tokkelen"] },
      "de harp #music/harp": { a: "tokkelen", w: ["blazen","slaan"] },
      "de trombone #music/trombone": { a: "blazen", w: ["slaan","tokkelen"] },
      "de xylofoon #music/xylophone": { a: "slaan", w: ["blazen","tokkelen"] },
      "het fluitje #visselpipa": { a: "blazen", w: ["slaan","tokkelen"] },
      "de trompet #music/trumpet": { a: "blazen", w: ["slaan","tokkelen"] }
    },
    "ask|Kruis aan.": {
      "Er zit veel lucht in de fles. Hoe klinkt hij als je blaast?": { a: "laag", w: ["hoog"] },
      "Er zit weinig lucht in de fles. Hoe klinkt hij als je blaast?": { a: "hoog", w: ["laag"] },
      "Wat trilt er als je over de fles blaast?": { a: "de lucht", w: ["de dop"] }
    },
    "tf|Is het waar? Kruis aan.": {
      "Een fluit werkt zonder lucht.": { a: "niet waar", w: ["waar"] },
      "In een lege fles zit lucht.": { a: "waar", w: ["niet waar"] },
      "Een fluit maakt geluid met lucht.": { a: "waar", w: ["niet waar"] },
      "In een lege fles zit water.": { a: "niet waar", w: ["waar"] },
      "Een muis piept hoog.": { a: "waar", w: ["niet waar"] },
      "Een muis bromt laag.": { a: "niet waar", w: ["waar"] },
      "Een trommel maakt geluid door te blazen.": { a: "niet waar", w: ["waar"] },
      "Een grote toeter klinkt laag.": { a: "waar", w: ["niet waar"] }
    },
  },
  "G1-852": {
    "tf|Klopt het? Kruis aan.": {
      "Het digibord hangt tussen de kast en de deur.": { a: "klopt", w: ["klopt niet"] },
      "De plant staat tussen de kast en het digibord.": { a: "klopt niet", w: ["klopt"] },
      "De deur zit rechts van het raam.": { a: "klopt niet", w: ["klopt"] },
      "Het raam zit links van het digibord.": { a: "klopt", w: ["klopt niet"] },
      "De deur zit links van de kast.": { a: "klopt niet", w: ["klopt"] },
      "De deur zit tussen de plant en het digibord.": { a: "klopt niet", w: ["klopt"] },
      "Het raam zit links van de deur.": { a: "klopt niet", w: ["klopt"] },
      "De deur zit rechts van de kast.": { a: "klopt", w: ["klopt niet"] },
      "De deur zit rechts van de plant.": { a: "klopt niet", w: ["klopt"] },
      "Het raam zit rechts van het digibord.": { a: "klopt niet", w: ["klopt"] },
      "De kast staat tussen de deur en het raam.": { a: "klopt niet", w: ["klopt"] },
      "De deur zit links van het raam.": { a: "klopt", w: ["klopt niet"] },
      "De kast staat rechts van de deur.": { a: "klopt niet", w: ["klopt"] },
      "De kast staat links van de plant.": { a: "klopt niet", w: ["klopt"] },
      "Het digibord hangt tussen de deur en de plant.": { a: "klopt", w: ["klopt niet"] },
      "De kast staat tussen de deur en het digibord.": { a: "klopt niet", w: ["klopt"] },
      "De deur zit links van de plant.": { a: "klopt", w: ["klopt niet"] },
      "Het raam zit tussen de deur en het digibord.": { a: "klopt", w: ["klopt niet"] },
      "Het digibord hangt tussen de plant en de kast.": { a: "klopt", w: ["klopt niet"] },
      "De plant staat links van het raam.": { a: "klopt niet", w: ["klopt"] },
      "De plant staat rechts van de kast.": { a: "klopt niet", w: ["klopt"] },
      "Het raam zit rechts van de deur.": { a: "klopt", w: ["klopt niet"] },
      "De kast staat links van de deur.": { a: "klopt", w: ["klopt niet"] },
      "De plant staat tussen de kast en de deur.": { a: "klopt niet", w: ["klopt"] },
      "De deur zit tussen de kast en het raam.": { a: "klopt", w: ["klopt niet"] },
      "De plant staat rechts van de deur.": { a: "klopt", w: ["klopt niet"] },
      "De plant staat rechts van het raam.": { a: "klopt", w: ["klopt niet"] },
      "De kast staat rechts van de plant.": { a: "klopt", w: ["klopt niet"] },
      "Het raam zit rechts van de plant.": { a: "klopt niet", w: ["klopt"] },
      "Het digibord hangt links van het raam.": { a: "klopt niet", w: ["klopt"] },
      "Het raam zit links van de plant.": { a: "klopt", w: ["klopt niet"] },
      "De plant staat links van de deur.": { a: "klopt niet", w: ["klopt"] },
      "Het digibord hangt rechts van het raam.": { a: "klopt", w: ["klopt niet"] },
      "De plant staat links van de kast.": { a: "klopt", w: ["klopt niet"] },
      "De kast staat rechts van het raam.": { a: "klopt niet", w: ["klopt"] }
    },
    "ask|Kruis aan.": {
      "Wat zie je meteen links van het raam?": { a: "de deur", w: ["het digibord","de kast","de plant"] }
    },
  },
  "G1-930": {
    "sort|In welk vak hoort het? Kruis aan.": {
      "tomaat #vegetables/tomato": { a: "groente en fruit", w: ["brood, granen, aardappelen","drinken"] },
      "rijst #schale-reis": { a: "brood, granen, aardappelen", w: ["groente en fruit","drinken"] },
      "pasta #nl1-oy6-pates": { a: "brood, granen, aardappelen", w: ["groente en fruit","drinken"] },
      "water #glasvatten": { a: "drinken", w: ["groente en fruit","brood, granen, aardappelen"] },
      "appel #fruits/apple": { a: "groente en fruit", w: ["brood, granen, aardappelen","drinken"] },
      "thee zonder suiker #kitchen tools/teapot": { a: "drinken", w: ["groente en fruit","brood, granen, aardappelen"] },
      "aardappel #vegetables/potato": { a: "brood, granen, aardappelen", w: ["groente en fruit","drinken"] },
      "aardbei #fruits/strawberry": { a: "groente en fruit", w: ["brood, granen, aardappelen","drinken"] },
      "peer #fruits/pear": { a: "groente en fruit", w: ["brood, granen, aardappelen","drinken"] },
      "brood #bakery/bread": { a: "brood, granen, aardappelen", w: ["groente en fruit","drinken"] },
      "wortel #vegetables/carrot": { a: "groente en fruit", w: ["brood, granen, aardappelen","drinken"] },
      "banaan #fruits/banana": { a: "groente en fruit", w: ["brood, granen, aardappelen","drinken"] }
    },
    "letters|Schrijf het nummer van het vak.": {
      "pasta #nl1-oy6-pates": { a: "4" },
      "thee zonder suiker #kitchen tools/teapot": { a: "5" },
      "aardappel #vegetables/potato": { a: "4" },
      "noten #walnuesse": { a: "3" },
      "halvarine #nl1-om-halvarine": { a: "2" },
      "wortel #vegetables/carrot": { a: "1" },
      "bonen #nl1-ox2-bonor": { a: "3" },
      "appel #fruits/apple": { a: "1" },
      "vis #At the Supermarket/fish": { a: "3" },
      "tomaat #vegetables/tomato": { a: "1" },
      "ei #bakery/egg": { a: "3" },
      "aardbei #fruits/strawberry": { a: "1" },
      "yoghurt #breakfast/yoghurt": { a: "3" },
      "rijst #schale-reis": { a: "4" },
      "olie #nl1-om-olie": { a: "2" },
      "melk #breakfast/milk": { a: "3" },
      "water #glasvatten": { a: "5" },
      "brood #bakery/bread": { a: "4" },
      "banaan #fruits/banana": { a: "1" },
      "kip #nl1-oy4-poulet": { a: "3" },
      "peer #fruits/pear": { a: "1" },
      "banaan": { a: "1" },
      "halvarine": { a: "2" },
      "vis": { a: "3" },
      "melk": { a: "3" },
      "thee zonder suiker": { a: "5" },
      "aardappel": { a: "4" },
      "noten": { a: "3" },
      "peer": { a: "1" },
      "wortel": { a: "1" },
      "water": { a: "5" },
      "aardbei": { a: "1" },
      "brood": { a: "4" },
      "yoghurt": { a: "3" },
      "ei": { a: "3" },
      "olie": { a: "2" },
      "bonen": { a: "3" },
      "tomaat": { a: "1" },
      "pasta": { a: "4" },
      "rijst": { a: "4" },
      "appel": { a: "1" },
      "kip": { a: "3" }
    },
    "pick|Wat staat niet in de schijf? Kruis drie dingen aan.": {
      "koekje": "ja",
      "peer": "nee",
      "brood": "nee",
      "donut": "ja",
      "water": "nee",
      "snoep": "ja",
      "vis": "nee",
      "noten": "nee",
      "chips": "ja",
      "cola": "ja"
    },
  },
  "G1-764": {
    "match|Welk blad hoort erbij? Trek een lijn.": {
      "de kastanje #kastanie": { a: "blad van de kastanjeboom" },
      "het neusje #ahornfrucht": { a: "blad van de esdoorn" },
      "het beukennootje #buchecker": { a: "blad van de beuk" },
      "de eikel #nl1-oy1-gland": { a: "blad van de eik" },
      "de lindevrucht #lindenfrucht": { a: "blad van de linde" }
    },
    "ask|Welke boom is het? Lees en kruis aan.": {
      "Mijn vrucht draait als een propeller.": { a: "de esdoorn", w: ["de beuk","de kastanjeboom"] },
      "De rand van mijn blad golft. Mijn vrucht heeft een hoedje op.": { a: "de eik", w: ["de linde","de esdoorn"] },
      "Mijn blad lijkt op een hart.": { a: "de linde", w: ["de eik","de esdoorn"] },
      "Mijn blad is glad en glanst. Mijn nootjes hebben drie kanten.": { a: "de beuk", w: ["de linde","de eik"] },
      "Mijn blad lijkt op een hand. Wie ben ik?": { a: "de kastanjeboom", w: ["de eik","de beuk"] }
    },
    "fill|Van welke boom is het blad? Schrijf op.": {
      "de #lindenblatt": { a: "linde" },
      "de #eichenblatt": { a: "eik" },
      "de #buchenblatt": { a: "beuk" },
      "de #kastanienblatt": { a: "kastanjeboom" },
      "de #nl1-oy1-feuilleErable": { a: "esdoorn" }
    },
  },
  "G1-755": {
    "order|De dag van Milan. Schrijf 1, 2, 3, 4.": {
      "voorlezen #nl1-sy6-j-histoire": { a: "4" },
      "wakker #nl1-sy6-j-reveil": { a: "1" }
    },
    "sort|Ochtend, middag of avond? Kruis aan.": {
      "Milan staat op.": { a: "ochtend", w: ["middag","avond"] },
      "Hij eet zijn ontbijt.": { a: "ochtend", w: ["middag","avond"] },
      "Milan gaat in bad en trekt zijn pyjama aan.": { a: "avond", w: ["ochtend","middag"] },
      "Om half drie gaat de school uit.": { a: "middag", w: ["ochtend","avond"] },
      "Het licht gaat uit en hij gaat slapen.": { a: "avond", w: ["ochtend","middag"] },
      "Na school speelt hij met Noor.": { a: "middag", w: ["ochtend","avond"] },
      "Papa leest voor in bed.": { a: "avond", w: ["ochtend","middag"] },
      "Milan eet om twaalf uur zijn brood op.": { a: "middag", w: ["ochtend","avond"] },
      "Hij fietst om acht uur naar school.": { a: "ochtend", w: ["middag","avond"] }
    },
    "ask|Lees en kruis aan.": {
      "Wat doet Milan na het ontbijt?": { a: "naar school gaan", w: ["in bad gaan","slapen"] },
      "Wat doet Milan om zeven uur?": { a: "wakker worden", w: ["slapen","brood eten"] },
      "Wat eet Milan om twaalf uur?": { a: "zijn brood", w: ["zijn ontbijt","het avondeten"] },
      "Hoe laat eten ze samen?": { a: "om zes uur", w: ["om zeven uur","om twaalf uur"] },
      "Wat doet Milan na het bad?": { a: "naar papa luisteren", w: ["naar school gaan","ontbijten"] },
      "Wat doet Milan na school?": { a: "buiten spelen", w: ["ontbijten","slapen"] }
    },
  },
  "G1-877": {
    "match|Wie eet wat? Trek een lijn.": {
      "het konijn #farm animals/rabbit": { a: "gras" },
      "de eekhoorn #ekorre": { a: "een eikel" },
      "de reiger #nl1-oy6-heroncendre": { a: "een kikker" },
      "de egel #forest creatures/hedgehog": { a: "een slak" },
      "de koolmees #talgoxe": { a: "een rups" }
    },
    "order|Maak de keten. Begin met de plant: schrijf 1, 2, 3.": {
      "gras #spring/grass": { a: "1" },
      "vos #forest creatures/fox": { a: "3" },
      "konijn #animals/rabbit": { a: "2" },
      "koolmees #talgoxe": { a: "3" },
      "rups #forest creatures/caterpillar": { a: "2" },
      "eikenblad #eichenblatt": { a: "1" },
      "egel #forest creatures/hedgehog": { a: "3" },
      "sla #vegetables/lettuce": { a: "1" },
      "slak #snigel": { a: "2" },
      "muis #farm animals/mouse": { a: "2" },
      "uil #forest creatures/owl": { a: "3" },
      "eikel #nl1-oy1-gland": { a: "1" },
      "sprinkhaan #forest creatures/grasshopper": { a: "2" },
      "kikker #forest creatures/frog": { a: "3" }
    },
    "ask|Kijk naar de keten. Kruis aan.": {
      "Wat eet het konijn?": { a: "het gras", w: ["de vos","een steen"] },
      "Wie eet het konijn?": { a: "de vos", w: ["het gras","niemand"] },
      "Wie staat aan het begin van de keten?": { a: "een plant", w: ["een dier dat dieren eet","een mens"] },
      "Wie eet de rups?": { a: "de koolmees", w: ["het eikenblad","niemand"] },
      "Wat eet de rups?": { a: "het eikenblad", w: ["de koolmees","een steen"] },
      "Wat eet de slak?": { a: "de sla", w: ["de egel","een steen"] },
      "Wie eet de slak?": { a: "de egel", w: ["de sla","niemand"] },
      "Wat eet de muis?": { a: "de eikel", w: ["de uil","een steen"] },
      "Wie eet de muis?": { a: "de uil", w: ["de eikel","niemand"] },
      "Wat eet de sprinkhaan?": { a: "het gras", w: ["de kikker","een steen"] },
      "Wie eet de sprinkhaan?": { a: "de kikker", w: ["het gras","niemand"] }
    },
    "ask|Denk na en kruis aan.": {
      "Stel: het gras is er niet meer. Wat gebeurt er met het konijn?": { a: "Het konijn heeft minder te eten.", w: ["Het konijn heeft meer te eten.","Er verandert niets."] },
      "Stel: de rups is er niet meer. Wie krijgt er honger?": { a: "de koolmees", w: ["het eikenblad","de zon"] },
      "Stel: de slak is er niet meer. Wie krijgt er honger?": { a: "de egel", w: ["de sla","de zon"] },
      "Stel: de eikel is er niet meer. Wat gebeurt er met de muis?": { a: "De muis heeft minder te eten.", w: ["De muis heeft meer te eten.","Er verandert niets."] },
      "Stel: het gras is er niet meer. Wat gebeurt er met de sprinkhaan?": { a: "De sprinkhaan heeft minder te eten.", w: ["De sprinkhaan heeft meer te eten.","Er verandert niets."] },
      "Stel: het konijn is er niet meer. Wie krijgt er honger?": { a: "de vos", w: ["het gras","de zon"] },
      "Stel: de sla is er niet meer. Wat gebeurt er met de slak?": { a: "De slak heeft minder te eten.", w: ["De slak heeft meer te eten.","Er verandert niets."] },
      "Stel: de muis is er niet meer. Wie krijgt er honger?": { a: "de uil", w: ["de eikel","de zon"] },
      "Stel: het eikenblad is er niet meer. Wat gebeurt er met de rups?": { a: "De rups heeft minder te eten.", w: ["De rups heeft meer te eten.","Er verandert niets."] },
      "Stel: de sprinkhaan is er niet meer. Wie krijgt er honger?": { a: "de kikker", w: ["het gras","de zon"] }
    },
  },
};
