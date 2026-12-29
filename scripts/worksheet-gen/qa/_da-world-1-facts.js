/**
 * _da-world-1-facts.js: every closed item of batch da-world-1 (kind | heading | row => right~wrong/wrong), read one by one by the author on 29 December 2026
 * against da/world-1/SOURCES.md; PLACE: where the thing lies in the drawing (looked at on the sheets); SEQ: what comes before what.
 * What hangs on the drawing of one copy (votes, degrees, birds, the map, the postcard) is worked out again in verify-da-world-1.js.
 */
'use strict';
const FACTS = {
 "G1-971": {
  "tf|Kan du prøve det selv, eller må du spørge nogen? Sæt ring om.": {
   "Flyder en kogle?": "prøve",
   "Hvad legede farmor med?": "spørge",
   "Er stenen tungere end fjeren?": "prøve",
   "Kan vinden blæse bladet væk?": "prøve",
   "Hvem ejer skoven?": "spørge",
   "Synker en pind?": "prøve",
   "Hvad hedder kogle på engelsk?": "spørge",
   "Hvornår blev skolen bygget?": "spørge",
   "Kan et agern rulle?": "prøve",
   "Hvem plantede træet?": "spørge"
  }
 },
 "G1-754": {
  "sort|Kommer det fra et løvtræ eller et nåletræ? Sæt ring om.": {
   "blad fra en ahorn #da1-oy1-feuilleErable": "løvtræ",
   "gren fra en rødgran #fichtenzweig": "nåletræ",
   "kogle fra en rødgran #grankotte": "nåletræ",
   "gren fra en skovfyr #tallkvist": "nåletræ",
   "blad fra en birk #bjorklov": "løvtræ",
   "blad fra en bøg #da1-ozg-bogblad": "løvtræ",
   "blad fra en eg #eichenblatt": "løvtræ"
  },
  "match|Hvad gør delen? Træk streger.": {
   "bladene": "fanger lyset fra solen",
   "stammen": "holder kronen oppe",
   "roden": "suger vand op af jorden|holder træet fast i jorden",
   "barken": "passer på træet som en jakke",
   "frøet": "kan blive til et nyt træ",
   "grenene": "bærer blade og kogler"
  },
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Bøgen taber sine blade om efteråret.": "rigtigt",
   "Rødderne sidder øverst på træet.": "forkert",
   "Rødgranen er også grøn om vinteren.": "rigtigt",
   "Bøgen har nåle.": "forkert",
   "Grenene vokser ud fra stammen.": "rigtigt",
   "Rødgranen taber alle sine nåle om efteråret.": "forkert",
   "Stammen vokser ud fra et blad.": "forkert",
   "Rødderne er nede i jorden.": "rigtigt"
  }
 },
 "G1-764": {
  "match|Hvad sidder på det samme træ? Træk streger.": {
   "rødgran #fichtenzweig": "en lang kogle",
   "ahorn #da1-oy1-feuilleErable": "frø med vinger",
   "eg #eichenblatt": "agern",
   "skovfyr #tallkvist": "en lille, rund kogle",
   "birk #bjorklov": "rakler",
   "#eichenblatt": "et blad med runde bugter i kanten",
   "#da1-oy1-feuilleErable": "et stort blad med spidser",
   "#da1-ozg-bogblad": "et ovalt blad med glat kant",
   "#bjorklov": "et lille blad med takket kant"
  },
  "match|Hvordan ser bladet ud? Træk streger.": {
   "#eichenblatt": "et blad med runde bugter i kanten",
   "#da1-oy1-feuilleErable": "et stort blad med spidser",
   "#da1-ozg-bogblad": "et ovalt blad med glat kant",
   "#bjorklov": "et lille blad med takket kant",
   "rødgran #fichtenzweig": "en lang kogle",
   "ahorn #da1-oy1-feuilleErable": "frø med vinger",
   "eg #eichenblatt": "agern",
   "skovfyr #tallkvist": "en lille, rund kogle",
   "birk #bjorklov": "rakler"
  },
  "match|Hvad hører til det samme træ? Træk streger.": {
   "birk #bjorklov": "rakler",
   "eg #eichenblatt": "agern",
   "ahorn #da1-oy1-feuilleErable": "frø med vinger",
   "rødgran #fichtenzweig": "en lang kogle",
   "skovfyr #tallkvist": "en lille, rund kogle"
  },
  "ask|Hvilket træ er jeg? Sæt kryds.": {
   "Mine frø snurrer rundt som en propel.": "ahorn~bøg/eg",
   "Mine blade er ovale og har glat kant.": "bøg~ahorn/skovfyr",
   "Min stamme er hvid.": "birk~eg/rødgran",
   "Mine nåle er korte og stikker lidt. Jeg er grøn hele året.": "rødgran~ahorn/birk",
   "Mine agern har en lille hat.": "eg~birk/bøg"
  },
  "fill|Hvilket træ er det? Skriv.": {
   "#da1-ozg-bogblad": "bøg",
   "#fichtenzweig": "rødgran",
   "#bjorklov": "birk",
   "#da1-oy1-feuilleErable": "ahorn",
   "#eichenblatt": "eg"
  },
  "ask|Hvilket træ er jeg? Læs, og sæt kryds.": {
   "Min stamme er hvid.": "birk~eg/rødgran",
   "Mine frø snurrer rundt som en propel.": "ahorn~bøg/eg",
   "Mine nåle er korte og stikker lidt. Jeg er grøn hele året.": "rødgran~ahorn/birk",
   "Mine blade er ovale og har glat kant.": "bøg~ahorn/skovfyr",
   "Mine agern har en lille hat.": "eg~birk/bøg"
  }
 },
 "G1-769": {
  "tf|Er det klogt? Sæt ring om.": {
   "Jeg tegner svampen. #da1-om-sopptegning": "ja",
   "Jeg smager på svampen. #da1-om-fluesopp": "nej",
   "Jeg tager svampen med hjem i smug. #kantarell": "nej",
   "Jeg sparker til svampen. #karljohan": "nej",
   "Jeg vasker hænder efter turen. #da1-sk-tvatta": "ja",
   "Jeg viser den voksne svampen. #da1-sp-svampvisa": "ja",
   "Jeg ser på svampen med lup. #lupp": "ja",
   "Jeg giver hunden svampen. #animals/dog": "nej"
  },
  "ask|Hvad gør du? Sæt kryds.": {
   "Du finder en rød svamp med hvide prikker. Hvad gør du?": "Jeg kigger på den og tegner den.~Jeg lægger den i min madkasse./Jeg smager en lille bid af den.",
   "Din lillebror putter en svamp i munden. Hvad gør du?": "Jeg henter en voksen med det samme.~Jeg giver ham vand og siger det ikke til nogen./Jeg venter og ser, om han får det dårligt.",
   "Nogen har spist en svamp. Hvad skal den voksne vide?": "hvordan svampen så ud~hvem der fandt svampen først/hvor vi spiste vores madpakker"
  },
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Rød fluesvamp er giftig.": "rigtigt",
   "Man kan smage, om en svamp er giftig.": "forkert",
   "Nogle svampe er giftige.": "rigtigt",
   "Man kan spise alle svampe.": "forkert",
   "Svampen har tråde nede i jorden.": "rigtigt",
   "En svamp er et dyr.": "forkert",
   "Hatten sidder øverst på svampen.": "rigtigt",
   "Hatten sidder nederst på svampen.": "forkert"
  }
 },
 "G1-952": {
  "sort|Hvad gør fuglen, når vinteren kommer? Sæt kryds.": {
   "gøg #da1-op-gok": "flyver væk",
   "stork #birds 2/stork": "flyver væk",
   "musvit #da1-ow-talgoxe": "bliver her",
   "skade #da1-om-skjaere": "bliver her",
   "svale #da1-op-svala": "flyver væk",
   "gråspurv #da1-om-graspurv": "bliver her",
   "blåmejse #da1-op-blames": "bliver her"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvilken fugl kan du se i haven i januar?": "en skade~en gøg/en svale",
   "Hvad spiser musvitten om vinteren?": "frø fra foderbrættet~myg, der flyver over vandet/små fisk fra søen",
   "Hvorfor flyver svalen væk om efteråret?": "Der er for få insekter om vinteren.~Den er bange for mørket./Dens unger bor i et andet land.",
   "Hvornår kommer svalen tilbage til Danmark?": "om foråret~juleaften/når det er koldest",
   "Hvad kalder vi en fugl, der bliver her hele året?": "en standfugl~en rovfugl/en trækfugl"
  },
  "fill|Hvilken fugl er det? Skriv navnet.": {
   "#da1-op-gok": "gøg",
   "#da1-om-skjaere": "skade",
   "#da1-op-svala": "svale",
   "#da1-ow-talgoxe": "musvit",
   "#birds 2/stork": "stork",
   "#da1-op-blames": "blåmejse"
  }
 },
 "G1-065": {
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Hovedet drejer på halsen.": "rigtigt",
   "Benet bøjer i knæet.": "rigtigt",
   "Armen bøjer i knæet.": "forkert",
   "Benet bøjer i albuen.": "forkert",
   "Hovedet drejer i anklen.": "forkert",
   "Foden bevæger sig i anklen.": "rigtigt",
   "Låret bøjer midt på.": "forkert",
   "Armen bøjer i albuen.": "rigtigt"
  },
  "match|Hvad gør knoglen? Træk streger.": {
   "rygsøjlen #da1-oy1-osColonne": "holder kroppen oprejst",
   "kraniet #da1-oy1-osCrane": "beskytter hjernen",
   "ribbenene #da1-oy1-osCotes": "beskytter hjerte og lunger",
   "lårbenet #da1-oy1-osFemur": "bærer dig, når du står"
  },
  "tf|Beskytter knoglen, eller bærer den? Sæt ring om.": {
   "kraniet #da1-oy1-osCrane": "beskytter",
   "lårbenet #da1-oy1-osFemur": "bærer",
   "skinnebenet #da1-oy1-osTibia": "bærer",
   "ribbenene #da1-oy1-osCotes": "beskytter"
  }
 },
 "G1-972": {
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Tungen kan smage.": "rigtigt",
   "Sukker smager surt.": "forkert",
   "Citron smager surt.": "rigtigt",
   "Man kan vænne sig til ny mad.": "rigtigt",
   "Banan smager salt.": "forkert",
   "Vi kan godt lide forskellig mad.": "rigtigt",
   "Alle børn kan lide det samme.": "forkert",
   "Tænderne kan smage.": "forkert"
  }
 },
 "G1-162": {
  "match|Hvad passer til årstiden? Træk streger.": {
   "efterår #da1-sy6-automne": "blæst og faldende blade|jeg river blade sammen|Bøgens blade bliver gule og falder.|oktober: omkring 9 grader|Vi samler kastanjer.",
   "sommer #da1-sy6-ete": "årets varmeste dage|jeg bader ved stranden|Bøgens blade er store og mørkegrønne.|juli: omkring 17 grader|Vi ser på sankthansbålet.",
   "vinter #da1-sy6-hiver": "frost og måske lidt sne|mørkt, når skolen begynder|Bøgen har ingen blade.|januar: omkring 2 grader|Vi klipper julehjerter.",
   "forår #da1-sy6-printemps": "nye, lysegrønne blade|jeg sår frø i haven|Bøgens første blade folder sig ud.|april: omkring 7 grader|Vi maler påskeæg."
  }
 },
 "G1-073": {
  "ask|Se på de to termometre. Sæt kryds.": {
   "Hvor er der koldest?": "i skolegården~i klassen",
   "Hvor er der varmest?": "i klassen~i skolegården"
  },
  "tf|Er det en god måde at måle på? Sæt ring om.": {
   "Jeg måler hver dag på samme tid.": "ja",
   "Jeg læser med det samme uden at vente.": "nej",
   "Jeg holder om kuglen med hånden.": "nej",
   "Jeg ryster termometret først.": "nej",
   "Jeg læser med øjet lige ud for søjlen.": "ja",
   "Jeg skriver tallet ned.": "ja",
   "Jeg måler oppe på radiatoren.": "nej",
   "Jeg venter, til søjlen står stille.": "ja"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "I solen viser termometret 24 °C. Hvad viser det i skyggen lige ved siden af?": "mindre end 24 °C~altid 0 °C/mere end 24 °C",
   "Hvordan kan jeg sammenligne to dage?": "Jeg måler på samme tid.~Jeg måler et nyt sted hver dag./Jeg måler, når jeg husker det.",
   "Søjlen stiger stadig. Hvad gør du?": "Jeg venter, før jeg læser.~Jeg læser med det samme./Jeg trykker på kuglen.",
   "Hvor måler man luftens temperatur?": "i skyggen~i hånden/på radiatoren",
   "Hvad skriver man efter tallet?": "°C~cm/kg"
  }
 },
 "G1-637": {
  "ask|Se på rækkerne. Sæt kryds.": {
   "Hvornår er dagen kortest?": "i december~i april/i august/i februar/i juni/i maj/i marts/i november/i oktober/i september",
   "Hvornår er dagen længst?": "i juni~i april/i august/i december/i februar/i maj/i marts/i november/i oktober/i september",
   "Hvor mange timer er der i et helt døgn?": "24 timer~12 timer/20 timer",
   "Hvad sker der med dagen fra januar til juni?": "Den bliver længere.~Den bliver kortere./Den er lige lang hele tiden.",
   "Hvor mange timers forskel er der på januar og marts?": "4 timer~10 timer/7 timer",
   "Hvad sker der med dagen fra august til november?": "Den bliver kortere.~Den bliver længere./Den er lige lang hele tiden.",
   "Hvornår er årets korteste dag?": "i december~i juni/i marts",
   "Hvad sker der med dagen fra februar til maj?": "Den bliver længere.~Den bliver kortere./Den er lige lang hele tiden.",
   "Hvor mange timers forskel er der på februar og marts?": "2 timer~5 timer/8 timer",
   "Hvad sker der med dagen fra juni til december?": "Den bliver kortere.~Den bliver længere./Den er lige lang hele tiden.",
   "Hvad sker der med dagen fra december til juni?": "Den bliver længere.~Den bliver kortere./Den er lige lang hele tiden.",
   "Hvor mange timers forskel er der på december og februar?": "2 timer~5 timer/8 timer",
   "Hvor mange timers forskel er der på august og september?": "2 timer~5 timer/8 timer",
   "Hvor mange timers forskel er der på juni og august?": "1 time~4 timer/7 timer"
  }
 },
 "G1-636": {
  "sort|Hvornår kan du bedst se det? Sæt kryds.": {
   "en regnbue #da1-ow-regnbage": "om dagen",
   "den blå himmel #da1-ow-blahimmel": "om dagen",
   "Karlsvognen #da1-ow-karlavagnen": "om natten",
   "solen #da1-ow-dagsol": "om dagen",
   "stjernerne #da1-ow-stjarnorna": "om natten",
   "et stjerneskud #da1-ow-stjarnfall": "om natten"
  },
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Stjernerne er der også om dagen.": "rigtigt",
   "Solen er meget større end jorden.": "rigtigt",
   "Månen er mindre end solen.": "rigtigt",
   "Et stjerneskud ses bedst midt på dagen.": "forkert",
   "Månen laver selv sit lys.": "forkert",
   "Månen er en stjerne.": "forkert",
   "Karlsvognen er en planet.": "forkert",
   "Stjernerne slukkes om morgenen.": "forkert",
   "Solen er en stjerne.": "rigtigt",
   "Man kan nogle gange se månen om dagen.": "rigtigt",
   "Karlsvognen består af syv klare stjerner.": "rigtigt",
   "Karlsvognen ses bedst midt på dagen.": "forkert"
  }
 },
 "G1-753": {
  "sort|Sover dyret, eller er det vågent om vinteren? Sæt kryds.": {
   "tudse #da1-op-groda": "sover",
   "flagermus #animals/bat": "sover",
   "hare #hare": "er vågent",
   "egern #ekorre": "er vågent",
   "ræv #animals/fox": "er vågent",
   "rådyr #radjur": "er vågent",
   "pindsvin #forest creatures/hedgehog": "sover"
  },
  "match|Hvad gør dyret om vinteren? Træk streger.": {
   "ræven #animals/fox": "jager mus hele vinteren",
   "pindsvinet #forest creatures/hedgehog": "ligger i hi under blade",
   "musvitten #da1-ow-talgoxe": "spiser frø på foderbrættet",
   "haren #hare": "hopper på marken i tyk vinterpels",
   "flagermusen #animals/bat": "hænger stille i dvale",
   "egernet #ekorre": "spiser nødder fra sit forråd"
  },
  "fill|Hvem er det? Skriv.": {
   "Jeg har gemt nødder: #ekorre": "egern",
   "Jeg har pigge og er i hi: #forest creatures/hedgehog": "pindsvin",
   "Jeg har lange ører og er vågen: #hare": "hare",
   "Jeg jager mus om vinteren: #animals/fox": "ræv",
   "Jeg spiser knopper i skoven: #radjur": "rådyr"
  },
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Egernet samler mad om efteråret.": "rigtigt",
   "Pindsvinet går i hi om vinteren.": "rigtigt",
   "Flagermusen fanger myg juleaften.": "forkert",
   "Rådyret får tyk vinterpels.": "rigtigt",
   "Rådyret går i dvale.": "forkert",
   "Ræven flyver til Afrika om vinteren.": "forkert",
   "Flagermusen går i dvale.": "rigtigt",
   "Haren gemmer nødder til vinteren.": "forkert",
   "Ræven er vågen hele vinteren.": "rigtigt",
   "Pindsvinet leger i sneen hele vinteren.": "forkert"
  }
 },
 "G1-957": {
  "pick|Hvad giver vi fuglene? Sæt to krydser.": {
   "nødder uden salt #notter": "JA",
   "fedtkugle #da1-ow-talgboll": "JA",
   "slik #At the Supermarket/candy": "nej",
   "saltede nødder #da1-om-saltnotter": "nej",
   "muggent brød #da1-ow-mogligt": "nej",
   "chips #da1-ow-chips": "nej",
   "æble #fruits/apple": "JA",
   "solsikkefrø #sonnenblumenkerne": "JA"
  },
  "ask|Hvilken fugl er jeg? Læs, og sæt kryds.": {
   "Jeg har gul mave med en sort stribe.": "musvit~gråspurv/skade",
   "Jeg er lille og har blå isse.": "blåmejse~gråspurv/skade",
   "Jeg er sort og hvid og har lang hale.": "skade~blåmejse/musvit",
   "Jeg er brun og grå og bor tæt på huse.": "gråspurv~blåmejse/skade"
  },
  "fill|Hvilken fugl er det? Skriv navnet.": {
   "#da1-om-graspurv": "gråspurv",
   "#da1-op-blames": "blåmejse",
   "#da1-om-skjaere": "skade",
   "#da1-ow-talgoxe": "musvit"
  },
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Et beskidt foderbræt kan gøre fuglene syge.": "rigtigt",
   "Salt er godt for fuglene.": "forkert",
   "Solsikkefrø er god fuglemad.": "rigtigt",
   "Musvitten er her hele vinteren.": "rigtigt",
   "Skaden flyver til Afrika om vinteren.": "forkert",
   "Fuglene har brug for mad, når det er koldt.": "rigtigt",
   "Blåmejsen sover hele vinteren.": "forkert",
   "Muggent brød er god fuglemad.": "forkert"
  }
 },
 "G1-772": {
  "match|Hvem har lavet sporet? Træk streger.": {
   "#da1-ozj-jalki-koira": "hund",
   "#da1-ozj-jalki-varis": "krage",
   "#da1-ozs-sorkanjaljet": "rådyr",
   "#da1-ozj-jalki-hare": "hare"
  },
  "ask|Læs om sporet. Hvem har gået her? Sæt kryds.": {
   "Hvert mærke har en stor trædepude og fire tæer.": "hund~krage/rådyr",
   "Tre tæer peger fremad, og én peger bagud.": "krage~hare/hund",
   "To lange mærker er foran, og to små er bagved.": "hare~krage/rådyr",
   "Hvert mærke har to halvdele fra en klov.": "rådyr~hare/hund"
  },
  "fill|Hvem har lavet sporet? Skriv dyrets navn.": {
   "#da1-ozj-jalki-hare": "hare",
   "#da1-ozs-sorkanjaljet": "rådyr",
   "#da1-ozj-jalki-varis": "krage",
   "#da1-ozj-jalki-koira": "hund"
  }
 },
 "G1-042": {
  "pick|Der er 3 grader, og det regner. Hvad tager Alma på? Sæt fire krydser.": {
   "gummistøvler #da1-ow-stovlar": "JA",
   "kasket #da1-ow-keps": "nej",
   "hue og vanter #da1-ow-mossvant": "JA",
   "uldsokker #da1-om-villasukat": "JA",
   "shorts #da1-ow-shorts": "nej",
   "regntøj #da1-ow-regnstall": "JA",
   "en varm trøje #da1-ow-stickad": "JA",
   "badedragt #clothing/swimsuit": "nej",
   "sandaler #da1-ow-sandaler": "nej"
  },
  "pick|Der er 3 grader, og det regner. Hvad tager Noah på? Sæt fire krydser.": {
   "hue og vanter #da1-ow-mossvant": "JA",
   "uldsokker #da1-om-villasukat": "JA",
   "regntøj #da1-ow-regnstall": "JA",
   "badedragt #clothing/swimsuit": "nej",
   "sandaler #da1-ow-sandaler": "nej",
   "en varm trøje #da1-ow-stickad": "JA",
   "kasket #da1-ow-keps": "nej",
   "gummistøvler #da1-ow-stovlar": "JA",
   "shorts #da1-ow-shorts": "nej"
  },
  "pick|Der er 3 grader, og det regner. Hvad tager Amina på? Sæt fire krydser.": {
   "kasket #da1-ow-keps": "nej",
   "gummistøvler #da1-ow-stovlar": "JA",
   "en varm trøje #da1-ow-stickad": "JA",
   "uldsokker #da1-om-villasukat": "JA",
   "shorts #da1-ow-shorts": "nej",
   "hue og vanter #da1-ow-mossvant": "JA",
   "regntøj #da1-ow-regnstall": "JA",
   "sandaler #da1-ow-sandaler": "nej",
   "badedragt #clothing/swimsuit": "nej"
  },
  "pick|Der er 3 grader, og det regner. Hvad tager Emil på? Sæt fire krydser.": {
   "sandaler #da1-ow-sandaler": "nej",
   "badedragt #clothing/swimsuit": "nej",
   "en varm trøje #da1-ow-stickad": "JA",
   "uldsokker #da1-om-villasukat": "JA",
   "hue og vanter #da1-ow-mossvant": "JA",
   "regntøj #da1-ow-regnstall": "JA",
   "shorts #da1-ow-shorts": "nej",
   "kasket #da1-ow-keps": "nej",
   "gummistøvler #da1-ow-stovlar": "JA"
  },
  "pick|Der er 3 grader, og det regner. Hvad tager Sofia på? Sæt fire krydser.": {
   "en varm trøje #da1-ow-stickad": "JA",
   "regntøj #da1-ow-regnstall": "JA",
   "sandaler #da1-ow-sandaler": "nej",
   "hue og vanter #da1-ow-mossvant": "JA",
   "badedragt #clothing/swimsuit": "nej",
   "uldsokker #da1-om-villasukat": "JA",
   "gummistøvler #da1-ow-stovlar": "JA",
   "kasket #da1-ow-keps": "nej",
   "shorts #da1-ow-shorts": "nej"
  },
  "tf|Passer det til en våd og kold vinterdag? Sæt ring om.": {
   "en varm trøje #da1-ow-stickad": "ja",
   "shorts #da1-ow-shorts": "nej",
   "hue og vanter #da1-ow-mossvant": "ja",
   "badedragt #clothing/swimsuit": "nej",
   "kasket #da1-ow-keps": "nej",
   "regntøj #da1-ow-regnstall": "ja",
   "sandaler #da1-ow-sandaler": "nej",
   "uldsokker #da1-om-villasukat": "ja",
   "gummistøvler #da1-ow-stovlar": "ja"
  },
  "sort|Hvilket lag er det? Sæt kryds.": {
   "hættetrøje #clothing/hoodie": "i midten",
   "vinterjakke #clothing/coat": "yderst",
   "uldundertøj #da1-om-kerrasto": "inderst",
   "flyverdragt #da1-ozg-flyverdragt": "yderst",
   "striktrøje #da1-ow-stickad": "i midten",
   "regntøj #da1-ow-regnstall": "yderst",
   "undertrøje #da1-ow-linne": "inderst"
  },
  "ask|Hvad gør du? Sæt kryds.": {
   "Det blæser og regner. Hvad skal være yderst?": "regntøjet~uldsokkerne/undertrøjen",
   "Vanterne er blevet våde. Hvad gør du?": "Jeg tager tørre vanter på.~Jeg gemmer dem våde i skabet./Jeg leger videre med våde vanter.",
   "Støvlerne klemmer tæerne. Hvad gør du?": "Jeg siger det til en voksen.~Jeg siger det ikke til nogen./Jeg tager et par sokker mere på.",
   "Du sveder, fordi du løber. Hvad gør du?": "Jeg tager et lag af.~Jeg lukker jakken helt til./Jeg tager et lag mere på."
  }
 },
 "G1-629": {
  "tf|Kan du se, hvad der er i kassen? Sæt ring om.": {
   "Klappen er åben. #da1-sw-lada1": "ja",
   "Lampen lyser ind i kassen. #lampa": "ja",
   "Kassen står i et mørkt skab. #da1-ow-dorr": "nej",
   "Der er en tændt lygte i kassen. #da1-ow-ficklampa": "ja",
   "Klappen er lukket. #da1-sw-lada0": "nej",
   "Hullerne er lukket med tape. #da1-op-lada": "nej"
  },
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Om dagen kommer lyset fra solen.": "rigtigt",
   "En lommelygte hjælper mig med at se.": "rigtigt",
   "Et spejl laver selv lys.": "forkert",
   "Uden lys kan jeg se, når jeg venter længe.": "forkert",
   "Uden lys kan jeg stadig se farver.": "forkert",
   "Der kommer lys ud af øjnene som fra en lampe.": "forkert",
   "En kat skal også bruge lidt lys for at se.": "rigtigt",
   "Jeg skal bruge lys for at se.": "rigtigt"
  }
 },
 "G1-630": {
  "tf|Går lyset lige igennem? Sæt ring om.": {
   "et tomt glas #glas": "ja",
   "en trædør #da1-ow-dorr": "nej",
   "en ren rude #around the house/window": "ja",
   "beskyttelsesbriller #da1-ox2-skyddsglas": "ja",
   "en tyk bog #classroom/book": "nej",
   "en sten #da1-ow-sten": "nej",
   "et bræt #da1-ox2-planka": "nej"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Værelset skal være mørkt om natten. Hvad er bedst til vinduet?": "et tykt gardin~klar plast/tyndt glas",
   "Hvorfor laver man ruder af glas?": "Lyset kan komme ind.~Så bliver vinduet tungt./Så bliver værelset mørkt.",
   "Lygtens lys skinner lidt gennem papiret. Hvordan er papiret?": "tyndt~sort/tykt",
   "Lyset kan ikke gå igennem tingen. Hvad kommer der bag den?": "en skygge~en regnbue/et ekko"
  }
 },
 "G2-689": {
  "tf|Er skyggen på det rigtige sted? Sæt ring om.": {
   "Se på stenens skygge. #da1-sm-sk_stein_v": "ja",
   "Se på barnets skygge. #da1-sm-sk_barn_h": "ja",
   "Se på træets skygge. #da1-sm-skf_tre_h": "nej",
   "Se på barnets skygge. #da1-sm-sk_barn_v": "ja",
   "Se på stenens skygge. #da1-sm-skf_stein_v": "nej",
   "Se på træets skygge. #da1-sm-skf_tre_v": "nej",
   "Se på træets skygge. #da1-sm-sk_tre_v": "ja",
   "Se på barnets skygge. #da1-sm-skf_barn_v": "nej",
   "Se på stenens skygge. #da1-sm-skf_stein_h": "nej",
   "Se på træets skygge. #da1-sm-sk_tre_h": "ja",
   "Se på barnets skygge. #da1-sm-skf_barn_h": "nej",
   "Se på stenens skygge. #da1-sm-sk_stein_h": "ja"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Der er helt mørkt. Hvor er skyggen?": "Der er ingen skygge.~i loftet under lampen/på væggen ved døren",
   "Du har solen bag dig. Hvor er din skygge?": "foran mig~bag mig/over mit hoved",
   "Hvornår er din skygge lang?": "når solen står lavt~når solen er bag en sky/når solen er gået ned",
   "Bamsen kommer tættere på lampen. Hvad sker der med skyggen på væggen?": "Den bliver større.~Den forsvinder./Den ændrer sig ikke."
  },
  "fill|Skriv det ord, der mangler.": {
   "Lyset bliver stoppet af #da1-ow-sten": "stenen",
   "Bag stenen er der en #da1-sm-sk_stein_v": "skygge",
   "Lyset kommer fra #sol": "solen"
  }
 },
 "G1-626": {
  "ask|Hvad sker der? Sæt kryds.": {
   "Du slår på trommen. Hvad sker der med risene?": "De hopper.~De bliver til mel./De ligger helt stille.",
   "Du tager fat i en triangel, der klinger. Hvad sker der?": "Lyden holder op.~Lyden bliver højere./Lyden ændrer sig ikke.",
   "Du nynner. Hvor kan du mærke, at det dirrer?": "på halsen~i knæene/i tæerne",
   "Linealen svinger ikke mere. Hvad sker der med lyden?": "Den er væk.~Den bliver højere./Den bliver til musik.",
   "Hvornår laver elastikken lyd?": "når den dirrer~når den er knækket/når den ligger stille"
  }
 },
 "G1-628": {
  "pick|Hvornår hører man bedst? Sæt ét kryds.": {
   "Snoren er slap. #da1-sx2-burkslak": "nej",
   "Snoren rører en stol. #da1-sx2-burkstol": "nej",
   "Snoren er stram. #da1-sx2-burkspant": "JA"
  },
  "ask|Læs, og sæt kryds.": {
   "En ven går rundt om hjørnet. Hvad sker der med snoren?": "Den rører ved muren.~Den bliver til lyd./Den bliver usynlig.",
   "Snoren rører ved døren. Hvad sker der?": "Man hører dårligt.~Man hører bedre./Snoren bliver varm.",
   "Begge taler på samme tid. Hvad sker der?": "Ingen lytter.~Begge hører bedre./Snoren knækker.",
   "En ven holder om snoren på midten. Hvad sker der?": "Lyden bliver stoppet.~Lyden bliver højere./Lyden bliver til lys."
  },
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "En bægertelefon virker uden strøm.": "rigtigt",
   "En bægertelefon virker kun, når man råber.": "forkert",
   "Bunden af bægeret dirrer.": "rigtigt",
   "Snoren fører lyden fra det ene bæger til det andet.": "rigtigt",
   "En bægertelefon virker bedst uden snor.": "forkert",
   "Man kan godt høre nogen, der taler stille.": "rigtigt",
   "En slap snor er bedst.": "forkert",
   "En bægertelefon skal have et batteri.": "forkert"
  },
  "fill|Mål snoren med et målebånd.": {
   "Snoren er så mange meter lang:": "elevens eget svar"
  }
 },
 "G1-898": {
  "sort|Er tingen blød eller hård? Sæt ring om.": {
   "en vante #da1-ox2-ullvante": "blød",
   "en hammer #around the house/hammer": "hård",
   "en pude #da1-ow-kudde": "blød",
   "en ske #around the house/spoon": "hård",
   "en sten #da1-ow-sten": "hård",
   "uld #da1-om-ull": "blød",
   "et bræt #da1-ox2-planka": "hård",
   "vat #da1-om-bomull": "blød",
   "en nøgle #da1-om-nokkel": "hård",
   "en bamse #toys/teddy_bear": "blød"
  },
  "sort|Er tingen glat eller ru? Sæt ring om.": {
   "en tallerken #around the house/plate": "glat",
   "et spejl #around the house/mirror": "glat",
   "en kogle #camping/pinecone": "ru",
   "en dørmåtte #da1-om-doermatte": "ru",
   "bark #da1-oy1-ecorce": "ru",
   "sandpapir #da1-om-sandpapir": "ru",
   "en lineal #classroom/ruler": "glat",
   "et glas #glas": "glat"
  },
  "ask|Hvad passer ikke? Sæt kryds.": {
   "Tre ting er hårde. Hvad passer ikke?": "halstørklædet~hammeren/nøglen/stenen",
   "Tre ting er glatte. Hvad passer ikke?": "barken~glasset/ruden/spejlet",
   "Tre ting er ru. Hvad passer ikke?": "spejlet~barken/koglen/sandpapiret",
   "Tre ting er bløde. Hvad passer ikke?": "sømmet~bamsen/puden/ulden"
  }
 },
 "G1-012": {
  "pick|Hvad er der pant på? Sæt tre krydser.": {
   "stor flaske med vand #da1-ow-petstor": "JA",
   "dåse med majs #da1-ow-konserv": "nej",
   "dåse med sodavand #da1-ow-laskburk": "JA",
   "lille flaske med vand #da1-ow-petliten": "JA",
   "mælk i karton #da1-ow-mjolk": "nej",
   "glas med syltetøj #da1-ow-glasburk": "nej",
   "tube med creme #da1-ow-tub": "nej"
  },
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Flasken skal være tom.": "rigtigt",
   "En gammel dåse kan blive til en ny.": "rigtigt",
   "Automaten læser stregkoden.": "rigtigt",
   "Man må gerne mase dåsen flad først.": "forkert",
   "Syltetøjsglasset hører til i automaten.": "forkert",
   "Dåsen giver mere end den store flaske.": "forkert",
   "Der er pant på mælkekartonen.": "forkert",
   "Man får penge tilbage i butikken.": "rigtigt"
  }
 },
 "G1-013": {
  "match|Hvilken del hører til? Træk streger.": {
   "rygsæk #da1-ow-ryggsack": "klikspænde",
   "jakke #da1-ow-jackzip": "lynlås",
   "sko #da1-ow-kardsko": "burrelukning",
   "flaske #da1-ow-skruvflaska": "skruelåg",
   "dør #da1-ow-dorr": "hængsel",
   "cykel #toys/bicycle": "lås"
  },
  "ask|Hvordan gør du? Sæt kryds.": {
   "Hvordan åbner du lynlåsen?": "Jeg trækker skyderen ned.~Jeg drejer den rundt./Jeg drejer håndtaget rundt.",
   "Hvad hører du, når du åbner en burrelukning?": "en flænsende lyd~musik/vand, der løber",
   "Hvilken del lader døren dreje?": "hængslet~dørmåtten/ruden",
   "Hvad åbner du en cykellås med?": "en nøgle~en dåseåbner/en snor",
   "Hvordan åbner du flasken?": "Jeg drejer på låget.~Jeg klemmer på et spænde./Jeg trækker en skyder ned."
  },
  "ask|Hvad sker der? Sæt kryds.": {
   "Burrelukningen er fuld af fnug. Hvad sker der?": "Skoen går let op.~Skoen bliver for lille./Skoen sidder bedre fast.",
   "Lynlåsen er i stykker. Hvad sker der?": "Jakken står åben.~Jakken bliver låst./Jakken bliver varmere.",
   "Låget på flasken er løst. Hvad kan der ske?": "Vandet løber ud.~Flasken bliver låst./Vandet fryser til is.",
   "Du glemmer at låse cyklen. Hvad kan der ske?": "Nogen kan tage den.~Den kan ikke køre mere./Dækkene bliver flade.",
   "Rygsækken er ikke lukket. Hvad kan der ske?": "Noget kan falde ud.~Den bliver låst./Den bliver meget tungere."
  },
  "fill|Hvad hedder delen? Skriv.": {
   "Rygsækken klikker med et #da1-ow-spanne": "klikspænde",
   "Jakken lukkes med en #da1-ow-kuggar": "lynlås",
   "Døren drejer på et #da1-ow-gangjarn": "hængsel",
   "Skoen lukkes med en #da1-ow-krokar": "burrelukning",
   "Cyklen er låst med en #around the house/lock": "lås"
  },
  "ask|Hvordan virker den? Sæt kryds.": {
   "Hvad hører du, når du åbner en burrelukning?": "en flænsende lyd~musik/vand, der løber",
   "Hvordan åbner du lynlåsen?": "Jeg trækker skyderen ned.~Jeg drejer den rundt./Jeg drejer håndtaget rundt.",
   "Hvordan åbner du flasken?": "Jeg drejer på låget.~Jeg klemmer på et spænde./Jeg trækker en skyder ned.",
   "Hvilken del lader døren dreje?": "hængslet~dørmåtten/ruden",
   "Hvad åbner du en cykellås med?": "en nøgle~en dåseåbner/en snor"
  }
 },
 "G1-642": {
  "pick|Hvad flyder? Sæt to krydser.": {
   "propper #da1-ow-korkar": "JA",
   "en sten #da1-ow-sten": "nej",
   "træpinde #da1-ow-pinnar": "JA",
   "en møtrik #da1-om-mutter": "nej",
   "søm #da1-ox2-spikar": "nej",
   "et bræt #da1-ox2-planka": "JA",
   "en nøgle #da1-om-nokkel": "nej",
   "tom mælkekarton #da1-op-mjolk": "JA"
  },
  "fill|Læg små sten på, én ad gangen.": {
   "Så mange sten kunne flåden bære:": "elevens eget svar"
  },
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "En tom og lukket karton flyder.": "rigtigt",
   "Flåden stiger, når jeg lægger sten på.": "forkert",
   "Et jernsøm flyder.": "forkert",
   "En sten flyder lige så godt som en prop.": "forkert",
   "Snoren holder pindene sammen.": "rigtigt",
   "En prop flyder.": "rigtigt",
   "En bred flåde vælter ikke så let.": "rigtigt",
   "En nøgle flyder.": "forkert"
  }
 },
 "G1-975": {
  "match|Hvad hjælper? Træk streger.": {
   "Skolevejen er mørk. #stjarnor": "en refleks",
   "Vanten bliver væk. #da1-om-votteborte": "en navnelap",
   "Tasken er tung. #da1-om-tungsekk": "hjul og håndtag",
   "Mælken vælter. #da1-sy6-laitrenverse": "et låg, der slutter tæt"
  }
 },
 "G1-765": {
  "match|Hvad hedder forårstegnet? Træk streger.": {
   "#humla-ovan": "humlebi",
   "#schneegloeckchen": "vintergæk",
   "#da1-om-erantis": "erantis",
   "#da1-ow-sadesarla": "vipstjert",
   "#da-gaekkebrev": "gækkebrev",
   "#vitsippa": "anemone",
   "#da1-ow-knoppkvist": "knopper",
   "#krokus": "krokus"
  },
  "match|Hvad passer til forårstegnet? Træk streger.": {
   "knopper #da1-ow-knoppkvist": "folder sig ud til blade",
   "anemone #vitsippa": "en hvid blomst i skoven",
   "gækkebrev #da-gaekkebrev": "har prikker i stedet for et navn",
   "krokus #krokus": "en blomst, der ligner et bæger",
   "erantis #da1-om-erantis": "en lille, gul blomst i haven",
   "vipstjert #da1-ow-sadesarla": "vipper med sin lange hale",
   "vintergæk #schneegloeckchen": "en hvid blomst, der hænger",
   "humlebi #humla-ovan": "brummer fra blomst til blomst"
  },
  "tf|Er det et tegn på forår? Sæt ring om.": {
   "Den første humlebi brummer. #humla-ovan": "ja",
   "Vi går i luciaoptog. #luciatag": "nej",
   "Bladene ligger i en stor bunke. #lovhog": "nej",
   "Kastanjerne falder ned. #kastanie": "nej",
   "Knopperne folder sig ud. #da1-ow-knoppkvist": "ja",
   "Vintergækken titter frem. #schneegloeckchen": "ja",
   "Krokus springer ud i græsset. #krokus": "ja",
   "Erantis lyser gult i haven. #da1-om-erantis": "ja",
   "Vipstjerten kommer tilbage. #da1-ow-sadesarla": "ja",
   "Anemonen blomstrer i skoven. #vitsippa": "ja"
  },
  "fill|Hvad hedder blomsten? Skriv.": {
   "#da1-om-erantis": "erantis",
   "#krokus": "krokus",
   "#schneegloeckchen": "vintergæk",
   "#vitsippa": "anemone"
  }
 },
 "G1-955": {
  "match|Hvad bruger vi redskabet til? Træk streger.": {
   "spade #da1-oy1-beche": "graver et dybt hul",
   "potte #da1-oy1-terre": "er plantens lille hjem",
   "vandkande #da1-oy1-arrosoir": "giver planterne vand",
   "rive #da1-oy1-rateau": "gør jorden jævn"
  },
  "fill|Hvad hedder redskabet? Skriv.": {
   "#da1-oy1-rateau": "rive",
   "#da1-oy1-terre": "potte",
   "#da1-oy1-arrosoir": "vandkande",
   "#da1-oy1-beche": "spade"
  }
 },
 "G1-068": {
  "pick|Se på sneglen. Hvilken tegning ligner? Sæt kryds.": {
   "tegning 1 #da1-oy1-escargotB": "nej",
   "tegning 2 #da1-oy1-escargotC": "nej",
   "tegning 3 #da1-oy1-escargotA": "JA",
   "tegning 1 #da1-oy1-escargotA": "JA",
   "tegning 3 #da1-oy1-escargotB": "nej",
   "tegning 1 #da1-oy1-escargotC": "nej",
   "tegning 2 #da1-oy1-escargotB": "nej",
   "tegning 2 #da1-oy1-escargotA": "JA",
   "tegning 3 #da1-oy1-escargotC": "nej"
  },
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Øjnene sidder på de lange følehorn.": "rigtigt",
   "Huset er snoet.": "rigtigt",
   "Den er blød som en orm.": "forkert",
   "Den har et hus på ryggen.": "forkert",
   "Den laver et blankt spor.": "rigtigt",
   "Huset er blødt.": "forkert",
   "Den har fire ben.": "forkert",
   "Kroppen har skjold som en rustning.": "rigtigt",
   "Den har vinger.": "forkert",
   "Den har to lange følehorn.": "rigtigt",
   "Den kryber på en flad fod.": "rigtigt",
   "Den har mange ben.": "rigtigt",
   "Den har seks ben.": "forkert",
   "Den har store ører.": "forkert",
   "Den er grå.": "rigtigt"
  },
  "pick|Se på bænkebideren. Hvilken tegning ligner? Sæt kryds.": {
   "tegning 1 #da1-oy1-cloporteC": "nej",
   "tegning 2 #da1-oy1-cloporteA": "JA",
   "tegning 3 #da1-oy1-cloporteB": "nej",
   "tegning 1 #da1-oy1-cloporteB": "nej",
   "tegning 3 #da1-oy1-cloporteC": "nej",
   "tegning 2 #da1-oy1-cloporteC": "nej",
   "tegning 3 #da1-oy1-cloporteA": "JA",
   "tegning 1 #da1-oy1-cloporteA": "JA",
   "tegning 2 #da1-oy1-cloporteB": "nej"
  },
  "pick|Hvilken tegning ligner sneglen bedst? Sæt kryds.": {
   "tegning 1 #da1-oy1-escargotA": "JA",
   "tegning 2 #da1-oy1-escargotC": "nej",
   "tegning 3 #da1-oy1-escargotB": "nej",
   "tegning 1 #da1-oy1-escargotB": "nej",
   "tegning 2 #da1-oy1-escargotA": "JA",
   "tegning 3 #da1-oy1-escargotC": "nej",
   "tegning 1 #da1-oy1-escargotC": "nej",
   "tegning 3 #da1-oy1-escargotA": "JA",
   "tegning 2 #da1-oy1-escargotB": "nej"
  },
  "pick|Hvilken tegning ligner bænkebideren bedst? Sæt kryds.": {
   "tegning 1 #da1-oy1-cloporteB": "nej",
   "tegning 2 #da1-oy1-cloporteC": "nej",
   "tegning 3 #da1-oy1-cloporteA": "JA",
   "tegning 1 #da1-oy1-cloporteC": "nej",
   "tegning 2 #da1-oy1-cloporteB": "nej",
   "tegning 1 #da1-oy1-cloporteA": "JA",
   "tegning 3 #da1-oy1-cloporteB": "nej",
   "tegning 2 #da1-oy1-cloporteA": "JA",
   "tegning 3 #da1-oy1-cloporteC": "nej"
  }
 },
 "G1-640": {
  "match|Hvilken unge hører til dyret? Træk streger.": {
   "and #farm animals/duck": "ælling",
   "får #farm animals/sheep": "lam",
   "høne #farm animals/hen": "kylling",
   "rådyr #raadyr-hun": "rålam",
   "ko #farm animals/cow": "kalv",
   "måge #birds 2/seagull": "mågeunge"
  },
  "tf|Er det ens eller forskelligt? Sæt ring om.": {
   "Hønen og kyllingen har begge vinger.": "ens",
   "Fåret er tungt. Det lille lam er let.": "forskelligt",
   "Koen og kalven har begge klove.": "ens",
   "Mågen er hvid og grå. Ungen er plettet.": "forskelligt",
   "Hønen har fjer. Kyllingen har dun.": "forskelligt",
   "Rådyret og rålammet har begge lange ben.": "ens",
   "Koen har et yver. Den lille kalv har ikke.": "forskelligt",
   "Fåret og lammet har begge fire ben.": "ens",
   "Rådyret har ingen pletter. Rålammet har pletter.": "forskelligt",
   "Mågen og dens unge har begge et næb.": "ens"
  },
  "fill|Hvad hedder ungen? Skriv.": {
   "Koens unge hedder en #farm animals/calf": "kalv",
   "Hønens unge hedder en #farm animals/chick": "kylling",
   "Rådyrets unge hedder et #forest creatures/deer": "rålam",
   "Hestens unge hedder et #da1-ow-fol": "føl",
   "Fårets unge hedder et #farm animals/lamb": "lam",
   "Andens unge er en #farm animals/duckling": "ælling"
  }
 },
 "G1-014": {
  "match|Hvilken unge hører til dyret? Træk streger.": {
   "høne #farm animals/hen": "kylling",
   "hoppe #da1-ow-sto": "føl",
   "so #da1-ow-sugga": "pattegris",
   "ko #farm animals/cow": "kalv",
   "får #farm animals/sheep": "lam"
  },
  "ask|Hør gåden. Hvem er jeg? Sæt kryds.": {
   "Jeg lægger æg. Hvem er jeg?": "hønen~hanen/koen",
   "Jeg er lammets far. Hvem er jeg?": "vædderen~hanen/ornen",
   "Jeg er kalvens far. Hvem er jeg?": "tyren~hingsten/vædderen",
   "Jeg giver mælk og siger muh. Hvem er jeg?": "koen~soen/tyren",
   "Jeg galer højt om morgenen. Hvem er jeg?": "hanen~hønen/ornen"
  },
  "fill|Hvad hedder ungen? Skriv.": {
   "Hoppe og hingst har en unge: #da1-ow-fol": "føl",
   "So og orne har en unge: #da1-ow-kulting": "pattegris",
   "Får og vædder har en unge: #farm animals/lamb": "lam",
   "Høne og hane har en unge: #farm animals/chick": "kylling",
   "Ko og tyr har en unge: #farm animals/calf": "kalv"
  },
  "ask|Hvem er jeg? Sæt kryds.": {
   "Jeg giver mælk og siger muh. Hvem er jeg?": "koen~soen/tyren",
   "Jeg galer højt om morgenen. Hvem er jeg?": "hanen~hønen/ornen",
   "Jeg vrinsker og løber i galop. Hvem er jeg?": "hoppen~fåret/soen",
   "Jeg lægger æg. Hvem er jeg?": "hønen~hanen/koen",
   "Jeg grynter og roder i jorden. Hvem er jeg?": "soen~fåret/koen"
  },
  "fill|Hvad hedder faren? Skriv.": {
   "So og pattegris. Far er en #da1-ow-kulting": "orne",
   "Høne og kylling. Far er en #farm animals/chick": "hane",
   "Ko og kalv. Far er en #farm animals/calf": "tyr",
   "Får og lam. Far er en #farm animals/lamb": "vædder",
   "Hoppe og føl. Far er en #da1-ow-fol": "hingst"
  },
  "fill|Skriv det navn, der mangler.": {
   "Får og lam. Far er en #farm animals/lamb": "vædder",
   "Ko og tyr har en unge: #farm animals/calf": "kalv",
   "Hoppe og føl. Far er en #da1-ow-fol": "hingst",
   "Hane og kylling. Mor er en #farm animals/chick": "høne",
   "Får og vædder har en unge: #farm animals/lamb": "lam",
   "Høne og kylling. Far er en #farm animals/chick": "hane",
   "Tyr og kalv. Mor er en #farm animals/calf": "ko",
   "Ko og kalv. Far er en #farm animals/calf": "tyr",
   "Vædder og lam. Mor er et #farm animals/lamb": "får",
   "So og pattegris. Far er en #da1-ow-kulting": "orne",
   "Høne og hane har en unge: #farm animals/chick": "kylling",
   "Orne og pattegris. Mor er en #da1-ow-kulting": "so",
   "Hingst og føl. Mor er en #da1-ow-fol": "hoppe",
   "Hoppe og hingst har en unge: #da1-ow-fol": "føl",
   "So og orne har en unge: #da1-ow-kulting": "pattegris"
  }
 },
 "G1-751": {
  "match|Hvad får vi fra dyret? Træk streger.": {
   "får #farm animals/sheep": "uld",
   "bi #honungsbi": "honning",
   "høne #farm animals/hen": "æg",
   "ko #farm animals/cow": "mælk"
  },
  "pick|Hvad kommer fra et dyr? Sæt to krydser.": {
   "ost #At the Supermarket/cheese": "JA",
   "kartoffel #vegetables/potato": "nej",
   "honning #breakfast/honey": "JA",
   "rug #roggen": "nej",
   "gulerod #vegetables/carrot": "nej",
   "mælk #da1-op-mjolk": "JA",
   "æble #fruits/apple": "nej",
   "uld #da1-om-ull": "JA",
   "æg #breakfast/boiled_egg": "JA",
   "jordbær #fruits/strawberry": "nej"
  },
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Man kan strikke vanter af uld.": "rigtigt",
   "Kyllingen kommer ud af et æg.": "rigtigt",
   "En uldtrøje bliver lavet af honning.": "forkert",
   "Smør bliver lavet af æg.": "forkert",
   "Vi får uld fra hønen.": "forkert",
   "Bier laver ost.": "forkert",
   "Fåret har uld.": "rigtigt",
   "Hønen lægger æg.": "rigtigt",
   "Ost bliver lavet af mælk.": "rigtigt",
   "Hanen lægger æg.": "forkert",
   "Fåret lægger æg.": "forkert",
   "Koen giver mælk.": "rigtigt",
   "Bier laver honning.": "rigtigt",
   "Fårets uld vokser ud igen.": "rigtigt",
   "Hønen giver mælk.": "forkert",
   "Æg vokser på marken.": "forkert",
   "Honning bliver lavet af mælk.": "forkert",
   "Yoghurt bliver lavet af æg.": "forkert",
   "Smør bliver lavet af fløde.": "rigtigt",
   "Der kan komme en kylling ud af et æg.": "rigtigt",
   "Ost bliver lavet af korn.": "forkert"
  },
  "match|Hvad bliver det til? Træk streger.": {
   "uld #da1-om-ull": "vante",
   "mælk #da1-op-mjolk": "ost",
   "æg #breakfast/boiled_egg": "røræg"
  },
  "fill|Hvilket dyr er det? Skriv navnet.": {
   "Den lægger æg:": "høne",
   "Vi klipper ulden af det:": "får",
   "Den laver honning:": "bi",
   "Den siger muh og giver mælk:": "ko"
  }
 },
 "G1-761": {
  "pick|Hvad skal katten bruge? Sæt to krydser.": {
   "vand #da1-ow-vattenskal": "JA",
   "kasket #da1-ow-keps": "nej",
   "høj musik #lautsprecher-nah": "nej",
   "kradsebræt #da1-ow-klosbrada": "JA",
   "et blødt sted #da1-ow-kudde": "JA",
   "kattemad #da1-ow-torrfoder": "JA",
   "slik #At the Supermarket/candy": "nej",
   "chokolade #At the Supermarket/chocolate_bar": "nej",
   "kattebakke #da1-om-kissanhiekka": "JA",
   "kattebakke #da1-ow-kattlada": "JA"
  },
  "pick|Hvad skal kaninen bruge? Sæt to krydser.": {
   "slik #At the Supermarket/candy": "nej",
   "vand #da1-ow-vattenskal": "JA",
   "hø #da1-oy1-foin": "JA",
   "chokolade #At the Supermarket/chocolate_bar": "nej",
   "et rent bur #da1-ow-bur": "JA",
   "høj musik #lautsprecher-nah": "nej",
   "kasket #da1-ow-keps": "nej",
   "lidt grønt #vegetables/cucumber": "JA"
  },
  "pick|Hvad skal hunden bruge? Sæt to krydser.": {
   "vand #da1-ow-vattenskal": "JA",
   "et sted at sove #niche": "JA",
   "høj musik #lautsprecher-nah": "nej",
   "chokolade #At the Supermarket/chocolate_bar": "nej",
   "hundemad #futtersack": "JA",
   "en snor #da1-om-band": "JA",
   "slik #At the Supermarket/candy": "nej",
   "kasket #da1-ow-keps": "nej"
  },
  "pick|Hvad skal marsvinet bruge? Sæt to krydser.": {
   "kasket #da1-ow-keps": "nej",
   "slik #At the Supermarket/candy": "nej",
   "lidt grønt #vegetables/cucumber": "JA",
   "hø #da1-oy1-foin": "JA",
   "vand #da1-ow-vattenskal": "JA",
   "et rent bur #da1-ow-bur": "JA",
   "chokolade #At the Supermarket/chocolate_bar": "nej",
   "høj musik #lautsprecher-nah": "nej"
  },
  "pick|Hvad skal katten bruge? Sæt tre krydser.": {
   "kattemad #da1-ow-torrfoder": "JA",
   "slik #At the Supermarket/candy": "nej",
   "kradsebræt #da1-ow-klosbrada": "JA",
   "kasket #da1-ow-keps": "nej",
   "chokolade #At the Supermarket/chocolate_bar": "nej",
   "kattebakke #da1-om-kissanhiekka": "JA",
   "vand #da1-ow-vattenskal": "JA",
   "et blødt sted #da1-ow-kudde": "JA",
   "høj musik #lautsprecher-nah": "nej",
   "kattebakke #da1-ow-kattlada": "JA"
  },
  "tf|Er det god pasning? Sæt ring om.": {
   "Jeg giver rent vand hver dag.": "ja",
   "Jeg vækker dyret, når det sover.": "nej",
   "Jeg siger det til en voksen, hvis dyret er sygt.": "ja",
   "Katten får lov til at sove i fred.": "ja",
   "Kaninen er alene en hel uge.": "nej",
   "Jeg er rolig, når jeg er tæt på dyret.": "ja",
   "Jeg giver ikke mad i weekenden.": "nej",
   "Jeg giver dyret chokolade.": "nej",
   "Hunden kommer ud hver dag.": "ja",
   "Marsvinets bur står i stærk sol.": "nej",
   "Katten må selv komme, når den vil.": "ja",
   "Nogen trækker katten i halen.": "nej",
   "Kaninen bor sammen med en anden kanin.": "ja",
   "Hunden venter i en varm bil.": "nej",
   "Nogen vækker katten med larm.": "nej",
   "Marsvinet bor sammen med et andet marsvin.": "ja"
  },
  "pick|Hvad skal kaninen bruge? Sæt tre krydser.": {
   "kasket #da1-ow-keps": "nej",
   "et rent bur #da1-ow-bur": "JA",
   "chokolade #At the Supermarket/chocolate_bar": "nej",
   "vand #da1-ow-vattenskal": "JA",
   "lidt grønt #vegetables/cucumber": "JA",
   "høj musik #lautsprecher-nah": "nej",
   "slik #At the Supermarket/candy": "nej",
   "hø #da1-oy1-foin": "JA"
  },
  "pick|Hvad skal hunden bruge? Sæt tre krydser.": {
   "et sted at sove #niche": "JA",
   "slik #At the Supermarket/candy": "nej",
   "vand #da1-ow-vattenskal": "JA",
   "hundemad #futtersack": "JA",
   "kasket #da1-ow-keps": "nej",
   "chokolade #At the Supermarket/chocolate_bar": "nej",
   "en snor #da1-om-band": "JA",
   "høj musik #lautsprecher-nah": "nej"
  },
  "pick|Hvad skal marsvinet bruge? Sæt tre krydser.": {
   "kasket #da1-ow-keps": "nej",
   "vand #da1-ow-vattenskal": "JA",
   "chokolade #At the Supermarket/chocolate_bar": "nej",
   "høj musik #lautsprecher-nah": "nej",
   "hø #da1-oy1-foin": "JA",
   "lidt grønt #vegetables/cucumber": "JA",
   "et rent bur #da1-ow-bur": "JA",
   "slik #At the Supermarket/candy": "nej"
  },
  "sort|Hvor tit gør man det? Sæt kryds.": {
   "Jeg renser kattebakken.": "hver dag",
   "Vi køber en ny pose mad.": "sjældnere",
   "Vi skifter vandet.": "hver dag",
   "Vi vasker hele kattebakken.": "sjældnere",
   "Vi ser efter, at dyret har det godt.": "hver dag",
   "Vi vasker hele buret.": "sjældnere",
   "Jeg går tur med hunden og en voksen.": "hver dag",
   "Vi vasker hundens tæppe.": "sjældnere",
   "Jeg giver marsvinet hø.": "hver dag",
   "Vi vasker kattens pude.": "sjældnere"
  }
 },
 "G1-768": {
  "sort|Hvordan har dyret det? Sæt kryds.": {
   "Hunden er løs i kroppen og har åben mund. #hund-freut-sich": "har det godt",
   "Hunden knurrer og viser tænder. #hund-knurrt": "vil have ro",
   "Hunden dukker sig og har halen nede. #hund-hat-angst": "vil have ro",
   "Katten spinder og ligger roligt. #katze-schnurrt": "har det godt",
   "Katten hvæser og rejser pelsen. #katze-faucht": "vil have ro",
   "Katten trykker sig ned mod gulvet. #katze-hat-angst": "vil have ro"
  },
  "ask|Hvad gør du? Sæt kryds.": {
   "Katten sover. Hvad gør du?": "Jeg lader den sove.~Jeg løfter den op til mig./Jeg vækker den, så vi kan lege.",
   "En fremmed hund knurrer. Hvad gør du?": "Jeg går roligt væk.~Jeg klapper den på hovedet./Jeg råber og løber hurtigt.",
   "Du vil gerne klappe naboens hund. Hvad gør du først?": "Jeg spørger naboen om lov.~Jeg giver hunden et kram om halsen./Jeg løber hen til hunden.",
   "En fremmed hund kommer uden sin ejer. Hvad gør du?": "Jeg står helt stille.~Jeg løber væk./Jeg råber højt ad den.",
   "Hunden spiser. Hvad gør du?": "Jeg lader den spise i fred.~Jeg klapper den imens./Jeg tager skålen fra den."
  },
  "ask|Hvorfor? Sæt kryds.": {
   "Hvorfor løber du ikke fra en fremmed hund?": "Så løber den måske efter mig.~Hunden bliver træt./Hunden kan ikke se mig, når jeg løber.",
   "Hvorfor skal en hund have ro, når den spiser?": "Den vil passe på sin mad.~Den kan ikke lide maden./Den vil spise af din hånd.",
   "Hvorfor løfter du ikke en kat, der sover?": "Den kan blive forskrækket.~Den er tungere, når den sover./Så sover den længere.",
   "Hvorfor knurrer en hund?": "Den vil være i fred.~Den vil gerne have et kram./Den vil gerne lege med mig.",
   "Hvorfor spørger du ejeren, før du klapper hunden?": "Ejeren kender sin hund.~Hunden forstår spørgsmålet./Så får hunden mad."
  },
  "match|Hvad siger dyret med kroppen? Træk streger.": {
   "#hund-knurrt": "»Gå væk! Jeg vil være i fred.«",
   "#hund-hat-angst": "»Jeg er bange. Kom ikke tættere på.«",
   "#katze-schnurrt": "»Her ligger jeg rigtig godt.«",
   "#hund-freut-sich": "»Kom, vi leger!«"
  }
 },
 "G1-067": {
  "sort|Hvad gør kroppen? Sæt kryds.": {
   "Barnet ligger i sengen. #da1-sk-sover": "sover",
   "Barnet læser. #da1-sk-lasa": "lærer",
   "Barnet løber. #da1-sw-springa": "rører sig",
   "Barnet cykler. #da1-sk-cyklar": "rører sig",
   "Barnet regner. #da1-sk-rakna": "lærer",
   "Barnet er på lejrtur om natten. #slaapzak": "sover",
   "Barnet hopper. #da1-sw-hoppa": "rører sig"
  },
  "fill|Tæl de timer, hvor du sover. Skriv tallene.": {
   "skoledag:": "elevens eget tal",
   "søndag:": "elevens eget tal"
  },
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Et døgn har 24 timer.": "rigtigt",
   "Kroppen vokser også, når du sover.": "rigtigt",
   "Hjertet holder pause, når du sover.": "forkert",
   "Voksne skal sove mere end børn.": "forkert",
   "Det er nok at røre sig én gang om ugen.": "forkert",
   "I frikvarteret kan kroppen røre sig.": "rigtigt",
   "Det er godt at røre sig hver dag.": "rigtigt",
   "Et døgn har 12 timer.": "forkert"
  }
 },
 "G1-954": {
  "sort|Er det groft, pålæg eller grønt? Sæt kryds.": {
   "gulerod #vegetables/carrot": "grønt",
   "æg #breakfast/boiled_egg": "pålæg",
   "grovbolle #da1-om-grovrundstykke": "groft",
   "ost #At the Supermarket/cheese": "pålæg",
   "knækbrød #da1-om-knekkebrod": "groft",
   "makrel #da1-om-makrell": "pålæg",
   "tomat #vegetables/tomato": "grønt",
   "hummus #da1-om-hummus": "pålæg",
   "rugbrød #da1-ozg-rugbrodet": "groft",
   "broccoli #vegetables/broccoli": "grønt",
   "agurk #vegetables/cucumber": "grønt",
   "leverpostej #da1-om-leverpostei": "pålæg"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Gulerod og leverpostej. Hvad mangler der?": "rugbrød~mere leverpostej/tomat",
   "Rugbrød og æg. Hvad mangler der?": "agurk~mere rugbrød/ost",
   "Grovbolle og broccoli. Hvad mangler der?": "hummus~gulerod/knækbrød",
   "Hvad er bedst at drikke, når du er tørstig?": "vand~saftevand/sodavand",
   "Hvorfor spiser du din madpakke?": "Så har jeg kræfter til at lære og lege.~Så kan jeg sove mindre om natten./Så skal jeg aldrig have aftensmad."
  }
 },
 "G1-771": {
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad er bedst at drikke, når du er tørstig?": "vand~kakaomælk/sodavand",
   "Hvad hører til i samme del som broccoli?": "gulerod~kylling/ris",
   "Der er kål og bønner på tallerkenen. Hvad mangler?": "kartofler~linser/tomater",
   "Der er fisk og kartofler på tallerkenen. Hvad mangler?": "gulerødder~ris/æg"
  }
 },
 "G1-973": {
  "tf|Bliver spisepausen rar for alle? Sæt ring om.": {
   "Alle bliver budt med. #da1-sk-bjuder": "ja",
   "Vi vasker hænder. #da1-sk-tvatta": "ja",
   "Vi taler stille sammen. #da1-sm-m_snakk": "ja",
   "Vi hoster ud over maden. #da1-sk-hostut": "nej",
   "Vi løber mellem bordene. #da1-sm-m_lop": "nej",
   "Alle råber på én gang. #da1-sy6-parlenttous": "nej",
   "Vi kaster med ting. #da1-sk-kastar": "nej",
   "Vi sidder ned og spiser. #da1-sp-lunch": "ja",
   "Vi lytter til højtlæsning. #da1-sp-samling": "ja",
   "Vi griner ad en andens mad. #da1-sm-nauraaruoalle": "nej"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvorfor vasker vi hænder, før vi spiser?": "Så skyller vi snavs og bakterier væk.~Så bliver fingrene kolde./Så bliver vi hurtigere mætte.",
   "Hvorfor sidder vi roligt?": "Så får alle spist.~Så bliver maden varm./Så bliver pausen kortere.",
   "Du er færdig før de andre. Hvad gør du?": "Jeg venter stille.~Jeg løber rundt om bordet./Jeg skubber til de andre.",
   "Din ven har mad, du ikke kender. Hvad kan du sige?": "»Hvad er det, du spiser?«~»Adr, hvor ser det mærkeligt ud!«/»Den mad må du ikke have med.«"
  }
 },
 "G1-834": {
  "pick|Emil er allergisk over for mælk. Hvad må Emil ikke få? Sæt to krydser.": {
   "ost #At the Supermarket/cheese": "JA",
   "kartoffel #vegetables/potato": "nej",
   "pære #fruits/pear": "nej",
   "mælk #da1-op-mjolk": "JA",
   "gulerod #vegetables/carrot": "nej",
   "yoghurt #da1-oy1-yaourt": "JA",
   "agurk #vegetables/cucumber": "nej",
   "banan #fruits/banana": "nej",
   "æble #fruits/apple": "nej"
  },
  "tf|Er det klogt, når nogen har allergi? Sæt ring om.": {
   "Vi siger det til en voksen. #da1-sk-berattar": "ja",
   "Vi hoster ud over maden. #da1-sk-hostut": "nej",
   "Vi drikker af det samme glas. #da1-sk-delaglas": "nej",
   "Vi griner ad en andens mad. #da1-sm-nauraaruoalle": "nej",
   "Vi vasker hænder, når vi har spist. #da1-sk-tvatta": "ja",
   "Vi spiser hver vores egen mad. #da1-sp-lunch": "ja",
   "Vi spørger, hvad alle må få. #da1-sk-fraga": "ja",
   "Vi spiser med den samme ske. #da1-sk-delasked": "nej"
  },
  "pick|Alma er allergisk over for æg. Hvad må Alma ikke få? Sæt to krydser.": {
   "æble #fruits/apple": "nej",
   "røræg #da1-om-eggerore": "JA",
   "spejlæg #breakfast/fried_egg": "JA",
   "banan #fruits/banana": "nej",
   "kogt æg #breakfast/boiled_egg": "JA",
   "kartoffel #vegetables/potato": "nej",
   "gulerod #vegetables/carrot": "nej",
   "agurk #vegetables/cucumber": "nej",
   "pære #fruits/pear": "nej"
  },
  "pick|Yusuf er allergisk over for nødder. Hvad må Yusuf ikke få? Sæt to krydser.": {
   "nødder #notter": "JA",
   "valnødder #walnuesse": "JA",
   "agurk #vegetables/cucumber": "nej",
   "pære #fruits/pear": "nej",
   "nøddemix #da1-om-notteblanding": "JA",
   "gulerod #vegetables/carrot": "nej",
   "kartoffel #vegetables/potato": "nej",
   "æble #fruits/apple": "nej",
   "banan #fruits/banana": "nej"
  },
  "pick|Freja er allergisk over for fisk. Hvad må Freja ikke få? Sæt to krydser.": {
   "kartoffel #vegetables/potato": "nej",
   "æble #fruits/apple": "nej",
   "fiskefrikadeller #da1-om-fiskekaker": "JA",
   "makrel #da1-om-makrell": "JA",
   "pære #fruits/pear": "nej",
   "banan #fruits/banana": "nej",
   "agurk #vegetables/cucumber": "nej",
   "torsk #torsk": "JA",
   "gulerod #vegetables/carrot": "nej"
  },
  "pick|Noah er allergisk over for hvede. Hvad må Noah ikke få? Sæt to krydser.": {
   "hvedepasta #At the Supermarket/pasta": "JA",
   "kartoffel #vegetables/potato": "nej",
   "hvedebrød #bakery/bread": "JA",
   "agurk #vegetables/cucumber": "nej",
   "æble #fruits/apple": "nej",
   "hvedebolle #bakery/bun": "JA",
   "gulerod #vegetables/carrot": "nej",
   "banan #fruits/banana": "nej",
   "pære #fruits/pear": "nej"
  },
  "pick|Emil er allergisk over for mælk. Hvad må Emil ikke få? Sæt tre krydser.": {
   "ost #At the Supermarket/cheese": "JA",
   "banan #fruits/banana": "nej",
   "gulerod #vegetables/carrot": "nej",
   "agurk #vegetables/cucumber": "nej",
   "yoghurt #da1-oy1-yaourt": "JA",
   "mælk #da1-op-mjolk": "JA",
   "æble #fruits/apple": "nej",
   "kartoffel #vegetables/potato": "nej",
   "pære #fruits/pear": "nej"
  },
  "ask|Hvad gør du? Hvad er rigtigt? Sæt kryds.": {
   "Emil bliver rød og hoster efter maden. Hvad gør du?": "Jeg henter en voksen med det samme.~Jeg beder alle om at være stille./Jeg venter, til vi har fri fra skole.",
   "Hvad er rigtigt om allergi?": "Man vælger den ikke selv.~Den går væk, når man spiser mere./Den smitter fra en ven.",
   "Du har fødselsdag. Hvad spørger du en voksen om?": "»Hvad må alle i klassen få?«~»Hvem får mest kage?«/»Hvem skal have den største kage?«",
   "En ven vil bytte mad med dig. Hvad siger du?": "»Vi spiser hver vores egen mad.«~»Ja, men sig det ikke til nogen.«/»Tag bare det hele.«",
   "Freja bliver rød og hoster efter maden. Hvad gør du?": "Jeg henter en voksen med det samme.~Jeg beder alle om at være stille./Jeg venter, til vi har fri fra skole.",
   "Yusuf bliver rød og hoster efter maden. Hvad gør du?": "Jeg henter en voksen med det samme.~Jeg beder alle om at være stille./Jeg venter, til vi har fri fra skole.",
   "Alma bliver rød og hoster efter maden. Hvad gør du?": "Jeg henter en voksen med det samme.~Jeg beder alle om at være stille./Jeg venter, til vi har fri fra skole.",
   "Noah bliver rød og hoster efter maden. Hvad gør du?": "Jeg henter en voksen med det samme.~Jeg beder alle om at være stille./Jeg venter, til vi har fri fra skole."
  },
  "pick|Alma er allergisk over for æg. Hvad må Alma ikke få? Sæt tre krydser.": {
   "pære #fruits/pear": "nej",
   "kogt æg #breakfast/boiled_egg": "JA",
   "spejlæg #breakfast/fried_egg": "JA",
   "røræg #da1-om-eggerore": "JA",
   "æble #fruits/apple": "nej",
   "kartoffel #vegetables/potato": "nej",
   "gulerod #vegetables/carrot": "nej",
   "agurk #vegetables/cucumber": "nej",
   "banan #fruits/banana": "nej"
  },
  "pick|Yusuf er allergisk over for nødder. Hvad må Yusuf ikke få? Sæt tre krydser.": {
   "valnødder #walnuesse": "JA",
   "banan #fruits/banana": "nej",
   "nøddemix #da1-om-notteblanding": "JA",
   "nødder #notter": "JA",
   "pære #fruits/pear": "nej",
   "æble #fruits/apple": "nej",
   "kartoffel #vegetables/potato": "nej",
   "gulerod #vegetables/carrot": "nej",
   "agurk #vegetables/cucumber": "nej"
  },
  "pick|Freja er allergisk over for fisk. Hvad må Freja ikke få? Sæt tre krydser.": {
   "agurk #vegetables/cucumber": "nej",
   "fiskefrikadeller #da1-om-fiskekaker": "JA",
   "gulerod #vegetables/carrot": "nej",
   "kartoffel #vegetables/potato": "nej",
   "makrel #da1-om-makrell": "JA",
   "torsk #torsk": "JA",
   "æble #fruits/apple": "nej",
   "banan #fruits/banana": "nej",
   "pære #fruits/pear": "nej"
  },
  "pick|Noah er allergisk over for hvede. Hvad må Noah ikke få? Sæt tre krydser.": {
   "hvedebolle #bakery/bun": "JA",
   "banan #fruits/banana": "nej",
   "pære #fruits/pear": "nej",
   "hvedepasta #At the Supermarket/pasta": "JA",
   "gulerod #vegetables/carrot": "nej",
   "hvedebrød #bakery/bread": "JA",
   "kartoffel #vegetables/potato": "nej",
   "agurk #vegetables/cucumber": "nej",
   "æble #fruits/apple": "nej"
  },
  "tf|Emil er allergisk over for mælk. Må Emil få det? Sæt ring om.": {
   "Turblanding: nødder, rosiner, æble": "ja",
   "Risengrød: ris, mælk, salt": "nej",
   "Råkost: gulerod, æble": "ja",
   "Kartoffelmos: kartoffel, mælk, smør": "nej",
   "Omelet: æg, mælk, skinke": "nej",
   "Jordbærgrød: jordbær, vand, sukker": "ja",
   "Fiskefrikadelle: fisk, kartoffel, løg": "ja",
   "Pandekage: mælk, æg, hvedemel": "nej",
   "Grøntsagssuppe: kartoffel, gulerod, vand": "ja",
   "Mysli: havre, nødder, rosiner": "ja",
   "Fiskesuppe: fisk, kartoffel, mælk": "nej"
  },
  "tf|Alma er allergisk over for æg. Må Alma få det? Sæt ring om.": {
   "Pandekage: mælk, æg, hvedemel": "nej",
   "Råkost: gulerod, æble": "ja",
   "Omelet: æg, mælk, skinke": "nej",
   "Grøntsagssuppe: kartoffel, gulerod, vand": "ja",
   "Mysli: havre, nødder, rosiner": "ja",
   "Kartoffelmos: kartoffel, mælk, smør": "ja",
   "Fiskefilet: fisk, hvedemel, æg": "nej",
   "Fiskefrikadelle: fisk, kartoffel, løg": "ja",
   "Jordbærgrød: jordbær, vand, sukker": "ja",
   "Turblanding: nødder, rosiner, æble": "ja",
   "Risengrød: ris, mælk, salt": "ja"
  },
  "tf|Yusuf er allergisk over for nødder. Må Yusuf få det? Sæt ring om.": {
   "Kartoffelmos: kartoffel, mælk, smør": "ja",
   "Risengrød: ris, mælk, salt": "ja",
   "Nøddekage: nødder, hvedemel, sukker": "nej",
   "Jordbærgrød: jordbær, vand, sukker": "ja",
   "Turblanding: nødder, rosiner, æble": "nej",
   "Mysli: havre, nødder, rosiner": "nej",
   "Fiskefrikadelle: fisk, kartoffel, løg": "ja",
   "Råkost: gulerod, æble": "ja",
   "Grøntsagssuppe: kartoffel, gulerod, vand": "ja"
  },
  "tf|Freja er allergisk over for fisk. Må Freja få det? Sæt ring om.": {
   "Fiskesuppe: fisk, kartoffel, mælk": "nej",
   "Fiskefrikadelle: fisk, kartoffel, løg": "nej",
   "Råkost: gulerod, æble": "ja",
   "Fiskefilet: fisk, hvedemel, æg": "nej",
   "Jordbærgrød: jordbær, vand, sukker": "ja",
   "Turblanding: nødder, rosiner, æble": "ja",
   "Risengrød: ris, mælk, salt": "ja",
   "Kartoffelmos: kartoffel, mælk, smør": "ja",
   "Grøntsagssuppe: kartoffel, gulerod, vand": "ja",
   "Mysli: havre, nødder, rosiner": "ja"
  },
  "tf|Noah er allergisk over for hvede. Må Noah få det? Sæt ring om.": {
   "Turblanding: nødder, rosiner, æble": "ja",
   "Fiskefrikadelle: fisk, kartoffel, løg": "ja",
   "Pandekage: mælk, æg, hvedemel": "nej",
   "Fiskefilet: fisk, hvedemel, æg": "nej",
   "Grøntsagssuppe: kartoffel, gulerod, vand": "ja",
   "Nøddekage: nødder, hvedemel, sukker": "nej",
   "Risengrød: ris, mælk, salt": "ja",
   "Mysli: havre, nødder, rosiner": "ja",
   "Kartoffelmos: kartoffel, mælk, smør": "ja",
   "Råkost: gulerod, æble": "ja",
   "Jordbærgrød: jordbær, vand, sukker": "ja"
  }
 },
 "G1-653": {
  "match|Hvilken regel passer til stedet? Træk streger.": {
   "bus #vehicles/bus": "Vi sidder ned, når den kører.",
   "fodgængerfelt #da1-sm-kryssfelt": "Vi ser os godt for.",
   "bibliotek #da1-sp-bibliotek": "Vi taler stille.",
   "svømmehal #da1-sm-svommehall": "Vi vasker os først.",
   "skov #da1-sw-skog": "Vi har hunden i snor."
  },
  "ask|Hvor er børnene? Sæt kryds.": {
   "»Husk at aflevere bøgerne til tiden.«": "på biblioteket~i gymnastiksalen/i skoven",
   "»Bliv siddende, til vi holder stille.«": "i bussen~i skoven/på biblioteket",
   "»Vask dig, før du går i vandet.«": "i svømmehallen~i bussen/på biblioteket",
   "»Ræk hånden op, når du vil sige noget.«": "i klassen~i bussen/i skoven",
   "»Lad blomsterne stå, så andre også kan se dem.«": "i skoven~i klassen/i svømmehallen"
  },
  "ask|Hvorfor har vi reglen? Sæt kryds.": {
   "Hvorfor vasker vi os, før vi bader?": "Så holder vandet sig rent.~Så bliver vandet varmere./Så kan vi dykke dybere.",
   "Hvorfor sidder vi ned i bussen?": "Så falder vi ikke, når den bremser.~Så bliver sædet varmt./Så kører bussen hurtigere.",
   "Hvorfor taler vi stille på biblioteket?": "Så kan andre læse i ro.~Så kommer der flere bøger./Så lukker biblioteket senere.",
   "Hvorfor tager vi affaldet med hjem fra skoven?": "Så er der rent for dyr og mennesker.~Så bliver tasken tungere./Så vokser træerne ikke."
  }
 },
 "G1-836": {
  "tf|Er det venligt? Sæt ring om.": {
   "»Må jeg være med?« #da1-sk-fraga": "ja",
   "»Er du ked af det?« #da1-sk-trostar": "ja",
   "»Kom og vær med!« #da1-sk-bjuder": "ja",
   "»Du må ikke være med.« #da1-sk-ensam": "nej",
   "»Dit tårn er grimt.« #da1-sk-river": "nej",
   "»Ha ha, du græder!« #da1-sk-skrattar": "nej",
   "»Giv mig den, den er min!« #da1-sy6-sol-tire": "nej",
   "»Vi kan dele farverne.« #da1-sk-delar": "ja",
   "»Skal jeg hjælpe dig op?« #da1-sk-hjalpupp": "ja",
   "»Gå væk med dig!« #da1-sk-knuffar": "nej"
  },
  "ask|Hvad kan du sige eller gøre? Sæt kryds.": {
   "Et barn er alene i frikvarteret. Hvad gør du?": "Jeg spørger, om vi skal lege.~Jeg går i en stor bue udenom./Jeg peger og griner.",
   "De andre bygger en hule. Du har også lyst. Hvad siger du?": "»Må jeg være med?«~»I er dumme.«/»Jeg ødelægger jeres leg!«",
   "Du kom til at skubbe en ven. Hvad siger du?": "»Undskyld! Slog du dig?«~»Det var din egen skyld.«/»Du må ikke græde.«",
   "I har været uvenner. Hvad kan du sige?": "»Skal vi begynde forfra?«~»Jeg taler aldrig med dig mere.«/»Jeg vandt, og du tabte.«"
  },
  "tf|Hjælper det efter et skænderi? Sæt ring om.": {
   "Jeg siger undskyld og mener det.": "ja",
   "Vi beder en voksen om hjælp.": "ja",
   "Jeg fortæller alle, at det er hans skyld.": "nej",
   "Vi finder på noget, som begge kan lide.": "ja",
   "Vi råber, til den ene græder.": "nej",
   "Jeg gemmer hendes jakke.": "nej",
   "Vi lytter til hinanden.": "ja",
   "Jeg vender ryggen til og griner.": "nej"
  }
 },
 "G1-838": {
  "tf|Er legen sjov for alle? Sæt ring om.": {
   "Alle bliver budt med. #da1-sk-bjuder": "ja",
   "Børnene synger sammen. #da1-sp-sjunger": "ja",
   "Én må aldrig være med. #da1-sk-ensam": "nej",
   "De griner ad den samme hver dag. #da1-sk-skrattar": "nej",
   "Én bliver skubbet igen og igen. #da1-sk-knuffar": "nej",
   "Børnene bygger sammen. #da1-sk-bygger": "ja",
   "Børnene gynger på skift. #da1-sk-b6": "ja"
  },
  "tf|Er det leg, eller skal det stoppe? Sæt ring om.": {
   "Børnene leger tagfat, og alle skiftes til at være den.": "leg",
   "De andre må altid være med, men Freja må aldrig.": "skal stoppe",
   "Almas hue bliver gemt hver dag.": "skal stoppe",
   "De siger grimme ting til Noah hele ugen.": "skal stoppe",
   "Børnene løber om kap, og alle griner.": "leg",
   "Emil siger stop, og legen stopper med det samme.": "leg",
   "Børnene bygger en hule, og alle er med.": "leg",
   "Emil siger stop, men de skubber ham igen.": "skal stoppe"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Et barn bliver mobbet igen og igen. Hvad er sandt?": "Det er ikke barnets skyld.~Barnet skal bare finde sig i det./Det holder op, hvis barnet tier stille.",
   "Du har sagt det, men mobningen bliver ved. Hvad gør du?": "Jeg siger det igen til en voksen.~Jeg bliver væk fra skolen./Jeg fortæller det aldrig mere.",
   "Er det sladder at fortælle en voksen om mobning?": "Nej, det er at hjælpe.~Ja, man skal klare det alene./Ja, når man går i 1. klasse.",
   "Du ser, at et barn bliver mobbet. Hvad gør du?": "Jeg henter en voksen.~Jeg griner sammen med de andre./Jeg ser væk og går min vej."
  }
 },
 "G1-837": {
  "match|Hvad hjælper? Træk streger.": {
   "Der er meget larm. #da1-sm-stoy": "høreværn",
   "Teksten er lang. #da1-om-langtekst": "en lydbog",
   "Bogstaverne er små. #da1-sm-smaabok": "en lup",
   "Det er svært at sidde stille. #da1-sm-uroligstol": "en pause med bevægelse"
  },
  "ask|Hvad kan hjælpe? Sæt kryds.": {
   "Liam kører i kørestol. Hvad hjælper ham?": "Gulvet er ryddet.~Døren er låst./Taskerne ligger på gulvet.",
   "Oskar skriver langsomt. Hvad hjælper ham?": "Han får mere tid.~De andre siger, at han skal skynde sig./Hans opgave bliver taget fra ham.",
   "En ny elev er ved at lære dansk. Hvad hjælper eleven?": "at se ordet sammen med et billede~at høre meget hurtig tale/at sidde helt alene",
   "Clara bruger høreapparat. Hvad hjælper hende?": "Den, der taler, ser på hende.~Alle taler på én gang./Den, der taler, står bag hende.",
   "Ida forstår ikke opgaven. Hvad hjælper hende?": "Hun spørger en gang til.~Hun gemmer arket./Hun lader, som om hun kan den."
  }
 },
 "G1-773": {
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Man må gerne være uenig på et klassemøde.": "rigtigt",
   "Den, der råber højest, bestemmer.": "forkert",
   "Forslaget med flest stemmer vinder.": "rigtigt",
   "Kun læreren må stemme.": "forkert",
   "Alle har én stemme.": "rigtigt",
   "Den ældste elev har to stemmer.": "forkert",
   "Alle må komme med et forslag.": "rigtigt",
   "Den højeste i klassen vælger vinderen.": "forkert"
  }
 },
 "G1-021": {
  "match|Hvad sker der på billedet? Træk streger.": {
   "#da1-sm-jaakiekko": "Freja spiller ishockey.",
   "#da1-sm-pinkkireppu": "Emil har en lyserød taske.|Noah har en lyserød taske.|Liam har en lyserød taske.|Samir har en lyserød taske.|Oskar har en lyserød taske.",
   "#da1-sk-fotboll": "Amina spiller fodbold.",
   "#da1-sm-tanssi": "Otto danser.",
   "#da1-sm-ompelu": "Aksel syr en pude.",
   "#da1-sm-polttopuut": "Mor bærer brænde."
  },
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Alle må græde, når det gør ondt.": "rigtigt",
   "En far kan sy gardiner.": "rigtigt",
   "Håndbold er for alle.": "rigtigt",
   "Piger leger ikke med biler.": "forkert",
   "Det er mødre, der skal lave mad.": "forkert",
   "En pige må græde, men en dreng må ikke.": "forkert",
   "Lyserød er kun for piger.": "forkert",
   "Alle må danse ballet.": "rigtigt",
   "Kun drenge må bygge huler.": "forkert",
   "En mor kan køre traktor.": "rigtigt"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvem kan blive brandmand?": "alle, der tager uddannelsen~kun en brandmands søn/kun mænd, der er rigtig høje",
   "Et barn siger til Otto: »Dans er kun for piger.« Hvad kan du svare?": "»Alle må danse.«~»Så dans i smug derhjemme.«/»Så hold op med at danse.«",
   "Hvem må vælge en lyserød taske?": "alle, der kan lide den~kun børn, der går i børnehave/kun piger",
   "Hvem kan lære at strikke?": "alle, der øver sig~kun bedstemødre/kun piger",
   "Freja vil være med til ishockey. Hvad siger du?": "»Kom og spil med!«~»Det er kun for drenge.«/»Du må kun se på.«"
  }
 },
 "G1-777": {
  "ask|Følg den gule vej. Sæt kryds.": {
   "Hvor går barnet over vejen?": "i fodgængerfeltet~mellem bilerne/ved svinget"
  }
 },
 "G1-758": {
  "pick|Hvem bliver set godt i mørket? Sæt to krydser.": {
   "med refleksvest #da1-sm-valo_liivi": "JA",
   "med refleks #da1-sm-valo_heijastin": "JA",
   "i mørkt tøj #da1-sm-valo_tumma": "nej"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvor skal refleksen være?": "uden på tøjet~inde i tasken/nede i lommen",
   "Refleksen er ridset og slidt. Hvad gør du?": "Jeg spørger en voksen om en ny.~Jeg putter den i lommen./Jeg vender den om.",
   "Hvornår hjælper refleksen mest?": "når det er mørkt~midt på dagen/når solen skinner",
   "Hvorfor bruger du refleks?": "Så kan bilisten se mig.~Så kan jeg holde varmen./Så kan jeg selv se bedre."
  },
  "pick|Hvor kan refleksen ses? Sæt to krydser.": {
   "uden på tasken #da1-ow-ryggsack": "JA",
   "i en kasse #da1-op-lada": "nej",
   "nede i lommen #da1-om-taskuheijastin": "nej",
   "på ærmet #clothing/coat": "JA"
  },
  "pick|Hvad lyser op, når en billygte rammer det? Sæt to krydser.": {
   "en refleks #refleks": "JA",
   "et par vanter #winter/mittens": "nej",
   "en refleksvest #da1-sm-valo_liivi": "JA",
   "et halstørklæde #winter/scarf": "nej"
  },
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Refleksen lyser, når en billygte rammer den.": "rigtigt",
   "En refleksvest ses rigtig godt.": "rigtigt",
   "En refleks i lommen virker fint.": "forkert",
   "Baglygten på cyklen er hvid.": "forkert",
   "Kun små børn har brug for refleks.": "forkert",
   "Bilisten ser en sort jakke bedst.": "forkert",
   "Refleksen hjælper mest midt på dagen.": "forkert",
   "Alle har brug for refleks i mørke.": "rigtigt",
   "En refleks skal kunne ses både forfra og bagfra.": "rigtigt",
   "Cyklen skal have lys på, når det er mørkt.": "rigtigt"
  }
 },
 "G2-681": {
  "pick|Hvad gør du, før du kører? Sæt to krydser.": {
   "Jeg tager sko på.": "JA",
   "Jeg kører foran køen.": "nej",
   "Jeg spænder remmen.": "JA",
   "Jeg lukker øjnene.": "nej",
   "Jeg tager hjelmen af.": "nej",
   "Jeg prøver bremsen.": "JA"
  },
  "tf|Er det sikkert? Sæt ring om.": {
   "Jeg har begge hænder på styret.": "ja",
   "Jeg kører helt tæt på den foran.": "nej",
   "Vi kører én ad gangen på banen.": "ja",
   "Hjelmen hænger på styret.": "nej",
   "Jeg ser mig bagud, før jeg svinger.": "ja",
   "Vi kører to på det samme løbehjul.": "nej",
   "Jeg prøver bremsen, før jeg kører.": "ja",
   "Jeg øver mig på en vej med biler.": "nej",
   "Jeg spænder altid remmen under hagen.": "ja",
   "Jeg kører med bare tæer.": "nej"
  },
  "ask|Hvad gør du? Sæt kryds.": {
   "Du vil svinge. Hvorfor ser du dig bagud først?": "Der kan komme nogen bagfra.~Så kan jeg se, hvem der vinder./Så kører jeg af mig selv.",
   "Der er vand og våde blade på jorden. Hvad gør du?": "Jeg sætter farten ned i god tid.~Jeg bremser hårdt midt i svinget./Jeg sætter mere fart på.",
   "En ven vælter på banen. Hvad gør du?": "Jeg stopper og hjælper.~Jeg griner og kører videre./Jeg kører rundt om ham.",
   "Bremsen virker ikke. Hvad gør du?": "Jeg stopper og siger det til en voksen.~Jeg kører ned ad bakken en gang til./Jeg låner det ud til en ven.",
   "En fodgænger kommer imod dig. Hvad gør du?": "Jeg kører langsomt og holder til side.~Jeg kører helt tæt på./Jeg kører hurtigt forbi."
  }
 },
 "G1-950": {
  "match|Hvem kommer og hjælper? Træk streger.": {
   "En tyv bryder ind i et hus. #da1-sm-innbrudd": "politi",
   "Et hus brænder. #da1-sm-huset_brenner": "brandvæsen",
   "Én ligger på jorden og vågner ikke. #da1-sk-medvetslos": "ambulance"
  },
  "tf|Ringer jeg 1-1-2 med det samme? Sæt ring om.": {
   "En tyv bryder ind i et hus. #da1-sm-innbrudd": "ja",
   "Én er faldet gennem isen. #da1-sk-isvak": "ja",
   "Jeg har slået knæet. #da1-sm-knae": "nej",
   "Et hus brænder. #da1-sm-huset_brenner": "ja",
   "Min blyant er væk. #da1-om-blyanttrill": "nej",
   "Min vante er væk. #da1-om-votteborte": "nej",
   "Én ligger på jorden og vågner ikke. #da1-sk-medvetslos": "ja",
   "Jeg har spildt min mælk. #da1-sy6-laitrenverse": "nej"
  },
  "ask|Hvad gør du, når du ringer 1-1-2? Sæt kryds.": {
   "Hvad siger du først?": "hvad der er sket~hvad din lærer hedder/hvor gammel du er",
   "Hvornår må du lægge på?": "når jeg får lov~når de tager telefonen/når jeg har sagt mit navn",
   "Du kender ikke adressen. Hvad gør du?": "Jeg fortæller, hvad jeg kan se.~Jeg finder selv på en adresse./Jeg lægger på med det samme.",
   "Du kom til at ringe 1-1-2. Hvad gør du?": "Jeg siger, at det var en fejl.~Jeg er helt stille./Jeg lægger hurtigt på."
  }
 },
 "G1-657": {
  "pick|Hvem kan huske gamle dage? Sæt ét kryds.": {
   "babyen #da1-sy6-age-bebe": "nej",
   "lillebror #da1-sy6-age-quatrepattes": "nej",
   "mormor og morfar #da1-sy1-grandsparents": "JA",
   "farmor #da1-sm-mormor": "JA"
  },
  "tf|Handler spørgsmålet om gamle dage? Sæt ring om.": {
   "Hvad fik I til aftensmad dengang?": "ja",
   "Hvad legede du, da du var lille?": "ja",
   "Hvor ligger biblioteket?": "nej",
   "Hvordan var din lærer i 1. klasse?": "ja",
   "Kan du lide min tegning?": "nej",
   "Hvad er klokken nu?": "nej",
   "Hvordan kom du i skole dengang?": "ja",
   "Hvad skal du købe i morgen?": "nej"
  }
 },
 "G1-658": {
  "sort|Var det i skolen før, eller er det nu? Sæt ring om.": {
   "kakkelovn #da1-oy1-poele": "før",
   "petroleumslampe #da1-ow-fotogen": "før",
   "lille tavle og griffel #da1-oy1-ardoise": "før",
   "tablet #tablet-klick": "nu",
   "whiteboard #classroom/whiteboard": "nu",
   "computer #da1-ow-laptop": "nu",
   "lydbog #da1-ow-ljudbok": "nu",
   "pen og blæk #da1-oy1-porteplume": "før"
  },
  "match|Hvad bruger vi nu i stedet? Træk streger.": {
   "petroleumslampe #da1-ow-fotogen": "loftslampe",
   "lille tavle #da1-oy1-ardoise": "hæfte",
   "kakkelovn #da1-oy1-poele": "radiator",
   "pen og blæk #da1-oy1-porteplume": "kuglepen"
  },
  "tf|Kun før eller også nu? Sæt ring om.": {
   "Der er en lærer.": "også nu",
   "De mindste skriver på en lille tavle.": "kun før",
   "Børn lærer at læse.": "også nu",
   "Petroleumslampen lyser i klassen.": "kun før",
   "Børn lærer at regne.": "også nu",
   "Læreren fyrer op i kakkelovnen.": "kun før",
   "Børn hinker i frikvarteret.": "også nu",
   "Børn sjipper i skolegården.": "også nu",
   "Børn dypper pennen i blæk.": "kun før"
  }
 },
 "G1-022": {
  "match|Hvad bruger vi nu? Træk streger.": {
   "vaskebalje #da1-ow-tvattbalja": "vaskemaskine",
   "lokum #da1-ow-utedass": "toilet",
   "petroleumslampe #da1-ow-fotogen": "loftslampe",
   "vandspand #da1-ow-vattenhink": "vandhane",
   "komfur #da1-ow-vedspis": "elkomfur"
  },
  "fill|Hvad brugte man det til? Skriv.": {
   "I baljen vaskede man #da1-ow-tvattbalja": "tøj",
   "I spanden bar man #da1-ow-vattenhink": "vand",
   "Petroleumslampen gav #da1-ow-fotogen": "lys",
   "På komfuret lavede man #da1-ow-vedspis": "mad"
  }
 },
 "G1-656": {
  "pick|Hvad ser du på billedet? Sæt to krydser.": {
   "en hest #farm animals/horse": "JA",
   "en vogn #da1-om-vogn": "JA",
   "en mobil #da1-oy1-smartphone": "nej",
   "en bil #vehicles/car": "nej",
   "en cykel #toys/bicycle": "nej",
   "en gadelygte #da1-om-lyktestolpe": "JA"
  }
 },
 "G1-766": {
  "match|Hvilken fest er det? Træk streger.": {
   "#da1-ow-ljusgrav": "allehelgen",
   "#toendeslagning": "fastelavn",
   "#sankthans-baal": "Sankt Hans",
   "#easter/egg": "påske",
   "#roggen": "høstgudstjeneste",
   "#da1-om-juletre": "jul",
   "#jul-visemannen": "helligtrekonger"
  },
  "ask|Hvornår er festen? Sæt kryds.": {
   "Hvilken fest falder på samme dato hvert år?": "jul~fastelavn/påske",
   "Hvilken måned er allehelgen i?": "november~januar/september",
   "Hvilken måned er jul i?": "december~juni/marts",
   "Hvilken måned er Sankt Hans i?": "juni~december/februar",
   "Hvilken fest er om efteråret?": "allehelgen~Sankt Hans/fastelavn"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvilken fest er om efteråret?": "allehelgen~Sankt Hans/fastelavn",
   "Hvilken måned er allehelgen i?": "november~januar/september",
   "Hvilken fest falder på samme dato hvert år?": "jul~fastelavn/påske",
   "Hvilken måned er Sankt Hans i?": "juni~december/februar",
   "Hvilken måned er jul i?": "december~juni/marts"
  }
 },
 "G1-180": {
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvorfor gav Morten tiggeren det halve af sin kappe?": "Tiggeren frøs.~Kappen var for stor./Kappen var grim.",
   "Hvorfor spiser mange andesteg Mortensaften?": "Det er en gammel skik med gæssene fra legenden.~Morten kunne godt lide at bade./Ænderne er sultne om efteråret.",
   "Hvorfor gemte Morten sig?": "Han turde ikke blive biskop.~Han legede med børnene./Han var bange for tiggeren.",
   "Hvordan fandt folk Morten?": "De hørte gæssene.~De så hans spor./Tiggeren sagde det."
  },
  "sort|Er det legenden, eller er det en skik i dag? Sæt ring om.": {
   "Gæssene skræpper højt.": "legende",
   "Vi fejrer dagen den 10. november.": "skik",
   "Folk finder Morten.": "legende",
   "Mange familier spiser andesteg.": "skik",
   "Morten gemmer sig hos gæssene.": "legende",
   "Vi fortæller om Morten i skolen.": "skik",
   "Morten deler sin kappe.": "legende"
  }
 },
 "G1-775": {
  "match|Hvilket ord passer til billedet? Træk streger.": {
   "#julehjerte": "julehjerte",
   "#risengrod": "risengrød",
   "#da1-om-juletre": "juletræ",
   "#luciatag": "luciaoptog",
   "#adventskrans-fire-lys": "adventskrans",
   "#da-nisse": "nisse"
  },
  "sort|Er det fra Bibelens fortælling, eller er det en skik?": {
   "barnet i krybben #jul-stall": "fortælling",
   "juletræet #da1-om-juletre": "skik",
   "hyrderne og englen #jul-herdar": "fortælling",
   "nissen #da-nisse": "skik",
   "risengrøden #risengrod": "skik",
   "julehjertet #julehjerte": "skik"
  },
  "fill|Hvad er det? Skriv.": {
   "#adventskrans-fire-lys": "adventskrans",
   "#da-nisse": "nisse",
   "#luciatag": "luciaoptog",
   "#da1-om-juletre": "juletræ",
   "#risengrod": "risengrød",
   "#julehjerte": "julehjerte"
  },
  "tf|Er det fra Bibelens fortælling, eller er det en skik? Sæt ring om.": {
   "Barnet bliver lagt i en krybbe.": "fortælling",
   "Børn hænger hjerter på træet.": "skik",
   "Nissen får grød på loftet.": "skik",
   "Klassen går i luciaoptog.": "skik",
   "Mange danser om juletræet.": "skik",
   "Maria og Josef rejser til Betlehem.": "fortælling",
   "En engel taler til hyrderne.": "fortælling",
   "De vise mænd følger en stjerne.": "fortælling"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvornår er det juleaften?": "den 24. december~den 13. december/den 31. december",
   "Hvad gemmer mange i risalamanden?": "en mandel~en mønt/en nød med skal",
   "Hvad fletter mange af papir?": "julehjerter~adventslys/juletræer",
   "Hvornår er det luciadag?": "den 13. december~den 1. december/den 24. december",
   "Hvor mange lys er der i en adventskrans?": "fire~ti/to"
  }
 },
 "G1-776": {
  "ask|Hvad fortæller Bibelen? Sæt kryds.": {
   "Hvorfor lå Jesus i en krybbe?": "Der var ikke plads på herberget.~Der var ingen huse i byen./Det var for varmt udenfor.",
   "Hvorfor fejrer kristne jul?": "De husker, at Jesus blev født.~De fejrer det nye år./De ønsker sig meget sne.",
   "Hvad havde de vise mænd med?": "gaver~bøger/får",
   "Hvor var hyrderne, da de hørte nyheden?": "på marken~i en båd/på torvet",
   "Hvor boede Maria først?": "i Nazaret~i Betlehem/i Rom"
  },
  "tf|Rigtigt eller forkert i fortællingen? Sæt ring om.": {
   "De vise mænd fulgte en stjerne.": "rigtigt",
   "Hyrderne blev på marken og sov.": "forkert",
   "Englen kom til Nazaret.": "rigtigt",
   "Hyrderne var på torvet.": "forkert",
   "Maria lagde barnet i en krybbe.": "rigtigt",
   "Jesus blev født i Nazaret.": "forkert",
   "De vise mænd boede ved siden af krybben.": "forkert",
   "Hyrderne hørte nyheden om natten.": "rigtigt"
  }
 },
 "G1-979": {
  "ask|Hvad kan du gøre? Sæt kryds.": {
   "Du finder en tier på gulvet i garderoben. #da1-om-tier": "Jeg giver den til min lærer.|Jeg spørger, hvem der har tabt den.~Jeg putter den i lommen.",
   "Du har ødelagt en vase. Ingen så det. #da1-om-knustvase": "Jeg siger, at det var mig.|Jeg henter en voksen og fortæller det.~Jeg siger, at det var hunden.",
   "To børn vil have den sidste bolle. #da1-sm-viimeinenpulla": "Vi trækker lod om den.|Vi deler bollen i to.~Jeg tager den og løber.",
   "Et barn må ikke være med i legen. #da1-sk-ensam": "Jeg henter en voksen.|Jeg siger: »Kom og leg med os!«~Jeg siger, at der ikke er plads til flere.",
   "En ven har glemt sin mad. Hvad gør du?": "Jeg går med ham hen til en voksen.~Jeg siger, at det er hans egen skyld./Jeg spiser min mad lige foran ham.",
   "Du har lovet at lege med Ida, men nu vil Noah også lege. Hvad gør du?": "Jeg spørger, om vi kan lege alle tre.~Jeg går fra Ida uden at sige noget./Jeg siger, at Ida er kedelig.",
   "Du sagde noget grimt til din søster. Hvad gør du?": "Jeg siger undskyld.~Jeg lader, som om hun hørte forkert./Jeg siger det en gang til.",
   "En ven har fortalt dig en hemmelighed om en gave. Hvad gør du?": "Jeg tier stille om gaven.~Jeg fortæller det til hele klassen./Jeg skriver det på tavlen.",
   "Du får for mange penge tilbage i butikken. Hvad gør du?": "Jeg giver pengene tilbage.~Jeg løber hurtigt hjem./Jeg siger, at det er mine penge."
  }
 },
 "G1-654": {
  "tf|Er det godt gjort? Sæt ring om.": {
   "Vi skiftes til at gynge. #da1-sk-b6": "ja",
   "Jeg hjælper min ven op. #da1-sk-hjalpupp": "ja",
   "Jeg vælter en andens tårn. #da1-sk-river": "nej",
   "Jeg trøster min ven. #da1-sk-trostar": "ja",
   "Jeg griner ad en anden. #da1-sk-skrattar": "nej",
   "Jeg gemmer en andens ting. #da1-sy6-sol-cache": "nej",
   "Jeg giver pungen tilbage. #da1-sm-lommebokgi": "ja",
   "Jeg skubber i køen. #da1-sk-knuffar": "nej",
   "Jeg låner mine farver ud. #da1-sk-delar": "ja"
  },
  "match|Hvordan er barnet? Træk streger.": {
   "Barnet løfter en ven op. #da1-sk-hjalpupp": "hjælpsom",
   "Børnene skiftes til at gynge. #da1-sk-b6": "retfærdig",
   "Barnet giver pungen tilbage. #da1-sm-lommebokgi": "ærlig"
  },
  "ask|Hvad gør du? Sæt kryds.": {
   "En ny elev kan ikke finde garderoben. Hvordan hjælper du?": "Jeg viser vej.~Jeg griner ad ham./Jeg siger: »Find den selv.«",
   "Der er seks boller til tre børn. Hvad er retfærdigt?": "Vi får to boller hver.~Den største får fire boller./Den, der kommer først, får alle boller.",
   "Din bold knuser en rude. Ingen så det. Hvad er ærligt?": "Jeg siger, at det var mig.~Jeg løber hjem./Jeg siger, at det var vinden.",
   "Du kom til at vælte en vens tårn. Han så det ikke. Hvad er ærligt?": "Jeg fortæller ham det.~Jeg giver en anden skylden./Jeg skynder mig væk."
  },
  "fill|Hvilket ord passer? Skriv.": {
   "Barnet løfter en ven op. Det er #da1-sk-hjalpupp": "hjælpsomt",
   "Barnet giver pungen tilbage. Det er #da1-sm-lommebokgi": "ærligt",
   "Børnene skiftes til at gynge. Det er #da1-sk-b6": "retfærdigt"
  }
 },
 "G1-980": {
  "match|Hvilket billede passer til svaret? Træk streger.": {
   "Alma: »Jeg ved det ikke. Jeg undrer mig.«": "jeg ved det ikke",
   "Yusuf: »Koranen fortæller, at Allah skabte verden.«": "Koranen",
   "Freja: »Bibelen fortæller, at Gud skabte verden.«": "Bibelens fortælling",
   "Emil: »Forskerne siger, at alting først var varmt og tæt.«": "forskernes svar"
  },
  "ask|Hvem kunne også sige det? Sæt kryds.": {
   "»Jeg tænker stadig over det.«": "Alma~Emil/Freja",
   "»Vi læser om det i moskeen.«": "Yusuf~Alma/Emil",
   "»Man kan måle det med store kikkerter.«": "Emil~Freja/Yusuf",
   "»Vi læser om det i kirken.«": "Freja~Alma/Emil"
  },
  "sort|Er det fra en religions fortælling, eller er det forskning? Sæt ring om.": {
   "Allah skabte himlen og jorden.": "fortælling",
   "Gud hvilede på den syvende dag.": "fortælling",
   "Gud skabte lyset på den første dag.": "fortælling",
   "Universet bliver ved med at vokse.": "forskning",
   "Universet er næsten 14 milliarder år gammelt.": "forskning",
   "Først var alting meget tæt og varmt.": "forskning",
   "Jorden er meget ældre end dinosaurerne.": "forskning",
   "Gud skabte dyrene på den sjette dag.": "fortælling"
  }
 },
 "G1-179": {
  "match|Hvad fortæller Bibelen om dagen? Træk streger.": {
   "Den fjerde dag": "sol, måne og stjerner",
   "Den syvende dag": "Gud hviler.",
   "Den tredje dag": "jord, hav og planter",
   "Den første dag": "lys og mørke",
   "Den femte dag": "fisk og fugle",
   "Den anden dag": "himlen",
   "Den sjette dag": "dyr og mennesker"
  },
  "letters|Hvilken dag er det? Skriv de fire tal, der mangler.": {
   "jord, hav og planter #da1-sm-dag3": "3",
   "himlen #da1-sm-dag2": "2",
   "dyr og mennesker #da1-sm-dag6": "6",
   "fisk og fugle #da1-sm-dag5": "5",
   "Gud hviler. #da1-sm-dag7": "7",
   "sol, måne og stjerner #da1-sm-dag4": "4",
   "lys og mørke #da1-sm-dag1": "1"
  },
  "ask|Hvad fortæller Bibelen? Sæt kryds.": {
   "Hvornår kommer menneskene?": "samme dag som dyrene på land~før solen og månen/samme dag som lyset",
   "Hvad kommer allerførst?": "lyset~fiskene/planterne",
   "Hvad er der, før der er planter?": "himlen~fuglene/menneskene",
   "Hvad gør Gud til sidst?": "Han hviler.~Han skaber havet./Han skaber lyset.",
   "Hvad kommer lige efter solen og månen?": "fiskene og fuglene~lyset/menneskene"
  }
 },
 "G1-981": {
  "ask|Hvad hører vi i fortællingen? Sæt kryds.": {
   "Hvor mange dage regner det?": "fyrre~hundrede/to",
   "Hvad er en ark i fortællingen?": "et stort skib~en lang bro/et højt tårn",
   "Hvad sker der, da regnen er holdt op?": "Vandet synker.~Det bliver vinter./Vandet stiger.",
   "Hvem beder Noa om at bygge?": "Gud~en konge/naboen",
   "Hvad er regnbuen tegn på i fortællingen?": "et løfte~en lang vinter/en ny storm"
  }
 },
 "G1-178": {
  "tf|Rigtigt eller forkert i fortællingen? Sæt ring om.": {
   "Stenen ramte Goliat i panden.": "rigtigt",
   "De andre soldater var bange.": "rigtigt",
   "David beholdt rustningen på.": "forkert",
   "David red på en hest.": "forkert",
   "Goliat var bange for fårene.": "forkert",
   "Rustningen var for tung til David.": "rigtigt",
   "David var en kæmpe.": "forkert",
   "Goliat råbte, at han var den stærkeste.": "rigtigt"
  }
 },
 "G1-982": {
  "ask|Hvad hører vi i fortællingen? Sæt kryds.": {
   "Hvor mange får bliver tilbage, mens han leder?": "nioghalvfems~ti/to",
   "Hvem råber hyrden til, da han kommer hjem?": "naboerne~fårene/kongen",
   "Hvad kan fortællingen betyde?": "Hver eneste er vigtig.~Får bor bedst på en hede./Man skal have mange dyr.",
   "Hvem fortalte historien?": "Jesus~David/Noa",
   "Hvornår opdager hyrden, at ét får mangler?": "da han tæller dem~da han spiser/da han vågner næste dag"
  }
 },
 "G1-835": {
  "tf|Kan det hjælpe, når man er nervøs? Sæt ring om.": {
   "Jeg siger det til en voksen. #da1-sk-berattar": "ja",
   "Jeg slår en anden. #da1-sk-slar": "nej",
   "Jeg gemmer en andens ting. #da1-sy6-sol-cache": "nej",
   "Jeg griner ad et barn, der er bange. #da1-sk-skrattar": "nej",
   "Jeg gør det sammen med en ven. #da1-sk-b5": "ja",
   "Jeg trækker vejret roligt. #da1-sk-andas": "ja",
   "Jeg hviler mig lidt. #da1-sp-vilar": "ja",
   "Jeg beder om et kram. #da1-sk-kram": "ja"
  },
  "match|Hvilken følelse passer? Træk streger.": {
   "Jeg skal svømme for første gang. Mon jeg kan?": "Jeg er nervøs.",
   "Alle så, at jeg væltede. Jeg blev rød i kinderne.": "Jeg er flov.",
   "Jeg har fødselsdag i morgen. Jeg kan næsten ikke vente.": "Jeg glæder mig.",
   "Farfar er rejst hjem. Jeg vil gerne se ham igen.": "Jeg savner ham."
  },
  "ask|Hvad kan du gøre? Sæt kryds.": {
   "Noah skal tale foran klassen og er nervøs. Hvad kan hjælpe?": "øve sig for en ven først~grine ad de andre/tale så hurtigt, han kan",
   "Må et skolebarn gerne være nervøst?": "Ja, det er alle en gang imellem.~Nej, kun små børn er nervøse./Nej, så skal man gå hjem.",
   "Du ser, at din ven er nervøs. Hvad kan du sige?": "»Kom, vi går sammen.«~»Du er en baby.«/»Skynd dig nu!«",
   "Laura er nervøs, fordi hun skal svømme. Hvad kan hun gøre?": "sige det til sin lærer~lade være med at sige det til nogen/svømme alene",
   "Den samme bekymring gør ondt i maven hver dag. Hvad gør du?": "Jeg siger det til en voksen.~Jeg holder den hemmelig for alle./Jeg venter, til jeg har glemt den."
  }
 },
 "G1-953": {
  "sort|Er det dækket af badetøjet? Sæt ring om.": {
   "tissemand": "ja",
   "tissekone": "ja",
   "knæ": "nej",
   "albue": "nej",
   "næse": "nej",
   "hånd": "nej",
   "numse": "ja"
  },
  "tf|Er det okay? Sæt ring om.": {
   "I vil begge to gerne give en highfive. #da1-sk-high": "ja",
   "Du vinker, når du ikke vil kramme. #da1-sk-vinkja": "ja",
   "Nogen siger, at du skal gemme på en dårlig hemmelighed. #situation-geheimnis": "nej",
   "En anden bliver ved med at kilde, når du siger stop. #da1-sk-kittlanej": "nej",
   "Du har selv lyst til at kramme farmor. #situation-oma-umarmung": "ja",
   "En voksen krammer dig, selv om du ikke vil. #da1-sm-eihalausta": "nej",
   "Du vil være alene på toilettet. #da1-oy1-porteWC": "ja"
  },
  "match|Hvilke to ord hører sammen? Træk streger.": {
   "tissemand": "penis",
   "mave": "bug",
   "tissekone": "vulva",
   "numse": "bagdel"
  },
  "ask|Hvad gør du? Sæt kryds.": {
   "Din onkel vil have et kram, men du har ikke lyst. Hvad kan du gøre?": "Jeg siger: »Nej tak.«~Jeg er nødt til at kramme ham./Jeg skubber ham hårdt.",
   "Du sagde ja til et kram i går. I dag har du ikke lyst. Hvad kan du gøre?": "Jeg siger nej i dag.~Jeg gemmer mig resten af dagen./Jeg skal sige ja, for det gjorde jeg i går.",
   "Du har en dårlig hemmelighed. Hvad gør du?": "Jeg fortæller den til en voksen.~Jeg gemmer på den for altid./Jeg prøver at glemme den.",
   "En ven siger stop i en leg. Hvad gør du?": "Jeg stopper med det samme.~Jeg bliver ved lidt endnu./Jeg griner og kilder mere.",
   "Nogen vil røre dig under badetøjet. Hvad gør du?": "Jeg siger nej, går væk og siger det til en voksen.~Jeg er helt stille og venter./Jeg siger det ikke til nogen."
  }
 },
 "G1-096": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Mænd kan arbejde i en børnehave.": "rigtigt",
   "En pige kan ikke blive borgmester.": "forkert",
   "Piger må ikke spille fodbold.": "forkert",
   "Drenge er bedst til at regne.": "forkert",
   "Drenge bliver ikke bange.": "forkert",
   "Kvinder kan være brandmænd.": "rigtigt",
   "Alle børn har de samme rettigheder.": "rigtigt",
   "Lyserød er for alle børn.": "rigtigt",
   "Kun piger må lave mad.": "forkert",
   "Drenge må gerne græde.": "rigtigt",
   "Drenge må gerne gå til dans.": "rigtigt"
  },
  "sort|Hvem har det? Sæt kryds.": {
   "penis": "drenge",
   "numse": "alle",
   "følelser": "alle",
   "testikler": "drenge",
   "knæ": "alle",
   "vulva": "piger",
   "mund": "alle",
   "mave": "alle",
   "hjerte": "alle"
  }
 },
 "G1-651": {
  "ask|Hvad gør du? Sæt kryds.": {
   "Du tør ikke sige det højt. Hvad kan du gøre?": "tegne eller skrive det~klare det helt alene/vente, til jeg har glemt det",
   "En fremmed voksen vil have dig med i sin bil. Hvad gør du?": "Jeg siger nej og går hen til en voksen, jeg kender.~Jeg fortæller, hvor jeg bor./Jeg går med, hvis den voksne kender mit navn allerede.",
   "En ven siger, at han er bange. Hvad gør du?": "Vi går sammen hen til en voksen.~Jeg fortæller det til hele klassen./Jeg griner ad ham.",
   "Noget derhjemme gør dig bange. Hvad kan du gøre?": "sige det til en voksen på skolen~holde det hemmeligt, også på skolen/tænke, at det er min skyld",
   "Den voksne har ikke tid til at lytte. Hvad gør du?": "Jeg siger det til en anden voksen.~Jeg siger det ikke mere./Jeg venter, til det går over."
  }
 },
 "G1-097": {
  "tf|Vil man gerne være i fred her? Sæt ring om.": {
   "når jeg skriver i min dagbog #da1-oy1-journal": "ja",
   "når jeg leger med bold i skolegården #da1-sk-leker": "nej",
   "når jeg spiser madpakke med klassen #da1-sp-lunch": "nej",
   "når jeg rækker hånden op i klassen #da1-sw-handupp": "nej",
   "når jeg er i bad #da1-sw-dusch": "ja",
   "når jeg er på toilettet #da1-oy1-porteWC": "ja"
  },
  "ask|Hvad gør man ved døren? Sæt kryds.": {
   "Døren er låst. Hvad gør man? #da1-oy1-porteWC": "Man venter på sin tur.~Man kigger under døren./Man skubber hårdt.",
   "Hvad gør man, før man går ind? #da1-om-lukketdoer": "Man banker på.~Man råber./Man åbner hurtigt."
  },
  "tf|Er det for alle, eller er det privat? Sæt ring om.": {
   "tegningen, der hænger i klassen #da1-sp-malar": "for alle",
   "et brev til mig #da1-oy1-enveloppe": "privat",
   "klassens bold #toys/ball": "for alle",
   "min dagbog #da1-oy1-journal": "privat",
   "når jeg er på toilettet #da1-oy1-porteWC": "privat",
   "klassens bøger #da1-op-bokhylla": "for alle"
  },
  "ask|Hvad gør du? Sæt kryds.": {
   "Du finder din søsters dagbog. Hvad gør du?": "Jeg giver hende den uden at læse i den.~Jeg gemmer den./Jeg læser en enkelt side, når hun ikke ser det.",
   "Du klæder om. En anden åbner døren. Hvad kan du sige?": "»Luk døren, tak!«~Jeg må ikke sige noget./»Kom bare ind, alle sammen.«",
   "Lægen skal se på din mave. Hvad sker der?": "Lægen siger hvorfor, og en voksen, jeg kender, er med.~Jeg må ikke spørge om noget./Lægen siger, at det er en hemmelighed.",
   "Du vil tage et billede af en ven. Hvad gør du først?": "Jeg spørger: »Må jeg tage et billede af dig?«~Jeg tager billedet hurtigt, mens han ikke ser det./Jeg viser billedet til alle.",
   "En ven er på toilettet. Hvad gør du?": "Jeg banker på og venter.~Jeg kigger ind under døren./Jeg åbner døren."
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Jeg vælger selv, hvem jeg fortæller mine tanker til.": "rigtigt",
   "Jeg skal gemme på alle hemmeligheder.": "forkert",
   "Jeg må altid sige nej til et kram.": "rigtigt",
   "Alle må læse min dagbog.": "forkert",
   "Jeg banker på, før jeg går ind.": "rigtigt",
   "Jeg må gerne tage et billede af nogen, der siger nej.": "forkert",
   "Jeg må gerne låse døren til toilettet.": "rigtigt",
   "Jeg må åbne døren, når en anden klæder om.": "forkert"
  }
 },
 "G1-896": {
  "tf|Er det klogt? Sæt ring om.": {
   "Jeg spørger, før jeg tager et billede.": "ja",
   "Jeg deler et billede af en ven uden at spørge.": "nej",
   "Jeg siger det, hvis noget gør mig bange.": "ja",
   "Jeg skriver noget grimt til andre.": "nej",
   "Jeg trykker på alt, der blinker.": "nej",
   "Jeg spørger altid, før jeg henter et spil.": "ja",
   "Jeg skriver min adresse til en fremmed i et spil.": "nej",
   "Jeg holder mit kodeord hemmeligt for mine venner.": "ja"
  },
  "ask|Hvad gør du? Sæt kryds.": {
   "En anden skriver noget grimt til dig i et spil. Hvad gør du?": "Jeg viser beskeden til en voksen.~Jeg skriver noget, der er værre./Jeg sletter den og siger det ikke til nogen.",
   "En anden vil lege en hemmelig leg med dig på nettet. Hvad gør du?": "Jeg stopper og siger det til en voksen.~Jeg inviterer en ven med./Jeg leger med og siger ingenting til nogen.",
   "En video er uhyggelig. Hvad gør du?": "Jeg lukker den og siger det til en voksen.~Jeg ser den færdig alene, selv om jeg er bange./Jeg viser den til min lillesøster.",
   "Spillet beder om penge. Hvad gør du?": "Jeg spørger en voksen.~Jeg låner penge af en ven./Jeg trykker ja med det samme.",
   "En fremmed beder om et billede af dig. Hvad gør du?": "Jeg svarer ikke. Jeg siger det til en voksen.~Jeg sender et pænt billede./Jeg spørger, hvor han bor."
  }
 },
 "G1-024": {
  "match|Hvilket ord passer til billedet? Træk streger.": {
   "#da1-ow-agg": "et malet påskeæg",
   "#da1-sw-palmson": "Jesus på æslet",
   "#da-gaekkebrev": "et gækkebrev",
   "#da1-ow-korset": "korset",
   "#farm animals/chick": "en gul påskekylling"
  },
  "sort|Er det fra Bibelens fortælling, eller er det en skik? Sæt ring om.": {
   "korset #da1-ow-korset": "fortælling",
   "Jesus på æslet #da1-sw-palmson": "fortælling",
   "et malet påskeæg #da1-ow-agg": "skik",
   "den tomme grav #da1-ow-tomgrav": "fortælling",
   "et gækkebrev #da-gaekkebrev": "skik",
   "en gul påskekylling #farm animals/chick": "skik"
  },
  "tf|Er det fra Bibelens fortælling, eller er det en skik? Sæt ring om.": {
   "Jesus rider på et æsel.": "fortælling",
   "Stenen er væk fra graven.": "fortælling",
   "Børn leder efter æg i haven.": "skik",
   "Nogle klipper et brev med huller.": "skik",
   "Mange spiser påskefrokost.": "skik",
   "Vi pynter med gule kyllinger.": "skik",
   "Jesus bliver lagt i en grav.": "fortælling",
   "Folk vifter med palmegrene.": "fortælling"
  },
  "ask|Læs, og sæt kryds.": {
   "Hvem spiser Jesus sammen med skærtorsdag?": "sine venner~en konge/soldaterne",
   "Hvorfor er påsken en glædesfest for kristne?": "De tror, at Jesus lever.~De får meget chokolade og slik./De har fri fra skole og arbejde.",
   "Hvad står der i et gækkebrev i stedet for navnet?": "prikker~en adresse/et telefonnummer",
   "Hvilken ugedag er graven tom i fortællingen?": "søndag~fredag/torsdag",
   "Hvad skal du gætte, når du får et gækkebrev?": "hvem der har sendt det~hvor mange æg der er/hvornår skolen begynder"
  }
 },
 "K-780": {
  "match|Hvilken bygning er det? Træk streger.": {
   "#da1-ozg-kirke": "kirke",
   "#synagoge": "synagoge",
   "#moske": "moské"
  },
  "match|Hvem mødes her? Træk streger.": {
   "kirke #da1-ozg-kirke": "kristne",
   "synagoge #synagoge": "jøder",
   "moské #moske": "muslimer"
  },
  "ask|Hvilken bygning er det? Sæt kryds.": {
   "Her vasker man hænder og fødder før bønnen. Hvilken bygning er det?": "en moské~en kirke/en synagoge",
   "Over døren er der en davidsstjerne. Hvilken bygning er det?": "en synagoge~en kirke/en moské",
   "Et højt tårn har klokker, der ringer. Hvilken bygning er det?": "en kirke~en moské/en synagoge",
   "Et skib hænger under loftet. Hvilken bygning er det?": "en kirke~en moské/en synagoge",
   "En imam leder bønnen. Hvilken bygning er det?": "en moské~en kirke/en synagoge"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Muslimer mødes i en moské.": "rigtigt",
   "Jøder mødes i en synagoge.": "rigtigt",
   "Man kan også mødes i en almindelig bygning.": "rigtigt",
   "Moskeens høje tårn viser vej for skibe.": "forkert",
   "Alle kirker har en kuppel.": "forkert",
   "En synagoge er en slags butik.": "forkert",
   "Man må løbe rundt mellem dem, der beder.": "forkert",
   "Kristne mødes i en kirke.": "rigtigt"
  },
  "fill|Hvad hedder bygningen? Skriv.": {
   "Det er en #da1-ozg-kirke": "kirke",
   "Det er en #synagoge": "synagoge",
   "Det er en #moske": "moské"
  }
 },
 "G1-046": {
  "match|Hvad er det? Træk streger.": {
   "#altare": "et alter",
   "#gravsten": "en gravsten",
   "#dopfunt": "en døbefont",
   "#da1-om-kirkeskib": "et kirkeskib",
   "#kyrkklocka": "en kirkeklokke"
  },
  "match|Hvad passer til tingen? Træk streger.": {
   "gravsten #gravsten": "viser, hvem der er begravet her",
   "prædikestol #predikstol": "er stedet, hvor præsten taler",
   "kirkeskib #da1-om-kirkeskib": "hænger som pynt under loftet",
   "orgel #da1-om-urut": "giver musik til sangen",
   "klokke #kyrkklocka": "ringer i tårnet",
   "døbefont #dopfunt": "har vand til en dåb"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Orglet giver musik.": "rigtigt",
   "Klokken hænger under bænken.": "forkert",
   "På kirkegården må man lege fangeleg.": "forkert",
   "Kirkeskibet sejler på en sø.": "forkert",
   "Døbefonten er et komfur.": "forkert",
   "Præsten taler fra prædikestolen.": "rigtigt",
   "På en gravsten kan man læse et navn.": "rigtigt",
   "Der er vand i døbefonten ved en dåb.": "rigtigt"
  }
 },
 "G3-095": {
  "sort|Er det dåben eller navnefesten? Sæt ring om.": {
   "Præsten hælder vand på hovedet.": "dåb",
   "Familien er i kirken.": "dåb",
   "Festen er derhjemme.": "navnefest",
   "Alle klapper.": "navnefest",
   "Far læser højt.": "navnefest",
   "Farmor synger en sang.": "navnefest",
   "Barnet har en lang, hvid kjole på.": "dåb",
   "To faddere er med.": "dåb"
  },
  "sort|Hvor sker det? Sæt kryds.": {
   "Nogen siger barnets navn højt.": "begge",
   "To faddere er med.": "dåb",
   "Festen er derhjemme.": "navnefest",
   "Farmor synger en sang.": "navnefest",
   "Festen handler om et lille barn.": "begge",
   "Far læser højt.": "navnefest",
   "Der er kage bagefter.": "begge",
   "Præsten hælder vand på hovedet.": "dåb",
   "Alle klapper.": "navnefest",
   "Barnet har en lang, hvid kjole på.": "dåb",
   "Familien er i kirken.": "dåb"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Navnefesten er derhjemme.": "rigtigt",
   "Præsten hælder vand på hovedet tre gange.": "rigtigt",
   "Farmor hælder vand på Mayas lillebror.": "forkert",
   "Begge familier spiser kage.": "rigtigt",
   "Kun den ene familie spiser kage.": "forkert",
   "Oskars lillesøster får en navnefest.": "forkert",
   "Der er to faddere med til dåben.": "rigtigt",
   "Begge familier er i kirken.": "forkert"
  }
 },
 "G2-910": {
  "sort|Hvem gør det i fortællingen? Sæt ring om.": {
   "får nyt tøj på": "Aya",
   "fejrer, når ramadan er slut": "Aya",
   "danser om et træ": "Oskar",
   "har været til bøn i moskeen": "Aya",
   "spiser flæskesteg": "Oskar",
   "fejrer i december": "Oskar",
   "siger: »Eid mubarak!«": "Aya",
   "spiser risalamande": "Oskar"
  },
  "sort|Hvem gør det i fortællingen? Sæt kryds.": {
   "siger: »Eid mubarak!«": "Aya",
   "har besøg af bedsteforældre": "begge",
   "danser om et træ": "Oskar",
   "får en gave": "begge",
   "fejrer, når ramadan er slut": "Aya",
   "spiser flæskesteg": "Oskar",
   "får nyt tøj på": "Aya",
   "spiser god mad": "begge",
   "har været til bøn i moskeen": "Aya",
   "spiser risalamande": "Oskar",
   "fejrer i december": "Oskar"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Begge børn får en gave.": "rigtigt",
   "Kun den ene familie spiser god mad.": "forkert",
   "Begge fester er den 24. december.": "forkert",
   "Oskar siger: »Eid mubarak!«": "forkert",
   "Aya danser om juletræet.": "forkert",
   "Begge familier har besøg af bedsteforældre.": "rigtigt",
   "Oskars familie danser om juletræet.": "rigtigt",
   "Ayas fest er efter ramadan.": "rigtigt"
  }
 },
 "G1-778": {
  "sort|Er det natur, eller er det lavet af mennesker? Sæt ring om.": {
   "græs": "natur",
   "et skilt": "mennesker",
   "en myre": "natur",
   "en sky": "natur",
   "en bænk": "mennesker",
   "en stor sten": "natur",
   "et hus": "mennesker",
   "en bro": "mennesker",
   "en fugl": "natur",
   "en vej": "mennesker",
   "en kogle": "natur",
   "en flagstang": "mennesker",
   "et brolagt torv": "mennesker",
   "en gadelampe": "mennesker",
   "et busskur": "mennesker",
   "et spindelvæv": "natur",
   "mos": "natur",
   "en myretue": "natur",
   "en fuglerede": "natur",
   "et hegn": "mennesker"
  }
 },
 "G1-959": {
  "match|Hvad gør man der? Træk streger.": {
   "brandstationen #da1-om-brannstasjon": "Her holder brandbilerne klar.",
   "stationen #da1-om-station": "Her holder toget.",
   "rådhuset #da1-om-raadhus": "Her arbejder kommunen.",
   "genbrugspladsen #da1-om-genbrug": "Her sorterer vi store ting, vi ikke bruger mere.",
   "lægehuset #da1-om-legekontor": "Her undersøger lægen os.",
   "biblioteket #da1-om-bibliotek": "Her låner vi bøger.",
   "fodboldbanen #da1-om-idrettsplass": "Her træner vi og spiller kamp."
  },
  "ask|Hvor skal de hen? Sæt kryds.": {
   "»Jeg skal finde noget at læse i ferien.«": "biblioteket~brandstationen/fodboldbanen",
   "»Vi skal møde borgmesteren.«": "rådhuset~biblioteket/genbrugspladsen",
   "»Vi skal rejse til Odense. Vi har billetter.«": "stationen~lægehuset/rådhuset",
   "»Vi skal se, hvor stigevognen står.«": "brandstationen~fodboldbanen/stationen",
   "»Støvlerne er pakket. Jeg står på mål i dag.«": "fodboldbanen~lægehuset/stationen",
   "»Bilen er fuld af pap og gamle rør.«": "genbrugspladsen~biblioteket/brandstationen",
   "»Jeg har ondt i øret.«": "lægehuset~genbrugspladsen/rådhuset"
  },
  "fill|Hvad hedder stedet? Skriv.": {
   "#da1-om-legekontor0": "lægehuset",
   "#da1-om-idrettsplass": "fodboldbanen",
   "#da1-om-station0": "stationen",
   "#da1-om-raadhus0": "rådhuset",
   "#da1-om-bibliotek0": "biblioteket",
   "#da1-om-genbrug0": "genbrugspladsen",
   "#da1-om-brannstasjon0": "brandstationen"
  }
 },
 "G1-855": {
  "match|Hvem gør det? Træk streger.": {
   "bageren #occupations/baker": "laver dejen og bager den",
   "mølleren #da1-om-moelleren": "maler kornet til mel",
   "butiksassistenten #occupations/cashier": "tager imod betaling i butikken",
   "chaufføren #occupations/truck_driver": "kører brødet til butikken",
   "landmanden #occupations/farmer": "sår og høster rugen"
  },
  "ask|Læs, og sæt kryds.": {
   "Hvad blander bageren melet med?": "vand og surdej~halm og våde blade/jord og sand",
   "Hvorfor skal dejen i ovnen?": "Varmen gør den til brød.~Der bliver den ved med at være kold./Ovnen maler den til mel.",
   "Hvilken farve har et rugbrød?": "brun~grøn/hvid",
   "Hvad sker der, hvis rugen ikke gror på marken?": "Der bliver ikke noget mel.~Der bliver flere brød./Møllen maler bare lidt hurtigere."
  }
 },
 "G1-661": {
  "tf|Passer vi på stedet? Sæt ring om.": {
   "Vi sorterer affaldet. #da1-sk-sorterar": "ja",
   "Affald bliver smidt på græsset. #da1-sy6-dechetparc": "nej",
   "Vi holder bækken ren. #da1-sm-renbaek": "ja",
   "Grene bliver brækket af et træ. #da1-sm-knekkgrein": "nej",
   "Vi samler affald i en sæk. #da1-om-ruskpose": "ja",
   "Nogen maler på bænken. #da1-sm-tagging": "nej",
   "Vi vander en lille plante. #da1-sy1-arrose": "ja"
  },
  "sort|Hvor skal det hen? Sæt kryds.": {
   "æggeskaller #da1-om-eggeskall": "madaffald",
   "en tom sodavandsdåse #da1-ozg-daaseA-pant": "pant",
   "en papkasse #da1-op-lada": "pap",
   "en lille, tom vandflaske #da1-ozg-plastB-pant": "pant",
   "et æbleskrog #da1-om-epleskrott": "madaffald",
   "en tom flaske af glas #da1-ozg-glasA-pant": "pant",
   "en stor, tom flaske #da1-ozg-storC-pant": "pant"
  }
 },
 "G1-177": {
  "ask|Hvad viser kortet? Sæt kryds.": {
   "Du sejler fra Sjælland til Bornholm. Hvad sejler du på?": "havet~en sø/en å",
   "Hvilken ø ligger alene langt mod øst?": "Bornholm~Fyn/Sjælland",
   "Hvilket af stederne er en halvø og hænger sammen med Tyskland?": "Jylland~Fyn/Sjælland",
   "Hvilken dansk ø på kortet er størst?": "Sjælland~Bornholm/Fyn",
   "Hvilken ø ligger mellem Jylland og Sjælland?": "Fyn~Bornholm/Læsø"
  }
 },
 "G1-176": {
  "pick|Hvilket flag er dansk? Sæt kryds.": {
   " #da1-om-flIsland": "nej",
   " #da1-om-flNorge": "nej",
   " #da1-om-flSverige": "nej",
   " #da1-om-flDanmark": "JA",
   " #da1-om-flFinland": "nej"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad hedder det danske flag?": "Dannebrog~Danevirke/Danmarkskort",
   "Hvad hedder den danske konge?": "Frederik~Mads/Peter",
   "Hvad er der på det danske flag?": "et hvidt kors~en blå stjerne/en gul sol",
   "Hvad hedder den danske dronning?": "Mary~Maja/Sofie",
   "Hvor bor kongen og dronningen?": "på et slot~i et fyrtårn/i et sommerhus"
  },
  "match|Hvilket ord passer til billedet? Træk streger.": {
   "#da1-om-amalienborg": "Amalienborg",
   "#da1-om-kongekrone": "en krone",
   "#da1-om-svane": "en svane",
   "#da1-om-flDanmark": "Dannebrog"
  },
  "match|Hvad er det? Træk streger.": {
   "Amalienborg #da1-om-amalienborg": "kongens og dronningens slot",
   "Dannebrog #da1-om-flDanmark": "det danske flag",
   "en krone #da1-om-kongekrone": "et tegn på kongen og kongehuset",
   "en svane #da1-om-svane": "Danmarks nationalfugl"
  }
 }
};
const PLACE = {"G1-754":{"traeer":{"rod":[54,220.3],"krone":[42,36.3],"stamme":[54,146.3],"gren":[252,64.3]}},"G1-769":{"svamp":{"lameller":[346,124.3],"hat":[82,50.3],"stok":[92,142.3],"tråde i jorden":[350,210.3],"tråde":[350,210.3]}},"G1-065":{"krop":{"halsen":[306,33.88],"albuen":[344,139.88],"knæet":[104,171.88],"anklen":[340,217.88],"håndleddet":[62,53.88],"skulderen":[112,51.88]}},"G1-068":{"delene":{"sneglehus":[380,57.14],"fod":[380,207.14],"følehorn":[40,57.14],"skjold":[40,207.14],"ben":[380,67.14]}},"G1-771":{"tallerken":{"kylling #da1-oy4-poulet":[330,67],"pasta #At the Supermarket/pasta":[376,153],"broccoli #vegetables/broccoli":[284,153],"kål #vegetables/cabbage":[284,153],"ris #schale-reis":[376,153],"bønner #da1-ox2-bonor":[330,67],"tomat #vegetables/tomato":[284,153],"gulerod #vegetables/carrot":[284,153],"fisk #torsk":[330,67],"linser #da1-ox2-linser":[330,67],"kartoffel #vegetables/potato":[376,153],"æg #breakfast/boiled_egg":[330,67]}},"G2-681":{"bana":{"Du bremser og stopper.":[368,46.16],"Du kører uden om keglerne.":[224,152.16],"Du venter på din tur.":[92,220.16],"Du drejer i svinget.":[588,156.16],"Du er i mål.":[104,98.16],"Du kører lige ud på det smalle stykke.":[420,152.16]}},"G1-022":{"kok":{"vandspand":[252,219.72],"vaskebalje":[520,157.72],"lokum":[624,43.72],"slagbænk":[350,103.72],"komfur":[152,77.72],"petroleumslampe":[272,103.72]}},"G1-766":{"aarshjul":{"Sankt Hans":[363.6,277],"Fastelavn":[421.9,59.5],"Jul":[296.4,25.799999999999997],"Påske":[460,151.4],"Allehelgen":[238.1,59.5],"Høstgudstjeneste":[204.4,185],"Helligtrekonger":[363.6,25.799999999999997]}},"G1-046":{"kirken udefra":{"uret":[92,66.3],"tårnet":[92,124.3],"kirkegården":[548,136.3],"korset":[226,24.3],"vinduet":[340,220.3],"våbenhuset":[196,230.3]},"kirken indefra":{"døbefonten":[204,122.3],"kirkeskibet":[308,52.3],"alteret":[250,124.3],"orglet":[58,42.3],"bænkene":[336,238.3],"prædikestolen":[500,102.3]}},"G1-177":{"danmarkskort":{"Jylland":[100,197],"Sjælland":[236,273],"Fyn":[147,280],"Bornholm":[415,265]}}};
const SEQ = {
 "G1-042": {
  "uldundertøj #da1-om-kerrasto < striktrøje #da1-ow-stickad": 1,
  "uldundertøj #da1-om-kerrasto < regntøj #da1-ow-regnstall": 1,
  "striktrøje #da1-ow-stickad < regntøj #da1-ow-regnstall": 1,
  "undertrøje #da1-ow-linne < hættetrøje #clothing/hoodie": 1,
  "undertrøje #da1-ow-linne < flyverdragt #da1-ozg-flyverdragt": 1,
  "hættetrøje #clothing/hoodie < flyverdragt #da1-ozg-flyverdragt": 1,
  "uldundertøj #da1-om-kerrasto < hættetrøje #clothing/hoodie": 1,
  "hættetrøje #clothing/hoodie < regntøj #da1-ow-regnstall": 1,
  "undertrøje #da1-ow-linne < striktrøje #da1-ow-stickad": 1,
  "undertrøje #da1-ow-linne < vinterjakke #clothing/coat": 1,
  "striktrøje #da1-ow-stickad < vinterjakke #clothing/coat": 1,
  "uldundertøj #da1-om-kerrasto < flyverdragt #da1-ozg-flyverdragt": 1,
  "striktrøje #da1-ow-stickad < flyverdragt #da1-ozg-flyverdragt": 1
 },
 "G1-629": {
  "Jeg lægger en bamse i kassen. #toys/teddy_bear < Jeg lukker klappen og kigger. #da1-sw-lada0": 1,
  "Jeg lægger en bamse i kassen. #toys/teddy_bear < Jeg åbner klappen og kigger igen. #da1-sw-lada1": 1,
  "Jeg lægger en bamse i kassen. #toys/teddy_bear < Jeg tegner det, jeg så. #classroom/pencil": 1,
  "Jeg lukker klappen og kigger. #da1-sw-lada0 < Jeg åbner klappen og kigger igen. #da1-sw-lada1": 1,
  "Jeg lukker klappen og kigger. #da1-sw-lada0 < Jeg tegner det, jeg så. #classroom/pencil": 1,
  "Jeg åbner klappen og kigger igen. #da1-sw-lada1 < Jeg tegner det, jeg så. #classroom/pencil": 1,
  "Jeg lægger en bold i kassen. #toys/ball < Klappen er lukket. Alt er mørkt. #da1-sw-lada0": 1,
  "Jeg lægger en bold i kassen. #toys/ball < Jeg åbner. Nu ser jeg bolden. #da1-sw-lada1": 1,
  "Jeg lægger en bold i kassen. #toys/ball < Jeg tegner bolden. #classroom/pencil": 1,
  "Klappen er lukket. Alt er mørkt. #da1-sw-lada0 < Jeg åbner. Nu ser jeg bolden. #da1-sw-lada1": 1,
  "Klappen er lukket. Alt er mørkt. #da1-sw-lada0 < Jeg tegner bolden. #classroom/pencil": 1,
  "Jeg åbner. Nu ser jeg bolden. #da1-sw-lada1 < Jeg tegner bolden. #classroom/pencil": 1
 },
 "G1-628": {
  "En voksen laver et hul i bunden. #da1-om-bt1 < Jeg stikker snoren igennem og binder en knude. #da1-om-bt2": 1,
  "En voksen laver et hul i bunden. #da1-om-bt1 < Vi taler og lytter på skift. #da1-sm-purkkipuhe": 1,
  "Jeg stikker snoren igennem og binder en knude. #da1-om-bt2 < Vi taler og lytter på skift. #da1-sm-purkkipuhe": 1,
  "Vi finder to bægre og en snor. #da1-om-kaksimukia < Vi binder snoren til bægrene. #da1-om-bt2": 1,
  "Vi finder to bægre og en snor. #da1-om-kaksimukia < Vi prøver telefonen. #da1-sm-purkkipuhe": 1,
  "Vi binder snoren til bægrene. #da1-om-bt2 < Vi prøver telefonen. #da1-sm-purkkipuhe": 1
 },
 "G1-012": {
  "Vi drikker dåsen tom. #da1-ow-tomburk < Vi lægger den i automaten. #pantautomat": 1,
  "Vi drikker dåsen tom. #da1-ow-tomburk < Den bliver til en ny dåse. #da1-ow-laskburk": 1,
  "Vi lægger den i automaten. #pantautomat < Den bliver til en ny dåse. #da1-ow-laskburk": 1,
  "Vi drikker dåsen tom. #da1-ow-tomburk < En lastbil henter dåserne. #da1-ow-lastbil": 1,
  "Vi drikker dåsen tom. #da1-ow-tomburk < Metallet bliver smeltet. #da1-ow-smaltugn": 1,
  "Vi lægger den i automaten. #pantautomat < En lastbil henter dåserne. #da1-ow-lastbil": 1,
  "Vi lægger den i automaten. #pantautomat < Metallet bliver smeltet. #da1-ow-smaltugn": 1,
  "En lastbil henter dåserne. #da1-ow-lastbil < Metallet bliver smeltet. #da1-ow-smaltugn": 1,
  "En lastbil henter dåserne. #da1-ow-lastbil < Den bliver til en ny dåse. #da1-ow-laskburk": 1,
  "Metallet bliver smeltet. #da1-ow-smaltugn < Den bliver til en ny dåse. #da1-ow-laskburk": 1
 },
 "G1-765": {
  "Erantis blomstrer i februar. #da1-om-erantis < Bøgen får blade i maj. #buchenzweig": 1,
  "Erantis blomstrer i februar. #da1-om-erantis < Vi ser på sankthansbålet i juni. #sankthans-baal": 1,
  "Bøgen får blade i maj. #buchenzweig < Vi ser på sankthansbålet i juni. #sankthans-baal": 1,
  "Vintergækken blomstrer. #schneegloeckchen < Anemonen blomstrer i skoven. #vitsippa": 1,
  "Vintergækken blomstrer. #schneegloeckchen < Bøgen har fået blade. #buchenzweig": 1,
  "Anemonen blomstrer i skoven. #vitsippa < Bøgen har fået blade. #buchenzweig": 1
 },
 "G1-955": {
  "Jeg laver et hul i jorden. #da1-ow-sa1 < Jeg lægger frøene i hullet. #da1-ow-sa2": 1,
  "Jeg laver et hul i jorden. #da1-ow-sa1 < Jeg dækker frøene med jord. #da1-ow-sa3": 1,
  "Jeg lægger frøene i hullet. #da1-ow-sa2 < Jeg dækker frøene med jord. #da1-ow-sa3": 1,
  "Jeg laver et hul. #da1-ow-sa1 < Jeg sætter planten i hullet. #da1-om-istutus": 1,
  "Jeg laver et hul. #da1-ow-sa1 < Jeg trykker jorden fast. #da1-om-painallus": 1,
  "Jeg sætter planten i hullet. #da1-om-istutus < Jeg trykker jorden fast. #da1-om-painallus": 1,
  "Jeg lægger en ært i jorden. #da1-om-hernemaa < Ærten spirer. #da1-om-herneitaa": 1,
  "Jeg lægger en ært i jorden. #da1-om-hernemaa < Planten kommer op af jorden. #da1-om-hernetaimi": 1,
  "Ærten spirer. #da1-om-herneitaa < Planten kommer op af jorden. #da1-om-hernetaimi": 1,
  "Jeg fylder vandkanden. #da1-om-kannuhana < Jeg vander frøene. #da1-ow-sa4": 1,
  "Jeg fylder vandkanden. #da1-om-kannuhana < Jeg stiller kanden på plads. #da1-om-kannuhylly": 1,
  "Jeg vander frøene. #da1-ow-sa4 < Jeg stiller kanden på plads. #da1-om-kannuhylly": 1,
  "Jeg kommer jord i potten. #da1-om-multaruukku < Jeg sår frøene. #da1-om-siemenruukku": 1,
  "Jeg kommer jord i potten. #da1-om-multaruukku < Der vokser en plante i potten. #da1-om-taimiruukku": 1,
  "Jeg sår frøene. #da1-om-siemenruukku < Der vokser en plante i potten. #da1-om-taimiruukku": 1,
  "Jeg lægger en ært i jorden. #da1-om-hernemaa < Der kommer bælge med ærter. #da1-om-hernepalko": 1,
  "Ærten spirer. #da1-om-herneitaa < Der kommer bælge med ærter. #da1-om-hernepalko": 1,
  "Planten kommer op af jorden. #da1-om-hernetaimi < Der kommer bælge med ærter. #da1-om-hernepalko": 1,
  "Jeg laver et hul i jorden. #da1-ow-sa1 < Radiserne er klar. #da1-ow-sa5": 1,
  "Jeg lægger frøene i hullet. #da1-ow-sa2 < Radiserne er klar. #da1-ow-sa5": 1,
  "Jeg dækker frøene med jord. #da1-ow-sa3 < Radiserne er klar. #da1-ow-sa5": 1,
  "Jeg laver et hul i jorden. #da1-ow-sa1 < De små planter kommer op. #da1-om-taimirivi": 1,
  "Jeg lægger frøene i hullet. #da1-ow-sa2 < De små planter kommer op. #da1-om-taimirivi": 1,
  "Jeg dækker frøene med jord. #da1-ow-sa3 < De små planter kommer op. #da1-om-taimirivi": 1,
  "De små planter kommer op. #da1-om-taimirivi < Radiserne er klar. #da1-ow-sa5": 1,
  "Jeg lægger en ært i jorden. #da1-om-hernemaa < Planten blomstrer. #da1-om-hernekukka": 1,
  "Ærten spirer. #da1-om-herneitaa < Planten blomstrer. #da1-om-hernekukka": 1,
  "Planten kommer op af jorden. #da1-om-hernetaimi < Planten blomstrer. #da1-om-hernekukka": 1,
  "Planten blomstrer. #da1-om-hernekukka < Der kommer bælge med ærter. #da1-om-hernepalko": 1
 },
 "G1-973": {
  "Jeg vasker hænder. #da1-sk-tvatta < Jeg åbner min madkasse med rene hænder. #da1-ow-matlada": 1,
  "Jeg vasker hænder. #da1-sk-tvatta < Jeg sidder og spiser. #da1-sp-lunch": 1,
  "Jeg vasker hænder. #da1-sk-tvatta < Jeg pakker madkassen væk. #da1-ow-ryggsack": 1,
  "Jeg åbner min madkasse med rene hænder. #da1-ow-matlada < Jeg sidder og spiser. #da1-sp-lunch": 1,
  "Jeg åbner min madkasse med rene hænder. #da1-ow-matlada < Jeg pakker madkassen væk. #da1-ow-ryggsack": 1,
  "Jeg sidder og spiser. #da1-sp-lunch < Jeg pakker madkassen væk. #da1-ow-ryggsack": 1
 },
 "G1-836": {
  "Børnene skændes om gyngen. #da1-sk-b1 < De stopper. #da1-sk-b2": 1,
  "Børnene skændes om gyngen. #da1-sk-b1 < De taler om det. #da1-sk-b3": 1,
  "Børnene skændes om gyngen. #da1-sk-b1 < De gynger på skift. #da1-sk-b6": 1,
  "De stopper. #da1-sk-b2 < De taler om det. #da1-sk-b3": 1,
  "De stopper. #da1-sk-b2 < De gynger på skift. #da1-sk-b6": 1,
  "De taler om det. #da1-sk-b3 < De gynger på skift. #da1-sk-b6": 1
 },
 "G2-681": {
  "Tag hjelmen på, og spænd remmen. < Prøv bremsen med hjelmen på.": 1,
  "Tag hjelmen på, og spænd remmen. < Bremsen virker. Stil dig i kø, og vent på din tur.": 1,
  "Tag hjelmen på, og spænd remmen. < Kør banen igennem.": 1,
  "Tag hjelmen på, og spænd remmen. < Brems, og stop ved linjen.": 1,
  "Prøv bremsen med hjelmen på. < Bremsen virker. Stil dig i kø, og vent på din tur.": 1,
  "Prøv bremsen med hjelmen på. < Kør banen igennem.": 1,
  "Prøv bremsen med hjelmen på. < Brems, og stop ved linjen.": 1,
  "Bremsen virker. Stil dig i kø, og vent på din tur. < Kør banen igennem.": 1,
  "Bremsen virker. Stil dig i kø, og vent på din tur. < Brems, og stop ved linjen.": 1,
  "Kør banen igennem. < Brems, og stop ved linjen.": 1
 },
 "G1-950": {
  "Jeg går et sikkert sted hen og ringer 1-1-2. < Jeg siger, hvad der er sket, og hvor jeg er.": 1,
  "Jeg går et sikkert sted hen og ringer 1-1-2. < Jeg svarer på spørgsmål og gør, som de siger.": 1,
  "Jeg går et sikkert sted hen og ringer 1-1-2. < Jeg lægger på, når jeg får lov.": 1,
  "Jeg siger, hvad der er sket, og hvor jeg er. < Jeg svarer på spørgsmål og gør, som de siger.": 1,
  "Jeg siger, hvad der er sket, og hvor jeg er. < Jeg lægger på, når jeg får lov.": 1,
  "Jeg svarer på spørgsmål og gør, som de siger. < Jeg lægger på, når jeg får lov.": 1
 },
 "G1-756": {
  "Ella bliver født. #da1-sy6-age-bebe < Ella går i børnehave. #da1-sp-forskola": 1,
  "Ella bliver født. #da1-sy6-age-bebe < Ella begynder i skole. #da1-sm-skolestart": 1,
  "Ella går i børnehave. #da1-sp-forskola < Ella begynder i skole. #da1-sm-skolestart": 1,
  "Ida kravler. #da1-sy6-age-quatrepattes < Ida lærer at gå. #da1-sy6-age-marche": 1,
  "Ida kravler. #da1-sy6-age-quatrepattes < Ida lærer at cykle. #da1-sk-cyklar": 1,
  "Ida lærer at gå. #da1-sy6-age-marche < Ida lærer at cykle. #da1-sk-cyklar": 1,
  "Ella bliver født. #da1-sy6-age-bebe < Ella kravler. #da1-sy6-age-quatrepattes": 1,
  "Ella bliver født. #da1-sy6-age-bebe < Ella lærer at gå. #da1-sy6-age-marche": 1,
  "Ella kravler. #da1-sy6-age-quatrepattes < Ella lærer at gå. #da1-sy6-age-marche": 1,
  "Ella kravler. #da1-sy6-age-quatrepattes < Ella går i børnehave. #da1-sp-forskola": 1,
  "Ella kravler. #da1-sy6-age-quatrepattes < Ella begynder i skole. #da1-sm-skolestart": 1,
  "Ella lærer at gå. #da1-sy6-age-marche < Ella går i børnehave. #da1-sp-forskola": 1,
  "Ella lærer at gå. #da1-sy6-age-marche < Ella begynder i skole. #da1-sm-skolestart": 1,
  "Ida bliver født. #da1-sy6-age-bebe < Ida lærer at gå. #da1-sy6-age-marche": 1,
  "Ida bliver født. #da1-sy6-age-bebe < Ida begynder i børnehave. #da1-sp-forskola": 1,
  "Ida bliver født. #da1-sy6-age-bebe < Ida begynder i 0. klasse. #da1-sm-skolestart": 1,
  "Ida bliver født. #da1-sy6-age-bebe < Ida går i 1. klasse og læser for en ven. #da1-sm-lesesammen": 1,
  "Ida lærer at gå. #da1-sy6-age-marche < Ida begynder i børnehave. #da1-sp-forskola": 1,
  "Ida lærer at gå. #da1-sy6-age-marche < Ida begynder i 0. klasse. #da1-sm-skolestart": 1,
  "Ida lærer at gå. #da1-sy6-age-marche < Ida går i 1. klasse og læser for en ven. #da1-sm-lesesammen": 1,
  "Ida begynder i børnehave. #da1-sp-forskola < Ida begynder i 0. klasse. #da1-sm-skolestart": 1,
  "Ida begynder i børnehave. #da1-sp-forskola < Ida går i 1. klasse og læser for en ven. #da1-sm-lesesammen": 1,
  "Ida begynder i 0. klasse. #da1-sm-skolestart < Ida går i 1. klasse og læser for en ven. #da1-sm-lesesammen": 1,
  "Ella lærte at gå, da hun var 1 år. #da1-sy6-age-marche < Hun begyndte i børnehave, da hun var 3 år. #da1-sp-forskola": 1,
  "Ella lærte at gå, da hun var 1 år. #da1-sy6-age-marche < Hun fik en lillebror, da hun var 4 år. #da1-sy6-age-bebe": 1,
  "Ella lærte at gå, da hun var 1 år. #da1-sy6-age-marche < Hun lærte at cykle, da hun var 5 år. #da1-sk-cyklar": 1,
  "Ella lærte at gå, da hun var 1 år. #da1-sy6-age-marche < Hun begyndte i skole, da hun var 6 år. #da1-sm-skolestart": 1,
  "Hun begyndte i børnehave, da hun var 3 år. #da1-sp-forskola < Hun fik en lillebror, da hun var 4 år. #da1-sy6-age-bebe": 1,
  "Hun begyndte i børnehave, da hun var 3 år. #da1-sp-forskola < Hun lærte at cykle, da hun var 5 år. #da1-sk-cyklar": 1,
  "Hun begyndte i børnehave, da hun var 3 år. #da1-sp-forskola < Hun begyndte i skole, da hun var 6 år. #da1-sm-skolestart": 1,
  "Hun fik en lillebror, da hun var 4 år. #da1-sy6-age-bebe < Hun lærte at cykle, da hun var 5 år. #da1-sk-cyklar": 1,
  "Hun fik en lillebror, da hun var 4 år. #da1-sy6-age-bebe < Hun begyndte i skole, da hun var 6 år. #da1-sm-skolestart": 1,
  "Hun lærte at cykle, da hun var 5 år. #da1-sk-cyklar < Hun begyndte i skole, da hun var 6 år. #da1-sm-skolestart": 1,
  "Ida lærte at gå, da hun var 1 år. #da1-sy6-age-marche < Hun fik en lillesøster, da hun var 2 år. #da1-sy6-age-bebe": 1,
  "Ida lærte at gå, da hun var 1 år. #da1-sy6-age-marche < Hun begyndte i børnehave, da hun var 3 år. #da1-sp-forskola": 1,
  "Ida lærte at gå, da hun var 1 år. #da1-sy6-age-marche < Hun lærte at cykle, da hun var 5 år. #da1-sk-cyklar": 1,
  "Ida lærte at gå, da hun var 1 år. #da1-sy6-age-marche < Hun begyndte i skole, da hun var 6 år. #da1-sm-skolestart": 1,
  "Hun fik en lillesøster, da hun var 2 år. #da1-sy6-age-bebe < Hun begyndte i børnehave, da hun var 3 år. #da1-sp-forskola": 1,
  "Hun fik en lillesøster, da hun var 2 år. #da1-sy6-age-bebe < Hun lærte at cykle, da hun var 5 år. #da1-sk-cyklar": 1,
  "Hun fik en lillesøster, da hun var 2 år. #da1-sy6-age-bebe < Hun begyndte i skole, da hun var 6 år. #da1-sm-skolestart": 1
 },
 "G1-766": {
  "Allehelgen #da1-ow-ljusgrav < Jul #da1-om-juletre": 1,
  "Allehelgen #da1-ow-ljusgrav < Fastelavn #toendeslagning": 1,
  "Allehelgen #da1-ow-ljusgrav < Påske #easter/egg": 1,
  "Allehelgen #da1-ow-ljusgrav < Sankt Hans #sankthans-baal": 1,
  "Jul #da1-om-juletre < Fastelavn #toendeslagning": 1,
  "Jul #da1-om-juletre < Påske #easter/egg": 1,
  "Jul #da1-om-juletre < Sankt Hans #sankthans-baal": 1,
  "Fastelavn #toendeslagning < Påske #easter/egg": 1,
  "Fastelavn #toendeslagning < Sankt Hans #sankthans-baal": 1,
  "Påske #easter/egg < Sankt Hans #sankthans-baal": 1,
  "Høstgudstjeneste #roggen < Allehelgen #da1-ow-ljusgrav": 1,
  "Høstgudstjeneste #roggen < Jul #da1-om-juletre": 1,
  "Høstgudstjeneste #roggen < Påske #easter/egg": 1,
  "Høstgudstjeneste #roggen < Sankt Hans #sankthans-baal": 1,
  "Jul #da1-om-juletre < Helligtrekonger #jul-visemannen": 1,
  "Helligtrekonger #jul-visemannen < Fastelavn #toendeslagning": 1,
  "Helligtrekonger #jul-visemannen < Påske #easter/egg": 1,
  "Helligtrekonger #jul-visemannen < Sankt Hans #sankthans-baal": 1,
  "Høstgudstjeneste #roggen < Fastelavn #toendeslagning": 1,
  "Høstgudstjeneste #roggen < Helligtrekonger #jul-visemannen": 1,
  "Allehelgen #da1-ow-ljusgrav < Helligtrekonger #jul-visemannen": 1
 },
 "G1-180": {
  "Morten deler sin kappe med en tigger. #da1-sm-morten1 < Morten gemmer sig hos gæssene. #da1-sm-morten3": 1,
  "Morten deler sin kappe med en tigger. #da1-sm-morten1 < Morten bliver biskop. #da1-sm-morten5": 1,
  "Morten gemmer sig hos gæssene. #da1-sm-morten3 < Morten bliver biskop. #da1-sm-morten5": 1,
  "Morten deler sin kappe med en tigger. #da1-sm-morten1 < Folk vil have ham til biskop. #da1-sm-morten2": 1,
  "Folk vil have ham til biskop. #da1-sm-morten2 < Morten gemmer sig hos gæssene. #da1-sm-morten3": 1,
  "Folk vil have ham til biskop. #da1-sm-morten2 < Gæssene skræpper, og folk finder ham. #da1-sm-morten4": 1,
  "Folk vil have ham til biskop. #da1-sm-morten2 < Morten bliver biskop. #da1-sm-morten5": 1,
  "Gæssene skræpper, og folk finder ham. #da1-sm-morten4 < Morten bliver biskop. #da1-sm-morten5": 1,
  "Morten deler sin kappe med en tigger. #da1-sm-morten1 < Gæssene skræpper, og folk finder ham. #da1-sm-morten4": 1,
  "Morten gemmer sig hos gæssene. #da1-sm-morten3 < Gæssene skræpper, og folk finder ham. #da1-sm-morten4": 1
 },
 "G1-776": {
  "En engel kommer til Maria. #jul-angel < Maria og Josef rejser til Betlehem. #jul-resan": 1,
  "En engel kommer til Maria. #jul-angel < Jesus bliver født og ligger i en krybbe. #jul-stall": 1,
  "Maria og Josef rejser til Betlehem. #jul-resan < Jesus bliver født og ligger i en krybbe. #jul-stall": 1,
  "Maria og Josef rejser til Betlehem. #jul-resan < De vise mænd følger stjernen. #jul-visemannen": 1,
  "Jesus bliver født og ligger i en krybbe. #jul-stall < De vise mænd følger stjernen. #jul-visemannen": 1,
  "En engel kommer til Maria. #jul-angel < Hyrderne hører nyheden. #jul-herdar": 1,
  "Jesus bliver født og ligger i en krybbe. #jul-stall < Hyrderne hører nyheden. #jul-herdar": 1,
  "Maria og Josef rejser til Betlehem. #jul-resan < Hyrderne hører nyheden. #jul-herdar": 1,
  "En engel kommer til Maria. #jul-angel < De vise mænd følger stjernen. #jul-visemannen": 1,
  "Hyrderne hører nyheden. #jul-herdar < De vise mænd følger stjernen. #jul-visemannen": 1,
  "En engel kommer til Maria. < Maria og Josef rejser.": 1,
  "En engel kommer til Maria. < Der er ikke plads på herberget.": 1,
  "En engel kommer til Maria. < Jesus bliver født.": 1,
  "En engel kommer til Maria. < Hyrderne hører nyheden.": 1,
  "En engel kommer til Maria. < De vise mænd kommer med gaver.": 1,
  "Maria og Josef rejser. < Der er ikke plads på herberget.": 1,
  "Maria og Josef rejser. < Jesus bliver født.": 1,
  "Maria og Josef rejser. < Hyrderne hører nyheden.": 1,
  "Maria og Josef rejser. < De vise mænd kommer med gaver.": 1,
  "Der er ikke plads på herberget. < Jesus bliver født.": 1,
  "Der er ikke plads på herberget. < Hyrderne hører nyheden.": 1,
  "Der er ikke plads på herberget. < De vise mænd kommer med gaver.": 1,
  "Jesus bliver født. < Hyrderne hører nyheden.": 1,
  "Jesus bliver født. < De vise mænd kommer med gaver.": 1,
  "Hyrderne hører nyheden. < De vise mænd kommer med gaver.": 1
 },
 "G1-179": {
  "lys og mørke #da1-sm-dag1 < himlen #da1-sm-dag2": 1,
  "lys og mørke #da1-sm-dag1 < jord, hav og planter #da1-sm-dag3": 1,
  "lys og mørke #da1-sm-dag1 < sol, måne og stjerner #da1-sm-dag4": 1,
  "lys og mørke #da1-sm-dag1 < fisk og fugle #da1-sm-dag5": 1,
  "lys og mørke #da1-sm-dag1 < dyr og mennesker #da1-sm-dag6": 1,
  "lys og mørke #da1-sm-dag1 < Gud hviler. #da1-sm-dag7": 1,
  "himlen #da1-sm-dag2 < jord, hav og planter #da1-sm-dag3": 1,
  "himlen #da1-sm-dag2 < sol, måne og stjerner #da1-sm-dag4": 1,
  "himlen #da1-sm-dag2 < fisk og fugle #da1-sm-dag5": 1,
  "himlen #da1-sm-dag2 < dyr og mennesker #da1-sm-dag6": 1,
  "himlen #da1-sm-dag2 < Gud hviler. #da1-sm-dag7": 1,
  "jord, hav og planter #da1-sm-dag3 < sol, måne og stjerner #da1-sm-dag4": 1,
  "jord, hav og planter #da1-sm-dag3 < fisk og fugle #da1-sm-dag5": 1,
  "jord, hav og planter #da1-sm-dag3 < dyr og mennesker #da1-sm-dag6": 1,
  "jord, hav og planter #da1-sm-dag3 < Gud hviler. #da1-sm-dag7": 1,
  "sol, måne og stjerner #da1-sm-dag4 < fisk og fugle #da1-sm-dag5": 1,
  "sol, måne og stjerner #da1-sm-dag4 < dyr og mennesker #da1-sm-dag6": 1,
  "sol, måne og stjerner #da1-sm-dag4 < Gud hviler. #da1-sm-dag7": 1,
  "fisk og fugle #da1-sm-dag5 < dyr og mennesker #da1-sm-dag6": 1,
  "fisk og fugle #da1-sm-dag5 < Gud hviler. #da1-sm-dag7": 1,
  "dyr og mennesker #da1-sm-dag6 < Gud hviler. #da1-sm-dag7": 1
 },
 "G1-981": {
  "Noa bygger en ark. #bibel-noa-1 < Dyrene kommer to og to. #bibel-noa-2": 1,
  "Noa bygger en ark. #bibel-noa-1 < Duen kommer med et olivenblad, og regnbuen ses. #bibel-noa-4": 1,
  "Dyrene kommer to og to. #bibel-noa-2 < Duen kommer med et olivenblad, og regnbuen ses. #bibel-noa-4": 1,
  "Noa bygger en ark. #bibel-noa-1 < Det regner og regner. #bibel-noa-3": 1,
  "Det regner og regner. #bibel-noa-3 < Duen kommer med et olivenblad, og regnbuen ses. #bibel-noa-4": 1,
  "Dyrene kommer to og to. #bibel-noa-2 < Det regner og regner. #bibel-noa-3": 1,
  "Noa får besked på at bygge. < Noa bygger en ark.": 1,
  "Noa får besked på at bygge. < Dyrene kommer to og to.": 1,
  "Noa får besked på at bygge. < Det regner og regner.": 1,
  "Noa får besked på at bygge. < Duen kommer med et olivenblad.": 1,
  "Noa får besked på at bygge. < Regnbuen ses på himlen.": 1,
  "Noa bygger en ark. < Dyrene kommer to og to.": 1,
  "Noa bygger en ark. < Det regner og regner.": 1,
  "Noa bygger en ark. < Duen kommer med et olivenblad.": 1,
  "Noa bygger en ark. < Regnbuen ses på himlen.": 1,
  "Dyrene kommer to og to. < Det regner og regner.": 1,
  "Dyrene kommer to og to. < Duen kommer med et olivenblad.": 1,
  "Dyrene kommer to og to. < Regnbuen ses på himlen.": 1,
  "Det regner og regner. < Duen kommer med et olivenblad.": 1,
  "Det regner og regner. < Regnbuen ses på himlen.": 1,
  "Duen kommer med et olivenblad. < Regnbuen ses på himlen.": 1
 },
 "G1-178": {
  "David passer får. #da1-sm-david1 < David finder fem glatte sten. #da1-sm-david3": 1,
  "David passer får. #da1-sm-david1 < Goliat falder, og David har vundet. #da1-sm-david5": 1,
  "David finder fem glatte sten. #da1-sm-david3 < Goliat falder, og David har vundet. #da1-sm-david5": 1,
  "Goliat råber ad alle. #da1-sm-david2 < David finder fem glatte sten. #da1-sm-david3": 1,
  "Goliat råber ad alle. #da1-sm-david2 < David svinger sin slynge. #da1-sm-david4": 1,
  "David finder fem glatte sten. #da1-sm-david3 < David svinger sin slynge. #da1-sm-david4": 1,
  "David passer får. #da1-sm-david1 < Goliat råber ad alle. #da1-sm-david2": 1,
  "Goliat råber ad alle. #da1-sm-david2 < Goliat falder, og David har vundet. #da1-sm-david5": 1,
  "David svinger sin slynge. #da1-sm-david4 < Goliat falder, og David har vundet. #da1-sm-david5": 1,
  "David passer får. #da1-sm-david1 < David svinger sin slynge. #da1-sm-david4": 1
 },
 "G1-982": {
  "Han ser, at ét får mangler. #da1-sm-sau2 < Han leder, til han finder det. #da1-sm-sau3": 1,
  "Han ser, at ét får mangler. #da1-sm-sau2 < Han bærer det hjem og er glad. #da1-sm-sau4": 1,
  "Han leder, til han finder det. #da1-sm-sau3 < Han bærer det hjem og er glad. #da1-sm-sau4": 1,
  "Hyrden har hundrede får. #da1-sm-sau1 < Han ser, at ét får mangler. #da1-sm-sau2": 1,
  "Hyrden har hundrede får. #da1-sm-sau1 < Han leder, til han finder det. #da1-sm-sau3": 1,
  "Hyrden har hundrede får. #da1-sm-sau1 < Han bærer det hjem og er glad. #da1-sm-sau4": 1,
  "Hyrden har hundrede får. < Han ser, at ét får mangler.": 1,
  "Hyrden har hundrede får. < Han går ud for at lede.": 1,
  "Hyrden har hundrede får. < Han finder det mistede får.": 1,
  "Hyrden har hundrede får. < Han lægger det op på skuldrene.": 1,
  "Hyrden har hundrede får. < Han kommer hjem og er glad.": 1,
  "Han ser, at ét får mangler. < Han går ud for at lede.": 1,
  "Han ser, at ét får mangler. < Han finder det mistede får.": 1,
  "Han ser, at ét får mangler. < Han lægger det op på skuldrene.": 1,
  "Han ser, at ét får mangler. < Han kommer hjem og er glad.": 1,
  "Han går ud for at lede. < Han finder det mistede får.": 1,
  "Han går ud for at lede. < Han lægger det op på skuldrene.": 1,
  "Han går ud for at lede. < Han kommer hjem og er glad.": 1,
  "Han finder det mistede får. < Han lægger det op på skuldrene.": 1,
  "Han finder det mistede får. < Han kommer hjem og er glad.": 1,
  "Han lægger det op på skuldrene. < Han kommer hjem og er glad.": 1
 },
 "G1-651": {
  "Jeg siger højt: »Stop!« #da1-sk-villnej < Jeg går væk. #da1-sk-gaut": 1,
  "Jeg siger højt: »Stop!« #da1-sk-villnej < Jeg siger det til en voksen. #da1-sk-berattar": 1,
  "Jeg går væk. #da1-sk-gaut < Jeg siger det til en voksen. #da1-sk-berattar": 1,
  "Jeg siger: »Du må ikke tage et billede.« #da1-sk-villnej < Jeg går væk. #da1-sk-gaut": 1,
  "Jeg siger: »Du må ikke tage et billede.« #da1-sk-villnej < Jeg siger det til en voksen. #da1-sk-berattar": 1,
  "Jeg siger: »Nej.« #da1-sk-villnej < Jeg går væk. #da1-sk-gaut": 1,
  "Jeg siger: »Nej.« #da1-sk-villnej < Jeg siger det til en voksen. #da1-sk-berattar": 1,
  "Jeg siger: »Jeg vil ikke krammes.« #da1-sk-villnej < Jeg går væk. #da1-sk-gaut": 1,
  "Jeg siger: »Jeg vil ikke krammes.« #da1-sk-villnej < Jeg siger det til en voksen. #da1-sk-berattar": 1,
  "Jeg siger: »Nej, det vil jeg ikke.« #da1-sk-villnej < Jeg går væk. #da1-sk-gaut": 1,
  "Jeg siger: »Nej, det vil jeg ikke.« #da1-sk-villnej < Jeg siger det til en voksen. #da1-sk-berattar": 1
 },
 "G1-896": {
  "Jeg lægger skærmen. #da1-sk-sk2 < Jeg henter en voksen. #da1-sk-sk3": 1,
  "Jeg lægger skærmen. #da1-sk-sk2 < Vi taler om det. #da1-sk-sk4": 1,
  "Jeg henter en voksen. #da1-sk-sk3 < Vi taler om det. #da1-sk-sk4": 1,
  "Et uhyggeligt billede kommer frem. #da1-sk-sk1 < Jeg lægger skærmen. #da1-sk-sk2": 1,
  "Et uhyggeligt billede kommer frem. #da1-sk-sk1 < Jeg henter en voksen. #da1-sk-sk3": 1,
  "Et uhyggeligt billede kommer frem. #da1-sk-sk1 < Vi taler om det. #da1-sk-sk4": 1
 },
 "G1-024": {
  "Palmesøndag: Jesus rider ind i Jerusalem. #da1-sw-palmson < Skærtorsdag: Jesus spiser med sine venner. #da1-sw-maltiden": 1,
  "Palmesøndag: Jesus rider ind i Jerusalem. #da1-sw-palmson < Langfredag: Jesus dør på korset. #da1-sw-langfredag": 1,
  "Palmesøndag: Jesus rider ind i Jerusalem. #da1-sw-palmson < Påskedag: Graven er tom. #da1-sw-paskdagen": 1,
  "Skærtorsdag: Jesus spiser med sine venner. #da1-sw-maltiden < Langfredag: Jesus dør på korset. #da1-sw-langfredag": 1,
  "Skærtorsdag: Jesus spiser med sine venner. #da1-sw-maltiden < Påskedag: Graven er tom. #da1-sw-paskdagen": 1,
  "Langfredag: Jesus dør på korset. #da1-sw-langfredag < Påskedag: Graven er tom. #da1-sw-paskdagen": 1
 },
 "G1-855": {
  "høst #maehdrescher < mel #da1-om-jauhosakki": 1,
  "høst #maehdrescher < dej #da1-om-taikina": 1,
  "høst #maehdrescher < færdigt brød #da1-om-rugbroed": 1,
  "mel #da1-om-jauhosakki < dej #da1-om-taikina": 1,
  "mel #da1-om-jauhosakki < færdigt brød #da1-om-rugbroed": 1,
  "dej #da1-om-taikina < færdigt brød #da1-om-rugbroed": 1,
  "høst #maehdrescher < i ovnen #bakery/oven": 1,
  "mel #da1-om-jauhosakki < i ovnen #bakery/oven": 1,
  "i ovnen #bakery/oven < færdigt brød #da1-om-rugbroed": 1,
  "dej #da1-om-taikina < i ovnen #bakery/oven": 1,
  "Landmanden høster rugen. #maehdrescher < Møllen maler kornet til mel. #da1-om-jauhosakki": 1,
  "Landmanden høster rugen. #maehdrescher < Bageren laver dejen. #da1-om-taikina": 1,
  "Landmanden høster rugen. #maehdrescher < Brødet bliver bagt i ovnen. #bakery/oven": 1,
  "Landmanden høster rugen. #maehdrescher < Rugbrødet er færdigt. #da1-om-rugbroed": 1,
  "Møllen maler kornet til mel. #da1-om-jauhosakki < Bageren laver dejen. #da1-om-taikina": 1,
  "Møllen maler kornet til mel. #da1-om-jauhosakki < Brødet bliver bagt i ovnen. #bakery/oven": 1,
  "Møllen maler kornet til mel. #da1-om-jauhosakki < Rugbrødet er færdigt. #da1-om-rugbroed": 1,
  "Bageren laver dejen. #da1-om-taikina < Brødet bliver bagt i ovnen. #bakery/oven": 1,
  "Bageren laver dejen. #da1-om-taikina < Rugbrødet er færdigt. #da1-om-rugbroed": 1,
  "Brødet bliver bagt i ovnen. #bakery/oven < Rugbrødet er færdigt. #da1-om-rugbroed": 1,
  "Landmanden sår rug på marken. < Rugen gror og bliver moden.": 1,
  "Landmanden sår rug på marken. < Møllen maler kornet til mel.": 1,
  "Landmanden sår rug på marken. < Bageren bager brød af melet.": 1,
  "Landmanden sår rug på marken. < Chaufføren kører brødet til butikken.": 1,
  "Rugen gror og bliver moden. < Møllen maler kornet til mel.": 1,
  "Rugen gror og bliver moden. < Bageren bager brød af melet.": 1,
  "Rugen gror og bliver moden. < Chaufføren kører brødet til butikken.": 1,
  "Møllen maler kornet til mel. < Bageren bager brød af melet.": 1,
  "Møllen maler kornet til mel. < Chaufføren kører brødet til butikken.": 1,
  "Bageren bager brød af melet. < Chaufføren kører brødet til butikken.": 1
 }
};
module.exports = { FACTS, PLACE, SEQ };
