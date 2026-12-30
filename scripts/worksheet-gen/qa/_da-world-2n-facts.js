/**
 * _da-world-2n-facts.js: every closed item of batch da-world-2n (kind | heading | row => right~wrong/wrong), read one by one by the author on 29 December 2026
 * against da/world-2n/SOURCES.md; PLACE: where the thing lies in the drawing (looked at on the sheets); SEQ: what comes before what.
 * What hangs on the drawing of one copy (votes, degrees, birds, the map, the postcard) is worked out again in verify-da-world-2n.js.
 */
'use strict';
const FACTS = {
 "G2-742": {
  "ask|Gåde: Hvem er jeg? Sæt kryds.": {
   "Min kant går ind og ud i runde bugter.": "egeblad~bregne/bøgeblad/egern/mos/musvåge/rød fluesvamp/skovsyre/snegl/spætte",
   "Min kant er næsten glat, og om efteråret bliver jeg gylden.": "bøgeblad~bregne/egeblad/egern/mos/musvåge/rød fluesvamp/skovsyre/snegl/spætte",
   "Jeg springer fra gren til gren og har en busket hale.": "egern~bregne/bøgeblad/egeblad/mos/musvåge/rød fluesvamp/skovsyre/snegl/spætte",
   "Jeg kryber langsomt og efterlader et blankt spor.": "snegl~bregne/bøgeblad/egeblad/egern/mos/musvåge/rød fluesvamp/skovsyre/spætte",
   "Mine blade er lange og delt i mange små flige.": "bregne~bøgeblad/egeblad/egern/mos/musvåge/rød fluesvamp/skovsyre/snegl/spætte",
   "Min hat har hvide pletter, og jeg er giftig.": "rød fluesvamp~bregne/bøgeblad/egeblad/egern/mos/musvåge/skovsyre/snegl/spætte",
   "Jeg svæver højt oppe og kigger ned efter mus.": "musvåge~bregne/bøgeblad/egeblad/egern/mos/rød fluesvamp/skovsyre/snegl/spætte",
   "Jeg hakker i træet med mit næb.": "spætte~bregne/bøgeblad/egeblad/egern/mos/musvåge/rød fluesvamp/skovsyre/snegl",
   "Jeg ligger som en blød, grøn pude på sten og stubbe.": "mos~bregne/bøgeblad/egeblad/egern/musvåge/rød fluesvamp/skovsyre/snegl/spætte",
   "Jeg har tre små blade, der ligner hjerter.": "skovsyre~bregne/bøgeblad/egeblad/egern/mos/musvåge/rød fluesvamp/snegl/spætte"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad har både musvågen og spætten?": "næb og fjer~fire ben/pels og hale",
   "Hvad er forskellen på en fluesvamp og mos?": "Fluesvampen er en svamp og ikke en plante.~Fluesvampen kan ikke gro i skoven./Mosset er altid højere end svampen.",
   "I så ingen egern i dag. Hvad ved I så helt sikkert?": "at I ikke så nogen i dag~at der ikke bor egern i skoven/at egernene er flyttet",
   "I vil vide, om der er lige så mange snegle i morgen. Hvad gør I?": "leder samme sted igen~gætter på et tal/leder i en anden skov",
   "Vejret er varmt og tørt. Hvorfor sidder sneglen under et vådt blad?": "Der tørrer den ikke ud.~Der er lysest./Der er varmest."
  }
 },
 "G2-017": {
  "match|Hvem har lavet sporet? Forbind.": {
   "#da2n-ox2-kottmus": "mus",
   "#da2n-ozd-spaettehul": "spætte",
   "#da2n-ozd-muldskud": "muldvarp",
   "#da2n-ozd-raaplet": "rådyr",
   "#da2n-ox2-kottekorre": "egern",
   "#da2n-ozd-raevegrav": "ræv"
  },
  "match|Læs. Hvem har lavet sporet? Forbind.": {
   "Der ligger små, mørke og blanke kugler i græsset. #da2n-ozd-raaplet": "rådyr",
   "Koglen er flosset med lange trævler. #da2n-ox2-kottekorre": "egern",
   "Der er et stort hul i skrænten med sand foran. #da2n-ozd-raevegrav": "ræv",
   "Koglen er gnavet helt glat. #da2n-ox2-kottmus": "mus",
   "Der er flere små bunker af løs jord. #da2n-ozd-muldskud": "muldvarp",
   "Der er et rundt hul højt oppe i stammen. #da2n-ozd-spaettehul": "spætte"
  },
  "ask|Hvem har været her? Sæt kryds.": {
   "Foran et stort hul ligger sand, fjer og en knogle.": "ræven~muldvarpen/rådyret",
   "Et dyr er sprunget over grøften. Der er små aftryk af klove.": "rådyret~egernet/ræven",
   "Under granen ligger en flosset kogle og en bunke skæl.": "egernet~muldvarpen/ræven",
   "På græsplænen er der kommet tre nye bunker jord i nat.": "muldvarpen~rådyret/spætten",
   "En kogle sidder fast i en sprække i barken. Frøene er hakket ud.": "spætten~egernet/musen",
   "Inde under en stub ligger en kogle, der er gnavet helt glat.": "musen~ræven/spætten"
  }
 },
 "G2-698": {
  "sort|Hvad spiser dyret mest? Sæt ring om.": {
   "ugle #forest creatures/owl": "dyr",
   "hare #hare": "planter",
   "rådyr #radjur": "planter",
   "musvåge #da2n-on2-buizerd": "dyr",
   "pindsvin #forest creatures/hedgehog": "dyr",
   "larve #da2n-op-larv": "planter",
   "edderkop #spindel-ovan": "dyr"
  },
  "fill|Byg kæden. Skriv ordene.": {
   "Først i kæden er planten: [?]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [_]. @agern mus ugle": "agern",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [?]. Sidst i kæden kommer: [_]. @agern mus ugle": "mus",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [?]. @agern mus ugle": "ugle",
   "Først i kæden er planten: [?]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [_]. @bøgeblad larve musvit": "bøgeblad",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [?]. Sidst i kæden kommer: [_]. @bøgeblad larve musvit": "larve",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [?]. @bøgeblad larve musvit": "musvit",
   "Først i kæden er planten: [?]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [_]. @græs hare ræv": "græs",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [?]. Sidst i kæden kommer: [_]. @græs hare ræv": "hare",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [?]. @græs hare ræv": "ræv",
   "Først i kæden er planten: [?]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [_]. @korn markmus musvåge": "korn",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [?]. Sidst i kæden kommer: [_]. @korn markmus musvåge": "markmus",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [?]. @korn markmus musvåge": "musvåge",
   "Først i kæden er planten: [?]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [_]. @blåmejse egeblad larve": "egeblad",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [?]. Sidst i kæden kommer: [_]. @blåmejse egeblad larve": "larve",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [?]. @blåmejse egeblad larve": "blåmejse"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Spurvehøgen flyver hurtigt mellem træerne. Hvad jager den?": "små fugle~agern/grønne blade",
   "Rådyret spiser knopper, urter og blade. Hvad er rådyret?": "en planteæder~en svamp/et rovdyr",
   "Pilen går fra agern til mus. Hvad betyder det?": "Agernet bliver spist af musen.~Musen bliver spist af agernet./Musen bor inde i agernet.",
   "Der er huller i bladene på bøgen. Hvem har spist af dem?": "larver~ræve/ugler",
   "Hvad er altid først i en fødekæde?": "en plante~en sten/et rovdyr",
   "Det er nat, og uglen lytter. Hvad vil den gerne fange?": "mus~kogler/larver"
  },
  "fill|Skriv ordene i kæden. Der er ét ord for meget.": {
   "Først i kæden er planten: [?]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [_]. @græs hare ræv sten": "græs",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [?]. Sidst i kæden kommer: [_]. @græs hare ræv sten": "hare",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [?]. @græs hare ræv sten": "ræv",
   "Først i kæden er planten: [?]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [_]. @korn markmus musvåge vind": "korn",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [?]. Sidst i kæden kommer: [_]. @korn markmus musvåge vind": "markmus",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [?]. @korn markmus musvåge vind": "musvåge",
   "Først i kæden er planten: [?]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [_]. @blåmejse egeblad larve sol": "egeblad",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [?]. Sidst i kæden kommer: [_]. @blåmejse egeblad larve sol": "larve",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [?]. @blåmejse egeblad larve sol": "blåmejse",
   "Først i kæden er planten: [?]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [_]. @agern mus regn ugle": "agern",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [?]. Sidst i kæden kommer: [_]. @agern mus regn ugle": "mus",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [?]. @agern mus regn ugle": "ugle",
   "Først i kæden er planten: [?]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [_]. @bøgeblad larve musvit sand": "bøgeblad",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [?]. Sidst i kæden kommer: [_]. @bøgeblad larve musvit sand": "larve",
   "Først i kæden er planten: [_]. Dyret, der spiser planten, er: [_]. Sidst i kæden kommer: [?]. @bøgeblad larve musvit sand": "musvit"
  },
  "ask|Tænk, og sæt kryds.": {
   "Hvad sker der, hvis alle planter forsvinder?": "Både planteædere og rovdyr mangler mad.~Planteæderne begynder at spise sten./Rovdyrene får mere mad.",
   "Hvad skal en plante bruge for at vokse?": "lys, vand og luft~mørke og tør jord/små dyr",
   "Musvitten spiser larver. Larver spiser blade. Hvad mangler musvitten, hvis bladene er væk?": "larver~kogler/svampe",
   "Et år er der næsten ingen mus i skoven. Hvem får svært ved at finde mad?": "uglen~haren/rådyret",
   "Ræven spiser mus og også brombær. Hvad spiser ræven?": "både dyr og planter~kun dyr/kun planter"
  }
 },
 "G2-600": {
  "sort|Hvem eller hvad hjælper frøet på vej? Sæt kryds.": {
   "mælkebøttefrø #pusteblume": "vind",
   "agern #da2n-oq1-gland": "dyr",
   "ahornfrø #ahornfrucht": "vind",
   "birkefrø #da2n-ozd-birkefroe": "vind",
   "lindefrø #lindenfrucht": "vind",
   "burre #da2n-om-borre": "dyr",
   "rønnebær #ronnbar": "dyr",
   "brombær #fruits/blackberry": "dyr"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Et birkefrø er stort og tungt.": "forkert",
   "Et agern svæver i luften.": "forkert",
   "Fugle flytter frø.": "rigtigt",
   "Mælkebøtten går på sine rødder.": "forkert",
   "Et frø kommer fra en plante.": "rigtigt",
   "Vinden flytter frø.": "rigtigt",
   "Et frø har små ben.": "forkert",
   "Ahornens frø har en vinge.": "rigtigt"
  },
  "match|Hvordan rejser frøet? Forbind.": {
   "kokosnød #fruits/coconut": "flyder på havet",
   "burre #da2n-om-borre": "hænger fast i pelsen på et dyr",
   "agern #da2n-oq1-gland": "bliver gemt i jorden til vinteren",
   "brombær #fruits/blackberry": "kommer ned i maven på en fugl",
   "mælkebøttefrø #pusteblume": "svæver med en lille faldskærm",
   "ahornfrø #ahornfrucht": "snurrer ned som en lille propel"
  },
  "ask|Tænk, og sæt kryds.": {
   "Hvad gør, at et frø kan svæve længe?": "en vinge eller lette hår~en lang rod/en tyk og hård skal",
   "Hvorfor er rønnebær røde?": "Så ser fuglene dem.~Så bliver de tungere./Så smager de af jordbær.",
   "Der sidder burrer i hundens pels efter turen. Hvad har hunden gjort for planten?": "båret dens frø~givet den vand/spist dens rod",
   "Mange bær har en klar farve. Hvad er det godt for?": "Fuglene får øje på dem.~Bærrene bliver lettere at bære./Farven holder frøet varmt.",
   "Hvorfor er det godt, at frøet kommer langt væk?": "Den nye plante får plads og lys.~Frøet finder mad på vejen./Frøet holder sig tørt på turen."
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvor gemmer skovskaden sin mad?": "i jorden~i sin rede/i åen",
   "Hvor kommer frøene hen?": "til et nyt sted~op i reden/tilbage på busken",
   "Hvad har burren mange af?": "små kroge~lange vinger/søde bær",
   "Hvor lander et af frøene?": "mellem to fliser~i en fuglerede/i en sø",
   "Hvordan kommer frøet ned?": "Det snurrer.~Det falder som en sten./Det glider ned ad stammen.",
   "Hvad kan et glemt agern blive til?": "en ny eg~en ny birk/en ny fugl",
   "Hvad er der inde i bærret?": "hårde frø~blå fjer/små larver",
   "Hvor falder burren af?": "hjemme i haven~inde i skoven/ude på marken",
   "Hvad flytter frøene?": "vinden~en hund/et egern",
   "Hvad er der mere af længere væk fra træet?": "lys~blade/skygge"
  }
 },
 "G2-023": {
  "tf|Rådner det i jorden? Sæt ring om.": {
   "sten #da2n-op-ensten": "nej",
   "papir #da2n-ox2-papperstuss": "ja",
   "bomuldsstof #da2n-ozd-stofbomuld": "ja",
   "æbleskræl #da2n-ozd-aebleskraal": "ja",
   "ske af stål #teraslusikka": "nej",
   "blad #da2n-ox2-lovbrunt": "ja",
   "plastlåg #da2n-ozd-plastlaag": "nej"
  },
  "match|Hvad gør hjælperen i jorden? Forbind.": {
   "bakterier #da2n-ox2-bakterier": "så små",
   "regnorm #daggmask": "trækker blade",
   "svamp #da2n-ox2-svamp": "tynde tråde",
   "bænkebider #gradsugga": "gumler"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Regnormen er et insekt.": "forkert",
   "Det er nemmest for regnormen at grave i blød jord.": "rigtigt",
   "Planterne har glæde af smådyrene i jorden.": "rigtigt",
   "Bænkebidere har det bedst i stærk sol.": "forkert",
   "En svamp er et lille dyr.": "forkert",
   "Uden smådyr ville der ligge mange flere blade på jorden.": "rigtigt",
   "Regnormen laver gange i jorden.": "rigtigt",
   "Det rådner hurtigst, når det fryser.": "forkert",
   "Regnorme har mange ben.": "forkert",
   "Smådyr er mest i gang, når det er varmt.": "rigtigt",
   "Et plastlåg rådner på en vinter.": "forkert",
   "Regnorme hjælper med at lave jord.": "rigtigt",
   "Et tyndt blad rådner før en tyk gren.": "rigtigt",
   "Et blad rådner hurtigere om sommeren end om vinteren.": "rigtigt",
   "En sten bliver til jord på seks uger.": "forkert",
   "Smådyr i jorden gør ingen nytte.": "forkert"
  }
 },
 "G3-718": {
  "sort|Gror det på marker og i haver i Danmark? Sæt ring om.": {
   "ris #da2n-ozd-ris": "nej",
   "ananas #fruits/pineapple": "nej",
   "mango #fruits/mango": "nej",
   "kartoffel #At the Supermarket/potato": "ja",
   "gulerod #vegetables/carrot": "ja",
   "æble #fruits/apple": "ja",
   "grønkål #gruenkohl": "ja",
   "jordbær #fruits/strawberry": "ja",
   "banan #fruits/banana": "nej",
   "rabarber #da2n-ozd-rabarber": "ja",
   "kokosnød #fruits/coconut": "nej"
  },
  "match|Hvor kommer det fra? Forbind.": {
   "honning #breakfast/honey": "hos bierne",
   "sild #da2n-ozz-sild": "ude i havet",
   "æg #At the Supermarket/egg": "hos hønen",
   "æble #fruits/apple": "på et træ",
   "kartoffel #At the Supermarket/potato": "nede i jorden"
  },
  "sort|Hvornår er det i sæson? Sæt ring om.": {
   "grønkål #gruenkohl": "vinter",
   "rosenkål #da2n-ozd-rosenkaal": "vinter",
   "jordbær #fruits/strawberry": "sommer",
   "rødkål #da2n-ozd-roedkaal": "vinter",
   "pastinak #vegetables/parsnip": "vinter",
   "blommer #fruits/plum": "sommer",
   "brombær #fruits/blackberry": "sommer",
   "ærter #At the Supermarket/peas": "sommer"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvordan kan du se, hvilket land en frugt kommer fra?": "Det står på skiltet eller posen.~Det kan ses på farven./Det kan ses på størrelsen.",
   "Hvad vil det sige, at jordbær er i sæson?": "De er modne og bliver plukket nu.~De er billige hele året./De kommer med skib.",
   "Det er februar, og du spiser et dansk æble. Hvordan kan det lade sig gøre?": "Det har ligget i et køligt lager.~Det blev plukket samme morgen./Det voksede på træet i sneen.",
   "Hvilken grøntsag kan stå ude i frost?": "grønkål~agurk/tomat",
   "Hvorfor gror der ikke bananer på de danske marker?": "Her er for koldt til dem.~Jorden er for blød til dem./Markerne er for små til dem.",
   "Det er maj. Hvad kan du købe fra en dansk mark?": "asparges~blommer/rosenkål",
   "Det er oktober. Hvad kan du købe frisk fra marken?": "rosenkål~asparges/ærter",
   "Du vil bage en tærte med danske blommer. Hvornår gør du det?": "i august~i december/i maj",
   "Hvilken måned har både ærter, blommer og brombær?": "august~juni/oktober",
   "Hvad er i sæson lige før sommerferien?": "asparges og ærter~blommer og brombær/kun rosenkål"
  },
  "fill|Find svaret i skemaet. Skriv.": {
   "De har en sten og er i sæson om sommeren:": "blommer",
   "De er i sæson om vinteren:": "rosenkål",
   "De sorte bær:": "brombær",
   "De små, runde kål:": "rosenkål",
   "De ligger i en grøn bælg:": "ærter",
   "De er i sæson i november:": "rosenkål",
   "De er i sæson i juli, men ikke i september:": "ærter",
   "De har en sten indeni:": "blommer",
   "De er i sæson i september og er sorte:": "brombær",
   "De er i sæson i januar:": "rosenkål"
  }
 },
 "G2-123": {
  "sort|Er det lavet af mælk? Sæt ring om.": {
   "æg #At the Supermarket/egg": "nej",
   "saft #At the Supermarket/juice": "nej",
   "yoghurt #da2n-oq1-yaourt": "ja",
   "honning #breakfast/honey": "nej",
   "ost #At the Supermarket/cheese": "ja",
   "syltetøj #breakfast/jam": "nej",
   "rugbrød #da2n-ozg-rugbrodet": "nej",
   "smør #At the Supermarket/butter": "ja",
   "milkshake #desserts and sweets/milkshake": "ja"
  },
  "match|Hvad bliver det til? Forbind.": {
   "Mælken får gode bakterier og bliver tyk.": "yoghurt",
   "Fløden bliver pisket let og luftig.": "flødeskum",
   "Fløden bliver rystet og kærnet længe.": "smør",
   "Mælken bliver til en masse, der bliver presset.": "ost"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Ost bliver lavet af flødeskum.": "forkert",
   "Valle er hård og gul.": "forkert",
   "Smør bliver lavet af fløde.": "rigtigt",
   "Havredrik er ikke mælk.": "rigtigt",
   "Bakterier gør mælk til yoghurt.": "rigtigt",
   "Mælken kommer til mejeriet i kartoner.": "forkert"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad gør osteløben ved mælken?": "Den gør mælken tyk.~Den gør mælken kold./Den gør mælken sød.",
   "Hvad er der tilbage, når ostemassen er taget op?": "valle~mel/smør og sukker",
   "Hvornår begynder en ko at give mælk?": "når den har fået sin første kalv~når den er en uge gammel/når den kommer på græs om foråret",
   "Hvorfor presser børnene ostemassen?": "for at få den tynde væske ud~for at farve den gul/for at gøre den varm",
   "Du ryster fløde i et glas i lang tid. Hvad får du?": "smør~honning/ost"
  }
 },
 "G2-134": {
  "sort|Skal vi bruge det, når vi laver suppe? Sæt ring om.": {
   "gryde #kitchen tools/pot": "ja",
   "lineal #classroom/ruler": "nej",
   "kniv #kitchen tools/knife": "ja",
   "brødrister #kitchen tools/toaster": "nej",
   "suppeske #kitchen tools/ladle": "ja",
   "strygejern #around the house/iron": "nej",
   "skrællekniv #kitchen tools/peeler": "ja",
   "hammer #tools/hammer": "nej"
  }
 },
 "G2-803": {
  "sort|Hvad giver maden meget af? Sæt ring om.": {
   "kartoffel #At the Supermarket/potato": "energi",
   "pasta #At the Supermarket/pasta": "energi",
   "ost #At the Supermarket/cheese": "byggesten",
   "bønner #da2n-ox2-bonor": "byggesten",
   "fisk #At the Supermarket/fish": "byggesten",
   "havregrød #breakfast/porridge": "energi",
   "rugbrød #da2n-ozg-rugbrodet": "energi",
   "æg #At the Supermarket/egg": "byggesten",
   "ris #da2n-ozd-ris": "energi"
  },
  "sort|Hvad giver maden meget af? Sæt kryds.": {
   "peberfrugt #vegetables/bell_pepper": "vitaminer",
   "ris #da2n-ozd-ris": "energi",
   "blomme #fruits/plum": "vitaminer",
   "æg #At the Supermarket/egg": "byggesten",
   "appelsin #fruits/orange": "vitaminer",
   "gulerod #vegetables/carrot": "vitaminer",
   "rugbrød #da2n-ozg-rugbrodet": "energi",
   "bønner #da2n-ox2-bonor": "byggesten",
   "ost #At the Supermarket/cheese": "byggesten",
   "jordbær #fruits/strawberry": "vitaminer",
   "havregrød #breakfast/porridge": "energi",
   "fisk #At the Supermarket/fish": "byggesten",
   "pasta #At the Supermarket/pasta": "energi"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvorfor spiser vi morgenmad?": "Kroppen skal bruge energi.~Håret skal vokse./Maven er fuld.",
   "Hvorfor er det godt at spise grøntsager i mange farver?": "De giver forskellige vitaminer.~Farverne varmer maden op./Så skal man ikke drikke vand.",
   "Hvad bruger dine knogler og tænder meget af?": "kalk~salt/sukker",
   "Du har løbet, og du er tørstig. Hvad er bedst at drikke?": "vand~energidrik/sodavand",
   "Du spiser ikke fisk. Hvor kan du også få byggesten fra?": "fra bønner~fra saft/fra vand"
  },
  "fill|Læs, og skriv ordene.": {
   "Havregrød og brød giver [?]. Fisk og bønner giver [_]. Bær og grøntsager giver [_]. @byggesten energi vitaminer": "energi",
   "Havregrød og brød giver [_]. Fisk og bønner giver [?]. Bær og grøntsager giver [_]. @byggesten energi vitaminer": "byggesten",
   "Havregrød og brød giver [_]. Fisk og bønner giver [_]. Bær og grøntsager giver [?]. @byggesten energi vitaminer": "vitaminer",
   "Kroppen [?] ved hjælp af byggesten. Dem er der mange af i [_] og æg. Du får energi fra for eksempel [_]. @fisk kartofler vokser": "vokser",
   "Kroppen [_] ved hjælp af byggesten. Dem er der mange af i [?] og æg. Du får energi fra for eksempel [_]. @fisk kartofler vokser": "fisk",
   "Kroppen [_] ved hjælp af byggesten. Dem er der mange af i [_] og æg. Du får energi fra for eksempel [?]. @fisk kartofler vokser": "kartofler",
   "Når du løber, bruger du [?]. Når du sveder, mangler du [_]. Når du vokser, bruger du [_]. @byggesten energi vand": "energi",
   "Når du løber, bruger du [_]. Når du sveder, mangler du [?]. Når du vokser, bruger du [_]. @byggesten energi vand": "vand",
   "Når du løber, bruger du [_]. Når du sveder, mangler du [_]. Når du vokser, bruger du [?]. @byggesten energi vand": "byggesten",
   "Knogler og tænder bruger [?]. Gulerødder giver [_]. Den bedste tørstslukker er [_]. @kalk vand vitaminer": "kalk",
   "Knogler og tænder bruger [_]. Gulerødder giver [?]. Den bedste tørstslukker er [_]. @kalk vand vitaminer": "vitaminer",
   "Knogler og tænder bruger [_]. Gulerødder giver [_]. Den bedste tørstslukker er [?]. @kalk vand vitaminer": "vand",
   "På tallerkenen er der [?], ris og fisk. Risene giver [_], og fisken giver [_]. @byggesten energi grøntsager": "grøntsager",
   "På tallerkenen er der [_], ris og fisk. Risene giver [?], og fisken giver [_]. @byggesten energi grøntsager": "energi",
   "På tallerkenen er der [_], ris og fisk. Risene giver [_], og fisken giver [?]. @byggesten energi grøntsager": "byggesten"
  },
  "ask|Tænk, og sæt kryds.": {
   "Emil nåede kun at drikke et glas saft til morgen. Klokken ti er han træt. Hvad mangler hans krop?": "energi~kalk til tænderne/salt",
   "Det er en varm dag, og du spiller bold i en time. Hvad skal kroppen især have?": "vand~mere tøj på/varm suppe",
   "En ven spiser ikke kød. Hvad kan du sige?": "»Hvad kan du godt lide?«~»Smag nu bare en bid.«/»Så kan du ikke vokse.«",
   "Hvilket brød har mest fuldkorn?": "rugbrød med kerner~en vaffel/hvidt franskbrød",
   "Du har rugbrød og vand med. Hvad kan du tage med for at få vitaminer?": "en gulerod~en flaske vand mere/et stykke rugbrød mere"
  }
 },
 "G2-693": {
  "sort|Kan det bruges mange gange? Sæt ring om.": {
   "drikkedunk #trinkflasche": "ja",
   "stofserviet #da2n-ox2-tvatyg": "ja",
   "papirserviet #da2n-om-papirserviett": "nej",
   "ske af stål #teraslusikka": "ja",
   "madkasse #brotdose": "ja",
   "juicekarton #beach/juice_box": "nej",
   "madpapir #da2n-ozg-madpapir": "nej"
  },
  "ask|Hvad gør du? Sæt kryds.": {
   "I spiser i skoven, og der er ingen skraldespand. Hvor gør du af affaldet?": "Jeg tager det med hjem.~Jeg gemmer det under mosset./Jeg lægger det på en træstub.",
   "Hvilken drikkedunk er bedst at have med?": "den, man kan vaske~den, der mangler et låg/den, man smider ud hver dag",
   "Du finder et stykke papir på gangen. Hvad kan du gøre?": "Jeg lægger det i spanden.~Jeg siger, at det ikke er mit./Jeg sparker det hen til væggen.",
   "Der er en brun plet på æblet. Hvad gør du?": "Jeg skærer pletten af.~Jeg bytter det for en pose slik./Jeg smider hele æblet ud.",
   "Du er mæt, og der er en halv mad tilbage. Hvad gør du?": "Jeg lægger den i madkassen.~Jeg lader den ligge på bordet./Jeg smider den i busken, når ingen ser det."
  },
  "match|Hvor skal affaldet hen? Forbind.": {
   "juicekarton #beach/juice_box": "kartoner",
   "æbleskrog #da2n-on-epleskrott": "madaffald",
   "plastpose #da2n-op-plastpase": "plast",
   "syltetøjsglas #da2n-op-syltburk": "glas"
  },
  "ask|Tænk, og sæt kryds.": {
   "Hvorfor skal vi ikke smide god mad ud?": "Det koster vand og arbejde at lave den.~Maden kan ikke være i spanden./Skraldespanden bliver for tung at løfte.",
   "Mandag var der 8 plastposer. Ugen efter var der 5. Hvad kan være grunden?": "Flere havde madkasse med.~Flere havde to poser med./Pausen var længere, og alle spiste mere.",
   "Hvorfor er en madkasse bedre end en ny pose hver dag?": "Den kan bruges mange gange.~Den er tungere i tasken./Maden bliver varm og blød i den.",
   "Hvorfor tæller klassen affaldet to gange?": "for at se, om det hjælper~for at få dobbelt så meget affald/for at slippe for at sortere",
   "Hvorfor er der små billeder på affaldsspandene?": "Så kan alle se, hvad der skal i.~Så ser spandene flotte ud./Så ved man, hvem der ejer spandene."
  }
 },
 "G2-018": {
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad beskytter hjernen?": "kraniet~den bløde mave/håret og ørerne",
   "Hvor kommer maden hen, når du synker den?": "i mavesækken~ind i lungerne/op i hjernen",
   "Hvad sker der med lungerne, når du trækker vejret?": "De bliver fyldt med luft.~De blander maden./De tænker.",
   "Hvad laver hjertet?": "Det pumper blod.~Det bliver fyldt med luft./Det tager imod maden.",
   "Hvad laver hjernen?": "Den styrer hele kroppen.~Den pumper blod./Den tager imod maden."
  },
  "ask|Tænk, og sæt kryds.": {
   "Hvorfor kan du kun holde vejret i kort tid?": "Kroppen skal have ny luft.~Hjernen sover med det samme./Maven bliver fuld af luft.",
   "Hvilke to organer arbejder mere, når du løber?": "hjerte og lunger~mavesæk og tarme/nyrer og mavesæk",
   "Hvorfor har du cykelhjelm på?": "Den beskytter hjernen.~Den gør, at du hører bilerne bedre./Den holder håret rent.",
   "Hvorfor slår hjertet også om natten?": "Kroppen skal have blod hele tiden.~Det holder hjernen vågen./Det vækker dig om morgenen.",
   "Hvorfor ligger tarmene i bugter?": "De er meget lange.~De er helt nye./De er lavet af små knogler."
  }
 },
 "G2-064": {
  "fill|Hvor mange tænder? Skriv tallet.": {
   "foroven:": "10",
   "forneden:": "10",
   "i alt:": "20"
  },
  "match|Hvad bruger vi tanden til? Forbind.": {
   "hjørnetand, spids #da2n-oq4-dcanine": "river i maden|river i det seje brød|river i det tørre kød|griber fat og river|river en luns af brødet",
   "fortand, bred og tynd #da2n-oq4-dincisive": "bider et stykke af|tager en bid af æblet|klipper agurken over|gnaver af guleroden|tager en bid af pæren",
   "kindtand, stor og bred #da2n-oq4-dmolaire": "maler maden fint|knuser guleroden|maler nødderne|knuser kernerne|maler knækbrødet"
  },
  "ask|Læs skemaet, og sæt kryds.": {
   "Hvilken slags har den voksne flere af end barnet?": "kindtænder~fortænder/hjørnetænder",
   "Hvilken slags er der færrest af hos dem begge?": "hjørnetænder~fortænder/kindtænder",
   "Hvor mange fortænder har et lille barn?": "8~20/4",
   "Hvor mange flere tænder har den voksne i alt?": "12~20/8",
   "Alberts fortand rokker ikke endnu. Han er syv. Hvad kan du sige?": "»Det er helt almindeligt.«~»Så er du nok syg.«/»Træk den ud med en snor i dag.«"
  },
  "fill|Regn ud.": {
   "Ida havde 20 mælketænder. 6 er faldet ud. Nu er der": "14",
   "Der er 10 mælketænder foroven og lige så mange forneden. I alt er der": "20",
   "Noah havde 20 mælketænder. 4 er faldet ud. Nu er der": "16",
   "8 fortænder og 4 hjørnetænder er i alt": "12",
   "Alma har 16 mælketænder og 7 blivende tænder. I alt er der": "23",
   "Omar havde 20 mælketænder. 7 er faldet ud. Nu er der": "13",
   "Maja havde 20 mælketænder. 12 er faldet ud. Nu er der": "8",
   "Elias havde 20 mælketænder. Nu er der 15. Der er faldet så mange ud:": "5",
   "Ellen havde 20 mælketænder. 9 er faldet ud. Nu er der": "11",
   "Nora har 14 mælketænder og 8 blivende tænder. I alt er der": "22"
  }
 },
 "G2-065": {
  "tf|Er det rigtigt? Sæt ring om.": {
   "Der er en nerve inde i tanden.": "rigtigt",
   "Du ser kronen, når du åbner munden.": "rigtigt",
   "Emaljen er helt inde i midten.": "forkert",
   "Du børster roden, når du børster tænder.": "forkert",
   "Emaljen er meget hård.": "rigtigt",
   "Tandkødet er hårdt som en sten.": "forkert",
   "Roden sidder skjult i kæben.": "rigtigt",
   "Et stort hul lukker sig selv.": "forkert"
  },
  "match|Hvad gør den? Forbind.": {
   "kronen": "er den del, du kan se, når du smiler",
   "roden": "holder tanden fast i kæben",
   "emaljen": "beskytter tanden som en hård skal",
   "nerven": "gør, at du kan mærke kulde og smerte"
  },
  "ask|Tænk, og sæt kryds.": {
   "Hvad er hårdest?": "emaljen~tandkødet/tungen",
   "Hvornår gør et hul mest ondt?": "når det når nerven~når det er helt nyt/når du sover",
   "Hvad laver bakterierne sukker til?": "syre~tandpasta/vand",
   "Hvad gør emaljen stærk?": "fluor i tandpasta~sukker i slik/varmt vand",
   "Hvad ligger lige under emaljen?": "tandbenet~nerven/tandkødet"
  }
 },
 "G2-063": {
  "ask|Hvilket mål kan passe til et barn i 2. klasse? Sæt kryds.": {
   "Noahs fod er …": "20 cm lang~2 cm lang/2 m lang",
   "Ellens arm er …": "50 cm lang~5 cm lang/5 m lang",
   "Yusufs tommelfinger er …": "1 cm bred~1 m bred/10 cm bred",
   "Alma er …": "126 cm høj~12 cm høj/26 cm høj",
   "Oskars lillefinger er …": "4 cm lang~4 m lang/40 cm lang",
   "Idas hånd er …": "13 cm lang~13 m lang/3 m lang"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Et barns fod vokser en halv meter på et år.": "forkert",
   "Et barn vokser flere centimeter på et år.": "rigtigt",
   "To børn på otte år kan have forskellig højde.": "rigtigt",
   "Alle vokser i deres eget tempo.": "rigtigt",
   "Foden måles fra knæet til tåen.": "forkert",
   "Børn vokser kun om sommeren.": "forkert",
   "Foden måles fra hælen til den længste tå.": "rigtigt",
   "Alle børn på otte år er lige høje.": "forkert"
  },
  "ask|Læs kurven, og sæt kryds.": {
   "Hvor høj var Emil som fireårig?": "104 cm~119 cm/84 cm",
   "Hvor gammel var Emil, da han var 117 cm høj?": "6 år~4 år/8 år",
   "Hvor meget voksede Emil fra 6 til 8 år?": "13 cm~130 cm/23 cm",
   "Hvornår voksede Freja hurtigst?": "som baby~som syvårig/som treårig",
   "Hvor høj var Freja som etårig?": "74 cm~104 cm/49 cm",
   "Hvor høj var Freja som fireårig?": "102 cm~117 cm/82 cm",
   "Hvor gammel var Oskar, da han var 119 cm høj?": "6 år~4 år/8 år",
   "Hvor meget voksede Oskar fra 6 til 8 år?": "12 cm~131 cm/22 cm",
   "Hvor høj var Oskar som etårig?": "77 cm~107 cm/52 cm",
   "Hvor meget voksede Sofia fra 6 til 8 år?": "11 cm~126 cm/21 cm",
   "Hvornår voksede Sofia hurtigst?": "som baby~som syvårig/som treårig",
   "Hvor gammel var Sofia, da hun var 115 cm høj?": "6 år~4 år/8 år",
   "Hvor gammel var Malik, da han var 118 cm høj?": "6 år~4 år/8 år",
   "Hvor høj var Malik som fireårig?": "104 cm~119 cm/84 cm",
   "Hvor høj var Malik som etårig?": "77 cm~107 cm/52 cm",
   "Hvornår voksede Emil hurtigst?": "som baby~som syvårig/som treårig",
   "Hvor meget voksede Freja fra 6 til 8 år?": "11 cm~127 cm/21 cm",
   "Hvor høj var Oskar som fireårig?": "105 cm~120 cm/85 cm",
   "Hvornår voksede Oskar hurtigst?": "som baby~som syvårig/som treårig",
   "Hvor høj var Sofia som etårig?": "75 cm~105 cm/50 cm",
   "Hvor meget voksede Malik fra 6 til 8 år?": "14 cm~132 cm/24 cm"
  }
 },
 "G2-067": {
  "match|Hvilken sans hører til? Forbind.": {
   "hundens næse #animals/dog": "lugtesans",
   "kattens knurhår #animals/cat": "følesans",
   "kalvens tunge #farm animals/calf": "smagssans",
   "flagermusens store ører #animals/bat": "hørelse",
   "guldsmedens store øjne #insects and bugs/dragonfly": "syn",
   "sommerfuglens følehorn #insects and bugs/butterfly": "lugtesans",
   "hundens tunge #animals/dog": "smagssans",
   "regnormens hud #daggmask": "følesans",
   "uglens ører #forest creatures/owl": "hørelse",
   "kattens øjne #animals/cat": "syn",
   "musens knurhår #forest creatures/mouse": "følesans",
   "uglens øjne #forest creatures/owl": "syn",
   "rævens snude #forest creatures/fox": "lugtesans",
   "kattens tunge #animals/cat": "smagssans",
   "kaninens lange ører #animals/rabbit": "hørelse",
   "hundens ører #animals/dog": "hørelse",
   "pindsvinets snude #forest creatures/hedgehog": "lugtesans",
   "musvågens øjne #da2n-on2-buizerd": "syn",
   "sneglens følehorn #snigel": "følesans",
   "hundens snude #animals/dog": "lugtesans",
   "kaninens øjne #animals/rabbit": "syn",
   "kattens ører #animals/cat": "hørelse"
  },
  "ask|Hvilken sans bruger dyret? Sæt kryds.": {
   "Katten kravler ind i et mørkt hul. Knurhårene rører ved kanten. #animals/cat": "følesans~hørelse/smagssans",
   "Hunden følger sporet efter en kat, der er gået. #animals/dog": "lugtesans~smagssans/syn",
   "Flagermusen sender høje lyde ud i mørket og flyver uden om træet. #animals/bat": "hørelse~følesans/syn",
   "Sneglen støder på en sten og trækker følehornene ind. #snigel": "følesans~hørelse/syn",
   "Det er bælgmørkt. Der pusler en mus under bladene, og uglen drejer hovedet. #forest creatures/owl": "hørelse~lugtesans/smagssans",
   "En guldsmed fanger en myg midt i luften en lys dag. #insects and bugs/dragonfly": "syn~følesans/lugtesans",
   "Bien flyver hen til den eneste blå blomst i bedet. #honungsbi": "syn~hørelse/smagssans",
   "Sommerfuglen finder en duftende blomst med sine følehorn. #insects and bugs/butterfly": "lugtesans~hørelse/syn"
  },
  "ask|Hvad bruger dyret? Læs, og sæt kryds.": {
   "Regnormen kravler væk, når jorden ryster under dine sko.": "huden~øjnene/ørerne",
   "En natsværmer kan lugte en anden natsværmer langt væk.": "følehornene~benene/øjnene",
   "Uglen drejer hovedet mod en lille lyd i græsset.": "ørerne~næbbet/vingerne",
   "Katten går gennem et smalt hul i mørke. Den mærker kanten på begge sider.": "knurhårene~halen/ørerne",
   "Snogen stikker noget tyndt og kløftet ud af munden. Det fanger luftens lugte.": "tungen~næsen/ørerne",
   "Musvågen opdager en mus, mens den svæver højt oppe.": "øjnene~kløerne/næbbet"
  }
 },
 "G2-884": {
  "match|Hvad passer det på? Forbind.": {
   "at puste på suppen #suppe": "tunge",
   "solbriller #accessories/sunglasses": "øjne",
   "høreværn #da2n-ow-horselkapor": "ører",
   "vanter #winter/mittens": "hænder",
   "at vente med kakaoen #winter/cocoa": "tunge",
   "solcreme #beach/sunscreen": "huden på armene",
   "beskyttelsesbriller #da2n-ox2-skyddsglas": "øjne",
   "hue i kulde #clothing/beanie": "ører",
   "grydelap #da2n-om-patalappu": "hænder",
   "ørepropper #ohrstoepsel-konzert": "ører",
   "halstørklæde i frost #clothing/scarf": "næse",
   "kasket i solskin #clothing/cap": "øjne"
  },
  "tf|Er det godt for sanserne? Sæt ring om.": {
   "Du har beskyttelsesbriller på, når du hamrer. #da2n-ox2-skyddsglas": "ja",
   "Du spiser suppen, mens den er kogende varm. #suppe": "nej",
   "Du ser lige ind i solen. #weather/sun": "nej",
   "Du hører musik med meget høj lyd. #kopfhoerer-laut": "nej",
   "Du piller i øret med noget spidst. #tools/nail": "nej",
   "Du hører musik med lav lyd. #kopfhoerer-leise": "ja",
   "Du læser ved en lampe. #lampa": "ja",
   "Du har solbriller på ved havet. #accessories/sunglasses": "ja"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Man kan blive solskoldet, når der er skyer.": "rigtigt",
   "Man må gerne se ind i solen, hvis man blinker.": "forkert",
   "En ødelagt hørelse er god igen næste morgen.": "forkert",
   "Briller gør øjnene dovne.": "forkert",
   "Meget høj lyd kan ødelægge hørelsen.": "rigtigt",
   "Man renser ører med en spids pind.": "forkert",
   "Tungen mærker, om maden er varm.": "rigtigt",
   "Ører har godt af en stille pause.": "rigtigt",
   "Vand sender solens lys tilbage.": "rigtigt",
   "Man lukker øjnene, når man hamrer.": "forkert"
  },
  "ask|Hvad gør du? Sæt kryds.": {
   "Du har fået sand i øjet. Hvad gør du?": "Jeg får hjælp af en voksen til at skylle det.~Jeg gnider hårdt./Jeg siger det ikke til nogen.",
   "Suppen damper. Hvad gør du?": "Jeg puster og venter lidt.~Jeg drikker den af gryden./Jeg synker den hurtigt.",
   "En maskine larmer meget. Hvad gør du?": "Jeg går længere væk eller tager høreværn på.~Jeg går tættere på, så jeg vænner mig til det./Jeg råber højere end maskinen.",
   "Du hører en lydbog i en time. Hvad er klogt?": "lav lyd og en pause~høj lyd, til du sover/lyden helt op",
   "Solen skinner skarpt på vandet. Hvad har øjnene brug for?": "solbriller~en kikkert/et halstørklæde"
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvad sidder der inde i øret?": "bittesmå hår~kun luft/vand og sand",
   "Hvor er solens lys ekstra skarpt?": "ved havet~i kælderen/under et tæt træ",
   "Hvad kan ødelægge de små hår?": "meget høj lyd~en hue/stille musik",
   "Hvad har mange på til koncert?": "høreværn~solcreme/vanter",
   "Hvorfor skal børn også passe på ørerne?": "De små hår vokser ikke ud igen.~Børns ører vokser hurtigere i høreværn./Høreværn ser flot ud."
  }
 },
 "G1-635": {
  "match|Hvad hedder den? Forbind.": {
   "#da2n-ow-mane4": "fuldmåne",
   "#da2n-ow-mane1": "smal måne",
   "#da2n-ow-mane2": "halvmåne"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Månen ser forskellig ud fra uge til uge.": "rigtigt",
   "Vi kan nogle gange se Månen om dagen.": "rigtigt",
   "Vi kan kun se Månen om vinteren.": "forkert",
   "Der er fuldmåne hver nat.": "forkert",
   "Månen er tættere på os end skyerne.": "forkert",
   "En fuldmåne er rund.": "rigtigt",
   "Solen lyser på Månen.": "rigtigt",
   "Månen lyser af sig selv.": "forkert",
   "Efter nymåne ser vi mere af Månen for hver aften.": "rigtigt",
   "Der er fuldmåne hver uge.": "forkert",
   "Månen er rund, også når vi kun ser en del af den.": "rigtigt"
  },
  "match|Hvad ser vi på himlen? Forbind.": {
   "nymåne": "Vi kan slet ikke se Månen.",
   "smal måne": "Vi ser kun en tynd bue.",
   "fuldmåne": "Vi ser en helt rund måne.",
   "halvmåne": "Vi ser halvdelen."
  },
  "ask|Tænk, og sæt kryds.": {
   "Himlen er klar hele natten, men Månen er slet ikke at se. Hvad er det nok?": "nymåne~fuldmåne/halvmåne",
   "I dag er det fuldmåne. Hvornår er det fuldmåne igen?": "om cirka en måned~i morgen/om et helt år",
   "Hvorfor ser Månen nogle gange halv ud?": "Vi ser kun en del af den side, Solen lyser på.~Den anden del er faldet af./Der er altid en sky foran den anden del.",
   "I går var der en smal måne, der vokser. Hvad ser vi om nogle dage?": "en halvmåne~en nymåne/ingenting, for Månen er brugt op",
   "Hvor kommer Månens lys fra?": "fra Solen~fra ild på Månen/fra stjernerne"
  }
 },
 "G2-136": {
  "sort|Hvad sagde man om vejret? Sæt kryds.": {
   "Røgen går lige op. #da2n-om-v-royk": "fint vejr",
   "Svalerne flyver lavt. #da2n-om-v-svale": "regn",
   "Svalerne flyver højt oppe. #da2n-om-v-sveve": "fint vejr",
   "Der er en ring om Månen. #da2n-om-v-ring": "regn",
   "Røgen falder ned mod jorden. #da2n-om-v-roykned": "regn",
   "Himlen er rød om aftenen. #da2n-om-v-kveld": "fint vejr"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Røgen går lige op, og himlen er rød om aftenen. Hvad sagde man så?": "Det bliver fint vejr.~Det bliver regn./Det bliver storm.",
   "Svalerne flyver lavt, og røgen falder ned. Hvad sagde man så?": "Det bliver regn.~Det bliver fint vejr./Det bliver frost.",
   "I går var der en ring om Månen. I dag skinner solen. Hvad ved I?": "at varslet ikke passede denne gang~at der ikke var nogen måne/at varslet altid passer",
   "2. a har talt i to dage. 2. b har talt i tyve dage. Hvem ved mest?": "2. b~2. a/De ved lige meget.",
   "En landmand ville tørre hø dagen efter. Hvad ville han helst se?": "høje svaler~en ring om Månen/lave svaler"
  }
 },
 "G2-133": {
  "match|Hvad fejler barnet? Forbind.": {
   "#da2n-om-forkjolet": "forkølelse",
   "#da2n-om-vannkopper": "skoldkopper",
   "#da2n-om-oppkast": "roskildesyge",
   "#da2n-om-oyekatarr": "øjenbetændelse"
  },
  "tf|Hjælper det, når du er syg? Sæt ring om.": {
   "at tage i svømmehallen #activities/swimming": "nej",
   "at have en voksen tæt på #da2n-sk-saga": "ja",
   "at spille fodbold #activities/soccer": "nej",
   "at hvile sig #da2n-sk-sover": "ja",
   "at klatre højt op i et træ #da2n-sm-klatretre": "nej",
   "at vaske hænder #da2n-sk-tvatta": "ja",
   "at drikke lidt ad gangen #glasvatten": "ja",
   "at dele håndklæde med andre #da2n-om-haandkle": "nej"
  },
  "ask|Hvad fejler barnet? Sæt kryds.": {
   "Sara har små blærer på huden, og de klør.": "skoldkopper~forkølelse/øjenbetændelse",
   "Næsen løber. Amir nyser og hoster lidt.": "forkølelse~roskildesyge/skoldkopper",
   "Jonas løber på toilettet hele tiden og har ikke lyst til mad.": "roskildesyge~forkølelse/øjenbetændelse",
   "Ella kaster op og har ondt i maven.": "roskildesyge~skoldkopper/øjenbetændelse",
   "Oliver har fået kløende prikker, der bliver til blærer.": "skoldkopper~forkølelse/roskildesyge",
   "Aksels øje er rødt og klistrer.": "øjenbetændelse~forkølelse/roskildesyge",
   "Nora har stoppet næse og er lidt øm i halsen.": "forkølelse~skoldkopper/øjenbetændelse",
   "Leas øjne er klistret sammen om morgenen.": "øjenbetændelse~roskildesyge/skoldkopper"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Man får skoldkopper af gammel mad.": "forkert",
   "Rene hænder stopper mange sygdomme.": "rigtigt",
   "Med feber er det godt at løbe om kap.": "forkert",
   "Man må slet ikke drikke, når man har kastet op.": "forkert",
   "Børn må selv tage medicin.": "forkert",
   "En forkølelse går som regel over af sig selv.": "rigtigt",
   "Når man har feber, kæmper kroppen mod sygdommen.": "rigtigt",
   "Man bliver forkølet af at spise is.": "forkert",
   "En syg krop har brug for hvile og noget at drikke.": "rigtigt",
   "Skoldkopper smitter let andre børn.": "rigtigt"
  },
  "match|Hvorfor hjælper det? Forbind.": {
   "Jeg hviler mig, når jeg har feber.": "Kroppen skal bruge kræfter på at blive rask.",
   "Vi åbner vinduet i soveværelset.": "Den syge får frisk luft.",
   "Jeg får klippet negle, når blærerne klør.": "Så kradser jeg ikke hul på huden.",
   "Jeg drikker tit, når jeg har kastet op.": "Kroppen har mistet meget vand."
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Lea har øjenbetændelse. Hvad passer på de andre derhjemme?": "at Lea har sit eget håndklæde~at Lea gnider sig i øjet/at alle deler pude",
   "Amir har en lille smule snot, men han har det godt. Hvad gør han?": "Han går i skole og pudser næse.~Han bliver hjemme i to uger./Han ringer 1-1-2.",
   "Oliver har skoldkopper. En ven vil gerne på besøg. Hvad siger I?": "»Kom, når Oliver er rask.«~»Kom nu, det smitter ikke.«/»Kom, og sæt dig helt tæt på.«",
   "Roskildesyge smitter let. Hvad hjælper bedst?": "at vaske hænder med sæbe~at dele håndklæde/at åbne et vindue",
   "Ella har haft roskildesyge. Hvornår kan hun komme i skole?": "når hun er rask igen~lige når hun har kastet op/når hun keder sig derhjemme"
  }
 },
 "G2-800": {
  "sort|Stopper det smitten, eller spreder det den? Sæt ring om.": {
   "at spise med snavsede hænder #da2n-sn-skittenhand": "spreder",
   "at bruge sin egen tandbørste #da2n-sk-borsta": "stopper",
   "at nyse på en ven #da2n-sk-nysut": "spreder",
   "at nyse i et lommetørklæde #da2n-sk-nysduk": "stopper",
   "at tørre næsen i hånden #da2n-sk-nashand": "spreder",
   "at vaske hænder #da2n-sk-tvatta": "stopper",
   "at blive hjemme, når man er syg #da2n-sk-hemmasjuk": "stopper",
   "at drikke af samme glas #da2n-sk-delaglas": "spreder",
   "at nyse i ærmet #da2n-sk-nysarm": "stopper"
  },
  "match|Hvordan smitter det? Forbind.": {
   "Et barn spiser med snavsede hænder. #da2n-sn-skittenhand": "Smitten følger med maden ind i munden.",
   "To børn drikker af samme glas. #da2n-sk-delaglas": "Spyttet kommer over i den andens mund.",
   "En ven nyser. #da2n-sk-nysut": "Små dråber flyver gennem luften.",
   "Mange hænder rører ved det samme håndtag. #da2n-ow-dorr": "Virus bliver siddende, til den næste kommer."
  },
  "ask|Hvad ved du om vacciner? Sæt kryds.": {
   "Du er lidt nervøs for prikket. Hvad kan du gøre?": "holde en voksen i hånden~gemme dig på toilettet/løbe hjem",
   "Hvad gør en vaccine?": "Den lærer kroppen at kende en sygdom.~Den gør en syg rask med det samme./Den vasker bakterierne af hænderne.",
   "Hvordan føles en vaccine som regel?": "som et lille prik~som at blive kildet under foden/som et koldt bad",
   "Hvor får børn deres vacciner i Danmark?": "hos lægen~hos frisøren/i svømmehallen",
   "Hvornår får man en vaccine?": "før sygdommen kommer~når man har fået høj feber/når man lige er blevet rask"
  },
  "fill|Læs, og skriv ordene.": {
   "En vaccine er tit et lille [?] i armen. Den lærer [_] at kende en sygdom. Hvis sygdommen kommer senere, er kroppen [_]. @klar kroppen prik": "prik",
   "En vaccine er tit et lille [_] i armen. Den lærer [?] at kende en sygdom. Hvis sygdommen kommer senere, er kroppen [_]. @klar kroppen prik": "kroppen",
   "En vaccine er tit et lille [_] i armen. Den lærer [_] at kende en sygdom. Hvis sygdommen kommer senere, er kroppen [?]. @klar kroppen prik": "klar",
   "Bakterier og [?] er så små, at vi ikke kan se dem. Nogle af dem gør os [_]. En vaccine hjælper kroppen med at [_] imod. @kæmpe syge virus": "virus",
   "Bakterier og [_] er så små, at vi ikke kan se dem. Nogle af dem gør os [?]. En vaccine hjælper kroppen med at [_] imod. @kæmpe syge virus": "syge",
   "Bakterier og [_] er så små, at vi ikke kan se dem. Nogle af dem gør os [_]. En vaccine hjælper kroppen med at [?] imod. @kæmpe syge virus": "kæmpe",
   "Børn får deres vacciner hos [?]. Det er hurtigt [_]. Bagefter øver kroppen sig i at kende [_]. @lægen overstået sygdommen": "lægen",
   "Børn får deres vacciner hos [_]. Det er hurtigt [?]. Bagefter øver kroppen sig i at kende [_]. @lægen overstået sygdommen": "overstået",
   "Børn får deres vacciner hos [_]. Det er hurtigt [_]. Bagefter øver kroppen sig i at kende [?]. @lægen overstået sygdommen": "sygdommen",
   "Når nogen nyser, flyver smitten i små [?]. Sæbe tager smitten af [_]. En vaccine hjælper [_]. @dråber hænderne kroppen": "dråber",
   "Når nogen nyser, flyver smitten i små [_]. Sæbe tager smitten af [?]. En vaccine hjælper [_]. @dråber hænderne kroppen": "hænderne",
   "Når nogen nyser, flyver smitten i små [_]. Sæbe tager smitten af [_]. En vaccine hjælper [?]. @dråber hænderne kroppen": "kroppen",
   "Før i tiden fik mange børn [?]. Nu får børn en [_]. Derfor er der [_], der får sygdommen. @færre mæslinger vaccine": "mæslinger",
   "Før i tiden fik mange børn [_]. Nu får børn en [?]. Derfor er der [_], der får sygdommen. @færre mæslinger vaccine": "vaccine",
   "Før i tiden fik mange børn [_]. Nu får børn en [_]. Derfor er der [?], der får sygdommen. @færre mæslinger vaccine": "færre"
  },
  "ask|Tænk, og sæt kryds.": {
   "Du er vaccineret mod mæslinger. Kan du stadig blive forkølet?": "Ja, vaccinen virker mod en anden sygdom.~Nej, ingen bliver forkølede mere./Nej, vaccinen stopper alle sygdomme.",
   "Mange får en vaccine. Hvordan hjælper det en baby, der er for lille til at få den?": "Færre kan smitte babyen.~Babyen skal ikke til læge mere./Babyen sover bedre.",
   "Du har vasket hænder, men så nyser du i hånden. Hvad gør du?": "Jeg vasker dem igen.~Jeg gør ikke noget, for jeg har vasket dem./Jeg tørrer hånden i bukserne.",
   "Hvorfor nyser vi i ærmet og ikke i hånden?": "Ærmet rører ikke ved dørhåndtag.~Ærmet bliver aldrig snavset./Ærmet er varmere end hånden.",
   "Hvorfor får man vaccinen, før sygdommen kommer?": "Kroppen kan nå at øve sig.~Så behøver man ikke vaske hænder./Så kan man ikke mærke prikket."
  }
 },
 "G2-019": {
  "ask|Læs skemaet, og sæt kryds.": {
   "Hvor mange timer sov Alma?": "10 timer~14 timer/6 timer",
   "Hvornår faldt Emil i søvn?": "kl. 21.00~kl. 12.00/kl. 7.00",
   "Hvor mange timer sov Ellen?": "11 timer~15 timer/7 timer",
   "Hvornår faldt Omar i søvn?": "kl. 21.00~kl. 12.00/kl. 6.00",
   "Hvor mange timer sov Freja?": "10 timer~14 timer/6 timer",
   "Hvornår faldt Alma i søvn?": "kl. 20.00~kl. 12.00/kl. 6.00",
   "Hvor mange timer sov Emil?": "10 timer~14 timer/6 timer",
   "Hvornår faldt Ellen i søvn?": "kl. 20.00~kl. 12.00/kl. 7.00",
   "Hvor mange timer sov Omar?": "9 timer~13 timer/5 timer",
   "Hvornår faldt Freja i søvn?": "kl. 20.30~kl. 12.00/kl. 6.30"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Det er svært at lære noget, når man er træt.": "rigtigt",
   "Hjertet står stille om natten.": "forkert",
   "Hjernen arbejder også om natten.": "rigtigt",
   "Et barn kan klare sig med fire timers søvn.": "forkert",
   "Kroppen vokser, mens vi sover.": "rigtigt",
   "En rolig aften gør det lettere at falde i søvn.": "rigtigt",
   "Hjernen er slukket hele natten.": "forkert",
   "Nogle har brug for mere søvn end andre.": "rigtigt",
   "Det er godt at spille et spændende spil lige før sengetid.": "forkert",
   "Kun babyer har brug for søvn.": "forkert"
  },
  "letters|Se i dit skema, og tæl.": {
   "Min længste nat varede så mange timer:": "eget",
   "Min korteste nat varede så mange timer:": "eget"
  },
  "ask|Tænk, og sæt kryds.": {
   "Det er juni, og aftenen er lys. Hvad gør det lettere at sove?": "et mørkt gardin~en stærk lampe/et stort glas sodavand",
   "Du kunne ikke falde i søvn i aftes. Hvad gør du i dag?": "Jeg begynder tidligt på en rolig aften.~Jeg holder mig vågen hele natten./Jeg spiller på telefonen under dynen.",
   "Du øvede et rim i aftes. Hvorfor kan du det måske bedre i dag?": "Hjernen arbejdede videre, mens du sov.~Du glemte alle andre rim./Rimet er blevet kortere.",
   "Hvad kan du gøre om dagen for at sove godt om natten?": "lege ude~sidde på sofaen hele dagen/sove hele eftermiddagen",
   "Hvad er godt at gøre den sidste time, før du skal sove?": "læse i en bog~se på telefon i sengen/spille et spændende spil"
  }
 },
 "G2-605": {
  "sort|Hvad er det især godt for? Sæt kryds.": {
   "Jeg skriver i min dagbog.": "tankerne",
   "Jeg spørger, om du vil være med.": "venskabet",
   "Jeg sidder i ro og hører musik.": "tankerne",
   "Jeg drikker vand, når jeg er tørstig.": "kroppen",
   "Jeg cykler til skole.": "kroppen",
   "Jeg siger undskyld efter et skænderi.": "venskabet",
   "Jeg spiser grøntsager og frugt.": "kroppen",
   "Jeg deler mit legetøj med dig.": "venskabet",
   "Jeg børster tænder.": "kroppen",
   "Jeg tænker på noget, jeg er stolt af.": "tankerne"
  },
  "match|Hvad kan hjælpe? Forbind.": {
   "Jeg står alene i skolegården.": "Spørg, om du må være med.",
   "Jeg har siddet stille hele dagen.": "Gå ud og leg.",
   "Jeg er tør i munden, når jeg har løbet.": "Drik et glas vand.",
   "Jeg kan ikke sove, for jeg er vred.": "Tal med en voksen, du er tryg ved.",
   "Jeg er træt i timen.": "Gå tidligere i seng i aften."
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Man bliver stærk af at sove for lidt.": "forkert",
   "Rigtige venner bliver aldrig uenige.": "forkert",
   "Det hjælper at tale om det, der er svært.": "rigtigt",
   "Det er godt for dig at grine sammen med andre.": "rigtigt",
   "At være ked af det er altid en sygdom.": "forkert",
   "Søvn gør det lettere at lære noget.": "rigtigt",
   "Man kan have en sygdom og stadig have det godt.": "rigtigt",
   "Hvis man dyrker meget sport, skal man ikke sove.": "forkert"
  },
  "ask|Hvad er godt for både krop og venskab? Sæt kryds.": {
   "Find det, der passer til begge dele.": "at spille bold sammen|at cykle en tur med en ven|at danse med de andre|at gå en tur sammen|at klatre sammen i skoven~at børste tænder/at drikke et glas vand/at give et kram/at hvile sig alene/at sende en hilsen/at sige godmorgen/at skrive et brev/at sove længe/at spise en gulerod alene"
  }
 },
 "G2-904": {
  "match|Hvem hjælper? Forbind.": {
   "sundhedsplejerske #skolskoterska": "På skolen bliver du målt og vejet|På skolen bliver dit syn undersøgt|På skolen vil du gerne tale om din søvn|På skolen bliver din hørelse undersøgt|På skolen kan man se, hvor meget du er vokset",
   "ambulanceredder #occupations/paramedic": "En voksen har ringet 1-1-2|En mand er kommet slemt til skade på vejen|En cyklist er væltet og svarer ikke|Nogen er kommet til skade i en ulykke|En gammel dame er faldet og kan ikke rejse sig",
   "læge #hospital/doctor": "Du har haft ondt i øret i to dage|Du har haft ondt i halsen i en uge|Du har et udslæt, der ikke går væk|Du har haft ondt i maven i mange dage|Et sår er rødt og hævet",
   "tandlæge #da2n-sn2-tandarts": "Der er hul i en tand|En plombe er faldet ud|Dine tænder skal ses efter|Et stykke af en tand er knækket af|Det gør ondt i tanden, når du tygger"
  },
  "tf|Arbejder en læge med det? Sæt ring om.": {
   "at bestemme, hvilken medicin du skal have #hospital/medicine": "ja",
   "at slukke en brand #occupations/firefighter": "nej",
   "at lytte til hjertet #hospital/stethoscope": "ja",
   "at klippe hår #occupations/barber": "nej",
   "at se ind i et øre med en lampe #body parts/ear": "ja",
   "at reparere et hul i en tand #da2n-sn2-tandarts": "nej",
   "at se på et billede af knogler #hospital/x-ray": "ja",
   "at lære klassen at regne #occupations/teacher": "nej"
  },
  "ask|Hvem kan hjælpe? Sæt kryds.": {
   "Det er tirsdag formiddag. Du har haft ondt i halsen i en uge.": "egen læge~lægevagten/tandlægen",
   "Din fyldning er faldet ud.": "tandlægen~lægevagten/sundhedsplejersken",
   "En mand er faldet om og svarer ikke.": "1-1-2~egen læge/tandlægen",
   "Det er lørdag nat, og du har meget ondt i maven.": "lægevagten~sundhedsplejersken/tandlægen",
   "På skolen vil du gerne tale med en om, at du sover dårligt.": "sundhedsplejersken~lægevagten/tandlægen",
   "Det er søndag aften. Du har høj feber og ondt i øret.": "lægevagten~sundhedsplejersken/tandlægen",
   "Det er onsdag formiddag. Et sår er blevet rødt og varmt.": "egen læge~lægevagten/tandlægen",
   "Det gør ondt i tanden, når du tygger.": "tandlægen~egen læge/sundhedsplejersken"
  },
  "ask|Tænk, og sæt kryds.": {
   "En voksen ringer 1-1-2. Hvad er det vigtigste at sige?": "hvor I er, og hvad der er sket~at ambulancen skal køre stærkt/hvilken dag det er",
   "Tea er tit ked af det. Hvorfor kan hun gå til sundhedsplejersken?": "Der kan hun tale med nogen.~Der får hun fri resten af dagen./Der får hun nye briller.",
   "Lægen spørger, hvornår det begyndte at gøre ondt. Hvorfor?": "Det hjælper med at finde grunden.~Det holder op, når man siger det./Lægen vil vide, om du kan klokken.",
   "Dine tænder gør ikke ondt. Hvorfor går du alligevel til tandlæge?": "Et lille hul bliver fundet i tide.~Der bliver du målt./Så skal du ikke børste mere.",
   "Sundhedsplejersken måler dig. Hvorfor?": "for at se, om du vokser, som du skal~for at finde den højeste i klassen/for at få dig til at vokse hurtigere"
  }
 },
 "G2-595": {
  "sort|Er her varmt nok til, at is smelter hurtigt? Sæt ring om.": {
   "i solen #weather/sun": "ja",
   "i varm suppe #suppe": "ja",
   "i en kold jordkælder #da2n-ow-jordkallare": "nej",
   "ved en varm ovn #da2n-ow-spis": "ja",
   "ude i frost #da2n-om-t-5": "nej",
   "i fryseren #da2n-ozd-fryser": "nej",
   "i køleskabet #da2n-ozg-koleskab": "nej",
   "ved en radiator #da2n-oq1-radiateur": "ja"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad bliver isterningen til?": "vand~luft/sne",
   "Hvad skal isen have for at smelte?": "varme~mørke/stilhed",
   "Hvordan ved vi, hvor lang tid det tog?": "Vi ser på et ur.~Vi mærker på vandet./Vi tæller isterninger.",
   "Hvordan skal isterningerne være?": "lige store~helt forskellige/i hver sin farve",
   "Hvad er der på tallerkenen til sidst?": "en lille pyt~en større isterning/en våd sten",
   "Hvorfor var alle isterninger lige store?": "Så kunne 2. a sammenligne.~Så smeltede de ikke./Så så de flotte ud.",
   "Hvorfor holdt isen længst i vanten?": "Vanten holdt varmen fra rummet ude.~Vanten er lavet af is./Vanten varmede isen.",
   "Hvor smeltede isen hurtigst?": "ved radiatoren~i vanten/på bordet",
   "Hvor kan 2. a lægge isen, hvis den skal holde endnu længere?": "i køleskabet~i solen/oven på radiatoren"
  },
  "ask|Tænk, og sæt kryds.": {
   "Du knuser en isterning i små stykker. Hvad sker der?": "Den smelter hurtigere.~Den smelter langsommere./Den smelter slet ikke.",
   "Hvordan får du en isterning til at holde længst på en skovtur?": "Jeg pakker den ind i en tyk trøje.~Jeg holder den i hånden./Jeg lægger den på en sten i solen.",
   "Du har en stor og en lille isterning samme sted. Hvilken er væk først?": "den lille~De er væk på samme tid./den store",
   "Hvorfor har fiskehandleren is under fisken?": "Isen holder fisken kold.~Isen gør fisken større./Isen gør fisken tør.",
   "To grupper får ikke samme tal. Hvad kan være grunden?": "Den ene isterning var større.~Den ene gruppe skrev med blyant./Den ene gruppe talte dansk."
  }
 },
 "G2-596": {
  "sort|Smelter det, når det bliver varmt i solen? Sæt ring om.": {
   "søm #tools/nail": "nej",
   "ispind #summer/popsicle": "ja",
   "ske af stål #teraslusikka": "nej",
   "smør #At the Supermarket/butter": "ja",
   "isterning #da2n-ox2-isbit": "ja",
   "sten #da2n-op-ensten": "nej",
   "chokolade #da2n-ox2-chokladfast": "ja",
   "kop #kitchen tools/cup": "nej",
   "saks #classroom/scissors": "nej"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad er flydende?": "mælk~en isterning/en mønt",
   "Din ispind drypper på hånden. Hvorfor?": "Luften og hånden varmer den.~Den er for gammel./Der er for meget sukker i.",
   "Et lys brænder. Hvad løber ned ad siden?": "smeltet stearin~honning/vand fra luften",
   "Smørret er blevet helt blødt. Hvad er der sket?": "Det har stået på et varmt bord.~Det er blevet for gammelt./Det har ligget i fryseren.",
   "Du vil have den bløde chokolade hård igen. Hvor lægger du den?": "i køleskabet~i solen/ved radiatoren",
   "Nogen puster lyset ud. Hvad sker der med den smeltede stearin?": "Den bliver hård.~Den bliver til vand./Den bliver ved med at være flydende.",
   "Ved hvilken temperatur fryser vand?": "ved 0 grader~ved 10 grader/ved 20 grader",
   "Hvorfor kommer isen fra butikken hjem i en køletaske?": "Ellers smelter den på vejen.~Den er lettere at bære./Den skal stå i mørke.",
   "Chokoladen ligger i en bil i solen. Hvorfor er den blød?": "Der er varmt i bilen.~Bilen ryster./Chokoladen er for gammel.",
   "En flaske vand blev glemt i fryseren. Hvad er der sket med vandet?": "Det er frosset til is.~Det er blevet til sne./Det er forsvundet."
  },
  "tf|Kan det ske? Sæt ring om.": {
   "En kage kan blive til mel og æg igen. #sockerkaka": "nej",
   "Smeltet chokolade kan blive hård igen. #da2n-ox2-chokladsmalt": "ja",
   "Smeltet is kan fryse til is igen. #da2n-ox2-isbit": "ja",
   "Vand kan fryse til is i fryseren. #da2n-ox2-vattenpol": "ja",
   "Brændt papir kan blive helt igen. #da2n-on2-verbrandpapier": "nej",
   "Smeltet smør kan blive hårdt i køleskabet. #da2n-ox2-smorsmalt": "ja",
   "Et brød kan blive til dej igen. #At the Supermarket/bread": "nej",
   "Et stegt æg kan blive råt igen. #da2n-on2-gebakkenei": "nej"
  },
  "ask|Tænk, og sæt kryds.": {
   "Hvordan finder du ud af, om noget smelter i varmt vand?": "Jeg prøver det og ser efter.~Jeg mærker på det, når det er koldt./Jeg spørger, hvad det koster.",
   "Vi varmer et æg og noget smør på panden. Så bliver det koldt. Hvad er næsten som før?": "smørret~ingen af dem/ægget",
   "Hvorfor skal frosne bær hurtigt i fryseren igen?": "så de ikke når at smelte~så de bliver sødere/så de vokser",
   "Du vil lave en ispind af saft. Hvad gør du?": "Jeg hælder saften i en form og fryser den.~Jeg lader saften stå i solen./Jeg varmer saften i en gryde.",
   "Chokoladen smeltede i lommen og blev hård igen. Hvad er den nu?": "Den er stadig chokolade.~Den er blevet til smør./Den er blevet til stearin."
  }
 },
 "G2-691": {
  "sort|Opløses det i vand? Sæt ring om.": {
   "honning #breakfast/honey": "ja",
   "salt #salz": "ja",
   "madolie #da2n-on1-olie": "nej",
   "små sten #smasten": "nej",
   "sand #da2n-om-sandhaug": "nej",
   "ske af stål #teraslusikka": "nej",
   "sukker #zucker": "ja"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Sukker bliver liggende oven på vandet.": "forkert",
   "En sten opløses, hvis man rører længe.": "forkert",
   "Sand synker til bunds.": "rigtigt",
   "Sukker opløses hurtigere, når man rører.": "rigtigt",
   "Man må gerne smage på forsøget.": "forkert",
   "Salt gør vandet rødt.": "forkert",
   "Vand med salt i ser klart ud.": "rigtigt",
   "Olie flyder oven på vand.": "rigtigt"
  },
  "match|Hvad så 2. a, da glasset havde stået lidt? Forbind.": {
   "salt #da2n-ox3-mix-salt": "Vandet er klart igen.",
   "rød saft #da2n-om-saft": "Hele glasset har fået farve.",
   "madolie #da2n-ox3-mix-olja": "Der er et lag øverst.",
   "sand #da2n-ox3-mix-sand": "Der er et lag på bunden."
  },
  "ask|Tænk, og sæt kryds.": {
   "Der ligger salt på bunden af glasset. Hvad hjælper?": "at røre med en ske~at lade det stå stille/at sætte låg på",
   "Hvorfor kan du ikke se saltet i havvand?": "Saltet er opløst.~Fiskene spiser det./Saltet ligger på bunden.",
   "Der er sand i din spand med vand. Hvordan får du sandet ud?": "Jeg hælder vandet gennem et filter.~Jeg hælder mere vand i./Jeg rører længe.",
   "Du rører sukker i varm te. Hvor er sukkeret nu?": "i teen i meget små dele~Det er helt væk./oppe i luften",
   "Hvorfor er der lige meget vand i alle glas?": "Så kan vi sammenligne.~Så bliver vandet varmere./Så vejer glassene mindre.",
   "Hvad opløses hurtigst i lige meget vand?": "fint sukker~en sten/en sukkerknald",
   "En skål med havvand står i solen, til alt vandet er væk. Hvad er der tilbage?": "salt~ingenting/sand",
   "Du rører salt og sand i et glas vand. Hvad ligger på bunden bagefter?": "kun sand~både salt og sand/kun salt",
   "I en flaske er der olie og eddike. Hvorfor ryster man den?": "Olien blander sig ikke af sig selv.~Flasken skal blive varm./Olien er blevet for gammel."
  }
 },
 "G2-744": {
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Vandet i glasset må ikke forsvinde. Hvad gør du?": "Jeg lægger låg på.~Jeg puster på det./Jeg stiller det i solen.",
   "Hvor tørrer en våd vante hurtigst?": "ved en varm radiator~i en lukket plastpose/nede i tasken",
   "Gulvet bliver vasket, og det tørrer. Hvor er vandet nu?": "i luften~i kælderen/i skoene",
   "Hvor tørrer en vandpyt hurtigst?": "i solen~i kold skygge/under en bil",
   "Hvad gør en hårtørrer?": "Den får vandet i håret til at fordampe.~Den fryser håret./Den suger vandet ind i maskinen."
  },
  "ask|Tænk, og sæt kryds.": {
   "Vand koger længe i en gryde. Hvorfor bliver der mindre af det?": "Det bliver til damp.~Det bliver til is./Gryden drikker det.",
   "Suppen koger, og ruden i køkkenet bliver våd. Hvorfor?": "Vanddamp bliver til vand på den kolde rude.~Det regner ind gennem ruden./Ruden smelter i kanten.",
   "Hvor tørrer et vådt badehåndklæde hurtigst?": "bredt ud på en snor~i en bunke på gulvet/nede i svømmetasken",
   "Hvorfor tørrer tøjet hurtigt på snoren, når det blæser?": "Vinden tager den fugtige luft med sig.~Vinden gør tøjet tyndere./Vinden kommer med mere vand.",
   "Et glas vand stod på bordet i hele ferien. Hvordan er det nu?": "Der er mindre vand end før.~Der er is i glasset./Der er mere vand end før.",
   "Der er dråber under låget. Hvor kommer de fra?": "Dampen blev til vand igen.~Det har regnet i glasset./Låget er lavet af is.",
   "Vandet fra pytten er nu i luften. Hvordan kan det komme ned igen?": "som regn~Det kan det aldrig./som sand",
   "To ens glas står i en uge. Det ene står i solen, det andet i skyggen. Hvor er der mindst vand?": "i solen~Der er lige meget./i skyggen",
   "Der er lige meget vand i et bredt fad og et smalt glas. Hvad er tørt først?": "det brede fad~De er tørre på samme tid./det smalle glas",
   "Gulvet er vådt. Du åbner vinduet, og det blæser ind. Hvad sker der?": "Gulvet tørrer hurtigere.~Gulvet bliver ved med at være vådt./Gulvet tørrer langsommere."
  }
 },
 "G2-745": {
  "tf|Er det rigtigt? Sæt ring om.": {
   "Alt vandet bliver i kaffefilteret.": "forkert",
   "Filteret gør vandet mere brunt.": "forkert",
   "Vandet drypper ned i den nederste del.": "rigtigt",
   "Der bliver snavs i filteret.": "rigtigt",
   "Vandet løber opad i sandet.": "forkert",
   "Vandet løber langsomt gennem sandet.": "rigtigt",
   "Vandet er klarere efter filteret.": "rigtigt",
   "Filteret varmer vandet op.": "forkert"
  },
  "ask|Tænk, og sæt kryds.": {
   "Hvad bliver hængende i sandet?": "små korn af jord~alt vandet/varmen i vandet",
   "Vandet er stadig brunt. Hvad kan I prøve?": "at filtrere det igen~at komme mere jord i/at tage sandet væk",
   "Vandet ser klart ud. Må du drikke det?": "Nej, der kan være bakterier i.~Ja, hvis jeg er meget tørstig./Ja, klart vand er altid rent.",
   "Hvorfor er gruset øverst?": "Det stopper de store stykker først.~Det gør vandet gråt./Det varmer sandet.",
   "Hvor kommer vandet i vores haner fra?": "fra grundvandet~fra havet/fra søer og vandpytter",
   "Klart vand kan godt gøre os syge. Hvorfor?": "Vi kan ikke se bakterier.~Der er for lidt salt i det./Det er for let.",
   "Hvorfor skal vi passe på jorden over grundvandet?": "Gift kan sive ned til drikkevandet.~Ellers bliver grundvandet til is./Ellers bliver vandet for varmt.",
   "Rød gruppe har mere sand i filteret end blå gruppe. Hvad gætter du på?": "Rød gruppes vand bliver klarest.~Blå gruppes vand bliver klarest./Rød gruppe får slet ikke noget vand.",
   "I hælder nyt snavset vand i et gammelt, brugt filter. Hvad kan der ske?": "Vandet bliver ikke så klart mere.~Filteret bliver som nyt./Vandet bliver renere end første gang.",
   "Hvad kan der ske, hvis sandet er øverst og gruset nederst?": "Blade og pinde stopper sandet til.~Gruset bliver opløst i vandet./Vandet kan drikkes."
  }
 },
 "G2-682": {
  "sort|Er der luft inde i den? Sæt ring om.": {
   "cykelhjul #da2n-ox3-cykeldack": "ja",
   "ske af stål #teraslusikka": "nej",
   "badering #da2n-om-uimarengas": "ja",
   "lineal #classroom/ruler": "nej",
   "ballon #da2n-ox2-ballong": "ja",
   "søm #tools/nail": "nej",
   "sten #da2n-op-ensten": "nej",
   "bold #toys/ball": "ja"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad er der i et »tomt« glas?": "luft~ingenting/røg",
   "Hvad stiger op, når du holder glasset skævt under vand?": "bobler~is/sand",
   "Cykelhjulet er fladt. Hvad mangler der i det?": "luft~olie/vand",
   "Du puster gennem et sugerør ned i et glas vand. Hvad ser du?": "bobler~is/røg",
   "Cykelslangen har et hul, og den hvisler. Hvad kommer der ud?": "luft~sand/vand"
  },
  "ask|Tænk, og sæt kryds.": {
   "Du puster en ballon op. Hvorfor bliver den større?": "Luften fylder.~Ballonen bliver kold./Gummiet vokser som en plante.",
   "Hvad er der i et »tomt« glas?": "luft~ingenting/røg",
   "Cykelhjulet er fladt. Hvad mangler der i det?": "luft~olie/vand",
   "Hvad stiger op, når du holder glasset skævt under vand?": "bobler~is/sand",
   "Hvorfor er papiret tørt?": "Luften i glasset holder vandet ude.~Papiret er lavet af plast./Papiret har drukket vandet.",
   "Hvorfor kan en badering flyde?": "Der er luft i den.~Den er tung./Den varmer vandet.",
   "Hvorfor bliver fodbolden hård, når man pumper den?": "Der kommer mere luft i den.~Luften fryser inde i den./Læderet bliver tykkere.",
   "Du kørte over et søm, og nu er hjulet fladt. Hvad skete der?": "Luften slap ud af hullet.~Gummiet krympede i kulden./Sømmet gjorde hjulet tungt.",
   "Et glat ark papir falder langsomt, et krøllet ark falder hurtigt. Hvorfor?": "Luften bremser det glatte ark mest.~Det glatte ark er meget tungere./Det krøllede ark er større.",
   "Man kan ikke se vinden. Hvordan kan du gennem ruden se, at det blæser?": "Grenene bevæger sig.~Det er mørkt./Himlen er blå."
  },
  "fill|Hvorfor sker det? Skriv ordene.": {
   "I glasset er der [?]. Den [_]. Derfor kan [_] ikke komme ind. @fylder luft vandet": "luft",
   "I glasset er der [_]. Den [?]. Derfor kan [_] ikke komme ind. @fylder luft vandet": "fylder",
   "I glasset er der [_]. Den [_]. Derfor kan [?] ikke komme ind. @fylder luft vandet": "vandet",
   "Et tomt glas er [?] af luft. Vandet kan først komme ind, når [_] slipper ud. Så ser vi [_]. @bobler fuldt luften": "fuldt",
   "Et tomt glas er [_] af luft. Vandet kan først komme ind, når [?] slipper ud. Så ser vi [_]. @bobler fuldt luften": "luften",
   "Et tomt glas er [_] af luft. Vandet kan først komme ind, når [_] slipper ud. Så ser vi [?]. @bobler fuldt luften": "bobler",
   "Luften er [?] i glasset. Når glasset er lige, er papiret [_]. Når glasset er skævt, bliver papiret [_]. @inde tørt vådt": "inde",
   "Luften er [_] i glasset. Når glasset er lige, er papiret [?]. Når glasset er skævt, bliver papiret [_]. @inde tørt vådt": "tørt",
   "Luften er [_] i glasset. Når glasset er lige, er papiret [_]. Når glasset er skævt, bliver papiret [?]. @inde tørt vådt": "vådt",
   "Vi kan ikke [?] luften, men den er i glasset. Den fylder, og derfor bliver [_] ved med at være [_]. @papiret se tørt": "se",
   "Vi kan ikke [_] luften, men den er i glasset. Den fylder, og derfor bliver [?] ved med at være [_]. @papiret se tørt": "papiret",
   "Vi kan ikke [_] luften, men den er i glasset. Den fylder, og derfor bliver [_] ved med at være [?]. @papiret se tørt": "tørt",
   "Når glasset kommer lige ned, bliver luften i [?]. Når glasset er [_], stiger luften [_]. @glasset op skævt": "glasset",
   "Når glasset kommer lige ned, bliver luften i [_]. Når glasset er [?], stiger luften [_]. @glasset op skævt": "skævt",
   "Når glasset kommer lige ned, bliver luften i [_]. Når glasset er [_], stiger luften [?]. @glasset op skævt": "op"
  }
 },
 "G2-071": {
  "ask|Læs pilen. Hvor kommer vinden fra? Sæt kryds.": {
   "Hvor kommer vinden fra? #da2n-ozd-vindoest": "fra øst~fra syd/fra vest",
   "Hvor kommer vinden fra? #da2n-ozd-vindnord": "fra nord~fra syd/fra øst",
   "Hvor kommer vinden fra? #da2n-ozd-vindvest": "fra vest~fra nord/fra øst",
   "Hvor kommer vinden fra? #da2n-ozd-vindsyd": "fra syd~fra nord/fra vest"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Vind er luft, der bevæger sig.": "rigtigt",
   "Vinden kan skifte retning.": "rigtigt",
   "Skyerne laver vinden.": "forkert",
   "Et kompas viser, hvor nord er.": "rigtigt",
   "Nordenvind kommer fra nord.": "rigtigt",
   "En vindfløj viser, hvor varmt det er.": "forkert",
   "Træerne laver vind med deres grene.": "forkert",
   "Vestenvind kommer fra øst.": "forkert"
  },
  "ask|Tænk, og sæt kryds.": {
   "Det blæser fra vest. Hvilken vej flyver bladene?": "mod øst~mod nord/mod vest",
   "Hvor kommer vinden oftest fra i Danmark?": "fra vest~fra nord/fra øst",
   "Halen på vindfløjen er mindre end spidsen. Hvad sker der?": "Den peger den forkerte vej.~Den begynder at synge./Vinden holder op.",
   "Hvorfor stiller vi vindfløjen midt på pladsen og ikke ved muren?": "Muren ændrer vindens vej.~Der er for varmt ved muren./Muren kan vælte.",
   "Du vender ansigtet mod nord, og vinden blæser lige ind i ansigtet. Hvad er det for en vind?": "nordenvind~søndenvind/vestenvind"
  }
 },
 "G2-902": {
  "match|Hvad tager du på? Forbind.": {
   "#da2n-om-t10": "jakke",
   "#da2n-om-t25": "sommertøj",
   "#da2n-om-t-5": "vintertøj"
  },
  "fill|Hvor mange grader? Skriv.": {
   "#da2n-om-t-5": "−5 °C",
   "#da2n-om-t10": "10 °C",
   "#da2n-om-t0": "0 °C",
   "#da2n-om-t15": "15 °C",
   "#da2n-om-t20": "20 °C",
   "#da2n-om-t-10": "−10 °C",
   "#da2n-om-t5": "5 °C",
   "#da2n-om-t25": "25 °C"
  },
  "sort|Er der plusgrader eller frost? Sæt ring om.": {
   "Der blomstrer anemoner i skoven.": "plusgrader",
   "Vandpytten er is hele dagen.": "frost",
   "Vi bader i havet i juli.": "plusgrader",
   "Isen på pytten smelter.": "plusgrader",
   "Det regner store dråber.": "plusgrader",
   "Der er is på vandet i spanden.": "frost",
   "Istappen vokser.": "frost",
   "Der er rim på græsset hele dagen.": "frost"
  },
  "ask|Tænk, og sæt kryds.": {
   "Ved hvilken temperatur begynder vand at fryse?": "ved 0 °C~ved 10 °C/ved 5 °C",
   "Hvad er koldest?": "−8 °C~0 °C/−2 °C",
   "Det var −1 °C. Det blev 3 grader varmere. Hvor mange grader er det nu?": "2 °C~4 °C/−4 °C",
   "Det er 2 graders frost. Hvordan skriver du det?": "−2 °C~2 °C/20 °C",
   "Temperaturen falder fra 1 °C til −3 °C. Hvad kan der ske på cykelstien?": "Den kan blive glat.~Den bliver bredere./Den bliver varm."
  }
 },
 "G2-585": {
  "sort|Holder det regnen ude? Sæt ring om.": {
   "strikket trøje #da2n-ow-stickad": "nej",
   "sokker #da2n-ow-strumpor": "nej",
   "regnhat #da2n-ow-sydvast": "ja",
   "halstørklæde #accessories/scarf": "nej",
   "gummistøvler #da2n-ow-stovlar": "ja",
   "regnjakke #regnjacka": "ja",
   "regnbukser #regnbyxor": "ja",
   "paraply #weather/umbrella": "ja",
   "T-shirt #clothing/t-shirt": "nej",
   "kondisko #da2n-ow-gympaskor": "nej"
  },
  "ask|Tænk, og sæt kryds.": {
   "Hvad suger mest vand op?": "et håndklæde~en gummistøvle/en plastpose",
   "Hvordan skal en regnjakke være?": "tæt og blød at bevæge sig i~fuld af små huller/stiv og tung",
   "Det regner længe på din uldtrøje. Hvad sker der?": "Vandet trænger ind.~Trøjen bliver for stor./Vandet løber af hele dagen.",
   "I forsøget får hvert stof ti dråber. Hvorfor?": "Så kan vi sammenligne.~Så bliver glasset fuldt./Så bliver stoffet varmt.",
   "Hvorfor laver man ikke paraplyer af køkkenrulle?": "Den bliver våd og går i stykker.~Den er for hvid og for dyr at købe./Den er for varm.",
   "Der løb 9 dråber gennem bomuld og 4 gennem uld. Hvad er bedst i let regn?": "uld~Det er lige meget./bomuld",
   "Rød gruppe bruger 5 dråber, blå gruppe bruger 10. Hvad er der galt?": "De kan ikke sammenligne.~Forsøget varer for længe./Vandet er for koldt.",
   "Et stof er tæt, men stift som et bræt. Kan det bruges til en jakke?": "Nej, man skal kunne bøje armene.~Ja, den er let at tage af./Ja, det er nok, at det er tæt.",
   "Hvorfor sætter man tape på syningen i en regnjakke?": "Vandet kan løbe ind gennem nålens huller.~Jakken bliver flottere./Tapen varmer skuldrene.",
   "Glasset er tomt efter forsøget. Hvad betyder det?": "Der løb ikke vand igennem.~Alle dråber løb igennem./Glasset har et hul."
  }
 },
 "G2-700": {
  "ask|Se på tårnet. Sæt kryds.": {
   "Hvor er dette tårn bredest? #da2n-om-t-smal": "foroven~forneden",
   "Hvordan står dette tårn? #da2n-om-t-smal": "usikkert~godt fast",
   "Hvordan står dette tårn? #da2n-om-t-bred": "godt fast~usikkert",
   "Hvor er dette tårn bredest? #da2n-om-t-bred": "forneden~foroven"
  },
  "sort|Kommer tårnet til at stå godt eller usikkert? Sæt ring om.": {
   "Klodserne ligger lige oven på hinanden.": "godt",
   "Nogen skubber til bordet.": "usikkert",
   "Tårnet står på en pude.": "usikkert",
   "Den tungeste klods er øverst.": "usikkert",
   "Tårnet er bredt forneden.": "godt",
   "Der er trekanter i tårnet.": "godt",
   "Klodserne ligger helt ude på kanten.": "usikkert",
   "Den tungeste klods er nederst.": "godt",
   "Tårnet er smalt forneden og bredt foroven.": "usikkert",
   "Gulvet er fladt.": "godt"
  },
  "ask|Tænk, og sæt kryds.": {
   "Et stykke papir kan ikke stå selv. Hvad kan du gøre?": "Jeg ruller det til et rør.~Jeg gør det vådt./Jeg klipper det over.",
   "Hvor lægger du den største klods?": "nederst~ved siden af/øverst",
   "Hvorfor er en høj mast bred forneden?": "Så står den godt fast.~Så er der plads til fugle./Så ser den mindre ud.",
   "Hvilken form gør et tårn stift?": "en trekant~en bølge/en prik",
   "Tårnet hælder mod vinduet. Hvad gør du?": "Jeg retter det nederste lag op.~Jeg lægger en tung klods øverst./Jeg åbner vinduet."
  }
 },
 "G2-746": {
  "sort|Er det et hjul eller et skråplan? Sæt ring om.": {
   "rampe på lastbil #da2n-om-lasteplan": "skråplan",
   "rulleskøjter #da2n-om-rullaluistimet": "hjul",
   "skateboard #toys/skateboard": "hjul",
   "rutsjebane #toys/slide": "skråplan",
   "vogn #da2n-on-vogn": "hjul",
   "vej op ad en bakke #da2n-om-bakke": "skråplan"
  },
  "ask|Hvad er lettest? Sæt kryds.": {
   "Kassen er tung. Hvordan får du den lettest op i bilen?": "Jeg skubber den op ad et bræt.~Jeg løfter den lige op./Jeg venter, til den bliver lettere.",
   "Du vil vippe en stor sten op af jorden. Hvad hjælper mest?": "en lang stang~en kort pind/en tynd snor",
   "Du skal flytte mange bøger. Hvad er lettest?": "at køre dem på en vogn~at bære dem alle på én gang/at slæbe dem hen ad gulvet"
  },
  "sort|Hvilken enkel maskine er det? Sæt kryds.": {
   "oplukker #kapsylopnare": "vægtstang",
   "vogn #da2n-on-vogn": "hjul",
   "rampe på lastbil #da2n-om-lasteplan": "skråplan",
   "rutsjebane #toys/slide": "skråplan",
   "koben #da2n-om-kubein": "vægtstang",
   "vej op ad en bakke #da2n-om-bakke": "skråplan",
   "rulleskøjter #da2n-om-rullaluistimet": "hjul",
   "nøddeknækker #da2n-oq5-cassenoix": "vægtstang",
   "skateboard #toys/skateboard": "hjul"
  },
  "ask|Tænk, og sæt kryds.": {
   "Du sidder på en vippe med en voksen. Hvor skal den voksne sidde, så I kan vippe?": "tættere på midten~helt ude på enden/på jorden ved siden af",
   "Hvorfor er der en rampe ved skolens dør?": "Så kan man komme ind i kørestol.~Så bliver døren varmere./Så holder døren sig åben.",
   "Du vil vippe en stor sten op af jorden. Hvad hjælper mest?": "en lang stang~en kort pind/en tynd snor",
   "Kassen er tung. Hvordan får du den lettest op i bilen?": "Jeg skubber den op ad et bræt.~Jeg løfter den lige op./Jeg venter, til den bliver lettere.",
   "Du skal flytte mange bøger. Hvad er lettest?": "at køre dem på en vogn~at bære dem alle på én gang/at slæbe dem hen ad gulvet"
  },
  "fill|Læs, og skriv ordene.": {
   "En vippe er en [?]. Den drejer om et [_] i midten. En rampe er et [_]. @punkt skråplan vægtstang": "vægtstang",
   "En vippe er en [_]. Den drejer om et [?] i midten. En rampe er et [_]. @punkt skråplan vægtstang": "punkt",
   "En vippe er en [_]. Den drejer om et [_] i midten. En rampe er et [?]. @punkt skråplan vægtstang": "skråplan",
   "Når der er [?] under vognen, er det lettere at flytte noget [_]. En rutsjebane er et [_]. @hjul skråplan tungt": "hjul",
   "Når der er [_] under vognen, er det lettere at flytte noget [?]. En rutsjebane er et [_]. @hjul skråplan tungt": "tungt",
   "Når der er [_] under vognen, er det lettere at flytte noget [_]. En rutsjebane er et [?]. @hjul skråplan tungt": "skråplan",
   "Med en lang [?] kan du vippe en stor sten op. Stangen er en [_]. Trillebøren har kun ét [_]. @hjul stang vægtstang": "stang",
   "Med en lang [_] kan du vippe en stor sten op. Stangen er en [?]. Trillebøren har kun ét [_]. @hjul stang vægtstang": "vægtstang",
   "Med en lang [_] kan du vippe en stor sten op. Stangen er en [_]. Trillebøren har kun ét [?]. @hjul stang vægtstang": "hjul",
   "Et bræt op til en bil er et [?]. Det gør løftet [_]. Men vejen bliver [_]. @lettere længere skråplan": "skråplan",
   "Et bræt op til en bil er et [_]. Det gør løftet [?]. Men vejen bliver [_]. @lettere længere skråplan": "lettere",
   "Et bræt op til en bil er et [_]. Det gør løftet [_]. Men vejen bliver [?]. @lettere længere skråplan": "længere",
   "Rulleskøjter har små [?]. En oplukker er en [_]. De gør begge arbejdet [_]. @hjul lettere vægtstang": "hjul",
   "Rulleskøjter har små [_]. En oplukker er en [?]. De gør begge arbejdet [_]. @hjul lettere vægtstang": "vægtstang",
   "Rulleskøjter har små [_]. En oplukker er en [_]. De gør begge arbejdet [?]. @hjul lettere vægtstang": "lettere"
  }
 },
 "G2-701": {
  "sort|Kan det bruges som hjul på bilen? Sæt ring om.": {
   "konvolut #post office/envelope": "nej",
   "terning #shapes/cube": "nej",
   "runde låg #da2n-om-lokk": "ja",
   "søm #tools/nail": "nej",
   "trådruller #da2n-ox3-garnrulle": "ja",
   "kogle #camping/pinecone": "nej",
   "lineal #classroom/ruler": "nej",
   "skruelåg #da2n-om-skrukork": "ja",
   "store knapper #da2n-op-knappar": "ja"
  },
  "ask|Tænk, og sæt kryds.": {
   "Du vil have bilen til at rulle længere. Hvad prøver du?": "en lidt stejlere rampe~firkantede hjul/lim på akslen",
   "Bilen drejer hele tiden. Hvad kan der være galt?": "Hjulene sidder skævt.~Bilen er malet med blå farve./Rampen er af træ.",
   "Hvorfor ændrer du kun én ting ad gangen?": "Så ved jeg, hvad der hjalp.~Så bliver bilen hurtigere færdig./Så er bilen let.",
   "Hjulene drejer ikke rundt. Hvad kan der være galt?": "Akslen sidder fast.~Gulvet er for glat./Kartonen er for let.",
   "Hvorfor starter alle biler på den samme rampe?": "Så kan vi sammenligne.~Så ruller de alle lige langt./Så skal ingen vente.",
   "En af bilerne får et skub. Hvorfor kan I så ikke sammenligne?": "Skubbet giver mere fart.~Skubbet gør bilen tungere./Skubbet gør rampen kortere.",
   "Du skifter hjul og gør rampen stejlere på samme tid. Bilen ruller længere. Hvad hjalp?": "Det kan vi ikke vide.~De nye hjul hjalp./Rampen hjalp.",
   "Akslen sidder fast i kartonen. Hvad gør du?": "Jeg gør hullerne lidt større.~Jeg limer akslen endnu mere fast./Jeg maler hjulene.",
   "Bilen rullede først 60 cm, så 85 cm og til sidst 70 cm. Hvilken gang var bedst?": "anden gang~første gang/tredje gang",
   "Bilen drejer altid til venstre. Hvad ser du først på?": "om hjulene sidder lige~om bilen er tung nok/om rampen er bred nok"
  }
 },
 "G2-586": {
  "match|Hvilken del hører til? Forbind.": {
   "lommelygte #ficklampa": "pære",
   "legetøjsbil #toys/car": "hjul",
   "skjorte #clothing/shirt": "knapper",
   "flaske #da2n-ow-skruvflaska": "låg",
   "kuglepen #da2n-oq5-stylo": "fjeder"
  },
  "tf|Kan det skilles ad og samles igen? Sæt ring om.": {
   "et hus af byggeklodser #toys/lego": "ja",
   "en lineal af træ #classroom/ruler": "nej",
   "en kuglepen #da2n-oq5-stylo": "ja",
   "en foldet papkasse #da2n-om-pappeske": "ja",
   "en legetøjsbil med skruer #toys/car": "ja",
   "en sten #da2n-op-ensten": "nej",
   "et søm #tools/nail": "nej",
   "en ske af stål #teraslusikka": "nej"
  },
  "match|Hvad gør delen? Forbind.": {
   "hjul på en bil #da2n-om-hjul": "ruller hen ad gulvet",
   "hængsel på en dør #da2n-ow-gangjarn": "drejer, når du åbner",
   "fjeder i en kuglepen #da2n-oq5-styloressort": "skubber spidsen ind igen",
   "låg på et glas #da2n-om-lokk": "holder syltetøjet inde",
   "knap i en skjorte #knapp": "holder stoffet lukket"
  },
  "ask|Tænk, og sæt kryds.": {
   "Hvorfor lægger du delene i rækkefølge?": "Så kan jeg samle tingen igen.~Så holder de sig rene./Så kan jeg hurtigt smide dem ud.",
   "Skruen i legetøjsbilen sidder fast. Hvad gør du?": "Jeg henter en skruetrækker.~Jeg bider i skruen./Jeg slår på bilen med en sten.",
   "De små skruer ligger løst på bordet. Hvor lægger du dem?": "i en æske med låg~i munden/på gulvet",
   "En gammel radio har en ledning. Hvor skal den hen?": "på genbrugspladsen~i spanden til madaffald/i spanden til papir",
   "Legetøjsbilen er gået i stykker. Hvad kan du gøre med hjulene?": "Jeg kan bruge dem til noget nyt.~Jeg kan lægge dem i madaffald./Jeg kan smide dem i skoven.",
   "Hvorfor tegner du delene, når du tager dem af?": "Tegningen viser, hvor de sad.~Så er delene lettere at sælge./Så skal jeg ikke bruge værktøj.",
   "Du har samlet kuglepennen, men fjederen ligger på bordet. Hvad gør du?": "Jeg åbner pennen og begynder forfra.~Jeg smider fjederen ud./Jeg trykker lidt hårdere.",
   "Der var syv skruer, men du satte kun fem i igen. Hvad kan der ske?": "Tingen sidder løst.~Tingen bliver stærkere./Tingen virker hurtigere.",
   "Et gammelt fjernsyn er slukket. Hvorfor åbner vi det alligevel ikke?": "Man kan få stød af det.~Det er for grimt./Det er for stort.",
   "To ens legetøjsbiler er gået i stykker hvert sit sted. Hvad er klogt?": "at bygge én hel bil af delene~at gemme dem i skabet/at smide dem begge ud"
  }
 },
 "G2-115": {
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Det er vindstille. Hvad gør møllen?": "Den står stille.~Den drejer hurtigere./Den kører baglæns.",
   "Hvor løber strømmen?": "gennem kablet~gennem luften/gennem vingerne",
   "Hvad er højest oppe?": "vingerne~døren/kablet",
   "Hvad laver vindmøllen?": "strøm~mel/vind",
   "Hvad får vingerne til at dreje?": "vinden~regnen/strømmen"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "En vindmølle laver vind.": "forkert",
   "Vinden er gratis.": "rigtigt",
   "Vingerne sidder nede ved jorden.": "forkert",
   "Der står vindmøller ude i havet.": "rigtigt",
   "En vindmølle virker bedst, når det er stille.": "forkert",
   "Møllehuset sidder øverst på tårnet.": "rigtigt"
  },
  "sort|Er det den nye vindmølle eller den gamle kornmølle? Sæt kryds.": {
   "har tre lange vinger": "vindmølle",
   "kan stå ude i havet": "vindmølle",
   "laver strøm": "vindmølle",
   "har to tunge sten indeni": "kornmølle",
   "har et kabel under jorden": "vindmølle",
   "blev bygget for længe siden": "kornmølle",
   "laver mel": "kornmølle",
   "har en møller, der passer den": "kornmølle"
  },
  "ask|Tænk, og sæt kryds.": {
   "Hvad er godt ved strøm fra vinden?": "Der kommer ingen røg af det.~Den koster ingenting at bygge./Den virker også uden vind.",
   "Det er vindstille i hele Danmark. Hvor kommer strømmen så fra?": "fra andre kraftværker og lande~Den kommer slet ikke./fra vingerne alligevel",
   "Hvad er ens for den gamle og den nye mølle?": "Vinden drejer vingerne.~De laver begge strøm./De maler begge korn.",
   "Hvorfor er tårnet så højt?": "Der er mere vind højt oppe.~Så kan man se møllen bedre./Så når kablet op til skyerne.",
   "Hvorfor bygger man møller ude i havet?": "Det blæser mere derude.~De skal have vand./Der er mere sol derude."
  }
 },
 "G2-073": {
  "sort|Batteri eller stikkontakt? Sæt kryds.": {
   "køleskab #around the house/fridge": "stikkontakt",
   "lommelygte #da2n-ox2-ficklampa": "batteri",
   "fjernbetjening #around the house/remote_control": "batteri",
   "ovn #around the house/oven": "stikkontakt",
   "vaskemaskine #waschmaschine-voll": "stikkontakt",
   "ur på væggen #around the house/clock": "batteri",
   "brødrister #around the house/toaster": "stikkontakt"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Man skal have fat i stikket, når man trækker det ud.": "rigtigt",
   "Man må gerne røre ved hullerne i en stikkontakt.": "forkert",
   "Man må gerne tage i et stik med våde hænder.": "forkert",
   "Et genopladeligt batteri bruger man igen og igen.": "rigtigt",
   "Et brugt batteri skal i madaffald.": "forkert",
   "Vi laver kun forsøg med batterier.": "rigtigt"
  },
  "sort|Hvor kommer strømmen fra? Sæt kryds.": {
   "brødrister #around the house/toaster": "stikkontakt",
   "elcykel #e-bike": "genopladeligt batteri",
   "tablet #classroom/tablet": "genopladeligt batteri",
   "ur på væggen #around the house/clock": "batteri",
   "køleskab #around the house/fridge": "stikkontakt",
   "fjernbetjening #around the house/remote_control": "batteri",
   "vaskemaskine #waschmaschine-voll": "stikkontakt",
   "ovn #around the house/oven": "stikkontakt",
   "lommelygte #da2n-ox2-ficklampa": "batteri"
  },
  "fill|Skriv ordene.": {
   "Et brugt batteri skal i en særlig [?]. Et fladt mobilbatteri kan [_]. Stikkontakten er [_]. @farlig kasse oplades": "kasse",
   "Et brugt batteri skal i en særlig [_]. Et fladt mobilbatteri kan [?]. Stikkontakten er [_]. @farlig kasse oplades": "oplades",
   "Et brugt batteri skal i en særlig [_]. Et fladt mobilbatteri kan [_]. Stikkontakten er [?]. @farlig kasse oplades": "farlig",
   "Køleskabet får strøm fra en [?]. Lommelygten får strøm fra et [_]. Tabletten skal [_]. @batteri oplades stikkontakt": "stikkontakt",
   "Køleskabet får strøm fra en [_]. Lommelygten får strøm fra et [?]. Tabletten skal [_]. @batteri oplades stikkontakt": "batteri",
   "Køleskabet får strøm fra en [_]. Lommelygten får strøm fra et [_]. Tabletten skal [?]. @batteri oplades stikkontakt": "oplades",
   "Når lygten er [?], sparer du strøm. Når batteriet er brugt op, skal det [_]. Vi rører ikke ved [_] i stikkontakten. @hullerne skiftes slukket": "slukket",
   "Når lygten er [_], sparer du strøm. Når batteriet er brugt op, skal det [?]. Vi rører ikke ved [_] i stikkontakten. @hullerne skiftes slukket": "skiftes",
   "Når lygten er [_], sparer du strøm. Når batteriet er brugt op, skal det [_]. Vi rører ikke ved [?] i stikkontakten. @hullerne skiftes slukket": "hullerne",
   "Brødristeren har en [?]. Stikket skal sættes i en [_]. En fjernbetjening har små [_]. @batterier ledning stikkontakt": "ledning",
   "Brødristeren har en [_]. Stikket skal sættes i en [?]. En fjernbetjening har små [_]. @batterier ledning stikkontakt": "stikkontakt",
   "Brødristeren har en [_]. Stikket skal sættes i en [_]. En fjernbetjening har små [?]. @batterier ledning stikkontakt": "batterier",
   "En elcykel har et stort [?]. Det bliver ladet op med [_] fra stikkontakten. Så kan man [_] igen. @batteri cykle strøm": "batteri",
   "En elcykel har et stort [_]. Det bliver ladet op med [?] fra stikkontakten. Så kan man [_] igen. @batteri cykle strøm": "strøm",
   "En elcykel har et stort [_]. Det bliver ladet op med [_] fra stikkontakten. Så kan man [?] igen. @batteri cykle strøm": "cykle"
  },
  "ask|Læs, og sæt kryds.": {
   "Batteriet i tabletten er fladt. Hvad gør du?": "Jeg lader det op.~Jeg smider tabletten ud./Jeg åbner tabletten.",
   "Fjernbetjeningen virker ikke. Hvad ser du først på?": "batterierne~farven/stikkontakten",
   "Strømmen er gået i hele huset. Hvad virker stadig?": "lommelygten~køleskabet/ovnen",
   "Hvor afleverer man brugte batterier?": "i en særlig kasse~i spanden til madaffald/i spanden til papir",
   "Din lillesøster har slugt et knapbatteri. Hvad gør du?": "Jeg henter en voksen med det samme.~Jeg giver hende slik./Jeg venter til i morgen.",
   "Hvad må vi bruge til forsøg i klassen?": "et batteri~en brødrister/en stikkontakt"
  }
 },
 "G2-694": {
  "tf|Sparer det strøm eller vand? Sæt ring om.": {
   "Du lader hanen dryppe. #da2n-ow-kran": "nej",
   "Fjernsynet er tændt, men ingen ser det. #platt-tv": "nej",
   "Du tager et kort bad. #dusche": "ja",
   "Du slukker lyset, når du går. #da2n-oq1-eteint": "ja",
   "Vinduet er åbent, mens radiatoren er varm. #da2n-om-vinduapent": "nej",
   "Vaskemaskinen bliver fyldt helt, før den starter. #waschmaschine-voll": "ja",
   "Du lader døren til køleskabet stå åben. #da2n-om-kjolapent": "nej",
   "Du lukker for vandet, mens du børster tænder. #wasserhahn-zudrehen": "ja"
  },
  "sort|Skal den bruge strøm? Sæt ring om.": {
   "bog #classroom/book": "nej",
   "køleskab #da2n-ozg-koleskab": "ja",
   "stol #around the house/chair": "nej",
   "lampe #around the house/lamp": "ja",
   "kost #around the house/broom": "nej",
   "fjernsyn #platt-tv": "ja",
   "brødrister #around the house/toaster": "ja",
   "cykel #vehicles/bicycle": "nej"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Et kort bad sparer både vand og varme.": "rigtigt",
   "Et åbent køleskab holder maden koldest.": "forkert",
   "Drikkevand skal vi passe på.": "rigtigt",
   "Det sparer strøm at lade lyset være tændt.": "forkert",
   "Solceller laver strøm af solens lys.": "rigtigt",
   "Strøm kommer af sig selv i stikkontakten.": "forkert",
   "En hane, der drypper, spilder vand.": "rigtigt",
   "Et langt bad bruger mindre vand.": "forkert"
  },
  "ask|Tænk, og sæt kryds.": {
   "Hvorfor sparer et kort bad også varme?": "Vandet skal varmes op.~Badet er mørkt./Sæben er kold.",
   "En hane drypper hele natten. Hvad gør I?": "Vi får den lavet.~Vi lukker døren./Vi skruer ned for lyset.",
   "Hvorfor er det bedst at fylde vaskemaskinen helt?": "Så skal den køre færre gange.~Så bliver tøjet tørt med det samme./Så bliver vandet varmere.",
   "Omar bader i 10 minutter, Alma i 6 minutter. Hvem bruger mest vand?": "Omar~Alma/De bruger lige meget.",
   "Klassen går ud til frikvarter. Hvad er klogt?": "at slukke lyset~at tænde alle skærme/at åbne for vandet",
   "Omar bader i 10 minutter, Alma i 8 minutter. Hvem bruger mest vand?": "Omar~Alma/De bruger lige meget.",
   "Omar bader i 10 minutter, Alma i 3 minutter. Hvem bruger mest vand?": "Omar~Alma/De bruger lige meget."
  },
  "letters|Denne bruser bruger 9 liter vand i minuttet. Regn ud.": {
   "Hvor mange liter er det på 2 minutter?": "18 liter",
   "Hvor mange liter er det på 5 minutter?": "45 liter",
   "Hvor mange liter sparer du, når du bader 1 minut kortere?": "9 liter"
  },
  "letters|Denne bruser bruger 10 liter vand i minuttet. Regn ud.": {
   "Hvor mange liter er det på 2 minutter?": "20 liter",
   "Hvor mange liter er det på 5 minutter?": "50 liter",
   "Hvor mange liter sparer du, når du bader 1 minut kortere?": "10 liter"
  },
  "letters|Denne bruser bruger 8 liter vand i minuttet. Regn ud.": {
   "Hvor mange liter er det på 2 minutter?": "16 liter",
   "Hvor mange liter er det på 5 minutter?": "40 liter",
   "Hvor mange liter sparer du, når du bader 1 minut kortere?": "8 liter"
  },
  "letters|Denne bruser bruger 11 liter vand i minuttet. Regn ud.": {
   "Hvor mange liter er det på 2 minutter?": "22 liter",
   "Hvor mange liter er det på 5 minutter?": "55 liter",
   "Hvor mange liter sparer du, når du bader 1 minut kortere?": "11 liter"
  },
  "letters|Denne bruser bruger 7 liter vand i minuttet. Regn ud.": {
   "Hvor mange liter er det på 2 minutter?": "14 liter",
   "Hvor mange liter er det på 5 minutter?": "35 liter",
   "Hvor mange liter sparer du, når du bader 1 minut kortere?": "7 liter"
  }
 },
 "G2-903": {
  "ask|Hvad har karsen fået? Sæt kryds.": {
   "Hvad har karsen fået? #da2n-om-karseY": "vand, men intet lys~både lys og vand",
   "Hvad har karsen fået? #da2n-om-karseG": "både lys og vand~kun vand",
   "Hvad har karsen fået? #da2n-om-karseB": "lys, men intet vand~vand, men intet lys"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Karse skal have salt for at vokse.": "forkert",
   "Karse vokser op af små frø.": "rigtigt",
   "Vattet holder på vandet.": "rigtigt",
   "Karse bliver til et stort træ.": "forkert",
   "Man koger frøene, før man sår dem.": "forkert",
   "Vi bruger karse som mad.": "rigtigt",
   "Vattet skal holdes vådt.": "rigtigt",
   "Karse vokser færdig på en time.": "forkert",
   "Et karsefrø er så stort som en kartoffel.": "forkert",
   "Karsefrø spirer også på vat.": "rigtigt"
  },
  "match|Hvad har karsen fået? Forbind.": {
   "gul og lang #da2n-om-karseY": "vand, men intet lys",
   "grøn og kort #da2n-om-karseG": "både lys og vand",
   "brun og tør #da2n-om-karseB": "lys, men intet vand"
  },
  "ask|Tænk, og sæt kryds.": {
   "Karsen er brun og tør. Hvad manglede den?": "vand~salt/sukker",
   "Der er lige mange frø i hver bakke. Hvorfor?": "Så kan vi sammenligne.~Så bliver bakken fuld./Så er der karse nok til alle.",
   "Hvad hjælper planten med at holde sig grøn?": "lys~mørke/vat",
   "Hvorfor kan et frø spire uden jord?": "Der er mad i frøet til de første dage.~Et frø har aldrig brug for mad./Vattet bliver til jord.",
   "Du vil vide, om karse har brug for lys. Hvad skal være forskelligt?": "kun lyset~ingenting/lyset, vandet og frøene",
   "Hvor tit ser I til karsen, hvis I vil se den ændre sig?": "hver dag~når den er spist/én gang om måneden",
   "Den gule karse bliver flyttet hen i vinduet i nogle dage. Hvad sker der nok?": "Den bliver mere grøn.~Den bliver endnu mere gul./Den bliver til frø igen.",
   "Frøene spirede i det mørke skab. Hvad fortæller det?": "Et frø kan spire uden lys.~Karse har aldrig brug for lys./Karse vokser bedst i mørke.",
   "Bakke 2 fik hverken lys eller vand, og karsen døde. Hvorfor kender vi ikke grunden?": "Vi ændrede to ting.~Frøene var for små./Vi så for sjældent til den.",
   "Karsen i skabet er 8 cm og gul. Karsen i vinduet er 5 cm og grøn. Hvilken har det bedst?": "karsen i vinduet~De har det lige godt./karsen i skabet",
   "Bakke 1 får lys og vand. Bakke 2 får kun vand. Hvad undersøger vi?": "om karse har brug for lys~om karse har brug for vand/om karse smager godt"
  }
 },
 "G2-601": {
  "sort|Kan dyret bære blomsterstøv fra blomst til blomst? Sæt ring om.": {
   "honningbi #insects and bugs/bee": "ja",
   "aborre #abborre": "nej",
   "svirreflue #da2n-om-blomsterflue": "ja",
   "regnorm #daggmask": "nej",
   "humlebi #humla-ovan": "ja",
   "sommerfugl #nokkosperhonen": "ja",
   "pindsvin #forest creatures/hedgehog": "nej",
   "gedde #gadda": "nej"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Støvet i blomsten er små dyr.": "forkert",
   "Støvet i en mælkebøtte er gult.": "rigtigt",
   "Humlebien bærer æbler hjem til boet.": "forkert",
   "Blomsten lokker med farve og duft.": "rigtigt",
   "Humlebien spiser træets blade.": "forkert",
   "Humlebien har brug for blomster hele sommeren.": "rigtigt",
   "Et æble vokser uden en blomst.": "forkert",
   "Humlebien drikker nektar fra blomsten.": "rigtigt"
  },
  "fill|Læs, og skriv ordene.": {
   "Humlebien [?] på en blomst. Den drikker [_]. Gult [_] sætter sig i dens hår. @blomsterstøv lander nektar": "lander",
   "Humlebien [_] på en blomst. Den drikker [?]. Gult [_] sætter sig i dens hår. @blomsterstøv lander nektar": "nektar",
   "Humlebien [_] på en blomst. Den drikker [_]. Gult [?] sætter sig i dens hår. @blomsterstøv lander nektar": "blomsterstøv",
   "Blomsterstøv hedder også [?]. Humlebien [_] det med til den næste blomst. Så kan blomsten blive til et [_]. @bær bærer pollen": "pollen",
   "Blomsterstøv hedder også [_]. Humlebien [?] det med til den næste blomst. Så kan blomsten blive til et [_]. @bær bærer pollen": "bærer",
   "Blomsterstøv hedder også [_]. Humlebien [_] det med til den næste blomst. Så kan blomsten blive til et [?]. @bær bærer pollen": "bær",
   "Blomsten lokker med [?] og duft. Humlebien kommer for at [_]. Noget [_] følger med den. @blomsterstøv drikke farve": "farve",
   "Blomsten lokker med [_] og duft. Humlebien kommer for at [?]. Noget [_] følger med den. @blomsterstøv drikke farve": "drikke",
   "Blomsten lokker med [_] og duft. Humlebien kommer for at [_]. Noget [?] følger med den. @blomsterstøv drikke farve": "blomsterstøv",
   "Når humlebien [?] videre, følger blomsterstøvet med. I den nye blomst kommer der [_]. Sådan får vi også [_]. @flyver frø æbler": "flyver",
   "Når humlebien [_] videre, følger blomsterstøvet med. I den nye blomst kommer der [?]. Sådan får vi også [_]. @flyver frø æbler": "frø",
   "Når humlebien [_] videre, følger blomsterstøvet med. I den nye blomst kommer der [_]. Sådan får vi også [?]. @flyver frø æbler": "æbler",
   "Vi har brug for humlebier. De [?] blomsterstøv fra blomst til blomst. Uden dem får vi færre [_]. Derfor sår vi [_]. @blomster bær bærer": "bærer",
   "Vi har brug for humlebier. De [_] blomsterstøv fra blomst til blomst. Uden dem får vi færre [?]. Derfor sår vi [_]. @blomster bær bærer": "bær",
   "Vi har brug for humlebier. De [_] blomsterstøv fra blomst til blomst. Uden dem får vi færre [_]. Derfor sår vi [?]. @blomster bær bærer": "blomster"
  },
  "ask|Tænk, og sæt kryds.": {
   "Det er maj, og der er mælkebøtter i skolegården. Hvorfor er det godt for humlebien?": "Den får mad.~Den bygger bo af bladene./Den sover på dem hele dagen.",
   "Hvad hjælper humlebier?": "at så blomster~at fange dem i et glas/at klippe alt græs helt kort",
   "Der er få humlebier en sommer. Hvad er der så mindre af om efteråret?": "bær og æbler~kartofler/svampe",
   "Hvad får humlebien af blomsten?": "nektar~brød/salt"
  }
 },
 "G2-696": {
  "sort|Er blomsten gul, eller har den en anden farve? Sæt ring om.": {
   "mælkebøtte #pflanze-loewenzahn": "gul",
   "hundekiks #da2n-ozd-hundekiks": "anden farve",
   "kornblomst #flowers/cornflower": "anden farve",
   "smørblomst #pflanze-hahnenfuss": "gul",
   "rødkløver #pflanze-rotklee": "anden farve"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad suger planten vand op med?": "roden~bladet/blomsten",
   "Hvad skal planten bruge for at vokse?": "lys og vand~mørke og kulde/sukker og salt",
   "Hvem finder mad i blomsten?": "humlebien~regnormen/uglen",
   "Hvad holder blomsten oppe?": "stænglen~frøene/vinden",
   "Hvad bliver den gule blomst til?": "en hvid kugle med frø~en ny rod/et grønt blad"
  },
  "ask|Hvilken plante er det? Læs, og sæt kryds.": {
   "Den har små hår, der svier, når man rører ved bladene.": "brændenælde~bellis/hundekiks/kornblomst/mælkebøtte/rødkløver/smørblomst",
   "Den er høj og har mange små, hvide blomster i skærme.": "hundekiks~bellis/brændenælde/kornblomst/mælkebøtte/rødkløver/smørblomst",
   "Blomsten er en rosa kugle. Hvert blad er delt i tre.": "rødkløver~bellis/brændenælde/hundekiks/kornblomst/mælkebøtte/smørblomst",
   "Den er lille og hvid med gul midte og gror i kort græs.": "bellis~brændenælde/hundekiks/kornblomst/mælkebøtte/rødkløver/smørblomst",
   "Den er gul og bliver til en hvid kugle af frø.": "mælkebøtte~bellis/brændenælde/hundekiks/kornblomst/rødkløver/smørblomst",
   "Den er blank og gul og har fem kronblade.": "smørblomst~bellis/brændenælde/hundekiks/kornblomst/mælkebøtte/rødkløver",
   "Den er blå og gror tit ved en kornmark.": "kornblomst~bellis/brændenælde/hundekiks/mælkebøtte/rødkløver/smørblomst"
  },
  "fill|Hvilken plante er jeg? Skriv.": {
   "Jeg er lille og gul. Mine fem kronblade skinner, som om de er lakeret.": "smørblomst",
   "Rør mig ikke! Mine blade har små hår, der svier.": "brændenælde",
   "Børn puster til mig, når jeg er hvid. Så flyver mine frø.": "mælkebøtte",
   "Jeg er lille og hvid med en gul midte. Jeg gror i plænen.": "bellis",
   "I maj står jeg høj og hvid langs vejen. Mine blade er fine som en bregnes.": "hundekiks",
   "Humlebien besøger min rosa kugle. Mine blade er delt i tre.": "rødkløver",
   "Jeg er blå, og jeg gror tit ved markens kant.": "kornblomst"
  }
 },
 "G2-743": {
  "sort|Tæl benene. Er det et insekt? Sæt ring om.": {
   "regnorm #daggmask": "nej",
   "græshoppe #da2n-ozd-graeshoppe": "ja",
   "edderkop #spindel-ovan": "nej",
   "bænkebider #da2n-oq1-cloporteA": "nej",
   "snegl #snigel": "nej",
   "flue #da2n-op-fluga": "ja",
   "mariehøne #nyckelpiga-ovan": "ja",
   "myre #insects and bugs/ant": "ja"
  },
  "ask|Tænk, og sæt kryds.": {
   "Dyret lever i jorden og har ingen ben. Hvem er det?": "en regnorm~en flue/en myre",
   "Hvad bruger du en lup til?": "at se små ting større~at fange dyr/at høre bedre",
   "Hvornår er der flest smådyr i nettet?": "på en varm sommerdag~i frostvejr/i kraftig regn og storm",
   "Hvor mange ben har en edderkop?": "8~4/6",
   "Hvorfor slipper vi dyrene fri igen?": "De finder deres mad ude.~De er for tunge at bære./De kan ikke lide farver.",
   "Et dyr har seks ben, men ingen vinger. Kan det være et insekt?": "Ja, vi ser på benene.~Nej, alle insekter kan flyve./Nej, det er en edderkop.",
   "Hvorfor er en edderkop ikke et insekt?": "Den har for mange ben.~Den har for få ben./Den kan spinde et net.",
   "Hvad er ens for en regnorm og en snegl?": "Ingen af dem har ben.~De har begge et hus på ryggen./De har begge vinger.",
   "Hvorfor tæller vi ben og ikke prikker?": "Alle insekter har seks ben.~Alle insekter har prikker./Prikker er for små at se.",
   "Hvad er ens for en myre og en flue?": "De har begge seks ben.~De bor begge i en tue./De springer begge langt."
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "To myrer har 12 ben i alt.": "rigtigt",
   "En snegl kommer frem uden ben.": "rigtigt",
   "En edderkop er et insekt med otte ben.": "forkert",
   "En bi har otte ben.": "forkert",
   "En regnorm har seks korte ben.": "forkert",
   "En mariehøne har lige så mange ben som en myre.": "rigtigt",
   "Tre bier har 18 ben i alt.": "rigtigt",
   "En edderkop har to ben mere end et insekt.": "rigtigt",
   "To edderkopper har 12 ben i alt.": "forkert",
   "To fluer har 16 ben i alt.": "forkert"
  },
  "match|Hvem er det? Forbind.": {
   "mariehøne #nyckelpiga-ovan": "er rød med prikker og spiser bladlus",
   "myre #insects and bugs/ant": "bor i en tue med mange andre",
   "græshoppe #da2n-ozd-graeshoppe": "springer langt med lange bagben",
   "snegl #snigel": "kryber langsomt og laver slim",
   "edderkop #spindel-ovan": "spinder et net og venter"
  }
 },
 "G2-066": {
  "ask|Hvad viser forsøget? Sæt kryds.": {
   "Hvad vælger bænkebiderne?": "den våde side~den tørre side",
   "Hvor kan du finde bænkebidere?": "under en våd sten|under gamle blade i skyggen|i en fugtig bunke blade~i en tør sandkasse i solen/midt på den tørre fodboldbane/på en varm mur i solen",
   "Hvor mange bænkebidere er med i forsøget?": "5~10",
   "Hvordan flytter du en bænkebider?": "med en pensel~med en saks"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Bænkebidere lever på land.": "rigtigt",
   "En bænkebider kan flyve.": "forkert",
   "En bænkebider bor i havet.": "forkert",
   "En bænkebider er glad for stærk sol.": "forkert",
   "Kassen skal stå helt stille.": "rigtigt",
   "Vi slipper bænkebiderne fri bagefter.": "rigtigt"
  },
  "fill|Skriv ordene.": {
   "Der er flest bænkebidere i den [?] side. En bænkebider må ikke blive [_]. @tør våde": "våde",
   "Der er flest bænkebidere i den [_] side. En bænkebider må ikke blive [?]. @tør våde": "tør",
   "Bænkebidere bor hos det, der er [?]. Vi finder dem tit under en [_]. @fugtigt sten": "fugtigt",
   "Bænkebidere bor hos det, der er [_]. Vi finder dem tit under en [?]. @fugtigt sten": "sten",
   "Bænkebidere går væk fra det [?] papir. De trives bedst i [_]. @skygge tørre": "tørre",
   "Bænkebidere går væk fra det [_] papir. De trives bedst i [?]. @skygge tørre": "skygge",
   "De fleste gik hen på det [?] papir. En bænkebider har brug for [_]. @fugt våde": "våde",
   "De fleste gik hen på det [_] papir. En bænkebider har brug for [?]. @fugt våde": "fugt",
   "I tørt vejr gemmer bænkebiderne sig under [?]. Her er der mere [_]. @blade fugtigt": "blade",
   "I tørt vejr gemmer bænkebiderne sig under [_]. Her er der mere [?]. @blade fugtigt": "fugtigt"
  },
  "ask|Tænk, og sæt kryds.": {
   "Hvorfor tæller vi først efter ti minutter?": "De skal have tid til at vælge.~Kassen skal blive varm./Papiret skal blive helt tykt og blødt.",
   "Hvorfor er papiret vådt i begge sider?": "Så er kun lyset forskelligt.~Så kan bænkebiderne svømme rundt./Så vejer kassen mindre.",
   "Hvorfor laver vi kun én ting om?": "Så ved vi, hvad der gjorde forskellen.~Så bliver bænkebiderne glade for os alle sammen./Så går det hurtigere.",
   "Hvad fortæller forsøget om bænkebidere?": "De vælger mørke.~De er bange for vand./De vælger stærkt lys."
  }
 },
 "G2-602": {
  "ask|Tænk, og sæt kryds.": {
   "Hvordan kan der komme flere arter på græsset?": "Vi klipper det sjældnere.~Vi klipper det hver dag./Vi tramper hårdt på det hver dag.",
   "Du finder ti mælkebøtter. Hvor mange arter er det?": "én art~fem arter/ti arter",
   "Hvorfor var der flest arter ved muren?": "Der får planterne lov at vokse.~Der er mere støj./Klassen talte to gange ved muren.",
   "Hvorfor er de to felter lige store?": "Så kan vi sammenligne.~Så er der lige mange arter./Så kan dyrene ikke slippe væk.",
   "I tæller det samme felt igen i september. Hvorfor kan tallet blive et andet?": "Arterne skifter med årstiden.~Feltet bliver mindre./Muren har flyttet sig."
  }
 },
 "G2-137": {
  "match|Hvad hedder det? Forbind.": {
   "#blamussla": "blåmusling",
   "#da2n-ozd-reje": "reje",
   "#strandkrabba": "strandkrabbe",
   "#da2n-ozd-vandmand": "vandmand",
   "#da2n-ozd-aalegraes": "ålegræs",
   "#da2n-om-strandsnegl": "strandsnegl",
   "#blastang": "blæretang",
   "#da2n-ozd-tangloppe": "tangloppe",
   "#da2n-ozd-hjertemusling": "hjertemusling"
  },
  "tf|Er det rigtigt? Sæt ring om.": {
   "Dyrene skal tilbage, hvor vi fandt dem.": "rigtigt",
   "Strandsneglen har pels.": "forkert",
   "Krabben har det godt i en lukket pose.": "forkert",
   "Rejer svømmer rundt i vandet.": "rigtigt",
   "En vandmand har skaller.": "forkert",
   "En blåmusling har to skaller.": "rigtigt",
   "En strandkrabbe har to klosakse.": "rigtigt",
   "Tang vokser i havet.": "rigtigt",
   "Tang er en fisk.": "forkert",
   "En musling har fire ben.": "forkert"
  },
  "fill|Hvad hedder det? Skriv.": {
   "#da2n-om-strandsnegl": "strandsnegl",
   "#da2n-ozd-tangloppe": "tangloppe",
   "#da2n-ozd-aalegraes": "ålegræs",
   "#da2n-ozd-hjertemusling": "hjertemusling",
   "#blamussla": "blåmusling",
   "#da2n-ozd-reje": "reje",
   "#strandkrabba": "strandkrabbe",
   "#blastang": "blæretang",
   "#da2n-ozd-vandmand": "vandmand"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Du har løftet en sten. Hvad gør du bagefter?": "Jeg lægger den tilbage.~Jeg kaster den i vandet./Jeg lader den ligge på hovedet.",
   "Hvorfor kan blæretang flyde?": "Den har luft i sine blærer.~Den er fuld af sand og sten./Den har små ben.",
   "Hvad er rav?": "gammel harpiks~en slags glas/et dyr med skal",
   "Hvor gemmer strandkrabben sig?": "under tang og sten~højt oppe i et træ/i en rede",
   "Hvad er flint?": "en hård sten~en blød plante/en slags tang"
  },
  "fill|Hvem er jeg? Skriv.": {
   "Jeg har lange følehorn og en hale, der kan slå.": "reje",
   "Jeg er brun, og mine små bobler er fulde af luft.": "blæretang",
   "Jeg har to runde skaller med striber og graver mig ned i sandet.": "hjertemusling",
   "Jeg er grøn og ligner lange bånd. Jeg vokser i sandet under vandet.": "ålegræs",
   "Jeg har hus på ryggen og kryber langsomt over stenene.": "strandsnegl",
   "Jeg har to blå skaller og sidder fast på pæle og sten.": "blåmusling",
   "Jeg har to klosakse og går sidelæns.": "strandkrabbe",
   "Jeg er en klar gople med fire ringe.": "vandmand",
   "Jeg er lille og bor i mængder under tangen på stranden.": "tangloppe"
  },
  "ask|Tænk, og sæt kryds.": {
   "Du finder en tom hjertemusling. Hvad er der sket?": "Dyret er dødt.~Dyret er gået en tur./Dyret har fået en ny skal.",
   "Du har en krabbe i en spand i solen. Hvad skal du passe på?": "Vandet må ikke blive for varmt.~Krabben må ikke blive våd./Krabben må ikke se havet.",
   "Ved Vadehavet er vandet nu langt ude. Hvad sker der om nogle timer?": "Det kommer tilbage.~Det bliver væk for altid./Det fryser til is.",
   "Tangen ligger på stranden, og solen skinner. Hvorfor er det godt for små dyr?": "Der er fugtigt under tangen.~Der er meget støj under tangen./Der er tørt under tangen.",
   "Du finder en gul klump på stranden. Hvad gør du?": "Jeg lader den ligge og henter en voksen.~Jeg putter den ned i min lomme./Jeg smager på den."
  }
 },
 "G2-116": {
  "tf|Er det rigtigt? Sæt ring om.": {
   "Diget bliver fjernet om sommeren.": "forkert",
   "Et dige er en bro over en å.": "forkert",
   "Diget har en lang, flad side ud mod havet.": "rigtigt",
   "Under en stormflod står vandet meget højt.": "rigtigt",
   "Et dige er hult indeni.": "forkert",
   "Et dige holder havet ude.": "rigtigt",
   "Marsken er et højt bjerg.": "forkert",
   "Græssets rødder holder på leret.": "rigtigt"
  },
  "ask|Hvorfor er det sådan? Sæt kryds.": {
   "Fårene spiser græsset på diget. Hvorfor er det godt?": "Græsset bliver kort og tæt.~Diget bliver højere for hvert år./Diget bliver varmere.",
   "Der kommer et hul i diget. Hvad er farligt ved det?": "Vandet kan løbe ind og gøre hullet større.~Diget bliver varmt./Fårene kan se gennem hullet.",
   "Hvorfor vælter havet ikke diget?": "Det er bredt og tungt.~Det er højt og tyndt./Det flyder oven på vandet.",
   "Hvad gør græsset på diget?": "Rødderne holder på jorden.~Det gør diget lettere at løfte./Det holder på regnen.",
   "Hvorfor lægger man ler uden på sandet?": "Vandet siver næsten ikke gennem ler.~Ler er lettere end vand./Ler er pænere end sand."
  }
 },
 "G2-118": {
  "tf|Er det sikkert? Sæt ring om.": {
   "Jeg svømmer ud efter min badering.": "nej",
   "Jeg går roligt på den våde badebro.": "ja",
   "Jeg råber om hjælp for sjov.": "nej",
   "Jeg går op, når jeg fryser.": "ja",
   "Jeg løber om kap på badebroen.": "nej",
   "Jeg springer på hovedet i ukendt vand.": "nej",
   "Jeg går langsomt ud og mærker bunden.": "ja",
   "Jeg svømmer langs med stranden.": "ja",
   "Jeg går kun i vandet sammen med en voksen.": "ja",
   "Jeg bader alene, mens de andre spiser.": "nej",
   "Jeg trykker min ven ned under vandet.": "nej",
   "Jeg har redningsvest på i båden.": "ja"
  },
  "pick|Hvad tager du med til stranden om sommeren? Sæt tre krydser.": {
   "lampe #around the house/lamp": "nej",
   "solhat #accessories/sun_hat": "JA",
   "tromme #music/drum": "nej",
   "solcreme #beach/sunscreen": "JA",
   "redningsvest #summer/life_jacket": "JA",
   "halstørklæde #accessories/scarf": "nej",
   "vanter #winter/mittens": "nej",
   "badedragt #beach/swimsuit": "JA"
  },
  "ask|Hvad gør du? Sæt kryds.": {
   "Dine venner løber om kap på den våde badebro. Hvad siger du?": "»Gå, den er glat.«~»Hurtigere!«/»Vent, jeg vil være med.«",
   "Hvorfor må man ikke råbe om hjælp for sjov?": "Så tror ingen på det, når det er alvor.~Man bliver hæs./Man må ikke tale højt på stranden.",
   "Din badering driver ud på havet. Hvad gør du?": "Jeg lader den sejle.~Jeg sender min lillebror ud./Jeg svømmer efter den.",
   "Vandet er uklart, og du kan ikke se bunden. Hvad gør du?": "Jeg spørger en voksen.~Jeg dykker ned og ser efter./Jeg hopper i fra broen.",
   "Du fryser og har blå læber. Hvad gør du?": "Jeg går op af vandet.~Jeg dykker for at få varmen./Jeg svømmer to ture mere.",
   "Der er ingen redningskrans. Hvad kan du kaste?": "en stor badebold~en sko/en sten"
  },
  "ask|Tænk, og sæt kryds.": {
   "Storebror siger: »Jeg kan svømme, så jeg kan godt bade alene.« Hvad siger du?": "»Nej, vi går aldrig alene i vandet.«~»Bare du er hjemme til aften.«/»Godt, så tager jeg en lur.«",
   "Din lillesøster leger i vandkanten. Hvorfor lægger den voksne telefonen væk?": "Man skal se på barnet hele tiden.~Solen gør skærmen mørk./Telefonen kan blive kold.",
   "Redningskransen hænger på en pæl. Må man lege med den?": "Nej, der kan blive brug for den.~Ja, hvis ingen ser det./Ja, hvis man lægger den tilbage.",
   "Der er et rødt flag på stranden. Hvad betyder det?": "Livredderne fraråder at bade.~Nu må alle bade./Vandet er varmt.",
   "Vinden blæser fra land og ud mod havet. Hvad gør du med luftmadrassen?": "Jeg lader den blive på land.~Jeg binder den til min fod./Jeg ligger på den tæt ved land.",
   "Strømmen trækker dig ud i havet. Hvad er bedst?": "at svømme langs med stranden og kalde på hjælp~at kæmpe lige ind mod strømmen/at lade være med at råbe"
  }
 },
 "G2-885": {
  "sort|Hvor skal det hen? Sæt kryds.": {
   "avis #da2n-on-avis": "papir",
   "tegnepapir #classroom/paper": "papir",
   "sodavandsflaske #da2n-op-pet1": "pant",
   "æbleskrog #da2n-on-epleskrott": "madaffald",
   "æggeskaller #da2n-on-eggeskall": "madaffald",
   "sodavandsdåse #da2n-op-burk1": "pant",
   "gammelt kladdehæfte #classroom/notebook": "papir"
  },
  "match|Hvad kan det blive til? Forbind.": {
   "en gammel sok": "hånddukke",
   "et tomt syltetøjsglas": "blyantsholder",
   "en mælkekarton": "potte til frø",
   "en gammel T-shirt": "stofpose",
   "en skoæske": "dukkehus"
  },
  "sort|Hvad gør vi? Sæt kryds.": {
   "tage et kort bad": "bruger mindre",
   "købe en brugt cykel": "bruger igen",
   "lægge plast for sig": "sorterer",
   "lukke for vandet, når vi børster tænder": "bruger mindre",
   "lægge papir i spanden til papir": "sorterer",
   "arve en jakke af storesøster": "bruger igen",
   "lægge glas for sig": "sorterer",
   "slukke lyset, når vi går": "bruger mindre",
   "lægge æbleskrog i madaffald": "sorterer",
   "finde et spil i genbrugsbutikken": "bruger igen",
   "lave en dukke af en gammel sok": "bruger igen",
   "kun købe det, vi har brug for": "bruger mindre"
  },
  "ask|Tænk, og sæt kryds.": {
   "Din jakke er blevet for lille. Hvad gør du?": "Jeg giver den til en anden.~Jeg gemmer den under sengen./Jeg smider den ud.",
   "Hvordan ved du, hvilken spand affaldet skal i?": "Jeg ser på mærket.~Jeg lugter til det./Jeg vejer det.",
   "Der er hul i dine bukser. Hvad er bedst for naturen?": "at lappe hullet~at klippe hullet større/at købe to par nye",
   "Hvad er bedst for naturen?": "at købe mindre nyt~at købe alt nyt hvert år/at smide alt i samme spand",
   "Hvad kan gamle aviser blive til?": "nyt papir~plastposer/syltetøjsglas"
  }
 },
 "G2-833": {
  "match|Hvad betyder tegnet? Forbind.": {
   "#da2n-ozd-ktsoe": "sø",
   "#da2n-ozd-ktrund": "rundkørsel",
   "#da2n-ozd-ktkirke": "kirke",
   "#da2n-ozd-ktcykel": "cykelsti",
   "#da2n-ozd-ktstation": "station",
   "#da2n-ozd-ktbro": "bro"
  },
  "ask|Følg ruten på kortet. Sæt kryds.": {
   "Du går ad Søvej fra Kirkegade til svømmehallen. Hvad går du over?": "en bro~en cykelsti/en rundkørsel",
   "Hvilken vej fører til svømmehallen?": "Søvej~Stationsvej/cykelstien",
   "Hvad ligger ved Søvej?": "svømmehallen~ingen huse/stationen"
  },
  "fill|Læs ruten fra stationen til svømmehallen. Skriv ordene.": {
   "Gå fra stationen mod [_] ad Stationsvej til rundkørslen. Gå så mod [_] ad Kirkegade. Drej ned ad [?], og gå over [_]. @Søvej broen syd øst": "Søvej",
   "Gå fra stationen mod [_] ad Stationsvej til rundkørslen. Gå så mod [_] ad Kirkegade. Drej ned ad [_], og gå over [?]. @Søvej broen syd øst": "broen",
   "Gå ad [?] til rundkørslen. Gå mod [_] ad Kirkegade. Gå så mod [_] over [_]. @Stationsvej broen syd vest": "Stationsvej",
   "Gå ad [_] til rundkørslen. Gå mod [_] ad Kirkegade. Gå så mod [_] over [?]. @Stationsvej broen syd vest": "broen",
   "Gå mod [_] til [?]. Gå mod [_] til Søvej. Gå over broen til [_]. @nord rundkørslen svømmehallen øst": "rundkørslen",
   "Gå mod [_] til [_]. Gå mod [_] til Søvej. Gå over broen til [?]. @nord rundkørslen svømmehallen øst": "svømmehallen",
   "Følg Stationsvej til [?]. Gå ad [_] mod nord. Drej mod [_], og gå over [_]. @Kirkegade broen rundkørslen vest": "rundkørslen",
   "Følg Stationsvej til [_]. Gå ad [?] mod nord. Drej mod [_], og gå over [_]. @Kirkegade broen rundkørslen vest": "Kirkegade",
   "Følg Stationsvej til [_]. Gå ad [_] mod nord. Drej mod [_], og gå over [?]. @Kirkegade broen rundkørslen vest": "broen",
   "Gå mod [_] ad Stationsvej. Ved rundkørslen går du mod [_]. På Søvej går du over [?]. Så er du ved [_]. @svømmehallen syd åen øst": "åen",
   "Gå mod [_] ad Stationsvej. Ved rundkørslen går du mod [_]. På Søvej går du over [_]. Så er du ved [?]. @svømmehallen syd åen øst": "svømmehallen"
  },
  "ask|Find vej på kortet. Sæt kryds.": {
   "Hvor kommer du hen, når du følger cykelstien fra Stationsvej?": "til Søvej~til kirken/til søen",
   "Hvor krydser vejen åen?": "på Søvej~på Kirkegade/på Stationsvej"
  },
  "ask|Tænk, og sæt kryds.": {
   "Hvorfor vender man kortet, så nord passer?": "Så ligger vejene samme vej som i byen.~Så er det lettere at folde./Så skinner solen på det.",
   "Broen er lukket. Hvem kan ikke komme til svømmehallen ad Søvej?": "dem, der kommer fra stationen~dem, der bor ved siden af/ingen",
   "Du går en vej og vender om. Først gik du mod øst. Hvad nu?": "mod vest~mod nord/mod syd",
   "Hvorfor er der tegn og farver på et kort?": "Så kan alle læse det hurtigt.~Så bliver kortet tungere./Så kan man se vejret.",
   "Et kort viser byen. Hvor ser vi byen fra?": "ovenfra~fra siden/nedefra"
  }
 },
 "G2-028": {
  "ask|Hvis flag er det? Sæt kryds.": {
   "Flaget er rødt med blåt kors og hvide kanter. Hvis flag er det? #da2n-oze-flNorge": "Norges~Danmarks/Finlands",
   "Flaget er hvidt med blåt kors. Hvis flag er det? #da2n-oze-flFinland": "Finlands~Islands/Sveriges",
   "Flaget er blåt med gult kors. Hvis flag er det? #da2n-oze-flSverige": "Sveriges~Islands/Norges",
   "Flaget er rødt med hvidt kors. Hvis flag er det? #da2n-oze-flDanmark": "Danmarks~Finlands/Sveriges",
   "Flaget er blåt med rødt kors og hvide kanter. Hvis flag er det? #da2n-oze-flIsland": "Islands~Danmarks/Norges"
  },
  "match|Hvilken hovedstad har landet? Forbind.": {
   "Danmark #da2n-oze-flDanmark": "København",
   "Finland #da2n-oze-flFinland": "Helsinki",
   "Sverige #da2n-oze-flSverige": "Stockholm",
   "Norge #da2n-oze-flNorge": "Oslo",
   "Island #da2n-oze-flIsland": "Reykjavik"
  },
  "ask|Brug kortet. Sæt kryds.": {
   "Hvilken hovedstad ligger nærmest København?": "Oslo~Helsinki/Reykjavik",
   "Hvilket land er en ø langt ude i havet?": "Island~Finland/Norge",
   "Hvilken hovedstad ligger længst mod syd?": "København~Helsinki/Oslo",
   "Hvilken hovedstad ligger længst mod øst?": "Helsinki~Oslo/Reykjavik",
   "Hvilken hovedstad ligger længst mod nord?": "Reykjavik~København/Stockholm",
   "Du flyver lige fra Oslo til Helsinki. Hvilket land flyver du over?": "Sverige~Danmark/Island"
  },
  "fill|Hvis flag er det? Skriv landet.": {
   "#da2n-oze-flFinland": "Finland",
   "#da2n-oze-flDanmark": "Danmark",
   "#da2n-oze-flNorge": "Norge",
   "#da2n-oze-flIsland": "Island",
   "#da2n-oze-flSverige": "Sverige"
  }
 },
 "G2-753": {
  "sort|Er det formet af naturen, eller har mennesker lavet det? Sæt ring om.": {
   "vindmølle #da2n-ozg-vindmoelle": "mennesker",
   "hav #da2n-sw-hav": "naturen",
   "sø #da2n-sw-sjo": "naturen",
   "havn #da2n-ozd-havn": "mennesker",
   "å #da2n-ozd-aa": "naturen",
   "klit #da2n-ozd-klit": "naturen",
   "vej #da2n-om-vei": "mennesker",
   "mark #da2n-om-aker": "mennesker",
   "hus #miscellaneous/house": "mennesker"
  },
  "sort|Hvem har lavet det? Sæt ring om.": {
   "mole": "mennesker",
   "klint": "naturen",
   "jernbane": "mennesker",
   "park": "mennesker",
   "ø": "naturen",
   "fjord": "naturen",
   "dige": "mennesker",
   "strand": "naturen",
   "sø": "naturen",
   "vej": "mennesker",
   "bro": "mennesker",
   "havn": "mennesker",
   "klit": "naturen"
  },
  "ask|Hvad fortæller teksten? Sæt kryds.": {
   "Hvad skete der med engen, da farfar flyttede?": "Der begyndte at vokse træer.~Der blev bygget et hus./Der kom flere køer.",
   "Hvad kom der med broen?": "biler og mennesker~en ny å/flere siv og fugle",
   "Hvad byggede mennesker først?": "molen~husene/klitterne",
   "Hvorfor er der får på heden i dag?": "De spiser de små træer.~De drikker havvand./De planter nye træer.",
   "Hvem gjorde åen lige?": "mennesker~frøerne/regnen",
   "Hvordan kan man få engen tilbage?": "ved at slå græsset igen~ved at plante flere birketræer/ved at vente i ti år",
   "Hvad på stedet er det samme som før?": "åen~bredden/vejen",
   "Hvad former stadig klitterne?": "vinden~bådene/mågerne",
   "Hvorfor er her ikke skov mere?": "Mennesker fældede træerne.~Stormen tog sandet./Træerne flyttede sig.",
   "Hvem fik glæde af de nye sving?": "dyrene på engen~bilerne på vejen/fiskene i havet"
  }
 },
 "G2-199": {
  "ask|Hvad viser kortet? Sæt kryds.": {
   "Hvad er der rundt om Fyn?": "vand~andre lande/bjerge",
   "Hvilken landsdel hænger sammen med Tyskland?": "Jylland~Fyn/Sjælland",
   "Hvad hedder Danmarks hovedstad?": "København~Fyn/Jylland",
   "Hvor ligger Fyn?": "mellem Jylland og Sjælland~nord for Jylland/øst for Sjælland",
   "Hvor ligger København på kortet?": "mod øst~midt i Jylland/mod vest"
  },
  "ask|Hvilken bro? Sæt kryds.": {
   "Hvilken bro bruger du fra Odense til København?": "Storebæltsbroen~Øresundsbroen",
   "Hvilken bro går til Sverige?": "Øresundsbroen~Storebæltsbroen",
   "Hvilken bro er længst mod øst?": "Øresundsbroen~Storebæltsbroen",
   "Hvilken bro går fra Fyn til Sjælland?": "Storebæltsbroen~Øresundsbroen",
   "Hvilken bro bruger toget til Malmø i Sverige?": "Øresundsbroen~Storebæltsbroen"
  }
 }
};
const PLACE = {"G2-018":{"organ":{"mavesæk":[222,172.16],"hjerte":[222,110.16],"tarme":[20,212.16],"nyrer":[20,161],"hjerne":[34,32.16],"lunger":[20,110.16],"Den tager imod maden og blander den.":[222,172.16],"De tager næringen ud af maden.":[20,212.16],"De bliver fyldt med luft, når du trækker vejret.":[20,110.16],"Det pumper blod rundt i hele kroppen.":[222,110.16],"De renser blodet og laver tis.":[20,161],"Den tænker og styrer hele kroppen.":[34,32.16]}},"G2-064":{"maelketaender":{"fortænder":[150,21.46],"store kindtænder":[282,121.3],"hjørnetænder":[260,35.46]},"voksen":{"små kindtænder":[290,86.41999999999999]}},"G2-065":{"tandsnit":{"kronen":[44,83.88],"roden":[300,211.88],"emaljen":[262,45.88],"nerven":[26,191.88],"tandbenet":[300,93.88],"tandkødet":[26,137.88]}},"G2-745":{"vandfilter":{"kaffefilter":[310,167.6],"grus":[310,89.6],"sand":[310,129.6]}},"G2-115":{"vindmoelle":{"vinger":[116,65.6],"tårn":[318,175.6],"møllehus":[330,81.6],"kabel":[150,229.6]}},"G2-696":{"engplante":{"rod":[112,191.6],"blad":[364,105.6],"stængel":[120,83.6],"blomst":[330,45.6]}},"G2-116":{"dige":{"marsken":[560,115.6],"havet":[84,67.6],"ler":[420,49.6],"græs":[238,39.6],"sand":[372,155.6],"Her bor mennesker bag diget.":[560,115.6],"Rødderne holder på jorden.":[238,39.6],"Det er inderst i diget.":[372,155.6],"Det presser på diget i en storm.":[84,67.6],"Dette lag holder vandet ude.":[420,49.6]}},"G2-753":{"landskab":{"å":[312,181.6],"klit":[222,45.6],"vindmøller":[570,45.6],"mark":[632,169.6],"hede":[356,75.6],"havn":[110,219.6],"vej":[590,243.6],"skov":[482,53.6],"by":[420,181.6]}}};
const SEQ = {
 "G2-698": {
  "agern #da2n-oq1-gland < mus #forest creatures/mouse": 1,
  "agern #da2n-oq1-gland < ugle #forest creatures/owl": 1,
  "mus #forest creatures/mouse < ugle #forest creatures/owl": 1,
  "bøgeblad #da2n-ozg-bogblad < larve #da2n-op-larv": 1,
  "bøgeblad #da2n-ozg-bogblad < musvit #da2n-ow-talgoxe": 1,
  "larve #da2n-op-larv < musvit #da2n-ow-talgoxe": 1,
  "græs #spring/grass < hare #hare": 1,
  "græs #spring/grass < ræv #forest creatures/fox": 1,
  "hare #hare < ræv #forest creatures/fox": 1,
  "korn #getreide-reif < markmus #da2n-on2-veldmuis": 1,
  "korn #getreide-reif < musvåge #da2n-on2-buizerd": 1,
  "markmus #da2n-on2-veldmuis < musvåge #da2n-on2-buizerd": 1,
  "egeblad #eichenblatt < larve #da2n-op-larv": 1,
  "egeblad #eichenblatt < blåmejse #da2n-op-blames": 1,
  "larve #da2n-op-larv < blåmejse #da2n-op-blames": 1
 },
 "G2-023": {
  "Bladet falder ned på jorden. < Smådyr og svampe spiser af det.": 1,
  "Bladet falder ned på jorden. < Det bliver til jord.": 1,
  "Bladet falder ned på jorden. < En ny plante får næring fra jorden.": 1,
  "Smådyr og svampe spiser af det. < Det bliver til jord.": 1,
  "Smådyr og svampe spiser af det. < En ny plante får næring fra jorden.": 1,
  "Det bliver til jord. < En ny plante får næring fra jorden.": 1
 },
 "G2-123": {
  "koen bliver malket #da2n-sm-melking < bilen henter mælken #da2n-sm-maitoauto": 1,
  "koen bliver malket #da2n-sm-melking < mejeriet varmer mælken op #da2n-sm-meieri": 1,
  "koen bliver malket #da2n-sm-melking < mælken er i karton #mjolkpaket-ensam": 1,
  "bilen henter mælken #da2n-sm-maitoauto < mejeriet varmer mælken op #da2n-sm-meieri": 1,
  "bilen henter mælken #da2n-sm-maitoauto < mælken er i karton #mjolkpaket-ensam": 1,
  "mejeriet varmer mælken op #da2n-sm-meieri < mælken er i karton #mjolkpaket-ensam": 1,
  "Mælken kommer til mejeriet. < Der kommer osteløbe i, og mælken bliver tyk.": 1,
  "Mælken kommer til mejeriet. < Den tynde valle løber fra.": 1,
  "Mælken kommer til mejeriet. < Ostemassen bliver presset i en form.": 1,
  "Mælken kommer til mejeriet. < Osten modner på en hylde.": 1,
  "Der kommer osteløbe i, og mælken bliver tyk. < Den tynde valle løber fra.": 1,
  "Der kommer osteløbe i, og mælken bliver tyk. < Ostemassen bliver presset i en form.": 1,
  "Der kommer osteløbe i, og mælken bliver tyk. < Osten modner på en hylde.": 1,
  "Den tynde valle løber fra. < Ostemassen bliver presset i en form.": 1,
  "Den tynde valle løber fra. < Osten modner på en hylde.": 1,
  "Ostemassen bliver presset i en form. < Osten modner på en hylde.": 1
 },
 "G2-134": {
  "skræl #da2n-om-gulrotskrell < skær #da2n-om-sskjaer": 1,
  "skræl #da2n-om-gulrotskrell < kog #da2n-om-skok": 1,
  "skræl #da2n-om-gulrotskrell < spis #da2n-om-sspis": 1,
  "skær #da2n-om-sskjaer < kog #da2n-om-skok": 1,
  "skær #da2n-om-sskjaer < spis #da2n-om-sspis": 1,
  "kog #da2n-om-skok < spis #da2n-om-sspis": 1,
  "Vask hænder og grøntsager. < Skræl grøntsagerne, og skær dem i stykker.": 1,
  "Vask hænder og grøntsager. < Kog gulerod, selleri og kartoffel i vandet.": 1,
  "Vask hænder og grøntsager. < Kom porren i, og lad det koge lidt.": 1,
  "Vask hænder og grøntsager. < Smag suppen til med salt.": 1,
  "Skræl grøntsagerne, og skær dem i stykker. < Kog gulerod, selleri og kartoffel i vandet.": 1,
  "Skræl grøntsagerne, og skær dem i stykker. < Kom porren i, og lad det koge lidt.": 1,
  "Skræl grøntsagerne, og skær dem i stykker. < Smag suppen til med salt.": 1,
  "Kog gulerod, selleri og kartoffel i vandet. < Kom porren i, og lad det koge lidt.": 1,
  "Kog gulerod, selleri og kartoffel i vandet. < Smag suppen til med salt.": 1,
  "Kom porren i, og lad det koge lidt. < Smag suppen til med salt.": 1
 },
 "G2-064": {
  "Tanden sidder fast. #da2n-oq4-dent1 < Tanden rokker. #da2n-oq4-dent2": 1,
  "Tanden sidder fast. #da2n-oq4-dent1 < Tanden er faldet ud. #da2n-oq4-dent3": 1,
  "Tanden sidder fast. #da2n-oq4-dent1 < Der kommer en ny tand. #da2n-oq4-dent4": 1,
  "Tanden rokker. #da2n-oq4-dent2 < Tanden er faldet ud. #da2n-oq4-dent3": 1,
  "Tanden rokker. #da2n-oq4-dent2 < Der kommer en ny tand. #da2n-oq4-dent4": 1,
  "Tanden er faldet ud. #da2n-oq4-dent3 < Der kommer en ny tand. #da2n-oq4-dent4": 1
 },
 "G2-065": {
  "#da2n-oq4-carie1 < #da2n-oq4-carie2": 1,
  "#da2n-oq4-carie1 < #da2n-oq4-carie3": 1,
  "#da2n-oq4-carie2 < #da2n-oq4-carie3": 1
 },
 "G1-635": {
  "#da2n-ow-mane1 < #da2n-ow-mane2": 1,
  "#da2n-ow-mane1 < #da2n-ow-mane3": 1,
  "#da2n-ow-mane1 < #da2n-ow-mane4": 1,
  "#da2n-ow-mane2 < #da2n-ow-mane3": 1,
  "#da2n-ow-mane2 < #da2n-ow-mane4": 1,
  "#da2n-ow-mane3 < #da2n-ow-mane4": 1
 },
 "G2-800": {
  "Gør hænderne våde. < Tag sæbe.": 1,
  "Gør hænderne våde. < Gnid længe, også mellem fingrene.": 1,
  "Gør hænderne våde. < Skyl sæben af.": 1,
  "Gør hænderne våde. < Tør hænderne.": 1,
  "Tag sæbe. < Gnid længe, også mellem fingrene.": 1,
  "Tag sæbe. < Skyl sæben af.": 1,
  "Tag sæbe. < Tør hænderne.": 1,
  "Gnid længe, også mellem fingrene. < Skyl sæben af.": 1,
  "Gnid længe, også mellem fingrene. < Tør hænderne.": 1,
  "Skyl sæben af. < Tør hænderne.": 1
 },
 "G2-745": {
  "Vend den øverste del af flasken på hovedet. < Læg et kaffefilter i flaskens hals.": 1,
  "Vend den øverste del af flasken på hovedet. < Hæld sand oven på kaffefilteret.": 1,
  "Vend den øverste del af flasken på hovedet. < Læg grus oven på sandet.": 1,
  "Vend den øverste del af flasken på hovedet. < Hæld det snavsede vand i.": 1,
  "Læg et kaffefilter i flaskens hals. < Hæld sand oven på kaffefilteret.": 1,
  "Læg et kaffefilter i flaskens hals. < Læg grus oven på sandet.": 1,
  "Læg et kaffefilter i flaskens hals. < Hæld det snavsede vand i.": 1,
  "Hæld sand oven på kaffefilteret. < Læg grus oven på sandet.": 1,
  "Hæld sand oven på kaffefilteret. < Hæld det snavsede vand i.": 1,
  "Læg grus oven på sandet. < Hæld det snavsede vand i.": 1
 },
 "G2-682": {
  "Tryk tørt papir fast i bunden af glasset. < Vend glasset på hovedet.": 1,
  "Tryk tørt papir fast i bunden af glasset. < Tryk glasset lige ned i vandet.": 1,
  "Tryk tørt papir fast i bunden af glasset. < Løft glasset lige op igen.": 1,
  "Tryk tørt papir fast i bunden af glasset. < Mærk på papiret.": 1,
  "Vend glasset på hovedet. < Tryk glasset lige ned i vandet.": 1,
  "Vend glasset på hovedet. < Løft glasset lige op igen.": 1,
  "Vend glasset på hovedet. < Mærk på papiret.": 1,
  "Tryk glasset lige ned i vandet. < Løft glasset lige op igen.": 1,
  "Tryk glasset lige ned i vandet. < Mærk på papiret.": 1,
  "Løft glasset lige op igen. < Mærk på papiret.": 1
 },
 "G2-071": {
  "Klip en lille spids og en stor hale af karton. < Sæt dem fast i hver sin ende af sugerøret.": 1,
  "Klip en lille spids og en stor hale af karton. < En voksen sætter sugerøret på viskelæderet.": 1,
  "Klip en lille spids og en stor hale af karton. < Sæt vindfløjen på pladen med N, S, Ø og V.": 1,
  "Klip en lille spids og en stor hale af karton. < Bær vindfløjen ud i vinden.": 1,
  "Sæt dem fast i hver sin ende af sugerøret. < En voksen sætter sugerøret på viskelæderet.": 1,
  "Sæt dem fast i hver sin ende af sugerøret. < Sæt vindfløjen på pladen med N, S, Ø og V.": 1,
  "Sæt dem fast i hver sin ende af sugerøret. < Bær vindfløjen ud i vinden.": 1,
  "En voksen sætter sugerøret på viskelæderet. < Sæt vindfløjen på pladen med N, S, Ø og V.": 1,
  "En voksen sætter sugerøret på viskelæderet. < Bær vindfløjen ud i vinden.": 1,
  "Sæt vindfløjen på pladen med N, S, Ø og V. < Bær vindfløjen ud i vinden.": 1
 },
 "G2-701": {
  "Tegn en plan. < Find karton, pinde og låg til planen.": 1,
  "Tegn en plan. < Stik pindene gennem hullerne i kartonen.": 1,
  "Tegn en plan. < Sæt låg på enderne af pindene.": 1,
  "Tegn en plan. < Prøv bilen på rampen.": 1,
  "Find karton, pinde og låg til planen. < Stik pindene gennem hullerne i kartonen.": 1,
  "Find karton, pinde og låg til planen. < Sæt låg på enderne af pindene.": 1,
  "Find karton, pinde og låg til planen. < Prøv bilen på rampen.": 1,
  "Stik pindene gennem hullerne i kartonen. < Sæt låg på enderne af pindene.": 1,
  "Stik pindene gennem hullerne i kartonen. < Prøv bilen på rampen.": 1,
  "Sæt låg på enderne af pindene. < Prøv bilen på rampen.": 1
 },
 "G2-115": {
  "Vinden skubber til vingerne. < Vingerne drejer rundt.": 1,
  "Vinden skubber til vingerne. < Generatoren i møllehuset laver strøm.": 1,
  "Vinden skubber til vingerne. < Strømmen løber gennem kablet.": 1,
  "Vinden skubber til vingerne. < Lampen lyser hjemme hos dig.": 1,
  "Vingerne drejer rundt. < Generatoren i møllehuset laver strøm.": 1,
  "Vingerne drejer rundt. < Strømmen løber gennem kablet.": 1,
  "Vingerne drejer rundt. < Lampen lyser hjemme hos dig.": 1,
  "Generatoren i møllehuset laver strøm. < Strømmen løber gennem kablet.": 1,
  "Generatoren i møllehuset laver strøm. < Lampen lyser hjemme hos dig.": 1,
  "Strømmen løber gennem kablet. < Lampen lyser hjemme hos dig.": 1
 },
 "G2-694": {
  "Vinden drejer vindmøllens vinger. < En generator i møllen laver strøm.": 1,
  "Vinden drejer vindmøllens vinger. < Strømmen løber gennem lange kabler til byen.": 1,
  "Vinden drejer vindmøllens vinger. < Den kommer frem til din stikkontakt.": 1,
  "Vinden drejer vindmøllens vinger. < Lampen lyser.": 1,
  "En generator i møllen laver strøm. < Strømmen løber gennem lange kabler til byen.": 1,
  "En generator i møllen laver strøm. < Den kommer frem til din stikkontakt.": 1,
  "En generator i møllen laver strøm. < Lampen lyser.": 1,
  "Strømmen løber gennem lange kabler til byen. < Den kommer frem til din stikkontakt.": 1,
  "Strømmen løber gennem lange kabler til byen. < Lampen lyser.": 1,
  "Den kommer frem til din stikkontakt. < Lampen lyser.": 1
 },
 "G2-903": {
  "Læg vat i en lille bakke. < Hæld vand på vattet.": 1,
  "Læg vat i en lille bakke. < Drys frø ud over det våde vat.": 1,
  "Læg vat i en lille bakke. < Stil bakken i vindueskarmen.": 1,
  "Læg vat i en lille bakke. < Klip karsen efter cirka en uge.": 1,
  "Hæld vand på vattet. < Drys frø ud over det våde vat.": 1,
  "Hæld vand på vattet. < Stil bakken i vindueskarmen.": 1,
  "Hæld vand på vattet. < Klip karsen efter cirka en uge.": 1,
  "Drys frø ud over det våde vat. < Stil bakken i vindueskarmen.": 1,
  "Drys frø ud over det våde vat. < Klip karsen efter cirka en uge.": 1,
  "Stil bakken i vindueskarmen. < Klip karsen efter cirka en uge.": 1
 },
 "G2-601": {
  "humlebien lander på blomsten #da2n-om-humle1 < støvet sidder fast i hårene #da2n-om-humle2": 1,
  "humlebien lander på blomsten #da2n-om-humle1 < humlebien flyver til næste blomst #da2n-om-humle3": 1,
  "humlebien lander på blomsten #da2n-om-humle1 < blomsten bliver til et æble #fruits/apple": 1,
  "støvet sidder fast i hårene #da2n-om-humle2 < humlebien flyver til næste blomst #da2n-om-humle3": 1,
  "støvet sidder fast i hårene #da2n-om-humle2 < blomsten bliver til et æble #fruits/apple": 1,
  "humlebien flyver til næste blomst #da2n-om-humle3 < blomsten bliver til et æble #fruits/apple": 1,
  "Humlebien flyver til æbletræet for at drikke nektar. < Blomsterstøv sætter sig i dens hår.": 1,
  "Humlebien flyver til æbletræet for at drikke nektar. < Humlebien flyver videre til en ny æbleblomst.": 1,
  "Humlebien flyver til æbletræet for at drikke nektar. < Her falder noget af støvet af.": 1,
  "Humlebien flyver til æbletræet for at drikke nektar. < Blomsten bliver til et æble.": 1,
  "Blomsterstøv sætter sig i dens hår. < Humlebien flyver videre til en ny æbleblomst.": 1,
  "Blomsterstøv sætter sig i dens hår. < Her falder noget af støvet af.": 1,
  "Blomsterstøv sætter sig i dens hår. < Blomsten bliver til et æble.": 1,
  "Humlebien flyver videre til en ny æbleblomst. < Her falder noget af støvet af.": 1,
  "Humlebien flyver videre til en ny æbleblomst. < Blomsten bliver til et æble.": 1,
  "Her falder noget af støvet af. < Blomsten bliver til et æble.": 1
 },
 "G2-116": {
  "Byg et dige tværs over bakken. < Tryk diget godt sammen.": 1,
  "Byg et dige tværs over bakken. < Hæld langsomt vand i den ene side.": 1,
  "Byg et dige tværs over bakken. < Vent i fem minutter.": 1,
  "Byg et dige tværs over bakken. < Mærk, om den anden side er tør.": 1,
  "Tryk diget godt sammen. < Hæld langsomt vand i den ene side.": 1,
  "Tryk diget godt sammen. < Vent i fem minutter.": 1,
  "Tryk diget godt sammen. < Mærk, om den anden side er tør.": 1,
  "Hæld langsomt vand i den ene side. < Vent i fem minutter.": 1,
  "Hæld langsomt vand i den ene side. < Mærk, om den anden side er tør.": 1,
  "Vent i fem minutter. < Mærk, om den anden side er tør.": 1
 },
 "G2-118": {
  "Du ser, at nogen er i nød i vandet. < Du råber højt på en voksen.": 1,
  "Du ser, at nogen er i nød i vandet. < Den voksne ringer 1-1-2.": 1,
  "Du ser, at nogen er i nød i vandet. < Redningsfolkene kommer til stranden.": 1,
  "Du råber højt på en voksen. < Den voksne ringer 1-1-2.": 1,
  "Du råber højt på en voksen. < Redningsfolkene kommer til stranden.": 1,
  "Den voksne ringer 1-1-2. < Redningsfolkene kommer til stranden.": 1,
  "Du hører et råb om hjælp. < Du løber hen til den nærmeste voksne.": 1,
  "Du hører et råb om hjælp. < Den voksne kaster en redningskrans.": 1,
  "Du hører et råb om hjælp. < Svømmeren bliver trukket ind.": 1,
  "Du løber hen til den nærmeste voksne. < Den voksne kaster en redningskrans.": 1,
  "Du løber hen til den nærmeste voksne. < Svømmeren bliver trukket ind.": 1,
  "Den voksne kaster en redningskrans. < Svømmeren bliver trukket ind.": 1,
  "Din ven falder i vandet fra broen. < Du råber om hjælp og kaster kransen.": 1,
  "Din ven falder i vandet fra broen. < Din ven holder fast i kransen.": 1,
  "Din ven falder i vandet fra broen. < En voksen hjælper din ven op.": 1,
  "Du råber om hjælp og kaster kransen. < Din ven holder fast i kransen.": 1,
  "Du råber om hjælp og kaster kransen. < En voksen hjælper din ven op.": 1,
  "Din ven holder fast i kransen. < En voksen hjælper din ven op.": 1,
  "En svømmer vinker og råber. < Du henter livredderen.": 1,
  "En svømmer vinker og råber. < Livredderen tager sit bræt og padler ud.": 1,
  "En svømmer vinker og råber. < De kommer sammen ind til land.": 1,
  "Du henter livredderen. < Livredderen tager sit bræt og padler ud.": 1,
  "Du henter livredderen. < De kommer sammen ind til land.": 1,
  "Livredderen tager sit bræt og padler ud. < De kommer sammen ind til land.": 1,
  "En lille dreng er væk fra tæppet. < I siger det til livredderen med det samme.": 1,
  "En lille dreng er væk fra tæppet. < Alle voksne leder langs vandet.": 1,
  "En lille dreng er væk fra tæppet. < Drengen bliver fundet ved isboden.": 1,
  "I siger det til livredderen med det samme. < Alle voksne leder langs vandet.": 1,
  "I siger det til livredderen med det samme. < Drengen bliver fundet ved isboden.": 1,
  "Alle voksne leder langs vandet. < Drengen bliver fundet ved isboden.": 1
 }
};
module.exports = { FACTS, PLACE, SEQ };
