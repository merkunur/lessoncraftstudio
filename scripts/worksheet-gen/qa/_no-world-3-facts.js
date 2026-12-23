/**
 * _no-world-3-facts.js: the facts of batch no-world-3, apart from the banks. FACTS: [page]['kind|heading'][question] = 'right~wrong/wrong' ('a|b' = both right,
 * never together on a page), read one by one by the author on 2026-12-23 against SOURCES.md; SEQ: the order of things (one of the lists); PLACE: where the letter or number
 * of a thing stands in the big drawing (looked up on the finished picture; several places = several drawings). A question that is not here fails the gate: nobody has read it.
 */
'use strict';
const FACTS = {
 "G3-219": {
  "sort|Er det rettferdig eller ikke? Kryss av.": {
   "måle hver høyde tre ganger": "rettferdig~ikke rettferdig",
   "bytte til en tyngre bil midtveis": "ikke rettferdig~rettferdig",
   "gjette i stedet for å måle": "ikke rettferdig~rettferdig",
   "dytte den ene gangen, men ikke den andre": "ikke rettferdig~rettferdig",
   "kjøre først på teppe og så på fliser": "ikke rettferdig~rettferdig",
   "kjøre på det samme gulvet hver gang": "rettferdig~ikke rettferdig",
   "slippe bilen uten å dytte": "rettferdig~ikke rettferdig",
   "legge målebåndet et nytt sted hver gang": "ikke rettferdig~rettferdig",
   "alltid måle fra enden av planken": "rettferdig~ikke rettferdig",
   "bruke den samme bilen hele tida": "rettferdig~ikke rettferdig"
  }
 },
 "G3-208": {
  "match|Hva kan tingene være i modellen? Trekk en strek.": {
   "en bit grønt stoff på gulvet": "teppet i lesekroken",
   "et flatt stykke hvit papp på veggen": "tavla",
   "en fyrstikkeske på høykant": "skapet",
   "mange like klosser i rekker": "pultene",
   "en åpning klippet i veggen": "døra",
   "en gjennomsiktig plastbit i veggen": "vinduet"
  },
  "sort|Modellen og klasserommet: likt eller ulikt?": {
   "Alt er mye mindre.": "ulikt~likt",
   "Skapet er av en fyrstikkeske.": "ulikt~likt",
   "Veggene er av papp.": "ulikt~likt",
   "Tavla henger foran pultene.": "likt~ulikt",
   "Pultene er klosser uten bein.": "ulikt~likt",
   "Døra er til høyre for tavla.": "likt~ulikt",
   "Det er tre vinduer.": "likt~ulikt",
   "Skapet står i hjørnet ved døra.": "likt~ulikt",
   "Ingen kan gå inn og sette seg.": "ulikt~likt",
   "Pultene står i rekker.": "likt~ulikt"
  },
  "ask|Tenk som en modellbygger. Kryss av.": {
   "Hva må dere vite før dere lager pultene i modellen?": "hvor lange pultene er~hvor tunge pultene er/hvilken farge pultene har",
   "Hva passer best å undersøke med modellen?": "hvor pultene kan stå~hvor varmt det er i rommet/hvor mye elevene bråker",
   "Modellen har altfor store pulter. Hva skjer?": "Vi får feil svar på hva det er plass til.~Modellen faller sammen med en gang vi flytter på den./Det gjør ingenting, for en modell trenger aldri å stemme."
  },
  "ask|Andre modeller. Kryss av.": {
   "En lekebil er en modell av en bil. Hva mangler ofte?": "motoren~hjulene/formen på bilen",
   "En globus er en modell. Hva viser den bedre enn et kart?": "at jorda er rund~hvor høye husene i byen er/hvor mange som bor i hvert land",
   "En arkitekt lager en modell av en ny skole. Hvorfor?": "for å prøve ut plassen før skolen bygges~for å vise hvor mange elever skolen har/for å finne ut hva læreren skal hete",
   "Hva er vanskelig å se på en globus?": "gata der du bor~hvor havene er/at jorda er rund som en ball"
  }
 },
 "G3-916": {
  "match|Hva er hva i modellen? Trekk en strek.": {
   "en klinkekule som går rundt appelsinen": "månen, som følger med jorda",
   "en sterk lampe": "sola, for den lyser selv",
   "en appelsin som snurrer": "jorda, med dag og natt"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Månen er mindre enn jorda.": "sant~usant",
   "Det er alltid natt et sted på jorda.": "sant~usant",
   "Månen kan lyse av seg selv, som en lampe.": "usant~sant",
   "Sola går rundt jorda.": "usant~sant",
   "Når det er dag i Norge, er det dag i hele verden.": "usant~sant",
   "Alle planetene går rundt sola.": "sant~usant",
   "Månen er rund bare når det er fullmåne.": "usant~sant",
   "Månen kaster tilbake lys fra sola.": "sant~usant",
   "På siden mot sola er det dag.": "sant~usant",
   "Det blir natt når månen dekker for sola.": "usant~sant"
  },
  "sort|Hvor lang tid tar det omtrent? Kryss av.": {
   "Jorda snurrer én gang rundt seg selv.": "et døgn~fire uker/et år",
   "Det blir lyst, mørkt og lyst igjen.": "et døgn~fire uker/et år",
   "Vår, sommer, høst og vinter går forbi.": "et år~et døgn/fire uker",
   "Fra fullmåne til den neste fullmånen.": "fire uker~et døgn/et år",
   "Månen går én gang rundt jorda.": "fire uker~et døgn/et år",
   "Jorda går én gang rundt sola.": "et år~et døgn/fire uker"
  },
  "ask|Hvor er det natt på jorda?": {
   "": "på siden som vender bort fra sola~på den siden som er nærmest månen/overalt på jorda på samme tid"
  },
  "ask|Hvorfor ser månen ut til å skifte form?": {
   "": "Vi ser den lyse delen fra ulike sider.~Jordas skygge flytter seg over månen hver natt./Månen krymper og vokser litt hver eneste måned."
  },
  "ask|Du er jorda i modellen. Hvordan viser du dag og natt?": {
   "": "Jeg snurrer der jeg står.~Jeg går i en stor ring rundt lampa./Jeg slår lampa av og på hele tida."
  },
  "sort|Dette ser du i modellen. Er det slik i virkeligheten også?": {
   "Appelsinen sitter fast på en pinne.": "nei~ja",
   "Klinkekula er veldig nær lampa.": "nei~ja",
   "Klinkekula går rundt appelsinen.": "ja~nei",
   "Appelsinen snurrer rundt.": "ja~nei",
   "Én side av appelsinen er mørk.": "ja~nei",
   "Lampa er like stor som appelsinen.": "nei~ja",
   "Månen er av glass.": "nei~ja",
   "Lampa gir lys, og det gjør sola også.": "ja~nei"
  },
  "ask|Hva må du endre for at modellen skal ligne mer?": {
   "": "flytte lampa mye lenger bort~bytte appelsinen med en sitron/la klinkekula være større enn lampa"
  },
  "ask|Appelsinen står stille, og bare klinkekula flytter seg. Hva viser du da?": {
   "": "månens vei rundt jorda~hvordan vi får dag og natt/hvorfor vi har fire årstider"
  },
  "ask|Hva ville ha skjedd hvis jorda ikke snurret?": {
   "": "Det ville vært lyst svært lenge på den ene siden.~Dag og natt ville ha byttet mye fortere enn nå./Vi ville ha fått en ny årstid hver eneste uke i året."
  }
 },
 "G3-083": {
  "sort|Er det lov på tur? Kryss av.": {
   "bade fra en strand der ingen bor": "lov~ikke lov",
   "plukke blåbær i skogen": "lov~ikke lov",
   "legge igjen søppel på stranda": "ikke lov~lov",
   "sove én natt i telt langt inne i skogen": "lov~ikke lov",
   "gå på ski i skogen": "lov~ikke lov",
   "skremme sauer som beiter": "ikke lov~lov",
   "gå på en sti gjennom skogen": "lov~ikke lov",
   "sette opp teltet 50 meter fra en hytte der det bor folk": "ikke lov~lov",
   "gå midt i en åker med korn om sommeren": "ikke lov~lov",
   "tenne bål inne i skogen i juni": "ikke lov~lov"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Vi må betale for å gå på tur i skogen.": "usant~sant",
   "Utmark er det samme som en åker.": "usant~sant",
   "En hage er innmark.": "sant~usant",
   "Vi kan gå tvers gjennom en hage hvis vi har dårlig tid.": "usant~sant",
   "Om våren må hunden gå i bånd.": "sant~usant",
   "Vi må lukke grinda etter oss.": "sant~usant",
   "Skog og strand er utmark.": "sant~usant",
   "Et appelsinskall i skogen blir borte på én dag.": "usant~sant",
   "Også barn kan gå på tur i skogen.": "sant~usant",
   "Vi kan telte i en hage uten å spørre.": "usant~sant"
  },
  "sort|Hva gjelder? Kryss av.": {
   "stå med teltet fire netter på samme sted nær bygda": "spør først~lov/ikke lov",
   "skremme sauer som beiter": "ikke lov~lov/spør først",
   "tenne bål inne i skogen i juni": "ikke lov~lov/spør først",
   "bade fra en strand der ingen bor": "lov~ikke lov/spør først",
   "plukke epler i en hage": "spør først~lov/ikke lov",
   "sove én natt i telt langt inne i skogen": "lov~ikke lov/spør først",
   "gå midt i en åker med korn om sommeren": "ikke lov~lov/spør først",
   "sette opp teltet 50 meter fra en hytte der det bor folk": "ikke lov~lov/spør først",
   "gå på en sti gjennom skogen": "lov~ikke lov/spør først",
   "telte i hagen til naboen": "spør først~lov/ikke lov",
   "plukke blåbær i skogen": "lov~ikke lov/spør først",
   "hogge et juletre i skogen til en bonde": "spør først~lov/ikke lov",
   "legge igjen søppel på stranda": "ikke lov~lov/spør først",
   "gå på ski i skogen": "lov~ikke lov/spør først"
  },
  "ask|Hva sier reglene? Kryss av.": {
   "Hvorfor er det bålforbud i skogen om sommeren?": "Tørr skog kan lett ta fyr.~Røyken gjør blåbærene sure og små./Dyra liker ikke røyk om sommeren.",
   "Dere vil telte fire netter på samme sted nær bygda. Hva gjør dere?": "snakker med den som eier jorda~flytter teltet nærmere hytta/gjemmer teltet bak et stort tre",
   "Hva har du rett til i utmark?": "å gå fritt til fots~å låne en båt som ligger ved vannet/å hogge ned små trær til et bål",
   "Teltet står 90 meter fra en hytte med folk i. Hva nå?": "Det må flyttes lenger bort.~Det kan stå der én natt til./Det må snus mot vinden."
  }
 },
 "G3-084": {
  "match|Hvor finner vi det? Trekk en strek.": {
   "makrell #no2-om-makrell": "i sjøen, ofte i stim",
   "blåbær #fruits/blueberry": "på lav lyng i skogen",
   "havsalat #no2-oy5-laituemer": "på steiner i fjæra",
   "multe #no2-ox2-hjortron": "på våt myr",
   "kantarell #kantarell": "i mosen under trærne"
  },
  "sort|Er det nok igjen neste år? Kryss av.": {
   "fylle fryseren med mer fisk enn vi spiser": "nei~ja",
   "ta opp alle plantene med rota": "nei~ja",
   "beholde alle småfiskene": "nei~ja",
   "plukke bærene og la lyngen stå": "ja~nei",
   "la det stå igjen noen blomster": "ja~nei",
   "tømme hele myra for bær": "nei~ja",
   "ta litt fra hvert sted": "ja~nei",
   "slippe ut fisken som er for liten": "ja~nei",
   "brekke av hele busken": "nei~ja",
   "bare ta så mye som vi spiser": "ja~nei"
  },
  "sort|Er det bærekraftig? Kryss av.": {
   "brekke av hele busken": "nei~ja",
   "bare ta så mye som vi spiser": "ja~nei",
   "fylle fryseren med mer fisk enn vi spiser": "nei~ja",
   "ta litt fra hvert sted": "ja~nei",
   "ta opp alle plantene med rota": "nei~ja",
   "beholde alle småfiskene": "nei~ja",
   "slippe ut fisken som er for liten": "ja~nei",
   "la det stå igjen noen blomster": "ja~nei",
   "tømme hele myra for bær": "nei~ja",
   "plukke bærene og la lyngen stå": "ja~nei"
  },
  "tick|Les kalenderen. Kan vi høste dette i mai?": {
   "ramsløk": "ja~nei",
   "makrell": "ja~nei",
   "tyttebær": "nei~ja",
   "kantareller": "nei~ja",
   "multer": "nei~ja",
   "blåbær": "nei~ja"
  },
  "tick|Les kalenderen. Kan vi høste dette i august?": {
   "multer": "ja~nei",
   "tyttebær": "ja~nei",
   "ramsløk": "nei~ja",
   "makrell": "ja~nei",
   "blåbær": "ja~nei",
   "kantareller": "ja~nei"
  },
  "tick|Les kalenderen. Kan vi høste dette i oktober?": {
   "blåbær": "nei~ja",
   "kantareller": "ja~nei",
   "ramsløk": "nei~ja",
   "tyttebær": "ja~nei",
   "makrell": "nei~ja",
   "multer": "nei~ja"
  },
  "ask|Tenk på neste år. Kryss av.": {
   "Bjørnen, fuglene og vi liker blåbær. Hva er lurt?": "å la noen bær være igjen~å jage bort fuglene i skogen/å plukke bærene før de er modne",
   "Hva er en grunn til at noen steder har fiskeforbud?": "Fisken skal få være i fred og gyte.~Fisken i sjøen er alltid for salt./Folk liker ikke fisk om sommeren.",
   "Hva hjelper mest når en art har blitt sjelden?": "at vi venter med å høste den~at vi høster alt som er igjen/at vi høster den om natta",
   "Alle på fjorden fisker opp de små torskene. Hva skjer etter noen år?": "Det blir få store torsker igjen.~Det blir mye flere torsker enn før./Torskene begynner å bo i elva."
  }
 },
 "G3-598": {
  "match|Hvilket dyr gjemmer seg her? Trekk en strek.": {
   "#no2-sy5-cachlievre": "en hare på bar jord",
   "#no2-sy5-cachsole": "en flatfisk på sandbunnen",
   "#no2-sy5-cachgrenouille": "en frosk mellom grønne blader",
   "#no2-sy5-cachpapillon": "en nattsvermer på barken",
   "#no3-xrypesno": "en rype i snøen"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Haren blir hvit fordi den fryser.": "usant~sant",
   "Bare små dyr har kamuflasje.": "usant~sant",
   "Et dyr som ligger stille, er vanskeligere å se.": "sant~usant",
   "Kamuflasje kan hjelpe både byttet og rovdyret.": "sant~usant",
   "Kamuflasje hjelper bare når dyret er på riktig sted.": "sant~usant",
   "Et hvitt dyr er lettest å se i snøen.": "usant~sant",
   "Haren kan skifte farge på noen minutter.": "usant~sant",
   "Også dyr som jakter, har nytte av kamuflasje.": "sant~usant",
   "Noen dyr skifter farge når vinteren kommer.": "sant~usant",
   "Vepsen er gul og svart for å gjemme seg.": "usant~sant"
  },
  "sort|Synes dyret godt der det er? Kryss av.": {
   "en svart kråke i snøen": "synes godt~blir borte",
   "en hvit rype i snøen": "blir borte~synes godt",
   "en marihøne på et grønt blad": "synes godt~blir borte",
   "en hvit svane på mørkt vann": "synes godt~blir borte",
   "en rødspette på sandbunnen": "blir borte~synes godt",
   "en grønn larve på et grønt blad": "blir borte~synes godt",
   "en brun orrhøne i lyngen": "blir borte~synes godt",
   "en veps på en hvit blomst": "synes godt~blir borte",
   "en hvit hare på bar mark": "synes godt~blir borte",
   "en grå nattsvermer på grå bark": "blir borte~synes godt"
  }
 },
 "G3-924": {
  "sort|Hvordan klarer dyret vinteren? Kryss av.": {
   "bjørnen #forest creatures/bear": "sover lenge~flyr bort/er våken her",
   "kjøttmeisen #talgoxe": "er våken her~sover lenge/flyr bort",
   "vipa #tofsvipa": "flyr bort~sover lenge/er våken her",
   "haren #no2-ox3-vithare": "er våken her~sover lenge/flyr bort",
   "flaggermusa #animals/bat": "sover lenge~flyr bort/er våken her",
   "trana #no2-op-trana": "flyr bort~sover lenge/er våken her",
   "reven #animals/fox": "er våken her~sover lenge/flyr bort",
   "pinnsvinet #forest creatures/hedgehog": "sover lenge~flyr bort/er våken her",
   "svala #no2-op-svala": "flyr bort~sover lenge/er våken her"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Snø gjør det vanskelig å finne mat for mange dyr.": "sant~usant",
   "Alle fugler flyr bort om vinteren.": "usant~sant",
   "Fugler som blir i Norge, kan ikke finne mat om vinteren.": "usant~sant",
   "Ugla sover fra november til mars.": "usant~sant",
   "Ekornet sover hele vinteren.": "usant~sant",
   "Bjørnen spiser seg tykk om høsten.": "sant~usant",
   "Bjørnen jakter mest i januar.": "usant~sant",
   "Ikke alle dyr sover om vinteren.": "sant~usant",
   "Noen fugler kommer hit fra kaldere land når det blir vinter.": "sant~usant",
   "Flaggermusa lever av fettet sitt i dvalen.": "sant~usant"
  },
  "match|Hva gjør dyret om vinteren? Trekk en strek.": {
   "rypa": "blir hvit og graver seg ned i snøen",
   "ekornet": "spiser av nøtter og kongler det har gjemt",
   "frosken": "ligger stille under isen i en dam",
   "pinnsvinet": "sover i et reir av løv og puster svært sakte",
   "låvesvala": "flyr til Afrika, der det er insekter"
  },
  "ask|Hvorfor er det lurt at hjertet slår sakte?": {
   "": "Da bruker dyret lite energi.~Da holder dyret seg god og varm./Da våkner dyret fortere om natta."
  },
  "ask|Hva er farlig for et pinnsvin i januar?": {
   "": "at noen vekker det~at det ligger helt stille/at det ligger løv over det"
  },
  "ask|Hva lever pinnsvinet av mens det sover?": {
   "": "fettet i sin egen kropp~mark det finner under løvet/snø det spiser ved inngangen"
  }
 },
 "G3-022": {
  "ask|Les teksten. Kryss av.": {
   "Hvor levde geirfuglen?": "ved kysten~høyt til fjells/inne i granskogen",
   "Hvorfor var geirfuglen lett å fange?": "Den kunne ikke fly.~Den kunne ikke svømme./Den sov hele dagen.",
   "Hva betyr det at arten er utdødd?": "Det finnes ingen igjen.~Det finnes bare noen få./Den har flyttet til et annet land.",
   "Hva ville folk ha fra geirfuglen?": "kjøtt, fett og fjær~bare de fine eggene/hjelp til å finne fisk",
   "Hvor ble de to siste drept?": "ved Island~i Oslofjorden/i Afrika"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Alle fugler som ikke kan fly, er utdødd.": "usant~sant",
   "Geirfuglen bygde reir i høye trær.": "usant~sant",
   "En truet art er ennå ikke borte.": "sant~usant",
   "For mye jakt kan utrydde en art.": "sant~usant",
   "Geirfuglen var like liten som en spurv.": "usant~sant",
   "Geirfuglen levde i varme land.": "usant~sant",
   "Vi kan aldri få se en levende geirfugl.": "sant~usant",
   "Geirfuglen var flink til å dykke.": "sant~usant"
  },
  "sort|Truer det fjellreven, eller hjelper det? Kryss av.": {
   "for mye jakt": "truer~hjelper",
   "å frede dyret": "hjelper~truer",
   "at rødreven tar over hiene": "truer~hjelper",
   "automater med mat": "hjelper~truer",
   "å telle dyra hvert år": "hjelper~truer",
   "nasjonalparker": "hjelper~truer",
   "å sette ut unger fra en avlsstasjon": "hjelper~truer",
   "mindre plass å leve på": "truer~hjelper",
   "varmere klima": "truer~hjelper",
   "nye veier og hytter i fjellet": "truer~hjelper"
  },
  "sort|Hvem passer det for? Kryss av.": {
   "Folk ville ha noe fra dyret, som kjøtt eller pels.": "begge~geirfuglen/fjellreven",
   "Folk jaktet for mye på den.": "begge~geirfuglen/fjellreven",
   "Den levde ved sjøen.": "geirfuglen~fjellreven/begge",
   "Den siste vi vet om, døde i 1844.": "geirfuglen~fjellreven/begge",
   "Den får hjelp med mat og avl.": "fjellreven~geirfuglen/begge",
   "Vi kan aldri få se den levende.": "geirfuglen~fjellreven/begge",
   "Den er fredet i dag.": "fjellreven~geirfuglen/begge",
   "Rødreven er en fare for den.": "fjellreven~geirfuglen/begge"
  }
 },
 "G3-085": {
  "match|Hvem sier hva? Trekk en strek.": {
   "#farm animals/cow": "Jeg vil ut på beite og gresse om sommeren.",
   "#no3-xmerd": "Jeg trenger rent vann og god plass i merden.",
   "#farm animals/hen": "Jeg vil sitte høyt på en vagle og bade i sand og strø.",
   "#animals/dog": "Jeg vil være med familien min og få turer hver dag."
  },
  "tf|Sant eller usant? Kryss av.": {
   "En kanin har det best alene i buret.": "usant~sant",
   "Hunden trenger ikke tur når vi har hage.": "usant~sant",
   "Alle må hjelpe et dyr som er skadet.": "sant~usant",
   "Et dyr har det bra så lenge det er pent.": "usant~sant",
   "Dyr kan ikke være redde.": "usant~sant",
   "En hund kan ha det vondt når den er alene lenge.": "sant~usant",
   "Kyr er flokkdyr.": "sant~usant",
   "Dyr kan kjede seg.": "sant~usant",
   "Dyr trenger vann hver dag.": "sant~usant",
   "Alle dyr liker å bli klappet.": "usant~sant"
  },
  "sort|Har dyret det godt? Kryss av.": {
   "Vannet er skittent, og laksen får sår.": "nei~ja",
   "Hunden er alene fra morgen til kveld uten vann.": "nei~ja",
   "Bonden ser til dyra morgen og kveld.": "ja~nei",
   "Hønene står så tett at de ikke kan bre ut vingene.": "nei~ja",
   "Kaninen sitter i et bur der den ikke kan snu seg.": "nei~ja",
   "Kua har vondt i foten, og ingen gjør noe med det.": "nei~ja",
   "Kua går på beite med flokken sin i juni.": "ja~nei",
   "Hønene har vagle, rede og strø å hakke i.": "ja~nei",
   "Hunden får tur tre ganger hver dag.": "ja~nei",
   "Laksen svømmer i rent vann og har god plass.": "ja~nei"
  },
  "ask|Hva vet du om dyr? Kryss av.": {
   "Hva betyr det at dyr har egenverdi?": "De er verdt noe i seg selv.~De koster mye penger i butikken./De har verdi når de gir oss mat.",
   "Hvorfor hakker høna i bakken?": "Det er naturlig for den å lete etter mat.~Den prøver å komme seg ut av hønsehuset./Den er sint på de andre hønene i flokken.",
   "Hvorfor bør en kanin ha en venn?": "Kaniner lever i flokk.~En kanin er for svak til å spise alene./To kaniner spiser mindre enn én.",
   "Hva gjør du hvis du ser et dyr som har det vondt?": "sier fra til en voksen~går bort og tar dyret med hjem/venter til neste uke for å se",
   "Det er sterk sol på beitet. Hva trenger kyrne?": "skygge og vann~et varmt dekken på ryggen/å stå i et mørkt rom uten vindu",
   "Kalven slikker på hånden di. Hva betyr det?": "Den er nysgjerrig.~Den er sint på deg./Den vil at du skal gå bort.",
   "Noen vil kjøpe hund, men er borte hele dagen. Hva er lurt?": "å la være~å kjøpe en stor hund i stedet/å la hunden passe seg selv hjemme",
   "Hva er dyrevelferd?": "hvordan dyret har det~hva dyret koster/hva dyret veier"
  }
 },
 "G3-928": {
  "sort|Ulv, hund eller begge? Kryss av.": {
   "får unger som dier": "begge~ulv/hund",
   "har fire bein og skarpe tenner": "begge~ulv/hund",
   "får mat i skål": "hund~ulv/begge",
   "lever vilt i skogen": "ulv~hund/begge",
   "kommer når noen roper på navnet": "hund~ulv/begge",
   "må jakte for å få mat": "ulv~hund/begge",
   "har svært god luktesans": "begge~ulv/hund",
   "går ofte i bånd på tur": "hund~ulv/begge",
   "holder seg helst unna folk": "ulv~hund/begge"
  },
  "ask|Trygg sammen med en hund. Kryss av.": {
   "En hund du ikke kjenner, knurrer. Hva gjør du?": "går rolig unna~løper så fort jeg kan/ser den rett inn i øynene",
   "Hunden spiser av skåla si. Hva gjør du?": "lar den være i fred~tar bort skåla litt/stryker den over ryggen",
   "Du vil klappe hunden til en nabo. Hva gjør du først?": "spør naboen~klapper den på hodet/gir den en kjeks"
  },
  "ask|Les teksten. Kryss av.": {
   "Hvorfor vil noen bønder ikke ha ulv?": "Den kan ta sauer.~Den spiser opp gresset./Den skremmer bort elgen.",
   "Hva er likt hos ulv og hund?": "De bruker nesa mye.~De får maten sin i skål./De bor hos mennesker.",
   "Hva kaller vi familien til ulven?": "en flokk~en stim/en sverm",
   "Hvilket stort dyr jakter ulven på i teksten?": "elgen~musa/reven"
  },
  "tf|Sant eller usant? Kryss av.": {
   "En hund som logrer, vil alltid leke.": "usant~sant",
   "En hund viser med kroppen at den er redd.": "sant~usant",
   "Alle hunder er i slekt med ulven.": "sant~usant",
   "En hund som gjemmer seg, vil ofte leke gjemsel.": "usant~sant",
   "Ulver jakter ofte sammen.": "sant~usant",
   "En ulv kan være kjæledyr hjemme hos oss.": "usant~sant",
   "Ulven kommer fra hunden.": "usant~sant",
   "De fleste ulvene i Norge bor i Finnmark.": "usant~sant",
   "Ulven lever ofte i flokk.": "sant~usant",
   "Ulven er sjelden i Norge.": "sant~usant"
  },
  "sort|Fakta eller mening? Kryss av.": {
   "Ulven er det vakreste dyret i skogen.": "mening~fakta",
   "Hunder er mye koseligere enn ulver.": "mening~fakta",
   "Ulven hører ikke hjemme her.": "mening~fakta",
   "Det lever ulver i Norge.": "fakta~mening",
   "Det er fint at vi har ulv.": "mening~fakta",
   "Ulven spiser kjøtt.": "fakta~mening",
   "Vi har altfor mange ulver.": "mening~fakta",
   "Ulver lever i flokk.": "fakta~mening",
   "Alle hunder er i slekt med ulven.": "fakta~mening",
   "En ulv kan ta sauer.": "fakta~mening"
  }
 },
 "G3-597": {
  "match|Hvordan hjelper dyra hverandre? Trekk en strek.": {
   "maur #no2-oy5-fourmi6": "bærer sammen det som er for tungt for én",
   "sild #no3-xsild": "svømmer tett så det er vanskelig å fange én",
   "bier #insects and bugs/bee": "danser for å vise hvor det er blomster",
   "traner #no2-op-trana": "flyr i en stor V og bytter på å ligge først",
   "ulver #animals/wolf": "jakter sammen på et stort dyr"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Unger er tryggere midt i flokken.": "sant~usant",
   "Alle dyr lever i flokk.": "usant~sant",
   "I en flokk er det lett for reven å overraske dyra.": "usant~sant",
   "Gaupa lever i flokk med mange andre.": "usant~sant",
   "I en flokk må dyra dele på maten.": "sant~usant",
   "Sykdom smitter lett når dyr lever tett.": "sant~usant",
   "Mange øyne ser faren tidligere.": "sant~usant",
   "Mange fugler samler seg i flokk om høsten.": "sant~usant",
   "Maur klarer seg best alene.": "usant~sant",
   "I en bikube er det omtrent ti bier.": "usant~sant"
  },
  "sort|Lever dyret i flokk eller mest alene?": {
   "gaupe": "mest alene~i flokk",
   "grevling": "mest alene~i flokk",
   "rein": "i flokk~mest alene",
   "maur": "i flokk~mest alene",
   "ulv": "i flokk~mest alene",
   "sau": "i flokk~mest alene",
   "rev": "mest alene~i flokk",
   "honningbie": "i flokk~mest alene",
   "pinnsvin": "mest alene~i flokk",
   "elg": "mest alene~i flokk"
  },
  "ask|Hvorfor gjør de det? Kryss av.": {
   "En måke jakter på en sildestim. Hvorfor bommer den ofte?": "Mange like fisker forvirrer den.~Silda svømmer for sakte./Måken liker ikke å spise sild.",
   "Hvorfor er det lurt at noen holder vakt?": "Da kan de andre spise i ro.~Da slipper vakten å spise./Da blir flokken mye større.",
   "Hva er en ulempe ved å leve i flokk?": "Flere må dele maten.~Ingen passer på ungene./Dyra fryser mer om natta.",
   "Tranene flyr i en V. Hvorfor bytter de på å ligge først?": "Den første blir mest sliten.~Den første får den beste maten./De krangler om plassen."
  },
  "ask|Les teksten. Kryss av.": {
   "Hvorfor snur de voksne hodet utover?": "Hornene peker mot faren.~De vil ikke se på kalvene./De ser etter mer mat.",
   "Hvor står kalvene når ulven kommer?": "inne i ringen~foran de voksne/langt borte i lia",
   "Hvorfor hjelper ringen mot kulda også?": "Dyra varmer hverandre.~Ringen stopper all snøen./Pelsen vokser fortere der."
  }
 },
 "G3-713": {
  "match|Hva spiser dyret? Trekk en strek.": {
   "hakkespetten": "insekter inne i treet",
   "musa": "frø, nøtter og biller",
   "hjorten": "gress, blader og knopper",
   "larva": "bare blader"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Hvis musa blir borte, får ugla mer mat.": "usant~sant",
   "Pila viser hvem som løper fortest.": "usant~sant",
   "I død ved lever det mange små dyr.": "sant~usant",
   "Hvert dyr i skogen spiser bare én ting.": "usant~sant",
   "Reven spiser både mus og bær.": "sant~usant",
   "Pila peker mot dyret som spiser.": "sant~usant",
   "En næringskjede begynner med en plante.": "sant~usant",
   "Meitemarken er et rovdyr.": "usant~sant",
   "Trær kan leve uten lys.": "usant~sant",
   "Alle dyr må ha mat for å leve.": "sant~usant"
  },
  "ask|Følg pilene. Kryss av.": {
   "Hvem er larva mat for?": "meisen~reven/hjorten",
   "Hva spiser hjorten i dette nettet?": "blader fra busker~mus fra bakken/larver på bladene",
   "Hvem spiser mus i dette nettet?": "ugla og reven~larva og hjorten/meisen og larva",
   "Hvem er meisen mat for?": "hauken~musa/hjorten",
   "Hva lever musa av i dette nettet?": "eikenøtter~eikeblader/larver"
  },
  "cell|Følg pilene.": {
   "Hvilket dyr spiser eikeblader? – svar": "larva",
   "Hva er mat for musa i dette nettet? – svar": "eikenøtter",
   "Hvilket dyr er meisen mat for? – svar": "hauken",
   "Hvilket dyr spiser blader fra busker? – svar": "hjorten",
   "Hvilket dyr blir mat for både ugla og reven? – svar": "musa"
  },
  "ask|Det er uvanlig mange larver. Hvem får mer mat?": {
   "": "meisen~ugla/hjorten"
  },
  "ask|Det er svært få mus i år. Hvem merker det først?": {
   "": "ugla~hjorten/larva"
  },
  "ask|En sykdom dreper alle eikene. Hvem mister maten sin?": {
   "": "larva og musa~bare hjorten/reven og hjorten"
  },
  "ask|Hauken blir borte fra skogen. Hva blir det trolig flere av?": {
   "": "meiser~hjorter/larver"
  }
 },
 "G3-224": {
  "match|Hvor i tjernet lever det? Trekk en strek.": {
   "abbor #abborre": "svømmer mellom plantene",
   "vannløper #no2-oy5-gerris": "står på overflata med lange, tynne bein",
   "dunkjevle #no2-op-kaveldun": "vokser i kanten av vannet",
   "nøkkerose #nackros-vit": "rota i bunnen, bladene på vannet",
   "øyenstikker #trollslanda-ovan": "flyr og jakter over vannet"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Et tjern har like store bølger som havet.": "usant~sant",
   "Nøkkerosa flyter fritt uten rot.": "usant~sant",
   "Vannlopper er mat for småfisk.": "sant~usant",
   "Vannet i tjernet er ferskvann.": "sant~usant",
   "Frosken legger eggene sine i vann.": "sant~usant",
   "Øyenstikkeren kan stikke mennesker.": "usant~sant",
   "Alle fiskene i tjernet puster med gjeller.": "sant~usant",
   "Alle dyr i tjernet er fisk.": "usant~sant",
   "Bunnen av tjernet er tom for liv.": "usant~sant",
   "Larva til øyenstikkeren lever i vannet.": "sant~usant",
   "Tjernet er grunnere ved kanten.": "sant~usant",
   "Om vinteren sover frosken i et tre.": "usant~sant",
   "Alle dyr i tjernet spiser planter.": "usant~sant",
   "Vannet i tjernet smaker salt.": "usant~sant",
   "Rumpetroll blir til fisk.": "usant~sant",
   "Noen dyr i vannet må opp og hente luft.": "sant~usant",
   "Døde blader på bunnen blir mat for små dyr.": "sant~usant",
   "Gjedda er et rovdyr.": "sant~usant"
  },
  "ask|Tilpasset livet i vann. Kryss av.": {
   "Hvorfor er gjedda flekkete og grønn?": "Den kan gjemme seg i sivet.~Den blir varmere av sola./Den vil skremme bort froskene.",
   "Hvorfor har abboren finner?": "for å styre og svømme~for å puste under vann/for å se bedre i mørket",
   "Hvorfor har frosken hud mellom tærne?": "for å svømme godt~for å holde på varmen/for å grave i jorda",
   "Hvorfor synker ikke vannløperen?": "Den er lett og har lange bein.~Den svømmer fort hele tida./Den holder seg fast i sivet.",
   "Hvorfor har nøkkerosa flate blader oppå vannet?": "Der er det sol og lys.~Der er det ingen insekter./Der er vannet kaldest."
  },
  "sort|Lever dyret i tjernet eller i havet?": {
   "abbor": "tjernet~havet",
   "larva til øyenstikkeren": "tjernet~havet",
   "krabbe": "havet~tjernet",
   "vannloppe": "tjernet~havet",
   "gjedde": "tjernet~havet",
   "sjøstjerne": "havet~tjernet",
   "blåskjell": "havet~tjernet",
   "torsk": "havet~tjernet"
  }
 },
 "G3-226": {
  "sort|Trenger vi det når vi skal håve? Kryss av.": {
   "en hammer": "nei~ja",
   "en sparkesykkel": "nei~ja",
   "blyant og skjema": "ja~nei",
   "såpe": "nei~ja",
   "en støvsuger": "nei~ja",
   "støvler": "ja~nei",
   "en lupe": "ja~nei",
   "en brødrister": "nei~ja",
   "en håv": "ja~nei",
   "en bøtte": "ja~nei"
  },
  "ask|Hva gjør vi? Kryss av.": {
   "Hvorfor skriver vi datoen i skjemaet?": "Funnene er ulike til ulike tider.~Datoen forteller hvor dypt det er./Uten dato kommer ikke dyra fram.",
   "Hva gjør vi med dyra til slutt?": "slipper dem ut på samme sted~tar dem med til klasserommet/legger dem i gresset ved vannet",
   "Hvorfor skal balja være hvit?": "Da ser vi de små dyra godt.~Da blir vannet varmere i sola./Da tør ikke dyra å svømme."
  },
  "ask|Klassen finner et dyr de ikke vet navnet på. Hva er lurt?": {
   "": "å tegne det og slå det opp~å finne på et navn/å late som de ikke så det"
  },
  "ask|Det regner kraftig, og klassen ser nesten ingen dyr. Hva skriver de i skjemaet?": {
   "": "hvor mange de så, og at det regnet~det samme tallet som i fjor/at det ikke finnes dyr der"
  },
  "ask|Vannet er blitt grumsete av støvlene. Hva gjør dere?": {
   "": "venter til det blir klart~rører litt mer rundt med håven/gjetter på hva som er der"
  },
  "ask|To grupper teller i den samme dammen og får ulike tall. Hva gjør de?": {
   "": "teller en gang til sammen~velger det høyeste tallet/stryker begge tallene"
  },
  "ask|Hvorfor teller klassen på det samme stedet hver gang?": {
   "": "Da kan de sammenligne.~Da slipper de å skrive skjema./Da blir dyra tamme etter hvert."
  }
 },
 "G3-225": {
  "match|Hvordan klarer det seg i fjæra? Trekk en strek.": {
   "strandkrabbe #strandkrabba": "gjemmer seg under steiner og klyper",
   "strandsnegl #no2-oy5-bigorneau": "spiser alger på steinene og bærer huset sitt",
   "blæretang #blastang": "er brun og flyter opp mot lyset fordi den har luft i seg",
   "sjøstjerne #sjostjarna": "har fem armer med sugeføtter",
   "blåskjell #blamussla": "sitter fast med tråder og lukker seg når sjøen går ut"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Sjøstjerna puster med lunger.": "usant~sant",
   "Små fisk gjemmer seg i tareskogen.": "sant~usant",
   "Krabben skifter skall når den vokser.": "sant~usant",
   "Blåskjellet kan svømme med halen.": "usant~sant",
   "Fjæra er tørr når det er flo.": "usant~sant",
   "Alt havvann er salt.": "sant~usant",
   "Tang er et dyr som sitter fast.": "usant~sant",
   "Sjøen stiger og synker to ganger i døgnet.": "sant~usant",
   "Alt som lever i havet, er fisk.": "usant~sant",
   "Mange dyr gjemmer seg i tangen.": "sant~usant"
  },
  "sort|Hvor lever det? Kryss av.": {
   "strandsnegl": "i fjæra~ute i havet",
   "makrell i stim": "ute i havet~i fjæra",
   "sei": "ute i havet~i fjæra",
   "blæretang": "i fjæra~ute i havet",
   "rur på steinene": "i fjæra~ute i havet",
   "spekkhogger": "ute i havet~i fjæra"
  },
  "ask|Hvorfor er det slik? Kryss av.": {
   "Hvem har nytte av de små algene i havet?": "små dyr som spiser dem~ingen, for de er rester av tang/måker som bygger reir",
   "Hvorfor er makrellen blank på buken?": "Den er vanskelig å se nedenfra.~Den lyser i mørket for å finne mat./Den blir glattere av sola og saltet.",
   "Når lukker blåskjellet skallet?": "når sjøen går ut~når det skal spise/når det skal svømme",
   "Hvorfor sitter ruren fast på steinen?": "Da tar ikke bølgene den med.~Da blir den varm av steinen./Da finner krabben den lettere."
  },
  "ask|Hvorfor har strandsneglen et hardt hus?": {
   "": "Det verner den mot tørke og fugler.~Da synker den fortere til bunnen./Da finner den lettere mat i mørket."
  },
  "ask|Et skip slipper ut olje. Hvem får det vanskelig?": {
   "": "både fugler, fisk og tang~bare de som arbeider på skipet/ingen, for oljen løser seg opp"
  },
  "ask|Hva skjer med en manet på stranda i sola?": {
   "": "Den tørker ut.~Den vokser fort./Den blir til tang."
  },
  "ask|Hvorfor er det få planter dypt nede i havet?": {
   "": "Der er det for mørkt.~Der er det for salt./Der er det for mange skip."
  },
  "ask|Hvordan får torsken oksygen under vann?": {
   "": "med gjellene~med lungene/med halen"
  }
 },
 "G3-215": {
  "match|Hva er jobben til denne delen? Trekk en strek.": {
   "ryggraden": "holder overkroppen oppreist",
   "fingerbeina": "gjør at hånden kan gripe",
   "lårbeinet": "bærer kroppen når du står og går",
   "hodeskallen": "beskytter hjernen",
   "ribbeina": "beskytter hjertet og lungene"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Muskler er festet til bein med sener.": "sant~usant",
   "Et brukket bein kan gro sammen.": "sant~usant",
   "Vi har noen få muskler i kroppen.": "usant~sant",
   "Beina i kroppen vokser når du vokser.": "sant~usant",
   "En baby har færre bein enn en voksen.": "usant~sant",
   "Alle beina i kroppen er like lange.": "usant~sant",
   "Du har bare ett bein i pekefingeren.": "usant~sant",
   "En muskel må ha oksygen for å virke.": "sant~usant",
   "Albuen er en muskel.": "usant~sant",
   "Kneet er et ledd.": "sant~usant"
  },
  "sort|Bein, ledd eller muskel? Kryss av.": {
   "biceps": "muskel~bein/ledd",
   "leggmuskelen": "muskel~bein/ledd",
   "kneet": "ledd~bein/muskel",
   "et ribbein": "bein~ledd/muskel",
   "albuen": "ledd~bein/muskel",
   "hjertet": "muskel~bein/ledd",
   "lårbeinet": "bein~ledd/muskel",
   "hodeskallen": "bein~ledd/muskel",
   "skulderen": "ledd~bein/muskel",
   "leggbeinet": "bein~ledd/muskel",
   "ankelen": "ledd~bein/muskel"
  },
  "ask|Les teksten. Kryss av.": {
   "Hvor møtes beina i overarmen og underarmen?": "i albuen~i håndleddet/i skulderen",
   "Du strekker armen. Hvilken muskel trekker?": "muskelen bak på overarmen~muskelen foran på overarmen/leggmuskelen",
   "Du bøyer armen. Hvilken muskel blir kortere og tykkere?": "muskelen foran på overarmen~muskelen bak på overarmen/ingen av dem"
  },
  "ask|Hva skjer med muskler som blir brukt mye?": {
   "": "De blir sterkere.~De blir kortere for alltid./De blir tynnere."
  },
  "ask|Hva er likt med kneet og albuen?": {
   "": "Begge er ledd.~Begge er muskler./Begge sitter på armen."
  },
  "ask|Hvorfor trenger armen to muskler?": {
   "": "En muskel kan bare trekke.~Én muskel er for svak til å bære armen./Den ene hviler når du er trøtt."
  }
 },
 "G3-216": {
  "tf|Sant eller usant? Kryss av.": {
   "Hjertet pumper blodet rundt i kroppen.": "sant~usant",
   "Pulsen er lik hos alle barn.": "usant~sant",
   "Hjertet er like stort som hodet.": "usant~sant",
   "Hjertet hviler aldri helt.": "sant~usant",
   "Vi kan best kjenne pulsen med tommelen.": "usant~sant",
   "Hjertet slår fortere når du løper.": "sant~usant",
   "Pulsen er slag av hjertet som du kan kjenne.": "sant~usant",
   "Blodet frakter oksygen til musklene.": "sant~usant",
   "Hjertet sitter i magen.": "usant~sant",
   "Hjertet stopper når du sover.": "usant~sant"
  },
  "ask|Hvorfor måler vi pulsen flere ganger?": {
   "": "Da er tallene sikrere.~Da blir hjertet sterkere./Da blir pulsen lavere."
  },
  "ask|Hvorfor slår hjertet fortere når du hopper?": {
   "": "Musklene trenger mer oksygen.~Hjertet vil ha mer plass i brystet./Blodet blir tynnere når du er varm."
  },
  "ask|Hva skjer med pulsen når du hviler etterpå?": {
   "": "Den går ned igjen.~Den øker hele dagen./Den blir borte en stund."
  }
 },
 "G3-086": {
  "match|Hva gjør denne delen av kroppen? Trekk en strek.": {
   "slimet i nesa": "er klissete og fanger støv og bakterier",
   "øyevippene": "holder støv unna øyet",
   "huden": "dekker kroppen og stenger smitten ute",
   "tårene": "skyller støv og bakterier ut av øyet",
   "magesyra": "tar livet av mange bakterier vi svelger"
  },
  "sort|Hjelper det forsvaret til kroppen? Kryss av.": {
   "gni øynene med skitne hender": "nei~ja",
   "drikke av flaska til en som er syk": "nei~ja",
   "vaske hendene før maten": "ja~nei",
   "ta på et åpent sår": "nei~ja",
   "bite av neglene": "nei~ja",
   "hoste i albuen": "ja~nei",
   "klore av skorpen": "nei~ja",
   "la skorpen sitte": "ja~nei",
   "snyte seg i et papir": "ja~nei",
   "vaske et skrubbsår med vann": "ja~nei"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Kalde hender har ikke bakterier.": "usant~sant",
   "Vi kan se virus med en vanlig lupe.": "usant~sant",
   "Såpe hjelper oss å få bort smitte.": "sant~usant",
   "De fleste bakterier er ufarlige for oss.": "sant~usant",
   "Tårer kommer bare når vi er triste.": "usant~sant",
   "Bakterier er så små at vi ikke kan se dem.": "sant~usant",
   "Huden er kroppens største forsvar.": "sant~usant",
   "Skorpen bør vi klore av så fort som mulig.": "usant~sant",
   "Slimet i nesa er skadelig for kroppen.": "usant~sant",
   "Alle mennesker har bakterier på huden.": "sant~usant"
  },
  "ask|Hvorfor er det slik? Kryss av.": {
   "Hvorfor vasker legen hendene mellom hver pasient?": "for å stoppe smitte~for å få varme og myke hender/for å se fin ut på jobben",
   "En flue flyr rett mot øyet ditt. Hva skjer?": "Øyelokket lukker seg.~Øyet blir større./Øyet skifter farge.",
   "Hvorfor blør et lite sår før det slutter av seg selv?": "Blodet skyller såret.~Kroppen har for mye blod./Huden har ikke lært å stoppe det."
  },
  "match|Hva gjør denne delen? Trekk en strek.": {
   "ørevoksen": "fanger støv før det når trommehinnen",
   "hårene i nesa": "stopper pollen før det når lungene",
   "hosten": "dytter slim opp og ut av halsen",
   "spyttet": "vasker munnen mellom måltidene"
  }
 },
 "G3-887": {
  "match|Hva gjør du? Trekk en strek.": {
   "#no2-oy5-plaiegenou": "Jeg skyller såret med vann og setter på plaster.",
   "#no2-oy5-plaiemain": "Jeg holder den i rennende vann i tjue minutter.",
   "#no2-oy5-plaiebosse": "Jeg holder noe kaldt i et håndkle mot kulen.",
   "#no2-oy5-plaienez": "Jeg sitter, lener meg fram og klemmer på den myke delen."
  },
  "ask|Hva vet du? Kryss av.": {
   "Hvem henter du først når noen er skadet?": "en voksen~en på din egen alder/ingen, jeg venter litt",
   "Hvilket nummer har ambulansen?": "113~110/112",
   "Du får en vannblemme på hånden. Hva gjør du?": "lar den være hel~stikker hull på den/klemmer den flat",
   "En venn har slått seg og gråter. Hva sier du?": "«Jeg blir hos deg.»~«Slutt å gråte!»/«Det var din egen feil.»",
   "Operatøren på 113 ber deg om noe. Hva gjør du?": "det hun sier~legger på og prøver et annet nummer/venter til det kommer en voksen hjem",
   "Hva hjelper den som er blek og svimmel?": "å legge seg ned~å løpe en tur/å stå rett opp",
   "Du har fått en flis i fingeren. Hva gjør du?": "går til en voksen~ringer 113 og ber om en ambulanse/dytter den lenger inn så den ikke synes"
  },
  "sort|Gjør du dette eller ikke? Kryss av.": {
   "spørre hvor det gjør vondt": "ja~nei",
   "holde noe kaldt mot en kul": "ja~nei",
   "gni i et skrubbsår med skitne hender": "nei~ja",
   "bli hos den som er skadet": "ja~nei",
   "si hvor du er når du ringer 113": "ja~nei",
   "le av den som gråter": "nei~ja",
   "skylle en brannskade med vann": "ja~nei",
   "stikke hull på en vannblemme": "nei~ja",
   "dra i en arm som er skeiv og vond": "nei~ja",
   "legge hodet bakover ved neseblod": "nei~ja"
  },
  "ask|En venn er svimmel og blek. Hva hjelper?": {
   "": "legge seg ned mens du henter hjelp~løpe litt for å få varmen tilbake/stå alene ute i frisk luft"
  },
  "ask|Hvilket nummer har ambulansen?": {
   "": "113~110/112"
  }
 },
 "G3-803": {
  "sort|Handler det mest om kroppen eller tankene? Kryss av.": {
   "jeg er sterk i beina": "kroppen~tanker og følelser",
   "jeg er stolt av meg selv": "tanker og følelser~kroppen",
   "jeg gruer meg til noe": "tanker og følelser~kroppen",
   "jeg har fått et sår": "kroppen~tanker og følelser",
   "jeg føler meg trygg": "tanker og følelser~kroppen",
   "jeg tenker på noe vondt": "tanker og følelser~kroppen",
   "jeg savner noen": "tanker og følelser~kroppen",
   "jeg blir andpusten av å løpe": "kroppen~tanker og følelser",
   "jeg har vondt i en tann": "kroppen~tanker og følelser",
   "jeg har feber": "kroppen~tanker og følelser"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Å være trist er en sykdom.": "usant~sant",
   "Kropp og tanker påvirker hverandre.": "sant~usant",
   "Det er lov å be om hjelp når tankene er tunge.": "sant~usant",
   "Det er barnslig å snakke om følelser.": "usant~sant",
   "Det er vanlig å ha en dårlig dag.": "sant~usant",
   "Alle mennesker har psykisk helse.": "sant~usant",
   "Søvn er bra for både kroppen og humøret.": "sant~usant",
   "Vi må være glade for å være friske.": "usant~sant",
   "Fysisk helse er det samme som styrke.": "usant~sant",
   "Vi kan se tanker på et røntgenbilde.": "usant~sant",
   "En tur ute hjelper kroppen, men ikke humøret.": "usant~sant",
   "Alle kan ha en tung dag uten å være syke.": "sant~usant",
   "Den som sørger, skal helst ikke snakke om det.": "usant~sant",
   "Vi ser alltid på ansiktet hvordan noen har det.": "usant~sant",
   "Å være sammen med venner er godt for helsa.": "sant~usant",
   "Den som gråter, er svak.": "usant~sant",
   "Latter kan gjøre kroppen avslappet.": "sant~usant",
   "Vi kan ha vondt i magen når vi gruer oss.": "sant~usant"
  },
  "sort|Hva er det mest bra for? Kryss av.": {
   "pusse tennene": "kroppen~tanker og følelser/begge",
   "si fra når noe er urettferdig": "tanker og følelser~kroppen/begge",
   "snakke med noen du stoler på": "tanker og følelser~kroppen/begge",
   "gå tur med familien": "begge~kroppen/tanker og følelser",
   "vaske et sår": "kroppen~tanker og følelser/begge",
   "sove nok": "begge~kroppen/tanker og følelser",
   "leke ute med venner": "begge~kroppen/tanker og følelser"
  },
  "ask|Hva vet du om helse? Kryss av.": {
   "Hva er sant om en tur i skogen?": "Den er bra for både kropp og tanker.~Den er bare bra for beina og føttene./Den er bare bra når sola skinner.",
   "Du har grudd deg i mange dager. Hva er lurt?": "å fortelle det til en voksen~å holde det for seg selv/å vente til det går over av seg selv",
   "Hva betyr psykisk helse?": "hvordan tankene og følelsene har det~hvor fort og langt kroppen klarer å løpe/hvor sterke armene og beina er"
  }
 },
 "G3-609": {
  "match|Hvilken følelse passer best? Trekk en strek.": {
   "Noen river ned tårnet ditt med vilje.": "sint",
   "Du fant katten som var borte.": "lettet",
   "Du skal synge alene foran alle foreldrene.": "nervøs",
   "Du har klart å svømme over hele bassenget.": "stolt",
   "Turen du har gledet deg til, blir avlyst.": "skuffet"
  },
  "sort|Hjelper dette deg med å bli rolig? Kryss av.": {
   "skrive noe sint i gruppechatten": "hjelper ikke~hjelper",
   "ta en pause alene": "hjelper~hjelper ikke",
   "gå en liten tur": "hjelper~hjelper ikke",
   "puste rolig ti ganger": "hjelper~hjelper ikke",
   "late som ingenting i mange dager": "hjelper ikke~hjelper",
   "rope stygge ord": "hjelper ikke~hjelper",
   "fortelle det til noen": "hjelper~hjelper ikke",
   "slå eller sparke": "hjelper ikke~hjelper",
   "klemme en pute": "hjelper~hjelper ikke",
   "ødelegge noe": "hjelper ikke~hjelper",
   "spørre om en klem": "hjelper~hjelper ikke",
   "si at alt er en annens feil": "hjelper ikke~hjelper",
   "ringe og skjelle ut noen": "hjelper ikke~hjelper",
   "kaste ting på gulvet": "hjelper ikke~hjelper",
   "tegne det du føler": "hjelper~hjelper ikke",
   "rive i stykker en bok": "hjelper ikke~hjelper",
   "sitte litt i en stille krok": "hjelper~hjelper ikke",
   "høre på rolig musikk": "hjelper~hjelper ikke",
   "smelle igjen døra så hardt du kan": "hjelper ikke~hjelper",
   "telle langsomt til tjue": "hjelper~hjelper ikke"
  },
  "cell|Hva kjenner barnet? Velg blant": {
   "Du fikk til hjulet du har øvd på i flere uker. – følelse": "stolt",
   "Festen du skulle i, er flyttet til en dag du ikke kan. – følelse": "skuffet",
   "Legen sier at foten din ikke er brukket. – følelse": "lettet",
   "Du skal holde en tale for hele skolen i morgen. – følelse": "nervøs",
   "Noen har spist opp kaka du hadde spart. – følelse": "sint"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Vi kjenner følelser i kroppen.": "sant~usant",
   "Andre barn har ikke vonde følelser.": "usant~sant",
   "Gutter gråter ikke.": "usant~sant",
   "Når du er sint, er det greit å slå litt.": "usant~sant",
   "Alle følelser er lov.": "sant~usant",
   "Du kan ha to følelser samtidig.": "sant~usant",
   "Tøffe barn er aldri redde.": "usant~sant",
   "Det hjelper å sette ord på det du kjenner.": "sant~usant",
   "En sterk følelse går over etter hvert.": "sant~usant",
   "Det er best å ordne opp helt alene.": "usant~sant",
   "Også voksne blir redde.": "sant~usant",
   "Vi kan vente litt før vi svarer når vi er sinte.": "sant~usant",
   "Sjalusi er en vanlig følelse.": "sant~usant",
   "Den som er trist, må være alene.": "usant~sant",
   "Vi kan velge hva vi skal føle.": "usant~sant",
   "Vi må spørre før vi gir noen en klem.": "sant~usant",
   "Den som er sint, kan ikke være snill.": "usant~sant",
   "Vi kan se på klærne hvordan noen har det.": "usant~sant"
  }
 },
 "G3-604": {
  "sort|Blir det lettere å sovne? Kryss av.": {
   "fortelle om dagen til en voksen": "ja~nei",
   "drikke energidrikk om kvelden": "nei~ja",
   "dempe lyset": "ja~nei",
   "sette på høy musikk": "nei~ja",
   "legge seg til fast tid": "ja~nei",
   "legge bort skjermen en time før": "ja~nei",
   "spille et spennende spill i senga": "nei~ja",
   "legge mobilen under puta": "nei~ja",
   "lese en rolig bok": "ja~nei",
   "se en skummel film": "nei~ja"
  }
 },
 "G3-087": {
  "ask|Hva vet du? Kryss av.": {
   "Hva skal til for at det blir et foster?": "en eggcelle og en sædcelle~to eggceller/bare en sædcelle",
   "Omtrent hvor lenge vokser fosteret før det blir født?": "førti uker~bare ti uker/hele to år",
   "Hvor vokser fosteret?": "i livmoren~i magesekken/i lungene"
  },
  "tf|Sant eller usant? Kryss av.": {
   "En nyfødt baby griper om en finger.": "sant~usant",
   "Barn kan komme til familien sin ved adopsjon.": "sant~usant",
   "Alle nyfødte babyer er like tunge.": "usant~sant",
   "Alle fostre får mat gjennom navlestrengen.": "sant~usant",
   "I uke 12 har fosteret fingre og tær.": "sant~usant",
   "Fosteret er ferdig etter noen få uker.": "usant~sant",
   "Fosteret spiser med munnen i livmoren.": "usant~sant",
   "Fosteret kan puste luft i livmoren.": "usant~sant",
   "Noen ganger blir det født tvillinger.": "sant~usant",
   "Et menneske begynner som et egg med skall.": "usant~sant"
  },
  "gap|Skriv ordene som mangler.": {
   "Når en eggcelle og en sædcelle smelter sammen, er egget ___.": "befruktet",
   "Så vokser et ___ i livmoren.": "foster",
   "Det får mat og oksygen gjennom ___.": "navlestrengen",
   "Livet begynner med at en eggcelle smelter sammen med en ___.": "sædcelle",
   "Fosteret vokser inne i ___ til det er klart til å bli født.": "livmoren",
   "Fosteret vokser inne i livmoren til det er klart til å bli ___.": "født",
   "Et befruktet egg deler seg i mange ___.": "celler",
   "De blir til et ___.": "foster",
   "Etter omtrent førti ___ blir babyen født.": "uker",
   "Fosteret ligger i ___.": "livmoren",
   "Der får det mat gjennom ___.": "navlestrengen",
   "I uke 12 har det både ___ og tær.": "fingre",
   "En ___ møter en eggcelle.": "sædcelle",
   "Det blir én celle, som ___ seg igjen og igjen.": "deler",
   "Nå vokser det et nytt ___.": "foster"
  }
 },
 "G3-088": {
  "sort|Hvem gjelder det for? Kryss av.": {
   "har rett til å si nei": "alle~noen",
   "liker fotball": "noen~alle",
   "trenger søvn": "alle~noen",
   "er redd for hunder": "noen~alle",
   "har langt hår": "noen~alle",
   "liker å danse": "noen~alle",
   "kan bli lei seg": "alle~noen",
   "har livmor": "noen~alle",
   "har hjerte og lunger": "alle~noen",
   "trenger mat og drikke": "alle~noen"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Det er greit å le av klærne til andre.": "usant~sant",
   "En gutt kan like å strikke.": "sant~usant",
   "Kroppen din bestemmer du over.": "sant~usant",
   "Rosa er en farge for jenter.": "usant~sant",
   "Gutter kan ikke danse ballett.": "usant~sant",
   "Både gutter og jenter kan bli bønder.": "sant~usant",
   "Alle fortjener å bli møtt med respekt.": "sant~usant",
   "Alle jenter liker det samme.": "usant~sant",
   "Gutter skal skjule at de er redde.": "usant~sant",
   "Alle kan gråte når de er lei seg.": "sant~usant",
   "Vi er født med ulike kropper, og det er bra.": "sant~usant",
   "Blå klær er laget for gutter.": "usant~sant",
   "En jente kan bli pilot.": "sant~usant",
   "Langt hår passer for både gutter og jenter.": "sant~usant",
   "Gutter kan ikke bli sykepleiere.": "usant~sant",
   "Jenter kan ikke spille trommer.": "usant~sant"
  },
  "sort|Kropp, eller noe vi liker å gjøre? Kryss av.": {
   "baker brød på lørdager": "noe vi liker~kropp",
   "danser gjerne": "noe vi liker~kropp",
   "har penis": "kropp~noe vi liker",
   "har livmor": "kropp~noe vi liker",
   "vokser": "kropp~noe vi liker",
   "samler på steiner": "noe vi liker~kropp",
   "synes blått er finest": "noe vi liker~kropp",
   "spiller i korps": "noe vi liker~kropp",
   "har brune øyne": "kropp~noe vi liker",
   "har hjerte": "kropp~noe vi liker"
  },
  "ask|Hva bestemmer hva du liker å leke?": {
   "": "du selv~kjønnet ditt/klærne dine"
  },
  "ask|Hvem kan bli brannkonstabel?": {
   "": "den som lærer seg jobben~bare den som er gutt/bare den som er høyere enn alle andre"
  },
  "ask|Et barn har valgt en jakke de andre ler av. Hva gjør du?": {
   "": "sier at det er fint å velge selv~ler med, så ingen ler av meg/ber barnet kjøpe en annen jakke"
  },
  "ask|Hva er riktig? Kryss av.": {
   "En gutt vil lære å strikke. Hva sier du?": "«Så gøy!»~«Det må du spørre jentene om lov til.»/«Strikking er ikke noe for deg.»",
   "Læreren deler klassen i «gutter mot jenter». En i klassen liker det ikke. Hva kan dere gjøre?": "trekke lodd om lagene~la den som klager, sitte og se på/la guttene velge først hver gang",
   "Hvorfor er det mer likt enn ulikt mellom kroppene våre?": "Vi er alle mennesker.~Vi er like høye./Vi har like klær."
  }
 },
 "G3-864": {
  "tf|Sant eller usant? Kryss av.": {
   "Minus fem grader er kaldere enn null grader.": "sant~usant",
   "En høy stolpe viser et stort tall.": "sant~usant",
   "Det er like varmt om natta som om dagen.": "usant~sant",
   "Termometeret må henge i skyggen når vi måler.": "sant~usant",
   "En værstasjon måler været hele døgnet.": "sant~usant",
   "Minus ti grader er varmere enn null grader.": "usant~sant",
   "Termometeret viser hvor mye det regner.": "usant~sant",
   "Den laveste stolpen viser den varmeste dagen.": "usant~sant",
   "Regn måles i millimeter.": "sant~usant",
   "Det er alltid kaldere når det regner.": "usant~sant"
  }
 },
 "G3-904": {
  "ask|Hva vet du om værmeldinger? Kryss av.": {
   "Hvem lager værmeldingen?": "meteorologer~fiskere/politiet",
   "Hva betyr det at regn er sannsynlig?": "at det nok blir regn~at det regner akkurat nå/at det regnet i går",
   "Hvorfor trenger bonden værmeldingen?": "Høyet må være tørt når det skal inn.~Kyrne må få vite om det blir regn i morgen./Traktoren går bare når det er sol.",
   "Hva betyr et oransje farevarsel?": "Været kan bli farlig.~Det blir en fin dag for tur./Det blir varmere enn vanlig."
  },
  "ask|Hva betyr det? Kryss av.": {
   "Hva betyr det at regn er sannsynlig?": "at det nok blir regn~at det regner akkurat nå/at det regnet i går",
   "Hvorfor trenger bonden værmeldingen?": "Høyet må være tørt når det skal inn.~Kyrne må få vite om det blir regn i morgen./Traktoren går bare når det er sol.",
   "Hva betyr et oransje farevarsel?": "Været kan bli farlig.~Det blir en fin dag for tur./Det blir varmere enn vanlig.",
   "Hvem lager værmeldingen?": "meteorologer~fiskere/politiet"
  }
 },
 "G3-721": {
  "sort|Sparer dette vann? Kryss av.": {
   "vaske én genser alene i maskinen": "nei~ja",
   "fylle badekaret hver dag": "nei~ja",
   "ta en kort dusj": "ja~nei",
   "skru av kranen mens du pusser tennene": "ja~nei",
   "bruke det lille spylet": "ja~nei",
   "fylle hele oppvaskmaskinen": "ja~nei",
   "leke med hageslangen hver dag": "nei~ja",
   "reparere en kran som drypper": "ja~nei",
   "la vannet renne til det blir kaldt": "nei~ja",
   "bruke det store spylet hver gang": "nei~ja"
  },
  "ask|Hva er ikke lurt å spare på?": {
   "": "vann til håndvask~vann til badekaret/vann til å spyle bilen"
  },
  "ask|Hva bruker vi mest vann til hjemme?": {
   "": "dusj og bad~å drikke/å koke poteter"
  },
  "ask|Norge har mye vann. Hvorfor skal vi spare likevel?": {
   "": "Det koster energi å rense og pumpe vannet.~Vannet i springen blir surt når vi bruker for mye./Fiskene i havet trenger vannet fra springen."
  }
 },
 "G3-886": {
  "sort|Kan dette skylles ned i do? Kryss av.": {
   "våtserviett": "nei~ja",
   "plaster": "nei~ja",
   "bæsj": "ja~nei",
   "tyggis": "nei~ja",
   "garn": "nei~ja",
   "tiss": "ja~nei",
   "q-tips": "nei~ja",
   "matolje": "nei~ja",
   "dopapir": "ja~nei"
  },
  "match|Hvor skal det? Trekk en strek.": {
   "gamle medisiner #hospital/medicine": "tilbake til apoteket",
   "en brukt våtserviett #no2-ox3-vatservett": "i søppelbøtta på badet",
   "en rest av maling #no2-ox3-fargburk": "til mottaket for farlig avfall",
   "en tom brusflaske #no3-xbrusflaske": "i panteautomaten"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Alt vannet fra do må renses.": "sant~usant",
   "Det er gratis for kommunen å fjerne propper i rørene.": "usant~sant",
   "Q-tips blir til jord i kloakkrøret.": "usant~sant",
   "Matolje holder rørene rene.": "usant~sant",
   "Alt som er lite, kan skylles ned.": "usant~sant",
   "Kaldt fett blir hardt og kan tette rør.": "sant~usant",
   "Medisiner kan vi skylle ned i vasken.": "usant~sant",
   "En våtserviett løser seg ikke opp i vann.": "sant~usant",
   "Dopapir løser seg opp i vann.": "sant~usant",
   "Vannet fra vasken renner i rør under gata.": "sant~usant"
  },
  "ask|Hvor gjør du av stekefett som er blitt stivt?": {
   "": "skraper det i søppelet~skyller det ned med varmt vann/heller det i do"
  },
  "ask|Hva skjer når mange skyller ned våtservietter?": {
   "": "De blir til en stor propp i røret.~De løser seg opp på noen minutter./De renser røret innvendig og gjør det blankt."
  },
  "ask|Hvorfor skal ikke medisiner i do?": {
   "": "Fisk og planter kan ta skade.~Tablettene er for tunge./Vannet blir farget rødt."
  }
 },
 "G3-920": {
  "match|Hva gir det mest av? Trekk en strek.": {
   "en lommelykt som er på #tools/flashlight": "lys",
   "sola #space/sun": "lys og varme",
   "en brødrister som er på #kitchen tools/toaster": "varme",
   "en løpesykkel som ruller #laufrad": "bevegelse",
   "en tromme som noen slår på #music/drum": "lyd"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Et nytt batteri varer evig.": "usant~sant",
   "Alle dyr får energi fra maten.": "sant~usant",
   "Plantene bruker energien fra sola.": "sant~usant",
   "Et batteri har energi lagret i seg.": "sant~usant",
   "En bil kan kjøre uten energi.": "usant~sant",
   "Lyd kommer av seg selv, uten energi.": "usant~sant",
   "Kroppen din bruker ingen energi når du sover.": "usant~sant",
   "Vind kan få et seil til å bevege båten.": "sant~usant",
   "Når du gnir hendene, blir de varme.": "sant~usant",
   "Energi er det samme som strøm.": "usant~sant"
  },
  "sort|Hva merker vi mest? Kryss av.": {
   "en vindmølle som snurrer": "bevegelse~varme/lys",
   "en syklist i fart": "bevegelse~varme/lys",
   "skjermen på en mobil": "lys~bevegelse/varme",
   "en lyktestolpe om kvelden": "lys~bevegelse/varme",
   "et strykejern i bruk": "varme~bevegelse/lys",
   "en stekeovn som står på": "varme~bevegelse/lys",
   "en ball som ruller": "bevegelse~varme/lys",
   "kakao som damper": "varme~bevegelse/lys",
   "stjernene på himmelen": "lys~bevegelse/varme",
   "en elv som renner": "bevegelse~varme/lys"
  },
  "ask|Hvor kommer energien fra? Kryss av.": {
   "Hvor er energien lagret i en lommelykt?": "i batteriet~i glasset/i bryteren",
   "Hva gjør et bål?": "Det gir både lys og varme.~Det gir bare lys./Det bruker opp lufta og gir kulde.",
   "Du løper fort. Hvor kom energien fra?": "fra maten du spiste~fra skoene du har på/fra bakken under deg",
   "Hva skjer med energien når du gnir hendene?": "Bevegelse blir til varme.~Varme blir til lys./Energien blir helt borte."
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvor kommer energien i veden fra?": "fra sola~fra lufta rundt bålet/fra fyrstikken som tente bålet",
   "Du trekker opp en lekebil. Hvor er energien før du slipper den?": "i fjæra~i gulvet under bilen/i hjulene på bilen",
   "Hvorfor trenger en racersyklist mye mat?": "Kroppen bruker energien i maten.~Sykkelen blir tyngre av den./Hjulene går lettere rundt.",
   "En vindmølle står stille. Hva mangler?": "vind~regn og kaldt vær/mer strøm fra et kraftverk"
  }
 },
 "G3-089": {
  "tf|Sant eller usant? Kryss av.": {
   "Strøm er usynlig.": "sant~usant",
   "Vannkraft gir mye av strømmen i Norge.": "sant~usant",
   "Kraftverket virker best når magasinet er tomt.": "usant~sant",
   "Vannet blir borte når turbinen snurrer.": "usant~sant",
   "Sola får strøm fra et kraftverk.": "usant~sant",
   "En energikjede begynner ofte med sola.": "sant~usant",
   "Høyt oppe i fjellet har vannet energi lagret.": "sant~usant",
   "Alle land har like mye vannkraft.": "usant~sant",
   "Vannet må falle nedover for å gi strøm i kraftverket.": "sant~usant",
   "Vannkraft lager mye røyk.": "usant~sant",
   "I en tørr sommer får kraftverket mindre å jobbe med.": "sant~usant",
   "Vannet kan ikke brukes igjen etter kraftverket.": "usant~sant",
   "Kraftverket virker like godt når elva er tørr.": "usant~sant",
   "Også bølgene på havet har energi.": "sant~usant",
   "Vann høyt oppe i fjellet har energi lagret i seg.": "sant~usant",
   "Et kraftverk lager vannet det bruker.": "usant~sant"
  },
  "ask|Hva driver generatoren?": {
   "": "turbinen~lampa/ledningen"
  },
  "ask|Hva skjer hvis det regner svært lite et helt år?": {
   "": "Det blir mindre vann til kraftverket.~Turbinen snurrer mye fortere./Lampene lyser sterkere enn før."
  },
  "ask|Hvorfor ligger magasinet høyt oppe?": {
   "": "Vannet får stor fart nedover.~Vannet er varmere på fjellet./Der er det flest lamper."
  },
  "gap|Skriv ordene som mangler.": {
   "Regn og snø faller på fjellet og samler seg i ___.": "magasinet",
   "Vannet renner ned og treffer ___.": "turbinen",
   "Den snurrer og driver ___, som lager strøm til lampa.": "generatoren",
   "Når det renner ned, er det i ___.": "bevegelse",
   "Turbinen snurrer, og generatoren lager ___.": "strøm",
   "Lampa gir oss ___.": "lys",
   "Vannet får ___ til å snurre.": "turbinen",
   "Den driver generatoren, som lager ___.": "strøm",
   "Den går gjennom ___ fram til lampa.": "ledninger",
   "___ får vannet til å fordampe.": "Sola",
   "Det faller som regn og ___ på fjellet.": "snø",
   "Vannet samles i et ___ over kraftverket.": "magasin",
   "Strømmen til lampa kommer fra ___.": "generatoren",
   "Den drives av ___, som snurrer når vannet renner ned fra magasinet.": "turbinen",
   "Den drives av turbinen, som snurrer når ___ renner ned fra magasinet.": "vannet"
  },
  "ask|Et tre river ned strømlinja. Hva skjer i huset?": {
   "": "Alt som går på strøm, stopper.~Kjøleskapet blir kaldere./Lampene lyser sterkere."
  },
  "ask|Hva kan et sted uten fjell og elver bruke?": {
   "": "vindmøller og solceller~bare stearinlys/store fossefall i fjellet"
  },
  "ask|Hvorfor virker kjøleskapet om natta også?": {
   "": "Kraftverket går hele døgnet.~Kulda ute holder det i gang./Det hviler og sparer til dagen etter."
  }
 },
 "G3-725": {
  "match|Hvilken energikilde er det? Trekk en strek.": {
   "#solaranlage": "Lys treffer platene på taket.",
   "#windrad": "Bladene snurrer når det blåser.",
   "#erdgas": "Den brenner med blå flamme.",
   "#wasserkraftwerk": "Elva og magasinet gir kraft."
  },
  "sort|Sparer du energi, eller sløser du? Kryss av.": {
   "la kjøleskapsdøra stå oppe": "sløser~sparer",
   "la tv-en stå på når ingen ser": "sløser~sparer",
   "fylle badekaret hver dag": "sløser~sparer",
   "sykle i stedet for å kjøre bil": "sparer~sløser",
   "ta på en genser i stedet for å skru opp varmen": "sparer~sløser",
   "kjøre en halvtom vaskemaskin": "sløser~sparer",
   "ha vinduet åpent over en varm ovn": "sløser~sparer",
   "dusje kort": "sparer~sløser",
   "henge klærne til tørk": "sparer~sløser",
   "slukke lyset når du går": "sparer~sløser"
  },
  "sort|Tar energikilden slutt en gang? Kryss av.": {
   "vind": "tar ikke slutt~tar slutt",
   "olje": "tar slutt~tar ikke slutt",
   "kull": "tar slutt~tar ikke slutt",
   "bølger på havet": "tar ikke slutt~tar slutt",
   "vann som renner": "tar ikke slutt~tar slutt",
   "gass": "tar slutt~tar ikke slutt",
   "sollys": "tar ikke slutt~tar slutt"
  }
 },
 "G3-915": {
  "ask|Se på tegningen. Kryss av.": {
   "Hvor er akebrettet høyest?": "ved A~ved B/ved C",
   "Hva skjer etter C?": "Snøen bremser farten.~Farten øker helt til skolen./Akebrettet går opp igjen.",
   "Hvor er farten størst?": "ved C~ved A/ved B"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Uten høyde får vi mest fart.": "usant~sant",
   "Et akebrett øverst har energi lagret.": "sant~usant",
   "Akebrettet kan gli opp bakken uten hjelp.": "usant~sant",
   "Vi må ta sats for å få fart nedover.": "usant~sant",
   "Alle som aker, bør bruke hjelm.": "sant~usant",
   "En brattere bakke gir mindre fart.": "usant~sant",
   "Snøen bremser akebrettet på flata.": "sant~usant",
   "Et tomt akebrett glir også nedover.": "sant~usant",
   "Vi får størst fart når snøen er våt og tung.": "usant~sant",
   "Høyere start gir mer fart.": "sant~usant"
  },
  "ask|Du vil gli lenger. Hva hjelper?": {
   "": "å starte høyere oppe~å starte lenger nede/å sette føttene i snøen"
  },
  "ask|Hvorfor må ingen dytte i forsøket?": {
   "": "Da vet vi ikke hva høyden gjør.~Da blir bakken fort ødelagt./Da blir det for kaldt å ake."
  },
  "ask|Snøen er våt og tung. Hva skjer?": {
   "": "Akebrettet stopper tidligere.~Akebrettet glir mye lenger./Bakken blir høyere."
  },
  "ask|Mange har akt i bakken, og snøen er blitt glatt. Hva skjer nå?": {
   "": "Akebrettet glir lettere og går lenger.~Akebrettet stopper tidligere./Bakken blir brattere."
  },
  "ask|Dere strør sand i akebakken. Hva skjer med farten?": {
   "": "Den blir lavere.~Den blir høyere for hvert korn./Den blir den samme hele dagen."
  },
  "ask|Hva gjør en skiløper som vil stoppe?": {
   "": "setter skiene på tvers~lener meg framover/setter skiene helt rett fram"
  }
 },
 "G3-723": {
  "sort|Lyser pæra? Kryss av.": {
   "Ledningen går helt rundt. #no2-sx3-kretsok": "ja~nei",
   "Bryteren er åpen. #no2-sx3-kretsoppen": "nei~ja",
   "Ledningen er løs ett sted. #no2-sx3-kretsglapp": "nei~ja",
   "Bryteren er lukket. #no2-sx3-kretsstangd": "ja~nei",
   "Det sitter en binders i kretsen. #no2-sx3-kretsgem": "ja~nei",
   "Det sitter et viskelær i kretsen. #no2-sx3-kretssudd": "nei~ja"
  },
  "sort|Leder det strøm? Kryss av.": {
   "en spiker av jern": "ja~nei",
   "en nøkkel": "ja~nei",
   "et viskelær": "nei~ja",
   "en mynt": "ja~nei",
   "en linjal av tre": "nei~ja",
   "en skje av stål": "ja~nei",
   "en bit aluminiumsfolie": "ja~nei",
   "et plastrør": "nei~ja",
   "en ballong": "nei~ja",
   "en glasskule": "nei~ja"
  },
  "ask|Hvordan virker kretsen? Kryss av.": {
   "Hvorfor er det plast rundt kobbertråden?": "Plast leder ikke strøm.~Plast får strømmen til å gå fortere./Plast gjør ledningen tyngre.",
   "Hva gjør en bryter?": "åpner og lukker kretsen~gjør strømmen sterkere/lader opp batteriet",
   "Du løsner én ledning. Hva skjer?": "Pæra slukner med en gang.~Pæra lyser halvt så sterkt./Batteriet blir tomt med en gang.",
   "Pæra lyser ikke. Hva sjekker du først?": "om alle ledningene sitter fast~om pæra er varm/om ledningene er lange nok"
  }
 },
 "G3-724": {
  "sort|Trygt eller farlig? Kryss av.": {
   "lade nettbrettet på bordet mens du er våken": "trygt~farlig",
   "lade mobilen under puta": "farlig~trygt",
   "tørke hendene før du tar på en bryter": "trygt~farlig",
   "stikke en saks i en stikkontakt": "farlig~trygt",
   "tømme brødristeren for smuler når støpselet er ute": "trygt~farlig",
   "trekke i støpselet, ikke i ledningen": "trygt~farlig",
   "fly med drage der det ikke er ledninger": "trygt~farlig",
   "klatre i en mast med strømledninger": "farlig~trygt",
   "åpne et støpsel som er ødelagt": "farlig~trygt",
   "bruke hårføner ved et fullt badekar": "farlig~trygt"
  },
  "match|Hva hører sammen? Trekk en strek.": {
   "sikringen": "slår av strømmen når noe er galt",
   "et gult skilt med lyn": "advarer mot høy spenning",
   "plast rundt ledningen": "holder strømmen inne",
   "vann": "kan lede strømmen til kroppen"
  },
  "ask|Hva gjør du? Kryss av.": {
   "Dragen din henger i en høyspentledning. Hva gjør du?": "Jeg går unna og sier fra.~Jeg drar rolig i snora./Jeg slår den ned med en pinne.",
   "På en dør står et gult skilt med et lyn. Hva gjør du?": "Jeg lar døra være.~Jeg åpner og titter inn./Jeg banker på og venter.",
   "Ledningen til lampa er ødelagt. Du ser kobbertråd. Hva gjør du?": "Jeg henter en voksen.~Jeg tar tape rundt den./Jeg slukker og leser videre.",
   "Det er vann på gulvet ved en stikkontakt. Hva gjør du?": "Jeg holder meg unna og henter hjelp.~Jeg tørker det raskt opp med en klut./Jeg trekker ut støpselet med våte hender.",
   "Det lyner, og du bader. Hva gjør du?": "Jeg går opp av vannet.~Jeg dykker ned til det er over./Jeg tar på svømmeføtter.",
   "En kabel ligger på bakken etter stormen. Hva gjør du?": "Jeg holder meg langt unna.~Jeg flytter den med en våt gren./Jeg hopper forsiktig over den.",
   "Laderen er blitt veldig varm. Hva gjør du?": "Jeg slutter å bruke den.~Jeg legger den under puta./Jeg heller litt vann på den.",
   "Kniven er falt ned i brødristeren, og støpselet er i. Hva gjør du?": "Jeg sier fra til en voksen.~Jeg fisker den opp selv./Jeg rister litt på den."
  }
 },
 "G3-584": {
  "tf|Sant eller usant? Kryss av.": {
   "Også en ullgenser kan lade ballongen.": "sant~usant",
   "Håret reiser seg mot ballongen.": "sant~usant",
   "Forsøket virker best på badet.": "usant~sant",
   "Forsøket virker dårligere når lufta er fuktig.": "sant~usant",
   "En ladet ballong kan henge på veggen en stund.": "sant~usant",
   "Papiret fester seg fordi ballongen er klissete.": "usant~sant",
   "Ballongen må lades i stikkontakten.": "usant~sant",
   "En ladet ballong kan gi et farlig støt.": "usant~sant",
   "Vi må gni ballongen for å lade den.": "sant~usant",
   "Fargen på ballongen avgjør om det virker.": "usant~sant"
  },
  "ask|Statisk elektrisitet rundt oss. Kryss av.": {
   "Du tar av deg en ullgenser, og det knitrer. Hva er det?": "små gnister~ulltråder som ryker/varm luft som slipper ut",
   "Du får et lite støt av dørhåndtaket. Hvorfor?": "Kroppen din var ladet.~Dørhåndtaket var for varmt./Det var strøm i døra fra en ledning.",
   "To ladde ballonger henger i hver sin tråd. Hva skjer?": "De dytter hverandre litt bort.~De setter seg fast i hverandre./De faller rett ned på gulvet."
  },
  "ask|Les teksten. Kryss av.": {
   "Hva støter sammen inne i tordenskya?": "iskorn og dråper~varme og kalde steiner/støv og sand fra bakken",
   "Hva er tordenen?": "smellet når lufta blir svært varm~to skyer som støter sammen/regnet som treffer bakken",
   "Hva er likt for lynet og ballongen?": "Begge har med ladning å gjøre.~Begge er fulle av varm luft./Begge må ha et batteri."
  }
 },
 "G3-585": {
  "sort|Trekker magneten den til seg? Kryss av.": {
   "glasskule": "nei~ja",
   "nøkkel av jern": "ja~nei",
   "blyant av tre": "nei~ja",
   "binders av stål": "ja~nei",
   "skrue av stål": "ja~nei",
   "viskelær": "nei~ja",
   "spiker av jern": "ja~nei",
   "boks av stål": "ja~nei",
   "folie av aluminium": "nei~ja",
   "ring av gull": "nei~ja"
  },
  "tf|Sant eller usant? Kryss av.": {
   "En magnet har to poler, nord og sør.": "sant~usant",
   "To magneter kan dytte hverandre bort.": "sant~usant",
   "Magneten virker gjennom papir.": "sant~usant",
   "Magneten trekker til seg tynt tre.": "usant~sant",
   "Magneten trekker til seg alle metaller.": "usant~sant",
   "Magneten virker sterkest helt inntil.": "sant~usant",
   "En magnet kan virke under vann.": "sant~usant",
   "Magneten blir tom når den henger lenge.": "usant~sant",
   "Magneten fester seg til plast.": "usant~sant",
   "Kraften i en magnet kan vi se.": "usant~sant"
  },
  "ask|Du har en boks. Magneten fester seg ikke. Hva kan boksen være av?": {
   "": "aluminium~jern/stål"
  },
  "ask|Hvorfor henger tegningen fast på kjøleskapet?": {
   "": "Magneten virker gjennom papiret.~Papiret er selv blitt til en ny magnet./Kjøleskapet er så kaldt."
  },
  "ask|En sikkerhetsnål har falt i et glass vann. Hvordan får du den opp uten å bli våt på hånden?": {
   "": "med en magnet utenpå glasset~med et sugerør som du stikker ned i vannet/med en linjal av tre"
  },
  "ask|Hvorfor er det slik? Kryss av.": {
   "Magneten holder fem ark, men ikke femti. Hvorfor?": "Avstanden blir for stor.~Magneten blir tom for kraft./Papir stopper alle magneter.",
   "På gjenbruksstasjonen skal jern skilles fra aluminium. Hva er lurt?": "en stor magnet~en sterk vifte/en kraftig lampe",
   "Du har mistet en synål på teppet. Hva gjør du?": "drar en magnet over teppet~drar en ullgenser over teppet/drar en linjal av plast over teppet",
   "Et armbånd av gull ligger ved magneten. Hva skjer?": "ingenting~Det spretter bort til magneten./Det blir dyttet bort."
  }
 },
 "G3-722": {
  "sort|Hva gjør magnetene? Kryss av.": {
   "#no3-xmag-ss": "dytter~trekker",
   "#no3-xmag-nn": "dytter~trekker",
   "#no3-xmag-ns": "trekker~dytter",
   "#no3-xmag-sn": "trekker~dytter"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Magneter kan virke på avstand.": "sant~usant",
   "En stor magnet er sterkere enn alle små.": "usant~sant",
   "Noen magneter er sterkere enn andre.": "sant~usant",
   "Den røde enden er sterkest.": "usant~sant",
   "Kompassnåla er en magnet.": "sant~usant",
   "En magnet virker gjennom et ark papir.": "sant~usant",
   "Alle magneter er sterkest ved polene.": "sant~usant",
   "Magneten får kraften sin fra et batteri.": "usant~sant",
   "En magnet kan miste en av polene sine.": "usant~sant",
   "Polene forsvinner når magneten brekker.": "usant~sant"
  },
  "ask|Tenk på polene. Kryss av.": {
   "En magnet deles i to. Hva har hver del?": "en nordpol og en sørpol~bare en nordpol/ingen poler",
   "En magnet svever over en annen. Hvilke poler møtes?": "to like poler~to ulike poler/det spiller ingen rolle",
   "To togvogner med magneter klikker sammen. Hvilke poler møtes?": "nord og sør~nord og nord/sør og sør",
   "To magneter sitter sammen. Du snur den ene. Hva kjenner du?": "De dytter hverandre bort.~De sitter like godt fast./De gjør ingenting mer."
  }
 },
 "G3-583": {
  "sort|Er friksjonen stor eller liten? Kryss av.": {
   "sokker på et glatt gulv": "liten~stor",
   "piggsko på is": "stor~liten",
   "skøyter på is": "liten~stor",
   "gummistøvler på ru stein": "stor~liten",
   "et akebrett på snø": "liten~stor",
   "hånden på en gummimatte": "stor~liten",
   "sandpapir mot tre": "stor~liten",
   "et sykkeldekk på tørr asfalt": "stor~liten",
   "våt såpe i hånden": "liten~stor",
   "ski med glider på hardt føre": "liten~stor"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Det er friksjon mellom blyanten og papiret.": "sant~usant",
   "Hendene blir varme når du gnir dem.": "sant~usant",
   "Olje gir mer friksjon.": "usant~sant",
   "Friksjon gjør at ting glir lettere.": "usant~sant",
   "Skøyter trenger mye friksjon.": "usant~sant",
   "Friksjonen hjelper deg å bremse.": "sant~usant",
   "Slitte dekk får dårligere feste.": "sant~usant",
   "Glatte såler gir best feste.": "usant~sant",
   "Vi kan slå av friksjonen med en bryter.": "usant~sant",
   "Uten friksjon ville vi skli når vi går.": "sant~usant"
  },
  "sort|Blir friksjonen større eller mindre? Kryss av.": {
   "sette pigger i dekkene": "større~mindre",
   "vaske gulvet med såpevann": "mindre~større",
   "smøre olje på hengslene": "mindre~større",
   "ta på sko med ru såle": "større~mindre",
   "strø sand på isen": "større~mindre",
   "legge en gummimatte på badegulvet": "større~mindre",
   "ha glider under skiene": "mindre~større",
   "polere isbanen": "mindre~større"
  },
  "ask|Tenk godt etter. Kryss av.": {
   "Hvorfor blir skosålene slitt?": "De gnir mot bakken for hvert steg.~De krymper når de blir våte./De tåler ikke sollyset ute.",
   "Det har regnet. Hvorfor må du bremse tidligere?": "Våt vei gir dårligere feste.~Våt vei er brattere enn tørr vei./Regnet gjør sykkelen lettere.",
   "Lokket sitter fast. Hvorfor hjelper en gummihanske?": "Gummi gir bedre feste.~Gummi gjør lokket mindre./Gummi er mykere enn glasset."
  },
  "ask|Hvorfor har klatrere kritt på hendene?": {
   "": "Da får de bedre grep.~Da veier kroppen mindre./Da blir hendene varmere."
  },
  "ask|Du fyrer opp med en fyrstikk. Hvorfor tar den fyr?": {
   "": "Den blir varm når den gnir.~Den blir våt når den gnir./Den får varme fra sola."
  },
  "ask|Du skal dra en tung sekk over snøen. Hva gjør det lettere?": {
   "": "å legge den på et akebrett~å strø sand foran den/å legge den på en gummimatte"
  },
  "ask|Døra knirker og går tungt. Hva hjelper?": {
   "": "olje på hengslene~sand på hengslene/vann på gulvet"
  }
 },
 "G3-218": {
  "tf|Sant eller usant? Kryss av.": {
   "Lufta bremser et flatt ark papir.": "sant~usant",
   "Tunge ting faller dobbelt så fort som lette.": "usant~sant",
   "Tyngdekraften virker ikke under vann.": "usant~sant",
   "Tyngdekraften virker inne og ute.": "sant~usant",
   "Tyngdekraften er slått av når du hopper.": "usant~sant",
   "Små ting kan ikke falle.": "usant~sant",
   "Du kan hoppe høyere på månen enn på jorda.": "sant~usant",
   "Fjæra daler sakte fordi den er myk.": "usant~sant",
   "Jorda trekker eplet nedover.": "sant~usant",
   "En fallskjerm fanger mye luft.": "sant~usant"
  },
  "tf|Hva står i teksten om Tiril? Kryss av.": {
   "Kulene er laget av glass.": "usant~sant",
   "Kulene er like store.": "sant~usant",
   "Jernkula er tyngst.": "sant~usant",
   "Kulene lander i et basseng.": "usant~sant",
   "Tiril slipper tre kuler.": "usant~sant",
   "Hun slipper kulene samtidig.": "sant~usant",
   "Tiril gjør forsøket med to baller.": "usant~sant",
   "Kulene lander nesten samtidig.": "sant~usant"
  },
  "ask|Hvorfor skjer det? Kryss av.": {
   "Hvorfor faller en hammer sakte på månen?": "Månen trekker svakere.~Månen har tykk luft./Hammeren er for kald.",
   "Hvorfor daler et flatt ark sakte?": "Lufta bremser det store arket.~Papir blir ikke trukket ned./Papir er tyngre enn det ser ut.",
   "Du krøller arket til en ball. Hva skjer?": "Det faller fortere.~Det faller saktere./Det blir hengende i lufta.",
   "Du kaster en ball rett opp. Hvorfor kommer den ned igjen?": "Jorda trekker på den.~Den blir tyngre i lufta./Vinden dytter den ned."
  },
  "ask|Tenk godt etter. Kryss av.": {
   "En stein faller fra en høy klippe. Hva skjer med farten?": "Den øker.~Den minker./Den er lik hele veien.",
   "To like flasker faller. Den ene er full av vann. Hvilken lander først?": "omtrent samtidig~den tomme, for den er lettest/den fulle, og lenge før den tomme",
   "En astronaut på månen hopper. Hva skjer?": "Hun hopper høyt.~Hun svever ut i verdensrommet for alltid./Hun får ikke føttene fra bakken."
  }
 },
 "G3-422": {
  "tf|Sant eller usant? Kryss av.": {
   "Siden med flest klosser går alltid ned.": "usant~sant",
   "En skålvekt virker som en vippehuske.": "sant~usant",
   "En kloss langt ute teller mer enn en kloss nær midten.": "sant~usant",
   "Vippa er i balanse bare når begge sider trekker like mye.": "sant~usant",
   "En kloss midt på vippa trekker den ene siden ned.": "usant~sant",
   "En skålvekt viser hvor lang en ting er.": "usant~sant",
   "En stor hund nær midten kan ha balanse med en liten langt ute.": "sant~usant",
   "Den tyngste siden går opp.": "usant~sant"
  }
 },
 "G3-428": {
  "match|Hva gjør delen? Trekk en strek.": {
   "skåla av metall": "lager lyden",
   "bryteren på lykta": "slår lyset av og på",
   "tannhjulene": "gjør at noe snurrer fort",
   "batteriet i lykta": "gir strøm",
   "armen på sykkelklokka": "tar imot trykket fra tommelen"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Én del kan alltid være borte uten at det merkes.": "usant~sant",
   "Tannhjul virker best uten tenner.": "usant~sant",
   "Lykta lyser sterkere når glasset er rødt.": "usant~sant",
   "Alle delene må virke sammen.": "sant~usant",
   "Et kjede kan flytte kraften fra ett hjul til et annet.": "sant~usant",
   "Lommelykta lyser når kretsen er åpen.": "usant~sant",
   "Et kjede gjør sykkelen tyngre å trå.": "usant~sant",
   "En fjær går tilbake når du slipper den.": "sant~usant",
   "Vi kan ta ting fra hverandre for å se på delene.": "sant~usant",
   "Sykkelklokka virker uten strøm.": "sant~usant"
  },
  "ask|Hva er galt? Kryss av.": {
   "Sykkelkjedet er tørt og rustent. Hva hjelper?": "litt olje på kjedet~mer luft i dekkene/et nytt batteri i lykta",
   "Kulepennen skriver ikke, men spissen er ute. Hva er trolig galt?": "Den er tom for blekk.~Fjæra er for lang./Arket er for tynt.",
   "Lommelykta lyser ikke. Pæra er hel. Hva prøver du først?": "å bytte batteri~å pusse glasset/å snu den opp ned",
   "Sykkelklokka er full av rust. Hva skjer?": "Delene glir dårlig, og den ringer svakt.~Lyden blir mye finere og høyere enn før./Klokka ringer av seg selv hele tida."
  },
  "ask|Finn feilen. Kryss av.": {
   "Ringeklokka på sykkelen er full av grus. Hva hører du?": "nesten ingenting~en mye høyere og klarere lyd enn før/to toner som spiller etter hverandre",
   "Den ene enden av ledningen har løsnet fra batteriet. Hva skjer?": "Lampa slukker.~Lampa lyser dobbelt så sterkt./Batteriet lader seg opp igjen.",
   "Du skrur på lommelykta. Den lyser svakt og gult. Hva er trolig feil?": "Batteriet er nesten tomt.~Kretsen er åpen./Bryteren er slått av.",
   "Kjedet er tørt og rustent. Hva hjelper?": "litt olje~mer luft i begge dekkene/et nytt batteri i lykta"
  }
 },
 "G3-222": {
  "sort|Er den styrt av et program? Kryss av.": {
   "en vaskemaskin": "ja~nei",
   "en saks": "nei~ja",
   "en skrutrekker": "nei~ja",
   "et trafikklys": "ja~nei",
   "en dør som åpner seg selv": "ja~nei",
   "en blyant": "nei~ja",
   "en panteautomat": "ja~nei",
   "en hammer": "nei~ja",
   "en robotstøvsuger": "ja~nei",
   "en tresleiv": "nei~ja"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Alle ting hjemme har et program.": "usant~sant",
   "En sensor kan måle lys eller varme.": "sant~usant",
   "Mennesker lager programmene.": "sant~usant",
   "Et program kan tenke som et menneske.": "usant~sant",
   "En robot har ekte følelser.": "usant~sant",
   "Et dataspill følger et program.": "sant~usant",
   "En robot må ha et program for å virke.": "sant~usant",
   "En sykkelbjelle følger et program.": "usant~sant",
   "En sensor finner på egne ideer.": "usant~sant",
   "Det kan være feil i et program.": "sant~usant",
   "En robotstøvsuger velger selv hva den liker.": "usant~sant",
   "Et program kan ikke forandres etterpå.": "usant~sant",
   "En heis husker hvilke knapper vi har trykket på.": "sant~usant",
   "Den som lager et program, må prøve det mange ganger.": "sant~usant",
   "En sensor kan bare måle lyd.": "usant~sant",
   "En termostat kan måle hvor varmt det er i rommet.": "sant~usant"
  },
  "match|Når virker den? Trekk en strek.": {
   "varmeovnen med termostat": "Rommet er blitt for kaldt.",
   "den runde alarmen i taket": "Det er røyk i lufta.",
   "gatelykta": "Det blir mørkt.",
   "tørkeren på do": "Noen holder våte fingre under den.",
   "døra i butikken": "Noen beveger seg foran den."
  }
 },
 "G3-209": {
  "sort|Går det inn, blir det behandlet, eller kommer det ut?": {
   "du får en pantelapp": "ut~inn/behandling",
   "du legger klær i vaskemaskinen": "inn~behandling/ut",
   "brødet blir stekt": "behandling~inn/ut",
   "klærne blir vasket": "behandling~inn/ut",
   "du putter inn en flaske": "inn~behandling/ut",
   "det renner kaffe i kanna": "ut~inn/behandling",
   "du legger brød i brødristeren": "inn~behandling/ut",
   "det spretter opp ristet brød": "ut~inn/behandling",
   "maskinen leser strekkoden": "behandling~inn/ut",
   "du heller vann i kaffetrakteren": "inn~behandling/ut",
   "maskinen teller flaskene": "behandling~inn/ut",
   "du tar ut rene klær": "ut~inn/behandling"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Flaskene må være klemt flate før vi panter.": "usant~sant",
   "En boks av aluminium gir pant.": "sant~usant",
   "Strekkoden forteller hva slags flaske det er.": "sant~usant",
   "Gamle flasker kan bli til nye flasker.": "sant~usant",
   "Store og små flasker gir like mye pant.": "usant~sant",
   "Vi kan bytte pantelappen i penger.": "sant~usant",
   "Pengene for panten kommer fra kommunen.": "usant~sant",
   "Syltetøyglass gir pant i automaten.": "usant~sant",
   "Lappen viser hvor mye du får.": "sant~usant",
   "Automaten kan velge hvor mye du får.": "usant~sant"
  },
  "cell|Tenk på brødristeren. Hva hører til hvor? Velg blant": {
   "inn – skriv": "loff",
   "behandling – skriv": "varme steker brødet",
   "ut – skriv": "ristet brød"
  },
  "cell|Tenk på vaskemaskinen. Hva hører til hvor? Velg blant": {
   "inn – skriv": "skitne klær",
   "behandling – skriv": "vann og såpe vasker",
   "ut – skriv": "rene klær"
  },
  "cell|Tenk på saftpressa. Hva hører til hvor? Velg blant": {
   "inn – skriv": "appelsiner",
   "behandling – skriv": "maskinen presser frukten",
   "ut – skriv": "saft"
  },
  "cell|Tenk på kopimaskinen. Hva hører til hvor? Velg blant": {
   "inn – skriv": "et ark",
   "behandling – skriv": "maskinen tar bilde av arket",
   "ut – skriv": "to like ark"
  },
  "cell|Tenk på popkornmaskinen. Hva hører til hvor? Velg blant": {
   "inn – skriv": "maiskorn",
   "behandling – skriv": "varm luft får kornene til å sprekke",
   "ut – skriv": "popkorn"
  },
  "ask|Hvorfor er det slik? Kryss av.": {
   "Hva skjer med flasker som blir pantet?": "De blir til nye ting.~De blir gravd ned./De blir lagret i et stort hus.",
   "Hvorfor får vi penger for tomme flasker?": "Da leverer flere dem inn.~Tomme flasker er dyrere enn fulle./Butikken trenger plass på hylla.",
   "Automaten tar ikke imot flaska. Hva er en vanlig grunn?": "Strekkoden er borte.~Flaska er tom./Flaska er av plast."
  }
 },
 "G3-421": {
  "tf|Sant eller usant? Kryss av.": {
   "Bølgepapp har folder inni.": "sant~usant",
   "I et rettferdig forsøk må alle arkene være like.": "sant~usant",
   "Papir kan ikke bære noe tyngre enn papir.": "usant~sant",
   "Et rullet ark er svakere enn et flatt.": "usant~sant",
   "Rør blir brukt i sykler fordi de er sterke og lette.": "sant~usant",
   "Et flatt ark bærer alltid mest.": "usant~sant",
   "Et ark blir tyngre når vi folder det.": "usant~sant",
   "Farge på papiret gjør det sterkere.": "usant~sant",
   "Et foldet ark er stivere enn et flatt.": "sant~usant",
   "Samme ark kan bli sterkere med ny form.": "sant~usant"
  },
  "sort|Er tingen stiv på grunn av folder eller rør?": {
   "en duk på et bord": "nei~ja",
   "en trapp av brettet stål": "ja~nei",
   "et lommetørkle": "nei~ja",
   "rammen på en sykkel": "ja~nei",
   "en side i en avis": "nei~ja",
   "et ark i en skrivebok": "nei~ja",
   "bølgepapp": "ja~nei",
   "et takdekke av bølgeblikk": "ja~nei"
  },
  "ask|Tenk godt etter. Kryss av.": {
   "Hvor ser du folder som gjør noe sterkt?": "inni en pappeske~i et vindu/i en murstein",
   "Hvorfor er sykkelen laget av rør?": "Rør er både sterke og lette.~Rør er mye billigere å male enn stenger./Rør er tyngre enn stenger.",
   "Hva må være likt i alle forsøkene med brua?": "arket og avstanden~fargen på myntene/hvilken dag det er"
  }
 },
 "G3-027": {
  "sort|Tåler materialet regn? Kryss av.": {
   "melkekartong": "ja~nei",
   "eske av silkepapir": "nei~ja",
   "plastflaske": "ja~nei",
   "pose av tynt papir": "nei~ja",
   "boks av plast": "ja~nei",
   "avis": "nei~ja"
  },
  "ask|Fuglemateren gynger så mye at frøene faller ut. Hva gjør du?": {
   "": "henger den i to snorer~fyller den helt full/tar bort pinnen"
  },
  "ask|Hvor bør fuglemateren henge?": {
   "": "der katten ikke når den~lavt ved bakken, så alle ser den/inne i en kjeller"
  },
  "ask|Frøene ble våte i regnet. Hva forandrer du?": {
   "": "lager et større tak~lager en lengre pinne/heller i flere frø enn før"
  },
  "ask|Hvorfor bygger vi av brukte ting?": {
   "": "Da blir det mindre avfall.~Da blir fuglene mettere./Da slipper vi å planlegge arbeidet."
  },
  "ask|Hva gjør vi etter testen?": {
   "": "forbedrer det som ikke virket~skriver kravene for første gang/kaster fuglemateren"
  }
 },
 "G3-919": {
  "sort|Hva er det? Kryss av.": {
   "en spiker #no2-ox3-spik": "fast stoff~væske/gass",
   "vann #no2-oy1-eau": "væske~fast stoff/gass",
   "boblene i brus #no2-ox3-bubbelvatten": "gass~fast stoff/væske",
   "lufta inni en ballong #no2-ox3-ballong": "gass~fast stoff/væske",
   "olje #no2-ox3-matolja": "væske~fast stoff/gass",
   "en stein #no2-oy1-caillou": "fast stoff~væske/gass",
   "melk #no2-op-mjolk": "væske~fast stoff/gass",
   "en sjokolade #no2-ox2-chokladfast": "fast stoff~væske/gass",
   "saft #no2-ox3-saft": "væske~fast stoff/gass",
   "en isbit #isbit-hand": "fast stoff~væske/gass",
   "vanndamp": "gass~fast stoff/væske",
   "is": "fast stoff~væske/gass",
   "såpe på flaske": "væske~fast stoff/gass",
   "lufta vi puster i": "gass~fast stoff/væske",
   "smør rett fra kjøleskapet": "fast stoff~væske/gass",
   "boblene i en brus": "gass~fast stoff/væske",
   "blod": "væske~fast stoff/gass",
   "sand": "fast stoff~væske/gass",
   "glass": "fast stoff~væske/gass",
   "honning som renner": "væske~fast stoff/gass",
   "regn": "væske~fast stoff/gass",
   "oksygen": "gass~fast stoff/væske",
   "et stearinlys": "fast stoff~væske/gass",
   "bensin": "væske~fast stoff/gass",
   "blekket i en penn": "væske~fast stoff/gass",
   "en tresleiv": "fast stoff~væske/gass",
   "heliumet i en festballong": "gass~fast stoff/væske",
   "lufta i et sykkeldekk": "gass~fast stoff/væske",
   "et kaldt stearinlys": "fast stoff~væske/gass",
   "oksygenet vi puster inn": "gass~fast stoff/væske",
   "papiret i en bok": "fast stoff~væske/gass",
   "modelleire": "fast stoff~væske/gass",
   "regnet i en dam": "væske~fast stoff/gass",
   "eplejuice": "væske~fast stoff/gass",
   "soyasaus": "væske~fast stoff/gass"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Når is smelter, blir den til gass.": "usant~sant",
   "Vi kan bygge et tårn av væske.": "usant~sant",
   "En gass sprer seg i hele rommet.": "sant~usant",
   "Alle faste stoffer har sin egen form.": "sant~usant",
   "Vi kan se lufta rundt oss.": "usant~sant",
   "En væske tar formen til glasset.": "sant~usant",
   "Vann kan være is, vann eller damp.": "sant~usant",
   "Når smør smelter, blir det en væske.": "sant~usant",
   "Lufta er uten vekt.": "usant~sant",
   "Alle væsker renner like lett.": "usant~sant"
  },
  "ask|Noen skreller en appelsin. Snart lukter hele rommet. Hvorfor?": {
   "": "Lukta sprer seg i lufta.~Saften renner bortover gulvet./Appelsinen blir større når du skreller den."
  },
  "ask|Du heller melk fra kartongen i en bolle. Hva endrer seg?": {
   "": "formen på melka~hvor mye melk det er/fargen på melka"
  },
  "ask|Ris kan helles. Hvorfor er ris likevel et fast stoff?": {
   "": "Hvert korn har sin egen form.~Ris er tørr, og væsker er våte./Ris er tyngre enn vann."
  },
  "ask|Et stearinlys brenner. Hva skjer med stearinen øverst?": {
   "": "Den smelter.~Den fryser til en hard klump./Den blir til en gass med en gang."
  },
  "ask|Hvorfor kan du ikke gå gjennom en vegg?": {
   "": "Veggen er et fast stoff.~Veggen er for varm./Veggen er laget av en væske."
  },
  "ask|Du åpner en brus, og det bruser. Hva kommer ut?": {
   "": "en gass~små biter av gryta/en ny væske fra bunnen"
  }
 },
 "G3-024": {
  "match|Hva skjer når vi blander? Trekk en strek.": {
   "olje i vann #no2-ox3-mix-olja": "Det blir to lag.",
   "natron i eddik #no2-ox3-mix-bikarb": "Det bruser.",
   "sand i vann #no2-ox3-mix-sand": "Det synker til bunnen.",
   "salt i vann #no2-ox3-mix-salt": "Kornene løser seg opp."
  },
  "tf|Sant eller usant? Kryss av.": {
   "Bare væsker kan blandes.": "usant~sant",
   "Saft og vann er en blanding.": "sant~usant",
   "Is kan bli til vann igjen.": "sant~usant",
   "Lufta vi puster i, er en blanding av gasser.": "sant~usant",
   "Rust er et nytt stoff.": "sant~usant",
   "Sukker blir borte for godt når det løser seg i vann.": "usant~sant",
   "Når sjokolade smelter, blir den til et nytt stoff.": "usant~sant",
   "Papir som er brent, kan bli papir igjen.": "usant~sant",
   "Når vi rører i vann, blir det til et nytt stoff.": "usant~sant",
   "Når et egg er stekt, blir det aldri rått igjen.": "sant~usant"
  },
  "ask|Hva viser at det er blitt noe nytt?": {
   "": "Det bobler og kommer en gass.~Glasset er fullt helt opp til kanten./Vannet er kaldt."
  },
  "ask|Hvordan får du saltet tilbake fra saltvannet?": {
   "": "lar vannet fordampe~heller vannet gjennom en sil/legger en magnet i vannet"
  },
  "ask|Hvordan får du sanden ut av vannet?": {
   "": "heller det gjennom et filter~rører fort rundt i glasset med en skje/legger på et lokk"
  },
  "sort|Ble det et nytt stoff? Kryss av.": {
   "is smelter": "nei~ja",
   "natron og eddik bruser": "ja~nei",
   "papir brenner": "ja~nei",
   "papir blir klippet i biter": "nei~ja",
   "et egg blir stekt": "ja~nei",
   "melk blir sur": "ja~nei",
   "sand og vann blir blandet": "nei~ja",
   "salt løser seg i vann": "nei~ja"
  },
  "ask|Tenk etter forsøket. Kryss av.": {
   "Hvordan får du sanden ut av vannet?": "heller det gjennom et filter~rører fort rundt i glasset med en skje/legger på et lokk",
   "Hvordan får du saltet tilbake fra saltvannet?": "lar vannet fordampe~heller vannet gjennom en sil/legger en magnet i vannet"
  }
 },
 "G3-869": {
  "match|Hva hører sammen? Trekk en strek.": {
   "settepoteten": "den legger bonden i jorda om våren",
   "de grønne bærene": "er giftige og skal ikke spises",
   "knollene": "dem spiser vi",
   "bladene": "fanger lyset fra sola",
   "spiren": "vokser ut av øyet på poteten"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Én settepotet kan gi mange nye.": "sant~usant",
   "Settepoteten er et frø.": "usant~sant",
   "Potetene vokser på greinene til planten.": "usant~sant",
   "Det finnes mange slags poteter.": "sant~usant",
   "Alle poteter er gule inni.": "usant~sant",
   "Poteten kom hit fra Sør-Amerika.": "sant~usant",
   "Potetplanten blir høyere enn en voksen.": "usant~sant",
   "Poteter kan ikke lagres til vinteren.": "usant~sant",
   "Vi må vaske poteter før vi koker dem.": "sant~usant",
   "Potetchips er laget av poteter.": "sant~usant"
  },
  "ask|Hva vet du om poteten? Kryss av.": {
   "Hvor bør potetene ligge om vinteren?": "mørkt og kjølig~i vinduet/ved ovnen",
   "Hvorfor legger bonden mer jord rundt planten?": "Lys gjør potetene grønne.~Planten trenger skygge på bladene./Potetene blir søtere av tyngden.",
   "Hva kan vi lage av poteter?": "mos og lompe~smør og ost til brødskiva/brus og saft"
  },
  "ask|Les teksten. Kryss av.": {
   "Hvor kom poteten fra først?": "Sør-Amerika~Island/Kina",
   "Når ble poteten vanlig i Norge?": "på 1800-tallet~i vikingtida/i steinalderen",
   "Hvorfor var poteten så viktig for fattige familier?": "Den mettet mange fra lite jord.~Den var gratis i alle butikker./Den vokste uten jord og vann."
  },
  "cell|Regn med settepoteter (et eksempel).": {
   "Hver plante gir 9 poteter. Hvor mange gir 5 planter? – svar": "45",
   "Hver plante gir 8 poteter. Hvor mange gir 6 planter? – svar": "48",
   "Hver plante gir 10 poteter. Hvor mange gir 4 planter? – svar": "40",
   "Hver plante gir 9 poteter. Hvor mange gir 7 planter? – svar": "63",
   "Hver plante gir 7 poteter. Hvor mange gir 8 planter? – svar": "56"
  }
 },
 "G3-090": {
  "match|Hvilket måltid er det? Trekk en strek.": {
   "raspeballer": "laget av revet potet og mel",
   "injera": "stort, mykt flatbrød som mange deler",
   "sushi": "ris og fisk i små biter",
   "fårikål": "en gryte mange spiser om høsten",
   "taco": "lefse eller sprøtt skjell som hver og en fyller selv"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Mange familier spiser noe spesielt på helligdager.": "sant~usant",
   "Å dele et måltid er vanlig i hele verden.": "sant~usant",
   "Alle land har sine egne matretter.": "sant~usant",
   "Vi kan se på en person hva hun liker å spise.": "usant~sant",
   "Det er uhøflig å smake litt først.": "usant~sant",
   "Alle i Norge spiser det samme til middag.": "usant~sant",
   "Taco er en gammel norsk rett.": "usant~sant",
   "Noen spiser ikke kjøtt.": "sant~usant",
   "Folk i samme land spiser ulikt.": "sant~usant",
   "I Norge har vi spist pizza siden vikingtida.": "usant~sant"
  },
  "cell|Les tabellen, og svar.": {
   "Hvilket måltid spiser folk ofte med spisepinner? – svar": "sushi",
   "Hvilket land kommer taco fra? – svar": "Mexico",
   "Hva spiser folk ofte fårikål med? – svar": "gaffel og kniv",
   "Hvilket land kommer fondue fra? – svar": "Sveits",
   "Hvilket måltid kommer fra Japan? – svar": "sushi"
  },
  "ask|Verten spiser med hånden fra et felles fat. Hva gjør du?": {
   "": "spør hvordan jeg skal gjøre det~roper at det er galt/reiser meg og går"
  },
  "ask|Du tåler ikke nøtter. Hva gjør du når du er gjest?": {
   "": "sier fra før maten kommer~spiser litt og ser hva som skjer/spiser ingenting og sier ikke hvorfor"
  },
  "ask|Du liker ikke maten. Hva sier du?": {
   "": "«Takk, jeg vil bare ha litt.»~«Æsj, det der spiser jeg ikke.»/«Hjemme hos oss har vi bedre mat.»"
  },
  "ask|Maten er slutt på fatet, og du er fortsatt sulten. Hva gjør du?": {
   "": "spør pent om mer~tar fra tallerkenen til den ved siden av/går selv og leter i kjøleskapet"
  },
  "ask|Du får en rett du aldri har sett. Hva sier du?": {
   "": "«Hva heter den?»~«Er det virkelig mulig å spise dette?»/«Jeg venter på noe ordentlig.»"
  },
  "ask|Alle rundt bordet holder hverandre i hendene før maten. Hva gjør du?": {
   "": "blir med eller sitter stille~begynner å spise/ber dem om å slutte"
  }
 },
 "G3-213": {
  "match|Hvilken plante er det? Trekk en strek.": {
   "#no3-xblaaklokke": "blålilla blomst som henger fra en tynn stilk: blåklokke",
   "#pflanze-weissklee": "rund, hvit blomst og blader i tre deler: hvitkløver",
   "#pflanze-loewenzahn": "gul blomst og blader med tagger: løvetann",
   "#pflanze-rotklee": "rund, rosa blomst og blader i tre deler: rødkløver",
   "#pflanze-margerite": "hvite kronblad rundt en gul midte: prestekrage"
  },
  "cell|Følg nøkkelen. Skriv navnet på planten.": {
   "Blomsten er rund og hvit. Den har ingen gul midte. – navn": "hvitkløver",
   "Blomsten er rosa. Hvert blad har tre deler. – navn": "rødkløver",
   "Blomsten henger ned fra en tynn stilk og har fem fliker. – navn": "blåklokke",
   "Blomsten har hvite kronblad rundt en gul midte. – navn": "prestekrage",
   "Blomsten er gul overalt, og bladene har tagger. – navn": "løvetann",
   "Kronbladene er hvite, men i midten er blomsten gul. – navn": "prestekrage",
   "Den lille blomsten vender ned mot bakken. – navn": "blåklokke",
   "Hele blomsten er gul, og om noen dager blir den til en ball av fnugg. – navn": "løvetann",
   "Blomsten er en rosa dott som humlene liker. – navn": "rødkløver",
   "Blomsten er en hvit dott. Ingen del av den er gul. – navn": "hvitkløver"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Med en nøkkel finner vi ut hvor gammel planten er.": "usant~sant",
   "Hvitkløver og rødkløver er den samme planten.": "usant~sant",
   "Formen på bladene kan hjelpe oss.": "sant~usant",
   "Vi begynner på det siste spørsmålet.": "usant~sant",
   "Lupe er nyttig når delene er små.": "sant~usant",
   "Vi må se på både blomst og blader.": "sant~usant",
   "Vi ser etter det som skiller plantene.": "sant~usant",
   "Vi må rive opp planten for å finne navnet.": "usant~sant"
  }
 },
 "G3-610": {
  "sort|Er dette en jeg-setning? Kryss av.": {
   "«Jeg ble redd da ballen traff meg.»": "ja~nei",
   "«Jeg liker ikke at vi roper.»": "ja~nei",
   "«Du er så barnslig!»": "nei~ja",
   "«Du skal alltid bestemme!»": "nei~ja",
   "«Jeg vil gjerne ha tilbake boka mi.»": "ja~nei",
   "«Du er dum!»": "nei~ja",
   "«Jeg ble lei meg da jeg ikke fikk være med.»": "ja~nei",
   "«Du ødelegger alltid alt!»": "nei~ja"
  },
  "sort|Hjelper dette når dere er uenige? Kryss av.": {
   "be en voksen om hjelp": "hjelper~hjelper ikke",
   "høre på hva den andre sier": "hjelper~hjelper ikke",
   "få andre til å velge side": "hjelper ikke~hjelper",
   "gå bort og aldri snakke om det": "hjelper ikke~hjelper",
   "legge det ut i gruppechatten": "hjelper ikke~hjelper",
   "finne på flere løsninger": "hjelper~hjelper ikke",
   "rope høyere enn den andre": "hjelper ikke~hjelper",
   "dytte": "hjelper ikke~hjelper",
   "si unnskyld og mene det": "hjelper~hjelper ikke",
   "vente til begge er rolige": "hjelper~hjelper ikke"
  },
  "ask|Når skal en voksen hjelpe til?": {
   "": "når noen er redd eller blir skadet~aldri, for barn må klare det selv/bare når den voksne har god tid"
  },
  "ask|Hva er lurt å si til en venn etter en krangel?": {
   "": "«Skal vi prøve igjen?»~«Det var du som begynte.»/«Jeg husker alt galt du har gjort.»"
  },
  "ask|Vennen din er fortsatt sint og vil ikke snakke. Hva gjør du?": {
   "": "gir ham litt tid~roper helt til han svarer/sier til alle at han er sur"
  },
  "ask|Hva hjelper? Kryss av.": {
   "Du hører bare den ene siden av krangelen. Hva mangler?": "den andres forklaring~en dommer som kan peke ut vinneren/en fin premie",
   "Begge vil ha den samme fotballen. Hva er en god løsning?": "å spille sammen~å gjemme ballen så ingen får den/å kjøpe en ny ball til den som skriker høyest",
   "Hva er et godt sted å begynne en unnskyldning?": "«Det var dumt av meg.»~«Unnskyld, men det var du som begynte.»/«Slutt å sutre.»"
  }
 },
 "G3-091": {
  "sort|Er barnet med, eller står det utenfor? Kryss av.": {
   "De andre rykker sammen så Hawa får plass.": "med~utenfor",
   "Gruppa hvisker og snur ryggen til Max.": "utenfor~med",
   "Tre barn deler matpakka med Sam.": "med~utenfor",
   "Alle får en invitasjon, men ikke Vera.": "utenfor~med",
   "Lagene venter til Ida er klar.": "med~utenfor",
   "Ingen svarer når Nils spør om å være med.": "utenfor~med"
  },
  "sort|Hva kan du si for å ta med noen? Kryss av.": {
   "«Vi er nok allerede.»": "nei~ja",
   "«Kom og sitt her hos oss.»": "ja~nei",
   "«Gå til noen andre.»": "nei~ja",
   "«Vi har en hemmelighet du ikke får vite.»": "nei~ja",
   "«Skal vi gå sammen hjem?»": "ja~nei",
   "«Den plassen er opptatt.»": "nei~ja",
   "«Vil du være med på laget mitt?»": "ja~nei",
   "«Du kan jo se på.»": "nei~ja",
   "«Vi trenger en til. Blir du med?»": "ja~nei",
   "«Hva heter du? Jeg heter Ella.»": "ja~nei"
  },
  "cell|Hvordan har Mina det? Bruk hvert ord én gang: glad, lei seg, spent.": {
   "Lagene blir delt, og ingen sier navnet. – følelse": "lei seg",
   "Jonas kommer bort til trappa. – følelse": "spent",
   "Jonas spør om å gå sammen hjem. – følelse": "glad"
  },
  "ask|Les fortellingen. Kryss av.": {
   "Hva gjorde Jonas som hjalp?": "gikk bort og spurte~ropte på en lærer med en gang/delte ut nye lag",
   "Hva kunne de andre ha gjort da lagene ble delt?": "sett etter om alle var med~spilt videre som om ingenting var galt/sagt at det var fullt",
   "Hvorfor later Lea som om hun sover?": "Hun vil skjule at hun er alene.~Hun er trøtt etter skoledagen./Hun er sint på sjåføren.",
   "Hva gjorde Hana som hjalp?": "gikk bort og spurte~ropte på en lærer med en gang/delte ut nye lag",
   "Hva kunne de andre ha gjort før lørdag?": "sjekket at alle var spurt~holdt kinoturen hemmelig for henne/gått på en annen film",
   "Hvorfor leter Mina i sekken?": "Hun vil skjule at hun er alene.~Hun har mistet matpakka si et sted./Hun vil ikke leke med noen i dag.",
   "Hva gjorde Sofie som hjalp?": "gikk bort og spurte~ropte på en lærer med en gang/delte ut nye lag",
   "Hvorfor leter Emil i sekken?": "Han vil skjule at han er alene.~Han har mistet matpakka si et sted./Han vil ikke leke med noen i dag.",
   "Hva gjorde Oskar som hjalp?": "gikk bort og spurte~ropte på en lærer med en gang/delte ut nye lag",
   "Hvorfor leter Karim i sekken?": "Han vil skjule at han er alene.~Han har mistet matpakka si et sted./Han vil ikke leke med noen i dag.",
   "Hva gjorde Ali som hjalp?": "gikk bort og spurte~ropte på en lærer med en gang/delte ut nye lag",
   "Hvorfor leter Zara i sekken?": "Hun vil skjule at hun er alene.~Hun har mistet matpakka si et sted./Hun vil ikke leke med noen i dag.",
   "Hvorfor leter Lea i sekken?": "Hun vil skjule at hun er alene.~Hun har mistet matpakka si et sted./Hun vil ikke leke med noen i dag."
  },
  "cell|Hvordan har Karim det? Bruk hvert ord én gang: glad, lei seg, spent.": {
   "Lagene blir delt, og ingen sier navnet. – følelse": "lei seg",
   "Sofie kommer bort til trappa. – følelse": "spent",
   "Sofie spør om å gå sammen hjem. – følelse": "glad"
  },
  "cell|Hvordan har Lea det? Bruk hvert ord én gang: glad, lei seg, spent.": {
   "Alle setter seg to og to i bussen. – følelse": "lei seg",
   "Ali kommer bakover i bussen. – følelse": "spent",
   "Ali vil gå den samme løypa som Lea. – følelse": "glad",
   "Lagene blir delt, og ingen sier navnet. – følelse": "lei seg",
   "Ali kommer bort til trappa. – følelse": "spent",
   "Ali spør om å gå sammen hjem. – følelse": "glad"
  },
  "cell|Hvordan har Emil det? Bruk hvert ord én gang: glad, lei seg, spent.": {
   "Lagene blir delt, og ingen sier navnet. – følelse": "lei seg",
   "Hana kommer bort til trappa. – følelse": "spent",
   "Hana spør om å gå sammen hjem. – følelse": "glad"
  },
  "cell|Hvordan har Zara det? Bruk hvert ord én gang: glad, lei seg, spent.": {
   "De andre snakker om kinoturen. – følelse": "lei seg",
   "Oskar setter seg ved siden av Zara. – følelse": "spent",
   "Oskar vil jobbe sammen med Zara. – følelse": "glad",
   "Lagene blir delt, og ingen sier navnet. – følelse": "lei seg",
   "Oskar kommer bort til trappa. – følelse": "spent",
   "Oskar spør om å gå sammen hjem. – følelse": "glad"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Den som ser noe, kan gjøre noe.": "sant~usant",
   "Læreren ordner det, så vi andre trenger ikke gjøre noe.": "usant~sant",
   "Å overse noen gjør ikke vondt.": "usant~sant",
   "Et lite spørsmål kan hjelpe mye.": "sant~usant",
   "Det kjennes i magen å stå utenfor.": "sant~usant",
   "Den som står utenfor, vil helst være alene.": "usant~sant",
   "Det er lov å ville være alene.": "sant~usant",
   "Alle kan komme til å stå utenfor.": "sant~usant",
   "Vi må være bestevenner for å leke sammen.": "usant~sant",
   "Nye barn i klassen trenger ikke hjelp.": "usant~sant"
  }
 },
 "G3-969": {
  "sort|Mobbing eller ikke? Kryss av.": {
   "To lag heier høyt på hver sin side.": "ikke mobbing~mobbing",
   "De samme to sperrer veien for Leo hver morgen.": "mobbing~ikke mobbing",
   "Noen lager stygge bilder av Ida og sender dem rundt.": "mobbing~ikke mobbing",
   "Mor og sønn tuller med hverandre ved middagen.": "ikke mobbing~mobbing",
   "Ola og Eva er uenige om reglene i dag.": "ikke mobbing~mobbing",
   "To venner kaller hverandre «tullebukk», og begge ler.": "ikke mobbing~mobbing",
   "Ingen får snakke med Sara, og det har vart i flere uker.": "mobbing~ikke mobbing",
   "Hver dag tar tre elever lua til Per.": "mobbing~ikke mobbing"
  },
  "sort|Hjelper dette den som blir mobbet? Kryss av.": {
   "sende meldingen videre": "hjelper ikke~hjelper",
   "ta med den som blir plaget": "hjelper~hjelper ikke",
   "si at det bare er tull": "hjelper ikke~hjelper",
   "svare med noe stygt": "hjelper ikke~hjelper",
   "spørre: «Hvordan har du det?»": "hjelper~hjelper ikke",
   "ta bilde av meldingene som bevis": "hjelper~hjelper ikke",
   "le med de andre": "hjelper ikke~hjelper",
   "late som om du ikke ser det": "hjelper ikke~hjelper",
   "si «Stopp!» til den som plager": "hjelper~hjelper ikke",
   "fortelle det til en voksen": "hjelper~hjelper ikke"
  },
  "tf|Les gruppechatten. Kryss av.": {
   "Aya er med på mobbingen.": "usant~sant",
   "Resten av gruppa synes det er morsomt.": "usant~sant",
   "Jørn ser meldingene.": "sant~usant",
   "Dette er nettmobbing.": "sant~usant",
   "Bilal sier fra.": "sant~usant",
   "Meldingene kommer midt på skoledagen.": "usant~sant",
   "Dette skjer mer enn én gang.": "sant~usant",
   "Silje er med på mobbingen.": "usant~sant",
   "Nadia ser meldingene.": "sant~usant",
   "Tobias er med på mobbingen.": "usant~sant",
   "Mona sier fra.": "sant~usant",
   "Bilal er med på mobbingen.": "usant~sant",
   "Silje sier fra.": "sant~usant",
   "Mona er med på mobbingen.": "usant~sant",
   "Aya sier fra.": "sant~usant",
   "Tuva ser meldingene.": "sant~usant",
   "Henrik ser meldingene.": "sant~usant",
   "Tobias sier fra.": "sant~usant",
   "Adam ser meldingene.": "sant~usant"
  },
  "ask|Hva gjør du? Kryss av.": {
   "Hvorfor kan nettmobbing kjennes ekstra vondt?": "Den kan komme når som helst.~Den skjer bare i helgene./Den er alltid skrevet av voksne.",
   "Du får en stygg melding om en i klassen. Hva gjør du?": "viser den til en voksen~sender den videre til én til/svarer med en morsom figur",
   "Noen sletter meldingene med en gang. Hva er dumt med det?": "Da finnes det ingen bevis.~Da blir mobilen treg./Da får alle vite det.",
   "Hvem har ansvar for at det tar slutt på skolen?": "de voksne på skolen~den som blir mobbet/elevrådet alene"
  },
  "ask|Hva vet du om mobbing? Kryss av.": {
   "Du så at noen ble holdt utenfor hver dag denne uka. Hva hjelper mest?": "å si det til læreren~å se en annen vei/å vente og se noen uker",
   "Hva må skolen gjøre når et barn blir mobbet?": "handle og hjelpe~be barnet finne en ny og bedre skole/vente til foreldrene klager tre ganger",
   "En sier: «Det var bare en spøk.» Den andre gråter. Hva er sant?": "Det var ikke gøy for begge.~Den som gråter, har ikke skjønt spøken./En spøk kan aldri gjøre vondt for noen."
  }
 },
 "G3-708": {
  "match|Hvilken rettighet ser du? Trekk en strek.": {
   "#recht-spiel": "rett til lek og fritid",
   "#recht-mitbestimmung": "rett til å si hva jeg mener",
   "#recht-bildung": "rett til skole",
   "#recht-name": "rett til et navn og et land",
   "#recht-privatsphaere": "rett til et privatliv",
   "#recht-gesundheit": "rett til hjelp når jeg er syk"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Barn som har flyktet, har de samme rettighetene.": "sant~usant",
   "Barn kan ikke få vite om rettighetene.": "usant~sant",
   "Voksne kan ta bort rettighetene som straff.": "usant~sant",
   "Rettighetene gjelder bare på skolen.": "usant~sant",
   "Barn må søke om å få rettigheter.": "usant~sant",
   "Foreldre kan velge at barnet ikke skal lære å lese.": "usant~sant",
   "Alle under 18 år har disse rettighetene.": "sant~usant",
   "Et barn kan være med i en forening.": "sant~usant",
   "Mange land har skrevet under på rettighetene.": "sant~usant",
   "Ingen har lov til å slå et barn.": "sant~usant",
   "Barn har ikke lov til å ha en mening.": "usant~sant",
   "Retten til lek gjelder til du er seks år.": "usant~sant",
   "Voksne har lov til å lese dagboka di uten grunn.": "usant~sant",
   "Barn med funksjonsnedsettelse har rett til hjelp.": "sant~usant",
   "Et barn kan ha sin egen tro.": "sant~usant",
   "Barn må betale for å få bruke rettighetene.": "usant~sant",
   "Barn som har vært slemme, mister retten til mat.": "usant~sant",
   "Barn har rett til å vite hvem foreldrene er.": "sant~usant",
   "Barn i alle land er født med rettigheter.": "sant~usant",
   "Barn har rett til å bli beskyttet mot krig.": "sant~usant"
  },
  "sort|Er det en rettighet eller bare et ønske? Kryss av.": {
   "å få gå på skole": "rettighet~ønske",
   "å ha de nyeste skoene": "ønske~rettighet",
   "å ha et navn": "rettighet~ønske",
   "å få hjelp av lege": "rettighet~ønske",
   "å slippe lekser hver fredag": "ønske~rettighet",
   "å få en ny mobil": "ønske~rettighet",
   "å bli beskyttet mot vold": "rettighet~ønske",
   "å si hva du mener": "rettighet~ønske",
   "å bestemme alt hjemme": "ønske~rettighet",
   "å få is til middag": "ønske~rettighet"
  },
  "ask|Rettigheter i hverdagen. Kryss av.": {
   "Noen leser dagboka til Vilde uten lov. Hvilken rettighet gjelder?": "retten til privatliv~retten til å gå på skole/retten til lek",
   "Klassen skal få en ny skolegård. Hvilken rettighet bruker elevrådet?": "retten til å si sin mening~retten til å få et navn/retten til hjelp fra lege og tannlege",
   "Hvem skal passe på at rettighetene blir fulgt?": "landet og de voksne~barna helt alene/bare læreren"
  }
 },
 "G3-036": {
  "match|Hvilken rettighet er det? Trekk en strek.": {
   "Ingen får stenge deg inne uten grunn.": "rett til frihet",
   "Du kan si at du er uenig med de som styrer.": "rett til å si sin mening",
   "Loven er den samme for rike og fattige.": "rett til å bli behandlet likt",
   "Alle barn skal få lære å lese.": "rett til skole",
   "Du kan være med i kirka, moskeen eller ingen av dem.": "rett til å velge tro",
   "Mira kan leke og slappe av etter skolen.": "rett til fritid",
   "Ingen får tvinge en annen til å gifte seg.": "rett til å velge ektefelle",
   "En familie flykter fra krig og ber om hjelp i et annet land.": "rett til å søke trygghet",
   "En mann uten penger får behandling på sykehuset.": "rett til helsehjelp"
  },
  "tf|Sant eller usant? Kryss av.": {
   "FN betyr De forente nasjoner.": "sant~usant",
   "Rettighetene gjelder også for barn.": "sant~usant",
   "Rettighetene er en gave fra kongen.": "usant~sant",
   "Du har rettigheter fra du blir født.": "sant~usant",
   "Rettighetene ble skrevet i vikingtida.": "usant~sant",
   "Rettighetene blir nye hvert år.": "usant~sant",
   "Rettighetene gjelder bare i Europa.": "usant~sant",
   "Rettighetene er oversatt til mange språk.": "sant~usant",
   "Menneskerettighetene gjelder for alle.": "sant~usant",
   "En syk person kan miste rettighetene sine.": "usant~sant"
  },
  "ask|Les teksten. Kryss av.": {
   "Når ble erklæringen vedtatt?": "i 1948~i 1814/i 2020",
   "Hvor møttes landene?": "i FN~på Stortinget/i EU",
   "Hvorfor skrev landene erklæringen?": "De ville hindre nye grusomheter.~De ville lage et felles språk./De ville bestemme over havet.",
   "Hva sier erklæringen om alle mennesker?": "De har samme verdi.~De må snakke samme språk./De skal bo i samme land."
  },
  "ask|Hva hadde skjedd like før erklæringen ble skrevet?": {
   "": "en stor krig~et jordskjelv i mange land/en lang tørke i Afrika"
  },
  "ask|Hvem kan miste menneskerettighetene sine?": {
   "": "ingen~de som sitter i fengsel/de som kommer fra et annet land"
  },
  "ask|Hva er FN?": {
   "": "et samarbeid mellom land~et land i Europa/et lag med idrettsfolk"
  }
 },
 "G3-728": {
  "sort|God eller vond hemmelighet? Kryss av.": {
   "Vi lager en overraskelse til mamma.": "god~vond",
   "Noen har slått meg og sier at jeg må holde tett.": "vond~god",
   "En i spillet vil ha bilder av meg.": "vond~god",
   "En eldre gutt tar penger fra meg hver uke.": "vond~god",
   "Pappa har gjemt julegavene i kjelleren.": "god~vond",
   "En voksen gir meg godteri og sier at ingen må vite det.": "vond~god",
   "Storesøster skal få en katt på fredag.": "god~vond",
   "Klassen har øvd inn en sang til læreren.": "god~vond"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Alle hemmeligheter er farlige.": "usant~sant",
   "Den som forteller, gjør det riktige.": "sant~usant",
   "Du kan fortelle det selv om du har lovet å ikke si det.": "sant~usant",
   "Alle barn har lov til å fortelle.": "sant~usant",
   "Det blir verre hvis vi forteller det til en voksen.": "usant~sant",
   "Et løfte er viktigere enn at du er trygg.": "usant~sant",
   "Magen kan si fra om at noe er galt.": "sant~usant",
   "Du må ikke bære en vond hemmelighet alene.": "sant~usant",
   "Det er min skyld hvis noen skader meg.": "usant~sant",
   "Du må holde det hemmelig når en voksen sier det.": "usant~sant",
   "Etter en uke er det for seint å fortelle.": "usant~sant",
   "En voksen du stoler på, kan hjelpe deg.": "sant~usant",
   "Det går an å si det med en tegning eller en lapp.": "sant~usant",
   "Det er best å vente til noen spør.": "usant~sant",
   "En god hemmelighet gir vondt i magen.": "usant~sant",
   "En gave før bursdagen er noe vi kan holde tett om.": "sant~usant"
  },
  "ask|Hva gjør du? Kryss av.": {
   "En voksen sier: «Dette må du aldri fortelle.» Hva gjør du?": "forteller det til en jeg stoler på~holder løftet mitt/glemmer det så fort jeg kan",
   "Du vet hva bestefar får til bursdagen. Hva gjør du?": "venter til bursdagen~skriver det i klassechatten/forteller det til bestefar i kveld",
   "Den første du forteller det til, hører ikke etter. Hva gjør du?": "forteller det til en annen~later som om det gikk bra/venter til jeg blir voksen"
  },
  "fill|Skriv nummeret du vil huske.": {
   "Alarmtelefonen for barn og unge har nummer": "116 111"
  }
 },
 "G3-815": {
  "sort|Respekterer du grensen til den andre? Kryss av.": {
   "lese i dagboka til en annen": "nei~ja",
   "banke på før du går inn": "ja~nei",
   "la være å ta bilde når noen ikke vil": "ja~nei",
   "ta mobilen fra lomma til en venn": "nei~ja",
   "holde fast når noen vil gå": "nei~ja",
   "løfte opp noen som ikke vil": "nei~ja",
   "slutte å kile når noen sier stopp": "ja~nei",
   "presse noen til å fortelle en hemmelighet": "nei~ja",
   "spørre om å låne fargene": "ja~nei",
   "spørre før du gir en klem": "ja~nei"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Et nei trenger ingen forklaring.": "sant~usant",
   "Voksne har grenser, men ikke barn.": "usant~sant",
   "Når du har sagt ja en gang, kan du ikke si nei.": "usant~sant",
   "Et nei er litt uhøflig.": "usant~sant",
   "Den som er stille, har ikke sagt ja.": "sant~usant",
   "Gode venner trenger ikke spørre.": "usant~sant",
   "Vi har ulike grenser, også gode venner.": "sant~usant",
   "Grensene mine kan forandre seg.": "sant~usant",
   "Alle liker å bli kilt.": "usant~sant",
   "Det er lov å si nei til en voksen.": "sant~usant",
   "Latter betyr ja.": "usant~sant",
   "Grensene dine forsvinner når du er på skolen.": "usant~sant",
   "Jeg kan ombestemme meg midt i leken.": "sant~usant",
   "Neste gang spør vi på nytt.": "sant~usant",
   "Noen liker å få en klem, andre ikke.": "sant~usant",
   "Den største i leken kan bestemme for de andre.": "usant~sant"
  },
  "sort|Er dette et tydelig ja? Kryss av.": {
   "«Nei takk.»": "nei~ja",
   "Barnet snur seg bort.": "nei~ja",
   "«Kom igjen, en gang til!»": "ja~nei",
   "«Slutt nå.»": "nei~ja",
   "«Ja, gjerne!»": "ja~nei",
   "Barnet smiler og strekker ut armene.": "ja~nei",
   "Barnet blir stivt og ser ned.": "nei~ja",
   "«Kanskje … jeg vet ikke.»": "nei~ja"
  },
  "ask|Hva gjør du? Kryss av.": {
   "Tante vil ha en klem, men du vil ikke. Hva er greit?": "å vinke i stedet~å klemme, for tante blir lei seg/å si ja og grue seg",
   "Vennen din sa ja til bryting i går. Hva gjør du i dag?": "spør på nytt~begynner med en gang/sier at han må, for han sa ja",
   "Du har gått over en grense uten å ville det. Hva gjør du?": "sier unnskyld og slutter~sier at det var morsomt/går uten å si noe",
   "Hvem bestemmer over kroppen din?": "jeg selv~den som er eldst/den som er sterkest"
  },
  "ask|Legen vil se på magen din. Hva er bra?": {
   "": "at legen spør først~at legen begynner uten å si noe til deg/at du aldri får vite hvorfor"
  },
  "ask|En venn blir stille når dere bryter. Hva gjør du?": {
   "": "stopper og spør~bryter hardere/går hjem"
  },
  "ask|Broren din banker på mens du skifter. Hva kan du si?": {
   "": "«Vent litt!»~«Du må aldri mer komme hit til rommet mitt.»/«Jeg må vel si ja, siden du er broren min.»"
  }
 },
 "G3-608": {
  "tf|Sant eller usant? Kryss av.": {
   "Du må holde hemmelig at noen skader deg.": "usant~sant",
   "Ingen har lov til å ta på kroppen din når du ikke vil.": "sant~usant",
   "Noen barn fortjener å bli slått.": "usant~sant",
   "Barnet har skylden hvis det har bråket.": "usant~sant",
   "Barn har lov til å si fra om voksne.": "sant~usant",
   "Det er den voksne som har ansvaret.": "sant~usant",
   "Foreldre har lov til å slå litt.": "usant~sant",
   "Det er aldri for seint å fortelle.": "sant~usant",
   "Loven i Norge forbyr vold mot barn.": "sant~usant",
   "Et barn har rett til å være trygt hjemme.": "sant~usant",
   "Når barn bråker, må voksne få slå.": "usant~sant",
   "Det er fremmede som skader barn, ikke familien.": "usant~sant",
   "Vold er i orden når det kommer et unnskyld etterpå.": "usant~sant",
   "Det er slemt å fortelle om en vi er glad i.": "usant~sant",
   "Voksne som jobber med barn, må melde fra.": "sant~usant",
   "En lærer skal ta det på alvor når et barn forteller.": "sant~usant",
   "Den som slår, bestemmer hvem som får vite det.": "usant~sant",
   "Barn må ha bevis før de forteller.": "usant~sant",
   "Stygge ord hver dag kan også være vold.": "sant~usant",
   "Både gutter og jenter kan oppleve vold.": "sant~usant"
  },
  "match|Hvem kan hjelpe? Trekk en strek.": {
   "112": "politiet når noen er i fare nå",
   "helsesykepleieren": "tar imot barn på skolen som trenger å snakke",
   "116 111": "Alarmtelefonen for barn og unge"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Hvordan kan et barn få kontakt med Alarmtelefonen?": "ringe eller chatte~bare sende brev/bare møte opp på et kontor",
   "En venn forteller deg at noen slår ham. Hva gjør du?": "går til en voksen sammen med ham~lover å aldri si det til noen andre/sier at han må være snillere",
   "Et barn har fortalt det, men ingen gjorde noe. Hva nå?": "fortelle det til en annen voksen~tenke at det var feil å si fra/holde det for seg selv resten av året"
  },
  "cell|Hvem kan et barn si det til?": {
   "et telefonnummer – skriv": "116 111"
  }
 },
 "G3-230": {
  "match|Hva hører sammen? Trekk en strek.": {
   "#no2-oy5-aiguilleos": "til å sy klær av skinn",
   "#hoehle": "bilder av dyr de så",
   "#no2-oy5-harpon": "til å fange fisk",
   "#camping/campfire": "varme, lys og stekt mat",
   "#no2-oy5-biface": "til å skjære kjøtt og skinn"
  },
  "tf|Sant eller usant? Kryss av.": {
   "De skrev bøker om livet sitt.": "usant~sant",
   "De bodde i byer med gater.": "usant~sant",
   "Det har vært mennesker mye lenger enn det har vært gårder.": "sant~usant",
   "De første menneskene jaktet på dinosaurer.": "usant~sant",
   "De bodde i hus med vinduer av glass.": "usant~sant",
   "Mange av de første menneskene kunne lese.": "usant~sant",
   "De første menneskene hadde ikke husdyr.": "sant~usant",
   "Barna lærte av de voksne.": "sant~usant",
   "De lagde verktøy av stein og bein.": "sant~usant",
   "Mennesker spredte seg over jorda i løpet av tusenvis av år.": "sant~usant"
  },
  "ask|Les teksten. Kryss av.": {
   "Hvorfor flyttet gruppene?": "De fulgte maten.~De ville se nye steder./De skulle finne gull.",
   "Hvor levde de første menneskene?": "i Afrika~i Norge/i Amerika",
   "Hvordan vet vi noe om dem?": "av funn i jorda~av gamle bøker/av brev de skrev"
  },
  "ask|Hvorfor flyttet gruppene?": {
   "": "De fulgte maten.~De ville se nye steder./De skulle finne gull."
  },
  "sort|Kan vi finne dette etter folk som levde for 50 000 år siden?": {
   "et brev": "nei~ja",
   "et fotografi": "nei~ja",
   "malerier i en hule": "ja~nei",
   "aske fra et bål": "ja~nei",
   "verktøy av stein": "ja~nei",
   "en plastflaske": "nei~ja",
   "bein fra dyr de spiste": "ja~nei",
   "en mynt": "nei~ja"
  },
  "ask|Hvordan vet vi noe om dem?": {
   "": "av funn i jorda~av gamle bøker/av brev de skrev"
  },
  "ask|Hvor levde de første menneskene?": {
   "": "i Afrika~i Norge/i Amerika"
  }
 },
 "G3-231": {
  "tf|Sant eller usant? Kryss av.": {
   "Det har vokst skog i Norge siden jorda ble til.": "usant~sant",
   "Isen var mange hundre meter tykk.": "sant~usant",
   "Reinen kom til Norge før gårdene.": "sant~usant",
   "De første menneskene kom langs kysten.": "sant~usant",
   "Folk bodde oppå isen.": "usant~sant",
   "De spiste sel, fisk og rein.": "sant~usant",
   "Landet hevet seg da isen ble borte.": "sant~usant",
   "De første menneskene i Norge var bønder.": "usant~sant",
   "De første menneskene bodde i byer.": "usant~sant",
   "Isen smeltet på noen få dager.": "usant~sant",
   "Skogen vokste fram etter at isen var borte.": "sant~usant",
   "Hele isen var borte etter ett år.": "usant~sant",
   "Noen av de første menneskene kunne skrive brev.": "usant~sant",
   "Folk brukte skinn av sel og rein til klær.": "sant~usant",
   "Steinverktøy kan ligge i jorda i tusenvis av år.": "sant~usant",
   "De første menneskene dyrket poteter ved kysten.": "usant~sant"
  },
  "ask|Når kom de første menneskene til Norge?": {
   "": "for omtrent 11 500 år siden~for omtrent 200 år siden/for omtrent 65 millioner år siden"
  },
  "ask|Hva skjedde med landet da isen ble borte?": {
   "": "Det hevet seg.~Det ble til is igjen./Det sank ned i havet."
  },
  "ask|Hvorfor fant de første menneskene mat ved kysten?": {
   "": "Der var det sel og fisk.~Der var det kornåkrer./Der var det skog med elg."
  },
  "ask|Hvilken del av Norge ble først fri for is?": {
   "": "kysten~de høyeste fjellene/dalene i innlandet"
  },
  "ask|Les teksten. Kryss av.": {
   "Hvorfor bodde folk i telt og enkle hytter?": "De flyttet etter maten.~De visste ikke hva en stein var./De hadde solgt gårdene sine til andre.",
   "Hvordan kan forskerne vite hvor de første bodde?": "De finner verktøy av stein.~De leser gamle brev./De ser på gamle bilder.",
   "Hvor ble vannet fra isen av?": "Det rant ut i havet.~Det ble borte i lufta på en dag./Det frøs til is på nytt nede i jorda."
  }
 },
 "G3-734": {
  "sort|Hvem hører det mest til? Kryss av.": {
   "sau som gir ull og melk": "bonde~jeger",
   "korn på åkeren": "bonde~jeger",
   "pil og bue": "jeger~bonde",
   "telt som er lett å flytte": "jeger~bonde",
   "bo på samme sted hele året": "bonde~jeger",
   "følge etter reinen over fjellet": "jeger~bonde",
   "grave opp jorda om våren": "bonde~jeger",
   "ku i innhegning": "bonde~jeger",
   "bære med seg alt de eier": "jeger~bonde"
  },
  "ask|Hva gjorde folk etter at de lærte å dyrke?": {
   "": "De fortsatte å jakte og fiske også.~De sluttet å spise fisk./De sluttet å holde dyr."
  },
  "ask|Hva var vanskelig for de første bøndene?": {
   "": "Dårlig vær kunne ødelegge kornet.~De måtte flytte til et nytt sted hver uke./De hadde ikke jord."
  },
  "ask|Hvordan fikk de fleste i Norge mat før det fantes åkrer?": {
   "": "De jaktet, fisket og sanket.~De kjøpte korn av bønder på et marked./De spiste bare korn."
  },
  "match|Hva ble følgen? Trekk en strek.": {
   "De holdt kuer.": "De fikk melk.",
   "De sådde korn.": "De måtte bli på ett sted.",
   "De hogg trær.": "Det ble plass til åker.",
   "Kornet ble tørket og lagret.": "De hadde mat om vinteren."
  },
  "ask|Les teksten. Kryss av.": {
   "Sluttet alle å jakte da de fikk åker?": "nei, mange fortsatte~ja, alle sluttet det samme året/ja, for det ble forbudt å jakte",
   "Når begynte noen å dyrke korn i Norge?": "for omtrent 6000 år siden~for omtrent 600 år siden/for omtrent 60 år siden",
   "Hva kunne ødelegge kornet?": "regn og kulde~for mange sauer på fjellet/lange dager med lys",
   "Hva kom først i Norge?": "jakt~åker/fjøs"
  }
 },
 "G3-232": {
  "tf|Sant eller usant? Kryss av.": {
   "År 1000 kom etter år 800.": "sant~usant",
   "Steinalderen varte mye lenger enn vikingtida.": "sant~usant",
   "Grunnloven er eldre enn Osebergskipet.": "usant~sant",
   "Vikingtida kom før steinalderen.": "usant~sant",
   "År 500 f.Kr. er lenger siden enn år 100 f.Kr.": "sant~usant",
   "I årene f.Kr. er det største tallet lengst tilbake.": "sant~usant",
   "År 300 f.Kr. kom etter år 100 f.Kr.": "usant~sant",
   "De første menneskene levde i år 1.": "usant~sant",
   "Vi teller årene fra omtrent da Jesus ble født.": "sant~usant",
   "Et år f.Kr. ligger til høyre for år 1 på en tidslinje.": "usant~sant"
  }
 },
 "G3-233": {
  "match|Hva viser bildet? Trekk en strek.": {
   "#no3-xhr-fot": "to fotspor",
   "#no3-xhr-sol": "et hjul eller sola",
   "#no3-xhr-elg": "en elg",
   "#no3-xhr-skip": "et skip med folk om bord",
   "#no3-xhr-folk": "mennesker som danser eller jakter"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Helleristninger er merker etter isen.": "usant~sant",
   "Vi må ikke gå på helleristninger.": "sant~usant",
   "Vi kan gjerne ripe inn et bilde ved siden av.": "usant~sant",
   "Helleristninger ble laget for hundre år siden.": "usant~sant",
   "Alle helleristninger er like gamle.": "usant~sant",
   "Ingen vet helt sikkert hva bildene betydde.": "sant~usant",
   "Den som lagde bildet, har skrevet navnet sitt under.": "usant~sant",
   "Mange bilder viser skip og dyr.": "sant~usant",
   "Helleristningene i Alta er på verdensarvlista.": "sant~usant",
   "En helleristning er hogd inn i berget.": "sant~usant"
  },
  "cell|Les tabellen, og svar.": {
   "Hvem lagde bildene i Alta? – svar": "jegere og fiskere",
   "Hvem lagde bildene i Østfold? – svar": "bønder i bronsealderen",
   "Hvor lagde bønder bildene? – svar": "i Østfold",
   "Hvor finner vi bilder av fotspor? – svar": "i Østfold",
   "Hvor finner vi flest bilder av rein? – svar": "i Alta"
  },
  "ask|Hva hogde folk bildene med?": {
   "": "en hard stein~en spade av tre/en pensel av hår"
  },
  "ask|Hvorfor er mange helleristninger røde i dag?": {
   "": "De er malt så vi ser dem bedre.~Steinen har rustet av regnet./De ble laget med blod."
  },
  "ask|Hva gjør du når du finner en helleristning?": {
   "": "ser, tar bilde og sier fra~skraper den ren med en kniv/hogger den løs og tar den med"
  },
  "ask|Hvorfor er noen bilder nesten borte?": {
   "": "Vær og vind sliter på dem.~Folk malte dem med feil farge./De ble laget for fort."
  },
  "ask|Hva kan et bilde av elg fortelle?": {
   "": "Folk kjente elgen.~Elgen var det eneste dyret i Norge./Elgen var tam."
  },
  "ask|Hvorfor er gangveien lagt ved siden av berget?": {
   "": "Da slites ikke bildene.~Da blir turen kortere for dem som har dårlig tid./Da kan bilene kjøre helt opp til bildene."
  }
 },
 "G3-234": {
  "sort|Fantes dette på en gård i jernalderen? Kryss av.": {
   "ildsted midt på gulvet": "ja~nei",
   "komfyr med strøm": "nei~ja",
   "langhus": "ja~nei",
   "vindu med glass": "nei~ja",
   "verktøy av jern": "ja~nei",
   "vev til å lage stoff": "ja~nei",
   "korn på åkeren": "ja~nei",
   "poteter på jordet": "nei~ja",
   "skole i nabohuset": "nei~ja",
   "dusj": "nei~ja",
   "fjøs i samme hus": "ja~nei",
   "traktor": "nei~ja"
  },
  "ask|Gården og runene. Kryss av.": {
   "Hvor mange runer brukte folk i vikingtida?": "16~29/100",
   "Hvorfor har runer rette streker?": "De ble ristet i tre og stein.~De ble skrevet med penn på papir./Folk hadde ikke lært å lage buer.",
   "Hvorfor bodde dyra i samme hus som folk?": "Dyra ga varme om vinteren.~Dyra passet på barna./Det var forbudt å ha fjøs.",
   "Hva var bedre med jern enn med bronse?": "Det fantes jern i norske myrer.~Jern er lettere enn tre./Jern ruster aldri."
  }
 },
 "G3-235": {
  "match|Hva ble det brukt til? Trekk en strek.": {
   "#no3-xkam": "til å gre håret og skjegget",
   "#vikingskip": "til å reise over havet",
   "#no3-xhjelm": "til å beskytte hodet",
   "#silvermynt": "til å betale med",
   "#no3-xvevstol": "til å lage stoff"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Noen reiste for å plyndre.": "sant~usant",
   "De handlet med folk i andre land.": "sant~usant",
   "De bodde på skipene hele året.": "usant~sant",
   "De bygde raske skip.": "sant~usant",
   "Ikke alle vikinger dro på tokt.": "sant~usant",
   "De skrev med runer.": "sant~usant",
   "Alle vikinger var menn.": "usant~sant",
   "De syntes det var farlig å vaske seg.": "usant~sant",
   "Mange av dem hadde horn på hjelmene.": "usant~sant",
   "De kjente ikke til andre land.": "usant~sant"
  },
  "sort|Er det sant, eller er det en myte? Kryss av.": {
   "De handlet med folk i andre land.": "sant~myte",
   "De kjente ikke til andre land.": "myte~sant",
   "Mange av dem hadde horn på hjelmene.": "myte~sant",
   "Noen reiste for å plyndre.": "sant~myte",
   "De bygde raske skip.": "sant~myte",
   "De skrev med runer.": "sant~myte",
   "Ikke alle vikinger dro på tokt.": "sant~myte",
   "Alle vikinger var menn.": "myte~sant",
   "De bodde på skipene hele året.": "myte~sant",
   "De syntes det var farlig å vaske seg.": "myte~sant",
   "Byen Kaupang var en handelsplass.": "sant~myte",
   "Alle vikinger hadde rødt hår.": "myte~sant",
   "Alle som døde, fikk et stort skip i graven.": "myte~sant",
   "Mange låste kister med nøkkel.": "sant~myte",
   "De spilte brettspill.": "sant~myte"
  },
  "ask|Hva vet vi? Kryss av.": {
   "Hvordan vet vi hva vikingene spiste?": "Forskere finner bein og korn i jorda.~Vikingene skrev lange kokebøker./Vikingene fortalte det på opptak.",
   "Hva var en trell?": "et menneske som ikke var fritt~en høvding som eide mange gårder/et lite skip",
   "Hvor kom Leiv Eiriksson omtrent år 1000?": "til Nord-Amerika~til Australia/til Kina",
   "Når var vikingtida?": "omtrent fra år 800 til 1050~omtrent fra år 1800 til 1900/omtrent 5000 år f.Kr."
  },
  "cell|Les teksten, og svar kort.": {
   "Hva hadde bevart treet? – svar": "jorda",
   "Hvor mange kvinner lå i skipet? – svar": "to",
   "Når ble kvinnene gravlagt? – svar": "i år 834",
   "Når ble skipet gravd ut? – svar": "i 1904",
   "Når ble skipet bygd? – svar": "omtrent år 820"
  }
 },
 "G3-236": {
  "match|Hvem er det? Trekk en strek.": {
   "Balder": "er den lyse guden alle er glad i",
   "Loke": "lurer de andre gudene",
   "Tor": "kjører i en vogn med to bukker foran",
   "Odin": "har ett øye og to ravner",
   "Frøya": "er gudinne for kjærlighet"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Gudene bodde i Alta.": "usant~sant",
   "Folk i Norden trodde på mange guder.": "sant~usant",
   "Tor er sønn av Odin.": "sant~usant",
   "Tor er en ravn.": "usant~sant",
   "Onsdag har navn etter Odin.": "sant~usant",
   "Torsdag har navn etter Tor.": "sant~usant",
   "Yggdrasil er et tre.": "sant~usant",
   "Bifrost er en hammer.": "usant~sant",
   "Sleipner har to bein.": "usant~sant",
   "Frøya er navnet på et skip i Oseberg.": "usant~sant",
   "Odin har tre øyne.": "usant~sant",
   "Hammeren til Tor heter Sleipner.": "usant~sant",
   "Tor kjører en vogn med to bukker.": "sant~usant",
   "De norrøne gudene står omtalt i Bibelen.": "usant~sant",
   "Frøya kjører i en vogn med to katter.": "sant~usant",
   "Loke er navnet på et fjell i Lofoten.": "usant~sant",
   "Fredag er oppkalt etter en gudinne.": "sant~usant",
   "I Åsgard bor gudene.": "sant~usant"
  },
  "cell|Les tabellen, og svar.": {
   "Hvilken gresk gud styrte tordenet? – svar": "Zevs",
   "Hvem likner på Poseidon hos oss i nord? – svar": "Njord",
   "Hvem likner på Frøya hos grekerne? – svar": "Afrodite",
   "Hvilken gresk gudinne er klok? – svar": "Athene",
   "Hvem er den norrøne guden for havet? – svar": "Njord"
  },
  "match|Hva er det? Trekk en strek.": {
   "Hugin og Munin": "to ravner som ser alt",
   "Mjølner": "hammer som kommer tilbake",
   "Sleipner": "hest med åtte bein",
   "Bifrost": "bru som ser ut som en regnbue",
   "Yggdrasil": "stort tre midt i verden"
  }
 },
 "G3-735": {
  "sort|Er det en levning eller en fortelling? Kryss av.": {
   "en øks av stein": "levning~fortelling",
   "en kam av bein": "levning~fortelling",
   "det bestefar sier om skolen sin": "fortelling~levning",
   "mynter fra vikingtida": "levning~fortelling",
   "muren til et gammelt hus": "levning~fortelling",
   "en film om vikinger": "fortelling~levning",
   "en bok om steinalderen": "fortelling~levning",
   "en sang om en gammel storm": "fortelling~levning"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Gamle ting må være av gull for å være kilder.": "usant~sant",
   "Eldre folk husker hvordan de levde som barn.": "sant~usant",
   "Vi kan høre på opptak hvordan vikingene snakket.": "usant~sant",
   "En levning er en rest fra fortida.": "sant~usant",
   "En mynt kan ikke være en kilde.": "usant~sant",
   "Det som står i en gammel bok, er sant.": "usant~sant",
   "Et hus kan være en kilde.": "sant~usant",
   "En forsker må se på flere kilder.": "sant~usant",
   "En film om vikinger er laget i vikingtida.": "usant~sant",
   "Den som forteller, kan huske feil.": "sant~usant",
   "En ting uten skrift på er ingen kilde.": "usant~sant",
   "En ny bok om vikinger er en levning fra vikingtida.": "usant~sant",
   "Alt som er igjen fra fortida, kan fortelle noe.": "sant~usant",
   "En dagbok viser hva én person tenkte.": "sant~usant",
   "Den eldste i familien husker uten feil.": "usant~sant",
   "Også to søsken husker den samme dagen ulikt.": "sant~usant"
  },
  "match|Hva kan sporet fortelle? Trekk en strek.": {
   "en krukke med korn i": "hva folk spiste",
   "en harpun av bein": "at folk fanget sel",
   "et kart fra 1750": "hvor veiene gikk",
   "en gammel skolebok": "hva barna lærte",
   "en barnesko fra 1890": "hvordan skoene ble sydd"
  },
  "ask|Hvem kan fortelle om skolen for femti år siden?": {
   "": "en som gikk på skolen da~en elev i klassen din/en arkeolog som graver med spade"
  },
  "ask|Du finner en gammel mynt i jorda. Hva er den?": {
   "": "en levning~en fortelling/en myte"
  },
  "ask|Hvorfor bruker historikere flere kilder?": {
   "": "Da kan de sammenligne.~Da blir oppgaven lengre./Da blir de fortere ferdige."
  }
 },
 "G3-205": {
  "match|Hvilket kulturminne er det? Trekk en strek.": {
   "#no2-on-naust": "naust: hus til å ha båten i",
   "#no3-xhr-elg": "helleristning: bilde hogd inn i berget",
   "#no2-on-lofthus": "stabbur: hus på stolper til å lagre mat",
   "#no3-xgravhaug": "gravhaug: grav under en haug av jord",
   "#stavkirke": "stavkirke: kirke av tre fra middelalderen"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Vi kan se og ta bilder av kulturminner.": "sant~usant",
   "Alt fra før 1537 er fredet av loven.": "sant~usant",
   "Kulturminner forteller hvordan folk levde.": "sant~usant",
   "Den som finner et vikingsverd, kan beholde det.": "usant~sant",
   "Et kulturminne kan ligge under jorda.": "sant~usant",
   "Vi kan ta med oss kulturminner hjem.": "usant~sant",
   "Kulturminner kan vi lage på nytt når de blir ødelagt.": "usant~sant",
   "Alle kulturminner er store bygninger.": "usant~sant"
  },
  "cell|Les tabellen, og svar.": {
   "Hva bruker folk naustet til? – svar": "å ha båten i",
   "Hva er eldst i tabellen? – svar": "helleristning",
   "Hva brukte folk stabburet til? – svar": "å lagre mat",
   "Hva brukte folk stavkirka til? – svar": "gudstjeneste",
   "Hvor gravla folk noen av de døde i jernalderen? – svar": "i en gravhaug"
  },
  "sort|Er dette lov ved et kulturminne? Kryss av.": {
   "si fra hvis noe er ødelagt": "ja~nei",
   "gå på stien rundt": "ja~nei",
   "ta med en stein fra gravhaugen": "nei~ja",
   "tenne bål på en helleristning": "nei~ja",
   "ta bilde av en gravhaug": "ja~nei",
   "klatre på muren til en ruin": "nei~ja",
   "lese skiltet ved stavkirka": "ja~nei",
   "grave etter gamle ting": "nei~ja",
   "ripe navnet sitt i veggen": "nei~ja",
   "tegne av en helleristning på papir": "ja~nei",
   "klatre på taket av stabburet": "nei~ja",
   "plukke med seg søpla si": "ja~nei",
   "ta med en gammel planke hjem som minne": "nei~ja",
   "ta bilde av det gamle huset fra veien": "ja~nei",
   "male over en gammel rosemaling": "nei~ja",
   "spørre omviseren om alderen": "ja~nei",
   "gå inn når det er åpent, og følge reglene": "ja~nei",
   "flytte steinene i en gravrøys": "nei~ja"
  }
 },
 "G3-417": {
  "sort|Hvor hører det hjemme? Kryss av.": {
   "et gammelt ror fra en båt": "museum~arkiv",
   "et møtereferat fra 1911": "arkiv~museum",
   "et vikingsverd": "museum~arkiv",
   "tegningen av en skole fra 1920": "arkiv~museum",
   "brev til ordføreren": "arkiv~museum",
   "en gammel rokk": "museum~arkiv",
   "en bunad fra 1850": "museum~arkiv",
   "lista over alle født i 1880": "arkiv~museum"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Alle kan spørre et arkiv om hjelp.": "sant~usant",
   "Et museum viser fram ting fra fortida.": "sant~usant",
   "Sterkt lys er dårlig for gamle klær.": "sant~usant",
   "I et arkiv kan du kjøpe gamle ting.": "usant~sant",
   "Gammelt papir tåler å bli vått.": "usant~sant",
   "Et bygdemuseum har ofte gamle hus.": "sant~usant",
   "Et arkiv tar også vare på bilder.": "sant~usant",
   "Et museum tar vare på gull og kaster resten.": "usant~sant",
   "Et museum er en butikk for gamle ting.": "usant~sant",
   "Et arkiv kaster papirene etter ett år.": "usant~sant",
   "Et kort ved tingen forteller hvor den kommer fra.": "sant~usant",
   "Et arkiv er det samme som et bibliotek.": "usant~sant",
   "Museet pusser bort alle spor etter bruk.": "usant~sant",
   "Vi kan låne med oss tingene hjem fra museet.": "usant~sant",
   "Vi må ikke ta på gamle ting uten lov.": "sant~usant",
   "Gamle aviser kan finnes i et arkiv.": "sant~usant"
  },
  "match|På museet: Hvorfor gjør de det? Trekk en strek.": {
   "tar på tingene med hansker": "Ellers kommer det fett på dem.",
   "har svakt lys i rommet": "Ellers blekner fargene.",
   "holder lufta tørr": "Ellers mugner papiret.",
   "skriver kort til hver ting": "Ellers glemmer vi hva det er."
  },
  "ask|Du finner en gammel mynt på jordet. Hva gjør du først?": {
   "": "lar den ligge og sier fra til en voksen~pusser den så godt at den skinner i sola/bytter den bort på skolen"
  },
  "ask|Du vil vite hvem som bodde i huset ditt i 1910. Hvor spør du?": {
   "": "i et arkiv~på apoteket/på legekontoret"
  },
  "ask|Hvorfor står en gammel kjole bak glass?": {
   "": "Da kommer det ikke støv og fett på den.~Da blir kjolen lettere å henge opp./Da blir kjolen ny igjen."
  }
 },
 "G3-201": {
  "match|Hva minner det oss om? Trekk en strek.": {
   "bauta med mange navn og årene 1940–1945": "folk som døde i krigen",
   "stolpe med merke: «Hit nådde vannet i 1995»": "en stor flom",
   "statue av en dame med en bok": "en kjent forfatter",
   "statue av en mann med line og fisk": "arbeidet på havet",
   "skilt på et hus: «Her lå skolen»": "hva bygningen ble brukt til før"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Folk legger blomster ved en bauta.": "sant~usant",
   "Et gatenavn kan komme fra en gammel gård.": "sant~usant",
   "Noen minnesmerker blir flyttet.": "sant~usant",
   "Et gatenavn varer så lenge gata finnes.": "usant~sant",
   "Ikke alle er enige om en statue.": "sant~usant",
   "Små steder kan ikke ha gatenavn.": "usant~sant",
   "En bauta er en stein til minne om noen.": "sant~usant",
   "Alle statuer viser konger.": "usant~sant",
   "De som bor i gata, kan selv bytte navn på den.": "usant~sant",
   "En minnestein er en grense mellom to gårder.": "usant~sant"
  },
  "cell|Hva lå sannsynligvis her før? Skriv.": {
   "Bakergata – her lå det …": "et bakeri",
   "Sagveien – her lå det …": "et sagbruk",
   "Fergeveien – her lå det …": "et fergested",
   "Smedgata – her lå det …": "en smie",
   "Skomakergata – her lå det …": "et skomakerverksted",
   "Klokkerveien – her lå det …": "huset til klokkeren",
   "Torggata – her lå det …": "et torg",
   "Møllebakken – her lå det …": "en mølle",
   "Stasjonsveien – her lå det …": "en togstasjon",
   "Prestegata – her lå det …": "huset til presten"
  },
  "ask|Hva tror du? Kryss av.": {
   "Hvorfor står det navn på bautaen?": "Hvert menneske skal bli husket.~Steinen ble finere med bokstaver./Navnene viser hvem som eide steinen.",
   "To grupper er uenige om en statue. Hva er lurt?": "høre på grunnene til begge~flytte den uten å spørre/la den sterkeste bestemme",
   "En gate heter Tømmerveien. Hva fantes nok der før?": "folk som fraktet stokker~en butikk som solgte is og aviser/en skole for prester"
  }
 },
 "G3-416": {
  "tf|Sant eller usant? Kryss av.": {
   "Kirka ble bygd etter år 1500.": "usant~sant"
  },
  "match|Hva ble følgen? Trekk en strek.": {
   "Toget kom.": "Folk kunne reise over fjellet på én dag.",
   "Dampskipet fikk en kai.": "Ingen måtte ros ut når de skulle om bord.",
   "Jorda ved elva var god.": "Der ryddet noen en gård.",
   "Elva hadde en foss.": "Der kunne de bygge en sag."
  }
 },
 "G3-626": {
  "sort|Slik var det hos mange på landet. Kryss av.": {
   "do som skyller ned #toalett": "nå~for 100 år siden",
   "hente vann i bøtte #vattenhink": "for 100 år siden~nå",
   "melk i kjøleskapet #kyl": "nå~for 100 år siden",
   "lagre mat i jordkjeller #jordkallare": "for 100 år siden~nå",
   "lys fra en parafinlampe #fotogen": "for 100 år siden~nå",
   "do i et lite hus ute #utedass": "for 100 år siden~nå",
   "vaske klær i en balje #tvattbalja": "for 100 år siden~nå",
   "vaske klær i maskin #tvattmaskin": "nå~for 100 år siden",
   "elektrisk lampe i taket #taklampa": "nå~for 100 år siden",
   "vann rett fra krana #kran": "nå~for 100 år siden"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Å vaske klær tok en hel dag.": "sant~usant",
   "Jenter fikk ikke gå på skolen.": "usant~sant",
   "Mange så på fjernsyn om kvelden.": "usant~sant",
   "Alle barn hadde eget rom.": "usant~sant",
   "Mange barn på landet gikk på skolen annenhver dag.": "sant~usant",
   "Mange barn arvet klær etter søsken.": "sant~usant",
   "Barna gikk flere år på skolen enn i dag.": "usant~sant",
   "Barn hjalp til med dyra.": "sant~usant",
   "Ikke alle hus hadde strøm.": "sant~usant",
   "De fleste familiene hadde bil.": "usant~sant"
  },
  "match|Hva bruker vi i dag? Trekk en strek.": {
   "parafinlampe #fotogen": "elektrisk lys",
   "jordkjeller #jordkallare": "kjøleskap",
   "utedo #utedass": "vannklosett",
   "balje #tvattbalja": "vaskemaskin",
   "vannbøtte #vattenhink": "kran"
  },
  "ask|Hvorfor kastet folk mindre for hundre år siden?": {
   "": "De reparerte det som gikk i stykker.~De eide ingen ting i det hele tatt./De kjøpte nytt når noe ble ødelagt."
  },
  "ask|Hvordan ble de fleste hus varmet opp?": {
   "": "med ved i ovnen~med varmepumpe på veggen/med strøm fra taket"
  },
  "ask|Hvorfor var det ofte kaldt på soverommet om morgenen?": {
   "": "Ovnen var sluknet.~Vinduet sto åpent hele året./Komfyren sto på hele natta."
  },
  "ask|Hva lekte mange barn med?": {
   "": "ting de lagde selv~biler med batteri/dataspill"
  },
  "ask|En genser fikk hull. Hva gjorde folk?": {
   "": "reparerte den med garn~kjøpte en ny på nettet samme dag/kastet den i søpla"
  },
  "ask|Hvordan fikk folk høre nytt fra noen langt borte?": {
   "": "i brev~på chat/på fjernsynet"
  },
  "ask|Hvor fikk mange på landet melk fra?": {
   "": "fra sin egen ku~fra nærmeste kjøpesenter/fra kjøleskapet"
  }
 },
 "G3-071": {
  "ask|Hvilket fylke er minst i areal?": {
   "": "Oslo~Finnmark/Innlandet"
  },
  "ask|Hvilket fylke har ikke kyst?": {
   "": "Innlandet~Agder/Nordland"
  },
  "ask|Hvilket fylke ligger lengst nord?": {
   "": "Finnmark~Rogaland/Østfold"
  },
  "ask|Hvor mange fylker har Norge?": {
   "": "15~5/50"
  },
  "cell|Bruk kartet eller et atlas, og svar.": {
   "I hvilket fylke ligger Harstad? – svar": "Troms",
   "Hvilke fylker grenser til Finnmark? – svar": "Troms",
   "Hvilke fylker grenser til Østfold? – svar": "Akershus"
  }
 },
 "G3-042": {
  "match|Hvilket landskap er det? Trekk en strek.": {
   "#no3-xls-jorde": "jordbruksland: jorder, gårder og dyr på beite",
   "#no3-xls-vidde": "vidde: vidt og flatt land høyt oppe med lyng og små vann",
   "#no3-xls-kyst": "kyst med øyer: øyer, båter og hus ved havet",
   "#no3-xls-fjell": "høyfjell: høye topper med snø, uten trær",
   "#no3-xls-fjord": "fjord: en lang arm av havet mellom bratte fjell",
   "#no3-xls-skog": "skog: grantrær tett i tett"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Norge har sett likt ut siden istida.": "usant~sant",
   "Vannet i en fjord er salt.": "sant~usant",
   "I Norge finnes det ingen isbreer.": "usant~sant",
   "En by kan være et naturlandskap.": "usant~sant",
   "Sognefjorden ligger i Finnmark.": "usant~sant",
   "Et jorde er et kulturlandskap.": "sant~usant",
   "En fjord er grunnere enn et svømmebasseng.": "usant~sant",
   "På vidda vokser det få trær.": "sant~usant",
   "Isen har gravd ut alle de store fjordene.": "sant~usant",
   "I høyfjellet kan snøen ligge om sommeren.": "sant~usant"
  },
  "sort|Hva slags landskap er det? Kryss av.": {
   "høye fjelltopper": "naturlandskap~kulturlandskap",
   "en vei gjennom dalen": "kulturlandskap~naturlandskap",
   "en foss": "naturlandskap~kulturlandskap",
   "et vann på vidda": "naturlandskap~kulturlandskap",
   "gammel skog som ingen hogger": "naturlandskap~kulturlandskap",
   "en by med blokker": "kulturlandskap~naturlandskap",
   "et jorde med korn": "kulturlandskap~naturlandskap",
   "en gård med steingjerde": "kulturlandskap~naturlandskap"
  },
  "ask|Hva har gravd ut fjordene?": {
   "": "isen~vinden/bølgene fra havet"
  },
  "ask|Hvorfor bygde folk hus langs kysten?": {
   "": "De kunne leve av fisk.~Der var det aldri vind./Der fantes det gull."
  },
  "ask|Hvorfor er det mye jordbruk på Jæren?": {
   "": "Landet er flatt, og jorda er god.~Der er det høyfjell og snø hele året./Der bor det ingen mennesker."
  }
 },
 "G3-729": {
  "tf|Sant eller usant? Kryss av.": {
   "På de fleste kart er nord øverst.": "sant~usant",
   "På et norgeskart finner vi gata vår.": "usant~sant",
   "På et kart kan vi se hva folk gjør.": "usant~sant",
   "Målestokken viser hvor stort noe er i virkeligheten.": "sant~usant",
   "Tegnforklaringen sier hva tegnene betyr.": "sant~usant",
   "Et kart kan vise både byer og land.": "sant~usant",
   "Kart over havet finnes ikke.": "usant~sant",
   "Alle kart har den samme målestokken.": "usant~sant",
   "Et kart fra 1900 viser veiene slik de er nå.": "usant~sant",
   "Alle kart er mindre enn stedet de viser.": "sant~usant"
  }
 },
 "G3-888": {
  "match|Hvilket kart hjelper? Trekk en strek.": {
   "bykart #no2-sx3-kartstad": "I hvilken gate ligger biblioteket?",
   "sjøkart #no2-sx3-kartsjo": "Er det dypt nok for båten her?",
   "T-banekart #no2-sx3-karttub": "Hvor bytter jeg til en annen linje?",
   "værkart #no2-sx3-kartvader": "Regner det i nord i morgen?",
   "turkart #no2-sx3-kartfjall": "Hvor går stien over fjellet?"
  },
  "tf|Sant eller usant? Kryss av.": {
   "På de fleste kart er nord øverst.": "sant~usant",
   "Et turkart viser når bussen går.": "usant~sant",
   "Et sjøkart viser hvor det er skiløyper.": "usant~sant",
   "Et bykart viser hvor varmt det blir.": "usant~sant",
   "På et værkart finner vi husnummer.": "usant~sant",
   "Ett kart kan vise alt.": "usant~sant",
   "Et kart kan være på papir eller på en skjerm.": "sant~usant",
   "Et værkart må lages på nytt hver dag.": "sant~usant",
   "Vi velger kart etter hva vi lurer på.": "sant~usant",
   "Gamle kart kan vise hus som er borte.": "sant~usant"
  }
 },
 "G3-432": {
  "tf|Sant eller usant? Kryss av.": {
   "Midt på dagen står sola i sør.": "sant~usant",
   "Nord og øst er samme retning.": "usant~sant",
   "Mose vokser bare på nordsida av trær.": "usant~sant",
   "Sola går ned i øst.": "usant~sant",
   "Skyggen er lengst midt på dagen.": "usant~sant",
   "Et kompass virker også om natta.": "sant~usant",
   "Et kompass peker mot sola.": "usant~sant",
   "I Norge peker skyggen alltid mot nord midt på dagen.": "sant~usant",
   "Skyggen peker bort fra sola.": "sant~usant",
   "Sola står opp i øst.": "sant~usant"
  },
  "fill|Fullfør setningene.": {
   "Om morgenen står sola i": "øst",
   "Kompassnåla peker mot": "nord",
   "Midt på dagen står sola i": "sør",
   "Om kvelden går sola ned i": "vest"
  },
  "cell|Hvor står sola da?": {
   "klokka 13 – sola står i": "sør",
   "klokka 9 – sola står i": "øst",
   "klokka 18 – sola står i": "vest",
   "klokka 8 – sola står i": "øst",
   "klokka 19 – sola står i": "vest",
   "klokka 7 – sola står i": "øst"
  }
 },
 "G3-240": {
  "tf|Sant eller usant? Kryss av.": {
   "De fleste i Norge bor på gård.": "usant~sant",
   "Alle de tre største byene er kystbyer.": "sant~usant",
   "En havn gjør det lett å handle.": "sant~usant",
   "Det bor flere folk i Norge enn i Sverige.": "usant~sant",
   "Det bor flest folk på Hardangervidda.": "usant~sant",
   "Folk flytter ofte dit det er arbeid.": "sant~usant",
   "Oslo er den største byen i Norge.": "sant~usant",
   "Det bor få mennesker på høyfjellet.": "sant~usant",
   "Byene i Norge blir mindre og mindre.": "usant~sant",
   "I en by finnes det ingen parker.": "usant~sant"
  },
  "ask|Hvorfor vokste Bergen til en stor by?": {
   "": "Byen hadde god havn og mye handel.~Byen lå høyt oppe på fjellet med fin utsikt./Byen hadde den største åkeren."
  },
  "ask|Hvorfor vokste byer ofte ved en elv?": {
   "": "Elva ga vann, kraft og en vei å frakte tømmer.~Elva gjorde jorda varm nok om vinteren./Elva var full av gull."
  },
  "ask|Hvorfor bor det få på høyfjellet?": {
   "": "Det er kaldt og vanskelig å dyrke jorda.~Der er det forbudt å bygge både hus og hytter./Der er det for mange butikker."
  },
  "ask|Hvorfor bor det mange på Jæren?": {
   "": "Der er jorda god.~Der er det høyest og kaldest i landet./Der er det for langt til nærmeste butikk."
  },
  "ask|Fabrikken i en bygd blir lagt ned. Hva kan skje?": {
   "": "Noen flytter.~Alle husene flytter etter fabrikken./Det kommer mange nye folk for å arbeide der."
  },
  "ask|Hvorfor ligger mange små steder langs kysten?": {
   "": "Der var det fisk.~Der er det flatt./Der er det sol."
  }
 },
 "G3-092": {
  "match|Hvem gir oss hva? Trekk en strek.": {
   "fiskeren": "torsk og sei fra havet",
   "folk på en plattform": "olje og gass",
   "bonden": "korn, melk og poteter",
   "folk på et vannkraftverk": "strøm",
   "skogsarbeideren": "tømmer til hus og papir"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Mange arbeider med å hjelpe andre.": "sant~usant",
   "Olje blir laget på en fabrikk i byen.": "usant~sant",
   "Mange kraftverk i Norge brenner kull.": "usant~sant",
   "Trær vokser opp igjen når vi planter nye.": "sant~usant",
   "Olje og gass vil ikke vare i all framtid.": "sant~usant",
   "En bonde har fri om vinteren.": "usant~sant",
   "Laks fra oppdrett vokser i merder i sjøen.": "sant~usant",
   "Norge selger mye fisk til andre land.": "sant~usant",
   "De fleste i Norge arbeider på en plattform.": "usant~sant",
   "Norge kjøper all fisken sin fra andre land.": "usant~sant"
  },
  "cell|Les tabellen, og svar.": {
   "Hvor henter folk opp olje og gass? – svar": "under havbunnen",
   "Hva gir skogbruket oss? – svar": "tømmer",
   "Hvilket arbeid gir korn og melk? – svar": "jordbruk",
   "Hvor bygger folk vannkraftverk? – svar": "ved fosser og høye fjell",
   "Hvor er det mye oppdrett av laks? – svar": "langs kysten",
   "Hvilket arbeid gir strøm? – svar": "vannkraft"
  },
  "ask|Hva må vi gjøre for at det alltid skal finnes fisk?": {
   "": "ikke fiske for mye~fiske så fort vi kan/fiske med mange flere garn"
  },
  "ask|Hvem kjøper mye av fisken fra Norge?": {
   "": "folk i andre land~bare folk på Vestlandet/nesten ingen"
  },
  "ask|Hva skjer med oljen når vi har brukt den?": {
   "": "Den er borte.~Den vokser fram igjen til neste år./Den renner tilbake under havbunnen."
  },
  "sort|Tar det slutt, eller fornyer det seg? Kryss av.": {
   "olje": "tar slutt~fornyer seg",
   "vind": "fornyer seg~tar slutt",
   "gass": "tar slutt~fornyer seg",
   "vannkraft": "fornyer seg~tar slutt",
   "korn": "fornyer seg~tar slutt",
   "kull": "tar slutt~fornyer seg",
   "fisk når vi ikke tar for mye": "fornyer seg~tar slutt",
   "tømmer": "fornyer seg~tar slutt"
  },
  "ask|Hva tror du? Kryss av.": {
   "Bonden får en svært våt sommer. Hva kan skje?": "Kornet blir dårlig.~Høyet tørker fortere./Kornet blir ferdig fortere.",
   "Folk har hogd mange trær. Hva må de gjøre nå?": "plante nye~hogge resten/grave opp stubbene",
   "Mange turister kommer om sommeren. Hvem får arbeid av det?": "folk på hoteller og båter~bare de som hogger skog/ingen, for de har med alt selv",
   "Merdene med laks ligger ofte i en fjord. Hvorfor?": "Der er det ly for bølgene.~Der er vannet varmt nok til å bade hele året./Der er det ingen fisk fra før."
  }
 },
 "G3-239": {
  "match|Hvorfor flytter de? Trekk en strek.": {
   "«Mamma har fått jobb på et sykehus i byen.»": "for arbeid",
   "«Storebror skal gå på universitetet.»": "for å studere",
   "«Pappa har fått kjæreste i Bodø.»": "for kjærligheten",
   "«Vi vil bo nærmere bestemor.»": "for familien",
   "«Det er krig, og huset vårt er ødelagt.»": "for å være trygg"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Mange nordmenn flyttet til Amerika på 1800-tallet.": "sant~usant",
   "Vi må være født i kommunen for å bo der.": "usant~sant",
   "Flyktninger flytter fordi de må.": "sant~usant",
   "Mange flytter fra bygda til byen.": "sant~usant",
   "Den som flytter, kan ikke komme på besøk igjen.": "usant~sant",
   "Folk har ulike grunner til å flytte.": "sant~usant",
   "En som er ny, må slutte med språket sitt.": "usant~sant",
   "Barn som flytter, har valgt det selv.": "usant~sant",
   "En ny nabo blir glad for et smil.": "sant~usant",
   "Folk flyttet ikke før det fantes biler.": "usant~sant"
  },
  "cell|Hvorfor flyttet de? Velg": {
   "Marek, 34 år – grunn": "arbeid",
   "Danylo, 11 år – grunn": "trygghet",
   "Leila, 10 år – grunn": "trygghet",
   "Amir, 12 år – grunn": "arbeid",
   "Greta, 71 år – grunn": "familie",
   "Jonas, 20 år – grunn": "studier",
   "Aylin, 9 år – grunn": "arbeid",
   "Olena, 8 år – grunn": "trygghet"
  },
  "ask|Hvorfor dro mange nordmenn til Amerika på 1800-tallet?": {
   "": "De håpet på jord og arbeid.~Kongen sendte dem bort./De ville lære seg engelsk."
  },
  "ask|En ny i klassen kan litt norsk. Hva hjelper?": {
   "": "å snakke rolig og vise~å rope det samme enda høyere/å la være å snakke"
  },
  "ask|Hva er en flyktning?": {
   "": "en som må dra fordi det er farlig~en som reiser på ferie/en som har glemt adressen sin"
  },
  "ask|Hva vet du om å flytte? Kryss av.": {
   "Hva kan være vanskelig når en er ny i et land?": "språket~at skolen er gratis/at alle barn går på skole",
   "Hvorfor flyttet mange fra bygda til byen da fabrikkene kom?": "Der var det arbeid.~Der var det flere fjell å gå tur i./Der var det billigere å ha kyr og sauer.",
   "En i klassen har to hjemland. Hva er fint med det?": "å kunne to språk~å slippe å lære norsk/å slippe å gjøre lekser"
  }
 },
 "G3-093": {
  "tf|Sant eller usant? Kryss av.": {
   "Grunnloven gjelder bare i Oslo.": "usant~sant",
   "Vanlige folk kan ikke lese Grunnloven.": "usant~sant",
   "Grunnloven gjelder fortsatt, men er endret mange ganger.": "sant~usant",
   "Grunnloven er like gammel som Osebergskipet.": "usant~sant",
   "Alle andre lover må følge Grunnloven.": "sant~usant",
   "17. mai er dagen da krigen sluttet.": "usant~sant",
   "Grunnloven bestemmer hvordan landet skal styres.": "sant~usant",
   "Flere kvinner var med på Eidsvoll.": "usant~sant",
   "Eidsvoll ligger nord for Oslo.": "sant~usant",
   "Barn går i tog 17. mai.": "sant~usant",
   "Unionen med Sverige varte til 1905.": "sant~usant",
   "Mennene på Eidsvoll var valgt av kongen i Danmark.": "usant~sant",
   "Grunnloven er skrevet på engelsk.": "usant~sant",
   "Grunnloven ble skrevet i Danmark.": "usant~sant",
   "I 1898 fikk menn over 25 år stemme.": "sant~usant",
   "Grunnloven er forandret flere ganger siden 1814.": "sant~usant"
  },
  "sort|Kunne de stemme i 1814? Kryss av.": {
   "en gutt på ti år": "nei~ja",
   "en prest": "ja~nei",
   "en dommer": "ja~nei",
   "en bonde som eide gården sin": "ja~nei",
   "en fattig fisker uten jord": "nei~ja",
   "en kjøpmann i byen": "ja~nei",
   "en kvinne som drev gård": "nei~ja",
   "en husmann som ikke eide jorda": "nei~ja",
   "en tjenestejente": "nei~ja"
  },
  "ask|Les teksten. Kryss av.": {
   "Hvem fikk vente lengst på å stemme?": "kvinnene~mennene som eide jord/prestene på landet",
   "Hva ville mange i 1814?": "at Norge skulle styre seg selv~at kongen i Danmark skulle styre alt/at Sverige skulle styre",
   "Hvem var det flest av på møtet?": "embetsmenn og bønder~fiskere, jegere og håndverkere/danske soldater"
  }
 },
 "G3-037": {
  "match|Hvem gjør hva? Trekk en strek.": {
   "Stortinget #no2-on-stortinget": "lager lovene",
   "kongen #no2-on-kongen": "åpner Stortinget om høsten",
   "regjeringen #no2-sx3-regering": "styrer landet fra dag til dag",
   "regjeringen": "foreslår lover og setter dem i verk",
   "Stortinget": "stemmer over nye lover",
   "kongen": "tar imot gjester fra andre land",
   "domstolen": "avgjør om noen har brutt loven"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Stortinget kan bestemme over Sverige.": "usant~sant",
   "Kongen kan ikke bestemme lovene.": "sant~usant",
   "Alle voksne statsborgere kan stemme ved stortingsvalg.": "sant~usant",
   "Domstolen lager lovene.": "usant~sant",
   "Stortinget møtes på slottet.": "usant~sant",
   "På Stortinget sitter folk fra hele landet.": "sant~usant",
   "Statsministeren blir født til jobben.": "usant~sant",
   "Alle på Stortinget er i samme parti.": "usant~sant",
   "Folk i samme parti er enige om mye.": "sant~usant",
   "En president leder møtene på Stortinget.": "sant~usant"
  },
  "cell|Hvem er det? Velg": {
   "bor på slottet og åpner Stortinget om høsten – hvem": "kongen",
   "har 169 folkevalgte – hvem": "Stortinget",
   "foreslår nye lover og setter dem i verk – hvem": "regjeringen",
   "bestemmer at en tyv må i fengsel – hvem": "domstolen",
   "vinker fra slottet 17. mai – hvem": "kongen",
   "har statsminister og statsråder – hvem": "regjeringen",
   "vedtar loven som sier at alle barn skal få gå på skole – hvem": "Stortinget"
  },
  "ask|Hvor ofte er det stortingsvalg?": {
   "": "hvert fjerde år~hver måned/hvert hundrede år"
  },
  "ask|Hvem velger Stortinget?": {
   "": "folk over 18 år med norsk statsborgerskap~alle som bor i landet, også de minste barna/bare de som betaler for det"
  },
  "ask|Hva gjør en domstol?": {
   "": "dømmer etter loven~velger konge/lager nye lover"
  },
  "ask|Flertallet på Stortinget sier at regjeringen må slutte. Hva må den gjøre?": {
   "": "gå av~vente i fire år/velge ny konge"
  },
  "ask|Hvor lenge er det mellom to stortingsvalg?": {
   "": "fire år~ett år/ti år"
  },
  "ask|Hvorfor heter det folkestyre?": {
   "": "Folket velger.~Alle i landet møtes på Stortinget hver uke./Kongen spør folket før han lager en lov."
  }
 },
 "G3-415": {
  "sort|Bestemmer kommunen dette? Kryss av.": {
   "hvem som får norsk pass": "nei~ja",
   "hvem som vinner i fotball": "nei~ja",
   "hvem som brøyter veien ved skolen": "ja~nei",
   "om skolen skal få nytt tak": "ja~nei",
   "hvem som blir konge": "nei~ja",
   "hva soldatene skal øve på": "nei~ja",
   "hva en lue koster i butikken": "nei~ja",
   "hvor det skal være lekeplass": "ja~nei",
   "når biblioteket er åpent": "ja~nei",
   "hvordan søppelet blir hentet": "ja~nei"
  },
  "ask|Hvem leder møtene i elevrådet?": {
   "": "lederen vi har valgt~den eldste på skolen/den som kommer først"
  },
  "ask|Kommunen har ikke penger til alt. Hva må politikerne gjøre?": {
   "": "velge hva som er viktigst~lage flere penger selv på rådhuset/stenge alle skolene"
  },
  "ask|Hvem velger ordføreren?": {
   "": "kommunestyret~kongen/elevene på skolene"
  },
  "ask|Hvordan er det i kommunen? Kryss av.": {
   "Hva gjør et forslag sterkere?": "gode grunner~store ord/fine farger",
   "Noen vil ha svømmehall, andre vil ha ny skole. Hvem bestemmer?": "kommunestyret~den som eier flest hus i kommunen/elevene på den største skolen",
   "Forslaget fra elevrådet fikk nei. Hva kan de gjøre?": "prøve igjen med bedre grunner~bygge det selv om natta/nekte å gå på skolen"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Et forslag fra barn blir alltid vedtatt.": "usant~sant",
   "Læreren er med i kommunestyret fordi hun er lærer.": "usant~sant",
   "En kommune kan ha flere skoler.": "sant~usant",
   "Kommunen har like mange penger som den vil.": "usant~sant",
   "Eldre får hjelp hjemme av kommunen.": "sant~usant",
   "En kommune er det samme som en by.": "usant~sant",
   "Kommunen kan si nei til et forslag.": "sant~usant",
   "Møtene i kommunestyret er åpne for alle.": "sant~usant"
  }
 },
 "G3-709": {
  "sort|Er dette rettferdig? Kryss av.": {
   "Læreren leser opp hva hver enkelt stemte.": "urettferdig~rettferdig",
   "En elev får stemme to ganger.": "urettferdig~rettferdig",
   "To elever teller sammen.": "rettferdig~urettferdig",
   "De yngste i klassen får ikke være med.": "urettferdig~rettferdig",
   "Alle stemmer teller like mye.": "rettferdig~urettferdig",
   "Den største bestemmer hva du skal skrive.": "urettferdig~rettferdig",
   "Ingen ser hva du skriver.": "rettferdig~urettferdig",
   "Alle kandidatene får snakke like lenge.": "rettferdig~urettferdig"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Det er lov å stemme på seg selv.": "sant~usant",
   "Læreren bestemmer hvem som vinner.": "usant~sant",
   "Den som taper, må be om unnskyldning.": "usant~sant",
   "Den som teller, kan gi bort stemmer.": "usant~sant",
   "De som taper, skal også bli hørt.": "sant~usant",
   "Ingen trenger å fortelle hva de stemte.": "sant~usant"
  }
 },
 "G3-211": {
  "sort|Er de for eller imot skateparken? Kryss av.": {
   "«Ungdommene trenger et sted å være.»": "for~imot",
   "«Spettene bor i de gamle trærne.»": "imot~for",
   "«Barn i alle aldre kan bruke parken.»": "for~imot",
   "«I dag står vi på parkeringsplassen, og det er farlig.»": "for~imot",
   "«Det tar hundre år før nye trær er like store.»": "imot~for",
   "«Å skate er god trening.»": "for~imot",
   "«Barnehagen leker i skogen hver uke.»": "imot~for",
   "«Vi går tur i skogen hver dag.»": "imot~for"
  },
  "ask|Hva er et kompromiss?": {
   "": "Alle gir litt og får litt.~Den sterkeste får viljen sin./Den ene gir etter i alt."
  },
  "tf|Sant eller usant? Kryss av.": {
   "Bare voksne kan ha en mening.": "usant~sant",
   "Vi trenger ikke høre på de andre.": "usant~sant",
   "Vi kan være uenige og fortsatt venner.": "sant~usant",
   "Alle har lov til å si hva de mener.": "sant~usant",
   "Den som er uenig med meg, er dum.": "usant~sant",
   "En god grunn forklarer hvorfor.": "sant~usant"
  },
  "ask|Hva er et godt kompromiss her?": {
   "": "en mindre park på plassen der det ikke er trær~å hogge alt og bygge to parker/å la være å svare på forslaget"
  },
  "ask|Hvilken grunn er best?": {
   "": "«Barna har ikke noe trygt sted å skate.»~«Jeg vil ha det, så da skal det bli slik.»/«Du er dum hvis du er uenig.»"
  },
  "match|Hvilken grunn har de? Trekk en strek.": {
   "naboen Karl": "er redd for bråk om kvelden",
   "skateren Mio": "trenger et trygt sted å trene",
   "barnehagelæreren": "vil ha en plass til å leke ute med de små",
   "ordføreren": "må passe på pengene og høre på alle",
   "fuglekjenneren Berit": "vil at spettene skal ha reirtrær"
  },
  "ask|Når vi er uenige. Kryss av.": {
   "Hvilken grunn er best?": "«Barna har ikke noe trygt sted å skate.»~«Jeg vil ha det, så da skal det bli slik.»/«Du er dum hvis du er uenig.»",
   "Hva er et godt kompromiss her?": "en mindre park på plassen der det ikke er trær~å hogge alt og bygge to parker/å la være å svare på forslaget",
   "Hva er et kompromiss?": "Alle gir litt og får litt.~Den sterkeste får viljen sin./Den ene gir etter i alt."
  }
 },
 "G3-238": {
  "match|Hvem hjelper med hva? Trekk en strek.": {
   "ambulansen": "kommer når noen er livstruende syke",
   "biblioteket": "låner ut bøker gratis",
   "helsesykepleieren": "gir vaksiner og råd på skolen",
   "politiet": "stopper innbrudd og vold",
   "brannvesenet": "slokker og redder folk ut"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Vi ringer 110 når en katt er borte.": "usant~sant",
   "Mange som hjelper oss, får lønn fra skatten.": "sant~usant",
   "Det er gratis å ringe nødnumrene.": "sant~usant",
   "Den som svarer, hjelper deg å si det riktige.": "sant~usant",
   "Bare voksne kan ringe 113.": "usant~sant",
   "Brannvesenet sender regning når det brenner.": "usant~sant",
   "Operatøren sender hjelp mens du snakker.": "sant~usant",
   "Alle kan hjelpe litt i samfunnet.": "sant~usant",
   "Politiet har fri om natta.": "usant~sant",
   "Vi legger på så fort vi har sagt navnet vårt.": "usant~sant"
  },
  "ask|Du har skrubbet kneet. Hva gjør du?": {
   "": "går til en voksen~ringer 113/ringer 110"
  },
  "ask|Er det lov å ringe nødnummer på tull?": {
   "": "nei, aldri~ja, i ferien/ja, hvis vi er to"
  },
  "ask|Når legger du på?": {
   "": "når de sier at jeg kan~så fort noen svarer/når jeg har sagt navnet mitt"
  },
  "ask|Hva sier du først når du ringer 113?": {
   "": "hva som har skjedd, og hvor du er~hvilken klasse du går i/at de må ringe deg senere"
  },
  "sort|Hvilket nummer ringer du først? Kryss av.": {
   "Det kommer røyk ut av et hus.": "110~112/113",
   "Det lukter røyk, og alarmen piper i blokka.": "110~112/113",
   "En dame har vondt i brystet og blir blek.": "113~110/112",
   "En mann truer en annen på gata.": "112~110/113",
   "Et barn har falt fra taket og svarer ikke.": "113~110/112",
   "Noen har stjålet en bil og kjører vilt.": "112~110/113",
   "En mann puster nesten ikke.": "113~110/112",
   "Et tre brenner i parken.": "110~112/113",
   "Noen bryter seg inn i en butikk.": "112~110/113"
  },
  "ask|Når det haster. Kryss av.": {
   "Hva sier du først når du ringer 113?": "hva som har skjedd, og hvor du er~hvilken klasse du går i/at de må ringe deg senere",
   "Du har skrubbet kneet. Hva gjør du?": "går til en voksen~ringer 113/ringer 110",
   "Er det lov å ringe nødnummer på tull?": "nei, aldri~ja, i ferien/ja, hvis vi er to",
   "Når legger du på?": "når de sier at jeg kan~så fort noen svarer/når jeg har sagt navnet mitt",
   "Hjelpen er på vei. Hva gjør dere mens dere venter?": "møter dem ved veien~låser døra og slukker lyset/går hver til sitt så det blir stille",
   "Bestefar har feber om kvelden, men det er ikke livsfare. Hvem ringer dere?": "legevakta~brannvesenet, for de har stor bil/politiet, for sikkerhets skyld",
   "Operatøren spør hvor du er, og du vet ikke adressen. Hva gjør du?": "beskriver det jeg ser rundt meg~går hjem for å lete/finner på en adresse"
  }
 },
 "G3-038": {
  "sort|Hvem betaler? Kryss av.": {
   "en ny sykkel": "du selv~skatten",
   "politibilen": "skatten~du selv",
   "biblioteket": "skatten~du selv",
   "en ball": "du selv~skatten",
   "en billett til kinoen": "du selv~skatten",
   "brannstasjonen": "skatten~du selv",
   "sykehuset": "skatten~du selv",
   "en is på stranda": "du selv~skatten",
   "et dataspill": "du selv~skatten",
   "veien ved skolen": "skatten~du selv",
   "skolen": "skatten~du selv"
  },
  "tf|Sant eller usant? Kryss av.": {
   "De som arbeider, betaler en del av lønna i skatt.": "sant~usant",
   "Alle kan bruke biblioteket.": "sant~usant",
   "Skatt er en gave til kongen.": "usant~sant",
   "Bare rike folk kan bruke sykehuset.": "usant~sant",
   "Skatt er å spleise.": "sant~usant",
   "Skolen i Norge er gratis fordi lærerne ikke får lønn.": "usant~sant",
   "Barn som får ukepenger, må betale skatt av dem.": "usant~sant",
   "Politikerne får beholde skatten selv.": "usant~sant",
   "På lønnsslippen står det hvor mye skatt vi betaler.": "sant~usant",
   "Pensjon til eldre blir betalt med skatt.": "sant~usant",
   "Skatten er en gave vi kan velge å gi.": "usant~sant",
   "Skatt er det samme som ukepenger.": "usant~sant",
   "Den som er arbeidsløs, kan få penger fra staten.": "sant~usant",
   "Det koster penger å låne bøker på biblioteket.": "usant~sant",
   "Politikerne må velge hva pengene skal gå til.": "sant~usant",
   "Lærere, sykepleiere og brannfolk kan få lønn fra skatten.": "sant~usant",
   "Snøbrøyting på veien blir betalt av oss sammen.": "sant~usant",
   "Den som ikke har barn, kan slippe å betale til skolen.": "usant~sant"
  },
  "ask|Hva skjer hvis mange lurer seg unna skatten?": {
   "": "Det blir mindre penger til alle.~Da får alle mer å dele på neste år./Da blir veiene bedre."
  },
  "ask|Hvorfor betaler alle til brannvesenet, også når det ikke brenner?": {
   "": "Fordi alle kan få bruk for det.~Fordi det er gratis å ha brannbiler./Fordi det brenner hver dag."
  },
  "ask|Hvem bestemmer hva skatten blir brukt til?": {
   "": "de vi har valgt~den som roper høyest/banken"
  },
  "ask|Hva vet du om skatt? Kryss av.": {
   "Hva er lurt med å spleise på et sykehus?": "Ingen må betale alt selv.~Da blir det kortere vei./Da blir ingen syke.",
   "Kommunen har penger til én ting i år. Det regner inn i klasserommet. Hva er viktigst?": "et nytt tak~en ny benk foran rådhuset/en stor fest for politikerne",
   "Hvem får hjelp av brannvesenet?": "alle som trenger det~alle som er rike/de som bor nær"
  }
 },
 "G3-898": {
  "sort|Dugnad eller lønnet arbeid? Kryss av.": {
   "Laget vasker garderoben etter kampen.": "dugnad~lønnet arbeid",
   "En bussjåfør kjører rute 12.": "lønnet arbeid~dugnad",
   "Foreldre steker vafler til inntekt for korpset.": "dugnad~lønnet arbeid",
   "En tannlege borer i en tann.": "lønnet arbeid~dugnad",
   "En rørlegger bytter et rør og sender regning.": "lønnet arbeid~dugnad",
   "En lærer har mattetime.": "lønnet arbeid~dugnad",
   "Naboene rydder bakgården sammen.": "dugnad~lønnet arbeid",
   "Eldre leser høyt i barnehagen uten betaling.": "dugnad~lønnet arbeid"
  },
  "tf|Sant eller usant? Kryss av.": {
   "På en dugnad arbeider vi uten lønn.": "sant~usant",
   "Et idrettslag trenger frivillige.": "sant~usant",
   "På en dugnad kan vi ikke ta pause.": "usant~sant",
   "Mange idrettslag har dugnad.": "sant~usant",
   "Dugnad er en konkurranse med premie.": "usant~sant",
   "Også barn blir med på dugnad.": "sant~usant",
   "Dugnad er et nytt ord fra engelsk.": "usant~sant",
   "Det er kommunen som bestemmer når vi har dugnad.": "usant~sant",
   "Alle kan gjøre noe på en dugnad.": "sant~usant",
   "På en dugnad må alle gjøre den samme jobben.": "usant~sant"
  },
  "ask|Korpset trenger penger til nye trommer. Hva kan de gjøre?": {
   "": "holde loppemarked~ta trommene fra naboskolen/slutte å spille"
  },
  "ask|Noen i nabolaget sitter i rullestol og vil være med. Hva passer?": {
   "": "å ordne liste og servere mat~å bli hjemme den dagen/å bare se på de andre"
  },
  "ask|Hvorfor møter folk opp på dugnad?": {
   "": "De får til noe sammen.~De får lønn for det./De slipper å gå på jobb."
  },
  "ask|Laget mangler penger til drakter. Hva kan de gjøre sammen?": {
   "": "selge kaker på kampene~slutte å trene/ta drakter fra andre"
  },
  "ask|En på dugnaden er åtte år. Hva passer?": {
   "": "å koste trappa~å stå på stigen og male taket/å kjøre lastebilen med grus"
  },
  "ask|Alle er slitne etter dugnaden. Hva er hyggelig?": {
   "": "å spise sammen~å gå hjem uten å si ha det/å krangle om hvem som gjorde minst"
  }
 },
 "G3-241": {
  "ask|Hva er en overskrift?": {
   "": "noen få ord øverst i saken~navnet på den som går med avisa/et bilde av været"
  },
  "ask|Hva heter den som skriver nyheter?": {
   "": "journalist~fotballtrener/fotograf i bryllup"
  },
  "ask|Hvordan sjekker en journalist at noe er sant?": {
   "": "spør flere og ser etter bevis~spør bare bestevennen sin/finner på resten selv"
  },
  "sort|Fakta eller mening? Kryss av.": {
   "Pannekaker er bedre enn suppe.": "mening~fakta",
   "Kampen endte 3–1.": "fakta~mening",
   "Det kom tolv elever.": "fakta~mening",
   "Biblioteket åpner klokka ti.": "fakta~mening",
   "Skolen har 210 elever.": "fakta~mening",
   "Alle burde ha hund.": "mening~fakta",
   "Det er den fineste sangen i verden.": "mening~fakta",
   "Filmen var kjedelig.": "mening~fakta",
   "Kommunen har kjøpt to elektriske busser.": "fakta~mening",
   "Sommeren kommer alltid for seint.": "mening~fakta",
   "Alle bør like korpsmusikk.": "mening~fakta",
   "Mandag er den verste dagen i uka.": "mening~fakta",
   "Bussene er altfor blå.": "mening~fakta",
   "Temperaturen var 14 grader klokka ni.": "fakta~mening",
   "Boka er skrevet i 1998.": "fakta~mening",
   "Løpet er fem kilometer langt.": "fakta~mening"
  }
 },
 "G3-882": {
  "sort|Er det greit at alle på nettet ser dette, eller er det privat?": {
   "passordet ditt": "privat~greit",
   "at dere er bortreist hele neste uke": "privat~greit",
   "en tegning uten navnet ditt på": "greit~privat",
   "et bilde av en blomst": "greit~privat",
   "telefonnummeret til mamma": "privat~greit",
   "hvilken bok du leser": "greit~privat",
   "hvilken farge du liker": "greit~privat",
   "en vits om en banan": "greit~privat",
   "adressen din": "privat~greit",
   "et bilde av en venn som ikke har sagt ja": "privat~greit"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Den som har bilde av et barn, er et barn.": "usant~sant",
   "Et bilde du sletter, er borte overalt.": "usant~sant",
   "Noen på nettet later som om de er en annen.": "sant~usant",
   "Et kallenavn trenger ikke å ligne på navnet ditt.": "sant~usant",
   "Du må alltid svare når noen skriver.": "usant~sant",
   "Bestevennen din bør ha passordet ditt.": "usant~sant",
   "Aldersgrensen sier hvor vanskelig spillet er.": "usant~sant",
   "Det er lov å blokkere den som plager deg.": "sant~usant",
   "Du kan alltid gå ut av en samtale.": "sant~usant",
   "Vi bør bytte passord når andre har sett det.": "sant~usant",
   "Et kallenavn er tryggere enn hele navnet i et spill.": "sant~usant",
   "En venn i et spill er på din alder.": "usant~sant",
   "Vi må svare ja når en app spør om noe.": "usant~sant",
   "Det er trygt å sende bilde av huset til ukjente.": "usant~sant",
   "En app kan be om å få vite hvor du er.": "sant~usant",
   "Vi må ha ulike passord til ulike steder.": "sant~usant",
   "Bilder på nettet er lov å dele videre.": "usant~sant",
   "Vi har rett til å få slettet et bilde av oss.": "sant~usant"
  },
  "ask|spiller77: Hei! Kult spill. Hvilken gate bor du i?": {
   "": "«Det vil jeg ikke fortelle.»~«Bjørkeveien 4. Og du?»/«Bare kom innom i morgen etter skolen.»"
  },
  "ask|Hva gjør du? Kryss av.": {
   "Det kommer opp noe ekkelt på skjermen. Hva gjør du?": "henter en voksen~trykker på alt til det blir borte/sier det ikke til noen",
   "Du vil legge ut et klassebilde. Hva gjør du først?": "spør alle på bildet om lov~skriver navnene på alle under bildet/gjør bildet mindre",
   "Hvilket passord er sterkest?": "Blå7sykler!danser~passordpassord/emil2017"
  },
  "ask|myntkongen: Gi meg passordet, så får du tusen mynter!": {
   "": "«Nei. Passordet mitt gir jeg ikke bort.»~«Greit, det er navnet på hunden min.»/«Kan jeg få to tusen også?»"
  },
  "ask|stjerne_12: Send et bilde av deg. Ikke si det til mamma!": {
   "": "«Nei. Jeg forteller det til mamma.»~«Ok, det skal være hemmeligheten vår.»/«Bare ett bilde, da.»"
  },
  "ask|trollmann9: Du har vunnet! Skriv telefonnummeret ditt her.": {
   "": "«Nei takk», og så lukker jeg det.~«Så gøy! Her er nummeret til pappa.»/«Kan jeg skrive det i morgen?»"
  },
  "ask|fotballfan: Møt meg alene ved kiosken klokka fem!": {
   "": "«Nei. Jeg møter ingen jeg ikke kjenner.»~«Ja, jeg kommer med en gang.»/«Kan vi si klokka seks?»"
  }
 },
 "G3-468": {
  "sort|Hva er det? Kryss av.": {
   "Matte er morsommere enn sang.": "mening~fakta/reklame",
   "Bare i dag: verdens beste saft til halv pris!": "reklame~fakta/mening",
   "En edderkopp har åtte bein.": "fakta~reklame/mening",
   "Vann fryser ved null grader.": "fakta~reklame/mening",
   "Jeg synes ost smaker rart.": "mening~fakta/reklame",
   "Alle vil ha det nye skateboardet. Bestill nå!": "reklame~fakta/mening",
   "Norge har 15 fylker.": "fakta~reklame/mening",
   "Vinteren er den fineste årstida.": "mening~fakta/reklame",
   "Med disse skoene løper du raskest. Løp og kjøp!": "reklame~fakta/mening",
   "Katter er søtere enn hunder.": "mening~fakta/reklame",
   "Galdhøpiggen er 2469 meter høy.": "fakta~reklame/mening",
   "Kjøp to og få en gratis!": "reklame~fakta/mening"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Fakta må kunne sjekkes.": "sant~usant",
   "Reklame kan se ut som en vanlig film.": "sant~usant",
   "Det som står først i søket, er best.": "usant~sant",
   "Et bilde er et bevis vi kan stole på.": "usant~sant",
   "Folk har ulike meninger om det samme.": "sant~usant",
   "Det nyeste svaret på nettet er det riktigste.": "usant~sant",
   "En avis kan ha både fakta og meninger.": "sant~usant",
   "Alt på nettet er sant.": "usant~sant"
  },
  "ask|Hva stoler du mest på? Kryss av.": {
   "Du vil vite om det blir snø i morgen. Hva er best?": "værmeldingen fra i dag~en reklame for ski og varme klær/en gammel avis",
   "Du vil vite hva pinnsvin spiser. Hva er best?": "en bok om dyr fra biblioteket~en reklame for hagemøbler/en tegnefilm om et pinnsvin som snakker",
   "To nettsteder sier hver sin ting. Hva gjør du?": "sjekker et tredje sted~velger det med finest farger/velger det som er kortest",
   "En kjent person som lager videoer, sier at en drikk gjør deg smart. Hva tenker du?": "Hun får kanskje betalt.~Hun er kjent, så da er det sant./Jeg må kjøpe to flasker."
  },
  "ask|Du lurer på hvor mange bein en krabbe har. Hva er best?": {
   "": "et leksikon~en spøkelsesfilm med en stor krabbe/en butikk som selger regntøy"
  },
  "ask|Hvem bør du spørre om reglene for sykkel?": {
   "": "Trygg Trafikk~en som selger sykler i en film/den som sykler fortest i gata"
  },
  "ask|Et svar fra en datamaskin virker rart. Hva gjør du?": {
   "": "sjekker et annet sted~spør den om igjen til svaret passer med det du vil/skriver det av, for maskiner tar aldri feil"
  },
  "ask|En film sier at jorda er flat. Hva gjør du?": {
   "": "sjekker hvem som har laget den~deler den med alle/tror på den"
  }
 },
 "G3-902": {
  "match|Hva har de gjort? Trekk en strek.": {
   "En hamburger ser større ut enn en tallerken.": "tatt bilde helt nær",
   "Et ansikt er helt uten prikker og rynker.": "gjort huden glatt på datamaskin",
   "Et svømmebasseng ser helt tomt ut.": "fjernet menneskene",
   "En lekebil ser ut til å kjøre i ørkenen.": "byttet bakgrunn",
   "Et eple skinner som et speil.": "brukt lamper og blank spray"
  },
  "tf|Sant eller usant? Kryss av.": {
   "I reklame er maten like stor som i virkeligheten.": "usant~sant",
   "All reklame vil at du skal kjøpe eller gjøre noe.": "sant~usant",
   "Vi bør sjekke bildet et annet sted.": "sant~usant",
   "En datamaskin kan lage et bilde av noe som ikke finnes.": "sant~usant",
   "Folk i reklame ser slik ut når de våkner.": "usant~sant",
   "Det er lett å forandre et bilde på datamaskin.": "sant~usant",
   "Vi ser alltid om et bilde er endret.": "usant~sant",
   "Bare tegninger kan være falske.": "usant~sant"
  },
  "ask|Hvorfor ler alltid barna i reklame for leker?": {
   "": "Da tror vi at vi blir glade av leken.~Da vet vi at leken er sterk og varer lenge./Da blir leken billigere."
  },
  "ask|Hvordan kan du finne ut om et bilde er ekte?": {
   "": "se etter det samme et annet sted~se om bildet er skarpt og har fine farger/gjøre bildet større"
  },
  "ask|Noen bruker filter på et bilde av seg selv. Hva sier det om ekte ansikter?": {
   "": "De ser annerledes ut, og det er bra.~De bør være like glatte./De er alltid helt like på bilder."
  },
  "ask|En venn har brukt filter på bildet sitt. Hva er en god kommentar?": {
   "": "«Jeg liker det ekte smilet ditt.»~«Så mye bedre du ser ut når du er forandret på bilder!»/«Du bør alltid bruke filter, også på skolen, synes jeg.»"
  },
  "ask|Hva må stå på en reklame der kroppen er forandret?": {
   "": "et merke som sier det~navnet på fotografen og alderen hans/hvor mange som har kjøpt varen"
  },
  "ask|Kaka på esken er dobbelt så høy som kaka du baker. Hvorfor?": {
   "": "Bildet skal få oss til å kjøpe.~Ovnen din er for varm./Kaker krymper av lys."
  }
 },
 "G3-731": {
  "tf|Sant eller usant? Kryss av.": {
   "Det er tungt å sykle med lite luft i dekket.": "sant~usant",
   "Hjelmen beskytter hodet når vi faller.": "sant~usant",
   "Lyset foran på sykkelen skal være rødt.": "usant~sant",
   "Sykkelen skal ha to bremser.": "sant~usant",
   "I mørket må sykkelen ha lys.": "sant~usant",
   "En refleks lyser uten at noe skinner på den.": "usant~sant",
   "Bremser trenger vi bare om vinteren.": "usant~sant",
   "Et løst kjede er ufarlig.": "usant~sant",
   "Refleksen bak på sykkelen er rød.": "sant~usant",
   "Det er lettere å høre biler med musikk på ørene.": "usant~sant"
  },
  "match|Hva er delen til? Trekk en strek.": {
   "ringeklokka": "varsler andre med lyd",
   "frontlykta": "gjør at du ser veien i mørket",
   "baklyset": "gjør at bilen etter deg ser deg",
   "pedalrefleksene": "går opp og ned og skinner når billys treffer dem",
   "bremsene": "gjør at du kan stoppe i tide"
  },
  "ask|Hvordan sjekker du bremsene?": {
   "": "klemmer og dytter: Hjulet skal stå stille~hører etter om de lager lyd/sykler fort ned en bratt bakke"
  },
  "ask|Hjelmen sitter skjevt og er løs. Hva gjør du?": {
   "": "strammer reimene så den sitter~skyver den litt lenger bakover i nakken/tar en tykk lue under"
  },
  "ask|Lykta virker ikke, og det er blitt mørkt. Hva gjør du?": {
   "": "triller sykkelen hjem~sykler så fort jeg kan/sykler uten lys på gangveien"
  },
  "ask|Refleksen bak er knust. Hva gjør du?": {
   "": "kjøper en ny og skrur den på~limer på et klistremerke/tar av de andre også"
  },
  "ask|Skolissene er lange og henger ned. Hva er farlig?": {
   "": "De kan sette seg fast.~De kan få regn på seg og bli tunge./De kan få en annen farge av sola."
  },
  "ask|Det rasler i kjedet, og det er tørt og rustent. Hva trenger det?": {
   "": "olje~mer luft fra en pumpe/et strøk med maling"
  }
 },
 "G3-732": {
  "tf|Sant eller usant? Kryss av.": {
   "Blindsonen blir borte når det er lyst ute.": "usant~sant",
   "Sjåføren kan alltid høre deg rope.": "usant~sant",
   "Musikk på ørene hjelper oss i trafikken.": "usant~sant",
   "En tung lastebil bruker lengre tid på å stoppe.": "sant~usant",
   "Når du ser lastebilen, ser sjåføren deg.": "usant~sant",
   "Sjåføren ser ikke alt i speilene.": "sant~usant",
   "Det er tryggere å vente bak lastebilen enn ved siden av.": "sant~usant",
   "En lastebil trenger liten plass når den svinger.": "usant~sant",
   "Mellom parkerte biler er det vanskelig å se deg.": "sant~usant",
   "Øyekontakt med sjåføren er lurt.": "sant~usant"
  },
  "match|Hva kan skje? Trekk en strek.": {
   "Bussen stopper på holdeplassen.": "Folk går av og vil over gata.",
   "En ball spretter ut i gata.": "Et barn kan komme løpende etter.",
   "Det sitter en sjåfør i en parkert bil.": "Døra kan gå opp.",
   "Det ligger vått løv i svingen.": "Du kan skli og falle.",
   "En lastebil blinker til høyre.": "Den svinger over sykkelveien din."
  },
  "ask|Tenk framover. Kryss av.": {
   "Hvordan vet du at sjåføren har sett deg?": "Vi ser hverandre i øynene.~Lastebilen har på lysene./Jeg har på en rød jakke med hette.",
   "Du skal krysse veien mellom to parkerte biler. Hva gjør du?": "stopper ytterst og ser etter trafikk~løper så fort jeg kan/går rett ut mens jeg vinker",
   "Du venter på grønt lys, og det står en lastebil der. Hvor er det tryggest å stå?": "bak den~til høyre for førerhuset/rett foran støtfangeren"
  },
  "ask|En buss har stoppet på holdeplassen. Du vil over veien. Hva gjør du?": {
   "": "venter til den har kjørt~går foran den/løper bak den"
  },
  "ask|Hvorfor er en liten syklist vanskelig å se fra en lastebil?": {
   "": "Sjåføren sitter høyt oppe.~Lastebilen har for små hjul til å kunne stoppe./Syklister har ikke lov til å være på veien."
  },
  "ask|Det lyser hvitt bak på en bil. Hva betyr det?": {
   "": "Den skal rygge.~Den er tom for bensin og må ha hjelp./Den har stoppet for å la deg gå over."
  }
 },
 "G3-894": {
  "sort|Er det penger inn eller ut? Kryss av.": {
   "Jonas betaler for en billett til kinoen.": "ut~inn",
   "Jonas kjøper en gave til en venn.": "ut~inn",
   "Jonas betaler for en bok.": "ut~inn",
   "Farmor gir Jonas penger til bursdagen.": "inn~ut",
   "Selma kjøper is.": "ut~inn",
   "Selma får ukepenger.": "inn~ut",
   "Selma betaler for en billett til kinoen.": "ut~inn",
   "Selma får penger for å gå tur med hunden.": "inn~ut",
   "Omar kjøper en gave til en venn.": "ut~inn",
   "Omar betaler for en bok.": "ut~inn",
   "Omar selger en gammel lek.": "inn~ut",
   "Farmor gir Omar penger til bursdagen.": "inn~ut",
   "Frida får ukepenger.": "inn~ut",
   "Frida får penger for å rake løv.": "inn~ut",
   "Frida kjøper is.": "ut~inn",
   "Frida selger en gammel lek.": "inn~ut",
   "Elias betaler for en billett til kinoen.": "ut~inn",
   "Farmor gir Elias penger til bursdagen.": "inn~ut",
   "Elias kjøper en gave til en venn.": "ut~inn",
   "Elias betaler for en bok.": "ut~inn",
   "Jonas får ukepenger.": "inn~ut",
   "Jonas får penger for å måke snø.": "inn~ut",
   "Jonas selger en gammel lek.": "inn~ut",
   "Jonas kjøper is.": "ut~inn",
   "Farmor gir Selma penger til bursdagen.": "inn~ut",
   "Omar kjøper is.": "ut~inn",
   "Farmor gir Frida penger til bursdagen.": "inn~ut",
   "Frida betaler for en billett til kinoen.": "ut~inn",
   "Frida kjøper en gave til en venn.": "ut~inn",
   "Elias får penger for å pante flasker.": "inn~ut",
   "Elias selger en gammel lek.": "inn~ut",
   "Selma kjøper en gave til en venn.": "ut~inn",
   "Selma betaler for en bok.": "ut~inn",
   "Selma selger en gammel lek.": "inn~ut",
   "Omar betaler for en billett til kinoen.": "ut~inn",
   "Omar får ukepenger.": "inn~ut",
   "Frida betaler for en bok.": "ut~inn",
   "Omar får penger for å vaske sykler.": "inn~ut",
   "Elias får ukepenger.": "inn~ut",
   "Elias kjøper is.": "ut~inn"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Vi kan bruke mer enn vi har, uke etter uke.": "usant~sant",
   "Alle barn får like mye ukepenger.": "usant~sant",
   "Den som sparer litt hver uke, får mer etter hvert.": "sant~usant",
   "Vi kan spare ved å kjøpe brukt.": "sant~usant",
   "Et budsjett lager nye penger.": "usant~sant",
   "Et budsjett er en plan for pengene.": "sant~usant",
   "Alle penger som går ut, er utgifter.": "sant~usant",
   "Sparing er å bruke opp pengene før helga.": "usant~sant"
  },
  "ask|Du ønsker deg noe dyrt. Hva er lurt først?": {
   "": "å vente litt og tenke over det~å kjøpe det med en gang/å kjøpe to stykker"
  },
  "ask|Hva er en måte å bruke mindre på?": {
   "": "å ta med saft hjemmefra~å kjøpe is hver dag/å låne penger av alle i klassen"
  },
  "ask|Et spill er gratis, men ber om penger inne i spillet. Hva gjør du?": {
   "": "spør en voksen før jeg trykker~trykker ja for å komme videre/skriver inn kortnummeret til pappa"
  }
 },
 "G3-901": {
  "ask|Hva er lurest? Kryss av.": {
   "Det er hull på kneet i buksa di.": "sy en lapp over hullet~kjøpe en ny bukse i en annen farge/kaste buksa",
   "Du vil prøve et spill én gang.": "låne det på biblioteket~kjøpe det dyreste spillet/ønske deg to stykker til jul",
   "Hjelmen har fått et hardt slag og en sprekk.": "kjøpe en ny hjelm~lime den/gi den til lillebror",
   "Kjedet på sykkelen har hoppet av.": "legge det på igjen med hjelp~se etter en ny sykkel/sykle videre og håpe at det går bra",
   "Du har vokst ut av skiene dine.": "bytte dem på skibyttedagen~ta på tykkere sokker/vente til neste vinter"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Nytt er alltid bedre enn brukt.": "usant~sant",
   "Det som er ødelagt, hører hjemme i søpla.": "usant~sant",
   "En natts søvn kan hjelpe når vi skal velge.": "sant~usant",
   "Vi trenger noe nytt hver uke.": "usant~sant",
   "En brukt bok forteller den samme historien som en ny.": "sant~usant",
   "Vi kan bytte bøker med hverandre.": "sant~usant",
   "Vi bør ta vare på kvitteringen.": "sant~usant",
   "Et tilbud er noe vi har bruk for.": "usant~sant",
   "Alt vi reparerer, gir mindre søppel.": "sant~usant",
   "Det er forbudt å kjøpe brukt.": "usant~sant",
   "Ikke alle trenger å eie en drill.": "sant~usant",
   "Det er flaut å arve klær.": "usant~sant",
   "Alt på tilbud er godt for miljøet.": "usant~sant",
   "Vi sparer mest ved å kjøpe tre når vi trenger én.": "usant~sant",
   "En ting av god kvalitet varer ofte lenge.": "sant~usant",
   "Hull i en sokk går an å stoppe.": "sant~usant",
   "Vi lærer mer av en ny bok enn av en brukt.": "usant~sant",
   "Et bibliotek låner ut mer enn bøker.": "sant~usant"
  },
  "ask|Du vil prøve et spill én gang.": {
   "": "låne det på biblioteket~kjøpe det dyreste spillet/ønske deg to stykker til jul"
  },
  "ask|Hjelmen har fått et hardt slag og en sprekk.": {
   "": "kjøpe en ny hjelm~lime den/gi den til lillebror"
  },
  "ask|Du har vokst ut av skiene dine.": {
   "": "bytte dem på skibyttedagen~ta på tykkere sokker/vente til neste vinter"
  },
  "ask|Det er hull på kneet i buksa di.": {
   "": "sy en lapp over hullet~kjøpe en ny bukse i en annen farge/kaste buksa"
  },
  "ask|Kjedet på sykkelen har hoppet av.": {
   "": "legge det på igjen med hjelp~se etter en ny sykkel/sykle videre og håpe at det går bra"
  }
 },
 "G3-202": {
  "tf|Sant eller usant? Kryss av.": {
   "Bomull kommer fra sauen.": "usant~sant",
   "Alle klær koster jorda noe.": "sant~usant",
   "Et hull i buksa går an å reparere.": "sant~usant",
   "På lappen står det hvor skjorta er laget.": "sant~usant",
   "Gamle klær kan vi legge i papiret.": "usant~sant",
   "Klær kan brukes av flere etter hverandre.": "sant~usant",
   "Fargen på klær kommer alltid fra bær.": "usant~sant",
   "Klærne i butikken er sydd i Norge.": "usant~sant",
   "Bomull vokser på en plante.": "sant~usant",
   "Bomull vokser best i kaldt vær.": "usant~sant"
  },
  "cell|Les tabellen, og svar.": {
   "Hvor blir stoffet farget? – svar": "Bangladesh",
   "Hvor blir bomullen plukket? – svar": "India",
   "Hvor blir skjorta sydd? – svar": "Bangladesh",
   "Hvor kommer konteineren i land? – svar": "Oslo"
  },
  "ask|Hva sparer jorda mest?": {
   "": "å bruke klærne lenge~å kjøpe nytt hver uke/å vaske klær som er rene"
  },
  "ask|Buksa er blitt for liten, men er hel. Hva er lurt?": {
   "": "å gi den videre til noen~å kaste den i restavfallet/å la den ligge under senga"
  },
  "ask|Hvorfor kan en svært billig skjorte være urettferdig?": {
   "": "De som lagde den, kan ha fått lite lønn.~Den har alltid feil farge./Den er ikke laget av bomull."
  },
  "sort|Hører dette til rettferdig arbeid? Kryss av.": {
   "et trygt og lyst sted å arbeide": "ja~nei",
   "dører som er låst mens folk arbeider": "nei~ja",
   "fri når du er syk": "ja~nei",
   "pause når dagen er lang": "ja~nei",
   "lønn som er nok til å leve av": "ja~nei",
   "ingen lønn for å arbeide om kvelden": "nei~ja",
   "barn som arbeider i stedet for å gå på skole": "nei~ja",
   "forbud mot å drikke vann": "nei~ja"
  }
 },
 "G3-868": {
  "sort|Kan vi bruke det? Kryss av.": {
   "en suppe som har stått ute i to dager": "kastes~fortsatt bra",
   "tørt brød fra i går": "fortsatt bra~kastes",
   "brød med grønn mugg": "kastes~fortsatt bra",
   "en lukket pakke ris, best før forrige uke": "fortsatt bra~kastes",
   "fersk fisk, siste forbruksdag var i forgårs": "kastes~fortsatt bra",
   "et eple med et lite merke": "fortsatt bra~kastes",
   "jordbær med hvit mugg": "kastes~fortsatt bra",
   "rå kylling, siste forbruksdag var for tre dager siden": "kastes~fortsatt bra",
   "en myk banan med brune flekker": "fortsatt bra~kastes",
   "pasta fra i går kveld i kjøleskapet": "fortsatt bra~kastes"
  },
  "tf|Sant eller usant? Kryss av.": {
   "«Siste forbruksdag» står på salt og sukker.": "usant~sant",
   "Mat i fryseren holder seg lenger.": "sant~usant",
   "Brød kan vi fryse i skiver.": "sant~usant",
   "Rester må fort i kjøleskapet.": "sant~usant",
   "En handleliste hjelper oss å kaste mindre.": "sant~usant",
   "En krokete agurk kan vi ikke spise.": "usant~sant",
   "Etter «best før» er maten ofte god lenge.": "sant~usant",
   "Vi kan kaste mindre ved å kjøpe mer.": "usant~sant",
   "Melk blir sur på datoen som står på pakka.": "usant~sant",
   "«Best før» betyr at vi må kaste maten dagen etter.": "usant~sant",
   "Vi lukter tett på mugg for å sjekke den.": "usant~sant",
   "Et skjevt eple smaker like godt.": "sant~usant",
   "Restene fra middagen blir god niste.": "sant~usant",
   "Fisk holder seg like lenge som sukker.": "usant~sant",
   "Egg holder ofte lenger enn datoen sier.": "sant~usant",
   "En dato på pakka er bare til pynt.": "usant~sant"
  },
  "ask|Hva gjør du? Kryss av.": {
   "Siste forbruksdag på fisken var 3. mai. I dag er det 5. mai. Hva gjør du?": "kaster den~smaker en liten bit/har på ekstra salt",
   "Yoghurten var best før i går, og den er lukket. Hva gjør du?": "ser, lukter og smaker litt~kaster den med en gang/setter den i sola",
   "Det er for mye suppe til middag. Hva er lurt?": "å fryse den ned~å helle den i vasken/å sette den på ovnen til neste uke"
  },
  "ask|Det er mugg på én av skivene i brødposen. Hva gjør du?": {
   "": "kaster brødet~skraper den av/spiser rundt muggen"
  },
  "ask|Klassen får altfor mye frukt på fredag. Hva er lurt?": {
   "": "å fryse noe til smoothie~å la alt ligge framme til mandag/å gjemme den i skapet"
  },
  "ask|Hva bør stå lengst framme i kjøleskapet?": {
   "": "det som må spises først~det som holder seg aller lengst/de tomme boksene"
  }
 },
 "G3-227": {
  "tf|Sant eller usant? Kryss av.": {
   "En banan med brune flekker kan vi ikke spise.": "usant~sant",
   "En vekt viser hvor mye vi kaster.": "sant~usant",
   "Et diagram må ha fem søyler.": "usant~sant",
   "Det går med vann og jord til mat som blir kastet.": "sant~usant",
   "Folk i Norge spiser opp maten de kjøper.": "usant~sant",
   "Vi kaster mindre når vi tar for store porsjoner.": "usant~sant",
   "Skall og kjerner er ikke mat vi kan spise.": "sant~usant",
   "Det vi veier hver dag, kan vi sammenligne.": "sant~usant"
  },
  "ask|Hvordan blir veiingen rettferdig?": {
   "": "Vi veier på samme måte hver dag.~Vi veier bare de dagene det er lite mat igjen./Vi gjetter når vekten er borte."
  },
  "ask|Klassen kastet mye fredag. Hva bør de finne ut først?": {
   "": "hva som ble kastet, og hvorfor~hvem som har kastet, så de kan få skylda/hva søppelbøtta koster"
  },
  "ask|Mange tar for mye mat på tallerkenen. Hva hjelper?": {
   "": "å ta litt først og heller mer etterpå~å spise fortere/å bruke større tallerkener"
  }
 },
 "G3-431": {
  "sort|Vokser det ute i Norge? Kryss av.": {
   "jordbær #fruits/strawberry": "ja~nei",
   "kål #vegetables/cabbage": "ja~nei",
   "eple #fruits/apple": "ja~nei",
   "ananas #fruits/pineapple": "nei~ja",
   "banan #fruits/banana": "nei~ja",
   "kokosnøtt #fruits/coconut": "nei~ja",
   "mango #fruits/mango": "nei~ja",
   "gulrot #vegetables/carrot": "ja~nei",
   "potet #vegetables/potato": "ja~nei"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Maten i butikken er laget samme dag.": "usant~sant",
   "Poteter kan ikke vokse ute i Norge.": "usant~sant",
   "På pakken står det ofte hvor maten kommer fra.": "sant~usant",
   "Bær kan vi fryse til vinteren.": "sant~usant",
   "Maten i norske butikker er dyrket i Norge.": "usant~sant",
   "Kål holder seg lenge på et kjølig sted.": "sant~usant",
   "Norske plommer høstes i mars.": "usant~sant",
   "Norske bringebær er best om sommeren.": "sant~usant",
   "Appelsiner må ha varme for å vokse.": "sant~usant",
   "Kakao vokser i Sør-Norge.": "usant~sant"
  },
  "cell|Les tabellen, og svar.": {
   "Når plukker vi tyttebær? – svar": "september",
   "Hva høster vi bare i juni og juli? – svar": "jordbær",
   "Når høster vi rabarbra? – svar": "mai og juni",
   "Når høster vi epler? – svar": "september og oktober"
  },
  "ask|Mat og årstider. Kryss av.": {
   "Det er februar, og du vil ha frukt fra Norge. Hva velger du?": "epler som har ligget på lager~friske jordbær rett fra åkeren/en norsk banan",
   "Hvorfor kan en norsk tomat i januar bruke mye energi?": "Drivhuset må ha varme og lys.~Den blir fraktet fra Afrika./Den vokser i snøen.",
   "Hva er kortreist mat?": "mat som er laget i nærheten~mat som vi spiser fort på vei hjem/mat i små pakker",
   "Hvorfor kommer bananene med skip til Norge?": "De vokser ikke her.~De blir gule av bølgene./De liker sjøluft."
  }
 },
 "G3-228": {
  "sort|Hjelper dette miljøet? Kryss av.": {
   "ha med vann i flaske vi fyller igjen": "ja~nei",
   "gå eller sykle til skolen": "ja~nei",
   "la vinduet stå åpent med ovnen på": "nei~ja",
   "skrive på begge sider av arket": "ja~nei",
   "kaste blyanter som er halvveis brukt": "nei~ja",
   "la skjermen stå på hele natta": "nei~ja",
   "slå av lyset når vi går ut": "ja~nei",
   "sortere papir og plast": "ja~nei",
   "ta ti papirhåndklær hver gang": "nei~ja",
   "la vannet renne mens vi prater": "nei~ja"
  },
  "ask|Tallene går ikke ned etter to uker. Hva gjør dere?": {
   "": "finner ut hvorfor og endrer planen~skriver opp andre tall så det ser bedre ut/slutter å måle"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Vi måler før og etter.": "sant~usant",
   "En plan virker best når den er hemmelig.": "usant~sant",
   "En plan må ha et klart mål.": "sant~usant",
   "Flere elever får til mer enn én.": "sant~usant",
   "Vi bør begynne med ti planer på en gang.": "usant~sant",
   "Planen er ferdig når den henger på veggen.": "usant~sant",
   "Bare voksne kan hjelpe miljøet.": "usant~sant",
   "Også små barn kan hjelpe til.": "sant~usant"
  },
  "ask|Hvilket mål er tydeligst?": {
   "": "halvparten så mange ark i papirkassa~bli bedre/redde verden før fredag"
  },
  "ask|Hvorfor måler vi før vi begynner?": {
   "": "for å se om det blir forskjell~for å bli fortere ferdig/for å finne den som har skylda"
  },
  "ask|Hvem bør få vite om planen?": {
   "": "hele skolen~bare den som er best til å skrive/ingen, for da kan den mislykkes"
  },
  "ask|Klassen har tre problemer på lista. Hvordan begynner dere?": {
   "": "velger det viktigste først~løser alle samme dag/lar være å begynne"
  },
  "ask|Målet er nådd etter fire uker. Hva er lurt?": {
   "": "å fortsette~å bruke opp alt det dere har spart/å glemme planen og kaste tallene"
  }
 },
 "G3-143": {
  "match|Hva er sporet? Trekk en strek.": {
   "#kirche": "kirke med tårn og kors",
   "#no2-om-tempelh": "hindutempel med mange farger",
   "#no2-om-tempelb": "buddhistisk tempel",
   "#synagoge": "synagoge med davidsstjerne",
   "#moske": "moské med kuppel"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Små steder har ikke spor av religion.": "usant~sant",
   "En moské i Norge kan ligge i et vanlig hus.": "sant~usant",
   "I et hellig hus kan vi løpe og rope.": "usant~sant",
   "De fleste i verden har den samme religionen.": "usant~sant",
   "Et livssynsåpent rom er for alle.": "sant~usant",
   "Alle kirker i Norge er laget av tre.": "usant~sant",
   "Vi spør før vi tar bilde av folk.": "sant~usant",
   "Humanister kan ha konfirmasjon i et kulturhus.": "sant~usant",
   "Folk uten religion har ikke noe livssyn.": "usant~sant",
   "En kalender kan vise høytidene i mange religioner.": "sant~usant"
  },
  "ask|Dere finner et symbol dere ikke kjenner. Hva gjør dere?": {
   "": "tegner det og slår det opp~skraper det bort/finner på en forklaring"
  },
  "ask|Hva er et godt spørsmål til en som bruker huset?": {
   "": "«Hva gjør dere her på fredager?»~«Hvorfor gjør dere det så rart?»/«Når slutter dere med dette?»"
  },
  "ask|Dere skal besøke en moské. Hva spør dere om først?": {
   "": "om vi skal ta av skoene~om vi kan spille fotball inne/om vi kan få ta med noe hjem"
  },
  "ask|Folk ber mens dere er på besøk. Hva gjør dere?": {
   "": "er stille~spør dem hva de ber om/tar bilder uten at de merker det"
  },
  "ask|På kommunens kart står det bare én kirke. Hvor kan dere også lete?": {
   "": "i lista over møter og fester på stedet~i lista over alle bensinstasjonene/i matplanen på SFO"
  },
  "ask|Ingen svarer da dere ringer til et tempel. Hva gjør dere?": {
   "": "sender en e-post og spør~går rett inn likevel/sier at det er stengt"
  }
 },
 "G3-094": {
  "match|Hvilken religion hører det til? Trekk en strek.": {
   "buddhastatue i et tempel #no2-om-buddha": "buddhisme",
   "kirke #kirche": "kristendom",
   "synagoge #synagoge": "jødedom",
   "moské #moske": "islam",
   "Ganesha #no2-om-ganesha": "hinduisme"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Noen hellige tekster er skrevet på ruller.": "sant~usant",
   "Noen mennesker har ingen religion.": "sant~usant",
   "Religioner har ulike hus å samles i.": "sant~usant",
   "Muslimer og kristne ber på samme måte.": "usant~sant",
   "Humanister har navnefest uten gud.": "sant~usant",
   "Jul og id hører til to ulike religioner.": "sant~usant",
   "Bibelen ble først skrevet på norsk.": "usant~sant",
   "Et tempel er en kirke med tårn.": "usant~sant",
   "Jøder har hviledag på søndag.": "usant~sant",
   "Barn kan ikke ha en religion.": "usant~sant"
  },
  "cell|Skriv ordene som mangler. Velg blant": {
   "kristendom – hellig tekst": "Bibelen",
   "jødedom – leder": "rabbiner",
   "islam – bygning": "moské",
   "kristendom – leder": "prest",
   "jødedom – bygning": "synagoge",
   "islam – hellig tekst": "Koranen",
   "kristendom – bygning": "kirke",
   "jødedom – hellig tekst": "Toraen",
   "islam – leder": "imam",
   "buddhisme – leder": "munk eller nonne",
   "buddhisme – hellig tekst": "Tripitaka"
  },
  "cell|Skriv hvilken religion ordet hører til.": {
   "synagoge – religion": "jødedom",
   "Tripitaka – religion": "buddhisme",
   "kirke – religion": "kristendom",
   "Toraen – religion": "jødedom",
   "moské – religion": "islam",
   "rabbiner – religion": "jødedom",
   "prest – religion": "kristendom",
   "Bibelen – religion": "kristendom",
   "imam – religion": "islam",
   "Koranen – religion": "islam",
   "Vedaene – religion": "hinduisme",
   "Ganesha – religion": "hinduisme"
  }
 },
 "G3-099": {
  "tf|Les det Tiril forteller. Kryss av.": {
   "Familien går i moskeen på fredager.": "usant~sant",
   "Familien holdt navnefest.": "sant~usant",
   "Lillebroren er yngre enn Tiril.": "sant~usant",
   "De ber til Gud før maten.": "usant~sant",
   "Konfirmasjonen var i fjor.": "usant~sant",
   "De har en hellig bok.": "usant~sant",
   "De mener at alle er like mye verdt.": "sant~usant",
   "Det var musikk på festen.": "sant~usant"
  },
  "ask|Hvem finner ut hva som er rett, mener humanister?": {
   "": "menneskene selv~en hellig bok/kongen og regjeringen"
  },
  "tf|Les det Magnus forteller. Kryss av.": {
   "Bestemor leste fra Koranen.": "usant~sant",
   "Festen var i kulturhuset.": "sant~usant",
   "De ber ikke til en gud.": "sant~usant",
   "Festen var i en kirke.": "usant~sant",
   "Navnefest er det samme som bursdag.": "usant~sant",
   "Familien snakker om rett og galt.": "sant~usant",
   "En tante leste et dikt.": "sant~usant",
   "En prest leste høyt.": "usant~sant"
  },
  "ask|Hva er humanismen?": {
   "": "et livssyn uten gud~en religion med mange guder/en hellig bok"
  },
  "tf|Les det Ella forteller. Kryss av.": {
   "Navnefesten var om våren.": "sant~usant",
   "Festen var i et tempel.": "usant~sant",
   "Bestefar sier at vi ikke skal tenke selv.": "usant~sant",
   "De stiller mange spørsmål.": "sant~usant",
   "Navnet sto på en tavle.": "sant~usant",
   "De leser høyt fra Bibelen.": "usant~sant",
   "Familien har ingen hellig bok.": "sant~usant",
   "Barnet ble døpt.": "usant~sant"
  },
  "ask|Hva er en humanistisk navnefest?": {
   "": "en feiring av et nytt barn~en dåp i kirka/en bursdag for bestemor"
  },
  "tf|Les det Jonatan forteller. Kryss av.": {
   "De mener at vi har ansvar for hverandre.": "sant~usant",
   "Barna fikk ikke være på festen.": "usant~sant",
   "De tror på mange guder.": "usant~sant",
   "De feirer ingenting.": "usant~sant",
   "Storebror har hatt konfirmasjon.": "sant~usant",
   "De sang på navnefesten.": "sant~usant",
   "Storebror er prest.": "usant~sant",
   "De har ansvar for jorda, mener de.": "sant~usant"
  },
  "tf|Les det Vilja forteller. Kryss av.": {
   "Familien går i moskeen.": "usant~sant",
   "De spør: «Hva tenker du selv?»": "sant~usant",
   "Festen var uten musikk.": "usant~sant",
   "De mener at noen er mer verdt enn andre.": "usant~sant",
   "De har en imam i familien.": "usant~sant",
   "Foreldrene er humanister.": "sant~usant",
   "De går ikke i kirke.": "sant~usant",
   "Det var blomster på festen.": "sant~usant"
  },
  "ask|Hva har du lært? Kryss av.": {
   "Hva er en humanistisk navnefest?": "en feiring av et nytt barn~en dåp i kirka/en bursdag for bestemor",
   "Hvem finner ut hva som er rett, mener humanister?": "menneskene selv~en hellig bok/kongen og regjeringen",
   "Hva er humanismen?": "et livssyn uten gud~en religion med mange guder/en hellig bok"
  },
  "sort|Sammenlign humanisme og kristendom. Kryss av.": {
   "Folk ber til Gud.": "bare kristendom~begge",
   "Barnet blir døpt med vann.": "bare kristendom~begge",
   "Folk synger når de feirer.": "begge~bare kristendom",
   "Det er viktig å hjelpe andre.": "begge~bare kristendom",
   "Bibelen er en hellig bok.": "bare kristendom~begge",
   "Ungdom kan ha konfirmasjon.": "begge~bare kristendom"
  },
  "tf|Hva vet du om humanismen? Sant eller usant?": {
   "Et livssyn kan være uten gud.": "sant~usant",
   "Humanister holder også gravferd.": "sant~usant",
   "Alle i Norge er humanister.": "usant~sant",
   "Human-Etisk Forbund holder konfirmasjon.": "sant~usant",
   "Humanister har en egen gud.": "usant~sant",
   "Humanister kan ikke feire noe.": "usant~sant",
   "En humanist kan være venn med en som er kristen.": "sant~usant",
   "Et livssyn er bare for voksne.": "usant~sant"
  }
 },
 "G3-861": {
  "match|Hva kan kilden fortelle? Trekk en strek.": {
   "statistikk": "hvor mange som er med i en religion",
   "et slitt bønneteppe": "at noen har bedt på det mange ganger",
   "bilder fra et tempel": "hvordan rommet ser ut",
   "Bibelen": "fortellingene som er hellige for kristne",
   "en samtale med en muslim": "hva én person tror og gjør"
  },
  "tf|Sant eller usant? Kryss av.": {
   "To kilder gir ikke alltid samme svar.": "sant~usant",
   "Én person kan ikke snakke for alle i en religion.": "sant~usant",
   "En gjenstand kan også være en kilde.": "sant~usant",
   "En tegnefilm er en god kilde om religion.": "usant~sant",
   "Vi spør hvem som har laget kilden.": "sant~usant",
   "Én kilde er nok når den er lang.": "usant~sant",
   "Et leksikon gir en kort oversikt.": "sant~usant",
   "Vi kan vite hva noen tror ved å se på klærne.": "usant~sant",
   "Den eldste kilden har rett.": "usant~sant",
   "Alle kristne går i kirka hver søndag.": "usant~sant",
   "En reklame er laget for å lære oss om tro.": "usant~sant",
   "Vi kan bruke en kilde uten å si hvilken.": "usant~sant",
   "Den lengste teksten er sannest.": "usant~sant",
   "Et museum kan være en god kilde.": "sant~usant",
   "Et bilde viser ikke hva folk tenker.": "sant~usant",
   "Et intervju forteller om én person.": "sant~usant"
  },
  "ask|Hvilken kilde passer best? Kryss av.": {
   "Hvor mange i Norge er med i en religion?": "tall fra Statistisk sentralbyrå~det en venn tror/antall kirkeklokker i en film",
   "Hva forteller kristne om at Jesus ble født?": "juleevangeliet i Bibelen~en reklame for julegaver/en værmelding fra desember",
   "Hva spiser familien til Aisha når fasten er over?": "en samtale med Aisha~et norsk atlas/en oppskrift på fårikål",
   "Hvordan ser det ut inne i en synagoge?": "bilder eller et besøk~en telefonkatalog/en bok om dinosaurer",
   "Hvor mange kirker er det i kommunen?": "nettsiden til kommunen~et bilde av en katedral i Italia/en sang om jul"
  },
  "ask|Du vil vite når id er i år. Hva er best?": {
   "": "en kalender for i år~en roman om id/et bilde fra 1970"
  },
  "ask|Hva føler en konfirmant når dagen er der?": {
   "": "Spør en som er konfirmert.~Se i en telefonkatalog./Mål høyden på kirka."
  },
  "ask|En video sier at alle hinduer spiser det samme. Hva gjør du?": {
   "": "sjekker en kilde til~deler videoen med hele klassen/tror på den fordi den har musikk"
  }
 },
 "G3-207": {
  "ask|Hvordan begynner dere så alle hører etter?": {
   "": "med et spørsmål eller et bilde~med en lang liste over alle kildene vi har brukt/med den siste setningen"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Når vi mangler et svar, kan vi finne på et.": "usant~sant",
   "Et godt spørsmål gjør det lettere å lete.": "sant~usant",
   "Vi må fortelle hvor vi har funnet svaret.": "sant~usant",
   "Vi ser på klassen når vi forteller.": "sant~usant",
   "Alle i en religion feirer helt likt.": "usant~sant",
   "Vi leser opp en hel side fra skjermen.": "usant~sant",
   "Det holder å lese én nettside.": "usant~sant",
   "Stikkord er noen få ord.": "sant~usant",
   "Vi snakker så fort vi kan.": "usant~sant",
   "Familier feirer den samme høytiden ulikt.": "sant~usant",
   "Vi ber en i klassen svare for religionen sin.": "usant~sant",
   "Et bilde kan hjelpe klassen å forstå.": "sant~usant",
   "Vi må kunne teksten utenat.": "usant~sant",
   "Vi lar være å si hvilke kilder vi har brukt.": "usant~sant",
   "Vi snur ryggen til når vi forteller.": "usant~sant",
   "Vi snakker tydelig og tar pauser.": "sant~usant",
   "Vi sier «mange» når ikke alle gjør det samme.": "sant~usant",
   "Det er lov å si at vi ikke vet svaret.": "sant~usant"
  },
  "ask|To kilder sier hver sin ting. Hva gjør dere?": {
   "": "leter i en kilde til~velger det korteste svaret/hopper over hele spørsmålet"
  },
  "ask|Hva er et godt spørsmål til undersøkelsen?": {
   "": "Hvorfor tenner mange lys til divali?~Er divali fint?/Hvor mange kaker spiste du i går?"
  },
  "ask|Velg det beste. Kryss av.": {
   "Hva er et godt spørsmål til undersøkelsen?": "Hvorfor tenner mange lys til divali?~Er divali fint?/Hvor mange kaker spiste du i går?",
   "Hvordan begynner dere så alle hører etter?": "med et spørsmål eller et bilde~med en lang liste over alle kildene vi har brukt/med den siste setningen",
   "To kilder sier hver sin ting. Hva gjør dere?": "leter i en kilde til~velger det korteste svaret/hopper over hele spørsmålet"
  }
 },
 "G3-710": {
  "match|Hvilken høytid er det? Trekk en strek.": {
   "vesak": "Buddha ble født.",
   "påske": "Mange feirer at Jesus sto opp.",
   "divali": "Lyset vinner over mørket.",
   "id al-fitr": "Fastemåneden ramadan er over.",
   "hanukka": "Et nytt lys blir tent hver kveld i åtte dager."
  },
  "tf|Sant eller usant? Kryss av.": {
   "Lys er viktig i flere høytider.": "sant~usant",
   "Noen familier feirer flere høytider.": "sant~usant",
   "Vi kan ikke feire med naboer som tror noe annet.": "usant~sant",
   "Folk spiser sammen når det er høytid.": "sant~usant",
   "Høytider kan flytte seg fra år til år.": "sant~usant",
   "I Norge er det bare kristne høytider.": "usant~sant",
   "Ikke alle feirer de samme høytidene.": "sant~usant",
   "Ordet høytid betyr at vi er høyt oppe.": "usant~sant",
   "Det er gavene som gjør en dag til en høytid.": "usant~sant",
   "De fleste religioner feirer påske.": "usant~sant"
  },
  "cell|Les tabellen, og svar.": {
   "Hvilken høytid handler om at Jesus sto opp? – svar": "påske",
   "I hvilken høytid vinner lyset over mørket? – svar": "divali",
   "Hvilken religion har divali? – svar": "hinduisme",
   "Hvilken religion har vesak? – svar": "buddhisme",
   "Hvilken høytid hører til islam? – svar": "id al-fitr",
   "Hvilken høytid varer i åtte dager? – svar": "hanukka"
  },
  "ask|Noen feirer ingen religiøse høytider. Hva tenker du?": {
   "": "Det bestemmer de selv.~De må lære det på skolen./De kan ikke få gaver."
  },
  "ask|En i klassen har fri for å feire noe du ikke kjenner. Hva sier du?": {
   "": "«Ha en fin dag! Vil du fortelle om det etterpå?»~«Det er ikke en ordentlig fest.»/«Hvorfor feirer du ikke det samme som jeg?»"
  },
  "ask|To familier feirer jul på hver sin måte. Hvordan kan det være?": {
   "": "Familier har ulike skikker.~Den ene familien har glemt datoen./Den ene familien gjør det feil."
  },
  "cell|Sammenlign påske og id al-fitr.": {
   "religion – påske": "kristendom",
   "religion – id al-fitr": "islam",
   "det mange gjør – påske": "går i kirka og spiser sammen",
   "det mange gjør – id al-fitr": "ber sammen og gir gaver til barn"
  },
  "cell|Sammenlign hanukka og divali.": {
   "religion – hanukka": "jødedom",
   "religion – divali": "hinduisme",
   "det mange gjør – hanukka": "tenner lys og spiser smultboller",
   "det mange gjør – divali": "tenner små oljelamper og deler søtsaker"
  },
  "cell|Sammenlign vesak og påske.": {
   "religion – vesak": "buddhisme",
   "religion – påske": "kristendom",
   "det mange gjør – vesak": "pynter med blomster og går til tempelet",
   "det mange gjør – påske": "går i kirka og spiser sammen"
  },
  "cell|Sammenlign id al-fitr og divali.": {
   "religion – id al-fitr": "islam",
   "religion – divali": "hinduisme",
   "det mange gjør – id al-fitr": "ber sammen og gir gaver til barn",
   "det mange gjør – divali": "tenner små oljelamper og deler søtsaker"
  },
  "cell|Sammenlign hanukka og vesak.": {
   "religion – hanukka": "jødedom",
   "religion – vesak": "buddhisme",
   "det mange gjør – hanukka": "tenner lys og spiser smultboller",
   "det mange gjør – vesak": "pynter med blomster og går til tempelet"
  }
 },
 "G3-095": {
  "ask|Les tekstene. Kryss av.": {
   "Hva bruker presten i dåpen?": "vann~en navnetavle/en sang fra radioen",
   "Hva får barnet på navnefesten?": "en navnetavle~vann på hodet tre ganger/en ny sykkel",
   "Hva hører det muslimske barnet først?": "ord om Gud, hvisket i øret~et langt dikt på en scene/klokkene i et tårn",
   "Hvem sier navnet lavt til det hinduiske barnet?": "en eldre slektning~en politiker/en nabo fra samme gate"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Ikke alle familier har en seremoni.": "sant~usant",
   "Folk møtes for å feire det nye barnet.": "sant~usant",
   "Bare kristne barn får navn.": "usant~sant",
   "Familien ønsker barnet et godt liv.": "sant~usant",
   "Barnet velger navnet selv.": "usant~sant",
   "Navnet blir sagt høyt eller lavt.": "sant~usant",
   "Familier i Norge feirer et nytt barn på samme måte.": "usant~sant",
   "Et barn uten seremoni kan ikke få navn.": "usant~sant"
  },
  "cell|Fyll ut med ord fra tekstene.": {
   "dåp – hvor": "i kirka",
   "dåp – hva": "vann",
   "muslimsk skikk – hvor": "hjemme",
   "muslimsk skikk – hvem": "en voksen",
   "navnefest – hva": "en navnetavle",
   "hinduisk skikk – hvor": "hjemme",
   "hinduisk skikk – hva": "navnet blir sagt lavt",
   "hinduisk skikk – hvem": "en eldre slektning",
   "navnefest – hvem": "en taler",
   "dåp – hvem": "presten og fadderne",
   "muslimsk skikk – hva": "ord i øret",
   "navnefest – hvor": "i et festlokale"
  }
 },
 "G3-096": {
  "match|Hvilket kunstverk er det? Trekk en strek.": {
   "#no3-xportal": "utskåret dør på en stavkirke",
   "#no3-xikon": "ikon: hellig bilde som kristne ber foran",
   "#no3-xsandmandala": "mandala av farget sand, laget av munker",
   "#no3-xstjernemonster": "mønster av stjerner fra en moské"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Et ikon er en tegneserie for barn.": "usant~sant",
   "Alle religioner har den samme kunsten.": "usant~sant",
   "Folk er stolte av kunsten i kirka eller moskeen sin.": "sant~usant",
   "Noen ikoner er flere hundre år gamle.": "sant~usant",
   "En sandmandala kan vare i tusen år.": "usant~sant",
   "Munkene feier bort mandalaen når den er ferdig.": "sant~usant",
   "Kalligrafi er vakker skrift, og vi må øve lenge.": "sant~usant",
   "I en moské kan vi se bilder av Muhammad.": "usant~sant",
   "Stavkirker er bygd av stein.": "usant~sant",
   "Kunst kan hjelpe folk å huske en fortelling.": "sant~usant",
   "Et mønster bygges av de samme formene om igjen.": "sant~usant",
   "Alle stavkirker er bygd av tre.": "sant~usant",
   "Et ikon er laget av sand.": "usant~sant",
   "Et ikon er en bok med sanger.": "usant~sant",
   "Å skrive kalligrafi krever øvelse og tålmodighet.": "sant~usant",
   "Folk kan se på hellig kunst uten å ha samme tro.": "sant~usant",
   "En mandala er alltid svart og hvit.": "usant~sant",
   "Kunst i et hellig hus er laget i vår tid.": "usant~sant"
  },
  "cell|Les tabellen, og svar.": {
   "Hva viser kalligrafien? – svar": "ord fra Koranen",
   "Hva er en mandala laget av? – svar": "farget sand",
   "Hvilken religion hører kalligrafien i tabellen til? – svar": "islam",
   "Hva bruker mange et ikon til? – svar": "å be foran",
   "Hva er døra på stavkirka laget av? – svar": "utskåret tre",
   "Hvilken religion hører mandalaen til? – svar": "buddhisme"
  },
  "ask|Du står foran et ikon i en kirke. Hva gjør du?": {
   "": "står stille og ser, men rører det ikke~tegner på det/snur det for å se baksiden"
  },
  "ask|Hvorfor er det så mye skrift og mønster i moskeer?": {
   "": "Der bruker de ikke bilder av mennesker.~Der har de ikke maling./Der er det forbudt å tegne blomster og blader."
  },
  "ask|Munkene bruker mange dager på en mandala. Hva trenger de mest?": {
   "": "tålmodighet~en rask datamaskin/en stor pensel"
  }
 },
 "G3-043": {
  "tf|Sant eller usant? Kryss av.": {
   "Den yngste sønnen ble prest.": "usant~sant",
   "Lignelsen handler om å tilgi.": "sant~usant",
   "Jesus fortalte denne lignelsen.": "sant~usant",
   "Den eldste sønnen synes det er urettferdig.": "sant~usant",
   "Den eldste sønnen dro sammen med broren.": "usant~sant",
   "Lignelsen handler om en konge.": "usant~sant",
   "Faren gir festen for den eldste sønnen.": "usant~sant",
   "Den yngste sønnen ville hjem da han var sulten.": "sant~usant",
   "Den yngste sønnen vil si unnskyld.": "sant~usant",
   "Faren hadde ti sønner.": "usant~sant",
   "Den eldste sønnen gjeter griser i et annet land.": "usant~sant",
   "Den yngste sønnen gikk hjem igjen av seg selv.": "sant~usant",
   "Den eldste sønnen brukte opp pengene sine.": "usant~sant",
   "Moren er den som får fest.": "usant~sant",
   "Den eldste sønnen ble hjemme hos faren.": "sant~usant",
   "Lignelsen står i Bibelen.": "sant~usant"
  },
  "cell|Hvordan har de det? Velg": {
   "Den eldste sønnen hører musikk og dans. – følelse": "sint",
   "Den yngste sønnen skal si unnskyld. – følelse": "nervøs",
   "Den yngste sønnen har ikke mat. – følelse": "sulten",
   "Faren ser sønnen komme. – følelse": "glad"
  },
  "ask|Hva betyr lignelsen? Kryss av.": {
   "Hva er en lignelse?": "en fortelling med en tanke bak~en liste over regler som alle må følge/en sang om jul",
   "Hva forstår kristne av lignelsen?": "Gud tilgir den som angrer.~Den som gjør noe galt, blir aldri tilgitt./Gud liker bare den som er flink.",
   "Hva synes den eldste broren er urettferdig?": "at han aldri har fått fest~at han må høre på musikk/at han ikke får passe griser"
  },
  "ask|Hvem er faren et bilde på, for kristne?": {
   "": "Gud~en rik konge i Norge/den eldste broren"
  },
  "ask|Hva angrer den yngste sønnen på?": {
   "": "at han dro og brukte alt~at han kom hjem/at han spiste mat"
  },
  "ask|Hva gjør faren når han ser sønnen?": {
   "": "løper mot ham~går inn/låser døra"
  }
 },
 "G3-097": {
  "tf|Sant eller usant? Kryss av.": {
   "Sagaene om Olav ble skrevet lenge etter at han døde.": "sant~usant",
   "Norge ble kristent på én dag.": "usant~sant",
   "En pilegrim er en som bygger skip.": "usant~sant",
   "Nidarosdomen ligger i Trondheim.": "sant~usant",
   "Nidaros er det gamle navnet på Trondheim.": "sant~usant",
   "Kristendommen kom til Norge litt etter litt.": "sant~usant",
   "Nidarosdomen er bygd av tre.": "usant~sant",
   "Riksvåpenet til Norge har en løve med øks.": "sant~usant",
   "Stiklestad ligger i Danmark.": "usant~sant",
   "En konge kan ikke bli helgen.": "usant~sant"
  },
  "sort|Historie eller legende? Kryss av.": {
   "Folk bygde kirker av tre i Norge.": "historie~legende",
   "En blind mann fikk synet tilbake på grunn av blodet til Olav.": "legende~historie",
   "En kilde sprang fram der Olav ble gravlagt.": "legende~historie",
   "Håret til Olav vokste etter at han var død.": "legende~historie",
   "Snorre skrev om Olav på 1200-tallet.": "historie~legende",
   "Olav var konge i Norge.": "historie~legende",
   "Kista til Olav kom opp av jorda av seg selv.": "legende~historie",
   "Brød som ble bakt på olsok, ble til stein.": "legende~historie",
   "Folk bygde klostre i Norge.": "historie~legende",
   "Olav var konge for tusen år siden.": "historie~legende",
   "Et troll falt fra taket på Nidarosdomen da Olav ropte.": "legende~historie",
   "Folk går fortsatt på pilegrimsleia til Trondheim.": "historie~legende"
  },
  "ask|Hva gjør en pilegrim?": {
   "": "går til et hellig sted~samler på sverd/bygger kirker"
  },
  "ask|Var alle enige om å bli kristne?": {
   "": "nei~ja, alle ble enige på én kveld/ja, for ingen hadde trodd på noe før"
  },
  "ask|Hvorfor kan vi ikke vite alt om Olav?": {
   "": "Det ble skrevet ned lenge etter.~Han fortalte aldri noe til folk om livet sitt./Alle bøkene er borte."
  }
 },
 "G2-031": {
  "tf|Sant eller usant? Kryss av.": {
   "Barn trenger ikke å faste.": "sant~usant",
   "Muhammad skrev Bibelen.": "usant~sant",
   "Mekka er en viktig by i islam.": "sant~usant",
   "Mange muslimer lærer deler av Koranen utenat.": "sant~usant",
   "Koranen er hellig for muslimer.": "sant~usant",
   "Muslimer ber én gang i året.": "usant~sant",
   "De som faster, kan spise midt på dagen.": "usant~sant",
   "Alle muslimer tror at det finnes én Gud.": "sant~usant",
   "Alle muslimer bor i Mekka.": "usant~sant",
   "Også syke mennesker skal faste.": "usant~sant",
   "Id er en stor fest i islam.": "sant~usant",
   "Mange muslimer hilser med ordet salam.": "sant~usant",
   "Ramadan varer i én uke.": "usant~sant",
   "En muslim skal reise til Mekka tre ganger.": "usant~sant"
  },
  "match|De fem søylene i islam. Trekk en strek.": {
   "reisen": "å dra til Mekka én gang hvis man kan",
   "fasten": "å ikke spise og drikke mens det er lyst en hel måned",
   "trosbekjennelsen": "å si at det finnes én Gud",
   "gaven": "å gi penger til dem som har lite",
   "bønnen": "å be fem ganger om dagen"
  },
  "ask|Hva heter fastemåneden?": {
   "": "ramadan~advent/olsok"
  },
  "ask|Hvordan viser vi respekt når vi lærer om Muhammad?": {
   "": "Vi lar være å tegne ham.~Vi ler av fortellingen./Vi lar være å si navnet på byen."
  },
  "ask|Hvor var Muhammad da engelen kom?": {
   "": "i en hule~på et skip/på et marked"
  },
  "match|Hvilken av de fem søylene er det? Trekk en strek.": {
   "Fatima legger ut teppet vendt mot Mekka.": "bønnen",
   "Bestemor har spart i mange år for å se Kaba.": "reisen",
   "Omar sender penger til en familie som sulter.": "gaven",
   "Hana venter med å spise til det blir mørkt.": "fasten",
   "Yusuf sier høyt at han tror på Gud.": "trosbekjennelsen"
  },
  "ask|Hva betyr Allah?": {
   "": "Gud~den hellige boka/byen der Muhammad bodde"
  },
  "ask|Hvilket språk ble Koranen først skrevet på?": {
   "": "arabisk~norsk/latin"
  },
  "ask|Hvem trenger ikke å faste?": {
   "": "den som er syk~den som er rik/den som er lat"
  }
 },
 "G3-098": {
  "tf|Sant eller usant? Kryss av.": {
   "Buddha levde i Japan.": "usant~sant",
   "Siddhartha var prins.": "sant~usant",
   "Buddhister vil ikke skade noen.": "sant~usant",
   "Siddhartha ble konge etter faren sin.": "usant~sant",
   "Han fant svaret i en gammel bok.": "usant~sant",
   "Buddhister tror at ingenting forandrer seg.": "usant~sant",
   "Det bor buddhister over hele verden.": "sant~usant",
   "Buddha skrev Bibelen.": "usant~sant",
   "Buddha var en lærer.": "sant~usant",
   "Buddha levde for omtrent 2500 år siden.": "sant~usant"
  },
  "ask|Hvordan var munken i fortellingen?": {
   "": "rolig og fornøyd~sint og sliten/redd og sulten"
  },
  "ask|Hva betyr navnet Buddha?": {
   "": "den oppvåknede~den rike/den sovende"
  },
  "ask|Hva lærer buddhister av fortellingen?": {
   "": "Alt forandrer seg.~Alle bør bo i et palass./Det er best å være rik."
  },
  "ask|Hva vil buddhister prøve å gjøre?": {
   "": "ikke skade noe som lever~eie så mye som mulig/aldri sitte stille"
  },
  "ask|Hva betyr fortellingen? Kryss av.": {
   "Hva ville Siddhartha finne ut?": "hvordan folk kan ha det godt~hvordan han kunne bli den rikeste/hvor det er gull",
   "Et insekt har kommet inn i huset. Hva vil mange buddhister gjøre?": "slippe det ut~la katten få leke med det/fange det og ha det i en boks",
   "Hvorfor er lotusblomsten et symbol for buddhister?": "Den vokser opp av gjørma og er ren.~Den blomstrer bare én gang på hundre år./Den lukter som mat.",
   "Hvorfor sitter mange buddhister stille en stund hver dag?": "for å få ro i tankene~for å få lov til å spise middag/for å se hvem som holder ut lengst"
  }
 },
 "G3-612": {
  "match|Hvilket ord passer best? Trekk en strek.": {
   "Ole holder døra for en med barnevogn.": "hjelpsom",
   "Sunniva gir tilbake vekslepenger hun fikk for mye.": "ærlig",
   "Jon spør om hjelp, selv om han synes det er flaut.": "modig",
   "Kasper trekker lodd om hvem som får sitte ved vinduet.": "rettferdig",
   "Mats deler kaka så alle får like store biter.": "rettferdig",
   "Kaya sier selv at ballen var ute.": "ærlig",
   "Mille går bort til de store og ber dem slutte.": "modig",
   "Sana viser den nye eleven hvor alt er.": "hjelpsom",
   "Nora bærer posen til naboen som går med krykker.": "hjelpsom",
   "Vera teller med sin egen feil når hun retter.": "ærlig",
   "Lin lar alle på laget få spille like lenge.": "rettferdig",
   "Hassan prøver å svømme igjen etter at han fikk vann i nesa.": "modig",
   "Lotte sier: «Stopp, dette er mobbing.»": "modig",
   "Isak finner femti kroner på gulvet og spør hvem som eier dem.": "ærlig",
   "Bilal forklarer et vanskelig regnestykke en gang til.": "hjelpsom",
   "Elias lar begge fortelle før han sier hva han mener.": "rettferdig",
   "Imran holder sitt første foredrag med skjelvende knær.": "modig",
   "Frøya plukker opp fargene Gustav mistet.": "hjelpsom",
   "Tom finner hundre kroner i skolegården og leverer dem til læreren.": "ærlig",
   "Aida lar den som ikke har prøvd, få første tur.": "rettferdig"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Barn kan ikke være modige.": "usant~sant",
   "Vi er hjelpsomme bare når vi får noe igjen.": "usant~sant",
   "Vi kan gjøre noe galt og rette det opp etterpå.": "sant~usant",
   "Rettferdig er at jeg får mest.": "usant~sant",
   "Å jukse er ærlig når læreren er ute.": "usant~sant",
   "Vi kan være redde og modige på samme tid.": "sant~usant",
   "Det er noen ganger vanskelig å være ærlig.": "sant~usant",
   "Modig er det samme som sterk.": "usant~sant",
   "Rettferdig er ikke alltid å gi alle det samme.": "sant~usant",
   "Et vennlig ord er også hjelp.": "sant~usant"
  },
  "cell|Hvilket ord passer best? Velg": {
   "Ine sier som det er: Hun har ikke lest leksa. – ordet": "ærlig",
   "Hedda gir alle like lang tid på huska. – ordet": "rettferdig",
   "Julie holder stigen for pappa. – ordet": "hjelpsom",
   "Marte sier «la henne være i fred» til tre store elever. – ordet": "modig",
   "Rashid leverer mobilen han fant i garderoben. – ordet": "ærlig",
   "Anna teller bollene så alle får like mange. – ordet": "rettferdig",
   "Adam sover borte for første gang, selv om han gruer seg. – ordet": "modig",
   "Samir følger en turist til stasjonen. – ordet": "hjelpsom",
   "Jakob lager en liste så alle får være ordenselev. – ordet": "rettferdig",
   "Linh rekker opp hånden selv om stemmen skjelver. – ordet": "modig",
   "Eline sier at ideen var vennens, ikke hennes. – ordet": "ærlig",
   "Tobias måker snø for en eldre nabo. – ordet": "hjelpsom",
   "Siri hopper fra den lave kanten selv om magen kiler. – ordet": "modig",
   "Aisha leter fram brillene til morfar. – ordet": "hjelpsom",
   "Johan retter prisen da kassa tar for lite betalt. – ordet": "ærlig",
   "Zara lar lagene bytte banehalvdel i pausen. – ordet": "rettferdig",
   "Omid synger alene på scenen for første gang. – ordet": "modig",
   "Henrik leser skiltet for en som ikke har lært det ennå. – ordet": "hjelpsom",
   "Mikkel og broren velger film annenhver gang. – ordet": "rettferdig",
   "Petter sier fra at han fikk ett poeng for mye. – ordet": "ærlig"
  },
  "ask|Den ene har gips på armen. Dere skal dele ut arbeid. Hva er rettferdig?": {
   "": "at alle gjør noe de klarer~at alle bærer akkurat like tungt/at bare én gjør alt"
  },
  "ask|Du har revet i stykker boka til en venn uten å ville det. Hva er ærlig?": {
   "": "å fortelle det og hjelpe til med å lime~å legge boka stille tilbake/å si at den var ødelagt fra før"
  },
  "ask|Du vinner fordi den andre telte feil. Hva er ærlig?": {
   "": "å si at det ble en feil~å ikke si noe, for jeg har jo vunnet/å si at han bør lære å telle"
  },
  "ask|Noen sprer et rykte om Ada som ikke er sant. Du vet sannheten. Hva er modig?": {
   "": "å si hva som er sant~å fortelle ryktet videre så det blir glemt fortere/å vente til noen andre sier det"
  },
  "ask|Kampen er tapt fordi du bommet. En på laget spør hva som skjedde. Hva er ærlig?": {
   "": "«Jeg bommet.»~«Ballen var nok for hard i dag.»/«Det var keeperens feil, ikke min.»"
  },
  "ask|Fem barn skal dele to husker. Hva er rettferdig?": {
   "": "å bytte på, så alle får prøve~at de eldste får huske/at den raskeste velger"
  }
 },
 "G3-044": {
  "match|Hvilken grunn passer til valget? Trekk en strek.": {
   "velge Noor": "Hun får sjelden være med og kan få nye venner.",
   "velge Ada": "Hun er vennen min og har ventet på plassen.",
   "gå videre": "Mange har gledet seg, og de som fryser, kan låne en genser.",
   "snu": "De som fryser, må få varme, og toppen står der neste år.",
   "si noe hyggelig": "Jeg vil ikke såre ham, og håret vokser ut igjen.",
   "si det du mener": "Han spurte, og jeg vil være ærlig.",
   "gå i bursdagen": "Den er bare i dag, og det andre kan jeg gjøre på søndag.",
   "dra til bestemor": "Jeg har lovet det, og hun gleder seg.",
   "ikke si det": "Hun angrer, og vi kan ordne opp selv.",
   "si det til pappa": "Han bør vite det og kan hjelpe henne å passe på."
  },
  "tf|Sant eller usant? Kryss av.": {
   "Venner kan ikke være uenige.": "usant~sant",
   "Den eldste skal alltid velge for de andre.": "usant~sant",
   "Den som svarer raskest, har rett.": "usant~sant",
   "Vi kan ombestemme oss når vi hører en god grunn.": "sant~usant",
   "Vi trenger ikke å tenke på andre når vi velger.": "usant~sant",
   "To venner kan velge ulikt.": "sant~usant",
   "Et dilemma har ikke alltid ett riktig svar.": "sant~usant",
   "En grunn forklarer hvorfor.": "sant~usant"
  },
  "sort|Må du fortelle dette til en voksen? Kryss av.": {
   "En venn har vondt i magen hver dag og tør ikke si det.": "ja~nei",
   "En venn har kjøpt gave til bestefar.": "nei~ja",
   "En venn er forelsket i en i klassen.": "nei~ja",
   "En voksen på nettet vil møte en venn alene.": "ja~nei",
   "En venn øver på en sang til festen.": "nei~ja",
   "En venn skal overraske mamma med frokost.": "nei~ja",
   "En venn blir slått hjemme.": "ja~nei",
   "Noen truer en venn med juling.": "ja~nei"
  }
 },
 "G3-100": {
  "match|Hva betyr ordet? Trekk en strek.": {
   "menneskeverd": "Ingen er viktigere enn andre.",
   "toleranse": "Du får lov til å tenke og leve annerledes enn jeg.",
   "respekt": "Jeg lytter til deg og er høflig."
  },
  "sort|Viser de respekt? Kryss av.": {
   "Klassen øver på å si navnet til den nye riktig.": "ja~nei",
   "En elev himler med øynene når andre leser høyt.": "nei~ja",
   "Ada er uenig og sier det rolig.": "ja~nei",
   "Gruppa hermer etter måten en gutt går på.": "nei~ja",
   "Yngve venter til en som stammer, har snakket ferdig.": "ja~nei",
   "Noen ler av et navn de ikke kan si.": "nei~ja",
   "Laget finner en regel så en i rullestol kan være med.": "ja~nei",
   "Mira spør en venn hva han feirer, og hører etter.": "ja~nei",
   "Noen sier at en med den troen ikke får leke.": "nei~ja",
   "Noen tar bilde av lua til en jente og ler.": "nei~ja",
   "Jonas spør om lov før han tar på hodeplagget til Hawa.": "ja~nei",
   "Noen sier at eldre folk ikke trenger å bli spurt.": "nei~ja",
   "Klassen venter til Lin har funnet ordet.": "ja~nei",
   "To venner tror på hver sin ting og leker sammen.": "ja~nei",
   "En gruppe flytter seg når Amir setter seg.": "nei~ja",
   "Noen peker på hørselsapparatet til Eva og hvisker.": "nei~ja",
   "Noen gjør narr av maten i matboksen til Yuki.": "nei~ja",
   "Selma hører på hele forslaget før hun svarer.": "ja~nei",
   "En elev sier at stemmen til Nils ikke teller.": "nei~ja",
   "Trym sier unnskyld når han har sagt navnet feil.": "ja~nei"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Vi kan øve på å vise respekt.": "sant~usant",
   "Det er lov å tro på noe annet enn vennene sine.": "sant~usant",
   "Respekt er å alltid være enig.": "usant~sant",
   "Et menneske mister aldri menneskeverdet sitt.": "sant~usant",
   "Respekt er noe vi kan kjøpe.": "usant~sant",
   "Den som er rik, er mer verdt.": "usant~sant",
   "Toleranse gjelder begge veier.": "sant~usant",
   "Toleranse er å la noen bli mobbet.": "usant~sant",
   "Ord kan både såre og trøste.": "sant~usant",
   "Barn fortjener mindre respekt enn voksne.": "usant~sant"
  },
  "ask|En venn ber en stille bønn før maten. Hva gjør du?": {
   "": "venter litt og er stille~ler så de andre hører det/spiser maten hans"
  },
  "ask|Du er uenig med en i gruppa. Hva viser respekt?": {
   "": "å spørre hvorfor han mener det~å avbryte ham før han er ferdig/å himle med øynene"
  },
  "ask|Noen sier noe stygt om en annens hudfarge. Hva gjør du?": {
   "": "sier at det ikke er greit~later som ingenting/ler med"
  }
 },
 "G3-789": {
  "ask|Hva er viktig for Berit i butikken?": {
   "": "plass til biler~et sted for sport/ro om kvelden"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Den som roper høyest, har rett.": "usant~sant",
   "Vi kan spørre hvorfor noe er viktig.": "sant~usant",
   "Når jeg forstår deg, må jeg være enig med deg.": "usant~sant",
   "Forslaget blir bedre når alle blir hørt.": "sant~usant",
   "I et kompromiss gir alle litt.": "sant~usant",
   "Når to er uenige, lyver en av dem.": "usant~sant",
   "Barn bør ikke mene noe om stedet der de bor.": "usant~sant",
   "To mennesker kan være uenige og begge ha gode grunner.": "sant~usant"
  },
  "ask|Hva er viktig for Lina?": {
   "": "et sted for sport~plass til biler/natur"
  },
  "ask|Hva er viktig for en dame i tredje etasje?": {
   "": "ro om kvelden~et sted å treffes/plass til å selge"
  },
  "ask|Hva er viktig for en mor?": {
   "": "trygg vei~et sted å leke/natur"
  },
  "ask|Hva er viktig for Sara?": {
   "": "et sted å bade~plass til båten/at det er rent"
  },
  "ask|Hva er viktig for en lærer?": {
   "": "trygg vei~et sted for sport/plass til biler"
  },
  "ask|Hva er viktig for fuglevennen Gro?": {
   "": "natur~et sted å leke/at det er rent"
  },
  "ask|Hva er viktig for Karim i nabohuset?": {
   "": "ro om kvelden~et sted for sport/plass til biler"
  },
  "ask|Hva er viktig for Hawa?": {
   "": "et sted å treffes~plass til å selge/ro om kvelden"
  },
  "ask|Hva er viktig for en nabo?": {
   "": "at det er rent~et sted å bade/plass til båten"
  },
  "ask|Hva er viktig for en far med tvillinger?": {
   "": "trygg vei~et sted for sport/plass til biler"
  },
  "ask|Hva er viktig for Per med blomsterbod?": {
   "": "plass til å selge~et sted å treffes/ro om kvelden"
  },
  "ask|Hva er viktig for vaktmesteren?": {
   "": "at det er rent~et sted å leke/natur"
  },
  "ask|Hva er viktig for badevakta?": {
   "": "at ingen blir skadet~et sted å bade/plass til båten"
  },
  "ask|Hva er viktig for fiskeren Arne?": {
   "": "plass til båten~et sted å bade/at det er rent"
  },
  "ask|Hva er viktig for Noah?": {
   "": "et sted for sport~plass til biler/ro om kvelden"
  },
  "ask|Hva er viktig for Ola?": {
   "": "et sted å leke~natur/at det er rent"
  },
  "ask|Hva er viktig for tannlegen?": {
   "": "plass til biler~et sted for sport/natur"
  },
  "ask|Hva er viktig for bestefar Henrik?": {
   "": "natur~et sted for sport/plass til biler"
  },
  "ask|Hva er viktig for en syklist?": {
   "": "trygg vei~et sted å treffes/plass til å selge"
  },
  "cell|Hva er viktig for hver av dem? Skriv kort.": {
   "Lina – viktig for dem": "et sted for sport",
   "Tannlegen – viktig for dem": "plass til biler",
   "Bestefar Henrik – viktig for dem": "natur",
   "En lærer – viktig for dem": "trygg vei",
   "Hawa – viktig for dem": "et sted å treffes",
   "Per med blomsterbod – viktig for dem": "plass til å selge",
   "En dame i tredje etasje – viktig for dem": "ro om kvelden",
   "En syklist – viktig for dem": "trygg vei",
   "Ola – viktig for dem": "et sted å leke",
   "Fuglevennen Gro – viktig for dem": "natur",
   "Vaktmesteren – viktig for dem": "at det er rent",
   "En mor – viktig for dem": "trygg vei",
   "Sara – viktig for dem": "et sted å bade",
   "Fiskeren Arne – viktig for dem": "plass til båten",
   "En nabo – viktig for dem": "at det er rent",
   "Badevakta – viktig for dem": "at ingen blir skadet",
   "Noah – viktig for dem": "et sted for sport",
   "Berit i butikken – viktig for dem": "plass til biler",
   "Karim i nabohuset – viktig for dem": "ro om kvelden",
   "En far med tvillinger – viktig for dem": "trygg vei"
  },
  "ask|Du forstår ikke meningen til en annen. Hva spør du om?": {
   "": "«Hvorfor er det viktig for deg?»~«Hvorfor er du alltid så vanskelig?»/«Kan du slutte å snakke?»"
  },
  "ask|Dere er fortsatt uenige etter en lang prat. Hva kan dere gjøre?": {
   "": "prøve et forslag en stund~slutte å hilse på hverandre/la den eldste avgjøre alt"
  },
  "ask|Hva er en god grunn?": {
   "": "«Da kan små barn leke trygt.»~«Jeg sa det først.»/«Vennen min er enig.»"
  }
 }
};
const SEQ = {
 "G3-887": [
  [
   "Sett deg ned.",
   "Len hodet litt framover.",
   "Klem på den myke delen av nesa.",
   "Slipp forsiktig etter femten minutter."
  ],
  [
   "Vask hendene dine.",
   "Skyll såret med vann.",
   "Tørk forsiktig rundt såret.",
   "Sett på et plaster."
  ],
  [
   "Trekk hånden bort fra varmen.",
   "Gå til vasken, og rop på en voksen.",
   "Skyll med lunkent vann i tjue minutter.",
   "Vis hånden til den voksne igjen etterpå."
  ],
  [
   "Spør hvordan det går.",
   "Hent en voksen.",
   "Den voksne finner noe kaldt å holde mot kulen.",
   "Fortell hjemme hva som skjedde."
  ]
 ],
 "G3-087": [
  [
   "En eggcelle og en sædcelle smelter sammen.",
   "Cellen deler seg til en liten klump av celler.",
   "Fosteret får ansikt, fingre og tær.",
   "Fosteret er blitt så stort at det er trangt i livmoren.",
   "Babyen blir født og puster selv."
  ]
 ],
 "G3-886": [
  [
   "Du trekker ned i do.",
   "Vannet renner i røret under huset.",
   "Det kommer til det store røret under gata.",
   "Vannet blir renset i renseanlegget.",
   "Det rene vannet renner ut i fjorden eller elva."
  ]
 ],
 "G3-089": [
  [
   "Regn og snø faller på fjellet.",
   "Vannet samler seg i magasinet.",
   "Vannet renner ned og får turbinen til å snurre.",
   "Generatoren lager strøm."
  ],
  [
   "Vannet samler seg i magasinet.",
   "Vannet renner ned og får turbinen til å snurre.",
   "Generatoren lager strøm.",
   "Strømmen går i ledninger og får lampa til å lyse."
  ],
  [
   "Regn og snø faller på fjellet.",
   "Vannet samler seg i magasinet.",
   "Vannet renner ned og får turbinen til å snurre.",
   "Generatoren lager strøm.",
   "Strømmen går i ledninger og får lampa til å lyse."
  ],
  [
   "Sola skinner på graset.",
   "Graset vokser.",
   "Kua spiser graset.",
   "Kua gir melk.",
   "Barnet drikker melka og kan løpe."
  ],
  [
   "Sola skinner på åkeren.",
   "Kornet vokser og blir modent.",
   "Kornet blir malt til mel.",
   "Bakeren baker brød av melet.",
   "Barnet spiser brødet og kan sykle."
  ],
  [
   "Sola skinner på potetåkeren.",
   "Potetplanten vokser og lager knoller.",
   "Bonden tar opp potetene.",
   "Potetene blir kokt.",
   "Barnet spiser potetene og kan danse."
  ],
  [
   "Sola skinner på epletreet.",
   "Det kommer blomster, og så epler.",
   "Eplene blir plukket.",
   "Eplene blir presset til saft.",
   "Barnet drikker safta og kan klatre."
  ],
  [
   "Sola skinner på havet.",
   "Små alger vokser i vannet.",
   "Små dyr spiser algene.",
   "Fisken spiser de små dyra.",
   "Barnet spiser fisken og kan svømme."
  ]
 ],
 "G3-428": [
  [
   "Tommelen trykker på armen.",
   "Armen dreier tannhjulene.",
   "Tannhjulene får en liten kule til å slå.",
   "Kula treffer skåla, og det ringer."
  ],
  [
   "Du skyver på bryteren.",
   "Kretsen blir hel.",
   "Strømmen går fra batteriet til pæra.",
   "Pæra lyser."
  ],
  [
   "Du klemmer bakendene sammen.",
   "Klypa åpner seg foran.",
   "Du setter den over genseren.",
   "Du slipper, og fjæra holder genseren fast."
  ],
  [
   "Foten trår på pedalen.",
   "Pedalen dreier det store tannhjulet.",
   "Kjedet drar det lille tannhjulet bak rundt.",
   "Bakhjulet snurrer, og sykkelen går framover."
  ],
  [
   "Du trykker på knappen.",
   "Knappen skyver røret med blekk framover.",
   "Spissen kommer ut av hullet.",
   "Kula i spissen legger blekk på arket."
  ]
 ],
 "G3-222": [
  [
   "Døra låses.",
   "Vannet renner inn til klærne og såpa.",
   "Trommelen snurrer og vasker.",
   "Klærne blir skylt i rent vann.",
   "Trommelen snurrer fort og presser ut vannet."
  ],
  [
   "Du trykker på knappen utenfor.",
   "Heisen kommer til etasjen din.",
   "Døra går opp, og du går inn.",
   "Du velger etasje.",
   "Heisen kjører dit."
  ],
  [
   "Du setter inn tallerkenene og lukker døra.",
   "Maskinen fylles med vann.",
   "Vannet blir varmt og spruter på tallerkenene.",
   "Det skitne vannet pumpes ut.",
   "Tallerkenene tørker."
  ],
  [
   "Du trykker på knappen.",
   "Bilene får gult lys.",
   "Bilene får rødt lys og stopper.",
   "Den grønne mannen lyser.",
   "Du går over veien."
  ],
  [
   "Klokka er åtte, og roboten starter.",
   "Den kjører ut fra ladestasjonen.",
   "Den suger opp støv på gulvet.",
   "Batteriet er snart tomt.",
   "Den kjører tilbake og lader."
  ]
 ],
 "G3-209": [
  [
   "Du putter flaska inn i hullet.",
   "Automaten leser strekkoden.",
   "Flaska blir sortert og klemt flat.",
   "Du trykker på knappen for pantelapp.",
   "Automaten skriver ut lappen."
  ]
 ],
 "G3-869": [
  [
   "Bonden legger settepoteten i jorda om våren.",
   "Spirene kommer opp av jorda.",
   "Planten får blader og blomster.",
   "Nye knoller vokser under jorda.",
   "Bonden tar opp potetene om høsten."
  ]
 ],
 "G3-610": [
  [
   "Begge blir rolige.",
   "Begge forteller hvordan de har det.",
   "Dere finner på flere løsninger.",
   "Dere velger en løsning begge liker.",
   "Neste dag spør dere om det gikk bra."
  ]
 ],
 "G3-231": [
  [
   "Isen dekker alt. #istiden-1",
   "Isen smelter. #istiden-2",
   "Stein og grus ligger igjen. #istiden-3",
   "Skogen vokser. #istiden-4"
  ],
  [
   "Norge ligger under tykk is.",
   "Det blir varmere, og isen smelter.",
   "Mose, busker og rein kommer.",
   "De første menneskene kommer.",
   "Folk begynner å dyrke jorda."
  ]
 ],
 "G3-232": [
  [
   "9500 f.Kr.: De første menneskene kommer til Norge.",
   "4000 f.Kr.: Noen begynner å dyrke korn.",
   "1800 f.Kr.: Folk får ting av bronse.",
   "834: Osebergskipet blir gravlagt.",
   "1814: Norge får Grunnloven."
  ]
 ],
 "G3-626": [
  [
   "Bære vann fra brønnen.",
   "Varme vannet over ilden.",
   "Skrubbe klærne med såpe.",
   "Skylle såpa ut i kaldt vann.",
   "Henge klærne på snora."
  ]
 ],
 "G3-093": [
  [
   "Norge er i union med Danmark.",
   "Danmark må gi fra seg Norge.",
   "112 menn møtes på Eidsvoll.",
   "Grunnloven er ferdig 17. mai."
  ],
  [
   "Norge er i union med Danmark.",
   "112 menn møtes på Eidsvoll.",
   "Grunnloven er ferdig 17. mai.",
   "Norge går i union med Sverige."
  ],
  [
   "Danmark må gi fra seg Norge.",
   "112 menn møtes på Eidsvoll.",
   "Grunnloven er ferdig 17. mai.",
   "Norge går i union med Sverige."
  ],
  [
   "Norge er i union med Danmark.",
   "Danmark må gi fra seg Norge.",
   "112 menn møtes på Eidsvoll.",
   "Grunnloven er ferdig 17. mai.",
   "Norge går i union med Sverige."
  ]
 ],
 "G3-415": [
  [
   "Elevrådet får en idé.",
   "Elevrådet skriver til kommunen.",
   "Politikerne snakker om forslaget i et møte.",
   "Kommunestyret stemmer."
  ],
  [
   "Elevrådet får en idé.",
   "Elevrådet skriver til kommunen.",
   "Politikerne snakker om forslaget i et møte.",
   "Kommunestyret stemmer.",
   "Arbeidet begynner."
  ]
 ],
 "G3-709": [
  [
   "Kandidatene forteller hva de vil gjøre.",
   "Alle får en stemmeseddel.",
   "Hver elev krysser av alene.",
   "Stemmene blir talt.",
   "Resultatet blir lest opp."
  ]
 ],
 "G3-038": [
  [
   "Pappa får lønn for arbeidet sitt.",
   "En del av lønna blir betalt i skatt.",
   "Kommunen får penger fra skatten.",
   "Kommunen betaler lærerne på skolen."
  ]
 ],
 "G3-202": [
  [
   "Bonden plukker bomullen.",
   "En maskin spinner tråd av den.",
   "Tråden blir til stoff.",
   "Stoffet får farge.",
   "Noen syr stoffet sammen til en skjorte.",
   "Et skip frakter skjorta til Europa."
  ]
 ],
 "G3-228": [
  [
   "Vi finner et problem på skolen.",
   "Vi måler hvordan det er nå.",
   "Vi lager en plan og deler oppgaver.",
   "Vi følger planen i fire uker.",
   "Vi måler igjen og sammenligner."
  ]
 ],
 "G3-207": [
  [
   "Velg en høytid, og lag et spørsmål.",
   "Let etter svar i to kilder.",
   "Skriv stikkord på et kort.",
   "Øv på å fortelle høyt.",
   "Fortell det til klassen."
  ]
 ],
 "G3-043": [
  [
   "Sønnen drar. #bibel-sonen-1",
   "Han bruker opp pengene. #bibel-sonen-2",
   "Han passer griser. #bibel-sonen-3",
   "Faren tar imot ham. #bibel-sonen-4"
  ]
 ],
 "G3-097": [
  [
   "De fleste i Norge tror på Odin, Tor og andre guder.",
   "Olav dør på Stiklestad i 1030.",
   "Pilegrimer går til graven hans i Nidaros.",
   "I vår tid er det olsok hver sommer."
  ],
  [
   "De fleste i Norge tror på Odin, Tor og andre guder.",
   "Olav blir døpt.",
   "Olav dør på Stiklestad i 1030.",
   "I vår tid er det olsok hver sommer."
  ],
  [
   "De fleste i Norge tror på Odin, Tor og andre guder.",
   "Olav blir døpt.",
   "Olav dør på Stiklestad i 1030.",
   "Pilegrimer går til graven hans i Nidaros."
  ],
  [
   "De fleste i Norge tror på Odin, Tor og andre guder.",
   "Olav blir døpt.",
   "Olav dør på Stiklestad i 1030.",
   "Pilegrimer går til graven hans i Nidaros.",
   "I vår tid er det olsok hver sommer."
  ]
 ],
 "G2-031": [
  [
   "Muhammad går opp i fjellet for å tenke.",
   "En engel kommer til ham.",
   "Han forteller ordene til andre.",
   "Ordene blir skrevet ned i Koranen."
  ]
 ],
 "G3-098": [
  [
   "Siddhartha bor i et vakkert palass.",
   "Han møter en gammel, en syk og en død.",
   "Han forlater palasset for å finne svar.",
   "Han sitter lenge under et tre og forstår."
  ],
  [
   "Siddhartha bor i et vakkert palass.",
   "Han møter en gammel, en syk og en død.",
   "Han sitter lenge under et tre og forstår.",
   "Han lærer andre det han har forstått."
  ],
  [
   "Siddhartha bor i et vakkert palass.",
   "Han forlater palasset for å finne svar.",
   "Han sitter lenge under et tre og forstår.",
   "Han lærer andre det han har forstått."
  ],
  [
   "Siddhartha bor i et vakkert palass.",
   "Han møter en gammel, en syk og en død.",
   "Han forlater palasset for å finne svar.",
   "Han sitter lenge under et tre og forstår.",
   "Han lærer andre det han har forstått."
  ]
 ]
};
const PLACE = {
 "G3-215": {
  "big": "arm",
  "at": {
   "beinet i overarmen": [ [ 22, 91.9 ]
   ],
   "albueleddet": [ [ 120.6, 206.5 ]
   ],
   "bøyemuskelen": [ [ 170, 33.9 ]
   ],
   "strekkemuskelen": [ [ 18, 151.9 ]
   ]
  }
 },
 "G3-086": {
  "big": "forsvar",
  "at": {
   "øyevippene": [ [ 40, 66.3 ]
   ],
   "magesyra": [ [ 298, 278.3 ]
   ],
   "spyttet": [ [ 298, 212.3 ]
   ],
   "slimet i nesa": [ [ 298, 156.3 ]
   ],
   "huden": [ [ 40, 182.3 ]
   ]
  }
 },
 "G3-071": {
  "big": "fylker",
  "at": {
   "Agder": [ [ 58, 490.6 ]
   ],
   "Nordland": [ [ 160, 164.6 ]
   ],
   "Oslo": [ [ 212, 450.6 ]
   ],
   "Finnmark": [ [ 352, 66.6 ]
   ],
   "Vestland": [ [ 50, 398.6 ]
   ],
   "Innlandet": [ [ 124, 384.6 ]
   ],
   "Trøndelag": [ [ 150, 304.6 ]
   ],
   "Østfold": [ [ 212, 482.6 ]
   ],
   "Troms": [ [ 282, 96.6 ]
   ],
   "Telemark": [ [ 78, 459.6 ]
   ],
   "Rogaland": [ [ 34, 468.6 ]
   ],
   "Akershus": [ [ 212, 418.6 ]
   ],
   "Møre og Romsdal": [ [ 84, 344.6 ]
   ],
   "Buskerud": [ [ 92, 428.6 ]
   ],
   "Vestfold": [ [ 146, 506.6 ]
   ]
  }
 },
 "G3-042": {
  "big": "landskap",
  "at": {
   "Jotunheimen (høyfjell)": [ [ 130, 356.6 ]
   ],
   "Sognefjorden (fjord)": [ [ 20, 356.6 ]
   ],
   "Lofoten (kyst med øyer)": [ [ 140, 134.6 ]
   ],
   "Finnskogen (skog)": [ [ 200, 408.6 ]
   ],
   "Finnmarksvidda (vidde)": [ [ 352, 124.6 ]
   ],
   "Jæren (jordbruksland)": [ [ 60, 502.6 ]
   ]
  }
 },
 "G3-729": {
  "big": "klas",
  "at": {
   "døra": [ [ 82, 251.4 ], [ 364, 238.9 ], [ 64.9, 251.4 ], [ 356.3, 251.4 ], [ 362, 249.8 ]
   ],
   "tavla": [ [ 200, 30 ], [ 200, 42 ], [ 131.4, 30 ], [ 160, 30 ]
   ],
   "skapet": [ [ 320, 175.3 ], [ 38, 141 ], [ 337.1, 158.1 ], [ 45.7, 158.1 ], [ 40, 161 ]
   ],
   "lesebordet": [ [ 110.9, 62.1 ], [ 315.2, 90.6 ], [ 278.9, 51.9 ], [ 289.1, 69 ], [ 304, 81 ]
   ]
  }
 },
 "G3-432": {
  "big": "windroos",
  "at": {
   "sør": [ [ 100, 183.9 ]
   ],
   "øst": [ [ 178, 105.9 ]
   ],
   "nord": [ [ 100, 27.9 ]
   ],
   "vest": [ [ 22, 105.9 ]
   ]
  }
 },
 "G3-240": {
  "big": "byer",
  "at": {
   "Tromsø": [ [ 226, 54.6 ]
   ],
   "Trondheim": [ [ 92, 290.6 ]
   ],
   "Stavanger": [ [ 60, 494.6 ]
   ],
   "Kristiansand": [ [ 104, 510.6 ]
   ],
   "Bergen": [ [ 60, 370.6 ]
   ],
   "Oslo": [ [ 196, 444.6 ]
   ]
  }
 },
 "G3-731": {
  "big": "sykkel",
  "at": {
   "ringeklokka": [ [ 322, 29.9 ]
   ],
   "baklyset": [ [ 130, 71.9 ]
   ],
   "frontlykta": [ [ 530, 65.9 ]
   ],
   "bremsene": [ [ 474, 127.9 ]
   ],
   "refleksen bak": [ [ 76, 135.9 ]
   ]
  }
 },
 "G3-732": {
  "big": "blindsone",
  "at": {
   "til høyre for førerhuset": [ [ 362, 87.5 ]
   ],
   "langt bak lastebilen": [ [ 362, 255.5 ]
   ],
   "rett foran lastebilen": [ [ 120, 31.5 ]
   ]
  }
 }
};
module.exports = { FACTS, SEQ, PLACE };
