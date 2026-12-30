/**
 * _da-world-3n-facts.js: every closed item of batch da-world-3n (kind | heading => row => right~wrong/wrong), read one by one by the author on 30 December 2026
 * against da/world-3n/SOURCES.md; PLACE: where the thing lies in the drawing (looked at on the sheets); SEQ: what comes before what.
 */
'use strict';
const FACTS = {
 "G3-219": {
  "fill|Læs diagrammet.": {
   "Fra hvor mange bøger rullede bilen kortest?": "1 bog",
   "Hvor langt rullede bilen fra 2 bøger?": "110 cm|80 cm",
   "Fra hvor mange bøger rullede bilen længst?": "3 bøger",
   "Hvor langt rullede bilen fra 1 bog?": "50 cm|60 cm",
   "Fra hvor mange bøger rullede bilen 120 cm?": "2 bøger",
   "Hvor langt rullede bilen fra 3 bøger?": "160 cm",
   "Fra hvor mange bøger rullede bilen 140 cm?": "3 bøger"
  },
  "sort|Er forsøget retfærdigt? Sæt ring om svaret.": {
   "Vi noterer også det tal, der overrasker os.": "ja",
   "Første gang er på tæppe, anden gang på fliser.": "nej",
   "Vi slipper bilen uden at skubbe.": "ja",
   "Vi lægger målebåndet et nyt sted hver gang.": "nej",
   "Vi retter tallet, så det passer med vores gæt.": "nej",
   "Bilen kører på det samme gulv hver gang.": "ja",
   "Vi måler kun, når bilen kører langt.": "nej",
   "Vi måler altid fra enden af brættet.": "ja",
   "Vi giver bilen et lille skub nogle af gangene.": "nej",
   "Vi måler tre gange for hver højde.": "ja",
   "Vi skifter til en tungere bil undervejs.": "nej",
   "Vi bruger den samme bil hele tiden.": "ja"
  },
  "cell|Læs tabellen, og svar.": {
   "Fra hvilken højde rullede bilen længst? – svar": "3 bøger",
   "Hvilket tal ligger i midten for 2 bøger? – svar": "110 cm|100 cm",
   "Hvor meget længere er det end tallet i midten for 1 bog? – svar": "50 cm|90 cm",
   "Fra hvilken højde rullede bilen kortest? – svar": "1 bog",
   "Hvilket tal ligger i midten for 3 bøger? – svar": "140 cm|160 cm",
   "Hvor meget længere er det end tallet i midten for 2 bøger? – svar": "50 cm",
   "Fra hvilken højde rullede bilen 115 cm? – svar": "2 bøger",
   "Fra hvilken højde rullede bilen 135 cm? – svar": "3 bøger",
   "Hvilket tal ligger i midten for 1 bog? – svar": "40 cm",
   "Hvor meget kortere er det end tallet i midten for 2 bøger? – svar": "40 cm",
   "Fra hvilken højde rullede bilen 65 cm? – svar": "1 bog",
   "Hvor meget kortere er det end tallet i midten for 3 bøger? – svar": "40 cm"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Et retfærdigt forsøg ændrer så meget som muligt på én gang.": "forkert",
   "Resultatet kan være et andet, end vi forventede.": "rigtigt",
   "Vi måler flere gange, fordi en måling kan blive skæv.": "rigtigt",
   "En forventning er det, vi tror, der sker.": "rigtigt",
   "Vi skriver tallene ned med det samme.": "rigtigt",
   "Tallet i midten er det største af de tre.": "forkert",
   "Tre målinger af den samme højde giver altid tre ens tal.": "forkert",
   "Forsøget er mislykket, når forventningen ikke holder.": "forkert",
   "Vi ændrer højden og lader resten være ens.": "rigtigt",
   "Forventningen skriver vi bagefter.": "forkert"
  },
  "fill|Hvad viser diagrammet?": {
   "Det her underlag bremser bilen mest:": "tæppe|sand|græs|grus",
   "Så meget længere rullede bilen på det andet:": "70 cm|90 cm|100 cm|60 cm"
  }
 },
 "G3-719": {
  "match|Hvad sker der? Træk en streg.": {
   "Den kolde rude dugger.": "Vanddamp fortættes til dråber.",
   "En vandpyt ligger ude i frostvejr.": "Vandet fryser.",
   "Et vådt håndklæde hænger på snoren.": "Vandet fordamper.",
   "En isterning ligger på bordet.": "Det smelter.",
   "En snemand står i solen.": "Det smelter.",
   "En flaske vand ligger i fryseren.": "Vandet fryser.",
   "Dine briller dugger, når du går ind.": "Vanddamp fortættes til dråber.",
   "Det våde hår tørrer efter svømning.": "Vandet fordamper."
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Vasketøj tørrer bedst i et køleskab.": "forkert",
   "Vand skal koge for at fordampe.": "forkert",
   "Varme får is til at smelte.": "rigtigt",
   "En sky er lavet af røg.": "forkert",
   "Vand, der fordamper, holder op med at findes.": "forkert",
   "Vand, der er fordampet, er i luften.": "rigtigt",
   "Vasketøj tørrer hurtigere, når det blæser.": "rigtigt",
   "Vand fryser ved 0 °C.": "rigtigt",
   "Sne er et andet stof end vand.": "forkert",
   "Vand koger ved 100 °C.": "rigtigt",
   "Is smelter i en fryser.": "forkert",
   "Is og vand er det samme stof.": "rigtigt",
   "Dråberne på et koldt glas kommer ud gennem glasset.": "forkert",
   "Stearin kan smelte og blive hårdt igen.": "rigtigt",
   "Is flyder oven på vand.": "rigtigt",
   "Is synker til bunds i et glas vand.": "forkert",
   "Der er mere vand i isterningen, når den er smeltet.": "forkert",
   "Vasketøj kan også tørre udenfor i koldt vejr.": "rigtigt",
   "Duggen på græsset om morgenen er fortættet vanddamp.": "rigtigt",
   "Vanddamp er is i små stykker.": "forkert"
  },
  "fill|Skriv: smelter, fryser, fordamper eller fortættes.": {
   "Snemanden bliver til en pyt. Sneen …": "smelter",
   "Søen bliver hård om vinteren. Vandet …": "fryser",
   "Pytten forsvinder i solen. Vandet …": "fordamper",
   "Spejlet dugger efter badet. Dampen …": "fortættes",
   "Det våde hår bliver tørt. Vandet …": "fordamper",
   "Smørret flyder i den varme gryde. Det …": "smelter",
   "Vand bliver til is. Det …": "fryser",
   "Et koldt glas får dråber udenpå. Dampen …": "fortættes"
  },
  "ask|Tænk dig godt om. Sæt kryds.": {
   "Hvorfor bliver der strøet salt på vejen, før det bliver frost?": "for at det ikke skal fryse til~for at asfalten ikke smelter/for at vandet skal fordampe",
   "Hvad er »skyen« over en gryde med kogende vand?": "små dråber af vand~luft, der er blevet varm/røg fra gryden",
   "Hvad er det modsatte af at smelte?": "at fryse~at fordampe/at koge",
   "Hvornår kan du se din ånde?": "når luften udenfor er kold~når du holder vejret/når luften udenfor er varm",
   "Hvor bliver vandet fra en pyt af?": "Det bliver til damp i luften.~Det bliver til røg./Det forsvinder helt fra Jorden."
  }
 },
 "G3-024": {
  "match|Hvad sker der, når vi blander? Træk en streg.": {
   "olie i vand #da3nx-xoliehaeld": "Der kommer to lag.",
   "sand i vand #da3n-ox3-mix-sand": "Det synker til bunds.",
   "natron i eddike #da3n-ox3-mix-bikarb": "Det bruser og bobler.",
   "salt i vand #da3n-ox3-mix-salt": "Det bliver opløst og er svært at se.",
   "peber i vand #da3nx-imix-pippuri": "Det meste ligger og flyder øverst."
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Luften er en blanding af gasser.": "rigtigt",
   "Når man rører i vand, bliver det til et nyt stof.": "forkert",
   "Sukker holder op med at findes, når det bliver opløst.": "forkert",
   "Saft med vand er en blanding.": "rigtigt",
   "Et stegt æg bliver aldrig råt igen.": "rigtigt",
   "Asken fra brændt papir kan blive til papir igen.": "forkert",
   "Rust er et andet stof end jern.": "rigtigt",
   "Chokolade bliver til et andet stof, når den smelter.": "forkert",
   "Is kan blive til vand igen.": "rigtigt",
   "Kun væsker kan blandes.": "forkert"
  },
  "ask|Efter forsøget. Sæt kryds.": {
   "Hvordan får du sandet ud af vandet?": "gennem et kaffefilter~ved at lægge låg på glasset/ved at røre hurtigt med en ske",
   "Hvad gør sukker, når du rører i vandet?": "Det bliver opløst.~Det bliver til en gas./Det flyder ovenpå.",
   "Hvad viser, at der er kommet noget nyt?": "Det bobler af en gas.~Glasset er fyldt op til kanten./Vandet er koldt.",
   "Hvor lægger olien sig?": "oven på vandet~midt i vandet/under vandet",
   "Hvordan får du saltet igen fra saltvandet?": "Jeg lader vandet fordampe.~Jeg holder en magnet i vandet./Jeg hælder vandet gennem en si."
  },
  "sort|Kom der et nyt stof? Sæt ring om svaret.": {
   "Et æg bliver stegt.": "ja",
   "Papir bliver klippet i stykker.": "nej",
   "En isterning smelter.": "nej",
   "Sand og vand bliver rørt sammen.": "nej",
   "Dej bliver til bagt brød.": "ja",
   "Mælk bliver sur.": "ja",
   "Et søm ruster.": "ja",
   "Natron og eddike bruser.": "ja",
   "Glasset med vand bliver fyldt op.": "nej",
   "Papir brænder.": "ja",
   "Salt bliver opløst i vand.": "nej",
   "Smør smelter i solen.": "nej"
  }
 },
 "G3-025": {
  "match|Hvad kan skille blandingen ad? Træk en streg.": {
   "clips og sand": "en magnet: Kun det ene er af jern",
   "korkstykker og sten": "en skål vand: Det ene flyder, det andet synker",
   "salt og vand": "en tallerken i solen: Væsken fordamper",
   "sand og vand": "et kaffefilter: Kun væsken løber igennem",
   "sukker og vand": "en tallerken i solen: Væsken fordamper",
   "jernsøm og ris": "en magnet: Kun det ene er af jern",
   "ærter og mel": "en si: Kuglerne bliver liggende",
   "savsmuld og grus": "en skål vand: Det ene flyder, det andet synker"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Saltet forsvinder, når man rører i vandet.": "forkert",
   "Når to stoffer først er blandet, kan de ikke skilles ad.": "forkert",
   "Pasta og vand kan skilles med en si.": "rigtigt",
   "Varmt vand fordamper hurtigere end koldt.": "rigtigt",
   "Et kaffefilter holder opløst salt tilbage.": "forkert",
   "Saltet ligger tilbage, når vandet er fordampet.": "rigtigt",
   "Hullerne i en si kan være små eller store.": "rigtigt",
   "Alle metaller hænger fast på en magnet.": "forkert",
   "Man kan skille store og små sten ad med en si.": "rigtigt",
   "En clips af jern bliver opløst i vand.": "forkert",
   "En dåse af aluminium hænger fast på en magnet.": "forkert",
   "I et renseanlæg fanger en rist først det store affald.": "rigtigt",
   "Et kaffefilter fanger jern og ikke andet.": "forkert",
   "Inddampning kan skille kork og sten ad.": "forkert",
   "Rækkefølgen er vigtig, når der er tre stoffer i glasset.": "rigtigt",
   "På en genbrugsplads kan en magnet sortere jern fra.": "rigtigt"
  },
  "letters|Sand, salt og clips ligger i samme glas. Skriv 1-4.": {
   "Jeg hælder vandet gennem et filter, så sandet bliver hængende.": "3",
   "Jeg tager clipsene op med en magnet.": "1",
   "Jeg lader vandet fordampe, så saltet ligger tilbage.": "4",
   "Jeg rører resten op i vand, så saltet bliver opløst.": "2"
  },
  "ask|Hvad virker? Sæt kryds.": {
   "Savsmuld og sand er blandet. Hvad hjælper?": "vand, for savsmuld flyder~at vente til næste dag/en magnet, for sand er af jern",
   "Ris og jernsøm er blandet. Hvad er hurtigst?": "en magnet~et kaffefilter/inddampning",
   "Der er klumper i kakaoen. Hvordan får du dem væk?": "Jeg hælder den gennem en si.~Jeg tager dem op med en magnet./Jeg venter, til de fordamper.",
   "Ærter og mel er blandet. Hvad bruger du?": "en si~en magnet/en tallerken i solen",
   "Hvorfor bliver saltet ikke hængende i filteret?": "Det er blevet for småt til at blive fanget.~Det er for tungt til det tynde papir./Det er magnetisk.",
   "Hvorfor synker en sten, når en korkprop flyder?": "Stenen er tung for sin størrelse.~Stenen er koldere end proppen./Stenen er mere ru end proppen."
  },
  "letters|Kork, sten og salt ligger i samme skål. Skriv 1-4.": {
   "Jeg hælder vandet gennem en si, så stenene bliver liggende.": "3",
   "Jeg lader vandet fordampe, så saltet ligger tilbage.": "4",
   "Jeg hælder vand på, så saltet bliver opløst.": "1",
   "Jeg samler korken op fra overfladen.": "2"
  },
  "letters|Jernsøm, savsmuld og sand ligger i samme spand. Skriv 1-4.": {
   "Jeg hælder vandet gennem et filter, så sandet bliver hængende.": "4",
   "Jeg skummer savsmuldet af overfladen.": "3",
   "Jeg trækker sømmene op med en magnet.": "1",
   "Jeg hælder vand på resten.": "2"
  },
  "letters|Clips, sukker og ærter ligger i samme glas. Skriv 1-4.": {
   "Jeg rører resten op i koldt vand, så sukkeret bliver opløst.": "2",
   "Jeg lader vandet fordampe, så sukkeret ligger tilbage.": "4",
   "Jeg hælder det gennem en si, så ærterne bliver liggende.": "3",
   "Jeg tager clipsene op med en magnet.": "1"
  },
  "letters|Sand, salt og kork ligger i samme glas. Skriv 1-4.": {
   "Jeg samler korken op fra overfladen.": "2",
   "Jeg hælder vandet gennem et filter, så sandet bliver hængende.": "3",
   "Jeg hælder vand på og rører, så saltet bliver opløst.": "1",
   "Jeg lader vandet fordampe, så saltet ligger tilbage.": "4"
  },
  "cell|Hvorfor virker det? Skriv resten af sætningen.": {
   "en magnet – det virker, fordi …": "jern bliver tiltrukket af en magnet",
   "en skål vand – det virker, fordi …": "det ene flyder, og det andet synker",
   "et kaffefilter – det virker, fordi …": "kornene er for store til papiret",
   "inddampning – det virker, fordi …": "vandet går op i luften, men stoffet bliver"
  }
 },
 "G3-226": {
  "sort|Skal vi have det med til vandhullet? Sæt ring om svaret.": {
   "insektspray": "nej",
   "en hvid bakke": "ja",
   "en stor fiskekrog": "nej",
   "sæbe": "nej",
   "brød til dyrene": "nej",
   "et net": "ja",
   "en tør æske til dyrene": "nej",
   "en lup": "ja",
   "blyant og feltark": "ja",
   "gummistøvler": "ja"
  },
  "ask|Hvad gør vi? Sæt kryds.": {
   "Hvem må gå ned til bredden?": "den, der har en voksen med~den, der er god til at svømme/den, der har lange støvler på",
   "Hvad gør vi med en haletudse i nettet?": "Vi sætter den ud med det samme.~Vi gemmer den i et glas til næste uge./Vi måler den på land med en lineal.",
   "Hvad gør vi med dyrene til sidst?": "Vi sætter dem ud på samme sted.~Vi lægger dem i græsset./Vi tager dem med op i klassen i en spand.",
   "Hvorfor skal bakken være hvid?": "Så kan vi se de små dyr.~Så bliver vandet varmere./Så tør dyrene ikke at svømme.",
   "Hvorfor skriver vi datoen på feltarket?": "Vi finder andre dyr på andre tider.~Datoen viser, hvor dybt der er./Ellers kommer dyrene ikke frem."
  },
  "cell|Læs feltarket, og svar.": {
   "Hvad fandt klassen flest af? – svar": "dafnier|snegle",
   "Hvad fandt klassen færrest af? – svar": "rygsvømmere|guldsmedelarver",
   "Hvor mange dyr fandt klassen i alt? – svar": "28|30|32|31"
  },
  "cell|Læs diagrammet, og svar.": {
   "Hvor mange flere var der i maj end i juni? – svar": "12|15",
   "Hvor mange så klassen i alt de to dage? – svar": "24|33|25|20|29"
  },
  "ask|Klassen finder et dyr, som ingen kender. Hvad er klogt?": {
   "": "at tegne det og slå det op~at finde på et navn/at lade være med at skrive det"
  },
  "ask|Det regner, og klassen ser næsten ingen dyr. Hvad skriver de?": {
   "": "hvor mange de så, og at det regnede~at der ikke er dyr i hullet/det samme tal som sidste år"
  },
  "ask|To grupper tæller i det samme hul og får hvert sit tal. Hvad gør de?": {
   "": "De tæller sammen en gang til.~De streger begge tal ud./De vælger det største tal."
  },
  "ask|Vandet er blevet grumset af støvlerne. Hvad gør I?": {
   "": "Vi venter, til det er klart.~Vi gætter på, hvad der er./Vi rører lidt mere rundt."
  },
  "ask|Hvorfor tæller klassen på det samme sted hver gang?": {
   "": "Så kan tallene sammenlignes.~Så bliver dyrene tamme./Så slipper de for at skrive."
  }
 },
 "G3-224": {
  "match|Hvor i søen lever det? Træk en streg.": {
   "dunhammer #da3n-op-kaveldun": "vokser i kanten af søen",
   "åkande #nackros-vit": "rod i bunden, blade oven på vandet",
   "skøjteløber #da3n-oy5-gerris": "står på overfladen med lange, tynde ben",
   "aborre #abborre": "svømmer i vandet mellem planterne",
   "guldsmed #trollslanda-ovan": "flyver og jager over vandet",
   "gråand #animals/duck": "ligger på vandet og stikker hovedet ned",
   "dammusling #da3nx-ijarvisimpukka": "ligger på bunden inde i sin skal"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Dafnier er mad for små fisk.": "rigtigt",
   "Planter i søen skal have lys for at vokse.": "rigtigt",
   "Bunden af søen er uden dyr.": "forkert",
   "En guldsmed kan stikke mennesker.": "forkert",
   "Alle fisk i søen ånder med gæller.": "rigtigt",
   "Frøen lægger sine æg i vand.": "rigtigt",
   "Guldsmedens larve lever i vandet.": "rigtigt",
   "Alle dyr i søen er fisk.": "forkert",
   "Vandet i en sø er ferskvand.": "rigtigt",
   "Haletudser ånder med lunger, når de klækker.": "forkert",
   "I søen er der ebbe og flod to gange om dagen.": "forkert",
   "En dafnie er en slags fisk.": "forkert",
   "En sø kan gro til, når planter bliver til mudder på bunden.": "rigtigt",
   "En guldsmed ånder med gæller hele livet.": "forkert",
   "Dafnier spiser små fisk.": "forkert",
   "Der er mere liv ved bredden end midt i en dyb sø.": "rigtigt",
   "Is på søen holder kulden fra vandet under den.": "rigtigt",
   "Når planterne er væk, får dyrene det lettere.": "forkert",
   "Jo grønnere vandet er, jo bedre har fiskene det.": "forkert",
   "Døde blade er mad for smådyr på bunden.": "rigtigt"
  },
  "ask|Hvordan passer det til livet i vand? Sæt kryds.": {
   "Hvorfor har aborren finner?": "for at styre og svømme~for at se bedre i mørke/for at ånde under vandet",
   "Hvorfor har gråanden svømmehud?": "for at skubbe vandet bagud~for at fange fisk med fødderne/for at gå på is",
   "Hvorfor har frøen hud mellem tæerne?": "for at svømme godt~for at grave huller i jorden/for at holde varmen om vinteren",
   "Hvorfor synker skøjteløberen ikke?": "Den er let og har lange ben.~Den holder fast i sivene./Den svømmer hurtigt hele tiden.",
   "Hvorfor er gedden plettet og grønlig?": "Den kan gemme sig mellem planterne.~Den bliver varmere af solen./Den vil skræmme frøerne væk.",
   "Hvorfor ligger åkandens blade oven på vandet?": "Der er der mest lys.~Der er der ingen insekter./Der er vandet koldest."
  },
  "sort|Lever det i søen eller i havet? Sæt kryds.": {
   "guldsmedelarve": "i søen",
   "vandmand": "i havet",
   "åkande": "i søen",
   "haletudse": "i søen",
   "strandkrabbe": "i havet",
   "rygsvømmer": "i søen",
   "dammusling": "i søen",
   "torsk": "i havet",
   "blåmusling": "i havet",
   "rødspætte": "i havet",
   "dafnie": "i søen",
   "søstjerne": "i havet"
  }
 },
 "G3-121": {
  "fill|Tæl benene. Hvad hedder dyret?": {
   "#da3n-oy5-verdeterre": "regnorm",
   "#da3n-oy5-fourmi6": "myre",
   "#da3n-oy5-araignee8": "edderkop",
   "#da3n-oy1-cloporteA": "bænkebider",
   "#da3n-oy5-limacebr": "snegl uden hus",
   "#da3n-oy5-scarabee6": "løbebille",
   "#da3n-oy5-iule": "tusindben",
   "#da3n-oy5-lithobie": "skolopender"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Bænkebideren trives bedst i tør sol.": "forkert",
   "Bænkebideren lever, hvor der er fugtigt.": "rigtigt",
   "Løbebillen spiser andre smådyr.": "rigtigt",
   "Visne blade bliver liggende i skoven for evigt.": "forkert",
   "Regnorme ødelægger jorden for planterne.": "forkert",
   "Regnorme laver gange i jorden.": "rigtigt",
   "Edderkoppen har flere ben end myren.": "rigtigt",
   "Regnormen spiser andre orme.": "forkert",
   "Svampe kan leve af døde blade og træ.": "rigtigt",
   "Regnormen har ingen ben.": "rigtigt",
   "Tusindbenet har præcis tusind ben.": "forkert",
   "Alle smådyr i jorden er insekter.": "forkert"
  },
  "fill|Hvilken gruppe hører dyret til? Brug nøglen.": {
   "regnorm #da3n-oy5-verdeterre": "orm eller snegl",
   "løbebille #da3n-oy5-scarabee6": "insekt",
   "bænkebider #da3n-oy1-cloporteA": "krebsdyr",
   "skolopender #da3n-oy5-lithobie": "tusindben",
   "snegl uden hus #da3n-oy5-limacebr": "orm eller snegl",
   "edderkop #da3n-oy5-araignee8": "edderkop",
   "myre #da3n-oy5-fourmi6": "insekt"
  },
  "ask|Tænk dig om. Sæt kryds.": {
   "Hvorfor tæller man ben, når man bruger en nøgle?": "for at finde gruppen~for at se, hvor gammelt dyret er/for at se, om dyret er farligt",
   "Hvad gør du med dyrene bagefter?": "Jeg lægger dem tilbage.~Jeg lægger dem i solen./Jeg tager dem med hjem.",
   "Et dyr har seks ben. Hvad er det så?": "et insekt~en orm/et krebsdyr",
   "Hvor finder du flest dyr?": "under fugtige, visne blade~midt på en asfaltvej/oven på en tør sten i solen"
  },
  "ask|Se på glassene. Sæt kryds.": {
   "Hvorfor skal glasset stå mørkt og fugtigt?": "Sådan er der nede i jorden.~Så kan ormene bedre se./Så vokser ormene fast.",
   "Hvordan kunne klassen vise, at det var ormenes arbejde?": "med et glas magen til uden orme~med et glas fyldt med vand/ved at tælle bladene i skoven",
   "Hvor er bladene blevet af?": "Ormene har trukket dem ned.~De er blevet til sand./De er fordampet i solen og væk.",
   "Hvad er der sket med lagene?": "De er blandet sammen.~De er blevet tykkere./De er helt, som de var."
  }
 },
 "G3-119": {
  "fill|Udfyld kortet om rådyret.": {
   "gruppe:": "pattedyr",
   "levested:": "skov og marker",
   "føde:": "urter og knopper",
   "unger:": "som regel to lam",
   "særligt:": "Bukken har opsats"
  },
  "ask|Hvordan kan du kende en buk fra en rå?": {
   "": "på opsatsen~på den brune farve/på ørerne"
  },
  "fill|Udfyld kortet om den store flagspætte.": {
   "gruppe:": "fugl",
   "levested:": "hvor der er træer",
   "føde:": "larver og insekter",
   "unger:": "i et hul i et træ",
   "særligt:": "Den trommer"
  },
  "ask|Hvad bruger flagspætten sit næb til?": {
   "": "at hente larver frem~at fange mus i græsset/at knække grene af"
  },
  "fill|Udfyld kortet om musvågen.": {
   "gruppe:": "fugl",
   "føde:": "mus",
   "unger:": "i en rede i et træ",
   "særligt:": "Vingerne er over 1 m",
   "levested:": "skov og marker"
  },
  "ask|Hvad fortæller navnet »musvåge«?": {
   "": "hvad fuglen spiser~hvor fuglen bor/hvor stor fuglen er"
  },
  "fill|Udfyld kortet om hugormen.": {
   "gruppe:": "krybdyr",
   "levested:": "heder, klitter og moser",
   "unger:": "levende unger i august",
   "særligt:": "Den har zigzagstribe",
   "føde:": "mus og frøer"
  },
  "ask|Hvordan kan du kende en hugorm?": {
   "": "på striben ned ad ryggen~på de korte ben under maven/på de lange ører"
  },
  "fill|Udfyld kortet om skovmusen.": {
   "gruppe:": "pattedyr",
   "levested:": "skove og hegn",
   "føde:": "frø, agern og insekter",
   "unger:": "fire til seks unger",
   "særligt:": "Mange dyr jager den"
  },
  "ask|Hvorfor er skovmusen vigtig for de andre dyr i skoven?": {
   "": "Den er mad for mange af dem.~Den holder ræven væk./Den spiser alle de visne blade."
  },
  "fill|Udfyld kortet om egernet.": {
   "gruppe:": "pattedyr",
   "levested:": "træer i skove og parker",
   "føde:": "frø og agern",
   "unger:": "i en rund rede",
   "særligt:": "Det graver mad ned"
  },
  "ask|Hvorfor graver egernet mad ned?": {
   "": "Om vinteren er der lidt mad at finde.~Maden smager bedre med jord på./Ungerne skal lære at grave."
  },
  "fill|Udfyld kortet om pindsvinet.": {
   "gruppe:": "pattedyr",
   "levested:": "haver og hegn",
   "føde:": "regnorme, snegle, biller",
   "unger:": "i en rede af blade",
   "særligt:": "Det sover i hi"
  },
  "ask|Hvorfor sover pindsvinet i hi om vinteren?": {
   "": "Der er næsten ingen mad at finde.~Det er bange for sne./Det skal passe sine unger."
  },
  "cell|Udfyld hele kortet.": {
   "navn – det står i teksten": "hugormen|skovmusen|egernet|pindsvinet|rådyret|den store flagspætte|musvågen",
   "gruppe – det står i teksten": "krybdyr|pattedyr|fugl",
   "levested – det står i teksten": "heder, klitter og moser|skove og hegn|træer i skove og parker|haver og hegn|skov og marker|hvor der er træer",
   "føde – det står i teksten": "mus og frøer|frø, agern og insekter|frø og agern|regnorme, snegle, biller|urter og knopper|larver og insekter|mus",
   "unger – det står i teksten": "levende unger i august|fire til seks unger|i en rund rede|i en rede af blade|som regel to lam|i et hul i et træ|i en rede i et træ",
   "særligt – det står i teksten": "Den har zigzagstribe|Mange dyr jager den|Det graver mad ned|Det sover i hi|Bukken har opsats|Den trommer|Vingerne er over 1 m"
  }
 },
 "G3-713": {
  "art|Pilen betyder: bliver spist af. Skriv ordet, der mangler.": {
   "": "larve|høg|ræv|agern|snegl"
  },
  "match|Hvad spiser dyret? Træk en streg.": {
   "rådyret": "urter og knopper på buske",
   "larven": "blade",
   "musen": "frø, agern og insekter",
   "flagspætten": "insekter inde i træet",
   "høgen": "fugle",
   "regnormen": "visne blade",
   "egernet": "nødder og frø fra kogler"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Alle dyr har brug for føde.": "rigtigt",
   "I dødt træ lever der mange smådyr.": "rigtigt",
   "Regnormen er et rovdyr.": "forkert",
   "Hvert dyr i skoven spiser én bestemt ting.": "forkert",
   "Hvis musene bliver væk, får uglen mere at spise.": "forkert",
   "Ræven spiser både mus og bær.": "rigtigt",
   "En fødekæde begynder med en plante.": "rigtigt",
   "Pilen viser, hvilket dyr der er størst.": "forkert",
   "En fødekæde kan begynde med en ræv.": "forkert",
   "Pilen peger mod det dyr, der spiser.": "rigtigt"
  },
  "ask|Følg pilene. Sæt kryds.": {
   "Hvad lever musen af i dette net?": "agern~egeblade/larver",
   "Hvem er larven mad for?": "musvitten~rådyret/ræven",
   "Hvem er musvitten mad for?": "høgen~rådyret/uglen",
   "Hvad lever uglen af i dette net?": "musen~larven/musvitten",
   "Hvem spiser blade fra buske i dette net?": "rådyret~larven/musvitten",
   "Hvad lever høgen af i dette net?": "musvitten~larven/musen",
   "Hvem spiser mus i dette net?": "uglen og ræven~larven og rådyret/musvitten og høgen",
   "Hvem spiser agern i dette net?": "musen~larven/musvitten",
   "Hvad lever musvitten af i dette net?": "larven~egebladet/musen",
   "Hvad spiser rådyret i dette net?": "blade fra buske~agern fra egen/larver på bladene"
  },
  "cell|Følg pilene.": {
   "Hvilket dyr spiser egeblade? – svar": "larven",
   "Hvor mange dyr i nettet spiser mus? – svar": "2",
   "Hvor mange pile går til musvitten? – svar": "1",
   "Hvilket dyr spiser blade fra buske? – svar": "rådyret",
   "Hvilket dyr er mad for både uglen og ræven? – svar": "musen"
  },
  "ask|Alle høge forsvinder fra skoven. Hvad bliver der nok flere af?": {
   "": "musvitter~rådyr/ugler"
  },
  "ask|Egetræerne dør af en sygdom. Hvem mister sin mad i dette net?": {
   "": "larven og musen~kun rådyret/kun ræven"
  },
  "ask|Et år er der næsten ingen agern. Hvem mærker det først?": {
   "": "musen~høgen/rådyret"
  },
  "ask|Der er usædvanlig mange larver. Hvem får mere at spise?": {
   "": "musvitten~rådyret/uglen"
  },
  "ask|Buskene bliver skåret ned. Hvem må lede efter anden mad?": {
   "": "rådyret~larven/musen"
  }
 },
 "G3-598": {
  "match|Hvilket dyr gemmer sig her? Træk en streg.": {
   "#da3n-sy5-cachpapillon": "en natsværmer på barken",
   "#da3n-sy5-cachgrenouille": "en frø mellem grønne blade",
   "#da3n-sy5-cachlievre": "en hare på en bar mark",
   "#da3n-sy5-cachsole": "en fladfisk på sandbunden",
   "#da3n-sy5-cachperdrix": "en agerhøne i det tørre græs"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Et brunt dyr er godt skjult i sne.": "forkert",
   "Hvepsen er gul og sort for at gemme sig.": "forkert",
   "Camouflage hjælper kun, når dyret er det rigtige sted.": "rigtigt",
   "Også dyr, der jager, har nytte af camouflage.": "rigtigt",
   "Rålammet har pletter for at holde varmen.": "forkert",
   "Farven virker lige godt i skov og i sne.": "forkert",
   "Et dyr, der ligger stille, er sværere at få øje på.": "rigtigt",
   "En natugle ligner barken på et træ.": "rigtigt",
   "Kun små dyr har camouflage.": "forkert",
   "Rålammets pletter ligner solpletter i skovbunden.": "rigtigt",
   "Et dyr bliver bedre skjult af at løbe rundt.": "forkert",
   "En rødspætte kan være svær at se på havbunden.": "rigtigt"
  },
  "sort|Er dyret skjult, eller er det let at se? Sæt kryds.": {
   "et plettet rålam i skovbunden": "skjult",
   "en grøn larve på et grønt blad": "skjult",
   "en brun tudse mellem visne blade": "skjult",
   "en sort birkemåler på en hvid birk": "let at se",
   "en brun hare i sne": "let at se",
   "en mariehøne på et grønt blad": "let at se",
   "en hvid svane på mørkt vand": "let at se",
   "en brun hare på en pløjet mark": "skjult",
   "en gul sommerfugl på en grå sten": "let at se",
   "en rødspætte på sandbunden": "skjult",
   "en lys birkemåler på en hvid birk": "skjult",
   "en hveps på en hvid blomst": "let at se"
  },
  "cell|Læs diagrammet, og svar.": {
   "Hvilken farve fandt klassen færrest af? – svar": "grønt|brunt",
   "Hvor mange stykker af den farve blev liggende? – svar": "16|15|17",
   "Hvor mange røde stykker fandt klassen? – svar": "18|19|16|17",
   "Hvor mange gule stykker fandt klassen? – svar": "14|16|12|13"
  }
 },
 "G3-924": {
  "sort|Hvordan klarer dyret vinteren? Sæt kryds.": {
   "viben #tofsvipa": "flyver væk",
   "frøen #forest creatures/frog": "sover",
   "rådyret #radjur": "er vågent her",
   "haren #hare": "er vågent her",
   "pindsvinet #forest creatures/hedgehog": "sover",
   "flagermusen #animals/bat": "sover",
   "hugormen #da3nx-xhugorm": "sover",
   "egernet #ekorre": "er vågent her",
   "ræven #animals/fox": "er vågent her",
   "storken #birds 2/stork": "flyver væk",
   "svalen #da3n-op-svala": "flyver væk",
   "musvitten #talgoxe": "er vågent her"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Nogle fugle kommer hertil fra koldere lande om vinteren.": "rigtigt",
   "Egernet er vågent det meste af vinteren.": "rigtigt",
   "Et pindsvin i dvale skal vækkes og have mad.": "forkert",
   "Svalen flyver væk, fordi den er bange for mørke.": "forkert",
   "Der er næsten ingen flyvende insekter om vinteren.": "rigtigt",
   "Egernet sover hele vinteren.": "forkert",
   "Pindsvinet spiser sig tykt om efteråret.": "rigtigt",
   "Ræven sover fra november til marts.": "forkert",
   "En standfugl er en fugl, der står stille hele vinteren.": "forkert",
   "Alle fugle flyver væk om vinteren.": "forkert",
   "Pindsvinet lever af sit fedt, mens det sover.": "rigtigt",
   "Mange fugle bliver i Danmark om vinteren.": "rigtigt"
  },
  "match|Hvad gør dyret om vinteren? Træk en streg.": {
   "rådyret": "går ude og spiser knopper og kviste",
   "egernet": "spiser af de nødder og agern, det har gravet ned",
   "pindsvinet": "sover i en rede af blade og ånder meget langsomt",
   "flagermusen": "hænger i et køligt rum med hovedet nedad",
   "frøen": "ligger stiv og kold i mudder eller under blade",
   "landsvalen": "flyver til Afrika, hvor der er insekter"
  },
  "cell|Regn med tallene i diagrammet.": {
   "Hvor mange flere slag i minuttet er der om sommeren? – svar": "160|152|168|140|159",
   "Hvor mange slag er der på ti minutter i dvale? – svar": "200|180|220|160"
  },
  "ask|Hvad sker der med pindsvinets krop i dvale?": {
   "": "Den bliver næsten lige så kold som luften.~Den bliver meget varmere, end den er om sommeren./Den vokser hele vinteren."
  },
  "ask|Hvad er farligt for et pindsvin i januar?": {
   "": "at nogen vækker det~at der ligger blade over det/at det ligger helt stille"
  },
  "ask|Hvad lever pindsvinet af, mens det sover?": {
   "": "fedtet i sin egen krop~orme, det finder under bladene/sne, det spiser ved indgangen"
  },
  "ask|Hvorfor skal pindsvinet spise meget i september?": {
   "": "Det skal leve af det hele vinteren.~Det skal flyve langt til et varmt land./Det skal veje mere end ulven."
  },
  "ask|Hvorfor er det klogt, at hjertet slår langsomt?": {
   "": "Så bruger dyret kun lidt energi.~Så bliver dyret dejlig varmt./Så vågner dyret hurtigere."
  }
 },
 "G3-215": {
  "match|Hvad gør knoglen, eller hvor sidder den? Træk en streg.": {
   "fingerknoglerne": "gør, at hånden kan gribe",
   "rygsøjlen": "holder overkroppen oprejst",
   "ribbenene": "beskytter hjertet og lungerne",
   "kraniet": "beskytter hjernen",
   "lårbenet": "er kroppens længste knogle",
   "kravebenet": "går fra brystet ud til skulderen",
   "skinnebenet": "går fra knæet ned til anklen",
   "hoftebenet": "sidder mellem ryggen og benene"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "En muskel kan skubbe knoglen væk.": "forkert",
   "Knæet er et led.": "rigtigt",
   "Muskler sidder fast på knogler med sener.": "rigtigt",
   "Knogler er døde ligesom sten.": "forkert",
   "Pegefingeren har én lang knogle.": "forkert",
   "Hjertet er en muskel.": "rigtigt",
   "Knoglerne vokser, når du vokser.": "rigtigt",
   "Kroppen har over 200 knogler.": "rigtigt",
   "En brækket knogle kan gro sammen.": "rigtigt",
   "Albuen er en muskel.": "forkert",
   "Kroppen har fem muskler.": "forkert",
   "Kraniet kan bøjes ligesom knæet.": "forkert"
  },
  "sort|Knogle, led eller muskel? Sæt kryds.": {
   "triceps": "muskel",
   "lårbenet": "knogle",
   "hjertet": "muskel",
   "skulderen": "led",
   "biceps": "muskel",
   "hoften": "led",
   "et ribben": "knogle",
   "lægmusklen": "muskel",
   "knæet": "led",
   "skinnebenet": "knogle",
   "anklen": "led",
   "albuen": "led",
   "kravebenet": "knogle",
   "kraniet": "knogle"
  },
  "ask|Læs teksten. Sæt kryds.": {
   "Du strækker armen. Hvilken muskel trækker?": "musklen bag på overarmen~musklen foran på overarmen/musklen i læggen",
   "Hvor mange knogler er der i underarmen?": "to~en/fem",
   "Du bøjer armen. Hvilken muskel bliver kort og tyk?": "musklen foran på overarmen~ingen af dem/musklen bag på overarmen",
   "Hvor mødes overarmen og underarmen?": "i albuen~i håndleddet/i skulderen"
  },
  "ask|Hvad binder en muskel fast til en knogle?": {
   "": "en sene~en blodåre/et led"
  },
  "ask|Hvad er ens for knæet og albuen?": {
   "": "Begge er led.~Begge er muskler./Begge sidder på armen."
  },
  "ask|Hvor sidder den muskel, der strækker armen?": {
   "": "bag på overarmen~foran på overarmen/inde i albuen"
  },
  "ask|Hvad sker der med muskler, der bliver brugt meget?": {
   "": "De bliver stærkere.~De bliver kortere for altid./De bliver til knogler."
  },
  "ask|Hvorfor skal armen bruge to muskler?": {
   "": "En muskel kan kun trække.~Den ene hviler sig om natten./Én muskel er for svag til armen."
  }
 },
 "G3-123": {
  "letters|Hvordan bygger man armen? Skriv 1-4.": {
   "Jeg trækker i den røde snor, og armen bliver bøjet. #da3n-oy5-cb4": "4",
   "Jeg klipper to strimler, og en voksen laver hullerne. #da3n-oy5-cb1": "1",
   "Jeg sætter den røde og den blå snor fast. #da3n-oy5-cb3": "3",
   "Jeg samler de to strimler med en splitte. #da3n-oy5-cb2": "2"
  },
  "ask|Hvad viser modellen? Sæt kryds.": {
   "Hvad viser snorene?": "musklerne~blodet/knoglerne",
   "Hvorfor må splitten ikke sidde helt stramt?": "Så kan armen ikke bevæge sig.~Så bliver pappet varmt./Så bliver snorene for lange.",
   "Hvad viser strimlerne af pap?": "knoglerne~huden/musklerne",
   "Hvad svarer den røde snor til i din arm?": "en muskel~en knogle/et blodkar",
   "Hvorfor har de to snore hver sin farve?": "Så kan man se forskel på dem.~Så går de ikke i stykker./Så trækker de lige meget.",
   "Hvad viser splitten?": "albuen~håndleddet/skulderen",
   "Hvad mangler modellen?": "hud og blod~et sted, der kan bøjes/noget, der trækker",
   "Hvordan er biceps, når armen er bøjet?": "kort og tyk~lang og slap/væk",
   "Hvor sidder den blå snor?": "bag på overarmen~foran på overarmen/på hånden",
   "Hvad gør armen, når du trækker i den blå snor?": "Den strækker sig.~Den bøjer sig./Den drejer rundt."
  },
  "gap|Skriv ordene i teksten.": {
   "Når armen bliver bøjet, trækker ___ sig sammen.": "biceps",
   "Når armen bliver strakt, trækker ___ sig sammen.": "triceps",
   "En ___ binder musklen til knoglen.": "sene",
   "Når du løfter en taske, bliver ___ kort og tyk.": "biceps",
   "Når du skubber en dør op, arbejder ___.": "triceps",
   "Knoglerne mødes i et ___.": "led",
   "Musklen foran hedder ___.": "biceps",
   "Musklen bagpå hedder ___.": "triceps",
   "En muskel kan ___, men aldrig skubbe.": "trække",
   "I albuen er der et ___.": "led",
   "Når armen bliver bøjet, bliver ___ kort.": "biceps",
   "Når armen bliver strakt, bliver ___ kort.": "triceps",
   "En ___ sidder mellem muskel og knogle.": "sene",
   "Foran sidder ___, og bagpå sidder triceps.": "biceps",
   "Foran sidder biceps, og bagpå sidder ___.": "triceps"
  },
  "ask|Hvilken muskel arbejder mest, når du tager armbøjninger og skubber dig op?": {
   "": "triceps~biceps/lægmusklen"
  },
  "ask|Du holder en tung bog stille med bøjet arm. Hvad gør biceps?": {
   "": "Den trækker hele tiden.~Den hviler sig./Den skubber bogen op."
  },
  "ask|Hvad sker der med triceps, når armen bliver bøjet?": {
   "": "Den slapper af og bliver lang.~Den bliver kort og tyk./Den slipper knoglen."
  },
  "ask|Hvorfor er én snor ikke nok til modellen?": {
   "": "Den kan kun trække den ene vej.~Den er for tynd til pappet./Den skal have en anden farve."
  }
 },
 "G3-216": {
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Man mærker bedst pulsen med tommelfingeren.": "forkert",
   "Blodet bringer ilt ud til musklerne.": "rigtigt",
   "Hjertet holder op med at slå, når du sover.": "forkert",
   "Hjertet er en muskel.": "rigtigt",
   "Hjertet slår hurtigere, når du løber.": "rigtigt",
   "Pulsen er den samme hos store og små.": "forkert",
   "Hjertet slår langsommere, når du løber op ad en trappe.": "forkert",
   "Hjertet sidder nede i maven.": "forkert",
   "Hjertet pumper blodet rundt i kroppen.": "rigtigt",
   "Hjertet holder aldrig pause, heller ikke om natten.": "rigtigt",
   "Blodet står stille, når du sidder ned.": "forkert",
   "Pulsen er hjertets slag, som du kan mærke.": "rigtigt"
  },
  "cell|Regn med tallene fra Alma.": {
   "Hvor mange slag steg pulsen, da barnet løb? – svar": "48",
   "Hvor mange slag faldt den igen? – svar": "40"
  },
  "ask|Hvorfor bruger man ikke tommelfingeren?": {
   "": "Den har sin egen puls.~Den er for kold./Den er for kort til det."
  },
  "cell|Regn med tallene fra Noah.": {
   "Hvor mange slag steg pulsen, da barnet løb? – svar": "44",
   "Hvor mange slag faldt den igen? – svar": "36"
  },
  "ask|Hvorfor slår hjertet hurtigere, når du løber?": {
   "": "Musklerne skal bruge mere ilt.~Blodet bliver tyndere i varmen./Hjertet vil have mere plads."
  },
  "cell|Regn med tallene fra Zara.": {
   "Hvor mange slag steg pulsen, da barnet løb? – svar": "56",
   "Hvor mange slag faldt den igen? – svar": "48"
  },
  "ask|Hvad sker der med pulsen, når du hviler bagefter?": {
   "": "Den falder igen.~Den bliver væk en stund./Den stiger resten af dagen."
  },
  "cell|Regn med tallene fra Oscar.": {
   "Hvor mange slag steg pulsen, da barnet løb? – svar": "46",
   "Hvor mange slag faldt den igen? – svar": "36"
  },
  "ask|Du tæller i 15 sekunder. Hvorfor ganger du med 4?": {
   "": "Der er 4 gange 15 sekunder i et minut.~Hjertet har fire rum./Man skal måle fire gange."
  },
  "cell|Regn med tallene fra Agnes.": {
   "Hvor mange slag steg pulsen, da barnet løb? – svar": "54",
   "Hvor mange slag faldt den igen? – svar": "46"
  },
  "cell|Læs diagrammet, og regn.": {
   "Hvornår slog hjertet hurtigst? – svar": "sjippetov",
   "Hvor mange slag er det mere end ved start? – svar": "56|52|64|54|62",
   "Du tæller 24 slag på 15 sekunder. Hvad bliver det i minuttet? – svar": "96",
   "Du tæller 23 slag på 15 sekunder. Hvad bliver det i minuttet? – svar": "92",
   "Du tæller 25 slag på 15 sekunder. Hvad bliver det i minuttet? – svar": "100",
   "Du tæller 22 slag på 15 sekunder. Hvad bliver det i minuttet? – svar": "88",
   "Du tæller 26 slag på 15 sekunder. Hvad bliver det i minuttet? – svar": "104"
  }
 },
 "G3-023": {
  "letters|Hvilken vej går luften? Skriv 1-4.": {
   "Luften går ned gennem luftrøret.": "2",
   "Ilten går over i blodet.": "4",
   "Luften fylder lungerne.": "3",
   "Luften kommer ind gennem næsen.": "1",
   "Luften deler sig til de to lunger.": "3",
   "Lungerne bliver fyldt.": "4",
   "Du åbner munden og ånder ind.": "1",
   "Næsen varmer luften.": "2",
   "Kold luft kommer ind i næsen.": "1",
   "Luften når ud i lungerne.": "4",
   "Den varme luft går ned i luftrøret.": "3",
   "Du ånder frisk luft ind gennem næsen.": "2",
   "Luften går gennem luftrøret.": "3",
   "Klassen åbner vinduet.": "1",
   "Lungerne tager ilt fra luften.": "4"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Ribbenene beskytter lungerne.": "rigtigt",
   "Lungerne sidder i maven.": "forkert",
   "Du trækker også vejret, når du sover.": "rigtigt",
   "Du kan leve en hel time uden at trække vejret.": "forkert",
   "Næsen varmer luften, før den når lungerne.": "rigtigt",
   "Du har to lunger.": "rigtigt",
   "Når du ånder ud, bliver lungerne større.": "forkert",
   "Luftrøret går ned i maven.": "forkert",
   "Du trækker vejret hurtigere, når du løber.": "rigtigt",
   "Mellemgulvet er en muskel.": "rigtigt",
   "Luften går ind gennem ørerne.": "forkert",
   "Lungerne er fyldt med vand.": "forkert",
   "Man kan holde vejret et kort øjeblik.": "rigtigt",
   "Der er stadig noget ilt i den luft, vi ånder ud.": "rigtigt",
   "Man kan smitte andre med astma.": "forkert",
   "Vi bruger én lunge ad gangen.": "forkert",
   "En fisk har lunger ligesom os.": "forkert",
   "En sanger bruger meget luft.": "rigtigt"
  },
  "letters|Hvor går ilten hen? Skriv 1-4.": {
   "Blodet bringer ilten ud til musklerne.": "3",
   "Lungerne bliver fyldt med luft.": "1",
   "Musklerne bruger ilten.": "4",
   "Ilten går over i blodet.": "2"
  },
  "fill|Hvad i kroppen viser denne del af modellen?": {
   "flaskens sider": "brystkassen med ribbenene",
   "ballonen inde i flasken": "en lunge",
   "den udspændte ballon under bunden": "mellemgulvet",
   "flaskens hals": "luftrøret"
  },
  "ask|Hvad viser modellen? Sæt kryds.": {
   "Hvad gør brystkassen, når du ånder ind?": "Den bliver større.~Den bliver mindre./Den står helt stille.",
   "Hvad er anderledes i modellen end i kroppen?": "Der er kun én lunge.~Der er for meget plads./Der er ingen hals.",
   "Du slipper den nederste ballon. Hvad svarer det til?": "at ånde ud~at holde vejret/at ånde ind",
   "Du trækker den nederste ballon ned. Hvad sker der inde i flasken?": "Den lille ballon bliver fyldt med luft.~Den lille ballon bliver flad./Der kommer vand i flasken."
  },
  "ask|Tænk dig godt om. Sæt kryds.": {
   "Hvad er bedst for lungerne?": "frisk luft og bevægelse~en uge uden at komme ud/røg fra et bål",
   "Hvorfor kan man ikke tale og synke på samme tid?": "Luft og mad går gennem svælget.~Tungen bliver for træt./Ørerne lukker sig.",
   "Hvad gør mellemgulvet, når du ånder ind?": "Det trækker sig nedad.~Det ligger helt stille./Det skubber sig opad.",
   "Luften i klassen er tung. Hvad hjælper?": "at åbne vinduerne~at trække gardinerne for/at trække vejret hurtigere",
   "Hvorfor er det godt at ånde gennem næsen i frostvejr?": "Luften bliver varmere på vej ned.~Gennem munden kan luften ikke komme ned./Så bliver luften tørrere."
  }
 },
 "G3-217": {
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Mavesækken pumper blod rundt.": "forkert",
   "Spyt gør det lettere at synke maden.": "rigtigt",
   "Det hjælper maven, at du tygger godt.": "rigtigt",
   "Tyktarmen er den første del af turen.": "forkert",
   "Alle bakterier i tarmene er farlige.": "forkert",
   "Blodet bringer næring rundt i kroppen.": "rigtigt",
   "Maden er igennem kroppen på et minut.": "forkert",
   "Tyndtarmen er længere end tyktarmen.": "rigtigt",
   "Du skal stå op for at synke.": "forkert",
   "Tyndtarmen er flere meter lang.": "rigtigt",
   "Maden går ned i lungerne.": "forkert",
   "Kroppen beholder ikke al maden.": "rigtigt",
   "Man kan mærke hvert stykke mad hele vejen igennem.": "forkert",
   "Mavesækken holder op med at arbejde, når du sidder ned.": "forkert",
   "Grøntsager og fuldkorn er gode for tarmene.": "rigtigt",
   "Tyndtarmen er smallere end tyktarmen.": "rigtigt",
   "Afføring er blandt andet rester, som kroppen ikke kan bruge.": "rigtigt",
   "Vand bliver liggende i mavesækken i en uge.": "forkert",
   "Mavesækken laver selv syre.": "rigtigt",
   "Tyndtarmen hedder sådan, fordi den er kort.": "forkert"
  },
  "cell|Hvor sker det? Skriv: mavesækken, munden, spiserøret, tyktarmen eller tyndtarmen.": {
   "Tænder og spyt gør maden blød. – her sker det": "munden",
   "Maden bliver blandet med syre. – her sker det": "mavesækken",
   "Næringen går over i blodet. – her sker det": "tyndtarmen",
   "Muskler skubber maden ned. – her sker det": "spiserøret",
   "Kroppen får vand tilbage. – her sker det": "tyktarmen"
  },
  "letters|Hvilken vej går maden? Skriv 1-5.": {
   "tyndtarmen": "4",
   "mavesækken": "3",
   "munden": "1",
   "spiserøret": "2",
   "tyktarmen": "5"
  },
  "letters|Hvad sker der med rugbrødet? Skriv 1-5.": {
   "Tænderne knuser brødet.": "1",
   "Næringen går over i blodet.": "4",
   "Resten kommer ud på toilettet.": "5",
   "Brødet glider ned mod maven.": "2",
   "Brødet bliver blandet med syre.": "3"
  },
  "letters|Hvad sker der med æblet? Skriv 1-5.": {
   "Du synker stykket.": "2",
   "Du bider et stykke af æblet.": "1",
   "Æblet bliver æltet blødt.": "3",
   "Der bliver suget vand ud af resten.": "5",
   "Næringen går over i blodet.": "4"
  },
  "letters|Hvad sker der med grøden? Skriv 1-5.": {
   "Muskler skubber grøden nedad.": "2",
   "Blodet bringer næringen til musklerne.": "5",
   "Næringen går over i blodet.": "4",
   "Spyt bliver blandet i grøden.": "1",
   "Grøden bliver æltet sammen med syre.": "3"
  },
  "letters|Hvad sker der med mælken? Skriv 1-5.": {
   "Næringen går over i blodet.": "4",
   "Du drikker et glas mælk.": "1",
   "Mælken bliver blandet med syre.": "3",
   "Der bliver suget vand ud af resten.": "5",
   "Mælken løber ned gennem halsen.": "2"
  },
  "ask|Tænk dig godt om. Sæt kryds.": {
   "Hvorfor smager brød sødt, når du tygger det længe?": "Spyttet laver noget af det til sukker.~Brødet bliver varmere, mens det er i munden./Tungen bliver træt.",
   "Hvorfor er tyndtarmen så lang?": "Så når kroppen at bruge mere af maden.~Så er der ikke tomt i maven./Så kan maden nå at køle helt af på vejen.",
   "Hvad sker der, hvis du ikke tygger maden godt?": "Maven får mere arbejde.~Næringen bliver væk./Tænderne vokser hurtigere.",
   "Hvor går næringen over i blodet?": "i tyndtarmen~i munden/i spiserøret",
   "Kan man synke, når man ligger ned?": "ja, for muskler skubber maden~ja, men det går kun med vand/nej, for maden falder kun nedad"
  }
 },
 "G3-086": {
  "match|Hvad gør denne del af kroppen? Træk en streg.": {
   "huden": "dækker kroppen og lukker smitte ude",
   "mavesyren": "dræber mange bakterier, vi har spist",
   "snot i næsen": "er klistret og fanger støv fra luften",
   "tårerne": "skyller støv ud af øjet",
   "fimrehårene i luftrøret": "fejer snavs opad, væk fra lungerne",
   "skorpen på et sår": "er et låg, mens ny hud vokser",
   "øjenvipperne": "holder støv væk fra øjet"
  },
  "sort|Hjælper det kroppens forsvar? Sæt ring om svaret.": {
   "lade skorpen være": "ja",
   "vaske hænder efter toilettet": "ja",
   "hoste i ærmet": "ja",
   "pille skorpen af": "nej",
   "bide negle": "nej",
   "drikke af en andens flaske": "nej",
   "pudse næse i et lommetørklæde": "ja",
   "gnide øjnene med snavsede hænder": "nej",
   "nyse ud i luften": "nej",
   "røre ved et åbent sår": "nej",
   "vaske hænder før maden": "ja",
   "vaske et sår med vand": "ja"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Huden er kroppens største forsvar.": "rigtigt",
   "Bakterier er så små, at vi ikke kan se dem.": "rigtigt",
   "Snot er skadeligt for kroppen.": "forkert",
   "Alle mennesker har bakterier på huden.": "rigtigt",
   "Kolde hænder er fri for bakterier.": "forkert",
   "Man skal pille skorpen af så hurtigt som muligt.": "forkert",
   "Vi kan se virus med en almindelig lup.": "forkert",
   "Et nys kan sende dråber langt ud i luften.": "rigtigt",
   "De fleste bakterier er ufarlige for os.": "rigtigt",
   "Bakterier er det samme som sygdom.": "forkert",
   "Tårer kommer kun, når vi er kede af det.": "forkert",
   "Sæbe hjælper med at få smitte af hænderne.": "rigtigt"
  },
  "ask|Hvorfor er det sådan? Sæt kryds.": {
   "Hvorfor hoster du, når du får støv i halsen?": "for at få det op igen~for at synke bedre/for at varme halsen op",
   "Hvorfor skal hænderne vaskes med sæbe og ikke kun med vand?": "Sæben løsner fedt og snavs.~Sæben gør huden tykkere./Vand virker kun, når det er koldt.",
   "Hvorfor kan der gå betændelse i et sår?": "Huden har fået en åbning.~Blodet bliver koldere./Såret er for tørt.",
   "Lægen vasker hænder, før hun ser til et barn. Hvorfor?": "for ikke at give smitte videre~for at få varme hænder/for at vække barnet",
   "Hvorfor løber næsen, når du er forkølet?": "Kroppen skyller virus ud.~Du har drukket for meget vand./Næsen er blevet for kold."
  }
 },
 "G3-604": {
  "cell|Tæl felterne.": {
   "skole – timer": "5 timer|6 timer",
   "bevægelse – timer": "2 timer|1 time|3 timer",
   "skærm – timer": "1 time|3 timer|2 timer"
  },
  "sort|Bliver det lettere at falde i søvn? Sæt ring om svaret.": {
   "fortælle en voksen om dagen": "ja",
   "se en uhyggelig film": "nej",
   "skrue ned for lyset": "ja",
   "gå i seng til fast tid": "ja",
   "få luftet ud i soveværelset": "ja",
   "svare på beskeder i sengen": "nej",
   "lægge skærmen væk en time før": "ja",
   "høre høj musik": "nej",
   "drikke cola om aftenen": "nej",
   "spille et spændende spil i sengen": "nej",
   "have telefonen under puden": "nej",
   "læse i en rolig bog": "ja"
  },
  "cell|Læs striben, og regn.": {
   "Hvor mange timer sover barnet i hele døgnet? – svar": "10 timer|9 timer|11 timer",
   "Hvor mange timer er bevægelse og skærm tilsammen? – svar": "3 timer|4 timer|5 timer"
  },
  "cell|Sammenlign dagene.": {
   "Hvem sover mindst? – svar": "Ella|Amir|Alma|William|Sofie",
   "Hvor mange timer er der til forskel på søvnen? – svar": "2 timer|3 timer",
   "Hvor mange timer sover det barn på syv nætter? – svar": "56 timer|63 timer"
  }
 },
 "G3-916": {
  "match|Hvad er hvad i modellen? Træk en streg.": {
   "en ært, der går rundt om bolden": "Månen, som følger med Jorden",
   "en stærk lampe": "Solen, for den lyser selv",
   "en bold, der drejer": "Jorden, med dag og nat",
   "et klistermærke på bolden": "det sted, hvor vi bor"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Jorden er en planet.": "rigtigt",
   "Når det er dag i Danmark, er det dag i hele verden.": "forkert",
   "Solen bevæger sig rundt om Jorden.": "forkert",
   "Det bliver nat, når Månen dækker for Solen.": "forkert",
   "Månen er mindre end Jorden.": "rigtigt",
   "Det er altid nat et sted på Jorden.": "rigtigt",
   "Månen lyser af sig selv ligesom en lampe.": "forkert",
   "Solen er mindre end Jorden.": "forkert",
   "Alle planeterne bevæger sig rundt om Solen.": "rigtigt",
   "Månen er kun rund, når det er fuldmåne.": "forkert",
   "Månen sender lys fra Solen videre til os.": "rigtigt",
   "På den side, der vender mod Solen, er det dag.": "rigtigt"
  },
  "sort|Hvor lang tid tager det omtrent? Sæt kryds.": {
   "Forår, sommer, efterår og vinter går forbi.": "et år",
   "Månen har været halv, rund og ny.": "fire uger",
   "Det bliver fuldmåne igen.": "fire uger",
   "Du sover og vågner, og en ny dag begynder.": "et døgn",
   "Jorden kommer én gang rundt om Solen.": "et år",
   "Månen kommer én gang rundt om Jorden.": "fire uger",
   "Jorden drejer én gang rundt om sig selv.": "et døgn",
   "Du bliver et år ældre.": "et år",
   "Det bliver lyst, mørkt og lyst igen.": "et døgn"
  },
  "ask|Du er Jorden i legen. Hvordan viser du dag og nat?": {
   "": "Jeg drejer rundt, hvor jeg står.~Jeg går i en stor ring rundt om lampen./Jeg slukker og tænder lampen."
  },
  "ask|Hvor er det nat på Jorden?": {
   "": "på den side, der vender væk fra Solen~overalt på samme tid/på den side, der lige nu er nærmest Månen"
  },
  "ask|Hvordan viser du et år med bolden?": {
   "": "Jeg går hele vejen rundt om lampen.~Jeg drejer bolden én gang./Jeg flytter ærten én gang rundt."
  },
  "ask|Hvorfor ser Månen ud til at skifte form?": {
   "": "Vi ser den lyse del fra forskellige sider.~Jordens skygge flytter sig hen over den hver nat./Månen krymper og vokser lidt hver måned."
  },
  "sort|Sådan er det i modellen. Er det også sådan i virkeligheden? Sæt ring om svaret.": {
   "Ærten går rundt om bolden.": "ja",
   "Lampen er næsten lige så stor som bolden.": "nej",
   "Bolden er tæt på lampen.": "nej",
   "Ærten er mindre end bolden.": "ja",
   "Ærten er lige ved siden af bolden.": "nej",
   "Den ene side af bolden er mørk.": "ja",
   "Et barn holder bolden oppe.": "nej",
   "Lampen kan slukkes.": "nej",
   "Lampen lyser på bolden.": "ja",
   "Bolden drejer rundt om sig selv.": "ja"
  },
  "ask|Hvad skal du ændre, for at modellen ligner virkeligheden mere?": {
   "": "flytte lampen meget længere væk~gøre ærten meget større end lampen/sætte lampen oven på bolden"
  },
  "ask|Klistermærket er på den mørke side af bolden. Hvad er klokken måske i Danmark?": {
   "": "midnat~klokken 8 om morgenen i juni/middag"
  },
  "ask|Bolden står stille, og kun ærten flytter sig. Hvad viser du?": {
   "": "Månens vej rundt om Jorden~hvordan det bliver dag og nat/hvorfor der er fire årstider"
  },
  "ask|Hvad ville der ske, hvis Jorden ikke drejede om sig selv?": {
   "": "Det ville være lyst meget længe på den ene side.~Der ville komme en ny årstid hver uge./Det ville være nat overalt på samme tid."
  }
 },
 "G3-082": {
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Når vi har vinter, er det sommer i Australien.": "rigtigt",
   "I december er dagene korte i Danmark.": "rigtigt",
   "Der er sommer i hele verden på samme tid.": "forkert",
   "Solen er koldere om vinteren.": "forkert",
   "Om sommeren står Solen højt på himlen.": "rigtigt",
   "Om sommeren er Jorden meget tættere på Solen.": "forkert",
   "Dag og nat er lige lange hele året i Danmark.": "forkert",
   "Jorden er et år om at komme rundt om Solen.": "rigtigt",
   "Jordens akse hælder.": "rigtigt",
   "Årstiderne kommer af, at Månen flytter sig.": "forkert",
   "Juni har årets korteste dag i Danmark.": "forkert",
   "Om sommeren hælder Danmark mod Solen.": "rigtigt"
  },
  "cell|Regn med tabellen.": {
   "Hvor meget længere er der lyst i juni end i december? – svar": "10½ time",
   "Hvor mange timer er der mørkt den 21. december? – svar": "17 timer",
   "Hvor længe er der mørkt den 21. juni? – svar": "6½ time",
   "Hvor meget længere er der lyst i marts end i december? – svar": "5 timer",
   "Hvor meget kortere er der lyst i september end i juni? – svar": "5½ time"
  }
 },
 "G3-220": {
  "letters|Skriv 1-4. Årstallet hjælper.": {
   "1961: Jurij Gagarin flyver ud i rummet.": "2|1",
   "2015: Andreas Mogensen flyver til rumstationen.": "4|3",
   "1957: Den første satellit bliver sendt op.": "1",
   "1969: Mennesker går på Månen.": "3|2",
   "1963: Valentina Teresjkova flyver ud i rummet.": "2|1",
   "1998: Den første del af rumstationen bliver sendt op.": "4|3",
   "2023: Andreas Mogensen rejser ud for anden gang.": "4"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Der er ingen luft på Månen.": "rigtigt",
   "Den første satellit fløj op med Andreas Mogensen.": "forkert",
   "Mennesker har været på Solen.": "forkert",
   "På Månen kan man høre fuglene synge.": "forkert",
   "Astronauter svæver inde i rumstationen.": "rigtigt",
   "Alle satellitter har mennesker om bord.": "forkert",
   "En satellit bevæger sig rundt om Jorden.": "rigtigt",
   "Rumstationen står på Månen.": "forkert",
   "Mange satellitter hjælper os med at finde vej.": "rigtigt",
   "En astronaut skal have rumdragt på, når hun går på Månen.": "rigtigt",
   "På rumstationen laver man forsøg.": "rigtigt",
   "Der bor mennesker på Månen nu.": "forkert"
  },
  "match|Hvad skete der det år? Træk en streg.": {
   "1957": "den første satellit",
   "1961": "det første menneske i rummet",
   "1963": "den første kvinde i rummet",
   "1969": "de første skridt på Månen",
   "1998": "den første del af rumstationen",
   "2015": "den første dansker i rummet",
   "2023": "en dansker bor der i et halvt år"
  },
  "cell|Hvor mange år gik der?": {
   "1957-1961 – år": "4",
   "1969-2015 – år": "46",
   "1961-1969 – år": "8",
   "1957-1998 – år": "41",
   "1961-2023 – år": "62",
   "2015-2023 – år": "8",
   "1961-1998 – år": "37",
   "1957-1969 – år": "12",
   "1963-2015 – år": "52"
  },
  "cell|Regn årene ud.": {
   "Hvor mange år gik der fra den første satellit (1957) til Gagarins rejse (1961)? – svar": "4 år",
   "Hvor mange år gik der fra den første gåtur på Månen (1969) til Mogensens første rejse (2015)? – svar": "46 år",
   "Hvor mange år gik der fra Gagarins rejse (1961) til den første gåtur på Månen (1969)? – svar": "8 år",
   "Hvor mange år gik der fra den første satellit (1957) til den første del af rumstationen (1998)? – svar": "41 år",
   "Hvor mange år gik der fra Gagarins rejse (1961) til Mogensens anden rejse (2023)? – svar": "62 år",
   "Hvor mange år gik der fra Mogensens første rejse (2015) til Mogensens anden rejse (2023)? – svar": "8 år",
   "Hvor mange år gik der fra Gagarins rejse (1961) til den første del af rumstationen (1998)? – svar": "37 år",
   "Hvor mange år gik der fra den første satellit (1957) til den første gåtur på Månen (1969)? – svar": "12 år",
   "Hvor mange år gik der fra Teresjkovas rejse (1963) til Mogensens første rejse (2015)? – svar": "52 år"
  }
 },
 "G3-067": {
  "letters|Hvordan kommer vandet op i dit glas? Skriv 1-5.": {
   "Vandet løber i rør hen til din hane.": "5",
   "Regnen siver ned gennem jorden.": "1",
   "Vandet løber gennem et filter af sand.": "4",
   "En pumpe henter grundvandet op.": "2",
   "Vandværket blæser luft i vandet.": "3",
   "Det regner på en mark.": "1",
   "Et lag sand fanger jern og snavs.": "4",
   "Du fylder et glas ved vasken.": "5",
   "Vandværket pumper vandet op.": "3",
   "Vandet bliver til grundvand dybt nede.": "2",
   "Et langt rør og en pumpe henter det op.": "3",
   "Vandet ligger i undergrunden i mange år.": "2",
   "Vandværket renser det og prøver det.": "4",
   "Rør under vejen fører det til skolen.": "5",
   "Vandet siver langsomt ned i sandet.": "1",
   "Vandet løber gennem sand.": "3",
   "Det rene vand står i en stor tank.": "4",
   "Der bliver blæst luft i vandet.": "2",
   "Pumper sender vandet ud i byen.": "5",
   "Grundvandet bliver pumpet op.": "1",
   "Vandet løber ud af hanen.": "5",
   "Vandværket pumper det op.": "3",
   "Vandet bliver filtreret.": "4",
   "Sne smelter på marken.": "1",
   "Vandet siver ned til grundvandet.": "2"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Vandrørene ligger oven på vejen.": "forkert",
   "Vandværket undersøger, om vandet er rent.": "rigtigt",
   "Der er vand nede i jorden.": "rigtigt",
   "Grundvand er vand, der er lavet på vandværket.": "forkert",
   "Vandet fra toilettet bliver ledt tilbage til hanen.": "forkert",
   "Næsten alt drikkevand i Danmark er grundvand.": "rigtigt",
   "Sand holder snavs tilbage.": "rigtigt",
   "Regnen når ned til grundvandet på et minut.": "forkert",
   "Sprøjtegift på jorden kan sive ned til grundvandet.": "rigtigt",
   "Vandet i hanen kommer lige fra søen.": "forkert",
   "Drikkevandet i Danmark er lavet af havvand.": "forkert",
   "Man kan drikke vandet fra hanen i Danmark.": "rigtigt"
  },
  "gap|Skriv ordene, der mangler.": {
   "Regnen siver ned og bliver til ___.": "grundvand",
   "En ___ henter det op.": "pumpe",
   "På vandværket løber det gennem et filter af ___.": "sand",
   "Dybt nede i jorden ligger ___.": "grundvandet",
   "___ pumper det op og renser det.": "Vandværket",
   "Så løber det i ___ ud til husene.": "rør",
   "På vandværket får vandet først ___.": "luft",
   "Så løber det gennem ___, der fanger jern.": "sand",
   "Det rene vand står i en ___.": "tank",
   "Vandet fra hanen har været ___ engang.": "regn",
   "Det sivede ned gennem ___.": "jorden",
   "Vandværket ___ det.": "rensede",
   "En pumpe henter ___ op.": "vandet",
   "Et filter fanger ___ og snavs.": "jern",
   "Vandet bliver undersøgt, før folk må ___ det.": "drikke"
  },
  "cell|Regn. Bruseren bruger 8 liter i minuttet (et eksempel).": {
   "Du er i bad i 5 minutter. Hvor meget vand er det? – svar": "40 liter",
   "Du skærer ned til 3 minutter. Hvor meget vand er det? – svar": "24 liter",
   "Du går fra 5 til 3 minutter. Hvor meget vand sparer du? – svar": "16 liter",
   "Du er i bad i 6 minutter. Hvor meget vand er det? – svar": "48 liter",
   "Du går fra 6 til 3 minutter. Hvor meget vand sparer du? – svar": "24 liter",
   "Du er i bad i 8 minutter. Hvor meget vand er det? – svar": "64 liter",
   "Du skærer ned til 4 minutter. Hvor meget vand er det? – svar": "32 liter",
   "Du går fra 8 til 4 minutter. Hvor meget vand sparer du? – svar": "32 liter",
   "Du er i bad i 10 minutter. Hvor meget vand er det? – svar": "80 liter",
   "Du skærer ned til 5 minutter. Hvor meget vand er det? – svar": "40 liter",
   "Du går fra 10 til 5 minutter. Hvor meget vand sparer du? – svar": "40 liter",
   "Du er i bad i 4 minutter. Hvor meget vand er det? – svar": "32 liter",
   "Du går fra 4 til 3 minutter. Hvor meget vand sparer du? – svar": "8 liter"
  },
  "cell|Regn med tabellen.": {
   "Grundvandet ligger 20 m nede under sand. Hvor mange år tager turen? – svar": "5 år",
   "Hvor langt når vandet ned gennem ler på 10 år? – svar": "5 m",
   "Grundvandet ligger 40 m nede under sand. Hvor mange år tager turen? – svar": "10 år",
   "Hvor langt når vandet ned gennem ler på 20 år? – svar": "10 m",
   "Grundvandet ligger 28 m nede under sand. Hvor mange år tager turen? – svar": "7 år",
   "Hvor langt når vandet ned gennem ler på 6 år? – svar": "3 m",
   "Grundvandet ligger 32 m nede under sand. Hvor mange år tager turen? – svar": "8 år",
   "Hvor langt når vandet ned gennem ler på 30 år? – svar": "15 m",
   "Grundvandet ligger 24 m nede under sand. Hvor mange år tager turen? – svar": "6 år",
   "Hvor langt når vandet ned gennem ler på 40 år? – svar": "20 m"
  },
  "sort|Hvem gør det? Sæt kryds.": {
   "blæse luft i drikkevandet": "vandværk",
   "pumpe det, vi drikker, ud til husene": "vandværk",
   "fange klude fra kloakken med en rist": "renseanlæg",
   "lade grundvandet løbe gennem sand": "vandværk",
   "lade brugt vand løbe ud i en å, når det er gjort rent": "renseanlæg",
   "undersøge, om det kan drikkes": "vandværk",
   "pumpe grundvand op": "vandværk",
   "tage imod vandet fra vaskemaskiner": "renseanlæg",
   "tage imod vandet fra toiletter": "renseanlæg",
   "lade bakterier spise snavset i brugt vand": "renseanlæg"
  }
 },
 "G3-886": {
  "sort|Må det skylles ud i toilettet? Sæt ring om svaret.": {
   "skyllevand": "ja",
   "køkkenrulle": "nej",
   "plaster": "nej",
   "toiletpapir": "ja",
   "tyggegummi": "nej",
   "garn": "nej",
   "en ble": "nej",
   "madolie": "nej",
   "afføring": "ja",
   "tis": "ja"
  },
  "match|Hvor skal det hen? Træk en streg.": {
   "en brugt vådserviet #da3nx-xserviet1": "i skraldespanden på badeværelset",
   "gammel medicin #hospital/medicine": "tilbage til apoteket",
   "en tom flaske med pant #da3nx-obrusflaske": "i automaten i butikken",
   "en rest maling #da3n-ox3-fargburk": "til farligt affald på genbrugsstationen",
   "en brugt vatpind #da3nx-xvatpind1": "i skraldespanden på badeværelset"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Kun fedt kan stoppe et rør.": "forkert",
   "Vandet fra toilettet bliver renset.": "rigtigt",
   "Små ting må gerne skylles ud.": "forkert",
   "Vandet fra toilettet løber lige ud i havet uden at blive renset.": "forkert",
   "En vådserviet går ikke i stykker i vand.": "rigtigt",
   "Madolie holder rørene rene.": "forkert",
   "Vandet fra badet løber ikke ned i kloakken.": "forkert",
   "Toiletpapir falder fra hinanden i vand.": "rigtigt",
   "En vatpind bliver til jord nede i kloakken.": "forkert",
   "Vandet fra vasken løber i rør under gaden.": "rigtigt",
   "Medicin i vandet kan skade fisk.": "rigtigt",
   "Koldt fedt bliver hårdt og kan stoppe et rør.": "rigtigt"
  },
  "letters|Følg vandet. Skriv 1-5.": {
   "Det rene vand løber ud i en å eller i havet.": "5",
   "Det når det store rør under gaden.": "3",
   "Du skyller ud i toilettet.": "1",
   "Vandet bliver renset i renseanlægget.": "4",
   "Vandet løber i røret under huset.": "2",
   "Vandet når kloakken under vejen.": "2",
   "Du trækker i snoren eller trykker på knappen.": "1",
   "Bakterier spiser snavs i store bassiner.": "4",
   "En rist i renseanlægget fanger klude og affald.": "3",
   "Det rene vand løber ud.": "5",
   "Vandet løber ned i afløbet.": "2",
   "Renseanlægget fjerner snavset.": "4",
   "Vandet kommer ud i naturen igen.": "5",
   "Du vasker hænder.": "1",
   "Det møder vand fra andre huse i det store rør.": "3",
   "Det rensede vand løber ud i havet.": "5",
   "Kloakken fører det til renseanlægget.": "3",
   "Vaskemaskinen pumper vandet ud.": "1",
   "Vandet løber ud af huset i et rør.": "2",
   "Sand og snavs synker til bunds.": "4",
   "Vandet løber ned i risten i gulvet.": "2",
   "I renseanlægget bliver det renset.": "4",
   "Det løber videre under gaden.": "3",
   "Det ender i en å eller i havet.": "5",
   "Du tager et bad.": "1"
  },
  "ask|En ske madolie ser ud af lidt. Hvorfor er det alligevel et problem?": {
   "": "Mange husstande gør det samme.~Olien får vandet i røret til at koge./Olien gør vandet dyrere."
  },
  "ask|Hvad sker der, når mange skyller vådservietter ud?": {
   "": "De bliver til en stor prop i røret.~De bliver opløst helt på få minutter./De gør røret rent indeni."
  },
  "ask|Hvorfor er der en rist i renseanlægget?": {
   "": "for at fange det, der ikke hører til~for at fange fisk/for at varme vandet op"
  },
  "ask|Hvorfor må medicin ikke i toilettet?": {
   "": "Dyr i vandet kan tage skade.~Pillerne er for tunge til røret./Vandet bliver rødt."
  }
 },
 "G3-864": {
  "art|Hvor varmt er det? Skriv graderne under termometeret.": {
   "man.": "12|10|16|6|18",
   "tirs.": "16|14|12|10|20",
   "tors.": "14|6|18|12",
   "fre.": "20|12|14|16",
   "ons.": "18|20|14|10"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "En høj søjle viser et stort tal.": "rigtigt",
   "Man skal måle på et nyt sted hver dag.": "forkert",
   "Minus ti grader er varmere end nul grader.": "forkert",
   "Det er varmest lige efter solopgang.": "forkert",
   "Regn måles i millimeter.": "rigtigt",
   "En vejrstation måler vejret hele døgnet.": "rigtigt",
   "Den laveste søjle viser den varmeste dag.": "forkert",
   "Minus fem grader er koldere end nul grader.": "rigtigt",
   "Regnmåleren skal stå frit og ikke under et træ.": "rigtigt",
   "Det er altid koldere, når det regner.": "forkert",
   "Termometeret viser, hvor meget det regner.": "forkert",
   "Termometeret skal hænge i skyggen, når man måler.": "rigtigt"
  },
  "cell|Læs tabellen, og svar.": {
   "Hvilken dag var det varmest? – svar": "torsdag|fredag|mandag|onsdag",
   "Hvilken dag var det koldest? – svar": "onsdag|mandag|fredag|tirsdag",
   "Hvor mange grader er der til forskel? – svar": "12 grader|14 grader"
  },
  "cell|Regn med tabellen.": {
   "Hvor meget regn faldt der i alt? – svar": "22 mm|28 mm|26 mm|32 mm",
   "Hvor mange dage var der ingen regn? – svar": "2 dage|1 dag"
  }
 },
 "G3-904": {
  "pick|Hvad skal du have med ud? Sæt to krydser.": {
   "solbriller #summer/sunglasses": "nej",
   "paraply #weather/umbrella": "nej",
   "kælk #winter/sled": "nej",
   "gummistøvler #clothing/rain_boots": "JA",
   "vanter #winter/mittens": "JA",
   "halstørklæde #clothing/scarf": "JA",
   "solcreme #beach/sunscreen": "nej",
   "drikkedunk #trinkflasche": "JA",
   "regnjakke #regnjacka": "JA"
  },
  "match|Hvem har brug for vejrudsigten til hvad? Træk en streg.": {
   "badegæsten": "vil vide, hvor varmt vandet og luften er",
   "fiskeren": "vil vide, hvor høje bølgerne bliver",
   "piloten": "vil flyve uden om torden",
   "landmanden": "vil høste, mens kornet er tørt",
   "havemanden": "dækker planter til, før der kommer nattefrost",
   "saltvognens chauffør": "skal ud, før vejen fryser til"
  },
  "cell|Læs tabellen. Skriv dagen.": {
   "Hvilken dag passer bedst til en grillfest ude? – svar": "lørdag|fredag|søndag",
   "Hvilken dag skal en lille båd blive i havn? – svar": "fredag|lørdag|søndag",
   "Hvilken dag er det koldest? – svar": "fredag|søndag|lørdag"
  },
  "ask|Hvad betyder det? Sæt kryds.": {
   "Hvad betyder m/s?": "meter pr. sekund~meget stærk vind/minutter pr. sol",
   "Hvad gør DMI, når vejret kan blive farligt?": "sender et varsel ud~lukker for radioen/venter til næste dag",
   "Hvorfor er vejrudsigten ikke altid rigtig?": "Vejret kan ændre sig.~DMI måler kun om natten./Der er for få skyer.",
   "Vejrudsigten siger, at regn er sandsynligt. Hvad betyder det?": "Det kommer nok til at regne.~Det regnede i går./Det regner lige nu."
  },
  "cell|Læs tabellen. Skriv hvornår.": {
   "Hvornår blæser det mest? – svar": "eftermiddag|morgen",
   "Hvornår er det koldest? – svar": "morgen"
  }
 },
 "G3-166": {
  "sort|Er det vejr eller klima? Sæt kryds.": {
   "April er som regel en tør måned i Danmark.": "klima",
   "Vintrene er mildere end for 50 år siden.": "klima",
   "I ørkenen falder der næsten aldrig regn.": "klima",
   "Her til morgen var der tåge.": "vejr",
   "Der falder mere regn på et år end i 1960’erne.": "klima",
   "Juli er som regel en af årets varmeste måneder.": "klima",
   "I sidste uge var der tordenvejr.": "vejr",
   "Danmark har fire årstider.": "klima",
   "I går blæste det kraftigt.": "vejr",
   "Lige nu skinner solen.": "vejr",
   "I morgen bliver der 20 grader.": "vejr",
   "I dag regner det.": "vejr",
   "Stormen væltede vores trampolin.": "vejr",
   "I Nordnorge er vintrene lange og kolde.": "klima",
   "Først på eftermiddagen kommer der byger.": "vejr",
   "I denne uge har det været over 25 grader.": "vejr",
   "Lynet slog ned i et træ i går.": "vejr",
   "Der er færre dage med frost end før.": "klima",
   "I gennemsnit er december koldere end oktober.": "klima",
   "Lørdag faldt årets første sne.": "vejr",
   "Søndag var der sol fra morgen til aften.": "vejr",
   "I Danmark er efteråret den vådeste tid.": "klima",
   "Danmark er blevet cirka en grad varmere på 30 år.": "klima",
   "Ved Middelhavet er somrene som regel tørre.": "klima"
  },
  "cell|Læs diagrammet.": {
   "I hvilken periode var det koldest? – svar": "1961-1990",
   "I hvilken periode var det varmest? – svar": "1991-2020",
   "Hvor varmt var det i gennemsnit i 1961-1990? – svar": "7,7 grader",
   "Hvor varmt var det i gennemsnit i 1991-2020? – svar": "8,7 grader",
   "I hvilken periode var der 8,7 grader? – svar": "1991-2020",
   "I hvilken periode faldt der mest regn? – svar": "1991-2020",
   "Hvor meget regn faldt der på et år i 1961-1990? – svar": "712 mm",
   "Er der kommet mindre eller mere regn? – svar": "mere",
   "Hvor meget regn faldt der på et år i 1991-2020? – svar": "759 mm",
   "I hvilken periode faldt der mindst regn? – svar": "1961-1990"
  },
  "match|Hvem gør hvad? Træk en streg.": {
   "kommunen": "anlægger cykelstier|lader busserne køre på el|planter træer langs gaderne|rydder sne på cykelstierne|henter affaldet sorteret",
   "en elev": "cykler eller går i skole|slukker lyset i et tomt rum|tager kun den mad, der bliver spist|lapper sin cykel|låner legetøj af en ven",
   "Folketinget": "vedtager love for hele landet|bestemmer afgiften på benzin|vedtager en lov om klimaet|giver penge til ny forskning|vedtager landets regler for havvindmøller",
   "skolen": "smider mindre mad ud i kantinen|har en uge uden biler ved porten|lærer børnene at sortere affald|slukker maskiner om natten|bruger papir på begge sider"
  },
  "cell|Sammenlign de to perioder.": {
   "Hvor mange grader varmere var den sidste periode? – svar": "1 grad",
   "Hvor mange år er der i hver periode? – svar": "30 år",
   "Hvor mange grader koldere var den første periode? – svar": "1 grad",
   "Hvis det blev én grad varmere endnu, hvor varmt ville det så være? – svar": "9,7 grader",
   "Hvilken periode ligger under 8 grader? – svar": "1961-1990",
   "Hvor meget mangler den sidste periode for at nå 9 grader? – svar": "0,3 grader",
   "Hvor meget mangler den første periode for at nå 8 grader? – svar": "0,3 grader"
  }
 },
 "G3-723": {
  "sort|Lyser pæren? Sæt ring om svaret.": {
   "Ledningen går hele vejen rundt. #da3n-sx3-kretsok": "ja",
   "Der sidder et viskelæder i kredsløbet. #da3n-sx3-kretssudd": "nej",
   "Der sidder en papirclips i kredsløbet. #da3n-sx3-kretsgem": "ja",
   "Kontakten er lukket. #da3n-sx3-kretsstangd": "ja",
   "Kontakten er åben. #da3n-sx3-kretsoppen": "nej",
   "Ledningen er løs ét sted. #da3n-sx3-kretsglapp": "nej"
  },
  "sort|Leder tingen strøm? Sæt ring om svaret.": {
   "en mønt": "ja",
   "et rør af plast": "nej",
   "et stykke sølvpapir af aluminium": "ja",
   "en nøgle af metal": "ja",
   "en ske af stål": "ja",
   "et viskelæder": "nej",
   "en ballon": "nej",
   "en kugle af glas": "nej",
   "en lineal af træ": "nej",
   "et søm af jern": "ja",
   "et stykke pap": "nej",
   "en snor af uld": "nej",
   "en saks af stål": "ja"
  },
  "ask|Hvordan virker kredsløbet? Sæt kryds.": {
   "Pæren lyser ikke. Hvad undersøger du først?": "om alle ledninger sidder fast~om ledningerne er lange nok/om pæren er varm nok endnu",
   "Hvorfor er der plast rundt om ledningen af kobber?": "Plast leder ikke strøm.~Plast får strømmen til at løbe hurtigere./Plast gør ledningen tungere.",
   "Hvor kommer strømmen fra i dit forsøg?": "fra batteriet~fra ledningens plast/fra pæren",
   "Batteriet er fladt. Hvad gør pæren?": "Den lyser svagt eller slet ikke.~Den lyser stærkere end før./Den skifter farve til rød.",
   "Hvad gør en kontakt?": "åbner og lukker kredsløbet~gør strømmen stærkere og stærkere/lader batteriet op",
   "Du løsner den ene ledning. Hvad sker der?": "Pæren slukker med det samme.~Batteriet bliver fladt med det samme./Pæren lyser halvt så kraftigt."
  },
  "fill|Skriv konklusionen færdig.": {
   "Tingen, der leder strøm, er": "sømmet|nøglen|gaflen|mønten|papirclipsen",
   "Den anden ting er lavet af": "plast|glas|uld|træ|gummi"
  }
 },
 "G3-724": {
  "sort|Er det sikkert eller farligt? Sæt kryds.": {
   "stikke en saks i en stikkontakt": "farligt",
   "tørre hænderne, før du tænder lyset": "sikkert",
   "bruge et stik, der er gået i stykker": "farligt",
   "flyve med drage langt fra ledninger": "sikkert",
   "sige til en voksen, at en ledning er slidt": "sikkert",
   "oplade tabletten på bordet, mens du er vågen": "sikkert",
   "gå ind på jernbanen for at hente en bold": "farligt",
   "oplade mobilen under hovedpuden": "farligt",
   "holde på selve stikket, når du trækker det ud": "sikkert",
   "bruge en hårtørrer ved et fyldt badekar": "farligt",
   "lade en voksen rense brødristeren": "sikkert",
   "klatre i en mast med elledninger": "farligt"
  },
  "match|Hvad hører sammen? Træk en streg.": {
   "et gult skilt med et lyn": "advarer mod farlig strøm",
   "elektrikeren": "har lært at sætte lamper op",
   "vand": "kan lede strømmen til kroppen",
   "børnesikringen i stikkontakten": "holder små ting ude af hullerne",
   "HPFI-afbryderen": "slår strømmen fra ved en fejl",
   "plast rundt om ledningen": "holder strømmen inde"
  },
  "ask|Hvad gør du? Sæt kryds.": {
   "På en dør er der et gult skilt med et lyn. Hvad gør du?": "Jeg lader døren være lukket.~Jeg banker på og venter./Jeg åbner døren på klem og kigger ind.",
   "Ledningen til lampen er slidt, og du ser kobber. Hvad gør du?": "Jeg rører den ikke og siger til en voksen, at ledningen er i stykker.~Jeg slukker lampen og læser videre ved siden af den./Jeg vikler tape om den.",
   "Der er spildt vand på gulvet ved en stikkontakt. Hvad gør du?": "Jeg bliver ude af vandet og kalder på en voksen.~Jeg tager først stikket ud./Jeg tørrer det hurtigt op med en klud.",
   "Din drage hænger i en højspændingsledning. Hvad gør du?": "Jeg lader dragen hænge og går langt væk.~Jeg slår den ned med en pind./Jeg trækker forsigtigt i snoren, til den falder.",
   "Opladeren er meget varm og lugter. Hvad gør du?": "Jeg rører den ikke og henter en voksen.~Jeg køler den med et glas vand./Jeg lægger den under et tæppe, så den ikke lugter.",
   "Ledningen på din lampe når ikke hen til stikkontakten. Hvad gør du?": "Jeg flytter lampen tættere på.~Jeg binder to ledninger sammen./Jeg strækker ledningen, så den er helt stram.",
   "Hvorfor laver elektrikeren ikke noget, før strømmen er slået fra?": "Strømmen kan løbe gennem kroppen.~Lampen bliver for lys./Ledningen bliver kortere af det.",
   "Et lille barn leger ved en stikkontakt med en ske. Hvad gør du?": "Jeg kalder barnet hen til mig og henter en voksen med det samme.~Jeg giver barnet en ske af træ, så det kan lege videre dér./Jeg viser barnet, hvordan man gør det uden at få stød.",
   "En ven vil klatre op i en mast efter en ballon. Hvad siger du?": "Lad være, for ledningerne deroppe er farlige.~Tag handsker på først, så er det ikke farligt./Vent, til det holder op med at regne.",
   "Der kommer røg fra brødristeren. Hvad gør du?": "Jeg råber på en voksen og går væk.~Jeg hælder vand ned i den./Jeg tager brødet op med en gaffel.",
   "Lyset går i hele huset. Hvad gør du?": "Jeg venter, mens en voksen ser på afbryderen.~Jeg skruer en pære ud for at se, om den er varm./Jeg stikker en skruetrækker i kontakten."
  }
 },
 "G3-725": {
  "match|Hvilken energikilde er det? Træk en streg.": {
   "#farm animals/cow": "Gylle og madaffald bliver til gas i en tank.",
   "#erdgas": "Den brænder med en blå flamme.",
   "#solaranlage": "Lys rammer pladerne på taget.",
   "#windrad": "Vingerne drejer, når det blæser.",
   "#da3n-ox3-bilolja": "Den er tyk og bliver pumpet op fra dybt nede."
  },
  "sort|Sparer det på strøm og varme, eller er det spild?": {
   "lade lyset brænde hele natten": "spild",
   "tage et kort bad": "sparer",
   "koge en hel gryde vand til én kop te": "spild",
   "hænge tøjet til tørre på en snor": "sparer",
   "tage en trøje på i stedet for at skrue op for varmen": "sparer",
   "fylde opvaskemaskinen helt, før den starter": "sparer",
   "lade køleskabet stå åbent": "spild",
   "slukke lyset, når du går": "sparer",
   "slukke skærmen, når ingen bruger den": "sparer",
   "lade fjernsynet køre, når ingen ser det": "spild",
   "vaske én trøje ad gangen i maskinen": "spild",
   "have vinduet åbent over en varm radiator": "spild"
  },
  "sort|Slipper energikilden op en dag? Sæt kryds.": {
   "olie": "slipper op",
   "gas fra gylle og madaffald": "slipper ikke op",
   "sollys": "slipper ikke op",
   "vind": "slipper ikke op",
   "kul": "slipper op",
   "bølger på havet": "slipper ikke op",
   "benzin, der er lavet af olie": "slipper op",
   "naturgas": "slipper op"
  },
  "cell|Læs diagrammet.": {
   "Hvor kommer den største del af strømmen fra? – svar": "fra vinden",
   "Hvor mange flere dele kommer fra vind end fra sol? – svar": "44",
   "Hvilken af de fire giver den mindste del? – svar": "biogas",
   "Hvor mange dele giver vind og sol tilsammen? – svar": "64",
   "Hvad giver mest: træ og halm eller sol? – svar": "træ og halm",
   "Hvor mange flere dele kommer fra vind end fra biogas? – svar": "52",
   "Hvilken energikilde giver mere end halvdelen? – svar": "vind",
   "Hvor mange dele giver sol og biogas tilsammen? – svar": "12",
   "Hvad giver mindre: sol eller biogas? – svar": "biogas",
   "Hvor mange dele giver alle fire tilsammen? – svar": "82"
  },
  "cell|Regn med diagrammet.": {
   "Hvor mange flere kWh laver de om sommeren end om vinteren? – svar": "130 kWh",
   "Skolen bruger 160 kWh på en uge. Hvor mange mangler der om efteråret? – svar": "120 kWh|125 kWh|115 kWh|130 kWh",
   "Hvor mange kWh laver de om foråret og om efteråret tilsammen? – svar": "120 kWh",
   "Hvor mange flere kWh laver de om foråret end om efteråret? – svar": "50 kWh",
   "Hvor mange færre kWh laver de om foråret end om sommeren? – svar": "55 kWh",
   "Hvor mange kWh laver de om sommeren og om vinteren tilsammen? – svar": "155 kWh"
  }
 },
 "G3-089": {
  "letters|Fra vinden til lampen. Skriv 1-4.": {
   "Vingerne på vindmøllen drejer rundt.": "2",
   "Du tænder på kontakten, og lampen lyser.": "4",
   "Generatoren i toppen laver strøm.": "3",
   "Vinden blæser over marken.": "1"
  },
  "art|Pilen betyder: giver energi til. Skriv ordet, der mangler.": {
   "": "græs|får|æble|ko|gulerod"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Vindmøllen skal brænde olie for at dreje.": "forkert",
   "Mad har ikke noget med energi at gøre.": "forkert",
   "I en brødrister bliver strøm til varme.": "rigtigt",
   "En energikæde begynder ofte med Solen.": "rigtigt",
   "Vindmøllen laver strøm, når det er vindstille.": "forkert",
   "I Danmark kommer meget strøm fra vinden.": "rigtigt",
   "Vindmøllen laver mere strøm, når det blæser godt.": "rigtigt",
   "Man kan ikke se strømmen i ledningen.": "rigtigt",
   "Lampen giver energi til vindmøllen.": "forkert",
   "Vinden bliver lavet af vindmøller.": "forkert",
   "Strøm løber bedst gennem en snor.": "forkert",
   "Din krop får energi fra mad.": "rigtigt"
  },
  "letters|Fra vinden til toget. Skriv 1-4.": {
   "Generatoren i toppen laver strøm.": "3",
   "Togets motor får strøm, og toget kører.": "4",
   "Vingerne på vindmøllen drejer rundt.": "2",
   "Vinden blæser over marken.": "1"
  },
  "letters|Fra vinden til ovnen. Skriv 1-4.": {
   "Vingerne på vindmøllen drejer rundt.": "2",
   "Du tænder for ovnen, og den bliver varm.": "4",
   "Vinden blæser over marken.": "1",
   "Generatoren i toppen laver strøm.": "3"
  },
  "letters|Fra vinden til køleskabet. Skriv 1-4.": {
   "Vingerne på vindmøllen drejer rundt.": "2",
   "Generatoren i toppen laver strøm.": "3",
   "Vinden blæser over marken.": "1",
   "Køleskabet får strøm og holder maden kold.": "4"
  },
  "letters|Fra vinden til computeren. Skriv 1-4.": {
   "Generatoren i toppen laver strøm.": "3",
   "Du tænder computeren, og skærmen lyser.": "4",
   "Vinden blæser over marken.": "1",
   "Vingerne på vindmøllen drejer rundt.": "2"
  },
  "letters|Fra vinden til lampen. Skriv 1-5.": {
   "Vinden blæser over marken.": "1",
   "Generatoren i toppen laver strøm.": "3",
   "Du tænder på kontakten, og lampen lyser.": "5",
   "Vingerne på vindmøllen drejer rundt.": "2",
   "Strømmen løber gennem kabler til huset.": "4"
  },
  "letters|Fra Solen til barnet. Skriv 1-5.": {
   "Græsset vokser.": "2",
   "Barnet drikker mælken og kan løbe.": "5",
   "Koen giver mælk.": "4",
   "Solen skinner på græsset.": "1",
   "Koen spiser græsset.": "3",
   "Kernerne bliver malet til mel.": "3",
   "Solen skinner på marken med rug.": "1",
   "Barnet spiser brødet og kan cykle.": "5",
   "Kornet vokser og bliver modent.": "2",
   "Bageren bager brød af melet.": "4",
   "Landmanden tager kartoflerne op.": "3",
   "Barnet spiser dem og kan danse.": "5",
   "Kartoflerne bliver kogt.": "4",
   "Planten vokser og danner knolde.": "2",
   "Solen skinner på kartoffelmarken.": "1",
   "Æblerne bliver presset til saft.": "4",
   "Barnet drikker saften og kan klatre.": "5",
   "Der kommer blomster og senere æbler.": "2",
   "Solen skinner på æbletræet.": "1",
   "Æblerne bliver plukket.": "3",
   "Små dyr spiser algerne.": "3",
   "Solen skinner på havet.": "1",
   "Små alger vokser i vandet.": "2",
   "Barnet spiser fisken og kan svømme.": "5",
   "Fisken spiser de små dyr.": "4"
  },
  "ask|Hvorfor står mange vindmøller ude i havet?": {
   "": "Der blæser det mere og mere jævnt.~Der er flest lamper./Der er vandet altid varmere end luften."
  },
  "letters|Fra vinden til toget. Skriv 1-5.": {
   "Vingerne på vindmøllen drejer rundt.": "2",
   "Generatoren i toppen laver strøm.": "3",
   "Togets motor får strøm, og toget kører.": "5",
   "Vinden blæser over marken.": "1",
   "Strømmen løber gennem kabler til jernbanen.": "4"
  },
  "ask|Hvor kommer energien i mælken fra til at begynde med?": {
   "": "fra Solen~fra køleskabet/fra mælkekartonen"
  },
  "letters|Fra vinden til ovnen. Skriv 1-5.": {
   "Du tænder for ovnen, og den bliver varm.": "5",
   "Vinden blæser over marken.": "1",
   "Strømmen løber gennem kabler til køkkenet.": "4",
   "Vingerne på vindmøllen drejer rundt.": "2",
   "Generatoren i toppen laver strøm.": "3"
  },
  "ask|Hvad sker der med kæden, hvis det er helt vindstille?": {
   "": "Møllen laver ingen strøm.~Lampen bliver til vind./Vingerne drejer hurtigere."
  },
  "letters|Fra vinden til køleskabet. Skriv 1-5.": {
   "Køleskabet får strøm og holder maden kold.": "5",
   "Vinden blæser over marken.": "1",
   "Vingerne på vindmøllen drejer rundt.": "2",
   "Strømmen løber gennem kabler til køkkenet.": "4",
   "Generatoren i toppen laver strøm.": "3"
  },
  "letters|Fra vinden til computeren. Skriv 1-5.": {
   "Strømmen løber gennem kabler til skolen.": "4",
   "Generatoren i toppen laver strøm.": "3",
   "Vinden blæser over marken.": "1",
   "Du tænder computeren, og skærmen lyser.": "5",
   "Vingerne på vindmøllen drejer rundt.": "2"
  },
  "gap|Skriv ordene, der mangler. To ord bliver til overs.": {
   "Når det blæser, får ___ vingerne til at dreje.": "vinden",
   "De driver ___, som laver strøm.": "generatoren",
   "Strømmen løber gennem ___ til lampen.": "kabler",
   "Når det blæser, drejer ___.": "vingerne",
   "Generatoren laver ___.": "strøm",
   "Lampen giver os ___.": "lys",
   "Vindmøllen fanger energi fra ___.": "vinden",
   "Inde i toppen sidder ___.": "generatoren",
   "Den laver strøm til huset, og i ovnen bliver strømmen til ___.": "varme",
   "___ får græsset til at vokse.": "Solen",
   "Koen spiser ___ og giver mælk.": "græsset",
   "Koen spiser græsset og giver ___.": "mælk",
   "Rugen vokser, når ___ skinner.": "Solen",
   "Bageren laver ___ af melet.": "brød",
   "Barnet får ___ til at cykle.": "energi"
  },
  "ask|Hvad giver dig energi til at cykle op ad en bakke?": {
   "": "maden, du har spist~cyklens dæk/vejen under dig"
  },
  "ask|Hvorfor er vingerne på en vindmølle meget lange?": {
   "": "De fanger mere vind.~De holder skyerne væk./De skal kunne røre jorden."
  },
  "ask|Hvad bliver strømmen til i en elkedel?": {
   "": "varme~mad/vind"
  },
  "ask|Hvor får et græskar sin energi fra?": {
   "": "fra sollyset~fra Månen om natten/fra den kolde jord"
  }
 },
 "G3-428": {
  "match|Hvad gør delen? Træk en streg.": {
   "det klare glas foran på lygten": "beskytter pæren og lader lyset komme ud",
   "skålen af metal": "laver lyden",
   "spændet på lygten": "holder den fast på styret",
   "batteriet i lygten": "giver strøm",
   "kontakten på lygten": "tænder og slukker lyset",
   "armen på cykelklokken": "tager imod trykket fra tommelfingeren",
   "tandhjulene i klokken": "får noget til at dreje hurtigt"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Lygten foran på cyklen skal lyse rødt.": "forkert",
   "En cykel skal have en klokke.": "rigtigt",
   "En fjeder går tilbage, når man slipper den.": "rigtigt",
   "Tandhjul virker bedst uden tænder.": "forkert",
   "Lygten lyser, når kredsløbet er åbent.": "forkert",
   "Alle dele skal virke sammen.": "rigtigt",
   "Klokken ringer lige godt, når en del mangler.": "forkert",
   "Kæden gør det tungere at træde.": "forkert",
   "Cykellygter er til regnvejr og ikke til mørke.": "forkert",
   "Cykelklokken virker uden strøm.": "rigtigt",
   "En kæde kan flytte kraften fra ét hjul til et andet.": "rigtigt",
   "Man kan skille en ting ad for at se på delene.": "rigtigt"
  },
  "letters|Sådan virker cykelklokken. Skriv 1-4.": {
   "De rammer skålen, og det ringer.": "4",
   "Armen drejer tandhjulene.": "2",
   "Tommelfingeren trykker på armen.": "1",
   "Små metalstykker bliver slynget rundt.": "3"
  },
  "ask|Hvad er der galt? Sæt kryds.": {
   "Saksen klipper kun, når man presser hårdt. Hvad hjælper?": "at spænde skruen i midten~at klippe hurtigere i papiret/at male håndtaget",
   "Cykelklokken er fuld af rust. Hvad sker der?": "Delene sidder fast, og den ringer svagt.~Klokken ringer af sig selv./Lyden bliver både højere og længere end før.",
   "Kuglepennen skriver ikke, men spidsen er ude. Hvad er der nok galt?": "Den er løbet tør for blæk.~Fjederen er blevet alt for lang./Papiret er for tyndt.",
   "Cykelkæden er tør og rusten. Hvad hjælper?": "lidt olie på kæden~et nyt batteri i lygten/mere luft i dækkene",
   "Cykellygten lyser ikke. Pæren er hel. Hvad prøver du først?": "at skifte batteriet~at pudse glasset grundigt/at vende den om"
  },
  "letters|Sådan virker cykellygten. Skriv 1-4.": {
   "Kredsløbet bliver lukket.": "2",
   "Pæren lyser.": "4",
   "Strømmen løber fra batteriet til pæren.": "3",
   "Du trykker på kontakten.": "1"
  },
  "letters|Sådan virker en tøjklemme. Skriv 1-4.": {
   "Du klemmer de to ender sammen.": "1",
   "Du slipper, og fjederen holder trøjen fast.": "4",
   "Klemmen åbner sig foran.": "2",
   "Du sætter den over trøjen.": "3"
  },
  "letters|Sådan virker cyklen. Skriv 1-4.": {
   "Pedalen drejer det store tandhjul.": "2",
   "Kæden trækker det lille tandhjul bagtil rundt.": "3",
   "Foden træder på pedalen.": "1",
   "Baghjulet drejer, og cyklen kører frem.": "4"
  },
  "letters|Sådan virker en kuglepen med knap. Skriv 1-4.": {
   "Knappen skubber røret med blæk frem.": "2",
   "Kuglen i spidsen lægger blæk på papiret.": "4",
   "Du trykker på knappen.": "1",
   "Spidsen kommer ud af hullet.": "3"
  },
  "ask|Find fejlen. Sæt kryds.": {
   "Klokken siger kun klik. Skålen er faldet af. Hvorfor ringer den ikke?": "Der er ikke noget metal at slå på.~Der mangler strøm i armen./Tandhjulene er for store.",
   "Der er kommet vand ind i lygten, og den blinker. Hvad gør du?": "tager batteriet ud og lader den tørre~hælder olie ned til batteriet i lygten/tænder den hele natten",
   "Lygten sidder løst og peger ned på hjulet. Hvilken del skal du se på?": "spændet~batteriet/pæren",
   "Lygten lyser, når du trykker, men slukker, når du slipper. Hvad er i stykker?": "kontakten~glasset foran/spændet på styret",
   "Armen på klokken går ikke tilbage. Hvad er der nok i stykker?": "fjederen~skålen/styret"
  }
 },
 "G3-722": {
  "fill|Trækker de i hinanden, eller skubber de? Skriv ordet.": {
   "De #da3nx-xmag-ns": "trækker",
   "De #da3nx-xmag-ss": "skubber",
   "De #da3nx-xmag-nn": "skubber",
   "De #da3nx-xmag-sn": "trækker"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "En magnet kan virke uden at røre tingen.": "rigtigt",
   "Nogle magneter er stærkere end andre.": "rigtigt",
   "Kompasnålen er en magnet.": "rigtigt",
   "En magnet tiltrækker alt metal.": "forkert",
   "En stor magnet er stærkere end alle små.": "forkert",
   "En magnet tiltrækker jern.": "rigtigt",
   "Polerne forsvinder, når magneten knækker.": "forkert",
   "Den røde ende er stærkere end den blå.": "forkert",
   "Magneten får sin kraft fra et batteri.": "forkert",
   "En magnet er stærkest ved polerne.": "rigtigt",
   "En magnet virker gennem et ark papir.": "rigtigt",
   "En magnet kan nøjes med én pol.": "forkert"
  },
  "cell|Tre magneter hænger sammen på række. Skriv N eller S ved spørgsmålstegnene.": {
   "N-S N-? ?-S – første ?": "S",
   "N-S N-? ?-S – andet ?": "N",
   "S-N ?-N S-? – første ?": "S",
   "S-N ?-N S-? – andet ?": "N",
   "N-S ?-S N-? – første ?": "N",
   "N-S ?-S N-? – andet ?": "S",
   "S-N S-? ?-N – første ?": "N",
   "S-N S-? ?-N – andet ?": "S",
   "S-N S-? S-? – første ?": "N",
   "S-N S-? S-? – andet ?": "N",
   "N-S ?-S ?-S – første ?": "N",
   "N-S ?-S ?-S – andet ?": "N",
   "N-S N-? N-? – første ?": "S",
   "N-S N-? N-? – andet ?": "S",
   "S-N ?-N ?-N – første ?": "S",
   "S-N ?-N ?-N – andet ?": "S"
  },
  "ask|Tænk på polerne. Sæt kryds.": {
   "To legetøjsvogne med magneter klikker sammen. Hvilke poler mødes?": "nord og syd~nord og nord/syd og syd",
   "En magnet knækker i to stykker. Hvad har hvert stykke?": "en nordpol og en sydpol~ingen poler/kun en nordpol",
   "En magnet svæver over en anden. Hvilke poler vender mod hinanden?": "to ens poler~Det betyder ikke noget./to forskellige poler",
   "To magneter hænger sammen. Du vender den ene om. Hvad mærker du?": "De skubber hinanden væk.~De hænger lige så godt sammen./De mister al deres kraft."
  },
  "fill|Hvad ved du nu? Skriv nordpol eller sydpol.": {
   "Side A er en": "nordpol|sydpol",
   "Den anden ende er en": "sydpol|nordpol"
  }
 },
 "G3-222": {
  "sort|Er tingen styret af et program? Sæt ring om svaret.": {
   "en elevator": "ja",
   "et lyskryds": "ja",
   "en blyant": "nej",
   "en skovl": "nej",
   "en robotplæneklipper": "ja",
   "en flaskeautomat": "ja",
   "en grydeske af træ": "nej",
   "en skruetrækker": "nej",
   "en saks": "nej",
   "en vaskemaskine": "ja",
   "en dør, der åbner af sig selv": "ja",
   "en hammer": "nej"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Et computerspil følger et program.": "rigtigt",
   "Det er mennesker, der skriver programmer.": "rigtigt",
   "Et program kan ikke laves om.": "forkert",
   "En sensor finder selv på nye ideer.": "forkert",
   "En cykelklokke følger et program.": "forkert",
   "En robot skal have et program for at virke.": "rigtigt",
   "En sensor måler for eksempel lys eller varme.": "rigtigt",
   "En robot har følelser ligesom et menneske.": "forkert",
   "Et lyskryds skifter i en bestemt rækkefølge.": "rigtigt",
   "Der kan være fejl i et program.": "rigtigt",
   "En robot gætter selv, hvad man mener.": "forkert",
   "Alle ting i et hjem har et program.": "forkert",
   "To robotter med det samme program gør det samme, når alt andet er ens.": "rigtigt",
   "En uklar ordre giver let en fejl i programmet.": "rigtigt",
   "Fejl i et program skal findes og rettes.": "rigtigt",
   "En lyssensor måler, hvor meget det larmer.": "forkert",
   "Rækkefølgen i et program er lige meget.": "forkert",
   "En maskine forstår, hvad man mener, selv om programmet er forkert.": "forkert",
   "En robot gør noget nyt hver gang uden et program.": "forkert",
   "Når programmet er slut, stopper maskinen.": "rigtigt",
   "En sensor, der er snavset, kan måle forkert.": "rigtigt",
   "Når batteriet er fladt, virker programmet hurtigere.": "forkert"
  },
  "match|Hvornår går den i gang? Træk en streg.": {
   "radiatoren med termostat": "Der er blevet for koldt i stuen.",
   "røgalarmen i loftet": "Der er røg i luften.",
   "køleskabets lampe": "Lågen bliver åbnet.",
   "robotplæneklipperen": "Klokken er blevet det, som ejeren har valgt.",
   "skydedøren i butikken": "Nogen bevæger sig foran den.",
   "håndtørreren på toilettet": "Nogen holder våde fingre under den.",
   "gadelygten": "Det bliver mørkt."
  },
  "letters|Sådan vasker vaskemaskinen. Skriv 1-5.": {
   "Der løber vand og sæbe ind til tøjet.": "2",
   "Tøjet bliver skyllet i rent vand.": "4",
   "Lågen bliver låst.": "1",
   "Tromlen drejer og vasker.": "3",
   "Tromlen drejer hurtigt og presser vandet ud.": "5"
  },
  "letters|Sådan virker elevatoren. Skriv 1-5.": {
   "Elevatoren kører derhen.": "5",
   "Døren åbner, og du går ind.": "3",
   "Du trykker på knappen udenfor.": "1",
   "Du vælger en etage.": "4",
   "Elevatoren kommer til din etage.": "2"
  },
  "letters|Sådan klipper robotten græs. Skriv 1-5.": {
   "Den kører ud fra ladestationen.": "2",
   "Klokken bliver ni, og robotten starter.": "1",
   "Batteriet er næsten fladt.": "4",
   "Den klipper græsset i haven.": "3",
   "Den kører tilbage og lader op.": "5"
  },
  "letters|Sådan virker fodgængerfeltet med knap. Skriv 1-5.": {
   "Du ser dig for og går over.": "5",
   "Bilerne får rødt lys og standser.": "3",
   "Bilerne får gult lys.": "2",
   "Den grønne mand lyser.": "4",
   "Du trykker på knappen.": "1"
  },
  "letters|Sådan virker flaskeautomaten. Skriv 1-5.": {
   "Flasken kører ind bag væggen.": "3",
   "Automaten skriver en bon.": "5",
   "Du trykker på knappen for bon.": "4",
   "Automaten læser mærket.": "2",
   "Du lægger flasken i hullet.": "1"
  }
 },
 "G3-421": {
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Papir, der er rullet, er svagere end fladt papir.": "forkert",
   "Rør er både stærke og lette.": "rigtigt",
   "Bølgepap har folder indeni.": "rigtigt",
   "Jo længere broen er, jo mere kan den bære.": "forkert",
   "Foldet papir er stivere end fladt papir.": "rigtigt",
   "Det er nok at prøve én af formerne.": "forkert",
   "I et retfærdigt forsøg er papiret ens hver gang.": "rigtigt",
   "Papir bliver tungere, når man folder det.": "forkert",
   "Fladt papir kan bære mest.": "forkert",
   "Det samme papir kan blive stærkere med en ny form.": "rigtigt",
   "Afstanden mellem bøgerne skal være den samme hver gang.": "rigtigt",
   "Farve på papiret gør det stærkere.": "forkert"
  },
  "cell|Læs tabellen, og regn.": {
   "Hvilken form bar mindst? – svar": "fladt papir",
   "Hvor mange flere mønter bar røret end det foldede papir? – svar": "13",
   "Hvilken form bar mest? – svar": "rullet til et rør",
   "Hvor mange flere mønter bar det foldede papir end det flade? – svar": "28",
   "Hvilken form bar mere end 20, men mindre end 30 mønter? – svar": "foldet som en harmonika",
   "Hvor mange flere mønter bar røret end det flade papir? – svar": "36",
   "Hvilken form blev nummer to? – svar": "foldet som en harmonika",
   "Hvor mange mønter bar de tre broer tilsammen? – svar": "62",
   "Hvilken form bar næsten ingenting? – svar": "fladt papir",
   "Hvor mange mønter bar røret og det foldede papir tilsammen? – svar": "81"
  },
  "sort|Bliver tingen stiv af folder eller rør? Sæt ring om svaret.": {
   "et flagrør af metal": "ja",
   "benene på et teltstativ": "ja",
   "stellet på en cykel": "ja",
   "et stykke silkepapir": "nej",
   "et lommetørklæde": "nej",
   "et tag af bølgeblik": "ja",
   "en side i en avis": "nej",
   "bølgepap": "ja",
   "en dug på et bord": "nej",
   "en pose af tynd plast": "nej"
  },
  "ask|Tænk dig godt om. Sæt kryds.": {
   "Du folder flere og smallere folder. Hvad gør du bagefter?": "prøver igen og sammenligner~gætter på et højt tal/skriver det samme tal som før",
   "Hvorfor er cykelstellet lavet af rør?": "Rør er både stærke og lette.~Rør er billigere at male./Rør er tungere end stænger.",
   "Hvad skal være ens i alle forsøg med broen?": "papiret og afstanden~den, der tæller mønterne/farven på mønterne",
   "Broen falder, når alle mønter ligger i midten. Hvad prøver du?": "fordeler mønterne på hele broen~bruger kun våde mønter/flytter bøgerne længere fra hinanden",
   "Hvor finder du folder, der gør noget stærkt?": "inde i en papkasse~i en mursten/i en rude"
  }
 },
 "G3-027": {
  "sort|Tåler materialet regn? Sæt ring om svaret.": {
   "dåse af metal": "ja",
   "tynd papirspose": "nej",
   "køkkenrulle": "nej",
   "mælkekarton": "ja",
   "plastflaske": "ja",
   "bøtte af plast": "ja",
   "æske af silkepapir": "nej",
   "avis": "nej"
  },
  "ask|Hvorfor bygger klassen af brugte ting?": {
   "": "Så bliver der mindre affald.~Så bliver fuglene mere mætte./Så skal man ikke planlægge."
  },
  "ask|Hvad gør man efter afprøvningen?": {
   "": "forbedrer det, der ikke virkede~skriver kravene for første gang/smider foderhuset ud"
  },
  "ask|Hvor skal foderhuset hænge?": {
   "": "hvor katten ikke kan nå det~inde i kælderen/lavt nede ved jorden, hvor alle ser det"
  },
  "ask|Frøene er blevet våde. Hvad laver du om?": {
   "": "laver et større tag~hælder flere frø i end før/laver en længere pind"
  },
  "ask|Foderhuset gynger, så frøene falder ud. Hvad gør du?": {
   "": "hænger det i to snore~fylder det helt op/tager pinden væk"
  }
 },
 "G3-209": {
  "sort|Går det ind, bliver det behandlet, eller kommer det ud?": {
   "Automaten tæller flaskerne.": "behandling",
   "Du kommer brød i brødristeren.": "ind",
   "Du lægger tøj i vaskemaskinen.": "ind",
   "Knivene hakker frugten.": "behandling",
   "Du får en bon.": "ud",
   "Det ristede brød springer op.": "ud",
   "Du kommer frugt i blenderen.": "ind",
   "Det rene tøj er færdigt.": "ud",
   "Varmen rister brødet.": "behandling",
   "Du hælder vand i kaffemaskinen.": "ind",
   "Tøjet bliver vasket.": "behandling",
   "Du hælder smoothie i et glas.": "ud",
   "Du lægger en flaske i hullet.": "ind",
   "Der løber kaffe i kanden.": "ud",
   "Automaten læser stregkoden.": "behandling"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "En dåse af aluminium giver pant.": "rigtigt",
   "Flasken skal være klemt flad, før du afleverer den.": "forkert",
   "Gamle flasker kan blive til nye flasker.": "rigtigt",
   "Mærket med A, B eller C viser panten.": "rigtigt",
   "Automaten kender flasken på farven.": "forkert",
   "Store og små flasker giver altid det samme i pant.": "forkert",
   "Man skal betale for at aflevere en flaske.": "forkert",
   "På bonen står der, hvor meget du får.": "rigtigt",
   "Stregkoden viser, hvilken slags flaske det er.": "rigtigt",
   "Bonen kan byttes til penge.": "rigtigt",
   "Automaten vælger selv, hvor meget du får.": "forkert",
   "Et syltetøjsglas giver pant i automaten.": "forkert"
  },
  "cell|Tænk på brødristeren. Hvad hører til hvor? Vælg mellem: ristet brød · varme gør det sprødt · en skive brød.": {
   "ind – skriv": "en skive brød",
   "behandling – skriv": "varme gør det sprødt",
   "ud – skriv": "ristet brød"
  },
  "letters|Følg flasken. Skriv 1-5.": {
   "Automaten læser stregkoden.": "2",
   "Automaten skriver bonen ud.": "5",
   "Du trykker på knappen for bon.": "4",
   "Du lægger flasken i hullet.": "1",
   "Flasken bliver sorteret og klemt flad.": "3"
  },
  "cell|Tænk på vaskemaskinen. Hvad hører til hvor? Vælg mellem: snavset tøj · rent tøj · vand og sæbe løser snavs.": {
   "ind – skriv": "snavset tøj",
   "behandling – skriv": "vand og sæbe løser snavs",
   "ud – skriv": "rent tøj"
  },
  "letters|Følg flasken videre. Skriv 1-5.": {
   "Der kommer nye flasker ud af det.": "5",
   "En lastbil henter sækken med flasker.": "2",
   "Plasten bliver smeltet.": "4",
   "Du afleverer flasken i butikken.": "1",
   "På fabrikken bliver flaskerne sorteret.": "3"
  },
  "cell|Tænk på saftpresseren. Hvad hører til hvor? Vælg mellem: saft · appelsiner · maskinen presser frugten.": {
   "ind – skriv": "appelsiner",
   "behandling – skriv": "maskinen presser frugten",
   "ud – skriv": "saft"
  },
  "letters|Følg kaffen. Skriv 1-5.": {
   "Du trykker på knappen.": "2",
   "Det varme vand løber gennem kaffen.": "4",
   "Du hælder vand og kaffe i maskinen.": "1",
   "Maskinen varmer vandet op.": "3",
   "Kaffen drypper ned i kanden.": "5"
  },
  "cell|Tænk på kopimaskinen. Hvad hører til hvor? Vælg mellem: maskinen tager et billede · to ens sider · et stykke papir med tekst.": {
   "ind – skriv": "et stykke papir med tekst",
   "behandling – skriv": "maskinen tager et billede",
   "ud – skriv": "to ens sider"
  },
  "letters|Følg dåsen videre. Skriv 1-5.": {
   "Metallet bliver smeltet.": "3",
   "Pladerne bliver til nye dåser.": "5",
   "Du lægger dåsen i automaten.": "1",
   "Dåserne bliver kørt til en fabrik.": "2",
   "Metallet bliver valset til tynde plader.": "4"
  },
  "cell|Tænk på popcornmaskinen. Hvad hører til hvor? Vælg mellem: varm luft får dem til at springe · majskerner · popcorn.": {
   "ind – skriv": "majskerner",
   "behandling – skriv": "varm luft får dem til at springe",
   "ud – skriv": "popcorn"
  },
  "letters|Følg bonen. Skriv 1-5.": {
   "Automaten regner beløbet ud.": "2",
   "Du får pengene.": "5",
   "Du lægger den sidste flaske i hullet.": "1",
   "Du giver bonen til kassen.": "4",
   "Du trykker på knappen og får en bon.": "3"
  },
  "cell|Regn panten ud.": {
   "4 dåser med pant A – ud på bonen": "4 kr.",
   "2 små plastflasker med pant B – ud på bonen": "3 kr.",
   "3 store flasker med pant C – ud på bonen": "9 kr.",
   "det hele tilsammen – ud på bonen": "16 kr.|18 kr.|20 kr.|27 kr.|22 kr.",
   "6 dåser med pant A – ud på bonen": "6 kr.",
   "4 små plastflasker med pant B – ud på bonen": "6 kr.",
   "2 store flasker med pant C – ud på bonen": "6 kr.",
   "5 dåser med pant A – ud på bonen": "5 kr.",
   "4 store flasker med pant C – ud på bonen": "12 kr.",
   "3 dåser med pant A – ud på bonen": "3 kr.",
   "6 små plastflasker med pant B – ud på bonen": "9 kr.",
   "5 store flasker med pant C – ud på bonen": "15 kr.",
   "7 dåser med pant A – ud på bonen": "7 kr."
  },
  "ask|Sæt kryds.": {
   "Automaten vil ikke tage flasken. Hvad er en almindelig grund?": "Stregkoden kan ikke læses.~Flasken er af plast./Flasken er tom.",
   "Hvad sker der med plasten fra flaskerne?": "Den bliver smeltet og brugt igen.~Den bliver gemt i et hus./Den bliver gravet ned i en stor bunke.",
   "Hvad er behandlingen i en lommeregner?": "Den regner tallene ud.~Man taster tallene./Svaret står på skærmen.",
   "Hvorfor får man penge for tomme flasker?": "Så afleverer flere dem.~Butikken mangler flasker./Tomme flasker er dyrere end fulde."
  }
 },
 "G3-202": {
  "letters|Fra plante til trøje. Skriv 1-6.": {
   "Tråden bliver til stof.": "3",
   "En maskine spinder tråd af den.": "2",
   "Et skib sejler trøjen til Europa.": "6",
   "En syerske syr stoffet sammen.": "5",
   "Landmanden plukker bomulden.": "1",
   "Stoffet får farve.": "4",
   "De hvide totter bliver plukket.": "2",
   "Bomulden bliver spundet til tråd.": "4",
   "Stoffet bliver klippet og syet.": "6",
   "Bomuldsplanten vokser på marken.": "1",
   "Tråden bliver strikket til stof.": "5",
   "Frøene bliver taget ud af bomulden.": "3",
   "Garnet bliver til stof.": "5",
   "Bomulden bliver plukket.": "3",
   "En maskine laver den til garn.": "4",
   "Planten blomstrer og får hvide totter.": "2",
   "Landmanden sår bomuldsfrø.": "1",
   "Stoffet bliver til en T-shirt.": "6",
   "Trøjen bliver syet.": "5",
   "Garnet bliver strikket til stof.": "3",
   "Bomulden bliver høstet.": "1",
   "Butikken hænger trøjen på en bøjle.": "6",
   "Den bliver spundet til garn.": "2",
   "Stoffet bliver farvet blåt.": "4",
   "Ærmer og krop bliver syet sammen.": "5",
   "Stoffet bliver strikket.": "4",
   "Bomulden bliver moden.": "2",
   "En mark får vand og sol.": "1",
   "Trøjen rejser med skib og lastbil.": "6",
   "Garnet bliver spundet.": "3"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Bomuld vokser på marker i Danmark.": "forkert",
   "En ny trøje koster ikke jorden noget.": "forkert",
   "Slidt tøj skal i papirbeholderen.": "forkert",
   "Der bliver brugt vand til at lave tøj.": "rigtigt",
   "Alt tøj skal vaskes, hver gang man har haft det på.": "forkert",
   "Bomuld vokser på en plante.": "rigtigt",
   "Alt tøj i butikken er syet i Danmark.": "forkert",
   "Flere kan bruge det samme tøj efter hinanden.": "rigtigt",
   "Uld kommer fra dyr, for eksempel får.": "rigtigt",
   "Et hul i bukserne kan repareres.": "rigtigt",
   "På mærket står der, hvad trøjen er lavet af.": "rigtigt",
   "Bomuld kommer fra får.": "forkert"
  },
  "cell|Læs tabellen, og svar.": {
   "Hvor er trøjen i mange uger? – svar": "på havet",
   "Hvor bliver bomulden plukket? – svar": "Indien|USA|Pakistan|Tyrkiet",
   "Hvor bliver trøjen syet? – svar": "Kina|Bangladesh|Vietnam|Cambodja",
   "Hvor kommer containeren i land? – svar": "Aarhus"
  },
  "letters|Hvad kan der ske med en slidt T-shirt? Skriv 1-4.": {
   "Trådene bliver brugt til nyt stof.": "4",
   "Trøjen får et stort hul.": "1",
   "En maskine river stoffet i stykker.": "3",
   "Den bliver lagt i tekstilaffald.": "2"
  },
  "letters|Trøjen får et nyt liv. Skriv 1-4.": {
   "Den bliver vasket og lagt i en pose.": "2",
   "Et andet barn får trøjen på.": "4",
   "Trøjen er blevet for lille.": "1",
   "En genbrugsbutik får posen.": "3"
  },
  "letters|Trøjen bliver til en taske. Skriv 1-4.": {
   "Du syr den sammen forneden.": "3",
   "Du klipper ærmerne af.": "2",
   "Du bærer dine bøger i den.": "4",
   "Du finder en gammel trøje.": "1"
  },
  "letters|Du reparerer et hul. Skriv 1-4.": {
   "Du binder en knude og tager trøjen på.": "4",
   "Du syr kanterne sammen.": "3",
   "Du opdager et hul.": "1",
   "Du finder nål og tråd i samme farve.": "2"
  },
  "letters|Klassen holder byttemarked. Skriv 1-4.": {
   "Klassen lægger tøjet på borde.": "2",
   "Alle samler tøj, de ikke bruger.": "1",
   "Resten bliver givet til genbrug.": "4",
   "Man vælger noget, der passer.": "3"
  },
  "sort|Er det rimeligt i et arbejde? Sæt ring om svaret.": {
   "pause, når dagen er lang": "ja",
   "løn, som man kan leve af": "ja",
   "fri, når man er syg": "ja",
   "arbejde uden en eneste fridag": "nej",
   "handsker, når man farver stof": "ja",
   "støv i luften uden maske": "nej",
   "børn, der arbejder i stedet for at gå i skole": "nej",
   "et sikkert og lyst sted at arbejde": "ja",
   "låste døre, mens folk arbejder": "nej",
   "ingen løn for at arbejde om aftenen": "nej"
  },
  "ask|Hvad er bedst for jorden?": {
   "": "at bruge tøjet i lang tid~at købe nyt hver uge/at vaske tøj, der er rent"
  },
  "ask|En knap er faldet af skjorten. Hvad gør du?": {
   "": "syr en ny knap på~klipper de andre knapper af/køber en ny skjorte"
  },
  "ask|Bukserne er blevet for små, men er hele. Hvad er godt at gøre?": {
   "": "give dem videre til en anden~lade dem ligge under sengen/lægge dem i skraldespanden til restaffald"
  },
  "ask|Hvorfor kan en meget billig trøje være uretfærdig?": {
   "": "De, der lavede den, har måske fået for lidt i løn.~Den er altid for lille./Den er ikke lavet af bomuld."
  }
 },
 "G3-227": {
  "cell|Læs diagrammet.": {
   "Hvilken dag blev der smidt mest ud? – svar": "fredag|torsdag|onsdag|mandag",
   "Hvilken dag blev der smidt mindst ud? – svar": "torsdag|onsdag|fredag",
   "Hvor meget blev der smidt ud om tirsdagen? – svar": "300 gram",
   "Hvor meget blev der smidt ud om onsdagen? – svar": "100 gram",
   "Hvor meget blev der smidt ud om torsdagen? – svar": "600 gram",
   "Hvor meget blev der smidt ud om fredagen? – svar": "100 gram",
   "Hvor meget blev der smidt ud om mandagen? – svar": "600 gram"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Rester fra aftensmaden kan ligge i madpakken næste dag.": "rigtigt",
   "Der er brugt vand og jord på mad, der bliver smidt ud.": "rigtigt",
   "Æggeskaller er madspild.": "forkert",
   "Mad med »bedst før« i går skal smides ud.": "forkert",
   "En banan med brune pletter kan man ikke spise.": "forkert",
   "En vægt viser, hvor meget mad der bliver smidt ud.": "rigtigt",
   "Der bliver mindre madspild, når man tager store portioner.": "forkert",
   "Når man vejer hver dag, er dagene lette at sammenligne.": "rigtigt",
   "Madspild sker i butikker og ikke hjemme.": "forkert",
   "En bananskræl er ikke madspild.": "rigtigt",
   "Mad, der bliver smidt ud, har ikke kostet noget.": "forkert",
   "Mælk kan være god efter datoen »bedst før«.": "rigtigt"
  },
  "cell|Regn med diagrammerne.": {
   "Hvor meget blev der smidt ud i uge 1 i alt? – svar": "2000 gram|1900 gram|1800 gram|1600 gram|1700 gram",
   "Hvor meget mindre blev der smidt ud i uge 5 end i uge 1? – svar": "700 gram",
   "Hvor meget mindre blev der smidt ud om fredagen i uge 5 end om fredagen i uge 1? – svar": "300 gram",
   "Hvor meget blev der smidt ud mandag og tirsdag i uge 5 tilsammen? – svar": "300 gram",
   "Hvor meget blev der smidt ud torsdag og fredag i uge 1 tilsammen? – svar": "400 gram",
   "Hvor meget blev der smidt ud onsdag i uge 1 og onsdag i uge 5 tilsammen? – svar": "200 gram"
  },
  "cell|3.A har vejet maden to gange.": {
   "1800 gram – så meget mindre": "800 gram",
   "1600 gram – så meget mindre": "700 gram",
   "1700 gram – så meget mindre": "500 gram",
   "2000 gram – så meget mindre": "700 gram",
   "1900 gram – så meget mindre": "800 gram"
  },
  "ask|Yoghurten er »bedst før« i går. Hvad gør du?": {
   "": "ser, dufter og smager på den~gemmer den en måned mere/smider den ud uden at åbne den"
  },
  "ask|Der er brød fra i går. Hvad kan man gøre?": {
   "": "riste det eller lave croutoner~gemme det, til det bliver grønt/lægge det i solen"
  },
  "ask|Mange tager for meget mad på tallerkenen. Hvad hjælper?": {
   "": "at tage lidt først og mere bagefter~at bruge større tallerkener/at spise hurtigere"
  },
  "ask|Hvordan bliver vejningen fair?": {
   "": "Man vejer på samme måde hver dag.~Man gætter, når vægten er væk./Man vejer kun de dage, hvor der er lidt."
  },
  "ask|Klassen smed meget mad ud om fredagen. Hvad skal man finde ud af først?": {
   "": "hvad der blev smidt ud, og hvorfor~hvad skraldespanden koster/hvem der skal have skylden"
  }
 },
 "G3-213": {
  "match|Hvilken plante er det? Træk en streg.": {
   "#pflanze-spitzwegerich": "lancetvejbred: brun top og lange smalle blade",
   "#pflanze-hahnenfuss": "smørblomst: fem blanke gule kronblade på en tynd stængel",
   "#pflanze-rotklee": "rødkløver: rund rosa blomst og blade i tre dele",
   "#pflanze-weissklee": "hvidkløver: rund hvid blomst og blade i tre dele",
   "#pflanze-loewenzahn": "mælkebøtte: stor gul blomst og blade med takker",
   "#pflanze-gaensebluemchen": "bellis: lille blomst med hvide kronblade og gul midte"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Man skal se på både blomst og blade.": "rigtigt",
   "Man begynder med det første spørgsmål i nøglen.": "rigtigt",
   "Alle gule blomster er mælkebøtter.": "forkert",
   "Man begynder med det sidste spørgsmål i nøglen.": "forkert",
   "Nøglen viser, hvor gammel planten er.": "forkert",
   "En lup er god til små dele.": "rigtigt",
   "Man skal rive planten op for at finde navnet.": "forkert",
   "To planter kan have den samme farve.": "rigtigt",
   "Det er lettest at bestemme planter, når de er visne.": "forkert",
   "Man ser efter det, der er forskelligt.": "rigtigt",
   "Hvidkløver og rødkløver er den samme plante.": "forkert",
   "Bladenes form kan hjælpe med at finde navnet.": "rigtigt"
  },
  "cell|Følg nøglen. Skriv plantens navn.": {
   "Blomsten er rund og hvid. Bladet er delt i tre. – navn": "hvidkløver",
   "Blomsten er rosa. Hvert blad har tre dele. – navn": "rødkløver",
   "Blomsten er gul og har rigtig mange smalle kronblade. – navn": "mælkebøtte",
   "Den er lille og hvid med noget gult i midten. – navn": "bellis",
   "Blomsten er gul og blank og har fem kronblade. – navn": "smørblomst",
   "Toppen er brun, og bladene er lange og smalle. – navn": "lancetvejbred",
   "De fem kronblade er så blanke, at solen spejler sig i dem. – navn": "smørblomst",
   "Den har ingen flotte kronblade, og bladene ligner et spyd. – navn": "lancetvejbred",
   "Kronbladene er hvide og nogle gange lidt røde i spidsen. Midten er gul. – navn": "bellis",
   "Blomsten er en rosa kugle, som humlebierne kan lide. – navn": "rødkløver",
   "Om nogle dage bliver den gule blomst til en kugle af fnug. – navn": "mælkebøtte",
   "Den hvide kugle vokser lavt i græsset. Ingen del af den er gul. – navn": "hvidkløver"
  }
 },
 "G3-127": {
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Bladene har brug for lys.": "rigtigt",
   "Frøet spirer bedst, når det er tørt.": "forkert",
   "Man kan nøjes med at gætte højden.": "forkert",
   "Planten vokser præcis lige meget hver uge.": "forkert",
   "Roden vokser op mod lyset.": "forkert",
   "Bladene kommer, før frøet får en rod.": "forkert",
   "Bønnen vokser hurtigst i frost.": "forkert",
   "Frøet skal have vand for at spire.": "rigtigt",
   "Roden suger vand op til planten.": "rigtigt",
   "Bønnen er et frø.": "rigtigt",
   "Man måler planten fra det samme sted hver gang.": "rigtigt",
   "Roden vokser før stænglen.": "rigtigt"
  },
  "cell|Regn med tabellen.": {
   "Hvor meget voksede bønnen fra uge 1 til uge 5? – svar": "20 cm|18 cm|22 cm",
   "Hvor meget voksede bønnen fra uge 2 til uge 3? – svar": "4 cm|6 cm",
   "I hvilken uge var planten vokset mest siden ugen før? – svar": "uge 3|uge 4|uge 5"
  },
  "cell|Regn med diagrammet.": {
   "Hvor stor er forskellen på de to højder? – svar": "7 cm|13 cm|9 cm|8 cm"
  },
  "ask|Hvordan laver man et godt forsøg? Sæt kryds.": {
   "Tallet i uge 3 er mindre end i uge 2. Hvad er der nok sket?": "Nogen har målt forkert.~Linealen er blevet varm./Planten er blevet kortere om natten.",
   "Hvorfor sår klassen flere bønner og ikke kun én?": "Et frø spirer måske ikke.~Mange bønner vokser hurtigere sammen./Én bønne får for meget lys.",
   "Hvorfra måler man bønnen?": "fra jorden til toppen~fra bunden af potten til et blad/fra et nyt sted hver gang",
   "Planten bøjer sig mod vinduet. Hvad gør du, hvis den skal stå lige?": "drejer potten en gang imellem~klipper rødderne af/vander kun toppen",
   "Klassen vil vide, om lys betyder noget. Hvad ændrer den?": "kun hvor meget lys planten får~alt andet end lyset/både lyset og vandet"
  }
 },
 "G3-869": {
  "match|Hvad hører sammen? Træk en streg.": {
   "knoldene": "dem spiser vi",
   "læggekartoflen": "kommer i jorden om foråret og bliver til en ny plante",
   "spiren": "vokser ud af kartoflens øje",
   "bladene": "fanger lyset fra solen",
   "de grønne bær": "kommer efter blomsterne og er giftige",
   "rødderne": "suger vand op fra jorden",
   "blomsterne": "er hvide eller lilla og sidder øverst"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Alle kartofler er hvide indeni.": "forkert",
   "Kartoflen er en frugt.": "forkert",
   "Kartoflerne vokser på plantens grene.": "forkert",
   "Chips er lavet af kartofler.": "rigtigt",
   "Kartofler kan ikke gemmes til vinteren.": "forkert",
   "Man skal vaske kartofler, før man koger dem.": "rigtigt",
   "Der findes mange slags kartofler.": "rigtigt",
   "Kartoffelplanten bliver højere end et hus.": "forkert",
   "En grøn kartoffel må man ikke spise.": "rigtigt",
   "Kartofler vokser bedst om vinteren.": "forkert",
   "Én læggekartoffel kan give mange nye kartofler.": "rigtigt",
   "Kartoflen kom til Europa fra Sydamerika.": "rigtigt"
  },
  "letters|Hvad sker der først? Skriv 1-5.": {
   "Der vokser nye knolde under jorden.": "4",
   "Planten får blade og blomster.": "3",
   "Landmanden lægger kartoflen i jorden om foråret.": "1",
   "Kartoflerne bliver taget op.": "5",
   "Spirerne kommer op af jorden.": "2",
   "Du sætter den i en spand med jord.": "2",
   "Du ser de første grønne blade.": "3",
   "Du tømmer spanden og tæller kartoflerne.": "5",
   "Du lægger en kartoffel i vinduet, til den spirer.": "1",
   "Du fylder mere jord på.": "4",
   "Læggekartoflerne bliver lagt på række.": "2",
   "Kartoflerne bliver lagt i kælderen.": "5",
   "Jorden bliver gravet løs.": "1",
   "Toppene visner.": "4",
   "De grønne toppe kommer frem.": "3",
   "Planten blomstrer.": "3",
   "De bliver kogt til aftensmad.": "5",
   "Den bliver lagt i jorden.": "2",
   "Kartoflen får spirer.": "1",
   "Kartoflerne bliver gravet op.": "4",
   "Knoldene er blevet store.": "4",
   "Du køber læggekartofler.": "1",
   "Bladene fanger lys hele sommeren.": "3",
   "Du vasker de nye kartofler.": "5",
   "Du graver en rende i haven.": "2"
  },
  "ask|Hvad ved du om kartofler? Sæt kryds.": {
   "Hvorfor lægger landmanden mere jord op om planten?": "Lys gør kartoflerne grønne.~Bladene skal have skygge./Kartoflerne bliver søde af vægten.",
   "Hvad gør du med en kartoffel, der er blevet grøn?": "spiser den ikke~koger den lidt kortere/spiser den rå",
   "Hvor skal kartofler ligge om vinteren?": "mørkt og køligt~i vinduet/ved radiatoren",
   "Hvad kan man lave af kartofler?": "mos og chips~saft og marmelade/smør og ost"
  },
  "ask|Læs teksten. Sæt kryds.": {
   "Hvorfor hed efterårsferien kartoffelferie?": "Børn hjalp med at tage kartofler op.~Kartofler blev plantet i oktober./Skolen serverede kun kartofler.",
   "Hvornår begyndte man at dyrke kartofler i Danmark?": "i 1700-tallet~i stenalderen/i vikingetiden",
   "Hvor kom kartoffelplanten fra til at begynde med?": "Sydamerika~Kina/Sverige",
   "Hvornår blev kartoflerne taget op i teksten?": "om efteråret~i påsken/ved juletid",
   "Hvorfor var kartoflen god for familier med lidt jord?": "Den gav meget mad på lidt plads.~Den kostede ingenting i butikken./Den voksede uden vand."
  },
  "cell|Regn med læggekartofler (et eksempel).": {
   "Hver plante giver 9 kartofler. Hvor mange giver 5 planter? – svar": "45",
   "Hver plante giver 8 kartofler. Hvor mange giver 6 planter? – svar": "48",
   "Hver plante giver 10 kartofler. Hvor mange giver 4 planter? – svar": "40",
   "Hver plante giver 9 kartofler. Hvor mange giver 7 planter? – svar": "63",
   "Hver plante giver 7 kartofler. Hvor mange giver 8 planter? – svar": "56"
  }
 },
 "G3-716": {
  "letters|Hvordan bliver korn til brød? Skriv 1-4.": {
   "brødet bliver bagt i ovnen #da3nx-nbrood5": "4",
   "maskinen ælter dejen #da3nx-nbrood4": "3|4",
   "mejetærskeren høster #da3nx-nbrood2": "1|2",
   "kernerne bliver til mel #da3nx-nbrood3": "2|3",
   "kornet vokser #da3nx-nbrood1": "1"
  },
  "sort|Hvem gør det? Sæt kryds.": {
   "kører mejetærskeren": "landmanden",
   "sætter brødet i ovnen": "bageren",
   "ser efter, om kornet er modent": "landmanden",
   "skærer brødet i skiver": "bageren",
   "sår rugen": "landmanden",
   "pløjer marken": "landmanden",
   "lader dejen hæve": "bageren",
   "ælter dejen": "bageren",
   "passer surdejen": "bageren",
   "kører kornet væk fra marken": "landmanden"
  },
  "letters|Fra kerne til brød. Skriv 1-6.": {
   "Bageren blander mel, vand, salt og surdej.": "4",
   "Brødet kommer i ovnen.": "6",
   "Landmanden sår rug om efteråret.": "1",
   "Møllen maler kernerne til mel.": "3",
   "Dejen hæver i en form.": "5",
   "Mejetærskeren høster det modne korn.": "2",
   "Rugen bliver gul og moden.": "2",
   "Melet kommer i sække til bageren.": "4",
   "Rugen er grøn og lav i marken.": "1",
   "Bageren ælter en dej.": "5",
   "Kernerne bliver tørret og kørt til møllen.": "3",
   "Du køber et rugbrød.": "6",
   "Brødet bliver bagt.": "5",
   "Du smører din madpakke.": "6",
   "Der vokser et langt strå op.": "2",
   "Kornet bliver høstet.": "3",
   "En lille rugkerne ligger i jorden.": "1",
   "Kornet bliver malet.": "4",
   "Brødet bliver bagt i over en time.": "5",
   "Dejen bliver hældt i en form.": "3",
   "Bageren kommer mel, vand og salt i.": "2",
   "Dejen hæver, til formen er fuld.": "4",
   "Brødet køler af og bliver skåret i skiver.": "6",
   "Surdejen står på bordet og bobler.": "1",
   "Marken bliver pløjet.": "1",
   "Kernerne bliver til mel.": "5",
   "Melet bliver til brød.": "6",
   "Rugen står høj og gul.": "3",
   "Rugen bliver sået.": "2",
   "Mejetærskeren kører over marken.": "4"
  },
  "ask|Hvad betyder fuldkorn?": {
   "": "Hele kernen er med.~Brødet er helt fuldt af luft./Posen er fyldt til kanten."
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Man kan bage et rugbrød af én rugkerne.": "forkert",
   "Surdej laver bobler i dejen.": "rigtigt",
   "Rug vokser på et træ.": "forkert",
   "Mel er kerner, der er blevet kogt.": "forkert",
   "Fuldkorn betyder, at hele kernen er med.": "rigtigt",
   "Surdej er en slags salt.": "forkert",
   "Rugbrød kan være mørkt og have hele kerner i.": "rigtigt",
   "I mange lande spiser folk fladt brød.": "rigtigt",
   "Dej hæver bedst i fryseren.": "forkert",
   "Mel bliver lavet af korn.": "rigtigt",
   "Alt brød i verden er lavet af rug.": "forkert",
   "Brød bliver bagt af både rug og hvede.": "rigtigt",
   "Dejen bliver tungere, når den hæver.": "forkert",
   "Boblerne i dejen er vand, der koger.": "forkert",
   "Der lever bittesmå levende væsener i surdej.": "rigtigt",
   "Uden surdej eller gær bliver brødet fladt.": "rigtigt",
   "Surdej holder sig i live, når den får mel og vand.": "rigtigt",
   "Brødet får huller, fordi bageren stikker i det.": "forkert",
   "Gæren laver sten i dejen.": "forkert",
   "Dejen hæver langsommere, når den står koldt.": "rigtigt",
   "Hullerne i brødet kommer af gasbobler.": "rigtigt",
   "Dejen hæver, fordi saltet smelter.": "forkert"
  },
  "ask|Hvad giver rugbrødet den sure smag?": {
   "": "surdejen~ovnen/saltet"
  },
  "ask|Hvem har ikke været med til at lave dit rugbrød?": {
   "": "biavleren~landmanden/mølleren"
  },
  "ask|Hvorfor skal dejen stå i flere timer?": {
   "": "Så kan den hæve.~Så kan den blive kold./Så kan den tørre ud."
  }
 },
 "G3-066": {
  "sort|Er det lavvande eller højvande? Sæt kryds.": {
   "Fuglene venter inde på land, til vandet falder.": "højvande",
   "Muslingebankerne ligger tørre.": "lavvande",
   "En gruppe går med en guide på vaden.": "lavvande",
   "Man ser render og riller i sandet.": "lavvande",
   "Man kan se små bunker af sand på bunden.": "lavvande",
   "Fuglene leder efter orme i den våde bund.": "lavvande",
   "En krabbe gemmer sig i en lille vandpyt.": "lavvande",
   "Fisk svømmer ind over vaden efter mad.": "højvande",
   "Bølgerne når helt op til diget.": "højvande",
   "Båden sejler, hvor man kunne gå i morges.": "højvande",
   "Vandet dækker sporene efter gruppen.": "højvande",
   "Sandbankerne er under vand.": "højvande"
  },
  "match|Hvilket dyr er det? Træk en streg.": {
   "#wadpier": "graver en gang i sandet og laver små bunker",
   "#blamussla": "sidder fast og siver mad ud af vandet",
   "#spaettet-sael": "hviler på en sandbanke",
   "#strandkrabba": "går sidelæns hen over bunden",
   "#da3nx-ikampela": "er flad og ligner sandet på bunden"
  },
  "ask|Læs teksten og tabellen. Sæt kryds.": {
   "Hvornår er det lavvande?": "kl. 12.25|kl. 13.00|kl. 10.50~kl. 17.05/kl. 18.40/kl. 19.15/kl. 4.40/kl. 6.15/kl. 6.50",
   "Hvor lang tid går der omtrent fra højvande til lavvande?": "seks timer~en time/tolv timer",
   "Hvad gør vandet mellem det første højvande og lavvandet?": "Det løber ud mod havet.~Det løber ind mod land./Det står stille.",
   "Hvad skyldes ebbe og flod mest?": "Månen~floderne/vinden",
   "Hvornår er sandbankerne tørre?": "når vandet er faldet~kun om vinteren/når vandet er steget"
  },
  "cell|En guide vil starte halvanden time før lavvande.": {
   "Hvornår starter turen? – svar": "kl. 10.55|kl. 9.50|kl. 11.45|kl. 9.20|kl. 11.30",
   "Turen varer to timer. Hvornår er gruppen tilbage? – svar": "kl. 12.55|kl. 11.50|kl. 13.45|kl. 11.20|kl. 13.30",
   "I morgen er det lavvande 50 minutter senere. Hvornår er det? – svar": "kl. 13.15|kl. 12.10|kl. 14.05|kl. 11.40|kl. 13.50"
  }
 },
 "G3-225": {
  "match|Hvordan lever det? Træk en streg.": {
   "søstjerne #sjostjarna": "har fem arme og spiser muslinger",
   "strandkrabbe #strandkrabba": "har otte ben til at gå på og to klosakse",
   "blåmusling #blamussla": "sidder fast med tråde og siver mad ud af vandet",
   "blæretang #blastang": "er brun og flyder op mod lyset, fordi den har luft i sig",
   "rødspætte #da3nx-ikampela": "ligger fladt på bunden og er svær at se",
   "spættet sæl #spaettet-sael": "dykker efter fisk, men skal op efter luft",
   "torsk #torsk": "har én skægtråd under munden og spiser sild og krabber"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Krabben skifter skjold, når den vokser.": "rigtigt",
   "Tang er et dyr, der sidder fast.": "forkert",
   "Blåmuslingen svømmer med halen.": "forkert",
   "Søstjernen ånder med lunger.": "forkert",
   "Alt havvand er salt.": "rigtigt",
   "Marsvinet er en lille hval.": "rigtigt",
   "Østersøen er mindre salt end Vesterhavet.": "rigtigt",
   "Mange små fisk gemmer sig i ålegræsset.": "rigtigt",
   "Sælen kan blive under vandet hele dagen uden at ånde.": "forkert",
   "Marsvinet i havet er en fisk.": "forkert",
   "Hornfisken har grønne knogler.": "rigtigt",
   "Alt, der lever i havet, er fisk.": "forkert"
  },
  "sort|Hvor lever det mest? Sæt kryds.": {
   "blæretang": "ved kysten",
   "rur på stenene": "ved kysten",
   "sild i stime": "langt ude",
   "krabbe i en vandpyt": "ved kysten",
   "makrel i stime": "langt ude",
   "snegl på en våd sten": "ved kysten",
   "stor torsk": "langt ude",
   "kaskelot, en stor hval": "langt ude"
  },
  "ask|Hvorfor er det sådan? Sæt kryds.": {
   "Hvem har glæde af de små alger i havet?": "små dyr, der spiser dem~ingen, for de er affald/måger, der bygger rede",
   "Hvorfor har rødspætten samme farve som bunden?": "Den er svær at få øje på.~Den bliver varmere af sandet./Den kan svømme hurtigere.",
   "Hvorfor skal marsvinet op til overfladen?": "Det skal ånde.~Det skal have ferskvand./Det skal sove i solen.",
   "Hvorfor sidder ruren fast på stenen?": "Så tager bølgerne den ikke med.~Så bliver den varm af stenen./Så finder krabben den lettere."
  },
  "cell|Læs fødekæden. Pilen peger mod den, der spiser.": {
   "Hvem spiser silden? – svar": "torsk",
   "Hvad lever silden af? – svar": "vandlopper",
   "Hvad står først i kæden? – svar": "alger",
   "Hvem spiser vandlopperne? – svar": "sild",
   "Hvad lever vandlopperne af? – svar": "alger",
   "Hvem spiser makrellen? – svar": "sæl",
   "Hvad lever makrellen af? – svar": "vandlopper",
   "Hvem spiser krabben? – svar": "torsk",
   "Hvad lever krabben af? – svar": "strandsnegl",
   "Hvem spiser blåmuslingen? – svar": "søstjerne",
   "Hvad lever blåmuslingen af? – svar": "alger"
  },
  "ask|Hvordan får torsken ilt under vandet?": {
   "": "med gællerne~med halen/med lungerne"
  },
  "ask|Et skib taber olie. Hvem går det ud over?": {
   "": "både fugle, fisk og tang~ingen, for olien forsvinder/kun dem, der arbejder på skibet"
  },
  "ask|Hvad sker der med en vandmand på stranden i solen?": {
   "": "Den tørrer ud.~Den bliver til tang./Den vokser hurtigt."
  },
  "ask|Hvorfor vokser der få planter dybt nede i havet?": {
   "": "Der er for mørkt.~Der er for mange skibe./Der er for salt."
  },
  "ask|Hvorfor har strandsneglen et hårdt hus?": {
   "": "Det beskytter mod tørke og fugle.~Så finder den lettere mad om natten./Så synker den hurtigere til bunds."
  }
 },
 "G3-600": {
  "match|Hvad er det? Træk en streg.": {
   "#da3n-oy4-poissonfossile": "ben og finner trykt ned i sten",
   "#da3nx-gsoepindsvin": "rund og bulet med prikker i fem rækker",
   "#da3nx-xvaettelys": "lang og spids som en blyant af sten",
   "#da3n-oy4-fougere": "aftryk af et blad med mange små dele",
   "#da3n-on2-haaientanden": "små, spidse og skarpe",
   "#da3n-oy4-ammonite": "rullet skal fra et dyr med fangarme"
  },
  "letters|Hvordan bliver en forstening til? Skriv 1-4.": {
   "Bølgerne vasker forsteningen fri.": "4",
   "Der lægger sig et lag slam oven på det.": "2",
   "Et dyr dør og synker til bunds.": "1",
   "De hårde dele bliver langsomt til sten.": "3",
   "Slammet bliver til kridt.": "3",
   "Et søpindsvin dør på havbunden.": "1",
   "Havet skyller det frem fra klinten.": "4",
   "Det bliver dækket af hvidt slam.": "2",
   "En forsker banker stenen op.": "4",
   "Kødet forsvinder, og benene bliver til sten.": "3",
   "En fisk svømmer i havet.": "1",
   "Den dør og bliver dækket af slam.": "2",
   "Et blad falder ned i mudder.": "1",
   "Stenen revner, og man ser bladet.": "4",
   "Mudderet dækker bladet.": "2",
   "Mudderet bliver til sten med et aftryk.": "3",
   "Skallen bliver fyldt med slam.": "2",
   "En musling dør.": "1",
   "Et barn finder stenen på stranden.": "4",
   "Slammet i skallen bliver til sten.": "3"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "En forstening bliver til på et par måneder.": "forkert",
   "En forstening er et spor af noget, der har levet.": "rigtigt",
   "Der har engang været hav, hvor Møns Klint ligger.": "rigtigt",
   "Man skal til et fjernt land for at finde forsteninger.": "forkert",
   "En forstening kan være et aftryk af et blad.": "rigtigt",
   "Tænder viser, hvad et dyr spiste.": "rigtigt",
   "De fleste dyr bliver til forsteninger, når de dør.": "forkert",
   "Mennesker levede på samme tid som dinosaurerne.": "forkert",
   "Alle sten er forsteninger.": "forkert",
   "Skaller og ben holder længere end hud.": "rigtigt",
   "Rav er gammel harpiks fra træer.": "rigtigt",
   "En forstening er lige så blød, som dyret var.": "forkert",
   "Dybe lag er som regel ældre end lag højt oppe.": "rigtigt",
   "Finder man en fisk i sten, har fisken levet i stenen.": "forkert",
   "Havdyr i kridt viser, at folk har spist dem der.": "forkert",
   "En forstening af et blad viser, at der voksede planter.": "rigtigt",
   "Ting i det samme lag er omtrent lige gamle.": "rigtigt",
   "Det øverste lag er som regel det ældste.": "forkert",
   "Et enkelt fund kan vise dyrets navn og alder i år.": "forkert",
   "Landskabet så ud som nu på dinosaurernes tid.": "forkert",
   "Et sted kan have set helt anderledes ud før.": "rigtigt",
   "Finder man havdyr i en bakke, har der været hav.": "rigtigt"
  },
  "ask|Sæt kryds.": {
   "Hvorfor ligger der nye forsteninger på stranden efter en storm?": "Bølgerne har vasket dem ud af klinten.~De er drevet i land sammen med tang og skaller./Stormen har lavet dem af sand.",
   "Der sidder et insekt inde i et stykke rav. Hvordan kom det derind?": "Det sad fast i klæbrig harpiks.~Det gravede sig ind i stenen./Nogen puttede det derind.",
   "Et dyr havde lange, spidse tænder. Hvad spiste det nok?": "kød eller fisk~bær og nødder/græs og urter",
   "Du finder noget helt særligt. Hvad gør du?": "viser det til et museum~banker det i små stykker/maler det i flotte farver",
   "Hvad kan man næsten aldrig se på en forstening?": "dyrets farve~dyrets størrelse/skallens form"
  },
  "cell|Hvordan så der ud?": {
   "Hvordan så der ud på stedet dengang? – svar": "et hav|en kold slette med græs|en fugtig skov|en sø eller en å|et varmt og tørt sted"
  }
 },
 "G3-022": {
  "ask|Læs teksten. Sæt kryds.": {
   "Hvordan kom bæveren tilbage?": "Mennesker satte den ud.~Den gik hertil over isen./Den havde gemt sig i Jylland.",
   "Hvornår blev bæveren sat ud?": "i 1999~i 1912/i stenalderen",
   "Hvordan er bæverens hale?": "flad~fuld af lange hår/tynd som en snor",
   "Hvor blev bæverne sat ud?": "ved en å~midt i en by/ude i havet",
   "Hvorfor jagede folk bæveren?": "for at få skindet~for at få fred for larm/for at redde fiskene",
   "Hvad har bæveren på bagfødderne?": "svømmehud~fjer/hove",
   "Hvad sker der, når bæveren bygger en dæmning?": "Der bliver en lille sø.~Der bliver bygget en vej./Åen tørrer helt ud overalt.",
   "Hvor meget vejer bæveren omtrent?": "som en mellemstor hund~som en hest/som en mus"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "For meget jagt får en art til at forsvinde.": "rigtigt",
   "Bæveren er forsvundet fra Danmark igen.": "forkert",
   "Bæveren er en fisk, fordi den svømmer.": "forkert",
   "Bæveren har levet i Danmark hele tiden siden stenalderen.": "forkert",
   "Bæveren lever ude i Vesterhavet.": "forkert",
   "Bæveren er god til at svømme.": "rigtigt",
   "Bæveren bor ved vand.": "rigtigt",
   "Bæveren kan fælde træer med tænderne.": "rigtigt",
   "Et dyr kan komme tilbage, når nogen hjælper det.": "rigtigt",
   "Bæveren er på størrelse med en kanin.": "forkert"
  },
  "sort|Truer det vilde dyr, eller hjælper det? Sæt kryds.": {
   "at folk tager æggene": "truer",
   "mindre plads at leve på": "truer",
   "at lade gamle træer stå": "hjælper",
   "at frede dem": "hjælper",
   "at holde afstand til reden": "hjælper",
   "at folk skyder dem": "truer",
   "rent vand i søer og åer": "hjælper",
   "at nogen forstyrrer dem ved reden": "truer",
   "at sætte dyr ud": "hjælper",
   "at tælle dem hvert år": "hjælper",
   "gift i naturen": "truer"
  },
  "sort|Hvem passer det til? Sæt kryds.": {
   "Den var helt væk fra Danmark.": "begge",
   "Den bygger dæmninger.": "bæveren",
   "Den får unger i Danmark nu.": "begge",
   "Den blev sat ud af mennesker.": "bæveren",
   "Den har fjer.": "havørnen",
   "Folk jagede den.": "begge",
   "Den forsvandt først.": "bæveren",
   "Den lever tit tæt ved vand.": "begge",
   "Den kom selv flyvende tilbage.": "havørnen",
   "Den gnaver i træer.": "bæveren",
   "Den fanger fisk med kløerne.": "havørnen",
   "Den bygger rede i et træ.": "havørnen"
  }
 },
 "G3-928": {
  "sort|Ulven, hunden eller begge? Sæt kryds.": {
   "holder sig som regel væk fra mennesker": "ulven",
   "kommer, når nogen kalder dens navn": "hunden",
   "skal jage for at få mad": "ulven",
   "har en rigtig god lugtesans": "begge",
   "får unger, der dier": "begge",
   "har pels": "begge",
   "får mad i en skål": "hunden",
   "hyler for at holde flokken samlet": "ulven",
   "lever vildt i naturen": "ulven",
   "har fire ben og skarpe tænder": "begge",
   "kan lære at give pote": "hunden",
   "går i snor på en tur": "hunden"
  },
  "ask|Hvad gør du ved en hund? Sæt kryds.": {
   "Hunden sover i sin kurv. Hvad gør du?": "lader den sove~lægger mig oven i kurven/vækker den med et kram",
   "Hunden spiser af sin skål. Hvad gør du?": "lader den være i fred~stryger den over ryggen/tager skålen lidt væk",
   "En løs hund kommer hen til dig. Hvad gør du?": "står stille med armene ned~løber hjem med det samme/vifter med armene og råber",
   "En hund, du ikke kender, knurrer. Hvad gør du?": "går roligt væk~løber, så hurtigt jeg kan/stirrer den ind i øjnene",
   "Du vil klappe naboens hund. Hvad gør du først?": "spørger naboen~giver den en kiks/klapper den på hovedet"
  },
  "ask|Læs teksten. Sæt kryds.": {
   "Hvilke store dyr jager ulven i teksten?": "hjorte~heste/sæler",
   "Hvorfor vil nogle landmænd ikke have ulve i nærheden?": "De kan tage får.~De skræmmer fuglene./De spiser græsset.",
   "Hvor længe har der igen levet ulve i Jylland?": "siden 2012~siden i går/siden stenalderen",
   "Hvad hedder ulvens familie?": "en flok~en stime/en sværm",
   "Hvordan finder ulven sit bytte?": "med næsen~med halen/ved at spørge flokken"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Der er ulve på de fleste danske øer.": "forkert",
   "En hund viser med kroppen, når den er bange.": "rigtigt",
   "Ulve kan hyle for at finde hinanden.": "rigtigt",
   "En ulv er et godt kæledyr.": "forkert",
   "Alle hunde er i familie med ulven.": "rigtigt",
   "En hund, der logrer, vil altid lege.": "forkert",
   "Ulve spiser mest græs.": "forkert",
   "Ulveunger får mælk af deres mor.": "rigtigt",
   "Ulve lever sammen med deres unger.": "rigtigt",
   "Ulven stammer fra hunden.": "forkert"
  },
  "sort|Er det fakta eller en mening? Sæt kryds.": {
   "Der lever ulve i Jylland.": "fakta",
   "Ulven spiser kød.": "fakta",
   "Alle hunde er i familie med ulven.": "fakta",
   "Der er alt for mange ulve.": "mening",
   "En ulv kan tage et får.": "fakta",
   "Ulve lever i flok.": "fakta",
   "Ulven er det flotteste dyr i naturen.": "mening",
   "Det er dejligt, at der er ulve.": "mening",
   "Hunde er meget sødere end ulve.": "mening",
   "Ulven hører ikke til her.": "mening"
  }
 },
 "G3-085": {
  "match|Hvem siger hvad? Træk en streg.": {
   "#farm animals/hen": "Jeg vil skrabe i jorden og sidde højt på en pind.",
   "#farm animals/pig": "Jeg vil rode i halm og jord med min tryne.",
   "#animals/dog": "Jeg vil være sammen med min familie og på tur hver dag.",
   "#farm animals/cow": "Jeg vil ud på marken og æde græs om sommeren.",
   "#animals/rabbit": "Jeg vil hoppe, grave og have en ven med lange ører.",
   "#animals/horse": "Jeg vil løbe på en stor fold sammen med min flok."
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Et hjerte på pakken betyder, at dyret var sødt.": "forkert",
   "Køer er flokdyr.": "rigtigt",
   "Et dyr har det godt, så længe det ser pænt ud.": "forkert",
   "Alle dyr kan lide at blive klappet.": "forkert",
   "En kanin har det bedst alene i et bur.": "forkert",
   "Dyr skal have vand hver dag.": "rigtigt",
   "Grise kan lide at rode i halm.": "rigtigt",
   "Man skal hjælpe et dyr, der er kommet til skade.": "rigtigt",
   "Dyr kan kede sig.": "rigtigt",
   "En hund kan have det skidt, når den er alene længe.": "rigtigt",
   "Dyr kan ikke blive bange.": "forkert",
   "En hund skal ikke på tur, når der er en have.": "forkert"
  },
  "sort|Har dyret det godt? Sæt ring om svaret.": {
   "Landmanden ser til dyrene morgen og aften.": "ja",
   "Grisen har kun et bart gulv og intet at rode i.": "nej",
   "Koen har ondt i foden, og ingen gør noget ved det.": "nej",
   "Hesten står alene i en mørk stald hele året.": "nej",
   "Koen går på græs med flokken i juni.": "ja",
   "Hunden er alene fra morgen til aften uden vand.": "nej",
   "Kaninen har en ven og plads til at hoppe.": "ja",
   "Hønsene står så tæt, at de ikke kan slå med vingerne.": "nej",
   "Grisene har masser af halm at rode i.": "ja",
   "Hunden kommer på tur flere gange hver dag.": "ja",
   "Kaninen sidder i et bur, hvor den ikke kan vende sig.": "nej",
   "Hønsene har en pind at sidde på og jord at skrabe i.": "ja"
  },
  "ask|Hvad ved du om dyr? Sæt kryds.": {
   "Hvorfor skal en kanin have en ven?": "Kaniner lever i flok.~To kaniner spiser mindre end én./Én kanin er for svag til at spise.",
   "Hvorfor skraber hønen i jorden?": "Det er naturligt for den at lede efter mad.~Den er vred på de andre høns./Den prøver at grave sig ud under hegnet og slippe væk.",
   "Hvad gør du, hvis du ser et dyr, der har det skidt?": "siger det til en voksen~tager dyret med hjem/venter en uge for at se"
  },
  "ask|Hvorfor får grise halm?": {
   "": "De vil rode og undersøge.~De bliver hurtigere rene./Så behøver de ikke foder."
  },
  "ask|Hvad betyder tre hjerter på mærket Bedre Dyrevelfærd?": {
   "": "Dyrene har haft det bedre end med ét hjerte.~Dyret blev tre år gammelt./Kødet er tre gange så dyrt."
  },
  "ask|Hvorfor er det godt for en ko at komme ud om sommeren?": {
   "": "Den kan gå frit og æde græs.~Solen gør mælken varm./Så behøver den ikke vand."
  },
  "ask|Hvorfor får høns sand eller tør jord?": {
   "": "De støvbader for at holde fjerene rene.~De gemmer æggene i det./De spiser det i stedet for korn."
  }
 },
 "G3-729": {
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Signaturer fortæller, hvad tegnene på kortet betyder.": "rigtigt",
   "På de fleste kort er nord øverst.": "rigtigt",
   "Alle kort har den samme målestok.": "forkert",
   "Et kort fra 1900 viser vejene, som de er nu.": "forkert",
   "Et kort kan vise både byer, veje og søer.": "rigtigt",
   "På et kort over hele Danmark kan man se skolens dør.": "forkert",
   "En globus er en model af Jorden.": "rigtigt",
   "Man ser stedet lige oppefra på et kort.": "rigtigt",
   "På et kort kan man se, hvad folk laver lige nu.": "forkert",
   "Der findes ikke kort over havet.": "forkert",
   "Blå farve på et kort betyder skov.": "forkert",
   "Målestokken hjælper med at regne ud, hvor langt der er.": "rigtigt"
  },
  "cell|Læs kortet.": {
   "Hvor lang er væggen med tavlen? – svar": "8 meter|10 meter|9 meter",
   "Hvor lang er væggen med skabet? – svar": "7 meter|6 meter",
   "Hvor meget længere er den ene væg end den anden? – svar": "1 meter",
   "Hvor lang er tavlen? – svar": "2 meter",
   "Hvor lange er de to vægge tilsammen? – svar": "16 meter",
   "Hvor langt er der, når man går langs alle fire vægge? – svar": "30 meter"
  },
  "cell|På det her kort er 1 centimeter lig med 2 kilometer. Hvor langt er der?": {
   "8 cm – i virkeligheden": "16 km",
   "5 cm – i virkeligheden": "10 km",
   "2 cm – i virkeligheden": "4 km",
   "9 cm – i virkeligheden": "18 km",
   "3 cm – i virkeligheden": "6 km",
   "4 cm – i virkeligheden": "8 km",
   "6 cm – i virkeligheden": "12 km",
   "7 cm – i virkeligheden": "14 km"
  },
  "cell|På det her kort er 1 centimeter lig med 5 kilometer. Hvor langt er der?": {
   "6 cm – i virkeligheden": "30 km",
   "7 cm – i virkeligheden": "35 km",
   "9 cm – i virkeligheden": "45 km",
   "2 cm – i virkeligheden": "10 km",
   "3 cm – i virkeligheden": "15 km",
   "8 cm – i virkeligheden": "40 km",
   "4 cm – i virkeligheden": "20 km",
   "5 cm – i virkeligheden": "25 km"
  },
  "cell|På det her kort er 1 centimeter lig med 10 kilometer. Hvor langt er der?": {
   "8 cm – i virkeligheden": "80 km",
   "4 cm – i virkeligheden": "40 km",
   "3 cm – i virkeligheden": "30 km",
   "6 cm – i virkeligheden": "60 km",
   "9 cm – i virkeligheden": "90 km",
   "5 cm – i virkeligheden": "50 km",
   "7 cm – i virkeligheden": "70 km",
   "2 cm – i virkeligheden": "20 km"
  },
  "cell|På det her kort er 1 centimeter lig med 3 kilometer. Hvor langt er der?": {
   "5 cm – i virkeligheden": "15 km",
   "7 cm – i virkeligheden": "21 km",
   "2 cm – i virkeligheden": "6 km",
   "8 cm – i virkeligheden": "24 km",
   "6 cm – i virkeligheden": "18 km",
   "4 cm – i virkeligheden": "12 km",
   "9 cm – i virkeligheden": "27 km",
   "3 cm – i virkeligheden": "9 km"
  },
  "cell|På det her kort er 1 centimeter lig med 4 kilometer. Hvor langt er der?": {
   "4 cm – i virkeligheden": "16 km",
   "3 cm – i virkeligheden": "12 km",
   "6 cm – i virkeligheden": "24 km",
   "5 cm – i virkeligheden": "20 km",
   "7 cm – i virkeligheden": "28 km",
   "9 cm – i virkeligheden": "36 km",
   "8 cm – i virkeligheden": "32 km",
   "2 cm – i virkeligheden": "8 km"
  }
 },
 "G3-432": {
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Et kompas virker også om natten.": "rigtigt",
   "Nordvest ligger mellem nord og vest.": "rigtigt",
   "Bornholm ligger øst for resten af Danmark.": "rigtigt",
   "Mos vokser kun på træets nordside.": "forkert",
   "Skyggen peger væk fra solen.": "rigtigt",
   "Midt på dagen står solen i syd.": "rigtigt",
   "Nord og øst er den samme retning.": "forkert",
   "Solen går ned i øst.": "forkert",
   "Et kompas peger mod solen.": "forkert",
   "Solen står op i øst.": "rigtigt",
   "Sydøst ligger mellem nord og øst.": "forkert",
   "Skyggen er længst midt på dagen.": "forkert"
  },
  "fill|Skriv sætningerne færdige.": {
   "Om aftenen går solen ned i": "vest",
   "Kompassets nål peger mod": "nord",
   "Midt på dagen står solen i": "syd",
   "Om morgenen står solen i": "øst"
  },
  "cell|Hvor står solen så?": {
   "klokken 13 – solen står i": "syd",
   "klokken 8 – solen står i": "øst",
   "klokken 18 – solen står i": "vest",
   "klokken 19 – solen står i": "vest",
   "klokken 7 – solen står i": "øst",
   "klokken 9 – solen står i": "øst"
  }
 },
 "G3-042": {
  "match|Hvilket landskab er det? Træk en streg.": {
   "#da3nx-xld-klippe": "klippekyst: hård, grå sten lige ned til havet",
   "#da3nx-xld-fjord": "fjord: en arm af havet, der går langt ind i landet",
   "#da3nx-xld-hede": "hede: mager jord med lilla lyng og få træer",
   "#da3nx-xld-klint": "klint: en høj og hvid væg af kridt",
   "#da3nx-xld-klit": "klit: bakker af løst sand, som vinden flytter",
   "#da3nx-xld-marsk": "marsk: flade grønne enge bag et dige"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "Danmarks højeste punkt er over 1.000 meter.": "forkert",
   "Bølger og vind former kysten.": "rigtigt",
   "Et dige kan holde havet ude.": "rigtigt",
   "Vandet i Mariager Fjord kommer fra havet.": "rigtigt",
   "En kornmark er lavet af mennesker.": "rigtigt",
   "»Hede« er et andet ord for »ørken«.": "forkert",
   "Møllehøj er Danmarks højeste punkt.": "rigtigt",
   "Danmark har ingen skove.": "forkert",
   "I istiden så Danmark ud, som det gør nu.": "forkert",
   "På heden vokser der lyng.": "rigtigt",
   "Marsken er et højt bjerg.": "forkert",
   "Møns Klint er lavet af kridt.": "rigtigt",
   "Vinden kan flytte sand.": "rigtigt",
   "Møns Klint er lavet af is.": "forkert",
   "En klit er lavet af kridt.": "forkert"
  },
  "sort|Hvem har lavet det mest? Sæt kryds.": {
   "en mark med korn": "mennesker",
   "en sø i skoven": "naturen",
   "en vej gennem skoven": "mennesker",
   "klitter ved stranden": "naturen",
   "en klippe af granit": "naturen",
   "en by med boligblokke": "mennesker",
   "en å, der bugter sig": "naturen",
   "et dige langs kysten": "mennesker",
   "en klint ved havet": "naturen",
   "en havn med moler": "mennesker"
  },
  "ask|Hvorfor er der få træer på heden?": {
   "": "Jorden er mager, og dyr æder de små træer.~Der er for mange huse./Der er for meget vand, og rødderne drukner."
  },
  "ask|Hvor kommer kridtet i Møns Klint fra?": {
   "": "fra bunden af et gammelt hav~fra en fabrik/fra toppen af en gammel vulkan"
  },
  "ask|Hvorfor flytter Råbjerg Mile sig?": {
   "": "Vinden blæser sandet videre.~Folk kører sandet væk i lastbiler./Havet trækker i den."
  },
  "ask|Hvorfor falder der stykker af Møns Klint ned?": {
   "": "Regn og bølger slider på det bløde kridt.~Fuglene er for tunge./Klinten er bygget for hurtigt af mennesker."
  },
  "ask|Hvorfor er der bygget diger ved marsken?": {
   "": "Landet ligger lavt, og havet kan løbe ind.~Fårene skal have en bakke, de kan lege på./Man vil gerne have udsigt."
  }
 },
 "G3-240": {
  "tf|Er det rigtigt eller forkert? Sæt ring om svaret.": {
   "De fleste i Danmark bor på en gård.": "forkert",
   "Aarhus ligger i Jylland.": "rigtigt",
   "København er Danmarks største by.": "rigtigt",
   "Folk flytter tit derhen, hvor der er arbejde.": "rigtigt",
   "Der bor flere mennesker i Danmark end i Tyskland.": "forkert",
   "Der bor flest mennesker på Læsø.": "forkert",
   "Parker ligger på landet og ikke i byen.": "forkert",
   "Odense ligger på Bornholm.": "forkert",
   "En havn gør det let at handle.": "rigtigt",
   "Mange store byer ligger ved vandet.": "rigtigt",
   "Esbjerg ligger på Sjælland.": "forkert",
   "De fleste i Danmark bor i en by.": "rigtigt"
  },
  "cell|Læs tabellen, og svar.": {
   "Hvilken by er den næststørste? – svar": "Aarhus",
   "Hvor mange flere tusinde bor der i Odense end i Esbjerg? – svar": "117 tusinde",
   "Hvilken by i tabellen har færrest indbyggere? – svar": "Esbjerg",
   "Hvor mange flere tusinde bor der i Aarhus end i Odense? – svar": "117 tusinde",
   "Hvilken by har 122 tusinde indbyggere? – svar": "Aalborg",
   "Hvor mange tusinde bor der i Aarhus og Odense tilsammen? – svar": "493 tusinde",
   "Hvilken by ligger på Fyn? – svar": "Odense",
   "Hvor mange flere tusinde bor der i Aarhus end i Aalborg? – svar": "183 tusinde",
   "Hvilken by har over en million indbyggere? – svar": "København",
   "Hvor mange flere tusinde bor der i Aalborg end i Esbjerg? – svar": "51 tusinde"
  },
  "ask|Tænk dig godt om. Sæt kryds.": {
   "Hvorfor voksede Esbjerg til en stor by?": "Den fik en havn ved Vesterhavet.~Den fik den største skov i landet./Den lå på et højt bjerg.",
   "Hvorfor bor der få mennesker på en lille ø?": "Der er få arbejdspladser.~Der er for mange butikker./Det er forbudt at bygge huse der.",
   "Hvorfor voksede byer tit ved en å?": "Åen gav vand, og man kunne sejle på den.~Åen gjorde jorden varm om vinteren./Åen var fuld af guld.",
   "Hvorfor flytter mange unge til de største byer?": "Der er uddannelser og arbejde.~Der er altid sol./Der er flest marker og dyr."
  },
  "ask|En ny bro bliver bygget til en ø. Hvad kan der ske?": {
   "": "Flere vil måske flytte til øen.~Færgen får mere at lave./Øen flytter sig tættere på land."
  },
  "ask|Der flytter mange børn til en by. Hvad får den brug for?": {
   "": "flere skoler~flere øer/færre veje"
  },
  "ask|En stor fabrik lukker i en lille by. Hvad kan der ske?": {
   "": "Nogle flytter for at finde arbejde.~Byen får en større havn./Der kommer straks flere børn i skolen."
  }
 },
 "G3-071": {
  "ask|Sæt kryds.": {
   "Hvad er regionernes største opgave?": "sygehusene~bibliotekerne/skolerne",
   "Hvor tit er der kommunalvalg?": "hvert fjerde år~hver måned/hvert tiende år",
   "Hvor mange kommuner er der i Danmark?": "98~4/998",
   "Hvem vælger kommunalbestyrelsen?": "de voksne borgere~kongen/lærerne på skolen"
  },
  "sort|Hvem står for det? Sæt kryds.": {
   "cykelstier i byen": "kommunen",
   "sygehuse": "regionen",
   "fødsler på sygehuset": "regionen",
   "plejehjem": "kommunen",
   "psykiatriske afdelinger": "regionen",
   "operationer": "regionen",
   "biblioteker": "kommunen",
   "ambulancer": "regionen",
   "affald fra hjemmene": "kommunen",
   "børnehaver": "kommunen",
   "skoler": "kommunen"
  },
  "cell|Læs teksten, og svar.": {
   "Hvem skriver eleverne til? – svar": "kommunen",
   "Hvordan bliver politikerne enige? – svar": "De taler om det og stemmer.",
   "Hvad tæller børn og forældre? – svar": "biler",
   "Hvad får de ud af det? – svar": "Der kommer et fodgængerfelt.",
   "Hvem inviterer børnene? – svar": "en politiker",
   "Hvor bliver der talt videre om det? – svar": "på kommunalbestyrelsens næste møde",
   "Hvor mange ting er der penge til? – svar": "én",
   "Hvem fortæller, hvad der er bestemt? – svar": "borgmesteren",
   "Hvad mangler der ved søen? – svar": "skraldespande",
   "Hvad gør kommunen? – svar": "Den sætter to nye op."
  },
  "cell|Brug kortet og et atlas. Skriv om skolens kommune.": {
   "Hvilken region ligger Aalborg i? – svar": "Nordjylland",
   "Hvilken region ligger Aarhus i? – svar": "Midtjylland",
   "Hvilken region ligger Odense i? – svar": "Syddanmark",
   "Hvilken region ligger Rønne i? – svar": "Østdanmark",
   "Hvilken region ligger Esbjerg i? – svar": "Syddanmark"
  }
 }
};
const PLACE = {"G3-215":{"arm":{"knoglen i overarmen":[[22,91.88]],"bøjemusklen":[[170,33.88]],"strækkemusklen":[[18,151.88]],"albueleddet":[[120.6,206.46]]}},"G3-123":{"bras":{"en sene":[[196,173.88]],"knoglen i overarmen":[[22,91.88]],"biceps":[[170,33.88]],"triceps":[[18,151.88]]}},"G3-217":{"mad":{"munden":[[212,61.46]],"spiserøret":[[36,125.46]],"mavesækken":[[244,181.46]],"tyndtarmen":[[246,257.46]],"tyktarmen":[[26,267.46]]}},"G3-086":{"forsvar":{"øjenvipperne":[[40,66.3]],"spyttet":[[298,212.3]],"huden":[[40,182.3]],"mavesyren":[[298,278.3]],"snot i næsen":[[298,156.3]]}},"G3-082":{"aarstider":{"juni, sommer – bogstav":[[40,65.04]],"marts, forår – bogstav":[[262,37.04]],"september, efterår – bogstav":[[262,217.04]],"december, vinter – bogstav":[[634,65.04]],"æblerne er modne i september – bogstav":[[262,217.04]],"de første anemoner i marts – bogstav":[[262,37.04]],"skolen slutter i juni – bogstav":[[40,65.04]],"juleferien i december – bogstav":[[634,65.04]],"sommer, lange lyse aftener – bogstav":[[40,65.04]],"vinter, mørkt om eftermiddagen – bogstav":[[634,65.04]],"forår, viberne kommer tilbage – bogstav":[[262,37.04]],"efterår, bladene bliver gule – bogstav":[[262,217.04]],"julemåneden december – bogstav":[[634,65.04]],"skolen er begyndt i september – bogstav":[[262,217.04]],"sankthansaften i juni – bogstav":[[40,65.04]],"forårets første måned – bogstav":[[262,37.04]],"september, svalerne flyver væk – bogstav":[[262,217.04]],"juni, badevejr – bogstav":[[40,65.04]],"december, solen står lavt – bogstav":[[634,65.04]],"marts, dagene bliver længere – bogstav":[[262,37.04]],"Dag og nat er lige lange, og sommeren kommer. – bogstav":[[262,37.04]],"Danmark hælder væk fra Solen. – bogstav":[[634,65.04]],"Danmark har årets længste dag. – bogstav":[[40,65.04]],"Dag og nat er lige lange, og vinteren kommer. – bogstav":[[262,217.04]],"Danmark hælder mod Solen. – bogstav":[[40,65.04]],"Dagen er lige så lang som natten, og aftenerne bliver lyse. – bogstav":[[262,37.04]],"Dagen er lige så lang som natten, og aftenerne bliver mørke. – bogstav":[[262,217.04]],"Danmark har årets korteste dag. – bogstav":[[634,65.04]],"Der er lige meget lys og mørke, og dagene bliver længere. – bogstav":[[262,37.04]],"Der er lige meget lys og mørke, og dagene bliver kortere. – bogstav":[[262,217.04]],"Solen står højest på himlen i Danmark. – bogstav":[[40,65.04]],"Solen står lavt på himlen hele dagen. – bogstav":[[634,65.04]],"Det er tre måneder siden årets korteste dag. – bogstav":[[262,37.04]],"Der er lyst i cirka 7 timer i København. – bogstav":[[634,65.04]],"Det er tre måneder siden årets længste dag. – bogstav":[[262,217.04]],"Der er lyst i cirka 17½ time i København. – bogstav":[[40,65.04]],"Skyggerne midt på dagen er længst. – bogstav":[[634,65.04]],"Skyggerne midt på dagen er kortest. – bogstav":[[40,65.04]],"Sommeren er slut, og dag og nat er lige lange. – bogstav":[[262,217.04]],"Vinteren er slut, og dag og nat er lige lange. – bogstav":[[262,37.04]]}},"G3-220":{"tidslinje":{"den første del af rumstationen (1998)":[[386,27.04]],"de første skridt på Månen (1969)":[[164.875,27.04]],"den første dansker i rummet (2015)":[[515.625,27.04]],"den første satellit (1957)":[[73.375,27.04]]}},"G3-864":{"graf":{"ons.":[[52,133]],"tors.":[[52,133]],"fre.":[[52,133]]}},"G3-729":{"klas":{"døren":[[82,251.44],[364,238.94],[64.9,251.44],[356.3,251.44]],"læsebordet":[[110.9,62.14],[315.2,90.64],[278.9,51.94],[289.1,69.04],[304,81.04]],"tavlen":[[200,30.04],[200,42.04],[131.4,30.04],[160,30.04]],"skabet":[[320,175.34],[38,141.04],[337.1,158.14],[45.7,158.14]]}},"G3-432":{"kompasrose":{"øst":[[178,105.88]],"nord":[[100,27.88]],"vest":[[22,105.88]],"syd":[[100,183.88]]},"rute":{"Jeg kommer til punktet":[[166,47.46],[166,167.46],[86,167.46],[206,167.46],[206,87.46]]}},"G3-042":{"landskaber":{"Randbøl Hede":[[98,218.62]],"Møns Klint":[[304,300.62]],"Mariager Fjord":[[168,122.62]],"Marsken ved Tønder":[[22,304.62]],"Hammeren (klippekyst)":[[392,256.62]],"Råbjerg Mile (klit)":[[124,30.62]]}},"G3-240":{"byer":{"Aarhus":[[166,176.62]],"Odense":[[172,254.62]],"Rønne":[[380,320.62]],"Esbjerg":[[18,236.62]],"Aalborg":[[102,84.62]],"København":[[304,230.62]],"Skagen":[[186,42.62]],"Kolding":[[80,276.62]],"Viborg":[[74,146.62]],"Roskilde":[[232,222.62]],"Vejle":[[80,220.62]]}},"G3-071":{"regioner":{"Nordjylland":[[118,101.46]],"Midtjylland":[[96,173.46]],"Syddanmark":[[84,263.46]],"Østdanmark":[[226,267.46]],"Hvilket tal har den region, som Roskilde ligger i? – svar":[[226,267.46]],"Hvilket tal har den region, som Skagen ligger i? – svar":[[118,101.46]],"Hvilket tal har den region, som Viborg ligger i? – svar":[[96,173.46]],"Hvilket tal har den region, som Vejle ligger i? – svar":[[84,263.46]],"Hvilket tal har den region, som København ligger i? – svar":[[226,267.46]]}}};
const SEQ = {};
module.exports = { FACTS, PLACE, SEQ };
