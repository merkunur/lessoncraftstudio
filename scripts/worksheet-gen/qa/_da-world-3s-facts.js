/**
 * _da-world-3s-facts.js: every closed item of batch da-world-3s (kind | heading | row => right~wrong/wrong), read one by one by the author on 30 December 2026
 * against da/world-3s/SOURCES.md; PLACE: where the thing lies in the drawing (looked at on the sheets); SEQ: what comes before what.
 * What hangs on the drawing of one copy (votes, budgets, runes) is worked out again in verify-da-world-3s.js.
 */
'use strict';
const FACTS = {
 "G3-735": {
  "sort|Er det et levn eller en beretning? Sæt ring om.": {
   "Farmor fortæller om sin første cykel.": "beretning",
   "en økse af flint": "levn",
   "en gammel mønt": "levn",
   "En præst skriver om en storm i 1870.": "beretning",
   "En film fortæller om krigen.": "beretning",
   "En avis skriver om branden i 1925.": "beretning",
   "Morfar husker sit første fjernsyn.": "beretning",
   "en slidt bamse": "levn",
   "En bog handler om vikingerne.": "beretning",
   "en kaffemølle af jern": "levn",
   "en nøgle til en port": "levn",
   "en skolebænk af træ": "levn",
   "Mormor fortæller om sin skoletid.": "beretning",
   "en sko fra 1920": "levn",
   "det, der står i brevet": "beretning",
   "blækket på papiret": "levn",
   "det, den voksne fortalte": "beretning",
   "brevets papir": "levn",
   "en træsko": "levn",
   "flasken": "levn",
   "en historie om de gamle dage": "beretning",
   "et stykke af en tallerken": "levn",
   "hesteskoen": "levn",
   "spanden": "levn",
   "lygten i laden": "levn",
   "knappen af ben": "levn",
   "et par mønter": "levn",
   "nøglen bag skabet": "levn",
   "saksen": "levn"
  },
  "match|Hvad fortæller tingen? Træk streger.": {
   "gammel lampe #da3sx-v3petroolilamppu": "Der var ikke elektrisk lys.",
   "pil af flint #da1-oy5-pointesilex": "Nogen gik på jagt.",
   "kam af ben #da1-ozz-kam": "Man redte sit hår.",
   "gravsten #gravsten": "Et menneske blev begravet her.",
   "kaffemølle #da3sx-v3kahvimylly": "Man malede bønner derhjemme."
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "En beretning passer altid helt.": "forkert",
   "Ting fra jorden kan ikke bruges som kilder.": "forkert",
   "To mennesker kan huske den samme dag forskelligt.": "rigtigt",
   "Kun gamle mennesker kan lave en beretning.": "forkert",
   "Et billede viser kun det, fotografen rettede kameraet mod.": "rigtigt",
   "Et brev kan være både et levn og en beretning.": "rigtigt",
   "En ting kan fortælle noget uden ord.": "rigtigt",
   "Man kan tage fejl, når man husker noget.": "rigtigt",
   "Et levn skal være af metal.": "forkert",
   "Når noget står i en avis, er det rigtigt.": "forkert"
  },
  "pick|Hvad kan kilden selv fortælle? Sæt to krydser.": {
   "om barnet var glad": "nej",
   "at skoen er syet i hånden": "JA",
   "hvad barnet hed": "nej",
   "hvor stor barnets fod var": "JA",
   "at et barn, der hed Karl, ejede bogen": "JA",
   "hvem Karl legede med": "nej",
   "hvad man lærte i skolen": "JA",
   "om Karl kunne lide skolen": "nej",
   "hvordan der lugtede": "nej",
   "hvor mange der er på billedet": "JA",
   "hvilket tøj de havde på": "JA",
   "hvad de talte om": "nej",
   "hvordan den er malet": "JA",
   "hvem der drak af den sidst": "nej",
   "hvem der tabte den": "nej",
   "at koppen er blevet brugt": "JA",
   "hvem der spiste det": "nej",
   "om brødet blev godt": "nej",
   "at nogen i huset kunne skrive": "JA",
   "hvilket mel man brugte": "JA"
  }
 },
 "G3-417": {
  "sort|Hvor hører det til? Sæt ring om.": {
   "en krukke fra stenalderen": "museum",
   "breve fra udvandrere": "arkiv",
   "en stol fra en gammel gård": "museum",
   "en kasse med fotos": "arkiv",
   "mødebøger fra en forening": "arkiv",
   "skolens gamle protokoller": "arkiv",
   "en kjole fra 1890": "museum",
   "gamle kort over byen": "arkiv",
   "optagelser med stemmer": "arkiv",
   "en gammel brandsprøjte": "museum",
   "en rustning af jern": "museum",
   "et sværd fra vikingetiden": "museum"
  },
  "match|Hvad betyder ordet? Træk streger.": {
   "magasin": "rum, hvor ting er gemt væk",
   "montre": "skab af glas til ting",
   "skilt": "lille tekst ved siden af en ting",
   "udstilling": "ting, der er sat frem til gæster",
   "læsesal": "stille rum med borde til at læse ved"
  },
  "ask|Hvor får du svar? Sæt kryds.": {
   "Hvilke krukker brugte man i stenalderen? Hvor kan du se dem?": "i en montre på museet~i en mødebog på rådhuset/på et kort over byen",
   "Hvor tung er en ringbrynje? Hvor går du hen?": "på museet~i arkivet/på posthuset",
   "Hvordan lød sproget for længe siden? Hvad finder du i arkivet?": "en lydoptagelse~en flintøkse/en træsko",
   "Hvem boede i vores hus i 1900? Hvad bruger du?": "gamle lister med navne~en gammel stol/en udstilling om dyr",
   "Hvordan så skolen ud i 1950? Hvor leder du?": "i arkivets fotokasser~i en montre med krukker/i museets butik"
  },
  "fill|Læs, og skriv ordene, hvor de hører til.": {
   "På museet må gæster ikke røre ved tingene, for ___ fra fingrene kan ødelægge dem.": "fedt",
   "ngrene kan ødelægge dem. Lyset er svagt, fordi farver bliver ___ i solen. De fleste ting står i": "blege",
   "r … i solen. De fleste ting står ikke fremme. De ligger i et ___ .": "magasin",
   "Arkivet passer på ___ . Der er tørt og køligt, for e": "papir",
   "et passer på …. Der er tørt og køligt, for ellers kommer der ___ . Man må ikke tage brevene med": "mug",
   "Man må ikke tage brevene med hjem. Man ser på dem i arkivets ___ .": "læsesal",
   "Når museet får en ny ting, får den et ___ . Museet skriver ned, hvem der": "nummer",
   " …. Museet skriver ned, hvem der ejede den, og hvor den blev ___ . Uden den viden fortæller tin": "fundet",
   "ede den, og hvor den blev …. Uden den viden fortæller tingen ___ .": "mindre",
   "En ___ i arkivet ser på et gammelt fo": "frivillig",
   "på et gammelt foto. Hun spørger ældre i byen, hvem der er på ___ . Bagefter skriver hun navnene": "billedet",
   "ældre i byen, hvem der er på …. Bagefter skriver hun navnene ___ .": "ned",
   "Museet undersøger en ___ . Lædret viser, at den er blev": "sko",
   "ersøger en …. Lædret viser, at den er blevet repareret mange ___ . Den, der ejede den, havde no": "gange",
   "reret mange …. Den, der ejede den, havde nok ikke råd til en ___ .": "ny"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Museet smider gamle ting ud hvert år.": "forkert",
   "I arkivet må man skrive i de gamle breve.": "forkert",
   "Et museum og et arkiv er ikke helt det samme.": "rigtigt",
   "Man kan spørge et arkiv om hjælp.": "rigtigt",
   "Kun forskere må besøge et museum.": "forkert",
   "Man må gerne klippe i de gamle kort.": "forkert",
   "Et arkiv kan man kun besøge om natten.": "forkert",
   "Mange lokale arkiver har frivillige hjælpere.": "rigtigt",
   "Et arkiv gemmer gamle fotos og breve.": "rigtigt",
   "Museet viser kun en del af sine ting.": "rigtigt"
  }
 },
 "G3-733": {
  "match|Hvor lang tid er det? Træk streger.": {
   "fem årtier": "50 år",
   "et årti": "10 år",
   "et år": "365 dage",
   "et århundrede": "100 år",
   "to århundreder": "200 år"
  },
  "ask|Hvilket århundrede? Sæt kryds.": {
   "Hvilket århundrede hører 2012 til?": "2000-tallet~1200-tallet/1900-tallet",
   "Hvilket århundrede hører 1849 til?": "1800-tallet~1700-tallet/1900-tallet",
   "Hvilket århundrede hører 1945 til?": "1900-tallet~1400-tallet/1800-tallet",
   "Hvilket århundrede hører 1814 til?": "1800-tallet~1400-tallet/1700-tallet",
   "Hvilket århundrede hører 1693 til?": "1600-tallet~1300-tallet/1700-tallet",
   "Hvilket århundrede hører 1536 til?": "1500-tallet~1300-tallet/1600-tallet",
   "Hvilket århundrede hører 1920 til?": "1900-tallet~1800-tallet/2000-tallet"
  },
  "fill|Regn, og skriv, hvor mange år der er imellem.": {
   "fra 1926 til 1948 @": "22 år",
   "fra 1920 til 1985 @": "65 år",
   "fra 1953 til 1966 @": "13 år",
   "fra 1910 til 1973 @": "63 år",
   "fra 1928 til 1963 @": "35 år",
   "fra 1935 til 2004 @": "69 år",
   "fra 1969 til 2002 @": "33 år",
   "fra 1908 til 1967 @": "59 år",
   "fra 1945 til 1998 @": "53 år",
   "fra 1927 til 1991 @": "64 år"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "2005 ligger i det første årti af 2000-tallet.": "rigtigt",
   "1799 ligger i 1700-tallet.": "rigtigt",
   "1804 ligger i 1700-tallet.": "forkert",
   "Et århundrede er kortere end et årti.": "forkert",
   "1900-tallet begynder i år 1900.": "rigtigt",
   "1987 ligger i 1980’erne.": "rigtigt",
   "Der er ti årtier i et århundrede.": "rigtigt",
   "1930’erne er det samme som 1300-tallet.": "forkert",
   "Et årti er hundrede år.": "forkert",
   "1950 ligger i 1940’erne.": "forkert"
  },
  "fill|Regn, og skriv svaret.": {
   "Hvor mange år varede den? @Besættelsen varede fra april 1940 til maj 1945.": "lidt over 5 år",
   "Hvor mange år er der imellem? @Skoleloven er fra 1814, og grundloven er fra 1849.": "35 år",
   "Hvor mange år er der imellem? @Grundloven er fra 1849. Kvinder kom til at stemme til Folketinget fra 1915.": "66 år",
   "Hvor mange år er der imellem? @Loven om børn i fabrikker er fra 1873. I 1913 blev fabriksarbejde forbudt for sk": "40 år",
   "Hvor mange år er der imellem? @Danmark fik radio i 1925 og fast fjernsyn i 1951.": "26 år"
  },
  "fill|Hvilket årti er det? Skriv for eksempel 1920’erne.": {
   "1949 @Besættelsen varede fra april 1940 til maj 1945.": "1940’erne",
   "1964 @Besættelsen varede fra april 1940 til maj 1945.": "1960’erne",
   "1881 @Besættelsen varede fra april 1940 til maj 1945.": "1880’erne",
   "2016 @Skoleloven er fra 1814, og grundloven er fra 1849.": "2010’erne",
   "1937 @Skoleloven er fra 1814, og grundloven er fra 1849.": "1930’erne",
   "1873 @Skoleloven er fra 1814, og grundloven er fra 1849.": "1870’erne",
   "1949 @Grundloven er fra 1849. Kvinder kom til at stemme til Folketinget fra 1915.": "1940’erne",
   "1873 @Grundloven er fra 1849. Kvinder kom til at stemme til Folketinget fra 1915.": "1870’erne",
   "1881 @Grundloven er fra 1849. Kvinder kom til at stemme til Folketinget fra 1915.": "1880’erne",
   "2016 @Loven om børn i fabrikker er fra 1873. I 1913 blev fabriksarbejde forbudt for sk": "2010’erne",
   "1937 @Loven om børn i fabrikker er fra 1873. I 1913 blev fabriksarbejde forbudt for sk": "1930’erne",
   "1964 @Loven om børn i fabrikker er fra 1873. I 1913 blev fabriksarbejde forbudt for sk": "1960’erne",
   "2016 @Danmark fik radio i 1925 og fast fjernsyn i 1951.": "2010’erne",
   "1949 @Danmark fik radio i 1925 og fast fjernsyn i 1951.": "1940’erne",
   "1937 @Danmark fik radio i 1925 og fast fjernsyn i 1951.": "1930’erne",
   "1873 @Besættelsen varede fra april 1940 til maj 1945.": "1870’erne",
   "1881 @Skoleloven er fra 1814, og grundloven er fra 1849.": "1880’erne",
   "1937 @Grundloven er fra 1849. Kvinder kom til at stemme til Folketinget fra 1915.": "1930’erne",
   "1964 @Grundloven er fra 1849. Kvinder kom til at stemme til Folketinget fra 1915.": "1960’erne",
   "1881 @Loven om børn i fabrikker er fra 1873. I 1913 blev fabriksarbejde forbudt for sk": "1880’erne",
   "1949 @Loven om børn i fabrikker er fra 1873. I 1913 blev fabriksarbejde forbudt for sk": "1940’erne",
   "1873 @Danmark fik radio i 1925 og fast fjernsyn i 1951.": "1870’erne",
   "2016 @Besættelsen varede fra april 1940 til maj 1945.": "2010’erne",
   "1964 @Skoleloven er fra 1814, og grundloven er fra 1849.": "1960’erne",
   "2016 @Grundloven er fra 1849. Kvinder kom til at stemme til Folketinget fra 1915.": "2010’erne",
   "1873 @Loven om børn i fabrikker er fra 1873. I 1913 blev fabriksarbejde forbudt for sk": "1870’erne",
   "1881 @Danmark fik radio i 1925 og fast fjernsyn i 1951.": "1880’erne",
   "1964 @Danmark fik radio i 1925 og fast fjernsyn i 1951.": "1960’erne",
   "1937 @Besættelsen varede fra april 1940 til maj 1945.": "1930’erne",
   "1949 @Skoleloven er fra 1814, og grundloven er fra 1849.": "1940’erne"
  }
 },
 "G3-232": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Jernalderen lå før bondestenalderen.": "forkert",
   "Kong Harald levede før Kristi fødsel.": "forkert",
   "Jægerstenalderen varede flere tusind år.": "rigtigt",
   "Bronzealderen kom efter vikingetiden.": "forkert",
   "Vikingetiden er efter Kristi fødsel.": "rigtigt",
   "Bønder og jægere kom til landet på samme tid.": "forkert",
   "År 1700 f.Kr. er tættere på i dag end år 500 f.Kr.": "forkert",
   "År 500 f.Kr. er længere tilbage end år 100 f.Kr.": "rigtigt",
   "Årstal før Kristi fødsel tælles baglæns.": "rigtigt",
   "Stenalderen er før bronzealderen.": "rigtigt"
  },
  "sort|Skete det før eller efter Kristi fødsel? Sæt ring om.": {
   "Ansgar kom til Danmark.": "e.Kr.",
   "Harald rejste den store Jellingsten.": "e.Kr.",
   "Folk rejste de store jættestuer.": "f.Kr.",
   "Vikinger sejlede til England.": "e.Kr.",
   "De første bønder såede korn.": "f.Kr.",
   "Børn i Danmark skulle undervises fra 1814.": "e.Kr.",
   "Solvognen blev lavet i bronzealderen.": "f.Kr.",
   "Danmark fik sin grundlov.": "e.Kr.",
   "Egtvedpigen blev begravet.": "f.Kr.",
   "Jægere ved Ertebølle spiste østers.": "f.Kr.",
   "Du blev født.": "e.Kr.",
   "Isen smeltede, og rensdyrene kom.": "f.Kr."
  },
  "letters|Skriv tallene 1 til 5. Begynd med det ældste.": {
   "Mennesker lever som jægere.": "1",
   "De første bønder dyrker jorden.": "2",
   "Folk laver våben af jern.": "4",
   "Man støber smykker af bronze.": "3",
   "Vikinger sejler ud.": "5"
  },
  "ask|Hvilken periode er kortest?": {
   "": "vikingetiden~bondestenalderen/jægerstenalderen"
  },
  "ask|Hvilket år er ældst?": {
   "": "2000 f.Kr.~500 e.Kr./500 f.Kr."
  },
  "ask|Hvilket år ligger i bronzealderen?": {
   "": "1000 f.Kr.~1000 e.Kr./5000 f.Kr."
  },
  "ask|Hvad kommer lige efter bronzealderen?": {
   "": "jernalderen~jægerstenalderen/vikingetiden"
  },
  "ask|Hvilket år ligger tættest på i dag?": {
   "": "1000 e.Kr.~1000 f.Kr./3000 f.Kr."
  },
  "fill|Hvor mange år varede det? Regn på papir, og skriv.": {
   "fra 4000 f.Kr. til 1700 f.Kr.": "ca. 2300 år",
   "fra 800 e.Kr. til 1050 e.Kr.": "ca. 250 år",
   "fra 1700 f.Kr. til 500 f.Kr.": "ca. 1200 år",
   "fra 4000 f.Kr. til 500 f.Kr.": "ca. 3500 år",
   "fra 12.500 f.Kr. til 4000 f.Kr.": "ca. 8500 år",
   "fra 12.500 f.Kr. til 1700 f.Kr.": "ca. 10.800 år"
  }
 },
 "G3-416": {
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad havde folk i en købstad lov til?": "drive handel~lave deres egne penge/være konge",
   "Hvad kom sidst til byen?": "biblioteket i fabrikken~fabrikken/jernbanen",
   "Hvad er der i den gamle fabrik nu?": "et bibliotek~en banegård/en skole",
   "Hvorfor flyttede mange til byen?": "De kunne få arbejde.~De fik gratis huse./De ville bo ved en skov.",
   "Hvorfor blev gaderne gjort bredere?": "En brand havde ødelagt husene.~Der kom for mange biler./Jernbanen skulle midt igennem."
  },
  "letters|Først købstad, så brand, jernbane, fabrik og lukning. Skriv bogstavet.": {
   "Klokken seks om morgenen mødte 200 på arbejde.": "fabrik",
   "Det blev lovligt for borgerne at drive handel.": "købstad",
   "Røgen fra husene kunne ses langt væk.": "brand",
   "Der blev stille ved maskinerne.": "lukning",
   "Folk kunne rejse til en anden by på en time.": "jernbane"
  },
  "match|Hvad førte det med sig? Træk streger.": {
   "Fabrikken lukker.": "Folk må finde nyt arbejde.",
   "Husene brænder.": "Nye huse bygges af mursten.",
   "Havnen graves dybere.": "Store skibe kan lægge til.",
   "Jernbanen kommer.": "Varer kan sendes hurtigt langt væk.",
   "Der bygges mange boliger.": "Skolen får flere elever.",
   "En fabrik åbner.": "Mange flytter til byen."
  }
 },
 "G3-231": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Skoven kom, efter at isen var væk.": "rigtigt",
   "De første mennesker var jægere.": "rigtigt",
   "Isen forsvandt på én sommer.": "forkert",
   "Havet stod lavere end i dag.": "rigtigt",
   "Isen smeltede over lang tid.": "rigtigt",
   "Rensdyrene spiste lave planter.": "rigtigt",
   "De første mennesker dyrkede korn.": "forkert",
   "Der boede mennesker oppe på isen.": "forkert",
   "Der var tæt skov under isen.": "forkert",
   "De første mennesker byggede byer.": "forkert"
  },
  "fill|Skriv det ord, der mangler. Brug teksten.": {
   "Landskabet uden træer kaldes …": "tundra",
   "De første planter var mos, græs og små …": "buske",
   "Isen smeltede, fordi det blev …": "varmere",
   "Jægerne fulgte efter …": "rensdyrene",
   "Man kunne gå hele vejen til …": "England"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvor længe er det siden?": "omkring 14.500 år~omkring 1.450 år/omkring 145 år",
   "Hvorfor stod havet lavt?": "Vandet var bundet i is.~Det havde ikke regnet./Folk drak af det.",
   "Hvad kom før rensdyrene?": "planterne~husene/menneskene",
   "Hvordan kunne man komme til England?": "til fods~med tog/over en bro",
   "Hvorfor kom jægerne?": "De fulgte dyrene.~De flygtede fra varmen./De ville dyrke jord."
  },
  "match|Hvad førte det til? Træk streger.": {
   "Rensdyrene kom nordpå.": "Jægerne fulgte efter.",
   "Isen i nord smeltede.": "Havet steg, og der kom øer.",
   "Der voksede planter.": "Rensdyrene fandt føde.",
   "Isen førte sten med sig.": "Bonden finder kæmpestore klippestykker på marken.",
   "Skoven blev tæt.": "Rensdyrene trak væk.",
   "Det blev varmere.": "Isen smeltede.",
   "Meget vand var is.": "Havet stod lavt."
  }
 },
 "G3-734": {
  "match|Hvad brugte man tingen til? Træk streger.": {
   "pilespids #da1-oy5-pointesilex": "at gå på jagt med",
   "fiskefælde #da3sx-xruse": "at fange ål og fisk i",
   "stammebåd #da3sx-xstammebaad": "at sejle på fjorden i",
   "ildsted #da1-oy5-foyer": "at stege og varme sig ved",
   "nål af ben #da1-oy5-aiguilleos": "at sy skind med",
   "harpun #da1-oy5-harpon": "at fange sæler med"
  },
  "sort|Fandtes det i jægerstenalderen? Sæt ring om.": {
   "flintøkse": "ja",
   "østers": "ja",
   "søm af jern": "nej",
   "hytte af grene": "ja",
   "skindtøj": "ja",
   "bue og pil": "ja",
   "kartofler": "nej",
   "hest og vogn": "nej",
   "papir": "nej",
   "nødder": "ja",
   "hund": "ja",
   "får og køer": "nej",
   "brød af hvede": "nej",
   "spand af plastik": "nej"
  },
  "ask|Hvordan kom far ud på vandet?": {
   "": "i en stammebåd~over en bro/på en flåde af plast"
  },
  "ask|Hvad brugte mor?": {
   "": "flint~glas/jern"
  },
  "ask|Hvor kom ålene fra?": {
   "": "fra fiskefælden~fra butikken/fra en grøft i skoven"
  },
  "ask|Hvad gjorde bedstemor om aftenen?": {
   "": "Hun fortalte.~Hun sejlede./Hun sov."
  },
  "ask|Hvad er fundet på i teksten?": {
   "": "navnene~flinten/ålene"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Lejren lå tit ved vandet.": "rigtigt",
   "Alle boede i huse af mursten.": "forkert",
   "Folk samlede bær og nødder.": "rigtigt",
   "Alle har nok hjulpet til, også børnene.": "rigtigt",
   "Tøj blev syet af skind.": "rigtigt",
   "Pilespidserne var af jern.": "forkert",
   "Man skrev breve til hinanden.": "forkert",
   "Vi ved, hvad alle børnene hed.": "forkert",
   "Man kunne lave ild uden tændstikker.": "rigtigt",
   "Folk hentede mælk hos en bonde.": "forkert"
  }
 },
 "G3-229": {
  "match|Hvad fortæller fundet? Træk streger.": {
   "hjortetak #da3sx-xhjortetak": "Folk jagede i skoven.",
   "fiskeben #da3sx-xfiskeben": "Folk fangede fisk.",
   "potteskår #da3sx-xpotteskaar": "Folk kunne brænde ler.",
   "trækul #da1-oy5-charbon": "Her har der brændt et bål.",
   "østersskaller #da3sx-xoesters": "Folk samlede mad på stranden."
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Man fandt en dagbog i bunken.": "forkert",
   "Bunken er så lav som et dørtrin.": "forkert",
   "En køkkenmødding er en bunke affald.": "rigtigt",
   "Der er plastik i de gamle lag.": "forkert",
   "Bunken voksede gennem mange hundrede år.": "rigtigt",
   "Forskere har gravet i bunken.": "rigtigt",
   "Folk byggede bunken som en grav.": "forkert",
   "Stedet ligger helt ude ved Limfjorden.": "rigtigt",
   "Møddingen er fra vikingetiden.": "forkert",
   "Møddingen ved Ertebølle er mest af østersskaller.": "rigtigt"
  },
  "ask|Hvad kan man slutte? Sæt kryds.": {
   "Bunken er to meter tyk. Hvad tror vi derfor?": "Folk kom igen i lang tid.~Den blev lavet på en uge./En kæmpe boede der.",
   "Der er store mængder østersskaller. Hvad tror vi derfor?": "Folk spiste mange af dem.~Folk samlede på skaller./Skallerne var penge.",
   "Der er afslag af flint. Hvad tror vi derfor?": "Folk lavede redskaber her.~Nogen byggede en mur./Stenene faldt ned fra himlen.",
   "Der er trækul i mange lag. Hvad tror vi derfor?": "Folk tændte bål mange gange.~Der boede en smed./Skoven brændte ned.",
   "Der er ben fra både fisk og hjort. Hvad tror vi derfor?": "Folk fiskede og gik på jagt.~Dyrene boede i bunken./Folk havde en dyrehave.",
   "Der er skår af lerkar. Hvad tror vi derfor?": "Folk kogte mad i kar.~Folk købte kar i en by./Karrene kom med posten."
  },
  "sort|Kan møddingen fortælle det? Sæt ring om.": {
   "hvad folk spiste": "ja",
   "hvad de drømte om": "nej",
   "hvilke dyr de jagede": "ja",
   "hvem der var venner": "nej",
   "hvilken sten de brugte": "ja",
   "hvad folk hed": "nej",
   "hvilke lege børnene kunne lide": "nej",
   "at de lavede lerkar": "ja",
   "at folk brugte ild": "ja",
   "hvilke sange de sang": "nej"
  }
 },
 "G3-131": {
  "match|Hvad brugte bonden tingen til? Træk streger.": {
   "lerkar #da1-oy5-poterie": "at gemme korn i",
   "kværnsten #da3sx-xkvaernsten": "at male korn til mel med",
   "slebet flintøkse #da1-oy5-hachepolie": "at fælde træer med",
   "segl #da1-oy5-faucille": "at skære korn med",
   "langhus #langhaus": "at bo i hele året"
  },
  "sort|Havde de første bønder det? Sæt ring om.": {
   "et søm af jern": "nej",
   "en mølle med vinger": "nej",
   "en kartoffel": "nej",
   "en flintøkse": "ja",
   "en traktor": "nej",
   "en kværnsten": "ja",
   "en ko": "ja",
   "en pung med mønter": "nej",
   "en plov af jern": "nej",
   "et langhus": "ja",
   "et får": "ja",
   "korn på marken": "ja"
  },
  "sort|Hvem gjorde det? Sæt kryds.": {
   "tænder bål": "begge to",
   "lever mest af jagt og fiskeri": "jægeren",
   "malker køer": "bonden",
   "fælder skov for at få en mark": "bonden",
   "flytter tit lejr": "jægeren",
   "sår korn om foråret": "bonden",
   "laver ting af træ og ben": "begge to",
   "bruger flint": "begge to",
   "bor i en let hytte": "jægeren"
  },
  "fill|Læs, og skriv ordene, hvor de hører til.": {
   "For næsten 6000 år siden begyndte folk at dyrke ___ . De fældede træer med økser a": "jorden",
   "iden begyndte folk at dyrke …. De fældede træer med økser af ___ og såede korn. Sidst på sommer": "flint",
   " korn. Sidst på sommeren høstede de. Så malede de kornet til ___ mellem to sten.": "mel",
   "Bønderne holdt køer, får og ___ . Dyrene gav kød, mælk og …. O": "svin",
   "Bønderne holdt køer, får og …. Dyrene gav kød, mælk og ___ . Om vinteren skulle de også h": "skind",
   ". Dyrene gav kød, mælk og …. Om vinteren skulle de også have ___ .": "foder",
   "Når man har en mark, bliver man ___ på stedet. Derfor byggede bønd": "boende",
   " mark, bliver man … på stedet. Derfor byggede bønderne lange ___ . Kornet gemte de i kar af … t": "huse",
   "t. Derfor byggede bønderne lange …. Kornet gemte de i kar af ___ til vinteren.": "ler",
   "En god ___ gav mad nok til vinteren. Kom ": "høst",
   "En god … gav mad nok til vinteren. Kom der for lidt ___ , blev folk sultne. Derfor gik": "regn",
   " for lidt …, blev folk sultne. Derfor gik bønderne stadig på ___ .": "jagt",
   "Først fældede man skoven med ___ . Så brændte man grenene af, o": "økser",
   "n med …. Så brændte man grenene af, og der blev plads til en ___ . Kornet blev skåret med en ….": "mark",
   "ne af, og der blev plads til en …. Kornet blev skåret med en ___ .": "segl"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Bønderne flyttede lejr hver uge.": "forkert",
   "Korn kan gemmes til vinteren.": "rigtigt",
   "Bønderne levede ikke kun af korn. De gik også på jagt.": "rigtigt",
   "Alle holdt op med at fiske på den samme dag.": "forkert",
   "Bønderne fældede skov for at få marker.": "rigtigt",
   "Køer og får gav mad og skind.": "rigtigt",
   "De første bønder købte mel i en butik.": "forkert",
   "Køer blev kun holdt som kæledyr.": "forkert",
   "De første bønder kørte med traktor.": "forkert",
   "De første bønder brugte økser af flint.": "rigtigt"
  }
 },
 "G3-032": {
  "sort|Hvad passer teksten på? Sæt ring om.": {
   "ligger inde i en stor høj": "jættestue",
   "har navn efter kæmper i gamle sagn": "jættestue",
   "fra omkring 3300 f.Kr.": "jættestue",
   "har et kammer til få døde": "dysse",
   "et lille kammer med en stor dæksten": "dysse",
   "har en lang gang ind til kammeret": "jættestue",
   "fra omkring 3500 f.Kr.": "dysse",
   "står tit frit med sin dæksten": "dysse",
   "har haft plads til mange døde": "jættestue",
   "den ældste af de to": "dysse"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Stenene er limet sammen med cement.": "forkert",
   "Gravene er omkring 5000 år gamle.": "rigtigt",
   "Gravene er bygget af store sten.": "rigtigt",
   "Vikingerne byggede dysserne.": "forkert",
   "Der er kun én dysse tilbage i Danmark.": "forkert",
   "Man må aldrig grave ved en dysse.": "rigtigt",
   "Mange gravsteder er blevet fjernet gennem tiden.": "rigtigt",
   "Stenene blev løftet med en kran.": "forkert",
   "Jætter har bygget jættestuerne.": "forkert",
   "Folk brugte reb og træstammer.": "rigtigt"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvorfor lagde man stammer under stenen?": "Så ruller den lettere.~Så bliver den ikke våd./Så ser den pænere ud.",
   "Hvor er gangen?": "i jættestuen~i dyssen/under marken",
   "Hvem byggede gravene?": "bønder i stenalderen~munke fra et kloster/vikinger med skibe",
   "Hvorfor er der færre grave i dag?": "Sten blev brugt til huse og veje.~De sank i havet./De smeltede om sommeren.",
   "Hvad kræver det at flytte en sten på 11 ton?": "mange mennesker~en god sang/en lille vogn"
  }
 },
 "G3-199": {
  "match|Hvad hører sammen? Træk streger.": {
   "hest": "trækker solen",
   "mosen": "stedet, hvor den blev fundet",
   "guldsiden": "viser dagen",
   "den mørke side": "viser natten",
   "høj": "stedet, hvor hun lå",
   "bælteplade": "rund og af bronze",
   "snoreskørt": "kort og lavet af uldsnore",
   "egestamme": "blev hulet ud til en kiste"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad lavede manden i mosen?": "Han pløjede.~Han fiskede./Han sov.",
   "Hvem fandt kisten?": "en bonde~en konge/en skoleklasse",
   "Hvad er der på den lyse side?": "guld~glas/maling",
   "Hvad var hendes bluse lavet af?": "uld~bomuld/nylon",
   "Hvornår blev hesten fundet?": "i 1902~i 1702/i 2012",
   "Hvor gammel var hun?": "16-18 år~6-8 år/60-80 år",
   "Hvem legede med hesten først?": "mandens børn~en konge/museets folk",
   "Hvad var kisten lavet af?": "et egetræ~jern/mursten",
   "Hvor mange sider har skiven?": "to~fem/ti",
   "Hvad gjorde bonden med det samme?": "Han skrev til museet.~Han dækkede den til./Han solgte kisten."
  },
  "sort|Hvilket fund er det? Sæt ring om.": {
   "fundet i 1921": "Egtvedpigen",
   "fundet i 1902": "Solvognen",
   "kiste af egetræ": "Egtvedpigen",
   "skive med guld": "Solvognen",
   "fundet i en høj": "Egtvedpigen",
   "bluse af uld": "Egtvedpigen",
   "hest på hjul": "Solvognen",
   "fundet i en mose": "Solvognen",
   "skørt af snore": "Egtvedpigen",
   "viser dag og nat": "Solvognen"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Egtvedpigens tøj er bevaret.": "rigtigt",
   "Solvognen er så stor, at man kan køre i den.": "forkert",
   "Fundene blev gjort, mens folk arbejdede.": "rigtigt",
   "Solvognen er støbt af bronze.": "rigtigt",
   "Solen var vigtig for folk i bronzealderen.": "rigtigt",
   "Folk i bronzealderen skrev bøger om solen.": "forkert",
   "Vi ved, hvad Egtvedpigen hed.": "forkert",
   "Begge fund kan ses på Nationalmuseet.": "rigtigt",
   "Solvognen er lavet af plastik.": "forkert",
   "Egtvedpigen levede i vikingetiden.": "forkert"
  }
 },
 "G3-233": {
  "match|Hvad viser billedet? Træk streger.": {
   "#da1-szz-hr-sol": "hjul med kors",
   "#da1-szz-hr-skip": "skib",
   "#da1-szz-hr-fot": "fodspor",
   "#da1-szz-hr-folk": "mennesker"
  },
  "sort|Kan man se det, eller er det et gæt? Sæt ring om.": {
   "Den, der huggede, var høvding.": "et gæt",
   "Fødderne er fra en gud.": "et gæt",
   "Hjulet har et kors indeni.": "ser det",
   "Skibet bøjer opad i enderne.": "ser det",
   "Hjulet er solen.": "et gæt",
   "Folk mødtes ved stenen til fest.": "et gæt",
   "Billederne er hugget i sten.": "ser det",
   "Stregerne er folk, der ror.": "et gæt",
   "Der er fødder uden ben.": "ser det",
   "Skibet sejler solen hjem.": "et gæt",
   "Menneskerne har arme og ben.": "ser det",
   "Skibet har streger op ad siden.": "ser det"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Små runde huller i stenen kaldes skåltegn.": "rigtigt",
   "De fleste danske helleristninger er på Bornholm.": "rigtigt",
   "Billederne blev lavet med en boremaskine.": "forkert",
   "Ingen ved helt sikkert, hvad billederne betyder.": "rigtigt",
   "Billederne er malet med blå farve.": "forkert",
   "Der står en forklaring ved siden af på dansk.": "forkert",
   "Billederne er fra bronzealderen.": "rigtigt",
   "Alle billederne viser huse.": "forkert",
   "Helleristninger er fredede.": "rigtigt",
   "Man må gerne ridse sit eget navn ved siden af.": "forkert"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad er skåltegn?": "små runde fordybninger~skrift med bogstaver/store skibe",
   "Hvorfor tror man, at billederne var vigtige?": "De tog lang tid at lave.~De er meget små./De ligger lige ved siden af en vej.",
   "Hvordan blev billederne lavet?": "De blev slået ind i klippen.~De blev malet med pensel./De blev støbt i bronze.",
   "Hvorfor ved vi ikke, hvad de betyder?": "Folk skrev det ikke ned.~Bogen er blevet væk./Museet vil ikke sige det.",
   "Hvor ligger Madsebakke?": "på Bornholm~på Fyn/ved Limfjorden"
  }
 },
 "G3-198": {
  "sort|Kunne man købe det i vikingetiden? Sæt ring om.": {
   "sko af læder": "ja",
   "cykel": "nej",
   "stykke rav": "ja",
   "mobil": "nej",
   "spænde af bronze": "ja",
   "avis": "nej",
   "plastikpose": "nej",
   "paraply af nylon": "nej",
   "kam": "ja",
   "glasperle": "ja",
   "chokolade": "nej",
   "skind": "ja",
   "kartoffel": "nej",
   "jernkniv": "ja"
  },
  "ask|Hvad byttede far?": {
   "": "skind for en kniv~en ko for et skib/perler for skind"
  },
  "match|Hvad sker der med det på markedet? Træk streger.": {
   "sølv #da3sx-xsoelv": "Købmanden lægger det på vægten.",
   "læder #da3sx-xskind": "Skomageren syr med tyk tråd.",
   "jern #da3sx-xjernkniv": "Smeden hamrer det gloende.",
   "glas #da3sx-xglasperler": "Perlemageren smelter det over ild.",
   "hjortetak #da3sx-xhjortetak": "Kammageren saver og filer."
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Skibe kom med varer fra andre lande.": "rigtigt",
   "Man kunne bytte varer.": "rigtigt",
   "Kun konger måtte handle.": "forkert",
   "En træl kunne blive solgt.": "rigtigt",
   "Trælle bestemte selv, hvor de ville bo.": "forkert",
   "Alle i vikingetiden boede i byer.": "forkert",
   "De fleste i vikingetiden boede på landet.": "rigtigt",
   "Ribe blev bygget for hundrede år siden.": "forkert",
   "Ribe voksede op omkring et marked.": "rigtigt",
   "Man betalte med plastikkort.": "forkert"
  },
  "ask|Hvordan betalte mor?": {
   "": "med sølv~med et kort/med uld og ost"
  },
  "ask|Hvad laves kammene af?": {
   "": "takker fra hjorte~træ fra bøge/tænder fra heste"
  },
  "ask|Hvad betalte pigen med?": {
   "": "rav~glas/mønter"
  },
  "ask|Hvad betalte kunden med?": {
   "": "et brød og en ost~et stykke jern/to par sko"
  },
  "sort|Hvem passer det på? Sæt ring om.": {
   "bliver sat til det hårdeste arbejde": "en træl",
   "må eje sølv": "en fri",
   "kan sælge sine egne varer": "en fri",
   "skal adlyde sin ejer": "en træl",
   "får ingen løn": "en træl",
   "må ikke rejse væk": "en træl",
   "kan blive solgt": "en træl",
   "bestemmer over sin egen dag": "en fri",
   "kan sejle ud, når han vil": "en fri",
   "må tale på tinget": "en fri",
   "ejer sin gård": "en fri"
  }
 },
 "G3-235": {
  "sort|Hvad er folk i gang med? Sæt kryds.": {
   "malker køer": "gård",
   "fletter et hegn til fårene": "gård",
   "bytter skind for sølv": "handel",
   "overfalder en by om natten": "plyndring",
   "tager sølv fra et kloster": "plyndring",
   "sælger rav til en købmand": "handel",
   "tager fanger med hjem": "plyndring",
   "høster korn": "gård",
   "køber glas i en fremmed havn": "handel"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Vikinger havde horn på hjelmen.": "forkert",
   "Kvinder kunne styre en gård.": "rigtigt",
   "Vikinger kunne rejse langt væk hjemmefra.": "rigtigt",
   "Nogle vikinger plyndrede.": "rigtigt",
   "De fleste vikinger levede som bønder.": "rigtigt",
   "Alle vikinger var sømænd.": "forkert",
   "Vikinger sejlede med dampskibe.": "forkert",
   "Vikinger handlede med folk i andre lande.": "rigtigt",
   "Vikingetiden var før stenalderen.": "forkert",
   "Vikinger boede på skibene hele året.": "forkert"
  },
  "fill|Læs, og skriv ordene, hvor de hører til.": {
   "Ved Skuldelev i Roskilde Fjord lå der fem ___ på bunden. Vikingerne havde se": "skibe",
   "der fem … på bunden. Vikingerne havde selv sænket dem for at ___ vejen for fjender. I 1962 blev": "spærre",
   "sænket dem for at … vejen for fjender. I 1962 blev de hentet ___ .": "op",
   "Et af skibene var bredt og havde plads til ___ . Et andet var langt og smalt ": "varer",
   "plads til …. Et andet var langt og smalt med plads til mange ___ . Skibene var bygget af ….": "roere",
   " langt og smalt med plads til mange …. Skibene var bygget af ___ .": "træ",
   "Først byggede man en dæmning og pumpede ___ væk. Så samlede man tusindvis ": "vandet",
   "æmning og pumpede … væk. Så samlede man tusindvis af stykker ___ . I dag står skibene på et ….": "træ",
   "samlede man tusindvis af stykker …. I dag står skibene på et ___ .": "museum",
   "Skibene var ___ , så de kunne trækkes op på en": "lette",
   ", så de kunne trækkes op på en strand. De havde både sejl og ___ . Derfor kunne de sejle, selv ": "årer",
   "avde både sejl og …. Derfor kunne de sejle, selv når det var ___ .": "vindstille",
   "Fjenden kunne komme sejlende ind i ___ . Derfor fyldte man gamle skib": "fjorden",
   "ne komme sejlende ind i …. Derfor fyldte man gamle skibe med ___ og lod dem synke. Så blev veje": "sten",
   "te man gamle skibe med … og lod dem synke. Så blev vejen for ___ .": "smal"
  },
  "ask|Fjenden kommer sejlende mod byen. Hvad sker der?": {
   "": "Skibene kan ikke komme forbi.~Fjenden får et helt nyt skib at sejle i./Fjorden løber tør."
  },
  "ask|Hvilket skib var bedst til at angribe hurtigt?": {
   "": "det lange og smalle~det brede med plads til meget/det tungeste"
  },
  "ask|Hvorfor skulle vandet væk?": {
   "": "Så kunne man arbejde på bunden.~Man ville fange fisk./Så kunne skibene sejle hjem."
  },
  "ask|Hvornår brugte man sejlet?": {
   "": "når det blæste~når der var vindstille/når skibet lå på land"
  },
  "ask|Hvem havde lagt skibene på bunden?": {
   "": "vikingerne selv~en flok fjender fra syd/en storm"
  },
  "sort|Hvad er det? Sæt kryds.": {
   "Vikinger vaskede sig aldrig.": "misforståelse",
   "en kam af hjortetak i Ribe": "fund",
   "Kun mænd rejste i vikingetiden.": "misforståelse",
   "fem skibe på bunden af en fjord": "fund",
   "Odins ravne flyver ud og henter nyt.": "gudefortælling",
   "Alle vikinger var vilde krigere.": "misforståelse",
   "en næsten hel hjelm af jern": "fund",
   "runer på en sten": "fund",
   "Frejas vogn bliver trukket af katte.": "gudefortælling",
   "Thor kører over himlen, så det tordner.": "gudefortælling",
   "Vikinger havde horn på hjelmen.": "misforståelse",
   "sølvmønter i en krukke": "fund",
   "Odin rider på en hest med otte ben.": "gudefortælling"
  }
 },
 "G3-236": {
  "match|Hvem hører det til? Træk streger.": {
   "to katte foran vognen #da3sx-xkatte": "Freja",
   "hammeren Mjølner #da1-ozz-mjolner": "Thor",
   "ravnene Hugin og Munin #da1-ozz-ravner": "Odin"
  },
  "sort|Hvem er det? Sæt kryds.": {
   "rider på en hest med otte ben": "Odin",
   "laver torden": "Thor",
   "bor i Folkvang": "Freja",
   "er gudinde for kærlighed": "Freja",
   "kæmper mod jætter": "Thor",
   "gav sit ene øje for at blive klog": "Odin",
   "sidder i Valhal": "Odin",
   "er gift med Frigg": "Odin",
   "ejer et smukt smykke": "Freja",
   "kører med to bukke": "Thor"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Fredag har navn efter Frigg.": "rigtigt",
   "Folk fortalte om guderne længe før bøgerne.": "rigtigt",
   "Onsdag har navn efter Odin.": "rigtigt",
   "Thors hammer er lavet af træ.": "forkert",
   "Lørdag har navn efter Loke.": "forkert",
   "Torsdag har navn efter Thor.": "rigtigt",
   "Søndag har navn efter Thor.": "forkert",
   "Guderne boede i Rom.": "forkert",
   "De nordiske guder kom fra Egypten.": "forkert"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvorfor undrede Trym sig?": "Bruden spiste så meget.~Bruden kom for sent./Bruden var for lille.",
   "Hvem havde taget hammeren?": "jætten Trym~gudinden Freja/ravnen Hugin",
   "Hvorfor klædte Thor sig ud?": "for at få hammeren igen~for at gifte sig/for at komme gratis med til fest",
   "Hvor lagde Trym hammeren?": "i brudens skød~på taget/under bordet",
   "Hvad svarede Freja, da Trym ville giftes?": "nej~ja/måske"
  },
  "match|Hvad hører sammen? Træk streger.": {
   "Ugens fjerde dag hedder torsdag.": "Dagen har navn efter Thor.",
   "En kriger falder i kamp.": "Han kommer til Valhal.",
   "Noget går galt i Asgård.": "Loke har lavet numre.",
   "Det tordner og lyner.": "Thor svinger sin hammer.",
   "Odin ved alt.": "Ravnene flyver ud og fortæller."
  }
 },
 "G3-242": {
  "fill|Læs, og skriv navnet.": {
   "kongen, der lod stenen rejse": "Harald",
   "kongens far": "Gorm",
   "kongens mor": "Thyra",
   "det folk, der blev kristent": "danskerne"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvilke to lande nævner den store sten?": "Danmark og Norge~Danmark og Island/Sverige og Norge",
   "Hvorfor står stenene i glasmontrer?": "Vejret slider på dem.~De er lavet af glas./De skal holdes varme.",
   "Hvad siger Harald om danskerne?": "Han gjorde dem kristne.~Han gjorde dem rige./Han lærte dem at sejle.",
   "Hvem er den store sten rejst for?": "Haralds far og mor~Haralds børn/Haralds heste",
   "Hvad er skrevet i stenen?": "runer~noder/tal"
  },
  "sort|Hvilken sten er det? Sæt ring om.": {
   "Den nævner både far og mor.": "den store",
   "Den nævner ikke Harald.": "den lille",
   "Kong Harald lod den rejse.": "den store",
   "Kong Gorm lod den rejse.": "den lille",
   "Den er ældst.": "den lille",
   "En mand har rejst den for sin hustru.": "den lille",
   "Der er et dyr på den.": "den store",
   "Den fortæller, at danskerne blev kristne.": "den store",
   "Den kalder Thyra »Danmarks prydelse«.": "den lille",
   "Den nævner Norge.": "den store"
  },
  "ask|Hvad er skrevet i stenen?": {
   "": "runer~noder/tal"
  },
  "ask|Hvad siger Harald om danskerne?": {
   "": "Han gjorde dem kristne.~Han gjorde dem rige./Han lærte dem at sejle."
  },
  "ask|Hvem er den store sten rejst for?": {
   "": "Haralds far og mor~Haralds børn/Haralds heste"
  },
  "ask|Hvorfor står stenene i glasmontrer?": {
   "": "Vejret slider på dem.~De er lavet af glas./De skal holdes varme."
  },
  "ask|Hvilke to lande nævner den store sten?": {
   "": "Danmark og Norge~Danmark og Island/Sverige og Norge"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Danmarks navn står på begge sten.": "rigtigt",
   "Stenene er over 1000 år gamle.": "rigtigt",
   "Stenene er støbt i beton.": "forkert",
   "Thyra lod begge sten rejse.": "forkert",
   "Harald var søn af Gorm.": "rigtigt",
   "Stenene står i Jelling i Jylland.": "rigtigt",
   "Der er et stort dyr på den store sten.": "rigtigt",
   "Gorm var søn af Harald.": "forkert",
   "Stenene er skrevet med vores alfabet.": "forkert",
   "Den store sten er rejst for en hest.": "forkert"
  }
 },
 "G3-626": {
  "sort|Hvornår gjorde man det? Sæt kryds.": {
   "hente vand ved pumpen": "i 1925",
   "lege tagfat": "begge",
   "fyre med tørv i ovnen": "i 1925",
   "gå på lokum i gården": "i 1925",
   "sende en besked fra telefonen": "i dag",
   "varme mad i mikrobølgeovnen": "i dag",
   "gå i skole": "begge",
   "se film på en tablet": "i dag",
   "dække bord": "begge",
   "synge en sang": "begge",
   "sætte tallerkener i opvaskemaskinen": "i dag",
   "læse ved en petroleumslampe": "i 1925",
   "spise havregrød": "begge"
  },
  "match|Hvad bruger mange i dag i stedet? Træk streger.": {
   "vaskebræt #da3sx-v3pyykkilauta": "tromle, der drejer rundt med strøm",
   "kaffemølle #da3sx-v3kahvimylly": "færdigt pulver i en pose",
   "petroleumslampe #da3sx-v3petroolilamppu": "lys fra en kontakt på væggen",
   "stor radio #da3sx-xradio": "musik på mobilen",
   "brev #da1-ox3-k-brev": "besked på telefonen"
  },
  "ask|Hvor hører Ellen radio?": {
   "": "hos naboen~i sin egen seng/i skolen"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Man købte frosne pizzaer.": "forkert",
   "Alle hjem havde køleskab.": "forkert",
   "Alle i familien hjalp til med arbejdet.": "rigtigt",
   "Radioen var ny i 1925.": "rigtigt",
   "Børn sendte sms’er til hinanden.": "forkert",
   "Børn lærte at synge i skolen.": "rigtigt",
   "Toilettet lå tit i gården.": "rigtigt",
   "Alle børn havde deres eget værelse.": "forkert",
   "De fleste havde fjernsyn.": "forkert",
   "Mange familier boede i små lejligheder.": "rigtigt"
  },
  "ask|Hvad laver Karl om søndagen?": {
   "": "Han fisker.~Han går i skole./Han luger roer."
  },
  "ask|Hvor bor Inga?": {
   "": "på et kammer hos familien~hjemme på gården/på et hotel i byen"
  },
  "ask|Hvad gør Svend med sine penge?": {
   "": "Han giver dem til sin mor.~Han gemmer dem i sengen./Han køber en bold."
  },
  "ask|Hvor henter Gudrun vand?": {
   "": "i gården~i badeværelset/i åen"
  }
 },
 "G3-194": {
  "tf|Sagde loven det? Sæt ring om.": {
   "Alle børn skulle lære engelsk.": "forkert",
   "Børn skulle lære at læse og skrive.": "rigtigt",
   "Børn sang i skolen.": "rigtigt",
   "Loven gjaldt alle børn, både piger og drenge.": "rigtigt",
   "Forældre kunne få en bøde.": "rigtigt",
   "Man måtte ikke blive hjemme, når man var syg.": "forkert",
   "Kun rige børn måtte komme i skole.": "forkert",
   "Børn skulle gå i skole hver søndag.": "forkert",
   "Kun drenge skulle lære at læse.": "forkert",
   "Børn skulle undervises i syv år.": "rigtigt",
   "Børn på landet gik kun i skole hver anden dag.": "rigtigt",
   "Skolen varede i to år.": "forkert"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvor mange rum er der til børnene?": "ét~fem/ti",
   "Hvad laver Karen, når hun ikke er i skole?": "Hun passer gæs.~Hun leger i byen./Hun sover.",
   "Hvornår er Peder færdig med skolen?": "når han bliver konfirmeret~når han fylder tyve/når han kan svømme",
   "Hvad skriver Peder på?": "en tavle~en computer/et bord",
   "Hvornår får far en bøde?": "når Karen bliver væk uden grund~når Karen er syg/når Karen kommer for tidligt",
   "Hvad laver Peder, når han ikke er i skole?": "Han hjælper med at pløje.~Han læser avis./Han spiller fodbold."
  },
  "table|Sammenlign. Skriv, hvordan det er i din skole.": {
   "dage · i din skole": "mandag til fredag",
   "når man blev væk · i din skole": "forældrene giver besked"
  },
  "tf|Brug skemaet. Er det rigtigt eller forkert? Sæt ring om.": {
   "Engelsk var et fag.": "forkert",
   "Læreren fik en bøde, når et barn var væk.": "forkert",
   "Børn på landet gik kun i skole hver anden dag.": "rigtigt",
   "Religion var et fag.": "rigtigt",
   "Børn skulle lære at læse og skrive.": "rigtigt",
   "Man fik en bøde for at synge.": "forkert",
   "Børn gik i skole hver dag.": "forkert",
   "Forældre kunne få en bøde.": "rigtigt",
   "Børn lærte kun at regne.": "forkert",
   "Idræt var et fag.": "forkert",
   "Regning var et fag.": "rigtigt",
   "Børn sang i skolen.": "rigtigt"
  }
 },
 "G3-079": {
  "ask|Hvorfor hoster Otto?": {
   "": "Luften er fuld af støv.~Han har drukket koldt vand./Han har løbet for hurtigt."
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "I 1913 blev fabriksarbejde forbudt for skolebørn.": "rigtigt",
   "Loven sagde, at børn skulle arbejde.": "forkert",
   "Der er stadig børn i verden, der arbejder.": "rigtigt",
   "Mange børn arbejdede i tobaksfabrikker.": "rigtigt",
   "Loven gjaldt kun fabrikker og ikke arbejde på landet.": "rigtigt",
   "Efter 1873 arbejdede ingen børn mere.": "forkert",
   "Børn måtte arbejde 12 timer om dagen efter loven.": "forkert",
   "Kun drenge arbejdede i fabrikker.": "forkert",
   "Børn fik mindre i løn end voksne.": "rigtigt",
   "Loven kom, før der fandtes fabrikker.": "forkert",
   "Fabrikkerne larmede og støvede.": "rigtigt",
   "Loven forbød fabriksarbejde for børn under 10 år.": "rigtigt"
  },
  "ask|Hvad gør Marie, når en tråd knækker?": {
   "": "Hun binder den.~Hun går hjem./Hun køber en ny."
  },
  "ask|Hvorfor falder Jens i søvn?": {
   "": "Han har arbejdet hele dagen.~Han har spist for meget til frokost./Skolen er kedelig."
  },
  "ask|Hvorfor skynder Anna sig?": {
   "": "Hun får løn for hver æske.~Hun er bange for mørket./Hun vil hjem og lege."
  },
  "ask|Hvorfor arbejder Søren?": {
   "": "Familien mangler penge.~Han vil have en cykel./Skolen er lukket."
  },
  "sort|Er det lovligt efter 1873? Sæt ring om.": {
   "Hans er 12 år og arbejder 9 timer om dagen i en fabrik.": "nej",
   "Kirstine er 13 år og arbejder 6 timer om dagen i en fabrik.": "ja",
   "Niels er 7 år og arbejder 3 timer om dagen i en fabrik.": "nej",
   "Sofie er 11 år og arbejder 5 timer om dagen i en fabrik.": "ja",
   "Emil er 11 år og arbejder 6 timer om dagen i en fabrik.": "ja",
   "Viggo er 12 år og arbejder 8 timer om dagen i en fabrik.": "nej",
   "Aksel er 8 år og arbejder 5 timer om dagen i en fabrik.": "nej",
   "Dagmar er 14 år og arbejder 6 timer om dagen i en fabrik.": "ja",
   "Olga er 9 år og arbejder 4 timer om dagen i en fabrik.": "nej",
   "Laura er 10 år og arbejder 5 timer om dagen i en fabrik.": "ja"
  }
 },
 "G3-426": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Vaskedag var en slags fest med gaver.": "forkert",
   "Det var mest kvinder og piger, der vaskede.": "rigtigt",
   "Man gnubbede pletter på et vaskebræt.": "rigtigt",
   "Vaskedag tog mindst en hel dag.": "rigtigt",
   "Mange fik vaskemaskine efter 1950.": "rigtigt",
   "Alle havde vaskemaskine i 1850.": "forkert",
   "Man vaskede tøj hver time.": "forkert",
   "Vaskebrættet kørte på strøm.": "forkert",
   "Tøjet blev tørret i mikrobølgeovnen.": "forkert",
   "Vandet blev varmet i en gruekedel.": "rigtigt"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvorfor er det godt at fylde maskinen helt?": "Man sparer vand og strøm.~Maskinen bliver gladere./Tøjet bliver tungere.",
   "Hvad skulle man bruge til gruekedlen?": "brænde og vand~is, salt og en stor ske/strøm og sæbe",
   "Hvorfor vaskede man ikke hver dag?": "Det var for meget arbejde.~Der var for få klemmer i byen./Tøjet var for dyrt.",
   "Hvad gør maskinen på én gang?": "vasker, skyller og slynger~køber, sælger og bytter/syr, stryger og folder",
   "Hvem fik mest tid, da maskinen kom?": "kvinder og piger~bønder, smede og fiskere/hunde og katte"
  },
  "match|Hvad gør vi i dag i stedet? Træk streger.": {
   "koge vand i gruekedlen": "vælge 40 eller 60 grader",
   "gnubbe på vaskebrættet": "tromlen drejer rundt",
   "bære vand fra pumpen": "åbne for hanen",
   "rulle lagner på en tung rulle": "stryge med et varmt strygejern",
   "vride tøjet med hænderne": "maskinen slynger"
  }
 },
 "G3-736": {
  "match|Hvad brugte man før? Træk streger.": {
   "telefon #da1-ozn-telefon1876": "et brev eller et bud",
   "køleskab": "en kold kælder",
   "cykel #niederrad": "at gå",
   "elektrisk lampe #hehkulamppu": "stearinlys og petroleumslampe",
   "vaskemaskine #da3sx-v3vanha-pesukone": "balje, bræt og sæbe"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad kom først?": "telefonen~computeren/fjernsynet",
   "Hvad kom sidst?": "mobiltelefonen~cyklen/radioen",
   "Hvad kom efter radioen?": "fjernsynet~cyklen/dampmaskinen",
   "Hvad kom før flyvemaskinen?": "cyklen~internettet/mobilen",
   "Hvilken af de tre er ældst?": "vaskebrættet~mobiltelefonen/vaskemaskinen"
  },
  "fill|Regn, og skriv.": {
   "Hvor mange år efter telefonen begyndte Statsradiofonien?": "49 år",
   "Hvor mange år efter radioen kom tv?": "26 år",
   "Hvor mange år efter telefonen kom tv?": "75 år"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Alle opfindelser er lavet af ét menneske.": "forkert",
   "Mobilen kom før telefonen med ledning.": "forkert",
   "Elektrisk lys kom før radioen.": "rigtigt",
   "Et køleskab holder maden frisk længere.": "rigtigt",
   "Fjernsynet er ældre end stearinlyset.": "forkert",
   "Mange mennesker har forbedret de samme opfindelser.": "rigtigt",
   "Telefonen er ældre end radioen.": "rigtigt",
   "Cyklen kører på benzin.": "forkert",
   "Vikingerne havde elektrisk lys.": "forkert",
   "Radioen kom før fjernsynet.": "rigtigt"
  },
  "fill|Skriv svaret.": {
   "Hvor langt fløj han?": "42 meter",
   "Hvad fik strømmen til at dreje?": "en kompasnål",
   "Hvem satte ledningerne sammen?": "telefondamer",
   "Hvor stod mælken før?": "i en kold kælder",
   "Hvad blev lettere med den nye cykel?": "at styre"
  }
 },
 "G3-041": {
  "pick|Hvorfor rejste de? Sæt tre krydser.": {
   "De kunne få deres egen jord.": "JA",
   "Alle fik et slot.": "nej",
   "Lønnen var højere.": "JA",
   "Venner var rejst i forvejen.": "JA",
   "De ville nå hjem til middag.": "nej",
   "Der var arbejde at få.": "JA",
   "Der var for meget jord i Danmark.": "nej",
   "De ville undgå at tale engelsk.": "nej"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Mange af dem kom fra landet.": "rigtigt",
   "Breve tog lang tid om at nå frem.": "rigtigt",
   "Ikke alle blev i Amerika.": "rigtigt",
   "Ingen skrev breve hjem.": "forkert",
   "Mange fløj til Amerika.": "forkert",
   "Alle danskere talte engelsk i forvejen.": "forkert",
   "Turen tog en time.": "forkert",
   "Mange rejste for at holde ferie.": "forkert",
   "Mange søgte arbejde og jord.": "rigtigt",
   "Næsten 336.000 danskere rejste til USA fra 1820 til 1930.": "rigtigt"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad savner Kristine?": "æblegrød og klokker~havet/prærien",
   "Hvor arbejder Rasmus?": "på et mejeri~i en skole/på et skib",
   "Hvad er Laurits bange for?": "at glemme dansk~at falde i åen/at møde en bjørn",
   "Hvad laver hun hele dagen?": "Hun syr skjorter.~Hun bygger huse./Hun går i kirke.",
   "Hvem hjalp familien?": "naboerne~Peter/kongen hjemme i Danmark",
   "Hvad er godt i det nye land?": "jorden~bølgerne/naboen",
   "Hvad vil Rasmus sende?": "penge til en billet~en ost/et billede",
   "Hvem bygger huset?": "far~bedstefar/læreren",
   "Hvad håber Johanne på?": "sin egen butik~et højere hus/et større skib",
   "Hvordan taler de sammen?": "med hænderne~med breve/på dansk"
  },
  "match|Hvad hører sammen? Træk streger.": {
   "Der var langt hjem, …": "så de skrev breve.",
   "Der var arbejde, …": "så man kunne tjene penge.",
   "Skibet sejlede længe, …": "og mange blev søsyge.",
   "De talte et andet sprog, …": "og det var svært at forstå."
  },
  "table|Giv to grunde til hver side.": {
   "række 1 · Vi rejser, fordi …": "vi kan få jord og arbejde",
   "række 1 · Vi bliver, fordi …": "vi kender sproget og har venner her",
   "række 2 · Vi rejser, fordi …": "min onkel har skrevet, at lønnen er god",
   "række 2 · Vi bliver, fordi …": "bedstemor er gammel"
  }
 },
 "G3-078": {
  "match|Hvad fortæller billedet? Træk streger.": {
   "sukkermærker #da3sx-xmaerker": "Alle fik den samme lille del.",
   "radio #da3sx-xradio": "Man lyttede efter nyt.",
   "mørke gardiner #da3sx-xmoerklaegning": "Ingen fly skulle se lys.",
   "båd om natten #da3sx-xbaadnat": "Mennesker flygtede til Sverige.",
   "lys i vinduet #da3sx-xlysvindue": "Krigen var slut i Danmark."
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Tyske soldater gik i de danske gader.": "rigtigt",
   "Besættelsen varede i hundrede år.": "forkert",
   "Krigen begyndte i vikingetiden.": "forkert",
   "Danmark var ikke et frit land i de år.": "rigtigt",
   "Børn så nyheder på internettet.": "forkert",
   "I dag tænder mange lys den 4. maj for at huske.": "rigtigt",
   "Kaffe og smør blev rationeret.": "rigtigt",
   "Mange blev hjulpet til Sverige i 1943.": "rigtigt",
   "Vinduerne blev dækket om aftenen.": "rigtigt",
   "Danmark besatte Tyskland.": "forkert",
   "Besættelsen begyndte midt om sommeren.": "forkert",
   "Beskeden om friheden kom i radioen.": "rigtigt",
   "Både sukker og kaffe blev rationeret.": "rigtigt",
   "Besættelsen varede fra 1940 til 1945.": "rigtigt"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad smager grøden af?": "æbler~kanel/sukker",
   "Hvorfor er gardinet sort?": "Lyset må ikke ses udefra.~Mor kan godt lide sort./Solen er for skarp.",
   "Hvorfor siger onkel ikke noget?": "Det er farligt, hvis nogen hører det.~Han er sur på Bent./Han har glemt sit navn.",
   "Hvor er familien nok kommet hen?": "til Sverige~til Tyskland/til skolen",
   "Hvad skal Inger bruge ud over penge?": "mærker~en billet/et pas",
   "Hvad køber Inger?": "smør~bøger/sko",
   "Hvorfor græder folk?": "De er lettede og glade.~De har slået sig./De vil have gardinet igen.",
   "Hvor kommer nyheden fra?": "radioen~avisen/skolen",
   "Hvorfor er kun én lampe tændt?": "De skal spare på strømmen.~Lampen er meget fin./Lis er bange for lys.",
   "Hvad er frakken lavet af?": "et tæppe~læder/papir"
  },
  "table|Skriv i de tomme ruder.": {
   "række 1 · Hvad kan der ske? @Fiskeren sejler folk til Sverige om natten. Det er i oktober 1943.": "Han kan miste sin båd og blive taget.",
   "række 1 · Hvorfor gør man det alligevel? @Fiskeren sejler folk til Sverige om natten. Det er i oktober 1943.": "Han synes, at det er rigtigt at hjælpe.",
   "række 1 · Hvad kan der ske? @Sygeplejersken gemmer en familie på hospitalet. Det er i oktober 1943.": "Hun kan miste sit arbejde og blive taget.",
   "række 1 · Hvorfor gør man det alligevel? @Sygeplejersken gemmer en familie på hospitalet. Det er i oktober 1943.": "Hun vil redde dem.",
   "række 1 · Hvad kan der ske? @Læreren gemmer en elev i sit hus. Det er i oktober 1943.": "Han kan blive opdaget.",
   "række 1 · Hvorfor gør man det alligevel? @Læreren gemmer en elev i sit hus. Det er i oktober 1943.": "Han holder af eleven og ved, at der er fare.",
   "række 1 · Hvad kan der ske? @Naboen passer lejligheden, til familien kommer hjem. Det er i oktober 1943.": "Nogen kan spørge, hvor familien er.",
   "række 1 · Hvorfor gør man det alligevel? @Naboen passer lejligheden, til familien kommer hjem. Det er i oktober 1943.": "Hun vil, at de har et hjem igen.",
   "række 1 · Hvad kan der ske? @Taxachaufføren kører en familie til kysten uden at tage penge. Det er i oktober ": "Han kan blive stoppet på vejen.",
   "række 1 · Hvorfor gør man det alligevel? @Taxachaufføren kører en familie til kysten uden at tage penge. Det er i oktober ": "Han vil gøre det rigtige."
  }
 },
 "G2-015": {
  "match|Hvordan bruger man historien? Træk streger.": {
   "et vejnavn #da3sx-xg-grundtvig": "Man giver et navn.",
   "farfars historie": "Man fortæller.",
   "lys den 4. maj #da3sx-xlysvindue": "Man mindes noget.",
   "en gammel sten bag glas #da3sx-xjellingstor": "Man viser noget frem."
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvilken aften handler det om?": "den 4. maj~den 24. december/den 31. december",
   "Hvad sagde radioen den 4. maj 1945?": "at Danmark var frit~at det blev regnvejr/at krigen begyndte",
   "Hvor kom beskeden fra?": "London~Jelling/Ribe",
   "Hvorfor sætter mange lys i vinduet nu?": "for at huske~for at finde katten/for at spare strøm",
   "Hvad rev folk ned?": "de mørke gardiner~deres huse/træerne"
  },
  "letters|Hvilken måde er det? Skriv bogstavet.": {
   "Bedstemor viser sit bryllupsbillede.": "vise frem",
   "Moster læser op af gamle breve.": "fortælle",
   "Byen har en gammel mølle åben for gæster.": "vise frem",
   "Vi lægger blomster på en grav.": "mindes",
   "En pige får sin oldemors navn.": "give navn",
   "Vi tænder lys den 4. maj.": "mindes",
   "En skole hedder Grundtvigskolen.": "give navn",
   "Klassen holder et minuts stilhed.": "mindes",
   "Museet udstiller en hjelm.": "vise frem",
   "En færge får navn efter en dronning.": "give navn",
   "Læreren læser et gammelt sagn højt.": "fortælle",
   "Farfar siger: »Vi gik også i skole om lørdagen.«": "fortælle"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Historikere tror ikke bare på alt. De undersøger, om det passer.": "rigtigt",
   "Kun kendte mennesker har en historie.": "forkert",
   "En god fortælling er altid helt sand.": "forkert",
   "Man må ikke tvivle på en gammel fortælling.": "forkert",
   "De fleste familier havde masser af stearinlys i 1945.": "forkert",
   "Lysskikken blev almindelig året efter, i 1946.": "rigtigt",
   "Et gadenavn kan være en måde at huske på.": "rigtigt",
   "En fortælling kan ændre sig, når den bliver fortalt mange gange.": "rigtigt",
   "Kun museer må bruge historien.": "forkert",
   "Ikke alle familier husker det samme.": "rigtigt"
  }
 },
 "G3-201": {
  "match|Hvad fortæller skiltet? Træk streger.": {
   "Skolegade #da3sx-xg-skole": "Her lå byens skole.",
   "Grundtvigsvej #da3sx-xg-grundtvig": "Vejen har navn efter en digter.",
   "Havnegade #da3sx-xg-havn": "Gaden førte ned til skibene.",
   "Smedegade #da3sx-xg-smede": "Her boede smedene.",
   "Møllevej #da3sx-xg-moelle": "Vejen gik til møllen."
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvem fik kong Gorm lavet stenen for? #da3sx-xjellinglille": "sin hustru Thyra~sin hest/sin smed",
   "Hvad husker stenen? #da3sx-xmindesten": "genforeningen i 1920~en skoleferie/en stor kagefest",
   "Hvad har vejen navn efter? #da3sx-xg-inge": "en person~en årstid/et dyr",
   "Hvad husker stenen? #gravsten": "et menneske, der er død~nogen, der har fødselsdag/nogen, der har vundet",
   "Hvem fortæller den lille plade i fortovet om? #da3sx-xsnublesten": "et menneske, som boede her~en hund, der løb væk og kom igen/en tabt mønt",
   "Hvem lægger stenene?": "en kunstner~en bager/en buschauffør",
   "Hvad betyder det at »snuble med hovedet«?": "Man stopper op og tænker.~Man løber hurtigt./Man slår sit hoved.",
   "Hvad står der på stenen?": "et navn~en pris/en vits",
   "Hvor ligger en snublesten?": "foran et hus~i en park med dyr/på et museum",
   "Hvad er pladen lavet af?": "messing~glas/træ"
  },
  "sort|Hvad har gaden navn efter? Sæt kryds.": {
   "Bøgevej": "natur",
   "Rebslagervej": "arbejde",
   "Dronning Margrethes Vej": "person",
   "Egevænget": "natur",
   "Niels Bohrs Vej": "person",
   "Fiskergade": "arbejde",
   "Lærkevej": "natur",
   "H.C. Andersens Gade": "person",
   "Grundtvigsvej": "person",
   "Bakkegade": "natur",
   "Garvergade": "arbejde",
   "Bagerstræde": "arbejde",
   "Åstræde": "natur",
   "Smedegade": "arbejde",
   "Inge Lehmanns Vej": "person"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Kommunen bestemmer, hvad en ny vej skal hedde.": "rigtigt",
   "Et gadenavn kan fortælle om et gammelt arbejde.": "rigtigt",
   "Et gadenavn kan ikke blive ændret.": "forkert",
   "Smedegade er opkaldt efter en blomst.": "forkert",
   "Alle gadenavne er over tusind år gamle.": "forkert",
   "Nogle gader har navn efter personer.": "rigtigt",
   "En mindesten er sat for at huske noget.": "rigtigt",
   "Alle Skolegader har stadig en skole.": "forkert",
   "Fiskergade er opkaldt efter et arbejde.": "rigtigt",
   "En mindesten er et trafikskilt.": "forkert"
  }
 },
 "G3-010": {
  "sort|Hvor ser du det? Sæt ring om.": {
   "gadelampe": "B",
   "pizzeria": "B",
   "vandpumpe": "A",
   "cykel": "B",
   "bil": "B",
   "hest og vogn": "A",
   "smed": "A",
   "jordvej uden asfalt": "A"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Hesten er væk på det nye billede.": "rigtigt",
   "Smeden har fået en større port.": "forkert",
   "Pumpen står der stadig.": "forkert",
   "Smeden er blevet til et pizzeria.": "rigtigt",
   "Der er kommet en lampe.": "rigtigt",
   "Kirken er blevet revet ned.": "forkert",
   "Husene er flyttet til en anden gade.": "forkert",
   "Tårnets grå tag er blevet grønt.": "rigtigt",
   "Kirken står det samme sted.": "rigtigt",
   "Der er flere heste i dag.": "forkert"
  },
  "table|Hvad er kommet i stedet? Kig på billede B, og skriv.": {
   "smedens port · på billede B": "et vindue med ordet PIZZA",
   "pumpen · på billede B": "en cykel og en lampe",
   "hesten med vogn · på billede B": "en bil",
   "jorden på torvet · på billede B": "grå asfalt",
   "tårnets grå tag · på billede B": "et grønt tag"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad er i baggrunden på begge billeder?": "huse og en kirke~en hest/en skov og en stor sø",
   "Hvorfor er pumpen væk i dag?": "Folk får vand fra hanen.~Alt vandet i jorden er brugt op./Hesten tog den.",
   "Hvorfor er der en lampe i dag?": "Gaden har fået elektrisk lys.~Lampen varmer hele gaden op./Solen er blevet svagere.",
   "Hvordan kan man se, at det er det samme sted?": "på kirken og husene~på barnet/på bilen",
   "Hvad er i forgrunden på billede A?": "en kvinde og en pumpe~en stor kirke med et tårn/skyer"
  },
  "ask|Hvad er i forgrunden på billede A?": {
   "": "en kvinde og en pumpe~en stor kirke med et tårn/skyer"
  },
  "ask|Hvad er i baggrunden på begge billeder?": {
   "": "huse og en kirke~en hest/en skov og en stor sø"
  }
 },
 "G3-009": {
  "sort|Hvordan er billedet taget? Sæt kryds.": {
   "billede 2": "langt fra",
   "billede 4": "langt fra",
   "billede 1": "tæt på",
   "billede 3": "oppefra"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Man skal altid klatre højt op for at fotografere oppefra.": "forkert",
   "Et foto er bedst, når kameraet ryster.": "forkert",
   "Et billede taget langt fra viser en myg.": "forkert",
   "Langt fra kan man se stedet omkring.": "rigtigt",
   "Man må dele et billede af en ven uden at spørge.": "forkert",
   "Et nærbillede viser hele byen.": "forkert",
   "Man spørger, før man fotograferer et menneske.": "rigtigt",
   "Oppefra kan man se en form tydeligt.": "rigtigt",
   "Et nærbillede viser små detaljer.": "rigtigt",
   "En kort tekst hjælper den, der ser billedet.": "rigtigt"
  },
  "sort|Hvordan ser man det bedst? Sæt kryds.": {
   "en bro over en å": "langt fra",
   "en mølle på en mark": "langt fra",
   "bogstaverne på en gravsten": "tæt på",
   "mønsteret i en brolagt gård": "oppefra",
   "formen på en rund brønd": "oppefra",
   "alle tingene på et bord": "oppefra",
   "rust på en nøgle": "tæt på",
   "torvet med alle husene": "langt fra",
   "en stjerne lagt af sten på jorden": "oppefra",
   "hele kirken og bakken bag den": "langt fra",
   "mærket efter en hammer": "tæt på",
   "mosset på en gammel sten": "tæt på"
  }
 },
 "G3-243": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Grundloven gælder for hele verden.": "forkert",
   "Man skal være 18 år for at stemme til Folketinget.": "rigtigt",
   "Grundloven er over 150 år gammel.": "rigtigt",
   "Den 5. juni er grundlovsdag.": "rigtigt",
   "Alle danskere måtte stemme i 1849.": "forkert",
   "Kong Frederik 7. skrev under på grundloven.": "rigtigt",
   "Vikingerne havde også en grundlov.": "forkert",
   "Danmark har ikke en grundlov i dag.": "forkert",
   "I dag må både kvinder og mænd stemme.": "rigtigt",
   "Grundloven er skrevet af vikingerne.": "forkert",
   "Kvinder måtte stemme fra 1849.": "forkert",
   "Grundloven er fra 1849.": "rigtigt",
   "Før grundloven bestemte kongen alene.": "rigtigt",
   "I dag bestemmer kongen alene.": "forkert",
   "Børn måtte stemme i 1849.": "forkert"
  },
  "sort|Måtte personen stemme i 1849? Sæt ring om.": {
   "Bager Møller, mand på 41 år med eget hus": "ja",
   "Møller Juhl, mand på 60 år med eget hjem": "ja",
   "Maren, kvinde på 40 år": "nej",
   "Købmand Lund, mand på 38 år med eget hus": "ja",
   "Gårdejer Hansen, mand på 45 år med egen gård": "ja",
   "Peter, dreng på 12 år": "nej",
   "Smed Olsen, mand på 50 år med eget hjem": "ja",
   "Kirsten, enke med egen gård": "nej",
   "Jens, tjenestekarl hos en bonde": "nej",
   "Søren, mand på 22 år": "nej",
   "Sofie, tjenestepige i byen": "nej"
  },
  "ask|Hvad kunne folk nu vælge?": {
   "": "dem, der laver lovene~kongens navn/vejret"
  },
  "ask|Hvem kunne ikke stemme i 1849?": {
   "": "kvinder~gårdejere/købmænd med eget hus"
  },
  "ask|Hvem skrev under på grundloven?": {
   "": "Frederik 7.~Christian 4./Harald Blåtand"
  },
  "ask|Hvor gammel skulle man mindst være i 1849?": {
   "": "30 år~10 år/90 år"
  },
  "ask|Hvem bestemte før 1849?": {
   "": "kongen alene~alle voksne/børnene"
  }
 },
 "G3-037": {
  "match|Hvem gør hvad? Træk streger.": {
   "regeringen": "leder landet fra dag til dag",
   "vælgerne": "sætter kryds på en stemmeseddel",
   "Folketinget": "taler om nye love og stemmer",
   "statsministeren": "er leder af regeringen",
   "kongen": "skriver under på lovene"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Folketinget er en skole for voksne.": "forkert",
   "Børn på ti år kan stemme til Folketinget.": "forkert",
   "Regeringen har kun ét medlem.": "forkert",
   "Danmark har både en konge og et folketing.": "rigtigt",
   "Der er valg mindst hvert fjerde år.": "rigtigt",
   "Folketinget holder til på Christiansborg.": "rigtigt",
   "Der er valg hver uge.": "forkert",
   "I Danmark kan alle voksne statsborgere stemme.": "rigtigt",
   "Folketinget har 179 medlemmer.": "rigtigt"
  },
  "sort|Hvem passer det på? Sæt kryds.": {
   "skriver under på lovene": "kongen",
   "vedtager love": "Folketinget",
   "sørger for, at lovene bliver fulgt": "regeringen",
   "arver sin plads": "kongen",
   "har 179 medlemmer": "Folketinget",
   "har en statsminister": "regeringen",
   "taler om et lovforslag tre gange": "Folketinget",
   "består af ministre": "regeringen",
   "bor på et slot": "kongen",
   "bliver valgt af vælgerne": "Folketinget"
  },
  "ask|Hvad er en minister med i?": {
   "": "regeringen~elevrådet/kongehuset"
  },
  "ask|Hvad gør kongen med en ny lov?": {
   "": "Han skriver under på den.~Han gemmer den./Han skriver den om."
  },
  "ask|Hvor holder Folketinget til?": {
   "": "på Christiansborg~på Kronborg i Helsingør/på Rådhuspladsen"
  },
  "ask|Hvordan bliver medlemmerne valgt?": {
   "": "Vælgerne sætter kryds.~De trækker lod./Kongen peger dem ud."
  },
  "ask|Hvor mange sidder i Folketinget?": {
   "": "179~17/1790"
  }
 },
 "G3-415": {
  "sort|Bestemmer byrådet det? Sæt ring om.": {
   "om skolen skal have et nyt tag": "ja",
   "hvor mange børnehaver der er": "ja",
   "hvem der vinder i fodbold": "nej",
   "hvor mange soldater landet har": "nej",
   "hvor der skal være en cykelsti": "ja",
   "hvad Danmarks flag skal ligne": "nej",
   "hvordan vejret bliver": "nej",
   "om der skal bygges en ny legeplads": "ja",
   "hvem der skal være konge": "nej",
   "hvornår biblioteket har åbent": "ja",
   "om parken skal have flere bænke": "ja",
   "hvad du skal have på": "nej"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad passer kommunen?": "skoler og stier~kongens slotte og skibe/månen",
   "Hvem leder møderne i byrådet?": "borgmesteren~kongen/skolelederen",
   "Hvor mange kommuner er der i Danmark?": "98~9/980",
   "Hvem vælger byrådet?": "borgerne i kommunen~lærerne/ministrene",
   "Hvor tit er der valg til byrådet?": "hvert fjerde år~hver måned/hvert halve århundrede"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Byrådet må spørge, hvad noget koster.": "rigtigt",
   "Byrådet bliver valgt af borgerne.": "rigtigt",
   "Byrådet bestemmer over hele verden.": "forkert",
   "Byrådet vælger borgmesteren.": "rigtigt",
   "Byrådet laver landets love.": "forkert",
   "Alle må skrive til byrådet, også børn.": "rigtigt",
   "Et byråd stemmer, når det skal bestemme noget.": "rigtigt",
   "Byrådet kan gøre dig til konge.": "forkert",
   "Kommunen har penge til alt.": "forkert",
   "Borgmesteren bestemmer alting alene.": "forkert"
  }
 },
 "G3-709": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Mindretallet må ikke sige noget.": "forkert",
   "En stemmeseddel med to kryds tæller ikke med.": "rigtigt",
   "Den, der råber højest, vinder.": "forkert",
   "Man skal skrive sit navn på stemmesedlen.": "forkert",
   "Et kryds på stemmesedlen betyder ja til det, man vælger.": "rigtigt",
   "Ved en hemmelig afstemning kan ingen se, hvad du stemmer.": "rigtigt",
   "Man må gerne stemme noget andet end sin ven.": "rigtigt",
   "Læreren må ændre tallene bagefter.": "forkert",
   "Man må gerne kigge på andres stemmeseddel.": "forkert",
   "Man tæller stemmerne op, når alle har stemt.": "rigtigt"
  },
  "letters|Læs diagrammet, og skriv tallet.": {
   "Sild": "3",
   "Finn": "9",
   "skoven": "7",
   "stranden": "10",
   "museet": "5",
   "gys": "3",
   "dyrebog": "5",
   "rundbold": "3",
   "gemmeleg": "11",
   "tomat": "5",
   "kartoffel": "7"
  }
 },
 "G3-038": {
  "sort|Hvem betaler? Sæt ring om.": {
   "en pizza": "man selv",
   "en offentlig legeplads": "vi sammen",
   "en biografbillet": "man selv",
   "en ferie på hotel": "man selv",
   "brandvæsenet": "vi sammen",
   "et computerspil": "man selv",
   "sygehuset": "vi sammen",
   "en is": "man selv",
   "et par sko": "man selv",
   "biblioteket": "vi sammen",
   "vejen til byen": "vi sammen",
   "en ny bold": "man selv",
   "skolen": "vi sammen",
   "politiet": "vi sammen"
  },
  "match|Hvad hjælper skatten med? Træk streger.": {
   "Du vil læse en bog.": "Du låner den på biblioteket.",
   "Der er et stort hul i vejen.": "Et hold kommer med asfalt.",
   "Du brækker en arm.": "Lægen på sygehuset hjælper.",
   "Farmor er for gammel til at arbejde.": "Hun får folkepension.",
   "Huset brænder.": "Brandvæsenet rykker ud."
  },
  "fill|Skriv ting fra teksten.": {
   "Hvad betaler vi sammen? @Aya cykler ad cykelstien til skolen. Efter skole låner hun tre bøger på bibliote": "cykelstien, skolen og biblioteket",
   "Hvad betaler familien selv? @Aya cykler ad cykelstien til skolen. Efter skole låner hun tre bøger på bibliote": "isen",
   "Hvad betaler vi sammen? @Emil falder og slår sit knæ. Skadestuen renser såret. Bagefter kører de hjem på ": "skadestuen og vejen",
   "Hvad betaler familien selv? @Emil falder og slår sit knæ. Skadestuen renser såret. Bagefter kører de hjem på ": "pizzaen",
   "Hvad betaler vi sammen? @Bedstefar får folkepension hver måned. I dag tager han Liva med på legepladsen. ": "folkepensionen og legepladsen",
   "Hvad betaler familien selv? @Bedstefar får folkepension hver måned. I dag tager han Liva med på legepladsen. ": "bolden",
   "Hvad betaler vi sammen? @Der er røg i et køkken. Brandbilen kommer på seks minutter. Næste dag køber fami": "brandvæsenet",
   "Hvad betaler familien selv? @Der er røg i et køkken. Brandbilen kommer på seks minutter. Næste dag køber fami": "gryden",
   "Hvad betaler vi sammen? @Noah går i svømmehallen med klassen. Betjenten viser dem over vejen. Efter skole": "politiet, vejen og svømmehallen",
   "Hvad betaler familien selv? @Noah går i svømmehallen med klassen. Betjenten viser dem over vejen. Efter skole": "klistermærket"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Børn skal betale for at gå i folkeskole.": "forkert",
   "Skat går til ting, vi er fælles om.": "rigtigt",
   "Skolen bliver betalt af skat.": "rigtigt",
   "Skatten går til is og slik.": "forkert",
   "Man betaler selv sin biografbillet.": "rigtigt",
   "Skat er en slags gave til kongen.": "forkert",
   "Kun syge mennesker betaler til sygehuset.": "forkert",
   "Brandvæsenet kommer kun til dem, der betaler på stedet.": "forkert",
   "Virksomheder betaler også skat.": "rigtigt",
   "Biblioteket er for alle.": "rigtigt"
  }
 },
 "G3-898": {
  "match|Hvor kan du gå hen? Træk streger.": {
   "Du vil have noget op i luften, når det blæser.": "drageklubben",
   "Du vil synge sammen med andre.": "koret",
   "Du vil sove i telt og lave bål.": "spejderne",
   "Gården skal have nye blomster.": "beboerforeningen",
   "Du vil spille håndbold.": "sportsklubben"
  },
  "sort|Får personen løn, eller er det frivilligt? Sæt ring om.": {
   "En far hjælper spejderne på lejr.": "frivilligt",
   "En lærer underviser i 3.b.": "løn",
   "En kasserer sidder i et supermarked.": "løn",
   "Klassen samler affald på stranden.": "frivilligt",
   "Farmor strikker huer til børn i nød.": "frivilligt",
   "En kok laver mad på en restaurant.": "løn",
   "En buschauffør kører rute 12.": "løn",
   "Naboen besøger en ensom mand hver uge.": "frivilligt",
   "En læge arbejder på et sygehus.": "løn",
   "Moster træner et hold om lørdagen gratis.": "frivilligt"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Børn kan også hjælpe frivilligt.": "rigtigt",
   "En træner i en klub kan være frivillig.": "rigtigt",
   "Man bestemmer selv, om man vil være med i en forening.": "rigtigt",
   "En frivillig får høj løn.": "forkert",
   "Kun gamle mennesker må være frivillige.": "forkert",
   "En forening er det samme som en butik.": "forkert",
   "Alle skal være med i en forening.": "forkert",
   "En frivillig arbejder uden løn.": "rigtigt",
   "En forening holder møder.": "rigtigt",
   "Man skal være kendt for at hjælpe andre.": "forkert"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvorfor kommer Amal?": "Ove bor alene.~Ove er læge./Ove skal have nye møbler.",
   "Hvad får Amal for det?": "gode grin~en bil/penge",
   "Hvem træner han?": "piger på ni år~sin farfar/voksne mænd",
   "Hvorfor er Jonas træner?": "Han vil give noget tilbage.~Han kan lide regn./Han vil være rig og berømt en dag.",
   "Hvad sælger butikken?": "brugte ting~nye biler/varm mad",
   "Hvor går pengene hen?": "til mennesker i nød~til Grete/til en bank på månen",
   "Hvad gør Bilal om morgenen?": "Han tænder bål.~Han sover længe./Han tager hjem.",
   "Hvad kan Bilal ikke endnu?": "binde knob~lave havregrød/vågne tidligt",
   "Hvad lærte Line?": "naboernes navne~at bage brød/at køre bil",
   "Hvad gør naboerne?": "De gør gården pæn.~De bygger et hus./De holder skole."
  }
 },
 "G3-046": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Ansgar kom til Danmark med tog.": "forkert",
   "Harald Blåtand levede før stenalderen.": "forkert",
   "Nogle beholdt de gamle guder i lang tid.": "rigtigt",
   "Der er fundet kristne grave i Ribe.": "rigtigt",
   "Der gik over hundrede år fra Ansgar til Haralds dåb.": "rigtigt",
   "Alle blev kristne på den samme dag.": "forkert",
   "Ansgar kom for at fortælle om Jesus.": "rigtigt",
   "Odin var en kristen konge.": "forkert",
   "Harald Blåtand blev døbt.": "rigtigt",
   "Ansgar var munk.": "rigtigt",
   "Folk troede på Thor, før de blev kristne.": "rigtigt",
   "Ansgar rejste Jellingstenen.": "forkert",
   "Der blev bygget en kirke i Hedeby.": "rigtigt"
  },
  "sort|Ved vi det, eller fortæller man det? Sæt ring om.": {
   "Ansgar kom til Danmark i 826.": "vi ved",
   "Ansgar så i en drøm, hvad han skulle gøre.": "man fortæller",
   "Harald lod en stor sten rejse i Jelling.": "vi ved",
   "Kongen troede på Poppo på grund af jernet.": "man fortæller",
   "Poppo blev ikke brændt af jernet.": "man fortæller",
   "Der har været en kirke i Hedeby.": "vi ved",
   "På stenen står der noget om kristendom.": "vi ved",
   "I Ribe er der fundet kristne grave.": "vi ved",
   "Odin gav sit ene øje for at blive klog.": "man fortæller"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvorfor kom Ansgar til Danmark?": "for at fortælle om Jesus~for at finde guld/for at købe en hest til kejseren",
   "Hvem lod sig døbe?": "Harald Blåtand~Odin/Thor",
   "Hvad troede mange på før?": "Odin og Thor~Grundtvig/Luther",
   "Hvad bar Poppo i hånden?": "glødende jern~en fugl/et varmt brød",
   "Hvad var Ansgar?": "munk~kejser/smed"
  }
 },
 "G3-167": {
  "sort|Er det kirke A eller B? Sæt ring om.": {
   "Præsten har en gul kappe på.": "A",
   "Børn sidder på en bænk.": "B",
   "Figurer af helgener står på væggen.": "A",
   "Præsten står på en prædikestol.": "B",
   "Ingen har en bog i hånden.": "A",
   "En munk står i kirken.": "A",
   "Folk synger fra bøger.": "B",
   "Præsten har sort tøj på.": "B"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Der er ingen katolikker i Danmark i dag.": "forkert",
   "Efter 1536 talte præsten dansk i kirken.": "rigtigt",
   "Luther var tysk.": "rigtigt",
   "Efter 1536 lukkede alle kirker.": "forkert",
   "Før 1536 var Bibelen i kirken på dansk.": "forkert",
   "Luther levede i vikingetiden.": "forkert",
   "I 1550 kom hele Bibelen på dansk.": "rigtigt",
   "Ikke alle helgenbilleder blev fjernet i Danmark.": "rigtigt",
   "Luther var konge af Danmark.": "forkert",
   "Præster fik lov til at gifte sig efter 1536.": "rigtigt"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad gjorde folk nu i kirken?": "De sang på dansk.~De byttede varer./De sov på gulvet.",
   "Hvor mange sætninger skrev Luther?": "95~5/950",
   "Hvor boede Luther?": "i Tyskland~i Norge/i Ribe",
   "Hvilket sprog blev gudstjenesten holdt på før 1536?": "latin~engelsk/svensk",
   "Hvad kom i 1550?": "Bibelen på dansk~den første kirke/radioen"
  }
 },
 "G2-040": {
  "match|Hvilken fortælling er det? Træk streger.": {
   "#da3sx-xkalk-jonas": "Jonas og den store fisk",
   "#da3sx-xkalk-rig": "Den rige og den fattige",
   "#da3sx-xkalk-traeet": "Adam og Eva ved træet",
   "#da3sx-xkalk-konger": "De tre vise mænd",
   "#da3sx-xkalk-noa": "Noa og arken"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Kalkmalerier er tegnet på en computer.": "forkert",
   "I middelalderen kunne de færreste læse.": "rigtigt",
   "Kalkmalerier er malet på kirkens væg eller loft.": "rigtigt",
   "Kalkmalerier hænger i en ramme på et søm.": "forkert",
   "Man kan se kalkmalerier i Danmark i dag.": "rigtigt",
   "Kalkmalerier er malet på glas.": "forkert",
   "Alle i middelalderen havde en bog derhjemme.": "forkert",
   "Kalkmalerier viser mest biler og tog.": "forkert",
   "Nogle billeder blev kalket over.": "rigtigt",
   "Billederne viste fortællinger fra Bibelen.": "rigtigt"
  },
  "letters|Hvad kender man billedet på? Skriv bogstavet.": {
   "Et skib med dyr om bord": "kalk-noa",
   "En mand halvt inde i et stort gab": "kalk-jonas",
   "En slange rundt om en stamme": "kalk-traeet",
   "Et bord med mad og en fattig, der tigger": "kalk-rig",
   "Tre kroner og en stjerne": "kalk-konger"
  },
  "ask|Hvad kunne folk gøre, når de ikke forstod ordene?": {
   "": "kigge på billederne~slå op i en app/spole tilbage"
  },
  "ask|Hvad skete der senere med mange af billederne?": {
   "": "De blev kalket over.~De blev solgt til en konge./De faldt i havet."
  },
  "ask|Hvilket sprog talte præsten?": {
   "": "latin~dansk/engelsk"
  },
  "ask|Hvorfor malede man fortællinger på væggen?": {
   "": "Næsten ingen kunne læse.~Der var for mange bøger./Væggen var beskidt."
  },
  "ask|Hvad gjorde kalken?": {
   "": "Den passede på billederne.~Den lyste i mørket./Den spiste al farven på væggen."
  }
 },
 "G2-041": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Ingen kender Grundtvig i dag.": "forkert",
   "Grundtvig levede for omkring 200 år siden.": "rigtigt",
   "Grundtvig syntes, at man skulle synge i skolen.": "rigtigt",
   "Vi synger stadig salmer af Grundtvig.": "rigtigt",
   "Grundtvig skrev omkring 1.500 salmer.": "rigtigt",
   "Grundtvig syntes, at man skulle tie stille i skolen.": "forkert",
   "Grundtvig var konge af Danmark.": "forkert",
   "Grundtvig levede i vikingetiden.": "forkert",
   "Grundtvig skrev kun én sang.": "forkert",
   "Grundtvig skrev ikke kun salmer. Han fik også idéen til højskolen.": "rigtigt"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvor blev Grundtvig født?": "i en præstegård~på et skib/på et slot",
   "Hvornår blev Grundtvig født?": "i 1783~i 1083/i 1983",
   "Hvad ville Grundtvig have mere af i skolen?": "sang og samtale~prøver og bøder/stilhed",
   "Hvad er en højskole?": "en skole for livet~en skole for heste/en skole på et bjerg",
   "Hvad var Grundtvig?": "præst og digter~konge og kriger/smed og sømand",
   "Hvad er der tilbage på marken?": "stubbe~roser/æbler",
   "Hvilken årstid handler verset om?": "efteråret~foråret/sommeren",
   "Hvad er der sket med kornet?": "Det er høstet.~Det er frosset til is./Det er lige sået.",
   "Hvem er fløjet væk?": "storken~hønen/uglen",
   "Hvad lignede marken før?": "guld~sne/sølv",
   "Hvem følger storken?": "svalerne~børnene/køerne"
  },
  "match|Hvad betyder de gamle ord? Træk streger.": {
   "golde": "uden liv, nøgne",
   "aks": "toppen af kornet",
   "nys": "for kort tid siden",
   "muld": "sort jord",
   "trindt om land": "rundt omkring i landet",
   "viltre": "livlige og vilde",
   "falmer": "mister farven",
   "daler": "bliver svagere"
  }
 },
 "G2-042": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Fortællingen kaldes syndefaldet.": "rigtigt",
   "De måtte forlade haven.": "rigtigt",
   "Gud fandt dem aldrig.": "forkert",
   "De løj og sagde, at de sov.": "forkert",
   "I Bibelen står der frugt, ikke æble.": "rigtigt",
   "Slangen passede på træet for Gud.": "forkert",
   "De måtte ikke spise af nogen træer.": "forkert",
   "Eva var alene i haven.": "forkert",
   "Både Adam og Eva spiste af frugten.": "rigtigt",
   "De gemte sig, fordi de skammede sig.": "rigtigt"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvordan har de det, mens de gemmer sig?": "De skammer sig.~De er stolte og glade./De keder sig.",
   "Hvor mange træer måtte de ikke spise af?": "ét~alle/ti",
   "Hvem spiste af frugten?": "dem begge to~kun Adam/kun Eva",
   "Hvad gør Adam, da Gud spørger?": "Han giver Eva skylden.~Han siger undskyld./Han synger.",
   "Hvad ville slangen have dem til?": "at spise af frugten~at fælde træet og gå hjem/at sove"
  }
 },
 "G3-043": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Den yngste brugte alle sine penge.": "rigtigt",
   "Den yngste ville sige undskyld.": "rigtigt",
   "Der blev ikke holdt fest.": "forkert",
   "Faderen havde kun én søn.": "forkert",
   "Fortællingen er en lignelse.": "rigtigt",
   "Faderen lod sønnen stå udenfor.": "forkert",
   "Den ældste rejste langt væk.": "forkert",
   "Faderen løb sønnen i møde.": "rigtigt",
   "Den yngste kom rig hjem.": "forkert",
   "Den ældste havde arbejdet hver dag.": "rigtigt"
  },
  "sort|Hvem kunne sige eller tænke det? Sæt kryds.": {
   "Jeg vil ikke gå ind til den fest.": "ældste",
   "Jeg har slidt på marken i alle årene.": "ældste",
   "Jeg har brugt alle pengene.": "yngste",
   "Alt, hvad jeg har, er også dit.": "faderen",
   "Bare jeg måtte spise svinenes mad.": "yngste",
   "Min søn er kommet hjem igen!": "faderen",
   "Jeg tør næsten ikke gå hjem.": "yngste",
   "Skynd jer, og find det bedste tøj til ham.": "faderen",
   "Hvorfor får han en fest og ikke jeg?": "ældste"
  },
  "ask|Hvorfor passede den yngste svin?": {
   "": "Han havde ikke flere penge.~Faderen bad ham om det./Han elskede svin."
  },
  "ask|Hvorfor blev den ældste vred?": {
   "": "Han følte sig overset.~Han havde tabt et svin./Han var sulten."
  },
  "ask|Hvad gjorde faderen, da han så sønnen?": {
   "": "Han løb ham i møde.~Han lukkede døren./Han skældte ud."
  },
  "ask|Hvad ville den yngste sige, da han gik hjem?": {
   "": "undskyld~farvel/tillykke"
  },
  "ask|Hvor mange sønner havde manden?": {
   "": "to~fire/ingen"
  },
  "table|Var det fair, at den yngste fik en fest? Giv en grund til hver side.": {
   "række 1 · Ja, fordi …": "han havde fortrudt, og faderen havde savnet ham",
   "række 1 · Nej, fordi …": "den ældste havde arbejdet og fik ingenting"
  }
 },
 "G2-043": {
  "match|Hvad betyder det? Træk streger.": {
   "forlad os": "tilgiv os",
   "vor": "vores",
   "evighed": "tid uden ende",
   "fristelse": "lyst til at gøre noget forkert",
   "ske din vilje": "gid det bliver, som du vil"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Fadervor må kun læses af konger.": "forkert",
   "Fadervor er en høstsang af Grundtvig.": "forkert",
   "»Vor Fader« betyder »vores far«.": "rigtigt",
   "Bønnen handler om at vinde en krig.": "forkert",
   "Fadervor er lavet i 1849.": "forkert",
   "»Forlad« betyder her »tilgiv«.": "rigtigt",
   "Bibelen fortæller, at Jesus lærte sine venner bønnen.": "rigtigt",
   "Bønnen bliver brugt ved dåb og begravelse.": "rigtigt",
   "»Evighed« betyder »i går«.": "forkert",
   "Bønnen slutter med ordet »amen«.": "rigtigt"
  },
  "match|Hvad betyder sætningen? Træk streger.": {
   "»giv os i dag vort daglige brød«": "at vi har det, vi skal bruge for at leve",
   "»forlad os vor skyld«": "tilgiv det forkerte, vi har gjort",
   "»led os ikke ind i fristelse«": "hjælp os, så vi ikke gør noget dumt",
   "»fri os fra det onde«": "pas på os, når noget er farligt eller ondt",
   "»Helliget blive dit navn«": "gid alle taler om Gud med respekt"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvem taler man til i bønnen?": "Gud~kongen/læreren",
   "Hvad betyder »daglige brød«?": "det, man lever af hver dag~kage om søndagen/rugbrød med leverpostej",
   "Hvor bliver Fadervor bedt sammen?": "i kirken~i Folketinget/i biografen",
   "Hvilket ord slutter bønnen med?": "amen~Fader/tak",
   "Hvor mange bønner er der i Fadervor?": "syv~halvtreds/to"
  }
 },
 "G2-044": {
  "match|Hvad skete på dagen? Træk streger.": {
   "skærtorsdag #da1-sw-maltiden": "Jesus spiser med sine venner.",
   "påskedag #da1-sw-paskdagen": "Graven er tom.",
   "palmesøndag #da1-sw-palmson": "Folk hylder Jesus med grønne grene.",
   "langfredag #da1-sw-langfredag": "Jesus dør på korset."
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Påsken handler om, at Jesus bliver født.": "forkert",
   "Påsken varer flere dage.": "rigtigt",
   "Skærtorsdag spiste Jesus med sine disciple.": "rigtigt",
   "Alle i Danmark skal gå i kirke i påsken.": "forkert",
   "Kristne tror, at Jesus stod op fra de døde.": "rigtigt",
   "Påskeliljen blomstrer om foråret.": "rigtigt",
   "Palmesøndag ligger efter påskedag.": "forkert",
   "Langfredag er en glad dag i kirken.": "forkert",
   "Påsken er opfundet af et æggefirma.": "forkert",
   "Påsken er kirkens største fest.": "rigtigt"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvilken dag kommer først?": "palmesøndag~langfredag/skærtorsdag",
   "Hvilken dag er kurven længst nede?": "langfredag~palmesøndag/påskedag",
   "Hvem spiste Jesus med skærtorsdag?": "sine disciple~kongen/soldaterne",
   "Hvad sker der med kurven fra fredag til søndag?": "Den går op.~Den går ned./Den stopper.",
   "Hvad fandt kvinderne påskedag?": "en tom grav~en ny krone/et stort træ"
  }
 },
 "G3-044": {
  "sort|Er det et dilemma? Sæt ring om.": {
   "Hvor ligger mine støvler?": "nej",
   "Skal jeg gå til fest hos Ida eller til min farmors fødselsdag?": "ja",
   "Hvad hedder hovedstaden i Danmark?": "nej",
   "Skal jeg sige, hvem der smadrede ruden, når han er min ven?": "ja",
   "Hvor mange ben har en edderkop?": "nej",
   "Skal jeg give den sidste plads på holdet til min ven eller til den nye?": "ja",
   "Skal jeg sige sandheden, når den gør en anden ked af det?": "ja",
   "Skal jeg holde mit løfte eller hjælpe min ven?": "ja",
   "Hvornår begynder timen?": "nej",
   "Hvilken dag er det i dag?": "nej",
   "Hvad er to plus to?": "nej"
  },
  "sort|Hvilket valg passer grunden til? Sæt ring om.": {
   "Alle skal have en chance.": "den nye",
   "Han kender ingen og har brug for et hold.": "den nye",
   "Han bliver skuffet, hvis jeg ikke vælger ham.": "min ven",
   "Man skal kunne stole på sine venner.": "min ven",
   "Vi har øvet os sammen i lang tid.": "min ven",
   "Han har stået alene i tre frikvarterer.": "den nye",
   "Ellers kunne der komme en tyv.": "tager den med",
   "Jeg kan give den til politiet.": "tager den med",
   "Den er ikke min, så jeg rører den ikke.": "lader den ligge",
   "Ejeren kommer måske straks tilbage.": "lader den ligge",
   "Det begynder at regne, og den bliver ødelagt.": "tager den med",
   "Nogen kan tro, at jeg har stjålet den.": "lader den ligge",
   "Det er tanken, der tæller.": "noget venligt",
   "Hun bliver ked af det og vil ikke tegne mere.": "noget venligt",
   "Hun har brugt hele dagen på det.": "noget venligt",
   "Hun skal kunne stole på det, jeg siger.": "hele sandheden",
   "Man bør ikke lyve, heller ikke lidt.": "hele sandheden",
   "Hun bliver bedre, når hun ved det.": "hele sandheden",
   "Han har måske sagt nej til andre.": "Omar",
   "Han venter på mig derhjemme.": "Omar",
   "Jeg ser næsten aldrig min fætter.": "cirkus",
   "Vi kan spille en anden dag.": "cirkus",
   "Jeg har lovet det, og et løfte er et løfte.": "Omar",
   "De rejser videre til en anden by i aften.": "cirkus",
   "Han bliver måske sur på mig.": "tier",
   "Manden i kiosken mister sine penge.": "siger det",
   "Ellers gør han det måske igen.": "siger det",
   "Måske betaler han i morgen.": "tier",
   "Det er tyveri, også når det er en is.": "siger det",
   "Han er min ven og stoler på mig.": "tier"
  },
  "table|Hvem skal have pladsen? Skriv en god grund til hver side.": {
   "række 1 · min ven": "Vi har øvet os sammen i lang tid.",
   "række 1 · den nye": "Han kender ingen og har brug for et hold."
  },
  "table|Hvad gør du? Skriv en god grund til hver side.": {
   "række 1 · lader den ligge": "Ejeren kommer måske straks tilbage.",
   "række 1 · tager den med": "Det begynder at regne, og den bliver ødelagt.",
   "række 1 · siger det": "Manden i kiosken mister sine penge.",
   "række 1 · tier": "Han er min ven og stoler på mig."
  },
  "table|Hvad svarer du? Skriv en god grund til hver side.": {
   "række 1 · hele sandheden": "Hun skal kunne stole på det, jeg siger.",
   "række 1 · noget venligt": "Hun har brugt hele dagen på det."
  },
  "table|Hvad vælger du? Skriv en god grund til hver side.": {
   "række 1 · Omar": "Jeg har lovet det, og et løfte er et løfte.",
   "række 1 · cirkus": "De rejser videre til en anden by i aften."
  }
 },
 "G3-192": {
  "sort|Er det en god grund? Sæt ring om.": {
   "Vi skal stille skoene på plads, fordi man falder over dem.": "ja",
   "Vi skal drikke vand i varmen, fordi kroppen sveder.": "ja",
   "Vi skal have fri nu, fordi jeg vil.": "nej",
   "Vi skal have lys på cyklen, fordi bilerne så kan se os.": "ja",
   "Vi skal lege tagfat, fordi det bare er sådan.": "nej",
   "Vi skal have cykelhjelm på, fordi den beskytter hovedet.": "ja",
   "Vi skal lufte ud, fordi alle ved det.": "nej",
   "Vi skal lufte ud, fordi luften bliver tung.": "ja",
   "Vi skal have cykelhjelm på, fordi jeg siger det.": "nej",
   "Vi skal låne bøger, fordi det koster mindre.": "ja",
   "Vi skal have en hund, fordi det er mandag.": "nej",
   "Vi skal have slik, fordi Emil har en gul bluse.": "nej"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Man må ikke spørge hvorfor.": "forkert",
   "Den, der råber højest, har altid ret.": "forkert",
   "Ordet »fordi« viser, at der kommer en grund.": "rigtigt",
   "En begrundelse svarer på hvorfor.": "rigtigt",
   "»Bare fordi« er en stærk begrundelse.": "forkert",
   "Hvis mange siger det, er det altid rigtigt.": "forkert",
   "En påstand er det samme som et spørgsmål.": "forkert",
   "En påstand er noget, man mener er rigtigt.": "rigtigt",
   "En god grund handler om sagen.": "rigtigt",
   "Man må altid gerne skifte mening.": "rigtigt"
  },
  "sort|Hvor god er begrundelsen? Sæt kryds.": {
   "Det skal vi bare.": "ingen",
   "Vi kan undersøge, hvad det spiser.": "god",
   "Min fætters klasse har et.": "svag",
   "Det ser sjovt ud.": "svag",
   "Alle klasser skal have et dyr.": "ingen",
   "Naboskolen har det.": "svag",
   "Vi når at gøre en leg færdig.": "god",
   "Frikvartererne skal være længere.": "ingen",
   "Det er frikvarter, jeg bedst kan lide.": "svag",
   "Det siger jeg bare.": "ingen",
   "Vi lærer, hvad der er i maden.": "god",
   "Vi kan hjælpe til derhjemme.": "god",
   "Mad er mad.": "ingen",
   "Kokke har flotte hatte.": "svag",
   "Vi skal lære det.": "ingen",
   "Vi får frisk luft, mens vi lærer.": "god",
   "Vi kan se, hvordan mad vokser.": "god",
   "Der skal være en have.": "ingen",
   "Skolen skal bare have en.": "ingen",
   "Den er grøn på billedet.": "svag",
   "Vi øver os i at lytte til hinanden.": "god",
   "Vi skal bare have mere musik.": "ingen",
   "Musik er musik.": "ingen",
   "Der er en guitar på skolen.": "svag",
   "Min yndlingssanger er dansk.": "svag",
   "Et dyr er et dyr.": "ingen",
   "Alle andre vil have det.": "svag",
   "Det gør de på tv.": "svag",
   "Bare fordi.": "ingen",
   "En have er en have.": "ingen",
   "Bier og sommerfugle får blomster.": "god",
   "Det er populært.": "svag",
   "Man husker ord bedre med en melodi.": "god",
   "Der skal være mere musik.": "ingen",
   "Alle kan være med på et instrument.": "god",
   "Dyr kan gøre børn rolige.": "god",
   "Min storebror synes det også.": "svag",
   "Vi kan høre bedre efter, når vi har rørt os.": "god",
   "Så kan vi klare os selv senere.": "god",
   "Naboskolen har en.": "svag",
   "Vi lærer at passe på noget levende.": "god",
   "Sådan er det.": "ingen",
   "Haver er moderne nu.": "svag",
   "Der bliver tid til at spise i ro.": "god",
   "Min nabo laver mad.": "svag"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvilket ord viser, at der kommer en grund?": "fordi~aldrig/måske",
   "Hvad gør man, når en anden har en god grund?": "tænker over den~holder sig for ørerne/råber højere",
   "Hvad er en påstand?": "noget, man mener er rigtigt~en gåde/et spørgsmål",
   "Hvad svarer en begrundelse på?": "hvorfor~hvor/hvornår",
   "Hvem har ret i en samtale?": "den, der har den bedste grund~den, der er ældst og størst/den, der taler mest"
  }
 },
 "G3-789": {
  "sort|Hvem kunne sige det? Sæt ring om.": {
   "Nogle spil spiller man sammen.": "Yusuf",
   "Vi skal lære at styre det selv.": "Yusuf",
   "Ingen bliver filmet i skolegården.": "Alma",
   "Vi får hvilet øjnene.": "Alma",
   "Så kan mange løbe på én gang.": "Emil",
   "Man kan tale i ro med en ven.": "Freja",
   "Man bliver god til at spille sammen.": "Emil",
   "Der mangler et sted at læse.": "Freja",
   "Den kan gøre nogle børn rolige.": "Noah",
   "Vi lærer at passe på et dyr.": "Noah",
   "Jeg kan blive syg af det.": "Lina",
   "Man kan få kløe og røde øjne.": "Lina",
   "Det passer til det, vi lærer om.": "Ali",
   "Man bliver frisk af at være ude.": "Sofie",
   "Vi kan finde krabber og muslinger.": "Sofie",
   "Vi kan se noget, der er tusind år gammelt.": "Ali",
   "Vi har brug for tid til at lege.": "Omar",
   "Mine forældre kan se, hvad jeg lærer.": "Clara",
   "Nogle har ingen, der kan hjælpe.": "Omar",
   "Så husker man det bedre næste dag.": "Clara",
   "Nogle slapper af med musik i ørerne.": "Yusuf",
   "Nogle bliver trætte af larm.": "Freja",
   "Jeg kan læse højt for den.": "Noah",
   "Det koster ikke noget at komme ind.": "Sofie",
   "Det gør ikke noget, hvis det regner.": "Ali",
   "Jeg kan øve mig i mit eget tempo.": "Clara",
   "Man er træt efter en lang dag.": "Omar",
   "Så leger flere sammen udenfor.": "Alma",
   "Nogle tør ikke gå ind i rummet.": "Lina",
   "Vi mangler et mål at skyde på.": "Emil"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Kun én af dem kan have en grund.": "forkert",
   "Man lytter, før man svarer.": "rigtigt",
   "Man kan være uenige og stadig være venner.": "rigtigt",
   "Den ældste har altid ret.": "forkert",
   "Når man er uenige, skal man holde op med at tale sammen.": "forkert",
   "En god aftale har noget fra begge sider.": "rigtigt",
   "Man skal grine ad den andens mening.": "forkert",
   "Man må altid gerne skifte mening.": "rigtigt",
   "Begge kan have gode grunde.": "rigtigt",
   "Man skal råbe for at få ret.": "forkert"
  },
  "table|Skriv den bedste grund til hver side.": {
   "række 1 · Alma": "Så leger flere sammen udenfor.",
   "række 1 · Yusuf": "Nogle spil spiller man sammen.",
   "række 1 · Emil": "Så kan mange løbe på én gang.",
   "række 1 · Freja": "Nogle bliver trætte af larm.",
   "række 1 · Noah": "Den kan gøre nogle børn rolige.",
   "række 1 · Lina": "Man kan få kløe og røde øjne.",
   "række 1 · Sofie": "Man bliver frisk af at være ude.",
   "række 1 · Ali": "Det passer til det, vi lærer om.",
   "række 1 · Clara": "Så husker man det bedre næste dag.",
   "række 1 · Omar": "Nogle har ingen, der kan hjælpe."
  }
 },
 "G3-100": {
  "sort|Bliver alle behandlet lige godt? Sæt ring om.": {
   "Der er en rampe, så alle kan komme ind.": "ja",
   "Mikkel må ikke være med, fordi han taler anderledes.": "nej",
   "Kun de hurtigste får lov at drikke vand.": "nej",
   "Mads får ikke at vide, hvad der er bestemt, for han sidder i kørestol.": "nej",
   "Sofie bliver kaldt dum, når hun svarer forkert.": "nej",
   "Den, der stammer, får tid til at tale færdig.": "ja",
   "Man hjælper også nogen, man ikke kender.": "ja",
   "Nogen griner ad Lines gamle jakke.": "nej",
   "Alle får lov at sige deres mening.": "ja",
   "Den nye bliver spurgt, om hun vil være med.": "ja"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Den, der løber hurtigst, er mest værd.": "forkert",
   "Man skal gøre sig fortjent til menneskerettigheder.": "forkert",
   "Værdighed kan man ikke tage fra nogen.": "rigtigt",
   "Et barn er lige så vigtigt som en voksen.": "rigtigt",
   "Mennesker er forskellige og lige meget værd.": "rigtigt",
   "En rig er mere værd end en fattig.": "forkert",
   "Man er lige meget værd, også når man laver fejl.": "rigtigt",
   "Rettigheder er kun for voksne.": "forkert",
   "Alle mennesker har de samme menneskerettigheder.": "rigtigt",
   "Man skal ligne hinanden for at have rettigheder.": "forkert"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvem gælder sætningen for?": "alle mennesker~kun danskere/kun voksne",
   "Hvornår får man sin værdighed?": "når man bliver født~når man fylder 18 år/når man får et job",
   "Hvornår blev Verdenserklæringen vedtaget?": "i 1948~i 1048/i 2020",
   "Hvad var der lige sket, da teksten blev skrevet?": "en stor krig~en rejse til månen/en stor fest",
   "Hvad betyder »lige« i sætningen?": "Alle tæller det samme.~Alle er lige gamle./Alle er lige høje."
  }
 },
 "G3-708": {
  "match|Hvilken ret er det? Træk streger.": {
   "#recht-privatsphaere": "have noget privat",
   "#recht-mitbestimmung": "sige sin mening",
   "#recht-spiel": "lege og have fri",
   "#recht-gesundheit": "få hjælp hos lægen",
   "#recht-bildung": "gå i skole"
  },
  "sort|Er det en ret eller et ønske? Sæt ring om.": {
   "at blive beskyttet mod vold": "ret",
   "at blive hørt": "ret",
   "en ny cykel": "ønske",
   "at få hjælp hos en læge": "ret",
   "en hund": "ønske",
   "at have et navn": "ret",
   "et kæmpe værelse": "ønske",
   "en tur til månen": "ønske",
   "at gå i skole": "ret",
   "at lege": "ret",
   "de dyreste sko": "ønske",
   "is hver dag": "ønske"
  },
  "letters|Hvilken ret handler det om? Skriv bogstavet.": {
   "Dommeren spørger Emil, hvor han helst vil bo.": "blive hørt",
   "Man banker på, før man går ind på badeværelset.": "privatliv",
   "Tandlægen ser på klassens tænder.": "sundhed",
   "Yusuf går til fodbold om tirsdagen.": "leg og fritid",
   "Man må ikke læse et barns dagbog bare af nysgerrighed.": "privatliv",
   "Efter skole er der tid til at bygge hule.": "leg og fritid",
   "Ida er flyttet. Den nye skole har en plads til hende.": "skole",
   "Lina har ondt i øret og kommer til lægen.": "sundhed",
   "Alle børn kan lære at læse, og det er gratis.": "skole",
   "Børnene bliver spurgt, før legepladsen bliver bygget.": "blive hørt"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvornår vedtog FN Børnekonventionen?": "i 1989~i 1589/i 1849",
   "Hvad betyder »i praksis«?": "sådan er det i hverdagen~i gamle dage/på et andet sprog",
   "Hvem gælder Børnekonventionen for?": "alle under 18 år~kun børn i Danmark/kun børn, der er flinke",
   "Hvad er et ønske og ikke en ret?": "en ny mobil~at blive passet på/at gå i skole",
   "Hvem skal sørge for, at børns rettigheder bliver overholdt?": "de voksne~børnene alene/ingen"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Alle børn har de samme rettigheder.": "rigtigt",
   "Børn har ret til at lege.": "rigtigt",
   "Børn må arbejde i stedet for at gå i skole.": "forkert",
   "En ret er noget andet end et ønske.": "rigtigt",
   "Rettigheder gælder kun om søndagen.": "forkert",
   "Danmark har sagt ja til Børnekonventionen.": "rigtigt",
   "Man mister sine rettigheder, når man driller.": "forkert",
   "Kun flittige børn har rettigheder.": "forkert",
   "En ret er det samme som et ønske.": "forkert",
   "Børn med handicap har de samme rettigheder.": "rigtigt"
  }
 },
 "G3-191": {
  "match|Hvad hører sammen? Træk streger.": {
   "#moske": "Her bliver Koranen læst højt.|Muslimer går i moské.",
   "#synagoge": "Her bliver Toraen læst højt.|Jøder går i synagoge.",
   "#kirche": "Her bliver Bibelen læst højt.|Kristne går i kirke."
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "De tre religioner har præcis de samme fester.": "forkert",
   "Toraen er en hellig tekst for jøder.": "rigtigt",
   "Alle tre fortæller om Abraham.": "rigtigt",
   "Alle tre religioner tror på én Gud.": "rigtigt",
   "Jøder går i moské om fredagen.": "forkert",
   "Mange mennesker tror ikke på nogen gud.": "rigtigt",
   "Koranen er muslimernes hellige bog.": "rigtigt",
   "Alle i Danmark har den samme tro.": "forkert",
   "Muslimer læser op af Toraen i kirken.": "forkert",
   "Kun kristne fortæller om Moses.": "forkert"
  },
  "sort|Hvem passer det på? Sæt kryds.": {
   "hører Toraen blive læst": "Miriam",
   "kender fortællingen om Abraham": "alle tre",
   "har et kors på væggen": "Lukas",
   "har Koranen derhjemme": "Amina",
   "går i synagoge": "Miriam",
   "fejrer eid efter ramadan": "Amina",
   "hører til en religion, der fortæller om Moses": "alle tre",
   "fejrer Jesu fødsel i julen": "Lukas",
   "har en far, der går til fredagsbøn": "Amina",
   "tænder lys, når sabbatten begynder": "Miriam",
   "tror på én Gud": "alle tre",
   "har en farmor, der går i kirke": "Lukas"
  },
  "ask|Hvem er Abraham for de tre religioner?": {
   "": "en vigtig person hos alle tre~en konge i Danmark/kun vigtig for jøder"
  },
  "ask|Hvad kalder muslimer Abraham?": {
   "": "Ibrahim~Lukas/Muhammed"
  },
  "ask|Hvornår begynder sabbatten?": {
   "": "fredag aften~mandag morgen/søndag middag"
  },
  "ask|Hvor mange guder tror de tre religioner på?": {
   "": "én~mange/tre"
  },
  "ask|Hvor bliver fredagsbønnen holdt?": {
   "": "i moskéen~i kirken/på rådhuset"
  },
  "table|Skriv det, der mangler.": {
   "bygning · kristendom": "kirke",
   "bygning · islam": "moské",
   "hellig bog · jødedom": "Toraen",
   "hellig bog · islam": "Koranen",
   "særlig dag · jødedom": "lørdag",
   "særlig dag · kristendom": "søndag",
   "bygning · jødedom": "synagoge",
   "hellig bog · kristendom": "Bibelen",
   "særlig dag · islam": "fredag"
  }
 },
 "G3-710": {
  "match|Hvad fejrer man? Træk streger.": {
   "jul #christmas/nativity": "Kristne fejrer, at Jesus blev født.",
   "påske #da1-sw-paskdagen": "Kristne fejrer, at Jesus stod op fra de døde.",
   "eid al-fitr #da1-sw-iftar": "Ramadan er slut, og man spiser sammen.",
   "hanukka #chanukkia": "Man tænder et lys mere hver dag i otte dage.",
   "divali #diya": "Hinduer fejrer lysets fest med små lamper."
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Mange fejrer jul uden at være kristne.": "rigtigt",
   "Divali er en fest for sne.": "forkert",
   "Hanukka varer otte dage.": "rigtigt",
   "Ikke alle familier fejrer på samme måde.": "rigtigt",
   "Alle i verden fejrer jul.": "forkert",
   "Divali er en lysfest.": "rigtigt",
   "Eid al-fitr kommer lige efter ramadan.": "rigtigt",
   "Man pynter et juletræ til hanukka.": "forkert",
   "Eid ligger altid den 24. december.": "forkert",
   "Påsken fejrer Jesu fødsel.": "forkert"
  },
  "letters|Hvilken højtid fortæller barnet om? Skriv bogstavet.": {
   "Priya: »Det er efterår, og hele huset er fuldt af små lamper.«": "divali",
   "Viktor: »Det er forår. Præsten fortæller, at Jesus stod op fra de døde.«": "påske",
   "Noa: »Festen varer otte dage. Vi leger med en snurretop.«": "hanukka",
   "Amir: »I år ligger festen 11 dage tidligere end sidste år. Vi får nyt tøj og søde kager.«": "eid al-fitr",
   "Viktor: »Vi hører om en grav, der var tom, og vi synger i kirken om morgenen.«": "påske",
   "Karla: »Vi synger om et barn, der blev født i en stald.«": "jul",
   "Amir: »De voksne har fastet om dagen i en måned. Nu er det slut. Vi går til bøn og besøger familien.«": "eid al-fitr",
   "Priya: »Vi sætter små lamper i vinduet. Lyset vinder over mørket.«": "divali",
   "Karla: »Vi danser om træet og hører om stjernen over Betlehem.«": "jul",
   "Noa: »I aften tænder vi det tredje lys. I morgen tænder vi det fjerde.«": "hanukka"
  },
  "ask|Hvilken højtid flytter sig hvert år efter månen?": {
   "": "eid al-fitr~juleaften/nytårsaften"
  },
  "ask|Hvor mange dage varer hanukka?": {
   "": "otte~to/tredive"
  },
  "ask|Hvad kommer lige før eid al-fitr?": {
   "": "ramadan~påsken/sommerferien"
  },
  "ask|Hvad fejrer kristne i julen?": {
   "": "Jesu fødsel~den første sne/kongens fødselsdag"
  },
  "ask|Hvad er divali?": {
   "": "en lysfest~en dans på is/en faste"
  }
 },
 "G3-087": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Nogle børn bliver adopteret.": "rigtigt",
   "Fosteret vokser i livmoderen.": "rigtigt",
   "Fosteret får næring gennem navlestrengen.": "rigtigt",
   "Alle familier har en mor og en far.": "forkert",
   "Nogle gange bliver der født tvillinger.": "rigtigt",
   "En graviditet varer omkring 40 uger.": "rigtigt",
   "Et menneske begynder som et æg med skal.": "forkert",
   "Fosteret kan spise brød, før det er født.": "forkert",
   "En graviditet varer to uger.": "forkert",
   "Fosteret vokser i mavesækken.": "forkert"
  },
  "fill|Skriv ordene, der mangler.": {
   "Når en ægcelle og en sædcelle smelter sammen, er ægget ___ . Så vokser et … i livmoderen.": "befrugtet",
   "elle og en sædcelle smelter sammen, er ægget …. Så vokser et ___ i livmoderen. Det får næring o": "foster",
   "…. Så vokser et … i livmoderen. Det får næring og ilt gennem ___ .": "navlestrengen",
   "En graviditet begynder, når en ægcelle smelter sammen med en ___ . Fosteret vokser i …, til det": "sædcelle",
   "r, når en ægcelle smelter sammen med en …. Fosteret vokser i ___ , til det er klar til at blive": "livmoderen",
   " med en …. Fosteret vokser i …, til det er klar til at blive ___ .": "født",
   "Et befrugtet æg deler sig til mange ___ . De bliver til et …. Efter om": "celler",
   "Et befrugtet æg deler sig til mange …. De bliver til et ___ . Efter omkring 40 … bliver ba": "foster",
   " deler sig til mange …. De bliver til et …. Efter omkring 40 ___ bliver babyen født.": "uger",
   "Fosteret ligger i ___ . Det får ilt og næring gennem": "livmoderen",
   "Fosteret ligger i …. Det får ilt og næring gennem ___ . Det tager omkring ni …, før ": "navlestrengen",
   "er i …. Det får ilt og næring gennem …. Det tager omkring ni ___ , før det bliver født.": "måneder",
   "En ___ møder en ægcelle. Nu er der én": "sædcelle",
   "En … møder en ægcelle. Nu er der én celle, som ___ sig igen og igen. Et nyt … vok": "deler",
   " ægcelle. Nu er der én celle, som … sig igen og igen. Et nyt ___ vokser.": "foster"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvor længe varer en graviditet omkring?": "40 uger~4 uger/400 uger",
   "Hvad skal der til, for at en graviditet begynder?": "en ægcelle og en sædcelle~kun en sædcelle/to ægceller",
   "Hvordan kan et barn også komme til sin familie?": "ved adoption~fra en butik/med posten",
   "Hvad kan man se på en scanning?": "fosteret i livmoderen~barnets navn/barnets yndlingsmad",
   "Hvad gør navlestrengen?": "giver næring og ilt~holder fosteret vågent/viser, om det er en dreng"
  }
 },
 "G3-088": {
  "sort|Hvem gælder det? Sæt ring om.": {
   "har langt hår": "nogle",
   "kan lide fodbold": "nogle",
   "går med briller": "nogle",
   "har brug for mad og drikke": "alle",
   "er bange for hunde": "nogle",
   "har en livmoder": "nogle",
   "kan blive ked af det": "alle",
   "elsker at danse": "nogle",
   "har brug for søvn": "alle",
   "må sige nej": "alle",
   "har et hjerte": "alle"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "En dreng må gerne strikke.": "rigtigt",
   "Det er i orden at grine ad en andens tøj.": "forkert",
   "Du bestemmer over din egen krop.": "rigtigt",
   "Alle kan græde, når de er kede af det.": "rigtigt",
   "Alle skal behandles med respekt.": "rigtigt",
   "Lyserød er kun for piger.": "forkert",
   "Drenge kan ikke danse ballet.": "forkert",
   "Både kvinder og mænd kan være landmænd.": "rigtigt",
   "Alle piger kan lide det samme.": "forkert",
   "Drenge må ikke vise, at de er bange.": "forkert"
  },
  "sort|Er det kroppen eller noget, man kan lide? Sæt ring om.": {
   "har en penis": "kroppen",
   "læser tegneserier": "kan lide",
   "har et hjerte": "kroppen",
   "danser gerne": "kan lide",
   "har fem fingre på hver hånd": "kroppen",
   "samler på sten": "kan lide",
   "synes, at blå er flot": "kan lide",
   "spiller trommer": "kan lide",
   "bager om lørdagen": "kan lide",
   "har brune øjne": "kroppen",
   "har to lunger": "kroppen",
   "har en livmoder": "kroppen"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Et barn har en jakke på, som andre griner ad. Hvad gør du?": "siger, at man selv vælger sit tøj~griner med/siger, at jakken skal væk med det samme",
   "Et barn siger: »Jeg er ikke så meget til ordet dreng.« Hvad gør du?": "lytter og spørger, hvad jeg skal sige~fortæller det til alle/griner",
   "Hvem kan blive brandmand?": "den, der lærer jobbet~kun høje og stærke mennesker/kun mænd",
   "Hvad er næsten ens hos alle?": "det meste af kroppen~frisuren/yndlingsfarven",
   "Hvem bestemmer, hvad du kan lide at lege?": "det gør jeg selv~det gør mine sko/det gør mit køn"
  }
 },
 "G3-815": {
  "sort|Er det i orden? Sæt ring om.": {
   "at holde fast i nogen, der vil gå": "nej",
   "at lade være med at filme nogen, der ikke vil": "ja",
   "at stoppe med at kilde, når nogen siger stop": "ja",
   "at tage en vens mobil op af lommen": "nej",
   "at spørge, før man giver et kram": "ja",
   "at presse en ven til at fortælle noget hemmeligt": "nej",
   "at løfte nogen, der ikke vil": "nej",
   "at spørge, om man må låne farverne": "ja",
   "at læse i en andens dagbog": "nej",
   "at banke på, før man går ind": "ja"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Gode venner kan have forskellige grænser.": "rigtigt",
   "Alle kan lide at blive kildet.": "forkert",
   "Har man sagt ja én gang, må man ikke sige nej.": "forkert",
   "Mine grænser kan ændre sig.": "rigtigt",
   "Børn må altid gerne sige nej, når noget føles forkert.": "rigtigt",
   "Man behøver ikke at forklare et nej.": "rigtigt",
   "Gode venner behøver ikke at spørge.": "forkert",
   "Kun voksne har grænser.": "forkert",
   "Den, der er stille, har ikke sagt ja.": "rigtigt",
   "»Måske« betyder ja.": "forkert"
  },
  "sort|Er det et tydeligt ja? Sæt ring om.": {
   "Han smiler og rækker armene frem.": "ja",
   "Hun siger ikke noget.": "nej",
   "Hun nikker og siger: »Meget gerne.«": "ja",
   "»Hold nu op.«": "nej",
   "»Kom, vi gør det en gang til!«": "ja",
   "»Nej tak.«": "nej",
   "»Ja, det vil jeg gerne!«": "ja",
   "»Måske … jeg ved det ikke.«": "nej",
   "Han bliver helt stiv og ser ned.": "nej",
   "Hun vender sig væk.": "nej"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvem bestemmer over din krop?": "det gør jeg selv~den ældste/min bedste ven og hans bror",
   "Du kom til at gå over en grænse. Hvad gør du?": "stopper og siger undskyld~går uden at sige noget/siger, at det var sjovt",
   "Hvad betyder »måske«?": "at det ikke er et ja~at det er et ja/at man skal overtale den anden",
   "Din ven sagde ja til at slås for sjov i går. Hvad gør du i dag?": "spørger igen~begynder med det samme/siger, at han skal",
   "Din onkel vil have et kram. Det har du ikke lyst til. Hvad er i orden?": "at vinke i stedet~at gemme sig hele dagen/at kramme, så han bliver glad"
  }
 },
 "G3-728": {
  "sort|Er hemmeligheden god eller dårlig? Sæt ring om.": {
   "En fremmed i et spil vil have et billede af mig.": "dårlig",
   "Nogen har slået mig og siger, at jeg skal tie.": "dårlig",
   "Vi har købt en gave til far.": "god",
   "Min søster får en kat på fredag.": "god",
   "Vi laver kage til morfars fødselsdag.": "god",
   "Mor har gemt julegaverne i skabet.": "god",
   "Nogen har gjort min ven ondt, og jeg må ikke sige det.": "dårlig",
   "Klassen øver en sang til vores lærer.": "god",
   "En voksen giver mig slik og siger, at ingen må vide det.": "dårlig",
   "En stor dreng tager mine penge hver uge.": "dårlig"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Den, der fortæller det, gør det rigtige.": "rigtigt",
   "Man må fortælle det, selv om man har lovet at tie.": "rigtigt",
   "Det er barnets skyld, når nogen gør det ondt.": "forkert",
   "Alle hemmeligheder er farlige.": "forkert",
   "Man bliver en sladrehank, når man beder om hjælp.": "forkert",
   "En god hemmelighed varer kun kort tid.": "rigtigt",
   "Maven kan mærke, når noget er galt.": "rigtigt",
   "Når en voksen siger »ti stille«, skal man altid tie.": "forkert",
   "Man skal ikke bære en dårlig hemmelighed alene.": "rigtigt",
   "Et løfte er vigtigere end at være tryg.": "forkert"
  },
  "ask|Hvad gør du? Sæt kryds.": {
   "Du ved, hvad farfar får i gave. Hvad gør du?": "venter til hans fødselsdag~fortæller ham det allerede i aften/ringer 1-1-2",
   "Hvem hjælper dig med en dårlig hemmelighed?": "en voksen, du er tryg ved~en bamse/ingen, for man skal klare alt selv",
   "En voksen siger: »Det må du aldrig fortælle.« Hvad gør du?": "går til min lærer alligevel~holder mit løfte/prøver at glemme det",
   "Din ven fortæller, at nogen slår ham. Hvad gør du?": "går med ham hen til pædagogen~griner det væk og taler om noget andet/lover aldrig at sige det",
   "Du siger det til en voksen, men hun lytter ikke. Hvad gør du?": "går til en anden voksen~holder op med at tale om det/venter, til jeg bliver voksen"
  }
 },
 "G3-608": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Det er aldrig for sent at fortælle det.": "rigtigt",
   "Nogle børn fortjener at blive slået.": "forkert",
   "Man skal holde det hemmeligt.": "forkert",
   "Børn må gerne fortælle det, når en voksen slår.": "rigtigt",
   "Trusler kan også være vold.": "rigtigt",
   "Et barn har ret til at være tryg derhjemme.": "rigtigt",
   "Ansvaret er altid den voksnes.": "rigtigt",
   "Det er barnets skyld, når det har larmet.": "forkert",
   "En voksen må slå, når han er træt.": "forkert",
   "Forældre må gerne slå lidt.": "forkert",
   "Kun børn i andre lande bliver slået.": "forkert",
   "I Danmark må man ikke slå børn.": "rigtigt"
  },
  "match|Hvem kan hjælpe? Træk streger.": {
   "en lærer": "en voksen på skolen, som lytter og hjælper",
   "116 111": "BørneTelefonen, når man vil tale med nogen",
   "1-1-2": "når nogen er i fare lige nu"
  },
  "ask|Hvad kan man gøre? Sæt kryds.": {
   "Hvornår ringer man 1-1-2?": "når nogen er i fare nu~når man har glemt sin taske/når man keder sig",
   "Et barn har fortalt, at det bliver slået, men der skete ikke noget. Hvad nu?": "fortælle det til en anden voksen~tie stille/tro, at det var forkert at sige det",
   "En ven bliver slået derhjemme. Hvad gør du?": "går med ham hen til læreren~lover aldrig at sige det/siger, at han skal være sødere",
   "Hvad koster det at ringe til BørneTelefonen?": "ingenting~hundrede kroner/ti kroner",
   "Hvem kan ringe til BørneTelefonen?": "alle børn~kun de store børn/kun forældre"
  }
 },
 "G3-969": {
  "sort|Er det mobning? Sæt ring om.": {
   "Ali og Freja skændes om en bold i ti minutter.": "nej",
   "Oliver og Eva er uenige om reglerne i dag.": "nej",
   "Hver dag råber fire børn det samme øgenavn efter Mia.": "ja",
   "Karl skubber til Emma én gang og siger undskyld.": "nej",
   "To hold hepper højt på hver sin side.": "nej",
   "De samme to spærrer vejen for Leo hver morgen.": "ja",
   "To venner kalder hinanden »pandekage« og griner begge.": "nej",
   "Nogen sender grimme billeder af Ida rundt igen og igen.": "ja",
   "Ingen har talt med Sara i flere uger. Det er aftalt.": "ja",
   "Tre børn tager Peters hue hver dag.": "ja"
  },
  "sort|Hjælper det den, der bliver mobbet? Sæt ring om.": {
   "at svare med noget grimt": "nej",
   "at tage den, der bliver mobbet, med i legen": "ja",
   "at gemme et billede af beskeden": "ja",
   "at grine med": "nej",
   "at lade, som om man ikke ser det": "nej",
   "at sige, at det bare er for sjov": "nej",
   "at sende beskeden videre": "nej",
   "at spørge: »Hvordan har du det?«": "ja",
   "at fortælle det til en voksen": "ja",
   "at sige: »Stop nu!«": "ja"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Jonas synes, at det er sjovt.": "forkert",
   "Aya er med til at mobbe.": "forkert",
   "Det er sket flere gange.": "rigtigt",
   "Tove har set beskederne.": "rigtigt",
   "Det er mobning på nettet.": "rigtigt",
   "Bilal er med til at mobbe.": "forkert",
   "Det er kun sket én gang.": "forkert",
   "Signe prøver at stoppe det.": "rigtigt",
   "Adam har set beskederne.": "rigtigt",
   "Tobias prøver at stoppe det.": "rigtigt",
   "Beskederne kommer midt i en time.": "forkert",
   "Mona er med til at mobbe.": "forkert",
   "Henrik synes, at det er sjovt.": "forkert",
   "Nadia har set beskederne.": "rigtigt",
   "Mona prøver at stoppe det.": "rigtigt",
   "Aya prøver at stoppe det.": "rigtigt",
   "Signe er med til at mobbe.": "forkert",
   "Bilal prøver at stoppe det.": "rigtigt",
   "Henrik har set beskederne.": "rigtigt",
   "Nadia synes, at det er sjovt.": "forkert",
   "Adam synes, at det er sjovt.": "forkert",
   "Tove synes, at det er sjovt.": "forkert"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvorfor kan mobning på nettet gøre ekstra ondt?": "Den kan komme når som helst.~Den er skrevet af voksne./Den kommer kun om søndagen.",
   "Hvorfor skal man gemme et billede af beskeden?": "Så kan man vise, hvad der skete.~Så kan man grine ad det senere./Så kan man sende det til alle.",
   "Du får en grim besked om et barn i klassen. Hvad gør du?": "viser den til en voksen~sender den videre/svarer med en sjov figur",
   "Hvad er forskellen på et skænderi og mobning?": "Mobning sker igen og igen.~Der er ingen forskel./Et skænderi er altid værre.",
   "Hvem skal sørge for, at mobning på skolen stopper?": "de voksne~den, der bliver mobbet/elevrådet alene"
  },
  "ask|Hvad er forskellen på et skænderi og mobning?": {
   "": "Mobning sker igen og igen.~Der er ingen forskel./Et skænderi er altid værre."
  },
  "ask|Du får en grim besked om et barn i klassen. Hvad gør du?": {
   "": "viser den til en voksen~sender den videre/svarer med en sjov figur"
  },
  "ask|Hvorfor skal man gemme et billede af beskeden?": {
   "": "Så kan man vise, hvad der skete.~Så kan man grine ad det senere./Så kan man sende det til alle."
  },
  "ask|Hvorfor kan mobning på nettet gøre ekstra ondt?": {
   "": "Den kan komme når som helst.~Den er skrevet af voksne./Den kommer kun om søndagen."
  },
  "ask|Hvem skal sørge for, at mobning på skolen stopper?": {
   "": "de voksne~den, der bliver mobbet/elevrådet alene"
  }
 },
 "G3-902": {
  "match|Hvad har de gjort? Træk streger.": {
   "Et æble skinner som et spejl.": "brugt lamper og blank spray",
   "Et ansigt har slet ingen prikker eller rynker.": "gjort huden glat på computeren",
   "En legebil kører i en ørken.": "skiftet baggrunden ud",
   "En burger er større end tallerkenen.": "taget billedet helt tæt på",
   "En fuld strand ser helt tom ud.": "fjernet menneskene"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Man kan ændre et billede på en computer.": "rigtigt",
   "Mennesker i reklamer ser sådan ud, når de vågner.": "forkert",
   "Man kan altid se, om et billede er ændret.": "forkert",
   "Kroppe ser forskellige ud.": "rigtigt",
   "En reklame vil have dig til at købe noget.": "rigtigt",
   "Man skal ligne dem i reklamerne.": "forkert",
   "En reklame fortæller altid det hele.": "forkert",
   "Fregner og bumser er helt almindelige.": "rigtigt",
   "Tegninger kan snyde, men det kan fotos ikke.": "forkert",
   "En computer kan lave et billede af noget, der ikke findes.": "rigtigt"
  },
  "pick|Hvad er ændret på billede B? Sæt fire kryds.": {
   "Øjnene er blevet større. @CREME": "JA",
   "Tænderne er blevet hvide. @CREME": "nej",
   "Bumsen på hagen er væk. @CREME": "JA",
   "Håret er blevet tykkere. @CREME": "nej",
   "Fregnerne er væk. @CREME": "JA",
   "Baggrunden er blevet lys. @CREME": "JA",
   "Øjnene er blevet større. @TANDPASTA": "nej",
   "Halsen er blevet længere. @TANDPASTA": "JA",
   "Fregnerne er væk. @TANDPASTA": "JA",
   "Baggrunden er blevet lys. @TANDPASTA": "nej",
   "Tænderne er blevet hvide. @TANDPASTA": "JA",
   "Øreringen er væk. @TANDPASTA": "JA",
   "Baggrunden er blevet lys. @SHAMPOO": "JA",
   "Håret er blevet tykkere. @SHAMPOO": "JA",
   "Halsen er blevet længere. @SHAMPOO": "nej",
   "Tænderne er blevet hvide. @SHAMPOO": "JA",
   "Bumsen på hagen er væk. @SHAMPOO": "JA",
   "Øreringen er væk. @SHAMPOO": "nej",
   "Øreringen er væk. @PARFUME": "JA",
   "Fregnerne er væk. @PARFUME": "nej",
   "Halsen er blevet længere. @PARFUME": "JA",
   "Bumsen på hagen er væk. @PARFUME": "nej",
   "Håret er blevet tykkere. @PARFUME": "JA",
   "Øjnene er blevet større. @PARFUME": "JA",
   "Tænderne er blevet hvide. @SOLCREME": "JA",
   "Håret er blevet tykkere. @SOLCREME": "nej",
   "Fregnerne er væk. @SOLCREME": "JA",
   "Øreringen er væk. @SOLCREME": "nej",
   "Halsen er blevet længere. @SOLCREME": "JA",
   "Bumsen på hagen er væk. @SOLCREME": "JA",
   "Bumsen på hagen er væk. @TANDPASTA": "nej",
   "Håret er blevet tykkere. @TANDPASTA": "nej",
   "Øjnene er blevet større. @SHAMPOO": "nej",
   "Tænderne er blevet hvide. @PARFUME": "nej",
   "Baggrunden er blevet lys. @PARFUME": "nej",
   "Øjnene er blevet større. @SOLCREME": "nej",
   "Øreringen er væk. @CREME": "nej",
   "Fregnerne er væk. @SHAMPOO": "nej",
   "Baggrunden er blevet lys. @SOLCREME": "nej",
   "Halsen er blevet længere. @CREME": "nej"
  },
  "ask|Hvem bestemmer, hvordan en krop skal se ud?": {
   "": "Det gør ingen. Kroppe er forskellige.~Det gør den ældste./Det gør reklamerne."
  },
  "ask|Hvad betyder det at retouchere?": {
   "": "at ændre et billede~at slette en reklame/at tage et billede"
  },
  "ask|Hvordan finder du ud af, om et billede er ægte?": {
   "": "leder efter det samme billede et andet sted~gætter hurtigt/ser, om det er flot"
  },
  "ask|Hvad kan man tænke, når man ser et perfekt ansigt i en reklame?": {
   "": "Det er nok ændret.~Det er taget lige efter en løbetur./Sådan skal jeg også se ud."
  },
  "ask|Hvorfor smiler børnene altid i reklamer for legetøj?": {
   "": "Så tror vi, at legetøjet gør os glade.~Så kan vi se, at de har børstet tænder./Så ved vi, at det er billigt."
  }
 },
 "G3-882": {
  "sort|Må alle se det, eller er det privat? Sæt ring om.": {
   "din mors telefonnummer": "privat",
   "din adgangskode": "privat",
   "titlen på en god bog": "alle",
   "en vits om en banan": "alle",
   "din adresse": "privat",
   "et billede af en blomst": "alle",
   "at huset står tomt i hele næste uge": "privat",
   "et billede af en ven, der ikke har sagt ja": "privat",
   "en tegning uden dit navn": "alle",
   "din yndlingsfarve": "alle"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Man skal skifte sin adgangskode, når andre kender den.": "rigtigt",
   "Ens bedste ven skal have ens adgangskode.": "forkert",
   "Man skal altid svare, når nogen skriver.": "forkert",
   "Man må gerne blokere nogen, der plager.": "rigtigt",
   "Nogle på nettet lader, som om de er en anden.": "rigtigt",
   "Et billede, man sletter, er væk overalt.": "forkert",
   "Man kan altid gå ud af en samtale.": "rigtigt",
   "Man må gerne dele et billede af nogen, der har sagt nej.": "forkert",
   "Den, der har et billede af et barn, er altid et barn.": "forkert",
   "Man skal spørge, før man deler et billede af andre.": "rigtigt"
  },
  "ask|spiller77: Hej! Fedt spil. Hvor bor du?": {
   "": "»Det siger jeg ikke.«~»Birkevej 4. Og dig?«/»Kom bare forbi i morgen.«"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvilken adgangskode er stærkest?": "Blaa7cykler!danser~emil2017/kodekode",
   "Der kommer noget ubehageligt på skærmen. Hvad gør du?": "henter en voksen~klikker på det hele/siger det ikke til nogen",
   "Hvem kan se det, man lægger ud til alle?": "også folk, man ikke kender~ingen, når man er ni år/kun ens venner",
   "En ven vil ikke have sit billede på nettet. Hvad gør du?": "lader være med at dele det~deler det kun med ti/skriver hans navn under",
   "Hvad er en personoplysning?": "noget, der fortæller, hvem man er~en regel i et spil/navnet på et land"
  },
  "ask|moentkongen: Giv mig din kode, så får du 1.000 mønter!": {
   "": "»Nej. Min kode er privat.«~»Må jeg få 2.000?«/»Okay, det er min hunds navn.«"
  },
  "ask|stjerne_12: Send et billede af dig. Sig det ikke til din mor!": {
   "": "»Nej. Jeg siger det til min mor.«~»Kun hvis du sender et først.«/»Okay, det er vores hemmelighed.«"
  },
  "ask|ukendt: Hvilken skole går du på? Jeg er også ni år.": {
   "": "»Det deler jeg ikke.«~»Gæt! Den ligger ved havnen.«/»Søndre Skole, 3. b.«"
  },
  "ask|holger_h: Læg billedet af klassen op, det er sjovt!": {
   "": "»Først skal alle sige ja.«~»Ja, med alle navnene på.«/»Okay, men kun i en time.«"
  }
 },
 "G3-731": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Baglygten skal være blå.": "forkert",
   "Der skal være mindst to bremser på cyklen.": "rigtigt",
   "Reflekserne på pedalerne er gule.": "rigtigt",
   "En hjelm beskytter hovedet.": "rigtigt",
   "En løs kæde er lige meget.": "forkert",
   "Refleksen bagpå er rød.": "rigtigt",
   "Ringeklokken skal sidde på styret.": "rigtigt",
   "Man skal altid have lys på, når det er mørkt.": "rigtigt",
   "Refleksen foran skal være rød.": "forkert",
   "Et horn er lige så godt som en ringeklokke.": "forkert",
   "Dækkene skal skiftes hver uge.": "forkert",
   "En refleks lyser helt af sig selv.": "forkert"
  },
  "match|Hvad skal delen bruges til? Træk streger.": {
   "bremserne": "så du kan stoppe i tide",
   "reflekserne": "skinner, når en billygte rammer dem",
   "baglygten": "så bilen bag dig kan se dig",
   "forlygten": "så du kan se vejen i mørke",
   "ringeklokken": "så andre kan høre dig"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvilken farve har refleksen foran?": "hvid~blå/rød",
   "Din hjelm sidder løst og skævt. Hvad gør du?": "strammer remmene~skubber den om i nakken/tager en hue på under den",
   "Hvordan tjekker du bremserne?": "klemmer og skubber til cyklen~kører ned ad en stejl bakke/lytter efter en lyd",
   "Lygten virker ikke, og det er blevet mørkt. Hvad gør du?": "trækker cyklen hjem~kører hurtigt/kører på fortovet uden lys",
   "Hvor langt væk skal lygten kunne ses?": "300 meter~3 meter/30 kilometer"
  },
  "ask|Hvilken farve har refleksen foran?": {
   "": "hvid~blå/rød"
  },
  "ask|Din hjelm sidder løst og skævt. Hvad gør du?": {
   "": "strammer remmene~skubber den om i nakken/tager en hue på under den"
  },
  "ask|Hvor langt væk skal lygten kunne ses?": {
   "": "300 meter~3 meter/30 kilometer"
  },
  "ask|Lygten virker ikke, og det er blevet mørkt. Hvad gør du?": {
   "": "trækker cyklen hjem~kører hurtigt/kører på fortovet uden lys"
  },
  "ask|Hvordan tjekker du bremserne?": {
   "": "klemmer og skubber til cyklen~kører ned ad en stejl bakke/lytter efter en lyd"
  }
 },
 "G3-214": {
  "match|Hvad betyder tavlen? Træk streger.": {
   "#da3sx-xt-cykelsti": "cykelsti",
   "#da3sx-xt-delt": "cykler til den ene side, gående til den anden",
   "#da3sx-xt-hajt": "du har vigepligt",
   "#da3sx-xt-faelles": "cykler og gående på den samme sti",
   "#da3sx-xt-forbud": "cykling forbudt",
   "#da3sx-xt-indkoersel": "indkørsel forbudt",
   "#da3sx-xt-stop": "stop helt op"
  },
  "match|Hvad viser cyklisten? Træk streger.": {
   "#da3sx-xarm-venstre": "Jeg svinger til venstre.",
   "#da3sx-xarm-op": "Jeg stopper.",
   "#da3sx-xarm-hoejre": "Jeg svinger til højre."
  },
  "letters|Hvilken tavle passer? Skriv bogstavet.": {
   "Her skal du trække cyklen.": "t-forbud",
   "Du skal køre her og ikke på vejen med bilerne.": "t-cykelsti",
   "Du må godt trille frem, men de andre har ret til at køre først.": "t-hajt",
   "Du skal holde helt stille og kigge, før du kører.": "t-stop",
   "Du kommer til en vej med stor trafik. Du må ikke bare trille frem.": "t-stop",
   "Her er der en sti kun til cykler.": "t-cykelsti",
   "I gågaden er der mange mennesker. Du skal stå af cyklen.": "t-forbud",
   "Her går folk og cykler på den samme sti. Kør stille.": "t-faelles",
   "Bilerne på den store vej må køre før dig.": "t-hajt",
   "Du ringer med klokken, for der går en familie foran dig på stien.": "t-faelles"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Du skal til venstre i et kryds. Hvordan gør man?": "kører ligeud over vejen, venter og kører så til venstre~kører over midt i krydset/skærer hjørnet af",
   "Hvad er hajtænder på vejen?": "hvide trekanter~huller i asfalten/små sten",
   "Hvad viser du med en arm i vejret?": "at du vil stoppe~at du vil hilse/at du vil overhale",
   "Hvad betyder en rund tavle med rød kant?": "noget er forbudt~der er en strand/du skal køre hurtigt",
   "Hvad gør du, før du svinger?": "rækker armen ud~lukker øjnene/ringer med klokken to gange"
  }
 },
 "G3-732": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Kun små børn skal passe på lastbiler.": "forkert",
   "En bildør kan gå op lige foran cyklen.": "rigtigt",
   "Man venter, til lastbilens forhjul står helt stille.": "rigtigt",
   "Chaufføren kan ikke se alt i sine spejle.": "rigtigt",
   "En lastbil kan stoppe lige så hurtigt som en cykel.": "forkert",
   "Man kan altid nå over, før lastbilen svinger.": "forkert",
   "Våde blade kan være glatte.": "rigtigt",
   "Musik i ørerne gør det lettere at høre biler.": "forkert",
   "Det er farligt at stå tæt ved lastbilens førerhus.": "rigtigt",
   "Chaufføren kan høre mig råbe.": "forkert"
  },
  "ask|Du kører forbi parkerede biler. Hvad kigger du efter?": {
   "": "om nogen er ved at stige ud~om bilerne er røde/om der ligger slik på bagsædet"
  },
  "ask|Hvor er det mest sikkert at vente ved rødt lys?": {
   "": "et godt stykke bag lastbilen~lige foran kofangeren/ved siden af førerhuset"
  },
  "ask|Hvordan kan du se, at lastbilen holder tilbage?": {
   "": "Forhjulet står helt stille.~Den er stor./Lygterne er tændt."
  },
  "ask|En bold triller ud på vejen. Hvad gør du?": {
   "": "bremser med det samme~kører efter bolden/ringer med klokken og kører til"
  },
  "ask|Lastbilen ved siden af dig blinker til højre. Hvad gør du?": {
   "": "venter, til den er kørt~kører hurtigt forbi/stiller mig foran den og vinker"
  }
 },
 "G3-887": {
  "match|Hvad hjælper? Træk streger.": {
   "skrubsår #da1-oy5-plaiegenou": "rens med vand, og sæt plaster på",
   "næseblod #nasenbluten": "sid ned, bøj hovedet lidt frem, klem om næsen",
   "forstuvet fod #da3sx-xforstuv": "hold foden i ro, og læg den højt",
   "forbrænding #da3sx-xforbraend": "køl straks med tempereret vand i mindst 20 minutter"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Man henter altid en voksen, når det bløder meget.": "rigtigt",
   "Man spørger, før man hjælper.": "rigtigt",
   "Et plaster holder snavs ude af såret.": "rigtigt",
   "Jord i et sår er godt.": "forkert",
   "Man skal løbe en tur med en forstuvet fod.": "forkert",
   "Man kan ringe 1-1-2, når det er alvorligt.": "rigtigt",
   "Man skal skjule det, når det gør ondt.": "forkert",
   "Man skal lægge is på en forbrænding.": "forkert",
   "Et sår skal renses med vand.": "rigtigt",
   "En forstuvet fod skal have ro.": "rigtigt",
   "En forbrænding skal køles i mindst 20 minutter.": "rigtigt",
   "Ved næseblod bøjer man hovedet lidt frem.": "rigtigt",
   "Ved næseblod lægger man hovedet helt tilbage.": "forkert"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad gør man ved et skrubsår med jord i?": "skyller det med vand~lader jorden sidde/tegner på det",
   "Hvor længe køler man en forbrænding?": "mindst 20 minutter~20 sekunder/til næste dag",
   "Hvad er det første, man spørger om?": "om man må hjælpe~hvad klokken er/hvem der har skylden",
   "Det bløder stadig, selv om I har klemt længe om næsen. Hvad gør du?": "henter en voksen~går ud at lege/lægger hovedet tilbage",
   "Hvem kan man ringe til, når det er alvorligt?": "1-1-2~naboens hund/skolens frugtbod"
  }
 },
 "G2-048": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Personen svarer ikke, men trækker vejret. Så bruger man stabilt sideleje.": "rigtigt",
   "Man går sin vej, når personen ligger på siden.": "forkert",
   "I sideleje kan luften bedre komme ned i lungerne.": "rigtigt",
   "Man bliver hos personen, til hjælpen kommer.": "rigtigt",
   "Man bruger stabilt sideleje, når en ven har slået tåen.": "forkert",
   "Man skal rulle et barn, der er vågent og griner.": "forkert",
   "Man skal give personen noget at drikke.": "forkert",
   "Hovedet skal ligge under en pude.": "forkert",
   "Man ringer altid 1-1-2, når nogen ikke svarer.": "rigtigt",
   "Hovedet skal ligge lidt bagover.": "rigtigt"
  },
  "sort|Har personen brug for stabilt sideleje? Sæt ring om.": {
   "Frida har slået sit knæ og græder.": "nej",
   "Din træner ligger stille og svarer ikke. Du kan mærke hendes ånde.": "ja",
   "Morfar svarer ikke. Hans bryst går op og ned.": "ja",
   "En dame er besvimet på fortovet. Du kan høre hende trække vejret.": "ja",
   "Din mor sover og vågner, når du kalder.": "nej",
   "Bilal har næseblod.": "nej",
   "En mand svarer ikke og trækker ikke vejret.": "nej"
  }
 },
 "G3-031": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Man må lege med redningskransen, når der er mange voksne.": "forkert",
   "En redningskrans kan holde en person oppe.": "rigtigt",
   "Man skal aldrig bade alene.": "rigtigt",
   "Man ringer 1-1-2 med det samme.": "rigtigt",
   "Man må gerne tage redningskransen med hjem.": "forkert",
   "Man bliver altid selv på land, når man hjælper.": "rigtigt",
   "Man råber på en voksen.": "rigtigt",
   "Man springer straks i for at hjælpe.": "forkert",
   "Man svømmer ud og henter den, der råber.": "forkert",
   "Man løber hjem og siger det i morgen.": "forkert"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad gør en redningskrans?": "holder en person oppe~gør vandet mindre koldt og salt/sender en besked",
   "Hvem må tage redningskransen ned?": "den, der skal redde nogen~den, der samler på dem/den, der vil lege",
   "Hvorfor springer du ikke selv i?": "Så er der to, der skal reddes.~Så bliver mit tøj vådt og tungt at gå hjem i./Så bliver vandet koldt.",
   "Hvad skal 1-1-2 vide, når du ringer fra stranden?": "nummeret på skiltet~hvad du skal spise/hvor varmt vandet er i dag",
   "Hvad er K 507?": "et redningsnummer~en adresse på en butik/en temperatur",
   "Hvad er E 138?": "et redningsnummer~en adresse på en butik/en temperatur",
   "Hvad er C 214?": "et redningsnummer~en adresse på en butik/en temperatur"
  }
 },
 "G3-607": {
  "match|Hvad gør man? Træk streger.": {
   "#da1-sy5-fenetreappel": "Vink fra vinduet, så brandfolkene ser dig.",
   "#da1-sy5-sortirporte": "Gå ud, og luk døren efter dig.",
   "#da1-sy5-escalierfumee": "Er der røg på trappen, så luk døren, og vent ved vinduet.",
   "#da1-sy5-pointrencontre": "Mød de andre på det sted, I har aftalt.",
   "#brannbil": "Ring 1-1-2, så kommer brandbilen."
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Man gemmer sig under sengen.": "forkert",
   "Man lukker døren efter sig.": "rigtigt",
   "En røgalarm skal testes.": "rigtigt",
   "Man åbner alle døre og vinduer.": "forkert",
   "Man tager batteriet ud af røgalarmen.": "forkert",
   "Man løber ind igen efter sin bamse.": "forkert",
   "Man venter med at ringe, til ilden er slukket.": "forkert",
   "Er der røg, holder man sig lavt.": "rigtigt",
   "Alle i familien skal kende stedet, hvor man mødes.": "rigtigt",
   "Man bliver ude, når man er kommet ud.": "rigtigt"
  },
  "ask|Hvornår ringer du 1-1-2?": {
   "": "når jeg er kommet ud~når jeg har fundet mit tøj/næste dag"
  },
  "ask|Hvorfor lukker man døren?": {
   "": "Så breder røgen sig langsommere.~Så fryser man ikke ude på gaden./Så larmer alarmen mindre."
  },
  "ask|Der er røg i gangen. Hvad gør du?": {
   "": "lukker døren og vinker fra vinduet~løber gennem røgen/tænder en ventilator"
  },
  "ask|Alarmen hyler om natten. Hvad gør du?": {
   "": "vækker de andre og går ud~leder efter mine sko/lægger mig til at sove igen"
  },
  "ask|Katten er stadig inde. Hvad gør du?": {
   "": "siger det til brandfolkene~går ind efter den/kalder fra trappen"
  }
 },
 "G3-429": {
  "letters|Hvilket job er det? Skriv bogstavet.": {
   "butiksassistent": "butik",
   "tømrer": "tomrer",
   "sygeplejerske": "sygeplejer",
   "buschauffør": "buschauf",
   "gartner": "gartner"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Man kan skifte job, når man er voksen.": "rigtigt",
   "Kun mænd kan reparere biler.": "forkert",
   "Kun kvinder kan klippe hår.": "forkert",
   "Piger er for svage til at blive brandmænd.": "forkert",
   "En mand kan være sygeplejerske.": "rigtigt",
   "Drenge må ikke passe små børn.": "forkert",
   "Man skal have det samme job som sin far.": "forkert",
   "Alle har lov til selv at vælge job.": "rigtigt",
   "En kvinde kan være tømrer.": "rigtigt",
   "En pædagog kan være både en mand og en kvinde.": "rigtigt"
  },
  "sort|Hvem laver det? Sæt kryds.": {
   "sætter en lampe op": "Sara",
   "klipper hår": "Yusuf",
   "regner ud, om broen kan holde": "Alma",
   "leger med børn i børnehaven": "Mikkel",
   "trækker ledninger i et hus": "Sara",
   "saver et bræt over": "Ida",
   "måler blodtryk": "Jonas",
   "låner bøger ud": "Emil",
   "åbner dørene ved stoppestedet": "Fatima",
   "giver medicin til en syg": "Jonas",
   "former rundstykker": "Oskar",
   "skriver en recept": "Karla",
   "ælter dej kl. 4 om morgenen": "Oskar",
   "skifter olie på en bil": "Lina",
   "syr en kappe til et skuespil": "Ali",
   "smager på suppen": "Malte",
   "steger fisk til gæsterne": "Malte",
   "lander i Billund": "Sofie",
   "giver en hund medicin": "Omar",
   "bygger en væg": "Ella",
   "planter roser": "Lars",
   "synger for de små": "Viktor",
   "finder en stjålet cykel": "Freja",
   "undersøger en tand": "Amina",
   "borer et hul i en tand": "Amina",
   "farver hår": "Yusuf",
   "tegner en bro": "Alma",
   "hjælper med at finde en bog": "Emil",
   "undersøger et ondt øre": "Karla",
   "reparerer en motor": "Lina",
   "ser på en syg ko": "Omar",
   "flyver til Norge": "Sofie",
   "klipper en hæk": "Lars",
   "skifter ble på et lille barn": "Viktor",
   "kører folk til stationen": "Fatima",
   "lægger bukser op": "Ali",
   "lægger mursten": "Ella",
   "standser en bil, der kører for stærkt": "Freja",
   "trøster et barn, der er faldet": "Mikkel",
   "bygger et tag": "Ida"
  },
  "ask|Hvad er det vigtigste, når man vælger job?": {
   "": "hvad man har lyst til og kan lære~hvad naboen siger, at man skal/om man er dreng, pige eller den ældste"
  },
  "ask|Hvad hjælper, når man vil prøve et job af?": {
   "": "at besøge arbejdspladsen~at gætte/at spørge nogen, der aldrig har prøvet det"
  },
  "ask|Hvorfor tror nogle, at tømrere altid er mænd?": {
   "": "De har mest set mænd i jobbet.~Der står det på hammeren./Kvinder kan ikke lide lugten af træ."
  },
  "ask|Hvem kan lære at blive pilot?": {
   "": "den, der tager uddannelsen~kun den, der er høj/kun mænd"
  },
  "ask|Et barn siger: »Drenge kan ikke være pædagoger.« Hvad er sandt?": {
   "": "Der er mange mandlige pædagoger.~Børnehaver er kun for piger./Det er forbudt i loven."
  }
 },
 "G3-427": {
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Det er kun lidt af vores tøj, der bliver syet i Danmark.": "rigtigt",
   "En skrædder syr tøj.": "rigtigt",
   "Garn kan laves af både uld og bomuld.": "rigtigt",
   "I 1820 havde mange familier en symaskine.": "forkert",
   "Mange fabrikker i Herning har lavet tøj.": "rigtigt",
   "En fabrik laver kun én trøje om året.": "forkert",
   "Bomuld kommer fra køer.": "forkert",
   "En T-shirt vokser på et træ.": "forkert",
   "For 200 år siden købte alle tøj på nettet.": "forkert",
   "Uld kommer fra får.": "rigtigt"
  },
  "sort|Hvilken trøje er det? Sæt kryds.": {
   "blev strikket i hånden": "A",
   "er lavet af gårdens egen uld": "A",
   "har sejlet med skib": "C",
   "er lavet på en maskine i Herning": "B",
   "er lavet af bomuld, der er dyrket langt væk": "C",
   "tog mange aftener at lave": "A",
   "er fra 1950": "B",
   "blev syet færdig af en syerske i Danmark": "B",
   "har været i flere lande": "C"
  },
  "ask|Hvad gør en skrædder?": {
   "": "syr tøj, så det passer til én person~fælder træer/sejler tøj over havet i store kasser"
  },
  "ask|Hvorfor er tøj blevet billigere?": {
   "": "Maskiner laver meget på kort tid.~Der er kommet flere får på markerne./Tøj er blevet mindre."
  },
  "ask|Hvad er godt ved at strikke selv?": {
   "": "Man kan lave det, som man vil have det.~Det går hurtigere end på en fabrik./Man slipper for at bruge garn."
  },
  "ask|Hvad laver man garn af?": {
   "": "uld eller bomuld~papir/sten"
  },
  "ask|Hvad betyder det, at tøj har rejst langt?": {
   "": "Det er lavet i et andet land.~Det er for stort til en almindelig krop./Det er gammelt."
  }
 },
 "G3-894": {
  "sort|Er det en indtægt eller en udgift? Sæt ring om.": {
   "Du fejer gården for naboen og får 50 kr.": "indtægt",
   "Du får pant for flasker: 12 kr.": "indtægt",
   "Farmor giver dig 100 kr. i gave.": "indtægt",
   "Du køber en bold til 80 kr.": "udgift",
   "Du sælger dit gamle legetøj for 75 kr.": "indtægt",
   "Du betaler 45 kr. for at komme i svømmehallen.": "udgift",
   "Du får 40 kr. i lommepenge.": "indtægt",
   "Du køber en gave til en ven for 60 kr.": "udgift",
   "Du køber et blad til 30 kr.": "udgift",
   "Du køber en is til 25 kr.": "udgift"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad sker der, når udgifterne er større end indtægterne?": "Man mangler penge.~Der sker ikke noget./Man får flere penge.",
   "Hvad er en indtægt?": "penge, man får~penge, man bruger/penge, man taber",
   "Hvad betyder det at spare op?": "at gemme penge til senere~at bruge dem med det samme/at låne af en ven",
   "Hvad er et budget?": "en plan for penge~en pung/en slags bank",
   "Hvad er en udgift?": "penge, man bruger~penge i udlandet/penge, man får"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Man skal bruge alle sine penge hver uge.": "forkert",
   "Når man sparer op, gemmer man penge.": "rigtigt",
   "En indtægt er penge, man får.": "rigtigt",
   "En is, man køber, kan være en indtægt.": "forkert",
   "Et budget er kun for voksne.": "forkert",
   "Man kan låne bøger uden at betale.": "rigtigt",
   "Et budget er en plan.": "rigtigt",
   "Børn med få penge er dårlige til at spare.": "forkert",
   "Penge vokser i sparebøssen, når man ryster den.": "forkert",
   "Pant på flasker kan være en indtægt.": "rigtigt"
  }
 },
 "G3-901": {
  "sort|Er det med omtanke? Sæt ring om.": {
   "købe en brugt cykel": "ja",
   "bytte spil med en ven": "ja",
   "spørge sig selv: »Har jeg brug for det?«": "ja",
   "købe noget, bare fordi en ven har det": "nej",
   "købe tre ens bolde, fordi der er tilbud": "nej",
   "smide mad ud, fordi man købte for meget": "nej",
   "købe ny skoletaske, fordi farven er kedelig": "nej",
   "låne en bog på biblioteket": "ja",
   "smide en lampe ud, fordi pæren er gået": "nej",
   "reparere hullet i jakken": "ja",
   "købe mælk, der snart er for gammel, og drikke den i dag": "ja"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Tilbud kan få os til at købe for meget.": "rigtigt",
   "Man kan ikke reparere en cykel.": "forkert",
   "Noget brugt kan være lige så godt som nyt.": "rigtigt",
   "Dyrt er altid bedst.": "forkert",
   "Man sparer penge, når man låner ting i stedet for at købe dem.": "rigtigt",
   "Ø-mærket står på økologiske fødevarer.": "rigtigt",
   "Ø-mærket betyder, at varen er fra en ø.": "forkert",
   "Nye ting laver sig selv.": "forkert",
   "Man behøver ikke altid at købe nyt.": "rigtigt",
   "Et tilbud betyder, at man har brug for varen.": "forkert"
  },
  "fill|Hvad kan man gøre i stedet for at købe nyt?": {
   "Maltes støvler er blevet for små, men de er hele.": "give dem videre",
   "Karla vil læse en bog, der er udkommet for længe siden.": "låne den",
   "Signes cykel er punkteret.": "reparere den",
   "Ali skal bruge et telt til én weekend.": "låne det",
   "Oskar er træt af sit puslespil og vil have et andet.": "bytte det",
   "Bukserne har fået et hul på knæet.": "reparere dem"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad viser Ø-mærket?": "at maden er økologisk~at maden er dansk/at maden smager af sukker",
   "Hvad spørger man sig selv om først?": "Har jeg brug for det?~Er det rødt?/Har min nabo det?",
   "Hvad er godt ved at købe brugt?": "Tingen får et længere liv.~Den er altid i stykker, når man får den./Den er altid ny.",
   "»Køb tre, betal for to!« Hvad tænker du?": "Har jeg brug for tre?~Jeg skal skynde mig./Tre er altid bedre.",
   "Hvor kan man låne bøger gratis?": "på biblioteket~i svømmehallen/på posthuset"
  }
 },
 "G2-049": {
  "fill|Skriv svaret.": {
   "Hvornår møder Mette? @Mette er tømrer. Hun møder kl. 7 på en byggeplads. Det bedste er at se et tag bl": "kl. 7",
   "Hvor arbejder hun? @Mette er tømrer. Hun møder kl. 7 på en byggeplads. Det bedste er at se et tag bl": "på en byggeplads",
   "Hvad beskytter hende? @Mette er tømrer. Hun møder kl. 7 på en byggeplads. Det bedste er at se et tag bl": "hjelm og sikkerhedssko",
   "Hvornår arbejder Yusuf? @Yusuf er sygeplejerske på et hospital. Han arbejder om natten. Det bedste er, nå": "om natten",
   "Hvor arbejder han? @Yusuf er sygeplejerske på et hospital. Han arbejder om natten. Det bedste er, nå": "på et hospital",
   "Hvad beskytter ham? @Yusuf er sygeplejerske på et hospital. Han arbejder om natten. Det bedste er, nå": "handsker og rene hænder",
   "Hvornår arbejder Alma også? @Alma arbejder i et supermarked. Hun er der også i weekenden. Det bedste er at ta": "i weekenden",
   "Hvor arbejder hun? @Alma arbejder i et supermarked. Hun er der også i weekenden. Det bedste er at ta": "i et supermarked",
   "Hvad beskytter hende? @Alma arbejder i et supermarked. Hun er der også i weekenden. Det bedste er at ta": "gode sko og pauser",
   "Hvornår begynder Karim? @Karim kører bus i byen. Han begynder kl. 5, når det er mørkt. Det bedste er, når": "kl. 5",
   "Hvor arbejder han? @Karim kører bus i byen. Han begynder kl. 5, når det er mørkt. Det bedste er, når": "i en bus i byen",
   "Hvad beskytter ham? @Karim kører bus i byen. Han begynder kl. 5, når det er mørkt. Det bedste er, når": "sele og pauser",
   "Hvornår møder Jonas om sommeren? @Jonas er gartner i en park. Om sommeren møder han kl. 6. Det bedste er at være u": "kl. 6",
   "Hvor arbejder han? @Jonas er gartner i en park. Om sommeren møder han kl. 6. Det bedste er at være u": "i en park",
   "Hvad beskytter ham? @Jonas er gartner i en park. Om sommeren møder han kl. 6. Det bedste er at være u": "solhat og knæpuder"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Alle møder på arbejde kl. 8.": "forkert",
   "Sikkerhedssko er til at danse i.": "forkert",
   "Nogle arbejder, mens andre sover.": "rigtigt",
   "Kolleger er dem, man arbejder sammen med.": "rigtigt",
   "Ingen arbejder i weekenden.": "forkert",
   "En hjelm kan beskytte hovedet.": "rigtigt",
   "Alle har brug for pauser på et arbejde.": "rigtigt",
   "Man får løn, før man har søgt et job.": "forkert",
   "Man får løn for sit arbejde.": "rigtigt",
   "Et godt job er det samme som høj løn.": "forkert"
  },
  "sort|Hvem passer det på? Sæt kryds.": {
   "arbejder på en byggeplads": "Mette",
   "står op hele dagen": "Alma",
   "hjælper syge mennesker": "Yusuf",
   "bruger handsker": "Yusuf",
   "har hjelm på": "Mette",
   "arbejder i en park": "Jonas",
   "møder kl. 6 om sommeren": "Jonas",
   "har sele på": "Karim",
   "begynder kl. 5": "Karim",
   "begynder kl. 7": "Mette",
   "arbejder også i weekenden": "Alma",
   "sidder stille i mange timer": "Karim",
   "har bløde knæpuder": "Jonas",
   "arbejder om natten": "Yusuf",
   "taler med kunder": "Alma"
  }
 },
 "G2-050": {
  "match|Hvilket job passer? Træk streger.": {
   "Jeg kan godt lide at passe dyr.": "dyrepasser",
   "Jeg kan godt lide at forklare ting.": "lærer",
   "Jeg kan godt lide at bygge med træ.": "tømrer",
   "Jeg kan godt lide at trøste andre.": "sygeplejerske",
   "Jeg kan godt lide planter og haver.": "gartner",
   "Jeg kan godt lide at lave mad.": "kok"
  },
  "sort|Hvilken vej er det? Sæt ring om.": {
   "Man kan søge ind på universitetet bagefter.": "gymnasium",
   "Man læser mange fag i tre år.": "gymnasium",
   "Man kan blive tømrer.": "erhvervsuddannelse",
   "Man kan blive frisør.": "erhvervsuddannelse",
   "Man bliver ikke færdig til ét bestemt job.": "gymnasium",
   "Man skifter mellem skole og praktik.": "erhvervsuddannelse",
   "Man lærer hos en mester.": "erhvervsuddannelse"
  },
  "tf|Er det rigtigt eller forkert? Sæt ring om.": {
   "Man må altid gerne ændre sit mål.": "rigtigt",
   "Man kan bede om hjælp.": "rigtigt",
   "Man skal nå sit mål på én dag.": "forkert",
   "Man lærer også af det, der gik galt.": "rigtigt",
   "Det er godt at vide, hvornår man vil se på målet igen.": "rigtigt",
   "Man skal holde op, når man laver en fejl.": "forkert",
   "Et godt mål er noget, ingen kan nå.": "forkert",
   "Man skal have det samme mål som sin ven.": "forkert",
   "Et mål er lettere, når man begynder med et lille skridt.": "rigtigt",
   "Kun voksne kan have mål.": "forkert"
  }
 }
};
const PLACE = {"G3-733":{"tidslinje":{"Huset fik internet. (1999)":[555.4444444444445,27.04],"Huset fik telefon. (1948)":[209.77777777777777,27.04],"Familien købte et fjernsyn. (1962)":[304.6666666666667,27.04],"Radioen kom til huset. (1926)":[60.666666666666664,27.04],"Familien købte et fjernsyn. (1966)":[331.77777777777777,27.04],"Huset fik internet. (2000)":[562.2222222222222,27.04],"Radioen kom til huset. (1925)":[53.888888888888886,27.04],"Huset fik telefon. (1953)":[243.66666666666666,27.04],"Huset fik telefon. (1951)":[230.11111111111111,27.04],"Huset fik internet. (2001)":[569,27.04],"Familien købte et fjernsyn. (1963)":[311.44444444444446,27.04],"Radioen kom til huset. (1928)":[74.22222222222223,27.04],"Huset fik telefon. (1950)":[223.33333333333331,27.04],"Radioen kom til huset. (1931)":[94.55555555555556,27.04],"Familien købte et fjernsyn. (1969)":[352.1111111111111,27.04],"Huset fik internet. (2002)":[575.7777777777777,27.04],"Radioen kom til huset. (1929)":[81,27.04],"Familien købte et fjernsyn. (1960)":[291.1111111111111,27.04],"Huset fik internet. (1998)":[548.6666666666666,27.04],"Huset fik telefon. (1945)":[189.44444444444446,27.04]}},"G3-232":{"tidslinje":{"bronzealder":[497.02000000000004,27.04],"bondestenalder":[422.6,27.04],"jernalder":[548.26,27.04],"jægerstenalder":[209.1,27.04],"vikingetid":[590.96,27.04]}},"G3-229":{"moedding":{"tak fra en hjort":[462,87.04],"trækul":[506,116.04],"potteskår":[620,101.04],"østersskal":[130,111.04],"fiskeben":[252,79.04],"stykke flint":[356,125.04]}},"G3-199":{"soltur":{"Solen sejler tilbage i mørket.":[430,145.04],"Hesten trækker solen over himlen.":[337,79.04],"Solen går ned.":[614,61.04],"Solen står op.":[60,61.04]}},"G3-198":{"marked":{"perler af glas":[214,151.04],"knive af jern":[434,151.04],"skind":[544,151.04],"kværnsten til korn":[650,151.04],"kamme af hjortetak":[104,151.04],"sko af læder":[324,151.04]}},"G3-736":{"tidslinje":{"fast tv i Danmark (1951)":[346.52941176470586,27.04],"mobil til lommen (1990’erne)":[493.64705882352945,27.04],"Bells telefon (1876)":[77.41176470588235,27.04],"Statsradiofonien begynder (1925)":[253.23529411764704,27.04]}},"G3-709":{"staaf":{"Guld":[54,104],"Bobbel":[54,128.3],"gården":[54,152.7],"eventyr":[54,79.7],"krimi":[54,104],"fangeleg":[54,104],"sjipning":[54,128.3],"ærte":[54,128.3],"gulerod":[54,79.7]}},"G2-044":{"kurve":{"Sorgen bliver til håb.":[604,61.04],"Alle råber glade, da Jesus rider ind i byen.":[140,73.04],"Jesus dør, og hans mor græder.":[440,123.04],"Jesus siger, at en af dem vil svigte ham.":[290,123.04],"Folk jubler og lægger grene på vejen.":[140,73.04],"Kvinderne ser, at graven er tom, og løber af sted.":[604,61.04],"Vennerne spiser sammen, men er urolige.":[290,123.04],"Alt er mørkt, og vennerne er kede af det.":[440,123.04]}},"G3-731":{"cykel":{"ringeklokken":[322,29.88],"refleksen bagpå":[76,135.88],"baglygten":[130,71.88],"bremserne":[474,127.88],"forlygten":[530,65.88]}},"G3-732":{"blindvinkel":{"et stykke bag lastbilen":[362,255.46],"til højre for førerhuset":[362,87.46],"lige foran lastbilen":[120,31.46]},"gade":{"Den triller, og der kommer nok nogen efter.":[372,169.04],"Det er vådt og glat i efteråret.":[206,93.04],"Chaufføren skal ud mellem to pæle og ser dig for sent.":[320,41.04],"Nogen stiger ud uden at kigge.":[98,153.04],"Bilen kører ud over cykelstien.":[320,41.04],"Den svinger til højre ind over cykelstien.":[520,139.04],"Døren går op, og cyklisten kører ind i den.":[98,153.04],"Et barn løber ud på vejen efter den.":[372,169.04],"Der er et stort område, som chaufføren ikke kan se.":[520,139.04],"Hjulet skrider, og man vælter.":[206,93.04]}},"G3-031":{"havn":{"redningskransen":[17,47.04],"skiltet med redningsnummer":[200,31.04],"barnet i vandet":[474,123.04],"stigen":[372,183.04]}},"G3-607":{"plan":{"man går aldrig fra den varme gryde her":[352,211.04],"stedet, hvor man tæller, om alle er ude":[148,267.04],"her går familien ud, når det brænder":[196,257.04],"her kan man vinke til brandfolkene":[90,35.04],"her starter en brand let, når man laver mad":[352,211.04],"her hyler det, når der er røg":[178,163.04],"en anden vej til hjælp fra værelset":[90,35.04],"den hurtigste vej ud":[196,257.04],"den skal testes jævnligt":[178,163.04],"her mødes familien udenfor":[148,267.04]}}};
const SEQ = {
 "G3-416": {
  "Byen bliver købstad. < En stor brand ødelægger gaderne ved torvet.": 1,
  "Byen bliver købstad. < Jernbanen når byen.": 1,
  "Byen bliver købstad. < En fabrik med 200 arbejdere åbner.": 1,
  "Byen bliver købstad. < Fabrikken lukker.": 1,
  "En stor brand ødelægger gaderne ved torvet. < Jernbanen når byen.": 1,
  "En stor brand ødelægger gaderne ved torvet. < En fabrik med 200 arbejdere åbner.": 1,
  "En stor brand ødelægger gaderne ved torvet. < Fabrikken lukker.": 1,
  "Jernbanen når byen. < En fabrik med 200 arbejdere åbner.": 1,
  "Jernbanen når byen. < Fabrikken lukker.": 1,
  "En fabrik med 200 arbejdere åbner. < Fabrikken lukker.": 1
 },
 "G3-231": {
  "Tyk is dækker det meste af landet. #istiden-1 < Det bliver varmere, og isen smelter. #istiden-2": 1,
  "Tyk is dækker det meste af landet. #istiden-1 < Isen er væk. Der ligger sten og grus tilbage. #istiden-3": 1,
  "Tyk is dækker det meste af landet. #istiden-1 < Mennesker slår lejr ved vandet. #da3sx-xtundralejr": 1,
  "Det bliver varmere, og isen smelter. #istiden-2 < Isen er væk. Der ligger sten og grus tilbage. #istiden-3": 1,
  "Det bliver varmere, og isen smelter. #istiden-2 < Mennesker slår lejr ved vandet. #da3sx-xtundralejr": 1,
  "Isen er væk. Der ligger sten og grus tilbage. #istiden-3 < Mennesker slår lejr ved vandet. #da3sx-xtundralejr": 1
 },
 "G3-734": {
  "Solen står op, og ilden bliver tændt igen. < Far og Bjørn tømmer fiskefælden og finder tre ål.": 1,
  "Solen står op, og ilden bliver tændt igen. < Alle spiser stegte ål ved ilden.": 1,
  "Solen står op, og ilden bliver tændt igen. < Mor viser Lin, hvordan man slår en skarp flintflække.": 1,
  "Solen står op, og ilden bliver tændt igen. < Det bliver mørkt, og bedstemor fortæller ved gløderne.": 1,
  "Far og Bjørn tømmer fiskefælden og finder tre ål. < Alle spiser stegte ål ved ilden.": 1,
  "Far og Bjørn tømmer fiskefælden og finder tre ål. < Mor viser Lin, hvordan man slår en skarp flintflække.": 1,
  "Far og Bjørn tømmer fiskefælden og finder tre ål. < Det bliver mørkt, og bedstemor fortæller ved gløderne.": 1,
  "Alle spiser stegte ål ved ilden. < Mor viser Lin, hvordan man slår en skarp flintflække.": 1,
  "Alle spiser stegte ål ved ilden. < Det bliver mørkt, og bedstemor fortæller ved gløderne.": 1,
  "Mor viser Lin, hvordan man slår en skarp flintflække. < Det bliver mørkt, og bedstemor fortæller ved gløderne.": 1,
  "Solen står op, og ilden bliver tændt igen. < Far og Ravn tømmer fiskefælden og finder tre ål.": 1,
  "Solen står op, og ilden bliver tændt igen. < Mor viser Alk, hvordan man slår en skarp flintflække.": 1,
  "Far og Ravn tømmer fiskefælden og finder tre ål. < Alle spiser stegte ål ved ilden.": 1,
  "Far og Ravn tømmer fiskefælden og finder tre ål. < Mor viser Alk, hvordan man slår en skarp flintflække.": 1,
  "Far og Ravn tømmer fiskefælden og finder tre ål. < Det bliver mørkt, og bedstemor fortæller ved gløderne.": 1,
  "Alle spiser stegte ål ved ilden. < Mor viser Alk, hvordan man slår en skarp flintflække.": 1,
  "Mor viser Alk, hvordan man slår en skarp flintflække. < Det bliver mørkt, og bedstemor fortæller ved gløderne.": 1,
  "Solen står op, og ilden bliver tændt igen. < Far og Ulv tømmer fiskefælden og finder tre ål.": 1,
  "Solen står op, og ilden bliver tændt igen. < Mor viser Sil, hvordan man slår en skarp flintflække.": 1,
  "Far og Ulv tømmer fiskefælden og finder tre ål. < Alle spiser stegte ål ved ilden.": 1,
  "Far og Ulv tømmer fiskefælden og finder tre ål. < Mor viser Sil, hvordan man slår en skarp flintflække.": 1,
  "Far og Ulv tømmer fiskefælden og finder tre ål. < Det bliver mørkt, og bedstemor fortæller ved gløderne.": 1,
  "Alle spiser stegte ål ved ilden. < Mor viser Sil, hvordan man slår en skarp flintflække.": 1,
  "Mor viser Sil, hvordan man slår en skarp flintflække. < Det bliver mørkt, og bedstemor fortæller ved gløderne.": 1,
  "Solen står op, og ilden bliver tændt igen. < Far og Odder tømmer fiskefælden og finder tre ål.": 1,
  "Solen står op, og ilden bliver tændt igen. < Mor viser Siv, hvordan man slår en skarp flintflække.": 1,
  "Far og Odder tømmer fiskefælden og finder tre ål. < Alle spiser stegte ål ved ilden.": 1,
  "Far og Odder tømmer fiskefælden og finder tre ål. < Mor viser Siv, hvordan man slår en skarp flintflække.": 1,
  "Far og Odder tømmer fiskefælden og finder tre ål. < Det bliver mørkt, og bedstemor fortæller ved gløderne.": 1,
  "Alle spiser stegte ål ved ilden. < Mor viser Siv, hvordan man slår en skarp flintflække.": 1,
  "Mor viser Siv, hvordan man slår en skarp flintflække. < Det bliver mørkt, og bedstemor fortæller ved gløderne.": 1,
  "Solen står op, og ilden bliver tændt igen. < Far og Falk tømmer fiskefælden og finder tre ål.": 1,
  "Solen står op, og ilden bliver tændt igen. < Mor viser Rav, hvordan man slår en skarp flintflække.": 1,
  "Far og Falk tømmer fiskefælden og finder tre ål. < Alle spiser stegte ål ved ilden.": 1,
  "Far og Falk tømmer fiskefælden og finder tre ål. < Mor viser Rav, hvordan man slår en skarp flintflække.": 1,
  "Far og Falk tømmer fiskefælden og finder tre ål. < Det bliver mørkt, og bedstemor fortæller ved gløderne.": 1,
  "Alle spiser stegte ål ved ilden. < Mor viser Rav, hvordan man slår en skarp flintflække.": 1,
  "Mor viser Rav, hvordan man slår en skarp flintflække. < Det bliver mørkt, og bedstemor fortæller ved gløderne.": 1
 },
 "G3-032": {
  "Folk vælger en stor sten på marken. < De lægger runde stammer foran stenen.": 1,
  "Folk vælger en stor sten på marken. < Mange trækker stenen hen over stammerne med reb.": 1,
  "Folk vælger en stor sten på marken. < De bygger en skråning af jord op til kammeret.": 1,
  "Folk vælger en stor sten på marken. < Stenen trækkes op ad skråningen og bliver til loft.": 1,
  "De lægger runde stammer foran stenen. < Mange trækker stenen hen over stammerne med reb.": 1,
  "De lægger runde stammer foran stenen. < De bygger en skråning af jord op til kammeret.": 1,
  "De lægger runde stammer foran stenen. < Stenen trækkes op ad skråningen og bliver til loft.": 1,
  "Mange trækker stenen hen over stammerne med reb. < De bygger en skråning af jord op til kammeret.": 1,
  "Mange trækker stenen hen over stammerne med reb. < Stenen trækkes op ad skråningen og bliver til loft.": 1,
  "De bygger en skråning af jord op til kammeret. < Stenen trækkes op ad skråningen og bliver til loft.": 1
 },
 "G3-199": {
  "En mand pløjer i mosen. < Han ser en hest af bronze i jorden.": 1,
  "En mand pløjer i mosen. < Børnene leger med hesten.": 1,
  "En mand pløjer i mosen. < Museets folk graver og finder skiven.": 1,
  "Han ser en hest af bronze i jorden. < Børnene leger med hesten.": 1,
  "Han ser en hest af bronze i jorden. < Museets folk graver og finder skiven.": 1,
  "Børnene leger med hesten. < Museets folk graver og finder skiven.": 1,
  "En bonde graver i en høj. < Han støder på en kiste.": 1,
  "En bonde graver i en høj. < Han skriver til museet.": 1,
  "En bonde graver i en høj. < Forskere åbner kisten og ser kvinden.": 1,
  "Han støder på en kiste. < Han skriver til museet.": 1,
  "Han støder på en kiste. < Forskere åbner kisten og ser kvinden.": 1,
  "Han skriver til museet. < Forskere åbner kisten og ser kvinden.": 1
 },
 "G3-236": {
  "Hammeren er væk. < Trym vil giftes med Freja.": 1,
  "Hammeren er væk. < Thor får brudekjole på.": 1,
  "Hammeren er væk. < Bruden spiser en hel okse.": 1,
  "Hammeren er væk. < Thor griber hammeren.": 1,
  "Trym vil giftes med Freja. < Thor får brudekjole på.": 1,
  "Trym vil giftes med Freja. < Bruden spiser en hel okse.": 1,
  "Trym vil giftes med Freja. < Thor griber hammeren.": 1,
  "Thor får brudekjole på. < Bruden spiser en hel okse.": 1,
  "Thor får brudekjole på. < Thor griber hammeren.": 1,
  "Bruden spiser en hel okse. < Thor griber hammeren.": 1
 },
 "G3-426": {
  "Tøjet ligger i blød natten over. < Vandet koger i gruekedlen.": 1,
  "Tøjet ligger i blød natten over. < Pletterne bliver gnubbet væk på vaskebrættet.": 1,
  "Tøjet ligger i blød natten over. < Tøjet skylles i rent vand.": 1,
  "Tøjet ligger i blød natten over. < Tøjet hænger på snoren og tørrer.": 1,
  "Vandet koger i gruekedlen. < Pletterne bliver gnubbet væk på vaskebrættet.": 1,
  "Vandet koger i gruekedlen. < Tøjet skylles i rent vand.": 1,
  "Vandet koger i gruekedlen. < Tøjet hænger på snoren og tørrer.": 1,
  "Pletterne bliver gnubbet væk på vaskebrættet. < Tøjet skylles i rent vand.": 1,
  "Pletterne bliver gnubbet væk på vaskebrættet. < Tøjet hænger på snoren og tørrer.": 1,
  "Tøjet skylles i rent vand. < Tøjet hænger på snoren og tørrer.": 1
 },
 "G3-041": {
  "Familien sparer op til billetten. < De siger farvel på banegården.": 1,
  "Familien sparer op til billetten. < Skibet sejler over Atlanten.": 1,
  "Familien sparer op til billetten. < De går i land i New York.": 1,
  "Familien sparer op til billetten. < De kører med tog til Midtvesten.": 1,
  "De siger farvel på banegården. < Skibet sejler over Atlanten.": 1,
  "De siger farvel på banegården. < De går i land i New York.": 1,
  "De siger farvel på banegården. < De kører med tog til Midtvesten.": 1,
  "Skibet sejler over Atlanten. < De går i land i New York.": 1,
  "Skibet sejler over Atlanten. < De kører med tog til Midtvesten.": 1,
  "De går i land i New York. < De kører med tog til Midtvesten.": 1
 },
 "G3-078": {
  "Danmark bliver besat den 9. april 1940. < Mange flygter over Øresund i oktober 1943.": 1,
  "Danmark bliver besat den 9. april 1940. < Radioen siger om aftenen den 4. maj 1945, at Danmark er frit.": 1,
  "Danmark bliver besat den 9. april 1940. < Folk fejrer friheden i gaderne den 5. maj.": 1,
  "Mange flygter over Øresund i oktober 1943. < Radioen siger om aftenen den 4. maj 1945, at Danmark er frit.": 1,
  "Mange flygter over Øresund i oktober 1943. < Folk fejrer friheden i gaderne den 5. maj.": 1,
  "Radioen siger om aftenen den 4. maj 1945, at Danmark er frit. < Folk fejrer friheden i gaderne den 5. maj.": 1
 },
 "G3-243": {
  "Kongen bestemmer alene. < Folk går til kongen og kræver frihed.": 1,
  "Kongen bestemmer alene. < Kongen skriver under på grundloven i 1849.": 1,
  "Kongen bestemmer alene. < Kvinder kommer med til at stemme i 1915.": 1,
  "Folk går til kongen og kræver frihed. < Kongen skriver under på grundloven i 1849.": 1,
  "Folk går til kongen og kræver frihed. < Kvinder kommer med til at stemme i 1915.": 1,
  "Kongen skriver under på grundloven i 1849. < Kvinder kommer med til at stemme i 1915.": 1
 },
 "G3-037": {
  "Et medlem foreslår en ny lov. < Folketinget taler om forslaget tre gange.": 1,
  "Et medlem foreslår en ny lov. < Medlemmerne stemmer, og flertallet siger ja.": 1,
  "Et medlem foreslår en ny lov. < Kongen skriver under.": 1,
  "Et medlem foreslår en ny lov. < Alle i landet skal følge loven.": 1,
  "Folketinget taler om forslaget tre gange. < Medlemmerne stemmer, og flertallet siger ja.": 1,
  "Folketinget taler om forslaget tre gange. < Kongen skriver under.": 1,
  "Folketinget taler om forslaget tre gange. < Alle i landet skal følge loven.": 1,
  "Medlemmerne stemmer, og flertallet siger ja. < Kongen skriver under.": 1,
  "Medlemmerne stemmer, og flertallet siger ja. < Alle i landet skal følge loven.": 1,
  "Kongen skriver under. < Alle i landet skal følge loven.": 1
 },
 "G3-415": {
  "Eleverne får en idé. < Elevrådet skriver et brev.": 1,
  "Eleverne får en idé. < Byrådet taler om det på et møde.": 1,
  "Eleverne får en idé. < Byrådet stemmer.": 1,
  "Eleverne får en idé. < Arbejdet går i gang.": 1,
  "Elevrådet skriver et brev. < Byrådet taler om det på et møde.": 1,
  "Elevrådet skriver et brev. < Byrådet stemmer.": 1,
  "Elevrådet skriver et brev. < Arbejdet går i gang.": 1,
  "Byrådet taler om det på et møde. < Byrådet stemmer.": 1,
  "Byrådet taler om det på et møde. < Arbejdet går i gang.": 1,
  "Byrådet stemmer. < Arbejdet går i gang.": 1
 },
 "G3-046": {
  "Folk tror på Odin og Thor. < Munken Ansgar kommer i 826.": 1,
  "Folk tror på Odin og Thor. < Ansgar får bygget en kirke i Hedeby.": 1,
  "Folk tror på Odin og Thor. < Kong Harald bliver døbt omkring 965.": 1,
  "Folk tror på Odin og Thor. < Harald rejser den store Jellingsten.": 1,
  "Munken Ansgar kommer i 826. < Ansgar får bygget en kirke i Hedeby.": 1,
  "Munken Ansgar kommer i 826. < Kong Harald bliver døbt omkring 965.": 1,
  "Munken Ansgar kommer i 826. < Harald rejser den store Jellingsten.": 1,
  "Ansgar får bygget en kirke i Hedeby. < Kong Harald bliver døbt omkring 965.": 1,
  "Ansgar får bygget en kirke i Hedeby. < Harald rejser den store Jellingsten.": 1,
  "Kong Harald bliver døbt omkring 965. < Harald rejser den store Jellingsten.": 1
 },
 "G3-167": {
  "I kirken taler præsten et fremmed sprog. < Luther skriver 95 sætninger.": 1,
  "I kirken taler præsten et fremmed sprog. < Den danske kirke følger Luther.": 1,
  "I kirken taler præsten et fremmed sprog. < Hele Bibelen udkommer på dansk.": 1,
  "Luther skriver 95 sætninger. < Den danske kirke følger Luther.": 1,
  "Luther skriver 95 sætninger. < Hele Bibelen udkommer på dansk.": 1,
  "Den danske kirke følger Luther. < Hele Bibelen udkommer på dansk.": 1
 },
 "G2-042": {
  "Adam og Eva bor i en smuk have. #da3sx-xadam1 < De spiser af frugten. #da3sx-xadam3": 1,
  "Adam og Eva bor i en smuk have. #da3sx-xadam1 < De gemmer sig for Gud. #da3sx-xadam4": 1,
  "Adam og Eva bor i en smuk have. #da3sx-xadam1 < De må forlade haven. #da3sx-xadam6": 1,
  "De spiser af frugten. #da3sx-xadam3 < De gemmer sig for Gud. #da3sx-xadam4": 1,
  "De spiser af frugten. #da3sx-xadam3 < De må forlade haven. #da3sx-xadam6": 1,
  "De gemmer sig for Gud. #da3sx-xadam4 < De må forlade haven. #da3sx-xadam6": 1,
  "Adam og Eva bor i en smuk have. #da3sx-xadam1 < Slangen lokker med frugten. #da3sx-xadam2": 1,
  "Adam og Eva bor i en smuk have. #da3sx-xadam1 < Gud spørger, hvad de har gjort. #da3sx-xadam5": 1,
  "Slangen lokker med frugten. #da3sx-xadam2 < De spiser af frugten. #da3sx-xadam3": 1,
  "Slangen lokker med frugten. #da3sx-xadam2 < De gemmer sig for Gud. #da3sx-xadam4": 1,
  "Slangen lokker med frugten. #da3sx-xadam2 < Gud spørger, hvad de har gjort. #da3sx-xadam5": 1,
  "Slangen lokker med frugten. #da3sx-xadam2 < De må forlade haven. #da3sx-xadam6": 1,
  "De spiser af frugten. #da3sx-xadam3 < Gud spørger, hvad de har gjort. #da3sx-xadam5": 1,
  "De gemmer sig for Gud. #da3sx-xadam4 < Gud spørger, hvad de har gjort. #da3sx-xadam5": 1,
  "Gud spørger, hvad de har gjort. #da3sx-xadam5 < De må forlade haven. #da3sx-xadam6": 1
 },
 "G3-043": {
  "Den yngste får sine penge og rejser. #bibel-sonen-1 < Han bruger alle pengene på fester. #bibel-sonen-2": 1,
  "Den yngste får sine penge og rejser. #bibel-sonen-1 < Han har ingen penge og passer svin. #bibel-sonen-3": 1,
  "Den yngste får sine penge og rejser. #bibel-sonen-1 < Faderen løber ham i møde. #bibel-sonen-4": 1,
  "Han bruger alle pengene på fester. #bibel-sonen-2 < Han har ingen penge og passer svin. #bibel-sonen-3": 1,
  "Han bruger alle pengene på fester. #bibel-sonen-2 < Faderen løber ham i møde. #bibel-sonen-4": 1,
  "Han har ingen penge og passer svin. #bibel-sonen-3 < Faderen løber ham i møde. #bibel-sonen-4": 1
 },
 "G2-044": {
  "palmesøndag < skærtorsdag": 1,
  "palmesøndag < langfredag": 1,
  "palmesøndag < påskedag": 1,
  "skærtorsdag < langfredag": 1,
  "skærtorsdag < påskedag": 1,
  "langfredag < påskedag": 1
 },
 "G3-087": {
  "To celler mødes. #da3sx-o3liv1 < Cellerne deler sig. #da3sx-o3liv2": 1,
  "To celler mødes. #da3sx-o3liv1 < Fosteret er lille. #da3sx-o3liv3": 1,
  "To celler mødes. #da3sx-o3liv1 < Der er trangt. #da3sx-o3liv4": 1,
  "To celler mødes. #da3sx-o3liv1 < Babyen er født. #da3sx-o3liv5": 1,
  "Cellerne deler sig. #da3sx-o3liv2 < Fosteret er lille. #da3sx-o3liv3": 1,
  "Cellerne deler sig. #da3sx-o3liv2 < Der er trangt. #da3sx-o3liv4": 1,
  "Cellerne deler sig. #da3sx-o3liv2 < Babyen er født. #da3sx-o3liv5": 1,
  "Fosteret er lille. #da3sx-o3liv3 < Der er trangt. #da3sx-o3liv4": 1,
  "Fosteret er lille. #da3sx-o3liv3 < Babyen er født. #da3sx-o3liv5": 1,
  "Der er trangt. #da3sx-o3liv4 < Babyen er født. #da3sx-o3liv5": 1
 },
 "G3-887": {
  "Spørg Oliver, om du må hjælpe. < Skyl såret med vand.": 1,
  "Spørg Oliver, om du må hjælpe. < Tør forsigtigt med en ren klud.": 1,
  "Spørg Oliver, om du må hjælpe. < Sæt et plaster på.": 1,
  "Skyl såret med vand. < Tør forsigtigt med en ren klud.": 1,
  "Skyl såret med vand. < Sæt et plaster på.": 1,
  "Tør forsigtigt med en ren klud. < Sæt et plaster på.": 1,
  "Træk hånden væk fra gryden. < Hold straks hånden under tempereret vand, og råb på en voksen.": 1,
  "Træk hånden væk fra gryden. < Bliv ved med at køle i mindst 20 minutter.": 1,
  "Træk hånden væk fra gryden. < Se på hånden sammen med den voksne.": 1,
  "Hold straks hånden under tempereret vand, og råb på en voksen. < Bliv ved med at køle i mindst 20 minutter.": 1,
  "Hold straks hånden under tempereret vand, og råb på en voksen. < Se på hånden sammen med den voksne.": 1,
  "Bliv ved med at køle i mindst 20 minutter. < Se på hånden sammen med den voksne.": 1,
  "Bed Emil om at sætte sig ned. < Få ham til at bøje hovedet lidt frem.": 1,
  "Bed Emil om at sætte sig ned. < Klem om næsen, og vent roligt.": 1,
  "Bed Emil om at sætte sig ned. < Se efter, om det er holdt op.": 1,
  "Få ham til at bøje hovedet lidt frem. < Klem om næsen, og vent roligt.": 1,
  "Få ham til at bøje hovedet lidt frem. < Se efter, om det er holdt op.": 1,
  "Klem om næsen, og vent roligt. < Se efter, om det er holdt op.": 1,
  "Stop spillet. < Hjælp Lina hen til en bænk.": 1,
  "Stop spillet. < Læg foden højt og i ro.": 1,
  "Stop spillet. < Aftal med en voksen, hvad der skal ske nu.": 1,
  "Hjælp Lina hen til en bænk. < Læg foden højt og i ro.": 1,
  "Hjælp Lina hen til en bænk. < Aftal med en voksen, hvad der skal ske nu.": 1,
  "Læg foden højt og i ro. < Aftal med en voksen, hvad der skal ske nu.": 1,
  "Hent en voksen. < Den voksne vasker hænder og finder en pincet.": 1,
  "Hent en voksen. < Hold hånden stille, mens splinten bliver trukket ud.": 1,
  "Hent en voksen. < Skyl med vand, og sæt plaster på.": 1,
  "Den voksne vasker hænder og finder en pincet. < Hold hånden stille, mens splinten bliver trukket ud.": 1,
  "Den voksne vasker hænder og finder en pincet. < Skyl med vand, og sæt plaster på.": 1,
  "Hold hånden stille, mens splinten bliver trukket ud. < Skyl med vand, og sæt plaster på.": 1
 },
 "G2-048": {
  "Tal til ham: Svarer han? #da3sx-xside0 < Læg den arm, der er nærmest dig, ud til siden. #da3sx-xside2": 1,
  "Tal til ham: Svarer han? #da3sx-xside0 < Rul ham om mod dig, og læg hovedet lidt bagover. #da3sx-xside5": 1,
  "Læg den arm, der er nærmest dig, ud til siden. #da3sx-xside2 < Rul ham om mod dig, og læg hovedet lidt bagover. #da3sx-xside5": 1,
  "Tal til ham: Svarer han? #da3sx-xside0 < Læg den anden hånd ved kinden, og bøj det knæ op, der er længst væk fra dig. #da3sx-xside34": 1,
  "Læg den anden hånd ved kinden, og bøj det knæ op, der er længst væk fra dig. #da3sx-xside34 < Rul ham om mod dig, og læg hovedet lidt bagover. #da3sx-xside5": 1,
  "Tal til ham: Svarer han? #da3sx-xside0 < Se, og lyt: Trækker han vejret? #da3sx-xside1": 1,
  "Se, og lyt: Trækker han vejret? #da3sx-xside1 < Rul ham om mod dig, og læg hovedet lidt bagover. #da3sx-xside5": 1,
  "Se, og lyt: Trækker han vejret? #da3sx-xside1 < Læg den arm, der er nærmest dig, ud til siden. #da3sx-xside2": 1,
  "Se, og lyt: Trækker han vejret? #da3sx-xside1 < Læg den anden hånd ved kinden, og bøj det knæ op, der er længst væk fra dig. #da3sx-xside34": 1,
  "Læg den arm, der er nærmest dig, ud til siden. #da3sx-xside2 < Læg den anden hånd ved kinden, og bøj det knæ op, der er længst væk fra dig. #da3sx-xside34": 1
 },
 "G3-031": {
  "Råb på hjælp, og ring 1-1-2. < Sig nummeret på det grønne skilt, når 1-1-2 svarer.": 1,
  "Råb på hjælp, og ring 1-1-2. < Bliv på land, og kast redningskransen ud.": 1,
  "Råb på hjælp, og ring 1-1-2. < Vis redningsfolkene vej, når de kommer.": 1,
  "Sig nummeret på det grønne skilt, når 1-1-2 svarer. < Bliv på land, og kast redningskransen ud.": 1,
  "Sig nummeret på det grønne skilt, når 1-1-2 svarer. < Vis redningsfolkene vej, når de kommer.": 1,
  "Bliv på land, og kast redningskransen ud. < Vis redningsfolkene vej, når de kommer.": 1
 },
 "G3-427": {
  "Bomuld bliver plukket. #da1-ox3-bomull < Bomuld bliver til garn. #da1-ox3-garnrulle": 1,
  "Bomuld bliver plukket. #da1-ox3-bomull < Garn bliver til stof. #da1-ox3-tyg": 1,
  "Bomuld bliver plukket. #da1-ox3-bomull < Stoffet bliver syet. #da1-ox3-symaskin": 1,
  "Bomuld bliver plukket. #da1-ox3-bomull < T-shirten ligger i butikken. #da1-ox3-tshirt": 1,
  "Bomuld bliver til garn. #da1-ox3-garnrulle < Garn bliver til stof. #da1-ox3-tyg": 1,
  "Bomuld bliver til garn. #da1-ox3-garnrulle < Stoffet bliver syet. #da1-ox3-symaskin": 1,
  "Bomuld bliver til garn. #da1-ox3-garnrulle < T-shirten ligger i butikken. #da1-ox3-tshirt": 1,
  "Garn bliver til stof. #da1-ox3-tyg < Stoffet bliver syet. #da1-ox3-symaskin": 1,
  "Garn bliver til stof. #da1-ox3-tyg < T-shirten ligger i butikken. #da1-ox3-tshirt": 1,
  "Stoffet bliver syet. #da1-ox3-symaskin < T-shirten ligger i butikken. #da1-ox3-tshirt": 1
 }
};
module.exports = { FACTS, PLACE, SEQ };
